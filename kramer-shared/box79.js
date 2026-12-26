/* Small Kramer MegaTOOLS box: VP-791 and VP-792. Millimetres; x right and z towards you when you look at the side with the keys.
   Positions measured in the maker's straight photo of top and both sides. Scale: the screw distance of a DVI socket is 33 mm, which gives a case of about 168 x 162 x 31 mm. */
function BOX79(k, c) {
  const s = .04, T = k.T, K = KR(k, s), { P, line, txt, GY, GI } = K, { rb, cy, bx, put, pl, flat, fr, rg, HOLE, NI } = P, all = new T.Group; k.scene.add(all);
  const f = .4545, W = 168, H = 31, D = 162, CASE = P.dark(c.color || '#1d1d21', .8, { reflectivity: .1 }), SCR = P.dark('#3d4448', .4, { reflectivity: .5 }), M = { w: 600 };
  { const g = new T.Group; put(g, rb(W, H - .6, D, 1.2, CASE, .4), 0, .3, -D / 2); put(g, bx(W - 3, .8, D - 3, P.dark('#1b1b1e', .9)), 0, -H / 2, 0);
    for (const x of [-62, 62]) for (const z of [-62, 62]) { const q = new T.Group; q.rotation.x = Math.PI / 2; put(q, cy(5.6, 3.6, P.dark('#141416', .9), { top: 5 }), 0, 0, 0); put(g, q, x, -H / 2 - .2, z); }
    /* round holes in the left side, as in the photo from above */
    const L = k.face(g, 'front', -W / 2 * s, 0, 0); for (const y of c.vents) put(L, cy(1.5, .15, HOLE), y, 5, 0);
    for (const y of c.sidescrews) put(L, cy(2.6, 1.4, SCR, { top: 2 }), y, 5, 0);
    put(all, g); k.part('case', g, { zoom: 9, at: [40 * s, H / 2 * s, 20 * s] }); }
  const U = k.face(all, 'top', 0, (H / 2 + .02) * s, 0), F = k.face(all, 'left', 0, 0, (D / 2 + .02) * s), B = k.face(all, 'right', 0, 0, (-D / 2 - .02) * s);
  /* top print, pixels of the photo */
  const X = x => (x - c.cx) * f, Y = y => (c.cy - y) * f, tt = (t, h, x, y, o) => txt(U, t, h, X(x), Y(y), o), up = (t, h, x, y, o) => { const g = new T.Group; txt(g, t, h, 0, 0, o); g.rotation.z = Math.PI; put(U, g, X(x), Y(y), 0); };
  for (const [x, y] of c.screws) put(U, K.philips(3.1, SCR), X(x), Y(y), 0);
  const tri = (x, y, inp) => { const m = P.dark('#1d2422', .5), g = flat(pl([[-2.6, -2.3], [2.6, -2.3], [0, 2.5]], .06, m)); put(U, g, X(x), Y(y), .03); if (inp) k.screens.push(S => { const on = inp.includes(S.input || 'DVI') && S.standby !== true; m.color.copy(P.C(on ? '#37d84a' : '#1d2422')); m.emissive?.copy(P.C(on ? '#1d9c2c' : '#000')); }); };
  c.back.forEach(([t, x, y]) => up(t, 3, x, y, M)); { const g = new T.Group, [x, y] = c.pol; put(g, flat(rg(1.3, .95, .05, GI)), -3.6, 0, 0); put(g, flat(rg(1.3, .95, .05, GI)), 3.6, 0, 0); put(g, flat(rg(1.5, 1.1, .05, GI)), 0, 0, 0); put(g, flat(cy(.6, .05, GI)), 0, 0, 0); for (const e of [-1, 1]) put(g, flat(bx(1, .3, .05, GI)), e * 1.8, 0, 0); put(U, g, X(x), Y(y), .03); }
  { const [x, y] = c.mega, m = tt('MegaTOOLS', 5.6, x, y, { w: 900, sx: 1.05 }); tt('®', 2, x + 42, y - 7, M); }
  put(U, K.logo(20.4), X(c.logo[0]), Y(c.logo[1]), .04); tt(c.name, 3.7, c.nx, c.ny, { w: 400, sx: 1.3 }); tt(c.model, 3.8, c.mx, c.ny, { w: 900, sx: 1.35 }); line(U, X(c.lx[0]), Y(c.ly), X(c.lx[1]), Y(c.ly), .35); tt('POWERED BY', 1.4, c.px - 24, c.ly + 11, M); tt('CALIBRE', 2.8, c.px + 12, c.ly + 10, { w: 700, sx: 1.3 });
  c.keys.forEach(([id, go, t, lx, ly, dx, dy, kx, ky]) => { tt(t, 3, lx, ly, M); put(U, flat(cy(1.3, .05, GI)), X(dx), Y(dy), .03);
    const g = new T.Group; put(g, cy(1.95, .15, HOLE), 0, 0, 0); put(g, cy(1.6, 1.7, P.dark('#86122a', .45, { reflectivity: .4 }), { top: 1.45 }), 0, 0, 0); put(F, g, (kx - c.fx) * f, (c.fy - ky) * f, 0); k.part(id, g, { zoom: 3.6, press: go }); });
  c.blank?.forEach(([x, y]) => put(F, rg(2.4, 2.2, .06, P.dark('#1a1a1c', .9)), (x - c.fx) * f, (c.fy - y) * f, 0));
  c.front.forEach(([t, x, y, tx, inp]) => { tt(t, 3, x, y, M); if (tx) tri(tx, y + c.td, inp); });
  const pt = (face, x0, y0) => (id, g, x, y) => { const p = put(face, g, (x - x0) * f, (y0 - y) * f, 0); k.part(id, g, { zoom: 5 }); return p; }, F1 = pt(F, c.fx, c.fy), B1 = pt(B, c.bx, c.by);
  const dvi = () => { const g = K.dvi(); K.posts(g, 16.5, 'nut'); return g; };
  c.bncs.forEach(([x, y]) => F1(c.bncid, P.bnc(13), x, y)); if (c.dvi) F1('dviin', dvi(), ...c.dvi);
  const [d, r, u, e, j] = c.out; B1('dviout', dvi(), ...d); B1('lan', K.rj(1, { leds: ['#b39a2a', '#6f8f3a'], ly: -4.6 }), ...r); B1('usb', K.usbb(c.usb), ...u); { const g = P.de9(); B1('rs232', g, ...e); } { const g = P.barrel(); B1('power', g, ...j); }
  P.backlight(all); P.finish(all);
}
