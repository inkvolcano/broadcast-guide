/* Midas DL8 stage box: 3D model and the Guide() call. Text is in content.js.
   Scale 1/36 unit per mm (332 x 149 x 95 mm with handles). Panel positions are read from Midas' square-on photos; the case code is shared with the Behringer SD8. */
{
const row = (n, x0, dx, y) => Array.from({ length: n }, (_, i) => [x0 + dx * i, y]);
const BASE = '#3f3f3f';
function build(k) {
  const U = 1 / 36, b = BehringerParts(k, U), { S, pl, metal, T } = b, SK = { zoom: 4.5 }; b.light();
  buildSD();

  function buildSD() {
    const big = false, H = big ? 139.5 : 94.3, Q = 1 / 4.805, w = '#a9aaa9', cs = BehringerCase(k, b, H, { base: BASE });
    /* side plates: positions read from Behringer's side photos. a = mm from the front edge of the end cap, second number = mm from the top */
    const L0 = cs.left, R0 = cs.right, rows = big ? [28.4, 48.9, 69.3, 89.6, 110.2] : [26.6, 47.3, 68], A = big ? { usb: 34, a: 55.4, b: 80.7, sw: 105.9 } : { a: 28.1, b: 53.9, sw: 76 }, ang = Math.PI / 2, O = { zoom: 5, az: -.15 };
    const silver = (r = 0) => S(b.rbox(r ? 5 : 10, r ? 10 : 5, 1.2, 1.8, metal('#d8d8d4', .4), .3), 2.2);
    L0.area((g, L) => {
      L0.slots(L, [23.8, 29.8, 35.9, 41.9, 48, 54.2, 60.1], rows);
      L.rot('AES50-A', 23.4, 27.7, 3.6, w, ang); L.rot('AES50-B', 23.4, 53, 3.6, w, ang); L.rot('SHIELDED CABLE (STP) ONLY', 19.6, 40.4, 2.2, w, ang); L.rot('PoE/SYNC IN', 56.4, 27.7, 3.3, w, ang); L.rot('OUT', 56.4, 76, 3.6, w, ang);
      OUTSEL.forEach((a, i) => { L.t(a, 50.6, 70.8 + i * 4.5, 3, w, 'right'); L.wire([[33.2, 71.8 + i * 4.5], [[42.8, 41, 40][i], 71.8 + i * 4.5]], .4); });
    });
    L0.many('aes50', [L0.at(83.4, 27.7), L0.at(83.4, 53)], b.ether({ rot: 3 }), O); L0.many(null, [L0.at(71, 27.7), L0.at(71, 53)], [silver(1)]); L0.screws([27.7, 53].flatMap(y => [L0.at(73.5, y - 10), L0.at(93.3, y + 10)]), 2.4, '#b5b5b2');
    L0.one('outsel', ...L0.at(90.7, A.sw), [S(b.box(4.6, 13, .4, pl('#050505')))], O); const nub = b.rbox(3.6, 5, 2.6, .5, pl('#262626'), .3); L0.put(nub, ...L0.at(90.7, A.sw), .3); nub.traverse(m => m.userData.part = 'outsel'); const y0 = nub.position.y; k.screens.push(st => nub.position.y = y0 + (1 - (st.i || 0)) * 3.8 * U); nub.position.y = y0 + 3.8 * U;
    R0.area((g, L) => { R0.slots(L, [49.4, 54.4], rows); L.t('AC/POWER', 83, big ? 46.5 : 24.8, 4); });
    R0.power('power', 79, big ? 69.6 : 47.3);
    /* front */
    const oy = big ? 0 : 580, f = cs.front(Q), X8 = row(8, 414, 134.8, 0).map(a => a[0]), z = y => y - oy, ph = H / Q;
    const ins = big ? [...X8.map(x => [x, 219]), ...X8.map(x => [x, 372])] : X8.map(x => [x, z(770)]), outs = X8.map(x => [x, big ? 525 : z(917)]), rj = (big ? [219, 321, 423, 525] : [745, 843].map(z)).map(y => [227, y]);
    f.print(108, big ? 36 : 36, 1492, big ? 636 : 418, BASE, (g, L) => {
      const py = big ? 94 : z(634); L.power(176, py, 9, w); L.t('AES50', 262, big ? 98 : z(638), 15.5, w); L.t('A', 243, big ? 143 : z(683), 10, w); L.t('B', 280, big ? 143 : z(683), 10, w);
      const a = big ? 157 : z(696), e = big ? 586 : z(893); L.area(160, a, 294, e, '#8b9698', 8); L.rot('PERSONAL MONITORING', 171.5, (a + e) / 2, big ? 10.5 : 10.5, '#2b2f30', Math.PI / 2); L.rot('ULTRANET', 281, (a + e) / 2, 13.5, '#2b2f30', Math.PI / 2);
      L.t('DL8', 414, 80, 27, w); L.t('MIDAS', 1357, 80, 25, w);
      ins.forEach(([x, y], i) => { L.t(i + 1, x + 60, y - 54, 13.5, w, 'right'); }); outs.forEach(([x, y], i) => L.t('OUT ' + (i + 1), x + 60, y - 66, 13.5, w, 'right'));
      if (!big) { L.rot('USB', 281, z(935), 13, w, Math.PI / 2); L.usb(172, z(934), 20, w, Math.PI / 2); }
    });
    f.many('in', ins, b.combo(), SK); f.many('out', outs, b.xlrM({ up: -1 }), SK); f.screws([...ins, ...outs].flatMap(([x, y]) => [[x - 48, y - 48], [x + 48, y + 48]]), 2.8);
    f.many('ultranet', rj, b.rj45(1), SK); if (!big) f.one('usb', 227, z(935), b.usbB(3), SK); const ly = big ? 121 : z(660); f.led('powerled', [[176, ly]], '#ffae2b', 1, 1.5); f.led('sync', [[243, ly]], '#49e06a', 1, 1.5); f.led('sync', [[280, ly]], '#6a6f71', 0, 1.5);
    /* rear: plain sheet with a seam, three screws and the raised label field */
    const r = cs.rear(Q); r.put(b.box(295, .7, .2, pl('#0b0b0b')), 800, 91, 0); r.screws([[187, 117], [800, 117], [1412, 117]]); r.put(b.frame(105, 42, .25, .4, 2, pl('#262626')), 1213, big ? 333 : 261, 0);
  }
}
const vS = d => ({ front: { n: 'Front', az: -20, el: 14, d, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 0] }, left: { n: 'Left side', az: -72, el: 8, d: d - 2, t: [0, 0, 0] }, right: { n: 'Right side', az: 72, el: 8, d: d - 2, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 8, d, t: [0, 0, 0] } });
Guide({
  title: 'Midas DL8', maker: 'Midas', example: 'ultranet', manual: MAN, sources: SRC, dist: 15, center: [0, 0, 0], floor: -1.32, views: vS(15),
  intro: 'Portable stage box with 8 combo inputs and 8 outputs. It runs on mains power or on power over its network cable. Every part is explained from the official guide.',
  start: { n: 'Pick a part', what: 'Drag to turn the stage box. Tap any connector, switch or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, modelNote: 'Sizes come from the guide. Shape and positions come from Midas’ photos.',
});
}
