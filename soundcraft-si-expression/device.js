/* Soundcraft Si Expression 1, 2 and 3: 3D models and the Guide() call. Content is in content.js, the screens in display.js.
   Scale: U scene units per mm. F = distance from the rear top edge to the front, H = height above the table.
   Sizes: Si Expression brochure. Positions: measured in Soundcraft's flat picture of the Si Expression 1 panel, 0.4312 mm per picture point.
   All three models have the same block of controls against the right edge, so X() counts from there. Scale numbers: pictures on pages 55 to 64 of the manual. */
{
const U = 1 / 95, TILT = 9.9 * Math.PI / 180, PL = 496, FC = 236;
const NAVY = '#43516f', DEEP = '#303b53', GREY = '#8d8f92', FRAME = '#a9abad', INK = '#f2f4f4', LIT = '#ffffff', GRN = '#7dff5a', RED = '#ff4a4a', AMB = '#ff8a1e';
/* BW: body between the end caps. first: strips left of the block that all models share. ins: extra microphone inputs [first x left of input 16, pitch, number]. */
const MODEL = {
  exp1: { BW: 445, W: 482, first: [], opt: 14.7 },
  exp2: { BW: 642, W: 716, first: Array.from({ length: 8 }, (_, i) => 16.2 + 24.88 * i), ins: [29.3, 25.5, 8], opt: 14.6, tray: [6.6, 192.4] },
  exp3: { BW: 858, W: 928, first: Array.from({ length: 16 }, (_, i) => 19 + 24.88 * i), ins: [36.4, 25.6, 16], opt: 23, tray: [36, 407], lamp2: [18, 19] },
};
const zF = F => (F - FC) * U;

function build(k, model) {
  const M = MODEL[model] || MODEL.exp1, BW = M.BW, T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), black = pl('#0d0e0f');
  const X = p => BW - (1118 - p) * .4312, Y = p => (p - 28) * .4377, seq = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i);

  /* ================= body ================= */
  const P = [[0, 154], [-14, 130], [-14, 53], [-18, 51], [-18, 4.5], [418.6, 4.8], [477.5, 28], [489, 68.4]], prof = pts => pts.map(([F, H]) => [-F, H]);   // x of the outline runs to the rear
  const slab = (pts, w, m, x = -w / 2) => { const o = b.extrude(b.shape(prof(pts)), w, m); o.rotation.y = Math.PI / 2; o.position.set(x * U, 0, -FC * U); scene.add(o); return o; };
  slab(P, BW, pl(NAVY));
  for (const x of [BW / 2 - 61, 61 - BW / 2]) for (const F of [30, 400]) { const f = b.cyl(9, 5, black); f.rotation.x = Math.PI / 2; f.position.set(x * U, 4.8 * U, zF(F)); scene.add(f); }
  if (model == 'exp1') {
    /* rack ears: flat plates in line with the panel, with four oblong holes each */
    for (const s of [-1, 1]) { const g = b.shape([[-9.25, -248], [9.25, -248], [9.25, 248], [-9.25, 248]].map(([x, y], i) => [x, y]), [95, 436, 775, 1115].map(p => b.slot(s * 1.5, 248 - Y(p), 10, 6.4))), o = b.extrude(g, 2.5, pl(NAVY)), h = k.group(scene, s * (BW / 2 + 9.25) * U, (154 - 248 * Math.sin(TILT)) * U, zF(248 * Math.cos(TILT))); h.rotation.x = TILT - Math.PI / 2; o.position.z = -3 * U; h.add(o); k.part('ears', o, { zoom: 5 }); }
  } else {
    /* end caps: 24 mm wide at the top and wider to the bottom, with a handle opening */
    const w = (M.W - BW) / 2, soft = (p, lim, n) => { for (; n--; lim /= 2) p = p.flatMap((a, i) => { const z = p[(i + 1) % p.length], q = Math.min(.25, lim / Math.hypot(z[0] - a[0], z[1] - a[1])), m = t => [a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t]; return [m(q), m(1 - q)]; }); return p; };
    const out = soft([[2, 153], [-16, 127], [-20, 26], [-20, 4], [6, 4], [417, 5], [477, 28], [487, 66]], 14, 3), hole = soft([[110, 84], [102, 40], [373, 22], [376, 38]], 8, 3);
    for (const s of [-1, 1]) {
      const path = new T.Path(prof(hole).map(([x, y]) => new T.Vector2(x * U, y * U))), g = new T.ExtrudeGeometry(b.shape(prof(out), [path]), { depth: (w - 5) * U, bevelEnabled: true, bevelThickness: 5 * U, bevelSize: 2.5 * U, bevelSegments: 5, curveSegments: 1 });
      const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const H = a.getY(i) / U; a.setZ(i, Math.max(0, a.getZ(i)) * (w - (w - 24) * Math.min(1, Math.max(0, (H - 5) / 149))) / w); }
      if (s < 0) { g.scale(1, 1, -1); for (const n of ['position', 'uv']) { const r = g.attributes[n].array, z = g.attributes[n].itemSize; for (let i = 0; i < g.attributes[n].count; i += 3) for (let j = 0; j < z; j++) { const t = r[i * z + j]; r[i * z + j] = r[(i + 1) * z + j]; r[(i + 1) * z + j] = t; } } } g.computeVertexNormals();
      const o = k.mesh(g, pl(NAVY)); o.rotation.y = Math.PI / 2; o.position.set(s * BW / 2 * U, 0, -FC * U); scene.add(o);
      const d = b.extrude(b.shape(prof(hole)), .6, pl('#10131b')); d.rotation.y = Math.PI / 2; d.position.set((s * (BW / 2 + .4) - .3) * U, 0, -FC * U); scene.add(d);
    }
  }

  /* ================= top panel ================= */
  const pg = k.group(scene, 0, (154 - PL / 2 * Math.sin(TILT)) * U, zF(PL / 2 * Math.cos(TILT))); pg.rotation.x = TILT;
  const u = b.panel(pg, 'top', BW, PL, 1, 0, 0, 0), sx = [...M.first, ...seq(X(129), 14, 24.88)], N0 = M.first.length;
  /* knob scales, from the lower left round to the lower right */
  const DB = ['-15', '-12', '-10', '-8', '-6', '-4', '-2', '', '2', '4', '6', '8', '10', '12', '15'], FM = ['22', '40', '80', '125', '200', '315', '500', '800', '1.25', '2', '3.15', '5', '8', '12.5', '20'], Q = ['0.3', '0.5', '0.7', '1', '1.6', '2.5', '4', '6', '4', '2.5', '1.6', '1', '0.7', '0.5', '0.3'], w15 = s => s.split(' ');
  /* [id, x, y, name, scale, unit, lit segments, second unit at the start] */
  const KN = [
    ['gain', 142, 327, 'GAIN/TRIM', w15('-5 0 4 8 12 16 20 24 28 32 36 40 46 52 58'), 'dB', seq(0, 9, 1)], ['hpf', 142, 405, 'HPF', w15('40 50 63 80 100 125 160 200 250 315 400 500 630 800 1k'), '', seq(0, 13, 1), 'Hz'],
    ['gatt', 230, 171, 'ATTACK', w15('0.1 0.4 0.8 2 4 6 9 20 35 50 80 110 140 170 200'), 'ms', [4]], ['grel', 230, 248, 'RELEASE', w15('20 30 40 50 60 70 80 90 100 120 160 200 300 400 500'), 'ms', [1]], ['gdep', 230, 327, 'DEPTH', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -20 -16 -12 -9 -6 -3'), 'dB', seq(0, 6, 1)], ['gthr', 230, 405, 'THRESHOLD', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 7, 1)],
    ['slpf', 315, 171, 'S/C  LPF', w15('160 224 315 450 630 900 1.25 1.8 2.5 3.55 5 7.1 10 14 20'), 'kHz', seq(3, 12, 1), 'Hz'], ['shpf', 315, 248, 'S/C  HPF', w15('22 28 40 56 80 112 160 224 315 450 630 900 1.25 1.8 2.5'), 'kHz', seq(0, 10, 1), 'Hz'],
    ['catt', 402, 171, 'ATTACK', w15('0.3 0.6 0.9 1.4 2 2.6 3.2 3.8 4.4 5 9.5 18 35 60 100'), 'ms', [5]], ['crel', 402, 248, 'RELEASE', w15('5 15 25 35 45 55 80 120 160 200 300 400 500 700 900'), 'ms', seq(0, 5, 1)], ['cgain', 402, 327, 'GAIN', w15('0 1 2 3 4 6 8 10 12 14 16 18 20 22 24'), 'dB', seq(0, 4, 1)], ['cthr', 402, 405, 'THRESHOLD', w15('-52 -48 -44 -40 -36 -33 -30 -27 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 5, 1)], ['ratio', 315, 405, 'RATIO', w15('1 1.2 1.4 1.7 2 2.6 3.2 3.8 4.4 5 6.5 8 10 15 20'), '', seq(0, 7, 1)],
    ['hf', 488, 171, 'HF', DB, 'dB', seq(0, 8, 1)], ['hffreq', 571, 171, 'FREQ', w15('0.8 1 1.25 1.6 2 2.5 3.15 4 5 6.3 8 10 12.5 16 20'), '', [11], 'kHz'], ['himid', 488, 248, 'HI MID', DB, 'dB', seq(0, 10, 1)], ['himidfreq', 571, 248, 'FREQ', FM, 'kHz', [9], 'Hz'], ['himidq', 655, 248, 'Q', Q, '', seq(3, 9, 1)],
    ['lomid', 488, 327, 'LO MID', DB, 'dB', seq(0, 10, 1)], ['lomidfreq', 571, 327, 'FREQ', FM, 'kHz', [6], 'Hz'], ['lomidq', 655, 327, 'Q', Q, '', seq(3, 9, 1)], ['lf', 488, 405, 'LF', DB, 'dB', seq(0, 8, 1)], ['lffreq', 571, 405, 'FREQ', w15('22 25 31.5 40 50 63 80 100 125 160 200 250 315 400 500'), '', [9], 'Hz'],
    ['delay', 742, 248, 'DELAY', w15('0 80 160 240 320 400 10 20 40 60 100 200 300 400 500'), 'ms', seq(0, 4, 1), 'Smp'], ['pan', 742, 327, 'PAN', ['L', '', '', '', '', '', '', 'C', '', '', '', '', '', '', 'R'], '', [9]],
  ];
  const tiles = N0 ? [0, BW - 445, BW] : [0, BW];
  for (let ti = 0; ti < tiles.length - 1; ti++) u.print(tiles[ti], 0, tiles[ti + 1], PL, NAVY, (g, L) => {
    const s = L.s, x = L.X, y = L.Y, t = (a, px, py, z = 2.6, al, c = INK) => L.t(a, X(px), Y(py), z, c, al), bx = (a, c, d, e, col, r = 2.4) => L.area(X(a), Y(c), X(d), Y(e), col, r), ln = (a, c, d, e, r = 3, w = .8, col = '#c9ccd0') => { L.path(X(a), Y(c), X(d), Y(e), r); g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); };
    { const q = g.createLinearGradient(0, 0, 0, y(PL)); q.addColorStop(0, '#2c364c'); q.addColorStop(.45, '#3a4661'); q.addColorStop(1, '#47567a'); g.fillStyle = q; g.fillRect(0, 0, x(BW) + 9, y(PL)); }
    const groove = (a, c, d, e) => { L.path(a, c, d, e, 5); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = .5 * s; g.stroke(); L.path(a + .5, c + .5, d + .5, e + .5, 5); g.strokeStyle = 'rgba(160,180,230,.22)'; g.stroke(); };
    groove(X(97), Y(43), X(1107), Y(541)); groove(6, Y(556), X(1107), Y(1159));
    if (M.tray) { const [a, c] = M.tray, q = g.createLinearGradient(0, y(4), 0, y(219)); q.addColorStop(0, '#1b2130'); q.addColorStop(.12, '#2f394f'); q.addColorStop(1, '#3a4661'); L.area(a, 4, c, 219, 'rgba(0,0,0,.6)', 7); L.path(a + .9, 4.9, c - .4, 218.4, 6.4); g.fillStyle = q; g.fill(); }
    /* sections */
    if (ti == tiles.length - 2) {
      const poly = (pts, r, col) => { g.beginPath(); const n = pts.length; pts.forEach((p, i) => { const a = pts[(i + n - 1) % n], m = [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2], z = pts[(i + 1) % n], e = [(z[0] + p[0]) / 2, (z[1] + p[1]) / 2]; if (!i) g.moveTo(x(X(m[0])), y(Y(m[1]))); g.arcTo(x(X(p[0])), y(Y(p[1])), x(X(e[0])), y(Y(e[1])), r * s); }); g.closePath(); g.fillStyle = col; g.fill(); };
      const sec = (a, c, col, name) => { bx(a, 101, c, 485, FRAME); bx(a + 4, 121, c - 4, 481, col, .8); t(name, (a + c) / 2, 111, 3); };
      sec(102, 183, '#7497a6', 'IN'); sec(447, 695, '#a23c50', 'EQUALISER'); sec(701, 782, '#857536', 'OUT');
      const GR = '#578455'; poly([[189, 101], [354, 101], [354, 334], [267, 334], [267, 485], [189, 485]], 3.4, FRAME); poly([[193, 121], [350, 121], [350, 330], [263, 330], [263, 481], [193, 481]], 2, GR); poly([[361, 101], [441, 101], [441, 485], [275, 485], [275, 342], [361, 342]], 3.4, FRAME); poly([[365, 121], [437, 121], [437, 481], [279, 481], [279, 346], [365, 346]], 2, GR); t('GATE', 271, 111, 3); t('COMP', 401, 111, 3);
      for (const [py, to] of [[171, 571], [248, 655], [327, 655], [405, 571]]) L.wire([[X(488), Y(py)], [X(to), Y(py)]], 1.5, '#0b0b0c');
      for (const [, px, py, n, sc, un, , u0] of KN) {
        t(n, px, py - 41, 2.6); sc.forEach((a, i) => { const q = (i - 7) * .347, w = a.length * .56; L.t(a, X(px) + Math.sin(q) * (13.4 + w), Y(py) - Math.cos(q) * 13.6 + .1, 1.45, INK); }); if (un) t(un, px + 27, py - 32, 1.6); if (u0) t(u0, px - 30, py + 25, 1.6, 'right');
        if (n == 'Q') for (const [a, c, d] of [[-20, 32, 5], [20, 32, 5], [0, -36, 2.4]]) { g.strokeStyle = INK; g.lineWidth = .3 * s; g.beginPath(); g.moveTo(x(X(px + a - d)), y(Y(py + c + 3))); g.quadraticCurveTo(x(X(px + a - 1)), y(Y(py + c + 3)), x(X(px + a)), y(Y(py + c))); g.quadraticCurveTo(x(X(px + a + 1)), y(Y(py + c + 3)), x(X(px + a + d)), y(Y(py + c + 3))); g.stroke(); }
      }
      for (const [py, f] of [[130, 1], [207, -1]]) L.wire(f > 0 ? [[X(328), Y(py - 2)], [X(335), Y(py - 2)], [X(339), Y(py + 2)]] : [[X(328), Y(py + 2)], [X(332), Y(py - 2)], [X(339), Y(py - 2)]], .5, INK);
      t('MIN', 119, 358, 1.5); t('MAX', 167, 358, 1.5); t('L/MONO', 124, 205, 2.4); t('R', 163, 205, 2.4);
      const SC = ['0dBfs', '-3', '-6', '-9', '-12', '-24', '-36', '-54'], scale = (px, y0) => SC.forEach((a, i) => t(a, px, y0 + 8.76 * i, 2)); scale(142.5, 134.5); scale(845, 117); scale(945, 117); scale(986, 117);
      [['OPEN', 301], ['HOLD', 310], ['SHUT', 321]].forEach(([a, py]) => t(a, 309, py, 2, 'left')); ['1dB', '3', '5', '10', '15dB'].forEach((a, i) => t(a, 361, 440 + 8.76 * i, 2, 'left'));
      /* top right corner */
      t('12V', 850, 82, 1.9); L.dot(X(849), Y(70), 1, INK); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; L.wire([[X(849) + Math.cos(q) * 1.6, Y(70) + Math.sin(q) * 1.6], [X(849) + Math.cos(q) * 2.7, Y(70) + Math.sin(q) * 2.7]], .4, INK); }
      t('USB', 945, 87, 2.4); t('POWER', 1064, 91, 2.4); t('MONITOR', 843, 192, 2.4); t('L', 924, 192, 2.4); t('R', 965, 192, 2.4); t('MONO', 1007, 192, 2.4); t('MON LEVEL', 1064, 192, 2.4); t('SIP', 1031, 117, 1.7); t('PFL', 1055, 117, 1.7); t('AFL', 1079, 117, 1.7); t('MIN', 1041, 178, 1.4); t('MAX', 1086, 178, 1.4); L.dot(X(1064), Y(125), .7, INK);
      t('SCROLL', 1077, 260, 2.4); t('ADJUST ▼', 1077, 322, 2.4);
      bx(788, 381, 1101, 485, FRAME); bx(792, 385, 1097, 481, '#38498c', 1); for (const px of [945, 988, 1031, 1074]) t('TAP', px, 473, 2.2);
      /* fader follow */
      ln(102, 492, 714, 526); ln(727, 492, 908, 526); ln(921, 492, 1101, 526); L.wire([[X(462), Y(504)], [X(898), Y(504)]], .6, '#c9ccd0'); L.area(X(714.4), Y(497), X(726.6), Y(511), '#3a4661', 1); g.strokeStyle = INK; g.lineWidth = .45 * s; for (const d of [-2.2, 2.2]) { g.beginPath(); g.arc(x(X(720.5 + d)), y(Y(504)), 1.6 * s, 0, 7); g.stroke(); }
      seq(1, 14, 1).forEach((n, i) => t('MIX ' + n, 129 + 43.1 * i, 517.6, 2.1)); [752, 795, 838, 881].forEach((p, i) => t('MTX ' + (i + 1), p, 517.6, 2.1)); [945, 988, 1031, 1074].forEach((p, i) => t('FX ' + (i + 1), p, 517.6, 2.1)); t('FADER FOLLOW', 607, 535, 2.2); L.wire([[X(100), Y(530)], [X(103), Y(535)], [X(564), Y(535)]], .6, '#c9ccd0'); L.wire([[X(646), Y(535)], [X(1099), Y(535)], [X(1102), Y(530)]], .6, '#c9ccd0');
      /* right columns */
      t('TRIM', 933, 576, 2.3); ln(1047, 574, 1101, 618, 2, 1.4); ln(913, 640, 966, 714, 2, 1.4); bx(988, 641, 1103, 713, GREY); bx(988, 720, 1103, 1155, GREY, .3); bx(913, 734, 967, 896, GREY); bx(913, 925, 967, 1155, GREY); t('FADERS', 940, 943, 2.7); t('GEQ', 940, 1082, 1.6); L.wire([[X(929), Y(1083)], [X(922), Y(1083)], [X(918), Y(1087)], [X(918), Y(1140)]], .5, INK); L.wire([[X(951), Y(1083)], [X(958), Y(1083)], [X(962), Y(1087)], [X(962), Y(1140)]], .5, INK); t('HOLD TO BYPASS', 940, 1148, 1.7);
      t('L & R', 1016, 1147, 2.7); t('MONO/SEL', 1074, 1147, 2.7);
    }
    /* strips */
    const FS = [['10', 883], ['5', 907], ['0', 930], ['5', 953], ['10', 976], ['15', 999], ['20', 1021], ['25', 1045], ['30', 1068], ['40', 1080], ['60', 1091], ['∞', 1102]], fs = (cx, wide) => FS.forEach(([a, py]) => { L.area(cx + 2.8, Y(py) - .25, cx + 6.4, Y(py) + .25, INK, 0); if (wide) L.area(cx - 9.6, Y(py) - .2, cx - 2.6, Y(py) + .2, INK, 0); L.t(a, cx + 7, Y(py), a == '∞' ? 3 : 2.2, INK, 'left'); });
    const LO = w15('31 40 50 63 80 100 125 160 200 250 315 400 500 630'), HI = w15('800Hz 1k 1k25 1k6 2k 2k5 3k15 4k 5k 6k3 8k 10k 12k 16k');
    sx.forEach((cx, i) => {
      L.area(cx - 12.44, Y(567), cx + 12.44, Y(1155), i % 2 ? '#43516f' : GREY, .2); fs(cx);
      ['0dB', '-12', '-24', 'SIG'].forEach((a, j) => L.t(a, cx + 5.6, Y(632 + 8.8 * j), 1.7, INK, 'left')); ['1', '5', '10'].forEach((a, j) => L.t(a, cx - 1.9, Y(641 + 8.8 * j), 1.7, INK)); L.t(i + 1, cx, Y(1147), 2.7, INK);
      if (i >= N0 || model == 'exp3' && i > 1) [['12', 883], ['6', 938], ['0', 992], ['6', 1047], ['12', 1102]].forEach(([a, py]) => { L.t(a, cx - 9.6, Y(py), 1.5, INK); L.area(cx - 7.4, Y(py) - .15, cx - 2.6, Y(py) + .15, INK, 0); });
      if (i >= N0) { const n = i - N0; L.area(cx - 11.4, Y(861) - 1.35, cx - 3.4, Y(861) + 1.35, '#f4f6f6', .3); L.t(LO[n] + 'Hz', cx - 7.4, Y(861), 1.35, n % 2 ? '#27407f' : '#7d8084'); L.t(HI[n], cx - 7.4, Y(869), 1.35, INK); }
    });
    for (const p of [1016, 1074]) fs(X(p), 1);
  }, 8);

  /* ---- keys, knobs, lights ---- */
  const face = pl('#1b1716'), rim = c => c ? glow(c) : pl('#aeb1b3'), hole = pl('#060606'), flat = l => l.map(q => ({ ...q, flat: 1 })), P1 = { press: 1, zoom: 6 }, K = { turn: 1, press: 0, zoom: 6 };
  const key = (w, h, c, r = 1.2, e = 2.2) => flat([S(b.rbox(w + e, h + e, .7, r + .7, hole, .1)), S(b.rbox(w, h, 2.1, r, rim(c), .3)), S(b.rbox(w - 1.8, h - 1.8, 3, r * .7, c ? pl(c, .13) : face, .3))]);
  const round = c => flat([S(b.cyl(7.5, .7, hole)), S(b.cyl(5.6, 2.1, rim(c), 5.3)), S(b.cyl(4.7, 3, c ? pl(c, .13) : face, 4.5))]);
  const words = (list, z = 4.2) => { const xs = list.map(q => q[1]), ys = list.map(q => q[2]), x0 = Math.min(...xs) - 9, x1 = Math.max(...xs) + 9, y0 = Math.min(...ys) - 5, y1 = Math.max(...ys) + 5, w = x1 - x0, h = y1 - y0, s = Math.min(10, 4096 / w, 4096 / h), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [a, x, y, q = 2.2, c = '#d9dcde'] of list) { g.fillStyle = c; g.font = `600 ${q * 1.32 * s}px ${FONT}`; const L = String(a).split('\n'); L.forEach((t, i) => g.fillText(t, (x - x0) * s, (y - y0 + (i - (L.length - 1) / 2) * q * 1.12) * s)); } }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; u.put(m, (x0 + x1) / 2, (y0 + y1) / 2, z); };
  const W = [], C = (id, px, py, a, c, w = 13.2, h = 8.3, z = 2.3, l) => { u.many(id, [[X(px), Y(py)]], l || key(w, h, c), P1); if (a) W.push([a, X(px), Y(py), z, c ? '#ffffff' : undefined]); };
  const knob = lit => [...b.collar(11.35, lit, AMB, '#8f9294', 15, .347), ...b.cap(6.6, 5.8, 14, null, '#26282a')], plain = (r, h) => b.cap(r, r * .9, h, null, '#26282a');
  for (const [id, px, py, , , , lit] of KN) u.many(id, [[X(px), Y(py)]], knob(lit), K);
  const bars = (id, xs, y0, lits, pitch = 8.76, n = 8, w = 5.2, c = () => '#b8ff2a') => xs.forEach((px, i) => { const h = pitch * .4377 * n, s = 14, map = tex((w) * s, h * s, (g, W, H) => { g.fillStyle = '#3a3c3e'; g.fillRect(0, 0, W, H); for (let j = 0; j < n; j++) { g.fillStyle = lits[i] && j >= n - lits[i] ? c(j) : '#7d8082'; g.beginPath(); g.ellipse(W / 2, (j + .5) * H / n, W * .4, H / n * .25, 0, 0, 7); g.fill(); } }); u.many(id, [[X(px), Y(y0 + pitch * (n - 1) / 2)]], [S(b.rbox(w + .5, h + .5, 1.2, .4, hole, .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); });
  bars('inmeter', [121.6, 163], 134.5, [7, 6]); bars('monmeter', [824, 865], 117, [3, 6]); bars('mainmeter', [924, 965, 1007], 117, [3, 6, 0]); bars('grmeter', [351], 440, [0], 8.76, 5);
  { const map = tex(70, 170, (g, W, H) => { g.fillStyle = '#3a3c3e'; g.fillRect(0, 0, W, H); g.fillStyle = '#b8ff2a'; g.beginPath(); g.ellipse(35, 24, 27, 11, 0, 0, 7); g.fill(); g.fillStyle = '#7d8082'; g.beginPath(); g.ellipse(35, 74, 27, 11, 0, 0, 7); g.fill(); g.fillStyle = '#a9acae'; g.fillRect(10, 104, 50, 50); g.strokeStyle = '#111'; g.lineWidth = 7; g.beginPath(); g.moveTo(18, 112); g.lineTo(52, 146); g.moveTo(52, 112); g.lineTo(18, 146); g.stroke(); }); u.many('gled', [[X(299), Y(311.5)]], [S(b.rbox(5.5, 12.9, 1.2, .4, hole, .1)), { geo: new T.PlaneGeometry(5 * U, 12.4 * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); }
  C('p48', 142, 227, '48V', RED, 13, 8.3, 2.4, key(13, 8.3, RED, 1.2, 3.2)); C('phase', 142, 265, 'Ø', null, 13, 8.3, 2.8, key(13, 8.3, null, 1.2, 3.2));
  for (const [id, px, a, c] of [['hpfkey', 142, 'HPF', '#5aaaff'], ['gatekey', 228, 'GATE', '#c8ff4a'], ['compkey', 314, 'COMP', '#c8ff4a'], ['eqkey', 488, 'EQ', RED], ['fxkey', 828, 'FX', null]]) C(id, px, 457, a, c, 0, 0, a.length > 3 ? 2.1 : 2.6, round(c));
  C('lr', 741, 417, 'LR', LIT, 13, 8.3, 2.7, key(13, 8.3, LIT, 1.2, 3.2)); W.at(-1)[4] = '#ffffff'; C('mono', 741, 457, 'MONO', null, 13, 8.3, 2.4, key(13, 8.3, null, 1.2, 3.2));
  /* fader follow, tap, touch screen */
  const small = flat([S(b.rbox(8, 5.7, 1.8, .8, rim(), .3)), S(b.rbox(6.5, 4.2, 2.7, .6, face, .3))]), at = (xs, py) => xs.map(p => [X(p), Y(py)]);
  u.many('mixkeys', at(seq(129, 14, 43.1), 504), small, P1); u.many('mtxkeys', at([752, 795, 838, 881], 504), small, P1); u.many('fxkeys', at([945, 988, 1031, 1074], 504), small, P1); u.many('tap', at([945, 988, 1031, 1074], 457), key(8, 6, null, .8, 3.6), P1);
  u.many('fxenc', at([833, 888, 943, 999], 413), plain(6.4, 14), K); u.many('monlevel', [[X(1064), Y(154)]], knob(seq(0, 8, 1)), K); u.led('sololed', [[X(1041.5), Y(117)]], RED, 1, 1); u.led('sololed', [[X(1066), Y(117)]], AMB, 1, 1); u.led('sololed', [[X(1089.5), Y(117)]], '#7d8082', 0, 1);
  u.many('tscreen', [[X(916), Y(290)]], [S(b.rbox(108.7, 73.5, 1, 4.6, pl('#3f4143'), .4))], { press: 0, zoom: 6 });
  const scr = k.screen(97.9 * U, 57.5 * U, 1455, (g, w, h, q) => { g.setTransform(w / SI.W, 0, 0, h / SI.H, 0, 0); SI.draw(g, q.id || 'menu/main', q.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'tscreen'; u.put(scr, X(917.5), Y(295.5), 2);
  C('menu', 1077, 237, 'MENU', null, 12.6, 8); C('apply', 1077, 344, 'APPLY', null, 12.6, 8, 2.2); u.many('scroll', [[X(1077), Y(290)]], plain(8.8, 15), K);
  const bnc = [S(b.cyl(8, 1.4, CHROME, 7.6)), S(b.ring(6.2, 4.3, 13, CHROME)), S(b.cyl(4.3, 5, pl('#2a2c2e'))), S(b.cyl(1.2, 9, CHROME)), S(b.box(15, 2, 2, CHROME), 8)];
  u.many('lamp', [[X(824), Y(70)], ...(M.lamp2 ? [M.lamp2] : [])], bnc, { zoom: 5 }); u.many('usb', [[X(944), Y(71)]], [S(b.rbox(13.6, 5.6, .5, .4, hole, .1)), S(b.box(11.5, 2.4, .9, pl('#f4f6f6')), .3, 0, 1)], { zoom: 5 });
  { const ic = tex(128, 128, g => { g.strokeStyle = '#3dff6a'; g.lineWidth = 12; g.beginPath(); g.arc(64, 68, 34, -Math.PI * .32, Math.PI * 1.32); g.moveTo(64, 20); g.lineTo(64, 66); g.stroke(); }); u.many('power', [[X(1064), Y(69)]], [S(b.cyl(5.4, 1.2, hole)), S(b.cyl(4.9, 3.6, metal('#d6dada', .35, .6), 4.5)), { geo: new T.PlaneGeometry(6.4 * U, 6.4 * U).translate(0, 0, 4.4 * U), mat: new T.MeshBasicMaterial({ map: ic, transparent: true, depthWrite: false, toneMapped: false }), ink: 1 }], P1); }

  /* ---- strips ---- */
  const ST = (id, py, l, o = P1) => u.many(id, sx.map(x => [x, Y(py)]), l, o), sq = c => key(12.9, 12.9, c, 1.6), oval = (w, h) => key(w, h, null, h * .46, 2.4);
  ST('enc', 596, knob(seq(0, 8, 1)), K); ST('on', 693, sq(GRN)); ST('sel', 741, oval(15.8, 10.3)); ST('solo', 776, key(17, 10.3));
  const lights = (id, w, h, dx, y0, draw) => { const map = tex(w * 16, h * 16, draw); u.many(id, sx.map(x => [x + dx, Y(y0)]), [S(b.rbox(w + .4, h + .4, 1.2, .3, hole, .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 4 }); }, row = n => (g, w, h) => { g.fillStyle = '#303234'; g.fillRect(0, 0, w, h); for (let i = 0; i < n[0]; i++) { g.fillStyle = i >= n[1] ? '#b8ff2a' : '#8d9092'; g.beginPath(); g.ellipse(w / 2, (i + .5) * h / n[0], w * .42, h / n[0] * .26, 0, 0, 7); g.fill(); } };
  lights('gateled', 4.3, 4.3, -8.2, 629, (g, w, h) => { g.fillStyle = '#d9dcde'; g.fillRect(4, 4, w - 8, h - 8); g.strokeStyle = '#111'; g.lineWidth = 6; g.beginPath(); g.moveTo(14, 14); g.lineTo(w - 14, h - 14); g.moveTo(w - 14, 14); g.lineTo(14, h - 14); g.stroke(); }); lights('grled', 4.2, 11.6, -7.6, 649.8, row([3, 9])); lights('meter', 4.2, 15.4, 3, 645.2, row([4, 2]));
  words([...sx.flatMap(x => [['ON', x, Y(693), 2.6, '#ffffff'], ['SEL', x, Y(741), 2.5], ['SOLO', x, Y(776), 2.5]])]);
  const cap = () => { const pr = [[-10.8, 3], [-10.8, 13], [-9, 13.4], [-3.6, 10.4], [-.6, 9.6], [.6, 9.6], [3.6, 10.4], [9, 13.4], [10.8, 13], [10.8, 3]], o = b.extrude(b.shape(pr), 13.2, pl('#3a3d40'), .8); o.geometry.translate(0, 0, -6.6 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); const l = (y, z, c, h = .8) => ({ ...S(b.box(12.6, h, .25, pl(c)), z, 0, y), flat: 1 }); return [S(o), l(0, 9.6, '#f2f4f4'), ...[3, 5, 7, -3, -5, -7].map(y => l(y, 10.1 + (Math.abs(y) - 3) * .55, '#6d7072', .5)), S(b.box(1.6, 8, 3.2, black))]; };
  const fx = [...sx, X(1016), X(1074)], slot = [S(b.rbox(3.2, 112, .3, 1.3, pl('#040404'), .05)), { ...S(b.rbox(1.1, 110, .1, .4, pl('#5a4a42'), .02), .9, 1), ink: 1 }];
  u.many(null, fx.map(x => [x, Y(991)]), slot, { z: 1.1 }); u.screws(fx.flatMap(x => [[x, Y(851)], [x, Y(1131)]]), 2.8, '#2c2e30');
  const F0 = { press: 0, zoom: 6 }; ST('fader', 930, cap(), F0); u.many('lrfader', [[X(1016), Y(930)]], cap(), F0); u.many('monofader', [[X(1074), Y(930)]], cap(), F0);
  /* ---- right columns ---- */
  [['GAIN', 934, LIT], ['FILT', 976], ['PAN', 1018]].forEach(([a, p, c]) => C('encmode', p, 596, a, c)); C('alt', 1075, 596, 'ALT', null, 13.2, 8.3, 2.5); C('clr', 940, 663, 'CLR'); C('soloclr', 940, 692, 'SOLO\nCLR', null, 13.2, 8.3, 2);
  C('cuelist', 1018, 664, 'CUE\nLIST', LIT, 13.2, 8.6, 2.2); C('store', 1075, 664, 'STORE', null, 13.2, 8.6, 2.2); C('next', 1018, 693, 'NEXT', null, 13.2, 8.6); C('recall', 1075, 693, 'RECALL', null, 13.2, 8.6, 2);
  C('mutesetup', 940, 761, 'SETUP', null, 12.6, 8.3, 2.2); [793, 819, 845, 871].forEach((y, i) => C('mutegrp', 940, y, i + 1, null, 7.2, 6, 2.3)); ['A', 'B', 'C', 'D'].forEach((a, i) => C('layers', 940, [968, 1000, 1033, 1066][i], a, i ? null : LIT, 12.6, 8.3, 2.9)); C('geq', 940, 1099, 'GEQ\nHI', null, 12.6, 8.3, 2); C('geq', 940, 1131, 'GEQ\nLO', null, 12.6, 8.3, 2);
  for (const p of [1016, 1074]) { C('mon', p, 740, 'ON', GRN, 0, 0, 2.6, sq(GRN)); C('msel', p, 776, 'SEL', null, 0, 0, 2.5, oval(15.8, 10.3)); } words(W);

  /* ================= rear =================  x from the left as seen from behind */
  const R = p => BW - (1905 - p) * .2452, vg = k.group(scene, 0, 142 * U, zF(-7)); vg.rotation.x = Math.atan2(14, 24);
  const rv = b.panel(vg, 'right', BW, 27.8, 1, 0, 0, -.3), ru = b.panel(scene, 'right', BW, 77, 1, 0, 91.5, zF(-14) / U), rl = b.panel(scene, 'right', BW, 46.5, 1, 0, 27.75, zF(-18) / U), yu = p => (p - 212) * .2452, yl = p => (p - 537) * .2452;
  const sp = BW < 500 ? [131, 708, 1285, 1862].map(R) : seq(R(1862) - Math.round((BW - 20) / 154) * 154.6, Math.round((BW - 20) / 154) + 1, 154.6).filter(x => x > 5);
  const vents = []; for (let x = 6, i = 0; x < BW - 4; x += 2.58, i++) { const r = i % 2; if (!r && sp.some(q => Math.abs(q - x) < 7)) continue; vents.push([x, r ? 20.4 : 10.8]); } rv.many(null, vents, [{ ...S(b.rbox(3.1, 8.2, .2, 1.4, pl('#050607'), .05)), flat: 1 }], { z: .1 }); rv.screws(sp.map(x => [x, 5]), 3.2, '#1a1b1d');
  const MI = seq(R(218), 16, 25.5), EX = M.ins ? seq(MI[0] - M.ins[0], M.ins[2], -M.ins[1]) : [], IN = [...MI].reverse().concat(EX), WH = '#eef0f2', prt = (p, h, f) => { const n = BW > 480 ? 2 : 1; for (let i = 0; i < n; i++) p.print(BW * i / n, 0, BW * (i + 1) / n, h, NAVY, f, 9); };
  prt(ru, 77, (g, L) => {
    const fr = (a, c) => { L.path(a, yu(215), c, yu(360), .3); g.strokeStyle = WH; g.lineWidth = .5 * L.s; g.stroke(); }; fr(R(165), R(1828)); if (EX.length) fr(EX.at(-1) - 13, EX[0] + 13);
    L.area(R(165), yu(364), R(1828), yu(511), WH, .3);
    IN.forEach((x, i) => { L.wire([[x - 12.75, yu(215)], [x - 12.75, yu(360)]], .3, WH); L.t('MIC\nLINE', x - 9.2, yu(225), 1.9, WH); L.area(x + 6.6, yu(220), x + 12, yu(243), WH, .2); L.t(i + 1, x + 9.3, yu(232), 2.6, NAVY); L.t('48V', x - 5.2, yu(354), 1.8, WH); });
    MI.forEach((x, i) => { L.area(x + 6.6, yu(383), x + 12, yu(405), '#5673ae', .2); L.t(16 - i, x + 9.3, yu(394), 2.6, '#ffffff'); }); L.t('MIX R', MI[0] - 8, yu(392), 2, NAVY); L.t('MIX L', MI[1] - 8, yu(392), 2, NAVY); L.area(R(993), yu(364), R(1076), yu(382), '#5673ae', 1.4); L.t('OUTPUTS', R(1034), yu(373), 2.1, '#ffffff'); L.wire([[R(218), yu(379)], [R(218), yu(374)], [R(985), yu(374)]], .3, '#5673ae'); L.wire([[R(1084), yu(374)], [R(1775), yu(374)], [R(1775), yu(379)]], .3, '#5673ae');
  });
  prt(rl, 46.5, (g, L) => { const t = (a, x, y, z = 2, al) => L.t(a, R(x), yl(y), z, WH, al), w = (a, c, y) => L.wire([[R(a), yl(y)], [R(c), yl(y)]], .3, WH);
    t('HiQnet', 697, 600, 2.4); t('DATA', 671, 619, 1.9); t('LINK', 719, 619, 1.9); t('OUT', 798, 560); t('IN', 902, 560); t('AES', 850, 551); w(800, 833, 551); w(868, 902, 551); t('LOCK', 876, 688, 1.9, 'left'); ['4', '3', '2', '1'].forEach((a, i) => t(a, 1006 + 104 * i, 618, 2.1)); t('LINE', 1161, 608); w(1006, 1145, 608); w(1177, 1318, 608); t('WORD\nCLOCK', 1420, 604, 1.9); t('IN', 1493, 616); t('MIDI', 1576, 616); t('OUT', 1665, 616); t('MAINS INPUT 300W\n90-240 VAC~ 50-60Hz', 1777, 538, 1.6); });
  const rs = (p, id, xy, l, o) => p.many(id, xy, l, { zoom: 5, ...o }), xs2 = (p, xy) => p.screws(xy.flatMap(([x, y]) => [[x - 10.6, y - 9.6], [x + 10.6, y + 9.6]]), 2.5, '#17181a');
  const im = IN.map(x => [x, yu(300)]), om = [...MI].reverse().map(x => [x, yu(452)]); rs(ru, 'micin', im, b.xlrF({ latchC: '#e6e8e8' })); ru.led('micin', im.map(([x]) => [x - 9.8, yu(350)]), RED, 1, 1.2); rs(ru, 'lineout', om, b.xlrM()); xs2(ru, [...im, ...om]); ru.screws([[R(116), yu(393)], [R(1880), yu(393)]].filter(q => q[0] > 3 && !EX.some(x => Math.abs(x - q[0]) < 14)), 3.2, '#1a1b1d');
  rs(rl, 'hiqnet', [[R(697), yl(657)]], b.rj45()); rs(rl, 'aesout', [[R(800), yl(632)]], b.xlrM()); rs(rl, 'aesin', [[R(904), yl(632)]], b.xlrF({ latchC: '#e6e8e8' })); xs2(rl, [[R(800), yl(632)], [R(904), yl(632)]]); rl.led('aesin', [[R(865), yl(683)]], '#3dff6a', 1, 1.2);
  rs(rl, 'line', [1319, 1216, 1112, 1008].map(x => [R(x), yl(657)]), b.trs()); rs(rl, 'wclk', [[R(1425), yl(657)]], bnc); rs(rl, 'midi', [[R(1524), yl(642)], [R(1628), yl(642)]], b.din5());
  rs(rl, 'mains', [[R(1777.5), yl(635)]], [S(b.rbox(28.2, 37.8, 1.6, 1, pl('#0c0d0e'), .3))]); rs(rl, 'mains', [[R(1776), yl(668)]], b.iec().map(l => { l.geo.scale(.82, .82, 1).translate(0, 0, 1.6 * U); return l; })); rs(rl, 'mainsw', [[R(1783), yl(598)]], b.rocker(8.4, 14.4, { rot: 1 }).map(l => { l.geo.translate(0, 0, 1.4 * U); return l; }), P1);
  rs(rl, 'optslot', [[M.opt + 59, yl(639.5)]], [S(b.rbox(118.2, 40.4, 1.2, 1.4, pl(DEEP), .3)), S(b.rbox(117.2, 39.4, 1.7, 1, pl('#4a5979'), .3))]); rl.screws([[M.opt + 5.4, yl(642)], [M.opt + 112, yl(642)]], 3.2, '#1a1b1d'); rl.screws([[R(118), yl(546)], [R(705), yl(546)], [R(1291), yl(546)], [R(1878), yl(546)]].map(([x, y]) => [Math.max(6, x), y]), 3.1, '#1a1b1d');
}

const V = id => { const { BW } = MODEL[id], at = (px, y, h = 0) => { const Yp = (y - 28) * .4377; return [(BW / 2 - (1118 - px) * .4312) * U, (154 - Yp * Math.sin(TILT) + h) * U, (Yp * Math.cos(TILT) - FC) * U]; }, q = BW / 858; return {
  all: { n: 'Overview', az: -20, el: 48, d: 8 + 6.5 * q, t: [0, .7, 0] }, top: { n: 'From above', az: 0, el: 78, d: 7.6 + 5.6 * q, t: [0, .8, 0] },
  strip: { n: 'Channel strips', az: 0, el: 70, d: 5.2, t: at(330, 800) }, sect: { n: 'Colored sections', az: 0, el: 74, d: 6, t: at(430, 300) }, touch: { n: 'Touch screen', az: 0, el: 74, d: 4.6, t: at(945, 290) }, keys: { n: 'Keys and main faders', az: 0, el: 74, d: 5.4, t: at(990, 850) },
  rear: { n: 'Rear', az: 180, el: 12, d: 5.4 + 8 * q, t: [0, .8, 0] }, sockets: { n: 'Rear sockets', az: 180, el: 12, d: 6, t: [(445 / 2 - BW / 2) * U, .75, zF(-18)] }, front: { n: 'Front', az: 0, el: 12, d: 6 + 7 * q, t: [0, .7, 0] }, side: { n: 'Side', az: 90, el: 8, d: 8.5, t: [0, .8, 0] },
}; };
const MAN = { url: MANUAL.url, name: 'Official Si Expression user manual (PDF)', date: MANUAL.date, page: p => MANUAL.url + '#page=' + p, label: p => 'page ' + p };
const SRC = [{ n: 'Si Expression brochure: sizes, weight, and pictures of the panel and the rear', url: BROCHURE }, { n: 'Si Expression user manual, pages 12 and 13: names of all parts', url: MANUAL.url + '#page=12' }];
const over = (id, n, f, inp, w, kg, x = '') => ({ title: 'Soundcraft Si Expression ' + n, intro: `Every key, knob, screen and connector of the Si Expression ${n} digital mixer, explained from the manual. It has ${f} channel faders and ${inp} microphone inputs. Size ${w} x 520 x 168 mm, ${kg} kg.${x}`, manual: MAN, sources: SRC, views: V(id) });
Guide({
  title: 'Soundcraft Si Expression 1, 2 and 3', maker: 'Soundcraft', example: 'phantom power', intro: '', manual: MAN, sources: SRC,
  models: [{ id: 'exp1', n: 'Si Expression 1', over: over('exp1', 1, 14, 16, 482, 11.8, ' Without the rack ears it is 445 mm wide.') }, { id: 'exp2', n: 'Si Expression 2', over: over('exp2', 2, 22, 24, 716, 15.5) }, { id: 'exp3', n: 'Si Expression 3', over: over('exp3', 3, 30, 32, 928, 19.2) }],
  dist: 14, center: [0, .7, 0], floor: 0, views: V('exp1'),
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any key, knob, fader or socket to read what it does. New to this mixer? Start with the channel strips, then the fader layer keys and the mix keys.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The lights show an example, not a real sound.', 'The shape of the sides and of the handle openings of the Si Expression 2 and 3 is worked out from photos and can differ by a few millimeters.', 'The headphone socket is not on the model, because no picture shows it.', 'The small texts on the rear, such as warnings and approval marks, are left out.'],
  modelNote: 'Sizes come from the brochure. The positions are measured in the flat pictures of Soundcraft, the numbers around the knobs come from the manual. The logos are left out.',
});
}
