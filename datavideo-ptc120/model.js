/* 3D model of the Datavideo PTC-120. Millimetres. Measured in the size drawing on page 24 of the manual (174 wide, 182.7 high, 186 deep), the drawing of the underside on page 26 and the drawings on pages 12 and 13; the rear and the colours from product photos.
   The base, the arms and the connectors use the shared chassis in ../lumens-shared/chassis.js. */
function PTC120(k) {
  const RP = [], t = (...a) => ({ t: a });
  LumensPTZ(k, { s: .052, mid: 92, underTag: [0, 0, .5], sideMods: [['dip4', 'service', 1, 42.5, 17.5, { ink: '#e8eaeb', t: [['SERVICE', 7.6, 1.9]] }]], col: { matte: 1, body: '#1c2029', side: '#1c2029', panel: '#15171c', strip: '#0d0e12', inner: '#14171d', metal: '#4a4d52' },
    base: { bot: 3.4, top: 49.8, r: [[3.4, 87], [30, 84.6], [49.8, 78.8]], bx: [80.4, 75.6], rear: -82.3, strip: [71, 13.8, 28.7], led: [16.2, 18, 4.9] },
    ring: [64.5, 49.8, 52.3, 71.6, 57], cone: [[71.5, 57], [58.4, 73.2], [54, 75.4]], screws: [54, 75.6],
    arm: { in: 37, ax: 139.6, w: 36.4, wi: 28.6, fl: 75.4, fr: 13, y0: 57.4,
      X: [[57.4, 70], [59, 73], [61, 76], [64.3, 78.5], [67.7, 79.5], [74.6, 79.4], [81, 78.8], [88, 78], [95, 77.3], [105, 76.5], [112, 75.6], [119, 74.8], [126, 73.3], [133, 71.9], [140, 69.8], [146.6, 68], [150, 66.7], [153.5, 65.1], [157, 63.8], [160, 62.3], [164, 60.6], [167, 58.3], [170.6, 55.6], [174, 51], [176.5, 45]],
      E: [[57.4, 60.4], [61, 60.8], [64.3, 63], [67.7, 65.6], [74, 65.7], [88, 65.2], [105, 64.7], [119, 63.7], [133, 62.1], [146, 59.6], [157, 57.7], [167, 54.9], [174, 46], [176.5, 43]] },
    labels: [['COMPONENT OUT', -46.4, 46.5, 1.9], ['DVI OUT', -6.4, 46.6, 1.9], ['VIDEO OUT', 22, 46.6, 1.8], ['3G-SDI', 38.1, 46.9, 1.8], ['OUT', 38.1, 44.5, 1.8], ['CE', 63, 29, 3.2]],
    mods: [['dvi', 'dvi', -6.7, 37.4, { white: 1 }], ['rca', 'cvbs', 21.9, 39.2, {}], ['bnc', 'sdi', 38.1, 32.4, { gold: 1, len: 16 }], ['screw', '', 50.1, 43.4], ['lock', 'lock', 63.6, 36.6],
      ['dc', 'dc', -61.9, 18.9, t(['DC IN', -61.9, 29.9, 1.9], ['12V 17W', -61.9, 27.3, 1.9], ['+', -67.6, 10, 2], ['−', -56.2, 10, 2])], ['slide3', 'irselect', -46.2, 15.9, t(['IR', -46.2, 22.8, 1.9], ['SELECT', -46.2, 20.3, 1.9], ['1', -49.7, 12, 1.9], ['2', -46.2, 12, 1.9], ['3', -42.7, 12, 1.9])],
      ['dip4r', 'dial', -29.7, 18.4, t(['OUTPUT', -29.7, 29, 1.9], ['SWITCH', -29.7, 26.6, 1.9])], ['dial10', 'address', -14.5, 18.1, t(['CAMERA', -14.5, 30.3, 1.8], ['ADDRESS', -14.5, 28, 1.8], ['SELECTOR', -14.5, 25.7, 1.8])],
      ['din8', 'rs232out', .9, 19.5, t(['RS-232', .9, 30, 1.8], ['OUT', .9, 27.6, 1.8])], ['din8', 'rs232in', 21.6, 19.5, t(['RS-232', 21.6, 30, 1.8], ['IN', 21.6, 27.6, 1.8])], ['term9', 'rs422', 50.7, 16.8, t(['RS-422', 50.7, 23.6, 1.9], ...[...'123456789'].map((c, i) => [c, 36.7 + i * 3.5, 10.4, 1.9]))]],
    head: (g, H) => ptc120Head(k, g, H), under: (f, H) => ptc120Under(k, f, H), front(H, onBase) {
      const { P, put } = H, W = P.ink(H.INK), R = k.face(H.all, 'right', 0, 0, -82.3 * .052);
      /* 15-pin socket of the component output */
      const g = new H.T.Group, BL = k.mat('#2f6fc2', { roughness: .5 }), D = (w, h) => P.pl([[-w / 2, h / 2], [w / 2, h / 2], [w / 2 - 1.6, -h / 2], [-w / 2 + 1.6, -h / 2]], 1, BL); g.add(P.rb(31, 11.6, .5, 2.4, P.NI)); put(g, D(17, 8.4), 0, 0, .5); put(g, P.pl([[-9.4, 5], [9.4, 5], [7.6, -5], [-7.6, -5]], .3, P.NI), 0, 0, .4); put(g, D(16.4, 7.8), 0, 0, 1.2); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) put(g, P.cy(.6, .1, H.HOLE, { seg: 14 }), (c - 2) * 2.7 + (r - 1) * -.6, (1 - r) * 2.3, 2.25); for (const e of [-1, 1]) { put(g, P.cy(2.7, 2.4, P.NI, { seg: 6 }), e * 12.6, 0, .5); put(g, P.cy(1.5, .1, H.HOLE), e * 12.6, 0, 2.9); } k.part('component', g, { zoom: 4.2, az: 180 }); put(R, g, -46.7, 38.9, .5);
      put(R, P.bx(8.4, .9, .06, W), 11.2, 19.6, .56); put(R, P.bx(5, .4, .06, W), -61.9, 10, .56); put(R, P.cy(1.3, .06, W), -61.9, 10, .57);
      onBase(P.cy(.9, .1, H.HOLE, { seg: 16 }), 42, 41); } });
}
/* the turning part carries the name on the slope above the ring, letter by letter around the cone */
function ptc120Name(k, H, yoke) {
  const { P, T, s, put } = H, tx = document.createElement('canvas').getContext('2d'); tx.font = '700 100px "Barlow Semi Condensed",Barlow,sans-serif'; const w = 'datavideo', h = 8.2, W = [...w].map(c => tx.measureText(c).width / 100 * h * 1.36 + .35), sum = W.reduce((a, b) => a + b), r0 = 71.5, r1 = 58.4, y0 = 57, y1 = 73.2, y = 64.6, r = r0 + (r1 - r0) * (y - y0) / (y1 - y0), sl = Math.atan2(r0 - r1, y1 - y0); let a = -sum / 2;
  [...w].forEach((c, i) => { const q = new T.Group, m = P.text(c, h, { color: '#e8eaeb', w: 700 }); m.position.z = .25 * s; q.add(m); q.rotation.set(-sl, 0, 0); q.position.set(0, y * s, r * s); const o = new T.Group; o.rotation.y = (a + W[i] / 2) / r; o.add(q); yoke.add(o); a += W[i]; });
}
/* head: a rounded square in front, cut flat at the sides, with a metal rim and a dark glass */
function ptc120Head(k, g, H) {
  const { T, s, P, A, C, HOLE, round, grid, put } = H, LY = 2.9, all = new T.Group, body = new T.Group, two = (c, r = .4, m = 0) => k.mat(c, { roughness: r, metalness: m, side: T.DoubleSide }); put(g, all, 0, LY, 0); all.add(body); ptc120Name(k, H, g.parent);
  const S = [[48, 36, 36.7, 4.4], [38, 37.4, 37.8, 3.8], [18, 40, 39.6, 3], [0, 40, 39.6, 3], [-20, 38.6, 38, 3.2], [-39, 36, 35.6, 3.8], [-50, 34, 33.2, 4], [-54.5, 31.4, 30.4, 4], [-56.6, 27, 26, 4], [-57.4, 0, 0, 4]], lerp = (a, b, v) => a + (b - a) * v, at = (v, i) => S[i].map((q, n) => lerp(q, S[i + 1][n], v)), pt = (a, b, n, t) => { const c = Math.cos(t), e = Math.sin(t); return [Math.max(-36, Math.min(36, Math.sign(c) * Math.abs(c) ** (2 / n) * a)), Math.sign(e) * Math.abs(e) ** (2 / n) * b]; };
  for (let i = 0; i < S.length - 1; i++) grid(i > 5 ? 2 : 6, 120, (v, u) => { const [z, a, b, n] = at(v, i); return [...pt(a, b, n, u * Math.PI * 2), z]; }, A, body, i == S.length - 2 ? [0, 0, -1] : [0, -1, 0]);
  /* seams and slots */
  const topAt = z => { for (let i = 0; i < S.length - 1; i++) if (z >= S[i + 1][0]) return lerp(S[i][2], S[i + 1][2], (S[i][0] - z) / (S[i][0] - S[i + 1][0])); return 0; };
  grid(1, 120, (v, u) => { const z = -39 - v * .5, q = pt(36.12, 35.75, 3.8, u * Math.PI * 2); return [q[0], q[1], z]; }, HOLE, body, [0, 1, 0]).userData.ink = 0;
  const V = new T.Group; for (const f of [1, -1]) for (const z of [-26.5, -31.4, -36.2, -41, -46]) grid(1, 10, (v, u) => { const zz = z + (v - .5) * 2.4, x = (u * 2 - 1) * 9.7; return [x, f * (topAt(zz) + .1 - Math.abs(x / 38) ** 3.6 * 2), zz]; }, HOLE, V, [0, f, 0]).userData.ink = 0; body.add(V); k.part('headvents', V, { zoom: 8, az: 180, el: 34, at: [0, 36 * s, -36 * s] });
  /* metal rim, dark glass, lens */
  const L = new T.Group, SI = two('#d2d4d6', .2, .75), GL = P.dark('#050506', .32); GL.side = T.DoubleSide; const ring = (z0, a0, z1, a1, m) => grid(1, 160, (v, u) => { const d = lerp(a0, a1, v), q = pt(36.1 - d, 36.8 - d, 4.4, u * Math.PI * 2); return [...q, lerp(z0, z1, v)]; }, m, all, z0 == z1 ? [0, 0, 1] : [0, -1, 0]);
  ring(48, 0, 57.4, 0, SI); ring(57.4, 0, 58, .7, SI); ring(58, .7, 58, 1.5, SI); { const p = []; for (let i = 0; i < 160; i++) { const q = pt(34.7, 35.4, 4.4, i / 160 * Math.PI * 2); p.push(q); } const c = []; for (let i = 0; i < 64; i++) { const t = -i / 64 * Math.PI * 2; c.push([Math.cos(t) * 23.4, Math.sin(t) * 23.4]); } put(all, P.holed(P.shape(p), [c], .4, GL, .05), 0, 0, 57.5); }
  round([[23.4, 57.8], [23.2, 50], [21.6, 49.4], [21, 47]], C, L); round([[22.9, 51.6], [22.2, 51.9], [21.8, 51.3]], two('#2d3034', .35), L); [[21, 47], [18.6, 45.4, '#14171a'], [15.6, 44, '#232a2e'], [12.8, 43, '#111517'], [9.6, 42, '#2b3440'], [6.6, 41, '#1b2027'], [3.8, 40, '#3d4a55'], [0, 39.5, '#050506']].reduce((a, b) => { round([a, b], two(b[2], .3), L); return b; });
  { const gl = new T.MeshPhysicalMaterial({ color: '#232b33', roughness: .05, metalness: 0, clearcoat: 1, transparent: true, opacity: .3, depthWrite: false }), q = k.mesh(new T.SphereGeometry(34 * s, 48, 16, 0, Math.PI * 2, 0, .66), gl); q.rotation.x = Math.PI / 2; q.position.z = (52.5 - 34) * s; q.userData.ink = 0; L.add(q); }
  all.add(L); k.part('lens', L, { zoom: 6 }); k.part('head', body, { zoom: 9, at: [0, 42 * s, 5 * s] });
}
/* underside, seen from below: page 26 (holes and feet), page 13 (switches) */
function ptc120Under(k, f, H) {
  const { T, s, P, D, C, HOLE, U2, put } = H, { cy, rg, rb, bx } = P, BK = P.dark('#141516', .8), feet = new T.Group, post = new T.Group, m = new T.Group, NI = k.mat('#c3c6c8', { roughness: .35, metalness: .5 }), G = k.mat('#c9cbcb', { roughness: .6 });
  for (const [x, y] of [[-40, 60], [40, 60], [-67, -61.6], [67, -61.6]]) { const q = k.mesh(new T.SphereGeometry(7.2 * s, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), BK); q.rotation.x = Math.PI / 2; q.scale.y = 3.4 / 7.2; put(feet, q, x, y, .3); } k.part('feet', feet, { zoom: 9, el: -.2, az: 0 }); f.add(feet);
  for (const [x, y] of [[-55, 40], [55, 40], [-55, -72], [55, -72]]) { const q = new T.Group; q.add(cy(4.5, 2.4, NI)); put(q, cy(1.6, .1, HOLE), 0, 0, 2.4); put(post, q, x, y, .3); } k.part('m3', post, { zoom: 9, el: -.2, az: 0 }); f.add(post);
  for (const y of [17.5, -57.5]) { put(m, rg(3.3, 2.8, .3, D), 0, y, .3); put(m, cy(2.8, .1, HOLE), 0, y, .34); } k.part('holes', m, { zoom: 7, el: -.2, az: 0 }); f.add(m);
  { const q = new T.Group; q.add(rg(6, 3.4, .6, U2)); put(q, cy(2.6, .5, U2), 0, 0, 0); put(q, P.cross(1.9), 0, 0, .5); put(f, q, 5, -42.3, .4); }
  for (const [x, y] of [[-66, 39.1], [66, 39.1], [-72, -75], [72, -75]]) { const q = new T.Group; q.add(cy(2.6, .5, U2)); put(q, P.cross(1.8), 0, 0, .5); put(f, q, x, y, .4); }
  const g = new T.Group; g.add(rb(10.4, 8.6, .6, .3, G)); for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 2.4; put(g, bx(1.5, 4, .1, HOLE), x, .6, .6); put(g, bx(1.3, 1.7, .5, U2), x, -.5, .6); put(g, P.text(String(i + 1), 1.3, { color: '#17191b' }), x, -3, .7); } k.part('system', g, { zoom: 4.4, el: -.2, az: 0 }); put(f, g, -38.9, 25, .3);
}
