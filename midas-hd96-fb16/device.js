/* Midas HD96-FB16 fader bay: 3D model and the Guide() call. Text is in content.js.
   Scale: 1/42 unit per mm. Shape and positions come from the size drawings in the guide, PDF page 10 (476.25 x 269.24 x 97.54 mm); print and colors from Midas' photo.
   Numbers with q are units of those drawings: q = .32553 mm for top, front and side, qr = .2618 mm for the rear. */
{
const q = .32553, qr = .2618, BLUE = '#2b519e', DARK = '#04364f', BLK = '#1d1d1e', X = i => (i < 8 ? 146 : 825.5) - 38 + (i % 8) * 81;
const NAMES = 'HAT SNARE HAT RACK FLOOR RIDE BASS KICK KICK SNARE HAT RACK FLOOR RIDE BASS GTR'.split(' '), COL = { 5: '#ff2430', 6: '#a9fbff', 7: '#a9fbff', 8: '#ff2430', 14: '#dcff55', 15: '#7deffc' }, INK = { 6: 1, 7: 1, 14: 1 };
const POS = [444, 373, 328, 312, 294, 312, 328, 381, 410, 461, 481, 504, 481, 457, 418, 357].map(y => 120 + (y - 288) * .3768);
const MARKS = [[10, 117.3, 1], [5, 129.7], [0, 142.9, 1], [5, 155.2], [10, 168.5, 1], [20, 180.8], [30, 193.2], [40, 199.3], [50, 205.5], [70, 211.7], ['∞', 217.9, 1]];
function build(k) {
  const U = 1 / 42, b = BehringerParts(k, U), { S, pl, metal, T, lin } = b, scene = k.scene, SK = { zoom: 4.6 }, HB = 48.8, dark = pl(BLK), hole = pl('#050607'); b.light();
  /* side drawing: a = across (front at 41, rear at 862), h = down; returns z and y in mm */
  const Z = a => (451.5 - a) * q, Y = h => (1544 - h) * q - HB;
  const slab = (pts, x, w, m, v = 0) => { const o = b.extrude(b.shape(pts.map(([a, h]) => [-Z(a), Y(h)])), w, m, v); o.geometry.rotateY(Math.PI / 2); o.geometry.translate(x * U, 0, 0); scene.add(o); return o; };
  const curve = (p0, p1, p2, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * p0[j] + 2 * u * t * p1[j] + t * t * p2[j]); });
  const nose = curve([66, 1353], [28, 1358], [50, 1388]), back = curve([838, 1244], [862, 1241], [862, 1266]);
  /* blue deck, black base, and the end caps that slope in towards the bottom */
  slab([...nose.slice(0, -1), [50, 1386], [778, 1388], [800, 1338], [862, 1286], ...back.slice().reverse()], -231.6, 463.2, pl(BLUE)); slab([[778, 1388], [858, 1390], [858, 1290], [800, 1338]], -212.4, 424.8, dark);
  slab([[54, 1388], [100, 1470], ...curve([104, 1478], [122, 1518], [160, 1518]), [860, 1518], [860, 1388]], -212.4, 424.8, dark);
  for (const x of [-231.8, 212]) slab([[770, 1392], [796, 1336], [858, 1280], [865, 1288], [803, 1343], [780, 1396]], x, 19.8, pl('#19191a'));
  const cap = [...nose.map(([a, h]) => [a - 1, h - 1]), [785, 1390], ...curve([785, 1385], [785, 1360], [808, 1338]), [862, 1290], ...back.slice().reverse().map(([a, h]) => [a, h - 1.5])]; for (const x of [-238.1, 231.6]) slab(cap, x, 6.5, pl('#19191a'), .8);
  for (const s of [-1, 1]) {
    const up = [[52, 1385], [200, 1385], [400, 1385], [600, 1385], [785, 1385], [806, 1333], [861, 1284]], lo = [[100, 1470], [160, 1517], [400, 1517], [600, 1517], [705, 1517], [861, 1517], [861, 1500]], v = [], P = ([a, h], x) => [s * x * U, Y(h) * U, Z(a) * U], xi = [212.6, 221.8, 221.8, 221.8, 221.8, 221.8, 221.8];
    for (let i = 0; i < up.length - 1; i++) { const A = P(up[i], 237.4), B = P(up[i + 1], 237.4), C = P(lo[i], xi[i]), E = P(lo[i + 1], xi[i + 1]); for (const t of s > 0 ? [A, C, B, B, C, E] : [A, B, C, B, E, C]) v.push(...t); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); g.computeVertexNormals(); const m = pl('#262627').clone(); m.side = T.DoubleSide; const o = k.mesh(g, m); scene.add(o);
    slab([[52, 1389], [862, 1389], [862, 1296], [862, 1517], [160, 1517], [100, 1470]].filter((_, i) => i != 2), s > 0 ? 211 : -222, 11, dark);
    /* air slots, on the sloping side: rows from the side drawing */
    const tilt = Math.atan((237.4 - 221.8) / (128 * q)), sg = new T.Group(), cy = (1389 + 1517) / 2; sg.position.set(s * 229.6 * U, Y(cy) * U, 0); sg.rotation.z = -s * tilt; scene.add(sg);
    const f = b.panel(sg, s > 0 ? 'rear' : 'front', 821 * q, 128 * q / Math.cos(tilt), q, s * .25, 0, 0), sx = a => s > 0 ? a - 41 : 862 - a, slots = [[269, 610, 1424, 17], [277, 640, 1438, 18], [285, 651, 1453, 18], [386, 664, 1467, 14], [403, 673, 1481, 14], [412, 681, 1495, 14]].flatMap(([a, e, h, n]) => Array.from({ length: n }, (_, i) => [a + (e - a) * i / (n - 1), h]).filter(([x, y]) => !(y > 1445 && y < 1475 && x > 455 && x < 582)));
    f.many(null, slots.map(([a, h]) => [sx(a), h - 1389]), [{ ...S(b.rbox(3.9, 1.5, .1, .7, hole, .02)), flat: 1 }], { z: 0 });
    f.print(Math.min(sx(462), sx(576)), 58, Math.max(sx(462), sx(576)), 86, '#262627', (g, L) => L.t('MIDAS', sx(519), 71, 21, '#c9cbcc'), 14);
  }
  for (const x of [212, 1326]) for (const a of [233, 769]) { const o = b.cyl(14.3, 8.5, pl('#101011'), 12.8); o.geometry.rotateX(Math.PI / 2); o.position.set((x - 769.5) * q * U, Y(1518) * U, Z(a) * U); scene.add(o); }
  /* front base plate with its screws, on the slope */
  const slope = Math.atan(44 / 74), bf = new T.Group(); bf.position.set(0, Y(1433) * U, Z(78) * U); bf.rotation.x = slope; scene.add(bf); const fp = b.panel(bf, 'left', 424.8, 28, q, 0, 0, .3); fp.screws([184, 476.5, 769, 1061.5, 1354].map(x => [x - 117, 18]).concat([[27, 50], [1277, 50]]), 2.7, '#232324');

  /* ---- deck: x and y in drawing units from its rear left corner, along the slope ---- */
  const tl = Math.atan(112 / 797), W = 476.25, D = 822 * q / Math.cos(tl), deck = new T.Group(); deck.position.set(0, Y(1243 + 112 * (845 - 451.5) / 797) * U, 0); deck.rotation.x = tl; scene.add(deck);
  const d = b.panel(deck, 'top', W, D, q, 0, .15, 0), mm = v => v / q, yv = y => (y - 34) / Math.cos(tl), YD = yv(127), YM = yv(230), YS = yv(298), xs = NAMES.map((_, i) => X(i));
  const PAN = [[18.5, 235.5], [240.8, 456.9]].map(p => p.map(mm));
  d.print(22, mm(9), 1441, mm(D - 9), BLUE, (g, L) => {
    for (const [a, e] of PAN) { L.area(a, yv(76), e, yv(177), '#060708', 9); L.area(a, mm(53), e, mm(231), DARK, 9); }
    xs.forEach(x => MARKS.forEach(([n, y, big]) => { const w = big ? 2.6 : 1.6; L.wire([[x - 28, mm(y)], [x - 7, mm(y)]], w, '#d5d9da'); L.wire([[x + 7, mm(y)], [x + 28, mm(y)]], w, '#d5d9da'); L.t(n, x + 40.5, mm(y), n == '∞' ? 9 : 6.6, big ? '#ffb21c' : '#d5d9da'); }));
    L.t('MIDAS', mm(238), mm(247.5), 30, '#ffb400'); for (let i = 0; i < 7; i++) L.wire([[mm(356 + i * 3.8), mm(250)], [mm(358 + i * 3.8), mm(245.5)]], 1.2 + i * .75, '#c9ced4'); L.t('HD96-FB16', mm(420), mm(247.6), 17, '#c9ced4', 'center', 1);
  }, 9);
  /* displays */
  xs.forEach((x, i) => {
    const m = new T.Mesh(new T.PlaneGeometry(24.4 * U, 24.4 * U), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(240, 240, g => {
      g.fillStyle = '#000'; g.fillRect(0, 0, 240, 240); g.fillStyle = COL[i] || '#7c7c7c'; g.fillRect(12, 4, 224, 182); g.fillStyle = '#7ab6f0'; g.fillRect(4, 192, 232, 44); g.fillStyle = '#7dff3c'; g.fillRect(3, 112, 7, 74);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK[i] ? '#0b1a1c' : '#fff'; g.font = '700 66px Barlow,Arial,sans-serif'; g.fillText(NAMES[i], 124, 92, 212); g.font = '600 34px Barlow,Arial,sans-serif'; g.fillText('In ' + (i + 1), 124, 158); g.fillStyle = '#fff'; g.font = '700 36px Barlow,Arial,sans-serif'; g.fillText('INPUTS', 120, 215, 190); }) }));
    m.userData.ink = 1; m.userData.part = 'strip'; d.put(b.box(24.6, 24.6, .7, hole), x, YD, .4); d.put(m, x, YD, .95);
  });
  d.many('strip', xs.map(x => [x, YD]), [{ geo: b.box(24.4, 24.4, .2).geometry, mat: new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), flat: 1 }], { zoom: 4.4, z: 1.1 });
  /* lit keys: a rounded or round face with its word */
  const glow = c => new T.MeshPhongMaterial({ color: lin(c).multiplyScalar(.2), emissive: lin(c).multiplyScalar(.62), specular: '#000' }), base = pl('#101214');
  const mk = c => [{ ...S(b.rbox(16.6, 13, 1.2, 4, base, .3)), flat: 1 }, S(b.rbox(13.2, 9.6, 3.4, 3, glow(c), .9))];
  d.many('mute', xs.slice(0, 2).map(x => [x, YM]), mk('#ff5a72'), { press: 1 }); d.many('mute', xs.slice(2).map(x => [x, YM]), mk('#b9b9c9'), { press: 1 }); d.many('sel', xs.map(x => [x, YS]), [{ ...S(b.cyl(7.5, 1.2, base)), flat: 1 }, S(b.cyl(5.8, 3.4, glow('#27dcff'), 5.2))], { press: 1 });
  const words = (id, y, t, h) => { const g = b.tex(1024, 46, (g, w, e) => { g.fillStyle = '#20303a'; g.font = `600 ${e * .72}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, e / 2); }), geo = b.join(xs.map(x => new T.PlaneGeometry(1024 / 46 * 2.6 * U, 2.6 * U).translate(((x - X(0)) * q) * U, 0, 0))), m = new T.Mesh(geo, new T.MeshBasicMaterial({ map: g, transparent: true, depthWrite: false })); m.userData.ink = 1; m.userData.part = id; d.put(m, X(0), y, h); };
  words('mute', YM, 'MUTE', 3.6); words('sel', YS, 'SEL', 3.6);
  /* faders */
  d.many(null, xs.map(x => [x, mm(167.5)]), [{ ...S(b.rbox(3.2, 113, .2, 1.5, hole, .02)), flat: 1 }], { z: .08 });
  const m = pl('#262628'), pr = [[-12, 1], [-12.6, 8], [-11, 12], [-7, 11.2], [-3.4, 9], [0, 8.4], [3.4, 9], [7, 11.2], [11, 12], [12.6, 8], [12, 1]], o = b.extrude(b.shape(pr), 11, m, .9); o.geometry.translate(0, 0, -5.5 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2);
  d.many('fader', xs.map((x, i) => [x, mm(POS[i])]), [{ geo: o.geometry, mat: m }, { ...S(b.cyl(3.9, .3, pl('#eceff1', 2)), 8.6), flat: 1 }, { ...S(b.box(7.6, .7, .1, pl('#111')), 9), flat: 1 }, S(b.box(1.6, 8, 5, hole))], { zoom: 5, press: 0 });

  /* ---- rear: units of the rear drawing, from its left edge (28) and top (1581) ---- */
  const zr = Z(862), r = b.panel(null, 'right', W, 97.54, qr, 0, 0, zr - .2), A = ([x, y]) => [x - 28, y - 1581];
  k.put(scene, b.box(424.8, 84, 1.6, dark), 0, (Y(1518) + 42.5) * U, (zr + .7) * U);
  r.many(null, Array.from({ length: 46 }, (_, i) => A([78 + 38.18 * i, 1617])), [{ ...S(b.rbox(5.2, 1.8, .15, .85, hole, .02)), flat: 1 }]);
  r.print(100, 60, 1719, 336, BLK, (g, L) => { L.W = '#d6d8d9'; const t = (a, x, y, z) => { const p = A([x, y]); L.t(a, p[0], p[1], z); }; t('AC/POWER', 465, 1689, 13); t('100-240V~50/60Hz 75W', 464, 1709, 8.4); t('USB', 627, 1689, 13); L.usb(627 - 28, 1709 - 1581, 12); t('MIDAS', 937, 1821, 42); const p = A([1166, 1732]), e = A([1652, 1897]); L.line(...p, ...e, 7, 2); }, 10);
  /* recessed bay with switch, mains socket and USB */
  const [bx, by] = A([524.5, 1823]); r.put(b.frame(98.4, 51.8, 1.4, 1.6, 4, pl('#2a2a2b')), bx, by, .1); r.put(b.box(94, 48, .3, pl('#141415')), bx, by, .1);
  r.one(null, ...A([465, 1820]), [S(b.rbox(33.8, 27.2, 1, 1, pl('#2b2b2c'), .2))]); r.one('power', ...A([430, 1820]), [S(b.rbox(12, 24.4, 1.6, .8, pl('#111')), 1), S(b.rbox(9.8, 18.4, 3, .8, pl('#242425'), .7), 2.2), { ...S(b.box(.6, 3.4, .1, pl('#e6e6e4')), 5.25, 0, -4.4), flat: 1 }, { ...S(b.ring(1.7, 1.2, .1, pl('#e6e6e4')), 5.25, 0, 5.8), flat: 1 }], SK);
  r.one('mains', ...A([490, 1820]), [S(b.shapeMesh([[-8, 12], [4, 12], [8, 7.6], [8, -7.6], [4, -12], [-8, -12]], .9, pl('#0a0a0a')), 1), ...[[-1.8, 7], [2, 0], [-1.8, -7]].map(([x, y]) => ({ ...S(b.box(4.6, 1.2, 1.2, metal('#c9cccc', .3)), 2, x, y), flat: 1 }))], SK);
  r.one('usb', ...A([627, 1821]), b.usbB(), SK); r.screws([[382, 1821], [547, 1821], [315, 1809], [735, 1809], [119, 1660], [447, 1660], [773, 1660], [1101, 1660], [1427, 1660], [1755, 1660], [159, 1755], [159, 1872], [1713, 1755], [1713, 1872]].map(A), 2.6, '#2a2a2b');
}
Guide({
  title: 'Midas HD96-FB16', maker: 'Midas', example: 'mute', manual: MAN, sources: SRC, dist: 18, center: [0, 0, 0], floor: -1.17,
  intro: 'Fader bay that adds 16 motorized faders to the HD96 consoles. It connects to the console with one USB cable. Every part is explained from the official guide.',
  views: { front: { n: 'Front', az: -18, el: 38, d: 17.5, t: [0, 0, 0] }, top: { n: 'From above', az: 0, el: 81, d: 18.5, t: [0, 0, 0] }, keys: { n: 'Displays and buttons', az: 0, el: 62, d: 8.5, t: [-2.7, .6, -1.6] }, faders: { n: 'Faders', az: 0, el: 60, d: 9, t: [-2.7, .2, .9] }, rear: { n: 'Rear', az: 180, el: 10, d: 16.5, t: [0, 0, 0] }, side: { n: 'Side', az: 80, el: 8, d: 13.5, t: [0, 0, 0] } },
  start: { n: 'Pick a part', what: 'Drag to turn the fader bay. Tap any button, fader or connector to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, tasks: TASKS, gaps: GAPS, build, modelNote: 'Sizes and positions come from the drawings in the guide. Colors and print come from Midas’ photo.',
});
}
