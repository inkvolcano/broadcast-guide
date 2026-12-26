/* Midas DL151 to DL155: 3D models and the Guide() call. Text is in content.js, shared parts in dlrack.js.
   Picture units: 0.2728 mm. Rear positions keep the numbers of the picture; y0 = 331 is its top edge. */
{
const CARDS = { dl151: 'III', dl152: 'OOO', dl153: 'IIO', dl154: 'OOI', dl155: 'IOD' };   // cards A, B, C: I = inputs, O = outputs, D = AES3 pairs
function build(k, model) {
  const m = CARDS[model] ? model : 'dl151', H = 88.1, r = DLRack(k, H, .2728, { D: 380, f: .982, y0: 331, slots: [6.2, 82], bracket: [30, 75, 60] }), { f, rr, b } = r, { S, pl, metal } = b;
  r.front(L => {
    for (let j = -8; j <= 8; j++) for (let i = -9; i <= 9; i++) { const u = (i + (j % 2 ? .5 : 0)) * 17.3; if (Math.abs(u) <= Math.min(87.5 + 8.65 * (8 - Math.abs(j)), 139)) L.dot(282 + u, 162 + j * 15.06, 5.6, '#04060d'); }
    L.t('MIDAS', 731, 62, 25); L.t(m.toUpperCase(), 864, 62, 23, L.W, 'center', 1); L.t('audio system I/O', 1019, 65, 16);
    r.field(L, 461, 663, 125, 198, 'psu', 8); r.field(L, 670, 743, 125, 198, 'Ethernet\ncontrol', 8); r.field(L, 751, 871, 125, 198, 'AES50 audio', 8);
    ['+18V', '-18V', '+5V', '+3.3V', '+48V'].forEach((a, i) => L.t(a, 496 + i * 33, 153, 6)); L.t('1', 812, 153, 6); L.t('2', 830, 153, 6); L.t('ok', 787, 167, 6.4); L.t('error', 786, 187, 6.4);
  });
  k.put && r.dots('psu', [0, 1, 2, 3, 4].map(i => [496 + i * 33, 167]), '#ffc93a', 1); r.dots('ethled', [[706.5, 167]], '#4be04b', 1); r.dots('aesled', [[812, 167]], '#4be04b', 1); r.dots('aesled', [[830, 167], [812, 187], [830, 187]], '#4be04b', 0);
  r.lcd(1030, 162, 238, 56, () => ['MIDAS ' + m.toUpperCase(), 'LINE I/O UNIT 1']); r.keys([1225.5, 1281], [133.5, 189], 36);
  /* rear */
  const X = { A: [951, 1046, 1140, 1235, 1330, 1425, 1519, 1614], B: [155, 250, 344, 439, 534, 628, 723, 818], C: [477, 572, 666, 761, 856, 951, 1046, 1140] }, Y = { A: 428, B: 428, C: 574 }, AES = ['7-8', '5-6', '3-4', '1-2'], T = CARDS[m];
  r.rear(M => {
    X.A.concat(X.B).forEach(x => { M.slot(x, 349, 76, 8); if (![951, 1614, 155, 818].includes(x)) M.slot(x, 371, 76, 8); }); [...X.C, 1235, 1330, 1425, 1519, 1614].forEach(x => M.slot(x, 494, 76, 8)); X.C.slice(1, 7).forEach(x => M.slot(x, 516, 76, 8));
    for (const [c, x, y] of [['A', 1283, 360], ['B', 486, 360], ['C', 808, 505]]) { const a = X[c][0], e = X[c][7]; M.wire([[a, y + 20], [a, y], [x - 9, y]]); M.wire([[x + 9, y], [e, y], [e, y + 20]]); M.t(c, x, y, 9.5); X[c].forEach((v, i) => M.t(c == 'C' && T[2] == 'D' ? 'AES3 ' + AES[i >> 1] : 8 - i, v, Y[c] + 53, 9)); }
    M.t('MIDAS', 1283, 524, 27); M.t('diagnostics', 1283, 632, 9); M.t('boot\nmode', 1360, 619, 9); M.t('Ethernet control', 1424, 505, 9); M.t('AES50 audio', 1566, 505, 9); M.wire([[1519, 512], [1519, 505], [1524, 505]]); M.wire([[1608, 505], [1614, 505], [1614, 512]]); M.t('2', 1519, 627, 9); M.t('1', 1614, 627, 9);
  });
  const F = [], O = [], D = [], Q = [];
  'ABC'.split('').forEach((c, n) => X[c].forEach((x, i) => (T[n] == 'I' ? F : T[n] == 'O' ? O : i % 2 ? D : Q).push([x, Y[c]])));
  if (F.length) r.inXlr('in', F); if (O.length) r.outXlr('out', O); if (D.length) { r.inXlr('aesin', D); r.outXlr('aesout', Q); }
  const lo = a => a.map(([x, y]) => [x - 39, y + 38]); if (F.length) r.led('phantom', lo(F), '#7c201c', 0); if (O.length) r.led('muteled', lo(O), '#7c201c', 0); if (D.length) { r.led('muteled', lo(Q), '#ff3a30', 1); r.led('aesinled', lo(D), '#4be04b', 1); }
  r.screws([...F, ...O, ...D, ...Q].flatMap(([x, y]) => [[x - 38, y - 38], [x + 38, y + 38]]), 2.5); r.screws([[884, 368], [884, 457], [114, 525], [292, 536]], 3.4); r.screws([[102, 597]], 4, '#9b9b98');
  const p = r.R([203, 574]), at = ls => ls;
  rr.one('power', ...p, [S(b.shapeMesh([[-22.5, 2], [-13, 17.4], [13, 17.4], [22.5, 2], [22.5, -2], [13, -17.4], [-13, -17.4], [-22.5, -2]], 2, pl('#1f1f1f'))), ...lift(r.turn(b.rocker(8.5, 19), 1), 2, 0, 9.4), ...lift(b.iec(), 2, 0, -5.4)], r.SK); r.screws([[134, 574], [271, 574]], 3, '#8d8d8a');
  function lift(ls, z, x, y) { ls.forEach(l => l.geo.translate(x * DLU, y * DLU, z * DLU)); return ls; }
  r.dsub(1283, 597, 0, '#262626'); rr.one('boot', ...r.R([1360, 602]), [S(b.cyl(2, .3, pl('#050505'))), S(b.box(1.8, 1.8, .5, pl('#2c4da0')))], r.SK);
  r.ether('ether', [[1424.5, 574]]); r.ether('aes50', [[1614, 574], [1519, 574]]); r.led('aes50', [1519, 1614].map(x => [x + 27, 520]), '#ff3a30', 1); r.led('ether', [[1451, 520]], '#ff3a30', 1); r.led(null, [1424.5, 1519, 1614].map(x => [x - 27, 520]), '#5a1f1c', 0); r.screws([1424.5, 1519, 1614].flatMap(x => [[x - 38, 536], [x + 38, 612]]), 2.5);
}
const V = d => ({ front: { n: 'Front', az: -18, el: 16, d, t: [0, 0, 1.5] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 2] }, panel: { n: 'Display and buttons', az: 0, el: 6, d: 10.5, t: [1.2, .1, 4] }, rear: { n: 'Rear', az: 180, el: 6, d, t: [0, 0, -1.5] }, side: { n: 'Side', az: 62, el: 18, d: d + 2, t: [0, 0, 0] } });
const intro = { dl151: 'Stage box with 24 microphone and line inputs.', dl152: 'Stage box with 24 line outputs.', dl153: 'Stage box with 16 inputs and 8 outputs.', dl154: 'Stage box with 8 inputs and 16 outputs.', dl155: 'Stage box with 8 inputs, 8 outputs and 8 digital AES3 inputs and outputs.' };
Guide({
  title: 'Midas DL151', maker: 'Midas', example: 'clock', manual: MAN, sources: SRC.dl151, dist: 19, center: [0, 0, 1.5], floor: -1.1, views: V(19),
  intro: intro.dl151 + ' It connects to a Midas console over AES50. Every part is explained from the official manual.',
  start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap any connector, button or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, modelNote: 'Sizes come from the manual. Shape and positions come from Midas’ photos.',
  models: Object.keys(CARDS).map(id => ({ id, n: id.toUpperCase(), over: id == 'dl151' ? {} : { title: 'Midas ' + id.toUpperCase(), intro: intro[id] + ' It connects to a Midas console over AES50. Every part is explained from the official manual.', sources: SRC[id], menus: { ...MENUS, frame: 'menu.html#' + id } } })),
});
}
