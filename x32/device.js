/* Behringer X32: 3D model and the Guide() call. Content is in content.js.
   Scale: U scene units per mm. Overall 900 x 527 mm, body 169.5 mm high plus 22 mm feet (manual page 73).
   Shape: measured from Behringer's own 2D CAD file (X32.dxf, 1:1 in mm) and the square-on product photos.
   Panel positions use photo pixels: 2.222 px per mm. The top photo is square-on to the sloping panel. */
{
const U = 1 / 81.8, R = 2.2222;
const TAN = .2665, A = Math.atan(TAN), CA = Math.cos(A), SA = Math.sin(A);     // panel slope, 14.9 degrees
const H = 24 * Math.PI / 180;                                                 // display housing slope
const HD = 334.7, HH = 133.3;                                                 // front edge of the housing: depth, height
const line = d => 40.1 + (d - 15.1) * TAN;                                    // height of the panel at depth d from the front
const topAt = d => d < 15.1 ? 20.4 + Math.sqrt(Math.max(0, 416.2 - (d - 20.4) ** 2)) : d < 495.6 ? line(d) : 144.5 + Math.sqrt(Math.max(0, 625 - (d - 502) ** 2));
const botAt = d => d < 20.4 ? 20.4 - Math.sqrt(Math.max(0, 416.2 - (d - 20.4) ** 2)) : d > 524 ? 3 - Math.sqrt(Math.max(0, 9 - (d - 524) ** 2)) : 0;
const zOf = d => (263.5 - d) * U;
const lin = hex => new THREE.Color(hex).convertSRGBToLinear();
const FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';

function build(k) {
  const T = k.T, scene = k.scene;
  scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55));
  const back = new T.DirectionalLight('#ffffff', .75); back.position.set(3, 5, -12); scene.add(back);

  /* ---- materials. Hex values are sampled from the photos; GAIN matches them to the studio light. ---- */
  const GAIN = .33, pm = {};
  const pl = (hex, g = 1) => pm[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g) });
  const metal = (hex, r = .3, m = .9) => pm[hex + r + m] ??= new T.MeshStandardMaterial({ color: lin(hex).multiplyScalar(.5), roughness: r, metalness: m });
  const C = { panel: '#575352', dark: '#343434', cap: '#383737', key: '#77777a', knob: '#353434', skirt: '#3c3b3b', house: '#434242' };
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; redraw.push(() => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; }); return t; };
  const redraw = []; document.fonts?.load?.('600 44px "Barlow Semi Condensed"').then(() => redraw.forEach(f => f()));   // draw the printed labels again once the font is in
  const printed = (map, g = 1) => new T.MeshPhongMaterial({ specular: '#000', map, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * g), polygonOffset: true, polygonOffsetFactor: -1 });
  const ink = (geo, map, z = 0) => ({ geo, ink: 1, z, mat: new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }) });
  const S = (mesh, mat, z = 0) => ({ geo: mesh.geometry, mat: mat || mesh.material, z });
  const at = (l, x, y) => { l.geo.translate(x, y, 0); return l; };
  const add = (mesh, name) => { mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); return mesh; };

  /* Merge copies of one shape, so sixteen strips cost one draw call per layer. */
  const merge = (geo, pts, z = 0) => {
    const g = geo.index ? geo.toNonIndexed() : geo, out = new T.BufferGeometry();
    for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]]) {
      const src = g.attributes[name]; if (!src) continue;
      const a = new Float32Array(src.array.length * pts.length);
      pts.forEach(([x, y], n) => { for (let i = 0; i < src.count; i++) for (let j = 0; j < size; j++) a[(n * src.count + i) * size + j] = src.array[i * size + j] + (name == 'position' ? [x, y, z][j] : 0); });
      out.setAttribute(name, new T.BufferAttribute(a, size));
    }
    return out;
  };
  /* One clickable control, drawn at one or more places. The first copy is separate so the camera can fly to it. */
  const many = (face, id, pts, layers, o = {}) => {
    for (const set of pts.length > 1 && id ? [pts.slice(0, 1), pts.slice(1)] : [pts]) {
      const [x0, y0] = set[0], g = new T.Group();
      for (const l of layers) {
        const m = new T.Mesh(merge(l.geo, set.map(([x, y]) => [x - x0, y - y0]), l.z || 0), l.mat);
        if (l.ink) m.userData.ink = 1; else m.castShadow = m.receiveShadow = !l.flat;
        g.add(m);
      }
      k.put(face, g, x0, y0, o.z || 0);
      if (id) k.part(id, g, { press: 1, n: [0, -.25, .97], az: 0, ...o });
    }
  };

  /* ================= body ================= */
  const outline = (d0, d1, n = 26) => { const up = [], lo = []; for (let i = 0; i <= n; i++) { const t = (1 - Math.cos(Math.PI * i / n)) / 2, d = d0 + (d1 - d0) * t; up.push([d, topAt(d)]); lo.push([d, botAt(d)]); } return [...lo, ...up.reverse()]; };
  const slab = (pts, w, mat, x = 0) => { const o = k.plate(pts.map(p => p.map(v => v * U)), w * U, mat, 0); o.rotation.y = Math.PI / 2; o.position.set((x - w / 2) * U, 0, 263.5 * U); scene.add(o); return o; };
  slab(outline(0, 29.2), 812, pl(C.cap));                       // black front bar
  slab(outline(29.9, 524), 811, pl(C.panel));                   // steel body

  /* Side caps: a grid over the side profile. Bulge and rounding come from the top and rear outlines. */
  const lerp = (tab, x) => { // smooth curve through the measured points
    const n = tab.length - 1; let i = 1; while (i < n && tab[i][0] < x) i++;
    const [x0, y0] = tab[i - 1], [x1, y1] = tab[i], h = x1 - x0, t = Math.max(0, Math.min(1, (x - x0) / h)), m = j => { const a = tab[Math.max(0, j - 1)], b = tab[Math.min(n, j + 1)]; return (b[1] - a[1]) / (b[0] - a[0]) * h; }, a = m(i - 1), b = m(i);
    return (2 * t ** 3 - 3 * t * t + 1) * y0 + (t ** 3 - 2 * t * t + t) * a + (3 * t * t - 2 * t ** 3) * y1 + (t ** 3 - t * t) * b;
  };
  const inTop = [[5, 26], [15, 20], [25, 17], [45, 12], [72, 8], [110, 4.6], [165, 1.4], [225, .3], [300, 0], [370, .9], [410, 2.2], [450, 4.2], [478, 7], [500, 10], [515, 14], [527, 22]];   // depth: inset, mm
  const inRear = [[0, 16], [3, 13], [8, 8.5], [17, 4.8], [26, 2.7], [44, .6], [62, 0], [80, .9], [98, 3.1], [116, 6.7], [134, 12.1], [143, 15.7], [152, 20.7], [161, 27], [169.5, 38]];        // height: inset, mm
  const handle = [286, 77, 52, 16, .30];                         // depth, height, half length, half width, tilt
  const inHandle = (d, h) => { const x = d - handle[0], y = h - handle[1], c = Math.cos(handle[4]), s = Math.sin(handle[4]), a = Math.abs(x * c + y * s), b = Math.abs(-x * s + y * c), q = Math.hypot(Math.max(0, a - (handle[2] - handle[3])), b); return Math.max(0, Math.min(1, (handle[3] - q) / 3)); };
  const capX = (d, h) => { const e = Math.max(0, Math.min(topAt(d) - h, h - botAt(d), d, 527 - d)), r = 15, drop = e < r ? r - Math.sqrt(r * r - (r - e) ** 2) : 0; return Math.max(406, 450 - Math.max(lerp(inTop, d) + (e < r ? drop * .8 : 0), lerp(inRear, h), drop) - 24 * inHandle(d, h)); };
  for (const side of [1, -1]) {
    const NU = 330, NV = 110, pos = [], col = [], idx = [];
    for (let i = -1; i <= NU + 1; i++) for (let j = -1; j <= NV + 1; j++) {
      const t = Math.max(0, Math.min(1, i / NU)), d = .02 + 526.96 * (t + (t - (1 - Math.cos(Math.PI * t)) / 2) * -.55), v = Math.max(0, Math.min(1, j / NV)), vv = v + (v - (1 - Math.cos(Math.PI * v)) / 2) * -.6;
      const lo = botAt(d), hi = topAt(d) + .3, h = lo + (hi - lo) * vv, wall = i < 0 || j < 0 || i > NU || j > NV;
      pos.push(side * (wall ? 405.8 : capX(d, h)) * U, h * U, zOf(d)); const c = 1 - .85 * inHandle(d, h); col.push(c, c, c);
    }
    const n = NV + 3; for (let i = 0; i < NU + 2; i++) for (let j = 0; j < NV + 2; j++) { const a = i * n + j, b = a + n; side > 0 ? idx.push(a, b, a + 1, b, b + 1, a + 1) : idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    add(new T.Mesh(g, new T.MeshPhongMaterial({ color: lin(C.cap).multiplyScalar(GAIN), specular: '#010101', shininess: 12, vertexColors: true, side: T.DoubleSide })));
    // screws and the headphone socket in the handle
    const f = k.face(scene, side > 0 ? 'rear' : 'front', 0, 0, 0), sx = d => -side * -1 * (263.5 - d) * -1 * U;
    const px = d => side > 0 ? (d - 263.5) * U : (263.5 - d) * U;
    for (const [d, h] of [[44, 21.9], [222, 69.8], [361.9, 107.5], [481, 139.5], [481, 21.9]]) { const s = new T.Group(); s.add(k.cyl(4.5 * U, .012, pl('#0c0c0c'))); s.add(k.cyl(2.4 * U, .02, metal('#4a4a4a', .5))); s.add(k.put(s, k.box(3.4 * U, .7 * U, .004, pl('#000000')), 0, 0, .021)); k.put(f, s, px(d), h * U, capX(d, h) * U - .004); }
    slab(outline(516, 526.9).map(([d, h]) => [d + .8, h + .5]), 11.6, pl(C.cap), side * 400.4);   // the cap folds round the rear edge
    const j = new T.Group(); j.add(k.ring(9.5 * U, 5.2 * U, .05, pl('#161616'))); j.add(k.ring(5.2 * U, 3.3 * U, .07, metal('#c9cfd0'))); j.add(k.cyl(3.3 * U, .01, pl('#000000')));
    k.put(f, j, px(321.6), 83 * U, 427 * U); k.part('phones', j, { zoom: 6, el: .15, az: side * -.1 });
  }

  /* Rear edge: rounded, perforated sheet from the panel down to the rear plate. */
  {
    const arc = [], n = 14; for (let i = 0; i <= n; i++) { const f = (90 - 14.9) * (1 - i / n) * Math.PI / 180; arc.push([502 + 25.3 * Math.cos(f), 144.5 + 25.3 * Math.sin(f)]); } arc.push([527.3, 132]);
    const len = [0]; arc.forEach((p, i) => { if (i) len.push(len[i - 1] + Math.hypot(p[0] - arc[i - 1][0], p[1] - arc[i - 1][1])); }); const L = len.at(-1), pos = [], uv = [], idx = [];
    arc.forEach(([d, h], i) => { for (const s of [0, 1]) { pos.push((s * 811 - 405.5) * U, h * U, zOf(d)); uv.push(s, 1 - len[i] / L); } if (i) { const a = i * 2; idx.push(a - 2, a, a - 1, a, a + 1, a - 1); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const map = tex(4096, Math.round(4096 * L / 811), (g, W, Hh) => { const s = W / 811, X = x => (x + 405.5) * s; g.fillStyle = C.panel; g.fillRect(0, 0, W, Hh); g.fillStyle = '#0b0b0b';
      for (const [a, b] of [[-358.5, -53], [53, 358.5]]) for (let r = 0; r < 8; r++) for (let x = a + (r % 2) * 3.8; x <= b; x += 7.6) { g.beginPath(); g.arc(X(x), (2 + r * 3.75) * s, 1.55 * s, 0, 7); g.fill(); }
      for (const x of [-379, -271, -162, -54, 54, 162, 270, 378]) { const y = (L - 6.5) * s; g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(X(x), y, 3.3 * s, 0, 7); g.fill(); g.strokeStyle = '#5a5a5a'; g.lineWidth = s * .8; g.beginPath(); g.moveTo(X(x) - 1.8 * s, y); g.lineTo(X(x) + 1.8 * s, y); g.moveTo(X(x), y - 1.8 * s); g.lineTo(X(x), y + 1.8 * s); g.stroke(); }
      g.fillStyle = '#1a1a1a'; g.fillRect(0, Hh - .8 * s, W, s); });
    const m = add(new T.Mesh(g, printed(map))); m.material.side = T.DoubleSide;
  }

  /* Underside: five feet, fan and vents, from the CAD bottom view. */
  for (const [x, d] of [[-355.6, 82.6], [355.6, 82.6], [0, 273.1], [-355.6, 476.3], [355.6, 476.3]]) { const o = k.cyl(18.7 * U, 22 * U, pl('#1a1a1a'), { seg: 40 }); o.rotation.x = Math.PI / 2; o.position.set(x * U, 0, zOf(d)); scene.add(o); }
  {
    const map = tex(2048, 1310, (g, W, Hh) => { const s = W / 811, X = x => (x + 405.5) * s, Y = d => d * s * 1310 / (519 * s); g.fillStyle = C.panel; g.fillRect(0, 0, W, Hh); g.fillStyle = '#0b0b0b';
      for (let r = 0; r < 20; r++) for (let x = -307 + (r % 2) * 3.8; x < -78; x += 7.6) { g.beginPath(); g.arc(X(x), Y(69 + r * 4), 1.6 * s, 0, 7); g.fill(); }
      g.strokeStyle = '#0b0b0b'; g.lineWidth = 3 * s; for (let r = 8; r <= 52; r += 6) { g.setLineDash([14 * s, 5 * s]); g.strokeRect(X(233 - r), Y(157) - r * s, 2 * r * s, 2 * r * s); } });
    const m = new T.Mesh(new T.PlaneGeometry(811 * U, 519 * U), printed(map, 2)); m.rotation.x = Math.PI / 2; m.position.set(0, -.004, zOf(263)); scene.add(m);
    // on a downward face the picture's top edge is the front of the console
  }

  /* ================= top panel ================= */
  const s0 = 263.5 * CA + line(263.5) * SA, top = k.group(scene, 0, line(263.5) * U, 0); top.rotation.x = -(Math.PI / 2 - A);
  const yOf = py => 547.3 - (py - 2) / R - s0, P = (px, py) => [(px - 1000) / R * U, yOf(py) * U], w = n => n / R * U;
  const chX = Array.from({ length: 16 }, (_, i) => 214 + 52.4 * i), buX = Array.from({ length: 8 }, (_, i) => 1115.5 + 52.4 * i), asX = [1629, 1698, 1767, 1837], layY = [719, 776, 832, 888];
  const BIGS = [[178, 264], [231, 264], [346, 264], [205, 411], [346, 411], [493, 264], [517, 411], ...[227, 277, 327, 377].flatMap(y => [[685, y], [845, y]]), [954, 264], [954, 397], [1715, 348], [1715, 398], [1826, 348], [1826, 398]];
  const VIEWS = [[396, 276], [255, 423], [396, 423], [712, 423], [872, 423], [994, 423], [994, 128], [1749, 423], [1859, 423], [1859, 521], [1859, 841]];
  const legend = tex(4096, Math.round(4096 * 1071 / 1804), (g, W, Hh) => {
    const s = W / 1804, X = x => (x - 98) * s, Y = y => (y - 59) * s, WHITE = '#e8e8e6', GREY = '#667375';
    const box = (x0, y0, x1, y1, r = 12) => { const a = X(x0), b = Y(y0), c = X(x1), d = Y(y1); r *= s; g.beginPath(); g.moveTo(a + r, b); g.arcTo(c, b, c, d, r); g.arcTo(c, d, a, d, r); g.arcTo(a, d, a, b, r); g.arcTo(a, b, c, b, r); g.closePath(); };
    const area = (x0, y0, x1, y1, c = C.dark, r) => { box(x0, y0, x1, y1, r); g.fillStyle = c; g.fill(); };
    const t = (a, x, y, z = 7.6, c = WHITE, al = 'center', wt = 600) => { g.fillStyle = c; g.font = `${wt} ${z * 1.18 * s}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; String(a).split('\n').forEach((q, i) => g.fillText(q, X(x), Y(y + i * z * 1.05))); };
    const wire = (pts, c = GREY, lw = 1.6, r = 6) => { g.strokeStyle = c; g.lineWidth = lw * s; g.beginPath(); pts.forEach(([x, y], i) => i && i < pts.length - 1 ? g.arcTo(X(x), Y(y), X(pts[i + 1][0]), Y(pts[i + 1][1]), r * s) : i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.stroke(); };
    const led = (x, y, c) => { g.fillStyle = c || '#141414'; box(x - 4, y - 1.5, x + 4, y + 1.5, 1.4); if (c) { g.shadowColor = c; g.shadowBlur = 6 * s; } g.fill(); g.shadowBlur = 0; };
    const phones = (x, y) => { g.strokeStyle = WHITE; g.lineWidth = 1.5 * s; g.beginPath(); g.arc(X(x), Y(y), 7 * s, Math.PI * .85, Math.PI * 2.15); g.stroke(); g.fillStyle = WHITE; for (const q of [-7, 7]) { box(x + q - 2, y, x + q + 2, y + 8, 1.6); g.fill(); } };
    g.fillStyle = C.panel; g.fillRect(0, 0, W, Hh);
    t('BEHRINGER', 204, 132, 10); t('X32', 542, 106, 26);
    // channel strip sections
    area(137, 151, 414, 292); area(137, 298, 273, 438); area(279, 298, 414, 438); area(262, 312, 290, 424, C.dark, 2); area(421, 151, 731, 438); area(737, 151, 889, 438); area(896, 151, 1013, 438); area(896, 65, 1013, 144);
    t('CONFIG / PREAMP', 275, 158, 9.5); t('GATE', 205, 306, 9.5); t('DYNAMICS', 346, 306, 9.5); t('EQUALIZER', 575, 158, 9.5); t('BUS SENDS', 813, 158, 9.5); t('MAIN BUS', 954, 158, 9.5); t('USB RECORDER', 955, 72, 9);
    t('GAIN', 205, 238); t('FREQUENCY', 346, 238); t('LEVEL / dB', 275, 246); t('48V', 178, 284); t('Ø', 231, 285, 10); t('LOW CUT', 346, 284);
    [['35', 310, 202], ['55', 321, 177], ['90', 346, 168], ['140', 373, 177], ['230', 384, 202]].forEach(([a, x, y]) => t(a, x, y, 6.5, '#8a8a8a'));
    t('THRESHOLD', 205, 385); t('THRESHOLD', 346, 385); t('GR / dB', 276, 393); t('GATE / DUCKER', 205, 431); t('COMP / EXP', 346, 431);
    area(267, 166, 283, 236, '#1b1b1b', 3); [['CLIP', 173], ['-3', 184], ['-6', 191], ['-9', 198], ['-12', 205], ['-18', 213, '#ff6a2a'], ['-30', 220, '#35e08a'], ['SIG', 231, '#35e08a']].forEach(([a, y, c]) => { led(275, y, c); t(a, 287, y, 6.4, WHITE, 'left'); });
    area(267, 313, 283, 385, '#1b1b1b', 3); [['COMP', 320], ['2', 331.5], ['4', 338.5], ['6', 345.5], ['10', 353], ['18', 360], ['30', 367]].forEach(([a, y]) => { led(275, y); t(a, 287, y, 6.4, WHITE, 'left'); }); led(275, 378); t('GATE', 265, 378, 6.4, WHITE, 'right');
    wire([[425, 202], [485, 202], [485, 254]]); wire([[425, 327], [485, 327], [485, 276]]); wire([[523, 202], [502, 202], [502, 254]]); wire([[580, 202], [607, 202], [607, 260]]); wire([[502, 276], [502, 298], [517, 298], [517, 322]]); wire([[545, 349], [607, 349], [607, 330]]);
    area(444, 214, 464, 315, '#1b1b1b', 3); [['HCUT', 221], ['HSHV', 232.5], ['VEQ', 259.5], ['PEQ', 270.5], ['LSHV', 297], ['LCUT', 308]].forEach(([a, y]) => t(a, 440, y, 6.8, WHITE, 'right'));
    const curve = (y, c, f) => { g.strokeStyle = c; g.lineWidth = 1.5 * s; g.beginPath(); for (let i = 0; i <= 14; i++) { const x = 447 + i; g[i ? 'lineTo' : 'moveTo'](X(x), Y(y - f(i / 14) * 8)); } g.stroke(); };
    curve(224, '#3b3b3b', q => q > .55 ? -(q - .55) * 1.5 : 0); curve(234, '#3b3b3b', q => q > .5 ? .5 : 0); curve(264, '#ff6a2a', q => Math.exp(-(((q - .5) * 5) ** 2)) * 1.3); curve(275, '#3b3b3b', q => Math.exp(-(((q - .5) * 5) ** 2))); curve(299, '#3b3b3b', q => q < .5 ? .5 : 0); curve(309, '#3b3b3b', q => q < .45 ? -(.45 - q) * 1.5 : 0);
    t('MODE', 512, 265, 7.6, WHITE, 'left'); t('Q', 552, 238); t('FREQ', 607, 324); t('GAIN', 517, 385); t('EQUALIZER', 517, 431);
    [['40', 574, 301], ['120', 573, 275], ['340', 592, 256], ['1k', 621, 256], ['3k3', 642, 275], ['10k', 642, 301]].forEach(([a, x, y]) => t(a, x, y, 6.5, '#8a8a8a'));
    t('HIGH', 704, 228, 7.4, WHITE, 'left'); t('HIGH\nMID', 704, 273, 7.4, WHITE, 'left'); t('LOW\nMID', 704, 323, 7.4, WHITE, 'left'); t('LOW', 704, 377, 7.4, WHITE, 'left'); t('HIGH 2', 655, 253, 7.4); t('LOW 2', 655, 352, 7.4);
    wire([[670, 227], [655, 227], [655, 245]]); wire([[670, 277], [655, 277], [655, 261]]); wire([[670, 327], [655, 327], [655, 344]]); wire([[670, 377], [655, 377], [655, 360]]);
    [202, 269, 335, 402].forEach((y, i) => t(i + 1, 811, y)); [['1-4', 227], ['5-8', 277], ['9-12', 327], ['13-16', 377]].forEach(([a, y]) => t(a, 864, y, 7.6, WHITE, 'left'));
    t('LEVEL', 954, 238); t('MONO BUS', 954, 284); t('PAN / BAL', 954, 371); t('STEREO BUS', 954, 417); t('DATA /\nAUDIO', 946, 91, 6.8, WHITE, 'left'); t('ACCESS', 933, 133, 6.8); g.fillStyle = '#111'; box(908, 130, 917, 137, 2); g.fill();
    wire([[914, 113], [935, 113]], WHITE, 1.4); g.fillStyle = WHITE; g.beginPath(); g.arc(X(914), Y(113), 2.6 * s, 0, 7); g.fill(); g.beginPath(); g.moveTo(X(938), Y(113)); g.lineTo(X(932), Y(110)); g.lineTo(X(932), Y(116)); g.fill(); wire([[919, 113], [924, 108], [929, 108]], WHITE, 1.2, 1); wire([[922, 113], [927, 118], [931, 118]], WHITE, 1.2, 1);
    // monitor and talkback
    area(1663, 65, 1767, 438); area(1773, 65, 1878, 438); t('MONITOR', 1715, 72, 9); t('LAMP', 1862, 82, 7.4); t('12 V ⎓\n5 W', 1865, 100, 6.4); t('TALKBACK', 1826, 141, 9); t('EXT MIC', 1826, 216, 7.4);
    for (const [x, y, a] of [[1715, 180, 'MONITOR LEVEL'], [1715, 268, 'PHONES LEVEL'], [1826, 268, 'TALK LEVEL']]) { g.fillStyle = WHITE; for (let i = 1; i < 12; i++) { const q = (i - 6) * .4; if (Math.abs(q) > 2.1) continue; g.beginPath(); g.arc(X(x + Math.sin(q) * 23), Y(y - Math.cos(q) * 23), 1.3 * s, 0, 7); g.fill(); } wire([[x - 13, y + 17], [x - 10, y + 13]], WHITE, 1); wire([[x + 13, y + 17], [x + 10, y + 13]], WHITE, 1); t('MIN', x - 15, y + 27, 6.4); t('MAX', x + 15, y + 27, 6.4); t(a, x, y + 36, 7); }
    t('(JACKS IN SIDE CAPS)', 1715, 311, 6.2); phones(1715, 236); g.strokeStyle = WHITE; g.lineWidth = 1.3 * s; box(1709, 133, 1721, 153, 2); g.stroke(); g.beginPath(); g.arc(X(1715), Y(146), 4 * s, 0, 7); g.stroke(); g.beginPath(); g.arc(X(1715), Y(137.5), 1.8 * s, 0, 7); g.stroke();
    t('MONO', 1715, 367); t('DIM', 1715, 417); t('TALK A', 1826, 367); t('TALK B', 1826, 417);
    // fader strips
    const scale = x => {
      g.fillStyle = '#060606'; box(x - 2.8, 767, x + 2.8, 1010, 2.8); g.fill();
      const mark = (y, a, b) => { g.lineWidth = 1 * s; g.strokeStyle = '#c4c4c2'; g.beginPath(); g.moveTo(X(x - a), Y(y)); g.lineTo(X(x - b), Y(y)); g.moveTo(X(x + b), Y(y)); g.lineTo(X(x + a), Y(y)); g.stroke(); };
      for (const [a, y] of [['10', 778], ['5', 805.5], ['0', 833], ['-5', 861], ['-10', 889], ['-20', 917], ['-30', 944], ['-40', 958], ['-50', 972], ['-60', 986], ['-∞', 1000]]) { mark(y, 16, 5); t(a, x - 19, y, 5.4, '#c4c4c2'); }
      for (const [y0, y1, n] of [[778, 805.5, 5], [861, 889, 5], [889, 917, 5], [917, 944, 5], [944, 958, 4], [958, 972, 4], [972, 986, 4], [986, 1000, 4]]) for (let i = 1; i < n; i++) mark(y0 + (y1 - y0) * i / n, 13, 5);
      g.strokeStyle = '#c4c4c2'; g.lineWidth = 1.1 * s; for (const y of [809, 836.5]) for (const q of [-1, 1]) { box(q < 0 ? x - 15 : x + 5, y, q < 0 ? x - 5 : x + 15, y + 21, 3); g.stroke(); }
    };
    const strip = (x, i, foot) => { if (i % 2) area(x - 26, 463, x + 26, 1049); else { g.strokeStyle = '#222'; g.lineWidth = 1.3 * s; box(x - 26, 463.5, x + 26, 1048.5); g.stroke(); }
      t('SELECT', x, 504, 7.2); t('SOLO', x, 629, 7.2); t('MUTE', x, 725, 7.2); area(x - 11, 511, x + 3, 584, '#1b1b1b', 3);
      [['COMP', 518], ['CLIP', 529], ['-6', 537], ['-12', 544], ['-18', 551], ['-30', 558], ['-60', 565], [foot, 576]].forEach(([a, y], n) => { led(x - 4, y, i == 0 && foot == 'GATE' && (n == 5 || n == 6) ? '#35e08a' : 0); t(a, x + 6, y, 5.9, WHITE, 'left'); }); scale(x); };
    area(141, 463, 183, 1049); area(1042, 463, 1084, 1049); chX.forEach((x, i) => strip(x, i, 'GATE')); buX.forEach((x, i) => strip(x, i, 'PRE'));
    area(1521, 463, 1582, 1049); scale(1552); t('SELECT', 1552, 504, 7.2); led(1547, 518, '#ff6a2a'); t('COMP', 1558, 518, 5.9, WHITE, 'left'); t('CLEAR SOLO', 1552, 583, 7.2); t('SOLO', 1552, 629, 7.2); t('MUTE', 1552, 725, 7.2); area(1536, 1032, 1567, 1044, '#4d5859', 3); t('MAIN', 1552, 1038.5, 7.4, '#111');
    area(143, 483, 181, 531, '#4d5a5c', 3); t('DAW\nREMOTE', 162, 518, 7, '#141414'); t('CH 1-16', 161, 739, 7); t('CH 17-32', 161, 795, 7); t('AUX IN / USB\nFX RETURNS', 161, 852, 6.6); t('BUS MASTER', 161, 908, 7);
    t('SENDS\nON FADER', 1063, 518, 6.8); t('GROUP\nDCA 1-8', 1063, 739, 7); t('BUS 1-8', 1063, 795, 7); t('BUS 9-16', 1063, 852, 7); t('MATRIX 1-6\nMAIN C', 1063, 908, 6.8);
    phones(161, 450); phones(1859, 450); g.fillStyle = WHITE; for (const [x, q] of [[143, -1], [1876, 1]]) { g.beginPath(); g.moveTo(X(x + 4 * q), Y(451)); g.lineTo(X(x - 3 * q), Y(447)); g.lineTo(X(x - 3 * q), Y(455)); g.fill(); }
    // scenes, assign, mute groups
    area(1589, 462, 1878, 538); area(1589, 545, 1878, 857); area(1589, 864, 1709, 1049); t('SCENES', 1733, 470, 9); t('ASSIGN', 1733, 552, 9); t('MUTE GROUPS', 1649, 871, 9);
    [['PREV', 1629], ['NEXT', 1678], ['UNDO', 1733], ['GO', 1802]].forEach(([a, x]) => t(a, x, 526, 7)); g.strokeStyle = '#5b6466'; g.lineWidth = 1.6 * s; box(1781, 484, 1824, 520, 3); g.stroke();
    asX.forEach((x, i) => { t(i + 1, x, 627); t(i + 5, x, 725); t(i + 9, x, 774); [1, 5, 9].forEach((n, q) => t(n + i, x - 27, 644 + q * 8.5, 5.6)); });
    t('SET', 1628, 804); wire([[1637, 804], [1801, 804]], '#8a8f90', 1.3); ['A', 'B', 'C'].forEach((a, i) => t(a, 1663 + i * 69, 826));
    [908, 952, 998].forEach((y, r) => [1623, 1674].forEach((x, c) => t(r * 2 + c + 1, x, y + 19)));
    VIEWS.forEach(([x, y]) => { area(x - 11, y - 22, x + 11, y - 13, '#5f6b6d', 3); t('VIEW', x, y - 17.2, 6.6, '#16191a'); });
    // screws
    for (const [x, y] of [[129, 167], [129, 422], [275, 265], [454, 167], [685, 167], [454, 422], [685, 422], [553, 264], [721, 301], [296, 423], [880, 167], [880, 301], [910, 72], [957, 133], [910, 167], [996, 167], [996, 301], [130, 452], [318, 452], [475, 452], [580, 452], [632, 452], [816, 452], [999, 452], [1062, 452], [1159, 452], [1218, 452], [1377, 452], [1550, 452], [1628, 449], [130, 652], [130, 929], [1063, 653], [1063, 930], [398, 586], [607, 586], [816, 586], [1034, 586], [1298, 586], [1512, 609], [241, 738], [398, 738], [555, 738], [712, 738], [869, 738], [1141, 738], [1298, 738], [1455, 738], [241, 1081], [398, 1081], [555, 1081], [659, 1081], [817, 1081], [974, 1081], [1141, 1081], [1298, 1081], [1455, 1081], [1550, 1081], [1680, 180], [1680, 424], [1859, 247], [1859, 392], [1859, 491], [1859, 806], [1662, 730], [1802, 730], [1598, 841], [1598, 880], [1700, 880], [1648, 1028]]) { g.fillStyle = '#2b2a2a'; g.beginPath(); g.arc(X(x), Y(y), 5.2 * s, 0, 7); g.fill(); g.fillStyle = '#3f3c3b'; g.beginPath(); g.arc(X(x), Y(y), 4.4 * s, 0, 7); g.fill(); g.strokeStyle = '#141414'; g.lineWidth = 1.3 * s; g.beginPath(); g.moveTo(X(x - 2.4), Y(y)); g.lineTo(X(x + 2.4), Y(y)); g.moveTo(X(x), Y(y - 2.4)); g.lineTo(X(x), Y(y + 2.4)); g.stroke(); }
  });
  { const a = P(98, 59), b = P(1902, 1130), m = new T.Mesh(new T.PlaneGeometry(b[0] - a[0], a[1] - b[1]), printed(legend)); m.receiveShadow = true; k.put(top, m, 0, (a[1] + b[1]) / 2, .006); }

  /* ---- shared shapes ---- */
  const bigF = S(k.rbox(w(30), w(27), .012, w(5), pl('#121212'), .002)), smF = S(k.rbox(w(21), w(18), .012, w(4), pl('#121212'), .002));
  const keyCap = (a, b) => { const g = k.rbox(w(a), w(b), 3.4 * U, w(4.5), pl(C.key), .7 * U).geometry; return { geo: g, mat: pl(C.key), z: 0, flat: 1 }; };
  const big = [bigF, keyCap(25, 22)], small = [smF, keyCap(17, 14)];
  const arcTex = (lit = []) => tex(256, 256, g => { g.translate(128, 128); const q = g.createRadialGradient(0, 0, 60, 0, 0, 127); q.addColorStop(0, '#2a2929'); q.addColorStop(1, '#454343'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 127, 0, 7); g.fill(); for (let i = 0; i < 13; i++) { g.save(); g.rotate((i - 6) * .393); const on = lit.includes(i); if (on) { g.shadowColor = '#ff4a1c'; g.shadowBlur = 14; } g.fillStyle = on ? '#ff5a2a' : '#1b1a1a'; g.fillRect(-4, -116, 8, 27); g.restore(); } });
  const capRidges = (r0, r1, h, mark, mat = pl(C.knob)) => { // tapered cap with flutes
    const n = 48, pos = [], idx = []; for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) { const f = i % 6 < 1 ? .93 : 1, rr = [r0, r1 * 1.02, r1 * .88, 0][j] * (j < 2 ? f : 1), z = [0, h * .9, h, h][j], a = i / n * Math.PI * 2; pos.push(Math.cos(a) * rr, Math.sin(a) * rr, z); }
    for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); }
    let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const out = [{ geo: g, mat, z: .01 }];
    if (mark) { const m = k.box(r1 * .16, r1 * .75, .006, mark), v = k.box(r1 * .16, .006, h * .8, mark); m.geometry.translate(0, r1 * .5, h); v.geometry.rotateX(-Math.atan((r0 - r1) / h) * -1); v.geometry.translate(0, (r0 + r1) / 2 + .003, h * .45); const mm = new T.MeshBasicMaterial({ color: lin(mark), toneMapped: false }); out.push({ geo: m.geometry, mat: mm, z: .01, ink: 1 }, { geo: v.geometry, mat: mm, z: .01, ink: 1 }); }
    return out;
  };
  const knob = lit => [S(k.cyl(w(28), 1.6 * U, pl(C.skirt), { top: w(27) })), ink(new T.CircleGeometry(w(27), 40), arcTex(lit), 1.6 * U + .002), ...capRidges(w(16), w(12.5), 20 * U, '#ff4a24')];
  const pot = capRidges(w(15), w(11.5), 20 * U, '#f2f2f0'), enc = capRidges(w(17), w(13.5), 16 * U);
  const K = { turn: 1, press: 0, zoom: 5 };
  const one = (id, x, y, l, o) => many(top, id, [P(x, y)], l, { z: .008, zoom: 5, ...o }), set = (id, xy, l, o) => many(top, id, xy.map(p => P(...p)), l, { z: .008, zoom: 6, ...o });
  const lit = (id, x, y, c, a = 25, b = 22, face = top, map = P, z = 3.4 * U + .012) => { const m = new T.Mesh(new T.PlaneGeometry(w(a - 3), w(b - 3)), new T.MeshBasicMaterial({ color: lin(c), toneMapped: false })); m.userData.ink = 1; m.userData.part = id; const h = new T.Mesh(new T.PlaneGeometry(w(a + 18), w(b + 18)), new T.MeshBasicMaterial({ map: halo(c), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); h.userData.ink = 1; h.userData.part = id; h.position.z = -.03; m.add(h); const p = map(x, y); return k.put(face, m, p[0], p[1], z); };
  const halos = {}, halo = c => halos[c] ??= tex(64, 64, g => { const q = g.createRadialGradient(32, 32, 8, 32, 32, 32); q.addColorStop(0, c); q.addColorStop(1, '#000'); g.fillStyle = q; g.globalAlpha = .5; g.fillRect(0, 0, 64, 64); });
  const AMBER = '#ffdf55', GREEN = '#6affa8', RED = '#ff8f8f';

  /* ---- channel strip ---- */
  one('gain', 205, 202, knob([10]), K); one('lowfreq', 346, 202, knob([0, 1, 2]), K); one('phantom', 178, 264, big); one('phase', 231, 264, big); one('lowcut', 346, 264, big);
  const hit = (a, b) => [S(k.frame(w(a + 3), w(b + 3), .012, w(2.4), w(3), pl('#101010', 1.01))), { ...S(k.box(w(a), w(b), .008, pl('#000'))), mat: new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }) }];   // a thin rim that lights up, and a clear plate to tap
  one('inmeter', 275, 201, hit(16, 70)); one('grmeter', 275, 349, hit(16, 72)); one('eqmode', 454, 264, hit(20, 100), { press: 0 });
  one('gatethr', 205, 349, knob([0]), K); one('compthr', 346, 349, knob([7, 8]), K); one('gate', 205, 411, big); one('comp', 346, 411, big);
  one('eqq', 552, 202, knob([3, 4, 5, 6, 7, 8, 9]), K); one('eqfreq', 607, 288, knob([6, 7]), K); one('eqgain', 517, 349, knob(), K); one('eqmode', 493, 264, big); one('eqon', 517, 411, big);
  set('eqband', [227, 277, 327, 377].map(y => [685, y]), big); lit('eqband', 685, 227, AMBER); set('sendbank', [227, 277, 327, 377].map(y => [845, y]), big); lit('sendbank', 845, 227, AMBER);
  [[], [3, 4, 5], [2, 3, 4, 5, 6, 7], []].forEach((a, i) => one('sendknob', 777, [202, 269, 335, 402][i], knob(a), K));
  one('monolevel', 954, 202, knob(), K); one('monobus', 954, 264, big); one('pan', 954, 335, knob([6, 7]), K); one('stereobus', 954, 397, big); lit('stereobus', 954, 397, AMBER);
  one('usb', 925, 94, [S(k.frame(w(38), w(21), .05, w(2.5), w(3), metal('#c4c8c8'))), S(k.box(w(32), w(15), .006, pl('#050505'))), at(S(k.box(w(27), w(6), .03, pl('#5a5a5a')), null, .015), 0, w(3))]);
  set('view', VIEWS, small);

  /* ---- fader strips ---- */
  const fcap = (() => { const pts = [[-13.2, .5], [-13.2, 9.5], [-12.4, 11.8], [-11, 12.4], [-9.6, 11.6], [-8.6, 9.2], [-5, 7.8], [-.6, 7.4], [-.4, 8.2], [3.5, 8.4], [7, 9.4], [10, 11.4], [11.6, 12.6], [12.8, 12], [13.2, 10], [13.2, .5]], m = k.plate(pts.map(p => p.map(v => v * U)), 11.8 * U, metal('#8f8f8d', .36), .012); m.geometry.rotateY(Math.PI / 2); m.geometry.rotateX(Math.PI / 2); m.geometry.rotateZ(0); m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; m.geometry.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -b.min.z); return [S(m)]; })();
  const row = (id, xs, y, l, o) => set(id, xs.map(x => [x, y]), l, o), FD = { press: 0, zoom: 7 };
  for (const [xs, a] of [[chX, ['select', 'chmeter', 'solo', 'mute', 'fader']], [buX, ['busselect', 'busmeter', 'bussolo', 'busmute', 'busfader']]]) { row(a[0], xs, 485, big); row(a[1], xs.map(x => x - 4), 548, hit(14, 73)); row(a[2], xs, 609, big); row(a[3], xs, 706, big); row(a[4], xs, 833, fcap, FD); }
  lit('select', chX[0], 485, GREEN);
  one('mainselect', 1552, 485, big); one('mainselect', 1547, 518, hit(12, 8)); one('clearsolo', 1552, 564, big); one('mainsolo', 1552, 609, big); one('mainmute', 1552, 706, big); one('mainfader', 1552, 833, fcap, FD);
  one('remote', 161, 500, big); one('sof', 1063, 500, big); set('inlayer', layY.map(y => [161, y]), big); set('buslayer', layY.map(y => [1063, y]), big);
  for (const [id, x, key] of [['inlayer', 161, 'in'], ['buslayer', 1063, 'bus']]) { const m = lit(id, x, 719, GREEN); k.screens.push(s => { m.position.y = P(x, layY[s[key] || 0])[1]; }); }
  /* Small displays. Mix bus, DCA, ST and assign displays follow Behringer's product photo, with its texts and colors. Channels show only their number, top left on black,
     as in the example on manual page 7. For the other layers no source shows the display, so it stays dark. */
  const BLUE = ['#2f6fb8', '#17306e', '#3c86ff', '#7fe0ff'], GRN = ['#2f9a3a', '#0f3d14', '#4fd45c', '#c9ffcf'], VIO = ['#6a3fc0', '#2c1a66', '#7a45f0', '#a98cff'], OFF = ['#0b0c0e', '#0b0c0e', '#0b0c0e', '#f4f6f7'];
  const lcds = (id, xs, look) => { row(id, xs, 652.5, [S(k.rbox(w(48), w(38), .014, w(3), pl('#0a0a0a'), .003))], { press: 0, zoom: 7 });
    xs.forEach((x, i) => { const c = k.screen(w(45), w(35), 180, (g, W, Hh, s) => { const { num, name, kind, hue, rows } = look(s, i), q = g.createRadialGradient(W / 2, Hh / 2, 8, W / 2, Hh / 2, W * .6); q.addColorStop(0, hue[0]); q.addColorStop(1, hue[1]); g.fillStyle = q; g.fillRect(0, 0, W, Hh); g.strokeStyle = hue[2]; g.lineWidth = 5; g.strokeRect(3, 3, W - 6, Hh - 6); g.fillStyle = hue[3]; g.textBaseline = 'middle'; g.textAlign = 'left';
      if (rows) { g.font = `600 29px ${FONT}`; rows.forEach(([a, x, y, al]) => { g.textAlign = al || 'left'; g.fillText(a, x * W, y * Hh); }); return; }
      if (num) { g.font = `600 38px ${FONT}`; g.fillText(num, 13, 32); } if (name) { g.font = `600 34px ${FONT}`; g.fillText(name, 13, Hh - 28); }
      if (kind == 'bar') for (let n = 0; n < 5; n++) g.fillRect(W - 42, 40 + n * 9, 28, 4); if (kind == 'fader') { g.fillRect(W - 28, 34, 5, 58); g.fillRect(W - 35, 50, 19, 12); }
      if (kind == 'boxes') for (const [X, Y, r] of [[.62, .58, -.35], [.82, .55, .3]]) { g.save(); g.translate(X * W, Y * Hh); g.rotate(r); g.fillRect(-13, -19, 26, 38); g.fillStyle = hue[1]; g.beginPath(); g.arc(0, 6, 7, 0, 7); g.arc(0, -9, 4, 0, 7); g.fill(); g.restore(); g.fillStyle = hue[3]; }
    }); c.userData.part = id; const p = P(x, 652.5); k.put(top, c, p[0], p[1], .026); }); };
  const nm = v => { const m = /^(Ch|Bus|DCA)(.*)$/.exec(v || ''); return !m ? { hue: OFF } : m[1] == 'Ch' ? { num: v, hue: OFF } : m[1] == 'Bus' ? { num: m[2], name: 'MixBus', kind: 'bar', hue: BLUE } : { num: m[2], name: 'DCA', kind: 'fader', hue: [VIO, VIO, GRN, BLUE, GRN, GRN, BLUE, BLUE][m[2] - 1] }; };
  lcds('lcd', chX, (s, i) => nm(LAYERS.input[s.in || 0][i])); lcds('buslcd', buX, (s, i) => nm(LAYERS.bus[s.bus || 0][i])); lcds('mainlcd', [1552], () => ({ num: 'ST', kind: 'boxes', hue: BLUE }));
  lcds('asglcd', asX, () => ({ hue: GRN, rows: [['FX01', .05, .18], ['time', .95, .18, 'right'], ['332ms', .95, .42, 'right'], ['FX01', .05, .62], ['mute', .95, .62, 'right'], ['FX01', .05, .85], ['tap', .88, .85, 'right']] }));

  /* ---- monitor and talkback ---- */
  one('monlevel', 1715, 180, pot, K); one('phoneslevel', 1715, 268, pot, K); one('talklevel', 1826, 268, pot, K); one('monmono', 1715, 348, big); one('dim', 1715, 398, big); set('talk', [[1826, 348], [1826, 398]], big);
  /* XLR: flange, shell, insert and real pins or holes. Pin places follow the photos. */
  const XLR3 = [[-.42, .12], [.42, .12], [0, -.42]], XLR4 = [[-.44, .2], [.44, .2], [-.22, -.3], [.22, -.3]], DIN5 = [[-.6, 0], [-.42, .42], [0, .6], [.42, .42], [.6, 0]];
  const xlr = (r, male, pins, o = {}) => { const l = [S(k.ring(r * 1.02, r * .86, .05, pl('#1b1b1b', o.g))), S(k.ring(r * .86, r * .74, male ? .035 : .06, pl('#333333', o.g))), S(k.cyl(r * .74, .012, pl(male ? '#0e0e0e' : '#1f1f1f', o.g)))]; if (!male) l.push(S(k.cyl(r * .66, .05, pl('#242424', o.g))));
    const g = pins.map(([x, y]) => { const m = k.cyl(r * (o.pin || .1), male ? .06 : .006, pl('#000000'), { seg: 14 }); m.geometry.translate(x * r * .9, y * r * .9, male ? .01 : .05); return m.geometry; }); l.push({ geo: join(g), mat: male ? metal('#d8d8d4') : pl('#000000') });
    if (o.latch) l.push(at(S(k.rbox(r * .72, r * .44, .07, r * .12, metal('#6f7272', .4), .008)), 0, r * 1.12)); if (o.screws) l.push({ geo: join(o.screws.map(([x, y]) => { const m = k.cyl(r * .17, .03, pl('#141414')); m.geometry.translate(x * r, y * r, 0); return m.geometry; })), mat: pl('#1a1a1a', o.g) }); return l; };
  const join = gs => { gs = gs.map(g => g.index ? g.toNonIndexed() : g); const out = new T.BufferGeometry(); for (const [n, z] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = new Float32Array(gs.reduce((q, g) => q + g.attributes[n].array.length, 0)); let i = 0; gs.forEach(g => { a.set(g.attributes[n].array, i); i += g.attributes[n].array.length; }); out.setAttribute(n, new T.BufferAttribute(a, z)); } return out; };
  const SK = { press: 0, zoom: 5 }, scr2 = [[-.88, .95], [.88, -.95]];
  one('lamp', 1826, 102, xlr(w(23), false, XLR4, { latch: 1, screws: scr2 }), SK); one('extmic', 1826, 182, xlr(w(25), false, XLR3, { screws: scr2 }), SK);

  /* ---- scenes, assign, mute groups ---- */
  set('scprev', [[1629, 502], [1678, 502]], small); one('scundo', 1733, 502, big); one('scgo', 1802, 502, big);
  asX.forEach((x, i) => one('asgknob', x, 593, knob([[6], [7], [1, 2], [4, 5]][i]), K)); set('asgbtn', [...asX.map(x => [x, 706]), ...asX.map(x => [x, 755])], big); set('asgset', [[1663, 811], [1732, 811], [1801, 811]], small); lit('asgset', 1663, 811, RED, 17, 14); set('mutegrp', [908, 952, 998].flatMap(y => [[1623, y], [1674, y]]), big);
  { // arm rest: raised pad that hangs over the front bar
    const c = P(1796.5, 1026), dots = tex(512, 900, (g, W, Hh) => { g.fillStyle = '#464545'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#373636'; for (let y = 8; y < Hh; y += 14) for (let x = 8; x < W; x += 11) g.fillRect(x, y, 6, 8); });
    k.put(top, k.rbox(w(160), w(328), 24 * U, w(26), pl('#373636'), 2 * U), c[0], c[1], -16 * U);
    const m = new T.Mesh(new T.PlaneGeometry(w(136), w(270)), printed(dots)); k.put(top, m, c[0], P(0, 1014)[1], 8 * U + .003); k.put(top, k.rbox(w(136), w(10), 3 * U, w(5), pl('#3d3c3c'), U), c[0], P(0, 1156)[1], 8 * U);
  }

  /* ================= display housing ================= */
  const hs = k.group(scene, 0, HH * U, zOf(HD)); hs.rotation.x = -(Math.PI / 2 - H);
  const cosH = Math.cos(H - A), Q = (px, py) => [(px - 1000) / R * U, (547.3 - (py - 2) / R - (HD * CA + HH * SA)) / cosH * U], q = n => n / R * U;
  { const a = Q(1028, 74), b = Q(1649, 436), rings = [[5, 0, 0], [2.6, 0, -.9], [.8, 0, -3], [0, 0, -6], [0, 9, -24], [0, 9, -66]], N = 12, pos = [], idx = [];
    for (const [inset, up, z] of rings) { const x0 = a[0] + inset * U, x1 = b[0] - inset * U, y1 = a[1] + (up - inset) * U, y0 = b[1] + inset * U, rr = (15 - inset * .8) * U; for (const [cx, cy, f] of [[x1 - rr, y1 - rr, 0], [x0 + rr, y1 - rr, 1], [x0 + rr, y0 + rr, 2], [x1 - rr, y0 + rr, 3]]) for (let i = 0; i < N; i++) { const q = (f + i / (N - 1)) * Math.PI / 2; pos.push(cx + Math.cos(q) * rr, cy + Math.sin(q) * rr, z * U); } }
    const n = N * 4; for (let j = 0; j + 1 < rings.length; j++) for (let i = 0; i < n; i++) { const p = j * n + i, q = j * n + (i + 1) % n; idx.push(p, p + n, q, q, p + n, q + n); } for (let i = 1; i + 1 < n; i++) idx.push(0, i, i + 1);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const o = new T.Mesh(g, pl(C.house)); o.castShadow = o.receiveShadow = true; hs.add(o); }
  const glass = Q(1307.5, 204.5); k.put(hs, k.frame(q(474), q(236), .035, q(8), q(14), pl('#1d1c1c')), glass[0], glass[1], 0); k.put(hs, k.rbox(q(460), q(222), .012, q(8), pl('#050505'), .002), glass[0], glass[1], 0);
  const hOne = (id, x, y, l, o) => many(hs, id, [Q(x, y)], l, { z: .002, zoom: 5, ...o }), hSet = (id, xy, l, o) => many(hs, id, xy.map(p => Q(...p)), l, { z: .002, zoom: 6, ...o });
  const hText = (s, x, y, h = .05, o = {}) => { const p = Q(x, y), n = s.length * h * .62, m = new T.Mesh(new T.PlaneGeometry(n, h * 1.5), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(Math.round(n / h * 60), 90, (g, W, Hh) => { g.fillStyle = '#e6e6e4'; g.font = `600 60px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, Hh / 2 + 3); }) })); m.userData.ink = 1; k.put(hs, m, p[0], p[1], .008); };
  {
    const c = [1247, 197.5], sw = q(314), sh = q(188);
    hOne('screen', c[0], c[1], [S(k.rbox(sw + .02, sh + .02, .018, .01, pl('#0a0a0a'), .002))], { press: 0, zoom: 6.5 });
    const scr = k.screen(sw, sh, 1200, (g, W, Hh, s) => { g.setTransform(W / 1000, 0, 0, Hh / 600, 0, 0); lcdScreen(g, s, 'x32'); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'screen'; const p = Q(...c); k.put(hs, scr, p[0], p[1], .024);
  }
  { // main meters: 24 steps, clip at the top
    const steps = ['CLIP', -1, -2, -3, -4, -6, -8, -10, -12, -15, -18, -21, -24, -27, -30, -33, -36, -39, -42, -45, -48, -51, -54, -57], c = Q(1470, 203);
    const m = new T.Mesh(new T.PlaneGeometry(q(116), q(190)), new T.MeshBasicMaterial({ map: tex(696, 1140, g => { g.fillStyle = '#070707'; g.fillRect(0, 0, 696, 1140); steps.forEach((v, i) => { const y = 62 + i * 40.5; [[164, 9], [366, 7], [484, 8]].forEach(([x, from]) => { const on = i >= from; g.fillStyle = on ? (i <= 10 ? '#ff8a2a' : '#2ee07a') : '#1d1d1d'; g.fillRect(x, y - 9, 50, 18); }); g.fillStyle = '#fff'; g.font = `600 34px ${FONT}`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(v, 330, y); }); g.textAlign = 'center'; g.fillText('M/C', 189, 1056); g.fillText('SOLO', 189, 1096); g.fillText('L', 391, 1056); g.fillText('R', 509, 1056); g.fillStyle = '#333'; g.fillRect(6, 0, 4, 1140); }) }));
    m.userData.ink = 1; const gp = new T.Group(); gp.add(m); const base = k.box(q(116), q(190), .004, pl('#070707')); base.position.z = -.004; gp.add(base); k.put(hs, gp, c[0], c[1], .02); k.part('mainmeter', gp, { n: [0, -.25, .97], az: 0, zoom: 5.5 });
  }
  const hKey = (a, b) => [S(k.rbox(q(a + 4), q(b + 4), .012, q(6), pl('#0c0c0c'), .002)), S(k.rbox(q(a), q(b), 3 * U, q(5), pl('#2b2a2a'), .8 * U))];
  ['home', 'meters', 'routing', 'setup', 'library', 'effects', 'mute', 'utility'].forEach((id, i) => { const y = 102 + i * 29.15; hOne('k-' + id, 1575.5, y, hKey(54, 21)); const p = Q(1575.5, y), word = id == 'mute' ? 'MUTE GRP' : id.toUpperCase();
    const c = k.screen(q(50), q(17), 200, (g, W, Hh, s) => { const on = SCREENS[s.s || 0].key == word; g.fillStyle = '#1f1e1e'; g.fillRect(0, 0, W, Hh); g.fillStyle = on ? '#3dff86' : '#b9b9b7'; g.font = `600 42px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, W / 2, Hh / 2 + 2, W - 10); }); c.userData.part = 'k-' + id; k.put(hs, c, p[0], p[1], 3 * U + .004); });
  const eX = [1114, 1170.5, 1227.5, 1284, 1340.5, 1397]; hSet('encoder', eX.map(x => [x, 361]), enc, { press: 1 }); eX.forEach(x => { const p = Q(x, 332); k.put(hs, k.box(q(1.6), q(20), .003, pl('#0c0c0c')), p[0], p[1], .001); });
  hSet('layerkeys', [[1500, 343], [1500, 378.5]], hKey(20, 24)); hSet('pagekeys', [[1556, 361], [1593, 361]], hKey(26, 21));
  [['▲', 1500, 343], ['▼', 1500, 378.5], ['◀', 1556, 361], ['▶', 1593, 361]].forEach(([s, x, y]) => { const p = Q(x, y); k.put(hs, k.text(s, { h: .055, color: '#c9ced2' }), p[0], p[1], 3 * U + .004); });
  hText('LAYER', 1469, 361, .042); hText('PAGE SELECT', 1574, 339, .042); hText('NO', 1556, 382, .036); hText('YES', 1593, 382, .036); hText('MIC', 1087, 417, .038); for (const x of [1058, 1065, 1072]) { const p = Q(x, 417); k.put(hs, k.box(q(2.4), q(10), .003, pl('#050505')), p[0], p[1], .001); }

  /* ================= rear panel, seen from behind ================= */
  const rear = k.face(scene, 'right', 0, 0, zOf(524.6)), F = (x, y) => [(x - 1000) / R * U, (443 - y) / R * U];
  const G = 1.3, oX = Array.from({ length: 8 }, (_, i) => 378 + 58.1 * i), aX = Array.from({ length: 8 }, (_, i) => 885.5 + 58.1 * i), bX = Array.from({ length: 8 }, (_, i) => 1395 + 58.1 * i), xX = [1569.5, 1628, 1686, 1743.5, 1801.5];
  const plate = tex(4096, Math.round(4096 * 293 / 1802), (g, W, Hh) => {
    const s = W / 1802, X = x => (x - 99) * s, Y = y => (y - 150) * s, WH = '#dededc';
    const box = (x0, y0, x1, y1, r = 5) => { const a = X(x0), b = Y(y0), c = X(x1), d = Y(y1); r *= s; g.beginPath(); g.moveTo(a + r, b); g.arcTo(c, b, c, d, r); g.arcTo(c, d, a, d, r); g.arcTo(a, d, a, b, r); g.arcTo(a, b, c, b, r); g.closePath(); };
    const t = (a, x, y, z = 8, c = WH, al = 'center') => { g.fillStyle = c; g.font = `600 ${z * 1.18 * s}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; String(a).split('\n').forEach((q, i) => g.fillText(q, X(x), Y(y + i * z * 1.05))); };
    const frame = (...a) => { box(...a); g.strokeStyle = WH; g.lineWidth = 1.4 * s; g.stroke(); }, tag = (a, x0, y0, x1, y1, z = 8.4) => { box(x0, y0, x1, y1, 4); g.fillStyle = WH; g.fill(); t(a, (x0 + x1) / 2, (y0 + y1) / 2 + .6, z, '#222'); };
    g.fillStyle = '#474443'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, W, 2 * s);
    frame(131, 164, 342, 253); tag('MONITOR / CONTROL ROOM OUT', 131, 163, 342, 175); t('R', 214, 185); t('L', 273, 185); t('L', 331, 192); t('BAL / UNBAL', 307, 213, 5.2); t('R', 331, 235);
    frame(346, 164, 815, 333); oX.forEach((x, i) => { tag('OUT ' + (8 - i), x - 26, 163, x + 26, 175); tag('OUT ' + (16 - i), x - 26, 250, x + 26, 262); }); t('PIN 2 = HOT / PIN 3 = COLD', 581, 180.5, 5); t('PIN 2 = HOT / PIN 3 = COLD', 581, 267.5, 5); t('(MAIN RIGHT)', oX[0], 267.5, 5.6); t('(MAIN LEFT)', oX[1], 267.5, 5.6);
    frame(854, 164, 1834, 333); [[aX, 16, 32], [bX, 8, 24]].forEach(([xs, a, b]) => xs.forEach((x, i) => { for (const [n, y] of [[a - i, 164], [b - i, 251]]) { frame(x - 25, y, x + 25, y + 12, 4); t('IN ' + n, x, y + 6.6, 8.4); } for (const y of [236, 323]) { g.fillStyle = i == 0 && y == 236 && xs == bX ? '#ff3030' : '#5a1616'; g.beginPath(); g.arc(X(x - 23), Y(y), 2.4 * s, 0, 7); g.fill(); } }));
    t('SLOT', 519, 351, 9); frame(715, 339, 815, 433); tag('REMOTE CONTROL', 715, 339, 815, 352); t('USB', 737, 366, 7.4); t('ETHERNET', 787, 366, 7.4); frame(829, 339, 945, 433); tag('MIDI', 829, 339, 945, 352); t('IN', 859, 366, 7.4); t('OUT', 915, 366, 7.4);
    frame(950, 339, 1022, 433); tag('AES/EBU OUT', 950, 339, 1022, 352, 7.8); frame(1026, 339, 1072, 433); tag('ULTRANET', 1026, 339, 1072, 352, 7.4); t('PERSONAL\nMONITORING', 1049, 365, 6.4); frame(1076, 339, 1196, 433); tag('B — AES50 — A', 1076, 339, 1196, 352);
    frame(1356, 339, 1834, 433); g.strokeStyle = WH; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(X(1356), Y(387)); g.lineTo(X(1834), Y(387)); g.moveTo(X(1405), Y(340)); g.lineTo(X(1405), Y(432)); g.stroke(); t('AUX IN', 1381, 363.5, 9); g.fillStyle = WH; g.fillRect(X(1357), Y(388), 48 * s, 44 * s); t('AUX OUT', 1381, 411, 9, '#222');
    [[1449, 6], [1484, 6], [1515, 5], [1591, 5], [1649, 4], [1707, 3], [1765, 2], [1823, 1]].forEach(([x, n]) => { for (const y of [348, 425]) { frame(x - 6, y - 5, x + 6, y + 5, 2); t(n, x, y + .5, 6.8); } }); for (const y of [372, 402]) { t('R', 1463, y, 6.8); t('L', 1534, y, 6.8); }
  });
  { const a = F(99, 150), b = F(1901, 443), m = new T.Mesh(new T.PlaneGeometry(b[0] - a[0], a[1] - b[1]), printed(plate, G)); m.receiveShadow = true; k.put(rear, m, 0, (a[1] + b[1]) / 2, 0); }
  const rs = (id, xy, l, o) => many(rear, id, xy.map(p => F(...p)), l, { z: .002, press: 0, zoom: 7, n: [0, 0, 1], ...o }), grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y]));
  const mxlr = xlr(w(25), true, XLR3.map(([x, y]) => [x, -y]), { screws: scr2, g: 1.2 }), fxlr = xlr(w(24), false, XLR3, { latch: 1, screws: [[-.86, .95], [.86, -.95]], g: 1.2 });
  const trs = [S(k.ring(w(16), w(11), .02, pl('#151515', 1.2))), S(k.ring(w(12.5), w(6.5), .075, metal('#c9cdcc'))), S(k.cyl(w(7), .012, pl('#000000')))];
  rs('monout', [[193, 213], [251.5, 213]], mxlr); rs('monout', [[307, 192], [307, 235]], trs); rs('xlrout', grid(oX, [213, 300]), mxlr, { zoom: 8 }); rs('xlrin', [...grid(bX, [213, 300]), ...grid(aX, [213, 300])], fxlr, { zoom: 8 });
  { // mains socket with rocker switch
    const f = k.plate([[-26, -42], [-14, -68], [14, -68], [26, -42], [26, 42], [14, 68], [-14, 68], [-26, 42]].map(p => p.map(w)), .04, pl('#141414', 1.2), .006); rs('power', [[208, 364]], [S(f)], { zoom: 6 });
    const line2 = k.box(w(2.4), w(9), .004, '#ffffff'), ring = k.ring(w(5), w(3.4), .004, '#ffffff'); rs('power', [[208, 341]], [S(k.rbox(w(38), w(36), .07, .015, pl('#0b0b0b', 1.6), .012)), { ...at(S(line2, null, .071), 0, w(8)), ink: 1 }, { ...at(S(ring, null, .071), 0, -w(7)), ink: 1 }], { zoom: 6, press: 1 });
    const blades = join([[-11, -3], [11, -3], [0, 4]].map(([x, y]) => { const m = k.box(w(3), w(10), .02, '#fff'); m.geometry.translate(w(x), w(y), 0); return m.geometry; })); rs('power', [[208, 391]], [S(k.frame(w(46), w(35), .05, w(4), w(7), pl('#0b0b0b', 1.6))), { geo: blades, mat: metal('#b9bcbc'), z: .045 }], { zoom: 6 });
    rs('power', [[208, 304], [208, 418]], [S(k.cyl(w(6), .055, metal('#3a3a3a', .5)))]);
  }
  const usbB = [S(k.frame(w(26), w(24), .05, w(3), w(2), metal('#c4c8c8'))), S(k.box(w(22), w(20), .01, pl('#050505'))), S(k.box(w(11), w(9), .045, pl('#1c1c1c')))], rj = [S(k.frame(w(36), w(32), .06, w(4), w(2), metal('#c4c8c8'))), S(k.box(w(30), w(26), .01, pl('#050505'))), at(S(k.box(w(20), w(3), .03, metal('#c9a24a')), null, .01), 0, w(9))];
  { // card slot with X-USB card
    const card = tex(1460, 264, (g, W, Hh) => { g.fillStyle = '#1b1b1b'; g.fillRect(0, 0, W, Hh); g.strokeStyle = '#dededc'; g.lineWidth = 5; g.strokeRect(6, 6, W - 12, Hh - 12); g.fillStyle = '#dededc'; g.fillRect(6, 6, W - 12, 50); g.fillStyle = '#222'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 44px ${FONT}`; g.fillText('32-CHANNEL USB AUDIO INTERFACE', W / 2, 33); g.fillStyle = '#dededc'; g.font = `600 38px ${FONT}`; g.fillText('USB 2.0', 1010, 84); g.font = `600 78px ${FONT}`; g.fillText('X-USB', 520, 165); });
    rs('slot', [[519.5, 394]], [S(k.rbox(w(367), w(68), .02, w(10), pl('#1d1c1c', 1.2), .004)), { geo: new T.PlaneGeometry(w(319), w(58)), mat: printed(card, G), z: .024, ink: 1 }], { zoom: 8 }); rs('slot', [[386, 395], [653, 395]], [S(k.cyl(w(8), .1, metal('#dededc'), { top: w(7) }), null, .02)]); rs('slot', [[347, 394], [692, 394]], [S(k.cyl(w(6), .035, pl('#101010', 1.2)))]); rs('slot', [[576, 403]], usbB.map(l => ({ ...l, z: (l.z || 0) + .024 })));
  }
  rs('remoteports', [[787, 402]], rj); rs('remoteports', [[737, 405]], usbB); rs('midi', [[859, 394], [915, 394]], [S(k.ring(w(20), w(15.5), .07, metal('#c4c8c8'))), S(k.cyl(w(15.5), .03, pl('#262626'))), { geo: join(DIN5.map(([x, y]) => { const m = k.cyl(w(2.4), .004, pl('#000')); m.geometry.translate(x * w(12), y * w(12), .031); return m.geometry; })), mat: pl('#000') }]); rs('aes', [[986, 388]], mxlr); rs('ultranet', [[1049, 402]], rj);
  rs('aes50', [[1107, 384], [1168, 384]], [S(k.ring(w(26), w(21), .07, pl('#1b1b1b', 1.2))), S(k.cyl(w(21), .02, pl('#101010', 1.2))), S(k.frame(w(30), w(26), .05, w(4), w(2), pl('#2a2a2a', 1.2))), S(k.box(w(23), w(19), .03, pl('#000000'))), at(S(k.rbox(w(17), w(11), .08, w(3), metal('#b9bcbc', .35), .008)), 0, w(27)), { geo: join(scr2.map(([x, y]) => { const m = k.cyl(w(4), .03, pl('#000')); m.geometry.translate(x * w(26), y * w(26), 0); return m.geometry; })), mat: pl('#1a1a1a', 1.2) }]);
  rs('aux', grid([...xX.slice().reverse(), 1428.5], [366, 408]), trs, { zoom: 8 });
  for (const [x, c] of [[1484, '#b01818'], [1515, '#e6e6e2']]) rs('aux', [[x, 372], [x, 403]], [S(k.ring(w(12), w(8), .075, metal('#c9cdcc'))), S(k.ring(w(8), w(3), .06, pl(c))), S(k.cyl(w(3), .02, pl('#000000')))], { zoom: 8 });
}

Guide({
  title: 'Behringer X32', maker: 'Behringer', example: 'phantom power',
  intro: 'Every button, screen and connector of the full-size X32 digital mixer, explained from the manual.',
  manual: { url: MANUAL.url, name: 'Official X32 user manual (PDF)', date: 'marked “Preliminary”, file dated 2017', size: '11 MB', offset: MANUAL.offset },
  sources: MANUAL.shape,
  dist: 22, center: [0, 1.1, 0], floor: -.272,
  views: {
    all:    { n: 'Overview', az: -14, el: 48, d: 18.5, t: [0, .75, .1] },
    top:    { n: 'From above', az: 0, el: 75.1, d: 19.5, t: [0, 1.3, 0] },
    strip:  { n: 'Channel strip', az: 0, el: 62, d: 9, t: [-2.35, 1.6, -.75] },
    input:  { n: 'Inputs', az: 0, el: 62, d: 11.5, t: [-2.1, 1.1, 1.2] },
    screen: { n: 'Display', az: 0, el: 60, d: 8.6, t: [2.45, 1.9, -1.25] },
    bus:    { n: 'Groups and main', az: 0, el: 62, d: 10, t: [1.75, 1.1, 1.3] },
    assign: { n: 'Scenes and assign', az: 0, el: 62, d: 9, t: [3.7, 1.1, 1.3] },
    rear:   { n: 'Rear', az: 180, el: 5, d: 16.5, t: [0, .95, 0] },
    side:   { n: 'Side', az: 82, el: 10, d: 15, t: [0, .9, 0] },
  },
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any knob, button, fader or socket to read what it does. New to mixers? Start with Select, then Gain, then the channel fader.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  modelNote: 'Shape and sizes come from Behringer’s CAD drawing. We checked the top and the rear against Behringer’s own photos.',
});
}
