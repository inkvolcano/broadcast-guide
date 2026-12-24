/* Yamaha RUio16-D: 3D model and the Guide() call. Texts are in content.js, the working copy of the switches in screens.js.
   Shape from the drawings in the Owner's Manual (180 x 42 mm, 114.4 mm deep without knobs), positions and colors from Yamaha's product photos.
   x = mm from the left edge, y = mm from the top, as you look at that side. */
{
const U = 1 / 25, HALF = 90;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  /* D = distance between the two panels. The case sticks out 2.9 mm further on both sides. */
  const H = 42, D = 108.6, LIP = 2.9;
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

  /* ================= case: two halves with round corners, both open at the front and the rear ================= */
  const PANEL = '#48494a', BLK = '#2a2b2b', PL2 = '#343535', bodyM = pl('#262627', 1.05), BM = 21.2, X0 = 90, half = (top, a = -X0, b = X0) => {
    /* cross section of one half between x = a and x = b */
    const s = new T.Shape(), r = 4, w = 2, y1 = top ? H : 0, y0 = BM, q = top ? 1 : -1, P = (x, y) => [x * U, y * U];
    const L = a == -X0, Q = b == X0, o = [];
    if (L) o.push([-X0, y0], ...Array.from({ length: 9 }, (_, i) => { const t = i / 8 * Math.PI / 2; return [-X0 + r - r * Math.cos(t), y1 - q * (r - r * Math.sin(t))]; })); else o.push([a, y1 - q * w], [a, y1]);
    if (Q) o.push(...Array.from({ length: 9 }, (_, i) => { const t = i / 8 * Math.PI / 2; return [X0 - r + r * Math.sin(t), y1 - q * (r - r * Math.cos(t))]; }), [X0, y0], [X0 - w, y0], [X0 - w, y1 - q * r], [X0 - r, y1 - q * w]); else o.push([b, y1], [b, y1 - q * w]);
    if (L) o.push([-X0 + r, y1 - q * w], [-X0 + w, y1 - q * r], [-X0 + w, y0]);
    (T.ShapeUtils.isClockWise(o.map(([x, y]) => new T.Vector2(x, y))) ? o.reverse() : o).forEach(([x, y], i) => i ? s.lineTo(...P(x, y)) : s.moveTo(...P(x, y))); s.closePath(); return s;
  };
  const run = (shape, z0, z1) => { const g = new T.ExtrudeGeometry(shape, { depth: (z1 - z0) * U, bevelEnabled: false }), m = new T.Mesh(g, bodyM); m.position.z = z0 * U; m.castShadow = m.receiveShadow = true; M.add(m); };
  const zp = D / 2, ze = zp + LIP, flat = (L, y) => { const m = k.plate(L.map(q => q.map(v => v * U)), 2 * U, bodyM, .001); m.rotation.x = -Math.PI / 2; m.position.y = y * U; M.add(m); };
  run(half(1), -zp, zp); run(half(0), -zp - .01, ze);
  for (const s of [1, -1]) { const [a, b] = s > 0 ? [zp, ze] : [-ze, -zp]; run(half(1, -90, -85.4), a, b); run(half(1, 85.4, 90), a, b);
    for (const q of [-1, 1]) { const L = [[85.4 * q, -s * zp], [80.6 * q, -s * zp], [85.4 * q, -s * ze]]; flat(s * q > 0 ? L : L.slice().reverse(), H - 2); } }
  /* rear edge of the lower half, with the opening under the network jacks */
  const n0 = 90 - 172.5, n1 = 90 - 120.5; run(half(0, -90, n0), -ze, -zp); run(half(0, n1, 90), -ze, -zp);
  flat([[n0, zp], [n0 + 4.8, zp], [n0, ze]], 0); flat([[n1, zp], [n1, ze], [n1 - 4.8, zp]], 0);
  { const m = k.box(175.8 * U, 37.8 * U, (D - 1) * U, pl('#0d0e0f')); m.position.set(0, 21 * U, 0); M.add(m); }
  /* seam and screws on the sides */
  for (const s of [-1, 1]) { const g = k.group(M, s * 90 * U, 0, 0); g.rotation.y = s * Math.PI / 2; const at = d => -s * (57.2 - d);
    const ln = (d0, d1, y) => k.put(g, k.box((d1 - d0) * U, .3 * U, .06 * U, hole), at((d0 + d1) / 2) * U, y * U, 0), up = d => k.put(g, k.box(.3 * U, 2.5 * U, .06 * U, hole), at(d) * U, (BM + 1.1) * U, 0);
    ln(0, 38, BM); ln(38, 74, BM + 2.2); ln(74, 114.4, BM); up(38); up(74);
    many(g, null, [17, 100].flatMap(d => [-7.2, 7.2].map(v => [at(d), BM + v])), phil(3.8, .6, '#1b1c1e')); }

  /* ================= printed signal chart on the top, from Yamaha's photo of the top ================= */
  const Up = k.group(M, 0, H * U + .012, 0); Up.rotation.x = -Math.PI / 2;
  { const W = 1700, Hh = 1026, map = tex(W, Hh, g => {
      const c = '#dfe3e4', r = 10; g.translate(0, -27.4); g.strokeStyle = g.fillStyle = c; g.lineWidth = 4.6; g.lineJoin = 'round';
      const pa = (...P) => { g.beginPath(); g.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i++) g.arcTo(...P[i], ...P[i + 1], 9); g.lineTo(...P[P.length - 1]); g.stroke(); };
      const ar = (x, y, dx, dy) => { g.beginPath(); g.moveTo(x - dx * 12 - dy * 12, y - dy * 12 - dx * 12); g.lineTo(x, y); g.lineTo(x - dx * 12 + dy * 12, y - dy * 12 + dx * 12); g.stroke(); };
      const t = (s, x, y, h = 25, al = 'center', cl = c) => { g.fillStyle = cl; g.font = `600 ${h}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); g.fillStyle = c; };
      const bx = (a, b, x, y) => { g.beginPath(); g.moveTo(a + r, b); g.arcTo(x, b, x, y, r); g.arcTo(x, y, a, y, r); g.arcTo(a, y, a, b, r); g.arcTo(a, b, x, b, r); g.closePath(); g.stroke(); }, rr = (a, b, x, y) => { bx(a, b, x, y); g.fill(); };
      const dash = (d, ...P) => { g.setLineDash(d); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); }, dot = (x, y) => { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }, sq = (x, y, f) => { g.clearRect(x - 9, y - 9, 18, 18); f ? g.fillRect(x - 9, y - 9, 18, 18) : g.strokeRect(x - 8, y - 8, 16, 16); }, vt = (s, x, y) => { g.save(); g.translate(x, y); g.rotate(-Math.PI / 2); t(s, 0, 0); g.restore(); }, gap = (x, y) => g.clearRect(x - 9, y - 6, 18, 12);
      t('SECONDARY', 197, 65, 27); t('PRIMARY', 433, 65, 27); pa([92, 108], [258, 108]); t('DANTE', 316, 108, 27); pa([375, 108], [540, 108]); t('5V DC IN', 680, 65, 27); rr(813, 51, 925, 78); t('5V', 841, 65, 25, 'center', INK); g.fillStyle = '#262627'; g.fillRect(869, 53, 52, 23); t('USB', 895, 65, 25); t('POWER', 868, 108, 27); t('SOURCE', 868, 132, 27); t('USB 2.0', 1058, 66, 27);
      rr(1266, 51, 1299, 76); t('15', 1282, 64, 24, 'center', INK); rr(1504, 51, 1537, 76); t('16', 1520, 64, 24, 'center', INK); rr(1200, 93, 1605, 123); t('OUTPUT', 1401, 108, 28, 'center', INK);
      /* lines that others cross are drawn first, with a gap at each crossing */
      pa([821, 620], [821, 676], [295, 676], [295, 150]); ar(295, 146, 0, -1); pa([907, 543], [907, 734], [211, 734], [211, 632]); ar(211, 630, 0, -1);
      gap(333, 676); gap(333, 734); gap(437, 676); gap(437, 734); pa([333, 146], [333, 793], [1362, 793]); gap(437, 793); gap(945, 734); pa([945, 487], [945, 734], [1362, 734]); gap(982, 734); pa([982, 793], [982, 600], [1174, 600]);
      pa([562, 969], [562, 852], [173, 852], [173, 632]); ar(173, 630, 0, -1); pa([437, 852], [437, 632]); ar(437, 630, 0, -1);
      pa([211, 487], [211, 204], [266, 148]); ar(266, 148, .72, -.72); pa([361, 146], [418, 204], [418, 430], [536, 430]); ar(538, 430, 1, 0); pa([333, 562], [368, 562]); ar(370, 562, 1, 0); pa([495, 562], [536, 562]); ar(538, 562, 1, 0);
      pa([595, 392], [595, 250], [1028, 250], [1028, 150]); ar(1028, 146, 0, -1); pa([1084, 146], [1084, 335], [821, 335], [821, 380]); ar(821, 381, 0, 1);
      bx(135, 487, 249, 619); bx(380, 487, 494, 619); bx(547, 392, 643, 619); bx(774, 392, 870, 619); for (const x of [191, 437]) { t('Analog', x, 526); t('Input', x, 554); t('Priority', x, 582); } t('USB', 594, 464); t('To', 594, 520); t('PC', 594, 548); t('USB', 821, 464); t('From', 821, 520); t('PC', 821, 548);
      dash([8, 4], [643, 515], [760, 515]); ar(764, 515, 1, 0); t('BYPASS', 707, 489); pa([870, 487], [1174, 487]); pa([870, 543], [1174, 543]); t('Monitor', 1162, 469, 25, 'right'); t('USB 15-16', 1162, 526, 25, 'right'); t('Dante 15-16', 1162, 583, 25, 'right');
      dash([4, 4], [1183, 496], [1183, 1016]); dash([4, 4], [1371, 745], [1371, 1016]); dash([4, 4], [1196, 543], [1228, 543]); dash([4, 4], [1196, 588], [1238, 547]); pa([1196, 499], [1239, 543], [1402, 543], [1402, 150]); ar(1402, 146, 0, -1); sq(1183, 487, 1); sq(1183, 543); sq(1183, 600);
      dash([4, 4], [1384, 780], [1400, 764]); pa([1384, 747], [1400, 763], [1560, 763], [1560, 964]); ar(1560, 968, 0, 1); sq(1371, 734, 1); sq(1371, 793); t('Monitor', 1351, 717, 25, 'right'); t('Dante 15-16', 1351, 776, 25, 'right');
      for (const [x, y] of [[945, 487], [907, 543], [333, 562], [982, 793], [437, 852]]) dot(x, y); t('1-16', 890, 232); t('1-16', 890, 290); t('Monitor', 868, 318, 25, 'left'); t('1-14', 708, 658); t('15-16', 708, 717); t('15-16', 502, 834); vt('15-16', 193, 250); vt('1-14', 278, 244); vt('15-16', 316, 250); vt('1-14', 401, 244);
      pa([343, 999], [511, 999]); t('INPUT', 561, 999, 27); pa([609, 999], [781, 999]); t('PHONES', 1561, 999, 27);
    }), m = (map.minFilter = T.LinearMipmapLinearFilter, map.generateMipmaps = true, map.anisotropy = 16, map.needsUpdate = true, new T.Mesh(new T.PlaneGeometry(180 * U, 108.6 * U), glow(map))); Up.add(m); k.part('chart', Up, { press: 0, zoom: 6 }); }

  /* ================= underside, from Yamaha's photo ================= */
  { const Dn = k.group(M, 0, -.002, 0); Dn.rotation.x = Math.PI / 2; const q = L => L.map(([u, v]) => [90 - u, v - 57.2]);
    many(Dn, null, q([[12.4, 13.4], [167.7, 13.4], [12.4, 103.5], [167.7, 103.5]]), [S(k.ring(5.3 * U, 5.1 * U, .05 * U, pl('#0a0a0b')))]);
    many(Dn, null, q([[39.4, 11.8], [71.7, 11.8], [124, 11.8], [157, 11.8], [33.4, 102], [65.9, 102], [118.5, 102], [156, 102]]), phil(2.4, .25, '#202124'));
    many(Dn, 'm4', q([[90, 57.7], [90, 14.6]]), [S(k.ring(2.7 * U, 1.7 * U, .3 * U, pl('#3a3b3d'))), S(k.cyl(1.7 * U, .1 * U, hole))], { press: 0, zoom: 4 });
    many(Dn, null, q([[102, 14.4], [90, 98]]), slotG(3, 3.8)); }

  /* ================= moving parts ================= */
  const now = f => { f(BOX.fresh()); live(f); };
  const lamp = (face, id, x, y, r, get, col) => { const g = new T.Group(), m = basic(OFFL); g.add(k.ring((r + .25) * U, r * U, .2 * U, pl('#101113'))); g.add(k.cyl(r * U, .5 * U, m, { top: r * .75 * U })); k.put(face, g, px(x) * U, py(y) * U, z); now(s => m.color.copy(lin(get(s) ? col : '#5a5b5c'))); k.part(id, g, { press: 0, zoom: 1.8 }); };
  const key = (face, id, x, y, w, h, m, up, get) => { const g = new T.Group(); g.add(k.box((w + .7) * U, (h + .7) * U, .1 * U, hole)); const n = k.rbox(w * U, h * U, 2.4 * U, .4 * U, m, .25 * U); g.add(n); k.put(face, g, px(x) * U, py(y) * U, z); now(s => { n.position.z = get(s) ? -1.1 * U : 0; }); k.part(id, g, { press: 0, zoom: 1.8 }); };
  const slider = (face, id, x, y, w, h, n0, steps, get) => { const g = new T.Group(); g.add(k.box(w * U, h * U, .1 * U, hole)); const n = new T.Group(); n.add(k.box(n0 * U, (h - .5) * U, 1.8 * U, pl('#202122', 1.1))); for (let i = -2; i < 3; i++) k.put(n, k.box(.16 * U, (h - .6) * U, .25 * U, pl('#0b0b0c')), i * n0 * .19 * U, 0, 1.8 * U); g.add(n); k.put(face, g, px(x) * U, py(y) * U, z); now(s => { n.position.x = (get(s) / (steps - 1) - .5) * (w - .4 - n0) * U; }); k.part(id, g, { press: 0, zoom: 1.8 }); };
  const GR = pl('#6b6c6d', 1), knobs = (id, L) => many(F, id, PT(L), [S(k.cyl(5.5 * U, 2.2 * U, pl('#b4bcc1'), { top: 5.4 * U })), S(k.plate(scal(5.25, 34, .22), 8.2 * U, pl('#c3cbd0', 1), .25 * U)), lathe([[4.95, 8.3], [4.7, 8.7], [0, 9.5]], pl('#cfd6da', 1.05)), { ...S((() => { const b = k.box(.85 * U, 5 * U, 1.2 * U, pl('#2b2d2f')); b.geometry.translate(0, 3 * U, 8.75 * U); b.geometry.rotateZ(Math.PI * 150 / 180); return b; })()) }].map(l => l.geo ? l : S(l)), { press: 0, zoom: 2.2, z });

  /* ================= front ================= */
  const face = (G, f) => sheet(G, px(2), 2, px(178), H - 2, 11, p => { p.fill(PANEL, -300, -9, 300, 99); f(p, TXT(p)); }, { z: .15 * U });
  face(F, (p, t) => {
    const rr = (c, a, b, x, y, r) => p.round(c, px(a), py(y), px(x), py(b), r), bx = (a, b, x, y, r = .6) => p.box(WH, px(a), py(y), px(x), py(b), r, .22), l = (...L) => p.line(WH, .22, ...PT(L)), poly = (c, ...L) => { const g = p.g; g.fillStyle = c; g.beginPath(); PT(L).forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x - p.x0, p.y1 - y)); g.closePath(); g.fill(); };
    t('SYSTEM', 13.5, 4.5, 1.9); l([10.8, 7], [16.2, 7]); t('SYNC', 28.4, 4.5, 1.9); l([25.7, 7], [31.1, 7]); for (const [x, n] of [[36, '15'], [61.4, '16']]) { bx(x, 3.5, x + 5.3, 7.7); t(n, x + 2.65, 5.7, 2.3); } t('PEAK', 54.2, 4.5, 1.9); t('PEAK', 79.7, 4.5, 1.9); t('YAMAHA', 6, 12.6, 4.3, WH, 'left');
    const dial = (x, y, n, r0, r1) => { for (let i = 0; i < n; i++) { const a = (-150 + i * 300 / (n - 1)) * Math.PI / 180, c = Math.sin(a), s = Math.cos(a); l([x + c * r0, y - s * r0], [x + c * r1, y - s * r1]); } };
    for (const x of [15, 104.1]) { dial(x, 24.7, 21, 5.6, 7.5); poly(PANEL, [x - 8, 20], [x - 4.6, 21], [x - 5.3, 24.2], [x - 8, 23.7]); poly(WH, [x - 6.3, 20.7], [x - 4.9, 21.4], [x - 5.6, 23.9], [x - 7.4, 23.4]); t('GAIN', x - 7.6, 18.4, 1.9); l([x - 4.4, 31.1], [x - 3.4, 31.1], [x - 2.8, 29.8]); l([x + 4.4, 31.1], [x + 3.4, 31.1], [x + 2.8, 29.8]); t('+20', x - 6.8, 30.6, 1.8); t('+64', x + 6.8, 30.6, 1.8); poly(WH, [x - 8.9, 31.7], [x - 3.9, 31.7], [x - 5, 34.2], [x - 8.9, 34.2]); poly(WH, [x + 9.1, 31.7], [x + 4, 31.7], [x + 5.1, 34.2], [x + 9.1, 34.2]); t('-6', x - 6.7, 32.9, 1.7, INK); t('+38', x + 7.1, 32.9, 1.7, INK); }
    for (const x of [28.5, 90.7]) { t('PAD', x, 24, 1.9); t('26dB', x, 34.5, 1.9); } l([4.4, 37.6], [54, 37.6]); t('INPUT', 59.4, 37.6, 1.9); l([64.5, 37.6], [113.2, 37.6]);
    t('+48V', 91.4, 4.5, 1.9); rr(WH, 85.8, 5.8, 97, 8.5, .6); rr(PANEL, 86.1, 6.1, 91.1, 8.2, .4); t('OFF', 88.6, 7.15, 1.6); t('ON', 94, 7.15, 1.6, INK); t('USB', 108, 4.5, 1.9);
    rr(BLK, 114.2, 3.5, 136.4, 35.7, .8); t('MONITOR', 117, 5.2, 1.9, WH, 'left'); t('DANTE', 123.9, 7.4, 1.9, WH, 'left'); t('USB', 129, 9.7, 1.9, WH, 'left'); l([122.9, 6.7], [122.9, 10.5]); l([125, 8.8], [125, 10.5]); l([127.2, 10.5], [127.2, 9.5], [128.4, 9.5]); dial(125, 24.7, 11, 5.6, 7.5); t('0', 118.4, 31, 1.9); t('10', 132.3, 31, 1.9); l([119.7, 31.4], [121.2, 31.4], [122.2, 29.7]); l([130.4, 31.4], [128.8, 31.4], [127.8, 29.7]); rr(WH, 116, 32.3, 134.5, 35.2, .3); t('OUTPUT', 125, 33.8, 2, INK);
    rr(BLK, 137.1, 3.5, 152.7, 35.7, .8); rr(BLK, 137.1, 16.4, 174.3, 35.7, .8); t('DANTE', 145, 5.9, 1.9); t('15-16', 145, 8.2, 1.9); t('BYPASS USB', 163, 5.9, 1.9); dial(164.9, 24.7, 11, 5.6, 7.5); t('0', 158.2, 31, 1.9); t('10', 172, 31, 1.9); l([159.6, 31.4], [161.1, 31.4], [162.1, 29.7]); l([170.2, 31.4], [168.7, 31.4], [167.7, 29.7]); t('PHONES', 165, 33.7, 2);
    { const g = p.g, x = px(154) - p.x0, y = p.y1 - py(22); g.strokeStyle = WH; g.lineWidth = .3; g.beginPath(); g.arc(x, y, 1.25, Math.PI * .9, Math.PI * 2.1); g.stroke(); g.fillStyle = WH; g.fillRect(x - 1.5, y + .2, .6, 1.2); g.fillRect(x + .9, y + .2, .6, 1.2); }
    t('I/O RACK', 129.7, 38, 1.9, WH, 'left'); t('RUio16-D', 158.7, 37.8, 2.9);
  });
  fix(F, 'in', [[46.9, 22.1], [72.3, 22.1]], xf(), Z); knobs('gain', [[15, 24.7], [104.1, 24.7]]); knobs('outk', [[125, 24.7]]); knobs('phk', [[164.9, 24.7]]);
  const V = { SYSTEM: 'ok', SYNC: 'follow' }, lv = (s, on, i) => { const l = BOX.LAMPS.find(l => l.id == s.lamp), q = l && l.on == on ? l : BOX.LAMPS.find(l => l.id == V[on]); return i ? q.b : q.a; };
  lamp(F, 'sys', 9.8, 7, .85, s => lv(s, 'SYSTEM', 0), '#2fb64e'); lamp(F, 'sys', 17.2, 7, .85, s => lv(s, 'SYSTEM', 1), '#ff4238'); lamp(F, 'sync', 24.7, 7, .85, s => lv(s, 'SYNC', 0), '#2fb64e'); lamp(F, 'sync', 32.1, 7, .85, s => lv(s, 'SYNC', 1), '#ff9b2e');
  lamp(F, 'peak', 54.3, 7, .85, () => 0, '#5a5b5c'); lamp(F, 'peak', 79.8, 7, .85, () => 0, '#5a5b5c'); lamp(F, 'p48', 98.6, 7, .85, s => s.p48, '#ff4238'); lamp(F, 'usbl', 108.1, 7, .95, s => s.pc, '#f2f5f6');
  slider(F, 'p48', 91.7, 12.7, 5.5, 4.1, 2.8, 2, s => s.p48); slider(F, 'mon', 125.1, 12.7, 7.4, 4, 2.6, 3, s => BOX.MON.indexOf(s.mon));
  key(F, 'pad', 28.5, 29.1, 6.6, 5.2, GR, 0, s => s.padA); key(F, 'pad', 90.7, 29.1, 6.6, 5.2, GR, 0, s => s.padB); key(F, 'dan', 145, 13.1, 6.6, 5.2, GR, 0, s => s.dan);
  { const g = new T.Group(), m = basic('#fb5550'); g.add(k.box(15.2 * U, 7.1 * U, .15 * U, hole)); for (const s of [-1, 1]) k.put(g, k.rbox(2.1 * U, 6.6 * U, 2.4 * U, .5 * U, pl('#1b1c1d', 1.2), .3 * U), s * 6.3 * U, 0, 0); g.add(k.rbox(9.8 * U, 4.8 * U, 2 * U, .3 * U, m, .25 * U)); k.put(F, g, px(163) * U, py(11.2) * U, z); now(s => m.color.copy(lin(BOX.eff(s) ? '#fb5550' : '#5b2a2b'))); k.part('byp', g, { press: 0, zoom: 1.8 }); }
  { const mt = metal('#9da1a4', .28), g = Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3) * 7 * U, Math.sin(i * Math.PI / 3) * 7 * U]);
    fix(F, 'ph', [[145.1, 27.9]], [S(k.cyl(6.6 * U, .6 * U, mt)), S(k.plate(g, 1.8 * U, mt, .25 * U), null, .5 * U), ...[0, 1, 2, 3].map(i => S(k.ring(4.6 * U, 3.3 * U, .45 * U, mt), null, (2.3 + i * .6) * U)), S(k.cyl(3.4 * U, 2.6 * U, hole))], { zoom: 2, ...Z }); }

  /* ================= rear ================= */
  face(R, (p, t) => {
    const rr = (c, a, b, x, y, r) => p.round(c, px(a), py(y), px(x), py(b), r), l = (...L) => p.line(WH, .22, ...PT(L));
    rr(WH, 8, 3.6, 55.3, 6.7, .5); t('OUTPUT  +4dBu', 31.6, 5.2, 2, INK); rr(WH, 17.3, 7.4, 20.8, 10.3, .4); t('16', 19.05, 8.9, 1.9, INK); rr(WH, 42.4, 7.4, 45.9, 10.3, .4); t('15', 44.15, 8.9, 1.9, INK);
    t('USB 2.0 (PC)', 67.9, 5.2, 1.9); l([76.3, 5.2], [86.5, 5.2], [86.5, 9.7]); t('5V DC IN', 107.8, 5.2, 1.9); l([101.4, 5.2], [89, 5.2], [89, 9.7]); t('POWER', 88, 17.4, 1.9); t('SOURCE', 88, 19.8, 1.9); t('Dante', 108.5, 35.6, 3.3);
    for (const x of [131.3, 156.2]) { t('LINK/ACT', x - 1.8, 5.3, 1.9, WH, 'right'); l([x + 1, 5.3], [x + 3.9, 5.3]); t('1G', x + 6.4, 5.3, 1.9, WH, 'left'); } t('PRIMARY', 122.6, 36.6, 1.9); t('SECONDARY', 145.8, 36.6, 1.9); l([124.4, 34.8], [124.4, 31.2], [126.6, 28]); l([149.3, 34.8], [149.3, 31.2], [151.5, 28]);
  });
  const mirror = () => eth().map(q => { q.geo.rotateZ(Math.PI); return q; }), bright = xm(); bright[0].mat = metal('#b9bcbe', .32);
  fix(R, 'out', [[19.4, 21.7], [44.4, 21.7]], bright, Z); fix(R, 'dante', [[133.8, 20.1], [158.8, 20.1]], mirror(), Z);
  const usbc = () => { const f = k.frame(9.6 * U, 3.8 * U, .5 * U, .9 * U, 1.7 * U, metal('#6d7275', .35)); return [S(f), S(k.rbox(8.8 * U, 3 * U, .1 * U, 1.4 * U, hole, .001)), S(k.box(6.4 * U, .75 * U, .7 * U, pl('#26282a'))), S(k.cyl(1 * U, .06 * U, hole), null, 0, 7.4 * U), S(k.cyl(1 * U, .06 * U, hole), null, 0, -7.4 * U)]; };
  fix(R, 'usb', [[68, 9.4]], usbc(), { zoom: 2, ...Z }); fix(R, 'dc', [[108, 9.4]], usbc(), { zoom: 2, ...Z }); slider(R, 'src', 88.1, 12.3, 5.4, 4, 2.8, 2, s => s.src);
  fix(R, null, [[68.1, 17.2], [107.9, 17.2], [63.7, 29.2]], phil(3.1, 1), Z); fix(R, 'slot', [[77.1, 28.3], [99, 28.3]], [S(k.rbox(3.4 * U, 7.8 * U, .1 * U, 1.65 * U, hole, .001))], { zoom: 2.4, ...Z });
  for (const x of [131.3, 156.2]) { lamp(R, 'link', x, 5.3, .95, () => 1, '#2fb64e'); lamp(R, 'link', x + 4.9, 5.3, .95, () => 0, '#2fb64e'); }

}

Guide({ ...CONTENT, build });
}
