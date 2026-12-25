/* Soundcraft Si Compact 16, 24 and 32: 3D models and the Guide() call. Content is in content.js, the screens in ../soundcraft-si-expression/display.js and pages.js.
   Scale: U scene units per mm. F = distance from the rear top edge to the front, H = height above the table.
   Sizes and positions: vector drawings on pages 62 and 63 of the manual, in mm. Prints and scale numbers: Soundcraft's flat photos of the Si Compact 24 and 32.
   All three models have the same block of controls against the right edge. X() takes mm from the left edge of the 445 mm body of the Si Compact 16, Y() mm from the top of its drawing. */
{
const U = 1 / 95, TILT = 10 * Math.PI / 180, PL = 488.1, HT = 161.3, FC = 230;
const BLK = '#2e2f33', PANEL = '#2f3034', LIGHT = '#434449', EVEN = '#323337', INK = '#e9e9ec', LIT = '#ffffff', GRN = '#7be3a6', RED = '#ff4a4a', AMB = '#ff5426', BLU = '#5a8dff';
/* BW: body between the end caps. sx: strips. ins, outs: XLR sockets from the left as seen from behind. */
const row = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i);
const MODEL = {
  sic16: { BW: 445, W: 482.6, sx: row(19.6, 14, 24.75), extra: [], main: row(32, 16, 25.4), opt: 73.6, ret: [], send: [], hiq: 148.6, aes: [174.1, 199.3], line: [224.8, 250.2, 275.6, 301], clk: 326.4, midi: [351.8, 377.2], mains: 416.2 },
  sic24: { BW: 643.08, W: 716.36, sx: row(19.6, 22, 24.76), extra: row(27.7, 8, 25.4), main: row(234.4, 16, 25.4), opt: 73.6, ret: row(160.3, 4, 22.84), send: row(251.6, 4, 22.88), hiq: 348.2, aes: [373.6, 399.1], line: [424.5, 449.8, 475.2, 500.6], clk: 526, midi: [551.3, 576.8], mains: 614.9, tray: [7.7, 195.7], lamp2: 1 },
  sic32: { BW: 855, W: 928.28, sx: [...row(19.6, 16, 24.76), ...row(429.6, 14, 24.76)], extra: row(27.8, 16, 25.4), main: row(446.8, 16, 25.4), opt: 82.7, ret: row(370.2, 4, 22.85), send: row(461.8, 4, 22.85), hiq: 558.2, aes: [583.5, 608.9], line: [634.3, 659.7, 685.1, 710.5], clk: 736, midi: [761.3, 786.7], mains: 824.9, tray: [9, 406], lamp2: 1 },
};
const zF = F => (F - FC) * U;

function build(k, model) {
  const M = MODEL[model] || MODEL.sic16, BW = M.BW, T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), black = pl('#0d0e0f'), DX = BW - 445;
  const X = x => x + DX, Y = h => h - 16.6, seq = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i), sx = M.sx, N = sx.length;
  /* places in enlarged parts of the photo, turned into the mm of the drawing */
  const x1 = p => 18.8 + (p - 147) * .1194, y1 = p => 217 + (p - 1683) * .1197, x2 = p => 317.8 + (p - 842) * .1234, y2 = p => 102.6 + (p - 700) * .124, x3 = p => 365 + (p - 137) * .1362, y3 = p => 256.8 + (p - 150) * .1353, y4 = p => 298.1 + (p - 452) * .13525;

  /* ================= body ================= */
  const P = [[0, HT], [-17.5, 136.9], [-22.7, 63.6], [-23.8, 10.3], [416.2, 10.3], [473.9, 37.6], [480.7, 76.5]], prof = pts => pts.map(([F, H]) => [-F, H]);   // x of the outline runs to the rear
  const slab = (pts, w, m, x = -w / 2) => { const o = b.extrude(b.shape(prof(pts)), w, m); o.rotation.y = Math.PI / 2; o.position.set(x * U, 0, -FC * U); scene.add(o); return o; };
  slab(P, BW, pl(BLK));
  for (const x of [BW / 2 - 33.7, 33.7 - BW / 2]) for (const F of [12, 398]) { const f = b.cyl(10, 10.6, black, 13.5); f.rotation.x = Math.PI / 2; f.position.set(x * U, 10.6 * U, zF(F)); scene.add(f); }
  if (model == 'sic16') {
    /* rack ears: a flange in line with the panel, with four oblong holes, and a side plate */
    for (const s of [-1, 1]) { const g = b.shape([[-9.4, -PL / 2], [9.4, -PL / 2], [9.4, PL / 2], [-9.4, PL / 2]], [54.4, 187.7, 333.7, 467].map(p => b.slot(s * .8, PL / 2 - Y(p), 10, 6.8))), o = b.extrude(g, 2.5, pl(BLK)), h = k.group(scene, s * (BW / 2 + 9.4) * U, (HT - PL / 2 * Math.sin(TILT)) * U, zF(PL / 2 * Math.cos(TILT))); h.rotation.x = TILT - Math.PI / 2; o.position.z = -2.6 * U; h.add(o); k.part('ears', o, { zoom: 5 });
      const q = b.box(2.5, PL - 4, 40, pl(BLK)); q.position.set(-s * 8.2 * U, 0, -22.5 * U); h.add(q); k.part('ears', q, { zoom: 5 });
      for (const [a, d] of [[33, 20], [167, 25.5], [327, 25.5], [461, 20]]) { const c = b.cyl(4.3, 1.2, metal('#55575b', .4, .6)); c.rotation.y = Math.PI / 2 * s; c.position.set(-s * 6.8 * U, (PL / 2 - a) * U, -d * U); h.add(c); } }
  } else {
    /* end caps: narrower at the top, with a handle opening */
    const w = (M.W - BW) / 2, px = (a, c) => { const A = (a - 112) * .28354, D = (c - 24) * .28354, r = TILT; return [A * Math.cos(r) - D * Math.sin(r), 162.4 - A * Math.sin(r) - D * Math.cos(r)]; }, soft = (p, lim, n) => { for (; n--; lim /= 2) p = p.flatMap((a, i) => { const z = p[(i + 1) % p.length], q = Math.min(.25, lim / Math.hypot(z[0] - a[0], z[1] - a[1])), m = t => [a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t]; return [m(q), m(1 - q)]; }); return p; };
    const out = soft([[122, 33], [74, 125], [97, 384], [130, 561], [1648, 292], [1843, 156], [1843, 33]].map(q => px(...q)), 5, 3), hole = soft([[395, 352], [452, 392], [1425, 232], [1458, 180], [1420, 129], [687, 129], [575, 153], [470, 230]].map(q => px(...q)), 9, 3);
    for (const s of [-1, 1]) {
      const path = new T.Path(prof(hole).map(([x, y]) => new T.Vector2(x * U, y * U))), g = new T.ExtrudeGeometry(b.shape(prof(out), [path]), { depth: (w - 5) * U, bevelEnabled: true, bevelThickness: 5 * U, bevelSize: 2.5 * U, bevelSegments: 5, curveSegments: 1 });
      const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const H = a.getY(i) / U; a.setZ(i, Math.max(0, a.getZ(i)) * (w - (w - 25) * Math.min(1, Math.max(0, (H - 10) / 152))) / w); }
      if (s < 0) { g.scale(1, 1, -1); for (const n of ['position', 'uv']) { const r = g.attributes[n].array, z = g.attributes[n].itemSize; for (let i = 0; i < g.attributes[n].count; i += 3) for (let j = 0; j < z; j++) { const t = r[i * z + j]; r[i * z + j] = r[(i + 1) * z + j]; r[(i + 1) * z + j] = t; } } } g.computeVertexNormals();
      const o = k.mesh(g, pl(BLK)); o.rotation.y = Math.PI / 2; o.position.set(s * BW / 2 * U, 0, -FC * U); scene.add(o);
      const d = b.extrude(b.shape(prof(hole)), .6, pl('#101013')); d.rotation.y = Math.PI / 2; d.position.set((s * (BW / 2 + .4) - .3) * U, 0, -FC * U); scene.add(d);
    }
  }

  /* ================= top panel ================= */
  const pg = k.group(scene, 0, (HT - PL / 2 * Math.sin(TILT)) * U, zF(PL / 2 * Math.cos(TILT))); pg.rotation.x = TILT;
  const u = b.panel(pg, 'top', BW, PL, 1, 0, 0, 0);
  /* knob scales, from the lower left round to the lower right */
  const w15 = s => s.split(' '), DB = ['-15', '-12', '-10', '-8', '-6', '-4', '-2', '', '2', '4', '6', '8', '10', '12', '15'], FM = w15('22 40 80 125 200 315 500 800 1.3 2 3.2 5 8 13 20'), Q = w15('0.3 0.5 0.7 1 1.6 2.5 4 6 4 2.5 1.6 1 0.7 0.5 0.3'), R1 = 74.8, R2 = 108.4, R3 = 142, R4 = 175.5;
  /* [id, x, y, name, scale, unit, lit segments, second unit at the start] */
  const KN = [
    ['gain', 24.8, R3, 'GAIN', w15('-5 0 4 8 12 16 20 24 28 32 36 40 46 52 58'), 'dB', seq(0, 10, 1)], ['hpf', 24.8, R4, 'HPF', w15('40 50 63 80 100 125 160 200 250 315 400 500 630 800 1k'), '', seq(0, 5, 1), 'Hz'],
    ['gatt', 62, R1, 'ATTACK', w15('0.1 0.3 0.8 3 6 9 14 20 35 50 65 80 95 120 150'), 'ms', [8]], ['grel', 62, R2, 'RELEASE', w15('20 24 28 32 36 40 50 70 90 120 160 200 300 400 500'), 'ms', [8]], ['gdep', 62, R3, 'DEPTH', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -20 -16 -12 -9 -6 -3'), 'dB', seq(0, 6, 1)], ['gthr', 62, R4, 'THRESHOLD', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 8, 1)],
    ['slpf', 98.4, R1, 'S/C  LPF', w15('160 225 315 450 630 900 1.3 1.8 2.5 3.6 5 7.1 10 14 20'), 'kHz', seq(0, 4, 1), 'Hz'], ['shpf', 98.4, R2, 'S/C  HPF', w15('22 28 40 56 80 112 160 225 315 450 630 900 1.3 1.8 2.5'), 'kHz', seq(0, 2, 1), 'Hz'],
    ['catt', 135.8, R1, 'ATTACK', w15('0.3 0.6 0.9 1.4 2 2.6 3.2 3.8 4.4 5 9.5 18 35 60 100'), 'ms', [4]], ['crel', 135.8, R2, 'RELEASE', w15('5 15 25 35 45 55 80 120 160 200 300 400 500 700 900'), 'ms', [11]], ['cgain', 135.8, R3, 'GAIN', w15('0 1 2 3 4 6 8 10 12 14 16 18 20 22 24'), 'dB', seq(0, 5, 1)], ['cthr', 135.8, R4, 'THRESHOLD', w15('-52 -48 -44 -40 -36 -33 -30 -27 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 9, 1)], ['ratio', 98.4, R4, 'RATIO', w15('1 1.2 1.4 1.7 2 2.6 3.2 3.8 4.4 5 6.5 8 10 15 20'), '', [4]],
    ['hf', 173.2, R1, 'HF', DB, 'dB', seq(0, 8, 1)], ['hffreq', 209, R1, 'FREQ', w15('0.8 1 1.3 1.6 2 2.5 3.2 4 5 6.3 8 10 13 16 20'), '', [10], 'kHz'], ['himid', 173.2, R2, 'HI MID', DB, 'dB', seq(0, 4, 1)], ['himidfreq', 209, R2, 'FREQ', FM, 'kHz', [9], 'Hz'], ['himidq', 244.7, R2, 'Q', Q, '', [6, 7, 8]],
    ['lomid', 173.2, R3, 'LO MID', DB, 'dB', seq(0, 6, 1)], ['lomidfreq', 209, R3, 'FREQ', FM, 'kHz', [4], 'Hz'], ['lomidq', 244.7, R3, 'Q', Q, '', [6, 7, 8]], ['lf', 173.2, R4, 'LF', DB, 'dB', seq(0, 8, 1)], ['lffreq', 209, R4, 'FREQ', w15('22 25 31 40 50 63 80 100 125 160 200 250 315 400 500'), '', [7], 'Hz'],
    ['delay', 282.1, R2, 'DELAY', w15('0 80 160 240 320 400 10 20 40 60 100 200 300 400 500'), 'ms', [8], 'Smp'], ['pan', 282.1, R3, 'PAN', ['L', '', '', '', '', '', '', 'C', '', '', '', '', '', '', 'R'], '', [7]],
  ];
  const MONO1 = model == 'sic16' ? 2 : 0, MM = [x2(1187), x2(1332), x2(1477)], MN = MONO1 ? ['L', 'R', 'MONO'] : ['MONO', 'L', 'R'];
  const tiles = BW > 700 ? [0, 410, BW] : BW > 500 ? [0, DX, BW] : [0, BW];
  for (let ti = 0; ti < tiles.length - 1; ti++) u.print(tiles[ti], 0, tiles[ti + 1], PL, PANEL, (g, L) => {
    const s = L.s, x = L.X, y = L.Y, t = (a, px, py, z = 2.6, al, c = INK) => L.t(a, X(px), Y(py), z, c, al), bx = (a, c, d, e, col, r = 2.4) => L.area(X(a), Y(c), X(d), Y(e), col, r), ln = (a, c, d, e, r = 3, w = .8, col = '#8b8d95') => { L.path(X(a), Y(c), X(d), Y(e), r); g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); };
    const groove = (a, c, d, e) => { L.path(a, c, d, e, 5); g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = .6 * s; g.stroke(); L.path(a + .5, c + .5, d + .5, e + .5, 5); g.strokeStyle = 'rgba(200,200,215,.2)'; g.stroke(); };
    groove(X(5.1), Y(19.2), X(439.7), Y(234)); if (BW > 700) { groove(5.1, Y(239), 405.3, Y(499.6)); groove(X(5.1), Y(239), X(439.7), Y(499.6)); } else groove(5.1, Y(239), X(439.7), Y(499.6));
    if (M.tray) { const [a, c] = M.tray, q = g.createLinearGradient(0, y(Y(25)), 0, y(Y(231))); q.addColorStop(0, '#1e1f22'); q.addColorStop(.1, '#2a2b2f'); q.addColorStop(1, '#393a40'); L.area(a, Y(25), c, Y(231.2), 'rgba(0,0,0,.75)', 7); L.path(a + .9, Y(25.9), c - .6, Y(230.4), 6.4); g.fillStyle = q; g.fill(); }
    if (ti == tiles.length - 2) {
      const poly = (pts, r, col) => { g.beginPath(); const n = pts.length; pts.forEach((p, i) => { const a = pts[(i + n - 1) % n], m = [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2], z = pts[(i + 1) % n], e = [(z[0] + p[0]) / 2, (z[1] + p[1]) / 2]; if (!i) g.moveTo(x(X(m[0])), y(Y(m[1]))); g.arcTo(x(X(p[0])), y(Y(p[1])), x(X(e[0])), y(Y(e[1])), r * s); }); g.closePath(); g.fillStyle = col; g.fill(); };
      const T0 = y1(235), T1 = y1(306), B1 = y1(1620), W = 2.1, HD = '#26272b', sec = (a, c, col, name) => { bx(a, T0, c, B1, col); bx(a + W, T1, c - W, B1 - W, LIGHT, .8); t(name, (a + c) / 2, (T0 + T1) / 2, 3, 'center', HD); };
      sec(x1(50), x1(348), '#6897b4', 'IN'); sec(x1(1293), x2(397), '#7d3a44', 'EQUALISER'); sec(x2(411), x2(697), '#85794a', 'OUT');
      const GR = '#5f9466', q = l => l.map(([a, c]) => [x1(a), y1(c)]); poly(q([[365, 235], [965, 235], [965, 1085], [659, 1085], [659, 1620], [362, 1620]]), 3, GR); poly(q([[383, 306], [947, 306], [947, 1067], [641, 1067], [641, 1602], [380, 1602]]), 1.6, LIGHT); poly(q([[982, 235], [1277, 235], [1277, 1620], [676, 1620], [676, 1102], [982, 1102]]), 3, GR); poly(q([[1000, 306], [1259, 306], [1259, 1602], [694, 1602], [694, 1120], [1000, 1120]]), 1.6, LIGHT); t('GATE', x1(664), y1(271), 3, 'center', HD); t('COMP', x1(1129), y1(271), 3, 'center', HD);
      for (const [py, to] of [[R1, 209], [R2, 244.7], [R3, 244.7], [R4, 209]]) L.wire([[X(173.2), Y(py)], [X(to), Y(py)]], 1.1, '#25262a');
      for (const [px, py, r, c] of [[24.8, 197.1, 7.8, '#6897b4'], [62.1, 197.1, 7.8, GR], [98.6, 197.1, 7.8, GR]]) L.dot(X(px), Y(py), r, c); for (const py of [98.3, 114.8]) bx(16.7, py - 6.4, 32.9, py + 6.4, '#6897b4', 2); for (const py of [179.4, 197.1]) bx(273.9, py - 6.3, 290.2, py + 6.3, '#85794a', 1.8);
      for (const [, px, py, n, sc, un, , u0] of KN) {
        t(n, px, py - 18, 2.6); sc.forEach((a, i) => { const q = (i - 7) * .347, w = a.length * .56; L.t(a, X(px) + Math.sin(q) * (12.4 + w), Y(py) - Math.cos(q) * 13.1 + .1, 1.5, INK); }); if (un) t(un, px + 10.4, py - 14, 1.6); if (u0) t(u0, px - 12.4, py + 10.4, 1.6, 'right');
        if (n == 'Q') for (const [a, c, d] of [[-8.6, 12.5, 3], [8.6, 12.5, 3], [0, -15.4, 1.6]]) { g.strokeStyle = INK; g.lineWidth = .3 * s; const cx = px + a, cy = py + c, m = (p, r) => [x(X(cx + p)), y(Y(cy + r))]; g.beginPath(); g.moveTo(...m(-d, .8)); g.quadraticCurveTo(...m(-d * .4, .7), ...m(0, -.8)); g.quadraticCurveTo(...m(d * .4, .7), ...m(d, .8)); g.stroke(); }
      }
      for (const [py, f] of [[R1 - 18, 1], [R2 - 18, -1]]) L.wire(f > 0 ? [[X(103.8), Y(py - .9)], [X(106.6), Y(py - .9)], [X(108.4), Y(py + .9)]] : [[X(103.8), Y(py + .9)], [X(105.6), Y(py - .9)], [X(108.4), Y(py - .9)]], .45, INK);
      t('L', x1(124), y1(611), 2.5); t('R', x1(272), y1(611), 2.5);
      const SC = ['0dBfs', '-3', '-6', '-9', '-12', '-24', '-36', '-54'], scale = (px, y0, d) => SC.forEach((a, i) => t(a, px, y0 + d * i, 2.2)); scale(x1(199), y1(356), 3.73); for (const p of [909, 1259, 1403]) scale(x2(p), y2(284), 3.76);
      [['OPEN', 953], ['HOLD', 985], ['SHUT', 1025]].forEach(([a, py]) => t(a, x1(798), y1(py), 2.2, 'left')); ['1dB', '3', '5', '10', '15dB'].forEach((a, i) => t(a, x1(983), y1(1453) + 3.78 * i, 2.3, 'left'));
      /* top right corner */
      const sun = (px, py) => { L.dot(X(px), Y(py), 1, INK); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; L.wire([[X(px) + Math.cos(q) * 1.5, Y(py) + Math.sin(q) * 1.5], [X(px) + Math.cos(q) * 2.5, Y(py) + Math.sin(q) * 2.5]], .4, INK); } }; sun(x2(925), y2(122)); t('12V', x2(927), y2(164), 2.3); if (M.lamp2) { sun(x1(76), y1(126)); t('12V', x1(77), y1(169), 2.3); }
      { const px = X(x2(1258)), py = Y(y2(181)); L.wire([[px - 2.2, py], [px + 2, py]], .35, INK); L.dot(px - 2.2, py, .55, INK); L.wire([[px - .9, py], [px, py - .9], [px + .8, py - .9]], .3, INK); L.wire([[px - .3, py], [px + .5, py + .9], [px + 1.1, py + .9]], .3, INK); }
      t('POWER ON', x2(1673), y2(197), 2.5); t('MONITOR', x2(908), y2(547), 2.5); MM.forEach((p, i) => t(MN[i], p, y2(547), 2.5)); t('MON LEVEL', x2(1675), y2(547), 2.5);
      w15('-∞ -40 -30 -25 -20 -16 -12 -9 -6 -4 -2 0 2 4 6').forEach((a, i) => { const q = (i - 7) * .347; L.t(a, X(420.7) + Math.sin(q) * (12 + a.length * .5), Y(67.2) - Math.cos(q) * 12, 1.6, INK); }); t('dB', x2(1779), y2(499), 1.7); [['SIP', 1561], ['PFL', 1644], ['AFL', 1727]].forEach(([a, p]) => t(a, x2(p), y2(284), 1.8));
      t('SCROLL', x2(1722), y2(783), 2.6); t('ADJUST ▼', x2(1724), y2(997), 2.6);
      const LX = '#3b4088'; bx(x2(718), y2(1198), x2(1818), y2(1567), LX, 2.4); poly([[735, 1262], [1580, 1262], [1592, 1309], [1802, 1309], [1802, 1552], [735, 1552]].map(([a, c]) => [x2(a), y2(c)]), 1, LIGHT); L.dot(X(319.4), Y(197.1), 7.4, LX); for (const px of [369.6, 388.3, 406.6, 425.2]) { bx(px - 6, 193, px + 6, 201.3, LX, 1.2); t('TAP', px, y2(1525), 2.4); }
      /* fader follow */
      row(1, 14, 1).forEach((n, i) => t('BUS ' + n, BUSX[i], y1(1735), 2.35)); MTXX.forEach((p, i) => t('MTX ' + (i + 1), p, y1(1735), 2.35)); FXX.forEach((p, i) => t('FX ' + (i + 1), p, y1(1735), 2.35)); t('FADER FOLLOW', x2(80), y1(1780), 2.2, 'center', '#6d6f77'); L.wire([[X(7.5), Y(221)], [X(8.4), Y(226.6)], [X(11), Y(228.5)], [X(208.6), Y(228.5)]], .5, '#5b5d64'); L.wire([[X(240), Y(228.5)], [X(434), Y(228.5)], [X(436.6), Y(226.6)], [X(437.5), Y(221)]], .5, '#5b5d64');
      /* right columns */
      if (model == 'sic16') t('TRIM', 365, 250, 2.3); ln(x3(495), y3(80), x3(662), y3(217), 2, 1.5, '#434449'); ln(x3(78), y3(292), x3(239), y3(520), 2, 1.5, '#434449'); bx(x3(308), y3(292), x3(672), y3(520), LIGHT, 1.4); bx(x3(310), y3(540), x3(683), y3(1925), LIGHT, .3); bx(x3(72), y3(541), x3(250), y3(1102), LIGHT, 1.6); bx(x3(76), y3(1190), x3(254), y3(1925), LIGHT, 1.6);
      t('MUTE', x3(158), y3(597), 3); t('FADERS', x3(163), y3(1248), 3); t('GEQ', x3(165), y3(1689), 1.9); for (const [a, c, d] of [[145, 118, 97], [186, 213, 234]]) L.wire([[X(x3(a - (a > 150 ? -26 : 27))), Y(y3(1691))], [X(x3(c > 150 ? 224 : 106)), Y(y3(1694))], [X(x3(d)), Y(y3(1706))], [X(x3(d)), Y(y3(1878))]], .5, INK); t('HOLD TO BYPASS', x3(166), y3(1902), 1.8);
      t('L & R', 400.6, y3(1898), 3); t('MONO/SEL', 425.4, y3(1898), 3);
    }
    /* strips */
    const FS = [['10', 1052], ['5', 1126], ['0', 1199], ['5', 1272], ['10', 1346], ['15', 1419], ['20', 1492], ['25', 1566], ['30', 1639], ['40', 1675], ['60', 1712], ['∞', 1748]], fs = (cx, wide) => FS.forEach(([a, py]) => { const q = Y(y4(py)); L.area(cx + 2.3, q - .2, cx + 5.9, q + .2, INK, 0); if (wide) L.area(cx - 8.6, q - .2, cx - 2.3, q + .2, INK, 0); L.t(a, cx + 6.2, q, a == '∞' ? 3.4 : 2.4, INK, 'left'); });
    const LO = w15('31 40 50 63 80 100 125 160 200 250 315 400 500 630'), HI = w15('800Hz 1k 1k25 1k6 2k 2k5 3k15 4k 5k 6k3 8k 10k 12k 16k');
    sx.forEach((cx, i) => {
      L.area(cx - 12.38, Y(244.4), cx + 12.38, Y(496.6), i % 2 ? EVEN : LIGHT, .2); fs(cx);
      ['0dB', '-12', '-24', 'SIG'].forEach((a, j) => L.t(a, cx + 5.9, Y(y4(259 + 27.4 * j)), 2.2, INK, 'left')); ['1', '5', '10'].forEach((a, j) => L.t(a, cx - 3.6, Y(y4(286 + 27.4 * j)), 2.2, INK)); L.t(i + 1, cx, Y(y4(1890)), 2.9, INK);
      [['12', 1052], ['6', 1227], ['0', 1398], ['6', 1573], ['12', 1748]].forEach(([a, py]) => { L.t(a, cx - 10.3, Y(y4(py)), 1.7, INK); L.area(cx - 7.5, Y(y4(py)) - .18, cx - 2.3, Y(y4(py)) + .18, INK, 0); });
      if (i >= N - 14) { const n = i - N + 14; L.area(cx - 6, Y(352.4) - 1.9, cx + 6, Y(352.4) + 1.9, '#dcdde1', .4); L.t(LO[n] + 'Hz', cx, Y(352.4), 2.2, '#33343a'); L.t(HI[n], cx, Y(358.4), 2.2, INK); }
    });
    for (const p of [400.4, 425.2]) fs(X(p), 1);
  }, 8);

  /* ---- keys, knobs, lights ---- */
  const face = pl('#1d1d20'), rim = c => c ? glow(c) : pl('#8f9097'), hole = pl('#060606'), flat = l => l.map(q => ({ ...q, flat: 1 })), P1 = { press: 1, zoom: 6 }, K = { turn: 1, press: 0, zoom: 6 };
  const key = (w, h, c, r = 1.2, e = 2.2) => flat([S(b.rbox(w + e, h + e, .7, r + .7, hole, .1)), S(b.rbox(w, h, 2.1, r, rim(c), .3)), S(b.rbox(w - 1.8, h - 1.8, 3, r * .7, c && c != LIT ? pl(c, .05) : face, .3))]);
  const round = c => flat([S(b.cyl(7.5, .7, hole)), S(b.cyl(5.6, 2.1, rim(c), 5.3)), S(b.cyl(4.7, 3, c && c != LIT ? pl(c, .05) : face, 4.5))]);
  const words = (list, z = 4.2) => { const xs = list.map(q => q[1]), ys = list.map(q => q[2]), x0 = Math.min(...xs) - 9, x1 = Math.max(...xs) + 9, y0 = Math.min(...ys) - 5, y1 = Math.max(...ys) + 5, w = x1 - x0, h = y1 - y0, s = Math.min(10, 4096 / w, 4096 / h), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [a, x, y, q = 2.2, c = '#a4a6ad'] of list) { g.fillStyle = c; g.font = `600 ${q * 1.32 * s}px ${FONT}`; const L = String(a).split('\n'); L.forEach((t, i) => g.fillText(t, (x - x0) * s, (y - y0 + (i - (L.length - 1) / 2) * q * 1.12) * s)); } }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; u.put(m, (x0 + x1) / 2, (y0 + y1) / 2, z); };
  const W = [], C = (id, px, py, a, c, w = 13.2, h = 9, z = 2.3, l) => { u.many(id, [[X(px), Y(py)]], l || key(w, h, c), P1); if (a) W.push([a, X(px), Y(py), z, c ? '#ffffff' : undefined]); };
  const knob = lit => [...b.collar(11, lit, AMB, '#77696c', 15, .347), ...b.cap(5.75, 4.6, 14.5, null, '#232427')], plain = (r, h) => b.cap(r, r * .85, h, null, '#232427');
  for (const [id, px, py, , , , lit] of KN) u.many(id, [[X(px), Y(py)]], knob(lit), K);
  const bars = (id, xs, y0, lits, pitch, n = 8, w = 5.2) => xs.forEach((px, i) => { const h = pitch * n, s = 14, map = tex(w * s, h * s, (g, W, H) => { g.fillStyle = '#28292d'; g.fillRect(0, 0, W, H); for (let j = 0; j < n; j++) { g.fillStyle = lits[i] && j >= n - lits[i] ? '#3fae55' : '#69646a'; g.fillRect(W * .1, (j + .27) * H / n, W * .8, H / n * .46); } }); u.many(id, [[X(px), Y(y0 + pitch * (n - 1) / 2)]], [S(b.rbox(w + .5, h + .5, 1.2, .4, hole, .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); });
  bars('inmeter', [x1(125), x1(272)], y1(356), [0, 0], 3.73); bars('monmeter', [x2(841), x2(981)], y2(284), [3, 6], 3.76); bars('mainmeter', MM, y2(284), MONO1 ? [3, 6, 0] : [0, 3, 6], 3.76); bars('grmeter', [x1(948)], y1(1453), [0], 3.78, 5);
  { const map = tex(70, 140, (g, W, H) => { g.fillStyle = '#28292d'; g.fillRect(0, 0, W, H); g.fillStyle = '#69646a'; g.fillRect(7, 10, 56, 18); g.fillRect(7, 50, 56, 18); g.fillRect(9, 88, 52, 44); g.strokeStyle = '#111'; g.lineWidth = 6; g.beginPath(); g.moveTo(16, 94); g.lineTo(54, 126); g.moveTo(54, 94); g.lineTo(16, 126); g.stroke(); }); u.many('gled', [[X(x1(766)), Y(y1(991))]], [S(b.rbox(6, 13, 1.2, .4, hole, .1)), { geo: new T.PlaneGeometry(5.6 * U, 12.6 * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); }
  C('p48', 24.8, 98.3, '48V', RED, 13.4, 9.1, 2.5); C('phase', 24.8, 114.8, 'Ø', LIT, 13.4, 9.1, 2.8);
  for (const [id, px, a, c] of [['hpfkey', 24.8, 'HPF', BLU], ['gatekey', 62.1, 'GATE', GRN], ['compkey', 98.6, 'COMP', GRN], ['eqkey', 173.2, 'EQ', RED], ['fxkey', 319.4, 'LEX', BLU]]) C(id, px, 197.1, a, c, 0, 0, a.length > 3 ? 2.1 : 2.6, round(c));
  C('lr', 282.1, 179.4, 'LR', LIT, 13.4, 8.9, 2.8); C('mono', 282.1, 197.1, 'MONO', LIT, 13.4, 9.1, 2.4);
  /* fader follow, tap, touch screen */
  const small = c => flat([S(b.rbox(9.4, 7.5, .7, 1.2, hole, .1)), S(b.rbox(8.5, 6.6, 1.9, 1, rim(c), .3)), S(b.rbox(6.9, 5, 2.7, .6, face, .3))]), at = (xs, py) => xs.map(p => [X(p), Y(py)]);
  u.many('mixkeys', at(BUSX, 217), small(), P1); u.many('mtxkeys', at(MTXX, 217), small(), P1); u.many('fxkeys', at(FXX, 217), small(), P1); u.many('tap', at(FXX, 197.1), small(), P1);
  u.many('fxenc', at([321.4, 345.1, 368.9, 392.6], 179.4), plain(5.75, 14.5), K); u.many('monlevel', [[X(420.7), Y(67.2)]], knob(seq(0, 5, 1)), K); [[1597, RED, 1], [1680, '#69646a'], [1762, '#69646a']].forEach(([p, c]) => u.led('sololed', [[X(x2(p)), Y(y2(284))]], c == RED ? '#69646a' : c, 0, 1));
  u.many('tscreen', [[X(356.9), Y(125.5)]], [S(b.rbox(112.2, 75.5, .5, 5, hole, .1)), S(b.rbox(110.8, 74.1, 1.2, 4.6, pl('#1c1c1f'), .4))], { press: 0, zoom: 6 });
  const scr = k.screen(97.3 * U, 56.1 * U, 1455, (g, w, h, q) => { g.setTransform(w / SI.W, 0, 0, h / SI.H, 0, 0); SI.draw(g, q.id || 'menu/main', q.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'tscreen'; u.put(scr, X(356.9), Y(128), 2.2);
  C('menu', 426.2, 102.6, 'MENU', LIT, 13.4, 9.1, 2.3); C('apply', 426.2, 148.5, 'APPLY', null, 13.4, 8.9, 2.3); u.many('scroll', [[X(426.2), Y(125.5)]], [...b.cap(9.2, 9.2, 1.6, null, '#232427'), ...b.cap(7.7, 6.6, 15, null, '#232427')], K);
  const bnc = [S(b.cyl(8, 1.4, CHROME, 7.6)), S(b.ring(6.2, 4.3, 13, CHROME)), S(b.cyl(4.3, 5, pl('#2a2c2e'))), S(b.cyl(1.2, 9, CHROME)), S(b.box(12.5, 2, 2, CHROME), 8)];
  u.many('lamp', [[X(317.8), Y(32.7)], ...(M.lamp2 ? [[X(x1(163)), Y(32.7)]] : [])], bnc, { zoom: 5 }); u.many('usb', [[X(369.6), Y(31.2)]], [S(b.rbox(13.4, 5.8, .8, .4, metal('#8a8c90', .4, .7), .1)), S(b.rbox(12, 4.4, 1, .2, hole, .05)), S(b.box(10.6, 1.6, 1.2, pl('#3a3a3d')), .2, 0, -.7)], { zoom: 5 });
  { const ic = tex(128, 128, g => { g.strokeStyle = '#2fbf68'; g.lineWidth = 9; g.beginPath(); g.arc(64, 68, 34, -Math.PI * .32, Math.PI * 1.32); g.moveTo(64, 20); g.lineTo(64, 66); g.stroke(); }); u.many('power', [[X(420.8), Y(31.2)]], [S(b.cyl(5.7, 1.2, hole)), S(b.cyl(5.1, 3.6, pl('#d3d8d6'), 4.7)), { geo: new T.PlaneGeometry(6.4 * U, 6.4 * U).translate(0, 0, 4.4 * U), mat: new T.MeshBasicMaterial({ map: ic, transparent: true, depthWrite: false, toneMapped: false }), ink: 1 }], P1); }

  /* ---- strips ---- */
  const ST = (id, py, l, o = P1) => u.many(id, sx.map(x => [x, Y(py)]), l, o), sq = c => key(13.1, 13.1, c, 1.8, 1.6), oval = (w, h) => key(w, h, null, h * .46, 1.6);
  ST('enc', 256.8, knob(seq(0, 8, 1)), K); ST('on', 298.1, sq(GRN)); ST('sel', 318.5, oval(16.5, 11.3)); ST('solo', 333.7, key(17.6, 10.5, null, 1.4, 1.4));
  const lights = (id, w, h, dx, y0, draw) => { const map = tex(w * 16, h * 16, draw); u.many(id, sx.map(x => [x + dx, Y(y0)]), [S(b.rbox(w + .4, h + .4, 1.2, .3, hole, .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 4 }); }, rw = n => (g, w, h) => { g.fillStyle = '#28292d'; g.fillRect(0, 0, w, h); for (let i = 0; i < n[0]; i++) { g.fillStyle = i >= n[1] ? '#3fae55' : '#69646a'; g.fillRect(w * .08, (i + .27) * h / n[0], w * .84, h / n[0] * .46); } };
  lights('gateled', 4.3, 4.1, -8.6, y4(250), (g, w, h) => { g.fillStyle = '#69646a'; g.fillRect(4, 4, w - 8, h - 8); g.strokeStyle = '#111'; g.lineWidth = 5; g.beginPath(); g.moveTo(13, 13); g.lineTo(w - 13, h - 13); g.moveTo(w - 13, 13); g.lineTo(13, h - 13); g.stroke(); }); lights('grled', 4.4, 11.1, -8.6, y4(313.4), rw([3, 9])); lights('meter', 4.4, 14.8, 1.8, y4(300), rw([4, 2]));
  words([...sx.flatMap(x => [['ON', x, Y(298.1), 2.6, '#ffffff'], ['SEL', x, Y(318.5), 2.5], ['SOLO', x, Y(333.7), 2.5]])]);
  const cap = () => { const al = metal('#c4c6cb', .42, .55), pr = [[-11.1, 3], [-11.1, 13], [-9.3, 13.4], [-3.6, 10.6], [-.6, 9.8], [.6, 9.8], [3.6, 10.6], [9.3, 13.4], [11.1, 13], [11.1, 3]], o = b.extrude(b.shape(pr), 11.8, al, .8); o.geometry.translate(0, 0, -5.9 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); const l = (y, z, c, h = .7) => ({ ...S(b.box(9.6, h, .25, pl(c)), z, 0, y), flat: 1 }); return [S(o), { ...S(b.box(11.6, .7, .25, pl('#3b3c40')), 9.8, 0, 0), flat: 1 }, ...[3, 5, 7, -3, -5, -7].map(y => l(y, 10.3 + (Math.abs(y) - 3) * .55, '#66686d')), S(b.box(1.6, 8, 3.2, black))]; };
  const fx = [...sx, X(400.4), X(425.2)], slot = [S(b.rbox(4.2, 110.8, .3, .8, pl('#040404'), .05)), { ...S(b.rbox(1.3, 108.6, .1, .4, pl('#46403f'), .02), .9, 1.1), ink: 1 }];
  u.many(null, fx.map(x => [x, Y(426.5)]), slot, { z: 1.1 }); u.screws(fx.flatMap(x => [[x, Y(366.6)], [x, Y(486.1)]]), 3, '#2c2d30');
  const F0 = { press: 0, zoom: 6 }; ST('fader', y4(1199), cap(), F0); u.many('lrfader', [[X(400.4), Y(y4(1199))]], cap(), F0); u.many('monofader', [[X(425.2), Y(y4(1199))]], cap(), F0);
  /* ---- right columns ---- */
  [['GAIN', 365, LIT], ['FILT', 382.8], ['PAN', 400.5]].forEach(([a, p, c]) => C('encmode', p, 256.8, a, c, 13.4, 9.1, 2.5)); C('alt', 425.2, 256.8, 'ALT', null, 13.4, 9.1, 2.6); C('clr', 367.6, 285.8, 'CLR', null, 13.2, 9.1, 2.6); C('soloclr', 367.6, 298.1, 'SOLO\nCLR', null, 13.2, 9.1, 2.1);
  C('cuelist', 400.5, 285.8, 'CUE\nLIST', LIT, 13.4, 9.1, 2.2); C('store', 425.2, 285.8, 'STORE', LIT, 13.4, 9.1, 2.2); C('next', 400.5, 298.1, 'NEXT', LIT, 13.4, 9.1, 2.4); C('recall', 425.2, 298.1, 'RECALL', LIT, 13.4, 9.1, 1.9);
  C('mutesetup', 367.6, 327.5, 'SETUP', null, 13.2, 9.1, 2.3); [341.2, 352.3, 363.6, 374.7].forEach((y, i) => C('mutegrp', 367.5, y, i + 1, null, 8.6, 6.5, 2.4)); ['IN A', 'IN B', 'BUS', 'MTX'].forEach((a, i) => C('layers', 367.6, [416.2, 430.1, 444.1, 458.1][i], a, i ? null : LIT, 13.2, 9.1, 2.5)); C('geq', 367.6, 472.1, 'GEQ\nLO', null, 13.2, 9.1, 2.1); C('geq', 367.6, 486.1, 'GEQ\nHI', null, 13.2, 9.1, 2.1);
  for (const p of [400.4, 425.2]) { C('mon', p, 318.5, 'ON', GRN, 0, 0, 2.6, sq(GRN)); C('msel', p, 333.7, 'SEL', null, 0, 0, 2.5, oval(16.5, 11.3)); } words(W);

  /* ================= rear =================  x from the left as seen from behind, h from the top edge */
  const face3 = (i, dz = -.35) => { const [F0, H0] = P[i], [F1, H1] = P[i + 1], len = Math.hypot(F0 - F1, H0 - H1), g = k.group(scene, 0, (H0 + H1) / 2 * U, zF((F0 + F1) / 2)); g.rotation.x = Math.atan2(F0 - F1, H0 - H1); return [b.panel(g, 'right', BW, len, 1, 0, 0, dz), h => (h - (HT - H0)) * len / (H0 - H1), len]; };
  const [rv, yv] = face3(0), [ru, yu, lu] = face3(1), [rl, yl, ll] = face3(2);
  const n0 = Math.round(BW / 150), sp = row(7.8, n0 + 1, (BW - 15.6) / n0), vents = []; for (let x = 4.9, i = 0; x < BW - 3; x += 5.97) { vents.push([x, yv(18.2)]); if (!sp.some(q => Math.abs(q - x) < 8.2)) vents.push([x, yv(9.3)]); } rv.many(null, vents, [{ ...S(b.rbox(3, 8.4, .2, 1.45, pl('#050607'), .05)), flat: 1 }], { z: .1 }); rv.screws(sp.map(x => [x, yv(4.9)]), 3.4, '#1a1b1d');
  const IN = [...[...M.main].reverse(), ...[...M.extra].reverse()], WH = '#e6e7ea', prt = (p, h, f) => { const n = BW > 480 ? 2 : 1; for (let i = 0; i < n; i++) p.print(BW * i / n, 0, BW * (i + 1) / n, h, BLK, f, 9); };
  prt(ru, lu, (g, L) => {
    const fr = l => { const a = Math.min(...l) - 12.7, c = Math.max(...l) + 12.7; L.path(a, yu(26.8), c, yu(60.3), .3); g.strokeStyle = WH; g.lineWidth = .5 * L.s; g.stroke(); }; fr(M.main); if (M.extra.length) fr(M.extra);
    const A = M.main[0] - 12.7, C1 = M.main[15] + 12.7; L.area(A, yu(60.6), C1, yu(96), WH, .3);
    IN.forEach((x, i) => { L.wire([[x - 12.7, yu(26.8)], [x - 12.7, yu(60.3)]], .35, WH); L.t('MIC\nLINE', x - 9.4, yu(30.4), 2, WH); L.area(x + 6.8, yu(27.6), x + 12, yu(33), WH, .3); L.t(i + 1, x + 9.4, yu(30.3), 2.6, '#26272a'); });
    M.main.forEach((x, i) => L.t(16 - i, x + 8.6, yu(68), 2.5, '#26272a')); const mx = (A + C1) / 2; L.area(mx - 9.5, yu(61.4), mx + 9.5, yu(65), '#26272a', 1.6); L.t('OUTPUTS', mx, yu(63.2), 2.2, '#ffffff'); L.wire([[M.main[0], yu(65)], [M.main[0], yu(63.2)], [mx - 10.4, yu(63.2)]], .3, '#26272a'); L.wire([[mx + 10.4, yu(63.2)], [M.main[15], yu(63.2)], [M.main[15], yu(65)]], .3, '#26272a');
  });
  prt(rl, ll, (g, L) => { const t = (a, x, y, z = 2.2, al) => L.t(a, x, yl(y), z, WH, al), w = (a, c, y) => L.wire([[a, yl(y)], [c, yl(y)]], .3, WH);
    t('HiQnet', M.hiq, 121.4, 3); t('OUT', M.aes[0], 109.6, 2.2); w(M.aes[0], M.aes[0] + 9, 106.6); t('AES', (M.aes[0] + M.aes[1]) / 2, 106.6, 2.2); w(M.aes[1] - 9, M.aes[1], 106.6); t('LOCK', M.aes[1] - 8.4, 140.6, 2.1, 'left');
    for (const [l, n] of [[M.ret, 'INSERT RETURN'], [M.send, 'INSERT SEND']]) if (l.length) { const m = (l[0] + l[3]) / 2; t(n, m, 118.2, 2.2); w(l[0], m - 10, 117.6); w(m + 10, l[3], 117.6); l.forEach((x, i) => t(4 - i, x, 120.8, 2.2)); }
    if (model == 'sic24') [['20/19', 0], ['18/17', 2]].forEach(([n, i]) => { const a = M.line[i], c = M.line[i + 1], m = (a + c) / 2; t(n, m, 118, 2.2); w(a, m - 5, 118); w(m + 5, c, 118); t('R', a, 121.4, 2.2); t('L', c, 121.4, 2.2); });
    t('WORD CLOCK', M.clk, 118.3, 2.1); t('IN', M.midi[0] - 8, 120.4, 2.2); t('MIDI', (M.midi[0] + M.midi[1]) / 2, 120.4, 2.2); t('OUT', M.midi[1] + 8.4, 120.4, 2.2); t('NO USER SERVICEABLE PARTS INSIDE', M.clk - 10, 145.6, 1.9); t('THIS EQUIPMENT MUST BE EARTHED', M.midi[1] - 4, 145.6, 1.9); t('MAINS INPUT', M.mains, 141.8, 2); });
  const rs = (p, id, xy, l, o) => xy.length && p.many(id, xy, l, { zoom: 5, ...o }), xs2 = (p, xy) => p.screws(xy.flatMap(([x, y]) => [[x - 10, y - 9.8], [x + 10, y + 9.8]]), 2.6, '#17181a'), LC = { latchC: '#e6e8e8' };
  const im = IN.map(x => [x, yu(45.4)]), om = M.main.map(x => [x, yu(81.2)]); rs(ru, 'micin', im, b.xlrF(LC)); ru.led('micin', im.map(([x]) => [x - 9.6, yu(57.6)]), RED, 1, 1.4); rs(ru, 'lineout', om, b.xlrM()); xs2(ru, [...im, ...om]); ru.screws([[7.2, yu(67.8)], [BW - 7.2, yu(67.8)], ...(model == 'sic24' ? [[108, yu(79.2)]] : model == 'sic32' ? [[106, yu(79.2)], [310.6, yu(79.2)], [425, yu(67.8)]] : [])], 3.4, '#1a1b1d');
  rs(rl, 'insret', M.ret.map(x => [x, yl(132.8)]), b.trs()); rs(rl, 'inssend', M.send.map(x => [x, yl(132.8)]), b.trs());
  rs(rl, 'hiqnet', [[M.hiq, yl(131.8)]], b.rj45()); rs(rl, 'aesout', [[M.aes[0], yl(126.3)]], b.xlrM()); rs(rl, 'aesin', [[M.aes[1], yl(126.8)]], b.xlrF(LC)); xs2(rl, [[M.aes[0], yl(126.3)], [M.aes[1], yl(126.8)]]); rl.led('aesin', [[M.aes[1] - 10, yl(139)]], '#3dff6a', 1, 1.3);
  rs(rl, 'line', M.line.map(x => [x, yl(132.8)]), b.trs()); rs(rl, 'wclk', [[M.clk, yl(131.3)]], bnc); rs(rl, 'midi', M.midi.map(x => [x, yl(129.1)]), b.din5());
  rs(rl, 'mains', [[M.mains, yl(126)]], b.iec()); rl.screws([[M.mains - 20, yl(126)], [M.mains + 20, yl(126)]], 3, '#1a1b1d');
  rs(rl, 'optslot', [[M.opt, yl(128.4)]], [S(b.rbox(117, 42, .5, .6, hole, .1)), S(b.rbox(116, 41, 1.4, .5, pl('#292a2e'), .2))]); for (const x of [M.opt - 53.5, M.opt + 53.6]) rs(rl, 'optslot', [[x, yl(128.4)]], [S(b.cyl(3.6, 4, CHROME))]); rl.screws(sp.map(x => [x, yl(104.9)]), 3.4, '#1a1b1d');
}
const BUSX = [18.8, 37.4, 56, 74.5, 92.9, 111.6, 130.1, 148.7, 167, 185.7, 204.2, 222.9, 241.2, 259.8], MTXX = [286.5, 305.1, 323.6, 342.3], FXX = [369.6, 388.3, 406.6, 425.2];

const V = id => { const { BW } = MODEL[id], at = (x, h) => { const Yp = h - 16.6; return [(x - 445 + BW / 2) * U, (HT - Yp * Math.sin(TILT)) * U, (Yp * Math.cos(TILT) - FC) * U]; }, q = BW / 858; return {
  all: { n: 'Overview', az: -20, el: 48, d: 8 + 6.5 * q, t: [0, .7, 0] }, top: { n: 'From above', az: 0, el: 80, d: 7.6 + 5.6 * q, t: [0, .8, 0] },
  strip: { n: 'Channel strips', az: 0, el: 72, d: 5.4, t: at(110, 355) }, sect: { n: 'Colored sections', az: 0, el: 76, d: 5.8, t: at(155, 135) }, touch: { n: 'Touch screen', az: 0, el: 76, d: 4.6, t: at(375, 125) }, keys: { n: 'Keys and main faders', az: 0, el: 74, d: 5.2, t: at(395, 370) }, corner: { n: 'Meters and power', az: 0, el: 76, d: 3.2, t: at(385, 60) },
  rear: { n: 'Rear', az: 180, el: 12, d: 5.4 + 8 * q, t: [0, .8, 0] }, sockets: { n: 'Rear sockets', az: 180, el: 14, d: 5, t: [(445 / 2 - BW / 2 - 60) * U, .75, zF(-18)] }, front: { n: 'Front', az: 0, el: 12, d: 6 + 7 * q, t: [0, .7, 0] }, side: { n: 'Side', az: 90, el: 8, d: 8.5, t: [0, .8, 0] },
}; };
const MAN = { url: MANUAL.url, name: 'Official Si Compact user guide V2 (PDF)', date: MANUAL.date, page: p => MANUAL.url + '#page=' + p, label: p => 'page ' + p };
const SRC = [{ n: 'Si Compact user guide V2, pages 62 and 63: size drawings', url: MANUAL.url + '#page=62' }, { n: 'Soundcraft product pages: flat photos of the panel and the rear', url: 'https://www.soundcraft.com/en/products/si-compact-24' }, { n: 'Software V2.3 supplement', url: SW23 }, { n: 'Software V3.0 supplement', url: SW30 }, { n: 'Software V3.1 supplement', url: SW31 }, { n: 'Si Compact brochure: specifications', url: BROCHURE }];
const over = (id, n, f, inp, w, kg, x = '') => ({ title: 'Soundcraft Si Compact ' + n, intro: `Every key, knob, screen and connector of the Si Compact ${n} digital mixer, explained from the manual. It has ${f} channel faders and ${inp} microphone inputs. Size ${w} x 520 x 169 mm, ${kg} kg.${x}`, manual: MAN, sources: SRC, views: V(id) });
Guide({
  title: 'Soundcraft Si Compact 16, 24 and 32', maker: 'Soundcraft', example: 'phantom power', intro: '', manual: MAN, sources: SRC,
  models: [{ id: 'sic16', n: 'Si Compact 16', over: over('sic16', 16, 14, 16, 483, 11, ' Without the rack ears it is 445 mm wide.') }, { id: 'sic24', n: 'Si Compact 24', over: over('sic24', 24, 22, 24, 716, 15.5) }, { id: 'sic32', n: 'Si Compact 32', over: over('sic32', 32, 30, 32, 928, 21) }],
  dist: 14, center: [0, .7, 0], floor: 0, views: V('sic16'),
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any key, knob, fader or socket to read what it does. New to this mixer? Start with the channel strips, then the fader layer keys and the bus keys.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The lights show an example, not a real sound.', 'The headphone socket is not on the model, because no picture shows it.', 'The prints on the rear come from a photo of the Si Compact 24. The numbers above the line inputs of the 16 and 32 are left out, because no picture shows them.', 'The warnings and approval marks on the rear are left out.', 'The order of the main meters differs per picture: L, R, MONO on the 16 and in the manual, MONO, L, R in the photos of the 24 and 32.'],
  modelNote: 'Sizes and positions come from the drawings in the manual. The prints and the numbers around the knobs come from the photos of Soundcraft. The logos are left out.',
});
}
