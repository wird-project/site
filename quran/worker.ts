import { Buffer } from 'node:buffer';
import { timingSafeEqual } from 'node:crypto';
import { AwsClient } from 'aws4fetch';
import { and, eq, lt } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/d1';
import { verifyAssertion, verifyAttestation } from 'node-app-attest';
import { attestKey } from '../src/db/attest';
import { unusedForAYear } from './keys';
import { checkChallenge, makeChallenge } from './challenge';
import { decide, type Manifest } from './manifest';

type Env = QuranEnv & { DEV_TOKEN?: string; R2_ACCOUNT_ID?: string; R2_ACCESS_KEY_ID?: string; R2_SECRET_ACCESS_KEY?: string };

const noStore = { 'cache-control': 'private, no-store' };
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: noStore });
const fail = (status: number, error: string) => json({ error }, status);
const linkLifetime = 15 * 60;

export default {
  async scheduled(_controller: ScheduledController, env: Env) {
    await drizzle(env.DB).delete(attestKey).where(unusedForAYear());
  },
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    const { pathname } = url;
    if (request.method === 'POST' && pathname === '/v1/attest/challenge') {
      return json({ challenge: await makeChallenge(env.CHALLENGE_KEY) });
    }
    if (request.method === 'POST' && pathname === '/v1/attest') return attest(request, env);
    const lang = pathname.match(/^\/v1\/quran\/([a-z]{2,3})$/)?.[1];
    if (request.method === 'GET' && lang) return quran(request, env, url, lang);
    const devFile = pathname.match(/^\/dev\/(quran-[a-z]{2,3}\.sqlite)$/)?.[1];
    if (request.method === 'GET' && devFile && isDev(request, env)) {
      const object = await env.QURAN.get(`quran/${devFile}`);
      return object ? new Response(object.body, { headers: noStore }) : fail(404, 'unavailable');
    }
    return new Response(null, { status: 404, headers: noStore });
  },
};

async function attest(request: Request, env: Env) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const { keyId, attestation, challenge } = body ?? {};
  if (typeof keyId !== 'string' || typeof attestation !== 'string' || typeof challenge !== 'string') {
    return fail(400, 'bad_request');
  }
  if (!(await checkChallenge(challenge, env.CHALLENGE_KEY))) return fail(401, 'invalid');
  let verified;
  try {
    verified = verifyAttestation({
      attestation: Buffer.from(attestation, 'base64'),
      challenge: Buffer.from(challenge, 'base64'),
      keyId,
      bundleIdentifier: env.APPLE_BUNDLE_ID,
      teamIdentifier: env.APPLE_TEAM_ID,
      allowDevelopmentEnvironment: true,
    });
  } catch {
    return fail(401, 'invalid');
  }
  await drizzle(env.DB)
    .insert(attestKey)
    .values({ keyId: verified.keyId, publicKey: verified.publicKey, signCount: 0, environment: verified.environment })
    .onConflictDoNothing();
  return new Response(null, { status: 204, headers: noStore });
}

async function quran(request: Request, env: Env, url: URL, lang: string) {
  const device = await checkDevice(request, env, url);
  if (device !== 'ok') return fail(401, device);

  const object = await env.QURAN.get('quran/quran-manifest.json');
  const manifest = object ? await object.json<Manifest>() : null;
  const decision = decide(manifest, lang, Number(url.searchParams.get('format')), request.headers.get('if-none-match'));
  if (decision.status === 404) {
    // A 404 alone raises no alert, and this one leaves every reader without the Qurʾān.
    if (decision.error === 'unavailable') console.error('Qurʾān unavailable: the manifest is missing, stale or in another format');
    return fail(404, decision.error);
  }
  const { file } = decision;
  if (decision.status === 304) return new Response(null, { status: 304, headers: { ...noStore, etag: `"${file.sha256}"` } });

  const m = manifest!;
  return json({
    format_version: m.format_version,
    sha256: file.sha256,
    bytes: file.bytes,
    released: m.released,
    built_at: m.built_at,
    glyph_sha256: m.glyph_sha256,
    layout_sha256: m.layout_sha256,
    url: await link(env, url, file.name),
    url_expires_at: new Date(Date.now() + linkLifetime * 1000).toISOString(),
  });
}

async function checkDevice(request: Request, env: Env, url: URL): Promise<'ok' | 'invalid' | 'unknown_key'> {
  if (isDev(request, env)) return 'ok';
  const keyId = request.headers.get('x-attest-key-id');
  const challenge = request.headers.get('x-attest-challenge');
  const assertion = request.headers.get('x-attest-assertion');
  if (!keyId || !challenge || !assertion || !(await checkChallenge(challenge, env.CHALLENGE_KEY))) return 'invalid';

  const db = drizzle(env.DB);
  const key = await db.select().from(attestKey).where(eq(attestKey.keyId, keyId)).get();
  if (!key) return 'unknown_key';
  let signCount;
  try {
    ({ signCount } = verifyAssertion({
      assertion: Buffer.from(assertion, 'base64'),
      payload: `GET ${url.pathname}${url.search}\n${challenge}`,
      publicKey: key.publicKey,
      bundleIdentifier: env.APPLE_BUNDLE_ID,
      teamIdentifier: env.APPLE_TEAM_ID,
      signCount: key.signCount,
    }));
  } catch {
    return 'invalid';
  }
  // The counter only moves forward, so a replayed assertion loses even when two requests race.
  const moved = await db
    .update(attestKey)
    .set({ signCount, lastUsedAt: new Date() })
    .where(and(eq(attestKey.keyId, keyId), lt(attestKey.signCount, signCount)))
    .returning({ keyId: attestKey.keyId })
    .get();
  return moved ? 'ok' : 'invalid';
}

/** Local and preview only: production never sets DEV_TOKEN. */
function isDev(request: Request, env: Env) {
  const sent = request.headers.get('x-dev-token');
  if (!env.DEV_TOKEN || !sent) return false;
  const a = new TextEncoder().encode(sent);
  const b = new TextEncoder().encode(env.DEV_TOKEN);
  return a.byteLength === b.byteLength && timingSafeEqual(a, b);
}

async function link(env: Env, url: URL, name: string) {
  if (!env.R2_ACCESS_KEY_ID || !env.R2_SECRET_ACCESS_KEY || !env.R2_ACCOUNT_ID) return `${url.origin}/dev/${name}`;
  const aws = new AwsClient({ accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY, service: 's3', region: 'auto' });
  const target = new URL(`https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${env.R2_BUCKET}/quran/${name}`);
  target.searchParams.set('X-Amz-Expires', String(linkLifetime));
  return (await aws.sign(new Request(target), { aws: { signQuery: true } })).url;
}
