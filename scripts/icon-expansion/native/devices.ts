import { icon as i, c, r, p, g } from '../geometry.ts';

// Reusable corner badges centered around (18, 18) for 24x24 icons
const BADGE = {
  bolt: 'M19 14l-3 4h3l-2 4',
  cancel: p('M16 16l4 4') + c(18, 18, 3),
  code: 'M16.5 16l-2 2 2 2M19.5 16l2 2-2 2',
  cog: p('M18 14.5v1M18 20.5v1M14.5 18h1M20.5 18h1M15.5 15.5l.7.7M19.8 19.8l.7.7M20.5 15.5l-.7.7M16.2 19.8l-.7.7') + c(18, 18, 1.8),
  dollar: 'M19.5 15.5a1.5 1.5 0 0 0-3 0c0 1.2 3 1.2 3 2.5a1.5 1.5 0 0 1-3 0M18 13.5v1M18 19.5v1',
  exclamation: 'M18 15v3.5M18 21h.01',
  heart: 'M18 21l-2.6-2.4a1.7 1.7 0 0 1 2.4-2.4l.2.2.2-.2a1.7 1.7 0 0 1 2.4 2.4Z',
  pause: 'M16.5 15.5v5M19.5 15.5v5',
  pin: 'M16 16l4-2-1 4-2 1-2.5 2.5M16.5 19.5l-1.5-1.5',
  question: 'M16.8 16.2a1.4 1.4 0 1 1 2.2 1.2c-.6.4-1 .8-1 1.4M18 21h.01',
  search: p('M19.8 19.8L21.5 21.5') + c(17.5, 17.5, 2.5),
  share: 'M16 20l4-4M17 16h3v3',
  spark: 'M18 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z',
  star: 'M18 14.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z',
} as const;

type BadgeKey = keyof typeof BADGE;

const desktopBase = 'M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM8 20h8M12 16v4';
const desktopTrim = 'M12 16H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v7M8 20h4M12 16v4';
const desktopMin = 'M12 15.5H4V5h16v6.5M9 19.5h3';

const desktopBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(
    name,
    desktopTrim,
    BADGE[badge],
    motion,
    p(desktopMin) + (BADGE[badge].startsWith('<') ? BADGE[badge] : p(BADGE[badge])),
  );

const devicesPair = 'M13 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-1M3 6h10v10H3ZM2 16h11M16 17h2';
const devicesTrim = 'M3 6h11v9H3ZM2 15h10M14 5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6.5';
const devicesMin = 'M3.5 6.5h10v8h-10ZM14.5 5h5.5v6';

const devicesBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(
    name,
    devicesTrim,
    BADGE[badge],
    motion,
    p(devicesMin) + (BADGE[badge].startsWith('<') ? BADGE[badge] : p(BADGE[badge])),
  );

const phoneHandset = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z';
const phoneMin = 'M5.5 4.5h3.5l1.8 4.5-2.3 1.4a10.5 10.5 0 0 0 5.1 5.1l1.4-2.3 4.5 1.8v3.5a1.5 1.5 0 0 1-1.5 1.5A15 15 0 0 1 4 6a1.5 1.5 0 0 1 1.5-1.5Z';

const serverTrim = 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM4 14a2 2 0 0 1 2-2h6M4 14v3a2 2 0 0 0 2 2h6';
const serverMin = 'M4.5 4.5h15v5h-15ZM4.5 12.5h7v5h-7';

const serverBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(
    name,
    serverTrim,
    p('M7 6.5h.01M7 15.5h.01') + (BADGE[badge].startsWith('<') ? BADGE[badge] : p(BADGE[badge])),
    motion,
    p(serverMin) + (BADGE[badge].startsWith('<') ? BADGE[badge] : p(BADGE[badge])),
  );

const batteryHoriz = 'M4 7h14a2 2 0 0 1 2 2v1h1.5v4H20v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z';
const batteryHorizMin = 'M3 8h15v8H3ZM19.5 10.5v3';

const batteryVert = 'M7 6a2 2 0 0 1 2-2h1V2.5h4V4h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z';
const batteryVertMin = 'M8 5h8v15H8ZM10.5 3h3';

const signalGlyph = (name: string, glyph: string, minGlyph: string) =>
  i(name, glyph, 'M4 19h16', 'trace', minGlyph);

const gameButton = (name: string, inner: string, minInner: string) =>
  i(name, c(12, 12, 9), inner, 'pulse', p('M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0') + (minInner.startsWith('<') ? minInner : p(minInner)));

export const devicesIcons = [
  i(
    'access-point',
    c(12, 12, 1.5),
    'M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13',
    'pulse',
    p('M8.8 8.8a4.5 4.5 0 0 0 0 6.4M15.2 8.8a4.5 4.5 0 0 1 0 6.4') + c(12, 12, 1.5),
  ),
  i(
    'antenna',
    'M12 20V7M9 20h6M8 7l4 4 4-4',
    'M6 5a8 8 0 0 1 12 0M8.5 7.5a5 5 0 0 1 7 0',
    'pulse',
    'M12 20V8M9 20h6M6.5 5.5a7.5 7.5 0 0 1 11 0',
  ),
  i(
    'battery',
    batteryHoriz,
    'M6 10v4M9.5 10v4M13 10v4',
    'pulse',
    p(batteryHorizMin) + p('M6.5 10.5v3M10.5 10.5v3'),
  ),
  i(
    'battery-eco',
    'M12 17H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1h1.5v2',
    'M14 20c0-4 2.5-6.5 6.5-6.5 0 4-2.5 6.5-6.5 6.5ZM14 20l3-3',
    'sway',
    'M3 8h15v4M3 8v8h8M14.5 19.5c0-3.5 2.2-5.5 5.5-5.5 0 3.5-2.2 5.5-5.5 5.5Z',
  ),
  i(
    'battery-exclamation',
    'M14 17H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1h1.5v2',
    'M18.5 14.5v3.5M18.5 20.5h.01',
    'pulse',
    'M3 8h15v4M3 8v8h10M18.5 14.5v3.5M18.5 20h.01',
  ),
  i(
    'battery-spark',
    'M13 17H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1h1.5v2',
    BADGE.spark,
    'pulse',
    p('M3 8h15v4M3 8v8h9') + p(BADGE.spark),
  ),
  i(
    'battery-vertical',
    batteryVert,
    'M10 17h4M10 13.5h4M10 10h4',
    'pulse',
    p(batteryVertMin) + p('M10 16h4M10 12h4'),
  ),
  i(
    'battery-vertical-charging',
    batteryVert,
    'M12.5 8.5L10 13h4l-2.5 4.5',
    'pulse',
    p(batteryVertMin) + p('M12.5 9l-2 4h3l-2 4'),
  ),
  i(
    'battery-vertical-eco',
    'M11 21H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V2.5h4V4h1a2 2 0 0 1 2 2v6',
    'M14 21c0-3.8 2.4-6.2 6.2-6.2 0 3.8-2.4 6.2-6.2 6.2ZM14 21l2.8-2.8',
    'sway',
    'M8 5h8v7M8 5v15h3M14.5 20.5c0-3.2 2-5.2 5.2-5.2 0 3.2-2 5.2-5.2 5.2Z',
  ),
  i(
    'battery-vertical-exclamation',
    'M13 21H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V2.5h4V4h1a2 2 0 0 1 2 2v6',
    'M18 14.5v3.5M18 20.5h.01',
    'pulse',
    'M8 5h8v7M8 5v15h4M18 14.5v3.5M18 20h.01',
  ),
  i(
    'blender',
    'M6 5h10l-1.5 9h-7ZM16 7h2a2 2 0 0 1 0 4h-2.4M7.5 14h7l1 5.5a1 1 0 0 1-1 1H7.5a1 1 0 0 1-1-1ZM8 5V3.5h6V5',
    p('M9 9h4M9.5 11.5h3') + c(11, 17.2, 1),
    'pulse',
    'M6.5 5h9l-1.3 9h-6.4ZM7.8 14h6.4l.8 6H7ZM16 7.5h1.5a1.5 1.5 0 0 1 0 3h-1.8',
  ),
  i(
    'bluetooth-connected',
    'M8 7l8 9-4 4V4l4 4-8 9',
    c(4.5, 12, 1) + c(19.5, 12, 1),
    'pulse',
    'M8.5 7.5l7 8.5-3.5 3.5V4.5l3.5 3.5-7 8.5M4.5 12h.5M19 12h.5',
  ),
  i(
    'broadcast',
    c(12, 14, 1.5),
    'M12 15.5V21M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0',
    'pulse',
    p('M12 15.5V20M8 10a5.5 5.5 0 0 1 8 0') + c(12, 14, 1.2),
  ),
  i(
    'browser',
    r(3, 4, 18, 16, 2),
    'M3 8.5h18M6.5 6.2h.01M9.5 6.2h.01',
    'trace',
    r(3.5, 4.5, 17, 15, 1.5) + p('M3.5 8.5h17'),
  ),
  i(
    'browser-maximize',
    r(3, 4, 18, 16, 2),
    'M3 8.5h18M13.5 11.5h3.5v3.5M17 11.5l-4 4M10.5 16.5H7V13M7 16.5l4-4',
    'pulse',
    r(3.5, 4.5, 17, 15, 1.5) + p('M14 11.5h3v3M10 16.5H7v-3'),
  ),
  i(
    'browser-share',
    'M13 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 8.5h18',
    'M16 20l5-5M17 15h4v4',
    'rise',
    'M12 19.5H4V5h16v7.5M16 20l4.5-4.5M17 15.5h3.5V19',
  ),
  i(
    'calculator',
    r(5, 3, 14, 18, 2),
    r(8, 6, 8, 3, 0.5) + p('M8 12.5h.01M12 12.5h.01M16 12.5h.01M8 15.5h.01M12 15.5h.01M16 15.5h.01M8 18.5h.01M12 18.5h.01M16 18.5h.01'),
    'pulse',
    r(5.5, 3.5, 13, 17, 1.5) + p('M8 7h8M8.5 13h7M8.5 16.5h7'),
  ),
  i(
    'cardboards',
    'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4.5l-2-2.5a.7.7 0 0 0-1 0L9.5 18H5a2 2 0 0 1-2-2Z',
    c(8, 11.5, 2) + c(16, 11.5, 2),
    'pulse',
    p('M3.5 6h17v11h-5l-3.5-3-3.5 3h-5Z') + c(8, 11.5, 1.6) + c(16, 11.5, 1.6),
  ),
  i(
    'cpu',
    r(6, 6, 12, 12, 1.5),
    p('M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3') + r(9.5, 9.5, 5, 5, 0.5),
    'pulse',
    r(6.5, 6.5, 11, 11, 1) + p('M10 3.5v3M14 3.5v3M10 17.5v3M14 17.5v3M3.5 10h3M3.5 14h3M17.5 10h3M17.5 14h3'),
  ),
  i(
    'device-airpods',
    'M6 5a3 3 0 0 1 3 3v9a1.5 1.5 0 0 1-3 0v-6a3 3 0 0 1 0-6ZM18 5a3 3 0 0 0-3 3v9a1.5 1.5 0 0 0 3 0v-6a3 3 0 0 0 0-6Z',
    'M6 8h.01M18 8h.01',
    'sway',
    'M6 5.5a2.5 2.5 0 0 1 2.5 2.5v9.5h-2v-7A2.5 2.5 0 0 1 6 5.5ZM18 5.5a2.5 2.5 0 0 0-2.5 2.5v9.5h2v-7A2.5 2.5 0 0 0 18 5.5Z',
  ),
  i(
    'device-airpods-case',
    r(4, 5, 16, 14, 4),
    p('M4 10h16M9.5 10v1.5h5V10') + c(12, 14.5, 0.8),
    'pulse',
    r(4.5, 5.5, 15, 13, 3.5) + p('M4.5 10h15'),
  ),
  i(
    'device-airtag',
    c(12, 12, 8.5),
    c(12, 12, 4.5) + c(12, 12, 1.2),
    'pulse',
    c(12, 12, 8) + c(12, 12, 2),
  ),
  i(
    'device-analytics',
    r(3, 4, 18, 13, 2),
    'M7 13l3-3 2.5 2 4.5-4.5M8 20h8M12 17v3',
    'trace',
    r(3.5, 4.5, 17, 12, 1.5) + p('M7.5 13l3-3 2.5 2 4-4'),
  ),
  i(
    'device-camera-phone',
    r(6, 3, 12, 18, 2),
    c(10, 7.5, 2) + p('M14.5 6.5h.01M14.5 9h.01M10 18h4'),
    'pulse',
    r(6.5, 3.5, 11, 17, 1.5) + c(10.5, 7.5, 1.8),
  ),
  i(
    'device-cctv',
    'M4 7l14-2 2 5-12 4.5ZM8 14.5V19H4',
    p('M18 10l2.5 1.5-1.5 2.5') + c(14, 9.5, 1),
    'sway',
    'M4.5 7.5l13.5-2 1.8 4.5-11.5 4.2ZM8 14.5V19H4.5',
  ),
  i(
    'device-computer-camera',
    c(12, 10, 6.5),
    c(12, 10, 2.5) + p('M8 16.5l-2 3.5h12l-2-3.5'),
    'pulse',
    c(12, 10, 6) + p('M7 19.5h10'),
  ),
  i(
    'device-desktop',
    desktopBase,
    'M6 8h4M6 11h7',
    'pulse',
    'M3.5 4.5h17v11h-17ZM9 19.5h6M12 15.5v4',
  ),
  i(
    'device-desktop-analytics',
    desktopBase,
    'M7 12.5l2.5-2.5 2 2 4-4',
    'trace',
    'M3.5 4.5h17v11h-17ZM7.5 12.5l2.5-2.5 2 2 3.5-3.5',
  ),
  desktopBadge('device-desktop-bolt', 'bolt'),
  desktopBadge('device-desktop-cancel', 'cancel'),
  desktopBadge('device-desktop-code', 'code', 'trace'),
  desktopBadge('device-desktop-cog', 'cog', 'spin'),
  desktopBadge('device-desktop-dollar', 'dollar'),
  desktopBadge('device-desktop-exclamation', 'exclamation'),
  i(
    'device-floppy',
    'M4 5a1 1 0 0 1 1-1h11l4 4v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z',
    p('M8 4v5h7V4M7 20v-6h10v6') + c(12, 17, 1.2),
    'pulse',
    'M4.5 4.5h11.5l3.5 3.5v11.5h-15ZM8.5 4.5v4.5h6V4.5M8 19.5v-5.5h8v5.5',
  ),
  i(
    'device-gamepad',
    'M6 7h12a4 4 0 0 1 3.8 5.2l-1.3 4.3a2.2 2.2 0 0 1-3.7.8L14.5 15h-5l-2.3 2.3a2.2 2.2 0 0 1-3.7-.8L2.2 12.2A4 4 0 0 1 6 7Z',
    'M7.5 10.5v3M6 12h3M15.5 11h.01M17.5 13h.01',
    'pulse',
    'M6.5 7.5h11a3.5 3.5 0 0 1 3.3 4.6l-1.2 3.8a1.8 1.8 0 0 1-3 .7L14.5 14.5h-5l-2.1 2.1a1.8 1.8 0 0 1-3-.7l-1.2-3.8A3.5 3.5 0 0 1 6.5 7.5Z',
  ),
  i(
    'device-imac',
    r(3, 4, 18, 13, 1.5),
    'M3 13.5h18M12 15.2h.01M9.5 17l-1 3.5h7l-1-3.5',
    'pulse',
    r(3.5, 4.5, 17, 12, 1) + p('M3.5 13.5h17M9 20h6'),
  ),
  i(
    'device-ipad',
    r(4.5, 3, 15, 18, 2),
    'M10 18h4M12 5.5h.01',
    'pulse',
    r(5, 3.5, 14, 17, 1.5) + p('M10.5 17.8h3'),
  ),
  i(
    'device-laptop',
    'M5 6a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 6v10H5Z',
    'M2.5 16h19l-1.5 3.5H4Z',
    'pulse',
    'M5.5 5h13v10.5h-13ZM3 18.5h18',
  ),
  i(
    'device-mobile',
    r(6.5, 3, 11, 18, 2),
    'M10.5 5.5h3M11.5 18h1',
    'pulse',
    r(7, 3.5, 10, 17, 1.5) + p('M11 17.8h2'),
  ),
  i(
    'device-remote',
    r(7, 3, 10, 18, 2.5),
    c(12, 8.5, 2) + p('M10 13.5h.01M14 13.5h.01M10 16.5h.01M14 16.5h.01'),
    'pulse',
    r(7.5, 3.5, 9, 17, 2) + c(12, 8.5, 1.8) + p('M10 15h4'),
  ),
  i(
    'device-sim',
    'M6 3h8l4 4v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z',
    p('M8 11h8v7H8ZM12 11v7M8 14.5h8'),
    'trace',
    'M6.5 3.5h7.5l3.5 3.5v13.5h-11ZM8.5 11.5h7v6h-7Z',
  ),
  i(
    'device-speaker',
    r(6, 3, 12, 18, 2),
    c(12, 8, 1.8) + c(12, 15, 3.2),
    'pulse',
    r(6.5, 3.5, 11, 17, 1.5) + c(12, 8, 1.4) + c(12, 15, 2.8),
  ),
  i(
    'device-tablet',
    r(3, 5, 18, 14, 2),
    'M18 10v4M6 12h.01',
    'pulse',
    r(3.5, 5.5, 17, 13, 1.5) + p('M17.8 10.5v3'),
  ),
  i(
    'device-tv',
    r(3, 7, 18, 13, 2),
    'M8.5 3.5L12 7l3.5-3.5M17.5 11h.01M17.5 14h.01',
    'pulse',
    r(3.5, 7.5, 17, 12, 1.5) + p('M9 4l3 3.5L15 4'),
  ),
  i(
    'device-usb',
    'M8 9h8v6a4 4 0 0 1-8 0ZM9.5 3.5h5V9h-5Z',
    'M11 5.8v1.2M13 5.8v1.2M12 19v2',
    'rise',
    'M8.5 9h7v6a3.5 3.5 0 0 1-7 0ZM10 4h4v5h-4Z',
  ),
  i(
    'device-watch',
    r(7, 6, 10, 12, 2.5),
    'M9 6l.8-3h4.4l.8 3M9 18l.8 3h4.4l.8-3M12 9.5V12l2 1.5',
    'spin',
    r(7.5, 6.5, 9, 11, 2) + p('M9.5 3.5h5M9.5 20.5h5M12 10v2.5h1.8'),
  ),
  i(
    'devices',
    devicesPair,
    'M7 10h2',
    'pulse',
    'M3.5 6.5h9.5v9h-9.5ZM14.5 4.5h6v15h-6Z',
  ),
  devicesBadge('devices-bolt', 'bolt'),
  devicesBadge('devices-cancel', 'cancel'),
  devicesBadge('devices-code', 'code', 'trace'),
  devicesBadge('devices-cog', 'cog', 'spin'),
  devicesBadge('devices-dollar', 'dollar'),
  devicesBadge('devices-exclamation', 'exclamation'),
  devicesBadge('devices-heart', 'heart'),
  devicesBadge('devices-pause', 'pause'),
  i(
    'devices-pc',
    'M3 5h6v14H3ZM12 7h9v9h-9ZM16.5 16v3M14 19h5',
    'M5 8h2M5 11h2M6 16h.01',
    'pulse',
    'M3.5 5.5h5v13h-5ZM12 7.5h8.5v8.5H12ZM14.5 19h4',
  ),
  devicesBadge('devices-pin', 'pin'),
  devicesBadge('devices-question', 'question'),
  devicesBadge('devices-search', 'search'),
  devicesBadge('devices-share', 'share', 'rise'),
  devicesBadge('devices-star', 'star'),
  i(
    'dialpad',
    c(7, 6, 1.3) + c(12, 6, 1.3) + c(17, 6, 1.3) + c(7, 11, 1.3) + c(12, 11, 1.3) + c(17, 11, 1.3),
    c(7, 16, 1.3) + c(12, 16, 1.3) + c(17, 16, 1.3) + c(12, 20.2, 1.1),
    'pulse',
    'M7 6h.01M12 6h.01M17 6h.01M7 11h.01M12 11h.01M17 11h.01M7 16h.01M12 16h.01M17 16h.01M12 20h.01',
  ),
  i(
    'disc',
    c(12, 12, 9),
    c(12, 12, 2.5) + p('M7.5 12a4.5 4.5 0 0 1 4.5-4.5M16.5 12a4.5 4.5 0 0 1-4.5 4.5'),
    'spin',
    c(12, 12, 8.5) + c(12, 12, 2.2),
  ),
  i(
    'dual-screen',
    'M4 5l7 2v12l-7-2ZM13 7l7-2v12l-7 2Z',
    'M6.5 9.5l2 .6M15.5 10.1l2-.6',
    'sway',
    'M4.5 5.5l6.5 1.8v11.2L4.5 16.7ZM13 7.3l6.5-1.8v11.2L13 18.5Z',
  ),
  i(
    'fridge',
    r(6, 3, 12, 18, 2),
    'M6 10h12M9 6.5v1.5M9 13v3.5',
    'pulse',
    r(6.5, 3.5, 11, 17, 1.5) + p('M6.5 10h11M9 13v3'),
  ),
  i(
    'keyboard-hide',
    r(3, 4, 18, 11, 2),
    'M6.5 8h.01M10 8h.01M14 8h.01M17.5 8h.01M8.5 11.5h7M9 18l3 3 3-3',
    'rise',
    r(3.5, 4.5, 17, 10, 1.5) + p('M8 11.5h8M9.5 18l2.5 2.5 2.5-2.5'),
  ),
  i(
    'keyboard-show',
    r(3, 4, 18, 11, 2),
    'M6.5 8h.01M10 8h.01M14 8h.01M17.5 8h.01M8.5 11.5h7M9 21l3-3 3 3',
    'rise',
    r(3.5, 4.5, 17, 10, 1.5) + p('M8 11.5h8M9.5 20.5L12 18l2.5 2.5'),
  ),
  i(
    'nfc',
    r(4, 4, 16, 16, 3),
    'M9 15V9l6 6V9M7 10.5a3.5 3.5 0 0 0 0 3',
    'pulse',
    r(4.5, 4.5, 15, 15, 2.5) + p('M9.5 15V9l5 6V9'),
  ),
  i(
    'phone',
    phoneHandset,
    null,
    'sway',
    phoneMin,
  ),
  i(
    'phone-call',
    phoneHandset,
    'M15 7a2 2 0 0 1 2 2M15 3a6 6 0 0 1 6 6',
    'pulse',
    p(phoneMin) + p('M15 4a5 5 0 0 1 5 5'),
  ),
  i(
    'phone-calling',
    phoneHandset,
    'M15 6.5h.01M18 6.5h.01M21 6.5h.01',
    'pulse',
    p(phoneMin) + p('M15.5 6.5h.01M18.5 6.5h.01'),
  ),
  i(
    'phone-incoming',
    phoneHandset,
    'M15 9l5-5M15 5v4h4',
    'rise',
    p(phoneMin) + p('M15.5 8.5L20 4M15.5 5.5v3h3'),
  ),
  i(
    'phone-outgoing',
    phoneHandset,
    'M15 9l5-5M16 4h4v4',
    'rise',
    p(phoneMin) + p('M15.5 8.5L20 4M17 4h3v3'),
  ),
  i(
    'phone-pause',
    phoneHandset,
    'M16 4.5v5M19.5 4.5v5',
    'pulse',
    p(phoneMin) + p('M16.5 5v4M19.5 5v4'),
  ),
  i(
    'phone-spark',
    phoneHandset,
    'M18 3.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z',
    'pulse',
    p(phoneMin) + p('M18 4l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6Z'),
  ),
  gameButton('playstation-circle', c(12, 12, 4.5), c(12, 12, 4)),
  gameButton('playstation-square', r(8, 8, 8, 8, 1), r(8.5, 8.5, 7, 7, 0.5)),
  gameButton('playstation-triangle', 'M12 7.5l4.8 8H7.2Z', 'M12 8.2l4.2 7H7.8Z'),
  i(
    'plug-connected',
    'M7 12l5 5-1.5 1.5a3.5 3.5 0 0 1-5-5ZM17 12l-5-5 1.5-1.5a3.5 3.5 0 0 1 5 5ZM3 21l2.5-2.5M18.5 5.5L21 3',
    'M10 11l1.5-1.5M13 14l1.5-1.5M6 6l1.5 1.5M16.5 16.5L18 18',
    'pulse',
    'M7.5 12l4.5 4.5-1.2 1.2a3 3 0 0 1-4.5-4.5ZM16.5 12L12 7.5l1.2-1.2a3 3 0 0 1 4.5 4.5ZM3.5 20.5L6 18M18 6l2.5-2.5',
  ),
  i(
    'power',
    'M7.2 6.5a7.5 7.5 0 1 0 9.6 0',
    'M12 3.5v8',
    'pulse',
    'M7.8 7a7 7 0 1 0 8.4 0M12 4v7',
  ),
  i(
    'qrcode',
    r(4, 4, 6, 6, 1) + r(14, 4, 6, 6, 1) + r(4, 14, 6, 6, 1),
    'M7 7h.01M17 7h.01M7 17h.01M14 14h2.5v2.5M14 20h2M18 17h2v3h-1',
    'trace',
    r(4.5, 4.5, 5.5, 5.5, 0.5) + r(14, 4.5, 5.5, 5.5, 0.5) + r(4.5, 14, 5.5, 5.5, 0.5) + p('M14.5 14.5h5v5h-5'),
  ),
  i(
    'screen-share',
    'M13 17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M7 20h6',
    'M15 20a5 5 0 0 1 5-5M17.5 12.5L20 15l-2.5 2.5',
    'rise',
    'M12.5 16.5H4V5h16v6M15.5 19.5a4.5 4.5 0 0 1 4.5-4.5M18 13l2 2-2 2',
  ),
  serverBadge('server-bolt', 'bolt'),
  serverBadge('server-cog', 'cog', 'spin'),
  serverBadge('server-spark', 'spark'),
  i(
    'shredder',
    'M4 11a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1ZM7 10V4h10v6',
    'M7 16v4M10.3 16v5M13.7 16v4M17 16v5M16 13h1',
    'rise',
    'M4.5 10.5h15v5h-15ZM7.5 10.5V4.5h9v6M8 15.5v4M12 15.5v4.5M16 15.5v4',
  ),
  signalGlyph('signal-2g', 'M4.5 9.5a2.2 2.2 0 0 1 4.4 0c0 1.6-4.4 3.4-4.4 5.5h4.5M19 9.5a2.5 2.5 0 0 0-2.5-2h-1a2.5 2.5 0 0 0-2.5 2.5v2.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5V12h-2.5', 'M5 9.5a2 2 0 0 1 4 0c0 1.5-4 3-4 5h4M18.5 9.5a2 2 0 0 0-2-1.8h-1a2 2 0 0 0-2 2v2.8a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-.5h-2'),
  signalGlyph('signal-3g', 'M5 8h3a1.8 1.8 0 0 1 0 3.6H6.5M8 11.6a1.9 1.9 0 0 1 0 3.8H5M19 9.5a2.5 2.5 0 0 0-2.5-2h-1a2.5 2.5 0 0 0-2.5 2.5v2.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5V12h-2.5', 'M5.5 8.5h2.5a1.5 1.5 0 0 1 0 3H7M8 11.5a1.6 1.6 0 0 1 0 3.2H5.5M18.5 9.5a2 2 0 0 0-2-1.8h-1a2 2 0 0 0-2 2v2.8a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-.5h-2'),
  signalGlyph('signal-4g', 'M5 7.5v4.5h4.5M8.5 7.5v7.5M19 9.5a2.5 2.5 0 0 0-2.5-2h-1a2.5 2.5 0 0 0-2.5 2.5v2.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5V12h-2.5', 'M5.5 8v4H9.5M8.5 8v6.5M18.5 9.5a2 2 0 0 0-2-1.8h-1a2 2 0 0 0-2 2v2.8a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-.5h-2'),
  signalGlyph('signal-5g', 'M9 7.5H5v3.5h2.5a2 2 0 0 1 0 4H5M19 9.5a2.5 2.5 0 0 0-2.5-2h-1a2.5 2.5 0 0 0-2.5 2.5v2.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5V12h-2.5', 'M8.5 8H5.5v3h2a1.8 1.8 0 0 1 0 3.6H5.5M18.5 9.5a2 2 0 0 0-2-1.8h-1a2 2 0 0 0-2 2v2.8a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-.5h-2'),
  signalGlyph('signal-6g', 'M9 8.5a2 2 0 0 0-2-1h-.5A1.5 1.5 0 0 0 5 9v4a2 2 0 0 0 4 0v-.5a2 2 0 0 0-4 0M19 9.5a2.5 2.5 0 0 0-2.5-2h-1a2.5 2.5 0 0 0-2.5 2.5v2.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5V12h-2.5', 'M8.5 8.5a1.5 1.5 0 0 0-1.5-.8H6.5A1.3 1.3 0 0 0 5.2 9v3.8a1.8 1.8 0 0 0 3.6 0v-.4a1.8 1.8 0 0 0-3.6 0M18.5 9.5a2 2 0 0 0-2-1.8h-1a2 2 0 0 0-2 2v2.8a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-.5h-2'),
  signalGlyph('signal-e', 'M15 7.5H9v7.5h6M9 11.2h4.5', 'M14.5 8H9.5v6.5h5M9.5 11.2h4'),
  signalGlyph('signal-g', 'M15.5 9.5a2.5 2.5 0 0 0-2.5-2h-2a2.5 2.5 0 0 0-2.5 2.5v2.5a2.5 2.5 0 0 0 2.5 2.5h2a2.5 2.5 0 0 0 2.5-2.5V12h-3', 'M15 9.5a2 2 0 0 0-2-1.8h-2a2 2 0 0 0-2 2v2.8a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-.5h-2.5'),
  signalGlyph('signal-h', 'M9 7.5V15M15 7.5V15M9 11.2h6', 'M9.5 8v6.5M14.5 8v6.5M9.5 11.2h5'),
  signalGlyph('signal-lte', 'M4.5 7.5V15h3.5M10 7.5h4M12 7.5V15M19.5 7.5H16V15h3.5M16 11.2h2.8', 'M5 8v6.5h3M10.2 8h3.6M12 8v6.5M19 8h-3v6.5h3M16 11.2h2.5'),
  i(
    'viewport-narrow',
    'M8 5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z',
    'M3 12h3.5M5 10l2 2-2 2M21 12h-3.5M19 10l-2 2 2 2',
    'pulse',
    'M8.5 3.5h7v17h-7ZM4 12h2.5M17.5 12H20',
  ),
  i(
    'viewport-wide',
    'M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z',
    'M9 12H3M5 10l-2 2 2 2M15 12h6M19 10l2 2-2 2',
    'pulse',
    'M5.5 5.5h13v13h-13ZM3.5 12h4M16.5 12h4',
  ),
  i(
    'wash-machine',
    r(5, 3, 14, 18, 2),
    p('M5 8h14M8.5 5.5h.01M11.5 5.5h.01M15.5 5.5h.01M8.5 14.5c1.2-.8 2.3-.8 3.5 0s2.3.8 3.5 0') + c(12, 14.5, 4),
    'spin',
    r(5.5, 3.5, 13, 17, 1.5) + p('M5.5 8h13') + c(12, 14.5, 3.6),
  ),
  gameButton('xbox-a', 'M9.2 16l2.8-8 2.8 8M10.2 13.5h3.6', 'M9.5 15.5L12 8.5l2.5 7M10.4 13.3h3.2'),
  gameButton('xbox-b', 'M9.5 8h3a2 2 0 0 1 0 4h-3ZM9.5 12h3.3a2 2 0 0 1 0 4H9.5Z', 'M9.8 8.5h2.6a1.7 1.7 0 0 1 0 3.5H9.8ZM9.8 12h2.9a1.8 1.8 0 0 1 0 3.6H9.8Z'),
  gameButton('xbox-y', 'M9 8l3 4.5L15 8M12 12.5V16.5', 'M9.4 8.5l2.6 4 2.6-4M12 12.5V16'),
];
