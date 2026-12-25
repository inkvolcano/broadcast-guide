/* Midas HD96-AIR: 3D model and the Guide() call. Content is in content.js, the touch screen in ../midas-hd96/display.js.
   Scale: U scene units per mm. X = mm from the left edge of the console, F = mm from the rear to the front, H = mm above the table.
   Sizes and positions: vector drawing on page 27 of the quick start guide (top and front view). Prints, colors, the rear and the shape of the sides: Midas' photos, laid flat over that drawing. */
{
const U = 1 / 100, W = 805.82, FC = 217.5, F0 = 15, F1 = 406, H0 = 198.6, H1 = 143, S2 = Math.hypot(F1 - F0, H0 - H1) / (F1 - F0), SL = Math.atan2(H0 - H1, F1 - F0), LU = (F1 - F0) * S2, EC = 9;
const BLUE = '#2a4c80', NAVY = '#0c2b43', YEL = '#f0a83c', INK = '#e6edf2';
const RD = '#ff6f80', GN = '#62ea78', CY = '#62e4ff', GY = '#c3c7d3';
const row = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i), zF = F => (F - FC) * U;
/* positions in the enlarged flat photo to mm on the drawing */
const PX = u => (1330 + u / 1.8) / 2.482 - .3 - u * .0015, PF = v => (v / 1.8 - 14) / 2.482 * .987 + 4;

function build(k) {
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), hole = pl('#050607'), BLK = '#25272a';
  const slab = (pts, x, w, m, v = 0, bend) => { const o = b.extrude(b.shape(pts.map(([F, H]) => [-F, H])), w, m, v); o.rotation.y = Math.PI / 2; o.position.set((x - W / 2) * U, 0, -FC * U); if (bend) { const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, bend(p.getZ(i) / U, p.getY(i) / U) * U); o.geometry.computeVertexNormals(); } scene.add(o); return o; };
  const q = (a, c, e, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * a[j] + 2 * u * t * c[j] + t * t * e[j]); });

  /* ================= body ================= */
  const carbon = (() => { const map = tex(64, 64, (g, w, h) => { g.fillStyle = '#1a1b1d'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 4 < 2 ? '#2a2c2f' : '#151618'; g.fillRect(x * 8, y * 8, 8, 8); } }); map.wrapS = map.wrapT = T.RepeatWrapping; map.repeat.set(9, 9); const m = pl('#ffffff').clone(); m.map = map; return m; })();
  const rearTop = q([1, 176], [1, 198.6], [F0, H0]), nose = [...q([F1, H1], [434, 139], [434.2, 122]), ...q([434.2, 122], [434, 110], [428, 104], 5)];
  slab([...rearTop, ...nose, [410, 104], [40, 156], [3, 176]], EC, W - 2 * EC, pl(BLUE));
  slab([[3.4, 176], [3.4, 8.8], [380, 8.8], [411, 98], [411, 104.5], [40, 157]], 41, W - 82, pl(BLK));
  slab([[3.6, 176], [3.6, 150], [40, 150]], EC, W - 2 * EC, pl(BLK));
  const top = [...q([0, 184], [0, 199.2], [12, 199.2]), ...q([402, 143.8], [435, 139], [434.98, 122]), ...q([434.98, 122], [434.5, 95], [416, 93], 6)], arch = [...q([128, 93], [90, 92], [84, 60]), ...q([84, 60], [81, 30], [80, 8.6], 5)], leg = [[3, 8.6], [0, 60], [0, 113]];
  /* the side leans inward below 113 mm, as in the front view */
  const lean = s => (z, H) => { const d = H < 113 ? (113 - H) * 30 / 104.4 : 0, f = Math.min(1, Math.max(0, s > 0 ? 1 - z / 41 : z / 41)); return z + s * d * f; };
  for (const s of [1, -1]) { slab([...top, ...arch, ...leg], s > 0 ? 0 : W - 41, 41, carbon, 0, (z, H) => { const o = s > 0 ? z < 20 : z > 21; let r = lean(s)(z, H); if (!o && H > 100) r = s > 0 ? EC : 41 - EC; return r; });
    const x = s > 0 ? 28.5 : W - 44.5; slab([...q([170, 50], [158, 54], [152, 40]), [154, 12], ...q([157, 8.6], [270, 8.6], [383, 8.6], 2), ...q([383, 8.6], [404, 40], [400, 50], 5)], x, 16, carbon, 4.5); }
  /* blue side walls with their air vents */
  for (const [s, side] of [[-1, 'front'], [1, 'rear']]) { slab([[70, 8.9], [379, 8.9], [409, 98], [409, 103], [70, 120]], s < 0 ? 40 : W - 40.6, .6, pl(BLUE));
    const g = k.group(scene, s * (W / 2 - 39.7) * U, 72 * U, zF(235)), p = b.panel(g, side, 300, 44, 1, 0, 0, 0), M = F => s < 0 ? F - 85 : 385 - F, pts = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 30; i++) { const F = 104 + i * 8.6 + r % 2 * 4; if (F > 350 - r * 2 || (F > 292 && r > 0 && r < 5)) continue; pts.push([M(F), 4 + r * 7]); }
    p.many('vent', pts, [{ ...S(b.rbox(5.4, 2, .3, .9, hole, .05)), flat: 1 }], { zoom: 4 }); p.many('hpsocket', [[M(375), 20]], b.trs({ r: 7.6, r2: 5.4 }), { zoom: 4 }); }
  for (const x of [112.5, W - 112.5]) { const X1 = (x - W / 2) * U; for (const [w, h, d, y, F] of [[41, 21, 7, 28, 392], [36, 12, 16, 14, 383], [29, 12, 24, 6, 380]]) { const f = b.rbox(w, h, d, 2.4, pl('#141516'), 1); f.position.set(X1, y * U, zF(F)); scene.add(f); } const f = b.rbox(31, 36, 9, 2, pl('#0f1011'), 1); f.rotation.x = -Math.PI / 2; f.position.set(X1, 0, zF(38)); scene.add(f); }

  /* ================= top ================= */
  const g1 = k.group(scene, 0, ((H0 + H1) / 2 + .15) * U, zF((F0 + F1) / 2)); g1.rotation.x = SL;
  const PW = W - 2 * EC, u = b.panel(g1, 'top', PW, LU, 1, 0, 0, 0), X = x => x - EC, Y = F => (F - F0) * S2, XU = v => X(PX(v)), YV = v => Y(PF(v));
  const MSC = ['+21', '+18', '+15', '+12', '+9', '+6', '+3', '0', '-3', '-6', '-9', '-12', '-15', '-18', '-21', '-24', '-27', '-30', '-33', '-36'];
  const FS = [['10', 1281], ['5', 1337], ['0', 1393], ['5', 1449], ['10', 1505], ['20', 1560], ['30', 1616], ['40', 1644], ['50', 1672], ['70', 1700], ['∞', 1728]], SX = [637.9, 664, 690.3];
  const uprint = (g, L) => {
    const lab = (a, x, y, z = 2.5, c = INK, al) => L.t(a, XU(x), YV(y), z, c, al);
    for (const [a, c, e, f] of [[45, 121, 281, 633], [45, 648, 281, 1682], [357, 121, 687, 729], [698, 121, 800, 237], [698, 248, 800, 481], [698, 492, 800, 729], [357, 741, 800, 1822]]) L.area(XU(a), YV(c), XU(e), YV(f), NAVY, 1);
    for (const [n, x, y, x1] of [['METERS', 45, 121, 148], ['ASSIGNABLE', 45, 648, 196], ['CHANNELS', 357, 741, 488]]) { L.area(XU(x) - .2, YV(y) - .2, XU(x1), YV(y + 28), BLUE, 0); L.t(n, XU(x) + 2.9, YV(y + 14.5), 3.3, YEL, 'left'); }
    /* seam between the screen part and the right part */
    L.area(XU(318), -2, XU(323), YV(1829), '#05070a', 0); L.area(-1, YV(1814), XU(323), YV(1818), '#0b1526', 0); L.area(-1, YV(1827), XU(323), YV(1830), '#182c4c', 0);
    for (const x of [79, 197]) { lab('LEFT', x, 201, 1.9); lab('RIGHT', x + 57, 201, 1.9); MSC.forEach((a, i) => L.t(a, XU(x + 28.5), Y(72 - 25.2 + i * 2.6), 1.35, INK)); }
    lab('MASTER', 107, 503); lab('MONITOR', 225, 503); lab('USB', 748, 142); lab('5V ⎓ 500mA', 748, 223, 1.6); lab('TALK GAIN', 749, 268); lab('PHONES', 748, 512); for (const y of [381, 630]) { lab('MIN', 722, y, 1.8); lab('MAX', 775, y, 1.8); }
    { const x = X(702.1), y = Y(73); for (let i = 0; i < 10; i++) { const a0 = (-150 + i * 30.6) * Math.PI / 180, a1 = a0 + 24 * Math.PI / 180, P = (r, a) => [x + r * Math.sin(a), y - r * Math.cos(a)]; L.wire([P(7.4, a0), P(8.6, a0), P(8.6, (a0 + a1) / 2), P(8.6, a1), P(7.4, a1)], .3, INK); } }
    for (let i = 0; i < 6; i++) { const x = XU(380 + i * 14), y = YV(440); L.wire([[x - 1, y + 2], [x + 1, y - 2]], .25 + i * .14, INK); } lab('HD96-AIR', 568, 441, 6.2);
    FS.forEach(([a, v], n) => { for (const [c, e] of [[419, 502], [537, 620], [655, 739]]) L.area(XU(c), YV(v) - .28, XU(e), YV(v) + .28, INK, 0); for (const x of [520, 638]) lab(a, x, v, 2.1, n % 2 && n < 9 || n > 4 && n < 10 ? INK : YEL); });
  };
  for (let i = 0; i < 3; i++) u.print(PW * i / 3, 0, PW * (i + 1) / 3, LU, BLUE, uprint, 12);
  const flat = l => l.map(q => ({ ...q, flat: 1 })), P1 = { press: 1, zoom: 5 }, K = { turn: 1, press: 0, zoom: 5 };
  const words = (p, list) => { for (const [a, x, y, z = 2.1, c = '#2a2c30'] of list) { const w = 13, h = 9, map = tex(w * 14, h * 14, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle = c; if (typeof a == 'function') { g.lineWidth = 7; return a(g, w * 7, h * 7); } g.font = `600 ${z * 1.32 * 14}px ${b.FONT}`; const q = String(a).split('\n'); q.forEach((v, i) => g.fillText(v, w * 7, h * 7 + (i - (q.length - 1) / 2) * z * 1.25 * 14)); }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; p.put(m, x, y, 3.8); } };
  const wrow = (p, xs, y, a, z) => { const x0 = xs[0] - 8, x1 = xs.at(-1) + 8, w = x1 - x0, h = 6, s = Math.min(12, 4096 / w), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2c30'; g.font = `600 ${z * 1.32 * s}px ${b.FONT}`; xs.forEach(x => g.fillText(a, (x - x0) * s, h * s / 2)); }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; p.put(m, (x0 + x1) / 2, y, 3.8); };
  const tri = q => (g, x, y) => { const p = { '◀': [[-20, 0], [14, -18], [14, 18]], '▶': [[20, 0], [-14, -18], [-14, 18]], '▲': [[0, -18], [-20, 14], [20, 14]], '▼': [[0, 18], [-20, -14], [20, -14]] }[q]; g.beginPath(); p.forEach(([a, c]) => g.lineTo(x + a, y + c)); g.fill(); }, dot = (g, x, y) => { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); };
  const lamp = (c, h = 5.2) => ({ ...S(b.cyl(7.6, h, glow(c), 7)), ink: 1 });
  const knob = (c, tip = '#7c7d80') => [{ ...S(b.cyl(9.7, 1.9, hole)), flat: 1 }, ...(c ? [lamp(c)] : [S(b.cyl(7.6, 5, pl('#1b1c1e'), 7))]), ...b.cap(6.9, 6.4, 18.6, null, '#26272a').map(l => (l.geo.translate(0, 0, 0), l)), { ...S(b.cyl(5.2, .3, pl(tip), 5)), geo: b.cyl(5.2, .5, pl(tip), 5).geometry.translate(0, 0, 18.6 * U), flat: 1 }];
  const fcap = () => { const m = pl('#1c1c1e'), pr = [[-12, 3], [-12.4, 9], [-11, 13.8], [-7, 13], [-3.4, 10.4], [0, 9.7], [3.4, 10.4], [7, 13], [11, 13.8], [12.4, 9], [12, 3]], o = b.extrude(b.shape(pr), 11.4, m, 1); o.geometry.translate(0, 0, -5.7 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); return [{ geo: o.geometry, mat: m }, { ...S(b.cyl(3.5, .3, pl('#eceff1', 2)), 9.9), flat: 1 }, { ...S(b.box(6.6, .7, .1, pl('#111')), 10.3), flat: 1 }, S(b.box(1.6, 8, 5, hole))]; };
  const meter = (p, id, xs, v, n, h, cols, y = Y, w = 6.8) => { const map = tex(40, n * 16, (g, W1, H1) => { g.fillStyle = '#0c0e0f'; g.fillRect(0, 0, W1, H1); for (let i = 0; i < n; i++) { g.fillStyle = cols(i); g.fillRect(W1 * .22, H1 * (i + .24) / n, W1 * .56, H1 * .52 / n); } }); p.many(id, xs.map(x => [X(x), y(v)]), [S(b.rbox(w, h, 1.9, .8, hole, .1)), { geo: new T.PlaneGeometry((w - .8) * U, (h - 1) * U).translate(0, 0, 2.7 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 4 }); };
  const key = (c, w = 13, h = 9.2, r = 3) => flat([S(b.rbox(w + 3.4, h + 3.6, 1.9, r + 1.4, hole, .3)), S(b.rbox(w, h, 3.2, r, pl(c, 1.35), .8))]), round = c => flat([S(b.cyl(7.9, 1.9, hole)), S(b.cyl(6.4, 3.4, pl(c, 1.35), 5.8))]);
  const uk = (id, list) => { const by = {}; for (const [n, x, F, c] of list) (by[c || GY] ??= []).push([n, x, F]); for (const c in by) u.many(id, by[c].map(([, x, F]) => [X(x), Y(F)]), key(c), P1); words(u, list.map(([n, x, F, , z]) => [n, X(x), Y(F), z])); };
  const kn = (id, x, F, c) => u.many(id, [[X(x), Y(F)]], knob(c, '#9a9ca0'), K), G1 = '#39e04c', OFFL = '#2c3331';

  /* ---- touch screen ---- */
  const sy = Y(216.3); u.many('tscreen', [[X(281), sy]], [S(b.rbox(516, 307.2, 1.6, 8, pl('#08090a'), .6)), { ...S(b.rbox(479, 271, .2, .6, hole, .05), 1.6), flat: 1 }], { press: 0, zoom: 3 });
  const scr = k.screen(478 * U, 268.9 * U, 1920, (g, w, h, s) => { g.setTransform(w / HD.W, 0, 0, h / HD.H, 0, 0); HD.draw(g, s.id || 'work/console', s.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); scr.userData.part = 'tscreen'; u.put(scr, X(280.7), sy, 2.8);

  /* ---- meters and assignable controls ---- */
  const mc = i => i > 10 ? G1 : OFFL; meter(u, 'mastermeter', [553, 565.5], 72, 20, 53, mc); meter(u, 'monmeter', [579.1, 591.8], 72, 20, 53, mc);
  uk('unfoldmaster', [['UNFOLD', 559.2, 120, 0, 1.7]]); uk('unfoldmon', [['UNFOLD', 585.4, 120, 0, 1.7]]);
  const AF = [169.9, 194.8, 219.8, 244.7, 270, 294.7, 319.7, 344.7]; ['#ff2a3a', '#ff2a3a', '#26d04a', '#26d04a', '#d6f02c', '#d6f02c', '#2a52ff', '#2a52ff'].forEach((c, i) => kn('assrot', 559.2, AF[i], c)); uk('asskey', AF.map(F => [dot, 585.4, F, GN]));

  /* ---- USB, talk, phones ---- */
  u.many('usbtop', [[X(701.9), Y(41.7)]], b.usbA(), { zoom: 4 });
  u.many('talkgain', [[X(702.1), Y(73)]], b.turned(b.cap(6, 5.2, 14, '#ffffff', '#1c1d1f'), .1), K); uk('talk', [['TALK', 702.1, 96.3]]);
  u.many('hplevel', [[X(702.1), Y(126.8)]], b.turned([{ ...S(b.cyl(9.3, 1.9, hole)), flat: 1 }, lamp('#d6f02c'), ...b.cap(6.6, 5.9, 18.6, '#ffffff', '#1c1d1f')], .1), K); uk('hpmute', [['MUTE', 702.1, 151, RD]]);

  /* ---- channel faders ---- */
  uk('mute', SX.map(x => ['MUTE', x, 182.4, RD])); u.many('sel', SX.slice(0, 2).map(x => [X(x), Y(244.7)]), round(GY), P1); u.many('sel', [[X(SX[2]), Y(244.7)]], round(CY), P1); words(u, SX.map(x => ['SEL', X(x), Y(244.7), 2]));
  const text = (id, x, F, w, h, draw) => { const s = 12, m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map: tex(w * s, h * s, g => { g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g); }), toneMapped: false })); m.userData.part = id; m.userData.ink = 1; u.put(m, X(x), Y(F), 2.6); }, say = (g, a, x, y, z, c = '#fff') => { g.fillStyle = c; g.font = `600 ${z * 1.32}px ${b.FONT}`; g.fillText(a, x, y); };
  u.many('slcd', [[X(664), Y(213.7)]], flat([S(b.rbox(85, 34.7, 2.2, 3, hole, .2))]), { press: 0, zoom: 5 });
  text('slcd', 664, 213, 78, 24, g => { g.fillStyle = '#050607'; g.fillRect(0, 0, 78, 24); ['Left', 'Right', 'Mono'].forEach((a, i) => { const x = 27 * i; g.fillStyle = '#ff2b33'; g.fillRect(x, 0, 24, 24); g.fillStyle = '#5d92ff'; g.fillRect(x, 19.4, 24, 4.6); g.fillStyle = '#2ce04a'; g.fillRect(x, [10, 5, 14][i], .7, [9.4, 14.4, 5.4][i]); say(g, a, x + 12, 10, 5.2); say(g, a, x + 12, 17, 2.7); say(g, 'MASTER', x + (i == 0 ? 10 : i == 1 ? 14 : 12), 21.8, 2.7); }); });
  u.many(null, SX.map(x => [X(x), Y(330.4)]), [S(b.rbox(2.8, 113, .3, 1, hole, .05))], { z: 1 }); u.many('fader', [1327, 1412, 1327].map((v, i) => [X(SX[i]), YV(v)]), fcap(), { press: 0, zoom: 5 });

  /* ---- shortcut keys ---- */
  u.many('shlcd', [[X(736.8), Y(213.7)]], flat([S(b.rbox(33.1, 376.8, 2.2, 3.4, hole, .2))]), { press: 0, zoom: 3 });
  const B1 = '#5d9bff', GR = '#79f04a', R1 = '#ff2b33', OR = '#ff7a2e'; [...[1, 3, 5, 7].map(i => ['POP ' + i, B1, 'POP ' + (i + 1), B1]), ['Talk\nGroup 1', GR, 'Talk\nGroup 2', GR], ['INs', '#a6f6ff', 'OUTs', GR], ['HD24\nMode', GR, 'Pro Series\nMode', GR], ['Monitor\nMode', GR, 'VCA Mix\nmode', GR], ['Previous\nScene', GR, 'Store\nScene', R1], ['VCAs', '#f43aff', 'TAGs', OR], ['Mute\nGroup 1', R1, 'Mute\nGroup 2', R1], ['Store to\nNew', OR, 'Next\nScene', GR]].forEach((a, i) => text('shlcd', 736.8, 42.1 + 31.3 * i, 24, 24, g => [0, 1].forEach(j => { g.fillStyle = a[2 * j + 1]; g.fillRect(0, j * 12.1, 24, 11.9); const l = a[2 * j].split('\n'), c = [GR, '#a6f6ff'].includes(a[2 * j + 1]) ? '#123018' : '#fff'; l.forEach((t, n) => say(g, t, 12, j * 12.1 + 6.1 + (n - (l.length - 1) / 2) * 4, l.length > 1 ? 3 : 3.2, c)); })));
  uk('shkey', row(34.2, 24, 15.665).map((F, i) => [dot, 771.6, F, { 0: CY, 9: GN, 20: RD, 21: RD }[i]])); uk('shpage', [[tri('◀'), 723.7, 413.6], [tri('▶'), 750, 413.6]].map(([n, x, F]) => [n, x, F - 2.3]));

  /* ================= rear ================= x from the left as seen from behind, positions in px of the flat rear photo */
  const RW = W - 82, r = b.panel(k.group(scene, 0, 92.2 * U, zF(3.4)), 'right', RW, 166.4, 1, 0, 0, 0), RX = p => (p - 3) / 2.476 - 41, RY = p => (p - 82) / 2.476;
  r.print(0, 0, RW, 166.4, BLK, (g, L) => { const f = (a, c, e, d, col = '#cfd2d4', w = .4) => { L.path(RX(a), RY(c), RX(e), RY(d), 1.8); g.strokeStyle = col; g.lineWidth = w * L.s; g.stroke(); }, t = (a, x, y, z = 2.5, al) => L.t(a, RX(x), RY(y), z, '#e8eaec', al), ln = (...p) => L.wire(p.map(([x, y]) => [RX(x), RY(y)]), .4, '#cfd2d4'), bx = (a, x, y, z = 2.8) => { const w = a.length * z * .4; L.area(RX(x) - w, RY(y) - 2, RX(x) + w, RY(y) + 2, BLK, 0); t(a, x, y, z); };
    f(605, 122, 960, 221); ln([698, 122], [698, 221]); ln([831, 122], [831, 221]); f(772, 233, 960, 333); f(971, 122, 1831, 333); ln([1211, 122], [1211, 333]); ln([1294, 122], [1294, 333]); ln([971, 227], [1294, 227]); f(605, 371, 770, 462); f(1354, 371, 1831, 462); ln([1641, 371], [1641, 462]); f(793, 355, 1328, 463, '#0a0b0c', .7); f(634, 321, 741, 357, '#0a0b0c', .7);
    for (const q of [['LAMP', 652, 122], ['MIDI', 764, 122], ['WORD CLOCK 75R', 895, 122], ['TALK', 1253, 122], ['HDMI 1', 1253, 333], ['FADER PORT', 865, 233], ['HDMI 2', 652, 371], ['ETHERNET', 723, 371], ['AES50', 1498, 371], ['USB HUB', 1741, 371]]) bx(...q); [4, 3, 2, 1].forEach((n, i) => { bx(n + '', 1400 + 64.7 * i, 462, 2.6); for (const y of [122, 333]) bx(`AES3 ${2 * n - 1}/${2 * n}`, 1400 + 129.5 * i, y); });
    for (let i = 0; i < 8; i++) { t('IN ' + (8 - i), 1335 + 64.8 * i, 135, 2.3); t('OUT ' + (8 - i), 1335 + 64.8 * i, 230, 2.3); }
    t('12V ⎓ 150mA (MAX)', 652, 134, 1.7); { const x = RX(652), y = RY(102); g.strokeStyle = '#e8eaec'; g.lineWidth = .3 * L.s; g.beginPath(); g.arc(x * L.s, y * L.s, 1.9 * L.s, 2.4, 7.0); g.stroke(); }
    for (const [a, x] of [['IN', 739], ['OUT', 791], ['IN', 869], ['OUT', 921]]) t(a, x, 153, 2.4);
    for (const [n, y, o] of [[1, 153, 135], [2, 247, 320]]) { const d = n == 1 ? 180 : 274; t('SNAKE ' + n, 1019, y, 2.9); t('OPTICAL', 1094, o, 2.3); t('COPPER', 1162, o, 2.3); t('OPTICAL', 1000, d, 1.8); t('COPPER', 1038, d, 1.8); t('OK', 1019, d + 13, 1.8); t('ERROR', 1019, d + 26, 1.8); }
    t('5V ⎓ 900mA', 865, 245, 1.8); L.usb(RX(865), RY(315), 5, '#e8eaec'); t('SERVICE', 793, 266, 1.8); t('RECOVERY', 933, 266, 1.8); t('5V ⎓ 900mA', 1741, 384, 1.8); L.usb(RX(1741), RY(395), 5, '#e8eaec'); t('SERVICE', 1670, 418, 1.8); t('RECOVERY', 1808, 418, 1.8);
    t('MODULE 2', 944, 440, 2.8); t('EXPANSION', 1060, 440, 2.8); t('MODULE 1', 1175, 440, 2.8); for (const [n, x] of [[2, 290], [1, 448]]) { t('AC/POWER ' + n, x, 461, 3); t('100-240V~50/60Hz 350W', x, 470, 1.8); }
  }, 12);
  const o5 = { zoom: 4 }, at = (xs, y) => [].concat(xs).map(x => [RX(x), RY(y)]), rs = (id, xs, y, l) => r.many(id, at(xs, y), l, o5), LC = { latchC: '#d9dbdc' }, sc = (xs, y, s = 1) => r.screws(at(xs, y).flatMap(([x, Y1]) => [[x - 10 * s, Y1 - 10], [x + 10 * s, Y1 + 10]]), 2.4, '#c9cccd'), led = (id, p, c) => r.led(id, p.map(([x, y]) => [RX(x), RY(y)]), c, 1, 1.1);
  const dpl = c => S(b.rbox(26, 31, 1, 1.4, metal(c, .5, .6), .2)), eth = (c = '#1d1f21') => [dpl(c), ...b.ether({}).map(l => (l.geo.translate(0, 0, .8 * U), l)), S(b.rbox(9.6, 5.4, 4.6, 1.6, metal('#8b8e90', .4), .5), 0, 0, 12.6)], opt = () => [dpl('#b9bcbe'), S(b.ring(11.6, 10, 3, pl('#2a2c2e')), .8), S(b.cyl(10, 1.4, pl('#3b3d40')), .8), { ...S(b.box(10, 6, .2, hole), 2.2, 0, 3), flat: 1 }, { ...S(b.box(6, 5, .2, hole), 2.2, 0, -3), flat: 1 }];
  { const cx = RX(367), cy = RY(252), R = 44.6; r.many('fan', [[cx, cy]], [{ ...S(b.cyl(R, .3, hole)), flat: 1 }, S(b.cyl(18, 1.2, pl('#1c1d1f')))], o5); r.many('fan', [[cx, cy]], [...[9.4, 16.4, 23.6, 30.6, 37.6, 45.2].map(x => S(b.ring(x, x - 1.2, 1.4, CHROME), 3)), ...[45, -45].map(a => { const o = b.box(118, 1.6, 1.4, CHROME); o.geometry.rotateZ(a * Math.PI / 180); return S(o, 4.4); })], o5); r.screws(at([265, 470], 149).concat(at([265, 470], 354)), 4.4, '#c9cccd'); }
  rs('mainsw', [267, 425], 416, b.rocker(10.6, 24)); rs('mainsin', [307, 465], 416, b.iec(1)); r.screws(at([236, 344, 394, 502], 416), 2.6, '#c9cccd');
  rs('lamp', 652, 180, b.xlrF ? [S(b.ring(12, 10.4, 2.4, pl('#1a1a1a'))), S(b.cyl(10.4, 1.2, pl('#17181a'))), { ...S({ geometry: b.join([[-3.6, 2.4], [3.6, 2.4], [-3, -3.2], [3, -3.2]].map(([x, y]) => b.cyl(1.1, 2, hole).geometry.translate(x * U, y * U, 0))), material: metal('#8b8e90') }, 1.3), flat: 1 }] : []); r.screws([[RX(626), RY(155)], [RX(677), RY(205)]], 2.4, '#c9cccd');
  rs('midi', [739, 791], 187, b.din5()); rs('wordclock', [869, 921], 190, [S(b.ring(7.8, 5.6, 2, CHROME)), S(b.ring(5.6, 4.4, 8, CHROME)), S(b.cyl(4.4, .6, pl('#e6e6e2'))), S(b.cyl(.8, 5, metal('#d8b45a')))]);
  for (const y of [180, 274]) { rs('snake', 1101, y, opt()); rs('snake', 1162, y, eth()); led('snake', [[1000, y + 12], [1038, y + 12]], '#39e04c'); led('snake', [[1000, y + 25], [1038, y + 25]], '#7b2222'); }
  rs('talkin', 1253, 180, b.xlrF(LC)); sc(1253, 180); const I8 = row(1335, 8, 64.8); rs('linein', I8, 180, b.xlrF(LC)); rs('lineout', I8, 275, b.xlrM()); sc(I8, 180); sc(I8, 275); led('linein', I8.map(x => [x - 27, 204]), '#ff5a3b'); led('lineout', I8.map(x => [x - 27, 298]), '#ff5a3b');
  const hd = () => [S(b.rbox(26, 31, 1, 1.4, metal('#b9bcbe', .45, .6), .2)), S(b.cyl(11, 1.6, pl('#101112'))), S(b.rbox(15.4, 6.6, 1, 1.4, metal('#7b7e80', .5), .2), 1.6), { ...S(b.box(13.4, 4.4, .1, hole), 2.65), flat: 1 }]; rs('hdmi1', 1253, 275, hd()); sc(1253, 275); rs('hdmi2', 651, 416, hd()); sc(651, 416); rs('ethernet', 721, 416, eth()); sc(721, 416);
  const a5 = row(1400, 4, 64.8); rs('aes50', a5, 416, [S(b.ring(11.6, 10.4, 2.4, metal('#c2c6c5', .35))), ...b.ether().slice(1), S(b.rbox(9.6, 5.4, 4.4, 1.7, metal('#c4c7c9', .4), .5), 0, 0, 12.6)]); r.screws(a5.flatMap(x => [[RX(x - 24), RY(394)], [RX(x + 24), RY(441)]]), 2.2, '#c9cccd'); led('aes50', a5.map(x => [x - 17, 381]), '#39e04c'); led('aes50', a5.map(x => [x + 17, 381]), '#ff3b3b');
  for (const [id, xs, ys, sv, rc] of [['faderport', [841, 889], [265, 287], [793, 292], [934, 283]], ['usbhub', [1717, 1766], [417, 438], [1670, 444], [1810, 435]]]) { for (const y of ys) { rs(id, xs, y, [S(b.rbox(16, 8, 1.6, .6, metal('#b9bcbe', .5), .2)), { ...S(b.box(13.2, 5, .1, hole), 1.65), flat: 1 }, { ...S(b.box(11, 1.8, .3, pl('#2a2c2e')), 1.7, 0, .8), flat: 1 }]); } rs('service', ...sv, [S(b.rbox(8, 2.9, .8, 1, metal('#a5a8aa', .5), .1)), { ...S(b.box(6, 1.4, .1, hole), .85), flat: 1 }]); rs('recovery', ...rc, [{ ...S(b.cyl(1.7, .4, hole)), flat: 1 }]); }
  rs('module', [944.5, 1174.5], 397, [S(b.rbox(72, 21, 1.2, 1.4, metal('#b4b7ba', .5, .6), .2))]); r.screws(at([846, 1043, 1076, 1273], 398), 2.6, '#4a4d50'); r.screws(at([810, 1310], 403), 5, '#2a2c2e'); r.screws(at([832, 1288], 438), 6, '#d4d7d8');
  { /* wireless module: the antenna is clipped flat against the rear */ const z = 9; rs('wireless', 535, 340, [S(b.rbox(6, 18, 9, 1.5, pl('#33363a'), .6))]); r.many('wireless', [[RX(600), RY(341)]], [((o) => { o.geometry.rotateY(Math.PI / 2); return S(o, z + 4); })(b.cyl(4.2, 78, pl('#33363a')))].map(l => l), o5); r.many('wireless', [[RX(700), RY(341)]], [S(b.rbox(16, 11, 13, 3, pl('#33363a'), 1))], o5); r.screws(at([722], 340), 3, '#3a3d40'); }
  r.screws(at([219, 479, 739, 999, 1259, 1519, 1780], 104).concat(at([122, 1876], 138), at([122, 1876], 458)), 4, '#33363a');
}

const at = (x, F) => [(x - W / 2) * U, (H0 - (F - F0) * (H0 - H1) / (F1 - F0)) * U, zF(F)], rr = (p, y) => [(W / 2 - (p - 3) / 2.476) * U, (199.2 - (y - 24) / 2.476) * U, zF(3)];
const VIEWS = {
  all: { n: 'Overview', az: -22, el: 40, d: 11.4, t: [0, .9, 0] }, top: { n: 'From above', az: 0, el: 81, d: 10.4, t: [0, 1.4, 0] }, front: { n: 'From the front', az: 0, el: 30, d: 11, t: [0, .9, 0] },
  screen: { n: 'Touch screen', az: 0, el: 80, d: 6.2, t: at(281, 216) }, ass: { n: 'Meters and assignable controls', az: 0, el: 80, d: 4.6, t: at(572, 205) }, chan: { n: 'Channel faders', az: 0, el: 80, d: 4.2, t: at(664, 285) }, short: { n: 'Shortcut keys', az: 0, el: 80, d: 5.4, t: at(745, 216) }, talk: { n: 'USB, talk and phones', az: 0, el: 80, d: 2.9, t: at(702, 98) },
  rear: { n: 'Rear', az: 180, el: 8, d: 10.4, t: [0, 1, 0] }, rin: { n: 'Rear, inputs and outputs', az: 180, el: 2, d: 3.8, t: rr(1560, 228) }, rnet: { n: 'Rear, networks and clock', az: 180, el: 2, d: 3.8, t: rr(1000, 260) }, rpow: { n: 'Rear, power', az: 180, el: 2, d: 3.6, t: rr(430, 300) }, side: { n: 'Right side', az: 72, el: 10, d: 7.4, t: [1, .9, 0] },
};
Guide({
  title: 'Midas HD96-AIR', maker: 'Midas', example: 'talk', dist: 11.4, center: [0, .9, 0], floor: 0, views: VIEWS,
  intro: 'Every key, knob, fader and connector of the Midas HD96-AIR digital live mixer (Heritage-D), explained from its quick start guide. It has 144 input channels, 3 faders and a 21 inch touch screen. Size 805.8 x 435 x 199.2 mm.',
  manual: { url: MANUAL.url, name: 'Official HD96-AIR quick start guide (PDF)', date: MANUAL.date, page: p => p > 1000 ? HD24.url + '#page=' + (p - 1000) : MANUAL.url + '#page=' + (Math.floor(p / 2) + 1), label: p => p > 1000 ? 'HD96-24 manual page ' + (p - 1000) : 'quick start guide page ' + p }, sources: SOURCES,
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any key, knob, screen or socket to read what it does. The faders of the input channels are on the touch screen. The three faders next to it can follow any channels you choose.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Sizes and positions come from the size drawing in the quick start guide. That guide has no side drawing, so the shape of the sides, the hand rests and the feet follows Midas\' photos. The logos are left out.',
});
}
