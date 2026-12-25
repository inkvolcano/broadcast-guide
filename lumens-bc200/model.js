/* 3D model of the Lumens BC-200. Millimetres; x = right seen from the front, y from the bottom, z towards the lens. Sizes from the drawings on page 5 of the manual; the places on the front, the ends and the rear from the drawings on pages 3 and 5 and the maker's photos. */
function BC200(k) { LumensPTZ(k, { s: .075, mid: 19, col: { body: '#e9eaea', ink: '#17181a', metal: '#aeb1b3' }, mods: [], box(H, KIND) {
  const { T, s, P, D, HOLE, two, grid, round, all, put } = H, { rg, cy, bx, rb } = P, INK = '#17181a', W = 72.2, HZ = 28.11, HT = 38.2, BU = 4.2, body = new T.Group; all.add(body);
  const A = two(k.mat('#eceeee', { roughness: .55 })), LN = two(k.mat('#b9bcbe', { roughness: .7 })), BK = two(k.mat('#101113', { roughness: .45 })), WH = two(k.mat('#dfe1e1', { roughness: .5 }));
  /* the walls lean in towards the top: 2.2 mm at the ends, 1.5 mm at front and rear */
  const lean = y => Math.min(1, Math.max(0, (y - .8) / 34.6)), NC = 14, NF = 40, front = (x, e) => HZ - e - BU * (x / W) ** 2;
  const outline = (ex, ez, r) => { const q = [], w = W - ex, b = -HZ + ez, cx = w - r, zf = front(cx, ez) - r; const arc = (x, z, a0) => { for (let i = 0; i <= NC; i++) { const a = a0 + i / NC * Math.PI / 2; q.push([x + Math.cos(a) * r, z + Math.sin(a) * r]); } };
    arc(cx, b + r, -Math.PI / 2); arc(cx, zf, 0); for (let i = 1; i < NF; i++) { const x = cx - 2 * cx * i / NF; q.push([x, front(x, ez)]); } arc(-cx, zf, Math.PI / 2); arc(-cx, b + r, Math.PI); return q; };
  const row = [[0, .7, .7, 5], [.3, .15, .15, 5.4], [.9, 0, 0, 5.5]]; for (let i = 1; i <= 8; i++) { const y = .9 + i / 8 * 34.4, l = lean(y); row.push([y, 2.2 * l, 1.5 * l, 5.5]); } for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2, d = 2.9 * (1 - Math.cos(a)); row.push([35.3 + 2.9 * Math.sin(a), 2.2 + d, 1.5 + d, 5.5 - d * .5]); }
  const RO = row.map(([y, ex, ez, r]) => outline(ex, ez, r).map(p => [p[0], y, p[1]])), N = RO[0].length;
  { const o = grid(row.length - 1, N, (v, u, j, i) => RO[j][i % N], A, body, [0, 0, 0]); o.userData.ink = 0; const g = o.geometry, n = g.attributes.normal; if (n.getX(3 * (N + 1) + NC) < 0) { const ix = [...g.index.array]; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; g.setIndex(ix); g.computeVertexNormals(); } }
  const lid = (q, y, up) => { const f = k.face(all, up ? 'top' : 'bottom', 0, y * s, 0), pts = q.map(p => [p[0], up ? -p[2] : p[2]]); f.add(P.pl(up ? pts.reverse() : pts, .02, A)); return f; };
  lid(RO[row.length - 1], HT - .02, true); lid(RO[0], .02, false);
  k.part('body', body, { zoom: 12, at: [-30 * s, HT * s, 0], n: [0, 1, .3] });
  /* front */
  const zAt = (x, y) => front(x, 1.5 * lean(y)), on = (g, x, y, d = 0) => { const q = new T.Group; q.position.set(x * s, y * s, (zAt(x, y) + d) * s); q.rotation.set(-1.5 / 34.6, Math.atan(2 * BU * x / W / W), 0); q.add(g); all.add(q); return q; };
  { const L = new T.Group; for (const r of [8.4, 9.6, 10.8, 12]) round([[r + .32, -.05], [r + .1, .22], [r - .1, .22], [r - .32, -.05]], WH, L); round([[7.9, -.2], [7.9, 1.2], [7.5, 1.7], [6.2, 1.7], [5.7, 1.2]], BK, L); round([[5.7, 1.2], [4.9, .7], [4.2, .45]], two(k.mat('#26282b', { roughness: .35 })), L); round([[4.2, .45], [3.6, .7], [3.1, .5]], two(k.mat('#4a4d50', { roughness: .3 })), L); round([[3.1, .5], [2, .25], [0, .15]], two(k.mat('#0b0a12', { roughness: .15 })), L);
    const gl = new T.MeshPhysicalMaterial({ color: '#2a2338', roughness: .04, clearcoat: 1, transparent: true, opacity: .4, depthWrite: false }), q = k.mesh(new T.SphereGeometry(5.4 * s, 36, 12, 0, Math.PI * 2, 0, .8), gl); q.rotation.x = Math.PI / 2; q.position.z = -4 * s; q.userData.ink = 0; L.add(q); k.part('lens', L, { zoom: 5 }); on(L, 0, 16.4); }
  { const g = new T.Group, m = k.mat('#35e06a', { roughness: .3 }); g.add(rg(2, 1.5, .15, LN)); const b = P.flat(cy(1.5, .2, P.ink('#35e06a'))); g.add(b); k.part('led', g, { zoom: 4 }); on(g, 31, 17.4); on(P.text('STATUS', 1.9, { color: INK, w: 600 }), 31, 22.2, .06); }
  /* ends with the air slots; the one on the right also has the hole SERVICE */
  const V = new T.Group; all.add(V);
  for (const e of [1, -1]) { const g = new T.Group, xs = y => W - 2.2 * lean(y); for (let i = 0; i < 6; i++) for (const c of [-7.45, 7.45]) { const y = 9.2 + i * 3.52, q = new T.Group; q.add(rb(14.2, 2.2, .06, 1.05, LN)); put(q, rb(13.6, 1.6, .05, .8, HOLE), 0, 0, .05); q.position.set(e * (xs(y) + .02) * s, y * s, c * s); q.rotation.order = 'YXZ'; q.rotation.set(-2.2 / 34.6, e * Math.PI / 2, 0); g.add(q); } V.add(g);
    if (e > 0) { const at = (o, y, z, d) => { o.position.set((xs(y) + d) * s, y * s, z * s); o.rotation.order = 'YXZ'; o.rotation.set(-2.2 / 34.6, Math.PI / 2, 0); all.add(o); }, q = new T.Group; q.add(rg(1.2, .85, .12, LN)); q.add(cy(.85, .08, two(k.mat('#8d9092', { roughness: .6 })))); at(q, 33.2, -12.6, .02); k.part('service', q, { zoom: 4, az: 90 }); at(P.text('SERVICE', 1.9, { color: INK, w: 600 }), 30.1, -12.6, .08); } }
  k.part('vents', V, { zoom: 6, at: [W * s, 18 * s, 0], n: [1, 0, 0] });
  /* rear: x to the right seen from behind */
  const back = (o, x, y, d = 0) => { const q = new T.Group; q.position.set(-x * s, y * s, (-HZ + 1.5 * lean(y) - d) * s); q.rotation.y = Math.PI; q.rotation.x = 1.5 / 34.6; q.add(o); all.add(q); };
  { const g = new T.Group; put(g, bx(18.6, 14.6, .05, HOLE), 0, 0, 0); KIND.rj45(g, { leds: 1 }); k.part('lan', g, { zoom: 4.5, az: 180 }); back(g, 0, 13.1, -.35); back(P.text('ETHERNET', 1.9, { color: INK, w: 600 }), 0, 22.4, .06); for (const x of [-9.4, 9.4]) back(bx(.3, 6, .06, LN), x, 3, 0); back(bx(18.8, .3, .06, LN), 0, 5.9, 0); }
  /* underside: x to the right with the front up */
  const U = k.face(all, 'bottom', 0, 0, 0), scr = (x, y, r) => { const q = new T.Group; q.add(rg(r + .3, r * .9, .12, LN)); q.add(cy(r * .9, .1, D)); put(q, P.cross(r * .6), 0, 0, .1); put(U, q, x, y, .02); }, hole = (r, id) => { const q = new T.Group; q.add(rg(r + .5, r, .14, id == 'tripod' ? D : LN)); q.add(cy(r, .05, HOLE)); k.part(id, q, { zoom: 5, az: 0, el: -80 }); return q; };
  for (const x of [-65, 65]) for (const y of [17.9, -21.2]) scr(x, y, 1.6); for (const x of [-13, 13]) for (const y of [12.3, -19.6]) scr(x, y, 2); scr(31.1, 7.5, 2); scr(31.1, -2.4, 2); for (const x of [-19, 19]) { const q = new T.Group; q.add(rg(1.6, 1, .12, LN)); q.add(cy(1, .05, HOLE)); put(U, q, x, -21.8, .02); }
  put(U, hole(3.2, 'tripod'), 0, -2.9, .02); put(U, hole(2.7, 'locate'), 0, 11.1, .02);
  for (const [x, y] of [[-26, 22.5], [59, 13.5]]) { put(U, bx(8, .35, .05, LN), x - 4, y, .02); put(U, bx(.35, 8, .05, LN), x, y - 4, .02); } for (const [x, y] of [[-64.6, 3.3], [64.6, -3.3]]) put(U, P.rg(3.6, 3.3, .05, LN, { seg: 6 }), x, y, .02);
  for (const x of [-9.4, 9.4]) put(U, bx(.3, 1.6, .05, LN), x, -26.6, .02);
} }); }
