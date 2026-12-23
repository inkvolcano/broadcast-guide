/* Yamaha Rio3224-D3 and Rio1608-D3 I/O racks: 3D models and the Guide() call. Texts are in content.js, the display in screens.js.
   Shape and positions measured from the vector drawings in the Reference Manual (pages 9, 11 and 42), colors from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const BIG = model == 'r32', H = BIG ? 220 : 132, D = 350;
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
  const PANEL = '#5b6873', BLK = '#2a2c2f', WH = '#e9edee', BODY = '#303234';
  const IX = Array.from({ length: 8 }, (_, i) => 54 + 23.45 * i), OX = Array.from({ length: 8 }, (_, i) => 260.5 + 23.45 * i);
  const IY = BIG ? [51.5, 98.5, 145.5, 192.5] : [57.5, 104.3], OY = BIG ? [145.5, 192.5] : [104.6], AX = OX.slice(0, 4), AY = 98.5;
  const cross = (a, b) => b.flatMap(y => a.map(x => [x, y])), rel = (L, dx, dy) => L.map(([x, y]) => [x + dx, y + dy]);
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const fix = (g, id, L, layers, o = {}) => many(g, id, PT(L), layers, { press: 0, zoom: 3, ...o });

  /* ================= chassis ================= */
  const M = new T.Group(); scene.add(M); const bodyM = pl('#1f2021', 1), earM = pl('#191a1b', 1.2);
  const box = (w, h, d, m, x, y, z) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, z * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  box(428, H - 1, D - 15, bodyM, 0, H / 2, -6);
  box(428.6, H, 13, pl(PANEL, 1.05), 0, H / 2, D / 2 - 6.6);
  const F = k.group(M, 0, 0, D / 2 * U), R = k.group(M, 0, 0, -D / 2 * U); R.rotation.y = Math.PI;
  const Up = k.group(M, 0, H * U, 0); Up.rotation.x = -Math.PI / 2;
  const phil = (r = 3, h = .9, c = '#2a2b2d') => [S(k.cyl(r * U, h * U, metal(c, .45), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .3 * U, .1 * U, pl('#020202')), null, h * U), S(k.box(r * .3 * U, r * 1.15 * U, .1 * U, pl('#020202')), null, h * U)];
  const torx = () => [S(k.cyl(2.8 * U, .8 * U, metal('#4d5a68', .5), { top: 2.4 * U })), S(k.cyl(1.4 * U, .1 * U, pl('#0a0c0e'), { seg: 6 }), null, .8 * U)];
  /* the groove with four screws on the top */
  many(Up, null, [[0, -(D / 2 - 21)]], [S(k.rbox(378 * U, 13 * U, .3 * U, 6 * U, pl('#161718', 1.2), .001))]);
  many(Up, null, [60, 180, 300, 420].map(x => [x - 240, -(D / 2 - 21)]), phil(3.2, .3), { z: .3 * U });
  /* rack ears with slots; the part along the side has slanted corners and holes for a recessed position */
  const slots = BIG ? [37, 49.7, 110, 170.3, 183] : [37.3, 94.5];
  for (const s of [-1, 1]) {
    const e = new T.Shape(), a = 0, b = 25, c = 3, P = [[a + c, 0], [b, 0], [b, H], [a + c, H], [a, H - c], [a, c]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]);
    (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const y of slots) { const h = new T.Path(), X = s * (240 - 8.9), Y = H - y; h.absarc((X + 2.2) * U, Y * U, 3.5 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.2) * U, Y * U, 3.5 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const ear = k.ext(e, 2.5 * U, earM, .3 * U), g = new T.Group(); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -2.5 * U);
    const L = k.group(g, s * 215 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const f = d => s * d * U; /* d = mm behind the front */
    const Q = [[0, 0], [174, 0], [191, 17], [191, H - 17], [174, H], [0, H]].map(([d, y]) => [f(d), y * U]); const side = k.plate(s > 0 ? Q : Q.reverse(), 2.5 * U, earM, .3 * U); side.castShadow = side.receiveShadow = true; L.add(side); side.position.z = -1 * U;
    const row = BIG ? [25, 110, 195] : [24.5, 106], sd = (l, q) => q.map(([d, y]) => [s * d, H - y]);
    const G = k.group(L, 0, 0, 1.5 * U); many(G, null, sd(0, cross([33, 84], row)), phil(4.2, 2.6));
    many(G, null, sd(0, cross([39, 89, 139], [7, H - 7]).concat(cross([74, 124], [14, H - 14]))), [S(k.cyl(3.8 * U, .1 * U, pl('#050506')))]);
    many(G, null, sd(0, row.flatMap(y => [[134, y], [184, y]])), [S(k.cyl(2.2 * U, .1 * U, pl('#050506')))]);
    many(G, null, sd(0, [[24, 13], [24, H - 13]]), phil(3.4, .9));
    const B = k.group(L, 0, 0, -1 * U); many(B, null, sd(0, [[215, H - 8], [316, H - 8]]), phil(3.2, 1)); many(B, null, sd(0, cross([270, 320], row)), [S(k.cyl(1.7 * U, .12 * U, pl('#050506')))]);
    k.part('ears', g, { press: 0, zoom: 5 });
  }

  /* ================= print on the front ================= */
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al);
  const cell = (p, x, y, n, inv) => { /* number box above a connector whose centre is at y */
    const t = TXT(p), a = px(x), top = py(y - 32.5), bot = py(y - 27.4); p.path(a - 10.9, bot, a + 10.8, top, .9);
    if (inv) { p.g.fillStyle = WH; p.g.fill(); } else { p.g.strokeStyle = WH; p.g.lineWidth = .4; p.g.stroke(); }
    p.line(WH, .4, [a + 10.8, top - 1], [a + 10.8, py(y - 13.6)]); t(n, x, y - 29.9, 3.2, inv ? '#17181a' : WH); };
  const pill = (x, y, w = 18) => [x, y, w];
  const front = (x0, x1) => sheet(F, px(x0), .4, px(x1), H - .4, 9, p => {
    const t = TXT(p); p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      t('YAMAHA', 35, 6.9, 6.2, WH, 'left');
      p.box('#22282d', px(39.2), py(H - 8), px(233), py(13.2), 1.4, .5); p.fill(PANEL, px(120), py(13.8), px(152), py(12.8)); p.line('#22282d', .5, [px(120), py(13.2)], [px(120), py(8.6)], [px(152), py(8.6)], [px(152), py(13.2)]); t('INPUT', 136, 10.8, 2.8);
      IY.forEach((y, r) => IX.forEach((x, i) => { cell(p, x, y, String(r * 8 + i + 1)); const a = px(x), v = y - 24.6; p.round(WH, a - 10.6, py(y - 22), a - 2.6, py(y - 26), .4); p.round(WH, a - 7, py(y - 19.4), a - 2.6, py(y - 23), .4); p.line('#2c343b', .35, [a - 10.6, py(y - 18.8)], [a + 9.4, py(y - 18.8)]); t('+48V', x - 6.6, v + .5, 2, '#17181a'); t('SIG', x, v + .5, 2); t('PEAK', x + 6.2, v + .5, 2); }));
    } else {
      const g = p.g; g.fillStyle = BLK; const X = x => x - x0, Y = y => y - .4;
      g.beginPath(); if (BIG) { g.moveTo(X(245.5), Y(60)); g.lineTo(X(342), Y(60)); g.quadraticCurveTo(X(344.4), Y(60), X(344.4), Y(62.4)); g.lineTo(X(344.4), Y(92)); g.quadraticCurveTo(X(344.4), Y(99.4), X(351), Y(99.4)); g.lineTo(X(440), Y(99.4)); g.quadraticCurveTo(X(441.5), Y(99.4), X(441.5), Y(101)); g.lineTo(X(441.5), Y(215)); g.lineTo(X(244), Y(215)); g.lineTo(X(244), Y(61.5)); g.quadraticCurveTo(X(244), Y(60), X(245.5), Y(60)); } else g.rect(X(244), Y(66.4), 197.5, 61.4); g.fill();
      p.round('#292b2e', px(244), py(53.6), px(415.6), py(12.2), 1.6);
      /* display panel */
      t('PHONES', 271.3, 17.5, 2.6); t('PHONES/METER', 325, 17.9, 2.6); t('FUNCTION', 325, 35.3, 2.6); t('MENU/HOME', 369, 17.9, 2.6);
      p.line(WH, .4, [px(367.2), py(35.6)], [px(371), py(35.6)]); p.line(WH, .4, [px(366.8), py(34.4)], [px(370.6), py(34.4)], [px(371.4), py(35)], [px(370.6), py(35.8)]); { g.fillStyle = WH; g.beginPath(); g.moveTo(X(366), Y(34.4)); g.lineTo(X(368), Y(33.5)); g.lineTo(X(368), Y(35.3)); g.fill(); }
      p.line(WH, .35, [px(267.3), py(31.5)], [px(272.5), py(31.5)]); p.line(WH, .35, [px(303.2), py(31.5)], [px(305.5), py(31.5)], [px(310), py(26.4)], [px(315), py(26.1)]); p.line(WH, .35, [px(379), py(31.5)], [px(384.5), py(31.5)]);
      p.fill(WH, px(386.6), py(24.3), px(389), py(23.2)); p.line(WH, .4, [px(387.8), py(20.8)], [px(387.8), py(22.7)]);
      for (let i = 0; i <= 10; i++) { const a = (225 - i * 27) * Math.PI / 180, l = i % 5 ? 11.6 : 12.4; p.line(WH, .3, [px(287.7) + 10 * Math.cos(a), py(31.3) + 10 * Math.sin(a)], [px(287.7) + l * Math.cos(a), py(31.3) + l * Math.sin(a)]); } t('0', 279.4, 40.4, 2.6); t('10', 296.2, 40.4, 2.6);
      /* power, lamps, 48V */
      p.line(WH, .45, [px(446.6), py(18.5)], [px(446.6), py(22.2)]); { g.strokeStyle = WH; g.lineWidth = .4; g.beginPath(); g.arc(X(446.6), Y(39.2), 1.6, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X(446.6), Y(36.9)); g.lineTo(X(446.6), Y(39)); g.stroke(); }
      t('Dante', 357, 59.2, 4.2); t('SYSTEM', 372.6, 57.2, 2.5); t('SYNC', 386.6, 57.2, 2.5); for (const x of [369, 383]) p.line(WH, .3, [px(x), py(60.8)], [px(x), py(59.2)], [px(x + 7), py(59.2)], [px(x + 7), py(60.8)]);
      t('+48V ACTIVE', 404.8, 57.2, 2.5); t('OFF', 398.2, 62.7, 2.5); t('ON', 412.6, 62.7, 2.5); t('A', 433.8, 56.6, 2.5); t('B', 433.8, 62.6, 2.5); p.line(WH, .3, [px(429), py(56.5)], [px(426.5), py(56.5)], [px(426.5), py(62.5)], [px(429), py(62.5)]);
      const nm = BIG ? 80.4 : 7.6; t('I/O RACK', 380, nm + 1.2, 2.5, WH, 'right'); t(BIG ? 'Rio3224-D3' : 'Rio1608-D3', 411, nm, 6.4);
      /* outputs */
      const oy0 = BIG ? 110.6 : 71.2, oy1 = BIG ? 211.8 : 124.4, tx = BIG ? [371, 403.6] : [326.4, 359]; p.box(WH, px(247.8), py(oy1), px(437.6), py(oy0), 1.2, .5); p.round(WH, px(tx[0]), py(oy0), px(tx[1]), py(oy0 - 4.3), .4); t('OUTPUT +4dBu', (tx[0] + tx[1]) / 2, oy0 - 2.1, 2.7, '#17181a');
      OY.forEach((y, r) => OX.forEach((x, i) => { cell(p, x, y, String(r * 8 + i + 1), 1); t('SIG', x, y - 24.4, 2.1); }));
      if (BIG) { for (let y = 70.4; y < 91; y += 1.25) p.line('#4a5866', .5, [px(249.5), py(y)], [px(342.6), py(y)]); p.box(WH, px(247.8), py(108.6), px(344), py(64.4), 1.2, .5); p.round(WH, px(282.4), py(64.4), px(314.8), py(60.1), .4); t('AES/EBU OUT', 298.6, 62.3, 2.7, '#17181a'); p.fill(BLK, px(249), py(108), px(343.4), py(100)); AX.forEach((x, i) => { p.dot(WH, px(x), py(AY), 12.6); cell(p, x, AY, `${i * 2 + 1}/${i * 2 + 2}`, 1); t('SIG', x - 5, AY - 24.4, 2.1); t('SIG', x + 5, AY - 24.4, 2.1); }); p.fill(BLK, px(249), py(110), px(343.4), py(108.9)); }
    }
  }, { z: .15 * U });
  front(26, 240); front(240, 454);

  /* ================= front parts ================= */
  const z = .75 * U, Z = { z }, hole = pl('#030304'), nut = pl('#1f2123', 1.35), brass = metal('#d8a94e', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const tab = y => [S(k.rbox(10 * U, 5.2 * U, 5.4 * U, 1.7 * U, metal('#c9cccd', .32), .5 * U), null, 0, 0, y * U), S(k.box(5 * U, 3.4 * U, 3 * U, metal('#b9bcbd', .35)), null, 0, 0, (y - 3.6) * U), S(k.box(5.6 * U, 1.4 * U, .1 * U, metal('#8f9394', .5)), null, 5.4 * U, 0, (y - .4) * U)];
  const flange = () => [[-10, 10], [10, -10]].flatMap(([x, y]) => [S(k.cyl(3.1 * U, 1.4 * U, metal('#232426', .4), { top: 2.7 * U }), null, 0, x * U, y * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U)]);
  const xf = () => [S(k.ring(11.3 * U, 9.6 * U, 2.8 * U, nut)), S(k.ring(9.7 * U, 7.5 * U, 1.9 * U, pl('#0f1011', 1.2))), S(k.cyl(7.5 * U, 2.5 * U, pl('#212224', 1.15))), pin(1.35, [[-3.8, 0], [3.8, 0], [0, -4.5]], .1, hole, 2.5), S(k.box(3 * U, 1 * U, .1 * U, hole), null, 2.5 * U, 0, 5.6 * U), ...tab(14.7), ...flange()];
  const xm = () => [S(k.ring(11.4 * U, 8.4 * U, 2.6 * U, nut)), S(k.cyl(8.4 * U, .8 * U, pl('#0b0b0c'))), pin(1.1, [[-4, 0], [4, 0], [0, -4]], 1.9, brass, .3), S(k.box(2.2 * U, 1.6 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 5.4 * U, 5.4 * U), S(k.box(3.4 * U, 1 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 0, -7.6 * U), ...flange()];
  const inAll = cross(IX, IY), outAll = cross(OX, OY);
  const slotG = w => [S(k.rbox(w * U, 2 * U, .08 * U, .98 * U, hole, .001))];
  fix(F, 'frontvent', [...IX.map(x => [x, IY[0] - 35.8]), ...rel(inAll, 0, -14.7), ...rel(outAll, 0, -14.8), ...(BIG ? AX.map(x => [x, AY - 14.8]) : [])], slotG(18), Z);
  fix(F, 'frontvent', cross([265.7, 280.8, 390, 404.9], [43.8, 47.8]), slotG(12), Z);
  fix(F, 'input', inAll, xf(), Z); fix(F, 'output', outAll, xm(), Z); if (BIG) fix(F, 'aesout', AX.map(x => [x, AY]), xm(), Z);
  const led = c => [S(k.ring(1.65 * U, 1.3 * U, .25 * U, pl('#101113'))), S(k.cyl(1.35 * U, 1 * U, basic(c), { top: 1 * U }))], RED = '#ff4a44', GRN = '#1fd27a', ORG = '#f6b13c', OFFL = '#3a3436';
  fix(F, 'led48', rel(inAll, -5, -21.3), led(RED), Z); fix(F, 'peak', rel(inAll, 5, -21.3), led(OFFL), Z);
  fix(F, 'sig', [...rel(inAll, 0, -21.3), ...rel(outAll, 0, -21.3), ...(BIG ? AX.flatMap(x => [[x - 5, AY - 21.3], [x + 5, AY - 21.3]]) : [])], led(GRN), Z);
  fix(F, 'sysled', [[369, 62.5]], led(GRN), Z); fix(F, 'sysled', [[376, 62.5]], led(RED), Z); fix(F, 'syncled', [[383, 62.5]], led(GRN), Z); fix(F, 'syncled', [[390, 62.5]], led(ORG), Z); fix(F, 'pwrled', [[430.5, 56.5], [430.5, 62.5]], led(GRN), Z);
  fix(F, null, BIG ? [[233, 12.7], [40.8, 60.7], [230, 41.5], [40.8, 107.7], [230, 88.7], [230, 135.6], [40.8, 154.8], [40.8, 202], [230, 182.6], [244.9, 61.3], [444.3, 12.7], [444.3, 61.4], [436.8, 88.6], [247.3, 107.6], [437, 135.6], [247.3, 154.8], [247.3, 202], [437, 182.6]] : [[233, 12.5], [40.3, 67], [230, 47.5], [40.3, 114], [230, 94.7], [244.3, 61.4], [444, 12.5], [444, 61.4], [246.8, 114], [436.5, 94.8]], torx(), Z);
  /* headphones, knob, encoder */
  fix(F, 'phones', [[258.8, 31.5]], [S(k.ring(5.7 * U, 3.5 * U, 2.4 * U, pl('#0c0d0e', 1.4))), S(k.ring(4.4 * U, 3.3 * U, 3 * U, pl('#17181a', 1.2))), S(k.cyl(3.4 * U, .2 * U, hole)), S(k.box(6.4 * U, 11 * U, 1 * U, pl('#101113', 1.2)), null, 0, 0, 7.4 * U), S(k.cyl(3.2 * U, 1 * U, pl('#101113', 1.2)), null, 0, 0, 11.4 * U)], Z); fix(F, null, [[258.8, 20.1]], torx(), { z: 1.3 * U });
  { const g = new T.Group(); g.add(k.cyl(9.3 * U, 2 * U, pl('#141517', 1.2))); g.add(k.plate(scal(9, 11, .9).map(p => p), 10 * U, pl('#1b1c1e', 1.3), .3 * U)); g.add(k.cyl(5.6 * U, 14 * U, pl('#2b2d2f', 1.2), { top: 5 * U })); const m = k.box(.9 * U, 9 * U, .3 * U, basic('#f1f3f4')); m.userData.ink = 1; k.put(g, m, 0, 4.6 * U, 14 * U); k.put(F, g, px(287.7) * U, py(31.3) * U, z); k.part('phoneslevel', g, { press: 0, zoom: 3 }); }
  { const g = new T.Group(); g.add(k.cyl(9 * U, 15 * U, pl('#17181a', 1.2))); const n = 44, tth = k.box(.7 * U, .9 * U, 13.4 * U, '#000').geometry.toNonIndexed(), L = Array.from({ length: n }, (_, i) => { const q = tth.clone(); q.translate(9.1 * U, 0, 7.4 * U); q.rotateZ(i / n * Math.PI * 2); return q; }); g.add(new T.Mesh(join(L), pl('#222426', 1.2))); g.add(k.cyl(8.2 * U, 15.7 * U, pl('#1c1d1f', 1.25))); k.put(F, g, px(397.3) * U, py(31.5) * U, z); k.part('encoder', g, { press: 1, zoom: 3 }); }
  /* keys */
  const key = (id, x, y) => { const g = new T.Group(); g.add(k.frame(13.6 * U, 10.2 * U, 1 * U, 1 * U, 1 * U, metal('#c3c8ca', .4))); g.add(k.rbox(11.6 * U, 8.2 * U, .3 * U, .4 * U, hole, .001)); const c = new T.Group(); c.add(k.rbox(10.4 * U, 7 * U, 3.6 * U, .8 * U, pl('#3a3d40', 1.2), .4 * U)); const w = new T.Mesh(new T.RingGeometry(1.1 * U, 1.9 * U, 4, 1, Math.PI / 4), basic('#eef1f2')); w.userData.ink = 1; w.position.z = 3.65 * U; c.add(w); g.add(c); k.put(F, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 1, zoom: 3 }); };
  key('pmkey', 325, 26); key('fnkey', 325, 43.4); key('homekey', 369, 26); key('backkey', 369, 43.4);
  /* display and color bar follow the working copy */
  { const g = new T.Group(); g.add(k.rbox(21.8 * U, 15.8 * U, .5 * U, .8 * U, pl('#050608'), .1 * U)); const s = k.screen(20.4 * U, 14.2 * U, 720, (c, w, h, st) => { const s = st && st.o ? st : RIO.fresh(model); if (st && st.m && st.m != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); RIO.lcd(c, w, h, RIO.plain(s) ? { ...s, scr: 'blank', pop: null } : s, { bg: '#76b2ff', fg: '#0c1c3c' }); }); k.put(g, s, 0, 0, 1.3 * U); k.put(F, g, px(347.2) * U, py(31.6) * U, z); k.part('display', g, { press: 0, zoom: 2.6 }); }
  { const g = new T.Group(); g.add(k.rbox(17 * U, 2.6 * U, .4 * U, .7 * U, pl('#0b0c0d'), .1 * U)); const s = k.screen(15.6 * U, 1.7 * U, 64, (c, w, h, st) => { c.fillStyle = RIO.barColor(st && st.o ? st : RIO.fresh(model)) || '#15171a'; c.fillRect(0, 0, w, h); }); k.put(g, s, 0, 0, 1.2 * U); k.put(F, g, px(347.2) * U, py(44.4) * U, z); k.part('colorbar', g, { press: 0, zoom: 2.6 }); }
  /* +48V ACTIVE switch and power switch */
  { const g = new T.Group(); g.add(k.frame(8.4 * U, 6.2 * U, .8 * U, .5 * U, .6 * U, pl('#0b0c0d', 1.3))); g.add(k.box(7.6 * U, 5.4 * U, .2 * U, pl('#d2232a', 1.5))); const n = k.box(4.4 * U, 5 * U, 2.2 * U, pl('#141516', 1.3)); k.put(g, n, 1.5 * U, 0, .2 * U); for (let i = -2; i < 3; i++) k.put(g, k.box(.35 * U, 4.6 * U, .3 * U, pl('#3b3e41')), (1.5 + i * .8) * U, 0, 2.4 * U); k.put(F, g, px(405.4) * U, py(62.5) * U, z); k.part('sw48', g, { press: 0, zoom: 2.6 }); }
  { const g = new T.Group(); g.add(k.frame(20.6 * U, 34 * U, 4 * U, 2.2 * U, 1.2 * U, pl('#0e0f10', 1.4))); g.add(k.box(18 * U, 31 * U, .4 * U, hole)); const c = k.rbox(14.6 * U, 28 * U, 6 * U, 1.2 * U, pl('#1d1f21', 1.4), .6 * U); c.rotation.x = -.17; c.position.set(0, .6 * U, .4 * U); g.add(c); const e = k.box(11.4 * U, 3.6 * U, 1 * U, pl('#2c2f31', 1.3)); e.rotation.x = -.17; e.position.set(0, -9.6 * U, 5.2 * U); g.add(e); for (const s of [-1, 1]) { const w = k.plate(s < 0 ? [[-9.4, -16], [-7.6, -16], [-7.6, 1], [-6.6, 14], [-9.4, 14]].map(q => q.map(v => v * U)) : [[9.4, -16], [9.4, 14], [6.6, 14], [7.6, 1], [7.6, -16]].map(q => q.map(v => v * U)), 9 * U, pl('#121314', 1.4), .5 * U); g.add(w); } k.put(F, g, px(430.7) * U, py(29) * U, z); k.part('power', g, { press: 0, zoom: 3 }); }

  /* ================= rear ================= */
  /* the photo of the rear is taken from close by, so its positions are brought back to the size of the drawing */
  const ph = (a, b) => [240 + (a / 4 - 240) / 1.028, H / 2 + (b / 4 - (BIG ? 112.5 : 67.3)) / 1.028];
  const AC = BIG ? 165.2 : 77.2, LB = L => L.map(q => ph(...q));
  const fans = (BIG ? [[1623, 287], [1623, 650]] : [[1623, 287]]).map(q => ph(...q));
  sheet(R, px(26), .4, px(454), H - .4, 4.6, p => { const t = TXT(p); p.fill(BODY, -300, -5, 300, H + 5);
    p.box(WH, px(39.6), py(53.5), px(128), py(13), 1.6, .5); p.box(WH, px(129.4), py(53.5), px(149), py(13), 1.6, .5); p.fill(BODY, px(133), py(14), px(145), py(12));
    t('PRIMARY', 55, 17.4, 3.4); t('SECONDARY', 82, 17.4, 3.4); t('Dante', 113.6, 19.4, 6); t('PRIMARY', 103.2, 34.3, 2.2); t('SECONDARY', 119, 34.3, 2.2); for (const x of [104, 114]) { p.line(WH, .3, [px(x), py(38.8)], [px(x), py(36.6)], [px(x + 5), py(36.6)], [px(x + 5), py(41.4)]); t('LINK/', x + .4, 40.5, 2.1); t('ACT', x + .2, 43.2, 2.1); t('1G', x + 5, 43.2, 2.1); }
    for (const [x, y] of [[139, 13], [135.4, 17], [142.6, 17]]) p.fill(WH, px(x) - 1.7, py(y) - 1, px(x) + 1.7, py(y) + 1); p.line(WH, .3, [px(133.8), py(14.9)], [px(144.4), py(14.9)]);
    t('YAMAHA', 179, 16.2, 5.8, WH, 'left'); t('AUDIO INTERFACE', 212, 14.4, 2.9, WH, 'left'); t('MODEL ' + (BIG ? 'Rio3224-D3' : 'Rio1608-D3'), 212, 18.4, 2.9, WH, 'left');
    const [tx, ty] = BIG ? ph(677, 118) : ph(689, 105); t(`100-240V ~ 50/60Hz ${BIG ? 100 : 60}W`, tx, ty, 2.8, WH, 'left'); t('YAMAHA CORPORATION', tx, ty + 4.2, 3.4, WH, 'left'); t('MADE IN CHINA', tx, ty + 8.4, 2.8, WH, 'left');
    t('A', 83.6, AC - 15, 4.4); t('B', 135.6, AC - 15, 4.4); const [ix, iy] = BIG ? ph(421, 594) : ph(424, 396); t(`INPUT: ${BIG ? 100 : 60}W`, ix, iy, 2.4);
  }, { z: .15 * U });
  const eth = () => [S(k.ring(11.3 * U, 9 * U, 2.6 * U, metal('#8f9496', .35))), S(k.cyl(9.1 * U, .4 * U, pl('#0a0a0b'))), S(k.box(12 * U, 7 * U, .5 * U, hole), null, 0, 0, 0), S(k.box(5 * U, 3 * U, .5 * U, hole), null, 0, 0, -5 * U), S(k.ring(8.8 * U, 7.6 * U, 2 * U, pl('#17181a', 1.2))), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, 2.8]), 1.2, brass, .5), ...[-1, 1].map(s => S(k.box(2 * U, 3.4 * U, 1.4 * U, metal('#c9cccd', .35)), null, .4 * U, s * 7 * U, 0)), ...tab(13.7), ...flange()];
  fix(R, 'primary', [[55, 36.8]], eth(), Z); fix(R, 'secondary', [[82, 36.8]], eth(), Z);
  fix(R, 'linkled', [[104, 46.6], [114, 46.6]], led(GRN), Z); fix(R, 'gled', [[109, 46.6], [119, 46.6]], led(ORG), Z);
  fix(R, 'netport', [[139, 41.6]], [S(k.frame(17 * U, 15.4 * U, 1.4 * U, 1.6 * U, .5 * U, metal('#c9cccd', .35))), S(k.box(14 * U, 12.6 * U, .2 * U, hole)), S(k.box(17 * U, 1.8 * U, 2 * U, metal('#c9cccd', .35)), null, 0, 0, 7.4 * U), S(k.box(5 * U, 2 * U, .4 * U, metal('#5b5f61', .5)), null, .2 * U, 0, 5 * U), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, -4]), .6, brass, .2)], Z);
  const iec = () => { const o = [[-14.8, 9.2], [-12, 11], [12, 11], [14.8, 9.2], [22.6, 4.8], [24.8, 0], [22.6, -4.8], [14.8, -9.2], [12, -11], [-12, -11], [-14.8, -9.2], [-22.6, -4.8], [-24.8, 0], [-22.6, 4.8]].map(q => q.map(v => v * U)), w = [[-13, 7.4], [-11, 9], [11, 9], [13, 7.4], [13, -2], [6, -9.2], [-6, -9.2], [-13, -2]].map(q => q.map(v => v * U)); return [S(k.plate(o, 2.4 * U, pl('#121314', 1.35), .5 * U)), S(k.plate(w, 4 * U, pl('#1a1b1d', 1.3), .4 * U)), S(k.plate(w.map(q => q.map(v => v * .86)), 4.1 * U, hole, .001)), ...[[-7, 2], [7, 2], [0, -2]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, metal('#d5d8d9', .3)), null, 4.1 * U, x * U, y * U)), ...[-1, 1].flatMap(s => [S(k.cyl(3 * U, 1 * U, metal('#2a2b2d', .45)), null, 2.4 * U, s * 20 * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 3.4 * U, s * 20 * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 3.4 * U, s * 20 * U)])]; };
  fix(R, 'acin', [[83.6, AC], [135.6, AC]], iec(), Z);
  fix(R, 'gscrew', [[47.6, AC]], [S(k.ring(4.4 * U, 4 * U, .1 * U, basic(WH))), ...phil(3.8, 1.8, '#3a3b3d')], Z);
  const fan = R0 => { const seg = [...[1, .83, .66, .49, .33, .17].map(f => S(new T.Mesh(new T.TorusGeometry(R0 * f * U, .55 * U, 8, 56), metal('#d3d6d8', .3)), null, 2 * U))], bars = [45, 135].map(a => { const q = k.box(R0 * 2.44 * U, 1 * U, 1 * U, '#000').geometry.clone(); q.rotateZ(a * Math.PI / 180); return q; });
    const bl = Array.from({ length: 7 }, (_, i) => { const s = k.plate([[9, -5], [R0 * .92, -14], [R0 * .96, 4], [12, 7]].map(q => q.map(v => v * U)), .3 * U, '#000', .001).geometry; s.rotateZ(i * Math.PI * 2 / 7); return s.index ? s.toNonIndexed() : s; });
    return [S(k.cyl(R0 * U, .1 * U, hole, { seg: 64 })), { geo: join(bl), mat: pl('#1c1d1f', 1.2), z: .1 * U }, S(k.cyl(13 * U, .7 * U, pl('#17181a', 1.2))), ...seg, { geo: join(bars), mat: metal('#d3d6d8', .3), z: 1.2 * U }, ...[45, 135, 225, 315].flatMap(a => phil(4, 2.6, '#1f2022').map(l => ({ ...l, geo: (() => { const g = l.geo.clone(); g.translate(R0 * 1.24 * Math.cos(a * Math.PI / 180) * U, R0 * 1.24 * Math.sin(a * Math.PI / 180) * U, 0); return g; })() })))]; };
  fix(R, 'vent', fans, fan(41), Z);
  const rs = BIG ? [[47.6, 7], [175.4, 7], [31, 24], [31, 112], [31, 200], [175.4, 129], [47.6, 212.6], [175.4, 212.6], [157, 45], [54, 62], [109, 62], [165, 62], ...LB([[1225, 26], [1752, 26], [1820, 96], [1820, 458], [1820, 820], [1225, 526], [1225, 872], [1752, 872]])] : LB([[170, 26], [697, 26], [1225, 26], [1752, 26], [101, 95], [1820, 95], [101, 456], [1820, 456], [170, 508], [697, 508], [1225, 508], [1752, 508], [622, 180], [197, 250], [425, 250], [653, 250], [697, 310], [1225, 310]]);
  fix(R, null, rs, phil(3, .9), Z);
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
