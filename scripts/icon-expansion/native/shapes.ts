import { icon as i, c, r, p } from '../geometry.ts';

type HeartBadgeKey =
  | 'bolt'
  | 'cancel'
  | 'check'
  | 'code'
  | 'cog'
  | 'dollar'
  | 'down'
  | 'exclamation'
  | 'minus'
  | 'pause'
  | 'pin'
  | 'plus'
  | 'question'
  | 'search'
  | 'share'
  | 'spark'
  | 'star'
  | 'up'
  | 'x';

const badge: Record<HeartBadgeKey, string> = {
  bolt: p('M18.6 14.5l-2.6 3.5h3l-2.6 3.5'),
  cancel: c(18, 18, 3) + p('M16 16l4 4'),
  check: p('M15 18.2l2 2 4-4.2'),
  code: p('M16.5 16l-2 2 2 2M19.5 16l2 2-2 2'),
  cog:
    c(18, 18, 1.5) +
    p('M18 14.8v1.2M18 20v1.2M14.8 18H16M20 18h1.2M15.7 15.7l.9.9M19.4 19.4l.9.9M20.3 15.7l-.9.9M16.6 19.4l-.9.9'),
  dollar: p(
    'M19.8 16.2a1.6 1.6 0 0 0-1.5-1.2h-1a1.4 1.4 0 0 0 0 2.8h1.4a1.4 1.4 0 0 1 0 2.8h-1.2a1.6 1.6 0 0 1-1.5-1.1M18 14v1M18 20.6v1',
  ),
  down: p('M18 15v6M15.5 18.5L18 21l2.5-2.5'),
  exclamation: p('M18 14.5v3.8M18 20.8v.2'),
  minus: p('M15.2 18h5.6'),
  pause: p('M16.5 15.5v5M19.5 15.5v5'),
  pin: p('M18 21.2l-2.2-2.2a3.1 3.1 0 1 1 4.4 0L18 21.2Z') + c(18, 16.8, 0.7),
  plus: p('M18 15.2v5.6M15.2 18h5.6'),
  question: p('M16.5 16.3a1.6 1.6 0 0 1 3 .7c0 1-1.5 1.3-1.5 2.2M18 21v.2'),
  search: c(17.5, 17.5, 2.2) + p('M19.2 19.2l2 2'),
  share: p('M16 20.5l4.5-4.5M17 16h3.5v3.5'),
  spark: p('M18 14.5c.4 2.1 1.4 3.1 3.5 3.5-2.1.4-3.1 1.4-3.5 3.5-.4-2.1-1.4-3.1-3.5-3.5 2.1-.4 3.1-1.4 3.5-3.5Z'),
  star: p('M18 14.6l.9 2 2.2.3-1.6 1.5.4 2.2-1.9-1-1.9 1 .4-2.2-1.6-1.5 2.2-.3.9-2Z'),
  up: p('M18 21v-6M15.5 17.5L18 15l2.5 2.5'),
  x: p('M15.8 15.8l4.4 4.4M20.2 15.8l-4.4 4.4'),
};

const badgeMotion = (k: HeartBadgeKey): string => {
  if (k === 'cog') return 'spin';
  if (k === 'up' || k === 'share') return 'rise';
  if (k === 'bolt' || k === 'spark' || k === 'star') return 'pulse';
  return 'trace';
};

const heartOpen = 'M12 20L4.8 12.8a4.6 4.6 0 0 1 6.5-6.5l.7.7.7-.7a4.6 4.6 0 0 1 7.6 4.4';
const heartOpenMin = p('M12 19L5.5 12.5a4 4 0 0 1 5.7-5.7l.8.8.8-.8a4 4 0 0 1 6.7 3.8');
const heartMod = (mod: HeartBadgeKey) => i(`heart-${mod}`, heartOpen, badge[mod], badgeMotion(mod), heartOpenMin + badge[mod]);

const plusBadge = p('M18.5 15.5v5M16 18h5');
const sparkBadge = p('M18.5 15c.3 1.7 1.1 2.5 2.8 2.8-1.7.3-2.5 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.3 2.5-1.1 2.8-2.8Z');

const hexPath = 'M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9Z';
const hexMin = 'M12 4l7 4v8l-7 4-7-4V8Z';
const hexOpen = 'M12 21l-7.8-4.5v-9L12 3l7.8 4.5V13';

const octPath = 'M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3Z';
const octMin = 'M8.8 4h6.4L20 8.8v6.4L15.2 20H8.8L4 15.2V8.8Z';
const octOpen = 'M12.5 21H8.3L3 15.7V8.3L8.3 3h7.4L21 8.3v4.2';

const pentPath = 'M12 3l8.6 6.2-3.3 10.3H6.7L3.4 9.2Z';
const pentMin = 'M12 4l7.8 5.6-3 9.4H7.2l-3-9.4Z';
const pentOpen = 'M12.5 19.5H6.7L3.4 9.2 12 3l8.6 6.2-1 3.3';

export const shapesIcons = [
  i(
    'cancel',
    c(12, 12, 9),
    'M5.7 18.3L18.3 5.7',
    'trace',
    c(12, 12, 8.5) + p('M6.2 17.8L17.8 6.2'),
  ),
  i(
    'capsule',
    'M7 9a5 5 0 0 1 10 0v6a5 5 0 0 1-10 0V9Z',
    null,
    'pulse',
    'M7.5 9a4.5 4.5 0 0 1 9 0v6a4.5 4.5 0 0 1-9 0V9Z',
  ),
  i(
    'capsule-horizontal',
    'M9 7h6a5 5 0 0 1 0 10H9a5 5 0 0 1 0-10Z',
    null,
    'pulse',
    'M9 7.5h6a4.5 4.5 0 0 1 0 9H9a4.5 4.5 0 0 1 0-9Z',
  ),
  i(
    'category',
    r(4, 4, 6, 6, 1) + r(14, 4, 6, 6, 1) + r(4, 14, 6, 6, 1),
    r(14, 14, 6, 6, 1),
    'pulse',
    r(4, 4, 6, 6, 0.5) + r(14, 4, 6, 6, 0.5) + r(4, 14, 6, 6, 0.5) + r(14, 14, 6, 6, 0.5),
  ),
  i(
    'category-2',
    r(4, 4, 6, 6, 1) + r(14, 14, 6, 6, 1),
    c(17, 7, 3) + c(7, 17, 3),
    'pulse',
    r(4.5, 4.5, 5.5, 5.5, 1) + r(14, 14, 5.5, 5.5, 1) + c(17, 7, 2.7) + c(7, 17, 2.7),
  ),
  i(
    'category-minus',
    r(4, 4, 6, 6, 1) + r(14, 4, 6, 6, 1) + r(4, 14, 6, 6, 1),
    'M14 17h6',
    'trace',
    r(4.5, 4.5, 5.5, 5.5, 0.8) + r(14, 4.5, 5.5, 5.5, 0.8) + r(4.5, 14, 5.5, 5.5, 0.8) + p('M14.5 17h5'),
  ),
  i(
    'category-plus',
    r(4, 4, 6, 6, 1) + r(14, 4, 6, 6, 1) + r(4, 14, 6, 6, 1),
    'M17 14v6M14 17h6',
    'trace',
    r(4.5, 4.5, 5.5, 5.5, 0.8) + r(14, 4.5, 5.5, 5.5, 0.8) + r(4.5, 14, 5.5, 5.5, 0.8) + p('M17 14.5v5M14.5 17h5'),
  ),
  i('circle', c(12, 12, 9), null, 'pulse', c(12, 12, 8)),
  i(
    'circle-check',
    c(12, 12, 9),
    'M8.5 12.2l2.3 2.3 4.7-5',
    'trace',
    c(12, 12, 8.5) + p('M9 12.2l2 2 4-4.2'),
  ),
  i(
    'circle-dashed',
    'M12 3a9 9 0 0 1 3.5.7M18.4 5.6a9 9 0 0 1 1.9 2.9M21 12a9 9 0 0 1-.7 3.5M18.4 18.4a9 9 0 0 1-2.9 1.9',
    'M12 21a9 9 0 0 1-3.5-.7M5.6 18.4a9 9 0 0 1-1.9-2.9M3 12a9 9 0 0 1 .7-3.5M5.6 5.6a9 9 0 0 1 2.9-1.9',
    'spin',
    'M12 3.5a8.5 8.5 0 0 1 5.5 2M20.5 12a8.5 8.5 0 0 1-2 5.5M12 20.5a8.5 8.5 0 0 1-5.5-2M3.5 12a8.5 8.5 0 0 1 2-5.5',
  ),
  i(
    'circle-dot',
    c(12, 12, 9),
    c(12, 12, 2.2),
    'pulse',
    c(12, 12, 8.5) + c(12, 12, 1.5),
  ),
  i(
    'circle-dotted',
    'M12 3v.01M16.5 4.2v.01M19.8 7.5v.01M21 12v.01M19.8 16.5v.01M16.5 19.8v.01',
    'M12 21v.01M7.5 19.8v.01M4.2 16.5v.01M3 12v.01M4.2 7.5v.01M7.5 4.2v.01',
    'spin',
    'M12 3.5v.01M18 6v.01M20.5 12v.01M18 18v.01M12 20.5v.01M6 18v.01M3.5 12v.01M6 6v.01',
  ),
  i(
    'circle-half',
    c(12, 12, 9),
    'M12 3v18M12 7.5h7.6M12 12h9M12 16.5h7.6',
    'pulse',
    c(12, 12, 8.5) + p('M12 3.5v17M12 12h8.5'),
  ),
  i(
    'circle-half-vertical',
    c(12, 12, 9),
    'M3 12h18M7.5 12v7.6M12 12v9M16.5 12v7.6',
    'pulse',
    c(12, 12, 8.5) + p('M3.5 12h17M12 12v8.5'),
  ),
  i(
    'circle-minus',
    c(12, 12, 9),
    'M8.5 12h7',
    'trace',
    c(12, 12, 8.5) + p('M9 12h6'),
  ),
  i(
    'circle-plus',
    c(12, 12, 9),
    'M12 8.5v7M8.5 12h7',
    'trace',
    c(12, 12, 8.5) + p('M12 9v6M9 12h6'),
  ),
  i(
    'circle-rectangle',
    c(12, 12, 9),
    r(7.5, 9.5, 9, 5, 1),
    'pulse',
    c(12, 12, 8.5) + r(8, 10, 8, 4, 0.5),
  ),
  i(
    'circle-square',
    c(9.5, 9.5, 5.5),
    r(10.5, 10.5, 9, 9, 1.5),
    'pulse',
    c(9.5, 9.5, 5) + r(11, 11, 8, 8, 1),
  ),
  i(
    'circle-x',
    c(12, 12, 9),
    'M9 9l6 6M15 9l-6 6',
    'trace',
    c(12, 12, 8.5) + p('M9.5 9.5l5 5M14.5 9.5l-5 5'),
  ),
  i(
    'circles',
    c(12, 7.2, 3.8),
    c(7.2, 16, 3.8) + c(16.8, 16, 3.8),
    'pulse',
    c(12, 7.5, 3.4) + c(7.5, 16, 3.4) + c(16.5, 16, 3.4),
  ),
  i(
    'clubs',
    'M12 4.2a3.3 3.3 0 0 1 2.8 5 3.4 3.4 0 1 1-1.3 6.2L15 20H9l1.5-4.6a3.4 3.4 0 1 1-1.3-6.2 3.3 3.3 0 0 1 2.8-5Z',
    'M12 12v7',
    'pulse',
    'M12 4.8a3 3 0 0 1 2.6 4.6 3.1 3.1 0 1 1-1.2 5.7L14.5 19.5h-5l1.1-4.4a3.1 3.1 0 1 1-1.2-5.7 3 3 0 0 1 2.6-4.6Z',
  ),
  i(
    'cone',
    'M12 3L4.5 17.5a7.5 2.8 0 0 0 15 0L12 3Z',
    'M4.5 17.5a7.5 2.8 0 0 1 15 0',
    'pulse',
    'M12 3.5L5 17.5a7 2.5 0 0 0 14 0L12 3.5Z',
  ),
  i(
    'cone-2',
    'M12 21L4.5 6.5a7.5 2.8 0 0 1 15 0L12 21Z',
    'M4.5 6.5a7.5 2.8 0 0 0 15 0',
    'pulse',
    'M12 20.5L5 6.5a7 2.5 0 0 1 14 0L12 20.5Z',
  ),
  i(
    'cone-plus',
    'M14.5 20.1a7.5 2.6 0 0 1-10-2.6L12 3l5.5 10.6',
    plusBadge,
    'trace',
    p('M14 19.5a7 2.3 0 0 1-9-2L12 3.5l5 9.8') + plusBadge,
  ),
  i(
    'cube',
    'M12 3l8 4.5v9L12 21l-8-4.5v-9Z',
    'M4 7.5L12 12l8-4.5M12 12v9',
    'pulse',
    'M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7ZM12 12v8.5',
  ),
  i(
    'cube-plus',
    'M12 21l-8-4.5v-9L12 3l8 4.5v5M4 7.5L12 12l8-4.5M12 12v9',
    plusBadge,
    'trace',
    p('M12 20.5l-7.5-4.2V7.7L12 3.5l7.5 4.2V12M12 12v8.5') + plusBadge,
  ),
  i(
    'cube-spark',
    'M12 21l-8-4.5v-9L12 3l8 4.5v5M4 7.5L12 12l8-4.5M12 12v9',
    sparkBadge,
    'pulse',
    p('M12 20.5l-7.5-4.2V7.7L12 3.5l7.5 4.2V12M12 12v8.5') + sparkBadge,
  ),
  i(
    'cylinder',
    'M5 6.5a7 2.8 0 1 0 14 0 7 2.8 0 1 0-14 0ZM5 6.5v11a7 2.8 0 0 0 14 0v-11',
    'M5 12a7 2.8 0 0 0 14 0',
    'pulse',
    'M5 6.5a7 2.5 0 1 0 14 0 7 2.5 0 1 0-14 0ZM5 6.5v11a7 2.5 0 0 0 14 0v-11',
  ),
  i(
    'cylinder-plus',
    'M5 6.5a7 2.6 0 1 0 14 0 7 2.6 0 1 0-14 0ZM19 6.5v6M5 6.5v11a7 2.6 0 0 0 9.5 2.4',
    plusBadge,
    'trace',
    p('M5.5 6.5a6.5 2.3 0 1 0 13 0 6.5 2.3 0 1 0-13 0ZM18.5 6.5v5.5M5.5 6.5v11a6.5 2.3 0 0 0 8.5 2.1') + plusBadge,
  ),
  i(
    'diabolo',
    'M5 5.5a7 2.2 0 1 0 14 0 7 2.2 0 1 0-14 0ZM5 5.5L12 12 5 18.5a7 2.2 0 0 0 14 0L12 12l7-6.5',
    'M5 18.5a7 2.2 0 0 1 14 0',
    'sway',
    'M5 5.5h14L12 12l7 6.5H5L12 12Z',
  ),
  i(
    'diabolo-plus',
    'M5 5.5a7 2.1 0 1 0 14 0 7 2.1 0 1 0-14 0ZM5 5.5L12 12l7-6.5M12 12l-7 6.5a7 2.1 0 0 0 9 2',
    plusBadge,
    'trace',
    p('M5 5.5h14L12 12l-7 6.5h9') + plusBadge,
  ),
  i(
    'diamonds',
    'M12 3.5L19 12l-7 8.5L5 12Z',
    'M12 7.5L15.5 12 12 16.5 8.5 12Z',
    'pulse',
    'M12 4L18.5 12 12 20 5.5 12Z',
  ),
  i(
    'frustum',
    'M8 5.5a4 1.6 0 1 0 8 0 4 1.6 0 1 0-8 0ZM8 5.5L4.5 17.5a7.5 2.6 0 0 0 15 0L16 5.5',
    'M4.5 17.5a7.5 2.6 0 0 1 15 0',
    'pulse',
    'M8 5.5h8l3.5 12a7.5 2.4 0 0 1-15 0Z',
  ),
  i(
    'frustum-plus',
    'M8 5.5a4 1.5 0 1 0 8 0 4 1.5 0 1 0-8 0ZM8 5.5L4.5 17.5a7.5 2.4 0 0 0 10 2.3M16 5.5l2.2 7.5',
    plusBadge,
    'trace',
    p('M8 5.5h8l2 7M8 5.5L5 17.5a7 2.2 0 0 0 9 2') + plusBadge,
  ),
  heartMod('bolt'),
  heartMod('cancel'),
  heartMod('check'),
  heartMod('code'),
  heartMod('cog'),
  heartMod('dollar'),
  heartMod('down'),
  heartMod('exclamation'),
  heartMod('minus'),
  heartMod('pause'),
  heartMod('pin'),
  heartMod('plus'),
  heartMod('question'),
  heartMod('search'),
  heartMod('share'),
  heartMod('spark'),
  heartMod('star'),
  heartMod('up'),
  heartMod('x'),
  i(
    'hearts',
    'M12 20.5L4.8 13.3a4.6 4.6 0 0 1 6.5-6.5l.7.7.7-.7a4.6 4.6 0 0 1 6.5 6.5L12 20.5Z',
    'M8.2 9.2a1.8 1.8 0 0 1 1.8-1.2',
    'pulse',
    'M12 19.8L5.3 13a4.2 4.2 0 0 1 6-6l.7.7.7-.7a4.2 4.2 0 0 1 6 6L12 19.8Z',
  ),
  i(
    'hemisphere',
    'M3.5 10a8.5 2.8 0 1 0 17 0 8.5 2.8 0 1 0-17 0ZM3.5 10a8.5 8.5 0 0 0 17 0',
    'M12 12.8v5.7',
    'pulse',
    'M3.5 10a8.5 2.5 0 1 0 17 0 8.5 2.5 0 1 0-17 0ZM3.5 10a8.5 8.5 0 0 0 17 0',
  ),
  i(
    'hemisphere-plus',
    'M3.5 10a8.5 2.6 0 1 0 17 0 8.5 2.6 0 1 0-17 0ZM3.5 10a8.5 8.5 0 0 0 10.5 8.2',
    plusBadge,
    'trace',
    p('M3.5 10h17M3.5 10a8.5 8.5 0 0 0 10.5 8.2') + plusBadge,
  ),
  i('hexagon', hexPath, null, 'pulse', hexMin),
  i('hexagon-minus', hexOpen, 'M15.2 18h5.6', 'trace', p('M12 20l-7-4V8l7-4 7 4v5M15.5 18h5')),
  i('hexagon-plus', hexOpen, plusBadge, 'trace', p('M12 20l-7-4V8l7-4 7 4v5') + plusBadge),
  i(
    'hexagonal-prism',
    'M7 6.5L12 4l5 2.5-5 2.5-5-2.5ZM7 6.5v11L12 20l5-2.5v-11',
    'M12 9v11',
    'pulse',
    'M7 6.5L12 4l5 2.5v11L12 20l-5-2.5ZM12 9v11',
  ),
  i(
    'hexagonal-pyramid',
    'M12 3L4.5 15.5 8.5 20h7l4-4.5L12 3Z',
    'M12 3l-3.5 17M12 3l3.5 17',
    'pulse',
    'M12 3.5L5 15.5 8.5 19.5h7l3.5-4L12 3.5ZM12 3.5v16',
  ),
  i(
    'hexagons',
    'M12 3.5l3.5 2v4l-3.5 2-3.5-2v-4Z',
    'M8.5 11.5l3.5 2v4l-3.5 2-3.5-2v-4ZM15.5 11.5l3.5 2v4l-3.5 2-3.5-2v-4Z',
    'pulse',
    'M12 4l3 1.8v3.6L12 11.2 9 9.4V5.8ZM8.5 12l3 1.8v3.6l-3 1.8-3-1.8v-3.6ZM15.5 12l3 1.8v3.6l-3 1.8-3-1.8v-3.6Z',
  ),
  i(
    'icons',
    c(6.5, 6.5, 3) + r(14, 14, 6, 6, 1),
    'M14 4l6 6M20 4l-6 6M3.5 20l3-6 3 6Z',
    'pulse',
    c(6.5, 6.5, 2.7) + r(14.5, 14.5, 5.5, 5.5, 0.8) + p('M14.5 4.5l5 5M19.5 4.5l-5 5M4 19.5l2.5-5 2.5 5Z'),
  ),
  i(
    'irregular-polyhedron',
    'M12 3l7.5 4.2 1.2 8.2L13 21l-8.5-3.8L3.5 9Z',
    'M12 3l-1.5 9 9-4.8M10.5 12L13 21M10.5 12L3.5 9',
    'pulse',
    'M12 3.5l7 4 1 7.8L13 20.5l-8-3.5L4 9.2ZM12 3.5L11 12l2 8.5',
  ),
  i(
    'jewish-star',
    'M12 3l7.5 13H4.5Z',
    'M12 21L4.5 8h15Z',
    'pulse',
    'M12 3.8l7 12.2H5ZM12 20.2L5 8h14Z',
  ),
  i('octagon', octPath, null, 'pulse', octMin),
  i('octagon-minus', octOpen, 'M15.2 18h5.6', 'trace', p('M12.5 20H8.8L4 15.2V8.8L8.8 4h6.4L20 8.8v3.7M15.5 18h5')),
  i('octagon-plus', octOpen, plusBadge, 'trace', p('M12.5 20H8.8L4 15.2V8.8L8.8 4h6.4L20 8.8v3.7') + plusBadge),
  i(
    'octahedron',
    'M12 3l8 9-8 9-8-9Z',
    'M4 12h16M12 3v18',
    'pulse',
    'M12 3.5L19.5 12 12 20.5 4.5 12ZM4.5 12h15',
  ),
  i(
    'octahedron-plus',
    'M12 21l-8-9 8-9 8 9-.8.9M4 12h16M12 3v18',
    plusBadge,
    'trace',
    p('M12 20.5L4.5 12 12 3.5l7.5 8.5M4.5 12h15') + plusBadge,
  ),
  i(
    'oval',
    'M3 12a9 6.5 0 1 0 18 0 9 6.5 0 1 0-18 0Z',
    null,
    'pulse',
    'M4 12a8 5.8 0 1 0 16 0 8 5.8 0 1 0-16 0Z',
  ),
  i(
    'oval-vertical',
    'M12 3a6.5 9 0 1 0 0 18 6.5 9 0 1 0 0-18Z',
    null,
    'pulse',
    'M12 4a5.8 8 0 1 0 0 16 5.8 8 0 1 0 0-16Z',
  ),
  i('pentagon', pentPath, null, 'pulse', pentMin),
  i('pentagon-minus', pentOpen, 'M15.2 18h5.6', 'trace', p('M12.5 19H7.2l-3-9.4L12 4l7.8 5.6-1 3M15.5 18h5')),
  i('pentagon-plus', pentOpen, plusBadge, 'trace', p('M12.5 19H7.2l-3-9.4L12 4l7.8 5.6-1 3') + plusBadge),
  i(
    'pentagon-x',
    pentOpen,
    'M15.8 15.8l4.4 4.4M20.2 15.8l-4.4 4.4',
    'trace',
    'M12.5 19H7.2l-3-9.4L12 4l7.8 5.6-1 3M16 16l4 4M20 16l-4 4',
  ),
  i(
    'perspective',
    'M6 5l12 2v10L6 19V5Z',
    'M12 6v12M6 12h12',
    'pulse',
    'M6 5.5l12 2v9l-12 2V5.5ZM12 6.5v11',
  ),
  i(
    'prism',
    'M12 3.5l8 12.5-8 4.5-8-4.5Z',
    'M12 3.5v17',
    'pulse',
    'M12 4l7.5 12-7.5 4-7.5-4ZM12 4v16',
  ),
  i(
    'prism-plus',
    'M12 20.5l-8-4.5L12 3.5l6.2 9.7M12 3.5v17',
    plusBadge,
    'trace',
    p('M12 20l-7.5-4L12 4l5.8 9.2M12 4v16') + plusBadge,
  ),
  i(
    'pyramid',
    'M12 3.5L3.5 16.5 12 20.5l8.5-4L12 3.5Z',
    'M12 3.5v17M3.5 16.5L12 13l8.5 3.5',
    'pulse',
    'M12 4L4 16.5 12 20l8-3.5L12 4ZM12 4v16',
  ),
  i(
    'pyramid-plus',
    'M12 20.5l-8.5-4L12 3.5l6.5 10M12 3.5v17',
    plusBadge,
    'trace',
    p('M12 20l-8-3.5L12 4l6 9.5M12 4v16') + plusBadge,
  ),
  i('rectangle', r(3, 6, 18, 12, 2), null, 'pulse', r(4, 6.5, 16, 11, 1.5)),
  i(
    'rectangle-rounded-bottom',
    'M3 6h18v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V6Z',
    null,
    'pulse',
    'M4 6.5h16v6.5a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 13V6.5Z',
  ),
  i(
    'rectangle-rounded-top',
    'M8 6h8a5 5 0 0 1 5 5v7H3v-7a5 5 0 0 1 5-5Z',
    null,
    'pulse',
    'M8.5 6.5h7A4.5 4.5 0 0 1 20 11v6.5H4V11a4.5 4.5 0 0 1 4.5-4.5Z',
  ),
  i('rectangle-vertical', r(6, 3, 12, 18, 2), null, 'pulse', r(6.5, 4, 11, 16, 1.5)),
  i(
    'rectangular-prism',
    'M4 7.5L10 4h10v12.5L14 20H4V7.5Z',
    'M4 7.5h10V20M14 7.5L20 4',
    'pulse',
    'M4.5 8L10 4.5h9.5V16L14 19.5H4.5V8ZM4.5 8H14v11.5',
  ),
  i(
    'rosette',
    'M12 3.2a2.6 2.6 0 0 1 3.7 1.1 2.6 2.6 0 0 1 3.5 2.5 2.6 2.6 0 0 1 1.6 3.5 2.6 2.6 0 0 1-1.6 3.5 2.6 2.6 0 0 1-3.5 2.5A2.6 2.6 0 0 1 12 20.8a2.6 2.6 0 0 1-3.7-1.1 2.6 2.6 0 0 1-3.5-2.5 2.6 2.6 0 0 1-1.6-3.5 2.6 2.6 0 0 1 1.6-3.5 2.6 2.6 0 0 1 3.5-2.5A2.6 2.6 0 0 1 12 3.2Z',
    c(12, 12, 3.2),
    'spin',
    'M12 3.5l2.2 1.8 2.8-.2 1.1 2.6 2.4 1.5-.6 2.8.6 2.8-2.4 1.5-1.1 2.6-2.8-.2-2.2 1.8-2.2-1.8-2.8.2-1.1-2.6-2.4-1.5.6-2.8-.6-2.8 2.4-1.5 1.1-2.6 2.8.2Z',
  ),
  i(
    'spade',
    'M12 3.5l6.8 6.8a4.2 4.2 0 0 1-6 5.9l-.8-.8-.8.8a4.2 4.2 0 0 1-6-5.9L12 3.5Z',
    'M12 15.4L14.5 20h-5L12 15.4Z',
    'pulse',
    'M12 4l6.2 6.2a3.8 3.8 0 0 1-5.4 5.4l-.8-.8-.8.8a3.8 3.8 0 0 1-5.4-5.4L12 4ZM12 15.5l2 4h-4Z',
  ),
  i(
    'sphere',
    c(12, 12, 9),
    'M3 12a9 3.2 0 0 0 18 0M12 3a3.8 9 0 0 0 0 18',
    'spin',
    c(12, 12, 8.5) + p('M3.5 12a8.5 3 0 0 0 17 0'),
  ),
  i(
    'sphere-plus',
    'M20.8 13.5A9 9 0 1 0 13.5 20.8M3 12a9 3.2 0 0 0 12 2.9',
    plusBadge,
    'trace',
    p('M20.4 13A8.5 8.5 0 1 0 13 20.4M3.5 12h10.5') + plusBadge,
  ),
  i(
    'square-check',
    r(4, 4, 16, 16, 2),
    'M8.5 12.2l2.3 2.3 4.7-5',
    'trace',
    r(4.5, 4.5, 15, 15, 1.5) + p('M9 12.2l2 2 4-4.2'),
  ),
  i(
    'square-dot',
    r(4, 4, 16, 16, 2),
    c(12, 12, 2.2),
    'pulse',
    r(4.5, 4.5, 15, 15, 1.5) + c(12, 12, 1.5),
  ),
  i(
    'square-minus',
    r(4, 4, 16, 16, 2),
    'M8.5 12h7',
    'trace',
    r(4.5, 4.5, 15, 15, 1.5) + p('M9 12h6'),
  ),
  i(
    'square-plus',
    r(4, 4, 16, 16, 2),
    'M12 8.5v7M8.5 12h7',
    'trace',
    r(4.5, 4.5, 15, 15, 1.5) + p('M12 9v6M9 12h6'),
  ),
  i(
    'square-rotated',
    'M12 3.2L20.8 12 12 20.8 3.2 12Z',
    null,
    'spin',
    'M12 4.2L19.8 12 12 19.8 4.2 12Z',
  ),
  i('square-rounded', r(4, 4, 16, 16, 4.5), null, 'pulse', r(4.5, 4.5, 15, 15, 4)),
  i(
    'square-x',
    r(4, 4, 16, 16, 2),
    'M9 9l6 6M15 9l-6 6',
    'trace',
    r(4.5, 4.5, 15, 15, 1.5) + p('M9.5 9.5l5 5M14.5 9.5l-5 5'),
  ),
  i(
    'triangle',
    'M12 4L3.5 19h17Z',
    null,
    'pulse',
    'M12 5L4.5 18.5h15Z',
  ),
  i(
    'triangle-inverted',
    'M12 20L3.5 5h17Z',
    null,
    'pulse',
    'M12 19L4.5 5.5h15Z',
  ),
  i(
    'triangle-square-circle',
    'M12 3.5l4 6.5H8Z',
    r(4, 13.5, 6, 6, 1) + c(17, 16.5, 3),
    'pulse',
    p('M12 4l3.5 5.8h-7Z') + r(4.5, 14, 5.5, 5.5, 0.5) + c(17, 16.7, 2.7),
  ),
  i(
    'triangles',
    'M12 4l4 7H8Z',
    'M8 13l4 7H4ZM16 13l4 7h-8Z',
    'pulse',
    'M12 4.5l3.5 6h-7ZM8 13.5l3.5 6h-7ZM16 13.5l3.5 6h-7Z',
  ),
];
