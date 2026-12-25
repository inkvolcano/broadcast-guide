/* 3D model of the Teradek Prism Mobile (857): first version, Mk II / 5G, and Mk II with the Gold mount and camera plates. Millimetres.
   Lying as in the quick start guides: x = left to right seen from the front (antenna end at +x), y = up, front towards +z. The rear is printed for the other side up, so its parts sit in a group that is turned half a turn.
   Size: 5.9 x 3.9 x 1.3 inch from the specifications. The panel photos in the quick start guides are stretched sideways, so x and y have their own scale. Plates measured in the straight photo in the 5G specifications and the photo of the backpack. */
function PrismMobile(k, id) {
  const s = .05, B = PrismBits(k, s), { T, P, lam, HOLE, BLK, line, tx, G, rb, cy, rg, bx, put } = B, base = new T.Group, root = new T.Group; k.scene.add(base); base.add(root); const PI = Math.PI, one = id == 'lte', bat = id == 'bat', W = 150, H = 35, D = 99, X = W / 2, Z = D / 2, Y = H / 2, CH = 3.1, CS = 4.3, TH = Math.atan2(CS, CH);
  if (bat) root.rotation.z = PI / 2;
  const BODY = lam('#1e1f1f', '#0a0a0a'), PL = P.dark('#232425', .6), SEAM = P.ink('#070708');
  const ex = (pts, h, bt, bs, m) => { const g = new T.ExtrudeGeometry(new T.Shape(pts.map(([x, y]) => new T.Vector2(x * s, y * s))), { depth: (h - 2 * bt) * s, bevelEnabled: true, bevelThickness: bt * s, bevelSize: bs * s, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, bt * s); return k.mesh(g, m); };
  /* housing: outline from above, x to the antenna end, y to the rear; four round bosses for the antennas */
  const ANT = [-39.7, -13.5, 12.8, 39.1];
  { const g = k.face(root, 'top', 0, -Y * s, 0), a = X - CS - 5, w = X - CS, b = Z - CS, c = (x, y, r, t) => B.arc(x, y, r, t, t + PI / 2, 8); g.add(ex([...c(-w + 9, -b + 9, 9, PI), ...c(a - 3, -b + 3, 3, -PI / 2), ...c(a - 3, b - 3, 3, 0), ...c(-w + 9, b - 9, 9, PI / 2)], H, CH, CS, BODY));
    const E = k.face(root, 'rear', (X - 5) * s, 0, 0), O = k.face(root, 'rear', (X - 14) * s, 0, 0); put(O, P.holed(P.shape(P.rr(D - .6, 21.6, 4)), ANT.map(z => B.arc(-z, 0, 8.6, 0, 2 * PI, 36).slice(0, -1).reverse()), 13, BODY, .6), 0, 0, 0); for (const z of ANT) { put(O, rg(10.4, 8.6, 14, BODY), -z, 0, 0); put(E, cy(8.6, .1, HOLE, { seg: 40 }), -z, 0, 0); }
    const g2 = new T.Group; for (const z of ANT) { if (!bat) put(g2, B.sma(), -z, 0, 0); else { const q = G(cy(5.2, 14, BLK, { top: 4.2, seg: 32 })); put(q, cy(4.1, 26, BLK, { seg: 32 }), 0, 0, 14); put(q, cy(4.2, 3, BLK, { top: 3.4, seg: 32 }), 0, 0, 40.4); put(g2, q, -z, 0, 0); } } k.part('sma', g2, { zoom: 9, el: .3 }); put(E, g2, 0, 0, bat ? 5 : -3); }
  const F = k.face(root, 'left', 0, 0, Z * s), R0 = k.face(root, 'right', 0, 0, -Z * s), R = new T.Group; R.rotation.z = PI; R0.add(R); const z0 = .04;
  const part = (Fc, n, o, x, y, z = z0, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(Fc, o, x, y, z); };
  const oled = (w, h) => k.screen(w * s, h * s, 1200, (c, cw, ch) => { c.fillStyle = '#101119'; c.fillRect(0, 0, cw, ch); c.fillStyle = c.strokeStyle = '#cfe3f0'; c.font = `600 ${ch * .28}px "DejaVu Sans Mono",Menlo,Consolas,monospace`; c.textBaseline = 'middle'; c.textAlign = 'right'; c.fillText('Playing', cw * .93, ch * .19); c.textAlign = 'left'; c.fillText('Teradek Cloud', cw * .06, ch * .52); c.fillText('4K60-UHD', cw * .06, ch * .84); const x = cw * .1, y = ch * .3; c.lineWidth = ch * .035; for (const r of [.08, .15, .22]) { c.beginPath(); c.arc(x, y, ch * r, -2.4, -.74); c.stroke(); } const q = (a, b) => c.fillRect(cw * a, ch * b, cw * .022, ch * .09); q(.19, .08); q(.166, .22); q(.19, .22); q(.214, .22); });
  if (one) {
    const fx = x => (x - 978) * .3, fy = y => (119 - y) * .324;
    { const g = G(rb(89, 16.8, .06, 8.3, SEAM)); put(g, rb(88.4, 16.2, .08, 8, P.dark('#0d0e0f', .6))); put(F, g, fx(938.5), fy(119), z0); }
    { const g = G(cy(6.3, .8, P.dark('#141516', .5), { top: 6, seg: 48 })); put(g, rg(6.5, 6.2, .3, BLK)); part(F, 'menu', g, fx(816), fy(119), .12, { press: .02 }); }
    { const g = G(rb(52.2, 14.2, .12, 1.4, P.dark('#0a0a0e', .15))); put(g, oled(49.5, 11.6), 0, 0, .14); part(F, 'oled', g, fx(939), fy(119), .12, { zoom: 5.4 }); }
    { const g = G(cy(6.9, .1, P.dark('#08090a', .5), { seg: 48 })); put(g, rg(7.1, 6.5, .3, P.dark('#1a1b1c', .5))); put(g, cy(3.3, 2.2, P.dark('#101112', .7), { top: 2.9, seg: 36 }), 0, 0, .1); part(F, 'joy', g, fx(1060), fy(119), .12); }
    put(F, tx('TERADEK', 4.2, { w: 700 }), fx(1138), fy(119), z0);
  } else {
    const fx = x => (x - 794) * .1062, fy = y => (188 - y) * .1144;
    { const g = G(cy(7.5, .1, P.dark('#0b0c0d', .5), { seg: 56 })); put(g, rg(7.8, 7.4, .14, BLK)); const c = G(cy(4.9, 1.2, P.dark('#141517', .5), { top: 4.6, seg: 48 })); put(c, line(B.arc(0, 0, 2.3, 0, 2 * PI, 36), .45), 0, 0, 1.26); g.add(c); part(F, 'menu', g, fx(279), fy(187), z0, { press: .02 }); }
    { const g = G(rb(56.9, 17.2, .08, 2.4, P.dark('#0b0c0d', .5))); put(g, rb(53, 13.2, .12, 1, P.dark('#090a0e', .15)), 0, 0, .03); put(g, oled(50.6, 11.6), 0, 0, .17); part(F, 'oled', g, fx(636), fy(187), z0, { zoom: 5.4 }); }
    { const g = new T.Group, D1 = P.dark('#0d0e0f', .55), K = P.dark('#17181a', .5), c = []; for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const l = [[a * 13.8, b * 3.2], [a * 12.2, b * 4.9], [a * 7.4, b * 5.2], [a * 5.6, b * 7.2], [a * 5.3, b * 14.3]]; c.push(...(a * b > 0 ? l : l.reverse())); } g.add(P.pl(c, .08, D1)); [[0, 8.9], [0, -8.6], [-8.5, 0], [8.7, 0], [0, 0]].forEach(([x, y]) => put(g, rb(6.7, 6.9, 1.2, 1.1, K, .3), x, y, .05)); part(F, 'nav', g, fx(1056), fy(187), z0, { press: .015 }); }
    put(F, tx('TERADEK', 3.3, { w: 700 }), fx(1304), fy(186), z0);
  }
  /* rear, in the position of the photo */
  const V = one ? { x: x => (x - 803) * .1034, y: y => (469 - y) * .1136 } : { x: x => (x - 797.5) * .1072, y: y => (621 - y) * .1159 };
  const at = (n, o, x, y, o2) => part(R, n, o, V.x(x), V.y(y), z0, o2);
  const lab = (o, x, up) => { const g = new T.Group, h = new T.Group; o.rotation.z = PI; g.add(o); g.rotation.x = up ? -TH : TH; h.add(g); put(R, h, V.x(x), (up ? 1 : -1) * (Y - CH * .5), -CS * .5 + .06); }, on = (o, x, y) => { o.rotation.z += PI; put(R, o, V.x(x), V.y(y), z0 + .05); };
  const c = one ? { usb5: [287, 408], usba: [491, 403], lin: [626, 424], hp: [741, 424], sw: [1310, 413], e: [[290, 533], [490, 533]], hdmi: [741, 513], out: [952, 540], in: [1113, 540], dc: [1313, 538], sd: [1020, 430] } : { usb5: [289, 560], usba: [486, 557], lin: [612, 578], hp: [729, 578], sw: [1280, 570], e: [[294, 683], [488, 683]], hdmi: [730, 668], out: [932, 692], in: [1087, 692], dc: [1282, 690], sd: [1001, 582] };
  at('usb5', B.lemo(5, 6, '#d9b400'), ...c.usb5); at('usba', B.usbA(), ...c.usba); at('lin', B.jack(3.3), ...c.lin); at('hp', B.jack(3.3), ...c.hp);
  { const S = one ? [847, 963, 1077, 1194] : [944, 1054], y = one ? 392 : 549, cx = one ? 1022.5 : 1000.5, w = one ? 48 : 39, h = one ? 9.4 : 10, cyy = one ? 413.5 : 566.5; put(R, rb(w, h, .05, 2, SEAM), V.x(cx), V.y(cyy), .02); put(R, rb(w - .5, h - .5, .07, 1.8, PL), V.x(cx), V.y(cyy), .02);
    const g = new T.Group, X0 = V.x(cx); for (const x of S) { put(g, rb(9.4, 1.7, .06, .8, HOLE), V.x(x) - X0, 0, 0); put(g, rb(7.4, .5, .1, .2, P.GOLD), V.x(x) - X0, .25, 0); } part(R, 'sim', g, X0, V.y(y), .1, { zoom: 5.4 });
    { const q = B.sd(one ? 25.4 : 26.4, 2.7); part(R, 'sd', q, V.x(c.sd[0]), V.y(c.sd[1]), .1); }
    const L = one ? [[828, 415], [1212, 415]] : [[859, 550], [1140, 551]], g2 = new T.Group, ax = V.x((L[0][0] + L[1][0]) / 2), ay = V.y(L[0][1]); for (const [x, yy] of L) put(g2, cy(.55, .1, P.dark('#6d6a52', .4), { seg: 20 }), V.x(x) - ax, V.y(yy) - ay, 0); part(R, 'led', g2, ax, ay, .1, { zoom: 5.4 });
    for (const [x, yy] of one ? [[871, 422], [1168, 422]] : [[855, 576], [1145, 575]]) put(R, cy(.75, .06, HOLE, { seg: 20 }), V.x(x), V.y(yy), .1);
    const wave = n => { const q = G(line([[0, -1], [0, .5]], .2)); for (const d of [-1, 1]) for (const r of [.9, 1.5]) q.add(line(B.arc(0, .6, r, d > 0 ? -.8 : PI - .8, d > 0 ? .8 : PI + .8, 8), .18)); put(q, tx(n, 1.2), n == 'A' ? 2.6 : -2.6, 0); return q; }; on(wave('B'), one ? 826 : 832, one ? 435 : 548); on(wave('A'), one ? 1206 : 1168, one ? 435 : 548); on(tx('SD', 1.1), c.sd[0], one ? 407 : 562);
    const top = one ? 325 : 482; S.forEach((x, i) => { const n = one ? ['B2', 'B1', 'A2', 'A1'][i] : ['B', 'A'][i], q = G(line([[-.9, -.8], [-.9, .3], [-.3, .9], [.9, .9], [.9, -.8], [-.9, -.8]], .18)); put(q, tx(n, 1.3), 2.6, 0); lab(q, x, 1); });
    lab(tx('USB', 1.4), c.usb5[0], 1); lab(B.usbs(), c.usba[0], 1); lab(B.lin(), c.lin[0], 1); lab(B.hp(), c.hp[0], 1); const sx = c.sw[0]; lab(line(B.arc(0, 0, .7, 0, 2 * PI, 20), .22), sx - 42, 1); lab(B.pow(.85), sx, 1); lab(line([[0, .8], [0, -.8]], .26), sx + 42, 1); }
  { const g = B.slide(); put(R, rb(8.4, 7.2, .05, 1.2, SEAM), V.x(c.sw[0]), V.y(c.sw[1]), .01); at('sw', g, ...c.sw); }
  { const g = new T.Group, m = (c.e[0][0] + c.e[1][0]) / 2; for (const [x] of c.e) put(g, P.rj45(1), V.x(x) - V.x(m), 0, 0); at('eth', g, m, c.e[0][1], { zoom: 5.4 }); c.e.forEach(([x], i) => { const q = G(B.net()); put(q, tx(String(i + 1), 1.4), 4.4, 0); lab(q, x, 0); }); }
  at('hdmi', P.hdmi(), ...c.hdmi); lab(tx('HDMI   IN', 1.4), c.hdmi[0], 0);
  for (const [n, p, l] of [['sdiout', c.out, 'OUT'], ['sdiin', c.in, 'IN']]) { const g = new T.Group; g.add(one ? P.bnc(12) : B.gold(P.bnc(12))); at(n, g, ...p); lab(tx(l, 1.3), p[0], 0); } lab(tx('12G-SDI', 1.3), (c.out[0] + c.in[0]) / 2, 0);
  at('dc', B.lemo(2, 6, '#c81f1f'), ...c.dc); { const q = G(); put(q, tx('7-28V DC', 1.15), -1.6, .75); put(q, tx('3A MAX', 1.15), -1.6, -.75); const o = B.pol(); o.scale.setScalar(.8); put(q, o, 3.6, 0); lab(q, c.dc[0], 0); }
  /* battery side: u = to the rear, v = to the antenna end */
  const bs = k.face(root, 'bottom', 0, -Y * s, 0), Q = new T.Group; Q.rotation.z = -PI / 2; bs.add(Q); const u = x => (x - 366) / 5.78, v = y => (452 - y) / 5.37;
  for (const [x, y] of [[177, 63.5], [548, 63.5], [177, -66], [548, -66]]) put(Q, G(cy(1.4, .08, BLK, { seg: 20 }), rg(.7, .1, .12, SEAM)), u(x), y, 0);
  for (let i = 0; i < 11; i++) for (const y of [63.3, -66]) put(Q, bx(2.4, y > 0 ? 5 : 9, .1, SEAM), u(222 + i * 29), y, .02);
  if (bat) {
    const g = new T.Group, TK = 12.3, q = (l) => l.map(([x, y]) => [u(x), v(y)]), key = (x, y) => [[x + 0, y - 20], [x + 38, y - 20], [x + 55, y], [x + 87, y], [x + 87, y + 25], [x + 55, y + 27], [x + 20, y + 58], [x, y + 58]];
    const body = q([[150, 125], [150, 185], [165, 190], [185, 197], [237, 200], [237, 222], [185, 222], [170, 245], [150, 248], [150, 305], [170, 328], [258, 330], [258, 583], [170, 585], [150, 605], [150, 660], [175, 668], [185, 690], [237, 692], [237, 712], [190, 712], [165, 738], [150, 740], [150, 755], [580, 755], [580, 125]]);
    const kh = q([...Array.from({ length: 19 }, (_, i) => { const t = .5 + i * (2 * PI - 1) / 18; return [447 + Math.cos(t) * 40, 457 + Math.sin(t) * 40]; }), [530, 438], [545, 448], [545, 466], [530, 476]]);
    const ar = a => a.reduce((t, [x, y], i) => { const [x2, y2] = a[(i + 1) % a.length]; return t + x * y2 - x2 * y; }, 0); if (ar(body) < 0) body.reverse(); if (ar(kh) > 0) kh.reverse();
    put(g, rb(73, 116, 5, 1.5, PL, .3), u(366), v(440), 0); put(g, P.holed(P.shape(body), [kh], TK - 5, PL, .3), 0, 0, 5); put(g, P.pl(q([[258, 343], [258, 562], [322, 562], [322, 343]]), .4, BLK), 0, 0, TK); put(g, rb(5, 37, .5, .4, P.dark('#24262a', .4)), u(288), v(452), TK + .2);
    for (const y of [383, 533]) { const pin = G(cy(1.5, 3, P.GOLD, { seg: 20 }), cy(1.1, 11, P.GOLD, { top: .8, seg: 20 })); pin.rotation.y = -PI / 2; put(g, pin, u(255), v(y), 9); }
    for (const [x, y] of [[548, 150], [175, 303], [175, 610], [548, 735]]) put(g, B.phil(2.4, BLK), u(x), v(y), TK - .3);
    const lv = P.pl(q([[150, 160], [95, 222], [108, 238], [150, 252], [185, 240], [185, 200]]).reverse(), 8, P.dark('#1c1d1e', .5)); k.part('rel', lv, { zoom: 6 }); 
    put(g, tx('TERADEK', 3.6, { w: 700 }), u(362), v(218), TK + .05); put(g, tx('14V', 7.4, { w: 500 }), u(362), v(697), TK + .05); for (const [a, b] of [[250, 353], [528, 634]]) for (let i = 0; i < 11; i++) put(g, bx(.1, 1, 7, HOLE), 36.6, (a + (b - a) * i / 10 - 440) * -.245 + 2, 6.2);
    k.part('gold', g, { zoom: 10 }); Q.add(g); put(Q, lv, 0, 0, 2.5);
    /* camera side */
    const cs = k.face(root, 'top', 0, Y * s, 0), C = new T.Group; C.rotation.z = -PI / 2; cs.add(C); const a = x => (x - 393.5) / 4.11, b = y => (935 - y) / 4.11, g2 = new T.Group;
    put(g2, rb(75.7, 119, 4.9, 1.5, PL, .5), a(392.5), b(935)); for (const [x, y] of [[500, 762], [279, 945], [500, 1129]]) { put(g2, cy(3.4, 3.4, P.GOLD, { seg: 32 }), a(x), b(y), 4.9); put(g2, cy(6.4, 2.2, P.GOLD, { seg: 48 }), a(x), b(y), 8.2); put(g2, cy(2.8, .1, BLK, { seg: 28 }), a(x), b(y), 10.4); } for (const [x, y] of [[259, 712], [525, 828], [525, 1062], [259, 1158]]) put(g2, B.phil(2.6, BLK), a(x), b(y), 4.1); put(g2, rb(23, 41.4, 14.2, 1.5, PL, .5), a(523.5), b(945));
    k.part('cam', g2, { zoom: 10 }); C.add(g2);
  }
  P.backlight(base); P.finish(base);
}
