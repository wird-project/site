import { $ } from 'bun';

const vars = Object.fromEntries(
  (await Bun.file('.dev.vars').text())
    .split('\n')
    .map((line) => line.match(/^\s*([A-Z_]+)\s*=\s*"?(.*?)"?\s*$/)?.slice(1) ?? [])
    .filter((pair) => pair.length),
);
const args = process.argv.slice(2);
const email = (args.find((a) => !a.startsWith('--')) ?? vars.OWNER_EMAIL ?? '').toLowerCase();
if (!/^[^\s'@]+@[^\s'@]+$/.test(email)) throw new Error(`not an email: "${email}"`);
const base = vars.BETTER_AUTH_URL;
if (!base) throw new Error('BETTER_AUTH_URL missing from .dev.vars');

const token = crypto.randomUUID().replaceAll('-', '');
const value = JSON.stringify({ type: 'magic-link', email }).replaceAll("'", "''");
const expires = Date.now() + 60 * 60 * 1000;
const sql = `
  insert or ignore into user (id, name, email) values (lower(hex(randomblob(16))), '${email.split('@')[0]}', '${email}');
  insert into verification (id, identifier, value, expires_at) values (lower(hex(randomblob(16))), 'magic-link:${token}', '${value}', ${expires});`;
await $`bunx wrangler d1 execute site --local --command ${sql}`.quiet();

const url = new URL('/api/auth/magic-link/verify', base);
url.searchParams.set('token', token);
url.searchParams.set('callbackURL', '/en/contribute/');
const who = `${email}${email === vars.OWNER_EMAIL?.toLowerCase() ? ' (owner)' : ''}`;
if (args.includes('--print')) console.log(`${who}, valid 1 hour, single use:\n${url}`);
else {
  await $`open ${url.toString()}`;
  console.log(`Opened the sign-in link for ${who} in your browser.`);
}
