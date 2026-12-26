/* Midas DL231: 3D model and the Guide() call. Text is in content.js, shared parts in ../midas-dl150/dlrack.js.
   Picture units: 0.3662 mm. Rear positions keep the numbers of the picture; y0 is its top edge. */
{
function build(k) {
  const r = DLRack(k, 221.5, .3662, { D: 410, f: .97, y0: 621, slots: [37.7, 183.5], bracket: [4, 137, 26] }), { rr, b } = r, { S, pl } = b;
  r.front(L => {
    for (const [a, e] of [[122, 328], [368, 639], [679, 950], [990, 1196]]) for (let j = 0; j < 17; j++) for (let x = a + (j % 2 ? 6.45 : 0); x <= e + 2; x += 12.9) L.dot(x, 381 + j * 11.2, 4.4, '#04060d');
    L.t('MIDAS', 503, 50, 19); L.t('DL231', 604, 50, 17, L.W, 'center', 1); L.t('audio system input splitter', 759, 53, 12.4);
    r.field(L, 343, 493, 127, 182, 'psu', 6); r.field(L, 499, 553, 127, 182, 'Ethernet\ncontrol', 6); r.field(L, 559, 649, 127, 182, 'AES50 audio', 6);
    ['+18V', '-18V', '+5V', '+3.3V', '+48V'].forEach((a, i) => L.t(a, 369 + i * 24.6, 147.5, 4.6)); L.t('1', 353, 158.5, 4.8); L.t('2', 353, 173.5, 4.8); L.t('X–A–Y', 597, 147, 4.6); L.t('X–B–Y', 625, 147, 4.6); L.t('ok', 572, 158.5, 5); L.t('error', 572, 173.5, 5);
  });
  const px = i => 369 + i * 24.6; r.dots('psu', [[px(0), 158.5], [px(1), 158.5], [px(2), 158.5], [px(3), 158.5], [px(4), 158.5], ...[0, 1, 2, 3, 4].map(i => [px(i), 173.5])], '#ffe23a', 1); r.dots('ethled', [[526, 158.5]], '#4be04b', 1); r.dots('aesled', [[590, 158.5], [604, 158.5]], '#4be04b', 1); r.dots('aesled', [[618, 158.5], [632, 158.5], ...[590, 604, 618, 632].map(x => [x, 173.5])], '#4be04b', 0);
  r.lcd(767.5, 154.5, 177, 43, () => ['Midas DL231 1', '']); r.keys([913.5, 955], [133.5, 175], 28);
  const Y = Array.from({ length: 8 }, (_, i) => 669 + i * 72.3), O = [560, 458, 357], I = [1008, 863, 718], pts = X => X.flatMap(x => Y.map(y => [x, y])), E = [886, 958.5, 1031, 1103], ey = 1175;
  r.rear(M => {
    M.t('MIDAS', 167, 654, 38); O.forEach((x, c) => { M.t('ABC'[c], x, 629, 8); Y.forEach((y, i) => { M.t(c * 8 + i + 1, x - 39, y - 24, 8); [-46, -56].forEach(d => M.slot(x + d, y + 11, 4, 54)); }); });
    I.forEach((x, c) => { M.t('ABC'[c], x, 629, 8); Y.forEach((y, i) => { M.t(c * 8 + i + 1, x - 39, y - 24, 8); [-49, -58, -67, -76].forEach(d => M.slot(x + d, y + 11, 4, 54)); }); }); Y.forEach(y => [1080, 1090, 1100, 1110].forEach(x => M.slot(x, y + 11, 4, 54)));
    M.t('all', 1157, 665, 7.4); M.t('boot\nmode', 1137, 718, 6); M.t('diagnostics', 1151, 842, 7.4); [['thru', 684], ['out', 742], ['in', 799]].forEach(([a, y]) => M.t('MIDI\n' + a, 1256, y - 6, 7.4));
    ['X', 'Y', 'X', 'Y'].forEach((a, i) => M.t('AES50\naudio ' + a, 1139, E[i] - 5, 7)); [['A', 922], ['B', 1067]].forEach(([a, y]) => { M.t(a, 1139, y, 8); M.wire([[1139, y - 24], [1139, y - 8]]); M.wire([[1139, y + 8], [1139, y + 24]]); }); M.t('Ethernet\ncontrol', 1139, ey - 6, 7);
    M.t('OUTPUT LED = MUTE STATUS', 577, 1221, 7.4); M.t('INPUT LED = +48V STATUS', 739, 1221, 7.4);
  });
  const o = pts(O), n = pts(I); r.outXlr('out', o, 1); r.inXlr('in', n, 1); r.led('muteled', o.map(([x, y]) => [x + 30, y + 30]), '#7c201c', 0, 1.3); r.led('phantom', n.map(([x, y]) => [x + 30, y + 30]), '#7c201c', 0, 1.3); r.screws([...o, ...n].flatMap(([x, y]) => [[x + 29, y - 29], [x - 29, y + 30]]), 2.4);
  r.mains([117, 215], 886, 1074); r.screws([117, 215].flatMap(x => [[x, 1016], [x, 1132]]), 2.7); r.screws([[166, 1016]], 4, '#d6d6d3'); r.screws([[1227, 635]], 2.7);
  r.mute(1157, 690); rr.one('boot', ...r.R([1156, 723]), [S(b.cyl(2, .3, pl('#050505')))], r.SK); r.led('boot', [[1168, 723]], '#7c201c', 0, 1.3); r.dsub(1151, 789, 1, '#1e1e1e'); r.midi([684, 742, 799].map(y => [1217, y]));
  r.ether('aes50', E.map(y => [1210, y]), 1); r.ether('ether', [[1210, ey]], 1); r.led('aes50', E.flatMap(y => [[1169, y - 21], [1169, y + 21]]), '#a3201b', 0, 1.1); r.led('ether', [[1169, ey - 21], [1169, ey + 21]], '#a3201b', 0, 1.1); r.screws([...E, ey].flatMap(y => [[1238, y - 29], [1181, y + 30]]), 2.4);
}
const V = d => ({ front: { n: 'Front', az: -18, el: 14, d, t: [0, 0, 1.5] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 2] }, panel: { n: 'Display and buttons', az: 0, el: 6, d: 11, t: [.8, 1.2, 4] }, rear: { n: 'Rear', az: 180, el: 5, d, t: [0, 0, -1.5] }, side: { n: 'Side', az: 62, el: 16, d: d + 3, t: [0, 0, 0] } });
Guide({
  title: 'Midas DL231', maker: 'Midas', example: 'splitter', manual: MAN, sources: SRC, dist: 21, center: [0, 0, 1.5], floor: -2.7, views: V(21),
  intro: 'Active microphone splitter with 24 inputs and 24 outputs. Each input has two preamps, so two consoles can each set their own gain. Every part is explained from the official guide.',
  start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap any connector, button or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, modelNote: 'Sizes come from the guide. Shape and positions come from Midas’ photos.',
});
}
