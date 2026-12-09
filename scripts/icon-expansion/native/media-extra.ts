import { icon as i, c, r, p } from '../geometry.ts';

type BadgeKey =
  | 'ai'
  | 'bitcoin'
  | 'bolt'
  | 'cancel'
  | 'check'
  | 'circle-minus'
  | 'circle-plus'
  | 'code'
  | 'cog'
  | 'dollar'
  | 'down'
  | 'edit'
  | 'exclamation'
  | 'heart'
  | 'minus'
  | 'moon'
  | 'pause'
  | 'pin'
  | 'plus'
  | 'question'
  | 'search'
  | 'share'
  | 'shield'
  | 'spark'
  | 'star'
  | 'up'
  | 'x';

const badge: Record<BadgeKey, string> = {
  ai: p('M14.2 20.5l1.3-4.5h1l1.3 4.5M14.7 19.2h2.6M20 16v4.5'),
  bitcoin: p('M16 15.5v5.5M16 15.5h2.4a1.3 1.3 0 0 1 0 2.6H16h2.7a1.4 1.4 0 0 1 0 2.8H16M17.5 14.5v1M17.5 21v1'),
  bolt: p('M18.6 14.5l-2.6 3.5h3l-2.6 3.5'),
  cancel: c(18, 18, 3) + p('M16 16l4 4'),
  check: p('M15 18.2l2 2 4-4.2'),
  'circle-minus': c(18, 18, 3) + p('M16.5 18h3'),
  'circle-plus': c(18, 18, 3) + p('M18 16.5v3M16.5 18h3'),
  code: p('M16.5 16l-2 2 2 2M19.5 16l2 2-2 2'),
  cog:
    c(18, 18, 1.5) +
    p('M18 14.8v1.2M18 20v1.2M14.8 18H16M20 18h1.2M15.7 15.7l.9.9M19.4 19.4l.9.9M20.3 15.7l-.9.9M16.6 19.4l-.9.9'),
  dollar: p(
    'M19.8 16.2a1.6 1.6 0 0 0-1.5-1.2h-1a1.4 1.4 0 0 0 0 2.8h1.4a1.4 1.4 0 0 1 0 2.8h-1.2a1.6 1.6 0 0 1-1.5-1.1M18 14v1M18 20.6v1',
  ),
  down: p('M18 15v6M15.5 18.5L18 21l2.5-2.5'),
  edit: p('M15 21l.6-2.4 3.6-3.6a1.1 1.1 0 0 1 1.6 1.6l-3.6 3.6L15 21Z'),
  exclamation: p('M18 14.5v3.8M18 20.8v.2'),
  heart: p('M18 21l-2.6-2.4a1.8 1.8 0 0 1 2.6-2.4 1.8 1.8 0 0 1 2.6 2.4L18 21Z'),
  minus: p('M15.2 18h5.6'),
  moon: p('M19.8 16.1a2.6 2.6 0 1 0 1.3 3.7 2.2 2.2 0 0 1-1.3-3.7Z'),
  pause: p('M16.5 15.5v5M19.5 15.5v5'),
  pin: p('M18 21.2l-2.2-2.2a3.1 3.1 0 1 1 4.4 0L18 21.2Z') + c(18, 16.8, 0.7),
  plus: p('M18 15.2v5.6M15.2 18h5.6'),
  question: p('M16.5 16.3a1.6 1.6 0 0 1 3 .7c0 1-1.5 1.3-1.5 2.2M18 21v.2'),
  search: c(17.5, 17.5, 2.2) + p('M19.2 19.2l2 2'),
  share: p('M16 20.5l4.5-4.5M17 16h3.5v3.5'),
  shield: p('M18 14.5l3 1.2v2.3c0 1.8-1.2 2.9-3 3.5-1.8-.6-3-1.7-3-3.5v-2.3l3-1.2Z'),
  spark: p('M18 14.5c.4 2.1 1.4 3.1 3.5 3.5-2.1.4-3.1 1.4-3.5 3.5-.4-2.1-1.4-3.1-3.5-3.5 2.1-.4 3.1-1.4 3.5-3.5Z'),
  star: p('M18 14.6l.9 2 2.2.3-1.6 1.5.4 2.2-1.9-1-1.9 1 .4-2.2-1.6-1.5 2.2-.3.9-2Z'),
  up: p('M18 21v-6M15.5 17.5L18 15l2.5 2.5'),
  x: p('M15.8 15.8l4.4 4.4M20.2 15.8l-4.4 4.4'),
};

const badgeMotion = (k: BadgeKey): string => {
  if (k === 'cog') return 'spin';
  if (k === 'up' || k === 'share') return 'rise';
  if (k === 'bolt' || k === 'spark' || k === 'star' || k === 'heart' || k === 'ai') return 'pulse';
  return 'trace';
};

const cameraOpen =
  p('M12 19H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.2l1.3-2h7l1.3 2H19a2 2 0 0 1 2 2v4') + c(11.5, 12.5, 2.8);
const cameraOpenMin = p('M12 19H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4') + c(11.5, 12.5, 2.2);
const cameraMod = (mod: BadgeKey) => i(`camera-${mod}`, cameraOpen, badge[mod], badgeMotion(mod), cameraOpenMin + badge[mod]);

const musicOpen = p('M8.5 17.5V5.5l9.5-2v7.5M8.5 9l9.5-2') + c(6, 17.5, 2.5);
const musicOpenMin = p('M8.5 17.5V5.5l9.5-2v7.5') + c(6, 17.5, 2.5);
const musicMod = (mod: BadgeKey) => i(`music-${mod}`, musicOpen, badge[mod], badgeMotion(mod), musicOpenMin + badge[mod]);

const photoOpen =
  p('M12 20H5.5A2.5 2.5 0 0 1 3 17.5v-11A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5V12M3.5 16.5l4.2-4.2a1.5 1.5 0 0 1 2.1 0l3.2 3.2') +
  c(15.5, 8.5, 1.4);
const photoOpenMin = p('M12 20H5.5A2.5 2.5 0 0 1 3 17.5v-11A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5V12M4 16.5l4.5-4.5 3.5 3.5');
const photoMod = (mod: BadgeKey) => i(`photo-${mod}`, photoOpen, badge[mod], badgeMotion(mod), photoOpenMin + badge[mod]);

const rewindArc = 'M7 7H4V4M4 7a8 8 0 1 1-1 7';
const rewindArcMin = 'M6.5 7H4V4.5M4 7a7.8 7.8 0 1 1-1 6.5';

export const mediaExtraIcons = [
  i(
    'aspect-ratio',
    r(3, 5, 18, 14, 2),
    'M7 12V9h3M17 12v3h-3',
    'pulse',
    r(3, 5, 18, 14, 2) + p('M7 9h3M14 15h3'),
  ),
  cameraMod('ai'),
  cameraMod('bitcoin'),
  cameraMod('bolt'),
  cameraMod('cancel'),
  cameraMod('check'),
  cameraMod('code'),
  cameraMod('cog'),
  cameraMod('dollar'),
  cameraMod('down'),
  cameraMod('exclamation'),
  cameraMod('heart'),
  cameraMod('minus'),
  cameraMod('moon'),
  cameraMod('pause'),
  cameraMod('pin'),
  cameraMod('plus'),
  cameraMod('question'),
  cameraMod('search'),
  cameraMod('share'),
  cameraMod('spark'),
  cameraMod('star'),
  cameraMod('up'),
  cameraMod('x'),
  i(
    'capture',
    'M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2',
    c(12, 12, 3),
    'pulse',
    p('M4 8V5h3M4 16v3h3M17 5h3v3M17 19h3v-3') + c(12, 12, 2.5),
  ),
  i(
    'cast',
    'M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6',
    'M3 19h.01M3 15a4 4 0 0 1 4 4M3 11a8 8 0 0 1 8 8',
    'pulse',
    'M3 9V6h18v13h-8M3 19h.01M3 14a5 5 0 0 1 5 5',
  ),
  i(
    'headset',
    'M4 14v-2a8 8 0 1 1 16 0v2M4 13a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2ZM20 13a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Z',
    'M18 17v1a3 3 0 0 1-3 3h-3',
    'sway',
    'M4 15v-3a8 8 0 1 1 16 0v3M4 12h3v5H4ZM17 12h3v5h-3ZM18 17v3h-5',
  ),
  i(
    'keyframe',
    'M12 4.5L19.5 12 12 19.5 4.5 12Z',
    c(12, 12, 1.5),
    'pulse',
    'M12 5L19 12 12 19 5 12Z',
  ),
  i(
    'keyframe-align-center',
    'M12 7.5L16.5 12 12 16.5 7.5 12Z',
    'M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21',
    'pulse',
    'M12 8L16 12 12 16 8 12ZM12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2',
  ),
  i(
    'keyframe-align-horizontal',
    'M12 7.5L16.5 12 12 16.5 7.5 12Z',
    'M3 12h3M18 12h3',
    'pulse',
    'M12 8L16 12 12 16 8 12ZM3.5 12h2.5M18 12h2.5',
  ),
  i(
    'keyframe-align-vertical',
    'M12 7.5L16.5 12 12 16.5 7.5 12Z',
    'M12 3v3M12 18v3',
    'pulse',
    'M12 8L16 12 12 16 8 12ZM12 3.5v2.5M12 18v2.5',
  ),
  i(
    'keyframes',
    'M9 5.5L15.5 12 9 18.5 2.5 12Z',
    'M14.5 6.5L20 12l-5.5 5.5M18 8.5L21.5 12 18 15.5',
    'trace',
    'M9 6L15 12 9 18 3 12ZM15 7l5 5-5 5',
  ),
  i(
    'microphone-2',
    c(14.5, 8.5, 4) + p('M11.6 11.4L5.5 18.5a1.5 1.5 0 0 0 2.1 2.1l7.1-6.1'),
    'M12 6l5 5',
    'sway',
    c(14.5, 8.5, 3.8) + p('M11.8 11.2L6 18l1.8 1.8 6.8-5.8'),
  ),
  i(
    'minimize',
    'M4 9h5V4M20 9h-5V4',
    'M4 15h5v5M20 15h-5v5',
    'pulse',
    'M5 9h4V5M19 9h-4V5M5 15h4v4M19 15h-4v4',
  ),
  i(
    'movie',
    r(4, 4, 16, 16, 2),
    'M8 4v16M16 4v16M4 8h4M4 12h16M4 16h4M16 8h4M16 16h4',
    'trace',
    r(4, 4, 16, 16, 2) + p('M8 4v16M16 4v16M4 12h16'),
  ),
  i(
    'music',
    p('M9 17V5l10-2v12') + c(6.5, 17, 2.5) + c(16.5, 15, 2.5),
    'M9 9l10-2',
    'sway',
    p('M9 17V5l10-2v12') + c(6.5, 17, 2.5) + c(16.5, 15, 2.5),
  ),
  musicMod('bolt'),
  musicMod('cancel'),
  musicMod('check'),
  musicMod('code'),
  musicMod('cog'),
  musicMod('dollar'),
  musicMod('down'),
  musicMod('exclamation'),
  musicMod('heart'),
  musicMod('minus'),
  musicMod('pause'),
  musicMod('pin'),
  musicMod('plus'),
  musicMod('question'),
  musicMod('search'),
  musicMod('share'),
  musicMod('star'),
  musicMod('up'),
  musicMod('x'),
  i(
    'photo',
    r(3, 4, 18, 16, 2.5),
    p('M4 16.5l4.5-4.5a1.5 1.5 0 0 1 2.1 0L14 15.5l2-2a1.5 1.5 0 0 1 2.1 0L20 15.5') + c(15.5, 8.5, 1.5),
    'trace',
    r(3, 4, 18, 16, 2.5) + p('M4.5 16.5l4.5-4.5 4 4 2-2 4 3'),
  ),
  photoMod('ai'),
  photoMod('bolt'),
  photoMod('cancel'),
  photoMod('check'),
  photoMod('circle-minus'),
  photoMod('circle-plus'),
  photoMod('code'),
  photoMod('cog'),
  photoMod('dollar'),
  photoMod('down'),
  photoMod('edit'),
  photoMod('exclamation'),
  photoMod('heart'),
  photoMod('minus'),
  photoMod('pause'),
  photoMod('pin'),
  photoMod('plus'),
  photoMod('question'),
  photoMod('search'),
  photoMod('share'),
  photoMod('shield'),
  photoMod('spark'),
  photoMod('star'),
  photoMod('up'),
  photoMod('x'),
  i(
    'picture-in-picture-on',
    r(3, 5, 18, 14, 2),
    r(12, 12, 7, 5, 1) + p('M7 9l3.5 3.5M7 12V9h3'),
    'pulse',
    r(3, 5, 18, 14, 2) + r(12, 12, 7, 5, 1),
  ),
  i(
    'picture-in-picture-top',
    r(3, 5, 18, 14, 2),
    r(12, 7, 7, 5, 1),
    'pulse',
    r(3, 5, 18, 14, 2) + r(13, 7.5, 6, 4.5, 0.8),
  ),
  i(
    'player-play',
    'M7 5.5v13l11-6.5Z',
    null,
    'pulse',
    'M7.5 6.5v11l9.5-5.5Z',
  ),
  i(
    'player-skip-back',
    'M18 6v12l-9-6Z',
    'M6 5v14',
    'pulse',
    'M17.5 6.5v11l-8-5.5ZM6.5 6v12',
  ),
  i(
    'player-skip-forward',
    'M6 6v12l9-6Z',
    'M18 5v14',
    'pulse',
    'M6.5 6.5v11l8-5.5ZM17.5 6v12',
  ),
  i(
    'player-track-next',
    'M4 6v12l8-6Z',
    'M12 6v12l8-6Z',
    'pulse',
    'M4.5 7v10l7-5ZM12 7v10l7-5Z',
  ),
  i(
    'player-track-prev',
    'M20 6v12l-8-6Z',
    'M12 6v12l-8-6Z',
    'pulse',
    'M19.5 7v10l-7-5ZM12 7v10l-7-5Z',
  ),
  i(
    'playlist',
    'M4 7h12M4 12h8M4 17h6',
    p('M17 17V9l4-1') + c(15, 17, 2),
    'sway',
    p('M4 7h11M4 12h8M4 17h5M17 17V9.5l3.5-1') + c(15, 17, 1.8),
  ),
  i(
    'playlist-x',
    'M4 7h15M4 12h10M4 17h7',
    'M15 15l5 5M20 15l-5 5',
    'trace',
    'M4 7h14M4 12h9M15 15l5 5M20 15l-5 5',
  ),
  i(
    'repeat-once',
    'M4 11V9a3 3 0 0 1 3-3h12l-2.5-2.5M19 6l-2.5 2.5M20 13v2a3 3 0 0 1-3 3H5l2.5 2.5M5 18l2.5-2.5',
    'M11 10.5l1.5-1.2v5.4',
    'spin',
    'M4 11V9a3 3 0 0 1 3-3h12M20 13v2a3 3 0 0 1-3 3H5M12 9.5v5',
  ),
  i(
    'rewind-backward-10',
    rewindArc,
    'M9 14.8V9.5l-1.2 1M13 9.5h1.2a1.3 1.3 0 0 1 1.3 1.3v2.7a1.3 1.3 0 0 1-1.3 1.3H13a1.3 1.3 0 0 1-1.3-1.3v-2.7A1.3 1.3 0 0 1 13 9.5Z',
    'spin',
    rewindArcMin + 'M9 14.5v-5M12.2 9.5h3v5h-3Z',
  ),
  i(
    'rewind-backward-15',
    rewindArc,
    'M9 14.8V9.5l-1.2 1M15.2 9.5h-2.8v2.3h1.6a1.5 1.5 0 0 1 0 3h-1.8',
    'spin',
    rewindArcMin + 'M9 14.5v-5M15 9.5h-2.5v2.2h2.5v2.8h-2.5',
  ),
  i(
    'rewind-backward-20',
    rewindArc,
    'M7.8 10.6a1.3 1.3 0 0 1 2.5.1c0 1.2-2.5 2.3-2.5 4.1h2.7M13.5 9.5h1a1.3 1.3 0 0 1 1.3 1.3v2.7a1.3 1.3 0 0 1-1.3 1.3h-1a1.3 1.3 0 0 1-1.3-1.3v-2.7a1.3 1.3 0 0 1 1.3-1.3Z',
    'spin',
    rewindArcMin + 'M8 10h2.5v2H8v2.5h2.5M12.5 9.5h3v5h-3Z',
  ),
  i(
    'shareplay',
    c(12, 8.5, 2.5) + p('M7.5 19a4.5 4.5 0 0 1 9 0'),
    'M5.5 13a6.5 6.5 0 0 1 13 0M3.5 10.5a9.2 9.2 0 0 1 17 0',
    'pulse',
    c(12, 8.5, 2.5) + p('M7.5 19a4.5 4.5 0 0 1 9 0M4.5 11.5a8 8 0 0 1 15 0'),
  ),
  i(
    'speakerphone',
    'M4 11v3a1 1 0 0 0 1 1h3l8 4V6l-8 4H5a1 1 0 0 0-1 1Z',
    'M8 15l1.5 5H12l-1-5M19 9.5a3.5 3.5 0 0 1 0 6',
    'pulse',
    'M4 11v4h4l8 4V6l-8 4H4ZM8 15l1.5 5h2l-1-5',
  ),
  i(
    'user-screen',
    r(3, 4, 18, 12, 2) + p('M8 20h8M12 16v4'),
    c(12, 8.5, 1.8) + p('M9 14a3 3 0 0 1 6 0'),
    'pulse',
    r(3, 4, 18, 12, 2) + p('M9 20h6M9.5 14a2.5 2.5 0 0 1 5 0') + c(12, 8.5, 1.6),
  ),
  i(
    'video-minus',
    'M4 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7ZM17 10l4-2.5v9L17 14',
    'M8 12h5',
    'trace',
    r(4, 5, 13, 14, 1.5) + p('M17 10.5l4-2.5v8l-4-2.5M8.5 12h4'),
  ),
  i(
    'video-plus',
    'M4 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7ZM17 10l4-2.5v9L17 14',
    'M10.5 9.5v5M8 12h5',
    'trace',
    r(4, 5, 13, 14, 1.5) + p('M17 10.5l4-2.5v8l-4-2.5M10.5 10v4M8.5 12h4'),
  ),
  i(
    'volume-2',
    'M4 9.5h3.5L12 5.5v13l-4.5-4H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z',
    'M15.5 9.2a4 4 0 0 1 0 5.6',
    'pulse',
    'M3.5 9.5h4L12 6v12l-4.5-3.5h-4ZM15.5 9.8a3.2 3.2 0 0 1 0 4.4',
  ),
  i(
    'volume-3',
    'M4 9.5h3.5L12 5.5v13l-4.5-4H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z',
    'M16 9.5l5 5M21 9.5l-5 5',
    'trace',
    'M3.5 9.5h4L12 6v12l-4.5-3.5h-4ZM16.5 10l4 4M20.5 10l-4 4',
  ),
];
