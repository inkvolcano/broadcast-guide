/* Soundcraft Si Impact: 3D model and the Guide() call. Content is in content.js, the screens in ../soundcraft-si-expression/display.js and pages.js.
   Scale: U scene units per mm. All positions and sizes are read from the lines of Soundcraft's size drawing (scale 1:4), except the printed texts, which are measured in the flat pictures of the brochure.
   Panel: x from the left edge of the case, y along the panel from its rear edge. Rear: x from the left as seen from behind, h up from the lower edge of the rear wall. */
{
const U = 1 / 95, TILT = 10 * Math.PI / 180, CW = 750, PL = 500, FC = 246, TOP = 163.1;
const BODY = '#343943', PLATE = '#424955', INK = '#f2f4f4', LINE = '#c4c8cf', DARK = '#1b2024', LIT = '#ffffff', GRN = '#4dff9a', RED = '#ff4a4a', BLU = '#8a8aff', HOT = '#ff3a2a';
const zF = F => (F - FC) * U, CO = Math.cos(TILT), SI10 = Math.sin(TILT), at3 = (d, y) => [y * CO - d * SI10, TOP - y * SI10 - d * CO];   // d below the panel, y along it -> distance from the rear edge, height above the table

function build(k) {
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), black = pl('#0d0e0f');
  const seq = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i);

  /* ================= body ================= */
  const prof = pts => pts.map(([d, y]) => { const [F, H] = at3(d, y); return [-F, H]; });
  const slab = (pts, w, m, x) => { const o = b.extrude(b.shape(prof(pts)), w, m); o.rotation.y = Math.PI / 2; o.position.set(x * U, 0, -FC * U); scene.add(o); return o; };
  slab([[1.3, 17], [2.2, 12.2], [5.8, 5.8], [12, 2], [24.7, .3], [150.5, 22.6], [76.5, 449], [73.4, 454.9], [45.2, 495.1], [40.2, 499], [2.5, 499]], 710, pl(BODY), -355);
  for (const x of [-294, 294]) for (const y of [54, 420]) { const f = b.cyl(9.5, 11, black), [F, H] = at3(150.5 - (y - 22.6) * .1765, y); f.rotation.x = -Math.PI / 2; f.position.set(x * U, 0, zF(F)); f.position.y = 0; scene.add(f); void H; }
  /* side cheeks: 20 mm wide, rounded to the front, with a hand hollow in the lower edge */
  {
    const out = [[0, 20], [1, 9], [6, 3], [14, .5], [24.7, .3], [146, 21.9], [148.8, 24.6], [138.8, 66], [82.4, 59], [66, 64], [50.2, 89], [50.2, 172.8], [58.8, 189.9], [58.8, 268], [50.2, 285.1], [50.2, 486.9], [48, 495], [40.2, 500], [3.4, 500], [0, 494]];
    for (const s of [-1, 1]) {
      const g = new T.ExtrudeGeometry(b.shape(prof(out)), { depth: 16 * U, bevelEnabled: true, bevelThickness: 4 * U, bevelSize: 2.5 * U, bevelOffset: -2.5 * U, bevelSegments: 4, curveSegments: 1 }), a = g.attributes.position;
      for (let i = 0; i < a.count; i++) { const F = -a.getX(i) / U, H = a.getY(i) / U, y = F * CO + (TOP - H) * SI10, z = Math.max(0, a.getZ(i) / U), q = Math.max(0, Math.min(1, (y - 300) / 200)); a.setZ(i, z * (1 - .62 * q * q) * U); }
      if (s < 0) { g.scale(1, 1, -1); for (const n of ['position', 'uv']) { const r = g.attributes[n].array, z = g.attributes[n].itemSize; for (let i = 0; i < g.attributes[n].count; i += 3) for (let j = 0; j < z; j++) { const t = r[i * z + j]; r[i * z + j] = r[(i + 1) * z + j]; r[(i + 1) * z + j] = t; } } } g.computeVertexNormals();
      const o = k.mesh(g, pl('#2f343d')); o.rotation.y = Math.PI / 2; o.position.set(s * 355.4 * U, 0, -FC * U); scene.add(o);
    }
  }
  /* vent slots on the rounded rear edge: three rows, five groups */
  for (const [d, y, n, a] of [[4, 9, 8, 60], [9, 3.9, 7, 31.5], [18.4, 1.15, 8, 7.6]]) { const [F, H] = at3(d, y), v = k.group(scene, 0, H * U, zF(F)); v.rotation.x = a * Math.PI / 180 - 10 * Math.PI / 180 * 0; const p = b.panel(v, 'right', 710, 4, 1, 0, 0, -.15); p.many(null, seq(89.5, 5, 142.75).flatMap(c => seq(c - (n - 1) * 6.22 - 20, n, 12.45).map(x => [x, 2])), [{ ...S(b.rbox(10.4, 2.5, .2, 1.2, pl('#050607'), .05)), flat: 1 }], { z: .05 }); }

  /* ================= top panel ================= */
  const pg = k.group(scene, 0, (TOP - PL / 2 * SI10) * U, zF(PL / 2 * CO)); pg.rotation.x = TILT;
  const u = b.panel(pg, 'top', CW, PL, 1, 0, 0, -1.3), sx = seq(45.6, 24, 24.748);
  /* knob scales, from the lower left round to the lower right */
  const DB = ['-15', '-12', '-10', '-8', '-6', '-4', '-2', '', '2', '4', '6', '8', '10', '12', '15'], FM = ['22', '40', '80', '125', '200', '315', '500', '800', '1.25', '2', '3.15', '5', '8', '12.5', '20'], Q = ['0.3', '0.5', '0.7', '1', '1.6', '2.5', '4', '6', '4', '2.5', '1.6', '1', '0.7', '0.5', '0.3'], w15 = s => s.split(' ');
  const RX = [74.6, 111.9, 148.2, 185.5, 222.8, 258.6, 294.4, 331.6], RY = [51.6, 85.3, 118.8, 152.4];
  /* [id, x, y, name, scale, unit, lit segments, second unit at the start] */
  const KN = [
    ['gain', 0, 2, 'GAIN/TRIM', w15('-5 0 4 8 12 16 20 24 28 32 36 40 46 52 58'), 'dB', seq(0, 8, 1)], ['hpf', 0, 3, 'HPF', w15('40 50 63 80 100 125 160 200 250 315 400 500 630 800 1k'), '', [0], 'Hz'],
    ['gatt', 1, 0, 'ATTACK', w15('0.1 0.4 0.8 2 4 6 9 20 35 50 80 110 140 170 200'), 'ms', [7]], ['grel', 1, 1, 'RELEASE', w15('20 30 40 50 60 70 80 90 100 120 160 200 300 400 500'), 'ms', [6]], ['gdep', 1, 2, 'DEPTH', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -20 -16 -12 -9 -6 -3'), 'dB', seq(0, 4, 1)], ['gthr', 1, 3, 'THRESHOLD', w15('-60 -55 -50 -45 -40 -36 -32 -28 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 12, 1)],
    ['slpf', 2, 0, 'S/C LPF', w15('160 224 315 450 630 900 1.25 1.8 2.5 3.55 5 7.1 10 14 20'), 'kHz', seq(4, 11, 1), 'Hz'], ['shpf', 2, 1, 'S/C HPF', w15('22 28 40 56 80 112 160 224 315 450 630 900 1.25 1.8 2.5'), 'kHz', [0], 'Hz'],
    ['ratio', 2, 3, 'RATIO', w15('1 1.2 1.4 1.7 2 2.6 3.2 3.8 4.4 5 6.5 8 10 15 20'), '', seq(0, 6, 1)],
    ['catt', 3, 0, 'ATTACK', w15('0.3 0.6 0.9 1.4 2 2.6 3.2 3.8 4.4 5 9.5 18 35 60 100'), 'ms', [4]], ['crel', 3, 1, 'RELEASE', w15('5 15 25 35 45 55 80 120 160 200 300 400 500 700 900'), 'ms', [4]], ['cgain', 3, 2, 'GAIN', w15('0 1 2 3 4 6 8 10 12 14 16 18 20 22 24'), 'dB', seq(0, 5, 1)], ['cthr', 3, 3, 'THRESHOLD', w15('-52 -48 -44 -40 -36 -33 -30 -27 -24 -21 -18 -15 -12 -9 -6'), 'dBfs', seq(0, 7, 1)],
    ['hf', 4, 0, 'HF', DB, 'dB', [7]], ['hffreq', 5, 0, 'FREQ', FM, 'kHz', [11], 'Hz'], ['hfq', 6, 0, 'Q', Q, '', seq(3, 9, 1)], ['himid', 4, 1, 'HI MID', DB, 'dB', [7, 8, 9]], ['himidfreq', 5, 1, 'FREQ', FM, 'kHz', [10], 'Hz'], ['himidq', 6, 1, 'Q', Q, '', seq(5, 5, 1)],
    ['lomid', 4, 2, 'LO MID', DB, 'dB', [3, 4, 5, 6, 7]], ['lomidfreq', 5, 2, 'FREQ', FM, 'kHz', [5], 'Hz'], ['lomidq', 6, 2, 'Q', Q, '', seq(3, 9, 1)], ['lf', 4, 3, 'LF', DB, 'dB', [7, 8, 9, 10]], ['lffreq', 5, 3, 'FREQ', FM, 'kHz', [2], 'Hz'], ['lfq', 6, 3, 'Q', Q, '', seq(3, 9, 1)],
    ['delay', 7, 1, 'DELAY', w15('0 80 160 240 320 400 10 20 40 60 100 200 300 400 500'), 'ms', [0], 'Smp'], ['pan', 7, 2, 'PAN', ['L', '', '', '', '', '', '', 'C', '', '', '', '', '', '', 'R'], '', [7]],
  ].map(([id, i, j, ...r]) => [id, RX[i], RY[j], ...r]);
  /* X1, Y1 and so on: points of three enlarged parts of the brochure picture to mm */
  const X1 = p => 74.6 + (p - 89) * .298, Y1 = p => 75 + (p - 182) * .2961, X2 = p => 528.1 + (p - 601) * .2973, Y2 = p => 66.9 + (p - 155) * .298, X3 = p => 698.5 + (p - 454) * .2978, Y3 = p => 252.4 + (p - 79) * .2976;
  const MIXX = seq(68.6, 14, 18.523), MTX = [357.9, 376.5, 395, 413.5], FXX = [462, 480.5, 499, 517.5];
  const GLO = w15('31Hz 40Hz 50Hz 63Hz 80Hz 100Hz 125Hz 160Hz 200Hz 250Hz 315Hz 400Hz 500Hz 630Hz'), GHI = w15('800Hz 1k 1k25 1k6 2k 2k5 3k5 4k 5k 6k3 8k 10k 12k 16k');
  for (const [a, c] of [[0, 375], [375, 750]]) u.print(Math.max(a, 20), 17, Math.min(c, 730), 499, BODY, (g, L) => {
    const s = L.s, x = L.X, y = L.Y, t = (n, px, py, z = 2.6, al, col = INK) => L.t(n, px, py, z, col, al || undefined), fr = (x0, y0, x1, y1, r = 2, w = 1.1, col = LINE, f) => { L.path(x0, y0, x1, y1, r); if (f) { g.fillStyle = f; g.fill(); } g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); };
    fr(31.3, 23.1, 718.7, 214.2, 5, .5, 'rgba(0,0,0,.6)');
    /* sections: frames with a name tab at the upper right */
    const tab = (x1, w, n) => { g.beginPath(); g.moveTo(x(x1 - w - 5), y(Y1(27))); g.lineTo(x(x1 - w), y(Y1(11))); g.lineTo(x(x1), y(Y1(11))); g.lineTo(x(x1), y(Y1(27))); g.closePath(); g.fillStyle = LINE; g.fill(); t(n, x1 - 1.4, Y1(19.5), 3, 'right', DARK); };
    const poly = pts => { g.beginPath(); pts.forEach(([a, c], i) => g[i ? 'lineTo' : 'moveTo'](x(X1(a)), y(Y1(c)))); g.closePath(); g.fillStyle = PLATE; g.fill(); g.strokeStyle = LINE; g.lineWidth = 1.1 * s; g.lineJoin = 'round'; g.stroke(); };
    const T0 = Y1(27), B0 = Y1(554);
    fr(X1(31), T0, X1(149), B0, 1.5, 1.1, LINE, PLATE); tab(X1(149), 22, 'IN');
    poly([[155, 27], [401, 27], [401, 355], [271, 355], [271, 554], [155, 554]]); tab(X1(397), 22, 'GATE'); poly([[405, 27], [522, 27], [522, 554], [277, 554], [277, 362], [405, 362]]); tab(X1(522), 22, 'COMP');
    fr(X1(529), T0, X1(885), B0, 1.5, 1.1, LINE, PLATE); tab(X1(885), 24, 'EQUALISER'); fr(X1(891), T0, X1(1014), B0, 1.5, 1.1, LINE, PLATE); tab(X1(1014), 22, 'OUT');
    fr(X1(1020), T0, X2(772), B0, 1.5, 1.1, LINE, PLATE);
    for (const py of RY) L.wire([[RX[4], py], [RX[6], py]], 1, '#15171b');
    for (const [, px, py, n, sc, un, , u0] of KN) {
      if (n == 'S/C LPF' || n == 'S/C HPF') { t(n, px - 2, py - 17.2, 2.7); L.wire(n == 'S/C LPF' ? [[px + 6.4, py - 18], [px + 8.6, py - 18], [px + 10.4, py - 16.2]] : [[px + 6.4, py - 16.2], [px + 8.2, py - 18], [px + 10.4, py - 18]], .4, INK); } else t(n, px, py - 17.2, 2.7);
      sc.forEach((a, i) => { const q = (i - 7) * .347, w = a.length * .5; L.t(a, px + Math.sin(q) * (12.6 + w), py - Math.cos(q) * 12.9 + .1, 1.35, INK); }); if (un) t(un, px + 10.6, py - 13.4, 1.5); if (u0) t(u0, px - 12.4, py + 10.4, 1.5, 'right');
      if (n == 'Q') for (const [a, c, d] of [[-8.6, 13.3, 2.2], [8.6, 13.3, 2.2], [0, -14.6, 1]]) { g.strokeStyle = INK; g.lineWidth = .3 * s; g.beginPath(); g.moveTo(x(px + a - d), y(py + c + 1.2)); g.quadraticCurveTo(x(px + a - .4), y(py + c + 1.2), x(px + a), y(py + c)); g.quadraticCurveTo(x(px + a + .4), y(py + c + 1.2), x(px + a + d), y(py + c + 1.2)); g.stroke(); }
    }
    t('MIN', 65.4, 130.2, 1.4); t('MAX', 84.4, 130.2, 1.4); t('L/MONO', X1(68), Y1(150), 2.4); t('R', X1(118), Y1(150), 2.4); t('ISO', RX[7], Y1(115), 1.6); t('LCR', RX[7], Y1(400), 1.6);
    { g.strokeStyle = INK; g.lineWidth = .4 * s; const X0 = X1(864), Y0 = Y1(56); g.beginPath(); g.moveTo(x(X0 + 2), y(Y0 - 1.1)); g.quadraticCurveTo(x(X0 - 1.6), y(Y0 - .6), x(X0 - 1.8), y(Y0)); g.quadraticCurveTo(x(X0 - 1.6), y(Y0 + .6), x(X0 + 2), y(Y0 + 1.1)); g.stroke(); }
    [['OPEN', 289], ['HOLD', 302], ['CLOSED', 317]].forEach(([a, p]) => t(a, X1(328), Y1(p), 2, 'left')); ['1dB', '3', '5', '10', '15dB'].forEach((a, i) => t(a, X1(404), Y1(489 + 12.7 * i), 2, 'left'));
    /* upper right corner */
    fr(X2(837), Y2(133), X2(960), Y2(553), 1.4, 1, LINE, PLATE); fr(X2(1006), Y2(288), X2(1179), Y2(553), 1.4, 1, LINE, PLATE); fr(X2(1006), Y2(133), X2(1179), Y2(261), 1.4, 1, LINE, PLATE); L.area(X2(1006), Y2(133), X2(1179), Y2(194), '#dfe2e6', 1.4);
    const SC = ['0dBfs', '-3', '-6', '-9', '-12', '-24', '-36', '-54']; SC.forEach((a, i) => { t(a, X1(88), Y1(47) + 3.73 * i, 2); t(a, X2(900), Y2(170) + 3.76 * i, 2); t(a, X2(1059), Y2(338) + 3.7 * i, 2); t(a, X2(1119), Y2(338) + 3.7 * i, 2); });
    t('MONITOR', X2(900), Y2(278), 2.6); t('SIP', X2(854), Y2(327), 1.8); t('PFL', X2(888), Y2(327), 1.8); t('AFL', X2(922), Y2(327), 1.8); t('MON LEVEL', X2(900), Y2(447), 2.6); t('MIN', X2(868), Y2(416), 1.4); t('MAX', X2(931), Y2(416), 1.4); t('L', X2(1028), Y2(447), 2.6); t('R', X2(1089), Y2(447), 2.6); t('MONO', X2(1148), Y2(447), 2.6);
    t('USB 1', 673.2, Y2(181), 2.6, 0, DARK); t('USB 2', 673.2, Y2(237), 2.6); { const X0 = X2(1132), Y0 = Y2(155); L.dot(X0, Y0, 1, DARK); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; L.wire([[X0 + Math.cos(q) * 1.6, Y0 + Math.sin(q) * 1.6], [X0 + Math.cos(q) * 2.7, Y0 + Math.sin(q) * 2.7]], .4, DARK); } const X4 = X2(1046); L.wire([[X4 + .6, Y0 - 3], [X4 - .7, Y0 + .2], [X4 + .7, Y0 - .2], [X4 - .2, Y0 + 3]], .5, DARK); }
    /* fader follow keys */
    const Fy = Y1(564), Gy = Y1(617); fr(X1(31), Fy, X1(915), Gy, 2, 1, LINE, PLATE); fr(X1(989), Fy, X2(772), Gy, 2, 1, LINE, PLATE); L.wire([[MIXX[8], 193.8], [X1(936), 193.8]], .5, INK); L.wire([[X1(967), 193.8], [MTX[3], 193.8]], .5, INK); L.area(X1(937), Y1(571), X1(967), Y1(593), '#d9dce0', 1); g.strokeStyle = DARK; g.lineWidth = .5 * s; for (const d of [-1.5, 1.5]) { g.beginPath(); g.arc(x(X1(952) + d), y(193.8), 1.9 * s, 0, 7); g.stroke(); }
    MIXX.forEach((p, i) => t('MIX' + (i + 1), p, Y1(602), 2.2)); MTX.forEach((p, i) => t('MTX' + (i + 1), p, Y1(602), 2.2)); FXX.forEach((p, i) => t('FX' + (i + 1), p, Y1(602), 2.2));
    /* strips */
    const FY = p => Y3(p), FS = [['10', 491], ['5', 524], ['0', 558], ['5', 592], ['10', 625], ['15', 658], ['20', 691], ['25', 724], ['30', 757], ['40', 773], ['60', 790], ['∞', 806]], fs = cx => FS.forEach(([a, p], i) => { L.area(cx + 2.8, FY(p) - .25, cx + 6.6, FY(p) + .25, INK, 0); L.t(a, cx + 7.4, FY(p), a == '∞' ? 3.2 : 2.7, INK, 'left'); L.area(cx - 8.6, FY(p) - .2, cx - 2.6, FY(p) + .2, 'rgba(240,242,245,.75)', 0); void i; });
    sx.forEach((cx, i) => {
      if (i % 2 == 0) L.area(cx - 12.3, 255, cx + 12.3, 496, '#485160', .4); else L.area(cx - 12.3, 255, cx + 12.3, 496, '#2e333d', .4);
      fr(cx - 11.2, Y3(15), cx + 11.2, Y3(51), 1, .35, 'rgba(200,206,216,.4)'); t(i + 1, cx, Y3(33), 3); t(i + 1, cx, Y3(874), 3); fs(cx);
      if (i >= 10) { const j = i - 10; L.area(cx - 6.2, Y3(385), cx + 6.2, Y3(397.5), '#eef0f2', .4); t(GLO[j], cx, Y3(391), 2.5, 0, DARK); t(GHI[j], cx, Y3(409), 2.6); [['12', 491], ['6', 570], ['0', 648], ['6', 727], ['12', 806]].forEach(([a, p]) => t(a, cx - 10.2, FY(p), 1.5)); }
    });
    /* right columns */
    const ar = (a, c, d, e, col = '#485160') => L.area(X3(a), Y3(c), X3(d), Y3(e), col, 1.6), RA = '#3e4653'; fr(X3(231), Y3(105), X3(313), Y3(207), 1.6, .4, 'rgba(200,206,216,.4)', RA); ar(329, 105, 496, 210); fr(X3(414), Y3(58), X3(496), Y3(98), 1.6, .4, 'rgba(200,206,216,.4)', RA); ar(329, 236, 496, 904); ar(226, 552, 316, 904, RA); fr(X3(226), Y3(236), X3(316), Y3(543), 1.6, .4, 'rgba(200,206,216,.4)', RA);
    fs(673.7); fs(698.5); t('SETUP', 644.3, Y3(293), 2); t('FADERS', 644.3, Y3(576), 2.8); t('GEQ', 644.3, Y3(777.5), 1.6); for (const f of [-1, 1]) L.wire([[644.3 + 3 * f, Y3(778)], [644.3 + 8 * f, Y3(778)], [644.3 + 9.6 * f, Y3(784)], [644.3 + 9.6 * f, Y3(866)]], .5, INK); t('HOLD TO BYPASS', 644.3, Y3(880), 1.6); t('L & R', 673.7, Y3(876), 2.8); t('MONO/SEL', 697, Y3(876), 2.8);
  }, 7.6);

  /* ---- keys, knobs, lights ---- */
  const face = pl('#1b1716'), rim = c => c ? glow(c) : pl('#aeb1b3'), hole = pl('#060606'), flat = l => l.map(q => ({ ...q, flat: 1 })), P1 = { press: 1, zoom: 6 }, K = { turn: 1, press: 0, zoom: 6 };
  const key = (w, h, c, r = 1.2, e = 2.2, sc) => flat([S(b.rbox(w + e, h + e, .7, r + .7, sc ? pl(sc) : hole, .1)), S(b.rbox(w, h, 2.1, r, rim(c), .3)), S(b.rbox(w - 1.8, h - 1.8, 3, r * .7, c && c != LIT ? pl(c, .05) : face, .3))]);
  const bar = (w, h, c, a, z, y = 0) => { const q = S(b.box(w, h, .3, glow(c))); q.geo.rotateZ(a).translate(0, y * U, z * U); return q; };
  const round = c => flat([S(b.cyl(7.6, .7, hole)), S(b.cyl(5.8, 2.1, rim(c), 5.5)), S(b.cyl(4.7, 3, c ? pl(c, .06) : face, 4.5))]);
  const words = (list, z = 4.2) => { const xs = list.map(q => q[1]), ys = list.map(q => q[2]), x0 = Math.min(...xs) - 9, x1 = Math.max(...xs) + 9, y0 = Math.min(...ys) - 5, y1 = Math.max(...ys) + 5, w = x1 - x0, h = y1 - y0, s = Math.min(10, 4096 / w, 4096 / h), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [a, x, y, q = 2.2, c = '#d9dcde'] of list) { g.fillStyle = c; g.font = `600 ${q * 1.32 * s}px ${FONT}`; const L = String(a).split('\n'); L.forEach((t, i) => g.fillText(t, (x - x0) * s, (y - y0 + (i - (L.length - 1) / 2) * q * 1.12) * s)); } }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; u.put(m, (x0 + x1) / 2, (y0 + y1) / 2, z); };
  const W = [], C = (id, px, py, a, c, w = 13.4, h = 9, z = 2.6, l) => { u.many(id, [[px, py]], l || key(w - 2.2, h - 2.2, c), P1); if (a) W.push([a, px, py, z, c ? '#ffffff' : undefined]); };
  const knob = lit => [...b.collar(11.6, lit, HOT, '#e6e9ec', 15, .347), ...b.cap(6.2, 5.8, 15.5, '#26282d', '#1c1e22')], plain = (r, h) => b.cap(r, r * .93, h, '#26282d', '#1c1e22');
  for (const [id, px, py, , , , lit] of KN) u.many(id, [[px, py]], knob(lit), K);
  const lamp = (id, xy, on, off = '#d9dde2', w = 3.6, h = 1.7) => u.many(id, xy, flat([S(b.rbox(w + .8, h + .8, .5, .4, hole, .1)), S(b.rbox(w, h, 1.1, .3, glow(on || off), .1))]), { press: 0, zoom: 5 });
  const YL = '#ffe9a0', bars = (id, xs, y0, p, col) => xs.forEach((px, i) => seq(0, 8, 1).forEach(j => lamp(id, [[px, y0 + p * j]], col(i, j)))); bars('inmeter', [X1(58), X1(118)], Y1(47), 3.73, (i, j) => !i && j > 3 ? YL : 0); bars('monmeter', [X2(870), X2(930)], Y2(170), 3.76, (i, j) => j ? j < 2 ? '#ff8a7a' : YL : HOT); bars('mainmeter', [X2(1029), X2(1089), X2(1148)], Y2(338), 3.7, (i, j) => i == 1 ? 0 : j ? YL : HOT);
  seq(0, 5, 1).forEach(j => lamp('grmeter', [[X1(390), Y1(489 + 12.7 * j)]], j < 3 ? HOT : 0)); lamp('gled', [[X1(317), Y1(289)], [X1(317), Y1(302)]], 0, 0, 3.8); u.many('gled', [[X1(317), Y1(317)]], flat([S(b.rbox(5.2, 5.2, .5, .4, hole, .1)), S(b.rbox(4.2, 4.2, 1.1, .4, glow('#ffd8d8'), .1)), bar(4.6, .6, '#e01818', .785, 1.2), bar(4.6, .6, '#e01818', -.785, 1.2)]), { press: 0, zoom: 5 });
  C('p48', 74.6, 75, '48V'); C('phase', 74.6, 91.7, 'Ø');
  for (const [id, px, a, c] of [['hpfkey', 74.6, 'HPF', BLU], ['gatekey', 111.9, 'GATE', GRN], ['compkey', 148.3, 'COMP', GRN], ['eqkey', 222.9, 'EQ', RED]]) C(id, px, 173.9, a, c, 0, 0, 2.5, round(c));
  C('lr', 331.7, 156.3, 'LR', LIT, 13.4, 9, 3); C('mono', 331.7, 173.9, 'MONO', LIT, 13.4, 9, 2.1); lamp('pan', [[RX[7], RY[2] - 13.4]], HOT, 0, 2, 2); lamp('hf', [[RX[4], RY[0] - 13.4]], HOT, 0, 2, 2);
  u.many('lfq', [[X1(790), Y1(394)]], flat([bar(3.6, .6, HOT, -.35, .1, .6), bar(3.6, .6, HOT, .35, .1, -.6)]), { press: 0, zoom: 6 });
  const small = flat([S(b.rbox(9.2, 7.1, .7, 1.2, hole, .1)), S(b.rbox(8.4, 6.3, 2.2, 1, rim(LIT), .3)), S(b.rbox(6.6, 4.6, 2.9, .6, face, .3))]), row = (xs, py) => xs.map(p => [p, py]);
  u.many('mixkeys', row(MIXX, 193.8), small, P1); u.many('mtxkeys', row(MTX, 193.8), small, P1); u.many('fxkeys', row(FXX, 193.8), small, P1);
  /* touch screen unit with the black and blue Lexicon plate */
  const x0 = 373, x1 = 555.9, y0 = 45.6, y1 = 167.5, PZ = 1.4; u.many('tscreen', [[464.4, 106.5]], [S(b.rbox(182.9, 121.9, PZ, 3, pl('#0b0c0e'), .3))], { press: 0, zoom: 6 });
  { const w = x1 - x0, h = y1 - y0, map = tex(w * 7, h * 7, (g, W0, H0) => { const q = v => v * 7, X = p => q(X2(p) - x0), Y = p => q(Y2(p) - y0); g.fillStyle = '#0a0b0c'; g.fillRect(0, 0, W0, H0); g.fillStyle = '#4a515c'; g.beginPath(); g.moveTo(X(87), Y(88)); g.lineTo(X(155), Y(134)); g.lineTo(X(534), Y(134)); g.lineTo(X(534), Y(355)); g.lineTo(X(497), Y(355)); g.lineTo(X(630), Y(447)); g.lineTo(X(690), Y(447)); g.lineTo(X(690), Y(88)); g.closePath(); g.fill(); g.fillStyle = '#1d4bab'; g.fillRect(X(87), Y(447), X(690) - X(87), Y(487) - Y(447)); g.beginPath(); g.arc(X(655), Y(441), q(8.8), 0, 7); g.fill();
      g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; const t = (a, p, r, z) => { g.font = `600 ${q(z * 1.32)}px ${FONT}`; g.fillText(a, X(p), Y(r)); }; t('SCROLL', 601, 211, 2.7); t('ADJUST ▼', 601, 291, 2.7); for (const p of [380, 442, 504, 566]) t('TAP', p, 426, 2.6); });
    const m = new T.Mesh(new T.PlaneGeometry((w - 2) * U, (h - 2) * U), new T.MeshBasicMaterial({ map, toneMapped: false })); m.userData.part = 'tscreen'; m.userData.ink = 1; u.put(m, 464.4, 106.5, PZ + .5); }
  const scr = k.screen(110.8 * U, 65.1 * U, 1455, (g, w, h, q) => { g.setTransform(w / SI.W, 0, 0, h / SI.H, 0, 0); SI.draw(g, q.id || 'eq/graph', q.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'tscreen'; u.put(scr, 450, 93.3, PZ + 1.6);
  const up = l => l.map(q => { const c = { ...q, geo: q.geo.clone().translate(0, 0, (PZ + .6) * U) }; return c; });
  u.many('menu', [[528.1, 72.4]], up(key(12, 7.7, LIT)), P1); u.many('apply', [[528.1, 118.4]], up(key(12, 7.7, null)), P1); u.many('scroll', [[528.1, 95.8]], up(plain(6.6, 17)), K); u.many('tap', row([462, 480.5, 499, 517.5], 152.4), up(key(7.4, 5.3, LIT, .8, 1.6)), P1); u.many('fxkey', [[544.1, 152.4]], up(round('#b8c0ff')), P1);
  words([['MENU', 528.1, 72.4, 2.15, '#ffffff'], ['APPLY', 528.1, 118.4, 2], ['FX', 544.1, 152.4, 2.6, '#ffffff']], 6);
  u.many('monlevel', [[616.8, 134.5]], knob([0, 1]), K); u.led('sololed', [[X2(868), Y2(327)], [X2(902), Y2(327)], [X2(936), Y2(327)]], '#e6e9ec', 1, .9);
  u.many('usb', [[673.2, 66.9], [673.2, 85.3]], [S(b.rbox(13.1, 5.3, .5, .4, hole, .1)), S(b.box(11.5, 2.2, .9, pl('#3c3e40')), .3, 0, 1)], { zoom: 5 });

  /* ---- strips ---- */
  const ST = (id, py, l, o = P1) => u.many(id, sx.map(x => [x, py]), l, o), sq = c => key(10.9, 10.9, c, 1.6), oval = c => key(14.4, 9.1, c, 4.4);
  ST('on', 293.5, sq(GRN)); u.many('sel', [[sx[0], 313.9]], oval('#ff9a8a'), P1); u.many('sel', sx.slice(1).map(x => [x, 313.9]), oval(null), P1); ST('solo', 329.2, key(15.4, 8.4));
  /* channel displays with the names and lights of the brochure picture */
  { const NM = 'KICK,SNARE,HIHAT,TOM1,TOM2,TOM3,OHL,OHR,BASS,GTR1,KEYL,KEYR,BVOX2,BVOX1,LVOX,MP3,DVERB,VERB,DLY,VOXFM,MIX 02,MIX 03,MIX 04,SUB'.split(','), col = i => i == 15 ? '#4a2fa8' : i < 16 ? '#1f5fae' : i < 19 ? '#1a7a94' : i < 23 ? '#1f7a2e' : '#7a1f24';
    const w = 19.5, s = 11, a = tex(24 * w * s, w * s, (g, W0, H0) => { const q = v => v * s; g.textBaseline = 'middle'; NM.forEach((n, i) => { const o = q(w) * i; g.fillStyle = '#07080a'; g.fillRect(o, 0, q(w), H0); g.fillStyle = col(i); g.fillRect(o + q(.6), q(.6), q(w - 1.2), q(4.6)); g.fillStyle = '#eef2f6'; g.textAlign = 'center'; g.font = `600 ${q(3.2)}px ${FONT}`; g.fillText(n, o + q(w / 2), q(3)); g.fillStyle = '#1c2533'; g.fillRect(o + q(6.2), q(6.2), q(3.2), q(12.6)); if (!i) { g.strokeStyle = '#e03a2a'; g.lineWidth = 5; g.beginPath(); g.moveTo(o + q(1.8), q(6.4)); g.lineTo(o + q(4.4), q(9)); g.moveTo(o + q(4.4), q(6.4)); g.lineTo(o + q(1.8), q(9)); g.stroke(); }
        g.font = `600 ${q(2.3)}px ${FONT}`; for (let j = 0; j < 4; j++) { const y = q(7.9 + 3.1 * j); if (j) { g.fillStyle = '#4a2c26'; g.fillRect(o + q(1.8), y - q(.7), q(2.7), q(1.5)); } g.fillStyle = ['#5a2a22', '#e0662a', '#e8a83a', '#e8d86a'][j]; g.fillRect(o + q(10.4), y - q(.7), q(2.9), q(1.5)); g.fillStyle = '#e4e8ec'; g.textAlign = 'center'; if (j) g.fillText(['', '1', '5', '10'][j], o + q(7.8), y); g.textAlign = 'left'; g.fillText(['0dB', '-12', '-24', 'SIG'][j], o + q(13.9), y); } }); });
    ST('lcd', 267.7, [S(b.rbox(w + .6, w + .6, 1, .4, hole, .1))], { press: 0, zoom: 4 }); sx.forEach((x, i) => { const geo = new T.PlaneGeometry(w * U, w * U), uv = geo.attributes.uv; for (let j = 0; j < 4; j++) uv.setX(j, (i + uv.getX(j)) / 24); const m = new T.Mesh(geo, new T.MeshBasicMaterial({ map: a, toneMapped: false })); m.userData.part = 'lcd'; m.userData.ink = 1; u.put(m, x, 267.7, 2); }); }
  words([...sx.flatMap(x => [['ON', x, 293.5, 3, '#ffffff'], ['SEL', x, 313.9, 2.6], ['SOLO', x, 329.2, 2.7]])]);
  const cap = () => { const pr = [[-10.8, 3], [-10.8, 13], [-9, 13.4], [-3.6, 10.4], [-.6, 9.6], [.6, 9.6], [3.6, 10.4], [9, 13.4], [10.8, 13], [10.8, 3]], o = b.extrude(b.shape(pr), 13.2, pl('#1d1f23'), .8); o.geometry.translate(0, 0, -6.6 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); const l = (y, z, c, h = .8) => ({ ...S(b.box(12.6, h, .25, pl(c)), z, 0, y), flat: 1 }); return [S(o), l(0, 9.6, '#f2f4f6'), ...[3, 5, 7, -3, -5, -7].map(y => l(y, 10.1 + (Math.abs(y) - 3) * .55, '#0b0c0e', .5)), S(b.box(1.6, 8, 3.2, black))]; };
  const fx = [...sx, 673.7, 698.5], LV = '#e8f0f8', GL = { 6: LV, 7: LV, 10: '#6ab8e0', 11: '#6ab8e0', 15: '#b04ac8', 16: '#4ab8d8', 17: '#4ab8d8', 18: '#4ab8d8', 19: '#8ac84a', 20: '#8ac84a', 21: '#8ac84a', 22: '#8ac84a', 23: '#c8cc3a' };
  fx.forEach((x, i) => u.many(null, [[x, 422]], [S(b.rbox(4.1, 111, .3, 1.3, pl('#040404'), .05)), ...(GL[i] ? [S(b.box(1.2, 108, .1, glow(GL[i])), .4)] : [])], { z: 1 })); u.screws(fx.flatMap(x => [[x, 362], [x, 481.9]]), 3.1, '#101216');
  const F0 = { press: 0, zoom: 6 }, FP = '675 705 712 696 692 689 666 665 663 730 713 714 718 709 666 698 681 710 764 722 695 690 692 678'.split(' ').map(p => 293.5 + (p - 504) * .5965); sx.forEach((x, i) => u.many('fader', [[x, FP[i]]], cap(), F0)); u.many('lrfader', [[673.7, 293.5 + (691 - 504) * .5965]], cap(), F0); u.many('monofader', [[698.5, 293.5 + (700 - 504) * .5965]], cap(), F0);
  /* ---- right columns ---- */
  C('alt', 698.5, 252.4, 'ALT'); C('clr', 644.3, 267.7, 'CLR'); C('soloclr', 644.3, 283.6, 'SOLO\nCLR', null, 13.4, 9.2, 1.95); C('cuelist', 673.8, 267.7, 'CUE\nLIST', LIT, 13.4, 9, 1.95); C('store', 698.5, 267.7, 'STORE', LIT, 13.4, 9, 1.95); C('next', 673.8, 283.6, 'NEXT', LIT, 13.4, 9.2, 2.2); C('recall', 698.5, 283.6, 'RECALL', LIT, 13.4, 9.2, 1.75);
  C('vcasetup', 644.3, 309.1, 'VCA'); C('mutesetup', 644.3, 323.2, 'MUTE', null, 13.4, 9, 2.3); [335.4, 342.6, 349.8, 357, 364.2, 371.4, 378.6, 385.8].forEach((y, i) => C('mutegrp', i % 2 ? 650.2 : 638.4, y, i + 1, null, 8.6, 6.5, 2.4));
  ['A', 'B', 'C', 'D'].forEach((a, i) => C('layers', 644.3, 411.5 + 14 * i, a, i ? null : LIT, 13.4, 9.1, 3)); C('geq', 644.3, 467.5, 'GEQ\nLO', null, 13.4, 9, 1.95); C('geq', 644.3, 481.7, 'GEQ\nHI', null, 13.4, 9, 1.95);
  for (const p of [673.8, 698.4]) { C('mon', p, 313.9, 'ON', GRN, 0, 0, 3, sq(GRN)); C('msel', p, 329.2, 'SEL', null, 0, 0, 2.6, oval(null)); } words(W);

  /* ================= rear ================= */
  const RH = 127.7, rl = b.panel(scene, 'right', CW, RH, 1, 0, 10.9 + RH / 2, zF(-4) / U - .2), Y = h => RH - h, WH = '#eef0f2', IN = [...seq(54.7, 8, 25.39), ...seq(261.5, 16, 25.39)], CB = seq(41.4, 8, 27.3), OU = seq(261.5, 16, 25.39);
  const RXp = p => 80.1 + (p - 62) * .2974, Rh = p => (435 - p) * .2904, R2 = p => RXp(p + 1380);
  for (const [a, c] of [[20, 375], [375, 730]]) rl.print(a, 0, c, RH, BODY, (g, L) => {
    const s = L.s, t = (n, x, h, z = 2, al, col = WH) => L.t(n, x, Y(h), z, col, al || undefined), fr = (x0, h0, x1, h1, r = .3, w = .35, col = WH) => { L.path(x0, Y(h0), x1, Y(h1), r); g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); };
    IN.forEach((x, i) => { fr(x - 12.7, 119, x + 12.7, 84.8); t('MIC\nLINE', x - 9.4, 115.4, 2.1); L.area(x + 6.8, Y(118.4), x + 12.3, Y(113), WH, .2); t(24 - i, x + 9.5, 115.7, 2.8, 0, DARK); t('48V', x - 5.2, 86.6, 1.9); });
    CB.forEach((x, i) => { fr(x - 13.65, 82.6, x + 13.65, 47.4); t('MIC\nLINE', x - 10.4, 79, 2.1); L.area(x + 7.6, Y(82), x + 13.1, Y(76.6), WH, .2); t(32 - i, x + 10.3, 79.3, 2.8, 0, DARK); t('48V', x - 6, 49.4, 1.9); });
    L.area(248.6, Y(84.4), 655, Y(47.4), '#e9ebee', .3); OU.forEach((x, i) => { L.area(x + 6.8, Y(80), x + 12.3, Y(74.6), '#4a5160', .2); t(16 - i, x + 9.5, 77.3, 2.8, 0, '#ffffff'); }); t('MIX R', OU[0] - 7.6, 77.8, 2, 0, DARK); t('MIX L', OU[1] - 7.6, 77.8, 2, 0, DARK); L.area(449, Y(84), 469, Y(79.4), '#4a5160', 2); t('OUTPUTS', 459, 81.7, 2.8, 0, '#ffffff'); L.wire([[261, Y(79.8)], [261, Y(81.7)], [448, Y(81.7)]], .35, '#4a5160'); L.wire([[470, Y(81.7)], [642.5, Y(81.7)], [642.5, Y(79.8)]], .35, '#4a5160');
    t('OPTION CARD SLOT', RXp(699), Rh(282), 2.6); fr(RXp(504), Rh(292), RXp(898), Rh(432), 1.4); L.area(RXp(1057), Y(Rh(291)), RXp(1153), Y(Rh(409)), '#e9ebee', .2); t('AES OUT', RXp(1105), Rh(303), 2.8, 0, DARK);
    t('WORD\nCLOCK', RXp(1267), Rh(329), 2.6); t('BOOT\nLOADER', RXp(1349), Rh(329), 2.6); fr(RXp(1329), Rh(362), RXp(1369), Rh(402), .2); t('HiQnet', R2(78), Rh(321), 3); t('DATA', R2(57), Rh(338), 2.4); t('LINK', R2(94), Rh(338), 2.4); fr(R2(408), Rh(373), R2(608), Rh(427), 1.2);
    fr(R2(630), Rh(20), R2(772), Rh(94), 1.2); t('NO USER SERVICEABLE PARTS INSIDE', R2(737), Rh(145), 2); t('THIS EQUIPMENT MUST BE EARTHED', R2(745), Rh(229), 2); t('MAINS INPUT 300W\n100-240 VAC~ 50-60Hz', R2(730), Rh(263), 2.2);
  }, 7.6);
  const rs = (id, xy, l, o) => rl.many(id, xy, l, { zoom: 5, ...o }), v = (xs, h) => xs.map(x => [x, Y(h)]), xs2 = xy => rl.screws(xy.flatMap(([x, y]) => [[x - 9.9, y - 9.6], [x + 9.9, y + 9.6]]), 2.4, '#17181a');
  rs('micin', v(IN, 99.6), b.xlrF({ latchC: '#e6e8e8' })); rl.led('micin', v(IN.map(x => x - 9.4), 87.8), RED, 1, 1.4); rs('lineout', v(OU, 62.4), b.xlrM()); xs2([...v(IN, 99.6), ...v(OU, 62.4)]);
  /* combined XLR and jack */
  rs('combo', v(CB, 62.4), [...b.combo(), S(b.rbox(9.6, 5.6, 4.4, 1.8, metal('#e6e8e8', .4, .5), .5), 0, 0, 11.6)]); rl.led('combo', v(CB.map(x => x - 12), 49.4), RED, 1, 1.4); xs2(v(CB, 62.4));
  /* MADI-USB card */
  rs('madi', [[107.6, Y(Rh(363))]], [S(b.rbox(118, 40.5, 1.4, .8, pl('#0b0c0f'), .3))]); rl.screws([[52.9, 0], [162.3, 0]].map(([x]) => [x, Y(Rh(363))]), 3.1, '#c9cdd2');
  { const m = new T.Mesh(new T.PlaneGeometry(116 * U, 38.5 * U), new T.MeshBasicMaterial({ map: tex(1160, 385, g => { g.fillStyle = '#0c0d10'; g.fillRect(0, 0, 1160, 385); g.strokeStyle = g.fillStyle = '#e8eaec'; g.lineWidth = 4; const X = p => (RXp(p) - 107.6 + 58) * 10, Yy = p => (p - 363) * 2.974 + 192; g.strokeRect(5, 5, 1150, 375); g.strokeRect(X(213), Yy(339), X(264) - X(213), Yy(399) - Yy(339)); g.font = `600 30px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('USB', X(238), Yy(410)); g.fillText('MADI', X(103), Yy(410)); g.fillText('MADI-USB', X(303), Yy(315)); g.beginPath(); g.roundRect(X(266), Yy(307), X(340) - X(266), 48, 20); g.moveTo(X(39), Yy(394)); g.lineTo(X(39), Yy(410)); g.lineTo(X(84), Yy(410)); g.stroke(); g.save(); g.translate(X(39), Yy(361)); g.rotate(-Math.PI / 2); g.font = `600 24px ${FONT}`; g.fillText('LOCK', 0, 0); g.restore(); }), toneMapped: false })); m.userData.part = 'madi'; m.userData.ink = 1; rl.put(m, 107.6, Y(Rh(363)), 2); }
  const upr = (l, z) => l.map(q => ({ ...q, geo: q.geo.clone().translate(0, 0, z * U) }));
  rs('madi', [[90.7, Y(Rh(357))]], upr([S(b.cyl(11.2, .4, pl('#17181a'))), S(b.ring(11.4, 10, 2, CHROME)), ...b.rj45(), S(b.rbox(9.6, 6.4, 3.4, 2, metal('#e6e8e8', .35, .5), .6), 0, 0, 13.2)], 1.6)); rl.led('madi', [[RXp(39.5), Y(Rh(381))]], '#4ae0e0', 1, 1); rs('usbb', [[132.7, Y(Rh(381))]], upr(b.usbB(), 1.4));
  rs('optslot', [[RXp(701), Y(Rh(362))]], [S(b.rbox(115.6, 40, .9, 1.2, pl('#30353f'), .3))]); rl.screws([[RXp(521), Y(Rh(362))], [RXp(880), Y(Rh(362))]], 3.1, '#17181a');
  rs('aesout', [[390.1, Y(23.1)]], b.xlrM()); xs2([[390.1, Y(23.1)]]); rs('wclk', [[438.1, Y(19)]], [S(b.cyl(6.4, 1.4, CHROME, 6)), S(b.ring(5, 3.6, 13, CHROME)), S(b.cyl(3.6, 5, pl('#d8d4c4'))), S(b.cyl(1, 9, CHROME)), S(b.box(12, 1.8, 1.8, CHROME), 8)]); rs('boot', [[462.5, Y(16.1)]], [S(b.cyl(1.9, .5, hole)), { ...S(b.cyl(1.1, .2, pl('#26282d')), .5), flat: 1 }], P1); rs('hiqnet', [[R2(76), Y(Rh(379))]], b.rj45());
  rs('mains', [[688.5, Y(22)]], [S(b.rbox(29, 38, 1.6, 2, pl('#0c0d0e'), .3))]); rs('mains', [[688.5, Y(13.3)]], b.iec().map(l => { l.geo.scale(.82, .82, 1).translate(0, 0, 1.6 * U); return l; })); rs('mainsw', [[688.5, Y(32.6)]], b.rocker(14.4, 10, {}).map(l => { l.geo.translate(0, 0, 1.4 * U); return l; }), P1); rl.screws([[668.9, Y(23.3)], [707.6, Y(23.3)]], 3.2, '#c9cdd2');
  rl.screws([...[35.1, 205, 374.9, 544.8, 714.8].flatMap(x => [[x, Y(119.4)], [x, Y(5)]]), [26, Y(94.2)], [723.8, Y(94.2)]], 3.2, '#101216');
}

const at = (x, y) => [(x - 375) * U, (TOP - y * SI10) * U, zF(y * CO)], V = {
  all: { n: 'Overview', az: -20, el: 48, d: 13.4, t: [0, .7, 0] }, top: { n: 'From above', az: 0, el: 79, d: 12, t: [0, .8, 0] }, strip: { n: 'Channel strips', az: 0, el: 70, d: 5.2, t: at(150, 370) }, sect: { n: 'Knob sections', az: 0, el: 76, d: 5.6, t: at(200, 115) },
  touch: { n: 'Touch screen', az: 0, el: 76, d: 4.8, t: at(465, 115) }, keys: { n: 'Keys and main faders', az: 0, el: 74, d: 5.2, t: at(640, 370) }, corner: { n: 'Meters and USB', az: 0, el: 76, d: 4, t: at(645, 110) },
  rear: { n: 'Rear', az: 180, el: 10, d: 12, t: [0, .8, 0] }, sockets: { n: 'Rear sockets', az: 180, el: 8, d: 5, t: [-1.4, .55, zF(-4)] }, card: { n: 'MADI-USB card', az: 180, el: 8, d: 3.6, t: [2.6, .6, zF(-4)] }, front: { n: 'Front', az: 0, el: 12, d: 12, t: [0, .7, 0] }, side: { n: 'Side', az: 90, el: 8, d: 8.5, t: [0, .8, 0] },
};
Guide({
  title: 'Soundcraft Si Impact', maker: 'Soundcraft', example: 'phantom power', intro: 'Every key, knob, screen and connector of the Si Impact digital mixer, explained from the manual. It has 24 channel faders, 32 microphone inputs and a 32-channel USB connection for recording. Size 750 x 500 x 160 mm, 20 kg.',
  manual: { url: MANUAL.url, name: 'Official Si Impact user manual (PDF)', date: MANUAL.date, page: p => MANUAL.url + '#page=' + p, label: p => 'page ' + p },
  sources: [{ n: 'Si Impact user manual, pages 12 and 13: names of all parts', url: MANUAL.url + '#page=12' }, { n: 'Size drawing of the Si Impact: positions of all keys, knobs and sockets', url: DRAWING }, { n: 'Si Impact brochure: flat pictures of the panel and the rear, equaliser graph', url: BROCHURE + '#page=4' }, { n: 'Guide of software 2.1: new main menu and show protection', url: SW21 }, { n: 'Si Impact product page: size and weight', url: 'https://www.soundcraft.com/en/products/si-impact' }],
  dist: 13.4, center: [0, .7, 0], floor: 0, views: V,
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any key, knob, fader or socket to read what it does. New to this mixer? Start with the channel strips, then the fader layer keys and the mix keys.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The names, the lights and the fader positions are those of the brochure picture.', 'The shape of the sides comes from the size drawing. How they round off is worked out from photos.', 'The small numbers around some knobs are too small to read in the pictures of this mixer. They are taken over from the Si Performer, which has the same ranges.', 'The headphone socket is not on the model, because no picture shows it.'],
  modelNote: 'Sizes and positions come from the size drawing of Soundcraft. The logos and the small approval signs on the rear are left out.',
});
}
