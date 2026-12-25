/* Yamaha SWP1 and SWP2 network switches: 3D model and the Guide() call. Texts are in content.js, the lamp logic in screens.js.
   Size and shape from the dimension drawing in the manual, positions, print and colors from Yamaha's product photos.
   x = mm from the left edge of the 480 mm wide front (rear: from the left edge seen from behind), y = mm from the top. */
{
const U = 1 / 55;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const H = 44, D = 355, C = SW.M[model], TWO = model.startsWith('swp2');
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
  const watch = f => { f(SW.fresh(model)); k.screens.push(s => f(s && s.m == model ? s : SW.fresh(model))); };
  /* print on a transparent sheet */
  const ink = (face, x0, y0, x1, y1, ppm, draw, zz = .06) => { const w = x1 - x0, h = y1 - y0, map = tex(w * ppm, h * ppm, g => { g.setTransform(ppm, 0, 0, ppm, 0, 0); g.translate(-x0, -y0); draw(g, (s, x, y, h2, al = 'center', c = LT, f = 0, wt = 600, fam = FONT) => { g.save(); g.translate(x, y); g.fillStyle = c; g.font = `${wt} ${h2 * 1.38}px ${fam}`; if (f) g.scale(f / g.measureText(s).width, 1); g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, 0, h2 * .06); g.restore(); }, (w2, c, ...P) => { g.strokeStyle = c; g.lineWidth = w2; g.lineJoin = 'miter'; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }, (x, y, w2, h2, r = 1.4, lw = .4) => { g.strokeStyle = LT; g.lineWidth = lw; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w2, y, x + w2, y + h2, r); g.arcTo(x + w2, y + h2, x, y + h2, r); g.arcTo(x, y + h2, x, y, r); g.arcTo(x, y, x + w2, y, r); g.closePath(); g.stroke(); }); });
    const m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), glow(map)); m.raycast = () => {}; m.renderOrder = 2; k.put(face, m, px((x0 + x1) / 2) * U, py((y0 + y1) / 2) * U, zz * U); return map; };
  const at = (face, id, x, y, g, o = {}) => { k.put(face, g, px(x) * U, py(y) * U, o.z ?? .02 * U); if (id) k.part(id, g, { press: 0, zoom: 3, ...o }); return g; };
  const rr = (w, h, r) => { const s = new T.Path(), a = w / 2 * U, b = h / 2 * U, q = r * U; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.absarc(a - q, -b + q, q, -Math.PI / 2, 0, false); s.lineTo(a, b - q); s.absarc(a - q, b - q, q, 0, Math.PI / 2, false); s.lineTo(-a + q, b); s.absarc(-a + q, b - q, q, Math.PI / 2, Math.PI, false); s.lineTo(-a, -b + q); s.absarc(-a + q, -b + q, q, Math.PI, Math.PI * 1.5, false); return s; };
  /* ================= case ================= */
  const BK = pl('#1f2022', 1.35), earM = pl('#1c1d1f', 1.35), GREY = TWO ? '#5a5b5f' : '#191a1c', FACE = pl(GREY, TWO ? 1 : 1.35), black = pl('#050506');
  box(429, H - .8, D - 3, BK, 0, H / 2, -1.5);
  { const Up = k.group(M, 0, (H - .4) * U, 0); Up.rotation.x = -Math.PI / 2; const Y = d => d - D / 2; many(Up, null, [75, 190.5, 290, 405.5].map(x => [px(x), Y(16)]), [S(k.ring(5.4 * U, 3.6 * U, .3 * U, BK)), ...phil(3.4, .7).map(l => l)]);
    const lab = (x0, x1, d0, d1) => k.put(Up, k.frame((x1 - x0) * U, (d1 - d0) * U, .06 * U, .5 * U, 1 * U, pl('#8b8d90', .8)), px((x0 + x1) / 2) * U, Y((d0 + d1) / 2) * U, .02 * U); lab(245, 445, 239, 339); if (C.opt.length) lab(192.5, 243.5, 310, 338); }
  /* side vents: two groups of 8 x 3 long slots, near the back */
  for (const s of [-1, 1]) { const G0 = k.group(M, s * 214.5 * U, 0, 0); G0.rotation.y = s * Math.PI / 2; const X = d => s * (d - D / 2), g = new T.Group(), L = []; for (const a of [270, 176.2]) for (let c = 0; c < 3; c++) for (let r = 0; r < 8; r++) { const sh = a == 176.2 && !c && r > 5; L.push([a + c * 14.9 + (sh ? 9.6 : 6.6), 7.4 + r * 3.95, sh ? 9 : 13.2]); }
    for (const [d, y, l] of L) k.put(g, k.rbox(l * U, 1.9 * U, .06 * U, .94 * U, pl('#040405'), .001), X(d) * U, py(y) * U, .02 * U); G0.add(g); k.part('vents', g, { press: 0, zoom: 3.4 }); many(G0, null, [[167, 33], [328, 33]].map(([d, y]) => [X(d), py(y)]), phil(3.8, 1.8)); }
  ears(25.3, 215, 127, [[8.6, 6.1], [8.6, 37.9]], [.4, H - .4], 3, ({ G: g, sd }) => { many(g, null, sd([[23, 9.4], [23, 33.5], [123, 21.4]]), phil(4, 2)); });

  /* ================= front ================= */
  const q = .132, fx = v => v * q, fy = v => v * .1325, zf = { z: .02 * U }, P1 = L => L.map(([x, y]) => [fx(x), fy(y)]), ff = (id, L, layers, o = {}) => fix(F, id, P1(L), layers, { ...zf, ...o });
  { const b = k.box(429.4 * U, H * U, 3 * U, FACE); b.castShadow = b.receiveShadow = true; k.put(F, b, 0, H / 2 * U, -3 * U); }
  const push = () => tab(13.9), ether = () => [S(k.ring(11.8 * U, 9.6 * U, 1.6 * U, metal('#b9b8b2', .38))), S(k.cyl(9.8 * U, .3 * U, pl('#1c1d20', 1.3))), S(k.ring(9.7 * U, 8.3 * U, 1.2 * U, pl('#101113', 1.2))), S(k.box(12 * U, 6.6 * U, 1 * U, pl('#26282b', 1.3)), null, 0, 0, .4 * U), S(k.box(11 * U, 6 * U, .1 * U, hole), null, 1 * U, 0, .4 * U), S(k.box(5.4 * U, 3 * U, .1 * U, hole), null, 1 * U, 0, -4 * U), pin(.26, seq(-3.85, 8, 1.1).map(x => [x, 2.2]), .5, brass, 1.05), ...[-1, 1].map(s => S(k.box(1.6 * U, 3.2 * U, 1.2 * U, metal('#dcdcd6', .25)), null, .6 * U, s * 7.2 * U, 0)), ...push()];
  ff('lanf', [[505, 175], [709, 175], [911, 175], [1115, 175]], ether(), { zoom: 2.4 });
  fix(F, null, P1([[362, 112], [362, 264], [1478, 85], [1478, 267]]), phil(2.7, 1.2, TWO ? '#6a6b6e' : '#2a2b2d'), zf);
  /* optical ports, or a cover */
  const opt = () => [S(k.rbox(25.5 * U, 30.6 * U, 1.8 * U, 2.6 * U, pl('#17181a', 1.35), .4 * U)), S(k.ring(11.9 * U, 10.4 * U, 2.6 * U, pl('#1e1f21', 1.4)), null, 1.4 * U), S(k.cyl(10.5 * U, .1 * U, hole), null, 1.8 * U), S(k.box(3.6 * U, 1.6 * U, 1 * U, pl('#101113', 1.2)), null, 1.8 * U, 0, 10.8 * U), S(k.box(13.4 * U, 11.4 * U, .7 * U, pl('#1b1c1e', 1.3)), null, 1.8 * U, 0, 2 * U), ...[-1, 1].flatMap(s => [S(k.box(4.6 * U, 6.4 * U, .1 * U, hole), null, 2.5 * U, s * 3.1 * U, 2.4 * U), S(k.rbox(2.6 * U, 4.6 * U, .5 * U, 1.2 * U, metal('#8b8d90', .4), .001), null, 2.6 * U, s * 3 * U, 1 * U)]), pin(.75, [[-3.7, -5.6], [-1.3, -6.8], [1.3, -6.8], [3.7, -5.6]], .5, metal('#d8a94e', .3), 1.9), ...[[-9.5, 12], [9.5, -12]].flatMap(([x, y]) => phil(2.7, .5, '#0e0f10').map(l => { l.geo.translate(x * U, y * U, 1.8 * U); return l; }))];
  const OX = [1346, 1610]; C.opt.forEach((n, i) => { const at0 = [[OX[i], 175]]; if (C.fib[i]) { if (model == 'swp2-10smf') k.put(F, k.rbox(30.8 * U, 20.2 * U, .05 * U, 3 * U, basic('#1a5fc4'), .001), px(fx(OX[i])) * U, py(fy(240)) * U, .02 * U); ff('optical', at0, opt(), { z: .05 * U, zoom: 2.4 }); } else ff('cover', at0, [S(k.rbox(26 * U, 30.6 * U, .8 * U, 2.6 * U, pl('#1c1d1f', 1.35), .2 * U)), ...[[-9.5, 12], [9.5, -12]].flatMap(([x, y]) => phil(2.7, .5, '#0e0f10').map(l => { l.geo.translate(x * U, y * U, .8 * U); return l; }))], { zoom: 2.4 }); });
  /* printed field with stripes */
  const X0 = 1741, X1 = 3436, SX = 1818, lampX = c => SX + 286 + 51.6 * c, WHT = '#e9eaea';
  ink(F, fx(X0), 0, 454.6, H, 13, (g, t, l) => {
    const Y1 = fy(TWO ? 27 : 24), Y2 = fy(TWO ? 309 : 314); g.fillStyle = '#121213'; g.fillRect(fx(X0), Y1, 230, Y2 - Y1); g.fillStyle = TWO ? '#5f6063' : '#4a4b4c'; for (let y = Y1 + 1; y < Y2 - .3; y += 2.12) g.fillRect(fx(X0), y, 230, .75);
    const tx = (s, x, y, h, w = 0, al = 'center', wt = 600) => t(s, fx(x), fy(y), h, al, WHT, w * q, wt), ln = (w, ...P) => l(w, WHT, ...P.map(([x, y]) => [fx(x), fy(y)])), blk = (x, y, w, h) => { g.fillStyle = '#121213'; g.fillRect(fx(x - w / 2), fy(y - h / 2), w * q, h * .1325); };
    C.rows.forEach((r, ri) => r.forEach(([n, c]) => { const x = lampX(c), y = ri ? 188 : 72; if (C.opt.includes(n)) { g.fillStyle = WHT; g.fillRect(fx(x - 12.5), fy(y - 11.5), 25 * q, 23 * .1325); t(String(n), fx(x), fy(y + 1), 2, 'center', '#121213', 2.4); } else { blk(x, y, 26, 20); tx(String(n), x, y, 2.1); } }));
    const e = r => lampX(Math.max(...r.map(a => a[1]))) + 22, a = SX + 263; ln(.28, [a, 53], [e(C.rows[0]), 53]); ln(.28, [a, 169], [Math.max(e(C.rows[0]), e(C.rows[1])), 169]); ln(.28, [a, 284], [e(C.rows[1]), 284]);
    blk(SX + 1001, 62, 100, 18); tx('L2 SWITCH', SX + C.l2, 62, 1.7, 97); g.save(); g.fillStyle = WHT; g.translate(fx(SX + 1515), fy(54)); g.transform(1, 0, -.12, 1, 0, 0); g.font = `800 5.6px Arial,sans-serif`; g.textAlign = 'right'; g.textBaseline = 'middle'; const nm = C.n, w0 = C.tw * q; g.scale(w0 / g.measureText(nm).width, .86); g.fillText(nm, 0, 0); g.restore();
    blk(SX + 1337, 110, 200, 20); tx('CONSOLE', SX + 1290, 110, 2, 104); tx('(RS-232C)', SX + 1393, 111, 1.7, 86); blk(SX + 1521, 109, 80, 20); tx('POWER', SX + 1521, 109, 2, 79); ln(.25, [SX + 1521, 142], [SX + 1521, 175]);
    /* legend of the switches */
    const L = SX; blk(L + 1076, 252, 290, 74); ln(.28, [L + 1046, 203], [L + 1046, 211], [L + 966, 211], [L + 966, 220]); ln(.28, [L + 1066, 203], [L + 1066, 211], [L + 1085, 211], [L + 1085, 203]); ln(.28, [L + 1075, 211], [L + 1075, 220]);
    tx('CONFIG', L + 966, 231, 1.8, 66); tx('VLAN PRESET', L + 1106, 231, 1.8, 121); ln(.28, [L + 933, 243], [L + 1017, 243]); ln(.28, [L + 933, 286], [L + 1017, 286]); ln(.28, [L + 1040, 243], [L + 1218, 243]); ln(.28, [L + 1040, 286], [L + 1218, 286]); ln(.4, [L + 1040, 243], [L + 1040, 286]); ln(.28, [L + 1020, 254], [L + 1040, 254]);
    const pic = (x, y, S0) => { const w = S0.length; ln(.28, [x, y - 6], [x, y + 6]); S0.forEach((u, i) => { g.fillStyle = WHT; g.fillRect(fx(x + 4 + i * 12), fy(u ? y - 5 : y), 9 * q, 5 * .1325); }); ln(.28, [x + 6 + w * 12, y - 6], [x + 6 + w * 12, y + 6]); };
    pic(L + 934, 254, [1]); tx('DANTE', L + 960, 254, 1.7, 56, 'left'); pic(L + 934, 273, [0]); tx('USER', L + 960, 273, 1.7, 47, 'left'); pic(L + 1046, 254, [1, 1]); tx('NORMAL', L + 1084, 254, 1.7, 76, 'left'); pic(L + 1046, 273, [0, 1]); tx('A', L + 1084, 273, 1.7, 0, 'left'); pic(L + 1168, 254, [1, 0]); tx('B', L + 1206, 254, 1.7, 0, 'left'); pic(L + 1168, 273, [0, 0]); tx('C', L + 1206, 273, 1.7, 0, 'left');
  }, .04);
  /* white field with the mode lamps and the button */
  k.put(F, k.rbox(35.2 * U, 30.9 * U, .12 * U, 2 * U, pl('#cfd0d1', 1.05), .001), px(fx(1898)) * U, py(fy(168.5)) * U, .2 * U);
  const MY = [93, 142, 192, 241], LC = { '': pl('#0e0f0f', 1.2), g: basic('#8df05a'), o: basic('#ff9a24') };
  ink(F, fx(1766), 5, fx(2031), 40, 14, (g, t, l) => { ['LINK/ACT', 'STATUS', 'VLAN', 'OFF'].forEach((s, i) => t(s, fx(1812), fy(MY[i]), 2, 'left', '#141414', [14.4, 11.3, 8, 5.8][i])); l(.25, '#141414', [fx(1799), fy(93)], [fx(1799), fy(241)]); t('LED', fx(1978), fy(165), 1.9, 'center', '#141414', 5.8); t('MODE', fx(1978), fy(187), 1.9, 'center', '#141414', 8.8); }, .4);
  const lamps = []; const lampAt = (id, x, y, get, r = 1.35) => { const g = new T.Group(), m = k.cyl(r * U, .5 * U, LC[''], { top: r * .8 * U }); g.add(k.cyl((r + .3) * U, .06 * U, black)); g.add(m); lamps.push([m, get]); return [g, x, y, id]; };
  const put = L => { const id = L[0][3], G1 = new T.Group(), [, x0, y0] = L[0]; L.forEach(([g, x, y]) => { k.put(G1, g, (fx(x) - fx(x0)) * U, -(fy(y) - fy(y0)) * U, 0); }); k.put(F, G1, px(fx(x0)) * U, py(fy(y0)) * U, .16 * U); k.part(id, G1, { press: 0, zoom: 2.2 }); };
  put(MY.map((y, i) => lampAt('modeleds', 1799, y, s => s.mode[i] ? 'g' : '')));
  for (const [ri, r] of C.rows.entries()) put(r.flatMap(([n, c]) => (C.one.includes(n) ? [0] : [0, 1]).map(j => lampAt('portleds', lampX(c), (ri ? 213 : 97) + j * 48.5, s => s.port[n][j]))));
  put([lampAt('power', SX + 1521, 207, s => s.power ? 'g' : '', 1.5)]);
  watch(s => { const v = SW.lamps(s); lamps.forEach(([m, get]) => { m.material = LC[get(v) || '']; }); });
  { const g = new T.Group(); g.add(k.rbox(8 * U, 8 * U, .1 * U, .7 * U, black, .001)); g.add(k.rbox(6.8 * U, 6.8 * U, 2.6 * U, .6 * U, pl('#1c1d1f', 1.4), .4 * U)); at(F, 'ledmode', fx(1979), fy(232), g, { z: .3 * U, zoom: 2, press: 1 }); }
  /* four small switches */
  { const g = new T.Group(); g.add(k.frame(12.9 * U, 9.2 * U, .5 * U, .3 * U, .3 * U, pl('#0b0c0c', 1.3))); g.add(k.box(12.4 * U, 8.7 * U, .1 * U, pl('#08090a'))); const lev = [0, 1, 2, 3].map(i => { const X = (-3.9 + i * 2.56) * U; k.put(g, k.box(1.5 * U, 5.4 * U, .1 * U, hole), X, .9 * U, .1 * U); const m = k.box(1.35 * U, 2.6 * U, .9 * U, pl(TWO ? '#d9dadc' : '#e58a1f', TWO ? 1.05 : 1.3)); k.put(g, m, X, 0, .15 * U); k.put(g, k.text(String(i + 1), { h: 1.3 * U, color: '#c9c9c9' }), X, -3.5 * U, .15 * U); return m; });
    watch(s => lev.forEach((m, i) => { m.position.y = (s.dip[i] ? 2.2 : -.4) * U; })); at(F, 'dip', fx(SX + 1075), fy(168), g, { z: .06 * U, zoom: 1.8 }); }
  const rjb = (w, h, s) => [S(k.box(w * U, h * U, .8 * U, pl('#0d0e0f', 1.3))), S(k.box(11.8 * U, 6.6 * U, .1 * U, hole), null, .8 * U, 0, s * .8 * U), S(k.box(6.6 * U, 1.8 * U, .1 * U, hole), null, .8 * U, 0, -s * 3.2 * U), S(k.box(3.6 * U, 1.6 * U, .1 * U, hole), null, .8 * U, 0, -s * 4.6 * U), pin(.26, seq(-3.85, 8, 1.1).map(x => [x, s * 2.9]), .5, brass, .85)];
  ff('console', [[SX + 1339, 175]], rjb(15.6, 13, 1), { zoom: 1.9, z: .06 * U });
  /* print on the left */
  ink(F, 28, 0, fx(1741), 12, 13, (g, t, l) => { t('YAMAHA', fx(TWO ? 372 : 372), fy(55), 4.6, 'center', WHT, 21, 700); [565, 768, 970, 1173].forEach((x, i) => t(String(C.f0 + i), fx(x), fy(42), 2.5, 'center', WHT)); const bx = (n, x) => { g.fillStyle = WHT; g.fillRect(fx(x - 14), fy(29), 28 * q, 24 * .1325); t(String(n), fx(x), fy(41.5), 2.3, 'center', '#141516', 2.7); }; if (TWO) { g.fillStyle = '#141516'; g.fillRect(fx(1325), fy(24), 307 * q, 34 * .1325); t(C.std, fx(1478), fy(42), 2.6, 'center', WHT, 166 * q); } bx(C.opt[0], 1346); bx(C.opt[1], 1610); });

  /* ================= rear ================= */
  const Q = TWO ? .1182 : .1482, o0 = TWO ? 0 : 148, rx = v => 25 + (v - o0) * Q, ry = v => v * Q, zr = { z: .06 * U }, R1 = L => L.map(([x, y]) => [rx(x), ry(y)]), fr = (id, L, layers, o = {}) => fix(R, id, R1(L), layers, { ...zr, ...o });
  k.put(R, k.box(429 * U, H * U, .1 * U, pl('#1a1a1b', 1.35)), 0, H / 2 * U, 0); { const s = new T.Shape([[-215, H], [215, H], [215, 0], [210.6, 0], [210.6, H - 4.4], [190, H - 4.4], [186.5, H - 8.6], [176, H - 8.6], [172, H - 4.4], [-172, H - 4.4], [-176, H - 8.6], [-186.5, H - 8.6], [-190, H - 4.4], [-210.6, H - 4.4], [-210.6, 0], [-215, 0]].reverse().map(([x, y]) => new T.Vector2(x * U, y * U))); const g = k.ext(s, 1.1 * U, BK, .1 * U); R.add(g); k.put(R, k.box(421 * U, .9 * U, .6 * U, pl('#9b9ea1', 1.05)), 0, .45 * U, 0); }
  const scr = L => fr(null, L, phil(2.9, 1.6, '#232426'));
  const X = TWO ? { ac: [318, 183], dc: [648, 195], g: [126, 287], e: [269, 500, 787, 1017, 1305, 1535].map(v => v + SX), ey: 195, n: [80, 102] } : { ac: [403, 146], dc: [809, 155], g: [246, 229], e: C.back > 4 ? [1142, 1325, 1508, 1690, 1914, 2096, 2279, 2460] : [1802, 1986, 2169, 2350], ey: 155, n: [65, 81] };
  fr('acin', [X.ac], iec(24.8, 20), { zoom: 2.6 }); fr('extdc', [X.dc], xlr4(), { zoom: 2.4 });
  fr('gscrew', [X.g], [S(k.ring(5 * U, 4.6 * U, .05 * U, basic(WHT))), ...phil(3.9, 1.8, '#2c2d30')], { zoom: 2 });
  fr('lanr', X.e.map(x => [x, X.ey]), ether(), { zoom: 2.4 });
  if (TWO) scr([[70, 70], [167, 46], [1807, 48], ...[[115, 107], [115, 295], [643, 107], [643, 295], [1162, 107], [1162, 295], [1695, 150], [1695, 295], [1647, 47], [1752, 68]].map(([a, b]) => [a + SX, b])]);
  else { scr([[197, 53], [277, 35], [1598, 35], [2920, 34], [2999, 54], ...(C.back > 4 ? cross([1016, 1800, 2585], [72, 235]) : [[1674, 100], [1674, 236], [2678, 70], [2678, 234]])]); }
  if (C.back > 8) { const sh = metal('#c3c6c7', .32); [2692, 2836].forEach((x, i) => { fr(null, [[x, 149.5]], [S(k.box(17.8 * U, 26 * U, 1 * U, sh))]); [[106, -1], [195, 1]].forEach(([y, s]) => fr('lanrj', [[x, y]], [S(k.box(13 * U, 10 * U, .15 * U, pl('#111213', 1.2))), ...rjb(12.6, 9.6, s).slice(1).map(l => ({ ...l, z: (l.z || 0) - .65 * U }))], { z: 1.08 * U, zoom: 2.2 })); }); }
  ink(R, 40, 0, 455, H, 9.6, (g, t, l) => { const tx = (s, x, y, h, w = 0, al = 'center') => t(s, rx(x), ry(y), h, al, WHT, w * Q); X.e.forEach((x, i) => tx(String(i + 1), x + X.n[0], X.n[1], 2.8));
    if (TWO) { tx('YAMAHA', 335, 320, 4.6, 168); tx('L2 SWITCH', 447, 306, 2.1, 131, 'left'); tx('MODEL ' + C.n, 447, 332, 2.1, 255, 'left'); tx('EXT DC INPUT :', 652, 65, 2.1, 187); tx('24V', 776, 65, 2.1, 43); tx('0.78A', 910, 65, 2.1, 70); l(.25, WHT, [rx(818), ry(62)], [rx(855), ry(62)]); for (let i = 0; i < 3; i++) l(.25, WHT, [rx(818 + i * 14), ry(68)], [rx(827 + i * 14), ry(68)]); tx('1P:GND 4P:+24V', 850, 92, 2.1, 190);
      l(.25, WHT, [rx(763), ry(235)], [rx(807), ry(160)], [rx(851), ry(235)], [rx(763), ry(235)], [rx(807), ry(160)]); l(.4, WHT, [rx(810), ry(176)], [rx(799), ry(202)], [rx(816), ry(202)], [rx(807), ry(225)]); l(.25, WHT, [rx(886), ry(157)], [rx(950), ry(157)]); l(.25, WHT, [rx(938), ry(150)], [rx(950), ry(157)], [rx(938), ry(164)]); l(.25, WHT, [rx(872), ry(175)], [rx(872), ry(231)]); l(.25, WHT, [rx(892), ry(200)], [rx(912), ry(195)], [rx(930), ry(205)], [rx(930), ry(225)], [rx(912), ry(235)], [rx(892), ry(230)], [rx(892), ry(200)]); l(.25, WHT, [rx(880), ry(208)], [rx(892), ry(208)]); l(.25, WHT, [rx(880), ry(222)], [rx(892), ry(222)]); l(.25, WHT, [rx(930), ry(215)], [rx(938), ry(205)], [rx(938), ry(180)], [rx(946), ry(172)]); }
    else { tx('YAMAHA', 416, 256, 4.6, 134); tx('L2 SWITCH', 506, 245, 2.1, 105, 'left'); tx('MODEL ' + C.n, 506, 265, 2.1, C.n.length > 8 ? 193 : 150, 'left'); tx('EXT DC INPUT', 808, 52, 2.2, 140); tx('1P:GND 4P:+24V', 808, 260, 2.1, 152); if (C.back > 8) [['9', 2608, 107], ['10', 2608, 195], ['11', 2914, 107], ['12', 2914, 195]].forEach(([s, x, y]) => tx(s, x, y, 2.8)); } }, .18);
}

Guide({ ...CONTENT, build });
}
