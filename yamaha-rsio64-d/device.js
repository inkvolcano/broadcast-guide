/* Yamaha RSio64-D Dante interface for Mini-YGDAI cards: 3D model and the Guide() call. Texts are in content.js, the working of the keys, lamps and switches in screens.js.
   Shape and positions measured from the vector drawings in the Owner's Manual (pages 9, 12 and 167), colors and small screws from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 88, D = 351;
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
  const PANEL = '#1f2022', WH = '#e4e8e9', GREY = '#54575a', BODY = '#3a3c3f';
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const fix = (g, id, L, layers, o = {}) => many(g, id, PT(L), layers, { press: 0, zoom: 3, ...o });

  /* ================= chassis ================= */
  const M = new T.Group(); scene.add(M); const bodyM = pl('#1f2021', 1), earM = pl('#191a1b', 1.2);
  const box = (w, h, d, m, x, y, z) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, z * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  box(428, H - .6, D - 8, bodyM, 0, H / 2, -4); box(428.6, H, 8, pl(PANEL), 0, H / 2, D / 2 - 4.1);
  const F = k.group(M, 0, 0, D / 2 * U), R = k.group(M, 0, 0, -D / 2 * U); R.rotation.y = Math.PI;
  const Up = k.group(M, 0, H * U, 0); Up.rotation.x = -Math.PI / 2;
  const phil = (r = 3, h = .9, c = '#2a2b2d') => [S(k.cyl(r * U, h * U, metal(c, .45), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .3 * U, .1 * U, pl('#020202')), null, h * U), S(k.box(r * .3 * U, r * 1.15 * U, .1 * U, pl('#020202')), null, h * U)];
  const topS = [74.3, 189, 290, 404.5].map(x => [x - 240, -(D / 2 - 18)]); many(Up, null, topS, [S(k.cyl(5.4 * U, .12 * U, pl('#101112')))]); many(Up, null, topS, phil(3.1, .4), { z: .1 * U });
  for (const s of [-1, 1]) {
    const e = new T.Shape(), b = 25.5, c = 2.4, P = [[c, 0], [b, 0], [b, H], [c, H], [.6, H - .6], [0, H - c], [0, c], [.6, .6]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]);
    (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const y of [6.4, 81.6]) { const h = new T.Path(), X = s * (240 - 8.7), Y = H - y; h.absarc((X + 2.2) * U, Y * U, 3.3 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.2) * U, Y * U, 3.3 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const g = new T.Group(), ear = k.ext(e, 2.5 * U, earM, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -2.5 * U);
    const L = k.group(g, s * 215 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const sd = q => q.map(([d, y]) => [s * d, H - y]);
    const Q = [[0, 0], [80.5, 0], [82, 1.5], [82, H - 1.5], [80.5, H], [0, H]].map(([d, y]) => [s * d * U, y * U]), side = k.plate(s > 0 ? Q : Q.reverse(), 2.5 * U, earM, .3 * U); side.castShadow = side.receiveShadow = true; L.add(side); side.position.z = -1 * U;
    many(L, null, sd([[35, 9.6], [35, 78], [76, 44]]), phil(4.1, 2.2), { z: 1.5 * U });
    many(L, null, sd([[176, 78], [329, 78]]), [S(k.cyl(6 * U, .15 * U, pl('#111213'))), ...phil(3.6, 1.2)], { z: -1 * U });
    /* the air leaves through slots on the right side only */
    if (s > 0) many(L, 'sidevent', sd([24.2, 39.2, 54, 68.8].flatMap(y => Array.from({ length: 16 }, (_, i) => [204 + i * 3.85, y]))), [S(k.rbox(2 * U, 13 * U, .1 * U, .98 * U, pl('#030304'), .001))], { press: 0, zoom: 4, z: -1 * U + .05 * U });
    k.part('ears', g, { press: 0, zoom: 5 });
  }

  /* ================= print on the front ================= */
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al), LN = p => (w, ...q) => p.line(WH, w, ...q.map(([x, y]) => [px(x), py(y)]));
  const tag = (p, t, s, x0, y0, x1, y1, h) => { p.box(WH, px(x0), py(y1), px(x1), py(y0), 1, .35); t(s, (x0 + x1) / 2, (y0 + y1) / 2, h); };
  const wide = (p, s, x, y, h) => { const g = p.g; g.save(); g.translate(px(x) - p.x0, p.y1 - py(y)); g.scale(1.62, 1); g.fillStyle = WH; g.font = `600 ${h}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, .2); g.restore(); };
  /* heading with the two positions of a small switch */
  const ln2 = (p, t, l, x, w, y, h, a, b) => { t(h, x, y, 1.9, WH, 'left'); l(.25, [x, y + 1.4], [x + w, y + 1.4]); l(.25, [x, y + 7.1], [x + w, y + 7.1]); [[a, y + 3, 0], [b, y + 5.5, 1]].forEach(([s, y, d]) => { t(s, x + 3.6, y, 1.8, WH, 'left'); l(.25, [x + .2, y - .8], [x + .2, y + .8]); l(.25, [x + 2.4, y - .8], [x + 2.4, y + .8]); p.fill(WH, px(x + .9), py(y + (d ? .8 : 0)), px(x + 1.7), py(y - (d ? 0 : .8))); }); };
  const SX = [122, 137, 152, 167], CY = [36, 44.5, 53];
  const front = (x0, x1) => sheet(F, px(x0), .3, px(x1), H - .3, 9, p => {
    const t = TXT(p), l = LN(p); p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      t('YAMAHA', 36, 12.3, 5.4, WH, 'left'); p.round(GREY, px(104), py(67.3), px(185), py(22.6), 2); tag(p, t, 'SLOT', 136, 24.7, 153, 28.7, 2.8); t('LOCK', 115.2, 44.5, 2.5, WH, 'right'); t('SRC', 115.2, 53, 2.5, WH, 'right');
      SX.forEach((x, i) => { t(String(i + 1), x, 39.4, 3); p.round('#17181a', px(x - 5.8), py(63), px(x + 5.8), py(49), 1); l(.3, [x, 45.8], [x, 51.6]); });
      tag(p, t, 'WORD CLOCK', 189, 24.7, 217.3, 28.7, 2.8); RSIO.CLK.forEach((s, i) => t(s, 199.2, CY[i], 2.5, WH, 'left')); l(.3, [196, 37.4], [196, 51.6]);
    }
    l(.3, [204.6, 55.4], [204.6, 62.2], [353, 62.2]); tag(p, t, 'ROUTING', 227, 24.7, 247.3, 28.7, 2.8); tag(p, t, 'PATTERN', 229.9, 39.7, 244.5, 42.4, 1.9); l(.3, [237.2, 42.4], [237.2, 45.3]);
    if (x0 > 200) {
      tag(p, t, 'SETUP', 279.8, 24.7, 296.4, 28.7, 2.8); l(.3, [256.3, 30.4], [320, 30.4]); tag(p, t, 'UNIT ID', 256.3, 39.7, 271, 42.4, 1.9); l(.3, [263.7, 42.4], [263.7, 45.3]);
      ln2(p, t, l, 277, 21.5, 35.5, 'SECONDARY PORT', 'DAISY CHAIN', 'REDUNDANT'); l(.25, [282.3, 43.6], [282.3, 47]); ln2(p, t, l, 304.3, 15.7, 35.5, 'SRC WCLK', 'SLOT', 'WCLK IN'); l(.25, [312.2, 43.6], [312.2, 46.4]);
      t('SYSTEM', 336.6, 35.7, 2.3); t('SYNC', 349.2, 35.7, 2.3); for (const x of [333.4, 346]) l(.3, [x, 42], [x, 38], [x + 6.3, 38], [x + 6.3, 42]); t('Dante', 344, 53.5, 4.8); t('POWER', 371.3, 35.7, 2.3); l(.3, [371.4, 38], [371.4, 40.3]); l(.3, [364.9, 42.4], [364.9, 40.3], [377.9, 40.3], [377.9, 42.4]); t('INT', 364.7, 52.1, 2.3); t('EXT', 377.6, 52.1, 2.3);
      t('I/O RACK', 394, 12.3, 1.9, WH, 'right'); wide(p, 'RSio64-D', 418.4, 11, 5.6);
    }
  }, { z: .15 * U });
  front(26, 239.8); front(239.8, 454);

  /* ================= front parts ================= */
  const z = .75 * U, Z = { z }, hole = pl('#030304'), brass = metal('#d8a94e', .3), chrome = metal('#c9cccd', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const live = f => k.screens.push(s => f(s && s.card ? s : RSIO.fresh()));
  const COL = { g: '#3fe07a', r: '#ff4a44', o: '#f6a13c', y: '#ffd84a' }, DARK = '#2b2f2c';
  /* lamps follow the working copy: lit = full color, flashing = half color */
  const show = v => { if (!v) return lin(DARK); const c = lin(COL[{ X: 'g', P: 'r', Q: 'r' }[v[0]] || v[0].toLowerCase()]); return /[A-Z]/.test(v[0]) ? c.multiplyScalar(.45) : c; };
  const lampAt = (face, id, key, X, Y, r = 1.3) => { const g = new T.Group(); g.add(k.ring((r + .3) * U, (r - .05) * U, .25 * U, pl('#0b0c0d'))); const a = k.cyl(r * U, .7 * U, new T.MeshBasicMaterial({ color: lin(DARK), toneMapped: false }), { top: (r - .3) * U }); g.add(a); k.put(face, g, X * U, Y * U, z); k.part(id, g, { press: 0, zoom: 2.4 }); live(s => a.material.color.copy(show(RSIO.lamps(s)[key]))); };
  const lamp = (id, key, x, y) => lampAt(F, id, key, px(x), py(y));
  SX.forEach((x, i) => { lamp('lock', 'L' + i, x, 44.5); lamp('src', 'S' + i, x, 53); }); CY.forEach((y, i) => lamp('wclk', 'C' + i, 196, y)); lamp('system', 'ya', 333.4, 44.5); lamp('system', 'yb', 339.7, 44.5); lamp('sync', 'za', 346, 44.5); lamp('sync', 'zb', 352.3, 44.5); lamp('intled', 'int', 364.9, 44.5); lamp('extled', 'ext', 377.9, 44.5);
  const keyL = () => [S(k.rbox(7.4 * U, 7.2 * U, .3 * U, .7 * U, pl('#060607'), .001)), S(k.rbox(6.8 * U, 6.6 * U, 2.6 * U, .9 * U, pl('#26272a', 1.4), .5 * U))]; many(F, 'src', PT(SX.map(x => [x, 62.3])), keyL(), { zoom: 2.4, z }); many(F, 'wclk', PT([[196, 62.3]]), keyL(), { zoom: 2.4, z });
  fix(F, 'frontvent', [42, 57, 71.8, 86.6, 393.4, 408.4, 423.2, 438].flatMap(x => Array.from({ length: 12 }, (_, i) => [x, 23.6 + i * 3.88])), [S(k.rbox(13.1 * U, 2 * U, .08 * U, .98 * U, hole, .001))], Z);
  /* rotary switches: fixed figures 0 to F, 0 at the bottom and then clockwise, with a pointer */
  const dial = (id, x, f) => { const g = new T.Group(); g.add(k.rbox(14.8 * U, 12.8 * U, .3 * U, .5 * U, pl('#b9bdc0'), .001)); g.add(k.box(11 * U, 10.4 * U, .4 * U, hole)); g.add(k.cyl(4.9 * U, .5 * U, pl('#141517', 1.3)));
    for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 - i * Math.PI / 8; k.put(g, k.text(i.toString(16).toUpperCase(), { h: 1.15 * U, color: '#c9cdcf' }), Math.cos(a) * 4.1 * U, Math.sin(a) * 4.1 * U, .56 * U); }
    const r = new T.Group(); r.add(k.cyl(2.7 * U, .9 * U, pl('#2a2c2e', 1.4))); r.add(k.put(r, k.box(.7 * U, 4.2 * U, .2 * U, hole), 0, 0, .9 * U)); r.add(k.put(r, k.plate([[-.75, -1.4], [0, -2.6], [.75, -1.4]].map(q => q.map(v => v * U)), .25 * U, basic('#eef1f2'), .001), 0, 0, .9 * U)); g.add(r); live(s => { r.rotation.z = -s[f] * Math.PI / 8; }); k.put(F, g, px(x) * U, py(51.8) * U, z); k.part(id, g, { press: 0, zoom: 2.2 }); };
  dial('pattern', 237.2, 'pat'); dial('unitid', 263.7, 'uid');
  const dip = (id, x, y, n, f, W) => { const g = new T.Group(); if (n == 4) { g.add(k.rbox(15.7 * U, 11.9 * U, .3 * U, .4 * U, pl('#b9bdc0'), .001)); const m = k.text('SLOT No.', { h: 1.7 * U, color: '#1b1c1e' }); k.put(g, m, 0, -4.8 * U, .36 * U); }
    const b = new T.Group(), oy = n == 4 ? .9 : 0; b.add(k.rbox(W * U, 8.6 * U, 1 * U, .3 * U, pl('#17181a', 1.2), .1 * U)); const q = k.text('ON', { h: 1.2 * U }); q.rotation.z = Math.PI / 2; k.put(b, q, (-W / 2 + 1) * U, -1.6 * U, 1.05 * U); k.put(b, k.text('↓', { h: 1.6 * U }), (-W / 2 + 1) * U, .5 * U, 1.05 * U);
    for (let i = 0; i < n; i++) { const X = (-W / 2 + 3.1 + i * 2.53) * U; k.put(b, k.box(1.5 * U, 3.4 * U, .1 * U, hole), X, .5 * U, 1 * U); const h = k.box(1.3 * U, 1.5 * U, 1 * U, basic('#eef1f2')); k.put(b, h, X, 0, 1 * U); live(s => { h.position.y = (s[f][i] ? -.3 : 1.3) * U; }); k.put(b, k.text(String(i + 1), { h: 1.5 * U }), X, -2.9 * U, 1.05 * U); }
    k.put(g, b, 0, oy * U, n == 4 ? .25 * U : 0); k.put(F, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 0, zoom: 2.2 }); };
  dip('dip', 283.1, 51.2, 8, 'd', 23); dip('srcwclk', 312.2, 52.3, 4, 'w', 13);

  /* ================= rear ================= */
  /* the rear drawing is measured on its own grid: RX and RY turn it into mm */
  const RX = x => 25 + (x - 25) * .9655, RY = y => (y + 4) * .9655, r = L => L.map(([x, y]) => [RX(x), RY(y)]);
  const rear = (x0, x1) => sheet(R, px(x0), .3, px(x1), H - .3, 9, p => { const T0 = TXT(p), L0 = LN(p), t = (s, x, y, ...o) => T0(s, RX(x), RY(y), ...o), l = (w, ...q) => L0(w, ...r(q)), bx = (x, y, X, Y, w = .4) => p.box(WH, px(RX(x)), py(RY(Y)), px(RX(X)), py(RY(y)), 1.6, w); p.fill('#17181a', -300, -5, 300, H + 5);
    { const g = p.g, L = [[31, 1.1], [37.7, 1.1], [41, 6.3], [51, 6.3], [55, 1.1], [239, 1.1], [244, 6.3], [253, 6.3], [257, 1.1], [441, 1.1], [445.7, 6.3], [454, 6.3], [459, 1.1], [463.7, 1.1], [463.7, 62], [458, 66.5], [458, 79], [463.7, 86], [31, 86], [37.5, 81.8], [37.5, 73], [31, 69]]; g.fillStyle = BODY; g.beginPath(); r(L).forEach(([x, y], i) => i ? g.lineTo(px(x) - p.x0, p.y1 - py(y)) : g.moveTo(px(x) - p.x0, p.y1 - py(y))); g.closePath(); g.fill(); g.strokeStyle = '#050506'; g.lineWidth = .5; g.stroke(); }
    l(.45, [41, 14], [41, 18.4]); { const g = p.g, X = px(RX(41)) - p.x0, Y = RY(35.8) - .3; g.strokeStyle = WH; g.lineWidth = .4; g.beginPath(); g.arc(X, Y, 1.9, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X, Y - 2.8); g.lineTo(X, Y - .2); g.stroke(); }
    l(.4, [76, 3.9], [74.6, 3.9], [73.1, 5.4], [73.1, 39.5], [74.6, 41], [100.9, 41], [102.4, 39.5], [102.4, 5.4], [100.9, 3.9], [99.6, 3.9]); t('EXT DC INPUT', 87.8, 3.8, 2.6); t('1P:GND 4P:+24V', 87.8, 38.9, 2.3);
    [[109.6, 9, 4], [109.6, 51.5, 2], [250.3, 9, 3], [250.3, 51.5, 1]].forEach(([x, y, n]) => { t('SLOT', x, y, 3.2); p.round(WH, px(RX(x - 5.2)), py(RY(y + 6.3)), px(RX(x + 5.2)), py(RY(y + 2.6)), .5); t(String(n), x, y + 4.4, 3.2, BODY); });
    t('YAMAHA', 41, 80.3, 5.4, WH, 'left'); t('I/O RACK', 70.4, 79, 2.3, WH, 'left'); t('MODEL RSio64-D', 70.4, 82.2, 2.3, WH, 'left'); l(.3, [70.6, 73], [70.6, 71.3], [74.8, 71.3]); l(.3, [86, 71.3], [89, 71.3]);
    t('WORD CLOCK', 406, 3.8, 2.6); t('IN', 406, 7, 2.6); l(.4, [401.2, 6.8], [399.2, 6.8], [397.7, 8.3], [397.7, 33]); l(.4, [410.9, 6.8], [413, 6.8], [414.5, 8.3], [414.5, 33.5], [413, 35], [407.8, 35]); t('75Ω TERMINATED', 393, 35, 1.9); l(.25, [403.6, 35], [406, 35], [406, 30]); t('SLOT', 391.2, 21.2, 2.4); t('ACTIVE', 391.2, 24.2, 2.4);
    l(.4, [419.6, 9.4], [418.1, 10.9], [418.1, 35.8], [416.4, 37.4], [387, 37.4], [385.3, 39], [385.3, 76.8], [387, 78.4], [453, 78.4], [454.8, 76.8], [454.8, 10.9], [453.2, 9.4], [419.6, 9.4]);
    t('PRIMARY', 427, 14.8, 2.2); t('SECONDARY', 443.6, 14.8, 2.2); for (const x of [426.2, 436.6]) { l(.3, [x, 19.6], [x, 17], [x + 5.2, 17], [x + 5.2, 22.4]); t('LINK/', x + .3, 21.2, 2.2); t('ACT', x - .2, 24.2, 2.2); t('1G', x + 5.2, 24.2, 2.2); } t('Dante', 435, 34.4, 5); t('PRIMARY', 406, 75, 3); t('SECONDARY', 434, 75, 3);
  }, { z: .15 * U });
  rear(26, 240); rear(240, 454);
  /* slot covers with their two screws */
  [[1, 318.7, 65.2], [2, 178.2, 65.2], [3, 318.7, 22.7], [4, 178.2, 22.7]].forEach(([n, x, y]) => fix(R, 'slots', r([[x, y]]), [S(k.rbox(120 * U, 40 * U, .9 * U, .8 * U, pl('#2f3134'), .2 * U)), ...[-55.6, 55.6].flatMap(d => phil(4, 1.6).map(q => { q.geo.translate(d * U, 0, .9 * U); return q; }))], Z));
  { const g = new T.Group(); g.add(k.frame(20.8 * U, 34 * U, 4 * U, 2.2 * U, 1.2 * U, pl('#0e0f10', 1.4))); g.add(k.box(18 * U, 31 * U, .4 * U, hole)); const c = k.rbox(10.8 * U, 23.4 * U, 6 * U, 1 * U, pl('#1d1f21', 1.4), .6 * U); g.add(c); live(s => { c.rotation.x = s.pw ? -.17 : .17; c.position.set(0, .4 * U, .6 * U); });
    for (const s of [-1, 1]) { const q = [[9.2, -15], [9.2, 14.8], [8, 14.8], [8, 5], [6.2, -1], [6.2, -15]].map(([x, y]) => [s * x * U, y * U]); g.add(k.plate(s > 0 ? q : q.reverse(), 11 * U, pl('#121314', 1.4), .5 * U)); }
    k.put(R, g, px(RX(58.8)) * U, py(RY(25.6)) * U, z); k.part('power', g, { press: 0, zoom: 2.8 }); }
  const at = (L, x, y, zz = 0) => L.map(q => { q.geo.translate(x * U, y * U, zz * U); return q; });
  fix(R, 'extdc', r([[87.8, 22.7]]), [S(k.ring(11.4 * U, 9.4 * U, 2.4 * U, pl('#1b1c1e', 1.4))), S(k.ring(9.5 * U, 8.3 * U, 1.6 * U, pl('#111213', 1.2))), S(k.cyl(8.4 * U, .5 * U, pl('#08090a'))), pin(.9, [[-4.2, 0], [-2, -3.7], [2.2, -2.9], [4.2, 1]], 4, brass, .5), ...at(phil(3, 1), -9.9, 9.9), ...at(phil(3, 1), 9.9, -9.9)], Z);
  { const w = [[-12, 8.2], [12, 8.2], [12, -2.6], [7, -8], [-7, -8], [-12, -2.6]].reverse().map(q => q.map(v => v * U)), pl8 = [[-24.6, 0], [-23, 3.6], [-20, 5.2], [-13, 9.6], [13, 9.6], [20, 5.2], [23, 3.6], [24.6, 0], [23, -3.6], [20, -5.2], [13, -9.6], [-13, -9.6], [-20, -5.2], [-23, -3.6]].reverse().map(q => q.map(v => v * U));
    fix(R, 'acin', r([[58.8, 58.3]]), [S(k.plate(pl8, 2 * U, pl('#121314', 1.35), .4 * U)), S(k.rbox(30 * U, 22 * U, 6 * U, 3.6 * U, pl('#121314', 1.35), .5 * U)), S(k.plate(w, 6.05 * U, hole, .001)), ...[[-7, 2], [0, -2], [7, 2]].map(([x, y]) => S(k.box(1.8 * U, 4 * U, .9 * U, metal('#c49a5a', .3)), null, 6.05 * U, x * U, y * U)), ...at(phil(3, 1), -20, 0, 2), ...at(phil(3, 1), 20, 0, 2)], Z); }
  fix(R, 'gscrew', r([[95, 64.5]]), [S(k.cyl(5.2 * U, .2 * U, metal('#aeb2b4', .4))), ...phil(4.2, 1.8)], Z);
  /* BNC connector: threaded body with two bayonet pins, nut with two flat sides */
  const flat = (r, h) => { const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; P.push([Math.cos(a) * r * U, Math.max(-h, Math.min(h, Math.sin(a) * r)) * U]); } P.pop(); return P; };
  const bnc = () => [S(k.plate(flat(6, 5.1), 1.6 * U, metal('#b9bcbd', .35), .3 * U)), S(k.ring(4.9 * U, 3.9 * U, 11.2 * U, chrome)), S(k.cyl(3.95 * U, .6 * U, pl('#0b0b0c')), null, 1.6 * U), S(k.ring(2.7 * U, 1.7 * U, 8 * U, pl('#8f8a80')), null, 1.6 * U), pin(.8, [[0, 0]], 7.4, brass, 1.6), ...[-1, 1].map(s => { const c = k.cyl(1 * U, 2.2 * U, chrome); c.geometry.rotateY(s * Math.PI / 2); c.geometry.translate(s * 4.2 * U, 0, 8.6 * U); return S(c); })];
  fix(R, 'wcin', r([[406, 22.8]]), bnc(), Z); lampAt(R, 'slotact', 'act', px(RX(391.2)), py(RY(27.9)), 1.5);
  const led = c => [S(k.ring(1.8 * U, 1.45 * U, .25 * U, pl('#0b0c0d'))), S(k.cyl(1.5 * U, 1 * U, basic(c), { top: 1.1 * U }))]; fix(R, 'linkled', r([[426.3, 27.9], [436.6, 27.9]]), led(COL.g), Z); fix(R, 'gled', r([[431.5, 27.9], [441.8, 27.9]]), led(COL.y), Z);
  const eth = () => [S(k.rbox(26 * U, 31 * U, 1.4 * U, 3 * U, metal('#b4b8ba', .45), .3 * U)), S(k.ring(11 * U, 9 * U, 2.6 * U, chrome)), S(k.cyl(9.1 * U, .3 * U, pl('#0a0a0b')), null, 1.4 * U), S(k.ring(8.9 * U, 7.8 * U, .9 * U, pl('#17181a', 1.3)), null, 1.4 * U), S(k.box(11.6 * U, 7 * U, .4 * U, hole), null, 1.7 * U, 0, .8 * U), S(k.box(5 * U, 3 * U, .4 * U, hole), null, 1.7 * U, 0, -4.2 * U), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, 3.2]), 1, brass, 1.8), ...[-1, 1].map(s => S(k.box(1.6 * U, 3.4 * U, 1.4 * U, chrome), null, 1.6 * U, s * 6.6 * U, 0)), S(k.rbox(9.8 * U, 5 * U, 3.4 * U, 1.7 * U, chrome, .5 * U), null, 1.4 * U, 0, 13.4 * U), S(k.box(5 * U, 3.4 * U, 2.4 * U, chrome), null, 1.4 * U, 0, 10.4 * U), S(k.text('PUSH', { h: 2.4 * U, color: '#3b3d3f' }), null, 4.9 * U, 0, 13.2 * U), ...at(phil(3, 1.2), -9.6, 12, 1.4), ...at(phil(3, 1.2), 9.6, -12, 1.4)];
  fix(R, 'primary', r([[406, 55.3]]), eth(), Z); fix(R, 'secondary', r([[434, 55.3]]), eth(), Z);
  fix(R, null, [...r([[33.5, 5], [46.5, 2.6], [34, 77.6], [107, 22.7], [107, 80], [248.3, 2.6], [450.3, 2.6], [453.7, 26]]), [447, 8], [447, 69.4]], phil(3.2, 1), Z);
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
