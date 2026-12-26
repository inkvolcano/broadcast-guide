/* 3D model of the Marshall CV-RCP-100. Millimetres; the panel lies on its back: x = right, y = up, front edge towards +z.
   Size 107 x 145 x 43 mm from the quick start guide. All positions measured in Marshall's product photos (front, angled, connector side). */
function MarshallRCP100(k) {
  const T = k.T, s = .06, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, all = new T.Group; k.scene.add(all);
  const HOLE = P.HOLE, BODY = P.dark('#0d0e0f', .8), END = P.dark('#1c1e20', .75), LINE = P.dark('#030304', .95), BLK = P.dark('#0d0e0f', .6), KN = P.dark('#1b1d1f', .75), CHR = k.mat('#c9ccce', { roughness: .25, metalness: .85 }), NIC = k.mat('#c2bfb4', { roughness: .25, metalness: .8 }), W = P.ink('#f4f5f5'), INK = '#f1f3f4';
  const lathe = (p, m, g, n = 72) => { m.side = T.DoubleSide; const o = k.mesh(new T.LatheGeometry(p.map(([r, z]) => new T.Vector2(Math.max(r, .0001) * s, z * s)), n), m); o.rotation.x = Math.PI / 2; g.add(o); return o; };
  /* outline seen from the connector side: flat top and bottom, bulging sides */
  const side = i => { const o = []; for (let j = 0; j <= 24; j++) { const y = -17 + j / 24 * 34; o.push([53.5 - i - 1.9 * (y / 17) ** 2, y]); } for (let j = 1; j <= 8; j++) { const a = j / 8 * Math.PI / 2; o.push([48.9 - i + Math.cos(a) * 2.7, 17 + Math.sin(a) * (4.5 - i)]); } return o; };
  const R = side(.25), B = [...R.slice(24), ...R.slice(24).reverse().map(([x, y]) => [-x, y]), ...R.slice(0, 25).reverse().map(([x, y]) => [-x, y]), ...R.slice(24).map(([x, y]) => [-x, -y]), ...R.slice(24).reverse().map(([x, y]) => [x, -y]), ...R.slice(0, 24)];
  const b = new T.Group; put(b, pl(B, 135, BODY), 0, 0, -67.5); for (const x of [-45.8, 45.8]) for (const y of [-21.26, 21.26]) put(b, bx(.35, .06, 134.6, LINE), x, y, 0);
  k.part('body', b, { zoom: 15, at: [-40 * s, 21.5 * s, -45 * s], az: -20, el: 45 }); all.add(b);
  /* the two ends: a middle plate between four-cornered side pieces with two screws each */
  const cap = () => { const g = new T.Group, F = side(0), q = [...F, [44.2, 21.5], [44.2, -21.5], ...F.slice(25).reverse().map(([x, y]) => [x, -y])];
    for (const e of [1, -1]) { const p = e > 0 ? q : q.map(([x, y]) => [-x, y]).reverse(); g.add(pl(p, 5.4, END, .3)); for (const y of [-17.4, 17.4]) { const c = new T.Group; c.add(cy(2.35, .06, HOLE)); put(c, cy(1.95, .5, CHR, { top: 1.6 }), 0, 0, .02); for (const a of [.4, .4 + Math.PI / 2]) { const l = bx(2.1, .5, .05, HOLE); l.rotation.z = a; put(c, l, 0, 0, .52); } put(g, c, e * 48.5, y, 5.72); } }
    put(g, bx(88.8, 42, 1, LINE), 0, 0, .2); for (const y of [-19.3, 19.3]) put(g, rb(87.8, 4.3, 5, .3, END, .4), 0, y, 0); put(g, rb(87.8, 34, 4.6, .3, END, .3), 0, 0, 0); for (const y of [-17.1, 17.1]) put(g, bx(87.8, .2, .05, LINE), 0, y, 4.98); return g; };
  const FR = new T.Group; FR.position.z = 67.5 * s; FR.add(cap()); all.add(FR); const RE = new T.Group; RE.rotation.y = Math.PI; RE.position.z = -67.5 * s; RE.add(cap()); all.add(RE);
  /* front panel; photo: .1486 mm per pixel, middle of the case at 628, 545 */
  const top = k.face(all, 'top', 0, 21.27 * s, 0);
  { const g = new T.Group; g.add(rb(81.4, 55.6, .3, 3.6, LINE)); put(g, P.fr(80.8, 55, 1.1, .7, 3.4, CHR), 0, 0, .1); put(g, rb(78.8, 53, .5, 2.8, P.dark('#030407', .2)), 0, 0, .1); const q = k.screen(75.2 * s, 52 * s, 1070, (c, w, h, S) => { c.save(); c.scale(w / 1070, h / 740); RCP100.paint(c, S.lcd || {}); c.restore(); }); put(g, q, 0, 0, .66); k.part('screen', g, { zoom: 7, el: 65, az: 0 }); put(top, g, 1.2, 7.8, 0); }
  const knob = a => { const g = new T.Group, w = new T.Group; lathe([[7.6, 0], [7.6, 1], [7.1, 2.3], [5.9, 3.3]], KN, g); lathe([[5.9, 3.3], [5.35, 13], [4.9, 13.6], [0, 13.6]], KN, g); for (let i = 0; i < 24; i++) { const t = i / 24 * Math.PI * 2, r = bx(.55, .7, 9.2, KN); r.userData.ink = 0; const h = new T.Group; put(h, r, 5.55, 0, 3.4); h.rotation.z = t; g.add(h); } put(w, P.flat(bx(1.7, 5.4, .06, W)), 0, 3, 13.62); const v = bx(1.7, .12, 10, W); v.rotation.x = -.06; put(w, v, 0, 5.8, 3.5); w.rotation.z = a; g.add(w); return g; };
  for (const [id, x, a] of [['knobl', -19.7, .12], ['knobr', 19.8, .45]]) { const g = knob(a); k.part(id, g, { zoom: 5, turn: 1 }); put(top, g, x, -36, 0); }
  put(top, P.text('Marshall', 5.4, { color: INK, w: 900 }), .6, -56, .06); put(top, P.text('RCP', 3.4, { color: '#d5d8da', w: 500 }), .4, -62, .06);
  /* connector side; photo: .0911 mm per pixel, middle at 787, 548 */
  { const Z = 4.95, g = P.de9(); put(g, pl([[-7.6, 4.1], [7.6, 4.1], [8.2, 3.2], [7, -3.2], [6, -4.1], [-6, -4.1], [-7, -3.2], [-8.2, 3.2]], .5, k.mat('#c4c5c4', { roughness: .5 }), .15), 0, 0, 2.9); for (let i = 0; i < 9; i++) put(g, cy(.62, .06, HOLE), i < 5 ? -5.5 + i * 2.75 : -4.12 + (i - 5) * 2.75, i < 5 ? 1.5 : -1.4, 3.56); k.part('aux', g, { zoom: 5 }); put(RE, g, -22.2, 8.6, Z);
    const d = new T.Group, hx = cy(6.4, 2.4, NIC, { seg: 6 }); hx.rotation.z = Math.PI / 6; d.add(cy(6.3, .4, CHR)); put(d, hx, 0, 0, .3); put(d, rg(4.3, 3.1, 1.8, CHR), 0, 0, 2.7); put(d, cy(3.1, .1, HOLE), 0, 0, 2.72); put(d, cy(1.05, 1.5, CHR, { top: .8 }), 0, 0, 2.72); k.part('dc', d, { zoom: 4.5 }); put(RE, d, -22.2, -9.3, Z);
    const x = new T.Group; x.add(rb(26, 30.6, 1.8, 2.4, BLK, .4)); put(x, rg(11.6, 8.8, 1.6, BLK), 0, -.4, 1.8); put(x, cy(8.8, .2, HOLE), 0, -.4, 1.8); put(x, cy(8, 1.4, P.dark('#121314', .5)), 0, -.4, 1.8); put(x, bx(1.4, 1.5, .1, HOLE), -5.4, 5, 3.2); for (const [a, c] of [[-4.2, 0], [4.2, 0], [0, -4.2]]) { put(x, rg(1.45, 1.05, .12, P.dark('#1c1d1f', .5)), a, c - .4, 3.2); put(x, cy(1.05, .08, HOLE), a, c - .4, 3.2); }
    for (const [a, c] of [[-9.9, 12.1], [9.9, -12.1]]) { put(x, cy(2.7, .5, BLK, { top: 2.4 }), a, c, 1.8); for (const r of [.6, .6 + Math.PI / 2]) { const l = bx(3, .6, .06, HOLE); l.rotation.z = r; put(x, l, a, c, 2.3); } }
    put(x, bx(5.6, 2.4, 1.6, CHR), 0, 10.6, 1.8); put(x, rb(10.6, 6.2, 1.5, 2.8, CHR, .5), 0, 14.2, 2.6); put(x, P.text('PUSH', 2.3, { color: '#4d5154', w: 600 }), 0, 13.4, 4.7); k.part('remote', x, { zoom: 5 }); put(RE, x, 25.6, -.2, Z); }
  /* round caps on the sides: large one left, small one right */
  const sideCap = (id, e, r, h, z) => { const g = new T.Group; g.add(cy(r, h, BLK, { top: r - .5 })); put(g, cy(r - 1.6, .06, P.dark('#121314', .7)), 0, 0, h); if (id == 'usb') put(g, cy(.6, .08, HOLE), 0, 0, h + .05); k.part(id, g, { zoom: 6, az: e * 70, el: 20 }); const w = new T.Group; w.rotation.y = e * Math.PI / 2; w.position.set(e * 53 * s, 0, z * s); w.add(g); all.add(w); };
  sideCap('usb', -1, 10.3, 2, 5.9); sideCap('serial', 1, 5.8, 1.3, .7);
  /* feet: the photo of the connector side shows these two */
  for (const x of [-37, 37]) { const f = rb(9, 9, 1.3, 1, BLK, .3); f.rotation.x = Math.PI / 2; put(all, f, x, -21.2, -60); }
  P.finish(all);
}
