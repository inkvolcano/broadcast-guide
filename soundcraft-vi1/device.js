/* Soundcraft Vi1: 3D model and the Guide() call. Content is in content.js, the screen in display.js.
   Scale: U scene units per mm. Overall 1034 x 394 x 711 mm, plus 20 mm of connectors.
   Shape and positions: measured in the vector drawings on page 10 of the spec sheet. x from the left, D = depth from the front, Y = height above the table.
   Labels and the lower deck: pictures on pages 21 to 25, 30, 44 and 115 of the manual, and the photo in Soundcraft's brochure. */
{
const U = 1 / 130, W0 = 1034, D0 = 711 / 2, IN = 45, BW = 944, R2 = Math.SQRT2;
const SILVER = '#c3c6c8', PLATE = '#eceeee', GREY = '#a9adaf', INK = '#17191b', RED = '#ff3446', GRN = '#3dff6a', BLUE = '#2f6bff', AMB = '#ff9a2a';
const zD = d => (D0 - d) * U, V = y => (373.1 - y) * R2, DK = d => (414 - d) * 1.0014;   // V: drawing height to distance down the upper panel; DK: depth to distance down the deck

function build(k) {
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), black = pl('#101213');
  const seq = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i), grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y]));

  /* ================= body ================= */
  const slab = (pts, x, w, m, v = 0) => { const o = b.extrude(b.shape(pts), w, m, v); o.rotation.y = Math.PI / 2; o.position.set((x - W0 / 2) * U, 0, D0 * U); scene.add(o); return o; };
  const body = pl(SILVER), dull = pl('#b4b8ba');
  slab([[78, 7.7], [711, 7.7], [711, 82], [705, 116], [666, 262], [716, 312], [718, 338], [702, 370], [690, 383], [674, 391], [665, 388.5], [661, 381], [664, 374], [676, 371], [414, 109], [414, 102.6], [70, 84.6], [73, 44], [73, 13]], IN, BW, body);
  /* ribbed armrest */
  const ARM = [[70.5, 86.5], [22, 84.5], [8, 83.5], [3.5, 79], [4, 69], [20, 54], [44, 42], [62, 36], [74, 35], [74, 60]]; slab(ARM, IN, BW, pl('#131415'));
  for (const [d, y] of [[63, 86.2], [53, 85.8], [43, 85.4], [33, 85], [23, 84.5], [12, 83.6]]) { const r = b.rbox(BW, 4.6, 2, 1, pl('#262829'), .8); r.rotation.x = -Math.PI / 2 + .053; r.position.set(0, (y - .6) * U, zD(d)); scene.add(r); }
  /* end caps, black, with rounded edges. The upper ones get narrower towards the top, as in the front drawing */
  const UP = [[409, 114.5], [645, 354.6], [651, 367], [656, 381], [664, 390], [674, 393.6], [684, 389.5], [690, 384.6], [716, 358.6], [720, 351], [718, 341.5], [706, 328], [600, 221.7], [500, 121.7], [490, 115.6], [478, 113.8], [412, 111]];
  const LO = [[480, 113.7], [300, 105], [60, 92.3], [20, 89.8], [8, 88.4], [2, 84], [0, 77], [3, 66.5], [20, 50.6], [42, 39.5], [62, 32.9], [80, 31.5], [200, 35.6], [385, 42.3], [410, 47.4], [450, 72.1], [475, 96], [482, 106]];
  const capM = pl('#1a1c1e'), inset = (pts, s) => { const n = pts.length; let A = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; }); const f = A > 0 ? 1 : -1; return pts.map((p, i) => { const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n], n1 = [p[1] - a[1], a[0] - p[0]], n2 = [c[1] - p[1], p[0] - c[0]], l1 = Math.hypot(...n1), l2 = Math.hypot(...n2), m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], d = Math.max(.5, (m[0] * n1[0] + m[1] * n1[1]) / l1); return [p[0] - f * s * m[0] / d, p[1] - f * s * m[1] / d]; }); };
  const soft = (p, lim, n) => { for (; n--; lim /= 2) p = p.flatMap((a, i) => { const z = p[(i + 1) % p.length], q = Math.min(.25, lim / Math.hypot(z[0] - a[0], z[1] - a[1])), m = t => [a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t]; return [m(q), m(1 - q)]; }); return p; };
  for (const sd of [-1, 1]) for (const [pts, w, taper] of [[soft(UP, 6, 3), 35, 1], [soft(LO, 12, 3), 45, 0]]) {
    const B = 8, g = new T.ExtrudeGeometry(b.shape(inset(pts, B * .8)), { depth: (w - B) * U, bevelEnabled: true, bevelThickness: B * U, bevelSize: B * .8 * U, bevelSegments: 8, curveSegments: 1 }); // the inner bevel sits inside the body
    const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const Y = a.getY(i) / U; let z = a.getZ(i) / U; if (z < 0) z = 0; if (taper && Y > 240) z *= (35 - 9.2 * ((Y - 240) / 154) ** 1.7) / 35; a.setZ(i, z * U); } g.computeVertexNormals();
    const m = k.mesh(g, capM); m.rotation.y = Math.PI / 2; if (sd < 0) { const q = m.geometry; q.scale(1, 1, -1); const ix = q.attributes; for (const n of ['position', 'normal', 'uv']) { const r = ix[n].array, z = ix[n].itemSize; for (let i = 0; i < ix[n].count; i += 3) for (let j = 0; j < z; j++) { const t = r[i * z + j]; r[i * z + j] = r[(i + 1) * z + j]; r[(i + 1) * z + j] = t; } } q.computeVertexNormals(); }
    m.position.set(sd * BW / 2 * U, 0, D0 * U); scene.add(m);
  }
  /* cooling slots in both sides: centres and lengths from the drawing */
  { const L = [[18.4, [645.7, 245, 1], [626, 225.3, 4], [606.3, 205.6, 7], [586.6, 185.9, 10], [566.9, 166.2, 13], [547.3, 146.5, 16], [527.6, 126.8, 19]], [11.8, ...[0, 1, 2, 3, 4, 5, 6].map(i => [650.6 + 4.94 * i, 242.2 - 18.42 * i, 1])], [5.3, ...[0, 1, 2, 3, 4, 5, 6].map(i => [655.6 + 4.94 * i, 239.3 - 18.4 * i, 1])]], gs = [];
    for (const [s, ...rows] of L) for (const [d, y, n] of rows) for (let i = 0; i < n; i++) { const o = b.rbox(s * R2, 3.6, .4, 1.7, black, .05); o.geometry.rotateZ(Math.PI / 4); o.geometry.translate((d + 8.22 * i) * U, (y + .43 * i) * U, 0); gs.push(o.geometry); }
    const G = b.join(gs); for (const s of [-1, 1]) { const m = k.mesh(G, pl('#050606')); m.rotation.y = Math.PI / 2; m.position.set((s * (BW / 2 + .15) - .2) * U, 0, D0 * U); scene.add(m); } }
  for (const x of [68, 516.5, 965.5]) for (const d of [123, 670]) { const f = b.rbox(20.5, 21, 7.7, 2, pl('#0f1011'), .6); f.rotation.x = Math.PI / 2; f.position.set((x - W0 / 2) * U, 7.7 * U, zD(d)); scene.add(f); }
  /* front, under the armrest */
  const fr = b.panel(scene, 'left', BW, 36, 1, 0, 25.7, D0 - 73); fr.many(null, [...seq(77.4, 87, 5.5), ...seq(571, 70, 5.5)].map(x => [x - IN, 15.9]), [{ ...S(b.rbox(3.1, 25.6, .2, 1.5, pl('#050606'), .05)), flat: 1 }], { z: .05 });
  fr.many('hpsocket', [[964 - IN, 9.2]], [S(b.cyl(8, 2.2, metal('#8f9395', .4), 7.4)), S(b.ring(6.4, 3.4, 3, black), 1), S(b.cyl(3.3, .3, pl('#000')), 2.2)], { zoom: 5 });

  /* ================= shared parts ================= */
  const rim = c => c ? glow(c) : pl('#a4a9aa'), K = { turn: 1, press: 0, zoom: 6 }, P1 = { press: 1, zoom: 6 }, face = pl('#16181a');
  const flat = l => l.map(q => ({ ...q, flat: 1 }));
  const key = (c, w = 13.4, h = 11, r = 2) => flat([S(b.rbox(w, h, 2, r, rim(c), .4)), S(b.rbox(w - 2.6, h - 2.6, 3, r * .75, face, .4))]);
  const oval = (c, w = 17, h = 11) => flat([S(b.rbox(w, h, 2.4, h * .48, rim(c), .6)), S(b.rbox(w - 3.2, h - 3.2, 3.4, (h - 3.2) * .48, face, .5))]);
  const round = c => flat([S(b.cyl(5.8, 2, rim(c), 5.4)), S(b.cyl(4.6, 3, face, 4.3))]);
  const tri = (dir, c) => { const p = s => ({ r: [[-5.6 * s, -6.2 * s], [6.8 * s, 0], [-5.6 * s, 6.2 * s]], u: [[-6.6 * s, -5.4 * s], [6.6 * s, -5.4 * s], [0, 6 * s]], d: [[-6.6 * s, 5.4 * s], [0, -6 * s], [6.6 * s, 5.4 * s]] })[dir]; return flat([S(b.shapeMesh(p(1), 2, rim(c))), S(b.shapeMesh(p(.72), 3, face))]); };
  const words = (p, x0, y0, x1, y1, list, z = 4.3, c = '#f2f4f4') => { const w = x1 - x0, h = y1 - y0, s = Math.min(12, 4096 / w, 4096 / h), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [a, x, y, q = 2.2, col = c] of list) { g.fillStyle = col; g.font = `600 ${q * 1.32 * s}px ${FONT}`; const L = String(a).split('\n'); L.forEach((t, i) => g.fillText(t, (x - x0) * s, (y - y0 + (i - (L.length - 1) / 2) * q * 1.15) * s)); } }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; p.put(m, (x0 + x1) / 2, (y0 + y1) / 2, z); };
  const knob = () => [S(b.cyl(10, 2.4, pl('#0d0e0f'), 9.4)), ...b.cap(8.6, 7.4, 18, null, '#1c1e20')];
  const small = lit => [...b.collar(11, lit, '#ff7a22', '#3a3d3f', 15, .37), ...b.cap(6.9, 6.1, 14, '#d8dcdc', '#141516')];
  /* bar meter of the console: OVL, ten level lights, four gain reduction lights */
  const MK = ['OVL', '18', '12', '6', '0', '6', '12', '18', '24', '30', '36'], GR = ['2', '5', '10', '20'];
  const meter = (p, id, xs, y0, w, h, cols, num, o = {}) => { const s = 14, map = tex(w * s, h * s, (g, W, H) => { g.fillStyle = '#17191a'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const u = H / 16.6, line = (i, a, on, c) => { const y = (1 + i + (i > 10 ? .9 : 0)) * u; for (const q of cols) { g.fillStyle = on ? c : '#555b5d'; g.fillRect(W * q - w * .075 * s, y - u * .32, w * .15 * s, u * .64); } g.fillStyle = '#d8dcdc'; g.font = `600 ${u * .8}px ${FONT}`; g.fillText(a, W * (o.mid ?? .8), y); if (num && i > 2) g.fillText(i > 10 ? i - 10 : i - 2, W * .17, y); };
      MK.forEach((a, i) => line(i, a, i > (o.lit ?? 6), '#52e04a')); (o.gr || GR).forEach((a, i) => line(11 + i, a, 0, '#ff3a3a')); }), mt = new T.MeshBasicMaterial({ map, toneMapped: false });
    p.many(id, xs.map(x => [x, y0]), [S(b.rbox(w + 1, h + 1, .5, 1, pl('#0c0d0e'), .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 1.2 * U), mat: mt, ink: 1 }], { press: 0, zoom: 5 }); };

  /* ================= upper panel ================= */
  const LEN = 373.6, up = k.group(scene, 0, (373.1 - LEN / 2 / R2) * U, zD(678.1 - LEN / 2 / R2)); up.rotation.x = Math.PI / 4;
  const u = b.panel(up, 'top', W0, LEN, 1, 0, 0, 0), px = p => 45 + (p - 209) * .9813, pv = p => V(344.8) + (p - 320) * .983;
  const inX = seq(101.3, 16, 28.15), dkX = seq(101.3, 16, 28.2), ouX = seq(643, 8, 30.7), strips = (g, L, y0, y1) => { inX.forEach((x, i) => { g.fillStyle = i % 2 ? GREY : PLATE; g.fillRect(L.X(x - 14.1), L.Y(y0), 28.2 * L.s, (y1 - y0) * L.s); }); };
  u.print(45, 12, 560, LEN, SILVER, (g, L) => strips(g, L, 340, LEN), 8);
  u.print(560, 12, 989, LEN, SILVER, (g, L) => {
    const t = (a, x, y, z = 2.3, al) => L.t(a, x, y, z, INK, al), box = (x0, y0, x1, y1, a, tx) => { L.area(px(x0), pv(y0), px(x1), pv(y1), PLATE, 1.6); if (a) t(a, px(tx ?? (x0 + x1) / 2), pv(y0) + 5.4, 2.3); };
    box(738, 306, 789, 390); box(738, 393, 789, 467, 'ENCODER MODE'); box(738, 475, 789, 635, 'ENCODER MODE'); box(796, 410, 945, 466, 'SNAPSHOT CONTROL'); box(955, 413, 1127, 462, 'TALKBACK /OSC'); box(796, 472, 879, 548, 'EDIT'); box(890, 474, 1061, 547, 'MONITORING', 960); box(803, 561, 927, 606, 'OUTPUT FADER PAGES'); box(930, 561, 1052, 606, 'USER DEFINABLE'); box(1076, 299, 1133, 357, 'SYSTEM');
    ouX.forEach((x, i) => { g.fillStyle = i % 2 ? GREY : PLATE; g.fillRect(L.X(x - 15.35), L.Y(V(127)), 30.7 * L.s, (LEN - V(127)) * L.s); }); g.fillStyle = PLATE; g.fillRect(L.X(px(1069)), L.Y(pv(474)), (px(1127) - px(1069)) * L.s, (LEN - pv(474)) * L.s);
    t('MASTERS', 917, V(208.2) + 34, 3.4); for (const [a, x] of [['L', 854], ['R', 862.6], ['L', 898.4], ['R', 907], ['C', 927.4]]) t(a, x, V(208.2) - 31.5, 2.6);
    for (const [a, x] of [['SOLO BLEND', 728.7], ['SOLO TRIM', 761.6], ['PHONES', 794.5], ['MON VOL', 827.5]]) t(a, x, V(199.9) + 17.5, 2.3); t('LEVEL', 902.7, V(258) + 17, 2.3);
    for (const [x, a, c, d] of [[728.7, 'OFF', '-20dB', '-10dB'], [761.6, '-10dB', '0dB', '+10dB'], [794.5, 'OFF', '0dB', '+20dB'], [827.5, 'OFF', '0dB', '']]) { t(a, x - 9.4, V(199.9) + 12.6, 1.7); t(c, x, V(199.9) - 13.8, 1.7); t(d, x + 10, V(199.9) + 12.6, 1.7); }
    t('GEQ', 698.3, V(152.5) - 13.5, 2); [['25-125', 661.5], ['160-800', 679.9], ['1k-5k', 698.3], ['6k3-20k', 716.8]].forEach(([a, x]) => t(a, x, V(152.5) - 8.4, 1.8)); for (const [x, s] of [[643, -1], [735.2, 1]]) { g.fillStyle = INK; g.beginPath(); g.moveTo(L.X(x + 2.4 * s), L.Y(V(152.5) - 8.4)); g.lineTo(L.X(x - 1.8 * s), L.Y(V(152.5) - 10)); g.lineTo(L.X(x - 1.8 * s), L.Y(V(152.5) - 6.8)); g.fill(); }
    t('PFL', 790.1, V(220.7) - 4.2, 1.7); t('AFL', 799, V(220.7) - 4.2, 1.7); t('DATA', 929, V(329.1) + 5.6, 1.7); L.usb(938, V(329.1) + 5.6, 2, INK);
  }, 10);
  /* hood lines and screws */
  u.screws(grid([52, 982], [353.8, 254.3, 134.7].map(V)), 2.8, '#c9cdce');
  /* the two halves of the screen */
  for (const [id, y0, h, key_, sy] of [['upscreen', V(354.4), 135.6, 'out', 0], ['lowscreen', 181.6, 149.4, 'in', 7.2]]) {
    u.many(id, [[324, y0 + h / 2]], [S(b.rbox(484, h + 3, .8, 1.6, pl('#0a0b0c'), .2))], { press: 0, zoom: 7 });
    const s = k.screen(480 * U, 135 * U, 1600, (g, W, H, q) => { const sc = W / VI1.W; g.setTransform(sc, 0, 0, sc, 0, 0); VI1.draw(g, q[key_] || (key_ == 'in' ? 'in/home' : 'menu/main'), q.set || {}); g.setTransform(1, 0, 0, 1, 0, 0); }); s.userData.part = id; u.put(s, 324, y0 + h / 2 + sy, 1);
  }
  /* silver encoder bars */
  for (const [y, id] of [[171.8, 'upenc'], [340.9, 'lowenc']]) { u.put(b.rbox(506, 19.6, 14, 2.6, CHROME, 1.8), 324, y); u.many(id, inX.map(x => [x, y]), knob(), { ...K, z: 14 }); }
  const w1 = [], kk = (id, x, y, a, c, z = 2.1) => { u.many(id, [[x, V(y)]], key(c), P1); w1.push([a, x, V(y), z]); }, rr = (id, x, y, c, a = 'SETUP') => { u.many(id, [[x, V(y)]], round(c), P1); w1.push([a, x, V(y), 1.9]); };
  rr('menu', 601.2, 344.8, BLUE); kk('power', 913, 344.8, 'POWER\nON', GRN, 1.8); kk('muteall', 933, 344.8, 'MUTE\nALL O/P', RED, 1.7); u.many('data', [[933, V(329.1)]], b.usbA(), { zoom: 5 });
  kk('pageab', 601.2, 265.8, 'PAGE\nA', RED); kk('pageab', 601.2, 255, 'PAGE\nB'); kk('fastassn', 601.2, 217.6, 'FAST\nASSN'); kk('encmode', 601.2, 203.2, 'INPUT\nGAIN'); kk('encmode', 601.2, 192.4, 'GATE\nTHRS', RED); kk('encmode', 601.2, 181.6, 'PAN', null, 2.6); kk('encuser', 601.2, 170.8, 'USER 1'); kk('encuser', 601.2, 160, 'USER 2'); u.many('encflw', [[601.2, V(135.4)]], tri('r'), P1); w1.push(['FLW', 600.4, V(135.4), 1.9]);
  rr('cuesetup', 643, 273.2); kk('last', 687.8, 265.8, 'LAST'); u.many('cuearrow', [[732.5, V(265.8)]], tri('u'), P1); u.many('cuearrow', [[732.5, V(255)]], tri('d'), P1); kk('prev', 643, 255, 'PREV\nMODE'); kk('cueundo', 663, 255, 'UNDO'); kk('next', 687.8, 255, 'NEXT'); kk('recall', 712.5, 255, 'RECALL', null, 1.9); kk('store', 752.5, 255, 'STORE');
  rr('tbsetup', 787.7, 273.2); kk('tbint', 787.7, 255, 'INT', null, 2.6); kk('tbext', 807.7, 255, 'EXT', null, 2.6); [832.5, 852.5, 872.5].forEach((x, i) => kk('tbpreset', x, 255, 'PRESET\n' + (i + 1), null, 1.9)); u.many('tblevel', [[902.7, V(258)]], small([0]), K); u.many('tbmic', [[930.9, V(261.3)]], b.xlrF({ latchC: '#c9cdcc' }), { zoom: 5 });
  kk('editundo', 654.4, 217.6, 'UNDO'); kk('copy', 654.4, 203.2, 'COPY'); kk('paste', 673.3, 203.2, 'PASTE');
  rr('monsetup', 728.7, 228.4); u.many('monon', [[827.5, V(228.4)]], oval(GRN), P1); w1.push(['ON', 827.5, V(228.4), 3]); kk('monb', 827.5, 217.6, 'MON B'); u.led('pflafl', [[790.1, V(220.7)]], GRN, 1, 1.3); u.led('pflafl', [[799, V(220.7)]], '#33383a', 0, 1.3);
  [['soloblend', 728.7, [0]], ['solotrim', 761.6, [7]], ['phones', 794.5, [0, 1, 2, 3, 4, 5]], ['monvol', 827.5, [0, 1, 2, 3, 4]]].forEach(([id, x, l]) => u.many(id, [[x, V(199.9)]], small(l), K));
  meter(u, 'monmeter', [858.2], V(208.2), 20.1, 56, [.2, .8], 0, { mid: .5, gr: ['', '', '', ''] }); meter(u, 'mmeter', [902.7], V(208.2), 20.1, 56, [.2, .8], 0, { mid: .5, lit: 3, gr: ['1', '3', '6', '10'] }); meter(u, 'mmeter', [927.4], V(208.2), 9.6, 56, [.28], 0, { mid: .74, lit: 3, gr: ['1', '3', '6', '10'] });
  rr('opsetup', 643, 170.8); ['VCA', 'A', 'B', 'C', 'D', 'E'].forEach((a, i) => kk('oppages', 643 + 18.44 * i, 152.5, a, i ? null : RED, 3)); rr('userdef', 766, 170.8); seq(766, 6, 18.44).forEach((x, i) => kk('userdef', x, 152.5, 'F' + (i + 1), null, 2.8));
  u.many('lcd', ouX.map(x => [x, V(134.7)]), [S(b.rbox(27.6, 17.4, .7, 1, pl('#26292b'), .15))], { press: 0, zoom: 5 });
  { const m = new T.Mesh(new T.PlaneGeometry(240.4 * U, 15 * U), new T.MeshBasicMaterial({ transparent: true, toneMapped: false, map: tex(2404, 150, g => ouX.forEach((x, i) => { const X = (x - 643) * 10 + 127; g.fillStyle = '#6fc4ea'; g.fillRect(X - 124, 4, 248, 142); g.fillStyle = '#134a8c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 76px "Courier New",monospace'; g.fillText('VCA ' + (i + 1), X, 80); })) })); m.userData.ink = 1; m.userData.part = 'lcd'; u.put(m, 643 - 12.7 + 120.2, V(134.7), 1.6); }
  words(u, 590, 20, 945, 312, w1);

  /* ================= lower deck ================= */
  const dc = (414 + 70) / 2, dk = k.group(scene, 0, (81.55 + .0526 * dc) * U, zD(dc)); dk.rotation.x = .0526;
  const lo = b.panel(dk, 'top', W0, 344.5, 1, 0, .15, 0), Q = p => (1080 - p) * .9813;   // Q: height in the manual's picture to depth
  const FT = 239.4, FB = 127.6, FM = [['10', 0, 1], ['5', .105], ['0', .21, 1], ['5', .315], ['10', .42, 1], ['15', .5], ['20', .58, 1], ['30', .69], ['40', .775, 1], ['50', .85], ['60', .92, 1], ['∞', 1, 1]];
  const scale = (g, L, xs) => xs.forEach(x => FM.forEach(([a, q, hv]) => { const y = DK(FT - 4 - q * 103); g.fillStyle = INK; g.fillRect(L.X(x - 6.6), L.Y(y) - .14 * L.s, 4 * L.s, (hv ? .5 : .28) * L.s); g.fillRect(L.X(x + 2.6), L.Y(y) - .14 * L.s, 4 * L.s, (hv ? .5 : .28) * L.s); L.t(a, x + 9.3, y, 2, INK); }));
  lo.print(45, 0, 560, 344.4, SILVER, (g, L) => { strips(g, L, 0, 344.4); scale(g, L, dkX); dkX.forEach(x => L.t('MUTE\nSAFE', x + 8, DK(258.5), 1.5, INK)); }, 8);
  lo.print(560, 0, 989, 344.4, SILVER, (g, L) => {
    ouX.forEach((x, i) => { g.fillStyle = i % 2 ? GREY : PLATE; g.fillRect(L.X(x - 15.35), 0, 30.7 * L.s, 344.4 * L.s); }); g.fillStyle = PLATE; g.fillRect(L.X(888.9), 0, 56.9 * L.s, 344.4 * L.s); scale(g, L, [...ouX, 902.7, 931]); [...ouX, 902.7, 931].forEach(x => L.t('MUTE\nSAFE', x + 8, DK(258.5), 1.5, INK));
    L.t('MASTERS', 917.4, DK(318), 3.4, INK); L.t('LR', 900, DK(259), 3.2, INK); L.t('C', 928, DK(259), 3.2, INK);
    const box = (x0, y0, x1, y1, a) => { L.area(px(x0), DK(Q(y0)), px(x1), DK(Q(y1)), PLATE, 1.4); if (a) L.t(a, (px(x0) + px(x1)) / 2, DK(Q(y0)) + 3.6, 2, INK); };
    box(743, 680, 788, 705, 'FOLLOW OUTPUT SOLO'); box(743, 716, 788, 813, 'MUTE & VCA GROUPS'); box(746, 820, 788, 930, 'INPUT FADER PAGES'); box(746, 942, 788, 966, 'CUE'); box(743, 975, 790, 993); L.t('DISPLAY', px(776), DK(Q(727)), 1.7, INK); L.t('FIXED', px(755), DK(Q(832.5)), 1.7, INK);
  }, 9);
  const w2 = [], O = (id, xs, d, l, o = P1) => lo.many(id, xs.map(x => [x, DK(d)]), l, o), tx = (a, xs, d, z) => xs.forEach(x => w2.push([a, x, DK(d), z]));
  for (const [xs, q] of [[dkX, ['fkey', 'iso', 'meter', 'on', 'fader', 'solo', 'mutesafe']], [ouX, ['ofkey', 'oiso', 'ometer', 'oon', 'ofader', 'osolo', 'mutesafe']]]) {
    O(q[0], xs, 378, key(null, 11.4, 9.2)); tx('F', xs, 378, 2.8); O(q[1], xs, 362, key(null, 11.4, 9.2)); tx('ISO', xs, 362, 2.5); meter(lo, q[2], xs, DK(318.5), 14.5, 52.6, [.5], 1, { lit: q[2] == 'meter' ? 6 : 5 });
    O(q[3], xs, 276, oval(GRN, 16.8, 10.6)); tx('ON', xs, 276, 3); O(q[5], xs, 94.2, oval(null, 17.4, 12)); tx('SOLO\nSEL', xs, 94.2, 2.2);
  }
  O('miso', [917.4], 362, key(null, 11.4, 9.2)); tx('ISO', [917.4], 362, 2.5); O('mon', [902.7, 931], 276, oval(GRN, 16.8, 10.6)); tx('ON', [902.7, 931], 276, 3); O('msel', [917.4], 94.2, oval(null, 17.4, 12)); tx('SEL', [917.4], 94.2, 2.6);
  lo.led('mutesafe', dkX.map(x => [x + 8, DK(252)]), '#5a5f60', 0, 1.1); lo.led(null, [...ouX, 902.7, 931].map(x => [x + 8, DK(252)]), '#5a5f60', 0, 1.1);
  /* faders: slot, glowing guide and cap */
  const mid = (FT + FB) / 2, slot = c => flat([S(b.rbox(4.2, 112, .3, 1.8, pl('#050606'), .05)), ...(c ? [{ ...S(b.rbox(2, 110, .1, .9, glow(c), .02), .3), ink: 1 }] : [])]); lo.many(null, [...dkX, 902.7, 931].map(x => [x, DK(mid)]), slot(), { z: .5 }); lo.many(null, ouX.map(x => [x, DK(mid)]), slot('#2a5cff'), { z: .5 });
  const cap = () => { const pr = [[-13, 3], [-13, 13], [-10.5, 13.6], [-4, 11.2], [-.6, 10.6], [.6, 10.6], [4, 11.2], [10.5, 13.6], [13, 13], [13, 3]], o = b.extrude(b.shape(pr), 12.4, pl('#24272a'), .9); o.geometry.translate(0, 0, -6.2 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); const ln = (y, z, w, c) => ({ ...S(b.box(w, .8, .25, pl(c)), z, 0, y), flat: 1 }); return [S(o), ln(0, 10.6, 12.2, '#f2f4f4'), ln(6.4, 12.1, 10.2, '#8b9092'), ln(-6.4, 12.1, 10.2, '#8b9092'), S(b.box(1.4, 7, 3.2, black))]; };
  const zero = FT - 4 - .21 * 103; O('fader', dkX, zero, cap(), { press: 0, zoom: 6 }); O('ofader', ouX, zero, cap(), { press: 0, zoom: 6 }); O('mfader', [902.7, 931], zero, cap(), { press: 0, zoom: 6 });
  /* centre column */
  const c1 = px(755), c2 = px(776), C = (id, x, p, a, c, z = 2.1, l) => { O(id, [x], Q(p), l || key(c, 12.6, 10.2)); w2.push([a, x, DK(Q(p)), z]); };
  O('fadflw', [c2], Q(695), tri('r', BLUE)); w2.push(['FLW', c2 - .8, DK(Q(695)), 1.9]); C('vcasetup', c1, 736, 'SETUP', null, 1.9, round()); [752, 768, 784, 799].forEach((p, i) => C('mutegrp', c1, p, i + 1, null, 3)); C('dispsel', c2, 736, 'MTR', GRN, 2.4); C('dispsel', c2, 752, 'VCA/\nMG', null, 2);
  [842, 858, 874, 890].forEach((p, i) => C('inpages', c1, p, 'ABCD'[i], i ? null : RED, 3)); C('busses', c1, 906, 'BUSSES\n1-16', null, 1.8); C('busses', c1, 922, 'BUSSES\n17-24', null, 1.8); C('insetup', c2, 842, 'SETUP', null, 1.9, round()); [858, 874, 890, 906, 922].forEach((p, i) => C('userpages', c2, p, 'USER ' + (i + 1), null, 2.1));
  C('lastnext', c1, 955, 'LAST', null, 2.2); C('lastnext', c2, 955, 'NEXT', null, 2.2); C('gang', c1, 984, 'GANG', null, 2.2); C('soloclr', c2, 984, 'SOLO\nCLR', null, 2, oval(null, 16, 11.4));
  lo.screws(grid([52, 560, 982], [DK(378), DK(243), DK(94.2)]), 2.6, '#c9cdce');
  words(lo, 86, 15, 540, 335, w2.filter(q => q[1] < 545)); words(lo, 560, 15, 945, 335, w2.filter(q => q[1] >= 545));

  /* ================= rear ================= */
  const R = p => (p - 112) * .2705, RR = p => R(p + 1854);   // the manual's picture in two halves
  const ug = k.group(scene, 0, 189 * U, zD(685.5)); ug.rotation.x = Math.atan2(39, 146);
  const ru = b.panel(ug, 'right', BW, 151.1, 1, 0, 0, 0), uy = p => (262 - 7.7 - (815 - p) * .2705) / .966, Y1 = uy(135), Y2 = uy(282);
  const oX = seq(316, 16, 93.47).map(R), iX = seq(137, 16, 93.33).map(RR), dark = (L, a, x, y, z, al) => L.t(a, x, y, z, '#33373a', al);
  const rail = (g, L, x0, x1, y, a) => { const w = a.length * 1.9 + 3, m = (x0 + x1) / 2; g.strokeStyle = '#4a4e51'; g.lineWidth = .45 * L.s; g.beginPath(); g.moveTo(L.X(x0), L.Y(y)); g.lineTo(L.X(m - w / 2), L.Y(y)); g.moveTo(L.X(m + w / 2), L.Y(y)); g.lineTo(L.X(x1), L.Y(y)); g.stroke(); dark(L, a, m, y, 2.7); };
  const plate = (g, L, x0, x1) => { L.path(x0, uy(52), x1, uy(350), 3); g.fillStyle = '#cdd0d2'; g.fill(); g.strokeStyle = '#6d7275'; g.lineWidth = .7 * L.s; g.stroke(); g.fillStyle = '#5a5f62'; g.fillRect(L.X(x0 + 4), L.Y(uy(203)), (x1 - x0 - 8) * L.s, .5 * L.s); };
  ru.print(10, 44, 474, 146, SILVER, (g, L) => { plate(g, L, R(213), R(1822)); rail(g, L, R(272), R(1016), uy(69), 'LINE OUT'); rail(g, L, R(1022), R(1764), uy(69), 'LINE OUT'); for (const [a, c, n] of [[266, 540, 'MNTR-A'], [551, 727, 'MNTR-B'], [738, 1010, 'MASTERS'], [1020, 1764, 'LINE OUT']]) rail(g, L, R(a), R(c), uy(216), n); oX.forEach((x, i) => { dark(L, 16 - i, x + 8.6, uy(92), 3.2); dark(L, ['L', 'R', 'C', 'L', 'R', 'L', 'R', 'C'][i] ?? 32 - i, x + 7.6, uy(238), 3.2); if (i > 4 && i < 8) dark(L, 32 - i, x + 11.6, uy(240), 1.9); }); }, 8);
  ru.print(474, 44, 938, 146, SILVER, (g, L) => { plate(g, L, RR(38), RR(1642)); for (const y of [69, 215]) { rail(g, L, RR(91), RR(833), uy(y), 'MIC/LINE IN'); rail(g, L, RR(840), RR(1576), uy(y), 'MIC/LINE IN'); } iX.forEach((x, i) => { dark(L, 16 - i, x + 9, uy(92), 3.2); dark(L, 32 - i, x + 9, uy(238), 3.2); for (const y of [182, 328]) dark(L, '48V', x - 5.6, uy(y), 1.8); }); }, 8);
  const rs = (p, id, xy, l, o) => p.many(id, xy, l, { zoom: 5, ...o });
  rs(ru, 'lineout', [...oX.map(x => [x, Y1]).reverse(), ...oX.slice(8).map(x => [x, Y2])], b.xlrM()); rs(ru, 'monaout', oX.slice(0, 3).map(x => [x, Y2]), b.xlrM()); rs(ru, 'monbout', oX.slice(3, 5).map(x => [x, Y2]), b.xlrM()); rs(ru, 'masterout', oX.slice(5, 8).map(x => [x, Y2]), b.xlrM());
  rs(ru, 'micin', grid([...iX].reverse(), [Y1, Y2]), b.xlrF({ latchC: '#c9cdcc' })); ru.led('micin', iX.flatMap(x => [[x - 9.6, uy(182)], [x - 9.6, uy(328)]]), '#8c1c22', 0, 1.2);
  ru.screws([...oX, ...iX].flatMap(x => [Y1, Y2].flatMap(y => [[x - 9.4, y - 10], [x + 9.4, y + 10]])), 1.7, '#3a3d40'); ru.screws([240, 1796].map(R).concat([59, 1610].map(RR)).flatMap(x => [79, 178, 225, 323].map(y => [x, uy(y)])), 3.6, '#c9cdce'); ru.screws([[R(138), uy(349)], [RR(1720), uy(349)]], 3.8, '#c9cdce');
  /* row of slots in the ledge */
  const lg = k.group(scene, 0, 99 * U, zD(708)); lg.rotation.x = Math.atan2(6, 34); b.panel(lg, 'right', BW, 34, 1, 0, 0, 0).many(null, seq(R(253), 161, 20.05 * .2705).map(x => [x, 14.5]), [{ ...S(b.rbox(3, 7.4, .2, 1.2, pl('#0a0b0c'), .05)), flat: 1 }], { z: .1 });
  /* lower strip */
  const rl = b.panel(scene, 'right', BW, 74.3, 1, 0, 44.85, D0 - 711), y_ = p => (p - 541) * .2705, XY = (p, y) => [R(p), y_(y)], XZ = (p, y) => [RR(p), y_(y)];
  rl.print(4, 3, 474, 70, SILVER, (g, L) => {
    const B = '#1a1c1e'; for (const [a, c] of [[262, 668], [847, 1253]]) { L.path(R(a), y_(576), R(c), y_(760), 2); g.strokeStyle = '#6d7275'; g.lineWidth = .7 * L.s; g.stroke(); dark(L, 'POWER', R(a + 306), y_(594), 3); dark(L, '100-240V ~ 4 - 2A', R(a + 127), y_(703), 2.9); }
    L.area(R(1297), y_(570), R(1675), y_(641), B, .8); for (const [x, a, c] of [[1418, 'CAUTION', 'RISK OF ELECTRIC SHOCK\nDO NOT OPEN'], [1554, 'ATTENTION', 'RISQUE DE CHOC ELECTRIQUE\nNE PAS OUVRIR']]) { L.t(a, R(x), y_(590), 2.4, '#fff'); L.t(c, R(x), y_(605), 1.1, '#fff'); } L.t('DO NOT EXPOSE\nTO RAIN OR MOISTURE', R(1418), y_(625), 1.1, '#fff'); L.t("NE PAS EXPOSER A\nLA PLUIE NI A L'HUMIDITE", R(1554), y_(625), 1.1, '#fff'); for (const x of [1326, 1646]) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(L.X(R(x)), L.Y(y_(580))); g.lineTo(L.X(R(x - 22)), L.Y(y_(618))); g.lineTo(L.X(R(x + 22)), L.Y(y_(618))); g.fill(); L.t('!', R(x), y_(606), 3.4, B); } L.t('This appliance must be earthed !', R(1299), y_(656), 1.5, B, 'left');
    L.area(R(1749), y_(636), R(1870), y_(774), B, 1.6); L.t('HiQnet', R(1800), y_(647), 2.6, '#e8eaea');
  }, 8);
  rl.print(474, 3, 940, 70, SILVER, (g, L) => {
    const B = '#1a1c1e', w = (a, p, y, z = 2.1, c = '#e8eaea', al) => L.t(a, RR(p), y_(y), z, c, al), pale = (a, c) => { g.fillStyle = '#cfd2d4'; g.fillRect(L.X(RR(a)), L.Y(y_(638)), (c - a) * .2705 * L.s, 135 * .2705 * L.s); }; L.area(RR(-20), y_(636), RR(1091), y_(774), B, 1.6);
    w('USB', 42, 692); L.usb(RR(62), y_(692), 1.8, '#e8eaea'); pale(111, 190); w('TB MIC', 151, 687, 2.1, B); w('48V ON', 151, 731, 2.1, B); w('MIDI IN', 251, 687); w('MIDI OUT', 329, 687); pale(391, 564); w('WCLK IN', 446, 687, 2.1, B); w('WCLK OUT', 524, 687, 2.1, B); w('EXT\nLOCK', 402, 741, 1.4, B); w('SPDIF\nIN', 613, 685, 2, '#e8eaea', 'right'); w('SPDIF\nOUT', 613, 737, 2, '#e8eaea', 'right'); w('AES OUT', 782, 650, 2.3); w('AES IN', 986, 650, 2.3); w('3-4', 770, 672, 3); w('1-2', 865, 672, 3); w('3-4', 977, 669, 3); w('1-2', 1071, 669, 3);
    L.area(RR(1313), y_(748), RR(1457), y_(767), B, .4); w('D21m IO EXPANSION', 1385, 758, 2.3);
  }, 8);
  rl.many(null, seq(R(1758), 60, 20.05 * .2705).map(x => [x, y_(593)]), [{ ...S(b.rbox(2.6, 19, .2, 1.2, pl('#070808'), .05)), flat: 1 }], { z: .1 });
  rs(rl, 'mains', [XY(388, 647), XY(973, 647)], [S(b.shapeMesh([[-24, 0], [-14, 11.4], [14, 11.4], [24, 0], [14, -11.4], [-14, -11.4]], 1.6, pl('#111314'))), ...b.iec().map(l => (l.geo.translate(0, 0, 1.6 * U), l))]); rs(rl, 'mainsw', [XY(568, 667), XY(1152, 667)], b.rocker(21.5, 28), P1); rs(rl, null, [XY(751, 673)], [S(b.cyl(5.4, 3, CHROME, 5)), S(b.cyl(2.6, 10, CHROME))]);
  rl.screws([[240, 587], [688, 587], [240, 747], [688, 747], [824, 587], [1273, 587], [824, 747], [1273, 747]].map(a => XY(...a)), 2.8, '#c9cdce'); rl.screws([[1701, 588], [1701, 747]].map(a => XY(...a)).concat([[1725, 586], [1725, 746]].map(a => XZ(...a))), 3.8, '#c9cdce');
  rs(rl, 'hiqnet', [XY(1801, 712)], b.ether()); rs(rl, 'rearusb', [XZ(50, 718), XZ(50, 751)], b.usbA()); rs(rl, 'tb48', [XZ(157, 753)], [S(b.rbox(7.6, 4.6, .6, .5, pl('#0a0b0b'), .1)), S(b.box(3.2, 3.4, 2.4, pl('#3a3d3f')), .5, -1.6)], P1); rs(rl, 'midi', [XZ(251, 728), XZ(329, 728)], b.din5());
  const bnc = [S(b.cyl(8.4, 1.4, CHROME, 8)), S(b.ring(6, 4.1, 12, CHROME)), S(b.cyl(4.1, 5, pl('#d8dad8'))), S(b.cyl(1, 8, metal('#d8b45a', .3))), S(b.box(15.4, 2, 2, CHROME), 7)]; rs(rl, 'wclk', [XZ(446, 735), XZ(524, 735)], bnc); rs(rl, 'spdif', [XZ(640, 688)], b.rca('#e8e8e4')); rs(rl, 'spdif', [XZ(640, 744)], b.rca('#c01c28')); rs(rl, 'aesout', [XZ(734, 717), XZ(829, 717)], b.xlrM()); rs(rl, 'aesin', [XZ(937, 719), XZ(1032, 719)], b.xlrF({ latchC: '#c9cdcc' }));
  rl.led('wclk', [XZ(404, 764)], '#2f8a4a', 0, 1.3); rl.led('spdif', [XZ(598, 764)], '#2f8a4a', 0, 1.3); rl.led('aesin', [XZ(901, 763), XZ(996, 763)], '#2f8a4a', 0, 1.3);
  /* MADI card in the expansion slot. It sits upside down, as in the picture */
  { const X = p => (p - 1386) * .2705, Y = p => -(p - 660) * .2705, on = (p, y, l, z = .9) => rs(rl, 'd21m', [XZ(p, y)], l, { z }); rs(rl, 'd21m', [XZ(1386, 660)], [S(b.rbox(129.3, 41.9, .9, .6, pl('#cdd0d2'), .15))]);
    const m = new T.Mesh(new T.PlaneGeometry(127 * U, 40 * U), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(1524, 480, g => { const w = (a, p, y, z, r) => { g.save(); g.translate(762 + X(p) * 12, 240 - Y(y) * 12); g.rotate(r); g.font = `600 ${z * 15.8}px ${FONT}`; g.fillStyle = '#2a2d30'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(a, 0, 0); g.restore(); }, Q = -Math.PI / 2; w('MADI CARD', 1181, 657, 2.1, Q); w('64CH - 56CH', 1238, 690, 1.7, Q); w('115 kbps', 1276, 622, 1.5, Q); w('9 PIN', 1285, 630, 1.5, Q); w('MIDI', 1294, 632, 1.5, Q); w('0 2 3', 1283, 682, 1.6, Q); w('LOCK', 1310, 674, 1.7, Q); w('LOCK', 1428, 674, 1.7, Q); for (const [a, p] of [['IN', 1400], ['MAIN', 1373], ['OUT', 1341], ['IN', 1517], ['AUX', 1490], ['OUT', 1458]]) w(a, p, 725, 1.8, Math.PI); w('RS 422', 1476, 646, 1.8, Math.PI); }) })); m.userData.ink = 1; m.raycast = () => {}; rl.put(m, ...XZ(1386, 660), 1.05);
    for (const p of [1363, 1486]) on(p, 696, [S(b.rbox(24, 12, 4, .6, pl('#141617'), .3)), ...[-5.4, 5.4].map(x => S(b.rbox(7.6, 7.4, .3, .4, pl('#000'), .05), 4, x))]); rl.led('d21m', [XZ(1310, 700), XZ(1428, 700)], '#2f8a4a', 0, 1.2); on(1283, 704, [S(b.cyl(3.1, 1.6, pl('#b8bcba'))), S(b.box(3.6, .8, .2, black), 1.6)]); on(1252, 695, [S(b.rbox(2.6, 6.6, .8, .5, black, .1)), S(b.box(1.6, 2.2, 2.4, pl('#d8dada')), .4)]); on(1196, 707, [S(b.cyl(2.6, 1, CHROME)), S(b.cyl(1.3, .1, black), 1)]);
    on(1478, 620, [S(b.shapeMesh([[-9, -4.6], [9, -4.6], [8, 4.6], [-8, 4.6]], 4, CHROME)), S(b.shapeMesh([[-7.8, -3.4], [7.8, -3.4], [6.9, 3.4], [-6.9, 3.4]], .2, pl('#e6e8e4')), 4), ...[[-12.6, 0], [12.6, 0]].map(([x, y]) => S(b.cyl(2.6, 4, CHROME), 0, x, y)), { ...S({ geometry: b.join([...[-4, -2, 0, 2, 4].map(x => [x, -1.3]), ...[-3, -1, 1, 3].map(x => [x, 1.3])].map(([x, y]) => b.cyl(.55, .1, black).geometry.translate(x * U, y * U, 0))), material: black }, 4.25), flat: 1 }]);
    for (const p of [1160, 1612]) on(p, 706, [S(b.cyl(2.8, 3, CHROME, 2.4))]); on(1580, 706, [S(b.rbox(15.4, 20, 13, 1, CHROME, .6))]); }
}

const at = (x, d, h) => [(x - W0 / 2) * U, h * U, (D0 - d) * U];
Guide({
  title: 'Soundcraft Vi1', maker: 'Soundcraft', example: 'phantom power',
  intro: 'Every key, knob, screen and connector of the Vi1 digital mixer, explained from the manual.',
  manual: { url: MANUAL.url, name: 'Official Vi1 user guide (PDF)', date: 'issue 0810, copy at the dealer Full Compass', offset: 0, label: p => 'PDF page ' + p },
  sources: [{ n: 'Vi1 spec sheet, page 10: drawings of the front and side (shape, sizes and positions)', url: 'https://www.fullcompass.com/common/files/62663-Vi132SpecSheet.pdf#page=10' },
    { n: 'Vi1 user guide, pages 21 to 30 and 44: pictures of the panel and the rear', url: MANUAL.url + '#page=25' },
    { n: 'Vi1 brochure: photo of the panel with its labels', url: 'https://www.fullcompass.com/common/files/12972-SoundcraftVi1Brochure.pdf' }],
  dist: 14, center: [0, 1.3, 0], floor: 0,
  views: {
    all: { n: 'Overview', az: -20, el: 38, d: 13.6, t: [0, 1, 0] }, top: { n: 'From above', az: 0, el: 62, d: 13.5, t: [0, 1.2, 0] },
    screen: { n: 'Screen', az: 0, el: 45, d: 6.6, t: at(330, 560, 255) }, central: { n: 'Central keys', az: 0, el: 48, d: 5.4, t: at(790, 540, 235) }, strip: { n: 'Input strips', az: 0, el: 74, d: 6.8, t: at(310, 235, 95) }, out: { n: 'Outputs', az: 0, el: 74, d: 6.2, t: at(775, 235, 95) },
    rear: { n: 'Rear', az: 180, el: 12, d: 15, t: [0, 1.3, 0] }, front: { n: 'Front', az: 0, el: 4, d: 12.5, t: [0, 1.4, 0] }, side: { n: 'Side', az: 90, el: 3, d: 11, t: [0, 1.4, 0] },
  },
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any key, knob, fader or socket to read what it does. New to this mixer? Start with the lower half of the screen, then the channel encoders and the fader pages.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The lights and the names in the small displays show the state in the photos, not a real sound.', 'The sizes of the keys on the lower deck come from a picture, because the drawings only show the front and the side.', 'The rounding of the black end caps can differ a little.', 'The rear shows the optional MADI card, as in the manual’s picture.'],
  modelNote: 'Shape, sizes and most positions come from the drawings in the spec sheet. The lower deck, the labels and the rear follow the pictures in the manual and the brochure. The Soundcraft logos are left out.',
});
}
