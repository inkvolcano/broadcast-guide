/* Yamaha RPio622 and RPio222 I/O racks: 3D models and the Guide() call. Texts are in content.js, the display in screens.js.
   Shape and positions measured from the drawings in the Owner's Manuals (pages 8, 10 and 20) and from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const BIG = model == 'r622', H = BIG ? 440 : 220, D = 450, FOOT = BIG ? 15 : 12;
  const T = k.T, scene = k.scene, lin = hex => new T.Color(hex).convertSRGBToLinear();
  scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55));
  const back = new T.DirectionalLight('#ffffff', .75); back.position.set(3, 5, -12); scene.add(back);

  /* ---- materials: colours sampled from the photos, GAIN fits them to the studio light ---- */
  const GAIN = .33, pm = {}, G = 1.25;
  const pl = (hex, g = 1) => pm[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g * (new T.Color(hex).getHSL({}).l < .3 && hex > "#0a" ? 2.1 : 1.05)) });
  const metal = (hex, r = .3, m = .9) => pm[hex + r + m] ??= new T.MeshStandardMaterial({ color: lin(hex).multiplyScalar(.5), roughness: r, metalness: m });
  const redraw = []; document.fonts?.load?.('600 44px "Barlow Semi Condensed"').then(() => redraw.forEach(f => f()));
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); const g = c.getContext('2d'), run = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); }; run(); const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; redraw.push(() => { run(); t.needsUpdate = true; }); return t; };
  const printed = (map, g = 1) => new T.MeshPhongMaterial({ specular: '#000', map, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * g), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const glow = map => new T.MeshBasicMaterial({ map, toneMapped: false, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  /* A printed sheet. Drawing units are mm; X and Y turn face millimetres into canvas pixels. */
  const sheet = (face, x0, y0, x1, y1, ppm, draw, o = {}) => {
    const w = x1 - x0, h = y1 - y0;
    const map = o.map || tex(w * ppm, h * ppm, (g, W, H) => { g.setTransform(ppm, 0, 0, ppm, 0, 0); draw(pen(g, x0, y1), W, H); });
    const m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), printed(map, o.g)); m.receiveShadow = true; m.userData.map = map;
    k.put(face, m, (x0 + x1) / 2 * U, (y0 + y1) / 2 * U, o.z ?? .002); return map;
  };
  const pen = (g, x0, y1) => { const X = x => x - x0, Y = y => y1 - y, o = { g, x0, y1,
    fill: (c, a, b, x, y) => { g.fillStyle = c; g.fillRect(X(a), Y(y), x - a, y - b); },
    path: (a, b, x, y, r = 1) => { const p = X(a), q = Y(y), w = x - a, h = y - b; g.beginPath(); g.moveTo(p + r, q); g.arcTo(p + w, q, p + w, q + h, r); g.arcTo(p + w, q + h, p, q + h, r); g.arcTo(p, q + h, p, q, r); g.arcTo(p, q, p + w, q, r); g.closePath(); },
    round: (c, a, b, x, y, r) => { o.path(a, b, x, y, r); g.fillStyle = c; g.fill(); }, box: (c, a, b, x, y, r = 1, w = .35) => { o.path(a, b, x, y, r); g.strokeStyle = c; g.lineWidth = w; g.stroke(); },
    line: (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.stroke(); },
    dot: (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Y(y), r, 0, 7); g.fill(); },
    text: (s, x, y, h, c = '#d6d6d6', al = 'center') => { g.fillStyle = c; g.font = `600 ${h * (s === 'Q' ? 1.24 : 1.38)}px ${s === 'Q' ? 'Arial,sans-serif' : FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, X(x), Y(y) + h * .06); } }; return o; };
  /* ---- merged copies: one clickable control drawn at many places ---- */
  const S = (mesh, mat, z = 0, x = 0, y = 0) => { if (x || y) mesh.geometry.translate(x, y, 0); return { geo: mesh.geometry, mat: mat || mesh.material, z }; };
  const join = gs => { gs = gs.map(g => g.index ? g.toNonIndexed() : g); const out = new T.BufferGeometry(); for (const [n, z] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = new Float32Array(gs.reduce((q, g) => q + g.attributes.position.count * z, 0)); let i = 0; gs.forEach(g => { const s = g.attributes[n]; if (s) a.set(s.array, i); i += g.attributes.position.count * z; }); out.setAttribute(n, new T.BufferAttribute(a, z)); } return out; };
  const spread = (geo, pts, z) => { const g = geo.index ? geo.toNonIndexed() : geo; return join(pts.map(([x, y]) => { const c = g.clone(); c.translate(x, y, z); return c; })); };
  const many = (face, id, pts, layers, o = {}) => {
    const mm = pts.map(p => p.map(v => v * U));
    for (const set of mm.length > 1 && id ? [mm.slice(0, 1), mm.slice(1)] : [mm]) {
      const [x0, y0] = set[0], g = new T.Group();
      for (const l of layers) { const m = new T.Mesh(spread(l.geo, set.map(([x, y]) => [x - x0, y - y0]), l.z || 0), l.mat); if (l.ink) m.userData.ink = 1; else m.castShadow = m.receiveShadow = true; g.add(m); }
      k.put(face, g, x0, y0, o.z || 0); if (id) k.part(id, g, { press: 1, ...o });
    }
  };
  const inked = (w, h, map, z) => ({ geo: new T.PlaneGeometry(w * U, h * U), mat: glow(map), z: z * U, ink: 1 });
  const scal = (r, n, a) => Array.from({ length: n * 6 }, (_, i) => { const t = i / (n * 6) * Math.PI * 2, q = r - a * Math.pow(Math.abs(Math.sin(t * n / 2)), 6); return [Math.cos(t) * q * U, Math.sin(t) * q * U]; });
  const lathe = (pts, mat, seg = 40) => { const g = new T.LatheGeometry(pts.map(([r, z]) => new T.Vector2(r * U, z * U)), seg); g.rotateX(Math.PI / 2); mat = mat.clone(); mat.side = T.DoubleSide; const m = new T.Mesh(g, mat); return m; };
  function unsure(parent, text, x, y, z, dir, w = 1.9) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#111'; g.lineWidth = 6; g.setLineDash([18, 12]); g.strokeRect(5, 5, 502, 118); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '600 40px Arial'; g.fillText('Not confirmed', 256, 54); g.font = '32px Arial'; g.fillText(text, 256, 98);
    const m = new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }), q = new T.Sprite(m), d = new T.Vector3(...dir), v = new T.Vector3(), o = new T.Vector3();
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }  const px = x => x - 240, py = y => H - y, PT = L => L.map(([x, y]) => [px(x), py(y)]);
  const BLUE = '#596170', NAVY = '#20242c', EAR = '#1a1d23', REAR = '#36383b', WH = '#eceff1', INK = '#3c4454', OFFL = '#3a3c40', GRN = '#35d074', RED = '#ff5147';
  const cross = (a, b) => b.flatMap(y => a.map(x => [x, y])), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d), rel = (L, dx, dy) => L.map(([x, y]) => [x + dx, y + dy]);
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const z = .75 * U, hole = pl('#050607'), nut = pl('#1b1c1f', 1.4), brass = metal('#d8a94e', .3), steel = metal('#cfd1cc', .3), nickel = metal('#b9b3a6', .36), wire = metal('#eef0f0', .22);
  const local = (g, id, L, layers, o = {}) => many(g, id, L, layers, { press: 0, zoom: 3, z, ...o }), fix = (g, id, L, layers, o) => local(g, id, PT(L), layers, o);

  /* ================= chassis ================= */
  const M = new T.Group(); M.position.y = FOOT * U; scene.add(M); const bodyM = pl(NAVY, 1.15), earM = pl(EAR, 1.2), rearM = pl(REAR);
  const box = (w, h, d, m, x, y, zz) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, zz * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  box(430, H - .8, D - 12, bodyM, 0, H / 2, -2); box(430, H, 4, pl(BLUE, 1.05), 0, H / 2, D / 2 - 2.1); box(430, H - .8, 4, rearM, 0, H / 2, -D / 2 + 2.1);
  for (const x of [-175, 175]) for (const d of [50, 400]) { const f = lathe([[0, 0], [11, 0], [13.6, FOOT], [0, FOOT]], pl('#17191c', 1.3)); f.rotation.x = -Math.PI / 2; f.position.set(x * U, -FOOT * U, (D / 2 - d) * U); f.castShadow = true; M.add(f); }
  const F = k.group(M, 0, 0, D / 2 * U), R = k.group(M, 0, 0, -D / 2 * U); R.rotation.y = Math.PI;
  const phil = (r = 3.4, h = 1.6, c = '#6d7275') => [S(k.cyl(r * U, h * U, metal(c, .35), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .26 * U, .1 * U, hole), null, h * U), S(k.box(r * .26 * U, r * 1.15 * U, .1 * U, hole), null, h * U)];
  const torx = () => [S(k.cyl(2.6 * U, 1.3 * U, pl('#4a5364', 1.15), { top: 2.2 * U })), S(k.plate(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, q = 1.05 + .3 * Math.cos(a * 6); return [q * Math.cos(a) * U, q * Math.sin(a) * U]; }), .1 * U, hole, .001), null, 1.3 * U)];
  const thumb = () => [S(k.cyl(4.2 * U, 11 * U, pl('#262b35', 1.35), { top: 4 * U })), S(k.box(4.8 * U, 1 * U, .1 * U, hole), null, 11 * U), S(k.box(1 * U, 4.8 * U, .1 * U, hole), null, 11 * U)];
  const slot = (w, h) => [S(k.rbox(w * U, h * U, .1 * U, Math.min(w, h) * .49 * U, hole, .001))];

  /* rack brackets with the drawn holes */
  const ES = BIG ? [35.8, 137.5, 302.7, 404.2] : [36.8, 49.6, 110, 170.5, 183];
  for (const s of [-1, 1]) {
    const e = new T.Shape(), c = BIG ? 1.6 : 3, P = [[c, 0], [25, 0], [25, H], [c, H], [0, H - c], [0, c]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]);
    (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const y of ES) { const h = new T.Path(), X = s * (240 - 8.6), Y = H - y; h.absarc((X + 2) * U, Y * U, 3.4 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2) * U, Y * U, 3.4 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const g = new T.Group(), ear = k.ext(e, 3 * U, earM, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -3 * U);
    const L = k.group(g, s * 215.2 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const depth = BIG ? 164.6 : 171.6, Q = [[0, 0], [depth, 0], [depth, H], [0, H]].map(([d, y]) => [s * d * U, y * U]), side = k.plate(s > 0 ? Q : Q.reverse(), 2 * U, earM, .2 * U); side.castShadow = side.receiveShadow = true; L.add(side);
    const G = k.group(L, 0, 0, 2 * U), B = k.group(L, 0, 0, .1 * U), sd = q => q.map(([d, y]) => [s * d, H - y]), hol = (r, q) => many(G, null, sd(q), [S(k.cyl(r * U, .1 * U, pl('#0a0c10')))]);
    if (BIG) { const Y = [9.6, 144, 294.5, 430]; many(G, null, sd(cross([9.6, 59.5], Y)), phil(4.2, 1.8, '#3b4250')); hol(2.8, cross([109, 160], Y)); many(B, null, sd([...cross([437.5], Y), [170, 430], [250, 430], [345, 430]]), phil(3.4, 1.4, '#3b4250')); }
    else { many(G, null, sd([...cross([16.4, 66], [8.5, 106.7, 204.8]), [16.4, 32.7], [16.4, 180.6], [136.6, 207]]), phil(4.2, 1.8, '#3b4250')); hol(2.5, cross([116, 166], [8.5, 106.7, 204.8])); hol(4.6, [[86, 6.8], [136.6, 6.8], [66, 32.7], [116, 32.7], [66, 180.6], [116, 180.6], [86, 207]]); many(B, null, sd([[236, 207], [336, 207], [436, 207]]), phil(3.4, 1.4, '#3b4250')); }
    k.part('ears', g, { press: 0, zoom: 6 });
  }

  /* ================= front print ================= */
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al);
  const turned = (p, s, x, y, h, c, a) => { const g = p.g; g.save(); g.translate(x - p.x0, p.y1 - y); g.rotate(a); g.fillStyle = c; g.font = `600 ${h * 1.38}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, h * .06); g.restore(); };
  const standby = (p, x, y) => { const g = p.g, X = px(x) - p.x0, Y = p.y1 - py(y); g.strokeStyle = WH; g.lineWidth = .5; g.beginPath(); g.arc(X, Y, 1.8, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X, Y - 2.6); g.lineTo(X, Y - .2); g.stroke(); };
  const DY = BIG ? 17 : 0, PSU = BIG ? [[424, 112.8, 'A', 72.5], [424, 321.8, 'B', 281.5]] : [[424, 80.8, 'A', 40.5], [324, 80.8, 'B', 40.5]];
  const CARDS = BIG ? seq(136.8, 6, 41.1).map((x, i) => [x, 220, i < 4 ? 'ml' : i == 4 ? 'da' : 'ae', i + 1]) : [[240, 132.7, 'ml', 1], [240, 186.6, 'da', 2]];
  const plateText = (p, x0, x1) => { const t = TXT(p); p.fill(BLUE, px(x0) - 1, -1, px(x1) + 1, H + 1);
    if (x0 < 100) {
      t('YAMAHA', 43, 10.2, 6.4, WH, 'left'); const y = 63.8 + DY; p.round(WH, px(37.5), py(y + 6.9), px(82), py(y), .8); p.round(BLUE, px(61), py(y + 6.3), px(81.4), py(y + .6), .4); t('+48V MASTER', 49.2, y + 3.4, 2.5, INK); t('OFF', 65, y + 3.4, 2.5); t('ON', 78, y + 3.4, 2.5);
      if (BIG) for (const [n, q] of [[1, 219.6], [2, 346]]) { t('SLOT', 48, q, 3.4); p.round(WH, px(41.6), py(q + 7.8), px(54.4), py(q + 3.2), .3); t(String(n), 48, q + 5.6, 3.4, INK); }
      else { t('1', 32.2, 126, 3.4); t('2', 32.2, 194, 3.4); }
    }
    if (!BIG && x0 < 250 && x1 > 260) for (const [n, q] of [[1, 34.2], [2, 75.2]]) { t('SLOT', 251.3, q, 3.4); p.round(WH, px(245), py(q + 7.6), px(257.6), py(q + 3.2), .3); t(String(n), 251.3, q + 5.5, 3.4, INK); }
    if (BIG) CARDS.forEach(([x, , , n]) => { t(String(n), x - 16.3, 12, 3.2); t(String(n), x - 16.3, 428.5, 3.2); });
    if (x1 > 440) { t(BIG ? 'RPio622' : 'RPio222', 441, 11.4, 5.6, WH, 'right'); t('I/O RACK', 414, 12.8, 2.4, WH, 'right'); if (!BIG) { t('1', 447.8, 126, 3.4); t('2', 447.8, 194, 3.4); } }
    for (const [x, y, n] of PSU) { t(n, x, y - 20.5, 4); p.line(WH, .4, [px(x - 17.5), py(y - 9.8)], [px(x - 11.7), py(y - 9.8)]); p.line(WH, .55, [px(x + 17.3), py(y - 10.6)], [px(x + 17.3), py(y - 6.8)]); standby(p, x + 17.3, y + 10); }
  };
  if (BIG) { sheet(F, px(25.4), .4, px(116.2), H - .4, 6, p => plateText(p, 25.4, 116.2), { z: .15 * U }); sheet(F, px(116.2), .4, px(363.6), H - .4, 3.6, p => plateText(p, 116.2, 363.6), { z: .15 * U }); sheet(F, px(363.6), .4, px(454.6), H - .4, 6, p => plateText(p, 363.6, 454.6), { z: .15 * U }); }
  else { sheet(F, px(25.4), .4, px(240), H - .4, 8, p => plateText(p, 25.4, 240), { z: .15 * U }); sheet(F, px(240), .4, px(454.6), H - .4, 8, p => plateText(p, 241, 454.6), { z: .15 * U }); }
  fix(F, null, BIG ? [[32.3, 20], [112, 32], [117.3, 7], [240, 7], [363.5, 7], [448.5, 20], [368.5, 32], ...cross([32.3, 112, 368.5, 448.5], [126, 220, 314]), [112, 408.5], [368.5, 408.5], ...cross([32.3, 117.3, 240, 363.5, 448.5], [434])]
    : [...cross([111.2, 244.3], [19.7, 95.7]), ...cross([54.2, 146.2, 240.3, 334.2, 426.2], [107, 213]), ...cross([32.2, 448.2], [119, 160, 201])], torx(), { z: .15 * U });

  /* ================= display, keys, switches ================= */
  const st0 = () => RPIO.fresh(model), live = f => k.screens.push(s => f(s && s.id ? s : st0()));
  { const g = new T.Group(); g.add(k.rbox(63.6 * U, 33.8 * U, 1 * U, 1 * U, pl('#242a36', 1.15), .2 * U)); k.put(F, g, px(69.1) * U, py(40.4 + DY) * U, .15 * U); }
  const zp = 1.4 * U;
  sheet(F, px(38), py(56.6 + DY), px(100), py(24 + DY), 14, p => { const t = TXT(p); p.fill('#2f3746', -300, -10, 300, H + 10); const y = DY; t('MENU', 71.6, 25.9 + y, 2.6); t('ENTER', 71.6, 43.2 + y, 2.6); p.line(WH, .3, [px(83.6), py(32.7 + y)], [px(82.1), py(32.7 + y)], [px(82.1), py(39.4 + y)]); p.line(WH, .3, [px(82.1), py(43.6 + y)], [px(82.1), py(50.3 + y)], [px(83.6), py(50.3 + y)]); p.fill(WH, px(81.2), py(42.7 + y), px(83), py(41.2 + y)); p.box(WH, px(81.5), py(41.4 + y), px(82.7), py(40 + y), .5, .3);
    p.line(WH, .4, [px(86), py(41.5 + y)], [px(96.6), py(41.5 + y)]); const g = p.g; g.fillStyle = WH; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(px(91.3) - p.x0, p.y1 - py(41.5 + y + q * 2.4)); g.lineTo(px(89.3) - p.x0, p.y1 - py(41.5 + y + q * .8)); g.lineTo(px(93.3) - p.x0, p.y1 - py(41.5 + y + q * .8)); g.fill(); } }, { z: zp - .1 * U });
  { const g = new T.Group(), s = k.screen(21.4 * U, 15.6 * U, 560, (c, w, h, st) => RPIO.lcd(c, w, h, st && st.id ? st : st0())); g.add(k.rbox(22 * U, 16.2 * U, .3 * U, .3 * U, pl('#0b0d10'), .05 * U)); k.put(g, s, 0, 0, .6 * U); k.put(F, g, px(49.7) * U, py(38.6 + DY) * U, zp); k.part('display', g, { press: 0, zoom: 2.4 }); }
  { const g = new T.Group(), s = k.screen(17.4 * U, 3.8 * U, 64, (c, w, h, st) => { c.fillStyle = RPIO.bar(st && st.id ? st : st0()); c.fillRect(0, 0, w, h); }); g.add(k.rbox(18 * U, 4.4 * U, .3 * U, .3 * U, pl('#0b0d10'), .05 * U)); k.put(g, s, 0, 0, .6 * U); k.put(F, g, px(49.7) * U, py(51.2 + DY) * U, zp); k.part('colorbar', g, { press: 0, zoom: 2.4 }); }
  const key = (id, x, y) => { const g = new T.Group(); g.add(k.frame(13.2 * U, 10 * U, .9 * U, .5 * U, .9 * U, pl('#3f485a', 1.1))); g.add(k.rbox(11.4 * U, 8.2 * U, .2 * U, .3 * U, hole, .001)); const c = new T.Group(); c.add(k.rbox(10.8 * U, 7.8 * U, 2.6 * U, .3 * U, pl('#c9cdd4', 1.2), .5 * U)); k.put(c, k.rbox(9.2 * U, 5 * U, .3 * U, .4 * U, pl('#4a5264', 1.15), .05 * U), 0, .8 * U, 2.6 * U); const q = k.box(2 * U, 2 * U, .1 * U, basic('#eef1f2')); k.put(c, q, 0, .8 * U, 2.95 * U); g.add(c); k.put(F, g, px(x) * U, py(y + DY) * U, zp); k.part(id, g, { zoom: 2.4 }); };
  key('menukey', 71.8, 33); key('enterkey', 71.8, 50.5); key('updown', 91.3, 33); key('updown', 91.3, 50.5);
  { const g = new T.Group(); g.add(k.frame(6.8 * U, 4.4 * U, .6 * U, .3 * U, .5 * U, pl('#12151a', 1.3))); g.add(k.box(6.2 * U, 3.8 * U, .2 * U, hole)); k.put(g, k.box(3 * U, 3.7 * U, .15 * U, pl('#d2232a', 1.5)), -1.55 * U, 0, .1 * U); const n = new T.Group(); n.add(k.box(3 * U, 3.6 * U, 1.8 * U, pl('#1d2128', 1.4))); for (let i = -1; i < 2; i++) k.put(n, k.box(.3 * U, 3.2 * U, .2 * U, pl('#4c5463')), i * .8 * U, 0, 1.8 * U); g.add(n); k.put(F, g, px(71.9) * U, py(67.2 + DY) * U, z); n.position.z = .2 * U; live(s => { n.position.x = (s.p48 ? 1.55 : -1.55) * U; }); k.part('sw48', g, { press: 0, zoom: 2.4 }); }
  for (const [x, y, n] of PSU) {
    const g = new T.Group(); g.add(k.frame(20.4 * U, 33.6 * U, 2.6 * U, 1 * U, 2.4 * U, pl('#2a313e', 1.2))); g.add(k.box(17 * U, 30 * U, .4 * U, hole));
    const cheek = [[0, -16], [6, -16], [12.6, -13.5], [12.6, -9], [7, 0], [4.5, 8], [4, 16], [0, 16]].map(q => q.map(v => v * U)); for (const s of [-1, 1]) { const c = k.plate(cheek, 2.4 * U, pl('#2a313e', 1.3), .3 * U); c.rotation.y = -Math.PI / 2; c.position.set((s * 8.6 + 1.2) * U, 0, .3 * U); c.castShadow = true; g.add(c); }
    const r = k.rbox(11.6 * U, 23 * U, 5 * U, .8 * U, pl('#343c4b', 1.2), .4 * U); g.add(r); k.put(F, g, px(x) * U, py(y) * U, z); k.part('power', g, { press: 0, zoom: 3.2 });
    const l = new T.Group(); l.add(k.ring(1.7 * U, 1.3 * U, .3 * U, pl('#101216'))); const a = k.cyl(1.4 * U, 1 * U, basic(GRN), { top: 1.1 * U }); l.add(a); k.put(F, l, px(x - 20.1) * U, py(y - 9.8) * U, z); k.part('pwrled', l, { press: 0, zoom: 2.4 }); live(s => { const on = s['p' + n]; r.position.z = 1.4 * U; r.rotation.x = on ? -.16 : .16; a.material.color.copy(lin(on ? GRN : OFFL)); });
  }

  /* ================= air slots, card slots ================= */
  fix(F, 'frontvent', PSU.flatMap(([x, , , y]) => cross([x - 22, x], seq(y - 8, 5, 4))), slot(18, 1.8), { z: .2 * U, zoom: 5 });
  if (BIG) { fix(F, 'frontvent', CARDS.flatMap(([x]) => cross(seq(x - 11.3, 7, 4), [8.5])), slot(1.8, 15), { z: .2 * U, zoom: 5 }); fix(F, 'frontvent', CARDS.flatMap(([x]) => cross(seq(x - 11.3, 7, 4), [430.6])), slot(1.8, 13), { z: .2 * U, zoom: 5 }); }
  else { fix(F, 'frontvent', cross([46.4, 69, 91.8], seq(77, 6, 4)), slot(18, 1.8), { z: .2 * U, zoom: 5 }); fix(F, 'frontvent', cross([30, 34, 446, 450], [139.4, 180.4]), slot(1.8, 17.8), { z: .2 * U, zoom: 5 });
    fix(F, null, [[240, 160]], [S(k.box(386 * U, 12.6 * U, .3 * U, pl('#4c5668', 1.05)))], { z: .15 * U }); fix(F, 'frontvent', cross([...seq(57.7, 22, 4), ...seq(150, 46, 4), ...seq(338.3, 22, 4)], [160.3]), slot(1.9, 9.8).map(l => ({ ...l, geo: k.box(1.9 * U, 9.8 * U, .1 * U, hole).geometry })), { z: .5 * U, zoom: 5 }); }
  const MY = BIG ? [[82, 222.5], [82, 349]] : [[177.5, 37.1], [177.5, 78.1]], mw = BIG ? 40 : 120, mh = BIG ? 120 : 40.2;
  for (const [x, y] of MY) { const g = new T.Group(); g.add(k.rbox(mw * U, mh * U, 1.2 * U, .6 * U, pl('#2a313e', 1.15), .2 * U)); many(g, null, BIG ? [[0, 55.4], [0, -55.4]] : [[-55.8, 0], [55.8, 0]], phil(3.8, 2.6, '#3b4250'), { z: 1.2 * U }); k.put(F, g, px(x) * U, py(y) * U, .2 * U); k.part('myslot', g, { press: 0, zoom: 4.6 }); }

  /* ================= RY cards: u to the right, v up, from the middle of the card. On the RPio622 they stand up ================= */
  const chan = n => 176.2 - 23.5 * (n - 1), CV = 2.35, ALL = seq(1, 16, 1);
  const pin = (r, L, h, m, zz = 0) => S({ geometry: join(L.map(([x, y]) => { const c = k.cyl(r * U, h * U, m); c.geometry.translate(x * U, y * U, 0); return c.geometry; })) }, m, zz * U);
  const shell = nickel, tab = () => [S(k.rbox(9 * U, 5 * U, 4.6 * U, 1.7 * U, metal('#b5afa2', .34), .5 * U), null, 0, 0, 13.2 * U), S(k.text('PUSH', { h: 2.6 * U, color: '#4b4a46' }), null, 4.75 * U, 0, 12.7 * U)];
  const flange = () => [[-9.9, 10.2], [9.9, -9.8]].flatMap(([x, y]) => [S(k.cyl(2.7 * U, 1.4 * U, metal('#3a3b3d', .4), { top: 2.4 * U }), null, 0, x * U, y * U), S(k.box(3 * U, .7 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U), S(k.box(.7 * U, 3 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U)]);
  const xf = () => [S(k.ring(11 * U, 10.1 * U, 2.8 * U, shell)), S(k.ring(10.2 * U, 8.3 * U, 1.3 * U, pl('#0d0e10', 1.2))), S(k.cyl(8.3 * U, 2.3 * U, pl('#303134', 1.15))), pin(1.3, [[-3.8, 0], [3.8, 0], [0, -4.5]], .1, hole, 2.3), S(k.box(3 * U, 1.1 * U, .1 * U, hole), null, 2.3 * U, 0, 7.4 * U), ...tab(), ...flange()];
  const xm = () => [S(k.ring(11.1 * U, 8.3 * U, 2.6 * U, shell)), S(k.cyl(8.4 * U, .5 * U, pl('#121315'))), pin(1.15, [[-3.8, 0], [3.8, 0], [0, -3.9]], 2, brass, .3), S(k.box(2 * U, 1.5 * U, 1.5 * U, pl('#1c1d1e')), null, .3 * U, 5.6 * U, 5.6 * U), ...flange()];
  const led = c => [S(k.cyl(1.35 * U, .9 * U, basic(c), { top: 1.1 * U })), S(k.ring(1.6 * U, 1.3 * U, .3 * U, pl('#16181c')))];
  const swap = []; /* lamps that follow the +48V MASTER switch */
  for (const [x, y, type, n] of CARDS) {
    const C = k.group(F, px(x) * U, py(y) * U, .15 * U); if (BIG) C.rotation.z = Math.PI / 2;
    const plate = k.rbox(405 * U, 40.8 * U, .3 * U, 2 * U, pl(BLUE, 1.05), .05 * U), G = new T.Group(); G.add(plate); C.add(G); const male = i => type == 'da' || type == 'ae' && i % 2 == 0;
    sheet(G, -202, -20.2, 202, 20.2, 8.5, p => { const t = (s, u, v, h, c = WH, al) => p.text(s, u, v, h, c, al); p.fill(BLUE, -203, -21, 203, 21);
      for (const u of [-191.2, 191.2]) { const full = type == 'da'; (full ? p.round : p.box)(WH, u - 2.4, -12.6, u + 2.4, 12.4, .7, .4); turned(p, { ml: 'INPUT', da: 'OUTPUT', ae: 'AES/EBU' }[type], u, 0, 3.6, full ? INK : WH, Math.PI / 2); }
      for (const u of [187.2, 93.2, -.8, -94.8, -188.8]) { p.line(WH, .35, [u, u < -180 ? -14.4 : 13], [u, -20.2]); }
      for (const i of ALL) { const u = chan(i), m = male(i), a = type == 'ae' ? i - 1 | 1 : i;
        if (m) { p.round(WH, u - 10.9, 13.2, u + 11, 18.8, .9); p.line(WH, .35, [u + 10.8, 16], [u + 10.8, 8]); } else { p.line(WH, .35, [u - 10.8, 9], [u - 10.8, 18.6], [u + 9.6, 18.6], [u + 10.8, 17.4], [u + 10.8, 8]); p.line(WH, .35, [u - 5, 13.6], [u + 9, 13.6], [u + 10.8, 12]); }
        const c = m ? INK : WH; if (type == 'ae') { t(String(a), u + 8.3, 16.6, 2.9, c); t(String(a + 1), u + 8.4, 13.5, 2, WH == c ? WH : INK); } else t(String(i), u + 8.2, 16.1, 3.2, c);
        if (type == 'ml') { p.round(WH, u - 10.8, -15.4, u - 3, -10.9, .4); t('+48V', u - 7, -12.2, 2, INK); t('SIG', u, -12.2, 2); t('PEAK', u + 6.4, -12.2, 2); }
        if (type == 'da') t('SIG', u, -12, 2);
        if (type == 'ae') { t(`SIG ${a} – ${a + 1} SRC`, u, -11.7, 2); (m ? p.round : p.box)(WH, u - 3, -19.2, u + 3, -16.9, .3, .25); t(m ? 'OUT' : 'IN', u, -18, 1.6, m ? INK : WH); } } }, { z: .4 * U });
    k.part('ryslot', G, { press: 0, zoom: 6 });
    local(C, 'ryslot', [[-198.2, -.6], [198.2, -.6]], thumb(), { z: .4 * U, zoom: 6 });
    const L = f => ALL.filter(f).map(i => [chan(i), CV]), o = { z: .55 * U, zoom: BIG ? 4 : 3 }; const fem = L(i => !male(i)), mal = L(male);
    if (fem.length) { local(C, type == 'ae' ? 'aesin' : 'input', fem, xf(), o); local(C, 'ryslot', rel(fem, -5, 14), slot(4.6, 1.7), o); } if (mal.length) { local(C, type == 'ae' ? 'aesout' : 'output', mal, xm(), o); local(C, 'ryslot', rel(mal, -1.6, 13.7), slot(12.4, 1.7), o); }
    const at = (d, v) => ALL.map(i => [chan(i) + d, v]), ol = { ...o, zoom: 2.6 };
    if (type == 'ml') { const l = led(OFFL); swap.push(l[0].mat); local(C, 'led48', at(-5, -15.2), l, ol); local(C, 'sig', at(0, -15.2), led(OFFL), ol); local(C, 'peak', at(5, -15.2), led(OFFL), ol); }
    if (type == 'da') local(C, 'sig', at(0, -14.9), led(OFFL), ol);
    if (type == 'ae') { local(C, 'sigaes', [...at(-5, -14.6), ...at(0, -14.6)], led(OFFL), ol); local(C, 'src', at(5, -14.6), led(OFFL), ol); }
  }
  live(s => swap.forEach(m => m.color.copy(lin(s.mic && s.p48 ? RED : OFFL))));

  /* ================= rear ================= */
  const ox = BIG ? -1.8 : 0, oy = BIG ? 221.3 : 0, hx = BIG ? -2 : 0, hy = BIG ? 223.1 : 0, zr = .15 * U, LK = '#e9ecee';
  const RT = (p, dx, dy) => (s, x, y, h, c = LK, al) => p.text(s, px(x + dx), py(y + dy), h, c, al), VT = (p, dx, dy) => (s, x, y, h, c = LK) => turned(p, s, px(x + dx), py(y + dy), h, c, -Math.PI / 2);
  sheet(R, px(25.4), .5, px(454.6), H - .5, BIG ? 4 : 4.6, p => { p.fill(REAR, -300, -5, 300, H + 5); const o = (a, b, c, d) => p.box('#54575b', px(a), py(d), px(c), py(b), 1.5, .3);
    if (BIG) { o(34, 12, 142.5, 221); o(34, 222.5, 142.5, 431.5); RT(p, 0, 0)('A', 148, 181, 4); RT(p, 0, 0)('B', 148, 391, 4); } else { o(35, 15, 132.5, 112); o(136, 15, 233.5, 112); p.line('#54575b', .3, [px(33), py(0)], [px(33), py(H)]); p.line('#54575b', .3, [px(447), py(0)], [px(447), py(H)]); RT(p, 0, 0)('A', 41, 119, 4); RT(p, 0, 0)('B', 142, 119, 4); RT(p, 0, 0)('YAMAHA', 252, 21.5, 4.8, LK, 'left'); RT(p, 0, 0)('MODEL RPio222', 274.5, 22.8, 2.2, LK, 'left'); } }, { z: zr });
  sheet(R, px(319 + ox), py(74 + oy), px(445 + ox), py(15 + oy), 11, p => { const t = RT(p, ox, oy), v = VT(p, ox, oy), b = (a, q, c, d) => p.box(LK, px(a + ox), py(d + oy), px(c + ox), py(q + oy), 1.4, .45), r = (c, a, q, e, d) => p.round(c, px(a + ox), py(d + oy), px(e + ox), py(q + oy), .4); p.fill(REAR, -300, -5, 300, H + 5);
    b(321, 19.2, 364.5, 53.7); r(LK, 326.5, 17, 359.5, 21.4); t('FAULT OUTPUT', 343, 19.2, 3.2, REAR); t('NO', 335.5, 33, 3.2); t('C', 343.4, 33, 3.2); t('NC', 351, 33, 3.2); b(366, 19.2, 404.3, 53.7); r(REAR, 369.5, 17, 401, 21.4); t('WORD CLOCK', 385.2, 19.2, 3.2); t('OUT', 374.6, 23.8, 3.2); t('IN', 396, 23.8, 3.2); t('75Ω TRMTD', 395.4, 27.6, 2.1); b(405.8, 19.2, 443, 53.7); r(REAR, 425.5, 17, 439, 24.5); v('LINK/ACT', 436, 35.5, 2.9);
    r(LK, 430.8, 17.6, 434.2, 19.4); r(LK, 427.2, 21.6, 430.8, 23.6); r(LK, 434.4, 21.6, 438, 23.6); p.line(LK, .3, [px(432.5 + ox), py(19 + oy)], [px(432.5 + ox), py(20.6 + oy)]); p.line(LK, .3, [px(429 + ox), py(22 + oy)], [px(429 + ox), py(20.6 + oy)], [px(436.2 + ox), py(20.6 + oy)], [px(436.2 + ox), py(22 + oy)]); p.line(LK, .4, [px(423.5 + ox), py(53.7 + oy)], [px(423.5 + ox), py(60 + oy)]);
    for (const [x, n, q] of [[378, 'HY128', '2'], [423.5, 'HY256', '1']]) { t(n, x, 64 + hy - oy, 3.4); r(LK, x - 6.4, 66.8 + hy - oy, x + 6.4, 71.2 + hy - oy); t(q, x, 69 + hy - oy, 3.4, REAR); } }, { z: .3 * U });
  const dark = phil(2.7, 1.3, '#7b8083'), pale = phil(4, 1.3, '#e6e8e8'), fixR = (id, L, l, o = {}) => fix(R, id, L, l, { z, ...o });
  fixR(null, BIG ? [...cross([29.7, 134, 238, 343, 447.5], [7, 436]), ...cross([29.7, 447.5], [113.5, 221]), [29.7, 328.5], [448.5, 332.5], [448.5, 423], [342.5, 301.5], [342.5, 391.5], [362.7, 292.5], [436, 292.5], [360, 432.7], [405, 432.7], ...[0, 210].flatMap(d => [[46, 29.5 + d], [110, 41.5 + d], [110, 117 + d], [110, 192 + d], [46, 204.3 + d]])]
    : [...cross([38.3, 138.8, 239.7, 340.5, 441.3], [10]), ...cross([29, 450.5], [18.5, 109, 200]), [52, 119], [97, 119], [153, 119], [198, 119], [48, 211.6], [144, 211.6], [239.7, 211.6], [335.5, 211.6], [361.5, 209.8], [407, 209.8], [431.2, 211.6], [344, 78], [344, 168.7], [364, 69], [437.5, 69], ...[0, 101].flatMap(d => [[55 + d, 20], [111 + d, 25.5], [49.5 + d, 106.3], [111 + d, 101], [111 + d, 88.5]])], dark);
  fixR(null, BIG ? [0, 210].flatMap(d => [[43.5, 17 + d], [137, 17 + d], [137, 117 + d], [43.5, 216 + d], [137, 216 + d]]) : [0, 101].flatMap(d => cross([39 + d, 128.5 + d], [22, 104.7])), pale);
  /* fans with wire guards */
  const fan = (x, y, rings, q, hub) => { const g = new T.Group(), O = 1.16 * q, c = O * .42, oct = [[-c, -O], [c, -O], [O, -c], [O, c], [c, O], [-c, O], [-O, c], [-O, -c]].map(p => p.map(v => v * U)); g.add(k.plate(oct, .1 * U, pl('#08090a'), .001)); g.add(k.put(g, k.cyl(q * .46 * U, .3 * U, pl('#232527')), 0, 0, .1 * U));
    const bl = []; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, P = [[.44, -.1], [1.08, .05], [1.02, .42], [.44, .3]].map(([r, d]) => [Math.cos(a + d) * r * q * U, Math.sin(a + d) * r * q * U]), b = k.plate(P, .15 * U, pl('#1b1d1f'), .001).geometry; bl.push(b.index ? b.toNonIndexed() : b); } g.add(new T.Mesh(join(bl), pl('#1b1d1f')));
    const w = []; for (const r of rings) { const t = new T.TorusGeometry(r * U, .55 * U, 6, 56); t.translate(0, 0, 5 * U); w.push(t); } const len = q * Math.SQRT2; for (const s of [-1, 1]) for (const d of [-1.7, 1.7]) for (const e of hub ? [1, -1] : [0]) { const t = new T.CylinderGeometry(.55 * U, .55 * U, (e ? len - hub : len * 2) * U, 6); t.translate(d * U, e * (len + hub) / 2 * U, 6 * U); t.rotateZ(s * Math.PI / 4); w.push(t); }
    const wm = new T.Mesh(join(w), wire); wm.castShadow = true; g.add(wm); if (hub) g.add(k.put(g, k.ring(hub * U, 2.8 * U, .8 * U, metal('#a5a8aa', .4)), 0, 0, 5.6 * U)); many(g, null, cross([-q, q], [-q, q]), [S(k.ring(5.6 * U, 3.4 * U, 6 * U, metal('#dfe2e2', .3))), ...phil(4.4, 7.4, '#d9c98f')]); k.put(R, g, px(x) * U, py(y) * U, z); k.part('fan', g, { press: 0, zoom: 5 }); };
  if (BIG) { fan(71, 69.7, [28, 22, 16], 25.2, 8); fan(71, 279.7, [28, 22, 16], 25.2, 8); fan(234, 70, seq(45, 7, -6), 41.5, 0); } else { fan(74, 55, [28, 22, 16], 25.2, 8); fan(175, 55, [28, 22, 16], 25.2, 8); fan(290, 152, seq(45, 7, -6), 41.6, 0); }
  { const w = [[-12.4, 8.6], [12.4, 8.6], [12.4, -3], [6.6, -8.6], [-6.6, -8.6], [-12.4, -3]].reverse().map(q => q.map(v => v * U)), wing = [[-14.4, 10], [14.4, 10], [24.6, 1.6], [24.6, -1.6], [14.4, -10], [-14.4, -10], [-24.6, -1.6], [-24.6, 1.6]].reverse().map(q => q.map(v => v * U));
    fixR('acin', BIG ? [[71.2, 180.5], [71.2, 390.5]] : [[74, 97], [175, 97]], [S(k.plate(wing, 1.6 * U, pl('#26282a', 1.2), .3 * U)), S(k.rbox(28.6 * U, 20.2 * U, 3 * U, 2 * U, pl('#2b2d2f', 1.2), .4 * U)), S(k.plate(w, 3.05 * U, hole, .001)), ...[[-7, 1.6], [0, -2.4], [7, 1.6]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, steel), null, 3.05 * U, x * U, y * U)), ...[-20.2, 20.2].flatMap(x => [S(k.cyl(2.7 * U, .6 * U, pl('#4a4d50')), null, 1.6 * U, x * U, 0), S(k.box(2.8 * U, .6 * U, .1 * U, hole), null, 2.2 * U, x * U, 0), S(k.box(.6 * U, 2.8 * U, .1 * U, hole), null, 2.2 * U, x * U, 0)])], { zoom: 3.6 }); }
  if (BIG) fixR('gscrew', [[71, 204.3], [71, 414.3]], [S(k.cyl(6 * U, .6 * U, metal('#d9dcdc', .35))), ...phil(4.2, 2.6, '#8a8f92')]);
  /* fault output, word clock, network */
  const rx = L => rel(L, ox, oy);
  fixR(null, rx([[329.3, 45], [357.3, 45], [375, 33], [396.2, 33]]), dark, { z: .8 * U });
  fixR('fault', rx([[343.4, 45.7]]), [S(k.rbox(20 * U, 11.4 * U, .6 * U, .5 * U, pl('#101112'), .1 * U)), S(k.frame(18 * U, 9.6 * U, 5 * U, .3 * U, 1 * U, pl('#22c271', 1.5))), S(k.box(17 * U, 8.6 * U, .8 * U, pl('#0f8f50', 1.3))), pin(2.4, [[-5.1, 0], [0, 0], [5.1, 0]], .1, pl('#0a6b3b', 1.2), .85), pin(.5, [[-5.1, 0], [0, 0], [5.1, 0]], 3, steel, .9)]);
  fixR('wordclock', rx([[375, 42.9], [396.3, 42.9]]), [S(k.cyl(7.1 * U, .9 * U, nickel)), S(lathe([[4.9, 0], [4.9, 9], [3.9, 9], [3.9, 1]], nickel)), S(k.box(12 * U, 1.8 * U, 1.8 * U, nickel), null, 5.4 * U), S(k.cyl(3.9 * U, 1.2 * U, pl('#e4e4df', 1.3))), S(k.cyl(.8 * U, 5 * U, brass), null, 1.2 * U)]);
  const eth = (t = 13.2) => [S(k.ring(11 * U, 9.6 * U, 2.4 * U, metal('#a9adae', .3))), S(k.cyl(9.7 * U, .4 * U, pl('#101112'))), S(k.box(12 * U, 7 * U, .5 * U, hole), null, 0, 0, 1 * U), S(k.box(5 * U, 3 * U, .5 * U, hole), null, 0, 0, -4 * U), S(k.ring(9.4 * U, 8.2 * U, 1.8 * U, pl('#1d1f21', 1.2))), pin(.32, seq(-3.85, 8, 1.1).map(x => [x, 3.7]), 1, brass, .5), ...[-1, 1].map(s => S(k.box(1.6 * U, 3.2 * U, 1.2 * U, steel), null, .4 * U, s * 6.8 * U, .5 * U)), ...tab(), ...flange()];
  fixR('netport', rx([[420, 37.5]]), eth()); fixR('netled', rx([[436.3, 47.8]]), led(OFFL), { zoom: 2.4 });
  /* HY card bay */
  const Hy = L => rel(L, hx, hy);
  { const [[bx, by]] = Hy([[397.4, 139]]); const g = k.group(R, px(bx) * U, py(by) * U, zr); g.add(k.box(91.8 * U, 127 * U, .2 * U, pl('#0c0d0e'))); for (const [x, w] of [[-42.4, 6.6], [3.6, 6.6], [45, 1.2]]) { const m = k.box(w * U, 126 * U, .7 * U, metal('#b5b1ab', .4)); k.put(g, m, x * U, 0, .1 * U); } many(g, null, [[3.6, 57.5], [3.6, -57.5]], phil(3.8, 1.2, '#dcdcd8'), { z: .8 * U }); }
  const card = (id, x, w, draw) => { const g = new T.Group(), [[cx, cy]] = Hy([[x, 138.8]]); g.add(k.rbox(w * U, 124 * U, .5 * U, 1 * U, pl('#222426', 1.1), .1 * U)); sheet(g, -w / 2 + .3, -61.8, w / 2 - .3, 61.8, 14, p => { p.fill('#303234', -100, -100, 100, 100); draw(p, (s, a, b, h, c = LK) => p.text(s, a - x, 138.8 - b, h, c), (s, a, b, h, c = LK) => turned(p, s, a - x, 138.8 - b, h, c, -Math.PI / 2), (...q) => p.line(LK, .35, ...q.map(([a, b]) => [a - x, 138.8 - b]))); }, { z: .65 * U }); k.put(R, g, px(cx) * U, py(cy) * U, .4 * U); k.part(id, g, { press: 0, zoom: 4 }); };
  card('dantecard', 377.8, 36, (p, t, v, l) => { v('YAMAHA', 364.6, 88.5, 4.2); v('MODEL HY144-D', 364, 114, 2.2); v('ERROR', 375, 97, 2.2); v('SYNC', 375, 108, 2.2); v('SYSTEM', 375, 119, 2.2); l([377.8, 92], [377.8, 125]); for (const y of [97.5, 118]) { v('LINK/', 380.8, y + 4.5, 1.9); v('ACT', 383.4, y + 4, 1.9); v('1G', 383.4, y - 2, 1.9); } v('SECONDARY', 389.8, 98.4, 1.8); v('PRIMARY', 389.8, 118.6, 1.8); v('SECONDARY', 392.4, 142, 2.3); v('PRIMARY', 392.4, 167.5, 2.3); v('Dante', 369.8, 184.5, 4); });
  card('twinlane', 423.5, 36, (p, t, v) => { v('YAMAHA', 410.8, 90, 4.2); v('MODEL HY256-TL', 416.2, 92, 2.2); v('ERR', 414.5, 138.7, 2.6); v('LINK', 420.5, 138.7, 2.6); v('TX', 426.5, 138.7, 2.6); v('RX', 432.5, 138.7, 2.6); v('IN', 409, 131.7, 2.6); v('OUT', 409, 144.6, 2.6); v('TWINLANe', 416.4, 184, 2.3); });
  const zc = { z: 1.2 * U }, turn = L => L.map(l => { const g = l.geo.clone(); g.rotateZ(Math.PI / 2); return { ...l, geo: g }; });
  fixR('dante', Hy([[378, 138.3], [378, 165.5]]), turn(eth()), zc);
  fixR('danteled', Hy([[371.6, 96.6], [371.6, 107.6], [371.6, 118.8]]), led(OFFL), { ...zc, zoom: 2.4 }); fixR('dantelink', Hy([[387, 96], [387, 101.3], [387, 116], [387, 121.2]]), led(OFFL), { ...zc, zoom: 2.4 });
  fixR('twinport', Hy([[423.5, 115.6], [423.5, 161.5]]), [S(k.rbox(30.4 * U, 25 * U, 1 * U, 2.4 * U, pl('#1c1d1f', 1.2), .2 * U)), S(k.ring(11.4 * U, 9.6 * U, 2.8 * U, pl('#141516', 1.4))), S(k.cyl(9.7 * U, 1.3 * U, pl('#2a2c2e', 1.1))), S(k.box(6 * U, 4 * U, .1 * U, hole), null, 1.3 * U, -1.6 * U, 2.8 * U), S(k.box(6 * U, 4 * U, .1 * U, hole), null, 1.3 * U, -1.6 * U, -2.8 * U), pin(.9, [[5.6, 3.6], [6.6, 1.2], [6.6, -1.2], [5.6, -3.6]], .1, hole, 1.3), ...[[12.4, 9.2], [-12.2, -9.6]].flatMap(([x, y]) => [S(k.cyl(2.5 * U, .8 * U, pl('#3a3c3f')), null, 1 * U, x * U, y * U), S(k.box(2.6 * U, .6 * U, .1 * U, hole), null, 1.8 * U, x * U, y * U), S(k.box(.6 * U, 2.6 * U, .1 * U, hole), null, 1.8 * U, x * U, y * U)])], zc);
  const tl = (id, x) => fixR(id, Hy([[x, 131.7], [x, 145.7]]), led(OFFL), { ...zc, zoom: 2.4 }); tl('tlerr', 414.5); tl('tllink', 420.5); tl('tltx', 426.5); tl('tltx', 432.5);
  fixR(null, Hy([[378, 81.3], [423.4, 81.3], [366.6, 195.6], [411.8, 195.6]]), phil(3.5, 1.6, '#54585b'), zc);
  { const pr = [[0, -4], [0, 7], [5, 7], [20, 1], [20, -1.5], [5, -4]].map(q => q.map(v => v * U)), L = [S(k.box(20 * U, 11 * U, 3 * U, pl('#17181a', 1.3)), null, 0, 0, 1.4 * U), S(k.box(19 * U, 7 * U, 13 * U, pl('#26282a', 1.3)), null, 2 * U, 0, -1 * U), S(k.box(13.4 * U, 3.4 * U, 11 * U, pl('#f0302a', 1.7)), null, 3 * U, 0, 5.2 * U), ...seq(-3.6, 5, 1.3).map(y => S(k.box(19.2 * U, .5 * U, .3 * U, pl('#6a6d70', 1.2)), null, 15 * U, 0, y * U)), ...[-7.2, 7.2].map(x => S(k.box(1.8 * U, 9 * U, 5 * U, steel), null, 0, x * U, -10 * U))]; fixR('lever', Hy([[384, 188], [430.6, 188]]), L, zc); }
  /* underside of the RPio622: raised strips, from the drawing on page 20 */
  if (BIG) many((g => { g.rotation.x = Math.PI / 2; return g; })(k.group(M, 0, 0, 0)), null, [[1554, 706], [1651, 706], [1129, 790], [1325, 790], [1521, 790], [1554, 883], [1651, 883], [1188, 1050], [1325, 1050], [1462, 1050], [1554, 1050], [1651, 1050], [1554, 1217], [1651, 1217], [1554, 1383], [1651, 1383]].map(([x, y]) => [(x - 1324.5) / 1.664, 0, y]).map(([x, , y]) => [x, (y - 670) / 1.664 - D / 2]), [S(k.box(8.4 * U, 20 * U, 1.4 * U, pl('#22262e', 1.2)))], { z: 0 });
}

Guide({ ...CONTENT, build });
}
