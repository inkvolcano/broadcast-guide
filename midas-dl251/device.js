/* Midas DL251 and DL252: 3D models and the Guide() call. Text is in content.js, shared parts in ../midas-dl150/dlrack.js.
   Picture units: 0.3428 mm. Rear positions keep the numbers of the picture; y0 is its top edge. */
{
function build(k, model) {
  const is2 = model == 'dl252', r = DLRack(k, 221.5, .3428, { D: 410, f: .97, y0: 663, slots: [37.5, 183.5], bracket: [4, 137, 26] }), { f, rr, b } = r, { S, pl } = b, sw = [[537, 'idsel'], [642, 'mode'], [753, 'clock'], [837, 'rate']];
  r.front(L => {
    for (const [a, e] of [[130, 322], [367, 656], [701, 990], [1051, 1285]]) for (let j = 0; j < 17; j++) for (let x = a + (j % 2 ? 6.9 : 0); x <= e + 2; x += 13.8) L.dot(x, 406.5 + j * 12.04, 4.9, '#04060d');
    for (const x of [102, 345, 678, 1012, 1306]) for (const y of [453, 565]) L.dot(x, y, 3.8, '#04060d'); for (const y of [504, 615]) L.area(85, y - 5, 96, y + 5, '#04060d', .5);
    L.t('MIDAS', 581, 53, 21); L.t(is2 ? 'DL252' : 'DL251', 689, 53, 18, L.W, 'center', 1); L.t('audio system I/O', 812, 56, 13);
    for (const [a, e, t] of [[360, 514, 'psu'], [520, 619, 'ID select'], [625, 730, 'control mode'], [736, 814, 'clock'], [821, 903, 'sample rate'], [909, 967, 'Ethernet\ncontrol'], [973, 1052, 'AES50 audio']]) r.field(L, a, e, 121, 179, t, 6.4);
    ['+18V', '-18V', '+5V', '+3.3V', '+48V'].forEach((a, i) => L.t(a, 385 + i * 26.2, 142.5, 4.8)); L.t('1', 368, 154, 5); L.t('2', 368, 169.5, 5); [1, 2, 3, 4].forEach(i => L.t(i, 563 + (i - 1) * 14.7, 142.5, 5)); [1, 2, 3].forEach(i => L.t(i, 1008 + (i - 1) * 15, 142.5, 5));
    [['mode 1', 678, 154], ['mode 2', 678, 169.5], ['int', 789, 154], ['ext', 789, 169.5], ['96kHz', 873, 154], ['48kHz', 873, 169.5]].forEach(([a, x, y]) => L.t(a, x, y, 5.2, L.W, 'left')); L.t('ok', 990, 154, 5.2); L.t('error', 990, 169.5, 5.2);
  });
  r.dots('psu', [0, 1, 2, 3, 4].flatMap(i => [[385 + i * 26.2, 154], [385 + i * 26.2, 169.5]]), '#ffe23a', 1); sw.forEach(([x, id]) => r.round(id, x, 153, 3));
  /* the lights next to the buttons follow the working copy of the panel */
  const opts = { idsel: [0, 1, 2, 3].map(i => [563 + i * 14.7, 154]), mode: [[668, 154], [668, 169.5]], clock: [[779, 154], [779, 169.5]], rate: [[863, 154], [863, 169.5]] }, start = { idsel: 0, mode: 0, clock: 1, rate: 0 };
  for (const id in opts) { r.dots(id, opts[id], '#4be04b', 0); const ls = opts[id].map(([x, y]) => { f.lit(id, x, y, '#4be04b', 2.6, 2.6, 1.25); return f.f.children[f.f.children.length - 1]; }); k.screens.push(s => ls.forEach((m, i) => m.visible = i == (s?.[id] ?? start[id]))); ls.forEach((m, i) => m.visible = i == start[id]); }
  r.dots('ethled', [[938, 154]], '#4be04b', 1); r.dots('aesled', [[1008, 154], [1023, 154]], '#4be04b', 1); r.dots('aesled', [[1038, 154], [1008, 169.5], [1023, 169.5], [1038, 169.5]], '#4be04b', 0);
  /* rear */
  const Y = Array.from({ length: 8 }, (_, i) => 714 + i * 77.2), small = [489, 381], large = [1138, 1030, 922, 814, 705, 597], pts = X => X.flatMap(x => Y.map(y => [x, y])), E = [1023, 1100.3, 1177.6], ey = 1255;
  r.rear(M => {
    M.t('MIDAS', 179, 701, 40); [[small, 'AB'], [large, 'ABCDEF']].forEach(([X, n]) => X.forEach((x, c) => { M.t(n[c], x, 672, 9); Y.forEach((y, i) => { M.t(c * 8 + i + 1, x - 41, y - 23, 8.8); [-46, -57].forEach(d => M.slot(x + d, y + 11, 4.4, 58)); }); }));
    [802, 864, 926].forEach(y => [1189, 1201, 1213, 1226, 1238].forEach(x => M.slot(x, y, 4.4, 56))); M.t('diagnostics', 1238, 738, 8); M.t('all', 1318, 736, 8); M.t('boot\nmode', 1291, 770, 6.4); [['thru', 823], ['out', 885], ['in', 946]].forEach(([a, y]) => M.t('MIDI\n' + a, 1256, y - 5, 8));
    E.forEach((y, i) => M.t('AES50\naudio\n' + (i + 1), 1213, y - 12, 7.8)); M.t('Ethernet\ncontrol', 1213, ey - 6, 7.8); M.t('SUPPLY VOLTAGE', 179, 1036, 8); M.t('100-240V AC~50-60Hz 150W (x2)', 179, 1050, 5.4); M.t('OUTPUT LED = ‘MUTE’ STATUS', 674, 1304, 8); M.t('INPUT LED = ‘+48V’ STATUS', 853, 1304, 8);
  });
  const o = pts(is2 ? large : small), n = pts(is2 ? small : large); r.outXlr('out', o, 1); r.inXlr('in', n, 1); r.led('muteled', o.map(([x, y]) => [x + 31, y + 32]), '#7c201c', 0, 1.3); r.led('phantom', n.map(([x, y]) => [x + 31, y + 32]), '#7c201c', 0, 1.3); r.screws([...o, ...n].flatMap(([x, y]) => [[x + 31, y - 31], [x - 31, y + 32]]), 2.4);
  r.mains([125, 230], 962, 1147); r.screws([125, 230].flatMap(x => [[x, 1085], [x, 1208]]), 2.7); r.screws([[177, 1085]], 4, '#d6d6d3'); r.screws([[1312, 677]], 2.7);
  r.mute(1318, 706); rr.one('boot', ...r.R([1316, 773]), [S(b.box(4, 4, .8, pl('#2c4da0')))], r.SK); r.led('boot', [[1330, 773]], '#7c201c', 0, 1.3); rr.many(null, [r.R([1312, 750])], [S(b.cyl(1.8, .2, pl('#050505')))]); r.dsub(1238, 707, 0, '#2d55c0'); r.midi([823, 885, 946].map(y => [1300, y]));
  r.ether('aes50', E.map(y => [1293, y]), 1); r.ether('ether', [[1293, ey]], 1); r.led('aes50', E.flatMap(y => [[1249, y - 22], [1249, y + 22]]), '#a3201b', 0, 1.1); r.led('ether', [[1249, ey - 22], [1249, ey + 22]], '#a3201b', 0, 1.1); r.screws([...E, ey].flatMap(y => [[1323, y - 31], [1262, y + 32]]), 2.4);
}
const V = d => ({ front: { n: 'Front', az: -18, el: 14, d, t: [0, 0, 1.5] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 2] }, panel: { n: 'Lights and buttons', az: 0, el: 6, d: 10.5, t: [0, 1.2, 4] }, rear: { n: 'Rear', az: 180, el: 5, d, t: [0, 0, -1.5] }, side: { n: 'Side', az: 62, el: 16, d: d + 3, t: [0, 0, 0] } });
Guide({
  title: 'Midas DL251', maker: 'Midas', example: 'clock', manual: MAN, sources: SRC.dl251, dist: 21, center: [0, 0, 1.5], floor: -2.7, views: V(21),
  intro: 'Stage box with 48 inputs and 16 outputs. It connects to a Midas console over AES50. Every part is explained from the official manual.',
  start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap any connector, button or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, modelNote: 'Sizes come from the manual. Shape and positions come from Midas’ photos.',
  models: [{ id: 'dl251', n: 'DL251', over: {} }, { id: 'dl252', n: 'DL252', over: { title: 'Midas DL252', intro: 'Stage box with 16 inputs and 48 outputs. It connects to a Midas console over AES50. Every part is explained from the official manual.', sources: SRC.dl252 } }],
});
}
