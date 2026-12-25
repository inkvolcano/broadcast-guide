/* 3D model of the BirdDog P4K. Millimetres; x = right seen from the front, y = up from the bottom plate, lens towards +z, z = 0 is the axis the camera turns on.
   Measured in the size drawing (user guide of 2022, page 60: 165 wide, 246.5 high, 195.8 deep), the drawings of all sides (page 12) and the maker's product photos of the front, side and rear. */
function P4KMODEL(k) {
  const T = k.T, s = .05, P = HDParts(k, s), X = PTZShape(k, P, s), { rb, cy, rg, bx, put } = P, { grid, lathe, round, two } = X, root = new T.Group, all = new T.Group; k.scene.add(root); root.add(all); all.position.y = -123 * s;
  const BODY = two(P.dark('#17181b', .42)), EDGE = two(P.dark('#232529', .5)), DEEP = two(P.dark('#0d0e10', .95, { reflectivity: 0 })), MATT = two(P.dark('#1c1d20', .7)), PAN = P.dark('#101113', .65), BLK = two(P.dark('#0a0b0c', .6)), GREEN = '#1fb24a', INK = '#c9cdd0', LIT = two(k.mat('#e4e8ea', { roughness: .45 })), UNDER = P.dark('#26282b', .6);

  /* base: drum with a sloping shoulder, neck and turning ring */
  const RB = 86.4; lathe([[RB - 1, 0], [RB, 1], [RB, 48.6]], BODY, all); lathe([[RB, 48.6], [80.9, 57.7]], BODY, all); lathe([[80.9, 57.7], [60, 57.7]], BODY, all); lathe([[71.3, 57.7], [71.3, 59.8]], BLK, all);
  /* connector box behind the drum; its top slopes down to the shoulder */
  { const zr = -108.9, zf = -38, W = 77.4, top = z => Math.max(57.6, 77.3 - Math.max(0, -z - 0 < 106 ? z + 106 : 0) * .52), zs = [zr, -106, -68.1, zf];
    for (let i = 1; i < 4; i++) { const a = zs[i - 1], b = zs[i], ta = top(a), tb = top(b), xt = t => 77.4 - (t - 48.6) / 28.7 * 16.6;
      for (const d of [-1, 1]) { grid(1, 1, (v, u) => [d * W, v ? 48.6 : .5, u ? b : a], BODY, all, [d, 0, 0]); grid(1, 1, (v, u) => v ? [d * xt(u ? tb : ta), u ? tb : ta, u ? b : a] : [d * W, 48.6, u ? b : a], BODY, all, [d, 1, 0]); }
      grid(1, 1, (v, u) => [(v * 2 - 1) * xt(u ? tb : ta), u ? tb : ta, u ? b : a], BODY, all, [0, 1, 0]); } }

  /* rear panel, x left to right seen from behind; positions from the maker's photo of the rear */
  const B = k.face(all, 'right', 0, 0, -108.9 * s), O = [[-77.4, .5], [77.4, .5], [77.4, 48.6], [60.8, 77.3], [-60.8, 77.3], [-77.4, 48.6]], IN = [[-75.3, .9], [75.3, .9], [75.1, 48.2], [59.6, 75.7], [-59.6, 75.7], [-75.1, 48.2]];
  B.add(P.holed(P.shape(O), [IN.slice().reverse()], 1.3, BODY, .15)); B.add(P.pl(IN, .5, PAN));
  const x = p => (p - 950) / 12.17, y = p => (960 - p) / 12.17 + .5, part = (n, o, a, b, z = .5, q = {}) => { k.part(n, o, { zoom: 5.5, ...q }); return put(B, o, x(a), y(b), z); }, lb = (t, a, b, h = 1.9, al) => put(B, P.text(t, h, { color: INK, w: 500, ...(al ? { align: al } : {}) }), x(a), y(b), .56), L = X.lines(B, '#8d9296', .16, .56), ln = (...q) => L(...q.map(([a, b]) => [x(a), y(b)]));
  part('audioout', X.jack(1.8, 3.5, k.mat('#86c06a', { roughness: .5 })), 291, 141); part('audioin', X.jack(1.8, 3.5, k.mat('#dd8d85', { roughness: .5 })), 291, 296);
  { const g = new T.Group; put(g, P.flat(P.pl([[-2.5, -3.6], [2.5, -3.6], [2.5, .9], [1.9, 1.4], [1.9, 2.2], [2.5, 2.8], [2.5, 3.6], [-2.5, 3.6]], .05, P.ink('#85898d'))), 0, 6.8, .06); g.add(rb(11, 1.1, .25, .2, P.HOLE)); part('sd', g, 466, 360); }
  { const g = new T.Group; g.add(rb(7, 2.4, .5, .2, P.dark('#0c0d0e', .5))); put(g, rb(2.1, 2, 1.7, .2, P.dark('#242629', .5)), 1.6, 0, .4); part('irsel', g, 660, 347); }
  { const g = new T.Group; g.add(cy(2.4, .6, k.mat('#0c4f94', { roughness: .15 }), { top: 2.1 })); part('irwin2', g, 797, 231); }
  put(B, P.flat(rb(3.6, 3.6, .04, .2, P.ink('#85898d'))), x(796), y(311), .55); put(B, P.text('IR', 2.2, { color: '#101113', w: 700 }), x(796), y(311), .62);
  part('usb', X.usba(), 904, 290); const rj = u => { const g = new T.Group, q = P.rj45(u); q.remove(...q.children.slice(-2)); q.scale.x = .86; g.add(q); return g; };
  part('rs232', rj(1), 1050, 296); part('rs422', rj(1), 1229, 296); { const g = new T.Group, q = P.rj45(1); q.remove(...q.children.slice(-2)); q.scale.x = .88; g.add(q); for (const [a, c] of [[-1, '#a9a43a'], [1, '#6fa33c']]) put(g, rb(2.4, 1.8, .3, .2, k.mat(c, { roughness: .4 })), a * 5.6, -4.3, 1); part('ndi', g, 1435, 296); }
  part('dial', X.dial(4.4, '#2f7fd0', '#f0a52a', '#8a4a10'), 1630, 320);
  part('dc', X.dc(3.9, 2.8), 231, 467);
  { const g = new T.Group; g.add(rb(20.4, 3.4, .3, .2, P.dark('#0c0d0e', .5))); for (let i = 0; i < 8; i++) { put(g, rb(1.5, 1.9, 1.2, .2, k.mat('#ece8d8', { roughness: .5 })), (i - 3.5) * 2.55, .7, .3); put(g, P.text(String(i + 1), 1.2, { color: INK }), (i - 3.5) * 2.55, -2.8, .06); } part('dip', g, 453, 497); }
  part('hdmi', P.hdmi(), 711, 513); part('hdmi2', P.hdmi(), 987, 513); part('sdi', P.bnc(17), 1235, 505); part('sdi2', P.bnc(17), 1445, 505); part('genlock', P.bnc(17), 1650, 505);
  /* cover of the module bay with two rows of slots */
  { const g = new T.Group; g.add(rb(98, 22, .3, .4, P.dark('#0c0d0e', .7), .1)); for (let i = 0; i < 16; i++) for (const b of [793, 855]) put(g, rb(1.7, 4, .1, .8, P.HOLE), x(607 + i * 47.8) - x(1172), y(b) - y(755), .3); for (const [a, b] of [[627, 724], [1700, 825]]) { const q = new T.Group; q.add(cy(3.7, 2.4, k.mat('#c2c6c9', { metalness: .8, roughness: .35 }), { seg: 24, top: 3.5 })); put(q, cy(.5, .1, P.HOLE), 0, 0, 2.4); put(g, q, x(a) - x(1172), y(b) - y(755), .3); } k.part('bay', g, { zoom: 6 }); put(B, g, x(1172), y(755), .5); }
  { const g = new T.Group; g.add(cy(2.9, .3, BLK)); put(g, P.cross(1.9), 0, 0, .3); part('ground', g, 290, 893); ln([387, 864], [387, 884]); ln([374, 884], [402, 884]); for (const a of [374, 388, 402]) ln([a, 884], [a - 7, 896]); }
  ln([135, 305], [250, 85], [1647, 88], [1762, 305], [1762, 612], [135, 612], [135, 305]); ln([378, 86], [378, 370]); ln([556, 86], [556, 383]); ln([795, 86], [795, 188], [818, 198], [833, 224], [833, 383]); for (const a of [960, 1136, 1331, 1530]) ln([a, 87], [a, 195]);
  for (const [a, b] of [[135, 150], [275, 360], [520, 632], [790, 896], [1055, 1130], [1310, 1345], [1525, 1580], [1712, 1762]]) ln([a, 385], [b, 385]); for (const a of [294, 590, 845, 1103, 1332, 1540]) ln([a, 400], [a, 611]);
  lb('OUT', 289, 212, 1.5); lb('IN', 292, 363, 1.5); { const t = P.text('Audio', 2.4, { color: INK, w: 500 }); t.rotation.z = Math.PI / 2; put(B, t, x(200), y(288), .56); } lb('MicroSD', 470, 130, 2.1); lb('IR Select', 681, 130, 2.1); for (const [i, a] of [[1, 620], [2, 656], [3, 692]]) lb(String(i), a, 311, 1.8); lb('USB2.0', 871, 128, 2); lb('(FW Upgrade Only)', 876, 161, 1); lb('RS-232', 1046, 128, 2); lb('RS-422', 1228, 128, 2); lb('LAN', 1470, 138, 2.1); lb('NDI/PoE', 1433, 176, 2.1); lb('Video', 1595, 137, 1.8); lb('Format', 1603, 174, 1.8);
  { const q = (a, b) => put(B, P.flat(P.fr(1.4, 1.1, .04, .18, .1, P.ink('#8d9296'))), x(a), y(b), .56); q(1395, 121); q(1377, 150); q(1413, 150); ln([1365, 136], [1427, 136]); }
  lb('DC-12V', 215, 384, 1.9); lb('Dip Switch', 440, 392, 1.8); lb('HDMI Main', 711, 396, 1.8); lb('HDMI Sub', 972, 397, 1.8); lb('Panorama', 971, 433, 1.8); lb('Inactive', 981, 583, 1.7); lb('6G/3G-SDI 1', 1219, 396, 1.7); lb('6G/3G-SDI 2', 1437, 396, 1.7); lb('Genlock', 1645, 392, 1.8); lb('OFF', 336, 461, 1.6); lb('ON', 333, 555, 1.6); ln([313, 480], [313, 528]); ln([308, 518], [313, 528], [318, 518]);
  for (const a of [165, 263]) ln([a - 18, 560], [a, 542], [a + 18, 560], [a, 578], [a - 18, 560]); ln([184, 560], [196, 560]); ln([224, 560], [244, 560]); put(B, P.flat(cy(.6, .04, P.ink(INK))), x(213), y(560), .56); ln([157, 560], [173, 560]); ln([255, 560], [271, 560]); ln([263, 552], [263, 568]);
  { ln([52, 635], [550, 635], [550, 819], [52, 819], [52, 635]); ln([307, 640], [307, 819]); const q = (t, a, b) => lb(t, a, b, 1.25, 'left'); [['1-3:  VISCA Address', 62, 659], ['4:  YUV Output', 78, 687], ['OFF', 246, 687], ['RGB Output', 106, 715], ['ON', 248, 715], ['5:  Reserved', 78, 743], ['6:  RS-232', 78, 771], ['OFF', 252, 771], ['RS-422', 106, 798], ['ON', 252, 798], ['7-8', 324, 659]].forEach(r => q(...r)); [['2400 bps', 'OFF', 'OFF'], ['4800 bps', 'ON', 'OFF'], ['9600 bps', 'OFF', 'ON'], ['38400 bps', 'ON', 'ON']].forEach(([a, b, c], i) => { q(a, 324, 687 + i * 28); q(b, 446, 687 + i * 28); q(c, 508, 687 + i * 28); }); }

  /* window at the front of the drum */
  { const g = new T.Group, R = RB + .15, A = Math.asin(60.3 / RB), w = two(P.dark('#141518', .35)); grid(1, 48, (v, u) => { const a = (u * 2 - 1) * A; return [Math.sin(a) * R, 7.9 + v * 32.7, Math.cos(a) * R]; }, w, g, [0, 0, 1]);
    for (const [a, b] of [[7.5, 7.9], [40.6, 41]]) grid(1, 48, (v, u) => { const t = (u * 2 - 1) * A; return [Math.sin(t) * (R + .03), a + v * (b - a), Math.cos(t) * (R + .03)]; }, BLK, g, [0, 0, 1]); const D = q => Math.asin(q / R) * 180 / Math.PI; for (const d of [-1, 1]) X.on(g, bx(.4, 33, .06, BLK), d * A * 180 / Math.PI, 24.2, R);
    X.on(g, P.text('BirdDog', 9.4, { color: GREEN, w: 700 }), D(-1.2), 23, R + .12); X.on(g, P.text('4K', 10.4, { color: GREEN, w: 700 }), D(32.8), 23.6, R + .12); k.part('strip', g, { zoom: 9 }); all.add(g);
    const m = new T.Group; for (const d of [-51, 51]) X.on(m, P.flat(rb(4, 1.7, .1, .8, P.ink('#000'))), D(d), 24.4, R + .1); k.part('mics', m, { zoom: 9 }); all.add(m);
    const ir = new T.Group; X.on(ir, rb(8, 12, .02, .5, w), D(32.8), 23.6, R - .3); k.part('irwin', ir, { zoom: 7 }); all.add(ir); }

  /* turning part: one shell, open at the front, with a flat edge on both arms */
  const yoke = new T.Group; all.add(yoke); lathe([[75.8, 59.8], [75.8, 64], [74, 66]], BODY, yoke); lathe([[75.8, 59.8], [60, 59.8]], BLK, yoke);
  const CX = 46.2, FX = 55.5, HC = 172, r = q => q < 79 ? 78.8 + (q - 66) / 13 * 3.7 : q < 181 ? 82.5 : 82.5 * Math.sqrt(Math.max(0, 1 - ((q - 181) / 74) ** 2)), YT = u => u < .3 ? 234 - 3 * Math.sin(u / .3 * Math.PI / 2) : u < .5 ? 231 + 3 * (u - .3) / .2 : 234 + 5.6 * Math.sin((u - .5) / .5 * Math.PI / 2);
  const ys = [0, .035, .078]; for (let i = 1; i <= 8; i++) ys.push(.078 + .612 * i / 8); for (let i = 1; i <= 16; i++) ys.push(.69 + .31 * i / 16); const n = ys.length - 1, arms = new T.Group;
  const pt = (d, j, u) => { const q = 66 + (YT(u) - 66) * ys[j], R = r(q), a0 = Math.asin(Math.min(1, FX / R)), a = a0 + (Math.PI - a0) * u; return [d * Math.sin(a) * R, q, Math.cos(a) * R]; }, inn = p => Math.abs(p[0]) > CX ? [Math.sign(p[0]) * CX, p[1], p[2] < 0 ? p[2] * (1 - 3 / Math.hypot(p[0], p[2])) : p[2]] : (h => [p[0] * h, p[1], p[2] * h])(1 - 3 / Math.hypot(p[0], p[2]));
  for (const d of [-1, 1]) { grid(n, 72, (v, u, j) => pt(d, j, u), BODY, arms, [d, 0, 0]); grid(n, 72, (v, u, j) => inn(pt(d, j, u)), DEEP, arms, [-d, 0, 0]); grid(1, 72, (v, u) => { const p = pt(d, n, u); return v ? inn(p) : p; }, EDGE, arms, [0, 1, 0]);
    /* flat front edge */
    grid(n, 1, (v, u, j) => { const p = pt(d, j, 0); return [d * (FX - u * (FX - CX)), p[1], p[2]]; }, EDGE, arms, [0, 0, 1]);
    /* light strip in the upper part of that edge */
    const L = new T.Group; grid(30, 1, (v, u) => { const q = 180 + v * 53.8, R = r(q), z = R > FX ? Math.sqrt(R * R - FX * FX) : 0, w = Math.min(1, Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, v * 10)) ** 2))); return [d * (46.8 + 5.4 * (u ? w : 0)), q, z + .35]; }, LIT, L, [0, 0, 1]); (P.tally = P.tally || new T.Group).add(L); }
  k.part('tally', P.tally, { zoom: 12 }); arms.add(P.tally);
  /* seam and light at the back */
  grid(n, 1, (v, u, j) => { const p = pt(1, j, 1), R = Math.hypot(p[0], p[2]) + .08; return [(u - .5) * .5, p[1], -R]; }, BLK, arms, [0, 0, -1]);
  { const g = new T.Group, lo = 192, hi = 224; grid(20, 6, (v, u) => { const q = lo + v * (hi - lo), t = Math.min(v, 1 - v) * 32, w = 4.7 - (t < 2 ? 2 - Math.sqrt(4 - (2 - t) ** 2) : 0), a = (u * 2 - 1); return [a * w, q, -r(q) - .9 + Math.abs(a) ** 6 * .8]; }, LIT, g, [0, 0, -1]); k.part('tallyr', g, { zoom: 7, az: 180 }); arms.add(g); }
  /* front of the turning part between the arms, its curved rim and the hollow under the head */
  { const yo = a => HC - Math.sqrt(88 ** 2 - a * a), fz = (a, q) => Math.sqrt((q < 80.6 ? 75.8 : 75.8 - (q - 80.6) * .08) ** 2 - a * a); grid(12, 48, (v, u) => { const a = (u * 2 - 1) * CX, q = 64 + (yo(a) - 64) * v; return [a, q, fz(a, q)]; }, BODY, arms, [0, 0, 1]);
    const hump = a => HC - Math.sqrt(76.5 ** 2 - a * a); grid(22, 48, (v, u) => { const a = (u * 2 - 1) * CX, q = yo(a), z = fz(a, q), h = Math.max(q, hump(a)), t = Math.min(1, v * 1.5); return [a, q + (h - q) * Math.sin(t * Math.PI / 2), z * (1 - v)]; }, DEEP, arms, [0, 1, 0]); grid(1, 1, (v, u) => [(u * 2 - 1) * CX, 97, -v * 79], DEEP, arms, [0, 1, 0]); }
  lathe([[78.8, 66], [0, 66]], BLK, arms, 60); k.part('arms', arms, { zoom: 14 }); yoke.add(arms);

  /* head: slice of a ball with the lens, tilts at 172 mm */
  const head = new T.Group; head.position.y = HC * s; yoke.add(head); const RH = 74.3, W = 45.4, body = new T.Group; head.add(body); const zc = a => Math.sqrt(RH * RH - a * a);
  grid(96, 360, (v, u) => { const a = (v * 2 - 1) * W, t = u * Math.PI * 2, q = zc(a); return [a, Math.cos(t) * q, Math.sin(t) * q]; }, BODY, body, null, (a, b, z) => z > 0 && a * a + b * b < 40.5 * 40.5);
  for (const d of [-1, 1]) { const q = k.face(body, d > 0 ? 'rear' : 'front', d * W * s, 0, 0); q.add(cy(zc(W) - .05, .1, DEEP, { seg: 120 })); }
  /* joint in the shell, 52 mm around the lens */
  grid(120, 1, (v, u) => { const t = v * Math.PI * 2, q = 52 + (u - .5) * .4, a = Math.cos(t) * q, b = Math.sin(t) * q; return Math.abs(a) < W ? [a, b, Math.sqrt(RH * RH - q * q) + .07] : [Math.sign(a) * (W - .4), b * .98, Math.sqrt(Math.max(0, RH * RH - W * W - b * b)) - 1]; }, BLK, body, [0, 0, 1]);
  k.part('head', body, { zoom: 14 });
  { const g = new T.Group; round([[45, 57], [44.6, 62], [44.6, 75]], EDGE, g); round([[44.6, 75], [42.2, 87]], EDGE, g); round([[42.2, 87], [41.4, 88]], EDGE, g); round([[41.4, 88], [35.2, 84]], BLK, g); round([[33, 78], [32.4, 88], [33, 92], [35.4, 95]], MATT, g); round([[35.4, 95], [35.4, 99.5]], BLK, g); round([[35.4, 99.5], [34.6, 100.4], [31, 100.4]], BODY, g); const st = [[31, 100.4], [28.4, 96], [27.4, 96], [26.8, 91], [26, 91], [25.4, 86], [24.6, 86], [24, 80], [23.4, 66]]; for (let i = 1; i < st.length; i++) round([st[i - 1], st[i]], i % 2 ? MATT : BLK, g);
    put(g, cy(23.6, .2, BLK), 0, 0, 58); for (const [a, z] of [[21, 72], [16, 68], [11, 64]]) put(g, rg(a, a - 1.8, 1, MATT), 0, 0, z); X.glass('#1a1020', 13, 66, .9, g); X.glass('#0d1a30', 24.4, 84, .42, g); k.part('lens', g, { zoom: 9 }); head.add(g); }
  /* ring of small lights around the lens; the photo of the front shows about 50 */
  { const g = new T.Group, m = k.mat('#c9ced2', { roughness: .4 }), N = 50, sl = Math.atan2(4, 6.2); for (let i = 0; i < N; i++) { const o = new T.Group, q = rb(1.7, 3.7, .5, .15, m); const t = i / N * Math.PI * 2, h = new T.Group; const tilt = new T.Group; tilt.rotation.x = sl; tilt.add(q); put(h, tilt, 0, 38.4, 86.0); o.rotation.z = t; o.add(h); g.add(o); } k.part('leds', g, { zoom: 9 }); head.add(g); }

  /* underside, drawn on pages 12 and 60 */
  const U = k.face(all, 'bottom', 0, 1 * s, 0); { const p = [], a = Math.asin(38.5 / RB), m = q => (q - 1463.5) / 3.705, l = q => (774 - q) / 3.705; for (let i = 0; i <= 90; i++) { const t = -a + i / 90 * (Math.PI + 2 * a); p.push([Math.cos(t) * 84.5, Math.sin(t) * 84.5]); } p.push([-75.6, -106.5], [75.6, -106.5]); U.add(P.pl(p, 1, UNDER, .1));
    const f = new T.Group; for (const [a, b] of [[1294, 624], [1633, 624], [1294, 1057], [1633, 1057]]) { put(f, cy(9.4, 8.3, BLK, { top: 7.6 }), m(a), l(b), 1); put(f, rg(5, 4, .1, MATT), m(a), l(b), 9.3); } k.part('feet', f, { zoom: 14, el: -70, az: 0 }); U.add(f);
    const tr = new T.Group; put(tr, rb(25, 38, .8, 4.4, k.mat('#a9acaf', { metalness: .8, roughness: .4 })), 0, 0, 0); for (const b of [724, 776]) { put(tr, rg(3.9, 3.2, .3, P.NI), 0, l(b) - l(755), .8); put(tr, cy(3.2, .1, P.HOLE), 0, l(b) - l(755), .82); } for (const [a, b] of [[1463, 751], [1441, 789], [1485, 789]]) put(tr, P.cross(1.8), m(a), l(b) - l(755), .8); k.part('mount', tr, { zoom: 7, el: -70, az: 0 }); put(U, tr, 0, l(755), 1);
    const mh = new T.Group; for (const [a, b] of [[1463.5, 540], [1260, 946], [1667, 946]]) { put(mh, rg(3, 2.1, .2, P.NI), m(a), l(b), 1); put(mh, cy(2.1, .1, P.HOLE), m(a), l(b), 1.05); } k.part('holes', mh, { zoom: 14, el: -70, az: 0 }); U.add(mh);
    for (const [a, b] of [[1326, 529], [1600, 529], [1181, 774], [1745, 774], [1216, 1030], [1710, 1030]]) { put(U, rg(5.4, 3.9, .3, MATT), m(a), l(b), 1); put(U, P.cross(3.4), m(a), l(b), .9); } X.plain(U, [UNDER]); X.tag(U, 0, -58, 1.1, 5.6); }

  k.screens.push(S => { const c = S.ptz; yoke.rotation.y = -(c ? c.on === 0 ? c.back || 0 : c.pan : 0) * Math.PI / 180; head.rotation.x = -(c && c.on !== 0 ? c.tilt : 0) * Math.PI / 180; });
  P.backlight(root); P.finish(root);
}
