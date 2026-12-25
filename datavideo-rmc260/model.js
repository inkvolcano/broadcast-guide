/* RMC-260: case from the side and rear drawings on page 34, details of the shape from dealer photos. Millimetres. */
function RMC260(k) {
  const s = 1 / 44, C = Ctl3(k, s, { ink: '#c9ced2', knob: '#101114' }), { T, P, put, BK, HOLE } = C, { cy, rb, rg, bx } = P, all = new T.Group; k.scene.add(all);
  const tilt = 12.3 * Math.PI / 180, G = new T.Group; put(all, G, 0, 4, 0); G.rotation.x = -(Math.PI / 2 - tilt);
  const A = P.dark('#14171b', .5), D2 = 108.25;
  /* cross-section of the slab, seen from the right: z = height, y = depth from front to rear */
  const body = (x0, x1, dr) => { const m = k.ext(P.shape([[-D2, -8 - dr], [-D2 + 3, -dr], [D2 - 3, -dr], [D2, -4 - dr], [D2, -31.5 - dr / 2], [-D2 + 6, -18 - dr / 2], [-D2, -13 - dr / 2]].reverse()), (x1 - x0) * s, A, .5 * s), g = new T.Group; m.rotation.y = -Math.PI / 2; m.material.side = T.DoubleSide; const q = new T.Group; q.add(m); q.rotation.z = 0; const M = new T.Matrix4().makeBasis(new T.Vector3(0, 1, 0), new T.Vector3(0, 0, 1), new T.Vector3(1, 0, 0)); m.rotation.set(0, 0, 0); m.quaternion.setFromRotationMatrix(M); g.add(q); put(G, g, x0, 0, 0); return m; };
  body(-187, 187, 0);
  /* sloping cheeks */
  for (const e of [-1, 1]) { const v = [], I = [], ring = [[-D2, -8], [-D2 + 3, 0], [D2 - 3, 0], [D2, -4], [D2, -31.5], [-D2 + 6, -18], [-D2, -13]], out = [[-D2 + 6, -13], [-D2 + 9, -8], [D2 - 9, -8], [D2 - 5, -12], [D2 - 5, -31.5], [-D2 + 10, -18], [-D2 + 6, -15]]; for (const [y, z] of ring) v.push(e * 187 * s, y * s, z * s); for (const [y, z] of out) v.push(e * 215 * s, y * s, z * s); const n = 7, tri = (a, b, c) => e > 0 ? I.push(a, b, c) : I.push(a, c, b); for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(i, n + i, j); tri(j, n + i, n + j); } for (let i = 1; i < n - 1; i++) tri(n, n + i + 1, n + i); let g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals(); const m = k.mesh(g, P.dark('#121418', .5)); m.material.side = T.DoubleSide; G.add(m); }
  /* thin edge of the inset panel */
  put(G, k.frame(374.6 * s, 178.6 * s, .8 * s, .12 * s, .5 * s, P.dark('#0b0c0f', .7)), 0, -9, 0);
  /* feet */
  const foot = (pts, x, w) => { const m = k.ext(P.shape(pts), w * s, P.dark('#0f1114', .6), .5 * s), g = new T.Group; m.material.side = T.DoubleSide; m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0, 1, 0), new T.Vector3(0, 0, 1), new T.Vector3(1, 0, 0))); g.add(m); put(G, g, x - w / 2, 0, 0); };
  for (const x of [-168, 168]) { foot([[68, -24], [105, -24], [100, -69.6], [88, -69.6]], x, 34); foot([[-90, -15], [-80, -15], [-80, -29.7], [-90, -29.7]], x, 30); }
  C.E.fr = () => { const g = new T.Group; g.add(k.frame(26.6 * s, 26.6 * s, 4 * s, 1.1 * s, .5 * s, P.ink('#e6e8ea'))); return g; };
  C.E.win = () => rb(6, 3.5, .25, .3, P.dark('#0c2414', .3), .1);
  const enc = C.E.enc; C.E.enc = e => { const g = enc(e); put(g, cy(e.r * .8, 1, k.mat('#c4c8cb', { metalness: .85, roughness: .35 }), { seg: 64, top: e.r * .76 }), 0, 0, e.h); return g; };
  const tb = C.E.tbar; C.E.tbar = e => { const g = tb(e), q = new T.Group, h = cy(11.5, 40, P.dark('#1b1e25', .45), { seg: 60 }); for (const a of [-1, 1]) { const z = cy(11.5, 3.2, P.dark('#1b1e25', .45), { seg: 60, top: 9.5 }), w = new T.Group; z.rotation.y = a * Math.PI / 2; w.add(z); put(g, w, a * 16.8, 0, 5); } return g; };
  const z = { tbar: { zoom: 7 }, pgm: { zoom: 9 }, pvw: { zoom: 9 }, user: { zoom: 8 } }; C.panel(G, CTL.els.filter(e => e.t != 'enc' || true), 378, 205, z);
  /* rear: a recess with the sockets */
  const R = new T.Group; put(G, R, -83.2, D2, -7 - 15.5); R.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1, 0, 0), new T.Vector3(0, 0, 1), new T.Vector3(0, 1, 0)));
  put(R, rb(190, 24, .5, .6, P.dark('#15171b', .55), .15), 0, 1, 0); const add = (id, o, x, y, zoom = 5) => { put(R, o, x, y, .5); k.part(id, o, { zoom, az: 0, el: .1 }); }, lab = (S, x, y, h = 2.7) => put(R, P.text(S, h, { color: '#d9dde0', w: 700 }), x, y, .58);
  const usb = C.usba(); add('usb', usb, -25.1, 5.6);
  const db = new T.Group; { const N = P.NI, d = (a, b, q, h, m) => P.pl([[-a, h], [a, h], [b, -h], [-b, -h]], q, m); db.add(rb(31, 12.5, .9, 1.4, N)); put(db, d(9.2, 7.8, 5, 4.6, N), 0, 0, .5); put(db, d(8.5, 7.1, .2, 4, P.dark('#101114', .5)), 0, 0, 5.4); for (let r = 0; r < 2; r++) for (let i = 0; i < 5 - r; i++) put(db, cy(.6, .1, HOLE, { seg: 14 }), (i - (4 - r) / 2) * 2.76, r ? -1.5 : 1.5, 5.62); for (const e of [-1, 1]) { put(db, cy(2.7, 5, N, { seg: 6 }), e * 12.5, 0, .5); put(db, cy(1.5, .1, HOLE), e * 12.5, 0, 5.5); } } add('rs', db, 2.7, 3.2);
  add('dc', C.dc(), 30.5, 3.6); add('pw', C.rocker(21, 14), 52.6, 2); put(R, C.gnd(), 81.7, 1.6, .3); lab('RMC-260', -59.7, 3.4, 5); lab('USB F/W UPGRADE', -25.1, -8, 2.6); lab('RS-232', 2.7, -8); lab('DC IN 12V', 30.5, -8); lab('POWER', 52.6, -8.4, 2.6);
  C.finish(all);
}
