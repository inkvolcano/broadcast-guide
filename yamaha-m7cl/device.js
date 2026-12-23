/* Yamaha M7CL-32, M7CL-48 and M7CL-48ES: 3D models and the Guide() call.
   Texts are in content.js, screens in screens.js. Shape measured from the vector drawings on page 299 of the M7CL Owner's Manual
   (side view to scale), the place of every part on top from the drawing on page 17, the front from pages 27 and 299.
   Rear panels, lettering and colors from Yamaha's product photos.
   X = mm from the centre, d = mm from the front edge, h = mm above the table. */
{
let U = 1 / 132;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k, model) {
  const M32 = model == 'm32', ES = model == 'es48';
  U = 1 / (M32 ? 112 : 132);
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
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }  const st0 = s => s && s.main ? s : M7.start(model), lamps = [], live = f => { lamps.push(f); f(st0()); }; k.screens.push(s => lamps.forEach(f => f(st0(s))));
  const stl = (hex, spec = '#1c1c1c', sh = 24, g = 1) => new T.MeshPhongMaterial({ color: lin(hex).multiplyScalar(GAIN * g), specular: spec, shininess: sh, side: T.DoubleSide });
  const screw = (r, mat = '#6d7072') => [S(k.cyl(r * U, .7 * U, metal(mat, .4))), S(k.box(r * 1.1 * U, r * .3 * U, .1 * U, pl('#08090a')), null, .7 * U), S(k.box(r * .3 * U, r * 1.1 * U, .1 * U, pl('#08090a')), null, .7 * U)];
  const W1 = '#e8eaeb', LN = '#dfe1e3', DECK = '#323437', MIDC = '#474b50', REARC = '#33353d', CHK = '#45484d', EDGE = '#d9dcde';
  const HW = M32 ? 530 : 637, IN = HW - 18, MID = 350, yOf = h => h * U, zOf = d => (MID - d) * U;
  /* px = the drawing on page 17 (600 dpi); X = mm from the middle, D = mm from the front edge */
  const PX = .3397, X = x => (x - 15) * PX - HW, D = y => (2076 - y) * .3353;

  /* ================= cross-section [d, h], from the side view on page 299 ================= */
  const v = (y, x) => [(1693 - y) / 2.174, (877 - x) / 2.174];
  const BEND = [93, 133], REAR = [682, 215];
  const ext = (pts, mat, x0, x1, par = scene) => { const m = k.plate(pts.map(([d, h]) => [-(MID - d) * U, yOf(h)]), (x1 - x0) * U, mat, 0), g = m.geometry; g.rotateY(Math.PI / 2); g.computeBoundingBox(); g.translate((x0 + x1) / 2 * U - (g.boundingBox.min.x + g.boundingBox.max.x) / 2, 0, 0); m.castShadow = m.receiveShadow = true; par.add(m); return m; };
  const flat = (hex, g = 1) => new T.MeshLambertMaterial({ color: lin(hex).multiplyScalar(GAIN * g), side: T.DoubleSide });
  const deckM = flat(DECK), rearM = flat(REARC, 3), midM = flat(MIDC), chkM = stl(CHK, '#141516', 16, 1), edgeM = metal(EDGE, .42, .6);
  const NOSE = [[4, 104.7], [1.2, 106], [0, 109], [0, 125], [1.2, 128], [4, 129.2], [66, 129.2], [78, 130.2]];
  const BAND = [...NOSE, BEND, REAR, [685, 189.5], [77, 104.7]];
  ext(BAND, deckM, -IN, IN); for (const s of [-1, 1]) ext(BAND.map(([d, h]) => [d, h > 120 ? h + .8 : h]), edgeM, s > 0 ? IN : -IN - 4, s > 0 ? IN + 4 : -IN);
  const BODY = [[81, 104.7], [77, 99], [74, 26], [78, 22], [701, 22], [690, 189]];
  ext(BODY, rearM, -IN, IN); for (const s of [-1, 1]) ext([[83, 105], [78, 102], [76, 97], [73, 28], [75, 23.4], [80, 21.6], [695, 21.6], [700, 24], [701.4, 29], [690.6, 184], [688, 188.6], [683, 189.4]], chkM, s > 0 ? IN + .1 : -HW, s > 0 ? HW : -IN - .1);
  /* rail below the body and the four feet */
  ext([[84, 22], [84, 13], [186, 13], [186, 22]], flat('#1a1b1d', 1.4), -IN + 15, IN - 15); ext([[504, 22], [504, 13], [606, 13], [606, 22]], flat('#1a1b1d', 1.4), -IN + 15, IN - 15);
  for (const x of [124 - HW, 124 - HW + (M32 ? 812 : 1026)]) for (const d of [185, 555]) k.put(k.face(scene, 'bottom', x * U, yOf(13), zOf(d)), k.cyl(15 * U, 13 * U, pl('#0b0c0d')), 0, 0, 0);
  /* screws in both sides */
  for (const s of [-1, 1]) { const F = ([d, h], x, r) => { const q = k.group(scene, s * x * U, yOf(h), zOf(d)); q.rotation.y = s * Math.PI / 2; for (const l of screw(r, '#2c2e30')) { const n = new T.Mesh(l.geo, l.mat); n.position.z = l.z; q.add(n); } };
    [[229, 439], [621, 493], [1013, 548], [1402, 603], [1534, 620], [1642, 622]].forEach(p => F(v(...p), IN + 4, 3.2)); [[248, 507], [228, 797], [862, 593], [862, 797], [1475, 679], [1475, 797]].forEach(p => F(v(...p), HW, 3.6)); }

  /* flat faces; s = mm along the face from its front edge */
  const zone = ([d0, h0], [d1, h1], par = scene) => { const a = Math.atan2(h1 - h0, d1 - d0), g = k.group(par, 0, yOf(h0), zOf(d0)); g.rotation.x = -(Math.PI / 2 - a); return { g, len: Math.hypot(d1 - d0, h1 - h0), s: d => (d - d0) / Math.cos(a) }; };
  const HB = v(858, 500), HT = v(513, 259), MT = v(430, 141);
  const ZB = zone(BEND, REAR), ZH = zone(HB, HT), by = y => ZB.s(D(y)), hy = y => (922 - y) * PX, my = y => (355 - y) * .316;
  /* raised part with the display; its ends are light metal */
  const HX0 = X(1600), HX1 = X(2884), HO0 = X(1590), HO1 = X(2893), HOUSE = [HB, HT, v(497, 292), v(497, 370), v(640, 468)];
  ext(HOUSE, midM, HX0, HX1); for (const [a, b] of [[HO0, HX0], [HX1, HO1]]) ext([v(862, 497), v(511, 256), v(495, 292), v(497, 372), v(640, 470)], edgeM, a, b);
  /* optional meter bridge */
  const MB = new T.Group(); scene.add(MB); const ZM = zone(HT, MT, MB), BR = [v(512, 258), MT, v(405, 160), v(402, 165), v(393, 222), v(496, 370), v(496, 292)], black = flat('#17181a', 1.2);
  ext(BR, black, HX0, HX1, MB); for (const [a, b] of [[HO0, HX0], [HX1, HO1]]) ext([v(512, 256), v(429, 139), v(403, 159), v(391, 222), v(495, 371), v(495, 292)], edgeM, a, b, MB);
  k.extra('mbm', MB);
  const PZ = .3, put = (z, id, pts, layers, o = {}) => many(z.g, id, pts, layers, { ...o, z: (o.z ?? PZ) * U });
  const A8 = (x0, n = 8) => Array.from({ length: n }, (_, i) => x0 + i * 62.07);
  /* strips: middle in px, y shift in px, channel */
  const LOW = [...A8(197), ...A8(763)], IST = [...LOW.map((x, i) => [x, 0, i + 1]), ...LOW.map((x, i) => [x, -806, i + 17]), ...(M32 ? [] : [...A8(3200).map((x, i) => [x, 0, i + 33]), ...A8(3200).map((x, i) => [x, -806, i + 41])])];
  const SST = A8(1352, 4), CST = A8(2053), MST = A8(2943, 2);
  const NAV = [["17-24", 2571, 1526, "in17"], ["25-32", 2621, 1526, "in25"], ["1-8", 2571, 1579, "in1"], ["9-16", 2621, 1579, "in9"], ["ST IN", 2674, 1579, "st"], ["MATRIX", 2730, 1499, "mt"], ["MIX9-16", 2730, 1552, "mix9"], ["MIX1-8", 2730, 1606, "mix1"], ["DCA", 2730, 1658, "dca"], ["STEREO", 2785, 1579, "sm"], ...(M32 ? [] : [["33-40", 2837, 1579, "in33"], ["41-48", 2837, 1526, "in41"]])];

  /* key cap with a small lamp behind the top edge */
  const LED = { green: '#58d432', orange: '#ff8a3a', red: '#ff3b30' };
  const key = (z, id, pts, w, h, capc, led, lit, o = {}) => { const [x0, y0] = pts[0], g = new T.Group(), n = pts.length, M4 = new T.Matrix4(), caps = [].concat(capc);
    put(z, null, pts, [S(k.rbox((w + 1.2) * U, (h + 1.2) * U, .5 * U, .8 * U, pl('#050607'), .001))]);
    const inst = (geo, mat, z) => { const m = new T.InstancedMesh(geo, mat, n); pts.forEach(([x, y], i) => { M4.makeTranslation((x - x0) * U, (y - y0) * U, z * U); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(1, 1, 1)); }); g.add(m); return m; };
    const c = inst(k.rbox(w * U, h * U, 3.2 * U, .7 * U, '#fff', .5 * U).geometry, new T.MeshPhongMaterial({ specular: '#060606', shininess: 20, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * .74) }), 0); pts.forEach((_, i) => c.setColorAt(i, lin(caps[i % caps.length]))); c.instanceColor.needsUpdate = true; c.castShadow = true;
    if (led) { const l = inst(k.box(Math.min(5, w * .42) * U, 1.7 * U, .2 * U, '#fff').geometry, new T.MeshBasicMaterial({ toneMapped: false }), 3.2); l.position.y = h * .27 * U; l.userData.ink = 1; live(s => { pts.forEach((_, i) => { const on = lit && lit(i, s), q = led[0] == '#' ? led : LED[Array.isArray(led) ? led[i] : led]; l.setColorAt(i, on ? lin(q) : lin(caps[i % caps.length]).multiplyScalar(.45)); }); l.instanceColor.needsUpdate = true; }); }
    k.put(z.g, g, x0 * U, y0 * U, PZ * U); if (id) k.part(id, g, { zoom: 3, press: 1, ...o }); };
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
  /* ================= printed top ================= */
  const TICK = [['10', 1407], ['', 1425], ['5', 1443], ['0', 1478], ['5', 1514], ['', 1531], ['10', 1548], ['', 1565], ['20', 1582], ['', 1599], ['30', 1616], ['', 1633], ['40', 1650], ['50', 1666], ['60', 1682], ['∞', 1697]];
  const PPM = M32 ? 5.4 : 5, white = '#c3c8cb';
  const secs = [[70, 1279], [1279, 3079], ...(M32 ? [] : [[3079, 3722]])], yTop = by(44), yBot = by(1800), eRow = 1273;
  secs.forEach(([p0, p1]) => sheet(ZB.g, X(p0) + (p0 > 70 ? .25 : 0), yBot, X(p1) - .25, yTop, PPM, p => {
    p.fill(DECK, X(p0) - 2, -20, X(p1) + 2, 700); const L = (c, w, a, b, c2, d) => p.line(c, w, [X(a), by(b)], [X(c2), by(d)]), t = (s, x, y, h = 2.7, c = W1, al) => p.text(s, X(x), by(y), h, c, al), F = (c, a, b, c2, d) => p.fill(c, X(a), by(d), X(c2), by(b));
    if (p0 == 1279) { p.round(MIDC, X(1602), by(1783), X(2885), by(905), 1.5); L('#0c0d0e', .5, 1602, 905, 1602, 1783); L('#0c0d0e', .5, 2885, 905, 2885, 1783); }
    L('#08090a', .7, p0, 1786, p1, 1786); L('#3a3c40', .4, p0, 1788, p1, 1788);
    const strip = (x, o, up, n, k2) => { /* k2: i input, s ST IN, c Centralogic, m master */
      if (k2 != 'c') F(white, x - 28, 1331 + o, x + 28, 1362 + o);
      F('#020203', x - 4.5, 1386 + o, x + 4.5, 1717 + o);
      TICK.forEach(([l, y]) => { L(LN, l ? .5 : .3, x - 24, y + o, x - 7, y + o); if (l) { L(LN, .5, x + 7, y + o, x + 13, y + o); t(l, x + 15, y + o, 2.3, W1, 'left'); } });
      for (const [a, b] of [[1443, 1478], [1478, 1514]]) for (let j = 1; j < 5; j++) L(LN, .3, x - 22, a + (b - a) * j / 5 + o, x - 9, a + (b - a) * j / 5 + o);
      t('SEL', x, 1095 + o, 2.4); t('CUE', x, 1151 + o, 2.4); t('ON', x, 1298 + o, 2.4);
      if (k2 != 'm') ['OVER', '-6', '-12', '-18', '-30', '-60'].forEach((l, j) => t(l, x + 11, 1166 + j * 13.3 + o, 1.9, W1, 'left'));
      if (k2 == 'i') { t(up, x, 1025 + o, 3.4); t(up, x, 1764 + o, 3.4); } if (k2 == 's') { t('ST IN', x, 1023, 2.4); t(n, x, 1039, 3.4); t('ST IN', x, 1747, 2.4); t(n, x, 1763, 3.4); } if (k2 == 'c') t(n, x, 1763, 3.8); if (k2 == 'm') { t(n, x, 1024, 2.7); t(n, x, 1764, 2.7); } };
    const inS = x => x > p0 && x < p1, bank = (x0, n, y0, y1) => { for (let i = 0; i <= n; i++) L(LN, i % n ? .4 : .85, x0 - 31 + i * 62.07, y0, x0 - 31 + i * 62.07, y1); };
    IST.forEach(([x, o, n]) => inS(x) && strip(x, o, String(n), 0, 'i')); [[197], [763], ...(M32 ? [] : [[3200]])].forEach(([x]) => { if (inS(x)) { bank(x, 8, 1016, 1771); bank(x, 8, 210, 966); } });
    if (p0 == 1279) { SST.forEach((x, i) => strip(x, 0, '', String(i + 1), 's')); bank(SST[0], 4, 1016, 1771); CST.forEach((x, i) => strip(x, 0, '', String(i + 1), 'c')); bank(CST[0], 8, 915, 1784); MST.forEach((x, i) => strip(x, 0, '', ['STEREO', 'MONO'][i], 'm')); bank(MST[0], 2, 1016, 1771);
      t('SCENE MEMORY', 2652, 967, 2.9); t('STORE', 2580, 1083, 2.5); t('RECALL', 2711, 1083, 2.5); { const g = p.g; for (const [y, s] of [[984, 1], [1112, -1]]) { g.fillStyle = W1; g.beginPath(); const a = X(2652) - p.x0, b = p.y1 - by(y); g.moveTo(a, b - 1.2 * s); g.lineTo(a - 1.9, b + 1 * s); g.lineTo(a + 1.9, b + 1 * s); g.fill(); } }
      t('MONITOR', 2811, 1083, 2.5); t('LEVEL', 2811, 1095, 2.5); t('0', 2793, 1071, 2); t('10', 2831, 1071, 2); for (let i = 0; i <= 10; i++) { const a = (225 - i * 27) * Math.PI / 180, x = X(2811), y = by(1044); p.line(LN, .35, [x + 7 * Math.cos(a), y + 7 * Math.sin(a)], [x + 8.6 * Math.cos(a), y + 8.6 * Math.sin(a)]); }
      t('USER DEFINED KEYS', 2703, 1155, 2.9); [2610, 2673, 2734, 2797].forEach((x, c) => [1187, 1274, 1362].forEach((y, r) => t(String(r * 4 + c + 1), x, y + 24, 2.6)));
      for (const [a, b, c, d] of [[2548, 1493, 2699, 1622], [2760, 1493, 2866, 1622]]) p.round('#17181a', X(a), by(d), X(c), by(b), 1.6); p.box('#8d9093', X(2701), by(1694), X(2758), by(1471), 1, .35);
      NAV.forEach(([s, x, y]) => t(s, x, y + 25, 2.2));
      t('Centralogic', 1685, 1765, 3.1); p.box(W1, X(1668), by(1748), X(1686), by(1730), .2, .3); p.box(W1, X(1674), by(1746), X(1710), by(1736), .2, .3); F(W1, 1675, 1738, 1685, 1748); } }, { z: .02 * U }));
  many(ZB.g, null, [[155, 63], [673, 63], [88, 103], [88, 628], [88, 989], [88, 1434], [1261, 103], [1261, 628], [1261, 989], [1261, 1434], [1297, 103], [1297, 628], [1297, 989], [1297, 1434], [1853, 63], [2456, 63], [3001, 63], [3061, 103], [3061, 628], [3061, 989], [3061, 1434], [1616, 959], [1984, 959], [2870, 959], [1616, 1434], [2560, 1434], [2870, 1434], [1616, 1768], [1984, 1768], [2560, 1768], [2870, 1768], ...(M32 ? [] : [[3099, 103], [3099, 628], [3099, 989], [3099, 1434], [3190, 63], [3632, 63], [3703, 103], [3703, 628], [3703, 989], [3703, 1434]])].map(([x, y]) => [X(x), by(y)]), screw(2.4, '#3a3c3e'), { z: .1 * U });
  { /* strip and front pad, with the seams between the panels */
    const g = k.group(scene, 0, yOf(129.2), zOf(0)); g.rotation.x = -Math.PI / 2; sheet(g, -IN, 4, IN, 66, 2.4, p => { p.fill('#2f3134', -900, -5, 900, 90); for (const x of [1279, 3079]) if (X(x) < IN - 5) p.line('#0a0b0c', .6, [X(x), 0], [X(x), 90]); }, { z: .05 * U });
    const Z2 = zone([78, 130.2], BEND); many(Z2.g, null, [112, 393, 673, 1240, 1324, 1752, 2180, 2607, 3036, ...(M32 ? [] : [3120, 3420, 3690])].map(x => [X(x), 9]), screw(2.6, '#3a3c3e'), { z: .1 * U }); }

  /* ================= display section ================= */
  sheet(ZH.g, HX0, .2, HX1, ZH.len - .3, 7, p => { const g = p.g; p.fill(MIDC, -900, -5, 900, 300); const t = (s, x, y, h = 2.7, c = W1, al) => p.text(s, X(x), hy(y), h, c, al), L = (c, w, a, b, c2, d) => p.line(c, w, [X(a), hy(b)], [X(c2), hy(d)]);
    g.fillStyle = '#3f3f6b'; g.beginPath(); [[1601, 376], [1966, 376], [1986, 396], [1986, 888], [1966, 908], [1601, 908]].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x) - p.x0, p.y1 - hy(y))); g.fill();
    const bx = (a, b, c, d, s, w) => { p.box('#c9cbe0', X(a), hy(d), X(c), hy(b), 1, .35); if (s) { p.fill('#3f3f6b', X(a) + 2, hy(b) - 1, X(a) + 2 + w, hy(b) + 1); p.text(s, X(a) + 2.7, hy(b) - .6, 2.7, W1, 'left'); } };
    bx(1625, 389, 1763, 894, 'MIX / MATRIX', 22); L('#c9cbe0', .35, 1633, 649, 1755, 649); for (let i = 0; i < 16; i++) t(String(i + 1), i % 2 ? 1728 : 1660, 430 + (i >> 1) * 62.1 + 24, 2.4);
    bx(1774, 389, 1866, 459, 'HA', 6); bx(1870, 389, 1963, 459, 'DYNAMICS 1', 19); t('THRESHOLD', 1915, 454, 2.2); bx(1774, 462, 1866, 531, 'PAN', 8); bx(1870, 462, 1963, 531, 'DYNAMICS 2', 19); t('THRESHOLD', 1915, 522, 2.2); bx(1774, 534, 1963, 585, 'HPF', 8); t('FREQUENCY', 1892, 572, 2.2, W1, 'left'); bx(1774, 588, 1963, 894, 'EQ', 6);
    ['HIGH', 'HIGH MID', 'LOW MID', 'LOW'].forEach((s, i) => { const y = 621 + i * 75.3; L('#c9cbe0', .3, 1812, y - 15, 1925, y - 15); const w = s.length * 1.05 + 1.5; p.fill('#3f3f6b', X(1868) - w, hy(y - 15) - 1, X(1868) + w, hy(y - 15) + 1); t(s, 1868, y - 15, 2.5); t('Q', 1806, y + 23, 2.2); t('GAIN', 1930, y + 23, 2.2); t('FREQUENCY', 1868, y + 41, 2.2); });
    for (let i = 0; i <= 8; i++) for (const [a, b] of [[358, 417], [888, 921]]) L(LN, i % 8 ? .35 : .8, 2022 + i * 62.3, a, 2022 + i * 62.3, b);
    t('YAMAHA', 2763, 426, 6); t('DIGITAL MIXING CONSOLE', 2776, 653, 2.2, W1, 'right'); g.font = '600 8.6px "Times New Roman",Georgia,serif'; g.fillStyle = W1; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('M7CL', X(2785) - p.x0, p.y1 - hy(653));
    { const a = X(2868), b = hy(716); p.dot(W1, a - 4, b, .9); L(W1, .4, 2856, 716, 2880, 716); p.line(W1, .4, [a - 2, b], [a, b + 1.9], [a + 2, b + 1.9]); p.line(W1, .4, [a - 1, b], [a + 1, b - 1.9], [a + 2.6, b - 1.9]); p.fill(W1, a + 1.8, b + 1.3, a + 3, b + 2.5); p.dot(W1, a + 2.8, b - 1.9, .6); } }, { z: .02 * U });
  { const w = 624 * PX, h = 471 * PX, g = new T.Group(); g.add(k.box((w + 1) * U, (h + 1) * U, .3 * U, pl('#050607'))); k.put(ZH.g, g, X(2330) * U, hy(652.5) * U, .1 * U); const m = k.screen(w * U, h * U, 1600, (c, W, H, s) => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); M7.draw(c, W, H, st0(s)); }); const q = new T.Group(); q.add(m); k.put(g, q, 0, 0, 1.2 * U); k.part('screen', q, { zoom: 2.6, press: 0 }); }

  /* ================= keys, knobs and faders ================= */
  const bankOf = s => { const c = s.ch; return c.k == 'in' ? c.n - 1 >> 3 : 0; }, idOf = c => c && c.k + c.n;
  const cenAt = (i, s) => { const c = s.ch; if (c.k == 'st') return i < 3 ? { k: 'st', n: i + 1 } : null; return { k: c.k, n: (c.k == 'mt' ? 0 : (c.n - 1 >> 3) * 8) + i + 1 }; };
  const chI = i => ({ k: 'in', n: IST[i][2] }), K = { sel: '#2c4c86', cue: '#8d939c', on: '#e9e8e4' }, SW = 15.4, SH = 11.4;
  const P3 = y => IST.map(([x, o]) => [X(x), by(y + o)]), Pl = (A, y) => A.map(x => [X(x), by(y)]);
  const selIs = (c, s) => !!c && idOf(c) == idOf(s.ch), cueIs = (c, s) => !!c && s.cue == idOf(c), onIs = (c, s) => !!c && s.on[idOf(c) + '/on'] !== false;
  for (const [n, y, col, led, f] of [['sel', 1070, K.sel, 'green', selIs], ['cue', 1126, K.cue, 'orange', cueIs], ['on', 1273, K.on, 'orange', onIs]]) {
    key(ZB, 'in' + n, P3(y), SW, SH, col, led, (i, s) => f(chI(i), s)); key(ZB, 'st' + n, Pl(SST, y), SW, SH, col, led, (i, s) => n == 'on'); key(ZB, 'cen' + n, Pl(CST, y), SW, SH, col, led, (i, s) => f(cenAt(i, s), s)); key(ZB, 'mas' + n, Pl(MST, y), SW, SH, col, led, (i, s) => n == 'on' ? true : i ? f({ k: 'st', n: 3 }, s) : f({ k: 'st', n: 1 }, s) || f({ k: 'st', n: 2 }, s)); }
  const seg = c => [S(k.box(6.6 * U, 2.6 * U, .6 * U, pl(c, 1.1)))], MC = ['#5d2a26', '#5e3f2c', '#334b24', '#334b24', '#334b24', '#334b24'];
  MC.forEach((c, j) => { const o = { zoom: 3, press: 0 }, y = 1166 + j * 13.3; put(ZB, 'inmeter', P3(y), seg(c), o); put(ZB, 'stmeter', Pl(SST, y), seg(c), o); put(ZB, 'cenmeter', Pl(CST, y), seg(c), o); });
  const fo = { zoom: 3, press: 0 }; put(ZB, 'infader', P3(1478), cap('#c9ccce'), fo); put(ZB, 'stfader', Pl(SST, 1478), cap('#c9ccce'), fo); put(ZB, 'cenfader', Pl(CST, 1478), cap('#33363a'), fo); put(ZB, 'masfader', [[X(MST[0]), by(1478)]], cap('#c8322f'), fo); put(ZB, 'masfader', [[X(MST[1]), by(1478)]], cap('#d9a63a'), fo);
  const eo = { zoom: 3, press: 1, turn: 1 }, EN = (z, id, L, l, o = eo) => put(z, id, L, l, o);
  EN(ZB, 'cenenc', Pl(CST, 1011), enc('#85888b', '#5b5e61', '#1a1b1d', 6.4, 17));
  EN(ZB, 'monlevel', [[X(2811), by(1044)]], [S(lathe([[0, 0], [6.6, 0], [6.6, 1.2], [0, 1.2]], pl('#cfd2d4'))), scal2(6, 5, 1.2, 15, 14, .5, pl('#dcdedf', 1.1)), S(k.box(.8 * U, 4.4 * U, .3 * U, pl('#101112')), null, 15 * U, 0, 2.4 * U)], { ...eo, press: 0 });
  const mixc = i => ['#a8504c', '#a8504c', '#a8504c', '#a8504c', '#34508f', '#34508f', '#34508f', '#34508f', '#5c9dbe', '#5c9dbe', '#5c9dbe', '#5c9dbe', '#6a5078', '#6a5078', '#6a5078', '#6a5078'][i], hz = L => L.map(([x, y]) => [X(x), hy(y)]);
  for (let b = 0; b < 4; b++) EN(ZH, 'mixenc', hz([0, 1, 2, 3].map(i => i + b * 4).map(i => [i % 2 ? 1728 : 1660, 430 + (i >> 1) * 62.1])), enc(mixc(b * 4), mixc(b * 4), '#1a1b1d', 6.4, 17));
  EN(ZH, 'haenc', hz([[1820, 430]]), enc('#d9dbdc', '#eceeee', '#1a1b1d', 6.4, 17)); EN(ZH, 'panenc', hz([[1820, 498]]), enc('#d98a85', '#dd8f8a', '#1a1b1d', 6.4, 17)); EN(ZH, 'dynenc', hz([[1915, 430], [1915, 498]]), enc('#a9acac', '#8d9093', '#1a1b1d', 6.4, 17)); EN(ZH, 'hpfenc', hz([[1868, 558]]), enc('#8fd0dc', '#a4dbe5', '#1a1b1d', 6.4, 17));
  EN(ZH, 'eqenc', hz([0, 1, 2, 3].flatMap(i => [[1806, 621 + i * 75.3], [1868, 639 + i * 75.3], [1930, 621 + i * 75.3]])), enc('#4c93aa', '#6fb4c6', '#3d7f97', 6.4, 17));
  const kb = '#6d7178'; key(ZB, 'scstore', Pl([2593], 1048), 17.6, 17.6, kb, null); key(ZB, 'screcall', Pl([2711], 1048), 17.6, 17.6, kb, null); key(ZB, 'scupdown', [[X(2652), by(1018)], [X(2652), by(1077)]], 17.6, 17.6, kb, null);
  key(ZB, 'udkeys', [1187, 1274, 1362].flatMap(y => Pl([2610, 2673, 2734, 2797], y)), 10, 10, K.on, 'orange');
  const nav = (id, pick, col) => { const L = NAV.filter(pick); key(ZB, id, L.map(([, x, y]) => [X(x), by(y)]), 12.2, 12.2, col, 'orange', (i, s) => L[i][3] == (s.ch.k == 'in' ? 'in' + (bankOf(s) * 8 + 1) : s.ch.k == 'mix' ? s.ch.n > 8 ? 'mix9' : 'mix1' : s.ch.k == 'mt' ? 'mt' : 'sm')); };
  nav('navin', q => /^in/.test(q[3]), K.on); nav('navst', q => q[3] == 'st', K.on); nav('navsm', q => q[3] == 'sm', K.on); nav('navmix', q => /^mix/.test(q[3]), '#4b4e53'); nav('navmt', q => q[3] == 'mt', '#4b4e53'); nav('navdca', q => q[3] == 'dca', '#e0ad2e');
  if (M32) key(ZB, null, Pl([2837], 1579), 12.2, 12.2, K.on, null), key(ZB, null, Pl([2837], 1526), 12.2, 12.2, K.on, null);

  /* ================= meter bridge ================= */
  { const COL = [...Array.from({ length: 8 }, (_, i) => 1668 + i * 38.1), ...Array.from({ length: 8 }, (_, i) => 2002 + i * 38.1), ...Array.from({ length: 8 }, (_, i) => 2364 + i * 38.1)], RW = ['OVER', '-3', '-6', '-9', '-12', '-15', '-18', '-24', '-30', '-40', '-50', '-60'];
    sheet(ZM.g, HX0 + .1, .2, HX1 - .1, ZM.len - .2, 7, p => { p.fill('#17181a', -900, -5, 900, 200); const t = (s, x, y, h = 2.2, c = W1, al) => p.text(s, X(x), my(y), h, c, al); COL.forEach((x, i) => t(String(i < 16 ? i + 1 : i - 15), x, 157, 2.4)); RW.forEach((s, j) => { const y = 172 + j * 13.3; t(s, 1653, y, 1.9, W1, 'right'); t(s, 1968, y, 1.9); t(s, 2294, y, 1.9); t(s, 2349, y, 1.9, W1, 'right'); t(s, 2655, y, 1.9); COL.forEach((x, i) => { if (i % 8 < 7) p.line('#8d9093', .25, [X(x + 14), my(y)], [X(x + 24), my(y)]); }); }); t('MIX', 1968, 334, 2.4); t('MATRIX', 2498, 334, 2.4); t('METER BRIDGE MBM7CL FOR M7CL', 2771, 246, 2.2); }, { z: .02 * U, g: 1.2 });
    const cols = (id, C) => RW.forEach((_, j) => put(ZM, id, C.map(x => [X(x), my(172 + j * 13.3)]), [S(k.box(6.8 * U, 2.7 * U, .5 * U, pl(j < 1 ? '#5d2a26' : j < 7 ? '#5e3f2c' : '#334b24', 1.1)))], { zoom: 3, press: 0 })); cols('mbmix', COL.slice(0, 16)); cols('mbmtx', COL.slice(16)); }

  /* USB socket in the right end of the display section */
  { const [d, h] = v(722, 425), g = k.group(scene, HO1 * U, yOf(h), zOf(d)); g.rotation.order = 'YXZ'; g.rotation.y = Math.PI / 2; const q = k.group(g, 0, 0, 0); q.rotation.z = -Math.PI / 180 * 35; many(q, 'usb', [[0, 0]], [S(k.rbox(16 * U, 9 * U, .8 * U, 1 * U, pl('#17191a', 1.2), .2 * U)), S(k.frame(13 * U, 6 * U, 1 * U, .5 * U, .5 * U, metal('#b9b9b9')), null, .3 * U), S(k.box(11.6 * U, 4.8 * U, .2 * U, pl('#000000')), null, .8 * U), S(k.box(9.6 * U, 1.6 * U, .4 * U, pl('#4a4d4f')), null, .9 * U, 0, 1 * U)], { zoom: 3, press: 0, z: .05 * U }); }
  /* ================= under the front pad: place from page 27 and the measures on page 299 ================= */
  { const F = k.group(scene, 0, yOf(26), zOf(74)); F.rotation.x = Math.atan2(3, 73); const x0 = 124 + 672 - HW, FX = x => x0 + (x - 343) * .5975, FY = y => (471 - y) * .5975 - 4, o = { zoom: 2.6, press: 0, z: .2 * U }, FB = REARC;
    sheet(F, FX(250), 1, FX(664), 74, 6, p => { p.fill(FB, -900, -9, 900, 90); p.box(LN, FX(317), FY(441), FX(463), FY(369), 1, .45); p.box(LN, FX(484), FY(441), FX(610), FY(369), 1, .45); p.fill(FB, FX(371), FY(443), FX(409), FY(439)); p.fill(FB, FX(524), FY(443), FX(569), FY(439)); p.text('PHONES', FX(390), FY(440), 3.2); p.text('TALKBACK', FX(546), FY(440), 3.2); p.text('LEVEL', FX(343), FY(434), 2.8); p.text('GAIN', FX(584), FY(434), 2.8); p.text('0', FX(333), FY(427), 2.4); p.text('10', FX(354), FY(427), 2.4); p.text('-16', FX(571), FY(427), 2.4); p.text('-60', FX(597), FY(427), 2.4);
      for (const c of [343, 584]) for (let i = 0; i <= 10; i++) { const t = (225 - i * 27) * Math.PI / 180, a = FX(c), b = FY(411); p.line(LN, .35, [a + 6.8 * Math.cos(t), b + 6.8 * Math.sin(t)], [a + 8.4 * Math.cos(t), b + 8.4 * Math.sin(t)]); }
      for (const c of [265, 651]) p.round('#050506', FX(c) - 2.6, FY(434), FX(c) + 2.6, FY(392), 2.4); }, { z: .05 * U, g: 3 });
    const kn = () => [scal2(5.8, 4.8, 0, 15, 14, .5, pl('#141516', 1.3)), S(k.box(.8 * U, 4 * U, .3 * U, pl('#f4f4f4', 1.5)), null, 15 * U, 0, 2 * U)];
    many(F, 'phoneslevel', [[FX(343), FY(411)]], kn(), { ...o, turn: 1 }); many(F, 'tbgain', [[FX(584), FY(411)]], kn(), { ...o, turn: 1 });
    many(F, 'phones', [[FX(435), FY(411)]], [S(k.cyl(6.8 * U, 1.6 * U, nk, { seg: 6 })), S(k.ring(5 * U, 3.3 * U, 3 * U, nk)), S(k.cyl(3.3 * U, 3.05 * U, pl('#000000')))], o); many(F, 'talkback', [[FX(517), FY(401)]], xlrF(), o); many(F, null, [[FX(416), FY(451)]], screw(2.8), { z: .2 * U }); }

  /* ================= rear: places from Yamaha's photos of the back, X seen from behind ================= */
  { const hR = 22, slope = Math.atan2(11, 167), R = k.group(scene, 0, yOf(hR), zOf(701)); R.rotation.order = 'YXZ'; R.rotation.set(-slope, Math.PI, 0); const o = { zoom: 3, press: 0, z: .3 * U }, RB = REARC;
    const Q = ES ? (x, y) => [(x - 1003.5) * .6766, (517 - y) * .652] : (x, y) => [(x - 1399) * .475 - (M32 ? 107 : 0), (725 - y) * .467];
    const at = L => L.map(p => Q(...p)), run = (a, n, s, y) => Array.from({ length: n }, (_, i) => Q(a + s * i, y));
    const rj = () => [S(k.box(15.4 * U, 13 * U, .8 * U, metal('#a9acae', .4))), S(k.box(12 * U, 7.6 * U, 1 * U, pl('#000000')), null, 0, 0, .8 * U), S(k.box(6 * U, 2.6 * U, 1 * U, pl('#000000')), null, 0, 0, -4 * U), { geo: join(Array.from({ length: 8 }, (_, i) => { const g = k.box(.6 * U, 2.4 * U, .3 * U, '#000').geometry.clone(); g.translate((i - 3.5) * 1.15 * U, 3.2 * U, 1.1 * U); return g; })), mat: metal('#d8a94e', .3) }];
    const ether = () => [S(k.ring(11.3 * U, 9.4 * U, 3 * U, nk)), S(k.cyl(9.6 * U, 1 * U, pl('#0a0a0b'))), S(k.box(13 * U, 11 * U, 1.6 * U, metal('#8f9294', .4))), S(k.box(11.4 * U, 7.4 * U, 1.8 * U, pl('#000000')), null, 0, 0, .6 * U), S(k.rbox(8.4 * U, 4.4 * U, 3 * U, 1.6 * U, metal('#bdb8ac', .3), .4 * U), null, 0, 0, 11.6 * U), ...flangeScr(-9.6, 9.6)];
    const dsub = () => { const d = [[-9.5, 5], [9.5, 5], [8, -5], [-8, -5]].reverse(); return [S(k.plate(d.map(p => p.map(q => q * U)), 4 * U, metal('#c9cccd', .3), .6 * U)), S(k.plate(d.map(([x, y]) => [x * .86 * U, y * .78 * U]), 4.2 * U, pl('#1a1b1c'), .1 * U)), { geo: join([[-6, 1.4], [-3, 1.4], [0, 1.4], [3, 1.4], [6, 1.4], [-4.5, -1.6], [-1.5, -1.6], [1.5, -1.6], [4.5, -1.6]].map(([x, y]) => { const q = k.cyl(.7 * U, .8 * U, '#000', { seg: 8 }); q.geometry.translate(x * U, y * U, 4.2 * U); return q.geometry; })), mat: metal('#d8a94e', .3) }, ...[-12.4, 12.4].map(x => S(k.cyl(3 * U, 5 * U, metal('#b9bcbe', .35), { seg: 6 }), null, 0, x * U, 0))]; };
    const lampP = () => [S(k.rbox(25 * U, 30 * U, 1.6 * U, .6 * U, pl('#8f8c84', 1.1), .2 * U)), S(k.ring(10.2 * U, 8.6 * U, 3 * U, pl('#dfe2e3', 1.2))), S(k.ring(11.2 * U, 10.2 * U, 1.7 * U, pl('#3a3b3c'))), S(k.cyl(8.7 * U, 1.9 * U, pl('#8d9194', 1.2))), { ...dots(1.3, [[-4, .5], [-1.6, 4], [2.6, 3.6], [4.4, -.6]], 1.2), mat: pl('#000000') }, S(k.rbox(8 * U, 5 * U, 2.6 * U, 1 * U, metal('#aeb1b2', .35), .4 * U), null, 0, 0, -17 * U), ...[[-9.6, 11], [9.6, -11]].map(([x, y]) => S(k.cyl(2 * U, 2.2 * U, metal('#dfe2e3', .35)), null, 0, x * U, y * U))];
    const dc = () => [S(k.rbox(42 * U, 42 * U, 1.4 * U, 3 * U, pl('#1c1d20', 1.2), .3 * U)), S(k.ring(19.5 * U, 15 * U, 7 * U, pl('#26282b', 1.2))), S(k.cyl(15.2 * U, 5 * U, pl('#dfe2e4', 1.3))), { ...dots(1.1, [[4, 6.4], [5, 3.2], [6, 0], [5, -3.2], [4, -6.4]].flatMap(([n, y]) => Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * 3.9, y * 1.1])), 4.2), mat: pl('#0a0a0b') }, ...[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, y]) => S(k.cyl(2.6 * U, 2.2 * U, metal('#6a6d6f', .4)), null, 0, x * 17.4 * U, y * 17.4 * U))];
    const psw = () => [S(k.rbox(20 * U, 28.6 * U, 1.8 * U, .8 * U, pl('#0f1012', 1.2), .3 * U)), S(k.rbox(14 * U, 15 * U, 4.6 * U, 1 * U, pl('#2c2f33', 1.2), .5 * U)), S(k.box(18 * U, 2.6 * U, 3 * U, pl('#4d545b')), null, 0, 0, -12.6 * U)];
    const gnd = () => [S(k.ring(5.4 * U, 4.8 * U, .4 * U, pl('#d5dade', 1.6))), S(k.cyl(3.8 * U, 1.2 * U, metal('#55585a', .4))), S(k.box(5 * U, .9 * U, .2 * U, pl('#0a0a0b')), null, 1.2 * U), S(k.box(.9 * U, 5 * U, .2 * U, pl('#0a0a0b')), null, 1.2 * U)];
    const iecV = () => iec().map(l => { const g = l.geo.clone(); g.rotateZ(-Math.PI / 2); return { ...l, geo: g }; });
    const halves = M32 ? [[-IN, 0], [0, IN]] : [[-IN, -210], [-210, 215], [215, IN]], LEN = 167 / Math.cos(slope);
    halves.forEach(([a, b]) => sheet(R, a, 0, b, LEN, 8, p => { p.fill(RB, a - 2, -5, b + 2, 200); const t = (s, x, y, h = 3, c = W1, al) => p.text(s, ...Q(x, y), h, c, al), fr = (x0, y0, x1, y1) => { const [m, n] = Q(x0, y1), [q, r] = Q(x1, y0); p.box(LN, m, n, q, r, .8, .45); }, gap = (s, x, y, w, h = 3.4) => { const [m, n] = Q(x, y); p.fill(RB, m - w / 2, n - 1.4, m + w / 2, n + 1.4); p.text(s, m, n, h); }, wh = (x0, y0, x1, y1) => { const [m, n] = Q(x0, y1), [q, r] = Q(x1, y0); p.fill('#d5dade', m, n, q, r); }, DKT = '#1b1f22';
      const net = (x, y) => { const [m, n] = Q(x, y); for (const [q, r] of [[0, 2], [-3.4, -2], [3.4, -2]]) p.fill(W1, m + q - 1.6, n + r - .9, m + q + 1.6, n + r + .9); p.line(W1, .35, [m - 5.4, n], [m + 5.4, n]); };
      const lp = (s, x, y) => { t('LAMP', x, y, 3.6, W1, 'left'); if (s) { t('12V DC', x, y + 7, 2.4, W1, 'left'); t('MAX 5W', x, y + 13, 2.4, W1, 'left'); } }, onoff = (x, y, dy) => { t('ON', x + 3, y, 2.6, W1, 'left'); t('OFF', x + 3, y + dy, 2.6, W1, 'left'); const [m, n] = Q(x, y), [, r] = Q(x, y + dy); p.fill(W1, m - 3.4, n - .9, m - .2, n - .4); p.fill(W1, m - 2.6, n - .4, m - 1, n + .4); p.fill(W1, m - 3.4, r - 1, m - .2, r - .5); p.fill(W1, m - 2.6, r - .5, m - 1, r + 1); };
      const slits = (x0, y, n, st, h) => { for (let i = 0; i < n; i++) { const [m, q] = Q(x0 + i * st, y); p.round('#040405', m - 1.1, q - h / 2, m + 1.1, q + h / 2, .8); } };
      if (ES) { lp(1, 362, 289); lp(1, 1378, 287); { const [m, n] = Q(446, 482), [q, r] = Q(763, 326); p.fill('#2a2c33', m, n, q, r); p.line('#6d7177', .5, [m, n], [q, n]); }
        t('YAMAHA', 468, 273, 5.4); t('DIGITAL MIXING CONSOLE', 506, 269, 2.4, W1, 'left'); t('MODEL M7CL-48ES', 506, 275, 2.4, W1, 'left'); gap('', 0, 0, 0); t('DC POWER INPUT', 532, 353, 2.8); t('SEE INSTRUCTION MANUAL', 532, 358.6, 2); t('POWER', 696, 362, 3.8); onoff(690, 373, 6); t('AC IN', 696, 443, 3.8); t('CAUTION', 485, 446, 2.8, W1, 'left'); t('CONNECT DC SUPPLY CABLE BEFORE', 485, 452, 1.9, W1, 'left'); t('CONNECTING SIGNAL INPUT OR OUTPUT CABLE.', 485, 457, 1.9, W1, 'left'); slits(464, 472, 26, 5.4, 8);
        [['3', 814], ['2', 874], ['1', 936]].forEach(([s, x]) => { t('SLOT', x - 9, 276, 3.4); wh(x + 3, 272.6, x + 20, 279.4); t(s, x + 11.5, 276, 3, DKT); });
        fr(978, 310, 1024, 366); net(1003, 325); fr(1026, 310, 1112, 366); gap('MIDI', 1069, 313, 13); t('OUT', 1049, 324, 3); t('IN', 1088, 324, 3); fr(1114, 310, 1182, 366); gap('WORD CLOCK', 1146, 313, 36); t('OUT', 1129, 324, 3); t('IN', 1163, 324, 3); t('75Ω TERMINATED', 1163, 331.5, 1.8); fr(1236, 310, 1285, 366); wh(1236, 310, 1285, 326); t('2TR OUT', 1260, 314.6, 3, DKT); t('DIGITAL', 1260, 321.4, 3, DKT); t('AES/EBU', 1260, 331, 2);
        fr(978, 370, 1285, 423); wh(978, 370, 1285, 379); t('OMNI OUT +4dBu', 1127, 374.5, 3.6, DKT); for (let i = 0; i < 8; i++) t(String(8 - i), 998 + i * 37.7, 384, 3.2);
        fr(978, 424, 1129, 494); gap('EtherSound', 1055, 427.5, 26, 3.4); t('OUT', 1052, 435, 2.8); t('IN', 1086, 435, 2.8); t('3rd', 1111, 435, 2.8); [['TX', 1032], ['RX', 1040], ['TX', 1070], ['RX', 1078]].forEach(([s, x]) => t(s, x, 488, 1.9)); t('LINK/ACT', 1100, 488, 1.8); t('100', 1119, 488, 1.8); for (let r = 0; r < 2; r++) slits(982, 439 + r * 11, 6, 6.2, 5.6); for (let r = 0; r < 3; r++) slits(1138, 440 + r * 12, 6, 6.2, 5.6);
        fr(1318, 371, 1605, 422); gap('OMNI IN', 1462, 373.5, 24); for (let i = 0; i < 8; i++) t(String(8 - i), 1352 + i * 35, 380, 3); t('YAMAHA', 1782, 296, 27); t('DIGITAL MIXING CONSOLE', 1798, 329, 2.4, W1, 'right'); const [m, n] = Q(1836, 331); p.g.font = '600 9px "Times New Roman",Georgia,serif'; p.g.fillStyle = W1; p.g.textAlign = 'center'; p.g.textBaseline = 'middle'; p.g.fillText('M7CL-48ES', m - p.x0, p.y1 - n); }
      else { if (!M32) lp(0, 487, 407), fr(119, 526, 526, 678), gap('INPUT', 321, 529, 18, 4); lp(0, 1935, 406); { const [m, n] = Q(608, 686), [q, r] = Q(1061, 460); p.fill('#2a2c33', m, n, q, r); p.line('#8d9196', .6, [m, n], [q, n]); p.line('#4a4d53', .5, [m, r], [q, r]); }
        t('YAMAHA', 652, 383, 6); t('DIGITAL MIXING CONSOLE', 693, 379, 2.7, W1, 'left'); t('MODEL ' + (M32 ? 'M7CL-32' : 'M7CL-48'), 693, 387, 2.7, W1, 'left'); t('DC POWER INPUT', 732, 499, 3.2); t('SEE INSTRUCTION MANUAL', 732, 507, 2.2); for (const s of [-1, 1]) p.line(LN, .5, Q(732 + s * 55, 510), Q(732 + s * 55, 499), Q(732 + s * 44, 499)); t('CAUTION', 665, 630, 3, W1, 'left'); t('CONNECT DC SUPPLY CABLE BEFORE', 665, 640, 2.1, W1, 'left'); t('CONNECTING SIGNAL INPUT OR OUTPUT CABLE.', 665, 646, 2.1, W1, 'left'); slits(633, 666, 21, 10.2, 9);
        t('POWER', 966, 508, 4.2); onoff(960, 524, 7.4); t('AC IN', 966, 625, 4.2); p.line(LN, .5, Q(981, 418), Q(981, 376), Q(1044, 376)); p.line('#55585d', .5, Q(1093, 401), Q(1350, 401)); [['3', 1119], ['2', 1206], ['1', 1293]].forEach(([s, x]) => { t('SLOT', x, 390, 4); wh(x + 20, 385, x + 42, 395); t(s, x + 31, 390, 3.4, DKT); });
        fr(1365, 438, 1439, 523); net(1401, 457); fr(1441, 438, 1551, 523); gap('MIDI', 1496, 442, 14, 4); t('OUT', 1468, 458, 3.6); t('IN', 1523, 458, 3.6); fr(1554, 438, 1655, 523); gap('WORD CLOCK', 1604, 442, 38, 4); t('OUT', 1580, 458, 3.6); t('IN', 1629, 458, 3.6); t('75Ω', 1629, 466, 2); t('TERMINATED', 1629, 471, 2); fr(1657, 438, 1731, 523); gap('REMOTE', 1694, 442, 23, 4); fr(1732, 438, 1801, 523); wh(1732, 438, 1801, 456.5); t('2TR OUT', 1766, 443, 3.8, DKT); t('DIGITAL', 1766, 452, 3.6, DKT); t('AES/EBU', 1766, 463, 2.4);
        fr(1365, 524, 1801, 676); wh(1365, 524, 1801, 534); t('OMNI OUT +4dBu', 1583, 529, 4, DKT); for (let i = 0; i < 8; i++) { const x = 1395 + i * 53; t(String(8 - i), x, 540, 3.6); t(i > 1 ? String(16 - i) : i ? '15 (L)' : '16 (R)', x + (i > 1 ? 0 : 7), 617, 3.6); }
        fr(1850, 438, 2257, 523); gap('ST IN', 2052, 442, 18, 4); for (let i = 0; i < 4; i++) { const x = 1904 + i * 98.8; t(String(4 - i), x, 451.5, 3.6); t('R', x - 24, 451.5, 3.6); t('L', x + 25, 451.5, 3.6); for (const s of [-1, 1]) p.line(LN, .4, Q(x + s * 9, 451.5), Q(x + s * 19, 451.5)); }
        fr(1850, 525, 2257, 677); gap('INPUT', 2052, 528, 18, 4); fr(2274, 525, 2678, 677); gap('INPUT', 2476, 528, 18, 4); const nu = (x0, a, b, y0, y1) => { for (let i = 0; i < 8; i++) { t(String(a - i), x0 + 16 + i * 49.3, y0, 3.4); t(String(b - i), x0 + 16 + i * 49.3, y1, 3.4); } }; if (!M32) nu(150, 40, 48, 538, 616); nu(1882, 24, 32, 538, 615); nu(2307, 8, 16, 538, 615); t('YAMAHA', 2516, 415, 30); } }, { z: .03 * U, g: 3 }));
    const sc = L => many(R, null, at(L), screw(2.9, '#4a4c4f'), { z: .3 * U });
    if (ES) { many(R, 'lamp', at([[341, 289], [1358, 289]]), lampP(), o); many(R, 'dcin', at([[530, 404]]), dc(), o); many(R, 'ground', at([[594, 430]]), gnd(), o); many(R, 'powersw', at([[730, 367]]), psw(), o); many(R, 'acin', at([[730, 443]]), iecV(), o); many(R, 'network', at([[1003, 355]]), rj(), o); many(R, 'midi', at([[1049, 353], [1088, 353]]), din(), o); many(R, 'wclk', at([[1129, 356], [1163, 356]]), bnc(), o); many(R, 'tr2out', at([[1260, 349]]), xlrMl(), o); many(R, 'omniout', run(998, 8, 37.7, 403), xlrMl(), o); many(R, 'omniin', run(1342, 8, 35, 404), xlrF(), o);
      many(R, 'esnd', at([[1036, 458], [1074, 458]]), ether(), o); many(R, 'es3rd', at([[1111, 466]]), rj(), o); many(R, 'eslamps', at([[1032, 481], [1040, 481], [1070, 481], [1078, 481]]), [S(k.cyl(1.4 * U, .6 * U, pl('#3f7a4c', 1.6)))], o); many(R, 'es3lamps', at([[1100, 481], [1119, 481]]), [S(k.cyl(1.2 * U, .6 * U, pl('#3f7a4c', 1.6)))], o); many(R, 'slots', at([[815, 373], [874.5, 373], [936, 373]]), slotPlate(39.6, 119, 1), o);
      sc([[395, 268], [96, 292], [96, 473], [395, 473], [208, 497], [432, 348], [432, 459], [775, 459], [775, 348], [844, 276], [904, 276], [844, 468], [904, 468], [700, 497], [1298, 291], [1298, 470], [1298, 372], [1900, 291], [1900, 472], [1144, 497], [1388, 497], [1612, 497], [1853, 497]]); }
    else { const L2 = M32 ? [[1907, 406]] : [[458, 407], [1907, 406]]; many(R, 'lamp', at(L2), lampP(), o); many(R, 'dcin', at([[730, 580]]), dc(), o); many(R, 'ground', at([[821, 610]]), gnd(), o); many(R, 'powersw', at([[1015, 519]]), psw(), o); many(R, 'acin', at([[1014, 626]]), iecV(), o); many(R, null, at([[1015, 585], [1016, 665]]), [S(k.cyl(3.6 * U, 1.4 * U, metal('#d9dcdd', .3)))], o); many(R, 'network', at([[1404, 505]]), rj(), o); many(R, 'midi', at([[1469, 498], [1524, 498]]), din(), o); many(R, 'wclk', at([[1582, 505], [1630, 505]]), bnc(), o); many(R, 'remote', at([[1696, 506]]), dsub(), o); many(R, 'tr2out', at([[1769, 494]]), xlrMl(), o);
      many(R, 'omniout', [...run(1397, 8, 53, 571), ...run(1397, 8, 53, 649)], xlrMl(), o); many(R, 'stin', run(1882, 8, 49.4, 494), xlrF(), o); many(R, 'inputs', [...(M32 ? [] : [...run(150, 8, 49.4, 572), ...run(150, 8, 49.4, 649)]), ...run(1882, 8, 49.4, 571), ...run(1882, 8, 49.4, 649), ...run(2307, 8, 49.1, 571), ...run(2307, 8, 49.1, 649)], xlrF(), o); many(R, 'slots', at([[1135.5, 526], [1221.5, 526], [1308, 526]]), slotPlate(40.4, 119, 1), o);
      sc([...(M32 ? [[591, 670]] : [[111, 406], [536, 406], [111, 667], [536, 667], [268, 708]]), [614, 707], [591, 492], [591, 648], [973, 706], [1078, 492], [1078, 647], [1289, 706], [1605, 706], [1822, 405], [1823, 666], [1909, 706], [2267, 706], [2623, 707], [2687, 406], [2687, 665], [1177, 388], [1263, 388], [1178, 666], [1265, 666]].slice(M32 ? 1 : 0)); }
    /* upper edge of the back with the air slots */
    const G = k.group(scene, 0, yOf(189.5), zOf(685)); G.rotation.order = 'YXZ'; G.rotation.set(-Math.atan2(3, 25.5), Math.PI, 0); const vents = (ES ? [[143, 358], [474, 690], [747, 968], [1022, 1244], [1371, 1592], [1635, 1853]].map(([a, b]) => [Q(a, 0)[0], Q(b, 0)[0]]) : [...(M32 ? [] : [[169, 485]]), [649, 959], [1038, 1349], [1431, 1741], [1926, 2236], [2303, 2610]].map(([a, b]) => [Q(a, 0)[0], Q(b, 0)[0]]));
    sheet(G, -IN, .3, IN, 25.4, 3.2, p => { p.fill('#2b2d33', -900, -5, 900, 50); for (const [a, b] of vents) for (let i = 0; i < 31; i++) { const x = a + (b - a) * i / 30; p.fill('#040405', x - 1.2, 7, x + 1.2, 18); } for (const x of ES ? [406, 1307] : [551, 1836]) { const m = Q(x, 0)[0]; if (m > -IN + 9) p.line('#0a0b0c', .7, [m, 0], [m, 30]); } }, { z: .05 * U, g: 2 }); }
  /* back of the display section */
  { const [d0, h0] = v(640, 468), [d1, h1] = v(497, 370), a = Math.atan2(h1 - h0, d1 - d0), L = Math.hypot(d1 - d0, h1 - h0), g = k.group(scene, 0, yOf(269), zOf(550.2)); g.rotation.y = Math.PI; many(g, null, [HO0 + 14, (HO0 + HO1) / 2, HO1 - 14].map(x => [-x, -18]), screw(3, '#4a4c4f'), { z: .1 * U }); }
  unsure(scene, 'underside', 0, yOf(-40), zOf(350), [0, -1, 0]);
  k.screens.push(s => { if (s && s.main && s.model != model) document.querySelector('#sim')?.contentWindow?.postMessage({ guide: { act: 'model-' + model } }, '*'); });
}

Guide({ ...CONTENT, build });
}
