/* Shared by the Autoscript monitor guides: what holds a prompter monitor in front of a camera. Millimetres; x = right for the presenter, y = up with 0 = top of the monitor,
   z = towards the presenter with 0 = rear edge of the monitor. Measured from the ELP15 Plus manual: side view p. 12 (1.65 units per mm), angled drawings p. 4, 5, 8 and 9, front view p. 12. */
function MOUNT(k, P, Q) {
  const T = k.T, { put, bx, rb, cy, rg, pl, HOLE } = P, u = P.u, D = {}, AL = P.dark('#5d6266', .42), GR = P.dark('#3a3e41', .6), KN = P.dark('#26292b', .5), CL = P.dark('#2b2e30', .95);
  Object.assign(D, { AL, GR, KN });
  /* sheet between four corners in space, t thick, folded along its first diagonal when it is not flat */
  D.sheet = (c, t, m) => { const v = c.map(p => new T.Vector3(...p)), n = v[2].clone().sub(v[0]).cross(v[3].clone().sub(v[1])).normalize().multiplyScalar(t); return Q.skin([v.map(p => [p.x, p.y, p.z]), v.map(p => [p.x + n.x, p.y + n.y, p.z + n.z])], m); };
  D.knob = (r, h, m = KN) => { const g = new T.Group; g.add(cy(r, h, m, { seg: 48 })); put(g, rg(r, r - .9, .5, m), 0, 0, h); return g; };
  /* section, seen from the presenter's left: [z back to front, y down] */
  const S = [[0, 0], [7, 0], [7, 2], [2.5, 2], [2.5, 5], [6.6, 10], [20, 10], [20, 2], [16, 2], [16, 0], [23, 0], [23, 10], [33, 19.6], [33, 29], [39, 29], [39, 35.6], [36, 35.6], [36, 32], [27, 32], [27, 48], [36, 48], [36, 45], [39, 45], [39, 51.5], [33, 51.5], [33, 60], [26.5, 66], [20, 66], [20, 58], [22, 58], [22, 62], [27, 62], [27, 50], [20, 50], [20, 30], [29, 30], [29, 18], [22, 18], [22, 22], [20, 22], [20, 13], [6, 13], [0, 6]], CAP = [[0, 0], [23, 0], [23, 10], [33, 19.6], [33, 28], [39, 28], [39, 51.5], [33, 51.5], [33, 60], [26.5, 66], [20, 66], [20, 13], [6, 13], [0, 6]];
  const along = (pts, len, m) => { const g = new T.Group, o = pl(pts.map(([d, h]) => [d - 39, -h]), len, m); g.add(o); g.rotation.y = -Math.PI / 2; const w = new T.Group; g.position.x = u(len / 2); w.add(g); return w; };
  D.extrusion = L => { const g = new T.Group; g.add(along(S, L, AL)); return g; };
  D.caps = L => { const g = new T.Group; for (const x of [-1, 1]) put(g, along(CAP, 3, KN), x * (L / 2 + 1.6), 0, 0); return g; };
  /* monitor bracket MT-ELP, thumbscrew through the slot of the monitor plate */
  D.bracket = plate => { const g = new T.Group, a = 15; const o = [[0, -plate], [165, -plate], [165, -plate - 10], [29, -plate - 10], ...Q.arc(29, -plate - 30, 20, 90, 180, 10), [9, -80], [0, -80]]; const m = pl(o, a, GR), r = new T.Group; r.add(m); r.rotation.y = -Math.PI / 2; r.position.x = u(a / 2); g.add(r);
    const f = new T.Group; put(f, cy(8, 14, KN), 0, 0, 0); put(f, cy(4, .2, HOLE), 0, 0, 14); put(g, f, 0, -44, 9); put(g, rb(24, 11.5, 2.4, 3, AL), 0, -40.3, -5.6); put(g, cy(3.4, 9, AL), 0, -40.3, -6); return g; };
  D.thumb = () => { const g = D.knob(9.5, 10); g.rotation.x = -Math.PI / 2; const w = new T.Group; w.add(g); return w; };
  /* folding hood FH-S: back panel with window, two side flaps, top; y from 0 = its lower edge */
  D.hood = () => { const g = new T.Group, w = 150, W = 222, H = 235, F = 308, zt = 317, zb = 202, t = 3, win = P.rr(192, 158, 5, 0, 33 + 79);
    put(g, P.holed(P.shape([[-w, 0], [w, 0], [w, H], [-w, H]]), [win.slice().reverse()], t, GR, .5), 0, 0, 0);
    for (const x of [-1, 1]) { const c = [[x * w, 0, t], [x * W, 0, zb], [x * W, F, zt], [x * w, H, t]]; g.add(D.sheet(x > 0 ? c : [c[3], c[2], c[1], c[0]], t, GR)); }
    g.add(D.sheet([[-w, H, 0], [-W, F, zt], [W, F, zt], [w, H, 0]], -t, GR));
    put(g, bx(280, 5, 10, GR), 0, 20, 8);
    return g; };
  const top = z => 235 + 73 * z / 317;
  D.hoodKnobs = () => { const g = new T.Group; for (const x of [-61, 61]) { const q = new T.Group; q.rotation.x = -Math.PI / 2 - Math.atan(73 / 317); q.add(cy(3.4, 5, AL)); put(q, D.knob(8.2, 6.5), 0, 0, 4); put(g, q, x, top(297) + 1, 297); } const b = bx(396, 4, 12, GR); b.rotation.x = -Math.atan(73 / 317); put(g, b, 0, top(290) - 6, 290); return g; };
  D.glass = () => { const a = [24, 9], b = [296, 286], L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new T.Group, x0 = 141, x1 = 207, o = [[-x0, 3], [-x0 + 4, 0], [x0 - 4, 0], [x0, 3], [x1, L - 6], [x1 - 6, L], [-x1 + 6, L], [-x1, L - 6]], m = new T.MeshPhysicalMaterial({ color: '#9fb6bd', roughness: .05, metalness: 0, transparent: true, opacity: .3, clearcoat: 1, clearcoatRoughness: .04, side: T.DoubleSide, depthWrite: false });
    const p = pl(o, 3, m); p.castShadow = false; const e = new T.LineLoop(new T.BufferGeometry().setFromPoints(o.map(([x, y]) => new T.Vector3(u(x), u(y), u(3.1)))), new T.LineBasicMaterial({ color: '#a9c4c9' })); e.userData.ink = 1; g.add(p, e); g.rotation.x = Math.atan2(b[1] - a[1], b[0] - a[0]); g.position.set(0, u(a[0]), u(a[1])); const w = new T.Group; w.add(g); return w; };
  /* light shield cloth: from the window back to the lens. Only its place comes from the manual; the folds are free */
  D.cloth = () => { const N = 72, R = []; for (let j = 0; j <= 10; j++) { const f = j / 10, r = []; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = 1 / Math.max(Math.abs(c) / 96, Math.abs(s) / 79), e = f * f * (3 - 2 * f), rr = q * (1 - e) + 58 * e + Math.sin(a * 13 + f * 3) * 3.4 * Math.sin(f * Math.PI) + Math.sin(a * 7 - f * 4) * 2.6 * Math.sin(f * Math.PI); r.push([c * rr, 112 + s * rr, -1 - 46 * f]); } R.push(r); } const g = new T.Group; g.add(Q.skin(R, CL, true, false)); return g; };
  /* hood bracket: slotted strip with a foot in the top slot of the extrusion */
  D.hoodBracket = () => { const g = new T.Group, A = 27; put(g, P.holed(P.shape([[A / 2, 0], ...Q.arc(A / 2 - 8, 278, 8, 0, 90, 6), ...Q.arc(-A / 2 + 8, 278, 8, 90, 180, 6), [-A / 2, 0]]), [P.rr(4.4, 234, 2.2, 0, 155).reverse()], 5, AL, .4), 0, -5.5, -5);
    const f = new T.Group; f.rotation.x = Math.PI / 2; f.add(P.holed(P.shape(P.rr(A, 50, 6, 0, 0)), [P.rr(4.6, 34, 2.3, 0, -3).reverse()], 3.6, AL, .4)); put(g, f, 0, -1.6, -25); const n = D.knob(7.7, 9); const q = new T.Group; q.add(cy(2.6, 13, AL)); put(q, n, 0, 0, .1); q.rotation.x = -Math.PI / 2; put(g, q, 0, -1.6, -28.5); put(g, bx(20, 2.6, 14, AL), 0, -9, -28.5); return g; };
  D.discs = () => { const g = new T.Group; for (const y of [31, 206]) { const q = new T.Group; q.rotation.y = Math.PI; q.add(D.knob(10, 7)); put(q, rg(4.2, 2.4, 2, AL), 0, 0, 7); put(g, q, 0, y, -5); } return g; };
  /* camera plate MT-RED. z here is counted from the rear end of the extrusion foot, going back */
  D.red = () => { const g = new T.Group, y = -26, X = 42, post = k.mesh(new T.LatheGeometry([[0, 0], [6.6, 0], [6.6, 9], [6, 12], [4.4, 22], [4.4, 30], [6, 40], [6.6, 43], [6.6, 52], [0, 52]].map(([r, h]) => new T.Vector2(u(r), u(h))), 32), AL), zz = v => (v - 3737) / 1.65;
    const flat = (w, z0, z1, h, y0, holes, r = 6) => { const o = new T.Group, L = zz(z1) - zz(z0); o.rotation.x = -Math.PI / 2; o.add(P.holed(P.shape(P.rr(w, L, r)), holes.map(q => q.reverse()), h, GR, .4)); put(g, o, 0, y0, (zz(z0) + zz(z1)) / 2); };
    flat(76, 3226, 3559, 5, -36.4, [P.rr(9, 78, 4.5, -14, 0), P.rr(9, 78, 4.5, 14, 0)]);
    flat(85, 3183, 3449, 5, 20, [P.rr(5, 118, 2.5, 0, -2), P.rr(5, 72, 2.5, -21, -8), P.rr(5, 72, 2.5, 21, -8)], 12);
    for (const x of [-1, 1]) { for (const z of [3249, 3432]) { const p = post.clone(); put(g, p, x * 30, -31.5, zz(z)); const c = new T.Group; c.rotation.x = -Math.PI / 2; c.add(cy(6.4, .5, AL)); put(c, cy(2.4, .2, HOLE, { seg: 6 }), 0, 0, .5); put(g, c, x * 30, 25, zz(z)); }
      for (const [z, w, h, o] of [[3281, 13.5, 20.6, -26], [3475, 13.5, 20.6, -26], [3541, 21, 30, -21.3]]) put(g, rb(20, h, w, 2.4, GR, .6), x * X, o, zz(z) - w / 2);
      const l = new T.Group; put(l, cy(4.4, 22, AL), 0, 0, 0); const b = bx(5, 38, 4, KN); b.rotation.z = 1.1; put(l, b, 17, -3, 17); l.rotation.y = x * Math.PI / 2; put(g, l, x * (X + 9), -16, zz(3541)); }
    return g; };
  D.rods = () => { const g = new T.Group; for (const x of [-42, 42]) { put(g, cy(6, 335, AL), x, -26, -377); put(g, cy(10.6, 22, AL), x, -26, -42); put(g, cy(6.6, 6, KN), x, -26, -381); } return g; };
  D.weights = () => { const g = new T.Group; for (const [z, a] of [[0, 1], [23.2, 0]]) { const w = new T.Group; w.add(P.holed(P.shape(P.rr(128, 67, 7)), [-42, 42].map(x => Q.arc(x, 17.5, 6.6, 0, 345, 23).reverse()), 22.8, GR, .8)); put(g, w, 0, 0, z); }
    for (const x of [-42, 42]) { const q = new T.Group; q.rotation.x = -Math.PI / 2; q.add(cy(3.6, 6, AL)); put(q, D.knob(8.6, 8), 0, 0, 5); put(g, q, x, 33.5, 11.4); const h = new T.Group; h.rotation.x = -Math.PI / 2; h.add(cy(2.4, .2, HOLE)); put(g, h, x, 33.5, 34.6); }
    return g; };
  return D;
}
