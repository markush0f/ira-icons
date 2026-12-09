import { icon as i, c, r, p, g } from '../geometry.ts';

const rot = (deg: number, value: string) => g(`rotate(${deg} 12 12)`, value);

// Directional arrow with tail ornament: base points DOWN (12,4 -> 12,19)
const tailArrow = (
  name: string,
  deg: number,
  tail: string,
  minTail: string,
  shaft = 'M12 8v12M8 16l4 4 4-4',
  minShaft = 'M12 9v10M9 16l3 3 3-3',
) => {
  const o = deg === 0 ? shaft : rot(deg, shaft);
  const d = deg === 0 ? tail : rot(deg, tail);
  const m = deg === 0 ? p(minShaft) + minTail : rot(deg, p(minShaft) + minTail);
  return i(name, o, d, 'rise', m);
};

// Transition icon: base points BOTTOM (top capsule -> arrow -> bottom capsule)
const transitionIcon = (name: string, deg: number) => {
  const baseOut = r(6, 3, 12, 5, 2.5) + r(6, 16, 12, 5, 2.5);
  const baseDet = 'M12 8v8M9.5 13.5L12 16l2.5-2.5';
  const baseMin = r(7, 4, 10, 4, 2) + r(7, 16, 10, 4, 2) + p('M12 8v8M10 14l2 2 2-2');
  return i(
    name,
    deg === 0 ? baseOut : rot(deg, baseOut),
    deg === 0 ? baseDet : rot(deg, baseDet),
    'rise',
    deg === 0 ? baseMin : rot(deg, baseMin),
  );
};

export const arrowsIcons = [
  // Autofit family
  i(
    'arrow-autofit-content',
    'M4 14v5h16v-5',
    'M5 9h14M8 6L5 9l3 3M16 6l3 3-3 3',
    'trace',
    'M5 15v3h14v-3M6 9h12M8 7L6 9l2 2M16 7l2 2-2 2',
  ),
  i(
    'arrow-autofit-height',
    'M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6',
    'M18 4v16M15 7l3-3 3 3M15 17l3 3 3-3',
    'rise',
    'M11 5H6v14h5M18 5v14M16 7l2-2 2 2M16 17l2 2 2-2',
  ),
  i(
    'arrow-autofit-left',
    'M20 12V6a2 2 0 0 0-2-2H8',
    'M4 18h16M7 15l-3 3 3 3',
    'trace',
    'M19 11V5H9M5 18h14M7 16l-2 2 2 2',
  ),
  i(
    'arrow-autofit-right',
    'M4 12V6a2 2 0 0 1 2-2h10',
    'M4 18h16M17 15l3 3-3 3',
    'trace',
    'M5 11V5h10M5 18h14M17 16l2 2-2 2',
  ),
  i(
    'arrow-autofit-width',
    'M4 12V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6',
    'M4 18h16M7 15l-3 3 3 3M17 15l3 3-3 3',
    'trace',
    'M5 11V5h14v6M5 18h14M7 16l-2 2 2 2M17 16l2 2-2 2',
  ),

  // Back / Forward / Bounce / Capsule / Guide / Iteration / Fork
  i(
    'arrow-back',
    'M9 11l-4 4 4 4',
    'M5 15h10a4 4 0 0 0 0-8h-3',
    'trace',
    'M8 12l-3 3 3 3M5 15h9.5a3.5 3.5 0 0 0 0-7H12',
  ),
  i(
    'arrow-badge-left',
    'M11 17h6l-4-5 4-5h-6l-4 5 4 5Z',
    null,
    'pulse',
    'M11 16h5l-3.5-4L16 8h-5l-3.5 4 3.5 4Z',
  ),
  i(
    'arrow-badge-right',
    'M13 7H7l4 5-4 5h6l4-5-4-5Z',
    null,
    'pulse',
    'M13 8H8l3.5 4L8 16h5l3.5-4L13 8Z',
  ),
  i(
    'arrow-bar-both',
    'M12 4v16',
    'M4 12h5M6 9l-3 3 3 3M15 12h5M18 9l3 3-3 3',
    'trace',
    'M12 5v14M4 12h5M6 10l-2 2 2 2M15 12h5M18 10l2 2-2 2',
  ),
  i(
    'arrow-bar-left',
    'M4 5v14',
    'M20 12H8M12 8l-4 4 4 4',
    'trace',
    'M5 6v12M19 12H9M12 9l-3 3 3 3',
  ),
  i(
    'arrow-bar-right',
    'M20 5v14',
    'M4 12h12M12 8l4 4-4 4',
    'trace',
    'M19 6v12M5 12h10M12 9l3 3-3 3',
  ),
  i(
    'arrow-bear-left',
    'M14 20v-7.5L8 6.5',
    'M8 11V6.5h4.5',
    'trace',
    'M14 19v-7L8.5 7M8.5 10.5V7H12',
  ),
  i(
    'arrow-bear-right',
    'M10 20v-7.5L16 6.5',
    'M16 11V6.5h-4.5',
    'trace',
    'M10 19v-7L15.5 7M15.5 10.5V7H12',
  ),
  i(
    'arrow-big-left',
    'M20 9v6h-8v4l-8-7 8-7v4h8Z',
    null,
    'pulse',
    'M19 10v4h-7v3l-7-5 7-5v3h7Z',
  ),
  i(
    'arrow-big-right',
    'M4 9v6h8v4l8-7-8-7v4H4Z',
    null,
    'pulse',
    'M5 10v4h7v3l7-5-7-5v3H5Z',
  ),
  i(
    'arrow-bounce',
    'M4 7l6.5 10L20 7',
    'M15 7h5v5',
    'trace',
    'M5 8l5.5 8L19 8M15 8h4v4',
  ),
  i(
    'arrow-capsule',
    'M18 15a6 6 0 1 1-12 0V9a6 6 0 1 1 12 0v2',
    'M15 8l3 3 3-3',
    'trace',
    'M17 15a5 5 0 1 1-10 0V9a5 5 0 1 1 10 0v2M15 9l2 2 2-2',
  ),
  i(
    'arrow-curve-left',
    'M14 20v-4a6 6 0 0 0-6-6H6',
    'M9 7L6 10l3 3',
    'trace',
    'M14 19v-3.5A5.5 5.5 0 0 0 8.5 10H6.5M9 7.5L6.5 10 9 12.5',
  ),
  i(
    'arrow-curve-right',
    'M10 20v-4a6 6 0 0 1 6-6h2',
    'M15 7l3 3-3 3',
    'trace',
    'M10 19v-3.5A5.5 5.5 0 0 1 15.5 10h2M15 7.5L17.5 10 15 12.5',
  ),

  // Down styled arrows
  tailArrow('arrow-down-bar', 0, p('M9 4h6'), p('M9.5 5h5'), 'M12 4v16M8 16l4 4 4-4', 'M12 5v14M9 16l3 3 3-3'),
  tailArrow('arrow-down-circle', 0, c(12, 5.5, 2.2), c(12, 6, 1.8)),
  i(
    'arrow-down-dashed',
    'M12 4v2M12 9v2M12 14v6',
    'M8 16l4 4 4-4',
    'rise',
    'M12 5v2M12 10v2M12 15v4M9 16l3 3 3-3',
  ),
  tailArrow('arrow-down-rhombus', 0, p('M12 3l2.5 2.5L12 8 9.5 5.5Z'), p('M12 4l2 2-2 2-2-2Z')),
  tailArrow('arrow-down-square', 0, r(10, 3.5, 4, 4, 0.5), r(10.5, 4.5, 3, 3)),
  tailArrow('arrow-down-tail', 0, p('M9 3l3 3 3-3'), p('M9.5 4l2.5 2.5L14.5 4'), 'M12 6v14M8 16l4 4 4-4', 'M12 6.5v12.5M9 16l3 3 3-3'),

  // Elbow / Fork / Forward / Guide / Iteration
  i(
    'arrow-elbow-left',
    'M18 17l-6-6-6 6',
    'M6 12v5h5',
    'trace',
    'M17 16l-5-5-5 5M7 12v4h4',
  ),
  i(
    'arrow-elbow-right',
    'M6 17l6-6 6 6',
    'M18 12v5h-5',
    'trace',
    'M7 16l5-5 5 5M17 12v4h-4',
  ),
  i(
    'arrow-fork',
    'M12 20v-7l-6-6M12 13l6-6',
    'M6 11V7h4M14 7h4v4',
    'trace',
    'M12 19v-6.5L7 7.5M12 12.5l5-5M7 10.5v-3h3M14 7.5h3v3',
  ),
  i(
    'arrow-forward',
    'M15 11l4 4-4 4',
    'M19 15H9a4 4 0 0 1 0-8h3',
    'trace',
    'M16 12l3 3-3 3M19 15H9.5a3.5 3.5 0 0 1 0-7H12',
  ),
  i(
    'arrow-guide',
    c(5, 19, 2),
    'M7 19h3a2 2 0 0 0 2-2V9a2 2 0 0 1 2-2h6M17 4l3 3-3 3',
    'trace',
    c(5.5, 18.5, 1.5) + p('M7 18.5h3a2 2 0 0 0 2-2v-7a2 2 0 0 1 2-2h5M16.5 5L19 7.5 16.5 10'),
  ),
  i(
    'arrow-iteration',
    'M8.5 16a5.5 5.5 0 1 1 5.5-5.5V15',
    'M4 16h16M17 13l3 3-3 3',
    'spin',
    'M8.5 15.5a5 5 0 1 1 5-5V15M5 16h14M16.5 13.5L19 16l-2.5 2.5',
  ),

  // Left styled arrows (rotate 90 deg from down -> points left!)
  tailArrow('arrow-left-bar', 90, p('M9 4h6'), p('M9.5 5h5'), 'M12 4v16M8 16l4 4 4-4', 'M12 5v14M9 16l3 3 3-3'),
  tailArrow('arrow-left-circle', 90, c(12, 5.5, 2.2), c(12, 6, 1.8)),
  i(
    'arrow-left-dashed',
    'M20 12h-2M15 12h-2M10 12H4',
    'M8 8l-4 4 4 4',
    'trace',
    'M19 12h-2M14 12h-2M9 12H5M8 9l-3 3 3 3',
  ),
  tailArrow('arrow-left-rhombus', 90, p('M12 3l2.5 2.5L12 8 9.5 5.5Z'), p('M12 4l2 2-2 2-2-2Z')),
  tailArrow('arrow-left-square', 90, r(10, 3.5, 4, 4, 0.5), r(10.5, 4.5, 3, 3)),
  tailArrow('arrow-left-tail', 90, p('M9 3l3 3 3-3'), p('M9.5 4l2.5 2.5L14.5 4'), 'M12 6v14M8 16l4 4 4-4', 'M12 6.5v12.5M9 16l3 3 3-3'),

  // Loop / Merge / Move / Narrow / Ramp
  i(
    'arrow-loop-left',
    'M13 20V8a4 4 0 1 1 4 4H5',
    'M8 9l-3 3 3 3',
    'trace',
    'M13 19V8.5a3.5 3.5 0 1 1 3.5 3.5H6M8.5 9.5L6 12l2.5 2.5',
  ),
  i(
    'arrow-loop-right',
    'M11 20V8a4 4 0 1 0-4 4h12',
    'M16 9l3 3-3 3',
    'trace',
    'M11 19V8.5a3.5 3.5 0 1 0-3.5 3.5H18M15.5 9.5L18 12l-2.5 2.5',
  ),
  i(
    'arrow-merge',
    'M12 5v7l-5 8M12 12l5 8',
    'M8 9l4-4 4 4',
    'rise',
    'M12 6v6l-4.5 7M12 12l4.5 7M9 9l3-3 3 3',
  ),
  i(
    'arrow-merge-both',
    'M12 5v15M17 19c-2-3-5-5-5-9M7 19c2-3 5-5 5-9',
    'M8 9l4-4 4 4',
    'rise',
    'M12 6v13M16.5 18.5C15 16 12 14 12 10.5M7.5 18.5C9 16 12 14 12 10.5M9 9l3-3 3 3',
  ),
  i(
    'arrow-merge-left',
    'M12 5v15M18 19c-2.5-3-6-5-6-9',
    'M8 9l4-4 4 4',
    'rise',
    'M12 6v13M17 18.5c-2-2.5-5-4.5-5-8M9 9l3-3 3 3',
  ),
  i(
    'arrow-merge-right',
    'M12 5v15M6 19c2.5-3 6-5 6-9',
    'M8 9l4-4 4 4',
    'rise',
    'M12 6v13M7 18.5c2-2.5 5-4.5 5-8M9 9l3-3 3 3',
  ),
  i(
    'arrow-move-left',
    'M13 5v14',
    'M10 12H4M7 9l-3 3 3 3M17 12h3',
    'trace',
    'M13 6v12M10 12H5M7.5 9.5L5 12l2.5 2.5',
  ),
  i(
    'arrow-move-right',
    'M11 5v14',
    'M14 12h6M17 9l3 3-3 3M7 12H4',
    'trace',
    'M11 6v12M14 12h5M16.5 9.5L19 12l-2.5 2.5',
  ),
  i(
    'arrow-narrow-left',
    'M5 12h14',
    'M9 8l-4 4 4 4',
    'trace',
    'M6 12h12M9 9l-3 3 3 3',
  ),
  i(
    'arrow-narrow-right',
    'M5 12h14',
    'M15 8l4 4-4 4',
    'trace',
    'M6 12h12M15 9l3 3-3 3',
  ),
  i(
    'arrow-ramp-left',
    'M15 20V5M15 16c0-4-3-7-8-7',
    'M12 8l3-3 3 3M10 6L7 9l3 3',
    'trace',
    'M15 19V6M15 15c0-3.5-2.5-6-7-6M12.5 8.5L15 6l2.5 2.5M10 7L8 9l2 2',
  ),
  i(
    'arrow-ramp-right',
    'M9 20V5M9 16c0-4 3-7 8-7',
    'M6 8l3-3 3 3M14 6l3 3-3 3',
    'trace',
    'M9 19V6M9 15c0-3.5 2.5-6 7-6M6.5 8.5L9 6l2.5 2.5M14 7l2 2-2 2',
  ),

  // Right styled arrows (rotate 270 deg from down -> points right!)
  tailArrow('arrow-right-bar', 270, p('M9 4h6'), p('M9.5 5h5'), 'M12 4v16M8 16l4 4 4-4', 'M12 5v14M9 16l3 3 3-3'),
  tailArrow('arrow-right-circle', 270, c(12, 5.5, 2.2), c(12, 6, 1.8)),
  i(
    'arrow-right-dashed',
    'M4 12h2M9 12h2M14 12h6',
    'M16 8l4 4-4 4',
    'trace',
    'M5 12h2M10 12h2M15 12h4M16 9l3 3-3 3',
  ),
  tailArrow('arrow-right-rhombus', 270, p('M12 3l2.5 2.5L12 8 9.5 5.5Z'), p('M12 4l2 2-2 2-2-2Z')),
  tailArrow('arrow-right-square', 270, r(10, 3.5, 4, 4, 0.5), r(10.5, 4.5, 3, 3)),
  tailArrow('arrow-right-tail', 270, p('M9 3l3 3 3-3'), p('M9.5 4l2.5 2.5L14.5 4'), 'M12 6v14M8 16l4 4 4-4', 'M12 6.5v12.5M9 16l3 3 3-3'),

  // Rotary family
  i(
    'arrow-rotary-left',
    c(15, 10, 3) + p('M15 13v7'),
    'M12 10H4M7 7l-3 3 3 3',
    'trace',
    c(15, 10, 2.5) + p('M15 12.5V19M12.5 10H5M7.5 7.5L5 10l2.5 2.5'),
  ),
  i(
    'arrow-rotary-right',
    c(9, 10, 3) + p('M9 13v7'),
    'M12 10h8M17 7l3 3-3 3',
    'trace',
    c(9, 10, 2.5) + p('M9 12.5V19M11.5 10H19M16.5 7.5L19 10l-2.5 2.5'),
  ),
  i(
    'arrow-rotary-straight',
    c(12, 13, 3) + p('M12 16v4'),
    'M12 10V4M9 7l3-3 3 3',
    'rise',
    c(12, 13, 2.5) + p('M12 15.5V19M12 10.5V5M9.5 7.5L12 5l2.5 2.5'),
  ),

  // Multi-arrows (`arrows-*`)
  i(
    'arrows-cross',
    'M5 19L19 5M5 5l14 14',
    'M15 5h4v4M15 19h4v-4',
    'trace',
    'M6 18L18 6M6 6l12 12M15 6h3v3M15 18h3v-3',
  ),
  i(
    'arrows-diagonal',
    'M16 4h4v4M14 10l6-6M8 20H4v-4M4 20l6-6',
    null,
    'pulse',
    'M15 5h4v4M14 10l5-5M9 19H5v-4M5 19l5-5',
  ),
  i(
    'arrows-diff',
    'M11 16h10M18 13l3 3-3 3',
    'M13 8H3M6 5L3 8l3 3',
    'trace',
    'M11 16h9M17.5 13.5L20 16l-2.5 2.5M13 8H4M6.5 5.5L4 8l2.5 2.5',
  ),
  i(
    'arrows-exchange',
    'M7 10h14l-4-4',
    'M17 14H3l4 4',
    'trace',
    'M8 10h12l-3.5-3.5M16 14H4l3.5 3.5',
  ),
  i(
    'arrows-horizontal',
    'M4 12h16',
    'M8 8l-4 4 4 4M16 8l4 4-4 4',
    'trace',
    'M5 12h14M8 9l-3 3 3 3M16 9l3 3-3 3',
  ),
  i(
    'arrows-join',
    'M4 7h4l3.5 5H20M4 17h4l3.5-5',
    'M17 9l3 3-3 3',
    'trace',
    'M5 8h3.5l3 4H19M5 16h3.5l3-4M16.5 9.5L19 12l-2.5 2.5',
  ),
  i(
    'arrows-left',
    'M4 8h16M4 16h16',
    'M8 5L4 8l4 3M8 13l-4 3 4 3',
    'trace',
    'M5 8h14M5 16h14M8 6L5 8l3 2M8 14l-3 2 3 2',
  ),
  i(
    'arrows-maximize',
    'M4 8V4h4M4 4l5 5M20 8V4h-4M20 4l-5 5',
    'M4 16v4h4M4 20l5-5M20 16v4h-4M20 20l-5-5',
    'pulse',
    'M5 8V5h3M5 5l4 4M19 8V5h-3M19 5l-4 4M5 16v3h3M5 19l4-4M19 16v3h-3M19 19l-4-4',
  ),
  i(
    'arrows-minimize',
    'M5 9h4V5M4 4l5 5M19 9h-4V5M20 4l-5 5',
    'M5 15h4v4M4 20l5-5M19 15h-4v4M20 20l-5-5',
    'pulse',
    'M6 9h3V6M5 5l4 4M18 9h-3V6M19 5l-4 4M6 15h3v3M5 19l4-4M18 15h-3v3M19 19l-4-4',
  ),
  i(
    'arrows-move',
    'M12 3v18M3 12h18',
    'M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
    'pulse',
    'M12 4v16M4 12h16M9.5 6.5L12 4l2.5 2.5M9.5 17.5L12 20l2.5-2.5M6.5 9.5L4 12l2.5 2.5M17.5 9.5L20 12l-2.5 2.5',
  ),
  i(
    'arrows-random',
    'M4 18l5-4 4-6 6-3M4 8l5 3 4 5 6 3',
    'M16 4l3 1-1 3M16 20l3-1-1-3',
    'trace',
    'M5 17l4.5-3.5L13 8l5-2.5M5 9l4.5 2.5L13 16l5 2.5M16 4.5l2 1-1 2M16 19.5l2-1-1-2',
  ),
  i(
    'arrows-right',
    'M4 8h16M4 16h16',
    'M16 5l4 3-4 3M16 13l4 3-4 3',
    'trace',
    'M5 8h14M5 16h14M16 6l3 2-3 2M16 14l3 2-3 2',
  ),
  i(
    'arrows-shuffle',
    'M4 17h3a5 5 0 0 0 4-2l2-6a5 5 0 0 1 4-2h3M4 7h3a5 5 0 0 1 4 2l2 6a5 5 0 0 0 4 2h3',
    'M17 4l3 3-3 3M17 14l3 3-3 3',
    'trace',
    'M5 16h2.5l4-8H19M5 8h2.5l4 8H19M16.5 5.5L19 8l-2.5 2.5M16.5 13.5L19 16l-2.5 2.5',
  ),
  i(
    'arrows-sort',
    'M7 5v14M17 5v14',
    'M4 8l3-3 3 3M14 16l3 3 3-3',
    'rise',
    'M7.5 6v12M16.5 6v12M5 8.5L7.5 6 10 8.5M14 15.5l2.5 2.5 2.5-2.5',
  ),
  i(
    'arrows-split',
    'M4 12h7l3.5-5H20M11 12l3.5 5H20',
    'M17 4l3 3-3 3M17 14l3 3-3 3',
    'trace',
    'M5 12h6l3-4.5H19M11 12l3 4.5H19M16.5 5.5L19 7.5 16.5 9.5M16.5 14.5L19 16.5 16.5 18.5',
  ),
  i(
    'arrows-vertical',
    'M12 4v16',
    'M8 8l4-4 4 4M8 16l4 4 4-4',
    'rise',
    'M12 5v14M9 8l3-3 3 3M9 16l3 3 3-3',
  ),

  // Axis / Carets / Chevrons / Fold / Login
  i(
    'axis-y',
    'M7 4v16M4 7l3-3 3 3',
    'M11 20h1.5M15 20h1.5M19 20h1',
    'rise',
    'M7 5v14M4.5 7.5L7 5l2.5 2.5M11 19h8',
  ),
  i(
    'caret-left',
    'M15 6l-6 6 6 6Z',
    null,
    'pulse',
    'M14.5 7.5L10 12l4.5 4.5Z',
  ),
  i(
    'caret-right',
    'M9 6l6 6-6 6Z',
    null,
    'pulse',
    'M9.5 7.5L14 12l-4.5 4.5Z',
  ),
  i(
    'chevrons-left',
    'M11 6l-6 6 6 6',
    'M17 6l-6 6 6 6',
    'trace',
    'M11 7l-5 5 5 5M16 7l-5 5 5 5',
  ),
  i(
    'chevrons-right',
    'M7 6l6 6-6 6',
    'M13 6l6 6-6 6',
    'trace',
    'M8 7l5 5-5 5M13 7l5 5-5 5',
  ),
  i(
    'fold',
    'M4 12h3M10.5 12h3M17 12h3',
    'M12 3v6M9 6l3 3 3-3M12 21v-6M9 18l3-3 3 3',
    'pulse',
    'M5 12h14M12 4v5M9.5 6.5L12 9l2.5-2.5M12 20v-5M9.5 17.5L12 15l2.5 2.5',
  ),
  i(
    'login',
    'M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4',
    'M4 12h11M11 8l4 4-4 4',
    'trace',
    'M14 5h5v14h-5M5 12h9M11 9l3 3-3 3',
  ),

  // Refresh / Reload / Rotate
  i(
    'refresh-alert',
    'M20 11a8 8 0 0 0-15-3M4 4v4h4M4 13a8 8 0 0 0 15 3M20 20v-4h-4',
    'M12 8v4M12 15.5v.5',
    'spin',
    'M19 11a7 7 0 0 0-13-2.5M5 5v3.5h3.5M5 13a7 7 0 0 0 13 2.5M19 19v-3.5h-3.5M12 9v3M12 14.5v.5',
  ),
  i(
    'refresh-dot',
    'M20 11a8 8 0 0 0-15-3M4 4v4h4M4 13a8 8 0 0 0 15 3M20 20v-4h-4',
    c(12, 12, 1.5),
    'spin',
    p('M19 11a7 7 0 0 0-13-2.5M5 5v3.5h3.5M5 13a7 7 0 0 0 13 2.5M19 19v-3.5h-3.5') + c(12, 12, 1.2),
  ),
  i(
    'reload',
    'M19.5 13.5a7.8 7.8 0 1 1-1-5.8',
    'M19.5 4v4h-4',
    'spin',
    'M19 13a7 7 0 1 1-1-5M19 5v3.5h-3.5',
  ),
  i(
    'rotate',
    'M4.5 10a8 8 0 1 1 1.5 7',
    'M4.5 5v5h5',
    'spin',
    'M5.5 10a7 7 0 1 1 1.5 6M5.5 6v4h4',
  ),
  i(
    'rotate-clockwise',
    'M19.5 10a8 8 0 1 0-1.5 7',
    'M19.5 5v5h-5',
    'spin',
    'M18.5 10a7 7 0 1 0-1.5 6M18.5 6v4h-4',
  ),
  i(
    'rotate-dot',
    'M19.5 10a8 8 0 1 0-1.5 7M19.5 5v5h-5',
    c(12, 12, 1.5),
    'spin',
    p('M18.5 10a7 7 0 1 0-1.5 6M18.5 6v4h-4') + c(12, 12, 1.2),
  ),
  i(
    'rotate-rectangle',
    'M16.5 15l-4.5 4.5L5.5 13 10 8.5 16.5 15Z',
    'M15 4a6 6 0 0 1 5 6M20 6v4h-4',
    'spin',
    'M16 15l-4 4-6-6 4-4 6 6ZM15 5a5 5 0 0 1 4 5M19 7v3h-3',
  ),

  // Select / Selector / Step / Swipe / Switch
  i(
    'select',
    'M4 7V5a1 1 0 0 1 1-1h2M4 11v2M4 17v2a1 1 0 0 0 1 1h2M11 4h2M17 4h2a1 1 0 0 1 1 1v2M20 11v2M11 20h2',
    'M15 15l5 2-2.2 1-1 2.2-1.8-5.2Z',
    'pulse',
    'M5 7V5h2M5 17v2h2M17 5h2v2M15 15l4 1.8-2 .8-.8 2L15 15Z',
  ),
  i(
    'selector',
    'M8 9l4-4 4 4',
    'M8 15l4 4 4-4',
    'pulse',
    'M9 9l3-3 3 3M9 15l3 3 3-3',
  ),
  i(
    'step-into',
    c(12, 19, 2),
    'M12 4v10M8.5 10.5L12 14l3.5-3.5',
    'rise',
    c(12, 18.5, 1.6) + p('M12 5v8.5M9.5 11L12 13.5 14.5 11'),
  ),
  i(
    'step-out',
    c(12, 19, 2),
    'M12 14V4M8.5 7.5L12 4l3.5 3.5',
    'rise',
    c(12, 18.5, 1.6) + p('M12 13.5V5M9.5 7.5L12 5l2.5 2.5'),
  ),
  i(
    'swipe-left',
    c(16, 12, 4),
    'M12 12H4M7 9l-3 3 3 3',
    'trace',
    c(16, 12, 3) + p('M13 12H5M7.5 9.5L5 12l2.5 2.5'),
  ),
  i(
    'swipe-right',
    c(8, 12, 4),
    'M12 12h8M17 9l3 3-3 3',
    'trace',
    c(8, 12, 3) + p('M11 12h8M16.5 9.5L19 12l-2.5 2.5'),
  ),
  i(
    'switch',
    'M4 17l5-5-5-5M15 7h5v5',
    'M9 12h6l5-5M15 17h5v-5M15 12l5 5',
    'trace',
    'M5 16l4-4-4-4M9 12h5l5-5M16 7h3v3M14 12l5 5M16 17h3v-3',
  ),
  i(
    'switch-horizontal',
    'M4 16h16M8 12l-4 4 4 4',
    'M20 8H4M16 4l4 4-4 4',
    'trace',
    'M5 16h14M8 13l-3 3 3 3M19 8H5M16 5l3 3-3 3',
  ),
  i(
    'switch-vertical',
    'M8 4v16M4 8l4-4 4 4',
    'M16 20V4M12 16l4 4 4-4',
    'rise',
    'M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3',
  ),

  // Transition family
  transitionIcon('transition-bottom', 0),
  transitionIcon('transition-left', 90),
  transitionIcon('transition-right', 270),
  transitionIcon('transition-top', 180),
];
