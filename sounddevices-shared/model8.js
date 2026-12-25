/* Case and front of the 833, 888 and Scorpio. Millimetres, 1 mm = 0.05 units; x = left to right seen from the front, y = up, front towards +z.
   The front has the same parts on all three, with 3, 4 or 6 columns of channels. Places are measured in the square-on photos in the guides.
   o: n columns, W half width of the case, FZ front panel, RZ rear, BD depth of the battery bay, fz bay floor strip end, post [x, z], half outline, inlays, name [[letter, x, z, h, wide]], ear and rear screws */
function SDModel(k, o) {
  const T = k.T, s = .05, P = HDParts(k, s), Q = SDParts(k, P, s), { rb, cy, bx, put, HOLE } = P, root = new T.Group; k.scene.add(root); root.position.z = o.shift || 0;
  const { BLK, AL, tx } = Q, INLAY = P.dark('#0e0f10', .85), D = P.dark('#0e0f10', .7), RED = k.mat('#b01c1e', { roughness: .45, metalness: .25 }), { W, FZ, RZ, BD } = o, HB = 21.35, BAY = 81.5, M = { P, Q, root, HB, RZ };
  const block = M.block = (x0, x1, y0, y1, z0, z1, m = BLK) => put(root, bx(x1 - x0, y1 - y0, z1 - z0, m), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  block(-W, W, -HB, HB, RZ + BD, FZ); for (const [a, b, id] of [[-W, -BAY, 'l'], [BAY, W, 'r']]) if (!o.ends?.includes(id)) block(a, b, -HB, HB, RZ, RZ + BD); const fz = o.fz ?? RZ; block(-BAY, BAY, 20.4, HB, fz, RZ + BD); block(-BAY, BAY, -HB, -20.4, fz, RZ + BD);
  const mir = h => [...h, ...h.slice().reverse().map(([a, b]) => [-a, b])], full = h => Q.ccw([...h, ...h.slice(1, -1).reverse().map(([a, b]) => [-a, b])]), out = Q.ccw(Q.smooth(mir(o.half), 4));
  const plate = (y, up) => { const g = k.face(root, up ? 'top' : 'bottom', 0, y * s, 0), q = up ? out : Q.ccw(out.map(([a, b]) => [a, -b])); g.add(P.pl(q, 4.2, AL, .9)); return g; };
  const TF = M.TF = plate(21.3, 1); plate(-21.3, 0);
  for (const h of o.inlays) { put(TF, P.pl(full(h), .12, HOLE, 0), 0, 0, 4.13); put(TF, P.pl(full(h).map(([a, b]) => [a * .994, b]), .12, INLAY, 0), 0, 0, 4.2); }
  for (const [t, x, z, h, w] of o.name) { const q = P.text(t, h, { color: '#e4e6e7', w: 700 }); q.scale.x = w; q.rotation.z = Math.PI; put(TF, q, x, z, 4.36); }
  for (const [x, z, r] of o.screws) { const q = P.torx(r); q.scale.z = .35; put(TF, q, x, z, 4.2); }
  for (const d of [-1, 1]) put(root, Q.post(42.6), d * o.post[0], 0, o.post[1]);
  M.cover = pts => { const e = new T.Group, c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]); e.add(P.pl(Q.ccw(pts), .1, HOLE, 0)); return [e, Q.ccw(pts.map(([a, b]) => [c[0] + (a - c[0]) * .985, c[1] + (b - c[1]) * .97]))]; };

  /* front. The numbers are places in the photo of the 833; a wider model moves the channels to the left and the rest to the right */
  const F = k.face(root, 'left', 0, 0, FZ * s), n = o.n, sh = (n - 3) * 16.95; let dx = 0; const fx = p => (p - 840.5) * .1409 + dx, fy = p => (190.5 - p) * .1532, on = (id, ob, x, y, z = 0, q = {}) => { k.part(id, ob, { zoom: 5.5, ...q }); return put(F, ob, fx(x), fy(y), z); }, lb = (t, x, y, h = 2.5, a) => tx(F, t, h, fx(x), fy(y), a);
  put(F, rb(W * 2 - .2, 42.6, .5, .8, BLK, .2), 0, 0, -.45); dx = -sh;
  for (let i = 0; i < n; i++) { const d = i * 240.5, q = (x, y) => [fx(150 + x / 2 + d), fy(y / 2)], two = n + i + 1 > 9;
    on('trim' + (i + 1), Q.trim(i), 237 + d, 87, .1, { turn: 1 }); on('trim' + (i + 1 + n), Q.trim(i + n), 237 + d, 297, .1, { turn: 1 });
    on('pfl' + (i + 1), Q.toggle(), 354 + d, 76, .1); lb(i + 1 + '', 326 + d, 76, 3); lb(i + 1 + n + '', (two ? 396 : 393) + d, 76, 3);
    on('fad' + (i + 1), Q.fader(11.2, 9.4), 311 + d, 193, .1, { turn: 1 }); on('fad' + (i + 1 + n), Q.fader(6.2, 7, 245), 383 + d, 296, .1, { turn: 1 });
    put(F, Q.ticks(12.7, 14, 4.5, 22.5, -36, 216, t => Math.abs(t - 90) < 5), fx(311 + d), fy(193)); lb('0', 311 + d, 116, 3.4); lb(i + 1 + '', 215 + d, 142, 4.6); lb(i + 1 + n + '', (two ? 308 : 311) + d, 306, 4.6);
    put(F, Q.ticks(6.7, 7.5, 9, 0, -36, 216, t => t > 96 && t < 160), fx(383 + d), fy(296));
    Q.ridge(F, [q(285, 104), q(300, 150), q(340, 195), q(395, 215), q(450, 238), q(505, 290), q(533, 360), q(532, 430), q(505, 500)]); Q.ridge(F, i ? [q(65, 104), q(50, 150), q(55, 210), q(95, 290), q(110, 370), q(120, 440), q(150, 505)] : [q(65, 104), q(45, 140), q(50, 195), q(85, 275), q(104, 360), q(108, 430)]); }
  for (const [x, y] of [[211, 228], [226, 237], [209, 244]]) put(F, cy(.85, .12, HOLE), fx(x), fy(y), .06); Q.ridge(F, [[212, 216], [196, 226], [191, 240], [199, 253], [218, 256]].map(([x, y]) => [fx(x), fy(y)])); dx = sh;
  on('rec', Q.transport(), 962, 104, .1); lb('Rec', 962, 56, 2.4); { const tri = (x, y, d) => [0, 5].forEach(o => Q.wire(F, [[-3, -7], [3, 0], [-3, 7]].map(([a, b]) => [fx(x + d * (a + o)), fy(y + b)]), .5)); tri(1013, 104, 1); tri(911, 104, -1); Q.shape2(F, [[-.75, -.85], [.85, 0], [-.75, .85]], '#9b9ea0', .75, fx(963), fy(153)); }
  on('meter', Q.oval(), 962, 190); lb('Meter', 938, 207, 2.4, 'right'); lb('Arm', 962, 225, 2.4); lb('Select', 938, 240, 2.4, 'right'); for (const x of [962, 1449]) for (const y of [213, 236]) Q.wire(F, [[fx(x), fy(y - 3)], [fx(x), fy(y + 3)]], .55);
  on('sel', Q.push(), 962, 283, .1, { turn: 1 });
  { const g = new T.Group; g.add(rb(47.6, 37.6, 2.4, 1.6, P.dark('#121315', .6), .5)); put(g, rb(45.2, 34, .2, .6, P.dark('#040405', .2)), 0, .3, 2.35); const scr = k.screen(43.6 * s, 32.7 * s, 960, (c, w, h, st) => SD8.draw(c, w, h, st.sd)); put(g, scr, 0, .3, 2.62); on('lcd', g, 1199, 167, .1, { zoom: 5 }); document.fonts?.load('16px Ubuntu').then(() => k.screens.forEach(f => f({}))); }
  [['mic', 1095, 'Mic', 1067, 'Tone', 1118], ['star', 1200, '*', 1174, '**', 1226], ['rtn', 1309, 'Rtn', 1281, 'Fav', 1335]].forEach(([id, x, a, ax, b, bxx]) => { on(id, Q.toggle(), x, 309, .1); lb(a, ax, a == '*' ? 311 : 308, 2.4, 'right'); lb(b, bxx, b == '**' ? 311 : 308, 2.4, 'left'); });
  on('power', Q.power(), 1449, 109, .1); lb('Off', 1408, 72, 2.5); lb('On', 1490, 72, 2.5); on('menu', Q.oval(), 1449, 189); lb('Menu', 1422, 208, 2.4, 'right'); lb('Take', 1450, 225, 2.4); on('hp', Q.push(), 1456, 283, .1, { turn: 1 }); Q.phones(F, fx(1397), fy(305), 4.4);

  /* a side face with places given in pixels of its photo: cx, cy = centre, e and f = mm per pixel */
  M.side = (face, x, cx, cyy, e, f = e) => { const g = k.face(root, face, x * s, 0, 0), X = p => (p - cx) * e, Y = p => (cyy - p) * f; return { g, X, Y, part: (id, ob, x, y, q = {}) => { k.part(id, ob, { zoom: 5.5, ...q }); return put(g, ob, X(x), Y(y), .02); }, text: (t, x, y, h = 2.7, a) => tx(g, t, h, X(x), Y(y), a), wire: (p, w) => Q.wire(g, p.map(([x, y]) => [X(x), Y(y)]), w), screw: (x, y, r = 2) => put(g, Q.screw(r), X(x), Y(y), 0), phones: (x, y, h) => Q.phones(g, X(x), Y(y), h), volt: (x, y, w) => { const a = X(x), b = Y(y); Q.wire(g, [[a - w / 2, b], [a + w / 2, b]], .4); for (const d of [-1, 0, 1]) Q.wire(g, [[a + d * w * .37 - w * .11, b - .85], [a + d * w * .37 + w * .11, b - .85]], .4); } }; };
  /* card door, open as in the photo; x = middle on the right side */
  M.door = (R, x) => { const d = new T.Group, m = P.dark('#121315', .55); for (const a of [-22.6, 22.6]) put(d, rb(4.8, 5.9, 5, .8, AL, .3), x + a, 24.2, 0); put(d, rb(41, 5.4, 4.4, 1, m, .3), x + .3, 21.8, 0); put(d, rb(40.5, 6.6, 17, 1.2, m, .5), x, 28, 1); put(d, rb(31, .5, 14, .2, P.dark('#202124', .5)), x + .3, 24.6, 3); const c = new T.Group; c.add(cy(2.9, .8, k.mat('#8f9294', { metalness: .85, roughness: .35 }))); put(c, cy(1.7, .1, HOLE, { seg: 6 }), 0, 0, .8); put(d, c, x + 16, 29, 18); put(R.g, d, 0, 0, -.4); k.part('door', d, { zoom: 6.5 }); };
  /* battery bay, seen from behind; X on this face runs from the BATT2 side */
  { const B = k.face(root, 'right', 0, 0, (RZ + BD) * s), FL = P.dark('#111214', .8), at = -40.3, b = new T.Group; put(B, bx(162.8, 40.8, .1, FL), 0, 0, .05); b.add(bx(80, 39, .1, FL)); for (const y of [16.8, -16.8]) put(b, Q.pinz(), -74 - at, y, 6); const t = P.text('BATT2', 4.4, { color: '#2e3033', w: 700 }); t.rotation.z = Math.PI / 2; put(b, t, -65.3 - at, 0, .2); for (const x of [-52, -15.6]) for (const y of [18.3, -17.8]) put(b, rb(8, 3.6, 3, .8, P.dark('#1b1c1e', .7), .3), x - at, y, 0); put(B, b, at, 0, .1); k.part('bat2', b, { zoom: 8 });
    const q = Q.npf(71.5, 39, 21); put(B, q, 43.3, 0, .2); k.part('bat1', q, { zoom: 8 }); const l = new T.Group; l.add(rb(13.7, 8.6, 4, .8, RED, .4)); put(l, rb(9.4, 1.6, .8, .3, RED), 0, .4, 4); put(B, l, 0, -20.5, o.latch ?? BD - 2.4); k.part('latch', l, { zoom: 5.5 }); }
  M.E = k.face(root, 'right', 0, 0, RZ * s); for (const [x, y] of o.back || []) put(M.E, Q.screw(2.2), x, y, 0);
  M.end = () => { P.backlight(root); P.finish(root); }; return M;
}
