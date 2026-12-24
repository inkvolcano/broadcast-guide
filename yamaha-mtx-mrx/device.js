/* Yamaha MTX3, MTX5-D and MRX7-D signal processors: 3D models and the Guide() call. Texts are in content.js, the working copy of the switches in screens.js.
   Shape from the dimension drawings in the three Owner's Manuals, positions and colors from Yamaha's product photos and the panel drawings.
   Front: x = mm from the left edge of the 480 mm wide front. Rear: r(x) with x = mm from the left edge of the 430 mm wide case. y = mm from the top. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const ONE = model == 'mtx3', MRX = model == 'mrx7', H = ONE ? 44 : 88, D = 351, O = ONE ? 0 : 22;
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
  /* ================= parts used by all the boxes ================= */
  const px = x => x - (typeof HALF === 'undefined' ? 240 : HALF), py = y => H - y, PT = L => L.map(([x, y]) => [px(x), py(y)]);
  const WH = '#e4e8e9', INK = '#1b1c1e', RED = '#ff4a44', GRN = '#1fd27a', ORG = '#f6b13c', OFFL = '#2c2d2f', DARK = '#3b4340';
  const cross = (a, b) => b.flatMap(y => a.map(x => [x, y])), rel = (L, dx, dy) => L.map(([x, y]) => [x + dx, y + dy]);
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const fix = (g, id, L, layers, o = {}) => many(g, id, PT(L), layers, { press: 0, zoom: 3, ...o });
  const M = new T.Group(); scene.add(M);
  const box = (w, h, d, m, x, y, z) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, z * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  const F = k.group(M, 0, 0, D / 2 * U), R = k.group(M, 0, 0, -D / 2 * U); R.rotation.y = Math.PI;
  const phil = (r = 3, h = .9, c = '#2a2b2d') => [S(k.cyl(r * U, h * U, metal(c, .45), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .3 * U, .1 * U, pl('#020202')), null, h * U), S(k.box(r * .3 * U, r * 1.15 * U, .1 * U, pl('#020202')), null, h * U)];
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al);
  const z = .75 * U, Z = { z }, hole = pl('#030304'), nut = pl('#1f2123', 1.35), brass = metal('#d8a94e', .3);
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const tab = y => [S(k.rbox(9.6 * U, 5.2 * U, 5.4 * U, 1.7 * U, metal('#c9cccd', .32), .5 * U), null, 0, 0, y * U), S(k.box(5 * U, 3.4 * U, 3 * U, metal('#b9bcbd', .35)), null, 0, 0, (y - 3.6) * U), S(k.text('PUSH', { h: 2.6 * U, color: '#1b1c1e' }), null, 5.55 * U, 0, (y - .4) * U)];
  const flange = (q = 10) => [[-q, q], [q, -q]].flatMap(([x, y]) => [S(k.cyl(3.1 * U, 1.4 * U, metal('#232426', .4), { top: 2.7 * U }), null, 0, x * U, y * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 1.4 * U, x * U, y * U)]);
  const xf = () => [S(k.ring(11.3 * U, 9.6 * U, 2.8 * U, nut)), S(k.ring(9.7 * U, 7.5 * U, 1.9 * U, pl('#0f1011', 1.2))), S(k.cyl(7.5 * U, 2.5 * U, pl('#212224', 1.15))), pin(1.35, [[-3.8, 0], [3.8, 0], [0, -4.5]], .1, hole, 2.5), S(k.box(3 * U, 1 * U, .1 * U, hole), null, 2.5 * U, 0, 5.6 * U), ...tab(14), ...flange()];
  const xm = () => [S(k.ring(11.4 * U, 8.4 * U, 2.6 * U, nut)), S(k.cyl(8.4 * U, .8 * U, pl('#0b0b0c'))), pin(1.1, [[-4, 0], [4, 0], [0, -4]], 1.9, brass, .3), S(k.box(2.2 * U, 1.6 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 5.4 * U, 5.4 * U), S(k.box(3.4 * U, 1 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 0, -7.6 * U), ...flange()];
  const combo = () => [S(k.ring(11.3 * U, 9.8 * U, 2.8 * U, nut)), S(k.ring(9.9 * U, 7.9 * U, 1.9 * U, pl('#0f1011', 1.2))), S(k.cyl(7.9 * U, 2.5 * U, pl('#212224', 1.15))), S(k.cyl(3.4 * U, .1 * U, hole), null, 2.5 * U), pin(1.35, [[-4, 0], [4, 0], [0, -4]], .1, hole, 2.5), S(k.ring(3.5 * U, 3 * U, .1 * U, pl('#4a4c4f')), null, 2.52 * U), ...tab(13.7), ...flange()];
  const eth = () => [S(k.ring(11.3 * U, 9 * U, 2.6 * U, metal('#8f9496', .35))), S(k.cyl(9.1 * U, .4 * U, pl('#0a0a0b'))), S(k.box(12 * U, 7 * U, .5 * U, hole)), S(k.box(5 * U, 3 * U, .5 * U, hole), null, 0, 0, -5 * U), S(k.ring(8.8 * U, 7.6 * U, 2 * U, pl('#17181a', 1.2))), pin(.32, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, 2.8]), 1.2, brass, .5), ...[-1, 1].map(s => S(k.box(2 * U, 3.4 * U, 1.4 * U, metal('#c9cccd', .35)), null, .4 * U, s * 7 * U, 0)), ...tab(13.7), ...flange()];
  /* plain RJ-45 jack in a metal shell, latch at the bottom or at the top (up = 1) */
  const rj = (up = 0) => { const s = up ? -1 : 1; return [S(k.frame(17 * U, 15 * U, 1 * U, 2 * U, .4 * U, metal('#b9bdbf', .35))), S(k.box(13 * U, 11 * U, .3 * U, pl('#141517'))), S(k.box(12 * U, 7 * U, .1 * U, hole), null, .3 * U, 0, s * 1 * U), S(k.box(6 * U, 2.4 * U, .1 * U, hole), null, .3 * U, 0, -s * 3.6 * U), pin(.3, Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 1.1, s * 3.4]), 1.4, brass, .3)]; };
  const led = c => [S(k.ring(1.65 * U, 1.3 * U, .25 * U, pl('#101113'))), S(k.cyl(1.35 * U, 1 * U, basic(c), { top: 1 * U }))];
  const slotG = (w, h = 2) => [S(k.rbox(w * U, h * U, .08 * U, h * .49 * U, hole, .001))];
  /* the parts on the model follow the working copy */
  const live = f => k.screens.push(s => { const q = s && s.d ? s : BOX.fresh(model); if (s && s.m && s.m != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model:' + model } }, '*'); f(q); });
  const slide = (face, id, x, y, w, h, steps, get, red) => { const g = new T.Group(); g.add(k.frame(w * U, h * U, .8 * U, .4 * U, .6 * U, pl('#0b0c0d', 1.3))); g.add(k.box((w - .8) * U, (h - .8) * U, .2 * U, hole)); if (red) k.put(g, k.box((w - 1) / 2 * U, (h - 1) * U, .15 * U, pl('#d2232a', 1.5)), -(w - 1) / 4 * U, 0, .1 * U); const n = new T.Group(), nw = (w - 1) / 2; n.add(k.box(nw * U, (h - 1) * U, 2 * U, metal('#5b6063', .4))); for (let i = -1; i < 2; i++) n.add(k.put(n, k.box(.35 * U, (h - 1.4) * U, .3 * U, pl('#101112')), i * nw * .28 * U, 0, 2 * U)); g.add(n); k.put(face, g, px(x) * U, py(y) * U, z); n.position.z = .2 * U; const set = v => { n.position.x = ((v / (steps - 1)) - .5) * (w - 1 - nw) * U; }; set(0); live(s => set(get(s))); k.part(id, g, { press: 0, zoom: 2.6 }); return g; };
  /* eight small switches; onDown = 1: the arrow and ON are printed on the side with the numbers */
  const dip8 = (face, id, x, y) => { const g = new T.Group(); g.add(k.rbox(23.4 * U, 8.9 * U, 1 * U, .3 * U, pl('#17181a', 1.2), .1 * U)); const on = k.text('ON', { h: 1.5 * U }); on.rotation.z = Math.PI / 2; k.put(g, on, -10.1 * U, -1.6 * U, 1.05 * U);
    for (let i = 0; i < 8; i++) { const X = (i - 3.5) * 2.54 * U; k.put(g, k.box(1.6 * U, 4 * U, .1 * U, hole), X, 1 * U, 1 * U); const n = k.box(1.4 * U, 1.8 * U, 1 * U, basic('#eef1f2')); k.put(g, n, X, 0, 1 * U); live(s => { n.position.y = (s.d[i] ? .1 : 1.9) * U; }); k.put(g, k.text(String(i + 1), { h: 1.8 * U }), X, -2.6 * U, 1.05 * U); }
    k.put(face, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 0, zoom: 2.2 }); return g; };
  /* 16-position rotary switch with a white printed frame */
  const rot16 = (face, id, x, y, w = 11.8, h = 11) => { const g = new T.Group(); g.add(k.box(w * U, h * U, .5 * U, pl('#121314', 1.2))); const n = new T.Group(); k.put(g, k.cyl(4.8 * U, .4 * U, pl('#1b1c1d', 1.2), { seg: 40 }), 0, 0, .5 * U); n.add(k.cyl(2.3 * U, .5 * U, pl('#2b2d2f', 1.3), { seg: 32 })); n.add(k.put(n, k.box(.7 * U, 3 * U, .1 * U, hole), 0, 0, .5 * U)); n.add(k.put(n, k.plate([[-1, -1.9], [1, -1.9], [0, -3.1]].reverse().map(q => q.map(v => v * U)), .5 * U, basic('#dfe3e4'), .001), 0, 0, .02 * U));
    '0123456789ABCDEF'.split('').forEach((c, i) => { const a = -Math.PI / 2 - i * Math.PI / 8; k.put(g, k.text(c, { h: 1.35 * U, color: '#c3c9cb' }), Math.cos(a) * 4 * U, Math.sin(a) * 4 * U, .95 * U); }); k.put(g, n, 0, 0, .9 * U);
    live(s => { n.rotation.z = -(s.id % 16) * Math.PI / 8; }); k.put(face, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 0, zoom: 2.2 }); return g; };
  /* power switch: a square key between two sloping sides */
  const pwrKey = (x, y, w, h, kw, kh) => { const g = new T.Group(); g.add(k.frame(w * U, h * U, 1.6 * U, 1 * U, .5 * U, pl('#17181a', 1.35))); g.add(k.box((w - 1) * U, (h - 1) * U, .3 * U, hole)); const s = (h - kh) / 2 - 1; for (const q of [-1, 1]) { const b = k.box((w - 2) * U, s * U, 1 * U, pl('#1c1d1f', 1.4)); b.rotation.x = q * .22; k.put(g, b, 0, q * (kh / 2 + s / 2 + .3) * U, .2 * U); } g.add(k.rbox(kw * U, kh * U, 4.4 * U, .8 * U, pl('#25272a', 1.4), .5 * U)); k.put(F, g, px(x) * U, py(y) * U, z); k.part('power', g, { press: 1, zoom: 3 }); };
  const iec = (w2 = 24.8, scr = 20) => { const f = w2 / 24.8, o = [[-14.8, 9.2], [-12, 11], [12, 11], [14.8, 9.2], [22.6, 4.8], [24.8, 0], [22.6, -4.8], [14.8, -9.2], [12, -11], [-12, -11], [-14.8, -9.2], [-22.6, -4.8], [-24.8, 0], [-22.6, 4.8]].map(([x, y]) => [(Math.abs(x) > 15 ? x * f : x) * U, y * U]), w = [[-13, 7.4], [-11, 9], [11, 9], [13, 7.4], [13, -2], [6, -9.2], [-6, -9.2], [-13, -2]].map(q => q.map(v => v * U)); return [S(k.plate(o, 2.4 * U, pl('#121314', 1.35), .5 * U)), S(k.plate(w, 4 * U, pl('#1a1b1d', 1.3), .4 * U)), S(k.plate(w.map(q => q.map(v => v * .86)), 4.1 * U, hole, .001)), ...[[-7, 2], [7, 2], [0, -2]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, metal('#d5d8d9', .3)), null, 4.1 * U, x * U, y * U)), ...[-1, 1].flatMap(s => [S(k.cyl(3 * U, 1 * U, metal('#2a2b2d', .45)), null, 2.4 * U, s * scr * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 3.4 * U, s * scr * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 3.4 * U, s * scr * U)])]; };
  /* fan behind a wire guard: double wires, four bright screws, silver centre */
  const fanG = (R0, q, rings) => { const wire = metal('#e2e5e7', .22), tor = r => { const m = new T.TorusGeometry(r * U, .42 * U, 8, 72); return S(new T.Mesh(m, wire), null, 2.2 * U); };
    const bars = [45, 135].flatMap(a => [-1.6, 1.6].map(o => { const b = k.box(q * 2.83 * U, .8 * U, .8 * U, '#000').geometry.clone(); b.translate(0, o * U, 0); b.rotateZ(a * Math.PI / 180); return b; }));
    const bl = Array.from({ length: 7 }, (_, i) => { const s = k.plate([[14, -6], [R0 * .92, -15], [R0 * .97, 2], [16, 7]].map(v => v.map(n => n * U)), .3 * U, '#000', .001).geometry; s.rotateZ(i * Math.PI * 2 / 7); return s.index ? s.toNonIndexed() : s; });
    const c = R0 * 1.0, oct = [[-c, c * .74], [-c * .74, c], [c * .74, c], [c, c * .74], [c, -c * .74], [c * .74, -c], [-c * .74, -c], [-c, -c * .74]].reverse().map(v => v.map(n => n * U)), wr = (cl, dy) => { const b = k.box(15 * U, .8 * U, .5 * U, basic(cl)); b.geometry.rotateZ(-.42); return S(b, null, .9 * U, 25 * U, (-15 + dy) * U); };
    return [S(k.plate(oct, .1 * U, hole, .001)), { geo: join(bl), mat: pl('#1c1d1f', 1.25), z: .15 * U }, S(k.cyl(16 * U, .7 * U, pl('#17181a', 1.2))), S(k.cyl(14.6 * U, .2 * U, pl('#aab0b2')), null, .7 * U), S(k.box(28 * U, 5.4 * U, .1 * U, pl('#101112')), null, .9 * U, 0, 5 * U), wr('#7c1c18', 2.4), wr('#8a7a22', -.4), wr('#141414', 1), ...rings.map(tor), { geo: join(bars), mat: wire, z: 1.5 * U },
      ...[[-q, -q], [-q, q], [q, -q], [q, q]].flatMap(([x, y]) => [S(k.ring(4.7 * U, 3.4 * U, 2.6 * U, wire), null, 0, x * U, y * U), S(k.cyl(3.5 * U, 3.4 * U, metal('#c8ccce', .3), { top: 2.8 * U }), null, 0, x * U, y * U), S(k.box(3.4 * U, .8 * U, .1 * U, hole), null, 3.4 * U, x * U, y * U), S(k.box(.8 * U, 3.4 * U, .1 * U, hole), null, 3.4 * U, x * U, y * U)])]; };
  /* small printed pictures of switch positions: 0 = up, 1 = down */
  const dipPic = (p, x, y, L, s = 1) => { const w = 1.35 * s, n = L.length; p.line(WH, .3, [px(x), py(y + 1 * s)], [px(x), py(y - 1 * s)]); p.line(WH, .3, [px(x + n * w + 1 * s), py(y + 1 * s)], [px(x + n * w + 1 * s), py(y - 1 * s)]); L.forEach((d, i) => p.fill(WH, px(x + .65 * s + i * w), py(y + (d ? 1 * s : 0)), px(x + .65 * s + w * .8 + i * w), py(y - (d ? 0 : 1 * s)))); };
  const onoff = (p, x, y, r = 1.6) => { const g = p.g, X = px(x) - p.x0, Y = p.y1 - py(y); g.strokeStyle = WH; g.lineWidth = .45; g.beginPath(); g.arc(X, Y, r, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(X, Y - r * 1.45); g.lineTo(X, Y - .1); g.stroke(); };
  /* rack ear: L-shaped plate; slots = heights, w = width at the front, hang = holes and screws on the side plate */
  const ears = (w, wIn, dep, slots, sideY, cut, side) => { for (const s of [-1, 1]) {
    const e = new T.Shape(), c = 1.8, P = [[c, 0], [w, 0], [w, H], [c, H], [0, H - c], [0, c]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]); (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
    for (const [sx, y] of slots) { const h = new T.Path(), X = s * (240 - sx), Y = H - y; h.absarc((X + 2.2) * U, Y * U, 3.5 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.2) * U, Y * U, 3.5 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
    const g = new T.Group(), ear = k.ext(e, 2.3 * U, earM, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -2.4 * U);
    const L = k.group(g, s * wIn * U, 0, 0); L.rotation.y = s * Math.PI / 2; const [y0, y1] = sideY, c2 = cut, sd = q => q.map(([d, y]) => [s * d, H - y]);
    const Q = [[0, y0], [dep - c2, y0], [dep, y0 + c2], [dep, y1 - c2], [dep - c2, y1], [0, y1]].map(([d, y]) => [s * d * U, (H - y) * U]), sp = k.plate(s < 0 ? Q : Q.reverse(), 2 * U, earM, .3 * U); sp.castShadow = sp.receiveShadow = true; L.add(sp); sp.position.z = -1 * U;
    const Gs = k.group(L, 0, 0, 1 * U), B = k.group(L, 0, 0, .05 * U); side({ G: Gs, B, sd, s }); k.part('ears', g, { press: 0, zoom: 5 }); } };
  /* D-sub connector: w x h = metal shell, rows = pins per row, pitch in mm, nx = distance of the nuts from the middle, pins = gold pins instead of holes */
  const dsub = (w, h, rows, pitch, nx, gold, gap = 2.84) => { const sl = 1.1, P = (a, b, r) => k.plate([[-a, b], [-a + sl, -b], [a - sl, -b], [a, b]].map(q => q.map(v => v * U)), r * U, metal('#c4c8ca', .3), .5 * U), L = rows.flatMap((n, j) => Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * pitch, (rows.length > 1 ? (j ? -.5 : .5) : 0) * gap]));
    return [S(P(w / 2, h / 2, 2.2)), { ...S(k.plate([[-w / 2 + 1.1, h / 2 - 1], [-w / 2 + 2, -h / 2 + 1], [w / 2 - 2, -h / 2 + 1], [w / 2 - 1.1, h / 2 - 1]].map(q => q.map(v => v * U)), .3 * U, pl(gold ? '#101112' : '#2b2f36', 1.2), .001)), z: 2.75 * U }, pin(gold ? .5 : Math.min(.62, pitch * .3), L, gold ? 1.6 : .1, gold ? brass : hole, 3.06), ...[-1, 1].flatMap(s => [S(k.cyl(2.7 * U, 3.4 * U, metal('#d5d8da', .28), { seg: 6 }), null, 0, s * nx * U), S(k.cyl(1.3 * U, .1 * U, hole), null, 3.42 * U, s * nx * U)])]; };
  const bnc = () => [S(k.cyl(7.6 * U, .8 * U, metal('#b9bdbf', .35))), lathe([[4.2, .8], [6.2, .8], [6.2, 2.4], [4.8, 2.8], [4.8, 11.6], [4, 11.6], [4, 1.4]], metal('#cfd3d5', .25)), ...[-1, 1].map(s => S(k.box(2.4 * U, 1.8 * U, 1.8 * U, metal('#cfd3d5', .25)), null, 8 * U, s * 5.4 * U)), S(k.cyl(3.9 * U, 5 * U, pl('#e6e2d2', 1.1))), S(k.cyl(1.1 * U, 7.5 * U, metal('#d8a94e', .3))), S(k.cyl(.5 * U, 7.6 * U, hole))].map(l => l.geo ? l : S(l));
  /* 4-pin XLR with pins, silver shell */
  const xlr4 = () => [S(k.ring(11.2 * U, 8.6 * U, 2.6 * U, metal('#aeb3b5', .35))), S(k.cyl(8.6 * U, .5 * U, pl('#08090a'))), pin(1, [[-3.4, .2], [4.2, .9], [2.5, -2.5], [-1.6, -3.1]], 1.9, brass, .3), S(k.box(1.4 * U, 1.2 * U, 1.8 * U, metal('#7a7f82', .4)), null, .3 * U, 0, -7.8 * U), ...flange()];

  /* ================= chassis: dimension drawings in the manuals ================= */
  const PANEL = MRX ? '#8f9092' : '#9a9ba0', BAND = '#c3c8cf', FI = '#141516', BLACK = '#26272a', bodyM = pl('#1f2021', 1), earM = pl('#191a1b', 1.2), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
  box(429, H - .6, D - 6, bodyM, 0, H / 2, -3); box(429.4, H, 6, pl(PANEL), 0, H / 2, D / 2 - 3.1);
  const Up = k.group(M, 0, (H - .3) * U, 0); Up.rotation.x = -Math.PI / 2; many(Up, null, [50.6, 166, 265.6, 381].map(x => [x - 215, -(D / 2 - 18)]), phil(3.6, .4), { z: .02 * U });
  { const g = new T.Group(); g.add(k.rbox(200 * U, 100 * U, .25 * U, 2 * U, pl('#26282a', 1.15), .001)); k.put(Up, g, (ONE ? 104.8 : 100) * U, (D / 2 - (ONE ? 55 : 61)) * U, 0); k.part('toplabel', g, { press: 0, zoom: 5 }); }
  const dep = ONE ? 126 : 80;
  ears(25.4, 215, dep, [[8.6, 6.2], [8.6, H - 6.2]], [0, H], 1.5, ({ G: g, B, sd, s }) => {
    many(g, null, sd(ONE ? [[22.5, 22], [119.5, 22]] : [[31, 20], [31, 68], [73, 20], [73, 68]]), phil(3.9, 2));
    /* the manual draws the slots and the ringed screw on one side of the MTX3 */
    if (ONE && s > 0) { many(B, 'vent', sd([12.2, 32.7].flatMap(y => seq(D - 81.5, 10, 4.05).map(d => [d, y]))), [S(k.rbox(2 * U, 16.4 * U, .1 * U, .98 * U, pl('#020203'), .001))], { press: 0, zoom: 4 }); many(B, null, sd([[D - 27, 34]]), [S(k.cyl(6.6 * U, .15 * U, pl('#0c0c0d'))), ...phil(4.3, .8)]); }
  });

  /* ================= print on the front ================= */
  const LX = seq(160.4, 8, 8.5), Y1 = 12 + O;
  const wide = (p, s, x, y, h, f, c, w = 700, al = 'left') => { const g = p.g; g.save(); g.translate(px(x) - p.x0, p.y1 - py(y)); g.scale(f, 1); g.fillStyle = c; g.font = `${w} ${h * 1.38}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, h * .06); g.restore(); };
  /* the word Dante, without the maker's sign */
  const dante = (p, x, y, h, c) => wide(p, 'Dante', x, y, h, 1.02, c, 600);
  const front = (x0, x1) => sheet(F, px(x0), .3, px(x1), H - .3, 11, p => {
    const t0 = TXT(p), t = (s, x, y, h, al, c = FI) => t0(s, x, y + O, h, c, al), l = (w, ...q) => p.line(FI, w, ...q.map(([x, y]) => [px(x), py(y + O)])), B = (c, a, b, x, y, r, w) => w ? p.box(c, px(a), py(y + O), px(x), py(b + O), r, w) : p.round(c, px(a), py(y + O), px(x), py(b + O), r);
    p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1); if (MRX) B(BAND, 35.6, 5.2, 444.6, 41.2, 2.2);
    if (x0 < 200) {
      wide(p, 'YAMAHA', 45.2, 10.2, 7.7, .9, FI); wide(p, MRX ? 'SIGNAL  PROCESSOR' : 'MATRIX  PROCESSOR', 81.4, 12.9, 1.9, 1.3, FI, 600); wide(p, { mtx3: 'MTX3', mtx5: 'MTX5-D', mrx7: 'MRX7-D' }[model], 111.5, 11.6, 4.9, 2.15, FI);
      t('PEAK', 156, 18, 2.2, 'right'); t('SIGNAL', 156, 24, 2.2, 'right'); t('SIGNAL', 156, 30, 2.2, 'right');
      B(FI, 124.3, 21.8, 142.6, 26.5, 1, .35); l(.35, [142.6, 25], [143.8, 26.7], [225.5, 26.7]); t('INPUT', 133.4, 24.2, 2.8); B(FI, 124, 27.8, 143, 32.6, 1); l(.35, [142, 32.5], [225.5, 32.5]); t('OUTPUT', 133.4, 30.2, 2.8, 'center', MRX ? BAND : PANEL);
      LX.forEach((x, i) => t(String(i + 1), x, 12.7, 2.6));
    } else {
      t('PRESET', 251.4, MRX ? 13.4 : 15, 2.6); if (MRX) B('#0a0a0b', 238, 15.6, 299.2, 32.4, 3.2); const w = MRX ? '#dfe3e5' : FI; t('ENTER', 290.4, 17.9, 2.4, 'center', w);
      const G = p.g; G.fillStyle = w; const d = (x, y) => { G.beginPath(); G.arc(px(x) - p.x0, y + O, .32, 0, 7); G.fill(); }; seq(264.6, 18, 1.24).forEach(x => d(x, 24)); [21.2, 22.5, 25.5, 26.8].forEach(y => d(279.9, y));
      G.fillStyle = FI; for (const [y, s] of [[9.4, -1], [38.7, 1]]) { G.beginPath(); G.moveTo(px(277.8) - p.x0, y + O - s * 1); G.lineTo(px(282) - p.x0, y + O - s * 1); G.lineTo(px(279.9) - p.x0, y + O + s * 1); G.fill(); }
      const L = (s, x, y) => t(s, x, y, 2.1, 'left'); L('ALERT', 313.4, 12); L('POWER', 335.4, 12); L('YDIF', 335.4, 24); L('SCHEDULER', 335.4, 30); L('SD/ACT', 335.4, 36);
      if (ONE) L('NETWORK', 335.4, 18); else { B(FI, 307.7, 15, 329.8, 39, 1.8, .35); L('PRIMARY', 313.4, 18); L('SECONDARY', 313.4, 24); l(.25, [313.5, 30], [316.2, 30], [316.2, 36], [313.5, 36]); L('SYNC', 317.4, 33); dante(p, MRX ? 293.5 : 310.5, MRX ? 59.6 : 65, 3.6, FI); }
      { const X = px(435.6) - p.x0, Y = (ONE ? 10.6 : 32.6), r = 1.95; G.strokeStyle = FI; G.lineWidth = .4; G.beginPath(); G.arc(X, Y, r, -Math.PI / 2 + .55, Math.PI * 1.5 - .55); G.stroke(); G.beginPath(); G.moveTo(X, Y - 2.6); G.lineTo(X, Y); G.stroke(); }
    }
  }, { z: .15 * U });
  front(25.4, 240); front(240, 454.6);

  /* ================= front parts ================= */
  const zz = .5 * U, ZZ = { z: zz }, chrome = metal('#c9cccd', .3), D2 = '#3d3f41';
  const COL = { g: '#8fe33a', r: '#ff4a44', y: '#ffb92e', o: '#ff9a3a' };
  const lamp = (id, key, c, x, y) => { const g = new T.Group(); g.add(k.ring(1.65 * U, 1.3 * U, .2 * U, pl('#4a4c4d'))); const a = k.cyl(1.35 * U, .7 * U, new T.MeshBasicMaterial({ color: lin(D2), toneMapped: false }), { top: 1.05 * U }); g.add(a); k.put(F, g, px(x) * U, py(y + O) * U, zz * .5); k.part(id, g, { press: 0, zoom: 2.2 }); live(s => { const v = BOX.light(s, key); a.material.color.copy(v ? lin(COL[c]) : lin(D2)); if (v && v != 1) a.material.color.multiplyScalar(.72); }); };
  const row = (id, y) => fix(F, id, LX.map(x => [x, y + O]), [S(k.ring(1.65 * U, 1.3 * U, .2 * U, pl('#4a4c4d'))), S(k.cyl(1.35 * U, .7 * U, basic(D2), { top: 1.05 * U }))], { z: zz * .5, zoom: 2.4 }); row('peak', 18); row('sigin', 24); row('sigout', 30);
  lamp('alert', 'al', 'r', 311, 12); lamp('pwrled', 'pw', 'g', 333, 12); lamp('ydled', 'yd', 'g', 333, 24); lamp('schled', 'sc', 'y', 333, 30); lamp('sdled', 'sd', 'y', 333, 36);
  if (ONE) lamp('netled', 'net', 'g', 333, 18); else { lamp('danteled', 'pr', 'g', 311, 18); lamp('danteled', 'se', 'g', 311, 24); lamp('syncled', 'sg', 'g', 311, 30); lamp('syncled', 'so', 'o', 311, 36); }
  /* cover of the memory card slot, with a hex screw */
  { const g = new T.Group(), cm = pl(MRX ? '#cdd1d6' : '#a5a6aa', 1.02), P = [[-22, 4.4], [-20.2, 6.2], [17.4, 6.2], [19.2, 4.6], [21.6, 4.6], [21.6, -4.6], [19.2, -4.6], [17.4, -6.2], [-20.2, -6.2], [-22, -4.4]].reverse().map(q => q.map(v => v * U)); g.add(k.plate(P.map(([x, y]) => [x * 1.012, y * 1.05]), .1 * U, pl('#2b2c2e'), .001)); g.add(k.put(g, k.plate(P, .7 * U, cm, .25 * U), 0, 0, .05 * U));
    k.put(g, k.box(.35 * U, 9.8 * U, .5 * U, pl('#0b0b0c')), 22 * U, 0, 0); const q = new T.Group(); q.add(k.cyl(2.7 * U, 1.9 * U, metal('#26272a', .4), { top: 2.4 * U })); k.put(q, k.cyl(1.45 * U, .1 * U, pl('#020202'), { seg: 6 }), 0, 0, 1.9 * U); k.put(g, q, -18.9 * U, 0, .7 * U); k.put(F, g, px(64.2) * U, py(24.3 + O) * U, .2 * U); k.part('sdslot', g, { press: 0, zoom: 3 }); }
  /* two red digits behind a dark window; they follow the working copy */
  { const g = new T.Group(); g.add(k.frame(22.6 * U, 13.6 * U, .8 * U, .9 * U, 1.4 * U, pl('#17181a', 1.5))); g.add(k.box(21.4 * U, 12.4 * U, .3 * U, pl('#070707'))); const SEG = [[0, 3.3, 1], [1.75, 1.65, 0], [1.75, -1.65, 0], [0, -3.3, 1], [-1.75, -1.65, 0], [-1.75, 1.65, 0], [0, 0, 1]], N = ['012345', '12', '01346', '01236', '1256', '02356', '023456', '012', '0123456', '012356']; const on = lin('#ff4433'), of = lin('#2a0d0c'), digs = [-3.6, 4.6].map(dx => SEG.map(([x, y, h]) => { const m = k.box((h ? 2.9 : .75) * U, (h ? .75 : 2.7) * U, .08 * U, new T.MeshBasicMaterial({ color: of.clone(), toneMapped: false })); k.put(g, m, (dx + x + y * .12) * U, y * U, .3 * U); return m; }));
    live(s => { const n = BOX.shows(s), c = s.sel != null && !s.al ? on.clone().multiplyScalar(.55) : on; digs.forEach((d, i) => d.forEach((m, j) => m.material.color.copy(n && N[+n[i]].includes(String(j)) ? c : of))); }); k.put(F, g, px(251.6) * U, py(23.8 + O) * U, zz); k.part('display', g, { press: 0, zoom: 2.4 }); }
  const key = (id, x, y, w) => { const g = new T.Group(); g.add(k.rbox((w + .7) * U, (w + .7) * U, .2 * U, .7 * U, pl('#050505'), .001)); g.add(k.rbox(w * U, w * U, 1.9 * U, .7 * U, pl('#36373b', 1.35), .35 * U)); k.put(F, g, px(x) * U, py(y + O) * U, zz); k.part(id, g, { zoom: 2.4 }); }; key('updown', 279.9, 15.8, 7.3); key('updown', 279.9, 32, 7.3); key('enter', 290.6, 24, MRX ? 6.6 : 7.3);
  /* air slots: six-sided openings, with three ribs on the MTX3 and a mesh on the others */
  { const hexS = r => { const sh = new T.Shape(), P = seq(0, 6, 1).map(i => { const a = Math.PI / 6 + i * Math.PI / 3; return [Math.cos(a) * r * U, Math.sin(a) * r * .966 * U]; }), m = (q, w, f) => [q[0] + (w[0] - q[0]) * f, q[1] + (w[1] - q[1]) * f]; P.forEach((a, i) => { const s = m(a, P[(i + 5) % 6], .16), e = m(a, P[(i + 1) % 6], .16); i ? sh.lineTo(...s) : sh.moveTo(...s); sh.quadraticCurveTo(...a, ...e); }); sh.closePath(); return sh; };
    const A = [373.1, 385.5], C = [366.9, 379.3, 391.7], rows = ONE ? [[A, 12.4], [C, 23.5], [A, 34.6]] : [[A, 13.2], [C, 24], [A, 34.8], [C, 45.6], [A, 56.3], [C, 67.1], [A, 77.9]], pts = b => rows.filter(([, y]) => !b || (b == 2) == (y > 30 && y < 60)).flatMap(([X, y]) => X.map(x => [x, y]));
    if (ONE) { const rib = a => { const q = k.box(1.9 * U, 5.1 * U, .5 * U, '#000'); q.geometry.translate(0, 2.5 * U, 0); q.geometry.rotateZ(a); return q; }; fix(F, 'frontvent', pts(), [S(k.ext(hexS(5.95), .1 * U, hole, .001)), ...[Math.PI, Math.PI / 3, -Math.PI / 3].map(a => S(rib(a), pl('#26272a', 1.35), .05 * U))], ZZ); }
    else { /* round holes, cut off at the edge of the six-sided opening */
      const hx = seq(0, 6, 1).map(i => { const a = Math.PI / 6 + i * Math.PI / 3; return [Math.cos(a) * 5.7, Math.sin(a) * 5.5]; }), clip = P => hx.reduce((Q, a, i) => { const b = hx[(i + 1) % 6], f = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); return Q.flatMap((p, j) => { const q = Q[(j + 1) % Q.length], u = f(p), v = f(q), t = u / (u - v), c = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; return u >= 0 ? v >= 0 ? [p] : [p, c] : v >= 0 ? [c] : []; }); }, P);
      const dots = [[0, 0], ...seq(0, 6, 1).map(i => [Math.cos(i * Math.PI / 3) * 3.5, Math.sin(i * Math.PI / 3) * 3.4]), ...seq(0, 6, 1).map(i => [Math.cos(Math.PI / 6 + i * Math.PI / 3) * 6.06, Math.sin(Math.PI / 6 + i * Math.PI / 3) * 5.9])].map(([x, y]) => clip(seq(0, 20, 1).map(i => [x + Math.cos(i * Math.PI / 10) * 1.45, y + Math.sin(i * Math.PI / 10) * 1.45]))).filter(P => P.length > 2), holes = join(dots.map(P => k.plate(P.map(q => q.map(v => v * U)), .03 * U, '#000', .001).geometry));
      for (const b of MRX ? [1, 2] : [0]) fix(F, 'frontvent', pts(b), [S(k.ext(hexS(6.1), .06 * U, pl('#d9dcdf'), .001)), S(k.ext(hexS(5.85), .1 * U, pl(b == 2 ? '#c9cdd2' : '#26272a', b == 2 ? 1 : 1.35), .001)), { geo: holes, mat: hole, z: .11 * U }], ZZ); } }
  { const g = new T.Group(), dk = pl('#141517', 1.35), YP = ONE ? 22.8 : 45; g.add(k.frame(20 * U, 29.8 * U, 1 * U, 1 * U, .8 * U, dk)); g.add(k.box(18.4 * U, 28.2 * U, .3 * U, hole)); for (const s of [-1, 1]) { const w = k.box(18 * U, 7.6 * U, .8 * U, dk); w.position.set(0, s * 10.7 * U, .5 * U); w.rotation.x = s * .1; g.add(w); const v = k.box(2.2 * U, 14 * U, .8 * U, dk); v.position.set(s * 8 * U, 0, .3 * U); g.add(v); }
    k.put(g, k.rbox(14 * U, 14 * U, 2.6 * U, .9 * U, pl('#1f2123', 1.4), .5 * U), 0, 0, .5 * U); k.put(F, g, px(420.9) * U, py(YP) * U, zz); k.part('power', g, { press: 1, zoom: 2.8 });
    fix(F, null, [[405.7, YP], [435.8, YP]], [S(k.ring(1.5 * U, 1.25 * U, .1 * U, pl('#6d6f70'))), S(k.cyl(1.3 * U, .08 * U, hole))], ZZ); }

  /* ================= print on the rear ================= */
  const r = L => L.map(([x, y]) => [x + 25, y]), AX = [265.7, 307.7, 349.7, 391.7], A1 = ONE ? 12.8 : 56.9, A2 = ONE ? 31.6 : 75.4, GP = ONE ? [[77.5, 12, 0]] : [[121.4, 18.6, 0], [121.4, 36.9, 1]], dx = ONE ? 0 : 0;
  const rear = (x0, x1) => sheet(R, px(x0), .3, px(x1), H - .3, 11, p => {
    const T0 = TXT(p), t = (s, x, y, h, al, c = WH) => T0(s, x + 25, y, h, c, al), l = (w, ...q) => p.line(WH, w, ...q.map(([x, y]) => [px(x + 25), py(y)])), G = p.g, X = x => px(x + 25) - p.x0, B = (c, a, b, x, y, q, w) => w ? p.box(c, px(a + 25), py(y), px(x + 25), py(b), q, w) : p.round(c, px(a + 25), py(y), px(x + 25), py(b), q);
    p.fill(BLACK, -300, -5, 300, H + 5); const E = (c, w, ...q) => { G.strokeStyle = c; G.lineWidth = w; G.beginPath(); q.forEach(([x, y], i) => i ? G.lineTo(X(x), y) : G.moveTo(X(x), y)); G.stroke(); };
    { const nt = (ONE ? [214] : [20, 214.5, 409.5]).flatMap(x => [[x - 8.6, 4.1], [x - 4.2, 9], [x + 4.2, 9], [x + 8.6, 4.1]]); for (const [c, d] of [['#060607', 0], ['#3a3c40', .35]]) E(c, .4, [.6, 1.2 + d], [5, 5 + d], [5, 4.1 + d], ...nt.map(([x, y]) => [x, y + d]), [425, 4.1 + d], [429.4, 1.2 + d]); E('#060607', .4, [5, 5], [5, H - 2.6], [2.5, H - 1.2]); E('#060607', .4, [425, 5], [425, H - 2.6], [427.5, H - 1.2]); if (!ONE) { E('#060607', .4, [5, 71], [11.5, 75], [11.5, 81.5], [6.5, 86.6]); E('#060607', .4, [425, 60], [417.7, 64], [417.7, 82], [424, 86.6]); } }
    const sw = (x, y, d) => { l(.25, [x, y - .8], [x, y + .8]); const W = d.length == 1 ? 2 : 3.6; l(.25, [x + W, y - .8], [x + W, y + .8]); d.forEach((q, i) => l(.55, [x + .65 + i * 1.6, y + (q ? .5 : -.5)], [x + 1.35 + i * 1.6, y + (q ? .5 : -.5)])); return x + W; }, L = (s, x, y, h = 1.75) => t(s, x, y, h, 'left');
    /* GPI */
    for (const [x, y, two] of GP) { const u = i => x + i * 3.5, yt = y - 5.7, yb = y + (ONE ? 6.2 : 5.1), o = two ? ['8', '7', '6', '5'] : ['4', '3', '2', '1'], n = ONE ? 8 : 16, last = 5 + (ONE ? 8 : 8);
      t('G', u(0), yt, 1.9); t('G', u(1), yt, 1.9); B(WH, u(2) - 1.7, yt - 1.5, u(5) + 1.7, yt + 1.6, .2); o.forEach((q, i) => t(q, u(2 + i), yt, 1.9, 'center', BLACK)); seq(0, 8, 1).forEach(i => t(String((two ? 16 : 8) - i), u(6 + i), yt, two && i < 7 ? 1.7 : 1.9)); if (ONE || two) { G.strokeStyle = WH; G.lineWidth = .22; G.beginPath(); G.arc(X(u(6)), yt, 1.35, 0, 7); G.stroke(); }
      l(.3, [u(13) + 1.9, yt - 1.7], [u(13) + 1.9, yt + 1.6]); l(.25, [u(14), yt + 1.8], [u(14), yt + .6], [u(15), yt + .6], [u(15), yt + 1.8]); l(.25, [u(14.5), yt + .6], [u(14.5), yt - .4], [u(15) + 2, yt - .4]); t('+5VDC', u(15) + 2.4, yt - .2, 1.9, 'left');
      B(WH, u(2) - 1.7, yb - 1.1, u(5) + 1.7, yb + 1.3, .1); t('OUT', u(3.5), yb + .1, 1.9, 'center', BLACK); l(.3, [u(5) + 1.7, yb + 1.2], [u(13) + 1.9, yb + 1.2], [u(13) + 1.9, yb - 1.1]); t('IN', u(9.3), yb, 1.9); t('GPI', x - 5.2, yb + (ONE ? .3 : -.2), 2.5); }
    if (ONE) {
      t('RS-232C', 78, 39, 2.5); B(WH, 111, 37.4, 121.2, 40.8, .4); t('DCP', 116.1, 39.1, 2.4, 'center', BLACK); B(WH, 138.2, 17.3, 148.4, 20.2, .5, .25); t('UNIT ID', 143.3, 18.8, 1.9); l(.25, [145.6, 17.3], [145.6, 10.5], [147.3, 10.5]);
      L('PANEL LOCK', 158.6, 16.3); l(.25, [158.6, 17.9], [184, 17.9]); L('UNLOCK', sw(159, 19.7, [0]) + .9, 19.7); L('LOCK', sw(174, 19.7, [1]) + .9, 19.7); l(.25, [173.7, 14], [173.7, 16.2], [172, 16.2]);
      l(.25, [176.3, 14], [176.3, 16.5], [188.7, 16.5], [188.7, 40], [189.7, 40]); l(.25, [178.8, 14], [178.8, 15], [181.2, 15], [181.2, 14]); l(.25, [180, 15], [180, 15.6], [197.7, 15.6], [197.7, 35.2]);
      L('START UP MODE', 189.6, 36.7); L('RESUME', sw(208.7, 36.7, [0, 0]) + .9, 36.7); L('INIT.', sw(223, 36.7, [1, 0]) + .9, 36.7); L('IP SETTING', 191, 40); L('UNIT ID', sw(208.7, 40, [0]) + .9, 40); L('PC', sw(223, 40, [1]) + .9, 40);
      B(WH, 152, 36.2, 158.6, 39.2, .2); t('OUT', 155.3, 37.7, 2, 'center', BLACK); t('IN', 184, 37.7, 2); t('YDIF', 170, 39.6, 2.5); l(.25, [155.3, 39.2], [155.3, 39.9], [165, 39.9]); l(.25, [175, 39.9], [184.2, 39.9], [184.2, 39]);
      { const q = (x, y) => p.fill(WH, px(x + 25 - 1.1), py(y + .65), px(x + 25 + 1.1), py(y - .65)); q(135.3, 37.4); q(132.6, 40.6); q(138, 40.6); l(.3, [135.3, 38], [135.3, 39.1]); l(.3, [131.4, 39.1], [139.2, 39.1]); l(.3, [132.6, 39.1], [132.6, 40]); l(.3, [138, 39.1], [138, 40]); }
      B(WH, 199, 5.5, 234.4, 32.6, 1.2, .3); t('ST IN', 229, 7.8, 2.6); t('2L', 201.6, 10.4, 2.1); t('2R', 201.8, 24.3, 2.1); t('1L', 229.7, 15.5, 2.1); t('1R', 229.7, 29.5, 2.1);
    } else {
      t('RS-232C', 211.8, 41.5, 2.5); B(WH, 190.8, 23.8, 200, 26.7, .5, .25); t('UNIT ID', 195.4, 25.3, 1.9); t('SLOT', 95.5, 78.6, 2.5);
      l(.25, [221.9, 20.4], [221.9, 21.4], [224.5, 21.4], [224.5, 20.4]); l(.25, [223.2, 21.4], [223.2, 22.2], [237, 22.2], [237, 12.8], [238, 12.8]); l(.25, [219.4, 20.4], [219.4, 23.6], [238, 23.6]); l(.25, [216.8, 20.4], [216.8, 24.8], [228.6, 24.8], [228.6, 27.8], [229.4, 27.8]); l(.25, [214.3, 20.4], [214.3, 26.1], [227.2, 26.1], [227.2, 38], [229.4, 38]);
      L('START UP MODE', 238.7, 12.8); l(.25, [238.7, 14.6], [275, 14.6]); L('RESUME', sw(239, 16.2, [0, 0]) + .9, 16.2); L('INITIALIZE', sw(257.5, 16.2, [1, 0]) + .9, 16.2); L('IP SETTING', 238.7, 19.7); l(.25, [238.7, 21.3], [261, 21.3]); L('UNIT ID', sw(239, 23.1, [0]) + .9, 23.1); L('PC', sw(253, 23.1, [1]) + .9, 23.1);
      L('PANEL LOCK', 230, 28); l(.25, [230, 29.6], [245, 29.6]); L('UNLOCK', sw(230.3, 31.4, [0]) + .9, 31.4); L('LOCK', sw(230.3, 33.8, [1]) + .9, 33.8); L('SECONDARY PORT', 230, 38.2); l(.25, [230, 39.9], [253.5, 39.9]); L('DAISY CHAIN', sw(230.3, 41.6, [0]) + .9, 41.6); L('REDUNDANT', sw(230.3, 44, [1]) + .9, 44);
      B(WH, 259, 41.6, 269, 44.9, .4); t('DCP', 264, 43.3, 2.4, 'center', BLACK); B(WH, 277.7, 40.5, 284.8, 43.4, .2); t('OUT', 281.2, 42, 2, 'center', BLACK); t('IN', 310, 42, 2); t('YDIF', 296, 44, 2.5); l(.25, [281.4, 43.4], [281.4, 44.2], [291, 44.2]); l(.25, [301, 44.2], [310.4, 44.2], [310.4, 43.2]);
      G.save(); G.fillStyle = WH; G.font = '2.9px sans-serif'; G.textAlign = 'left'; G.textBaseline = 'middle'; G.fillText('直流电源输入', X(279), 15.9); G.restore(); t('POWER IN +24V DC', 279, 20, 2.6, 'left'); for (const [x, s] of [[317.6, 0], [327.6, 1]]) { G.strokeStyle = WH; G.lineWidth = .3; G.beginPath(); G.arc(X(x), 24, 1.4, 0, 7); G.stroke(); l(.3, [x - .8, 24], [x + .8, 24]); if (s) l(.3, [x, 23.2], [x, 24.8]); }
      dante(p, 339.6 + 25, 19.8, 3.5, WH); t('/', 354.2, 19.8, 4); { const q = (x, y) => p.fill(WH, px(x + 25 - 1.2), py(y + .65), px(x + 25 + 1.2), py(y - .65)); q(360, 17.6); q(356.8, 21); q(363.2, 21); l(.3, [360, 18.2], [360, 19.4]); l(.3, [355.8, 19.4], [364.2, 19.4]); l(.3, [356.8, 19.4], [356.8, 20.4]); l(.3, [363.2, 19.4], [363.2, 20.4]); } l(.25, [337.2, 26], [337.2, 22.6], [361.6, 22.6], [361.6, 26]); t('PRIMARY', 339.8, 43.6, 2.5); t('SECONDARY', 359.2, 43.6, 2.5);
      B(WH, 378, 11.2, 417, 39.8, 1.2, .3); t('ST IN', 397.8, 13.4, 2.6); t('2L', 382, 19.6, 2.1); t('2R', 382, 33.6, 2.1); t('1L', 413.3, 19.6, 2.1); t('1R', 413.3, 33.6, 2.1);
    }
    /* INPUT and OUTPUT */
    const X0 = ONE ? 234.6 : 233.8, [n1, n2, top, bot, sg] = ONE ? [19.3, 38.1, 5.4, 41, 19] : [63, 81.7, 49.2, 84.4, 62.7];
    B(WH, X0, top, 417, bot, 1.4, .3); t('INPUT', X0 + 7.4, n1, 2.5); B(WH, X0, n2 - 1.8, X0 + 13.9, n2 + 1.7, .4); t('OUTPUT', X0 + 6.9, n2, 2.5, 'center', BLACK);
    AX.forEach((x, i) => [[x - 7.7, 8 - i * 2], [x + 7.5, 7 - i * 2]].forEach(([a, n]) => [n1, n2].forEach(y => { t(String(n), a, y, 2.1); l(.25, [a - 5, y], [a - 1.6, y]); l(.25, [a + 1.6, y], [a + 5, y]); })));
    B(WH, 406.2, sg, 416.4, sg + 3, .1); [408, 411.3, 414.6].forEach(x => { p.fill(WH, px(x + 25 - 1.2), py(sg + 3.7), px(x + 25 + 1.2), py(sg + 2)); G.fillStyle = BLACK; G.fillRect(X(x) - .35, sg + 1.6, .7, .7); });
    for (const [x, s] of [[408, 1], [411.3, 0]]) { G.fillStyle = WH; G.beginPath(); G.arc(X(x), sg + 5.7, 1.15, 0, 7); G.fill(); G.fillStyle = BLACK; G.fillRect(X(x) - .7, sg + 5.55, 1.4, .3); if (s) G.fillRect(X(x) - .15, sg + 5, .3, 1.4); } t('G', 414.6, sg + 5.7, 2);
  }, { z: .15 * U });
  rear(25.4, 240); rear(240, 454.6);

  /* ================= rear parts ================= */
  const fr = (id, L, layers, o = {}) => fix(R, id, r(L), layers, { ...ZZ, ...o });
  { const w = [[-12, 8], [12, 8], [12, -3], [7.6, -7.8], [-7.6, -7.8], [-12, -3]].map(([x, y]) => [x * U, y * U]).reverse(), Lx = [S(k.rbox(32 * U, 22.6 * U, 1.6 * U, 1.2 * U, pl('#121314', 1.45), .4 * U)), S(k.rbox(27.4 * U, 19 * U, 2.6 * U, 2.4 * U, pl('#17181a', 1.35), .5 * U)), S(k.plate(w.map(([x, y]) => [x, -y]).reverse(), 2.65 * U, hole, .001)), ...[[-7, -1.9], [7, -1.9], [0, 2.2]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, metal('#d5d8d9', .3)), null, 2.65 * U, x * U, y * U))];
    if (!ONE) Lx.forEach(q => { q.geo.rotateZ(-Math.PI / 2); }); fr('acin', [ONE ? [38, 21.8] : [19.6, 51.5]], Lx); }
  fr('gscrew', [ONE ? [15, 34.6] : [20, 78.5]], [S(k.cyl(4.9 * U, .4 * U, metal('#d5d8da', .4))), S(k.cyl(4.6 * U, .6 * U, pl('#101112', 1.2))), ...phil(3.9, 1.9, '#6a6d6f')]);
  /* fan behind the slots of the 2U models */
  if (!ONE) { const full = [28, 32.4, 36.6, 40.9, 45.2, 49.5, 53.8, 58, 62.3], short = [19.5, 23.7, 66.5, 70.8], rowsV = [...full.flatMap(y => [[43.8, y, 18], [64.1, y, 18], [83.8, y, 18]]), ...short.flatMap(y => [[48.4, y, 9.2], [64.1, y, 18], [79.4, y, 9.2]]), [64.1, 15.3, 18], [64.1, 75.2, 18]], g = new T.Group(), g0 = [], g1 = []; const at = (q, x, y, zz) => { const a = q.geometry.clone(); a.translate((x - 64.1) * U, (45.2 - y) * U, zz * U); return a; };
    for (const [x, y, w] of rowsV) { g0.push(at(k.rbox(w * U, 2 * U, .08 * U, .98 * U, '#000', .001), x, y, 0)); const h = Math.sqrt(Math.max(0, 196 - (y - 45.2) ** 2)), a = Math.max(x - w / 2 + .6, 64.1 - h), b = Math.min(x + w / 2 - .6, 64.1 + h); if (b > a + .5) g1.push(at(k.box((b - a) * U, 1.5 * U, .03 * U, '#000'), (a + b) / 2, y, .08)); }
    g.add(new T.Mesh(join(g0), hole)); g.add(new T.Mesh(join(g1), pl('#8f959a'))); k.put(R, g, px(89.1) * U, py(45.2) * U, zz); k.part('vent', g, { press: 0, zoom: 3 }); fr(null, [[39, 20], [89, 20], [39, 70], [89, 70]], [S(k.cyl(4.3 * U, .3 * U, pl('#17181a', 1.3))), ...phil(3.9, 2.2)]);
    const s = new T.Group(); s.add(k.rbox(119 * U, 39 * U, 1 * U, .4 * U, pl('#1c1d1f', 1.2), .2 * U)); for (const x of [-55.6, 55.6]) for (const q of phil(3.9, 1.6)) { const m = new T.Mesh(q.geo, q.mat); k.put(s, m, x * U, 0, (1 + (q.z || 0) / U) * U); } k.put(R, s, px(186) * U, py(65.6) * U, zz); k.part('slot', s, { press: 0, zoom: 3 }); }
  /* 16-pin GPI socket */
  { const gr = pl('#37a04c', 1.1), PX = seq(-26.25, 16, 3.5), tooth = join(PX.flatMap(x => [[x - 1.1, 2.4], [x + 1.1, 2.4]].map(([a, b]) => { const q = k.box(1 * U, 1.1 * U, 2.6 * U, '#000').geometry.clone(); q.translate(a * U, b * U, 0); return q; }))), wall = join(PX.slice(1).map(x => { const q = k.box(.35 * U, 5.4 * U, 1.8 * U, '#000').geometry.clone(); q.translate((x - 1.75) * U, 0, 0); return q; }));
    fr('gpi', GP.map(([x, y]) => [x + 26.25, y]), [S(k.frame(56.6 * U, 6.8 * U, 3 * U, .7 * U, .3 * U, gr)), S(k.box(55.4 * U, 5.6 * U, .4 * U, pl('#0c120e'))), { geo: tooth, mat: gr, z: 0 }, { geo: wall, mat: gr, z: 0 }, pin(.45, PX.map(x => [x, -.4]), 2.2, metal('#e6d9a8', .3), .3)], { zoom: 3.2 }); }
  /* unit number switch: a blue disc with 0 to F */
  { const g = new T.Group(); g.add(k.rbox(10 * U, 10 * U, 1.8 * U, .4 * U, pl('#1c8fd0', 1.5), .15 * U)); for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 - i * Math.PI / 8; k.put(g, k.text('0123456789ABCDEF'[i], { h: 1.15 * U, color: '#ffffff' }), Math.cos(a) * 3.8 * U, Math.sin(a) * 3.8 * U, 1.86 * U); }
    const q = new T.Group(); q.add(k.cyl(2.5 * U, .3 * U, pl('#b9d9ea', 1.4))); for (const [w, h] of [[.7, 2.8], [2.8, .7]]) q.add(k.put(q, k.box(w * U, h * U, .1 * U, pl('#3f4a50')), 0, 0, .3 * U)); q.add(k.put(q, k.plate([[-.7, -1.3], [0, -2.4], [.7, -1.3]].map(v => v.map(n => n * U)), .12 * U, pl('#3f4a50'), .001), 0, 0, .3 * U)); q.position.z = 1.8 * U; g.add(q); live(s => { q.rotation.z = -s.id * Math.PI / 8; }); k.put(R, g, px((ONE ? 152.4 : 195.4) + 25) * U, py(ONE ? 10.4 : 16.5) * U, zz); k.part('unitid', g, { press: 0, zoom: 2.2 }); }
  dip8(R, 'dip', (ONE ? 172 : 215.6) + 25, ONE ? 9.6 : 15.7);
  fr('rs232', [ONE ? [78, 29.7] : [211.9, 34]], (() => { const D9 = dsub(17.4, 9.6, [5, 4], 2.75, 12.5, 1), f = k.rbox(19.6 * U, 11.4 * U, .8 * U, 3 * U, metal('#b9a67c', .4), .2 * U); return [S(f), ...D9]; })());
  /* RJ-45 sockets in a metal shell */
  const jack = up => { const sh = metal('#b4b8ba', .4), s = up ? -1 : 1, o = [[-5.9, 3.9], [5.9, 3.9], [5.9, -2.6], [3.6, -2.6], [3.6, -4.6], [2, -4.6], [2, -6], [-2, -6], [-2, -4.6], [-3.6, -4.6], [-3.6, -2.6], [-5.9, -2.6]].map(([x, y]) => [x * U, y * s * U]), sp = join(seq(-3.6, 8, 1.03).map(x => { const q = k.box(.45 * U, 2.6 * U, .12 * U, '#000').geometry.clone(); q.translate(x * U, s * 2.2 * U, 0); return q; })); return [S(k.rbox(16 * U, 13.8 * U, 1.4 * U, .5 * U, sh, .2 * U)), S(k.plate(up ? o : o.reverse(), 1.45 * U, pl('#040405'), .001)), { geo: sp, mat: brass, z: 1.46 * U }, ...[-1, 1].map(q => S(k.box(.9 * U, 2 * U, .7 * U, chrome), null, 1.3 * U, q * 6.4 * U, s * 1 * U))]; };
  const JY = ONE ? 28.8 : 33.3; fr('dcp', [[ONE ? 116 : 264, JY]], jack()); if (ONE) fr('network', [[135.3, JY]], jack()); else { fr('primary', [[340, 33.6]], jack(1)); fr('secondary', [[359, 33.6]], jack(1)); }
  fr('ydout', [[ONE ? 160 : 286, JY]], jack()); fr('ydin', [[ONE ? 179 : 305, JY]], jack());
  /* phono jacks: white = left, red = right */
  const rca = c => [S(k.cyl(5.4 * U, .8 * U, pl('#0b0b0c', 1.2))), lathe([[4.3, .8], [4.3, 8.6], [3.6, 9], [3.6, 7.6], [2.2, 7.6]], metal('#c9cccd', .3)), S(k.ring(3.6 * U, 1.7 * U, 7.8 * U, pl(c, 1.25))), S(k.cyl(1.75 * U, .3 * U, hole))].map(q => q.geo ? q : S(q));
  { const xs = ONE ? [208.2, 222] : [391.6, 405.4], ys = ONE ? [15, 29.2] : [19.5, 33.6]; fr('stin', xs.map(x => [x, ys[0]]), rca('#e9ebec')); fr('stin', xs.map(x => [x, ys[1]]), rca('#d8262b')); }
  /* screw terminal, not used yet */
  if (!ONE) { const nick = metal('#d3d2c8', .3), wall = pl('#141517', 1.4), xs = [-5, 5]; fr('dc24', [[322.4, 14]], [S(k.box(21.6 * U, 16 * U, 1 * U, wall)), ...[-10.2, 0, 10.2].map(x => S(k.box(1.3 * U, 16 * U, 8 * U, wall), null, 0, x * U)), ...xs.flatMap(x => [S(k.box(7.6 * U, 9.6 * U, 1.4 * U, nick), null, 1 * U, x * U, 0), S(k.cyl(3.3 * U, 1.6 * U, nick), null, 2.4 * U, x * U, 0), S(k.box(4.2 * U, .8 * U, .1 * U, hole), null, 4 * U, x * U, 0), S(k.box(.8 * U, 4.2 * U, .1 * U, hole), null, 4 * U, x * U, 0)])]); }
  /* green sockets with six pins: two channels each */
  { const gr = pl('#37a04c', 1.15), dg = pl('#1a6430', 1.2), PX = seq(-12.7, 6, 5.08), cp = (q, L, zz) => join(L.map(([x, y]) => { const a = q.geometry.clone(); a.translate(x * U, y * U, zz * U); return a; }));
    const euro = () => [S(k.frame(32.6 * U, 8.6 * U, 2.6 * U, .9 * U, .3 * U, gr)), S(k.box(31 * U, 7.2 * U, .4 * U, dg)), { geo: cp(k.cyl(2.35 * U, .5 * U, '#000', { seg: 24 }), PX.map(x => [x, -.7]), .4), mat: gr, z: 0 }, { geo: cp(k.cyl(1.85 * U, .1 * U, '#000', { seg: 24 }), PX.map(x => [x, -.7]), .9), mat: dg, z: 0 }, { geo: cp(k.box(1.3 * U, 1.1 * U, 2.2 * U, '#000'), seq(-10.16, 5, 5.08).map(x => [x, -3.2]), .3), mat: gr, z: 0 }, pin(.62, PX.map(x => [x, -.7]), 1.7, metal('#e6d9a8', .3), .9), ...[-11.7, -4.9, 3.6, 10.4].map(x => S(k.box(3.4 * U, 1.8 * U, .9 * U, pl('#232527', 1.3)), null, 0, x * U, 5.1 * U))];
    fr('input', AX.map(x => [x, A1]), euro(), { zoom: 3.2 }); fr('output', AX.map(x => [x, A2]), euro(), { zoom: 3.2 }); fr(null, [A1, A2].flatMap(y => [244.7, 286.7, 328.7, 370.7, 412.7].map(x => [x, y])), phil(2.7, 1)); }
  fr(null, ONE ? [[8, 8.4], [214, 5.6], [214.5, 22], [421.7, 8.3], [69.8, 11.2], [137.9, 11.2], [102.5, 28], [148, 28], [189.8, 11.2], [193, 28]] : [[7.5, 8], [20, 5.3], [7.8, 78.2], [214.5, 5.6], [409.5, 5.6], [421.6, 8], [421, 68.5], [113.4, 17.6], [181.3, 17], [113.6, 36.4], [181.6, 36.2], [232.6, 17], [250.7, 33], [318.6, 33], [305.6, 11], [340, 11], [372.6, 33], [397.8, 26.6]], phil(2.9, 1));
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]); { const g = new T.Group(); g.position.set(-223 * U, H / 2 * U, -60 * U); scene.add(g); unsure(g, 'this side', 0, 0, 0, [-1, 0, 0]); if (!ONE) { const h = new T.Group(); h.position.set(223 * U, H / 2 * U, -60 * U); scene.add(h); unsure(h, 'this side', 0, 0, 0, [1, 0, 0]); } }
}

Guide({ ...CONTENT, build });
}
