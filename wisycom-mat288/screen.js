/* Display of the Wisycom MAT288: 256 x 64 yellow dots. Positions counted in the exact pictures on PDF pages 5 to 12 of the manual. Helpers: ../wisycom-mcr54/screen.js and ../wisycom-mrk960/screen.js */
const MAMX = ['8 -> 1', '8 -> 4', '2x4 -> 2'], MARF = ['AB', 'A-', '-B'], MADC = ['--', 'AB', 'A-', '-B', 'HH', 'H-', '-H'], MACX = i => 37 + Math.round(i * 21), maDb = v => (v / 2).toFixed(v % 2 ? 1 : 0);
const MAFILL = (o, x, y, w, h) => o.box(x, y, w, h);
/* table with the channels 1 to 8 */
function MAHead(o, name) { o.t(name, 4, 1); o.box(0, 12, 202, 1).box(0, 23, 202, 1); for (let i = 0; i < 8; i++) o.c(i + 1, MACX(i) + 1, 14, 'small'); }
/* s: { name, m, ch: [{ off, rf, dc, a, b }], sel: [column, row], ed } */
function MAMain(o, s) { MAHead(o, s.name); o.t('Matrix: ' + MAMX[s.m], 119, 1); ['RF', 'DC', 'AT.A', 'AT.B'].forEach((t, i) => o.t(t, 0, [25, 35, 45, 55][i], 'small'));
  s.ch.forEach((c, i) => [c.off ? '--' : MARF[c.rf], MADC[c.dc], maDb(c.a), maDb(c.b)].forEach((v, r) => { const y = [25, 35, 45, 55][r], x = MACX(i) + 1, w = o.w(v, 'small'), h = s.sel && s.sel[0] == i && s.sel[1] == r; o.c(v, x, y, 'small'); if (h) { const l = Math.round(x - w / 2) - 2; if (s.ed) o.inv(l, y - 1, w + 3, 9); else o.fr(l, y - 1, w + 3, 9); } })); }
function MADiag(o, name, V, I) { MAHead(o, name); ['V-A', 'V-B', 'I-A', 'I-B'].forEach((t, i) => o.t(t, 0, [25, 35, 45, 55][i], 'small')); for (let i = 0; i < 8; i++) [V[0][i], V[1][i], I[0][i], I[1][i]].forEach((v, r) => o.c(v, MACX(i) + 1, [26, 36, 46, 56][r], 'tiny')); }
/* L = [level A, level B], P = highest level of each. 0 is -20 dBm */
function MABars(o, L, P) { const X = v => Math.round(159 + v * 2.86); ['RF A', 'RF B'].forEach((t, i) => { const y = 16 + i * 16; o.t(t, 0, y, 'small'); if (L[i] != null) o.box(45, y, Math.max(0, X(L[i]) - 45), 7); if (P[i] != null) { const x = X(P[i]); o.box(x, y, 1, 9).box(x - 1, y + 7, 3, 1).box(x - 2, y + 8, 5, 1); } }); o.box(45, 52, 155, 1); for (let v = -40; v <= 10; v += 5) o.box(X(v), v % 10 ? 51 : 50, 1, v % 10 ? 3 : 5); o.px(198, 51).px(198, 53).px(197, 50).px(197, 54); [-40, -30, -20, -10, 0, 10].forEach(v => o.c(v, X(v), 57, 'tiny')); }
/* message in the middle, as in the picture of the broken fan */
function MAMsg(o, a, b) { o.box(17, 8, 219, 48, 0).box(19, 9, 214, 1).box(19, 9, 1, 45).box(233, 9, 2, 46).box(19, 53, 216, 2); o.c(a, 116, b ? 15 : 24); if (b) o.c(b, 116, 28); MKSign(o, 218, 30, '!'); }
/* words beside the three buttons: [title, upper, middle, lower] */
function MASide(o, L) { o.box(203, 0, 1, 62); o.t(L[0], 206, 3, 'small'); [23, 38, 53].forEach((y, i) => { if (L[i + 1]) o.t(L[i + 1], 206, y, 'small'); }); }
const MA_REST = () => { const o = MKBuf(); MAMain(o, { name: 'MAT288', m: 0, ch: Array.from({ length: 8 }, () => ({ rf: 0, dc: 0, a: 0, b: 0 })) }); MASide(o, ['', 'SETUP', 'RF BARS', '']); return o.hex(); };
