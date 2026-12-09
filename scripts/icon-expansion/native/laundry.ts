import { icon as i, c, p, r } from '../geometry.ts';

const tri = 'M12 4L3 19h18Z';
const minTri = 'M12 5.2L4.2 18.2h15.6Z';

const iron = 'M9 6h7.5a2.5 2.5 0 0 1 2.5 2.5V16H4v-1.5A4.5 4.5 0 0 1 8.5 10H19';
const minIron = 'M9.5 7h6.5a2 2 0 0 1 2 2v6.5H5v-1A4 4 0 0 1 9 10.5h9';

const dryBox = r(4, 4, 16, 16, 2);
const minDryBox = r(5, 5, 14, 14, 1.5);
const dryCircle = c(12, 12, 8);
const minDryCircle = c(12, 12, 7.2);

const tub = 'M3 6l1.8 10.2a2 2 0 0 0 2 1.8h10.4a2 2 0 0 0 2-1.8L21 6';
const minTub = 'M4 7l1.6 9.2a1.8 1.8 0 0 0 1.8 1.6h9.2a1.8 1.8 0 0 0 1.8-1.6L20 7';
const wave = 'M3.8 9.5c2 1.4 4.2 1.4 6.2 0s4-1.4 6 0 2.5 1 4.2 0';

const dots = (pts: [number, number][], rad = 0.8) => pts.map(([x, y]) => c(x, y, rad)).join('');

const washTemp = (name: string, pts: [number, number][]) =>
  i(
    name,
    p(tub) + p(wave),
    dots(pts, 0.75),
    'pulse',
    p(minTub) + dots(pts, 0.65),
  );

export const laundryIcons = [
  i('bleach', tri, null, 'pulse', minTri),
  i(
    'bleach-chlorine',
    tri,
    'M11 13.2a1.5 1.8 0 1 0 0 2.6M13.2 12.6V16h2.2',
    'pulse',
    p(minTri) + p('M11 13.5a1.3 1.5 0 1 0 0 2.2M13.2 13v3h1.8'),
  ),
  i(
    'bleach-no-chlorine',
    tri,
    'M10.5 19l5.2-8.8M14.5 19l3.2-5.4',
    'trace',
    p(minTri) + p('M10.5 18.2l4.8-8M14.5 18.2l2.8-4.8'),
  ),
  i('ironing', iron, null, 'sway', minIron),
  i('ironing-1', iron, dots([[12, 13]]), 'pulse', p(minIron) + dots([[12, 13]], 0.7)),
  i('ironing-2', iron, dots([[10.3, 13], [13.7, 13]]), 'pulse', p(minIron) + dots([[10.5, 13], [13.5, 13]], 0.7)),
  i('ironing-3', iron, dots([[9, 13], [12, 13], [15, 13]]), 'pulse', p(minIron) + dots([[9.2, 13], [12, 13], [14.8, 13]], 0.7)),
  i(
    'ironing-steam',
    iron,
    'M9 18.5l-1 2M12 18.5v2M15 18.5l1 2',
    'rise',
    p(minIron) + p('M9.5 18l-.8 1.8M12 18v1.8M14.5 18l.8 1.8'),
  ),
  i('wash', tub, wave, 'sway', p(minTub) + p('M4.6 10.2c2 1 4 1 6 0s4-1 5.4 0 2 .8 3.4 0')),
  i('wash-dry', dryBox, null, 'pulse', minDryBox),
  i('wash-dry-1', dryBox + c(12, 12, 5.5), dots([[12, 12]]), 'pulse', minDryBox + c(12, 12, 4.8) + dots([[12, 12]], 0.7)),
  i('wash-dry-2', dryBox + c(12, 12, 5.5), dots([[10.2, 12], [13.8, 12]]), 'pulse', minDryBox + c(12, 12, 4.8) + dots([[10.4, 12], [13.6, 12]], 0.7)),
  i('wash-dry-3', dryBox + c(12, 12, 5.5), dots([[9, 12], [12, 12], [15, 12]]), 'pulse', minDryBox + c(12, 12, 4.8) + dots([[9.3, 12], [12, 12], [14.7, 12]], 0.7)),
  i('wash-dry-a', dryCircle, 'M9.5 15.5l2.5-7 2.5 7M10.3 13.5h3.4', 'pulse', minDryCircle + p('M10 15l2-6 2 6M10.7 13.3h2.6')),
  i('wash-dry-dip', dryBox, 'M8.5 8v8M12 8v8M15.5 8v8', 'rise', minDryBox + p('M9 8.5v7M12 8.5v7M15 8.5v7')),
  i('wash-dry-f', dryCircle, 'M10 15.5v-7h4.5M10 12h3.5', 'pulse', minDryCircle + p('M10.2 15v-6h4M10.2 12h3')),
  i('wash-dry-flat', dryBox, 'M8 12h8', 'pulse', minDryBox + p('M8.5 12h7')),
  i('wash-dry-hang', dryBox, 'M5.5 5.5a8 8 0 0 0 13 0', 'sway', minDryBox + p('M6.5 6.5a7 7 0 0 0 11 0')),
  i('wash-dry-p', dryCircle, 'M10 15.5v-7h2.5a2 2 0 0 1 0 4H10', 'pulse', minDryCircle + p('M10.2 15v-6h2.2a1.8 1.8 0 0 1 0 3.6h-2.2')),
  i('wash-dry-shade', dryBox, 'M4 11l7-7M4 15l11-11', 'trace', minDryBox + p('M5 11.5L11.5 5M5 14.5L14.5 5')),
  i('wash-dry-w', dryCircle, 'M8.5 8.5l1.2 7 2.3-4.5 2.3 4.5 1.2-7', 'pulse', minDryCircle + p('M9 9l1 6 2-4 2 4 1-6')),
  i(
    'wash-eco',
    tub,
    'M3.8 9.5c2 1.4 4.2 1.4 6.2 0s4-1.4 6 0M14 17c0-3 2-5 5-5 0 3-2 5-5 5ZM14 17l2.5-2.5',
    'sway',
    p(minTub) + p('M14.2 16.5c0-2.6 1.8-4.3 4.3-4.3 0 2.6-1.8 4.3-4.3 4.3Z'),
  ),
  i(
    'wash-gentle',
    'M3 5l1.8 9.5a2 2 0 0 0 2 1.5h10.4a2 2 0 0 0 2-1.5L21 5M3.8 8.2c2 1.4 4.2 1.4 6.2 0s4-1.4 6 0 2.5 1 4.2 0',
    'M5 19h14M5 21.5h14',
    'sway',
    'M4 5.5l1.6 8.5a1.8 1.8 0 0 0 1.8 1.5h9.2a1.8 1.8 0 0 0 1.8-1.5L20 5.5M5.5 18.5h13M5.5 21h13',
  ),
  i(
    'wash-hand',
    tub,
    'M3.8 10.5c2 1.2 4 1.2 6 0M12 12V6.5a1 1 0 0 1 2 0V11m0-3.5a1 1 0 0 1 2 0V11m0-2.5a1 1 0 0 1 2 0V13a3 3 0 0 1-3 3h-1.5a3 3 0 0 1-2.5-1.5l-1-1.8a1 1 0 0 1 1.6-1.2L12 12',
    'sway',
    p(minTub) + p('M12 12V7a1 1 0 0 1 2 0v4h2.5a1.5 1.5 0 0 1 1.5 1.5v1a2.5 2.5 0 0 1-2.5 2.5H13'),
  ),
  i(
    'wash-press',
    'M3 5.5l1.8 9.5a2 2 0 0 0 2 1.5h10.4a2 2 0 0 0 2-1.5L21 5.5M3.8 8.8c2 1.4 4.2 1.4 6.2 0s4-1.4 6 0 2.5 1 4.2 0',
    'M5 20h14',
    'sway',
    'M4 6l1.6 8.5a1.8 1.8 0 0 0 1.8 1.5h9.2a1.8 1.8 0 0 0 1.8-1.5L20 6M5.5 19.5h13',
  ),
  washTemp('wash-temperature-1', [[12, 14]]),
  washTemp('wash-temperature-2', [[10.2, 14], [13.8, 14]]),
  washTemp('wash-temperature-3', [[9, 14], [12, 14], [15, 14]]),
  washTemp('wash-temperature-4', [[7.8, 14], [10.6, 14], [13.4, 14], [16.2, 14]]),
  washTemp('wash-temperature-5', [[9.2, 12.5], [12, 12.5], [14.8, 12.5], [10.6, 15.2], [13.4, 15.2]]),
  washTemp('wash-temperature-6', [[9.2, 12.5], [12, 12.5], [14.8, 12.5], [9.2, 15.2], [12, 15.2], [14.8, 15.2]]),
  i('wash-tumble-dry', dryBox, c(12, 12, 5.5), 'spin', minDryBox + c(12, 12, 4.8)),
];
