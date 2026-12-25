/* 3D models of the Teradek Bolt 6 transmitters and receivers. Millimetres; x = from the connector side to the display side, y = up, z = towards you.
   Sizes from the manual, pages 122, 125 and 129. Connector side and display side measured in the photos on pages 7, 21 and 34, wide side and antennas in the photo on page 109. */
const B6 = {
  /* w h d size with the antenna strip; st = strip height; sl, sw = strip length and width; rib = depth of the ribs; c = connector side; p = display side, heights from the bottom */
  xttx: { w: 79, h: 132, d: 27, st: 11.8, sl: 68, sw: 15, rib: .8, ant: [-26.7, -8.2, 9.2, 27.2], hv: [0, 3], pr: [22.4, 5.8, 114], vent: [-.4, 106.2, 15, 4],
    dc: [.5, 90.8], usb5: [.5, 76.3], hdmi: [-3.4, 48.9, 1, 'HDMI IN', 1.4], usbc: [5.6, 48.9], bnc: [[-.6, 30.9, 'sdiout'], [-.6, 13.6, 'sdiin']], txt: [['6-28V DC', 7, 89.5], ['3A MAX', 8.9, 89.5], ['USB', 7.9, 76], ['OUT', 7.8, 31], ['12G-SDI', 7.8, 23], ['IN', 7.8, 15.4]],
    name: 'Bolt 6 XT MAX', logo: 110.4, oled: [93.2, 28.6, 1], joy: [66.4, 1], nm: 24.2, sw1: [15.6, 18, 12.4], scr: [[-32, 54], [33, 26], [33, -30], [-32, -53]], patch: [[-35, 47], [-25.5, 24]] },
  xtrx: { w: 139, h: 112, d: 27, st: 11.4, sl: 124, sw: 15, rib: .8, ant: [-53, -26.5, 0, 26.5, 53], hv: [0, 4], pr: [22.4, 5.8, 94], vent: [-.8, 88.4, 13.8, 3],
    dc: [-3.5, 77.9], usb5: [3.5, 65.8], hdmi: [-3.4, 48.9, 1, 'HDMI OUT', 1.9], usbc: [5.8, 48.9], bnc: [[-.5, 30.6, 'sdi2'], [-.3, 13.6, 'sdi1']], txt: [['6-28V DC', 5.8, 78], ['3A MAX', 7.7, 78], ['USB', -4, 65.4], ['2', 8.8, 29.4], ['12G-SDI OUT', 8.8, 22.2], ['1', 8.8, 13.6]],
    name: 'Bolt 6 XT MAX', logo: 91, oled: [73.2, 29.5, 1], joy: [47.7, 1], nm: 24.4, sw1: [15.2, 18, 12.4], scr: [[-27, 33], [32, 33], [-56.6, -33], [56, -33]], patch: [[-48.6, 30], [-25.6, 20]] },
  lttx: { w: 60, h: 103, d: 33, st: 9, sl: 46, sw: 16.4, rib: 2.4, ant: [-13.5, 13.2], hv: [0], pr: [24.6, 6.4, 89], vent: [.1, 82.2, 16.4, 4],
    dc: [-2.2, 70.3], hdmi: [-1.5, 52.7, 1, 'HDMI', 7.9], bnc: [[1.2, 32.7, 'sdiout'], [1.2, 15, 'sdiin']], txt: [['6-28V DC', 6.3, 68.8], ['OUT', -9.3, 32.5], ['3G-SDI', -9.3, 23.6], ['IN', -9.3, 14.6]],
    name: 'Bolt 6 LT MAX', logo: 81.7, oled: [63.7, 24.4, 0], joy: [38.6, 0], nm: 8, sw1: [13.8, 12.6, 6.7], scr: [], patch: [], step: 40.2 },
  ltrx: { w: 122, h: 94, d: 27, st: 10, sl: 104, sw: 16, rib: .8, ant: [-45, -22.4, 0, 22.4, 45], hv: [0, 4], pr: [22.6, 5.4, 78.7],
    dc: [-5, 57.3], hdmi: [5, 56.9, -1, 'HDMI', 5.6, 13.9], bnc: [[-.8, 34.7, 'sdia'], [-.8, 16.8, 'sdib']], txt: [['6-28V DC', -4.7, 69.5], ['A', 9, 34.6], ['3G-SDI OUT', 9, 25.6], ['B', 9, 16.8]],
    name: 'Bolt 6 LT MAX', logo: 74, oled: [56.9, 26, 0], joy: [29.5, 0], nm: 7.8, sw1: [13.7, 13, 6.9], scr: [[-26, 33], [31, 33], [-54.6, -32], [54, -32]], patch: [[-25, 20]], step: 45.4, deep: 1 },
  hdtx: { w: 60, h: 103, d: 33, st: 10, sl: 46, sw: 16, rib: 2.4, ant: [-13.5, 13.2], hv: [], pr: [24.8, 5, 87.2], vent: [.4, 80.8, 16.6, 4],
    dc: [-1.3, 69.6], usb5: [-1.3, 55.6], hdmio: [-1.2, 38.1, 1, 'HDMI OUT', -6.6], hdmi: [-1.2, 18.1, 1, 'HDMI IN', -6.6], usbc: [5.7, 18.1], txt: [['6-28V DC', 7, 68.4], ['USB', 7, 55.6]],
    name: 'Bolt 6 LT HDMI', logo: 81.6, oled: [63.6, 24.3, 0], joy: [38.5, 0], nm: 7.9, sw1: [13.6, 12.7, 6.1], scr: [], patch: [] },
  hdrx: { w: 122, h: 94, d: 25, st: 10, sl: 104, sw: 15, rib: .8, ant: [-45, -22.4, 0, 22.4, 45], hv: [], pr: [21, 5, 77.4],
    dc: [-3.9, 62.9], usb5: [2.7, 50.1], hdmi: [-3.2, 17.4, 1, 'HDMI', 5.8], usbc: [-1.3, 35.1], txt: [['6-28V DC', 4.1, 61.8], ['USB', -4.8, 49.6]],
    name: 'Bolt 6 LT HDMI', logo: 73.6, oled: [56.7, 25.8, 0], joy: [29.5, 0], nm: 8.1, sw1: [13.7, 13.6, 7.2], scr: [[-26, 33], [31, 33], [-54.6, -32], [54, -32]], patch: [[-25, 20]] }
};
function Bolt6(k, id) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group, M = B6[id] || B6.xttx; k.scene.add(root);
  const INK = '#dcdfe0', BODY = P.dark('#121416', .62), PAN = P.dark('#101214', .66), RIB = P.dark('#15181a', .6), BLK = P.dark('#060607', .5), HOLE = P.ink('#050506'), RUB = P.dark('#0a0b0c', .7), GOLD = P.GOLD, PI = Math.PI, sh = P.shape;
  const y0 = -M.h / 2, bh = M.h - M.st, cyB = y0 + bh / 2, D0 = M.d - 2 * M.rib;
  /* chassis and antenna strip */
  const FR = k.face(root, 'left', 0, 0, 0); put(FR, P.pl(P.rr(M.w, bh, 3.4, 0, cyB), D0, BODY, .7), 0, 0, -D0 / 2);
  const TP = k.face(root, 'top', 0, (y0 + bh) * s, 0); put(TP, rb(M.sl, M.sw, M.st, 2.2, BODY, 1.1), 0, 0, 0);
  { const mt = c => new T.MeshLambertMaterial({ color: c }); put(TP, rb(M.w - 2, D0 - 1.6, .05, 2, mt('#15171a')), 0, 0, 0); put(TP, rb(M.sl - 2.4, M.sw - 2.4, .05, 1.4, mt('#15171a')), 0, 0, M.st); }
  if (!['lttx', 'hdtx'].includes(id)) for (const x of M.ant) put(FR, cy(.75, .1, HOLE, { seg: 20 }), x, y0 + bh + M.st * .5, M.sw / 2);
  /* seam around the narrow sides */
  for (const d of ['front', 'rear']) { const F = k.face(root, d, (d == 'rear' ? 1 : -1) * M.w / 2 * s, 0, 0); for (const [a, b] of [[M.pr[2], bh - .8], [.8, M.pr[1]]]) if (b > a) put(F, bx(.22, b - a, .08, HOLE), 0, y0 + (a + b) / 2, .02); }
  /* diagonal ribs on both wide sides */
  const clip = (pts, a, b, c) => { const o = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], d = a * p[0] + b * p[1] - c, e = a * q[0] + b * q[1] - c; if (d <= 0) o.push(p); if (d * e < 0) { const t = d / (d - e); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
  for (const side of [1, -1]) { const F = k.face(root, side > 0 ? 'left' : 'right', 0, cyB * s, side * D0 / 2 * s), e = M.rib > 1 ? .1 : .9, a = M.w / 2 - e, b = bh / 2 - e, g = new T.Group; if (side < 0) g.scale.x = 1;
    const m = side > 0 ? 1 : -1, pit = 11, wd = 8.9, N = Math.ceil((M.w + bh) / pit / 2) + 1;
    for (let i = -N; i <= N; i++) { const x = i * pit; let q = [[x - wd / 2 - 90, 90], [x + wd / 2 - 90, 90], [x + wd / 2 + 90, -90], [x - wd / 2 + 90, -90]]; if (m < 0) q = q.map(p => [-p[0], p[1]]).reverse(); q = q.reverse(); q = clip(clip(clip(clip(q, 1, 0, a), -1, 0, a), 0, 1, b), 0, -1, b); for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) q = clip(q, sx, sy, a + b - 2); if (q.length > 2) g.add(P.pl(q, M.rib, RIB, Math.min(.3, M.rib * .35))); }
    if (side > 0) { g.add(P.pl([[-25, 7], [-13, -7], [25, -7], [13, 7]].reverse(), M.rib, RIB, .1)); put(g, P.text('TERADEK', 4.6, { color: INK, w: 700 }), 0, 0, M.rib + .06);
      for (const [x, y] of M.scr) { put(g, cy(2.5, .1, BLK, { seg: 28 }), x, y, M.rib); put(g, cy(1.45, .06, HOLE, { seg: 24 }), x, y, M.rib + .1); }
      for (const [x, y] of M.patch) put(g, cy(1.3, .08, BLK, { seg: 24 }), x, y, M.rib); }
    F.add(g); }
  /* inset panel on a narrow side: thin groove around a flat plate */
  const panel = F => { const [w, a, b] = M.pr, y = y0 + (a + b) / 2; put(F, rb(w + .7, b - a + .7, .06, 3.3, HOLE), 0, y, 0); put(F, rb(w, b - a, .3, 3, PAN, .1), 0, y, .04); };
  const Z = .34;
  /* connector side */
  const C = k.face(root, 'front', -M.w / 2 * s, 0, 0); panel(C);
  const add = (n, o, x, y, z = Z, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(C, o, x, y0 + y, z); return o; }, vt = (t, x, y, h = 1.5) => { const g = new T.Group; g.add(P.text(t, h, { color: INK, w: 600 })); g.rotation.z = PI / 2; put(C, g, x, y0 + y, Z + (M.deep ? .16 : .06)); };
  if (M.vent) { const g = new T.Group, [x, y, w, n] = M.vent; for (let i = 0; i < n; i++) put(g, rb(w, 1.15, .08, .57, HOLE), 0, (i - (n - 1) / 2) * 2.3, 0); add('vent', g, x, y); }
  if (M.deep) { put(C, rb(M.pr[0] - .8, 35.6, .08, 2.4, P.dark('#08090a', .7)), 0, y0 + 25.4, Z); put(C, bx(M.pr[0] - .8, .5, .5, BLK), 0, y0 + 43.4, Z); }
  else if (M.step) put(C, bx(M.pr[0], .22, .05, HOLE), 0, y0 + M.step, Z);
  /* locking round connector, 0B size: castellated nut, shell with a red dot, insert with pins */
  const lemo = n => { const g = new T.Group, nut = k.mat('#8b8e90', { metalness: .8, roughness: .4 }); g.add(cy(5.9, .7, nut, { seg: 48 })); put(g, rg(5.5, 4.4, 1.7, nut), 0, 0, .7); for (let i = 0; i < 4; i++) { const t = i * PI / 2 + PI / 4, c = bx(1, .9, .7, P.ink('#2a2c2e')); c.rotation.z = t; put(g, c, Math.cos(t) * 5.1, Math.sin(t) * 5.1, 2.12); } put(g, rg(4.3, 3.5, 2.6, nut), 0, 0, .7); put(g, cy(3.5, .2, HOLE), 0, 0, .8); put(g, cy(2.35, 1, P.dark('#4b4035', .8), { seg: 32 }), 0, 0, .9); put(g, bx(.9, .9, .2, P.ink('#b01c1c')), -3.9, 0, 3.25);
    if (n == 2) for (const x of [-1, 1]) { put(g, cy(.55, .5, GOLD, { seg: 16 }), x, 0, 1.9); } else for (let i = 0; i < 5; i++) { const t = PI / 2 + i * PI * .4; put(g, cy(.42, .5, GOLD, { seg: 16 }), Math.cos(t) * 1.45, Math.sin(t) * 1.45, 1.9); } return g; };
  add('dc', lemo(2), ...M.dc); if (M.usb5) add('usb5', lemo(5), ...M.usb5);
  const hd = (n, [x, y, r, t, tx, ty]) => { const g = new T.Group, h = P.hdmi(); h.rotation.z = r * PI / 2; g.add(h); add(n, g, x, y); vt(t, tx, y + (ty || 0)); };
  hd('hdmi', M.hdmi); if (M.hdmio) hd('hdmiout', M.hdmio);
  if (M.usbc) { const g = new T.Group, h = P.usbc(); h.rotation.z = PI / 2; g.add(h); add('usbc', g, ...M.usbc);
    /* USB trident, lying on its side */
    const u = new T.Group, l = (a, b) => { const q = bx(Math.hypot(b[0] - a[0], b[1] - a[1]), .24, .04, P.ink(INK)); q.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(u, P.flat(q), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }; l([-1.7, 0], [1.6, 0]); l([-.9, 0], [-.1, .75]); l([-.1, .75], [.6, .75]); l([-.4, 0], [.3, -.75]); l([.3, -.75], [.9, -.75]); put(u, cy(.42, .05, P.ink(INK), { seg: 16 }), -1.7, 0); put(u, P.pl([[1.5, -.4], [2.2, 0], [1.5, .4]], .05, P.ink(INK)), 0, 0); u.rotation.z = PI / 2; put(C, u, M.usbc[0] + 3.6, y0 + M.usbc[1], Z + .06); }
  /* gold BNC: P.bnc in gold */
  const gbnc = () => { const g = new T.Group, L = 13; g.add(cy(7, 1.2, GOLD, { seg: 48 })); for (let i = 0; i < 36; i++) { const t = i * PI / 18, b = bx(.5, .7, 1.2, GOLD); b.rotation.z = t; put(g, b, Math.cos(t) * 7, Math.sin(t) * 7, .6); } put(g, rg(6, 4.75, 2.4, GOLD), 0, 0, 1.2); put(g, rg(5.4, 4.75, L - 3.4, GOLD), 0, 0, 3.4); put(g, rg(5.75, 4.75, .8, GOLD), 0, 0, L - .8); put(g, cy(4.75, .3, HOLE), 0, 0, 3); put(g, rg(4.3, 3.2, L - 4.4, GOLD), 0, 0, 3.2); put(g, cy(3.2, L - 4.8, P.WHT), 0, 0, 3.2); put(g, rg(1.2, .5, 1.3, GOLD), 0, 0, L - 1.9); put(g, cy(.5, .2, HOLE), 0, 0, L - 1.4); for (const a of [1, -1]) { const p = cy(.95, 1.7, GOLD, { seg: 16 }), h = new T.Group; p.rotation.x = -a * PI / 2; h.add(p); put(g, h, 0, a * 5.3, L - 4.2); } return g; };
  for (const [x, y, n] of M.bnc || []) add(n, gbnc(), x, y, M.deep ? Z + .1 : Z, { zoom: 5.4 });
  for (const [t, x, y] of M.txt) vt(t, x, y);
  /* polarity symbol: minus, plus, round socket */
  { const t = M.txt[0], y = y0 + t[2] + 7.6, x = t[1] + .1, L = (w, h, a, b) => put(C, P.flat(bx(w, h, .04, P.ink(INK))), a, b, Z + .06); put(C, P.flat(k.mesh(new T.RingGeometry(1.05 * s, 1.3 * s, 28), P.ink(INK))), x, y, Z + .07); for (const d of [-.4, .4]) put(C, cy(.2, .04, P.ink(INK), { seg: 12 }), x, y + d, Z + .06); L(.2, .8, x - 1.5, y + 1.6); L(.9, .2, x + 1.5, y + 1.6); L(.2, .9, x + 1.5, y + 1.6); }
  /* display side */
  const R = k.face(root, 'rear', M.w / 2 * s, 0, 0); panel(R); put(R, P.text('TERADEK', 2.2, { color: INK, w: 700 }), 0, y0 + M.logo, Z + .06); put(R, P.text(M.name, 1.95, { color: INK, w: 500 }), 0, y0 + M.nm, Z + .06);
  const rec = (w, h, r) => { const g = new T.Group; put(g, rb(w + 1, h + 1, .06, r + .5, P.dark('#1b1e20', .5)), 0, 0, 0); put(g, rb(w, h, .06, r, P.ink('#060708')), 0, 0, .05); return g; };
  { const g = new T.Group, [y, h, big] = M.oled, L = big ? 22.4 : h - 1.6, w = big ? 6 : 6; if (big) g.add(rec(11, h - 1, 3)); put(g, rb(w + 1, L + 1, .12, .8, P.dark('#060609', .15)), 0, 0, .1); const m = k.screen(L * s, w * s, 1024, (c, w, h, st) => B6_OLED(c, w, h, st && st.b6 && st.b6.u == id ? st : { b6: B6_START(id) })), q = new T.Group; q.add(m); q.rotation.z = -PI / 2; put(g, q, 0, 0, .26); k.part('oled', g, { zoom: 5.4 }); put(R, g, 0, y0 + y, Z); }
  { const g = new T.Group, [y, big] = M.joy; if (big) { put(g, rg(7.7, 7.1, .1, P.dark('#1b1e20', .5)), 0, 0, 0); g.add(cy(7.1, .06, P.ink('#070809'), { seg: 48 })); put(g, cy(4.4, .06, HOLE, { seg: 40 }), 0, 0, .05); } else g.add(rg(4.2, 3.9, .12, HOLE)); put(g, cy(big ? 2.9 : 3.7, big ? 1 : 1.3, P.dark('#0c0d0e', .8), { top: big ? 2.6 : 3.4 }), 0, 0, .06); if (!big) put(g, cy(2.6, .06, P.dark('#08090a', .9)), 0, 0, 1.36); k.part('joy', g, { zoom: 4.8, press: .012 }); put(R, g, 0, y0 + y, Z); }
  { const g = new T.Group, [y, w, h] = M.sw1; g.add(rec(w, h, h * .38)); put(g, rb(w * .62, h * .46, 1.1, h * .2, P.dark('#0c0d0e', .6), .3), 0, 0, .1); put(g, P.flat(rb(w * .48, .75, .06, .37, P.ink('#2ea0e6'))), 0, h * .06, 1.2); k.part('power', g, { zoom: 4.8 }); put(R, g, 0, y0 + y, Z); }
  /* antenna connectors, RP-SMA */
  const AT = k.face(root, 'top', 0, M.h / 2 * s, 0), sma = () => { const b = new T.Group; b.add(cy(3.9, .4, GOLD, { seg: 40 })); for (let j = 0; j < 8; j++) put(b, rg(3.1, 2.3, .4, GOLD), 0, 0, .4 + j * .72); put(b, rg(2.9, 2.3, 6.2, GOLD), 0, 0, .3); put(b, cy(2.3, .1, HOLE), 0, 0, .5); put(b, cy(1.7, 5, P.WHT), 0, 0, .5); put(b, cy(.5, .12, HOLE), 0, 0, 5.5); return b; };
  for (const x of M.ant) { const g = sma(); k.part('sma', g, { zoom: 5.4, el: -.75, az: .3 }); put(AT, g, x, 0, 0); }
  /* accessory: the antennas, in the arrangement of the photos */
  { const A = new T.Group; AT.add(A); M.ant.forEach((x, i) => { const g = new T.Group, H = M.hv.includes(i);
      if (H) { g.add(cy(4.6, 16, RUB, { top: 3.6, seg: 32 })); for (let j = 0; j < 12; j++) { const t = j * PI / 6, c = bx(.6, .6, 8, BLK); c.rotation.z = t; put(g, c, Math.cos(t) * 4.4, Math.sin(t) * 4.4, 5); } put(g, cy(3.2, 82, P.dark('#0c0d0f', .4), { seg: 28 }), 0, 0, 16); put(g, cy(3.4, 9, RUB, { top: 5.2, seg: 32 }), 0, 0, 97); put(g, cy(17.4, 2.2, RUB, { top: 19, seg: 64 }), 0, 0, 105.5); put(g, cy(19, 10, P.dark('#101113', .5), { seg: 64 }), 0, 0, 107.7); put(g, cy(19, 1, P.dark('#15171a', .5), { top: 17.8, seg: 64 }), 0, 0, 117.7); }
      else { g.add(cy(4.3, 3, BLK, { seg: 24 })); put(g, cy(4.3, 11, RUB, { seg: 32 }), 0, 0, 3); put(g, rg(4.35, 4, .5, BLK), 0, 0, 14); put(g, cy(4.4, 22, RUB, { top: 4.2, seg: 32 }), 0, 0, 14.5); put(g, cy(4.2, 41, RUB, { top: 3.5, seg: 32 }), 0, 0, 36.500); put(g, rg(3.6, 3.3, .5, BLK), 0, 0, 77.5); put(g, cy(3.5, 7, RUB, { seg: 32 }), 0, 0, 78); put(g, k.mesh(new T.SphereGeometry(3.5 * s, 24, 14), RUB), 0, 0, 85); }
      k.part(H ? 'hant' : 'vant', g, { zoom: 14, el: -1.15, az: .25 }); put(A, g, x, 0, 0); }); k.extra('ant', A); }
  P.backlight(root); P.finish(root);
}
