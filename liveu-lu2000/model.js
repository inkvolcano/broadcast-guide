/* 3D models of four LiveU LU2000 and LU4000 servers. Millimetres; front = +z. LU2000 (Supermicro): 437 x 43 x 503 (LiveU's data sheet of 2021), used for all four.
   Fronts measured in the straight pictures of LiveU's article "Introduction to the LU2000 / LU4000 server" (5.0 to 5.3 dots per mm). The back is not pictured. */
function LiveUServer(k, id) {
  const T = k.T, s = .02, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group, PI = Math.PI, sh = P.shape, DELL = id[0] == 'd'; k.scene.add(root);
  const INK = '#eceded', lam = c => new T.MeshLambertMaterial({ color: c, emissive: '#030303' }), OR = lam(id == 'sm4' ? '#cc3606' : id == 'sm2' ? '#d24f04' : '#d04204'), CASE = k.mat('#c9c4b8', { roughness: .8, metalness: 0 }), RB = lam('#17181a'), BK = lam('#131416'), GY = lam('#3a3c40'), HOLE = P.ink('#060607'), NI = P.NI;
  const ink = (geo, c) => { const m = k.mesh(geo, P.ink(c || INK)); m.material.side = T.DoubleSide; return P.flat(m); }, line = (pts, w, c) => { const g = new T.Group; pts.slice(1).forEach((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = ink(new T.PlaneGeometry((l + w * .6) * s, w * s), c); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(g, m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }); return g; }, dot = (r, c) => ink(new T.CircleGeometry(r * s, 28), c), arc = (x, y, r, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; }), sq = (w, h, c) => ink(new T.PlaneGeometry(w * s, h * s), c), poly = (p, c) => ink(new T.ShapeGeometry(sh(p)), c), tx = (t, h, o = {}) => P.text(t, h, { color: INK, w: 500, ...o }), many = (L, c = '#060607') => ink(new T.ShapeGeometry(L.map(p => sh(p)), 1), c);
  const D = 503, Z0 = D / 2, FT = k.face(root, 'left', 0, 0, Z0 * s), UP = k.face(root, 'top', 0, 21.5 * s, 0), f = (o, x, y, z = .05) => put(FT, o, x, y, z), fp = (n, o, x, y, z = .05, o2 = {}) => { k.part(n, o, { zoom: 6, ...o2 }); f(o, x, y, z); };
  const logo = (h, x, y, z) => { f(tx('Live', h, { w: 700 }), x - h * .62, y, z); f(tx('U', h, { w: 700, color: '#f4602a' }), x + h * 1.05, y, z); };
  /* symbols beside the lights */
  const sym = { t: () => { const g = new T.Group; g.add(line([[0, -.6], [0, 1.7]], .5)); put(g, dot(.75), 0, -1); g.add(line([[-1.8, -1.6], [-1, -1.3], [1, -1.6], [1.8, -1.3]], .28)); return g; }, n: () => { const g = new T.Group; for (const [x, y] of [[0, 1], [-1.1, -.8], [1.1, -.8]]) put(g, poly([[-.7, 0], [-.45, .95], [.45, .95], [.7, 0]].reverse()), x, y - .4); g.add(line([[-1.9, -1.6], [1.9, -1.6]], .35)); return g; }, d: () => { const g = new T.Group; put(g, sq(1.9, 2.4), 0, 0); put(g, line([[-.9, .8], [.9, .8]], .25, '#111'), 0, 0, .02); return g; }, l: () => { const g = new T.Group; g.add(line(arc(0, .4, .95, 0, 2 * PI, 18), .3)); put(g, sq(.7, 1), 0, -1.2); for (let i = 0; i < 5; i++) { const a = i * PI / 4; g.add(line([[Math.cos(a) * 1.5, .4 + Math.sin(a) * 1.5], [Math.cos(a) * 2, .4 + Math.sin(a) * 2]], .25)); } return g; } };
  const lamp = () => { const g = new T.Group; g.add(rg(2, 1.6, .25, P.dark('#2b2521', .5))); g.add(cy(1.6, .3, k.mat('#8d8078', { roughness: .4 }), { seg: 24 })); return g; };
  const screw = (r = 7.4) => { const g = new T.Group; g.add(cy(r, 2.2, BK, { top: r - .5, seg: 48 })); put(g, rg(4, 3.3, .3, GY), 0, 0, 2.2); put(g, cy(3.2, .2, HOLE, { seg: 28 }), 0, 0, 2.2); put(g, bx(.9, 3.4, .5, GY), 0, 0, 2.4); return g; };
  /* case, plain where LiveU shows nothing */
  put(root, bx(434, DELL ? 40.8 : 42.4, D - (DELL ? 17 : 6), DELL ? k.mat('#8d9093', { roughness: .7, metalness: 0 }) : CASE), 0, 0, DELL ? -8.5 : -3);
  if (!DELL) { put(UP, sq(434, .5, '#8e8a80'), 0, -150); if (id == 'sm4') { const L = []; for (let i = 0; i < 11; i++) L.push(P.rr(2.4, 2.4, .6, 124 + i * 7.6, -229, 3)); for (const x of [-186, -178, -170, -138]) L.push(P.rr(2.4, 2.4,   .6, x, -229, 3)); put(UP, many(L, '#3a3833'), 0, 0, -.1 + .2); } }

  if (id == 'sm2') {
    put(FT, rb(437, 43, 5, .6, OR, .3), 0, 0, -5); const X = x => (x - 1254.5) / 5.027, C = [];
    const W = [[187, 124], [219, 140], [250, 154], [282, 166], [313, 177], [345, 185], [376, 191], [408, 196], [440, 199], [472, 200], [503, 200], [535, 198], [566, 196], [598, 191], [630, 186], [662, 181], [694, 174], [726, 167], [757, 158], [789, 150], [821, 141], [852, 132], [884, 124], [916, 114], [948, 106], [980, 98], [1012, 90], [1043, 83], [1075, 76], [1107, 70], [1139, 65], [1170, 61], [1202, 59], [1234, 58]];
    for (const [x, t] of W) { const a = (135 - t) / 5.027, b = -17.8, h = a - b; for (const m of [1, -1]) C.push(P.rr(3.6, h, 1.75, (x - 1250) / 5.027 * m, (a + b) / 2, 5)); }
    f(many(C, '#0b0a0a'), 0, 0, .06);
    f(rb(129, 14.6, .5, .4, BK), -145, 12.9, 0); f(tx('Live', 9, { w: 700 }), -198.6, 12.8, .55); f(tx('U', 9, { w: 700, color: '#f4602a' }), -184.4, 12.8, .55); f(tx('Go Live Anywhere, Anytime.', 3.9, { w: 600 }), -117.5, 11.2, .55);
    f(rb(45, 9.8, .3, .3, BK), 102.5, 11.8, 0); f(tx('LU2000', 7.4, { w: 500 }), 102.5, 11.8, .35);
    f(rb(82, 13.8, .5, .5, BK), 169.8, 11.6, 0);
    { const g = new T.Group; [709, 749.5, 790, 830.5, 871].forEach((x, i) => { const u = (x - 790) / 5.027; put(g, lamp(), u, -2.8); put(g, sym['tnndl'[i]](), u, 2.6); }); fp('leds', g, X(2040), 13.4, .55, { zoom: 5 }); }
    { const g = new T.Group; g.add(cy(2.2, .3, P.dark('#5b3a26', .5), { seg: 28 })); put(g, cy(1.1, .1, HOLE, { seg: 20 }), 0, 0, .3); fp('reset', g, X(2182), 10.6, .55, { zoom: 5 }); f(tx('RESET', 1.8, { w: 600 }), X(2182), 15.3, .6); }
    { const g = new T.Group; g.add(rg(4.6, 4.1, .4, HOLE)); g.add(cy(4.1, 1.6, lam('#d8331a'), { top: 3.8, seg: 40 })); put(g, line(arc(0, 0, 1.5, PI * .72, PI * 2.28, 18), .42), 0, 0, 1.64); put(g, line([[0, .3], [0, 1.8]], .42), 0, 0, 1.64); fp('pwr2', g, X(2255), 10.6, .55, { zoom: 5, press: .02 }); }
    for (const m of [1, -1]) { put(FT, P.holed(sh(P.rr(22.4, 43, .8)), [15.9, .2, -15.1].map(y => P.rr(8.7, 6.8, 3.3, 1.6 * m, y, 6)), 2.6, RB, .2), 230.1 * m, 0, -4); const h = new T.Group; put(h, bx(2.6, 4.4, 24, RB), 0, 19.4, 12); put(h, bx(2.6, 4.4, 24, RB), 0, -19.4, 12); put(h, rb(3.2, 43.2, 6, 1.4, RB, .6), 0, 0, 22); f(h, 239.6 * m, 0, -2); }
  }

  if (id == 'sm4') {
    { const g = rb(437, 44, 16, 3.4, OR, 2); put(FT, g, 0, 0, -16); } const X = x => (x - 1252) / 5.286, Z = .06;
    f(rb(23.4, 24.2, .3, .4, lam('#232427')), -192, -2.6, 0); logo(5.7, -192.2, -2.8, .36);
    f(rb(32.4, 4.6, .3, .2, BK), -161.4, 10.3, 0); f(tx('LU', 3.3, { w: 700, color: '#f4602a' }), -166.4, 10.3, .36); f(tx('4000', 3.3, { w: 700 }), -158, 10.3, .36);
    f(rb(39, 6.2, .3, .2, BK), -6.7, 9, 0); f(tx('LRT', 3.5, { w: 700, color: '#f4602a' }), -17, 9, .36); f(tx('INSIDE', 3.5, { w: 700 }), -2.4, 9, .36);
    for (const y of [2.8, -5.8, -14.9]) { f(rb(349, 2.6, .05, .3, P.ink('#2c0d03')), -3, y, Z); f(rb(349, 1.4, 1.2, .4, lam('#e0460e')), -3, y - 2.2, 0); for (const x of [-65.6, 52.5]) f(bx(1.2, 2.8, .3, OR), x, y, .2); }
    f(rb(50, 8, .4, .3, BK), 156, 11.6, 0); { const g = new T.Group; [[718, 736], [766, 787], [815, 835], [864, 880], [912, 934]].forEach(([a, b], i) => { const o = 827; put(g, cy(1.1, .2, P.dark('#2e2f33', .5), { seg: 20 }), (a - o) / 5.286, .7); put(g, sym['tnndl'[i]](), (b - o) / 5.286, 0); if (i == 1 || i == 2) put(g, tx(i == 1 ? '2' : '1', 1.2), (b - o) / 5.286 + 2.5, 1); }); fp('leds4', g, X(2077), 11.6, .45, { zoom: 5 }); }
    { const g = new T.Group; g.add(cy(6.3, 1.4, NI, { top: 6, seg: 48 })); put(g, cy(5.3, .2, P.dark('#1a1a1c', .4), { seg: 48 }), 0, 0, 1.4); put(g, rg(3.6, 2.8, .8, NI), 0, 0, 1.6); put(g, cy(1.6, .9, NI, { seg: 24 }), 0, 0, 1.6); put(g, bx(1, 2, .3, HOLE), 0, 3.1, 2.4); fp('lock', g, X(2225), -1.7, .05, { zoom: 5 }); }
    { const g = new T.Group, H = (o) => { const l = new T.Group; l.add(line([...P.rr(2.8, 2.4, .3, 0, -.6), P.rr(2.8, 2.4, .3, 0, -.6)[0]], .35, '#7c2406')); l.add(line(arc(o, .8, .9, 0, PI, 8), .35, '#7c2406')); return l; }; put(g, H(0), X(2180), 3.2); put(g, H(1.6), X(2238), 9.4); f(g, 0, 0, .08); }
    { const g = new T.Group; g.add(rb(17, 25.6, .1, .8, HOLE)); const l = rb(8.4, 22, 5, 2.4, P.dark('#4a1826', .35), 1); put(g, l, 1.6, 0, .1); fp('lever', g, X(2347), -1.2, .05, { zoom: 5 }); }
    for (const m of [1, -1]) { f(rb(22, 38, 2, 2, k.mat('#9b9d9e', { roughness: .6 })), 230 * m, 0, -14); f(cy(3, .2, HOLE, { seg: 24 }), 237 * m, 0, -11.95); const h = new T.Group, S = k.mat('#c9ccce', { roughness: .45, metalness: .3 }); put(h, bx(5, 5, 22, S), 0, 16.4, 11); put(h, bx(5, 5, 22, S), 0, -16.4, 11); put(h, rb(11, 38, 5, 2.4, S, 1), 1 * m, 0, 20); f(h, 224 * m, 0, -14); }
    f(line(arc(-218, -2.6, 13, -1.05, 1.05, 14), .5, '#a62c06'), 0, 0, .08);
  }

  if (DELL) {
    const A = id == 'd1', X = x => (x - 1247.5) / 5.15; f(rb(482, 41.6, 2, .8, RB), 0, 0, -14);
    f(bx(482, .7, 14, NI), 0, 20.6, -7); f(bx(482, .7, 14, NI), 0, -20.6, -7);
    /* ears: black blocks with a latch at the outer side */
    f(rb(24.6, 39.6, 11, .8, RB), -202.4 - (A ? 3.6 : 0), 0, -12); f(rb(A ? 26 : 24.6, 39.6, 11, .8, RB), A ? 202 : 204, 0, -12);
    const latch = m => { const g = new T.Group; g.add(rb(16, 39.6, 9, 1, GY)); put(g, rb(9, 34, 5, 1.4, RB, .8), 2 * m, 0, 9); return g; }; f(latch(-1), -230, 0, -13); f(latch(1), 233, 0, -13);
    if (A) {
      f(rb(384, 40, 10, .4, lam('#1d1e20')), -1.9, 0, -12); const L = [], R = (x, y, r = 2.3) => { const a = X(x), b = (118 - y) / 5.15; L.push(arc(a, b, r, 0, 2 * PI - .5, 11)); };
      { const o = sh([[-193, -14.4], [189.2, -14.4], [189.2, 14.2], [-193, 14.2]]); put(FT, k.mesh(new T.ShapeGeometry(o), OR), 0, 0, 0); FT.children[FT.children.length - 1].geometry.scale(1, 1, 1); }
      for (let r = 0; r < 5; r++) for (let c = 0; c < 62; c++) { const y = 63 + r * 28.5, x = 300 + c * 32.8 - (r % 2 ? 15 : 0) - (r == 2 ? 0 : 0); if (x > 2200) continue; if (Math.hypot(x - 366, y - 120) < 62 && r > 0 && r < 4) continue; if (Math.hypot(x - 366, y - 120) < 50) continue; const e = Math.hypot((x - 1262) / 186, (y - 120) / 78); if (e < 1) continue; if (x > 1545 && x < 2125 && y < 140) continue; if (x > 1990 && x < 2128 && y > 140) continue; R(x, y); }
      f(many(L, '#0a0a0b'), 0, 0, .06); { const M = []; for (let c = 0; c < 58; c++) for (const y of [16.7, -17]) { const x = -181 + c * 6.37; if (y > 0 && x > 62) continue; M.push(P.rr(4.4, 2.6, 1, x, y, 4)); } f(many(M, '#050506'), 0, 0, -1.95); }
      { const g = new T.Group; g.add(screw(7.4)); fp('lockd', g, X(366), -.3, .1, { zoom: 5 }); }
      { const e = Array.from({ length: 48 }, (_, i) => [Math.cos(i / 48 * 2 * PI) * 32.6, Math.sin(i / 48 * 2 * PI) * 12.6]); f(P.pl(e, 1.4, BK, .3), 2.8, -.6, 0); logo(9.4, 1.6, -.6, 1.75); }
      { const g = new T.Group; g.add(P.pl([[-52.6, 9.6], [-52.6, -4], [-47, -9.4], [47, -9.4], [52.6, -4], [52.6, 9.6]], .8, P.dark('#0c0b0c', .3), .1)); for (const x of [-9.2, 0, 9.2]) put(g, line([...P.rr(8, 6.4, .6, x, -.6), P.rr(8, 6.4, .6, x, -.6)[0]], .16, '#3b3b3d'), 0, 0, .96); put(g, line([[-7.9, .9], [-10.6, -.6], [-7.9, -2.1]], .5), 0, 0, .98); put(g, line([[7.9, .9], [10.6, -.6], [7.9, -2.1]], .5), 0, 0, .98); put(g, line([[-1.7, -.8], [-.5, -2], [1.8, 1]], .5), 0, 0, .98); fp('disp', g, 114, 8.5, .05, { zoom: 5 }); }
      f(rb(21.4, 7.4, .5, 1, BK), 159, -11, 0); f(tx('LU', 3.6, { w: 700, color: '#f4602a' }), 153, -11, .56); f(tx('2000', 3.6, { w: 700 }), 161.6, -11, .56);
      f(rb(17, 18, .5, .4, lam('#222325')), -206.5, 0, -.95);
      /* control strip at the right */
      f(rb(11.6, 39, 10, .4, lam('#2b2d30')), 220.2, 0, -12);
      { const g = new T.Group; g.add(rb(8.4, 7, 1.2, .8, lam('#26303d'))); put(g, line(arc(0, 0, 1.5, PI * .72, PI * 2.28, 18), .34, '#9fb4cf'), 0, 0, 1.25); put(g, line([[0, .3], [0, 1.8]], .34, '#9fb4cf'), 0, 0, 1.25); fp('pwra', g, 220, 14.2, -1.95, { zoom: 4.6, press: .02 }); }
      { const g = new T.Group; g.add(rb(6.6, 13.4, .5, .5, NI)); put(g, rb(5.2, 12, .06, .3, HOLE), 0, 0, .5); put(g, bx(1.9, 10.4, .4, P.WHT), -1, 0, .5); fp('usba', g, 219.4, 2, -1.95, { zoom: 4.6 }); }
      { const g = new T.Group; g.add(rb(4, 8.2, .5, 1.2, NI)); put(g, rb(2.6, 6.8, .06, .8, HOLE), 0, 0, .5); put(g, bx(.8, 5, .3, P.WHT), 0, 0, .5); fp('usbb', g, 220.6, -11.6, -1.95, { zoom: 4.6 }); }
    } else {
      /* what shows through the open bezel */
      f(rb(386, 39, 2, .4, lam('#202124')), 3.4, 0, -13.5); { const L = []; const grid = (a, b, y0, y1) => { for (let x = a; x < b; x += 4.4) for (let y = y0; y < y1; y += 4) L.push(P.rr(3.2, 2.8, .4, x, y, 3)); }; grid(-90, -30, -11, 12.5); grid(33, 84, -11, -5); grid(33, 84, 7.4, 12.5); f(many(L, '#060607'), 0, 0, -11.4); }
      f(rb(66, 27, 3, .6, lam('#2b2c2f')), -146, 0, -11.5); f(rb(17, 13, .2, .3, P.ink('#26272a')), -118, 6.4, -8.4); f(rb(22, 26, 5, .6, lam('#35373a')), -101, 0, -11.5);
      { const g = new T.Group; g.add(rg(2.9, 1.8, .7, GY)); g.add(cy(1.8, .1, HOLE, { seg: 24 })); f(rb(11, 14, 1, .5, lam('#2f3033')), -25.8, 0, -11.5); fp('jack', g, -25.8, .2, -10.4, { zoom: 5 }); }
      { const g = new T.Group; g.add(rb(5.4, 6.4, .5, .3, NI)); put(g, rb(4.4, 5.4, .06, .2, P.dark('#1f58b8', .5)), 0, 0, .5); fp('usbc', g, 35.2, 1.4, -11.4, { zoom: 5 }); }
      { const g = new T.Group; g.add(rb(20, 2.8, .3, .3, P.ink('#050506'))); fp('slot', g, 54.6, 1, -11.4, { zoom: 5 }); }
      f(rb(72, 27, 3, .6, lam('#2b2c2f')), 150, 0, -11.5); f(rb(26, 1, .3, .2, HOLE), 128, -1, -8.45);
      { const g = new T.Group; g.add(rb(10.6, 26, 3.6, .6, lam('#3d3f43'))); fp('pwrb', g, 110.6, 0, -11.5, { zoom: 5 }); }
      /* bezel */
      const h = P.rr(371, 26, .6, 0, 0); f(P.holed(sh(P.rr(383, 38.4, .6)), [h], 11, OR, .5), 3.4, 0, -10.5);
      const bar = (a, b, w = 5.2) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = rb(l + 2, w, 5.6, .4, OR, .5); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); f(m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -5.6); }, q = (x, y) => [X(x), (113 - y) / 5.15];
      for (const [a1, a2, n1, n2, b1, b2] of [[365, 385, 395, 545, 612, 606], [775, 775, 822, 955, 1010, 1010], [1555, 1562, 1598, 1735, 1780, 1770], [1940, 1938, 1990, 2150, 2174, 2174]]) { bar(q(a1, 47), q(n1, 113)); bar(q(a2, 182), q(n1, 113)); bar(q(n1, 113), q(n2, 113)); bar(q(n2, 113), q(b1, 47)); bar(q(n2, 113), q(b2, 182)); }
      { const g = new T.Group; put(g, cy(9.6, 1.4, OR, { seg: 48 }), 0, 0, 0); put(g, screw(7.6), 0, 0, 1.4); fp('lockd', g, -164.2, 0, -.5, { zoom: 5 }); }
      f(rb(51.5, 24.6, 4, 1, GY, .4), 6.5, 0, -2); f(tx('Live', 8.6, { w: 700 }), 1, 3.6, 2.45); f(tx('U', 8.6, { w: 700, color: '#f0a01e' }), 15, 3.6, 2.45); f(tx('LU2000', 4, { w: 600 }), 6.5, -7.6, 2.45);
      { const g = new T.Group; g.add(rb(16.8, 20, 1.2, .6, lam('#2a2b2e'), .2)); fp('bez', g, -202, 0, -.95, { zoom: 5, press: .02 }); }
    }
  }
  P.backlight(root); P.finish(root);
}
