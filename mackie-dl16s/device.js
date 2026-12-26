/* Mackie DL32S and DL16S: 3D models and the Guide() call. Texts are in content.js, the app screens in mf.js, shared 3D parts come from the Allen & Heath SQ guide.
   Sizes and places were measured in Mackie's scale drawings (pages 19 and 20 of the Owner's Manual). Prints and colours follow Mackie's photos.
   All numbers are mm: x from the left edge of the corners, y down from the top edge of the corners, d from the front of the housing. */
{
const MKG = '#4fc446', GREY = '#b7bdc0', WH = '#e6e9ea';
/* the running man in a circle, r = radius of the circle */
const runner = (p, x, y, r, c = WH, w = 1.3) => { const z = r / 16, L = (q, ...a) => p.line(c, q * z, ...a.map(([u, v]) => [x + u * z, y - v * z])); p.ring(c, x, y, r, w * z); p.ring(c, x + 5, y + 8.4 * z, 2.7 * z, 1 * z); L(1.1, [-.4, -7.6], [-3.6, -9.8], [-7, -4.6], [-5.6, -3.8], [-2.6, -7.4], [1, -5.4], [-3, .6], [-9.6, .8], [-9.6, 2.6], [-2.6, 2.8], [-1, 1.2], [2.8, 4.6], [.4, 9.8], [2.2, 10.4], [5, 4.2], [1, -.6], [4.4, -4], [6.6, -.6], [10.4, -2.6], [9.6, -4], [7.2, -2.8], [5, -6.2], [-.4, -7.6]); };
/* DL in outline and the number in green: x = left edge, y = middle, w = width, h = height of the letters */
const dlSign = (p, x, y, w, h, num) => { const g = p.g; g.save(); g.font = `900 ${h * 1.39}px Arial,"Liberation Sans",sans-serif`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const a = g.measureText('DL').width, b = g.measureText(num).width; g.translate(p.X(x), p.Y(y) + h / 2); g.scale(w / (a + b), 1); g.lineWidth = h * .1; g.strokeStyle = WH; g.strokeText('DL', 0, 0); g.fillStyle = MKG; g.fillText(num, a, 0); g.restore(); };
const M = {
  '32s': { W: 419, H: 185, num: '32S', ch0: 9.5, col: i => 39.1 + 26 * i, usb: [64.9, 27], led: [90.8, 107.1, 26.3], rst: [98.9, 25], scr: [[25.4, 25.5], [118.2, 25.5], [268.4, 25.5]], eth: [195.3, 28.4], logo: [150.9, 21.2], sign: [125.8, 35.6, 50], cl: [284.8, 13],
    xlr: [60.7, 91.2], combo: [121.3, 151.4], out: { x: i => 259.8 + 26 * i, y: [121.3, 151.4], n: 5 }, phones: [298.8, 90.5], level: [346.7, 90.5], hand: [32.5, 52, 134, 154],
    fan: [26.8, 87, 26, 92.5, 'oct'], inlet: [41, 73, 108.5, 149.5], plug: [31, 140], sideScr: [76, 170], power: '60W', lfan: [30, 142], lscr: [48.5, 128] },
  '16s': { W: 329, H: 142, num: '16S', ch0: 9.5, col: i => 43.4 + 26 * i, usb: [69.6, 26.6], led: [95.2, 111.5, 26], rst: [103.6, 25], scr: [[29.6, 25.6], [122.3, 25.6]], eth: [199.3, 28], logo: [154.4, 21], sign: [131.8, 37, 43], cl: [213, 16.4],
    xlr: [56.8], combo: [87.4], out: { x: i => 43.4 + 26 * i, y: [118.1], n: 8 }, phones: [262, 97.5], level: [262, 56.8], hand: [10, 29.5, 111, 131],
    fan: [29.5, 85.5, 22, 70, 'oct'], inlet: [42, 73.5, 80, 121.5], plug: [32, 93.5], sideScr: [78, 131], power: '40W', lfan: [22, 120], lscr: [31, 112] },
};
function build(k, model) {
  const m = M[model], { W, H } = m, U = 1 / 37, P = Parts(k, U), { T, S, many, pl, satin, metal, rb, bx, cy, pt, rg, sheet, lit, nil, chrome, gold } = P, scene = k.scene, D = 113, sp = P.space(D / 2); P.light();
  const seq = n => Array.from({ length: n }, (_, i) => i), box = satin('#151617', '#0b0b0b', 16), rub = satin('#5b5e62', '#0b0b0b', 8), blk = satin('#1c1d1f', '#1c1c1c', 24), dkm = metal('#33363a', .45, .8), noRay = q => { q.traverse(z => { z.raycast = () => {}; }); return q; };
  const hh = y => H - y, X = x => x - W / 2, FF = sp.face(0, 0, 0, 1), RS = sp.side(X(W - 9.5), 1), LS = sp.side(X(9.5), -1), xy = L => L.map(([x, y]) => [X(x), hh(y)]), rx = d => d - D / 2, lx = d => D / 2 - d;
  const f = (id, L, layers, o) => many(FF, id, xy(L), layers, { z: .1, ...o }), xpl = (pts, x0, x1, mat, b) => sp.ext(pts.map(([d, y]) => [d, hh(y)]), mat, X(x0), X(x1), b);

  /* ---------- housing: one bent sheet around, with a strip low at the rear ---------- */
  const arc = (cx, cy, r, a) => seq(5).map(i => { const t = (a + 22.5 * i) * Math.PI / 180; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; }), T0 = 4.5, B0 = H - 4.5;
  xpl([...arc(3.4, T0 + 3.4, 3.4, 180), ...arc(D - 3.4, T0 + 3.4, 3.4, 270), ...arc(D - 1, B0 - 1, 1, 0), ...arc(3.4, B0 - 3.4, 3.4, 90)], 9.5, W - 9.5, box);
  { const s = bx(W - 30, .4, .5, nil); s.position.set(0, (H - T0) * U, sp.zOf(91)); s.rotation.x = -Math.PI / 2; scene.add(s); const u = k.group(scene, 0, (H - T0) * U, 0); u.rotation.x = -Math.PI / 2; many(u, null, [16, W / 2, W - 19].map(x => [X(x), -(98 - D / 2)]), P.screw(2.6, '#3c3f42'), { z: .05 });
    /* print on the top, near the handle; it reads from the left side */
    const n = sheet(u, X(17), -47, X(39), 47, 14, p => { const g = p.g; g.translate(p.X(X(28)), p.Y(0)); g.rotate(-Math.PI / 2); g.translate(-p.X(X(28)), -p.Y(0)); runner(p, X(28) - 32, 0, 9.4); dlSign(p, X(28) - 20, 0, 62, 10.4, m.num); }, { alpha: 1, z: .1 }); noRay(n); }
  /* rubber corners */
  const c0 = [[-4.5, 6], [1.5, 0], [33.5, 0], [31, 26], [26, 32], [-4.5, 37]], cL = [[-4.5, 6], [1.5, 0], [33.5, 0], [32.4, 12], [13, 12], [8, 17], [8, 35], [-4.5, 37]];
  for (const s of [0, 1]) for (const fr of [0, 1]) for (const tp of [0, 1]) { const mp = L => { const q = L.map(([d, y]) => [fr ? D - d : d, tp ? H - y : y]); return fr ^ tp ? q.reverse() : q; }, xr = (a, b) => s ? [W - b, W - a] : [a, b]; xpl(mp(c0), ...xr(1.6, 15), rub, .7); xpl(mp(cL), ...xr(0, 2.4), rub, .7); const [d, y] = mp([[19, 23]])[0], g = s ? RS : LS; many(g, null, [[s ? rx(d) : lx(d), hh(y)]], [S(cy(5, .5, nil)), ...P.screw(4, '#2c2f32')], { z: 8 }); }

  /* ---------- printed sheet on the front ---------- */
  const COM = model == '32s' ? 1 : 0, cols = seq(8).map(m.col);
  noRay(sheet(FF, X(15), 2, X(W - 15), hh(5), 11, p => {
    const fl = (c, ...q) => p.poly(c, ...xy(q)), rnd = (c, a, b, x, y, r) => p.round(c, X(a), hh(y), X(x), hh(b), r), t = (s, x, y, h, c = WH, al = 'center', wt = 'bold') => p.text(s, X(x), hh(y), h, c, al, wt), DK = '#141517', NB = '#151718', num = (s, x, y) => t(s, x, y, 2.6, NB, 'center', 'normal'), ln = (c, w, ...q) => p.line(c, w, ...xy(q));
    t('USB\nINTERFACE', m.usb[0], m.usb[1] + 13, 2.3); t('POWER', m.led[0], m.led[2] + 7.2, 2.4); t('WI-FI', m.led[1], m.led[2] + 7.2, 2.4); t('EXT. CONTROL', m.eth[0], m.eth[1] + 13.4, 2.4); runner(p, X(m.logo[0]), hh(m.logo[1]), 7.9); dlSign(p, X(m.sign[0]), hh(m.sign[1]), m.sign[2], 8.6, m.num);
    /* vent holes */
    const hole = (x, y) => { p.dot('#54595c', X(x), hh(y) - .25, 1.75); p.dot('#050505', X(x), hh(y), 1.6); };
    const phones = (x, y) => { const g = p.g; g.strokeStyle = WH; g.lineWidth = .8; g.beginPath(); g.arc(p.X(X(x)), p.Y(hh(y)), 2.6, Math.PI, 0); g.stroke(); for (const s of [-1, 1]) p.fill(WH, X(x) + s * 2.6 - .7, hh(y) - 2.2, X(x) + s * 2.6 + .7, hh(y) + .2); }, tag = (s, x, y, w) => { p.fill(MKG, X(x - w / 2), hh(y) - 2.6, X(x + w / 2), hh(y) + 2.6); t(s, x, y, 2.8, NB, 'center', 'normal'); };
    if (COM) {
      fl(GREY, [16.7, 49.5], [20.8, 45.4], [238, 45.4], [242, 49.5], [242, 162], [238, 166], [25.4, 166], [21.6, 162], [21.6, 106.4], [228, 106.4], [228, 103.7], [20.8, 103.7], [16.7, 99.6]);
      rnd(DK, 29.6, 59.3, 241, 88.8, 1.8); rnd(DK, 29.6, 121.4, 241, 151.2, 1.8); fl(DK, [29.6, 59.3], [34, 59.3], [34, 88.8], [29.6, 88.8]); p.vtext('INPUT', X(20.9), hh(74), 5, NB, -90);
      cols.forEach((x, i) => { num(i + 1, x + 10, 50); num(i + 9, x - 9.8, 101.8); num(i + 17, x + 10, 109.8); num(i + 25, x - 10, 162); if (i > 5) t('HI-Z', x, 164, 2.1, NB, 'center', 'normal'); });
      fl(GREY, [244.4, 110.5], [248.4, 106.4], [386.5, 106.4], [390.4, 110.5], [390.4, 154.6], [386.5, 158.6], [376, 158.6], [376, 151.2], [328, 151.2], [328, 160.4], [321.6, 166.6], [248.4, 166.6], [244.4, 162.6]); rnd(DK, 244.6, 121.4, 376, 151.2, 1.8); p.vtext('OUTPUT', X(383), hh(135), 5, NB, -90);
      seq(5).forEach(i => num(i + 1, m.out.x(i) + 9, 109.6)); [6, 7, 8].forEach((n, i) => num(n, m.out.x(i) - 9.4, 163.6)); ['L', 'R'].forEach((s, i) => { const x = m.out.x(3 + i) - 9; p.box(MKG, X(x) - 1.8, hh(163) - 1.9, X(x) + 1.8, hh(163) + 1.9, .1, .5); t(s, x, 163, 2.6, MKG); });
      for (let i = 0; i < 33; i++) for (let j = 0; j < (i % 2 ? 5 : 6); j++) hole(247.5 + i * 4.33, 50 + (i % 2 ? 2.5 : 0) + j * 5.02);
      ln(WH, .7, [284, 84.6], [288, 80.6], [376, 80.6], [380, 84.6], [380, 102.2], [288, 102.2], [284, 98.2], [284, 84.6]); tag('PHONES', 314.6, 90.5, 17); phones(331, 90.5); tag('LEVEL', 361, 90.5, 17);
    } else {
      fl(GREY, [23, 47], [27, 43], [246, 43], [250, 47], [250, 98.5], [246, 102.5], [27, 102.5], [23, 98.5]); rnd(DK, 37, 58, 248, 87.4, 1.8); fl(DK, [37, 58], [41, 58], [41, 87.4], [37, 87.4]); p.vtext('INPUT', X(27.2), hh(73), 5, NB, -90);
      cols.forEach((x, i) => { num(i + 1, x + 11.6, 47); num(i + 9, x - 10, 97.4); if (i > 5) t('HI-Z', x, 100.8, 2.1, NB, 'center', 'normal'); });
      fl(GREY, [27, 105], [250, 105], [254, 109], [254, 116.6], [250, 120.6], [27, 120.6]); fl(DK, [44, 116.2], [246.4, 116.2], [246.4, 118.8], [44, 118.8]); p.vtext('OUTPUT', X(249.3), hh(112.4), 2.6, NB, -90);
      seq(6).forEach(i => t(i + 1, cols[i] - 10, 129, 2.7)); ['L', 'R'].forEach((s, i) => { const x = cols[6 + i] - 10; p.box(MKG, X(x) - 1.8, hh(128) - 1.9, X(x) + 1.8, hh(128) + 1.9, .1, .5); t(s, x, 128, 2.6, MKG); });
      for (let i = 0; i < 7; i++) for (let j = 0; j < (i % 2 ? 16 : 17); j++) hole(279.2 + i * 4.4, 46.5 + (i % 2 ? 2.5 : 0) + j * 5);
      ln(WH, .7, [251.6, 47], [255.6, 43], [269, 43], [273, 47], [273, 102.4], [269, 106.4], [255.6, 106.4], [251.6, 102.4], [251.6, 47]); tag('LEVEL', 262.2, 68.6, 17); phones(262, 78); tag('PHONES', 262, 83.8, 17);
    }
  }, { alpha: 1, z: .06 }));

  /* ---------- front parts ---------- */
  const dk2 = (L, n = 2) => L.map((l, i) => i >= L.length - n ? { ...l, mat: dkm } : l), xF = dk2(P.xlrF()), xM = dk2(P.xlrM()).map((l, i) => i == 2 ? { ...l, mat: gold } : l), ear = xF.slice(-2);
  const combo = [S(rg(11.2, 9.2, 2.6, P.bk)), S(cy(9.3, 1.4, satin('#222426', '#111'))), S(cy(4.3, 1.7, nil)), P.dots(1.7, [[-4.9, 1], [4.9, 1], [0, -5.1]], 1, nil), S(rb(5, 3, 2.9, 1, P.bk, .3), null, 0, 0, 9), ...ear], grid = ys => ys.flatMap(y => cols.map(x => [x, y]));
  f('xlrin', grid(m.xlr), xF); f('combo', grid(m.combo), combo); f('xlrout', m.out.y.flatMap(y => seq(m.out.n).map(i => [m.out.x(i), y])), xM);
  f('usb', [m.usb], P.usbB(), { zoom: 4 }); f('ext', [m.eth], P.rj(16.4, 15.4)); f(null, [[m.eth[0] - 5, m.eth[1] - 5.6]], P.LED('#c9a01c', 1.1), { z: .8 }); f(null, [[m.eth[0] + 5, m.eth[1] - 5.6]], P.LED('#2fa050', 1.1), { z: .8 });
  const led = [S(P.lathe([[0, 1.7], [1.1, 1.3], [1.55, 0]], new T.MeshBasicMaterial({ color: '#6fe04e', toneMapped: false }), 20))]; f('ledp', [[m.led[0], m.led[2]]], led, { zoom: 4 }); f('ledw', [[m.led[1], m.led[2]]], led, { zoom: 4 }); f('reset', [m.rst], [S(rg(1.1, .6, .2, pl('#33363a'))), S(cy(.7, .1, nil)), S(cy(3, .05, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })))], { zoom: 5 });
  f(null, m.scr, P.screw(2.9, '#36393c')); f('phones', [m.phones], [S(cy(6.9, 1.6, metal('#85898c', .4))), S(rg(6.1, 4, 4.4, chrome), null, 1), S(cy(4.1, .3, nil), null, 1.6)]);
  f('level', [m.level], [P.fluted(7, 6, 0, 13.5, 24, .35, blk), S(cy(4.1, .7, pl('#e9ebec', 1.8)), null, 13.3), S((q => { q.geometry.translate(-1.6 * U, -3.3 * U, 0); q.geometry.rotateZ(-.12); return q; })(bx(1.1, 5.4, .5, pl('#33363a'))), null, 13.6)], { turn: 1 });

  /* ---------- antenna in its clasp: a = left edge, b = top edge ---------- */
  const [a, b] = m.cl, cp = (x, y, w, h, z, mat = blk, z0 = 0, r = 2.4) => S(rb(w, h, z, r, mat, .6), null, z0, x + w / 2, -(y + h / 2)), dish = (x, y, w, h) => S(rb(w, h, .3, 3, nil), null, 3.2, x + w / 2, -(y + h / 2)), ty = 12.4;
  f('antenna', [[a, b]], [{ geo: P.join([cp(0, 0, 101, 24.7, 3), cp(8, 1, 56, 7, 6.8), cp(8, 16.7, 56, 7, 6.8), cp(1.4, .4, 10.6, 7.6, 25), cp(1.4, 16.7, 10.6, 7.6, 25), cp(1.4, 4, 10.6, 16, 13), cp(90, .4, 10.4, 23.9, 25), cp(64, 0, 28, 3, 5.6), cp(64, 21.7, 28, 3, 5.6)].map(q => q.geo)), mat: blk }, dish(66, 5, 23, 14.7),
    ...[[[0, 84], [3.2, 84], [4, 81.6], [4.1, 76.6], [3.6, 76]], [[3.6, 76], [3.7, 19], [4.5, 18.6]], [[4.5, 18.6], [4.6, 0], [0, 0]]].map((L, i) => { const q = P.lathe(L, satin(['#2a2c2f', '#232527', '#2a2c2f'][i], '#262626', 26), 28); q.geometry.rotateY(-Math.PI / 2); q.geometry.translate(83.6 * U, -ty * U, 20.5 * U); return S(q); }), S(cy(4.4, 17, satin('#232527', '#1c1c1c')), null, 3, 79.4, -ty), (q => { q.geo.translate(79.4 * U, -ty * U, 0); return q; })(P.fluted(5.4, 5.4, 3, 9, 26, .3, blk))], { zoom: 4 });

  /* ---------- side with the mains, and side with the handle ---------- */
  const holes = (p, cx, d0, d1, y0, y1, cut, skip) => { const n = Math.round((d1 - d0) / 4.4); for (let i = 0; i <= n; i++) { const x = cx(d0 + i * 4.4), e = Math.min(i, n - i), t = Math.max(0, cut - e) * 2.5; if (skip && skip(d0 + i * 4.4)) continue; for (let y = y0 + t + (i % 2 && !t ? 2.5 : 0); y <= y1 - t + .1; y += 5) { p.dot('#54595c', x, hh(y) - .25, 1.75); p.dot('#050505', x, hh(y), 1.6); } } };
  noRay(sheet(RS, rx(2), 6, rx(D - 2), hh(6), 11, p => { holes(p, rx, m.fan[0], m.fan[1], m.fan[2], m.fan[3], 4); p.ring('#3a3d40', rx(m.plug[0]), hh(m.plug[1]), 2.7, .3); const c = (m.inlet[0] + m.inlet[1]) / 2, y = m.inlet[3] + 6.6; p.text('~100-240VAC\n50-60 Hz ' + m.power, rx(c), hh(y), 2, '#d6d9da'); }, { alpha: 1, z: .06 })); 
  noRay(sheet(LS, lx(D - 2), 6, lx(2), hh(6), 11, p => holes(p, lx, 26, 88, m.lfan[0], m.lfan[1], 4), { alpha: 1, z: .06 }));
  { const [d0, d1, y0, y1] = m.inlet, x = rx((d0 + d1) / 2), w = d1 - d0, h = y1 - y0, sw = hh(y0 + 11.6), ic = hh(y1 - 13);
    many(RS, null, [[x, hh((y0 + y1) / 2)]], [S(rb(w, h, 3, 3, blk, .7)), S(rb(w - 5, h - 5, 3.2, 2, satin('#111214', '#0a0a0a'), .3))], { z: .1 });
    const wedge = pt([[-5.2, 0], [5.2, 0], [5.2, 1.6], [-5.2, 4.4]], 12, satin('#1a1b1d', '#222', 30)); wedge.geometry.rotateX(Math.PI / 2); wedge.geometry.computeBoundingBox(); { const q = wedge.geometry.boundingBox; wedge.geometry.translate(0, -(q.min.y + q.max.y) / 2, 0); }
    many(RS, 'pwrsw', [[x, sw]], [S(rb(24.6, 14.6, .8, 1, satin('#26282a', '#161616'))), S(rb(22, 12.6, .9, .6, nil)), S((q => { q.geometry.scale(2, 1, 1); return q; })(wedge)), S(bx(3, .8, .2, pl('#f0f1f2', 1.6)), null, 4, -5.4, 0), S(rg(1.7, 1.1, .2, pl('#f0f1f2', 1.6)), null, 2.6, 5.4, 0)], { z: 3.2 });
    many(RS, 'mains', [[x, ic]], [S(pt([[-12.2, 8.4], [12.2, 8.4], [12.2, -3.6], [7.6, -8.4], [-7.6, -8.4], [-12.2, -3.6]], .3, nil)), ...[[-6.6, 1], [6.6, 1], [0, -3]].map(([u, v]) => S(bx(1.8, 5, .9, metal('#c9cccd', .3)), null, .2, u, v))], { z: 3.3 }); many(RS, null, [[rx(m.sideScr[0]), hh(m.sideScr[1])], [rx(6.4), hh(H * .49)]], P.screw(2.3, '#36393c'), { z: .1 }); many(LS, null, [[lx(m.sideScr[0]), hh(m.sideScr[1])], [lx(6.4), hh(H * .49)]], P.screw(2.3, '#36393c'), { z: .1 }); }
  { const [h0, h1, h2, h3] = m.hand, o = 5, g = new T.Group(), out = [[9.6, h0], [-3, h0], [-27.6, h1], [-27.6, h2], [-3, h3], [9.6, h3]], inn = [[9.6, h3 - o], [-1.4, h3 - o], [-27.6 + o, h2 - 2.2], [-27.6 + o, h1 + 2.2], [-1.4, h0 + o], [9.6, h0 + o]], hm = satin('#1b1c1e', '#3a3a3a', 40), pts = [...out, ...inn].map(([x, y]) => [x - 9.5, hh(y)]);
    const q = (P0, z0, w) => { const r = k.plate(P0.map(v => v.map(e => e * U)).reverse(), w * U, hm, .5 * U); r.geometry.computeBoundingBox(); const e = r.geometry.boundingBox; r.geometry.translate(0, 0, (sp.zOf(z0) - w * U) - e.min.z); r.castShadow = true; g.add(r); }; q(pts, 45.5, 6.9); q(pts, 61, 6.9);
    const mid = (h1 + h2) / 2, br = (a0, a1, xx0, xx1) => q([[xx0, hh(a0)], [xx1, hh(a0)], [xx1, hh(a1)], [xx0, hh(a1)]].map(([x, y]) => [x - 9.5, y]), 52, 9.4); br(mid - 11, mid + 11, -27.4, -22.8); br(h0 + .2, h0 + 4.8, -2, 9.6); br(h3 - 4.8, h3 - .2, -2, 9.6); const fl = (y0, y1) => br(y0, y1, 7.2, 9.6); fl(h0 + 4, h0 + 22); fl(h3 - 22, h3 - 4);
    const hg = new T.Group(); hg.position.set(X(9.5) * U, 0, 0); hg.add(g); scene.add(hg); k.part('handle', g, { press: 0, zoom: 4 }); many(LS, null, m.lscr.map(y => [lx(56.7), hh(y)]), P.screw(3.6, '#36393c'), { z: 2.6 }); }
}
Guide({ ...CONTENT, build });
}
