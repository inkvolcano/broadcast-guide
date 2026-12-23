/* Yamaha LS9-32 and LS9-16: 3D models and the Guide() call.
   Texts are in content.js, screens in screens.js. Shape and the place of every part on top measured from the vector drawings on
   page 279 of the LS9-16/32 Owner's Manual (top and side view to scale), the front from page 26.
   Rear panel, lettering and colors from Yamaha's product photos.
   X = mm from the centre, d = mm from the front edge, h = mm above the feet. */
{
let U = 1 / 96;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const M32 = model == 'ls32';
  U = 1 / (M32 ? 96 : 66);
  const T = k.T, scene = k.scene, lin = hex => new T.Color(hex).convertSRGBToLinear();
  scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55));
  const back = new T.DirectionalLight('#ffffff', .75); back.position.set(3, 5, -12); scene.add(back);

  /* ---- materials: colours sampled from the photos, GAIN fits them to the studio light ---- */
  const GAIN = .33, pm = {}, G = 1.25;
  const pl = (hex, g = 1) => pm[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g) });
  const metal = (hex, r = .3, m = .9) => pm[hex + r + m] ??= new T.MeshStandardMaterial({ color: lin(hex).multiplyScalar(.5), roughness: r, metalness: m });
  const redraw = []; document.fonts?.load?.('600 44px "Barlow Semi Condensed"').then(() => redraw.forEach(f => f()));
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); const g = c.getContext('2d'), run = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); }; run(); const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; redraw.push(() => { run(); t.needsUpdate = true; }); return t; };
  const printed = (map, g = 1) => new T.MeshLambertMaterial({ map, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * g), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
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
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }  const st0 = s => s && s.scr ? s : LS.start(model), lamps = [], live = f => { lamps.push(f); f(st0()); }; k.screens.push(s => lamps.forEach(f => f(st0(s))));
  const stl = (hex, spec = '#1c1c1c', sh = 24, g = 1) => new T.MeshPhongMaterial({ color: lin(hex).multiplyScalar(GAIN * g), specular: spec, shininess: sh, side: T.DoubleSide });
  const screw = (r, mat = '#6d7072') => [S(k.cyl(r * U, .7 * U, metal(mat, .4))), S(k.box(r * 1.1 * U, r * .3 * U, .1 * U, pl('#08090a')), null, .7 * U), S(k.box(r * .3 * U, r * 1.1 * U, .1 * U, pl('#08090a')), null, .7 * U)];
  const W1 = '#e8eaeb', LN = '#e2e4e6', DK = '#191c23', CHK = '#3b3e3e', REARC = '#2b3238', HOOD = '#40433f';
  const IN = M32 ? 417 : 215, HW = IN + 25, OX = M32 ? 147.7 : 0, MID = 247, yOf = h => h * U, zOf = d => (MID - d) * U;

  /* ================= cross-section [d, h], from the side view on page 279 ================= */
  const NOSE = [[0, 66], [.4, 72], [1.6, 79], [5.2, 86.4], [9, 89.4], [15.7, 91.6]], BEND = [200.2, 100.6], HB = [308.8, 122.2], HTOP = [446.7, 218.3], REARTOP = [485.7, 156.7];
  const ext = (pts, mat, x0, x1) => { const m = k.plate(pts.map(([d, h]) => [-(MID - d) * U, yOf(h)]), (x1 - x0) * U, mat, 0), g = m.geometry; g.rotateY(Math.PI / 2); g.computeBoundingBox(); g.translate((x0 + x1) / 2 * U - (g.boundingBox.min.x + g.boundingBox.max.x) / 2, 0, 0); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const flat = (hex, g = 1) => new T.MeshLambertMaterial({ color: lin(hex).multiplyScalar(GAIN * g), side: T.DoubleSide }), deckM = flat(DK), rearM = flat(REARC, 3), hoodM = stl('#33363a', '#101112', 18), chkM = flat(CHK, 1.45);
  ext([...NOSE, BEND, REARTOP, [488.5, 154.6], [490, 151], [490, 60], [27.2, 60], [27.2, 66]], deckM, -IN, IN);
  ext([[27.2, 60.4], [490, 60.4], [490, 15], [488, 13.2], [40, 13.2], [27.2, 20.9]], rearM, -IN + .01, IN - .01);
  /* raised part with the display */
  const HX0 = OX - 200.2, HX1 = OX + 200.2;
  ext([HB, HTOP, [449, 220.3], [452.6, 220.6], [465, 202.4], [465.5, 200.6], [448, 149.2]], hoodM, HX0, HX1);
  /* cheeks: a 25 mm band along the edge; below it the outside runs inwards to the case */
  { const lerp = (P, d) => { for (let i = 1; i < P.length; i++) if (d <= P[i][0]) { const [a, b] = P[i - 1], [c, e] = P[i]; return b + (e - b) * (d - a) / (c - a || 1); } return P[P.length - 1][1]; };
    const TOPL = [...NOSE, BEND, REARTOP], BAND = [[0, 65], [27, 66.5], [200, 75.9], [489.4, 131.6]], tw = d => d < 166 ? 25 - 6.3 * ((166 - d) / 166) ** 1.3 : 25;
    const D = [0, .4, 1.6, 5.2, 9, 15.7, 27, 60, 100, 133, 166, 200.2, 240, 300, 360, 420, 460, 485.7], N = 9;
    const ring = (d, end) => { const w = tw(d), t = lerp(TOPL, d) + .8, b = Math.min(t, Math.max(66, lerp(BAND, d))), P = [[0, t], [w - 1.6, t], [w - .4, t - .5], [w, t - 1.8], [w, Math.min(t - 1.9, b)]]; for (let i = 1; i <= N; i++) { const q = i / N; P.push([w - (w - 3) * (b - 66 > 1 ? q ** 2.1 : q * .02), b + (66 - b) * q]); } P.push([0, 66]); return P.map(([x, h]) => [x, h, end ? 489.5 + (134.4 - h) * .057 - (h > 154 ? (h - 154) * .9 : 0) : d]); };
    const R = [...D.map(d => ring(d)), ring(485.7, true)], M = R[0].length;
    for (const s of [-1, 1]) { const pos = [], ix = []; const quad = (a, b, c, d) => { const o = pos.length / 3; for (const [x, h, e] of s > 0 ? [a, b, c, d] : [b, a, d, c]) pos.push(s * (IN + x) * U, yOf(h), zOf(e)); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
      for (let i = 1; i < R.length; i++) for (let j = 0; j < M; j++) { const n = (j + 1) % M; quad(R[i - 1][j], R[i - 1][n], R[i][n], R[i][j]); }
      const last = R[R.length - 1]; for (let j = 1; j < M - 1; j++) quad([0, 66, last[M - 1][2]], last[j], last[j + 1], last[j + 1]);
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, chkM); m.castShadow = m.receiveShadow = true; scene.add(m);
      const F = (d, h, x) => { const q = k.group(scene, s * x * U, yOf(h), zOf(d)); q.rotation.y = s * Math.PI / 2; return q; };
      for (const [d, h] of [[476, 142.1], [315.1, 110.7], [161.2, 86.4], [13.9, 78.7]]) { const q = F(d, h, IN + tw(d)); q.add(k.cyl(6.6 * U, .2 * U, pl('#17191a'))); q.children[0].position.z = .15 * U; for (const l of screw(4.2, '#2c2e30')) { const n = new T.Mesh(l.geo, l.mat); n.position.z = l.z + .3 * U; q.add(n); } }
      for (const [d, h] of [[475.3, 19.2], [263.6, 60.2], [263.6, 19.2], [54, 19.2], [33.1, 49.8]]) { const q = F(d, h, IN); for (const l of screw(3.3, '#2c2e30')) { const n = new T.Mesh(l.geo, l.mat); n.position.z = l.z; q.add(n); } } } }
  for (const s of [-1, 1]) for (const d of [96, 447]) k.put(k.face(scene, 'bottom', s * (M32 ? 392 : 193) * U, yOf(13.2), zOf(d)), k.cyl(14.8 * U, 13.2 * U, pl('#0b0c0d')), 0, 0, 0);

  /* three flat faces on top; s = mm along the face from its front edge, found from the depth in the top view */
  const zone = ([d0, h0], [d1, h1]) => { const a = Math.atan2(h1 - h0, d1 - d0), g = k.group(scene, 0, yOf(h0), zOf(d0)); g.rotation.x = -(Math.PI / 2 - a); return { g, len: Math.hypot(d1 - d0, h1 - h0), s: d => (d - d0) / Math.cos(a) }; };
  const ZA = zone(NOSE[5], BEND), ZB = zone(BEND, REARTOP), ZH = zone(HB, HTOP);
  /* y of the LS9-16 top view drawing to depth; x of the same drawing to X on the raised part */
  const dy = y => (1458 - y) / 2.872, ay = y => ZA.s(dy(y)), by = y => ZB.s(dy(y)), hy = y => ZH.s(dy(y)), hx = x => (x - 716) / 2.872 + OX;
  const STR = M32 ? Array.from({ length: 32 }, (_, i) => (i < 16 ? -384.1 : -45.1 - 16 * 21) + i * 21) : Array.from({ length: 16 }, (_, i) => -192.6 + i * 21);
  const XS = STR[STR.length - 1] + 26.1, STX = Array.from({ length: M32 ? 4 : 2 }, (_, i) => XS + 23.6 + i * 21), UX = [STX[0], STX[1]], ALL = [...STR, XS, ...STX], n0 = STR.length;
  const PZ = .3, put = (z, id, pts, layers, o = {}) => many(z.g, id, pts, layers, { ...o, z: (o.z ?? PZ) * U });

  /* key cap with a small lamp behind the top edge */
  const LED = { green: '#58d432', orange: '#ff8a3a', red: '#ff3b30' };
  const key = (z, id, pts, w, h, capc, led, lit, o = {}) => { const [x0, y0] = pts[0], g = new T.Group(), n = pts.length, M4 = new T.Matrix4(), caps = [].concat(capc);
    put(z, null, pts, [S(k.rbox((w + 1.2) * U, (h + 1.2) * U, .5 * U, .8 * U, pl('#050607'), .001))]);
    const inst = (geo, mat, z) => { const m = new T.InstancedMesh(geo, mat, n); pts.forEach(([x, y], i) => { M4.makeTranslation((x - x0) * U, (y - y0) * U, z * U); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(1, 1, 1)); }); g.add(m); return m; };
    const c = inst(k.rbox(w * U, h * U, 3.2 * U, .7 * U, '#fff', .5 * U).geometry, new T.MeshPhongMaterial({ specular: '#060606', shininess: 20, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * .74) }), 0); pts.forEach((_, i) => c.setColorAt(i, lin(caps[i % caps.length]))); c.instanceColor.needsUpdate = true; c.castShadow = true;
    if (led) { const l = inst(k.box(Math.min(5, w * .42) * U, 1.7 * U, .2 * U, '#fff').geometry, new T.MeshBasicMaterial({ toneMapped: false }), 3.2); l.position.y = h * .27 * U; l.userData.ink = 1; live(s => { pts.forEach((_, i) => { const on = lit && lit(i, s), q = led[0] == '#' ? led : LED[Array.isArray(led) ? led[i] : led]; l.setColorAt(i, on ? lin(q) : lin(caps[i % caps.length]).multiplyScalar(.45)); }); l.instanceColor.needsUpdate = true; }); }
    k.put(z.g, g, x0 * U, y0 * U, PZ * U); k.part(id, g, { zoom: 3, press: 1, ...o }); };
  /* knobs: silver or lit collar, ribbed black body, colored top */
  const enc = (col, top, body = '#17181a', r = 6.3, h = 16.5) => [S(lathe([[0, 0], [r, 0], [r, 2.4], [r - .7, 3.2], [0, 3.2]], pl(col, 1.1))), scal2(r * .86, r * .66, 3, h, 14, .5, pl(body, 1.3)), S(k.cyl(r * .5 * U, .7 * U, pl(top, 1.15)), null, h * U)];
  const scal2 = (r0, r1, h0, h1, n, a, mat) => { const m = k.plate(scal(r0, n, a), (h1 - h0) * U, mat, .4 * U), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / ((h1 - h0) * U), s = 1 + (r1 / r0 - 1) * t; p.setX(i, p.getX(i) * s); p.setY(i, p.getY(i) * s); } m.geometry.computeVertexNormals(); return S(m, null, h0 * U); };
  /* fader cap: hollow in the middle, ribbed across, right side cut in */
  const cap = hex => { const n = 26, L = 24.4, P = []; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, y = t * L / 2, z = 5.6 + 6 * Math.min(1, Math.abs(t) ** 1.8 * 1.15) - (Math.abs(t) > .93 ? (Math.abs(t) - .93) * 28 : 0); P.push([y, z + (i % 2 ? .32 : -.32)]); }
    const g = k.plate([[-L / 2, 1.4], ...P, [L / 2, 1.4]].reverse().map(([a, b]) => [a * U, b * U]), 11.5 * U, stl(hex), .01 * U).geometry.toNonIndexed(); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); g.computeBoundingBox(); const q = g.boundingBox; g.translate(-(q.min.x + q.max.x) / 2, -(q.min.y + q.max.y) / 2, 1.4 * U - q.min.z); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getX(i) > 0) p.setX(i, p.getX(i) - 1.9 * U * Math.max(0, Math.cos(p.getY(i) / U * Math.PI / 17))); g.computeVertexNormals(); return [S(k.box(2 * U, 5 * U, 4 * U, pl('#111'))), { geo: g, mat: stl(hex, '#0c0c0c', 20) }]; };
  /* ================= connectors ================= */
  const nk = metal('#a9acae', .35, .85), bk = pl('#4b4744', 1.1), dots = (r, L, z) => ({ geo: join(L.map(([x, y]) => { const q = k.cyl(r * U, 1 * U, '#000', { seg: 10 }); q.geometry.translate(x * U, y * U, z * U); return q.geometry; })) });
  const flangeScr = (x, y) => [S(k.cyl(2 * U, .8 * U, metal('#6a6d6f', .4)), null, 1.4 * U, x * U, y * U), S(k.cyl(2 * U, .8 * U, metal('#6a6d6f', .4)), null, 1.4 * U, -x * U, -y * U)];
  const xlrF = () => [S(k.ring(10.5 * U, 9 * U, 2.8 * U, bk)), S(k.cyl(9.1 * U, 1.4 * U, pl('#060607', 1.2))), S(k.cyl(7.6 * U, 2.2 * U, pl('#232425', 1.3))), { ...dots(1.3, [[-3.6, 1.8], [3.6, 1.8], [0, -4]], 1.6), mat: pl('#000000') }, S(k.rbox(8.4 * U, 4.4 * U, 3 * U, 1.6 * U, metal('#bdb8ac', .3), .4 * U), null, 0, 0, 11.4 * U), ...flangeScr(-9.6, 9.6)];
  const xlrMl = () => [S(k.ring(10.5 * U, 9.4 * U, 3 * U, bk)), S(k.cyl(9.5 * U, .4 * U, pl('#050505'))), { ...dots(1.2, [[-3.6, 1.8], [3.6, 1.8], [0, -4]], 1.4), mat: metal('#d8a94e', .3) }, ...flangeScr(-9.6, 9.6)];
  const lampX = () => [S(k.ring(10 * U, 8.4 * U, 2.6 * U, nk)), S(k.cyl(8.5 * U, 1.6 * U, pl('#3a3c3e', 1.2))), { ...dots(1.2, [[-4, 2.4], [4, 2.4], [-2.2, -3.2], [2.2, -3.2]], .9), mat: pl('#000000') }, S(k.rbox(8 * U, 4.4 * U, 2.4 * U, 1.6 * U, metal('#cfd2d3', .3), .4 * U), null, 0, 0, -12 * U), ...flangeScr(-9.6, 9.6)];
  const din = () => [S(k.ring(8.4 * U, 7 * U, 1.4 * U, pl('#4b4744', 1.1))), S(k.cyl(7.1 * U, .5 * U, pl('#26282a', 1.2))), { ...dots(.9, [0, 45, 90, 135, 180].map(a => [4.4 * Math.cos(a * Math.PI / 180), -4.4 * Math.sin(a * Math.PI / 180)]), 0), mat: pl('#000000') }, S(k.box(3 * U, 2 * U, .8 * U, pl('#000000')), null, 0, 0, 5.6 * U)];
  const bnc = () => [S(k.cyl(7 * U, 1.2 * U, nk, { seg: 6 })), S(k.ring(5 * U, 3.9 * U, 9 * U, metal('#c9cccd', .3))), S(k.cyl(2.2 * U, 6 * U, pl('#f0f0ee'))), S(k.cyl(.8 * U, 7 * U, metal('#d8a94e', .3))), S(k.box(12.6 * U, 1.8 * U, 1.8 * U, metal('#c9cccd', .3)), null, 5 * U)];
  const iec = () => { const w = [[-11, 5], [-7.5, 8.2], [7.5, 8.2], [11, 5], [11, -8.2], [-11, -8.2]].reverse(); return [S(k.rbox(31.5 * U, 23.4 * U, 2 * U, 3 * U, pl('#4a4f53', 1.1), .5 * U)), S(k.plate(w.map(p => p.map(v => v * U)), 2.3 * U, pl('#050506'), .1 * U)), ...[[0, 3.4], [-6, -2.6], [6, -2.6]].map(([x, y]) => S(k.box(1.8 * U, 5 * U, 1.2 * U, metal('#cfd2d3', .3)), null, 2 * U, x * U, y * U))]; };
  const fanG = R0 => { const bars = [45, 135].flatMap(a => [-1.6, 1.6].map(o => { const q = k.box(R0 * 2.5 * U, .9 * U, .9 * U, '#000').geometry.clone(); q.translate(0, o * U, 0); q.rotateZ(a * Math.PI / 180); return q; })); return [S(k.plate(Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * Math.PI / 4, r = R0 * 1.06; return [Math.sign(Math.cos(a)) * (i % 4 == 0 || i % 4 == 3 ? R0 : R0 * .8) * U, Math.sign(Math.sin(a)) * (i % 4 == 0 || i % 4 == 3 ? R0 * .8 : R0) * U]; }), .3 * U, pl('#0a0908'), 0)), ...[1, .86, .72, .58, .44, .3, .16].map(f => S(k.ring((R0 * f + .6) * U, (R0 * f - .6) * U, 1 * U, metal('#d3d6d8', .3)), null, 2.2 * U)), { geo: join(bars), mat: metal('#d3d6d8', .3), z: 3 * U }, S(k.cyl(R0 * .2 * U, 3.4 * U, metal('#e4e6e7', .3))), S(k.cyl(R0 * .08 * U, 3.8 * U, pl('#17181a'))), ...[45, 135, 225, 315].map(a => S(k.cyl(4 * U, 3.6 * U, pl('#4a4d4f', 1.2)), null, 0, R0 * 1.24 * Math.cos(a * Math.PI / 180) * U, R0 * 1.24 * Math.sin(a * Math.PI / 180) * U))]; };
  const slotPlate = (w, h, v) => [S(k.rbox(w * U, h * U, 1 * U, .6 * U, pl('#0d0b0a', 1.1), .1 * U)), ...[-1, 1].map(s => S(k.cyl(2.8 * U, 1.8 * U, metal('#77797b', .4)), null, 0, v ? 0 : s * (w / 2 - 5) * U, v ? s * (h / 2 - 5) * U : 0))];
  /* ================= printed top: front deck, upper deck, raised part ================= */
  const TICK = [['10', 577], ['', 587.5], ['5', 598], ['0', 617.5], ['5', 637], ['', 646.5], ['10', 656], ['', 666], ['20', 675.5], ['', 685], ['30', 694.5], ['', 704], ['40', 714], ['50', 723], ['60', 732], ['∞', 740]].map(([l, p]) => [l, 950 + (p - 566) * 1.719]);
  const half = M32 ? [[-IN, 0], [0, IN]] : [[-IN, IN]], PPM = M32 ? 7 : 8;
  const L16 = i => M32 ? [String(i + 1), String(i + 33), i < 16 ? 'MIX' + (i + 1) : i < 24 ? 'MTRX' + (i - 15) : i == 31 ? 'MONO' : ''] : [String(i + 1), String(i + 17), 'MIX' + (i + 1)];
  const seps = [...STR.slice(1).map((x, i) => (x + STR[i]) / 2)], sL = XS - 13.1, sR = XS + 13.1, eL = STR[0] - 10.5, eR = STX[STX.length - 1] + 10.5;
  half.forEach(([a, b], hi) => {
    sheet(ZA.g, a, 0, b, ZA.len, PPM, p => { p.fill(DK, a - 1, -1, b + 1, 300); const t = (s, x, y, h = 2.9, c = W1, al) => p.text(s, x, ay(y), h, c, al), v0 = ay(1345), v1 = ay(912);
      p.line('#6b6e72', .5, [a, ay(1424)], [b, ay(1424)]);
      const bar = (x0, x1, y0, y1) => p.fill('#ccd1d6', x0 + .4, ay(y1), x1 - .4, ay(y0)); [[eL, sL], [sL, sR], [sR, eR]].forEach(([q, r]) => bar(q, r, 912, 932)); bar(eL, sL - .4, 1297, 1316);
      seps.forEach(x => { p.line(LN, .45, [x, v0], [x, ay(1297)]); p.line('#50545a', .45, [x, ay(1316)], [x, ay(1297)]); p.line(LN, .45, [x, ay(1297)], [x, ay(932)]); p.line('#50545a', .45, [x, ay(932)], [x, v1]); }); [sL, sR].forEach(x => p.line(LN, .9, [x, v0], [x, v1]));
      [...STR, XS].forEach((x, i) => { p.fill('#020203', x - 1.5, ay(1273), x + 1.5, ay(948)); TICK.forEach(([l, y]) => { p.line(LN, l ? .5 : .3, [x - 7.4, ay(y)], [x - 2.2, ay(y)]); if (l) { p.line(LN, .5, [x + 2, ay(y)], [x + 3.6, ay(y)]); t(l, x + 4.2, y, 2.3, W1, 'left'); } }); for (const [y0, y1] of [[TICK[2][1], TICK[3][1]], [TICK[3][1], TICK[4][1]]]) for (let j = 1; j < 5; j++) { const y = y0 + (y1 - y0) * j / 5; p.line(LN, .3, [x - 6.4, ay(y)], [x - 3, ay(y)]); }
        if (i < n0) { const [q, r, m] = L16(i); t(q, x, 1306.5, 2.9, '#15171b'); t(r, x, 1322, 2.5); t(m, x, 1338, 2.4); } else { t('STEREO', x, 1311, 3.4); t('MASTER', x, 1335, 2.6); } });
      STX.forEach((x, i) => { if (i) p.line(LN, .45, [x - 10.5, ay(1010)], [x - 10.5, ay(932)]); const y = 988; if (M32) { bar(x - 9.4, x + 9.4, y - 7, y + 7); t('ST IN ' + (i + 1), x, y, 2.6, '#15171b'); } else { bar(x - 9.8, x + 9.8, y - 7, y + 7); t('ST IN ' + (i + 1), x, y, 2.6, '#15171b'); t('ST IN ' + (i + 3), x, y + 16, 2.6); } });
      t('USER DEFINED KEYS', (UX[0] + UX[1]) / 2, M32 ? 1017 : 1021, 2.5); for (let r = 0; r < 6; r++) UX.forEach((x, c) => t(String(r * 2 + c + 1), x, 1045 + r * 51.7 + 21, 2.6)); }, { z: .02 * U });
    sheet(ZB.g, a, 0, b, ZB.len, PPM - 1.5, p => { p.fill(DK, a - 1, -1, b + 1, 400); const t = (s, x, y, h = 2.9) => p.text(s, x, by(y), h, W1), v0 = by(870), v1 = by(588);
      seps.forEach(x => p.line(LN, .45, [x, v0], [x, v1])); [sL, sR].forEach(x => p.line(LN, .9, [x, v0], [x, v1])); STX.slice(1).forEach(x => p.line(LN, .45, [x - 10.5, v0], [x - 10.5, v1]));
      ALL.forEach((x, i) => { t(i < n0 ? String(i + 1) : i == n0 ? 'STEREO' : 'ST IN ' + (i - n0), x, 597, i < n0 ? 3.3 : i == n0 ? 3.4 : 2.7); t('SEL', x, 667, 2.6); t('CUE', x, 721, 2.6); t('ON', x, 865, 2.6); if (i != n0) ['OVER', '-6', '-12', '-18', '-30', '-60'].forEach((l, j) => p.text(l, x + 4.1, by(737 + j * 12.6), 2, W1, 'left')); });
      const slots = (x0, n) => { for (let i = 0; i < n; i++) { const x = x0 + i * 5; p.fill('#020303', x - 1, ZB.s(459), x + 1, ZB.s(474.6)); p.line('#3a3e45', .25, [x + 1.1, ZB.s(459)], [x + 1.1, ZB.s(474.6)]); } }; slots(hx(163), 79); if (M32) slots(-392, 60); }, { z: .02 * U }); });
  const BX = [hx(388), hx(917)], BY = [hy(483), hy(213)];
  sheet(ZH.g, HX0 + .2, .2, HX1 - .2, ZH.len - .2, 9, p => { const g = p.g; { const f = g.createLinearGradient(0, 0, 0, ZH.len); f.addColorStop(0, '#505350'); f.addColorStop(1, '#363938'); g.fillStyle = f; g.fillRect(-1, -1, 500, 300); }
    const t = (s, x, y, h = 2.7, c = W1, al) => p.text(s, hx(x), hy(y), h, c, al), bx = (x0, y0, x1, y1, title, w) => { p.round('#24416b', hx(x0), hy(y1), hx(x1), hy(y0), 1.2); p.box('#a9bfdc', hx(x0), hy(y1), hx(x1), hy(y0), 1.2, .5); if (title) { p.fill('#24416b', hx(x0) + 2, hy(y0) - .8, hx(x0) + 2 + w, hy(y0) + .8); p.text(title, hx(x0) + 2.6, hy(y0), 2.5, W1, 'left'); } };
    t('DISPLAY ACCESS', 211, 214, 3); [['SCENE', 188, 258], ['MEMORY', 188, 267], ['MONITOR', 234, 258], ['SETUP', 188, 305], ['CHANNEL', 234, 305], ['JOB', 234, 314], ['RECORDER', 188, 352], ['METER', 234, 352], ['1-4', 188, 399], ['5-8', 234, 399], ['RACK', 211, 407]].forEach(([s, x, y]) => t(s, x, y, 2.35)); p.line(W1, .35, [hx(182), hy(407)], [hx(196), hy(407)]); p.line(W1, .35, [hx(226), hy(407)], [hx(240), hy(407)]);
    t('LAYER', 211, 455, 3); (M32 ? ['1-32', '33-64'] : ['1-16', '17-32']).forEach((s, i) => t(s, 188 + i * 46, 495, 2.4)); t('MASTER', 188, 534, 2.4); t('CUSTOM', 234, 534, 2.35); t('FADER', 234, 542, 2.35);
    bx(279, 213, 372, 546, 'MIX/MATRIX', 20); for (let i = 0; i < 16; i++) t(String(i + 1), i % 2 ? 347 : 304, 239 + (i >> 1) * 39.5 + 19.5, 2.4); p.line('#a9bfdc', .5, [hx(285), hy(380)], [hx(366), hy(380)]);
    bx(936, 217, 1002, 270, 'HA GAIN', 13); bx(936, 274, 1002, 325, 'PAN', 7); bx(936, 329, 1002, 379, 'SELECTED', 14.4); p.text('SEND', hx(936) + 2.6, hy(337), 2.5, W1, 'left'); bx(1006, 217, 1075, 297, 'DYNAMICS 1', 17.6); t('THRESHOLD', 1041, 229, 2.3); bx(1006, 301, 1075, 379, 'DYNAMICS 2', 17.6); t('THRESHOLD', 1041, 313, 2.3); bx(933, 384, 1070, 549, 'EQ', 5.4);
    t('Q', 953, 411, 2.6); t('FREQUENCY', 970, 487, 2.4); t('GAIN', 950, 521, 2.4); ['HIGH', 'HIGH MID', 'LOW MID', 'LOW'].forEach((s, i) => t(s, 1041, 402 + i * 39.4 + 18.5, 2.3));
    p.round('#b9bbb9', hx(880), hy(545), hx(917), hy(502), .5); t('HOME', 898, 540, 2.5, '#1b1d1d'); t('CUE', 845, 502.5, 2.1); t('CLEAR', 845, 540, 2.4);
    t('DEC', 1118, 312, 2.4); t('INC', 1239, 312, 2.4); t('ENTER', 1107, 541, 2.4); t('DIGITAL MIXING CONSOLE', 1156, 220, 2.6); g.save(); g.fillStyle = W1; g.font = '600 9.4px "Times New Roman",Georgia,serif'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText('LS9', hx(1262) - p.x0, p.y1 - hy(226)); g.font = '600 5.4px "Times New Roman",Georgia,serif'; g.textAlign = 'left'; g.fillText(M32 ? '-32' : '-16', hx(1262) - p.x0 + .3, p.y1 - hy(227)); g.restore();
    { const X = hx(1278), Y = hy(268); p.dot(W1, X - 4, Y, .9); p.line(W1, .4, [X - 4, Y], [X + 4, Y]); p.line(W1, .4, [X - 2, Y], [X, Y + 1.9], [X + 2, Y + 1.9]); p.line(W1, .4, [X - 1, Y], [X + 1, Y - 1.9], [X + 2.6, Y - 1.9]); p.fill(W1, X + 1.8, Y + 1.3, X + 3, Y + 2.5); p.dot(W1, X + 2.8, Y - 1.9, .6); }
    const tri = (x, y, a) => { g.save(); g.translate(hx(x) - p.x0, p.y1 - hy(y)); g.rotate(a); g.fillStyle = W1; g.beginPath(); g.moveTo(-1.5, 0); g.lineTo(1.3, -1); g.lineTo(1.3, 1); g.fill(); g.restore(); }; tri(1150, 347, 0); tri(1208, 347, Math.PI); tri(1179, 343, Math.PI / 2); tri(1179, 351, -Math.PI / 2); }, { z: .02 * U });
  /* sloping vent strip on top of the raised part */
  { const g = k.group(scene, 0, yOf(202.4), zOf(465)), a = Math.atan2(18.2, 12.4), L = Math.hypot(18.2, 12.4); g.rotation.order = 'YXZ'; g.rotation.set(-(Math.PI / 2 - a), Math.PI, 0); const c = OX;
    sheet(g, -HX1 + .2, .5, -HX0 - .2, L - .5, 9, p => { p.fill('#4a4f55', -900, -1, 900, 30); for (const x0 of [190, 740]) for (let i = 0; i < 36; i++) p.fill('#030404', -hx(x0 + i * 14.4) - 1, L * .27, -hx(x0 + i * 14.4) + 1, L * .74); }, { z: .03 * U }); many(g, null, [168, 716, 1265].map(x => [-hx(x), L * .5]), screw(3.3), { z: .1 * U }); }

  /* ================= keys, knobs and faders ================= */
  const chAt = (i, s) => { const l = s.layer || 0; if (i == n0) return null; if (i > n0) return null; if (l == 3) return null; if (l == 2) return i < 16 ? { k: 'mix', n: i + 1 } : M32 && i < 24 ? { k: 'mt', n: i - 15 } : null; return { k: 'in', n: i + 1 + l * n0 }; }, idOf = c => c && c.k + c.n;
  const ROW = y => ALL.map(x => [x, by(y)]), K = { sel: '#2f5688', cue: '#a9acb6', on: '#eceff0' };
  const isOn = (i, s) => { const c = chAt(i, s), v = c && s.on[idOf(c) + '/on']; return v !== false; };
  const three = (id, y, col, led, lit) => { const P = ROW(y), pick = (a, b) => P.slice(a, b), w = 15.2, h = 10.6; key(ZB, id, pick(0, n0), w, h, col, led, lit); key(ZB, 'st' + id, [P[n0]], w, h, col, led, (i, s) => lit(n0, s)); key(ZB, 'in' + id, pick(n0 + 1), w, h, col, led, (i, s) => lit(n0 + 1 + i, s)); };
  three('selkey', 644, K.sel, 'green', (i, s) => { const c = chAt(i, s); return !!c && idOf(c) == idOf(s.ch); }); three('cuekey', 697, K.cue, 'orange', (i, s) => { const c = chAt(i, s); return !!c && s.cue == idOf(c); }); three('onkey', 839, K.on, 'orange', isOn);
  const seg = c => [S(k.box(6.6 * U, 2.7 * U, .6 * U, pl(c, 1.1)))]; ['#5d2a26', '#5e3f2c', '#5e3f2c', '#5e3f2c', '#334b24', '#334b24'].forEach((c, j) => put(ZB, 'chmeter', ALL.filter((_, i) => i != n0).map(x => [x, by(737 + j * 12.6)]), seg(c), { zoom: 3, press: 0 }));
  put(ZA, 'fader', STR.map(x => [x, ay(1111)]), cap('#c6c8ca'), { zoom: 3, press: 0 }); put(ZA, 'mfader', [[XS, ay(1111)]], cap('#b8332f'), { zoom: 3, press: 0 });
  put(ZA, 'stknob', STX.map(x => [x, ay(958)]), enc('#b9bcbe', '#f0f2f2', '#c4c7c8', 6.1, 15), { zoom: 3, press: 0, turn: 1 });
  key(ZA, 'udkeys', Array.from({ length: 12 }, (_, i) => [UX[i % 2], ay(1045 + (i >> 1) * 51.7)]), 9.8, 9.4, K.on, 'orange');
  const G2 = (xs, ys) => ys.flatMap(y => xs.map(x => [hx(x), hy(y)])), inO = (n, s) => LS.ORDER[n].includes(s.scr) || (s.hist || []).slice(-1).some(h => LS.ORDER[n].includes(h) && !LS.scr[s.scr].hd);
  key(ZH, 'dispkeys', G2([188, 234], [239, 286, 333, 380]), 9.8, 9.8, '#8f9190', 'orange', (i, s) => s.scr == '191' ? i > 5 : inO(['scene', 'mon', 'setup', 'job', 'rec', 'met', 'r14', 'r58'][i], s));
  key(ZH, 'layerkeys', G2([188, 234], [476, 515]), 9.8, 9.8, K.on, ['green', 'green', 'orange', 'orange'], (i, s) => (s.layer || 0) == i);
  key(ZH, 'mixkeys', G2([304, 347], Array.from({ length: 8 }, (_, i) => 239 + i * 39.45)), 9.8, 9.8, ['#a34a47', '#a34a47', '#a34a47', '#a34a47', '#2a4f86', '#2a4f86', '#2a4f86', '#2a4f86', '#79b7e3', '#79b7e3', '#79b7e3', '#79b7e3', '#7d6790', '#7d6790', '#7d6790', '#7d6790'], 'green', (i, s) => { const t = s.sel != null && LS.spec[s.scr].it[s.sel]; return !!t && new RegExp('^(To|From) (MIX|MATRIX) ' + (i + 1) + '$').test(t[4]); });
  key(ZH, 'bandkeys', G2([1041], [402, 441, 481, 520]), 9.8, 9.8, '#8f9190', 'green', (i, s) => (s.band ?? 3) == 3 - i);
  key(ZH, 'cueclear', G2([845], [520]), 9.8, 9.8, '#8f9190', null); key(ZH, 'home', G2([898], [520]), 9.8, 9.8, K.on, 'orange', (i, s) => /^(001|064|071)$/.test(s.scr));
  key(ZH, 'decinc', G2([1118, 1239], [291]), 15, 11, '#191b1d', null); key(ZH, 'cursorkeys', [[1118, 347], [1239, 347], [1179, 326], [1179, 368]].map(([x, y]) => [hx(x), hy(y)]), 15, 11, '#191b1d', null); key(ZH, 'enter', G2([1107], [520]), 15, 11, '#191b1d', null);
  { const g = new T.Group(), m = new T.Mesh(k.cyl(1.6 * U, .8 * U, '#fff').geometry, new T.MeshBasicMaterial({ toneMapped: false })); g.add(m); k.put(ZH.g, g, hx(845) * U, hy(493) * U, PZ * U); k.part('cueled', g, { zoom: 4, press: 0 }); live(s => m.material.color.copy(lin(s.cue ? '#ff3b30' : '#4a1c1a'))); }
  const o = { zoom: 3, press: 0, turn: 1 }, kn = (id, L, l, q = o) => put(ZH, id, L.map(([x, y]) => [hx(x), hy(y)]), l, q);
  kn('gainknob', [[970, 248]], enc('#e9ebeb', '#f0f2f2')); kn('panknob', [[970, 302]], enc('#d98a85', '#dd8f8a')); kn('sendknob', [[970, 356]], enc('#a9acac', '#c5c8c8')); kn('dynknobs', [[1041, 274], [1041, 356]], enc('#a9acac', '#c5c8c8'));
  for (const [id, x, y] of [['eqq', 983, 410], ['eqfreq', 958, 466], ['eqgain', 983, 521]]) kn(id, [[x, y]], enc('#5f95c0', '#76aad2', '#5f95c0'), { ...o, press: 1 });
  { const N = 100, rim = join(Array.from({ length: N }, (_, i) => { const a = i / N * Math.PI * 2, q = k.box(3 * U, .7 * U, .5 * U, '#000').geometry.toNonIndexed(); q.translate(22 * U, 0, 0); q.rotateZ(a); return q; })); put(ZH, 'dial', [[hx(1196), hy(451)]], [S(lathe([[0, 0], [24.4, 0], [24.4, 5], [23.6, 7.4], [20.6, 8.6], [20, 8], [0, 8]], pl('#1a1c1e', 1.2), 64)), { geo: rim, mat: pl('#5c6062', 1.1), z: 7.6 * U }, S(k.cyl(6 * U, .3 * U, pl('#0b0c0d')), null, 8 * U, 7.4 * U, 10.6 * U)], { zoom: 3, press: 0, turn: 1 }); }
  /* display window with the stereo meter */
  { const w = BX[1] - BX[0], h = BY[1] - BY[0], g = new T.Group(), top = h / 2, cx = (BX[0] + BX[1]) / 2; g.add(k.rbox(w * U, h * U, 1.4 * U, 2.4 * U, pl('#0d1216', 1.1), .3 * U)); k.put(ZH.g, g, cx * U, (BY[0] + BY[1]) / 2 * U, PZ * U); k.part('meter', g, { zoom: 3.2, press: 0 });
    const mx = x => hx(x) - cx, my = y => hy(y) - (BY[0] + BY[1]) / 2;
    sheet(g, -w / 2 + 2, -h / 2 + 2, w / 2 - 2, h / 2 - 2, 9, p => { p.fill('#0b0f13', -200, -200, 200, 200); p.text('YAMAHA', -76, top - 8.4, 6, W1, 'center'); [['OVER', 143], ['0', 160], ['-2', 195], ['-4', 230], ['-6', 265], ['-8', 300], ['-10', 335], ['-12', 370], ['-14', 404], ['-18', 439], ['-24', 473], ['-30', 508], ['-36', 541], ['-42', 575], ['-48', 608], ['-56', 643], ['-72', 677]].forEach(([l, z]) => { const y = my(248 + (z - 150) * .406); p.text(l, mx(825), y, 2.3, W1, 'right'); p.text(l, mx(879), y, 2.3, W1, 'left'); p.line(W1, .3, [mx(849), y], [mx(855), y]); }); p.text('L', mx(838), my(473), 3.4); p.text('R', mx(866), my(473), 3.4); }, { z: 1.5 * U });
    const sg = (a, b, c) => many(g, null, [838, 866].flatMap(x => Array.from({ length: b - a }, (_, i) => [mx(x), my(248 + (143 + (a + i) * 17.23 - 150) * .406)])), [S(k.box(4.6 * U, 2 * U, .4 * U, pl(c, 1.1)))], { z: 2.1 * U }); sg(0, 1, '#5d2a26'); sg(1, 18, '#5e3f2c'); sg(18, 32, '#334b24');
    const q = new T.Group(), m = k.screen(117.5 * U, 88.1 * U, 1280, (c, W, H, s) => { c.setTransform(1, 0, 0, 1, 0, 0); LS.draw(c, W, H, st0(s)); }); q.add(m); k.put(g, q, (-w / 2 + 12.2 + 58.75) * U, (top - 17.2 - 44.05) * U, 2.6 * U); k.part('screen', q, { zoom: 3.4, press: 0 }); }
  /* USB socket in the right side of the raised part */
  { const g = k.group(scene, HX1 * U, yOf(191.5), zOf(434)); g.rotation.order = 'YXZ'; g.rotation.y = Math.PI / 2; const q = k.group(g, 0, 0, 0); q.rotation.z = -Math.PI / 2 - Math.atan2(96.1, 137.9) + Math.PI / 2; many(q, 'usb', [[0, 0]], [S(k.rbox(14.6 * U, 9.4 * U, .8 * U, 1 * U, pl('#17191a', 1.2), .2 * U)), S(k.frame(12.6 * U, 6 * U, 1 * U, .5 * U, .5 * U, metal('#b9b9b9')), null, .3 * U), S(k.box(11.4 * U, 4.8 * U, .2 * U, pl('#000000')), null, .8 * U), S(k.box(9.6 * U, 1.6 * U, .4 * U, pl('#4a4d4f')), null, .9 * U, 0, 1 * U)], { zoom: 3, press: 0, z: .05 * U }); }
  /* ================= front: headphones ================= */
  { const F = k.group(scene, 0, 0, zOf(27.2)), Xf = x => IN - (1283 - x) * .445, Yf = y => 66 - (y - 204) * .445, o = { zoom: 2.6, press: 0, z: .2 * U };
    half.forEach(([a, b]) => sheet(F, a, 21, b, 65.6, M32 ? 4 : 7, p => { p.fill('#262b31', a - 1, 0, b + 1, 90); p.box(LN, Xf(1048), Yf(304), Xf(1237), Yf(251), 1.2, .45); p.fill('#262b31', Xf(1119), Yf(306), Xf(1167), Yf(302)); p.text('PHONES', Xf(1143), Yf(302), 3.4); p.text('LEVEL', Xf(1082), Yf(258), 3); p.text('0', Xf(1069), Yf(300), 2.6); p.text('10', Xf(1096), Yf(300), 2.6); for (let i = 0; i <= 10; i++) { const t = (225 - i * 27) * Math.PI / 180; p.line(LN, .35, [Xf(1082) + 6.8 * Math.cos(t), Yf(283) + 6.8 * Math.sin(t)], [Xf(1082) + 8 * Math.cos(t), Yf(283) + 8 * Math.sin(t)]); } }, { z: .05 * U, g: 3 }));
    many(F, 'phoneslevel', [[Xf(1082), Yf(283)]], [scal2(5.6, 4.7, 0, 19, 14, .5, pl('#141516', 1.3)), S(k.box(.8 * U, 4 * U, .3 * U, pl('#f4f4f4', 1.5)), null, 19 * U, 0, 2 * U)], { ...o, turn: 1 }); many(F, 'phones', [[Xf(1201), Yf(283)]], [S(k.ring(5.6 * U, 3.3 * U, 1.6 * U, nk)), S(k.cyl(3.3 * U, .4 * U, pl('#000000')))], o); many(F, null, [[Xf(1201), Yf(262)], [Xf(1220), Yf(228)]], screw(2.6), { z: .2 * U }); }

  /* ================= rear: places from Yamaha's photos of the back, X seen from behind ================= */
  { const R = k.group(scene, 0, 0, zOf(490)); R.rotation.y = Math.PI; const o = { zoom: 3, press: 0, z: .3 * U };
    const Q = M32 ? (x, y) => [(x - 1427.8) * .3229, (575.5 - y) * .3229] : (x, y) => [x * .133 - 241.6, 177.5 - y * .133], D = M32 ? (x, y) => Q(x + 1250, y) : (x, y) => [(x - 608) * .4072, (1341 - y) * .4072];
    const rcol = REARC, NET = M32 ? [640, 134, 720, 214] : [358, 250, 553, 443], WCB = M32 ? [724, 134, 874, 214] : [558, 250, 926, 443], TRB = M32 ? [877, 134, 1010, 214, 944, 160] : [934, 250, 1258, 443, 1097, 320], MDB = M32 ? [1014, 134, 1196, 214] : [1266, 250, 1706, 443], OMB = M32 ? [596, 217, 1232, 409, 232] : [257, 450, 1796, 685, 487];
    half.forEach(([a, b]) => sheet(R, a, 13.6, b, 151, M32 ? 9 : 9, p => { p.fill(rcol, a - 2, 0, b + 2, 200); const t = (s, x, y, h = 3, c = W1, al) => p.text(s, ...Q(x, y), h, c, al), td = (s, x, y, h = 3, c = W1, al) => p.text(s, ...D(x, y), h, c, al);
      const fr = (x0, y0, x1, y1, f = Q) => { const [a, b] = f(x0, y1), [c, d] = f(x1, y0); p.box(LN, a, b, c, d, 1, .45); }, gap = (s, x, y, w, h = 3.2, f = Q) => { const [X, Y] = f(x, y); p.fill(rcol, X - w / 2, Y - 1.2, X + w / 2, Y + 1.2); p.text(s, X, Y, h); }, wh = (x0, y0, x1, y1, f = Q) => { const [a, b] = f(x0, y1), [c, d] = f(x1, y0); p.fill('#d5dade', a, b, c, d); };
      const [cx, cy] = Q((NET[0] + NET[2]) / 2, NET[1]);
      fr(...NET); p.fill(rcol, cx - 6, cy - 1, cx + 6, cy + 1); for (const [q, r] of [[0, .6], [-3.4, -3.4], [3.4, -3.4]]) p.fill(W1, cx + q - 1.4, cy + r - .8, cx + q + 1.4, cy + r + .8); p.line(W1, .35, [cx - 5, cy - 1.6], [cx + 5, cy - 1.6]);
      fr(...WCB); fr(...TRB.slice(0, 4)); fr(...MDB); wh(TRB[0], TRB[1], TRB[4], TRB[5]); { const [x, y1] = Q(TRB[4], TRB[3]), [, y0] = Q(0, TRB[5]), [x1] = Q(TRB[2], 0); p.line(LN, .45, [x, y1], [x, y0], [x1, y0]); }
      if (M32) { gap('WORD CLOCK', 796, 137, 36, 4); t('OUT', 741, 153, 3); t('IN', 855, 153, 3); gap('MIDI', 1106, 137, 13, 4); t('OUT', 1031, 153, 3); t('IN', 1178, 153, 3); [['2TR OUT', 910, '#1b1f22'], ['2TR IN', 977, W1]].forEach(([s, x, c]) => { t(s, x, 141.5, 2.9, c); t('DIGITAL', x, 152.5, 2.9, c); }); }
      else { gap('WORD CLOCK', 738, 262, 36, 4); t('OUT', 602, 297, 3); t('IN', 880, 297, 3); gap('MIDI', 1488, 262, 13, 4); t('OUT', 1305, 297, 3); t('IN', 1663, 297, 3); [['2TR OUT', 1014, '#1b1f22'], ['2TR IN', 1175, W1]].forEach(([s, x, c]) => { t(s, x, 270, 2.9, c); t('DIGITAL', x, 297, 2.9, c); }); }
      fr(...OMB.slice(0, 4)); wh(OMB[0], OMB[1], OMB[2], OMB[4]); t('OMNI OUT +4dBu', (OMB[0] + OMB[2]) / 2, (OMB[1] + OMB[4]) / 2, 3.8, '#1b1f22');
      if (M32) { for (let i = 0; i < 8; i++) { t(String(8 - i), 672 + i * 78, 240, 3.6); t(i > 1 ? String(16 - i) : i ? '15 (L)' : '16 (R)', 664 + i * 78 + (i > 1 ? 4 : 0), 326, i > 1 ? 3.6 : 3.2); }
        [[164, 200, 768, 409, 24], [831, 200, 1434, 409, 8]].forEach(([x0, y0, x1, y1, n]) => { fr(x0, y0, x1, y1, D); gap('INPUT', (x0 + x1) / 2, y0 + 4, 16, 4, D); for (let i = 0; i < 8; i++) { const x = x0 + 74 + i * 74; td(String(n - i), x, 221, 3.2); td(String(n + 8 - i), x, 326, 3.2); } });
        t('POWER', 261, 190, 4); t('ON', 321, 271, 3); t('OFF', 323, 283, 3); t('AC IN', 418, 190, 4); td('LAMP', 138, 189, 4); t('SLOT', 1245, 496, 4); td('SLOT', 817, 496, 4); for (const [s, x] of [['2', 1245], ['1', 2067]]) { wh(x - 17, 509, x + 17, 522); t(s, x, 515.5, 3, '#1b1f22'); }
        t('YAMAHA', 646, 429, 6); t('DIGITAL MIXING CONSOLE', 696, 424, 2.6, W1, 'left'); t('MODEL LS9-32', 696, 434, 2.6, W1, 'left'); p.line(LN, .45, Q(462, 478), Q(462, 445), Q(540, 445)); }
      else { for (let i = 0; i < 8; i++) t(String(8 - i), 433 + i * 189.8, 505, 3.8); t('(R)', 281, 661, 2.9); t('(L)', 475, 661, 2.9); fr(628, 1044, 1103, 1205, D); gap('INPUT', 865, 1044, 16, 4, D); for (let i = 0; i < 8; i++) { td(String(8 - i), 683 + i * 57.6, 1058, 3.4); td(String(16 - i), 683 + i * 57.6, 1140, 3.4); }
        td('POWER', 388, 1142, 4.2); td('ON', 435, 1207, 3); td('OFF', 437, 1216, 3); td('AC IN', 511, 1142, 4.2); td('SLOT', 803, 1291, 4); td('YAMAHA', 506, 1230, 6); td('DIGITAL MIXING CONSOLE', 548, 1225.5, 2.6, W1, 'left'); td('MODEL LS9-16', 548, 1233.5, 2.6, W1, 'left'); p.line(LN, .45, D(364, 1270), D(364, 1244), D(425, 1244));
        for (let c = 0; c < 3; c++) for (let r = 0; r < 14; r++) { const [x0, y] = D(154 + c * 51.7, 1163 + r * 10.4); p.round('#020303', x0, y - 1.6, x0 + 18, y + .7, .3); } } }, { z: .03 * U, g: 3 }));
    const run = (f, a, n, step, y) => Array.from({ length: n }, (_, i) => f(a + step * i, y)), at = L => L.map(p => Q(...p)), sc = (r, L, f = Q) => many(R, null, L.map(p => f(...p)), screw(r), { z: .3 * U });
    many(R, 'omniout', M32 ? [...run(Q, 639, 8, 78, 268), ...run(Q, 639, 8, 78, 368)] : run(Q, 357, 8, 190, 575), xlrMl(), o); many(R, 'inputs', M32 ? [265, 369].flatMap(y => [...run(D, 209, 8, 74.3, y), ...run(D, 875, 8, 73.7, y)]) : [1092, 1173].flatMap(y => run(D, 663, 8, 57.6, y)), xlrF(), o);
    const rj = () => [S(k.box(15.4 * U, 13 * U, .8 * U, metal('#a9acae', .4))), S(k.box(12 * U, 7.6 * U, 1 * U, pl('#000000')), null, 0, 0, .8 * U), S(k.box(6 * U, 2.6 * U, 1 * U, pl('#000000')), null, 0, 0, -4 * U), { geo: join(Array.from({ length: 8 }, (_, i) => { const g = k.box(.6 * U, 2.4 * U, .3 * U, '#000').geometry.clone(); g.translate((i - 3.5) * 1.15 * U, 3.2 * U, 1.1 * U); return g; })), mat: metal('#d8a94e', .3) }], rca = () => [S(k.ring(5.4 * U, 4 * U, 5 * U, metal('#cfd2d3', .3))), S(k.ring(4 * U, 2.2 * U, 3.4 * U, pl('#8f9293'))), S(k.cyl(2.2 * U, 1 * U, pl('#000000')))];
    const P = M32 ? { net: [[680, 188]], wc: [[763, 187], [836, 187]], to: [[921, 190]], ti: [[964, 190]], md: [[1065, 181], [1146, 181]] } : { net: [[456, 385]], wc: [[660, 380], [833, 380]], to: [[1043, 385]], ti: [[1148, 385]], md: [[1391, 362], [1587, 362]] };
    many(R, 'network', at(P.net), rj(), o); many(R, 'wclk', at(P.wc), bnc().map(l => l), o); many(R, 'tr2out', at(P.to), rca(), o); many(R, 'tr2in', at(P.ti), rca(), o); many(R, 'midi', at(P.md), din(), o);
    sc(2.6, M32 ? [[763, 155], [836, 155], [943, 169], [1066, 138], [1145, 138]] : [[660, 306], [831, 306], [1098, 333], [1391, 268], [1585, 268]]);
    const pw = () => [S(k.rbox(19.6 * U, 29.6 * U, 1.6 * U, .8 * U, pl('#0f1112', 1.2), .3 * U)), S(k.rbox(14 * U, 14 * U, 5 * U, 1.2 * U, pl('#33383b', 1.2), .6 * U)), S(k.box(17 * U, 5 * U, 2.6 * U, pl('#17191a')), null, 0, 0, 11.6 * U)];
    many(R, 'powersw', [M32 ? Q(261, 247) : D(388, 1188)], pw(), o); many(R, 'acin', [M32 ? Q(417, 238) : D(512, 1181)], iec(), o);
    if (M32) many(R, 'lamp', [Q(1325, 202)], lampX(), o); many(R, 'ground', [M32 ? Q(184, 470) : D(118, 1253)], [S(k.cyl(5 * U, .6 * U, metal('#8d9092', .4))), ...screw(3.6, '#c9cccd').map(l => ({ ...l, z: l.z + .6 * U }))], o);
    if (M32) many(R, 'vent', [Q(306, 442)], fanG(23.5), o); else { const [x, y] = D(226, 1230.6), g = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(61 * U, 58 * U), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); g.add(m); k.put(R, g, x * U, y * U, .2 * U); k.part('vent', g, { zoom: 3, press: 0 }); }
    many(R, 'slots', M32 ? [D(600.5, 477), D(210.5, 477)] : [D(973, 1260.5)], slotPlate(120, 39.4), o);
    M32 ? (sc(2.9, [[155, 131], [606, 131], [1226, 131], [150, 189], [150, 328], [185, 209], [185, 269], [354, 237], [486, 209], [480, 238], [484, 269], [576, 253], [576, 380], [1248, 253], [1250, 380]]), sc(2.9, [[433, 131], [940, 131], [1451, 131], [1456, 189], [1456, 328]], D)) : sc(2.9, [[96, 987], [608, 987], [1120, 987], [93, 1034], [93, 1142], [1123, 1033], [1123, 1142], [612, 1068], [612, 1199], [330, 1159], [330, 1205], [566, 1158], [560, 1180], [462, 1180], [566, 1205]], D); }
  unsure(scene, 'underside', 0, yOf(-40), zOf(247), [0, -1, 0]);
  k.screens.push(s => { if (s && s.scr && s.model != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); });
}

Guide({ ...CONTENT, build });
}
