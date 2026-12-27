/* 3D models of the CueScript CSSC hand controller and CSFSC foot controller. Millimetres.
   The maker gives no sizes. They are worked out from the maker's photos and the pictures on p. 1 of Controllers.pdf, with the XLR and USB sockets as ruler (tools/fit.py; errors up to about 7 image pixels on the parts, more at the edges).
   The top plate slopes: ctlTop gives a group with x to the user's right, y towards the rear, z out of the plate; a point is (u, -v), v = distance from the rear edge. */
function ctlKit(k, s, H, L) {
  const T = k.T, P = HDParts(k, s), all = new T.Group; k.scene.add(all); all.position.set(0, -H / 2 * s, 0); const zr = -L * .48;
  const { bx, rg, cy, rb, put, pl, HOLE } = P, INK = '#eceeed';
  const top = th => { const g = new T.Group; g.position.set(0, H * s, zr * s); g.rotation.x = th - Math.PI / 2; all.add(g); return g; };
  const wedge = (w, pts, m, b) => { const o = pl(pts.map(([z, y]) => [-(z + zr), y]), w, m, b), g = new T.Group; g.add(o); g.rotation.y = Math.PI / 2; put(all, g, -w / 2, 0, 0); return g; };
  const rj11 = () => { const g = new T.Group; g.add(rb(13, 13, .5, .5, P.dark('#c9c5b8', .5))); put(g, bx(9.8, 7, .1, HOLE), 0, .6, .5); put(g, bx(4, 2.6, .1, HOLE), 0, -3.8, .5); for (let i = 0; i < 4; i++) put(g, bx(.5, 3, .3, P.GOLD), -1.8 + i * 1.2, 1.8, .55); return g; };
  const usb = () => { const g = new T.Group; g.add(P.holed(P.shape(P.rr(12.6, 12.6, .6)), [P.rr(9.4, 10, .6).reverse()], .8, P.CHR, .12)); g.add(bx(9.6, 10.2, .1, HOLE)); const B = P.dark('#1c5fc0', .45); put(g, rb(9, 2.6, .5, .3, B), 0, 3.4, .1); put(g, rb(5.6, 4.6, .7, .4, B), 0, -1.4, .1); return g; };
  const scr = (g, m, l) => { for (const [x, y] of l) { const h = new T.Group; h.add(cy(2.7, .7, P.dark('#53585a', .4), { top: 2.2 })); put(h, bx(2.4, .6, .08, HOLE), 0, 0, .7); put(h, bx(.6, 2.4, .08, HOLE), 0, 0, .7); put(g, h, x, y); } };
  const xlr = m => { const g = new T.Group; g.add(rg(12.1, 11.5, .12, HOLE)); g.add(rg(11.4, 8.6, .3, m)); g.add(cy(8.6, .1, HOLE)); for (const [x, y] of [[-4.1, 2.4], [-1.7, -.9], [2.2, -.7], [4.3, 2.8]]) put(g, cy(1.1, 1.6, P.GOLD, { top: .8 }), x, y, .1); put(g, bx(1.6, 1.6, .6, P.CHR), 0, -6.6, .1); scr(g, m, [[-10.4, 9.8], [10.6, -10]]); return g; };
  const bnc = () => { const g = new T.Group; g.add(cy(8.6, .5, P.NI)); put(g, P.bnc(17), 0, 0, .4); return g; };
  const tx = (g, t, x, y, h, z = .1, o = {}) => put(g, P.text(t, h, { color: INK, w: 500, ...o }), x, y, z);
  return { T, P, all, zr, top, wedge, rj11, usb, xlr, scr, bnc, tx, rear: z => k.face(all, 'right', 0, 0, (zr + z) * s) };
}
const ctlPurple = k => k.mat('#7a1688', { metalness: .35, roughness: .38 });
function CSSC(k) {
  const s = .045, H = 82, L = 200, th = .32, K = ctlKit(k, s, H, L), { T, P, all, tx } = K, { cy, rg, bx, rb, put, pl, HOLE } = P, BODY = P.dark('#303335', .6), PL = P.dark('#0e0f10', .5), W = 166;
  K.wedge(148, [[8, 3], [137, 3], [137, 28], [8, 71]], BODY, 1.4);
  const g = K.top(th), O = [], arc = (cx, cy, r, a, b, n) => { for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; O.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } };
  /* outline: rounded rear corners, front edge as half an ellipse */
  arc(W / 2 - 15, -15, 15, 0, Math.PI / 2, 10); arc(-W / 2 + 15, -15, 15, Math.PI / 2, Math.PI, 10); for (let i = 0; i <= 48; i++) { const t = Math.PI * (1 + i / 48); O.push([83 * Math.cos(t), -150 + 50 * Math.sin(t)]); }
  put(g, pl(O, 5.5, PL, 2.2), 0, 0, -5.5);
  const B = [['nmark', -47.4, 28.2], ['pmark', -20.4, 28.2], ['cmd1', 20.4, 28.2], ['cmd2', 47.4, 28.2], ['pstory', -20.3, 56], ['top', 20.3, 56], ['nstory', -47.4, 75], ['blank', 47.4, 75]], cap = {};
  for (const [id, x, v] of B) { const q = new T.Group, red = id == 'blank', m = red ? k.mat('#e0382c', { roughness: .45 }) : P.dark('#1a1c1e', .5), c = new T.Group, d = new T.Mesh(new T.SphereGeometry(13 * s, 36, 10, 0, Math.PI * 2, 0, .58), m); d.rotation.x = Math.PI / 2; d.position.z = -10.4 * s; c.add(d);
    q.add(rg(9.8, 7.3, .9, P.dark('#141618', .3))); q.add(cy(7.4, .15, HOLE)); put(q, c, 0, 0, .3); put(g, q, x, -v, 0); k.part(id, q, { zoom: 3.4, at: [0, 0, 2.6 * s], n: [0, .35, 1] }); cap[id] = c; }
  for (const [t, x, v] of [['Next', -47.4, 8.4], ['Marker', -47.4, 13.4], ['Previous', -20.4, 8.4], ['Marker', -20.4, 13.4], ['Command', 20.4, 8.4], ['1', 20.4, 13.4], ['Command', 47.4, 8.4], ['2', 47.4, 13.4], ['Previous Story', -51, 53.4], ['Top of Runorder', 52, 55.4], ['Next', -46.8, 87.4], ['Story', -46.8, 92.4], ['Blank', 47.6, 89.2], ['Screen', 47.6, 94.2]]) tx(g, t, x, -v, 4);
  tx(g, 'CueScript', 0, -149, 17, .1, { w: 700 });
  /* dial: 58 mm wide, 20 mm high */
  { const d = new T.Group, prof = [[0, 23], [15.6, 23], [16.4, 22.4], [18.4, 22], [22, 21.2], [25.6, 18.6], [27.8, 15], [28.8, 11], [29, 6], [29, 3.6], [28.4, 3], [0, 3]].reverse().map(([r, z]) => new T.Vector2(r * s, z * s)), m = new T.Mesh(new T.LatheGeometry(prof, 72), ctlPurple(k)); m.rotation.x = Math.PI / 2; m.material.side = T.DoubleSide; d.add(m); d.add(cy(9, 3.4, P.NI)); const mark = put(d, bx(1.2, 7, .1, P.ink('#eceeed')), 0, 9, 23.05); put(g, d, 0, -101); k.part('dial', d, { zoom: 5, at: [0, 0, 23 * s], n: [0, .3, 1] }); mark.visible = true; let a = 0; k.screens.push(S => { d.rotation.z = -(S.turn || 0); for (const i in cap) cap[i].position.z = (S.key == i ? -1 : .3) * s; }); }
  /* rear, seen from behind: x to the right */
  const r = K.rear(6.6), so = (id, o, x, y, n) => { put(r, o, x, y, .1); k.part(id, o, { zoom: 3.8, n }); };
  so('xlr', K.xlr(BODY), -49.7, 25); so('can', K.bnc(), -19.7, 19); so('rj11', K.rj11(), 2.7, 20); so('eth', P.rj45(), 29.5, 19.5); so('usb', K.usb(), 56.5, 19);
  tx(r, 'XLR 12V', -47.5, 44.5, 4.4, .5); tx(r, 'CAN Bus', -19.5, 33, 4.4); tx(r, 'RJ-11', 3.4, 33, 4.4); tx(r, 'POE', 28.8, 38.4, 4.4); tx(r, 'Ethernet', 29.8, 32.8, 4.4); tx(r, 'USB', 56.5, 33, 4.4); tx(r, 'CueScript', 26, 60, 13, .1, { w: 700 }); tx(r, 'A WAY WITH WORDS...', 16.5, 49.4, 3.6);
  for (const x of [-52, 52]) for (const z of [20, 124]) { const q = k.face(all, 'bottom', x * s, 3 * s, (K.zr + z) * s); put(q, cy(6.5, 3, P.dark('#0c0d0e', .8))); }
  P.backlight(k.scene); P.finish(all);
}
function CSFSC(k) {
  const s = .04, H = 82, L = 240, th = .3, K = ctlKit(k, s, H, L), { T, P, all, tx } = K, { cy, rg, bx, rb, put, pl, HOLE } = P, BODY = P.dark('#1f2123', .65), LOW = P.dark('#2b2e30', .65), PL = P.dark('#17191a', .62), W = 190, sl = Math.tan(th), yv = z => H - z * sl;
  K.wedge(172, [[7, 1.5], [214, 1.5], [222, 6], [7, yv(7) - 7]], LOW, 1.2);
  /* pedal: plate with a skirt that covers the upper part of the base */
  for (const e of [1, -1]) { const o = K.wedge(3, [[4, 42], [216, 9.5], [224, yv(224) - 2.6], [4, yv(4) - 2.6]], BODY, .5); o.position.x = (e * 88.5 - 1.5) * s; }
  const g = K.top(th), sx = 66.5, sv = 115, ins = P.rr(29, 113, 14.4, sx, -sv);
  put(g, P.holed(P.shape(P.rr(W, L, 10, 0, -L / 2)), [ins.slice().reverse()], 2.5, PL, .5), 0, 0, -2.5); put(g, bx(32, 116, .3, HOLE), sx, -sv, -2.9);
  /* raised grip in the plate, drawn plain */
  { const q = new T.Group, el = (a, b) => { const o = []; for (let i = 0; i < 56; i++) { const t = i / 56 * Math.PI * 2; o.push([a * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** .8, b * Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** .8]); } return o; }; q.add(P.holed(P.shape(el(50, 41)), [el(48.6, 39.6).reverse()], .15, HOLE, 0)); put(q, pl(el(35.5, 30), .8, PL, .4)); [[-39, 4.5, 83], [-45.3, 9, 94.5], [-39.3, 5.5, 102.5]].forEach(([a, b], i) => put(q, rb(48 - (i == 1 ? 0 : 5), 3.4, .1, 1.6, HOLE), (a + b) / 2 + 18.5, [11, 0, -11][i], 1.25)); put(g, q, -20, -100); k.part('pedal', q, { zoom: 8, at: [0, 0, 1.4 * s], n: [0, .3, 1] }); k.screens.push(S => { g.position.y = (H - (S.press ? 3 : 0)) * s; }); }
  const PU = ctlPurple(k); put(g, pl(P.rr(25.6, 108, 12.7), 4, PU, .8), sx, -sv, -2.6);
  { const q = new T.Group, led = cy(2.3, .9, k.mat('#c9ced1', { metalness: .3, roughness: .3 }), { top: 1.7 }), lit = P.flat(cy(2.45, 1, P.C('#fff').isColor ? new T.MeshBasicMaterial({ color: '#ff3a2c', transparent: true, opacity: 0 }) : HOLE, { top: 1.8 })); q.add(rg(3, 2.3, .3, P.CHR)); q.add(led); q.add(lit); put(g, q, sx, -69, 1.4); k.part('led', q, { zoom: 3.4, n: [0, .3, 1] }); lit.userData.ink = true; k.screens.push(S => { lit.visible = S.led != null && S.led > 0; lit.material.opacity = .25 + .75 * (S.led || 0) / 100; }); }
  { const q = new T.Group, m = cy(7.6, 8.6, PU, { top: 7.2, seg: 40 }); q.add(rg(8, 7.5, .1, HOLE)); q.add(m); put(g, q, sx, -105, 1.4); k.part('rev', q, { zoom: 4, at: [0, 0, 8.8 * s], n: [0, .3, 1] }); k.screens.push(S => { m.position.z = (S.key == 'rev' ? -1.6 : 0) * s; }); }
  tx(g, 'reverse', sx, -89.6, 3.8, 1.5); { const t = P.text('CueScript', 8, { color: '#eceeed', w: 700 }); t.rotation.z = Math.PI / 2; put(g, t, sx, -142, 1.5); }
  /* skirt at the rear, higher at the locking Ethernet socket. x to the right, seen from behind */
  const b = K.rear(4), y0 = 42, y1 = yv(4) - 2.8; put(b, pl([[-90, y1], [90, y1], [90, y0], [-20, y0], [-20, 50], [-24, 54.6], [-28, 55.6], [-74, 55.6], [-78, 54.6], [-81.5, 50], [-81.5, y0], [-90, y0]], 3, BODY, .4), 0, 0, -3);
  const r = K.rear(6), so = (id, o, x, y, n) => { put(r, o, x, y, .1); k.part(id, o, { zoom: 4.2, n }); };
  { const e = new T.Group; put(e, rg(12, 9.9, 1.6, P.CHR), 0, 0, .3); put(e, cy(9.9, .3, HOLE), 0, 0, .3); put(e, rb(13.4, 11, .5, .4, P.dark('#0d0e10', .4)), 0, -1, .6); put(e, bx(9.6, 6.8, .1, HOLE), 0, -1, 1.15); for (let i = 0; i < 8; i++) put(e, bx(.5, 2.6, .2, P.GOLD), -3.5 + i, 1.2, 1.2); put(e, rb(12.6, 5.4, 1.8, 1.8, P.NI), 0, 11.6, .5); K.scr(e, 0, [[-11, 9.6], [10.8, -10.8]]); for (const x of [-8.6, 8.6]) put(e, cy(1, .3, P.dark('#3d4a3a', .4)), x, 13, .3); so('eth', e, -66.8, 18.6); }
  so('xlr', K.xlr(LOW), -33.7, 18); so('can', K.bnc(), -4, 14.6); so('rj11', K.rj11(), 17.8, 13.4); so('usb', K.usb(), 69, 12.8);
  tx(r, 'PoE', -66.8, 45, 4); tx(r, 'Ethernet', -66.8, 39.4, 4); tx(r, 'XLR 12V', -33, 36.6, 4); tx(r, 'CAN Bus', -4, 27.4, 4); tx(r, 'RJ-11', 17.8, 27.4, 4); tx(r, 'USB', 69, 27.4, 4);
  for (const [sd, e] of [['rear', 1], ['front', -1]]) { const q = k.face(all, sd, e * 90 * s, 9.6 * s, (K.zr + 220) * s), h = new T.Group; h.add(cy(4, 1.6, P.NI, { top: 3.4 })); put(h, cy(1.6, .1, HOLE), 0, 0, 1.6); q.add(h); k.part('hinge', h, { zoom: 5 }); }
  P.backlight(k.scene); P.finish(all);
}
