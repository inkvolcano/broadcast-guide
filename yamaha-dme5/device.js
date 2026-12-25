/* Yamaha DME5 and DME3 signal processors: 3D model and the Guide() call. Texts are in content.js, the display in screens.js.
   Shape and positions from the dimension drawing (page 47), print and colors from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front (rear: from the left edge seen from behind), y = mm from the top. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 44, D = 350, BIG = model != 'dme3';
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

  /* ================= chassis ================= */
  const BK = pl('#2a2b2c', 1.3), FACE = pl('#6f6f6d', 1.25), earM = pl('#232425', 1.3), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d), ZR = .25 * U, SIL = '#4c4e50';
  box(429, H - 1, D - 2.5, BK, 0, H / 2, -1.25);
  /* top: groove with five screws near the front, five at the back */
  const Up = k.group(M, 0, (H - .5) * U, 0); Up.rotation.x = -Math.PI / 2; const fd = (x, d) => [x, d - D / 2].map((v, i) => i ? -(D / 2 - d) : v);
  { const g = k.rbox(419 * U, 8 * U, .12 * U, 3.9 * U, pl('#202122', 1.3), .001); k.put(Up, g, 0, fd(0, 23.4)[1] * U, 0); many(Up, null, [-204, -102, 0, 102, 204].flatMap(x => [fd(x, 23.4), fd(x, 342)]), phil(3, .5), { z: .12 * U }); k.put(Up, k.box(430 * U, .5 * U, .1 * U, pl('#060607')), 0, fd(0, 10.6)[1] * U, .02 * U); }
  /* underside: holes and screws of the drawing */
  { const Dn = k.group(M, 0, .5 * U, 0); Dn.rotation.x = Math.PI / 2; const q = L => L.map(([x, y]) => [215 - (x - 1518) / .656, (y - 553) / .656 - D / 2]);
    many(Dn, null, q([[1557, 584], [1576, 584], [1550, 612], [1558, 642], [1576, 640], [1539, 661], [1574, 661], [1539, 756], [1574, 756]]), [S(k.cyl(4 * U, .1 * U, pl('#0a0b0b')))]);
    many(Dn, null, q([[1587, 574], [1642, 574], [1704, 568], [1534, 600], [1587, 612], [1704, 624], [1716, 636], [1789, 636], [1587, 645], [1636, 669], [1716, 669], [1789, 669], [1587, 702], [1645, 702], [1704, 702], [1587, 719], [1679, 719], [1776, 719], [1587, 760], [1681, 760], [1776, 760], [1524, 771], [1591, 771], [1658, 771], [1725, 771], [1792, 771]]), phil(3, .5)); }
  ears(25.6, 215, 188, [[8.4, 5.8], [8.4, 38]], [0, H], 4, ({ G: g, B, sd }) => {
    many(g, null, sd([[31, 10.6], [31, 35.1], [81, 10.6], [81, 35.1]]), phil(4.2, 2.6)); many(g, null, sd([[22, 22.8], [46, 35.1], [146.4, 35.1]]), phil(3.4, .8));
    many(g, null, sd([[46, 10.6], [72.4, 22.8], [96, 10.6], [96, 35.1], [122.5, 22.8], [146.4, 10.6]]), [S(k.cyl(4 * U, .08 * U, pl('#070808')))], { z: .98 * U }); many(g, null, sd([[131.4, 10.6], [131.4, 35.1], [181.5, 10.6], [181.5, 35.1]]), [S(k.cyl(2.4 * U, .08 * U, pl('#070808')))], { z: .98 * U });
    many(B, null, sd([[202.7, 35.1], [303, 35.1]]), phil(3, 1)); many(B, null, sd([[268, 10.6], [268, 35.1], [318, 10.6], [318, 35.1]]), [S(k.cyl(2 * U, .08 * U, pl('#070808')))]);
  });

  /* ================= front ================= */
  const wide = (p, s, x, y, h, f, c, w = 700, al = 'left') => { const g = p.g; g.save(); g.translate(px(x) - p.x0, p.y1 - py(y)); g.fillStyle = c; g.font = `${w} ${h * 1.38}px ${FONT}`; g.scale(f / g.measureText(s).width, 1); g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, h * .06); g.restore(); };
  const fz = 1.2 * U, zf = { z: fz };
  { const s = new T.Shape(), P = [[26.2, 0], [453.8, 0], [453.8, H], [26.2, H]].reverse(); P.forEach(([x, y], i) => i ? s.lineTo(px(x) * U, py(y) * U) : s.moveTo(px(x) * U, py(y) * U)); s.closePath();
    /* nine rows of slots, each row moved by a third; the ends are cut off */
    const X0 = 167.3, X1 = 388.8, slots = []; for (let r = 0; r < 9; r++) for (let i = 0; i < 13; i++) { const a = X0 - [0, 6.9, 14.1][r % 3] + i * 21.03, b = a + 18.6, c = Math.max(a, X0), e = Math.min(b, X1); if (e - c > 3) slots.push([(c + e) / 2, 5.3 + r * 4.14, e - c]); }
    for (const [x, y, w] of slots) { const h = new T.Path(), a = (w / 2 - 1.15) * U, X = px(x) * U, Y = py(y) * U, q = 1.15 * U; h.absarc(X + a, Y, q, -Math.PI / 2, Math.PI / 2, false); h.absarc(X - a, Y, q, Math.PI / 2, Math.PI * 1.5, false); s.holes.push(h); }
    const g = k.ext(s, 2.4 * U, FACE, .25 * U); g.position.z = -1.2 * U; g.castShadow = true; F.add(g); const v = k.box(226 * U, 38 * U, .3 * U, pl('#0b0c0c', 1.2)); k.put(F, v, px((X0 + X1) / 2) * U, py(21.9) * U, -2.6 * U);
    const hit = new T.Group(); hit.add(k.box(226 * U, 38 * U, .2 * U, pl('#0b0c0c', 1.2))); k.put(F, hit, px((X0 + X1) / 2) * U, py(21.9) * U, -2.45 * U); k.part('intake', hit, { press: 0, zoom: 4 }); }
  const NMF = BIG ? 'DME5' : 'DME3', LT = '#eceeee';
  const print = (x0, y0, x1, y1, draw) => sheet(F, px(x0), py(y1), px(x1), py(y0), 14, p => { p.fill('#6f6f6d', px(x0) - 1, 0, px(x1) + 1, H); draw(p, (s, x, y, h, al, c = LT) => p.text(s, px(x), py(y), h, c, al)); }, { z: fz + .02 * U, g: 1.3125 });
  print(29, 3, 62, 11, p => wide(p, 'YAMAHA', 37.4, 6.6, 4.4, 22, LT)); print(40.4, 19.5, 52, 24, (p, t) => t('POWER', 51.2, 21.8, 1.9, 'right')); print(29, 37.8, 84, 43, p => { wide(p, NMF, 31, 40.4, 2.9, 22.6, LT); wide(p, 'SIGNAL PROCESSOR', 55.6, 40.7, 1.9, 27, LT, 600); });
  for (const [x, a] of [[126, 180], [141, 0]]) { const m = k.plate([[-.9, -.8], [.9, 0], [-.9, .8]].map(q => q.map(v => v * U)), .05 * U, basic(LT), .001); m.rotation.z = a * Math.PI / 180; k.put(F, m, px(x) * U, py(15.6) * U, fz); }
  fix(F, null, [[33.2, 21.8], [153.9, 9.9], [153.9, 33.7]], phil(3.1, 1.2), zf);
  fix(F, 'powerled', [[53.9, 21.8]], [S(k.cyl(1.7 * U, .06 * U, pl('#3a3b3b', 1.4))), S(k.cyl(1.35 * U, .7 * U, basic('#42e37c'), { top: 1 * U }))], { ...zf, zoom: 2 });
  { const g = new T.Group(); g.add(k.rbox(38 * U, 31 * U, .1 * U, .5 * U, pl('#0b0b0c', 1.3), .001)); g.add(k.put(g, k.screen(37 * U, 29.6 * U, 1280, (c, w, h, st) => D53.lcd(c, w, h, st && st.pg ? { ...st, m: model } : D53.fresh(model))), 0, 0, .15 * U)); k.put(F, g, px(84.8) * U, py(21.8) * U, fz); k.part('display', g, { press: 0, zoom: 2 }); }
  for (const [id, x] of [['prev', 126], ['next', 141]]) { const g = new T.Group(); g.add(k.rbox(8.2 * U, 8.2 * U, .08 * U, .6 * U, pl('#111212', 1.2), .001)); g.add(k.rbox(7.4 * U, 7.4 * U, 2 * U, .5 * U, pl('#37383a', 1.4), .35 * U)); k.put(F, g, px(x) * U, py(21.8) * U, fz); k.part(id, g, { zoom: 2 }); }
  { const g = k.box(7.5 * U, 40 * U, .15 * U, pl('#dcdcda', 1.1)); k.put(F, g, px(447.4) * U, py(22) * U, fz); k.part('labelstrip', g, { press: 0, zoom: 3 }); }

  /* ================= print on the rear; mx, my = photo pixels to mm ================= */
  const mx = v => 172.9 + (v - 595) * .2803, my = v => 15 + (v - 52) * .288, BG = '#2a2b2c', LEDX = i => mx(500.6 + i * 12.5);
  const rear = (x0, x1) => sheet(R, px(x0), .3, px(x1), H - .3, 11, p => { const G = p.g, t = (s, x, y, h, al, c = WH) => p.text(s, px(mx(x)), py(my(y)), h, c, al), l = (w, ...P) => p.line(WH, w, ...P.map(([x, y]) => [px(mx(x)), py(my(y))])), fill = (c, a, b, x, y) => p.fill(c, px(mx(a)), py(my(y)), px(mx(x)), py(my(b)));
    const title = (s, x, y, h, w) => { fill(BG, x - w, y - 6, x + w, y + 6); t(s, x, y, h); }, frame = (a, b, x, y, r = 1.4) => p.box(WH, px(mx(a)), py(my(y)), px(mx(x)), py(my(b)), r, .38);
    p.fill(BG, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      if (BIG) { frame(469, 15, 720, 142); title('GPI', 468, 79, 2.6, 14); } else { frame(469, 45, 720, 142); title('GPI', 594, 45, 2.6, 13); }
      const X = i => 500.6 + i * 12.5, row = (yl, yb, L) => { fill(WH, X(2) - 6, yl - 6.5, X(5) + 6, yl + 5.5); L.forEach((s, i) => { t(s, X(i), yl, 2, 'center', i > 1 && i < 6 ? BG : WH); }); G.strokeStyle = WH; G.lineWidth = .22; if (yb > 100) { G.beginPath(); G.arc(px(mx(X(6))) - p.x0, my(yl) + (p.y1 - H), 1.75, 0, 7); G.stroke(); }
        l(.3, [X(13) + 7, yl - 6], [X(13) + 7, yl + 6]); t('+5VDC', X(14) + 10, yl - 9.5, 1.9, 'left'); l(.3, [X(14), yl + 4], [X(14), yl], [X(15), yl], [X(15), yl + 4]); l(.3, [X(14) + 6, yl], [X(14) + 6, yl - 9.5], [X(14) + 9, yl - 9.5]); fill(WH, X(2) - 6, yb - 5, X(5) + 6, yb + 5); t('OUT', X(3.5), yb, 1.7, 'center', BG); l(.35, [X(5) + 6, yb + 4.4], [X(13) + 7, yb + 4.4], [X(13) + 7, yb - 5]); t('IN', X(9.6), yb - .6, 1.8); };
      const dn = (a, b) => seq(a, a - b + 1, -1).map(String); if (BIG) { row(34, 75, ['G', 'G', ...dn(4, 1), ...dn(8, 1)]); row(93, 134.6, ['G', 'G', ...dn(8, 5), ...dn(16, 9)]); } else row(93, 134.6, ['G', 'G', ...dn(4, 1), ...dn(8, 1)]);
      p.dot(BG, px(127.5), py(28.4), 5);
    } else {
      frame(753, 45, 895, 143); title('USB', 824, 46, 2.7, 15); t('TO', 779.6, 61, 2.3); t('HOST', 779.6, 71, 2.3); t('TO', 868.5, 61, 2.3); t('DEVICE', 868.5, 71, 2.3);
      frame(913, 15, 1060, 79); fill(BG, 924, 70, 1049, 84); fill(BG, 1056, 38, 1064, 62); wide(p, 'PRIMARY', mx(957), my(24), 2.5, 11.8, WH, 600, 'center'); wide(p, 'SECONDARY', mx(1014), my(24), 2.5, 16, WH, 600, 'center'); t('ISOLATED', 960, 136.5, 2.5); wide(p, 'Dante', mx(1070), my(48), 4.6, 14.8, WH, 600);
      { fill(WH, 1008, 131, 1016, 135); fill(WH, 1002, 138.6, 1010, 142.4); fill(WH, 1014, 138.6, 1022, 142.4); l(.3, [1001, 136.8], [1023, 136.8]); l(.3, [1012, 135], [1012, 136.8]); }
      frame(1134, 15, 1558, 143); const br = (a, b, y, s, w) => { const c = (a + b) / 2; l(.38, [a, y + 5], [a, y], [c - w, y]); l(.38, [c + w, y], [b, y], [b, y + 5]); if (s) wide(p, s, mx(c), my(y), 2.6, s == 'INPUT' ? 9.2 : 20.4, WH, 600, 'center'); };
      br(1176, 1511, 30, 'INPUT', 22); br(1176, 1318, 91, '', 30); br(1368, 1510, 91, 'FLEXIBLE I/O', 38); { const X = px(mx(1247)), Y = py(my(90)); p.round(WH, X - 7.9, Y - 1.9, X + 7.9, Y + 1.9, .8); p.text('OUTPUT', X, Y, 2.5, BG); }
      for (const [x, y, L] of [[1180, 74, '8765'], [1373, 74, '4321'], [1180, 134, '4321'], [1373, 134, '4321']]) [...L].forEach((s, i) => { const a = x + i * 37.5; l(.32, [a, y - 4], [a, y], [a + 7, y]); l(.32, [a + 18, y], [a + 25, y], [a + 25, y - 4]); t(s, a + 12.5, y, 2.4); });
      ['+', '-', 'G'].forEach((s, i) => { const x = 1522.5 + i * 12.6; fill(WH, x - 5.7, 72, x + 5.7, 94); G.strokeStyle = BG; G.lineWidth = .25; G.beginPath(); G.arc(px(mx(x)) - p.x0, my(84) + (p.y1 - H), 1.1, 0, 7); G.stroke(); t(s == '-' ? '–' : s, x, 84, 1.7, 'center', BG); });
    }
  }, { z: .12 * U, g: 2.73 });
  rear(25.8, 214); rear(214, 454.2);

  /* ================= rear parts ================= */
  const fr = (id, L, layers, o = {}) => fix(R, id, L, layers, { z: ZR, ...o });
  k.put(R, k.box(429 * U, .7 * U, 1 * U, pl('#4a4b4c', 1.3)), 0, (H - .6) * U, .5 * U);
  fr(null, [[30.6, 23.4], [449.3, 23.4], ...(BIG ? [[138.1, 14.5], [208.2, 14.5]] : []), [138.1, 31.2], [224.9, 26.7], [250, 26.7], [308, 31.2], [329, 14.5], [329, 31.2], [383, 14.5], [383, 31.2], [437, 14.5], [437, 31.2]], phil(2.9, 1.2, SIL));
  fr(null, [[382.8, 23.2], [382.8, 40]], [S(k.box(4.4 * U, 3.4 * U, .1 * U, pl('#070808')))]);
  /* power inlet, standing upright */
  { const L = iec(16.5, 99).slice(0, -6); L.forEach(l => l.geo.rotateZ(-Math.PI / 2)); fr('acin', [[55.1, 22]], [S(k.rbox(23.4 * U, 31.6 * U, 1.4 * U, .8 * U, pl('#1b1c1d', 1.4), .3 * U)), ...L.map(l => ({ ...l, z: (l.z || 0) + .4 * U }))], { zoom: 2.6 }); }
  /* 40 mm fan behind a wire guard */
  { const wire = metal('#b9bdbf', .28), rg = r => S(new T.Mesh(new T.TorusGeometry(r * U, .34 * U, 8, 64), wire), null, 2.6 * U), bl = seq(0, 7, 1).map(i => { const g = k.plate([[7, -3.4], [16.8, -8], [17.6, 2], [8, 4]].map(v => v.map(n => n * U)), .3 * U, '#000', .001).geometry; g.rotateZ(i * Math.PI * 2 / 7); return g.index ? g.toNonIndexed() : g; }), Q = [[-15.9, -15.9], [-15.9, 15.9], [15.9, -15.9], [15.9, 15.9]];
    const bars = [45, 135].flatMap(a => [-1.1, 1.1].map(o => { const b = k.box(45 * U, .68 * U, .68 * U, '#000').geometry.clone(); b.translate(0, o * U, 0); b.rotateZ(a * Math.PI / 180); return b; }));
    fr('fan', [[95.2, 22.3]], [S(k.rbox(37 * U, 37 * U, .1 * U, 5 * U, pl('#070808'), .001)), { geo: join(bl), mat: pl('#1c1d1f', 1.25), z: .15 * U }, S(k.cyl(8.4 * U, .7 * U, pl('#1b1c1d', 1.3))), ...[18, 14, 10, 6].map(rg), { geo: join(bars), mat: wire, z: 2.9 * U }, ...Q.flatMap(([x, y]) => [S(k.ring(3.9 * U, 3 * U, 1.4 * U, wire), null, 0, x * U, y * U), ...phil(3.1, 2.6, SIL).map(l => { l.geo.translate(x * U, y * U, 0); return l; })])], { zoom: 2.4 }); }
  fr('gscrew', [[127.5, 28.4]], [S(k.ring(4.9 * U, 4.5 * U, .05 * U, basic(WH))), ...phil(3.8, 1.6, SIL)], { zoom: 2 });
  /* green Euroblock sockets, n pins of 3.5 mm */
  const euro = n => { const gr = pl('#7fc596', 1.05), w = n * 3.5 + 2.4, PX = seq(-(n - 1) * 1.75, n, 3.5), cp = (b, L) => join(L.map(([x, y]) => { const a = b.geometry.clone(); a.translate(x * U, y * U, 0); return a; })), ed = seq(-n * 1.75, n + 1, 3.5);
    return [S(k.frame(w * U, 7.6 * U, 3.4 * U, .55 * U, .3 * U, gr)), S(k.box((w - 1) * U, 6.6 * U, .5 * U, pl('#0b1a12'))), { geo: cp(k.box(.4 * U, 6.4 * U, 2.8 * U, '#000'), ed.map(x => [x, 0])), mat: gr, z: 0 }, { geo: cp(k.box(1.1 * U, 1.2 * U, 3.2 * U, '#000'), ed.map(x => [x, 3])), mat: gr, z: 0 }, pin(.45, PX.map(x => [x, -.2]), 2.6, metal('#e6d9a8', .3), .4)]; };
  fr('gpi', BIG ? [[172.9, 15], [172.9, 32.3]] : [[172.9, 32.3]], euro(16), { zoom: 2.6 });
  fr('input', [[356.1, 15], [410, 15]], euro(12), { zoom: 2.6 }); fr('output', [[356.1, 32.3]], euro(12), { zoom: 2.4 }); fr('flex', [[410, 32.3]], euro(12), { zoom: 2.4 });
  /* USB-C, cable hook slot */
  { const c = () => [S(k.rbox(10.6 * U, 4.6 * U, .1 * U, 2.2 * U, pl('#050506'), .001)), S(k.rbox(9.2 * U, 3.4 * U, .9 * U, 1.65 * U, metal('#c9c3b8', .3), .001)), S(k.rbox(8.3 * U, 2.5 * U, .1 * U, 1.2 * U, hole, .001), null, .9 * U), S(k.box(6.4 * U, .7 * U, .1 * U, pl('#2a2b2d', 1.3)), null, 1 * U)]; fr('usbhost', [[224.9, 35]], c(), { zoom: 1.9 }); fr('usbdev', [[250, 35]], c(), { zoom: 1.9 }); }
  fr('hook', [[237.7, 20.5]], [S(k.rbox(4.6 * U, 9 * U, .1 * U, 2.2 * U, metal('#7d8183', .4), .001)), S(k.rbox(3.3 * U, 7.6 * U, .15 * U, 1.6 * U, pl('#030304'), .001))], { zoom: 1.9 });
  /* four network ports in one metal block: contacts of the upper two are below, of the lower two above */
  { const sh = metal('#c3c7c9', .32); fr(null, [[283.1, 22.6]], [S(k.box(31.8 * U, 26.4 * U, 1 * U, sh)), ...[-1, 1].flatMap(s => seq(-8, 3, 8).map(y => S(k.box(.8 * U, 3 * U, 1.6 * U, sh), null, 0, s * 16.1 * U, y * U)))]);
    const jack = up => { const s = up ? 1 : -1; return [S(k.box(13 * U, 9.6 * U, .15 * U, pl('#17181a', 1.2)), null, 0, 0, -s * .9 * U), S(k.box(6 * U, 1.7 * U, .15 * U, pl('#17181a', 1.2)), null, 0, 0, s * 4.7 * U), S(k.box(11.6 * U, 6.4 * U, .06 * U, hole), null, .15 * U, 0, -s * .6 * U), pin(.28, seq(-3.85, 8, 1.1).map(x => [x, -s * 3.6]), .9, brass, .15), ...[-1, 1].map(q => S(k.box(3 * U, 1.8 * U, .25 * U, pl('#4c5052', 1.3)), null, .15 * U, q * 4.9 * U, s * 2.8 * U))]; };
    const zj = { z: ZR + 1.02 * U, zoom: 2 }; fr('primary', [[275.6, 16.6]], jack(1), zj); fr('secondary', [[290.6, 16.6]], jack(1), zj); fr('isolated', [[275.6, 28.7]], jack(0), zj); fr('network', [[290.6, 28.7]], jack(0), zj); }
}

Guide({ ...CONTENT, build });
}
