/* LV5300A: 215 x 132 x 132 mm, LV5350: 215 x 132 x 85 mm, LV7300: 213 x 44 x 300 mm (manual p. 50). Positions: front and rear drawings of the manual (p. 51 to 58), side drawings of the maker's ZEN brochure (p. 31 to 33); colours from the photos in the brochure. The front of the LV5300A and LV5350 is the one of the LV5600 (leader-lv5600/model.js). */
function LV5300(k, id) {
  window.ZENMODEL = { lv5350: 'LV5350', lv7300: 'LV7300' }[id] || 'LV5300A';
  return id == 'lv7300' ? LV7300(k) : LV5600m(k, id == 'lv5350'
    ? { name: 'LV5350', D: 85, body: (k, c) => body53(k, c, { zt: 47, zs: 77.9, top: 4.2, bot: 1.9, handle: [26, 46], foot: [5.3, 107], thin: 1 }) }
    : { name: 'LV5300A', D: 132, body: (k, c) => body53(k, c, { zt: 61, zs: 94, top: 4.9, bot: 2.7, handle: [42.5, 62], foot: [9.8, 111] }) });
}
/* 4-pin male XLR on its square plate; the pins as drawn, seen from the rear. turn: quarter turns of the drawing */
function xlr4(P, M, T, w, h, r, pins, screws, notch) {
  const g = new T.Group(); g.add(P.rb(w, h, 1.2, 1, M.BODY, .3)); P.put(g, P.fr(w - 1.6, h - 1.6, .3, .3, .8, M.EDGE), 0, 0, 1.2); P.put(g, P.rg(r + .9, r, 1, P.BLK), 0, 0, 1.2); P.put(g, P.flat(P.cy(r, .06, P.HOLE)), 0, 0, 1.22);
  for (const [x, y] of pins) P.put(g, P.cy(1.15, 2, P.GOLD, { top: .8 }), x, y, 1.2); P.put(g, P.bx(2.2, 1.2, 1.4, P.BLK), notch[0], notch[1], 1.9); return g;
}
/* fan housing with rotor and wire guard; plate = width of the housing, d = depth, c = half distance of the screws */
function fan53(k, q, P, M, T, plate, d, c, R, rings) {
  const g = new T.Group(), HOLE = P.HOLE, NI = P.NI, h = plate / 2, a = 11, oct = [[h - 5 - a, h - 5], [-h + 5 + a, h - 5], [-h + 5, h - 5 - a], [-h + 5, -h + 5 + a], [-h + 5 + a, -h + 5], [h - 5 - a, -h + 5], [h - 5, -h + 5 + a], [h - 5, h - 5 - a]];
  g.add(P.holed(P.shape(P.rr(plate, plate, 1.2)), [oct.slice().reverse()], d, M.BODY, .3)); P.put(g, P.rb(plate - 6, plate - 6, .3, 1, HOLE), 0, 0, .1);
  P.put(g, P.rg(R, R - 1.4, 5, M.DK), 0, 0, d - 6.5); P.put(g, P.cy(R * .36, 7, M.KEY, { top: R * .34 }), 0, 0, d - 9);
  for (let i = 0; i < 9; i++) { const t = i / 9 * Math.PI * 2, L = [], n = 5, r0 = R * .35, r1 = R * .93; for (let j = 0; j <= n; j++) { const e = j / n, r = r0 + (r1 - r0) * e, b = t + e * .35, w = .3 + e * .08; L.push([r, b - w, b + w]); } const pts = [...L.map(([r, b]) => [Math.cos(b) * r, Math.sin(b) * r]), ...L.slice().reverse().map(([r, , b]) => [Math.cos(b) * r, Math.sin(b) * r])], m = P.pl(pts, 1, i % 2 ? M.KN : M.EDGE); P.put(g, m, 0, 0, d - 7 + (i % 3) * .3); }
  for (const r of rings) P.put(g, k.mesh(new T.TorusGeometry(q.u(r), q.u(.8), 8, 64), NI), 0, 0, d + 1.5);
  for (const s of [0, 1, 2, 3]) { const t = Math.PI / 4 + s * Math.PI / 2, L = c * Math.SQRT2 - 2.5, o = new T.Group(); for (const e of [-2, 2]) { const w = P.cy(.9, L, NI, { seg: 10 }), v = new T.Group(); w.rotation.y = Math.PI / 2; v.add(w); P.put(o, v, 2.6, e, d + 2.5); } o.rotation.z = t; g.add(o); P.put(g, q.scr(3.2), Math.cos(t) * c * Math.SQRT2, Math.sin(t) * c * Math.SQRT2, d + 2.4); P.put(g, P.cy(3, 2.4, NI), Math.cos(t) * c * Math.SQRT2, Math.sin(t) * c * Math.SQRT2, d); }
  return g;
}
/* everything behind the front frame of the two monitors. zt = where the case starts to get narrower, zs = depth of the SDI panel, both from the front in mm */
function body53(k, { q, P, u, T, M, HOLE, root, f, r, W, H, D, zf }, o) {
  const t = z => Math.max(0, (z - o.zt) / (D - o.zt)), side = 4.6, shr = ([x, y], e, m = 0) => [x * (1 - (side * e + m) / (W / 2)), y > 0 ? y * (1 - (o.top * e + m) / (H / 2)) : y * (1 - (o.bot * e + m) / (H / 2))];
  const full = P.rr(W - 1, H - 1, 6), loop = (pts, z, m) => pts.map(p => [...shr(p, t(z), m), -z]);
  P.put(f, P.skin([loop(full, o.zs), loop(full, o.zt), loop(full, 23.6), loop(full, 23.3, 1)], M.BODY));
  P.put(f, P.pl(full.map(p => shr(p, t(o.zs), .1)), .4, M.BODY), 0, 0, -o.zs);
  /* block behind the SDI panel: the corner beside the sockets is open to the side and the top. x of its wall and y of its floor, seen from the front */
  const cut = (a, b, R) => { const x = W / 2 - a, y = H / 2 - b,   pts = []; const ord = full, start = ord.findIndex(([X, Y]) => Y > H / 2 - .6 && X < 0); for (let j = 0; j < ord.length; j++) { const p = ord[(start + j) % ord.length]; if (!(p[0] > x && p[1] > y)) pts.push(p); } pts.push([W / 2 - .5, y]); for (let j = 0; j <= 6; j++) { const v = -Math.PI / 2 - j / 6 * Math.PI / 2; pts.push([x + R + Math.cos(v) * R, y + R + Math.sin(v) * R]); } pts.push([x, H / 2 - .5]); return pts; };
  const deep = o.thin ? cut(47.5, 95.5, 3) : cut(38.8, 93.5, 4), out = o.thin ? cut(51.5, 97.5, 5) : cut(47.6, 97.3, 10);
  P.put(f, P.skin([loop(out, D, 1.2), loop(out, D - 1.2), loop(deep, o.zs - .2)], M.BODY)); P.put(f, P.pl(out.map(p => shr(p, 1, 1.2)), .8, M.BODY), 0, 0, -D);
  /* openings in the sides */
  const sideface = s => { const w = new T.Group(); w.rotation.y = s * Math.PI / 2; root.add(w); return (m, z, y, d = 0) => { const h = P.put(new T.Group(), m), e = t(z); h.rotation.y = z > o.zt ? s * Math.atan(side / (D - o.zt)) : 0; h.position.set(u(-s * (zf - z)), u(H / 2 - y), u(W / 2 - .5 - side * e * (W / 2 - .5) / (W / 2) + d)); w.add(h); }; }, R = sideface(1), L = sideface(-1), hole = () => q.hole(1.55), slot = () => q.vent(10, 3);
  if (o.thin) { for (const x of [1349, 1383, 1418, 1452, 1499, 1534]) for (let i = 0; i < 16; i++) if (x != 1534 || i < 15) R(hole(), (x - 1132) * .1753, (148 - 82 + i * 40.5) * .1753); for (let i = 5; i < 10; i++) R(hole(), (1308 - 1132) * .1753, (148 - 82 + i * 40.5) * .1753); }
  else { for (let i = 0; i < 17; i++) { const y = (154 - 88 + i * 37.3) * .176; if (i < 16) R(q.hole(1.4), 30.6, y); for (const z of [41.2, 55.3, 69.5, 83.6]) R(slot(), z, y); } }
  for (const S of [R, L]) { S(q.scr(3, M.KN), o.thin ? 28.6 : 28.2, o.thin ? 124.1 : 123.7, -.2); S(P.rg(3.9, 3.1, .3, M.KN), o.thin ? 28.6 : 28.2, o.thin ? 124.1 : 123.7); }
  /* carrying handle: two blocks and a bar, hollow under the bar where the fingers go */
  { const top = k.face(root, 'top', 0, u(H / 2), 0), G = new T.Group(), F = .1271, X = x => (x - 77) * F - W / 2, [a, b] = o.handle, w = b - a; const T2 = -(zf - (a + b) / 2);
    for (const [x0, x1] of [[309, 513], [1332, 1537]]) { P.put(G, P.rb((x1 - x0) * F, w, 8.6, 1.6, M.DK, .8), (X(x0) + X(x1)) / 2, T2, -.4); P.put(G, P.cy(3, .3, M.KN), (X(x0) + X(x1)) / 2, T2, 8.2); P.put(G, P.flat(P.cy(1.6, .06, HOLE, { seg: 6 })), (X(x0) + X(x1)) / 2, T2, 8.5); }
    const v = [[513, 65], [513, 0], [1332, 0], [1332, 65], [1332, 48], [1190, 48], [1105, 33], [740, 33], [655, 48], [513, 48]].filter((p, i) => i != 0 && i != 3), bar = P.pl(v.map(([x, y]) => [X(x), (65 - y) * F]).reverse(), w - 2, P.dark(P.C('#24272b'), .5), .5), h = new T.Group(); bar.rotation.x = Math.PI / 2; h.add(bar); P.put(G, h, 0, T2 + (w - 2) / 2, 0); k.part('handle', P.put(top, G)); }
  /* two long feet from front to rear; the front end is a wedge */
  { const bot = k.face(root, 'bottom', 0, -u(H / 2 - o.bot * .35), 0), G = new T.Group(), [a, b] = o.foot, len = b - a; for (const x of [22.7, 192.3]) { const pr = [[a, 7.7], [a, 3.2], [a + 1.2, 1.8], [a + 20, 1.4], [a + 25, .2], [a + 77, -.6], [b - (o.thin ? 11 : 1), 2.2], [b, 2.8], [b, 7.7]], m = P.pl(pr.map(([z, y]) => [zf - z, y]), 29, M.DK, .5), h = new T.Group(); m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0, 1, 0), new T.Vector3(0, 0, 1), new T.Vector3(1, 0, 0))); h.add(m); const c = x - W / 2; P.put(G, h, c - 14.5, 0, 0); for (const z of [a + 9, b - 9]) P.put(G, P.rb(28, 11.5, .5, .6, M.RUB), c, zf - z, 7.7); } k.part('feet', P.put(bot, G)); }
  /* ---- rear ---- */
  const E = o.thin ? .1597 : .1271, ox = o.thin ? 52 : 66, oy = o.thin ? 1036 : 65, RX = x => (x - ox) * E, RY = y => (y - oy) * E, A = (m, x, y, z = 0) => q.put(r, m, RX(x), RY(y), z), dz = o.zs - D + .4, B = (m, x, y) => A(m, x, y, dz), part = (i, m, x, y, z = 0) => k.part(i, A(m, x, y, z)), tx = (s, x, y, h = 1.9, z = .1) => q.tx(r, s, RX(x), RY(y), h, { z }), line = p => q.line(r, p.map(([x, y]) => [RX(x), RY(y)]), .2);
  const sdi = o.thin ? { x: 191, y: [1150, 1290, 1430, 1570], s: 241, m: [1219, 1360, 1500], t: [[192, 1105], [192, 1384]], n: 149, g: [[137, 1177, '12G'], [141, 1316, '3G']] } : { x: 240, y: [208, 384, 559, 735], s: 304, m: [296, 471, 647], t: [[240, 149], [240, 500]], n: 187, g: [[171, 241, '12G'], [171, 264, 'EYE'], [177, 416, '3G']] };
  sdi.y.forEach((y, i) => { const id = (i < 2 ? 'in' : 'out') + (i % 2 + 1); if (o.thin) B(P.rb(12, 5.6, .8, 2.7, P.NI), (sdi.x + sdi.s) / 2 + 8, y); part(id, q.bnc75(), sdi.x, y, dz); A(q.scr(o.thin ? 2 : 2.6), sdi.s, y, dz + (o.thin ? .8 : 0)); tx('' + (i % 2 + 1), sdi.n, y, 1.9, dz + .1); }); sdi.m.forEach(y => B(q.scr(2.1), sdi.x, y)); tx('SDI  INPUT', ...sdi.t[0], 1.9, dz + .1); tx('SDI  OUTPUT', ...sdi.t[1], 1.9, dz + .1); sdi.g.forEach(([x, y, s]) => tx(s, x, y, 1.9, dz + .1));
  if (o.thin) for (let i = 0; i < 9; i++) A(q.vent(8, 2.3), 356, 1111 + i * 56.3, .02);
  { const [x, y, d, c, R0, rings] = o.thin ? [819.5, 1386.5, 17, 35.8, 38, [14.5, 18.2, 22.3, 28.5, 34.5, 41.2]] : [1278, 529, 21, 25, 28.5, [10.5, 16.4, 22, 28]]; part('fan', fan53(k, q, P, M, T, o.thin ? 82.6 : 68.1, d, c, R0, rings), x, y); }
  for (const [x, y] of o.thin ? [[442, 1146], [1271, 1146], [442, 1591], [1271, 1591]] : [[555, 203], [1598, 203], [555, 762], [1598, 762]]) { const g = new T.Group(); g.add(P.rg(1.8, 1.2, .2, P.NI)); g.add(P.flat(P.cy(1.2, .06, HOLE))); part('mount', g, x, y); }
  { const g = new T.Group(); g.add(P.flat(P.rg(10.05, 9.8, .06, M.EDGE))); A(g, o.thin ? 467 : 770, o.thin ? 1449 : 663, .02); }
  /* screws on the top: drawing on p. 59 */
  { const top = k.face(root, 'top', 0, u(H / 2), 0), S = (x, z, y) => P.put(top, q.scr(3, M.KN), x - W / 2, z - zf, y); for (const x of [67.4, 137.5]) S(x, 17.3, -.6); for (const x of [20.5, 194.5]) S(x, 26.6, -.9); if (!o.thin) for (const x of [77, 138]) S(x, 90, -2.7); }
  const p = o.thin ? { x: [187, 1731], w: 25.9, h: 23.6, s: [[131, 1680], [242, 1780]], max: ['60W  max', 187, 1824], dc: [[317, 1685], [319, 1703]], wa: [378, 1680], gnd: [350, 1761], k: [300, 1761], ten: [425, 1745], we: [425, 1800], ref: [518, 637, 1766], rs: [[563, 1741], [682, 1741]], rt: [578, 1692], lt: [1794, 1811, 1827], sc: [[763, 1761], [1304, 1770]], sn: [747, 1812], rem: [1007, 1757, 1692], eth: [1188, 1756, 1692], mk: [1149, 1826] }
    : { x: [235, 938], w: 25.7, h: 23.9, s: [[164, 874], [305, 1000]], max: ['80W  max', 235, 1055], dc: [[397, 880], [400, 904]], wa: [474, 874], gnd: [439, 977], k: [376, 977], ten: [533, 957], we: [533, 1025], ref: [652, 801, 983], rs: [[707, 951], [857, 951]], rt: [727, 890], lt: [1018, 1038, 1058], sc: [[959, 977], [1640, 988]], sn: [938, 1040], rem: [1265, 970, 890], eth: [1494, 968, 890], mk: [1445, 1057] };
  part('dc', xlr4(P, M, T, p.w, p.h, 8, [[-1.1, 4], [2.5, 2.3], [3.4, -2.2], [-1.1, -4]], 0, [-5.6, 5.2]), ...p.x); p.s.forEach(([x, y]) => A(q.scr(2.5), x, y, 1.3)); tx(...p.max); tx('DC INPUT', ...p.dc[0]); tx('10–18V', ...p.dc[1]);
  dcmarks(P, q, T, A, p.wa[0], p.wa[1], p.gnd, tx, E, 0, '#dfe4e6'); A(q.scr(3.1), ...p.k); A(q.ten(3), ...p.ten, .03); A(q.weee(), p.we[0], p.we[1], .06);
  tx('EXT  REF', ...p.rt); for (const x of p.ref.slice(0, 2)) part('ref', q.bnc75(), x, p.ref[2]); p.rs.forEach(([x, y]) => A(q.scr(2.6), x, y, .3)); { const [a, b] = p.ref, y = p.lt[1], c = (a + b) / 2, v = 5.4 / E; ['75Ω', 'LOOP', 'THROUGH'].forEach((s, i) => tx(s, c, p.lt[i], 1.7)); line([[a, y - v], [a, y], [c - 4 / E, y]]); line([[b, y - v], [b, y], [c + 4 / E, y]]); }
  p.sc.forEach(([x, y]) => A(q.scr(3.1), x, y)); part('sn', q.label(16, 6, 'S/N'), ...p.sn); part('remote', q.hd15(12.5), p.rem[0], p.rem[1]); tx('REMOTE', p.rem[0], p.rem[2]); part('eth', q.rj(1), p.eth[0], p.eth[1]); tx('ETHERNET', p.eth[0], p.eth[2]); tx('Leader  Electronics  Corp.  Made  in  Japan', ...p.mk, 1.75);
}
/* warning sign, sign for direct current, and the sign with the four pins, plus and ground */
function dcmarks(P, q, T, A, wx, wy, [gx, gy], tx, E, lie, ink) {
  const m = P.ink(ink), g = new T.Group(); A(q.warn(3.4, ink, lie ? '#8d969b' : undefined), wx, wy, .06); if (!lie) { P.put(g, P.flat(P.bx(4, .25, .05, m)), 0, .4); for (const x of [-1.4, 0, 1.4]) P.put(g, P.flat(P.bx(1, .25, .05, m)), x, -.4); A(g, wx, wy + 30 * .1271 / E, .06); }
  const c = new T.Group(); c.add(P.flat(P.rg(2.5, 2.25, .06, m))); const a = [[0, 1.2], [1.3, .7], [1.3, -.7], [0, -1.2]]; for (const [x, y] of a) P.put(c, P.flat(P.cy(.42, .06, m)), x, y, .01); for (const s of [-1, 1]) P.put(c, P.flat(P.bx(.25, 2.6, .05, m)), 0, s * 2.6); if (lie) c.rotation.z = -Math.PI / 2; A(c, gx, gy, .06);
  const d = v => v * .1271 / E; if (lie) { tx('GND', gx - 55, gy); tx('+', gx + 43, gy, 2.4); } else { tx('+', gx, gy - d(43), 2.4); tx('GND', gx, gy + d(43)); }
}
function LV7300(k) {
  const W = 213, H = 44, D = 300, s = 10 / W, q = ZenParts(k, s, W, H), P = q.P, u = q.u, T = k.T, M = q.M, HOLE = P.HOLE, root = k.group(null, 0, 0, 0), zf = D / 2, F = .1269;
  const f = k.face(root, 'left', 0, 0, u(zf)), r = k.face(root, 'right', 0, 0, u(-zf)), X = x => x * F, Y = y => (y - 98) * F, at = (o, x, y, z = 0) => q.put(f, o, X(x), Y(y), z), part = (id, o, x, y, z = 0, c) => k.part(id, at(o, x, y, z), c);
  const DEEP = 9, gap = (w, h, d) => P.bx(w, h, d, P.ink('#07090a')), CASE = k.mat('#42484c', { metalness: .5, roughness: .55 });
  P.put(f, P.bx(W - .8, H - .8, D - 13.2, CASE), 0, 0, -13.2 - (D - 13.2) / 2); P.put(f, P.rb(W, H, 13, 1.6, M.FRONT, .3), 0, 0, -13);
  /* openings along the edges of the front: they run on into the top, the bottom and the sides */
  for (const x of [210, 367, 524, 682, 839, 997, 1155, 1312, 1470]) for (const d of [1, -1]) { const m = gap(118 * F, 3.6, DEEP); q.put(f, m, X(x), d > 0 ? 1.7 : H - 1.7, .05 - DEEP / 2); q.put(f, P.flat(P.fr(118 * F, 3.8, .08, .35, .8, M.KRIM)), X(x), d > 0 ? 1.8 : H - 1.8, .06); }
  for (const x of [1.7, W - 1.7]) { q.put(f, gap(3.5, 118 * F, DEEP), x, 26.6, .05 - DEEP / 2); q.put(f, P.flat(P.fr(3.7, 118 * F, .08, .35, .8, M.KRIM)), x, 26.6, .06); }
  q.tx(f, 'Leader', X(133), Y(157), 5, { w: 600 }); q.tx(f, 'RASTERIZER', X(124), Y(200), 2.3); q.tx(f, 'LV7300', X(283), Y(198), 3.3, { w: 700 });
  part('phones', q.mini(4.6), 124, 313); q.tx(f, 'PHONES', X(124), Y(383), 2.2, { w: 700 }); [['usb1', 241], ['usb2', 343]].forEach(([i, x]) => { const o = q.usba(15, 7.2), w = new T.Group(); o.rotation.z = Math.PI / 2; w.add(o); part(i, w, x, 307); }); q.tx(f, 'USB', X(289), Y(383), 2.2, { w: 700 });
  const key = (id, t, x, y, o = {}) => part(id, q.zkey(o.w || 10.2, 6.1, t, { h: t.length > 5 ? 1.6 : 1.8, ...o }), x, y, 0, { press: u(.8) });
  for (let i = 0; i < 7; i++) key('f' + (i + 1), 'F·' + (i + 1), 469 + i * 112, 206); [['inp', 'INPUT'], ['ext', 'EXT'], ['sys', 'SYS'], ['cap', 'CAP']].forEach(([i, t], n) => key(i, t, 469 + n * 112, 286, { sel: i })); key('sell', '', 934, 286, { w: 7, dir: -1, tri: -1 }); key('selc', 'SELECT', 1029, 286); key('selr', '', 1123, 286, { w: 7, dir: 1, tri: 1 });
  [['wfm', 'WFM'], ['vect', 'VECT'], ['pic', 'PIC'], ['aud', 'AUDIO'], ['sta', 'STATUS'], ['eye', 'EYE'], ['mul', 'MULTI'], ['mem', 'MEM'], ['rcl', 'RECALL'], ['scut', 'S-CUT']].forEach(([i, t], n) => key(i, t, 469 + n * 111.8, 367, { sel: i })); q.lightKeys(zenLit);
  for (const [a, b, c, d] of [[417, 171, 1192, 239], [897, 252, 1160, 320]]) at(P.flat(P.fr((c - a) * F, (d - b) * F, .06, .35, 1.6, P.ink('#8d969b'))), (a + c) / 2, (b + d) / 2, .02);
  part('pow', q.zpow(2.8), 1572, 366, 0, { press: u(.7) }); [['vpos', 'V POS', 1289], ['hpos', 'H POS', 1430], ['fd', 'F·D', 1572]].forEach(([i, t, x]) => { q.tx(f, t, X(x), Y(178), 2.4, { w: 700 }); part(i, q.zknob(4.4, 10), x, 240, 0, { turn: 1 }); });
  /* top, sides and feet: brochure p. 33, in which 565 dots are 300 mm */
  { const t = k.face(root, 'top', 0, u(H / 2 - .4), 0), S = .531; for (const [x, y] of [[299, 904], [299, 1073], [302, 1186], [809, 876], [809, 1054]]) P.put(t, q.scr(3), (y - 844) * S - W / 2, (x - 262) * S - zf); }
  /* the brochure shows one side: its left end is the front, its top edge the top */
  { const S = .531, w = new T.Group(); w.rotation.y = Math.PI / 2; w.position.x = u(W / 2 - .4); root.add(w); const pt = (o, x, y) => P.put(w, o, -(zf - (x - 262) * S), H / 2 - (y - 1335) * S); for (const [x, y, d] of [[376, 1358, 1.5], [376, 1396, 1.5], [499, 1377, 2.3], [690, 1377, 2.3]]) { const g = new T.Group(); g.add(P.rg(d, d * .7, .2, P.NI)); g.add(P.flat(P.cy(d * .7, .05, HOLE))); pt(g, x, y); } pt(q.scr(3), 320, 1405); pt(q.scr(3), 809, 1390); }
  { const b = k.face(root, 'bottom', 0, -u(H / 2 - .4), 0), o = new T.Group(); for (const x of [217.5, 1461.5]) for (const y of [120, -120]) P.put(o, P.cy(10.5, 4.2, M.RUB, { top: 9.6 }), X(x) - W / 2, y); k.part('feet', P.put(b, o)); }
  /* ---- rear ---- */
  { const DC = '#1c2023', G = r, A = (o, x, y, z = 0) => q.put(G, o, X(x), Y(y), z), R = (i, o, x, y, z = 0) => k.part(i, A(o, x, y, z)), tx = (t, x, y, h = 1.85, o = {}) => q.tx(G, t, X(x), Y(y), h, { color: DC, ...o }), ln = p => q.line(G, p.map(([x, y]) => [X(x), Y(y)]), .22, DC), V = (x, y, w, h = 25) => A(q.vent(w * F, h * F), x, y);
    for (const x of [135, 340, 545]) for (const y of [303, 352, 402]) V(x, y, 165); V(840, 154, 165); V(840, 204, 165); V(797, 253, 80); for (const y of [303, 348, 394]) V(1300, y, 48);
    [['in1', 133, '1'], ['in2', 309, '2'], ['out1', 485, '1'], ['out2', 660, '2']].forEach(([i, x, n]) => { R(i, q.bnc75(), x, 200); tx(n, x, 139); for (const d of [-50, 50]) A(q.scr(2.1), x + d, 165); }); for (const x of [221, 397, 572]) A(q.scr(2.1), x, 188); tx('12G', 64, 214); tx('3G', 246, 214);
    for (const [t, c, a, b, e, g] of [['SDI  INPUT', 222, 93, 160, 285, 357], ['SDI  OUTPUT', 573, 444, 502, 640, 708]]) { tx(t, c, 257); ln([[a, 256], [b, 256]]); ln([[e, 256], [g, 256]]); }
    tx('MONITOR', 789, 280); R('mon', q.bnc75(), 698, 345); A(q.scr(2.6), 753, 315, .3); A(q.scr(3.1), 879, 285); R('tmds', P.hdmi(), 879, 355); tx('SDI\nOUTPUT', 698, 410); tx('TMDS\nOUTPUT', 879, 410);
    tx('REMOTE', 1060, 134); R('remote', q.hd15(12.5), 1060, 202); tx('ETHERNET', 1296, 134); R('eth', q.rj(1), 1300, 200); tx('EXT  REF', 1115, 279); for (const x of [1040, 1189]) R('ref', q.bnc75(), x, 345); for (const x of [1094, 1245]) A(q.scr(2.6), x, 315, .3); ln([[1086, 345], [1143, 345]]); tx('75Ω\nLOOP\nTHROUGH', 1115, 400);
    { const o = new T.Group(); o.add(P.flat(P.cy(3, .05, P.ink(DC)))); P.put(o, P.text('10', 2.8, { color: '#dfe4e6', w: 700 }), 0, 0, .08); A(o, 1422, 186, .03); } { const o = q.weee(7.4); o.material.color.set(DC); o.material.map = o.material.map; A(o, 1421, 256, .06); }
    tx('DC  INPUT', 1564, 140); tx('10–18V', 1537, 162); { const g = new T.Group(), m = P.ink(DC); P.put(g, P.flat(P.bx(4, .25, .05, m)), 0, .4); for (const x of [-1.4, 0, 1.4]) P.put(g, P.flat(P.bx(1, .25, .05, m)), x, -.4); A(g, 1611, 161, .06); } tx('80W  max', 1565, 184); dcmarks(P, q, T, A, 1481, 178, [1398, 323], tx, F, 1, DC);
    R('sn', q.label(16.1, 6.1, 'S/N'), 1393, 377); R('dc', xlr4(P, M, T, 23.7, 25.6, 8, [[-4, .9], [4, .9], [2.2, -2.6], [-2.3, -3.6]], 0, [5.4, 5.4]), 1556.5, 300); A(q.scr(2.5), 1619, 229, 1.3); A(q.scr(2.5), 1493, 371, 1.3); tx('Leader Electronics Corp. Made in Japan', 1443, 420, 1.75); }
  return root;
}
