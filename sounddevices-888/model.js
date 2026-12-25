/* 3D model of the Sound Devices 888. Width 254 mm (10.0 inch, page 116). Case and front: sounddevices-shared/model8.js.
   All places are measured in the square-on photos of the front, both sides, the top and the rear in the user guide, pages 5 to 10. */
function SD888(k) {
  const X = p => (882.5 - p) * .1638, Z = p => (p - 607.5) * .163, at = ([a, b]) => [X(a), Z(b)];
  const M = SDModel(k, { n: 4, W: 113.65, FZ: 76, RZ: -84.2, BD: 22, shift: .1, post: [120.8, 79], ends: ['l'],
    half: [[1535, 125], [1555, 120], [1577, 100], [1590, 65], [1605, 47], [1625, 40], [1645, 47], [1658, 72], [1655, 110], [1635, 180], [1618, 250], [1608, 330], [1603, 430], [1602, 560], [1605, 700], [1612, 850], [1622, 1000], [1633, 1085], [1632, 1130], [1615, 1155], [1585, 1165], [1500, 1165], [1370, 1163], [1300, 1147], [1200, 1128], [1100, 1115], [1000, 1106]].map(at),
    inlays: [[[882.5, 181], [1050, 185], [1250, 199], [1400, 214], [1470, 221], [1487, 235], [1480, 252], [1350, 298], [1200, 362], [1050, 430], [950, 476], [905, 495], [882.5, 497]].map(at), [[882.5, 530], [905, 525], [1000, 480], [1150, 417], [1300, 370], [1450, 335], [1545, 318], [1563, 325], [1567, 345], [1556, 450], [1550, 600], [1551, 750], [1560, 900], [1578, 1030], [1592, 1095], [1592, 1112], [1575, 1125], [1370, 1126], [1250, 1100], [1100, 1077], [1000, 1070], [882.5, 1068]].map(at)],
    name: [['8', 680], ['8', 884], ['8', 1087]].map(([t, x]) => [t, X(x), Z(283), 21, 1.75]), screws: [[452, 1013, 2.6], [1323, 1005, 2.6], [138, 88, 2.9], [1620, 77, 2.9]].map(([x, z, r]) => [X(x), Z(z), r]), back: [[-86.1, -.6]] });
  const { P, Q } = M, S = P.u;
  { const e = new k.T.Group, pts = [[900, 555], [905, 545], [1000, 505], [1120, 455], [1260, 413], [1275, 413], [1281, 425], [1276, 560], [1268, 572], [918, 573], [903, 567]].map(at); P.put(e, P.pl(pts, .3, Q.AL, 0), 0, 0, 0);
    const c = new k.T.Group; P.put(e, c, X(1097), Z(547), .3); P.put(c, P.pl(P.rr(22, 5.8, 1.2), 1.6, k.mat('#d9d6cc', { roughness: .6 }), .2), 0, 0, 0); P.put(c, P.pl(P.rr(18.5, 1.9, .3), .1, P.dark('#0b0b0c', .8), 0), 0, 0, 1.62);
    for (const x of [985, 1204]) P.put(e, P.cy(1.5, .1, P.dark('#0b0b0c', .8)), X(x), Z(547), .32); for (const [x, z] of [[1095, 485], [1141, 494]]) P.put(e, Q.screw(1.7), X(x), Z(z), .3);
    P.put(M.TF, e, 0, 0, 4.3); k.part('exp', e, { zoom: 9, el: 70, az: 0, at: [S(X(1097)), S(Z(520)), S(1)] }); }
  /* left side: x on this face runs towards the front */
  const L = M.side('front', -113.65, 984, 406, .0985, .0985);
  [486, 720, 954, 1190].forEach((x, i) => { L.part('in' + (i + 1), Q.xf(), x, 370); L.text(i + 1 + '', x - 93, 464, 3); }); [[303, 224], [512, 431], [717, 638], [922, 846]].forEach(([x, t], i) => { L.part('in' + (i + 5), Q.ta(3), x, 570); L.text(i + 5 + '', t, 608, 3); });
  L.part('comrtn', Q.ta(3), 1231, 572); L.text('Com Rtn', 1302, 608, 2.9, 'left'); L.part('hp35', Q.mini(), 1404, 433); L.text('(X7/X8)', 1404, 518, 2.9); L.part('headset', Q.ta(5), 1573, 432); L.text('Headset', 1573, 518, 2.9); L.text('Mic / Line Inputs 1-8', 1348, 240, 2.8, 'left'); L.text('(AES on 1)', 1348, 273, 2.8, 'left'); L.wire([[1272, 287], [1320, 240], [1338, 240]]); L.phones(1484, 340, 4.4); L.screw(1692, 370);
  /* right side: x on this face runs towards the rear */
  const R = M.side('rear', 113.65, 991, 438, .096, .096);
  R.part('ant', Q.sma(), 496, 346); R.text('Antenna', 498, 253, 2.6); R.part('ltc', Q.lemo(), 420, 455); ['LTC/', 'WClk/', 'GPIO'].forEach((t, i) => R.text(t, 357, 516 + i * 31, 2.6, 'right')); R.part('hp14', P.jack(), 585, 457); R.phones(669, 414, 4.2);
  R.part('x56', Q.mini(), 747, 442); R.text('X5/X6', 747, 512, 2.6); R.part('rtna', Q.ta(3, 1), 914, 464); R.text('Rtn A', 1049, 371, 2.6, 'left'); R.wire([[967, 415], [1000, 371], [1043, 371]]); R.part('rtnb', Q.mini(), 1086, 452); R.text('Rtn B', 1086, 519, 2.6);
  [498, 668, 834, 995].forEach((x, i) => { R.part('x' + (i + 1), Q.ta(3), x, 597); R.text('X' + (i + 1), [417, 586, 752, 917][i], 640, 2.6); });
  [282, 340].forEach((y, i) => { R.part('sd' + (i + 1), Q.sd(), 799, y); R.text('SD' + (i + 1), 649, y, 2.6, 'right'); });
  R.part('usbc', P.usbc(), 1180, 284); R.part('usba', Q.usba(), 1367, 310); R.text('USB', 1273, 253, 2.6); R.wire([[1181, 268], [1186, 254], [1230, 254]]); R.wire([[1316, 254], [1358, 254], [1365, 270]]);
  R.part('outl', Q.xm(), 1290, 523); R.part('outr', Q.xm(), 1536, 523); R.text('L', 1290, 377, 3.8); R.text('R', 1536, 377, 3.8); R.text('(AES1,2)', 1171, 634, 2.6); R.text('(3,4)', 1723, 634, 2.6);
  R.part('dc', Q.ta(4, 1), 1760, 362); R.text('10-18V', 1761, 450, 2.6); R.volt(1761, 475, 8); R.text('DC In', 1761, 508, 2.6); R.screw(268, 480); R.screw(963, 345); R.screw(1365, 376); M.door(R, R.X(795));
  /* rear: the network module at the left end, seen from behind */
  M.block(-113.65, -81.5, -M.HB, M.HB, M.RZ + 9, M.RZ + 22);
  { const D = P.dark('#141517', .75), e = new k.T.Group, px = p => (p - 1005) * .125 - 98.3, py = p => (294 - p) * .125;
    for (const [x, w] of [[1695, 5.5], [1892, 6]]) P.put(e, P.rb(w, 41.6, 9, .9, D, .3), px(x), 0, 0);
    P.put(e, P.rb(15.6, 4.8, 9.5, .5, Q.AL, .2), px(1788), py(140), 0);
    P.put(e, P.rb(18.8, 23.8, 12.5, 1.4, D, .5), px(1791), py(262), 0); P.put(e, P.rb(15.4, 7.4, .5, .8, P.dark('#0b0b0c', .8), .1), px(1790), py(220), 12.4);
    const t = P.text('Dante', 2.7, { color: '#6c7075', w: 700 }); P.put(e, t, px(1791), py(220), 12.95); for (const d of [-1, 1]) { const b = P.rb(8.2, 1, .5, .3, P.dark('#3a3d41', .7), .1); b.rotation.z = d * .53; P.put(e, b, d * 3.6, py(285), 12.4); }
    P.put(M.E, e, 98.3, 0, -9); k.part('dante', e, { zoom: 6 }); }
  M.end();
}
