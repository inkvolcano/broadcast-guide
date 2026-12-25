/* 3D model of the Lumens VC-B11U. Measured in the size drawings on page 6 of the manual; colours and texts from the photos on the maker's product page.
   Millimetres: x = right seen from the front, y = up from the middle of the camera, d = depth behind the front glass. The clip stands open as in the side view of the manual. */
function B11U(k) {
LumensPTZ(k, { s: .06, mid: -29, mods: [], col: { matte: 1, body: '#1f2022', panel: '#161718' }, box(H) {
  const { T, s, P, A, B2, C, D, HOLE, two, M, grid, round, all, put } = H, { rb, cy, bx, rg } = P, Z = 38, NI = P.NI, GL = new T.MeshBasicMaterial({ color: '#0f0f11' }), INK = '#f2f3f3', back = (g, m, x, y, d) => put(g, m, x, y, Z - d);
  /* profile seen from the side ([depth, height] points), drawn out over the width */
  const ex = (pts, half, m, g, b = .25) => { const o = k.ext(P.shape(pts), 2 * half * s, m, b * s), w = new T.Group; w.add(o); w.rotation.y = Math.PI / 2; put(g, w, -half, 0, Z); return o; };
  const arc = (r, h) => { const o = [], a = Math.asin(h / r); for (let i = 0; i <= 14; i++) { const t = -a + 2 * a * i / 14; o.push([Math.cos(t) * r, Math.sin(t) * r]); } for (let i = 0; i <= 14; i++) { const t = Math.PI - a + 2 * a * i / 14; o.push([Math.cos(t) * r, Math.sin(t) * r]); } return o; };
  /* front bar with glass, box behind it */
  const bar = new T.Group; back(bar, rb(210, 30, 5.7, 15, A, .35), 0, 0, 5.9); back(bar, rb(90, 28, 22.8, 1.4, A), 0, 0, 29); back(bar, rb(90, 28, 6, 1.4, A, .8), 0, 0, 35); back(bar, rb(89.4, 27.4, .3, 1.2, HOLE), 0, 0, 29.1); all.add(bar); k.part('body', bar, { zoom: 10, az: 150, el: 16, at: [0, 0, (Z - 24) * s] });
  const f = k.face(all, 'left', 0, 0, Z * s); put(f, P.flat(rb(207.4, 27.4, .1, 13.7, GL)), 0, 0, -.2);
  /* words on the glass */
  for (const [t, x, y, h] of [['4K', 84.8, 6.2, 9.4], ['USB 3.0', 85, -1.4, 2.7], ['Video Conference Camera', 69.3, -9.9, 3.5]]) put(f, P.text(t, h, { color: INK }), x, y, .06);
  /* window with the lens */
  const L = new T.Group, bs = c => two(new T.MeshBasicMaterial({ color: c })), SH = (pts, m, z) => { const o = k.mesh(new T.ShapeGeometry(P.shape(pts), 40), m); o.userData.ink = 1; put(L, o, 0, 0, z); return o; };
  SH(arc(20, 11), bs('#5b5e61'), .02); SH(arc(19.6, 10.7), bs('#3a3c3f'), .05); SH(arc(11, 9), bs('#4b4e51'), .08); for (const e of [-1, 1]) for (let i = 0; i < 4; i++) { const g = P.flat(bx(.35, 13 - i * 1.6, .02, bs('#2c2e30'))); put(L, g, e * (12.6 + i * 1.5), 0, .08); }
  [[8.6, .1, '#15161a'], [8.1, .5, '#2a1c2c'], [7.2, 1, '#10241f'], [6, 1.4, '#143a30'], [4.6, 1.7, '#0c1917'], [3.5, 1.85, '#1d5a49'], [2.6, 1.95, '#0a1414'], [1.3, 2, '#7ea79b'], [.7, 2, '#050607']].reduce((a, b) => { round([[a[0], a[1]], [b[0], b[1]]], bs(b[2]), L); return b; }); round([[.7, 2], [0, 2]], bs('#050607'), L);
  { const g = new T.MeshPhysicalMaterial({ color: '#274a55', roughness: .05, clearcoat: 1, transparent: true, opacity: .25, depthWrite: false }), q = k.mesh(new T.SphereGeometry(18 * s, 40, 12, 0, 7, 0, .49), g); q.rotation.x = Math.PI / 2; q.userData.ink = 0; put(L, q, 0, 0, 2.2 - 18); }
  k.part('lens', L, { zoom: 5 }); f.add(L);
  /* microphones: five holes round one */
  const mc = new T.Group; for (const x of [-60.2, 59.2]) for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + i * Math.PI * .4, r = i < 5 ? 2.4 : 0, g = new T.Group; g.add(P.flat(rg(.75, .5, .05, bs('#6d7174')))); g.add(P.flat(cy(.5, .03, bs('#000')))); put(mc, g, x + Math.cos(a) * r, Math.sin(a) * r, .02); } k.part('mic', mc, { zoom: 9 }); f.add(mc);
  { const g = new T.Group; g.add(P.flat(cy(1.05, .03, bs('#26282b')))); const l = P.flat(cy(.8, .06, bs('#2f7bff'))); g.add(l); k.part('led', g, { zoom: 4 }); put(f, g, 34.5, 0, .02); }
  /* USB socket on the side */
  { const g = new T.Group; g.rotation.y = Math.PI / 2; g.add(P.fr(4.1, 9.8, .35, .55, 2.05, NI)); g.add(rb(3.4, 9.1, .1, 1.7, HOLE)); put(g, bx(.8, 6.4, .2, D), 0, 0, .1); k.part('usb', g, { zoom: 4, az: 90, el: 4 }); back(all, g, 45, 0, 25.9); }
  /* clip: top arm with the lip in front, lower arm that folds, foot */
  const c1 = new T.Group, c2 = new T.Group; ex([[11.2, -14.1], [69, -14.6], [69, -20], [68, -20.6], [16, -20.6], [11.6, -18]], 28.2, A, c1);
  { const p = [[-28.3, -14.4], [28.3, -14.4], [28.9, -27.4]]; for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push([23.9 + Math.cos(a) * 5, -27.4 - Math.sin(a) * 5]); } for (let i = 8; i >= 0; i--) { const a = i / 8 * Math.PI / 2; p.push([-23.9 - Math.cos(a) * 5, -27.4 - Math.sin(a) * 5]); } back(c1, k.ext(P.shape(p), 1.9 * s, A, .25 * s), 0, 0, 13.6); back(c1, k.ext(P.shape(p.map(([x, y]) => [x * .97, y * .97])), .9 * s, B2, .2 * s), 0, 0, 14.6); put(f, bx(32.4, 4.6, .2, C), 0, -17.5, -11.5); }
  const hg = new T.Group; for (const [x, w, r] of [[0, 40, 4.4], [-24.2, 7.6, 4.1], [24.2, 7.6, 4.1]]) { const q = cy(r, w, x ? B2 : A, { seg: 36 }), g = new T.Group; g.add(q); g.rotation.y = Math.PI / 2; back(hg, g, x - w / 2, -21.1, 69.2); } c1.add(hg);
  ex([[68.5, -22.5], [69.5, -21], [79, -21], [79.8, -21.8], [79.8, -69], [79, -69.9], [73.6, -69.9], [72.2, -69], [71.7, -67.4], [71.7, -56], [70.8, -53.6], [68.6, -52.6]], 28.5, A, c2); ex([[72, -69.5], [79.3, -69.5], [79.3, -71.2], [72, -71.2]], 20.4, B2, c2, .1); ex([[63.6, -72.4], [64.2, -71], [81.4, -71], [84.1, -69.6], [84.1, -71.4], [81.6, -73.3], [63.6, -73.3]], 21.8, A, c2);
  { const b = k.face(c2, 'right', 0, 0, (Z - 79.8 - .05) * s); put(b, rb(27.6, 30.7, .35, 1, B2, .1), 0, -43.7); put(b, P.fr(27.8, 30.9, .12, .25, 1, HOLE), 0, -43.7); put(b, P.fr(27.4, 8.7, .1, .3, .6, HOLE), 0, -65.6); const t = new T.Group; t.add(rg(4.7, 3.2, .3, D)); put(t, rg(3.2, 2.6, .25, NI)); t.add(cy(2.6, .08, HOLE)); k.part('mount', t, { zoom: 4.5, az: 180, el: 6 }); put(b, t, 0, -50, .4); }
  k.part('clip', c1, { zoom: 9, az: 130, el: 6 }); k.part('clip', c2, { zoom: 9, az: 130, el: 6 }); all.add(c1); all.add(c2);
  P.backlight(all.parent); P.finish(all.parent); } });
}
