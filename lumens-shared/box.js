/* 3D body shared by the Lumens box cameras VC-BC701P and VC-BC601P: 67 x 67 mm, 169 mm long without connectors. Measured in the size drawings of both manuals (VC-BC701P pages 6 and 7, VC-BC601P pages 6 and 8); look from the maker's photos.
   o = {col, ports:[[kind, control id, x, y, options]...]} : x to the right seen from behind, y from the bottom, in mm. */
function LumensBox(k, o) { LumensPTZ(k, { s: .075, mid: 33.5, col: o.col, mods: [], box(H, KIND) {
  const { T, s, P, A, C, D, HOLE, INK, two, grid, round, all, put } = H, { rg, cy, bx } = P, F = 84.5, W = 33.5, body = new T.Group; all.add(body);
  /* cross-section: a square with small cut corners */
  const oc = (e, c = 3.6) => { const w = W - e, q = []; for (const [x, y, a, b] of [[1, 1, 0, 1], [-1, 1, 1, 0], [-1, -1, 0, 1], [1, -1, 1, 0]]) { q.push(a ? [x * (w - c), y * w] : [x * w, y * (w - c)], a ? [x * w, y * (w - c)] : [x * (w - c), y * w]); } return q.map(([x, y]) => [x, y + W]); };
  const Z = [[-F, 1.5], [-F + .5, .7], [-F + 1.6, 0], [F - 5.6, 0], [F - 4.4, .5], [F - 4, 1.4]], dome = (x, y) => 1.9 * (1 - Math.min(1, (x * x + (y - W) * (y - W)) / (W * W * 1.6)));
  for (let r = 1; r < Z.length; r++) { const a = oc(Z[r - 1][1]), b = oc(Z[r][1]); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, m = [(a[i][0] + a[j][0]) / 2, (a[i][1] + a[j][1]) / 2 - W, 0]; grid(1, 1, (v, u) => { const q = (v ? b : a)[u ? j : i]; return [q[0], q[1], v ? Z[r][0] : Z[r - 1][0]]; }, A, body, m).userData.ink = 0; } }
  /* front with a round opening for the lens, and the flat rear panel */
  const edge = (a, x0, y0, e) => { const w = W - e, dx = Math.cos(a), dy = Math.sin(a), m = 2 * w - 3.6; let t = 1e9; for (const [nx, ny, c] of [[1, 0, w], [-1, 0, w], [0, 1, w], [0, -1, w], [1, 1, m], [-1, 1, m], [1, -1, m], [-1, -1, m]]) { const v = nx * dx + ny * dy; if (v > 1e-6) t = Math.min(t, (c - nx * x0 - ny * y0) / v); } return t; };
  grid(8, 240, (v, u) => { const a = u * Math.PI * 2, r = 26 + (edge(a, 0, -3, 1.4) - 26) * v, x = Math.cos(a) * r, y = 30.5 + Math.sin(a) * r; return [x, y, F - 4 + dome(x, y)]; }, A, body, [0, 0, 1]).userData.ink = 0;
  grid(1, 240, (v, u) => { const a = u * Math.PI * 2, r = edge(a, 0, 0, 1.5) * v; return [Math.cos(a) * r, W + Math.sin(a) * r, -F]; }, A, body, [0, 0, -1]).userData.ink = 0;
  const hid = two(k.mat(o.line || '#0b0c0d', { roughness: .8 }));
  for (const z of [73.3, -78.6]) { const a = oc(-.03); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; grid(1, 1, (v, u) => { const q = a[u ? j : i]; return [q[0], q[1], z + (v - .5) * .4]; }, hid, body, [a[i][0] + a[j][0], a[i][1] + a[j][1] - 2 * W, 0]).userData.ink = 0; } }
  /* groups on the sides, the top, the underside and the back; local z points outward */
  const G = (rx, ry, x, y, z) => { const g = new T.Group; g.rotation.set(rx, ry, 0); g.position.set(x * s, y * s, z * s); all.add(g); return g; };
  const scr = (g, x, y, r = 2.1) => { const q = new T.Group; q.add(rg(r, r * .8, .15, D)); q.add(cy(r * .82, .1, D)); put(q, P.cross(r * .6), 0, 0, .1); put(g, q, x, y, 0); };
  for (const e of [-1, 1]) { const g = G(0, e * Math.PI / 2, e * W, 0, 0); put(g, P.bx(146.6, 1.2, .05, hid), e * 2.6, 13.8, 0); for (const z of [70.8, -76]) for (const y of [17.9, 12.2]) scr(g, -e * z, y, 1.9); }
  { const g = G(-Math.PI / 2, 0, 0, 2 * W, 0); for (const z of [70.8, -76]) scr(g, 0, -z); for (const z of [34.9, 6.9]) for (const x of [-10.3, 10.3]) scr(g, x, -z); }
  { const g = G(Math.PI / 2, 0, 0, 0, 0), hole = (r0, r1) => { const q = new T.Group; q.add(rg(r0, r1, .15, D)); q.add(cy(r1, .05, HOLE)); return q; }; for (const z of [70.8, -76]) scr(g, 0, z); for (const z of [29.8, -3.4]) for (const x of [-13.8, 13.8]) scr(g, x, z);
    const t = hole(3.8, 3.1), l = hole(3, 2.5); put(g, t, 0, -22.8, 0); put(g, l, 0, -36.8, 0); k.part('tripod', t, { zoom: 5, az: 0, el: -80 }); k.part('locate', l, { zoom: 5, az: 0, el: -80 }); }
  /* front: a ring with a lobe for the tally light, black hood with a window, lens */
  const cy0 = 30.5, RING = two(k.mat(o.ring || '#4e4f50', { roughness: .5, metalness: .15 })), BL = two(k.mat('#0c0d0e', { roughness: .55 })), Q = new T.Group; Q.position.set(0, cy0 * s, 0); all.add(Q);
  { const R = 28, r = 25.6, a0 = Math.atan2(23.3, 19.4), d = Math.hypot(19.4, 23.3), lr = 7, f = 6, sh = new T.Shape, N = 200, pt = [];
    /* distance fields of circle and lobe, joined with a hollow corner of radius f */
    const sd = (x, y) => { const p = Math.hypot(x, y) - R, q = Math.hypot(x - 19.4, y - 23.3) - lr, u = [Math.max(f - p, 0), Math.max(f - q, 0)]; return Math.max(f, Math.min(p, q)) - Math.hypot(...u); };
    for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2; let lo = 20, hi = 46; for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2; sd(Math.cos(t) * m, Math.sin(t) * m) < 0 ? lo = m : hi = m; } pt.push([Math.cos(t) * lo, Math.sin(t) * lo]); }
    pt.forEach(([x, y], i) => i ? sh.lineTo(x * s, y * s) : sh.moveTo(x * s, y * s)); sh.closePath(); const h = new T.Path; h.absarc(0, 0, r * s, 0, Math.PI * 2, true); sh.holes.push(h);
    const g = k.mesh(new T.ExtrudeGeometry(sh, { depth: 2.6 * s, bevelEnabled: true, bevelThickness: .5 * s, bevelSize: .5 * s, bevelSegments: 2, curveSegments: 80 }), RING); g.position.z = (F - 5) * s; Q.add(g); round([[25.6, 80], [28, 80], [28, 83.6], [27.4, 84.5], [26, 84.5], [25.3, 82.6]], RING, Q);
    const t = new T.Group; t.add(rg(2.6, 1.9, .3, BL)); t.add(cy(1.9, .3, k.mat('#a5141b', { roughness: .25 }))); { const b = k.mesh(new T.SphereGeometry(1.9 * s, 20, 10), k.mat('#c21a22', { roughness: .2 })); b.scale.z = .45; b.position.z = .2 * s; b.userData.ink = 0; t.add(b); } put(Q, t, 19.4, 23.3, 82.15); k.part('tally', t, { zoom: 4 }); }
  const L = new T.Group; Q.add(L);
  { const sh = new T.Shape, h = new T.Path, w = []; sh.absarc(0, 0, 25.4 * s, 0, Math.PI * 2, false);
    for (let i = 0; i <= 20; i++) { const x = -18.4 + 36.8 * i / 20; w.push([x, 12.6 + 1.3 * (x / 18.4) ** 2]); } w.push([21, 11.6]); for (let i = 0; i <= 10; i++) { const y = 10 - 20 * i / 10; w.push([20.6 + .8 * (y / 10) ** 2, y]); } w.push([21, -11.6]); for (let i = 0; i <= 20; i++) { const x = 18.4 - 36.8 * i / 20; w.push([x, -13 - 1.3 * (x / 18.4) ** 2]); } w.push([-21, -11.6]); for (let i = 0; i <= 10; i++) { const y = -10 + 20 * i / 10; w.push([-20.6 - .8 * (y / 10) ** 2, y]); } w.push([-21, 11.6]);
    w.forEach(([x, y], i) => i ? h.lineTo(x * s, y * s) : h.moveTo(x * s, y * s)); sh.holes.push(h); const g = k.mesh(new T.ExtrudeGeometry(sh, { depth: .8 * s, bevelEnabled: false, curveSegments: 80 }), BL); g.position.z = 81 * s; L.add(g);
    grid(w.length, 1, (v, u, j, i) => { const p = w[j % w.length]; return [p[0], p[1], i ? 81 : 72]; }, BL, L, [0, -1, 0]).userData.ink = 0; }
  round([[25.4, 81.4], [25.4, 67], [22, 67]], BL, L);
  const G1 = c => two(k.mat(c, { roughness: .4, metalness: .1 }));
  [[23, 72], [19.5, 70, '#1b1a20'], [17.6, 71, '#3a3742'], [15, 69, '#25232b'], [12.6, 69.6, '#4b4754'], [10.8, 68.6, '#141319'], [9.3, 70, '#2c2a31'], [8.4, 70.4, '#b9b7bd'], [7.9, 69.6, '#17171b'], [5.6, 69, '#0d0d10'], [3.4, 68.6, '#23222c'], [0, 68.4, '#08080a']].reduce((a, b) => { round([a, b], G1(b[2]), L); return b; });
  { const gl = new T.MeshPhysicalMaterial({ color: '#3a3344', roughness: .05, metalness: 0, clearcoat: 1, transparent: true, opacity: .3, depthWrite: false }), q = k.mesh(new T.SphereGeometry(14 * s, 40, 14, 0, Math.PI * 2, 0, .6), gl); q.rotation.x = Math.PI / 2; q.position.z = (72.4 - 14) * s; q.userData.ink = 0; L.add(q); }
  k.part('lens', L, { zoom: 6, at: [0, 0, F * s] }); k.part('body', body, { zoom: 11 });
  /* rear panel */
  const R = k.face(all, 'right', 0, 0, -F * s), lb = (t, x, y, h) => put(R, P.text(t, h, { color: INK, w: 600 }), x, y, .06);
  KIND.led = g => { g.add(rg(2.2, 1.7, .3, D)); g.add(cy(1.7, .2, k.mat('#6d1016', { roughness: .3 }))); const b = k.mesh(new T.SphereGeometry(1.7 * s, 20, 10), k.mat('#a5141b', { roughness: .25 })); b.scale.z = .5; b.position.z = .15 * s; b.userData.ink = 0; g.add(b); };
  for (const [kind, id, x, y, c = {}] of o.ports) { const g = new T.Group; KIND[kind](g, c); for (const t of c.t || []) lb(...t); if (id) k.part(id, g, { zoom: 4.2, az: 180, ...(c.at ? { at: c.at } : {}) }); put(R, g, x, y, 0); }
} }); }
