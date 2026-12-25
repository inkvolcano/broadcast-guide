/* 3D model of the Autoscript ELP15 Plus prompter monitor, alone (monitor) or as a complete prompter (set). Millimetres, 1 mm = .022 units; x = right for the presenter, y = up, z = towards the presenter.
   Size and display area from page 23 (415 x 275 x 44, display 304.1 x 228.1). Connections and holes from the straight rear views on pages 6 and 17, control panel from page 6, slots and front holes from the angled drawings on pages 6 and 9, the sloped underside from the side view on page 12. */
function ELP15(k, id) {
  const T = k.T, s = .022, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE } = P, set = id == 'set', all = new T.Group, D = MOUNT(k, P, Q); k.scene.add(all); all.position.set(0, (set ? -90 : 20) * s, (set ? 20 : -137.5) * s);
  const BODY = P.dark('#17191a', .6), LOW = P.dark('#141617', .65), INK = '#e6e9ea', W = P.ink(INK), GLASS = new T.MeshPhysicalMaterial({ color: '#07090b', roughness: .16, metalness: 0, clearcoat: .6, clearcoatRoughness: .1 }), G = 275, A = 207.5, tp = 3;
  /* plate, lying: x right, y to the back, z up; origin in the middle */
  const top = new T.Group; top.rotation.x = -Math.PI / 2; top.position.set(0, -tp * s, G / 2 * s); all.add(top);
  const slot = [], sw = 304.1, sh = 228.1, sq = P.rr(sw, sh, .4).reverse(); for (const x of [-1, 1]) for (const y of [-81, 0, 81]) slot.push(P.rr(5, 55, 2.5, x * (A - 8.3), y).reverse());
  put(top, P.holed(P.shape(P.rr(A * 2, G, .6)), [sq, ...slot], tp, BODY, .3), 0, 0, 0);
  { const g = new T.Group; g.add(rb(sw, sh, 1, .3, GLASS)); put(top, g, 0, 0, tp - 1.5); k.part('screen', g, { zoom: 14, at: [-80 * s, 40 * s, 1.2 * s] }); }
  { const g = new T.Group, L = P.dark('#0b0c0d', .9); for (const q of slot) g.add(pl(q.slice().reverse(), .15, L)); put(top, g, 0, 0, tp - .2); k.part('slots', g, { zoom: 12, at: [-(A - 8) * s, 81 * s, .3 * s] }); }
  /* control panel right of the display: y back = up in the drawing */
  { const lab = [['menu', 'MENU', 41], ['select', 'SELECT', 26.3], ['up', 'UP', 10.5], ['down', 'DOWN', -4.8], ['power', 'POWER', -21]], x = A - 34;
    for (const [i, n, y] of lab) { const g = new T.Group; g.add(rg(2.9, 2.5, .15, P.PLB)); const c = new T.Group; c.add(cy(2.4, 1.6, P.dark('#0d0e0f', .4))); g.add(c); const t = P.text(n, 2.9, { color: INK, w: 600 }), b = new T.Box3().setFromObject(t); put(g, t, 4.6 + (b.max.x - b.min.x) / 2 / s, 0, .08); put(top, g, x, y, tp); k.part(i, g, { zoom: 6 }); k.screens.push(S => { c.position.z = (S.key == i ? -1 : 0) * s; }); }
    const g = new T.Group, m = P.flat(cy(1.5, .35, P.ink('#3c4043'), { seg: 24 })); g.add(rg(1.9, 1.5, .3, P.PLB)); g.add(m); put(top, g, x, -31.2, tp); k.part('led', g, { zoom: 5 }); k.screens.push(S => m.material.color.copy(P.C(S.on ? '#eef3f4' : '#3c4043'))); }
  /* body: 184 wide each side, 18 deep at the ends and the front, sloping to 44 */
  const B = 184, f0 = 270.5, d1 = 18, d2 = 44, C = 109, z2 = f0 - 62;
  { const v = [], q = (...p) => { for (let i = 1; i < p.length - 1; i++) for (const a of [p[0], p[i], p[i + 1]]) v.push(...a.map(P.u)); }, y0 = -tp, a = -d1, b = -d2;
    for (const x of [-1, 1]) { q([x * B, y0, 0], [x * B, a, 0], [x * B, a, f0], [x * B, y0, f0]); q([x * B, a, 0], [x * C, b, 0], [x * C, b, z2], [x * B, a, f0]); }
    q([-B, y0, f0], [-B, a, f0], [B, a, f0], [B, y0, f0]); q([-B, a, f0], [-C, b, z2], [C, b, z2], [B, a, f0]); q([-C, b, z2], [-C, b, 0], [C, b, 0], [C, b, z2]); all.add(Q.solid(v, LOW));
    /* rear wall with the vent holes and the opening for the panel */
    const r = k.face(all, 'right', 0, 0, 0), vent = []; for (const x of [-1, 1]) for (let j = 0; j < 6; j++) for (let i = 0; i < 15; i++) if (i >= [0, 0, 0, 3, 6, 9][j]) vent.push(Q.arc(x * (-136.4 + i * 3.02), -(tp + 17.5 + j * 3.1), 1.05, 330, 0, 11));
    put(r, P.holed(P.shape([[-B, y0], [-B, a], [-C, b], [C, b], [B, a], [B, y0]]), vent, 1.2, LOW, .05), 0, 0, -1.2); put(r, bx(360, 14, .3, HOLE), 0, -10.6, -2.2); for (const x of [-1, 1]) { const m = bx(46, 18.5, .3, HOLE); put(r, m, x * 115, -28.5, -2.4); }
    { const g = new T.Group; for (const x of [-1, 1]) put(g, bx(45, 17.5, .1, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), x * 115, 0, .05); put(r, g, 0, -28.3, 0); k.part('vents', g, { zoom: 12, at: [115 * s, 0, .2 * s] }); }
    const hole = (x, y, r1 = 2.05) => put(r, cy(r1, .1, HOLE), x, y, .01); for (const x of [-130.4, -30.8, 30.8, 130.4]) hole(x, -tp - 6.4);
    const fr = k.face(all, 'left', 0, 0, f0 * s); for (const x of [-118, -39.3, 39.3, 118]) put(fr, cy(2.05, .1, HOLE), x, -10.8, .01);
    put(r, rb(163.8, 26.4, .5, .3, P.dark('#1b1e20', .5)), 0, -tp - 27.4, 0);
    const y = -tp - 27.6, on = (i, o, x, yy = y) => { put(r, o, x, yy, .5); k.part(i, o, { zoom: 6 }); };
    const nut = P.NI, ds = (w, h, t, r) => { const a = w / 2, b = h / 2; return [[-a + r, b], [a - r, b], [a, b - r], [a - t, -b + r], [a - t - r, -b], [-a + t + r, -b], [-a + t, -b + r], [-a, b - r]]; };
    const vga = () => { const g = new T.Group; g.add(P.holed(P.shape(ds(18.6, 10.8, 1.6, 2)), [ds(16, 8.4, 1.3, 1.4).reverse()], 4.6, P.CHR, .3)); g.add(pl(ds(16.2, 8.6, 1.3, 1.4), 3.6, P.dark('#1a1c1e', .5)));
      [[1.95, 0], [0, -1.1], [-1.95, 0]].forEach(([y, o]) => { for (let i = 0; i < 5; i++) put(g, cy(.55, .12, HOLE, { seg: 16 }), (i - 2) * 2.2 + o, y, 3.6); });
      for (const x of [-12.2, 12.2]) { put(g, cy(2.8, 4.4, nut, { seg: 6 }), x, 0, 0); put(g, cy(1.4, .1, HOLE), x, 0, 4.4); } return g; };
    on('vga', vga(), -47.3, y + .2); on('video', P.bnc(12), -10.2);
    { const g = new T.Group, m = P.flat(cy(2.4, .8, P.ink('#3c4043'), { seg: 30 })); g.add(rg(2.9, 2.4, .6, P.PLB)); g.add(m); on('led2', g, 14.6, y + 5.4); k.screens.push(S => m.material.color.copy(P.C(S.on ? '#eef3f4' : '#3c4043'))); }
    { const g = new T.Group; g.add(rg(3.4, 1.8, 1, P.CHR)); g.add(cy(1.8, .1, HOLE)); on('dcout', g, 33.8); }
    { const g = new T.Group; g.add(rg(4, 2.9, 1, P.PLB)); g.add(cy(2.9, .1, HOLE)); put(g, cy(1.05, 1.2, nut), 0, 0, 0); on('dcin', g, 51.4); } }
  if (set) {
    const add = (i, o, x, y, z, at, zoom = 16, n) => { put(all, o, x, y, z); k.part(i, o, { zoom, at: at.map(P.u), ...(n ? { n } : {}) }); }, two = f => { const g = new T.Group; for (const x of [-1, 1]) put(g, f(x), 0, 0, 0); return g; }, L = 500;
    add('extrusion', D.extrusion(L), 0, 0, 0, [-215, -14, -8]); add('caps', D.caps(L), 0, 0, 0, [-252, -30, -10], 9);
    add('brackets', two(x => { const g = new T.Group; put(g, D.bracket(tp), x * 199.2, 0, 0); return g; }), 0, 0, 0, [-199.2, -60, 9], 12);
    add('thumbs', two(x => { const g = new T.Group; put(g, D.thumb(), x * 199.2, 0, 66); return g; }), 0, 0, 0, [-199.2, 10, 66], 10);
    add('hood', D.hood(), 0, 5.5, 0, [150, 270, 160]); add('glazing', D.hoodKnobs(), 0, 5.5, 0, [-61, 314, 297], 12); add('glass', D.glass(), 0, 5.5, 0, [40, 170, 160]);
    add('cloth', D.cloth(), 0, 5.5, 0, [0, 180, -22], 14, [0, .5, -1]);
    add('hoodbr', two(x => { const g = new T.Group; put(g, D.hoodBracket(), x * 91.3, 5.5, 0); return g; }), 0, 0, 0, [91.3, 272, -4], 12); add('discs', two(x => { const g = new T.Group; put(g, D.discs(), x * 91.3, 5.5, 0); return g; }), 0, 0, 0, [91.3, 212, -12], 9, [0, 0, -1]);
    add('plate', D.red(), 0, 0, 0, [0, 25, -250]); add('rods', D.rods(), 0, 0, 0, [42, -20, -90], 12); add('weights', D.weights(), 0, -43.5, -372, [30, 34, 12], 10); }
  P.backlight(k.scene); P.finish(all);
}
