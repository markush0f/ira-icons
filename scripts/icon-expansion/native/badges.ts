import { icon as i, p, r } from '../geometry.ts';

const frame = r(3, 5, 18, 14, 2);
const minFrame = r(4, 6, 16, 12, 1.5);

// Left-slot glyphs live in x=[6.5..10.5], y=[9..15]; right-slot in x=[13.5..17.5], y=[9..15].
const L: Record<string, string> = {
  '2': 'M6.5 10.2a1.5 1.2 0 0 1 3-.1c0 1.4-3 2.4-3 4.9h3.8',
  '3': 'M6.5 9.8a1.6 1.3 0 0 1 3.3.5c0 .9-.8 1.6-1.8 1.7 1 .1 1.8.8 1.8 1.7a1.6 1.3 0 0 1-3.3.5',
  '4': 'M9.8 15V9L6.5 13h4',
  '5': 'M10.2 9H7v2.7h1.6a1.7 1.6 0 0 1 0 3.3H6.8',
  '8': 'M8.4 12a1.6 1.5 0 1 1 0-3 1.6 1.5 0 0 1 0 3Zm0 0a1.7 1.5 0 1 1 0 3 1.7 1.5 0 0 1 0-3Z',
  A: 'M6.5 15l1.9-6 1.9 6M7.1 13.3h2.6',
  C: 'M10.2 10.2a2.2 2.5 0 1 0 0 3.6',
  H: 'M6.8 9v6M10.2 9v6M6.8 12h3.4',
  S: 'M10.1 10a1.6 1.2 0 0 0-3.1.4c0 1.2 3.2 1.2 3.2 2.8a1.6 1.3 0 0 1-3.2.5',
  T: 'M6.5 9h4M8.5 9v6',
  V: 'M6.6 9l1.9 6 1.9-6',
  W: 'M6.3 9l.9 6 1.3-3.5 1.3 3.5.9-6',
};

const R: Record<string, string> = {
  C: 'M17.2 10.2a2.2 2.5 0 1 0 0 3.6',
  D: 'M13.6 9h1.5a2.3 3 0 0 1 0 6h-1.5Z',
  K: 'M13.6 9v6M17.2 9l-3.6 3 3.6 3',
  M: 'M13.4 15V9l2 3.5 2-3.5v6',
  O: 'M15.4 9a2 3 0 1 0 0 6 2 3 0 0 0 0-6Z',
  R: 'M13.6 15V9h2a1.5 1.5 0 0 1 0 3h-2m1.8 0l1.8 3',
};

const badge = (name: string, left: string, right: string) => {
  const glyph = L[left] + R[right];
  return i(name, frame, glyph, 'pulse', minFrame + p(glyph));
};

export const badgesIcons = [
  badge('badge-2k', '2', 'K'),
  badge('badge-3d', '3', 'D'),
  badge('badge-3k', '3', 'K'),
  badge('badge-4k', '4', 'K'),
  badge('badge-5k', '5', 'K'),
  badge('badge-8k', '8', 'K'),
  badge('badge-ad', 'A', 'D'),
  badge('badge-ar', 'A', 'R'),
  badge('badge-cc', 'C', 'C'),
  badge('badge-hd', 'H', 'D'),
  badge('badge-sd', 'S', 'D'),
  badge('badge-tm', 'T', 'M'),
  badge('badge-vo', 'V', 'O'),
  badge('badge-vr', 'V', 'R'),
  badge('badge-wc', 'W', 'C'),
];
