/* 3D models of the Teradek Bolt 4K, Bolt 4K LT and Bolt 4K LT-HDMI transmitters and receivers. Millimetres; x = from the connector side to the display side, y = up, z = towards you.
   Sizes from the specification articles 1385396, 1469064 and 1549630. Connector side and display side measured in the photos of articles 1385409, 1385410 and 1541070, wide side, fins and antennas in article 1385389 and the top views. */
const B4 = {
  /* w h d size with the antenna fins or strip (st = its height); fin = fins beside each antenna; rib, pit, wd = depth, pitch and width of the ribs; c = connector side; p = display side, heights from the bottom.
     rec = depth of the bay with the SDI connectors, step = its upper edge; cut = opening in the bottom edge */
  xttx: { w: 89, h: 132, d: 27, st: 9, fin: 1, rib: .5, pit: 4.2, wd: 3, ant: [-30.4, -10.1, 9.4, 29.8], hv: [0, 3], pr: [22.4, 4.8, 117.5], vent: [-.3, 111, 17, 4], cut: [-19, 18.5, 2], ch: 1.6,
    dc: [-3, 76.5], hdmi: [-2.8, 54.9, 1, 'HDMI', 6], bnc: [[.2, 34.5, 'sdiout'], [.2, 17.6, 'sdiin']], txt: [['6-28V DC', 6, 74], ['OUT', 10, 33.2], ['12G-SDI', 10, 24.7], ['IN', 10, 16.4]], silver: 1, step: 41.3, rec: 11,
    name: 'Bolt 4K MAX', logo: 111.2, oled: [94.8, 25, 0, 1.7], joy: [67.9, 0, 1.6], led: [56.5, 51, .4], nm: 8.2, sw1: [14.7, 12.4, 6.6], scr: [[-33, 55], [-34, 38], [-25, 28.7], [34, 26.7], [-33.5, -54.6]], bay: [-29.500, 33.4] },
  xtrx: { w: 139, h: 112, d: 27, st: 9.3, fin: 1, rib: .5, pit: 4.2, wd: 3, ant: [-53.3, -26.6, 0, 26.2, 54], hv: [0, 4], pr: [22.6, 5.1, 97.2], vent: [0, 89.5, 16.2, 4], cut: [-41.5, 40.5, 2], ch: 1.6,
    dc: [-3.1, 73.7], hdmi: [-3.1, 54.7, 1, 'HDMI', 5.7], bnc: [[-.4, 34.5, 'sdia'], [-.4, 17.600, 'sdib']], txt: [['6-28V DC', 5.7, 71.3], ['A', 9.2, 33.2], ['12G-SDI OUT', 9.2, 24.7], ['B', 9.2, 16.3]], silver: 1, step: 41, rec: 13,
    name: 'Bolt 4K MAX', logo: 91.7, oled: [74.5, 24.8, 0, 1.5], joy: [47.6, 0, 1.5], led: [36.5, 31, .3], nm: 8.9, sw1: [15, 12.8, 6.6], scr: [[-26.6, 32], [31, 32.6], [-54.6, -31.5], [54, -31.5]], bay: [-52, 29.7] },
  lttx: { w: 60, h: 103, d: 33, st: 9, fin: 1, rib: 2.4, ant: [-15.900, 14.4], hv: [1], pr: [24.6, 6.4, 89], vent: [.1, 82.6, 16.6, 4],
    dc: [-2.3, 70.7], hdmi: [-1.5, 52.6, 1, 'HDMI', 6.4], bnc: [[1.2, 32.6, 'sdiout'], [1.2, 15, 'sdiin']], txt: [['6-28V DC', 6.6, 69], ['OUT', -9.3, 32.5], ['3G-SDI', -9.3, 23.4], ['IN', -9.3, 14.5]],
    name: 'Bolt 4K LT MAX', logo: 83, oled: [65.4, 24.2, 0], joy: [40, 0], nm: 8.5, sw1: [15.3, 12.4, 6.2], scr: [], step: 40.2 },
  ltrx: { w: 122, h: 94, d: 27, st: 9.4, fin: 1, rib: .8, ant: [-45, -22.6, 0, 22.6, 45], hv: [0, 4], pr: [22.6, 5.4, 78.7], ch: 2.6,
    dc: [-5, 57.3], hdmi: [5, 56.9, -1, 'HDMI', 5.6, 13.9], bnc: [[-.8, 34.700, 'sdia'], [-.8, 16.8, 'sdib']], txt: [['6-28V DC', -4.7, 69.5], ['A', 9, 34.6], ['3G-SDI OUT', 9, 25.6], ['B', 9, 16.8]],
    name: 'Bolt 4K LT MAX', logo: 74, oled: [56.9, 26, 0], joy: [30.5, 0], nm: 7.8, sw1: [15, 13, 6.6], scr: [[-26, 33], [31, 33], [-54.6, -32], [54, -32]], bay: [-25, 20], step: 45.4, rec: 13 },
  hdtx: { w: 60, h: 103, d: 33, st: 10, sl: 46, sw: 16, rib: 2.4, ant: [-13.5, 13.2], hv: [], pr: [24.8, 5, 87.2], vent: [.4, 80.8, 16.6, 4],
    dc: [-1.3, 69.6], ccu: [-1.3, 55.6], hdmio: [-1.2, 38.1, 1, 'HDMI OUT', -6.6], hdmi: [-1.2, 18.1, 1, 'HDMI IN', -6.6], usbc: [5.7, 18.1], txt: [['6-28V DC', 7, 68.4], ['CCU', 7, 55.6]],
    name: 'Bolt 4K LT 750', logo: 81.6, oled: [63.6, 24.3, 0], joy: [38.5, 0], nm: 7.9, sw1: [13.6, 12.7, 6.1], scr: [] },
  hdrx: { w: 122, h: 94, d: 27, st: 10, sl: 104, sw: 15, rib: .8, ant: [-45, -22.4, 0, 22.4, 45], hv: [], pr: [22, 5, 77.4],
    dc: [-3.9, 62.9], ccu: [2.7, 50.1], hdmi: [-3.2, 17.4, 1, 'HDMI', 5.8], usbc: [-1.3, 35.1], txt: [['6-28V DC', 4.1, 61.8], ['CCU', -4.8, 49.6]],
    name: 'Bolt 4K LT 750', logo: 73.6, oled: [56.7, 25.8, 0], joy: [29.5, 0], nm: 8.1, sw1: [13.7, 13.6, 7.2], scr: [[-26, 33], [31, 33], [-54.6, -32], [54, -32]], bay: [-25, 20] }
};
/* also draws the Teradek Ranger: table = its own sizes, M.wide and M.ants draw its wide sides and antennas */
function Bolt4K(k, id, table = B4) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group, M = table[id] || Object.values(table)[0]; k.scene.add(root);
  const INK = '#dcdfe0', BODY = P.dark('#121416', .62), PAN = P.dark('#101214', .66), RIB = P.dark('#15181a', .6), BLK = P.dark('#060607', .5), HOLE = P.ink('#050506'), RUB = P.dark('#0a0b0c', .7), PI = Math.PI, sh = P.shape;
  const B = Bolt4KBits(k, P, s), { lemo, usb, sma, whip } = B;
  const y0 = -M.h / 2, bh = M.h - M.st, cyB = y0 + bh / 2, D0 = M.d - 2 * M.rib;
  /* chassis and antenna strip */
  const FR = k.face(root, 'left', 0, 0, 0); const hw = M.w / 2, yt = y0 + bh, c = M.ch;
  if (!M.rec) put(FR, P.pl(P.rr(M.w, bh, M.rad || 3.4, 0, cyB), D0, BODY, .7), 0, 0, -D0 / 2);
  else { /* outline with the bay for the SDI connectors and the opening in the bottom edge */
    const a = y0 + M.pr[1], b = y0 + M.step, q = [[-hw + c, y0]]; if (M.cut) { const [u, v, t] = M.cut; q.push([u - t, y0], [u, y0 + t], [v, y0 + t], [v + t, y0]); }
    q.push([hw - c, y0], [hw, y0 + c], [hw, yt - c], [hw - c, yt], [-hw + c, yt], [-hw, yt - c], [-hw, b], [-hw + M.rec, b], [-hw + M.rec, a], [-hw, a], [-hw, y0 + c]); put(FR, P.pl(q, D0, BODY, .4), 0, 0, -D0 / 2);
    const t = (D0 - M.pr[0]) / 2; for (const z of [D0 / 2 - t, -D0 / 2]) put(FR, P.pl([[-hw, a - .6], [-hw + M.rec + 1, a - .6], [-hw + M.rec + 1, b + .6], [-hw, b + .6]], t, BODY), 0, 0, z); }
  const TP = k.face(root, 'top', 0, (y0 + bh) * s, 0); if (M.sl) put(TP, rb(M.sl, M.sw, M.st, 2.2, BODY, 1.1), 0, 0, 0);
  { const mt = c => new T.MeshLambertMaterial({ color: c }); put(TP, rb(M.w - 2, D0 - 1.6, .05, 2, mt('#15171a')), 0, 0, 0); if (M.sl) put(TP, rb(M.sl - 2.4, M.sw - 2.4, .05, 1.4, mt('#15171a')), 0, 0, M.st);
    if (M.fin) { /* two fins beside each antenna: straight on the inside, sloping on the outside */
      const o = D0 / 2 - 1.8, H = M.st, fm = P.dark('#33373a', .45); put(TP, bx(M.w - 8, .2, .06, HOLE), 0, 0, .02);
      for (const x of M.ant) for (const d of [1, -1]) { const v = [[-8.5, 6.8, 0], [8.5, 6.8, 0], [8.5, o, 0], [-8.5, o, 0], [-6.2, 6.8, H], [6.2, 6.8, H], [6.2, 8.7, H], [-6.2, 8.7, H]].map(p => [p[0] * s, p[1] * d * s, p[2] * s]), F = [[4, 5, 6, 7], [0, 4, 7, 3], [1, 2, 6, 5], [3, 7, 6, 2], [0, 1, 5, 4]], n = [];
        for (const [a, b, c, e] of F) for (const i of d > 0 ? [a, b, c, a, c, e] : [a, c, b, a, e, c]) n.push(...v[i]); const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(n, 3)); G.computeVertexNormals(); const f = k.mesh(G, fm); put(TP, f, x, 0, 0); } } }
  if (id == 'hdrx') for (const x of M.ant) put(FR, cy(.75, .1, HOLE, { seg: 20 }), x, y0 + bh + M.st * .5, M.sw / 2);
  /* seam around the narrow sides */
  for (const d of ['front', 'rear']) { const F = k.face(root, d, (d == 'rear' ? 1 : -1) * M.w / 2 * s, 0, 0); for (const [a, b] of [[M.pr[2], bh - .8], [.8, M.pr[1]]]) if (b > a) put(F, bx(.22, b - a, .08, HOLE), 0, y0 + (a + b) / 2, .02); }
  /* diagonal ribs on both wide sides */
  const clip = (pts, a, b, c) => { const o = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], d = a * p[0] + b * p[1] - c, e = a * q[0] + b * q[1] - c; if (d <= 0) o.push(p); if (d * e < 0) { const t = d / (d - e); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
  const X = { k, T, P, s, M, D0, y0, bh, cyB, root, BODY, PAN, RIB, BLK, HOLE, RUB, INK, WH: c => new T.MeshLambertMaterial({ color: c }) };
  if (M.wide) M.wide(X); else for (const side of [1, -1]) { const F = k.face(root, side > 0 ? 'left' : 'right', 0, cyB * s, side * D0 / 2 * s), e = M.rib > 1 ? .1 : .9, a = M.w / 2 - e, b = bh / 2 - e, yb = M.cut ? M.cut[2] : 0, g = new T.Group; if (side < 0) g.scale.x = 1;
    const m = side > 0 ? 1 : -1, pit = M.pit || 11, wd = M.wd || 8.9, N = Math.ceil((M.w + bh) / pit / 2) + 1;
    for (let i = -N; i <= N; i++) { const x = i * pit; let q = [[x - wd / 2 - 90, 90], [x + wd / 2 - 90, 90], [x + wd / 2 + 90, -90], [x - wd / 2 + 90, -90]]; if (m < 0) q = q.map(p => [-p[0], p[1]]).reverse(); q = q.reverse(); q = clip(clip(clip(clip(q, 1, 0, a), -1, 0, a), 0, 1, b), 0, -1, b - yb); for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) q = clip(q, sx, sy, a + b - 2); if (q.length > 2) g.add(P.pl(q, M.rib, RIB, Math.min(.3, M.rib * .35))); }
    if (side > 0) { g.add(P.pl([[-25, 7], [-13, -7], [25, -7], [13, 7]].reverse(), M.rib, RIB, .1)); put(g, P.text('TERADEK', 4.6, { color: INK, w: 700 }), 0, 0, M.rib + .06);
      for (const [x, y] of M.scr) { put(g, cy(2.5, .1, BLK, { seg: 28 }), x, y, M.rib); put(g, cy(1.45, .06, HOLE, { seg: 24 }), x, y, M.rib + .1); }
      if (M.bay) { const q = rb(16, 9, .12, 3, BLK); q.rotation.z = -PI / 4; put(g, q, M.bay[0], M.bay[1], M.rib - .02); } }
    F.add(g); }
  /* inset panel on a narrow side: thin groove around a flat plate */
  const panel = (F, lo) => { const [w, a0, b] = M.pr, a = lo || a0, y = y0 + (a + b) / 2; put(F, rb(w + .7, b - a + .7, .06, 3.3, HOLE), 0, y, 0); put(F, rb(w, b - a, .3, 3, PAN, .1), 0, y, .04); };
  const Z = .34;
  /* connector side */
  const C = k.face(root, 'front', -M.w / 2 * s, 0, 0); panel(C, M.rec && M.step); const RZ = M.rec ? -M.rec : 0; if (M.rec) put(TP, k.mesh(new T.PlaneGeometry((M.rec - .4) * s, (M.pr[0] - .2) * s), new T.MeshLambertMaterial({ color: '#0d0e10' })), -M.w / 2 + M.rec / 2, 0, M.pr[1] - bh + .06);
  if (M.rec) put(C, bx(M.pr[0], M.step - M.pr[1], .1, P.dark('#0b0c0d', .7)), 0, y0 + (M.step + M.pr[1]) / 2, RZ + .02);
  const add = (n, o, x, y, z = Z, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(C, o, x, y0 + y, z); return o; }, vt = (t, x, y, h = 1.5) => { const g = new T.Group; g.add(P.text(t, h, { color: INK, w: 600 })); g.rotation.z = PI / 2; put(C, g, x, y0 + y, M.rec && y < M.step ? RZ + .2 : Z + .06); };
  if (M.vent) { const g = new T.Group, [x, y, w, n] = M.vent; for (let i = 0; i < n; i++) put(g, rb(w, 1.15, .08, .57, HOLE), 0, (i - (n - 1) / 2) * 2.3, 0); add('vent', g, x, y); }
  if (M.step && !M.rec) put(C, bx(M.pr[0], .22, .05, HOLE), 0, y0 + M.step, Z);
  /* locking round connector, 0B size: castellated nut, shell with a red dot, insert with pins */
  add('dc', lemo(2), ...M.dc); if (M.ccu) add('ccu', lemo(5), ...M.ccu);
  const hd = (n, [x, y, r, t, tx, ty]) => { const g = new T.Group, h = P.hdmi(); h.rotation.z = r * PI / 2; g.add(h); add(n, g, x, y); vt(t, tx, y + (ty || 0)); };
  hd('hdmi', M.hdmi); if (M.hdmio) hd('hdmiout', M.hdmio);
  if (M.usbc) { const g = new T.Group, h = P.usbc(); h.rotation.z = PI / 2; g.add(h); add('usbc', g, ...M.usbc);
    /* USB trident, lying on its side */
    const u = usb(); u.rotation.z = PI / 2; put(C, u, M.usbc[0] + 3.6, y0 + M.usbc[1], Z + .06); }
  /* BNC, gold on the LT and nickel on the 4K */
  const GOLD = M.silver ? P.NI : P.GOLD, gbnc = () => B.bnc(GOLD);
  for (const [x, y, n] of M.bnc || []) add(n, gbnc(), x, y, M.rec ? RZ + .1 : Z, { zoom: 5.4 });
  for (const [t, x, y] of M.txt) vt(t, x, y);
  /* polarity symbol: minus, plus, round socket */
  { const t = M.txt[0], y = y0 + t[2] + 7.6, x = t[1] + .1, L = (w, h, a, b) => put(C, P.flat(bx(w, h, .04, P.ink(INK))), a, b, Z + .06); put(C, P.flat(k.mesh(new T.RingGeometry(1.05 * s, 1.3 * s, 28), P.ink(INK))), x, y, Z + .07); for (const d of [-.4, .4]) put(C, cy(.2, .04, P.ink(INK), { seg: 12 }), x, y + d, Z + .06); L(.2, .8, x - 1.5, y + 1.6); L(.9, .2, x + 1.5, y + 1.6); L(.2, .9, x + 1.5, y + 1.6); }
  /* display side */
  const R = k.face(root, 'rear', M.w / 2 * s, 0, 0); panel(R); put(R, P.text('TERADEK', 2.2, { color: INK, w: 700 }), 0, y0 + M.logo, Z + .06); put(R, P.text(M.name, 1.95, { color: INK, w: 500 }), 0, y0 + M.nm, Z + .06);
  const rec = (w, h, r) => { const g = new T.Group; put(g, rb(w + 1, h + 1, .06, r + .5, P.dark('#1b1e20', .5)), 0, 0, 0); put(g, rb(w, h, .06, r, P.ink('#060708')), 0, 0, .05); return g; };
  { const g = new T.Group, [y, h, big, ox = 0] = M.oled, L = big ? 22.4 : h - 1.6, w = big ? 6 : 6; if (big) g.add(rec(11, h - 1, 3)); put(g, rb(w + 1, L + 1, .12, .8, P.dark('#060609', .15)), 0, 0, .1); const m = k.screen(L * s, w * s, 1024, (c, w, h, st) => B6_OLED(c, w, h, st && st.b6 && st.b6.u == id ? st : { b6: (M.start || B4_START)(id) })), q = new T.Group; q.add(m); q.rotation.z = -PI / 2; put(g, q, 0, 0, .26); k.part('oled', g, { zoom: 5.4 }); put(R, g, ox, y0 + y, Z); }
  { const g = new T.Group, [y, big, ox = 0] = M.joy; if (big) { put(g, rg(7.7, 7.1, .1, P.dark('#1b1e20', .5)), 0, 0, 0); g.add(cy(7.1, .06, P.ink('#070809'), { seg: 48 })); put(g, cy(4.4, .06, HOLE, { seg: 40 }), 0, 0, .05); } else g.add(rg(4.2, 3.9, .12, HOLE)); put(g, cy(big ? 2.9 : 3.7, big ? 1 : 1.3, P.dark('#0c0d0e', .8), { top: big ? 2.6 : 3.4 }), 0, 0, .06); if (!big) put(g, cy(2.6, .06, P.dark('#08090a', .9)), 0, 0, 1.36); k.part('joy', g, { zoom: 4.8, press: .012 }); put(R, g, ox, y0 + y, Z); }
  { const g = new T.Group, [y, w, h] = M.sw1; g.add(rec(w, h, h * .38)); put(g, rb(w * .62, h * .46, 1.1, h * .2, P.dark('#0c0d0e', .6), .3), 0, 0, .1); put(g, P.flat(rb(w * .48, .75, .06, .37, P.ink('#2ea0e6'))), 0, h * .06, 1.2); k.part('power', g, { zoom: 4.8 }); put(R, g, 0, y0 + y, Z); }
  /* status lights with a cloud and a camera */
  if (M.led) { const ln = (g, pts) => pts.slice(1).forEach((b, i) => { const a = pts[i], q = bx(Math.hypot(b[0] - a[0], b[1] - a[1]) + .1, .2, .04, P.ink(INK)); q.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(g, P.flat(q), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }), [y1, y2, x] = M.led;
    const cl = [[-1.1, -.9], [1.1, -.9], [1.55, -.6], [1.6, -.1], [1.2, .3], [.8, .3], [.6, .8], [.1, 1.05], [-.5, .85], [-.8, .3], [-1.4, .1], [-1.6, -.4], [-1.1, -.9]], cam = [[-1.5, -1], [.9, -1], [.9, .9], [-1.5, .9], [-1.5, -1]], len = [[.9, -.5], [1.6, -.9], [1.6, .8], [.9, .4]];
    for (const [n, y, ls] of [['net', y1, [cl]], ['vid', y2, [cam, len]]]) { const g = new T.Group; put(g, rb(7.6, 4, .02, 1, PAN), 1.7, 0, -.02); ls.forEach(l => ln(g, l)); put(g, cy(.45, .08, P.ink('#5fb8f0'), { seg: 20 }), 3.4, 0, 0); k.part(n, g, { zoom: 4.2 }); put(R, g, x - 3.4, y0 + y, Z + .06); } }
  /* antenna connectors, RP-SMA */
  const AT = k.face(root, 'top', 0, (M.fin ? yt : M.h / 2) * s, 0);
  if (M.ants) M.ants({ ...X, AT }); else for (const x of M.ant) { const g = sma(); k.part('sma', g, { zoom: M.smz || 5.4, el: -.75, az: .3 }); put(AT, g, x, 0, 0); }
  /* accessory: the antennas, in the arrangement of the photos */
  if (!M.ants) { const A = new T.Group; AT.add(A); M.ant.forEach((x, i) => { const g = new T.Group, H = M.hv.includes(i);
      g.add(whip(H));
      k.part(H ? 'hant' : 'vant', g, { zoom: 14, el: -1.15, az: .25 }); put(A, g, x, 0, 0); }); k.extra('ant', A); }
  P.backlight(root); P.finish(root);
}
/* small parts that the Ranger Mk II and Micro use too: power and USB connector, USB symbol, BNC, RP-SMA and the two kinds of antenna */
function Bolt4KBits(k, P, s) {
  const T = k.T, { rb, cy, rg, bx, put } = P, PI = Math.PI, INK = '#dcdfe0', BLK = P.dark('#060607', .5), HOLE = P.ink('#050506'), RUB = P.dark('#0a0b0c', .7);
  const lemo = n => { const g = new T.Group, nut = k.mat('#8b8e90', { metalness: .8, roughness: .4 }); g.add(cy(5.9, .7, nut, { seg: 48 })); put(g, rg(5.5, 4.4, 1.7, nut), 0, 0, .7); for (let i = 0; i < 4; i++) { const t = i * PI / 2 + PI / 4, c = bx(1, .9, .7, P.ink('#2a2c2e')); c.rotation.z = t; put(g, c, Math.cos(t) * 5.1, Math.sin(t) * 5.1, 2.12); } put(g, rg(4.3, 3.5, 2.6, nut), 0, 0, .7); put(g, cy(3.5, .2, HOLE), 0, 0, .8); put(g, cy(2.35, 1, P.dark('#4b4035', .8), { seg: 32 }), 0, 0, .9); put(g, bx(.9, .9, .2, P.ink('#b01c1c')), -3.9, 0, 3.25);
    if (n == 2) for (const x of [-1, 1]) { put(g, cy(.55, .5, P.GOLD, { seg: 16 }), x, 0, 1.9); } else for (let i = 0; i < 5; i++) { const t = PI / 2 + i * PI * .4; put(g, cy(.42, .5, P.GOLD, { seg: 16 }), Math.cos(t) * 1.45, Math.sin(t) * 1.45, 1.9); } return g; };
  const usb = () => { const u = new T.Group, l = (a, b) => { const q = bx(Math.hypot(b[0] - a[0], b[1] - a[1]), .24, .04, P.ink(INK)); q.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(u, P.flat(q), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }; l([-1.7, 0], [1.6, 0]); l([-.9, 0], [-.1, .75]); l([-.1, .75], [.6, .75]); l([-.4, 0], [.3, -.75]); l([.3, -.75], [.9, -.75]); put(u, cy(.42, .05, P.ink(INK), { seg: 16 }), -1.7, 0); put(u, P.pl([[1.5, -.4], [2.2, 0], [1.5, .4]], .05, P.ink(INK)), 0, 0); return u; };
  const bnc = GOLD => { const g = new T.Group, L = 13; g.add(cy(7, 1.2, GOLD, { seg: 48 })); for (let i = 0; i < 36; i++) { const t = i * PI / 18, b = bx(.5, .7, 1.2, GOLD); b.rotation.z = t; put(g, b, Math.cos(t) * 7, Math.sin(t) * 7, .6); } put(g, rg(6, 4.75, 2.4, GOLD), 0, 0, 1.2); put(g, rg(5.4, 4.75, L - 3.4, GOLD), 0, 0, 3.4); put(g, rg(5.75, 4.75, .8, GOLD), 0, 0, L - .8); put(g, cy(4.75, .3, HOLE), 0, 0, 3); put(g, rg(4.3, 3.2, L - 4.4, GOLD), 0, 0, 3.2); put(g, cy(3.2, L - 4.8, P.WHT), 0, 0, 3.2); put(g, rg(1.2, .5, 1.3, P.GOLD), 0, 0, L - 1.9); put(g, cy(.5, .2, HOLE), 0, 0, L - 1.4); for (const a of [1, -1]) { const p = cy(.95, 1.7, GOLD, { seg: 16 }), h = new T.Group; p.rotation.x = -a * PI / 2; h.add(p); put(g, h, 0, a * 5.3, L - 4.2); } return g; };
  const sma = () => { const b = new T.Group; const GOLD = P.GOLD; b.add(cy(4.6, 1.6, GOLD, { seg: 6 })); for (let j = 0; j < 8; j++) put(b, rg(3.1, 2.3, .4, GOLD), 0, 0, 1.6 + j * .72); put(b, rg(2.9, 2.3, 7.2, GOLD), 0, 0, .3); put(b, cy(2.3, .1, HOLE), 0, 0, 1.7); put(b, cy(1.7, 5.4, P.WHT), 0, 0, 1.6); put(b, cy(.5, .12, HOLE), 0, 0, 7); return b; };
  /* H = with the flat round head */
  const whip = H => { const g = new T.Group;
      if (H) { g.add(cy(4.6, 16, RUB, { top: 3.6, seg: 32 })); for (let j = 0; j < 12; j++) { const t = j * PI / 6, c = bx(.6, .6, 8, BLK); c.rotation.z = t; put(g, c, Math.cos(t) * 4.4, Math.sin(t) * 4.4, 5); } put(g, cy(3.2, 82, P.dark('#0c0d0f', .4), { seg: 28 }), 0, 0, 16); put(g, cy(3.4, 9, RUB, { top: 5.2, seg: 32 }), 0, 0, 97); put(g, cy(17.4, 2.2, RUB, { top: 19, seg: 64 }), 0, 0, 105.5); put(g, cy(19, 10, P.dark('#101113', .5), { seg: 64 }), 0, 0, 107.7); put(g, cy(19, 1, P.dark('#15171a', .5), { top: 17.8, seg: 64 }), 0, 0, 117.7); }
      else { g.add(cy(4.3, 3, BLK, { seg: 24 })); put(g, cy(4.3, 11, RUB, { seg: 32 }), 0, 0, 3); put(g, rg(4.35, 4, .5, BLK), 0, 0, 14); put(g, cy(4.4, 22, RUB, { top: 4.2, seg: 32 }), 0, 0, 14.5); put(g, cy(4.2, 41, RUB, { top: 3.5, seg: 32 }), 0, 0, 36.500); put(g, rg(3.6, 3.3, .5, BLK), 0, 0, 77.5); put(g, cy(3.5, 7, RUB, { seg: 32 }), 0, 0, 78); put(g, k.mesh(new T.SphereGeometry(3.5 * s, 24, 14), RUB), 0, 0, 85); }
    return g; };
  return { lemo, usb, bnc, sma, whip };
}
