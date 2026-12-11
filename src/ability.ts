import { AbilityBuilder, createMongoAbility, type ForcedSubject, type MongoAbility } from '@casl/ability';
import type { Kind } from './db/grants';

export type Entry = { kind: Kind; language: string };
export type Ability = MongoAbility<['manage' | 'edit', 'Entry' | (Entry & ForcedSubject<'Entry'>) | 'all']>;

export function abilityFor(isOwner: boolean, grants: Entry[]): Ability {
  const { can, build } = new AbilityBuilder<Ability>(createMongoAbility);
  if (isOwner) can('manage', 'all');
  for (const { kind, language } of grants) can('edit', 'Entry', { kind, language });
  return build();
}
