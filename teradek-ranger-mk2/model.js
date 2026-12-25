/* 3D models of the Teradek Ranger Mk II and Ranger Micro, transmitter and receiver; millimetres.
   Sizes from articles 1673760 and 1673769. Connector side ("Back") and display side ("Front") measured in the straight photos of articles 1673764 and 1697238, the top of the Mk II receiver in the photo with the numbered antennas; wide side and antennas from the angled photos there.
   The unit stands upright: display side to the right (+x), connector side to the left (-x), battery side at the back (-z). y counts from the bottom edge.
   dc, usb5, usbc: [x, y]; hdmi: [x, y, label, label x, label y]; bnc: [x, y, id]; txt: [text, x, y]; pan and back: [from, to, width] of the two panels; oled, joy, sw: height of the middle, joy also the size of its dish; ant: places along the top; h: which antennas have a flat head; turn: -1 when the lettering runs down */
const R2_START = u => RC.start(u);
const R2 = {
  mktx: { w: 95, h: 157, d: 34, pan: [16.2, 138, 24.1], back: [11, 115.2, 28.3], dc: [3.5, 105.1], usb5: [3.5, 90.2], hdmi: [-.8, 61, 'HDMI IN', -8, 61], usbc: [9.1, 61, 9.4, 69], bnc: [[2.5, 25, 'sdiin'], [2.5, 42.4, 'sdiout']], txt: [['IN', -8.1, 25.4], ['12G-SDI', -8.1, 34.1], ['OUT', -8.1, 42.9], ['USB', -8.1, 90.1], ['7-28V DC', -8.1, 103.2], ['18W', -6.2, 103.2]], pol: [-8.1, 110.4],
    oled: 111.5, joy: [78.4, 17], sw: [29.2, 13.3, 15.2], logo: 130.9, name: 'Ranger MkII 5000', nm: 41.5, n: 34, r: 7, plate: 0 },
  mkrx: { w: 137, h: 114.5, d: 34, pan: [13.8, 98.5, 24.5], dc: [7.5, 85.3], usb5: [7.5, 72.1], hdmi: [.3, 55, 'HDMI OUT', -9, 54.6], usbc: [10.3, 54.8, 13.8, 54.6], bnc: [[3.2, 19.4, 'sdia'], [3.2, 36.5, 'sdib']], txt: [['1', -9, 19.7], ['12G-SDI OUT', -9, 28], ['2', -9, 36.5], ['USB', -9, 71.7], ['7-28V DC', -9, 82.8], ['18W', -7, 82.8]], pol: [-9, 90.8],
    oled: 79.1, joy: [52.2, 16.2], sw: [25.1, 13, 15.1], name: 'Ranger MkII 5000', nm: 35.3, r: 7, ant: [-58.3, -29.2, 0, 29.2, 58.3], hd: [0, 4], plate: 1 },
  mitx: { w: 59, h: 108, d: 32, pan: [10.2, 91.1, 22.3], back: [10, 91.4, 22.8], cut: 43.3, dc: [-4.6, 72.4], hdmi: [-1.8, 55.9, 'HDMI IN', 4.3, 55.9], usbc: [5, 72.3, 9, 72.2], pins: [[5, 64.9], [5, 79.9]], bnc: [[1.2, 18.7, 'sdiin'], [1.2, 36, 'sdiout']], txt: [['IN', -8.7, 18.7], ['3G-SDI', -8.7, 27.4], ['OUT', -8.7, 36], ['6-28V DC', -5, 82.6], ['12W MAX', -3, 82.6]], pol: [-5, 88.6],
    oled: 67.9, joy: [43.1, 12.7], sw: [19.9, 12.4, 12.4], logo: 86.2, name: 'Ranger Micro 5000', nm: 28.4, ant: [-14, 14], hd: [0], fins: 11, holes: [[0, 52, 4]] },
  mirx: { w: 126, h: 93, d: 31, turn: -1, pan: [10.3, 76.7, 22.3], back: [9.2, 80, 26], rec: [9.2, 46.4, 6], dc: [-6, 73], usb5: [6.3, 73], hdmi: [5, 57.2, 'HDMI OUT', 9.5, 57.2], usbc: [-1.6, 57, -5, 57], pins: [[-1.6, 64.1], [-1.6, 49.8]], bnc: [[-.3, 36.9, 'sdia'], [-.3, 20.9, 'sdib']], txt: [['1', 9.5, 36.9], ['3G-SDI OUT', 9.5, 29], ['2', 9.5, 21.2], ['USB', 1.1, 66.6], ['6-28V DC', -7.9, 62.4], ['12W MAX', -10, 62.4]], pol: [-5, 65.6],
    oled: 57.5, joy: [32.3, 13], sw: [18.3, 12.3, 12.3], logo: 73.6, name: 'Ranger Micro 5000', nm: 41.5, ant: [-46, -23, 0, 23, 46], hd: [0, 4], fins: 22, holes: [[42, 80, 1.6], [-28, 80, 1.6]] }
};
function RangerMk2(k, id) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, B = Bolt4KBits(k, P, s), root = new T.Group, M = R2[id] || R2.mktx, PI = Math.PI; k.scene.add(root);
  const INK = '#dcdfe0', BODY = P.dark('#141618', .72), PAN = P.dark('#101214', .8), BLK = P.dark('#060607', .5), HOLE = P.ink('#050506'), RUB = P.dark('#0a0b0c', .7), y0 = -M.h / 2, hw = M.w / 2, hh = M.h / 2, D = M.d;
  /* housing: rounded outline with sloping edges, on the Micro receiver with a bay for the SDI connectors */
  const FR = k.face(root, 'left', 0, 0, 0); let o = P.rr(M.w, M.h, M.r || 10, 0, 0, 14), z = [D / 2, 0];
  if (M.rec) { const [a, b, t] = M.rec, i = o.findIndex((p, j) => p[0] < -hw + .01 && o[(j + 1) % o.length][0] < -hw + .01); o = [...o.slice(0, i + 1), [-hw, y0 + b], [-hw + t, y0 + b], [-hw + t, y0 + a], [-hw, y0 + a], ...o.slice(i + 1)];
    for (const q of [1, -1]) put(FR, bx(t + .4, b - a + .4, (D - M.back[2]) / 2 - 1.6, BODY), -hw + t / 2 + .2, y0 + (a + b) / 2, q * (D / 2 - 1.6 - ((D - M.back[2]) / 2 - 1.6) / 2)); }
  put(FR, P.pl(o, D, BODY, 1.6), 0, 0, -D / 2);
  const TP = k.face(root, 'top', 0, hh * s, 0); put(TP, rb(M.w - 2 * (M.r || 10) - 1, M.r ? 22.4 : D - 4, .05, M.r ? 6 : 2, new T.MeshLambertMaterial({ color: '#17191b' })), 0, 0, .02);
  const Z = .34, C = k.face(root, 'front', -hw * s, 0, 0), R = k.face(root, 'rear', hw * s, 0, 0), panel = (F, [a, b, w], z0 = 0) => { const y = y0 + (a + b) / 2; put(F, rb(w + .8, b - a + .8, .06, 4.2, HOLE), 0, y, z0); put(F, rb(w, b - a, .3, 3.9, PAN, .1), 0, y, z0 + .04); };
  /* seam in the middle of the narrow sides */
  for (const [F, p] of [[C, M.back], [R, M.pan]]) for (const [a, b] of p ? [[10, p[0]], [p[1], M.h - 10]] : [[10, M.h - 10]]) if (b > a) put(F, bx(.2, b - a, .06, HOLE), 0, y0 + (a + b) / 2, .02);
  /* connector side */
  const tr = (M.turn || 1) * PI / 2, up = o => { const g = new T.Group; o.rotation.z = tr; g.add(o); return g; }, base = M.back ? Z : .02;
  if (M.back) { panel(C, M.rec ? [M.rec[1], M.back[1], M.back[2]] : M.back); if (M.rec) { const [a, b, t] = M.rec; put(C, bx(M.back[2], b - a, .1, P.dark('#0b0c0d', .8)), 0, y0 + (a + b) / 2, -t + .02); } if (M.cut) put(C, bx(M.back[2], .2, .05, HOLE), 0, y0 + M.cut, Z); }
  const add = (n, o, x, y, z = base, o2 = {}) => { k.part(n, o, { zoom: 4.8, ...o2 }); put(C, o, x, y0 + y, z); }, inRec = y => M.rec && y > M.rec[0] && y < M.rec[1], word = (t, x, y, h = 1.45) => { const g = P.text(t, h, { color: INK, w: 600 }); g.rotation.z = tr; put(C, g, x, y0 + y, inRec(y) ? -M.rec[2] + .2 : base + .06); };
  add('dc', B.lemo(2), ...M.dc); if (M.usb5) add('usb5', B.lemo(5), ...M.usb5);
  { const [x, y, t, a, b] = M.hdmi; add('hdmi', up(P.hdmi()), x, y); word(t, a, b); }
  { const [x, y, a, b] = M.usbc; add('usbc', up(P.usbc()), x, y); put(C, up(B.usb()), a, y0 + b, base + .06); }
  for (const [x, y] of M.pins || []) { put(C, cy(1.05, .06, HOLE, { seg: 24 }), x, y0 + y, base); put(C, rg(1.3, 1.05, .06, BLK), x, y0 + y, base); }
  for (const [x, y, n] of M.bnc) add(n, B.bnc(P.GOLD), x, y, inRec(y) ? -M.rec[2] + .1 : base - 1.6, { zoom: 5.6 });
  for (const [t, x, y] of M.txt) word(t, x, y);
  { const g = new T.Group, q = P.ink(INK), L = (w, h, a, b) => put(g, P.flat(bx(w, h, .04, q)), a, b); g.add(P.flat(k.mesh(new T.RingGeometry(1.1 * s, 1.35 * s, 28), q))); for (const d of [-.42, .42]) put(g, cy(.2, .04, q, { seg: 12 }), 0, d); L(.9, .2, 1.9, 1.5); L(.9, .2, 1.9, -1.5); L(.2, .9, 1.9, -1.5); g.rotation.z = tr; put(C, g, M.pol[0], y0 + M.pol[1], base + .06); }
  /* display side: joystick and power button lie in round dishes */
  panel(R, M.pan); if (M.logo) put(R, P.text('TERADEK', 2.4, { color: INK, w: 700 }), 0, y0 + M.logo, Z + .06); put(R, P.text(M.name, 1.75, { color: INK, w: 500 }), 0, y0 + M.nm, Z + .06);
  const dish = (w, h) => { const g = new T.Group, r = Math.min(w, h) / 2; g.add(rb(w + 1.2, h + 1.2, .05, r + .6, P.dark('#23272a', .55))); put(g, rb(w, h, .05, r, P.dark('#0a0b0c', .8)), 0, 0, .05); put(g, rb(w * .7, h * .7, .05, r * .7, P.ink('#050506')), 0, 0, .1); put(g, cy(3.1, 1.1, P.dark('#191c1e', .8), { top: 2.8, seg: 40 }), 0, 0, .12); return g; };
  { const g = dish(M.joy[1], M.joy[1]); k.part('joy', g, { zoom: 4.8, press: .012 }); put(R, g, 0, y0 + M.joy[0], Z); }
  { const g = dish(M.sw[1], M.sw[2]); k.part('power', g, { zoom: 4.8, press: .012 }); put(R, g, 0, y0 + M.sw[0], Z); }
  { const g = new T.Group; g.add(rb(9, 26.8, .06, 2.4, P.dark('#23272a', .55))); put(g, rb(8, 25.8, .06, 2, P.dark('#060609', .15)), 0, 0, .05); const m = k.screen(23 * s, 6.2 * s, 1024, (c, w, h, st) => B6_OLED(c, w, h, st && st.b6 && st.b6.u == id ? st : { b6: R2_START(id) })); m.rotation.z = PI / 2; put(g, m, 0, 0, .16); k.part('oled', g, { zoom: 5.4 }); put(R, g, 0, y0 + M.oled, Z); }
  /* battery side */
  const W = k.face(root, 'right', 0, 0, -D / 2 * s);
  if (M.fins) { const n = M.fins, a = hw - 10, st = 2 * a / n, FM = P.dark('#1b1e20', .6); put(W, bx(2 * a + 1, M.h - 3, .06, HOLE), 0, 0, 0); for (let i = 0; i <= n; i++) put(W, bx(st * .52, M.h - 5, .9, FM), -a + i * st, 0, .4);
    for (const [x, y, r] of M.holes) { put(W, cy(r + 1, .1, FM, { seg: 32 }), x, y0 + y, .8); put(W, cy(r, .06, HOLE, { seg: 32 }), x, y0 + y, .92); }
    const t = P.text('TERADEK', 3.4, { color: INK, w: 700 }); t.rotation.z = PI / 2; put(W, t, hw - 5.2, y0 + M.h * .52, .1); for (const x of [1, -1]) for (const y of [1, -1]) { put(W, cy(1.5, .06, BLK, { seg: 24 }), x * (hw - 5.6), y * (hh - 7), 0); put(W, cy(.7, .06, HOLE, { seg: 6 }), x * (hw - 5.6), y * (hh - 7), .05); } }
  else { const w = M.w - 15, h = M.h - 13; put(W, rb(w + .8, h + .8, .05, 6.4, HOLE)); put(W, rb(w, h, .5, 6, BODY, .3), 0, 0, .02); for (const y of [1, -1]) for (let i = 0; i < 10; i++) { put(W, bx(3, 15, .06, HOLE), (i - 4.5) * 4.55, y * (h / 2 - 7.4), .52); put(W, bx(3, 4.6, .06, HOLE), (i - 4.5) * 4.55, y * (hh - 4), .03); }
    for (const x of [1, -1]) for (const y of [1, -1]) { put(W, cy(1.6, .06, BLK, { seg: 24 }), x * (w / 2 - 4), y * (h / 2 - 4), .52); put(W, cy(.8, .06, HOLE, { seg: 6 }), x * (w / 2 - 4), y * (h / 2 - 4), .57); }
    /* Gold mount plate as in the angled photo: two openings on one side, one slot in the middle, two contacts. On the receiver it is turned a quarter */
    const g = new T.Group, HP = P.dark('#131517', .6), G = P.GOLD, q = [[40, -52], [40, 52], [36, 56], [-30, 56], [-30, 47], [-33, 42], [-27, 34], [-34, 27], [-34, 22], [-24, 22], [-24, -22], [-34, -22], [-34, -27], [-27, -34], [-33, -42], [-30, -47], [-30, -56], [36, -56]];
    g.add(P.pl([[40, -54], [40, 54], [38, 56], [-38, 56], [-40, 54], [-40, -54], [-38, -56], [38, -56]], 5, HP, .5)); put(g, P.pl(q, 7, HP, .5), 0, 0, 5); for (const y of [16, -16]) { put(g, cy(2.2, 3, P.dark('#0b0c0d', .6), { seg: 24 }), -28, y, 5); const c = new T.Group; c.add(cy(1.5, 9, G, { seg: 24 })); put(c, k.mesh(new T.SphereGeometry(1.5 * s, 20, 12), G), 0, 0, 9); c.rotation.y = -PI / 2; put(g, c, -24.2, y, 8.8); }
    put(g, bx(3, 30, .4, P.dark('#1d2022', .5)), -20, 0, 12); put(g, bx(.6, 28, .06, HOLE), -17.6, 0, 12.02); put(g, cy(5.2, .06, HOLE, { seg: 36 }), 14, 0, 12.02); put(g, rb(9, 4.6, .06, 2.2, HOLE), 7, 0, 12.02);
    for (const [x, y] of [[36.5, 52], [36.5, -52], [-29, 30], [-29, -30]]) { put(g, cy(1.9, .06, BLK, { seg: 24 }), x, y, 12.02); put(g, cy(.9, .06, HOLE, { seg: 6 }), x, y, 12.06); }
    put(g, P.text('TERADEK', 3.6, { color: INK, w: 700 }), 20, 38, 12.08); put(g, P.text('14V', 7, { color: INK, w: 500 }), 18, -42, 12.08); for (let i = 0; i < 9; i++) put(g, bx(1.1, .5, 6, BLK), -37 + i * 1.5, 56.2, 2.8);
    if (M.plate) g.rotation.z = -PI / 2; k.part('batt', g, { zoom: 9.5, az: .25, el: .1 }); put(W, g, 0, -1, .5); }
  /* antenna connectors and antennas */
  const AT = k.face(root, 'top', 0, hh * s, 0), dk = P.dark('#0c0d0e', .7);
  if (M.n) { for (const x of [-M.n, M.n]) put(AT, cy(12.6, .05, new T.MeshLambertMaterial({ color: '#08090a' }), { seg: 48 }), x, 0, .06); rangerAnts({ k, T, P, AT, HOLE, X1: M.n }); }
  else { const A = new T.Group; AT.add(A); M.ant.forEach((x, i) => { const c = B.sma(); put(AT, cy(6, .05, new T.MeshLambertMaterial({ color: '#08090a' }), { seg: 40 }), x, 0, .06); k.part('sma', c, { zoom: M.ant.length > 2 ? 10 : 5.4, el: -.75, az: .3 }); put(AT, c, x, 0, 0); const H = M.hd.includes(i), g = B.whip(H); k.part(H ? 'hant' : 'vant', g, { zoom: 14, el: -1.15, az: .25 }); put(A, g, x, 0, 0); }); k.extra('ant', A);
    /* lettering and screws between the antenna connectors, as in the photo of the Mk II receiver from above */
    if (id == 'mkrx') { M.ant.forEach((x, i) => put(AT, P.text(M.hd.includes(i) ? 'H/V' : 'V', 1.5, { color: INK, w: 600 }), x, 7.4, .12)); for (const [x, y] of [[-14.9, 4.2], [-44.2, -4], [14.4, 4.2], [43.7, -4]]) { put(AT, cy(2, .05, BLK, { seg: 24 }), x, y, .08); put(AT, cy(1, .05, HOLE, { seg: 6 }), x, y, .12); } } }
  P.backlight(root); P.finish(root);
}
