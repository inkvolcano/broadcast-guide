/* Soundcraft Si Performer 1, 2 and 3: 3D models and the Guide() call. Content is in content.js, the screens in ../soundcraft-si-expression/display.js and pages.js.
   Scale: U scene units per mm. F = distance from the rear top edge to the front, H = height above the table.
   Sizes: Si Performer brochure (2 and 3) and thomann.co.uk (1). Positions: measured in the flat pictures of the Si Performer 1 leaflet, 0.4192 mm per picture point on the panel and 0.391 mm on the rear.
   All three models have the same block of controls against the right edge, so all x values count from there. The colored sections sit on the same grid as on the Si Expression:
   X() and Y() take points of the Si Expression picture, XP() and YP() points of the Si Performer picture. */
{
const U = 1 / 95, TILT = 9.9 * Math.PI / 180, PL = 502, FC = 238;
const BODY = '#2a2b2f', PLATE = '#54626d', DEEP = '#1f2023', INK = '#f2f4f4', DARK = '#1b2024', SILVER = '#a9adb2', LIT = '#ffffff', GRN = '#4dff6a', RED = '#ff4a4a', AMB = '#ff5a22';
const CIN = '#76b3c6', CDYN = '#6da83a', CEQ = '#c43450', COUT = '#c4942e', CFX = '#3259a8';
/* BW: body between the end caps. first: strips left of the block that all models share. ins: extra microphone inputs [first x left of input 16, pitch, number]. lo, vent: height of the lower rear panel and of the vent strip.
   slots: middle of the option slots [mm from the left as seen from behind, picture point y]. */
const MODEL = {
  perf1: { BW: 445, W: 482, first: [], lo: 92, vent: 15, slots: [[76, 450], [238.6, 450]] },
  perf2: { BW: 642, W: 730, first: Array.from({ length: 8 }, (_, i) => 16.2 + 24.88 * i), ins: [29.3, 25.5, 8], lo: 47, vent: 25, tray: [6.6, 192.4], slots: [[81, 1477], [243, 1477]] },
  perf3: { BW: 858, W: 940, first: Array.from({ length: 16 }, (_, i) => 19 + 24.88 * i), ins: [37, 25.6, 16], lo: 47, vent: 25, tray: [36, 407], lamp2: [18, 19], slots: [[82.5, 1477], [245, 1477]] },
};
for (const m of Object.values(MODEL)) m.top = 4.5 + m.lo + 79 + m.vent;
const zF = F => (F - FC) * U;

function build(k, model) {
  const M = MODEL[model] || MODEL.perf1, BW = M.BW, TOP = M.top, T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), black = pl('#0d0e0f');
  const X = p => BW - (1118 - p) * .4312, Y = p => p * .43094 - 13.74, XP = p => BW - (1117.5 - p) * .4192, YP = p => (p - 45) * .4192, seq = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i);

  /* ================= body ================= */
  const lo = 4.5 + M.lo, one = model == 'perf1', P = [[0, TOP], [-14, TOP - M.vent], [-14, lo + 1], [-18, lo - 1], [-18, 4.5], ...(one ? [[372, 4.8]] : [[424, 4.8]]), [483, TOP - 128], [494.5, TOP - 86.3]], prof = pts => pts.map(([F, H]) => [-F, H]);   // x of the outline runs to the rear
  const slab = (pts, w, m, x = -w / 2) => { const o = b.extrude(b.shape(prof(pts)), w, m); o.rotation.y = Math.PI / 2; o.position.set(x * U, 0, -FC * U); scene.add(o); return o; };
  slab(P, BW, pl(BODY));
  for (const x of [BW / 2 - 61, 61 - BW / 2]) for (const F of [30, one ? 350 : 400]) { const f = b.cyl(9, 5, black); f.rotation.x = Math.PI / 2; f.position.set(x * U, 4.8 * U, zF(F)); scene.add(f); }
  if (one) {
    /* rack ears: flat plates in line with the panel, with four oblong holes each */
    for (const s of [-1, 1]) { const g = b.shape([[-9.25, -248], [9.25, -248], [9.25, 248], [-9.25, 248]].map(([x, y], i) => [x, y]), [114, 459, 802, 1147].map(p => b.slot(s * 1.5, 251 - YP(p), 10, 6.4))), o = b.extrude(g, 2.5, pl(BODY)), h = k.group(scene, s * (BW / 2 + 9.25) * U, (TOP - 251 * Math.sin(TILT)) * U, zF(251 * Math.cos(TILT))); h.rotation.x = TILT - Math.PI / 2; o.position.z = -3 * U; h.add(o); k.part('ears', o, { zoom: 5 }); }
  } else {
    /* end caps: 24 mm wide at the top and wider to the bottom, with a handle opening */
    const w = (M.W - BW) / 2, soft = (p, lim, n) => { for (; n--; lim /= 2) p = p.flatMap((a, i) => { const z = p[(i + 1) % p.length], q = Math.min(.25, lim / Math.hypot(z[0] - a[0], z[1] - a[1])), m = t => [a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t]; return [m(q), m(1 - q)]; }); return p; };
    const out = soft([[2, 154.5], [-20, 128], [-24, 26], [-24, 4], [6, 4], [424, 5], [488, 28], [501, 67]], 14, 3), hole = soft([[110, 84], [102, 40], [383, 22], [386, 38]], 8, 3);
    for (const s of [-1, 1]) {
      const path = new T.Path(prof(hole).map(([x, y]) => new T.Vector2(x * U, y * U))), g = new T.ExtrudeGeometry(b.shape(prof(out), [path]), { depth: (w - 5) * U, bevelEnabled: true, bevelThickness: 5 * U, bevelSize: 2.5 * U, bevelSegments: 5, curveSegments: 1 });
      const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const H = a.getY(i) / U; a.setZ(i, Math.max(0, a.getZ(i)) * (w - (w - 24) * Math.min(1, Math.max(0, (H - 5) / 149))) / w); }
      if (s < 0) { g.scale(1, 1, -1); for (const n of ['position', 'uv']) { const r = g.attributes[n].array, z = g.attributes[n].itemSize; for (let i = 0; i < g.attributes[n].count; i += 3) for (let j = 0; j < z; j++) { const t = r[i * z + j]; r[i * z + j] = r[(i + 1) * z + j]; r[(i + 1) * z + j] = t; } } } g.computeVertexNormals();
      const o = k.mesh(g, pl(SILVER)); o.rotation.y = Math.PI / 2; o.position.set(s * BW / 2 * U, 0, -FC * U); scene.add(o);
      const d = b.extrude(b.shape(prof(hole)), .6, pl('#17181a')); d.rotation.y = Math.PI / 2; d.position.set((s * (BW / 2 + .4) - .3) * U, 0, -FC * U); scene.add(d);
    }
  }

  /* ================= top panel ================= */
  const pg = k.group(scene, 0, (TOP - PL / 2 * Math.sin(TILT)) * U, zF(PL / 2 * Math.cos(TILT))); pg.rotation.x = TILT;
  const u = b.panel(pg, 'top', BW, PL, 1, 0, 0, 0), sx = [...M.first, ...seq(X(129), 14, 24.88)], N0 = M.first.length;
  /* knob scales, from the lower left round to the lower right */
  const DB = ['-15', '-12', '-10', '-8', '-6', '-4', '-2', '', '2', '4', '6', '8', '10', '12', '15'], FM = ['22', '40', '80', '125', '200', '315', '500', '800', '1.25', '2', '3.15', '5', '8', '12.5', '20'], Q = ['0.3', '0.5', '0.7', '1', '1.6', '2.5', '4', '6', '4', '2.5', '1.6', '1', '0.7', '0.5', '0.3'], w15 = s => s.split(' ');
  /* [id, x, y, name, scale, unit, lit segments, second unit at the start] */
  const KN = [
    ['gain', 142, 327, 'GAIN/TRIM', w15('-5 0 4 8 12 16 20 24 28 32 36 40 46 52 58'), 'dB', seq(0, 9, 1)], ['hpf', 142, 405, 'HPF', w15('40 50 63 80 100 125 160 200 250 315 400 500 630 800 1k'), '', seq(0, 13, 1), 'Hz'],
    ['gatt', 230, 171, 'ATTACK', w15('0.1 0.4 0.8 2 4 6 9 20 35 50 80 110 140 170 200'), 'ms', [4]], ['grel', 230, 248, 'RELEASE', w15('20 30 40 50 60 70 80 90 100 120 160 200 300 400 500'), 'ms', [1]], ['gdep', 230, 327, 'DEPTH', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -20 -16 -12 -9 -6 -3'), 'dB', seq(0, 6, 1)], ['gthr', 230, 405, 'THRESHOLD', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 7, 1)],
    ['slpf', 315, 171, 'S/C  LPF', w15('160 224 315 450 630 900 1.25 1.8 2.5 3.55 5 7.1 10 14 20'), 'kHz', seq(3, 12, 1), 'Hz'], ['shpf', 315, 248, 'S/C  HPF', w15('22 28 40 56 80 112 160 224 315 450 630 900 1.25 1.8 2.5'), 'kHz', seq(0, 10, 1), 'Hz'],
    ['catt', 402, 171, 'ATTACK', w15('0.3 0.6 0.9 1.4 2 2.6 3.2 3.8 4.4 5 9.5 18 35 60 100'), 'ms', [5]], ['crel', 402, 248, 'RELEASE', w15('5 15 25 35 45 55 80 120 160 200 300 400 500 700 900'), 'ms', seq(0, 5, 1)], ['cgain', 402, 327, 'GAIN', w15('0 1 2 3 4 6 8 10 12 14 16 18 20 22 24'), 'dB', seq(0, 4, 1)], ['cthr', 402, 405, 'THRESHOLD', w15('-52 -48 -44 -40 -36 -33 -30 -27 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 5, 1)], ['ratio', 315, 405, 'RATIO', w15('1 1.2 1.4 1.7 2 2.6 3.2 3.8 4.4 5 6.5 8 10 15 20'), '', seq(0, 7, 1)],
    ['hf', 488, 171, 'HF', DB, 'dB', [5, 6, 7]], ['hffreq', 571, 171, 'FREQ', FM, 'kHz', [10], 'Hz'], ['hfq', 655, 171, 'Q', Q, '', seq(6, 3, 1)], ['himid', 488, 248, 'HI MID', DB, 'dB', seq(7, 6, 1)], ['himidfreq', 571, 248, 'FREQ', FM, 'kHz', [9], 'Hz'], ['himidq', 655, 248, 'Q', Q, '', seq(3, 9, 1)],
    ['lomid', 488, 327, 'LO MID', DB, 'dB', seq(7, 6, 1)], ['lomidfreq', 571, 327, 'FREQ', FM, 'kHz', [6], 'Hz'], ['lomidq', 655, 327, 'Q', Q, '', seq(3, 9, 1)], ['lf', 488, 405, 'LF', DB, 'dB', [5, 6, 7]], ['lffreq', 571, 405, 'FREQ', FM, 'kHz', [3], 'Hz'], ['lfq', 655, 405, 'Q', Q, '', seq(0, 15, 1)],
    ['delay', 742, 248, 'DELAY', w15('0 80 160 240 320 400 10 20 40 60 100 200 300 400 500'), 'ms', [0], 'Smp'], ['pan', 742, 327, 'PAN', ['L', '', '', '', '', '', '', 'C', '', '', '', '', '', '', 'R'], '', [7]],
  ];
  const tiles = N0 ? [0, BW - 445, BW] : [0, BW];
  for (let ti = 0; ti < tiles.length - 1; ti++) u.print(tiles[ti], 0, tiles[ti + 1], PL, BODY, (g, L) => {
    const s = L.s, x = L.X, y = L.Y, t = (a, px, py, z = 2.6, al, c = INK) => L.t(a, X(px), Y(py), z, c, al), bx = (a, c, d, e, col, r = 2.4) => L.area(X(a), Y(c), X(d), Y(e), col, r), ln = (a, c, d, e, r = 3, w = .8, col = '#c9ccd0') => { L.path(X(a), Y(c), X(d), Y(e), r); g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); };
    g.fillStyle = BODY; g.fillRect(0, 0, x(BW) + 9, y(PL));
    const groove = (a, c, d, e) => { L.path(a, c, d, e, 5); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = .5 * s; g.stroke(); L.path(a + .5, c + .5, d + .5, e + .5, 5); g.strokeStyle = 'rgba(200,205,215,.2)'; g.stroke(); };
    groove(XP(66), YP(55), XP(1104), YP(568)); groove(M.first.length ? 4 : XP(66), YP(582), XP(1104), YP(1230));
    if (M.tray) { const [a, c] = M.tray, q = g.createLinearGradient(0, y(4), 0, y(219)); q.addColorStop(0, '#141517'); q.addColorStop(.12, '#212225'); q.addColorStop(1, '#2b2c30'); L.area(a, 4, c, 219, 'rgba(0,0,0,.6)', 7); L.path(a + .9, 4.9, c - .4, 218.4, 6.4); g.fillStyle = q; g.fill(); }
    /* sections */
    if (ti == tiles.length - 2) {
      const poly = (pts, r, col) => { g.beginPath(); const n = pts.length; pts.forEach((p, i) => { const a = pts[(i + n - 1) % n], m = [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2], z = pts[(i + 1) % n], e = [(z[0] + p[0]) / 2, (z[1] + p[1]) / 2]; if (!i) g.moveTo(x(X(m[0])), y(Y(m[1]))); g.arcTo(x(X(p[0])), y(Y(p[1])), x(X(e[0])), y(Y(e[1])), r * s); }); g.closePath(); g.fillStyle = col; g.fill(); };
      const sec = (a, c, col, name) => { bx(a, 101, c, 485, col); bx(a + 4, 121, c - 4, 481, PLATE, .8); t(name, (a + c) / 2, 111, 3.2, 0, DARK); };
      sec(102, 183, CIN, 'IN'); sec(447, 695, CEQ, 'EQUALISER'); sec(701, 782, COUT, 'OUT');
      poly([[189, 101], [354, 101], [354, 334], [267, 334], [267, 485], [189, 485]], 3.4, CDYN); poly([[193, 121], [350, 121], [350, 330], [263, 330], [263, 481], [193, 481]], 2, PLATE); poly([[361, 101], [441, 101], [441, 485], [275, 485], [275, 342], [361, 342]], 3.4, CDYN); poly([[365, 121], [437, 121], [437, 481], [279, 481], [279, 346], [365, 346]], 2, PLATE); t('GATE', 271, 111, 3.2, 0, DARK); t('COMP', 401, 111, 3.2, 0, DARK);
      for (const [py, to] of [[171, 655], [248, 655], [327, 655], [405, 655]]) L.wire([[X(488), Y(py)], [X(to), Y(py)]], 1.5, '#0b0b0c');
      for (const [, px, py, n, sc, un, , u0] of KN) {
        t(n, px, py - 41, 2.6); sc.forEach((a, i) => { const q = (i - 7) * .347, w = a.length * .56; L.t(a, X(px) + Math.sin(q) * (13.4 + w), Y(py) - Math.cos(q) * 13.6 + .1, 1.45, INK); }); if (un) t(un, px + 27, py - 32, 1.6); if (u0) t(u0, px - 30, py + 25, 1.6, 'right');
        if (n == 'Q') for (const [a, c, d] of [[-20, 32, 5], [20, 32, 5], [0, -36, 2.4]]) { g.strokeStyle = INK; g.lineWidth = .3 * s; g.beginPath(); g.moveTo(x(X(px + a - d)), y(Y(py + c + 3))); g.quadraticCurveTo(x(X(px + a - 1)), y(Y(py + c + 3)), x(X(px + a)), y(Y(py + c))); g.quadraticCurveTo(x(X(px + a + 1)), y(Y(py + c + 3)), x(X(px + a + d)), y(Y(py + c + 3))); g.stroke(); }
      }
      { g.strokeStyle = INK; g.lineWidth = .35 * s; const br = (px, py, f) => { const X0 = x(XP(px)), Y0 = y(YP(py)), d = f * s; g.beginPath(); g.moveTo(X0 - 1.8 * d, Y0); g.lineTo(X0 - .9 * d, Y0); g.moveTo(X0 + 1.8 * d, Y0 - 1.1 * s); g.lineTo(X0 + .3 * d, Y0 - 1.1 * s); g.quadraticCurveTo(X0 - .9 * d, Y0, X0 + .3 * d, Y0 + 1.1 * s); g.lineTo(X0 + 1.8 * d, Y0 + 1.1 * s); g.stroke(); }; br(666, 156.5, 1); br(612, 396, -1); }   // shelf signs
      for (const [py, f] of [[130, 1], [207, -1]]) L.wire(f > 0 ? [[X(328), Y(py - 2)], [X(335), Y(py - 2)], [X(339), Y(py + 2)]] : [[X(328), Y(py + 2)], [X(332), Y(py - 2)], [X(339), Y(py - 2)]], .5, INK);
      t('MIN', 119, 358, 1.5); t('MAX', 167, 358, 1.5); t('L/MONO', 124, 205, 2.4); t('R', 163, 205, 2.4);
      t('STE', 142.5, 125, 1.6); t('ISO', 742, 182, 1.7, 0, '#9aa5ad'); t('LCR', 742, 377, 1.7);
      const SC = ['0dBfs', '-3', '-6', '-9', '-12', '-24', '-36', '-54'], scale = (px, y0) => SC.forEach((a, i) => t(a, px, y0 + 8.76 * i, 2)); scale(142.5, 134.5); scale(845, 117); scale(945, 117); scale(986, 117);
      [['OPEN', 301], ['HOLD', 310], ['SHUT', 321]].forEach(([a, py]) => t(a, 309, py, 2, 'left')); ['1dB', '3', '5', '10', '15dB'].forEach((a, i) => t(a, 361, 440 + 8.76 * i, 2, 'left'));
      /* top right corner */
      t('12V', 850, 82, 1.9); L.dot(X(849), Y(70), 1, INK); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; L.wire([[X(849) + Math.cos(q) * 1.6, Y(70) + Math.sin(q) * 1.6], [X(849) + Math.cos(q) * 2.7, Y(70) + Math.sin(q) * 2.7]], .4, INK); }
      t('USB', 945, 87, 2.4); t('POWER', 1064, 91, 2.4); t('MONITOR', 843, 192, 2.4); t('L', 924, 192, 2.4); t('R', 965, 192, 2.4); t('MONO', 1007, 192, 2.4); t('MON LEVEL', 1064, 192, 2.4); t('SIP', 1031, 117, 1.7); t('PFL', 1055, 117, 1.7); t('AFL', 1079, 117, 1.7); 
      w15('-60 -40 -30 -25 -20 -16 -12 -9 -6 -4 -2 0 2 4 6').forEach((a, i) => { const q = (i - 7) * .347; L.t(a, X(1064) + Math.sin(q) * (12.6 + a.length * .5), YP(167) - Math.cos(q) * 12.8, 1.45, INK); }); t('dB', 1097, 178, 1.6);
      t('SCROLL', 1077, 260, 2.4); t('ADJUST ▼', 1077, 322, 2.4);
      L.area(XP(775), YP(401), XP(1100), YP(509), CFX, 2.4); L.area(XP(779), YP(421), XP(1096), YP(505), PLATE, 1); L.area(XP(1030), YP(412), XP(1096), YP(433), CFX, 1.6); for (const px of [945, 988, 1031, 1074]) t('TAP', px, 473, 2.2);
      /* fader follow */
      for (const [a, c] of [[102, 714], [727, 908], [921, 1101]]) bx(a, 492, c, 526, '#46535d', 3);
      ln(102, 492, 714, 526); ln(727, 492, 908, 526); ln(921, 492, 1101, 526); L.wire([[X(462), Y(504)], [X(898), Y(504)]], .8, '#17181a'); L.area(X(714.4), Y(497), X(726.6), Y(511), BODY, 1); g.strokeStyle = INK; g.lineWidth = .45 * s; for (const d of [-2.2, 2.2]) { g.beginPath(); g.arc(x(X(720.5 + d)), y(Y(504)), 1.6 * s, 0, 7); g.stroke(); }
      seq(1, 14, 1).forEach((n, i) => t('MIX ' + n, 129 + 43.1 * i, 517.6, 2.1)); [752, 795, 838, 881].forEach((p, i) => t('MTX ' + (i + 1), p, 517.6, 2.1)); [945, 988, 1031, 1074].forEach((p, i) => t('FX ' + (i + 1), p, 517.6, 2.1)); t('FADER FOLLOW', 607, 535, 2.2); L.wire([[X(100), Y(530)], [X(103), Y(535)], [X(564), Y(535)]], .6, '#c9ccd0'); L.wire([[X(646), Y(535)], [X(1099), Y(535)], [X(1102), Y(530)]], .6, '#c9ccd0');
      /* right columns, in points of the Si Performer picture */
      const tp = (a, px, py, z, al) => L.t(a, XP(px), YP(py), z, INK, al), fr = (a, c, d, e) => { L.path(XP(a) + .8, YP(c) + .8, XP(d) - .8, YP(e) - .8, 2.2); g.strokeStyle = PLATE; g.lineWidth = 1.6 * s; g.stroke(); }, ar = (a, c, d, e, r = 2.4) => L.area(XP(a), YP(c), XP(d), YP(e), PLATE, r);
      tp('TRIM', 926, 636, 2.3); fr(1041, 596, 1100, 643); fr(907, 668, 973, 752); ar(981, 670, 1100, 750); ar(981, 770, 1100, 1224, .4); fr(907, 770, 973, 836); ar(907, 829, 973, 988); ar(907, 997, 973, 1224);
      tp('SETUP', 939, 807, 2); tp('FADERS', 940, 1008, 2.8); tp('GEQ', 940, 1150, 1.7); for (const f of [-1, 1]) L.wire([[XP(940 + 12 * f), YP(1150)], [XP(940 + 19 * f), YP(1150)], [XP(940 + 22.5 * f), YP(1155)], [XP(940 + 22.5 * f), YP(1212)]], .5, INK); tp('HOLD TO BYPASS', 940, 1219, 1.7);
      tp('L & R', 1011, 1218, 2.7); tp('MONO/SEL', 1070, 1218, 2.7);
    }
    /* strips */
    const FS = [['10', 947], ['5', 971], ['0', 994.5], ['5', 1018], ['10', 1041], ['15', 1065], ['20', 1088], ['25', 1112], ['30', 1135], ['40', 1147], ['60', 1159], ['∞', 1171]], fs = (cx, wide) => FS.forEach(([a, py]) => { L.area(cx + 2.8, YP(py) - .25, cx + 6.4, YP(py) + .25, INK, 0); if (wide) L.area(cx - 9.6, YP(py) - .2, cx - 2.6, YP(py) + .2, INK, 0); L.t(a, cx + 7, YP(py), a == '∞' ? 3 : 2.4, INK, 'left'); });
    sx.forEach((cx, i) => {
      if (i % 2 == 0) L.area(cx - 12.44, YP(586), cx + 12.44, YP(1226), '#4c5a65', .2); fs(cx); L.dot(cx, YP(589.5), .7, INK); L.t(i + 1, cx, YP(1220), 2.7, INK);
      if (i >= N0) [['12', 947], ['6', 1004], ['0', 1058], ['6', 1115], ['12', 1171]].forEach(([a, py]) => { L.t(a, cx - 9.8, YP(py), 1.5, INK); L.area(cx - 7.6, YP(py) - .15, cx - 2.6, YP(py) + .15, INK, 0); });
    });
    for (const p of [1010.5, 1070]) fs(XP(p), 1);
  }, 8);

  /* ---- keys, knobs, lights ---- */
  const face = pl('#1b1716'), rim = c => c ? glow(c) : pl('#aeb1b3'), hole = pl('#060606'), flat = l => l.map(q => ({ ...q, flat: 1 })), P1 = { press: 1, zoom: 6 }, K = { turn: 1, press: 0, zoom: 6 };
  const key = (w, h, c, r = 1.2, e = 2.2, sc) => flat([S(b.rbox(w + e, h + e, .7, r + .7, sc ? pl(sc) : hole, .1)), S(b.rbox(w, h, 2.1, r, rim(c), .3)), S(b.rbox(w - 1.8, h - 1.8, 3, r * .7, c && c != LIT ? pl(c, .05) : face, .3))]);
  const round = (c, sc) => flat([S(b.cyl(7.7, .7, pl(sc))), S(b.cyl(5.6, 2.1, rim(c), 5.3)), S(b.cyl(4.7, 3, c ? pl(c, .06) : face, 4.5))]);
  const words = (list, z = 4.2) => { const xs = list.map(q => q[1]), ys = list.map(q => q[2]), x0 = Math.min(...xs) - 9, x1 = Math.max(...xs) + 9, y0 = Math.min(...ys) - 5, y1 = Math.max(...ys) + 5, w = x1 - x0, h = y1 - y0, s = Math.min(10, 4096 / w, 4096 / h), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [a, x, y, q = 2.2, c = '#d9dcde'] of list) { g.fillStyle = c; g.font = `600 ${q * 1.32 * s}px ${FONT}`; const L = String(a).split('\n'); L.forEach((t, i) => g.fillText(t, (x - x0) * s, (y - y0 + (i - (L.length - 1) / 2) * q * 1.12) * s)); } }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; u.put(m, (x0 + x1) / 2, (y0 + y1) / 2, z); };
  const W = [], C = (id, px, py, a, c, w = 13.2, h = 8.3, z = 2.3, l) => { u.many(id, [[X(px), Y(py)]], l || key(w, h, c), P1); if (a) W.push([a, X(px), Y(py), z, c ? '#ffffff' : undefined]); };
  const knob = lit => [...b.collar(11.35, lit, AMB, '#c4c8ca', 15, .347), ...b.cap(6.8, 6.2, 14.5, null, '#b4b8bb')], plain = (r, h) => b.cap(r, r * .93, h, null, '#b4b8bb');
  for (const [id, px, py, , , , lit] of KN) u.many(id, [[X(px), Y(py)]], knob(lit), K);
  const bars = (id, xs, y0, lits, pitch = 8.76, n = 8, w = 5.2, c = () => '#b8ff2a') => xs.forEach((px, i) => { const h = pitch * .4377 * n, s = 14, map = tex((w) * s, h * s, (g, W, H) => { g.fillStyle = '#141516'; g.fillRect(0, 0, W, H); for (let j = 0; j < n; j++) { g.fillStyle = lits[i] && j >= n - lits[i] ? c(j) : '#c0c4c6'; g.beginPath(); g.ellipse(W / 2, (j + .5) * H / n, W * .4, H / n * .25, 0, 0, 7); g.fill(); } }); u.many(id, [[X(px), Y(y0 + pitch * (n - 1) / 2)]], [S(b.rbox(w + .5, h + .5, 1.2, .4, hole, .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); });
  bars('inmeter', [121.6, 163], 134.5, [0, 0]); bars('monmeter', [824, 865], 117, [0, 0]); bars('mainmeter', [924, 965, 1007], 117, [0, 0, 0]); bars('grmeter', [351], 440, [0], 8.76, 5);
  { const map = tex(70, 170, (g, W, H) => { g.fillStyle = '#141516'; g.fillRect(0, 0, W, H); g.fillStyle = '#c0c4c6'; g.beginPath(); g.ellipse(35, 24, 27, 11, 0, 0, 7); g.fill(); g.fillStyle = '#c0c4c6'; g.beginPath(); g.ellipse(35, 74, 27, 11, 0, 0, 7); g.fill(); g.fillStyle = '#e9ecee'; g.fillRect(10, 104, 50, 50); g.strokeStyle = '#ff2a3a'; g.lineWidth = 7; g.beginPath(); g.moveTo(18, 112); g.lineTo(52, 146); g.moveTo(52, 112); g.lineTo(18, 146); g.stroke(); }); u.many('gled', [[X(299), Y(311.5)]], [S(b.rbox(5.5, 12.9, 1.2, .4, hole, .1)), { geo: new T.PlaneGeometry(5 * U, 12.4 * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); }
  C('p48', 142, 227, '48V', RED, 13, 8.3, 2.4, key(13, 8.3, RED, 1.2, 3.8, CIN)); C('phase', 142, 265, 'Ø', null, 13, 8.3, 2.8, key(13, 8.3, null, 1.2, 3.8, CIN));
  for (const [id, px, a, c, sc] of [['hpfkey', 142, 'HPF', '#7a9aff', CIN], ['gatekey', 228, 'GATE', '#6dff7a', CDYN], ['compkey', 314, 'COMP', '#6dff7a', CDYN], ['eqkey', 488, 'EQ', RED, CEQ], ['fxkey', 828, one ? 'FX' : 'LEX', null, CFX]]) C(id, px, 457, a, c, 0, 0, a.length > 3 ? 2.1 : 2.6, round(c, sc));
  C('lr', 741, 417, 'LR', LIT, 13, 8.3, 2.7, key(13, 8.3, LIT, 1.2, 3.8, COUT)); W.at(-1)[4] = '#ffffff'; C('mono', 741, 457, 'MONO', LIT, 13, 8.3, 2.4, key(13, 8.3, LIT, 1.2, 3.8, COUT));
  /* fader follow, tap, touch screen */
  const small = flat([S(b.rbox(8, 5.7, 1.8, .8, rim(), .3)), S(b.rbox(6.5, 4.2, 2.7, .6, face, .3))]), at = (xs, py) => xs.map(p => [X(p), Y(py)]);
  u.many('mixkeys', at(seq(129, 14, 43.1), 504), small, P1); u.many('mtxkeys', at([752, 795, 838, 881], 504), small, P1); u.many('fxkeys', at([945, 988, 1031, 1074], 504), small, P1); u.many('tap', at([945, 988, 1031, 1074], 457), key(8, 6, null, .8, 3.8, CFX), P1);
  u.many('fxenc', at([833, 888, 943, 999], 413), plain(6.4, 14), K); u.many('monlevel', [[X(1064), YP(167)]], knob(seq(0, 7, 1)), K); u.led('sololed', [[XP(1038.5), YP(131)]], '#c0c4c6', 0, 1); u.led('sololed', [[XP(1063.8), YP(131)]], '#ff9a2a', 1, 1); u.led('sololed', [[XP(1088), YP(131)]], '#c0c4c6', 0, 1);
  u.led('pan', [[X(742), YP(319)]], RED, 1, .9);
  u.many('tscreen', [[XP(907.7), YP(309.4)]], [S(b.rbox(111, 73.2, 1, 4.6, pl('#1a1b1d'), .4))], { press: 0, zoom: 6 });
  const scr = k.screen(95.4 * U, 56.1 * U, 1455, (g, w, h, q) => { g.setTransform(w / SI.W, 0, 0, h / SI.H, 0, 0); SI.draw(g, q.id || 'menu/main', q.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'tscreen'; u.put(scr, XP(906.5), YP(315), 2);
  C('menu', 1077, 237, 'MENU', null, 12.6, 8); C('apply', 1077, 344, 'APPLY', null, 12.6, 8, 2.2); u.many('scroll', [[X(1077), Y(290)]], plain(8.8, 15), K);
  const bnc = [S(b.cyl(8, 1.4, CHROME, 7.6)), S(b.ring(6.2, 4.3, 13, CHROME)), S(b.cyl(4.3, 5, pl('#2a2c2e'))), S(b.cyl(1.2, 9, CHROME)), S(b.box(15, 2, 2, CHROME), 8)];
  u.many('lamp', [[X(824), Y(70)], ...(M.lamp2 ? [M.lamp2] : [])], bnc, { zoom: 5 }); u.many('usb', [[X(944), Y(71)]], [S(b.rbox(13.6, 5.6, .5, .4, hole, .1)), S(b.box(11.5, 2.4, .9, pl('#3c3e40')), .3, 0, 1)], { zoom: 5 });
  { const ic = tex(128, 128, g => { g.strokeStyle = '#3dff6a'; g.lineWidth = 12; g.beginPath(); g.arc(64, 68, 34, -Math.PI * .32, Math.PI * 1.32); g.moveTo(64, 20); g.lineTo(64, 66); g.stroke(); }); u.many('power', [[X(1064), Y(69)]], [S(b.cyl(5.4, 1.2, hole)), S(b.cyl(4.9, 3.6, metal('#d6dada', .35, .6), 4.5)), { geo: new T.PlaneGeometry(6.4 * U, 6.4 * U).translate(0, 0, 4.4 * U), mat: new T.MeshBasicMaterial({ map: ic, transparent: true, depthWrite: false, toneMapped: false }), ink: 1 }], P1); }

  /* ---- strips ---- */
  const ST = (id, py, l, o = P1) => u.many(id, sx.map(x => [x, YP(py)]), l, o), sq = c => key(12.9, 12.9, c, 1.6), oval = (w, h) => key(w, h, null, h * .46, 2.4);
  ST('enc', 620, knob(seq(0, 6, 1)), K); ST('on', 755, sq(GRN)); ST('sel', 803, oval(15.8, 9.6)); ST('solo', 838.5, key(17.4, 9.4));
  /* channel display: name bar, gate cross, gain reduction 1 5 10, level 0dB to SIG */
  { const w = 19.9, h = 18.9, map = tex(w * 14, h * 14, (g, W, H) => { const q = v => v * 14; g.fillStyle = '#08090b'; g.fillRect(0, 0, W, H); g.fillStyle = '#3f78d8'; g.fillRect(q(1.4), q(1), W - q(2.4), q(4.8)); g.fillStyle = '#1c2533'; g.fillRect(q(6.6), q(7), q(3.6), q(11)); g.strokeStyle = '#8f5a48'; g.lineWidth = 5; g.beginPath(); g.moveTo(q(2.2), q(7.2)); g.lineTo(q(4.6), q(9.4)); g.moveTo(q(4.6), q(7.2)); g.lineTo(q(2.2), q(9.4)); g.stroke(); g.font = `600 ${q(2.3)}px ${FONT}`; g.textBaseline = 'middle'; for (let i = 0; i < 4; i++) { const y = q(8.3 + 3 * i); g.fillStyle = '#5a3f36'; if (i) g.fillRect(q(2), y - 8, q(2.8), 16); g.fillRect(q(11.2), y - 8, q(2.8), 16); g.fillStyle = '#dfe3e6'; g.textAlign = 'center'; if (i) g.fillText(['', '1', '5', '10'][i], q(8.2), y); g.textAlign = 'left'; g.fillText(['0dB', '-12', '-24', 'SIG'][i], q(14.8), y); } });
    ST('lcd', 693.5, [S(b.rbox(w + .8, h + .8, 1, .4, hole, .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 4 }); }
  words(sx.map((x, i) => ['CH ' + (i + 1), x + .2, YP(679.5), 3, '#ffffff']), 3.2);
  words([...sx.flatMap(x => [['ON', x, YP(755), 2.8, '#ffffff'], ['SEL', x, YP(803), 2.5], ['SOLO', x, YP(838.5), 2.5]])]);
  const cap = () => { const pr = [[-10.8, 3], [-10.8, 13], [-9, 13.4], [-3.6, 10.4], [-.6, 9.6], [.6, 9.6], [3.6, 10.4], [9, 13.4], [10.8, 13], [10.8, 3]], o = b.extrude(b.shape(pr), 13.2, pl('#aeb2b5'), .8); o.geometry.translate(0, 0, -6.6 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); const l = (y, z, c, h = .8) => ({ ...S(b.box(12.6, h, .25, pl(c)), z, 0, y), flat: 1 }); return [S(o), l(0, 9.6, '#4b4f53'), ...[3, 5, 7, -3, -5, -7].map(y => l(y, 10.1 + (Math.abs(y) - 3) * .55, '#6f7478', .5)), S(b.box(1.6, 8, 3.2, black))]; };
  const fx = [...sx, XP(1010.5), XP(1070)], slot = [S(b.rbox(3.4, 110, .3, 1.3, pl('#040404'), .05))];
  u.many(null, fx.map(x => [x, YP(1058.5)]), slot, { z: 1.1 }); u.screws(fx.flatMap(x => [[x, YP(916)], [x, YP(1201)]]), 2.8, '#2c2e30');
  const F0 = { press: 0, zoom: 6 }; ST('fader', 994.5, cap(), F0); u.many('lrfader', [[XP(1010.5), YP(994.5)]], cap(), F0); u.many('monofader', [[XP(1070), YP(994.5)]], cap(), F0);
  /* ---- right columns ---- */
  const CP = (id, px, py, a, c, w = 13.2, h = 8.2, z = 2.4, l) => { u.many(id, [[XP(px), YP(py)]], l || key(w, h, c), P1); if (a) W.push([a, XP(px), YP(py), z, c ? '#ffffff' : undefined]); };
  [['GAIN', 926, LIT], ['FILT', 968], ['PAN', 1010.5]].forEach(([a, p, c]) => CP('encmode', p, 620, a, c)); CP('alt', 1070, 620, 'ALT'); CP('clr', 939, 693, 'CLR'); CP('soloclr', 939, 731, 'SOLO\nCLR', null, 13.2, 8.4, 2.3);
  CP('cuelist', 1010, 692, 'CUE\nLIST', LIT, 13.2, 8.6, 2.3); CP('store', 1070, 692, 'STORE', LIT, 13.2, 8.6, 2.2); CP('next', 1010, 730, 'NEXT', LIT, 13.2, 8.6); CP('recall', 1070, 730, 'RECALL', LIT, 13.2, 8.6, 2);
  CP('vcasetup', 939, 790, 'VCA'); CP('mutesetup', 939, 824, 'MUTE'); [853, 870, 887, 904, 921, 938, 955, 972].forEach((y, i) => CP('mutegrp', i % 2 ? 953 : 925, y, i + 1, null, 7.4, 6, 2.4));
  ['A', 'B', 'C', 'D'].forEach((a, i) => CP('layers', 940, [1034, 1067, 1101, 1134][i], a, i ? null : LIT, 12.8, 8.2, 2.9)); CP('geq', 940, 1168, 'GEQ\nLO', null, 12.8, 8.2, 2.3); CP('geq', 940, 1201.5, 'GEQ\nHI', null, 12.8, 8.2, 2.3);
  for (const p of [1010, 1070]) { CP('mon', p, 801, 'ON', GRN, 0, 0, 2.8, sq(GRN)); CP('msel', p, 838, 'SEL', null, 0, 0, 2.5, oval(15.8, 9.6)); } words(W);

  /* ================= rear =================  x from the left as seen from behind */
  const R = p => BW - (1905 - p) * .2452, vh = Math.hypot(14, M.vent), vg = k.group(scene, 0, (TOP - M.vent / 2) * U, zF(-7)); vg.rotation.x = Math.atan2(14, M.vent);
  const rv = b.panel(vg, 'right', BW, vh, 1, 0, 0, -.3), ru = b.panel(scene, 'right', BW, 77, 1, 0, lo + 40, zF(-14) / U), rl = b.panel(scene, 'right', BW, M.lo, 1, 0, 4.5 + M.lo / 2, zF(-18) / U), yu = p => (p - 212) * .2452, yl = one ? p => (p - 270) * .391 : p => (p - 1392) * .325;
  const sp = BW < 500 ? [131, 708, 1285, 1862].map(R) : seq(R(1862) - Math.round((BW - 20) / 154) * 154.6, Math.round((BW - 20) / 154) + 1, 154.6).filter(x => x > 5);
  const vents = []; for (let x = 6, i = 0; x < BW - 4; x += 2.58, i++) { const r = i % 2; if (!r && sp.some(q => Math.abs(q - x) < 7)) continue; vents.push([x, r ? vh * .72 : vh * .38]); } rv.many(null, vents, [{ ...S(b.rbox(3.1, one ? 5.4 : 8.2, .2, 1.4, pl('#050607'), .05)), flat: 1 }], { z: .1 }); rv.screws(sp.map(x => [x, one ? 3.6 : 5]), 3.2, '#1a1b1d');
  const MI = seq(R(218), 16, 25.5), EX = M.ins ? seq(MI[0] - M.ins[0], M.ins[2], -M.ins[1]) : [], IN = [...MI].reverse().concat(EX), WH = '#eef0f2', prt = (p, h, f) => { const n = BW > 480 ? 2 : 1; for (let i = 0; i < n; i++) p.print(BW * i / n, 0, BW * (i + 1) / n, h, BODY, f, 9); };
  prt(ru, 77, (g, L) => {
    const fr = (a, c) => { L.path(a, yu(215), c, yu(360), .3); g.strokeStyle = WH; g.lineWidth = .5 * L.s; g.stroke(); }; fr(R(165), R(1828)); if (EX.length) fr(EX.at(-1) - 13, EX[0] + 13);
    L.area(R(165), yu(364), R(1828), yu(511), WH, .3);
    IN.forEach((x, i) => { L.wire([[x - 12.75, yu(215)], [x - 12.75, yu(360)]], .3, WH); L.t('MIC\nLINE', x - 9.2, yu(225), 1.9, WH); L.area(x + 6.6, yu(220), x + 12, yu(243), WH, .2); L.t(i + 1, x + 9.3, yu(232), 2.6, DARK); L.t('48V', x - 5.2, yu(354), 1.8, WH); });
    MI.forEach((x, i) => { L.area(x + 6.6, yu(383), x + 12, yu(405), '#43474d', .2); L.t(16 - i, x + 9.3, yu(394), 2.6, '#ffffff'); }); L.t('MIX R', MI[0] - 8, yu(392), 2, DARK); L.t('MIX L', MI[1] - 8, yu(392), 2, DARK); L.area(R(993), yu(364), R(1076), yu(382), '#43474d', 1.4); L.t('OUTPUTS', R(1034), yu(373), 2.1, '#ffffff'); L.wire([[R(218), yu(379)], [R(218), yu(374)], [R(985), yu(374)]], .3, '#43474d'); L.wire([[R(1084), yu(374)], [R(1775), yu(374)], [R(1775), yu(379)]], .3, '#43474d');
  });
  /* lower row: mm from the right edge, the same on all three; heights in points of the rear picture of each kind */
  const E = v => BW - v, LN = [208.8, 189, 168.6, 148], py = one ? { net: 361, xlr: 347, l1: 312.5, l2: 362.5, wc: 359, midi: 352, sw: 424, inl: 473, box: 448, led: 378, cap: 298, line: 289 } : { net: 1489, xlr: 1474, l1: 1435, l2: 1492, wc: 1486, midi: 1479, sw: 1447, inl: 1503, box: 1474, led: 1507, cap: 1416, line: 1405 };
  prt(rl, M.lo, (g, L) => { const t = (a, x, y, z = 2, al) => L.t(a, E(x), yl(y), z, WH, al), w = (a, c, y) => L.wire([[E(a), yl(y)], [E(c), yl(y)]], .3, WH), up = v => one ? v : v * 1.2;
    t('HiQnet', 329, py.net - up(39), 2.6); t('DATA', 334.5, py.net - up(27), 1.9); t('LINK', 323, py.net - up(27), 1.9); t('USB', 310.5, py.net - up(27), 1.9); t('DMX OUT', 288.9, py.cap, 2); t('OUT', 259.7, py.cap, 2); t('IN', 234.2, py.cap, 2); t('AES', 247, py.line, 2); w(260, 251, py.line); w(243, 234, py.line); if (one) { t('LOCK', 243.5, 388.5, 1.9); w(238, 233.5, 389); L.wire([[E(233.5), yl(389)], [E(233.5), yl(379)]], .3, WH); } else t('LOCK', 244, 1522, 1.8);
    LN.forEach((v, i) => { t(7 - 2 * i, v - 8.4, one ? 301 : 1417, 2); t(8 - 2 * i, v - 8.4, one ? 351 : 1474, 2); }); t('LINE', 177, py.line, 2.2); w(214, 182, py.line); w(172, 141, py.line);
    t('WORD\nCLOCK', 122.8, py.wc - up(31), 1.9); t('IN', 98, py.midi - up(27), 1.9); t('OUT', 71, py.midi - up(27), 1.9); t('MIDI', 85, py.midi - up(one ? 37 : 27), 2); if (one) { w(105, 89, 315); w(81, 63, 315); } t('MAINS INPUT 300W\n90-240 VAC~ 50-60Hz', 32.8, one ? 385 : 1400, 1.6);
    M.slots.forEach(([x], i) => { const yc = one ? 386 : 1403; L.dot(x, yl(yc), 2.6, WH); L.t(i + 1, x, yl(yc), 3, DARK); });
  });
  const rs = (p, id, xy, l, o) => p.many(id, xy, l, { zoom: 5, ...o }), xs2 = (p, xy) => p.screws(xy.flatMap(([x, y]) => [[x - 10.6, y - 9.6], [x + 10.6, y + 9.6]]), 2.5, '#17181a');
  const im = IN.map(x => [x, yu(300)]), om = [...MI].reverse().map(x => [x, yu(452)]); rs(ru, 'micin', im, b.xlrF({ latchC: '#e6e8e8' })); ru.led('micin', im.map(([x]) => [x - 9.8, yu(350)]), RED, 1, 1.2); rs(ru, 'lineout', om, b.xlrM()); xs2(ru, [...im, ...om]); ru.screws([[R(116), yu(393)], [R(1880), yu(393)]].filter(q => q[0] > 3 && !EX.some(x => Math.abs(x - q[0]) < 14)), 3.2, '#1a1b1d');
  rs(rl, 'hiqnet', [[E(329), yl(py.net)]], b.rj45()); rs(rl, 'usbrear', [[E(310.5), yl(py.net)]], b.usbA(1)); rs(rl, 'dmx', [[E(288.9), yl(py.xlr)]], [...b.xlrF({ latchC: '#e6e8e8' }).filter((_, i) => i != 4), S(b.cyl(7.4, 3, pl('#262626'))), ...[-2, -1, 0, 1, 2].map(i => ({ ...S(b.cyl(.95, .1, pl('#050505')), 3.05, Math.sin(i * .92) * 4.4, -Math.cos(i * .92) * 4.4 + .6), flat: 1 })), S(b.ring(12, 11, 1.8, CHROME))]);
  rs(rl, 'aesout', [[E(259.7), yl(py.xlr)]], b.xlrM()); rs(rl, 'aesin', [[E(234.2), yl(py.xlr)]], b.xlrF({ latchC: '#e6e8e8' })); xs2(rl, [288.9, 259.7, 234.2].map(v => [E(v), yl(py.xlr)])); rl.led('aesin', [[E(244), yl(py.led)]], '#3dff6a', 1, 1.2);
  rs(rl, 'line', [...LN.map(v => [E(v), yl(py.l1)]), ...LN.map(v => [E(v), yl(py.l2)])], b.trs()); rs(rl, 'wclk', [[E(122.8), yl(py.wc)]], bnc); rs(rl, 'midi', [[E(97.8), yl(py.midi)], [E(71.8), yl(py.midi)]], b.din5());
  rs(rl, 'mains', [[E(32.8), yl(py.box)]], [S(b.rbox(28.4, one ? 38.6 : 37.8, 1.6, 1, pl('#0c0d0e'), .3))]); rs(rl, 'mains', [[E(32.8), yl(py.inl)]], b.iec().map(l => { l.geo.scale(.82, .82, 1).translate(0, 0, 1.6 * U); return l; })); rs(rl, 'mainsw', [[E(32.8), yl(py.sw)]], b.rocker(8.4, 14.4, { rot: 1 }).map(l => { l.geo.translate(0, 0, 1.4 * U); return l; }), P1); rl.screws([[E(56), yl(py.box)], [E(10), yl(py.box)]], 3, '#8d9194');
  rs(rl, 'optslot', M.slots.map(([x, y]) => [x, yl(y)]), [S(b.rbox(118.2, 41, 1.2, 1.4, pl(DEEP), .3)), S(b.rbox(117.2, 40, 1.7, 1, pl('#303136'), .3))]); rl.screws(M.slots.flatMap(([x, y]) => [[x - 54, yl(y)], [x + 54, yl(y)]]), 3.2, '#17181a'); rl.screws((one ? [52, 425, 792, 1167] : []).map(p => [E((1187 - p) * .391), yl(282)]).concat(one ? [] : seq(6, Math.round(BW / 160) + 1, (BW - 12) / Math.round(BW / 160)).map(x => [x, 3])), 3.1, '#17181a');
}

const V = id => { const { BW, top } = MODEL[id], at = (px, y, h = 0) => { const Yp = (y - 45) * .4192; return [(BW / 2 - (1117.5 - px) * .4192) * U, (top - Yp * Math.sin(TILT) + h) * U, (Yp * Math.cos(TILT) - FC) * U]; }, q = BW / 858; return {
  all: { n: 'Overview', az: -20, el: 48, d: 8 + 6.5 * q, t: [0, .7, 0] }, top: { n: 'From above', az: 0, el: 78, d: 7.6 + 5.6 * q, t: [0, .8, 0] },
  strip: { n: 'Channel strips', az: 0, el: 70, d: 5.2, t: at(310, 850) }, sect: { n: 'Colored sections', az: 0, el: 74, d: 6, t: at(410, 320) }, touch: { n: 'Touch screen', az: 0, el: 74, d: 4.6, t: at(935, 310) }, keys: { n: 'Keys and main faders', az: 0, el: 74, d: 5.4, t: at(985, 910) },
  rear: { n: 'Rear', az: 180, el: 12, d: 5.4 + 8 * q, t: [0, .8, 0] }, sockets: { n: 'Rear sockets', az: 180, el: 12, d: 6, t: [(445 / 2 - BW / 2) * U, .75, zF(-18)] }, front: { n: 'Front', az: 0, el: 12, d: 6 + 7 * q, t: [0, .7, 0] }, side: { n: 'Side', az: 90, el: 8, d: 8.5, t: [0, .8, 0] },
}; };
const MAN = { url: MANUAL.url, name: 'Official Si Performer user manual (PDF)', date: MANUAL.date, page: p => MANUAL.url + '#page=' + p, label: p => 'page ' + p };
const SRC = [{ n: 'Si Performer brochure: sizes, weight, and pictures of the panel and the rear', url: BROCHURE }, { n: 'Si Performer 1 leaflet: flat pictures of the panel and the rear', url: LEAFLET }, { n: 'Size and weight of the Si Performer 1, at the dealer Thomann', url: 'https://thomann.co.uk/soundcraft_si_performer_1.htm' }, { n: 'Si Performer user manual, pages 12 and 13: names of all parts', url: MANUAL.url + '#page=12' }];
const over = (id, n, f, inp, size, kg, x = '') => ({ title: 'Soundcraft Si Performer ' + n, intro: `Every key, knob, screen and connector of the Si Performer ${n} digital mixer, explained from the manual. It mixes sound and controls lights over DMX. It has ${f} channel faders and ${inp} microphone inputs. Size ${size} mm, ${kg} kg.${x}`, manual: MAN, sources: SRC, views: V(id) });
Guide({
  title: 'Soundcraft Si Performer 1, 2 and 3', maker: 'Soundcraft', example: 'phantom power', intro: '', manual: MAN, sources: SRC,
  models: [{ id: 'perf1', n: 'Si Performer 1', over: over('perf1', 1, 14, 16, '483 x 522 x 193', 16) }, { id: 'perf2', n: 'Si Performer 2', over: over('perf2', 2, 22, 24, '730 x 536 x 170', 17) }, { id: 'perf3', n: 'Si Performer 3', over: over('perf3', 3, 30, 32, '940 x 536 x 170', 21.5) }],
  dist: 14, center: [0, .7, 0], floor: 0, views: V('perf1'),
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any key, knob, fader or socket to read what it does. New to this mixer? Start with the channel strips, then the fader layer keys and the mix keys.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The lights and the names on the channel displays are an example.', 'The shape of the sides, of the underside and of the handle openings is worked out from photos and can differ by a few millimeters.', 'The Si Performer 1 is shown with its rack ears. It also comes with side panels that you can take off.', 'The headphone socket is not on the model, because no picture shows it.', 'The lit logos in the sides of the Si Performer 2 and 3 and the small texts on the rear, such as warnings, are left out.'],
  modelNote: 'Sizes come from the brochure, for the Si Performer 1 from a dealer. The positions are measured in the flat pictures of Soundcraft. The logos are left out.',
});
}
