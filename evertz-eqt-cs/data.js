/* Evertz EQT-3204-3G-CS and EQT-1602-3G-CS. Page codes: file page of the EQT Router User Manual v1.9.1 at EasyManua (printed page + 14); 1000 + n: PDF page n of the EQT-1616-3G-C manual (same front panel with example keys); 2000 + n: Control Panel Series manual (CP-2402E). */
const ECS = {
  U: p => p > 1000 ? `https://evertz.com/resources/manuals/?id=${p > 2000 ? 118 : 753}#page=${p % 1000}` : 'https://www.easymanua.ls/evertz/eqt-series/manual?p=' + p,
  L: p => p > 2000 ? 'panel manual, page ' + (p - 2000) : p > 1000 ? 'EQT-1616 manual, page ' + (p - 1000) : 'page ' + (p > 14 ? p - 14 : p),
  M: { a: { n: 'EQT-3204-3G-CS', i: 32, o: 24, cs: [1, 2, 13, 14] }, b: { n: 'EQT-1602-3G-CS', i: 16, o: 8, cs: [1, 2] } },
  /* key texts: the example in the EQT-1616 manual, page 68 */
  K: [...Array.from({ length: 12 }, (_, i) => ['s' + i, 'SRC ' + (i + 1)]), ...Array.from({ length: 12 }, (_, i) => ['d' + i, 'DST ' + (i + 1)]), ['take', 'Take'], ['pd', 'Prev Dest'], ['nd', 'Next Dest'], ['ps', 'Prev SrcP'], ['ns', 'Next SrcP']],
  start: { lit: ['d0', 's0'], d1: 'DST-1', d2: 'SRC-1', psu: [1, 1] }
};
