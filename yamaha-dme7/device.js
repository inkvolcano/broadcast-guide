/* Yamaha DME7 signal processor: 3D model and the Guide() call. Texts are in content.js, the display in screens.js.
   Shape from the dimension drawing (page 55), parts behind the front cover from the drawing on page 7, the rest from Yamaha's product photos.
   Front: x = mm from the left edge of the 480 mm wide front. Rear: r(x) with x = mm from the left edge of the 430 mm wide case. y = mm from the top. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 132, D = 350;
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

  /* ================= chassis: dimension drawing in the manual ================= */
  const BK = pl('#1b1c1d', 1.25), FACE = pl('#333436', 1.2), earM = pl('#1f2021', 1.3), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d), ZZ = { z: .5 * U };
  box(428, H - .8, D - 8, pl('#17181a', 1.25), 0, H / 2, -4);
  const Up = k.group(M, 0, (H - .4) * U, 0); Up.rotation.x = -Math.PI / 2; { const g = new T.Group(); g.add(k.rbox(377 * U, 13.5 * U, .5 * U, 6.6 * U, pl('#232426', 1.3), .3 * U)); g.add(k.put(g, k.rbox(369 * U, 9 * U, .1 * U, 4.4 * U, pl('#101112', 1.2), .001), 0, 0, .5 * U)); k.put(Up, g, 0, -(D / 2 - 36) * U, 0); many(g, null, [-180, -60, 60, 180].map(x => [x, 0]), phil(3, .6), { z: .6 * U }); }
  { const r = k.box(430 * U, .5 * U, .5 * U, pl('#060607')); k.put(Up, r, 0, -(D / 2 - 14.5) * U, .1 * U); }
  /* rack ears with a long side plate */
  ears(25.6, 215, 187, [[9, 37.4], [9, 94.4]], [0, H], 17, ({ G: g, B, sd }) => {
    many(g, null, sd([[45, 24], [95, 24], [45, 106], [95, 106]]), phil(4.4, 2.6)); many(g, null, sd([[150, 6.8], [50, 6.8], [36, 13.5], [36, 117.5]]), phil(3.6, 1)); many(B, null, sd([[150, 124], [50, 124]]), [S(k.cyl(3.9 * U, .12 * U, pl('#060607')))], { z: .98 * U }); many(B, null, sd([[212, 6.8], [313, 6.8]]), phil(3, 1));
  });

  /* ================= front ================= */
  const wide = (p, s, x, y, h, f, c, w = 700, al = 'left') => { const g = p.g; g.save(); g.translate(px(x) - p.x0, p.y1 - py(y)); g.fillStyle = c; g.font = `${w} ${h * 1.38}px ${FONT}`; g.scale(f > 3 ? f / g.measureText(s).width : f, 1); g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, h * .06); g.restore(); };
  /* shape in mm from the left and the top, with rounded corners */
  const shape = (P, d, m, r = 0, b = .25) => { const s = new T.Shape(), n = P.length, q = P.map(([x, y]) => [px(x) * U, py(y) * U]); q.forEach((a, i) => { const R = (P[i][2] ?? r) * U, u = q[(i + n - 1) % n], v = q[(i + 1) % n], f = (w, R) => { const l = Math.hypot(w[0] - a[0], w[1] - a[1]); return [a[0] + (w[0] - a[0]) * R / l, a[1] + (w[1] - a[1]) * R / l]; }; if (!R) return i ? s.lineTo(...a) : s.moveTo(...a); const c = f(u, R), e = f(v, R); i ? s.lineTo(...c) : s.moveTo(...c); s.quadraticCurveTo(...a, ...e); }); s.closePath(); return k.ext(s, d * U, m, b * U); };
  /* inner front behind the two panels */
  F.add(shape([[26, .6], [454, .6], [454, 130.6], [26, 130.6]].reverse(), .4, pl('#141516', 1.3), 0, .001));
  const upper = shape([[27, 1.2], [27, 59.3], [132.6, 59.3], [132.6, 39, 6.5], [347.6, 39, 6.5], [347.6, 59.3], [453, 59.3], [453, 1.2]], 9, FACE, .8, .4); F.add(upper);
  const coverP = [[27, 72.4], [27, 127.6], [453, 127.6], [453, 72.4], [347.6, 72.4], [347.6, 92.8, 6.5], [132.6, 92.8, 6.5], [132.6, 72.4]];
  /* cover closed, or folded down on its hinges at the lower edge */
  { const c = new T.Group(); c.add(shape(coverP, 9, FACE, .8, .4)); c.add(k.put(c, shape([[29, 128.8], [451, 128.8], [451, 129.8], [29, 129.8]].reverse(), 6, BK, 0, .1), 0, 0, 0)); F.add(c); k.part('cover', c, { press: 0, zoom: 4 }); k.extra('open', c, true);
    const o = new T.Group(), q = shape(coverP, 9, FACE, .8, .4), y0 = py(127.6) * U; q.position.y = -y0; const w = new T.Group(); w.add(q); for (const x of [63.5, 416.5]) k.put(w, k.rbox(72 * U, 11 * U, 4 * U, 1 * U, BK, .4 * U), px(x) * U, 9 * U, -4 * U); w.rotation.x = Math.PI / 2; w.position.set(0, py(130) * U, 9.5 * U); o.add(w); F.add(o); k.part('cover', o, { press: 0, zoom: 4 }); k.extra('open', o); }
  sheet(F, px(28), py(38), px(452), py(2.2), 9, p => { p.fill('#333436', px(28) - 1, 0, px(452) + 1, H); const c = '#74777a'; wide(p, 'YAMAHA', 44, 9.6, 6.6, 27, c); wide(p, 'SIGNAL  PROCESSOR', 404, 11.9, 1.95, 27.3, c, 600, 'right'); wide(p, 'DME7', 441.5, 10.7, 4.8, 34.4, c, 700, 'right'); }, { z: 9.42 * U, g: 2.52 });
  /* control panel in the middle: two frames around a glossy black plate */
  { const g = new T.Group(); g.add(shape([[133.2, 39.8], [346.9, 39.8], [346.9, 92], [133.2, 92]].reverse(), 8, pl('#0a0a0b', 1.3), 6, .4)); g.add(shape([[135.4, 42], [344.8, 42], [344.8, 90.2], [135.4, 90.2]].reverse(), 9.4, pl('#2b2c2e', 1.3), 4.6, .5)); g.add(shape([[137.3, 43.6], [342.9, 43.6], [342.9, 88.6], [137.3, 88.6]].reverse(), 9.7, pl('#0c0c0d', 1.25), 3.2, .3)); F.add(g); }
  const PZ = 10.05;
  sheet(F, px(139), py(87.5), px(341), py(45), 12, p => { p.fill('#0c0c0d', px(139) - 1, 0, px(341) + 1, H); const t = (s, x, y, h, al) => p.text(s, px(x), py(y), h, WH, al); t('A', 144.7, 57.5, 2.5); t('B', 144.7, 72.2, 2.5); t('Fn', 172.8, 65.2, 2.1); t('MENU/', 290.2, 54.2, 2.2, 'right'); t('HOME', 290.2, 57.1, 2.2, 'right');
    const X = x => px(x) - p.x0, G = p.g; G.strokeStyle = WH; G.fillStyle = WH; G.lineWidth = .65; G.beginPath(); G.moveTo(X(286), 74.2 - 45); G.lineTo(X(289.2), 74.2 - 45); G.arc(X(289.2), 75.6 - 45, 1.4, -Math.PI / 2, Math.PI / 2); G.stroke(); G.beginPath(); G.moveTo(X(284.4), 74.2 - 45); G.lineTo(X(286.9), 73 - 45); G.lineTo(X(286.9), 75.4 - 45); G.fill();
    G.fillRect(X(308.2), 56.2 - 45, 2.4, 1.4); G.fillRect(X(309.2), 53.4 - 45, .4, 1.4); G.beginPath(); G.moveTo(X(308.6), 54.4 - 45); G.lineTo(X(310.2), 54.4 - 45); G.lineTo(X(309.4), 55.7 - 45); G.fill();
  }, { z: PZ * U, g: 1.25 });
  const pz = (PZ + .05) * U;
  fix(F, 'abled', [[151, 57.5], [151, 72.2]], [S(k.rbox(5.2 * U, 1.9 * U, .1 * U, .9 * U, pl('#1a3a28', 1.4), .001)), S(k.rbox(4.5 * U, 1.25 * U, .5 * U, .6 * U, basic('#9dffd0'), .1 * U))], { z: pz, zoom: 2.2 });
  { const g = new T.Group(); g.add(k.rbox(86.4 * U, 20.4 * U, .2 * U, 1.2 * U, pl('#1a1b22', 1.4), .001)); const s = k.screen(78.4 * U, 16.8 * U, 1344, (c, w, h, st) => DME.lcd(c, w, h, st && st.at ? st : DME.fresh())); k.put(g, s, .2 * U, .3 * U, .3 * U); k.put(F, g, px(227.9) * U, py(65.2) * U, pz); k.part('display', g, { press: 0, zoom: 2.1 }); }
  for (const [id, x, y] of [['fn', 164.4, 65.3], ['menuhome', 296.7, 55.9], ['back', 296.7, 75.7]]) { const g = new T.Group(); g.add(k.rbox(8 * U, 8 * U, .1 * U, 1 * U, pl('#020203'), .001)); g.add(k.rbox(6.8 * U, 6.8 * U, 1.7 * U, .8 * U, pl('#2c2d2f', 1.5), .35 * U)); k.put(F, g, px(x) * U, py(y) * U, pz); k.part(id, g, { zoom: 2 }); }
  { const g = new T.Group(), kn = pl('#1e1f20', 1.45); g.add(k.cyl(11.1 * U, .5 * U, pl('#050506'), { seg: 56 })); g.add(k.plate(scal(10.4, 60, .35), 10.5 * U, kn, .5 * U)); g.add(k.put(g, k.cyl(8.6 * U, .25 * U, pl('#242526', 1.5), { seg: 48 }), 0, 0, 10.6 * U)); k.put(F, g, px(319.8) * U, py(65.6) * U, pz); k.part('knob', g, { turn: 1, zoom: 2 }); }

  /* ================= behind the cover: slots, card slot and lamp ================= */
  { const rows = (x, a, b) => seq(a, b - a + 1, 1).map(i => [x, 74.4 + 4 * i]), L = [...rows(48.6, 0, 4), ...rows(48.6, 9, 9), ...rows(69.7, 0, 4), ...rows(69.7, 9, 10), ...rows(90.6, 0, 4), ...rows(90.6, 9, 11), ...rows(111.7, 0, 11), ...seq(135.2, 11, 21.03).flatMap(x => rows(x, 6, 11)), ...rows(369, 0, 11), ...rows(390.1, 0, 10), ...rows(411.1, 0, 10), ...rows(432, 0, 9)];
    const g = new T.Group(); F.add(g); k.extra('open', g); const zz = .55 * U, pt = P => PT(P); many(g, 'intake', pt(L), [S(k.rbox(14 * U, 2.1 * U, .1 * U, 1 * U, pl('#040405'), .001))], { z: zz, press: 0, zoom: 3 }); many(g, null, pt([[47.1, 96.6], [100, 96.6]]), phil(3.1, 1.2), { z: zz });
    const s = new T.Group(); s.add(k.plate([[-13, 1.9], [-7.2, 1.9], [-6.2, 3.6], [6.2, 3.6], [7.2, 1.9], [13, 1.9], [13, -1.9], [7.2, -1.9], [6.2, -3.6], [-6.2, -3.6], [-7.2, -1.9], [-13, -1.9]].reverse().map(q => q.map(v => v * U)), .1 * U, pl('#050506'), .001)); s.add(k.put(s, k.box(24 * U, 1 * U, .1 * U, pl('#33363a')), 0, .6 * U, .1 * U)); k.put(g, s, px(69.6) * U, py(99.8) * U, zz); k.part('sdslot', s, { press: 0, zoom: 2.2 });
    many(g, 'sdled', pt([[89.8, 98.7]]), [S(k.cyl(1.7 * U, .1 * U, pl('#060607'))), S(k.cyl(1.4 * U, .9 * U, pl('#27664a', 1.3), { top: 1 * U }))], { z: zz, press: 0, zoom: 2.2 }); }

  /* ================= print on the rear ================= */
  const r = L => L.map(([x, y]) => [x + 25, y]), q = 3.879, m = L => L.map(([x, y]) => [x / q, y / q]);
  const dinX = [353, 378.7], bar = (p, x0, x1, y0, y1, title, ty) => { const tw = title ? title.length * .95 + 2.4 : 0, X = v => px(v + 25), c = (x0 + x1) / 2; p.box(WH, X(x0), py(y1), X(x1), py(y0), 1.6, .38); if (title) { p.fill('#1b1c1d', X(c - tw), py(y0 + 1), X(c + tw), py(y0 - 1)); p.text(title, X(c), py(y0), 2.5, WH); } };
  const rear = (x0, x1) => sheet(R, px(x0), .4, px(x1), H - .4, 10, p => { const t = (s, x, y, h, al, c = WH) => p.text(s, px(x / q + 25), py(y / q), h, c, al), l = (w, ...P) => p.line(WH, w, ...P.map(([x, y]) => [px(x / q + 25), py(y / q)])), G = p.g;
    p.fill('#1b1c1d', px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) { l(.45, [75, 72], [75, 85]); onoff(p, 75 / q + 25, 152 / q, 1.4); t('A', 146, 214, 3.7); t('B', 146, 347, 3.7); t('INPUT:100W', 234, 493, 2.1); }
    else { wide(p, 'YAMAHA', 730 / q + 25, 87 / q, 6.4, 26.6, WH); t('SIGNAL PROCESSOR', 846, 77, 2.6, 'left'); t('MODEL DME7', 846, 93, 2.6, 'left'); }
    for (const [cx, f] of [[808, 0], [1120, 1]]) { const F0 = cx - 134, F1 = cx + 133; l(.38, [F0, 242], [F0, 235], [F0 + 3, 232.8], [cx - 16, 232.8]); l(.38, [cx + 16, 232.8], [F1 - 3, 232.8], [F1, 235], [F1, 242]); t('GPI', cx, 232.8, 2.5);
      const n = f ? ['G', 'G', '4', '3', '2', '1', '8', '7', '6', '5', '4', '3', '2', '1'] : ['G', 'G', '8', '7', '6', '5', '16', '15', '14', '13', '12', '11', '10', '9'], X = i => cx - 102.8 + i * 13.58; p.fill(WH, px((X(2) - 7) / q + 25), py(267 / q), px((X(5) + 7) / q + 25), py(254 / q)); n.forEach((s, i) => t(s, X(i), 261, 2, 'center', i > 1 && i < 6 ? '#1b1c1d' : WH)); if (!f) p.box(WH, px((X(6) - 5.4) / q + 25), py(267 / q), px((X(6) + 5.4) / q + 25), py(254.6 / q), .8, .22);
      t('+5VDC', X(14) + 4, 247.5, 1.75); l(.3, [X(14), 266], [X(14), 259.5], [X(15), 259.5], [X(15), 266]); l(.3, [X(14.5), 259.5], [X(14.5), 253]); l(.3, [X(13) + 8, 254], [X(13) + 8, 266]);
      p.fill(WH, px((X(2) - 7) / q + 25), py(306.5 / q), px((X(5) + 7) / q + 25), py(296 / q)); t('OUT', X(3.5), 301.7, 1.8, 'center', '#1b1c1d'); l(.35, [X(5) + 7, 306.3], [X(13) + 8, 306.3], [X(13) + 8, 298]); t('IN', X(9.5), 301.7, 1.8); }
    if (x0 >= 200 || 1) { bar(p, 711 / q, 777 / q, 345 / q, 472 / q, 'USB'); t('TO', 743, 358.5, 2.4); t('HOST', 743, 374, 2.4); bar(p, 856 / q, 942 / q, 345 / q, 472 / q, 'USB'); t('TO', 898, 358.5, 2.4); t('DEVICE', 898, 374, 2.4); bar(p, 985 / q, 1120 / q, 345 / q, 470 / q, '');
      { const X = v => px(v / q + 25) - p.x0; G.fillStyle = '#1b1c1d'; G.fillRect(X(1031), 86, 11.4, 6); G.fillStyle = WH; for (const [x, y] of [[1046, 334], [1033, 349], [1059.5, 349]]) G.fillRect(X(x), y / q, 3.4, 2.1); l(.35, [1053, 342], [1053, 345.2]); l(.35, [1031, 345.2], [1075, 345.2]); }
      bar(p, 1321 / q, 1518 / q, 208 / q, 311 / q, 'MIDI'); t('OUT', 1369, 298, 3); t('IN', 1469, 298, 3); bar(p, 1525 / q, 1613 / q, 208 / q, 311 / q, 'DCP'); bar(p, 1225 / q, 1613 / q, 318 / q, 470 / q, ''); t('PRIMARY', 1310, 458, 3); t('SECONDARY', 1413, 458, 3); wide(p, 'Dante', 1521 / q + 25, 341 / q, 5.4, 20.5, WH, 600);
      for (const [x, s] of [[1492, 'PRIMARY'], [1570, 'SECONDARY']]) { const a = x == 1492 ? 1478 : 1555; t(s, x, 374, 2); l(.3, [a, 393], [a, 384], [a + 24, 384], [a + 24, 402]); t('LINK/', a + 5, 398.5, 1.9); t('ACT', a, 410.5, 1.9); t('1G', a + 24, 410.5, 1.9); } }
  }, { z: .15 * U, g: 1.9 });
  rear(25.6, 200); rear(200, 454.4);

  /* ================= rear parts ================= */
  const fr = (id, L, layers, o = {}) => fix(R, id, r(m(L)), layers, { ...ZZ, z: .2 * U, ...o });
  /* bent edge around the rear: top, left and right, mitred */
  { const e = [[0, 0], [430, 0], [430, 131], [422, 131], [420.2, 129], [420.2, 9.8], [9.8, 9.8], [9.8, 129], [8, 131], [0, 131]].map(([x, y]) => [x + 25, y]); R.add(shape(e.reverse(), 1.4, pl('#222325', 1.35), 0, .3)); for (const s of [[[25.4, .4], [34.8, 9.8]], [[454.6, .4], [445.2, 9.8]]]) { const [a, b] = s, g = k.box(Math.hypot(9.4, 9.4) * U, .35 * U, .1 * U, pl('#050506')); g.rotation.z = Math.atan2(a[1] - b[1], b[0] - a[0]); k.put(R, g, px((a[0] + b[0]) / 2) * U, py((a[1] + b[1]) / 2) * U, 1.72 * U); } }
  const zE = { z: 1.7 * U }; fr(null, [[90, 23], [588, 23], [1084, 23], [1579, 23], [23, 90], [1646, 90], [23, 430], [1646, 430]], phil(2.9, 1, '#8d9194'), zE);
  fr(null, [[90, 481], [588, 481], [1084, 481], [1579, 481], [638, 61], [650, 277], [962, 277], [1274, 277], [638, 365], [743, 401], [1371, 208], [1470, 208]], phil(2.9, 1, '#8d9194'));
  { const g = new T.Group(); g.add(k.rbox(20.6 * U, 33.5 * U, 2 * U, 1 * U, pl('#1d1e20', 1.45), .4 * U)); g.add(k.put(g, k.box(17.4 * U, 30 * U, .1 * U, pl('#070708')), 0, 0, 2 * U)); const w = k.rbox(12.6 * U, 26 * U, 5.4 * U, 1 * U, pl('#26282a', 1.5), .5 * U); w.rotation.x = .2; k.put(g, w, 0, .5 * U, 1.2 * U); k.put(R, g, px(144 / q + 25) * U, py(117 / q) * U, .2 * U); k.part('power', g, { press: 0, zoom: 2.6 }); }
  fr('acin', [[146, 272], [146, 405]], iec(24.8, 20.4), { zoom: 2.8 });
  { const L = fanG(44.6, 41.4, [44.4, 37.2, 30, 22.8, 7]); L.slice(4, 8).forEach(l => l.geo.rotateZ(1.75)); fr('fan', [[424, 227]], L, { zoom: 3 }); }
  fr('gscrew', [[301, 427]], [S(k.ring(4.9 * U, 4.5 * U, .05 * U, basic(WH))), ...phil(3.9, 1.6, '#8d9194')]);
  /* 16-pin GPI sockets with a flange at both ends */
  { const gr = pl('#7fd6a4', 1.05), PX = seq(-26.25, 16, 3.5), cp = (b, L, zz) => join(L.map(([x, y]) => { const a = b.geometry.clone(); a.translate(x * U, y * U, zz * U); return a; }));
    fr('gpi', [[808, 282], [1120, 282]], [S(k.frame(67.6 * U, 7.4 * U, 3.2 * U, .5 * U, .5 * U, gr)), S(k.box(58 * U, 6.4 * U, .5 * U, pl('#0b1a12'))), { geo: cp(k.box(5 * U, 7 * U, 3.2 * U, '#000'), [[-31.2, 0], [31.2, 0]], 0), mat: gr, z: 0 }, { geo: cp(k.box(.4 * U, 6 * U, 2.6 * U, '#000'), seq(-28, 17, 3.5).map(x => [x, 0]), 0), mat: gr, z: 0 }, { geo: cp(k.box(1.1 * U, 1.1 * U, 3 * U, '#000'), seq(-28, 17, 3.5).map(x => [x, 2.9]), 0), mat: gr, z: 0 }, pin(.45, PX.map(x => [x, -.2]), 2.4, metal('#e6d9a8', .3), .4), ...[-31.2, 31.2].flatMap(x => [S(k.cyl(1.7 * U, .3 * U, brass), null, 3.2 * U, x * U), S(k.cyl(.9 * U, .1 * U, hole), null, 3.52 * U, x * U), S(k.box(5 * U, 3.6 * U, 4.2 * U, pl('#17181a', 1.4)), null, 0, x * U, 5.4 * U)])], { zoom: 2.8 }); }
  /* USB-C, USB-A */
  fr('usbhost', [[743, 430]], [S(k.rbox(11.4 * U, 5 * U, .1 * U, 2.4 * U, pl('#050506'), .001)), S(k.rbox(9.2 * U, 3.4 * U, .9 * U, 1.65 * U, metal('#c9c3b8', .3), .001)), S(k.rbox(8.3 * U, 2.5 * U, .1 * U, 1.2 * U, hole, .001), null, .9 * U), S(k.box(6.4 * U, .7 * U, .1 * U, pl('#2a2b2d', 1.3)), null, 1 * U)], { zoom: 2 });
  fr('usbdev', [[898, 422]], [S(k.rbox(16.6 * U, 9 * U, .1 * U, .8 * U, pl('#050506'), .001)), S(k.frame(14.6 * U, 7 * U, 1.2 * U, .5 * U, .5 * U, metal('#d5d8da', .3))), S(k.box(13.4 * U, 5.8 * U, .3 * U, hole)), S(k.box(11.6 * U, 2 * U, 1.1 * U, pl('#d9d9d6', 1.05)), null, 0, 0, 1.3 * U), ...[-3.4, 3.4].map(x => S(k.box(1.4 * U, .7 * U, .2 * U, brass), null, .3 * U, x * U, -2 * U))], { zoom: 2 });
  /* security slot, also for the cable hook */
  fr('hook', [[685, 379]], [S(k.rbox(6.8 * U, 11.4 * U, .1 * U, 3.3 * U, basic('#f2f4f5'), .001)), S(k.rbox(3.6 * U, 8.2 * U, .2 * U, 1.7 * U, pl('#030304'), .001))], { zoom: 2.2 });
  fr(null, [[62, 460], [1610, 460]], [S(k.rbox(8 * U, 2.6 * U, .1 * U, 1.2 * U, basic('#dfe5e8'), .001))]);
  fr('network', [[1053, 409]], rj(), { zoom: 2.2 }); fr('dcp', [[1568, 270]], rj(), { zoom: 2.2 });
  fr('netled', [[1105, 427]], [S(k.cyl(1.7 * U, .1 * U, pl('#0a0b0b'))), S(k.cyl(1.35 * U, .8 * U, basic('#58e6b0'), { top: 1 * U }))], { zoom: 2 });
  fr('dled', [[1478, 423], [1502, 423], [1555, 423], [1579, 423]], [S(k.cyl(1.6 * U, .1 * U, pl('#0a0b0b'))), S(k.cyl(1.25 * U, .6 * U, pl('#3a3b3d', 1.3), { top: 1 * U }))], { zoom: 2.2 });
  /* 5-pin MIDI sockets */
  { const din = [S(k.ring(7.7 * U, 6.6 * U, 1.6 * U, pl('#1c1d1f', 1.45))), S(k.cyl(6.7 * U, .5 * U, pl('#101113', 1.3), { seg: 40 })), pin(.85, [[-4.6, 0], [-3.25, -3.25], [0, -4.6], [3.25, -3.25], [4.6, 0]], .12, hole, .5), S(k.box(2.6 * U, 1.6 * U, 1.7 * U, hole), null, 0, 0, 6.4 * U)]; fr('midiout', [[1369, 255]], din, { zoom: 2.2 }); fr('midiin', [[1469, 255]], din, { zoom: 2.2 }); }
  fr('primary', [[1310, 390]], eth(), { zoom: 2.4 }); fr('secondary', [[1413, 390]], eth(), { zoom: 2.4 });
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
