/* Midas HD96-24: 3D model and the Guide() call. Content is in content.js, the touch screen in display.js.
   Scale: U scene units per mm. X = mm from the left edge of the console, F = mm from the rear to the front, H = mm above the table.
   Sizes and positions: vector drawing on pages 32 and 33 of the quick start guide (top, front and side view). Prints and colors: Midas' photos of the front and rear, laid flat over that drawing. */
{
const U = 1 / 100, W = 1028, FC = 360, S2 = 1.4178, SL = Math.atan(1.0065), F0 = 43.2, F1 = 289, H0 = 344.8, H1 = 97.4, LU = 348.6, HF = 93.1, D0 = 294, D1 = 669, EC = 20;
const BLUE = '#2a4c80', NAVY = '#0c2b43', BLK = '#17181a', YEL = '#f0cb50', INK = '#dfe6ec', WOOD = '#4a2a1e';
const PK = '#ffc4ac', RD = '#ffaab4', GN = '#b4f2a8', BL = '#b4d2ff', YL = '#fff2a2', GY = '#a9a9ab', PEAR = '#c4d4f4';
const row = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i), zF = F => (F - FC) * U, SX = x => x - .7;
const BANKS = [row(80, 8, 26.4), row(301.2, 8, 26.4), row(648.6, 8, 26.4), row(869.8, 4, 26.4)], ALL = BANKS.flat(), MIDX = [528.1, 554.3, 580.6, 607];
const POS = [5, 7, 5, 3, 1, 0, 0, 1, 3, 5, 7, 7, 5, 3, 1, 0, 1, 1, 3, 5, 7, 7, 5, 3, 1, 1, 3, 5];   // faders as in the photo, in steps of 10 mm below the 10 line

function build(k) {
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), hole = pl('#050607');
  const slab = (pts, x, w, m, v = 0) => { const o = b.extrude(b.shape(pts.map(([F, H]) => [-F, H])), w, m, v); o.rotation.y = Math.PI / 2; o.position.set((x - W / 2) * U, 0, -FC * U); scene.add(o); return o; };
  const arc = (F, H, r, a0, a1, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [F - r * Math.cos(a), H + r * Math.sin(a)]; });   // 0 = to the rear, 90 = up, 180 = to the front

  /* ================= body ================= */
  const bend = Array.from({ length: 9 }, (_, i) => { const t = i / 8, u = 1 - t; return [u * u * 289 + 2 * u * t * 293.3 + t * t * 303.5, u * u * 97.4 + 2 * u * t * 93.1 + t * t * 93.1]; });
  const under = Array.from({ length: 9 }, (_, i) => { const t = i / 8, u = 1 - t; return [u * u * 307 + 2 * u * t * 274.5 + t * t * 249, u * u * 42.8 + 2 * u * t * 42.8 + t * t * 68.5]; });
  const top = arc(25.3, 327.6, 25, 135, -45), nose = arc(694.2, 67.8, 25, 90, 270);
  slab([...top.slice().reverse(), ...bend, [D1, HF], [D1, 42.8], ...under], EC, W - 2 * EC, pl(BLUE));
  slab([[D1, HF], ...nose, [D1, 42.8]], EC, W - 2 * EC, pl(WOOD));
  for (const [x, w] of [[0, EC], [W - EC, EC]]) { const m = pl('#1a1a1c'); slab([...top.slice().reverse(), ...bend, ...nose, ...under], x, w, m, 6); }
  { const g = tex(2048, 160, (g, w, h) => { g.fillStyle = WOOD; g.fillRect(0, 0, w, h); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 130; i++) { const y = r() * h, a = r() * 6; g.strokeStyle = r() > .5 ? 'rgba(20,8,4,.28)' : 'rgba(130,80,55,.16)'; g.lineWidth = .6 + r() * 2; g.beginPath(); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 260 + a) * 2.4); g.stroke(); } });
    const c = new T.Mesh(new T.CylinderGeometry(25.15 * U, 25.15 * U, (W - 2 * EC) * U, 48, 1, true, 0, Math.PI), b.printed(g)); c.rotation.z = Math.PI / 2; c.rotation.y = 0; const q = new T.Group(); q.add(c); c.rotation.set(0, 0, Math.PI / 2); g.wrapS = g.wrapT = T.RepeatWrapping; g.center.set(.5, .5); g.rotation = Math.PI / 2; q.position.set(0, 67.8 * U, zF(694.2)); q.rotation.x = Math.PI / 2; scene.add(q); }
  /* black base: rear box, floor pan and side covers with ribs */
  slab([[6, 309.6], [88, 227.5], [276, 41.8], [668, 41.8], [668, 43.5], [300, 43.5], [250, 68.8], [8.4, 311]].map(([F, H]) => [F, H - .6]), EC + .5, W - 2 * EC - 1, pl('#101113'));
  slab([[87, 228], [90, 222], [84.5, 215.8], [36, 172], [36, 15.2], [630, 15.2], [641, 18], [651, 34], [655, 42.8], [274, 42.8]], 15, W - 30, pl('#131416'));
  const ch = [[1784, 562], [1680, 562], [1620, 572], [1560, 590], [1510, 620], [1465, 655], [1380, 730], [1310, 795], [1275, 818], [1240, 835], [1200, 848], [1160, 855], [200, 855], [215, 880], [260, 913], [1784, 913]].map(([x, y]) => [(1877 - x) / 2.567, (952 - y) / 2.567]);
  slab(ch, 10, 8, pl('#17181a'), 2); slab(ch, W - 18, 8, pl('#17181a'), 2);
  for (let i = 0; i < 12; i++) { const y = 605 + 20.4 * i, H = (952 - y) / 2.567, x = 1600 - i * 27; for (const s of [6.6, W - 10]) slab([[37, H], [(1877 - x) / 2.567, H], [(1877 - x) / 2.567 + 4, H - 4], [37, H - 4]], s, 3.4, pl('#242628')); }
  for (const x of [71, 514, 957]) for (const F of [572, 335, 98]) { const f = b.rbox(38, 38, 15, 2, pl('#0b0b0c'), 1); f.rotation.x = -Math.PI / 2; f.position.set((x - W / 2) * U, 0, zF(F)); scene.add(f); }

  /* ================= panels: u = upper slope, d = flat fader part ================= */
  const g1 = k.group(scene, 0, ((H0 + H1) / 2 + .2) * U, zF((F0 + F1) / 2)); g1.rotation.x = SL;
  const PW = W - 2 * EC, u = b.panel(g1, 'top', PW, LU, 1, 0, 0, 0), DL = D1 - D0, g2 = k.group(scene, 0, (HF + .1) * U, zF((D0 + D1) / 2)), d = b.panel(g2, 'top', PW, DL, 1, 0, 0, 0);
  const X = x => SX(x) - EC, Y = v => v, YD = F => F - D0;
  const field = (L, y, x0, v0, x1, v1) => L.area(X(x0), y(v0), X(x1), y(v1), NAVY, 1);
  const head = (L, y, n, x0, v0, w) => { L.path(X(x0), y(v0), X(x0) + w, y(v0) + 5.6, 1); L.g.fillStyle = BLUE; L.g.fill(); L.t(n, X(x0) + 1.3, y(v0) + 2.9, 3.1, YEL, 'left'); };
  const lab = (L, a, x, v, z = 2.5, c = INK, al) => L.t(a, X(x), v, z, c, al);
  const scale = (L, x, v0, st, list, z = 1.35, al = 'center') => list.forEach((a, i) => a !== '' && L.t(a, X(x), v0 + st * i, z, INK, al));
  const MSC = ['+21', '+18', '+15', '+12', '+9', '+6', '+3', '0', '-3', '-6', '-9', '-12', '-15', '-18', '-21', '-24', '-27', '-30', '-33', '-36'];
  const uprint = (g, L) => {
    for (const [a, c, e, f] of [[581.5, 16, 634.5, 72], [641, 16, 850.2, 72], [581.5, 75.2, 634.5, 332.5], [641, 75.2, 744, 332.5], [747, 75.2, 850.2, 262], [747, 265, 850.2, 332.5], [857, 16, 908, 72], [911, 16, 962, 106.5], [857, 75.2, 908, 178], [857, 181.2, 962, 332.5], [911, 109.6, 962, 190]]) field(L, Y, a, c, e, f);
    for (const [n, x, v, w] of [['USB', 581.5, 16, 13], ['CONFIG', 641, 16, 21], ['ASSIGNABLE', 581.5, 75.2, 32.5], ['EQUALISER', 641, 75.2, 29.5], ['DYNAMICS', 747, 75.2, 27.5], ['MAIN BUS', 747, 265, 25.6], ['PHONES', 857, 16, 22], ['TALK', 911, 16, 15.6], ['SOLO', 857, 75.2, 15.6], ['MONITOR', 911, 109.6, 24.4], ['MASTER', 857, 181.2, 21.6]]) head(L, Y, n, x, v, w);
    L.path(X(822), 256.8, X(850.2), 262, 1); g.fillStyle = BLUE; g.fill(); lab(L, 'SIDECHAIN', 836.3, 259.4, 3.1, YEL);
    L.usb(X(608), 33, 4.6, INK); lab(L, '5V ⎓ 500mA', 608, 58.5, 1.9);
    lab(L, 'INPUT', 658, 27.3, 1.9); scale(L, 658, 31.8, 2.55, ['+20', '+15', '+10', '+5', '0', '-5', '-10', '-15', '-20', '-25', '-30', '-35']);
    for (const [n, x] of [['GAIN', 754.2], ['TRIM', 780.6], ['HPF', 806.7], ['LPF', 833]]) lab(L, n, x, 46);
    for (let i = 0; i < 4; i++) { const v = 56 * i; L.area(X(643.4), 107.4 + v, X(742), 108.8 + v, BLUE, 0); L.path(X(643.4), 107.4 + v, X(667.4), 113.4 + v, .8); g.fillStyle = BLUE; g.fill(); lab(L, 'BAND ' + (4 - i), 655.4, 110.6 + v, 2.4); lab(L, 'FREQUENCY', 692.4, 136.6 + v); lab(L, 'GAIN', 658, 157 + v); lab(L, 'WIDTH', 727.2, 157 + v); }
    lab(L, 'COMP', 758, 89.6, 1.9); lab(L, 'GATE', 770.5, 89.6, 1.9); scale(L, 763.9, 94.6, 2.54, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23], 1.2); scale(L, 776.3, 94.6, 2.54, [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34], 1.2);
    for (const [n, v, w] of [['COMPRESSOR', 88, 14.4], ['GATE', 108.3, 6.4]]) { lab(L, n, 815.8, v); L.wire([[X(798.5), v + 2.4], [X(798.5), v], [X(815.8) - w, v]], .4, INK); L.wire([[X(815.8) + w, v], [X(833), v], [X(833), v + 2.4]], .4, INK); }
    for (const [n, x, v] of [['ATTACK', 764, 179.8], ['RANGE/RATIO', 764, 207.8], ['HOLD', 798.5, 167], ['THRESHOLD', 798.5, 195], ['MAKE-UP', 798.5, 223], ['RELEASE', 833, 179.8], ['FREQUENCY', 833, 235.8], ['PAN', 764, 299.3], ['DELAY', 798.5, 299.3], ['MONO', 833, 299.3]]) lab(L, n, x, v);
    L.wire([[X(747), 236], [X(801), 236], [X(828), 209.4], [X(850.2), 209.4]], 1.1, BLUE);
    for (const [n, x] of [['A', 870], ['B', 896.4]]) { lab(L, n, x, 46.2); lab(L, 'MIN', x - 5.2, 43.8, 1.8); lab(L, 'MAX', x + 5.4, 43.8, 1.8); }
    lab(L, 'TALK GAIN', 922.7, 60.8, 2.5); lab(L, 'MIN', 917.4, 56.8, 1.8); lab(L, 'MAX', 928, 56.8, 1.8); lab(L, 'TALK MIC', 949.2, 55.8, 2.5); for (let i = 0; i < 12; i++) { const a = (-150 + i * 300 / 11) * Math.PI / 180, x = X(922.5), v = 46.8; L.wire([[x + 7.4 * Math.sin(a), v - 7.4 * Math.cos(a)], [x + 9.2 * Math.sin(a), v - 9.2 * Math.cos(a)]], .35, INK); }
    lab(L, 'INT', 922.5, 67.8); lab(L, 'EXT', 949, 67.8); for (const [n, v] of [['INPUTS', 88], ['OUTPUTS', 108.4]]) { lab(L, 'A', 870, v); lab(L, n, 883.2, v); lab(L, 'B', 896.4, v); }
    for (const [n, x] of [['MASTER', 870], ['MONO', 896.4], ['MONITOR A', 922.6], ['MONITOR B', 949]]) lab(L, n, x, 210); for (const x of [870, 922.6, 949]) { lab(L, 'LEFT', x - 6.4, 215.4, 1.8); lab(L, 'RIGHT', x + 6.3, 215.4, 1.8); }
    for (const x of [870, 902.9, 922.6, 949]) scale(L, x, 220.2, 2.54, MSC, 1.3); for (const x of [870, 896.4, 922.6, 949]) lab(L, 'LEVEL', x, 299.3);
  };
  const FS = [['10', 526.3], ['5', 538.8], ['0', 551.3], ['5', 563.8], ['10', 576.3], ['20', 588.8], ['30', 601.2], ['40', 607.4], ['50', 613.6], ['70', 619.9], ['∞', 626]];
  const dprint = (g, L) => { const y = YD, ln = p => L.wire(p.map(([x, F]) => [X(x), y(F)]), .6, '#122c4c');
    for (const F of [320, 353]) { ln([[278, F], [287, F]]); ln([[497, F], [507.5, F]]); ln([[627.6, F], [635.6, F]]); ln([[846, F], [856, F]]); }
    BANKS.forEach((B, j) => { const x0 = B[0] - 12, x1 = B.at(-1) + 13; B.forEach((x, i) => { if (i % 2) L.area(X(x - 13), y(312.6), X(x + 13.2), y(657), NAVY, 0); FS.forEach(([a, F], n) => { L.area(X(x - 10.4), y(F) - (n == 2 ? .5 : .3), X(x + 8.6), y(F) + (n == 2 ? .5 : .3), '#c8d3de', 0); L.t(a, X(x + 11), y(F), 1.9, n % 2 ? INK : YEL); });
        lab(L, 'INPUT', x - 7.6, y(422.2), 1.6); lab(L, 'COMP', x + 5, y(422.2), 1.6); lab(L, 'GATE', x + 5, y(442.4), 1.6); scale(L, x - 1.4, y(427.4), 2.55, ['+20', '+15', '+10', '+5', '0', '-5', '-10', '-15', '-20', '-25', '-30', '-35'], 1.15); scale(L, x + 10.2, y(427.4), 2.55, [1, 4, 8, 13, 21], 1.15); });
      L.path(X(x0), y(312.6), X(x1), y(657), 1.4); g.strokeStyle = '#122c4c'; g.lineWidth = .6 * L.s; g.stroke(); });
    L.path(X(507.5), y(312.6), X(627.6), y(360.2), 1.4); g.strokeStyle = '#122c4c'; g.lineWidth = .6 * L.s; g.stroke(); lab(L, 'ASSIGNABLE CONTROL', 585.2, y(317.2), 2.8, YEL); lab(L, 'HD96-24', 567.4, y(647), 4.2, INK); };
  for (const [a, c] of [[0, PW / 3], [PW / 3, PW * 2 / 3], [PW * 2 / 3, PW]]) { u.print(a, 0, c, LU, BLUE, uprint, 12); d.print(a, 0, c, DL, BLUE, dprint, 12); }
  u.screws([67.1, 166.1, 265.1].flatMap(F => [[X(28.4), (F - F0) * S2], [X(1000.7), (F - F0) * S2]]), 2.6, '#0d0e10'); d.screws([[X(28.4), YD(355)], [X(1000.7), YD(355)], [X(28.4), YD(505)], [X(1000.7), YD(505)], [X(28.4), YD(640)], [X(1000.7), YD(640)]], 2.6, '#0d0e10');

  /* ---- parts ---- */
  const flat = l => l.map(q => ({ ...q, flat: 1 })), P1 = { press: 1, zoom: 5 }, K = { turn: 1, press: 0, zoom: 5 };
  const key = (c, w = 13.6, h = 10.2, r = 3) => flat([S(b.rbox(w + 3, h + 2.9, 1.9, r + 1.2, hole, .3)), S(b.rbox(w, h, 3.2, r, pl(c, 1.35), .8))]), round = c => flat([S(b.cyl(7.5, 1.9, hole)), S(b.cyl(6.1, 3.4, pl(c, 1.35), 5.5))]);
  const words = (p, list) => { for (const [a, x, y, z = 2.1, c = '#2a2c30'] of list) { const w = 13, h = 9, map = tex(w * 14, h * 14, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle = c; if (typeof a == 'function') { g.lineWidth = 7; return a(g, w * 7, h * 7); } g.font = `600 ${z * 1.32 * 14}px ${b.FONT}`; const q = String(a).split('\n'); q.forEach((v, i) => g.fillText(v, w * 7, h * 7 + (i - (q.length - 1) / 2) * z * 1.25 * 14)); }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; p.put(m, x, y, 3.8); } };
  const wrow = (p, xs, y, a, z) => { const x0 = xs[0] - 8, x1 = xs.at(-1) + 8, w = x1 - x0, h = 6, s = Math.min(12, 4096 / w), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2c30'; g.font = `600 ${z * 1.32 * s}px ${b.FONT}`; xs.forEach(x => g.fillText(a, (x - x0) * s, h * s / 2)); }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; p.put(m, (x0 + x1) / 2, y, 3.8); };
  const tri = q => (g, x, y) => { const p = { '◀': [[-20, 0], [14, -18], [14, 18]], '▶': [[20, 0], [-14, -18], [-14, 18]], '▲': [[0, -18], [-20, 14], [20, 14]], '▼': [[0, 18], [-20, -14], [20, -14]] }[q]; g.beginPath(); p.forEach(([a, c]) => g.lineTo(x + a, y + c)); g.fill(); }, dot = (g, x, y) => { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); };
  const slope = s => (g, x, y) => { g.beginPath(); g.moveTo(x - s * 48, y + 22); g.lineTo(x - s * 18, y - 18); g.lineTo(x + s * 48, y - 18); g.stroke(); }, phi = (g, x, y) => { g.beginPath(); g.arc(x, y, 18, 0, 7); g.moveTo(x - 20, y + 24); g.lineTo(x + 20, y - 24); g.stroke(); };
  const uk = (id, list) => { const by = {}; for (const [n, x, v, c] of list) (by[c || GY] ??= []).push([n, x, v]); for (const c in by) u.many(id, by[c].map(([, x, v]) => [X(x), v]), key(c), P1); words(u, list.map(([n, x, v]) => [n, X(x), v])); };
  const lamp = (c, h = 5.2) => ({ ...S(b.cyl(7.6, h, glow(c), 7)), ink: 1 });
  const knob = (c, tip = '#7c7d80') => [{ ...S(b.cyl(9.7, 1.9, hole)), flat: 1 }, ...(c ? [lamp(c)] : [S(b.cyl(7.6, 5, pl('#1b1c1e'), 7))]), ...b.cap(6.9, 6.4, 18.6, null, '#26272a').map(l => (l.geo.translate(0, 0, 0), l)), { ...S(b.cyl(5.2, .3, pl(tip), 5)), geo: b.cyl(5.2, .5, pl(tip), 5).geometry.translate(0, 0, 18.6 * U), flat: 1 }];
  const OR = '#ff8a2a', GR = '#38e04a', RE = '#ff3a55', CY = '#2ba4ff', YW = '#ffe32e', kn = (p, id, x, v, c, y = Y) => p.many(id, [[X(x), y(v)]], knob(c), K);
  const meter = (p, id, xs, v, n, h, cols, y = Y, w = 6.8) => { const map = tex(40, n * 16, (g, W1, H1) => { g.fillStyle = '#0c0e0f'; g.fillRect(0, 0, W1, H1); for (let i = 0; i < n; i++) { g.fillStyle = cols(i); g.fillRect(W1 * .22, H1 * (i + .24) / n, W1 * .56, H1 * .52 / n); } }); p.many(id, xs.map(x => [X(x), y(v)]), [S(b.rbox(w, h, 1.9, .8, hole, .1)), { geo: new T.PlaneGeometry((w - .8) * U, (h - 1) * U).translate(0, 0, 2.7 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 4 }); };
  const G1 = '#39e04c', OFFL = '#2c3331', R1 = '#e83a3a', O1 = '#ef8a2c';

  /* ---- touch screen ---- */
  u.many('tscreen', [[X(305.4), (166.1 - F0) * S2]], [S(b.rbox(519.6, 311, 1.6, 8, pl('#0d1a26'), .8)), { ...S(b.rbox(479, 271, .2, .6, hole, .05), 1.6), flat: 1 }], { press: 0, zoom: 3 });
  const scr = k.screen(476 * U, 267.8 * U, 1920, (g, w, h, q) => { g.setTransform(w / HD.W, 0, 0, h / HD.H, 0, 0); HD.draw(g, q.id || 'work/console', q.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'tscreen'; u.put(scr, X(305.4), (166.1 - F0) * S2, 2.8);

  /* ---- upper right ---- */
  u.many('usbfront', [[X(608), 45.7]], b.usbA(), { zoom: 4 });
  meter(u, 'cfgmeter', [651.7, 664.4], 45.8, 12, 33, i => i > 2 ? G1 : OFFL);
  uk('klink', [['LINK', 693, 32.5, PK]]); uk('ktalk', [['TALK', 721.9, 32.5, GN]]); uk('dirmute', [['DIR\nMUTE', 693, 58, RD]]); uk('insert', [['INSERT', 721.9, 58, BL]]); uk('p48', [['48 V', 754.2, 58, RD]]); uk('phase', [[phi, 780.6, 58, BL]]); uk('hpfon', [[slope(1), 806.7, 58, GN]]); uk('lpfon', [[slope(-1), 833, 58, GN]]);
  kn(u, 'gain', 754.2, 33, OR); kn(u, 'trim', 780.6, 33, GR); kn(u, 'hpf', 806.7, 33, RE); kn(u, 'lpf', 833, 33, RE);
  uk('asspage', [[tri('◀'), 594.5, 93.4, PK], [tri('▶'), 620.9, 93.4]]); [OR, OR, GR, GR, OR, OR, CY, CY].forEach((c, i) => kn(u, 'assrot', 594.5, 119 + 25.45 * i, c)); uk('asskey', row(0, 8, 1).map(i => [dot, 620.9, 118.8 + 25.45 * i, [0, 1, 2, 4].includes(i) ? PK : GY]));
  uk('eqon', [['ON', 727.2, 93.4, GN]]); uk('shape4', [['SHAPE', 727.2, 118.8, PK]]); uk('shape1', [['SHAPE', 727.2, 286.6]]); [CY, GR, YW, OR].forEach((c, i) => { kn(u, 'eqfreq', 692.4, 123.4 + 56 * i, c); kn(u, 'eqgain', 657.9, 143.6 + 56 * i, c); kn(u, 'eqwidth', 727.2, 143.6 + 56 * i, c); });
  meter(u, 'compgr', [757.6], 108.6, 12, 33, i => i > 2 ? G1 : OFFL); meter(u, 'gatega', [770.3], 108.6, 12, 33, i => i > 2 ? G1 : OFFL);
  uk('compsel', [['SEL', 798.5, 97.4, BL]]); uk('compon', [['ON', 833, 97.4, GN]]); uk('gatesel', [['SEL', 798.5, 117.8]]); uk('gateon', [['ON', 833, 117.8]]); uk('dynmode', [['MODE', 764, 138.4, PK]]); uk('knee', [['KNEE', 764, 222.5, PK]]); uk('scon', [['ON', 764, 247.7, GN]]); uk('sclisten', [['LISTEN', 798.5, 247.7, PK]]); uk('scwidth', [['WIDTH', 833, 247.7, PK]]);
  for (const [id, x, v, c] of [['attack', 764, 166.5, RE], ['ratio', 764, 194.6, RE], ['hold', 798.5, 154, RE], ['threshold', 798.5, 182.2, OR], ['makeup', 798.5, 210.2, OR], ['release', 833, 166.5, RE], ['scfreq', 833, 222.6, RE], ['pan', 764, 286.5, OR], ['delay', 798.5, 286.5, OR], ['monolev', 833, 286.5, OR]]) kn(u, id, x, v, c);
  uk('stereobus', [['STEREO', 764, 311.4, PK]]); uk('delayon', [['ON', 798.5, 311.4, GN]]); uk('monobus', [['MONO', 833, 311.4, PK]]);
  const dotk = [{ ...S(b.cyl(9.7, 1.9, hole)), flat: 1 }, lamp(OR), ...b.cap(6.9, 6.2, 18.6, '#ffffff', '#141516')]; u.many('hplevel', [[X(870), 33], [X(896.4), 33]], b.turned(dotk, 1), K); uk('hpmute', [['MUTE', 870, 58], ['MUTE', 896.4, 58, RD]]);
  u.many('talkgain', [[X(922.5), 46.8]], b.turned(b.cap(6, 5.2, 14, '#ffffff', '#141516'), 1), K); u.many('talkmic', [[X(949.3), 37.2]], b.xlrF({ latchC: '#e6e8e8' }), { zoom: 5 }); u.screws([[X(939.5), 26.8], [X(959.4), 46.7]], 2.3, '#c9cccd');
  uk('talkint', [['TALK', 922.6, 77]]); uk('talkext', [['TALK', 949, 77, GN]]); uk('oscint', [['OSC', 922.6, 97.4]]); uk('oscext', [['OSC', 949, 97.4, PK]]);
  uk('pflin', [['PFL', 870, 97.4], ['PFL', 896.4, 97.4, PK]]); uk('pflout', [['PFL', 870, 117.8], ['PFL', 896.4, 117.8, PK]]); uk('soloadd', [['ADD', 870, 138.2], ['ADD', 896.4, 138.2, PK]]); uk('soloclear', [['CLEAR', 870, 158.7], ['CLEAR', 896.4, 158.7, YL]]);
  uk('outswap', [['OUT\nSWAP', 949, 117.8, PK]]); uk('monitortb', [['TALK\nBACK', 922.6, 138.2], ['TALK\nBACK', 949, 138.2, GN]]); uk('monst', [['ST', 922.6, 158.7], ['ST', 949, 158.7, PK]]); uk('dim', [['DIM', 922.6, 179], ['DIM', 949, 179, GN]]);
  uk('mastermute', [['MUTE', 870, 199.3], ['MUTE', 896.4, 199.3]]); uk('monmute', [['MUTE', 922.6, 199.3], ['MUTE', 949, 199.3, RD]]);
  const mc = i => i < 3 ? R1 : i < 6 ? O1 : G1; meter(u, 'mastermeter', [863.6, 876.3, 896.4], 244.5, 20, 53, mc); meter(u, 'monmeter', [916.2, 929, 942.6, 955.4], 244.5, 20, 53, mc);
  kn(u, 'masterlev', 870, 286.5, OR); kn(u, 'masterlev', 896.4, 286.5, YW); kn(u, 'monlev', 922.6, 286.5, OR); kn(u, 'monlev', 949, 286.5, OR); uk('masterco', [['C/O', 870, 311.4], ['C/O', 896.4, 311.4]]); uk('monco', [['C/O', 922.6, 311.4], ['C/O', 949, 311.4, RD]]);

  /* ---- fader part ---- */
  const xy = (xs, F) => xs.map(x => [X(x), YD(F)]), WH = '#f1f3f5';
  for (const [xs, c] of [[ALL.slice(0, 16), '#ff9a2c'], [[...BANKS[2], ...BANKS[3].filter((_, i) => i != 2)], WH], [[BANKS[3][2]], '#ff9a2c']]) d.many('srot', xy(xs, 328.9), knob(c, '#4a4b4e'), K);
  d.many('srotkey', xy(ALL, 350.4), key(RD), P1); BANKS.forEach(B => words(d, B.map(x => [dot, X(x), YD(350.4)])));
  const lcd = (id, x, F, w, n, h = 34.2) => d.many(id, [[X(x), YD(F)]], flat([S(b.rbox(w, h, 2.2, 1.6, pl('#071522'), .2)), ...row(-(n - 1) / 2 * 26.4, n, 26.4).map(q => S(b.box(24.4, 26.6, .9, pl('#0a2f4a')), 2.15, q))]), { press: 0, zoom: 4 });
  lcd('slcd', 172.5, 382.1, 216.3, 8); lcd('slcd', 393.5, 382.1, 216.3, 8); lcd('slcd', 740.9, 382.1, 216.3, 8); lcd('slcd', 909.5, 382.1, 110.6, 4); lcd('glcd', 567.4, 382.1, 110.6, 4); lcd('glcd', 567.4, 458.2, 110.6, 4); lcd('glcd', 567.4, 533.9, 110.6, 4); lcd('aclcd', 527.9, 333.8, 31.7, 1);
  d.many('sel', xy(ALL, 413.6), round(BL), P1); d.many('mute', xy(ALL, 468.7), key(RD), P1); d.many('solo', xy(ALL, 489.2), key(YL, 13.8, 10.2, 4.6), P1); BANKS.forEach(B => { const xs = B.map(X); wrow(d, xs, YD(413.6), 'SEL', 2); wrow(d, xs, YD(468.7), 'MUTE', 2.2); wrow(d, xs, YD(489.2), 'SOLO', 2.2); });
  meter(d, 'smeter', ALL.map(x => x - 7.9), 441.6, 12, 33, i => i < 1 ? R1 : i < 3 ? O1 : G1, YD); meter(d, 'scomp', ALL.map(x => x + 4.8), 433.9, 5, 15, i => i < 3 ? G1 : R1, YD); meter(d, 'sgate', ALL.map(x => x + 4.8), 451.6, 5, 15, i => i < 3 ? G1 : OFFL, YD);
  d.many('acarrows', xy([605.6], 336.4), key(PK), P1); d.many('acarrows', [[X(585.2), YD(326.1)], [X(564.7), YD(336.4)], [X(585.2), YD(346.5)]], key(GY), P1); words(d, [['▲', 585.2, 326.1], ['▼', 585.2, 346.5], ['◀', 564.7, 336.4], ['▶', 605.6, 336.4]].map(([n, x, F]) => [tri(n), X(x), YD(F)]));
  for (const F of [413.6, 489.2, 565.3]) { d.many('gkey', xy(MIDX, F), round(BL), P1); words(d, MIDX.map(x => [dot, X(x), YD(F)])); }
  d.many('home', xy([528.1], 586.9), key(PK), P1); d.many('tap', xy([554.3], 586.9), key(GY), P1); d.many('gpage', xy([580.6], 586.9), key(GY), P1); d.many('gpage', xy([607], 586.9), key(PK), P1); words(d, [['HOME', X(528.1), YD(586.9)], ['TAP', X(554.3), YD(586.9)], [tri('◀'), X(580.6), YD(586.9)], [tri('▶'), X(607), YD(586.9)]]);
  const fcap = () => { const m = pl('#1c1c1e'), pr = [[-12, 3], [-12.4, 9], [-11, 13.8], [-7, 13], [-3.4, 10.4], [0, 9.7], [3.4, 10.4], [7, 13], [11, 13.8], [12.4, 9], [12, 3]], o = b.extrude(b.shape(pr), 11.4, m, 1); o.geometry.translate(0, 0, -5.7 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); return [{ geo: o.geometry, mat: m }, { ...S(b.cyl(3.5, .3, pl('#eceff1', 2)), 9.9), flat: 1 }, { ...S(b.box(6.6, .7, .1, pl('#111')), 10.3), flat: 1 }, S(b.box(1.6, 8, 5, hole))]; };
  d.many(null, xy(ALL, 578.6), [S(b.rbox(2.6, 107, .3, 1, hole, .05))], { z: 1 }); const fy = ALL.map((x, i) => [X(x), YD(526.3 + POS[i] * 10)]); d.many('fader', fy, fcap(), { press: 0, zoom: 5 });

  /* ---- headphone sockets under the armrest ---- */
  for (const x of [76, 950.4]) { const g = k.group(scene, (x - W / 2) * U, 30.5 * U, zF(650)); g.rotation.x = .55; const p = b.panel(g, 'left', 30, 26, 1, 0, 0, 0); p.many('hpsocket', [[15, 13]], b.trs({ r: 9.6, r2: 6.6 }), { zoom: 4 }); }

  /* ================= rear ================= x from the left as seen from behind, H = height */
  const RW = W - 60, rg = k.group(scene, 0, 93.6 * U, zF(36)), r = b.panel(rg, 'right', RW, 156.8, 1, 0, 0, -.4), RX = X1 => 406.1 + X1 * .28556 - 30, RY = Y1 => 172 - (161.8 - Y1 * .28556), px = p => p / 1.9455 - 30, py = p => 172 - (352 - p / 1.9455);
  r.print(0, 0, RW, 156.8, '#1b1c1f', (g, L) => { const f = (a, c, e, d) => { L.path(RX(a), RY(c), RX(e), RY(d), 1.8); g.strokeStyle = '#cfd2d4'; g.lineWidth = .4 * L.s; g.stroke(); }, t = (a, x, y, z = 2.5, al, c = '#e8eaec') => L.t(a, RX(x), RY(y), z, c, al);
    for (const q of [[28, 25, 157, 168], [170, 25, 487, 168], [500, 25, 1079, 168], [1092, 25, 1207, 168], [1220, 25, 1981, 168], [28, 183, 157, 315], [170, 183, 487, 315], [500, 183, 622, 315], [636, 183, 897, 315], [911, 183, 1079, 315], [1092, 183, 1207, 315], [1220, 183, 1981, 315], [28, 329, 303, 479], [1308, 329, 1714, 479], [1728, 329, 1981, 479]]) f(...q);
    L.path(RX(329), RY(329), RX(1282), RY(479), 3); g.strokeStyle = '#34373a'; g.lineWidth = .4 * L.s; g.stroke();
    const bx = (a, x, y, z = 2.7) => { const w = a.length * z * .42; L.area(RX(x) - w, RY(y) - 2, RX(x) + w, RY(y) + 2, '#1b1c1f', 0); t(a, x, y, z); };
    [['ETHERNET', 92, 33], ['SNAKE 1', 430, 33], ['AES3', 789, 33], ['TALKBACK', 1149, 33], ['HDMI 2', 99, 191], ['SNAKE 2', 430, 191], ['DIAGNOSTICS', 561, 191], ['MIDI', 766, 191], ['WORD CLOCK 75R', 995, 191], ['HDMI 1', 1155, 191], ['FADER PORT', 168, 338], ['ULTRANET 2', 421, 341], ['ULTRANET 1', 1189, 341], ['AES50', 1511, 338], ['USB HUB', 1854, 338], ['MODULE 2', 644, 445], ['MODULE 1', 967, 445]].forEach(q => bx(...q));
    for (let i = 0; i < 8; i++) { bx('IN ' + (8 - i), 1283 + 91.1 * i, 33); bx('OUT ' + (8 - i), 1283 + 91.1 * i, 191); }
    for (const [i, s] of [[0, 'SYNC'], [1, '3 & 4'], [2, '1 & 2']]) { const x = 561 + 182 * i; t('OUT', x, 33, 2.4); t('IN', x + 91, 33, 2.4); t(s, x + 46, 160, 2.4); }
    for (const y of [0, 142]) { t('OPTICAL', 236, y ? 306 : 160, 2.4); t('COPPER', 332, y ? 306 : 160, 2.4); t('OPTICAL', 402, y + 96, 1.8); t('COPPER', 455, y + 96, 1.8); t('OK', 429, y ? 251 : 113, 1.8); t('ERROR', 429, y ? 268 : 131, 1.8); }
    ['IN', 'OUT', 'THRU'].forEach((a, i) => t(a, 693 + 73.4 * i, 306, 2.4)); t('OUT', 958, 306, 2.4); t('IN', 1031, 306, 2.4); for (const x of [0, 1686]) { t('SERVICE', 68 + x, 426, 1.8); t('RECOVERY', 266 + x, 426, 1.8); L.usb(RX(168 + x), RY(362), 4.6, '#e8eaec'); } [4, 3, 2, 1].forEach((n, i) => t(n, 1374 + 91 * i, 352, 2.4));
    for (const [n, x] of [[2, 297], [1, 533]]) { L.t('AC/POWER ' + n, px(x), py(572), 2.7, '#e8eaec'); L.path(px(x - 33), py(580), px(x + 33), py(633), 1.4); g.strokeStyle = '#2e3134'; g.stroke(); }
    L.t('HD96-24', px(718), py(545), 3.4, '#e8eaec'); }, 12);
  const o5 = { zoom: 4 }, at = (xs, y) => [].concat(xs).map(x => [RX(x), RY(y)]), rs = (id, xs, y, l) => r.many(id, at(xs, y), l, o5), LC = { latchC: '#a9acae' }, sc = (xs, y) => r.screws(at(xs, y).flatMap(([x, Y1]) => [[x - 10, Y1 - 10], [x + 10, Y1 + 10]]), 2.2, '#c9cccd'), led = (id, p, c) => r.led(id, p.map(([x, y]) => [RX(x), RY(y)]), c, 1, 1.1);
  for (const x of [297, 533]) { const cx = px(x), cy = py(476), R = 43.6; r.many('fan', [[cx, cy]], [{ ...S(b.cyl(R, .3, hole)), flat: 1 }, S(b.cyl(15, 1.4, pl('#1c1d1f')))], o5); r.many('fan', [[cx, cy]], [...[15, 21, 27, 33, 39, 43].map(q => S(b.ring(q, q - 1.2, 1.4, CHROME), 3)), ...[45, 135].map(a => { const o = b.box(116, 1.6, 1.4, CHROME); o.geometry.rotateZ(a * Math.PI / 180); return S(o, 4.6); })], o5); r.screws([[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, c]) => [cx + a * 41, cy + c * 41]), 3.4, '#c9cccd');
    r.many('mainsw', [[px(x - 18), py(606)]], b.rocker(9.4, 21), o5); r.many('mainsin', [[px(x + 14), py(606)]], b.iec(1).map(l => l), o5); r.screws([[px(x - 42), py(606)], [px(x + 42), py(606)]], 2.2, '#5a5d60'); }
  const dpl = c => S(b.rbox(26, 31, 1, 1.4, metal(c, .5, .6), .2)), eth = (c = '#1d1f21') => [dpl(c), ...b.ether({}).map(l => (l.geo.translate(0, 0, .8 * U), l)), S(b.rbox(9.6, 5.4, 4.6, 1.6, metal('#8b8e90', .4), .5), 0, 0, 12.6)], opt = () => [dpl('#b9bcbe'), S(b.ring(11.6, 10, 3, pl('#2a2c2e')), .8), S(b.cyl(10, 1.4, pl('#3b3d40')), .8), { ...S(b.box(10, 6, .2, hole), 2.2, 0, 3), flat: 1 }, { ...S(b.box(6, 5, .2, hole), 2.2, 0, -3), flat: 1 }];
  rs('ethernet', 92, 96, eth()); for (const [id, y] of [['snake', 96], ['snake', 242]]) { rs(id, 236, y, opt()); rs(id, 332, y, eth()); } for (const y of [0, 138]) { led('snake', [[402, 113 + y], [455, 113 + y]], '#39e04c'); led('snake', [[402, 131 + y], [455, 131 + y]], '#ff3b3b'); }
  const A3 = [561, 743, 925]; rs('aesout', A3, 96, b.xlrM()); rs('aesin', A3.map(x => x + 91), 96, b.xlrF(LC)); sc([...A3, ...A3.map(x => x + 91)], 96); led('aesout', A3.map(x => [x - 36, 131]), '#ff3b3b'); led('aesin', A3.map(x => [x + 55, 131]), '#39e04c'); rs('tbin', 1149, 96, b.xlrF(LC)); sc(1149, 96);
  const I8 = row(1283, 8, 91.1); rs('linein', I8, 96, b.xlrF(LC)); rs('lineout', I8, 242, b.xlrM()); sc(I8, 96); sc(I8, 242); led('linein', I8.map(x => [x - 36, 131]), '#ff3b3b'); led('lineout', I8.map(x => [x - 36, 277]), '#ff3b3b');
  rs('hdmi', [92, 1149], 242, [S(b.ring(12, 10.4, 2.6, metal('#b9bcbe', .4))), S(b.cyl(10.4, 1.2, pl('#101112'))), S(b.rbox(15.4, 6.6, 1, 1.4, metal('#7b7e80', .5), .2), 1.2), { ...S(b.box(13.4, 4.4, .1, hole), 2.25), flat: 1 }]); sc([92, 1149], 242);
  rs('diagnostics', 561, 256, [S(b.rbox(17, 8.4, 2.4, 2.4, metal('#9a9da0', .5), .4)), { ...S(b.rbox(14.6, 6.2, .1, 1.8, hole, .02), 2.4), flat: 1 }, { ...S(b.join ? { geometry: b.join([...row(-5, 5, 2.5).map(x => b.cyl(.5, .3, pl('#ccc')).geometry.translate(x * U, 1.2 * U, 0)), ...row(-3.75, 4, 2.5).map(x => b.cyl(.5, .3, pl('#ccc')).geometry.translate(x * U, -1.2 * U, 0))]), material: metal('#cfc9a8') } : 0, 2.5), flat: 1 }]); r.screws(at([516, 604], 256), 2, '#8b8e90');
  rs('midi', row(693, 3, 73.4), 243, b.din5()); rs('wordclock', [958, 1031], 249, [S(b.ring(7.6, 5.4, 2, CHROME)), S(b.ring(5.6, 4.4, 8, CHROME)), S(b.cyl(4.4, .6, pl('#e6e6e2'))), S(b.cyl(.8, 5, metal('#d8b45a')))]);
  for (const x of [0, 1686]) { const id = x ? 'usbhub' : 'faderport'; rs(id, [134 + x, 203 + x], 415, [S(b.rbox(15.4, 1, .1, .2, hole)), S(b.usbA()[0] ? b.rbox(16, 7.8, 1.6, .6, metal('#9a9da0', .5), .2) : 0, 0, 0, 0)]); rs(id, [134 + x, 203 + x], 445, [S(b.rbox(16, 7.8, 1.6, .6, metal('#9a9da0', .5), .2))]); for (const y of [415, 445]) r.many(null, at([134 + x, 203 + x], y), [{ ...S(b.box(13.2, 4.8, .1, hole), 1.8), flat: 1 }, { ...S(b.box(11, 1.8, .6, pl('#3f6db0')), 1.8, 0, .8), flat: 1 }]); rs('service', 67 + x, 455, [S(b.rbox(7.4, 2.6, .8, 1, metal('#75787a', .5), .1)), { ...S(b.box(5.6, 1.2, .1, hole), .85), flat: 1 }]); rs('recovery', 265 + x, 441, [{ ...S(b.cyl(1.7, .4, hole)), flat: 1 }]); }
  const up = [420, 1190]; const plain = () => [S(b.ring(11.6, 10.4, 2.4, metal('#c2c6c5', .35))), ...b.ether().slice(1), S(b.rbox(9.6, 5.4, 4.4, 1.7, metal('#c4c7c9', .4), .5), 0, 0, 12.6)]; rs('ultranet', up, 414, plain()); r.screws(up.flatMap(x => [[RX(x - 35), RY(380)], [RX(x + 35), RY(450)]]), 2.2, '#c9cccd'); led('ultranet', up.map(x => [x - 25, 366]), '#39e04c'); led('ultranet', up.map(x => [x + 25, 366]), '#ff3b3b');
  const a5 = row(1374, 4, 91); rs('aes50', a5, 414, plain()); r.screws(a5.flatMap(x => [[RX(x - 35), RY(380)], [RX(x + 35), RY(450)]]), 2.2, '#c9cccd'); led('aes50', a5.map(x => [x - 25, 366]), '#39e04c'); led('aes50', a5.map(x => [x + 25, 366]), '#ff3b3b');
  rs('module', [643, 967], 388, [S(b.rbox(71.6, 20.4, 1, 1.4, metal('#a9acaf', .5, .6), .2))]); r.screws(at([503, 783, 827, 1107], 389), 2.3, '#5a5d60'); r.screws(at([343, 1267], 404), 3, '#d4d7d8'); r.screws([[487, 446], [1122, 446]].map(([x, y]) => [RX(x), RY(y)]), 2.6, '#8b8e90');
  r.screws([125, 319, 514, 708, 902, 1097, 1291, 1485, 1680, 1874].map(p => [px(p), py(364)]), 2.6, '#2a2c2e'); r.screws([[98, 422], [98, 607], [1901, 422], [1901, 607]].map(([a, c]) => [px(a), py(c)]), 2.6, '#2a2c2e');
  /* sloped face with the lamp sockets */
  { const len = Math.hypot(48.5, 43.8), g = k.group(scene, 0, 193.9 * U, zF(60.25)); g.rotation.x = Math.atan2(48.5, 43.8); const p = b.panel(g, 'right', RW, len, 1, 0, 0, -.3), y = H => (215.8 - H) * len / 43.8, lx = [268, 1733].map(px); p.print(0, 0, RW, len, '#1b1c1f', (g, L) => lx.forEach(x => { L.t('LAMP', x, y(195.3), 2.7, '#e8eaec'); L.t('12V ⎓ 5W', x, y(191), 2.3, '#e8eaec'); }), 8);
    p.many('lamp', lx.map(x => [x, y(207.5)]), [S(b.ring(11, 9.6, 2, pl('#1a1a1a'))), S(b.ring(9.6, 8.1, 3.4, pl('#303030'))), S(b.cyl(8.1, 2.4, pl('#1c1c1c'))), { ...S({ geometry: b.join([[-3.8, 2.4], [3.8, 2.4], [-3.2, -3], [3.2, -3]].map(([x, y]) => b.cyl(1.2, .1, hole).geometry.translate(x * U, y * U, 0))), material: hole }, 2.5), flat: 1 }], o5); p.screws(lx.flatMap(x => [[x - 9.8, y(214)], [x + 9.8, y(200.4)]]), 2.2, '#c9cccd'); }
}

const up = (x, v) => { const F = F0 + v / S2; return [(x - W / 2) * U, (H0 - (F - F0) * 1.0065) * U, zF(F)]; }, dn = (x, F) => [(x - W / 2) * U, HF * U, zF(F)], rr = (x, H) => [(W / 2 - x) * U, H * U, zF(36)];
const VIEWS = {
  all: { n: 'Overview', az: -20, el: 38, d: 15.4, t: [0, 1, 0] }, top: { n: 'From the front', az: 0, el: 48, d: 13.6, t: [0, 1, 0] },
  screen: { n: 'Touch screen', az: 0, el: 45, d: 6.6, t: up(305, 174) }, detail: { n: 'Channel controls', az: 0, el: 45, d: 5.6, t: up(772, 176) }, eq: { n: 'Equaliser', az: 0, el: 45, d: 3.7, t: up(660, 176) }, dyn: { n: 'Dynamics', az: 0, el: 45, d: 3.4, t: up(800, 176) }, mon: { n: 'Monitors and master', az: 0, el: 45, d: 3.9, t: up(906, 176) },
  bank1: { n: 'Faders, bank 1', az: 0, el: 66, d: 4.6, t: dn(172, 480) }, mid: { n: 'Shortcut keys', az: 0, el: 66, d: 4, t: dn(567, 460) }, bank4: { n: 'Faders, banks 3 and 4', az: 0, el: 66, d: 5, t: dn(810, 480) },
  rear: { n: 'Rear', az: 180, el: 8, d: 13, t: [0, 1.5, 0] }, rin: { n: 'Rear, inputs and outputs', az: 180, el: 4, d: 4.4, t: rr(830, 95) }, rnet: { n: 'Rear, networks and clock', az: 180, el: 4, d: 4.4, t: rr(560, 95) }, rpow: { n: 'Rear, power', az: 180, el: 4, d: 4, t: rr(213, 95) }, side: { n: 'Side', az: 90, el: 4, d: 10, t: [0, 1.6, 0] },
};
Guide({
  title: 'Midas HD96-24', maker: 'Midas', example: 'phantom power', dist: 15.4, center: [0, 1, 0], floor: 0, views: VIEWS,
  intro: 'Every key, knob, screen page and connector of the Midas HD96-24 digital live mixer (Heritage-D), explained from the manual. It has 144 input channels, 28 faders and a 21 inch touch screen. Size 1028 x 719 x 352 mm.',
  manual: { url: MANUAL.url, name: 'Official HD96-24 user manual (PDF)', date: MANUAL.date, page: p => MANUAL.url + '#page=' + p, label: p => 'manual page ' + p }, sources: SOURCES,
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any key, knob, screen or socket to read what it does. New to this mixer? Start with SEL on a channel. The controls at the right of the touch screen then belong to that channel.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Sizes and positions come from the size drawing in the quick start guide. The prints come from Midas\' photos, laid flat over that drawing. The logos are left out.',
});
}
