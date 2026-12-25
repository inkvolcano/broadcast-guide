/* Midas M32R: 3D model and the Guide() call. Content is in content.js, screens in ../midas-m32/display.js.
   Scale: U scene units per mm. Overall 478 x 613 x 208 mm, plus feet of 13.4 mm.
   Shape and all positions: measured in the vector drawings on pages 56 and 57 of the manual. d = depth from the front, h = height above the bottom of the case.
   Labels: the flat pictures of the panel and the rear in the M32R LIVE quick start guide, pages 12 and 23. Colors: the pictures on pages 12 to 22, 50 and 51 of the manual. */
{
const U = 1 / 66, W0 = 478.16, DP = 612.65, D0 = DP / 2, A30 = Math.PI / 6;
const BODY = '#232728', PANEL = '#262c2e', WHITE = '#e4e6e4', OR = '#ff8a1e', RED = '#ff2d3a', BLUE = '#45b4f0', YEL = '#f2e21c';
const zOf = d => (D0 - d) * U, V = y => (y - 46.5) / Math.cos(A30);            // V: drawing height to distance down the upper panel
const PX = p => (p + 60.6) / 4.382, PV = p => (p - 172.2) / 4.382;             // the flat picture of the panel, in mm
const RX = p => (p + 62.2) / 4.163, RY = p => 105.2 + (p - 234) / 4.163;       // the flat picture of the rear, in mm

function build(k, model) {
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const lab = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), SILVER = metal('#cfcac6', .32, .85);
  /* ================= body ================= */
  const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  /* the bent band of the end caps; s = how far inside the outer edge */
  const band = (s = 0, n = 14) => [...arc(359.7, 105.2, 66.6 - s, -90, -60, n), ...arc(585.05, 183.2, 25.7 - s, -60, 120, n * 2), ...arc(359.7, 105.2, 20 + s, -60, -90, n), ...arc(23.9, 61.9, 23.4 - s, 90, 270, n * 2)];
  const slab = (pts, w, mat, x, v = 0) => { const o = b.extrude(b.shape(pts), w, mat, v); o.rotation.y = Math.PI / 2; o.position.set((x - W0 / 2) * U, 0, D0 * U); scene.add(o); return o; };
  const matt = hex => new T.MeshLambertMaterial({ color: lin(hex).multiplyScalar(.33) }), dark = matt(BODY), side = matt('#3a4043'), edge = matt('#2b3031');   // no highlight at a flat angle
  slab([[38.5, 38.6], [68, 4], [80, 0], [DP - 3, 0], [DP, 3], [DP, 154], [DP - 1.9, 156], ...arc(585.05, 183.2, 25.55, 0, 120, 24), ...arc(359.7, 105.2, 20.15, -60, -90, 14), ...arc(23.9, 61.9, 23.25, 90, 270, 28)], 435.5, dark, 21.3);
  for (const x of [0, W0 - 21.3]) { // end caps with a rounded outer edge
    const g = new T.ExtrudeGeometry(b.shape(band(7, 20)), { depth: 5.3 * U, bevelEnabled: true, bevelThickness: 8 * U, bevelSize: 7 * U, bevelSegments: 9, curveSegments: 1 }).translate(0, 0, 8 * U), m = k.mesh(g, side);
    m.rotation.y = Math.PI / 2; m.position.set((x - W0 / 2) * U, 0, D0 * U); scene.add(m);
    slab(band(14, 20), 1.2, edge, x ? W0 - .9 : -.3, .4);
  }
  /* side covers with nine cooling slots */
  const VENT = [[92.5, 60.7], [84.5, 77], [77, 94], [69, 110], [61, 128], [53, 146], [44.7, 163], [36.8, 180], [28.8, 197]];
  for (const l of [1, 0]) {
    slab([[DP, 0], [DP, 116], [DP - 14, 116], [DP - 40.4, 104.8], [DP - 202.8, 29.4], [DP - 235, 22], [DP - 240, 0]], 15, side, l ? 6.9 : W0 - 21.9, 1);
    for (const [h, d] of VENT) slab([[DP - d, h - 1.3], [DP + .15, h - 1.3], [DP + .15, h + 1.3], [DP - d + 2, h + 1.3]], .5, pl('#040505'), l ? 6.75 : W0 - 7.25);
  }
  for (const x of [66.4, 411.8]) for (const d of [33.4, 509.5]) { const f = b.rbox(37, d < 99 ? 37 : 37, 13.4, 3, pl('#101112'), .8); f.rotation.x = Math.PI / 2; f.position.set((W0 / 2 - x) * U, 0, zOf(DP - d)); scene.add(f); }
  /* screws in the sides, seen from the side */
  for (const sg of [1, -1]) for (const [d, h, base] of [[27.6, 183], [183, 92], [386, 62], [586, 62], [17, 12, 1], [276, 12, 1], [535, 12, 1]]) { const m = b.cyl(4, .6, pl('#0c0d0e')), q = b.cyl(1.9, .2, metal('#777b7c')); q.geometry.translate(0, 0, .6 * U); const g = new T.Group; g.add(m, q); g.rotation.y = sg * Math.PI / 2; g.position.set(sg * (W0 / 2 + (base ? d < 240 ? -6.9 : -21.3 : .9)) * U, h * U, zOf(DP - d)); scene.add(g); }

  /* ================= shared parts ================= */
  const K = { turn: 1, press: 0, zoom: 5 }, plain = pl('#0d0f10');
  /* pill shaped button: black face in a silver rim */
  const pill = (w, h, r = Math.min(w, h) * .36) => [{ ...S(b.rbox(w + 2.2, h + 2.2, .5, r + 1.1, pl('#0a0b0b'), .1)), flat: 1 }, { ...S(b.rbox(w, h, 2.2, r, SILVER, .5)), flat: 1 }, { ...S(b.rbox(w - 2.2, h - 2.2, .7, r - 1, pl('#141718'), .3), 2), flat: 1 }];
  const round = [{ ...S(b.cyl(7.7, .5, pl('#0a0b0b'))), flat: 1 }, S(b.cyl(7, 2.2, SILVER, 6.6)), S(b.cyl(5.7, .5, pl('#12181b')), 2)];
  const oval = pill(16, 12);
  /* fluted black knob with a silver top; no pointer line is drawn, because the pictures show none */
  const knob = (r = 8, h = 18) => [...b.cap(r, r * .86, h, null, '#17191a'), S(b.ring(r * .86, r * .56, 1, SILVER), h - .4), S(b.cyl(r * .56, .7, pl('#0c0d0d')), h - .4)];
  const collar = lit => b.collar(13, lit, '#ff8d1a', '#53595b', 13, .393);
  const enc = lit => [...collar(lit), ...knob(7.6, 19).map(l => (l.geo.translate(0, 0, 1.4 * U), l))];
  const words = (p, list, res = 13, g) => { // glowing words on the buttons: [text, x, y, size, color]
    const W = p.w, H = p.h, s = Math.min(res, 4096 / W), map = tex(W * s, H * s, c => { c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [a, x, y, z, col] of list) { c.fillStyle = col; c.font = `600 ${z * 1.32 * s}px ${FONT}`; const L = a.split('\n'); L.forEach((q, i) => c.fillText(q, x * s, (y + (i - (L.length - 1) / 2) * z * 1.12) * s)); } });
    const m = new T.Mesh(new T.PlaneGeometry(W * U, H * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; m.position.z = (g || 2.85) * U; p.f.add(m);
  };
  const strip = (w, h) => [S(b.rbox(w, h, .5, 1.2, pl('#070808'), .1))];
  const leds = (p, id, xs, ys) => { const by = {}; xs.forEach(x => ys.forEach(([y, c]) => (by[c] ??= []).push([x, y]))); for (const c in by) p.many(null, by[c], [{ geo: new T.PlaneGeometry(3.6 * U, 1.1 * U), mat: lab(c), ink: 1 }], { z: .7 }); };
  const frame = (L, a, c, d, e, title, al = 'right', z = 3.1) => { L.line(a, c, d, e, 3, .45); if (title) L.t(title, al == 'right' ? d - 3 : (a + d) / 2, c + 5, z, L.W, al); };
  const R1 = '#e0402c', Y1 = '#dfa926', G1 = '#3fa84a';

  /* ================= upper panel ================= */
  const up = k.group(scene, 0, 148.6 * U, zOf(DP - 139.25)); up.rotation.x = A30;
  const u = b.panel(up, 'top', W0, 228, 1, 0, 0, 0); u.w = W0; u.h = 228; const w1 = [];
  const F = (id, xs, l, o) => u.many(id, xs.map(([x, y]) => [x, V(y)]), l, o);
  u.print(22, .5, 456.1, 227, PANEL, (g, L) => {
    const t = (a, x, y, z = 2.5, al) => L.t(a, PX(x), PV(y), z, L.W, al), fr = (x0, y0, x1, y1, title, tx) => { L.line(PX(x0), PV(y0), PX(x1), PV(y1), 2.6, .45); if (title) t(title, tx ?? x1 - 10, y0 + 20, 2.9, 'right'); };
    fr(62, 254, 474, 435, 'TALKBACK'); fr(490, 254, 888, 435, 'MONITOR'); fr(903, 254, 1016, 573, 'REC'); fr(62, 447, 474, 740, 'CONFIG/PREAMP'); fr(62, 759, 474, 1092, 'DYNAMICS'); t('GATE', 267, 777, 2.9, 'right'); fr(490, 451, 888, 1092, 'EQUALISER'); fr(903, 592, 1016, 703, 'BUS SEND', 1006); fr(903, 732, 1172, 1092, 'ASSIGN'); fr(1187, 732, 1516, 1092, 'MAIN BUS'); fr(1531, 732, 1915, 1092, 'FADER LAYER'); fr(1720, 805, 1817, 920);
    L.wire([[PX(277), PV(759)], [PX(277), PV(792)]], .45); L.wire([[PX(277), PV(934)], [PX(277), PV(1092)]], .45);
    for (const [a, x, y] of [['GAIN', 168, 624], ['FREQUENCY', 385, 624], ['THRESHOLD', 168, 936], ['THRESHOLD', 385, 936], ['WIDTH', 708, 624], ['FREQUENCY', 708, 780], ['GAIN', 708, 936], ['M/C LEVEL', 1253, 936], ['PAN/BAL', 1420, 936]]) t(a, x, y);
    const scale = (x, y, l) => l.forEach(([a, q]) => L.t(a, PX(x) + Math.sin(q * .393) * 16, PV(y) - Math.cos(q * .393) * 15, 1.5));
    scale(385, 551, [['20', -5.7], ['60', -2.2], ['90', 0], ['140', 2.2], ['230', 4], ['350', 5.7]]); scale(708, 706, [['40', -4.9], ['120', -3], ['340', -1], ['1k', 1], ['3k3', 3], ['10k', 4.9]]);
    [['CLIP', 494], ['-3', 516], ['-6', 530], ['-9', 543], ['-12', 557], ['-18', 571], ['-30', 585], ['SIG', 608]].forEach(([a, y]) => t(a, 297, y, 1.9, 'left')); [['COMP', 806], ['-3', 828], ['-6', 842], ['-9', 855], ['-12', 869], ['-18', 883], ['-30', 897]].forEach(([a, y]) => t(a, 297, y, 1.9, 'left')); t('GATE', 253, 920, 1.9, 'right');
    [['HCUT', 550], ['HSHV', 573], ['VEQ', 625], ['PEQ', 648], ['LSHV', 701], ['LCUT', 722]].forEach(([a, y]) => t(a, 571, y, 1.9, 'left')); L.wire([[PX(546), PV(746)], [PX(546), PV(826)]], .35);
    for (const [a, y0, y1, m] of [['HIGH 2', 583, 679, 630], ['LOW 2', 777, 874, 825]]) { L.wire([[PX(818), PV(y0)], [PX(791), PV(y0)], [PX(791), PV(m - 12)]], .35); L.wire([[PX(791), PV(m + 12)], [PX(791), PV(y1)], [PX(818), PV(y1)]], .35); t(a, 791, m, 2.4); }
    L.usb(PX(958), PV(323), 4.4); t('ACCESS', 958, 462, 2.1); t('DAW', 1768, 886, 1.9); t('REMOTE', 1768, 900, 1.9); t('SENDS', 1768, 1053, 1.9); t('ON FADER', 1768, 1067, 1.9);
    for (const [x, a, c] of [[385, 'TALK', 'LEVEL'], [546, 'MONITOR', 'LEVEL'], [752, 'PHONES', 'LEVEL']]) { g.strokeStyle = L.W; g.lineWidth = .5 * L.s; for (let i = 0; i < 8; i++) { const q = (135 + 34.6 * i) * Math.PI / 180; g.beginPath(); g.arc(L.X(PX(x)), L.Y(PV(333)), 9.4 * L.s, q, q + .5); g.stroke(); } t('MIN', x - 26, 377, 1.8); t('MAX', x + 25, 377, 1.8); t(a, x, 402, 2.3); t(c, x, 418, 2.3); }
  }, 9);
  const B = (id, x, y, a, c, z = 2.1) => { F(id, [[x, y]], oval, { press: 1 }); w1.push([a, x, V(y), z, c]); }, VW = (id, x, y, a = 'VIEW', z = 2) => { F(id, [[x, y]], round, { press: 1, zoom: 6 }); w1.push([a, x, V(y), z, BLUE]); }, E = (id, x, y, lit) => F(id, [[x, y]], enc(lit), K);
  const upto = n => Array.from({ length: n }, (_, i) => i);
  B('talk', 40.3, 85.6, 'TALK A', OR, 1.9); B('talk', 63.8, 85.6, 'TALK B', OR, 1.9); B('dim', 161.9, 85.6, 'DIM', OR); VW('monview', 207.3, 90.3);
  for (const [id, x] of [['talklevel', 101.6], ['monlevel', 138.4], ['phoneslevel', 185.4]]) F(id, [[x, 78.4]], knob(), K);
  F('usb', [[232.4, 84.9]], b.usbA(), { zoom: 4.5 }); F('access', [[232.4, 98.2]], strip(6, 6), { zoom: 4 }); leds(u, 'access', [232.4], [[V(98.2), OR]]); VW('recview', 232.4, 117.5); VW('sendview', 232.4, 143.4);
  /* which lights of a ring are on: as in the pictures on pages 14 to 16 */
  E('gain', 52.1, 121.4, [9, 10]); E('lowfreq', 101.6, 121.4, [9, 10]); B('phantom', 40.3, 147.8, '48V', RED, 2.5); B('phase', 63.8, 147.8, 'Ø', OR, 2.8); B('lowcut', 89.9, 147.8, 'LOW\nCUT', OR); VW('preview', 112.7, 151.6);
  E('gatethr', 52.1, 183, upto(3)); B('gate', 40.3, 209.9, 'GATE', OR); VW('gateview', 67.3, 220.4); E('compthr', 101.6, 183, upto(3)); B('comp', 89.9, 209.9, 'COMP', OR); VW('dynview', 112.7, 220.4);
  const mg = (y, id, last) => { F(id, [[76.8, y]], strip(6, 32.4), { press: 0, zoom: 4.5 }); leds(u, id, [76.8], [[V(y) - 13.1, last ? Y1 : R1], ...[5.1, 8.3, 11.3, 14.5, 17.7, 20.9].map((q, i) => [V(y) - 13.1 + q, !last && i == 5 ? G1 : Y1]), [V(y) + 13.1, last ? R1 : G1]]); }; mg(121.4, 'inmeter'); mg(183, 'grmeter', 1);
  B('eqmode', 138.4, 183, 'MODE', OR); F('eqmode', [[138.4, 138.4]], strip(9, 45), { press: 0, zoom: 4.5 });
  { const map = tex(180, 920, g => { g.strokeStyle = '#ffb52a'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; const y = v => 460 + v * 20, c = (y0, pts) => { g.beginPath(); pts.forEach(([x, v], i) => g[i ? 'lineTo' : 'moveTo'](x, y(y0) + v)); g.stroke(); }; c(-19.5, [[28, -12], [100, -12], [148, 30]]); c(-14.3, [[28, 0], [72, 0], [104, -24], [148, -24]]); c(-14.3, [[72, 0], [104, 24], [148, 24]]); const bell = (y0, k) => { g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 28 + i * 3, q = Math.exp(-(((x - 88) / k) ** 2)); g[i ? 'lineTo' : 'moveTo'](x, y(y0) + 30 - 62 * q); } g.stroke(); }; bell(-2.3, 24); bell(2.7, 24); c(14.6, [[148, 0], [104, 0], [72, -24], [28, -24]]); c(14.6, [[104, 0], [72, 24], [28, 24]]); c(19.4, [[28, 30], [76, -12], [148, -12]]); }), m = new T.Mesh(new T.PlaneGeometry(9 * U, 46 * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.userData.part = 'eqmode'; u.put(m, 138.4, V(138.4), .8); }
  E('eqwidth', 175.2, 121.4, upto(5)); E('eqfreq', 175.2, 151.6, upto(5)); E('eqgain', 175.2, 183, upto(5)); B('eqon', 175.3, 209.9, 'EQ', OR, 2.5); VW('eqview', 207.3, 220.4); [['HIGH', 128.5], ['HI MID', 147.8], ['LO MID', 165.9], ['LOW', 184.6]].forEach(([a, y]) => B('eqband', 207.3, y, a, OR));
  [167.6, 184.6, 202.8, 220.4].forEach((y, i) => [228.9, 250.5].forEach((x, j) => VW('asbtn', x, y, String(i * 2 + j + 1), 2.4))); VW('asview', 272.1, 220.4);
  E('mclevel', 299.7, 183, upto(5)); E('pan', 337.8, 183, upto(5)); B('monobus', 299.7, 209.9, 'MONO\nCENTRE', OR, 1.9); B('stbus', 326.1, 209.9, 'MAIN\nSTEREO', OR, 1.9); VW('mainview', 350.5, 220.4);
  const YL = [171.9, 187.3, 202.8, 220.4]; [['INPUTS\n1-8', 'INPUTS\n9-16'], ['INPUTS\n17-24', 'INPUTS\n25-32'], ['AUX IN\nUSB', 'FX\nRET'], ['BUS\n1-8', 'BUS\n9-16']].forEach((r, i) => r.forEach((a, j) => B('inlayer', [374, 395.6][j], YL[i], a, OR, 1.75)));
  B('rem', 417.2, 179.1, 'REM', RED, 2.2); B('sof', 417.2, 212.1, 'FADER\nFLIP', RED, 1.9); ['GROUP\nDCA 1-8', 'BUS\n1-8', 'BUS\n9-16', 'MATRIX\nMAIN C'].forEach((a, i) => B('buslayer', 438.8, YL[i], a, OR, 1.7));
  words(u, w1, 9);
  /* active layer: a lit frame */
  for (const [id, n, key, at] of [['inlayer', 8, 'in', i => [[374, 395.6][i % 2], YL[i >> 1]]], ['buslayer', 4, 'bus', i => [438.8, YL[i]]]]) { const m = b.frame(17, 13, .3, 1, 5, '#fff'); m.material = lab(OR); m.userData.ink = 1; m.userData.part = id; u.put(m, at(0)[0], V(at(0)[1]), 2.3); k.screens.push(s => { const [x, y] = at((s[key] || 0) % n), q = u.P(x, V(y)); m.position.x = q[0]; m.position.y = q[1]; }); }

  /* ---- display ---- */
  u.put(b.rbox(202.5, 114.2, 3, 8, pl('#0f1112'), 1.2), 350.1, 65.7);
  const zd = 3; u.many('screen', [[350.7, 57.1]], [S(b.rbox(144, 69.4, .7, 3, pl('#060707'), .2))], { z: zd, press: 0, zoom: 7 });
  { const s = k.screen(110.6 * U, 66.4 * U, 1320, (g, W, Hh, q) => { g.setTransform(W / 880, 0, 0, Hh / 534, 0, 0); const id = q.id || 'home/home'; if (M32LCD.D[id] && PICS[id]) M32LCD.draw(g, id, q.set || {}); else { g.fillStyle = '#050607'; g.fillRect(0, 0, 880, 534); g.fillStyle = '#7c858b'; g.font = '28px Barlow,Arial,sans-serif'; g.textAlign = 'center'; g.fillText('The manual has no picture of this tab', 440, 270); } g.setTransform(1, 0, 0, 1, 0, 0); }); s.userData.part = 'screen'; u.put(s, 336.3, 57.1, zd + .85); }
  /* main meters: 18 segments, lit as in the picture on page 17 */
  { const map = tex(520, 1420, (g, W, Hh) => { const s = W / 24, X = x => (x - 398.6) * s, Y = v => (v - 24.5) * s, MK = ['CLIP', '-2', '-4', '-6', '-8', '-10', '-12', '-15', '-18', '-21', '-24', '-27', '-30', '-33', '-36', '-39', '-42', '-45']; g.textAlign = 'center'; g.textBaseline = 'middle'; MK.forEach((a, i) => { const v = 27.6 + i * 3.172; for (const [x, on] of [[402.8, 3], [412.8, 5], [417.8, 3]]) { g.fillStyle = i < on ? '#3a1512' : i < 10 ? '#f0602a' : '#45c060'; g.fillRect(X(x) - 1.5 * s, Y(v) - .6 * s, 3 * s, 1.2 * s); } g.fillStyle = WHITE; g.font = `600 ${2.1 * s}px ${FONT}`; g.fillText(a, X(407.9), Y(v)); }); g.font = `600 ${1.8 * s}px ${FONT}`; g.fillText('M/C', X(402.8), Y(84.8)); g.fillText('SOLO', X(402.8), Y(87)); g.fillText('L', X(412.8), Y(84.8)); g.fillText('R', X(417.8), Y(84.8)); });
    const h = 24 * 1420 / 520, m = new T.Mesh(new T.PlaneGeometry(24 * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false })); m.userData.ink = 1; const g = new T.Group; g.add(m); g.add(new T.Mesh(new T.PlaneGeometry(23 * U, 64 * U), pl('#060707')).translateZ(-.05 * U)); u.put(g, 410.6, 24.5 + h / 2, zd + .85); k.part('mainmeter', g, { zoom: 5 }); }
  const ZD = { z: zd }; u.many('encoder', [273.3, 298.9, 324.4, 349.6, 375.1, 400.3].map(x => [x, 108.6]), [S(b.cyl(7.4, .6, pl('#0a0b0b'))), ...knob(6.4, 17)], { ...K, ...ZD });
  for (const [x0, y0, x1, y1] of [[1235, 588, 1198, 622], [1330, 588, 1306, 635], [1418, 588, 1418, 641], [1506, 588, 1531, 635], [1601, 588, 1639, 622]]) { const w = Math.hypot(x1 - x0, y1 - y0) / 4.382, m = b.rbox(w, 1.3, .1, .6, pl('#000'), .02); m.rotation.z = -Math.atan2(y1 - y0, x1 - x0); u.put(m, (PX(x0) + PX(x1)) / 2, (PV(y0) + PV(y1)) / 2, zd); }
  { const sh = b.rbox(32, 21, 4.4, 7, SILVER, 1.4); u.many('nav', [[430, 105.2]], [S(sh), S(b.rbox(29.8, 18.8, 1, 6, pl('#17191a'), .4), 3.9), S(b.shapeMesh([[-6.5, -3], [6.5, -3], [6.5, 3], [-6.5, 3]], .3, pl('#0c0d0e')), 4.8), ...[[0, 6.4, 0], [0, -6.4, Math.PI], [-11, 0, Math.PI / 2], [11, 0, -Math.PI / 2]].map(([x, y, a]) => { const t = new T.Shape(); t.moveTo(0, 1.3 * U); t.lineTo(-1.3 * U, -U); t.lineTo(1.3 * U, -U); const g = new T.ShapeGeometry(t); g.rotateZ(a); g.translate(x * U, y * U, 4.95 * U); return { geo: g, mat: lab(WHITE), ink: 1 }; })], { ...ZD, press: 1, zoom: 5 }); }
  [['home', 'meters', 'routing', 'library', 'effects'], ['setup', 'monitor', 'scenes', 'mute', 'utility']].forEach((c, j) => c.forEach((id, i) => { const x = [265.8, 435.3][j], y = V([75.2, 86.1, 97.5, 108.7, 119.7][i]), word = id == 'mute' ? 'MUTE GRP' : id.toUpperCase(); u.many('k-' + id, [[x, y]], pill(20, 9, 3.4), { ...ZD, press: 1, zoom: 5 }); const m = k.screen(16.6 * U, 5.2 * U, 240, (g, W, Hh, s) => { const on = SCREENS[s.s || 0].key == word, c = id == 'mute' ? RED : on ? OR : WHITE; g.fillStyle = '#141718'; g.fillRect(0, 0, W, Hh); g.fillStyle = c; g.font = `600 44px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, W / 2, Hh / 2 + 2, W - 8); }); m.userData.part = 'k-' + id; u.put(m, x, y, zd + 2.85); }));

  /* ================= lower panel ================= */
  const lo = b.panel(scene, 'top', W0, 618.65, 1, 0, 85.2, D0 - 309.325); lo.w = W0; lo.h = 618.65;
  const seq = (x, n, s = 23.47) => Array.from({ length: n }, (_, i) => x + s * i), inX = seq(39.4, 8), buX = seq(239.1, 8), MX = 438.8, ST = 11.73, G9 = 18.9;
  const MARK = [['10', 416.1, 1], ['5', 428.7], ['0', 441.2, 1], ['5', 453.8], ['10', 466], ['20', 478.4], ['30', 491], ['40', 497.5], ['50', 503.5], ['70', 509.8], ['∞', 516, 1]].map(([a, y, h]) => [a, y + G9, h]);
  const METY = [278.6, 283.7, 286.9, 290, 293.2, 296.4, 299.6, 304.6].map(y => y + G9);
  lo.print(22, 256, 456.1, 594, PANEL, (g, L) => {
    const { t } = L, X = x => L.X(x), Y = y => L.Y(y), y0 = 270.5, y1 = 567.3, box = (x0, x1) => { g.strokeStyle = L.W; g.lineWidth = .4 * L.s; const r = 2.4 * L.s; g.beginPath(); g.moveTo(X(x0), Y(350)); g.lineTo(X(x0), Y(y0) + r); g.arcTo(X(x0), Y(y0), X(x1), Y(y0), r); g.arcTo(X(x1), Y(y0), X(x1), Y(y0 + 8), r); g.lineTo(X(x1), Y(350)); g.moveTo(X(x0), Y(384)); g.lineTo(X(x0), Y(y1) - r); g.arcTo(X(x0), Y(y1), X(x1), Y(y1), r); g.arcTo(X(x1), Y(y1), X(x1), Y(y1 - 8), r); g.lineTo(X(x1), Y(384)); g.stroke(); };
    [...inX, ...buX, MX].forEach(x => { box(x - ST, x + ST); g.fillStyle = L.W; for (const [a, y, hv] of MARK) { g.fillRect(X(x - 8.6), Y(y) - (hv ? .42 : .25) * L.s, 6 * L.s, (hv ? .84 : .5) * L.s); g.fillRect(X(x + 1.9), Y(y) - (hv ? .42 : .25) * L.s, 5 * L.s, (hv ? .84 : .5) * L.s); t(a, x + 9.3, y, 1.7); } });
    [...inX, ...buX].forEach(x => ['COMP', 'CLIP', '-6', '-12', '-18', '-30', '-60', 'GATE'].forEach((a, i) => t(a, x + 1.2, METY[i], 1.75, L.W, 'left'))); t('COMP', MX + 1.2, METY[0], 1.75, L.W, 'left'); t('MAIN', MX, 411.8, 2.9);
  }, 9);
  const w2 = [], O = (id, xy, l, o) => lo.many(id, xy, l, { press: 1, ...o }), bt = (id, xs, y, a, c, z = 2.1) => { O(id, xs.map(x => [x, y]), oval); xs.forEach(x => w2.push([a, x, y, z, c])); };
  for (const [xs, q] of [[inX, ['select', 'solo', 'mute', 'fader', 'chmeter']], [buX, ['busselect', 'bussolo', 'busmute', 'busfader', 'busmeter']], [[MX], ['mainselect', 'mainsolo', 'mainmute', 'mainfader', 'maincomp']]]) {
    O(q[0], xs.map(x => [x, 280.6]), round, { zoom: 6 }); xs.forEach(x => w2.push(['SEL', x, 280.6, 2, BLUE])); bt(q[1], xs, 338.4, 'SOLO', YEL); bt(q[2], xs, 394.9, 'MUTE', RED);
    if (q[4] == 'maincomp') { O('maincomp', [[MX - 3, METY[0]]], strip(6, 6), { press: 0, zoom: 4 }); leds(lo, 0, [MX - 3], [[METY[0], Y1]]); } else { O(q[4], xs.map(x => [x - 3.2, 310.4]), strip(6, 33), { press: 0, zoom: 4.5 }); leds(lo, 0, xs.map(x => x - 3.2), METY.map((y, i) => [y, [Y1, R1, Y1, Y1, Y1, G1, G1, R1][i]])); }
    lo.many(null, xs.map(x => [x, 485]), [{ ...S(b.rbox(3, 111, .3, 1.4, pl('#040505'), .05)), flat: 1 }], { z: .08 });
    /* fader cap: dished black top, silver sides, round spot */
    const cap = (() => { const pts = [[-13.2, 1.6], [-13.2, 7.2], [-11.6, 10.6], [-9.4, 11.4], [-6, 9.6], [-2.5, 8.6], [2.5, 8.6], [6, 9.6], [9.4, 11.4], [11.6, 10.6], [13.2, 7.2], [13.2, 1.6]], mk = (w, m, v) => { const o = b.extrude(b.shape(pts), w, m, v); o.geometry.translate(0, 0, -w / 2 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); return o; }, a = mk(13, SILVER, .8), c = mk(10.4, pl('#161819'), .3); c.geometry.translate(0, 0, .35 * U); return [S(a), S(c), { ...S(b.cyl(3.4, .4, pl('#c9cccb')), 8.75), flat: 1 }, S(b.box(1.6, 6, 2, plain))]; })();
    lo.many(q[3], xs.map(x => [x, 485]), cap, { z: .2, press: 0, zoom: 6 });
  }
  bt('clearsolo', [MX], 318.4, 'CLR\nSOLO', YEL, 1.9);
  words(lo, w2, 9);
  /* channel displays: windows with small blue screens; the pictures show "01" and a name on each */
  for (const [x0, x1, xs, id] of [[23.6, 220, inX, 'scribble'], [223.3, 419.8, buX, 'busscribble'], [422.3, 455.5, [MX], 'mainscribble']]) {
    lo.many(id, [[(x0 + x1) / 2, 367]], [S(b.rbox(x1 - x0, 31.3, 1.4, 2.4, pl('#0a0b0c'), .5)), S(b.rbox(x1 - x0 - 6, 24, .2, 1.4, pl('#040506'), .05), 1.35)], { press: 0, zoom: 6 });
    xs.forEach((x, i) => { const m = k.screen(21 * U, 16 * U, 210, (g, W, Hh, s) => { const q = g.createRadialGradient(W * .55, Hh * .5, 6, W * .5, Hh * .5, W * .62); q.addColorStop(0, '#1d5fb0'); q.addColorStop(1, '#071a38'); g.fillStyle = q; g.fillRect(0, 0, W, Hh); g.fillStyle = '#7fe0ff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `600 34px "Courier New",monospace`; g.fillText('01', 12, 28); g.fillText('MixBus', 12, Hh - 28); for (let j = 0; j < 4; j++) g.fillRect(W - 48, Hh * .36 + j * 14, 34, 5); }); m.userData.part = id; lo.put(m, x, 367, 1.85); });
  }

  /* ================= rear ================= */
  const r = b.panel(scene, 'right', W0, 210, 1, 0, 105, D0 - DP), rs = (id, xy, l, o) => r.many(id, xy, l, { zoom: 6, ...o });
  const oX = seq(41.6, 8, 26.03), iX = seq(254.3, 8, 26.03);
  r.print(22, 57, 456.1, 207, '#1f2324', (g, L) => {
    const t = (a, x, y, z = 2.2, al) => L.t(a, RX(x), RY(y), z, L.W, al), fr = (x0, y0, x1, y1) => L.line(RX(x0), RY(y0), RX(x1), RY(y1), 1.6, .4);
    fr(54, 145, 263, 311); t('TALKBACK', 111, 155); t('MIC', 111, 302, 2); t('MONITOR', 219, 155); t('L', 179, 197); t('R', 179, 276); t('BAL/UNBAL', 219, 235, 1.6);
    fr(275, 145, 924, 311); L.wire([[RX(279), RY(235)], [RX(920), RY(235)]], .4); [[380, 6], [418, 6], [476, 5], [592, 5], [671, 4], [750, 3], [830, 2], [909, 1]].forEach(([x, n]) => { t(n, x, 155); t(n, x, 302); }); for (const y of [206, 264]) { t('R', 382, y); t('L', 510, y); L.wire([[RX(418), RY(y)], [RX(475), RY(y)]], .3); }
    g.save(); for (const [a, y] of [['AUX IN', 190], ['AUX OUT', 273]]) { g.save(); g.translate(L.X(RX(287)), L.Y(RY(y))); g.rotate(-Math.PI / 2); g.font = `600 ${2.9 * L.s}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = L.W; g.fillText(a, 0, 0); g.restore(); } g.restore();
    fr(54, 319, 924, 464); fr(938, 145, 1816, 464); [...Array(8)].forEach((_, i) => { t('OUT ' + (8 - i), 111 + 108.4 * i, 454); t('IN ' + (8 - i), 997 + 108.3 * i, 155); t('IN ' + (16 - i), 997 + 108.3 * i, 454); }); t('(MAIN RIGHT)', 111, 437, 1.6); t('(MAIN LEFT)', 219, 437, 1.6);
    t('AC/POWER', 126, 474); t('100-240V~50/60Hz 70W', 126, 487, 1.5); fr(64, 497, 189, 634); fr(897, 493, 998, 634); t('ETHERNET', 948, 624); fr(1019, 493, 1225, 634); t('MIDI', 1122, 624); t('IN', 1064, 509, 2); t('OUT', 1181, 509, 2); fr(1246, 493, 1378, 634); t('ULTRANET', 1312, 624); fr(1399, 493, 1627, 634); t('SHIELDED CABLE (STP) ONLY', 1512, 612, 1.4); t('B ▬ AES50 ▬ A', 1512, 624);
  }, 9);
  const grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y])), sc = (xs, ys) => r.screws(xs.flatMap(x => ys.flatMap(y => [[x - 9.7, y - 9.8], [x + 9.7, y + 9.8]])), 2, '#6f7473');
  const trs = () => b.trs({ r: 7.4, r2: 6.4 }), Y1r = 105.2, Y2r = 137.9;
  rs('extmic', [[41.6, Y1r]], b.xlrF({ latchC: '#c9cdcc' })); rs('montrs', [[67.7, 95.7], [67.7, 114.7]], trs());
  rs('aux', grid([223.9, 204.8, 185.8, 166.7, 147.7, 96.9], [95.7, 114.7]), trs()); rs('aux', grid([115.8], [98.6, 112.7]), b.rca('#b81c26')); rs('aux', grid([128.6], [98.6, 112.7]), b.rca('#e6e6e2')); r.screws([[122.2, 105.5]], 2.4);
  rs('xlrout', grid(oX.slice().reverse(), [Y2r]), b.xlrM()); rs('xlrin', grid(iX.slice().reverse(), [Y1r, Y2r]), b.xlrF({ latchC: '#b9bdbc' })); sc([41.6, ...iX], [Y1r]); sc([...oX, ...iX], [Y2r]);
  r.led('xlrin', grid(iX.map(x => x - 11.2), [Y1r + 10.2, Y2r + 10.2]), '#d8402c', 0, 1.2);
  /* mains inlet with the switch above it */
  rs('power', [[45.2, 184.6]], [S(b.rbox(27.6, 33, 3, 2, pl('#2a2e30'), .8))]); r.many('power', [[45.2, 175.2]], b.rocker(22, 11).map(l => (l.geo.translate(0, 0, 3 * U), l)), { zoom: 6, press: 1 }); rs('power', [[45.2, 191.4]], b.iec().map(l => (l.geo.scale(.92, .82, 1), l.geo.translate(0, 0, 3 * U), l)));
  const lamp = (id, xy, c, q) => r.many(id, xy, [S(b.ring(q + .5, q, .5, pl('#0c0c0c'))), { ...S(b.cyl(q, .9, new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }))), flat: 1 }], { z: 1.4, zoom: 4 });
  /* expansion card: DN32-LIVE, from the photo in Klark Teknik's product document, 165 mm wide */
  if (model == 'live') {
    const F = .1179, X = p => 146.5 + (p - 700) * F, Y = p => 185.1 + (p - 129) * F;
    rs('livecard', [[146.5, 185.1]], [S(b.rbox(165, 30.4, 1.2, 3.6, pl('#25282a'), .3))], { zoom: 7 });
    { const m = new T.Mesh(new T.PlaneGeometry(163 * U, 29 * U), b.printed(tex(1630, 290, g => { g.fillStyle = '#25282a'; g.fillRect(0, 0, 1630, 290); const q = p => 815 + (p - 700) * 1.179, r = p => 145 + (p - 129) * 1.179; g.strokeStyle = g.fillStyle = '#e4e6e6'; g.textBaseline = 'middle'; const w = (a, x, y, z, al = 'center') => { g.font = `600 ${z}px ${FONT}`; g.textAlign = al; g.fillText(a, q(x), r(y)); };
      w('KLARK TEKNIK', 50, 28, 30, 'left'); w('DN32-LIVE', 1332, 28, 28, 'right'); w('USB 2.0', 350, 99, 21); w('ACCESS', 485, 144, 21); w('ACCESS', 1158, 144, 21); w('SD / SDHC', 825, 96, 40);
      g.lineWidth = 4; g.beginPath(); g.moveTo(q(312), r(68)); g.lineTo(q(380), r(68)); g.moveTo(q(328), r(68)); g.lineTo(q(340), r(56)); g.lineTo(q(356), r(56)); g.moveTo(q(336), r(68)); g.lineTo(q(348), r(79)); g.lineTo(q(364), r(79)); g.stroke(); g.beginPath(); g.arc(q(317), r(68), 6, 0, 7); g.arc(q(356), r(56), 5, 0, 7); g.fill(); g.fillRect(q(362), r(75), 9, 9); g.beginPath(); g.moveTo(q(378), r(62)); g.lineTo(q(388), r(68)); g.lineTo(q(378), r(74)); g.fill();
      for (const [x, n] of [[649, '2'], [994, '1']]) { g.lineWidth = 3; g.beginPath(); [[-41, 56], [41, 56], [41, 122], [36, 122], [36, 130], [41, 130], [41, 152], [25, 167], [-41, 167], [-41, 122], [-36, 122], [-36, 114], [-41, 108]].forEach(([a, c], i) => g[i ? 'lineTo' : 'moveTo'](q(x + a), r(c))); g.closePath(); g.stroke(); w(n, x, 98, 34); for (let i = 0; i < 8; i++) g.fillRect(q(x - 36 + i * 8), r(150), 5, 14); } }))); m.userData.ink = 1; m.userData.part = 'livecard'; r.put(m, 146.5, 185.1, 1.35); }
    r.many('liveusb', [[X(350), Y(162)]], b.usbB(), { z: 1.4, zoom: 5 }); lamp('liveusb', [[X(242), Y(180)]], '#ff2418', 1.7); lamp('sdaccess', [[X(484), Y(180)], [X(1158), Y(180)]], '#ffb020', 1.6);
    r.many('sdslot', [[X(649), Y(193)], [X(994), Y(193)]], [S(b.rbox(28.6, 3.8, 1, .4, pl('#3a3e40'), .2)), S(b.rbox(25.6, 2.3, .3, .3, pl('#000'), .05), 1)], { z: 1.4, zoom: 5 });
    r.many('livecard', [[X(140), Y(116)], [X(1267), Y(116)]], [S(b.cyl(3.1, 6, SILVER, 2.8))], { z: 1.4 }); r.many(null, [[X(43), Y(129)], [X(1357), Y(129)]], [S(b.cyl(2.4, .6, pl('#0b0c0c')))], { z: 1.2 }); r.screws([[X(151), Y(181)], [X(821), Y(181)], [X(1250), Y(181)]].map(([x, y]) => [x, y]), 2.3);
  } else {
  /* expansion card DN32-USB */
  rs('card', [[146.5, 185.1]], [S(b.rbox(160, 30.4, 1.2, 3, pl('#171a1b'), .3))], { zoom: 7 });
  { const m = new T.Mesh(new T.PlaneGeometry(136 * U, 27 * U), b.printed(tex(1360, 270, g => { g.fillStyle = '#171a1b'; g.fillRect(0, 0, 1360, 270); g.strokeStyle = g.fillStyle = WHITE; g.lineWidth = 4; g.strokeRect(6, 6, 1348, 258); g.fillRect(6, 6, 1348, 52); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#171a1b'; g.font = `600 36px ${FONT}`; g.fillText('32-CHANNEL USB AUDIO INTERFACE', 680, 34); g.fillStyle = WHITE; g.font = `600 30px ${FONT}`; g.fillText('USB 2.0', 938, 84); g.textAlign = 'left'; g.font = `600 34px ${FONT}`; g.fillText('KLARK TEKNIK', 190, 118); g.font = `600 62px ${FONT}`; g.fillText('DN32 USB', 190, 184); }))); m.userData.ink = 1; m.userData.part = 'card'; r.put(m, 146.5, 185.1, 1.35); }
  r.many('card', [[172.2, 189.1]], b.usbB(), { z: 1.4, zoom: 5 }); r.many('card', [[86.5, 185], [211.3, 185]], [S(b.cyl(3, 5, SILVER, 2.6))], { z: 1.4 }); lamp('card', [[154.9, 191]], '#e02c2c', 1.3); r.many(null, [[69.3, 185], [223.7, 185]], [S(b.cyl(2.2, .6, pl('#0b0c0c')))], { z: 1.2 });
  }
  const din = b.din5(); din[0].mat = metal('#9a9f9e', .45); din.push({ ...S({ geometry: b.join([[-5, 0], [-3.5, 3.5], [0, 5], [3.5, 3.5], [5, 0]].map(([x, y]) => b.cyl(.7, 2.4, '#fff').geometry.translate(x * U, -y * U, 0))), material: SILVER }, .9) });
  rs('ethernet', [[242.6, 186.9]], b.rj45()); rs('midi', [[270.6, 183.7], [298.5, 183.7]], din); rs('ultranet', [[330.4, 181.4]], b.ether()); rs('aes50', [[365.2, 181.4], [391.2, 181.4]], b.ether()); sc([330.4, 365.2, 391.2], [181.4]);
  /* seam, slots and screws above the panel */
  r.many(null, [[W0 / 2, 56]], [S(b.box(435, .9, .1, pl('#050606')))], { z: .02 }); r.many(null, [[61, 53.2], [175, 53.2], [302, 53.2], [417, 53.2]], [S(b.rbox(19, 1.5, .15, .7, pl('#000'), .02))], { z: -1.75 }); r.screws([30.8, 132.4, 239.1, 345.8, 447.4].map(x => [x, 47.3]), 2.6);
}

const at = (x, d, h) => [(x - W0 / 2) * U, h * U, (D0 - d) * U];
Guide({
  title: 'Midas M32R', maker: 'Midas', example: 'phantom power',
  intro: 'Every button, screen and connector of the M32R digital mixer, explained from the manual.',
  manual: { url: MANUAL.url, name: 'Official M32R user manual (PDF)', date: 'copy at the dealer Leisuretec', offset: MANUAL.offset, page: p => typeof p == 'string' ? MANUAL.live.url + '#page=' + MANUAL.live.pdf(+p.slice(4)) : MANUAL.url + '#page=' + p, label: p => typeof p == 'string' ? 'page ' + p.slice(4) + ' of the DN32-LIVE guide' : 'page ' + p },
  models: [{ id: 'm32r', n: 'M32R' }, { id: 'live', n: 'M32R LIVE', over: { title: 'Midas M32R LIVE', intro: 'Every button, screen and connector of the M32R LIVE digital mixer with its SD card recorder, explained from the manuals.' } }],
  sources: [{ n: 'M32R user manual, pages 56 and 57: dimension drawings (shape, sizes and positions)', url: MANUAL.url + '#page=56' },
    { n: 'M32R LIVE quick start guide, pages 12 and 23: flat pictures of the panel and the rear', url: 'https://leisuretec.co.uk/cdn/shop/files/M32R_LIVE_Quick_Start_Guide.pdf#page=7' },
    { n: 'Klark Teknik DN32-LIVE quick start guide: the recording card of the M32R LIVE', url: MANUAL.live.url },
    { n: 'Klark Teknik DN32-LIVE product document: photo of the front of the card', url: 'https://r2.gear4music.com/media/64/647172/download_647172.pdf' }],
  dist: 20, center: [0, 1.2, 0], floor: -13.43 * U,
  views: {
    all: { n: 'Overview', az: -18, el: 42, d: 18.5, t: [0, 1, 0] }, top: { n: 'From above', az: 0, el: 78, d: 19, t: [0, 1.2, 0] },
    strip: { n: 'Channel strip', az: 0, el: 58, d: 7.6, t: at(125, 465, 145) }, screen: { n: 'Display', az: 0, el: 58, d: 6.2, t: at(350, 500, 165) }, layer: { n: 'Layers and assign', az: 0, el: 58, d: 6.4, t: at(338, 415, 115) }, input: { n: 'Inputs', az: 0, el: 68, d: 8.6, t: at(122, 200, 85) }, bus: { n: 'Groups and main', az: 0, el: 68, d: 8.8, t: at(345, 200, 85) },
    rear: { n: 'Rear', az: 180, el: 6, d: 12, t: [0, 1.4, 0] }, front: { n: 'Front', az: 0, el: 5, d: 14, t: [0, 1.4, 0] }, side: { n: 'Side', az: 90, el: 4, d: 15.5, t: [0, 1.4, 0] },
  },
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any knob, button, fader or socket to read what it does. New to mixers? Start with Select, then Gain, then the channel fader.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The drawings show no underside, so only the feet are there.', 'The lights show the positions in the manual’s pictures, not a real sound.', 'The rounding of the side covers can differ a little, because the drawings show them from three sides only.'],
  modelNote: 'Shape, sizes and positions come from the drawings on pages 56 and 57 of the manual. Labels follow the pictures of the panel and the rear. The Midas logos are left out.',
});
}
