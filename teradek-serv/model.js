/* 3D models of the Teradek Serv 4K (first version and 2024) and Serv Micro. Millimetres; x = left to right seen from the front, y = up, front towards +z.
   Widths from Teradek's specifications (150 and 105 mm). Panels measured in the straight front and back photos (articles 1595260, 1758728, 1595262), the grooves, end and depth of the
   first version in the drawing of the battery plate installation (article 1547694), the top of the Micro in the mounting photo (article 1566270). */
function Serv(k, id) {
  const s = .05, B = PrismBits(k, s), { T, P, lam, HOLE, BLK, line, tx, G, rb, cy, rg, bx, put } = B, root = new T.Group, PI = Math.PI, sh = P.shape; k.scene.add(root);
  const S = { s1: { w: 150, h: 33, d: 98, r: 7 }, s4: { w: 150, h: 34, d: 98, r: 7 }, sm: { w: 105, h: 24, d: 75, r: 3 } }[id], X = S.w / 2, Y = S.h / 2, Z = S.d / 2, BODY = lam('#1c1d1d', '#030303'), PAN = lam('#17181a', '#020202'), KEY = P.dark('#1b1c1e', .5);
  const F = k.face(root, 'left', 0, 0, Z * s), R = k.face(root, 'right', 0, 0, -Z * s), TP = k.face(root, 'top', 0, Y * s, 0), BT = k.face(root, 'bottom', 0, -Y * s, 0), part = (Fc, n, o, x, y, z = 0, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(Fc, o, x, y, z); };
  /* front display: the lines that the manual pictures, or the screen that is open in the practice page */
  const LINES = { s1: { main: ['Serv-860-XXXXX', 'FW:2.5.2', 'SN:XXXXXXXXXX'] }, s4: { live: ['', 'Teradek Cloud', '4K23-UHD'] }, sm: { wifi: ['Wifi: Serv Micro', '172.16.1.1', ''] } }[id], first = Object.keys(LINES)[0];
  const oled = (w, h, x0, bg) => k.screen(w * s, h * s, 1100, (c, cw, ch, st) => {
    c.fillStyle = bg; c.fillRect(0, 0, cw, ch); c.fillStyle = '#dff1f7'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = `600 ${ch * .27}px "DejaVu Sans Mono",Menlo,Consolas,monospace`;
    const on = st && st.unit == id ? st.fs : first, L = LINES[on]; if (!L) { c.textAlign = 'center'; c.font = `500 ${ch * .2}px sans-serif`; c.fillText('See the practice screen below', cw / 2, ch / 2); return; }
    L.forEach((t, i) => c.fillText(t, cw * x0, ch * (.2 + i * .31)));
    if (id == 'sm') { c.textAlign = 'right'; c.fillText('Press to Cycle >', cw * .965, ch * .82); }
    if (id == 's4') { c.textAlign = 'right'; c.fillText('Playing', cw * .965, ch * .2); c.strokeStyle = '#dff1f7'; c.lineWidth = ch * .04; const x = cw * .065, y = ch * .3; for (const r of [.09, .16, .23]) { c.beginPath(); c.arc(x, y, ch * r, -2.4, -.74); c.stroke(); } c.beginPath(); c.arc(x, y, ch * .03, 0, 7); c.fill(); }
  });
  const text = (Fc, t, h, x, y, o) => put(Fc, tx(t, h, o), x, y, .06), logo = (Fc, o, x, y, z = .06) => put(Fc, o, x, y, z);
  const bnc = () => G(P.bnc(12)), sma2 = (E, zs, y = 0) => { const g = new T.Group; for (const z of zs) { put(g, rg(6.2, 5, .1, HOLE), z, y, 0); put(g, B.sma(), z, y, 0); } part(E, 'sma', g, 0, 0, .02, { zoom: 7 }); };
  if (id != 'sm') { const g = k.face(root, 'top', 0, -Y * s, 0); g.add(rb(S.w, S.d, S.h, S.r, BODY, id == 's4' ? 1.3 : .9)); }

  if (id == 's1') {
    const fx = x => (x - 1002) / 10.15, fy = y => (269.5 - y) / 10.15, rx = x => (x - 1002) / 10.15, ry = y => (730 - y) / 10.15;
    { /* front: oval glossy panel */
      const g = G(rb(115.6, 21.2, .06, 10.6, HOLE)); put(F, g, 0, 0, 0); put(F, rb(115, 20.7, .16, 10.3, P.dark('#0d0e0f', .28)), 0, 0, 0); const z = .17;
      { const d = G(rb(53.2, 10.6, .05, .4, HOLE)); put(d, oled(52.8, 10.2, .165, '#33373a'), 0, 0, .1); part(F, 'oled', d, fx(1008), fy(270), z, { zoom: 5.6 }); }
      const btn = f => { const b = G(rb(14.9, 7.2, .06, 3.5, HOLE)); put(b, rb(14.3, 6.6, .55, 3.2, KEY, .2), 0, 0, .02); put(b, f, 0, 0, .62); return b; };
      part(F, 'menu', btn(G(...[-1.4, 0, 1.4].map(y => line([[-2, y], [2, y]], .5)))), fx(565), fy(268), z, { press: .015 }); part(F, 'sel', btn(line(B.arc(0, 0, 1.6, 0, 2 * PI, 36), .5)), fx(1433), fy(268), z, { press: .015 }); }
    const at = (n, o, x, y, o2) => part(R, n, o, rx(x), ry(y), .04, o2), t = (o, x, y) => logo(R, o, rx(x), ry(y));
    { const g = new T.Group; for (let i = 0; i < 5; i++) put(g, rb(1.9, 20.3, .06, .9, HOLE), rx(346 + i * 21.7) - rx(389), 0, 0); part(R, 'vent', g, rx(389), ry(731), .03); }
    at('lin', B.jack(3.3), 607, 638); at('hp', B.jack(3.3), 736, 638); t(B.lin(), 607, 688); t(B.hp(), 737, 688);
    { const g = new T.Group; for (const x of [877, 1025]) { put(g, P.usbc(), rx(x) - rx(951), 0, 0); t(tx('USB 2.0', 1.35), x, 683); } at('usbc', g, 951, 648); }
    at('sd', B.sd(25.4, 2.6), 1273, 646); t(tx('SD', 1.7), 1273, 683);
    { const g = B.slide(); at('sw', g, 1601, 637); t(line([[0, .7], [0, -.7]], .28), 1549, 638); t(line(B.arc(0, 0, .65, 0, 2 * PI, 20), .24), 1654, 638); t(B.pow(.9), 1600, 691); }
    at('eth', P.rj45(1), 672, 763, { zoom: 5 }); t(B.net(), 670, 848); at('hdmi', P.hdmi(), 951, 745); t(tx('HDMI', 1.7, { w: 700 }), 950, 797);
    at('sdiout', bnc(), 1187, 772); at('sdiin', bnc(), 1368, 772); t(tx('OUT', 1.35), 1181, 866); t(tx('12G-SDI', 1.35), 1272, 866); t(tx('IN', 1.35), 1362, 866);
    at('dc', B.lemo(2, 6.2), 1604, 770); t(tx('7-28V DC', 1.4), 1581, 847); t(tx('3A MAX', 1.4), 1581, 868); t(B.pol(), 1651, 857);
    /* top and bottom cover: 141 x 90.5 mm, 45 degree grooves 10.7 mm apart, a free band in the middle */
    const cover = (Fc, m) => { const g = new T.Group, L = 141, W = 90.5, WH = new T.MeshLambertMaterial({ color: '#1f2021' }); g.add(rb(L, W, 1.3, 4, BODY, .5)); put(g, rb(L - 1.4, W - 1.4, .05, 3.4, WH), 0, 0, 1.3);
      const cut = (u0, u1, c) => { const w = 1.1, v0 = u0 + c, v1 = u1 + c, len = (u1 - u0) * Math.SQRT2, b = rb(len, w, .04, w / 2 - .01, HOLE), um = (u0 + u1) / 2, vm = (v0 + v1) / 2; /* u = from the back to the front, v = from the antennas */ b.rotation.z = PI / 4 * (m > 0 ? 1 : -1); const g2 = new T.Group; g2.add(b); put(g, g2, L / 2 - vm, m * (W / 2 - um), 1.34); };
      for (let n = -8; n <= 12; n++) { const c = 4 + 10.7 * n, a = Math.max(1.5, 1.5 - c), b = Math.min(W - 1.5, L - 1.5 - c); if (b <= a) continue; const gaps = []; if (n == 0) gaps.push([7.8, 15.6]); if (n == -1) gaps.push([19, 27.2]); if (n >= 0 && n <= 4) gaps.push([63 - c, 74 - c]); let q = a; for (const [x, y] of gaps.sort((p, r) => p[0] - r[0])) { if (x > q) cut(q, x, c); q = Math.max(q, y); } if (b > q + 1) cut(q, b, c); }
      for (const x of [-L / 2 + 5, L / 2 - 5]) for (const y of [-W / 2 + 6, W / 2 - 6]) { put(g, cy(2, .08, BLK, { seg: 28 }), x, y, 1.36); put(g, cy(1.1, .05, HOLE, { seg: 6 }), x, y, 1.43); }
      return g; };
    { const g = cover(TP, 1); part(TP, 'cover', g, 0, 0, 0, { zoom: 12 }); const b = cover(BT, -1); part(BT, 'cover', b, 0, 0, 0, { zoom: 12 }); }
    const E = k.face(root, 'rear', X * s, 0, 0); sma2(E, [-29, 29]); put(E, rb(20, 2, .05, .5, HOLE), 0, 0, 0);
  }

  if (id == 's4') {
    const f = 9.92, fx = x => (x - 1124) / f, fy = y => (306 - y) / f, rx = x => (x - 1124) / f, ry = y => (815 - y) / f, SEAM = HOLE;
    put(F, bx(136, .22, .05, SEAM), 0, -Y + 2.9, 0); put(R, bx(136, .2, .05, SEAM), 0, Y - 2.6, 0);
    { const g = new T.Group; for (const [x, y] of [[665, 209], [665, 385], [577, 298], [754, 298], [665, 298]]) { put(g, rb(8, 7.7, .06, 1.7, HOLE), fx(x) - fx(665), fy(y) - fy(298), 0); put(g, rb(7.2, 6.9, .8, 1.4, KEY, .25), fx(x) - fx(665), fy(y) - fy(298), .02); } part(F, 'nav', g, fx(665), fy(298), .02, { zoom: 5, press: .012 }); }
    { const g = G(rb(57.6, 15.8, .05, 2.2, HOLE)); put(g, P.holed(sh(P.rr(57, 15.2, 2)), [P.rr(54.6, 12.8, 1.2).reverse()], .5, BLK, .15), 0, 0, 0); put(g, oled(54.6, 12.8, .025, '#0d1020'), 0, 0, .12); part(F, 'oled', g, fx(1131), fy(299), .02, { zoom: 5.6 }); }
    { const g = G(rg(5.9, 5.5, .1, HOLE)); put(g, cy(5.5, .5, KEY, { top: 5.2, seg: 48 })); put(g, line(B.arc(0, 0, 2.55, 0, 2 * PI, 40), .6, '#a9acae'), 0, 0, .55); part(F, 'menu', g, fx(1523), fy(298), .02, { press: .015 }); }
    { const t = tx('Serv 4K', 3.6, { w: 400, color: '#a9acae' }); t.rotation.z = PI / 2; const g = G(t); put(F, g, fx(1699), fy(305), .06); }
    const at = (n, o, x, y, o2) => part(R, n, o, rx(x), ry(y), .04, o2), t = (o, x, y) => logo(R, o, rx(x), ry(y));
    put(R, line([[rx(1770), ry(680)], [rx(1770), ry(938)], [rx(1755), ry(940)], [rx(668), ry(940)], [rx(648), ry(932)], [rx(640), ry(912)], [rx(640), ry(680)]], .22, '#050506'), 0, 0, .03);
    { const g = new T.Group; put(g, cy(3, .08, HOLE), 0, 0); for (const x of [-5.7, 5.7]) put(g, rb(3.6, 3.2, .06, 1.5, HOLE), x, 0, 0); part(R, 'mnt', g, rx(524), ry(815), .03); t(tx('1/4-20', 1.4), 525, 867); }
    at('lin', B.jack(3.4), 708, 728); at('hp', B.jack(3.4), 833, 728); t(B.lin(), 658, 706); t(B.hp(), 781, 708);
    { const g = new T.Group; for (const x of [968, 1114]) { put(g, P.usbc(), rx(x) - rx(1041), 0, 0); t(tx('USB 2.0', 1.4), x, 703); } at('usbc', g, 1041, 737); }
    at('sd', B.sd(25.4, 2.6), 1360, 736); t(tx('SD', 1.6), 1360, 703);
    { at('sw', B.slide(), 1683, 726); t(line([[0, .7], [0, -.7]], .28), 1628, 727); t(line(B.arc(0, 0, .65, 0, 2 * PI, 20), .24), 1742, 727); t(B.pow(.95), 1684, 780); }
    at('eth', P.rj45(1), 771, 846, { zoom: 5 }); t(B.net(), 768, 925); at('hdmi', P.hdmi(), 1043, 826); t(tx('HDMI   IN', 1.45), 1041, 888);
    at('sdiout', bnc(), 1275, 854); at('sdiin', bnc(), 1452, 854); t(tx('OUT', 1.4), 1197, 926); t(tx('12G-SDI', 1.4), 1358, 926); t(tx('IN', 1.4), 1510, 926);
    at('dc', B.lemo(2, 6.1, '#c81f1f'), 1714, 857); t(tx('7-28V DC', 1.45), 1603, 836); t(tx('3A MAX', 1.45), 1611, 855); t(B.pol(), 1626, 881);
    /* antenna sockets on the left end, seen from the side in the photos: 12.6 mm long, 16.3 mm high */
    { const E = k.face(root, 'front', -X * s, 0, 0), g = new T.Group; for (const z of [-29, 29]) { put(g, cy(8.15, 11.3, KEY, { seg: 48 }), z, 0, 0); put(g, cy(8.15, 1.3, KEY, { top: 6.9, seg: 48 }), z, 0, 11.3); put(g, rg(4.2, 3.2, .1, HOLE), z, 0, 12.6); put(g, cy(3.2, .05, P.GOLD, { seg: 28 }), z, 0, 12.61); put(g, cy(.6, .2, HOLE), z, 0, 12.66); } part(E, 'sma', g, 0, 0, 0, { zoom: 7 }); }
  }

  if (id == 'sm') {
    const f = 14.16, fx = x => (x - 1008) / f, fy = y => (277 - y) / f, rx = x => (x - 1010) / f, ry = y => (731 - y) / f;
    /* outline from the front: small cut corners on top, round corners below; the front and back edges on top are rounded */
    { const a = [[-X + 1.6, Y], [-X, Y - 1.6], ...B.arc(-X + 5.6, -Y + 5.6, 5.6, PI, 1.5 * PI, 10), ...B.arc(X - 5.6, -Y + 5.6, 5.6, 1.5 * PI, 2 * PI, 10), [X, Y - 1.6], [X - 1.6, Y]], g = k.face(root, 'left', 0, 0, -Z * s); g.add(P.pl(a, S.d, BODY, 1.4)); }
    /* shade of the rounded upper edge, as in the photos */
    for (const [Fc] of [[F], [R]]) put(Fc, bx(S.w - 4, 3.6, .04, lam('#2a2b2c')), 0, Y - 3.4, 0);
    { const g = G(cy(6.5, .06, HOLE, { seg: 56 })), d = P.dark('#121314', .45); put(g, rg(6.5, 5.6, .25, BLK), 0, 0, 0); put(g, cy(4.9, .5, d, { seg: 48 }), 0, 0, .06); put(g, cy(4.9, .7, d, { top: 3.2, seg: 48 }), 0, 0, .56); part(F, 'menu', g, fx(503), fy(265), .04, { press: .02 }); }
    { const g = G(rb(52.6, 13.6, .06, 2, HOLE)); put(g, P.holed(sh(P.rr(52, 13, 1.8)), [P.rr(50, 11.6, 1.2).reverse()], .4, BLK, .12)); put(g, oled(50, 11.6, .02, '#34383a'), 0, 0, .1); part(F, 'oled', g, fx(1018), fy(267), .04, { zoom: 4.8 }); }
    { const g = G(cy(6.4, .06, HOLE, { seg: 56 })), d = P.dark('#101112', .5); put(g, rg(6.3, 3.6, .22, BLK), 0, 0, .02); put(g, cy(2.9, 1.8, d, { seg: 40 }), 0, 0, .06); put(g, rg(2.9, 2.2, .3, d), 0, 0, 1.8); part(F, 'joy', g, fx(1521), fy(264), .04, { press: .02 }); }
    const at = (n, o, x, y, o2) => part(R, n, o, rx(x), ry(y), .04, o2), t = (o, x, y) => logo(R, o, rx(x), ry(y));
    { const h = () => { const g = P.hdmi(); g.scale.setScalar(.98); return G(g); }; at('hdmi', h(), 487, 751); at('hdmio', h(), 749, 751); t(tx('IN', 1.35), 481, 833); t(tx('HDMI', 1.35), 611, 833); t(tx('OUT', 1.35), 743, 833); }
    at('lin', B.jack(3), 959, 769); t(B.lin(), 955, 833); { const j = P.rj45(1); j.scale.setScalar(.95); j.rotation.z = PI; at('eth', G(j), 1177, 729, { zoom: 4.6 }); t(B.net(), 1168, 833); }
    { const g = G(cy(3.1, .06, HOLE, { seg: 40 })); put(g, rg(3.1, 2.75, .4, BLK)); put(g, cy(1.3, .8, P.NI, { seg: 28 })); put(g, cy(.7, .05, HOLE, { seg: 20 }), 0, 0, .8); at('dc', g, 1394, 729); t(tx('6-28V', 1.35), 1388, 806); t(tx('2A', 1.35), 1386, 833); }
    { const g = G(rb(4.6, 6, .06, .7, HOLE)); put(g, rb(2.8, 2.8, 1.3, .4, KEY, .2), 0, .9, 0); for (const y of [.4, 1.2]) put(g, bx(2.2, .2, .15, BLK), 0, y, 1.35); at('sw', g, 1588, 730); t(tx('ON', 1.35), 1584, 674); t(tx('OFF', 1.35), 1582, 786); }
    /* top: bay for a camera battery */
    { const g = new T.Group, WH = new T.MeshLambertMaterial({ color: '#242526' }), D = new T.MeshLambertMaterial({ color: '#0e0f10' }), px = v => X - v, cxm = (46.3 - 30.7) / 2; put(TP, rb(S.w - 4.5, S.d - 4, .04, 1.4, WH), 0, 0, 0);
      const q = new T.Group; put(q, P.holed(sh(P.rr(78, 40.5, .8)), [P.rr(77, 39.5, .5).reverse()], .12, BLK, .03)); put(q, rb(77, 39.5, .03, .5, D), 0, 0, .02); put(q, rb(67.5, 36, .03, 2, WH), 3.2, 0, .04); put(q, rb(8.4, 33, .03, .3, P.ink('#08090a')), -33.5, 0, .08);
      for (const y of [-15.4, 15.4]) put(q, bx(7, 1.3, .2, P.GOLD), -33.5, y, .1); put(q, bx(2.2, 1, .2, P.GOLD), -36, -8.6, .1); put(q, bx(9.5, 2.6, .1, HOLE), -3.6, -18.4, .07); put(q, bx(4.4, 2, .1, HOLE), -13.6, -18.4, .07); put(q, bx(5.6, 2, .1, HOLE), -14.4, 18.4, .07);
      part(TP, 'bat', q, cxm, 0, .05, { zoom: 7 });
      const l = (a, h, y, w, c) => { const m = tx(a, h, { w, color: c }); m.rotation.z = -PI / 2; put(TP, G(m), px(98), y, .08); }; l('TERADEK', 3.9, 12, 700, '#e6e8e9'); l('Serv Micro', 2.3, -14.8, 400, '#b9bcbe');
      const n = new T.Group; put(n, line([[-7.2, 0], [-7.2, 5], [7.2, 5], [7.2, 0]], .25, '#050506')); put(TP, n, rx(922) * -1, Z - 6, .06); put(R, line([[-7.2, 5.6], [-7.2, 1.2], [-6, 0], [6, 0], [7.2, 1.2], [7.2, 5.6]], .3, '#050506'), rx(922), ry(646), .07); }
    const E = k.face(root, 'rear', X * s, 0, 0); { const g = new T.Group; for (const z of [-26.6, 26.6]) put(g, B.sma(), z, 0, 0); part(E, 'sma', g, 0, (277 - 236) / f, .02, { zoom: 6 }); }
  }
  P.backlight(root); P.finish(root);
}
