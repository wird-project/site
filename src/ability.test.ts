/// <reference types="bun" />
import { expect, test } from 'bun:test';
import { subject } from '@casl/ability';
import { abilityFor, type Entry } from './ability';

const entry = (language: string, kind: Entry['kind']) => subject('Entry', { language, kind });

test('a contributor edits only the language and kind granted', () => {
  const ability = abilityFor(false, [{ language: 'en', kind: 'hadith' }]);
  expect(ability.can('edit', entry('en', 'hadith'))).toBe(true);
  expect(ability.can('edit', entry('fr', 'hadith'))).toBe(false);
  expect(ability.can('edit', entry('en', 'dhikr'))).toBe(false);
});

test('Arabic is edited only with an Arabic grant', () => {
  expect(abilityFor(false, [{ language: 'ar', kind: 'dhikr' }]).can('edit', entry('ar', 'dhikr'))).toBe(true);
  expect(abilityFor(false, [{ language: 'en', kind: 'dhikr' }]).can('edit', entry('ar', 'dhikr'))).toBe(false);
});

test('the owner edits every language', () => {
  expect(abilityFor(true, []).can('edit', entry('fr', 'help'))).toBe(true);
  expect(abilityFor(true, []).can('edit', entry('ar', 'dhikr'))).toBe(true);
});

test('no grants, no edits', () => {
  expect(abilityFor(false, []).can('edit', entry('en', 'hadith'))).toBe(false);
});
