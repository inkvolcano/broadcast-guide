/* Yamaha URX44V, URX44 and URX22 USB audio interfaces: 3D model and the Guide() call. Texts are in content.js, screens in screens.js.
   Outline from the dimension drawing in the user guide (page 198), places of the parts from the drawings on pages 14 to 20 and 179 and from Yamaha's product photos.
   x = mm from the left edge seen from the front (rear parts: from the left seen from behind), d = mm from the front edge, h = mm above the table. */
{
const U = 1 / 24;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const V = model == 'urx44v', FOUR = model != 'urx22', W = 245, D = 178, HALF = W / 2, H = 0;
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

  /* ================= outline ================= */
  const lerp = (L, q) => { if (q <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (q <= L[i][0]) { const [a, b] = L[i - 1], [c, d] = L[i]; return b + (d - b) * (q - a) / (c - a); } return L[L.length - 1][1]; };
  const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const A1 = 6.9, Z0 = 2.9, tan = Math.tan(A1 * Math.PI / 180), FR = 7.5, RR0 = 9;
  /* front edge, sloping top, rear edge that leans back */
  const f0 = 52.6 - 8.4 * tan, zT = d => f0 + d * tan, SL = 6.95 / 54.5, dR = z => 179.45 - z * SL, nT = 1 / Math.cos(A1 * Math.PI / 180), nR = Math.sqrt(1 + SL * SL);
  const cF = [FR, zT(FR) - FR * nT], cR = (() => { let d = 160; for (let i = 0; i < 60; i++) d = dR(zT(d) - RR0 * nT) - RR0 * nR; return [d, zT(d) - RR0 * nT]; })();
  const rA = Math.atan(SL) * 180 / Math.PI, ARCF = arc(cF[0], cF[1], FR, 180, 90 + A1, 10), ARCR = arc(cR[0], cR[1], RR0, 90 + A1, rA, 12);
  const OUT = [[0, Z0], ...Array.from({ length: 12 }, (_, i) => [0, Z0 + 1.6 * (i + 1)]), ...ARCF, ...ARCR, ...Array.from({ length: 12 }, (_, i) => { const z = Z0 + 1.6 * (12 - i); return [dR(z), z]; }), [dR(Z0), Z0]];
  const ins = z => { const q = 19 - (z - Z0); return q <= 0 ? 0 : 19 - Math.sqrt(Math.max(0, 361 - Math.min(q, 18.6) ** 2)); };
  const TOP = [...ARCF, ...ARCR], topZ = d => lerp(TOP, d);
  const V3 = (x, h, d) => [x * U, h * U, (D / 2 - d) * U];
  const mesh = (P, I, m, uv) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv || new Float32Array(P.length * 2), 2)); g.setIndex(I); g.computeVertexNormals(); const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const SHEET = pl('#2b2a2b', .92), CHEEK = pl('#1e1e1f', 1), PH = 240 / 2, LTX = '#d9dadb', shell = new T.Group();
  { const P = [], I = [], NP = [], mid = OUT.length; OUT.forEach(([d, z]) => { const e = PH - ins(z); P.push(V3(-e, z, d), V3(e, z, d)); }); for (let i = 1; i < mid; i++) { const a = 2 * i - 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } shell.add(mesh(P, I, SHEET));
    const tri = T.ShapeUtils.triangulateShape(OUT.map(([d, z]) => new T.Vector2(d, z)), []); for (const s of [-1, 1]) for (const f of [0, 1]) shell.add(mesh(OUT.map(([d, z]) => V3(s * (PH - ins(z) - .05), z, d)), tri.flatMap(([a, b, c]) => f ? [a, b, c] : [a, c, b]), CHEEK)); }
  /* cheeks: bevelled plates with a hand recess low on each side */
  for (const s of [-1, 1]) { const P = [], I = [], ND = 118, NZ = 58, g0 = .8, ds = Array.from({ length: ND + 1 }, (_, i) => { const t = i / ND; return g0 + (dR(Z0) - 2 * g0) * (t < .06 ? t * .5 : t > .94 ? 1 - (1 - t) * .5 : .03 + (t - .06) / .88 * .94); });
    const sm = (a, b, q) => { const t = Math.max(0, Math.min(1, (q - a) / (b - a))); return t * t * (3 - 2 * t); };
    ds.forEach(d => { const zt = Math.min(topZ(d), d < .9 ? cF[1] : 1e9) - .8 * nT, zz = d > cR[0] ? Math.min(zt, (179.45 - d - .8) / SL) : zt; for (let j = 0; j <= NZ; j++) { const t = j / NZ, q = t < .5 ? t * .8 : .4 + (t - .5) * 1.2, z = Z0 + (Math.max(zz, Z0 + .2) - Z0) * q, ed = Math.min(d - g0, zz - z, dR(z) - g0 - d), b = 2.4, bev = ed < b ? b - Math.sqrt(Math.max(0, b * b - (b - Math.max(0, ed)) ** 2)) : 0;
      const rec = 6.5 * sm(26, 30, d) * (1 - sm(94, 98, d)) * (1 - sm(18, 22.5, z)); P.push(V3(s * (PH + 2.5 - bev - ins(z) - rec), z, d)); } });
    for (let i = 0; i < ND; i++) for (let j = 0; j < NZ; j++) { const a = i * (NZ + 1) + j, b = a + 1, c = a + NZ + 1, e = c + 1; s > 0 ? I.push(a, c, b, b, c, e) : I.push(a, b, c, b, e, c); } shell.add(mesh(P, I, CHEEK)); }
  M.add(shell);

  /* ================= faces ================= */
  const KT = 1 / 6.122, TP = k.group(M, 0, zT(148.5) * U, (D / 2 - 148.5) * U); TP.rotation.x = -Math.PI / 2 + A1 * Math.PI / 180;
  const t = (X, Y) => [X * KT, (Y - 178) * .1638 * nT], At = L => L.map(([x, y]) => t(x, y));
  const FF = k.group(M, 0, 0, D / 2 * U), f = (X, Y) => [X / 5.714, (Y - 427) / 5.714];
  const RF = k.group(M, 0, 0, (D / 2 - 179.45) * U); RF.rotation.set(0, Math.PI, 0); const RT = k.group(RF, 0, 0, 0); RT.rotation.x = -Math.atan(SL); const r = (X, Y) => [X * KT, -(Z0 + (443 - Y) * KT) * nR], Ar = L => L.map(([x, y]) => r(x, y));
  /* print with the photo's own pixel units: (sx, sy) = mm per pixel, (ox, oy) = pixel at mm 0,0 */
  const print = (face, m, X0, Y0, X1, Y1, ppm, draw) => { const a = m(X0, Y0), b = m(X1, Y1), w = b[0] - a[0], h = b[1] - a[1], map = tex(w * ppm, h * ppm, g => { g.setTransform(w * ppm / (X1 - X0), 0, 0, h * ppm / (Y1 - Y0), 0, 0); g.translate(-X0, -Y0); draw(pn(g)); }); const o = new T.Mesh(new T.PlaneGeometry(w * U, h * U), glow(map)); o.raycast = () => {}; k.put(face, o, px((a[0] + b[0]) / 2) * U, py((a[1] + b[1]) / 2) * U, .06 * U); };
  const pn = g => { g.lineCap = 'round'; const col = c => { g.fillStyle = g.strokeStyle = c; }, rp = (a, b, x, y, r) => { g.beginPath(); g.moveTo(a + r, b); g.arcTo(x, b, x, y, r); g.arcTo(x, y, a, y, r); g.arcTo(a, y, a, b, r); g.arcTo(a, b, x, b, r); g.closePath(); }, ln = (w, ...L) => { g.lineWidth = w; g.beginPath(); L.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
    return { g, col, ln, bx: (a, b, x, y, r = 6, w = 2.2) => { rp(a, b, x, y, r); g.lineWidth = w; g.stroke(); }, fl: (a, b, x, y, r = 0) => { rp(a, b, x, y, r); g.fill(); },
      tx: (s, x, y, h, wd = 0, al = 'center', wt = 600, fam = 'Arial,Helvetica,sans-serif') => { g.save(); g.translate(x, y); g.font = `${wt} ${h}px ${fam}`; g.textAlign = al; g.textBaseline = 'middle'; if (wd) g.scale(wd / g.measureText(s).width, 1); g.fillText(s, 0, h * .06); g.restore(); },
      lap: (x, y) => { rp(x - 11, y - 9, x + 11, y + 5, 1.5); g.lineWidth = 2; g.stroke(); g.beginPath(); g.moveTo(x - 13, y + 6); g.lineTo(x + 13, y + 6); g.lineTo(x + 16, y + 9); g.lineTo(x - 16, y + 9); g.closePath(); g.fill(); }, ph: (x, y, q = 1) => { rp(x - 5 * q, y - 10 * q, x + 5 * q, y + 9 * q, 2 * q); g.lineWidth = 2 * q; g.stroke(); g.lineWidth = 3 * q; g.beginPath(); g.moveTo(x, y + 10 * q); g.lineTo(x, y + 12 * q); g.stroke(); },
      hp: (x, y) => { g.lineWidth = 2.6; g.beginPath(); g.arc(x, y + 1, 9, Math.PI * .85, Math.PI * 2.15); g.stroke(); for (const s of [-1, 1]) { rp(x + s * 7 - 2.4, y + 1, x + s * 7 + 2.4, y + 10, 2); g.fill(); } }, mic: (x, y) => { rp(x - 4.5, y - 15, x + 4.5, y + 4, 4.5); g.fill(); g.lineWidth = 2; g.beginPath(); g.arc(x, y, 8, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(x, y + 8); g.lineTo(x, y + 13); g.moveTo(x - 6, y + 13); g.lineTo(x + 6, y + 13); g.stroke(); } }; };

  /* ================= top ================= */
  print(TP, t, 0, 100, 1500, 1010, 9, ({ g, col, ln, bx, fl, tx }) => { col(LTX);
    const pill = x => { bx(x, 160, x + 164, 191, 9, 2.4); g.beginPath(); g.moveTo(x + 82, 159); g.lineTo(x + 155, 159); g.arcTo(x + 165, 159, x + 165, 175, 9); g.arcTo(x + 165, 192, x + 82, 192, 9); g.lineTo(x + 82, 192); g.closePath(); g.fill(); tx('INPUT', x + 41, 176, 18, 53, 'center', 700); col('#2d2b2c'); tx('OUTPUT', x + 123, 176, 18, 74, 'center', 400); col(LTX); };
    if (FOUR) { pill(345); ln(1.8, [153, 176.500], [345, 176.500]); ln(1.8, [510, 176.500], [702, 176.500]); } else pill(187);
    if (V) { tx('USB SUB', 809, 175, 18, 76); tx('HDMI', 924, 175, 18, 45); tx('microSD', 1024, 175, 18, 68); tx('USB MAIN', 1115, 175, 18, 86); } else { tx('SUB', 809, 175, 18, 35); tx('USB', 855, 175, 18, 35); tx('MAIN', 907, 175, 18, 46); if (FOUR) tx('microSD', 1032, 175, 18, 69); }
    tx('YAMAHA', 1223, 349, 47, 148, 'center', 700); tx('TOUCH AND TURN', 1197, 709, 17.5, 153); tx('URX', 1093, 799, 30, 118, 'left', 900); tx(model.slice(3).toUpperCase(), 1213, 799, 31, V ? 84 : 58, 'left', 400);
    [276.5, 405.5, 533.5, 661.5, 789.500].forEach(x => ln(1.7, [x, 820], [x, 938])); });
  const torx = (q = 3.1, c = '#202122') => [S(k.cyl(q * U, 1.2 * U, metal(c, .4), { top: q * .84 * U, seg: 26 })), S(k.cyl(1.35 * U, .1 * U, hole, { seg: 6 }), null, 1.2 * U)];
  fix(TP, null, At([[72, 178], [1423, 178], [80, 971], [1418, 971]]), torx(), { z: .05 * U });
  /* display with its raised rim */
  { const c = t(567, 570), w = 720 * KT, h = 480 * .1638 * nT, g = new T.Group(); g.add(k.rbox(w * U, h * U, .5 * U, 3.4 * U, pl('#0f0f10', 1), .1 * U)); g.add(k.frame ? (() => { const s = new T.Shape(rr(w, h, 3.4).getPoints(8)); s.holes.push(rr(w - 1.6, h - 1.6, 2.8)); const e = new T.ExtrudeGeometry(s, { depth: 1.1 * U, bevelEnabled: false }); return new T.Mesh(e, pl('#19191a', 1.1)); })() : new T.Group()); k.put(g, k.rbox((w - 2.4) * U, (h - 2.4) * U, .3 * U, 2.4 * U, pl('#070708', 1), .02 * U), 0, 0, .5 * U);
    const a = t(282, 391), b = t(854, 719), lw = b[0] - a[0], lh = b[1] - a[1], m = k.screen(lw * U, lh * U, 960, (G2, W2, H2, s) => { G2.setTransform(1, 0, 0, 1, 0, 0); SCREEN.panel(G2, 'lcd', s && s.scr ? s : SCREEN.start(model), W2, H2); }); k.put(g, m, ((a[0] + b[0]) / 2 - c[0]) * U, -((a[1] + b[1]) / 2 - c[1]) * U, .9 * U); k.put(TP, g, px(c[0]) * U, py(c[1]) * U, .03 * U); k.part('screen', g, { zoom: 6.5, press: 0 }); }
  /* knobs */
  const KNB = pl('#1b1b1c', 1.05), stem = (q, h) => S(k.cyl(q * U, h * U, metal('#1c1d1e', .4), { seg: 24 }));
  const spin = (L, m, seg) => { const o = lathe(L, m, seg); return S(o); };
  fix(TP, 'multiknobs', At([[341, 939], [469, 939], [597, 939], [725, 939]]), [stem(4.7, 1.2), spin([[0, 1.1], [6.7, 1.1], [7.1, 1.5], [7.15, 2.7], [6.7, 3.3], [5.7, 4.3], [5, 5.7], [4.65, 7.2], [4.45, 10], [4.3, 10.7], [3.8, 11], [3.4, 11], [2, 10.7], [0, 10.6]], KNB, 44)], { zoom: 5, z: .05 * U, press: 0 });
  fix(TP, 'touchturn', At([[1198, 572]]), [stem(9, 1.4), spin([[0, 1.3], [18.900, 1.3], [19.500, 1.9], [19.6, 3.4], [19.2, 4.2], [18.2, 6], [17.4, 8.500], [17, 11], [16.7, 12.7], [16, 13.400], [15.4, 13.5], [8, 13.1], [0, 13]], KNB, 72)], { zoom: 5, z: .05 * U, press: 0 });
  /* power switch: lit ring around a dark key */
  { const c = [1230, 177], w = 115 * KT, h = 38 * .1638 * nT, map = tex(500, 170, g => { const a = g.createLinearGradient(0, 0, 0, 170); a.addColorStop(0, '#c9d9ea'); a.addColorStop(.5, '#eef6ff'); a.addColorStop(1, '#b9cde2'); g.fillStyle = a; g.fillRect(0, 0, 500, 170); }), sym = tex(400, 140, g => { g.strokeStyle = '#f4f8fc'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(200, 74, 30, -Math.PI / 2 + .6, Math.PI * 1.5 - .6); g.stroke(); g.beginPath(); g.moveTo(200, 32); g.lineTo(200, 74); g.stroke(); });
    fix(TP, 'power', At([c]), [S(k.rbox(w * U, h * U, .5 * U, h * .49 * U, basic('#c4d6e8'), .1 * U)), S(k.rbox((w - 1.9) * U, (h - 1.9) * U, .3 * U, (h - 1.9) * .49 * U, pl('#0e0e10', 1), .08 * U), null, .5 * U), inked(13, 4.55, sym, .84)], { zoom: 4, z: .05 * U, press: 1 }); }

  /* ================= front ================= */
  print(FF, f, 270, 220, 790, 295, 12, ({ col, tx, hp, mic, ph }) => { col('#c9c9ca'); tx('PHONES', 352, 238, 20.500, 82); tx('HEADSET', 592, 238, 20.500, 94); tx('AUX', 731, 238, 20.5, 43); hp(303, 270); tx('1', 327, 270, 16); hp(401, 270); tx('2', 423, 270, 16); hp(547, 270); tx('1', 571, 270, 16); mic(639, 273); ph(731, 271, 1.15); });
  const f1 = (id, L, la) => fix(FF, id, L.map(([x, y]) => f(x, y)), la, { zoom: 4, z: .03 * U });
  f1('phones', [[304, 320], [403, 320]], [S(k.ring(5.5 * U, 4.500 * U, 1.7 * U, pl('#161617', 1.1), { seg: 36 })), S(k.ring(4.6 * U, 3.3 * U, 1.5 * U, metal('#c9ab72', .28), { seg: 36 })), S(k.cyl(3.35 * U, .1 * U, hole, { seg: 24 }))]);
  const mini = () => [S(k.ring(3.8 * U, 1.85 * U, 1.1 * U, pl('#141415', 1.1), { seg: 30 })), S(k.ring(2.3 * U, 1.8 * U, 1.3 * U, pl('#2c2d2f', 1.1), { seg: 24 })), S(k.cyl(1.9 * U, .1 * U, hole, { seg: 18 }))];
  f1('hsphones', [[547, 320]], mini()); f1('hsmic', [[639, 320]], mini()); f1('aux', [[731, 320]], mini());

  /* ================= rear ================= */
  const O4 = [995, 1099, 1204, 1308], I4 = [848, 998, 1147, 1296];
  print(RT, r, 100, 85, 1490, 430, 12, ({ g, col, ln, bx, fl, tx, lap, ph }) => { col('#d2d3d4');
    (FOUR ? [['4', 902], ['3', 1052]] : []).concat([['2', 1203], ['1', 1348]]).forEach(([s, x]) => tx(s, x, 106, 24)); bx(1377, 157, 1472, 187, 5); tx('INPUT', 1424, 173, 23, 64); fl(1377, 305, 1473, 336, 5); col('#2a2829'); tx('OUTPUT', 1425, 321, 23, 88); col('#d2d3d4');
    const br = (a, b, c, w, s, y) => { ln(2, [a, y], [c - w / 2 - 4, y]); ln(2, [c + w / 2 + 4, y], [b, y]); tx(s, c, y, 17.500, w); };
    if (FOUR) { br(780, 1067, 922, 126, 'MIC/LINE/HI-Z', 263); br(1079, 1365, 1222, 80, 'MIC/LINE', 263); br(956, 1140, 1047, 38, 'LINE', 380); tx('R', 950, 354, 16); tx('L', 1060, 354, 16); } else { tx('MIC/LINE/HI-Z', 1147, 263, 17.5, 126); tx('MIC/LINE', 1296, 263, 17.5, 80); }
    br(1165, 1349, 1256, 45, 'MAIN', 380); tx('R', 1160, 354, 16); tx('L', 1270, 354, 16);
    (FOUR ? O4 : O4.slice(2)).forEach((x, i, L) => { [-1, 1].forEach(s => { g.lineWidth = 9; g.lineCap = 'butt'; g.beginPath(); g.arc(x, 320, 48, s > 0 ? -.34 : Math.PI - .34, s > 0 ? .34 : Math.PI + .34); g.stroke(); g.lineCap = 'round'; }); });
    const stem = (x, y0, y1) => { g.beginPath(); g.moveTo(x - 5, y0); g.lineTo(x + 5, y0); g.lineTo(x, y0 + 5); g.fill(); ln(2, [x, y0], [x, y1]); }, plug = (x, y) => { fl(x - 6, y - 5, x + 6, y + 5, 2); ln(2.4, [x - 3, y - 6], [x - 3, y - 10]); ln(2.4, [x + 3, y - 6], [x + 3, y - 10]); ln(2.4, [x, y + 5], [x, y + 9]); };
    if (V) { tx('16V', 167, 269, 16, 26); ln(2, [186, 266], [214, 266]); [186, 197, 208].forEach(x => ln(2, [x, 271.5], [x + 6, 271.5])); ln(2, [159, 288], [167, 288]); ln(2, [163, 284], [163, 292]); ln(2, [168, 288], [178, 288]); g.lineWidth = 2; g.beginPath(); g.arc(184, 288, 7, .7, 5.6); g.stroke(); g.beginPath(); g.arc(184, 288, 3, 0, 7); g.fill(); ln(2, [184, 288], [196, 288]); ln(2, [198, 288], [206, 288]);
      bx(266, 250, 393, 328, 9); tx('USB MAIN', 329, 262, 17, 84); stem(329, 328, 373); ph(308, 372, 1.1); lap(357, 373); ln(2, [319, 373], [338, 373]); bx(403, 250, 658, 328, 9); tx('THRU', 462, 262, 17, 48); tx('HDMI', 530, 262, 17, 44); tx('IN', 599, 262, 17, 16); tx('microSD', 452, 118, 17, 69); bx(643, 139, 737, 220, 9); tx('USB SUB', 690, 155, 17, 75); stem(690, 220, 265); ph(669, 265, 1.1); lap(717, 265); ln(2, [680, 265], [699, 265]); }
    else { bx(280, 140, 386, 218, 9); tx('5V DC IN', 333, 157, 17, 67); stem(333, 218, 224); plug(333, 233); if (FOUR) tx('microSD', 452, 118, 17, 69); bx(545, 139, 737, 220, 9); tx('MAIN', 591, 157, 17, 44); tx('USB', 641, 157, 17, 35); tx('SUB', 690, 157, 17, 35); stem(691, 220, 237); ph(672, 238, 1.1); lap(714, 238); ln(2, [682, 237], [698, 237]); } });
  const r1 = (id, L, la, o = {}) => fix(RT, id, Ar(L), la, { zoom: 3.6, z: .04 * U, ...o });
  const phb = () => { const q = 3.2; return [S(k.cyl(q * U, 1.9 * U, metal('#2a2b2d', .36), { top: q * .72 * U, seg: 26 })), S(k.box(3.5 * U, .85 * U, .1 * U, hole), null, 1.9 * U), S(k.box(.85 * U, 3.5 * U, .1 * U, hole), null, 1.9 * U)]; };
  r1(null, [[75, 203], [216, 125], [260, 199], [154, 408], [750, 408], [628, 125], [640, 229], [1345, 408], [1424, 203], ...(V ? [[221, 350], [694, 351]] : [[357, 337], [599, 355]])], phb()); if (V) r1(null, [[356, 337], [461, 355], [599, 355]], torx(3, '#191a1b'));
  /* slots for a cord hook and the security slot */
  r1(null, [[148, 324], [768, 324]], [S(k.box(46 * KT * U, 1.7 * U, .06 * U, hole))]); r1('lock', [[861, 319]], [S(k.rbox(49 * KT * U, 25 * KT * U, .08 * U, 12 * KT * U, hole, .01 * U)), S(k.frame(52 * KT * U, 28 * KT * U, .2 * U, .35 * U, 13 * KT * U, pl('#1a1a1b', 1)))]);
  /* combo jacks */
  const blk = c => pl(c, 1.1), combo2 = () => { const ears = [[-61, 62], [60, -58]].map(([x, y]) => [x * KT, y * KT]);
    return [S(k.cyl(11 * U, 1 * U, blk('#19191a'), { seg: 48 })), ...ears.map(([x, y]) => S(k.cyl(3.7 * U, .9 * U, blk('#19191a'), { seg: 24 }), null, 0, x * U, y * U)), S(k.ring(10.8 * U, 8.8 * U, 3.8 * U, blk('#1c1c1d'), { seg: 48 })), S(k.cyl(8.9 * U, 3 * U, blk('#121213'), { seg: 44 })), S(k.ring(8.4 * U, 7.9 * U, .3 * U, blk('#242526'), { seg: 44 }), null, 3 * U), S(k.cyl(3.6 * U, .1 * U, hole, { seg: 28 }), null, 3.02 * U), S(k.box(9.4 * U, 2.2 * U, .1 * U, hole), null, 3.02 * U), S(k.box(2.2 * U, 4.700 * U, .1 * U, hole), null, 3.02 * U, 0, -2.5 * U), ...[[-4.2, 0], [4.2, 0], [0, -4.3]].map(([x, y]) => S(k.cyl(1.5 * U, .1 * U, hole, { seg: 16 }), null, 3.04 * U, x * U, y * U)), S(k.box(7.4 * U, 3.2 * U, 1.1 * U, blk('#1e1e1f')), null, 2.900 * U, 0, 7.8 * U),
      ...ears.flatMap(([x, y]) => phb().map(l => { const g = l.geo.clone(); g.translate(x * U, y * U, 0); return { ...l, geo: g, z: (l.z || 0) + .8 * U }; }))]; };
  r1('micin', (FOUR ? I4 : I4.slice(2)).map(x => [x, 172]), combo2(), { zoom: 5 });
  const jack = () => [S(k.cyl(6.6 * U, 1.8 * U, metal('#8f9291', .36), { seg: 6 })), S(k.ring(5.5 * U, 3.3 * U, 3.2 * U, metal('#b3b3ae', .3), { seg: 32 })), S(k.ring(4.6 * U, 3.3 * U, 6 * U, metal('#c4c3bd', .28), { seg: 32 })), S(k.cyl(3.35 * U, .2 * U, hole, { seg: 20 }), null, 1.9 * U)];
  if (FOUR) r1('lineout', [[995, 318], [1099, 318]], jack()); r1('mainout', [[1204, 318], [1308, 318]], jack());
  /* small connectors */
  const usbc = () => [S(k.rbox(9.6 * U, 3.9 * U, .12 * U, 1.9 * U, hole, .01 * U)), S(k.frame(8.9 * U, 3.2 * U, .5 * U, .35 * U, 1.55 * U, metal('#9a9da0', .3))), S(k.box(6.3 * U, .8 * U, .4 * U, blk('#2b2c2e')))];
  if (V) { r1('usbmain', [[329, 291]], usbc()); r1('usbsub', [[690, 183]], usbc()); } else { r1('usbmain', [[591, 182]], usbc()); r1('usbsub', [[690, 182]], usbc()); r1('dcin', [[333, 182]], usbc()); }
  if (FOUR) { const p = new T.Shape(), a = 54 * KT * U, y0 = 28 * KT * U, y1 = -13 * KT * U; p.moveTo(-a, y0); p.lineTo(a, y0); p.lineTo(a, y1); p.absarc(0, y1, a, 0, -Math.PI, true); p.lineTo(-a, y0); const map = pl('#0b0b0c', 1), q = new T.Mesh(new T.ShapeGeometry(p, 24), map);
    r1('sd', [[452, 165]], [S(q, null, .05 * U), S(k.box(13.4 * U, 1.7 * U, .3 * U, metal('#aeb0b0', .3)), null, .06 * U, 0, .7 * U), S(k.box(11.4 * U, .55 * U, .1 * U, hole), null, .36 * U, 0, .45 * U), S(k.box(16.6 * U, .7 * U, .6 * U, blk('#1b1b1c')), null, 0, 0, 4.2 * U)]); }
  if (V) {
    r1('dcin', [[184, 211]], [S(k.frame(12.2 * U, 12.6 * U, .6 * U, .5 * U, .5 * U, blk('#1c1c1d'))), S(k.box(11.4 * U, 11.8 * U, .3 * U, blk('#101011'))), S(k.ring(3.9 * U, 3.1 * U, .4 * U, blk('#232324'), { seg: 30 }), null, .3 * U), S(k.cyl(3.1 * U, .05 * U, hole, { seg: 26 }), null, .32 * U), S(k.cyl(1.05 * U, 1.2 * U, metal('#6d6f72', .3), { seg: 16 }), null, .3 * U)]);
    const hd = () => { const L = [[-7.9, 2.6], [7.9, 2.6], [7.9, -.6], [6, -2.6], [-6, -2.6], [-7.9, -.6]], s = q => { const p = new T.Shape(); L.forEach(([x, y], i) => i ? p.lineTo(x * q * U, y * q * U) : p.moveTo(x * q * U, y * q * U)); return p; }, o = s(1), i = s(.86); const e = new T.Shape(o.getPoints()); e.holes.push(i); return [S(new T.Mesh(new T.ShapeGeometry(o), hole), null, .03 * U), S(new T.Mesh(new T.ExtrudeGeometry(e, { depth: .6 * U, bevelEnabled: false }), blk('#2a2b2c'))), S(k.box(11.2 * U, 1.1 * U, .5 * U, blk('#38393b')), null, 0, 0, .3 * U)]; };
    r1('hdmithru', [[461, 301]], hd()); r1('hdmiin', [[599, 301]], hd());
    const c = r(72, 310), g = new T.Group(), hk = pl('#19191a', 1.15), p = new T.Shape(); [[0, -8.6], [2.2, -8.6], [2.2, 1.600], [6.9, 2.8], [8, 3.8], [8, 9], [7.2, 9.6], [2.8, 9.6], [2.8, 8.2], [6.2, 8.2], [6.2, 4.6], [0, 3.2]].forEach(([a, b], i) => i ? p.lineTo(a * U, b * U) : p.moveTo(a * U, b * U)); const e = new T.Mesh(new T.ExtrudeGeometry(p, { depth: 9 * U, bevelEnabled: false }), hk); e.rotation.y = -Math.PI / 2; e.position.x = 4.5 * U; g.add(e); phb().forEach(l => { const m = new T.Mesh(l.geo, l.mat); m.position.set(0, -5 * U, (l.z || 0) + 2.2 * U); g.add(m); }); g.traverse(o => { o.castShadow = true; }); k.put(RT, g, px(c[0]) * U, py(c[1]) * U, .04 * U); k.part('hook', g, { zoom: 4, press: 0 });
    /* swirl of six air slots in the right side, traced from the photo */
    const sg = k.group(M, (PH + 2.5) * U, 0, 0); sg.rotation.y = Math.PI / 2; const vent = [[[875, 1214], [879, 1235], [891, 1261], [904, 1280], [925, 1302], [943, 1314], [967, 1310], [976, 1305], [974, 1301], [951, 1288], [927, 1269], [901, 1242], [883, 1215]], [[1161, 1132], [1154, 1135], [1162, 1171], [1159, 1219], [1148, 1260], [1132, 1293], [1134, 1298], [1150, 1285], [1167, 1261], [1178, 1238], [1187, 1203], [1187, 1152]], [[894, 1114], [882, 1144], [882, 1161], [896, 1194], [911, 1218], [942, 1252], [967, 1271], [999, 1286], [1010, 1287], [1032, 1268], [1032, 1265], [1006, 1260], [990, 1253], [967, 1237], [946, 1217], [920, 1180], [908, 1152], [901, 1117]], [[1113, 1113], [1094, 1110], [1079, 1112], [1080, 1117], [1093, 1129], [1104, 1146], [1111, 1169], [1110, 1206], [1099, 1247], [1076, 1288], [1048, 1318], [1026, 1334], [1027, 1340], [1056, 1338], [1075, 1329], [1104, 1294], [1124, 1255], [1135, 1216], [1139, 1170], [1130, 1136], [1119, 1117]], [[1168, 1100], [1147, 1073], [1133, 1066], [1084, 1059], [1043, 1062], [1003, 1073], [966, 1092], [940, 1118], [929, 1143], [941, 1171], [946, 1172], [957, 1141], [976, 1118], [1010, 1099], [1045, 1089], [1071, 1086], [1105, 1088], [1128, 1093], [1162, 1107], [1167, 1106]], [[1079, 1031], [1069, 1026], [1046, 1022], [1013, 1022], [972, 1032], [949, 1043], [935, 1054], [930, 1085], [936, 1087], [961, 1067], [1003, 1048], [1039, 1039], [1076, 1036]]];
    const vg = new T.Group(), P2 = L => L.map(([x, y]) => new T.Vector2(((x - 3) / 7.6 - D / 2) * U, (1472 - y) / 7.59 * U)); vent.forEach(L => { const a = P2(L), s = new T.Shape(a), m = new T.Mesh(new T.ShapeGeometry(s), hole); m.position.z = .06 * U; vg.add(m); const cx = a.reduce((q, v) => q + v.x, 0) / a.length, cy = a.reduce((q, v) => q + v.y, 0) / a.length; for (let i = 0; i < a.length; i++) { const p = a[i], q = a[(i + 1) % a.length], l = p.distanceTo(q), b = k.box(l, .28 * U, .1 * U, pl('#39393b', 1)); b.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, .05 * U); b.rotation.z = Math.atan2(q.y - p.y, q.x - p.x); vg.add(b); } }); sg.add(vg); k.part('vent', vg, { zoom: 3, press: 0 }); }

  /* ================= underside ================= */
  const BF = k.group(M, 0, Z0 * U, 0); BF.rotation.x = Math.PI / 2; const KB = 4.0816, bt = (X, Y) => [W - X / KB, D / 2 - (Y - 15) / KB * 1.0084], Ab = L => L.map(([x, y]) => bt(x, y)), b1 = (id, L, la, o = {}) => fix(BF, id, Ab(L), la, { zoom: 3, ...o });
  { const p = k.box((W - 2 * 19) * U, (D - 4) * U, 1 * U, pl('#8f8f8d', 1.35)); k.put(BF, p, 0, 0, -.7 * U); const st = pl('#19191a', 1); for (const s of [-1, 1]) for (const [x, a, b] of [[107.6, .6, 28], [100.8, 28, 97], [107.6, 97, D - .4]]) k.put(BF, k.box((x - 99) * U, (b - a) * U, 1.2 * U, st), s * (x + 99) / 2 * U, (D / 2 - (a + b) / 2) * U, -1.15 * U); }
  const zb = { z: .32 * U }, vh = seqR(4).flatMap(i => seqR(5).map(j => [241 + 57.7 * i, 78 + 18.2 * j])).concat(seqR(14).map(j => [414, 169 + 18.1 * j]), seqR(5).map(j => [891, 569.500 + 18 * j]));
  b1('bvent', vh, [S(k.rbox(49 / KB * U, 9.4 / KB * U, .06 * U, 4.4 / KB * U, hole, .005 * U))], zb); b1('bvent', seqR(11).map(i => [217 + 18.1 * i, 596]), [S(k.rbox(9.4 / KB * U, 97 / KB * U, .06 * U, 4.4 / KB * U, hole, .005 * U))], zb);
  b1('mount', [[476, 243], [476, 531]], [S(k.cyl(1.9 * U, .06 * U, hole, { seg: 22 }))], zb); b1(null, [[607, 247]], [S(k.cyl(2 * U, .06 * U, hole, { seg: 22 }))], zb); b1(null, [[501, 387]], [S(k.cyl(1 * U, .06 * U, hole, { seg: 18 }))], zb);
  b1('feet', [[130, 78], [872, 78], [171, 662], [830, 662]], [S(k.cyl(7.6 * U, 2.6 * U, pl('#141415', 1.1), { top: 6.6 * U, seg: 40 }))], zb); b1(null, [[101, 690], [376, 690], [893, 690]], phil(3, 1.1, '#c9cbcc'), zb); b1(null, [[48, 82], [952, 82], [48, 677], [952, 677]], phil(3.6, .8, '#4a4c4e'), { z: -8 * U });
  const tabs = [[727, 129], [789, 129], [850, 129], [727, 183], [789, 183], [850, 183], [492, 680], [566, 680], [640, 680], [718, 636], [780, 636]], tabv = [[685, 155], [891, 155], [453, 680], [683, 666]], tm = pl('#7b7b79', 1.35); b1(null, tabs, [S(k.box(7.6 * U, 2.7 * U, .25 * U, tm))], zb); b1(null, tabv, [S(k.box(2.7 * U, 7.2 * U, .25 * U, tm))], zb);
  }
}
const seqR = n => Array.from({ length: n }, (_, i) => i);

Guide({ ...CONTENT, build });
}
