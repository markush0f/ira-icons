import { g, p } from './geometry.ts';
import { categoriesFor } from './categories.ts';
import { splitStrokes } from './stroke-reveal.ts';

type Ink = { d: string; phase: 'tip' | 'shaft' | 'branch'; reverse?: boolean };
// Custom head paths below are stored vertex-first; play them from the rear.
const tip = (d: string): Ink => ({ d, phase: 'tip', reverse: true });
const shaft = (d: string, reverse = false): Ink => ({ d, phase: 'shaft', reverse });
const branch = (d: string, reverse = false): Ink => ({ d, phase: 'branch', reverse });
type Reveal = { ink: Ink[]; fixed?: string[]; transform?: string; markup?: string };
const pose = (ink: Ink[], fixed: string[] = [], transform?: string, markup?: string): Reveal => ({ ink, fixed, transform, markup });

// Start on the rear ends of the arms and converge at the pointing vertex.
const head = (x: number, y: number, ax: number, ay: number, bx: number, by: number): Ink[] => [
  { d: `M${ax} ${ay}L${x} ${y}`, phase: 'tip' },
  { d: `M${bx} ${by}L${x} ${y}`, phase: 'tip' },
];
const up = (x: number, y: number, w: number) => head(x, y, x - w, y + w, x + w, y + w);
const down = (x: number, y: number, w: number) => head(x, y, x - w, y - w, x + w, y - w);
const left = (x: number, y: number, w: number) => head(x, y, x + w, y - w, x + w, y + w);
const right = (x: number, y: number, w: number) => head(x, y, x - w, y - w, x - w, y + w);
const rotate = (a: number) => `rotate(${a} 12 12)`;

const turns: Record<string, number> = { up: 0, right: 90, down: 180, left: 270, 'up-left': -45, 'up-right': 45, 'down-left': -135, 'down-right': 135 };
const own: Record<string, Reveal> = {
  'arrow-left': pose([...left(3, 12, 7), shaft('M3 12H21')]),
  'arrow-right': pose([...right(21, 12, 7), shaft('M21 12H3')]),
  'arrow-back': pose([...left(5, 15, 4), shaft('M5 15h10a4 4 0 0 0 0-8h-3')]),
  'arrow-forward': pose([...right(19, 15, 4), shaft('M19 15H9a4 4 0 0 1 0-8h3')]),
  'arrow-up-down': pose([...up(12, 3, 4), ...down(12, 21, 4), shaft('M12 3v9'), shaft('M12 21v-9')]),
  'chevron-up': pose(head(12, 8.5, 5, 15.5, 19, 15.5)),
  'chevron-down': pose(head(12, 15.5, 5, 8.5, 19, 8.5)),
  'chevron-left': pose(head(8.5, 12, 15.5, 5, 15.5, 19)),
  'chevron-right': pose(head(15.5, 12, 8.5, 5, 8.5, 19)),
  expand: pose([...head(20, 4, 14, 4, 20, 10), ...head(4, 20, 10, 20, 4, 14), shaft('M20 4l-6 6'), shaft('M4 20l6 -6')]),
  collapse: pose([...head(14, 10, 14, 5, 19, 10), ...head(10, 14, 5, 14, 10, 19), shaft('M14 10l6 -6'), shaft('M10 14l-6 6')]),
  move: pose([...up(12, 3, 3), ...down(12, 21, 3), ...left(3, 12, 3), ...right(21, 12, 3), ...['M12 3v9', 'M12 21v-9', 'M3 12h9', 'M21 12h-9'].map(d => shaft(d))]),
  refresh: pose([tip('M20 9v-5'), tip('M20 9h-5'), tip('M4 15v5'), tip('M4 15h5'), shaft('M4 9a8 8 0 0 1 13-3l3 3', true), shaft('M20 15a8 8 0 0 1-13 3l-3-3', true)]),
  signpost: pose([tip('M21 8l-4 -3'), tip('M21 8l-4 3'), tip('M4 16l3 -3'), tip('M4 16l3 3'), shaft('M17 5H4v6h13'), shaft('M7 13h13v6H7')], ['M12 3v18']),
};
own['arrow-left-right'] = { ...own['arrow-up-down'], transform: rotate(90) };
for (const [dir, a] of Object.entries(turns)) {
  own[`arrow-${dir}`] ??= pose([...up(12, 4, 6), shaft('M12 4V20')], [], rotate(a));
  if (a % 90 === 0) {
    own[`double-chevron-${dir}`] = pose([...up(12, 5, 6), ...up(12, 13, 6).map(({ d }) => shaft(d, true))], [], rotate(a));
    const target = dir === 'up' ? 'top' : dir === 'down' ? 'bottom' : dir;
    own[`arrow-to-${target}`] = pose([...up(12, 7, 4), shaft('M12 7v14')], ['M5 3h14'], rotate(a));
  } else {
    const x = dir.endsWith('left') ? 1 : -1, y = dir.startsWith('up') ? 1 : -1;
    own[`corner-${dir}`] = pose([...left(5, 11, 5), shaft('M19 19v-5a3 3 0 0 0-3-3H5', true)], [], `translate(12 12) scale(${x} ${y}) translate(-12 -12)`);
  }
}


export const manualArrowReveals = ['arrow-left', 'arrow-right', 'chevron-up', 'chevron-down', 'chevron-left', 'chevron-right', 'refresh'];
export function arrowRevealFor(name: string, geometry?: string) {
  if (Object.hasOwn(own, name)) return own[name];
  if (!geometry || !categoriesFor(name).includes('arrows')) return undefined;
  const groups = [...geometry.matchAll(/<path d="([^"]+)"\s*\/>/g)].map(([, d]) => splitStrokes(d));
  const totalPaths = groups.reduce((sum, parts) => sum + parts.length, 0);
  if (!totalPaths) return undefined;
  const ink: Ink[] = [];
  let groupIndex = 0;
  const markup = geometry.replace(/<path d="([^"]+)"\s*\/>/g, () => {
    const parts = groups[groupIndex++];
    const singleGroup = groups.length === 1;
    return parts.map((d, partIndex) => {
      const isTip = singleGroup
        ? (parts.length === 1 || partIndex === parts.length - 1)
        : groupIndex === groups.length;
      const step: Ink = isTip ? { d, phase: 'tip' } : { d, phase: 'shaft', reverse: true };
      ink.push(step);
      const rev = step.phase === 'tip' ? Boolean(step.reverse) : !step.reverse;
      return `<path data-ink="${step.phase}${rev ? '-back' : ''}" pathLength="1" d="${d}"/>`;
    }).join('');
  });
  return pose(ink, [], undefined, markup);
}

export function renderArrowReveal(name: string, { ink, fixed, transform, markup }: Reveal) {
  if (!ink.length || [...ink.map(({ d }) => d), ...(fixed ?? [])].some(d => !d)) throw Error(`Missing arrow geometry: ${name}`);
  const selector = `[data-ira-arrow-reveal="${name}"]`;
  const has = (phase: Ink['phase']) => ink.some(step => step.phase === phase);
  const phases = { branch: [0, 18], shaft: has('branch') ? [18, 40] : [0, 36], tip: has('shaft') ? (has('branch') ? [40, 60] : [36, 60]) : [0, 28] };
  // The route definitions run from the head back to their origins. Reverse
  // their playback while keeping the arrowhead arms aimed at the vertex.
  const playback = ink.map(step => ({ ...step, reverse: step.phase === 'tip' ? Boolean(step.reverse) : !step.reverse }));
  const rules = Object.entries(phases).flatMap(([phase, [start, finish]]) => [false, true].flatMap(reverse => {
    const part = `${phase}${reverse ? '-back' : ''}`;
    if (!playback.some(step => step.phase === phase && step.reverse === reverse)) return [];
    const key = `ira-arrow-${name}-${part}`;
    const hidden = `${reverse ? '-' : ''}1`;
    return [
      `        @keyframes ${key} { ${start ? `0%, ${start}%` : '0%'} { stroke-dashoffset: ${hidden}; opacity: 0; } ${start + .4}% { opacity: 1; } ${finish}%, 88% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }`,
      `        ${selector} [data-ink="${part}"] { animation: ${key} 2.4s linear infinite; }`,
    ];
  }));
  const reference = fixed?.length ? `<g data-reference="">${fixed.map(item => item.startsWith('<') ? item : p(item)).join('')}</g>` : '';
  if (reference) {
    const key = `ira-arrow-${name}-reference`;
    rules.push(
      `        @keyframes ${key} { 0%, 8% { opacity: 0; } 24%, 88% { opacity: 1; } 100% { opacity: 0; } }`,
      `        ${selector} [data-reference] { animation: ${key} 2.4s ease-out infinite; }`,
    );
  }
  const drawing = markup ?? (reference + playback.map(({ d, phase, reverse }) => `<path data-ink="${phase}${reverse ? '-back' : ''}" pathLength="1" d="${d}"/>`).join(''));
  return ['<!-- Motion: trace the route from its origin to the destination, then finish the arrowhead. -->', '<style>', '    @media (prefers-reduced-motion: no-preference) {', `        ${selector} [data-ink] { stroke-dasharray: 1 1; }`, ...rules, '    }', '</style>', `<g data-ira-arrow-reveal="${name}">${transform ? g(transform, drawing) : drawing}</g>`];
}
