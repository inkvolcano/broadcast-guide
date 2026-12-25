/* Soundcraft Vi1000, Vi2000 and Vi3000: 3D models and the Guide() call. Content is in content.js, the screens in display.js.
   Scale: U scene units per mm. x from the left edge of the body, D = depth from the front, H = height above the table.
   Shape and positions: measured in the drawings on page 10 of the three manuals. All bays have the same strips, so one function draws them.
   Labels and colours: pictures on pages 13, 21, 33 to 37, 47, 49, 77, 88 and 96 of the manuals. */
{
const U = 1 / 130, D0 = 784 / 2, R2D = Math.PI / 180;
const LIGHT = '#c9cdcf', MIDG = '#a3a7aa', DECK = '#94989b', PLATE = '#d6d9db', DARK = '#36383a', SILVER = '#c3c6c8', INK = '#17191b', RED = '#ff3446', GRN = '#3dff6a', BLUE = '#2f6bff';
/* BW: width of the body. dl, dr: how far the key columns of the upper panel sit left of their place on the Vi3000. dm: shift of the master bay's lower deck from the Vi1000. */
const MODEL = {
  vi1000: { BW: 764, ins: [49.3], dm: 0, dl: 304, dr: 312, screens: [[33.85, 'in'], [376.3, 'out']], seam: [], sc: [6.5, 305.8, 756], feet: [24, 382, 741] },
  vi2000: { BW: 1075, ins: [49.3, 811.1], dm: 10.7, dl: 292.6, dr: 292.7, screens: [[33.85, 'in'], [388, 'out'], [792, 'in']], seam: [311.8], sc: [6.6, 305.4, 317.6, 767.3, 1067.1], feet: [30, 536, 1051] },
  vi3000: { BW: 1366, ins: [48.6, 343.1, 1103.7], dm: 303.4, dl: 0, dr: 0, screens: [[33.85, 'in'], [326, 'in'], [681.1, 'out'], [1085.2, 'in']], seam: [603.5], sc: [7.5, 303.2, 598, 609.5, 1059.8, 1359.5], feet: [29, 727, 1336] },
};
const zD = d => (D0 - d) * U, dk = d => 481 - d, up = d => 238 - (d - 481) / .588;   // depth to distance down the deck and the upper panel

function build(k, model) {
  const M = MODEL[model] || MODEL.vi3000, BW = M.BW, T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const glow = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), CHROME = metal('#cfd3d5', .34, .85), black = pl('#101213');
  const seq = (x, n, s) => Array.from({ length: n }, (_, i) => x + s * i), grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y])), P = 30.73;

  /* ================= body ================= */
  const slab = (pts, w, m, v = 0) => { const o = b.extrude(b.shape(pts), w, m, v); o.rotation.y = Math.PI / 2; o.position.set(-w / 2 * U, 0, D0 * U); scene.add(o); return o; };
  slab([[73, 122.3], [73, 54], [111, 10.7], [783.6, 10.7], [783.6, 109], [778, 115], [720, 115], [678.6, 302], [624, 316], [481, 122.3]], BW, pl(SILVER));
  slab([[620.6, 315], [612.5, 336], [614, 343], [623, 350.5], [631, 351], [640, 346], [679, 324.5], [684.5, 318], [683.5, 306], [677, 301], [640, 300]], BW, pl('#2b2d2f'), 0);
  for (let i = 0; i < 9; i++) { const q = .06 + i * .1, r = b.rbox(BW - .4, 3.4, 1.6, .8, pl('#1c1e1f'), .5), a = Math.atan2(24, 45); r.rotation.x = -Math.PI / 2 - a; r.position.set(0, (349 - q * 26) * U, zD(633 + q * 48)); scene.add(r); }
  /* armrest with ribs */
  slab([[73, 122.3], [14, 121.6], [5, 118], [1, 109], [7, 90], [38, 64], [73, 54.5]], BW, pl('#3c3e41'));
  for (const [d, h, a] of [[67, 122.2, 0], [58, 122.1, 0], [49, 122, 0], [40, 121.9, 0], [31, 121.8, 0], [22, 121.6, 0], [12, 120.9, .12], [4, 114.5, 1]]) { const r = b.rbox(BW - .4, 5.2, 1.6, .8, pl('#515457'), .6); r.rotation.x = -Math.PI / 2 + a; r.position.set(0, (h - .4) * U, zD(d)); scene.add(r); }
  /* end caps, 40 mm wide: grey below, black arm on top that also lies in the grey part */
  const inset = (pts, s) => { const n = pts.length; let A = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; }); const f = A > 0 ? 1 : -1; return pts.map((p, i) => { const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n], n1 = [p[1] - a[1], a[0] - p[0]], n2 = [c[1] - p[1], p[0] - c[0]], l1 = Math.hypot(...n1), l2 = Math.hypot(...n2), m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], d = Math.max(.5, (m[0] * n1[0] + m[1] * n1[1]) / l1); return [p[0] - f * s * m[0] / d, p[1] - f * s * m[1] / d]; }); };
  const soft = (p, lim, n) => { for (; n--; lim /= 2) p = p.flatMap((a, i) => { const z = p[(i + 1) % p.length], q = Math.min(.25, lim / Math.hypot(z[0] - a[0], z[1] - a[1])), m = t => [a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t]; return [m(q), m(1 - q)]; }); return p; };
  const LOW = [[0, 110], [3, 119], [10, 122.4], [74, 123], [477, 123], [500, 126], [568, 139], [650, 131], [664, 121], [653, 96], [628, 75], [593, 58], [559, 50], [215, 50], [74, 55], [38, 64], [6, 90]];
  const ARM = [[682, 317], [676, 324], [632, 350], [622, 350.5], [614, 343], [613.5, 335], [621, 315.6], [473, 103.5], [268, 104.5], [258, 98], [246, 74], [252, 67.5], [510, 67.5], [519, 72], [566, 139], [682, 306]];
  const FRAME = [[474, 111], [262, 111], [252, 106], [224, 71], [226, 64], [240, 61.5], [514, 61.5], [526, 68], [568, 130], [560, 137], [490, 126]];
  for (const sd of [-1, 1]) for (const [pts, w, m, taper, B] of [[soft(LOW, 12, 3), 40, pl('#b4b8bb'), 0, 7], [soft(FRAME, 8, 3), 40.7, pl('#cfd3d5'), 0, 1.5], [soft(ARM, 8, 3), 41.6, pl('#222426'), 1, 4]]) {
    const g = new T.ExtrudeGeometry(b.shape(inset(pts, B * .8)), { depth: (w - B) * U, bevelEnabled: true, bevelThickness: B * U, bevelSize: B * .8 * U, bevelSegments: 6, curveSegments: 1 });
    const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const Y = a.getY(i) / U; let z = Math.max(0, a.getZ(i) / U); if (taper && Y > 140) z *= (40 - 20 * ((Y - 140) / 211) ** 1.7) / 40; a.setZ(i, z * U); } g.computeVertexNormals();
    const o = k.mesh(g, m); o.rotation.y = Math.PI / 2; if (sd < 0) { g.scale(1, 1, -1); for (const n of ['position', 'normal', 'uv']) { const r = g.attributes[n].array, z = g.attributes[n].itemSize; for (let i = 0; i < g.attributes[n].count; i += 3) for (let j = 0; j < z; j++) { const t = r[i * z + j]; r[i * z + j] = r[(i + 1) * z + j]; r[(i + 1) * z + j] = t; } } g.computeVertexNormals(); }
    o.position.set(sd * BW / 2 * U, 0, D0 * U); scene.add(o);
  }
  /* cooling slots in both sides, from the side drawing: [first, last height in the drawing, number], in its pixels */
  { const gs = [], px = .6313; for (const [x0, x1, y0, n] of [[370, 392, 501, 2], [398, 436, 494, 5], [441, 479, 487, 8], [484, 521, 480, 10], [527, 564, 472, 13]]) for (let i = 0; i < n; i++) { const X = (x0 + x1) / 2, Y = y0 + 13 * i + (x1 - x0) * .32, o = b.rbox((x1 - x0) * 1.19 * px, 3, .4, 1.4, black, .05); o.geometry.rotateZ(Math.atan2(-(x1 - x0), (x1 - x0) * .65)); o.geometry.translate((1560 - Y) * px * U, (792 - X) * px * U, 0); gs.push(o.geometry); }
    const G = b.join(gs); for (const s of [-1, 1]) { const m = k.mesh(G, pl('#050606')); m.rotation.y = Math.PI / 2; m.position.set((s * (BW / 2 + .15) - .2) * U, 0, D0 * U); scene.add(m); } }
  for (const x of M.feet) for (const d of [183, 732]) { const f = b.rbox(20, 20, 10.7, 2, pl('#0f1011'), .6); f.rotation.x = Math.PI / 2; f.position.set((BW / 2 - x) * U, 10.7 * U, zD(d)); scene.add(f); }

  /* ================= shared parts ================= */
  const rim = c => c ? glow(c) : pl('#8d9294'), K = { turn: 1, press: 0, zoom: 6 }, P1 = { press: 1, zoom: 6 }, face = pl('#16181a'), flat = l => l.map(q => ({ ...q, flat: 1 }));
  const key = (c, w = 13.5, h = 10.9, r = 2) => flat([S(b.rbox(w, h, 2, r, rim(c), .4)), S(b.rbox(w - 2.6, h - 2.6, 3, r * .75, face, .4))]);
  const oval = (c, w = 16.8, h = 11.5) => flat([S(b.rbox(w, h, 2.4, h * .48, rim(c), .6)), S(b.rbox(w - 3.2, h - 3.2, 3.4, (h - 3.2) * .48, face, .5))]);
  const round = c => flat([S(b.cyl(5.8, 2, rim(c), 5.4)), S(b.cyl(4.6, 3, face, 4.3))]);
  const tri = (dir, c) => { const p = s => ({ r: [[-5 * s, -6 * s], [6.4 * s, 0], [-5 * s, 6 * s]], u: [[-6.2 * s, -5 * s], [6.2 * s, -5 * s], [0, 5.8 * s]], d: [[-6.2 * s, 5 * s], [0, -5.8 * s], [6.2 * s, 5 * s]] })[dir]; return flat([S(b.shapeMesh(p(1), 2, rim(c))), S(b.shapeMesh(p(.72), 3, face))]); };
  const words = (p, x0, y0, x1, y1, list, z = 4.3) => { const w = x1 - x0, h = y1 - y0, s = Math.min(11, 4096 / w, 4096 / h), map = tex(w * s, h * s, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [a, x, y, q = 2.2, col = '#f2f4f4'] of list) { g.fillStyle = col; g.font = `600 ${q * 1.32 * s}px ${FONT}`; const L = String(a).split('\n'); L.forEach((t, i) => g.fillText(t, (x - x0) * s, (y - y0 + (i - (L.length - 1) / 2) * q * 1.15) * s)); } }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; p.put(m, (x0 + x1) / 2, (y0 + y1) / 2, z); };
  const vst = () => [S(b.cyl(10, 1.6, pl('#4a4d50'), 9.6)), ...b.cap(8, 7, 16, null, '#1c1e20')];
  const small = lit => [...b.collar(11, lit, '#ff9a4a', '#3a3d3f', 15, .37), ...b.cap(6.6, 5.9, 13.5, '#d8dcdc', '#202224')];
  /* bar meter: OVL, 20 level lights and 9 lights for gain reduction, with the numbers of the picture on page 109 */
  const MK = ['18', '12', '6', '0', '6', '12', '18', '24', '30', '36'], GR = ['1', '3', '6', '10', '20'];
  const meter = (p, id, xs, y0, w, cols, mid, o = {}) => { const h = 56.6, s = 14, map = tex(w * s, h * s, (g, W, H) => { g.fillStyle = '#17191a'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = o.gr === 0 ? 22 : 32, q = H / n, bar = (i, c) => { for (const v of cols) { g.fillStyle = c; g.fillRect(W * v - 1.35 * s, (i + 1) * q - q * .34, 2.7 * s, q * .62); } }, num = (a, i) => { g.fillStyle = '#d8dcdc'; g.font = `600 ${1.75 * s}px ${FONT}`; g.fillText(a, W * mid, (i + 1) * q); };
      bar(0, '#5a2a2c'); num('OVL', 0); for (let i = 0; i < 20; i++) { bar(i + 1, i >= (o.lit ?? 9) ? '#52e04a' : '#4a5052'); if (!(i % 2)) num(MK[i / 2], i + 1); } if (o.gr !== 0) for (let i = 0; i < 9; i++) { bar(i + 22, i < (o.gr ?? 0) ? '#ff3a3a' : '#5a3436'); if (!(i % 2)) num(GR[i / 2], i + 22); } });
    p.many(id, xs.map(x => [x, y0]), [S(b.rbox(w + 1, h + 1, 1.3, 1, pl('#0c0d0e'), .1)), { geo: new T.PlaneGeometry(w * U, h * U).translate(0, 0, 2.3 * U), mat: new T.MeshBasicMaterial({ map, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); };

  /* ================= upper panel ================= */
  const ug0 = k.group(scene, 0, 218.75 * U, zD(551)); ug0.rotation.x = Math.atan2(192.5, 140);
  const u = b.panel(ug0, 'top', BW, 238, 1, 0, 0, 0);
  /* cx, cy: places in the crops of the picture on page 13, as millimetres on this panel */
  const px3 = p => 695.4 + (p - 747.5) * 1.0426, cx = X => px3(662 + X / 5.2248) - M.dl, rx = X => px3(972 + X / 5.2248) - M.dr, cy = Y => 29.7 + (82 + Y / 5.2248 - 103) * 1.0246;
  const seg = Math.ceil(BW / 480); for (let i = 0; i < seg; i++) { const x0 = BW * i / seg, x1 = BW * (i + 1) / seg; u.print(x0, 0, x1, 238, DARK, (g, L) => {
    const t = (a, x, y, z = 2.4, al) => L.t(a, x, y, z, INK, al), bx = (f, a, y0, c, y1, col = PLATE) => L.area(f(a), cy(y0), f(c), cy(y1), col, 1.6);
    bx(cx, 68, 33, 272, 166); t('SYSTEM', cx(170), cy(53)); t('Hold 2s', cx(222), cy(153), 1.6);
    bx(cx, 68, 238, 272, 423); t('EDIT', cx(120), cy(258));
    bx(cx, 68, 500, 272, 885); t('VISTONICS', cx(170), cy(522)); bx(cx, 72, 633, 268, 713, DARK); bx(cx, 72, 807, 268, 881, DARK); g.fillStyle = PLATE; g.beginPath(); g.moveTo(L.X(cx(22)), L.Y(cy(580))); g.lineTo(L.X(cx(46)), L.Y(cy(556))); g.lineTo(L.X(cx(46)), L.Y(cy(606))); g.fill();
    bx(rx, 23, 34, 235, 250); bx(rx, 23, 262, 235, 420); t('SOLO', rx(185), cy(279)); bx(rx, 23, 500, 235, 885); t('VISTONICS', rx(150), cy(518)); bx(rx, 94, 540, 224, 726, DARK); L.t('SWITCH FUNCTION', rx(159), cy(551), 1.7, '#e8eaea'); [['TB\nASSN', 548.3], ['ON\nOFF', 541.7], ['SOLO\nSEL', 536]].forEach(([a, d]) => L.t(a, 954.5 - M.dr, up(d) - 1, 1.6, '#e8eaea'));
    bx(rx, 313, 34, 625, 420); t('TALKBACK /OSC', rx(420), cy(52)); t('LEVEL', rx(545), cy(330)); bx(rx, 313, 500, 625, 637); t('SNAPSHOT CONTROL', rx(469), cy(518)); t('DATA', rx(556), cy(604), 1.8); L.usb(rx(590), cy(604), 2, INK); bx(rx, 313, 650, 625, 887);
  }, 9); }
  u.screws(M.sc.filter((x, i, a) => i == 0 || i == a.length - 1 || model == 'vi2000' && i == 1).map(x => [x, 229]), 2.8, '#1a1b1c');
  M.screens.forEach(([x, kind], n) => {
    const inn = kind == 'in', id = inn ? 'inscreen' : 'outscreen', w = 245.8; u.many(id, [[x + 124.25, 106]], [S(b.rbox(249, 183, .8, 1.6, pl('#0a0b0c'), .2))], { press: 0, zoom: 7 });
    /* on the input bays, one bay follows the practice screen and the others stay on their normal page */
    const s = k.screen(w * U, 180 * U, 1600, (g, W, H, q) => { const c = W / VI3.W; g.setTransform(c, 0, 0, H / VI3.H, 0, 0); VI3.draw(g, inn ? (n ? 'in/home' : q.in || 'in/home') : q.out || 'menu/main', q.set || {}, null, { knobs: false, model }); g.setTransform(1, 0, 0, 1, 0, 0); }); s.userData.part = id; u.put(s, x + w / 2, 106, 1.9);
  });
  for (const kind of ['in', 'out']) { const xs = M.screens.filter(s => s[1] == kind).map(s => s[0]); u.many(kind + 'enc', [181.6, 147].flatMap(y => xs.flatMap(x => seq(x + 22, 8, P).map(v => [v, y - 4.5]))), vst(), { ...K, z: 1.1 }); u.many(kind + 'keys', [181.6, 147].flatMap(y => xs.flatMap(x => seq(x + 8.05, 8, P).map(v => [v, y]))), flat([S(b.rbox(6.9, 6.9, 1.4, 3.2, pl('#3a3d40'), .3)), S(b.rbox(5, 5, 2, 2.4, face, .3))]), { ...P1, z: 1.1 }); }
  const w1 = [], kk = (id, x, d, a, c, z = 2.1, w, h) => { u.many(id, [[x, up(d)]], key(c, w, h), P1); w1.push([a, x, up(d), z]); }, rr = (id, x, d, a = 'SETUP', c) => { u.many(id, [[x, up(d)]], round(c), P1); w1.push([a, x, up(d), 1.9]); }, tt = (id, x, d, dir, a, c) => { u.many(id, [[x, up(d)]], tri(dir, c), P1); if (a) w1.push([a, x - .9, up(d), 1.9]); };
  { const a = 627.9 - M.dl, c = 647.8 - M.dl; kk('power', a, 603.5, 'POWER\nON', GRN, 1.8); kk('muteall', c, 603.5, 'MUTE\nALL O/P', null, 1.7); kk('editundo', a, 581, 'UNDO'); kk('copy', a, 572, 'COPY'); kk('paste', c, 572, 'PASTE'); kk('prepost', a, 548.5, 'PRE/\nPOST', null, 1.8, 11, 9); kk('vstpan', c, 548.5, 'PAN', null, 2.1, 11, 9); for (const d of [538.4, 518.5]) { kk('fastassn', a, d, 'FAST\nASSN'); tt('vstflw', c, d, 'r', 'FLW'); } kk('vstuser', a, 528, 'USER'); rr('vstsetup', c, 528); }
  { const s = 966.5 - M.dr, a = 1003.4 - M.dr, c = 1023.4 - M.dr, e = 1043.5 - M.dr, f = 1039.3 - M.dr;
    rr('menu', s, 603.5, 'MENU'); kk('inputpri', s, 578.8, 'INPUT\nPRI', null, 1.8, 11, 9); kk('lockmtr', s, 572, 'LOCK\nMTR', null, 1.8, 11, 9); for (const [i, d] of [548.3, 541.7, 536].entries()) { u.many('swfn', [[s, up(d)]], key(i == 2 ? '#ff9a2a' : null, 8.6, 7, 1.4), P1); u.led('swfn', [[s, up(d)]], '#8d9294', 0, .8); } kk('pageab', s, 528, 'PAGE\nA', '#ff9a2a'); kk('pageab', s, 518.5, 'PAGE\nB');
    rr('tbsetup', a, 603.5); u.many('tbmic', [[f, up(603.5)]], b.xlrF({ latchC: '#c9cdcc' }), { zoom: 5 }); kk('tbext', a, 589.3, 'EXT', null, 2.6); kk('tbint', a, 580.6, 'INT', null, 2.6); u.many('tblevel', [[f, cy(254)]], small(seq(0, 10, 1)), K); [a, c, e].forEach((x, i) => kk('tbpreset', x, 572, 'PRESET\n' + (i + 1), null, 1.9));
    rr('cuesetup', a, 548.5); u.many('data', [[c, up(550.3)], [e, up(550.3)]], b.usbA(), { zoom: 5 }); kk('store', a, 536, 'STORE'); kk('prev', c, 536, 'PREV\nMODE', null, 1.8, 11, 9); tt('cuearrow', e, 536, 'u'); kk('last', c, 528, 'LAST'); tt('cuearrow', e, 528, 'd'); kk('cueundo', a, 518.5, 'UNDO'); kk('next', c, 518.5, 'NEXT'); kk('recall', e, 518.5, 'RECALL', null, 1.9); }
  words(u, 615 - M.dl, 15, 662 - M.dl, 190, w1.filter(q => q[1] < 662 - M.dl)); words(u, 955 - M.dr, 15, 1056 - M.dr, 190, w1.filter(q => q[1] > 940 - M.dr && q[1] >= 662 - M.dl));

  /* ================= lower deck ================= */
  const lo = b.panel(scene, 'top', BW, 408, 1, 0, 122.4, D0 - 277), dm = M.dm, bx = p => px3(p) - 303.4 + dm, by = p => dk(419.2 - (p - 364) * 1.0485), ou = seq(392 + dm, 8, P), inS = M.ins.map(x => seq(x, 8, P));
  const FM = [['10', 232.3], ['5', 222.7], ['0', 213], ['5', 203.5], ['10', 193.9], ['15', 184], ['20', 174.7], ['30', 165], ['40', 155.5], ['50', 146], ['60', 140], ['∞', 132.7]];
  const fscale = (g, L, x, c = INK) => FM.forEach(([a, d], i) => { const y = dk(d); g.fillStyle = c; for (const q of [-7.4, 3.2]) g.fillRect(L.X(x + q), L.Y(y) - .14 * L.s, 4.2 * L.s, (i % 2 ? .28 : .42) * L.s); L.t(a, x + 9.6, y, 2, c); });
  const strip = (g, L, x, i, pre) => { L.area(x - P / 2, by(338), x + P / 2, by(690), i % 2 ? MIDG : LIGHT, .2); fscale(g, L, x - 8.1); if (pre) { L.t('PRE', x + 1.2, dk(286), 1.7, INK); g.strokeStyle = INK; g.lineWidth = .2 * L.s; L.path(x - 8.4, dk(288.4), x + 4.4, dk(283.6), .8); g.stroke(); } L.t('MUTE\nSAFE', x + 11.3, dk(256.6), 1.4, INK); };
  const plate = (g, L, a, c, d, e) => L.area(bx(a), by(c), bx(d), by(e), PLATE, 1.6);
  const cut = [0, ...(BW > 1200 ? [320, 600, 1080] : BW > 900 ? [311.8, 790] : [306]), BW]; for (let i = 0; i < cut.length - 1; i++) lo.print(cut[i], 0, cut[i + 1], 408, DECK, (g, L) => {
    const t = (a, x, y, z = 2.4) => L.t(a, x, y, z, INK);
    for (const xs of inS) xs.forEach((x, j) => strip(g, L, x, j, 1)); ou.forEach((x, j) => { L.area(x - P / 2, by(378), x + P / 2, by(690), j % 2 ? MIDG : LIGHT, .2); fscale(g, L, x - 8.1); L.t('L', x - 6.6, dk(386.6), 1.8, INK); L.t('R', x + 6.6, dk(386.6), 1.8, INK); L.t('MUTE\nSAFE', x + 11.3, dk(256.6), 1.4, INK); });
    plate(g, L, 735, 337, 848, 374); t('FADER PAGES', bx(790), by(341)); plate(g, L, 853, 337, 966, 374); t('USER DEFINABLE', bx(910), by(341));
    plate(g, L, 674, 337, 713, 388); t('ENCODER MODE', bx(693.5), by(341.5), 2.1); plate(g, L, 674, 421, 713, 509); t('MUTE & VCA GROUPS', bx(693.5), by(426.5), 2); L.area(bx(696), by(433), bx(711), by(482), MIDG, 1.4); t('DISPLAY', bx(703.5), by(435.4), 1.8);
    plate(g, L, 674, 511, 713, 606); t('INPUT FADER PAGES', bx(693.5), by(515.6), 2); L.area(bx(676), by(521), bx(692), by(605), MIDG, 1.4); t('FIXED', bx(684), by(526), 1.8); plate(g, L, 674, 608, 713, 630); t('FOLLOW\nOUTPUT\nSOLO', bx(684), by(615.5), 1.8); plate(g, L, 674, 633, 713, 654); t('CUE', bx(693.5), by(637), 2); plate(g, L, 674, 660, 713, 681);
    g.fillStyle = PLATE; g.beginPath(); g.moveTo(L.X(bx(669.4)), L.Y(by(364))); g.lineTo(L.X(bx(673)), L.Y(by(360))); g.lineTo(L.X(bx(673)), L.Y(by(368))); g.fill();
    plate(g, L, 992, 337, 1082, 374); plate(g, L, 992, 378, 1047, 690); plate(g, L, 1053, 372, 1082, 690); const X = v => v + dm;
    [['SOLO BLEND', 661.3, '-20dB', 'OFF', '-10dB'], ['SOLO TRIM', 694.1, '0dB', '-10dB', '+10dB'], ['PHONES', 727.1, '0dB', 'OFF', '+20dB']].forEach(([a, x, n, l, r]) => { t(a, X(x), dk(413), 2.1); t(n, X(x), dk(444.2), 1.6); t(l, X(x) - 9.6, dk(418.4), 1.5); t(r, X(x) + 9.8, dk(418.4), 1.5); });
    for (const [a, x] of [['L', 654.6], ['R', 668], ['C', 688.6], ['L', 720.4], ['R', 733.8]]) t(a, X(x), dk(387), 2.2); t('MASTERS', X(677), dk(308), 3); t('MNTR A/B', X(727), dk(259.5), 2.2); t('PFL', X(722.6), dk(312.8), 1.6); t('AFL', X(731.6), dk(312.8), 1.6);
    fscale(g, L, X(669.1)); fscale(g, L, X(692.1)); fscale(g, L, X(727)); FM.forEach(([, d]) => { g.fillStyle = INK; g.fillRect(L.X(X(653.6) - 7.4), L.Y(dk(d)), 4.2 * L.s, .3 * L.s); });
  }, 9);
  for (const x of M.seam) lo.put(b.box(.7, 408, .3, black), x, 204, .6); lo.screws(grid(M.sc, [445, 272, 98].map(dk)), 2.8, '#c9cdce');
  const w2 = [], O = (id, xs, d, l, o = P1) => lo.many(id, xs.map(x => [x, dk(d)]), l, o), tx = (a, xs, d, z) => xs.forEach(x => w2.push([a, x, dk(d), z])), sh = (xs, d) => xs.map(x => x + d), all = inS.flat();
  O('enc', all, 419.2, small(seq(0, 9, 1)), K);
  const LCD = c => [S(b.rbox(26.5, 17.1, 1.3, 1, pl('#26292b'), .15)), { geo: new T.PlaneGeometry(25.5 * U, 16.1 * U).translate(0, 0, 2.3 * U), mat: glow('#78b9e8'), ink: 1 }];
  for (const [xs, q] of [[all, ['fkey', 'iso', 'label', 'on', 'groupled', 'solo']], [ou, ['ofkey', 'oiso', 'olabel', 'oon', 'groupled', 'osolo']]]) {
    O(q[0], sh(xs, -6.1), 397, key(null, 8.7, 6.7, 1.3)); tx('F', sh(xs, -6.1), 397, 2.2); O(q[1], sh(xs, 6.1), 397, key(null, 8.7, 6.7, 1.3)); tx('ISO', sh(xs, 6.1), 397, 1.9); O(q[2], xs, 308, LCD(), { press: 0, zoom: 5 }); O(q[3], xs, 276, oval(GRN)); tx('ON', xs, 276, 3); O(q[5], xs, 97.3, oval(null, 22.4, 17)); tx('SOLO\nSEL', xs, 97.3, 2.7);
  }
  meter(lo, 'meter', sh(all, -3.4), dk(355.3), 9.1, [.3], .74, { gr: 3 }); meter(lo, 'ometer', ou, dk(355.3), 20.1, [.16, .84], .5, { lit: 7, gr: 2 });
  lo.led('pre', sh(all, -6).map(x => [x, dk(286)]), '#5a5f60', 0, 1); lo.led('mutesafe', sh([...all, ...ou], 11.3).map(x => [x, dk(261)]), '#5a5f60', 0, 1.1);
  { const g = tex(90, 516, (g, W, H) => { g.fillStyle = '#17191a'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 8; i++) { const y = (i + .5) * H / 8; g.fillStyle = '#4c4244'; g.fillRect(10, y - 14, 30, 28); g.fillStyle = '#d8dcdc'; g.font = `600 34px ${FONT}`; g.fillText(i + 1, 64, y); } }); lo.many('groupled', sh([...all, ...ou], 10.4).map(x => [x, dk(195.4)]), [S(b.rbox(6.4, 36.8, 1.3, 1, pl('#0c0d0e'), .1)), { geo: new T.PlaneGeometry(6 * U, 36.2 * U).translate(0, 0, 2.3 * U), mat: new T.MeshBasicMaterial({ map: g, toneMapped: false }), ink: 1 }], { press: 0, zoom: 5 }); }
  /* names of the first bay, as in the picture on page 47 */
  { const N = ['Amb', 'BassDI', 'Bass M', 'Bass', 'Brass', '<Brass', 'Brass>', 'BV1'], m = new T.Mesh(new T.PlaneGeometry(245.8 * U, 14 * U), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(2458, 140, g => { g.fillStyle = '#1d4f86'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 64px "Courier New",monospace'; N.forEach((a, i) => g.fillText(a, 153.6 + 307.3 * i, 72)); }) })); m.userData.ink = 1; m.raycast = () => {}; lo.put(m, M.ins[0] + 3.5 * P, dk(308), 3); }
  /* faders */
  const FA = sh(all, -8.1), FO = sh(ou, -8.1), MF = [653.6, 669.1, 692.1].map(x => x + dm), MO = [727 + dm], slot = c => flat([S(b.rbox(4.2, 108, .3, 1.8, pl('#050606'), .05)), ...(c ? [{ ...S(b.rbox(2, 106, .1, .9, glow(c), .02), .9), ink: 1 }] : [])]);
  lo.many(null, [...FA, ...MF, ...MO].map(x => [x, dk(182.3)]), slot(), { z: 1.3 }); lo.many(null, FO.map(x => [x, dk(182.3)]), slot('#2a5cff'), { z: 1.3 }); lo.screws([...FA, ...FO, ...MF, ...MO].flatMap(x => [[x, dk(242.3)], [x, dk(122.3)]]), 1.9, '#5b5f62');
  const cap = () => { const pr = [[-12, 3], [-12, 13], [-9.8, 13.6], [-4, 11.2], [-.6, 10.6], [.6, 10.6], [4, 11.2], [9.8, 13.6], [12, 13], [12, 3]], o = b.extrude(b.shape(pr), 12, pl('#3a3d40'), .9); o.geometry.translate(0, 0, -6 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); const ln = (y, z, w, c) => ({ ...S(b.box(w, .8, .25, pl(c)), z, 0, y), flat: 1 }); return [S(o), ln(0, 10.6, 11.8, '#f2f4f4'), ln(6, 12, 9.8, '#6b7072'), ln(-6, 12, 9.8, '#6b7072'), S(b.box(1.4, 7, 3.2, black))]; }, F0 = { press: 0, zoom: 6 };
  O('fader', FA, 213, cap(), F0); O('ofader', FO, 213, cap(), F0); O('mfader', MF, 213, cap(), F0); O('monfader', MO, 213, cap(), F0);
  /* key columns */
  const C = (id, x, d, a, c, z = 2.1, l, o) => { O(id, [x + dm], d, l || key(c), o); w2.push([a, x + dm, dk(d), z]); }, SU = 'SETUP', a1 = 324.4, a2 = 344.4;
  C('encmode', a1, 435.1, 'INPUT\nGAIN', '#ff9a2a'); C('encmode', a1, 419.8, 'GATE\nTHRS'); C('encmode', a1, 404.6, 'PAN', null, 2.6); C('encsetup', a2, 435.1, SU, null, 1.9, round()); C('encuser', a2, 419.8, 'USER 1'); C('encuser', a2, 404.6, 'USER 2');
  C('vcasetup', a1, 338.9, SU, null, 1.9, round()); [322.5, 307.2, 292, 276.7].forEach((d, i) => C('mutegrp', a1, d, i + 1, null, 3)); [['MUTE', 339.1], ['VCA\n1-8', 322.5], ['VCA\n9-16', 308.6]].forEach(([a, d], i) => C('dispsel', a2, d, a, i ? null : RED, i ? 1.8 : 2.1, key(i ? null : RED, 11, 8.7, 1.6)));
  C('insetup', a2, 251.4, SU, null, 1.9, round()); [236.2, 220.9, 205.6, 190.3, 175].forEach((d, i) => { if (i < 4 || model == 'vi1000') C('inpages', a1, d, 'ABCDE'[i], i ? null : RED, 3); else C('busses', a1, d, 'ALL\nBUSSES', null, 1.8); C('userpages', a2, d, 'USER ' + (i + 1)); });
  C('fadflw', a2, 152.3, '', null, 2, tri('r')); w2.push(['FLW', a2 - .9 + dm, dk(152.3), 1.9]); C('lastnext', a1, 125.4, 'LAST'); C('lastnext', a2, 125.4, 'NEXT'); C('gang', a1, 98, 'GANG', null, 2, key(null, 11.1, 8.7, 1.6)); C('soloclr', a2, 98, 'SOLO\nCLR', null, 1.9, oval(null, 16.8, 11.4));
  ['VCA', 'A', 'B', 'C', 'D', 'E'].forEach((a, i) => C('oppages', 392 + 18.44 * i, 419.8, a, i ? null : RED, i ? 3 : 2.4)); C('opsetup', 484.2, 435.1, SU, null, 1.9, round()); seq(514.9, 6, 18.44).forEach((x, i) => C('userdef', x, 419.8, '')); C('uesetup', 607.1, 435.1, '', null, 1.9, round());
  [['soloblend', 661.3, 3], ['solotrim', 694.1, 8], ['phones', 727.1, 6]].forEach(([id, x, n]) => O(id, [x + dm], 430.2, small(seq(0, n, 1)), K));
  C('miso', 676.8, 397.6, 'ISO', null, 1.9, key(null, 8.7, 6.7, 1.3)); meter(lo, 'mmeter', [661.3 + dm], dk(356), 20.1, [.16, .84], .5, { lit: 11, gr: 2 }); meter(lo, 'mmeter', [688.6 + dm], dk(356), 9.1, [.3], .74, { lit: 9, gr: 2 }); C('monsetup', 727, 399.7, SU, null, 1.9, round()); meter(lo, 'monmeter', [727.1 + dm], dk(356), 20.1, [.16, .84], .5, { lit: 6, gr: 0 });
  lo.led('pflafl', [[722.6 + dm, dk(308.6)]], GRN, 1, 1.2); lo.led('pflafl', [[731.6 + dm, dk(308.6)]], '#33383a', 0, 1.2); [661.3, 692.1].forEach(x => C('mon', x, 276.7, 'ON', null, 3, oval(GRN))); C('monon', 727, 276.7, 'ON', null, 3, oval(GRN)); C('msel', 676.7, 98, 'SEL', null, 3, oval(null, 22.4, 17)); C('monb', 727, 98, 'MNTR\nB', null, 2.7, oval(null, 22.4, 17));
  for (const xs of inS) words(lo, xs[0] - 15, 70, xs[7] + 15, 400, w2.filter(q => q[1] > xs[0] - 15 && q[1] < xs[7] + 15)); words(lo, 312 + dm, 30, 748 + dm, 400, w2.filter(q => q[1] > 312 + dm && q[1] < 748 + dm));

  /* ================= rear =================
     x from the left as seen from behind, H height above the table */
  const ug = k.group(scene, 0, 208.5 * U, zD(699.3)); ug.rotation.x = Math.atan2(41.4, 187);
  const ru = b.panel(ug, 'right', BW, 191.5, 1, 0, 0, -.8), rl = b.panel(scene, 'right', BW, 98, 1, 0, 60, D0 - 783.6), y1 = h => (302.5 - h) / .9764, y2 = h => 109 - h, hw = (L, a, x, y, z, c = '#2c3033', al) => L.t(a, x, y, z, c, al), rs = (p, id, xy, l, o) => p.many(id, xy, l, { zoom: 5, ...o });
  const slots = (x0, x1, h, n) => ru.many(null, seq(x0, n, (x1 - x0) / (n - 1)).map(x => [x, y1(h)]), [{ ...S(b.rbox(2.5, 24.4, .2, 1.2, pl('#070808'), .05)), flat: 1 }], { z: .1 });
  const rail = (g, L, x0, x1, y, a) => { const w = a.length * 1.7 + 3, m = (x0 + x1) / 2; L.wire([[x0, y], [m - w / 2, y]], .4, '#4a4e51'); L.wire([[m + w / 2, y], [x1, y]], .4, '#4a4e51'); hw(L, a, m, y, 2.2); };
  /* one strip of 16 sockets. kind: mic (first number) or out (line out 16-1) or mas (monitors, masters, 24-17) */
  const ioPrint = (g, L, xs, H, kind) => { const y = y1(H), a = xs[0], e = xs[15]; L.path(a - 21, y - 18, e + 21, y + 18, 2); g.fillStyle = '#cdd0d2'; g.fill(); g.strokeStyle = '#6d7275'; g.lineWidth = .6 * L.s; g.stroke(); const r = (i, j, t) => rail(g, L, xs[i] - 10, xs[j] + 10, y - 15.4, t);
    if (kind > 0 || kind == 'out') { r(0, 7, kind == 'out' ? 'LINE OUT' : 'MIC/LINE IN'); r(8, 15, kind == 'out' ? 'LINE OUT' : 'MIC/LINE IN'); xs.forEach((x, i) => { hw(L, (kind > 0 ? kind : 16) - i, x + 9.4, y - 10.6, 2.6); if (kind > 0) hw(L, '48V', x - 4.6, y + 13.6, 1.5); }); }
    else { r(0, 2, 'MNTR A'); r(3, 4, 'MNTR B'); r(5, 7, 'MASTERS'); r(8, 15, 'LINE OUT'); xs.forEach((x, i) => hw(L, ['L', 'R', 'C', 'L', 'R', 'L', 'R', 'C'][i] ?? 32 - i, x + 9.4, y - 10.6, 2.6)); } };
  const io = (xs, H, kind) => { const y = y1(H), pt = (i, j) => xs.slice(i, j).map(x => [x, y]); if (kind > 0) { rs(ru, 'micin', pt(0, 16).reverse(), b.xlrF({ latchC: '#c9cdcc' })); ru.led('micin', xs.map(x => [x - 9.4, y + 13.6]), '#8c1c22', 0, 1); } else if (kind == 'out') rs(ru, 'lineout', pt(0, 16).reverse(), b.xlrM()); else { rs(ru, 'monaout', pt(0, 3), b.xlrM()); rs(ru, 'monbout', pt(3, 5), b.xlrM()); rs(ru, 'masterout', pt(5, 8), b.xlrM()); rs(ru, 'lineout', pt(8, 16).reverse(), b.xlrM()); } ru.screws([-16.5, 397.4].flatMap(d => [[xs[0] + d, y - 12.4], [xs[0] + d, y + 12.4]]), 2.6, '#c9cdce'); };
  const fan = (p, x, y) => { p.many(null, [[x, y]], [S(b.rbox(83.6, 83.6, 4, 6, pl('#1c1e1f'), 1)), S(b.ring(37.5, 36, 4.6, pl('#0c0d0d'))), S(b.cyl(11, 4.8, pl('#26282a')))], {}); const m = new T.Mesh(new T.PlaneGeometry(74 * U, 74 * U), new T.MeshBasicMaterial({ transparent: true, map: tex(370, 370, g => { g.strokeStyle = '#4a4e50'; g.lineWidth = 9; for (let i = 0; i < 7; i++) { g.save(); g.translate(185, 185); g.rotate(i * Math.PI * 2 / 7); g.beginPath(); g.arc(0, 95, 95, -Math.PI / 2, .75); g.stroke(); g.restore(); } }) })); m.userData.ink = 1; m.raycast = () => {}; p.put(m, x, y, 4.2); };
  const lamp = xy => rs(ru, 'lamp', xy, [S(b.ring(11, 9.4, 1.6, pl('#1a1a1a'))), S(b.ring(9.4, 8.1, 3.6, pl('#343434'))), S(b.cyl(8.1, 3, pl('#1c1c1c'))), ...[[-4, 1.2], [4, 1.2], [-2.6, -3.6], [2.6, -3.6]].map(([x, y]) => ({ ...S(b.cyl(1.1, .1, pl('#000')), 3.05, x, y), flat: 1 })), S(b.rbox(9.6, 5.6, 4.4, 1.8, metal('#c9cdcc', .4), .5), 0, 0, -11.6)]);
  const inlet = (p, xy) => rs(p, 'mains', xy, [S(b.shapeMesh([[-24, 0], [-14, 11.4], [14, 11.4], [24, 0], [14, -11.4], [-14, -11.4]], 1.6, pl('#111314'))), ...b.iec().map(l => (l.geo.translate(0, 0, 1.6 * U), l))]), sw = (p, xy) => rs(p, 'mainsw', xy, b.rocker(22, 30), P1);
  /* Sockets of the lower strip: [x, H]. Every model has the same ones in another place. */
  const R = {
    vi1000: { dvi: [181, 76], madi: [381.5, 76], midi: [[55, 38], [75.3, 38]], usb: [100.2, 36], net: [130, 42], v48: [197, 208, 31], out: [[232, 40], [259, 40]], in: [[298, 42], [325, 42]], dan: [[364, 42], [394, 42]], clk: [[433, 36], [451, 36]], d21: [[533.9, 54], [673.8, 54]], sc: [[5.6, 90], [5.6, 34], [459.4, 90], [459.4, 51], [755.2, 90], [755.2, 34]] },
    vi2000: { dvi: [159.5, 40.4], madi: [657, 74.4], midi: [[330.4, 36.6], [350.6, 36.6]], usb: [375.2, 35.3], net: [406, 39.7], v48: [472.9, 483.6, 30.3], out: [[508.2, 39.7], [534.7, 39.7]], in: [[573.8, 39.7], [600.9, 39.7]], dan: [[640, 39.7], [670.2, 39.7]], clk: [[708.7, 35.3], [726.3, 35.3]], d21: [[839.5, 53], [979.5, 53]], sc: [[7, 89], [7, 33], [196, 89], [196, 33], [763, 89], [763, 33], [1068, 89], [1068, 33]] },
    vi3000: { dvi: [158.8, 40.3], madi: [657.2, 74.5], midi: [[329.8, 37.9], [350.6, 37.9]], usb: [376.3, 35.4], net: [405.6, 40.3], v48: [474, 483.8, 31.8], out: [[507, 40.3], [533.8, 40.3]], in: [[573, 40.3], [601, 40.3]], dan: [[640.1, 40.3], [669.4, 40.3]], clk: [[709.8, 36.6], [726.9, 36.6]], d21: [[839, 54], [983, 54]], sc: [[7, 90], [7, 34.7], [196, 90], [196, 34.7], [763, 90], [763, 34.7], [1359, 90], [1359, 34.7]] },
  }[model], lw = BW / 2;
  const rows = model == 'vi1000' ? [[seq(163.5, 16, 25.39), 181.8, 16], [seq(163.5, 16, 25.39), 134.6, 'mas']] : model == 'vi2000' ? [[seq(125.8, 16, 25.41), 179, 48], [seq(125.8, 16, 25.41), 139.9, 'mas'], [seq(579.4, 16, 25.41), 179, 16], [seq(579.4, 16, 25.41), 139.9, 32]] : [[seq(55, 16, 25.41), 185.7, 'out'], [seq(55, 16, 25.41), 145.4, 'mas'], [seq(811, 16, 25.41), 185.7, 16], [seq(811, 16, 25.41), 145.4, 32]];
  for (const [x0, x1] of [[0, lw], [lw, BW]]) ru.print(x0, 0, x1, 191.5, SILVER, (g, L) => { for (const r of rows) ioPrint(g, L, ...r);
    if (model != 'vi1000') for (const [x, al] of model == 'vi2000' ? [[107, 'right'], [979, 'left']] : [[40, 'right'], [1327, 'left']]) L.t('FOR LAMP\nONLY\n12V DC', x, y1(276), 1.9, '#2c3033', al);
    else { L.area(615, y1(196), 634, y1(117), '#17191b', 1); L.rot('MAINS INPUT 200W', 624.5, y1(156), 2.4, '#e8eaea', -Math.PI / 2); hw(L, 'PSU 1', 690, y1(200), 2.2); hw(L, 'PSU 2', 690, y1(159), 2.2); } }, 8);
  rows.forEach(r => io(...r));
  if (model == 'vi1000') { slots(86.3, 674.4, 273, 108); slots(86.3, 674.4, 239, 108); fan(ru, 80.9, y1(163)); inlet(ru, [[669, y1(177)], [669, y1(136)]]); sw(ru, [[717, y1(184)], [717, y1(143)]]); ru.screws([[7, y1(267)], [757, y1(267)], [7, y1(148)], [757, y1(148)]], 2.8, '#c9cdce'); }
  if (model == 'vi2000') { slots(146.3, 521.4, 272.4, 70); slots(112.2, 521.4, 238.3, 76); slots(565.6, 754.7, 272.4, 36); slots(565.6, 754.7, 238.3, 36); slots(774.8, 942.5, 272.4, 32); slots(774.8, 974, 238.3, 38); lamp([[124.2, y1(272.4)], [962.2, y1(272.4)]]); ru.screws([[7, y1(266)], [7, y1(147)], [1068, y1(266)], [1068, y1(147)], [763.6, y1(276)], [763.6, y1(234)]], 2.8, '#c9cdce'); }
  if (model == 'vi3000') { slots(76, 452, 274, 70); slots(43, 452, 239, 76); slots(796, 1206, 274, 76); slots(796, 1206, 239, 76); lamp([[56.2, y1(272)], [1311, y1(272)]]); fan(ru, 1283, y1(168.6)); ru.screws([[7, y1(266)], [7, y1(147)], [762, y1(276)], [762, y1(147)], [1359, y1(266)], [1359, y1(147)]], 2.8, '#c9cdce'); }
  for (const [x0, x1] of [[0, lw], [lw, BW]]) rl.print(x0, 0, x1, 98, SILVER, (g, L) => {
    const B = '#17191b', fr = (a, c, d, e, col) => { L.path(a, y2(c), d, y2(e), 1); if (col) { g.fillStyle = col; g.fill(); } g.strokeStyle = '#4a4e51'; g.lineWidth = .5 * L.s; g.stroke(); }, w = (a, x, h, z = 1.9, c = '#2c3033', al) => L.t(a, x, y2(h), z, c, al), W = '#f0f2f2';
    const m = R.midi, my = m[0][1]; fr(m[0][0] - 10.4, my + 17, m[1][0] + 10.2, my - 12); fr(m[1][0] - 9.8, my + 17, m[1][0] + 10.2, my - 12, B); w('IN', m[0][0], my + 13); w('OUT', m[1][0], my + 13, 1.9, W); w('MIDI', (m[0][0] + m[1][0]) / 2, my + 20);
    const [ux, uh] = R.usb; fr(ux - 9.6, my + 17, ux + 9.6, my - 12); L.usb(ux, y2(my + 13), 3, B); w('USB', ux, my + 20); const [nx, nh] = R.net; fr(nx - 15, my + 17, nx + 14.6, my - 12); w('HiQnet', nx, my + 20, 2.4);
    fr(R.dvi[0] - 20, R.dvi[1] + 15, R.dvi[0] + 20, R.dvi[1] - 9.5, B); w('DVI OUT', R.dvi[0], R.dvi[1] + 11, 2, W);
    w('TB MIC\n48V ON', R.v48[1], R.v48[2] + 8.6, 1.5); w('MIC 48V ON', R.v48[0] - 2.6, R.v48[2], 1.4, '#2c3033', 'right');
    const [o1, o2] = R.out, [i1, i2] = R.in, [d1, d2] = R.dan, [c1, c2] = R.clk; fr(o1[0] - 15, my + 17, o2[0] + 13.4, my - 12, B); w('AES OUT', (o1[0] + o2[0]) / 2, my + 20); w('3-4', o1[0] + 10.6, my + 13.4, 2, W); w('1-2', o2[0] + 10.2, my + 13.4, 2, W);
    fr(i1[0] - 14, my + 17, i2[0] + 14, my - 12); w('AES IN', (i1[0] + i2[0]) / 2, my + 20); w('3-4', i1[0] + 10.6, my + 13.4, 2); w('1-2', i2[0] + 10.4, my + 13.4, 2); w('LOCK', i1[0], my - 10.4, 1.4); w('LOCK', i2[0], my - 10.4, 1.4);
    fr(d1[0] - 15, my + 17, d2[0] + 15, my - 12); w('DANTE', (d1[0] + d2[0]) / 2, my + 20); w('PRIMARY', d1[0], my - 10.4, 1.4); w('SECONDARY', d2[0], my - 10.4, 1.4); fr(c1[0] - 12, my + 17, c2[0] + 9.6, my - 12); fr(c2[0] - 8.6, my + 17, c2[0] + 9.6, my - 12, B); w('IN', c1[0], my + 13); w('OUT', c2[0], my + 13, 1.9, W); w('WORD CLOCK', (c1[0] + c2[0]) / 2, my + 20, 1.7); w('EXT LOCK', c1[0], my - 10.4, 1.3);
    const [ax, ah] = R.madi; fr(ax - 17, ah + 11.5, ax + 17, ah - 9, B); fr(ax, ah + 11, ax + 16.6, ah + 4.6, '#cdd0d2'); w('OUT', ax - 7, ah + 7.8, 1.9, W); w('IN', ax + 7, ah + 7.8); w('MADI', ax, ah + 14.4);
    for (const [x, h] of R.d21) { const y = model == 'vi1000' ? h - 24 : h - 24; L.area(x - 17, y2(y + 2), x + 17, y2(y - 2), B, .4); w('D21m I/O EXPANSION', x, y, 2, W); }
    if (model == 'vi2000') { L.area(18, y2(100), 29, y2(20), B, 1); L.rot('MAINS INPUT 250W', 23.5, y2(60), 2.4, W, -Math.PI / 2); w('PSU 1', 100, 100, 2); w('PSU 2', 100, 56, 2); }
    if (model == 'vi3000') for (const x of [1108, 1258]) { fr(x - 32, 56, x + 78, 15); w('MAINS INPUT 300W\n100-240V ~ 50-60Hz', x, 52.5, 1.8); w('POWER', x + 49.5, 52, 1.8); }
  }, 8);
  const RL = (id, xy, l, o) => rs(rl, id, xy.map(([x, h]) => [x, y2(h)]), l, o);
  RL('midi', R.midi, b.din5()); RL('rearusb', [[R.usb[0], R.usb[1] + 4], [R.usb[0], R.usb[1] - 4.6]], b.usbA()); RL('hiqnet', [R.net], b.ether()); RL('aesout', R.out, b.xlrM()); RL('aesin', R.in, b.xlrF({ latchC: '#c9cdcc' })); RL('dante', R.dan, b.ether());
  RL('dvi', [R.dvi], [S(b.rbox(37, 9.4, 1, 1, CHROME, .2)), S(b.rbox(25, 7.6, 3.6, 1, pl('#d8dad8'), .3), .8), { ...S({ geometry: b.join([-1.9, 0, 1.9].flatMap(y => seq(-9.5, 8, 1.9).map(x => b.box(.9, .9, .1, black).geometry.translate(x * U, y * U, 0)))), material: black }, 4.45), flat: 1 }, ...[-15.7, 15.7].map(x => S(b.cyl(2.4, 4.4, CHROME), 0, x))]);
  const bnc = [S(b.cyl(8, 1.4, CHROME, 7.6)), S(b.ring(6, 4.1, 12, CHROME)), S(b.cyl(4.1, 5, pl('#d8dad8'))), S(b.cyl(1, 8, metal('#d8b45a', .3))), S(b.box(15, 2, 2, CHROME), 7)]; RL('wclk', R.clk, bnc);
  RL('madi', [R.madi], [S(b.rbox(27, 11.4, 5, 1, pl('#111314'), .4)), ...[-6.3, 6.3].map(x => S(b.rbox(8, 7.6, .3, .4, pl('#2f3234'), .05), 5, x)), ...[-6.3, 6.3].map(x => S(b.cyl(2, .3, pl('#8fa3a4')), 5.3, x))]);
  RL('tb48', [[R.v48[1], R.v48[2]]], [S(b.rbox(7, 4.6, .6, .5, pl('#0a0b0b'), .1)), S(b.box(3, 3.4, 2.4, pl('#3a3d3f')), .5, -1.6)], P1); rl.led('tb48', [[R.v48[0], y2(R.v48[2])]], '#5a5f60', 0, 1.4);
  const my = R.midi[0][1]; rl.led('aesin', R.in.map(([x]) => [x - 10.4, y2(my - 10)]), '#2f8a4a', 0, 1.1); rl.led('wclk', [[R.clk[0][0] - 9.4, y2(my - 10)]], '#2f8a4a', 0, 1.1); rl.led('dante', R.dan.map(([x]) => [x - 11, y2(my - 10)]), '#2f8a4a', 0, 1.1); rl.led('hiqnet', [[R.net[0] - 11, y2(my - 10)]], '#2f8a4a', 0, 1.1);
  RL('d21m', R.d21, [S(b.rbox(130, 41.5, .8, .8, pl('#8d9294'), .2)), ...[10.3, -10.3].map(y => S(b.rbox(129, 20, 1.6, .6, pl('#cfd2d4'), .3), 0, 0, y)), ...grid([-61, 61], [10.3, -10.3]).map(([x, y]) => S(b.cyl(2, 2.4, pl('#4a4e50')), 0, x, y))]);
  if (model == 'vi2000') { sw(rl, [[51.7, y2(82)], [51.7, y2(39.7)]]); inlet(rl, [[100.3, y2(82)], [100.3, y2(39.7)]]); fan(rl, 245.3, y2(61.8)); }
  if (model == 'vi3000') { inlet(rl, [[1108, y2(37)], [1258, y2(37)]]); sw(rl, [[1157.6, y2(37)], [1308, y2(37)]]); fan(rl, 245.5, y2(63)); }
  rl.screws(R.sc.map(([x, h]) => [x, y2(h)]), 2.8, '#c9cdce');
}

const V = (id, a) => { const { BW, dm, dl, dr } = MODEL[id], at = (x, d, h) => [(x - BW / 2) * U, h * U, (D0 - d) * U], q = BW / 1366; return {
  all: { n: 'Overview', az: -20, el: 38, d: 9.5 + 8 * q, t: [0, 1, 0] }, top: { n: 'From above', az: 0, el: 64, d: 8.5 + 6 * q, t: [0, 1, 0] },
  screen: { n: 'Input screen', az: 0, el: 40, d: 5.4, t: at(160, 550, 220) }, central: { n: 'Master screen', az: 0, el: 40, d: 6.8, t: at(830 - dr, 550, 220) }, strip: { n: 'Input strips', az: 0, el: 74, d: 6.8, t: at(155, 270, 122) }, keys: { n: 'Key columns', az: 0, el: 74, d: 6.4, t: at(395 + dm, 270, 122) }, out: { n: 'Outputs', az: 0, el: 74, d: 7.4, t: at(570 + dm, 270, 122) },
  rear: { n: 'Rear', az: 180, el: 12, d: 7.6 + 7 * q, t: [0, 1.1, 0] }, front: { n: 'Front', az: 0, el: 4, d: 7.6 + 7 * q, t: [0, 1.2, 0] }, side: { n: 'Side', az: 90, el: 3, d: 12, t: [0, 1.2, 0] },
}; };
const man = id => { const m = MANUALS[id]; return { url: m.url, name: 'Official ' + m.n + ' user manual (PDF)', date: m.date, page: p => m.url + '#page=' + m.pdf(p), label: p => 'PDF page ' + m.pdf(p) }; };
const src = id => [{ n: MANUALS[id].n + ' user manual, page 10: drawings with sizes', url: MANUALS[id].url + '#page=10' }, { n: 'Vi3000 user manual, page 13: picture of the whole panel with its keys', url: MANUALS.vi3000.url + '#page=13' }];
const over = (id, w, kg, what) => ({ title: 'Soundcraft ' + MANUALS[id].n, intro: `Every key, knob, screen and connector of the ${MANUALS[id].n} digital mixer, explained from the manual. ${what} Size ${w} x 351 x 784 mm, ${kg} kg.`, manual: man(id), sources: src(id), views: V(id) });
Guide({
  title: 'Soundcraft Vi1000, Vi2000 and Vi3000', maker: 'Soundcraft', example: 'phantom power', intro: '', manual: man('vi3000'), sources: src('vi3000'),
  models: [{ id: 'vi3000', n: 'Vi3000', over: over('vi3000', 1446, 54, 'It has 36 faders and four touch screens.') }, { id: 'vi2000', n: 'Vi2000', over: over('vi2000', 1155, 45.2, 'It has 28 faders and three touch screens.') }, { id: 'vi1000', n: 'Vi1000', over: over('vi1000', 844, 25, 'It has 20 faders and two touch screens.') }],
  dist: 16, center: [0, 1.2, 0], floor: 0, views: V('vi3000'),
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any key, knob, fader or socket to read what it does. New to this mixer? Start with an input screen, then the channel strips and the input fader pages.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The lights show the state in the pictures, not a real sound. Displays without a name are ones that no picture shows clearly.', 'The labels are the same on all three models here. The manuals only have a sharp picture of the whole panel for the Vi3000.', 'The rounding of the end caps can differ a little.', 'The small texts on the rear, such as warnings, are left out.'],
  modelNote: 'Shape, sizes and positions come from the drawings on page 10 of each manual. The labels and colors follow the pictures in the manuals. The Soundcraft logos are left out.',
});
}
