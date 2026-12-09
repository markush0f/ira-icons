import { icon as i, c, r, p } from '../geometry.ts';

type BadgeKey =
  | 'bolt'
  | 'cancel'
  | 'check'
  | 'code'
  | 'cog'
  | 'discount'
  | 'dollar'
  | 'down'
  | 'edit'
  | 'exclamation'
  | 'heart'
  | 'minus'
  | 'pause'
  | 'pin'
  | 'plus'
  | 'question'
  | 'search'
  | 'share'
  | 'star'
  | 'up'
  | 'x';

const badge: Record<BadgeKey, { d: string; m: string }> = {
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
  discount: { d: c(15.7, 15.7, 0.85) + c(19.3, 19.3, 0.85) + p('M15.2 19.8l4.6-4.6'), m: 'pulse' },
  dollar: {
    d: 'M19.2 15.2a1.7 1.3 0 0 0-3.2.5c0 1.2 3.2.8 3.2 2.2a1.7 1.3 0 0 1-3.2.5M17.6 13.8v6.4',
    m: 'pulse',
  },
  down: { d: 'M17.5 14v6.2m-2.3-2.3 2.3 2.3 2.3-2.3', m: 'rise' },
  edit: { d: 'M14.8 20.2l.6-2.2 3.4-3.4a1.2 1.2 0 0 1 1.7 1.7l-3.4 3.4Z', m: 'trace' },
  exclamation: { d: 'M17.5 14.2v3.6M17.5 20h.01', m: 'pulse' },
  heart: { d: 'M17.5 20.4l-2.6-2.5a1.8 1.8 0 0 1 2.6-2.5 1.8 1.8 0 0 1 2.6 2.5Z', m: 'pulse' },
  minus: { d: 'M14.5 17.5h6', m: 'pulse' },
  pause: { d: 'M16 14.8v5.4M19 14.8v5.4', m: 'pulse' },
  pin: { d: p('M17.5 20.6l-2-2.6a2.4 2.4 0 1 1 4 0Z') + c(17.5, 16.5, 0.7), m: 'pulse' },
  plus: { d: 'M14.5 17.5h6M17.5 14.5v6', m: 'pulse' },
  question: { d: 'M16.1 15.7a1.5 1.5 0 0 1 2.9.5c0 1-1.5 1.2-1.5 2M17.5 20.2h.01', m: 'pulse' },
  search: { d: c(17, 17, 2.4) + p('M18.8 18.8l2 2'), m: 'pulse' },
  share: { d: 'M15 20l5-5m-3.2 0H20v3.2', m: 'trace' },
  star: { d: 'M17.5 14l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z', m: 'pulse' },
  up: { d: 'M17.5 20.2V14m-2.3 2.3L17.5 14l2.3 2.3', m: 'rise' },
  x: { d: 'M15.2 15.2l4.6 4.6M19.8 15.2l-4.6 4.6', m: 'pulse' },
};

const joinSvg = (a: string, b: string) =>
  (a.startsWith('<') ? a : p(a)) + (b.startsWith('<') ? b : p(b));

// Basket family: tapered market basket with angled handles
const BASKET_FULL =
  'M3.5 10h17l-1.6 8a2 2 0 0 1-2 1.6H7.1a2 2 0 0 1-2-1.6L3.5 10ZM8.5 10l2.4-5.5M15.5 10l-2.4-5.5';
const BASKET_NOTCH =
  'M12.5 19.6H7.1a2 2 0 0 1-2-1.6L3.5 10h17l-.5 2.5M8.5 10l2.4-5.5M15.5 10l-2.4-5.5M9.2 13.5v2.8';
const BASKET_MIN =
  'M12.2 19H7.2a1.8 1.8 0 0 1-1.8-1.5L4 10.5h16l-.4 2M8.8 10.5l2.2-5M15.2 10.5l-2.2-5';

const basketMod = (key: BadgeKey) =>
  i(`basket-${key}`, BASKET_NOTCH, badge[key].d, badge[key].m, joinSvg(BASKET_MIN, badge[key].d));

// Shopping-bag family: tapered tote bag with top arch handle
const BAG_NOTCH =
  'M12.5 20.5H7a2 2 0 0 1-2-2L6 8h12l.4 4.2M9 8V6.5a3 3 0 0 1 6 0V8';
const BAG_MIN =
  'M12.2 19.8H7.3a1.8 1.8 0 0 1-1.8-1.8L6.4 8.5h11.2l.4 3.8M9.3 8.5V7a2.7 2.7 0 0 1 5.4 0v1.5';

const bagMod = (key: BadgeKey) =>
  i(`shopping-bag-${key}`, BAG_NOTCH, badge[key].d, badge[key].m, joinSvg(BAG_MIN, badge[key].d));

// Shopping-cart family: wheeled cart with notched bottom-right for badge
const CART_NOTCH =
  p('M3 4.5h2.2l2.2 10.5h5.2M5.8 7.5h14.2l-.9 4.5') + c(7.8, 19.2, 1.5);
const CART_MIN =
  p('M3.5 5h2l2 9.8h5M6 8h13.5l-.8 4') + c(7.8, 18.8, 1.3);

const cartMod = (key: BadgeKey) =>
  i(`shopping-cart-${key}`, CART_NOTCH, badge[key].d, badge[key].m, joinSvg(CART_MIN, badge[key].d));

// Currency glyphs centered around (12, 12) for coins, receipts, and transactions
type CurrencyKey = 'bitcoin' | 'dollar' | 'euro' | 'monero' | 'pound' | 'rupee' | 'yen' | 'yuan';

const currencyGlyph: Record<CurrencyKey, string> = {
  bitcoin:
    'M9.6 8.5h3.2a1.7 1.7 0 0 1 0 3.4H9.6m0 0h3.6a1.8 1.8 0 0 1 0 3.6H9.6V8.5M11 7v1.5M13 7v1.5M11 15.5V17M13 15.5V17',
  dollar: 'M14.4 9.2a2.4 1.8 0 0 0-4.6.7c0 1.8 4.8 1.3 4.8 3.3a2.4 1.8 0 0 1-4.8.7M12 7.2v9.6',
  euro: 'M14.8 9a3.8 3.8 0 1 0 0 6M8.5 10.8h4.5M8.5 13.2h4.5',
  monero: 'M7.5 15h1.8V9.2L12 12.2l2.7-3V15h1.8',
  pound: 'M14.6 9.2a2.2 2.2 0 0 0-4.2.9v3.6c0 1-.4 1.8-1.2 2.3h5.6M9 12.5h4.2',
  rupee: 'M9 8.5h6M9 11h6M11.2 8.5a2.3 2.3 0 0 1 0 4.6H9l4.5 3.4',
  yen: 'M9 8.2 12 12l3-3.8M12 12v4.6M9.4 12.6h5.2M9.4 14.8h5.2',
  yuan: 'M8.8 8.2 12 12.2l3.2-4M12 12.2v4.6M9.2 13.5h5.6',
};

const coinIcon = (currency: CurrencyKey) =>
  i(
    `coin-${currency}`,
    c(12, 12, 8.8),
    currencyGlyph[currency],
    'pulse',
    c(12, 12, 8.2) + p(currencyGlyph[currency]),
  );

const RECEIPT_OUTLINE = 'M5.5 4h13v16l-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4-2.1-1.4L5.5 20Z';
const RECEIPT_MIN = 'M6 4.5h12v14.8l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2-2 1.2Z';

const receiptIcon = (currency: CurrencyKey) =>
  i(
    `receipt-${currency}`,
    RECEIPT_OUTLINE,
    currencyGlyph[currency],
    'trace',
    p(RECEIPT_MIN) + p(currencyGlyph[currency]),
  );

const TX_OUTLINE =
  'M4.8 9.8A7.4 7.4 0 0 1 17.6 6.8M18 4.2v3h-3M19.2 14.2A7.4 7.4 0 0 1 6.4 17.2M6 19.8v-3h3';
const TX_MIN =
  'M5.4 10A6.8 6.8 0 0 1 17 7.2M17.4 4.8v2.6h-2.6M18.6 14A6.8 6.8 0 0 1 7 16.8M6.6 19.2v-2.6h2.6';

const txIcon = (currency: CurrencyKey) =>
  i(
    `transaction-${currency}`,
    TX_OUTLINE,
    currencyGlyph[currency],
    'spin',
    p(TX_MIN) + p(currencyGlyph[currency]),
  );

const basketModKeys: BadgeKey[] = [
  'bolt',
  'cancel',
  'check',
  'code',
  'cog',
  'discount',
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

const bagModKeys: BadgeKey[] = [
  'check',
  'discount',
  'edit',
  'exclamation',
  'heart',
  'minus',
  'plus',
  'search',
  'x',
];

const cartModKeys: BadgeKey[] = [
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

// Price tag base (notched bottom-right for modifiers)
const TAG_NOTCH =
  p('M12.2 19.5 4.5 11.8V5.5a1.5 1.5 0 0 1 1.5-1.5h6.3l7.2 7.2a1.6 1.6 0 0 1 0 2.2') +
  c(8.5, 8.5, 1.1);
const TAG_MIN =
  p('M11.8 18.8 5 12V6a1.2 1.2 0 0 1 1.2-1.2h6l6.6 6.6') + c(8.5, 8.5, 0.9);

export const ecommerceIcons = [
  // Basket family (21)
  i(
    'basket',
    BASKET_FULL,
    'M9 13.2v3.4M12 13.2v3.4M15 13.2v3.4',
    'sway',
    'M4 10.5h16l-1.5 7.2a1.8 1.8 0 0 1-1.8 1.5H7.3a1.8 1.8 0 0 1-1.8-1.5L4 10.5ZM8.8 10.5l2.2-5M15.2 10.5l-2.2-5',
  ),
  ...basketModKeys.map(basketMod),

  // Cash & Banknote (2)
  i(
    'cash',
    r(5, 8.5, 15, 9.5, 2) + p('M3.5 15.5V7a2 2 0 0 1 2-2h11.5'),
    c(12.5, 13.2, 2.2),
    'pulse',
    r(5.5, 9, 14, 8.5, 1.8) + p('M4 14.5V7.5a1.5 1.5 0 0 1 1.5-1.5h11'),
  ),
  i(
    'cash-banknote',
    r(3, 6.5, 18, 11, 2),
    c(12, 12, 2.5) + p('M6.5 12h.01M17.5 12h.01'),
    'pulse',
    r(3.5, 7, 17, 10, 1.8) + c(12, 12, 2.2),
  ),

  // Clothes rack (1)
  i(
    'clothes-rack',
    'M4 6h16M7 6v13M17 6v13M5 19h4M15 19h4',
    'M12 6v2l-3.2 2.4h6.4L12 8M9.5 10.4v5.6h5v-5.6',
    'sway',
    'M4.5 6.5h15M7.5 6.5v12M16.5 6.5v12M12 6.5V9l-2.8 2h5.6L12 9',
  ),

  // Coins (8)
  i(
    'coin',
    c(12, 12, 8.8),
    c(12, 12, 5.8) + p('M12 9v6'),
    'spin',
    c(12, 12, 8.2) + p('M12 9v6'),
  ),
  coinIcon('bitcoin'),
  coinIcon('euro'),
  coinIcon('monero'),
  coinIcon('pound'),
  coinIcon('rupee'),
  coinIcon('yen'),
  coinIcon('yuan'),

  // Credit cards (2)
  i(
    'credit-card-pay',
    'M12.5 18.5H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V12M3 9.5h18',
    'M14.5 17.5h6m-2.3-2.3 2.3 2.3-2.3 2.3',
    'trace',
    'M12.5 17.8H5.5a1.8 1.8 0 0 1-1.8-1.8V8a1.8 1.8 0 0 1 1.8-1.8h13A1.8 1.8 0 0 1 20.3 8v4M4 10h16M15 17.5h5m-2-2 2 2-2 2',
  ),
  i(
    'credit-card-refund',
    'M12.5 18.5H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V12M3 9.5h18',
    'M20.2 19.5h-4.5a2 2 0 0 1 0-4h4m-2-2 2 2-2 2',
    'trace',
    'M12.5 17.8H5.5a1.8 1.8 0 0 1-1.8-1.8V8a1.8 1.8 0 0 1 1.8-1.8h13A1.8 1.8 0 0 1 20.3 8v4M4 10h16M19.8 19h-4a1.8 1.8 0 0 1 0-3.6h3.5',
  ),

  // Diaper (1)
  i(
    'diaper',
    'M4 7h16v3.5c0 4.5-3.4 8-8 8s-8-3.5-8-8Z',
    'M4 10.5h4.2c1.2 2.4 2.2 4.2 3.8 4.2s2.6-1.8 3.8-4.2H20',
    'pulse',
    'M4.5 7.5h15v3c0 4.1-3.1 7.3-7.5 7.3S4.5 14.6 4.5 10.5ZM4.5 10.5h3.5M16 10.5h3.5',
  ),

  // E-passport (1)
  i(
    'e-passport',
    r(5, 3.5, 14, 17, 2),
    c(12, 10, 3.2) + p('M8.8 10h6.4M12 6.8a4.2 4.2 0 0 1 0 6.4M12 6.8a4.2 4.2 0 0 0 0 6.4M8.5 16.5h2.2m2.6 0h2.2') + c(12, 16.5, 0.9),
    'pulse',
    r(5.5, 4, 13, 16, 1.8) + c(12, 10, 2.8) + p('M9 16.2h6'),
  ),

  // Flip-flops (1)
  i(
    'flip-flops',
    'M5.5 7.5a2.8 3 0 0 1 5.6 0l-.4 8.5a2.4 2.4 0 0 1-4.8 0ZM13.5 9.5a2.8 3 0 0 1 5.6 0l-.4 8.5a2.4 2.4 0 0 1-4.8 0Z',
    'M8.3 6.8v2.4l-2.2 2.2m2.2-2.2 2.2 2.2M16.3 8.8v2.4l-2.2 2.2m2.2-2.2 2.2 2.2',
    'sway',
    'M6 8a2.5 2.5 0 0 1 5 0l-.4 7.8a2.1 2.1 0 0 1-4.2 0ZM14 10a2.5 2.5 0 0 1 5 0l-.4 7.8a2.1 2.1 0 0 1-4.2 0Z',
  ),

  // Gift card (1)
  i(
    'gift-card',
    r(3, 5.5, 18, 13, 2),
    'M3 12h18M9.5 5.5v13M9.5 12c-1.8-2.2-3.5-1.8-3.5-.4s1.7 1.8 3.5.4m0 0c1.8-2.2 3.5-1.8 3.5-.4s-1.7 1.8-3.5.4',
    'pulse',
    r(3.5, 6, 17, 12, 1.8) + p('M3.5 12h17M9.5 6v12'),
  ),

  // Hanger (1)
  i(
    'hanger',
    'M12 10.5 3.5 16.5a1.2 1.2 0 0 0 .7 2.2h15.6a1.2 1.2 0 0 0 .7-2.2Z',
    'M12 10.5V9a2.2 2.2 0 1 0-2.2-2.2',
    'sway',
    'M12 11 4.2 16.5a1 1 0 0 0 .6 1.8h14.4a1 1 0 0 0 .6-1.8ZM12 11V9a2 2 0 1 0-2-2',
  ),

  // Jacket (1)
  i(
    'jacket',
    'M8.5 5 5 7.5 3.5 15h3v5h11v-5h3L19 7.5 15.5 5 12 7.5Z',
    'M12 7.5V20M9 14.5h1.5M13.5 14.5H15',
    'sway',
    'M8.5 5.5 5.5 7.8 4 14.5h2.8v5h10.4v-5H20l-1.5-6.7-3-2.3-3.5 2.2ZM12 7.7V19.5',
  ),

  // Perfume (1)
  i(
    'perfume',
    'M7 10.5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v7.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2ZM10 7.5V5h4v2.5',
    'M12 5V3.5M15.5 4h2.5M16.5 6.2l1.8.8M10 12.5h4v4h-4Z',
    'pulse',
    'M7.5 11a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v6.8a1.7 1.7 0 0 1-1.7 1.7H9.2a1.7 1.7 0 0 1-1.7-1.7ZM10 8.5V5.5h4v3',
  ),

  // Receipts (5)
  receiptIcon('bitcoin'),
  receiptIcon('euro'),
  receiptIcon('pound'),
  receiptIcon('yen'),
  receiptIcon('yuan'),

  // Rosette discount check (1)
  i(
    'rosette-discount-check',
    'M12 3.2l2.1 1.6 2.6-.3 1.1 2.4 2.4 1.1-.3 2.6L21.5 12l-1.6 2.1.3 2.6-2.4 1.1-1.1 2.4-2.6-.3L12 21.5l-2.1-1.6-2.6.3-1.1-2.4-2.4-1.1.3-2.6L2.5 12l1.6-2.1-.3-2.6 2.4-1.1 1.1-2.4 2.6.3Z',
    'M9 12.2l2 2 4.2-4.4',
    'trace',
    c(12, 12, 8.5) + p('M9 12.2l2 2 4.2-4.4'),
  ),

  // Shirt & Shirt-sport & Shoe (3)
  i(
    'shirt',
    'M8.5 5a3.5 3.5 0 0 0 7 0L19 7l1.5 4.2-3 1.2V19.5h-11v-7.1l-3-1.2L5 7Z',
    'M9.2 5.4a3 3 0 0 0 5.6 0',
    'sway',
    'M8.8 5.5a3.2 3.2 0 0 0 6.4 0L18.5 7.2l1.3 3.8-2.8 1V19H7v-7l-2.8-1 1.3-3.8Z',
  ),
  i(
    'shirt-sport',
    'M8.5 5 12 8.2 15.5 5 19 7l1.5 4.2-3 1.2V19.5h-11v-7.1l-3-1.2L5 7Z',
    'M12 11.2v4.8M10.5 12.2l1.5-1',
    'sway',
    'M8.8 5.5 12 8.5l3.2-3 3.3 1.7 1.3 3.8-2.8 1V19H7v-7l-2.8-1 1.3-3.8ZM12 11.5v4.2',
  ),
  i(
    'shoe',
    'M4 15.5V9.5l3.5 1.5c1.8.8 3.2-.2 4.2-1.8l2 2.4c1.2 1.3 2.8 1.9 4.8 2.2A2 2 0 0 1 20 15.8v1.7H4Z',
    'M4 15.5h16M11 11.4l1.4-1.2M13 13l1.3-1.1',
    'trace',
    'M4.5 15.5V10l3.2 1.4c1.6.7 3-.2 3.9-1.6l1.9 2.2c1.1 1.2 2.6 1.8 4.5 2A1.8 1.8 0 0 1 19.5 15.8v1.2h-15Z',
  ),

  // Shopping-bag family (9)
  ...bagModKeys.map(bagMod),

  // Shopping-cart family (19)
  ...cartModKeys.map(cartMod),

  // Sock (1)
  i(
    'sock',
    'M10 4h6v8.2a4 4 0 0 1-1.5 3.1l-3.4 2.8a3.2 3.2 0 1 1-4.1-4.9L10 10.6Z',
    'M10 7.5h6M13.5 12.2a2.5 2.5 0 0 0 2.5 2.5',
    'sway',
    'M10.4 4.5h5.2v7.6a3.6 3.6 0 0 1-1.3 2.8l-3.2 2.6a2.9 2.9 0 1 1-3.7-4.4l3-2.5Z',
  ),

  // Tags family (4)
  i('tag-minus', TAG_NOTCH, badge.minus.d, 'pulse', joinSvg(TAG_MIN, badge.minus.d)),
  i('tag-plus', TAG_NOTCH, badge.plus.d, 'pulse', joinSvg(TAG_MIN, badge.plus.d)),
  i('tag-starred', TAG_NOTCH, badge.star.d, 'pulse', joinSvg(TAG_MIN, badge.star.d)),
  i(
    'tags',
    p('M4 11.2V5.5A1.5 1.5 0 0 1 5.5 4h5.7l6.8 6.8a1.8 1.8 0 0 1 0 2.5l-4.7 4.7a1.8 1.8 0 0 1-2.5 0Z') +
      c(8.2, 8.2, 1.1),
    'M14.2 4l6.3 6.3a1.8 1.8 0 0 1 0 2.5l-4.5 4.5',
    'sway',
    p('M4.5 11V6a1.4 1.4 0 0 1 1.4-1.4h5.2l6.2 6.2a1.6 1.6 0 0 1 0 2.2l-4.3 4.3a1.6 1.6 0 0 1-2.2 0ZM14.5 4.6l5.5 5.5a1.6 1.6 0 0 1 0 2.2l-3.8 3.8'),
  ),

  // Tie (1)
  i(
    'tie',
    'M9.5 4h5l-1.3 3.5 2.3 9-3.5 3.5-3.5-3.5 2.3-9Z',
    'M10.4 7.5h3.2M10.2 12.5l3.8-2.2',
    'sway',
    'M10 4.5h4l-1.1 3 2.1 8.5-3 3-3-3 2.1-8.5Z',
  ),

  // Transaction family (5)
  txIcon('dollar'),
  txIcon('euro'),
  txIcon('pound'),
  txIcon('yen'),
  txIcon('yuan'),

  // Transfer in / out (2)
  i(
    'transfer-in',
    'M4 14.5v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 4v10.5',
    'M8.5 11 12 14.5 15.5 11',
    'rise',
    'M4.5 15v2.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V15M12 4.5v9.5m-3-3 3 3 3-3',
  ),
  i(
    'transfer-out',
    'M4 14.5v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 14.5V4',
    'M8.5 7.5 12 4l3.5 3.5',
    'rise',
    'M4.5 15v2.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V15M12 14V4.5m-3 3 3-3 3 3',
  ),

  // Truck family (3)
  i(
    'truck-delivery',
    p('M7 17H5.5M9.5 17h5M18.5 17H20v-4.5l-2.6-3.5H14V6.5H6.5V17') +
      c(7.5, 17, 1.8) +
      c(16.5, 17, 1.8),
    'M2.5 9h2.5M2 12h3M14 9h3.4',
    'trace',
    p('M6 16.8V7h8v2.5h3.2l2.3 3.2V16.8h-1.2M9.2 16.8h5.5M2.5 10.5h2.5') +
      c(7.5, 16.8, 1.6) +
      c(16.5, 16.8, 1.6),
  ),
  i(
    'truck-loading',
    p('M3 17h1.5M8.5 17h6.5M19 17h1.5v-4.5l-2.5-3.5H14V6H8v11') +
      c(6.5, 17, 1.8) +
      c(17, 17, 1.8),
    r(3, 8.5, 4.2, 4.2, 0.8),
    'rise',
    p('M8.5 16.8V6.5H14v3h3.5l2.5 3.2v4.1h-1.2M8.5 16.8h6.5') +
      r(3.2, 9, 3.8, 3.8, 0.6) +
      c(6.5, 16.8, 1.6) +
      c(17, 16.8, 1.6),
  ),
  i(
    'truck-return',
    p('M4 17h1.5M9.5 17h5.5M19 17h1.5v-4.5l-2.5-3.5H14V17M14 9H4v8') +
      c(7.5, 17, 1.8) +
      c(17, 17, 1.8),
    'M13.5 6H7.5a2 2 0 0 0 0 4M9.5 4l-2 2 2 2',
    'trace',
    p('M4.5 16.8V9.5h13l2.5 3.2v4.1h-1.2M9.2 16.8h6M13 6H7.8m1.8-1.8L7.8 6l1.8 1.8') +
      c(7.5, 16.8, 1.6) +
      c(17, 16.8, 1.6),
  ),
];
