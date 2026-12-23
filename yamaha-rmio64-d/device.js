/* Yamaha RMio64-D MADI and Dante converter: 3D model and the Guide() call. Texts are in content.js, the working of the keys and lamps in screens.js.
   Shape and positions measured from the vector drawings in the Owner's Manual (pages 8, 9 and 21), colors and small screws from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 44, D = 349;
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
  const topS = [75, 190, 290, 404].map(x => [x - 240, -(D / 2 - 17)]); many(Up, null, topS, [S(k.cyl(5.4 * U, .12 * U, pl('#101112')))]); many(Up, null, topS, phil(3.1, .4), { z: .1 * U });
  for (const s of [-1, 1]) {
    const e = new T.Shape(), b = 25.5, c = 2, P = [[c, 0], [b, 0], [b, H], [c, H], [.6, H - .6], [0, H - c], [0, c], [.6, .6]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]);
    (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const y of [6.3, 38.1]) { const h = new T.Path(), X = s * (240 - 8.7), Y = H - y; h.absarc((X + 2.2) * U, Y * U, 3.3 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.2) * U, Y * U, 3.3 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const g = new T.Group(), ear = k.ext(e, 2.5 * U, earM, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -2.5 * U);
    const L = k.group(g, s * 215 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const sd = q => q.map(([d, y]) => [s * d, H - y]);
    const Q = [[0, 0], [126.5, 0], [128, 1.5], [128, H - 1.5], [126.5, H], [0, H]].map(([d, y]) => [s * d * U, y * U]), side = k.plate(s > 0 ? Q : Q.reverse(), 2.5 * U, earM, .3 * U); side.castShadow = side.receiveShadow = true; L.add(side); side.position.z = -1 * U;
    many(L, null, sd([[23, 10.4], [23, 33.8], [122, 22]]), phil(4.1, 2.2), { z: 1.5 * U });
    many(L, null, sd([[170, 33], [330, 33]]), [S(k.cyl(6 * U, .15 * U, pl('#111213'))), ...phil(3.6, 1.2)], { z: -1 * U });
    k.part('ears', g, { press: 0, zoom: 5 });
  }

  /* ================= print on the front ================= */
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al), LN = p => (w, ...q) => p.line(WH, w, ...q.map(([x, y]) => [px(x), py(y)]));
  const FX = [272, 292, 312], tag = (p, t, s, x0, y0, x1, y1, h) => { p.box(WH, px(x0), py(y1), px(x1), py(y0), 1, .35); t(s, (x0 + x1) / 2, (y0 + y1) / 2, h); };
  const front = (x0, x1) => sheet(F, px(x0), .3, px(x1), H - .3, 9, p => {
    const t = TXT(p), l = LN(p); p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      t('YAMAHA', 36, 8.1, 5.4, WH, 'left'); p.round(GREY, px(103.8), py(40.6), px(237), py(4.7), 2); tag(p, t, 'MADI', 163, 5.8, 177.7, 9.7, 2.7);
      t('SRC', 109.5, 10.7, 2.3, WH, 'left'); l(.3, [109.5, 12.6], [133.8, 12.6]); t('INPUT RATE', 142, 10.7, 2.3, WH, 'left'); l(.3, [142, 12.6], [171.4, 12.6]); t('STATUS', 179.4, 10.7, 2.3, WH, 'left'); l(.3, [179.4, 12.6], [231, 12.6]);
      p.round('#17181a', px(122.2), py(36.2), px(133.8), py(17.4), 1); t('ON', 113, 22.7, 2.3); t('WCLK', 128.1, 19.7, 2.3); t('IN', 128.1, 22.7, 2.3); l(.3, [114.4, 27.5], [122.2, 27.5]);
      t('Fs', 142, 16.2, 2.3, WH, 'left'); [['44.1kHz', 21.4], ['48kHz', 30]].forEach(([s, y]) => t(s, 145.8, y, 2.3, WH, 'left')); l(.3, [143.1, 24.2], [143.1, 26.8]); RMIO.RATES.forEach((s, i) => t(s, 166, 15.2 + 6.2 * i, 2.3, WH, 'left')); l(.3, [163.1, 16.6], [163.1, 26.2]);
      t('INPUT', 185.8, 21.4, 2.3, WH, 'left'); t('OUTPUT', 185.8, 27.6, 2.3, WH, 'left'); l(.3, [183.1, 22.8], [183.1, 26.2]); t('FRAME', 206.9, 16.2, 2.3); t('CHANNEL', 223.9, 16.2, 2.3); [['48k', '64', 21.4], ['96k', '56', 30]].forEach(([a, b, y]) => { t(a, 205.7, y, 2.3, WH, 'left'); t(b, 220.7, y, 2.3, WH, 'left'); }); for (const x of [203.1, 218.1]) l(.3, [x, 24.2], [x, 26.8]);
    } else {
      RMIO.SRC.forEach((s, i) => t(s, 252.7, 15.2 + 6.2 * i, 2.3, WH, 'left')); l(.3, [250.1, 16.6], [250.1, 26.2]); l(.3, [258.3, 30.2], [258.3, 36.2], [354.7, 36.2]); tag(p, t, 'WORD CLOCK', 284.3, 5.8, 315, 9.7, 2.7);
      l(.3, [270.8, 15.1], [295.8, 15.1]); l(.3, [301, 15.1], [325.8, 15.1]); t('Fs', 298.4, 15.2, 2.3); RMIO.WF.forEach((f, i) => t(f + 'kHz', FX[i % 3] + 2.6, i < 3 ? 21.4 : 30, 2.3, WH, 'left'));
      t('SYSTEM', 338, 12.7, 2.2); t('SYNC', 350.6, 12.7, 2.2); for (const x of [335, 347.5]) l(.3, [x, 19], [x, 15.1], [x + 6.3, 15.1], [x + 6.3, 19]); t('Dante', 345, 29, 4.6);
      { const g = p.g; g.save(); g.translate(383.2 - x0, 7 - .3); g.scale(1.62, 1); g.fillStyle = WH; g.font = '600 5.6px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RMio64-D', 0, .2); g.restore(); } t('I/O RACK', 406, 11.3, 1.9, WH, 'right'); p.box(WH, px(366.9), py(36.2), px(386.8), py(15.1), .8, .3); t('EXTERNAL', 376.8, 21.3, 2.3); t('CONTROL', 376.8, 23.9, 2.3);
      l(.35, [406.8, 21.3], [411.5, 21.3]); l(.45, [440.4, 11], [440.4, 14.6]);
      const g = p.g, X = x => x - x0, Y = y => y - .3; g.strokeStyle = WH; g.lineWidth = .4; g.beginPath(); g.arc(X(440.4), Y(31.7), 1.6, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X(440.4), Y(29.4)); g.lineTo(X(440.4), Y(31.6)); g.stroke();
    }
  }, { z: .15 * U });
  front(26, 239.8); front(239.8, 454);

  /* ================= front parts ================= */
  const z = .75 * U, Z = { z }, hole = pl('#030304'), brass = metal('#d8a94e', .3), chrome = metal('#c9cccd', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const live = f => k.screens.push(s => f(s && s.dd ? s : RMIO.fresh()));
  const DARK = '#2b2f2c', GRN = '#b9ec2e', TEAL = '#57d3a4', RED = '#ff4a44', ORG = '#f6a13c';
  /* lamps follow the working copy: lit = full color, flashing = half color */
  const lamp = (id, key, x, y, c = GRN) => { const g = new T.Group(); g.add(k.ring(1.6 * U, 1.25 * U, .25 * U, pl('#0b0c0d'))); const a = k.cyl(1.3 * U, .7 * U, basic(DARK), { top: 1 * U }); g.add(a); k.put(F, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 0, zoom: 2.4 }); const on = lin(c), of = lin(DARK), hf = lin(c).multiplyScalar(.45); live(s => a.material.color.copy([of, on, hf][RMIO.lamps(s)[key]])); };
  lamp('src', 'src', 113.1, 27.6); lamp('srcw', 'sw', 128.1, 27.6); lamp('infs', 'i44.1', 143.1, 21.4); lamp('infs', 'i48', 143.1, 30); RMIO.RATES.forEach((r, i) => lamp('rate', r, 163.1, 15.2 + 6.2 * i)); lamp('status', 'in', 183.1, 21.4); lamp('status', 'out', 183.1, 27.6);
  lamp('frame', 'f48', 203.1, 21.4); lamp('frame', 'f96', 203.1, 30); lamp('channel', 'c64', 218.1, 21.4); lamp('channel', 'c56', 218.1, 30); RMIO.SRC.forEach((r, i) => lamp('wclk', r, 250.1, 15.2 + 6.2 * i)); RMIO.WF.forEach((f, i) => lamp('wfs', 'w' + f, FX[i % 3], i < 3 ? 21.4 : 30));
  lamp('system', 'yg', 335, 21.4); lamp('system', 'yb', 341.3, 21.4, RED); lamp('sync', 'zg', 347.5, 21.4, GRN); lamp('sync', 'zb', 353.8, 21.4, ORG); lamp('ext', 'ext', 376.8, 29.9); lamp('power', 'pw', 404.3, 21.4);
  [['src', 113.1], ['srcw', 128.1], ['rate', 163.1], ['status', 183.1], ['wclk', 250.1]].forEach(([id, x]) => many(F, id, PT([[x, 35.6]]), [S(k.rbox(7.4 * U, 7.2 * U, .3 * U, .7 * U, pl('#060607'), .001)), S(k.rbox(6.8 * U, 6.6 * U, 2.6 * U, .9 * U, pl('#26272a', 1.4), .5 * U))], { zoom: 2.4, z }));
  fix(F, 'frontvent', [41.8, 56.7, 71.6, 86.5].flatMap(x => [19.5, 23.4, 27.3, 31.2, 35.1].map(y => [x, y])), [S(k.rbox(13 * U, 2 * U, .08 * U, .98 * U, hole, .001))], Z);
  { const g = new T.Group(); g.add(k.frame(20.6 * U, 34 * U, 4 * U, 2.2 * U, 1.2 * U, pl('#0e0f10', 1.4))); g.add(k.box(18 * U, 31 * U, .4 * U, hole)); const c = k.rbox(12.4 * U, 23.6 * U, 6 * U, 1 * U, pl('#1d1f21', 1.4), .6 * U); g.add(c); live(s => { c.rotation.x = s.pw ? -.17 : .17; c.position.set(0, .4 * U, .6 * U); });
    for (const s of [-1, 1]) { const w = k.plate(s < 0 ? [[-9.2, -15], [-6.6, -15], [-6.4, -1], [-8, 5], [-8, 14.8], [-9.2, 14.8]].map(q => q.map(v => v * U)) : [[9.2, -15], [9.2, 14.8], [8, 14.8], [8, 5], [6.4, -1], [6.6, -15]].map(q => q.map(v => v * U)), 11.6 * U, pl('#121314', 1.4), .5 * U); g.add(w); }
    k.put(F, g, px(423.2) * U, py(21.9) * U, z); k.part('power', g, { press: 0, zoom: 2.8 }); }

  /* ================= rear ================= */
  const rear = (x0, x1) => sheet(R, px(x0), .3, px(x1), H - .3, 9, p => { const t = TXT(p), l = LN(p); p.fill('#17181a', -300, -5, 300, H + 5);
    { const g = p.g, L = [[30.3, 4.7], [36.8, 4.7], [41, 9.7], [49.4, 9.7], [53.6, 4.7], [231.4, 4.7], [235.8, 9.7], [244.2, 9.7], [248.6, 4.7], [426, 4.7], [430.4, 9.7], [439, 9.7], [443.4, 4.7], [449.8, 4.7], [449.8, 43.3], [30.3, 43.3]]; g.fillStyle = BODY; g.beginPath(); L.forEach(([x, y], i) => i ? g.lineTo(px(x) - p.x0, p.y1 - py(y)) : g.moveTo(px(x) - p.x0, p.y1 - py(y))); g.closePath(); g.fill(); g.strokeStyle = '#050506'; g.lineWidth = .5; g.stroke(); }
    /* boxes around the groups: Dante, system link, word clock, MADI */
    l(.4, [156.8, 6], [139, 6], [137.2, 7.8], [137.2, 38], [139, 39.8], [269, 39.8], [270.8, 38], [270.8, 7.8], [269, 6], [247.6, 6]); l(.4, [211, 6], [232.6, 6]); l(.4, [276.8, 19], [274.9, 20.6], [274.9, 38.2], [276.4, 39.8], [289.8, 39.8], [291.2, 38.2], [291.2, 20.6], [289.4, 19]); l(.4, [297.4, 19], [294, 19], [292.4, 20.6], [292.4, 38.2], [294, 39.8], [322.8, 39.8], [324.4, 38.2], [324.4, 20.6], [322.8, 19], [319.4, 19]); l(.4, [427.6, 6], [328.6, 6], [326.8, 7.8], [326.8, 38], [328.6, 39.8], [437, 39.8], [438.8, 38], [438.8, 9.9]);
    t('PRIMARY', 167.7, 7.2, 3); t('SECONDARY', 197.6, 7.2, 3); l(.3, [163, 9.4], [163, 11.6], [161.4, 13.6]); l(.3, [190, 9.4], [190, 11.6], [188.2, 13.6]);
    t('Dante', 215, 14.8, 6); t('PRIMARY', 204.5, 22.4, 2.3); t('SECONDARY', 220.7, 22.4, 2.3); for (const x of [204.1, 216.1]) { l(.3, [x, 25.2], [x, 24], [x + 6, 24], [x + 6, 27.6]); t('LINK/', x + .3, 26.8, 2.3); t('ACT', x - .1, 29.7, 2.3); t('1G', x + 6, 29.7, 2.3); }
    tag(p, t, 'UNIT ID', 230.7, 21, 245.2, 23.8, 2); l(.35, [238, 23.8], [238, 24.8]);
    const ln2 = (x, w, h, a, b) => { t(h, x, 8.3, 1.9, WH, 'left'); l(.25, [x, 9.8], [x + w, 9.8]); l(.25, [x, 15.5], [x + w, 15.5]); [[a, 11.5, 0], [b, 14, 1]].forEach(([s, y, d]) => { t(s, x + 3.6, y, 1.8, WH, 'left'); l(.25, [x + .2, y - .8], [x + .2, y + .8]); l(.25, [x + 2.4, y - .8], [x + 2.4, y + .8]); p.fill(WH, px(x + .9), py(y + (d ? .8 : 0)), px(x + 1.7), py(y - (d ? 0 : .8))); }); };
    ln2(247.4, 21.6, 'SECONDARY PORT', 'DAISY CHAIN', 'REDUNDANT'); l(.25, [251.2, 16.4], [251.2, 26.4]); ln2(329, 20.4, 'SIGNAL PRIORITY', 'OPTICAL', 'COAXIAL'); ln2(351.3, 14, 'REDUNDANT', 'OFF', 'ON'); ln2(367.3, 7.8, 'SPLIT', 'OFF', 'ON');
    l(.25, [332.2, 16.4], [332.2, 26.4]); l(.25, [352.6, 16.4], [352.6, 17], [334.7, 17], [334.7, 26.4]); l(.25, [368.6, 16.4], [368.6, 17.9], [337.2, 17.9], [337.2, 26.4]);
    t('YAMAHA', 273.4, 9.9, 5.4, WH, 'left'); t('I/O RACK', 300.6, 8.6, 2.3, WH, 'left'); t('MODEL RMio64-D', 300.6, 11.5, 2.3, WH, 'left'); t('SYSTEM', 283.2, 19, 2.3); t('LINK OUT', 283.2, 21.9, 2.3); t('WORD CLOCK', 308.4, 19, 2.3); t('OUT', 299, 22.4, 2.3); t('IN', 315, 22.4, 2.3); t('75Ω TERMINATED', 313.6, 38, 1.7); l(.25, [320.6, 31.4], [322.8, 31.4], [322.8, 36.8]);
    tag(p, t, 'MADI', 381, 7.8, 395.8, 11.6, 2.7); t('WCLK IN', 356.7, 20.2, 2.3); t('FOR SRC', 356.7, 22.9, 2.3); t('75Ω TERMINATED', 355.8, 38, 1.7); l(.25, [362.6, 31.4], [364.7, 31.4], [364.7, 36.8]); t('COAXIAL', 380.7, 19.1, 2.3); t('IN', 388.7, 22.4, 2.3); t('OPTICAL', 417.6, 19.1, 2.3); t('IN', 424.2, 22.4, 2.3); for (const x of [372.8, 411.3]) { p.round(WH, px(x - 3.7), py(23.7), px(x + 3.7), py(21.1), .6); t('OUT', x, 22.4, 2.2, BODY); }
  }, { z: .15 * U });
  rear(26, 240); rear(240, 454);
  const flange = () => [[-9.8, 9.3], [9.8, -10]].flatMap(([x, y]) => phil(2.6, 1).map(q => { q.geo.translate(x * U, y * U, 0); return q; }));
  const eth = () => [S(k.ring(11.8 * U, 10 * U, 2 * U, chrome)), S(k.cyl(10.1 * U, .4 * U, pl('#0a0a0b'))), S(k.ring(9.9 * U, 8.3 * U, 1.6 * U, pl('#17181a', 1.3))), S(k.box(12 * U, 7 * U, .5 * U, hole), null, 0, 0, .4 * U), S(k.box(5 * U, 3 * U, .5 * U, hole), null, 0, 0, -4.6 * U), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, 3]), 1.2, brass, .5), ...[-1, 1].map(s => S(k.box(1.4 * U, 3.4 * U, 1.4 * U, chrome), null, .4 * U, s * 6.6 * U, 0)), S(k.rbox(10 * U, 5.4 * U, 3.6 * U, 1.9 * U, chrome, .5 * U), null, 0, 0, 14.2 * U), S(k.box(5 * U, 3.4 * U, 2.6 * U, chrome), null, 0, 0, 10.8 * U), S(k.text('PUSH', { h: 2.5 * U, color: '#1b1c1e' }), null, 3.8 * U, 0, 14 * U), ...flange()];
  fix(R, 'primary', [[153.9, 23.6]], eth(), Z); fix(R, 'secondary', [[180.9, 23.6]], eth(), Z);
  const led = c => [S(k.ring(1.8 * U, 1.45 * U, .25 * U, pl('#0b0c0d'))), S(k.cyl(1.5 * U, 1 * U, basic(c), { top: 1.1 * U }))]; fix(R, 'linkled', [[204.1, 33.6], [216.1, 33.6]], led(TEAL), Z); fix(R, 'gled', [[210.1, 33.6], [222.1, 33.6]], led('#e8a93f'), Z);
  /* BNC connector: threaded body with two bayonet pins, nut with two flat sides */
  const flat = (r, h) => { const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; P.push([Math.cos(a) * r * U, Math.max(-h, Math.min(h, Math.sin(a) * r)) * U]); } P.pop(); return P; };
  const bnc = () => [S(k.plate(flat(6, 5.1), 1.6 * U, metal('#b9bcbd', .35), .3 * U)), S(k.ring(4.9 * U, 3.9 * U, 11.2 * U, chrome)), S(k.cyl(3.95 * U, .6 * U, pl('#0b0b0c')), null, 1.6 * U), S(k.ring(2.7 * U, 1.7 * U, 8 * U, pl('#8f8a80')), null, 1.6 * U), pin(.8, [[0, 0]], 7.4, brass, 1.6), ...[-1, 1].map(s => { const c = k.cyl(1 * U, 2.2 * U, chrome); c.geometry.rotateY(s * Math.PI / 2); c.geometry.translate(s * 4.2 * U, 0, 8.6 * U); return S(c); })];
  [['syslink', 283.1], ['wcout', 299.1], ['wcin', 315.1], ['srcin', 356.9], ['coaxout', 372.9], ['coaxin', 388.9]].forEach(([id, x]) => fix(R, id, [[x, 31.4]], bnc(), Z));
  /* optical: one black housing with two SC openings */
  fix(R, null, [[418, 30.3]], [S(k.rbox(26 * U, 11 * U, 2 * U, .5 * U, pl('#111213', 1.4), .3 * U))], Z);
  [['optout', 411.5], ['optin', 424.4]].forEach(([id, x]) => fix(R, id, [[x, 30.3]], [S(k.frame(11.6 * U, 9.6 * U, 1.2 * U, 1.1 * U, .4 * U, pl('#1b1c1e', 1.4)), null, 1.9 * U), S(k.box(9.6 * U, 7.6 * U, .2 * U, hole), null, 1.95 * U), S(k.box(2 * U, 1.6 * U, .6 * U, hole), null, 2.6 * U, 0, 4 * U), S(k.ring(1.7 * U, 1 * U, .9 * U, pl('#2a2c2e', 1.3)), null, 2 * U), ...[-1, 1].map(s => S(k.box(.7 * U, 4.6 * U, .8 * U, metal('#b08a4a', .4)), null, 2 * U, s * 3.9 * U, 0))], Z));
  { const w = [[-12, 8.4], [12, 8.4], [12, -2.6], [6.8, -7.8], [-6.8, -7.8], [-12, -2.6]].reverse().map(q => q.map(v => v * U)), pl8 = [[-24.6, 0], [-23, 3.6], [-20, 5.2], [-13, 9.6], [13, 9.6], [20, 5.2], [23, 3.6], [24.6, 0], [23, -3.6], [20, -5.2], [13, -9.6], [-13, -9.6], [-20, -5.2], [-23, -3.6]].reverse().map(q => q.map(v => v * U));
    fix(R, 'acin', [[63.1, 22.2]], [S(k.plate(pl8, 2 * U, pl('#121314', 1.35), .4 * U)), S(k.rbox(30 * U, 21.8 * U, 6 * U, 3.6 * U, pl('#121314', 1.35), .5 * U)), S(k.plate(w, 6.05 * U, hole, .001)), ...[[-7, 2], [0, -2], [7, 2]].map(([x, y]) => S(k.box(2 * U, 4 * U, .9 * U, metal('#d5d8d9', .3)), null, 6.05 * U, x * U, y * U)), ...[-20, 20].flatMap(x => phil(3, 1).map(q => { q.geo.translate(x * U, 0, 2 * U); return q; }))], Z); }
  fix(R, 'vent', [90, 94, 98, 102, 106, 110, 114, 118, 122, 126].flatMap(x => [[x, 13.4], [x, 32.3]]), [S(k.rbox(2 * U, 15.4 * U, .1 * U, .98 * U, hole, .001))], Z);
  fix(R, 'gscrew', [[40.6, 35.4]], [S(k.cyl(4.8 * U, .2 * U, metal('#aeb2b4', .4))), ...phil(4, 1.8)], Z);
  /* rotary switch: fixed figures 0 to F, 0 at the bottom and then clockwise, with a pointer */
  { const g = new T.Group(); g.add(k.rbox(13.6 * U, 12.6 * U, .3 * U, .5 * U, pl('#b9bdc0'), .001)); g.add(k.box(10.6 * U, 10.4 * U, .4 * U, hole)); g.add(k.cyl(4.9 * U, .5 * U, pl('#141517', 1.3)));
    for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 - i * Math.PI / 8; k.put(g, k.text(i.toString(16).toUpperCase(), { h: 1.15 * U, color: '#c9cdcf' }), Math.cos(a) * 4.1 * U, Math.sin(a) * 4.1 * U, .56 * U); }
    const r = new T.Group(); r.add(k.cyl(2.7 * U, .9 * U, pl('#2a2c2e', 1.4))); r.add(k.put(r, k.box(.7 * U, 4.2 * U, .2 * U, hole), 0, 0, .9 * U)); r.add(k.put(r, k.plate([[-.75, -1.4], [0, -2.6], [.75, -1.4]].map(q => q.map(v => v * U)), .25 * U, basic('#eef1f2'), .001), 0, 0, .9 * U)); g.add(r); live(s => { r.rotation.z = -s.uid * Math.PI / 8; }); k.put(R, g, px(238.1) * U, py(31.2) * U, z); k.part('unitid', g, { press: 0, zoom: 2.2 }); }
  const dip = (id, x, f) => { const g = new T.Group(); g.add(k.rbox(12.6 * U, 8.2 * U, 1 * U, .3 * U, pl('#17181a', 1.2), .1 * U)); const q = k.text('ON', { h: 1.2 * U }); q.rotation.z = Math.PI / 2; k.put(g, q, -5.3 * U, -1.4 * U, 1.05 * U); k.put(g, k.text('↓', { h: 1.6 * U }), -5.3 * U, .6 * U, 1.05 * U);
    for (let i = 0; i < 4; i++) { const X = (i * 2.54 - 3.8 + .2) * U; k.put(g, k.box(1.5 * U, 3.4 * U, .1 * U, hole), X, .6 * U, 1 * U); const n = k.box(1.3 * U, 1.5 * U, 1 * U, basic('#eef1f2')); k.put(g, n, X, 0, 1 * U); live(s => { n.position.y = (s[f][i] ? -.2 : 1.4) * U; }); k.put(g, k.text(String(i + 1), { h: 1.5 * U }), X, -2.6 * U, 1.05 * U); }
    k.put(R, g, px(x) * U, py(30.8) * U, z); k.part(id, g, { press: 0, zoom: 2.2 }); }; dip('ddip', 255, 'dd'); dip('mdip', 335.9, 'md');
  fix(R, null, [[33.3, 8.7], [45.2, 6.3], [240, 6.3], [434.7, 6.3], [446.7, 8.7]], phil(3.3, 1), Z); fix(R, null, [[134.4, 11.6], [291, 27.4], [307, 27.4], [365, 27.4], [381, 27.4]], phil(2.3, 1), Z);
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
