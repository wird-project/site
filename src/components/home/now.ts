// The day's nine Programs as they come round in the hero: the prayer each one's window opens with, and its Practices.
export const day = [
  { at: 0, n: 4 },
  { at: 0, n: 15 },
  { at: 0, n: 24 },
  { at: 1, n: 13 },
  { at: 2, n: 13 },
  { at: 2, n: 20 },
  { at: 3, n: 14 },
  { at: 4, n: 13 },
  { at: 4, n: 18 },
];

// Morning: in the Now place, not begun, on the screenshot the cards start from.
export const first = 2;

export type State = { chip: 'said' | 'starts' | 'until'; read: number; practice: number };

const programOf = (card: number) => day[((card % day.length) + day.length) % day.length];

// Cards count on for ever, nine to a day. pos is the card in the Now place, with how far it has left it.
export function state(card: number, pos: number): State {
  const now = Math.round(pos);
  const { at, n } = programOf(card);
  if (card < now) return { chip: 'said', read: 1, practice: n };
  const tomorrow = Math.floor(card / day.length) > Math.floor(now / day.length);
  if (tomorrow || at > programOf(now).at) return { chip: 'starts', read: 0, practice: 0 };
  // Read from when the whole card is inside the phone until just before the next one takes its place.
  const from = card === first ? 0 : -0.4;
  const read = card === now ? Math.min(1, Math.max(0, (pos - now - from) / (0.45 - from))) : 0;
  return { chip: 'until', read, practice: Math.ceil(read * n) };
}
