/* The first Magewell USB capture boxes. Millimetres, .08 units per mm. Outline, connectors and texts measured in Magewell's straight pictures of the top and both ends,
   with the screw distance of the DB9 (25 mm) and DB25 (47 mm) sockets as a ruler. x runs to the right on a face, y up from the middle. */
function XiBox(k, id) {
  const T = k.T, s = .08, P = HDParts(k, s), { rb, cy, rg, bx, pl, put } = P, root = new T.Group, G = () => new T.Group, HOLE = P.HOLE; k.scene.add(root);
  const LID = k.mat('#b9bab4', { roughness: .42, metalness: .04 }), SIL = k.mat('#8b8d90', { roughness: .42, metalness: .6 }), part = (i, o, z = 4) => { k.part(i, o, { zoom: z }); return o };
  const u = G(); u.rotation.x = -Math.PI / 2; root.add(u);
  /* a quarter of the outline, from the side to the front */
  const Q = [[57.06, 0], [57.06, 3.99], [57.04, 8.02], [57, 12.12], [56.8, 16.29], [56.65, 20.64], [56.46, 25.14], [56.22, 29.89], [56.05, 32.34], [55.87, 34.92], [55.62, 37.53], [55.2, 40.16], [54.55, 42.65], [53.63, 45], [52.43, 47.21], [50.97, 49.2], [49.24, 50.99], [47.31, 52.54], [45.18, 53.85], [42.9, 54.91], [40.45, 55.68], [37.87, 56.14], [35.26, 56.43], [32.71, 56.66], [30.22, 56.85], [27.82, 57.05], [23.17, 57.37], [18.72, 57.61], [14.41, 57.8], [10.21, 57.93], [6.1, 58.02], [2.03, 58.07], [0, 58.07]];
  const R = [...Q].reverse(), F = [...Q.slice(0, -1), ...R.slice(0, -1).map(([x, y]) => [-x, y]), ...Q.slice(0, -1).map(([x, y]) => [-x, -y]), ...R.slice(0, -1).map(([x, y]) => [x, -y])];
  /* the box is thickest in the middle and gets thinner to the left and the right */
  const half = x => 15.25 - 4 * (x / 57.06) ** 2, lp = (q, d, z0, e = 1) => F.map(([x, y]) => { const X = x * q, Y = y * q; return [X, Y, e * (half(X) - d + (z0 || 0) * (1 - Math.max((x / 57.06) ** 2, (y / 58.07) ** 2)))] });
  const N = 49.5, rec = (d, e) => F.map(([x, y]) => [x, Math.abs(x) < 49.6 ? Math.sign(y) * Math.min(Math.abs(y), N) : y, e * (half(x) - d)]);
  u.add(P.skin([rec(1.9, -1), rec(1.9, 1)], SIL));
  u.add(P.skin([lp(.982, 2.2), lp(1, 2), lp(1, 1), lp(.994, .45), lp(.975, .12), lp(.93, 0), lp(.7, 0), lp(.45, 0), lp(.2, 0)], LID));
  u.add(P.skin([lp(.2, 0, 0, -1), lp(.45, 0, 0, -1), lp(.7, 0, 0, -1), lp(.93, 0, 0, -1), lp(.975, .12, 0, -1), lp(.994, .45, 0, -1), lp(1, 1, 0, -1), lp(1, 2, 0, -1), lp(.982, 2.2, 0, -1)], LID));
  for (const x of [-31, 31]) for (const y of [-33, 33]) { put(u, cy(6, 4, LID), x, y, -16.4); put(u, cy(4.4, 1.4, P.BLK, { top: 5.2 }), x, y, -17.75) }
  const t = k.face(root, 'top', 0, 15.25 * s, 0); put(t, P.text('MAGEWELL', 5, { color: '#17335c', w: 900, maxWidth: 37 * s }), -.6, -1.4, .16); put(t, P.text('TM', 1.1, { color: '#17335c', w: 700 }), 19.6, .4, .14);
  const f = side => { const g = k.face(root, side, 0, 0, (side == 'right' ? -1 : 1) * N * s); return { at: (o, x, y, d = 0) => put(g, o, x, y, d), tx: (q, x, y, h) => { put(g, P.text(q, h, { color: '#85888c', w: 800 }), x + .13, y - .13, .07); put(g, P.text(q, h, { color: '#d5d7d9', w: 800 }), x, y, .11) } } }, a = f('left'), b = f('right');
  /* ---- connectors */
  const post = (g, x) => { put(g, cy(2.8, 4, P.NI, { seg: 6 }), x, 0, 0); put(g, rg(1.9, 1.25, .5, P.NI2), x, 0, 4); put(g, cy(1.25, .06, HOLE), x, 0, 4.02) };
  const dsub = (w, n, c) => { const g = G(), sh = (w, h, t, r) => { const A = w / 2, B = h / 2; return [[-A, B - r], [-A + r, B], [A - r, B], [A, B - r], [A - t, -B + r], [A - t - r, -B], [-A + t + r, -B], [-A + t, -B + r]].reverse() }; g.add(rb(w + 2, 10.6, .3, 2, P.NI2, .1)); g.add(P.holed(P.shape(sh(w, 8.9, 1.5, 1.8)), [sh(w - 1, 7.9, 1.4, 1.6).reverse()], 5.2, P.NI, .1)); put(g, pl(sh(w - 1.1, 7.8, 1.4, 1.6), .5, k.mat('#8e9092', { metalness: .3, roughness: .6 }))); for (const [m, y] of [[n, 1.4], [n - 1, -1.4]]) for (let i = 0; i < m; i++) put(g, cy(.5, 3.8, P.NI, { top: .3 }), (i - (m - 1) / 2) * 2.76, y, .4); post(g, -c); post(g, c); return g };
  if (id == 'xi100xusb-pro') { const g = G(), c = P.bnc(11.2); c.children[0].visible = c.children[1].visible = false; c.scale.set(.86, .86, 1); g.add(cy(5.9, .3, P.BLK)); g.add(c); a.at(part('sdi', g), -35.6, 0); a.at(part('av', dsub(17.6, 5, 12.5)), -11.6, 0); a.at(part('dv', XiBoxDVI(k, P), 4.4), 25.9, -1); a.tx('SDI', -35.8, -7.8, 1.9); a.tx('A/V', -11, -7.8, 1.9); a.tx('DVI-I', 25.5, -7.9, 1.9) }
  if (id == 'xi104xusb') { a.at(part('dv', XiBoxDVI(k, P), 4.4), -19.2, -1); a.at(part('av', dsub(17.6, 5, 12.5)), 21.9, .2); a.tx('DVI-I', -19.4, -7.7, 1.9); a.tx('A/V', 21.6, -7.7, 1.9) }
  if (id == 'xi200xusb') for (const [i, x] of [[1, -22], [2, 21.8]]) { a.at(part('dv' + i, XiBoxDVI(k, P), 4.4), x, -.8); a.tx('DVI-I ' + i, x - .2, -7.5, 1.9) }
  if (id == 'xi006ausb') { a.at(part('db', dsub(40, 13, 23.5)), 0, .8); a.tx('A/V', 0, -7, 1.9) }
  /* ---- other end: USB, blank plate, two lights */
  { const g = G(), B = k.mat('#1e5aae', { roughness: .45, metalness: 0 }); g.add(rb(12.8, 12.8, .2, .2, HOLE)); put(g, rb(12.2, 12.2, .5, .2, P.WHT)); put(g, pl([[-4.4, -4.6], [4.4, -4.6], [4.4, 1.6], [3.3, 2.5], [3.3, 4.4], [-3.3, 4.4], [-3.3, 2.5], [-4.4, 1.6]], .06, P.dark('#070b14', .6)), 0, 0, .5); put(g, bx(5.7, 2.9, .5, B), 0, -.4, .6); b.at(part('usb', g), -28.4, .3); b.tx('USB3.0', -28.2, -8, 1.9) }
  { const L = P.dark('#6f7276', .6), q = [[-16.2, -6.4], [16.2, -6.4], [16.2, 6.4], [-12.9, 6.4], [-16.2, 3.2]]; b.at(P.holed(P.shape(q), [q.map(([x, y]) => [x * .986, y * .965]).reverse()], .05, L, .005), 2.2, -.7); for (const [x, y] of [[-15, 2.8], [15, 5], [15, -5], [-15, -5]]) b.at(rg(1.05, .95, .05, L), 2.2 + x, -.7 + y) }
  for (const [i, y, c, n] of [['act', 1.4, '#0f5a1a', 'ACT'], ['pwr', -3.7, '#6a1010', 'PWR']]) { const g = G(); g.add(rg(1.9, 1.5, .15, P.BLK)); put(g, cy(1.5, .5, k.mat(c, { roughness: .3 }), { top: 1.1 }), 0, 0, .05); b.at(part(i, g, 2.8), 33.7, y); b.tx(n, 28.5, y - .2, 1.9) }
}
/* DVI-I socket with two hex posts, 33 mm apart */
function XiBoxDVI(k, P) {
  const { bx, cy, rg, rb, pl, put } = P, g = new k.T.Group, IN = P.dark('#17181a', .6), D = (w, h, t = 1.3, r = 1.5) => { const a = w / 2, b = h / 2; return [[-a, b - r], [-a + r, b], [a - r, b], [a, b - r], [a - t, -b + r], [a - t - r, -b], [-a + t + r, -b], [-a + t, -b + r]].reverse() };
  put(g, rb(27.4, 10.2, .4, 2, P.NI2, .1)); put(g, P.holed(P.shape(D(25.2, 8.4)), [D(23.8, 7, 1.2, 1.3).reverse()], 3.2, P.NI, .1)); put(g, pl(D(23.6, 6.8, 1.2, 1.3), 2.6, IN)); for (let c = 0; c < 8; c++) for (let r = 0; r < 3; r++) put(g, bx(1.45, 1.35, .1, P.HOLE), -10 + c * 1.95, 1.95 - r * 1.95, 2.62);
  put(g, bx(5.2, .35, .1, P.HOLE), 8.6, 0, 2.62); put(g, bx(.35, 4.6, .1, P.HOLE), 8.6, 0, 2.62); for (const x of [-1.3, 1.3]) for (const y of [-1.3, 1.3]) put(g, bx(1.25, 1.15, .1, P.HOLE), 8.6 + x, y, 2.62);
  for (const X of [-16.6, 16.6]) { put(g, cy(2.75, 2.1, P.NI, { seg: 6 }), X, 0, .3); put(g, rg(1.6, 1.1, .2, P.NI2), X, 0, 2.4); put(g, cy(1.12, .06, P.HOLE), X, 0, 2.42) } return g
}
