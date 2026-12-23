/* Behringer FLOW 4V and FLOW 4VIO: 3D models and the Guide() call. Text is in content.js, screens in screens.js.
   Places: the line drawings of every side and of the bottom in the official guide (1 px = 0.1677 mm, 184 x 128 mm outside).
   Depths of the panels and knobs: worked out from Behringer's two angled photos together with those drawings. */
{
const U = 1 / 16, Q = .1677, YM = 26.25, LX = 85.2, LZ = 55.5, PX = 83.3, PZ = 49.6;
function build(k, model) {
  const b = BehringerParts(k, U), { S, pl, metal, T, lin } = b, scene = k.scene, v = model != 'io'; b.light();
  const clear = 'rgba(0,0,0,0)', W = '#dedede', RED = '#ff2f36', SK = { zoom: 5 }, shine = (c, s = '#1c1c1c', n = 24, o = {}) => new T.MeshPhongMaterial({ color: lin(c).multiplyScalar(.33), specular: s, shininess: n, ...o });
  const black = shine('#262627', '#0b0b0b', 14), panelM = shine('#222223', '#080808', 10), capM = shine('#212122', '#1d1d1d', 26), redM = shine('#f0201f', '#a05048', 46), at = (m, x, y, z) => (k.put(scene, m, x * U, y * U, z * U), m);
  /* a flat plate seen from above: points [x, z] in mm, from y0 up */
  const slab = (pts, y0, h, m, bev = .3) => { const e = b.extrude(b.shape(pts.map(([x, z]) => [x, -z])), h, m, bev); e.rotation.x = -Math.PI / 2; return at(e, 0, y0, 0); };
  const arc = (x, z, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; });
  const LR = 5.6, H = Math.PI / 2, lid = [...arc(LX - LR, LZ - LR, LR, 0, H), ...arc(-LX + LR, LZ - LR, LR, H, 2 * H), ...arc(-LX + LR, -LZ + LR, LR, 2 * H, 3 * H), ...arc(LX - LR, -LZ + LR, LR, 3 * H, 4 * H)];
  slab(lid, 48.5, 2.9, black); slab(lid, 1, 2.8, black);

  /* ---- body between the plates. The FLOW 4V has a sunken space in the rear for the antenna ---- */
  const RZ = 10, rx = p => (573 - p) * Q, ry = p => YM + (194 - p) * Q, x1 = rx(291), x0 = rx(882), i1 = rx(376), i0 = rx(813), y1 = ry(234), yi = ry(187), top = 48.5;
  at(b.box(PX * 2, 44.7, PZ * 2 - RZ, panelM), 0, 26.15, RZ / 2);
  if (!v) at(b.box(PX * 2, 44.7, RZ, panelM), 0, 26.15, -PZ + RZ / 2);
  else {
    const e = b.extrude(b.shape([[-PX, 3.8], [PX, 3.8], [PX, top], [x1, top], [x1, y1], [x0, y1], [x0, top], [-PX, top]]), RZ, panelM); at(e, 0, 0, -PZ);
    const z = -PZ, zi = -PZ + RZ - .1, quad = (a, c, d, f) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([a, c, d, f].flatMap(p => p.map(n => n * U)), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); const m = new T.Mesh(g, shine('#232324', '#080808', 10, { side: T.DoubleSide })); m.receiveShadow = true; scene.add(m); };
    quad([x1, y1, z], [x1, top, z], [i1, top, zi], [i1, yi, zi]); quad([x0, y1, z], [i0, yi, zi], [i0, top, zi], [x0, top, z]); quad([x0, y1, z], [x1, y1, z], [i1, yi, zi], [i0, yi, zi]);
  }
  /* upright bars of the frame, tubes and corner blocks */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    at(b.box(5.4, 44.7, 4, black), sx * 74.3, 26.15, sz * (PZ + .6)); at(b.box(3, 44.7, 6, black), sx * (PX - .4), 26.15, sz * 45.6);
    const tube = new T.Mesh(new T.CylinderGeometry(6.15 * U, 6.15 * U, 33 * U, 48), redM); tube.castShadow = tube.receiveShadow = true; at(tube, sx * 83.4, 26.25, sz * 55.3);
    /* corner block from the bottom drawing, in its pixels from the corner of the plate (67, 64) */
    const c = [[132, 64], [130, 51], [119, 37], [106, 27], [92, 22], [78, 25], [60, 37], [43, 54], [31, 73], [25, 92], [29, 106], [42, 121], [54, 131], [67, 137]].map(([x, y]) => [(67 - x) * .1644 + LX, (64 - y) * .1644 + LZ + (64 > y ? (64 - y) * .028 : 0)]), smooth = new T.CatmullRomCurve3(c.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal').getPoints(78).map(p => [p.x, p.z]);
    const inner = arc(LX - LR, LZ - LR, LR, 0, H).map(([x, z]) => [x + .15, z + .15]), pts = [...smooth, ...inner].map(([x, z]) => [x * sx, z * sz]), fill = [[LX - 10.9, LZ + .2], ...arc(LX - LR, LZ - LR, LR + .2, H, 0), [LX + .2, LZ - 11.6], [LX - 10.9, LZ - 11.6]].map(([x, z]) => [x * sx, z * sz]);
    for (const [y, f] of [[0, 3.8], [41.6, 41.6]]) { slab(pts, y, 10.9, capM, .7); slab(fill, f, y ? 6.9 : 7.1, capM, .1); }
  }
  /* ---- panels, in pixels of the drawings ---- */
  const P = (side, xc, yc, X, Z) => b.panel(null, side, 2 * xc * Q, 2 * yc * Q, Q, X, YM, Z), roof = b.panel(null, 'top', 2 * 584.5 * .1644, 2 * 400 * .1644, .1644, 0, 51.4, 0), floor = b.panel(null, 'bottom', 2 * 584.5 * .1644, 2 * 400 * .1644, .1644, 0, 1, 0);
  const hex = (r, d, m) => b.shapeMesh(Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3 + H) * r, Math.sin(i * Math.PI / 3 + H) * r]), d, m), hexScrew = () => [S(b.ring(2.95, 2.1, .25, pl('#4a4a4b'))), S(b.cyl(2.1, .12, pl('#2d2d2e'))), { ...S(hex(1.7, .05, pl('#050505')), .14), flat: 1 }];
  const corners = [[96, 91], [1072, 91], [96, 706], [1072, 706]]; roof.many(null, corners, hexScrew()); floor.many(null, corners, hexScrew());
  const star = (() => { const p = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2 + H, r = 1.45 + .42 * Math.cos(i / 24 * Math.PI * 12); return [Math.cos(a) * r, Math.sin(a) * r]; }); return () => b.shapeMesh(p, .06, pl('#020202')); })();
  const torx = (f, pts) => f.many(null, pts, [S(b.cyl(2.95, 1.3, shine('#1b1b1c', '#2a2a2a', 30), 2.3)), { ...S(star(), 1.32), flat: 1 }]);
  /* the round pad on top, with its thread */
  roof.one('pad', 427, 398, [S(b.ring(47.2, 6.5, 1, shine('#1f1f20', '#030303', 4))), S(b.ring(6.5, 4.6, .55, pl('#2c2c2d'))), S(b.ring(4.6, 3.2, .25, pl('#454546'))), { ...S(b.cyl(3.2, .06, pl('#030303'))), flat: 1 }], { zoom: 6 });
  /* underside */
  const well = (r, i) => [S(b.ring(r, i, .3, pl('#69696b'))), { ...S(b.cyl(i, .06, pl('#040404'))), flat: 1 }];
  floor.many('thread', [[427, 398]], well(2.95, 2.3), SK); floor.many('antirot', [[498, 312], [667, 311], [498, 482], [667, 483]], well(2.95, 2.3), SK); floor.many('antirot', [[584, 397]], well(2.3, 1.7), SK);
  for (const [x, y, w, h] of [[425, 322, 5.9, 11], [425, 472, 5.9, 11], [347, 397, 11, 5.9]]) floor.many('antirot', [[x, y]], [S(b.frame(w, h, .3, .65, 2.95, pl('#69696b'))), { ...S(b.rbox(w - 1.3, h - 1.3, .06, 2.2, pl('#040404'), .01)), flat: 1 }], SK);
  floor.one('captive', 515, 397, [S(b.ring(2.95, 1.7, .5, metal('#8d8f90', .4))), { ...S(hex(1.75, .06, pl('#030303')), .1), flat: 1 }], SK);
  floor.put(b.rbox(351 * .1644, 459 * .1644, .15, 2, pl('#4a4a4c'), .02), 913.5, 387.5);

  /* ---- printing helpers ---- */
  const fit = (L, a, x, y, z, w, c) => { const g = L.g; g.save(); g.font = `600 ${z * 1.32 * L.s}px ${b.FONT}`; g.translate(L.X(x), L.Y(y)); g.scale(w * L.s / g.measureText(a).width, 1); g.fillStyle = c; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(a, 0, 0); g.restore(); };
  /* four pairs of dots, then the model name; x0 to x1 is the whole mark */
  const mark = (L, x0, x1, y, z) => { const w = (x1 - x0), s = w * (v ? .098 : .085); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) L.dot(x0 + 2 + i * s, y + d * z * .42, z * .11, RED); const t = x0 + s * 4 - (v ? 1 : 0); fit(L, v ? 'FLOW 4V' : 'FLOW 4VIO', t, y, z, x1 - t, RED); };
  const name = (L, x0, x1, y, z) => fit(L, 'BEHRINGER', x0, y, z, x1 - x0, W);
  const cans = (L, x, y, r, mic) => { const g = L.g, s = L.s; g.strokeStyle = W; g.lineWidth = r * .2 * s; g.lineCap = 'butt'; g.beginPath(); g.arc(L.X(x), L.Y(y - r * .15), r * .85 * s, Math.PI, 0); g.stroke(); for (const d of [-1, 1]) { L.path(x + d * r * .85 - (d > 0 ? r * .42 : 0), y - r * .15, x + d * r * .85 + (d < 0 ? r * .42 : 0), y + r * .85, 1); g.stroke(); } if (mic) L.wire([[x + r * .85, y + r * .85], [x + r * .85, y + r * 1.25], [x + r * .1, y + r * 1.25]], r * .18, W); };
  /* the StageConnect sign, traced from the drawing */
  const link = (L, x, y, r) => { const g = L.g, s = L.s, u = r / 95, C = (cx, cy, a, e, ccw) => g.arc(L.X(x + cx * u), L.Y(y + cy * u), 38 * u * s, a, e, ccw); g.strokeStyle = W; g.lineWidth = 17 * u * s; g.lineCap = 'round'; g.beginPath(); C(-26, -45, -.75, 1.7, true); g.stroke(); g.beginPath(); C(-26, 53, .75, 3.85); C(24, 0, 3.85, 9.05); g.stroke(); };
  const dc = (L, x, y, w) => { L.wire([[x - w / 2, y - 3], [x + w / 2, y - 3]], 2, W); for (const i of [-1, 0, 1]) L.wire([[x + i * w * .36 - w * .12, y + 3], [x + i * w * .36 + w * .12, y + 3]], 2, W); };
  const print = (f, x0, y0, x1, y1, d) => { f.print(x0, y0, x1, y1, clear, d, 13).material.transparent = true; };

  /* ---- sockets ---- */
  const holes = (pts, r, z, c = '#010101') => ({ ...S({ geometry: b.join(pts.map(([x, y]) => b.cyl(r, .06, pl(c)).geometry.translate(x * U, y * U, 0))), material: pl(c) }, z), flat: 1 });
  const combo = () => [S(b.ring(10.75, 9.9, 1.5, shine('#1a1a1a', '#2c2c2c', 30))), S(b.ring(9.9, 7.5, .7, pl('#080808'))), S(b.cyl(7.5, 1.1, shine('#2a2a2b', '#0d0d0d', 12), 7.3)), holes([[-4.1, 0], [4.1, 0], [0, 4.1]], 1.15, 1.13), { ...S(b.cyl(3.5, .06, pl('#010101')), 1.13), flat: 1 }, ...[[-3, 0], [3, 0]].map(([x]) => ({ ...S(b.box(2, 1.5, .06, pl('#010101')), 1.16, x, 0), flat: 1 })), { ...S(b.box(1.5, 2, .06, pl('#010101')), 1.16, 0, 3), flat: 1 }, S(b.box(9, 2.3, 1, pl('#0a0a0a')), .9, 0, -7.7)];
  const BL = '#253c6e', male = () => [S(b.ring(10.7, 7.4, 2.6, shine(BL, '#23304a', 26))), { ...S(b.cyl(7.4, .3, shine('#182850', '#111', 10))), flat: 1 }, { ...S({ geometry: b.join([[-4, .1], [4, .1], [0, -3.8]].map(([x, y]) => b.cyl(1.15, 2.2, pl('#fff'), .9).geometry.translate(x * U, y * U, 0))), material: metal('#e0b65c', .25) }, .3) }, S(b.box(6, 1, 1.6, shine(BL)), 1, 0, -7.4)];
  const female = () => [S(b.ring(10.7, 9.8, 2, shine(BL, '#23304a', 26))), S(b.ring(9.8, 7.6, 1, pl('#0f1c3c'))), S(b.cyl(7.6, 2.3, shine('#2a437a', '#1a2540', 18), 7.4)), holes([[-4, .1], [4, .1], [0, -3.8]], 1.15, 2.33), S(b.box(4.6, 5, 2.6, metal('#a9adae', .35)), 1.3, 0, 9), S(b.rbox(9.8, 6, 1, 2.6, metal('#c3c7c8', .3), .3), 2.8, 0, 12)];
  const push = (f, x, y) => { const m = new T.Mesh(new T.PlaneGeometry(9 * U, 3.4 * U), new T.MeshBasicMaterial({ transparent: true, map: b.tex(270, 102, g => { g.fillStyle = '#2a2c2d'; g.font = `600 74px ${b.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PUSH', 135, 55); }) })); m.userData.ink = 1; m.userData.part = 'client'; k.put(f.f, m, ...f.P(x, y - 12 / Q), 4.35 * U); };
  const xlr = (f, xh, xc, y) => { f.one('host', xh, y, male(), SK); f.one('client', xc, y, female(), SK); push(f, xc, y); };
  const mini = () => [S(b.ring(2.6, 1.8, .7, shine('#161616', '#333', 30))), { ...S(b.cyl(1.8, .06, pl('#000'))), flat: 1 }], jack = () => [S(b.ring(5.3, 4.5, .5, pl('#2a2a2b'))), S(b.ring(5, 3.5, 1.2, metal('#85888a', .35))), { ...S(b.cyl(3.5, .1, pl('#030303'))), flat: 1 }];
  const usbc = () => [{ ...S(b.rbox(14.4, 6.8, .1, 2.7, pl('#070707'), .01)), flat: 1 }, S(b.frame(9.4, 3.6, .35, .35, 1.8, metal('#8b8e90', .4)), .06), { ...S(b.box(6.4, .8, .1, pl('#3b3b3c')), .2), flat: 1 }];
  const hdmi = () => [{ ...S(b.rbox(13, 6.8, .1, 2.7, pl('#070707'), .01)), flat: 1 }, S(b.shapeMesh([[-3.7, 1.5], [3.7, 1.5], [3.7, -.2], [2.6, -1.6], [-2.6, -1.6], [-3.7, -.2]], .3, metal('#8b8e90', .4)), .06), { ...S(b.shapeMesh([[-3.2, 1.1], [3.2, 1.1], [3.2, 0], [2.3, -1.15], [-2.3, -1.15], [-3.2, 0]], .1, pl('#050505')), .33), flat: 1 }];
  const bay = (f, x0, y0, x1, y1) => f.put(b.frame((x1 - x0) * Q, (y1 - y0) * Q, .5, .8, 3.6, pl('#2b2b2c')), (x0 + x1) / 2, (y0 + y1) / 2);

  /* ---- knobs ---- */
  const lathe = (pts, m, n = 64) => { const g = new T.LatheGeometry(pts.map(([r, z]) => new T.Vector2(r * U, z * U)), n); g.rotateX(H); return { geo: g, mat: m }; };
  const ribs = (r, z0, z1, n, m) => { const p = []; for (let i = 0; i < n * 4; i++) { const a = i / n / 4 * Math.PI * 2, q = i % 4 < 2 ? r : r - .3; p.push([Math.cos(a) * q, Math.sin(a) * q]); } return S(b.extrude(b.shape(p), z1 - z0, m, .15), z0); };
  const knurl = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#000'; g.lineWidth = 12; for (const s of [-1, 1]) for (const d of [-64, 0, 64]) { g.beginPath(); g.moveTo(d, s > 0 ? 0 : 64); g.lineTo(d + 64, s > 0 ? 64 : 0); g.stroke(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; });
  const diamond = (r, h, n, m) => { const map = knurl(); map.repeat.set(n, m); map.encoding = T.sRGBEncoding; const col = lin('#3a3a3b').multiplyScalar(.33), g = new T.CylinderGeometry(r * U, r * U, h * U, 64, 1, true); g.rotateX(H); return S(new T.Mesh(g, new T.MeshPhongMaterial({ map, bumpMap: map, bumpScale: .02, color: col, specular: '#1c1c1c', shininess: 26 })), h / 2); };
  const blackKnob = (r, h) => [Object.assign(diamond(r, h - 1.3, 34, 5)), lathe([[r + .15, 0], [r + .15, .5], [r, .6]], capM), lathe([[r, h - 1.3], [r, h - .8], [r - .25, h - .25], [r - .9, h], [0, h]], shine('#2c2c2d', '#2a2a2a', 26))];

  if (v) {
    /* ---- FLOW 4V front ---- */
    const f = P('left', 574, 194.5, 0, PZ + .02);
    print(f, 148, 68, 1000, 322, (g, L) => { name(L, 266, 373, 85, 15.5); mark(L, 260, 376, 306, 13.5); [553.5, 672, 790.5, 909].forEach((x, i) => L.t(i + 1, x, 310, 12, W)); for (const [y, w] of [[118, 18], [125, 14], [132, 18]]) L.wire([[541, y], [541 + w, y]], 2, W); L.wire([[563, 120], [558, 125], [563, 130]], 1.8, W); });
    f.one('screen', 318, 195, [S(b.rbox(252 * Q, 187 * Q, .7, 1.4, shine('#2c2c2d', '#222', 40), .3))], { zoom: 5 });
    { const m = new T.Mesh(new T.PlaneGeometry(246 * Q * U, 181 * Q * U), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(960, 720, g => F4screen(g, 'meters')) })); m.userData.ink = 1; m.userData.part = 'screen'; k.put(f.f, m, ...f.P(318, 195), 1.15 * U); }
    f.one('select', 611, 125.5, blackKnob(5.75, 12), { ...SK, turn: 1 });
    const button = (id, x, draw, c) => { f.one(id, x, 125.5, [S(b.ring(4.75, 4.2, .5, pl('#0c0c0c'))), lathe([[4.2, 0], [4.15, .5], [3.6, .95], [2.4, 1.1], [0, 1.15]], shine('#121213', '#141414', 30))], { ...SK, press: .02 }); const m = new T.Mesh(new T.PlaneGeometry(7.4 * U, 7.4 * U), new T.MeshBasicMaterial({ transparent: true, toneMapped: false, map: b.tex(256, 256, g => { g.strokeStyle = g.fillStyle = c; g.lineWidth = 15; g.lineJoin = 'round'; g.shadowColor = c; g.shadowBlur = 22; draw(g); g.shadowBlur = 0; draw(g); }) })); m.userData.ink = 1; m.userData.part = id; k.put(f.f, m, ...f.P(x, 125.5), 1.5 * U); };
    button('stop', 723.5, g => g.strokeRect(64 + 8, 72, 112, 112), '#ffd91f'); button('record', 814, g => { g.beginPath(); g.arc(128, 128, 60, 0, 7); g.fill(); }, '#ff1717'); button('play', 905.5, g => { g.beginPath(); g.moveTo(82, 60); g.lineTo(196, 128); g.lineTo(82, 196); g.closePath(); g.stroke(); }, '#22e53a');
    f.many('level', [553.5, 672, 790.5, 909].map(x => [x, 242.5]), [lathe([[8.9, 0], [8.9, .7], [8.6, 1], [5.5, 4.6], [5.2, 4.9], [0, 4.9]], shine('#ee1c1e', '#b0605a', 40)), ribs(5.35, 4.7, 10.2, 40, shine('#e01b1d', '#7a3a36', 30)), lathe([[4.75, 10], [4.75, 10.7], [4.4, 11], [0, 11]], shine('#f02224', '#a8544e', 40))], { ...SK, turn: 1 });
    /* ---- right side ---- */
    const r = P('rear', 403.5, 196.5, PX + .02, 0), CX = [271, 414.5, 557.5];
    print(r, 152, 68, 655, 325, (g, L) => { const t = (a, x, y, z = 11.5) => L.t(a, x, y, z, W); CX.forEach((x, i) => t('MIC ' + (i + 2), x, 86)); t('5V', 178, 248); dc(L, 197, 248, 18); t('500mA', 228, 248); t('AUX IN', 289, 248); t('SYNC', 288, 311); t('AUDIO', 379, 248); t('5-15V', 456, 248); dc(L, 494, 248, 18); t('3A', 514, 248); t('HDMI CEC', 582, 248); L.usb(207, 308, 17, W); });
    r.many('mic24', CX.map(x => [x, 167]), combo(), SK); torx(r, CX.flatMap(x => [[x - 58, 107], [x + 60, 222]]));
    r.one('usbA', 208, 276, [S(b.frame(13.6, 5.9, .8, .6, .4, metal('#b9bcbd'))), { ...S(b.box(12.4, 4.7, .1, pl('#050505'))), flat: 1 }, S(b.box(10.8, 1.3, .5, pl('#e6e6e6')), .3, 0, .9)], SK); r.one('auxin', 289, 279, mini(), SK);
    bay(r, 333, 256, 628, 317); r.one('usbaudio', 379, 287, usbc(), SK); r.one('usbpower', 480, 287, usbc(), SK); r.one('hdmi', 582, 287, hdmi(), SK);
    /* ---- left side ---- */
    const l = P('front', 398.5, 205.5, -PX - .02, 0);
    print(l, 148, 77, 650, 334, (g, L) => { const t = (a, x, y, z = 11.5, al) => L.t(a, x, y, z, W, al); t('MIC 1', 243, 95); L.rot('MIC/LINE', 164, 178, 11.5, W, -H); cans(L, 378, 118, 12, 1); t('STEREO', 475, 113, 11.5, 'left'); t('OUT', 475, 127, 11.5, 'left'); name(L, 190, 297, 290, 15.5); mark(L, 186, 301, 319, 13.5); t('HOST', 402, 320); link(L, 473, 322, 11); t('CLIENT', 549, 320); });
    l.one('mic1', 243, 180, combo(), SK); l.one('phones', 342, 119, mini(), SK); l.one('stereo', 451, 119, mini(), SK); xlr(l, 402, 549, 231); torx(l, [[184, 121], [303, 237], [344, 171], [463, 288], [491, 171], [610, 288]]);
    /* ---- rear ---- */
    const e = P('right', 573, 194, 0, -PZ - .02);
    print(e, 148, 236, 998, 322, (g, L) => { name(L, 176, 352, 283, 25); mark(L, 767, 973, 286, 22); L.t('SD', 569, 247, 12.5, W, 'center', 1); L.area(551, 255, 587, 266, W, 2); L.t('HC', 569, 261, 8.5, '#1c1c1c'); });
    e.one('sd', 569.5, 282, [S(b.frame(28.2, 3.4, .5, .3, .3, metal('#8d8f86', .45))), { ...S(b.box(27.6, 2.8, .1, pl('#040404'))), flat: 1 }, ...[-1, 1].map(s => S(b.box(1.6, 2, .3, metal('#c9c6b4', .4)), .2, s * 12.7, -.2))], SK);
    /* antenna, folded down: outline from the rear drawing, turned around its length */
    const ant = -55.3 + PZ + .02, X = p => (p - 470) * Q, prof = [[0, 186]]; for (let i = 1; i <= 8; i++) { const a = i / 8 * H; prof.push([3 * Math.sin(a), 204 - 18 * Math.cos(a)]); } prof.push([4.85, 549]); for (let i = 0; i < 5; i++) prof.push([4.85, 549 + i * 11.4], [4.3, 549.4 + i * 11.4], [4.3, 554.5 + i * 11.4], [4.85, 555 + i * 11.4]); prof.push([4.85, 684], [4.5, 684.4], [4.5, 686], [4.85, 686.4], [4.85, 753], [4.6, 754], [0, 754]);
    const ag = new T.LatheGeometry(prof.map(([r, p]) => new T.Vector2(r * U, X(p) * U)), 40); ag.rotateZ(-H); ag.computeVertexNormals(); const am = shine('#2b2b2c', '#151515', 22, { side: T.DoubleSide });
    const hinge = b.cyl(4.2, 13, am); hinge.geometry.translate(X(722) * U, 0, (ant - 13) * U); e.one('antenna', 470, 133, [{ geo: ag.translate(0, 0, -ant * U), mat: am }, { geo: hinge.geometry.translate(0, 0, ant * U - ant * U), mat: am }], { zoom: 6, z: 0 });
    /* holder with the hex wrench behind the antenna */
    const HD = shine('#19191a', '#262626', 26); for (const s of [-1, 1]) { const c = b.extrude(b.shape([[-3.4, -1.6], [3.4, -1.6], [4.6, 2.1], [-4.6, 2.1]].map(([x, y]) => [x, -s * y]).slice()), RZ + 3, HD, .4); e.put(c, 459.5, 133 - s * 31.5, -RZ); }
    const wm = metal('#6f7173', .35), w1 = hex(1.5, 17, wm); w1.geometry.rotateY(H); w1.geometry.translate(-8.5 * U, 0, 0); e.one('wrench', 465, 133, [{ geo: w1.geometry.translate(0, 0, 3 * U), mat: wm }], { zoom: 4, z: -RZ, xray: 1 });
  } else {
    /* ---- FLOW 4VIO front ---- */
    const f = P('left', 572.5, 174.5, 0, PZ + .02), CX = [280.5, 438.5, 597, 755];
    print(f, 148, 48, 996, 302, (g, L) => { CX.forEach((x, i) => L.t('MIC ' + (i + 1), x, 71, 11.5, W)); L.t('48V', 206, 255, 11.5, W); L.t('1', 868, 71, 11.5, W); L.t('2', 959, 71, 11.5, W); cans(L, 913.5, 71, 13); name(L, 859, 965, 258, 15.5); mark(L, 846, 980, 286, 13.5); });
    f.many('mic14', CX.map(x => [x, 166]), combo(), SK); torx(f, CX.flatMap(x => [[x - 58, 106], [x + 61, 222]]));
    f.led('p48', [[234.5, 255], [709.5, 255]], '#ff1a1a', 1, 1.5); f.led('p48', [[393, 255], [551, 255]], '#5a2a2a', 0, 1.5);
    f.many('phones12', [[868, 130], [959, 130]], jack(), SK);
    /* ---- right side ---- */
    const r = P('rear', 405.5, 187, PX + .02, 0);
    print(r, 154, 60, 658, 315, (g, L) => { name(L, 180, 286, 82, 15.5); mark(L, 500, 633, 83, 13.5); L.t('1', 273, 195, 11.5, W); L.t('2', 425, 195, 11.5, W); cans(L, 350, 195, 12); link(L, 513, 233, 11); L.t('DC IN', 577, 234, 11.5, W); });
    [['vol1', 273.5], ['vol2', 425]].forEach(([id, x]) => r.one(id, x, 242, [...blackKnob(5.95, 11.6), { ...S(b.ring(.95, .7, .12, pl('#4a4a4b')), 11.55, 0, 4), flat: 1 }], { ...SK, turn: 1 }));
    r.led('sclight', [[513, 266]], '#4b4b4d', 0, 1.5); r.led('dclight', [[577, 266]], '#4b4b4d', 0, 1.5);
    /* ---- left side ---- */
    const l = P('front', 405.5, 180, -PX - .02, 0);
    print(l, 154, 52, 658, 308, (g, L) => { name(L, 178, 285, 74, 15.5); mark(L, 498, 631, 76, 13.5); const t = (a, x, y) => L.t(a, x, y, 11.5, W); t('5-15V', 187, 219); dc(L, 214, 219, 18); t('3A', 234, 219); t('USB AUDIO', 306, 219); t('HOST', 429, 293); link(L, 504, 294, 11); t('CLIENT', 578, 293); });
    bay(l, 160, 235, 351, 297); l.one('usbpower', 206, 266, usbc(), SK); l.one('usbaudio', 306, 266, usbc(), SK); xlr(l, 429, 578, 202); torx(l, [[371, 142], [490, 259], [520, 142], [639, 259]]);
    /* ---- rear: only printing ---- */
    const e = P('right', 573, 194, 0, -PZ - .02); print(e, 148, 236, 998, 322, (g, L) => { name(L, 176, 352, 283, 25); mark(L, 740, 973, 286, 22); });
  }
}
Guide({
  title: 'Behringer FLOW 4V', maker: 'Behringer', example: 'record a session', manual: MAN, sources: SRC, dist: 15, center: [0, 1.6, 0], floor: 0,
  views: { all: { n: 'Overview', az: -20, el: 22, d: 15.5, t: [0, 1.5, 0] }, front: { n: 'Front', az: 0, el: 4, d: 14, t: [0, 1.6, 0] }, left: { n: 'Left side', az: -80, el: 8, d: 12, t: [-3, 1.6, 0] }, right: { n: 'Right side', az: 80, el: 8, d: 12, t: [3, 1.6, 0] }, rear: { n: 'Rear', az: 180, el: 8, d: 14, t: [0, 1.6, 0] }, under: { n: 'Underside', az: 0, el: -70, d: 14, t: [0, 1.2, 0] } },
  start: START.v, groups: GROUPS.map(g => ({ zoom: 5.5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Places come from the line drawings in the guide. Depths are worked out from Behringer’s photos.',
  intro: 'A field recorder and mixer with four microphone inputs, a touch screen and an SD card. Every part is explained from the manual.',
  models: [
    { id: 'v', n: 'FLOW 4V' },
    { id: 'io', n: 'FLOW 4VIO', over: { title: 'Behringer FLOW 4VIO', example: 'headphones', start: START.io, intro: 'A box with four microphone inputs and two headphone outputs that extends a FLOW 4V or works as a USB interface. Every part is explained from the manual.' } },
  ],
});
}
