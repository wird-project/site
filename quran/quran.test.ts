import { describe, expect, test } from 'bun:test';
import { checkChallenge, makeChallenge } from './challenge';
import { decide, type Manifest } from './manifest';

describe('challenge', () => {
  const secret = 'test-secret';
  test('accepts its own challenge within 5 minutes', async () => {
    const now = Date.now();
    const c = await makeChallenge(secret, now);
    expect(await checkChallenge(c, secret, now + 4 * 60_000)).toBe(true);
  });
  test('refuses an expired, tampered, foreign or malformed challenge', async () => {
    const now = Date.now();
    const c = await makeChallenge(secret, now);
    expect(await checkChallenge(c, secret, now + 6 * 60_000)).toBe(false);
    const bytes = Buffer.from(c, 'base64');
    bytes[10] ^= 1;
    expect(await checkChallenge(bytes.toString('base64'), secret, now)).toBe(false);
    expect(await checkChallenge(c, 'other-secret', now)).toBe(false);
    expect(await checkChallenge('not base64 !!', secret, now)).toBe(false);
  });
});

describe('decide', () => {
  const now = Date.parse('2026-12-11T12:00:00Z');
  const manifest: Manifest = {
    format_version: 1,
    released: '2026-12-11',
    built_at: '2026-12-11T03:00:00Z',
    checked_at: '2026-12-11T03:00:00Z',
    glyph_sha256: 'g',
    layout_sha256: 'l',
    files: [
      { name: 'quran-ar.sqlite', lang: 'ar', sha256: 'aaa', bytes: 1 },
      { name: 'quran-en.sqlite', lang: 'en', sha256: 'eee', bytes: 2 },
    ],
  };
  const day = 24 * 60 * 60_000;

  test('serves the reader’s file, or 304 when the ETag matches', () => {
    expect(decide(manifest, 'en', 1, null, now)).toEqual({ status: 200, file: manifest.files[1] });
    expect(decide(manifest, 'en', 1, '"aaa"', now).status).toBe(200);
    expect(decide(manifest, 'en', 1, '"eee"', now).status).toBe(304);
  });
  test('no manifest, another format or a stale copy is unavailable', () => {
    expect(decide(null, 'en', 1, null, now)).toEqual({ status: 404, error: 'unavailable' });
    expect(decide(manifest, 'en', 2, null, now)).toEqual({ status: 404, error: 'unavailable' });
    expect(decide(manifest, 'en', NaN, null, now)).toEqual({ status: 404, error: 'unavailable' });
    expect(decide(manifest, 'en', 1, null, now + 7 * day)).toEqual({ status: 404, error: 'unavailable' });
    expect(decide({ ...manifest, checked_at: 'garbage' }, 'en', 1, null, now)).toEqual({ status: 404, error: 'unavailable' });
  });
  test('a language without a file is no_language', () => {
    expect(decide(manifest, 'fr', 1, null, now)).toEqual({ status: 404, error: 'no_language' });
  });
});

describe('unusedForAYear', () => {
  test('deletes keys unused for 12 months and keeps the rest', async () => {
    const { Database } = await import('bun:sqlite');
    const { drizzle } = await import('drizzle-orm/bun-sqlite');
    const { migrate } = await import('drizzle-orm/bun-sqlite/migrator');
    const { attestKey } = await import('../src/db/attest');
    const { unusedForAYear, keyLifetime } = await import('./keys');
    const db = drizzle({ client: new Database(':memory:') });
    migrate(db, { migrationsFolder: './drizzle' });
    const now = Date.parse('2027-12-11T03:00:00Z');
    const key = (keyId: string, lastUsed: number) => ({
      keyId, publicKey: 'p', signCount: 1, environment: 'production' as const, lastUsedAt: new Date(lastUsed),
    });
    db.insert(attestKey).values([key('stale', now - keyLifetime - 1), key('fresh', now - keyLifetime + 60_000)]).run();
    db.delete(attestKey).where(unusedForAYear(now)).run();
    expect(db.select({ keyId: attestKey.keyId }).from(attestKey).all()).toEqual([{ keyId: 'fresh' }]);
  });
});
