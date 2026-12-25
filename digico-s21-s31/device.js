/* DiGiCo S21 and S31: 3D models and the Guide() call. Text is in content.js, touch screens in dsui.js. Scale: 1/75 unit per mm.
   Positions: DiGiCo's scale drawings (S21 Data Sheet p. 4, S31 brochure p. 7), measured in the units of the top drawing (Q = 0.4061 mm).
   Colours and shapes: labelled photos in the S-Series brochure, p. 18 to 21. d = mm from the front edge, h = mm above the floor. */
{
const U = 1 / 75, Q = .4061, BODY = { s21: 691, s31: 951 }, zOf = d => (293 - d) * U;
function build(k, id) {
  const b = BehringerParts(k, U, .4), { S, pl, metal, T } = b, scene = k.scene, FONT = b.FONT; b.light();
  const B3 = id == 's31', BW = BODY[id], W = BW + 72, EX = B3 ? 260 / Q : 0, BANKS = B3 ? [282, 923.5, 1565] : [282, 923.5], NB = BANKS.length, st0 = { ...DS.start, mdl: id };
  const add = (m, p = scene) => { m.castShadow = m.receiveShadow = true; p.add(m); return m; };
  const SIL = metal('#625f57', .46, .5), GRV = pl('#101011'), PN = '#1f2022', CHK = pl('#26272b'), BASE = '#35383c';

  /* ================= body: side outlines [d, h] pulled along x ================= */
  const slab = (pts, x0, x1, m, v = 0) => { const s = new T.Shape(pts.map(([d, h]) => new T.Vector2(d * U, h * U))), e = new T.Mesh(new T.ExtrudeGeometry(s, { depth: (x1 - x0 - 2 * v) * U, bevelEnabled: v > 0, bevelSize: v * U, bevelThickness: v * U, bevelOffset: -v * U, bevelSegments: 4 }), m); e.rotation.y = Math.PI / 2; e.position.set((x0 + v) * U, 0, 293 * U); return add(e); };
  const px = a => a.map(([x, y]) => [(x - 122) * .4406, (832 - y) * .441]);
  const SIDE = px([[150, 738], [122, 720], [113, 700], [118, 680], [128, 668], [190, 628], [205, 622], [828, 578], [1216, 252], [1216, 210], [1225, 195], [1275, 163], [1300, 158], [1395, 158], [1420, 165], [1450, 205], [1458, 218], [1458, 292], [975, 695], [945, 710]]);
  for (const s of [-1, 1]) { const a = s * BW / 2, m = s * (BW / 2 + 7), e = s * W / 2; slab(SIDE, Math.min(a, m), Math.max(a, m), SIL); slab(SIDE, Math.min(m, e), Math.max(m, e), CHK, 5); }
  const HX = BW / 2;
  slab([[61.7, 44], [67.4, 6.2], [528.7, 6.2], [528.7, 190], [578, 262], [560, 270], [505, 262], [312, 106], [52, 88], [40, 60]], -HX, HX, pl(BASE));
  /* front nose: silver, with the black grooves of the drawing */
  slab([[52.4, 92], [30, 90.4], [14, 80], [4, 68], [0, 60], [4, 50], [14, 43], [52, 42]], -HX, HX, SIL);
  { const top = d => d < 14 ? 68 + (d - 4) * 1.2 : d < 30 ? 80 + (d - 14) * .65 : 90.4 + (d - 30) * .0714;
    for (const [y0, y1] of [[1555, 1568], [1588, 1602], [1617, 1628]]) { const d0 = (1666 - y1) * Q, d1 = (1666 - y0) * Q; slab([[d0, top(d0) + .25], [d1, top(d1) + .25], [d1, top(d1) - 1], [d0, top(d0) - 1]], -HX, HX, GRV); } }
  /* silver bar between the two panels, hood with light bar */
  slab([[310, 112.6], [317.6, 113.4], [322, 117], [322, 108], [310, 106]], -HX, HX, SIL);
  slab([[484, 272], [489, 281], [508, 294], [520, 297], [560, 297], [574, 292], [587, 274], [587, 264], [574, 262], [500, 268], [492, 270]], -HX, HX, SIL);
  slab([[489, 271], [512, 271], [512, 262], [491, 262]], -HX, HX, pl('#0f0f10'));
  slab([[487, 263], [512, 266], [512, 258], [489, 257]], -HX, HX, SIL);
  { const n = 8, pts = Array.from({ length: n }, (_, i) => -HX + BW * (i + .5) / n), g = new T.Group(); scene.add(g);
    for (const x of pts) { const m = new T.Mesh(new T.SphereGeometry(2.1 * U, 12, 8), new T.MeshBasicMaterial({ color: '#fff', toneMapped: false })); m.scale.x = 1.9; m.position.set(x * U, 267 * U, zOf(488.6)); g.add(m); } k.part('lightbar', g, { press: 0, zoom: 8, n: [0, .2, .98], az: 0 }); }
  for (const x of B3 ? [-1, 0, 1] : [-1, 0, 1]) for (const d of [81, 309, 490]) { const f = add(b.cyl(8, 6.4, pl('#0b0b0b'), 7)); f.rotation.x = Math.PI / 2; f.position.set(x * (BW / 2 - 40) * U, 0, zOf(d)); }

  /* ================= working planes ================= */
  const plane = (d, h, a) => { const g = new T.Group(); g.position.set(0, h * U, zOf(d)); g.rotation.x = (a - 90) * Math.PI / 180; scene.add(g); return g; };
  const LH = 258.5, UH = 224.8, LG = plane(181.2, 103.2, 4), UG = plane(403.7, 185.2, 40), nA = a => [0, Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
  add(b.box(BW, LH, 3, pl(PN)), LG).position.z = -3 * U; add(b.box(BW, UH, 3, pl('#121214')), UG).position.z = -3 * U;
  const L = b.panel(LG, 'left', BW, LH, Q, 0, 0, .1), P = b.panel(UG, 'left', BW, UH, Q, 0, 0, .1);
  const l = (x, y) => [x - 140, (y - 902) * LH / Q / 635], u = (x, y) => [x - 140, (y - 460) * .5301 / Q];
  const OL = { zoom: 6, press: 1, n: nA(4), az: 0 }, OU = { zoom: 6, press: 0, n: nA(40), az: 0 };
  const lo = (i, xy, ls, o) => L.many(i, xy.map(a => l(...a)), ls, { ...OL, ...o }), up = (i, xy, ls, o) => P.many(i, xy.map(a => u(...a)), ls, { ...OU, ...o });
  const sx = BANKS.flatMap(x0 => Array.from({ length: 10 }, (_, i) => x0 + 53.45 * i)), R = x => x + EX;

  /* ---- keys: black frame, soft cap ---- */
  const RUB = '#17181a', CAP = '#4a4d50';
  const sq = (c = CAP) => [S(b.rbox(14.4, 12.2, 2.2, 1.4, pl(RUB), .4)), { ...S(b.rbox(12, 9.6, 1, .8, pl(c), .3), 2), flat: 1 }];
  const triP = r => Array.from({ length: 3 }, (_, i) => [Math.cos(i * 2 * Math.PI / 3) * r, Math.sin(i * 2 * Math.PI / 3) * r]);
  const rnd = (pts, r) => { const s = new T.Shape(), n = pts.length, V = i => new T.Vector2(...pts[(i + n) % n].map(v => v * U)); for (let i = 0; i < n; i++) { const p = V(i), a = p.clone().add(V(i - 1).sub(p).setLength(r * U)), c = p.clone().add(V(i + 1).sub(p).setLength(r * U)); s[i ? 'lineTo' : 'moveTo'](a.x, a.y); s.quadraticCurveTo(p.x, p.y, c.x, c.y); } s.closePath(); return s; };
  const tri = (rot, c = CAP) => { const a = [S(b.extrude(rnd(triP(11.4), 3), 2.4, pl(RUB), .3)), { ...S(b.extrude(rnd(triP(8.4), 1.6), .9, pl(c), .2), 2.2), flat: 1 }]; a.forEach(m => m.geo.rotateZ(rot)); return a; };
  const DN = -Math.PI / 2, UP = Math.PI / 2, LF = Math.PI, RT = 0;
  const glow = (i, x, y, c, shape) => { const m = new T.Mesh(shape, new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false })); m.userData.ink = 1; m.userData.part = i; L.put(m, ...l(x, y), 3.35); };
  const triG = rot => new T.ShapeGeometry(rnd(triP(7.8), 1.4)).rotateZ(rot), sqG = () => new T.PlaneGeometry(11 * U, 8.6 * U);

  /* ---- fader: slot, two screws, silver saddle ---- */
  const cap = () => { const g = new T.ExtrudeGeometry(b.shape([[-12, 0], [12, 0], [12, 7.6], [10.6, 9.6], [4.4, 6.4], [1, 5.6], [.4, 7.6], [-.4, 7.6], [-1, 5.6], [-4.4, 6.4], [-10.6, 9.6], [-12, 7.6]]), { depth: 11.2 * U, bevelEnabled: false }); g.applyMatrix4(new T.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); g.translate(-5.6 * U, 0, 3 * U); return [{ geo: g, mat: metal('#6d7073', .42, .55) }, S(b.box(1.4, 9, 3, pl('#0c0c0c')))]; };
  const slot = y => ({ ...S(b.box(3, (1398 - 1127) * Q, .12, pl('#020202')), .02), flat: 1 });
  const SC = [[10, 1146], [5, 1175], [0, 1203], [5, 1235], [10, 1263], [20, 1293], [30, 1320], [40, 1350], [50, 1369], [60, 1382], ['∞', 1392]];

  /* ================= lower panel ================= */
  L.print(0, 0, BW / Q, LH / Q, PN, (g, q) => {
    const Y = y => l(0, y)[1], X = x => x - 140, box = (x0, y0, x1, y1) => { q.W = '#8b8e91'; q.line(X(x0), Y(y0), X(x1), Y(y1), 7, 1.7); };
    BANKS.forEach(x0 => { box(x0 - 27, 975, x0 + 509, 1447); for (let i = 1; i < 10; i++) q.wire([[X(x0 - 26.7 + 53.45 * i), Y(975)], [X(x0 - 26.7 + 53.45 * i), Y(1447)]], 1.5, '#7d8083'); }); box(R(1672), 1026, R(1727), 1447);
    for (const x of [...sx, R(1699)]) SC.forEach(([a, y]) => { q.wire([[X(x - 19), Y(y) + 5.5], [X(x - 6), Y(y) + 5.5]], 1.3, '#9a9da0'); q.t(a === 0 ? '0 ▸' : a, X(x - 13.500), Y(y), 5.8, '#c9cbcd'); });
    const cx = R(1565) - 140, W = '#e4e6e8'; g.fillStyle = g.strokeStyle = W; g.lineJoin = 'round'; const pt = (a, x, y) => { g.beginPath(); a.forEach(([p, r], i) => g[i ? 'lineTo' : 'moveTo'](q.X(x + p), q.Y(y + r))); g.closePath(); };
    const y1 = Y(1199); for (const o of [7, 0, -7]) { pt([[-15, o], [0, o - 7], [15, o], [0, o + 7]], cx, y1); g.fillStyle = W; g.fill(); g.strokeStyle = PN; g.lineWidth = 2 * q.s; g.stroke(); }
    const y2 = Y(1252); for (const [a, c] of [[0, -6.4], [0, 6.4], [-12.500, 0], [12.500, 0]]) { pt([[-11, 0], [0, -5.6], [11, 0], [0, 5.6]], cx + a, y2 + c); g.fillStyle = W; g.fill(); }
    { const x = R(1565) - 140, y = Y(1001); q.W = W; q.line(x - 18, y - 11, x + 2, y + 11, 3, 2); g.lineWidth = 2 * q.s; g.strokeStyle = W; g.beginPath(); g.arc(q.X(x - 8), q.Y(y - 4), 4 * q.s, 0, 7); g.stroke(); q.line(x - 14, y + 3, x - 2, y + 8, 1, 1.6); q.wire([[x + 6, y - 9], [x + 6, y + 9]], 2, W); q.line(x + 10, y - 6, x + 19, y + 7, 3, 2); }
  }, 11);
  const bankOf = i => sx;
  lo('f-solo', sx.map(x => [x, 1001]), tri(DN)); lo('f-mute', sx.map(x => [x, 1053]), sq());
  lo('f-fader', sx.map(x => [x, 1263]), [slot()], { press: 0 }); lo('f-fader', sx.map(x => [x, 1384]), cap(), { press: 0 });
  lo('m-mute', [[R(1699), 1053]], sq()); lo('m-fader', [[R(1699), 1263]], [slot()], { press: 0 }); lo('m-fader', [[R(1699), 1384]], cap(), { press: 0 });
  lo('snprev', [[R(1511), 1001]], tri(LF, '#d2323a')); glow('snprev', R(1511), 1001, '#ff3038', triG(LF)); lo('snnext', [[R(1618), 1001]], tri(RT, '#1f55e8')); glow('snnext', R(1618), 1001, '#1a4cff', triG(RT));
  lo('layup', [[R(1565), 1146]], tri(UP, '#9aa0a5')); lo('laydn', [[R(1565), 1306]], tri(DN, '#9aa0a5')); glow('laydn', R(1565), 1306, '#b9dcf5', triG(DN)); lo('spill', [[R(1512), 1199]], sq('#2a49d0')); lo('over', [[R(1512), 1252]], sq('#7f8f9c'));
  L.screws([...sx, R(1699)].flatMap(x => [l(x, 1114), l(x, 1419)]), 3.4, '#56585b'); L.screws([276, 751, 1229, 1705, ...(B3 ? [1705 + EX] : [])].map(x => l(x, 1518)), 3.4, '#56585b');

  /* ================= upper panel ================= */
  const MY = [562, 603, 644, 685, 726, 767], MX = i => R(i % 2 ? 1565 : 1512), SCRX = [523.5, 1164.5, 1805.5].slice(0, NB);
  P.print(0, 0, BW / Q, UH / Q, '#111113', (g, q) => {
    const Y = y => u(0, y)[1], X = x => x - 140, ln = '#8f9295';
    sx.forEach(x => q.wire([[X(x), Y(787)], [X(x), Y(838)]], 1.4, ln)); MY.forEach((y, i) => q.wire([[X(R(1434)), Y(y)], [X(MX(i)), Y(y)]], 1.4, ln));
    q.t('DiGiCo', X(300), Y(503), 13, '#d5d7d9'); q.t(id.toUpperCase(), X(R(1645)), Y(513), 13, '#e6e8ea'); q.usb(X(210), Y(576), 8, '#cfd1d3');
    [0, 10, 20, 30, 40, 50, 60].forEach((v, i) => q.t(v, X(R(1699)), Y(558 + i * 34.7), 5, '#aeb1b4'));
  }, 11);
  up('usbtop', [[210, 540]], b.usbA(1), { press: 0 });
  SCRX.forEach((x, i) => { const p = i == NB - 1 ? 'scrR' : 'scrL', f = u(x, 657.5); P.many(p, [f], [{ ...S(b.rbox(226, 144, 1.6, 4, metal('#808386', .45, .6), .5)), flat: 1 }, { ...S(b.rbox(222, 140, 1.8, 2.5, pl('#050506'), .1)), flat: 1 }], { ...OU, zoom: 7 });
    const s = k.screen(219 * U, 137 * U, 1280, (g, w, h, q) => { const z = { ...st0, ...q, mdl: id }; p == 'scrR' ? DS.right(g, w, h, z) : DS.left(g, w, h, z, i); }); s.userData.part = p; P.put(s, ...f, 2.2); });
  /* chrome knobs with a light ring */
  const knob = () => { const n = 9, sh = (r, t) => { const s = new T.Shape(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, c = r - t * Math.pow(Math.max(0, Math.cos(a * n)), 3), x = Math.cos(a) * c * U, y = Math.sin(a) * c * U; s[i ? 'lineTo' : 'moveTo'](x, y); } return s; }; return [S(b.cyl(6.6, 5, metal('#5a5c5e', .3), 6)), { geo: new T.ExtrudeGeometry(sh(6.3, 1), { depth: 14 * U, bevelEnabled: true, bevelSize: .8 * U, bevelThickness: 1.4 * U, bevelSegments: 3 }).translate(0, 0, 4 * U), mat: metal('#74787b', .28, .85) }]; };
  const ringG = new T.RingGeometry(8.5 * U, 10 * U, 40), rings = (i, xy, mat) => xy.forEach(a => { const m = new T.Mesh(ringG, mat); m.userData.ink = 1; m.userData.part = i; P.put(m, ...u(...a), .35); });
  const RM = Array.from({ length: 7 }, () => new T.MeshBasicMaterial({ toneMapped: false, color: '#111' }));
  const paint = s => { const z = { ...st0, ...s, mdl: id }, c = [...DS.master(z), DS.rings(z)]; RM.forEach((m, i) => { m.color.copy(b.lin(c[i] || '#1d1d1f')); }); }; paint({}); k.screens.push(paint);
  up('knobs', sx.map(x => [x, 850]), knob()); rings('knobs', sx.map(x => [x, 850]), RM[6]); up('mknobs', MY.map((y, i) => [MX(i), y]), knob()); MY.forEach((y, i) => rings('mknobs', [[MX(i), y]], RM[i]));
  up('phknob', [[R(1699), 850]], knob());
  { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.strokeStyle = '#35e23f'; g.fillStyle = '#35e23f'; g.lineWidth = 7; g.beginPath(); g.arc(48, 52, 30, Math.PI, 0); g.stroke(); g.fillRect(12, 50, 13, 28); g.fillRect(71, 50, 13, 28); const m = new T.Mesh(new T.PlaneGeometry(11 * U, 11 * U), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, toneMapped: false })); m.userData.ink = 1; m.userData.part = 'phknob'; P.put(m, ...u(R(1654), 850), .4); }
  { const ys = Array.from({ length: 24 }, (_, i) => 553 + i * 221 / 23), col = i => i < 4 ? '#6e4a44' : i < 9 ? '#7d5524' : i < 21 ? '#2c6b33' : '#24489a'; for (let i = 0; i < 24; i++) up('meters', [[R(1683), ys[i]], [R(1715), ys[i]]], [{ ...S(b.box(4.4, 3.3, .3, pl(col(i)))), flat: 1 }], { zoom: 6 }); }
  P.screws([276, 751, 1229, 1705, ...(B3 ? [1705 + EX] : [])].map(x => u(x, 472)), 3.4, '#56585b');

  /* ================= front of the base: vents and headphone sockets ================= */
  const holeSet = (n, m, dx, dy, r, c = '#040404') => { const o = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) o.push([(i + (j % 2) / 2 - n / 2) * dx, ((m - 1) / 2 - j) * dy]); return { ...S({ geometry: b.join(o.map(([x, y]) => new T.CircleGeometry(r * U, 8).translate(x * U, y * U, 0))), material: pl(c) }), flat: 1 }; };
  { const g = plane(64.4, 25.1, 0); g.rotation.x = 8.6 * Math.PI / 180; g.position.z = zOf(64.2); const f = b.panel(g, 'left', BW, 36, 1, 0, 0, .1), FO = { zoom: 5, press: 0, n: [0, .1, .99], az: 0 }; f.many(null, [[(BW - 90) / 2 - 4, 18]], [holeSet(Math.floor((BW - 130) / 7.4), 4, 7.4, 5.2, 1.9)]);
    f.many('phones', [[BW - 58, 19]], b.trs(), FO); f.many('phones', [[BW - 32, 19]], [S(b.cyl(4, 1, metal('#b9bdbf'))), { ...S(b.cyl(1.9, .1, pl('#000')), 1.02), flat: 1 }], FO); f.screws([[8, 19], [BW - 8, 19]], 2.4, '#4a4c4f'); }

  /* ================= back ================= */
  const q = .3913, hY = y => (y - 415), RP = b.panel(null, 'right', BW, 190.6, q, 0, 6 + 95.3, 0); RP.f.position.z = zOf(528.8);
  const r = (x, y) => [x - 167, hY(y)], RO = { zoom: 5, press: 0, n: [0, 0, 1] }, rs = (i, xy, ls, o) => RP.many(i, xy.map(a => r(...a)), ls, { ...RO, ...o });
  const LX = Array.from({ length: 12 }, (_, i) => 1082 + 63.9 * i);
  RP.print(0, 0, BW / q, 190.6 / q, BASE, (g, z) => {
    const t = (a, x, y, s = 9, c = z.W, al) => z.t(a, ...r(x, y), s, c, al), box = (x0, y0, x1, y1, c, rr = 3) => z.area(...r(x0, y0), ...r(x1, y1), c, rr);
    box(237, 550, 333, 777, '#141517'); box(333, 550, 511, 645, '#141517'); box(390, 556, 508, 588, '#dfe2e4', 0); t('DiGiCo', 285, 565, 12); t(id.toUpperCase(), 285, 586, 13);
    t('DiGiCo', 1090, 565, 52, '#dfe5e8'); t('UB▸MADI', 379, 694, 6.5); z.W = '#dfe2e4'; z.line(...r(446, 680), ...r(468, 693), 2, 2); z.wire([r(457, 693), r(457, 699), r(448, 699)], 0, z.W);
    z.usb(...r(677, 671), 9); [[579, 664], [570, 675], [588, 675]].forEach(a => z.dot(...r(...a), 4)); t('GPIO', 732, 641, 6.5); t('◂', 708, 646, 7); z.dot(...r(788, 640), 6); t('AES', 885, 645, 6.5);
    LX.forEach((x, i) => { t(i + 1, x - 22, 652, 7); t(i + 1, x - 25, 734, 6.5); t(i + 13, x - 25, 815, 6.5); });
  }, 6);
  RP.many(null, [[BW / q / 2, hY(485)]], [holeSet(Math.floor((BW - 70) / 7.8), 6, 7.8, 5, 2, '#060707')]);
  { const a = Math.atan2(72, 49.3), g = new T.Group(); g.position.set(0, 226 * U, zOf(553.6)); g.rotation.y = Math.PI; g.rotation.order = 'YXZ'; g.rotation.x = Math.PI / 2 - a; scene.add(g); const f = b.panel(g, 'left', BW, 86, 1, 0, 0, .2); f.put(b.box(BW, 87, 1, pl('#26282b')), BW / 2, 43, -.6); f.many(null, [[BW / 2, 38]], [holeSet(Math.floor((BW - 70) / 7.8), 6, 7.8, 5, 2, '#040404')]); f.screws([[BW * .23, 6], [BW * .5, 6], [BW * .77, 6], [6, 24], [6, 62], [BW - 6, 24], [BW - 6, 62]], 2.6, '#1a1a1c'); }
  rs('r-ac', [[285, 808]], b.iec()); rs('r-sw', [[285, 850]], b.rocker(12, 22, { rot: 1 })); rs('r-ub', [[379, 716]], b.usbB());
  rs('r-dvi', [[456, 717]], [S(b.rbox(32, 10, 2.4, 1.6, metal('#b9bdbe', .4))), { ...S(b.box(25, 6.4, .1, pl('#e2e2de')), 2.45), flat: 1 }, S(b.cyl(2.6, 5, metal('#b9bdbe')), 0, -19), S(b.cyl(2.6, 5, metal('#b9bdbe')), 0, 19)]);
  rs('r-net', [[545, 698], [612, 698]], b.ether()); rs('r-usb', [[677, 697], [677, 720]], b.usbA()); rs('r-gpo', [[732, 665]], b.trs()); rs('r-gpi', [[732, 714]], b.trs());
  const bnc = [S(b.cyl(8, 1.4, metal('#b9bdbe'), 8)), S(b.ring(6.3, 4.8, 9, metal('#d9dcdb', .25))), S(b.cyl(4.8, 6, pl('#cfd0c8'))), { ...S(b.cyl(1, .3, metal('#d8b04a')), 6), flat: 1 }]; rs('r-wcout', [[788, 667]], bnc); rs('r-wcin', [[788, 709]], bnc.map(o => ({ ...o, geo: o.geo.clone() })));
  rs('r-aesin', [[854, 698]], b.xlrF()); rs('r-aesout', [[916, 698]], b.xlrM()); rs('r-reset', [[958, 720]], [S(b.ring(2.4, 1.6, .5, pl('#111'))), { ...S(b.cyl(1.6, .2, pl('#d22a22'))), flat: 1 }], { zoom: 3 });
  [[352, 675], [680, 1003]].forEach(([a, c], i) => { const w = (c - a) * q - 1, h = 149 * q; rs('r-dmi', [[(a + c) / 2, 811]], [S(b.rbox(w, h, 1.4, 2, pl('#26282b'), .3))]); RP.many(null, [[a + 12, 768], [a + 12, 852], [c - 12, 768], [c - 12, 852]].map(p => r(...p)), [S(b.cyl(3, .8, pl('#0d0d0e'), 2.6), 1.4), { ...S(b.box(3, .7, .1, pl('#55585b')), 2.25), flat: 1 }, { ...S(b.box(.7, 3, .1, pl('#55585b')), 2.25), flat: 1 }]); });
  rs('r-line', LX.map(x => [x, 680]), b.xlrM()); rs('r-mic', [...LX.map(x => [x, 761]), ...LX.map(x => [x, 842])], b.xlrF());
  RP.screws([[8, 40], [8, 250], [8, 440], [BW / q - 8, 40], [BW / q - 8, 250], [BW / q - 8, 440]], 2.8, '#1b1c1e');
}
const v = (n, az, el, d, t) => ({ n, az, el, d, t }), VW = (id, d) => { const e = BODY[id] / 2, B3 = id == 's31', x = mm => mm * U, cl = e - 113; return { all: v('Overview', -24, 34, d, [0, 1.4, 0]), front: v('Straight on', 0, 34, d, [0, 1.5, 0]), fad: v('Faders', 0, 66, 6, [x(-e + 155), 1.3, zOf(190)]), scr: v('Screens', 0, 48, B3 ? 11 : 8, [0, 2.4, zOf(410)]), rot: v('Master rotaries', 0, 48, 4.4, [x(e - 90), 2.5, zOf(410)]), mast: v('Master keys and fader', 0, 66, 5, [x(e - 95), 1.4, zOf(190)]), jacks: v('Headphone sockets', 14, 4, 3.4, [x(e - 50), .4, zOf(64)]), rear: v('Back', 180, 8, B3 ? 14.5 : 11.5, [0, 1.6, zOf(529)]), rio: v('Digital sockets', 180, 4, 5.2, [x(e - 165), 1, zOf(529)]) }; };
const OV = (id, d) => ({ views: VW(id, d), dist: d, center: [0, 1.4, 0], modelNote: NOTE[id], unsure: UNSURE[id] });
Guide({
  title: 'DiGiCo S21', maker: 'DiGiCo', example: 'mute group', manual: MANUAL, sources: SOURCES, floor: 0, build,
  intro: 'Digital mixing console with 20 channel faders, a master fader and two touch screens. It has 24 mic and 12 line sockets on the back and two slots for DMI expansion cards.',
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap a key, knob, fader, screen or socket to read what it does. New to this console? Start with the right touch screen, then the knobs under it.' },
  groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, ...OV('s21', 14),
  models: [
    { id: 's21', n: 'S21', over: {} },
    { id: 's31', n: 'S31', over: { title: 'DiGiCo S31', intro: 'The wider S-Series console, with 30 channel faders, a master fader and three touch screens. It has the same sockets on the back as the S21, and the same software.', ...OV('s31', 18) } },
  ],
});
}
