/* Yamaha RUio1608SB-D, RUio0804-D and RUio16FLX-D I/O racks: 3D models and the Guide() call. Texts are in content.js, the display in screens.js.
   Shape and positions measured from the drawings in the User Guide (pages 11 to 23 and 68 to 70) and from Yamaha's product photos.
   x = mm from the left edge of the whole front, y = mm from the top, as you look at that side. */
{
const U = 1 / 45;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const SB = model == 'sb', FLX = model == 'flx', H = SB ? 170 : 44;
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
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }  const OX0 = SB ? 169 : 240, FZ = SB ? 58.5 : 175, px = x => x - OX0, py = y => H - y, PT = L => L.map(([x, y]) => [px(x), py(y)]);
  const PANEL = '#5d5d5b', WH = '#eceeee', BODY = '#26272a', INK = '#3a3b3c', GRN = '#2fd96b', RED = '#ff4a50', AMB = '#ffcf5e', TEAL = '#35e0a0', OFFL = '#3a3436';
  const cross = (a, b) => b.flatMap(y => a.map(x => [x, y])), rel = (L, dx, dy) => L.map(([x, y]) => [x + dx, y + dy]), seq = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
  const basic = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const hole = pl('#030304'), scr = '#2a2b2d', brass = metal('#d8a94e', .3), chrome = metal('#c9cccd', .3), z = .75 * U, Z = { z };
  const fix = (g, id, L, layers, o = {}) => many(g, id, PT(L), layers, { press: 0, zoom: 3, ...o });
  const phil = (r = 3, h = .9, c = scr) => [S(k.cyl(r * U, h * U, metal(c, .45), { top: r * .82 * U })), S(k.box(r * 1.15 * U, r * .3 * U, .1 * U, hole), null, h * U), S(k.box(r * .3 * U, r * 1.15 * U, .1 * U, hole), null, h * U)];
  const at = (L, x, y, zz = 0) => L.map(q => { q.geo.translate(x * U, y * U, zz * U); return q; });
  const M = new T.Group(); scene.add(M);
  const box = (w, h, d, m, x, y, zz) => { const b = k.box(w * U, h * U, d * U, m); b.position.set(x * U, y * U, zz * U); b.castShadow = b.receiveShadow = true; M.add(b); return b; };
  const F = k.group(M, 0, 0, FZ * U), Up = k.group(M, 0, (SB ? H - 18.5 : H) * U, 0); Up.rotation.x = -Math.PI / 2;
  /* SIDE: the right side of the RUio1608SB-D (x = mm behind the front of the protectors) or the rear of the 1U boxes */
  const R = SB ? k.group(M, 159.7 * U, 0, 0) : k.group(M, 0, 0, -175 * U); R.rotation.y = SB ? Math.PI / 2 : Math.PI;
  const rx = SB ? x => x - 72.5 : x => x - 240, RP = L => L.map(([x, y]) => [rx(x), py(y)]), fixR = (id, L, layers, o = {}) => many(R, id, RP(L), layers, { press: 0, zoom: 3, z, ...o });

  if (SB) {
    /* ================= case, protectors, handle ================= */
    const bm = pl(PANEL, 1.02), gm = pl('#2b2c2e', 1.15); box(319.3, 132.6, 116, bm, 0, H - 84.8, .5);
    const arc = (cx, cy, r, a, b, n = 8) => seq(0, n + 1, 1).map(i => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
    const D0 = 145, RR = 9, D = [...seq(0, 7, RR / 6)], ds = [...D, 14.5, 21, 27.9];
    /* outline of the legs, from the side: [mm behind the front, mm from the top] */
    const half = [...ds.map(d => [d, 2]), ...arc(35.9, 2.2, 8, 180, 90).slice(1)], topE = [...half, ...half.map(([d, y]) => [D0 - d, y]).reverse()];
    const prism = (P, x0, x1) => { const s = new T.Shape(); P.forEach(([d, y], i) => i ? s.lineTo(d, -y) : s.moveTo(d, -y)); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false }), a = g.attributes.position;
      for (let i = 0; i < a.count; i++) { const d = a.getX(i), y = a.getY(i); const x = x1 - a.getZ(i); a.setXYZ(i, (x - 169) * U, (H + y) * U, (72.5 - d) * U); } for (let i = 0; i < a.count; i += 3) { const p = [a.getX(i), a.getY(i), a.getZ(i)]; a.setXYZ(i, a.getX(i + 1), a.getY(i + 1), a.getZ(i + 1)); a.setXYZ(i + 1, ...p); } g.computeVertexNormals(); const m = new T.Mesh(g, gm); m.castShadow = m.receiveShadow = true; return m; };
    /* outside of a protector, 9.4 mm thick, with rounded upright corners: strips from front to rear */
    const shell = () => { const half2 = [...seq(0, 10, 1).map(i => [RR * (1 - Math.cos(i * Math.PI / 18)), 2, 37.3]), [20, 2, 37.3], [27.9, 2, 37.3], ...arc(35.9, 2.2, 8, 180, 135, 5).slice(1).map(q => [...q, 37.3]), [32.6, 9.2, 37.1], [33.9, 9.8, 36.4], [34.6, 10.1, 34.8], [36.2, 10.2, 33.9]], L = [...half2, ...half2.map(([d, t, b]) => [D0 - d, t, b]).reverse()];
      const xo = d => { const e = Math.min(d, D0 - d); return e < RR ? RR - Math.sqrt(Math.max(0, RR * RR - (RR - e) ** 2)) : 0; }, V = (x, y, d) => [(x - 169) * U, (H - y) * U, (72.5 - d) * U], g0 = new T.Group();
      for (const f of [([d, t, b]) => [V(xo(d), t, d), V(xo(d), b, d)], ([d, t]) => [V(9.45, t, d), V(xo(d), t, d)], ([d, , b]) => [V(xo(d), b, d), V(9.45, b, d)]]) { const v = [], ix = []; L.forEach((q, i) => { v.push(...f(q).flat()); if (i) ix.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i, 2 * i + 1, 2 * i - 1); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(v.length / 3 * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, gm); m.castShadow = m.receiveShadow = true; g0.add(m); }
      return g0; };
    const cap = d0 => { const s = new T.Shape(), P = [[9.4, 18], [27.1, 18], ...arc(4.6, 15, 22.5, 0, 78, 12), [9.4, 37.2]]; P.forEach(([x, y], i) => i ? s.lineTo((x - 169) * U, (H - y) * U) : s.moveTo((x - 169) * U, (H - y) * U)); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: 14.2 * U, bevelEnabled: false }), m = new T.Mesh(g, gm); m.position.z = (72.5 - d0 - 14.2) * U; m.castShadow = m.receiveShadow = true; return m; };
    for (const sx of [1, -1]) for (const sy of [1, -1]) {
      const g = new T.Group(); g.add(shell()); g.add(prism([...topE, [D0, 18.6], [0, 18.6]], 9.4, 27.1)); g.add(cap(0)); g.add(cap(D0 - 14.2));
      for (const f of [0, 1]) for (const [x, d] of [[20, 7.6], [7.2, 20.8]]) { const b = k.rbox(12.6 * U, 12.6 * U, 2 * U, 2.2 * U, gm, .5 * U); b.rotation.x = -Math.PI / 2; b.position.set((x - 169) * U, (H - 2) * U, (72.5 - (f ? D0 - d : d)) * U); g.add(b); }
      const s = k.group(g, -169 * U, 0, 0); s.rotation.y = -Math.PI / 2; many(s, null, [29.6, 115.3].map(d => [72.5 - d, H - 28.6]), [S(k.ring(5.4 * U, 4.6 * U, .2 * U, pl('#0c0d0e'))), S(k.cyl(5 * U, .08 * U, hole)), ...phil(4.2, .8)], { z: .02 * U });
      const t = k.group(g, 0, (H - 10.2) * U, 0); t.rotation.x = -Math.PI / 2; many(t, null, [38, 107].map(d => [15.6 - 169, d - 72.5]), [S(k.cyl(5 * U, .08 * U, hole)), ...phil(3.6, .3)], { z: .02 * U });
      g.scale.set(sx, sy, 1); if (sy < 0) g.position.y = H * U; M.add(g); k.part('protector', g, { press: 0, zoom: 6 });
    }
    { const P = [], y = 0, X0 = 159, X1 = 200, r = 15; const pts = [[X0, 36.9 + 5], ...arc(X1 - r, 41.9 + r, r, -90, 0, 6), ...arc(X1 - r, 121.6 - r, r, 0, 90, 6), [X0, 121.6]]; const c = new T.CurvePath(); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]].map(([x, d]) => new T.Vector3(x * U, 0, (72.5 - d) * U)); c.add(new T.LineCurve3(a, b)); }
      const h = new T.Mesh(new T.TubeGeometry(c, 90, 5 * U, 14), pl('#1c1d1f', 1.3)); h.castShadow = h.receiveShadow = true; const g = new T.Group(); g.add(h); g.position.y = py(115.8) * U; M.add(g); k.part('handle', g, { press: 0, zoom: 5 }); }
    /* left side with round air holes, back and top with screws */
    const L = k.group(M, -159.65 * U, 0, 0); L.rotation.y = -Math.PI / 2; const lx = X => 72.5 - (14 + (1203 - X) / 9.72), ly = Y => H - (18.5 + (Y - 55) / 9.72), col = (n, o) => seq(150 + o, n, 97.2);
    many(L, 'holes', [...cross(col(5, 0), seq(265, 5, 78)), ...cross(col(5, 48.6), seq(304, 4, 78)), ...cross(col(9, 0), seq(655, 7, 78)), ...cross(col(9, 48.6), seq(694, 6, 78))].map(([a, b]) => [lx(a), ly(b)]), [S(k.cyl(2.35 * U, .1 * U, hole, { seg: 14 }))], { press: 0, zoom: 5, z: .02 * U }); many(L, null, [[1055, 235], [1055, 1150]].map(([a, b]) => [lx(a), ly(b)]), phil(3.2, .8));
    const B = k.group(M, 0, 0, -57.5 * U); B.rotation.y = Math.PI; many(B, null, [[290.5, 92], [145.4, 92], [221.4, 143], [119, 143], [16.6, 85], [326, 85]].map(([x, y]) => [169 - x, py(y)]), phil(3.4, .9)); many(Up, null, [[561, 197], [738, 197], [470, 265], [592, 265], [714, 265]].map(([x, y]) => [px((x - 387) / 1.2152), (300 - y) / 1.2152 - 72.5]), phil(3.4, .9));
  } else {
    /* ================= 1U case and rack brackets ================= */
    const bm = pl('#232426', 1.05), em = pl('#1b1c1e', 1.2); box(427, 43.4, 346, bm, 0, H / 2, -1.5); box(427.4, 44, 3, pl(PANEL, 1.02), 0, H / 2, 173.5);
    const T0 = x => (x - 171) / 1.58 - 240; many(Up, null, [[0, -(175 - 24.7)]], [S(k.rbox(420 * U, 10.8 * U, .25 * U, 5.3 * U, pl('#17181a', 1.2), .001))]); many(Up, null, [227, 388, 550, 711, 872].map(x => [T0(x), -(175 - 24.7)]), phil(2.7, .3), { z: .25 * U }); many(Up, null, [228, 388, 550, 711, 872].map(x => [T0(x), 168]), [S(k.cyl(5 * U, .1 * U, pl('#0e0f10'))), ...phil(3.2, .6)]);
    for (const s of [-1, 1]) {
      const e = new T.Shape(), c = 3, P = [[c, 0], [26, 0], [26, H], [c, H], [0, H - c], [0, c]].map(([x, y]) => [s < 0 ? x - 240 : 240 - x, y]); (s < 0 ? P : P.reverse()).forEach(([x, y], i) => i ? e.lineTo(x * U, y * U) : e.moveTo(x * U, y * U)); e.closePath();
      for (const y of [6, 37.9]) { const h = new T.Path(), X = s * (240 - 8.5), Y = H - y; h.absarc((X + 2.1) * U, Y * U, 3.4 * U, -Math.PI / 2, Math.PI / 2, false); h.absarc((X - 2.1) * U, Y * U, 3.4 * U, Math.PI / 2, Math.PI * 1.5, false); e.holes.push(h); }
      const g = new T.Group(), ear = k.ext(e, 2.5 * U, em, .3 * U); ear.castShadow = true; g.add(ear); k.put(F, g, 0, 0, -2.7 * U);
      const L = k.group(g, s * 213.8 * U, 0, 0); L.rotation.y = s * Math.PI / 2; const Q = [[0, 0], [184, 0], [187, 3], [187, H], [0, H]].map(([d, y]) => [s * d * U, y * U]), side = k.plate(s > 0 ? Q : Q.reverse(), 2.5 * U, em, .2 * U); side.castShadow = side.receiveShadow = true; L.add(side);
      const G = k.group(L, 0, 0, 2.5 * U), A = k.group(L, 0, 0, -.2 * U), sd = q => q.map(([x, y]) => [s * (612 - y) / 1.58, H - (x - 1126) / 1.545]), hol = (r, q, f = G) => many(f, null, sd(q), [S(k.cyl(r * U, .1 * U, pl('#040405')))]);
      many(G, null, sd(cross([1140, 1178], [482, 561])), phil(4.2, 2.6)); hol(2.4, cross([1140, 1178], [323, 403])); hol(4, [[1159, 417], [1159, 496], ...cross([1140, 1178], [458, 379, 537]), [1159, 575]]); many(A, null, sd([[1178, 132], [1178, 290]]), phil(2.8, .9)); hol(1.8, cross([1140, 1178], [108, 187]), A);
      k.part('ears', g, { press: 0, zoom: 6 });
    }
  }

  /* ================= print on the front ================= */
  const CX = SB ? -143.4 : 0, CY = SB ? 20.1 : 0; /* the control panel is the same on all three */
  const IN = FLX ? [] : SB ? seq(0, 16, 1).map(i => [33.9 + 23.44 * (i % 8), i < 8 ? 94.5 : 131, i + 1]) : seq(0, 8, 1).map(i => [49.7 + 23.45 * i, 21.6, i + 1]);
  const OUT = FLX ? [] : SB ? seq(0, 8, 1).map(i => [233.2 + 23.44 * (i % 4), i < 4 ? 94.5 : 131, i + 1]) : seq(0, 4, 1).map(i => [249.2 + 23.35 * i, 21.6, i + 1]);
  const TXT = p => (s, x, y, h, c = WH, al) => p.text(s, px(x), py(y), h, c, al), LN = p => (w, ...q) => p.line(WH, w, ...q.map(([x, y]) => [px(x), py(y)]));
  const X0 = SB ? 9.5 : 26.4, X1 = SB ? 328.6 : 453.6, Y0 = SB ? 18.7 : .2, Y1 = SB ? 151 : 43.8, XM = SB ? 200 : 232;
  const front = (x0, x1) => sheet(F, px(x0), py(Y1), px(x1), py(Y0), 10, p => { const t = TXT(p), l = LN(p), bx = (a, b, c, d, r = 1.4) => p.box(WH, px(a), py(d), px(c), py(b), r, .45), rd = (a, b, c, d, r = .6) => p.round(WH, px(a), py(d), px(c), py(b), r); p.fill(PANEL, -300, -10, 300, H + 10);
    /* control panel */
    const X = x => x + CX, Y = y => y + CY; t('YAMAHA', X(368), Y(5.4), 5); t('+48V', X(359.4), Y(36.1), 2, WH, 'left'); t('POWER', X(370.6), Y(36.1), 2, WH, 'left'); t({ sb: 'RUio1608SB-D', r8: 'RUio0804-D', flx: 'RUio16FLX-D' }[model] + '  I/O RACK', X(357.4), Y(41), 2.2, WH, 'left'); t('MENU/HOME', X(392.7), Y(6), 2.1); t('METER', X(404.6), Y(21.9), 2.1); t('PEAK', X(407.4), Y(36.1), 2.1);
    l(.35, [X(400.2), Y(13.3)], [X(403.6), Y(13.3)], [X(404.4), Y(14.1)], [X(404.4), Y(19.4)]); l(.35, [X(400.2), Y(30.4)], [X(403.6), Y(30.4)], [X(404.4), Y(29.6)], [X(404.4), Y(24.3)]);
    l(.4, [X(391.4), Y(22.6)], [X(394.4), Y(22.6)], [X(395), Y(23.3)], [X(394.4), Y(24)], [X(393.6), Y(24)]); { const g = p.g, q = (x, y) => [px(X(x)) - p.x0, p.y1 - py(Y(y))]; g.fillStyle = WH; g.beginPath(); g.moveTo(...q(390.6, 22.6)); g.lineTo(...q(392.2, 21.8)); g.lineTo(...q(392.2, 23.4)); g.fill(); g.beginPath(); g.moveTo(...q(429.5, 9)); g.lineTo(...q(428.7, 7.8)); g.lineTo(...q(430.3, 7.8)); g.fill(); }
    l(.35, [X(429.5), Y(6.6)], [X(429.5), Y(8)]); p.fill(WH, px(X(428.4)), py(Y(10.6)), px(X(430.6)), py(Y(9.5))); for (let i = 0; i < 5; i++) { const a = Math.PI * i / 4; l(.25, [X(403) + 1 * Math.cos(a), Y(36.8) - 1 * Math.sin(a)], [X(403) + 1.7 * Math.cos(a), Y(36.8) - 1.7 * Math.sin(a)]); }
    if (!SB) p.fill('#eeeeec', px(445.1), py(41.6), px(452.2), py(2.6));
    if (FLX) return;
    /* inputs and outputs */
    if (SB) { bx(21.2, 73.5, 210.7, 146.2); bx(220.9, 73.5, 316.3, 146.2); l(.45, [99.8, 73.5], [99.8, 70], [100.4, 69.4], [131.5, 69.4], [132.1, 70], [132.1, 73.5]); t('INPUT', 116, 71.6, 2.7); p.fill(WH, px(252), py(73.5), px(284.4), py(69.4)); t('OUTPUT  +4dBu', 268.2, 71.6, 2.7, INK); }
    else { bx(36.7, 6.3, 226.6, 37.5); bx(236.7, 6.3, 331.6, 37.5); l(.45, [116, 6.3], [116, 2.7], [116.6, 2.1], [147.1, 2.1], [147.7, 2.7], [147.7, 6.3]); t('INPUT', 131.8, 4.3, 2.7); p.fill(WH, px(268.4), py(6.3), px(300.5), py(2.1)); t('OUTPUT  +4dBu', 284.5, 4.3, 2.7, INK); }
    const inv = L => L.forEach(([x, y, n]) => { if (SB) { p.fill(WH, px(x - 11), py(y - 14.3), px(x + 10.8), py(y - 19.3)); p.round(WH, px(x + 6), py(y - 11.6), px(x + 10.8), py(y - 17), 1.6); p.round(PANEL, px(x + 3), py(y - 7), px(x + 10), py(y - 14.3), 1.6); l(.45, [x + 10.6, y - 13], [x + 10.6, y - 5]); t(String(n), x + 8.4, y - 16.8, 3.2, INK); } else { p.fill(WH, px(x - 11.7), py(y - 13), px(x + 11.8), py(y - 15.3)); p.round(WH, px(x + 5.4), py(y - 7), px(x + 10.8), py(y - 15.2), 1.2); l(.45, [x + 10.6, y - 8], [x + 10.6, y - 3]); t(String(n), x + 8.3, y - 11.6, 3.2, INK); } });
    inv(OUT); IN.forEach(([x, y, n]) => { if (SB) { bx(x - 11, y - 19.3, x + 10.8, y - 14.3, .6); l(.45, [x + 5.6, y - 14.3], [x + 9.2, y - 14.3], [x + 10.8, y - 12.6], [x + 10.8, y - 5]); t(String(n), x + 8.4 - (n > 9 ? 1 : 0), y - 16.7, 3.2); } else { l(.45, [x + 4, y - 14], [x + 9.2, y - 14], [x + 10.8, y - 12.4], [x + 10.8, y - 4]); t(String(n), x + 8.2, y - 11, 3.2); } }); }, { z: .15 * U });
  front(X0, XM); front(XM, X1);

  /* ================= front parts ================= */
  const pin = (r, L, h, m, z0) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, h * U, '#000', { seg: 12 }); q.geometry.translate(x * U, y * U, z0 * U); return q.geometry; })), mat: m });
  const oval = () => k.plate(seq(0, 32, 1).map(i => { const a = i / 32 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** .7 * 5.1 * U, Math.sign(s) * Math.abs(s) ** .8 * 2.7 * U]; }), 1.2 * U, metal('#c3c6c7', .4), .4 * U);
  const tab = y => [S(oval(), null, 3.6 * U, 0, y * U), S(k.box(4.6 * U, 5 * U, 1.6 * U, metal('#a9acad', .4)), null, 2.4 * U, 0, (y - 2.6) * U), S(k.text('PUSH', { h: 1.9 * U, color: '#6d7072' }), null, 5.3 * U, 0, y * U)];
  const flange = () => [[-10, 10.1], [9.8, -9.8]].flatMap(([x, y]) => at(phil(3, 1.2), x, y)), nut = metal('#8d9091', .35), dark = pl('#141517', 1.2);
  const xf = () => [S(k.ring(11.2 * U, 10.3 * U, 2 * U, nut)), S(k.ring(10.4 * U, 7.8 * U, 2.9 * U, dark)), S(k.cyl(7.8 * U, 2.5 * U, pl('#2b2c2f', 1.2))), pin(1.4, [[-4, 0], [4, 0], [0, -3.8]], .1, hole, 2.5), S(k.box(3 * U, 1.2 * U, .1 * U, hole), null, 2.5 * U, 0, 6.2 * U), ...tab(14.4), ...flange()];
  const xm = () => [S(k.ring(11.3 * U, 8.6 * U, 2.8 * U, metal('#b3b5b4', .42))), S(k.cyl(8.7 * U, .5 * U, pl('#0b0b0c'))), pin(1, [[-4, 0], [4, 0], [0, -3.9]], 2, chrome, .3), S(k.cyl(1 * U, 1.7 * U, pl('#1c1d1e')), null, .3 * U, 5.8 * U, 5.8 * U), S(k.box(3 * U, 1.4 * U, 1.6 * U, pl('#1c1d1e')), null, .3 * U, 0, -7.7 * U), ...flange()];
  if (IN.length) { fix(F, 'input', IN, xf(), Z); fix(F, 'output', OUT, xm(), Z); }
  if (!SB) fix(F, 'frontvent', cross([32.3, 231.3, 337.8], seq(4.5, 9, 4.4)), [S(k.rbox(5.8 * U, 2.4 * U, .08 * U, 1.18 * U, hole, .001))], { z: .2 * U, zoom: 4 });
  const C = L => L.map(([x, y]) => [x + CX, y + CY]);
  fix(F, null, C(cross([346.2, 443.2], [10.4, 32.5])), phil(3, 1.3), Z); if (SB) fix(F, null, [[70.8, 73.3], [321, 73.3]], phil(3, 1.3), Z);
  const st0 = () => RUIO.fresh(model), live = f => k.screens.push(s => f(s && s.o ? s : st0()));
  const spot = (id, x, y, f) => { const [[a, b]] = C([[x, y]]), g = new T.Group(); g.add(k.ring(1.6 * U, 1.25 * U, .25 * U, pl('#101113'))); const c = k.cyl(1.3 * U, .9 * U, basic(OFFL), { top: .9 * U }); g.add(c); k.put(F, g, px(a) * U, py(b) * U, z); k.part(id, g, { press: 0, zoom: 2.4 }); live(s => c.material.color.copy(lin(f(RUIO.lamps(s))))); };
  spot('led48', 357, 36.1, q => q.p48 == 1 ? RED : q.p48 ? '#8a3a3e' : OFFL); spot('pwrled', 368.3, 36.1, () => GRN);
  { const g = new T.Group(); g.add(k.rbox(22.2 * U, 16.8 * U, .5 * U, .9 * U, pl('#e3ecf2', 1.5), .1 * U)); const s = k.screen(20.4 * U, 14.6 * U, 720, (c, w, h, st) => { const s = st && st.o ? st : st0(); if (st && st.m && st.m != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); RUIO.lcd(c, w, h, RUIO.plain(s) ? { ...s, scr: 'blank', pop: null } : s, { bg: '#a9d0ff', fg: '#1a3f9c' }); }); k.put(g, s, 0, 0, .8 * U); const [[a, b]] = C([[364, 21.6]]); k.put(F, g, px(a) * U, py(b) * U, z); k.part('display', g, { press: 0, zoom: 2.6 }); }
  const key = (id, x, y, f) => { const g = new T.Group(); g.add(k.rbox(13.4 * U, 9.8 * U, 1 * U, 1 * U, pl('#0f1011', 1.2), .3 * U)); const c = new T.Group(); c.add(k.rbox(11.6 * U, 8 * U, 1.3 * U, .5 * U, metal('#cfd1d2', .4), .3 * U)); k.put(c, k.rbox(10 * U, 5 * U, .3 * U, .3 * U, pl('#1d1f21', 1.2), .05 * U), 0, .9 * U, 1.3 * U); const w = k.box(2.2 * U, 2.2 * U, .1 * U, basic(WH)); w.userData.ink = 1; k.put(c, w, 0, .9 * U, 1.65 * U); c.position.z = .9 * U; g.add(c); const [[a, b]] = C([[x, y]]); k.put(F, g, px(a) * U, py(b) * U, z); k.part(id, g, { press: 1, zoom: 2.6 }); live(s => w.material.color.copy(lin(f(RUIO.lamps(s))))); };
  const KC = { g: '#39e07a', b: '#4a8dff', r: '#ff3b3b', o: '#ffa033', w: WH, x: '#55595c' }; key('homekey', 392.7, 13.2, q => KC[q.menu]); key('backkey', 392.7, 30.3, q => KC[q.back]);
  { const g = new T.Group(); g.add(k.cyl(9.4 * U, 10.4 * U, pl('#1d1e20', 1.25), { seg: 48 })); const tth = k.box(.75 * U, .6 * U, 9.6 * U, '#000').geometry.toNonIndexed(), n = 64; g.add(new T.Mesh(join(seq(0, n, 1).map(i => { const q = tth.clone(); q.translate(9.4 * U, 0, 5 * U); q.rotateZ(i / n * Math.PI * 2); return q; })), pl('#26282a', 1.25))); g.add(k.cyl(9.2 * U, 10.9 * U, pl('#232427', 1.25), { top: 8.8 * U, seg: 48 })); const [[a, b]] = C([[429.5, 21.6]]); k.put(F, g, px(a) * U, py(b) * U, z); k.part('encoder', g, { press: 1, zoom: 2.8 }); }

  /* ================= connector side ================= */
  const dn = SB ? [[45.6, 56.7], [69.1, 56.7]] : [[189.5, 22.9], [213.2, 22.9]], ledY = SB ? 42.4 : 9.2, [LA, L1] = SB ? [[38.6, 62.1], [52.5, 76.1]] : [[182.2, 205.8], [196.6, 219.8]], NP = SB ? [50.1, 86.8] : [149.8, 23.4], ACP = SB ? [100, 92.8] : [61, 20.8], FP = SB ? [105.6, 58.4] : [107, 22.6], GS = SB ? [70.1, 104] : [41, 35];
  const rear = (x0, x1, y0, y1, ppm) => sheet(R, rx(x0), py(y1), rx(x1), py(y0), ppm, p => { const t = (s, x, y, h, c = WH, al) => p.text(s, rx(x), py(y), h, c, al), l = (w, ...q) => p.line(WH, w, ...q.map(([x, y]) => [rx(x), py(y)])), bx = (a, b, c, d) => p.box(WH, rx(a), py(d), rx(c), py(b), 1.4, .4), BG = SB ? PANEL : BODY, wipe = (a, b, c, d) => p.fill(BG, rx(a), py(d), rx(c), py(b)); p.fill(BG, -300, -10, 300, H + 10);
    if (SB) { bx(28.6, 37.6, 84.2, 75.7); wipe(44, 74, 68, 77.5); t('Dante', 58, 75.8, 4.2); } else { bx(171.6, 4.6, 240, 41.3); wipe(238, 17, 242, 30); t('Dante', 241.5, 23.7, 4.2); bx(139, 5, 160.9, 41.3); wipe(144, 3, 156, 7); p.fill('#eeeeec', rx(48.9), py(9.7), rx(73.1), py(4.4)); }
    dn.forEach(([x, y], i) => t(['PRIMARY', 'SECONDARY'][i], x, y + (SB ? 14.3 : 15), 2.2)); LA.forEach(x => { t('LINK/', x - 1.2, ledY - 2.4, 1.9, WH, 'right'); t('ACT', x - 1.7, ledY, 1.9, WH, 'right'); }); L1.forEach(x => t('1G', x, ledY - 2.6, 1.9));
    { const [x] = NP, y = SB ? 97.6 : 7.4; p.fill(WH, rx(x - 1.4), py(y - .6), rx(x + 1.4), py(y - 2.2)); l(.25, [x - 4.6, y], [x + 4.6, y]); l(.25, [x, y - .6], [x, y]); for (const s of [-1, 1]) p.fill(WH, rx(x + s * 3.2 - 1.4), py(y + 2.2), rx(x + s * 3.2 + 1.4), py(y + .6)); }
    if (!SB) { const g = p.g; g.save(); g.translate(rx(135.2) - p.x0, p.y1 - py(31)); g.rotate(-Math.PI / 2); g.fillStyle = WH; g.font = `600 3.3px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(FLX ? 'RUio16FLX-D' : 'RUio0804-D', 0, 0); g.restore(); l(.2, [35, 1], [35, 38], [31, 42]); l(.2, [444, 1], [444, 38], [448, 42]); }
    if (FLX) { bx(258.7, 5, 427.6, 41.3); wipe(330, 3, 358, 7); t('FLEXIBLE I/O', 344.1, 6, 2.7); l(.35, [334.4, 13.6], [334.4, 27]); ['SET PAIRS :', 'ANALOG IN', 'ANALOG OUT', 'AES/EBU OUT'].forEach((s, i) => t(s, 336, [15.4, 19, 21.9, 24.6][i], 2.2, WH, 'left'));
      [[296.3, 16.3, 8], [392.2, 16.3, 4], [296.3, 32.9, 16], [392.2, 32.9, 12]].forEach(([x, y, n]) => seq(0, 4, 1).forEach(i => { const c = x + (i - 1.5) * 10.5; t(String(n - i), c, y + 5.8, 2.2); l(.25, [c - 3.9, y + 5], [c - 3.9, y + 6], [c - 2, y + 6]); l(.25, [c + 3.9, y + 5], [c + 3.9, y + 6], [c + 2, y + 6]); }));
      ['+', '–', 'G'].forEach((s, i) => { const x = 340.8 + i * 3.6; p.fill(WH, rx(x - 1.7), py(37.2), rx(x + 1.7), py(30.9)); p.fill(BG, rx(x - 1.7), py(32), rx(x - 1), py(31.2)); p.fill(BG, rx(x + 1), py(32), rx(x + 1.7), py(31.2)); p.dot(BG, rx(x), py(34.6), 1.25); t(s, x, 34.6, 1.7); }); } }, { z: .15 * U });
  if (SB) rear(14.2, 130, 18.7, 151, 11); else { rear(26.6, 250, .3, 43.7, 10); if (FLX) rear(250, 453.4, .3, 43.7, 10); else rear(250, 453.4, .3, 43.7, 4); }
  const fanG = () => { const w = [15.5, 9.6].map(r => { const t = new T.TorusGeometry(r * U, .55 * U, 8, 56); t.translate(0, 0, 2.6 * U); return t; }), a = [45, 135, 225, 315], put = (g, d) => { g.rotateZ(d * Math.PI / 180); return g; };
    for (const d of a) for (const s of [-1.9, 1.9]) { const t = new T.CylinderGeometry(.5 * U, .5 * U, 18.6 * U, 6); t.translate(s * U, 12.6 * U, 3.4 * U); w.push(put(t, d)); }
    const bl = seq(0, 7, 1).map(i => { const P = seq(0, 5, 1).map(j => { const q = j * .13; return [Math.cos(q) * 18, Math.sin(q) * 18]; }).concat([[8 * Math.cos(.9), 8 * Math.sin(.9)], [8, 0]]).map(q => q.map(v => v * U)), g = k.plate(P, .2 * U, '#000', .001).geometry; return put(g.index ? g.toNonIndexed() : g, i * 360 / 7); });
    return [S(k.cyl(18.4 * U, .1 * U, hole, { seg: 56 })), { geo: join(bl), mat: pl('#1d1f21', 1.2), z: .1 * U }, S(k.cyl(8.6 * U, .6 * U, pl('#191a1c', 1.2))), { geo: join(w), mat: metal('#d3d6d8', .3), z: 0 }, ...a.flatMap(d => { const x = 22.6 * Math.cos(d * Math.PI / 180), y = 22.6 * Math.sin(d * Math.PI / 180); return [...at([S(k.ring(3.7 * U, 2.6 * U, 1 * U, metal('#d3d6d8', .3)))], x, y, 2.8), ...at(phil(3.1, 4.4), x, y)]; })]; };
  fixR('vent', [FP], fanG());
  const eth = () => [S(k.ring(11.3 * U, 10.2 * U, 2.6 * U, metal('#c3c6c7', .35))), S(k.ring(10.3 * U, 7.6 * U, 2.2 * U, dark)), S(k.cyl(7.8 * U, .4 * U, pl('#0a0a0b'))), S(k.box(11.6 * U, 7 * U, .5 * U, hole), null, .3 * U, 0, .6 * U), S(k.box(5 * U, 3 * U, .5 * U, hole), null, .3 * U, 0, -4.4 * U), pin(.32, seq(-3.85, 8, 1.1).map(x => [x, 3.2]), 1.2, brass, .7), ...[-1, 1].map(s => S(k.box(2 * U, 3.4 * U, 1.2 * U, chrome), null, 1.2 * U, s * 6.9 * U, 0)), ...tab(14.3), ...flange()];
  fixR('primary', [dn[0]], eth()); fixR('secondary', [dn[1]], eth());
  const led = c => [S(k.ring(1.45 * U, 1.1 * U, .2 * U, pl('#101113'))), S(k.cyl(1.2 * U, .8 * U, basic(c), { top: .9 * U }))]; fixR('linkled', LA.map(x => [x, ledY]), led(TEAL), { zoom: 2.4 }); fixR('gled', L1.map(x => [x, ledY]), led(AMB), { zoom: 2.4 });
  fixR('netport', [NP], [S(k.frame(16.4 * U, 13.4 * U, 1.3 * U, .4 * U, .9 * U, metal('#d6d8d8', .35))), S(k.box(14 * U, 11 * U, .2 * U, hole)), S(k.box(4.4 * U, 2.6 * U, .5 * U, metal('#5b5f61', .5)), null, .2 * U, -3 * U, -4.6 * U), S(k.box(4.4 * U, 2.6 * U, .5 * U, pl('#141517')), null, .2 * U, 3 * U, -4.6 * U), pin(.3, seq(-3.85, 8, 1.1).map(x => [x, 3.6]), .8, brass, .2)]);
  { const o = [[-14.8, 9.6], [-12, 11.4], [12, 11.4], [14.8, 9.6], [22.6, 4.8], [24.8, 0], [22.6, -4.8], [14.8, -9.2], [12, -11], [-12, -11], [-14.8, -9.2], [-22.6, -4.8], [-24.8, 0], [-22.6, 4.8]].map(q => q.map(v => v * U)), w = [[-13, 7.4], [-11, 9], [11, 9], [13, 7.4], [13, -2], [6.4, -8.8], [-6.4, -8.8], [-13, -2]].map(q => q.map(v => v * U));
    fixR('acin', [ACP], [S(k.plate(o, 2 * U, pl('#121314', 1.35), .5 * U)), S(k.rbox(29 * U, 21.6 * U, 4 * U, 2.4 * U, pl('#17181a', 1.35), .5 * U)), S(k.plate(w, 4.05 * U, hole, .001)), ...[[-7, 1.8], [7, 1.8], [0, -2.3]].map(([x, y]) => S(k.box(2 * U, 4 * U, .8 * U, metal('#d5d8d9', .3)), null, 4.05 * U, x * U, y * U)), ...at(phil(3, 1), -20, 0, 2), ...at(phil(3, 1), 20, 0, 2)]); }
  fixR('gscrew', [GS], [S(k.ring(5.2 * U, 4.8 * U, .1 * U, basic(WH))), ...phil(4.3, 1.8, '#3a3b3d')]);
  fixR(null, SB ? [[32.6, 85.7], [66.1, 89]] : [[31, 23.7], [165.9, 25.3], [448.5, 23.7]], phil(3, 1));
  if (FLX) {
    fixR(null, cross([268.7, 323.6, 364.6, 419.8], [14.9, 31.4]), phil(3.1, 1.2)); const gs = pl('#7fe08c', 1.35), GX = seq(-19.25, 12, 3.5);
    fixR('flex', [[296.3, 16.3], [392.2, 16.3], [296.3, 32.9], [392.2, 32.9]], [S(k.frame(43.8 * U, 7.6 * U, .8 * U, .2 * U, 2.4 * U, gs)), S(k.box(42.4 * U, 6.4 * U, .3 * U, pl('#0d2412'))), { geo: spread(k.box(.35 * U, 6.4 * U, 1.7 * U, '#000').geometry, seq(-17.5, 11, 3.5).map(x => [x * U, 0]), 0), mat: gs, z: 0 }, { geo: spread(k.box(1.5 * U, 1 * U, 2.4 * U, '#000').geometry, GX.map(x => [x * U, 2.9 * U]), 0), mat: gs, z: 0 }, pin(.45, GX.map(x => [x, -.4]), 1.8, brass, .3)], { zoom: 3.4 });
  }
  unsure(scene, 'underside', 0, -.3, 0, [0, -1, 0]);
}

Guide({ ...CONTENT, build });
}
