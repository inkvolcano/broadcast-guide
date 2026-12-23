/* Yamaha DM3: 3D model and the Guide() call. Texts are in content.js, screens in screens.js.
   Scale: U = 1/55 scene unit per mm. Overall 320 x 140 x 455 mm (W x H x D), Owner's Manual page 16.
   Shape and positions: measured from Yamaha's dimension drawing on that page; print, colors and small parts from Yamaha's photos.
   x = mm from the centre, d = mm from the front edge, h = mm above the underside; the feet lift everything by 4 mm.
   s = mm along the sloping display panel, counted from the bend. */
{
const U = 1 / 55, LIFT = 4, SLOPE = Math.atan2(81, 140), LEAN = Math.atan2(28, 123);
const yOf = h => (h + LIFT) * U, zOf = d => (227.5 - d) * U;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';
const LIT = { green: '#00e070', orange: '#ff9000', blue: '#1f78ff', grey: '#9b9b9b' };

function build(k, model) {
  const DANTE = model != 'standard';
  const T = k.T, scene = k.scene, lin = hex => new T.Color(hex).convertSRGBToLinear();
  scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55));
  const back = new T.DirectionalLight('#ffffff', .75); back.position.set(3, 5, -12); scene.add(back);

  /* ---- materials: colours sampled from the photos, GAIN fits them to the studio light ---- */
  const GAIN = .33, pm = {}, G = 1.25;
  const pl = (hex, g = 1) => pm[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g) });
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
  const pen = (g, x0, y1) => { const X = x => x - x0, Y = y => y1 - y, o = { g,
    fill: (c, a, b, x, y) => { g.fillStyle = c; g.fillRect(X(a), Y(y), x - a, y - b); },
    path: (a, b, x, y, r = 1) => { const p = X(a), q = Y(y), w = x - a, h = y - b; g.beginPath(); g.moveTo(p + r, q); g.arcTo(p + w, q, p + w, q + h, r); g.arcTo(p + w, q + h, p, q + h, r); g.arcTo(p, q + h, p, q, r); g.arcTo(p, q, p + w, q, r); g.closePath(); },
    round: (c, a, b, x, y, r) => { o.path(a, b, x, y, r); g.fillStyle = c; g.fill(); }, box: (c, a, b, x, y, r = 1, w = .35) => { o.path(a, b, x, y, r); g.strokeStyle = c; g.lineWidth = w; g.stroke(); },
    line: (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.stroke(); },
    dot: (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Y(y), r, 0, 7); g.fill(); },
    text: (s, x, y, h, c = '#d6d6d6', al = 'center') => { g.fillStyle = c; g.font = `600 ${h * 1.38}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, X(x), Y(y) + h * .06); } }; return o; };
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
  /* ================= casing: one skin over the side outline, with round corners and the two hand hollows ================= */
  const topH = d => d < 8 ? 45 + 10 * Math.sqrt(1 - ((8 - d) / 8) ** 2) : d < 251 ? 55 : d < 267 ? 55 + 4.63 * ((d - 251) / 16) ** 2 : d < 399 ? 55 + (d - 259) * 81 / 140 : d < 427 ? 136 - (d - 399) * 13 / 28 : Math.max(0, 123 - (d - 427) * 123 / 28);
  const botH = d => d < 15.8 ? 45 * (1 - d / 15.8) : 0;
  const halfW = h => 160 - (h < 10 ? 10 - Math.sqrt(100 - (10 - h) ** 2) : h > 126 ? 10 - Math.sqrt(Math.max(0, 100 - (h - 126) ** 2)) : 0);
  const HOL = [[218.7, 0], [219.6, 9], [225, 12], [262, 31], [269, 33], [300, 33], [306, 31], [313.4, 1], [313.5, 0]];
  const hollow = d => { for (let i = 1; i < HOL.length; i++) if (d >= HOL[i - 1][0] && d <= HOL[i][0]) { const [a, b] = HOL[i - 1], [c, e] = HOL[i]; return b + (e - b) * (d - a) / (c - a); } return 0; };
  const cs = [0, .3, 1, 2, 3.4, 5, 7, 10], stations = [...new Set([0, .15, .5, 1, 2, 3.2, 4.8, 6.4, 8, ...cs.map(h => 15.8 * (1 - h / 45)), ...HOL.map(p => p[0]), 251, 253, 255, 257, 259, 261, 263, 265, 267, ...cs.map(h => 399 - h * 140 / 81), 399, 403, 408, 414, 420.5, 427, ...cs.map(h => 455 - h * 28 / 123)])].sort((a, b) => a - b);
  { const N = 16, rows = stations.map(d => { const hi = topH(d), rec = hollow(d), lo = Math.min(hi, Math.max(botH(d), rec)), side = []; for (let i = 0; i <= N; i++) { const t = i / N, u = (1 - Math.cos(Math.PI * t)) / 2, h = hi + (lo - hi) * u; side.push([halfW(h), h]); } const b = rec || lo; side.push([101, b], [100, rec ? Math.max(0, botH(d)) : lo]); return [...side, ...side.map(([x, h]) => [-x, h]).reverse()].map(([x, h]) => [x * U, yOf(h), zOf(d)]); });
    const pos = []; for (let i = 0; i < rows.length - 1; i++) for (let j = 0, n = rows[0].length; j < n; j++) { const a = rows[i][j], b = rows[i][(j + 1) % n], c = rows[i + 1][j], e = rows[i + 1][(j + 1) % n]; pos.push(...a, ...c, ...b, ...b, ...c, ...e); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshPhongMaterial({ color: lin('#4e4e4e').multiplyScalar(GAIN), specular: '#070707', shininess: 18, side: T.DoubleSide })); m.castShadow = m.receiveShadow = true; scene.add(m); }

  /* the black sheet: one ribbon from the front edge to the top, printed in one go. v = d on the flat part, 259 + s on the slope */
  const lineD = [...stations.filter(d => d <= 399 && d >= 0)], LX = 156.5, V1 = 259 + 161.7;
  const vOf = d => d <= 251 ? d : d >= 267 ? 259 + (d - 259) / Math.cos(SLOPE) : 251 + (d - 251) * 1.078;
  const off = (d, o) => { const e = .4, a = Math.atan2(topH(Math.min(399, d + e)) - topH(Math.max(.01, d - e)), 2 * e); return [d - Math.sin(a) * o, topH(d) + Math.cos(a) * o]; };
  const ribbon = (xa, xb, mat, o) => { const pos = [], uv = [], idx = []; lineD.forEach((d, i) => { const [dd, h] = off(d, o), v = vOf(d) / V1; for (const f of [xa, xb]) { const x = f(topH(d)); pos.push(x * U, yOf(h), zOf(dd)); uv.push((x + LX) / 2 / LX, v); } if (i) { const a = i * 2; idx.push(a - 2, a - 1, a, a - 1, a + 1, a); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); mat.side = T.DoubleSide; const m = new T.Mesh(g, mat); m.receiveShadow = true; scene.add(m); return m; };
  const LIGHT = '#6a6a6a', DARK = '#3b3b3b', LINE = '#ececec', INK = '#e6e6e6';
  const KX = [-117.8, -96.7, -75.6, -54.5, -33.4, -12.3, 8.8, 30], KM = 55.3;
  const SCALE = [[159.9, '10'], [149.7, '5'], [140.1, '0'], [130, '5'], [120.6, '10'], [110.9, '20'], [101.4, '30'], [91.9, '40'], [87.4, '50'], [82.9, '60'], [78.7, '∞']], MINOR = [154.8, 144.9, 135, 125.3, 115.7, 106.1, 96.6];
  const usbMark = (p, x, y, w = 1) => { const { g } = p; p.line(INK, .6 * w, [x - 6 * w, y], [x + 4.6 * w, y]); p.dot(INK, x - 6 * w, y, 1.1 * w); p.line(INK, .5 * w, [x - 3 * w, y], [x - 1 * w, y + 2 * w], [x + 1 * w, y + 2 * w]); p.dot(INK, x + 1.4 * w, y + 2 * w, .75 * w); p.line(INK, .5 * w, [x - 1.6 * w, y], [x + .2 * w, y - 2 * w], [x + 2 * w, y - 2 * w]); p.fill(INK, x + 1.8 * w, y - 2.7 * w, x + 3.2 * w, y - 1.3 * w); p.line(INK, .7 * w, [x + 4.4 * w, y + 1 * w], [x + 6.2 * w, y], [x + 4.4 * w, y - 1 * w], [x + 4.4 * w, y + 1 * w]); };
  const house = (p, x, y, c) => { const { g } = p; p.line(c, .6, [x - 2.6, y + .2], [x, y + 2.4], [x + 2.6, y + .2]); p.fill(c, x - 1.7, y - 2.2, x + 1.7, y + .4); };
  const art = p => {
    p.fill('#262626', -LX, 0, LX, V1);
    const strip = (x0, x1, c) => { p.fill(c, x0, 56, x1, 259 + 13.6); };
    for (let i = 0; i < 8; i++) strip(-128.4 + i * 21.1, -128.4 + (i + 1) * 21.1, i % 2 ? DARK : LIGHT); strip(42.4, 67.9, LIGHT);
    for (let i = 0; i <= 8; i++) p.line(LINE, i % 8 ? .55 : .8, [-128.4 + i * 21.1, 56], [-128.4 + i * 21.1, 272.6]); p.line(LINE, .8, [-128.8, 56], [40.8, 56]);
    p.line(LINE, .8, [42.4, 272.6], [42.4, 56], [67.9, 56], [67.9, 272.6]);
    [...KX, KM].forEach((x, n) => { const f = x - 1.5; SCALE.forEach(([d, t]) => { p.line(INK, .42, [f - 6, d], [f + 5.5, d]); p.text(t, f + 8.4, d, 2.5, INK); }); MINOR.forEach(d => p.line('#bdbdbd', .28, [f - 4.6, d], [f + 4.4, d])); p.text(n < 8 ? n + 1 : 'MAIN', f, 60.4, 3, INK); });
    /* knob and key fields on the right */
    p.round('#eeeeee', 83.2, 203.5, 143.9, 218.6, 1.4); ['TOUCH', 'AND', 'TURN'].forEach((t, i) => p.text(t, 93, 215.3 - i * 4.2, 2.6, '#222222'));
    p.text('FADER BANK', 113.4, 178.8, 2.7, INK); p.box(INK, 83.6, 124.4, 144.1, 176.2, 2.6, .5);
    [['INPUT 1-8', 96.1, 172.7], ['INPUT 9-16', 132.2, 172.7], ['FX/MON', 96.1, 154.8], ['OUTPUT', 132.2, 154.8], ['CUSTOM 1', 96.1, 136.6], ['CUSTOM 2', 132.2, 136.6]].forEach(([t, x, y]) => p.text(t, x, y, 2.4, INK));
    p.line('#8c8c8c', .35, [102.4, 129.7], [107, 129.7]); p.line('#8c8c8c', .35, [121.2, 129.7], [125.8, 129.7]); p.box('#8c8c8c', 107, 127.6, 121.2, 131.8, 1, .35); p.text('DAW', 114.1, 129.7, 2.3, '#a8a8a8');
    p.round('#eeeeee', 83.3, 101, 144, 115.4, 1.4); house(p, 95.6, 108.2, '#222222');
    p.text('USER DEFINED KEYS', 113.7, 96.4, 2.7, INK); p.box(INK, 83.5, 34.4, 144.4, 93.6, 2.6, .5);
    const g = '#8f8f8f'; [['‹', 'BANK/CH', '›', 74.4], ['◀◀', '', '▶▶', 56.4], ['■', '● REC', '▶', 38.4]].forEach(([a, b, c, y], i) => { p.text(a, 96.1, y, 2.5, g); p.text(b, 113.9, y, 2.4, g); p.text(c, 132.2, y, 2.5, g); p.line(g, .3, [102.6, y + 6.2], [125.6, y + 6.2]); p.line(g, .3, [114, y + 6.2], [114, y + 3]); });
    p.line(g, .45, [111.4, 54.8], [111.4, 57.6], [116.8, 57.6], [116.8, 54.8], [112.6, 54.8]);
    /* slope: USB, phones, name */
    const S0 = s => 259 + s; p.box(INK, 113.2, S0(128.4), 143.3, S0(151.4), 2.6, .5); usbMark(p, 128.4, S0(146.7)); p.box(INK, 112.9, S0(70.7), 143.5, S0(125.2), 2.6, .5); p.text('PHONES', 128.3, S0(100.4), 2.9, INK);
    for (let i = 0; i <= 10; i++) { const a = (225 - i * 27) * Math.PI / 180, c = Math.cos(a), q = Math.sin(a), y = S0(85.4); p.line(INK, .4, [132.1 + c * 9.2, y + q * 9.2], [132.1 + c * (i % 10 ? 10.6 : 11.4), y + q * (i % 10 ? 10.6 : 11.4)]); if (i < 10) for (const j of [1, 2]) { const b = a - j * 9 * Math.PI / 180; p.dot(INK, 132.1 + Math.cos(b) * 9.9, y + Math.sin(b) * 9.9, .24); } }
    p.text('0', 121.9, S0(77), 2.5, INK); p.text('10', 141.2, S0(77), 2.5, INK); p.text('LEVEL', 131.4, S0(73.9), 2.7, INK);
    p.text('DIGITAL MIXING CONSOLE', 124.5, S0(30.2), 1.9, INK); { const w = p.g; w.save(); p.text('DM3', 125, S0(25.6), 5.4, '#f0f0f0'); w.restore(); }
  };
  { const ppm = 8, map = tex(2 * LX * ppm, V1 * ppm, g => { g.setTransform(ppm, 0, 0, ppm, 0, 0); art(pen(g, -LX, V1)); });
    ribbon(h => -halfW(h) + 3.5, h => halfW(h) - 3.5, Object.assign(printed(map, .85), { shininess: 20 }), .35);
    const edge = metal('#d0d0d0', .35, .8); ribbon(h => halfW(h) - 3.6, h => halfW(h) - 2.6, edge.clone(), .45); ribbon(h => -halfW(h) + 2.6, h => -halfW(h) + 3.6, edge.clone(), .45); }

  /* ================= faces ================= */
  const top = k.face(scene, 'top', 0, yOf(55.35), 0), P = (x, d) => [x, d - 227.5];
  const panel = k.group(scene, 0, yOf(55), zOf(259)); panel.rotation.x = -(Math.PI / 2 - SLOPE); const PZ = .35 * U;
  const rear = k.group(k.face(scene, 'right', 0, yOf(0), zOf(455))); rear.rotation.x = -LEAN; const R = (x, h) => [x, h * 1.0255];
  const tz = { n: [0, -.25, .97] }, rz = { press: 0, zoom: 5 };

  /* sides: screws, lid seam, air slots */
  const screw = (r, mat = '#1c1c1c') => [S(k.cyl(r * U, .02, metal(mat, .5))), S(k.box(r * 1.25 * U, r * .26 * U, .003, '#000'), pl('#000000'), .02), S(k.box(r * .26 * U, r * 1.25 * U, .003, '#000'), pl('#000000'), .02)];
  for (const side of [1, -1]) { const f = k.face(scene, side > 0 ? 'rear' : 'front'), X = d => side * (d - 227.5), z = 160 * U;
    for (const [d, h] of [[432.6, 44.5], [423, 86], [418.6, 105.5], [389.8, 118], [372, 108.4], [285, 58.4], [222, 44.5], [116.6, 44.5], [10.7, 44.5]]) { const s = new T.Group(); s.add(k.cyl(5 * U, .016, pl('#141414'))); s.add(k.cyl(4 * U, .026, metal('#4b4b4b', .45))); k.put(s, k.cyl(1.7 * U, .003, pl('#000000'), { seg: 6 }), 0, 0, .026); k.put(f, s, X(d) * U, yOf(h), z); }
    const seam = k.box(Math.hypot(64.8, 28.2) * U, .7 * U, .004, pl('#080808')); seam.rotation.z = side * Math.atan2(89.8 - 118, 433.8 - 369); k.put(f, seam, X(401.4) * U, yOf(103.9), z);
    const g = new T.Group(), ARMS = [[[-305, 119], [-270, 142], [-200, 172], [-90, 187], [10, 172], [90, 132], [145, 82], [170, 39], [190, 67], [198, 107], [160, 172], [80, 217], [-80, 244], [-200, 222], [-270, 187]], [[-138, 294], [-50, 287], [50, 272], [130, 242], [197, 204], [190, 272], [110, 317], [10, 335], [-80, 322]]];   // traced from the drawing, 16.4 px per mm
    for (const arm of ARMS) for (let n = 0; n < 3; n++) { const c = Math.cos(n * Math.PI * 2 / 3), q = Math.sin(n * Math.PI * 2 / 3); g.add(k.plate(arm.map(([x, y]) => [-side * (x * c - y * q) / 16.4 * U, (x * q + y * c) / 16.4 * U]), .005, pl('#020202'), 0)); }
    k.put(f, g, X(371.6) * U, yOf(52.5), z); k.part('vent', g, { press: 0, zoom: 6 }); }
  for (const x of [-119, 119]) for (const d of [34, 422]) { const m = lathe([[0, 4], [2.6, 3.7], [4.4, 2.4], [5, 0]], pl('#141414')); k.put(k.face(scene, 'bottom', x * U, yOf(0), zOf(d)), m, 0, 0, 0); }

  /* ================= keys: a lit cap with dark print, about 1.3 mm proud ================= */
  const lamps = [];
  const legend = (w, h, t) => tex(w * 30, h * 30, (g, W, H) => { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(W / 2, H * .24, W * .16, H * .09, 0, 0, 7); g.fill(); g.fillStyle = '#1d1d1d'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (t == '·') g.fillRect(W / 2 - H * .13, H * .5, H * .26, H * .2); else { g.font = `600 ${Math.min(H * .5, W * .42)}px Arial,sans-serif`; g.fillText(t, W / 2, H * .55, W * .8); } });
  const keys = (id, pts, w, h, label, colour, o = {}) => { o = { ...tz, ...o };
    const cap = k.rbox(w * U, h * U, 1.4 * U, 1.3 * U, '#fff', .5 * U).geometry, M4 = new T.Matrix4();
    many(top, id, pts, [S(k.rbox((w + 1.4) * U, (h + 1.4) * U, .006, 1.7 * U, pl('#050505'), .001))], o);
    const m = new T.InstancedMesh(cap, new T.MeshPhongMaterial({ specular: '#222222', shininess: 40, color: new T.Color(1, 1, 1).multiplyScalar(GAIN) }), pts.length), g = new T.Group();
    pts.forEach(([x, y], i) => { M4.makeTranslation((x - pts[0][0]) * U, (y - pts[0][1]) * U, 0); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(1, 1, 1)); }); m.castShadow = m.receiveShadow = true; g.add(m); k.put(top, g, pts[0][0] * U, pts[0][1] * U, 0); k.part(id, g, { press: 1, ...o });
    const names = [].concat(label), uniq = [...new Set(names)]; for (const t of uniq) many(top, id, pts.filter((_, i) => names[i % names.length] == t), [inked(w - 1, h - .8, legend(w - 1, h - .8, t), 1.45)], o);
    const paint = st => { pts.forEach((_, i) => { const c = colour(i, st) || 'grey'; m.setColorAt(i, lin(LIT[c]).multiplyScalar(c == 'grey' ? .95 : 1.25)); }); m.instanceColor.needsUpdate = true; }; paint({}); lamps.push(paint); };
  k.screens.push(s => lamps.forEach(f => f(s)));
  const row = (xs, d) => xs.map(x => P(x, d)), ALL = [...KX, KM];
  keys('sel', row(KX, 238.8), 11.2, 9.8, 'SEL', (i, s) => (s.sel ?? 0) == i ? 'green' : 'grey', { zoom: 4 }); keys('mainkeys', row([KM], 238.8), 11.2, 9.8, 'SEL', (i, s) => s.sel == 8 ? 'green' : 'grey', { zoom: 4 });
  keys('cue', row(KX, 220.7), 7.3, 7.3, 'CUE', (i, s) => s.cue?.[i] ? 'orange' : 'grey', { zoom: 4 }); keys('mainkeys', row([KM], 220.7), 7.3, 7.3, 'CUE', (i, s) => s.cue?.[8] ? 'orange' : 'grey', { zoom: 4 });
  keys('on', row(KX, 204.7), 11.2, 7.3, 'ON', (i, s) => s.off?.[i] ? 'grey' : 'orange', { zoom: 4 }); keys('mainkeys', row([KM], 204.7), 11.2, 7.3, 'ON', (i, s) => s.off?.[8] ? 'grey' : 'orange', { zoom: 4 });
  { const b = [[96.1, 165.8], [132.2, 165.8], [96.1, 147.7], [132.2, 147.7], [96.1, 129.7], [132.2, 129.7]].map(p => P(...p)); keys('faderbank', b.slice(0, 4), 11.2, 7.3, '·', (i, s) => (s.bank ?? 0) == i ? 'green' : 'grey', { zoom: 4.5 }); keys('custom', b.slice(4), 11.2, 7.3, '·', (i, s) => s.bank == i + 4 ? 'green' : 'grey', { zoom: 4.5 }); }
  keys('home', [P(114.1, 108.2)], 11.2, 7.3, '·', () => 'blue', { zoom: 4 });
  keys('udk', [[96.1, 80.6], [132.2, 80.6], [96.1, 62.6], [132.2, 62.6], [96.1, 44.6], [132.2, 44.6]].map(p => P(...p)), 11.2, 7.3, ['1', '2', '3', '4', '5', '6'], () => 'orange', { zoom: 4.5 });

  /* ================= faders and knobs ================= */
  many(top, null, ALL.map(x => P(x - 1.5, 119.5)), [S(k.rbox(3.2 * U, 94.2 * U, .006, 1.2 * U, pl('#020202'), .001))]);
  const capL = (hex, line) => { const half = [[12.2, 1.2], [13.5, 7.6], [13.1, 9.4], [11.6, 9.7], [9.4, 7.6], [6.6, 5.6], [3.6, 5.2], [1.6, 6.3], [.7, 7]], prof = [...half, ...half.map(([a, b]) => [-a, b]).reverse()], mat = metal(hex, .42, .3);
    const g = k.plate(prof.map(([a, b]) => [a * U, b * U]), 11.6 * U, mat, .5 * U).geometry; g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); g.computeBoundingBox(); const bb = g.boundingBox; g.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, 0);
    return [{ geo: g, mat }, { geo: k.box(11.7 * U, .9 * U, .3 * U, '#000').geometry, mat: new T.MeshBasicMaterial({ color: line, toneMapped: false }), z: 6.95 * U, ink: 1 }]; };
  { const f0 = 140.1, g = new T.Group(); many(top, 'fader', KX.map(x => P(x - 1.5, f0)), capL('#a2a2a2', '#141414'), { zoom: 5, press: 0, ...tz }); many(top, 'mainfader', [P(KM - 1.5, f0)], capL('#c02c28', '#f4f4f4'), { zoom: 5, press: 0, ...tz }); }
  const ribs = (r0, r1, h0, h1, n, a, mat) => { const m = k.plate(scal(r0, n, a), (h1 - h0) * U, mat, .4 * U), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / ((h1 - h0) * U), s = 1 + (r1 / r0 - 1) * t; p.setX(i, p.getX(i) * s); p.setY(i, p.getY(i) * s); } m.geometry.computeVertexNormals(); return S(m, null, h0 * U); };
  { const c = metal('#a8a8a8', .3, .85); many(top, 'touchturn', [P(114.1, 220.7 - 9.6)].map(([x, y]) => [x, y]), [S(lathe([[0, 0], [8.9, 0], [8.9, .9], [7.7, 2.6], [7.2, 3.4], [0, 3.4]], c)), ribs(7.1, 5.2, 3, 18.6, 14, .8, c), S(lathe([[4.6, 18.2], [4.4, 19], [0, 19.2]], metal('#b8b8b8', .3, .8)))], { turn: 1, press: 0, zoom: 4, ...tz }); }
  { const b = pl('#1a1a1a', 1.2); many(panel, 'level', [[132.1, 85.4]], [S(lathe([[0, 0], [8.2, 0], [8.2, .9], [7, 2.6], [0, 2.6]], b)), ribs(6.7, 5, 2.2, 17.4, 16, .8, b), S(k.cyl(4.9 * U, .8 * U, pl('#f2f2f2', 1.6)), null, 17.3 * U), S(k.box(.8 * U, 4.6 * U, .1 * U, pl('#0a0a0a')), null, 18.1 * U, -.9 * U, -1.5 * U)], { z: PZ, turn: 1, press: 0, zoom: 4, n: [0, 0, 1] });
    const m = metal('#d6d6d2', .25); many(panel, 'phones', [[128.7, 111]], [S(k.cyl(7 * U, 2.2 * U, m, { seg: 6 })), S(k.ring(5.4 * U, 3.3 * U, 6.4 * U, m)), S(k.cyl(3.3 * U, 2.4 * U, pl('#000000')))], { z: PZ, press: 0, zoom: 4, n: [0, 0, 1] });
    many(panel, 'usb', [[129.5, 138]], [S(k.frame(14.6 * U, 7.2 * U, .05, .8 * U, .4 * U, metal('#b9b9b9'))), S(k.box(13 * U, 5.6 * U, .006, pl('#000000'))), S(k.box(11 * U, 1.8 * U, .035, pl('#151515')), null, 0, 0, 1.2 * U)], { z: PZ, press: 0, zoom: 4, n: [0, 0, 1] }); }

  /* ================= touchscreen ================= */
  { const g = new T.Group(); g.add(k.rbox(221.3 * U, 137.1 * U, .014, 5 * U, pl('#0b0b0b'), .002)); k.put(g, k.rbox(219.6 * U, 135.4 * U, .008, 4.4 * U, pl('#191919'), .001), 0, 0, .012);
    const c = k.screen(198.4 * U, 115.6 * U, 1536, (x, W, H, s) => { x.setTransform(W / 1024, 0, 0, H / 600, 0, 0); SCREEN.paint(x, s.scr ? s : SCREEN.start()); }); k.put(g, c, 0, -1.5 * U, .022); redraw.push(() => k.screens.forEach(f => f({})));
    k.put(panel, g, -30.3 * U, 82.1 * U, PZ); k.part('screen', g, { press: 0, zoom: 7, n: [0, 0, 1], az: 0, el: 0 }); }

  /* ================= rear ================= */
  const RH = 126.1; { const w = 2 * (160 - 2.6), rr = k.rbox(w * U, (RH - 4) * U, .008, 9 * U, metal('#a0a0a0', .4, .7), .002); k.put(rear, rr, 0, (RH / 2 + .2) * U, -.001); k.put(rear, k.rbox((w - 1.8) * U, (RH - 5.8) * U, .01, 8.2 * U, pl('#1f1f1f'), .001), 0, (RH / 2 + .2) * U, .003); }
  const OX = [-134.9, -110.4, -85.9, -61.3], IX = [-36.8, -12.3, 12.2, 36.7, 61.3, 85.8, 110.3, 134.8], ZB = .013;
  sheet(rear, -152, 3, 152, 124, 9, p => { const y = h => h * 1.0255; p.fill('#1f1f1f', -160, 0, 160, 130);
    const lab = (x, h, t, inv) => { p.fill(inv ? '#e8e8e8' : '#1f1f1f', x - 11, y(h - 2), x + 11.5, y(h + 2)); p.text(t, x + 10, y(h), 3.2, inv ? '#111111' : INK, 'right'); };
    p.box(INK, -147.4, y(50.2), -49.3, y(116.2), 2, .5); p.box(INK, -49.3, y(50.2), 147.4, y(116.2), 2, .5);
    p.fill('#1f1f1f', -103, y(114.6), -68, y(120)); p.round('#e8e8e8', -103, y(115.6), -81, y(120), .6); p.text('OMNI OUT', -92, y(117.8), 3, '#111111'); p.text('+4dBu', -80, y(117.8), 3, INK, 'left'); p.fill('#1f1f1f', 40, y(114.6), 60, y(120)); p.box(INK, 40.6, y(115.7), 58.6, y(120), .6, .4); p.text('INPUT', 49.6, y(117.8), 3, INK);
    [[4, 3, 2, 1], ['8(R)', '7(L)', 6, 5]].forEach((r, j) => r.forEach((t, i) => { const h = j ? 80.6 : 112.9; p.round('#dedede', OX[i] - 11, y(h - 1.9), OX[i] + 11.4, y(h + 1.9), .5); p.text(t, OX[i] + 10, y(h), 3.2, '#111111', 'right'); p.line('#dedede', .4, [OX[i] + 11.4, y(h)], [OX[i] + 11.4, y(h - 13)]); }));
    IX.forEach((x, i) => { for (const [h, t] of [[112.9, 8 - i], [80.6, 16 - i]]) { p.text(t, x + 9.2, y(h), 3.2, INK); p.line(INK, .4, [x - 10.6, y(h - 12)], [x - 10.6, y(h + 1.9)], [x + 11.6, y(h + 1.9)], [x + 11.6, y(h - 12)]); } });
    p.line('#3a3a3a', .6, [-152, y(48)], [152, y(48)]); p.line('#0f0f0f', .5, [-152, y(46.6)], [152, y(46.6)]);
    p.text('DC INPUT', -110.4, y(38.6), 2.8, INK); p.text('1P:GND', -110.4, y(8.8), 2.8, INK); p.text('4P:+24V ⎓', -109, y(5.4), 2.8, INK); p.box(INK, -145.3, y(20.6), -128.5, y(44.4), 1.6, .5); p.line(INK, .5, [-148.4, y(35.8)], [-148.4, y(38.6)]); { p.g.strokeStyle = INK; p.g.lineWidth = .4; p.g.beginPath(); p.g.arc(-148.4 + 152, 124 - y(29.1), 1.2, -.9, 4); p.g.stroke(); p.line(INK, .4, [-148.4, y(29.2)], [-148.4, y(30.8)]); }
    p.box(INK, 85.6, y(8), 102.7, y(39), 1.8, .5); ['USB', 'TO', 'HOST'].forEach((t, i) => { p.fill('#1f1f1f', 90, y(35.4 - i * 3.6), 98, y(39.6 - i * 3.6)); p.text(t, 94, y(37.2 - i * 3.7), 2.8, INK); });
    p.box(INK, 109.6, y(8), 131.9, y(39), 1.8, .5); p.fill('#1f1f1f', 114, y(36), 127, y(41)); for (const q of [116.5, 120.5, 124.5]) p.fill(INK, q - 1.3, y(35.3), q + 1.3, y(37.3)); p.fill(INK, 119.2, y(39), 121.8, y(41)); p.line(INK, .4, [116.5, y(37.3)], [116.5, y(38.2)], [124.5, y(38.2)], [124.5, y(37.3)]); p.line(INK, .4, [120.5, y(37.3)], [120.5, y(39)]);
    if (DANTE) { p.round('#161616', 6.4, y(8.2), 78.6, y(43.3), 2); p.text('PRIMARY', 36.5, y(41), 2.8, INK); p.text('SECONDARY', 63.5, y(41), 2.8, INK); for (const x of [36.5, 63.5]) { p.text('LINK/', x - 10.5, y(38.2), 2.1, INK); p.text('ACT', x - 11, y(35.9), 2.1, INK); p.text('1G', x + 10.6, y(37), 2.2, INK); } p.text('Dante', 16, y(12), 4, INK); }
  }, { z: ZB, g: 1.1 });
  const Z = ZB + .001, nick = '#776f64', rs = 10.6;
  const xlr = o => { const m = o.male ? metal(nick, .35) : pl('#141414', G), l = [S(k.ring(rs * U, rs * .86 * U, 1.8 * U, m)), S(k.ring(rs * .87 * U, rs * .78 * U, (o.male ? 1 : 2.4) * U, o.male ? metal('#6e685e', .4) : pl('#2a2a2a', G))), S(k.cyl(rs * .79 * U, .4 * U, pl('#0c0c0c', G)))]; if (!o.male) l.push(S(k.cyl(rs * .66 * U, 1.9 * U, pl(o.combo ? '#191919' : '#232323', G))));
    const pins = (o.four ? [[-.32, .28], [.36, .34], [-.1, -.32], [.26, -.22]] : [[-.36, .12], [.36, .12], [0, -.36]]).map(([x, y]) => { const m = k.cyl(rs * (o.male ? .085 : .1) * U, (o.male ? 2.6 : .1) * U, '#000', { seg: 14 }); m.geometry.translate(x * rs * .85 * U, (o.male ? -y : y) * rs * .85 * U * (o.male && !o.four ? 1 : 1) * (o.four ? -1 : 1) * (o.male && !o.four ? -1 : 1), (o.male ? .4 : 1.95) * U); return m.geometry; });
    l.push({ geo: join(pins), mat: o.male ? metal('#d8a94e', .3) : pl('#000000') }); if (o.combo) { l.push(S(k.ring(4.3 * U, 3.3 * U, 2.3 * U, pl('#3c3c3c')))); l.push(S(k.cyl(3.3 * U, 2.02 * U, pl('#000000')))); }
    if (!o.male) { l.push(S(k.rbox(10 * U, 5.2 * U, 2.6 * U, 1.4 * U, metal('#a59e92', .35), .3 * U), null, 0, 0, 14.6 * U)); l.push(S(k.box(5 * U, 4 * U, 2.2 * U, metal('#958e82', .35)), null, 0, 0, 10.8 * U)); } return l; };
  const outP = [99, 67].flatMap(h => OX.map(x => [x, h])), inP = [...IX.map(x => [x, 99]), ...IX.slice(4).map(x => [x, 67])], coP = IX.slice(0, 4).map(x => [x, 67]), o9 = { ...rz, z: Z };
  many(rear, 'omni', outP.map(p => R(...p)), xlr({ male: 1 }), o9); many(rear, 'input', inP.map(p => R(...p)), xlr({}), o9); many(rear, 'combo', coP.map(p => R(...p)), xlr({ combo: 1 }), o9);
  many(rear, null, [...outP, ...inP, ...coP].flatMap(([x, h]) => [[x - 9.9, h + 9.8], [x + 9.9, h - 9.7]]).map(p => R(...p)), screw(2.6), { z: Z });
  many(rear, null, [[-125, 117.2], [0, 117.2], [125, 117.2], [-153.4, 102.2], [153.4, 102.2], [-153.4, 61.6], [153.4, 61.6], [-151, 22.6], [151, 22.6], [-126.2, 6.3], [0, 6.3], [106.8, 6.3]].map(p => R(...p)), screw(3.3), { z: Z });
  many(rear, null, [[-138, 14.5], [-45.1, 14.5], [140.9, 14.5]].map(p => R(...p)), [S(k.ring(4.2 * U, 3.3 * U, .012, metal('#a8a8a8', .5))), ...screw(2.9)], { z: Z });
  many(rear, null, [...[61.3, 85.8, 110.3, 134.8].flatMap(x => [[x, 84], [x, 51.7]]), [85.8, 117.9], [110.3, 117.9], [134.8, 117.9]].map(p => R(...p)), [S(k.rbox(13 * U, 1.7 * U, .004, .8 * U, pl('#000000'), 0))], { z: Z });
  { const c = R(-136.9, 32.5), g = new T.Group(); g.add(k.frame(13.8 * U, 19.8 * U, .03, 1.6 * U, 1 * U, pl('#0d0d0d', 1.4))); const r = k.plate([[-8, 0], [8, 0], [8, 1.2], [.6, 1.6], [-8, 4]].map(p => p.map(v => v * U)), 9.6 * U, pl('#333333', 1.4), .3 * U); r.geometry.rotateX(Math.PI / 2); r.geometry.rotateZ(Math.PI / 2); r.geometry.computeBoundingBox(); const b = r.geometry.boundingBox; r.geometry.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0); g.add(r); k.put(g, k.cyl(.7 * U, .002, pl('#ffffff', 2)), 0, 5 * U, 1.4 * U); k.put(rear, g, c[0] * U, c[1] * U, Z); k.part('power', g, { press: 1, zoom: 4.5 }); }
  { const c = R(-110.4, 22.5); many(rear, 'dc', [c], [S(k.plate(Array.from({ length: 48 }, (_, i) => { const t = i / 48 * Math.PI * 2, e = Math.pow(Math.max(0, Math.cos(t - 2.36)), 30) + Math.pow(Math.max(0, Math.cos(t + .78)), 30), q = 11.6 + 5.6 * e; return [Math.cos(t) * q * U, Math.sin(t) * q * U]; }), .34 * U, metal('#7f786e', .4), .1 * U)), ...xlr({ male: 1, four: 1 })], o9); many(rear, null, [[c[0] - 10.4, c[1] + 10.4], [c[0] + 10.4, c[1] - 10.4]], screw(2.6), { z: Z + .34 * U }); }
  if (DANTE) { const m = metal(nick, .35); many(rear, 'dante', [36.5, 63.5].map(x => R(x, 22.2)), [S(k.ring(11.2 * U, 9.4 * U, 1.8 * U, m)), S(k.cyl(9.4 * U, .5 * U, pl('#0a0a0a', G))), S(k.frame(13.6 * U, 11.6 * U, 1.8 * U, 1.2 * U, .6 * U, metal('#9a948a', .4))), S(k.box(11.4 * U, 9.4 * U, .7 * U, pl('#000000'))), S(k.box(8 * U, 1.5 * U, .9 * U, metal('#d9b45a')), null, 0, 0, 3.2 * U), S(k.rbox(10 * U, 5 * U, 2.6 * U, 1.4 * U, metal('#a59e92', .35), .3 * U), null, 0, 0, 14 * U), S(k.box(5.4 * U, 4 * U, 2.2 * U, metal('#958e82', .35)), null, 0, 0, 10.6 * U)], o9);
    many(rear, null, [36.5, 63.5].flatMap(x => [[x - 9.9, 31.8], [x + 9.9, 12.5]]).map(p => R(...p)), screw(2.4), { z: Z }); many(rear, 'dante', [36.5, 63.5].flatMap(x => [[x - 7, 36.2], [x + 7, 36.2]]).map(p => R(...p)), [S(k.cyl(1.1 * U, .006, pl('#d8d8d0', 1.4)))], o9); }
  { const m = metal('#b9b9b9', .35), c = R(94, 15.7); many(rear, 'usbhost', [c], [S(k.plate([[-5.9, -5], [5.9, -5], [5.9, 2.4], [3.6, 5.2], [-3.6, 5.2], [-5.9, 2.4]].map(p => p.map(v => v * U)), 1.4 * U, m, .1 * U)), S(k.plate([[-4.6, -3.8], [4.6, -3.8], [4.6, 2], [3, 4], [-3, 4], [-4.6, 2]].map(p => p.map(v => v * U)), .1 * U, pl('#000000'), 0), null, 1.4 * U), S(k.box(5.6 * U, 3 * U, .3 * U, pl('#d8d8d8')), null, 1.45 * U)], o9); many(rear, null, [R(94, 24.4)], screw(3.2), { z: Z });
    many(rear, 'network', [R(120.5, 16.8)], [S(k.frame(17.6 * U, 15.6 * U, 1.4 * U, 1.6 * U, .4 * U, m)), S(k.box(14.6 * U, 12.6 * U, .3 * U, pl('#000000'))), S(k.box(10 * U, 1.4 * U, .8 * U, metal('#d9b45a')), null, 0, 0, 4.4 * U), S(k.box(3.8 * U, .9 * U, 1.42 * U, pl('#23231f')), null, 0, 0, -6 * U)], o9); }

  /* labels on parts whose shape no Yamaha source confirms; each shows only when you look straight at that side */
  unsure(scene, 'inside of the hand hollow', 0, -.05, zOf(266), [0, -1, 0], 2.2);
  // the working screens must show the same model
  k.screens.push(s => { if (s && s.scr && s.model != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); });
}

Guide({ ...CONTENT, build });
}
