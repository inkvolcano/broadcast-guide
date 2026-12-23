/* Yamaha EXi8 input expander and EXo8 output expander: 3D models and the Guide() call. Texts are in content.js, the working of lamps, switches and editor in screens.js.
   Shape and positions measured from the vector drawings in the Owner's Manual (pages 7, 8, 9 and 92), colors and small screws from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 45;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 44, D = 351, IN = model == 'i8';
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
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }
  const px = x => x - 240, py = y => H - y, PT = L => L.map(([x, y]) => [px(x), py(y)]), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
  const PANEL = '#a9aaab', INK = '#141516', WH = '#e4e8e9', BLACK = '#2a2c30';
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const fix = (g, id, L, layers, o = {}) => many(g, id, PT(L), layers, { press: 0, zoom: 3, ...o });

  /* ================= chassis ================= */
  const M = new T.Group(); scene.add(M); const bodyM = pl('#1f2021', 1), earM = pl('#191a1b', 1.2);
  const box = (w, h, d, m, x, y, z) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, z * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  box(429, H - .6, D - 6, bodyM, 0, H / 2, -3); box(430, H, 6, pl(PANEL), 0, H / 2, D / 2 - 3.1);
  const F = k.group(M, 0, 0, D / 2 * U), R = k.group(M, 0, 0, -D / 2 * U); R.rotation.y = Math.PI;
  const Up = k.group(M, 0, H * U, 0); Up.rotation.x = -Math.PI / 2;
  const phil = (r = 3, h = .9, c = '#2a2b2d') => [S(k.cyl(r * U, h * U, metal(c, .45), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .3 * U, .1 * U, pl('#020202')), null, h * U), S(k.box(r * .3 * U, r * 1.15 * U, .1 * U, pl('#020202')), null, h * U)];
  many(Up, null, [50.6, 166, 265.6, 381].map(x => [x - 215, -(D / 2 - 18)]), phil(3.6, .4));
  /* the warning label is on top: the manual shows its outline */
  { const g = new T.Group(); g.add(k.rbox(200 * U, 100 * U, .25 * U, 2 * U, pl('#26282a', 1.15), .001)); k.put(Up, g, (319.8 - 215) * U, (D / 2 - 61) * U, 0); k.part('toplabel', g, { press: 0, zoom: 5 }); }
  for (const s of [-1, 1]) {
    const e = new T.Shape(), b = 25.3, c = 2.4, P = [[c, 0], [b, 0], [b, H], [c, H], [0, H - c], [0, c]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]);
    (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const y of [6.1, 38]) { const h = new T.Path(), X = s * (240 - 8.6), Y = H - y; h.absarc((X + 2.2) * U, Y * U, 3.3 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.2) * U, Y * U, 3.3 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const g = new T.Group(), ear = k.ext(e, 2.5 * U, earM, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -4.5 * U);
    const L = k.group(g, s * 215 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const sd = q => q.map(([d, y]) => [s * d, H - y]);
    const Q = [[0, 0], [124.5, 0], [126, 1.5], [126, H - 1.5], [124.5, H], [0, H]].map(([d, y]) => [s * d * U, y * U]), side = k.plate(s > 0 ? Q : Q.reverse(), 2.5 * U, earM, .3 * U); side.castShadow = side.receiveShadow = true; L.add(side);
    many(L, null, sd([[22.5, 22], [119.5, 22]]), phil(3.9, 2), { z: 2.4 * U });
    /* the manual shows the slots and the ringed screw only on the side that is on the left when you look at the rear */
    if (s > 0) { const dz = D - 4.5; many(L, 'vent', sd([12.2, 32.7].flatMap(y => seq(dz - 77, 10, 4.05).map(d => [d, y]))), [S(k.rbox(2 * U, 16.4 * U, .1 * U, .98 * U, pl('#020203'), .001))], { press: 0, zoom: 4, z: -.25 * U }); many(L, null, sd([[dz - 22.6, 34]]), [S(k.cyl(6.6 * U, .15 * U, pl('#0c0c0d'))), ...phil(4.3, .8)], { z: -.3 * U }); }
    k.part('ears', g, { press: 0, zoom: 5 });
  }

  /* ================= print on the front ================= */
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al), LN = (p, c = WH) => (w, ...q) => p.line(c, w, ...q.map(([x, y]) => [px(x), py(y)]));
  const LX = seq(159.7, 8, 8.52);
  const front = (x0, x1) => sheet(F, px(x0), .3, px(x1), H - .3, 11, p => {
    const t0 = TXT(p), l = LN(p, INK), t = (s, x, y, h, al, c = INK) => t0(s, x, y, h, c, al); p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      t('YAMAHA', 45, 9.8, 7, 'left'); t(IN ? 'INPUT EXPANDER' : 'OUTPUT EXPANDER', 80.6, 12.7, 2, 'left');
      { const g = p.g; g.save(); g.translate(px(IN ? 120 : 125.4) - p.x0, 11.6 - .3); g.scale(1.9, 1); g.fillStyle = INK; g.font = `700 6.2px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(IN ? 'EXi8' : 'EXo8', 0, 0); g.restore(); }
      if (IN) { t('PEAK', 155.5, 17.4, 2, 'right'); p.box(INK, px(124), py(26.2), px(142), py(21.5), 1, .35); l(.35, [142, 25], [143.2, 26.2], [225, 26.2]); t('INPUT', 133, 23.8, 2.7); }
      else { p.round(INK, px(124), py(26.4), px(142), py(21.5), 1); l(.35, [141, 26.2], [225, 26.2]); t('OUTPUT', 133, 23.8, 2.7, 'center', PANEL); }
      t('SIGNAL', 155.5, 23.6, 2, 'right');
    }
    LX.forEach((x, i) => t(String(i + 1), x, IN ? 12.3 : 18, 2.4));
    if (x0 > 200) { t('ALERT', 313.3, 11.5, 2, 'left'); t('POWER', 335.4, 11.5, 2, 'left'); t('NETWORK', 335.4, 17.5, 2, 'left'); t('YDIF', 335.4, 23.6, 2, 'left'); const g = p.g, X = px(436) - p.x0, Y = 10.1; g.strokeStyle = INK; g.lineWidth = .35; g.beginPath(); g.arc(X, Y, 1.9, -Math.PI / 2 + .55, Math.PI * 1.5 - .55); g.stroke(); g.beginPath(); g.moveTo(X, Y - 2.6); g.lineTo(X, Y - .1); g.stroke(); }
  }, { z: .15 * U });
  front(25.3, 240); front(240, 454.7);

  /* ================= front parts ================= */
  const z = .55 * U, Z = { z }, hole = pl('#030304'), brass = metal('#d8a94e', .3), chrome = metal('#c9cccd', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const st0 = () => EXIO.fresh(model), live = f => k.screens.push(s => f(s && s.d && s.m == model ? s : st0()));
  k.screens.push(s => { if (s && s.m && s.m != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); });
  const COL = { g: '#8fe33a', r: '#ff4a44' }, DARK = '#5a5c5c';
  /* lamps follow the working copy: lit = full color, flashing = half color */
  const show = v => { if (!v) return lin(DARK); const c = lin(COL[v[0].toLowerCase()]); return /[A-Z]/.test(v[0]) ? c.multiplyScalar(.5) : c; };
  const lamp = (id, key, x, y) => { const g = new T.Group(); g.add(k.ring(1.65 * U, 1.3 * U, .2 * U, pl('#4a4c4d'))); const a = k.cyl(1.35 * U, .7 * U, new T.MeshBasicMaterial({ color: lin(DARK), toneMapped: false }), { top: 1 * U }); g.add(a); k.put(F, g, px(x) * U, py(y) * U, z * .5); k.part(id, g, { press: 0, zoom: 2.2 }); live(s => a.material.color.copy(show(EXIO.lamps(s)[key]))); };
  LX.forEach((x, i) => { if (IN) lamp('peak', 'P' + i, x, 17.4); lamp('sig', 'S' + i, x, 23.5); });
  lamp('alert', 'al', 311, 11.5); lamp('pwrled', 'pw', 333, 11.5); lamp('netled', 'net', 333, 17.5); lamp('ydled', 'yd', 333, 23.5);
  { const hex = (r, w) => seq(0, 6, 1).map(i => { const a = Math.PI / 6 + i * Math.PI / 3; return [Math.cos(a) * r * U, Math.sin(a) * w * U]; }), rib = (a, c) => { const q = k.box(1.9 * U, 5.1 * U, .5 * U, c); q.geometry.translate(0, 2.5 * U, 0); q.geometry.rotateZ(a); return q; };
    const hx = new T.Shape(); { const P = hex(5.95, 5.75), n = P.length; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], m = (q, w, f) => [q[0] + (w[0] - q[0]) * f, q[1] + (w[1] - q[1]) * f], s = m(a, P[(i + n - 1) % n], .16), e = m(a, b, .16); i ? hx.lineTo(...s) : hx.moveTo(...s); hx.quadraticCurveTo(...a, ...e); } hx.closePath(); }
    const base = k.ext(hx, .1 * U, hole, .001), ribM = pl('#26272a', 1.35); fix(F, 'frontvent', [[373.3, 12.3], [385.8, 12.3], [367, 23], [379.5, 23], [391.8, 23], [373.3, 33.8], [385.8, 33.8]], [S(base), ...[Math.PI, Math.PI / 3, -Math.PI / 3].map(a => S(rib(a, ribM), null, .05 * U))], Z); }
  { const g = new T.Group(), dk = pl('#141517', 1.35); g.add(k.frame(20 * U, 29.8 * U, 1 * U, 1 * U, .8 * U, dk)); g.add(k.box(18.4 * U, 28.2 * U, .3 * U, hole)); for (const s of [-1, 1]) { const w = k.box(18 * U, 7.6 * U, .8 * U, dk); w.position.set(0, s * 10.7 * U, .5 * U); w.rotation.x = s * .1; g.add(w); const v = k.box(2.2 * U, 14 * U, .8 * U, dk); v.position.set(s * 8 * U, 0, .3 * U); g.add(v); }
    const r = k.rbox(14 * U, 14 * U, 2.2 * U, .9 * U, pl('#1f2123', 1.4), .5 * U); r.position.z = .5 * U; g.add(r); live(s => { r.rotation.x = s.pw ? -.13 : .13; }); k.put(F, g, px(421) * U, py(22.3) * U, z); k.part('power', g, { press: 0, zoom: 2.8 }); }
  fix(F, 'dots', [[406.2, 22.3], [436, 22.3]], [S(k.ring(1.5 * U, 1.25 * U, .1 * U, pl('#6d6f70'))), S(k.cyl(1.3 * U, .08 * U, hole))], Z);

  /* ================= rear: x = mm from the left edge of the 430 mm wide rear ================= */
  const r = L => L.map(([x, y]) => [x + 25, y]), at = (L, x, y, zz = 0) => L.map(q => { q.geo.translate(x * U, y * U, zz * U); return q; });
  const rear = (x0, x1) => sheet(R, px(x0), .3, px(x1), H - .3, 12, p => { const T0 = TXT(p), l0 = LN(p), t = (s, x, ...o) => T0(s, x + 25, ...o), l = (w, ...q) => l0(w, ...r(q)), G = p.g, X = x => px(x + 25) - p.x0;
    p.fill(BLACK, -300, -5, 300, H + 5); const E = (c, w, ...q) => { G.strokeStyle = c; G.lineWidth = w; G.beginPath(); q.forEach(([x, y], i) => i ? G.lineTo(X(x), y) : G.moveTo(X(x), y)); G.stroke(); };
    for (const [c, d] of [['#060607', 0], ['#3a3c40', .35]]) E(c, .4, [.6, 1.2 + d], [5, 5 + d], [5, 4.1 + d], [206, 4.1 + d], [210.8, 9.2 + d], [218.8, 9.2 + d], [223.6, 4.1 + d], [425, 4.1 + d], [429.4, 1.2 + d]); E('#060607', .4, [5, 5], [5, 41], [2.5, 42.6]); E('#060607', .4, [425, 5], [425, 41], [427.5, 42.6]); E('#060607', .4, [5, 42.4], [425, 42.4]);
    { G.save(); G.translate(X(63.4), 10.2); G.scale(.86, 1); G.fillStyle = WH; G.font = `600 7.2px ${FONT}`; G.textAlign = 'left'; G.textBaseline = 'middle'; G.fillText('YAMAHA', 0, .3); G.restore(); } t(IN ? 'INPUT EXPANDER' : 'OUTPUT EXPANDER', 85.6, 8.7, 2.1, WH, 'left'); t(IN ? 'MODEL EXi8' : 'MODEL EXo8', 85.6, 11.8, 2.1, WH, 'left');
    const sw = (x, y, d) => { l(.25, [x, y - .8], [x, y + .8]); const n = d.length, W = n == 1 ? 2 : 3.6; l(.25, [x + W, y - .8], [x + W, y + .8]); d.forEach((q, i) => l(.55, [x + .65 + i * 1.6, y + (q ? .5 : -.5)], [x + 1.35 + i * 1.6, y + (q ? .5 : -.5)])); return x + W; };
    const hd = (s, x, w) => { t(s, x, 13.6, 1.75, WH, 'left'); l(.2, [x, 15.3], [x + w, 15.3]); }; hd('REMOTE', 112.7, 13); sw(113, 17.1, [0, 0]); t('NATIVE', 118, 17.1, 1.75, WH, 'left'); hd('IP SETTING', 128, 12.6); sw(128.4, 17.1, [0]); t('UNIT ID', 131.6, 17.1, 1.75, WH, 'left'); sw(128.4, 19.6, [1]); t('PC', 131.6, 19.6, 1.75, WH, 'left'); hd('START UP MODE', 142.5, 18.4); sw(142.8, 17.1, [0, 0]); t('RESUME', 147.7, 17.1, 1.75, WH, 'left'); sw(142.8, 19.6, [1, 0]); t('INITIALIZE', 147.7, 19.6, 1.75, WH, 'left');
    l(.25, [119.4, 18.6], [119.4, 23.4], [135, 23.4], [135, 24.4]); l(.25, [133.7, 25.6], [133.7, 24.4], [136.4, 24.4], [136.4, 25.6]); l(.25, [134.2, 21.2], [134.2, 22.4], [138.8, 22.4], [138.8, 25.6]); l(.25, [151.7, 21.2], [151.7, 23.3], [142.5, 23.3], [142.5, 24.4]); l(.25, [141.2, 25.6], [141.2, 24.4], [143.8, 24.4], [143.8, 25.6]);
    p.box(WH, px(123), py(25), px(133), py(22.2), .8, .25); t('UNIT ID', 103, 23.6, 1.8); l(.25, [108, 23.5], [114.7, 23.5], [114.7, 25.6]);
    const sq = (x, y) => { G.fillStyle = WH; G.fillRect(X(x) - 1.05, y - .6, 2.1, 1.2); }; sq(171, 16.9); l(.25, [171, 17.5], [171, 18.5]); l(.25, [167, 18.5], [175, 18.5]); sq(168.3, 20.1); sq(173.7, 20.1); l(.25, [168.3, 18.5], [168.3, 19.6]); l(.25, [173.7, 18.5], [173.7, 19.6]);
    t('YDIF', 202.5, 17.1, 2.6); l(.25, [189.2, 18.2], [189.2, 17.1], [197.6, 17.1]); l(.25, [207.6, 17.1], [216.9, 17.1], [216.9, 18.6]); p.fill(WH, px(210.7), py(20.7), px(217.6), py(18.3)); t('OUT', 189.2, 19.5, 2.1, BLACK); t('IN', 217, 19.7, 2.1);
    p.box(WH, px(253.2), py(41.3), px(440.6), py(15.8), 1.6, .3); if (!IN) p.fill(WH, px(253.2), py(21.4), px(267), py(17.9)); t(IN ? 'INPUT' : 'OUTPUT', IN ? 236 : 235.2, 19.7, 2.7, IN ? WH : BLACK); p.fill(WH, px(256.6), py(25.4), px(266.4), py(22.6)); for (const x of [233.2, 236.5, 239.8]) { p.fill(WH, px(x + 23.8), py(26.2), px(x + 26.2), py(25)); G.fillStyle = BLACK; G.fillRect(X(x) - .4, 24, .8, .8); }
    for (const [x, s] of [[233.2, '+'], [236.5, '-']]) { G.fillStyle = WH; G.beginPath(); G.arc(X(x), 28.8, 1.1, 0, 7); G.fill(); G.fillStyle = BLACK; G.fillRect(X(x) - .7, 28.65, 1.4, .3); if (s == '+') G.fillRect(X(x) - .15, 28.1, .3, 1.4); } t('G', 239.8, 28.8, 2);
    [[258.3, 8], [273.4, 7], [300.1, 6], [315.2, 5], [342.3, 4], [357.6, 3], [384.1, 2], [399.4, 1]].forEach(([x, n]) => { t(String(n), x, 18.8, 2.1); l(.25, [x - 5, 18.8], [x - 1.6, 18.8]); l(.25, [x + 1.6, 18.8], [x + 5, 18.8]); });
    l(.25, [390.4, 9], [390.4, 7.3], [394.5, 7.3]); l(.25, [405.6, 7.3], [408.5, 7.3]);
  }, { z: .15 * U });
  rear(25.3, 240); rear(240, 454.7);
  const fr = (id, L, layers, o = {}) => fix(R, id, r(L), layers, { ...Z, ...o });
  { const w = [[-12, 8], [12, 8], [12, -3], [7.6, -7.8], [-7.6, -7.8], [-12, -3]].reverse().map(q => q.map(v => v * U)).map(([x, y]) => [x, -y]).reverse();
    fr('acin', [[38.2, 22.2]], [S(k.rbox(32.6 * U, 23.6 * U, 1.6 * U, 1.2 * U, pl('#121314', 1.45), .4 * U)), S(k.rbox(28.6 * U, 20 * U, 2.6 * U, 3 * U, pl('#17181a', 1.35), .5 * U)), S(k.plate(w, 2.65 * U, hole, .001)), ...[[-7, -1.9], [7, -1.9], [0, 2.2]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, metal('#d5d8d9', .3)), null, 2.65 * U, x * U, y * U))]); }
  fr('gscrew', [[15, 34.7]], [S(k.cyl(4.7 * U, .5 * U, metal('#a9adaf', .4))), ...at(phil(3.9, 1.4, '#6a6d6f'), 0, 0, .5)]);
  { const g = new T.Group(); g.add(k.rbox(10.8 * U, 10.8 * U, 1.8 * U, .4 * U, pl('#1c8fd0', 1.5), .15 * U)); for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 - i * Math.PI / 8; k.put(g, k.text(i.toString(16).toUpperCase(), { h: 1.15 * U, color: '#ffffff' }), Math.cos(a) * 4 * U, Math.sin(a) * 4 * U, 1.86 * U); }
    const q = new T.Group(); q.add(k.cyl(2.7 * U, .3 * U, pl('#b9d9ea', 1.4))); q.add(k.put(q, k.box(.7 * U, 3 * U, .1 * U, pl('#3f4a50')), 0, 0, .3 * U)); q.add(k.put(q, k.box(3 * U, .7 * U, .1 * U, pl('#3f4a50')), 0, 0, .3 * U)); q.add(k.put(q, k.plate([[-.7, -1.3], [0, -2.5], [.7, -1.3]].map(v => v.map(n => n * U)), .12 * U, pl('#3f4a50'), .001), 0, 0, .3 * U)); q.position.z = 1.8 * U; g.add(q); live(s => { q.rotation.z = -s.uid * Math.PI / 8; }); k.put(R, g, px(139.6) * U, py(31.3) * U, z); k.part('unitid', g, { press: 0, zoom: 2.2 }); }
  { const g = new T.Group(); g.add(k.rbox(23 * U, 8.7 * U, 1.8 * U, .3 * U, pl('#121315', 1.3), .1 * U)); const q = k.text('ON', { h: 1.2 * U }); q.rotation.z = Math.PI / 2; k.put(g, q, -10.4 * U, -1.9 * U, 1.86 * U); k.put(g, k.text('↓', { h: 1.7 * U }), -10.4 * U, .6 * U, 1.86 * U);
    for (let i = 0; i < 8; i++) { const X = (-8.4 + i * 2.52) * U; k.put(g, k.box(1.6 * U, 3.6 * U, .1 * U, hole), X, 1.2 * U, 1.8 * U); const h = k.box(1.4 * U, 1.7 * U, 1 * U, basic('#eef1f2')); k.put(g, h, X, 0, 1.8 * U); live(s => { h.position.y = (s.d[i] ? .3 : 2.1) * U; }); k.put(g, k.text(String(i + 1), { h: 1.7 * U }), X, -2.5 * U, 1.86 * U); }
    k.put(R, g, px(159.4) * U, py(30.4) * U, z); k.part('dip', g, { press: 0, zoom: 2.2 }); }
  /* shielded RJ45 sockets with the opening for the clip at the bottom */
  const jack = () => { const sh = metal('#b4b8ba', .4), o = [[-5.9, 3.9], [5.9, 3.9], [5.9, -2.6], [3.6, -2.6], [3.6, -4.6], [2, -4.6], [2, -6], [-2, -6], [-2, -4.6], [-3.6, -4.6], [-3.6, -2.6], [-5.9, -2.6]].map(q => q.map(v => v * U)).reverse(); return [S(k.rbox(16.9 * U, 14.2 * U, 1.4 * U, .5 * U, sh, .2 * U)), S(k.plate(o, 1.45 * U, pl('#040405'), .001)), { geo: spread(k.box(.45 * U, 2.6 * U, .12 * U, '#000').geometry, seq(-3.6, 8, 1.03).map(x => [x * U, 2.2 * U]), 1.46 * U), mat: brass, z: 0 }, ...[-1, 1].map(s => S(k.box(.9 * U, 2 * U, .7 * U, chrome), null, 1.3 * U, s * 6.6 * U, 1 * U))]; };
  fr('network', [[171, 29.1]], jack()); fr('ydout', [[193, 29.1]], jack()); fr('ydin', [[212.1, 29.1]], jack());
  /* green Euroblock sockets: a tray with six round bays and a pin in each */
  { const gr = pl('#37a04c', 1.15), dg = pl('#1a6430', 1.2), PX = seq(-12.7, 6, 5.08); const euro = () => [S(k.frame(33.2 * U, 9.2 * U, 2.6 * U, .9 * U, .3 * U, gr)), S(k.box(31.6 * U, 7.8 * U, .4 * U, dg)), { geo: spread(k.cyl(2.35 * U, .5 * U, '#000', { seg: 24 }).geometry, PX.map(x => [x * U, -.7 * U]), .4 * U), mat: gr, z: 0 }, { geo: spread(k.cyl(1.85 * U, .1 * U, '#000', { seg: 24 }).geometry, PX.map(x => [x * U, -.7 * U]), .9 * U), mat: dg, z: 0 }, { geo: spread(k.box(1.3 * U, 1.1 * U, 2.2 * U, '#000').geometry, seq(-10.16, 5, 5.08).map(x => [x * U, -3.4 * U]), .3 * U), mat: gr, z: 0 }, pin(.62, PX.map(x => [x, -.7]), 1.7, metal('#e6d9a8', .3), .9), ...[-11.7, -4.9, 3.6, 10.4].flatMap(x => [S(k.box(3.4 * U, 1.8 * U, .9 * U, pl('#232527', 1.3)), null, 0, x * U, 5.4 * U), S(k.box(2 * U, 1.5 * U, .5 * U, gr), null, 2.3 * U, x * U, 3.9 * U)])]; fr('audio', [[265.8, 32], [307.8, 32], [349.8, 32], [391.8, 32]], euro(), { zoom: 3.2 }); }
  fr(null, [[8, 8.4], [214, 5.6], [421.7, 8.3], [103, 31.4], [157.3, 28.5], [225.3, 28.7], ...[244.8, 286.8, 328.8, 370.8, 412.8].map(x => [x, 31.6])], phil(3, 1));
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]); unsure(L0(), 'this side', 0, 0, 0, [-1, 0, 0]);
  function L0() { const g = new T.Group(); g.position.set(-(215 + 8) * U, H / 2 * U, -60 * U); scene.add(g); return g; }
}

Guide({ ...CONTENT, build });
}
