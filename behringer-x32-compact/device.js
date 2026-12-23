/* Behringer X32 COMPACT and X32 PRODUCER: 3D models and the Guide() call.
   All measures are in mm, read from the dimension drawings on page 72 of the two manuals. "Plan" is the view from above: x from the left, y from the rear edge.
   Labels and colors follow Behringer's product photos. Text is in content.js, menus in screens.js. */
{
const U = 1 / 57, KEYC = '#7d7d80', AMBER = '#ffdf55', GREEN = '#6affa8', RED = '#ff8f8f', PANEL = '#565251', DARK = '#2f2e2e', TAG = '#5f6b6d', CAPC = '#403f3f';
const range = (n, a, s) => Array.from({ length: n }, (_, i) => a + s * i);
/* smooth curve through measured points [x, y] */
const curve = (tab, x) => { const n = tab.length - 1; let i = 1; while (i < n && tab[i][0] < x) i++; const [x0, y0] = tab[i - 1], [x1, y1] = tab[i], h = x1 - x0, t = Math.max(0, Math.min(1, (x - x0) / h)), m = j => { const a = tab[Math.max(0, j - 1)], c = tab[Math.min(n, j + 1)]; return (c[1] - a[1]) / (c[0] - a[0]) * h; }; return (2 * t ** 3 - 3 * t * t + 1) * y0 + (t ** 3 - 2 * t * t + t) * m(i - 1) + (3 * t * t - 2 * t ** 3) * y1 + (t ** 3 - t * t) * m(i); };
const arcUp = (d, c, r) => c[1] + Math.sqrt(Math.max(0, r * r - (d - c[0]) ** 2)), arcDn = (d, c, r) => c[1] - Math.sqrt(Math.max(0, r * r - (d - c[0]) ** 2));

/* ---- the two bodies. d = depth from the front, h = height above the underside ---- */
const M = {
  compact: { W: 630, cx: 315, D0: 511, dEnd: 510.3, half: 312.5, wall: 285, bodyHalf: 284.6, front: 23, seam: 23.8, edge: 14,
    slopes: [[15.1, 42, .2665]], top: d => d < 15.4 ? arcUp(d, [21.3, 21.3], 21.3) : d < 477.2 ? 42 + (d - 15.1) * .2665 : arcUp(d, [484, 139.7], 26.3),
    bot: d => d < 21.3 ? arcDn(d, [21.3, 21.3], 21.3) : d > 505 ? 5 - Math.sqrt(Math.max(0, 25 - (d - 505.3) ** 2)) : 0,
    inD: [[1, 28], [2, 22.7], [4, 18.6], [8, 16.1], [15, 14.8], [25, 13.2], [40, 11.4], [60, 9.8], [80, 8.2], [110, 6.3], [150, 4.4], [200, 1.9], [250, 1.3], [300, .3], [350, .3], [400, 1.3], [440, 2.8], [460, 3.9], [475, 5.7], [485, 7.6], [495, 10.1], [500, 13.2], [505, 18.3], [510, 24]],
    inH: [[1, 22], [3, 14.4], [6, 9.7], [10, 7.8], [20, 5.3], [30, 3.4], [45, 1.6], [60, .3], [75, 0], [90, .9], [105, 2.2], [120, 4.4], [130, 5.9], [140, 7.8], [150, 10.3], [156, 12.5], [160, 14.4], [164, 18.4]],
    screws: [[33.7, 22], [206, 69], [345.5, 107], [464.4, 139], [464.4, 22]], handle: [273, 73, 51.5, 17.5, .265], arc: { c: [484, 139.7], r: 26.3, a: 14.9, to: 133 }, rearD: 508.6, rearH: [5, 133], feet: [[-218.5, 73.5], [218.5, 73.5], [-218.5, 479], [218.5, 479]], foot: 18.6 },
  producer: { W: 489, cx: 244.5, D0: 504.3, dEnd: 505.7, half: 245, wall: 219.5, bodyHalf: 219.4, front: 24.9, seam: 25.5, edge: 10,
    top: d => d < 20.2 ? arcUp(d, [23.5, 39.4], 23.5) : d < 298.3 ? 62.9 + (d - 22) * .1388 : d < 485 ? 101.2 + (d - 298.3) * .282 : arcUp(d, [489.5, 138.2], 16.2),
    bot: d => d < 23.5 ? arcDn(d, [23.5, 39.4], 23.5) : curve([[23.9, 15.9], [50.9, 16.4], [101.8, 19.6], [203.5, 25.8], [305.2, 31.9], [407.0, 36.5], [447.7, 40.4], [468.1, 45], [488.4, 56.8], [498.6, 70], [503.7, 82], [505.7, 96]], d),
    inD: [[1.0, 12.8], [2.0, 11.1], [4.1, 9.7], [8.1, 8.5], [15.3, 8.3], [25.4, 8], [40.7, 7.1], [61.1, 6], [81.4, 5.1], [111.9, 3.7], [152.6, 2], [203.5, .3], [254.4, 0], [305.2, .6], [356.1, 1.7], [407.0, 3.4], [447.7, 5.1], [468.1, 6], [483.3, 6.6], [493.5, 6.8], [503.7, 7.4], [508.8, 9.1]],
    inH: [[16, 9], [30, 4.9], [40, 1.7], [45, 1], [50, .5], [60, 0], [75, .7], [90, 2.2], [105, 4.2], [120, 6.1], [130, 7.1], [140, 8.8], [146, 10.1], [150, 11.3], [154, 14.3]],
    screws: [[33.1, 39.9], [177.6, 57.8], [328.1, 69.1], [422.3, 53.7], [480.8, 118.7]], arc: { c: [489.5, 138.2], r: 16.2, a: 15.7, to: 121 }, rearD: 504.1, rearH: [0, 121], feet: [[-172.5, 75], [172.5, 75], [-172.5, 475.2], [172.5, 475.2]], foot: 18.6 },
};

function build(k, model = 'compact') {
  SCREENS = XSCREENS[model];
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S } = b, c = M[model], compact = model == 'compact', zOf = d => (c.D0 / 2 - d) * U;
  b.light();
  const add = m => { m.castShadow = m.receiveShadow = true; scene.add(m); return m; }, SK = { press: 0, zoom: 7 };

  /* ================= body ================= */
  /* A slab: side outline [depth, height] with a width and a centre x. */
  const slab = (pts, w, mat, x = 0) => { const s = new T.Shape(pts.map(([d, h]) => new T.Vector2(d * U, h * U))), m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: w * U, bevelEnabled: false }), mat); m.rotation.y = Math.PI / 2; m.position.set((x - w / 2) * U, 0, c.D0 / 2 * U); return add(m); };
  const outline = (d0, d1, n = 30, bot = c.bot) => { const up = [], lo = []; for (let i = 0; i <= n; i++) { const d = d0 + (d1 - d0) * (1 - Math.cos(Math.PI * i / n)) / 2; up.push([d, c.top(d) - .3]); lo.push([d, bot(d)]); } return [...lo, ...up.reverse()]; };
  slab(outline(0, c.front), c.bodyHalf * 2, pl(CAPC));
  if (compact) slab(outline(c.seam, c.rearD), c.bodyHalf * 2, pl(PANEL));
  else { // upper part, and a tray with rounded lower corners
    slab(outline(c.seam, 478, 30, d => d < 44 ? c.bot(d) : 9), c.bodyHalf * 2, pl(PANEL)); slab([[477, 9], [c.rearD, 9], [c.rearD, 137], [500, 148], [490, 151], [477, 151]], c.bodyHalf * 2, pl('#474443'));
    const w = c.bodyHalf, s = new T.Shape(), r = 8; s.moveTo(-w * U, 9 * U); s.lineTo(w * U, 9 * U); s.absarc((w - r) * U, r * U, r * U, 0, -Math.PI / 2, true); s.absarc((r - w) * U, r * U, r * U, -Math.PI / 2, -Math.PI, true); const m = add(new T.Mesh(new T.ExtrudeGeometry(s, { depth: (c.rearD - 44) * U, bevelEnabled: false, curveSegments: 8 }), pl(PANEL))); m.position.z = zOf(c.rearD); const q = add(new T.Mesh(new T.ExtrudeGeometry(s, { depth: .5 * U, bevelEnabled: false, curveSegments: 8 }), pl('#474443'))); q.position.z = zOf(c.rearD) - .5 * U;
    for (const side of [1, -1]) { // slots in both sides
      const f = b.panel(null, side > 0 ? 'rear' : 'front', c.D0, 160, 1, side * w, 80, 0), px = d => side > 0 ? d : c.D0 - d, y = h => 160 - h;
      const sl = (d, h0, h1) => { f.put(b.rbox(2, h1 - h0, .12, 1, pl('#050505'), .02), px(d), y((h0 + h1) / 2), .02); };
      range(21, 229, 5).forEach((d, i) => sl(d * 1.0175, 7, 20.5 + i * .25)); range(11, 383, 5).forEach((d, i) => sl(d * 1.0175, 7, 28.5 + i * .27)); f.screws([[px(497.5), y(25.1)]], 2.8);
    }
  }
  /* Side caps: a grid over the side outline. The bulge and rounding come from the plan and rear drawings. */
  const inHandle = (d, h) => { if (!c.handle) return 0; const [d0, h0, L, R, a] = c.handle, x = d - d0, y = h - h0, p = Math.abs(x * Math.cos(a) + y * Math.sin(a)), q = Math.abs(-x * Math.sin(a) + y * Math.cos(a)); return Math.max(0, Math.min(1, (R - Math.hypot(Math.max(0, p - (L - R)), q)) / 3)); };
  const capX = (d, h) => { const e = Math.max(0, Math.min(c.top(d) - h, h - c.bot(d), d, c.dEnd - d)), r = c.edge, drop = e < r ? r - Math.sqrt(r * r - (r - e) ** 2) : 0; return Math.max(c.wall + .4, c.half - Math.max(curve(c.inD, d) + drop * .8, curve(c.inH, h), drop) - 24 * inHandle(d, h)); };
  for (const side of [1, -1]) {
    const NU = 330, NV = 110, pos = [], col = [], idx = [];
    for (let i = -1; i <= NU + 1; i++) for (let j = -1; j <= NV + 1; j++) {
      const t = Math.max(0, Math.min(1, i / NU)), d = .02 + (c.dEnd - .04) * (t - (t - (1 - Math.cos(Math.PI * t)) / 2) * .55), v = Math.max(0, Math.min(1, j / NV)), vv = v - (v - (1 - Math.cos(Math.PI * v)) / 2) * .6;
      const lo = c.bot(d), hi = c.top(d) + .4, h = lo + (hi - lo) * vv, wall = i < 0 || j < 0 || i > NU || j > NV; pos.push(side * (wall ? c.wall - 1 : capX(d, h)) * U, h * U, zOf(d)); const q = 1 - .85 * inHandle(d, h); col.push(q, q, q);
    }
    const n = NV + 3; for (let i = 0; i < NU + 2; i++) for (let j = 0; j < NV + 2; j++) { const a = i * n + j, e = a + n; side > 0 ? idx.push(a, e, a + 1, e, e + 1, a + 1) : idx.push(a, a + 1, e, e, a + 1, e + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    add(new T.Mesh(g, new T.MeshPhongMaterial({ color: b.lin(CAPC).multiplyScalar(.33), specular: '#010101', shininess: 12, vertexColors: true, side: T.DoubleSide })));
    const f = k.face(scene, side > 0 ? 'rear' : 'front', 0, 0, 0), px = d => side > 0 ? -zOf(d) : zOf(d);
    for (const [d, h] of c.screws) { const s = new T.Group(); s.add(b.cyl(6.6, .5, pl('#262525'))); s.add(b.cyl(4.6, .7, pl('#0c0c0c'))); s.add(b.cyl(3.4, 1, metal('#4a4a4a', .5))); for (const a of [0, 1]) { const q = b.box(a ? 1 : 4.4, a ? 4.4 : 1, .1, pl('#000')); q.position.z = 1.02 * U; s.add(q); } k.put(f, s, px(d), h * U, (capX(d, h) - .3) * U); }
    if (compact) { // the cap folds round the rear edge; headphone socket in the hand grip
      slab(outline(503, 510.2, 8).map(([d, h]) => [d + .3, Math.max(4, h)]), 13, pl(CAPC), side * 278.6);
      const j = new T.Group(); for (const l of [S(b.ring(9, 5.6, 2.4, pl('#161616'))), S(b.ring(5.6, 3.3, 3.6, metal('#c9cfd0'))), S(b.cyl(3.3, .6, pl('#000')))]) j.add(new T.Mesh(l.geo, l.mat)); k.put(f, j, px(305.7), 80 * U, (capX(305.7, 80) + .1) * U); k.part('phones', j, { zoom: 6, el: .15, az: side * -.1 });
    }
  }
  /* Rear edge: rounded, perforated sheet from the panel down to the rear plate. */
  {
    const { c: [cd, ch], r, a, to } = c.arc, W = c.bodyHalf * 2, R = r + .5, arc = []; for (let i = 0; i <= 16; i++) { const q = (90 + a) * (1 - i / 16) * Math.PI / 180; arc.push([cd + R * Math.cos(q), ch + R * Math.sin(q)]); } arc.push([cd + R, to]);
    const len = [0]; arc.forEach((p, i) => { if (i) len.push(len[i - 1] + Math.hypot(p[0] - arc[i - 1][0], p[1] - arc[i - 1][1])); }); const L = len.at(-1), pos = [], uv = [], idx = [];
    arc.forEach(([d, h], i) => { for (const s of [0, 1]) { pos.push((s - .5) * W * U, h * U, zOf(d)); uv.push(s, 1 - len[i] / L); } if (i) { const n = i * 2; idx.push(n - 2, n, n - 1, n, n + 1, n - 1); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const s = 4096 / W, dot = (g, x, y, q) => { g.beginPath(); g.arc((x - c.cx + W / 2) * s, y * s, q * s, 0, 7); g.fill(); };
    const map = b.tex(4096, L * s, (g, Wp, H) => { g.fillStyle = PANEL; g.fillRect(0, 0, Wp, H); g.fillStyle = '#0b0b0b';
      if (compact) for (const [x0, x1] of [[93, 280], [350, 537]]) for (let q = 0; q < 6; q++) for (let x = x0 + (q % 2 ? 0 : 3.8); x <= x1 + .1; x += 7.6) dot(g, x, 11.4 + 4.8 * q, 1.55);
      else for (let q = 0; q < 4; q++) for (let x = 38 + (q % 2 ? 0 : 4.5); x <= 455; x += 9) dot(g, x, [8, 14, 20, 26][q], 1.6);
      for (const x of compact ? [60, 153.5, 261, 368.5, 476, 569.5] : [41, 123.3, 205.3, 287.3, 369.3, 451.5]) { const X = c.W - x, y = compact ? L - 5.5 : L - 6.6; g.fillStyle = '#1b1b1b'; dot(g, X, y, 3.1); g.fillStyle = '#3a3a3a'; dot(g, X, y, 2.2); g.fillStyle = '#0c0c0c'; const q = (X - c.cx + W / 2) * s; g.fillRect(q - 1.7 * s, (y - .35) * s, 3.4 * s, .7 * s); g.fillRect(q - .35 * s, (y - 1.7) * s, .7 * s, 3.4 * s); }
      g.fillStyle = '#1a1a1a'; g.fillRect(0, H - .8 * s, Wp, s); });
    const m = add(new T.Mesh(g, b.printed(map))); m.material.side = T.DoubleSide;
  }
  for (const [x, d] of c.feet) { const m = b.cyl(c.foot, 15, pl('#1a1a1a')); m.rotation.x = Math.PI / 2; m.position.set(x * U, 0, zOf(d)); add(m); }

  /* ================= sloping panels ================= */
  /* Panel for the plan area x0..x1, y0..y1 with slope tan. Everything on it takes plan mm. */
  const sheet = (x0, x1, y0, y1, tan, lift = .4) => {
    const A = Math.atan(tan), CA = Math.cos(A), ym = (y0 + y1) / 2, d = c.D0 - ym, G = new T.Group(); G.position.set(((x0 + x1) / 2 - c.cx) * U, c.top(d) * U, zOf(d)); G.rotation.x = A - Math.PI / 2; scene.add(G);
    const p = b.panel(G, 'left', x1 - x0, (y1 - y0) / CA, 1, 0, 0, lift), X = x => x - x0, Y = y => (y - y0) / CA, V = ([x, y]) => [X(x), Y(y)], o = { p, X, Y, CA };
    o.many = (id, xy, l, q) => p.many(id, xy.map(V), l, { press: 1, zoom: 6, n: [0, -.25, .97], az: 0, ...q }); o.one = (id, x, y, l, q) => o.many(id, [[x, y]], l, { zoom: 5, ...q }); o.put = (m, x, y, z) => p.put(m, X(x), Y(y), z); o.lit = (id, x, y, col, w = 11, h = 8.4, z = 3.15) => p.lit(id, X(x), Y(y), col, w, h, z);
    o.print = draw => p.print(0, 0, x1 - x0, (y1 - y0) / CA, PANEL, (g, L) => {
      const P = { g, s: L.s, W: L.W, X: x => L.X(X(x)), Y: y => L.Y(Y(y)) };
      P.path = (a, d, e, f, r = 3.2) => L.path(X(a), Y(d), X(e), Y(f), r); P.area = (a, d, e, f, col = DARK, r) => { P.path(a, d, e, f, r); g.fillStyle = col; g.fill(); }; P.line = (a, d, e, f, r = 3.2, w = .4, col = '#1c1b1b') => { P.path(a, d, e, f, r); g.strokeStyle = col; g.lineWidth = w * L.s; g.stroke(); };
      P.t = (a, x, y, z = 2.15, col = '#e8e8e6', al = 'center') => L.t(a, X(x), Y(y), z * 1.08, col, al); P.dot = (x, y, r, col) => L.dot(X(x), Y(y), r, col); P.usb = (x, y, r, a) => L.usb(X(x), Y(y), r, L.W, a);
      P.wire = (pts, w = .5, col = '#667375', r = 1.6) => { g.strokeStyle = col; g.lineWidth = w * L.s; g.beginPath(); pts.forEach(([x, y], i) => i && i < pts.length - 1 ? g.arcTo(P.X(x), P.Y(y), P.X(pts[i + 1][0]), P.Y(pts[i + 1][1]), r * L.s) : g[i ? 'lineTo' : 'moveTo'](P.X(x), P.Y(y))); g.stroke(); };
      P.led = (x, y, col) => { g.fillStyle = col || '#171616'; P.path(x - 1.35, y - .5, x + 1.35, y + .5, .45); if (col) { g.shadowColor = col; g.shadowBlur = 2 * L.s; } g.fill(); g.shadowBlur = 0; };
      P.view = (x, y) => { P.area(x - 4.1, y - 9.5, x + 4.1, y - 5.9, TAG, .9); P.t('VIEW', x, y - 7.6, 2, '#16191a'); };
      P.phones = (x, y) => { g.strokeStyle = '#d8d8d6'; g.lineWidth = .65 * L.s; g.beginPath(); g.arc(P.X(x), P.Y(y), 3 * L.s, Math.PI * .85, Math.PI * 2.15); g.stroke(); for (const q of [-3, 3]) P.area(x + q - .9, y, x + q + .9, y + 3.6, '#d8d8d6', .7); };
      draw(P, g);
    });
    return o;
  };
  const Q0 = compact ? sheet(30.4, 599.6, 30, 511 - c.seam, .2665) : null, UP = Q0 || sheet(25.1, 463.9, 19.4, 206, .282), LO = Q0 || sheet(25.1, 463.9, 206, 504.3 - c.seam, .1388);
  /* positions on the panel */
  const L = compact ? {
    talk: [[67.7, 59], [87, 59]], pots: { talklevel: [112.5, 52], monlevel: [167.5, 52], phoneslevel: [219.5, 52] }, dim: [193.5, 59], usb: [266, 47.6], acc: [263, 65.4],
    views: [[244.8, 64], [289, 64], [139.3, 128], [92.5, 193], [139.3, 193], [244.8, 193], [289, 193]], bv: [289, 90.5], gain: [77, 94], lf: [126.5, 94], im: [102, 94], gr: [102, 159], gt: [77, 159], ct: [126.5, 159], eqq: [193.5, 94], eqf: [205, 134], eqg: [178.5, 159], mode: [162.5, 120.5],
    k48: [67.7, 123.5], ph: [87, 123.5], lc: [117, 123.5], gate: [67.7, 188], comp: [117, 188], eq: [169, 188], md: [188, 188], bx: 238, by: [102.5, 123.5, 145, 166.5], mono: [276.5, 112], pan: [276.5, 159], mb: [267, 136], lr: [267, 188],
    ix: range(8, 89.3, 23.4), bsx: range(8, 303.7, 23.4), mx: 498.5, sel: 216, met: 242.5, solo: 269.5, mute: 311, zero: 365.9, st: 11.96, slot: [337.4, 442.8], hw: 11.7, y0: 206.5, y1: 459, lx: 65.7, ly: [228, 252.5, 277, 301.5, 326, 350.5, 375, 399.3], cx: 280, daw: 228, sof: 277, by2: [326, 350.5, 375, 399.3], clr: 250, cled: 230,
    screws: [[51.5, 48], [148.5, 58], [244.5, 48], [289, 48], [51.5, 124], [101.5, 123.5], [183, 120.5], [289, 127.5], [155.5, 159], [51.5, 195], [128.7, 190.8], [207.5, 188], [289, 179], [136, 203], [206, 203], [253, 203], [280, 203], [350.5, 203], [421, 203], [498, 203], [65.5, 215.5], [280, 252.5], [280, 300], [171, 260], [385.5, 260], [535.5, 267.5], [578.5, 225.5], [51.5, 314], [51.5, 417.5], ...[101, 171, 241, 315, 385.5, 455.5].flatMap(x => [[x, 325.5], [x, 474]]), [578.5, 325.5], [535.5, 377], [578.5, 445], [280, 417.5]],
  } : {
    talk: [[41.5, 56.5], [60.7, 56.5]], pots: { talklevel: [101, 49], monlevel: [142, 49], phoneslevel: [194.5, 49] }, dim: [168.7, 56.5], usb: [241, 49], acc: [241, 61.5],
    views: [[218, 61.5], [241, 92], [113.8, 126], [66.5, 191.5], [113.8, 191.5], [218, 191.5], [313.3, 191.5], [452, 191.5]], bv: [241, 126], gain: [51, 92], lf: [101, 92], im: [76, 93.5], gr: [76, 157], gt: [51, 157], ct: [101, 157], eqq: [168.7, 92], eqf: [180.3, 132], eqg: [153.3, 157], mode: [137, 118],
    k48: [41.5, 121.5], ph: [60.7, 121.5], lc: [91.4, 121.5], gate: [41.5, 187], comp: [91.4, 187], eq: [143.8, 187], md: [163, 187], bx: 213.5, by: [99.7, 121.5, 143, 164.7], mono: [250.5, 157], pan: [300.5, 157], mb: [241, 187], lr: [291, 187],
    ix: range(8, 63, 21.75), bsx: range(8, 264.5, 21.75), mx: 445, sel: 225, met: 253, solo: 280.5, mute: 300, zero: 357.4, st: 12.42, slot: [327.3, 437.3], hw: 10.875, y0: 215.7, y1: 454.2, lx: 40, ly: [237.5, 262.5, 288, 313.5, 339, 364.5, 389.5, 415], cx: 241.5, daw: 237.5, sof: 288, by2: [339, 364.5, 389.5, 415], clr: 260.5, cled: 239.5,
    screws: [[35.5, 44], [156, 41.5], [250, 41], [241, 77], [35.5, 108.5], [76, 121.5], [180.3, 110.8], [250, 110.8], [275.5, 157], [362.7, 151.5], [452, 151.5], [35.5, 203], [153.3, 203], [252, 203], [362.7, 203], [459, 203]],
    screws2: [[117.7, 212], [204.7, 212], [252, 212], [341, 212], [429.5, 212], [40, 224.5], ...[74, 139, 204.5, 275.5, 341, 406].flatMap(x => [[x, 314.5], [x, 469.5]]), [456.5, 313], [40, 326.5], [241.5, 325], [40, 435], [241.5, 435.5], [456.5, 435.5]],
  };

  /* ---- printing: channel strip ---- */
  const printStrip = P => {
    const { t, area, wire, led, view, g } = P, G = '#8f9292';
    if (compact) {
      area(56.7, 34, 147.4, 70.9); area(150.1, 34, 253.3, 70.9); area(145, 41, 152, 64, DARK, .1); area(256, 34, 297.6, 70.9); area(56.7, 73.8, 147.4, 135.2); area(56.7, 138, 100.7, 199.2); area(103.6, 138, 147.4, 199.2); area(98, 144, 106, 193.5, DARK, .1); area(150.1, 73.8, 253.3, 199.2); area(256, 73.8, 297.6, 199.2); area(520.4, 206.5, 574.5, 274.5); area(520.4, 277.2, 574.5, 383.6); area(520.4, 386.3, 574.5, 459);
      t('X32 COMPACT', 89.3, 38.8, 3.8); t('TALKBACK', 77.3, 48.4, 2.9); t('BEHRINGER', 146.5, 50, 2.4); t('MONITOR', 194, 48.4, 2.9); t('USB', 276.9, 37.5, 2.9); P.usb(281, 47.6, 3.4, -Math.PI / 2); t('DATA/AUDIO', 266.7, 56.2); t('ACCESS', 268.4, 65.4, 2.15, '#e8e8e6', 'left'); area(260.6, 62.6, 265.4, 68.2, '#111', .8); led(263, 65.4, '#ffb030');
      t('CONFIG', 91, 77.3, 2.9); t('/', 102, 77.3, 2.9); t('PREAMP', 114.5, 77.3, 2.9); t('BUS MIXES', 276.8, 77.3, 2.9); P.line(257.5, 82.5, 296, 96.4, 1.8, .5, '#667375'); t('MIX BUS SENDS', 271.4, 90.3); area(284.9, 81, 293.1, 84.6, TAG, .9); t('VIEW', 289, 82.9, 2, '#16191a'); t('LEVEL', 276.5, 127.1); t('MONO BUS', 275.8, 136, 2.15, '#e8e8e6', 'left');
      t('SCENES', 547.4, 210, 2.9); t('ASSIGN', 547.4, 280.7, 2.9); t('MUTE GROUPS', 547.4, 389.8, 2.9); P.line(549, 217, 568.6, 233.3, 1.2, .7, '#667375'); t('UNDO', 535.5, 233.8); t('GO', 558.5, 236); t('PREV', 535.5, 251.6); t('NEXT', 558.5, 251.6);
      [297, 316.5, 336.3, 355.8].forEach((y, r) => [535.5, 558.5].forEach((x, i) => t(r * 2 + i + 1, x, y + 8))); [407, 426, 445.7].forEach((y, r) => [535.5, 558.5].forEach((x, i) => t(r * 2 + i + 1, x, y + 8)));
      P.phones(48.3, 206); P.phones(582.2, 206); for (const [x, q] of [[48.3, -1], [582.2, 1]]) { g.fillStyle = '#d8d8d6'; g.beginPath(); g.moveTo(P.X(x + 1.7 * q), P.Y(212.1)); g.lineTo(P.X(x - 1.5 * q), P.Y(210.4)); g.lineTo(P.X(x - 1.5 * q), P.Y(213.8)); g.fill(); } view(566, 268); view(566, 377);
    } else {
      area(30, 21.4, 121.9, 68.9); area(124.5, 21.4, 226.1, 68.9); area(119, 26.5, 127, 63.5, DARK, .1); area(228.8, 21.4, 252.8, 99.6); area(228.8, 102.3, 252.8, 133.2); area(30, 71.7, 121.9, 133.2); area(30, 135.9, 74.7, 198.4); area(77.3, 135.9, 121.9, 198.4); area(72, 142, 80, 193, DARK, .1); area(124.5, 71.7, 226.1, 198.4); area(228.9, 135.9, 321.5, 198.4); area(324.1, 135.9, 460.2, 198.4);
      t('X32 PRODUCER', 85.3, 29.7, 3.9); t('TALKBACK', 51, 46.4, 2.9); t('BEHRINGER', 175, 38, 2.6); t('MONITOR', 168.5, 46.4, 2.9); t('USB', 240.7, 25, 2.9); t('DATA/AUDIO', 240.8, 32.8); P.usb(240.8, 39.7, 3.4); t('ACCESS', 241, 67.7); area(238, 58.5, 244, 64.5, '#1b1b1b', 1); t('BUS SEND', 240.8, 105.8, 2.9);
      t('CONFIG / PREAMP', 76.5, 75.1, 2.9); t('MAIN BUS', 275, 139.3, 2.9); t('MONO LEVEL', 250.5, 172.6); t('MONO BUS', 241, 195.4); t('ASSIGN', 450.8, 139.3, 2.9);
      [143.5, 159.5, 175.5, 191.5].forEach((y, r) => [344, 402].forEach((x, i) => { area(x - 17.6, y - 5.2, x + 37.6, y + 5.2, '#87979a', 2.6); area(x - 17.2, y - 4.6, x - 7, y + 4.6, '#232222', 2.2); t(r + 1 + i * 4, x - 12.2, y, 2.9); }));
    }
    const lab = (a, [x, y], dy = 8.2, z) => t(a, x, y + dy, z); lab('TALK A', L.talk[0]); lab('TALK B', L.talk[1]); lab('DIM', L.dim);
    for (const [id, a] of [['talklevel', 'TALK LEVEL'], ['monlevel', 'MONITOR LEVEL'], ['phoneslevel', 'PHONES LEVEL']]) { const [x, y] = L.pots[id]; for (let i = 0; i < 11; i++) { const q = (i - 5) * .47; if (Math.abs(q) > 2.2) continue; P.dot(x + Math.sin(q) * 9.6, y - Math.cos(q) * 9.4, .5, '#d8d8d6'); } wire([[x - 5.2, y + 8.6], [x - 4.2, y + 6.8]], .4, '#d8d8d6'); wire([[x + 5.2, y + 8.6], [x + 4.2, y + 6.8]], .4, '#d8d8d6'); t('MIN', x - 6.8, y + 10.8, 1.9); t('MAX', x + 6.8, y + 10.8, 1.9); t(a, x, y + 15.9); }
    lab('48V', L.k48); lab('Ø', L.ph, 8.6, 3); lab('LOW CUT', L.lc); lab('GATE', L.gate); lab('COMPRESSOR', L.comp); lab('EQ', L.eq); lab('MODE', L.md); lab('MAIN LR BUS', L.lr); lab('GAIN', L.gain, 15.3); lab('FREQUENCY', L.lf, 15.3); lab('THRESHOLD', L.gt, 15.1); lab('THRESHOLD', L.ct, 15.1); lab('PAN / BAL', L.pan, 15.1); lab('GAIN', L.eqg, 15.1); lab('Q', L.eqq, 15.2); lab('FREQ', L.eqf, 15.2);
    t('GATE', L.gt[0], L.gr[1] - 17.8, 2.9); t('DYNAMICS', L.ct[0], L.gr[1] - 17.8, 2.9); t('EQUALIZER', compact ? 201.8 : 178.4, compact ? 77.3 : 75.1, 2.9);
    [['35', -15.9, -.2], ['55', -11.3, -10.8], ['90', 0, -14.7], ['140', 11.7, -10.8], ['240', 16.5, -.2], ['0', -10.9, 10.4], ['400', 12, 10.4]].forEach(([a, x, y]) => t(a, L.lf[0] + x, L.lf[1] + y, 1.9, G)); [['40', -14.6, 5.6], ['120', -15, -5.8], ['340', -6.5, -13.9], ['1k', 6, -13.9], ['3k3', 15.6, -5.8], ['10k', 15.5, 5.6]].forEach(([a, x, y]) => t(a, L.eqf[0] + x, L.eqf[1] + y, 1.9, G));
    { const [x, y] = L.im; area(x - 3.1, y - 15.4, x + 3.1, y + 15.4, '#1b1a1a', 1); [['CLIP', -12.2], ['-3', -7.3], ['-6', -4.2], ['-9', -1.1], ['-12', 1.9], ['-18', 5], ['-30', 8], ['SIG', 12.8]].forEach(([a, q], i) => { led(x, y + q, i == 5 ? '#ff8a3a' : i > 5 ? '#35e08a' : 0); t(a, x - 4.2, y + q, 1.9, '#e8e8e6', 'right'); }); t('LEVEL / dB', x, y + 18.3); }
    { const [x, y] = L.gr; area(x - 3.1, y - 15.6, x + 3.1, y + 15.4, '#1b1a1a', 1); [['COMP', -12.7], ['2', -7.8], ['4', -4.7], ['6', -1.7], ['10', 1.4], ['18', 4.4], ['30', 7.5]].forEach(([a, q]) => { led(x, y + q); t(a, x + 4.2, y + q, 1.9, '#e8e8e6', 'left'); }); led(x, y + 12.6); t('GATE', x - 4.2, y + 12.6, 1.9, '#e8e8e6', 'right'); t('GR / dB', x, y + 17.9); }
    { const [x, y] = L.mode, [qx, qy] = L.eqq, [fx, fy] = L.eqf, [gx, gy] = L.eqg, X = L.bx - 13.1; wire([[x, y - 21], [x, qy], [qx - 12.8, qy]]); wire([[x, y + 21], [x, gy], [gx - 12.8, gy]]); wire([[gx + 12.8, gy], [fx, gy], [fx, fy + 18]]); wire([[qx, qy + 18.2], [qx, qy + 22.8], [fx, qy + 22.8], [fx, fy - 13]]);
      area(x - 4.3, y - 21.7, x + 4.3, y + 21.7, '#1b1a1a', 1); [['HCUT', -18.8], ['HSHV', -13.7], ['VEQ', -2.5], ['PEQ', 2.5], ['LSHV', 13.9], ['LCUT', 18.7]].forEach(([a, q]) => t(a, x + 6, y + q, 2, '#e8e8e6', 'left'));
      const cv = (q, col, f) => { g.strokeStyle = col; g.lineWidth = .5 * P.s; g.beginPath(); for (let i = 0; i <= 14; i++) g[i ? 'lineTo' : 'moveTo'](P.X(x - 3 + 6 * i / 14), P.Y(y + q - f(i / 14) * 3.4)); g.stroke(); }, bell = u => Math.exp(-(((u - .5) * 5) ** 2)); cv(-17.8, '#454343', u => u > .55 ? -(u - .55) * 1.6 : 0); cv(-13, '#454343', u => u > .5 ? .5 : 0); cv(-1.4, '#454343', u => bell(u)); cv(3.6, '#ff6a2a', u => bell(u) * 1.3); cv(14.6, '#454343', u => u < .5 ? .5 : 0); cv(18.6, '#454343', u => u < .45 ? -(.45 - u) * 1.6 : 0);
      ['HIGH', 'HIGH MID', 'LOW MID', 'LOW'].forEach((a, i) => t(a, L.bx, L.by[i] + 8.2)); for (const [a, i] of [['HIGH 2', 0], ['LOW 2', 2]]) { const y0 = L.by[i], y1 = L.by[i + 1], m = (y0 + y1) / 2; wire([[L.bx - 7.8, y0], [X, y0], [X, m - 2.4]]); wire([[X, m + 2.4], [X, y1], [L.bx - 7.8, y1]]); t(a, X, m); } }
    L.views.forEach(a => view(...a)); if (!compact) view(...L.bv);
  };
  /* ---- printing: faders ---- */
  const printFaders = P => {
    const { t, area, led, g } = P, WH = '#cfcfcd', { y0, y1, hw, st, zero } = L;
    const scale = x => {
      area(x - 1.25, L.slot[0], x + 1.25, L.slot[1], '#060606', 1.25); const Y = [[10, -2], [5, -1], [0, 0], [-5, 1], [-10, 2], [-20, 3], [-30, 4], [-40, 4.5], [-50, 5], [-60, 5.5], ['-∞', 6]].map(([a, q]) => [String(a), zero + q * st]);
      const mark = (y, a) => { g.strokeStyle = WH; g.lineWidth = .35 * P.s; g.beginPath(); for (const q of [-1, 1]) { g.moveTo(P.X(x + q * 1.9), P.Y(y)); g.lineTo(P.X(x + q * a), P.Y(y)); } g.stroke(); }; Y.forEach(([a, y]) => { mark(y, 6.9); t(a, x - 7.5, y, 1.45, WH); });
      [[0, 5], [3, 5], [4, 5], [5, 5], [6, 4], [7, 4], [8, 4], [9, 4]].forEach(([i, n]) => { for (let j = 1; j < n; j++) mark(Y[i][1] + (Y[i + 1][1] - Y[i][1]) * j / n, 5.4); }); for (const y of [zero - .87 * st, zero + .1 * st]) for (const q of [-1, 1]) { P.path(...(q < 0 ? [x - 6.9, y, x - 1.7] : [x + 1.7, y, x + 6.9]), y + .77 * st, 1); g.strokeStyle = WH; g.lineWidth = .35 * P.s; g.stroke(); }
    };
    const strip = (x, i, foot) => { if (i % 2) area(x - hw, y0, x + hw, y1); else P.line(x - hw, y0 + .2, x + hw, y1 - .2, 3.2, .45); t('SELECT', x, L.sel + 8.4); t('SOLO', x, L.solo + 8.2); t('MUTE', x, L.mute + 8.2); area(x - 5, L.met - 15.8, x + 1, L.met + 15.8, '#1b1a1a', .9);
      [['COMP', -12.7], ['CLIP', -7.8], ['-6', -4.7], ['-12', -1.6], ['-18', 1.4], ['-30', 4.6], ['-60', 7.6], [foot, 12.6]].forEach(([a, q], n) => { led(x - 2, L.met + q, !i && foot == 'GATE' && (n == 5 || n == 6) ? '#35e08a' : 0); t(a, x + 2.6, L.met + q, 1.75, '#e8e8e6', 'left'); }); scale(x); if (!compact) t(i + 1, x, 449.2, 2.4, '#8d8886'); };
    const w = compact ? 9.4 : 9.5; area(L.lx - w, y0, L.lx + w, y1); t('INPUTS', L.lx, y0 + 3.6, 2.7); L.ix.forEach((x, i) => strip(x, i, 'GATE')); L.bsx.forEach((x, i) => strip(x, i, 'PRE'));
    ['CH 1-8', 'CH 9-16', 'CH 17-24', 'CH 25-32', 'AUX IN 1-6\nUSB REC', 'EFFECTS\nRETURNS', 'BUS 1-8\nMASTER', 'BUS 9-16\nMASTER'].forEach((a, i) => t(a, L.lx, L.ly[i] + 8.2, 2)); area(L.cx - w, y0, L.cx + w, L.daw + 8.2, '#87979a'); t('DAW\nREMOTE', L.cx, y0 + 3.4, 2.7, '#2b3132'); area(L.cx - w, compact ? 259 : 265, L.cx + w, y1); t('BUSES/\nGROUPS', L.cx, compact ? 262.4 : 268.6, 2.7); t('SENDS\nON FADER', L.cx, L.sof + 8.2, 2); ['GROUP\nDCA 1-8', 'BUS 1-8', 'BUS 9-16', 'MATRIX\nMAIN C'].forEach((a, i) => t(a, L.cx, L.by2[i] + 8.2, 2));
    const m = compact ? [482.1, 515.3] : [430.4, 459.4]; area(m[0], y0, m[1], y1); scale(L.mx); t('SELECT', L.mx, L.sel + 8.4); area(L.mx - 4.6, L.cled - 2.8, L.mx + .8, L.cled + 2.8, '#1b1a1a', .8); led(L.mx - 1.9, L.cled, compact ? '#ffb030' : 0); t('COMP', L.mx + 3, L.cled, 1.9, '#e8e8e6', 'left'); t('CLEAR SOLO', L.mx, L.clr + 8.3); t('SOLO', L.mx, L.solo + 8.2); t('MUTE', L.mx, L.mute + 8.2); const q = compact ? 454.2 : 449.2; area(L.mx - 6.7, q - 2.5, L.mx + 6.7, q + 2.5, TAG, 1); t('MAIN', L.mx, q, 2.6, '#16191a'); if (!compact) P.phones(445, 472);
  };
  if (compact) Q0.print((P, g) => { printStrip(P, g); printFaders(P, g); }); else { UP.print(printStrip); LO.print(printFaders); }
  { const scr = (o, xy) => o.p.screws(xy.map(([x, y]) => [o.X(x), o.Y(y)]), 2.4, '#2b2a2a'); scr(UP, L.screws); if (L.screws2) scr(LO, L.screws2); }

  /* ---- parts on the panels ---- */
  const big = () => b.key(12, 9.3, KEYC, 3), small = () => b.key(7.4, 6.2, KEYC, 3), K = { turn: 1, press: 0 }, knob = lit => [...b.collar(12.4, lit), ...b.cap(7.3, 5.5, 17.5, '#ff4a24', '#353434').map(l => (l.geo.translate(0, 0, 1.6 * U), l))], pot = () => b.cap(7, 5.2, 17, '#f2f2f0', '#2e2d2d');
  const hit = (w, h) => [{ ...S(b.frame(w + .8, h + .8, .5, .5, .9, pl('#101010'))), flat: 1 }, { ...S(b.box(w, h, .3, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))), flat: 1 }];   // a thin rim that lights up, and a clear plate to tap
  const Un = (id, a, l, o) => UP.one(id, a[0], a[1], l, o);
  Un('gain', L.gain, knob([6]), K); Un('lowfreq', L.lf, knob([0, 1, 2]), K); Un('gatethr', L.gt, knob([3]), K); Un('compthr', L.ct, knob([6, 7]), K); Un('eqq', L.eqq, knob([3, 4, 5, 6, 7, 8, 9]), K); Un('eqfreq', L.eqf, knob([5]), K); Un('eqgain', L.eqg, knob([6]), K); Un('monolevel', L.mono, knob([4, 5]), K); Un('pan', L.pan, knob([6]), K);
  for (const id in L.pots) Un(id, L.pots[id], pot(), K);
  for (const [id, a] of [['phantom', L.k48], ['phase', L.ph], ['lowcut', L.lc], ['gate', L.gate], ['comp', L.comp], ['eqon', L.eq], ['eqmode', L.md], ['monobus', L.mb], ['stereobus', L.lr], ['dim', L.dim]]) Un(id, a, big());
  UP.many('talk', L.talk, big()); UP.many('eqband', L.by.map(y => [L.bx, y]), big()); UP.lit('eqband', L.bx, L.by[0], AMBER); UP.lit('stereobus', ...L.lr, AMBER); UP.many('view', compact ? [...L.views, [566, 268], [566, 377]] : L.views, small()); Un('busview', L.bv, small());
  Un('inmeter', L.im, hit(5.6, 30), { press: 0 }); Un('grmeter', L.gr, hit(5.6, 30), { press: 0 }); Un('eqmode', L.mode, hit(8, 42.8), { press: 0 }); Un('usb', L.usb, b.usbA(), SK);
  /* fader cap: side outline [length, height], 11.8 mm wide */
  const fcap = (() => { const m = k.plate([[-13.2, .5], [-13.2, 9.5], [-12.4, 11.8], [-11, 12.4], [-9.6, 11.6], [-8.6, 9.2], [-5, 7.8], [-.6, 7.4], [-.4, 8.2], [3.5, 8.4], [7, 9.4], [10, 11.4], [11.6, 12.6], [12.8, 12], [13.2, 10], [13.2, .5]].map(p => p.map(v => v * U)), 11.8 * U, metal('#8f8f8d', .36), .012); m.geometry.rotateY(Math.PI / 2); m.geometry.rotateX(Math.PI / 2); m.geometry.computeBoundingBox(); const q = m.geometry.boundingBox; m.geometry.translate(-(q.min.x + q.max.x) / 2, -(q.min.y + q.max.y) / 2, -q.min.z); return [{ geo: m.geometry, mat: m.material }]; })(), FD = { press: 0, zoom: 7 };
  for (const [xs, a] of [[L.ix, ['select', 'chmeter', 'solo', 'mute', 'fader']], [L.bsx, ['busselect', 'busmeter', 'bussolo', 'busmute', 'busfader']]]) { const row = (i, y, l, o, dx = 0) => LO.many(a[i], xs.map(x => [x + dx, y]), l, o); row(0, L.sel, big()); row(1, L.met, hit(5.4, 31), { press: 0 }, -2); row(2, L.solo, big()); row(3, L.mute, big()); row(4, L.zero, fcap, FD); }
  LO.lit('select', L.ix[0], L.sel, GREEN); for (const [id, y] of [['mainselect', L.sel], ['clearsolo', L.clr], ['mainsolo', L.solo], ['mainmute', L.mute]]) LO.one(id, L.mx, y, big()); LO.one('mainselect', L.mx - 1.9, L.cled, hit(5.2, 5.4), { press: 0 }); LO.one('mainfader', L.mx, L.zero, fcap, FD);
  LO.one('remote', L.cx, L.daw, big()); LO.one('sof', L.cx, L.sof, big()); LO.many('inlayer', L.ly.map(y => [L.lx, y]), big()); LO.many('buslayer', L.by2.map(y => [L.cx, y]), big());
  for (const [id, x, ys, key] of [['inlayer', L.lx, L.ly, 'in'], ['buslayer', L.cx, L.by2, 'bus']]) { const m = LO.lit(id, x, ys[0], GREEN); k.screens.push(s => { m.position.y = LO.p.P(0, LO.Y(ys[s[key] || 0]))[1]; }); }
  if (compact) {
    LO.many('scprev', [[535.5, 245], [558.5, 245]], small()); LO.one('scundo', 535.5, 226, big()); LO.one('scgo', 558.5, 226, big()); LO.many('asgbtn', [297, 316.5, 336.3, 355.8].flatMap(y => [[535.5, y], [558.5, y]]), big()); LO.many('mutegrp', [407, 426, 445.7].flatMap(y => [[535.5, y], [558.5, y]]), big());
    /* Small displays. Mix bus, DCA and ST follow the product photo, with its texts and colors. Channels show only their number, as in the example on manual page 8. For the other layers no source shows the display, so it stays dark. */
    const BLUE = ['#2f6fb8', '#17306e', '#3c86ff', '#7fe0ff'], GRN = ['#2f9a3a', '#0f3d14', '#4fd45c', '#c9ffcf'], VIO = ['#6a3fc0', '#2c1a66', '#7a45f0', '#a98cff'], OFF = ['#0b0c0e', '#0b0c0e', '#0b0c0e', '#f4f6f7'], n2 = n => String(n).padStart(2, '0');
    const inL = (l, i) => l < 4 ? { num: 'Ch' + n2(l * 8 + i + 1), hue: OFF } : l < 6 ? { hue: OFF } : { num: n2((l - 6) * 8 + i + 1), name: 'MixBus', kind: 'bar', hue: BLUE }, buL = (l, i) => !l ? { num: i + 1, name: 'DCA', kind: 'fader', hue: [VIO, VIO, GRN, BLUE, GRN, GRN, BLUE, BLUE][i] } : l < 3 ? { num: n2((l - 1) * 8 + i + 1), name: 'MixBus', kind: 'bar', hue: BLUE } : { hue: OFF };
    const lcds = (id, xs, look) => { LO.many(id, xs.map(x => [x, 288.5]), [S(b.rbox(21, 15.6, .9, 1.1, pl('#0a0a0a'), .2))], { press: 0, zoom: 7 });
      xs.forEach((x, i) => { const m = k.screen(20 * U, 14.6 * U, 180, (g, W, H, s) => { const { num, name, kind, hue } = look(s, i), q = g.createRadialGradient(W / 2, H / 2, 8, W / 2, H / 2, W * .6); q.addColorStop(0, hue[0]); q.addColorStop(1, hue[1]); g.fillStyle = q; g.fillRect(0, 0, W, H); g.strokeStyle = hue[2]; g.lineWidth = 5; g.strokeRect(3, 3, W - 6, H - 6); g.fillStyle = hue[3]; g.textBaseline = 'middle'; g.textAlign = 'left';
        if (num) { g.font = `600 38px ${b.FONT}`; g.fillText(num, 13, 32); } if (name) { g.font = `600 34px ${b.FONT}`; g.fillText(name, 13, H - 26); } if (kind == 'bar') for (let n = 0; n < 5; n++) g.fillRect(W - 42, 40 + n * 9, 28, 4); if (kind == 'fader') { g.fillRect(W - 28, 30, 5, 58); g.fillRect(W - 35, 44, 19, 12); }
        if (kind == 'boxes') for (const [X, Y, r] of [[.62, .6, -.35], [.82, .57, .3]]) { g.save(); g.translate(X * W, Y * H); g.rotate(r); g.fillRect(-13, -19, 26, 38); g.fillStyle = hue[1]; g.beginPath(); g.arc(0, 6, 7, 0, 7); g.arc(0, -9, 4, 0, 7); g.fill(); g.restore(); g.fillStyle = hue[3]; } }); m.userData.part = id; LO.put(m, x, 288.5, 1.1); }); };
    lcds('lcd', L.ix, (s, i) => inL(s.in || 0, i)); lcds('buslcd', L.bsx, (s, i) => buL(s.bus || 0, i)); lcds('mainlcd', [L.mx], () => ({ num: 'ST', kind: 'boxes', hue: BLUE }));
  } else UP.many('asgbtn', [344, 402].flatMap(x => [143.5, 159.5, 175.5, 191.5].map(y => [x, y])), small());

  /* ================= display housing ================= */
  const HOUSE = '#454343', keyBody = (w, h, z = 2.6) => [{ ...S(b.rbox(w + 1.8, h + 1.8, .5, 2.6, pl('#0c0c0c'), .1)), flat: 1 }, S(b.rbox(w, h, z, 2.2, pl('#2b2a2a'), .4))];
  const body = (parent, w, h, r, rings) => { const N = 12, pos = [], idx = []; for (const [i, up, z, side = i] of rings) { const x = w / 2 - side, y1 = h / 2 - i + up, y0 = -h / 2 + i, rr = Math.max(1, r - i * .8); for (const [a, e, f] of [[x - rr, y1 - rr, 0], [rr - x, y1 - rr, 1], [rr - x, y0 + rr, 2], [x - rr, y0 + rr, 3]]) for (let j = 0; j < N; j++) { const q = (f + j / (N - 1)) * Math.PI / 2; pos.push((a + Math.cos(q) * rr) * U, (e + Math.sin(q) * rr) * U, z * U); } }
    const n = N * 4; for (let j = 0; j + 1 < rings.length; j++) for (let i = 0; i < n; i++) { const p = j * n + i, q = j * n + (i + 1) % n; idx.push(p, p + n, q, q, p + n, q + n); } for (let i = 1; i + 1 < n; i++) idx.push(0, i, i + 1); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new T.Mesh(g, pl(HOUSE)); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  /* the housing face as a panel; every place is given in plan mm */
  const face = (G, x0, x1, y0, y1, cos, z) => { const p = b.panel(G, 'left', x1 - x0, (y1 - y0) / cos, 1, 0, 0, z), V = ([x, y]) => [x - x0, (y - y0) / cos]; return { p, V, many: (id, xy, l, o) => p.many(id, xy.map(V), l, { press: 1, zoom: 6, n: [0, -.25, .97], az: 0, z: .05, ...o }), put: (m, x, y, q) => p.put(m, ...V([x, y]), q) }; };
  let H, sc, mt, keys, enc;
  if (compact) {
    const a = 24 * Math.PI / 180, cs = Math.cos(a), G = new T.Group(), ym = (45.5 + 197.6) / 2, d = 511 - ym; G.position.set((445 - c.cx) * U, (130 + (d - 313.4) * Math.tan(a)) * U, zOf(d)); G.rotation.x = a - Math.PI / 2; scene.add(G);
    const hh = (197.6 - 45.5) / cs; body(G, 270, hh, 15, [[4.6, 0, 0], [2.3, 0, -.8], [.7, 0, -2.6], [0, 0, -5], [0, 7, -12, -1], [0, 11, -23, -2.4], [0, 13, -37, -4], [0, 13, -58, -6]]); H = face(G, 310, 580, 45.5, 197.6, cs, 0);
    sc = [334.6, 474.6, 58.7, 135.4, cs]; keys = [[['home', 'meters', 'routing', 'setup', 'library', 'effects', 'mute', 'utility'], 550.5, [57, 69.1, 81.3, 93.5, 105.7, 117.8, 130, 142.1], 24, 9.4]]; enc = [344.7, 370, 395.3, 420.7, 446, 471]; mt = { x: [492.6, 507, 515.8], n: 499.9, y0: 64.1, dy: 2.81, lab: [132.6, 135.9], gl: [331, 531, 53.5, 140.5], bz: [326.5, 535, 50, 144.5],
      steps: ['CLIP', -1, -2, -3, -4, -6, -8, -10, -12, -15, -18, -21, -24, -27, -30, -33, -36, -39, -42, -45, -48, -51, -54, -57], on: [9, 7, 8], amber: 10 };
    H.many('encoder', enc.map(x => [x, 164]), b.cap(7.2, 5.6, 14, null, '#2c2b2b')); enc.forEach(x => H.put(b.box(.7, 10, .2, pl('#0c0c0c')), x, 150.5, 0));
    H.many('layerkeys', [[517, 157.5], [517, 172.5]], keyBody(8.8, 11)); H.many('pagekeys', [[542.2, 165], [558.8, 165]], keyBody(12, 9)); [['▲', 517, 157.5], ['▼', 517, 172.5], ['◀', 542.2, 165], ['▶', 558.8, 165]].forEach(([s, x, y]) => H.put(k.text(s, { h: 3.4 * U, color: '#c9ced2' }), x, y, 2.8));
    H.many('mic', [[323, 188]], [{ ...S({ geometry: b.join([-3.4, 0, 3.4].map(x => b.box(1, 4.4, .3, pl('#000')).geometry.translate(x * U, 0, 0))), material: pl('#050505') }), flat: 1 }, ...hit(9, 5.6)], { press: 0 });
    [['LAYER', 503.2, 165, 2.15], ['PAGE SELECT', 550.5, 155.9, 2.15], ['NO', 542.2, 173.6, 1.9], ['YES', 558.8, 173.6, 1.9], ['MIC', 333.4, 188, 2]].forEach(([s, x, y, z]) => { const m = new T.Mesh(new T.PlaneGeometry(26 * U, 4 * U), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: b.tex(520, 80, (g, W, Hh) => { g.fillStyle = '#e6e6e4'; g.font = `600 ${z * 1.9 * 20}px ${b.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, Hh / 2 + 2); }) })); m.userData.ink = 1; H.put(m, x, y, .15); });
  } else {
    const A = Math.atan(.282), cs = Math.cos(A), ym = 76, d = c.D0 - ym, G = new T.Group(); G.position.set((357.75 - c.cx) * U, c.top(d) * U, zOf(d)); G.rotation.x = A - Math.PI / 2; scene.add(G);
    body(G, 204.5, 110 / cs, 12, [[3.4, 0, 4.4], [1.8, 0, 4.1], [.6, 0, 3], [0, 0, 1.6], [0, 0, -1]]); H = face(G, 255.5, 460, 21, 131, cs, 4.45);
    sc = [291, 398.4, 36.4, 98, cs]; keys = [[['home', 'meters', 'routing', 'library', 'effects'], 272.5, [43.2, 55.5, 67.9, 80.2, 92.5], 16.4, 7.4], [['setup', 'monitor', 'scenes', 'mute', 'utility'], 443.5, [43.2, 55.5, 67.9, 80.2, 92.5], 16.4, 7.4]]; enc = [280.5, 306, 331.5, 357.5, 383, 408.5]; mt = { x: [410.5, 417.7, 426], n: 421.8, y0: 39.2, dy: 3.05, lab: [94.1, 96.5], gl: [286.5, 430.5, 34.5, 100], bz: [283.5, 432.5, 32.8, 102], steps: ['CLIP', '-2', '-4', '6', '8', -10, -12, -15, -18, -21, -24, -27, -30, -33, -36, -39, -42, -45], on: [3, 5, 3], amber: 9 };
    H.many('encoder', enc.map(x => [x, 116.9]), b.cap(7.3, 5.8, 12.5, null, '#2c2b2b')); const w2 = (u, v) => [(u - 68) / 5.27 + 241, (v - 490) / 5.508 + 92]; [[346, 595, 393, 558], [476, 613, 508, 556], [614, 620, 614, 556], [753, 613, 721, 556], [883, 599, 835, 558]].forEach(([a, e, f, g]) => { const [x, y] = w2(a, e), [X, Y] = w2(f, g), m = b.box(.8, Math.hypot(X - x, Y - y), .3, pl('#0c0c0c')); m.rotation.z = Math.atan2(X - x, y - Y) * -1; H.put(m, (x + X) / 2, (y + Y) / 2, -.05); });
    H.put(b.rbox(30, 20.4, .6, 4.6, pl('#0f0e0e'), .2), 437, 113.8, 0); H.put(b.box(9.4, 2.8, 1.8, pl('#6c6a6a')), 437, 114.4, .6); const pad = pl('#353333'), wh = new T.MeshBasicMaterial({ color: b.lin('#e2e2f0'), toneMapped: false }), tri = (x, y, a) => { const m = b.shapeMesh([[0, 1.5], [1.4, -1.1], [-1.4, -1.1]], .08, wh).geometry; m.rotateZ(a); m.translate(x * U, y * U, 2.62 * U); return { geo: m, mat: wh, ink: 1 }; }, k4 = pts => S(b.shapeMesh(pts, 2, pad), .6);
    H.many('pagekeys', [[437, 113.8]], [k4([[-13.9, 5], [-10.4, 9.3], [-7.6, 9.3], [-5.2, 1.6], [-5.2, -1.6], [-7.6, -9.3], [-10.4, -9.3], [-13.9, -5]]), k4([[13.9, 5], [13.9, -5], [10.4, -9.3], [7.6, -9.3], [5.2, -1.6], [5.2, 1.6], [7.6, 9.3], [10.4, 9.3]]), tri(-9.8, 0, Math.PI / 2), tri(9.8, 0, -Math.PI / 2)]); H.many('layerkeys', [[437, 113.8]], [k4([[-7, 9.3], [7, 9.3], [4.7, 1.9], [-4.7, 1.9]]), tri(0, 5.3, 0)]); H.many('layerkeys', [[437, 113.8]], [k4([[-4.7, -1.9], [4.7, -1.9], [7, -9.3], [-7, -9.3]]), tri(0, -5.4, Math.PI)]);
  }
  { // bezel, glass, picture, meters, keys
    const mid = ([a, e, f, g]) => [(a + e) / 2, (f + g) / 2], cs = sc[4]; H.put(b.frame(mt.bz[1] - mt.bz[0], (mt.bz[3] - mt.bz[2]) / cs, 1, 3.4, 5, pl('#1f1e1e')), ...mid(mt.bz), 0); H.put(b.rbox(mt.gl[1] - mt.gl[0], (mt.gl[3] - mt.gl[2]) / cs, .4, 2, pl('#050505'), .05), ...mid(mt.gl), 0);
    const w = sc[1] - sc[0], h = (sc[3] - sc[2]) / cs; H.many('screen', [mid(sc)], [S(b.rbox(w + 1, h + 1, .5, .6, pl('#0a0a0a'), .1))], { press: 0, zoom: 6.5 }); const s = k.screen(w * U, h * U, 1200, (g, W, Hh, q) => { g.setTransform(W / 1000, 0, 0, Hh / 600, 0, 0); lcdScreen(g, q, model); g.setTransform(1, 0, 0, 1, 0, 0); }); s.userData.part = 'screen'; H.put(s, ...mid(sc), .75);
    const x0 = mt.x[0] - (compact ? 6 : 4), x1 = mt.x[2] + (compact ? 6 : 3.4), y0 = mt.y0 - 3, y1 = mt.lab[1] + 2.2, pw = x1 - x0, ph = (y1 - y0) / cs, z = compact ? 1.85 : 1.6; H.many('mainmeter', [[(x0 + x1) / 2, (y0 + y1) / 2]], [S(b.box(pw, ph, .15, pl('#070707'))), { ink: 1, geo: new T.PlaneGeometry(pw * U, ph * U).translate(0, 0, .2 * U), mat: new T.MeshBasicMaterial({ map: b.tex(pw * 26, ph * 26, (g, W, Hh) => { const X = x => (x - x0) * 26, Y = y => (y - y0) / cs * 26; g.fillStyle = '#070707'; g.fillRect(0, 0, W, Hh); g.textBaseline = 'middle'; mt.steps.forEach((v, i) => { const y = Y(mt.y0 + i * mt.dy); mt.x.forEach((x, n) => { g.fillStyle = i >= mt.on[n] ? i <= mt.amber ? '#ff8a2a' : '#2ee07a' : '#1d1d1d'; g.fillRect(X(x) - (compact ? 48 : 36), y - 13, compact ? 96 : 72, 26); }); g.fillStyle = '#fff'; g.font = `600 ${z * 34}px ${b.FONT}`; g.textAlign = 'center'; g.fillText(v, X(mt.n), y); }); [['M/C', mt.x[0], 0], ['SOLO', mt.x[0], 1], ['L', mt.x[1], 0], ['R', mt.x[2], 0]].forEach(([a, x, i]) => g.fillText(a, X(x), Y(mt.lab[i]))); }) }) }], { press: 0, zoom: 5.5, z: .45 });
    for (const [ids, x, ys, kw, kh] of keys) ids.forEach((id, i) => { H.many('k-' + id, [[x, ys[i]]], keyBody(kw, kh)); const word = id == 'mute' ? 'MUTE GRP' : id.toUpperCase(); const m = k.screen((kw - 2) * U, (kh - 2.2) * U, 200, (g, W, Hh, s) => { const on = SCREENS[s.s || 0]?.key == word; g.fillStyle = '#2b2a2a'; g.fillRect(0, 0, W, Hh); g.fillStyle = on ? '#3dff86' : '#c4c4c2'; g.font = `600 ${compact ? 42 : 46}px ${b.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, W / 2, Hh / 2 + 2, W - 4); }); m.userData.part = 'k-' + id; H.put(m, x, ys[i], 2.75); });
  }

  /* ================= rear panel, seen from behind: x from the left, y from the top edge of the drawing ================= */
  const RH = compact ? 197.5 : 166.5, r = b.panel(null, 'right', c.W, RH, 1, 0, RH / 2, 0), GR = '#d4d5d3', INK = '#222'; r.f.position.z = zOf(c.rearD) - (compact ? .02 : .52) * U;
  const grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y])), rs = (id, xy, l, o) => r.many(id, xy, l, { ...SK, n: [0, 0, 1], ...o });
  const box = (L, a, e, f, g, head, z = 2.1, foot) => { L.line(a, e, f, g, 1.4, .45); if (head) { const y = foot ? g - 2.1 : e + 2.1; L.area(a, y - 2.1, f, y + 2.1, GR, 1.1); L.t(head, (a + f) / 2, y, z, INK); } };
  const small9 = (L, n, x, y, up) => { L.line(x - 2.2, y - 2.1, x + 2.2, y + 2.1, .7, .4); L.t(n, x, y, 1.9); void up; };
  const slotCard = (x0, x1, y0, y1, d) => { const w = x1 - x0, h = y1 - y0, X = (x0 + x1) / 2, Y = (y0 + y1) / 2; rs('slot', [[X, Y]], [S(b.rbox(w, h, 1, 2.6, pl('#1f1e1e'), .2))], { zoom: 8 }); const p = b.panel(null, 'right', c.W, RH, 1, 0, RH / 2, 0); p.f.position.z = r.f.position.z - 1.02 * U; const i = x0 + d[0], j = x0 + d[1];
    p.print(i, y0 + d[2], j, y1 - d[3], '#1f1e1e', (g, L) => { L.line(i + .4, y0 + d[2] + .4, j - .4, y1 - d[3] - .4, 1.4, .45); L.area(i + .4, y0 + d[2] + .4, j - .4, y0 + d[2] + 5.4, GR, 1.1); L.t('32-CHANNEL USB AUDIO INTERFACE', (i + j) / 2, y0 + d[2] + 2.9, 2.4, INK); L.t('USB 2.0', x0 + d[4], y0 + d[2] + 7.8, 2); L.t('X-USB', x0 + d[5], y0 + d[2] + 15, 5); }).userData.part = 'slot';
    p.one('slot', x0 + d[4], y0 + d[6], b.usbB(), SK); p.many('slot', [[x0 + d[7], y0 + d[8]], [x0 + d[9], y0 + d[8]]], [S(b.cyl(2.7, 2.2, metal('#e4e4e0', .4), 2.2))], SK); p.led('slot', [[x0 + d[10], y0 + d[11]]], '#ff3b30', 1, 1.2); p.screws([[x0 + 5, y0 + d[12]], [x1 - 5, y0 + d[12]]], 2.8); p.screws([[x0 + d[13], y0 + d[14]], [x0 + d[15], y0 + d[14]], [x0 + d[16], y0 + d[14]]], 2.3); };
  const trs = () => b.trs({ r: 6.6, r2: 6.2 }), rca = () => [['#b01818', 0], ['#e6e6e2', 1]];
  if (compact) {
    const ox = range(8, 153, 25.9), ix = range(8, 380.5, 25.9), ax = [230.5, 256.5, 282.5, 308.5, 334.5];
    r.print(42.6, 64.5, 587.4, 192.4, '#5b5452', (g, L) => {
      g.fillStyle = '#474443'; g.fillRect(0, 0, 1e4, 1e4); L.line(70, 71, 152.5, 117, 1.8, .5); L.area(70, 71, 152.5, 76.2, GR, 1.4); L.t('LAMP', 84.5, 73.6, 2.4, INK); L.t('TALKBACK', 113, 73.6, 2.4, INK); L.t('MON OUT', 141, 73.6, 2.4, INK); L.t('MIC', 113.5, 113, 2.1); L.t('L', 130.5, 84.7, 2.4); L.t('R', 130.5, 103.7, 2.4); L.t('BAL / UNBAL', 141.3, 94.2, 1.5);
      L.line(157, 71, 361.5, 117, 1.8, .5); L.wire([[157, 94], [350, 94]], .5); L.area(349.5, 94, 361.5, 117, GR, 1.4); L.t('AUX\nIN', 355.4, 80.7, 2.6); L.t('AUX\nOUT', 355.4, 103.6, 2.6, INK); [[177, 6], [192, 6], [206, 5], [240.3, 5], [266.3, 4], [292.3, 3], [318.3, 2], [344.3, 1]].forEach(([x, n]) => { L.line(x - 2.3, 71.4, x + 2.3, 76.2, .7, .4); L.t(n, x, 73.9, 2.2); L.area(x - 2.5, 112, x + 2.5, 116.8, GR, .7); L.t(n, x, 114.5, 2.2, INK); }); for (const y of [87, 101]) { L.t('R', 183, y, 2.4); L.t('L', 215, y, 2.4); L.wire([[196, y], [202, y]], .4); }
      L.line(140, 119.6, 347.5, 154, 1.8, .5); ox.forEach((x, i) => { L.area(x - 11, 149, x + 11, 153.8, GR, 1.4); L.t('OUT ' + (8 - i), x, 151.5, 2.5, INK); }); L.t('(MAIN RIGHT)', ox[0], 146.6, 1.5); L.t('(MAIN LEFT)', ox[1], 146.6, 1.5);
      L.line(365.5, 71, 576, 154, 1.8, .5); ix.forEach((x, i) => { L.line(x - 11, 71.4, x + 11, 76.4, 1.2, .4); L.t('IN ' + (8 - i), x, 74, 2.5); L.line(x - 11, 149, x + 11, 154, 1.2, .4); L.t('IN ' + (16 - i), x, 151.6, 2.5); });
      L.t('X32 COMPACT', 64, 121.2, 2.7); L.t('POWER', 58.5, 151.5, 2.7); L.t('EXPANSION SLOT', 216, 157.2, 2.7); L.line(303, 158.4, 349.3, 191.6, 1.4, .45); L.area(303, 187, 349.3, 191.6, GR, 1.1); L.t('REMOTE CONTROL', 326, 189.4, 2.5, INK); L.t('USB', 313.5, 161.6, 2.2); L.usb(313.5, 168, 3); L.t('ETHERNET', 336.5, 161.6, 2.2);
      L.line(354.3, 158.4, 406.5, 191.6, 1.4, .45); L.area(354.3, 187, 406.5, 191.6, GR, 1.1); L.t('MIDI', 380.5, 189.4, 2.5, INK); L.t('IN', 368, 161.6, 2.2); L.t('OUT', 393.5, 161.6, 2.2); L.line(409, 158.4, 440.8, 191.6, 1.4, .45); L.area(409, 187, 440.8, 191.6, GR, 1.1); L.t('AES/EBU OUT', 425, 189.4, 2.4, INK); L.line(443, 158.4, 463.7, 191.6, 1.4, .45); L.area(443, 187, 463.7, 191.6, GR, 1.1); L.t('ULTRANET', 453.4, 189.4, 2.3, INK); L.t('PERSONAL\nMONITORING', 453.4, 161.6, 1.9); L.line(466, 158.4, 518.5, 191.6, 1.4, .45); L.area(466, 187, 518.5, 191.6, GR, 1.1); L.t('B — AES50 — A', 492.3, 189.4, 2.5, INK); L.t('BEHRINGER', 552.5, 172, 3.2);
    });
    /* lamp socket: five holes, as in the product photo */
    rs('lamp', [[84.5, 94]], [...b.xlrF().filter((_, i) => i != 4), { ...S({ geometry: b.join([[-4.4, 1.4], [4.4, 1.4], [-2.8, -3.2], [2.8, -3.2], [0, -.4]].map(([x, y]) => b.cyl(.95, .1, pl('#000')).geometry.translate(x * U, y * U, 0))), material: pl('#000') }, 3.05), flat: 1 }]);
    rs('talkin', [[113.5, 94]], b.xlrF({ latch: 0 })); rs('monout', [[141.5, 84.5], [141.5, 103.5]], trs()); rs('aux', grid([334.5, 308.5, 282.5, 256.5, 230.5, 167.5], [84.5, 103.5]), trs()); rs('aux', [[192, 87], [192, 101]], b.rca('#b01818')); rs('aux', [[206, 87], [206, 101]], b.rca('#e6e6e2'));
    rs('xlrout', grid(ox, [133]), b.xlrM()); rs('xlrin', grid(ix.slice().reverse(), [94, 133]), b.xlrF()); r.led('xlrin', grid(ix.map(x => x - 11), [104, 143]), '#6a1a1a', 0, 1); r.screws([[74, 84.5], [94.8, 104], [103.7, 83], [124, 104], ...ox.flatMap(x => [[x - 9.6, 123.8], [x + 9.8, 142.5]]), ...ix.flatMap(x => [[x - 9.6, 84.5], [x + 9.8, 104], [x - 9.6, 123.5], [x + 9.8, 143]]), [199, 94], [415.4, 162], [434.6, 181.5], [470, 162], [489, 181.6], [496, 162], [515.3, 181.6]], 2.2);
    rs('power', [[84.5, 160]], [S(b.shapeMesh([[-14.6, 17], [-6, 27.5], [6, 27.5], [14.6, 17], [14.6, -17], [6, -27.5], [-6, -27.5], [-14.6, -17]], 2, pl('#141414')))], { zoom: 6 }); r.many('power', [[84.5, 151.3]], b.rocker(21.5, 17).map(l => (l.geo.translate(0, 0, 2 * U), l)), { ...SK, press: 1, zoom: 6 }); rs('power', [[84.5, 170]], b.iec().map(l => (l.geo.translate(0, 0, 2 * U), l)), { zoom: 6 }); r.many(null, [[84.5, 134.5], [84.5, 185.4]], [S(b.cyl(2.6, 2.8, metal('#3a3a3a', .5), 2))]);
    slotCard(134, 298, 160, 190, [10.4, 153.4, 1.2, 1.2, 107.7, 63, 18.6, 21.8, 15, 141.8, 90.4, 21.6, 15, 17, 21.2, 81.5, 146]);
    rs('remoteports', [[313.5, 179]], b.usbB()); rs('remoteports', [[336.5, 177.5]], b.rj45()); rs('midi', [[368, 174], [393.5, 174]], b.din5()); rs('aes', [[425, 172]], b.xlrM()); rs('ultranet', [[453.5, 177.5]], b.rj45()); rs('aes50', [[479.3, 172], [505.3, 172]], b.ether());
  } else {
    const ox = range(8, 47, 26.3), ix = range(8, 261.7, 26.3), W2 = (u, v) => [(u - 1062) / 4.077 + 261.7, (v - 302) / 4.15 + 73.5];
    r.print(32.6, 46, 460.5, 165.6, '#474443', (g, L) => {
      L.line(32.7, 51.6, 84.7, 91.4, 1.6, .5); L.area(32.7, 51.6, 84.7, 56.8, GR, 1.3); L.t('TALKBACK', 47, 54.3, 2.6, INK); L.t('MONITOR', 73.3, 54.3, 2.6, INK); L.t('MIC', 47, 88.6, 2.5); L.t('L', 64, 64, 2.4); L.t('R', 64, 83, 2.4); L.t('BAL / UNBAL', 73.3, 73.8, 1.5);
      L.line(87, 51.6, 245, 91.4, 1.6, .5); L.wire([[92.9, 73.8], [245, 73.8]], .5); L.wire([[92.9, 51.6], [92.9, 73.8]], .5); L.area(87, 73.8, 92.9, 91.4, GR, 1.3); L.rot('AUX IN', 90, 62.8, 2.5, '#e6e6e4', -Math.PI / 2); L.rot('AUX OUT', 90, 82.6, 2.4, INK, -Math.PI / 2); [[453, 6], [490, 6], [547, 5], [662, 5], [741, 4], [819, 3], [898, 2], [977, 1]].forEach(([u, n]) => { const x = W2(u, 0)[0]; L.line(x - 2.5, 51.9, x + 2.5, 57, .7, .4); L.t(n, x, 54.6, 2.3); L.area(x - 2.6, 86.4, x + 2.6, 91.2, GR, .7); L.t(n, x, 89, 2.3, INK); }); for (const y of [66.5, 80.5]) { L.t('R', 113.2, y, 2.4); L.t('L', 143.4, y, 2.4); L.wire([[125.5, y], [131.5, y]], .4); }
      L.line(32.7, 93.8, 245, 126, 1.6, .5); ox.forEach((x, i) => { L.area(x - 11.2, 121, x + 11.2, 125.8, GR, 1.3); L.t('OUT ' + (8 - i), x, 123.5, 2.6, INK); }); L.t('(MAIN RIGHT)', ox[0], 118.7, 1.6); L.t('(MAIN LEFT)', ox[1], 118.7, 1.6);
      L.line(247.5, 51.6, 460, 126.2, 1.6, .5); ix.forEach((x, i) => { L.line(x - 11.2, 52, x + 11.2, 57, 1.2, .4); L.t('IN ' + (8 - i), x, 54.6, 2.6); L.line(x - 11.2, 121, x + 11.2, 126, 1.2, .4); L.t('IN ' + (16 - i), x, 123.6, 2.6); });
      L.rot('POWER', 30, 145.6, 2.6, '#e6e6e4', -Math.PI / 2); L.t('EXPANSION SLOT', 153, 129.4, 2.5);
      for (const [a, e, n] of [[240, 259.3, 'REMOTE'], [261, 309.5, 'MIDI'], [311.2, 332, 'ULTRANET'], [333.4, 391.6, 'B — AES50 — A']]) { L.line(a, 128.4, e, 164.4, 1.4, .45); L.area(a, 159.4, e, 164.4, GR, 1.1); L.t(n, (a + e) / 2, 161, 2.4, INK); } L.t('ETHERNET', 249.6, 133, 2.3); L.t('IN', 271, 133, 2.3); L.t('OUT', 299, 133, 2.3); L.t('PERSONAL\nMONITORING', 321.6, 133, 2);
    });
    rs('talkin', [[47, 73.5]], b.xlrF({ latch: 0 })); rs('monout', [[73.3, 64], [73.3, 83]], trs()); rs('aux', grid([231, 211.8, 192.5, 173.3, 154, 102.7], [64, 83]), trs()); rs('aux', [[121.5, 66.5], [121.5, 80.5]], b.rca('#b01818')); rs('aux', [[135.5, 66.5], [135.5, 80.5]], b.rca('#e6e6e2'));
    rs('xlrout', grid(ox, [106]), b.xlrM()); rs('xlrin', grid(ix.slice().reverse(), [73.5, 106]), b.xlrF()); r.led('xlrin', grid(ix.map(x => x - 11), [83.8, 116.4]), '#6a1a1a', 0, 1); r.screws([[37.4, 62], [56.6, 86], [128.5, 73.6], ...ox.flatMap(x => [[x - 9.8, 96.6], [x + 9.8, 116.2]]), ...ix.flatMap(x => [[x - 9.8, 63.6], [x + 9.9, 83.8], [x - 9.8, 96.6], [x + 9.9, 116.4]]), [340, 134], [359.5, 153.6], [366, 134], [385.7, 153.6]], 2.2);
    rs('power', [[51, 145.5]], [S(b.rbox(30, 33, 2, 3, pl('#141414'), .4))], { zoom: 6 }); r.many('power', [[51, 136.6]], b.rocker(11, 21, { rot: 1 }).map(l => (l.geo.translate(0, 0, 2 * U), l)), { ...SK, press: 1, zoom: 6 }); rs('power', [[51, 151.4]], b.iec().map(l => (l.geo.translate(0, 0, 2 * U), l)), { zoom: 6 });
    slotCard(69.5, 236, 131.6, 162, [11, 154, 1.2, 1.2, 109, 62, 19, 22.6, 14.7, 144, 91.6, 21.6, 14.7, 17.6, 21, 82.8, 148.4]);
    rs('remoteports', [[249.7, 149.5]], b.rj45()); rs('midi', [[271, 146.5], [299, 146.5]], b.din5()); rs('ultranet', [[321.5, 149.5]], b.rj45()); rs('aes50', [[349.3, 144], [375.5, 144]], b.ether());
    /* headphone socket in the front edge, set back in a round recess */
    const f = b.panel(null, 'left', c.W, 80, 1, 0, 40, c.D0 / 2); f.many('phones', [[445, 80 - 31.2]], [S(b.ring(11.4, 9.4, 1.6, pl('#1c1b1b')), -1.2), S(b.cyl(9.4, .4, pl('#080808')), -.2), S(b.ring(6.4, 3.4, 3.4, metal('#c9cfd0'))), S(b.cyl(3.4, .8, pl('#000')))], { press: 0, zoom: 5, n: [0, 0, 1] });
  }
}

const V = o => ({ all: { n: 'Overview', az: -14, el: 46, d: o.ad || 19, t: [0, .9, 0] }, top: { n: 'From above', az: 0, el: 76, d: 20.5, t: [0, 1.2, 0] }, strip: { n: 'Channel strip', az: 0, el: 62, d: 9, t: o.strip }, input: { n: 'Inputs', az: 0, el: 62, d: 10.5, t: o.input }, screen: { n: 'Display', az: 0, el: 60, d: 8.6, t: o.screen }, bus: { n: 'Groups and main', az: 0, el: 62, d: 10.5, t: o.bus }, ...(o.assign ? { assign: { n: 'Scenes and assign', az: 0, el: 62, d: 9, t: o.assign } } : {}), rear: { n: 'Rear', az: 180, el: 5, d: o.rd, t: [0, 1.25, 0] }, side: { n: 'Side', az: 78, el: 12, d: 15, t: [0, 1.1, 0] } });
Guide({
  title: 'Behringer X32 Compact', maker: 'Behringer', example: 'phantom power', manual: MAN.compact, sources: SRC.compact, dist: 22, center: [0, 1.1, 0], floor: -15 * U,
  views: V({ strip: [-2.4, 2.3, -2.1], input: [-2.4, 1.6, 1.3], screen: [2.3, 2.9, -2.2], bus: [1.7, 1.6, 1.3], assign: [4.1, 1.7, 1.2], rd: 16.5, ad: 21 }),
  intro: 'The X32 mixer in a compact size, with 16 microphone inputs and 17 motor faders. Every part is explained from the manual.',
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any knob, button, fader or socket to read what it does. New to mixers? Start with Select, then Gain, then the channel fader.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  modelNote: 'Shape and sizes come from the dimension drawings on page 72 of the manual. Labels and colors follow Behringer’s photos.',
  models: [
    { id: 'compact', n: 'X32 Compact', over: {} },
    { id: 'producer', n: 'X32 Producer', over: { title: 'Behringer X32 Producer', manual: MAN.producer, sources: SRC.producer, views: V({ strip: [-1.9, 2.1, -2.2], input: [-1.9, 1.3, 1.6], screen: [2, 2.3, -2.6], bus: [1.7, 1.3, 1.6], rd: 14 }),
      intro: 'The X32 mixer in a small size for a rack or desk, with 16 microphone inputs and 17 motor faders. Every part is explained from the manual.', menus: { ...MENUS, frame: 'producer.html' } } },
  ],
});
}
