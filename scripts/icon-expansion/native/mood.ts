import { icon as i, c, p, r } from '../geometry.ts';

const FACE = c(12, 12, 9);
const FACE_MIN = c(12, 12, 8.5);
const FACE_CUT = 'M20.8 11.1A9 9 0 1 0 11.1 20.8';
const FACE_CUT_MIN = 'M20.3 11.2A8.5 8.5 0 1 0 11.2 20.3';

const EYES = p('M9 10h.01M15 10h.01');
const SMILE = 'M9 15a3.5 3.5 0 0 0 6 0';

const mood = (name: string, detail: string, motion: string, minDetail: string, outline = FACE, minOutline = FACE_MIN) =>
  i(name, outline, detail, motion, (minOutline.startsWith('<') ? minOutline : p(minOutline)) + (minDetail.startsWith('<') ? minDetail : p(minDetail)));

const moodBadge = (name: string, badge: string, motion: string, minBadge = badge) =>
  i(
    name,
    FACE_CUT,
    EYES + p(SMILE) + (badge.startsWith('<') ? badge : p(badge)),
    motion,
    p(FACE_CUT_MIN) + p('M9.5 14.8a3 3 0 0 0 5 0') + (minBadge.startsWith('<') ? minBadge : p(minBadge)),
  );

export const moodIcons = [
  mood(
    'mood-angry',
    'M8.5 9l2.5 1.2M15.5 9l-2.5 1.2M9 11.5h.01M15 11.5h.01M9.2 16a3.4 3.4 0 0 1 5.6 0',
    'pulse',
    'M8.5 9.5l2.5 1M15.5 9.5l-2.5 1M9.5 16a3 3 0 0 1 5 0',
  ),
  mood(
    'mood-annoyed',
    'M8.5 10h2.2M13.3 10h2.2M9.5 15.8c1.5-.8 3.5-.8 5 0',
    'sway',
    'M8.8 10h2M13.2 10h2M10 15.5h4',
  ),
  mood(
    'mood-annoyed-2',
    'M8.5 9.5l2.2 1.2M15.5 9.5l-2.2 1.2M9.2 15.5h5.6',
    'sway',
    'M8.8 9.8l2 1M15.2 9.8l-2 1M9.5 15.5h5',
  ),
  moodBadge(
    'mood-bitcoin',
    'M16.5 15h3a1.2 1.2 0 0 1 0 2.4h-3M16.5 17.4h3.3a1.3 1.3 0 0 1 0 2.6h-3.3M16.5 14v7M18.2 14v1M18.2 20v1',
    'pulse',
    'M16.5 15h2.8a1.2 1.2 0 0 1 0 2.4h-2.8M16.5 17.4h3a1.2 1.2 0 0 1 0 2.4h-3M16.5 14.5v5.8',
  ),
  mood(
    'mood-boy',
    'M9 11h.01M15 11h.01M9.5 15.2a3 3 0 0 0 5 0M6.5 7.5c2 1.5 5 1.8 8 .5 1-.4 2-1.2 3-1',
    'sway',
    'M9.5 15a3 3 0 0 0 5 0M7 7.5c2.5 1.5 6.5 1.5 10-.2',
  ),
  moodBadge('mood-check', 'M15 18.5l2 2 4-4', 'trace', 'M15.5 18.5l1.8 1.8 3.2-3.3'),
  moodBadge('mood-cog', c(18, 18, 1.8) + p('M18 14.8v1.1M18 20.1v1.1M14.8 18h1.1M20.1 18h1.1M15.7 15.7l.8.8M19.5 19.5l.8.8M20.3 15.7l-.8.8M16.5 19.5l-.8.8'), 'spin', c(18, 18, 1.8) + p('M18 15v1M18 20v1M15 18h1M20 18h1')),
  mood(
    'mood-confuzed',
    'M9 10h.01M15 10h.01M9.5 16l5-1.5',
    'sway',
    'M9.5 15.8l5-1.2',
  ),
  mood(
    'mood-crazy-happy',
    'M7.8 9.2l2.4 2.4M10.2 9.2l-2.4 2.4M13.8 9.2l2.4 2.4M16.2 9.2l-2.4 2.4M8.5 14.5a3.8 3.8 0 0 0 7 0Z',
    'pulse',
    'M8.2 9.5l2 2M10.2 9.5l-2 2M13.8 9.5l2 2M15.8 9.5l-2 2M9 15a3 3 0 0 0 6 0',
  ),
  mood(
    'mood-cry',
    'M9 10h.01M15 10h.01M9.5 16a3 3 0 0 1 5 0M16 12.2c1.2 1.8 1.8 3 1.8 3.8a1.8 1.8 0 0 1-3.6 0c0-.8.6-2 1.8-3.8Z',
    'rise',
    'M9.5 16a3 3 0 0 1 5 0M16 12.8l1.2 2.7a1.2 1.2 0 0 1-2.4 0Z',
  ),
  moodBadge(
    'mood-dollar',
    'M20.2 15.5a1.6 1.6 0 0 0-1.5-1h-1.2a1.4 1.4 0 0 0 0 2.8h1.4a1.4 1.4 0 0 1 0 2.8h-1.6a1.6 1.6 0 0 1-1.5-1M18 13.5v1M18 20.1v1',
    'pulse',
    'M20 15.5h-2.5a1.2 1.2 0 0 0 0 2.4h1.5a1.2 1.2 0 0 1 0 2.4h-2.5M18 14v7',
  ),
  moodBadge('mood-edit', 'M15 20.5l4.8-4.8 1.7 1.7-4.8 4.8H15Z', 'trace', 'M15.5 20.5l4-4 1.5 1.5-4 4h-1.5Z'),
  mood('mood-empty', 'M9 10h.01M15 10h.01M9 15h6', 'pulse', 'M9.5 15h5'),
  mood('mood-happy', 'M9 9.5h.01M15 9.5h.01M8.5 13.5h7a3.5 3.5 0 0 1-7 0Z', 'pulse', 'M9 14h6a3 3 0 0 1-6 0Z'),
  moodBadge('mood-heart', 'M18 21l-2.6-2.5a1.8 1.8 0 0 1 2.6-2.5 1.8 1.8 0 0 1 2.6 2.5Z', 'pulse', 'M18 20.6l-2.2-2.1a1.5 1.5 0 0 1 2.2-2.1 1.5 1.5 0 0 1 2.2 2.1Z'),
  mood(
    'mood-kid',
    'M9 11h.01M15 11h.01M9.5 15a3 3 0 0 0 5 0M12 3a2.5 2.5 0 0 0-1.5 4.5 2.5 2.5 0 0 0 3.5-1',
    'sway',
    'M9.5 15a3 3 0 0 0 5 0M11.5 3.5c-1 1.2-.5 3 1 3',
  ),
  mood('mood-look-down', 'M9 13h.01M15 13h.01M9.5 17a3 3 0 0 0 5 0', 'sway', 'M9.5 13h.01M14.5 13h.01M10 17h4'),
  mood('mood-look-left', 'M7 10h.01M12 10h.01M7 15a3.5 3.5 0 0 0 5 0', 'sway', 'M7.5 10h.01M12 10h.01M7.5 15h4'),
  mood('mood-look-right', 'M12 10h.01M17 10h.01M12 15a3.5 3.5 0 0 0 5 0', 'sway', 'M12 10h.01M16.5 10h.01M12.5 15h4'),
  mood('mood-look-up', 'M9 8h.01M15 8h.01M9.5 12a3 3 0 0 0 5 0', 'sway', 'M9.5 8h.01M14.5 8h.01M10 12h4'),
  moodBadge('mood-minus', 'M15.5 18.5h5', 'trace', 'M16 18.5h4'),
  mood(
    'mood-nerd',
    c(8.5, 10.5, 2) + c(15.5, 10.5, 2) + p('M10.5 10.5h3M9.5 15.5a3 3 0 0 0 5 0M3.2 10h3.3M17.5 10h3.3'),
    'pulse',
    c(8.8, 10.5, 1.8) + c(15.2, 10.5, 1.8) + p('M10.6 10.5h2.8M10 15.5h4'),
  ),
  mood(
    'mood-nervous',
    'M9 10h.01M15 10h.01M8 15.5l1.6-1.2 1.6 1.2 1.6-1.2 1.6 1.2 1.6-1.2',
    'sway',
    'M8.5 15.5l1.7-1 1.8 1 1.8-1 1.7 1',
  ),
  mood('mood-neutral', 'M9 10h.01M15 10h.01M9.5 15h5', 'pulse', 'M9 10.2h.01M15 10.2h.01M10 15h4'),
  moodBadge('mood-pin', p('M18 21.2l-2.3-2.3a3.2 3.2 0 1 1 4.6 0Z') + c(18, 16.6, 0.8), 'rise', 'M18 21l-2-2a2.8 2.8 0 1 1 4 0Z'),
  moodBadge('mood-plus', 'M15.5 18.5h5M18 16v5', 'pulse', 'M16 18.5h4M18 16.5v4'),
  mood(
    'mood-puzzled',
    'M8.5 9.5a1.2 1.2 0 0 1 2 0M13.5 10.5h2M9 11.5h.01M15 11.5h.01M9.5 16c1.2-.8 2.5.8 4.8-.2',
    'sway',
    'M8.5 9.8h2M13.5 10.8h2M9.5 15.8c1.5-.6 3 .6 5-.2',
  ),
  mood('mood-sad', 'M9 10h.01M15 10h.01M9 16a3.5 3.5 0 0 1 6 0', 'sway', 'M9.5 16a3 3 0 0 1 5 0'),
  mood('mood-sad-2', 'M8.5 9.5l2 1.5-2 1.5M15.5 9.5l-2 1.5 2 1.5M9 16.2a3.5 3.5 0 0 1 6 0', 'sway', 'M8.5 10l2 1-2 1M15.5 10l-2 1 2 1M9.5 16a3 3 0 0 1 5 0'),
  mood(
    'mood-sad-dizzy',
    'M8 9l2.4 2.4M10.4 9L8 11.4M13.6 9l2.4 2.4M16 9l-2.4 2.4M9 16a3.5 3.5 0 0 1 6 0',
    'sway',
    'M8.3 9.3l2 2M10.3 9.3l-2 2M13.7 9.3l2 2M15.7 9.3l-2 2M9.5 16a3 3 0 0 1 5 0',
  ),
  mood(
    'mood-sad-squint',
    'M8 9.2l2.5 1.3-2.5 1.3M16 9.2l-2.5 1.3 2.5 1.3M9.5 16.5a3 3 0 0 1 5 0',
    'pulse',
    'M8.5 9.5l2 1-2 1M15.5 9.5l-2 1 2 1M10 16.2a2.5 2.5 0 0 1 4 0',
  ),
  moodBadge('mood-search', c(17.5, 17.5, 2.3) + p('M19.2 19.2L21 21'), 'pulse', c(17.5, 17.5, 2) + p('M19 19l1.8 1.8')),
  moodBadge('mood-share', 'M16 20.5l4.5-4.5M17 16h3.5v3.5', 'trace', 'M16.5 20l4-4M17.5 16h3v3'),
  mood(
    'mood-sick',
    'M9 10h.01M15 10h.01M8.8 15.2c1.2-.8 2.4.8 3.2 0 .8-.8 2 .8 3.2 0M8.5 14v2.4M15.5 14v2.4',
    'sway',
    'M9 15.2c1.5-.8 3 .8 6 0',
  ),
  mood(
    'mood-silence',
    'M9 10h.01M15 10h.01M9 15h6M10.5 13.8v2.4M13.5 13.8v2.4',
    'pulse',
    'M9.5 15h5M11 14v2M13 14v2',
  ),
  mood(
    'mood-sing',
    p('M9 9.5h.01M15 9.5h.01') + c(15, 15.2, 1.8),
    'pulse',
    c(14.8, 15, 1.5),
  ),
  mood('mood-smile', 'M9 10h.01M15 10h.01M9 14.8a3.5 3.5 0 0 0 6 0', 'pulse', 'M9.5 14.8a3 3 0 0 0 5 0'),
  mood(
    'mood-smile-beam',
    'M8 10.5a1.5 1.5 0 0 1 3 0M13 10.5a1.5 1.5 0 0 1 3 0M9 14.8a3.5 3.5 0 0 0 6 0',
    'pulse',
    'M8.2 10.5a1.3 1.3 0 0 1 2.6 0M13.2 10.5a1.3 1.3 0 0 1 2.6 0M9.5 15a3 3 0 0 0 5 0',
  ),
  mood(
    'mood-smile-dizzy',
    'M8 9l2.4 2.4M10.4 9L8 11.4M13.6 9l2.4 2.4M16 9l-2.4 2.4M9 14.8a3.5 3.5 0 0 0 6 0',
    'spin',
    'M8.3 9.3l2 2M10.3 9.3l-2 2M13.7 9.3l2 2M15.7 9.3l-2 2M9.5 15a3 3 0 0 0 5 0',
  ),
  moodBadge('mood-spark', 'M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z', 'pulse', 'M18 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z'),
  mood('mood-surprised', p('M9 9.5h.01M15 9.5h.01') + c(12, 15.2, 2), 'pulse', c(12, 15, 1.7)),
  mood(
    'mood-tongue',
    'M9 10h.01M15 10h.01M9 14.5a3.5 3.5 0 0 0 6 0M10.5 15.8v1.7a1.5 1.5 0 0 0 3 0v-1.7',
    'sway',
    'M9.5 14.5a3 3 0 0 0 5 0M10.8 15.5v1.5a1.2 1.2 0 0 0 2.4 0v-1.5',
  ),
  mood(
    'mood-tongue-wink',
    'M9 10h.01M14 10h2M9 14.5a3.5 3.5 0 0 0 6 0M10.5 15.8v1.7a1.5 1.5 0 0 0 3 0v-1.7',
    'sway',
    'M14 10h2M9.5 14.5a3 3 0 0 0 5 0M11 15.5v1.5a1 1 0 0 0 2 0v-1.5',
  ),
  mood(
    'mood-tongue-wink-2',
    'M9 10h.01M13.5 9.2l2 1-2 1M9 14.5a3.5 3.5 0 0 0 6 0M10.5 15.8v1.7a1.5 1.5 0 0 0 3 0v-1.7',
    'sway',
    'M13.8 9.5l1.8.8-1.8.8M9.5 14.5a3 3 0 0 0 5 0M11 15.5v1.5a1 1 0 0 0 2 0v-1.5',
  ),
  mood(
    'mood-unamused',
    'M8 10.5a1.5 1.5 0 0 0 3 0M13 10.5a1.5 1.5 0 0 0 3 0M9.5 15.8c1.5-.8 3.5-.8 5 0',
    'sway',
    'M8.3 10.5a1.3 1.3 0 0 0 2.4 0M13.3 10.5a1.3 1.3 0 0 0 2.4 0M10 15.8h4',
  ),
  moodBadge('mood-up', 'M18 21v-5M15.8 18.2L18 16l2.2 2.2', 'rise', 'M18 20.5v-4.5M16 18l2-2 2 2'),
  mood('mood-wink', 'M9 10h.01M14 10h2M9 14.8a3.5 3.5 0 0 0 6 0', 'pulse', 'M14 10h2M9.5 14.8a3 3 0 0 0 5 0'),
  mood('mood-wink-2', 'M9 10h.01M13.8 9.2l2 1-2 1M9 14.8a3.5 3.5 0 0 0 6 0', 'pulse', 'M14 9.5l1.8.8-1.8.8M9.5 14.8a3 3 0 0 0 5 0'),
  mood(
    'mood-wrrr',
    'M8.5 9.2l2.2 1.2-2.2 1.2M15.5 9.2l-2.2 1.2 2.2 1.2M8.2 15.8l1.5-1.2 1.5 1.2 1.6-1.2 1.5 1.2 1.5-1.2',
    'sway',
    'M8.5 9.5l2 1-2 1M15.5 9.5l-2 1 2 1M8.5 15.8l1.7-1 1.8 1 1.8-1 1.7 1',
  ),
  moodBadge('mood-x', 'M16 16l4 4M20 16l-4 4', 'pulse', 'M16.3 16.3l3.4 3.4M19.7 16.3l-3.4 3.4'),
  mood(
    'mood-xd',
    'M8 9l2.5 1.4-2.5 1.4M16 9l-2.5 1.4 2.5 1.4M8.5 14h7a3.5 3.5 0 0 1-7 0Z',
    'pulse',
    'M8.3 9.3l2 1.1-2 1.1M15.7 9.3l-2 1.1 2 1.1M9 14.2h6a3 3 0 0 1-6 0Z',
  ),
];
