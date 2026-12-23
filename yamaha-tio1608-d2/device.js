/* Yamaha Tio1608-D2 I/O rack: 3D model and the Guide() call. Texts are in content.js, the meaning of the switches in screens.js.
   Shape and positions measured from the vector drawings in the Owner's Manual (pages 9, 11 and 123), colors from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 88, D = 349;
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
  const PANEL = '#26272a', WH = '#e4e8e9', GREY = '#b4b8ba', BODY = '#4a4c50', INK = '#1b1c1e';
  const IX = Array.from({ length: 8 }, (_, i) => 48 + 24.95 * i), OX = Array.from({ length: 8 }, (_, i) => 257 + 25 * i), IY = [30, 63.2], OY = 63;
  const cross = (a, b) => b.flatMap(y => a.map(x => [x, y])), rel = (L, dx, dy) => L.map(([x, y]) => [x + dx, y + dy]);
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const fix = (g, id, L, layers, o = {}) => many(g, id, PT(L), layers, { press: 0, zoom: 3, ...o });

  /* ================= chassis ================= */
  const M = new T.Group(); scene.add(M); const bodyM = pl('#1f2021', 1), earM = pl('#191a1b', 1.2);
  const box = (w, h, d, m, x, y, z) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, z * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  box(428, H - .6, D - 8, bodyM, 0, H / 2, -4); box(428.6, H, 8, pl(PANEL), 0, H / 2, D / 2 - 4.1);
  const F = k.group(M, 0, 0, D / 2 * U), R = k.group(M, 0, 0, -D / 2 * U); R.rotation.y = Math.PI;
  const Up = k.group(M, 0, H * U, 0); Up.rotation.x = -Math.PI / 2;
  const phil = (r = 3, h = .9, c = '#2a2b2d') => [S(k.cyl(r * U, h * U, metal(c, .45), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .3 * U, .1 * U, pl('#020202')), null, h * U), S(k.box(r * .3 * U, r * 1.15 * U, .1 * U, pl('#020202')), null, h * U)];
  many(Up, null, [75, 190.6, 290, 405.7].map(x => [x - 240, -(D / 2 - 18)]), [S(k.cyl(5.4 * U, .12 * U, pl('#101112')))]);
  many(Up, null, [75, 190.6, 290, 405.7].map(x => [x - 240, -(D / 2 - 18)]), phil(3.1, .4), { z: .1 * U });
  for (const s of [-1, 1]) {
    const e = new T.Shape(), b = 25.5, c = 2.4, P = [[c, 0], [b, 0], [b, H], [c, H], [.6, H - .6], [0, H - c], [0, c], [.6, .6]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]);
    (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const y of [6.4, 81.6]) { const h = new T.Path(), X = s * (240 - 8.7), Y = H - y; h.absarc((X + 2.2) * U, Y * U, 3.3 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.2) * U, Y * U, 3.3 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const g = new T.Group(), ear = k.ext(e, 2.5 * U, earM, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -2.5 * U);
    const L = k.group(g, s * 215 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const sd = q => q.map(([d, y]) => [s * d, H - y]);
    const Q = [[0, 0], [131.5, 0], [133, 1.5], [133, H - 1.5], [131.5, H], [0, H]].map(([d, y]) => [s * d * U, y * U]), side = k.plate(s > 0 ? Q : Q.reverse(), 2.5 * U, earM, .3 * U); side.castShadow = side.receiveShadow = true; L.add(side); side.position.z = -1 * U;
    const G = k.group(L, 0, 0, 1.5 * U); many(G, null, sd([[35, 9.8], [35, 78], [77.6, 44]]), phil(4.1, 2.2)); many(G, null, sd([[85.6, 9.8], [85.6, 78]]), [S(k.rbox(5 * U, 4.2 * U, .1 * U, 1.6 * U, pl('#050506'), .001))]); many(G, null, sd([[128, 44]]), [S(k.cyl(2 * U, .1 * U, pl('#050506')))]);
    const B = k.group(L, 0, 0, -1 * U); many(B, null, sd([[177.5, 78], [331, 78]]), [S(k.cyl(6.4 * U, .15 * U, pl('#111213'))), ...phil(3.6, 1.6)]);
    k.part('ears', g, { press: 0, zoom: 5 });
    if (s < 0) many(B, 'sidevent', sd([23, 46].flatMap(y => Array.from({ length: 10 }, (_, i) => [207, y + i * 1.75]))), [S(k.box(42 * U, .8 * U, .1 * U, pl('#030304')))], { press: 0, zoom: 4 });
  }

  /* ================= print on the front ================= */
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al);
  const head = (p, x, y0, y1, w, c) => { p.line(c, .4, [px(x - 11.8), py(y1)], [px(x - 11.8), py(y0)], [px(x + 9.6), py(y0)], [px(x + 10.7), py(y0 + 1.2)], [px(x + 10.7), py(y0 + w)]); p.line(c, .3, [px(x + 6), py(y1)], [px(x + 9.2), py(y1)], [px(x + 10.7), py(y1 + 1.6)]); };
  const front = (x0, x1) => sheet(F, px(x0), .3, px(x1), H - .3, 9, p => {
    const t = TXT(p); p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      t('YAMAHA', 38, 5.8, 5.6, WH, 'left'); p.box(WH, px(31.6), py(80.4), px(238), py(10.9), 1.6, .4); p.fill(PANEL, px(119.3), py(11.6), px(151.4), py(10.2)); p.line(WH, .4, [px(119.3), py(10.9)], [px(119.3), py(6.6)], [px(151.4), py(6.6)], [px(151.4), py(10.9)]); t('INPUT', 135.3, 8.9, 2.8);
      IY.forEach((y, r) => IX.forEach((x, i) => { head(p, x, y - 18, y - 13.8, 11.4, WH); p.line(WH, .4, [px(x - 11.8), py(y - 13.8)], [px(x - 6.6), py(y - 13.8)], [px(x - 6.6), py(y - 18)]); t(String(r * 8 + i + 1), x - 9.2, y - 15.9, 3); p.round(GREY, px(x - 11.5), py(y + 13.3), px(x - 4.4), py(y + 9.3), .6); t('+48V', x - 8, y + 11.2, 2.2, INK); }));
    } else {
      p.round(GREY, px(241.4), py(82.4), px(447.6), py(42.8), 1.6); p.round(GREY, px(328.5), py(43.4), px(361), py(38.2), .5); t('OUTPUT +4dBu', 344.8, 40.7, 2.8, INK);
      OX.forEach((x, i) => { head(p, x, 44.9, 49.6, 12.4, INK); p.fill(INK, px(x - 11.8), py(49.6), px(x + 10), py(45)); t(String(i + 1), x - 8.9, 47.3, 3.2); });
      t('STATUS', 260.2, 16.2, 2.5); t('INPUT', 253.6, 20.8, 2.5); t('OUTPUT', 266.8, 20.8, 2.5); t('UNIT ID', 294.5, 16.2, 2.5); [288, 294.5, 301].forEach((x, i) => { t(String(i + 1), x, 21.2, 2.6); p.line(WH, .3, [px(x), py(26)], [px(x), py(28)], [px(294.5 + (i - 1) * 2.4), py(31.8)]); });
      t('QUICK CONFIG', 325, 13.7, 2.5); t('FOR TF', 325, 17, 2.5); t('OFF', 320.8, 20.8, 2.5); t('ON', 328.8, 20.8, 2.5); t('SYSTEM', 353.4, 16.2, 2.5); t('SYNC', 366, 16.2, 2.5); for (const x of [350.3, 362.9]) p.line(WH, .3, [px(x), py(22.4)], [px(x), py(18.6)], [px(x + 6.3), py(18.6)], [px(x + 6.3), py(22.4)]); t('Dante', 360, 29.8, 4.6);
      t('+48V ACTIVE', 391.2, 16.2, 2.5); t('OFF', 387.8, 20.8, 2.5); t('ON', 395.4, 20.8, 2.5); t('I/O RACK', 386.6, 7.8, 2.5, WH, 'right'); t('Tio1608-D2', 418.6, 6.6, 6.4); p.line(WH, .35, [px(414), py(18.7)], [px(417), py(18.7)]); p.line(WH, .45, [px(445.5), py(14.2)], [px(445.5), py(17.8)]);
      const g = p.g, X = x => x - x0, Y = y => y - .3; g.strokeStyle = WH; g.lineWidth = .4; g.beginPath(); g.arc(X(445.5), Y(35.6), 1.6, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X(445.5), Y(33.3)); g.lineTo(X(445.5), Y(35.4)); g.stroke();
    }
  }, { z: .15 * U });
  front(26, 239.8); front(239.8, 454);

  /* ================= front parts ================= */
  const z = .75 * U, Z = { z }, hole = pl('#030304'), nut = pl('#1f2123', 1.35), brass = metal('#d8a94e', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const tab = y => [S(k.rbox(9.6 * U, 5.2 * U, 5.4 * U, 1.7 * U, metal('#c9cccd', .32), .5 * U), null, 0, 0, y * U), S(k.box(5 * U, 3.4 * U, 3 * U, metal('#b9bcbd', .35)), null, 0, 0, (y - 3.6) * U), S(k.text('PUSH', { h: 2.6 * U, color: '#1b1c1e' }), null, 5.55 * U, 0, (y - .4) * U)];
  const flange = () => [[-10, 10], [10, -10]].flatMap(([x, y]) => [S(k.cyl(3.1 * U, 1.4 * U, metal('#232426', .4), { top: 2.7 * U }), null, 0, x * U, y * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U)]);
  const xf = () => [S(k.ring(11.3 * U, 9.6 * U, 2.8 * U, nut)), S(k.ring(9.7 * U, 7.5 * U, 1.9 * U, pl('#0f1011', 1.2))), S(k.cyl(7.5 * U, 2.5 * U, pl('#212224', 1.15))), pin(1.35, [[-3.8, 0], [3.8, 0], [0, -4.5]], .1, hole, 2.5), S(k.box(3 * U, 1 * U, .1 * U, hole), null, 2.5 * U, 0, 5.6 * U), ...tab(14.7), ...flange()];
  const xm = () => [S(k.ring(11.4 * U, 8.4 * U, 2.6 * U, nut)), S(k.cyl(8.4 * U, .8 * U, pl('#0b0b0c'))), pin(1.1, [[-4, 0], [4, 0], [0, -4]], 1.9, brass, .3), S(k.box(2.2 * U, 1.6 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 5.4 * U, 5.4 * U), S(k.box(3.4 * U, 1 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 0, -7.6 * U), ...flange()];
  const inAll = cross(IX, IY), outAll = OX.map(x => [x, OY]), slotG = w => [S(k.rbox(w * U, 2 * U, .08 * U, .98 * U, hole, .001))];
  /* combo jack: three XLR holes around a hole for a 6.3 mm plug */
  const combo = () => [S(k.ring(11.3 * U, 9.8 * U, 2.8 * U, nut)), S(k.ring(9.9 * U, 7.9 * U, 1.9 * U, pl('#0f1011', 1.2))), S(k.cyl(7.9 * U, 2.5 * U, pl('#212224', 1.15))), S(k.cyl(3.4 * U, .1 * U, hole), null, 2.5 * U), pin(1.35, [[-4, 0], [4, 0], [0, -4]], .1, hole, 2.5), S(k.ring(3.5 * U, 3 * U, .1 * U, pl('#4a4c4f')), null, 2.52 * U), ...tab(13.7), ...flange()];
  fix(F, 'frontvent', [...rel(inAll, 0, -13.8)], slotG(14), Z); fix(F, 'frontvent', OX.flatMap(x => [[x - 3.1, 47.3], [x + 5.4, 47.3]]), slotG(5.6), Z);
  fix(F, 'input', inAll, combo(), Z); fix(F, 'output', outAll, xm(), Z);
  const led = c => [S(k.ring(1.65 * U, 1.3 * U, .25 * U, pl('#101113'))), S(k.cyl(1.35 * U, 1 * U, basic(c), { top: 1 * U }))], RED = '#ff4a44', GRN = '#1fd27a', ORG = '#f6b13c', OFFL = '#3a3436';
  const DARK = '#3b4340';
  fix(F, 'led48', rel(inAll, -6.6, 13.4), led(OFFL), Z); fix(F, 'statin', [[253.8, 24.6]], led(DARK), Z); fix(F, 'statout', [[266.4, 24.6]], led(DARK), Z); fix(F, 'sysled', [[350.3, 24.6]], led(GRN), Z); fix(F, 'sysled', [[356.6, 24.6]], led(OFFL), Z); fix(F, 'syncled', [[362.9, 24.6]], led(GRN), Z); fix(F, 'syncled', [[369.2, 24.6]], led(DARK), Z); fix(F, 'pwrled', [[411.2, 18.7]], led(GRN), Z);
  /* slide switches follow the working copy */
  const live = f => k.screens.push(s => f(s && s.d ? s : TIO.fresh()));
  const slide = (face, id, x, y, w, h, steps, get, red) => { const g = new T.Group(); g.add(k.frame(w * U, h * U, .8 * U, .4 * U, .6 * U, pl('#0b0c0d', 1.3))); g.add(k.box((w - .8) * U, (h - .8) * U, .2 * U, hole)); if (red) k.put(g, k.box((w - 1) / 2 * U, (h - 1) * U, .15 * U, pl('#d2232a', 1.5)), -(w - 1) / 4 * U, 0, .1 * U); const n = new T.Group(), nw = (w - 1) / 2; n.add(k.box(nw * U, (h - 1) * U, 2 * U, metal('#5b6063', .4))); for (let i = -1; i < 2; i++) n.add(k.put(n, k.box(.35 * U, (h - 1.4) * U, .3 * U, pl('#101112')), i * nw * .28 * U, 0, 2 * U)); g.add(n); k.put(face, g, px(x) * U, py(y) * U, z); n.position.z = .2 * U; const set = v => { n.position.x = ((v / (steps - 1)) - .5) * (w - 1 - nw) * U; }; set(0); live(s => set(get(s))); k.part(id, g, { press: 0, zoom: 2.6 }); };
  slide(F, 'unitid', 294.5, 34.4, 9.6, 5.6, 3, s => s.id - 1); slide(F, 'quick', 325, 25.5, 7.6, 5.6, 2, s => s.qc); slide(F, 'sw48', 392, 25.5, 7.6, 5.6, 2, s => s.p48, 1); slide(R, 'fansw', 217.7, 70.6, 7.6, 4.6, 2, s => 1 - s.fan);
  { const on = basic(GRN), of = basic(DARK); [288, 294.5, 301].forEach((x, i) => { const g = new T.Group(); g.add(k.ring(1.65 * U, 1.3 * U, .25 * U, pl('#101113'))); const a = k.cyl(1.35 * U, 1 * U, of, { top: 1 * U }); g.add(a); k.put(F, g, px(x) * U, py(24.6) * U, z); k.part('unitid', g, { press: 0, zoom: 2.6 }); live(s => { a.material.color.copy(s.id == i + 1 ? on.color : of.color); }); }); }
  { const g = new T.Group(); g.add(k.frame(20.6 * U, 34 * U, 4 * U, 2.2 * U, 1.2 * U, pl('#0e0f10', 1.4))); g.add(k.box(18 * U, 31 * U, .4 * U, hole)); const c = k.rbox(14.6 * U, 28 * U, 6 * U, 1.2 * U, pl('#1d1f21', 1.4), .6 * U); c.rotation.x = -.17; c.position.set(0, .6 * U, .4 * U); g.add(c); const e = k.box(11.4 * U, 3.6 * U, 1 * U, pl('#2c2f31', 1.3)); e.rotation.x = -.17; e.position.set(0, -9.6 * U, 5.2 * U); g.add(e); for (const s of [-1, 1]) { const w = k.plate(s < 0 ? [[-9.4, -16], [-7.6, -16], [-7.6, 1], [-6.6, 14], [-9.4, 14]].map(q => q.map(v => v * U)) : [[9.4, -16], [9.4, 14], [6.6, 14], [7.6, 1], [7.6, -16]].map(q => q.map(v => v * U)), 9 * U, pl('#121314', 1.4), .5 * U); g.add(w); } k.put(F, g, px(429.5) * U, py(25.6) * U, z); g.scale.set(1.09, .88, .8); k.part('power', g, { press: 0, zoom: 3 }); }


  /* ================= rear ================= */
  sheet(R, px(26), .3, px(454), H - .3, 4.6, p => { const t = TXT(p); p.fill(BODY, -300, -5, 300, H + 5);
    { const g = p.g, L = [[30.4, 5], [36.8, 5], [41, 9.7], [49.4, 9.7], [53.8, 5], [231.4, 5], [235.8, 9.7], [244.4, 9.7], [248.8, 5], [426, 5], [430.4, 9.7], [439, 9.7], [443.4, 5], [449.6, 5], [449.6, 61], [443, 65], [443, 82], [449.6, 86], [30.4, 86], [36.8, 82], [36.8, 74], [30.4, 70]]; g.fillStyle = '#26272a'; g.beginPath(); L.forEach(([x, y], i) => i ? g.lineTo(px(x) - p.x0, p.y1 - py(y)) : g.moveTo(px(x) - p.x0, p.y1 - py(y))); g.closePath(); g.fill(); g.strokeStyle = '#050506'; g.lineWidth = .5; g.stroke(); }
    t('AC IN', 45.2, 26.6, 2.7); t('YAMAHA', 60, 10.6, 5.4, WH, 'left'); t('AUDIO INTERFACE', 89.5, 9.1, 2.3, WH, 'left'); t('MODEL Tio1608-D2', 89.5, 12.3, 2.3, WH, 'left'); t('100-240V ~ 50/60Hz 50W', 59.6, 18.8, 2.3, WH, 'left');
    p.box(WH, px(206.5), py(77.8), px(229), py(61.4), 1.4, .4); t('FAN', 217.7, 65.2, 2.7); t('HIGH', 212, 74.9, 2.4); t('LOW', 223.2, 74.9, 2.4);
    t('SECONDARY PORT', 233.3, 64.8, 2, WH, 'left'); p.line(WH, .25, [px(233.2), py(66.2)], [px(254.6), py(66.2)]); p.line(WH, .25, [px(233.2), py(72)], [px(254.6), py(72)]); t('DAISY CHAIN', 236.8, 67.9, 1.9, WH, 'left'); t('REDUNDANT', 236.8, 70.4, 1.9, WH, 'left'); t('START UP MODE', 283.8, 64.8, 2, WH, 'left'); p.line(WH, .25, [px(283.8), py(66.2)], [px(302.6), py(66.2)]); p.line(WH, .25, [px(283.8), py(72)], [px(302.6), py(72)]); t('REFRESH', 289, 67.9, 1.9, WH, 'left'); t('RESUME', 289, 70.4, 1.9, WH, 'left');
    /* small pictures of the switch positions: up or down */
    const pos = (x, y, L) => { p.line(WH, .25, [px(x), py(y + .9)], [px(x), py(y - .9)]); p.line(WH, .25, [px(x + L.length * 1.1 + .9), py(y + .9)], [px(x + L.length * 1.1 + .9), py(y - .9)]); L.forEach((d, i) => p.fill(WH, px(x + .6 + i * 1.1), py(y + (d ? .9 : 0)), px(x + 1.4 + i * 1.1), py(y - (d ? 0 : .9)))); }; pos(233.4, 67.9, [0]); pos(233.4, 70.4, [1]); pos(284, 67.9, [0, 0]); pos(284, 70.4, [1, 0]);
    p.line(WH, .25, [px(252.8), py(72.8)], [px(252.8), py(77.8)], [px(268.3), py(77.8)], [px(268.3), py(74.6)]); p.line(WH, .25, [px(275.8), py(74.4)], [px(275.8), py(75.6)], [px(278.4), py(75.6)], [px(278.4), py(74.4)]); p.line(WH, .25, [px(277.1), py(75.6)], [px(277.1), py(77.8)], [px(285.8), py(77.8)], [px(285.8), py(72.8)]);
    p.box(WH, px(308.8), py(77.8), px(380.3), py(22.9), 1.4, .4); t('Dante', 328, 28.8, 6); t('PRIMARY', 332.6, 36, 3); t('SECONDARY', 356.8, 36, 3); for (const x of [325.6, 349.5]) { p.line(WH, .3, [px(x), py(43.2)], [px(x), py(39.6)], [px(x + 14), py(39.6)], [px(x + 14), py(43.2)]); t('LINK/ACT', x - .2, 45.2, 2.1); t('1G', x + 14, 45.2, 2.1); }
  }, { z: .15 * U });
  const eth = () => [S(k.ring(11.3 * U, 9 * U, 2.6 * U, metal('#8f9496', .35))), S(k.cyl(9.1 * U, .4 * U, pl('#0a0a0b'))), S(k.box(12 * U, 7 * U, .5 * U, hole), null, 0, 0, 0), S(k.box(5 * U, 3 * U, .5 * U, hole), null, 0, 0, -5 * U), S(k.ring(8.8 * U, 7.6 * U, 2 * U, pl('#17181a', 1.2))), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, 2.8]), 1.2, brass, .5), ...[-1, 1].map(s => S(k.box(2 * U, 3.4 * U, 1.4 * U, metal('#c9cccd', .35)), null, .4 * U, s * 7 * U, 0)), ...tab(13.7), ...flange()];
  fix(R, 'primary', [[332.6, 63.1]], eth(), Z); fix(R, 'secondary', [[356.5, 63.1]], eth(), Z); fix(R, 'linkled', [[325.2, 49.2], [349.1, 49.2]], led(DARK), Z); fix(R, 'gled', [[340, 49.2], [363.9, 49.2]], led(DARK), Z);
  { const w = [[-9, 13], [4, 13], [9, 7.6], [9, -7.6], [4, -13], [-9, -13]].reverse().map(q => q.map(v => v * U)); fix(R, 'acin', [[45.2, 45.5]], [S(k.rbox(23.2 * U, 31.8 * U, 3 * U, 1.4 * U, pl('#121314', 1.35), .4 * U)), S(k.plate(w, 3.05 * U, hole, .001)), ...[[-2, 7], [2, 0], [-2, -7]].map(([x, y]) => S(k.box(4 * U, 2 * U, .8 * U, metal('#d5d8d9', .3)), null, 3.05 * U, x * U, y * U))], Z); }
  fix(R, 'gscrew', [[45.2, 78.2]], [S(k.cyl(4.9 * U, .8 * U, metal('#8d9293', .4))), ...phil(3.8, 2.2, '#3a3b3d')], Z);
  /* fan opening: four groups of curved slits, as in the drawing on page 11 */
  { const arc = (r0, r1, a0, a1) => { const n = 14, P = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, r = Math.min(r1, 29 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)))); P.push([r * Math.cos(a) * U, r * Math.sin(a) * U]); } for (let i = n; i >= 0; i--) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; P.push([r0 * Math.cos(a) * U, r0 * Math.sin(a) * U]); } const q = k.plate(P, .1 * U, '#000', .001).geometry; return q.index ? q.toNonIndexed() : q; };
    const gs = []; for (const q of [0, 90, 180, 270]) { gs.push(arc(27.3, 31.5, q - 28, q + 50), arc(21.8, 25.4, q - 33, q + 46), arc(16.6, 20, q - 30, q + 26)); } fix(R, 'vent', [[155, 44.4]], [{ geo: join(gs), mat: hole }], Z); fix(R, 'vent', [[180, 19.6], [130, 69.2], [130, 19.6], [180, 69.2]], [S(k.cyl(4.8 * U, .6 * U, pl('#17181a', 1.2))), ...phil(4, 2.4)], Z); }
  { const g = new T.Group(); g.add(k.rbox(22.6 * U, 6.6 * U, 1 * U, .3 * U, pl('#17181a', 1.2), .1 * U)); const inkT = k.text('ON', { h: 1.4 * U }); inkT.rotation.z = Math.PI / 2; k.put(g, inkT, -10.2 * U, .6 * U, 1.05 * U);
    for (let i = 0; i < 8; i++) { const x = (260.6 + 2.54 * i - 269.2) * U; k.put(g, k.box(1.5 * U, 3.4 * U, .1 * U, hole), x, .9 * U, 1 * U); const n = k.box(1.3 * U, 1.5 * U, 1 * U, basic('#eef1f2')); k.put(g, n, x, 0, 1 * U); live(s => { n.position.y = (s.d[i] ? .1 : 1.7) * U; }); k.put(g, k.text(String(i + 1), { h: 1.5 * U }), x, -2.1 * U, 1.05 * U); }
    k.put(R, g, px(269.2) * U, py(71) * U, z); k.part('dip', g, { press: 0, zoom: 2.2 }); }
  fix(R, null, [[33, 8.8], [45.2, 6.3], [33, 78.2], [240, 6.3], [434.7, 6.3], [446.7, 8.8], [446.7, 68.6], [313.5, 71], [375.4, 71]], phil(3, .9), Z);
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
