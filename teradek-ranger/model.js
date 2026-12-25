/* 3D models of the Teradek Ranger 4K / HD transmitter and receiver, with the V-mount plate of the camera side. Drawn by Bolt4K in ../teradek-bolt-4k/model.js, which has the same layout; millimetres, see the legend there.
   Sizes from articles 1655957 and 1656858. Connector side and display side measured in the photos of article 1655958, wide side, battery plate and antennas in the photo of article 1655967. */
const RG_START = u => ({ u, scr: u, fq: u == 'rx' ? 5270 : 5510, vf: u == 'rx' ? '4K23*DCI' : '4K23*UHD' });
const RG = {
  tx: { w: 89, h: 149, d: 30, st: 0, rib: 0, rad: 2.2, ch: 1.6, pr: [24, 4.5, 144.3], dc: [-2.9, 76.2], hdmi: [-3, 55, 1, 'HDMI', 5.5], bnc: [[0, 32.6, 'sdiout'], [0, 15.4, 'sdiin']], txt: [['6-28V DC', 5.5, 74], ['OUT', 9.6, 32.9], ['SDI', 9.6, 23.7], ['IN', 9.6, 15.5]], silver: 1, step: 41.6, rec: 11,
    name: 'Ranger 4K', logo: 137.5, oled: [95.3, 24.7, 0, 1.4], joy: [68.3, 0, 1.3], led: [57.3, 52.7, .3], nm: 8.7, sw1: [16, 11.8, 5.6], scr: [], zone: [-22, 22.4], plate: [0, 75.4, 0], start: RG_START, wide: X => rangerWide(X), ants: X => rangerAnts(X) },
  rx: { smz: 10, w: 140, h: 133, d: 30, st: 0, rib: 0, rad: 2.2, ch: 1.6, ant: [-54.6, -28, 0, 26.6, 53.500], hv: [0, 4], pr: [24.4, 4.9, 127.4], dc: [-3.2, 75.9], hdmi: [-3, 56.5, 1, 'HDMI', 5.7], bnc: [[0, 33.4, 'sdia'], [0, 15.6, 'sdib']], txt: [['6-28V DC', 5.7, 73], ['A', 9.4, 34], ['SDI OUT', 9.4, 25.3], ['B', 9.4, 16.5]], silver: 1, step: 42.5, rec: 13,
    name: 'Ranger 4K', logo: 117.3, oled: [76.8, 25, 0, 1.6], joy: [49.2, 0, 1.5], led: [37.2, 32.4, .4], nm: 8.8, sw1: [16.5, 12.6, 6], scr: [], zone: [-42.5, 0, 43.5], plate: [-1, 66.1, 1], start: RG_START, wide: X => rangerWide(X) }
};
/* camera side: ribbed areas at the edges, corner screws and the V-mount plate, which lies on its side on the receiver. The battery side (the other wide side) only shows in the angled photos of article 1655958, with a Gold mount plate: ribbed areas and screws, no plate drawn. */
function rangerWide({ k, T, P, s, M, D0, y0, bh, root, BODY, BLK, HOLE, WH }) {
  const F = k.face(root, 'left', 0, 0, D0 / 2 * s), R = k.face(root, 'right', 0, 0, -D0 / 2 * s), { put, bx, cy, rb } = P, EDGE = P.dark('#2a2e31', .45), DK = P.dark('#0b0c0d', .7);
  const zone = (F, x, top) => { const g = new T.Group, a = 20, b = 11, h = 11; g.add(P.pl([[-b, -h], [b, -h], [a, 0], [-a, 0]], .1, DK)); for (let i = -12; i <= 12; i++) { const u = i * 1.5, hh = Math.abs(u) <= b ? h : h * (a - Math.abs(u)) / (a - b); if (hh > .8) put(g, bx(.7, hh - .4, .5, BODY), u, -hh / 2, .1); }
    for (const [p, q] of [[[-a, 0], [-b, -h]], [[-b, -h], [b, -h]], [[b, -h], [a, 0]]]) { const l = bx(Math.hypot(q[0] - p[0], q[1] - p[1]) + .4, .5, .55, EDGE); l.rotation.z = Math.atan2(q[1] - p[1], q[0] - p[0]); put(g, l, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, .1); }
    if (!top) g.rotation.z = Math.PI; put(F, g, x, top ? y0 + bh - 1 : y0 + 1, 0); };
  for (const x of M.zone) { zone(F, x, 1); zone(F, x, 0); zone(R, -x, 1); zone(R, -x, 0); }
  for (const F2 of [F, R]) for (const x of [1, -1]) for (const y of [y0 + 3.4, y0 + bh - 3.4]) { put(F2, cy(1.5, .1, BLK, { seg: 24 }), x * (M.w / 2 - 3.2), y, 0); put(F2, cy(.8, .1, HOLE, { seg: 6 }), x * (M.w / 2 - 3.2), y, .08); }
  const g = new T.Group, [px, py, turn] = M.plate, box = (w, h, x, y) => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
  g.add(rb(75, 118.7, 5, 3, BODY)); put(g, P.holed(P.shape(P.rr(75, 118.7, 3)), [box(46, 76, 1.1, 1.5).reverse(), box(40, 9, 1.4, -45.8).reverse()], 7, BODY, .8), 0, 0, 5);
  put(g, bx(45.8, 75.8, .1, DK), 1.1, 1.5, 5.02); put(g, bx(39.8, 8.8, .1, HOLE), 1.4, -45.8, 5.02);
  put(g, P.pl([[-5.6, 1.200], [8, 1.2], [16.600, 36.6], [-14.4, 36.6]], 2.4, BODY, .4), 0, 0, 5.1); put(g, P.pl([[-1.6, 16], [4, 16], [6.6, 36.8], [-4.200, 36.8]].map(p => p), .2, HOLE), 0, 0, 7.6);
  for (const [x, y] of [[-6.4, 32], [7.6, 32], [.3, 11]]) { put(g, cy(2.3, .5, P.dark('#4b4f52', .4), { seg: 28 }), x, y, 7.5); put(g, cy(1.2, .1, HOLE, { seg: 6 }), x, y, 8); }
  for (const [x, y] of [[-32.2, 54.7], [33.3, 25], [33.3, -31.7]]) { put(g, cy(2.6, .1, HOLE, { seg: 28 }), x, y, 12.02); }
  if (turn) g.rotation.z = Math.PI / 2; k.part('mount', g, { zoom: 9, az: -.3, el: .1 }); put(F, g, px, y0 + py, 0);
}
/* two N connectors and the barrel antennas of the transmitter */
function rangerAnts({ k, T, P, AT, HOLE, X1 = 22.1 }) {
  const { put, cy, rg, bx } = P, NI = P.NI, A = new T.Group; AT.add(A);
  [['nv', 'bv', -X1, 'V'], ['nh', 'bh', X1, 'H']].forEach(([n, b, x, t]) => { const g = new T.Group; g.add(cy(8.9, 3, NI, { seg: 6 })); put(g, rg(7.4, 5.9, 10, NI), 0, 0, 3); for (let i = 0; i < 8; i++) put(g, rg(7.8, 7.2, .5, NI), 0, 0, 3.6 + i * 1.05); put(g, cy(5.9, .2, HOLE), 0, 0, 5); put(g, rg(4.2, 2.6, 6.5, NI), 0, 0, 5); put(g, cy(2.6, 5, P.WHT), 0, 0, 5); put(g, cy(1, .3, P.GOLD), 0, 0, 9.9); k.part(n, g, { zoom: 7.5, el: -.6, az: n == 'nv' ? -.3 : .3 }); put(AT, g, x, 0, 0);
    const a = new T.Group; a.add(rg(10.2, 7.9, 6, NI)); put(a, rg(10, 7.9, 9.5, P.dark('#8f9294', .7)), 0, 0, 6); for (let i = 0; i < 48; i++) { const c = bx(.5, .5, 9.5, NI), w = i * Math.PI / 24; c.rotation.z = w; put(a, c, Math.cos(w) * 10.1, Math.sin(w) * 10.1, 10.7); } put(a, cy(9, 3, NI), 0, 0, 15.5);
    const M1 = P.dark('#0d0e10', .45); put(a, cy(17, 1.4, M1, { top: 18.2, seg: 72 }), 0, 0, 17.6); put(a, cy(18.2, 82, M1, { seg: 72 }), 0, 0, 19); put(a, cy(18.2, 1.6, M1, { top: 16.8, seg: 72 }), 0, 0, 101); for (let i = 0; i < 24; i++) { const w = i * Math.PI / 12, c = bx(.9, 1.2, 72, HOLE); c.rotation.z = w; put(a, c, Math.cos(w) * 17.85, Math.sin(w) * 17.85, 55); }
    k.part(b, a, { zoom: 14, el: -1.15, az: .25 }); put(A, a, x, 0, 3.4); });
  k.extra('ant', A);
}
