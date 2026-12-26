/* 3D model of the first LiveU Solo (SDI/HDMI, HDMI) and the Solo Plus. Millimetres; the unit lies with the logo up: x = left to right seen from the front panel, y = up, front panel towards +z.
   Panels measured in the straight photos on pages 10 and 11 of LiveU's Solo user guide (sides 4.25 dots per mm, front 5.4); outline from the standing photo in the data sheet. Length: 132 mm (data sheet); the Solo Plus has longer feet and measures 150 mm in the photo. */
function LiveUSolo(k, id) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group, PI = Math.PI; k.scene.add(root);
  const HD = id == 'hdmi', PL = id == 'plus', END = PL ? -75 : -57, MID = PL ? -51.5 : -49.5, FT = PL ? 33.5 : 32, INK = '#eceeee', OR = '#f0683a', lam = (c, e = '#020203') => new T.MeshLambertMaterial({ color: c, emissive: e }), ORM = lam('#d8481c', '#3a0c00'), BODY = lam('#1b1c1f'), CAP = lam('#222327'), HOLE = P.ink('#050506'), BLK = P.dark('#0a0a0b', .55), NI = P.NI, sh = P.shape;
  root.position.z = PL ? 0 : -9 * s;
  const ink = (geo, c) => { const m = k.mesh(geo, P.ink(c || INK)); m.material.side = T.DoubleSide; return P.flat(m); }, line = (pts, w, c) => { const g = new T.Group; pts.slice(1).forEach((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = ink(new T.PlaneGeometry((l + w * .6) * s, w * s), c); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(g, m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }); return g; }, dot = (r, c) => ink(new T.CircleGeometry(r * s, 28), c), arc = (x, y, r, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; }), sq = (w, h, c) => ink(new T.PlaneGeometry(w * s, h * s), c), tx = (t, h, o = {}) => P.text(t, h, { color: INK, w: 600, ...o }), poly = (p, c) => ink(new T.ShapeGeometry(sh(p)), c);
  const mir = R => [...R, ...R.slice().reverse().map(([x, y]) => [-x, y])];
  /* body: one profile along the length, with the side panels a little lower than the edges */
  put(k.face(root, 'left', 0, 0, -33 * s), P.pl(mir([[42, -21], [46.2, -20], [46.8, -18.6], [45.4, -16.8], [45.4, 16.8], [46.8, 18.6], [46.2, 20], [42, 21]]), 93, BODY, 0), 0, 0, 0);
  const plate = (z, d, m, w = 95, h = 43, r = 2.4) => put(k.face(root, 'left', 0, 0, z * s), rb(w, h, d, r, m), 0, 0, 0);
  plate(59.9, .8, ORM, 94.6, 42.6); plate(-33.7, .8, ORM, 94.6, 42.6);
  /* front cap: base, rails above and below the panel, and an ear with a slot on both sides */
  plate(60.7, 4.6, CAP); const F0 = k.face(root, 'left', 0, 0, 65.2 * s);
  for (const y of [1, -1]) put(F0, P.pl([[-46, -1.4], [46, -1.4], [46, 1.4], [-46, 1.4]], 2.2, CAP, .4), 0, y * 19.9, 0);
  const oct = (a, b, h, c) => [[-a, -h], [-a, h], [-b + c, h], [-b, h - c], [-b, -h + c], [-b + c, -h]].reverse();
  for (const sd of ['rear', 'front']) {
    const G = k.face(root, sd, (sd == 'rear' ? 1 : -1) * 39.6 * s, 0, 0), m = sd == 'rear' ? 1 : -1, fl = p => m == 1 ? p : p.map(([x, y]) => [-x, y]).reverse();
    G.add(P.holed(sh(fl(oct(61, 75, 21.5, 5.4))), [fl([[-69.2, -16.4], [-66.4, -16.4], [-66.4, 16.4], [-69.2, 16.4]].reverse()).reverse()], 7.9, CAP, .5));
    /* rear feet */
    const R = k.face(root, sd, (sd == 'rear' ? 1 : -1) * FT * s, 0, 0); R.add(P.pl(fl([[33.6, -21.5], [-END - 5.4, -21.5], [-END, -16.1], [-END, 16.1], [-END - 5.4, 21.5], [33.6, 21.5]]), 47.5 - FT, CAP, .6));
    const W = k.face(root, 'top', 0, -16.4 * s, 0); W.add(P.pl([[FT + .4, 33.6], [FT + .4, -END - .5], [PL ? 22.5 : 28, -MID], [PL ? 22.5 : 28, 33.6]].map(([x, y]) => [x * m, y])[m == 1 ? 'slice' : 'reverse'](), 32.8, CAP, 0));
    /* seam between the cap and its feet */
    const O = k.face(root, sd, (sd == 'rear' ? 1 : -1) * 47.72 * s, 0, 0); put(O, bx(.35, 41, .04, HOLE), 38 * m, 0, .02);
  }
  { const U = k.face(root, 'top', 0, -21.5 * s, 0); U.add(P.pl([[-FT - .5, 33.6], [FT + .5, 33.6], [FT + .5, -MID - 2], [FT - 6, -MID], [6 - FT, -MID], [-FT - .5, -MID - 2]].reverse(), 43, CAP, .4)); }
  /* logo side */
  const UP = k.group(k.face(root, 'top', 0, 21.05 * s, 0), 0, 0, 0); UP.rotation.z = PI; /* read from the rear, like the photo */
  for (const x of [-39, 39]) put(UP, bx(.5, 92, .04, HOLE), x, 13.5, .02);
  const lu = (h) => { const g = new T.Group; put(g, tx('Live', h, { w: 700 }), -h * .62, 0, 0); put(g, tx('U', h, { w: 700, color: OR }), h * .98, 0, 0); return g; };
  put(UP, lu(8.4), 0, 12.5, .06); put(UP, tx(PL ? 'Solo+' : 'Solo', 11, { w: 500, color: OR }), 0, -2.5, .06);
  { const g = new T.Group, d = 11.4; g.add(P.pl([[-24, d / 2], [24, d / 2], [19, -d / 2], [-19, -d / 2]].reverse(), .5, lam('#17181a'), .2)); put(g, tx(PL ? 'Solo+' : 'Solo', 5.4, { w: 500, color: OR }), 0, .5, .78); put(UP, g, 0, -34.2 - d / 2, .3); }
  const scr = (r = 2.4) => { const g = new T.Group; g.add(cy(r, .45, BLK, { top: r * .88, seg: 32 })); for (const w of [[2.4, .5], [.5, 2.4]]) put(g, bx(w[0], w[1], .1, HOLE), 0, 0, .45); return g; }, slot = (G, x, y) => put(G, rb(3.4, 2.1, .06, .55, HOLE), x, y, .02), RW = [13.9, 9.5, 5.1, .6, -3.8, -8.4, -12.8];
  /* front panel */
  const FR = k.face(root, 'left', 0, 0, 65.3 * s), fx = x => (x - 326) / 5.4, fy = y => 21.5 - (y - 388) / 5.44, fp = (n, o, x, y, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(FR, o, fx(x), fy(y), .5); };
  put(FR, rb(78.6, 37, .3, 2.6, HOLE), 0, 0, 0); put(FR, rb(77.8, 36.2, .5, 2.4, P.dark('#0c0c0e', .35)), 0, 0, 0);
  { const g = new T.Group; g.add(rb(37, 27.6, .06, .8, P.dark('#050506', .15))); put(g, k.screen(34.8 * s, 26.1 * s, 960, (c, w, h, st) => SOLO1_LCD(c, w, h, { md: id, ...(st.so1 || {}) })), 0, 0, .14); fp('lcd', g, 234, 501, { zoom: 5.4 }); }
  { const g = new T.Group, R = P.dark('#26272a', .6); g.add(cy(7.1, .1, HOLE, { seg: 60 })); put(g, cy(6.9, 1.6, R, { top: 6.6, seg: 60 }), 0, 0, .1); const d = P.pl([[0, -5.6], [5.6, 0], [0, 5.6], [-5.6, 0]], .5, P.dark('#303135', .6), .15); put(g, d, 0, 0, 1.7); put(g, rb(5.4, 5.4, .3, .4, P.dark('#1a1b1d', .6)), 0, 0, 2.1); put(g, cy(1.9, 1.9, P.dark('#37383c', .6), { top: 1.5, seg: 32 }), 0, 0, 2.35); fp('joy', g, 382, 455, { press: .03 }); }
  { const g = new T.Group; g.add(cy(5.1, .1, HOLE, { seg: 48 })); put(g, cy(4.9, 1.5, P.dark('#2c2d31', .6), { top: 4.6, seg: 48 }), 0, 0, .1); put(g, poly([[-1.1, 1.3], [1.3, 0], [-1.1, -1.3]], '#0c0c0e'), 0, 0, 1.64); fp('play', g, 387, 550, { press: .025 }); }
  put(FR, line(arc(0, 0, 1.6, .68 * PI, 2.32 * PI, 20), .42), fx(429), fy(550), .58); put(FR, line([[0, .4], [0, 2.1]], .42), fx(429), fy(550), .58);
  put(FR, lu(2.3), fx(447), fy(449), .58); put(FR, tx('Solo', 3.1, { w: 500, color: OR }), fx(499), fy(448), .58);
  const usbA = () => { const g = new T.Group; g.add(rb(14, 6.4, .06, .5, HOLE)); put(g, P.holed(sh(P.rr(13, 5.4, .4)), [P.rr(12.1, 4.5, .2).reverse()], .5, NI, .1), 0, 0, 0); put(g, bx(11, 1.9, .9, k.mat('#1f62c4', { roughness: .5 })), 0, .8, .3); for (let i = 0; i < 4; i++) put(g, bx(1.1, .1, .8, P.GOLD), -3.5 + i * 2.33, -.2, .3); return g; }, usbS = n => { const g = new T.Group; g.add(line([[-2.6, 0], [2.4, 0]], .34)); put(g, dot(.65), -2.8, 0); put(g, poly([[2.2, .6], [3.2, 0], [2.2, -.6]])); put(g, line([[-1.5, 0], [-.4, 1], [.6, 1]], .3)); put(g, line([[-.6, 0], [.4, -1], [1.2, -1]], .3)); put(g, dot(.42), .8, 1); put(g, sq(.8, .8), 1.5, -1); if (n) put(g, tx(n, 2.6), 5.2, 0); return g; };
  /* right side; the front is on the left */
  const RT = k.face(root, 'rear', 45.42 * s, 0, 0), rp = (n, o, x, y, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(RT, o, x, y, .02); }, rt = (o, x, y) => put(RT, o, x, y, .08);
  for (const y of RW.slice(0, 5)) slot(RT, -56, y);
  if (HD) for (const y of RW) for (const x of y < -6 ? [-49.6, -44.6, -39.7, -34.8, -29.9, -25, -20] : [-34.8, -29.9, -25, -20]) slot(RT, x, y); else { for (const x of [-34.6, -29.6, -24.2, -19]) for (const y of RW.slice(0, 2)) slot(RT, x, y); for (const y of RW.slice(2, 5)) slot(RT, -34.6, y); for (const x of [-49.8, -44.4, -39.2, -34.6]) for (const y of RW.slice(5)) slot(RT, x, y); slot(RT, -29.6, RW[6]); }
  put(RT, scr(), -54.9, -9.2, .02); rp('usbr', usbA(), -43.9, 11.4); rt(usbS(HD ? '2' : ''), -44, 5.4);
  { const h = P.hdmi(); h.scale.setScalar(.85); const g = new T.Group; g.add(h); rp('hdmi', g, -43.5, .9); } rt(tx('HDMI', 2.2), -48.4, -5.3);
  { const g = new T.Group; g.add(cy(.75, .06, HOLE, { seg: 20 })); put(g, rg(1.05, .75, .07, P.dark('#2a2b2e', .5)), 0, 0, 0); rp('pin', g, -42.3, -5.3, { zoom: 3.4 }); }
  { const g = new T.Group; g.add(rg(2.6, 1.8, .4, BLK)); g.add(cy(1.8, .06, HOLE, { seg: 32 })); rp('jack', g, -7, -.1, { zoom: 3.8 }); const h = new T.Group; h.add(line(arc(0, 0, 1.8, 1.08 * PI, -.08 * PI, 18), .34)); for (const d of [-1.7, 1.7]) put(h, sq(.8, 1.5), d, -1); rt(h, -7, -6.6); }
  if (!HD) {
    { const g = new T.Group; const b = P.bnc(12); b.traverse(o => { if (o.material && o.material.metalness > .5) o.material = P.GOLD; }); g.add(b); rp('sdi', g, -22.3, -2.1, { zoom: 5 }); rt(tx('SDI', 2.2), -22.3, -12.7); }
    { const g = new T.Group; g.add(rb(25.6, 9.4, .05, 1.2, HOLE)); put(g, rb(25, 8.8, .5, 1, P.dark('#1c1d20', .9)), 0, 0, .02); rp('sim', g, -3.5, 10, { zoom: 5 }); rt(tx('SIM', 2.1, { w: 500 }), 12.2, 10); }
    const card = g => line([[-1.5, 2.1], [.5, 2.1], [1.5, 1.1], [1.5, -2.1], [-1.5, -2.1], [-1.5, 2.1]], .3); rt(card(), 17.3, 11); rt(poly([[-.9, -.6], [.9, -.6], [0, .9]]), 17.3, 11); rt(card(), 21.4, 9); for (const [n, x, y] of [['1', 17.3, 7.4], ['2', 21.4, 5.4]]) { const m = tx(n, 1.8, { w: 500 }); m.rotation.z = PI / 2; rt(m, x, y); }
    { const o = [[-3.6, 1.5], [3.6, 1.5], [3.6, .1], [2.6, -1.5], [-2.6, -1.5], [-3.6, .1]], g = new T.Group; g.add(P.pl(o.map(p => [p[0] * 1.16, p[1] * 1.22]).reverse(), .06, HOLE)); put(g, P.holed(sh(o.map(p => [p[0] * 1.05, p[1] * 1.08])), [o.map(p => [p[0] * .92, p[1] * .84]).reverse()], .4, NI, .05), 0, 0, 0); put(g, bx(4.4, .7, .4, BLK), 0, .1, .2); rp('mini', g, 6.6, -.6, { zoom: 3.6 }); }
    { const g = new T.Group; g.add(rb(13.4, 3.2, .06, 1.5, P.dark('#08080a', .5))); put(g, bx(11, 1, .1, HOLE), 0, .2, .06); put(g, bx(8, .25, .05, NI), 0, -.2, .12); rp('usd', g, 4.3, -5.8, { zoom: 3.8 }); rt(tx('uSD', 2, { w: 500 }), 3.8, -10); }
  }
  /* left side; the front is on the right */
  const LF = k.face(root, 'front', -45.42 * s, 0, 0), lp = (n, o, x, y, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(LF, o, x, y, .02); }, lt = (o, x, y) => put(LF, o, x, y, .08), Y = [13.4, 8.9, 4.5, 0, -4.7, -8.9, -13.3];
  for (const x of [23.6, 28.9, 34.1]) for (const y of Y.slice(0, 5)) slot(LF, x, y); for (const x of [39.4, 44.6, 49.6]) for (const y of Y.slice(3, 5)) slot(LF, x, y); for (const y of Y.slice(0, 5)) slot(LF, 54.7, y); for (const y of Y.slice(5)) for (let i = 0; i < 9; i++) slot(LF, 8 + i * 5.17, y); put(LF, scr(), 54.3, -9.1, .02);
  { const g = new T.Group; g.add(rg(1.7, 1.25, .3, BLK)); const l = dot(1.25, '#c9c3b4'); put(g, l, 0, 0, .2); lp('led', g, -15.2, 6.7, { zoom: 3.4 }); }
  { const g = new T.Group; g.add(rg(4.3, 3, .5, BLK)); g.add(cy(3, .06, HOLE, { seg: 36 })); put(g, cy(1.05, .5, NI, { seg: 18 }), 0, 0, .06); lp('dc', g, -7.8, 6, { zoom: 4 }); lt(tx('DC IN', 2.1), -7.6, -1.4); }
  { const g = new T.Group, b = P.rj45(); b.scale.setScalar(.92); g.add(b); lp('eth', g, 12.1, 7); const q = new T.Group, d = (x, y) => put(q, sq(1.5, 1.4), x, y); d(-2, 1.5); d(2, 1.5); d(0, -1.9); q.add(line([[-2, 1], [-2, -.1], [2, -.1], [2, 1]], .3)); q.add(line([[0, -.1], [0, -1.4]], .3)); lt(q, 12.1, -3); }
  lp('usbl', usbA(), 43.4, 11.1); lt(usbS(HD ? '1' : ''), 43.4, 5);
  P.backlight(root); P.finish(root);
}
