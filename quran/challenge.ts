import { Buffer } from 'node:buffer';

const lifetime = 5 * 60_000;
const key = (secret: string) =>
  crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

/** A stateless one-time challenge: issue time and randomness, signed with our key. */
export async function makeChallenge(secret: string, now = Date.now()) {
  const body = Buffer.alloc(24);
  body.writeBigUInt64BE(BigInt(now));
  crypto.getRandomValues(body.subarray(8));
  const mac = Buffer.from(await crypto.subtle.sign('HMAC', await key(secret), body));
  return Buffer.concat([body, mac]).toString('base64');
}

export async function checkChallenge(challenge: string, secret: string, now = Date.now()) {
  const bytes = Buffer.from(challenge, 'base64');
  if (bytes.length !== 56) return false;
  const issued = Number(bytes.readBigUInt64BE(0));
  if (now - issued > lifetime || issued > now + 60_000) return false;
  return crypto.subtle.verify('HMAC', await key(secret), bytes.subarray(24), bytes.subarray(0, 24));
}
