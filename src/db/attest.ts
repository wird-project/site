import { sql } from 'drizzle-orm';
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const attestKey = sqliteTable('attest_key', {
  keyId: text('key_id').primaryKey(),
  publicKey: text('public_key').notNull(),
  signCount: integer('sign_count').notNull(),
  environment: text('environment', { enum: ['development', 'production'] }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  lastUsedAt: integer('last_used_at', { mode: 'timestamp_ms' })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
});
