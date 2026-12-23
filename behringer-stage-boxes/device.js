/* Behringer S16, S32, SD16, SD8 stage boxes: 3D models and the Guide() call. Text is in content.js.
   Scale: S16 and S32 use 1/42 unit per mm (482 x 225 x 89 mm and 483 x 242 x 138 mm, with handles and feet).
          SD16 and SD8 use 1/36 unit per mm (333 x 149 x 140 mm and 333 x 149 x 95 mm).
   Panel positions are read from Behringer's square-on photos: 3.3126 px per mm for the racks, 4.805 for the SD boxes.
   Depths, feet, side screws and vents of the racks come from Behringer's CAD drawings (1:1 in mm). */
{
const row = (n, x0, dx, y) => Array.from({ length: n }, (_, i) => [x0 + dx * i, y]);
const BASE = '#4c4c4c';
function build(k, id) {
  const rack = id == 's16' || id == 's32', U = rack ? 1 / 42 : 1 / 36, b = BehringerParts(k, U), { S, pl, metal, T } = b; b.light();
  const SK = { zoom: 4.5 }, scr = (p, pts, dx, dy, d2) => p.screws(pts.flatMap(([x, y]) => [[x - dx, y - dy], [x + dx, y + (d2 ?? dy)]]));
  rack ? buildRack() : buildSD();

  function buildRack() {
    const s16 = id == 's16', H = s16 ? 88 : 132, D = 210, Q = 1 / 3.3126, W = 441, scene = k.scene;
    /* body: steel box with a separate lid whose rear and side edges show as seams */
    const body = b.rbox(W, H, D, .8, pl(BASE), .5); scene.add(body); body.position.z = -D / 2 * U;
    scene.add(k.put(scene, b.box(W + .6, 1.4, D - 6, pl('#3a3a3a')), 0, (H / 2 + .4) * U, -2 * U));
    /* rack ears: folded plates with two slots each, and round handles */
    for (const s of [-1, 1]) {
      const e = b.shape([[-10.6, -H / 2], [10.6, -H / 2], [10.6, H / 2], [-10.6, H / 2]], [b.slot(-s * -2.4 * 1, H / 2 - (s16 ? 4.6 : 6), 10.4, 6.8), b.slot(s * 2.4, -H / 2 + (s16 ? 4.6 : 5.6), 10.4, 6.8)]);
      const m = b.extrude(e, 2.5, pl(BASE), .3); k.put(scene, m, s * (W / 2 + 10.5) * U, 0, (D / 2 - 2.5) * U);
      k.put(scene, b.box(1.6, H, 35, pl(BASE)), s * (W / 2 + 1) * U, 0, (D / 2 - 17.5) * U);
      const x = s * (241.5 - 8.2), t = s16 ? 26.5 : 47;
      scene.add(b.bar([[x, t, D / 2 - 2], [x, t, D / 2 + 21], [x, -t, D / 2 + 21], [x, -t, D / 2 - 2]], 2.9, metal('#d6d6d2', .22), 9));
      const side = b.panel(null, s > 0 ? 'rear' : 'front', 210, H, 1, s * (W / 2 + .1), 0, 0), F = a => s > 0 ? a : 210 - a;
      const pts = s16 ? [[63, 7], [153, 7], [203, 10.5], [65, 47], [165, 47]] : [[63, 7.5], [153, 7.5], [203, 10.5]]; side.screws(pts.map(([x, y]) => [F(x), y]));
      const ear = b.panel(null, s > 0 ? 'rear' : 'front', 210, H, 1, s * (W / 2 + 1.8), 0, 0); ear.screws((s16 ? [[9, 8.5], [29, 44], [9, 79]] : [[9, 8.5], [29, 66], [9, 123]]).map(([x, y]) => [F(x), y]));
      /* vents: pressed louvres on the S16, rows of thin slits on the right side of the S32 */
      if (s16) for (const x of [81, 121, 161]) for (const y of [60, 70]) louvre(side, F(x), y, 31, 4); else if (s > 0) for (let i = 0; i < 8; i++) for (const x of [142.5, 179.5]) side.put(b.box(31, 1.3, .3, pl('#050505')), x, 24 + i * 12.8, 0);
      for (const [x, y] of [[43, 14], [168, 14]]) side.put(b.box(14, 1.2, .3, pl('#0b0b0b')), F(x), y, 0);
    }
    /* lid screws and feet */
    const top = b.panel(null, 'top', W, D, 1, 0, H / 2 + 1.1, 0); top.screws([[10, 7], [220, 7], [430, 7], [10, 203], [220, 203], [430, 203]]);
    const feet = s16 ? [[-180, 81], [180, 81], [-180, -79], [180, -79]] : [[-181, 81], [181, 81], [-181, -79], [181, -79]];
    for (const [x, z] of feet) { const f = b.cyl(9.6, 6.3, pl('#1c1c1c'), 6.6); f.geometry.dispose(); f.geometry = new T.CylinderGeometry(9.6 * U, 6.8 * U, 6.3 * U, 4, 1).rotateY(Math.PI / 4).toNonIndexed(); f.geometry.computeVertexNormals(); k.put(scene, f, x * U, (-H / 2 - 3.1) * U, z * U); }
    function louvre(p, x, y, w, h) { p.put(b.box(w, h, .2, pl('#050505')), x, y + h * .35, 0); const m = b.shapeMesh([[-w / 2, h / 2], [w / 2, h / 2], [w / 2 - h, -h / 2], [-w / 2 + h, -h / 2]], 1.2, pl('#6d6e6e')); p.put(m, x, y, 0); }

    const f = b.panel(null, 'left', 483, H, Q, 0, 0, D / 2), r = b.panel(null, 'right', 483, H, Q, 0, 0, -D / 2), back = b.panel(null, 'right', 483, H, Q, 0, 0, D / 2 - 2.6);
    if (s16) {
      const y0 = 3, Y = y => y - y0, i1 = [...row(8, 133, 86.3, Y(97)), ...row(8, 133, 86.3, Y(226))], o1 = row(8, 863.5, 86.4, Y(225));
      f.print(70, 0, 1530, 291, BASE, (g, L) => {
        L.t('POWERED BY MIDAS', 1517, Y(20), 9.5, L.W, 'right'); L.line(85, Y(29), 787, Y(280), 8); L.line(817, Y(29), 1517, Y(160), 8); L.line(817, Y(172), 1517, Y(280), 8);
        for (let i = 0; i < 8; i++) { L.pill('IN ' + (i + 1), 133 + i * 86.3, Y(29), 47, 17, 12); L.pill('IN ' + (i + 9), 133 + i * 86.3, Y(157), 52, 17, 12); L.pill('OUT ' + (i + 1), 863.5 + i * 86.4, Y(172), 49, 15, 11.5, 1); }
        L.t('PHANTOM', 132, Y(273), 8); L.wire([[97, Y(263)], [97, Y(272)], [104, Y(272)]]); L.t('BEHRINGER', 913, Y(82), 13); L.t('S16', 905, Y(120), 30, L.W, 'center', 1);
        L.t('GAIN', 1005, Y(119), 8.6); L.t('48 V', 1077, Y(119), 8.6); L.t('CONFIG', 1148, Y(119), 8.6); L.t('(HOLD)', 1168, Y(141), 8.6, L.W, 'left'); L.t('HA CONTROL', 1232, Y(45), 9.4); L.t('SELECT /\nADJUST', 1232, Y(135), 8.6);
        [['CLIP', 53], ['-3', 70], ['-6', 80], ['-9', 90], ['-12', 101], ['-18', 111], ['-30', 122], ['SIG', 139]].forEach(([a, y]) => L.t(a, 1291, Y(y), 8.4, L.W, 'right'));
        L.t('MONITORING', 1384, Y(45), 9.4); L.t('LEVEL', 1384, Y(147), 9); L.t('MIN', 1361, Y(134), 7.6); L.t('MAX', 1406, Y(134), 7.6); L.t('PHONES', 1468, Y(147), 9);
        for (let i = 0; i < 11; i++) { const a = (i - 5) * .5; L.dot(1384 + Math.sin(a) * 34, Y(97) - Math.cos(a) * 34, 1.8); }
      });
      f.many('in', i1, b.xlrF(), SK); scr(f, i1, 34.5, 35, 31); f.led('phantom', i1.map(([x, y]) => [x - 36, y + 31]), '#8e2320', 0, 1.2);
      f.many('out', o1, b.xlrM({ up: 1 }), SK); scr(f, o1, 34.5, 34, 33);
      const d = b.rbox(51.4, 19.6, .8, .6, pl('#0a0a0a'), .1); const win = new T.Group(); win.add(d); f.put(win, 1076, Y(69)); const sc = k.screen(50.6 * U, 19 * U, 1020, (g, w, h, s) => panel16(g, w, h, s.dev == 's16' ? s : S16[0])); f.put(sc, 1076, Y(69), .95); sc.userData.part = 'display'; k.part('display', win, { zoom: 3.6 });
      for (const [q, x, y, w, h] of [['link', 1040, 51, 27, 8.4], ['status', 1130, 69, 18, 19]]) f.many(q, [[x, Y(y)]], [clear(w, h), S(b.frame(w + .6, h + .6, .5, .5, .5, pl('#1c0806')))], { zoom: 3.4, z: .9 });
      f.one('gain', 1005, Y(141), b.key(8.8, 7, '#a08a4a')); f.lit('gain', 1005, Y(141), '#ffe08a', 7.4, 5.6, 3.3); f.one('v48', 1077, Y(141), b.key(8.8, 7, '#a55c5c')); f.lit('v48', 1077, Y(141), '#ff9a9a', 7.4, 5.6, 3.3); f.one('config', 1148, Y(141), b.key(8.8, 7, '#a9b4b5'));
      f.one('adjust', 1232, Y(96), [...b.collar(9.6, [], '#fff', '#cfd2d1', 17, .37), ...b.cap(5.3, 4.4, 14)], { turn: 1 });
      f.one('meter', 1308, Y(95.5), [S(b.rbox(6.6, 33, .9, .5, pl('#0b0b0b'), .1)), ...['#444', '#444', '#ffb32e', '#ffb32e', '#ffb32e', '#ffb32e', '#5dea5a', '#5dea5a'].map((c, i) => ({ ...S(new T.Mesh(b.box(2.8, 1.1, .1).geometry, new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false })), 1, 0, [12.7, 7.6, 4.6, 1.6, -1.6, -4.6, -8, -13][i]), ink: 1 }))]);
      f.one('monlevel', 1384, Y(97), b.turned(b.cap(7.2, 6, 15, '#f2f2f0'), 2.0), { turn: 1 }); f.one('phones', 1468, Y(97), [S(b.ring(8.2, 6.6, 2.4, metal('#b4b4b0', .25))), S(b.ring(6.6, 5, 1.6, metal('#6f6f6c', .3))), S(b.ring(5, 3.3, 4.4, metal('#a6a6a2', .22))), S(b.cyl(3.4, .4, pl('#000')))], SK);
      const z = y => y - 438;
      r.print(56, 0, 1546, 291, BASE, (g, L) => {
        L.t('BEHRINGER\nMODEL S16', 294, z(459), 11, L.W, 'left'); L.t('POWER', 255, z(504), 11);
        for (const [a, c, n] of [[91, 152, 'USB'], [159, 357, 'A — AES50 — B'], [365, 604, ''], [612, 789, 'MIDI']]) { L.line(a, z(596), c, z(718), 5); L.area(a, z(595), c, z(609), L.W, 4); L.t(n, (a + c) / 2, z(602.5), 10.5, '#161616'); } L.t('ULTRANET', 408, z(602.5), 10.5, '#161616'); L.t('ADAT OUT', 546, z(602.5), 10.5, '#161616');
        L.t('SPLITTER\nMODE\nINPUTS\n1–16', 473, z(621), 8.4); L.t('1–8', 516, z(632), 8.6); L.t('9–16', 576, z(632), 8.6); L.t('IN', 657, z(632), 9); L.t('OUT', 743, z(632), 9); L.wire([[442, z(683)], [495, z(683)]]); L.wire([[473, z(660)], [473, z(690)]]); L.usb(121, z(650), 14); L.dot(547, z(539), 6, '#050505');
      });
      r.one('power', 160.5, z(528), [S(b.rbox(31.5, 34.5, 2, 2, pl('#1a1a1a'), .4)), ...lift(b.iec(Math.PI ? 2 : 2), 2, 0, 5.4), S(b.rbox(25, 9.5, .8, .8, pl('#262626'), .2), 2, 0, -10.6), S(b.frame(9, 5, .5, .6, .4, pl('#0f0f0f')), 2.8, 0, -10.6)], SK); r.one('power', 255, z(551), b.rocker(11.6, 17.5), { ...SK, press: 1 });
      r.screws([[87, z(527)], [362, z(527)], [177, z(628)], [245, z(695)], [272, z(628)], [339, z(695)], [516, z(650)], [576, z(650)]]); back.screws([[27, 60], [27, 222], [1572, 60], [1572, 222]], 3.6);
      for (const x of [543, 679, 814, 950, 1086]) louvre(r, x, z(486), 29, 5);
      r.one('usb', 121, z(687), b.usbB(2), SK); r.many('aes50', [[211, z(663)], [306, z(663)]], b.ether({}), SK); r.one('ultranet', 410, z(684), b.rj45(0), SK); r.led('split', [[473, z(696)]], '#ffae2b', 1, 1.8); r.many('adat', [[516, z(684)], [576, z(684)]], b.toslink(), SK); r.many('midi', [[657, z(670)], [743, z(670)]], b.din5(), SK);
    } else {
      const i1 = [...row(16, 126, 86.3, 90), ...row(16, 126, 86.3, 208)], o1 = row(16, 126, 86.3, 369);
      f.print(70, 0, 1530, 437, BASE, (g, L) => {
        L.line(79, 17, 1467, 266, 8); L.line(79, 308, 1467, 417, 8); L.pill('INPUTS', 773, 266, 70, 17, 11.5); L.pill('OUTPUTS', 773, 308, 72, 17, 11.5, 1);
        for (let i = 0; i < 16; i++) { L.t(i + 1, 126 + 86.3 * i, 28, 10); L.t(i + 17, 126 + 86.3 * i, 144, 10); L.t(i + 1, 126 + 86.3 * i, 318, 10); }
        L.t('PHANTOM', 126, 258, 8); L.wire([[90, 247], [90, 258], [100, 258]]); L.t('BEHRINGER', 299, 287, 17); L.t('S32', 1160, 287, 17, L.W, 'center', 1); L.t('POWERED BY MIDAS', 1293, 288, 9); L.t('AES50 SYNC', 1437, 287, 10);
        L.area(1470, 110, 1511, 168, '#a9b0b1', 6); L.t('MUTE\nALL', 1490.5, 117, 8.6, '#222'); L.power(1506, 220, 5); L.t('A', 1506, 276, 8); L.t('B', 1506, 299, 8);
      });
      f.many('in', i1, b.xlrF(), SK); scr(f, i1, 32.5, 33.5, 33); f.led('phantom', i1.map(([x, y]) => [x - 36, y + 33]), '#8e2320', 0, 1.2); f.many('out', o1, b.xlrM(), SK); scr(f, o1, 32.5, 33, 33);
      f.one('muteall', 1490.5, 150, b.key(8, 6.8, '#a55c5c')); f.lit('muteall', 1490.5, 150, '#ff9a9a', 6.6, 5.4, 3.3); f.led(null, [[1490, 220]], '#ffae2b', 1, 1.6); f.led('sync', [[1490, 276]], '#49e06a', 1, 1.6); f.led('sync', [[1490, 299]], '#7d8385', 0, 1.6);
      /* rear: positions from the drawing in the guide, 2.4286 px per mm; the body starts 21 mm from the ear edge */
      const q2 = b.panel(null, 'right', 441, H, 1 / 2.4286, 0, 0, -D / 2), z = y => y - 27, x = v => v - 85;
      q2.print(0, 0, 1071, 321, BASE, (g, L) => {
        L.t('BEHRINGER\nMODEL S32', 39, z(164), 8, L.W, 'left'); L.t('AC/POWER', 76, z(206), 8);
        for (const [a, c, n] of [[437, 484, 'USB'], [489, 645, 'A — AES50 — B'], [651, 726, 'ULTRANET'], [731, 824, 'ADAT OUT'], [829, 975, 'AES/EBU'], [981, 1107, 'MIDI']]) { L.line(x(a), z(227), x(c), z(323), 4, 1.5); L.area(x(a), z(226), x(c), z(237), L.W, 3); L.t(n, x((a + c) / 2), z(232), 8, '#161616'); }
        L.t('AES50\n17–24', x(756), z(252), 6.6); L.t('AES50\n25–32', x(799), z(252), 6.6); L.t('OUT 13–14', x(868), z(253), 6.6); L.t('OUT 15–16', x(936), z(253), 6.6); L.t('IN', x(1012), z(253), 6.6); L.t('OUT', x(1075), z(253), 6.6); L.usb(x(461), z(277), 11);
        for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const u = i * 7.6 + (j % 2 ? 3.8 : 0), v = j * 7; if (Math.hypot(u, v) < 68) L.dot(x(925) + u, z(146) + v, 2.7, '#050505'); }
      });
      q2.one('power', x(162), z(272), [S(b.rbox(29.5, 41, 2, 2, pl('#1a1a1a'), .4)), ...lift(b.rocker(20, 12.5, {}), 2, 0, 10), ...lift(b.iec(), 2, 0, -8.6)], SK); q2.one('usb', x(461), z(303), b.usbB(2), SK); q2.many('aes50', [[x(528), z(287)], [x(606), z(287)]], b.ether(), SK); q2.one('ultranet', x(689), z(287), b.ether(), SK);
      q2.many('adat', [[x(756), z(303)], [x(799), z(303)]], b.toslink(), SK); q2.many('aesebu', [[x(868), z(288)], [x(936), z(288)]], b.xlrM(), SK); q2.many('midi', [[x(1012), z(292)], [x(1075), z(292)]], b.din5(), SK);
      q2.screws([[504, 263], [553, 311], [583, 263], [631, 311], [665, 263], [713, 311], [756, 279], [799, 279], [844, 262], [892, 311], [912, 262], [960, 311], [865, 86], [985, 86], [865, 206], [985, 206]].map(([a, c]) => [x(a), z(c)])); back.screws([[27, 71], [27, 366], [1572, 71], [1572, 366]], 3.6);
    }
  }
  function lift(ls, z, x = 0, y = 0) { ls.forEach(l => l.geo.translate(x * U, y * U, z * U)); return ls; }
  function clear(w, h) { return { geo: b.box(w, h, .3).geometry, mat: new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), flat: 1 }; }

  function buildSD() {
    const big = id == 'sd16', H = big ? 139.5 : 94.3, Q = 1 / 4.805, w = '#b9bcbc', cs = BehringerCase(k, b, H, { base: BASE });
    /* side plates: positions read from Behringer's side photos. a = mm from the front edge of the end cap, second number = mm from the top */
    const L0 = cs.left, R0 = cs.right, rows = big ? [28.4, 48.9, 69.3, 89.6, 110.2] : [26.6, 47.3, 68], A = big ? { usb: 34, a: 55.4, b: 80.7, sw: 105.9 } : { a: 28.1, b: 53.9, sw: 76 }, ang = Math.PI / 2, O = { zoom: 5, az: -.15 };
    L0.area((g, L) => {
      L0.slots(L, [48.7, 54.7, 60.7], rows); const X = a => 121 - a;
      if (big) { L.rot('USB', X(69), A.usb, 4.4, L.W, ang); L.usb(X(77.5), A.usb, 5, L.W, ang); }
      const m = (A.a + A.b) / 2; L.rot('AES50', X(67.8), m, 4.4, L.W, ang); L.wire([[X(72), A.a], [X(67.8), A.a], [X(67.8), m - 9]], .5); L.wire([[X(67.8), m + 9], [X(67.8), A.b], [X(72), A.b]], .5); L.rot('A', X(73), A.a + 10.5, 4, L.W, ang); L.rot('B', X(73), A.b + 10.5, 4, L.W, ang);
      const o = A.sw; L.rot('OUT', X(66), o, 4.4, L.W, ang); OUTSEL.forEach((a, i) => { L.t(a, X(75), o + (i - 1) * 4.6, 2.9); L.wire([[X(81), o + (i - 1) * 4.8], [X(86), o + (i - 1) * (i == 1 ? 0 : 4.8)], [X(86), o + (i - 1) * 4]], .5); });
    });
    if (big) L0.one('usb', ...L0.at(93.6, A.usb), b.usbB(3), O); L0.many('aes50', [L0.at(84, A.a), L0.at(84, A.b)], b.ether({ rot: 3 }), O); L0.screws([A.a, A.b].flatMap(y => [L0.at(73, y - 11), L0.at(95, y + 11)]), 2.4);
    L0.one('outsel', ...L0.at(94, A.sw), [S(b.box(4.6, 13, .4, pl('#050505')))], O); const nub = b.rbox(3.6, 5, 2.6, .5, pl('#262626'), .3); L0.put(nub, ...L0.at(94, A.sw), .3); nub.traverse(m => m.userData.part = 'outsel'); const y0 = nub.position.y; k.screens.push(st => nub.position.y = y0 + (1 - (st.dev == 'sd' ? st.i : 0)) * 3.8 * U); nub.position.y = y0 + 3.8 * U;
    R0.area((g, L) => { R0.slots(L, [49.4, 54.4], rows); L.t('AC/POWER', 83, big ? 46.5 : 24.8, 4); });
    R0.power('power', 79, big ? 69.6 : 47.3);
    /* front */
    const oy = big ? 0 : 580, f = cs.front(Q), X8 = row(8, 414, 134.8, 0).map(a => a[0]), z = y => y - oy, ph = H / Q;
    const ins = big ? [...X8.map(x => [x, 219]), ...X8.map(x => [x, 372])] : X8.map(x => [x, z(770)]), outs = X8.map(x => [x, big ? 525 : z(917)]), rj = (big ? [219, 321, 423, 525] : [745, 843].map(z)).map(y => [227, y]);
    f.print(108, big ? 36 : 36, 1492, big ? 636 : 418, BASE, (g, L) => {
      const py = big ? 94 : z(634); L.power(176, py, 9, w); L.t('AES50', 262, big ? 98 : z(638), 15.5, w); L.t('A', 243, big ? 143 : z(683), 10, w); L.t('B', 280, big ? 143 : z(683), 10, w);
      const a = big ? 157 : z(696), e = big ? 586 : z(893); L.area(160, a, 294, e, '#8b9698', 8); L.rot('PERSONAL MONITORING', 171.5, (a + e) / 2, big ? 10.5 : 10.5, '#2b2f30', Math.PI / 2); L.rot('ULTRANET', 281, (a + e) / 2, 13.5, '#2b2f30', Math.PI / 2);
      L.t(big ? 'SD16' : 'SD8', 487, big ? 97 : z(662), 30, w, 'center', 1); L.t('POWERED BY MIDAS', big ? 768 : 745, big ? 104 : z(671), 11, w); L.t('BEHRINGER', 1357, big ? 118 : z(672), 15, w);
      ins.forEach(([x, y], i) => { L.t(i + 1, x + 60, y - 54, 13.5, w, 'right'); if (i >= ins.length - 2) L.t('HI-Z', x, y - 70, 10.5, w); }); outs.forEach(([x, y], i) => L.t('OUT ' + (i + 1), x + 60, y - 66, 13.5, w, 'right'));
      if (!big) { L.rot('USB', 281, z(935), 13, w, Math.PI / 2); L.usb(172, z(934), 20, w, Math.PI / 2); }
    });
    f.many('in', ins, b.combo(), SK); f.many('out', outs, b.xlrM({ up: -1 }), SK); f.screws([...ins, ...outs].flatMap(([x, y]) => [[x - 48, y - 48], [x + 48, y + 48]]), 2.8);
    f.many('ultranet', rj, b.rj45(1), SK); if (!big) f.one('usb', 227, z(935), b.usbB(3), SK); const ly = big ? 121 : z(660); f.led('powerled', [[176, ly]], '#ffae2b', 1, 1.5); f.led('sync', [[243, ly]], '#49e06a', 1, 1.5); f.led('sync', [[280, ly]], '#6a6f71', 0, 1.5);
    /* rear: plain sheet with a seam, three screws and the raised label field */
    const r = cs.rear(Q); r.put(b.box(295, .7, .2, pl('#0b0b0b')), 800, 91, 0); r.screws([[187, 117], [800, 117], [1412, 117]]); r.put(b.frame(105, 42, .25, .4, 2, pl('#262626')), 1213, big ? 333 : 261, 0);
  }
}
const vR = (y, d) => ({
  front: { n: 'Front', az: -18, el: 16, d, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 0] }, ins: { n: 'Inputs', az: -8, el: 8, d: 9, t: [-2.4, 0, 2] }, rear: { n: 'Rear', az: 180, el: 6, d, t: [0, 0, 0] }, side: { n: 'Side', az: 62, el: 14, d, t: [0, 0, 0] } });
const vS = d => ({ front: { n: 'Front', az: -20, el: 14, d, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 0] }, left: { n: 'Left side', az: -72, el: 8, d: d - 2, t: [0, 0, 0] }, right: { n: 'Right side', az: 72, el: 8, d: d - 2, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 8, d, t: [0, 0, 0] } });
const note = t => ({ modelNote: t }), CAD = 'Shape and sizes come from Behringer’s CAD drawing and photos.';
Guide({
  title: 'Behringer S16', maker: 'Behringer', example: 'ultranet', manual: { ...MAN.s16, note: undefined }, sources: SRC.s16, dist: 18, center: [0, 0, 0], floor: -1.2, views: vR(0, 18),
  intro: 'Stage box with 16 inputs and 8 outputs on one network cable. Every part is explained from the official guide.',
  start: { n: 'Pick a part', what: 'Drag to turn the stage box. Tap any connector, button or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: [NOTE, ...GAPS], build, ...note(CAD),
  models: [
    { id: 's16', n: 'S16', over: {} },
    { id: 's32', n: 'S32', over: { title: 'Behringer S32', intro: 'Stage box with 32 inputs and 16 outputs on one network cable. Every part is explained from the official guide.', manual: MAN.s32, sources: SRC.s32, floor: -1.72, menus: { ...MENUS, frame: 'menu.html#s32', intro: 'Where each group of channels goes.' } } },
    { id: 'sd16', n: 'SD16', over: { title: 'Behringer SD16', intro: 'Portable stage box with 16 combo inputs, 8 outputs and powered ports for four personal mixers.', manual: MAN.sd, sources: SRC.sd16, floor: -1.94, views: vS(17), menus: { ...MENUS, frame: 'menu.html#sd', intro: 'Pick a switch position to see which channels the outputs play.' }, ...note('Sizes come from the guide. Shape and positions come from Behringer’s photos.') } },
    { id: 'sd8', n: 'SD8', over: { title: 'Behringer SD8', intro: 'Portable stage box with 8 combo inputs, 8 outputs and powered ports for two personal mixers.', manual: MAN.sd, sources: SRC.sd8, floor: -1.32, views: vS(15), menus: { ...MENUS, frame: 'menu.html#sd', intro: 'Pick a switch position to see which channels the outputs play.' }, ...note('Sizes come from the guide. Shape and positions come from Behringer’s photos.') } },
  ],
});
}
