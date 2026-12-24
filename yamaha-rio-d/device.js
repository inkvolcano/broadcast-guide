/* Yamaha Rio3224-D and Rio1608-D I/O racks: 3D models and the Guide() call. Texts are in content.js, the meaning of the switches in screens.js.
   Shape from the dimension drawings in the Owner's Manual (page 21), positions and colors from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front, y = mm from the top, as you look at that side. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const BIG = model == 'r32', H = BIG ? 220 : 132, D = 350;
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
  const px = x => x - 240, py = y => H - y, PT = L => L.map(([x, y]) => [px(x), py(y)]);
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
  /* ================= chassis: drawing on page 21 of the manual, positions from Yamaha's photos ================= */
  const PANEL = '#2b2c2e', ZONE = '#4b4c4f', BODY = '#2d2e30', LIGHT = '#d9dcde', bodyM = pl('#2e2f31', 1.1), earM = pl('#2a2b2d', 1.2);
  const TOP = BIG ? 121 : 140, X = a => (a - 122) / 3.654, Y = b => (b - TOP) / 3.654, Q = L => L.map(([a, b]) => [X(a), Y(b)]);
  const by = BIG ? [2.7, 217.3] : [2.6, 129.6], bh = by[1] - by[0];
  box(430, bh, D - 9.5, bodyM, 0, H - by[0] - bh / 2, -4.75); box(429, H, 9.5, pl(PANEL), 0, H / 2, D / 2 - 4.75);
  const Up = k.group(M, 0, (H - by[0]) * U, 0); Up.rotation.x = -Math.PI / 2; many(Up, null, [50, 250, 430].map(x => [x - 240, -(D / 2 - 16)]), phil(2.6, .5));
  for (const [x, d] of [[65, 50], [415, 50], [65, 300], [415, 300]]) { const f = k.put(M, lathe([[0, 0], [12.4, 0], [12.4, 1], [14.3, 12], [0, 12]], pl('#151617', 1.2)), (x - 240) * U, -12 * U, (D / 2 - d) * U); f.rotation.x = -Math.PI / 2; k.part('feet', f, { press: 0, zoom: 4 }); }
  const hs = BIG ? [12, 36, 110, 184, 208] : [12.5, 36.5, 96, 120], last = hs.length - 1, dot = (r = 3.9) => [S(k.cyl(r * U, .1 * U, pl('#050506')))];
  ears(25.2, 215, 171, (BIG ? [36.4, 49, 109.7, 170.2, 183] : [37, 94.4]).map(y => [8.6, y]), by, 3, ({ G: g, B, sd }) => {
    many(g, null, sd(hs.map(y => [16, y])), phil(3.6, 1.6)); many(g, null, sd(hs.filter((_, i) => BIG ? i % 2 == 0 : i % 3 == 0).map(y => [66, y])), phil(3.6, 1.6));
    many(g, null, sd(hs.filter((_, i) => BIG ? i % 2 : i % 3).flatMap(y => [[66, y], [116, y]])), dot(4.3)); many(g, null, sd([[85.5, by[0] + 7], [136, by[0] + 7], [136, by[1] - 7.3]]), dot(4.3)); many(g, null, sd([[85.5, by[1] - 7.3]]), phil(3.6, 1.2));
    many(g, null, sd([...hs.filter((_, i) => BIG ? i % 2 == 0 : i % 3 == 0).flatMap(y => [[116, y], [166, y]])]), dot(2.1)); many(B, null, sd([[276, by[1] - 7.3]]), phil(3, 1)); });

  /* ================= print on the front ================= */
  const IX = Array.from({ length: 8 }, (_, i) => (BIG ? 318 + 86.15 * i : 320 + 86.4 * i)), OX = Array.from({ length: 8 }, (_, i) => (BIG ? 1044 : 1046) + 91.9 * i), IY = BIG ? [303.5, 474, 644.5, 815] : [342, 512.5], OY = BIG ? [643, 814] : [511.5], AY = 474, V = BIG ? 876 : 573.5;
  const OFFY = BIG ? 0 : 36.5, OX0 = BIG ? 0 : 1.5, B2 = L => Q(L.map(([a, b]) => [a + OX0, b + OFFY]));
  const sheets = (x0, x1) => sheet(F, px(x0), .3, px(x1), H - .3, 9, p => {
    const t0 = TXT(p), t = (s, a, b, h, c, al) => t0(s, X(a), Y(b), h, c, al), ln = (w, ...L) => p.line(WH, w, ...Q(L).map(([x, y]) => [px(x), py(y)])), rr = (c, a, b, x, y, r) => p.round(c, px(X(a)), py(Y(y)), px(X(x)), py(Y(b)), r), bx = (c, a, b, x, y, r, w) => p.box(c, px(X(a)), py(Y(y)), px(X(x)), py(Y(b)), r, w);
    p.fill(PANEL, px(x0) - 1, 0, px(x1) + 1, H + 1);
    if (x0 < 200) {
      t('YAMAHA', 284, BIG ? 150.5 : 187, 6.4, WH, 'left'); const e = BIG ? [265, 178, 974, 897] : [267, 216, 976, 594.5], c = '#55585a'; bx(c, ...e, 1.6, .4); const [i0, i1] = BIG ? [563, 680] : [564, 681], up = BIG ? 163 : 200; p.fill(PANEL, px(X(i0)), py(Y(e[1] + 2)), px(X(i1)), py(Y(e[1] - 2))); p.line(c, .4, ...Q([[i0, e[1]], [i0, up], [i1, up], [i1, e[1]]]).map(([x, y]) => [px(x), py(y)])); t('INPUT', (i0 + i1) / 2, BIG ? 170.5 : 208, 2.9);
      IY.forEach((y, r) => IX.forEach((x, i) => {
        ln(.45, [x + 34, y - 118], [x - 39, y - 118], [x - 39, y - 101], [x + 34, y - 101]); const g = p.g, u = (a, b) => [px(X(a)) - p.x0, p.y1 - py(Y(b))]; g.strokeStyle = WH; g.lineWidth = .45; for (const d of [-118, -101]) { g.beginPath(); g.moveTo(...u(x + 33, y + d)); g.quadraticCurveTo(...u(x + 40, y + d), ...u(x + 40, y + d + 7)); g.stroke(); } ln(.5, [x + 40, y - 111], [x + 40, y - 48]);
        t(String(r * 8 + i + 1), x, y - 109, 3.3); p.round('#4b4c4f', px(X(x - 39)), py(Y(y - 67)), px(X(x - 9.5)), py(Y(y - 94)), .8); rr(WH, x - 38, y - 95, x - 10, y - 78, .5); p.line('#4b4c4f', .35, ...Q([[x - 36, y - 67], [x + 36, y - 67]]).map(([x, y]) => [px(x), py(y)])); t('+48V', x - 24.5, y - 89, 2.15, INK); t('SIG', x + .5, y - 89, 2.2); t('PEAK', x + 24.5, y - 89, 2.2); }));
    } else {
      const g = p.g, u = (a, b) => [px(X(a)) - p.x0, p.y1 - py(Y(b))]; g.fillStyle = ZONE;
      if (BIG) { const r = 6; g.beginPath(); g.moveTo(...u(986 + r, 304)); g.lineTo(...u(1380 - r, 304)); g.quadraticCurveTo(...u(1380, 304), ...u(1380, 304 + r)); g.lineTo(...u(1380, 450)); g.quadraticCurveTo(...u(1380, 473), ...u(1403, 473)); g.lineTo(...u(1747 - r, 473)); g.quadraticCurveTo(...u(1747, 473), ...u(1747, 473 + r)); g.lineTo(...u(1747, 897)); g.lineTo(...u(986, 897)); g.closePath(); g.fill(); } else rr(ZONE, 987, 340, 1749, 595, 1.6);
      const outF = (a, b, x, y, t0, t1, tt, name, c) => { bx(LIGHT, a, b, x, y, 1.4, .55); rr(LIGHT, t0, tt, t1, b + 2, .5); t(name, (t0 + t1) / 2, (tt + b) / 2 + .6, 2.9, INK); };
      const cell = (x, y, n) => { rr(LIGHT, x - 40, y - 117, x + 41, y - 97, .4); g.strokeStyle = LIGHT; g.lineWidth = .5; g.beginPath(); g.moveTo(...u(x + 34, y - 97)); g.quadraticCurveTo(...u(x + 40, y - 97), ...u(x + 40, y - 90)); g.lineTo(...u(x + 40, y - 48)); g.stroke(); t(n, x, y - 107, 3.4, INK); };
      if (BIG) { for (let y = 352; y < 516; y += 4.8) p.line('#2c2d2f', .55, ...Q([[1002, y], [1362, y]]).map(([x, y]) => [px(x), py(y)])); outF(1000, 349, 1363, 517, 1124, 1241, 335, 'AES/EBU OUT'); rr(LIGHT, 1001, 455, 1362, 493, .1); OX.slice(0, 4).forEach((x, i) => { p.dot(LIGHT, px(X(x)), py(Y(AY)), 12.4); p.dot('#2c2d2f', px(X(x)), py(Y(AY)), 11.7); cell(x, AY, `${2 * i + 1}/${2 * i + 2}`); t('SIG', x - 18, AY - 88, 2.2); t('SIG', x + 18, AY - 88, 2.2); }); }
      BIG ? outF(1000, 519.5, 1732, 885, 1491, 1609, 504.5, 'OUTPUT +4dBu') : outF(1002, 385, 1735, 580.5, 1264, 1383, 370, 'OUTPUT +4dBu');
      OY.forEach((y, r) => OX.forEach((x, i) => { cell(x, y, String(r * 8 + i + 1)); t('SIG', x, y - 88, 2.2); }));
      /* switches and lamps */
      const o = OFFY, dx = OX0, T2 = (s, a, b, h, c, al) => t(s, a + dx, b + o, h, c, al), l2 = (w, ...L) => ln(w, ...L.map(([a, b]) => [a + dx, b + o])), pic = (a, b, L) => dipPic(p, X(a + dx), Y(b + o), L);
      T2('SECONDARY PORT', 1003, 218.3, 2.15, WH, 'left'); T2('DAISY CHAIN', 1016.5, 229.5, 2.15, WH, 'left'); T2('REDUNDANT', 1016.5, 239, 2.15, WH, 'left'); pic(1004, 229.5, [0]); pic(1004, 239, [1]); l2(.35, [1003, 223.7], [1083, 223.7]); l2(.35, [1003, 245], [1083, 245]);
      T2('REMOTE', 1249, 218.8, 2.15, WH, 'left'); T2('NATIVE', 1268, 230, 2.15, WH, 'left'); T2('AD8HR', 1268, 239.5, 2.15, WH, 'left'); pic(1249.5, 230, [0, 0]); pic(1249.5, 239.5, [1, 0]); l2(.35, [1249, 224], [1305.5, 224]); l2(.35, [1249, 245.5], [1305.5, 245.5]);
      T2('START UP MODE', 1312, 218.8, 2.15, WH, 'left'); T2('REFRESH', 1331, 230, 2.15, WH, 'left'); T2('RESUME', 1331, 239.5, 2.15, WH, 'left'); pic(1312.5, 230, [0, 0]); pic(1312.5, 239.5, [1, 0]); l2(.35, [1312, 224], [1380, 224]); l2(.35, [1312, 245.5], [1380, 245.5]);
      l2(.4, [1074.7, 248], [1074.7, 270], [1193.3, 270], [1193.3, 254]); l2(.4, [1202.7, 222], [1202.7, 215.7], [1212, 215.7], [1212, 222]); l2(.4, [1207.5, 215.7], [1207.5, 207], [1251.5, 207], [1251.5, 214]); l2(.4, [1220.7, 254], [1220.7, 259], [1230.5, 259], [1230.5, 254]); l2(.4, [1225.7, 259], [1225.7, 270.5], [1319.5, 270.5], [1319.5, 248.5]);
      bx(WH, 1094.5 + dx, 201 + o, 1148.5 + dx, 212 + o, .8, .45); T2('UNIT ID', 1121.5, 206.7, 2.3); l2(.45, [1121.5, 212], [1121.5, 216]); rr(WH, 1094.5 + dx, 215 + o, 1148.5 + dx, 263 + o, .3);
      T2('SYSTEM', 1446, 220, 2.5); T2('SYNC', 1491, 220, 2.5); for (const [a, b] of [[1438, 1457], [1482, 1500.7]]) l2(.4, [a, 239], [a, 228.5], [b, 228.5], [b, 239]); T2('Dante', 1479, 275.5, 5.2); T2('+48V MASTER', 1556, 220, 2.5); T2('OFF', 1537, 260.5, 2.5); T2('ON', 1564.5, 260.5, 2.5); l2(.45, [1628, 250.7], [1641, 250.7]);
      onoff(p, X(1684 + dx), Y(216.5 + (BIG ? 0 : 35.5)), 1.6);
      const nm = BIG ? [1519, 1527, 394] : [1533, 1544, 190]; t('I/O RACK', nm[0], nm[2] + 4.5, 2.4, WH, 'right'); p.g.save(); { const [a, b] = u(nm[1], nm[2]); g.translate(a, b); g.scale(1.36, 1); g.fillStyle = WH; g.font = `600 ${5.2 * 1.38}px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(BIG ? 'Rio3224-D' : 'Rio1608-D', 0, .3); } p.g.restore();
    }
  }, { z: .15 * U });
  sheets(25.6, 233.8); sheets(233.8, 454.4);

  /* ================= front parts ================= */
  const inAll = Q(cross(IX, IY)), outAll = Q(cross(OX, OY)), aes = Q(OX.slice(0, 4).map(x => [x, AY])), at = (L, a, b) => rel(L, a / 3.654, b / 3.654);
  fix(F, 'input', inAll, xf(), Z); fix(F, 'output', outAll, xm(), Z); if (BIG) fix(F, 'aesout', aes, xm(), Z);
  fix(F, 'frontvent', Q(cross([1036, 1115.5, 1195, 1275, 1355].map(x => x + OX0), BIG ? [169.7, 184.3] : [186.8, 201.5, 216])), slotG(17.6, 1.9), Z);
  fix(F, 'frontvent', [...at(inAll, 0, -51), ...at(outAll, 0, -52), ...(BIG ? at(aes, 0, -52) : []), ...Q(IX.map(x => [x, V])), ...Q(OX.map(x => [x, V]))], slotG(12.6, 1.9), Z);
  fix(F, 'led48', at(inAll, -18, -76), led(OFFL), Z); fix(F, 'sig', at(inAll, .3, -76), led(OFFL), Z); fix(F, 'peak', at(inAll, 18.5, -76), led(OFFL), Z); fix(F, 'sigout', [...at(outAll, 0, -75.5), ...(BIG ? aes.flatMap(q => at([q, q], 0, -76.5).map(([x, y], i) => [x + (i ? 4.95 : -4.95), y])) : [])], led('#3a3b3d'), Z);
  const lamp = (id, a, c, f) => { const g = new T.Group(); g.add(k.ring(1.7 * U, 1.4 * U, .3 * U, pl('#101113'))); const m = k.cyl(1.45 * U, 1.1 * U, basic(OFFL), { top: 1.1 * U }); g.add(m); const [x, y] = B2([[a, 250.5]])[0], on = lin(c), of = lin(OFFL); k.put(F, g, px(x) * U, py(y) * U, z); k.part(id, g, { press: 0, zoom: 2.4 }); live(s => m.material.color.copy(f(s) ? on : of)); }, pat = (on, q) => s => { const l = BOX.LAMPS.find(l => l.id == s.lamp); return l.on == on ? l[q] : q == 'a'; };
  lamp('sysled', 1438.5, GRN, pat('SYSTEM', 'a')); lamp('sysled', 1457, RED, pat('SYSTEM', 'b')); lamp('syncled', 1482, GRN, pat('SYNC', 'a')); lamp('syncled', 1500.7, ORG, pat('SYNC', 'b')); lamp('pwrled', 1617.7, GRN, () => 1);
  { const [[a, b], [c, d], [e, f]] = B2([[1121.5, 239.5], [1196.5, 238], [1551, 240.5]]); rot16(F, 'unitid', a, b); dip8(F, 'dip', c, d); slide(F, 'sw48', e, f, 6.4, 4.2, 2, s => s.p48, 1); }
  pwrKey(X(1684 + OX0), Y(290 + (BIG ? 0 : 32)), 20.2, 29.2, 13.4, 13.4);

  /* ================= rear ================= */
  const rq = (a, b) => BIG ? [240 + (a - 995) / 3.93, 2.7 + (b - 98) / 3.93] : [240 + (a - 999.5) / 3.96, 2.6 + (b - 132) / 3.96], RQ = L => L.map(q => rq(...q));
  sheet(R, px(25.4), H - by[1] + .2, px(454.6), H - by[0] - .1, 6, p => { const t0 = TXT(p), t = (s, a, b, h, c, al) => { const [x, y] = rq(a, b); t0(s, x, y, h, c, al); }, ln = (...L) => p.line(WH, .4, ...RQ(L).map(([x, y]) => [px(x), py(y)])), bx = (a, b, x, y) => { const [q, r] = rq(a, b), [v, w] = rq(x, y); p.box(WH, px(q), py(w), px(v), py(r), 1.4, .5); };
    p.fill(BODY, -300, -20, 300, H + 5); const m = '#47484a', w = 9.7; p.fill(m, px(25), py(by[0] + w), px(455), py(0)); p.fill(m, px(25), 0, px(25 + w), py(0)); p.fill(m, px(455 - w), 0, px(455), py(0)); p.line('#0b0b0c', .5, [px(25 + w), -1], [px(25 + w), py(by[0] + w)], [px(455 - w), py(by[0] + w)], [px(455 - w), -1]); p.line('#0b0b0c', .5, [px(25), py(by[0])], [px(25 + w), py(by[0] + w)]); p.line('#0b0b0c', .5, [px(455), py(by[0])], [px(455 - w), py(by[0] + w)]);
    const s = BIG ? [0, 0] : [-1.5, 33]; BIG ? bx(213, 157, 588, 334) : bx(208, 190, 587, 368); const T2 = (q, a, b, h, c, al) => t(q, a + s[0], b + s[1], h, c, al), L2 = (...L) => ln(...L.map(([a, b]) => [a + s[0], b + s[1]]));
    T2('PRIMARY', 278, 182, 3.3); T2('SECONDARY', 385.5, 182, 3.3); T2('Dante', 525, 191, 6.4); T2('PRIMARY', 475.5, 251, 2.3); T2('SECONDARY', 537.5, 251, 2.3); for (const a of [472, 512]) { L2([a, 270], [a, 260], [a + 20.5, 260], [a + 20.5, 280]); T2('LINK/', a + 1, 275.5, 2.1); T2('ACT', a, 287, 2.1); T2('1G', a + 20.5, 287, 2.1); }
    if (BIG) { bx(1480, 158, 1588, 248); t('FAN', 1534, 185, 2.8); t('HIGH', 1514, 222, 2.6); t('LOW', 1553.5, 222, 2.6); } else { bx(1486, 190, 1595, 282); t('FAN', 1541, 217, 2.8); t('HIGH', 1521, 254, 2.6); t('LOW', 1560.5, 254, 2.6); }
  }, { z: .15 * U });
  const c = BIG ? [278, 386, 259, 299, 472] : [276, 384, 293, 333.5, 470.5];
  fix(R, 'primary', RQ([[c[0], c[2]]]), eth(), Z); fix(R, 'secondary', RQ([[c[1], c[2]]]), eth(), Z); fix(R, 'linkled', RQ([[c[4], c[3]], [c[4] + 40, c[3]]]), led('#2f6f58'), Z); fix(R, 'gled', RQ([[c[4] + 20.5, c[3]], [c[4] + 60, c[3]]]), led('#8a5a35'), Z);
  { const [x, y] = rq(...(BIG ? [1533, 202] : [1541, 235.5])); slide(R, 'fansw', x, y, 7.6, 4.4, 2, s => 1 - s.fan); }
  fix(R, 'vent', RQ(BIG ? [[643, 516], [1443, 516]] : [[1449.5, 450]]), fanG(39, 35.9, [39, 33.4, 27.8, 22.2, 11, 5.6]), Z);
  fix(R, 'acin', RQ([BIG ? [444, 827] : [441.5, 517]]), iec(24.8, 20), Z); fix(R, 'gscrew', RQ([BIG ? [247, 828] : [244, 515.5]]), [S(k.ring(5.2 * U, 4.8 * U, .1 * U, basic(WH))), ...phil(4, 1.8, '#3a3b3d')], Z);
  fix(R, null, RQ(BIG ? [[245, 121], [994, 121], [1742, 121], [172, 259], [172, 574], [172, 810], [1818, 259], [1818, 573], [1818, 810], [247, 915], [995, 915], [1742, 915], [365, 715], [502, 716], [570, 292], [1414, 202]] : [[243, 153], [997, 153], [1751, 153], [168, 260], [168, 500], [1828, 262], [1828, 500], [242, 605], [997, 605], [1751, 606], [361, 404], [500, 404], [570, 326], [1423, 236]]), phil(3, .9), Z);
  unsure(scene, 'underside', 0, -.35, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
