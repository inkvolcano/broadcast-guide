/* 3D model of the NewTek NDI|HX PTZUHD. The base, the arms' build-up and the connectors come from the shared body of the Lumens VC-A cameras (lumens-shared), because this camera has the same outline.
   All measures are read from the size drawings on page 22 of the PTZUHD manual (187.63 wide, 226.58 high, 170.20 deep); the rear from the photo on page 2; colours, slots and logos from the dealer's four product photos.
   Millimetres; x = right seen from the front, y = up from the floor, lens towards +z. */
const UHDPORTS = [['lock', 'lock', -61.6, 42.8], ['slide3', 'irselect', -50.2, 35, { t: [['IR', -50.2, 40.5, 1.6], ['SELECT', -50.2, 38.4, 1.6], ['1', -52.6, 32, 1.6], ['2', -50.1, 32, 1.6], ['3', -47.7, 32, 1.6]] }], ['usbb', 'usb', -33.1, 39.8],
  ['din8', 'rs232out', 7.9, 39.5, { t: [['RS-232 OUT', 8, 31.3, 2.1]] }], ['din8', 'rs232in', 25.4, 39.5, { t: [['RS-232 IN', 25.5, 31.3, 2.1]] }], ['screw', '', 45.7, 46.6], ['hdmi', 'hdmi', 45.7, 36.8, { t: [['HDMI 2.0 OUT', 45.8, 31.4, 2.1]] }],
  ['dc', 'dc', -60.2, 19.5, { t: [['DC IN', -60.2, 28.7, 1.7], ['12V', -61.2, 26.4, 1.7]] }], ['rj45', 'lan', -35, 19.8, { t: [['NDI|HX', -35, 10.3, 2.1], ['PoE+', -34.6, 7.6, 2.1]] }], ['jack', 'audio', -13, 20.5, { t: [['AUDIO IN', -12.9, 13.9, 2.1]] }],
  ['dial16', 'dial', 22.2, 19.3, { t: [['OUTPUT', 21.9, 11.3, 2.1], ['SWITCH', 22.1, 8.9, 2.1]] }], ['term9', 'rs422', 49.3, 17.8, { t: [['RS-422', 49.1, 23.7, 2.1], ...[...'123456789'].map((c, i) => [c, 34.7 + i * 3.54, 11.7, 2])] }]];

function headUHD(g, H) {
  const { k, T, P, A, C, G2, HOLE, INK, round, grid, put, s, all } = H, { rb } = P, body = new T.Group, X0 = 48.5, FL = 39, rad = Math.PI / 180, two = (c, r = .4, m = 0) => k.mat(c, { roughness: r, metalness: m, side: T.DoubleSide }); g.add(body);
  /* round body, a little thinner at the back; flat on both sides behind z = 39 */
  const RT = [[-70, 48.6], [-39, 50.6], [0, 51.9], [30, 52.4], [71, 52.6]], R = z => H.lerp(RT, z), lim = z => Math.asin(Math.min(1, X0 / R(z))), BLU = two('#0580ac', .45);
  round([[R(71), 71], [R(55), 55], [R(FL), FL]], A, body);
  for (const f of [-1, 1]) grid(24, 48, (v, u) => { const z = -70 + (FL + 70) * v, r = R(z), a = (u * 2 - 1) * lim(z); return [Math.sin(a) * r, f * Math.cos(a) * r, z]; }, A, body, [0, f, 0]);
  for (const e of [-1, 1]) { grid(24, 1, (v, u) => { const z = -70 + (FL + 70) * v; return [e * X0, (u * 2 - 1) * Math.sqrt(Math.max(0, R(z) ** 2 - X0 * X0)), z]; }, A, body, [e, 0, 0]); grid(1, 20, (v, u) => { const r = R(FL), h = Math.sqrt(r * r - X0 * X0), y = (u * 2 - 1) * h; return [e * (v ? Math.max(X0, Math.sqrt(r * r - y * y)) : X0), y, FL]; }, A, body, [0, 0, -1]); }
  /* slots: four rows in front and four at the back above, four at the back below; two ribs cut each row in three */
  const SL = P.ink('#030304'); SL.side = T.DoubleSide; const V = new T.Group; for (const [f, L] of [[1, [37.1, 30, 23, 15.8]], [1, [-40.6, -47.8, -54.7, -61.6]], [-1, [-40.6, -47.8, -54.7, -61.6]]]) for (const z of L) for (const [a, b] of [[-36, -13.2], [-11.8, 11.8], [13.2, 36]]) grid(24, 1, (v, u) => { const t = v * 2 - 1, w = 1.75 * Math.min(1, Math.sqrt(Math.max(.02, (1 - Math.abs(t)) * 9))), q = (a + (b - a) * v) * rad, zz = z + (u * 2 - 1) * w, r = R(zz) + .14; return [Math.sin(q) * r, f * Math.cos(q) * r, zz]; }, SL, V, [0, f, 0]).userData.ink = 1;
  body.add(V); k.part('headvents', V, { zoom: 8, az: 180, el: 50, at: [0, 50 * s, -50 * s] });
  /* back cap */
  { const b = new T.Group; round([[48.6, -70], [48.2, -70.3], [48.2, -70.8], [48.5, -71.1], [45.2, -77.5], [43.4, -78.7], [36, -80.8], [26, -82.6], [14, -83.7], [0, -84]], A, b); body.add(b); }
  /* blue ring, face and lens */
  const L = new T.Group; round([[52.6, 71], [53.4, 71.5], [53.4, 75.6], [52.2, 77.4], [50.9, 77.6], [50.5, 76.6]], BLU, g); round([[50.5, 76.6], [40.6, 76]], C, g); for (const r of [40.6, 38.8]) round([[r, 76], [r - .2, 75.3], [r - 1.8, 75.1]], G2, L); round([[37, 75.1], [36.4, 73], [33.4, 71.6], [33, 70.6], [32.6, 66], [30.4, 65]], C, L); round([[34.4, 72.3], [34, 72.1]], two('#55595c', .3, .4), L);
  { const Rb = 30.6, bf = two('#15110f', .5), seg = (a0, a1) => { const p = []; for (let i = 0; i <= 40; i++) { const t = a0 + (a1 - a0) * i / 40; p.push([Math.cos(t) * Rb, Math.sin(t) * Rb]); } put(L, P.pl(p, .5, bf), 0, 0, 64.6); }, ay = Math.asin(15 / Rb), ax = Math.acos(28 / Rb); seg(ay, Math.PI - ay); seg(Math.PI + ay, 2 * Math.PI - ay); seg(-ax, ax); seg(Math.PI - ax, Math.PI + ax);
    [[30.4, 63], [25, 58, '#101414'], [21, 57, '#121616'], [17, 55, '#1c2123'], [12.5, 54, '#151a1b'], [9.5, 53, '#181c1e'], [6, 52, '#111516'], [0, 51, '#050606']].reduce((a, b) => { round([a, b], two(b[2], .3), L); return b; });
    const gl = new T.MeshPhysicalMaterial({ color: '#26313a', roughness: .06, metalness: 0, clearcoat: 1, transparent: true, opacity: .12, depthWrite: false }), o = k.mesh(new T.SphereGeometry(76 * s, 40, 20, 0, Math.PI * 2, 0, .42), gl); o.rotation.x = Math.PI / 2; o.position.z = (69.6 - 76) * s; o.userData.ink = 0; L.add(o); }
  k.part('lens', L, { zoom: 6.5 }); g.add(L);
  /* tally light on the top of the ring: whitish, and red or green with the tally */
  { const t = new T.Group, m = k.mat('#c9ccce', { roughness: .35 }); grid(1, 16, (v, u) => { const a = (u * 2 - 1) * 10.4 * rad; return [Math.sin(a) * 53.7, Math.cos(a) * 53.7, 69.2 + 8.6 * v]; }, m, t, [0, 1, 0]); grid(1, 16, (v, u) => { const a = (u * 2 - 1) * 10.4 * rad, r = 53.7 - 6.9 * v; return [Math.sin(a) * r, Math.cos(a) * r, 77.8]; }, m, t, [0, 0, 1]); grid(1, 16, (v, u) => { const a = (u * 2 - 1) * 10.4 * rad, r = 53.7 - 3 * v; return [Math.sin(a) * r, Math.cos(a) * r, 69.2]; }, m, t, [0, 0, -1]); for (const e of [-1, 1]) grid(1, 1, (v, u) => { const a = e * 10.4 * rad, r = 53.7 - 6.9 * v; return [Math.sin(a) * r, Math.cos(a) * r, 77.8 - 6 * u]; }, m, t, [e, 0, 0]);
    k.part('tally', t, { zoom: 5, at: [0, 50 * s, 77 * s], n: [0, .4, 1] }); g.add(t); }
  k.part('head', body, { zoom: 10, at: [0, 53 * s, 30 * s] });

  /* names on the arms, read from top to bottom, and the mark in front */
  const yoke = g.parent, W = '#d9dcde', X = y => H.lerp(UHDARM.X, y), out = (e, y, z, o, up = .25) => { const q = new T.Group, d = X(y - 2) - X(y + 2); q.rotation.set(-Math.atan2(d, 4), e * Math.PI / 2, 0, 'YXZ'); q.position.set(e * (X(y) + up) * s, y * s, z * s); q.add(o); yoke.add(q); return q; };
  for (const e of [-1, 1]) { const c = document.createElement('canvas').getContext('2d'); c.font = '700 100px Barlow,Arial'; const t = 'NewTek', wd = [...t].map(x => c.measureText(x).width), sum = wd.reduce((a, b) => a + b, 0), sc = 55 / sum; let y = 147.6; [...t].forEach((x, i) => { const w = wd[i] * sc, o = P.text(x, 13, { color: W, w: 700 }), q = new T.Group; o.rotation.z = -Math.PI / 2; q.add(o); out(e, y - w / 2, 0, q); y -= w; });
    const line = P.flat(P.bx(20, .45, .05, P.ink(W))); out(e, 150.3, 0, line); const m = new T.Group, el = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; el.push([Math.cos(a) * 6.8, Math.sin(a) * 10]); } m.add(P.pl(el, .1, P.ink(W))); const n = P.pl([[-5.3, -6.9], [-2.6, -8.9], [-1.4, .6], [2.6, -7.2], [5.1, 4.8], [3.2, 8.7], [1.2, -.5], [-2.6, 7.9]], .1, P.ink('#101113')); put(m, n, 0, 0, .12); P.flat(m); m.rotation.z = -Math.PI / 2 - .12; out(e, 158.7, 0, m); }
  { const cone = y => 76.2 + (68.5 - 76.2) * (y - 57.6) / 17.4, at = (o, x, y) => { const r = cone(y) + .3, a = Math.asin(x / r), q = new T.Group, i = new T.Group; i.rotation.x = -Math.atan2(7.7, 17.4); i.add(o); q.add(i); q.rotation.y = a; q.position.set(x * s, y * s, Math.cos(a) * r * s); yoke.add(q); }; for (const [t, x, h, w] of [['N', -20, 7, 600], ['D', -14, 7, 600], ['I', -9.4, 7, 600], ['H', -1.4, 5, 200], ['X', 3.4, 5, 200], ['4', 12, 6.6, 700], ['K', 17.4, 6.6, 700]]) at(P.text(t, h, { color: W, w }), x, 67); at(P.flat(P.bx(.35, 11.4, .05, P.ink(W))), -6.1, 67); }

  /* on this camera the numbers of the output switch start at the bottom */
  all.traverse(o => { if (Math.abs(o.position.x / s - 22.2) < .01 && Math.abs(o.position.y / s - 19.3) < .01) o.rotation.z = Math.PI; });
  /* signs on the rear: lock, USB SuperSpeed, polarity */
  { const F = k.face(all, 'right', 0, 0, -83.1 * s), I = P.ink(INK), bar = (x, y, w, h, a = 0) => { const o = P.flat(P.bx(w, h, .05, I)); o.rotation.z = a; put(F, o, x, y, .56); }, ring = (x, y, r, w) => put(F, P.flat(P.rg(r, r - w, .05, I)), x, y, .56);
    bar(-61.1, 37.4, 3, 2.5); { const o = P.text('K', 1.9, { color: '#101113', w: 700 }); put(F, o, -61.1, 37.4, .64); } bar(-62.2, 39.4, .4, 1.5); bar(-60, 39.4, .4, 1.5); bar(-61.1, 40.1, 2.6, .4);
    put(F, P.text('SS', 2.1, { color: INK, w: 600 }), -35.2, 30.6, .56); bar(-30.6, 30.6, 5.4, .35); ring(-27.6, 30.6, .7, .7); bar(-31, 31.2, 1.9, .3, .7); bar(-29.4, 31.8, 1.8, .3); bar(-30.4, 30, 1.9, .3, -.7); bar(-28.8, 29.4, 1.8, .3);
    for (const [y, m] of [[22.8, 1], [16.1, 0]]) { for (const [a, b, r] of [[-.6, .6, 1], [.6, .6, -1], [-.6, -.6, -1], [.6, -.6, 1]]) bar(-67.5 + a, y + b, 1.75, .22, r * Math.PI / 4); bar(-67.5, y, .9, .22); if (m) bar(-67.5, y, .22, .9); } ring(-67.5, 19.5, 1.25, .28); ring(-67.5, 19.5, .5, .5); bar(-67.5, 21.2, .22, .9); bar(-67.5, 17.7, .22, .9);
    bar(-58, 26.9, 2, .22); for (const q of [-.8, 0, .8]) bar(-58 + q, 26, .5, .22); }
}
const UHDARM = { in: 49.3, ax: 173.4, w: 38.4, wi: 31, fl: 77.6, fr: 17, y0: 58,
  X: [[58, 77], [62, 84], [68, 90], [74.8, 93.3], [84, 93.8], [122, 93.5], [144, 91.4], [159, 88.4], [174, 84.4], [189, 78.5], [199, 73.7], [205, 70.6], [212, 56]],
  E: [[58, 65.5], [65.5, 65.6], [68, 71], [72, 76.2], [78, 79.3], [122, 79.3], [144, 77.6], [174, 73.8], [194, 69], [204, 62], [212, 55.6]] };
function PTZUHD(k) {
  k.screens.push(S => { if (S.dial === undefined) S.dial = 4; });
  const L0 = LumensPTZ; try { LumensPTZ = (kk, d) => L0(kk, { ...d, s: .045, mid: 114, ring: [64.5, 50.6, 52, 76.8, 56.9], cone: [[76.7, 57], [76.2, 57.6], [68.5, 75], [64, 76]], screws: [66, 78], plugs: 1, arm: UHDARM, head: headUHD, col: { side: '#0e0f11', body: '#141416', matte: 1, metal: '#2b2d30' } }); LumensA61(k, { mods: UHDPORTS, under: A50UNDER(k) }); } finally { LumensPTZ = L0; }
}
