/* Behringer X32 RACK and X32 CORE: 3D models and the Guide() call. Text is in content.js and screens.js, the CORE display in core.js.
   Scale: 1/42 unit per mm. X32 RACK 483 x 132 x 282 mm (CAD body), X32 CORE 483 x 43.8 x 307 mm (specifications), both without handles.
   RACK front: positions from Behringer's square-on photo, .2415 mm per px of a 2000 px wide picture. RACK rear, sides, top and feet: from the CAD drawing, 4.114 px per mm.
   CORE front and rear: positions from the square-on photos, .2415 mm per px. */
{
const Q = .2415, PANEL = '#6a6262', BLK = '#2f2e2e', BOX = '#454545', CAPC = '#504e4e', row = (n, x0, dx, y) => Array.from({ length: n }, (_, i) => [x0 + dx * i, y]);
const GRN = '#39f08c', AMB = '#ffab3a', RED = '#ff4a3a', DIM = '#3d3c3c';
function build(k, id) {
  const U = 1 / 42, b = BehringerParts(k, U), { S, pl, metal, T, FONT } = b, scene = k.scene; b.light();
  const SK = { zoom: 4.6 }, clear = (w, h) => ({ geo: b.box(w, h, .3).geometry, mat: new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), flat: 1 });
  const lift = (ls, z, x = 0, y = 0) => { ls.forEach(l => l.geo.translate(x * U, y * U, z * U)); return ls; };
  /* A lit window: x0..y1 in picture units. draw(L, st): L.t text, L.led light. */
  const pane = (p, part, x0, y0, x1, y1, z, draw, zoom = 3.6) => {
    const s = 6, sc = k.screen((x1 - x0) * p.q * U, (y1 - y0) * p.q * U, Math.min(1400, (x1 - x0) * s), (g, W, H, st) => {
      const e = W / (x1 - x0), X = x => (x - x0) * e, Y = y => (y - y0) * e; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0b0b0c'; g.fillRect(0, 0, W, H);
      draw({ g, X, Y, e, t: (a, x, y, c, z, al = 'center') => { g.font = `600 ${z * 1.32 * e}px ${FONT}`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(a, X(x), Y(y)); }, led: (x, y, c, w = 13, h = 4.4) => { g.save(); if (c != DIM) { g.shadowColor = c; g.shadowBlur = 5 * e; } g.fillStyle = c; g.beginPath(); const r = h / 2 * e, a = X(x - w / 2), d = X(x + w / 2), q = Y(y); g.moveTo(a + r, q - r); g.arc(d - r, q, r, -Math.PI / 2, Math.PI / 2); g.arc(a + r, q, r, Math.PI / 2, Math.PI * 1.5); g.fill(); g.restore(); } }, st || {});
    }); sc.userData.part = part; p.put(sc, (x0 + x1) / 2, (y0 + y1) / 2, z); if (part) p.many(part, [[(x0 + x1) / 2, (y0 + y1) / 2]], [clear((x1 - x0) * p.q, (y1 - y0) * p.q)], { zoom, z: z + .15 }); return sc;
  };
  const knob = (p, part, x, y, r, h, mark, o = {}) => p.one(part, x, y, mark == null ? b.cap(r, r * .86, h, null, CAPC) : b.turned(b.cap(r, r * .86, h, '#f4f4f2', CAPC), mark), { turn: 1, ...o });
  const dots = (L, x, y, r) => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .5236; L.dot(x + Math.sin(a) * r, y - Math.cos(a) * r, 2.7); } for (const s of [-1, 1]) { const a = Math.PI - s * .5236; L.wire([[x + Math.sin(a) * (r - 3), y - Math.cos(a) * (r - 3)], [x + Math.sin(a) * (r + 5), y - Math.cos(a) * (r + 5)]], 2.4); } };
  const mic = (L, x, y, s = 1) => { const g = L.g; g.save(); g.translate(L.X(x), L.Y(y)); g.scale(L.s * s, L.s * s); g.rotate(-.42); g.strokeStyle = g.fillStyle = L.W; g.lineWidth = 1.6; g.beginPath(); g.arc(0, -10, 4.8, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-3.8, -6); g.lineTo(3.8, -6); g.lineTo(2.6, 13); g.lineTo(-2.6, 13); g.fill(); g.restore(); };
  const phonesIcon = (L, x, y, s = 1) => { const g = L.g; g.save(); g.translate(L.X(x), L.Y(y)); g.scale(L.s * s, L.s * s); g.strokeStyle = g.fillStyle = L.W; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 11.5, Math.PI * .92, Math.PI * 2.08); g.stroke(); for (const q of [-1, 1]) { g.fillRect(q * 9.4 - 2.6, 1, 5.2, 12); g.fillRect(q * 12.6 - 1.2, 2.5, 2.4, 9); } g.restore(); };
  const onoff = (L, x, y) => { L.t('ON /', x - 11, y, 7.6); L.t('OFF', x + 40, y, 7.6); for (const [q, h] of [[x - 38, 4], [x + 14, 9]]) { L.area(q - 6.5, y + 4 - h, q + 6.5, y + 3, L.W, 1); L.area(q - 9.5, y + 3, q + 9.5, y + 5, L.W, 0); } };
  const usbA = () => [S(b.rbox(17, 9.6, .8, 1.6, metal('#c8c7c2', .35), .3)), ...lift(b.usbA(2), .85)];
  const jack = () => [S(b.ring(8.1, 6.2, 2.4, metal('#d4cfc6', .22))), S(b.ring(6.2, 4.6, 1.6, metal('#7c7974', .3))), S(b.ring(4.6, 3.3, 4.2, metal('#b9b5ae', .22))), S(b.cyl(3.4, .4, pl('#000')))];
  const power = (p, x, y, w, h) => p.one('power', x, y, [S(b.rbox(w, h, 1.4, 1.8, pl('#3a3939'), .4)), S(b.box(w - 3.6, h - 6.4, .2, pl('#161515')), 1.4), S(b.rbox(14.8, 15.2, 3.4, .9, pl('#4a4848'), .5), 1.5)], { press: 1, zoom: 4.4 });
  const iecCard = {};
  /* one rack ear with two slots, a curved inner edge and the lip along it; side flange behind */
  const ears = (H, W, zf, slots, sw, sh, flange, col) => { for (const s of [-1, 1]) {
    const w = (483 - W) / 2, sh0 = new T.Shape, x0 = -s * (w / 2) * U, x1 = s * (w / 2) * U, y = H / 2 * U, r = 2.4 * U; // x1 = outer edge
    sh0.moveTo(x0, -y); sh0.lineTo(x1 - s * r, -y); sh0.quadraticCurveTo(x1, -y, x1, -y + r); sh0.lineTo(x1, y - r); sh0.quadraticCurveTo(x1, y, x1 - s * r, y); sh0.lineTo(x0, y); sh0.quadraticCurveTo(x0 + s * 1.9 * U, 0, x0, -y);
    slots.forEach(q => sh0.holes.push(b.slot(s * (w / 2 - 8.45), H / 2 - q, sw, sh))); const m = b.extrude(sh0, 3, metal(col, .42, .75), .4); k.put(scene, m, s * (W / 2 + w / 2) * U, 0, (zf - 3) * U);
    const lip = b.shapeMesh([[-1.4, -H / 2 + 2], [1.4, -H / 2 + 2], [1.4 + s * 1.6, 0], [1.4, H / 2 - 2], [-1.4, H / 2 - 2], [-1.4 + s * 1.6, 0]], 1, metal(col, .3, .75)); k.put(scene, lip, s * (W / 2 + 4) * U, 0, zf * U);
    if (flange) k.put(scene, b.box(6, H, flange - 3, metal('#6f6c67', .5, .6)), s * (W / 2 + 3) * U, 0, (zf - 3 - (flange - 3) / 2) * U);
  } };
  const handles = (H, zf, cx, t, r, h) => { for (const s of [-1, 1]) scene.add(b.bar([[s * cx, t, zf - 2], [s * cx, t, zf + h], [s * cx, -t, zf + h], [s * cx, -t, zf - 2]], r, metal('#c9c6bf', .2), 9)); };
  id == 'core' ? core() : rack();

  function rack() {
    const H = 132, W = 430, D = 282, zf = D / 2, F = 27, HZ = 4;
    /* brown front section and black cover behind it */
    k.put(scene, b.rbox(W, H, F, 1.4, pl(PANEL), 1.2), 0, 0, (zf - F) * U); k.put(scene, b.rbox(W - .8, H - .8, D - F, .8, pl(BOX), .4), 0, 0, -zf * U);
    ears(H, W, zf - 2, [37.7, 94.6], 10.4, 7.2, 59, '#8b8781'); handles(H, zf, 209.7, 55.1, 3.1, 23);
    for (const s of [-1, 1]) { const G = a => s > 0 ? a : D - a, side = b.panel(null, s > 0 ? 'rear' : 'front', D, H, 1, s * (W / 2 + .05), 0, 0), fl = b.panel(null, s > 0 ? 'rear' : 'front', D, H, 1, s * (W / 2 + 6.05), 0, 0);
      fl.screws([[16, 28], [54, 28], [16, 103], [54, 103]].map(([x, y]) => [G(x), y])); for (let r = 0; r < 6; r++) for (let i = 0; i < 5; i++) side.put(b.box(31.2, 3, .2, pl('#060606')), G(70.6 + 35 * i + 15.6), 11.5 + 12 * r, 0); }
    const top = b.panel(null, 'top', W, D, 1, 0, H / 2 - .7, 0); top.screws([[15.6, 6], [215, 6], [414, 6], [15.6, D - 30], [215, D - 30], [414, D - 30]]);
    for (const x of [-1, 1]) for (const z of [55.6, 263]) { const f = new T.Mesh(new T.CylinderGeometry(9.9 * U, 7.6 * U, 5.6 * U, 4, 1).rotateY(Math.PI / 4).toNonIndexed(), pl('#161616')); f.geometry.computeVertexNormals(); f.castShadow = true; k.put(scene, f, x * (W / 2 - 26.5) * U, (-H / 2 - 2.8) * U, (zf - z) * U); }

    /* ---- front ---- */
    const p = b.panel(null, 'left', 483, H, Q, 0, 0, zf), Y = y => y - 2, d = b.panel(null, 'left', 483, H, Q, 0, 0, zf + HZ), key = c => b.key(12.4, 9.9, c, 3);
    p.print(118, 16, 1882, 532, PANEL, (g, L) => {
      for (const [a, c, e, f] of [[163, 286, 320, 524], [382, 34, 561, 524], [1440, 34, 1618, 272], [1440, 286, 1618, 524], [1680, 34, 1838, 321]]) L.area(a, Y(c), e, Y(f), BLK, 9);
      L.area(412, Y(45), 531, Y(250), '#161616', 8); L.t('BEHRINGER', 263, Y(152), 15); L.t('X32 RACK', 270, Y(213), 19, L.W, 'center', 1); L.t('POWERED BY MIDAS', 296, Y(235), 7, '#9b9592');
      L.t('USB', 241, Y(302), 10.4); L.t('DATA / AUDIO', 241, Y(424), 10.4); L.usb(241, Y(491), 14); L.t('PUSH', 417, Y(226), 7.6, L.W, 'left'); L.wire([[471.5, Y(283)], [471.5, Y(366)]], 3, '#8f8c8a'); L.t('SOLO', 419, Y(303), 10.4); L.t('MUTE', 524, Y(303), 10.4);
      for (const [n, x] of [['CHANNEL LEVEL', 471], ['MAIN LR LEVEL', 1529]]) { L.t(n, x, Y(379), 10.4); [['-50', -50, 500], ['-40', -64, 479], ['-30', -68, 455], ['-24', -64, 432], ['-18', -49, 411], ['-12', -29, 397], ['-9', -2, 392], ['-6', 21, 397], ['-3', 45, 411], ['0', 58, 432], ['+3', 66, 455], ['+6', 62, 479], ['+10', 50, 500]].forEach(([a, q, y]) => L.t(a, x + q, Y(y), 7.6, '#8f8c8a')); }
      L.t('TALK LEVEL', 1529, Y(57.5), 10.4); L.t('MONITOR LEVEL', 1759, Y(57.5), 10.4); for (const x of [1529, 1759]) { dots(L, x, Y(118), 40); L.t('MIN', x - 28.5, Y(165), 7.8); L.t('MAX', x + 28, Y(165), 7.8); } mic(L, 1529, Y(187)); phonesIcon(L, 1759, Y(187)); L.t('CLEAR SOLO', 1529, Y(303), 10.4); L.t('POWER', 1759, Y(390), 10.4); onoff(L, 1757, Y(521));
    });
    p.one('usbbtn', 241, Y(339), key('#4f9a78'), { press: 1 }); p.lit('usbbtn', 241, Y(339), '#5cf2ae', 10.8, 8.3, 3.2); p.one('usb', 241, Y(455), usbA(), SK);
    pane(p, 'chnum', 424, Y(54), 520, Y(102), .35, L => b.seg7(L.g, ' 2', L.X(445), L.Y(Y(61)), 17 * L.e, 29 * L.e, '#ff8a1f', '#1d1512'));
    pane(p, 'chtype', 424, Y(107), 479, Y(217), .35, L => ['IN', 'AUX/FX', 'BUS', 'DCA', 'MAIN', 'MATRIX'].forEach((a, i) => { const y = Y([116, 134, 152, 171, 190, 208][i]); L.led(432, y, i ? DIM : GRN); L.t(a, 443, y, '#e6e6e4', 7.4, 'left'); }));
    pane(p, 'chmeter', 479.4, Y(107), 522, Y(217), .35, L => ['CLIP', '-3', '-6', '-9', '-12', '-18', '-30', 'SIG'].forEach((a, i) => { const y = Y(116 + 13.15 * i); L.led(511, y, DIM); L.t(a, 500, y, '#e6e6e4', 7.4, 'right'); }));
    knob(p, 'chsel', 472, Y(253), 7.5, 15); p.one('solo', 419, Y(339), key('#a19a4e'), { press: 1 }); p.lit('solo', 419, Y(339), '#fbf77a', 10.8, 8.3, 3.2); p.one('mute', 524, Y(339), key('#8a8a8c'), { press: 1 });
    p.one('chlevel', 471, Y(455), [...b.collar(12.8, [6, 7, 8, 9]), ...lift(b.cap(6.8, 5.8, 15, null, CAPC), 1.7)], { turn: 1 }); p.one('mainlevel', 1529, Y(455), [...b.collar(12.8, [0, 1, 2, 3, 4]), ...lift(b.cap(6.8, 5.8, 15, null, CAPC), 1.7)], { turn: 1 });
    knob(p, 'talklevel', 1529, Y(118), 7.5, 15, .5); knob(p, 'monlevel', 1759, Y(118), 7.5, 15, -1.08); p.one('talk', 1529, Y(233), key('#8a8a8c'), { press: 1 }); p.one('clearsolo', 1529, Y(340), key('#a19a4e'), { press: 1 }); p.lit('clearsolo', 1529, Y(340), '#fbf77a', 10.8, 8.3, 3.2);
    p.one('phones', 1759, Y(279), jack(), SK); power(p, 1759, Y(456), 19.8, 26.6);

    /* display housing */
    k.put(p.f, b.rbox(841 * Q, 473 * Q, HZ, 8.4, pl('#454343'), 1.6), ...p.P(1000.5, Y(279.5)), 0);
    const glass = b.rbox(145.4, 71.2, .7, 1.8, pl('#0b0b0c'), .15); d.put(glass, 1000, Y(243.5), .05); d.put(b.frame(147, 72.8, .5, .9, 2.4, pl('#232222')), 1000, Y(243.5), 0);
    const lcd = k.screen(441 * Q * U, 264 * Q * U, 1280, (g, w, h, st) => { g.setTransform(w / 1000, 0, 0, h / 600, 0, 0); lcdScreen(g, st, 'rack'); g.setTransform(1, 0, 0, 1, 0, 0); }); lcd.userData.part = 'screen'; d.put(lcd, 945, Y(242), 1); d.one('screen', 945, Y(242), [clear(441 * Q, 264 * Q)], { zoom: 5.2, z: 1.1 });
    pane(d, 'mainmeter', 1204, Y(110), 1294, Y(381), 1, L => { const lab = ['CLIP', '-2', '-4', '6', '8', '-10', '-12', '-15', '-18', '-21', '-24', '-27', '-30', '-33', '-36', '-39', '-42', '-45']; lab.forEach((a, i) => { const y = Y(120.5 + 13.15 * i); L.t(a, 1261.5, y, '#f2f2f0', 7.6); [[1216, 3], [1245, 5], [1279, 3]].forEach(([x, n]) => { if (i >= n) L.led(x, y, i < 10 ? AMB : GRN); }); }); L.t('M/C', 1216, Y(357), '#f2f2f0', 7.2); L.t('SOLO', 1216, Y(367), '#f2f2f0', 7.2); L.t('L', 1245, Y(357), '#f2f2f0', 7.2); L.t('R', 1279, Y(357), '#f2f2f0', 7.2); }, 4.4);
    [['home', 'HOME'], ['meters', 'METERS'], ['routing', 'ROUTING'], ['library', 'LIBRARY'], ['effects', 'EFFECTS'], ['setup', 'SETUP'], ['monitor', 'MONITOR'], ['scenes', 'SCENES'], ['mute', 'MUTE GRP'], ['utility', 'UTILITY']].forEach(([a, w], i) => { const x = i < 5 ? 648.7 : 1352, y = Y([138.7, 191, 244, 296.5, 349][i % 5]);
      d.one('k-' + a, x, y, [{ ...S(b.rbox(19, 9.8, .6, 2.6, pl('#161515'), .15)), flat: 1 }, { ...S(b.rbox(17, 7.9, 2, 2, pl('#333131'), .6)), flat: 1 }], { press: 1, zoom: 4.4 }); const t = k.screen(15 * U, 4.6 * U, 260, (g, W2, H2, st) => { const on = SCREENS[st.s || 0].key == w; g.fillStyle = '#333131'; g.fillRect(0, 0, W2, H2); g.fillStyle = on ? '#3dff86' : '#d9dbe4'; g.font = `600 ${H2 * .78}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(w, W2 / 2, H2 / 2 + 2, W2 - 8); }); t.userData.part = 'k-' + a; d.put(t, x, y, 2.75); });
    d.many('encoder', [682, 787, 892.5, 998, 1103, 1208.6].map(x => [x, Y(455.5)]), b.cap(7.6, 6.4, 15, null, CAPC), { turn: 1 });
    [[774, 398, 737, 432], [863, 398, 838, 446], [945, 398, 945, 452], [1028, 398, 1052, 446], [1118, 398, 1154, 432]].forEach(([x, y, X, Z]) => { const m = b.box(1, Math.hypot(X - x, Z - y) * Q, .12, pl('#151414')); m.rotation.z = Math.atan2(X - x, Z - y); d.put(m, (x + X) / 2, Y((y + Z) / 2), 0); });
    /* page and layer pad */
    d.put(b.rbox(29.8, 21, 1, 4.4, pl('#0f0e0e'), .3), 1328, Y(442), .2); d.put(b.box(9.4, 2.8, 1.8, pl('#6c6a6a')), 1328, Y(441.5), .9); const pad = pl('#353333'), wh = new T.MeshBasicMaterial({ color: b.lin('#e2e2f0'), toneMapped: false });
    const tri = (x, y, a) => { const m = b.shapeMesh([[0, 1.5], [1.4, -1.1], [-1.4, -1.1]], .08, wh), g = m.geometry; g.rotateZ(a); g.translate(x * U, y * U, 2.62 * U); return { geo: g, mat: wh, ink: 1 }; }, key4 = pts => S(b.shapeMesh(pts, 2, pad), .6);
    d.one('pagekeys', 1328, Y(442), [key4([[-13.9, 5], [-10.4, 9.3], [-7.6, 9.3], [-5.2, 1.6], [-5.2, -1.6], [-7.6, -9.3], [-10.4, -9.3], [-13.9, -5]]), key4([[13.9, 5], [13.9, -5], [10.4, -9.3], [7.6, -9.3], [5.2, -1.6], [5.2, 1.6], [7.6, 9.3], [10.4, 9.3]]), tri(-9.8, 0, Math.PI / 2), tri(9.8, 0, -Math.PI / 2)], { press: 1, zoom: 4 });
    d.one('layerkeys', 1328, Y(442), [key4([[-7, 9.3], [7, 9.3], [4.7, 1.9], [-4.7, 1.9]]), tri(0, 5.3, 0)], { press: 1, zoom: 4 }); d.one('layerkeys', 1328, Y(442), [key4([[-4.7, -1.9], [4.7, -1.9], [7, -9.3], [-7, -9.3]]), tri(0, -5.4, Math.PI)], { press: 1, zoom: 4 });

    /* ---- rear, in CAD units: x from 12, y from 30 ---- */
    const r = b.panel(null, 'right', 483, H, 1 / 4.114, 0, 0, -zf), x = v => v - 12, y = v => v - 30, o8 = i => 192 + 107.3 * i, i8 = i => 1069 + 107.2 * i, aux = [420, 629, 708, 786, 864, 943], ox = Array.from({ length: 8 }, (_, i) => [x(o8(i)), y(306)]), ix = [146, 306].flatMap(v => Array.from({ length: 8 }, (_, i) => [x(i8(i)), y(v)]));
    r.print(x(124), y(38), x(1888), y(567), BOX, (g, L) => {
      const F = (a, c, e, f) => L.line(x(a), y(c), x(e), y(f), 7, 2), t = (a, u, v, z, c, al) => L.t(a, x(u), y(v), z, c, al), tag = (n, u, v, full, w = 15) => { full ? L.area(x(u - w / 2), y(v - 8), x(u + w / 2), y(v + 8), L.W, 3) : L.line(x(u - w / 2), y(v - 8), x(u + w / 2), y(v + 8), 3, 1.4); t(n, u, v + .5, 8.4, full ? '#161616' : L.W); };
      F(135, 51, 352, 223); F(360, 51, 999, 223); L.wire([[x(380), y(142)], [x(999), y(142)]], 2); L.area(x(361), y(143), x(380), y(222), L.W, 4); L.wire([[x(380), y(52)], [x(380), y(142)]], 2); L.rot('AUX IN', x(370.5), y(97), 8.4, L.W, -Math.PI / 2); L.rot('AUX OUT', x(370.5), y(183), 8.4, '#161616', -Math.PI / 2);
      t('TALKBACK', 192, 63, 8.8); t('MONITOR', 300, 63, 8.8); t('L', 258, 103, 8.8); t('R', 258, 183, 8.8); t('BAL / UNBAL', 299, 145, 6); t('MIC', 193, 214, 8.8);
      [458, 495.5, 554, 668, 746, 825.6, 903.6, 981.6].forEach((u, i) => { const n = [6, 6, 5, 5, 4, 3, 2, 1][i]; tag(n, u, 63, 0); tag(n, u, 212, 1); }); for (const v of [116, 174]) { t('R', 460, v, 8); t('L', 588, v, 8); L.wire([[x(514), y(v)], [x(535), y(v)]], 1.6); }
      F(135, 235, 999, 384); F(1009, 51, 1876, 384); for (let i = 0; i < 8; i++) { tag('OUT ' + (8 - i), o8(i), 373, 1, 84); tag('IN ' + (8 - i), i8(i), 63, 0, 76); tag('IN ' + (16 - i), i8(i), 373, 0, 76); L.dot(x(i8(i) - 47), y(187), 5, '#0a0a0a'); L.dot(x(i8(i) - 47), y(347), 5, '#0a0a0a'); } t('(MAIN RIGHT)', 192, 245, 6.2); t('(MAIN LEFT)', 299, 245, 6.2);
      t('AC INPUT', 206, 400, 9); t('EXPANSION SLOT', 624, 402, 10.4);
      for (const [a, e, n] of [[978, 1060, 'REMOTE'], [1066, 1263, 'MIDI'], [1269, 1354, 'ULTRANET'], [1360, 1598, 'B — AES50 — A']]) { F(a, 394, e, 549); L.area(x(a), y(531), x(e), y(550), L.W, 5); t(n, (a + e) / 2, 541, 9, '#161616'); } t('ETHERNET', 1019, 411, 7.4); t('IN', 1106, 413, 8.4); t('OUT', 1221, 413, 8.4); t('PERSONAL\nMONITORING', 1312, 406, 6.8); L.dot(x(1164), y(502), 2.6, '#0a0a0a'); t('BEHRINGER', 1733, 470, 19);
    });
    r.one('talkin', x(192), y(145), b.xlrF({ latch: 0 }), SK); r.many('monout', [[x(300), y(106)], [x(300), y(184)]], b.trs(), SK); r.many('aux', aux.flatMap(u => [[x(u), y(106)], [x(u), y(184)]]), b.trs(), SK); r.many('aux', [[x(496), y(116)], [x(496), y(174)]], b.rca('#c8372d'), SK); r.many('aux', [[x(553), y(116)], [x(553), y(174)]], b.rca('#e6e6e2'), SK);
    r.many('xlrout', ox, b.xlrM(), SK); r.many('xlrin', ix, b.xlrF(), SK); r.screws([...[...ox, ...ix].flatMap(([a, c]) => [[a - 42, c - 41], [a + 40, c + 41]]), [x(152), y(96)], [x(231), y(195)], [x(525), y(146)]]);
    r.one('mains', x(209), y(489), [S(b.rbox(30.6, 33.3, 2, 2, pl('#1a1a1a'), .4)), ...lift(b.iec(), 2, 0, 5), S(b.rbox(25, 8.6, .8, .8, pl('#262626'), .2), 2, 0, -11)], SK);
    /* USB card: outer plate, inner card with header, screws, light and socket */
    r.one('slot', x(624), y(480), [S(b.rbox(165.3, 30.4, 1, 2.8, pl('#262626'), .3))], { zoom: 6 }); const c = b.panel(null, 'right', 483, H, 1 / 4.114, 0, 0, -zf - 1.12); const cp = c.print(x(326), y(419), x(920), y(532), '#262626', (g, L) => { L.line(x(328), y(421), x(918), y(530), 6, 2.4); L.area(x(328), y(421), x(918), y(443), L.W, 5); L.t('32-CHANNEL USB AUDIO INTERFACE', x(623), y(432.5), 10.5, '#161616'); L.t('USB 2.0', x(571), y(455), 7.6); L.t('X-USB', x(470), y(482), 17, L.W, 'center', 1); }); cp.userData.part = 'slot';
    c.one('slot', x(571), y(496), b.usbB(), SK); c.screws([[x(305), y(480)], [x(943), y(480)]], 3.4); c.screws([[x(358), y(506)], [x(624), y(506)], [x(890), y(506)]], 2.6); c.many('slot', [[x(376), y(480)], [x(870), y(480)]], [S(b.cyl(3, 2.4, metal('#d9d9d6', .4), 2.4))], SK); c.led('slot', [[x(531), y(508)]], '#7a2a26', 0, 1.5);
    r.one('ethernet', x(1019), y(490), b.rj45(), SK); r.many('midi', [[x(1106), y(476)], [x(1221), y(476)]], b.din5(), SK); r.one('ultranet', x(1312), y(490), b.rj45(), SK); r.many('aes50', [[x(1425), y(466)], [x(1533), y(466)]], b.ether(), SK); r.screws([1425, 1533].flatMap(u => [[x(u - 41), y(425)], [x(u + 41), y(507)]]));
  }

  function core() {
    const H = 43.8, W = 430, D = 307, zf = D / 2;
    k.put(scene, b.rbox(W, H, D, 1, pl('#4d4c4c'), .7), 0, 0, -zf * U); ears(H, W, zf - 1.5, [5.3, 38], 9.7, 6.8, 0, '#b3b1ac'); handles(H, zf, 210.6, 13, 2.7, 23);
    const p = b.panel(null, 'left', 483, H, Q, 0, 0, zf), sub = '#544f4e', key = (c, w = 6.6) => b.key(w, w, c, 2.6);
    p.print(118, 6, 1882, 176, '#4d4c4c', (g, L) => {
      L.area(152, 18, 270, 165, sub, 7); L.area(738, 20, 1520, 165, sub, 7); L.t('SCENE/SETUP', 211, 29, 9); L.t('DATA/AUDIO', 211, 97, 9); L.usb(257, 125, 13, L.W, -Math.PI / 2); L.t('SELECT', 556, 44, 8.8); L.t('BEHRINGER', 667, 83, 13); L.t('TALKBACK', 668, 157, 9); mic(L, 706, 126, .85);
      for (const [n, u, v] of [['1', 755, 814], ['2', 897, 960]]) { L.t(n, u, 33, 10.5); [-50, -40, -30, -24, -18, -12, -9, -6, -3, 0, '+3', '+6', '+10'].forEach((a, i) => { const q = (i - 6) * .393; L.t(a, v + Math.sin(q) * 64, 90 - Math.cos(q) * 61, 6.6, '#8f8b89'); }); }
      for (const [n, a, y] of [[3, 1038, 35], [4, 1038, 104], [5, 1281, 35], [6, 1281, 104]]) { L.area(a, y, a + 226, y + 43, '#7f8d82', 11); L.area(a + 1.5, y + 1.5, a + 45, y + 41.5, sub, 10); L.t(n, a + 23, y + 22, 10.5); }
      L.t('X32 CORE', 1650, 30, 15, L.W, 'center', 1); L.t('POWERED BY MIDAS', 1660, 46, 6.6, '#9b9896'); dots(L, 1586, 92, 40); L.t('MIN', 1556, 140, 7.6); L.t('MAX', 1613, 140, 7.6); L.t('PHONES LEVEL', 1585, 157, 9); phonesIcon(L, 1691, 148, .9); L.t('POWER', 1798, 23, 9); onoff(L, 1797, 158);
    });
    p.one('scenebtn', 212, 57, key('#4a8a5c', 7), { press: 1 }); const sl = p.lit('scenebtn', 212, 57, '#52ff7e', 5.8, 5.8, 2.8); sl.visible = false; k.screens.push(st => sl.visible = !!st.core && ['scene', 'setup'].includes(st.core.mode)); p.one('usb', 212, 126, usbA(), SK);
    /* display window */
    p.put(b.rbox(56.5, 30.2, .8, 2.2, pl('#0b0b0c'), .2), 394, 90.5, 0); const wt = '#eeeeec';
    pane(p, 'chmeter', 290, 34, 342, 147, .95, L => ['CLIP', '-3', '-6', '-9', '-12', '-18', '-30', 'SIG'].forEach((a, i) => { const y = [44, 57, 71, 84, 98, 111, 124, 138][i]; L.led(330, y, i < 2 ? DIM : i < 6 ? AMB : GRN); L.t(a, 315, y, wt, 7.4, 'right'); }));
    const sc = k.screen(86 * Q * U, 64 * Q * U, 516, (g, w, h, st) => coreScreen(g, w, h, st.core || coreStart())); sc.userData.part = 'lcd'; p.put(sc, 394, 70, .97); p.one('lcd', 394, 70, [clear(86 * Q, 64 * Q)], { zoom: 3.6, z: 1.1 });
    pane(p, 'netled', 343, 105, 447, 147, .95, L => { L.t('AES50 NETWORK LINK', 394, 113, wt, 7.4); L.t('A - PORT - B', 394, 126, wt, 7.4); L.led(370, 138, GRN); L.led(418, 138, GRN); });
    pane(p, 'chtype', 448, 34, 503, 147, .95, (L, st) => ['IN', 'AUX', 'BUS', 'MTX', 'DCA'].forEach((a, i) => { const y = 44 + 13.4 * i; L.led(458, y, i == 2 && (!st.core || st.core.mode == 'channel') ? AMB : DIM); L.t(a, 472, y, wt, 7.4, 'left'); }));
    knob(p, 'select', 557, 89, 7.7, 15); p.one('talk', 668, 124, key('#a3a3a2', 7), { press: 1 });
    [[814, [6, 7, 8, 9]], [960, [6, 7, 8, 9, 10, 11, 12]]].forEach(([x, lit]) => p.one('userknob', x, 90, [...b.collar(12, lit, '#ffb84a', '#5a231c'), ...lift(b.cap(6, 5, 15, null, '#2c2b2b'), 1.7)], { turn: 1 }));
    p.many('userbtn', [[1110, 57], [1110, 126]], key('#a5742c', 7), { press: 1 }); for (const y of [57, 126]) p.lit('userbtn', 1110, y, '#ffb22e', 5.8, 5.8, 2.8); p.many('userbtn', [[1352, 57], [1352, 126]], key('#a3a3a2', 7), { press: 1 });
    knob(p, 'monlevel', 1586, 92, 7.7, 15, 1.03); p.one('phones', 1690, 92, jack(), SK); power(p, 1798, 91.5, 19.8, 26.8);

    /* ---- rear, from the rear photo ---- */
    const r = b.panel(null, 'right', 483, H, Q, 0, 0, -zf);
    r.print(112, 4, 1888, 178, '#4d4c4c', (g, L) => {
      L.t('AC INPUT', 182, 21, 9.6); L.t('EXPANSION SLOT', 609, 21, 9.6); L.t('100-240V~ 50/60Hz 40W', 182, 159, 5.8);
      for (const [a, e, n] of [[972, 1055, 'REMOTE'], [1060, 1264, 'MIDI'], [1270, 1358, 'ULTRANET'], [1363, 1607, 'AES50'], [1611, 1893, 'MONITOR / TALKBACK']]) { const E = Math.min(e, 1886); L.line(a, 15, E, 165, 7, 2.4); L.area(a, 15, E, 40, '#b9bcbc', 6); L.t(n, (a + e) / 2, 28, 9.4, '#161616'); }
      L.t('ETHERNET', 1013, 50, 7.8); L.t('IN', 1103, 50, 7.8); L.t('OUT', 1220, 50, 7.8); L.dot(1162, 122, 3, '#0c0c0c'); L.t('PERSONAL\nMONITORING', 1313, 49, 7); L.t('B', 1429, 151, 8); L.t('A', 1539, 151, 8); L.t('MONITORING\nOUTPUT', 1681, 49, 7.8); L.t('BAL / UNBAL', 1681, 81, 6); L.t('BAL / UNBAL', 1786, 81, 6); L.t('TALKBACK\nINPUT', 1822, 49, 7.8); L.wire([[1751, 44], [1751, 158]], 2.2); L.t('R', 1646, 151, 8); L.t('L', 1716, 151, 8); L.t('MIC', 1786, 151, 8); L.t('TRIM', 1857, 151, 8);
    });
    r.one('mains', 182, 97.5, [S(b.rbox(31, 24, 2, .8, pl('#1a1a1a'), .4)), ...lift(b.iec(), 2)], SK); r.one('slot', 609, 100.5, [S(b.rbox(167.6, 31.2, 1, 2.8, pl('#474646'), .3))], { zoom: 6 }); const c = b.panel(null, 'right', 483, H, Q, 0, 0, -zf - 1.12);
    c.print(305, 40, 913, 159, '#474646', (g, L) => { L.line(307, 42, 911, 157, 7, 2.6); L.area(307, 42, 911, 67, '#b9bcbc', 6); L.t('32-CHANNEL USB AUDIO INTERFACE', 609, 55, 10.5, '#161616'); L.t('USB 2.0', 717, 77, 7.8); L.t('X-USB', 525, 103, 18, L.W, 'center', 1); }).userData.part = 'slot';
    c.one('slot', 717, 116, b.usbB(), SK); c.many('slot', [[355, 100], [862, 100]], [S(b.cyl(3, 2.4, metal('#e4e4e0', .4), 2.4))], SK); c.screws([[282, 98], [935, 98]], 3.4); c.screws([[335, 125], [609, 125], [882, 125]], 2.6); c.led('slot', [[645, 128]], '#ff3b30', 1, 1.4);
    r.one('ethernet', 1014, 111, b.rj45(), SK); r.many('midi', [[1103, 96], [1220, 96]], b.din5(), SK); r.one('ultranet', 1313, 111, b.rj45(), SK); r.many('aes50', [[1429, 86], [1539, 86]], b.ether(), SK); r.screws([1429, 1539].flatMap(u => [[u - 42, 44], [u + 42, 128]])); r.many('monout', [[1646, 112], [1716, 112]], b.trs({ r: 6.4, r2: 5.4 }), SK); r.one('talkin', 1786, 112, b.trs({ r: 6.4, r2: 5.4 }), SK); knob(r, 'trim', 1857, 112, 6.8, 11, 2.2, SK);
  }
}
const V = (d, near) => ({ front: { n: 'Front', az: -20, el: 18, d, t: [0, 0, 0] }, square: { n: 'Straight on', az: 0, el: 0, d: d - 1.5, t: [0, 0, 2] }, screen: { n: 'Display', az: 0, el: 6, d: near[0], t: [near[1], 0, 3] }, rear: { n: 'Rear', az: 180, el: 7, d: d - 1, t: [0, 0, 0] }, side: { n: 'Side', az: 58, el: 18, d: d + 1, t: [0, 0, 0] } });
Guide({
  title: 'Behringer X32 Rack', maker: 'Behringer', example: 'talkback', manual: MAN.rack, sources: SRC.rack, dist: 19, center: [0, 0, 0], floor: -1.71, views: V(19, [9, 0]),
  intro: 'The X32 mixer as a 3-unit rack model, with 16 microphone inputs and a color display. Every part is explained from the manual.',
  start: { n: 'Pick a part', what: 'Drag to turn the mixer. Tap any knob, button, light or connector to read what it does.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  modelNote: 'Shape and sizes come from Behringer’s CAD drawing, the front from Behringer’s photo. No source gives the height of the knobs and of the display frame, so those are read from the photos.',
  models: [
    { id: 'rack', n: 'X32 Rack', over: {} },
    { id: 'core', n: 'X32 Core', over: { title: 'Behringer X32 Core', manual: MAN.core, sources: SRC.core, floor: -.53, views: V(18.5, [7.5, -3.3]), example: 'scene', intro: 'The X32 mixer in one rack unit. You mix with an app or computer, and microphones come in through a stage box. Every part is explained from the official guide.',
      menus: { ...MENUS, title: 'Display and SELECT knob', frame: 'core.html', intro: 'Try the steps of the small display. The guide has no pictures of it, so we list what it shows.' }, modelNote: 'Sizes come from the guide. The front and rear come from Behringer’s photos.' } },
  ],
});
}
