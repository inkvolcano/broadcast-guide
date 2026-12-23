/* Yamaha Rio3224-D2 and Rio1608-D2 I/O racks: 3D models and the Guide() call. Texts are in content.js, the display in screens.js.
   Shape from the dimension drawings in the Owner's Manual (page 33), positions and colors from Yamaha's product photos of front and rear.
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
  const PANEL = '#575f70', BLK = '#262626', DARK = '#2c313e', WH = '#e9edee', BODY = '#303234';
  const IX = Array.from({ length: 8 }, (_, i) => 54 + 23.45 * i), OX = Array.from({ length: 8 }, (_, i) => 252 + 25.1 * i);
  const IY = BIG ? [53.5, 100, 146.6, 193] : [58.1, 104.6], OY = BIG ? [146.6, 193] : [104.6], AX = OX.slice(0, 4), AY = 100, DY = BIG ? 0 : -1;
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
    const t = TXT(p), a = px(x), top = py(y - 31.7), bot = py(y - 26.6); p.path(a - 10.9, bot, a + 10.8, top, .9);
    if (inv) { p.g.fillStyle = WH; p.g.fill(); } else { p.g.strokeStyle = WH; p.g.lineWidth = .4; p.g.stroke(); }
    p.line(WH, .4, [a + 10.8, top - 1], [a + 10.8, py(y - 12.4)]); t(n, x, y - 29.1, 3.2, inv ? '#17181a' : WH); };
  const pill = (x, y, w = 18) => [x, y, w];
  const front = (x0, x1) => sheet(F, px(x0), .4, px(x1), H - .4, 9, p => {
    const t = TXT(p); p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    const D = BIG ? 0 : -1;
    if (x0 < 200) {
      t('YAMAHA', 43.7, 9.7 + D, 6.4, WH, 'left');
      p.box('#2f3646', px(39.1), py(BIG ? 213 : 124), px(232.8), py(15.6 + D), 1.4, .5); p.fill(PANEL, px(120.3), py(16.2 + D), px(152.2), py(15.2 + D)); p.line('#2f3646', .5, [px(120.3), py(15.6 + D)], [px(120.3), py(11.3 + D)], [px(152.2), py(11.3 + D)], [px(152.2), py(15.6 + D)]); t('INPUT', 136, 13.5 + D, 2.8);
      IY.forEach((y, r) => IX.forEach((x, i) => { cell(p, x, y, String(r * 8 + i + 1)); const a = px(x), v = y - 23.9; p.round('#343845', a - 2.8, py(y - 18.3), a + 10, py(y - 25.6), .8); p.round(WH, a - 10.6, py(y - 21.4), a - 2.6, py(y - 25.6), .4); p.round(WH, a - 7, py(y - 18.6), a - 2.6, py(y - 22.4), .4); p.line('#343b4c', .35, [a - 10.6, py(y - 18)], [a + 10, py(y - 18)]); t('+48V', x - 6.6, v + .5, 2, '#17181a'); t('SIG', x, v + .5, 2); t('PEAK', x + 6.4, v + .5, 2); }));
    } else {
      const g = p.g; g.fillStyle = DARK; const X = x => x - x0, Y = y => y - .4;
      g.beginPath(); if (BIG) { g.moveTo(X(237.7), Y(64.6)); g.lineTo(X(341.7), Y(64.6)); g.quadraticCurveTo(X(343.7), Y(64.6), X(343.7), Y(66.6)); g.lineTo(X(343.7), Y(103)); g.quadraticCurveTo(X(343.7), Y(110.5), X(351), Y(110.5)); g.lineTo(X(442.4), Y(110.5)); g.quadraticCurveTo(X(444.4), Y(110.5), X(444.4), Y(112.5)); g.lineTo(X(444.4), Y(213)); g.lineTo(X(235.7), Y(213)); g.lineTo(X(235.7), Y(66.6)); g.quadraticCurveTo(X(235.7), Y(64.6), X(237.7), Y(64.6)); } else g.rect(X(235.7), Y(68.6), 208.8, 55.4); g.fill();
      p.round('#262626', px(235.7), py(61.4 + D), px(417.4), py(15.6 + D), 1.6);
      /* display panel */
      const ar = (x, s) => { g.fillStyle = WH; g.beginPath(); g.moveTo(X(x + s * 2), Y(42.2 + D)); g.lineTo(X(x - s * 1.8), Y(41 + D)); g.lineTo(X(x - s * 1.8), Y(43.4 + D)); g.fill(); }; ar(327.5, -1); ar(347.7, 1);
      t('MENU', 337.6, 54.2 + D, 2.8); for (const [a, b] of [[327.8, 333], [347.5, 342.3]]) p.line(WH, .35, [px(a), py(52.6 + D)], [px(a), py(54.2 + D)], [px(b), py(54.2 + D)]);
      p.fill(WH, px(367.6), py(41.6 + D), px(370.2), py(40.2 + D)); p.line(WH, .4, [px(368.9), py(38.2 + D)], [px(368.9), py(40.2 + D)]); g.fillStyle = WH; g.beginPath(); g.moveTo(X(368), Y(39.2 + D)); g.lineTo(X(369.8), Y(39.2 + D)); g.lineTo(X(368.9), Y(40.2 + D)); g.fill();
      t('A', 402, 46.4 + D, 3.6); t('B', 402, 54.1 + D, 3.6); p.line(WH, .35, [px(410.4), py(46.3 + D)], [px(411.8), py(46.3 + D)], [px(411.8), py(54 + D)], [px(410.4), py(54 + D)]); p.line(WH, .35, [px(411.8), py(48 + D)], [px(414.8), py(48 + D)]); t('Dante', 248.4, 53.2 + D, 5.6, WH, 'left');
      /* power, 48V */
      p.line(WH, .45, [px(446.4), py(21.4 + D)], [px(446.4), py(25.2 + D)]); { g.strokeStyle = WH; g.lineWidth = .4; g.beginPath(); g.arc(X(446.4), Y(42.2 + D), 1.7, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X(446.4), Y(39.7 + D)); g.lineTo(X(446.4), Y(42 + D)); g.stroke(); }
      t('+48V MASTER', 430.2, 54.3 + D, 2.7); t('OFF', 422.9, 59 + D, 2.7); t('ON', 437.2, 59 + D, 2.7);
      const nm = BIG ? 83.3 : 9.4; t('I/O RACK', 374.6, nm + 1.2, 2.5, WH, 'right'); t(BIG ? 'Rio3224-D2' : 'Rio1608-D2', BIG ? 377 : 381, nm, 6.4, WH, 'left');
      if (!BIG) { p.fill(PANEL, px(355), py(12), px(380.5), py(8)); t('I/O RACK', 378.8, nm + 1.2, 2.5, WH, 'right'); }
      /* outputs */
      const oy0 = BIG ? 112.6 : 70.6, oy1 = BIG ? 209 : 120.5, tx = BIG ? [374.2, 406.6] : [324, 356.4]; p.box(WH, px(239.5), py(oy1), px(440.4), py(oy0), 1.2, .5); p.round(WH, px(tx[0]), py(oy0), px(tx[1]), py(oy0 - 3.7), .4); t('OUTPUT +4dBu', (tx[0] + tx[1]) / 2, oy0 - 1.7, 2.7, '#17181a');
      OY.forEach((y, r) => OX.forEach((x, i) => { cell(p, x, y, String(r * 8 + i + 1), 1); t('SIG', x, y - 23.7, 2.1); }));
      if (BIG) { for (let y = 71; y < 93; y += 1.25) p.line('#434b5f', .5, [px(240)  , py(y)], [px(339.6), py(y)]); p.box(WH, px(239.5), py(110.8), px(340), py(67), 1.2, .5); p.round(WH, px(273.8), py(67), px(306.2), py(63.1), .4); t('AES/EBU OUT', 290, 65.1, 2.7, '#17181a'); p.fill(WH, px(240), py(105.4), px(339.6), py(94.7)); AX.forEach((x, i) => { p.dot(WH, px(x), py(AY), 12.4); p.dot(DARK, px(x), py(AY), 11.6); cell(p, x, AY, `${i * 2 + 1}/${i * 2 + 2}`, 1); t('SIG', x - 5, AY - 23.7, 2.1); t('SIG', x + 5, AY - 23.7, 2.1); }); }
    }
  }, { z: .15 * U });
  front(26, 234); front(234, 454);

  /* ================= front parts ================= */
  const z = .75 * U, Z = { z }, hole = pl('#030304'), nut = pl('#1f2123', 1.35), brass = metal('#d8a94e', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const tab = y => [S(k.rbox(10 * U, 5.2 * U, 5.4 * U, 1.7 * U, metal('#c9cccd', .32), .5 * U), null, 0, 0, y * U), S(k.box(5 * U, 3.4 * U, 3 * U, metal('#b9bcbd', .35)), null, 0, 0, (y - 3.6) * U), S(k.box(5.6 * U, 1.4 * U, .1 * U, metal('#8f9394', .5)), null, 5.4 * U, 0, (y - .4) * U)];
  const flange = () => [[-10, 10], [10, -10]].flatMap(([x, y]) => [S(k.cyl(3.1 * U, 1.4 * U, metal('#232426', .4), { top: 2.7 * U }), null, 0, x * U, y * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U)]);
  const xf = () => [S(k.ring(11.3 * U, 9.6 * U, 2.8 * U, nut)), S(k.ring(9.7 * U, 7.5 * U, 1.9 * U, pl('#0f1011', 1.2))), S(k.cyl(7.5 * U, 2.5 * U, pl('#212224', 1.15))), pin(1.35, [[-3.8, 0], [3.8, 0], [0, -4.5]], .1, hole, 2.5), S(k.box(3 * U, 1 * U, .1 * U, hole), null, 2.5 * U, 0, 5.6 * U), ...tab(14.7), ...flange()];
  const xm = () => [S(k.ring(11.4 * U, 8.4 * U, 2.6 * U, nut)), S(k.cyl(8.4 * U, .8 * U, pl('#0b0b0c'))), pin(1.1, [[-4, 0], [4, 0], [0, -4]], 1.9, brass, .3), S(k.box(2.2 * U, 1.6 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 5.4 * U, 5.4 * U), S(k.box(3.4 * U, 1 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 0, -7.6 * U), ...flange()];
  const inAll = cross(IX, IY), outAll = cross(OX, OY);
  const slotG = w => [S(k.rbox(w * U, 2 * U, .08 * U, .98 * U, hole, .001))];
  fix(F, 'frontvent', [...IX.map(x => [x, BIG ? 18.5 : 20.9]), ...rel(inAll, 0, -14.4), ...rel(outAll, 0, -14.4), ...(BIG ? AX.map(x => [x, AY - 14.2]) : [])], slotG(18), Z);

  fix(F, 'input', inAll, xf(), Z); fix(F, 'output', outAll, xm(), Z); if (BIG) fix(F, 'aesout', AX.map(x => [x, AY]), xm(), Z);
  const led = c => [S(k.ring(1.65 * U, 1.3 * U, .25 * U, pl('#101113'))), S(k.cyl(1.35 * U, 1 * U, basic(c), { top: 1 * U }))], RED = '#ff4a44', GRN = '#1fd27a', ORG = '#f6b13c', OFFL = '#3a3436';
  fix(F, 'led48', rel(inAll, -4.8, -20.6), led(RED), Z); fix(F, 'peak', rel(inAll, 4.8, -20.6), led(OFFL), Z);
  fix(F, 'sig', rel(inAll, 0, -20.6), led(GRN), Z); fix(F, 'sig', [...rel(outAll, 0, -20.9), ...(BIG ? AX.flatMap(x => [[x - 5, AY - 20.7], [x + 5, AY - 20.7]]) : [])], led('#26282d'), Z);
  fix(F, 'pwrled', [[407, 46.3 + DY], [407, 54 + DY]], [S(k.rbox(4.6 * U, 1.1 * U, .5 * U, .2 * U, pl('#5d5d5d', 1.2), .05 * U))], Z);
  fix(F, null, BIG ? [[229.7, 11.3], [40.8, 62.9], [230.2, 43.7], [40.8, 109.4], [230.2, 90.2], [40.8, 156.0], [230.2, 136.6], [40.8, 202.3], [230.2, 183.1], [242.2, 68.9], [238.1, 107.8], [446.4, 11.3], [446.4, 59.0], [446.4, 115.2], [439.9, 136.6], [238.1, 154.1], [439.9, 183.1], [238.1, 200.6]] : [[229.7, 10.6], [40.8, 67.2], [230.2, 48.0], [40.8, 114.0], [230.2, 94.6], [242.2, 67.9], [446.4, 10.6], [446.4, 58.3], [238.1, 112.1], [439.9, 94.6]], torx(), Z);
  /* encoder */
  { const g = new T.Group(); g.add(k.cyl(9 * U, 15 * U, pl('#17181a', 1.2))); const n = 44, tth = k.box(.7 * U, .9 * U, 13.4 * U, '#000').geometry.toNonIndexed(), L = Array.from({ length: n }, (_, i) => { const q = tth.clone(); q.translate(9.1 * U, 0, 7.4 * U); q.rotateZ(i / n * Math.PI * 2); return q; }); g.add(new T.Mesh(join(L), pl('#222426', 1.2))); g.add(k.cyl(8.2 * U, 15.7 * U, pl('#1c1d1f', 1.25))); k.put(F, g, px(379.2) * U, py(48.3 + DY) * U, z); k.part('encoder', g, { press: 1, zoom: 3 }); }
  /* the two keys */
  const key = (id, x, y) => { const g = new T.Group(); g.add(k.rbox(7.8 * U, 7.8 * U, .3 * U, .5 * U, hole, .001)); g.add(k.rbox(6.8 * U, 6.8 * U, 2.4 * U, .7 * U, pl('#222428', 1.1), .4 * U)); k.put(F, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 1, zoom: 3 }); };
  key('deckey', 327.8, 48 + DY); key('inckey', 347.5, 48 + DY);
  /* the display follows the working copy */
  { const g = new T.Group(); g.add(k.rbox(168 * U, 16.6 * U, .3 * U, .5 * U, pl('#050608'), .1 * U)); const s = k.screen(591 * .2801 * U, 49 * .2801 * U, 1773, (c, w, h, st) => { const s = st && st.o ? st : RIO.fresh(model); if (st && st.m && st.m != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); RIO.lcd(c, w, h, s); }); k.put(g, s, 0, 0, .8 * U); k.put(F, g, px(326.6) * U, py(28 + DY) * U, z); k.part('display', g, { press: 0, zoom: 2 }); }
  /* +48V MASTER switch and power switch */
  { const g = new T.Group(); g.add(k.frame(8 * U, 5.8 * U, .4 * U, .3 * U, .5 * U, pl('#0b0c0d', 1.3))); g.add(k.box(7.4 * U, 5.2 * U, .1 * U, pl('#d2232a', 1.5))); const n = k.box(4.9 * U, 5 * U, 1.8 * U, pl('#141516', 1.3)); k.put(g, n, 1.2 * U, 0, .1 * U); for (const i of [-1, 0, 1]) k.put(g, k.box(.4 * U, 4.6 * U, .3 * U, pl('#3b3e41')), (1.4 + i * 1.2) * U, 0, 1.9 * U); k.put(F, g, px(430.2) * U, py(58.8 + DY) * U, z); k.part('sw48', g, { press: 0, zoom: 2.6 }); }
  { const g = new T.Group(); g.add(k.frame(20.6 * U, 34 * U, 4 * U, 2.2 * U, 1.2 * U, pl('#0e0f10', 1.4))); g.add(k.box(18 * U, 31 * U, .4 * U, hole)); const c = k.rbox(14.6 * U, 28 * U, 6 * U, 1.2 * U, pl('#1d1f21', 1.4), .6 * U); c.rotation.x = -.17; c.position.set(0, .6 * U, .4 * U); g.add(c); const e = k.box(11.4 * U, 3.6 * U, 1 * U, pl('#2c2f31', 1.3)); e.rotation.x = -.17; e.position.set(0, -9.6 * U, 5.2 * U); g.add(e); for (const s of [-1, 1]) { const w = k.plate(s < 0 ? [[-9.4, -16], [-7.6, -16], [-7.6, 1], [-6.6, 14], [-9.4, 14]].map(q => q.map(v => v * U)) : [[9.4, -16], [9.4, 14], [6.6, 14], [7.6, 1], [7.6, -16]].map(q => q.map(v => v * U)), 9 * U, pl('#121314', 1.4), .5 * U); g.add(w); } k.put(F, g, px(430.3) * U, py(32.2 + DY) * U, z); k.part('power', g, { press: 0, zoom: 3 }); }

  /* ================= rear ================= */
  /* positions on the rear: Yamaha's photo, brought to the size of the drawing */
  const ph = (a, b) => [240 + (a - 1000) / 4.08, H / 2 + (b - (BIG ? 491 : 296.5)) / 4.08];
  const AC = BIG ? 164.7 : 77.2, LB = L => L.map(q => ph(...q));
  const fans = (BIG ? [[1656, 330], [1656, 688]] : [[1656, 314]]).map(q => ph(...q));
  sheet(R, px(26), .4, px(454), H - .4, 4.6, p => { const t = TXT(p); p.fill(BODY, -300, -5, 300, H + 5);
    p.box(WH, px(40), py(53.4), px(132), py(13.2), 1.6, .5);
    t('PRIMARY', 55.4, 17.2, 3.4); t('SECONDARY', 82.4, 17.2, 3.4); t('Dante', 114.6, 20.2, 6); t('PRIMARY', 105.2, 34, 2.2); t('SECONDARY', 121, 34, 2.2); for (const x of [104.2, 114.3]) { p.line(WH, .3, [px(x), py(38.6)], [px(x), py(36.4)], [px(x + 5), py(36.4)], [px(x + 5), py(41.2)]); t('LINK/', x + .4, 40.3, 2.1); t('ACT', x + .2, 43, 2.1); t('1G', x + 5, 43, 2.1); }
    const L = (s, a, b, h) => { const [x, y] = ph(a, b); t(s, x, y, h, WH, 'left'); };
    if (BIG) { L('YAMAHA', 754, 134, 5.6); L('AUDIO INTERFACE', 877, 125, 2.9); L('MODEL Rio3224-D2', 877, 142, 2.9); L('100-240V ~ 50/60Hz 120W', 718, 187, 2.8); L('YAMAHA CORPORATION', 718, 204, 3.4); L('MADE IN CHINA', 718, 221, 2.8); }
    else { L('YAMAHA', 708, 104, 5.6); L('AUDIO INTERFACE', 830, 96, 2.9); L('MODEL Rio1608-D2', 830, 112, 2.9); L('100-240V ~ 50/60Hz 72W', 730, 143, 2.8); L('YAMAHA CORPORATION', 730, 160, 3.4); L('MADE IN CHINA', 730, 177, 2.8); }
    t('A', 84.1, AC - 14.6, 4.4); t('B', 136, AC - 14.6, 4.4); const [ix, iy] = BIG ? ph(468, 643) : ph(466, 439); t(`INPUT: ${BIG ? 120 : 72}W`, ix, iy, 2.4);
  }, { z: .15 * U });
  const dipT = tex(232, 68, (g, W, H) => { g.fillStyle = WH; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 40px ${FONT}`; ['1', '2', '3', '4'].forEach((s, i) => g.fillText(s, W / 2 + (-3.4 + 2.5 * i) * 20, H * .5)); g.font = `600 28px ${FONT}`; g.fillText('ON', 20, H * .5); });
  const eth = () => [S(k.ring(11.3 * U, 9 * U, 2.6 * U, metal('#8f9496', .35))), S(k.cyl(9.1 * U, .4 * U, pl('#0a0a0b'))), S(k.box(12 * U, 7 * U, .5 * U, hole), null, 0, 0, 0), S(k.box(5 * U, 3 * U, .5 * U, hole), null, 0, 0, -5 * U), S(k.ring(8.8 * U, 7.6 * U, 2 * U, pl('#17181a', 1.2))), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, 2.8]), 1.2, brass, .5), ...[-1, 1].map(s => S(k.box(2 * U, 3.4 * U, 1.4 * U, metal('#c9cccd', .35)), null, .4 * U, s * 7 * U, 0)), ...tab(13.7), ...flange()];
  fix(R, 'primary', [[55.4, 36.3]], eth(), Z); fix(R, 'secondary', [[82.4, 36.3]], eth(), Z);
  fix(R, 'linkled', [[104.2, 46.3], [114.3, 46.3]], led(GRN), Z); fix(R, 'gled', [[109.4, 46.3], [119.4, 46.3]], led(ORG), Z);
  fix(R, 'dip', [[155.7, 44.1]], [S(k.rbox(13.4 * U, 8.8 * U, 1 * U, .3 * U, pl('#0a0a0b', 1.3), .1 * U)), S(k.box(11 * U, 4 * U, .1 * U, pl('#26282a')), null, 1 * U, .8 * U, 1.4 * U), { geo: join([-3.4, -.9, 1.6, 4.1].map(x => { const q = k.box(1.4 * U, 1.1 * U, .9 * U, '#000').geometry.clone(); q.translate(x * U, 2.4 * U, 1.1 * U); return q; })), mat: basic('#eef0f0') }, inked(11.6, 3.4, dipT, 1.15)], Z);
  const iec = () => { const o = [[-14.8, 9.2], [-12, 11], [12, 11], [14.8, 9.2], [22.6, 4.8], [24.8, 0], [22.6, -4.8], [14.8, -9.2], [12, -11], [-12, -11], [-14.8, -9.2], [-22.6, -4.8], [-24.8, 0], [-22.6, 4.8]].map(q => q.map(v => v * U)), w = [[-13, 7.4], [-11, 9], [11, 9], [13, 7.4], [13, -2], [6, -9.2], [-6, -9.2], [-13, -2]].map(q => q.map(v => v * U)); return [S(k.plate(o, 2.4 * U, pl('#121314', 1.35), .5 * U)), S(k.plate(w, 4 * U, pl('#1a1b1d', 1.3), .4 * U)), S(k.plate(w.map(q => q.map(v => v * .86)), 4.1 * U, hole, .001)), ...[[-7, 2], [7, 2], [0, -2]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, metal('#d5d8d9', .3)), null, 4.1 * U, x * U, y * U)), ...[-1, 1].flatMap(s => [S(k.cyl(3 * U, 1 * U, metal('#2a2b2d', .45)), null, 2.4 * U, s * 20 * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 3.4 * U, s * 20 * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 3.4 * U, s * 20 * U)])]; };
  fix(R, 'acin', [[84.1, AC], [136, AC]], iec(), Z);
  fix(R, 'gscrew', [[48.1, AC]], [S(k.ring(4.4 * U, 4 * U, .1 * U, basic(WH))), ...phil(3.8, 1.8, '#3a3b3d')], Z);
  const fan = R0 => { const seg = [...[1, .83, .66, .49, .33, .17].map(f => S(new T.Mesh(new T.TorusGeometry(R0 * f * U, .55 * U, 8, 56), metal('#d3d6d8', .3)), null, 2 * U))], bars = [45, 135].map(a => { const q = k.box(R0 * 2.44 * U, 1 * U, 1 * U, '#000').geometry.clone(); q.rotateZ(a * Math.PI / 180); return q; });
    const bl = Array.from({ length: 7 }, (_, i) => { const s = k.plate([[9, -5], [R0 * .92, -14], [R0 * .96, 4], [12, 7]].map(q => q.map(v => v * U)), .3 * U, '#000', .001).geometry; s.rotateZ(i * Math.PI * 2 / 7); return s.index ? s.toNonIndexed() : s; });
    return [S(k.cyl(R0 * U, .1 * U, hole, { seg: 64 })), { geo: join(bl), mat: pl('#1c1d1f', 1.2), z: .1 * U }, S(k.cyl(13 * U, .7 * U, pl('#17181a', 1.2))), ...seg, { geo: join(bars), mat: metal('#d3d6d8', .3), z: 1.2 * U }, ...[45, 135, 225, 315].flatMap(a => phil(4, 2.6, '#1f2022').map(l => ({ ...l, geo: (() => { const g = l.geo.clone(); g.translate(R0 * 1.24 * Math.cos(a * Math.PI / 180) * U, R0 * 1.24 * Math.sin(a * Math.PI / 180) * U, 0); return g; })() })))]; };
  fix(R, 'vent', fans, fan(41), Z);
  const rs = LB(BIG ? [[216, 69], [738, 69], [1261, 69], [1783, 69], [149, 138], [1850, 138], [149, 497], [1850, 497], [149, 856], [1850, 856], [577, 223], [243, 293], [469, 293], [695, 293], [206, 508], [397, 589], [738, 566], [1261, 566], [216, 909], [738, 909], [1261, 909], [1783, 909]] : [[216, 53], [738, 53], [1261, 53], [1783, 53], [149, 123], [1850, 123], [149, 482], [1850, 482], [577, 207], [243, 277], [469, 277], [695, 277], [738, 337], [1261, 337], [216, 534], [738, 534], [1261, 534], [1783, 534]]);
  fix(R, null, rs, phil(3, .9), Z);
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
