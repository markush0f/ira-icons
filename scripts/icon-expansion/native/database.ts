import { icon as i, c, r, p } from '../geometry.ts';

const DB_CUT = 'M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6ZM4 6v12c0 1.4 3 2.6 7 2.9M20 6v6M4 12c0 1.4 3 2.6 7 2.9';
const DB_MIN = 'M4.5 6a7.5 2.6 0 1 0 15 0A7.5 2.6 0 1 0 4.5 6ZM4.5 6v12c0 1.2 2.8 2.3 6.5 2.6M19.5 6v5.5';

const dbMod = (name: string, detail: string, minimalBadge: string, motion = 'pulse') =>
  i(name, DB_CUT, detail, motion, p(DB_MIN) + (minimalBadge.startsWith('<') ? minimalBadge : p(minimalBadge)));

const TBL_CUT = 'M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7M4 5v14a1 1 0 0 0 1 1h7M4 10h16M10 4v16';
const TBL_MIN = 'M4 5h16v6.5M4 5v15h7.5M4 10h16M10 5v15';

const tblMod = (name: string, detail: string, minimalBadge: string, motion = 'pulse') =>
  i(name, TBL_CUT, detail, motion, p(TBL_MIN) + (minimalBadge.startsWith('<') ? minimalBadge : p(minimalBadge)));

export const databaseIcons = [
  i(
    'column-insert-left',
    r(13, 4, 7, 16, 1.5),
    'M4 12h6M7 9v6M13 9h7M13 15h7',
    'pulse',
    r(13, 4, 7, 16, 1.5) + p('M4.5 12h5M7 9.5v5'),
  ),
  i(
    'column-insert-right',
    r(4, 4, 7, 16, 1.5),
    'M14 12h6M17 9v6M4 9h7M4 15h7',
    'pulse',
    r(4, 4, 7, 16, 1.5) + p('M14.5 12h5M17 9.5v5'),
  ),
  i(
    'column-remove',
    r(4, 4, 8, 16, 1.5) + p('M4 9h8M4 15h8'),
    'M15 10l5 5M20 10l-5 5',
    'pulse',
    r(4, 4, 8, 16, 1.5) + p('M15.5 10.5l4 4M19.5 10.5l-4 4'),
  ),
  dbMod('database-cog', c(17.5, 17.5, 2) + p('M17.5 14v1.5M17.5 19.5V21M14 17.5h1.5M19.5 17.5H21M15 15l1 1M19 19l1 1M20 15l-1 1M16 19l-1 1'), c(17.5, 17.5, 2.1) + p('M17.5 14.2v1M17.5 19.8v1M14.2 17.5h1M19.8 17.5h1'), 'spin'),
  dbMod('database-dollar', 'M19.5 15a1.8 1.8 0 0 0-3.5.5c0 1.4 3.5 1.2 3.5 2.8a1.8 1.8 0 0 1-3.5.5M17.8 13v8', 'M19 15.2a1.5 1.5 0 0 0-3 .5c0 1.2 3 1 3 2.4a1.5 1.5 0 0 1-3 .4M17.5 13.5v7', 'pulse'),
  dbMod('database-edit', 'M14 20h2l4.5-4.5-2-2L14 18Z', 'M14.5 20h1.8l3.7-3.7-1.8-1.8-3.7 3.7Z', 'trace'),
  dbMod('database-exclamation', 'M17.5 14v4M17.5 20.5v.5', 'M17.5 14.5v3.5M17.5 20v.5', 'pulse'),
  dbMod('database-export', 'M14 18h6.5M18 15.5l2.5 2.5-2.5 2.5', 'M14.5 18h5.5M18 16l2 2-2 2', 'trace'),
  dbMod('database-heart', 'M17.5 21c-2.2-1.6-3.5-2.8-3.5-4.3a2 2 0 0 1 3.5-1.3 2 2 0 0 1 3.5 1.3c0 1.5-1.3 2.7-3.5 4.3Z', 'M17.5 20.5c-2-1.4-3.2-2.5-3.2-3.9a1.8 1.8 0 0 1 3.2-1.1 1.8 1.8 0 0 1 3.2 1.1c0 1.4-1.2 2.5-3.2 3.9Z', 'pulse'),
  dbMod('database-import', 'M20.5 18H14M16.5 15.5L14 18l2.5 2.5', 'M20 18h-5.5M16.5 16l-2 2 2 2', 'trace'),
  i(
    'database-leak',
    'M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6ZM4 6v12a8 3 0 0 0 16 0V6',
    'M4 11c2.5 1.5 5 0 8 1.5s5.5 0 8-1.5M4 15.5c2.5 1.5 5 0 8 1.5s5.5 0 8-1.5',
    'sway',
    'M4.5 6a7.5 2.6 0 1 0 15 0A7.5 2.6 0 1 0 4.5 6ZM4.5 6v12a7.5 2.6 0 0 0 15 0V6M4.5 12c3 1.5 6 0 9 1.5s4 0 6-1.5',
  ),
  dbMod('database-minus', 'M14.5 17.5h6', 'M15 17.5h5', 'pulse'),
  dbMod('database-plus', 'M14.5 17.5h6M17.5 14.5v6', 'M15 17.5h5M17.5 15v5', 'pulse'),
  dbMod('database-search', c(16.8, 16.8, 2.6) + p('M18.8 18.8L21 21'), c(16.8, 16.8, 2.3) + p('M18.6 18.6L20.8 20.8'), 'pulse'),
  dbMod('database-share', 'M15 20l5-5M16 15h4v4', 'M15.5 19.5l4-4M16.5 15.5h3v3', 'trace'),
  dbMod('database-star', 'M17.5 13.8l1.1 2.3 2.5.3-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.3Z', 'M17.5 14.2l1 2 2.2.3-1.6 1.6.4 2.2-2-1-2 1 .4-2.2-1.6-1.6 2.2-.3Z', 'pulse'),
  dbMod('database-x', 'M15 15l5 5M20 15l-5 5', 'M15.5 15.5l4 4M19.5 15.5l-4 4', 'pulse'),
  i(
    'relation-many-to-many',
    r(3, 4, 18, 16, 2),
    'M6 9h5l2 6h5M6 7.5L8.5 9 6 10.5M18 13.5L15.5 15l2.5 1.5',
    'trace',
    r(3, 4, 18, 16, 2) + p('M6.5 9h4.5l2 6h4.5M6.5 8L8 9l-1.5 1M17.5 14L16 15l1.5 1'),
  ),
  i(
    'relation-one-to-many',
    r(3, 4, 18, 16, 2),
    'M6 9h5l2 6h5M7.5 7.5v3M18 13.5L15.5 15l2.5 1.5',
    'trace',
    r(3, 4, 18, 16, 2) + p('M6.5 9h4.5l2 6h4.5M7.5 8v2M17.5 14L16 15l1.5 1'),
  ),
  i(
    'relation-one-to-one',
    r(3, 4, 18, 16, 2),
    'M6 9h5l2 6h5M7.5 7.5v3M16.5 13.5v3',
    'trace',
    r(3, 4, 18, 16, 2) + p('M6.5 9h4.5l2 6h4.5M7.5 8v2M16.5 14v2'),
  ),
  i(
    'row-insert-bottom',
    r(4, 4, 16, 7, 1.5),
    'M12 14v6M9 17h6M9 4v7M15 4v7',
    'pulse',
    r(4, 4, 16, 7, 1.5) + p('M12 14.5v5M9.5 17h5'),
  ),
  i(
    'row-insert-top',
    r(4, 13, 16, 7, 1.5),
    'M12 4v6M9 7h6M9 13v7M15 13v7',
    'pulse',
    r(4, 13, 16, 7, 1.5) + p('M12 4.5v5M9.5 7h5'),
  ),
  i(
    'row-remove',
    r(4, 4, 16, 8, 1.5) + p('M9 4v8M15 4v8'),
    'M9.5 15l5 5M14.5 15l-5 5',
    'pulse',
    r(4, 4, 16, 8, 1.5) + p('M10 15.5l4 4M14 15.5l-4 4'),
  ),
  i(
    'schema',
    r(4, 3, 6, 4, 1) + r(14, 10, 6, 4, 1) + r(4, 10, 6, 4, 1) + r(4, 17, 6, 4, 1),
    'M7 7v3M7 14v3M10 12h4',
    'trace',
    r(4, 3.5, 5.5, 3.5, 1) + r(14.5, 10.2, 5.5, 3.5, 1) + r(4, 10.2, 5.5, 3.5, 1) + r(4, 17, 5.5, 3.5, 1) + p('M6.8 7v3.2M6.8 13.7V17M9.5 12h5'),
  ),
  tblMod('table-alias', 'M14 15h6v5h-6ZM15.5 19l3-3M16.5 16h2v2', 'M14.5 15.5h5v4.5h-5ZM16 18.8l2.5-2.5', 'trace'),
  i(
    'table-column',
    r(4, 4, 16, 16, 1.5),
    'M10 4v16M4 10h16M7 4v16',
    'pulse',
    r(4, 4, 16, 16, 1.5) + p('M10 4v16M4 10h16'),
  ),
  tblMod('table-down', 'M17.5 14v7M15 18.5l2.5 2.5 2.5-2.5', 'M17.5 14.5v6M15.5 18.5l2 2 2-2', 'rise'),
  tblMod('table-export', 'M14 18h6.5M18 15.5l2.5 2.5-2.5 2.5', 'M14.5 18h5.5M18 16l2 2-2 2', 'trace'),
  tblMod('table-heart', 'M17.5 21c-2.2-1.6-3.5-2.8-3.5-4.3a2 2 0 0 1 3.5-1.3 2 2 0 0 1 3.5 1.3c0 1.5-1.3 2.7-3.5 4.3Z', 'M17.5 20.5c-2-1.4-3.2-2.5-3.2-3.9a1.8 1.8 0 0 1 3.2-1.1 1.8 1.8 0 0 1 3.2 1.1c0 1.4-1.2 2.5-3.2 3.9Z', 'pulse'),
  tblMod('table-import', 'M20.5 18H14M16.5 15.5L14 18l2.5 2.5', 'M20 18h-5.5M16.5 16l-2 2 2 2', 'trace'),
  tblMod('table-minus', 'M14.5 17.5h6', 'M15 17.5h5', 'pulse'),
  tblMod('table-options', 'M14 15.5h7M14 19.5h7M16 14v3M19 18v3', 'M14.5 16h6M14.5 19.5h6M16.5 14.8v2.4M18.5 18.3v2.4', 'pulse'),
  tblMod('table-plus', 'M14.5 17.5h6M17.5 14.5v6', 'M15 17.5h5M17.5 15v5', 'pulse'),
  i(
    'table-row',
    r(4, 4, 16, 16, 1.5),
    'M4 10h16M10 4v16M4 7h16',
    'pulse',
    r(4, 4, 16, 16, 1.5) + p('M4 10h16M10 10v10'),
  ),
  tblMod('table-share', 'M15 20l5-5M16 15h4v4', 'M15.5 19.5l4-4M16.5 15.5h3v3', 'trace'),
  tblMod('table-shortcut', 'M14 20.5v-1a4.5 4.5 0 0 1 4.5-4.5H20M18 13l2 2-2 2', 'M14.5 20v-.8a4 4 0 0 1 4-4H20M18.2 13.5l1.8 1.7-1.8 1.7', 'trace'),
  tblMod('table-spark', 'M17.5 13.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z', 'M17.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z', 'pulse'),
];
