/* 3D model of the Sound Devices Scorpio. Size 320 x 51 x 205 mm (page 123). Case and front: sounddevices-shared/model8.js.
   All places are measured in the square-on photos of the front, both sides, the top and the rear in the user guide, pages 5 to 10. */
function SDScorpio(k) {
  const X = p => (1035 - p) * .1783, Z = p => (p - 610) * .1789, at = ([a, b]) => [X(a), Z(b)], RZ = -100.5, BD = 48;
  const M = SDModel(k, { n: 6, W: 147.6, FZ: 86.7, RZ, BD, fz: -70, latch: 18, shift: .1, post: [154.6, 95.5], ends: ['l', 'r'],
    half: [[1810, 111], [1830, 105], [1845, 90], [1862, 60], [1880, 42], [1900, 36], [1920, 44], [1932, 65], [1930, 95], [1910, 165], [1893, 240], [1881, 330], [1875, 420], [1873, 550], [1873, 700], [1878, 850], [1888, 1000], [1898, 1090], [1900, 1140], [1888, 1168], [1860, 1182], [1700, 1181], [1490, 1180], [1465, 1165], [1390, 1112], [1290, 1058], [1180, 1025], [1100, 1014]].map(at),
    inlays: [[[1035, 158], [1250, 163], [1500, 178], [1700, 195], [1763, 200], [1777, 212], [1772, 228], [1700, 255], [1560, 310], [1415, 369], [1300, 366], [1035, 360]].map(at), [[1035, 628], [1055, 620], [1200, 535], [1400, 440], [1600, 360], [1780, 300], [1825, 289], [1843, 300], [1845, 330], [1830, 450], [1818, 600], [1818, 750], [1830, 920], [1850, 1060], [1865, 1125], [1855, 1145], [1820, 1148], [1490, 1147], [1390, 1077], [1270, 1015], [1150, 985], [1035, 979]].map(at)],
    name: [...'SCORPIO'].map((t, i) => [t, X([588, 745, 908, 1074, 1228, 1343, 1475][i]), Z(248), 14.3, 1.75]), screws: [[325, 1092, 2.6], [1745, 1092, 2.6], [172, 71, 2.9], [1898, 68, 2.9]].map(([x, z, r]) => [X(x), Z(z), r]) });
  const { P, Q, HB } = M, T = k.T, S = P.u, D = P.dark('#141517', .75), DK = P.dark('#0b0b0c', .8), L4 = k.mat('#6f7376', { roughness: .6 });
  /* the two ports in the silver part of the top */
  { const line = (a, b) => { const [x0, y0] = at(a), [x1, y1] = at(b), q = P.bx(Math.hypot(x1 - x0, y1 - y0), .3, .06, L4); q.rotation.z = Math.atan2(y1 - y0, x1 - x0); P.put(M.TF, q, (x0 + x1) / 2, (y0 + y1) / 2, 4.22); };
    [[[650, 372], [1415, 372]], [[1415, 372], [1132, 530]], [[1132, 530], [940, 530]], [[940, 530], [650, 372]]].forEach(l => line(...l));
    const port = (id, z, w, h, inner) => { const e = new T.Group; P.put(e, P.pl(P.rr(w, h, 1.2), .1, DK, 0), 0, 0, 0); P.put(e, inner, 0, 0, .1); P.put(M.TF, e, 0, Z(z), 4.22); k.part(id, e, { zoom: 8, el: 70, az: 0 }); };
    const a = new T.Group, b = new T.Group, GR = k.mat('#8b8d8a', { roughness: .6 }); a.add(P.fr(17, 5, .5, .7, .4, GR)); for (let i = 0; i < 7; i++) for (const y of [-.95, .95]) P.put(a, P.bx(.6, .6, .5, k.mat('#c9ccd0', { metalness: .8, roughness: .3 })), -5.7 + i * 1.9, y, 0);
    b.add(P.fr(21.5, 5.2, .6, .7, .4, k.mat('#d9d6cc', { roughness: .6 }))); P.put(b, P.bx(17.5, 1.5, .5, k.mat('#c4c1b6', { roughness: .6 })), 0, 0, 0); for (let i = 0; i < 20; i++) P.put(b, P.bx(.3, 1.9, .1, DK), -8 + i * .84, 0, .5);
    port('sl6', 402, 19.4, 6.8, a); port('exp', 496, 23.8, 7.4, b); for (const [x, z] of [[940, 449], [1173, 449], [1035, 441]]) P.put(M.TF, Q.screw(2.2), X(x), Z(z), 4.2); for (const x of [931, 1140]) P.put(M.TF, P.cy(1, .1, DK), X(x), Z(378), 4.22); }
  /* left side: x on this face runs towards the front */
  const L = M.side('front', -147.6, 875, 335, .123, .123);
  [204, 391, 579, 766, 951, 1137].forEach((x, i) => { L.part('in' + (i + 1), Q.xf(), x, 300); L.text(i + 1 + '', x - 73, 378, 3); }); [[194, 146], [338, 281]].forEach(([x, t], i) => { L.part('in' + (i + 7), Q.ta(3), x, 464); L.text(i + 7 + '', t, 430, 3); });
  [478, 619, 760, 896].forEach((x, i) => { const n = 9 + i * 2, t = [414, 555, 693, 833][i]; L.part('in' + n, Q.ta(5), x, 464); L.text(n + '', t, 430, 3); L.text(n + 1 + '', t, 494, 3); });
  L.part('comrtn', Q.ta(3), 1162, 464); L.text('Com Rtn 1', 1220, 492, 2.9, 'left'); L.part('hp35', Q.mini(), 1300, 350); L.text('(X9/X10)', 1302, 418, 2.8); L.part('headset', Q.ta(5), 1431, 349); L.text('Headset', 1437, 418, 2.8); L.phones(1362, 285, 4.4); L.text('Mic / Line Inputs 1-16', 1265, 199, 2.7, 'left'); L.text('(AES on 1 & 6)', 1265, 224, 2.7, 'left'); L.wire([[1206, 232], [1237, 199], [1255, 199]]); L.screw(1527, 301); L.screw(112, 428);
  /* right side: x on this face runs towards the rear */
  const R = M.side('rear', 147.6, 870, 421, .1243, .1243);
  R.part('ant', Q.sma(), 401, 350); R.text('Antenna', 407, 277, 2.6); R.part('ltc', Q.lemo(), 341, 436); ['LTC/', 'WClk/', 'GPIO'].forEach((t, i) => R.text(t, 297, 477 + i * 24, 2.6, 'right')); R.part('hp14', P.jack(), 470, 437); R.phones(541, 398, 4.2);
  R.part('comrtn2', Q.mini(), 613, 425); R.text('Com Rtn 2', 614, 477, 2.4); R.part('x78', Q.mini(), 747, 425); R.text('X7/X8', 746, 480, 2.6);
  R.part('pa', Q.x10(), 906, 375); R.text('L, R, Rtn A', 906, 277, 2.6); R.text('(AES 5-8)', 904, 473, 2.6); R.part('pc', Q.x10(), 1096, 375); R.text('L, R, Rtn C', 1099, 277, 2.6);
  [406, 533, 662, 790, 918, 1046].forEach((x, i) => { R.part('x' + (i + 1), Q.ta(3), x, 545); R.text('X' + (i + 1), [344, 472, 599, 727, 855, 983][i], 577, 2.6); }); R.part('rtnb', Q.mini(), 1160, 560); R.text('Rtn B', 1160, 507, 2.6);
  [299, 344].forEach((y, i) => { R.part('sd' + (i + 1), Q.sd(), 636, y); R.text('SD' + (i + 1), 502, y, 2.6, 'right'); });
  R.part('usbc', P.usbc(), 1259, 299); R.part('usba', Q.usba(), 1402, 322); R.text('USB', 1333, 277, 2.6); R.wire([[1259, 286], [1263, 278], [1303, 278]]); R.wire([[1363, 278], [1396, 278], [1401, 290]]);
  R.part('outl', Q.xm(), 1314, 487); R.part('outr', Q.xm(), 1521, 487); R.text('L', 1314, 377, 3.8); R.text('R', 1521, 377, 3.8); R.text('(AES 1,2)', 1237, 580, 2.6); R.text('(3,4)', 1459, 586, 2.6);
  R.part('dc1', Q.ta(4, 1), 1573, 315); R.text('10-18V', 1486, 271, 2.3); R.volt(1486, 287, 7); R.text('DC1', 1486, 313, 2.3); for (const [x, y] of [[226, 452], [1000, 302], [827, 452], [1172, 452], [1402, 371], [1621, 393]]) R.screw(x, y); M.door(R, R.X(628));
  /* rear, seen from behind: DC2 in a deep corner on the left, the network ports on the right. E = the face at the rear, x to the right */
  const ex = p => (p - 991.5) * .1624, ey = p => (330 - p) * .166;
  { const x0 = 81.5, x1 = -ex(318), y1 = ey(290); M.block(x0, 147.6, -HB, HB, RZ + 28, RZ + BD); M.block(x1, 147.6, -HB, HB, RZ, RZ + 28); M.block(x0, x1, y1, HB, RZ, RZ + 28); M.block(x0, x0 + 1.2, -HB, y1, RZ + 4, RZ + 28);
    const c = Q.ta(4), g = new k.T.Group; c.rotation.x = Math.PI / 2; g.add(c); P.put(M.E, g, ex(395), y1, -12); k.part('dc2', g, { zoom: 9, az: -.35, el: -.15 });
    for (const [t, y] of [['10-18V', 222], ['DC2', 268]]) P.put(M.E, P.text(t, 3.4, { color: '#4a4d51', w: 700 }), ex(390), ey(y), .15); P.put(M.E, P.bx(13, .4, .1, P.dark('#3a3d41', .7)), ex(390), ey(242), .06); }
  { M.block(-147.6, -81.5, -HB, HB, RZ + 7, RZ + BD); M.block(-147.6, -ex(1800), -HB, HB, RZ, RZ + 7);
    for (const [x, w] of [[1498, 6.5], [1778, 6.2]]) P.put(M.E, P.rb(w, 41.6, 9, 1, D, .3), ex(x), 0, -7);
    P.put(M.E, P.rb(38.6, 26.4, 5, .6, D, .2), ex(1641), ey(375), -7); const w = [[1534, 326], [1587, 320], [1641, 319], [1695, 320], [1750, 336], [1641, 405], [1534, 326]].map(([a, b]) => [ex(a), ey(b)]);
    w.slice(1).forEach((b, i) => { const a = w[i], q = P.bx(Math.hypot(b[0] - a[0], b[1] - a[1]) + .3, .6, .3, P.dark('#3a3d41', .7)); q.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); P.put(M.E, q, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -1.9); }); P.put(M.E, P.text('Dante', 4.2, { color: '#6c7075', w: 700 }), ex(1645), ey(342), -1.6);
    [[1580, 'eth1'], [1693, 'eth2']].forEach(([x, id]) => { const j = P.rj45(); j.scale.set(.85, 1, 1); P.put(M.E, j, ex(x), ey(258), -6.9); k.part(id, j, { zoom: 6.5 }); }); }
  M.end();
}
