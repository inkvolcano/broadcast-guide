/* 3D model of the TVLogic LVM-173W-3G, 427 x 310 x 90.5 mm. Front and rear were measured in the drawings on page 7 of the manual (they are pressed together a little in height, so x and y have their own scale); the side follows the drawing in the brochure, the colours and the printing a photo of the front. */
function LVM173(k) {
  const X = TCKit(k, { w: 427, h: 310, body: '#1a1b1d' }), { P, M, F, T, root, put, tx, s, rb, rg, cy, bx, line } = X, R2 = (cx, cy0) => (x, y) => [(x - cx) / 2.066, (cy0 - y) / 1.881], q = R2(537, 483.5), r = R2(537, 1515.5);
  X.frame([(949 - 124) / 2.066, (671 - 250) / 1.881], 373.6, 210.4, q(537, 461.5), 36, [[425, .7, 0, q(0, 705)[1]]]);
  X.bar(...q(537, 212), 50, 5); tx(F, 'MULTI FORMAT', 3, ...q(210, 236), .05, { w: 500 }); tx(F, 'TVLogic', 7, ...q(537, 687), .05, { w: 700 });
  for (const [x, y] of [[125, 217], [949, 217], [125, 685], [949, 685]]) { put(F, rg(2.2, 1.5, .12, M.RIM), ...q(x, y), .02); put(F, P.cross(1.5), ...q(x, y), .02); }
  /* button panel between the loudspeakers */
  { const a = q(206, 713), b = q(869, 769); put(F, rb(b[0] - a[0], a[1] - b[1], .6, 2, M.DK, .2), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); }
  for (const [id, x] of [['spl', 158], ['spr', 912]]) X.gridSp(id, ...q(x, 739), 12, 9, 3, 2.9, .75);
  const G = k.face(root, 'left', 0, 0, .6 * s), sq = (id, x, y, w, h, t, dy = -1, th = 1.9) => { const g = new T.Group, c = new T.MeshStandardMaterial({ color: '#3a3d41', roughness: .5 }), b = rb(w, h, 1.2, .6, c, .3); g.add(rb(w + .8, h + .8, .1, .6, M.HOLE)); g.add(b); X.lamp(b, '#f4f6f7', '#3a3d41', S => TV_LAMP(id, S)); k.part(id, g, { zoom: 4, press: .03 }); put(G, g, ...q(x, y), 0); if (t) t.split('/').forEach((n, i) => tx(G, n + (i < t.split('/').length - 1 ? '/' : ''), th, q(x, 0)[0], q(0, y)[1] + dy * (h / 2 + 2.3 + i * 2.5), .05, { w: 500 })); };
  { const g = new T.Group; g.add(rb(7.4, 7.4, .1, .7, M.HOLE)); g.add(rb(6.4, 6.4, 1.4, .7, M.KEY, .3)); k.part('power', g, { zoom: 4, press: .03 }); put(G, g, ...q(234, 738), 0); tx(G, 'POWER', 1.9, ...q(234, 751), .05); } { const g = new T.Group, m = P.ink('#24e03c'); g.add(rg(1.4, 1, .15, M.RIM)); g.add(P.flat(cy(1, .2, m))); X.lamp(m, '#24e03c', '#e01818', t => t.pw); k.part('led', g, { zoom: 4 }); put(G, g, ...q(250, 738), .02); }
  for (const [id, x, y, t, d] of [['analog', 275, 727, 'ANALOG', 1], ['pbp', 305, 727, 'PBP', 1], ['sdia', 275, 750, 'SDI-A', -1], ['sdib', 305, 750, 'SDI-B', -1]]) sq(id, x, y, 9.4, 4.6, t, d);
  [['scan', 'SCAN'], ['aspect', 'ASPECT'], ['marker', 'MARKER'], ['hv', 'H/V/DELAY'], ['blue', 'BLUE ONLY/MONO'], ['chromab', 'CHROMA/PHASE'], ['wf', 'W-FORM']].forEach(([id, t], i) => { const x = 346.5 + i * 29.5; sq(id, x, 738.5, 9.4, 4.6, id == 'hv' ? '' : t, -1, 1.75); if (id == 'hv') { tx(G, 'H/V', 1.75, ...q(x, 747.2), .05); tx(G, 'DELAY', 1.75, ...q(x, 752), .05); } });
  sq('menu', 565, 738.5, 9.4, 4.6, 'MENU'); sq('up', 594.5, 730, 9.4, 4.4); sq('down', 594.5, 747.5, 9.4, 4.4); sq('enter', 624, 738.5, 9.4, 4.6, 'ENTER'); for (const [y, d] of [[722, 1], [755, -1]]) { const [x, h] = q(594.5, y); put(G, P.flat(P.pl(d > 0 ? [[-1.3, -.9], [1.3, -.9], [0, 1.1]] : [[-1.3, .9], [0, -1.1], [1.3, .9]], .05, P.ink(M.INK))), x, h, .05); }
  [['kap', 'APERTURE', 'sharp', 678], ['kbr', 'BRIGHT', 'bright', 719.5], ['kch', 'CHROMA', 'chroma', 761], ['kco', 'CONTRAST', 'contrast', 802.5], ['kvo', 'VOLUME', 'vol', 844]].forEach(([id, t, row, x]) => { X.knob(id, ...q(x, 738), 5, { h: 8, row }); tx(G, t, 1.9, ...q(x, 757), .05); });

  /* rear: frame, sloping edge, back plate */
  { const a = r(120, 1240), b = r(955, 1785), w = b[0] - a[0], h = a[1] - b[1], c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ring = (W, H, z, rd) => P.rr(W, H, rd, c[0], c[1], 6).map(p => [...p, z]); root.add(P.skin([ring(w, h, -35.5, 4), ring(w, h, -62, 4), ring(w - 10, h - 10, -84, 4)], M.REAR)); }
  const B = X.B(84), pl = (x0, y0, x1, y1, h, m, R = 1, b = B, rd = .2) => { const a = r(x0, y0), c = r(x1, y1); return put(b, rb(c[0] - a[0], a[1] - c[1], h, R, m, rd), (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 0); };
  X.slots(B, Array.from({ length: 63 }, (_, i) => [...r(141 + i * 12.75, 1286), 3.4, 24]));
  { const L = []; for (let j = 0; j < 4; j++) L.push([...r(147 + (j % 2) * 6, 1322 + j * 8.6), 47, 12 / 2.066]); for (let i = 0; i < 4; i++) L.push([...r(141 + i * 10.5, 1359 + (i % 2) * 6), 23, 0, -12 / 1.881]); for (let j = 0; j < 4; j++) { const n = j > 2 ? 48 : 44; L.push([...r(j > 2 ? 147 : 184 + (j % 2) * 6, 1740 + j * 8.6), n, 12 / 2.066]); } X.perf(B, L, 1.5, 'vents2'); }
  const A = X.B(90.5); pl(722, 1325, 957, 1783, 6.5, M.REAR, 3, B, 1.2); pl(180, 1457, 260, 1529, .3, P.dark('#2a2b2d', .6), 2); pl(180, 1543, 344, 1638, .3, P.dark('#2a2b2d', .6), 2);
  X.screws(X.B(36), [[113, 1239], [960, 1239], [113, 1791], [960, 1791]].map(p => r(...p)), 2.6); X.vesa(B, [[433.5, 1387], [640, 1387], [433.5, 1575], [640, 1575]].map(p => r(...p)));
  /* power */
  pl(159, 1658, 263, 1714, .8, M.DK, 2); { const C = X.B(84.8); X.sw(C, 'psw', ...r(185, 1686)); X.iec(C, 'ac', ...r(236, 1686), 2); } X.xl(B, 'dc', ...r(307, 1687)); tx(B, 'POWER', 2.2, ...r(185, 1650), .05); tx(B, 'AC IN', 2.2, ...r(236, 1650), .05); tx(B, 'DC IN', 2.2, ...r(307, 1650), .05);
  pl(565, 1656, 702, 1706, .8, M.DK, 2); { const C = X.B(84.8); [['rsin', 594, 'RS422 IN'], ['rsout', 633, 'RS422 OUT'], ['remote', 673, 'REMOTE']].forEach(([id, x, t]) => { X.rj(C, id, ...r(x, 1681), -1, .86); tx(B, t, 2, ...r(x, 1715), .05); }); }
  /* connectors */
  X.ds(A, 'rs232', ...r(917, 1382)); const tr = (t, x, y, h = 2) => tx(A, t, h, ...r(x, y), .05); tr('RS232', 880, 1382);
  [['cv1', 1437, 'CVBS1/Y/G'], ['cv2', 1470, 'CVBS2/Pb/B'], ['cv3', 1503.5, 'CVBS3/Pr/R']].forEach(([id, y, t]) => { X.bn(A, id + 'i', ...r(881, y)); X.bn(A, id + 'o', ...r(918, y)); tr(t, 836, y); });
  X.hd(A, 'hdmi', ...r(806, 1537), 0); X.screws(A, [r(777, 1537), r(835.5, 1537)], 1.5); X.dvi(A, 'dvi', ...r(889, 1537), 0); tr('HDMI', 806, 1553); tr('DVI-I', 862, 1553);
  [['sdai', 1571, 'SDI IN-A'], ['sdao', 1604, 'SDI OUT-A'], ['sdbi', 1638, 'SDI IN-B'], ['sdbo', 1671, 'SDI OUT-B']].forEach(([id, y, t]) => { X.bn(A, id, ...r(918, y)); tr(t, 877, y); });
  X.jk(A, 'ain', ...r(761, 1681), 2.6); X.jk(A, 'aout', ...r(787, 1681), 2.6); tr('IN', 761, 1666); tr('OUT', 787, 1666); tr('AUDIO', 774, 1656); X.rj(A, 'lan', ...r(824, 1705), -1, .8); X.usbb(A, 'usb', ...r(868.5, 1705)); tr('ETHERNET', 824, 1730); tr('USB', 868.5, 1728);
  /* handle on top */
  { const g = new T.Group, t = 155 + .2, x0 = r(318, 0)[0], x1 = r(760, 0)[0], m = P.dark('#101113', .7); for (const d of [-1, 1]) { const b = k.rbox(40 * s, 8 * s, 18 * s, 1.5 * s, m, .5 * s); b.position.set((d < 0 ? x0 + 20 : x1 - 20) * s, (t - 3.5) * s, -47 * s); g.add(b); } const b = k.rbox((x1 - x0 - 76) * s, 5 * s, 18 * s, 1.5 * s, m, .5 * s); b.position.set((x0 + x1) / 2 * s, (t - 9) * s, -47 * s); g.add(b); root.add(g); k.part('handle', g, { zoom: 8, az: 200, el: 40 }); }
  X.bracket({ w: 441, z: -43, dp: 150, top: 19, r: 19, y0: -170, kn: [0], kr: 15, round: 1, feet: [-189, 189] });
  X.end();
}
