/* Yamaha AG03MK2 and AG06MK2 live streaming mixers: 3D model and the Guide() call. Texts are in content.js, the AG Controller copy in screens.js and menu.html.
   Outline and places of the knobs, buttons, jacks and screws come from the drawings in the user guide (pages 9, 11, 74 and 75), print details and colors from Yamaha's product photos.
   x = mm from the left edge, v = mm from the rear edge along the panel, d = mm below the panel around the jacks. */
{
const U = 1 / 20;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const B = model == 'ag06', W = B ? 152 : 126, D = 200, HALF = W / 2, H = 100;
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

  /* ================= body ================= */
  const TL = k.group(M, 0, 47.4 * U, 0); TL.rotation.x = 6.17 * Math.PI / 180;
  const WB = '#e3e2de', BODY = pl(WB, 1.02), GY = '#6d6e72', INKG = '#66676b', SC = 5.434, OX = B ? 117 : 1091;
  const lerp = (L, q) => { for (let i = 1; i < L.length; i++) if (q <= L[i][0]) { const [a, b] = L[i - 1], [c, d] = L[i]; return b + (d - b) * (q - a) / (c - a); } return L[L.length - 1][1]; };
  const inset = d => lerp([[0, 6.2], [2, 4.7], [4, 3.6], [8, 1.7], [10, .8], [12.5, 0], [22.5, 0], [26, .3], [30, .9], [33, 1.7], [36, 2.8], [39, 4.2], [42, 6.4], [45, 9.2], [47, 11.8], [49, 14.8], [51, 18.2], [53, 22], [55, 26.2]], d);
  const top = v => v < 11 ? 11 - Math.sqrt(Math.max(0, 121 - (11 - v) ** 2)) : v < 185.9 ? lerp([[11, 0], [67.8, 0], [69.5, .15], [71, .6], [72.8, 1.5], [80.2, 6.9], [82, 7.8], [83.6, 8.25], [85.4, 8.4], [186, 8.4]], v) : 22 - Math.sqrt(Math.max(0, 185 - (v - 185.9) ** 2));
  const bot = v => v < 186 ? lerp([[0, 50.6], [.6, 52.4], [1.6, 53.7], [3, 54.6], [4.7, 55], [186, 35.6]], v) : 22 + Math.sqrt(Math.max(0, 185 - (v - 185.9) ** 2));
  const VS = [0, .3, 1, 2, 3.2, 4.7, 6.5, 8.6, 11, 20, 35, 50, 67.8, 69.5, 71, 72.8, 74.6, 76.5, 78.4, 80.2, 82, 83.6, 85.4, 100, 120, 140, 160, 175, 185.9, 189, 192, 194.6, 196.6, 198, 199, 199.5];
  const V3 = (x, d, v) => [x * U, -d * U, (v - H) * U], mesh = (P, I, uv, m) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv ? uv.flat() : new Float32Array(P.length * 2), 2)); g.setIndex(I); g.computeVertexNormals(); const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const grid = (row, n, flip) => { const P = [], I = []; VS.forEach((v, i) => { for (let j = 0; j <= n; j++) P.push(row(v, j / n)); if (i) for (let j = 0; j < n; j++) { const a = (i - 1) * (n + 1) + j, b = a + 1, c = a + n + 1, d = c + 1; I.push(...(flip ? [a, b, c, b, d, c] : [a, c, b, b, c, d])); } }); return [P, I]; };
  const shell = new T.Group();
  for (const s of [-1, 1]) { const [P, I] = grid((v, t) => { const d = top(v) + (bot(v) - top(v)) * t; return V3(s * (HALF - inset(d)), d, v); }, 26, s < 0); shell.add(mesh(P, I, 0, BODY)); }
  { const [P, I] = grid((v, t) => { const d = bot(v), e = HALF - inset(d); return V3(-e + 2 * e * t, d, v); }, 2, 0); shell.add(mesh(P, I.slice().reverse(), 0, pl('#c9c8c4', .9))); }
  { const P = [], I = [], n = 24; for (let i = 0; i <= n; i++) { const d = 11 + 39.6 * i / n, e = HALF - inset(d); P.push(V3(-e, d, 0), V3(e, d, 0)); if (i) { const a = 2 * i - 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } shell.add(mesh(P, I, 0, BODY)); }

  /* ================= print on top, in the units of the drawing on page 11 ================= */
  const ic = g => { const lw = w => { g.lineWidth = w; g.lineCap = 'butt'; }, ln = (w, ...L) => { lw(w); g.beginPath(); L.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }, rp = (x0, y0, x1, y1, r) => { g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath(); },
    col = c => { g.fillStyle = g.strokeStyle = c; }, bx = (x0, y0, x1, y1, r = 5, w = 1.7) => { rp(x0, y0, x1, y1, r); lw(w); g.stroke(); }, fl = (x0, y0, x1, y1, r = 0) => { rp(x0, y0, x1, y1, r); g.fill(); },
    tx = (s, x, y, h, al = 'center', wd = 0, fam = 'Barlow,Arial,sans-serif', wt = 600) => { g.save(); g.translate(x, y); g.font = `${wt} ${h}px ${fam}`; g.textAlign = al; g.textBaseline = 'middle'; if (wd) g.scale(wd / g.measureText(s).width, 1); g.fillText(s, 0, h * .05); g.restore(); };
    const mic = (x, y) => { bx(x - 4, y - 17, x + 4, y + 3, 4, 1.8); lw(1.8); g.beginPath(); g.arc(x, y - 1, 8, 0, Math.PI); g.stroke(); ln(1.8, [x, y + 7], [x, y + 15]); ln(1.8, [x - 6, y + 15], [x + 6, y + 15]); ln(1.6, [x - 8, y - 6], [x - 8, y]); ln(1.6, [x + 8, y - 6], [x + 8, y]); };
    const gtr = (x, y, a = 0, f = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-3, 0); g.bezierCurveTo(-8, 0, -7, 5, -6, 6); g.bezierCurveTo(-11, 9, -10, 17, 0, 17); g.bezierCurveTo(10, 17, 11, 9, 6, 6); g.bezierCurveTo(7, 5, 8, 0, 3, 0); f ? g.fill() : (lw(1.7), g.stroke()); ln(f ? 3 : 1.7, [0, f ? 2 : 6], [0, -15]); ln(3.4, [0, -11], [0, -18]); g.beginPath(); g.arc(0, 8, 2.2, 0, 7); if (f) g.fillStyle = GY; g.fill(); g.restore(); };
    const keys = (x, y, c = WB) => { const w = 34; fl(x - w, y - 11, x + w, y + 10, 2); g.fillStyle = c; g.fillRect(x - w + 4, y - 4, 2 * w - 8, 14); g.fillStyle = g.strokeStyle; for (let i = 1; i < 14; i++) g.fillRect(x - w + 3.4 + i * 4.3, y - 4, 1, 14); [1, 2, 4, 5, 6, 8, 9, 11, 12, 13].forEach(i => g.fillRect(x - w + 2.6 + i * 4.3, y - 4, 2.6, 8)); };
    const plug = (x, y) => [-7, 7].forEach(d => { ln(2, [x - 23, y + d], [x - 12, y + d]); fl(x - 12, y + d - 5, x + 6, y + d + 5, 1.5); fl(x + 8, y + d - 4, x + 14, y + d + 4); ln(2.4, [x + 14, y + d], [x + 23, y + d]); }), plugs = plug;
    const spk = (x, y, c, bg) => { col(c); fl(x - 17, y - 26, x + 17, y + 26, 3); col(bg); lw(2); g.beginPath(); g.arc(x, y - 14, 5.4, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y + 8, 13, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y + 8, 6.4, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y + 8, 2.4, 0, 7); g.fill(); };
    const hp = (x, y) => { lw(1.8); g.beginPath(); g.arc(x, y - 1, 15.5, Math.PI * .85, Math.PI * 2.15); g.stroke(); for (const s of [-1, 1]) { g.save(); g.translate(x + s * 8.5, y + 9); g.rotate(-s * .32); fl(-2.6, -7, 2.6, 8, 2); g.restore(); } };
    const lap = (x, y) => { bx(x - 20, y - 16, x + 20, y + 9, 2, 1.8); g.beginPath(); g.moveTo(x - 22, y + 11); g.lineTo(x + 22, y + 11); g.lineTo(x + 28, y + 17); g.lineTo(x - 28, y + 17); g.closePath(); lw(1.8); g.stroke(); }, ph = (x, y, q = 1) => { bx(x - 7 * q, y - 15 * q, x + 7 * q, y + 13 * q, 3, 1.8); ln(3, [x, y + 14 * q], [x, y + 19 * q]); };
    const usb = (x, y) => { ln(1.7, [x - 17, y], [x + 14, y]); g.beginPath(); g.arc(x - 18, y, 3.4, 0, 7); g.fill(); g.beginPath(); g.moveTo(x + 20, y); g.lineTo(x + 13, y - 3.4); g.lineTo(x + 13, y + 3.4); g.fill(); ln(1.5, [x - 10, y], [x - 4, y - 6], [x + 2, y - 6]); ln(1.5, [x - 6, y], [x, y + 6], [x + 5, y + 6]); g.beginPath(); g.arc(x + 4, y - 6, 2.2, 0, 7); g.fill(); g.fillRect(x + 5, y + 4, 4, 4); };
    const off = (x, y) => { ln(1.6, [x - 7, y + 5], [x + 7, y + 5]); fl(x - 4, y - 4, x + 4, y + 4); }, on = (x, y) => { ln(1.6, [x - 7, y + 3], [x + 7, y + 3]); fl(x - 4, y - 1.4, x + 4, y + 2.6); }, pw = (x, y) => { lw(1.8); g.beginPath(); g.arc(x, y + 1, 8, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); ln(1.8, [x, y - 10], [x, y]); };
    const dial = (x, y, r, m, zy, gn) => { for (let i = 0; i <= 10; i++) { const t = (-150 + 30 * i) * Math.PI / 180, X = q => x + Math.sin(t) * q, Y = q => y - Math.cos(t) * q; if (i == 0 || i == 10 || m && i == 8) ln(3.4, [X(r - 2.6), Y(r - 2.6)], [X(r + 3.4), Y(r + 3.4)]); else { g.beginPath(); g.arc(X(r), Y(r), 1.7, 0, 7); g.fill(); } } if (gn) { lw(3); g.beginPath(); g.arc(x, y, r + 1, -Math.PI * .98, -Math.PI * .84); g.stroke(); } tx('0', x - zy[0], y + zy[1], 16); tx('10', x + zy[0] + 3, y + zy[1], 16); };
    return { g, lw, ln, rp, col, bx, fl, tx, mic, gtr, keys, plugs, spk, hp, lap, ph, usb, off, on, pw, dial }; };
  const drawTop = g => { const P = ic(g), { ln, col, bx, fl, tx, mic, gtr, keys, plugs, spk, hp, lap, ph, usb, off, on, pw, dial } = P, o = B ? 0 : 832, big = (x, y = 945, m = 1) => dial(x, y, 50, m, [37, 43]);
    const badge = (x, y) => { bx(x - 28, y - 13, x + 28, y + 13, 3, 1.4); fl(x - 54, y - 9, x + 54, y + 9, 4); col(WB); tx('24-bit/', x - 48, y, 14, 'left', 44); tx('192kHz', x - 2, y, 15, 'left', 50, 'Arial,sans-serif', 'italic 800'); col(INKG); };
    const strm = (x, y, l) => l.forEach((s, i) => { tx(s, x - 26, y + (i - 1) * 25.5, 14.5, 'right'); i == 1 ? ln(1.6, [x - 23, y], [x - 11, y]) : ln(1.6, [x - 23, y + (i - 1) * 25.5], [x - 18, y + (i - 1) * 25.5], [x - 11, y + (i - 1) * 19]); });
    const btns = L => L.forEach(([s, x, y]) => { tx(s, x, y - 27, 16); ln(1.8, [x - 27 + 6, y], [x, y]); });
    col(INKG);
    /* right side, the same on both models */
    tx('MONITOR OUT', (B ? 834 : 1609), 110, 17); spk(874 + o, 155, INKG, WB); spk(874 + o, 272, INKG, WB); col(INKG); ln(1.6, [845 + o, 187], [882 + o, 187]); tx('L', 873 + o, 199, 15); ln(1.6, [845 + o, 243], [882 + o, 243]); tx('R', 873 + o, 231, 15); hp(874 + o, 356);
    { const f = B ? 673 : 1506, c = B ? 718 : 1551; bx(f, 309, f + 90, 411); tx('FOOT SW', c, 400, 15.5); }
    tx('YAMAHA', 806 + o, 457, 45, 'center', 138, 'Arial,sans-serif', 700); tx(B ? 'AG 06' : 'AG 03', 809 + o, 521, 19, 'center', 130, 'Arial,sans-serif', 800); pw(849 + o, 572);
    tx('PEAK', 823 + o, 623, 15); tx('SIG', 823 + o, 656, 15); tx('L', 768 + o, 640, 15); tx('R', 880 + o, 640, 15);
    fl(719 + o, 674, 900 + o, 1072, 7); col('#f1f1ef'); tx('MIX MINUS', 821 + o, 692, 16); tx(B ? 'CH 1-2' : 'CH 1-2G', 821 + o, 752, 15); ln(1.6, [800 + o, 721], [749 + o, 721], [745 + o, 725], [745 + o, 795]); ln(1.6, [745 + o, 852], [745 + o, 918]); big(822 + o, 825); big(822 + o, 945); tx('MONITOR', 808 + o, 1039, 25); hp(745 + o, 946); spk(745 + o, 823, '#f1f1ef', GY); col(INKG);
    if (B) {
      ln(1.5, [305, 85], [305, 405], [307, 480], [307, 1072]); ln(1.5, [439, 85], [439, 1072]); ln(1.5, [555, 85], [555, 506]); ln(1.5, [660, 85], [660, 405], [659, 506]); ln(1.5, [765, 85], [765, 300]); ln(1.5, [583, 836], [583, 1068]);
      mic(239, 283); off(239, 316); on(239, 372); tx('LINE', 239, 386, 16); gtr(342, 281); mic(403, 283); off(403, 316); on(342, 372); on(403, 372); tx('GUITAR', 342, 386, 16); tx('LINE', 403, 386, 16);
      ln(1.6, [449, 181], [478, 181]); tx('L/', 449, 194, 15, 'left'); tx('MONO', 449, 210, 15, 'left'); ln(1.6, [449, 273], [478, 273]); tx('R', 449, 287, 15, 'left'); keys(504, 311); ln(1.6, [567, 199], [596, 199]); tx('L', 567, 211, 15, 'left'); ln(1.6, [567, 275], [596, 275]); tx('R', 567, 287, 15, 'left'); plugs(612, 306);
      [504, 612].forEach(x => { tx('HIGH', x - 29, 374, 15, 'left'); tx('LOW', x - 26, 391, 15, 'left'); off(x + 20, 372); on(x + 20, 391); });
      tx('STEREO', 667, 109, 16.5, 'left'); tx('OUT', 667, 126, 16.5, 'left'); ln(1.6, [745, 187], [765, 187]); tx('L', 756, 199, 15); ln(1.6, [745, 243], [765, 243]); tx('R', 756, 231, 15);
      [['1', 239], ['2', 372], ['3/4', 497], ['5/6', 607]].forEach(([s, x]) => tx(s, x, 455, 23, 'center', s.length > 1 ? 41 : 0));
      bx(197, 511, 411, 554, 21); ln(1.8, [217, 536], [268, 536]); tx('+48V', 311, 526, 14.5, 'left'); tx('CH1-2MIC', 311, 544, 14.5, 'left');
      [239, 372].forEach(x => { tx('GAIN', x - 37, 564, 15, 'left'); dial(x, 615, 40, 0, [35, 35], 1); });
      btns([['COMP/EQ', 239, 703], ['AMP SIM', 373, 703], ['REVERB', 239, 765], ['REVERB', 373, 765], ['MUTE', 239, 827], ['MUTE', 373, 827]]); tx('PEAK', 212, 882, 15, 'left'); tx('PEAK', 345, 882, 15, 'left');
      [239, 386, 512, 658].forEach(x => big(x, 945, x != 239 || 1)); big(658, 790); mic(239, 1037); gtr(347, 1034); mic(399, 1037); keys(512, 1043); lap(637, 1035); ph(690, 1035); usb(657, 1009); plugs(658, 864);
      bx(448, 515, 712, 611); fl(448, 515, 712, 542, 5); fl(448, 530, 712, 542); col(WB); tx('HEADSET', 580, 529, 15.5); col(INKG); tx('TO', 512, 566, 15, 'right'); tx('CH 1', 514, 582, 15, 'right'); mic(530, 576); hp(635, 575);
      bx(448, 619, 586, 827); tx('STREAMING', 517, 633, 15.5); tx('OUT', 517, 650, 15.5); badge(517, 699); strm(561, 777, ['DRY CH1-2', 'INPUT MIX', 'LOOPBACK']); bx(594, 619, 712, 722); tx('AUX', 652, 634, 15.5); ph(629, 683, 1.25);
    } else {
      const c = 1287; ln(1.5, [c, 104], [c, 505]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(c, 504); g.arcTo(c, 516, c + 12, 516, 10); g.lineTo(1378, 516); g.arcTo(1388, 516, 1388, 528, 10); g.lineTo(1388, 840); g.arcTo(1388, 851, 1376, 851, 10); g.lineTo(1294, 851); g.arcTo(1284, 851, 1284, 862, 10); g.lineTo(1284, 1072); g.stroke(); ln(1.5, [1483, 104], [1483, 501]); ln(1.5, [1418, 910], [1418, 1066]);
      bx(1297, 103, 1476, 321); fl(1297, 103, 1378, 272, 4); fl(1297, 103, 1320, 268); col('#f1f1ef'); gtr(1329, 121, Math.PI / 2, 1); tx('2G', 1337, 224, 15); tx('GUITAR', 1337, 239, 15); on(1338, 249); col(INKG); off(1338, 294); tx('LINE', 1338, 312, 15); keys(1428, 123); tx('2', 1384, 185, 15, 'left'); ln(1.6, [1383, 193], [1402, 193]); tx('L/', 1384, 206, 15, 'left'); tx('MONO', 1384, 223, 15, 'left'); tx('3', 1384, 278, 15, 'left'); ln(1.6, [1383, 286], [1402, 286]); tx('R', 1384, 300, 15, 'left');
      tx('+48V', 1182, 311, 15); mic(1243, 279); off(1243, 312); on(1243, 370); tx('LINE', 1243, 384, 15.5); tx('GAIN', 1371, 384, 15.5, 'right'); off(1386, 371); on(1386, 391); tx('HIGH', 1400, 373, 15.5, 'left'); tx('LOW', 1400, 390, 15.5, 'left');
      ln(1.6, [1494, 199], [1521, 199]); tx('L', 1493, 210, 15, 'left'); ln(1.6, [1494, 275], [1521, 275]); tx('R', 1493, 287, 15, 'left'); tx('1', 1213, 455, 23); tx('2/3', 1385, 455, 23, 'center', 41);
      tx('+48V', 1206, 536, 15, 'left'); tx('PEAK', 1295, 536, 15, 'left'); tx('GAIN', 1256, 566, 15, 'left'); dial(1322, 606, 40, 0, [35, 34], 1); btns([['COMP/EQ', 1322, 693], ['REVERB', 1322, 755], ['MUTE', 1322, 817]]);
      [[930, 1], [953], [974], [996], [1019, 1], [1042], [1068, 2], [1092], [1117, 1], [1141], [1167, 1], [1194], [1220], [1245, 1], [1267], [1290, 1], [1312], [1334, 1], [1355], [1378, 1], [1402, 1], [1424, 1]].forEach(([y, l]) => { const Y = 40 + .632 * (y - 20), e = l ? 38 : 29; [-1, 1].forEach(s => ln(l == 2 ? 4 : 1.3, [1213 + s * (l ? 11 : 17), Y], [1213 + s * e, Y])); });
      mic(1213, 1037); big(1355); big(1485); gtr(1313, 1034); keys(1374, 1043); lap(1463, 1035); ph(1515, 1035); usb(1485, 1009);
      bx(1397, 515, 1546, 657); fl(1397, 515, 1546, 542, 5); fl(1397, 530, 1546, 542); col(WB); tx('HEADSET', 1471, 529, 15.5); col(INKG); tx('TO', 1434, 613, 15, 'right'); tx('CH 1', 1436, 629, 15, 'right'); mic(1452, 622); hp(1510, 622); tx('AUX', 1434, 686, 16); ph(1472, 684);
      bx(1397, 717, 1546, 851); tx('STREAMING OUT', 1471, 732, 15.5); badge(1471, 760); strm(1520, 812, ['DRY CH1-2G', 'INPUT MIX', 'LOOPBACK']);
    }
    /* joint between the center and the sides */
    g.strokeStyle = 'rgba(60,60,60,.45)'; g.lineWidth = 1; for (const e of [B ? 158 : 1132, B ? 905 : 1735]) { g.beginPath(); g.moveTo(e, 40); g.lineTo(e, 1130); g.stroke(); } };
  { const PPM = 12, map = tex(W * PPM, 200 * PPM, g => { g.fillStyle = WB; g.fillRect(0, 0, 9999, 9999); const q = PPM / SC; g.setTransform(q, 0, 0, q, -OX * q, -40 * q); drawTop(g); }), P = [], I = [], uv = []; VS.forEach((v, i) => { const d = top(v), e = HALF - inset(d); [-1, 1].forEach(s => { P.push(V3(s * e, d, v)); uv.push([(HALF + s * e) / W, 1 - v / 200]); }); if (i) { const a = 2 * i - 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }); const m = printed(map, 1.07); m.polygonOffset = false; shell.add(mesh(P, I, uv, m)); }
  /* name and raised field on the sides */
  for (const s of [-1, 1]) { const g = k.group(TL, s * (HALF + .12) * U, 0, 0); g.rotation.y = s * Math.PI / 2; const w = 190, map = tex(w * 7, 26 * 7, c => { c.setTransform(7, 0, 0, 7, 0, 0); c.translate(0, -9.5); const X = v => s > 0 ? 199.5 - v : v; c.strokeStyle = 'rgba(70,70,70,.5)'; c.lineWidth = .3; const a = Math.min(X(12.3), X(196)), b = Math.max(X(12.3), X(196)); c.translate(-(s > 0 ? 2 : 8), 0); c.beginPath(); c.moveTo(a + 10, 12.3); c.arcTo(b, 12.3, b, 32.3, 10); c.arcTo(b, 32.3, a, 32.3, 10); c.arcTo(a, 32.3, a, 12.3, 10); c.arcTo(a, 12.3, b, 12.3, 10); c.stroke(); c.fillStyle = INKG; c.font = '700 12.2px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(X(162), 22.8); c.scale(35 / c.measureText('YAMAHA').width, 1); c.fillText('YAMAHA', 0, 0); c.restore(); });
    const o = new T.Mesh(new T.PlaneGeometry(w * U, 26 * U), glow(map)); o.raycast = () => {}; k.put(g, o, s > 0 ? (-99.5 + 2 + 95 + .5) * U : (-100 + 8 + 95) * U, -22.5 * U, 0); }
  TL.add(shell);

  /* ================= controls ================= */
  const pl8 = y => { const g = k.group(TL, 0, -y * U, 0); g.rotation.x = -Math.PI / 2; return g; }, P0 = pl8(0), P1 = pl8(8.4), A = L => L.map(([x, y]) => [(x - OX) / SC, (y - 40) / SC]), o2 = B ? 0 : 832;
  const up = (id, L, la, o = {}) => fix(P0, id, A(L), la, { zoom: 3, ...o }), lo = (id, L, la, o = {}) => fix(P1, id, A(L), la, { zoom: 3, ...o });
  const geoOf = tri => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(tri.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(tri.length * 2), 2)); g.computeVertexNormals(); return g; };
  const quad = (a, b, c, d) => [a, b, c, a, c, d], v = (x, y, z) => [x * U, y * U, z * U];
  const KN = pl('#66686d', 1.12), WHT = '#e9ebec', knob = (c, an, r = 6.4, hh = 14.6) => { const N2 = 48, a = -an * Math.PI / 180, R0 = i => (i % 3 ? 1 : .9), Pt = (i, z, f) => { const t = i / N2 * Math.PI * 2 + a, r2 = r * f * R0(i % N2); return v(Math.cos(t) * r2, Math.sin(t) * r2, z); }, L = [], ring = [[0, 1], [2.2, .97], [3.4, .86], [hh - 1.4, .74], [hh - .6, .68]]; for (let i = 0; i < N2; i++) for (let j = 1; j < ring.length; j++) { const [z0, f0] = ring[j - 1], [z1, f1] = ring[j]; L.push(...quad(Pt(i, z0, f0), Pt(i + 1, z0, f0), Pt(i + 1, z1, f1), Pt(i, z1, f1))); }
    const cr = r * .68, ca = [], n2 = 18, p = (j, z, e) => { const t = j / n2 * Math.PI * 2; return v(Math.cos(t) * e, Math.sin(t) * e, z); }; for (let i = 0; i < n2; i++) ca.push(...quad(p(i, hh - 1.2, cr), p(i + 1, hh - 1.2, cr), p(i + 1, hh - .1, cr * .95), p(i, hh - .1, cr * .95)), p(i, hh - .1, cr * .95), p(i + 1, hh - .1, cr * .95), v(0, 0, hh + .15));
    const bar = k.box(.8 * U, cr * .95 * U, .12 * U, pl(c == WHT ? '#33363b' : '#eef0f1', 1.1)); bar.geometry.translate(0, cr * .48 * U, 0); bar.geometry.rotateZ(a); return [{ geo: geoOf(L), mat: KN, z: 0 }, { geo: geoOf(ca), mat: pl(c, c == WHT ? 1.2 : 1), z: 0 }, S(bar, null, (hh + .1) * U)]; };
  const KB = () => knob(WHT, -150, 7.4, 18.2), KS = () => knob(WHT, -150, 5.7, 16.8);
  const btn = (c = '#696b70') => [S(k.rbox(9.2 * U, 6.6 * U, .3 * U, 3.2 * U, pl('#1d1e20', 1), .05 * U)), S(k.rbox(8.1 * U, 5.5 * U, 2.6 * U, 2.7 * U, pl(c, 1.15), .5 * U))], RB = '#c63d33';
  const lens = c => [S(k.cyl(2 * U, .25 * U, pl('#26272a', 1), { seg: 20 })), S(k.cyl(1.6 * U, 1 * U, basic(c), { top: 1.1 * U, seg: 18 }))], RL = '#9c2f2c', YL = '#b8953a', GL = '#4d8f3a';
  const torx = (c = '#a9b0b7') => { const r = 2.9; return [S(k.cyl(r * U, 1.3 * U, metal(c, .35), { top: r * .86 * U, seg: 22 })), S(k.cyl(1.5 * U, .1 * U, pl('#34383d', 1), { seg: 6 }), null, 1.3 * U)]; };
  const jack = () => [S(k.cyl(7.6 * U, 2.2 * U, metal('#85898b', .42), { seg: 6 })), S(k.ring(5.9 * U, 4.4 * U, 4.4 * U, metal('#8f9395', .4), { seg: 26 })), S(k.ring(4.7 * U, 3.35 * U, 7 * U, metal('#a3a7a9', .36), { seg: 26 })), S(k.cyl(3.4 * U, .6 * U, hole, { seg: 18 }), null, 2.3 * U)];
  const rca = c => [S(k.cyl(7 * U, .8 * U, metal('#b9bcbd', .32), { seg: 26 })), S(k.cyl(5.6 * U, 2 * U, metal('#aeb1b2', .3), { seg: 6 })), S(k.ring(4.15 * U, 3.5 * U, 7 * U, metal('#d8dbdc', .22), { seg: 24 })), S(k.cyl(3.5 * U, 5.8 * U, pl(c, 1.2), { seg: 20 })), S(k.cyl(1.6 * U, .1 * U, hole, { seg: 14 }), null, 5.8 * U)];
  const mini = () => [S(k.ring(3.6 * U, 1.8 * U, .9 * U, pl('#1b1c1e', 1.2), { seg: 24 })), S(k.cyl(1.85 * U, .2 * U, hole, { seg: 16 }))];
  const dscr = [[-9.9, 9.9], [9.9, -9.9]].flatMap(([x, y]) => phil(3, 1.2, '#33373c').map(l => { const g = l.geo.clone(); g.translate(x * U, y * U, 0); return { ...l, geo: g, z: (l.z || 0) + 1.6 * U }; }));
  const comboJ = () => { const plate = k.cyl(11.2 * U, 1.6 * U, pl('#1b1c1e', 1.2), { seg: 40 }), ear = [[-9.9, 9.9], [9.9, -9.9]].map(([x, y]) => S(k.cyl(4 * U, 1.6 * U, pl('#1b1c1e', 1.2), { seg: 22 }), null, 0, x * U, y * U));
    const slot = [90, 210, 330].map((a, i) => { const q = [[3.9, 0], [-3.9, 0], [0, -3.9]][i], c = k.cyl(1.55 * U, .1 * U, hole, { seg: 14 }); return S(c, null, 4 * U, q[0] * U, q[1] * U); });
    return [S(plate), ...ear, S(k.ring(10.7 * U, 8.6 * U, 4.1 * U, pl('#202124', 1.2), { seg: 40 })), S(k.cyl(8.7 * U, 3.6 * U, pl('#141517', 1.2), { top: 8.5 * U, seg: 36 })), S(k.cyl(3.4 * U, .12 * U, hole, { seg: 24 }), null, 3.9 * U), S(k.box(7.8 * U, 1.8 * U, .1 * U, hole), null, 3.9 * U), S(k.box(1.8 * U, 4 * U, .1 * U, hole), null, 3.9 * U, 0, -2 * U), ...slot, S(k.box(4.4 * U, 1.8 * U, 1 * U, pl('#26272a', 1.2)), null, 3.6 * U, 0, 9 * U), ...dscr]; };
  const z1 = { z: .06 * U };
  /* jacks */
  up('micin', B ? [[239, 184], [372, 184]] : [[1213, 184]], comboJ(), z1);
  if (B) { up('linein', [[504, 163], [504, 255]], jack(), z1); up('linein', [[612, 174]], rca('#e9eaea'), z1); up('linein', [[612, 250]], rca('#c32b30'), z1); up('stout', [[718, 168], [718, 261]], jack(), z1); }
  else { up('guitarin', [[1338, 176]], jack(), z1); up('linein', [[1431, 176], [1431, 269]], jack(), z1); up('monrca', [[1537, 174]], rca('#e9eaea'), z1); up('monrca', [[1537, 250]], rca('#c32b30'), z1); }
  up('monout', [[811 + o2, 168], [811 + o2, 261]], jack(), z1); up('phones', [[811 + o2, 353]], jack(), z1); up('foot', [[B ? 718 : 1551, 353]], jack(), z1); up(null, [[B ? 651 : 1575, 212]], phil(3, 1.2, '#33373c'), z1);
  /* buttons beside the jacks */
  up('linesw', B ? [[239, 343], [403, 343]] : [[1243, 343]], btn(), { ...z1, press: 1 }); if (B) up('guitarsw', [[342, 343]], btn(), { ...z1, press: 1 }); else { up('glsel', [[1338, 271]], btn(), { ...z1, press: 1 }); up('phantom', [[1183, 343]], btn(RB), { ...z1, press: 1 }); }
  up('hilo', B ? [[504, 343], [612, 343]] : [[1385, 343]], btn(), { ...z1, press: 1 });
  /* lower panel */
  const LX = B ? [239, 373] : [1322], ly = B ? 0 : -10, ledL = (id, L, c) => lo(id, L, lens(c), z1), bt = (id, L, c) => lo(id, L, btn(c), { ...z1, press: 1 });
  ledL('phantom', [[B ? 217 : 1190, 536]], RL); if (B) bt('phantom', [[268, 536]], RB);
  lo('gain', B ? [[239, 615], [372, 615]] : [[1322, 606]], KS(), z1); ledL('peak', B ? [[198, 882], [331, 882]] : [[1281, 536]], RL);
  const row = (id, xs, y, c, l) => { ledL(id, xs.map(x => [x - (B ? 28 : 30), y + ly]), l); bt(id, xs.map(x => [x + (B ? 19 : 16), y + ly]), c); };
  row('compeq', LX.slice(0, 1), 703, undefined, YL); if (B) row('ampsim', LX.slice(1), 703, undefined, YL); row('reverb', LX, 765, undefined, YL); row('mute', LX, 827, RB, RL);
  lo('level', B ? [[239, 945], [386, 945], [512, 945], [658, 945], [658, 790]] : [[1355, 945], [1485, 945]], KB(), z1); lo('monlevel', [[822 + o2, 825]], KB(), z1); lo('phlevel', [[822 + o2, 945]], KB(), z1); bt('mixminus', [[821 + o2, 721]]);
  lo('hsmic', [[B ? 568 : 1434, 574]], mini(), z1); lo('hsphones', [[B ? 681 : 1510, 574]], mini(), z1); lo('aux', [[B ? 681 : 1510, 686]], mini(), z1);
  { const s = 14.2, rk = k.rbox(9.4 * U, 5.4 * U, 1.7 * U, .5 * U, pl('#1a1b1d', 1.2), .2 * U); lo('power', [[797 + o2, 572]], [S(k.frame(s * U + 1.4 * U, 8.6 * U, 2.6 * U, 1.3 * U, 1 * U, pl('#6b6d71', 1.1))), S(k.box(13 * U, 6.4 * U, .4 * U, hole)), S(rk), S(k.box(3.2 * U, 5 * U, .15 * U, basic('#c9ccce')), null, 1.75 * U, -3.6 * U, 0)], { ...z1, press: 1 }); }
  lo('meter', [787, 858].map(x => [x + o2, 623]), lens(RL), z1); lo('meter', [787, 858].map(x => [x + o2, 656]), lens(GL), z1);
  { const c = [[B ? 561 : 1520, B ? 777 : 812]]; lo('stream', c, [S(k.rbox(5 * U, 9.6 * U, .2 * U, 2.4 * U, pl('#17181a', 1), .02 * U)), S(k.rbox(4.6 * U, 4.8 * U, 2.6 * U, 2 * U, pl('#77797d', 1.1), .5 * U)), S(k.box(4 * U, .5 * U, .15 * U, pl('#4c4e52', 1.1)), null, 2.6 * U)], z1); }
  if (!B) { lo(null, [[1213, 797]], [S(k.rbox(2.9 * U, 75 * U, .12 * U, 1.4 * U, hole, .01 * U))], z1);
    const n = 26, hl = 12.3, w = 5, pr = [], L = []; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, q = Math.abs(t); pr.push([t * hl, q > .97 ? 9.6 : q > .9 ? 11 : 6.2 + 4.6 * q * q + (q > .1 ? (i % 2 ? .35 : -.35) : .1)]); }
    for (let i = 0; i < n; i++) { const [a, b] = [pr[i], pr[i + 1]]; L.push(...quad(v(-w, a[0], a[1]), v(w, a[0], a[1]), v(w, b[0], b[1]), v(-w, b[0], b[1])), ...quad(v(w, a[0], .8), v(w, b[0], .8), v(w, b[0], b[1]), v(w, a[0], a[1])), ...quad(v(-w, b[0], .8), v(-w, a[0], .8), v(-w, a[0], a[1]), v(-w, b[0], b[1]))); } const e = pr[0], f = pr[n]; L.push(...quad(v(-w, e[0], .8), v(w, e[0], .8), v(w, e[0], e[1]), v(-w, e[0], e[1])), ...quad(v(w, f[0], .8), v(-w, f[0], .8), v(-w, f[0], f[1]), v(w, f[0], f[1])));
    lo('fader', [[1213, 945]], [{ geo: geoOf(L), mat: pl('#707276', 1.15), z: 0 }, S(k.box(10.2 * U, .8 * U, 1 * U, pl('#f0f0ee', 1.2)), null, 5.7 * U)], z1); }
  lo(null, B ? [[179, 565], [466, 535], [882, 565], [466, 877], [179, 1025], [882, 1025]] : [[1153, 565], [1369, 535], [1714, 565], [1369, 877], [1153, 1025], [1714, 1025]], torx(), z1);

  /* ================= rear ================= */
  const RR = k.group(TL, 0, 0, -H * U); RR.rotation.y = Math.PI; const RX = B ? 63 : 1159, R2 = L => L.map(([x, y]) => [(x - RX) / 5.69, (y - 167) / 5.69 + H]), re = (id, L, la, o = {}) => fix(RR, id, R2(L), la, { zoom: 3, z: .05 * U, ...o });
  const [c5, cu] = B ? [466, 598] : [1488, 1619], oR = B ? 0 : 947;
  { const y0 = 11.6, h = 38.8, map = tex(W * 12, h * 12, g => { const q = 12 / 5.69; g.setTransform(q, 0, 0, q, -RX * q, -(167 + y0 * 5.69) * q); const { ln, col, bx, fl, tx, lap, ph, usb } = ic(g); col(INKG); tx('YAMAHA', B ? 279 : 1375, 267, 47, 'center', 140, 'Arial,sans-serif', 700); tx(B ? 'AG 06' : 'AG 03', 736 + oR, 260, 24, 'center', 180, 'Arial,sans-serif', 800); tx('LIVE STREAMING MIXER', 736 + oR, 280, 16, 'center', 181);
      bx(c5 - 38, 343, c5 + 39, 400); tx('5V DC', c5, 357, 16); bx(cu - 70, 343, cu + 70, 400); usb(cu - 39, 357); tx('USB 2.0', cu + 28, 357, 16); fl(c5 - 6, 418, c5 + 6, 430, 2); ln(1.6, [c5, 405], [c5, 418]); ln(2.4, [c5 - 3, 430], [c5 - 3, 436]); ln(2.4, [c5 + 3, 430], [c5 + 3, 436]); ph(cu - 36, 422); lap(cu + 45, 422); ln(1.6, [cu, 400], [cu, 422]); ln(1.6, [cu - 18, 422], [cu + 14, 422]);
      g.strokeStyle = 'rgba(60,60,60,.5)'; g.lineWidth = 1.2; const w = W * 5.69; for (const s of [0, 1]) { const X = x => RX + (s ? w - x : x); g.beginPath(); g.moveTo(X(38), 200); g.lineTo(X(38), 270); g.bezierCurveTo(X(42), 350, X(80), 430, X(132), 446); g.quadraticCurveTo(X(152), 448, X(153), 458); g.lineTo(X(153), 482); g.stroke(); } });
    const o = new T.Mesh(new T.PlaneGeometry(W * U, h * U), glow(map)); o.raycast = () => {}; k.put(RR, o, 0, -(y0 + h / 2) * U, .04 * U); }
  const uc = () => [S(k.rbox(12.6 * U, 5.6 * U, .15 * U, 2.8 * U, pl('#0c0d0e', 1), .02 * U)), S(k.frame(9.4 * U, 3.6 * U, .9 * U, .45 * U, 1.75 * U, metal('#8f9396', .3))), S(k.rbox(8.4 * U, 2.7 * U, .3 * U, 1.3 * U, hole, .01 * U)), S(k.box(6.4 * U, .8 * U, .8 * U, pl('#2a2c2f', 1.2)))];
  re('usb', [[cu, 380]], uc()); re('dc5', [[c5, 380]], uc()); re(null, [[B ? 336 : 1357, 321]], [S(k.rbox(7.4 * U, 3.7 * U, .15 * U, 1.8 * U, hole, .02 * U))]);
  re(null, B ? [[127, 253], [863, 253], [466, 320], [598, 320], [275, 370], [715, 370]] : [[1222, 253], [1810, 253], [1488, 320], [1619, 320], [1296, 370], [1735, 370]], torx());
  /* four round feet, places from the bottom view */
  { const g = new T.Group(); for (const [v0, x] of [[174, 22.3], [21, 37.7]]) for (const s of [-1, 1]) { const f = k.cyl(5 * U, 2.3 * U, pl('#1a1b1d', 1.2), { top: 4.2 * U, seg: 24 }); f.rotation.x = Math.PI / 2 - 6.17 * Math.PI / 180; f.position.set(s * (HALF - x + (B ? 0 : 0)) * U, -(bot(v0) - .1) * U, (v0 - H) * U); g.add(f); } TL.add(g); k.part('feet', g, { press: 0, zoom: 5 }); }
  }
}

Guide({ ...CONTENT, build });
}
