import { icon as i, c, r, p, g } from '../geometry.ts';

// Reusable corner badges centered around (18, 18) for 24x24 icons
const BADGE = {
  bitcoin: 'M16.5 15h2.5a1.3 1.3 0 0 1 0 2.6h-2.5ZM16.5 17.6h2.8a1.3 1.3 0 0 1 0 2.6h-2.8ZM17.5 13.8V15M17.5 20.2v1.2',
  bolt: 'M19 14l-3 4h3l-2 4',
  cancel: p('M16 16l4 4') + c(18, 18, 3),
  clock: p('M18 16.5V18l1.2 1') + c(18, 18, 3),
  code: 'M16.5 16l-2 2 2 2M19.5 16l2 2-2 2',
  cog: p('M18 14.5v1M18 20.5v1M14.5 18h1M20.5 18h1M15.5 15.5l.7.7M19.8 19.8l.7.7M20.5 15.5l-.7.7M16.2 19.8l-.7.7') + c(18, 18, 1.8),
  dollar: 'M19.5 15.5a1.5 1.5 0 0 0-3 0c0 1.2 3 1.2 3 2.5a1.5 1.5 0 0 1-3 0M18 13.5v1M18 19.5v1',
  edit: 'M15.5 20.5h2l3.8-3.8a1.2 1.2 0 0 0-1.7-1.7L15.8 18.8Z',
  exclamation: 'M18 15v3.5M18 21h.01',
  heart: 'M18 21l-2.6-2.4a1.7 1.7 0 0 1 2.4-2.4l.2.2.2-.2a1.7 1.7 0 0 1 2.4 2.4Z',
  pause: 'M16.5 15.5v5M19.5 15.5v5',
  pin: 'M16 16l4-2-1 4-2 1-2.5 2.5M16.5 19.5l-1.5-1.5',
  play: 'M16.5 15.2l4.5 2.8-4.5 2.8Z',
  question: 'M16.8 16.2a1.4 1.4 0 1 1 2.2 1.2c-.6.4-1 .8-1 1.4M18 21h.01',
  record: c(18, 18, 3) + c(18, 18, 1),
  search: p('M19.8 19.8L21.5 21.5') + c(17.5, 17.5, 2.5),
  share: 'M16 20l4-4M17 16h3v3',
  shield: 'M18 14.5l3 1.2v2.4c0 1.8-1.2 3-3 3.6-1.8-.6-3-1.8-3-3.6v-2.4Z',
  spark: 'M18 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z',
  star: 'M18 14.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z',
  z: 'M16 15.5h4.5L16 20.5h4.5',
} as const;

type BadgeKey = keyof typeof BADGE;

const toSvg = (v: string) => (v.startsWith('<') ? v : p(v));

// Adjustments vertical sliders (trimmed lower-right for badge)
const adjTrim = p('M6 4v4M6 12v8M12 4v10M12 18v2M18 4v3M18 11v1.5') + c(6, 10, 2) + c(12, 16, 2) + c(18, 9, 2);
const adjMin = p('M6 4.5v4M6 11.5v8M12 4.5v10M12 17.5v2M18 4.5v3') + c(6, 10, 1.5) + c(12, 16, 1.5) + c(18, 9, 1.5);

const adjBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(name, adjTrim, BADGE[badge], motion, adjMin + toSvg(BADGE[badge]));

// Bell outline (trimmed lower-right for badge)
const bellTrim = 'M10 5a2 2 0 1 1 4 0a6.5 6.5 0 0 1 4 6v1.5M12.5 17H4.5a3.5 3.5 0 0 0 1.5-3v-3a6.5 6.5 0 0 1 4-6M9 17a3 3 0 0 0 4 2.8';
const bellMin = 'M12 16.5H5a3 3 0 0 0 1.2-2.5v-3a5.8 5.8 0 0 1 11.6 0v1.5';

const bellBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(name, bellTrim, BADGE[badge], motion, p(bellMin) + toSvg(BADGE[badge]));

// Calendar outline (full and trimmed lower-right)
const calFull = 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM16 3v4M8 3v4M4 11h16';
const calTrim = 'M12.5 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5.5M16 3v4M8 3v4M4 11h16';
const calMin = 'M12 20H5V6h14v6M8 3.5v3M16 3.5v3M5 10.5h14';

const calBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(name, calTrim, BADGE[badge], motion, p(calMin) + toSvg(BADGE[badge]));

// Clock outline (trimmed lower-right for badge)
const clockTrim = 'M12 21a9 9 0 1 1 8.8-10.8M12 7v5l2 1.2';
const clockMin = 'M12 20.5a8.5 8.5 0 1 1 8.3-10M12 7.5V12l1.8 1';

const clockBadge = (name: string, badge: BadgeKey, motion = 'pulse') =>
  i(name, clockTrim, BADGE[badge], motion, p(clockMin) + toSvg(BADGE[badge]));

// Alarm clock outline
const alarmBody = p('M5 5l2.5-2M19 5l-2.5-2M7 19.5L5.5 21M17 19.5l1.5 1.5') + c(12, 13, 7.5);
const alarmMin = p('M5.5 5l2-1.8M18.5 5l-2-1.8') + c(12, 13, 7);

export const systemIcons = [
  i(
    'adjustments',
    'M6 4v4M6 12v8M12 4v10M12 18v2M18 4v3M18 11v9',
    c(6, 10, 2) + c(12, 16, 2) + c(18, 9, 2),
    'pulse',
    p('M6 4.5v4M6 11.5v8M12 4.5v10M12 17.5v2M18 4.5v3M18 10.5v9') + c(6, 10, 1.5) + c(12, 16, 1.5) + c(18, 9, 1.5),
  ),
  i(
    'adjustments-alt',
    'M6 4v4M6 12v8M12 4v10M12 18v2M18 4v3M18 11v9',
    r(4, 8, 4, 4, 0.8) + r(10, 14, 4, 4, 0.8) + r(16, 7, 4, 4, 0.8),
    'pulse',
    p('M6 4.5v4M6 11.5v8M12 4.5v10M12 17.5v2M18 4.5v3M18 10.5v9') + r(4.5, 8.5, 3, 3, 0.4) + r(10.5, 14.5, 3, 3, 0.4) + r(16.5, 7.5, 3, 3, 0.4),
  ),
  adjBadge('adjustments-bolt', 'bolt'),
  adjBadge('adjustments-cancel', 'cancel'),
  adjBadge('adjustments-code', 'code', 'trace'),
  adjBadge('adjustments-cog', 'cog', 'spin'),
  adjBadge('adjustments-dollar', 'dollar'),
  adjBadge('adjustments-exclamation', 'exclamation'),
  adjBadge('adjustments-heart', 'heart'),
  i(
    'adjustments-horizontal',
    'M4 6h4M12 6h8M4 12h10M18 12h2M4 18h3M11 18h9',
    c(10, 6, 2) + c(16, 12, 2) + c(9, 18, 2),
    'pulse',
    p('M4.5 6h4M11.5 6h8M4.5 12h10M17.5 12h2M4.5 18h3M10.5 18h9') + c(10, 6, 1.5) + c(16, 12, 1.5) + c(9, 18, 1.5),
  ),
  adjBadge('adjustments-pause', 'pause'),
  adjBadge('adjustments-pin', 'pin'),
  adjBadge('adjustments-question', 'question'),
  adjBadge('adjustments-search', 'search'),
  adjBadge('adjustments-share', 'share', 'rise'),
  adjBadge('adjustments-spark', 'spark'),
  adjBadge('adjustments-star', 'star'),
  i(
    'alarm',
    alarmBody,
    'M12 9v4l2.5 1.5',
    'sway',
    alarmMin + p('M12 9.5V13l2 1.2'),
  ),
  i(
    'alarm-average',
    alarmBody,
    'M8.5 13.5c1-2 2.5-2 3.5 0s2.5 2 3.5 0',
    'trace',
    alarmMin + p('M9 13.2c.8-1.5 2-1.5 3 0s2.2 1.5 3 0'),
  ),
  i(
    'alarm-snooze',
    alarmBody,
    'M9.5 10.5h5l-5 5h5',
    'pulse',
    alarmMin + p('M10 11h4l-4 4h4'),
  ),
  i(
    'alert-hexagon',
    'M12 3l8 4.5v9L12 21l-8-4.5v-9Z',
    'M12 8.5v4.5M12 16h.01',
    'pulse',
    'M12 3.8l7.2 4.1v8.2L12 20.2l-7.2-4.1V7.9ZM12 9v4M12 15.8h.01',
  ),
  i(
    'alert-octagon',
    'M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3Z',
    'M12 8.5v4.5M12 16h.01',
    'pulse',
    'M8.6 3.8h6.8l4.8 4.8v6.8l-4.8 4.8H8.6l-4.8-4.8V8.6ZM12 9v4M12 15.8h.01',
  ),
  i(
    'alert-small',
    'M12 8v5',
    c(12, 16, 0.8),
    'pulse',
    'M12 8.5v4.5M12 16h.01',
  ),
  i(
    'alert-square',
    r(3.5, 3.5, 17, 17, 2.5),
    'M12 8.5v4.5M12 16h.01',
    'pulse',
    r(4, 4, 16, 16, 2) + p('M12 9v4M12 15.8h.01'),
  ),
  i(
    'augmented-reality',
    'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M4 16v2a2 2 0 0 0 2 2h2M16 20h2a2 2 0 0 0 2-2v-2',
    'M12 7.5l4.5 2.5v4L12 16.5 7.5 14v-4ZM12 12l4.5-2M12 12l-4.5-2M12 12v4.5',
    'pulse',
    'M4.5 8V5.5A1 1 0 0 1 5.5 4.5H8M16 4.5h2.5a1 1 0 0 1 1 1V8M4.5 16v2.5a1 1 0 0 0 1 1H8M16 19.5h2.5a1 1 0 0 0 1-1V16M12 8l4 2.2v3.6L12 16l-4-2.2v-3.6Z',
  ),
  i(
    'automation',
    p('M9.5 4.5l.6 1.8a4 4 0 0 1 1.6.7l1.7-.7 1.3 2.2-1.4 1.2a4 4 0 0 1 0 1.8l1.4 1.2-1.3 2.2-1.7-.7a4 4 0 0 1-1.6.7l-.6 1.8H7l-.6-1.8a4 4 0 0 1-1.6-.7l-1.7.7-1.3-2.2 1.4-1.2a4 4 0 0 1 0-1.8L1.8 8.5l1.3-2.2 1.7.7a4 4 0 0 1 1.6-.7L7 4.5Z') + c(8.2, 10.6, 1.8),
    p('M17.5 13v1.2M17.5 19.8V21M13.5 17h1.2M20.3 17h1.2M14.7 14.2l.8.8M19.5 19l.8.8M20.3 14.2l-.8.8M15.5 19l-.8.8') + c(17.5, 17, 2),
    'spin',
    c(8.5, 10.5, 4) + c(8.5, 10.5, 1.5) + c(17.5, 17, 3) + c(17.5, 17, 1),
  ),
  bellBadge('bell-bolt', 'bolt'),
  bellBadge('bell-cancel', 'cancel'),
  bellBadge('bell-code', 'code', 'trace'),
  bellBadge('bell-cog', 'cog', 'spin'),
  bellBadge('bell-dollar', 'dollar'),
  bellBadge('bell-exclamation', 'exclamation'),
  bellBadge('bell-heart', 'heart'),
  bellBadge('bell-pause', 'pause'),
  bellBadge('bell-pin', 'pin'),
  bellBadge('bell-question', 'question'),
  i(
    'bell-ringing',
    'M10 5a2 2 0 1 1 4 0a6.5 6.5 0 0 1 4 6v3a3.5 3.5 0 0 0 1.5 3H4.5a3.5 3.5 0 0 0 1.5-3v-3a6.5 6.5 0 0 1 4-6M9 17a3 3 0 0 0 6 0',
    'M20.5 6.5a8 8 0 0 1 0 7M3.5 6.5a8 8 0 0 0 0 7',
    'sway',
    'M18 16.5H6a3 3 0 0 0 1.2-2.5v-3a5.8 5.8 0 0 1 11.6 0v3a3 3 0 0 0 1.2 2.5M20 7.5a6.5 6.5 0 0 1 0 5M4 7.5a6.5 6.5 0 0 0 0 5',
  ),
  bellBadge('bell-search', 'search'),
  bellBadge('bell-share', 'share', 'rise'),
  bellBadge('bell-star', 'star'),
  bellBadge('bell-z', 'z'),
  i(
    'body-scan',
    'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M4 16v2a2 2 0 0 0 2 2h2M16 20h2a2 2 0 0 0 2-2v-2',
    c(12, 7.5, 1.5) + p('M8.5 10.5l3.5 1 3.5-1M12 11.5v3.5M10 18.5l2-3.5 2 3.5'),
    'pulse',
    p('M4.5 7.5V5.5A1 1 0 0 1 5.5 4.5H7.5M16.5 4.5h2a1 1 0 0 1 1 1v2M4.5 16.5v2a1 1 0 0 0 1 1h2M16.5 19.5h2a1 1 0 0 0 1-1v-2M9 11h6M12 11v4M10.2 18l1.8-3 1.8 3') + c(12, 7.8, 1.3),
  ),
  calBadge('calendar-bolt', 'bolt'),
  calBadge('calendar-cancel', 'cancel'),
  calBadge('calendar-clock', 'clock', 'spin'),
  calBadge('calendar-code', 'code', 'trace'),
  calBadge('calendar-cog', 'cog', 'spin'),
  calBadge('calendar-dollar', 'dollar'),
  i(
    'calendar-dot',
    calFull,
    c(12, 16, 1.8),
    'pulse',
    p('M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14') + c(12, 15.5, 1.5),
  ),
  i(
    'calendar-due',
    calFull,
    c(12, 16, 1.5) + p('M12 3v4'),
    'pulse',
    p('M5 6h14v14H5ZM8 3.5v3M12 3.5v3M16 3.5v3M5 10.5h14') + c(12, 15.5, 1.3),
  ),
  i(
    'calendar-event',
    calFull,
    r(8, 14, 3.5, 3.5, 0.5),
    'pulse',
    p('M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14') + r(8.5, 14, 3, 3, 0.4),
  ),
  calBadge('calendar-exclamation', 'exclamation'),
  calBadge('calendar-heart', 'heart'),
  i(
    'calendar-month',
    calFull,
    'M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01',
    'pulse',
    'M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14M8.5 14.5h7M8.5 17.5h7',
  ),
  calBadge('calendar-pause', 'pause'),
  calBadge('calendar-pin', 'pin'),
  calBadge('calendar-question', 'question'),
  i(
    'calendar-repeat',
    calTrim,
    'M20.5 17a3 3 0 0 0-5-1.8M15 14v2h2M14.5 19a3 3 0 0 0 5 1.8M20 22v-2h-2',
    'spin',
    p(calMin) + p('M20 17.5a2.8 2.8 0 0 0-4.5-1.5M15 19a2.8 2.8 0 0 0 4.5 1.5'),
  ),
  i(
    'calendar-sad',
    calFull,
    'M9.5 14.5h.01M14.5 14.5h.01M9.5 18a3.2 3.2 0 0 1 5 0',
    'sway',
    'M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14M9.5 17.8a3 3 0 0 1 5 0',
  ),
  calBadge('calendar-search', 'search'),
  calBadge('calendar-share', 'share', 'rise'),
  i(
    'calendar-smile',
    calFull,
    'M9.5 14.5h.01M14.5 14.5h.01M9.5 17a3.2 3.2 0 0 0 5 0',
    'pulse',
    'M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14M9.5 16.8a3 3 0 0 0 5 0',
  ),
  calBadge('calendar-star', 'star'),
  i(
    'calendar-stats',
    calFull,
    'M8.5 18v-2.5M12 18v-4.5M15.5 18v-3.5',
    'rise',
    'M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14M9 18v-2M12 18v-4M15 18v-3',
  ),
  i(
    'calendar-time',
    'M11.5 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M16 3v4M8 3v4M4 11h16',
    c(17.5, 17.5, 3.5) + p('M17.5 15.8V17.5H19.2M8 15h2.5'),
    'spin',
    p('M11 20H5V6h14v5M8 3.5v3M16 3.5v3M5 10.5h14') + c(17.5, 17.5, 3.2) + p('M17.5 16v1.5h1.5'),
  ),
  i(
    'calendar-user',
    calTrim,
    c(18, 16, 1.8) + p('M15 21a3 3 0 0 1 6 0'),
    'pulse',
    p(calMin) + c(18, 16, 1.5) + p('M15.5 20.5a2.5 2.5 0 0 1 5 0'),
  ),
  i(
    'calendar-week',
    calFull,
    r(7, 14, 10, 3, 0.8),
    'trace',
    'M5 6h14v14H5ZM8 3.5v3M16 3.5v3M5 10.5h14M7.5 15.5h9',
  ),
  i(
    'checkbox',
    'M19.5 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9',
    'M8.5 11.5l3 3 8-8',
    'trace',
    'M19 12.5V18a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18V6.5A1.5 1.5 0 0 1 6.5 5H14M9 12l2.5 2.5 7.5-7.5',
  ),
  i(
    'checks',
    'M3.5 12.5l4.5 4.5 9-9',
    'M11.5 17l9-9',
    'trace',
    'M4 12.5l4 4 8.5-8.5M12 16.5l8-8',
  ),
  clockBadge('clock-bitcoin', 'bitcoin'),
  clockBadge('clock-bolt', 'bolt'),
  clockBadge('clock-cancel', 'cancel'),
  clockBadge('clock-code', 'code', 'trace'),
  clockBadge('clock-cog', 'cog', 'spin'),
  clockBadge('clock-dollar', 'dollar'),
  clockBadge('clock-edit', 'edit', 'trace'),
  clockBadge('clock-exclamation', 'exclamation'),
  clockBadge('clock-heart', 'heart'),
  clockBadge('clock-pause', 'pause'),
  clockBadge('clock-pin', 'pin'),
  clockBadge('clock-play', 'play'),
  clockBadge('clock-question', 'question'),
  clockBadge('clock-record', 'record'),
  clockBadge('clock-search', 'search'),
  clockBadge('clock-share', 'share', 'rise'),
  clockBadge('clock-shield', 'shield'),
  i(
    'dashboard',
    'M5.6 17.5a8.5 8.5 0 1 1 12.8 0',
    c(12, 13.5, 1.8) + p('M13.3 12.2l3.2-3.2M6.5 13.5h1.5M16 13.5h1.5M12 7v1.5'),
    'sway',
    p('M6 17a8 8 0 1 1 12 0M12 13.5l3.5-3.5') + c(12, 13.5, 1.4),
  ),
  i(
    'dots',
    c(5.5, 12, 1.5) + c(12, 12, 1.5) + c(18.5, 12, 1.5),
    null,
    'pulse',
    c(6, 12, 1.2) + c(12, 12, 1.2) + c(18, 12, 1.2),
  ),
  i(
    'help',
    c(12, 12, 9),
    'M9.5 9.5a2.5 2.5 0 1 1 3.8 2.1c-.8.5-1.3 1-1.3 1.9M12 16.8h.01',
    'pulse',
    c(12, 12, 8.5) + p('M10 9.5a2 2 0 1 1 3.1 1.7c-.6.4-1.1.8-1.1 1.6M12 16h.01'),
  ),
  i(
    'history',
    'M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4 9.5M4 5v4.5h4.5',
    'M12 8v4l2.8 1.6',
    'spin',
    'M5 12a7 7 0 1 0 2-4.9L4.5 9.5M4.5 5.5v4h4M12 8.5V12l2.2 1.3',
  ),
  i(
    'id',
    r(3, 5, 18, 14, 2),
    c(8.5, 10.5, 2) + p('M6 15.5a3 3 0 0 1 5 0M14 9.5h4M14 13.5h3'),
    'pulse',
    r(3.5, 5.5, 17, 13, 1.5) + c(8.5, 11, 1.8) + p('M14 10h4M14 13.5h3'),
  ),
  i(
    'loader',
    'M12 3v3M12 18v3M3 12h3M18 12h3',
    'M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
    'spin',
    'M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M18 6l-1.8 1.8M7.8 16.2L6 18',
  ),
  i(
    'logout',
    'M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7',
    'M9 12h11M17 8.5L20.5 12 17 15.5',
    'rise',
    'M12.5 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h6.5M10 12h9.5M17 9l3 3-3 3',
  ),
  i(
    'notification',
    'M13.5 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7.5',
    c(18, 6, 2.5),
    'pulse',
    p('M13 5.5H6a1.5 1.5 0 0 0-1.5 1.5v11A1.5 1.5 0 0 0 6 19.5h11a1.5 1.5 0 0 0 1.5-1.5v-7') + c(18, 6, 2),
  ),
  i(
    'password',
    'M5.5 9.5v5M3.3 10.7l4.4 2.6M7.7 10.7l-4.4 2.6M12 9.5v5M9.8 10.7l4.4 2.6M14.2 10.7l-4.4 2.6',
    'M18.5 9.5v5M16.3 10.7l4.4 2.6M20.7 10.7l-4.4 2.6',
    'pulse',
    c(5.5, 12, 1.5) + c(12, 12, 1.5) + c(18.5, 12, 1.5) + p('M3 16.5h18'),
  ),
  i(
    'paywall',
    'M4 5h16v4H4ZM4 9h8v4H4ZM4 13h6v4H4ZM4 17h7v3H4Z',
    'M18.5 13.5a1.8 1.8 0 0 0-3.5 0c0 1.4 3.5 1.4 3.5 3a1.8 1.8 0 0 1-3.5 0M16.8 11v1M16.8 18.2v1',
    'pulse',
    'M4.5 5.5h15v3.5h-15ZM4.5 12h7.5M4.5 16h6.5M18.5 13.5a1.6 1.6 0 0 0-3.2 0c0 1.3 3.2 1.3 3.2 2.8a1.6 1.6 0 0 1-3.2 0',
  ),
  i(
    'pointer',
    'M5 4l5.2 15.5 2.6-5.2 5.2-2.6Z',
    'M13 13l5.5 5.5',
    'sway',
    'M5.5 4.5l4.8 14.5 2.4-4.8 4.8-2.4Z',
  ),
  i(
    'progress',
    r(3, 8, 18, 8, 4),
    'M7.5 10v4M11.5 10v4M15.5 10v4',
    'trace',
    r(3.5, 8.5, 17, 7, 3.5) + p('M7 12h7'),
  ),
  i(
    'sandbox',
    'M4 11l8 4 8-4M4 11v6l8 4 8-4v-6M12 15v6',
    'M7 9l5-2.5L17 9M9 7.5h.01M15 7.5h.01M12 4.5h.01',
    'pulse',
    'M4.5 11.5l7.5 3.8 7.5-3.8v5.5L12 20.8 4.5 17ZM12 15.3v5.5',
  ),
  i(
    'stars',
    'M16.5 4l1.2 3.3L21 8.5l-3.3 1.2L16.5 13l-1.2-3.3L12 8.5l3.3-1.2Z',
    'M7.5 11l1 2.7 2.7 1-2.7 1-1 2.7-1-2.7-2.7-1 2.7-1ZM16 15.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6Z',
    'pulse',
    'M16.5 4.5l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1ZM7.5 12l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z',
  ),
  i(
    'tool',
    'M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4 17a2.1 2.1 0 0 0 3 3l4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.5 2.5-2.5-2.5Z',
    'M6 18h.01',
    'sway',
    'M15 6.5a4 4 0 0 0-5.3 5.3L4.5 17a1.8 1.8 0 0 0 2.5 2.5l5.2-5.2a4 4 0 0 0 5.3-5.3l-2.2 2.2-2.2-2.2Z',
  ),
  i(
    'tooltip',
    'M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4.5L12 20l-2.5-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
    'M8 10h8M8 13.5h5',
    'rise',
    'M5.5 5.5h13a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-4.2L12 19l-2.3-3H5.5A1.5 1.5 0 0 1 4 14.5V7a1.5 1.5 0 0 1 1.5-1.5Z',
  ),
];
