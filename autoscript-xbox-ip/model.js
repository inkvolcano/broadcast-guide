/* 3D model of the Autoscript XBox-IP. Millimetres, 1 mm = .0617 units; x = right seen from the front, y = up from the table, front towards +z.
   Size 162 x 182 x 37 mm (page 12). Front measured in the drawing on page 9, rear in the drawing on page 8, vent holes, feet and depth of the rear recess in the drawings on page 4, finish from the cover photo. */
function XBoxIP(k) {
  const T = k.T, s = .0617, P = HDParts(k, s), Q = IPParts(k, P), { rb, cy, rg, bx, put, pl, HOLE } = P, all = new T.Group; k.scene.add(all); all.position.y = -18.5 * s;
  const BODY = P.dark('#2a2c2f', .55), IN = P.dark('#1d1f21', .7), PANEL = P.dark('#242628', .55), INK = '#e4e6e7', L = 91;
  const face = (side, y, z) => k.face(all, side, 0, y * s, z * s);

  /* cover: an upside-down U. o = how far in from the outside, foot = height where the wall ends */
  const half = (o, top, r, foot) => [[81 - o - foot * .09, foot], ...Q.arc(78.3 - o - r, top - r, r, 5, 90, 10)];
  const U = (a, b) => [...a, ...a.slice().reverse().map(([x, y]) => [-x, y]), ...b.map(([x, y]) => [-x, y]), ...b.slice().reverse()];
  const wall = (t, top, foot) => U(half(0, 37, 7.4, foot), half(t, top, 4.6, foot));
  const at = (p, z) => p.map(([x, y]) => [x, y, z]);
  const lid = (o, z, d) => { const g = pl(o, d, BODY); put(all, g, 0, 0, z); };
  const cover = Q.skin([[91, 0], [61, 0], [59.5, 1.4], [59, 4], [-62, 4], [-62.5, 1.4], [-64, 0], [-88, 0], [-90, .9], [-91, 3.4]].map(([z, f]) => at(wall(3.1, 34, f), z)), BODY, true, false); all.add(cover); lid(wall(3.1, 34, 0), 90.9, .1); lid(wall(3.1, 34, 3.4), -91, .1);
  { const w = U(half(.1, 36.9, 7.4, 0), half(6.6, 30, 4.6, 0)); all.add(Q.skin([91, 84].map(z => at(w, z)), BODY, true, false)); lid(w, 90.95, .1); }
  { /* base plate and rounded inside of the four feet */
    const b = bx(155, 3, 170, IN); put(all, b, 0, 5.5, 3); }

  /* vent holes: 9 across, 11 deep, 15.5 mm apart */
  const top = face('top', 37, 0), hole = new T.CylinderGeometry(1.75 * s, 1.75 * s, .12 * s, 20), rim = new T.TorusGeometry(2.15 * s, .55 * s, 8, 24); hole.rotateX(Math.PI / 2);
  const holes = new T.InstancedMesh(hole, HOLE, 99), rims = new T.InstancedMesh(rim, BODY, 99), M = new T.Matrix4; let n = 0; for (let i = 0; i < 9; i++) for (let j = 0; j < 11; j++) { M.makeTranslation((i - 4) * 15.5 * s, (j - 5) * 15.5 * s, .06 * s); holes.setMatrixAt(n, M); M.setPosition((i - 4) * 15.5 * s, (j - 5) * 15.5 * s, 0); rims.setMatrixAt(n++, M); }
  const vents = new T.Group; vents.add(holes, rims); top.add(vents); k.part('vents', vents, { zoom: 10, n: [0, 0, 1], at: [-31 * s, -31 * s, .5 * s] });

  /* front: x and y from the drawing on page 9 */
  const f = face('left', 0, 88), X = a => (a - 763) * .126, Y = a => (293 - a) * .126;
  put(f, pl([[-72.6, 5], [72.6, 5], [71.4, 30.6], [-71.4, 30.6]], .8, PANEL), 0, 0, 0); put(f, bx(145, 3, 2.2, BODY), 0, 5.4, 0);
  const name = Q.name(39.5, '#ffffff'), lit = new T.Group, glow = P.flat(rb(44, 9.5, .05, 3, new T.MeshBasicMaterial({ color: '#2a7fd4', transparent: true, opacity: 0 }))); put(lit, glow, 0, 0, 0); put(lit, name, 0, 0, .15); put(f, lit, X(497), Y(145), .9); k.part('status', lit, { zoom: 6 });
  put(f, Q.badge(15, INK), X(1208), Y(149), .9);
  const col = { off: '#3f6fa8', flash: '#2f9bff', on: '#2f9bff' };
  k.screens.push(S => { const l = S.light || 'off'; name.material.color.copy(P.C(col[l] || col.off)); glow.material.opacity = l == 'on' ? .4 : l == 'flash' ? (S.blink ? .4 : .02) : 0; if (l == 'flash' && !S.blink) name.material.color.copy(P.C('#3f6fa8')); });

  /* rear: recessed 11 mm. x from the middle and height above the table, seen from behind (page 8) */
  const r = face('right', 0, -80), on = (o, x, y, z = .8) => put(r, o, x, y, z), part = (id, o, x, y, q) => { on(o, x, y); k.part(id, o, { zoom: 5.5, ...q }); }, tx = (t, x, y, h = 2.6) => on(P.text(t, h, { color: INK, w: 600 }), x, y, .86);
  put(r, pl([[-77, 5], [77, 5], [74.8, 33.6], [-74.8, 33.6]], .8, PANEL), 0, 0, 0);
  { const g = new T.Group; g.add(cy(6.1, .8, P.PLB)); put(g, cy(5.4, 2.6, P.CHR, { seg: 6 }), 0, 0, .8); put(g, rg(4.1, 3.1, 7.6, P.CHR), 0, 0, 3.4); put(g, cy(3.1, .4, HOLE), 0, 0, 3.4); put(g, cy(1.05, 6.6, P.CHR), 0, 0, 3.4); part('dc', g, -62, 16); }
  { const g = new T.Group; g.add(P.holed(P.shape(P.rr(14.6, 16.2, .8)), [P.rr(13, 6, .3, 0, 4).reverse(), P.rr(13, 6, .3, 0, -4).reverse()], 1.6, P.CHR, .1)); g.add(rb(14, 15.6, .2, .4, HOLE)); for (const y of [4, -4]) { put(g, bx(11, 1.9, 1.5, k.mat('#e9e9e6')), 0, y + 1.1, .2); for (let i = 0; i < 4; i++) put(g, bx(1, .15, 1.4, P.GOLD), -3.75 + i * 2.5, y + .1, .25); } part('usb', g, -43.1, 16.4); }
  const rj = () => { const g = new T.Group; g.add(rb(17.2, 14.2, .3, .3, HOLE)); const j = P.rj45(1); j.scale.set(.95, 1.16, 1); g.add(j); return g; };
  part('poein', rj(), -20, 17.6); part('ctrl', rj(), 5.1, 17.6);
  for (const x of [34.1, 52.1]) { const g = new T.Group; g.add(cy(7, 1, P.NI)); put(g, rg(6.35, 5.05, 16, P.NI), 0, 0, 1); put(g, cy(5.05, .3, HOLE), 0, 0, 1); put(g, cy(3, 10, P.WHT), 0, 0, 1); put(g, rg(1.2, .5, 2, P.GOLD), 0, 0, 11); k.part('sdi', g, { zoom: 5.5 }); on(g, x, 18.6); }
  tx('12V', -62, 31.2, 2.9); tx('PoE-PD-PORT', -19.8, 29.3, 2.4); tx('CONTROLLER', 6, 7.1, 2.4); tx('HD-SDI-OUT', 43.4, 31.4, 3);
  const W = P.ink(INK), ln = (w, h, x, y) => on(P.flat(bx(w, h, .05, W)), x, y, .84);
  for (const x of [-66, -58]) on(P.flat(rg(1.1, .85, .05, W)), x, 27.5, .84); ln(1.1, .22, -66, 27.5); ln(1.1, .22, -58, 27.5); ln(.22, 1.1, -58, 27.5); ln(2.6, .2, -63.6, 27.5); ln(2.2, .2, -60.2, 27.5); on(P.flat(cy(.35, .05, W)), -61.9, 27.5, .84); ln(5.4, .25, -62, 25.8); for (const x of [-63.9, -62, -60.1]) ln(1.5, .25, x, 24.8);
  ln(18, .22, 43.1, 28.2); ln(.22, 1.5, 34.2, 27.5); ln(.22, 1.5, 52, 27.5); ln(.22, 1, 43.1, 28.7);
  for (const [x, y] of [[5.2, 30.8], [2.9, 26.8], [7.4, 26.8]]) { ln(2.6, .2, x, y + 1); ln(2.6, .2, x, y - 1); ln(.2, 2, x - 1.3, y); ln(.2, 2, x + 1.3, y); } ln(7.6, .22, 5.2, 28.8); ln(.2, 1, 5.2, 29.3); ln(.2, 1, 2.9, 28.3); ln(.2, 1, 7.4, 28.3);
  P.backlight(k.scene); P.finish(all);
}
