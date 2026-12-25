/* Avid VENUE S6L racks: 3D models and the Guide() call. Text is in content.js. Scale: 1/48 unit per mm for all five.
   Positions: E6L rear, Stage 64, Stage 32 and Stage 16 from the vector drawings in the Installation Guide (p. 23, 38, 43), Local 16 and the E6L cover from the photos (p. 36, Handbook p. 20).
   Sizes from the Handbook, p. 43 to 47. Each panel works in the units of its picture; q = mm per unit. */
{
const U = 1 / 48, X8 = (x0, dx, y) => Array.from({ length: 8 }, (_, i) => [x0 + dx * i, y]);
function build(k, id) {
  const b = BehringerParts(k, U, id == 'e6l' ? .42 : .36), { S, pl, metal, T } = b, scene = k.scene, SK = { zoom: 5 }; b.light();
  const at = (m, x, y, z) => k.put(scene, m, x * U, y * U, z * U);
  const turn = (ls, n) => b.turned(ls, n * Math.PI / 2);
  const move = (ls, z, x = 0, y = 0) => { ls.forEach(l => l.geo.translate(x * U, y * U, z * U)); return ls; };
  const thumb = (r = 4.2) => [S(b.cyl(r, 8, pl('#1b1b1b'))), { ...S(b.box(r * 1.1, .8, .1, pl('#555')), 8.05), flat: 1 }, { ...S(b.box(.8, r * 1.1, .1, pl('#555')), 8.05), flat: 1 }];
  const led = (p, pid, xy, c, on, r = 1.4) => p.led(pid, xy, c, on, r);
  /* fiber opening (SFP), and etherCON with its latch */
  const sfp = n => turn([S(b.frame(15, 9.5, 2.2, .9, .4, metal('#b9bdbc'))), S(b.box(13.4, 8, .3, pl('#040404'))), S(b.box(9, 1.2, 1.2, metal('#b98f3a', .4)), .4, 0, -1.4)], n);
  const eth = n => turn(b.ether(), n);
  const bnc = () => [S(b.cyl(6.4, 1.6, metal('#b9bdbc'))), S(b.ring(4.8, 3.6, 9, metal('#d2d6d5'))), S(b.cyl(3.6, 5, pl('#e6e4dc'))), S(b.cyl(.7, 7.5, metal('#d9b45a'))), S(b.box(12.6, 1.7, 1.7, metal('#d2d6d5')), 6)];
  const dotscrew = (p, pts, r = 2.6, c = '#262626') => p.screws(pts, r, c);
  const roundTag = (L, a, x, y, r, z, bg = '#f2f2f0', fg = '#1c1c1c') => { L.dot(x, y, r, bg); L.t(a, x, y + z * .05, z, fg); };
  /* rack ears on the front of a body: outline w x h with corner radius, holes [[x,y,w,h]] in mm from the centre */
  const ears = (w, h, r, holes, z, col, d = 3) => { const s = b.shape(round(w, h, r), holes.map(([x, y, a, c]) => b.slot(x, y, a, c))); at(b.extrude(s, d, pl(col), .4), 0, 0, z); };
  function round(w, h, r) { const o = []; for (const [sx, sy, a0] of [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]]) for (let i = 0; i <= 6; i++) { const a = (a0 + i * 15) * Math.PI / 180; o.push([sx * (w / 2 - r) + Math.cos(a) * r, sy * (h / 2 - r) + Math.sin(a) * r]); } return o; }
  const side = (s, D, H, x, z = 0) => b.panel(null, s > 0 ? 'rear' : 'front', D, H, 1, s * x, 0, z);
  ({ e6l, s64, s48, s32, s16, l16 })[id]();

  function e6l() {
    const W = 430, H = 218.7, D = 480, F = 248.5, C = '#a3a4a6';               /* front of the chassis at z = F */
    at(b.box(W, H, D, pl(C)), 0, 0, F - D / 2); at(b.box(W, 1.4, 497, pl('#8d8e90')), 0, H / 2 - .6, F - 248.5);
    ears(483.7, H, 12, [[-229, 82, 10, 10], [229, 82, 10, 10], [-229, -79, 10, 10], [229, -79, 10, 10]], F - 3, C, 3);
    for (const s of [-1, 1]) { const p = side(s, D, H, W / 2 + .1, F - D / 2), f = y => s > 0 ? y : D - y; dotscrew(p, [[128, 7], [308, 7], [470, 7], [300, 27], [460, 27], [55, 137], [147, 137], [245, 137], [300, 192], [460, 192]].map(([x, y]) => [f(x), y]), 2); p.many(null, [f(110)].map(x => [x, 118]), [{ ...S(b.rbox(34, 150, .6, 7, pl('#8b8c8e'), .1)), flat: 1 }]); }
    dotscrew(b.panel(null, 'top', W, 497, 1, 0, H / 2 + .2, F - 248.5), [[8, 490], [145, 490], [284, 490], [421, 490], [158, 387], [292, 303], [158, 53], [293, 26]], 2.2);
    /* front cover */
    const cz = F, q = 483.7 / 1327, bz = b.panel(null, 'left', 483.7, H, q, 0, 0, cz), BK = '#26272a', M = (id2, m, x, y, z = 0) => bz.many(id2, [[x - 88, y - 25]], [S(m)], { z, zoom: 14 });
    M('e-bezel', b.rbox(483.7, H, 22, 5, pl(BK), 1.2), 751.5, 325);
    M('e-bezel', b.frame(1155 * q, 305 * q, 16, 5, 4, pl('#2c2d30')), 752, 197, 22);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) for (const v of [-1, 1]) { const m = b.shapeMesh([[-10, 0], [8, 0], [13, 26], [13, 50], [-10, 50], [-10, 22]].map(([x, y]) => [x * s, y * v]).slice()[v * s > 0 ? 'slice' : 'reverse'](), 13, pl('#222326')); bz.put(m, 751.5 - 88 + s * (500 - i * 61), 193 - 25, 22); }
    M('e-bezel', b.extrude(b.shape([[-57, -10], [-44, -22], [44, -22], [57, -10], [57, 12], [44, 24], [-44, 24], [-57, 12]]), 17, pl('#2b2c2f'), 1), 752, 197, 22);
    M('e-bezel', b.extrude(b.shape([[-120, 20], [120, 20], [140, -4], [90, -4], [84, 10], [-84, 10], [-90, -4], [-140, -4]]), 8, pl('#303135'), .6), 752, 420, 22);
    M('e-bezel', b.shapeMesh([[-130, -34], [130, -34], [92, 24], [-92, 24]], 1.5, pl('#1c1d1f')), 752, 520, 22);
    M('e-bezel', b.rbox(47, 72, 4, 4, pl('#1b1c1e'), .6), 268, 480, 22);
    bz.print(1, 1, 1326, 599, BK, () => { }, 1); 
    for (const x of [122, 1385]) for (const y of [55, 592]) bz.many('e-bezel', [[x - 88, y - 25]], thumb(6.4), { z: 22, zoom: 14 });
    for (const s of [-1, 1]) { const x = s * 233.5, y = v => H / 2 - (v - 25) * q; for (const v of [137, 515]) at(b.rbox(17, 28, 18.4, 2.5, pl('#3a3a3d'), .8), s * 233.3, y(v), cz + 22); scene.add(b.bar([[x, y(200), cz + 20], [x, y(200), cz + 38], [x, y(452), cz + 38], [x, y(452), cz + 20]], 2.6, metal('#cbbfb4', .25), 6)); }
    bz.many(null, [[752 - 88, 338 - 25]], [], {}); bz.put(k.text('VENUE | E6L', { h: 5.4 * U, color: '#8f9094' }), 752 - 88, 338 - 25, 24.2); bz.put(b.rbox(46, 13, 2, 2, pl('#1b1c1e'), .3), 752 - 88, 338 - 25, 22);
    bz.many('e-status', [[245 - 88, 428 - 25], [245 - 88, 442 - 25]], [S(b.box(4.6, 2.4, 1, pl('#7fae1f')))], { z: 26, zoom: 6 }); [428, 442].forEach(y => bz.lit('e-status', 245 - 88, y - 25, '#b7f23a', 4.4, 2.2, 27.2));
    bz.one('e-shut', 245 - 88, 457 - 25, [S(b.cyl(1.9, 2.2, pl('#3a3b3e')))], { z: 26, zoom: 6, press: .02 }); [['STATUS', 428], ['SYSTEM', 442], ['SHUTDOWN', 457]].forEach(([a, y]) => bz.put(k.text(a, { h: 1.7 * U, color: '#a9aaad' }), 229 - 88, y - 25, 26.2));
    bz.many('e-usbf', [[276 - 88, 421 - 25], [276 - 88, 453 - 25]], b.usbA(), { z: 26, zoom: 6 }); bz.many(null, [[312 - 88, 435 - 25]], [S(b.cyl(3.6, 3, metal('#a9a9a9', .4)))], { z: 26 });
    /* rear */
    const r = b.panel(null, 'right', 483.7, H, 483.7 / 1792, 0, 0, F - D), P = (x, y) => [x - 193, y - 95], g0 = '#6d6e71', PN = '#a3a4a6', DK = '#3b3c3e';
    r.print(...P(325, 96), ...P(1852, 904), PN, (g, L) => {
      const X = x => x - 193, Y = y => y - 95, grid = (x0, x1, y0, y1) => { for (let x = x0; x <= x1; x += 18.6) for (let y = y0; y <= y1; y += 17.5) L.area(X(x), Y(y), X(x + 15), Y(y + 14), g0, .5); };
      grid(778, 890, 105, 480); grid(1354, 1835, 105, 490); grid(778, 1010, 805, 865); grid(1354, 1395, 505, 705); grid(1792, 1836, 505, 865); grid(1250, 1310, 805, 865);
      const clearA = (x0, y0, x1, y1) => L.area(X(x0), Y(y0), X(x1), Y(y1), PN, 0);
      clearA(778, 105, 828, 155); clearA(790, 225, 830, 343); clearA(850, 262, 880, 306); clearA(792, 402, 882, 432); clearA(850, 135, 935, 170); clearA(1058, 805, 1130, 865); clearA(1528, 468, 1648, 505);
      for (const [x, y] of [[1386, 116], [1482, 116], [1705, 116], [1755, 197], [1387, 260], [1387, 391], [1755, 384], [1482, 460], [1703, 460], [1387, 529], [1387, 671]]) { clearA(x - 14, y - 14, x + 14, y + 14); L.dot(X(x), Y(y), 11, g0); }
      const pill = (a, x, y, w, h = 21, z = 12) => { L.area(X(x - w / 2), Y(y - h / 2), X(x + w / 2), Y(y + h / 2), DK, h / 2); L.t(a, X(x), Y(y) + .5, z); };
      pill('MASTER 1', 838, 417, 82); pill('EXPANSION', 1588, 486, 114, 32, 14); pill('UTIL', 838, 679, 54); pill('WORD CLOCK', 1256, 784, 110); pill('IN', 1394, 733, 36, 19); pill('OUT', 1394, 856, 36, 19); L.area(X(816), Y(745), X(860), Y(764), DK, 9); L.usb(X(838), Y(754.5), 10);
      L.area(X(794), Y(227), X(828), Y(341), DK, 16); L.rot('NETWORK', X(811), Y(284), 14, L.W, -Math.PI / 2);
      for (const [a, x, y] of [[3, 865, 152], [2, 865, 284], [6, 936, 519], [7, 936, 595], [8, 936, 670], [1, 1822, 533], [2, 1822, 609], [3, 1822, 685], [4, 1822, 760], [5, 1822, 836]]) { L.dot(X(x), Y(y), 13.5, DK); L.t(a, X(x), Y(y) + .5, 13); }
      L.line(X(778), Y(490), X(896), Y(660), 9, 2.4); g.strokeStyle = '#222'; g.lineWidth = L.s; g.beginPath(); g.moveTo(L.X(X(757)), 0); g.lineTo(L.X(X(757)), 1e4); g.stroke();
      L.rot('A', X(507), Y(802), 26, '#1c1c1c', -Math.PI / 2); L.rot('B', X(624), Y(802), 26, '#1c1c1c', -Math.PI / 2); for (const x of [566, 684]) { L.t('100-240 VAC 50/60Hz', X(x), Y(744), 6.4, '#1c1c1c'); L.t('10A', X(x), Y(735), 6.4, '#1c1c1c'); }
    }, 8);
    const mm = 1792 / 483.7;                                                    /* picture units per mm */
    /* fan and supply modules */
    const holes = (w, h) => { const o = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 13; i++) { const x = (i - 6) * 7 + (j % 2 ? 3.5 : 0), y = (j - 4) * 5.4; if (Math.abs(x) < w / 2 - 4 && Math.abs(y) < h / 2 - 3) o.push([x, y]); } return { ...S({ geometry: b.join(o.map(([x, y]) => b.cyl(1.9, .1, pl('#333')).geometry.translate(x * U, y * U, 0))), material: pl('#38393b') }, 3), flat: 1 }; };
    r.many('e-psu', [P(537, 222), P(537, 422), P(535, 622)], [S(b.rbox(107, 52, 3, 1, pl(PN), .3)), holes(96, 50)], { zoom: 7 });
    for (const y of [222, 422]) { const [x, yy] = P(515, y), c = r.P(x, yy), m = b.bar([[-32, 0, 2], [-32, 0, 29], [32, 0, 29], [32, 0, 2]], 4.4, pl('#1d1d1e'), 8); m.position.set(c[0], c[1], 0); r.f.add(m); k.part('e-psu', m, { zoom: 7 }); }
    r.led('e-psu', [P(601, 279), P(601, 479)], '#9a9da0', 0, 2.4); r.many(null, [P(717, 222), P(717, 422), P(717, 625)], thumb(5), { z: 3 });
    /* power */
    r.one('e-pwr', ...P(419, 802), [S(b.frame(29, 21, 1.6, 1.4, 1, pl('#121212'))), S(b.rbox(26.4, 18.4, 3.4, .8, pl('#1d1d1d'), .8)), { ...S(b.box(.6, 4.6, .1, pl('#f0f0ee')), 3.5, -7.6), flat: 1 }, { ...S(b.ring(2.6, 2.1, .1, pl('#f0f0ee')), 3.5, 7.2), flat: 1 }], { ...SK, press: 1 });
    r.one('e-aca', ...P(566, 802), move(b.iec(1), 0), SK); r.one('e-acb', ...P(684, 802), move(b.iec(1), 0), SK);
    /* network card and covers of slots 2 and 3 */
    r.many('e-net23', [P(1137, 151), P(1137, 282)], [S(b.rbox(107.6, 29.6, 2, .6, pl('#87888b'), .2)), { ...S({ geometry: b.join(Array.from({ length: 21 * 5 }, (_, i) => b.box(2.9, 2.9, .1, pl('#444')).geometry.translate((i % 21 - 10) * 5 * U, (Math.floor(i / 21) - 2) * 5.6 * U, 0))), material: pl('#4b4c4f') }, 2), flat: 1 }], { zoom: 7 }); r.many(null, [P(914, 153), P(914, 416)], thumb(4), {});
    r.one('e-avb', ...P(1138, 417), [S(b.rbox(108, 29.6, 2.2, .6, pl('#77787c'), .2))], { zoom: 6 });
    const c2 = b.panel(null, 'right', 483.7, H, 483.7 / 1792, 0, 0, F - D - 2.4); c2.print(...P(940, 366), ...P(1337, 470), '#77787c', (g, L) => { const T2 = (a, x, y, z = 7.4, c = '#1b1b1b') => L.t(a, ...P(x, y), z, c); L.area(...P(1093, 366), ...P(1164, 395), DK, 13); T2('AVB-192', 1128, 381, 14, L.W); for (const [x, y] of [[974, 372], [1203, 372], [1091, 404], [1145, 404]]) T2('ACT', x, y); for (const [x, y] of [[1057, 372], [1286, 372], [1114, 404], [1167, 404]]) T2('SIG', x, y); for (const [a, x] of [['A', 966], ['B', 1293]]) { L.dot(...P(x, 451), 13, DK); T2(a, x, 452, 13, L.W); } }, 8);
    c2.one('e-neta', ...P(1015, 417), eth(0), SK); c2.one('e-netb', ...P(1244, 417), eth(0), SK); c2.many('e-sfp', [P(1103, 460), P(1157, 460)], move(sfp(0), 0).slice(0, 2), SK); led(c2, 'e-avb', [[989, 372], [1041, 372], [1217, 372], [1270, 372], [1092, 419], [1114, 419], [1145, 419], [1167, 419]].map(a => P(...a)), '#5a5b5e', 0, .9);
    r.many(null, [P(1343, 154), P(1343, 285), P(1343, 417)], [S(b.rbox(4, 16, 9, 1, pl('#8f9093'), .4))]);
    /* option slots */
    r.many('e-exp', [[1164, 518], [1164, 594], [1164, 670], [1591, 533], [1591, 609], [1591, 685], [1591, 760], [1591, 836]].map(a => P(...a)), [S(b.rbox(88, 13.6, 1.4, .4, pl('#b4b5b7'), .2)), ...[-28, 28].flatMap(x => [{ ...S(b.box(5, 1.4, .1, pl('#444')), 1.42, x), flat: 1 }, { ...S(b.box(1.4, 5, .1, pl('#444')), 1.42, x), flat: 1 }])], { zoom: 8 });
    r.many(null, [[984, 518], [984, 594], [984, 670], [1773, 533], [1773, 609], [1773, 685], [1773, 760], [1773, 836]].map(a => P(...a)), thumb(3.8));
    r.one('e-util', ...P(836, 541), b.rj45(0), SK); r.one('e-vga', ...P(838, 634), [S(b.shapeMesh([[-9.6, 4.6], [9.6, 4.6], [8.2, -4.6], [-8.2, -4.6]], 5, pl('#4a4b4e'))), { ...S({ geometry: b.join(Array.from({ length: 15 }, (_, i) => b.cyl(.6, .1, pl('#111')).geometry.translate(((i % 5 - 2) * 3 + (Math.floor(i / 5) == 1 ? 1 : 0)) * U, (1 - Math.floor(i / 5)) * 2.5 * U, 0))), material: pl('#0b0b0b') }, 5.02), flat: 1 }], SK);
    r.many('e-usbr', [P(838, 728), P(838, 785)], b.usbA(), SK); r.screws([[789, 501], [885, 566], [789, 634], [885, 634], [789, 728], [885, 728], [789, 785], [885, 785]].map(a => P(...a)), 2.4, '#2a2a2a'); r.one('e-wcin', ...P(1346, 759), bnc(), SK); r.one('e-wcout', ...P(1346, 829), bnc(), SK);
    { const c = r.P(...P(1111, 738)), m = b.bar([[-42, 0, 0], [-42, 0, 28], [42, 0, 28], [42, 0, 0]], 4.4, pl('#77787b'), 8); m.position.set(c[0], c[1], 0); r.f.add(m); } r.many(null, [[797, 127], [1080, 847], [1199, 847]].map(a => P(...a)), [S(b.cyl(5.2, 6, pl('#808184'))), { ...S(b.box(9, .8, .1, pl('#333')), 6.02), flat: 1 }]);
  }

  function s64() {
    const W = 430.9, H = 444.5, D = 309.8, C = '#3f4042', q = 482.6 / 728, Z = D / 2; at(b.box(W, H, D, pl(C)), 0, 0, 0);
    const p = b.panel(null, 'left', 482.6, H, q, 0, 0, Z), X = x => x - 448, Y = y => (y - 383) * 1.0066, P = (x, y) => [X(x), Y(y)];
    for (const s of [-1, 1]) { const m = b.extrude(b.shape([[-13, -H / 2], [13, -H / 2], [13, H / 2], [-13, H / 2]], [460, 642, 794, 976].map(y => b.slot(-s * 5.5 + s * 5.5 * 2 - s * 5, H / 2 - Y(y) * q, 16, 6.4))), 3, pl(C), .3); at(m, s * 228.3, 0, Z - 3);
      const e = side(s, D, H, W / 2 + 2.2), f = x => s > 0 ? x : D - x; at(b.box(2, H, 78, pl('#434446')), s * (W / 2 + 1), 0, Z - 39); e.screws([[15, 25], [40, 25], [66, 25], [15, 347], [40, 347], [66, 347], [15, 419], [40, 419], [66, 419]].map(([a, y]) => [f(a), y]), 3.4); side(s, D, H, W / 2).screws([[245, 25], [295, 25], [295, 98], [274, 53], [274, 168], [295, 180], [295, 264], [245, 347], [295, 347], [245, 419], [295, 419], [117, 347]].map(([a, y]) => [f(a), y]), 2.4); }
    const IN = [512, 559.3, 606.7, 654, 701.6, 749.6], FREE = [796, 842.5, 937, 984, 1031], ROW = Array.from({ length: 8 }, (_, i) => 487 + i * 54.8), LT = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M'], LX = [512, 559.3, 606.7, 654, 701.6, 749.6, 796, 842.5, 890, 937, 984, 1031], GR = '#85888b', CD = '#343537';
    p.print(...P(488, 384), ...P(1136, 1048), C, (g, L) => {
      for (let i = 0; i < 64; i++) L.area(X(518 + i * 9.27), Y(392), X(522.4 + i * 9.27), Y(422), '#0a0a0a', 2);
      L.area(X(490), Y(432), X(1134), Y(921), CD, 1); L.area(X(867), Y(433), X(913), Y(917), GR, 1);
      for (const x of [535.5, 583, 630.5, 678, 725.5, 772.5, 819, 866, 913, 960.5, 1007.5, 1054]) L.wire([[X(x), Y(433)], [X(x), Y(918)]], .9, '#0c0c0c');
      ROW.forEach((y, i) => { for (const x of IN) { L.t('SIG', X(x - 14), Y(y - 28.5), 5.6); L.t('+48V', X(x + 14), Y(y - 28.5), 5.2); L.dot(X(x + 13.5), Y(y - 21), 4.6); L.t(i + 1, X(x + 13.5), Y(y - 20.8), 6, '#111'); } L.t('SIG', X(873.5), Y(y - 28.5), 5.6, '#222'); L.t('MUTE', X(903), Y(y - 28.5), 5.2, '#222'); L.dot(X(903.5), Y(y - 21), 4.6, '#444'); L.t(i + 1, X(903.5), Y(y - 20.8), 6); });
      for (const x of IN) L.t('INPUT\nSRI-192', X(x), Y(891), 5.6); L.t('OUTPUT\nSRO-192', X(890), Y(891), 5.6, '#222');
      LT.forEach((a, i) => roundTag(L, a, X(LX[i] + 1), Y(939), 7.4, 7.6)); L.t('AVID', X(556), Y(988), 27, '#f2f2f0'); L.t('Stage 64', X(1077), Y(987), 19);
      const box = (a, y0, c, y1, col, r = 8) => L.area(X(a), Y(y0), X(c), Y(y1), col, r), T1 = (a, x, y, z, c = '#2c2d2f') => L.t(a, X(x), Y(y), z, c);
      box(1057, 459, 1128, 548, GR); T1('STATUS', 1085, 465.5, 7); T1('FAULT', 1112, 465.5, 7); T1('BACK', 1066, 513.5, 5.4); T1('SOLO', 1066, 543.5, 5.4);
      L.line(X(1057), Y(550), X(1128), Y(562), 5, .7); T1('HEADPHONES', 1092.5, 556.2, 7, L.W); box(1057, 563.5, 1128, 625, GR, 4); L.line(X(1057), Y(627.5), X(1128), Y(725), 8, .7);
      T1('WORD CLOCK', 1085, 632, 7, L.W); T1('IN', 1072, 640, 6, L.W); T1('OUT', 1095, 640, 6, L.W); T1('MADI', 1084, 681.5, 7, L.W); T1('OUT 1', 1072, 689.7, 6, L.W); T1('OUT 2', 1095, 689.7, 6, L.W);
      box(1057, 728, 1128, 803.5, GR); box(1057, 806, 1128, 880, GR); L.line(X(1057), Y(881.5), X(1128), Y(893.5), 5, .7); T1('NETWORK', 1092.5, 887.8, 7.4, L.W);
      for (const [a, y] of [['B', 736], ['A', 871.5]]) { L.dot(X(1120), Y(y), 5.3, '#444'); T1(a, 1120, y + .3, 7.4, L.W); } for (const [a, y] of [['SIG', 748], ['ACT', 769], ['SIG', 840], ['ACT', 861]]) T1(a, 1070, y, 4.8); for (const [a, y] of [['SIG', 790], ['ACT', 799], ['SIG', 811.5], ['ACT', 820]]) T1(a, 1090, y, 4.8);
    }, 9);
    p.many('a-in', IN.flatMap(x => ROW.map(y => P(x, y))), b.xlrF(), SK); p.many('a-out', ROW.map(y => P(890, y)), b.xlrM({ up: 1 }), SK);
    led(p, 'a-inled', IN.flatMap(x => ROW.flatMap(y => [P(x - 5, y - 28.5), P(x + 5, y - 28.5)])), '#2d2f30', 0, 1.1); led(p, 'a-outled', ROW.flatMap(y => [P(885, y - 28.5), P(894.5, y - 28.5)]), '#2d2f30', 0, 1.1);
    p.many('a-free', FREE.map(x => P(x, 675)), [S(b.rbox(29, 318, 1.4, .6, pl('#3f4042'), .3))], { zoom: 12 });
    p.many(null, [...IN, 890].flatMap(x => [P(x, 440.5), P(x, 908)]), thumb(4)); p.screws([...FREE.flatMap(x => [P(x, 440.5), P(x, 908)])], 2.6); p.many(null, [P(1062, 440.5), P(1127, 440.5), P(1062, 908), P(1127, 908)], thumb(4)); p.screws([P(502, 407), P(1122, 407), P(502, 942), P(1122, 942), P(502, 1033), P(1122, 1033)], 3);
    led(p, 'a-status', [P(1084.5, 474)], '#49e06a', 1, 1.6); led(p, 'a-status', [P(1111.5, 474)], '#5a1d1a', 0, 1.6);
    const win = b.rbox(33, 20.4, .8, .5, pl('#050505'), .1); p.put(win, ...P(1098.5, 499.5)); k.part('a-disp', win, { zoom: 4 });
    const sc = k.screen(31.6 * U, 19 * U, 632, (g, w, h) => { g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffee00'; g.fillRect(8, 8, w - 16, 84); g.font = '60px Arial,sans-serif'; g.textBaseline = 'middle'; g.fillStyle = '#111'; g.fillText('HOME', 34, 52); g.fillStyle = '#ffee00'; [['<Stage 64>', '96k', 150], ['Net OK', 'Mon On', 238], ['HW OK', 'MADI On', 326]].forEach(([a, c, y], i) => { g.textAlign = 'left'; g.fillText(a, 24, y); if (i) { g.textAlign = 'right'; g.fillText(c, w - 24, y); } else g.fillText(c, 360, y); }); g.textAlign = 'left'; }); p.put(sc, ...P(1098.5, 499.5), 1); sc.userData.part = 'a-disp';
    p.one('a-back', ...P(1066, 503.5), b.key(7.4, 7.4, '#3a3b3d', 2.4), { zoom: 4, press: .02 }); p.one('a-solo', ...P(1066, 533.5), b.key(7.4, 7.4, '#3a3b3d', 2.4), { zoom: 4, press: .02 }); led(p, null, [P(1066, 492.5)], '#54575a', 0, 1.2); led(p, 'a-solo', [P(1066, 522.5)], '#54575a', 0, 1.2);
    p.one('a-sel', ...P(1098.5, 532), b.cap(6, 5.2, 13, null, '#2a2a2b'), { zoom: 4, turn: 1 }); p.one('a-hp', ...P(1098.5, 576), b.cap(6, 5.2, 13, null, '#2a2a2b'), { zoom: 4, turn: 1 }); p.one('a-hp', ...P(1098.5, 607), b.trs(), { zoom: 4 });
    p.one('a-wcin', ...P(1072, 656.3), bnc(), SK); p.one('a-wcout', ...P(1096.3, 656.3), bnc(), SK); p.many('a-madi', [P(1072, 703.4), P(1096.3, 703.4)], bnc(), SK);
    p.one('a-netb', ...P(1098, 758.5), eth(1), SK); p.one('a-neta', ...P(1098, 850), eth(1), SK); p.many('a-sfp', [P(1109.7, 794), P(1109.7, 816)], sfp(1), SK); led(p, null, [[1077, 748], [1077, 769], [1077, 840], [1077, 861], [1097, 790], [1097, 799], [1097, 811.5], [1097, 820]].map(a => P(...a)), '#232425', 0, .8);
  }

  /* Stage 48, after the photo in the System Guide v7.2 p. 19; size p. 446 */
  function s48() {
    const W = 430, H = 354, D = 500.7, C = '#3a3b3d', q = 482.6 / 1617, Z = D / 2, X = x => x - 35, Y = y => (y - 34) * 1.004, P = (x, y) => [X(x), Y(y)]; at(b.box(W, H, D, pl(C)), 0, 0, 0);
    const p = b.panel(null, 'left', 482.6, H, q, 0, 0, Z), my = y => H / 2 - Y(y) * q;
    for (const s of [-1, 1]) { const o = round(482.6, H, 13).filter(([x]) => x * s > 0), c = s > 0 ? [...o, [214, H / 2], [214, -H / 2]] : [...o, [-214, -H / 2], [-214, H / 2]]; at(b.extrude(b.shape(c, [160, 500, 750, 1089].map(y => b.slot(s * 231.5, my(y), 12, 7))), 3, pl('#2f3032'), .4), 0, 0, Z - 3); }
    const COL = Array.from({ length: 8 }, (_, i) => 330 + i * 122.8), RI = [194, 298, 402, 506, 608, 711], RO = [814, 917, 1021], GR = '#96979a', LG = '#a9aaac', CD = '#303133', N = '#8f9093';
    p.print(...P(124, 36), ...P(1564, 1212), C, (g, L) => {
      const bars = (x0, x1, y0, y1) => { for (let x = x0; x <= x1; x += 20.7) L.area(X(x - 5), Y(y0), X(x + 5), Y(y1), '#080808', 5); };
      bars(188, 1503, 47, 94); bars(188, 547, 1140, 1186); bars(607, 1090, 1140, 1186); bars(1142, 1503, 1140, 1186); L.wire([[X(180), Y(105)], [X(1510), Y(105)]], 2, '#1b1b1c');
      L.area(X(197), Y(147), X(1261), Y(763), LG, 14); L.area(X(219), Y(166), X(253), Y(743), CD, 2); L.area(X(253), Y(149), X(1239), Y(762), CD, 0); L.area(X(253), Y(763), X(1239), Y(1069), GR, 0);
      L.line(X(198), Y(767), X(1261), Y(1068), 12, 1.4); L.area(X(253), Y(764), X(1239), Y(1069), GR, 0); L.wire([[X(218), Y(784)], [X(250), Y(784)]], 1.4, '#8d8e90'); L.wire([[X(218), Y(784)], [X(218), Y(1050)]], 1.4, '#8d8e90'); L.wire([[X(218), Y(1050)], [X(250), Y(1050)]], 1.4, '#8d8e90');
      const v = (a, x, y, r, c) => L.rot(a, X(x), Y(y), 11, c, r * Math.PI / 2); v('INPUTS', 208, 454, -1, '#2a2a2b'); v('INPUTS', 1250, 454, 1, '#2a2a2b'); v('OUTPUTS', 208, 912, -1, '#bdbdbd'); v('OUTPUTS', 1250, 912, 1, '#bdbdbd');
      RI.forEach((y, j) => COL.forEach((x, i) => { L.dot(X(x - 42), Y(y - 33), 11, '#f2f2f0'); L.t(j * 8 + i + 1, X(x - 42), Y(y - 32.5), 12, '#111'); }));
      RO.forEach((y, j) => COL.forEach((x, i) => { L.dot(X(x - 40), Y(y - 34), 9.5, '#3a3a3c'); L.t(j * 8 + i + 1, X(x - 40), Y(y - 33.5), 10.5); L.area(X(x - 68), Y(y - 12), X(x - 51), Y(y + 22), '#2b2b2d', 6); }));
      L.t('AVID', X(1410), Y(252), 66, '#f2f2f0'); L.t('Stage 48', X(1410), Y(331), 42); L.t('STATUS', X(1358), Y(419), 11.5); L.t('FAULT', X(1460), Y(419), 11.5); L.t('MADI', X(1409), Y(471), 13); L.t('OUT 1', X(1371), Y(493), 10.5); L.t('OUT 2', X(1446), Y(493), 10.5);
      L.area(X(1347), Y(676), X(1472), Y(1060), '#262628', 10); L.area(X(1355), Y(684), X(1464), Y(704), N, 9); L.t('NETWORK', X(1410), Y(694), 12, '#222'); L.area(X(1355), Y(709), X(1464), Y(1052), N, 12); L.wire([[X(1355), Y(880)], [X(1406), Y(880)]], 5, '#262628');
      for (const [a, x, y] of [['B', 1448, 725], ['A', 1448, 1036], ['B', 1370, 861], ['A', 1370, 898]]) { L.dot(X(x), Y(y), 10, '#333'); L.t(a, X(x), Y(y) + 1, 12); }
    }, 9);
    p.many('f-in', RI.flatMap(y => COL.map(x => P(x, y))), turn(b.xlrF(), 1), SK); p.many('f-out', RO.flatMap(y => COL.map(x => P(x, y))), turn(b.xlrM(), 1), SK);
    led(p, null, [...RI.flatMap(y => COL.flatMap(x => [P(x - 60, y + 3), P(x - 60, y + 21)])), ...RO.flatMap(y => COL.flatMap(x => [P(x - 59.5, y - 3), P(x - 59.5, y + 13)]))], '#1d1e1f', 0, 1.3);
    p.screws([[157, 69], [1531, 68], [157, 138], [1531, 138], [575, 124], [1113, 124], [157, 508], [1531, 508], [160, 956], [1528, 954], [160, 1170], [1528, 1170], [575, 1184], [1113, 1184], [1409, 648], [1409, 1096], [1277, 399], [1277, 813], [232, 402], [232, 813]].map(a => P(...a)), 2.8);
    led(p, 'f-status', [P(1358, 437)], '#b9f23a', 1, 1.5); led(p, 'f-status', [P(1460, 437)], '#5a1d1a', 0, 1.5); p.many('f-madi', [P(1371, 538), P(1446, 538)], bnc(), SK);
    p.one('f-netb', ...P(1411, 778), eth(1), SK); p.one('f-neta', ...P(1411, 981), eth(1), SK); p.many('f-sfp', [P(1437, 856), P(1437, 904)], sfp(1), SK); led(p, null, [845, 864, 893, 912].map(y => P(1406, y)), '#232425', 0, .8);
  }

  function s32() {
    const W = 430, H = 221, D = 448, C = '#3f4042', q = 482.6 / 1736, Z = D / 2, X = x => x - 10, Y = y => y - 8 + .0, P = (x, y) => [X(x), Y(y)]; at(b.box(W, H, D, pl(C)), 0, 0, 0);
    const p = b.panel(null, 'left', 482.6, H, q, 0, 0, Z);
    { const my = y => H / 2 - Y(y) * q; for (const s of [-1, 1]) { const o = round(482.6, H, 11).filter(([x]) => x * s > 0), c = s > 0 ? [...o, [214, H / 2], [214, -H / 2]] : [...o, [-214, -H / 2], [-214, H / 2]]; at(b.extrude(b.shape(c, [146, 666].map(y => b.slot(s * 228, my(y), 14, 6.4))), 3, pl(C), .3), 0, 0, Z - 3);
      const e = side(s, D, H, W / 2 + .1), f = x => s > 0 ? x : D - x; at(b.box(2, H, 76, pl('#434446')), s * (W / 2 + 1), 0, Z - 38); side(s, D, H, W / 2 + 2.2).screws([[18, 20], [18, 71], [18, 151], [18, 201], [43, 20], [43, 201], [69, 20], [69, 201]].map(([a, y]) => [f(a), y]), 3.2);
      for (const y0 of [58, 90, 121, 153]) e.many(null, Array.from({ length: 26 }, (_, i) => [f(118 + i * 4.6), y0 + (i % 2 ? 5.4 : 0)]), [{ ...S(b.cyl(2.5, .3, pl('#060606'))), flat: 1 }]); e.screws([[262, 32], [262, 62], [380, 20], [380, 201], [405, 20], [405, 201], [430, 20], [430, 71], [430, 151], [430, 201]].map(([a, y]) => [f(a), y]), 2.2); } }
    b.panel(null, 'top', W, D, 1, 0, H / 2 + .1, 0).screws([[11, 13], [419, 13], [11, 118], [419, 118], [11, 223], [419, 223], [11, 328], [419, 328], [11, 434], [419, 434], [53, 175], [169, 175], [320, 175], [369, 185], [399, 185], [48, 328], [48, 348], [343, 348]], 2.6);
    const COL = Array.from({ length: 8 }, (_, i) => 333 + i * 130.2), ROW = [197, 306, 416, 526], GR = '#a3a5a7', CD = '#303133', N = '#8b8d90';
    p.print(...P(115, 10), ...P(1646, 804), C, (g, L) => {
      for (let i = 0; i < 66; i++) { L.area(X(180 + i * 21.4), Y(32), X(191 + i * 21.4), Y(87), '#090909', 5); L.area(X(180 + i * 21.4), Y(728), X(191 + i * 21.4), Y(782), '#090909', 5); }
      L.area(X(206), Y(140), X(1358), Y(583), CD, 2); L.area(X(208), Y(474), X(1356), Y(580), GR, 2); for (const y of [251, 361, 471]) L.wire([[X(208), Y(y)], [X(1356), Y(y)]], 2, '#0b0b0b');
      ['A', 'B', 'C', 'D'].forEach((a, i) => roundTag(L, a, X(159), Y(ROW[i] + 1), 16, 17));
      ROW.forEach((y, j) => { const c = j == 3 ? '#1d1d1e' : L.W; COL.forEach((x, i) => { L.rot(j == 3 ? 'MUTE' : '+48V', X(x - 83), Y(y - 14), 10, c, -Math.PI / 2); L.rot('SIG', X(x - 83), Y(y + 18), 10, c, -Math.PI / 2); L.dot(X(x - 38), Y(y - 38), 9, j == 3 ? '#333' : '#f2f2f0'); L.rot(i + 1, X(x - 38), Y(y - 38), 12, j == 3 ? L.W : '#111', -Math.PI / 2); }); L.rot(j == 3 ? 'OUTPUT\nSRO-192'.split('\n')[0] : 'INPUT', X(1302), Y(y), 11, c, -Math.PI / 2); });
      L.t('AVID', X(314), Y(660), 62, '#f2f2f0'); L.t('Stage 32', X(567), Y(662), 46);
      L.area(X(1155), Y(601), X(1255), Y(717), '#e8e8e6', 9); L.t('MADI OUT', X(1205), Y(613), 13, '#222'); L.area(X(1285), Y(619), X(1349), Y(700), '#e8e8e6', 9); L.t('STATUS', X(1317), Y(631), 12, '#222'); L.t('FAULT', X(1317), Y(667), 12, '#222');
      L.area(X(1384), Y(158), X(1575), Y(718), CD, 10); L.line(X(1384), Y(158), X(1575), Y(718), 10, 1.5); L.area(X(1423), Y(262), X(1539), Y(630), N, 10); L.wire([[X(1423), Y(446)], [X(1476), Y(446)]], 3, CD); L.t('NETWORK', X(1481), Y(248), 15);
      for (const [a, y] of [['B', 279], ['A', 612]]) { L.dot(X(1522), Y(y), 12, '#333'); L.t(a, X(1522), Y(y) + 1, 16); } for (const [a, y] of [['SIG', 410], ['ACT', 431], ['SIG', 461], ['ACT', 482]]) L.t(a, X(1462), Y(y), 9.5, '#1d1d1e'); for (const [a, y] of [['SIG', 290], ['ACT', 385], ['SIG', 509], ['ACT', 604]]) L.t(a, X(1440), Y(y), 9.5, '#1d1d1e');
    }, 9);
    p.many('b-in', ROW.slice(0, 3).flatMap(y => COL.map(x => P(x, y))), turn(b.xlrF(), 1), SK); p.many('b-out', COL.map(x => P(x, ROW[3])), turn(b.xlrM(), 1), SK);
    led(p, 'b-inled', ROW.slice(0, 3).flatMap(y => COL.flatMap(x => [P(x - 62, y - 9), P(x - 62, y + 9)])), '#2d2f30', 0, 1.2); led(p, 'b-outled', COL.flatMap(x => [P(x - 62, ROW[3] - 9), P(x - 62, ROW[3] + 9)]), '#2d2f30', 0, 1.2);
    p.many(null, ROW.flatMap(y => [P(228, y), P(1335, y)]), thumb(4)); p.many(null, [P(1479, 192), P(1479, 688)], thumb(5)); p.screws([[153, 50], [1607, 50], [153, 139], [1607, 139], [153, 674], [1607, 674], [153, 763], [1607, 763]].map(a => P(...a)), 2.8);
    p.one('b-madi', ...P(1205, 664), bnc(), SK); led(p, 'b-status', [P(1317, 647)], '#49e06a', 1, 1.5); led(p, 'b-status', [P(1317, 682)], '#5a1d1a', 0, 1.5);
    p.one('b-netb', ...P(1485, 337), eth(1), SK); p.one('b-neta', ...P(1485, 556), eth(1), SK); p.many('b-sfp', [P(1509, 419), P(1509, 472)], sfp(1), SK); led(p, null, [[1477, 410], [1477, 431], [1477, 461], [1477, 482]].map(a => P(...a)), '#232425', 0, .8);
  }

  function s16() {
    const W = 396, H = 175.2, D = 201, C = '#232224', q = 483 / 1718, Z = D / 2, X = x => x - 15, Y = y => (y - 840) * .993, P = (x, y) => [X(x), Y(y)]; at(b.box(W - 60, H - 4, D - 6, pl(C)), 0, 0, 0);
    /* ribbed end blocks */
    for (const s of [-1, 1]) { at(b.box(47, H - 3, D - 4, pl('#1c1b1d')), s * 172, 0, 0); at(b.rbox(48.6, H, 52, 3, pl('#28272a'), 1), s * 172, 0, Z - 52); for (let i = 0; i < 36; i++) at(b.rbox(49, H, 2.4, 3, pl('#28272a'), .3), s * 172, 0, -Z + 2 + i * 4); }
    const p = b.panel(null, 'left', 483, H, q, 0, 0, Z);
    /* ears */
    for (const s of [-1, 1]) { const my = y => H / 2 - Y(y) * q, mx = x => (X(x) * q - 241.5) * (s > 0 ? 1 : 1), o = round(483, H, 9).filter(([x]) => x * s > 0), c = s > 0 ? [...o, [178, H / 2], [172, H / 2 - 22], [172, -H / 2 + 22], [178, -H / 2]] : [...o, [-178, -H / 2], [-172, -H / 2 + 22], [-172, H / 2 - 22], [-178, H / 2]], x0 = s > 0 ? 1512 : 88, x1 = s > 0 ? 1662 : 238, w = (x1 - x0) * q, hh = (1367 - 941) * q, h = new T.Path(round(w, hh, 5).map(([x, y]) => new T.Vector2((x + mx((x0 + x1) / 2)) * U, (y + my(1154)) * U)));
      const xh = s > 0 ? 1702 : 47; at(b.extrude(b.shape(c, [h, ...[1016, 1287].map(y => b.slot(mx(xh), my(y), 6.8, 6.6))]), 4, pl('#28272a'), .5), 0, 0, Z); k.part('c-ears', scene.children[scene.children.length - 1], { zoom: 12 }); }
    const LG = '#a6a7a9', BL = '#29282a';
    p.print(...P(380, 842), ...P(1370, 1466), BL, (g, L) => {
      L.area(X(393), Y(896), X(1361), Y(1409), LG, 16); L.area(X(445), Y(901), X(1309), Y(1126), BL, 2); L.area(X(445), Y(1247), X(764), Y(1405), BL, 8); L.area(X(990), Y(1247), X(1309), Y(1405), BL, 8); L.area(X(768), Y(1297), X(985), Y(1392), BL, 2); L.area(X(764), Y(1392), X(990), Y(1412), BL, 0);
      g.save(); g.beginPath(); g.rect(L.X(X(768)), L.Y(Y(1297)), 217 * L.s, 95 * L.s); g.clip(); for (let i = -2; i < 8; i++) { g.fillStyle = LG; g.beginPath(); const x = X(768 + i * 42), y = Y(1392); g.moveTo(L.X(x), L.Y(y)); g.lineTo(L.X(x + 80), L.Y(y - 95)); g.lineTo(L.X(x + 98), L.Y(y - 95)); g.lineTo(L.X(x + 18), L.Y(y)); g.fill(); } g.restore();
      L.t('AVID', X(875), Y(1271), 26, '#6c3f8f'); L.t('Stage 16', X(875), Y(1412), 24, '#c9c9c7');
      const D2 = '#2a2a2b', v = (a, x, y, r, z = 14, c = D2) => L.rot(a, X(x), Y(y), z, c, r * Math.PI / 2); v('INPUT', 406, 1015, -1); v('ANALOG', 424, 1015, -1); v('INPUT', 1345, 1015, 1); v('ANALOG', 1327, 1015, 1); v('OUTPUT', 406, 1189, -1); v('ANALOG', 424, 1189, -1); v('OUTPUT', 1348, 1189, 1); v('ANALOG', 1330, 1189, 1); v('OUTPUT', 406, 1334, -1); v('AES DIGITAL', 424, 1334, -1); v('NETWORK', 1333, 1328, 1);
      for (let i = 0; i < 8; i++) { const x = 502 + i * 106.7; for (const [n, y] of [[i + 1, 914], [i + 9, 1025]]) { L.dot(X(x + 36), Y(y), 9, '#c9c9c7'); L.t(n, X(x + 36), Y(y) + .5, 11, '#111'); } L.dot(X(x + 31), Y(1146), 9, '#1b1a1c'); L.t(i + 1, X(x + 31), Y(1146) + .5, 11); }
      for (const [a, x] of [['1-2', 502], ['3-4', 608]]) { L.area(X(x - 14), Y(1367), X(x + 14), Y(1385), '#c9c9c7', 8); L.t(a, X(x), Y(1376.5), 11, '#111'); } for (const [a, x] of [['A', 1084], ['B', 1207]]) { L.dot(X(x), Y(1378), 10, '#c9c9c7'); L.t(a, X(x), Y(1378.5), 12, '#111'); L.t('ACT', X(x - 41), Y(1268), 11); L.t('SIG', X(x + 43), Y(1268), 11); }
    }, 9);
    p.many('c-in', [...X8(502, 106.7, 966), ...X8(502, 106.7, 1078)].map(a => P(...a)), b.xlrF({ latchC: '#4c4b4e' }), SK); p.many('c-out', X8(502, 106.7, 1195).map(a => P(...a)), b.xlrM(), SK); p.many('c-aes', [P(502, 1318), P(608, 1318)], b.xlrM(), SK);
    p.one('c-neta', ...P(1084, 1318), eth(0), SK); p.one('c-netb', ...P(1207, 1318), eth(0), SK); led(p, null, [1066, 1110, 1184, 1233].map(x => P(x, 1268)), '#232425', 0, .8); p.screws([[395, 868], [875, 868], [1355, 868], [395, 1440], [875, 1440], [1355, 1440]].map(a => P(...a)), 2.4);
    for (const s of [0, 1]) { const x = s ? 1421 : 324, z = 0; p.many(null, [P(x, 1154)], [S(b.rbox(14.6, 57, 1.6, 2, pl('#1b1a1c'), .3))]); p.screws([P(s ? 1395 : 265, 910), P(s ? 1395 : 265, 1400), P(x, 978), P(x, 1330)], 2.8); }
    const lp = b.panel(null, 'left', 483, H, q, 0, 0, Z + 1.7); lp.print(...P(304, 1070), ...P(344, 1240), '#1b1a1c', (g, L) => { L.rot('POWER', X(324), Y(1110), 12, L.W, -Math.PI / 2); L.rot('STATUS', X(324), Y(1184), 12, L.W, -Math.PI / 2); }, 9); lp.print(...P(1401, 1072), ...P(1441, 1120), '#1b1a1c', (g, L) => L.t('MUTE', X(1421), Y(1107), 11.5), 9);
    led(lp, 'c-power', [P(324, 1082)], '#b9f23a', 1, 1.5); led(lp, 'c-status', [P(324, 1152)], '#b9f23a', 1, 1.5); led(lp, null, [P(1421, 1087)], '#5a1d1a', 0, 1.5);
    lp.one(null, ...P(1421, 1180), [S(b.rbox(9.6, 33, 4, 1, pl('#29282a'), .4)), ...Array.from({ length: 11 }, (_, i) => ({ ...S(b.box(8.6, .7, .5, pl('#0b0b0b')), 4, 0, (i - 5) * 2.8), flat: 1 }))]);
  }

  function l16() {
    const W = 442, H = 132.3, D = 278.3, C = '#242426', Z = D / 2; at(b.box(W, H, D, pl(C)), 0, 0, 0);
    for (const s of [-1, 1]) { const o = round(482.6, H, 5).filter(([x]) => x * s > 0), c = s > 0 ? [...o, [W / 2 - 2, H / 2], [W / 2 - 2, -H / 2]] : [...o, [-W / 2 + 2, -H / 2], [-W / 2 + 2, H / 2]]; at(b.extrude(b.shape(c, [-60, 60].map(y => b.slot(s * 233, y, 9, 6.4))), 2.4, pl(C), .3), 0, 0, Z - 2.4);
      const L1 = b.shapeMesh([[0, -H / 2], [18, -H / 2], [38, 0], [18, H / 2], [0, H / 2]], 1.6, pl('#2b2b2d')); L1.material.side = T.DoubleSide; L1.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; if (s < 0) L1.scale.x = -1; at(L1, s * (W / 2 + (s > 0 ? 0 : 0)), 0, Z); L1.position.z = Z * U;
      const f = x => s > 0 ? x : D - x, e = side(s, D, H, W / 2 + 1.7); e.screws([[12, 18], [25, 66], [12, 113]].map(([a, y]) => [f(a), y]), 3.4); if (s > 0) side(s, D, H, W / 2 + .1).many(null, Array.from({ length: 81 }, (_, i) => [184 + (i % 9 - 4) * 6, 65 + (Math.floor(i / 9) - 4) * 6]).filter(([x, y]) => Math.hypot(x - 184, y - 65) < 28), [{ ...S(b.box(4.4, 4.4, .3, pl('#050505'))), flat: 1 }]); }
    b.panel(null, 'top', W, D, 1, 0, H / 2 + .1, 0).screws([[69, 5], [221, 5], [373, 5], [5, 32], [437, 32], [5, 139], [437, 139], [5, 247], [437, 247], [69, 273], [221, 273], [373, 273]], 2.4);
    const q = 482.6 / 846, p = b.panel(null, 'left', 482.6, H, q, 0, 0, Z), P = (x, y) => [x - 1079, y - 851];
    p.put(b.rbox(438, H - 4, 1.6, 1, pl('#28282a'), .4), ...P(1502, 967), 0); const pf = b.panel(null, 'left', 482.6, H, q, 0, 0, Z + 1.7);
    pf.print(...P(1205, 898), ...P(1345, 940), '#28282a', (g, L) => { L.area(...P(1207, 901), ...P(1339, 936), '#19191b', 5); L.t('STATUS', ...P(1253, 918.5), 7.4); L.t('POWER', ...P(1303, 918.5), 7.4); }, 9); pf.print(...P(1690, 890), ...P(1825, 962), '#28282a', (g, L) => { L.t('AVID', ...P(1757, 915), 34, '#8a45a8'); L.t('VENUE | LOCAL 16', ...P(1757, 948), 12); }, 9);
    led(pf, 'd-status', [P(1274, 918.5)], '#54565a', 0, 1.7); led(pf, 'd-power', [P(1323, 918.5)], '#54565a', 0, 1.7);
    const qr = W / 773, r = b.panel(null, 'right', W, H, qr, 0, 0, -Z), R = (x, y) => [x - 1114, (y - 1117) * .993], XS = X8(1376, 62.3, 0).map(a => a[0]), YS = [1175, 1233, 1296];
    r.print(1, 1, 772, 230, C, (g, L) => {
      const lab = (a, x, y, z = 7) => L.t(a, ...R(x, y), z), ln = (a, c, d, e) => L.line(...R(a, c), ...R(d, e), 4, .7);
      ln(1337, 1146, 1842, 1202); ln(1337, 1207, 1842, 1260); ln(1337, 1268, 1842, 1324); L.rot('INPUT', ...R(1850, 1174), 8, L.W, Math.PI / 2); L.rot('OUTPUT', ...R(1850, 1233), 8, L.W, Math.PI / 2); L.rot('AES IN/OUT', ...R(1850, 1296), 8, L.W, Math.PI / 2);
      XS.forEach((x, i) => { lab(i + 1, x + 20, 1156, 8); lab(i + 1, x + 20, 1215, 8); lab(['1-2', '1-2', '3-4', '3-4', '5-6', '5-6', '7-8', '7-8'][i], x - 24, 1317, 7); }); lab('NETWORK', 1253, 1254, 8);
    }, 9);
    r.many('d-in', XS.map(x => R(x, YS[0])), b.xlrF(), SK); r.many('d-out', XS.map(x => R(x, YS[1])), b.xlrM(), SK); r.many('d-aesin', [0, 2, 4, 6].map(i => R(XS[i], YS[2])), b.xlrF(), SK); r.many('d-aesout', [1, 3, 5, 7].map(i => R(XS[i], YS[2])), b.xlrM(), SK); led(r, null, XS.flatMap(x => [R(x - 30, 1184), R(x - 30, 1193), R(x - 30, 1242), R(x - 30, 1251)]), '#1b1b1c', 0, 1);
    r.many('d-net', [R(1227, 1293), R(1280, 1293)], eth(0), SK); r.many('d-ac', [R(1157, 1171), R(1157, 1277)], [S(b.shapeMesh([[-11, -14], [-11, 14], [-3, 24], [3, 24], [11, 14], [11, -14], [3, -24], [-3, -24]].reverse(), 1.6, pl('#19191b'))), ...move(b.iec(1), 1.6)], SK);
    r.many('d-sw', [R(1227, 1150), R(1227, 1196)], [...b.rocker(12, 18, { rot: 1 })], { ...SK, press: .02 });
  }
}
const V = (d, o = {}) => ({ front: { n: 'Front', az: -20, el: 14, d, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 5, d, t: [0, 0, 0] }, side: { n: 'Side', az: 62, el: 14, d, t: [0, 0, 0] }, ...o });
const RR = d => ({ rear: { n: 'Rear', az: 165, el: 10, d, t: [0, 0, 0] }, rsq: { n: 'Rear, straight on', az: 180, el: 0, d: d - 1, t: [0, 0, 0] }, front: { n: 'Front', az: -20, el: 14, d, t: [0, 0, 0] }, side: { n: 'Side', az: 62, el: 14, d, t: [0, 0, 0] } });
const NT = t => t + ' Sizes and shape come from Avid\'s drawings and photos in the guides.';
Guide({
  title: 'Avid E6L engine', maker: 'Avid', example: 'network port', manual: MANUAL, sources: SOURCES, dist: 21, center: [0, 0, 0], floor: -2.35, views: RR(21),
  intro: 'The engine of the VENUE S6L live mixing system: it does the mixing and runs the plug-ins. The connectors are at the back.',
  start: { n: 'Pick a part', what: 'Drag to turn the rack. Tap any connector, slot or light to read what it does.' },
  groups: GROUPS, controls: CONTROLS, tasks: TASKS, gaps: GAPS, unsure: UNSURE.e6l, build, modelNote: NT('Shown: E6L-192 or E6L-144 with one network card.'),
  models: [
    { id: 'e6l', n: 'E6L engine', over: {} },
    { id: 's64', n: 'Stage 64', over: { title: 'Avid Stage 64', intro: 'Large stage rack for the VENUE S6L system, with 48 inputs and 8 outputs as delivered and room for more cards.', floor: -4.7, dist: 20, views: V(20), unsure: UNSURE.s64, menus: MENUS, modelNote: NT('Shown as delivered: six input cards and one output card.') } },
    { id: 's48', n: 'Stage 48', over: { title: 'Avid Stage 48', intro: 'Stage rack for the VENUE S6L system, with 48 analog inputs and 24 analog outputs.', floor: -3.75, dist: 22, views: V(22), unsure: UNSURE.s48, modelNote: 'Size and front from the VENUE S6L System Guide v7.2 (p. 19 and 446).' } },
    { id: 's32', n: 'Stage 32', over: { title: 'Avid Stage 32', intro: 'Stage rack for the VENUE S6L system, with 24 inputs and 8 outputs as delivered.', floor: -2.38, dist: 18, views: V(18), unsure: UNSURE.s32, modelNote: NT('Shown as delivered: three input cards and one output card.') } },
    { id: 's16', n: 'Stage 16', over: { title: 'Avid Stage 16', intro: 'Small stage rack for the VENUE S6L system, with 16 inputs, 8 outputs and 4 digital output channels.', floor: -1.9, dist: 17, views: V(17), unsure: UNSURE.s16, modelNote: NT('Shown with the ears turned for a rack.') } },
    { id: 'l16', n: 'Local 16', over: { title: 'Avid Local 16', intro: 'Rack with inputs and outputs at the mix position of a VENUE S6L system. The connectors are at the back.', floor: -1.45, dist: 17, views: RR(17), unsure: UNSURE.l16, modelNote: NT('') } },
  ],
});
}
