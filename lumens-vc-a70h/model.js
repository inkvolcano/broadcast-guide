/* 3D model of the Lumens VC-A70H. Shared body (lumens-shared/body-a61.js) with this camera's own head, rear panel and side switch. Head: front, side and rear drawings on pages 8 and 11 of the manual. Rear texts and colours: photo in the maker's data sheet (May 2019). */
const A70PORTS = [['lock', 'lock', -60.9, 43.4], ['rj45', 'hdbt', -39.9, 39, { t: [['HDBaseT', -39.9, 29.3, 2]] }], ['irwin', 'irwin', 3.2, 37, { t: [['IR', 3.2, 30.5, 1.9]] }], ['screw', '', 45.7, 45.8], ['hdmi', 'hdmi', 45.7, 35.8, { t: [['HDMI', 45.7, 30.4, 1.9]] }],
  ['dc', 'dc', -61.3, 20.2, { t: [['DC IN', -61.3, 12.9, 1.9], ['12V', -62.6, 9.9, 1.9], ['+', -69.6, 23.4, 1.7], ['−', -69.6, 16.9, 1.7]] }], ['slide3', 'irselect', -45.9, 16.5, { t: [['IR ID', -45.9, 20.8, 1.9], ['1', -49.1, 12.5, 1.9], ['2', -45.9, 12.5, 1.9], ['3', -42.7, 12.5, 1.9]] }],
  ['dip4r', 'output', -29.7, 19, { t: [['OUTPUT', -29.7, 11.7, 1.8], ['SWITCH', -29.7, 8.9, 1.8]] }], ['dial10', 'address', -14.8, 18.6, { t: [['CAMERA', -14.8, 11.7, 1.4], ['ADDRESS', -14.8, 9.9, 1.4], ['SELECTOR', -14.8, 8.1, 1.4]] }],
  ['din8', 'rs232out', 1.2, 20.2, { t: [['RS-232 OUT', 1.8, 11.6, 1.8]] }], ['din8', 'rs232in', 21.4, 20.2, { t: [['RS-232 IN', 21.7, 11.6, 1.8]] }],
  ['term9', 'rs422', 50.4, 17.3, { t: [['RS-422', 50.4, 24.4, 1.9], ...[...'123456789'].map((c, i) => [c, 36.3 + i * 3.52, 10.9, 1.8])] }]];
function headA70(k, g, H) {
  const { T, s, P, A, C, D, HOLE, round, grid, put } = H, body = new T.Group, X0 = 36.3, Y0 = 39.7, R0 = 44.6, FZ = 46; g.add(body);
  const two = (c, r = .4, m = 0) => k.mat(c, { roughness: r, metalness: m, side: T.DoubleSide }), B = [[-.41, -45.7]];
  /* outline of the head from behind: a circle cut flat at the sides, the top and the bottom */
  const O = [], N = 120, ang = i => i / N * Math.PI * 2 + Math.PI / 4; for (let i = 0; i <= N; i++) { const a = ang(i), c = Math.cos(a), q = Math.sin(a), r = Math.min(R0, X0 / Math.max(1e-6, Math.abs(c)), Y0 / Math.max(1e-6, Math.abs(q))); O.push([c * r, q * r]); }
  const zb = y => -48.15 - 2.45 * y / Y0, tube = (q0, q1, m, to) => grid(1, N, (v, u, j, i) => { const n = i === undefined ? Math.round(u * N) : i; return v ? q1(n) : q0(n); }, m, to, [0, 0, -1]);
  for (let i = 0; i < N; i++) { const [a, b] = O[i], [c, d] = O[i + 1]; grid(1, 1, (v, u) => { const x = u ? c : a, y = u ? d : b; return [x, y, v ? FZ : zb(y)]; }, A, body, [(a + c) / 2, (b + d) / 2, 0]).userData.ink = 0; }
  /* back: a sloping edge to an inner panel that is 54 wide and 57 high and lies a little above the middle */
  const I = [], W = 27, T1 = 34.4, B1 = -23, cr = 12; { const y0 = (T1 + B1) / 2, h = (T1 - B1) / 2, top = x => 0; for (let i = 0; i <= N; i++) { const a = ang(i), c = Math.cos(a), q = Math.sin(a), n = 5, r = Math.pow(Math.pow(Math.abs(c) / W, n) + Math.pow(Math.abs(q) / h, n), -1 / n); I.push([c * r, y0 + q * r - (q > 0 ? 1.6 : -.6) * Math.pow(Math.abs(c * r) / W, 2) * 1.6]); } }
  const zi = y => -58 + .5 * y / 34, cap = new T.Group; body.add(cap);
  const strip = (E0, z0, E1, z1, m) => { for (let i = 0; i < N; i++) grid(1, 1, (v, u) => { const E = v ? E1 : E0, p = E[u ? i + 1 : i]; return [p[0], p[1], (v ? z1 : z0)(p[1])]; }, m, cap, [0, 0, -1]).userData.ink = 0; };
  const sc = (E, f) => E.map(([x, y]) => [x * f, 5.7 + (y - 5.7) * f]); strip(O, zb, I, zi, A); strip(I, zi, sc(I, .94), y => zi(y) - .9, A); strip(sc(I, .94), y => zi(y) - .9, sc(I, .5), () => -59.5, A); strip(sc(I, .5), () => -59.5, sc(I, 0), () => -59.8, A);
  for (const e of [-1, 1]) grid(1, 1, (v, u) => [e * (27 + 9.2 * u), (v - .5) * .5, -58 + 9.75 * u - .15], HOLE, cap, [0, 0, -1]).userData.ink = 0;
  grid(1, 12, (v, u) => { const x = (u * 2 - 1) * 25.4; return [x, (v - .5) * .5, -59.9 + (Math.abs(x) > 13.5 ? (Math.abs(x) - 13.5) / 12 * 1 : 0) - .05]; }, HOLE, cap, [0, 0, -1]).userData.ink = 0; grid(6, 1, (v, u) => { const y = -v * 21.6; return [(u - .5) * .5, y, -59.95 + (y < -8.6 ? (-8.6 - y) / 13 * 1 : 0)]; }, HOLE, cap, [0, 0, -1]).userData.ink = 0;
  /* flat round hubs at the sides, cut off above and below */
  for (const e of [-1, 1]) { const pts = [], lim = Math.asin(35.5 / 45); for (let i = 0; i <= 30; i++) { const a = -lim + 2 * lim * i / 30; pts.push([Math.cos(a) * 45, Math.sin(a) * 45]); } for (let i = 0; i <= 30; i++) { const a = Math.PI - lim + 2 * lim * i / 30; pts.push([Math.cos(a) * 45, Math.sin(a) * 45]); } const h = P.pl(pts, 1, A); h.rotation.y = Math.PI / 2; put(g, h, e > 0 ? 36.2 : -37.2, 0, 0); }
  /* front ring, dark face with the tally light, lens */
  const L = new T.Group, K = two('#1c1e20', .5), G = two('#101113', .35), rd = (a, m, to) => round(a, m, to);
  rd([[39.4, 45.5], [42.3, 48.4], [41.2, 55], [40.4, 55.4], [39.6, 55.4]], K, g); rd([[39.6, 55.4], [39, 54.4], [32, 53.6], [31.2, 53.9], [30.2, 53.6], [28.6, 50]], G, g); rd([[35.2, 54], [34.9, 54.05]], two('#33363a'), g);
  rd([[28.6, 50], [28, 50.8], [26.8, 50.8], [26, 48.6], [24.8, 48.6], [23.6, 46.8], [22.4, 47], [21, 45.4]], G, L); [[21, 45.4], [17.4, 43, '#1b2a26'], [13.6, 42, '#31463f'], [10, 41, '#1b2422'], [7.4, 40.4, '#2c3b39'], [4.8, 39.6, '#1a1c22'], [2.6, 39, '#3b3a55'], [0, 38.6, '#07070a']].reduce((a, b) => { round([a, b], two(b[2], .3), L); return b; });
  { const gl = new T.MeshPhysicalMaterial({ color: '#2f4a3f', roughness: .05, metalness: 0, clearcoat: 1, transparent: true, opacity: .3, depthWrite: false }), q = k.mesh(new T.SphereGeometry(42 * s, 48, 16, 0, Math.PI * 2, 0, .52), gl); q.rotation.x = Math.PI / 2; q.position.z = (50.4 - 42) * s; q.userData.ink = 0; L.add(q); }
  { const t = new T.Group; t.add(P.rg(2, 1.4, .3, K)); t.add(P.cy(1.4, .25, k.mat('#8e1f1c', { roughness: .4 }))); put(g, t, 0, 35, 53.9); k.part('tally', t, { zoom: 4 }); }
  g.add(L); k.part('lens', L, { zoom: 6 }); k.part('head', body, { zoom: 9, at: [0, 41 * s, 5 * s] });
}
function A70(k) { LumensA61(k, { head: headA70, mods: A70PORTS, under: A50UNDER(k, 1), bigscrew: 1, sideMods: [['dip4r', 'service', 1, 43.3, 18.7, { t: [['SERVICE', 8.6, 1.9]] }]] }); }
