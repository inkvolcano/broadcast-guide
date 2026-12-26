/* Midas DL16 and DL32 stage boxes: 3D models and the Guide() call. Text is in content.js.
   Scale: 1/42 unit per mm (482 x 225 x 89 mm and 483 x 242 x 138 mm, with handles and feet).
   Panel positions are read from Midas' square-on photos, 3.3126 units per mm. The case is the same as that of the Behringer S16 and S32. */
{
const row = (n, x0, dx, y) => Array.from({ length: n }, (_, i) => [x0 + dx * i, y]);
const BASE = '#3f3f3f', INK = '#c4c4c2';
function build(k, model) {
  const id = { dl16: 's16', dl32: 's32' }[model];
  const U = 1 / 42, b = BehringerParts(k, U), { S, pl, metal, T } = b; b.light();
  const SK = { zoom: 4.5 }, scr = (p, pts, dx, dy, d2) => p.screws(pts.flatMap(([x, y]) => [[x - dx, y - dy], [x + dx, y + (d2 ?? dy)]]));
  buildRack();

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
      scene.add(b.bar([[x, t, D / 2 - 2], [x, t, D / 2 + 21], [x, -t, D / 2 + 21], [x, -t, D / 2 - 2]], 2.9, metal('#3a3a3a', .35), 9));
      const side = b.panel(null, s > 0 ? 'rear' : 'front', 210, H, 1, s * (W / 2 + .1), 0, 0), F = a => s > 0 ? a : 210 - a;
      const pts = s16 ? [[63, 7], [153, 7], [203, 10.5], [65, 47], [165, 47]] : [[63, 7.5], [153, 7.5], [203, 10.5]]; side.screws(pts.map(([x, y]) => [F(x), y]));
      const ear = b.panel(null, s > 0 ? 'rear' : 'front', 210, H, 1, s * (W / 2 + 1.8), 0, 0); ear.screws((s16 ? [[9, 8.5], [29, 44], [9, 79]] : [[9, 8.5], [29, 66], [9, 123]]).map(([x, y]) => [F(x), y]));
      /* vents: pressed louvres on the DL16, two columns of louvres on the right side of the DL32 */
      if (s16) for (const x of [81, 121, 161]) for (const y of [60, 70]) louvre(side, F(x), y, 31, 4); else if (s > 0) for (let i = 0; i < 8; i++) for (const x of [142.5, 179.5]) louvre(side, x, 24 + i * 12.8, 31, 4);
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
        L.W = INK; L.line(85, 22, 786, 269, 8); L.line(817, 22, 1516, 158, 8); L.line(817, 167, 1516, 269, 8);
        for (let i = 0; i < 8; i++) { L.t('IN ' + (i + 1), 134 + i * 86.3, 33, 10.5); L.t('IN ' + (i + 9), 134 + i * 86.3, 161.5, 10.5); L.t('OUT ' + (i + 1), 864 + i * 86.4, 176, 10.5); }
        L.t('MIDAS', 907, 72, 21); L.t('DL16', 907, 112, 18);
        L.t('GAIN', 1005, 116, 7); L.t('48V', 1077, 116, 7); L.t('CONFIG', 1149, 116, 7); L.t('(HOLD)', 1169, 137.5, 7, L.W, 'left'); L.t('HEAD AMP', 1233, 41, 9); L.t('SELECT/\nADJUST', 1233, 133, 8.6);
        [['CLIP', 49], ['-3', 66], ['-6', 76], ['-9', 86.5], ['-12', 97], ['-18', 108], ['-30', 118.5], ['SIG', 135]].forEach(([a, y]) => L.t(a, 1295, y, 6.6, L.W, 'right'));
        L.t('MONITORING', 1384, 41, 9); L.t('LEVEL', 1384, 144.5, 9); L.t('MIN', 1365, 126, 7); L.t('MAX', 1404, 126, 7); L.t('PHONES', 1469, 144.5, 9);
        for (let i = 0; i < 12; i++) { const a0 = i * Math.PI / 6 - 1.35; L.g.strokeStyle = '#8b8b89'; L.g.lineWidth = 8 * L.s; L.g.beginPath(); L.g.arc(L.X(1232), L.Y(93), 26 * L.s, a0, a0 + .43); L.g.stroke(); }
        for (let i = 0; i < 9; i++) { const a0 = -Math.PI / 2 + (i - 4) * .55 - .21; L.g.strokeStyle = '#9b9b99'; L.g.lineWidth = 1.6 * L.s; L.g.beginPath(); L.g.arc(L.X(1384), L.Y(94), 27 * L.s, a0, a0 + .42); L.g.arc(L.X(1384), L.Y(94), 22.5 * L.s, a0 + .42, a0, true); L.g.closePath(); L.g.stroke(); }
      });
      f.many('in', i1, b.xlrF({ latchC: '#d8d8d4' }), SK); scr(f, i1, 34.5, 35, 31); f.led('phantom', i1.map(([x, y]) => [x - 36, y + 31]), '#8e2320', 0, 1.2);
      f.many('out', o1, b.xlrM({ up: 1 }), SK); scr(f, o1, 34.5, 34, 33);
      const d = b.rbox(51.4, 19.6, .8, .6, pl('#0a0a0a'), .1); const win = new T.Group(); win.add(d); f.put(win, 1076, Y(69)); const sc = k.screen(50.6 * U, 19 * U, 1020, (g, w, h, s) => panel16(g, w, h, s.dev == 'dl16' ? s : DL16[0])); f.put(sc, 1076, Y(69), .95); sc.userData.part = 'display'; k.part('display', win, { zoom: 3.6 });
      for (const [q, x, y, w, h] of [['link', 1040, 51, 27, 8.4], ['status', 1130, 69, 18, 19]]) f.many(q, [[x, Y(y)]], [clear(w, h), S(b.frame(w + .6, h + .6, .5, .5, .5, pl('#1c0806')))], { zoom: 3.4, z: .9 });
      f.one('gain', 1005, Y(141), b.key(8.8, 7, '#a08a4a')); f.lit('gain', 1005, Y(141), '#ffe08a', 7.4, 5.6, 3.3); f.one('v48', 1077, Y(141), b.key(8.8, 7, '#a55c5c')); f.lit('v48', 1077, Y(141), '#ff9a9a', 7.4, 5.6, 3.3); f.one('config', 1148, Y(141), b.key(8.8, 7, '#a9b4b5'));
      f.one('adjust', 1232, Y(96), [S(b.ring(5.9, 4.6, 12, metal('#cfcfcc', .25))), S(b.cyl(4.7, 11.4, pl('#1c1c1c')))], { turn: 1 });
      f.one('meter', 1308, Y(95.5), [S(b.rbox(6.6, 33, .9, .5, pl('#0b0b0b'), .1)), ...['#444', '#444', '#ffb32e', '#ffb32e', '#ffb32e', '#ffb32e', '#5dea5a', '#5dea5a'].map((c, i) => ({ ...S(new T.Mesh(b.box(2.8, 1.1, .1).geometry, new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false })), 1, 0, [12.7, 7.6, 4.6, 1.6, -1.6, -4.6, -8, -13][i]), ink: 1 }))]);
      f.one('monlevel', 1384, Y(97), [S(b.ring(5.9, 4.6, 12, metal('#cfcfcc', .25))), S(b.cyl(4.7, 11.4, pl('#1c1c1c'))), { ...S(b.box(.9, 2.6, .2, pl('#e6e6e4')), 12, -1.9, 4.8), flat: 1 }], { turn: 1 }); f.one('phones', 1468, Y(97), [S(b.ring(8.2, 6.6, 2.4, metal('#b4b4b0', .25))), S(b.ring(6.6, 5, 1.6, metal('#6f6f6c', .3))), S(b.ring(5, 3.3, 4.4, metal('#a6a6a2', .22))), S(b.cyl(3.4, .4, pl('#000')))], SK);
      const X = v => v * .96, z = y => (y - 460) * .96;
      r.print(56, 0, 1546, 291, BASE, (g, L) => {
        L.W = INK; L.t('MIDAS', X(1216), z(654), 40); L.t('DL16', X(1216), z(726), 22); L.t('POWER', X(271), z(520), 10.5); L.t('100-240V~50/60Hz 45W\nFUSE: T 2A H 250V', X(173), z(474), 6.4);
        for (const [a, c, n] of [[101, 163, 'USB'], [172, 376, 'A — AES50 — B'], [385, 647, ''], [656, 838, 'MIDI']]) { L.line(X(a), z(618), X(c), z(751), 7, 1.6); L.t(n, X((a + c) / 2), z(627), 10.5); }
        L.t('ULTRANET', X(440), z(627), 10.5); L.t('ADAT OUT', X(587), z(627), 10.5); L.t('SPLITTER\nMODE\nINPUTS\n1-16', X(511.5), z(644), 8.6); L.t('1-8', X(556), z(656), 8); L.t('9-16', X(618), z(656), 8); L.t('IN', X(702), z(656), 8.4); L.t('OUT', X(790.5), z(656), 8.4);
        L.wire([[X(479), z(709)], [X(535), z(709)]]); L.wire([[X(511.5), z(689)], [X(511.5), z(714)]]); L.usb(X(132), z(675), 14);
      });
      const PO = { latchC: '#d8d8d4' }, tab = pts => r.many(null, pts, [S(b.rbox(10, 5, 1.2, 1.8, metal('#d8d8d4', .4), .3), 2.2, 0, 12.2)]);
      r.one('power', X(174), z(548), [S(b.rbox(31.5, 34.5, 2, 2, pl('#1a1a1a'), .4)), ...lift(b.iec(2), 2, 0, -6), S(b.rbox(25, 9.5, .8, .8, pl('#262626'), .2), 2, 0, 9.4), S(b.frame(9, 5, .5, .6, .4, pl('#0f0f0f')), 2.8, 0, 9.4)], SK); r.one('power', X(271), z(572), b.rocker(11.6, 17.5), { ...SK, press: 1 });
      r.screws([[98, 551], [382, 551], [190, 655], [262, 724], [288, 655], [357, 724], [406, 655], [474, 724], [556, 676], [618, 676]].map(([x, y]) => [X(x), z(y)])); back.screws([[27, 63], [27, 225], [1572, 63], [1572, 225]], 3.6);
      for (const x of [569, 708.5, 848, 987, 1126]) louvre(r, X(x), z(508), 29, 5);
      const E = [[226, 690], [323, 690]].map(([x, y]) => [X(x), z(y)]), N = [X(440), z(690)];
      r.one('usb', X(132), z(714), b.usbB(2), SK); r.many('aes50', E, b.ether(), SK); r.one('ultranet', ...N, b.ether(), SK); tab([...E, N]); r.led('split', [[X(511.5), z(724)]], '#ffae2b', 1, 1.8); r.many('adat', [[X(556), z(713)], [X(618), z(713)]], b.toslink(), SK); r.many('midi', [[X(702), z(697)], [X(790.5), z(697)]], b.din5(), SK);
    } else {
      const i1 = [...row(16, 126, 86.3, 90), ...row(16, 126, 86.3, 208)], o1 = row(16, 126, 86.3, 369);
      f.print(70, 0, 1530, 437, BASE, (g, L) => {
        L.W = INK; L.line(79, 16, 1467, 266, 8); L.line(79, 309, 1467, 418, 8);
        for (let i = 0; i < 16; i++) { L.t('IN ' + (i + 1), 126.5 + 86.3 * i, 26, 10); L.t('IN ' + (i + 17), 126.5 + 86.3 * i, 144, 10); L.t('OUT ' + (i + 1), 126.5 + 86.3 * i, 319, 10); }
        L.t('MIDAS', 213, 288, 21); L.t('DL32', 1334, 288, 18); L.t('AES50 SYNC', 1440, 288, 9.5); L.t('MUTE\nALL', 1490.5, 114, 10); L.power(1506, 221, 5); L.t('A', 1508, 276, 7.6); L.t('B', 1508, 299.5, 7.6);
      });
      f.many('in', i1, b.xlrF({ latchC: '#d8d8d4' }), SK); scr(f, i1, 32.5, 33.5, 33); f.led('phantom', i1.map(([x, y]) => [x - 36, y + 33]), '#8e2320', 0, 1.2); f.many('out', o1, b.xlrM(), SK); scr(f, o1, 32.5, 33, 33);
      f.one('muteall', 1490.5, 150, b.key(8, 6.8, '#a55c5c')); f.lit('muteall', 1490.5, 150, '#ff9a9a', 6.6, 5.4, 3.3); f.led(null, [[1490, 220]], '#ffae2b', 1, 1.6); f.led('sync', [[1490, 276]], '#49e06a', 1, 1.6); f.led('sync', [[1490, 299.5]], '#49e06a', 1, 1.6);
      const X = v => v * .96, z = y => (y - 1503) * .96;
      r.print(56, 0, 1546, 437, BASE, (g, L) => {
        L.W = INK; L.t('MIDAS', X(398), z(1826), 40); L.t('DL32', X(398), z(1897), 22); L.t('AC/POWER', X(173), z(1755), 10); L.t('100-240V~50/60Hz 55W', X(173), z(1769), 6.4);
        for (const [a, c, n] of [[569, 636, 'USB'], [644, 868, 'A — AES50 — B'], [877, 983, 'ULTRANET'], [992, 1125, 'ADAT OUT'], [1133, 1342, 'AES/EBU'], [1350, 1532, 'MIDI']]) { L.line(X(a), z(1786), X(c), z(1923), 7, 1.6); L.t(n, X((a + c) / 2), z(1797), 10.5); }
        L.t('AES50\n17-24', X(1028), z(1821), 7.8); L.t('AES50\n25-32', X(1090), z(1821), 7.8); L.t('OUT 13-14', X(1189), z(1821), 7.8); L.t('OUT 15-16', X(1286), z(1821), 7.8); L.t('IN', X(1397), z(1821), 7.8); L.t('OUT', X(1486), z(1821), 7.8); L.usb(X(602), z(1858), 14);
        for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const u = i * 10.4 + (j % 2 ? 5.2 : 0), v = j * 9.4; if (Math.hypot(u, v) < 97) L.dot(X(1271) + u, z(1669) + v, 3.7, '#050505'); }
      });
      const tab = pts => r.many(null, pts, [S(b.rbox(10, 5, 1.2, 1.8, metal('#d8d8d4', .4), .3), 2.2, 0, 12.2)]), at = a => a.map(([x, y]) => [X(x), z(y)]), E = at([[700, 1874], [813, 1874]]), N = at([[930, 1874]])[0];
      r.one('power', X(173), z(1850), [S(b.rbox(30, 41, 2, 2, pl('#1a1a1a'), .4)), ...lift(b.rocker(20, 12.5, {}), 2, 0, 9.4), ...lift(b.iec(), 2, 0, -8.6)], SK); r.one('usb', X(603), z(1897), b.usbB(2), SK); r.many('aes50', E, b.ether(), SK); r.one('ultranet', ...N, b.ether(), SK); tab([...E, N]);
      r.many('adat', at([[1028, 1895], [1090, 1895]]), b.toslink(), SK); r.many('aesebu', at([[1189, 1874], [1286, 1874]]), b.xlrM(), SK); r.many('midi', at([[1397.5, 1880], [1486, 1880]]), b.din5(), SK);
      r.screws(at([[666, 1839], [735, 1909], [779, 1839], [848, 1909], [896, 1839], [965, 1909], [1028, 1861], [1090, 1861], [1155, 1839], [1224, 1909], [1252, 1839], [1321, 1909], [1184, 1582], [1358, 1582], [1184, 1756], [1358, 1756]])); back.screws([[27, 73], [27, 366], [1572, 73], [1572, 366]], 3.6);
    }
  }
  function lift(ls, z, x = 0, y = 0) { ls.forEach(l => l.geo.translate(x * U, y * U, z * U)); return ls; }
  function clear(w, h) { return { geo: b.box(w, h, .3).geometry, mat: new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), flat: 1 }; }

}
const vR = (y, d) => ({
  front: { n: 'Front', az: -18, el: 16, d, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1, t: [0, 0, 0] }, ins: { n: 'Inputs', az: -8, el: 8, d: 9, t: [-2.4, 0, 2] }, rear: { n: 'Rear', az: 180, el: 6, d, t: [0, 0, 0] }, side: { n: 'Side', az: 62, el: 14, d, t: [0, 0, 0] } });
Guide({
  title: 'Midas DL16', maker: 'Midas', example: 'ultranet', manual: { ...MAN.dl16, note: undefined }, sources: SRC.dl16, dist: 18, center: [0, 0, 0], floor: -1.2, views: vR(0, 18),
  intro: 'Stage box with 16 inputs and 8 outputs on one network cable. Every part is explained from the official guide.',
  start: { n: 'Pick a part', what: 'Drag to turn the stage box. Tap any connector, button or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: [NOTE, ...GAPS], build, modelNote: 'Sizes come from the guide. Shape and positions come from Midas’ photos and from the CAD drawing of the Behringer model with the same case.',
  models: [
    { id: 'dl16', n: 'DL16', over: {} },
    { id: 'dl32', n: 'DL32', over: { title: 'Midas DL32', intro: 'Stage box with 32 inputs and 16 outputs on one network cable. Every part is explained from the official guide.', manual: MAN.dl32, sources: SRC.dl32, floor: -1.72, menus: { ...MENUS, frame: 'menu.html#dl32', intro: 'Where each group of channels goes.' } } },
  ],
});
}
