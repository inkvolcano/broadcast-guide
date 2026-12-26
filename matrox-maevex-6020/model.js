/* Matrox Maevex 6020 Remote Recorder, 217 x 191 x 43 mm (page 46 of its user guide). 0.09 units per mm.
   Front and rear places: the drawings on pages 12 and 13. Openings on top and sides: the maker's photo of two units in a rack. */
function Maevex6020(k) {
  const T = k.T, s = .09, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root);
  const HOLE = P.HOLE, WH = '#eef1f2', M = P.ink(WH), G = () => new T.Group, NI = k.mat('#c9ccd0', { metalness: .8, roughness: .3 }), GOLD = k.mat('#d9b45a', { metalness: .75, roughness: .32 }), PI = Math.PI;
  const part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o };
  const lamp = (mat, f) => k.screens.push(S => { S = S || {}; mat.color.copy(P.C(f(S, Math.floor(S.t || 0)))) });
  const ledCol = (S, t) => ({ green: '#35e04f', slow: t % 4 < 2 ? '#35e04f' : '#1e3a24', fast: t % 2 ? '#35e04f' : '#1e3a24', red: '#ff3b30' }[S.led] || '#3a3f3c');
  const BLK = new T.MeshBasicMaterial({ color: 0x010102 }), hexes = (q, list, r = 2.05) => { const geo = new T.CylinderGeometry(r * s, r * s, .1 * s, 6); geo.rotateX(PI / 2); const o = new T.InstancedMesh(geo, BLK, list.length), a = new T.Matrix4; list.forEach(([x, y], i) => o.setMatrixAt(i, a.makeTranslation(x * s, y * s, .05 * s))); q.add(P.flat(o)) };
  /* rows: [first x, y, how many], each hexagon 4.3 mm from the next */
  const strip = (q, rows, d = 4.3) => hexes(q, rows.flatMap(([x, y, n]) => Array.from({ length: n }, (_, i) => [x + i * d, y])));
  const usb = c => { const g = G(); g.add(P.holed(P.shape(P.rr(14.2, 6.6, .4)), [P.rr(12.4, 4.8, .2).reverse()], .9, NI, .08)); put(g, bx(12.4, 4.8, .06, HOLE), 0, 0, .1); put(g, rb(9.6, 1.7, .7, .1, k.mat(c, { roughness: .5 })), 0, .9, .1); for (const x of [-3.6, 3.6]) put(g, bx(1.6, .5, .3, NI), x, -2.1, .5); return g };
  const jack = r => { const g = G(); put(g, rg(r, 2.4, 1.1, P.dark('#0c0d0f', .4)), 0, 0, .05); put(g, rg(2.4, 1.75, .8, k.mat('#8d9196', { metalness: .7, roughness: .35 })), 0, 0, .05); put(g, cy(1.75, .1, HOLE), 0, 0, .06); return g };
  const rj = (id, right) => { const g = P.rj45(true), [a, b] = g.children.slice(-2); g.remove(a, b); [[-5.2, 0], [5.2, 1]].forEach(([x, q]) => { const l = P.flat(rb(3.2, 1.7, .3, .2, P.ink('#174a2e'))); put(g, l, x, -4.6, 1); lamp(l.material, (S, t) => q ? '#5a4c14' : S[id] && t % 2 ? '#3df07a' : '#174a2e') }); g.scale.setScalar(.95); return g };
  const ln = (q, x1, y1, x2, y2, w = .3) => { const b = P.flat(bx(Math.hypot(x2 - x1, y2 - y1) + w, w, .03, M)); b.rotation.z = Math.atan2(y2 - y1, x2 - x1); put(q, b, (x1 + x2) / 2, (y1 + y2) / 2, .05) };
  const tri = (q, x, y, r, a) => { const o = P.flat(new T.Mesh(new T.CircleGeometry(r * s, 3, a), M)); put(q, o, x, y, .06) };
  const arc = (q, x, y, r, w, a, l) => put(q, P.flat(new T.Mesh(new T.RingGeometry((r - w) * s, r * s, 32, 1, a, l), M)), x, y, .06);
  const usbSign = (q, x, y, f = 1) => { const L = (a, b, c, d) => ln(q, x + a * f, y + b * f, x + c * f, y + d * f, .32 * f); L(-3.8, 0, 3.6, 0); put(q, P.flat(cy(.85 * f, .04, M, { seg: 20 })), x - 4 * f, y, .03); tri(q, x + 4 * f, y, .85 * f, 0); L(-2, 0, -.7, 1.2); L(-.7, 1.2, .8, 1.2); put(q, P.flat(cy(.55 * f, .04, M, { seg: 16 })), x + 1 * f, y + 1.2 * f, .03); L(-1, 0, .3, -1.2); L(.3, -1.2, 1.7, -1.2); put(q, P.flat(bx(1.1 * f, 1.1 * f, .04, M)), x + 2 * f, y - 1.2 * f, .05) };
  /* sound waves with an arrow in (d = -1) or out (d = 1) */
  const wave = (q, x, y, d) => { for (const a of [-1, 1]) for (const r of [1, 1.6, 2.2]) arc(q, x + a * .3, y, r, .27, a > 0 ? -.75 : PI - .75, 1.5); if (d > 0) { ln(q, x - .5, y, x + 3.1, y, .3); tri(q, x + 3.6, y, .8, 0) } else { ln(q, x - 2.9, y, x + 2.9, y, .26); tri(q, x + .7, y, .7, 0) } };
  const mic = (q, x, y) => { put(q, P.flat(cy(1.05, .04, M, { seg: 24 })), x - .4, y + .4, .03); ln(q, x - .9, y - .3, x - 2, y - 2.2, .75); for (const r of [1.8, 2.6]) arc(q, x - .4, y + .4, r, .3, 0, 1.35) };
  /* the sign for a screen output: a small screen with an arrow */
  const out = (q, x, y) => { for (const [a, b, c, d] of [[-3.6, 1.4, -.2, 1.4], [-3.6, -1.4, -.2, -1.4], [-4.2, .9, -4.2, -.9], [.4, 1.2, .4, .7], [.4, -1.2, .4, -.7], [-3, 0, 3.4, 0]]) ln(q, x + a, y + b, x + c, y + d, .34); tri(q, x + 3.8, y, .75, 0) };
  const din = () => { const g = G(); g.add(cy(7, .3, P.dark('#0b0c0d', .5), { seg: 56 })); put(g, rg(6.6, 5.9, 1.1, P.dark('#17181a', .35)), 0, 0, .2); put(g, cy(5.9, .06, HOLE, { seg: 48 }), 0, 0, .3); put(g, rg(4.6, 4, .5, P.dark('#1a1b1d', .4)), 0, 0, .3); put(g, bx(2.6, 1, .5, P.dark('#1a1b1d', .4)), 0, 4.6, .3); for (const [x, y] of [[-1.5, 1.5], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5]]) put(g, rg(1, .65, .3, NI), x, y, .34); return g };

  const W = 217, D = 191, FT = 3.3, H = 39.7, AL = P.dark('#121417', .5), PL = P.dark('#101214', .55), a2 = W / 2, hh = H / 2;
  /* wrap: one sheet round top, sides and the lips under the case */
  { const t = 1.6, r = 3, lip = a2 - 14, p = [], Q = PI / 2, A = (cx, cy, R, a0, a1) => { for (let i = 0; i <= 10; i++) { const q = a0 + (a1 - a0) * i / 10; p.push([cx + Math.cos(q) * R, cy + Math.sin(q) * R]) } };
    p.push([-lip, -hh]); A(-a2 + r, -hh + r, r, -Q, -2 * Q); A(-a2 + r, hh - r, r, 2 * Q, Q); A(a2 - r, hh - r, r, Q, 0); A(a2 - r, -hh + r, r, 0, -Q); p.push([lip, -hh], [lip, -hh + t]); A(a2 - r, -hh + r, r - t, -Q, 0); A(a2 - r, hh - r, r - t, 0, Q); A(-a2 + r, hh - r, r - t, Q, 2 * Q); A(-a2 + r, -hh + r, r - t, -2 * Q, -Q); p.push([-lip, -hh + t]);
    const o = new T.Mesh(new T.ExtrudeGeometry(P.shape(p.reverse()), { depth: D * s, bevelEnabled: false, curveSegments: 1 }), AL); o.castShadow = o.receiveShadow = true; put(root, o, 0, 0, -D / 2) }
  { const w = W - 3.6, h = H - 3.4; put(root, bx(w - 1, h, D - 6, PL), 0, 0, 0); for (const z of [D / 2 - 3, -D / 2 + 1.6]) put(root, rb(w, h, 1.4, 1.6, PL, .1), 0, 0, z) }
  const front = k.face(root, 'left', 0, 0, (D / 2 - 1.5) * s), rear = k.face(root, 'right', 0, 0, -(D / 2 - 1.5) * s);
  const F = (o, x, y, d = 0) => put(front, o, x, y, d), R = (o, x, y, d = 0) => put(rear, o, x, y, d), txt = (q, t, x, y, h, o = {}) => put(q, P.text(t, h, { color: WH, w: 600, ...o }), x, y, .06);
  /* front. px: from the drawing on page 12, drawn at 1986 px for the full width */
  const f = W / 1986, X = p => (p - 1002) * f;
  { const Y = p => hh - (p - 10) * f;
    for (const [x, y] of [[55, 66], [55, 314], [1948, 66], [1948, 314], [752, 279], [1391, 279]]) F(P.cross(2.9), X(x), Y(y), -.1); for (const [x, y] of [[522, 80], [298, 303], [1513, 80], [1737, 303]]) F(rg(2, 1.2, .3, P.dark('#141618', .4)), X(x), Y(y));
    { const l = [], rows = [[304, 5], [284, 6], [304, 6], [284, 7], [304, 6], [325, 6], [347, 5]], rr = [[1561, 5], [1540, 6], [1519, 6], [1498, 7], [1519, 6], [1498, 6], [1519, 5]]; for (const q of [rows, rr]) q.forEach(([x, n], j) => { for (let i = 0; i < n; i++) l.push([X(x + i * 42.3), Y(71 + j * 40)]) }); hexes(front, l, 2.15) }
    { const g = G(); g.add(rg(1.9, 1.5, .4, P.dark('#111', .4))); const o = P.flat(cy(1.5, .5, P.ink('#3a3f3c'), { seg: 28, top: 1.1 })); g.add(o); lamp(o.material, ledCol); F(part('led', g, 3.6), X(118), Y(218)) }
    { const g = G(); g.add(rb(6.3, 6.3, .15, .4, HOLE)); put(g, rb(5.2, 5.2, 2.2, .5, P.dark('#121315', .4), .3), 0, 0, .1); F(part('onoff', g, 3.6), X(118), Y(274)) }
    { const x = X(118), y = Y(339); arc(front, x, y, 1.6, .36, PI * .66, PI * 1.68); ln(front, x, y + .2, x, y + 1.9, .36) }
    { const g = G(); g.add(cy(.8, .08, HOLE, { seg: 24 })); F(part('reset', g, 3.6), X(212), Y(275)); txt(front, 'RESET', X(212), Y(302), 1.6) }
    txt(front, 'matrox', X(772), Y(86), 6.4, { w: 800 }); txt(front, 'Panopto', X(1285), Y(88), 6.2, { w: 500 }); txt(front, 'Maevex 6020 Remote Recorder', X(1030), Y(158), 3.7);
    F(part('usbf', usb('#d8dadc'), 4.4), X(645), Y(282)); usbSign(front, X(634), Y(336)); txt(front, '2.0', X(684), Y(351), 1.6);
    F(part('phones', jack(4.1), 4.2), X(1846), Y(135)); F(part('mic', jack(4.1), 4.2), X(1846), Y(251)); { const x = X(1924), y = Y(135); arc(front, x, y, 2, .32, 0, PI); for (const a of [-1, 1]) ln(front, x + a * 1.8, y, x + a * 1.5, y - 1.7, .75) } mic(front, X(1924), Y(253));
    [['b1', 836], ['b2', 1024], ['b3', 1213]].forEach(([id, p], i) => { const b = G(); b.add(rg(4.6, 4, .5, P.dark('#1b1c1f', .4))); put(b, cy(4, 1.2, P.dark('#0b0c0d', .45), { seg: 48, top: 3.8 })); const o = P.flat(cy(1.6, .1, P.ink('#26282b'), { seg: 28 })); put(b, o, 0, 0, 1.2); if (!i) lamp(o.material, (S, t) => S.rec == 1 || S.rec == 2 && t % 4 < 2 || S.rec == 3 && t % 2 ? '#ff3b30' : '#26282b'); F(part(id, b, 4.2, { press: .06 }), X(p), Y(279)); txt(front, String(i + 1), X(p), Y(345), 2.2) });
    { const y = Y(204); put(front, P.flat(cy(1.75, .04, M, { seg: 32 })), X(817), y, .03); for (const p of [850, 868]) put(front, P.flat(bx(1.2, 3.5, .04, M)), X(p), y, .05); { const x = X(1024), a = 1.6; ln(front, x - a, y - a, x + a, y - a, .55); ln(front, x - a, y + a, x + a, y + a, .55); ln(front, x - a, y - a, x - a, y + a, .55); ln(front, x + a, y - a, x + a, y + a, .55) } out(front, X(1214), y) } }
  /* rear. px: from the drawing on page 13, the same scale */
  { const Y = p => hh - (p - 433) * f, lab = (t, x, y, h = 1.75) => txt(rear, t, X(x), Y(y), h);
    for (const x of [582, 801]) R(P.cross(2), X(x), Y(476), -.1);
    for (const [id, y, l, n] of [['hin', 566, 631, 'IN'], ['hout', 697, 763, 'OUT']]) { const g = G(); [582, 801].forEach((x, i) => { put(g, P.hdmi(), X(x), Y(y)); lab(`HDMI ${n} ${i + 1}`, x, l) }); rear.add(part(id, g, 5.4)) }
    { const g = G(); for (const x of [1199, 1322]) { put(g, jack(3.8), X(x), Y(538)); wave(rear, X(x + 3), Y(603), -1) } rear.add(part('ain', g, 5)) }
    strip(rear, [[X(87), Y(478), 9], [X(108), Y(513), 8], [X(87), Y(549), 9], [X(651), Y(478), 3], [X(672), Y(513), 2], [X(896), Y(478), 6], [X(917), Y(513), 5], [X(938), Y(549), 4], [X(1406), Y(478), 13], [X(1427), Y(513), 12], [X(1406), Y(549), 13], [X(1597), Y(585), 5], [X(1618), Y(621), 4], [X(1639), Y(657), 3], [X(1618), Y(692), 4]], 42.3 * f);
    { const g = G(), o = [[-8, 2.7], [8, 2.7], [8, -2.7], [-6.2, -2.7], [-8, -.9]]; g.add(rb(18, 7, .15, .4, HOLE)); g.add(P.holed(P.shape(o.map(([x, y]) => [x * 1.07, y * 1.17])), [o.map(p => [...p]).reverse()], 1.1, P.dark('#2a2c2f', .4), .1)); put(g, rb(12.6, 1.6, .9, .2, P.dark('#141517', .5)), .4, .2, .1); for (let i = 0; i < 10; i++) put(g, bx(.5, .2, .8, GOLD), -4.6 + i * 1.1, -.75, .55); R(part('dp', g, 4.8), X(1030), Y(698)); out(rear, X(1028), Y(753)) }
    R(part('usbb', usb('#1b62c4'), 4.6), X(1251), Y(690)); txt(rear, 'SS', X(1224), Y(756), 2.3, { w: 700 }); usbSign(rear, X(1267), Y(756), .75);
    R(part('lan', rj('net'), 5), X(1474), Y(667)); lab('LAN', 1474, 757); R(part('power', din(), 5), X(1875), Y(665)); lab('12V ⎓ 5A', 1874, 585) }
  /* top: four groups of slots near the rear edge, from the maker's rack photo */
  { const q = k.face(root, 'top', 0, hh * s, 0), geo = new T.BoxGeometry(2 * s, 3.2 * s, .08 * s), l = []; for (const c of [-81, -27, 27, 81]) for (let j = 0; j < 3; j++) { const n = 11 - j; for (let i = 0; i < n; i++) l.push([c + (i - (n - 1) / 2) * 3.4, D / 2 - 6 - j * 4.6]) } const o = new T.InstancedMesh(geo, BLK, l.length), a = new T.Matrix4; l.forEach(([x, y], i) => o.setMatrixAt(i, a.makeTranslation(x * s, y * s, .03 * s))); q.add(P.flat(o)) }
  /* sides: openings near the rear; feet */
  for (const f of ['front', 'rear']) { const q = k.face(root, f, a2 * s, 0, 0), sg = f == 'front' ? -1 : 1, l = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 8 - i % 2; j++) l.push([sg * (D / 2 - 11 - i * 3.6), 14.5 - j * 4.1 - (i % 2) * 2.05]); hexes(q, l, 1.9) }
  { const q = k.face(root, 'bottom', 0, (-hh + 1.7) * s, 0); for (const x of [-1, 1]) for (const y of [-1, 1]) { const g = G(); g.add(cy(5, FT + 1.7, P.dark('#050505', .8), { seg: 40, top: 4.6 })); put(q, g, x * 89, y * (D / 2 - 16)); k.part('feet', g, { zoom: 9 }) } }
  P.finish(root);
}
