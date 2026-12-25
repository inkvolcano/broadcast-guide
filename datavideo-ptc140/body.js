/* Body of the Datavideo remote cameras: a base, a turning part and a head. Shared by the PTC guides; the measures of one camera are in o.
   Millimetres. x = right seen from the front, y = up from the table, lens towards +z, z = 0 is the axis the camera turns on.
   The turning part is a body of revolution with radius R(y), cut away at the front and back: xc(y) is the half width of that cut, zi(y) the depth of its inner edge. */
const PTC140BODY = {
  R: [[41.4, 60], [42, 60.4], [44, 61.1], [46, 62.4], [50, 63.7], [55, 65.4], [60, 66.8], [65, 68.1], [70, 69], [75, 69.6], [80, 69.9], [90, 70.1], [95, 70.1], [100, 69.9], [105, 69.7], [110, 69.4], [115, 69], [120, 68.5], [125, 67.6], [130, 66.6], [135, 65.3], [140, 63.8], [145, 62.2], [150, 60.4], [155, 58.4], [160, 56.1], [165, 53.5], [170, 50.4], [173, 48.4], [175, 46.8], [177, 45], [178, 44], [179, 42.31]],
  xc: [[42.7, 0], [42.9, 3], [43.3, 6.3], [44, 9.4], [45, 14.6], [46, 18.4], [48, 23.3], [50, 26.6], [55, 33.5], [60, 38.3], [65, 41.5], [70, 43.4], [75, 44.4], [80, 45], [90, 45.2], [100, 45.1], [110, 44.4], [120, 43.7], [130, 43.1], [150, 42.6], [179, 42.3]],
  zi: [[95, 54.2], [105, 54], [115, 53.4], [125, 52], [130, 51], [135, 50.2], [140, 49.2], [145, 47.4], [150, 45.2], [155, 42.5], [160, 39.2], [165, 34.9], [170, 29.2], [173, 23.4], [175, 17.6], [176.4, 10.5], [177.3, 0]],
  xi: 31.5, bowl: 97, rows: [43.1, 43.6, 85, 144, 148, 152, 158, 162, 167, 171.5, 176, 177.5, 178.4, 178.7, 178.9, 178.97],
  a: [[31.5, 97], [31.4, 80], [30.9, 70], [29.4, 65], [25.5, 59.8], [21.8, 57.2], [17.6, 55], [10, 52.4], [5, 52], [0, 52]], b: [[31.5, 97], [31, 84], [30.2, 80], [28, 75], [24.2, 70], [16.8, 65.2], [10.5, 62.5], [5, 62.5], [0, 62.5]],
  groove: [[42, 35.3], [46, 36.6], [50, 37.8], [55, 38.9], [60, 40], [65, 40.7], [70, 41.3], [75, 41.4], [80, 41.3], [90, 41], [95, 40.7], [100, 39.9], [105, 39], [110, 37.8], [115, 36.3], [120, 34.4], [125, 32.3], [130, 29.8], [135, 26.3], [140, 21.7], [143, 18.4], [145, 15.6], [147, 11.4], [148.2, 7], [148.7, 0]],
  neck: 57.8, top: 39.4, wall: 32.6, bot: 1.5, rb: 78, rw: 75, rt: 60, back: [89, 87.1],
  head: { y: 127.7, r: 58.2, crown: 57, w: 30.1, front: 51.7, ly: -1.4, hole: 24 }, slotY: 123, sideY: 94.7,
  slots: [[-3, 23.4], [-2, 40.5], [-1, 48.4], [0, 50.4], [1, 48.4], [2, 40.5], [3, 23.4]], pitch: 4.45
};
function PTCBody(k, o = PTC140BODY) {
  const T = k.T, s = .05, P = HDParts(k, s), X = PTZShape(k, P, s), { put, cy, rb, bx, rg } = P, { two, grid, lathe, round, lerp } = X, root = new T.Group, all = new T.Group; k.scene.add(root); root.add(all); all.position.y = -(o.mid || 93) * s;
  const M = { SHELL: two(P.dark('#20232b', .5)), BASE: two(P.dark('#22252c', .55)), CORE: two(P.dark('#1c1e23', .7)), HEAD: two(P.dark('#1b1e26', .42)), GLOSS: two(P.dark('#0a0b0d', .16)), BLK: two(P.dark('#0b0c0d', .6)), HOLE: two(P.HOLE.clone()), PANEL: P.dark('#191b1f', .6) };
  const xAt = (z, y) => { const r = lerp(o.R, y); return Math.sqrt(Math.max(0, r * r - z * z)); }, Zc = y => { const r = lerp(o.R, y), x = lerp(o.xc, y); return Math.sqrt(Math.max(0, r * r - x * x)); };

  /* base: a round front that runs over into a box, with a sloping rim */
  const plan = (r, zb, n = 60) => { const q = []; q.push([-r, -zb]); for (let i = 0; i <= n; i++) { const a = Math.PI - i / n * Math.PI; q.push([Math.cos(a) * r, Math.sin(a) * r]); } q.push([r, -zb]); return q; }, base = new T.Group; all.add(base);
  { const p = [[o.rb, o.back[0], o.bot], [o.rw, o.back[1], o.wall]], a = p.map(q => plan(q[0], q[1])), n = a[0].length - 1; grid(1, n, (v, u, j, i) => [a[j][i][0], p[j][2], a[j][i][1]], M.BASE, base, [0, 0, 1]);
    const rim = 6, rr = []; for (let j = 0; j <= rim; j++) { const t = j / rim; rr.push([o.rw + (o.rt - o.rw) * t, o.wall + (o.top - o.wall) * (t + .16 * t * (1 - t))]); } const pl = rr.map(q => plan(q[0], o.back[1] - .3)); grid(rim, n, (v, u, j, i) => [pl[j][i][0], rr[j][1], pl[j][i][1]], M.BASE, base, [0, 1, 0]);
    const t = plan(o.rt, o.back[1] - .3), g = k.face(base, 'top', 0, (o.top - .15) * s, 0); g.add(P.pl(t.map(([x, z]) => [x, -z]), .15, M.BASE)); lathe([[o.neck, o.top - .2], [o.neck, o.R[0][0] + .2]], M.BLK, all); }
  k.part('base', base, { zoom: 12 });

  /* turning part */
  const yoke = new T.Group; all.add(yoke); const shell = new T.Group, bowl = new T.Group, ys = [...new Set([...o.R, ...o.xc].map(q => q[0]).concat([o.bowl], o.rows))].sort((a, b) => a - b), n = ys.length - 1, TOP = ys[n], X1 = y => y < o.xc[0][0] ? 0 : lerp(o.xc, y); yoke.add(shell, bowl);
  for (const d of [-1, 1]) grid(n, 72, (v, u, j) => { const y = ys[j], r = lerp(o.R, y), e = Math.asin(Math.min(1, X1(y) / r)), a = e + (Math.PI - 2 * e) * u; return [d * Math.sin(a) * r, y, Math.cos(a) * r]; }, M.SHELL, shell, [d, 0, 0]);
  { const bk = grid(1, 60, (v, u) => { const a = u * Math.PI * 2, y = ys[0], r = v ? lerp(o.R, y) : o.neck - .2; return [Math.sin(a) * r, y + .02, Math.cos(a) * r]; }, M.BLK, shell); bk.castShadow = false; }
  const yi0 = o.zi[0][0], yiT = o.zi[o.zi.length - 1][0], up = ys.filter(y => y >= o.bowl), Yi = y => o.bowl + (y - o.bowl) * (yiT - o.bowl) / (TOP - o.bowl);
  for (const d of [-1, 1]) for (const f of [-1, 1]) {
    /* strip beside the head */
    grid(up.length - 1, 4, (v, u, j) => { const y = up[j], q = Yi(y), x0 = X1(y), z0 = Zc(y), z1 = lerp(o.zi, q); return [d * (x0 + (o.xi - x0) * u), y + (q - y) * u, f * (z0 + (z1 - z0) * u)]; }, M.SHELL, bowl, [0, 0, f]);
    /* walls of the slot for the head */
    grid(up.length - 1, 1, (v, u, j) => { const q = Yi(up[j]); return [d * o.xi, q, f * u * lerp(o.zi, q)]; }, M.CORE, bowl, [-d, 0, 0]);
    /* bowl below the head: from the edge over two steps inwards. Every column is a line from the point (0, bowl) */
    const N = 40, ray = (L, a) => { const cx = Math.cos(a), sy = Math.sin(a); for (let i = 1; i < L.length; i++) { const [x0, y0] = L[i - 1], [x1, y1] = L[i], A0 = Math.atan2(o.bowl - y0, x0), A1 = Math.atan2(o.bowl - y1, x1); if (a <= A1 + 1e-9) { const ex = x1 - x0, ey = y1 - y0, den = cx * ey + sy * ex, t = ((x0) * ey - (y0 - o.bowl) * ex) / den; return [cx * t, o.bowl - sy * t]; } } const e = L[L.length - 1]; return [e[0], e[1]]; };
    const cr = []; for (let y = o.bowl; y > o.xc[0][0] + .01; y -= y > 50 ? 1 : .2) cr.push([X1(y), y]); cr.push([0, o.xc[0][0]]);
    const col = i => { const a = i / N * Math.PI / 2, c = ray(cr, a), A = ray(o.a, a), B = ray(o.b, a), q = Math.sin(a), zc = Zc(Math.max(c[1], o.xc[0][0])), zA = zc + (lerp(o.zi, o.bowl) - Zc(o.bowl)) * (1 - q) - 3.8 * q, zB = zA - 1.5 - 9 * q; return [[...c, zc], [...A, zA], [...B, zB], [B[0], Math.max(B[1], o.head.y - .8 - o.head.r + o.head.crown - Math.sqrt(o.head.crown ** 2 - B[0] ** 2)), 0]]; }, cs = []; for (let i = 0; i <= N; i++) cs.push(col(i));
    const seg = (a, b, m, w = 6, bul = 0) => grid(w, N, (v, u, j, i) => { const p = cs[i][a], q = cs[i][b], e = bul * Math.sin(v * Math.PI) * Math.sin(i / N * Math.PI / 2); return [d * (p[0] + (q[0] - p[0]) * v), p[1] + (q[1] - p[1]) * v - e, f * (p[2] + (q[2] - p[2]) * v)]; }, m, bowl, [0, .2, f]);
    seg(0, 1, M.SHELL, 6, .9); seg(1, 2, M.SHELL, 6, 1.4); seg(2, 3, M.CORE, 4);
  }
  /* line of the side panel, and the slots in it */
  for (const d of [-1, 1]) { const pts = [], g = o.groove; for (const [y, z] of g) pts.push([y, z]); for (let i = g.length - 2; i >= 0; i--) pts.push([g[i][0], -g[i][1]]); const c = new T.CatmullRomCurve3(pts.map(([y, z]) => new T.Vector3(d * (xAt(z, y) + .02) * s, y * s, z * s))), t = k.mesh(new T.TubeGeometry(c, 160, .42 * s, 8), M.BLK); t.castShadow = false; shell.add(t); }
  const slot = (g, h, at) => { const w = 1, n = 24, rows = []; for (let i = 0; i <= n; i++) rows.push(i < 7 ? -h / 2 + w * (1 - Math.cos(i / 6 * Math.PI / 2)) : i > n - 7 ? h / 2 - w * (1 - Math.cos((n - i) / 6 * Math.PI / 2)) : -h / 2 + w + (h - 2 * w) * (i - 6) / (n - 12)); const q = grid(n, 2, (v, u, j) => { const y = rows[j], e = Math.min(1, Math.sqrt(Math.max(0, 1 - ((Math.max(0, Math.abs(y) - h / 2 + w)) / w) ** 2))); return at((u * 2 - 1) * w * e, y); }, M.HOLE, g); q.castShadow = false; };
  const sv = new T.Group; for (const d of [-1, 1]) for (const [i, h] of o.slots) slot(sv, h, (a, b) => { const z = i * o.pitch + a, y = o.sideY + b; return [d * (xAt(z, y) + .15), y, z]; }); k.part('vents', sv, { zoom: 9, az: Math.PI / 2 }); yoke.add(sv);
  const arms = new T.Group; yoke.add(arms); arms.add(shell, bowl); k.part('arms', arms, { zoom: 12 });

  /* head: a drum around the tilt axis, slightly rounded across, with a flat front */
  const H = o.head, head = new T.Group; head.position.set(0, H.y * s, (H.z || 0) * s); yoke.add(head); const hr = x => H.r - (H.crown - Math.sqrt(H.crown ** 2 - x * x)), hb = new T.Group; head.add(hb);
  grid(40, 240, (v, u) => { const x = (v * 2 - 1) * H.w, a = u * Math.PI * 2, r = hr(x); return [x, Math.sin(a) * r, Math.min(H.front, -Math.cos(a) * r)]; }, M.HEAD, hb, [0, 0, 1], (x, y, z) => z > 0 && Math.hypot(x, y - (H.ly || 0)) < (H.hole || 0));
  for (const d of [-1, 1]) grid(1, 72, (v, u) => { const a = u * Math.PI * 2, r = v * hr(H.w); return [d * H.w, Math.sin(a) * r, Math.min(H.front, -Math.cos(a) * r)]; }, M.CORE, hb, [d, 0, 0]);
  k.part('head', hb, { zoom: 10 });
  if (o.slotY) { const g = new T.Group; for (const [i, h] of o.slots) slot(g, h, (a, b) => { const x = i * o.pitch + a, y = o.slotY - H.y + b, r = hr(x) + .15; return [x, y, -Math.sqrt(r * r - y * y)]; }); k.part('headvents', g, { zoom: 9, az: Math.PI, el: .1 }); head.add(g); }
  /* the arrows of the practice remote turn the model */
  k.screens.push(S => { const c = S.ptz; yoke.rotation.y = -(c ? c.pan : 0) * Math.PI / 180; head.rotation.x = -(c ? c.tilt : 0) * Math.PI / 180; });

  /* put something on the front of the base: a patch between two angles (degrees) and two heights */
  const wall = y => o.rb + (o.rw - o.rb) * (y - o.bot) / (o.wall - o.bot), patch = (g, a0, a1, y0, y1, m, off = .15, rad = 1.6) => { const h = y1 - y0, L = (a1 - a0) * Math.PI / 180 * o.rb; return grid(20, 40, (v, u) => { const yy = v * h, e = Math.max(0, rad - Math.min(yy, h - yy)), c = rad - Math.sqrt(Math.max(0, rad * rad - e * e)), l = c + (L - 2 * c) * u, a = (a0 + l / L * (a1 - a0)) * Math.PI / 180, r = wall(y0 + yy) + off; return [Math.sin(a) * r, y0 + yy, Math.cos(a) * r]; }, m, g, [Math.sin((a0 + a1) / 2 * Math.PI / 180), 0, Math.cos((a0 + a1) / 2 * Math.PI / 180)]); }, onWall = (g, m, deg, y, off = .25) => X.on(g, m, deg, y, wall(y) + off);

  /* rear wall with a sunken panel. x left to right seen from behind */
  const lean = Math.atan((o.back[0] - o.back[1]) / (o.wall - o.bot)), B = k.face(all, 'right', 0, 0, -(o.back[1] - 1.6) * s), INK = '#e6e9eb';
  { const c = [[-o.rb + .1, o.bot], [o.rb - .1, o.bot], [o.rw, o.wall], [o.rt, o.top], [-o.rt, o.top], [-o.rw, o.wall]], i = o.panel || [[-73, 2.7], [73, 2.7], [70.2, 29.3], [59, 34.9], [-59, 34.9], [-70.2, 29.3]].map(([x, y]) => [x * o.rb / 78, y + (o.top - 39.4)]); B.add(P.holed(P.shape(c), [i.slice().reverse()], 1.7, M.BASE, .1)); B.add(P.pl(i, .5, M.PANEL)); const u = put(base, bx(o.rb * 1.98, .1, 2, M.BASE), 0, o.bot + .1, -(o.back[1] + .6)); u.castShadow = false; }
  const part = (id, g, x, y, z = .5, q = {}) => { k.part(id, g, { zoom: 5, ...q }); return put(B, g, x, y, z); }, lb = (t, x, y, h = 2, q = {}) => put(B, P.text(t, h, { color: INK, w: 600, ...q }), x, y, .58), line = (x, y, w, h) => put(B, P.flat(bx(w, h, .04, P.ink(INK))), x, y, .56);
  const under = k.face(all, 'bottom', 0, o.bot * s, 0);
  { const q = plan(o.rb - .2, o.back[0] - .3); under.add(P.pl(q.map(([x, z]) => [x, z]), .2, M.BASE)); }
  return { T, s, P, X, M, o, root, all, base, yoke, shell, head, B, under, part, lb, line, patch, onWall, wall, INK, xAt, hr, X1, Zc, Yi, put, finish() { P.backlight(root); P.finish(root); } };
}
/* lens: a ring on the flat front of the head, a cone and the glass. rings = [radius, z] */
function PTCLens(k, C, rings, cy0, glass, extra) {
  const { P, X, M, T } = C, g = new T.Group; for (let i = 1; i < rings.length; i++) X.round([rings[i - 1], rings[i]], rings[i][2] || M.GLOSS, g); const back = Math.min(...rings.map(r => r[1])); put2(g, P.cy(glass + 1, .2, M.BLK), 0, 0, back - 8); const GL = (c, r, z, op) => { const q = X.glass(c, r, z, op, g); q.material.clearcoat = .35; q.material.reflectivity = .15; q.material.roughness = .12; }; GL('#0b1622', glass * .62, back - 6, .95); GL('#05060c', glass, back + .5, .35); for (const [r, z] of [[glass * .86, back - 2], [glass * .72, back - 4.5]]) put2(g, P.rg(r, r - 1.4, 1, M.GLOSS), 0, 0, z); if (extra) extra(g); g.position.y = cy0 * C.s; k.part('lens', g, { zoom: 7 }); C.head.add(g); return g;
  function put2(a, m, x, y, z) { P.put(a, m, x, y, z); }
}
