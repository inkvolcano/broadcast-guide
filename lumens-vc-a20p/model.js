/* 3D model of the Lumens VC-A20P. The body and the underside are shared with its sisters (lumens-shared/body-a61.js); the head with the square front is its own.
   Head: size drawings on page 9 of the manual, colours from the photo in the maker's data sheet. Rear: positions, texts and colours from the photo of the rear panel in that data sheet, checked against the drawing on page 7. */
const A20PORTS = [['lock', 'lock', -61.2, 43.2], ['padlock', '', -61.2, 38.7], ['musb', 'usb', -44.5, 33.8], ['usbsym', '', -44.7, 39.1], ['slide3', 'irselect', -32, 34.7, { t: [['IR', -32, 42.6, 1.8], ['SELECT', -32, 39.4, 1.8], ['1', -35.1, 31.1, 1.8], ['2', -32, 31.1, 1.8], ['3', -28.8, 31.1, 1.8]] }],
  ['dip4r', 'dial', -17.6, 37.1, { t: [['OUTPUT SWITCH', -17.6, 44.6, 1.6]] }], ['term9', 'rs422', 8.8, 35.4, { t: [['RS-422', 8.8, 43.7, 1.9], ...[...'123456789'].map((c, i) => [c, -5.2 + i * 3.5, 29.2, 1.8])] }],
  ['jack', 'audio', 34.6, 38.7, { c: '#5fae86', t: [['AUDIO IN', 34.6, 45, 1.6]] }], ['rca', 'cvideo', 49.9, 38.5, { t: [['C-VIDEO OUT', 49.7, 30.8, 1.8]] }], ['screw', '', 61.4, 37.6],
  ['dc', 'dc', -60.9, 19.4, { t: [['DC IN', -60.3, 30.6, 1.8], ['12V', -60.3, 27.6, 1.8], ['+', -67.4, 24, 1.7], ['−', -67.4, 17.6, 1.7]] }], ['rj45', 'lan', -40.2, 20.6, { t: [['Ethernet', -40.2, 11, 1.8]] }], ['dvi', 'dvi', -6.4, 17.8, { white: 1, t: [['DVI OUT', -6.4, 10.3, 1.8]] }],
  ['din8', 'rs232out', 38.4, 20, { t: [['RS-232 OUT', 38.4, 10.7, 1.8]] }], ['din8', 'rs232in', 55.8, 20, { t: [['RS-232 IN', 55.8, 10.7, 1.8]] }]];
function headA20(k, g, H) {
  const { T, s, P, A, C, HOLE, round, grid, put, lerp } = H, body = new T.Group, X0 = 36, N = 144; g.add(body);
  const two = (c, r = .4, m = 0) => k.mat(c, { roughness: r, metalness: m, side: T.DoubleSide }), SI = two('#c9cacb', .3, .5);
  const se = (a, b, n) => { const o = []; for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2, c = Math.cos(t), q = Math.sin(t); o.push([Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * a, Math.sign(q) * Math.pow(Math.abs(q), 2 / n) * b]); } return o; };
  const strip = (E0, z0, E1, z1, m, to, dir) => { const f = z => typeof z == 'function' ? z : () => z; for (let i = 0; i < N; i++) { const mx = (E0[i][0] + E1[i][0]) / 2, my = (E0[i][1] + E1[i][1]) / 2; grid(1, 1, (v, u) => { const E = v ? E1 : E0, p = E[i + Math.round(u)]; return [p[0], p[1], f(v ? z1 : z0)(p[1])]; }, m, to, dir || [mx, my, 0]).userData.ink = 0; } };
  /* body: flat sides, top and bottom gently round from side to side and lower towards the back */
  const RZ = [[-53.7, 34.2], [-48, 35.1], [-28, 37.6], [-10, 39.1], [6, 39.5], [47.8, 38.2]], top = z => lerp(RZ, z), drop = x => 4.3 * (x / X0) ** 2, y1 = (x, z) => top(z) - drop(x);
  for (const f of [-1, 1]) grid(30, 32, (v, u) => { const z = -53.7 + 101.5 * v, x = (u * 2 - 1) * X0; return [x, f * y1(x, z), z]; }, A, body, [0, f, 0]);
  for (const e of [-1, 1]) grid(30, 1, (v, u) => { const z = -53.7 + 101.5 * v; return [e * X0, (u * 2 - 1) * y1(X0, z), z]; }, A, body, [e, 0, 0]);
  /* back: rounded a little */
  const bz = (x, y) => -57.9 + 4.2 * Math.min(1, Math.abs(y) / 34.2) ** 2; grid(24, 24, (v, u) => { const x = (u * 2 - 1) * X0, y = (v * 2 - 1) * y1(x, -53.7); return [x, y, bz(x, y)]; }, A, body, [0, 0, -1]);
  for (const e of [-1, 1]) grid(24, 1, (v, u) => { const y = (v * 2 - 1) * y1(X0, -53.7); return [e * X0, y, u ? bz(X0, y) : -53.7]; }, A, body, [e, 0, 0]);
  grid(30, 1, (v, u) => [(v * 2 - 1) * 35.6, (u - .5) * .5, -58.02], HOLE, body, [0, 0, -1]).userData.ink = 0;
  for (const e of [-1, 1]) grid(1, 1, (v, u) => [e * 36.1, (u - .5) * .5, -57 + v * 104.6], HOLE, body, [e, 0, 0]).userData.ink = 0;
  /* five slots above and below at the back */
  const V = new T.Group; for (const f of [-1, 1]) for (const z of [-27.9, -32.8, -37.9, -42.9, -48]) grid(24, 1, (v, u) => { const x = (v * 2 - 1) * 27, zz = z + (u - .5) * 2.4; return [x, f * (y1(x, zz) + .15), zz]; }, HOLE, V, [0, f, 0]).userData.ink = 0;
  body.add(V); k.part('headvents', V, { zoom: 8, az: 180, el: 34, at: [0, 30 * s, -40 * s] });
  /* front plate in front of the body, silver frame with a rounded square shape, dark glass */
  { const f = []; for (let i = 0; i <= 32; i++) { const x = X0 - i / 16 * X0; f.push([x, y1(x, 47.8)]); } for (let i = 0; i <= 32; i++) { const x = -X0 + i / 16 * X0; f.push([x, -y1(x, 47.8)]); } put(g, P.pl(f, .1, A), 0, 0, 47.7); }
  const O = se(35.9, 39.2, 3.7), O1 = se(35.7, 37.3, 3.7), I = se(34.5, 35.3, 4), I2 = se(33.6, 34.4, 4); strip(O, 46.5, O1, 57.2, SI, g); strip(O1, 57.2, I, 57.9, SI, g, [0, 0, 1]); strip(I, 57.9, I2, 57.5, two('#17181b'), g, [0, 0, 1]);
  { const G = new T.MeshBasicMaterial({ color: '#0c1230', side: T.DoubleSide }); const R = 21, sh = new T.Shape; I2.forEach(([x, y], i) => sh[i ? 'lineTo' : 'moveTo'](x * s, y * s)); const h = new T.Path; h.absarc(0, 0, R * s, 0, Math.PI * 2, true); sh.holes.push(h); const m = k.mesh(new T.ShapeGeometry(sh, 64), G); m.position.z = 57.5 * s; g.add(m); }
  /* lens behind the glass */
  const L = new T.Group; round([[21, 57.5], [20.4, 52], [18.6, 51.6], [18.2, 49]], C, L); [[18.2, 49], [16.4, 47, '#14161f'], [13.6, 46, '#28304a'], [10.6, 45, '#161a26'], [7.6, 44, '#3c4263'], [5, 43.4, '#1d2030'], [2.6, 42.8, '#565b78'], [0, 42.4, '#050508']].reduce((a, b) => { round([a, b], two(b[2], .3), L); return b; });
  { const gl = new T.MeshBasicMaterial({ color: '#22357e', transparent: true, opacity: .32, depthWrite: false, side: T.DoubleSide }), q = k.mesh(new T.CircleGeometry(21 * s, 72), gl); q.position.z = 57.45 * s; q.userData.ink = 0; L.add(q); }
  g.add(L); k.part('lens', L, { zoom: 6 }); k.part('head', body, { zoom: 9, at: [0, 39 * s, 5 * s] });
}
function A20(k) { LumensA61(k, { head: headA20, small: 1, steel: 1, col: { body: '#17181b', side: '#93918f' }, mods: A20PORTS, under: A50UNDER(k) }); }
