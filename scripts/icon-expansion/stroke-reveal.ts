import { SVGPathData, type SVGCommand } from 'svg-pathdata';
import { normalizeRings } from './design-reveal.ts';

// Split pen lifts into independent strokes. A compound path must never reveal
// several disconnected pieces from unrelated points on the same dash timeline.
export function splitStrokes(d: string) {
  const paths: SVGCommand[][] = [];
  for (const command of new SVGPathData(d).toAbs().normalizeHVZ(false).commands) {
    if (command.type === SVGPathData.MOVE_TO) paths.push([command]);
    else paths.at(-1)!.push(command);
  }
  return paths.filter(path => path.length > 1).map(path => new SVGPathData(path).encode());
}

function pathLengthEstimate(d: string) {
  let len = 0, cx = 0, cy = 0;
  for (const cmd of new SVGPathData(d).toAbs().normalizeHVZ(false).commands) {
    if (cmd.type === SVGPathData.MOVE_TO) {
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === SVGPathData.LINE_TO) {
      len += Math.hypot(cmd.x - cx, cmd.y - cy);
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === SVGPathData.CURVE_TO) {
      const chord = Math.hypot(cmd.x - cx, cmd.y - cy);
      const poly = Math.hypot(cmd.x1 - cx, cmd.y1 - cy) + Math.hypot(cmd.x2 - cmd.x1, cmd.y2 - cmd.y1) + Math.hypot(cmd.x - cmd.x2, cmd.y - cmd.y2);
      len += 0.5 * (chord + poly);
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === SVGPathData.QUAD_TO) {
      const chord = Math.hypot(cmd.x - cx, cmd.y - cy);
      const poly = Math.hypot(cmd.x1 - cx, cmd.y1 - cy) + Math.hypot(cmd.x - cmd.x1, cmd.y - cmd.y1);
      len += 0.5 * (chord + poly);
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === SVGPathData.ARC) {
      const chord = Math.hypot(cmd.x - cx, cmd.y - cy);
      const r = (Math.abs(cmd.rX) + Math.abs(cmd.rY)) / 2;
      if (r > 0 && chord > 0) {
        let angle = 2 * Math.asin(Math.min(1, chord / (2 * r)));
        if (cmd.lArcFlag) angle = 2 * Math.PI - angle;
        len += r * angle;
      } else {
        len += chord;
      }
      cx = cmd.x; cy = cmd.y;
    }
  }
  return Math.max(2, len) ** 0.75;
}

function rectPerimeter(attrs: string) {
  const w = Number(attrs.match(/\bwidth="([^"]+)"/)?.[1] ?? 0);
  const h = Number(attrs.match(/\bheight="([^"]+)"/)?.[1] ?? 0);
  return Math.max(2, 2 * (w + h)) ** 0.75;
}

export function renderStrokeReveal(name: string, body: string) {
  const strokes: { id: number; filled: boolean; length: number }[] = [];
  const scope = `[data-ira-stroke-reveal="${name}"]`;
  const mark = (tag: string, attrs: string, d?: string) => {
    const id = strokes.length;
    const filled = /\bfill="(?!none\b|transparent\b)[^"]+"/.test(attrs);
    const length = d === undefined ? rectPerimeter(attrs) : pathLengthEstimate(d);
    strokes.push({ id, filled, length });
    const clean = attrs.replace(/\s*(?:pathLength|data-design-ink)="[^"]*"/g, '').trim();
    return `<${tag} data-ira-line="${id}" pathLength="1"${clean ? ' '+clean : ''}${d === undefined ? '' : ` d="${d}"`}/>`;
  };
  const drawing = normalizeRings(body).replace(/<(path|rect)\b([^>]*?)\s*\/>/g, (_, tag: string, attrs: string) => {
    if (tag === 'rect') return mark(tag, attrs);
    const d = attrs.match(/\bd="([^"]+)"/)?.[1];
    if (!d) throw Error(`Missing stroke geometry: ${name}`);
    const attributes = attrs.replace(/\s*\bd="[^"]+"/, '');
    // Filled compound shapes must retain their winding/holes as one path.
    const parts = /\bfill="(?!none\b|transparent\b)[^"]+"/.test(attrs) ? [d] : splitStrokes(d);
    return parts.map(part => mark(tag, attributes, part)).join('');
  });
  if (!strokes.length || /<(?:path|rect|circle)\b(?![^>]*data-ira-line=)/.test(drawing)) {
    throw Error(`Untraced geometry: ${name}`);
  }
  const round = (value: number) => Number(value.toFixed(4));
  const totalLength = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
  let cursor = 0;
  const rules = strokes.flatMap(({ id, filled, length }) => {
    const start = round(60 * cursor / totalLength);
    cursor += length;
    const end = round(60 * cursor / totalLength);
    const key = `ira-stroke-${name}-${id}`;
    const frames = `${start ? `0%, ${start}%` : '0%'} { stroke-dashoffset: 1; opacity: 0;${filled ? ' fill-opacity: 0;' : ''} } ${round(start + Math.min(.4,(end-start)/4))}% { opacity: 1; } ${filled ? `${round(end-Math.min(.4,(end-start)/4))}% { fill-opacity: 0; } ` : ''}${end}%, 88% { stroke-dashoffset: 0; opacity: 1;${filled ? ' fill-opacity: 1;' : ''} } 100% { stroke-dashoffset: 0; opacity: 0;${filled ? ' fill-opacity: 1;' : ''} }`;
    return [
      `        @keyframes ${key} { ${frames} }`,
      `        ${scope} [data-ira-line="${id}"] { stroke-dasharray: 1 1; animation: ${key} 2.4s linear infinite; }`,
    ];
  });
  return ['<!-- Motion: trace each stroke from its own origin, accumulate the drawing, then hold before restarting. -->',
    '<style>', '    @media (prefers-reduced-motion: no-preference) {', ...rules, '    }', '</style>',
    `<g data-ira-stroke-reveal="${name}">${drawing}</g>`];
}
