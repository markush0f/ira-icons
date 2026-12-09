import { icon as i, c, r, p } from '../geometry.ts';

const toSvg = (v: string) => (v.startsWith('<') ? v : p(v));

const fileOutline = 'M14 3v4a1 1 0 0 0 1 1h4M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z';
const fileOutlineMin = 'M17 20.5H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5V19a1.5 1.5 0 0 1-1.5 1.5Z';

const fileNotched = 'M14 3v4a1 1 0 0 0 1 1h4M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4';
const fileNotchedMin = 'M12 20.5H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5V12';

const folderNotched = 'M12 19H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v3';
const folderNotchedMin = 'M12 18.5H5.5A1.5 1.5 0 0 1 4 17V6.5A1.5 1.5 0 0 1 5.5 5H9l2.5 2.5h7A1.5 1.5 0 0 1 20 9v3';

const clipOutline = 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 3h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z';
const clipOutlineMin = 'M9 5.5H7A1.5 1.5 0 0 0 5.5 7v12A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 17 5.5h-2M9 3.5h6v3H9Z';

const reportOutline = 'M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M8 3h8v4H8Z';
const reportOutlineMin = 'M8 5.5H6A1.5 1.5 0 0 0 4.5 7v12A1.5 1.5 0 0 0 6 20.5h12a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 18 5.5h-2M8.5 3.5h7v3.5h-7Z';

const bookmarkNotched = 'M12.5 17.5L12 17l-6 4V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5.5';
const bookmarkNotchedMin = 'M12 17l-5.5 3.5V6A1.5 1.5 0 0 1 8 4.5h8A1.5 1.5 0 0 1 17.5 6v5.5';

const fileIcon = (name: string, detail: string, motion: string, minDetail = detail) =>
  i(name, fileOutline, detail, motion, p(fileOutlineMin) + toSvg(minDetail));

const fileBadge = (name: string, badge: string, motion: string, minBadge = badge) =>
  i(name, fileNotched, badge, motion, p(fileNotchedMin) + toSvg(minBadge));

const folderBadge = (name: string, badge: string, motion: string, minBadge = badge) =>
  i(name, folderNotched, badge, motion, p(folderNotchedMin) + toSvg(minBadge));

const clipIcon = (name: string, detail: string, motion: string, minDetail = detail) =>
  i(name, clipOutline, detail, motion, p(clipOutlineMin) + toSvg(minDetail));

const reportIcon = (name: string, detail: string, motion: string, minDetail = detail) =>
  i(name, reportOutline, detail, motion, p(reportOutlineMin) + toSvg(minDetail));

const bookmarkBadge = (name: string, badge: string, motion: string, minBadge = badge) =>
  i(name, bookmarkNotched, badge, motion, p(bookmarkNotchedMin) + toSvg(minBadge));

const bookOpen = 'M12 6c-2.5-1.5-6-1.5-9 0v12c3-1.5 6.5-1.5 9 0m0-12c2.5-1.5 6-1.5 9 0v12c-3-1.5-6.5-1.5-9 0V6Z';
const bookOpenMin = 'M12 6.5c-2.3-1.2-5.5-1.2-8.5 0v11c3-1.2 6.2-1.2 8.5 0m0-11c2.3-1.2 5.5-1.2 8.5 0v11c-3-1.2-6.2-1.2-8.5 0V6.5Z';

export const documentIcons = [
  // Article, Books, Bookmarks
  i(
    'article',
    r(3, 4, 18, 16, 2),
    r(6, 7, 5, 5, 1) + p('M14 8h4M14 11h4M6 15h12M6 17.5h8'),
    'trace',
    r(3.5, 4.5, 17, 15, 2) + r(6, 7.5, 4.5, 4.5, 1) + p('M13.5 9h4.5M6 15.5h12'),
  ),
  i(
    'book',
    bookOpen,
    'M6 9.5c1.5-0.5 3-0.5 4 0M14 9.5c1-0.5 2.5-0.5 4 0',
    'sway',
    bookOpenMin,
  ),
  i(
    'book-download',
    'M12 18c-2.5-1.5-6-1.5-9 0V6c3-1.5 6.5-1.5 9 0 2.5-1.5 6-1.5 9 0v6M12 6v12',
    'M18 14v7M15.5 18.5L18 21l2.5-2.5',
    'rise',
    'M12 17.5c-2.3-1.2-5.5-1.2-8.5 0v-11c3-1.2 6.2-1.2 8.5 0 2.3-1.2 5.5-1.2 8.5 0v5.5M18 14.5v6',
  ),
  i(
    'book-upload',
    'M12 18c-2.5-1.5-6-1.5-9 0V6c3-1.5 6.5-1.5 9 0 2.5-1.5 6-1.5 9 0v6M12 6v12',
    'M18 21v-7M15.5 16.5L18 14l2.5 2.5',
    'rise',
    'M12 17.5c-2.3-1.2-5.5-1.2-8.5 0v-11c3-1.2 6.2-1.2 8.5 0 2.3-1.2 5.5-1.2 8.5 0v5.5M18 20.5v-6',
  ),
  bookmarkBadge('bookmark-ai', 'M14 20l2-5.5L18 20M14.7 18.2h2.6M20.5 14.5V20', 'pulse', 'M14.5 19.5l1.8-5 1.7 5M20.5 14.5v5'),
  bookmarkBadge('bookmark-edit', 'M14.5 20.5l5-5a1.5 1.5 0 0 0-2.1-2.1l-5 5V21h2.1Z', 'sway', 'M15 20l4.5-4.5-2-2L13 18v2Z'),
  bookmarkBadge('bookmark-question', p('M16 16a2 2 0 1 1 2 2v0.5') + c(18, 21, 0.7), 'pulse', 'M16.2 16a1.8 1.8 0 1 1 1.8 1.8v1'),
  i(
    'bookmarks',
    'M15 19l-5-3.5L5 19V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2Z',
    'M9 5V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12l-4-2.8',
    'rise',
    'M14.5 18.5L10 15.5l-4.5 3V7A1.5 1.5 0 0 1 7 5.5h6A1.5 1.5 0 0 1 14.5 7ZM10 5.5V4a1.5 1.5 0 0 1 1.5-1.5h5.5A1.5 1.5 0 0 1 18.5 4v11',
  ),
  i(
    'books',
    r(4, 4, 4, 16, 1) + r(8, 6, 4, 14, 1),
    'M13.5 5l3.8-1 3.7 14.8-3.8 1ZM4 8h4M8 10h4',
    'sway',
    r(4.5, 4.5, 3.8, 15, 1) + r(8.3, 6.5, 3.8, 13, 1) + p('M14 5.5l3.5-0.9 3.2 13.8-3.5 0.9Z'),
  ),

  // Certificate, Chalkboard, Clipboards, Contract
  i(
    'certificate',
    'M11 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M7 9h8M7 13h4',
    c(17, 16, 3) + p('M15 18.5V22l2-1.2 2 1.2v-3.5'),
    'pulse',
    p('M11 18.5H5.5A1.5 1.5 0 0 1 4 17V7A1.5 1.5 0 0 1 5.5 5.5h13A1.5 1.5 0 0 1 20 7v5M7 9.5h7') + c(17, 16, 2.6),
  ),
  i(
    'chalkboard',
    'M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11M2.5 17h19',
    r(13, 14, 4.5, 3, 0.6) + p('M7 8.5h6M7 11.5h4'),
    'trace',
    'M4.5 17V6.5A1.5 1.5 0 0 1 6 5h12a1.5 1.5 0 0 1 1.5 1.5V17M3 17h18',
  ),
  clipIcon('clipboard-copy', 'M9 12h6M13 10l2 2-2 2M9 16h4', 'sway', 'M9.5 13h5M12.5 11l2 2-2 2'),
  clipIcon('clipboard-data', 'M9 17v-3M12 17v-6M15 17v-4.5', 'rise', 'M9.5 17v-2.5M12 17v-5M14.5 17v-3.5'),
  clipIcon('clipboard-heart', 'M12 17.5l-3.2-3a2.1 2.1 0 0 1 3.2-2.6 2.1 2.1 0 0 1 3.2 2.6Z', 'pulse', 'M12 17l-2.8-2.6a1.8 1.8 0 0 1 2.8-2.2 1.8 1.8 0 0 1 2.8 2.2Z'),
  clipIcon('clipboard-search', c(11.5, 13.5, 2.5) + p('M13.3 15.3L15.5 17.5'), 'pulse', c(11.5, 13.5, 2.2) + p('M13.2 15.2L15 17')),
  clipIcon('clipboard-smile', c(10, 12.5, 0.7) + c(14, 12.5, 0.7) + p('M9.5 15.5c0.8 1.2 4.2 1.2 5 0'), 'pulse', 'M10 12.5h0.5M13.5 12.5h0.5M9.8 15.5c0.8 1 3.6 1 4.4 0'),
  clipIcon('clipboard-text', 'M9 11.5h6M9 14.5h6M9 17.5h4', 'trace', 'M9.5 12h5M9.5 15.5h5'),
  clipIcon('clipboard-typography', 'M9 11h6M12 11v6.5M10.5 17.5h3', 'pulse', 'M9.5 11.5h5M12 11.5v5.5'),
  i(
    'contract',
    'M8 21h9a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v12',
    'M9 7h6M9 11h6M9 15c1.2-1 2.2 1 3.5 0s2 1 3 0M4 17h4v4H4Z',
    'trace',
    'M8 20.5h9a1.5 1.5 0 0 0 1.5-1.5V5A1.5 1.5 0 0 0 17 3.5H8A1.5 1.5 0 0 0 6.5 5v12M9.5 8h5M9.5 15c1.5-1 3 1 5 0',
  ),

  // File family (53)
  fileIcon('file-3d', 'M12 10.5l3.5 2v4L12 18.5l-3.5-2v-4ZM12 14.5l3.5-2M12 14.5l-3.5-2M12 14.5v4', 'spin', 'M12 11l3 1.8v3.4L12 18l-3-1.8v-3.4Z'),
  fileIcon('file-ai', 'M8.5 17.5l2-5.5 2 5.5M9.2 15.8h2.6M15 12v5.5', 'pulse', 'M9 17l1.8-5 1.7 5M15 12.5v4.5'),
  fileIcon('file-alert', p('M12 10.5v4') + c(12, 17, 0.8), 'pulse', 'M12 11v3.5M12 17h0.5'),
  fileIcon('file-analytics', 'M9 17.5v-4M12 17.5v-6M15 17.5v-2.5', 'rise', 'M9.5 17v-3M12 17v-5M14.5 17v-2'),
  fileIcon('file-arrow-left', 'M15.5 14h-7M11 11.5L8.5 14l2.5 2.5', 'sway', 'M15 14H9M11 12l-2 2 2 2'),
  fileIcon('file-arrow-right', 'M8.5 14h7M13 11.5L15.5 14 13 16.5', 'sway', 'M9 14h6M13 12l2 2-2 2'),
  fileIcon('file-barcode', 'M8.5 11.5v6M11 11.5v6M13.5 11.5v6M15.5 11.5v6', 'pulse', 'M9 12v5M12 12v5M15 12v5'),
  fileBadge('file-bitcoin', 'M15.5 14h3a1.5 1.5 0 0 1 0 3h-3Zm0 3h3.2a1.5 1.5 0 0 1 0 3h-3.2ZM16.8 13v8M18.3 13v1M18.3 20v1', 'pulse', 'M15.5 14.5h2.8a1.3 1.3 0 0 1 0 2.6h-2.8Zm0 2.6h3a1.3 1.3 0 0 1 0 2.6h-3Z'),
  i(
    'file-broken',
    'M14 3v4a1 1 0 0 0 1 1h4M5 12V5a2 2 0 0 1 2-2h7l5 5v4',
    'M5 12l3.5-1.5 3 2.5 3.5-2 4 1M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3l-4-1-3.5 2-3-2.5L5 16Z',
    'sway',
    'M5.5 11.5V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5v3.5M5.5 15.5V19A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-3.5',
  ),
  fileBadge('file-certificate', c(17, 16, 2.8) + p('M15.5 18.4V22l1.5-1 1.5 1v-3.6'), 'pulse', c(17, 16, 2.5) + p('M16 18.5V21.5M18 18.5V21.5')),
  fileIcon('file-cv', 'M11.2 12.5a2 2 0 0 0-3.2 1.6v1.4a2 2 0 0 0 3.2 1.6M13.5 12l1.5 5.5L16.5 12', 'trace', 'M11 13a1.8 1.8 0 0 0-2.8 1.4v1.2a1.8 1.8 0 0 0 2.8 1.4M13.5 12.5l1.3 4.5 1.4-4.5'),
  fileBadge('file-database', 'M14 14.5c0 1 1.6 1.8 3.5 1.8s3.5-0.8 3.5-1.8-1.6-1.8-3.5-1.8-3.5 0.8-3.5 1.8Zm0 0v5c0 1 1.6 1.8 3.5 1.8s3.5-0.8 3.5-1.8v-5M14 17c0 1 1.6 1.8 3.5 1.8s3.5-0.8 3.5-1.8', 'pulse', 'M14.5 14.5c0 0.9 1.3 1.5 3 1.5s3-0.6 3-1.5-1.3-1.5-3-1.5-3 0.6-3 1.5Zm0 0v4.5c0 0.9 1.3 1.5 3 1.5s3-0.6 3-1.5v-4.5'),
  fileIcon('file-delta', 'M12 10.5l4 7H8Z', 'pulse', 'M12 11.2l3.4 6H8.6Z'),
  fileIcon('file-description', 'M9 11.5h6M9 14.5h6M9 17.5h4', 'trace', 'M9 12h6M9 16h5'),
  fileIcon('file-diff', 'M12 10.5v4M10 12.5h4M10 17h4', 'pulse', 'M12 11v3M10.5 12.5h3M10.5 16.5h3'),
  fileIcon('file-digit', r(8.5, 11.5, 3, 5.5, 1.4) + p('M14 13l1.5-1.5v5.5M14 17h3'), 'trace', r(8.8, 12, 2.6, 4.8, 1.2) + p('M15 12v4.8')),
  fileBadge('file-dislike', 'M14 14h4.5a1.5 1.5 0 0 1 1.4 1.9l-0.7 2.5a1.5 1.5 0 0 1-1.4 1.1H16v2.2a1 1 0 0 1-1.9 0.4L13 19.5V14Z', 'sway', 'M14 14.5h4.2l-0.7 4H16v2.5l-2.5-2.5v-4Z'),
  fileIcon('file-dollar', 'M14 11.8c0-1-0.9-1.8-2-1.8s-2 0.8-2 1.8 0.9 1.7 2 1.9 2 0.9 2 1.9-0.9 1.8-2 1.8-2-0.8-2-1.8M12 9v9.5', 'pulse', 'M13.8 12c0-0.9-0.8-1.5-1.8-1.5s-1.8 0.6-1.8 1.5 3.6 1.8 3.6 3.5-0.8 1.5-1.8 1.5-1.8-0.6-1.8-1.5M12 9.5v8.5'),
  fileIcon('file-dots', c(9, 14.5, 0.9) + c(12, 14.5, 0.9) + c(15, 14.5, 0.9), 'pulse', 'M9 14.5h6'),
  fileIcon('file-download', 'M12 10.5v7M9.5 15L12 17.5 14.5 15', 'rise', 'M12 11v6M10 15l2 2 2-2'),
  fileIcon('file-euro', 'M14.5 11.5a3.2 3.2 0 1 0 0 5.5M8.5 13.3h4.5M8.5 15.2h4', 'pulse', 'M14.2 12a2.8 2.8 0 1 0 0 4.8M9 14.4h4'),
  i(
    'file-export',
    'M14 3v4a1 1 0 0 0 1 1h4M11.5 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4.5',
    'M14 17h7M18.5 14.5L21 17l-2.5 2.5',
    'sway',
    p(fileNotchedMin) + p('M14.5 17h6M18.5 15l2 2-2 2'),
  ),
  fileIcon('file-function', 'M10 17.5c1 0 1.5-0.8 1.7-2l0.6-3.5c0.2-1.2 0.8-2 1.7-2M10 13.5h4', 'trace', 'M10.3 17c0.9 0 1.4-0.7 1.6-1.8l0.5-3.2c0.2-1 0.7-1.6 1.5-1.6M10.5 13.5h3.2'),
  i(
    'file-horizontal',
    'M16 5v4a1 1 0 0 0 1 1h4M3 7a2 2 0 0 1 2-2h11l5 5v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
    'M7 10h6M7 14h10',
    'trace',
    'M3.5 7A1.5 1.5 0 0 1 5 5.5h11l4.5 4.5v7a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17Z',
  ),
  i(
    'file-import',
    'M14 3v4a1 1 0 0 0 1 1h4M5 13V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2',
    'M3 16h8M8.5 13.5L11 16l-2.5 2.5',
    'sway',
    'M5.5 12.5V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5V19a1.5 1.5 0 0 1-1.5 1.5H7M3.5 16h7',
  ),
  fileIcon('file-infinity', 'M9.8 12.8a1.7 1.7 0 1 0 0 3.4c1.3 0 2.7-3.4 4.4-3.4a1.7 1.7 0 1 1 0 3.4c-1.7 0-3.1-3.4-4.4-3.4Z', 'spin', 'M10 13.2a1.4 1.4 0 1 0 0 2.8c1.2 0 2.5-2.8 4-2.8a1.4 1.4 0 1 1 0 2.8c-1.5 0-2.8-2.8-4-2.8Z'),
  fileIcon('file-info', p('M12 13.5v4M11 17.5h2') + c(12, 10.8, 0.8), 'pulse', 'M12 13.5v3.5M12 10.8h0.5'),
  fileIcon('file-invoice', 'M9 7h1M9 12h6M13 15.5h2M9 15.5h1.5M9 18h6', 'trace', 'M9 12h6M9 15.5h6M9 18h4'),
  fileIcon('file-isr', 'M8.5 12.5v4.5M11.5 12.5c-1 0-1.5 0.5-1.5 1.1s1.5 1 1.5 1.9-0.6 1.5-1.6 1.5M13.5 17v-4.5h1.6a1.2 1.2 0 0 1 0 2.4h-1.6m1.4 0L16 17', 'pulse', 'M8.5 13v4M11 13h2v4h-2M14.5 13v4'),
  fileIcon('file-lambda', 'M9 17.5l3.2-5M15 17.5l-3.8-7H9.5', 'trace', 'M9.5 17l2.8-4.5M14.5 17l-3.3-6H9.8'),
  fileBadge('file-like', 'M14 20h4.5a1.5 1.5 0 0 0 1.4-1.9l-0.7-2.5a1.5 1.5 0 0 0-1.4-1.1H16v-2.2a1 1 0 0 0-1.9-0.4L13 14.5V20Z', 'rise', 'M14 19.5h4.2l-0.7-4H16V13l-2.5 2.5v4Z'),
  fileIcon('file-music', c(10.5, 16.5, 1.5) + p('M12 16.5V11l3.5-1v3'), 'sway', c(10.5, 16.5, 1.3) + p('M11.8 16.5v-5l3-0.8')),
  fileBadge('file-orientation', 'M14 15.5a3.5 3.5 0 1 1 2 3.2M14 13v2.5h2.5', 'spin', 'M14.5 15.5a3 3 0 1 1 1.8 2.8'),
  fileBadge('file-pencil', 'M14.5 20.5l5-5a1.5 1.5 0 0 0-2.1-2.1l-5 5V21h2.1Z', 'sway', 'M15 20l4.5-4.5-2-2L13 18v2Z'),
  fileIcon('file-percent', c(9.8, 12, 1.1) + c(14.2, 16.5, 1.1) + p('M14.5 11.5l-5 5.5'), 'pulse', p('M14.5 11.5l-5 5.5') + c(10, 12, 0.9) + c(14, 16.5, 0.9)),
  fileIcon('file-phone', 'M9.5 11h2l0.8 2-1.2 0.8a5 5 0 0 0 2.1 2.1l0.8-1.2 2 0.8v2a1 1 0 0 1-1 1 6.5 6.5 0 0 1-6.5-6.5 1 1 0 0 1 1-1Z', 'sway', 'M10 11.5h1.5l0.6 1.8-1 0.6a4.5 4.5 0 0 0 2 2l0.6-1 1.8 0.6V17a5.5 5.5 0 0 1-5.5-5.5Z'),
  fileIcon('file-power', 'M12 10.5v3.5M9.8 12a3.2 3.2 0 1 0 4.4 0', 'pulse', 'M12 11v3M10 12.4a2.8 2.8 0 1 0 4 0'),
  fileBadge('file-report', c(17, 17, 3.5) + p('M17 13.5V17h3.5'), 'pulse', c(17, 17, 3) + p('M17 14v3h3')),
  fileIcon('file-rss', c(9.5, 17, 0.9) + p('M9.5 14a3 3 0 0 1 3 3M9.5 11a6 6 0 0 1 6 6'), 'pulse', c(9.5, 17, 0.8) + p('M9.5 12a5 5 0 0 1 5 5')),
  fileBadge('file-scissors', c(14.8, 19.2, 1.3) + c(19.2, 19.2, 1.3) + p('M15.6 18.1L19.5 13M18.4 18.1L14.5 13'), 'sway', 'M15 19l4-5.5M19 19l-4-5.5'),
  fileBadge('file-settings', c(17, 17, 2) + p('M17 13.5v1.2M17 19.3v1.2M13.5 17h1.2M19.3 17h1.2M14.5 14.5l0.9 0.9M18.6 18.6l0.9 0.9M19.5 14.5l-0.9 0.9M15.4 18.6l-0.9 0.9'), 'spin', c(17, 17, 1.8) + p('M17 14v1M17 19v1M14 17h1M19 17h1')),
  i(
    'file-shredder',
    'M14 3v4a1 1 0 0 0 1 1h4M5 12V5a2 2 0 0 1 2-2h7l5 5v4M3 12h18',
    'M6 16v4M10 16v5M14 16v4M18 16v5',
    'rise',
    'M5.5 12V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5v4M3.5 12h17M7 15.5v4M12 15.5v4.5M17 15.5v4',
  ),
  fileIcon('file-signal', c(12, 15, 0.9) + p('M9.8 13a3.2 3.2 0 0 0 0 4M14.2 13a3.2 3.2 0 0 1 0 4M8 11.3a5.5 5.5 0 0 0 0 7.4M16 11.3a5.5 5.5 0 0 1 0 7.4'), 'pulse', c(12, 15, 0.8) + p('M9.5 13a3.2 3.2 0 0 0 0 4M14.5 13a3.2 3.2 0 0 1 0 4')),
  fileBadge('file-spark', 'M17 13c0.5 2.2 1.8 3.5 4 4-2.2 0.5-3.5 1.8-4 4-0.5-2.2-1.8-3.5-4-4 2.2-0.5 3.5-1.8 4-4Z', 'pulse', 'M17 13.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z'),
  i(
    'file-stack',
    'M14 3v4a1 1 0 0 0 1 1h4M5 12V5a2 2 0 0 1 2-2h7l5 5v4',
    'M5 16l7 3 7-3M5 19.5l7 3 7-3',
    'rise',
    'M5.5 11.5V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5v3.5M5.5 16l6.5 2.8 6.5-2.8',
  ),
  fileBadge('file-symlink', 'M14.5 20v-2a2.5 2.5 0 0 1 2.5-2.5h3.5M18 13l2.5 2.5L18 18', 'sway', 'M15 19.5V18a2 2 0 0 1 2-2h3'),
  fileBadge('file-text-ai', 'M8.5 11h5M8.5 14h3.5M14 20l2-5.5L18 20M14.7 18.2h2.6M20.5 14.5V20', 'pulse', 'M8.5 11.5h5M14.5 19.5l1.8-5 1.7 5M20.5 14.5v5'),
  fileBadge('file-time', c(17, 17, 3.5) + p('M17 15.2V17l1.3 1.3'), 'spin', c(17, 17, 3) + p('M17 15.5V17h1.5')),
  fileIcon('file-typography', 'M9 11.5h6M12 11.5v6.5M10.5 18h3', 'pulse', 'M9.5 12h5M12 12v5.5'),
  fileIcon('file-unknown', p('M10.2 12.2a1.9 1.9 0 1 1 2.8 1.6c-0.7 0.4-1 0.8-1 1.4') + c(12, 17.4, 0.7), 'pulse', 'M10.5 12.2a1.7 1.7 0 1 1 2.5 1.4c-0.6 0.4-1 0.8-1 1.4'),
  fileIcon('file-upload', 'M12 17.5v-7M9.5 13L12 10.5 14.5 13', 'rise', 'M12 17v-6M10 13l2-2 2 2'),
  fileIcon('file-vector', c(9.5, 16.5, 1.3) + c(14.5, 11.5, 1.3) + p('M9.5 15.2a4.5 4.5 0 0 1 3.7-3.7'), 'trace', 'M9.5 16.5a5 5 0 0 1 5-5'),
  i(
    'files',
    'M15 3v4a1 1 0 0 0 1 1h4M18 17h-7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4l5 5v7a2 2 0 0 1-2 2Z',
    'M16 17v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2',
    'rise',
    'M18 16.5h-7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 11 3.5h4l4.5 4.5v7a1.5 1.5 0 0 1-1.5 1.5ZM15.5 17v2a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V9',
  ),

  // Folder family (11)
  folderBadge('folder-bolt', 'M18 13l-2.5 4h3.5l-2.5 4', 'pulse', 'M18 13.5l-2 3.5h3l-2 3.5'),
  folderBadge('folder-cancel', c(17.5, 17, 3.2) + p('M15.3 19.2l4.4-4.4'), 'pulse', c(17.5, 17, 2.8) + p('M15.6 18.9l3.8-3.8')),
  folderBadge('folder-code', 'M15.5 14.5L13 17l2.5 2.5M19 14.5L21.5 17 19 19.5', 'pulse', 'M15.5 15l-2 2 2 2M19 15l2 2-2 2'),
  folderBadge('folder-cog', c(17.5, 17, 2) + p('M17.5 13.8v1M17.5 19.2v1M14.3 17h1M19.7 17h1M15.2 14.7l0.7 0.7M19.1 18.6l0.7 0.7M19.8 14.7l-0.7 0.7M15.9 18.6l-0.7 0.7'), 'spin', c(17.5, 17, 1.8) + p('M17.5 14v1M17.5 19v1M14.5 17h1M19.5 17h1')),
  folderBadge('folder-dollar', 'M19.5 15.2c0-0.9-0.8-1.5-1.8-1.5s-1.8 0.6-1.8 1.5 3.6 1.6 3.6 3.2-0.8 1.5-1.8 1.5-1.8-0.6-1.8-1.5M17.7 12.8v8.2', 'pulse', 'M19.2 15.3c0-0.8-0.7-1.3-1.5-1.3s-1.5 0.5-1.5 1.3 3 1.4 3 2.8-0.7 1.3-1.5 1.3M17.7 13v7.5'),
  folderBadge('folder-exclamation', p('M17.5 13.5v4') + c(17.5, 20, 0.8), 'pulse', 'M17.5 14v3.5M17.5 20h0.5'),
  folderBadge('folder-pause', 'M15.5 14v6M19.5 14v6', 'pulse', 'M16 14.5v5M19 14.5v5'),
  folderBadge('folder-pin', 'M17.5 13l3 3-2 2-1 2.5-2.5-2.5-2 2 2-2-2.5-2.5 2.5-1Z', 'sway', 'M17.5 13.5l2.5 2.5-2 2-2.5-2.5ZM16 18l-2 2'),
  folderBadge('folder-question', p('M15.8 15.5a1.8 1.8 0 1 1 2.4 1.7c-0.5 0.3-0.7 0.7-0.7 1.2') + c(17.5, 20.4, 0.7), 'pulse', 'M16 15.5a1.6 1.6 0 1 1 2.2 1.5c-0.5 0.3-0.7 0.7-0.7 1.2'),
  folderBadge('folder-share', 'M15 20l5-5M16 15h4v4', 'sway', 'M15.5 19.5l4-4M16.5 15.5h3v3'),
  i(
    'folders',
    'M9 4h3l2 2h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
    'M17 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2',
    'rise',
    'M9 4.5h3l1.8 1.8H19A1.5 1.5 0 0 1 20.5 7.8v6.7A1.5 1.5 0 0 1 19 16H9a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 9 4.5ZM16.5 16.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19v-8.5',
  ),

  // News, Notes, Page-break, Presentation, Receipts, Reports, Stamp, Script, Spacing
  i(
    'news',
    'M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1-4 0V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a3 3 0 0 0 3 3h11',
    'M8 8h4M8 12h4M8 16h4',
    'trace',
    'M16 6.5h3a1 1 0 0 1 1 1v10.5a2 2 0 0 1-4 0V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a3 3 0 0 0 3 3h11M8 9h4M8 14h4',
  ),
  i(
    'note',
    'M13 20l7-7M13 20v-5a2 2 0 0 1 2-2h5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z',
    null,
    'sway',
    'M13.5 19.5l6-6V6A1.5 1.5 0 0 0 18 4.5H6A1.5 1.5 0 0 0 4.5 6v12A1.5 1.5 0 0 0 6 19.5Z',
  ),
  i(
    'notebook',
    'M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z',
    'M9 4v16M13 8h3M13 12h3M3.5 8h2M3.5 12h2M3.5 16h2',
    'trace',
    'M6.5 4.5H17A1.5 1.5 0 0 1 18.5 6v12a1.5 1.5 0 0 1-1.5 1.5H6.5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1ZM9.5 4.5v15',
  ),
  i(
    'notes',
    r(5, 3, 14, 18, 2),
    'M9 7.5h6M9 11.5h6M9 15.5h4',
    'trace',
    r(5.5, 3.5, 13, 17, 2) + p('M9 8h6M9 13h5'),
  ),
  i(
    'page-break',
    'M14 3v4a1 1 0 0 0 1 1h4M5 10V5a2 2 0 0 1 2-2h7l5 5v2M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2',
    'M4 13.5h3M10.5 13.5h3M17 13.5h3',
    'pulse',
    'M5.5 9.5V5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5v1.5M5.5 17.5V19A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-1.5M4.5 13.5h15',
  ),
  i(
    'presentation',
    'M3 4h18M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4',
    'M12 16v4M9 20h6M8 10l3-2.5 2.5 2L16.5 7',
    'rise',
    'M3.5 4.5h17M4.5 4.5V14A1.5 1.5 0 0 0 6 15.5h12a1.5 1.5 0 0 0 1.5-1.5V4.5M12 15.5v4M9.5 19.5h5',
  ),
  i(
    'presentation-analytics',
    'M3 4h18M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4',
    'M12 16v4M9 20h6M9 12.5v-3M12 12.5v-5M15 12.5v-2',
    'rise',
    'M3.5 4.5h17M4.5 4.5V14A1.5 1.5 0 0 0 6 15.5h12a1.5 1.5 0 0 0 1.5-1.5V4.5M9.5 12.5v-3M12 12.5v-4.5M14.5 12.5v-2',
  ),
  i(
    'receipt-dollar',
    'M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-2.5-1.8L14 21l-2-1.8L10 21l-2.5-1.8Z',
    'M14 9.5c0-1-0.9-1.7-2-1.7s-2 0.7-2 1.7 4 1.8 4 3.5-0.9 1.7-2 1.7-2-0.7-2-1.7M12 6.8v9',
    'pulse',
    'M5.5 20.5V5A1.5 1.5 0 0 1 7 3.5h10A1.5 1.5 0 0 1 18.5 5v15.5l-3.2-2-3.3 2-3.3-2ZM12 7.5v8',
  ),
  i(
    'receipt-refund',
    'M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-2.5-1.8L14 21l-2-1.8L10 21l-2.5-1.8Z',
    'M9 10.5h4.5a2 2 0 0 1 0 4H10M11 8.5L9 10.5l2 2',
    'sway',
    'M5.5 20.5V5A1.5 1.5 0 0 1 7 3.5h10A1.5 1.5 0 0 1 18.5 5v15.5l-3.2-2-3.3 2-3.3-2ZM9.5 10.5h4a1.8 1.8 0 0 1 0 3.6H10',
  ),
  reportIcon('report', 'M8 11h8M8 14.5h8M8 18h5', 'trace', 'M8.5 11.5h7M8.5 15.5h5'),
  reportIcon('report-analytics', 'M9 17.5v-4M12 17.5v-6.5M15 17.5v-2.5', 'rise', 'M9.5 17v-3M12 17v-5.5M14.5 17v-2'),
  reportIcon('report-medical', 'M10.5 14h3M12 12.5v3M8.5 18h7', 'pulse', 'M10.5 14h3M12 12.5v3'),
  reportIcon('report-money', 'M14 11.8c0-0.9-0.9-1.6-2-1.6s-2 0.7-2 1.6 4 1.7 4 3.4-0.9 1.6-2 1.6-2-0.7-2-1.6M12 9.2v8.6', 'pulse', 'M13.8 12c0-0.8-0.8-1.4-1.8-1.4s-1.8 0.6-1.8 1.4 3.6 1.5 3.6 3-0.8 1.4-1.8 1.4M12 9.5v8'),
  reportIcon('report-search', c(11.5, 13.5, 2.5) + p('M13.3 15.3L15.5 17.5'), 'pulse', c(11.5, 13.5, 2.2) + p('M13.2 15.2L15 17')),
  i(
    'rubber-stamp',
    'M10 13c0-2-1.5-3.5-1.5-5.5a3.5 3.5 0 0 1 7 0c0 2-1.5 3.5-1.5 5.5H19a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z',
    'M5 20h14',
    'rise',
    'M10 13.5c0-2-1.2-3.2-1.2-5a3.2 3.2 0 0 1 6.4 0c0 1.8-1.2 3-1.2 5h4.5a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-1.5a1 1 0 0 1 1-1Z',
  ),
  i(
    'script',
    'M17 20H6a3 3 0 0 1 0-6h11a3 3 0 0 0 0 6h1a3 3 0 0 0 3-3V6a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v8',
    'M11 8h6M11 11h4',
    'trace',
    'M17 19.5H6a2.5 2.5 0 0 1 0-5h11a2.5 2.5 0 0 0 0 5h1a2.5 2.5 0 0 0 2.5-2.5V6A1.5 1.5 0 0 0 19 4.5H9A1.5 1.5 0 0 0 7.5 6v8.5',
  ),
  i(
    'spacing-horizontal',
    'M20 4v16M4 4v16',
    'M9 12h6M11 9.5L8.5 12 11 14.5M13 9.5L15.5 12 13 14.5',
    'sway',
    'M19.5 4.5v15M4.5 4.5v15M8.5 12h7',
  ),
  i(
    'spacing-vertical',
    'M4 20h16M4 4h16',
    'M12 9v6M9.5 11L12 8.5 14.5 11M9.5 13L12 15.5 14.5 13',
    'rise',
    'M4.5 19.5h15M4.5 4.5h15M12 8.5v7',
  ),
];
