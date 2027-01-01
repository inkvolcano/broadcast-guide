/* 3D model of the TVLogic LVM-174W, 445 x 264 x 86.9 mm. Front and rear were measured in the drawings on pages 7 and 11 of the manual, the side in the brochure; the printing follows two photos in the brochure. */
function LVM174(k) {
  const X = TCKit(k, { w: 445, h: 264 }), { P, M, F, T, root, put, tx, s, rb, rg, cy, bx, line } = X, R2 = (cx, c, a, b) => (x, y) => [(x - cx) / a, (c - y) / b], q = R2(775, 468.5, 3.443, 3.39), r = R2(863, 548.5, 2.98, 2.935);
  X.frame([385, 222], 374, 211.2, q(730.5, 468.5), 45, [[.6, 263, q(1451.5, 0)[0], 0]]);
  tx(F, 'LVM-174W', 3.2, ...q(70, 880), .05, { w: 500 }); tx(F, 'TVLogic', 6, ...q(730, 882), .05, { w: 700 }); X.bar(...q(1496, 82), 15.5, 7.4); X.op(...q(1496, 127));
  X.sq('power', ...q(1496, 163), 6.6); X.power(F, ...q(1496, 181), 1.5, M.INK, .05, .3); [['source', 'SOURCE', 224], ['scan', 'SCAN', 285], ['aspect', 'ASPECT', 331], ['marker', 'MARKER', 377], ['f1', 'F1', 438], ['f2', 'F2', 484], ['f3', 'F3', 530], ['menu', 'MENU/EXIT', 590]].forEach(([id, n, y]) => X.sq(id, ...q(1496, y), 6.6, n, n.length > 7 ? 1.8 : 2));
  X.knob('knob', ...q(1496, 658), 5.4, { h: 7 }); tx(F, 'ENTER', 1.8, ...q(1496, 686), .05); X.mini(F, 'pgm', ...q(1496, 758)); tx(F, 'PGM', 1.8, ...q(1496, 774), .05);
  { const L = [[0, 0]]; for (const [n, R] of [[6, 2.6], [12, 5.2]]) for (let i = 0; i < n; i++) L.push([Math.cos(i / n * 6.2832) * R, Math.sin(i / n * 6.2832) * R]); X.holes('sp', ...q(1496, 867), L, .6, 13, 13); }
  /* rear */
  { const a = r(237, 197), b = r(1488, 899); put(X.B(45), rb(b[0] - a[0], a[1] - b[1], 41.9, 2, M.REAR, .6), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); }
  const B = X.B(86.9), rows = []; for (let i = 0; i < 4; i++) rows.push([...r(i % 2 ? 479 : 488, 215.5 + i * 13.3), i % 2 ? 39 : 38, 17.95 / 2.98]); for (let i = 0; i < 41; i++) rows.push([...r(260 + (i % 2) * 9, 351 + i * 13.22), 3, 18 / 2.98]); X.perf(B, [...rows, ...X.ring(...r(376, 295), [[19, 20.9], [24, 26.6]])], 1.55);
  const pl = (x0, y0, x1, y1, h, m, R = 1, b = B) => { const a = r(x0, y0), c = r(x1, y1); put(b, rb(c[0] - a[0], a[1] - c[1], h, R, m, .15), (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 0); };
  pl(1207, 225, 1486, 871, .5, M.DK, .8); GREY_REAR(X, X.B(87.4), r, { cv: [327, 380, 432], bx: [1399, 1453], lx: 1318, up: 24, sdi: [567, 619, 671], dvp: [1351, 465, 1486, 517], dvi: [1411, 491], hdmi: [1291, 491], hs: [1249, 1332], jp: [1284, 714, 1353, 761], jk: [1300, 1336, 738], rp: [1242, 785, 1457, 837], rj: [1268, 1324, 1380, 1434, 811] });
  X.screws(B, [[1344, 210], [1344, 885], [1188, 261], [1188, 548], [1188, 834]].map(p => r(...p)), 2); X.screws(X.B(45), [[1504, 261], [1504, 562], [1504, 834]].map(p => r(...p)), 2);
  pl(337, 428, 451, 541, .3, P.dark('#2a2b2d', .6), 2); pl(337, 555, 573, 703, .3, P.dark('#2a2b2d', .6), 2);
  X.vesa(B, [[713, 401], [1012, 401], [713, 694], [1012, 694]].map(p => r(...p))); pl(337, 763, 487, 853, 1, M.DK, 2); X.iec(X.B(87.8), 'ac', ...r(382, 807), 1); X.xl(B, 'dc', ...r(551, 807)); tx(B, 'AC IN', 2.2, ...r(412, 750), .05); tx(B, 'DC IN', 2.2, ...r(551, 757), .05);
  X.end();
}
