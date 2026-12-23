/* Yamaha MGX16V, MGX16, MGX12V and MGX12: 3D models and the Guide() call. Texts are in content.js, screens in screens.js.
   Shape and positions: measured from Yamaha's dimension drawings (User Guide pages 215 and 216) and Yamaha's product photos;
   print, colors and small parts from the photos.
   x = mm from the centre, d = mm from the front edge, h = mm above the table. U = scene units per mm, set per model. */
{
const SIZE = { mgx16v: 54, mgx16: 54, mgx12v: 48, mgx12: 48 };
let U = 1 / 54;
const LIT = { green: '#22d878', red: '#ff6a58', white: '#cfd3d6', yellow: '#ffd23a' };
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  U = 1 / SIZE[model];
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
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }  const lamps = []; k.screens.push(s => lamps.forEach(f => f(s && s.scr ? s : SCREEN.start(model))));
  const stl = (hex, spec = '#2a2a2a', sh = 30, g = 1) => new T.MeshPhongMaterial({ color: lin(hex).multiplyScalar(GAIN * g), specular: spec, shininess: sh, side: T.DoubleSide });
  const screw = (r, mat = '#1c1c1c') => [S(k.cyl(r * U, .02, metal(mat, .5))), S(k.box(r * 1.25 * U, r * .28 * U, .003, '#000'), pl('#000000'), .02), S(k.box(r * .28 * U, r * 1.25 * U, .003, '#000'), pl('#000000'), .02)];
  /* ================= keys: rubber caps with a print; the cap can light up ================= */
  const keys = (face, id, pts, w, h, r, label, colour, ink, o = {}) => { o = { press: 1, zoom: 3.6, ...o }; const D = o.up || 2, z0 = o.z || 0, mm = pts.map(([x, y]) => [x, y]);
    many(face, id, mm, [S(k.rbox((w + 1.8) * U, (h + 1.8) * U, .7 * U, (r + .9) * U, o.ring ? pl(o.ring) : pl('#0c0c0c'), .001))], { ...o, z: z0 });
    const geo = k.rbox(w * U, h * U, D * U, r * U, '#fff', .5 * U).geometry, M4 = new T.Matrix4(), m = new T.InstancedMesh(geo, new T.MeshPhongMaterial({ specular: '#000000', shininess: 35, color: new T.Color(1, 1, 1).multiplyScalar(GAIN) }), pts.length), g = new T.Group();
    pts.forEach(([x, y], i) => { M4.makeTranslation((x - pts[0][0]) * U, (y - pts[0][1]) * U, 0); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(1, 1, 1)); }); m.castShadow = m.receiveShadow = true; g.add(m); k.put(face, g, pts[0][0] * U, pts[0][1] * U, z0); k.part(id, g, o);
    const names = pts.map((_, i) => [].concat(label)[i % [].concat(label).length]); for (const t of new Set(names)) if (t) many(face, id, mm.filter((_, i) => names[i] == t), [inked(w - .6, h - .6, tex((w - .6) * 24, (h - .6) * 24, (g, W, H) => { g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = t.split('\n'), z = Math.min(H * (L.length > 1 ? .36 : .5), W * (t.length > 4 ? .24 : .4)); if (typeof ICON[t] == 'function') return ICON[t](g, W, H); g.font = `600 ${z}px Arial,sans-serif`; L.forEach((q, i) => g.fillText(q, W / 2, H / 2 + (i - (L.length - 1) / 2) * z * 1.05, W * .9)); }), D + .15)], { ...o, z: z0 });
    const paint = st => { pts.forEach((_, i) => { const c = (typeof colour == 'function' ? colour(i, st) : colour) || 'grey'; m.setColorAt(i, lin(LIT[c]).multiplyScalar(c == 'dark' || c == 'grey' || c == 'dim' ? 1 : 1.35)); }); m.instanceColor.needsUpdate = true; }; paint(SCREEN.start(model)); lamps.push(paint); };
  const ICON = { lib: (g, W, H) => { g.strokeStyle = g.fillStyle = '#e8e8e8'; g.lineWidth = H * .05; const a = H * .42; g.strokeRect(W / 2 - a * .35, H / 2 - a * .35, a, a); g.strokeRect(W / 2 - a * .65, H / 2 - a * .65, a, a); g.beginPath(); for (let i = 0; i < 10; i++) { const t = -Math.PI / 2 + i * Math.PI / 5, q = a * (i % 2 ? .13 : .34); g.lineTo(W / 2 + a * .15 + Math.cos(t) * q, H / 2 + a * .15 + Math.sin(t) * q); } g.fill(); },
    home: (g, W, H) => { g.fillStyle = '#e8e8e8'; const a = H * .3; g.beginPath(); g.moveTo(W / 2 - a, H / 2); g.lineTo(W / 2, H / 2 - a); g.lineTo(W / 2 + a, H / 2); g.closePath(); g.fill(); g.fillRect(W / 2 - a * .68, H / 2, a * 1.36, a * .85); g.clearRect(W / 2 - a * .2, H / 2 + a * .3, a * .4, a * .6); },
    menu: (g, W, H) => { g.fillStyle = '#e8e8e8'; const a = H * .1; for (const y of [-2, 0, 2]) { g.fillRect(W / 2 - a * 3.4, H / 2 + y * a - a * .5, a * 1.6, a); g.fillRect(W / 2 - a * 1.2, H / 2 + y * a - a * .5, a * 4.4, a); } } };
  const scal2 = (r0, r1, h0, h1, n, a, mat) => { const m = k.plate(scal(r0, n, a), (h1 - h0) * U, mat, .4 * U), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / ((h1 - h0) * U), s = 1 + (r1 / r0 - 1) * t; p.setX(i, p.getX(i) * s); p.setY(i, p.getY(i) * s); } m.geometry.computeVertexNormals(); return S(m, null, h0 * U); };
  const knob = (r, h, col, cap) => { const b = pl(col, 1.2), l = [S(lathe([[0, 0], [r * 1.12, 0], [r * 1.12, .9], [r, 2.4], [0, 2.4]], b)), scal2(r * .98, r * .74, 2, h, 14, .7, b)]; if (cap) l.push(S(k.cyl(r * .72 * U, .7 * U, pl('#f2f2f2', 1.6)), null, h * U), S(k.box(.8 * U, r * .7 * U, .1 * U, pl('#0a0a0a')), null, (h + .75) * U, -r * .13 * U, -r * .3 * U)); else l.push(S(k.cyl(r * .5 * U, .5 * U, pl('#2a2a2a', 1.2)), null, h * U)); return l; };
  const jackL = () => { const m = metal('#d6d6d2', .25); return [S(k.cyl(6.6 * U, 2.2 * U, m, { seg: 6 })), S(k.ring(5.2 * U, 3.2 * U, 6 * U, m)), S(k.cyl(3.2 * U, 2.4 * U, pl('#000000')))]; };
  const usbA = () => [S(k.frame(14.6 * U, 7.2 * U, .8 * U, .8 * U, .4 * U, metal('#b9b9b9'))), S(k.box(13 * U, 5.6 * U, .1 * U, pl('#000000'))), S(k.box(11 * U, 1.8 * U, .5 * U, pl('#d9d9d9')), null, 0, 0, 1.2 * U)];
  /* connectors on the rear */
  const nick = '#776f64', rs = 10.6, join9 = xs => join(xs);
  const xlrM = () => { const m = pl('#101010', G), pins = [[-.36, .12], [.36, .12], [0, -.36]].map(([x, y]) => { const q = k.cyl(1 * U, 3 * U, '#000', { seg: 12 }); q.geometry.translate(x * 9 * U, y * 9 * U, .4 * U); return q.geometry; });
    return [S(k.ring(rs * U, 9 * U, 2.6 * U, m)), S(k.ring(9.1 * U, 8.2 * U, 1.6 * U, metal('#5c574f', .5))), S(k.cyl(8.3 * U, .4 * U, pl('#0b0b0b', G))), { geo: join9(pins), mat: metal('#d8a94e', .3) }]; };
  const combo = () => { const hole = [[-4.6, 1.6], [4.6, 1.6], [0, -5]].map(([x, y]) => { const q = k.cyl(1 * U, .1 * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, 2.6 * U); return q.geometry; });
    return [S(k.ring(rs * U, 9 * U, 3 * U, pl('#101010', G))), S(k.ring(9.1 * U, 8.3 * U, 1.8 * U, metal('#4a4640', .5))), S(k.cyl(8.4 * U, .4 * U, pl('#090909', G))), S(k.cyl(7.4 * U, 2.6 * U, pl('#1b1b1b', G))), { geo: join9(hole), mat: pl('#000000') }, S(k.ring(4.1 * U, 3.2 * U, 3 * U, pl('#2c2c2c', G))), S(k.cyl(3.2 * U, 2.7 * U, pl('#000000'))), S(k.rbox(10.4 * U, 5.4 * U, 3.2 * U, 1.6 * U, metal('#c4bfb4', .3), .3 * U), null, 0, 0, 11 * U)]; };
  const rca = c => [S(k.cyl(5 * U, 1.4 * U, metal('#b9b9b9', .35), { seg: 6 })), S(k.ring(4.2 * U, 2.6 * U, 6.5 * U, metal('#c9c9c9', .3))), S(k.ring(2.7 * U, 1.3 * U, 6.2 * U, pl(c, 1.4))), S(k.cyl(1.3 * U, 5 * U, pl('#0a0a0a')))];
  /* fan: slots between rings, round a middle disc */
  const fan = (f, x, y, z, R0) => many(f, 'vent', [[x, y]], [[.98, .82], [.76, .62], [.56, .42]].flatMap(([a, b], n) => Array.from({ length: 4 }, (_, i) => { const s = new T.Shape(), g0 = n == 0 ? .16 : .13, t = i * Math.PI / 2 + Math.PI / 4 * (n == 0 ? 0 : 0) + g0, e = (i + 1) * Math.PI / 2 - g0; s.absarc(0, 0, R0 * a * U, t, e, false); s.absarc(0, 0, R0 * b * U, e, t, true); return S(new T.Mesh(new T.ExtrudeGeometry(s, { depth: .3 * U, bevelEnabled: false, curveSegments: 16 }), pl('#000000'))); })), { z, press: 0, zoom: 5 });
  const BIG = /16/.test(model), VID = /v$/.test(model), HW = BIG ? 209.5 : 167.5, IW = HW - 3, NS = BIG ? 16 : 12;
  const yOf = h => h * U, zOf = d => (160 - d) * U;
  const PX = BIG ? [992.5, 3.902, 1289] : [661.5, 3.788, 1816], X = p => (p - PX[0]) / PX[1], DD = p => (PX[2] - p) / PX[1];
  const W1 = '#e2e4e5', LN = '#c3c7c9', BLUE = '#1e88ff', o4 = { zoom: 3 };
  const topM = stl('#36383a', '#050505', 8), cheek = stl('#2a2c2e', '#0c0c0c', 14);

  /* ================= body: the bent top plate between the side plates ================= */
  const ext = (pts, mat, x0, x1, holes) => { const m = k.plate(pts.map(([d, h]) => [-(160 - d) * U, yOf(h)]), (x1 - x0) * U, mat, 0); m.geometry.rotateY(Math.PI / 2); const g = m.geometry; g.computeBoundingBox(); g.translate((x0 + x1) / 2 * U - (g.boundingBox.min.x + g.boundingBox.max.x) / 2, 0, 0); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const arc = (cx, cy, r, a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
  const crv = (p, c, q, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * p[0] + 2 * u * t * c[0] + t * t * q[0], u * u * p[1] + 2 * u * t * c[1] + t * t * q[1]]; });
  const TOP = e => [[5 + e, 3 + e], [.2 + e, 37.4], ...crv([.2 + e, 37.4], [.6 + e, 46.2 - e], [10.2, 47.3 - e]), [172, 66.8 - e], [185.6, 77.2 - e], [297.6, 90.9 - e], ...crv([297.6, 90.9 - e], [307 - e, 92 - e], [308.4 - e, 80.9]), [317.8 - e, 3.3 + e]];
  /* one skin round the whole body: rounded bottom corners, and the recess in both sides */
  { const P = TOP(0), up = d => { for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i]; if (i > 1 && d >= a - 1e-6 && d <= c + 1e-6 && c > a) return b + (e - b) * (d - a) / (c - a); } return d < 10 ? 37.4 : 80.9; }, lowF = d => d < 5 ? 37.4 - (d - .2) / 4.8 * 34.4 : 3, topR = d => d > 308.4 ? 80.9 - (d - 308.4) / 9.4 * 77.6 : up(d);
    const inRec = (d, h) => h < 19.5 && d > 29.5 && d < 272.3 && (d >= 39.2 ? h < 19.5 && (d <= 256 || h < 19.5 - (d - 256) * .99) : h < (d < 31 ? 3 + (d - 29.5) * 7.6 : 14.5 + (d - 31) * .61)), RR = 11;
    const half = (d, h) => { const b = HW - (inRec(d, h) ? 2.4 : 0), q = 3 + RR - h; return q > 0 ? b - (RR - Math.sqrt(Math.max(0, RR * RR - q * q))) : b; };
    const HL = [96, 80, 60, 45, 36, 28, 22, 19.7, 19.4, 18, 16.5, 15, 13.5, 12, 10.5, 9, 7.5, 6.2, 5.2, 4.4, 3.8, 3.3, 3.05, 3], DS = [...new Set([.2, .3, .5, .8, 1.2, 1.8, 2.5, 3.4, 4.2, 5, 6.2, 7.4, 8.6, 10.2, 20, 29.4, 29.6, 30.2, 30.9, 31.5, 33, 34.6, 36.2, 37.8, 39.1, 39.4, 60, 100, 140, 171.9, 172, 176, 180, 185.6, 200, 230, 255.9, ...Array.from({ length: 16 }, (_, i) => 257 + i), 272.4, 285, 297.6, 299, 300.5, 302, 303.5, 305, 306.3, 307.300, 308.4, 310, 313, 316, 317.8])].sort((a, b) => a - b);
    const rows = DS.map(d => { const hi = topR(d), lo = Math.min(hi, lowF(d)), side = HL.map(h => { h = Math.max(lo, Math.min(hi, h)); return [half(d, h), h]; }); side.unshift([HW - 3, hi], [HW - .6, hi], [HW, Math.max(lo, hi - .6)]); for (let i = 3; i < side.length; i++) side[i][1] = Math.min(side[i][1], side[2][1]); return [...side, ...side.map(([x, h]) => [-x, h]).reverse()].map(([x, h]) => [x * U, yOf(h), zOf(d)]); }), n = rows[0].length;
    const tri = { t: [], s: [] }, quad = (T1, a, b, c, e) => T1.push(...a, ...c, ...b, ...b, ...c, ...e);
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) quad(j == n - 1 || j == 0 || j == n - 2 ? tri.t : DS[i] < 4.9 || DS[i] > 308 ? tri.t : tri.s, rows[i][j], rows[i][(j + 1) % n], rows[i + 1][j], rows[i + 1][(j + 1) % n]);
    for (const [pos, mat] of [[tri.t, topM], [tri.s, cheek]]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; scene.add(m); }
    for (const s of [-1, 1]) { const f = k.face(scene, s > 0 ? 'rear' : 'front', s * HW * U), Z = d => s * (d - 160); many(f, null, [86.8, 157.5, 228.3].map(d => [Z(d), 12.6]), screw(3.6, '#3c3e40'), { z: -2.4 * U }); k.put(f, k.ring(13.3 * U, 12.6 * U, .2 * U, pl('#6a6d6f')), Z(244.5) * U, yOf(50.9), 0); } }
  /* feet */
  for (const s of [-1, 1]) for (const d of [30, 290]) k.put(k.face(scene, 'bottom', s * (HW - 26) * U, yOf(3.4), zOf(d)), k.cyl(8 * U, 3.4 * U, pl('#0e0f10')), 0, 0, 0);

  const plane = (d0, h0, a) => { const g = k.group(scene, 0, yOf(h0), zOf(d0)); g.rotation.x = -(Math.PI / 2 - a); return { g, K: d => (d - d0) / Math.cos(a) }; };
  const A = plane(10.2, 47.3, Math.atan2(19.5, 161.8)), B = plane(172, 66.8, Math.atan2(10.4, 13.6)), C = plane(185.6, 77.2, Math.atan2(13.7, 112)), PZ = .003;
  const at = (P, L) => L.map(([x, d]) => [x, P.K(d)]);

  /* ================= where everything is (mm, from the drawings) ================= */
  const Q = BIG ? { sx: i => X(297.5 + 81.97 * i), combo: [[297.5, 397, 496.5, 596], [255, 446]], jack: [[689, 763.5], [238, 313.5]], rca: [[699, 753.5], [400, 454]], rs: [726, 427], xlr: [[899, 998.5], 255], omni: [[837.5, 912, 986, 1060], [389, 465]], ph: [1134, [238, 313.5, 389, 465]], bez: [1196, 160, 1656, 469], lcd: [1238, 198, 1612, 409], mk: [1281, 1363, 1445, 1527], tt: 1656, udk: [1619, 1692.5], ppx: 965,
      scr: [[223.5, 180], [1149.5, 180], [1724, 180], [1761, 180], [223.5, 522], [1149.5, 522], [1724, 522], [1761, 522]], scl: [[223.5, 669.5], [1761, 669.5], [260, 891], [1565, 891], [223.5, 1205], [1761, 1205]], boxes: [[224, 460, 787, 816], [788, 460, 1060, 607], [788, 608, 1060, 816], [1061, 460, 1128, 816]], sep: 272, y: v => v, lab: ['1', '2', '3', '4', '5', '6', '7', '8', '9/10', '11/12', '13/14', '15/16', 'PAD', 'FX1', 'FX2', 'STEREO'] }
    : { sx: i => X(146.5 + 79.55 * i), combo: [[146.5, 236], [814, 998]], jack: [[318.5, 382.5], [797, 869.5]], rca: [[324, 377], [953, 1006]], rs: [350.5, 979.5], xlr: [[465, 557], 814], omni: [[447, 511.5, 575.5], [943, 1016]], ph: [640, [797, 870, 943, 1016]], bez: [699, 722, 1146, 1021], lcd: [740, 759, 1103, 963], mk: [782.5, 862, 941.5, 1021], tt: 1146, udk: [1110.5, 1182], ppx: 968,
      scr: [[74.5, 740], [655, 740], [1212, 740], [1248, 740], [74.5, 1072], [655, 1072], [1212, 1072], [1248, 1072]], scl: [[74.5, 1215], [1248, 1215], [109.5, 1431], [1058, 1431], [74.5, 1735], [1248, 1735]], boxes: [[381, 460, 729, 816], [730, 460, 917, 607], [730, 608, 917, 816], [918, 460, 976, 816]], sep: 429, lab: ['1', '2', '3', '4', '5/6', '7/8', '9/10', '11/12', 'PAD', 'FX1', 'FX2', 'STEREO'] };
  /* rows of the 16-channel drawing; the 12-channel models have the same distances */
  const R16 = p => (1289 - p) / 3.902, PXx = p => (p - Q.ppx) / 3.67, PXd = p => (1533 - p) / 3.67;
  const SEP = i => (Q.sep + 77.2 * i - Q.ppx) / 3.67, XS = Array.from({ length: NS }, (_, i) => Q.sx(i)), rx = X(Q.tt), kx = X(Q.udk[0]), kx2 = X(Q.udk[1]);
  const SC = [[86.6, '10', 1], [82.6, '', 0], [78.7, '5', 1], [74.7, '', 0], [70.6, '0', 1], [66.7, '', 0], [62.7, '5', 1], [58.7, '', 0], [54.8, '10', 1], [49.7, '', 0], [44.7, '20', 1], [39.5, '30', 1], [34.6, '40', 1], [30.5, '60', 1], [26.7, '∞', 1]];
  const sepC = i => i >= NS - 4 ? '#3b8fe6' : LN, BASE = '#3b3d3f';

  /* ================= print ================= */
  const ppm = Math.min(9, 4000 / 2 / IW);
  sheet(A.g, -IW, 0, IW, A.K(172), ppm, p => { const K = A.K; p.fill(BASE, -IW - 1, -1, IW + 1, 170); p.fill(BLUE, SEP(NS - 1), K(11), SEP(NS), K(170.3));
    for (let j = 0; j < 14; j++) p.fill('#8f9395', SEP(0) + .6, K(93.8 + j * 1.14), SEP(NS - 1), K(94.35 + j * 1.14)), p.fill('#b5cdea', SEP(NS - 1), K(93.8 + j * 1.14), SEP(NS) - .3, K(94.35 + j * 1.14));
    for (let i = 0; i <= NS; i++) p.line(sepC(i), .42, [SEP(i), K(11)], [SEP(i), K(172)]);
    XS.forEach((x, i) => { const st = i == NS - 1; p.text(Q.lab[i], x, K(13.6), st ? 2.9 : 3.1, st ? '#0d3b78' : W1); SC.forEach(([d, t, w]) => { const y = K(d), c = '#c9cccd'; if (w) p.line(c, .5, [x - 5.4, y], [x - 1.7, y]); else p.line(c, .28, [x - 3.6, y], [x - 1.7, y]); p.line(c, w ? .5 : .28, [x + 1.7, y], [x + (w ? 8.4 : 6.6), y]); if (t) p.text(t, x - 7.6, y, t == '∞' ? 3.4 : 2.3, W1); }); });
    p.text('USER DEFINED KEYS', (kx + kx2) / 2, K(PXd(1055)), 2.9, W1); const by = K(PXd(1077)); p.text('BANK', (kx + kx2) / 2, by, 2.2, W1); p.line(LN, .3, [kx, by - 3], [kx, by], [(kx + kx2) / 2 - 5, by]); p.line(LN, .3, [kx2, by - 3], [kx2, by], [(kx + kx2) / 2 + 5, by]);
    { const g = p.g, s = 1.5; g.save(); g.scale(s, 1); p.text('MGX' + (BIG ? '16' : '12') + (VID ? 'V' : ''), ((kx + kx2) / 2 + IW) / s - IW, K(PXd(1435)), 4.4, '#d5d8da'); g.restore(); } });
  sheet(B.g, -IW, 0, IW, B.K(185.6), ppm, p => { const K = B.K; p.fill(BASE, -IW - 1, -1, IW + 1, 30); for (let i = 0; i <= NS; i++) p.line(sepC(i), .42, [SEP(i), 0], [SEP(i), i >= NS - 5 && i < NS ? 30 : K(183)]); XS.forEach((x, i) => p.text(Q.lab[i], x, K(178.4), 3.1, W1)); });
  sheet(C.g, -IW, 0, IW, C.K(297.6), ppm, p => { const K = C.K; p.fill(BASE, -IW - 1, -1, IW + 1, 130);
    const Y = v => K(PXd(v)); Q.boxes.forEach(([a, b, c, d]) => p.box(LN, PXx(a), Y(d), PXx(c + (c == Q.boxes[3][2] ? 0 : 1)), Y(b), 2.6, .32));
    for (let i = NS - 5; i < NS; i++) p.line(LN, .32, [SEP(i), 0], [SEP(i), K(R16(480))]);
    const c1 = PXx((Q.boxes[0][0] + Q.boxes[0][2]) / 2), c2 = PXx((Q.boxes[1][0] + Q.boxes[1][2]) / 2), ty = Y(467);
    p.line(LN, .32, [c1 - 20, Y(460)], [c1 - 20, ty - 1.4], [c1 - 19, ty - 2.2], [c1 + 19, ty - 2.2], [c1 + 20, ty - 1.4], [c1 + 20, Y(460)]); p.text('INPUT', c1, ty, 3.1, W1);
    p.round(LN, c2 - 20, Y(476), c2 + 20, Y(460), .8); p.text('STEREO OUT', c2, ty - .2, 2.9, '#151617'); p.round(LN, c2 - 20, Y(624), c2 + 20, Y(608), .8); p.text('OMNI OUT', c2, Y(616), 2.9, '#151617');
    let n = 1; for (const y of Q.combo[1]) for (const x of Q.combo[0]) p.text(n++, X(x) + 8.4, K(DD(y)) + 11.8, 3.2, W1);
    for (const y of Q.jack[1]) { const Yj = K(DD(y)), [a, b] = Q.jack[0].map(X); p.text(n++, a + 5.6, Yj + 7.8, 3, W1); p.text(n++, b + 5.6, Yj + 7.8, 3, W1); p.line(LN, .3, [a + 6, Yj], [b - 6, Yj]); p.text('L', a - 7, Yj - 6.6, 2, W1); p.text('R', b - 7, Yj - 6.6, 2, W1); }
    for (const y of Q.rca[1]) { const Yj = K(DD(y)), [a, b] = Q.rca[0].map(X); p.text(n++, a - 7.9, Yj + 6.6, 3, W1); p.text(n++, b + 7.9, Yj + 6.6, 3, W1); p.line(LN, .3, [a - 9.6, Yj + 4.2], [a - 4, Yj + 4.2]); p.line(LN, .3, [b + 4, Yj + 4.2], [b + 9.6, Yj + 4.2]); p.text('L', a - 8.4, Yj + 2.1, 2, W1); p.text('R', b + 8.4, Yj + 2.1, 2, W1); }
    { const yb = Y(794), cx = Q.combo[0].map(X), a = cx[0] - 11, b = cx[cx.length - 1] + 11, m = (a + b) / 2, a2 = X(Q.rca[0][0]) - (BIG ? 12.5 : 9.5), b2 = X(Q.rca[0][1]) + (BIG ? 12.5 : 9), m2 = (a2 + b2) / 2; p.line(LN, .3, [a, yb], [m - 8, yb]); p.line(LN, .3, [m + 8, yb], [b, yb]); p.text('MIC/LINE', m, yb, 2.6, W1); p.line(LN, .3, [a2, yb], [m2 - 5, yb]); p.line(LN, .3, [m2 + 5, yb], [b2, yb]); p.text('LINE', m2, yb, 2.6, W1); }
    { const y = K(DD(Q.xlr[1])) - 11.4; Q.xlr[0].forEach((x, i) => p.text('LR'[i], X(x) - 8.6, y + 1, 2.4, W1)); }
    n = 1; for (const y of Q.omni[1]) for (const x of Q.omni[0]) p.text(n++, X(x) + 5.2, K(DD(y)) + 8, 3, W1);
    Q.ph[1].forEach((y, i) => { const px = X(Q.ph[0]), py = K(DD(y)) + 9.2; p.text(i + 1, px + 2.6, py, 2.7, W1); const g = p.g; g.strokeStyle = W1; g.lineWidth = .4; const gx = px - 1.6 + IW, gy = C.K(297.6) - py; g.beginPath(); g.arc(gx, gy + .3, 1.4, Math.PI, 0); g.stroke(); g.fillStyle = W1; g.fillRect(gx - 1.7, gy + .2, .8, 1.3); g.fillRect(gx + .9, gy + .2, .8, 1.3); });
    p.round('#c9ccce', rx - 14, K(DD(BIG ? 546 : 1095)) - 1.7, rx + 14, K(DD(BIG ? 546 : 1095)) + 1.7, 1.6); p.text('TOUCH AND TURN', rx, K(PXd(776)), 2.7, W1); });

  /* ================= connectors on top ================= */
  const all = (xs, ys) => ys.flatMap(y => xs.map(x => [X(x), C.K(DD(y))]));
  const xs1 = (pts, a, b) => many(C.g, null, pts.flatMap(([x, y]) => [[x + a, y + b], [x - a, y - b]]), screw(2.2, '#55585a'), { z: PZ });
  const combo2 = () => { const L = combo(); L.pop(); return [...L, S(k.cyl(2.3 * U, 2.8 * U, pl('#262728', G)), null, 0, -5 * U, -4.8 * U), ...[[4.3, 1.3, 3.6, 2.8], [-4.3, 1.3, 3.6, 2.8], [0, -4.2, 2.8, 4]].map(([x, y, w, h]) => S(k.rbox(w * U, h * U, 2.72 * U, 1 * U, pl('#000000'), .001), null, 0, x * U, y * U))]; };
  const gold = metal('#b5a67c', .34, .85), jackG = () => [S(k.cyl(6.9 * U, 1.4 * U, metal('#a3966f', .4))), S(k.cyl(6.4 * U, 3 * U, gold, { seg: 6 })), S(k.ring(5.2 * U, 3.3 * U, 7 * U, gold)), S(k.cyl(3.3 * U, 3.2 * U, pl('#000000')))];
  { const pts = all(...Q.combo); many(C.g, 'micline', pts, combo2(), { ...o4, z: PZ }); xs1(pts, -8.6, 9.4); }
  many(C.g, 'linejack', all(...Q.jack), jackG(), { ...o4, z: PZ });
  { const [a, b] = all(Q.rca[0], [Q.rca[1][0]]), [c, d] = all(Q.rca[0], [Q.rca[1][1]]); const rg = c => [S(k.cyl(6.4 * U, 1.2 * U, gold)), S(k.cyl(5.4 * U, 2.4 * U, gold, { seg: 6 })), S(k.ring(4.2 * U, 3 * U, 8 * U, gold)), S(k.ring(3 * U, 1.5 * U, 7.6 * U, pl(c, 1.5))), S(k.cyl(1.5 * U, 5 * U, pl('#050505')))]; many(C.g, 'rcain', [a, c], rg('#f4f4f2'), { ...o4, z: PZ }); many(C.g, 'rcain', [b, d], rg('#e8433a'), { ...o4, z: PZ }); many(C.g, null, [[X(Q.rs[0]), C.K(DD(Q.rs[1]))]], screw(2.2, '#55585a'), { z: PZ }); }
  { const pts = all(Q.xlr[0], [Q.xlr[1]]); many(C.g, 'stereoout', pts, xlrM(), { ...o4, z: PZ }); xs1(pts, -8.6, 9.4); }
  many(C.g, 'omniout', all(...Q.omni), jackG(), { ...o4, z: PZ });
  many(C.g, 'phones', Q.ph[1].map(y => [X(Q.ph[0]), C.K(DD(y))]), jackG(), { ...o4, z: PZ });
  many(C.g, null, Q.scr.map(([x, y]) => [X(x), C.K(DD(y))]), screw(3, '#26282a'), { z: PZ }); many(A.g, null, Q.scl.map(([x, y]) => [X(x), A.K(DD(y))]), screw(3, '#26282a'), { z: PZ });

  /* ================= screen ================= */
  { const [a, b, c, d] = Q.bez, w = X(c) - X(a), y0 = C.K(DD(d)), y1 = C.K(DD(b)), g = k.group(C.g, (X(a) + X(c)) / 2 * U, (y0 + y1) / 2 * U, PZ), cx = (X(a) + X(c)) / 2;
    k.put(g, k.rbox((w + 1.4) * U, (y1 - y0 + 1.4) * U, .5 * U, 3 * U, pl('#0c0d0e')), 0, 0, 0); k.put(g, k.rbox(w * U, (y1 - y0) * U, 1.6 * U, 2.6 * U, pl('#0a0a0b')), 0, 0, 0);
    const [e, f, h, i] = Q.lcd, ya = C.K(DD(i)), yb = C.K(DD(f)), lw = X(h) - X(e), lh = yb - ya, m = k.screen(lw * U, lh * U, 960, (G2, W, H, s) => { G2.setTransform(1, 0, 0, 1, 0, 0); SCREEN.panel(G2, 'lcd', s && s.scr ? s : SCREEN.start(model), W, H); }); k.put(g, m, ((X(e) + X(h)) / 2 - cx) * U, ((ya + yb) / 2 - (y0 + y1) / 2) * U, 2.3 * U); k.part('screen', g, { zoom: 4.6, press: 0 }); }

  /* ================= knobs ================= */
  const knob2 = (r, h, skirt) => { const b = pl('#1a1b1c', 1.15); return [S(lathe([[0, 0], [r * skirt, 0], [r * skirt, 1.4], [r * 1.02, 3.4], [0, 3.4]], b)), scal2(r, r * .84, 3, h, 18, .35, b), S(lathe([[r * .84, 0], [r * .74, .7], [r * .3, .35], [0, .3]], pl('#222324', 1.1)), null, h * U)]; };
  const mkd = C.K(DD(BIG ? 546 : 1095)), kn = X(Q.mk[1]) - X(Q.mk[0]);
  many(C.g, 'multiknobs', Q.mk.map(x => [X(x), mkd]), knob2(5.9, 14.5, 1.3), { ...o4, turn: 1, z: PZ }); many(C.g, 'touchturn', [[rx, mkd]], knob2(6.1, 14.5, 1.32), { ...o4, turn: 1, z: PZ });
  const SY = A.K(R16(669.5));
  { const c0 = '#ff8a1e', ringT = tex(256, 256, g => { g.translate(128, 128); g.lineWidth = 20; const a0 = Math.PI * .75, a1 = Math.PI * 1.75; g.strokeStyle = c0; g.beginPath(); g.arc(0, 0, 112, a0, a1); g.stroke(); g.strokeStyle = '#e9ecee'; g.beginPath(); g.arc(0, 0, 112, a1, Math.PI * 2.25); g.stroke(); });
    many(A.g, 'sendknob', XS.map(x => [x, SY]), [inked(18, 18, ringT, .25), S(k.cyl(6.6 * U, .5 * U, pl('#0b0b0c'))), ...knob2(5, 17.5, 1.12)], { ...o4, turn: 1, z: PZ }); }

  /* ================= keys ================= */
  const lamp = kind => (i, st) => SCREEN.lamp(kind, i, st, NS);
  const at2 = y => XS.map(x => [x, A.K(R16(y))]);
  keys(A.g, 'selkey', at2(733), 13, 7.8, 1, 'SEL', lamp('sel'), '#2a2c2e', { up: 2.4, z: PZ }); keys(A.g, 'cuekey', at2(786), 8.2, 7.8, 1, 'CUE', lamp('cue'), '#2a2c2e', { up: 2.4, z: PZ }); keys(A.g, 'onkey', at2(841), 13, 8.6, 1, 'ON', lamp('on'), '#3a201c', { up: 2.4, z: PZ });
  /* dark keys with a lit edge */
  const edge = (id, pts, w, h, colour, draw, tab) => { const mk = g => new T.InstancedMesh(g, new T.MeshBasicMaterial({ toneMapped: false }), pts.length), M4 = new T.Matrix4(), g = new T.Group(), [x0, y0] = pts[0], L = [];
    many(A.g, id, pts, [S(k.rbox((w + 1.4) * U, (h + 1.4) * U, .5 * U, 1.4 * U, pl('#0a0a0b'), .001))], { zoom: 3, press: 0, z: PZ });
    L.push(mk(k.rbox(w * U, h * U, 2 * U, 1 * U, '#fff', .3 * U).geometry)); if (tab) { const q = k.plate([[-3.4, -h / 2 + .8], [3.4, -h / 2 + .8], [2.3, -h / 2 + 2.8], [-2.3, -h / 2 + 2.8]].map(p => p.map(v => v * U)), .1 * U, '#fff', 0).geometry; q.translate(0, 0, 2.3 * U); L.push(mk(q)); }
    const M = L.map(m => m); for (const m of M) { pts.forEach(([x, y], i) => { M4.makeTranslation((x - x0) * U, (y - y0) * U, 0); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(1, 1, 1)); }); g.add(m); }
    const top = new T.Mesh(spread(k.rbox((w - 1.3) * U, (h - 1.3) * U, .3 * U, .7 * U, '#000', .001).geometry, pts.map(([x, y]) => [(x - x0) * U, (y - y0) * U]), 1.95 * U), pl('#17191b', 1.2)); g.add(top);
    pts.forEach(([x, y], i) => { const q = new T.Mesh(new T.PlaneGeometry((w - 1.6) * U, (h - 1.6) * U), glow(tex(w * 16, h * 16, (c, W, H) => draw(c, W, H, i)))); q.userData.ink = 1; k.put(g, q, (x - x0) * U, (y - y0) * U, 2.32 * U); });
    k.put(A.g, g, x0 * U, y0 * U, PZ); k.part(id, g, { zoom: 3, press: 1 }); const paint = st => { M.forEach(m => { pts.forEach((_, i) => m.setColorAt(i, new T.Color(colour(i, st)))); m.instanceColor.needsUpdate = true; }); }; paint(SCREEN.start(model)); lamps.push(paint); };
  const mark = s => (g, W, H) => { g.fillStyle = '#f2f4f5'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${H * .36}px Arial`; g.fillText(s, W / 2, H * .48); };
  const arrow = s => (g, W, H) => { g.strokeStyle = '#f2f4f5'; g.lineWidth = H * .07; g.beginPath(); g.moveTo(W / 2 - s * H * .12, H * .27); g.lineTo(W / 2 + s * H * .12, H / 2); g.lineTo(W / 2 - s * H * .12, H * .73); g.stroke(); };
  edge('powerkey', [[rx, A.K(R16(669.5))]], 13.5, 7.6, () => '#e8ebed', (g, W, H) => { g.strokeStyle = '#fff'; g.lineWidth = H * .06; g.beginPath(); g.arc(W / 2, H * .53, H * .2, -.9, Math.PI + .9); g.stroke(); g.beginPath(); g.moveTo(W / 2, H * .24); g.lineTo(W / 2, H * .5); g.stroke(); });
  edge('homekey', [[rx, A.K(R16(733))]], 13.5, 9, (i, st) => SCREEN.lamp('home', i, st), (g, W, H) => { const a = H * .24; g.strokeStyle = '#bfe0ff'; g.lineWidth = H * .06; g.beginPath(); g.moveTo(W / 2 - a, H / 2); g.lineTo(W / 2, H / 2 - a); g.lineTo(W / 2 + a, H / 2); g.stroke(); g.fillStyle = '#bfe0ff'; g.fillRect(W / 2 - a * .66, H / 2 - a * .1, a * 1.32, a * 1.05); g.clearRect(W / 2 - a * .18, H / 2 + a * .4, a * .36, a * .6); });
  edge('bankkeys', [[kx, A.K(R16(841))], [kx2, A.K(R16(841))]], 13.6, 9.4, () => '#5fe07c', (g, W, H, i) => arrow(i ? 1 : -1)(g, W, H));
  edge('udkeys', [908, 981, 1054, 1127].flatMap(y => [[kx, A.K(R16(y))], [kx2, A.K(R16(y))]]), 14, 14, (i, st) => SCREEN.lamp('udk', i, st), (g, W, H, i) => mark(i + 1)(g, W, H), 1);

  /* ================= faders at 0 dB ================= */
  many(A.g, null, XS.map(x => [x, A.K((91.6 + 21.8) / 2)]), [S(k.rbox(2.6 * U, 70 * U, .4 * U, 1.2 * U, pl('#020202'), .001))], { z: PZ });
  const cap = (col, line) => { const half = [[13.5, 0], [13.6, 8.4], [12.6, 9.2], [10.6, 8.2], [7.4, 6.2], [4, 5.1], [.5, 5]], prof = [...half, ...half.map(([a, b]) => [-a, b]).reverse()], mat = stl(col, '#0c0c0c', 20, .86), g = k.plate(prof.map(([a, b]) => [a * U, b * U]), 10.5 * U, mat, .5 * U).geometry; g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); g.computeBoundingBox(); const q = g.boundingBox; g.translate(-(q.min.x + q.max.x) / 2, -(q.min.y + q.max.y) / 2, 3 * U - q.min.z); return [S(k.box(2 * U, 5 * U, 4 * U, pl('#111'))), { geo: g, mat }, { geo: k.box(10.6 * U, .7 * U, .2 * U, '#000').geometry, mat: new T.MeshBasicMaterial({ color: line, toneMapped: false }), z: 8.1 * U, ink: 1 }]; };
  const FY = A.K(70.6), fo = { zoom: 3.4, press: 0, z: PZ }; many(A.g, 'fader', XS.slice(0, -4).map(x => [x, FY]), cap('#e9e3d6', '#1a1b1c'), fo); many(A.g, 'fader', XS.slice(-4, -1).map(x => [x, FY]), cap('#e9e3d6', '#1f7fe8'), fo); many(A.g, 'stfader', [[XS[NS - 1], FY]], cap('#d8382c', '#ffffff'), fo);

  /* ================= front vent holes ================= */
  { const g = k.group(scene, 0, yOf(3), zOf(5)); g.rotation.x = Math.atan2(4.8, 34.4); const n = Math.floor((IW * 2 - 50) / 3.7), x0 = -(n - 1) * 1.85; many(g, null, Array.from({ length: n * 2 }, (_, i) => [x0 + (i % n) * 3.7 + (i < n ? 0 : 1.85) - .9, i < n ? 5.4 : 2.6]), [S(k.cyl(1.2 * U, .1 * U, pl('#000000'), { seg: 12 }))], { z: .003 }); }

  /* ================= rear ================= */
  { const TL = Math.atan2(9.4, 77.6), R = k.group(scene, 0, yOf(3.3), zOf(317.8)); R.rotation.order = 'YXZ'; R.rotation.set(-TL, Math.PI, 0);
    const P = BIG ? (x, y) => [-(x - 900.5) / 4.155, (y - 43) / 4.155 / Math.cos(TL)] : (x, y) => [-(x - 661.5) / 3.788, (y - 44) / 3.788 / Math.cos(TL)], pt = L => L.map(([x, y]) => P(x, y)), H1 = 77.6 / Math.cos(TL), Z = .003, o = { zoom: 3, press: 0, z: Z };
    const N = BIG ? { hin: [1133, 163], thru: [1226, 163], main: [1315, 170], sub: [1067, 243], sd: [1229, 250], hook: [1320, 240], dc: [1413, 223], fan: [1540, 150], cov: [1672, 258], lock: [1052, 164], scr: [[152, 65], [664, 65], [1137, 65], [1649, 65], [112, 106], [112, 250], [152, 285], [664, 285], [1137, 285], [1649, 299], [1649, 336], [1137, 336], [1438, 82], [1473, 82], [1606, 82], [1643, 106], [1689, 106], [1689, 213], [1393, 130], [1473, 214], [1359, 231], [1101, 211], [1064, 130], [1133, 126], [1226, 126], [1297, 138], [1320, 221]] }
      : { hin: [714, 154], thru: [799, 154], main: [881, 160], sub: [654, 227], sd: [801, 232], hook: [885, 226], dc: [969, 210], fan: [1085, 142], cov: [1206, 241], lock: [640, 156], scr: [[139, 65], [661, 65], [1184, 65], [102, 103], [102, 234], [139, 266], [661, 266], [718, 312], [1184, 312], [1184, 278], [992, 81], [1023, 81], [1145, 81], [1179, 103], [1220, 103], [1220, 200], [951, 124], [1023, 201], [920, 216], [685, 198], [652, 124], [714, 121], [799, 121], [863, 131], [885, 208]] };
    if (!VID) { const back = x => BIG ? 900.5 + x * 4.155 : 661.5 + x * 3.788, yy = BIG ? 43 + 48.2 * 4.155 : 44 + 48.2 * 3.788; N.main = [back(BIG ? 56.6 : 14.5), yy]; N.sub = [back(BIG ? 40.1 : -1.8), yy]; N.scr = N.scr.filter(([x, y]) => BIG ? !(x > 1090 && x < 1300 && y < 215 && y > 100) : !(x > 680 && x < 870 && y < 205 && y > 100)); }
    const c = n => P(...N[n]), usbT = (x, y) => [x, y];
    sheet(R, -IW, 12, IW, H1, ppm, p => { p.fill('#36383a', -IW - 1, -1, IW + 1, 90); const small = 1.9; const [mx, my] = c('main'), [sx, sy] = c('sub'), [dx, dy] = c('dc'), [tx, ty] = c('sd');
      p.text('microSD', tx, ty + 9.4, 2, W1); p.text('16V ⎓', dx, dy - 9, 1.9, W1); { const g = p.g, X0 = dx + IW, Y0 = H1 - dy + 11.8; g.strokeStyle = W1; g.lineWidth = .3; g.beginPath(); g.arc(X0, Y0, 1.1, -2.2, 2.2); g.stroke(); g.fillStyle = W1; g.beginPath(); g.arc(X0, Y0, .55, 0, 7); g.fill(); g.beginPath(); g.moveTo(X0 - 3, Y0); g.lineTo(X0 - .6, Y0); g.moveTo(X0 + 1.2, Y0); g.lineTo(X0 + 3, Y0); g.stroke(); p.text('+', dx - 4, dy - 11.8, 1.8, W1); p.text('−', dx + 4, dy - 11.8, 1.8, W1); }
      if (VID) { const [hx, hy] = c('hin'), [ux] = c('thru'); p.box(LN, mx - 8.6, my - 4.6, mx + 8.6, my + 8, 1, .28); p.text('USB MAIN', mx, my + 5.6, small, W1); p.box(LN, sx - 7.6, sy - 4.6, sx + 7.6, sy + 7.6, 1, .28); p.text('USB SUB', sx, sy + 5.2, small, W1); p.box(LN, ux - 9.6, hy - 5.6, hx + 9.6, hy + 9, 1, .28); p.text('THRU', ux, hy + 6.2, small, W1); p.text('IN', hx, hy + 6.2, small, W1); p.text('HDMI', (ux + hx) / 2, hy + 6.2, small, W1); }
      else { p.box(LN, mx - 8, my - 4.6, sx + 8, my + 8, 1, .28); p.text('MAIN', mx - 1, my + 5.6, small, W1); p.text('SUB', sx + 1, my + 5.6, small, W1); p.text('USB', (mx + sx) / 2, my + 5.6, small, W1); }
      for (const [ux, uy, b] of VID ? [[mx, my, 4.6], [sx, sy, 4.6]] : [[(mx + sx) / 2 + 3, my, 4.6]]) { const y = uy - b, e = y - 6.4; p.line(LN, .28, [ux, y], [ux, e], [ux - 1.6, e]); p.line(LN, .28, [ux, e], [ux + 1.4, e]); p.box(LN, ux - 3.6, e - 1.7, ux - 1.9, e + 1.7, .4, .26); p.box(LN, ux + 1.9, e - .6, ux + 5.3, e + 1.7, .3, .26); p.line(LN, .4, [ux + 1.4, e - 1.2], [ux + 5.8, e - 1.2]); }
      { const g = p.g, s = 1.5; g.save(); g.scale(s, 1); p.text('MGX' + (BIG ? '16' : '12') + (VID ? 'V' : ''), (IW - 34 + IW) / s - IW, H1 - 11, 5, '#d5d8da'); g.restore(); } }, { z: .0015 });
    const usbC = () => [S(k.rbox(9.4 * U, 3.6 * U, .5 * U, 1.7 * U, metal('#8e9294', .35), .1 * U)), S(k.rbox(8.4 * U, 2.6 * U, .56 * U, 1.2 * U, pl('#000000'), .001)), S(k.box(6.6 * U, .7 * U, .7 * U, pl('#3a3c3e')))];
    const hdmi = () => [S(k.plate([[-7.6, 2.9], [-7.6, -.4], [-5.4, -2.9], [5.4, -2.9], [7.6, -.4], [7.6, 2.9]].map(p => p.map(v => v * U)), .6 * U, metal('#8e9294', .35), .1 * U)), S(k.plate([[-6.9, 2.2], [-6.9, -.2], [-5, -2.2], [5, -2.2], [6.9, -.2], [6.9, 2.2]].map(p => p.map(v => v * U)), .1 * U, pl('#000000'), 0), null, .65 * U), S(k.box(10.4 * U, 1.1 * U, .2 * U, pl('#26282a')), null, .7 * U, 0, .4 * U)];
    many(R, 'usbmain', [c('main')], usbC(), o); many(R, 'usbsub', [c('sub')], usbC(), o); if (VID) { many(R, 'hdmiin', [c('hin')], hdmi(), o); many(R, 'hdmithru', [c('thru')], hdmi(), o); }
    many(R, 'microsd', [c('sd')], [S(k.plate([[-9, 2.6], [9, 2.6], ...arc(0, -.4, 9, 0, -180, 24)].map(p => p.map(v => v * U)), .1 * U, pl('#0c0d0e'), 0)), S(k.box(13 * U, 1.3 * U, .3 * U, pl('#000000')), null, 0, 0, .8 * U), S(k.box(14.4 * U, 2.6 * U, .2 * U, metal('#5b5e60', .5)), null, 0, 0, .8 * U)], o);
    many(R, 'dcin', [c('dc')], [S(k.frame(12.4 * U, 12.8 * U, 1.2 * U, 1.6 * U, .8 * U, pl('#0c0c0d'))), S(k.box(9.4 * U, 9.8 * U, .3 * U, pl('#17181a'))), S(k.cyl(3.4 * U, .5 * U, pl('#000000'))), S(k.cyl(1 * U, 1.1 * U, metal('#c9cccd', .3)))], o);
    many(R, 'cordhook', [c('hook')], [S(k.rbox(8.4 * U, 14 * U, 1.4 * U, 1 * U, pl('#17181a', 1.2), .2 * U), null, 0, 0, 1 * U), S(k.rbox(8.4 * U, 5.4 * U, 5 * U, .8 * U, pl('#1a1b1d', 1.2), .2 * U), null, 1.2 * U, 0, 5 * U), S(k.box(8.4 * U, 7 * U, 1.4 * U, pl('#1a1b1d', 1.2)), null, 5 * U, 0, 2 * U)], o);
    many(R, null, [c('cov')], [S(k.rbox(22.4 * U, 11.6 * U, 2.2 * U, .8 * U, pl('#1b1c1e', 1.2)))], { z: Z });
    many(R, 'lock', [c('lock')], [S(k.rbox(7.4 * U, 3 * U, .15 * U, .6 * U, pl('#000000'), .001))], o);
    /* air outlet: three pairs of curved slots */
    { const [fx, fy] = c('fan'), slot = (a0, a1, r0, r1, w0, w1) => { const s = new T.Shape(), n = 18, q = (t, e) => { const a = (a0 + (a1 - a0) * t) * Math.PI / 180, r = r0 + (r1 - r0) * t + e * (w0 + (w1 - w0) * t) / 2; return [r * Math.cos(a) * U, r * Math.sin(a) * U]; }; for (let i = 0; i <= n; i++) i ? s.lineTo(...q(i / n, 1)) : s.moveTo(...q(0, 1)); for (let i = n; i >= 0; i--) s.lineTo(...q(i / n, -1)); return S(new T.Mesh(new T.ExtrudeGeometry(s, { depth: .15 * U, bevelEnabled: false }), pl('#000000'))); };
      many(R, 'vent', [[fx, fy]], [0, 120, 240].flatMap(t => [slot(90 - t, 153 - t, 18.4, 16.3, 1.4, 4), slot(52 - t, 172 - t, 18, 11, 3, 5)]), { ...o, zoom: 3.6 }); }
    many(R, null, pt(N.scr), screw(2.3, '#3a3c3e'), { z: Z }); }
  unsure(scene, 'underside', 0, yOf(-16), 0, [0, -1, 0]);
  k.screens.push(s => { if (s && s.scr && s.model != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); });
}

Guide({ ...CONTENT, build });
}
