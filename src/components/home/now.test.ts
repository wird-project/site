import { expect, test } from 'bun:test';
import { day, state } from './now';

test('with Morning in the Now place, the day reads as on the screenshot', () => {
  expect(Array.from(day, (_, card) => state(card, 2).chip)).toEqual(['said', 'said', 'until', 'starts', 'starts', 'starts', 'starts', 'starts', 'starts']);
  expect(state(2, 2).read).toBe(0);
});

test('a card is read as it leaves, then said', () => {
  expect(state(2, 2.2)).toMatchObject({ chip: 'until', practice: 11 });
  expect(state(2, 2.2).read).toBeCloseTo(0.444);
  expect(state(2, 2.6).chip).toBe('said');
});

test('every later card is already being read when it reaches the Now place', () => {
  expect(state(3, 2.55)).toMatchObject({ chip: 'until', read: 0 });
  expect(state(3, 3)).toMatchObject({ chip: 'until', practice: 7 });
  expect(state(3, 3.46).read).toBe(1);
});

test('a Program whose window is open waits open', () => {
  expect(state(5, 4).chip).toBe('until');
});

test('the next day starts again, however many days have passed', () => {
  expect(state(9, 8).chip).toBe('starts');
  expect(state(2 + 9 * 40, 2 + 9 * 40).chip).toBe('until');
  expect(state(-1, 0).chip).toBe('said');
});
