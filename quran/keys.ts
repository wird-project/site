import { lt } from 'drizzle-orm';
import { attestKey } from '../src/db/attest';

/** The privacy policy promises this: a key unused for 12 months is deleted. */
export const keyLifetime = 365 * 24 * 60 * 60_000;

export const unusedForAYear = (now = Date.now()) => lt(attestKey.lastUsedAt, new Date(now - keyLifetime));
