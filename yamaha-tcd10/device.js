/* Yamaha TCD10 touchscreen control device: 3D model and the Guide() call. Texts are in content.js.
   Measured from the drawings in the user guide (pages 6 and 17); colors from Yamaha's product photos. x and y = mm from the top left corner of the face. */
{
const U = 1 / 20;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const OFF = model == 'off', W = 246, HH = 168, D = 13, HALF = W / 2, H = HH / 2;
  {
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

  const seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d), LT = '#dfe3ec';
  /* print on a transparent sheet */
  const ink = (face, x0, y0, x1, y1, ppm, draw, zz = .06) => { const w = x1 - x0, h = y1 - y0, map = tex(w * ppm, h * ppm, g => { g.setTransform(ppm, 0, 0, ppm, 0, 0); g.translate(-x0, -y0); draw(g, (s, x, y, h2, al = 'center', c = LT, f = 0, wt = 600, fam = FONT) => { g.save(); g.translate(x, y); g.fillStyle = c; g.font = `${wt} ${h2 * 1.38}px ${fam}`; if (f) g.scale(f / g.measureText(s).width, 1); g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, h2 * .06); g.restore(); }, (w2, c, ...P) => { g.strokeStyle = c; g.lineWidth = w2; g.lineJoin = 'miter'; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }, (x, y, w2, h2, r = 1.4, lw = .4) => { g.strokeStyle = LT; g.lineWidth = lw; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w2, y, x + w2, y + h2, r); g.arcTo(x + w2, y + h2, x, y + h2, r); g.arcTo(x, y + h2, x, y, r); g.arcTo(x, y, x + w2, y, r); g.closePath(); g.stroke(); }); });
    const m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), glow(map)); m.raycast = () => {}; m.renderOrder = 2; k.put(face, m, px((x0 + x1) / 2) * U, py((y0 + y1) / 2) * U, zz * U); return map; };
  const at = (face, id, x, y, g, o = {}) => { k.put(face, g, px(x) * U, py(y) * U, o.z ?? .02 * U); if (id) k.part(id, g, { press: 0, zoom: 3, ...o }); return g; };
  const rr = (w, h, r) => { const s = new T.Path(), a = w / 2 * U, b = h / 2 * U, q = r * U; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.absarc(a - q, -b + q, q, -Math.PI / 2, 0, false); s.lineTo(a, b - q); s.absarc(a - q, b - q, q, 0, Math.PI / 2, false); s.lineTo(-a + q, b); s.absarc(-a + q, b - q, q, Math.PI / 2, Math.PI, false); s.lineTo(-a, -b + q); s.absarc(-a + q, -b + q, q, Math.PI, Math.PI * 1.5, false); return s; };

  M.position.y = (HH / 2 + 4) * U;
  const BLK = pl('#17181a', 1), EDGE = pl('#242528', 1.05), path = (w, h, r, P = T.Shape) => { const s = new P(); s.setFromPoints(rr(w, h, r).getPoints(8)); return s; }, ext = (s, d, m, bev = 0) => { const o = new T.Mesh(new T.ExtrudeGeometry(s, { depth: d * U, bevelEnabled: !!bev, bevelThickness: bev * U, bevelSize: bev * U, bevelOffset: -bev * U, bevelSegments: 3, curveSegments: 12 }), m); o.castShadow = o.receiveShadow = true; return o; };
  /* body: aluminum frame, glass and rear plate */
  { const b = ext(path(W, HH, 7), D - 1, EDGE, .5); b.position.z = (-D / 2 + .5) * U; M.add(b); }
  k.put(F, k.rbox((W - 3) * U, (HH - 3) * U, .3 * U, 5.6 * U, pl('#060607', 1), .05 * U), 0, 0, -.12 * U);
  { const lw = 218.3, lh = 136.6, map = tex(1280, 800, g => { g.fillStyle = '#2a2a2b'; g.fillRect(0, 0, 1280, 800); const V = '#a06bff', t = (s, x, y, h, c) => { g.font = `600 ${h}px Arial`; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }, ch = (x, y, d, n) => { g.strokeStyle = '#8f8f92'; g.lineWidth = 2.5; for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(x - 15, y + d * 8 + i * 12); g.lineTo(x, y - d * 6 + i * 12); g.lineTo(x + 15, y + d * 8 + i * 12); g.stroke(); } };
      [['Mic 1', 685], ['Mic 2', 828], ['AV', 1012]].forEach(([s, x], i) => { g.strokeStyle = '#c9c9cb'; g.lineWidth = 3; if (i < 2) { g.beginPath(); g.arc(x - 12, 199, 8, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 12, 208); g.lineTo(x - 12, 226); g.stroke(); [10, 17].forEach(q => { g.beginPath(); g.arc(x - 4, 204, q, -.8, .8); g.stroke(); }); } else { g.strokeRect(x - 22, 190, 34, 24); [6, 12].forEach(q => { g.beginPath(); g.arc(x - 8, 218, q, 0, 7); g.stroke(); }); } t(s, x - 4, 240, 13, '#77777a'); g.fillStyle = V; g.fillRect(x + 36, 212, 8, 30); g.fillStyle = '#eee'; g.fillRect(x + 36, 190, 8, 22);
        ch(x, 292, 1, 2); ch(x, 350, 1, 1); t('-INFdB', x, 405, 21, V); ch(x, 473, -1, 1); ch(x, 524, -1, 2); g.fillStyle = '#7e7e80'; g.beginPath(); g.arc(x, 626, 37, 0, 7); g.fill(); t('ON', x, 627, 15, '#f1f1f1'); }); });
    const g = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(lw * U, lh * U), new T.MeshBasicMaterial({ map, toneMapped: false })); g.add(m); k.put(F, g, 0, 0, .28 * U); k.part('screen', g, { zoom: 13, press: 0 }); }
  /* rear, seen from behind: drawing on page 17, 1.691 px per mm */
  const q = (x, y) => [(x - 874) / 1.691, (y - 300) / 1.691], rq = (id, L, la, o = {}) => fix(R, id, L.map(([x, y]) => q(x, y)), la, { zoom: 4, z: .05 * U, ...o });
  k.put(R, k.rbox((W - 3) * U, (HH - 3) * U, .3 * U, 5.6 * U, pl('#1f2024', 1), .05 * U), 0, 0, -.12 * U);
  rq(null, [[947, 309], [1217, 309], [882, 329], [1282, 329], [882, 556], [1282, 556], [938, 575], [1082, 575], [1226, 575]], phil(2.4, .7, '#2c2d31'), { z: .18 * U });
  rq(OFF ? 'slots' : null, [[988, 350], [1176, 350]], [S(k.rbox(19 * U, 4.6 * U, .08 * U, 1 * U, hole, .01 * U))], { z: .18 * U }); rq(OFF ? 'slots' : null, [[1040, 569], [1124, 569]], [S(k.rbox(15.4 * U, 3.8 * U, .08 * U, 1 * U, hole, .01 * U))], { z: .18 * U });
  /* connector box: 11 mm deep, lower part stepped back to 8 mm */
  { const g = new T.Group(), c = q(1082.500, 442), s = new T.Shape(); [[0, -26.500], [8.2, -26.5], [8.2, -7.7], [11, -2.100], [11, 26.5], [0, 26.5]].forEach(([a, b], i) => i ? s.lineTo(a * U, b * U) : s.moveTo(a * U, b * U)); const e = ext(s, 48, BLK, .5); e.geometry.rotateY(-Math.PI / 2); e.position.x = 24 * U; g.add(e); k.put(g, k.box(1 * U, 18 * U, .5 * U, pl('#34353a', 1)), 9.8 * U, -17 * U, 8.2 * U); k.put(R, g, px(c[0]) * U, py(c[1]) * U, 0); }
  const zt = { z: 11.06 * U };
  rq('usb', [[1052, 422]], [S(k.box(7 * U, 14.8 * U, .1 * U, hole)), S(k.frame(6.2 * U, 14 * U, .7 * U, .5 * U, .3 * U, metal('#b9bcbf', .3))), S(k.box(1.6 * U, 11.6 * U, .5 * U, pl('#1e1f22', 1.2)), null, .02 * U, 1 * U)], zt);
  rq('net', [[1072.500, 422]], (() => { const s = new T.Shape(); [[-5.6, -2.8], [-4.3, -2.8], [-4.3, -4], [-3, -4], [-3, -6], [5, -6], [5, 6], [-3, 6], [-3, 4], [-4.3, 4], [-4.3, 2.8], [-5.6, 2.8]].forEach(([a, b], i) => i ? s.lineTo(a * U, b * U) : s.moveTo(a * U, b * U)); return [S(k.frame(12.4 * U, 14.6 * U, .3 * U, .5 * U, .6 * U, pl('#2b2c30', 1.1))), S(new T.Mesh(new T.ShapeGeometry(s), hole), null, .04 * U), pin(.22, Array.from({ length: 8 }, (_, i) => [3.900, (i - 3.5) * 1.1]), .3, metal('#c9a75a', .3), .05)]; })(), zt);
  { const map = tex(400, 60, g => { g.fillStyle = '#d5d6d8'; g.font = '600 34px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('USB', 90, 32); g.fillText('RJ45', 262, 32); }), o = new T.Mesh(new T.PlaneGeometry(28 * U, 4.2 * U), glow(map)); o.raycast = () => {}; const c = q(1066, 404.500); k.put(R, o, px(c[0]) * U, py(c[1]) * U, 11.1 * U); }
  /* bracket, page 6 (2.2317 px per mm) */
  { const b = (x, y) => [(x - 1042.5) / 2.2317 * U, -(y - 470.500) / 2.2317 * U], s = new T.Shape(), g = new T.Group(), mt = metal('#4a4c50', .55, .55);
    [[892, 374], [900, 366], [900, 356], [938, 356], [938, 362], [946, 370], [1140, 370], [1147, 362], [1147, 356], [1187, 356], [1187, 366], [1193, 374], [1193, 624], [1190, 628], [1117, 628], [1113, 632], [1113, 641], [1084, 641], [1084, 632], [1080, 628], [1006, 628], [1002, 632], [1002, 641], [972, 641], [972, 632], [968, 628], [895, 628], [892, 624]].forEach((p, i) => i ? s.lineTo(...b(...p)) : s.moveTo(...b(...p)));
    const win = new T.Path(), [x0, y0] = b(985, 533), [x1, y1] = b(1099, 399), r = 3 * U; win.moveTo(x0 + r, y0); win.lineTo(x1 - r, y0); win.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0); win.lineTo(x1, y1 - r); win.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2); win.lineTo(x0 + r, y1); win.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI); win.lineTo(x0, y0 + r); win.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5); s.holes.push(win);
    const HO = { hw: [[[908, 387], [1176, 387], [908, 554], [1176, 554]], 2.25], hv: [[[959, 387], [1126, 387], [959, 554], [1126, 554]], 2.15], ha: [[[1042.500, 387], [1042.500, 573]], 2.15], hb: [[[976, 470], [1109, 470]], 2.15], hc: [[[963, 404], [1122, 404], [963, 537], [1122, 537]], 1.6] };
    for (const [L, r2] of Object.values(HO)) L.forEach(p => { const h = new T.Path(), [x, y] = b(...p); h.absarc(x, y, r2 * U, 0, Math.PI * 2, true); s.holes.push(h); });
    const plate = ext(s, 1.6, mt), pg = new T.Group(); pg.add(plate); for (const x of [919, 1167]) { const [a, y] = b(x, 356), h = k.box((x > 1000 ? 18 : 17) * U, 1.6 * U, 9 * U, mt); h.geometry.translate(0, 0, -4.500 * U); h.rotation.x = .62; h.position.set(a, y, 1.5 * U); h.castShadow = true; pg.add(h); } for (const x of [987, 1098.500]) { const [a, y] = b(x, 641.500), t = k.box(13.2 * U, 1.6 * U, 10 * U, mt); t.position.set(a, y, -3.400 * U); pg.add(t); k.put(pg, k.cyl(1.7 * U, .1 * U, hole), a, y - .85 * U, -4 * U).rotation.x = Math.PI / 2; }
    g.add(pg); k.put(R, g, 0, 0, (OFF ? 55 : .35) * U); k.part('bracket', pg, { zoom: 11, press: 0 });
    for (const [id, [L, r2]] of Object.entries(HO)) { const h = new T.Group(); L.forEach(p => { const [x, y] = b(...p); k.put(h, k.ring((r2 + .9) * U, r2 * U, .12 * U, metal('#8b8e93', .4), { seg: 28 }), x, y, 1.6 * U); k.put(h, k.cyl(r2 * U, .05 * U, hole, { seg: 22 }), x, y, .1 * U); }); g.add(h); k.part(id, h, { zoom: 9, press: 0 }); } }
  /* bottom edge */
  { const B = k.group(M, 0, -HH / 2 * U, 0); B.rotation.x = Math.PI / 2; const bx = x => (x - 429) / 1.691, put = (id, X, la, o) => many(B, id, X.map(x => [bx(x), 0]), la, { press: 0, zoom: 5, z: .04 * U, ...o }); put('holes', [0, 1, 2, 3, 4, 5].flatMap(i => [268 + 7.7 * i, 552 + 7.7 * i]), [S(k.cyl(.95 * U, .05 * U, hole, { seg: 16 }))]); put('screws', [387, 472], [S(k.ring(3.1 * U, 2.6 * U, .05 * U, hole, { seg: 24 })), ...phil(2.6, .3, '#33353a')]); }
}
}
Guide({ ...CONTENT, build });
}
