/* Behringer FLOW 8: 3D model and the Guide() call. Text is in content.js.
   Places: the line drawing in the official guide (400 dpi, x = 981.5 is the middle, y = 64 the rear edge, 1627 px = 229 mm).
   Heights: solved from Behringer's top-front and left photos together (0.5 to 0.9 px error). Both decks are level, 9.1 mm apart. */
{
const U = 1 / 20, Q = 229 / 1627, FT = 5.5, LO = FT + 26.3, HI = LO + 9.1, Z0 = -86.7;
function build(k) {
  const b = BehringerParts(k, U), { S, pl, metal, T, lin } = b, scene = k.scene; b.light();
  const lift = (ls, z, x = 0, y = 0) => { ls.forEach(l => l.geo.translate(x * U, y * U, z * U)); return ls; }, glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false });
  const BODY = '#bdbdc2', INK = '#54555a';

  /* ---- side outline [z, y] with rounded bends, from the rear bottom corner round to the front ---- */
  const z = y => (y - 64) * Q + Z0, out = [];
  [[z(64), FT, .8], [z(64), HI, 2], [z(440), HI, 2.6], [z(477), LO, 2.6], [z(1296), LO, 2.6], [z(1296), FT, .8]].forEach(([x, y, r], i, P) => {
    const a = P[(i + 5) % 6], c = P[(i + 1) % 6], u = p => { const d = Math.hypot(p[0] - x, p[1] - y); return [(p[0] - x) / d, (p[1] - y) / d]; }, A = u(a), C = u(c), an = Math.acos(A[0] * C[0] + A[1] * C[1]), t = r / Math.tan(an / 2), m = [A[0] + C[0], A[1] + C[1]], ml = Math.hypot(...m), o = [x + m[0] / ml * r / Math.sin(an / 2), y + m[1] / ml * r / Math.sin(an / 2)];
    const s = [x + A[0] * t, y + A[1] * t], e = [x + C[0] * t, y + C[1] * t], turn = A[0] * C[1] - A[1] * C[0] > 0 ? 1 : -1; let a0 = Math.atan2(s[1] - o[1], s[0] - o[0]), a1 = Math.atan2(e[1] - o[1], e[0] - o[0]); while (a1 - a0 > Math.PI) a1 -= Math.PI * 2; while (a0 - a1 > Math.PI) a1 += Math.PI * 2;
    for (let j = 0; j <= 10; j++) { const q = a0 + (a1 - a0) * j / 10; out.push([o[0] + Math.cos(q) * r, o[1] + Math.sin(q) * r, Math.cos(q) * turn, Math.sin(q) * turn]); }
  });
  const strip = (x0, x1, mat) => { const pos = [], nor = [], idx = []; out.forEach(([z, y, nz, ny]) => { for (const x of [x0, x1(y, 0), x1(y, 1)].slice(0, x1(0, 1) == null ? 2 : 3)) { pos.push(x * U, y * U, z * U); nor.push(0, ny, nz); } }); const n = pos.length / 3 / out.length; out.forEach((_, i) => { for (let j = 0; j < n - 1; j++) { const a = i * n + j, c = (i + 1) % out.length * n + j; idx.push(a, c, a + 1, a + 1, c, c + 1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(idx); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const W = 1553 * Q / 2, bodyM = new T.MeshPhongMaterial({ color: lin(BODY).multiplyScalar(.33), specular: '#151517', shininess: 26, side: T.DoubleSide }); strip(-W, (y, j) => j ? null : W, bodyM);

  /* ---- plastic side parts, slightly round from top to bottom as in the rear drawing ---- */
  const capM = new T.MeshPhongMaterial({ color: lin('#3b3b3c').multiplyScalar(.33), specular: '#060606', shininess: 12, side: T.DoubleSide }), YC = (FT + HI) / 2, X = y => 114.5 - .9 * ((y - YC) / (HI - YC)) ** 2;
  const edge = (z, top) => { let v = top ? -99 : 99; out.forEach((p, i) => { const q = out[(i + 1) % out.length], d = q[0] - p[0]; if ((p[0] - z) * (q[0] - z) > 1e-9) return; const y = Math.abs(d) < 1e-4 ? Math[top ? 'max' : 'min'](p[1], q[1]) : p[1] + (q[1] - p[1]) * Math.max(0, Math.min(1, (z - p[0]) / d)); v = Math[top ? 'max' : 'min'](v, y); }); return v; };
  const zs = [...new Set(out.map(p => +p[0].toFixed(3)))].sort((a, c) => a - c).flatMap((v, i, a) => i && v - a[i - 1] > 8 ? [(v + a[i - 1]) / 2, v] : [v]);
  for (const s of [-1, 1]) {
    const c = strip(s * (W - .05), (y, j) => j ? s * (X(y) - .1) : s * (X(y) - .9), capM), M = 14, p = [], ix = [], cl = v => Math.max(FT, Math.min(HI, v)); c.receiveShadow = false;
    zs.forEach((z, i) => { z += i ? i == zs.length - 1 ? -.002 : 0 : .002; const a = edge(z, 0), e = edge(z, 1); for (let j = 0; j <= M; j++) { const y = cl(e + (a - e) * j / M); p.push(s * (X(y) - .1) * U, y * U, z * U); } });
    for (let i = 0; i < zs.length - 1; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, d = a + M + 1; s > 0 ? ix.push(a, d, a + 1, d, d + 1, a + 1) : ix.push(a, a + 1, d, d, a + 1, d + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, capM); m.castShadow = true; scene.add(m);
    /* the side part covers the edge of the metal along both decks */
    for (const [a, e, y] of [[110, 405, HI], [535, 1228, LO]]) k.put(scene, b.box(1, .3, (e - a) * Q, pl('#2f2f30')), s * (W - .45) * U, (y + .1) * U, z((a + e) / 2) * U);
    /* two sunken screws */
    const side = b.panel(null, s > 0 ? 'rear' : 'front', 0, 0, 1, s * 114.5, 0, 0); for (const [y, zz] of [[LO - 4.1, 25], [LO - 13.3, 147.4]]) { const hx = -s * (zz + Z0), d = X(y) - 114.5; side.put(b.ring(4.9, 4.3, .4, pl('#222')), hx, -y, d - .25); side.put(b.cyl(4.4, .1, pl('#070707')), hx, -y, d); side.put(b.cyl(2.8, .1, pl('#242424')), hx, -y, d + .08); for (const [w, h] of [[2.8, .6], [.6, 2.8]]) side.put(b.box(w, h, .06, pl('#000')), hx, -y, d + .22); }
  }
  /* feet, from the rear drawing */
  for (const x of [-95.4, 95.4]) for (const f of [-62, 62]) { const c = b.cyl(4, FT, pl('#161616'), 6.5); c.geometry.rotateX(-Math.PI / 2); k.put(scene, c, x * U, 0, f * U); }

  /* ---- panels: units are pixels of the drawing ---- */
  const deck = y => b.panel(null, 'top', 1963 * Q, 0, Q, 0, y, Z0 - 64 * Q), up = deck(HI + .02), lo = deck(LO + .02), SK = { zoom: 5 }, clear = 'rgba(0,0,0,0)';
  const fit = (L, a, x, y, z, w, c) => { const g = L.g; g.save(); g.font = `600 ${z * 1.32 * L.s}px ${b.FONT}`; g.translate(L.X(x), L.Y(y)); g.scale(w * L.s / g.measureText(a).width, 1); g.fillStyle = c; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(a, 0, 0); g.restore(); };
  const box = (L, x0, y0, x1, y1, r, w) => { L.path(x0, y0, x1, y1, r); L.g.strokeStyle = INK; L.g.lineWidth = w * L.s; L.g.stroke(); };
  const guitar = (L, x, y) => { const g = L.g, s = L.s; g.save(); g.translate(L.X(x), L.Y(y)); g.rotate(.72); g.strokeStyle = g.fillStyle = INK; g.lineWidth = 2.2 * s; g.beginPath(); g.arc(0, 13 * s, 7 * s, -1.1, Math.PI + 1.1); g.arc(0, 3 * s, 5 * s, Math.PI - .7, .7); g.closePath(); g.stroke(); g.fillRect(-1.6 * s, -18 * s, 3.2 * s, 28 * s); g.fillRect(-3 * s, -23 * s, 6 * s, 8 * s); g.restore(); };
  up.print(212, 84, 1752, 424, clear, (g, L) => {
    const t = (a, x, y, z = 17, c = INK, al) => L.t(a, x, y, z, c, al);
    t('48V', 341, 100, 13); t('48V', 541, 100, 13); [[1, 276], [2, 477], [3, 676], [4, 876]].forEach(([a, x]) => t(a, x, 273)); [['5 L', 287], ['6 R', 486], ['7 L', 686], ['8 R', 886], [1, 1413], [2, 1595]].forEach(([a, x]) => t(a, x, 410));
    for (const x of [441, 841]) { t('STEREO', x, 352); t('/MONO', x, 372); } t('MONITOR', 1549, 352); t('SEND', 1549, 372); t('PHONES', 1276, 135); t('FOOTSW', 1276, 303); t('MAIN L', 1457, 100); t('MAIN R', 1640, 100);
    box(L, 603, 290, 678, 315, 5, 2.6); t('INPUTS', 640, 303); L.area(1501, 289, 1597, 316, INK, 5); t('OUTPUTS', 1549, 303, 17, '#dcdce0'); guitar(L, 604, 400); guitar(L, 1004, 400); t('BEHRINGER', 1130, 235, 21);
    box(L, 1078, 309, 1183, 414, 17, 2.4); L.area(1085, 316, 1176, 407, '#222224', 14); t('F', 1130, 363, 40, '#dcdce0');
    g.strokeStyle = INK; g.lineWidth = 2.6 * L.s; g.beginPath(); g.arc(L.X(1340), L.Y(235), 12 * L.s, Math.PI, 0); g.stroke(); box(L, 1323, 233, 1335, 248, 5, 2.4); box(L, 1345, 233, 1357, 248, 5, 2.4);
  }, 12).material.transparent = true;
  const CH = [272, 399, 526.5, 654, 781, 908], CX = [336, 463, 590, 717, 845];
  lo.print(212, 520, 1752, 1288, clear, (g, L) => {
    const t = (a, x, y, z = 17, c = INK, al) => L.t(a, x, y, z, c, al);
    fit(L, 'FLOW8', 245, 560, 44, 226, '#242426'); t('Bluetooth Controlled', 486, 548, 16.5, INK, 'left'); t('Digital Mixer', 486, 571, 16.5, '#2a2a2c', 'left');
    CH.forEach((x, i) => { t('OFFSET', x, 605, 13); t('CLIP', x, 655, 13); t(['1', '2', '3', '4', '5/6', '7/8'][i], x, 1264); for (let j = 0; j <= 20; j++) { const y = 742 + 21.45 * j, w = j % 5 ? 21 : 31; for (const s of [-1, 1]) L.wire([[x + s * 13, y], [x + s * (13 + w), y]], 2.6, INK); } });
    [0, 2, 4].forEach(i => ['10', '0', '-10', '-30', '-∞'].forEach((a, j) => t(a, CX[i], 742 + 107.25 * j, j == 4 ? 20 : 17)));
    CH.forEach(x => L.area(x - 12.5, 713, x + 12.5, 1200, '#0b0b0c', 12));
    t('ALL (LONG)', 1093, 618, 16.5); t('FX (SHORT)', 1093, 735, 16.5); t('FX TEMPO', 1276, 735, 16.5); t('BT/USB', 1458, 735, 16.5); t('PHONES', 1640, 735, 16.5); t('APP', 1385, 655, 13); t('AUDIO', 1531, 655, 13); t('GAIN (HOLD)', 1093, 1263, 16.5);
    L.area(1449, 582, 1467, 610, INK, 9); L.wire([[1454, 591], [1462, 601], [1458, 605], [1458, 587], [1462, 591], [1454, 601]], 1.8, '#dcdce0');
    L.area(1186, 755, 1713, 932, '#535559', 9); t('SELECT/ADJUST', 1458, 916, 16.5, '#dcdce0'); t('BACK', 1640, 916, 16.5, '#dcdce0');
    box(L, 1026, 948, 1161, 1145, 10, 2.6); L.area(1050, 940, 1136, 956, BODY, 1); t('EZ-GAIN', 1093, 948, 16.5);
  }, 12).material.transparent = true;

  /* ---- upper deck: sockets ---- */
  const XF = [341, 541], XC = [741, 941], XM = [1457, 1640], Y1 = 193, Y2 = 362, JX = [341, 540, 741, 941];
  /* sockets open upwards; the notch or key is on the rear side, as in the drawing */
  up.many('mic12', XF.map(x => [x, Y1]), [S(b.ring(11.5, 10.2, 2.4, pl('#262626'))), S(b.ring(10.2, 8, 1.4, pl('#0c0c0c'))), S(b.cyl(8, 2.2, pl('#454545'))), { ...S({ geometry: b.join([[-4.2, 0], [4.2, 0], [0, -4.3]].map(([x, y]) => b.cyl(1.35, .1, pl('#000')).geometry.translate(x * U, y * U, 0))), material: pl('#000') }, 2.25), flat: 1 }, { ...S(b.box(9, 2.2, .1, pl('#030303')), 2.42, 0, 10), flat: 1 }], SK);
  up.many('mic34', XC.map(x => [x, Y1]), [S(b.ring(11, 9.4, 2.4, pl('#242424'))), S(b.ring(9.4, 7.6, 1.6, pl('#101010'))), S(b.cyl(7.8, 2.6, pl('#3c3c3c'), 7.2)), { ...S({ geometry: b.join([b.cyl(3.4, .1, pl('#000')).geometry, ...[[-4.5, 0], [4.5, 0], [0, -4.4]].map(([x, y]) => b.cyl(1.6, .1, pl('#000')).geometry.translate(x * U, y * U, 0)), b.box(9, 2.4, .1, pl('#000')).geometry.translate(0, 0, .05 * U), b.box(2.4, 4.4, .1, pl('#000')).geometry.translate(0, -2.2 * U, .05 * U)]), material: pl('#000') }, 2.65), flat: 1 }], SK);
  up.many('main', XM.map(x => [x, Y1]), [S(b.ring(11.3, 8.3, 2.4, pl('#3e3e40'))), { ...S(b.cyl(8.3, .3, pl('#0a0a0a'))), flat: 1 }, S({ geometry: b.join([[-4.2, 0], [4.2, 0], [0, -4.1]].map(([x, y]) => b.cyl(1.1, 1.9, pl('#fff'), .8).geometry.translate(x * U, y * U, 0))), material: metal('#d9d6c8', .25) }, .3), { ...S(b.box(5, .7, 2, pl('#2a2a2a')), .3, 0, 7.7), flat: 1 }], SK);
  up.screws([...XF, ...XC, ...XM].flatMap(x => [[x - 71, Y1 - 71], [x + 71, Y1 + 71]]), 2.55, '#232323');
  const NK = c => new T.MeshPhongMaterial({ color: lin(c).multiplyScalar(.36), specular: '#6b665c', shininess: 30 }), nut = () => { const hex = Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 + Math.PI / 6; return [Math.cos(a) * 6.5, Math.sin(a) * 6.5]; }); return [S(b.cyl(6.7, .6, NK('#8f887b'))), S(b.shapeMesh(hex, 2.4, NK('#938b7d')), .6), S(b.ring(4.7, 3.3, 7.4, NK('#a59c8c'))), { ...S(b.cyl(3.4, .3, pl('#0a0806')), 5.6), flat: 1 }]; };
  up.many('line58', JX.map(x => [x, Y2]), nut(), SK); up.one('phonesout', 1275, 194, nut(), SK); up.one('foot', 1275, Y2, nut(), SK); up.many('monout', XM.map(x => [x, Y2]), nut(), SK);

  /* ---- lower deck ---- */
  lo.screws([[336, 643], [981, 643], [1710, 643], [336, 1143], [981, 1143], [1412, 956], [1710, 1197]], 2.6, '#2b2b2b');
  /* fader cap, seen from the side: [length, height]. Handles sit where Behringer's top photo shows them */
  const fcap = (() => { const mid = Array.from({ length: 41 }, (_, i) => { const t = 1 - i / 20; return [9.6 * t, 5.9 + 1.9 * Math.abs(t) ** 2.2]; }), m = b.extrude(b.shape([[-11.6, 1], [11.6, 1], [11.6, 2.7], [10.6, 7.2], [10.2, 7.7], ...mid, [-10.2, 7.7], [-10.6, 7.2], [-11.6, 2.7]]), 12.8, pl('#444'), .2); m.geometry.translate(0, 0, -6.4 * U); m.geometry.rotateY(Math.PI / 2); m.geometry.rotateX(Math.PI / 2); return [{ geo: m.geometry, mat: new T.MeshPhongMaterial({ color: lin('#2b2b2d').multiplyScalar(.33), specular: '#0c0c0d', shininess: 14 }) }, { ...S(b.box(12.6, .55, .1, glow('#e8e8e8')), 5.98), ink: 1 }]; })();
  const FY = [845, 957, 1064, 1064, 957, 843]; CH.forEach((x, i) => lo.one('fader', x, FY[i], fcap.map(l => ({ ...l, geo: l.geo.clone() })), { press: 0, zoom: 7 }));
  const lamp = (id, xs, c) => { lo.many(id, xs, [S(b.ring(2.1, 1.7, .4, pl('#3a3a3a'))), { ...S(b.cyl(1.75, .9, glow(c), 1.4)), ink: 1 }], { zoom: 4 }); xs.forEach(([x, y]) => lo.lit(id, x, y, c, .1, .1, .5, 1)); };
  lamp('offset', CH.map(x => [x, 630]), '#ffcf6a'); lamp('app', [[1385, 630]], '#6fdcff'); lamp('audio', [[1531, 630]], '#6fdcff');
  /* keys: dark frame, then either a black face with a light rim or a face that is lit */
  const key = (id, x, y, text, rim, face, ink = '#efefef') => { const w = 12.7, h = 8.6, side = new T.MeshPhongMaterial({ color: lin(rim).multiplyScalar(.3), emissive: lin(rim).multiplyScalar(face || rim != '#a8a8ab' ? .5 : .06), specular: '#111' }), f = new T.Mesh(new T.PlaneGeometry((w - .5) * U, (h - .5) * U), new T.MeshBasicMaterial({ transparent: true, toneMapped: false, map: b.tex(384, 256, (g, W, H) => { const rr = (m, r, c) => { g.beginPath(); g.moveTo(m + r, m); g.arcTo(W - m, m, W - m, H - m, r); g.arcTo(W - m, H - m, m, H - m, r); g.arcTo(m, H - m, m, m, r); g.arcTo(m, m, W - m, m, r); g.fillStyle = c; g.fill(); }; rr(2, 36, rim); if (face) { rr(18, 26, face); } else rr(20, 26, '#19191b'); g.fillStyle = ink; g.font = '600 86px ' + b.FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, H / 2 + 5); }) }));
    lo.one(id, x, y, [S(b.rbox(15.4, 11.3, .8, 2, pl('#141414'), .3)), S(b.rbox(w, h, 2.65, 1.3, side, .5)), { ...S(f, 2.68), ink: 1 }], { ...SK, press: .02 }); };
  key('mute', 1094.5, 675, 'MUTE', '#a8a8ab'); key('tap', 1277, 675, 'TAP', '#a8a8ab'); key('fx', 1094.5, 798, 'FX 1', '#f3b9fb', 0, '#fbe6ff'); key('fx', 1094.5, 888.5, 'FX 2', '#f3b9fb', 0, '#fbe6ff');
  key('mon', 1094.5, 1003, 'MON 1', '#5fe070', '#a3fba6', '#123a18'); key('mon', 1094.5, 1093, 'MON 2', '#5fe070', '#a3fba6', '#123a18'); key('mainbtn', 1094.5, 1207, 'MAIN', '#ffb74c', '#ffdf9a', '#4a2a06'); key('menu', 1640, 843, 'MENU', '#ffb74c', '#ffdf9a', '#4a2a06');
  /* ribbed knobs */
  const knob = (r, h, n, c, bev = .9) => { const N = n * 4, lv = [[r, 0, 1], [r, 1.4, 0], [r * .99, 1.5, 1], [r * .965, h - bev, 1], [r * .93, h - bev * .3, 0], [r * .86, h, 0], [0, h + .1, 0]], pos = [], ix = []; lv.forEach(([q, zz, rib], j) => { for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, w = rib && j > 1 && i % 4 > 1 ? q - .3 : q; pos.push(Math.cos(a) * w * U, Math.sin(a) * w * U, zz * U); } }); for (let j = 0; j < lv.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * N + i, d = j * N + (i + 1) % N; ix.push(a, d, a + N, d, d + N, a + N); }
    let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g = g.toNonIndexed(); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return [{ geo: g, mat: pl(c) }]; };
  for (const [id, x, y] of [['btusb', 1458, 675], ['phones', 1640, 675], ['select', 1458, 843]]) lo.one(id, x, y, knob(5.9, 16.6, 34, '#363637'), { ...SK, turn: 1 });
  lo.many('posts', [[781, 561], [1185, 561]], knob(3.85, 12.8, 30, '#262626', .8).map(l => l), SK);
  /* main knob in its dark dish with 25 lights; the photo has 17 of them on */
  const dish = new T.Mesh(new T.CircleGeometry(20.6 * U, 64), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(640, 640, g => { g.fillStyle = '#29292b'; g.fillRect(0, 0, 640, 640); g.translate(320, 320); for (let i = -12; i <= 12; i++) { g.save(); g.rotate(i * 11.25 * Math.PI / 180); const on = i <= 4; if (on) { g.shadowColor = '#35e04a'; g.shadowBlur = 14; } g.fillStyle = on ? '#5cf565' : '#3c3c3e'; g.beginPath(); g.moveTo(-15, -298); g.lineTo(15, -298); g.lineTo(11, -238); g.lineTo(-11, -238); g.fill(); g.restore(); } }) })); dish.userData.ink = 1; dish.userData.part = 'mainknob'; k.put(lo.f, dish, ...lo.P(1549, 1105), .5 * U); lo.put(b.cyl(20.7, .45, pl('#29292b')), 1549, 1105);
  lo.one('mainknob', 1549, 1105, lift(knob(14, 10.6, 84, '#38383a', 1.1), .5), { zoom: 6, turn: 1 });
  /* screen and meter */
  const picture = (id, x, y, w, h, z, draw) => { const m = new T.Mesh(new T.PlaneGeometry(w * Q * U, h * Q * U), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(w * 4, h * 4, (g, W, H) => { g.scale(4, 4); draw(g); }) })); m.userData.ink = 1; m.userData.part = id; k.put(lo.f, m, ...lo.P(x, y), z * U); };
  lo.one('screen', 1276.5, 843.5, [S(b.rbox(145 * Q, 109 * Q, .9, 1.4, pl('#0c0c0d'), .3))], { zoom: 5 }); picture('screen', 1276.5, 843.5, 125, 89, 1.3, g => { const q = g.createLinearGradient(0, 0, 125, 89); q.addColorStop(0, '#0d3f86'); q.addColorStop(.5, '#1d86d8'); q.addColorStop(1, '#0d4b98'); g.fillStyle = q; g.fillRect(0, 0, 125, 89); dots(g, 'SOFT CHOR', 5, 20, 2.05); dots(g, 'FLANGER', 18, 55, 2.05); });
  const mx = [1290, 1327], my = i => 1036 + 27.3 * i;
  lo.one('meter', 1275, 1103.5, [S(b.rbox(144 * Q, 277 * Q, .7, 1.2, pl('#0b0b0c'), .25))], { zoom: 5 });
  picture('meter', 1275, 1103.5, 138, 271, 1.05, g => { g.fillStyle = '#0c0c0d'; g.fillRect(0, 0, 138, 271); g.translate(-1206, -968); g.textBaseline = 'middle'; g.textAlign = 'center'; const t = (a, x, y, z, c = '#e4e4e4') => { g.fillStyle = c; g.font = `600 ${z}px ${b.FONT}`; g.fillText(a, x, y); }; t('SOLO', 1239, 982, 18); t('48V', 1239, 1009, 18); ['CLIP', '-3', '-6', '-12', '-18', '-30', '-42', '-54'].forEach((a, i) => t(a, 1239, my(i), 18)); g.fillStyle = '#ffb14a'; g.fillRect(1281, 974, 55, 14); t('1', 1290, 1009, 22, '#3f3f42'); t('2', 1327, 1009, 22, '#3f3f42');
    mx.forEach((x, c) => { for (let i = 0; i < 8; i++) { const on = i > 3 || (c && i > 1); g.fillStyle = !on ? '#333336' : i < 4 ? '#ffb765' : '#5ee58d'; g.shadowColor = on ? g.fillStyle : 'transparent'; g.shadowBlur = on ? 10 : 0; g.fillRect(x - 8, my(i) - 6.5, 16, 13); } g.shadowBlur = 0; }); });

  /* ---- rear, from the rear drawing: 1890 px = 229 mm, top edge at y 1405 ---- */
  const q2 = 229 / 1890, r = b.panel(null, 'right', 1990 * q2, 0, q2, 0, HI + 1405 * q2, Z0 - .02);
  r.print(110, 1425, 1880, 1630, clear, (g, L) => { const t = (a, x, y, z = 14) => L.t(a, x, y, z, INK); t('USB AUDIO', 795, 1504); t('DC IN', 932, 1554); t('BEHRINGER', 1582, 1560, 24); L.usb(877, 1480, 20, INK); box(L, 346, 1470, 468, 1592, 20, 2.6); L.area(354, 1478, 460, 1584, '#8b8b8f', 16); t('F', 407, 1532, 1); L.t('F', 407, 1532, 46, '#dcdce0'); }, 12).material.transparent = true;
  /* no photo shows the rear, so its parts are plain gray: a darker gray only marks an opening */
  const G1 = pl('#8b8b8f'), G2 = pl('#5d5d61'), G3 = pl('#77777b'), gray = (ls, ms) => ls.map((l, i) => ({ ...l, mat: ms[i] }));
  r.many(null, [[202, 1597], [659, 1597], [1330, 1597], [1787, 1597]], [S(b.cyl(2.6, 1.1, G1, 2.1)), { ...S(b.box(2.6, .57, .06, G2), 1.14), flat: 1 }, { ...S(b.box(.57, 2.6, .06, G2), 1.14), flat: 1 }]);
  r.one('usb', 795, 1565, gray(lift(b.usbB(), -.2), [G1, G2, G3]), SK);
  const hole = b.shapeMesh([[-3.9, .3], [-3.9, 1.3], [3.9, 1.3], [3.9, .3], [2.9, -1.35], [-2.9, -1.35]], .1, pl('#050505')); r.one('dcin', 932, 1601, gray([{ ...S(hole), flat: 1 }, S(b.frame(7.5, 2.4, .5, .35, .8, metal('#b9bcbd', .4))), { ...S(b.box(4, .6, .1, pl('#3a3a3a')), .12, 0, .2), flat: 1 }], [G2, G1, G3]), { zoom: 4 });
  const seam = b.box(W * 2, .25, .06, pl('#6a6a6e')); r.put(seam, 995, 1633, 0);
}
/* 5 x 7 dot letters for the menu screen */
const D57 = { S: '01111 10000 10000 01110 00001 00001 11110', O: '01110 10001 10001 10001 10001 10001 01110', F: '11111 10000 10000 11110 10000 10000 10000', T: '11111 00100 00100 00100 00100 00100 00100', C: '01110 10001 10000 10000 10000 10001 01110', H: '10001 10001 10001 11111 10001 10001 10001', R: '11110 10001 10001 11110 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111', A: '01110 10001 10001 11111 10001 10001 10001', N: '10001 11001 10101 10101 10011 10001 10001', G: '01110 10001 10000 10111 10001 10001 01111', E: '11111 10000 10000 11110 10000 10000 11111' };
function dots(g, s, x, y, p) { g.fillStyle = '#d9f2ff'; for (const c of s) { D57[c]?.split(' ').forEach((r, j) => [...r].forEach((v, i) => v == '1' && g.fillRect(x + i * p, y + j * p, p * .86, p * .86))); x += (c == ' ' ? 4 : 6.4) * p; } }
Guide({
  title: 'Behringer FLOW 8', maker: 'Behringer', example: 'lower the gain', manual: MAN, sources: SRC, dist: 14, center: [0, 1.4, 0], floor: 0,
  views: { all: { n: 'Overview', az: -22, el: 42, d: 16.6, t: [0, .9, .3] }, top: { n: 'Top', az: 0, el: 80, d: 15, t: [0, 1.6, 0] }, rear: { n: 'Rear', az: 180, el: 8, d: 13, t: [0, 1.2, -4] }, side: { n: 'Side', az: -80, el: 8, d: 11.5, t: [-3, 1.1, 0] } },
  start: START, groups: GROUPS.map(g => ({ zoom: 5.5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Places come from the line drawing in the guide. Heights are worked out from Behringer’s photos.',
  intro: 'A small digital mixer with 8 inputs, two effects and control from your phone. Every part is explained from the manual.',
});
}
