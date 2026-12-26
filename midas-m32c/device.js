/* Midas M32C: 3D model and the Guide() call. Text is in content.js, the steps of the display in core.js.
   Scale: 1/42 unit per mm. 483 mm wide, 300 mm deep (manual). Front and rear: positions from Midas' square-on photos, .2415 mm per px. */
{
const Q = .2415, BLK = '#262626', REAR = '#3b3b3b';
function build(k) {
  const U = 1 / 42, b = BehringerParts(k, U), { S, pl, metal, T } = b, scene = k.scene, H = 44, D = 281, zf = 131, W = 438.6, SK = { zoom: 4.6 }; b.light();
  const lift = (ls, z) => { ls.forEach(l => l.geo.translate(0, 0, z * U)); return ls; }, clear = (w, h) => ({ geo: b.box(w, h, .3).geometry, mat: new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), flat: 1 }), silver = metal('#c3c4c6', .42, .7);
  k.put(scene, b.rbox(W, H - .6, D, .8, pl(REAR), .4), 0, 0, (zf - D) * U);
  /* feet */
  for (const x of [220.5, 1780]) for (const z of [zf - 30, zf - D + 30]) { const g = b.cyl(8, 5.6, pl('#141414'), 6); g.geometry.rotateX(Math.PI / 2); k.put(scene, g, (x * Q - 241.5) * U, (-H / 2) * U, z * U); }
  /* front frame: rails, ears with two slots, and the raised curved grips */
  for (const y of [1, -1]) k.put(scene, b.rbox(430, 2.6, 6, .9, silver, .3), 0, y * (H / 2 - 1.3) * U, zf * U);
  for (const s of [-1, 1]) {
    const o = 241.5, i = 214, sh = b.shape([[s * i, -H / 2], [s * (o - 2), -H / 2], [s * o, -H / 2 + 2], [s * o, H / 2 - 2], [s * (o - 2), H / 2], [s * i, H / 2]], [26, 157].map(y => b.slot(s * (o - 34 * Q), H / 2 - y * Q, 10.1, 6.8)));
    k.put(scene, b.extrude(sh, 3.2, silver, .4), 0, 0, (zf - .5) * U);
    k.put(scene, b.extrude(sh, 1.6, pl('#1f1f1f')), 0, 0, (zf - 2.2) * U);
    const tg = b.extrude(b.shape([[0, 0], [0, 15], [8, 14.6], [22, 8], [25.5, 2], [25.5, 0]].map(([x, y]) => [s * x, y])), 22, silver, .8); tg.geometry.rotateX(Math.PI / 2); tg.geometry.translate(0, 11 * U, 0); k.put(scene, tg, s * 215.5 * U, 0, (zf + 1) * U);
    const prof = [[0, H / 2 - .6], [6, H / 2 - .8], [13, 14], [15.5, 6], [15.5, -6], [13, -14], [6, -H / 2 + .8], [0, -H / 2 + .6]], g = b.extrude(b.shape(prof), 12, silver, 1.2); g.geometry.rotateY(-Math.PI / 2); g.geometry.translate(6 * U, 0, 0); k.put(scene, g, s * 221 * U, 0, (zf + 1) * U);
    k.put(scene, b.box(3, H - 6, 9, pl('#101010')), s * 213.4 * U, 0, (zf + 4) * U);
  }
  const p = b.panel(null, 'left', 483, H, Q, 0, 0, zf + 1.4), oy = 1; k.put(scene, b.box(424, H - 5, 2, pl(BLK)), 0, 0, (zf + .4) * U);
  p.print(124, 12, 1876, 170, BLK, (g, L) => {
    L.W = '#b9bcbe'; for (const [a, e] of [[148, 586], [1425, 1849]]) { L.area(a, 23, e + 6, 162, '#4a4a4a', 2); for (let j = 0; j < 19; j++) for (let x = a + (j % 2 ? 4.2 : 0); x < e; x += 8.4) L.dot(x + 3, 26 + j * 7.25, 3, '#050505'); }
    for (const x of [588, 834, 1165, 1411]) L.wire([[x, 13], [x, 169]], 2.2, '#0b0b0b'); L.t('MIDAS', 252, 92, 24, '#cfd1d2'); L.t('M32C', 716, 42, 15); L.usb(715, 131, 13); L.power(1358, 139, 5.5);
  }, 12);
  p.one('usb', 716, 91, [S(b.rbox(16, 9, .9, 1.4, metal('#d2d2cf', .35), .3)), ...lift(b.usbA(2), .9)], SK);
  /* display window in its sloping frame */
  p.put(b.frame(69.8, 30.4, 1.6, 4, 1.2, pl('#1b1b1b')), 1000, 91, 0); p.put(b.box(61, 25.6, .4, pl('#050506')), 1000, 91, .3);
  const w = b.panel(null, 'left', 483, H, Q, 0, 0, zf + 2.2); w.print(876, 40, 1124, 142, '#060607', (g, L) => { L.W = '#d9dadb'; L.t('USB/\nDATA', 930, 61, 8.6); L.t('AES50\nPORT', 1073, 61, 8.6); L.t('A', 1083, 85, 7.6); L.t('B', 1083, 98, 7.6); }, 26);
  w.one('usbled', 937, 85, [clear(6, 4)], { zoom: 3.6 }); w.lit('usbled', 937, 85, '#ffb02e', 3.3, 1.3, .3); w.many('netled', [[1063, 85], [1063, 98]], [clear(5, 3)], { zoom: 3.6 }); for (const y of [85, 98]) w.lit('netled', 1063, y, '#39f06a', 3.3, 1.3, .3);
  const sc = k.screen(84 * Q * U, 62 * Q * U, 504, (g, a, e, st) => coreScreen(g, a, e, st.core || coreStart())); sc.userData.part = 'lcd'; w.put(sc, 1000, 91, .3); w.one('lcd', 1000, 91, [clear(84 * Q, 62 * Q)], { zoom: 3.6, z: .4 });
  /* SELECT knob and power button */
  p.put(b.ring(15.4, 12, .8, pl('#0a0a0a')), 1240, 92, 0); p.one('select', 1240, 92, [S(b.cyl(11, 13, pl('#1a1a1a'), 10.4)), S(b.ring(10.3, 8.4, 1.2, metal('#e2e2e0', .2)), 12.6), S(b.cyl(8.5, .5, pl('#0c0c0c')), 13)], { turn: 1, zoom: 4.6 });
  p.one('power', 1358, 92, [S(b.ring(8.2, 5.9, 1.4, metal('#3b3c40', .4))), S(b.cyl(5.7, 2, pl('#0b1c4a')))], { press: 1, zoom: 4.6 });
  { const c = b.panel(null, 'left', 483, H, Q, 0, 0, zf + 3.55); const m = new T.Mesh(new T.CircleGeometry(4.6 * U, 32), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(256, 256, g => { g.fillStyle = '#0a1f66'; g.fillRect(0, 0, 256, 256); g.strokeStyle = g.fillStyle = '#29a7ff'; g.lineWidth = 26; g.beginPath(); g.arc(128, 128, 100, 0, 7); g.stroke(); g.fillRect(104, 40, 48, 176); g.fillRect(40, 104, 176, 48); g.fillStyle = '#0a1f66'; g.beginPath(); g.arc(128, 128, 15, 0, 7); g.fill(); }) })); m.userData.part = 'power'; m.userData.ink = 1; c.put(m, 1358, 92, 0); }

  /* side plates: air slots on the left, a small round grille on the right */
  { const l = b.panel(null, 'front', D, H, 1, -W / 2, 0, zf - D / 2), m = b.panel(null, 'rear', D, H, 1, W / 2, 0, zf - D / 2);
    l.print(20, 4, 200, 40, REAR, (g, L) => { for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) L.area(31 + i * 16.5, 9 + j * 4.3, 43 + i * 16.5, 11.6 + j * 4.3, '#050505', .5); });
    m.print(55, 1, 105, 43, REAR, (g, L) => { for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const x = i * 2.2 + (j % 2 ? 1.1 : 0), y = j * 1.95; if (Math.hypot(x, y) < 17) L.dot(80 + x, 22 + y, .85, '#050505'); } }); m.screws([[64, 6], [96, 6], [64, 38], [96, 38]], 1.8); }

  /* ---- rear ---- */
  const zr = zf - D, r = b.panel(null, 'right', 483, H, Q, 0, 0, zr), box = [[971, 1055, 'REMOTE'], [1060, 1265, 'MIDI'], [1270, 1359, 'ULTRANET'], [1364, 1609, 'AES50'], [1614, 1897, 'MONITOR / TALKBACK']];
  k.put(scene, b.box(W + .8, 1.3, D - 14, pl('#333333')), 0, (H / 2 - .5) * U, (zf - D / 2 + 3) * U);
  r.print(96, 6, 1904, 178, REAR, (g, L) => {
    L.W = '#c2c4c4'; L.t('AC INPUT', 178, 24, 11); L.t('EXPANSION SLOT', 606, 24, 11); for (const [a, e, n] of box) { L.line(a, 18, Math.min(e, 1898), 166, 7, 1.6); L.t(n, (a + e) / 2, 30, 10.4); }
    L.t('ETHERNET', 1013, 51, 9.2); L.t('IN', 1103, 51, 9.2); L.t('OUT', 1221, 51, 9.2); L.dot(1162, 123, 3, '#111'); L.t('PERSONAL\nMONITORING', 1315, 51, 8.6); L.t('B', 1431, 152, 9.2); L.t('A', 1541, 152, 9.2);
    L.t('MONITORING\nOUTPUT', 1684, 51, 9.4); L.t('TALKBACK\nINPUT', 1826, 51, 9.4); L.t('BAL/UNBAL', 1684, 82, 6.8); L.t('BAL/UNBAL', 1789, 82, 6.8); L.wire([[1754, 46], [1754, 158]], 1.4); L.t('R', 1649, 152, 9.2); L.t('L', 1719, 152, 9.2); L.t('MIC', 1789, 152, 9.2); L.t('TRIM', 1861, 152, 9.2);
  }, 12);
  r.one('mains', 178, 97, [S(b.rbox(31, 24, 1.4, .8, pl('#262626'), .4)), ...lift(b.iec(), 1.4)], SK);
  r.one('slot', 607, 101, [S(b.rbox(168.6, 31.2, .9, 2.8, pl('#363636'), .3))], { zoom: 6 }); const c = b.panel(null, 'right', 483, H, Q, 0, 0, zr - 1.02);
  c.print(262, 40, 952, 162, '#363636', (g, L) => { L.W = '#c2c4c4'; L.t('KLARK TEKNIK', 322, 51, 9.6); L.t('DN32-USB', 893, 51, 7.8); L.t('USB 2.0', 716, 84, 6); L.usb(757, 119, 15, L.W, -Math.PI / 2); L.wire([[643, 121], [643, 112], [686, 112]], 1.2); }, 12).userData.part = 'slot';
  c.one('slot', 716, 119, b.usbB(), SK); c.many('slot', [[352, 102], [861, 102]], [S(b.cyl(3, 6, metal('#e4e4e0', .4), 2.6))], SK); c.screws([[278, 102], [935, 102]], 3.4); c.screws([[332, 128], [607, 128], [881, 128]], 2.6); c.led('slot', [[643, 130]], '#ff3b30', 1, 1.5);
  r.one('ethernet', 1013, 113, b.rj45(), SK); r.led('ethernet', [[993, 131]], '#46e04a', 1, .9); r.led('ethernet', [[1034, 131]], '#ffc63a', 1, .9); r.many('midi', [[1103, 97], [1221, 97]], b.din5(), SK); r.one('ultranet', 1315, 113, b.rj45(), SK);
  r.many('aes50', [[1431, 92], [1541, 92]], b.ether(), SK); r.many(null, [[1431, 45], [1541, 45]], [S(b.rbox(9.6, 5, 1.4, 1.8, metal('#d8d8d4', .4), .3), 1.2)]); r.screws([[1390, 46], [1473, 130], [1500, 46], [1584, 130]], 2.6, '#c4c4c1');
  r.many('monout', [[1649, 113], [1719, 113]], b.trs({ r: 6.2, r2: 5.3 }), SK); r.one('talkin', 1789, 113, b.trs({ r: 6.2, r2: 5.3 }), SK); r.one('trim', 1861, 113, b.turned(b.cap(7.4, 6.4, 11, '#f4f4f2', '#1b1b1b'), 2.4), { ...SK, turn: 1 });
}
Guide({
  title: 'Midas M32C', maker: 'Midas', example: 'scene', manual: MAN, sources: SRC, dist: 18.5, center: [0, 0, 0], floor: -.66,
  intro: 'The M32 mixer in one rack unit. You mix with an app or computer, and microphones come in through a stage box. Every part is explained from the official manual.',
  views: { front: { n: 'Front', az: -20, el: 18, d: 18.5, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: 17, t: [0, 0, 2] }, panel: { n: 'Display and knob', az: 0, el: 6, d: 8.5, t: [.9, 0, 3] }, rear: { n: 'Rear', az: 180, el: 7, d: 17.5, t: [0, 0, 0] }, side: { n: 'Side', az: 58, el: 18, d: 19.5, t: [0, 0, 0] } },
  start: { n: 'Pick a part', what: 'Drag to turn the mixer. Tap any connector, knob or light to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, modelNote: 'Sizes come from the manual. Shape and positions come from Midas’ photos. How far the grips and the knob stick out is read from the photos.',
});
}
