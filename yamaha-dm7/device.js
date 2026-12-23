/* Yamaha DM7: 3D model and the Guide() call. Texts are in content.js, screen pictures in screens.js.
   Scale: U = 1/75 scene unit per mm. Overall 793 x 324 x 564 mm (W x H x D), Owner's Manual page 20.
   Shape: measured from the vector dimension drawings (Owner's Manual p. 20, Reference Manual p. 34, 37, 41),
   finish and small parts from the maker's square-on photos.
   x = mm from the centre, d = mm from the front edge, h = mm in the drawing; the feet lift everything by 12.3 mm. */
{
const U = 1 / 75, LIFT = 12.3, TILT = 52 * Math.PI / 180, SL = 1 / Math.cos(TILT);
const yOf = h => (h + LIFT) * U, zOf = d => (282 - d) * U;
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';
const PITCH = 21.02;
const FULL = [{ x: -339.1, c: -74, screen: -223.5, id: 'L' }, { x: -27.3, c: 237.8, screen: 88.2, id: 'C' }];   // first strip, centre column, screen centre
const LIT = { green: '#00d890', salmon: '#ff7a4c', grey: '#a4a4a4', cyan: '#12b4cc' };

/* The DM7 Compact is the same body, narrower, with one bay. Its parts moved as whole groups; the distances (mm) come from
   laying the two drawings of the Owner's Manual page 20 over each other: DB bay C, DM main section and power, DD digital connectors. */
function build(k, model) {
  const CT = model == 'control', CP = model == 'compact', DB = CP ? -150.1 : 0, DM = CP ? -162.4 : 0, DD = CP ? -53.5 : 0, W = CT ? 180 : CP ? 430.8 : 756, HW = W / 2, CK = HW - 378;
  const BAYS = CP ? [FULL[1]].map(b => ({ x: b.x + DB, c: b.c + DB, screen: b.screen + DB, id: 'C' })) : FULL, MAIN = { x: 283.3 + DM, n: 4, screen: 314.8 + DM }, one = CP ? 1 : 0;
  const T = k.T, scene = k.scene, lin = hex => new T.Color(hex).convertSRGBToLinear();
  scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55));
  const back = new T.DirectionalLight('#ffffff', .75); back.position.set(3, 5, -12); scene.add(back);

  /* ---- materials: colours sampled from the photos, GAIN fits them to the studio light ---- */
  const GAIN = .33, pm = {}, G = 1.25;
  const pl = (hex, g = 1) => pm[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g) });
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
  const pen = (g, x0, y1) => { const X = x => x - x0, Y = y => y1 - y, o = { g,
    fill: (c, a, b, x, y) => { g.fillStyle = c; g.fillRect(X(a), Y(y), x - a, y - b); },
    path: (a, b, x, y, r = 1) => { const p = X(a), q = Y(y), w = x - a, h = y - b; g.beginPath(); g.moveTo(p + r, q); g.arcTo(p + w, q, p + w, q + h, r); g.arcTo(p + w, q + h, p, q + h, r); g.arcTo(p, q + h, p, q, r); g.arcTo(p, q, p + w, q, r); g.closePath(); },
    round: (c, a, b, x, y, r) => { o.path(a, b, x, y, r); g.fillStyle = c; g.fill(); }, box: (c, a, b, x, y, r = 1, w = .35) => { o.path(a, b, x, y, r); g.strokeStyle = c; g.lineWidth = w; g.stroke(); },
    line: (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.stroke(); },
    dot: (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Y(y), r, 0, 7); g.fill(); },
    text: (s, x, y, h, c = '#d6d6d6', al = 'center') => { g.fillStyle = c; g.font = `600 ${h * 1.38}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, X(x), Y(y) + h * .06); } }; return o; };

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

  /* ================= body: cross-section of the drawing, 756 mm wide ================= */
  const slab = (pts, w, mat, x = 0) => { const o = k.plate(pts.map(([d, h]) => [d * U, (h + LIFT) * U]), w * U, mat, 0); o.rotation.y = Math.PI / 2; o.position.set((x - w / 2) * U, 0, 282 * U); scene.add(o); return o; };
  const curve = (p, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = (1 - t) ** 3, b = 3 * t * (1 - t) ** 2, c = 3 * t * t * (1 - t), e = t ** 3; return [0, 1].map(j => a * p[0][j] + b * p[1][j] + c * p[2][j] + e * p[3][j]); });
  slab([...(CT ? [[39, 2.8], [39, 60]] : [[36, 2.8], [33.9, 6.9], [15.6, 52.4], [30, 60]]), [47.3, 95], [48.6, 96.8], [311.7, 96.8], [314, 95.2], [317, 95.2], [318.5, 96.5], [461.6, 279.7], [470, 279.7], [470, 250], [530.5, 229], [552, 94], [552, 2.8]], W, pl('#3a3a3a'));
  slab([[13.6, 52.4], [1.3, 80], ...curve([[1.3, 80], [1.1, 80.5], [-2.7, 88.6], [3.8, 98.7]].map((p, i) => i == 3 ? [12.8, 98.5] : i == 2 ? [3.8, 98.7] : i == 1 ? [-2.7, 88.6] : p)).slice(1), [47.3, 98.5], [47.3, 60]], W - .6, pl('#2d2d2d'));   // arm pad
  { // grain of the arm pad
    const map = tex(1024, 128, (g, w, h) => { g.fillStyle = '#2d2d2d'; g.fillRect(0, 0, w, h); let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() > .5 ? '#353535' : '#262626'; g.fillRect(rnd() * w, rnd() * h, 1.5 + rnd() * 3, 1); } });
    map.wrapS = map.wrapT = T.RepeatWrapping; map.repeat.set(4, 1); const m = new T.Mesh(new T.PlaneGeometry((W - 2) * U, 34 * U), printed(map)); const f = k.face(scene, 'top', 0, yOf(98.5), 0); k.put(f, m, 0, (30 - 282) * U, .002); m.receiveShadow = true;
  }
  slab([[435.8, 279.7], [447, 311], [520, 264.5], [530.8, 231.8], [500, 235], [461.6, 279.7]], W, pl('#5c5c5c'));   // hood
  slab([[519.7, 265], [520.4, 264.9], [531.5, 231.4], [530.6, 231.4]], W, pl('#434343'));
  { const f = new T.Group(); f.rotation.x = Math.atan2(11.2, 31.3) * -1; f.position.set(0, yOf(295.3), zOf(441.2)); scene.add(f);   // front of the hood
    k.put(f, k.box((W - 1) * U, 32.6 * U, .01, pl('#17171a')), 0, 0, .004);
    if (!CT) { const led = new T.Group(); const b = k.box((W - 90) * U, .02, 7 * U, new T.MeshBasicMaterial({ color: '#f4fbff', toneMapped: false })); led.add(b); led.position.set(0, yOf(278.9), zOf(446)); scene.add(led); k.part('led', led, { press: 0, zoom: 12, n: [0, -.35, .94], el: .2, at: [0, 0, 0] }); } }

  /* ---- side cheeks: a height field over the side outline ---- */
  if (!CT) {
    const inter = (tab, v) => { if (v <= tab[0][0]) return tab[0][1]; for (let i = 1; i < tab.length; i++) if (v <= tab[i][0]) { const [a, b] = tab[i - 1], [c, e] = tab[i]; return b + (e - b) * (v - a) / (c - a); } return tab.at(-1)[1]; };
    const upF = [...curve([[1.3, 80], [1.6, 89.5], [5.5, 96.9], [12.3, 96.9]]), [297.7, 96.9], ...curve([[297.7, 96.9], [365.7, 151.2], [416.9, 226.7], [442.1, 310]], 20).slice(1), [446.6, 311.7], [520, 265]];
    const rearC = [[522.5, 262], ...curve([[522.5, 262], [543.1, 189.9], [552.6, 145.7], [557.3, 97]], 16).slice(1), ...curve([[557.3, 97], [557.6, 80], [556.9, 60], [556.4, 51.9]], 4).slice(1), [554.6, 8.8]];
    const outline = [[33.9, 6.9], ...upF, ...rearC], top = [...upF, ...rearC.slice(0, 17)], D1 = 557.2;
    const topAt = d => d < 1.3 ? 80 : inter(top, d), botAt = d => d < 33.9 ? 80 - (d - 1.3) / 32.6 * 73.1 : d < 553.5 ? 6.9 + (d - 33.9) / 520 * 1.9 : d < 554.6 ? 8.8 : inter(rearC.slice().reverse().filter(p => p[1] <= 97), 0) && 8.8 + (d - 554.6) / 2.7 * 88;
    const seg = outline.map((p, i) => [p, outline[(i + 1) % outline.length]]), edge = (d, h) => { let m = 1e9; for (const [a, b] of seg) { const ux = b[0] - a[0], uy = b[1] - a[1], t = Math.max(0, Math.min(1, ((d - a[0]) * ux + (h - a[1]) * uy) / (ux * ux + uy * uy || 1))), q = Math.hypot(d - a[0] - t * ux, h - a[1] - t * uy); if (q < m) m = q; } return m; };
    const byH = [[0, 370.5], [10, 390.1], [20, 392.1], [40, 394.6], [60, 396], [90, 396.7], [150, 396.1], [200, 395.2], [250, 393.7], [300, 391.7], [312, 391.2]], byD = [[0, 392], [24, 394], [150, 394], [204, 395], [252, 396.2], [288, 396.7], [470, 396.7], [516, 396], [540, 395.2], [558, 394.3]];
    const fc = [[0, 20], [76.7, 29.4], [175.6, 41.2], [245.2, 63.2], [291.6, 91.3], [297, 97]], rc = [[23.3, 445.3], [59.7, 463.7], [103.6, 482.4], [147.6, 506.8], [183.7, 538.3]];
    const cx = (d, h) => { let x = Math.min(inter(byH, h + 0), inter(byD, d)) ; const e = edge(d, h), r = 11.5; if (d < 297 && h > inter(fc, d)) x -= 5.7 * (h - inter(fc, d)) / Math.max(8, 91 - inter(fc, d)); if (h > 12 && h < 190) { const c = inter(rc, h); if (d > c) x -= Math.min(8, 8 * (d - c) / Math.max(12, 551 - c)) * Math.min(1, (h - 12) / 26); } if (e < r) x -= (r - Math.sqrt(r * r - (r - e) ** 2)) * .95; return Math.max(380, x); };
    const NU = 300, NV = 90;
    for (const side of [1, -1]) {
      const pos = [], idx = [], n = NV + 3;
      for (let i = -1; i <= NU + 1; i++) for (let j = -1; j <= NV + 1; j++) { const t = Math.max(0, Math.min(1, i / NU)), v = Math.max(0, Math.min(1, j / NV)), d = 1.4 + (D1 - 1.5) * (t - .55 * (t - (1 - Math.cos(Math.PI * t)) / 2)), lo = botAt(d), hi = topAt(d), h = lo + (hi - lo) * (v - .65 * (v - (1 - Math.cos(Math.PI * v)) / 2)), wall = i < 0 || j < 0 || i > NU || j > NV; pos.push(side * (wall ? HW : cx(d, h) + CK) * U, yOf(h), zOf(d)); }
      for (let i = 0; i < NU + 2; i++) for (let j = 0; j < NV + 2; j++) { const a = i * n + j, b = a + n; side > 0 ? idx.push(a, b, a + 1, b, b + 1, a + 1) : idx.push(a, a + 1, b, b, a + 1, b + 1); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const m = new T.Mesh(g, new T.MeshPhongMaterial({ color: lin('#363636').multiplyScalar(GAIN), specular: '#020202', shininess: 14, side: T.DoubleSide })); m.castShadow = m.receiveShadow = true; scene.add(m);
      const f = k.face(scene, side > 0 ? 'rear' : 'front'), px = d => side * (d - 282) * U;
      for (const d of [63, 263.5, 518.5]) { const s = new T.Group(); s.add(k.cyl(4.6 * U, .03, pl('#0c0c0c'))); s.add(k.cyl(3.6 * U, .045, metal('#5a5a5a', .5))); s.add(k.put(s, k.cyl(1.5 * U, .004, pl('#000000'), { seg: 6 }), 0, 0, .045)); k.put(f, s, px(d), yOf(36), (cx(d, 36) + CK) * U - .02); }
      k.put(f, k.ring(33 * U, 32 * U, .006, pl('#4a4a4a')), px(447), yOf(170), (cx(447, 170) + CK) * U + .006);   // round field of the emblem, left blank
    }
  }
  /* feet */
  for (const x of CT ? [-66, 66] : [-353 - CK, 353 + CK]) for (const d of [91, 505]) { const o = k.rbox(24.6 * U, 32 * U, 14.4 * U, 3 * U, pl('#141414'), .015); const f = k.face(scene, 'bottom', x * U, 14.5 * U, zOf(d)); f.add(o); }

  /* ================= faces ================= */
  const top = k.face(scene, 'top', 0, yOf(96.8), 0), P = (x, d) => [x, d - 282];
  const panel = k.group(scene, 0, yOf(96.5), zOf(318.5)); panel.rotation.x = -(Math.PI / 2 - TILT);
  const front = k.group(scene, 0, yOf(6.9), zOf(33.9)); front.rotation.x = Math.atan2(18.3, 45.5); const F = (x, H) => [x, (H - LIFT - 6.9) * 1.078];
  const rearLow = k.face(scene, 'right', 0, yOf(0), zOf(552)), R = (x, h) => [-x, h];
  const rearUp = k.group(k.face(scene, 'right', 0, yOf(94), zOf(552))); rearUp.rotation.x = -Math.atan2(21, 137.8); const RU = (x, h) => [-x, (h - 94) * 1.0115];
  const tz = { n: [0, -.25, .97] };

  /* ================= control surface: print ================= */
  const strips = Array.from({ length: 12 }, (_, i) => i), LIGHT = '#666666', DARK = '#484848', LINE = '#b2b2b2';
  const SCALE = [[177.8, '10'], [165.5, '5'], [153.5, '0'], [141.5, '5'], [130, '10'], [118.3, '20'], [106.8, '30'], [95.3, '40'], [89.9, '50'], [84.3, '60'], [79.1, '∞']], MINOR = [171.6, 135.7, 124.1, 112.5, 101];
  const strip = (p, x, i, name, y = d => d - 282) => { // x = key centre
    p.fill(i % 2 ? DARK : LIGHT, x - 11.4, y(48), x + 9.62, y(312)); const f = x - 1.5;
    SCALE.forEach(([d, s], n) => { p.line('#c4c4c4', .42, [f - 6.4, y(d)], [f + 5.2, y(d)]); p.text(s, f + 8.7, y(d), 2.3, '#c9c9c9'); });
    MINOR.forEach(d => p.line('#a0a0a0', .28, [f - 5, y(d)], [f + 4.4, y(d)]));
    for (const d of [268.2, 267.2, 266.2, 252.4, 251.4, 250.4]) p.line('#9a9a9a', .28, [x - 11.4, y(d)], [x + 9.6, y(d)]);
    p.text(name, x - 1, y(57.8), 2.9, '#bdbdbd');
  };
  const edges = (p, x, n, y0, y1) => { for (let i = 0; i <= n; i++) p.line(LINE, i % n ? .8 : 1.25, [x - 11.4 + i * PITCH, y0], [x - 11.4 + i * PITCH, y1]); };
  const column = (p, c) => { const y = d => d - 282;
    p.round('#8f8f8f', c - 16, y(288), c + 16, y(305), 1.6); for (let i = 0; i < 12; i++) p.line('#2a2a2a', .45, [c - 15, y(304.2 - i * .4)], [c - 15 + (12 - i) * .42, y(304.2 - i * .4)]);
    p.text('SHIFT', c - .5, y(275), 2.5); p.text('USER DEFINED KEYS', c, y(253.4), 2.5); p.round('#5b5b5b', c - 19, y(237.5), c + 19, y(249.9), 1.4); p.text('BANK', c - 13, y(243.8), 2.5);
    [[67, 5], [128, 3], [189, 1]].forEach(([d, n]) => { p.text(n, c - 10, y(d + 7.6), 2.3); p.text(n + 1, c + 10, y(d + 7.6), 2.3); p.line('#777777', .3, [c, y(d + 8)], [c, y(d - 9)]); });
    for (const d of [171, 110]) p.line('#777777', .3, [c - 19, y(d)], [c + 19, y(d)]);
  };
  if (!CT) { const b = BAYS[0], x0 = b.x - 11.4 - .8, draw = p => { p.fill('#3a3a3a', x0, -240, x0 + 311.8, 40); strips.forEach(i => strip(p, b.x + i * PITCH, i, i + 1)); edges(p, b.x, 12, -240, 40); column(p, b.c); };
    let map; for (const q of BAYS) { const s = q.x - b.x; map = sheet(top, x0 + s, 48.8 - 282, x0 + s + 311.6, 311.7 - 282, 8.5, draw, { map }); }
    sheet(top, MAIN.x - 12.2, 48.8 - 282, MAIN.x + 73.6, 311.7 - 282, 8.5, p => { p.fill('#3a3a3a', 0, -240, 400, 40); 'ABCD'.split('').forEach((s, i) => strip(p, MAIN.x + i * PITCH, i, s)); edges(p, MAIN.x, 4, -240, 40); }); }

  /* ================= keys ================= */
  /* One row of keys: black well, metal-look cap (its colour shows the lit state) and a dark face with the print. */
  const lamps = [];
  const face1 = (w, h, label) => tex(w * 26, h * 26, (g, W, H) => { g.fillStyle = '#2b2b2b'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f2f2f2'; if (label) { g.font = `600 ${H * .78}px Barlow,Arial,sans-serif`; g.fillText(label, W / 2, H / 2 + H * .05, W * .9); } else { const s = H * .36; g.fillStyle = '#c4c4c4'; g.fillRect((W - s) / 2, (H - s) / 2, s, s); } });
  const keys = (face, id, pts, w, h, label, colour, o = {}) => {
    const lipT = 1.3, lipB = 2.5, fw = w - 2.6, fh = h - lipT - lipB, fy = (lipB - lipT) / 2;
    const map = face1(fw, fh, label);
    many(face, id, pts, [S(k.rbox((w + 3) * U, (h + 2.4) * U, .012, 1.1 * U, pl('#060606'), .002)), { geo: new T.PlaneGeometry(fw * U, fh * U), mat: glow(map), z: 3.4 * U + .003, ink: 1 }].map((l, i) => (i && l.geo.translate(0, fy * U, 0), l)), { ...tz, ...o });
    const geo = k.rbox(w * U, h * U, 3.4 * U, .9 * U, '#fff', .8 * U).geometry, m = new T.InstancedMesh(geo, new T.MeshPhongMaterial({ specular: '#111', color: new T.Color(1, 1, 1).multiplyScalar(GAIN) }), pts.length), M4 = new T.Matrix4(), g = new T.Group();
    pts.forEach(([x, y], i) => { M4.makeTranslation((x - pts[0][0]) * U, (y - pts[0][1]) * U, 0); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(1, 1, 1)); }); m.castShadow = m.receiveShadow = true; g.add(m); k.put(face, g, pts[0][0] * U, pts[0][1] * U, 0); k.part(id, g, { press: 1, ...tz, ...o });
    const paint = st => { pts.forEach((_, i) => { const c = LIT[colour(i, st)] ? colour(i, st) : 'grey'; m.setColorAt(i, lin(LIT[c]).multiplyScalar(c == 'grey' ? 1 : 1.75)); }); m.instanceColor.needsUpdate = true; }; paint({}); lamps.push(paint);
  };
  k.screens.push(s => lamps.forEach(f => f(s)));
  const X12 = b => strips.map(i => b.x + i * PITCH), XM = [0, 1, 2, 3].map(i => MAIN.x + i * PITCH), row = (xs, d) => xs.map(x => P(x, d));
  const allX = BAYS.flatMap(X12), sel = (i, s) => i < 12 ? (s.L?.sel ?? 0) == i : (s.C?.sel ?? 0) == i - 12, tag = (i, s) => !((i < 12 ? s.L : s.C)?.off || []).includes(i % 12);
  if (!CT) {
  keys(top, 'sel', row(allX, 260), 14.7, 9.9, 'SEL', (i, s) => sel(i, s) ? 'green' : 'grey', { zoom: 5 });
  keys(top, 'cue', row(allX, 242), 10.7, 7.9, 'CUE', () => 'grey', { zoom: 5 });
  keys(top, 'on', row(allX, 222.8), 14.7, 9.9, 'ON', (i, s) => tag(i, s) ? 'salmon' : 'grey', { zoom: 5 });
  keys(top, 'mainkeys', row(XM, 260), 14.7, 9.9, 'SEL', () => 'grey', { zoom: 6 }); keys(top, 'mainkeys', row(XM, 242), 10.7, 7.9, 'CUE', () => 'grey', { zoom: 6 }); keys(top, 'mainkeys', row(XM, 222.8), 14.7, 9.9, 'ON', () => 'salmon', { zoom: 6 });

  }
  /* encoders */
  const scal = (r, n, a) => Array.from({ length: n * 6 }, (_, i) => { const t = i / (n * 6) * Math.PI * 2, q = r - a * Math.pow(Math.abs(Math.sin(t * n / 2)), 6); return [Math.cos(t) * q * U, Math.sin(t) * q * U]; });
  const lathe = (pts, mat, seg = 40) => { const g = new T.LatheGeometry(pts.map(([r, z]) => new T.Vector2(r * U, z * U)), seg); g.rotateX(Math.PI / 2); mat = mat.clone(); mat.side = T.DoubleSide; const m = new T.Mesh(g, mat); return m; };
  const enc = [S(lathe([[0, 0], [6.9, 0], [6.9, 1.6], [6.1, 3], [5, 4.4], [0, 4.4]], pl('#1d1d1d'))), S(k.plate(scal(5.7, 12, .75), 11 * U, pl('#161616'), .5 * U), null, 4 * U), S(k.cyl(4.5 * U, 1.1 * U, pl('#3c3c3c')), null, 15 * U)];
  if (CT) return buildControl({ k, T, U, P, R, RU, F: null, top, panel, rearLow, rearUp, scene, sheet, pen, tex, pl, metal, glow, S, many, keys, scal, lathe, enc, FONT, SCALE, MINOR, PITCH, DARK, LIGHT, LINE, tz, xlr, fan, iecLayers, rockerLayers, capLayers, unsure, HW });
  const arcs = (xs, cols) => xs.forEach((x, i) => { const s = new T.Shape(); s.moveTo(-4.9 * U, .9 * U); s.quadraticCurveTo(0, -.2 * U, 4.9 * U, .9 * U); s.lineTo(4.9 * U, -1.3 * U); s.quadraticCurveTo(0, -3 * U, -4.9 * U, -1.3 * U); s.closePath(); const m = new T.Mesh(new T.ShapeGeometry(s), new T.MeshBasicMaterial({ color: cols[i], toneMapped: false })); m.userData.ink = 1; m.userData.part = i < 24 && xs == allX ? 'encoder' : 'mainenc'; const p = P(x, 277); k.put(top, m, p[0] * U, p[1] * U, .012); });
  arcs(allX, [...(CP ? [] : Array(12).fill('#ffffff')), ...Array(6).fill('#ff5a5a'), ...Array(3).fill('#ffd84a'), ...Array(3).fill('#19e6a4')]); arcs(XM, ['#ffffff', '#6fa0ff', '#19e6a4', '#ff7a70']);
  many(top, 'encoder', row(allX, 287.2), enc, { turn: 1, press: 0, zoom: 5, ...tz }); many(top, 'mainenc', row(XM, 287.2), enc, { turn: 1, press: 0, zoom: 5, ...tz });

  /* faders: slot, stem and the cap with two hollows and a centre line */
  const slot = [S(k.rbox(3 * U, 113 * U, .008, 1 * U, pl('#040404'), .001))];
  const slotY = (71 + 184) / 2; many(top, null, [...allX, ...XM].map(x => P(x - 1.5, slotY)), slot);
  function capLayers(c) { const half = [[13, 1.4], [13, 5.8], [12.2, 7], [11, 6.7], [9.4, 5.6], [7, 4.9], [4.4, 5.2], [2, 6.4], [.9, 6.9]], prof = [...half, ...half.map(([a, b]) => [-a, b]).reverse()];
    const cap = k.plate(prof.map(([a, b]) => [a * U, b * U]), 13.4 * U, metal('#c2c6c6', .3, .85), .5 * U).geometry; cap.rotateX(Math.PI / 2); cap.rotateZ(Math.PI / 2); cap.computeBoundingBox(); const bb = cap.boundingBox; cap.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, 0);
    return [S(k.rbox(11.6 * U, 24 * U, 2.2 * U, .8 * U, pl('#1a1a1a'), .2 * U)), { geo: cap, mat: metal('#c2c6c6', .3, .85), z: .4 * U }, { geo: k.box(13.5 * U, 1.1 * U, .4 * U, '#000').geometry, mat: new T.MeshBasicMaterial({ color: c, toneMapped: false }), z: 7.2 * U, ink: 1 }];
  }
  { many(top, 'fader', allX.map(x => P(x - 1.5, 153.5)), capLayers('#111111'), { zoom: 5.5, press: 0, ...tz }); many(top, 'mainfader', XM.map(x => P(x - 1.5, 153.5)), capLayers('#b3262a'), { zoom: 5.5, press: 0, ...tz }); }

  /* centre columns */
  const cols = BAYS.map(b => b.c), both = (dx, d) => cols.map(c => P(c + dx, d));
  { const ch = metal('#f2f4f4', .12, 1), l = [S(lathe([[0, 0], [8.6, 0], [8.6, 1], [7, 2.2], [5.8, 4.6], [5.4, 5.4], [0, 5.4]], ch)), S(k.plate(scal(5.6, 14, .8), 9.6 * U, ch, .5 * U), null, 5 * U), S(lathe([[5, 14.2], [4.7, 15.8], [3.4, 16.5], [0, 16.5]], ch))];
    many(top, 'touchturn', both(0, 297.3), l, { turn: 1, press: 0, zoom: 4.5, ...tz });
    cols.forEach((c, i) => { const m = k.box(8.5 * U, 4 * U, .01, new T.MeshBasicMaterial({ color: i || CP ? '#ff6a6a' : '#ffffff', toneMapped: false })); m.userData.ink = 1; m.userData.part = 'touchturn'; const p = P(c, 288.8); k.put(top, m, p[0] * U, p[1] * U, .008); }); }
  keys(top, 'shift', both(0, 267), 10.7, 8, '', () => 'grey', { zoom: 5 }); keys(top, 'udkbank', both(0, 243.8), 10.7, 8, '', (i, s) => i || CP ? 'grey' : 'green', { zoom: 5 });
  const udkPts = c => [[-10, 189], [10, 189], [-10, 128], [10, 128], [-10, 67], [10, 67]].map(([dx, d]) => P(c + dx, d));
  keys(top, 'udk', cols.flatMap(udkPts), 10.7, 8, '', i => i == 0 && !CP ? 'green' : 'grey', { zoom: 6 });
  const LC = [[[['IN', '1', '-12'], ['IN', '13', '-24']], [['IN', '25', '-36'], ['IN', '37', '-48']], [['IN', '49', '-60'], ['', '→', '61-120', 1]]], [[['SENDS ON', 'FADER', 'MIX 1', 'THIS BAY'], ['SENDS ON', 'FADER', 'MIX 2', 'THIS BAY']], [['TALKBACK', 'ON', 'LATCH', 'CURRENT'], ['MUTE', '', '1', 'ON']], [['SCENE', 'DEC', 'RECALL', ''], ['SCENE', 'INC', 'RECALL', '']]]];
  const BARS = [[['#23e8c0', '#23e8c0'], ['#23e8c0', '#23e8c0'], ['#23e8c0', '#9a9a9a']], [['#23e8c0', '#5b8dff'], ['#ff5ad2', '#ff5a5a'], ['#23e8c0', '#23e8c0']]];
  cols.forEach((c, n) => [214, 152.9, 91.85].forEach((d, r) => { const b = n + one;
    const g = new T.Group(); g.add(k.rbox(41 * U, 24.5 * U, .022, 1.2 * U, pl('#0a0a0a'), .004));
    const s = new T.Mesh(new T.PlaneGeometry(38 * U, 14.2 * U), new T.MeshBasicMaterial({ toneMapped: false, map: tex(760, 284, (g, W, H) => { g.fillStyle = '#e4ebff'; g.fillRect(0, 0, W, H); const I = '#4453b8'; LC[b][r].forEach((t, i) => { const x = i * 380; g.textAlign = 'center'; g.textBaseline = 'middle'; if (b == 0) { if (t[3]) { g.fillStyle = I; g.fillRect(x + 8, 12, 364, 260); g.fillStyle = '#fff'; g.font = `600 100px ${FONT}`; g.fillText('→', x + 190, 85); g.font = `600 84px ${FONT}`; g.fillText(t[2], x + 190, 200); } else { g.strokeStyle = '#9fb0e6'; g.lineWidth = 3; g.strokeRect(x + 10, 14, 360, 256); g.fillStyle = I; g.font = `600 62px ${FONT}`; g.fillText('IN', x + 190, 75); g.textAlign = 'right'; g.font = `600 100px ${FONT}`; g.fillText(t[1], x + 215, 195); g.textAlign = 'left'; g.font = `600 58px ${FONT}`; g.fillText(t[2], x + 222, 200); } } else { g.fillStyle = I; g.fillRect(x + 8, 8, 364, 66); g.fillStyle = '#fff'; g.font = `600 58px ${FONT}`; g.fillText(t[0], x + 190, 43); g.fillStyle = I; [1, 2, 3].forEach(n => g.fillText(t[n], x + 190, 43 + n * 68)); } }); g.fillStyle = I; g.fillRect(376, 20, 8, 244); }) })); s.userData.ink = 1; k.put(g, s, 0, 3.1 * U, .024);
    BARS[b][r].forEach((col, i) => { const m = new T.Mesh(new T.PlaneGeometry(15.4 * U, 2.8 * U), new T.MeshBasicMaterial({ color: col, toneMapped: false })); m.userData.ink = 1; k.put(g, m, (i ? 10.5 : -10.5) * U, -9.4 * U, .024); });
    const p = P(c, d); k.put(top, g, p[0] * U, p[1] * U, 0); k.part('udkdisplay', g, { press: 0, zoom: 4.5, ...tz });
  }));

  /* ================= display panel ================= */
  { const b = BAYS[0]; let map; for (const q of BAYS) map = sheet(panel, q.x - 12.2, 0, q.x - 12.2 + 254.5, 20.3, 10, p => { p.fill('#5a5a5a', q.x - 20, 0, q.x + 300, 30); strips.forEach(i => { const x = q.x + i * PITCH; p.fill(i % 2 ? DARK : LIGHT, x - 11.4, 0, x + 9.62, 21); p.text(i + 1, x, 11, 3.2, '#bdbdbd'); }); edges(p, q.x, 12, 0, 21); }, { map });
    sheet(panel, MAIN.x - 12.2, 0, MAIN.x + 73.6, 20.3, 10, p => { p.fill('#5a5a5a', 0, 0, 400, 30); 'ABCD'.split('').forEach((s, i) => { const x = MAIN.x + i * PITCH; p.fill(i % 2 ? DARK : LIGHT, x - 11.4, 0, x + 9.62, 21); p.text(s, x, 11, 3.2, '#bdbdbd'); }); edges(p, MAIN.x, 4, 0, 21); });
    let m2; for (const c of cols) m2 = sheet(panel, c - 19, 3, c + 21, 196, 11, p => { p.fill('#5a5a5a', c - 40, 0, c + 40, 200); const x = c + 1.7; p.text('TOUCH AND TURN', c, 11, 3); p.round('#6d6d6d', x - 10, 87.5, x + 10, 162, 2); [['HOME', 188], ['FADER BANK', 165.8], ['IN', 159], ['OUT', 141.4], ['DCA/DAW', 123.8], ['CUSTOM', 106.4], ['SENDS ON', 82.6], ['FADER', 79], ['ENCODER', 57.6], ['MODE', 54]].forEach(([s, y]) => p.text(s, x, y, 2.6)); p.line('#a8a8a8', .5, [x - 10, 63.5], [x + 6, 63.5]); p.fill('#8a8a8a', x + 7, 63.2, x + 10, 76); for (const y of [73.5, 70.8, 68.1, 65.4]) p.dot('#2a2a2a', x + 8.5, y, .75); }, { map: m2 });
  }
  { const f = new T.Mesh(new T.PlaneGeometry(W * U, 232.4 * U), pl('#5a5a5a')); f.receiveShadow = true; k.put(panel, f, 0, 116.2 * U, .001); }   // paint of the display panel
  const pk = (id, s, col) => keys(panel, id, cols.map(c => [c + 1.7, s]), 10.7, 8.4, '', col, { zoom: 5, n: [0, 0, 1] });
  pk('home', 179.1, () => 'grey'); ['in', 'out', 'dca', 'custom'].forEach((n, i) => keys(panel, 'faderbank', cols.map(c => [c + 1.7, 149.8 - 17.57 * i]), 10.7, 8.4, '', (b, s) => ((b ? s.C : s.L)?.bank || 0) == i ? 'green' : 'grey', { zoom: 6, n: [0, 0, 1] }));
  pk('sof', 70, () => 'grey'); pk('encmode', 45, () => 'grey');
  const display = (id, x, s, ow, oh, iw, ih, px, draw) => { const g = new T.Group(); g.add(k.frame(ow * U, oh * U, .05, 2.45 * U, 1 * U, pl('#161616'))); const b = k.box(iw * U, ih * U, .006, pl('#000000')); g.add(b); const c = k.screen(iw * U, ih * U, px, draw); k.put(g, c, 0, 0, .012); redraw.push(() => k.screens.forEach(f => f({}))); k.put(panel, g, x * U, s * U, 0); k.part(id, g, { press: 0, zoom: id == 'utility' ? 8 : 10, n: [0, 0, 1], az: 0, el: 0 }); };
  if (!CP) display('screenL', BAYS[0].screen, 105.2, 268.3, 170.2, 263.4, 164.2, 1600, (g, W, H, s) => { g.setTransform(W / 1280, 0, 0, H / 800, 0, 0); SCREEN.bay(g, s.L || { home: 0, bank: 0, sel: 0, focus: 'ag0' }, 0); });
  display('screenC', BAYS[1 - one].screen, 105.2, 268.3, 170.2, 263.4, 164.2, 1600, (g, W, H, s) => { g.setTransform(W / 1280, 0, 0, H / 800, 0, 0); SCREEN.bay(g, CP ? { ...(s.L || { home: 1, bank: 0, sel: 0, focus: 'pan' }), bays: 6 } : s.C || { home: 1, bank: 0, sel: 0, first: 12, focus: 'pan' }, 1); });
  display('utility', MAIN.screen, 98.9, 96.2, 157.6, 91.2, 151.3, 720, (g, W, H, s) => { g.setTransform(W / 480, 0, 0, H / 796, 0, 0); SCREEN.utility(g, s.U || {}); });
  { const xs = [292.2 + DM, 337.2 + DM]; many(panel, 'usbdrive', xs.map(x => [x, 206.8]), [S(k.frame(14.6 * U, 8 * U, .035, 1 * U, .5 * U, metal('#b9bdbd'))), S(k.box(12.6 * U, 6 * U, .006, pl('#000000'))), S(k.box(10.6 * U, 1.9 * U, .028, pl('#1a1a1a')), null, 0, 0, 1.1 * U)], { press: 0, zoom: 5, n: [0, 0, 1] });
    xs.forEach(x => { k.put(panel, k.text('USB', { h: .034, color: '#e2e2e2' }), (x - 5) * U, 216.6 * U, .004); const m = new T.Mesh(new T.PlaneGeometry(9 * U, 4.5 * U), glow(tex(180, 90, g => { g.strokeStyle = g.fillStyle = '#e2e2e2'; g.lineWidth = 7; g.beginPath(); g.moveTo(20, 45); g.lineTo(160, 45); g.moveTo(55, 45); g.lineTo(80, 18); g.lineTo(108, 18); g.moveTo(75, 45); g.lineTo(100, 72); g.lineTo(118, 72); g.stroke(); g.beginPath(); g.arc(20, 45, 13, 0, 7); g.arc(112, 18, 8, 0, 7); g.fill(); g.fillRect(116, 63, 17, 17); g.beginPath(); g.moveTo(178, 45); g.lineTo(155, 32); g.lineTo(155, 58); g.fill(); }))); m.userData.ink = 1; k.put(panel, m, (x + 4.5) * U, 216.6 * U, .004); });
    k.put(panel, k.text('DIGITAL MIXING CONSOLE', { h: .03, color: '#dcdcdc' }), (150 + DB) * U, 205 * U, .004); k.put(panel, k.text('DM7', { h: .12, color: '#f2f2f2' }), (197 + DB) * U, 206 * U, .004); if (CP) k.put(panel, k.text('COMPACT', { h: .05, color: '#f2f2f2' }), 57 * U, 195 * U, .004);
    if (!CP) for (const x of [-72.3, 362.2]) k.put(panel, k.cyl(1.6 * U, .006, pl('#080808')), x * U, 226.6 * U, 0); }

  /* ================= front plate ================= */
  { k.put(front, (() => { const m = new T.Mesh(new T.PlaneGeometry((W - 1) * U, 48.6 * U), pl('#272727')); m.receiveShadow = true; return m; })(), 0, 24.5 * U, .003);
    const at = pts => pts.map(p => F(...p)), vent = [S(k.rbox(3 * U, 17.6 * U * 1.07, .006, 1.4 * U, pl('#020202'), .001))];
    if (!CP) many(front, 'ventfront', at(Array.from({ length: 59 }, (_, i) => [-246.6 + 7 * i, 38.6])), vent, { press: 0, zoom: 7, z: .002, n: [0, 0, 1] });
    const sc = [S(k.cyl(3 * U, .012, metal('#3a3a3a', .5))), S(k.box(3.6 * U, .7 * U, .002, pl('#000000')), null, .012), S(k.box(.7 * U, 3.6 * U, .002, pl('#000000')), null, .012)];
    if (!CP) many(front, null, at([-343.8, -240.7, -150.7, -38.7, 73.4, 167.4, 261.4, 355.5].map(x => [x, 56.6])), sc, { z: .003 }); if (!CP) many(front, null, at([[-365.2, 37.7], [365.2, 37.7]]), [S(k.cyl(2.6 * U, .004, pl('#020202')))], { z: .003 }); many(front, null, at([[320 + DM, 44.5]]), sc, { z: .004 });
    const c = F(302.1 + DM, 36.2); sheet(front, c[0] - 37, c[1] - 19, c[0] + 37, c[1] + 19, 14, p => { p.fill('#272727', c[0] - 50, c[1] - 30, c[0] + 50, c[1] + 30); p.box('#d6d6d6', c[0] - 36, c[1] - 14.5, c[0] + 36, c[1] + 17.5, 2.5, .5); p.fill('#272727', c[0] - 13, c[1] - 17, c[0] + 13, c[1] - 12); p.text('PHONES', c[0], c[1] - 14.6, 3.4); const kx = F(284.7 + DM, 33.5); p.text('LEVEL', kx[0], kx[1] + 14, 3); for (let i = 0; i <= 10; i++) { const a = (225 - i * 27) * Math.PI / 180; p.line('#d6d6d6', .35, [kx[0] + Math.cos(a) * 8.4, kx[1] + Math.sin(a) * 8.4], [kx[0] + Math.cos(a) * 9.8, kx[1] + Math.sin(a) * 9.8]); } p.text('0', kx[0] - 8.6, kx[1] - 9.6, 2.6); p.text('10', kx[0] + 8.6, kx[1] - 9.6, 2.6); }, { z: .0045 });
    many(front, 'phoneslevel', at([[284.7 + DM, 33.5]]), [S(lathe([[0, 0], [6.8, 0], [6.6, 2], [5.6, 3], [0, 3]], pl('#181818'))), S(k.plate(scal(5.6, 12, .6), 11 * U, pl('#121212'), .5 * U), null, 3 * U), { geo: k.box(.8 * U, 4.4 * U, .3 * U, '#fff').geometry, mat: new T.MeshBasicMaterial({ color: '#eeeeee' }), z: 14.1 * U, ink: 1 }].map((l, i) => (i == 2 && l.geo.translate(0, 2.8 * U, 0), l)), { turn: 1, press: 0, zoom: 4.5, z: .005, n: [0, 0, 1] });
    many(front, 'phones', at([[320 + DM, 33.5]]), [S(k.ring(8 * U, 4.6 * U, 1.6 * U, pl('#101010'))), S(k.ring(4.8 * U, 3.3 * U, 2 * U, metal('#b9bdbd'))), S(k.cyl(3.3 * U, .003, pl('#000000')))], { press: 0, zoom: 4.5, z: .005, n: [0, 0, 1] });
  }

  /* ================= rear panel, seen from behind (its x runs the other way) ================= */
  const WH = '#e6e6e4', col8 = Array.from({ length: 8 }, (_, i) => i * 23.52);
  const INP = CP ? [[-130.9 + DD, 1]] : [[-339.3, 1], [-130.9, 17]];
  const upper = p => { p.fill('#3d3d3d', -400, 0, 400, 141); const Y = h => (h - 94) * 1.0115, bx = (a, b, c, d) => p.box(WH, -b, Y(c), -a, Y(d), 1.6, .45);
    const q0 = CP ? 154.5 : 0; bx(62.9 + DD, 254.7 + DD, 97.2, 165.9); bx(-351.5 + q0, 47.7 + DD, 97.2, 165.9); p.box(WH, -101.5 - DD, Y(165.9), -62.9 - DD, Y(170.6), .8, .4); p.text('OMNI OUT +4dBu', -82 - DD, Y(168.2), 2.7, WH); p.box(WH, 312 - q0, Y(165.9), 351.5 - q0, Y(170.6), .8, .4); p.text('INPUT', 332 - q0, Y(168.2), 2.9, WH);
    const omni = (x, h, n) => { p.round(WH, -x - 10.6, Y(h + 13.8), -x + 10.6, Y(h + 18.2), .4); p.text(n, -x + 7.4, Y(h + 16), 3, '#222'); };
    col8.forEach((q, i) => { omni(77.4 + DD + q, 143.5, i + 1); omni(77.4 + DD + q, 111.5, i + 9); for (const [x0, a] of INP) for (const [h, n] of [[143.5, a + i], [111.5, a + i + 8]]) { const x = x0 + q; p.line(WH, .35, [-x - 10.5, Y(h + 18.2)], [-x + 10.8, Y(h + 18.2)], [-x + 10.8, Y(h + 13)]); p.text(n, -x + 7.6, Y(h + 16), 3, WH); } });
    { const x = CP ? 146 : 0, d = CP ? 4.5 : 0; p.text('DIGITAL MIXING CONSOLE', x, Y(214.5 - d), 2.9, WH); p.text('DM7', x, Y(203.5 - d), 11, WH); if (CP) p.text('COMPACT', x, Y(184.5), 5, WH); } };
  const lower = p => { p.fill('#2b2b2b', -400, 0, 400, 95); let o = DD; const g0 = p, bx = (a, b, c, d) => g0.box(WH, -b - o, c, -a - o, d, 1.6, .45), t = (s, x, h, z = 2.9, c = WH) => g0.text(s, -x - o, h, z, c);
    /* everything below is printed o mm further to the left; o changes between the groups */
    p = { ...g0, fill: (c, a, b, x, y) => g0.fill(c, a - o, b, x - o, y), box: (c, a, b, x, y, r, w) => g0.box(c, a - o, b, x - o, y, r, w), round: (c, a, b, x, y, r) => g0.round(c, a - o, b, x - o, y, r), line: (c, w, ...q) => g0.line(c, w, ...q.map(([x, y]) => [x - o, y])) }; const io = (s, x, solid) => { solid ? p.round(WH, -x - 6, 55, -x + 6, 58.7, .6) : p.box(WH, -x - 6, 55, -x + 6, 58.7, .6, .35); t(s, x, 56.8, 2.7, solid ? '#222' : WH); };
    if (CP) { o = 0; bx(-83.5, -49, 54, 91.2); t('AES/EBU', -66.9, 89, 3); p.round(WH, 57.5, 54.9, 76.3, 58.8, .6); t('OUT1/2', -66.9, 56.8, 2.9, '#222'); o = DD; } else { bx(-30, 73.7, 54, 91.2); p.box(WH, -96.8, 86.8, -73.7, 91.2, .8, .4); t('AES/EBU', 85.2, 89, 3); } if (!CP) [[57.3, '3/4', 1], [33.8, '3/4', 0], [10.3, '1/2', 1], [-13.2, '1/2', 0]].forEach(([x, s, out]) => { if (out) p.round(WH, -x - 10.4, 86, -x + 10.4, 90.6, .4); t(s, x - 6.8, 88.4, 3, out ? '#222' : WH); io(out ? 'OUT' : 'IN', x, out); });
    bx(-61.5, -32, 54, 91.2); t('TC IN', -46.6, 89, 3); bx(-105.2, -62, 54, 91.2); t('WORD CLOCK', -83, 89, 3); t('OUT', -71.4, 82.7, 2.7); t('IN', -94.4, 82.7, 2.7); t('75Ω TERMINATED', -92.5, 57.4, 2.1); bx(-147.5, -106.7, 54, 91.2); t('GPI', -127.4, 89, 3);
    bx(-105.2, -24.6, 12.7, 50.9); t('PRIMARY', -39.2, 48.4, 2.6); t('SECONDARY', -66.2, 48.4, 2.6); t('Dante', -92.5, 46.6, 4); [['PRI', -86.2], ['SEC', -100]].forEach(([s, x]) => { t(s, x, 41, 2.2); p.line(WH, .3, [-x - 3.6, 38], [-x - 3.6, 39.2], [-x + 3.6, 39.2], [-x + 3.6, 38]); t('LINK/', x + 3.6, 35.8, 1.9); t('ACT', x + 3.6, 33.2, 1.9); t('1G', x - 3.6, 33.2, 1.9); });
    bx(-125.9, -106.7, 12.7, 50.9); ['USB', 'TO', 'HOST'].forEach((s, i) => t(s, -116.3, 50.2 - i * 4.4, 3)); bx(-147.5, -127.8, 12.7, 50.9); { const x = 137.7; p.fill(WH, x - 1.6, 47.2, x + 1.6, 49.6); p.fill(WH, x - 6, 42.4, x - 2.8, 44.8); p.fill(WH, x + 2.8, 42.4, x + 6, 44.8); p.line(WH, .4, [x, 47.4], [x, 46], [x - 4.4, 46], [x - 4.4, 44.6]); p.line(WH, .4, [x, 46], [x + 4.4, 46], [x + 4.4, 44.6]); }
    t('PY', 85.5, 46, 3.2); o = DM; t('A', 142.5, 86, 3.6); t('B', 252.6, 86, 3.6); for (const [x, s] of [[182.4, -1], [212.4, 1]]) { const q = x + s * 14; t('I', q, 86, 3.4); t('⏻', q, 57, 3.4); }
    t('INPUT : 240W', 252.6, 13, 2.6); p.line(WH, .5, [-262, 17.5], [-258.4, 24], [-254.8, 17.5], [-262, 17.5]); t('!', 258.4, 19.9, 3.4); p.box(WH, -250, 17.5, -245.6, 24, .4, .4); p.line(WH, .4, [-249, 19], [-246.6, 19]); };
  for (const [a, b] of [[-HW, 0], [0, HW]]) { sheet(rearUp, a, 0, b, 139.4, 8, upper, { g: 1.15 }); sheet(rearLow, a, 3, b, 94, 8, lower, { g: 1.15 }); }
  const rz = { press: 0, zoom: 6, z: .003, n: [0, 0, 1] };
  function xlr(male) { const r = 11.2, l = [S(k.ring(r * U, r * .86 * U, .05, pl('#1b1b1b', G))), S(k.ring(r * .87 * U, r * .72 * U, male ? .03 : .06, pl('#363636', G))), S(k.cyl(r * .73 * U, .012, pl(male ? '#0c0c0c' : '#1f1f1f', G)))]; if (!male) l.push(S(k.cyl(r * .62 * U, .05, pl('#262626', G))));
    const g = (male == 4 ? [[-.32, .28], [.32, .28], [-.32, -.28], [.32, -.28]] : [[-.38, .1], [.38, .1], [0, -.4]]).map(([x, y]) => { const m = k.cyl(r * (male ? .085 : .115) * U, male ? .06 : .006, '#000', { seg: 14 }); m.geometry.translate(x * r * .82 * U * (male ? 1 : 1), (male ? -y : y) * r * .82 * U, male ? .01 : .05); return m.geometry; }); l.push({ geo: join(g), mat: male ? metal('#d8d8d4') : pl('#000000') });
    if (!male) l.push(S(k.rbox(9.4 * U, 5.4 * U, .075, 1.2 * U, metal('#d9d5c6', .35), .01), null, 0, 0, 12.6 * U)); return l; }
  const screws = [S(k.cyl(2.1 * U, .02, metal('#565656', .5))), S(k.box(2.6 * U, .5 * U, .002, '#000'), pl('#000000'), .02), S(k.box(.5 * U, 2.6 * U, .002, '#000'), pl('#000000'), .02)], big = [S(k.cyl(2.9 * U, .025, metal('#4a4a4a', .5))), S(k.box(3.6 * U, .6 * U, .002, '#000'), pl('#000000'), .025), S(k.box(.6 * U, 3.6 * U, .002, '#000'), pl('#000000'), .025)];
  const inp = [143.5, 111.5].flatMap(h => INP.flatMap(([a]) => col8.map(q => [a + q, h]))), out = [143.5, 111.5].flatMap(h => col8.map(q => [77.4 + DD + q, h]));
  many(rearUp, 'input', inp.map(p => RU(...p)), xlr(false), rz); many(rearUp, 'omni', out.map(p => RU(...p)), xlr(true), rz);
  many(rearUp, null, [...inp, ...out].flatMap(([x, h]) => [[x + 9.9, h + 9.75], [x - 9.9, h - 9.75]]).map(p => RU(...p)), screws, { z: .003 });
  many(rearUp, null, (CP ? [-20.7, 73.4, 167.5, 261.6, 355.6] : [-350.9, -240.8, -130.8, -20.7, 73.4, 167.5, 261.6, 355.6]).map(x => RU(x + DM, 224.7)), big, { z: .003 }); many(rearUp, null, [-365.3 - CK, 365.3 + CK].map(x => RU(x, 184.9)), [S(k.cyl(3 * U, .004, pl('#020202')))], { z: .003 });
  k.put(rearLow, k.box(W * U, .9 * U, .006, pl('#141414')), 0, 94 * U, 0);
  const RD = (x, h) => R(x + DD, h), RM = (x, h) => R(x + DM, h), AES = CP ? [[-66.9 - DD, 71.6]] : [[10.3, 71.6], [57.3, 71.6]], AESI = CP ? [] : [[-13.2, 71.6], [33.8, 71.6]];
  if (!CP) many(rearLow, 'aesin', AESI.map(p => RD(...p)), xlr(false), rz); many(rearLow, 'aesout', AES.map(p => RD(...p)), xlr(true), rz); many(rearLow, 'tcin', [RD(-46.6, 71)], xlr(false), rz);
  many(rearLow, null, [...AESI, ...AES, [-46.6, 71]].flatMap(([x, h]) => [[x + 9.9, h + 9.75], [x - 9.9, h - 9.75]]).concat([[-71.4, 76.5], [-94.4, 76.5], [-117.6, 26.4], [-29, 39.5], [-49.4, 20], [-56, 39.5], [-76.4, 20]]).map(p => RD(...p)), screws, { z: .003 });
  { const m = metal('#d2d2ce'), bnc = [S(k.cyl(6.4 * U, .03, m, { seg: 6 })), S(k.ring(5 * U, 3.9 * U, 13 * U, m)), S(k.cyl(3.9 * U, 3 * U, pl('#e8e8e4'))), S(k.cyl(.9 * U, 9 * U, metal('#d9b45a'))), S(k.box(1.8 * U, 1.8 * U, 1.8 * U, m), null, 9 * U, 5.6 * U, 0), S(k.box(1.8 * U, 1.8 * U, 1.8 * U, m), null, 9 * U, -5.6 * U, 0)]; many(rearLow, 'wcout', [RD(-71.4, 66.4)], bnc, rz); many(rearLow, 'wcin', [RD(-94.4, 66.4)], bnc, rz); }
  { const g = new T.Group(); g.add(k.rbox(31 * U, 12.5 * U, .02, 3 * U, metal('#b5b5b0', .4), .004)); const q = [[-10.6, 4.6], [-9.2, -4.6], [9.2, -4.6], [10.6, 4.6]].map(p => p.map(v => v * U)); k.put(g, k.plate(q, .07, metal('#cfcfca'), .012), 0, 0, .015); k.put(g, k.plate(q.map(([x, y]) => [x * .92, y * .84]), .012, pl('#141414'), .002), 0, 0, .082); for (let i = 0; i < 15; i++) { const t = i < 8; k.put(g, k.cyl(.62 * U, .006, metal('#d9b45a'), { seg: 10 }), (t ? 9.69 - i * 2.77 : 8.31 - (i - 8) * 2.77) * U, (t ? 1.42 : -1.42) * U, .094); } for (const s of [-1, 1]) { k.put(g, k.cyl(2.8 * U, .075, metal('#c9c9c4'), { seg: 6 }), s * 16.6 * U, 0, 0); k.put(g, k.cyl(1.3 * U, .003, pl('#000')), s * 16.6 * U, 0, .075); } const p = RD(-127.4, 66.5); k.put(rearLow, g, p[0] * U, p[1] * U, .003); k.part('gpi', g, rz); }
  const eth = [S(k.ring(10.6 * U, 8.8 * U, .06, pl('#1b1b1b', G))), S(k.cyl(8.8 * U, .015, pl('#101010', G))), S(k.frame(14 * U, 12.4 * U, .045, 1 * U, .6 * U, pl('#2c2c2c', G))), S(k.box(12 * U, 10.4 * U, .02, pl('#000000'))), S(k.box(8 * U, 1.4 * U, .028, metal('#d9b45a')), null, 0, 0, 3.6 * U), S(k.rbox(7.6 * U, 4.8 * U, .07, 1.2 * U, metal('#d9d5c6', .35), .01), null, 0, 0, 12 * U)];
  many(rearLow, 'danteprimary', [RD(-39.2, 29.7)], eth, rz); many(rearLow, 'dantesecondary', [RD(-66.2, 29.7)], eth, rz);
  const led = c => [S(k.cyl(1.3 * U, .01, pl('#0c0c0c'))), { geo: k.cyl(.95 * U, .014, '#000').geometry, mat: new T.MeshBasicMaterial({ color: c, toneMapped: false }), ink: 1 }]; many(rearLow, 'linkact', [[-82.5, 29.3], [-96.5, 29.3]].map(p => RD(...p)), led('#2fe06a'), { ...rz, zoom: 4 }); many(rearLow, 'gig', [[-89.5, 29.3], [-103.9, 29.3]].map(p => RD(...p)), led('#2fe06a'), { ...rz, zoom: 4 });
  many(rearLow, 'usbhost', [RD(-117.6, 19.9)], [S(k.frame(9.6 * U, 3.7 * U, .022, .5 * U, 1.8 * U, metal('#c9c9c4'))), S(k.rbox(8.6 * U, 2.7 * U, .006, 1.3 * U, pl('#000000'), .001)), S(k.box(6.4 * U, .7 * U, .016, pl('#2a2a2a')))], { ...rz, zoom: 4.5 }); many(rearLow, null, [RD(-117.6, 36)], [S(k.rbox(10 * U, 4 * U, .004, 1.6 * U, pl('#020202'), .001))], { z: .003 });
  many(rearLow, 'network', [RD(-139.2, 24.6)], [S(k.frame(17 * U, 15.4 * U, .045, 1.2 * U, .8 * U, metal('#d2d2cc'))), S(k.box(14.6 * U, 13 * U, .008, pl('#050505'))), S(k.box(9 * U, 1.6 * U, .02, metal('#d9b45a')), null, 0, 0, 4.6 * U), S(k.box(5 * U, 2.4 * U, .024, metal('#a8a8a4')), null, 0, 0, -5 * U)], rz);
  { const w = 99, h = 39, c = RD(29.6, 28.4), g = new T.Group(); g.add(k.rbox(w * U, h * U, .014, 1 * U, pl('#0c0c0c'), .002)); g.add(k.rbox((w - 1) * U, (h - 1) * U, .024, .8 * U, pl('#2f2f2f', 1.1), .003)); for (const x of [-14.4, 76.7]) { const t = new T.Group(); t.add(k.cyl(3 * U, .03, metal('#4a4a4a', .5))); k.put(t, k.box(3.8 * U, .7 * U, .002, pl('#000')), 0, 0, .03); k.put(g, t, (-x + 29.6 + .6) * U, .2 * U, .022); } k.put(rearLow, g, c[0] * U, c[1] * U, .003); k.part('py', g, { ...rz, zoom: 7 }); }
  function iecLayers() { const oct = (a, b, c) => [[-a, -b + c], [-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c]].map(p => p.map(v => v * U)), pins = join([[-7, 1.5], [7, 1.5], [0, -2.5]].map(([x, y]) => { const m = k.box(2 * U, 6 * U, .05, '#fff'); m.geometry.translate(x * U, y * U, 0); return m.geometry; }));
    return [S(k.plate(oct(25, 12, 7), .035, pl('#161616', G), .005)), S(k.frame(30 * U, 21 * U, .075, 2 * U, 3 * U, pl('#0f0f0f', 1.5))), S(k.box(26 * U, 17 * U, .038, pl('#020202'))), { geo: pins, mat: metal('#c9c9c4'), z: .03 }]; }
  function rockerLayers() {
    const rock = k.plate([[-15, 0], [15, 0], [15, 2.4], [2, 3.2], [-15, 7]].map(p => p.map(v => v * U)), 15.6 * U, '#000', .3 * U).geometry; rock.rotateX(Math.PI / 2); rock.rotateZ(Math.PI / 2); rock.computeBoundingBox(); { const b = rock.boundingBox; rock.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0); }
    return [S(k.frame(22 * U, 33.5 * U, .045, 2.4 * U, 1.4 * U, pl('#0d0d0d', 1.4))), S(k.box(18 * U, 29.5 * U, .008, pl('#020202'))), { geo: rock, mat: pl('#3a3a3a', 1.5), z: .02 }]; }
  many(rearLow, 'acin', [[142.5, 70.6], [252.6, 70.6]].map(p => RM(...p)), iecLayers(), rz); many(rearLow, null, [142.5, 252.6].flatMap(x => [[-20.5, 14.6], [20.5, 14.6], [-20.5, -14.6], [20.5, -14.6]].map(([a, b]) => RM(x + a, 70.6 + b))), big, { z: .003 });
  many(rearLow, 'power', [[182.4, 70.4], [212.4, 70.4]].map(p => RM(...p)), rockerLayers(), { ...rz, press: 1 });
  many(rearLow, 'ground', [RM(252.5, 46.1)], [S(k.cyl(5 * U, .03, metal('#3c3c3c', .5))), S(k.cyl(3.7 * U, .06, metal('#5a5a5a', .45))), S(k.box(5 * U, .9 * U, .002, '#000'), pl('#000000'), .06), S(k.box(.9 * U, 5 * U, .002, '#000'), pl('#000000'), .06)], { ...rz, zoom: 4.5 });
  function fan(face, c) { const g = new T.Group(), wire = metal('#e2e2de', .3, .7), hub = k.cyl(39 * U, .012, pl('#050505')); g.add(hub); for (let i = 0; i < 7; i++) { const b = k.plate([[10, -3], [36, -9], [37.5, 4], [11, 5]].map(p => p.map(v => v * U)), .012, pl('#1c1c1c'), .003), q = new T.Group(); q.add(b); q.rotation.z = i / 7 * Math.PI * 2; k.put(g, q, 0, 0, .012); } k.put(g, k.cyl(11 * U, .02, pl('#202020')), 0, 0, .014);
    const rings = [9, 15, 21, 27, 33, 39].map(r => { const t = new T.TorusGeometry(r * U, .95 * U, 8, 56); t.translate(0, 0, .085); return t; }), bars = []; for (const a of [45, 135]) for (const o of [-2.6, 2.6]) { const c = new T.CylinderGeometry(.95 * U, .95 * U, 92 * U, 8); c.translate(o * U, 0, 0); c.rotateZ(a * Math.PI / 180); c.translate(0, 0, .07); bars.push(c); } const m = new T.Mesh(join([...rings, ...bars]), wire); m.castShadow = true; g.add(m);
    for (const x of [-35.5, 35.5]) for (const y of [-35.8, 35.8]) { k.put(g, k.cyl(5 * U, .085, metal('#e9e9e6', .4, .4), { top: 4 * U }), x * U, y * U, 0); k.put(g, k.box(5 * U, .9 * U, .003, pl('#444')), x * U, y * U, .085); } k.put(face, g, c[0] * U, c[1] * U, .003); return g; }
  k.part('fan', fan(rearLow, RM(321.6, 48.1)), { ...rz, zoom: 7 });
  /* labels on surfaces whose shape no Yamaha source confirms; each shows only when you look straight at that side */
  function unsure(parent, text, x, y, z, dir, w = 1.9) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#111'; g.lineWidth = 6; g.setLineDash([18, 12]); g.strokeRect(5, 5, 502, 118); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '600 40px Arial'; g.fillText('Not confirmed', 256, 54); g.font = '32px Arial'; g.fillText(text, 256, 98);
    const m = new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }), q = new T.Sprite(m), d = new T.Vector3(...dir), v = new T.Vector3(), o = new T.Vector3();
    q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; parent.add(q); }
  unsure(scene, 'depth of this hollow', 5.4 + CK * U, 1.75, 0, [1, 0, 0]); unsure(scene, 'depth of this hollow', -5.4 - CK * U, 1.75, 0, [-1, 0, 0]);
  unsure(scene, 'height of knobs and keys', 0, 1.5, 3.45, [0, 1, 0], 2.2); unsure(scene, 'underside', 0, -.05, 0, [0, -1, 0], 2.4);
  { const c = RD(29.6, 28.4); unsure(rearLow, 'inside of the card slot', c[0] * U, (c[1] - 34) * U, .1, [0, 0, -1], 1.7); }
}

Guide({ ...CONTENT, build });
}
