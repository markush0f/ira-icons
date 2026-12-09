import { icon as i, c, p } from '../geometry.ts';

type BadgeKey =
  | 'ai'
  | 'bolt'
  | 'cancel'
  | 'check'
  | 'code'
  | 'cog'
  | 'dollar'
  | 'down'
  | 'exclamation'
  | 'forward'
  | 'heart'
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

const badge: Record<BadgeKey, { d: string; m: string }> = {
  ai: { d: 'M14 20l1.5-5 1.5 5m-2.4-1.5h1.8M19.5 15v5', m: 'pulse' },
  bolt: { d: 'M18.2 13.8 15.2 17.5h2.6l-.8 3.5 3-3.7h-2.6Z', m: 'pulse' },
  cancel: { d: c(17.5, 17.5, 3.1) + p('M15.3 19.7l4.4-4.4'), m: 'pulse' },
  check: { d: 'M14.5 17.8l2 2 4-4', m: 'trace' },
  code: { d: 'M15.8 15.5l-2 2 2 2M19.2 15.5l2 2-2 2', m: 'pulse' },
  cog: {
    d:
      c(17.5, 17.5, 1.8) +
      p('M17.5 14.3v1M17.5 19.7v1M14.3 17.5h1M19.7 17.5h1M15.2 15.2l.7.7M19.1 19.1l.7.7M19.8 15.2l-.7.7M15.9 19.1l-.7.7'),
    m: 'spin',
  },
  dollar: {
    d: 'M19.2 15.2a1.7 1.3 0 0 0-3.2.5c0 1.2 3.2.8 3.2 2.2a1.7 1.3 0 0 1-3.2.5M17.6 13.8v6.4',
    m: 'pulse',
  },
  down: { d: 'M17.5 14v6.2m-2.3-2.3 2.3 2.3 2.3-2.3', m: 'rise' },
  exclamation: { d: 'M17.5 14.2v3.6M17.5 20h.01', m: 'pulse' },
  forward: { d: 'M14.5 19.5a3 3 0 0 1 3-3h3.2m-2-2 2 2-2 2', m: 'trace' },
  heart: { d: 'M17.5 20.4l-2.6-2.5a1.8 1.8 0 0 1 2.6-2.5 1.8 1.8 0 0 1 2.6 2.5Z', m: 'pulse' },
  minus: { d: 'M14.5 17.5h6', m: 'pulse' },
  pause: { d: 'M16 14.8v5.4M19 14.8v5.4', m: 'pulse' },
  pin: { d: p('M17.5 20.6l-2-2.6a2.4 2.4 0 1 1 4 0Z') + c(17.5, 16.5, 0.7), m: 'pulse' },
  plus: { d: 'M14.5 17.5h6M17.5 14.5v6', m: 'pulse' },
  question: { d: 'M16.1 15.7a1.5 1.5 0 0 1 2.9.5c0 1-1.5 1.2-1.5 2M17.5 20.2h.01', m: 'pulse' },
  search: { d: c(17, 17, 2.4) + p('M18.8 18.8l2 2'), m: 'pulse' },
  share: { d: 'M15 20l5-5m-3.2 0H20v3.2', m: 'trace' },
  spark: { d: 'M17.5 13.8l.9 2.8 2.8.9-2.8.9-.9 2.8-.9-2.8-2.8-.9 2.8-.9Z', m: 'pulse' },
  star: { d: 'M17.5 14l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z', m: 'pulse' },
  up: { d: 'M17.5 20.2V14m-2.3 2.3L17.5 14l2.3 2.3', m: 'rise' },
  x: { d: 'M15.2 15.2l4.6 4.6M19.8 15.2l-4.6 4.6', m: 'pulse' },
};

const joinSvg = (a: string, b: string) =>
  (a.startsWith('<') ? a : p(a)) + (b.startsWith('<') ? b : p(b));

// Bubble family: soft oval speech bubble with bottom-left tail
const BUBBLE_FULL =
  'M12 4.2c4.7 0 8.4 3.1 8.4 7s-3.7 7-8.4 7c-1.5 0-2.9-.3-4.1-.9L4 19.2l1.1-3.4c-1-1.3-1.6-2.9-1.6-4.6 0-3.9 3.7-7 8.5-7Z';
const BUBBLE_NOTCH =
  'M12.4 18.2c-1.6 0-3.1-.3-4.4-.9L4 19.2l1.1-3.4c-1-1.3-1.6-2.9-1.6-4.6 0-3.9 3.8-7 8.5-7 4.4 0 8 2.7 8.4 6.2';
const BUBBLE_MIN =
  'M12 17.6c-1.5 0-2.8-.3-4-.8L4.6 18.4l.9-2.9c-.9-1.2-1.4-2.6-1.4-4.1 0-3.5 3.5-6.4 7.9-6.4 4.1 0 7.4 2.4 7.8 5.6';

const bubbleMod = (key: BadgeKey) =>
  i(`bubble-${key}`, BUBBLE_NOTCH, badge[key].d, badge[key].m, joinSvg(BUBBLE_MIN, badge[key].d));

// Mail family: rounded envelope with V-flap
const MAIL_NOTCH =
  'M12.5 19.5H5.5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2V12M4 7l8 5 8-5';
const MAIL_MIN =
  'M12.5 18.5H6a1.8 1.8 0 0 1-1.8-1.8V7.3A1.8 1.8 0 0 1 6 5.5h12a1.8 1.8 0 0 1 1.8 1.8V12M4.5 7.2l7.5 4.6 7.5-4.6';

const mailMod = (key: BadgeKey) =>
  i(`mail-${key}`, MAIL_NOTCH, badge[key].d, badge[key].m, joinSvg(MAIL_MIN, badge[key].d));

// Message family: rounded-rect speech bubble with bottom-left vertical tail
const MSG_FULL =
  'M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v8A2.5 2.5 0 0 1 17 17H9l-4.5 3.5Z';
const MSG_NOTCH =
  'M12.2 17H9l-4.5 3.5V6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5V12M8.2 8.8h6.2';
const MSG_MIN =
  'M12 16.4H8.8L5 19.4V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5';

const msgMod = (key: BadgeKey) =>
  i(`message-${key}`, MSG_NOTCH, badge[key].d, badge[key].m, joinSvg(MSG_MIN, badge[key].d));

// Message-2 family: rounded-rect speech bubble with centered bottom pointer
const MSG2_FULL =
  'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5h-3L12 20.2 9.5 17h-3A2.5 2.5 0 0 1 4 14.5Z';
const MSG2_NOTCH =
  'M12 20.2 9.5 17h-3A2.5 2.5 0 0 1 4 14.5v-8A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V12M8 8.8h6.5';
const MSG2_MIN =
  'M12 19.4 9.7 16.5H6.5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v5';

const msg2Mod = (key: BadgeKey) =>
  i(`message-2-${key}`, MSG2_NOTCH, badge[key].d, badge[key].m, joinSvg(MSG2_MIN, badge[key].d));

// Message-circle family: circular speech bubble with bottom-left tail
const MSGC_FULL = 'M4.8 16.5A8 8 0 1 1 8.5 19.2L4 20l.8-3.5Z';
const MSGC_NOTCH = 'M12.2 19.5a8 8 0 0 1-3.7-.8L4 20l.8-3.5A8 8 0 1 1 20 11.5';
const MSGC_MIN = 'M12 18.8a7.4 7.4 0 0 1-3.4-.8L4.6 19.2l.7-3.2A7.4 7.4 0 1 1 19.4 11.5';

const msgcMod = (key: BadgeKey) =>
  i(`message-circle-${key}`, MSGC_NOTCH, badge[key].d, badge[key].m, joinSvg(MSGC_MIN, badge[key].d));

const mailModKeys: BadgeKey[] = [
  'ai',
  'bolt',
  'cancel',
  'check',
  'code',
  'cog',
  'dollar',
  'down',
  'exclamation',
  'forward',
  'heart',
  'minus',
  'pause',
  'pin',
  'plus',
  'question',
  'search',
  'share',
  'spark',
  'star',
  'up',
  'x',
];

const msg2ModKeys: BadgeKey[] = [
  'bolt',
  'cancel',
  'check',
  'code',
  'cog',
  'dollar',
  'down',
  'exclamation',
  'heart',
  'minus',
  'pause',
  'pin',
  'plus',
  'question',
  'search',
  'share',
  'star',
  'up',
  'x',
];

const msgcModKeys: BadgeKey[] = [
  'bolt',
  'cancel',
  'check',
  'code',
  'cog',
  'dollar',
  'down',
  'exclamation',
  'heart',
  'minus',
  'pause',
  'pin',
  'plus',
  'question',
  'search',
  'share',
  'star',
  'up',
  'x',
];

const msgModKeys: BadgeKey[] = [
  'bolt',
  'cancel',
  'check',
  'code',
  'cog',
  'dollar',
  'down',
  'exclamation',
  'forward',
  'heart',
  'minus',
  'pause',
  'pin',
  'plus',
  'question',
  'search',
  'share',
  'star',
  'up',
  'x',
];

export const communicationIcons = [
  // Bubble family
  i(
    'bubble',
    BUBBLE_FULL,
    'M8.2 8.2a5.5 4 0 0 1 3.8-1.4',
    'pulse',
    'M12 5c4.3 0 7.7 2.8 7.7 6.3s-3.4 6.3-7.7 6.3c-1.4 0-2.7-.3-3.8-.8L4.6 18.5l1-3.1c-.9-1.2-1.4-2.6-1.4-4.1C4.2 7.8 7.7 5 12 5Z',
  ),
  bubbleMod('minus'),
  bubbleMod('plus'),
  i(
    'bubble-text',
    BUBBLE_FULL,
    'M8.4 9.8h7.2M8.4 13h4.6',
    'trace',
    'M12 5c4.3 0 7.7 2.8 7.7 6.3s-3.4 6.3-7.7 6.3c-1.4 0-2.7-.3-3.8-.8L4.6 18.5l1-3.1c-.9-1.2-1.4-2.6-1.4-4.1C4.2 7.8 7.7 5 12 5ZM8.8 11.2h6.4',
  ),
  bubbleMod('x'),

  // Mail family
  ...mailModKeys.map(mailMod),
  i(
    'mail-fast',
    'M8 6.5h10.8a1.7 1.7 0 0 1 1.7 1.7v8.6a1.7 1.7 0 0 1-1.7 1.7H8a1.7 1.7 0 0 1-1.7-1.7V8.2A1.7 1.7 0 0 1 8 6.5ZM7 8l6.4 4.2L19.8 8',
    'M2.5 9h3.2M2 12.5h2.8M3 16h2.2',
    'trace',
    'M8.5 7h10a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 7 16V8.5A1.5 1.5 0 0 1 8.5 7ZM2.5 10.5h3M2.5 14h2.5',
  ),
  i(
    'mail-opened',
    'M3.5 9.5 12 4l8.5 5.5v8.2a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z',
    'M4 10l8 4.8 8-4.8M4 18.8l5.4-4.8M20 18.8l-5.4-4.8',
    'trace',
    'M4 10 12 4.8 20 10v7.5a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 17.5ZM4.5 10.5l7.5 4.4 7.5-4.4',
  ),

  // Mailbox
  i(
    'mailbox',
    'M4 16v-5a4.5 4.5 0 0 1 4.5-4.5h7A4.5 4.5 0 0 1 20 11v5H4ZM12 16v4.5',
    'M8.5 6.5A4.5 4.5 0 0 1 13 11v5M15.5 10.5V4.5h3v2.5h-3',
    'sway',
    'M4.5 16v-4.5A4 4 0 0 1 8.5 7.5h7a4 4 0 0 1 4 4V16h-15ZM12 16v4M16 7.5V5h2.5v2',
  ),

  // Message family
  i(
    'message',
    MSG_FULL,
    'M8.2 8.8h7.6M8.2 12.4h5.2',
    'trace',
    'M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9l-4 3ZM8.5 10.5h7',
  ),
  ...msgModKeys.map(msgMod),
  i(
    'message-chatbot',
    MSG_FULL + 'M12 4V2.2',
    c(9.4, 10, 0.85) + c(14.6, 10, 0.85) + p('M9.4 13.2a3.2 3.2 0 0 0 5.2 0'),
    'pulse',
    p('M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9l-4 3ZM12 5V3') +
      c(9.5, 10.2, 0.75) +
      c(14.5, 10.2, 0.75),
  ),
  i(
    'message-dots',
    MSG_FULL,
    c(8.5, 10.5, 0.85) + c(12, 10.5, 0.85) + c(15.5, 10.5, 0.85),
    'pulse',
    p('M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9l-4 3Z') +
      c(9, 10.5, 0.7) +
      c(12, 10.5, 0.7) +
      c(15, 10.5, 0.7),
  ),
  i(
    'message-language',
    MSG_FULL,
    'M7.6 13.6l1.9-5.2 1.9 5.2m-3.1-1.7h2.4M13.2 9h3.4M14.9 8v1m1.3 0a3.8 3.8 0 0 1-2.8 4.1m.3-2.6a3.8 3.8 0 0 0 2.7 2.6',
    'trace',
    'M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9l-4 3ZM8 13l1.7-4.5L11.4 13m-2.7-1.5h2M13.5 9.5h3',
  ),
  i(
    'message-report',
    MSG_FULL,
    'M12 7.5v4.3M12 14.2h.01',
    'pulse',
    'M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9l-4 3ZM12 8v3.6M12 13.8h.01',
  ),

  // Message-2 family
  i(
    'message-2',
    MSG2_FULL,
    'M8 8.8h8M8 12.2h5.4',
    'trace',
    'M4.5 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-2.8L12 19.5l-2.7-3H6.5a2 2 0 0 1-2-2ZM8.5 10.5h7',
  ),
  ...msg2ModKeys.map(msg2Mod),

  // Message-circle family
  i(
    'message-circle',
    MSGC_FULL,
    'M8.8 10.2h6.4M8.8 13.2h4',
    'pulse',
    'M5.2 16a7.4 7.4 0 1 1 3.4 2.5L4.6 19.3l.6-3.3Z',
  ),
  ...msgcModKeys.map(msgcMod),

  // Dual messages & send-2
  i(
    'messages',
    'M3.5 6.5a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2H8.5L5 17v-3h-.5a1 1 0 0 1-1-1Z',
    'M16 9h2.5a2 2 0 0 1 2 2v5.5a1 1 0 0 1-1 1H19v3l-3.5-3h-5a2 2 0 0 1-2-2V14',
    'sway',
    'M4 6.8a1.8 1.8 0 0 1 1.8-1.8H14a1.8 1.8 0 0 1 1.8 1.8v5A1.8 1.8 0 0 1 14 13.6H8.4L5.2 16.2v-2.6A1.2 1.2 0 0 1 4 12.4ZM16 9.5h2.2a1.8 1.8 0 0 1 1.8 1.8v4.8a1.2 1.2 0 0 1-1.2 1.2V20l-3-2.5H10',
  ),
  i(
    'send-2',
    'M4 5.2 20.5 12 4 18.8l2.8-6.8Z',
    'M6.8 12h7.4',
    'trace',
    'M4.5 6 19.5 12l-15 6 2.4-6Z',
  ),
];
