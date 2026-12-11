import { sqliteTable, text, primaryKey } from 'drizzle-orm/sqlite-core';
import { user } from './schema';

export const kinds = ['dhikr', 'hadith', 'collection', 'help'] as const;
export type Kind = (typeof kinds)[number];

export const contributorGrant = sqliteTable(
  'contributor_grant',
  {
    userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
    language: text('language').notNull(),
    kind: text('kind', { enum: kinds }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.language, t.kind] })],
);
