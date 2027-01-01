/* K2 Summit 3G Production Client, millimetres. Front after the photo on the cover and the drawing on page 33 of the service manual, back after the drawing in the quick start guide, inside after pages 29, 30, 94 to 97 and 101.
   Scale: 2 rack units (88 mm) and the 437 mm between the rack ears. The depth is estimated from the drawing on page 30. */
function K2SummitModel(k) {
  const s = .0305, P = AJAParts(k, s), { u, put, rb, cy, rg, bx: bx0, flat, NI, NI2, HOLE, BLK, GOLD } = P, T = k.T, PI = Math.PI, G = (...a) => { const g = new T.Group; a.length && g.add(...a); return g; }, D = 510, H = 88, W = 437, z = mm => ({ zoom: u(mm) * 2.2 }), FN = '"Barlow Semi Condensed",Barlow,Arial,sans-serif';
  const bx = (w, h, d, m) => { const b = bx0(w, h, d, m); b.geometry.translate(0, 0, u(d) / 2); return b; }, STEEL = k.mat('#75797c', { metalness: .55, roughness: .5 }), CASE = k.mat('#6d7174', { metalness: .45, roughness: .5 }), DARK = P.paint('#1d1f21', .7), PCB = P.paint('#14532a', .7), led = c => flat(cy(1.1, .5, P.ink(c), { seg: 18 })), scr = (r = 2.4) => P.screw(r, .9, '#c4c9cc');
  const txt = (t, h, c = '#1b1d1f') => P.text(t, h, { color: c });
  const thumb = (r = 5) => { const g = G(cy(r, 9, k.mat('#b9bdbf', { metalness: .85, roughness: .3 }), { seg: 28 })); put(g, P.screw(r * .8, .6, '#8c9092'), 0, 0, 8.8); return g; };
  const root = k.group(null, 0, 0, 0), F = G(), R = G(); root.add(F, R); F.position.z = u(D / 2); R.position.z = u(-D / 2); R.rotation.y = PI;
  /* case: floor, lid, sides, so the front can open */
  { const g = G(); put(g, bx0(W, 1.4, D - 2, CASE), 0, -H / 2 + .7, 0); put(g, bx0(1.4, H - 2, D - 2, CASE), -W / 2 + .7, 0, 0); put(g, bx0(1.4, H - 2, D - 2, CASE), W / 2 - .7, 0, 0); root.add(g); k.part('case', g, z(600));
    const lid = G(bx0(W, 1.4, D - 2, CASE)); for (let i = 0; i < 5; i++) for (const e of [-1, 0, 1]) { const q = scr(2.2); q.rotation.x = -PI / 2; put(lid, q, e * 200, .7, -225 + i * 112); } put(root, lid, 0, H / 2 - .7, 0); k.part('lid', lid, { ...z(600), n: [0, 1, 0] }); }
  /* rack ears with the two thumbscrews of the bezel */
  { const g = G(); for (const e of [-1, 1]) { const ear = P.holed([[-11, -40], [11, -40], [11, 40], [-11, 40]], [30, -30].map(y => P.rr(9, 7, 3.2, e * 4, y)), 3, STEEL, .3); put(g, ear, e * 229, 0, -6); } F.add(g); k.part('ears', g, { ...z(560), at: [u(229), u(24), 0] }); }
  /* ---- behind the bezel: 12 disks, two boards at the right */
  { const back = bx(W - 4, H - 4, 1, DARK); put(F, back, 0, 0, -160);
    const x0 = -196, pit = 31.6; const all = G(); for (let i = 0; i < 12; i++) { const g = G(); put(g, bx(25.5, 72, 108, P.paint('#2a2c2e', .6)), 0, 0, -108); put(g, rb(25.5, 72, 2, 1, k.mat('#8b8f92', { metalness: .6, roughness: .45 }), .3), 0, 0, 0); put(g, thumb(4), 0, 24, 2); put(g, thumb(4), 0, -24, 2); put(g, rb(8, 20, .6, 1, P.dk('#0c0d0e', .7)), 0, 0, 2); put(all, g, x0 + i * pit, 0, -34); } F.add(all); k.part('disk', all, { ...z(300), at: [u(x0 + 5 * pit), 0, u(-20)] });
    const dl = G(); for (let i = 0; i < 12; i++) { put(dl, bx(3, 76, 100, STEEL), x0 + i * pit + 15.8, 0, -130); put(dl, led('#46e05a'), x0 + i * pit + 15.8, 30, -30); } F.add(dl); k.part('dled', dl, { ...z(300), at: [u(x0 + 6 * pit), u(30), u(-28)] });
    const dc = G(bx(1.6, 74, 125, PCB)); for (let i = 0; i < 7; i++) put(dc, bx(8, 1.6, 26, NI2), -4.6, 10 - i * 4, 70); for (const y of [27, -27]) put(dc, bx(7, 7, 2, NI2), -3, y, 124); put(F, dc, 190, 0, -152); k.part('dctl', dc, { ...z(130), at: [0, 0, u(120)] });
    const fi = G(bx(1.6, 74, 140, PCB)); put(fi, bx(1, 30, 50, BLK), 1.2, 12, 50); put(fi, bx(6, 14, 14, NI2), 3, 18, 128); put(fi, bx(6, 9, 6, BLK), 3, -13, 134); put(F, fi, 206, 0, -152); k.part('fib', fi, { ...z(130), at: [0, 0, u(130)] }); }
  /* ---- front bezel */
  { const B = G(), q = 1777 / W, X = p => (p - 943.5) / q, Y = p => (248 - p) / q; F.add(B); k.extra('bezel', B);
    const FD = 32, gr = P.paint('#131416', .6), sil = k.mat('#9b9fa1', { metalness: .55, roughness: .5 }), body = G();
    put(body, bx(W - 3, 1.6, FD - 4, gr), 0, H / 2 - 1.2, 0); put(body, bx(W - 3, 1.6, FD - 4, gr), 0, -H / 2 + 1.2, 0); for (const e of [-1, 1]) put(body, bx(1.6, H - 3, FD - 4, gr), e * (W / 2 - 1.4), 0, 0); put(body, bx(W - 6, H - 6, .6, P.dk('#050606', .9)), 0, 0, 1);
    /* honeycomb grille, drawn, over four fans */
    const gx0 = X(375), gx1 = X(1832), gw = gx1 - gx0, c = document.createElement('canvas'), px = 7; c.width = gw * px; c.height = H * px; const g2 = c.getContext('2d'); g2.scale(px, px); g2.fillStyle = '#121315'; g2.fillRect(0, 0, gw, H); g2.fillStyle = '#000'; const cut = (x, y) => x > gw - 124 && y < 27; for (let j = 0, y = 3.4; y < H - 2; y += 4.6, j++) for (let x = (j % 2 ? 5 : 2.4) + 4; x < gw - 32; x += 5.3) if (!cut(x + 2, y - 2)) { g2.beginPath(); for (let a = 0; a < 6; a++) g2.lineTo(x + 2.25 * Math.sin(a * PI / 3), y + 2.25 * Math.cos(a * PI / 3)); g2.fill(); }
    const tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; tex.anisotropy = 8; put(body, rb(gw, H - .8, 2, 1.4, gr, .5), (gx0 + gx1) / 2, 0, FD - 4); put(body, flat(new T.Mesh(new T.PlaneGeometry(u(gw - 3), u(H - 4)), new T.MeshStandardMaterial({ map: tex, roughness: .7 }))), (gx0 + gx1) / 2, 0, FD - 1.9);
    const plate = P.pl([[X(1338), Y(72)], [X(1338), Y(140)], [X(1352), Y(155)], [X(1692), Y(155)], [X(1705), Y(140)], [X(1705), Y(72)]], 1.4, gr, .3); put(body, plate, 0, 0, FD - 2); put(body, txt('K2 SUMMIT 3G', 5.6, '#e6e8e8'), X(1540), Y(104), FD - .3); put(body, txt('PRODUCTION CLIENT', 3, '#e6e8e8'), X(1567), Y(138), FD - .3);
    /* silver block at the left with a green edge */
    put(body, rb(X(375) - X(55), H - .8, 7, 2.5, sil, .8), (X(55) + X(375)) / 2, 0, FD - 4); { const pts = []; for (let j = 0, y = Y(100); y > Y(398); y -= 2.9, j++) for (let x = X(102) + (j % 2 ? 1.6 : 0); x < X(302); x += 3.2) pts.push([x, y]); put(body, P.holes(pts, 1.05), 0, 0, FD + 3.12); }
    put(body, rb(4, 80, 1, .8, P.paint('#6f8f05', .5), .2), X(322), 0, FD + 3); put(body, rb(29.5, 18, 1.2, 2, P.dk('#33373a', .4), .3), X(192), Y(160), FD + 3); { const t = txt('Gv', 12, '#fff'); put(body, t, X(192), Y(160), FD + 4.3); }
    B.add(body); k.part('bezel', body, { ...z(480), at: [0, u(10), u(FD)] });
    const fans = G(); for (let i = 0; i < 4; i++) { put(fans, rg(37, 34, 20, BLK), -100 + i * 90, 0, 2); } B.add(fans); k.part('fans', fans, { ...z(480), at: [0, 0, u(FD)] });
    /* USB, lamps, switch */
    { const g = G(rb(19, 18, 1, 2, BLK, .3)); for (const e of [-1, 1]) { const t = P.usba(1); t.rotation.z = PI / 2; put(g, t, e * 4.3, 0, .6); } put(B, g, X(1755), Y(190), FD - 1.8); k.part('usbf', g, z(60)); put(B, txt('SS', 2.4, '#e6e8e8'), X(1755), Y(234), FD - 1.5); }
    { const m = (f, off) => { const o = k.screen(u(2.7), u(2.7), 24, (x, w, h, v) => { x.fillStyle = f(v && v.k2) || off; x.fillRect(0, 0, w, h); }); o.geometry = new T.CircleGeometry(u(1.35), 20); return G(o); }, a = m(v => v && v.svc, '#4b4636'), b = m(v => v ? v.pwr : '#46e05a', '#28402c'); put(B, a, X(1757), Y(272), FD - 1.4); k.part('svc', a, z(46)); put(B, b, X(1781), Y(272), FD - 1.4); k.part('pwr', b, z(46)); put(B, txt('⚠', 4, '#e6e8e8'), X(1732), Y(271), FD - 1.4); }
    { const g = G(rg(6.2, 5.2, 1.4, NI2), cy(5, 2.4, P.dk('#0b0c0d', .4), { top: 4.6 })); put(B, g, X(1773), Y(316), FD - 1.8); k.part('stby', g, { ...z(56), press: .04 }); put(B, txt('⏻', 3.6, '#e6e8e8'), X(1734), Y(316), FD - 1.4); }
    const th = G(); for (const e of [-1, 1]) { put(th, rb(20, 24, 2, 1, BLK, .3), e * 229, 0, 0); put(th, thumb(5.2), e * 231, 0, 2); } B.add(th); k.part('bscr', th, { ...z(520), at: [u(231), 0, u(8)] }); }
  /* ---- back, drawing: 4.487 px per mm */
  { const X = p => (p - 1002.5) / 4.487, Y = p => (243 - p) / 4.487, PL = k.mat('#8b8f92', { metalness: .6, roughness: .45 }), at = (id, g, a, b, zz = 60, o = 1.6) => { put(R, g, X(a), Y(b), o); if (id) k.part(id, g, z(zz)); return g; }, lb = (t, h, a, b, o = 1.7) => put(R, txt(t, h), X(a), Y(b), o);
    put(R, rb(W, H - .6, 1, .5, STEEL, .1), 0, 0, -.4);
    /* two codec modules, two channels each */
    for (const [i, a, b, bn, au, ltc, rs, led1, sc] of [[1, 68, 965, [[125, 211, 297, 382, 468], [554, 640, 727, 812, 898]], [220, 810], [386, 638], [485, 552], [254, 770], [70, 955]], [3, 1040, 1937, [[1103, 1189, 1275, 1361, 1448], [1535, 1621, 1708, 1793, 1878]], [1196, 1787], [1364, 1616], [1452, 1529], [1232, 1750], [1048, 1935]]]) {
      const pl = rb((b - a) / 4.487, 43, 1.4, .6, PL, .2); put(R, pl, X((a + b) / 2), Y(148), .4); k.part('codec', pl, { ...z(230), at: [0, u(19), u(2)] });
      const th = G(); for (const x of sc) put(th, thumb(4), X(x), Y(167), 1.8); R.add(th); k.part('cscr', th, { ...z(230), at: [u(X(sc[1])), u(Y(167)), 0] });
      bn.forEach((L, c) => { const n = c + i, vi = G(), vo = G(); L.forEach((x, j) => { put(j < 3 ? vi : vo, P.bnc(14), X(x), Y(121), 1.8); lb(['SDI IN1', 'SDI IN2', 'SDI IN3', 'SDI OUT1', 'SDI OUT2'][j], 2.1, x, 164, 1.95); }); R.add(vi, vo); k.part('sdiin', vi, { ...z(80), at: [u(X(L[1])), u(Y(121)), u(8)] }); k.part('sdiout', vo, { ...z(70), at: [u(X((L[3] + L[4]) / 2)), u(Y(121)), u(8)] });
        { const g = P.dsub(25, 53, 23.5, 0, 0); g.scale.setScalar(.83); at('aes', g, au[c], 200, 70, 1.8); lb('AES AUDIO', 2.1, au[c], 233, 1.95); }
        { const g = G(cy(7.2, 1.4, NI2, { seg: 6 }), rg(6, 4.6, 5, NI)); put(g, cy(4.6, .3, HOLE), 0, 0, 1.4); for (let p = 0; p < 6; p++) put(g, cy(.5, 2, GOLD, { seg: 10 }), 2.7 * Math.sin(p * PI / 3 + .52), 2.7 * Math.cos(p * PI / 3 + .52), 1.4); at('ltc', g, ltc[c], 205, 50, 1.8); lb('LTC I/O', 2.1, ltc[c] + (c ? 45 : -45), 233, 1.95); }
        { const g = P.rj45(14.4, 13.6); g.rotation.z = PI; at('rs422', g, rs[c], 205, 50, 1.8); lb('RS', 2.1, rs[c] + (c ? 45 : -57), 180, 1.95); lb('422', 2.1, rs[c] + (c ? 45 : -57), 192, 1.95); }
        { const g = G(rb(5, 7, .4, 1, P.dk('#2b2e30', .6)), put(G(), led('#46e05a'), 0, 0, .4)); at('rtp', g, led1[c], 82, 46, 1.8); }
        const t = txt('C' + n, 4.4, '#d9dbdb'); put(R, t, X((L[2])), Y(64), .8); }); }
    /* two power supplies */
    for (const [id, a, iec, fan, l] of [['ps1', 250, 145, 297, 402], ['ps2', 1763, 1655, 1805, 1910]]) { const g = G(rb(78, 40, 2, .8, PL, .3)), dx = p => X(p) - X(a), dy = p => Y(p) - Y(345);
      put(g, rb(27.5, 21, 2.4, 1.5, BLK, .3), dx(iec), dy(338), 2); put(g, P.pl([[-11, 5], [-11, -3], [-7, -7.4], [7, -7.4], [11, -3], [11, 5]], .3, HOLE), dx(iec), dy(338), 4.4); for (const [x, y] of [[-6.5, -1], [6.5, -1], [0, 3.6]]) put(g, bx(1.5, 4, 2.6, NI2), dx(iec) + x, dy(338) + y, 3.4);
      put(g, cy(18, .3, HOLE, { seg: 48 }), dx(fan), dy(338), 2); for (let i = 0; i < 7; i++) { const b = bx(10, 6, .8, P.dk('#26292b', .6)), t = i / 7 * 2 * PI; b.rotation.set(.4, 0, t); put(g, b, dx(fan) + 11.5 * Math.cos(t), dy(338) + 11.5 * Math.sin(t), 2.3); } put(g, cy(7.6, 2, PL, { seg: 30 }), dx(fan), dy(338), 2.2); for (const e of [18, 13]) put(g, rg(e, e - 1, .8, PL), dx(fan), dy(338), 3); for (const e of [0, 1]) put(g, bx(e ? 1.6 : 35, e ? 35 : 1.6, .8, PL), dx(fan), dy(338), 3);
      { const h = k.cable([[-27, 0, 0], [-27, 0, 12], [-22, 0, 17], [22, 0, 17], [27, 0, 12], [27, 0, 0]].map(p => p.map(u)), u(2.6), PL); put(g, h, dx(id == 'ps1' ? 292 : 1806), dy(411), 2); }
      put(R, g, X(a), Y(345), 1); k.part(id, g, z(110));
      const L = G(); put(L, rb(5.6, 3.6, .3, .3, BLK), 0, dy(275) - dy(330), 0); [['#46e05a', 275], ['#5b5430', 322], ['#46e05a', 383]].forEach(([c, y]) => put(L, led(c), 0, dy(y) - dy(330), .3)); for (const [t, y] of [['OK', 262], ['!', 306], ['~AC', 366]]) put(L, txt(t, 2), 0, dy(y) - dy(330), .5); put(R, L, X(l), Y(330), 3.2); k.part('psl', L, z(60)); }
    /* carrier module */
    { const g = rb((1580 - 430) / 4.487, 39.5, 1.4, .6, PL, .2); put(R, g, X(1005), Y(345), .6); k.part('carr', g, { ...z(270), at: [u(-100), 0, u(2)] }); }
    { const g = G(rb(101, 33, 1.2, .5, STEEL, .2)), h = []; for (let i = 0; i < 20; i++) { h.push([-47 + i * 4.9, 3.6]); if (i < 19) h.push([-44.6 + i * 4.9, -1.2]); } put(g, P.holes(h, 1.9), 0, 0, 1.25); for (const y of [12, -8.5]) for (const x of [-34, 1, 36]) put(g, rb(5, 1, .2, .4, HOLE), x, y, 1.2); at('fc', g, 752, 345, 130, 2); }
    { const f = G(rb(11.6, 6, 1, .8, NI, .1)); put(f, rb(10, 4.4, .1, .5, HOLE), 0, 0, 1); at('fw', f, 1036, 290, 46, 2); }
    { const g = G(); for (const y of [4, -4]) { const t = P.usba(0, '#17191a'); t.rotation.z = PI; put(g, t, 0, y, 0); } at('usbr', g, 1036, 358, 50, 2); lb('USB/1394', 1.9, 1036, 408, 2.1); }
    const lan = (id, x, y, up, n) => { const g = P.rj45(14.6, 13.2, '#3f9a3a', '#c9a11c'); if (!up) g.rotation.z = PI; at(id, g, x, y, 56, 2); }; lan('lan2', 1127, 307, 1); lan('lan3', 1193, 307, 1); lan('lan1', 1127, 368, 0); lan('lan4', 1193, 368, 0); lb('100BT/1000BT', 1.9, 1160, 408, 2.1);
    { const g = P.dsub(25, 53, 23.5, 0, 0); g.scale.setScalar(.83); at('gpi', g, 1357, 297, 70, 2); lb('GPI', 2.1, 1357, 328, 2.1); }
    { const g = P.dsub(15, 30, 12.8, 0, 0); g.scale.setScalar(.8); at('vga', g, 1310, 365, 60, 2); lb('VGA', 2.1, 1310, 397, 2.1); }
    { const g = G(rg(1.7, 1.1, .4, NI2), led('#46e05a')); at('refl', g, 1386, 388, 40, 2); }
    { const g = G(); for (const x of [1422, 1494]) put(g, P.bnc(14), X(x) - X(1458), 0, 0); at('ref', g, 1458, 370, 70, 2); lb('REF. LOOP THROUGH', 1.9, 1458, 410, 2.1); }
    for (const x of [444, 1566]) put(R, scr(2.2), X(x), Y(343), 2); }
}
