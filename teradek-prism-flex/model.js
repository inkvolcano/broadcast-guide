/* 3D model of the Teradek Prism Flex, first version (855/875) and Mk II (856/858). Millimetres; x = left to right seen from the front, y = up, front towards +z.
   Width 162 mm from Teradek's specifications. Panels measured in the straight photos of the two quick start guides (first version 6.0, Mk II 7.3 dots per mm) and in the photo of the Mk II from above. */
function PrismFlex(k, id) {
  const s = .05, B = PrismBits(k, s), { T, P, lam, HOLE, BLK, line, tx, G, rb, cy, rg, bx, put } = B, root = new T.Group; k.scene.add(root); const PI = Math.PI, sh = P.shape, m2 = id == 'mk2', W = 162, H = m2 ? 28.6 : 32.3, D = m2 ? 101 : 92, X = W / 2, Z = D / 2, Y = H / 2;
  const BODY = m2 ? lam('#222322', '#040404') : lam('#131312'), PAN = m2 ? lam('#1c1d1c', '#030303') : lam('#0f0f0e'), SEAM = P.ink('#08080a');
  const oled = (w, h, f) => k.screen(w * s, h * s, 1200, (c, cw, ch) => { c.fillStyle = m2 ? '#17191c' : '#2c3033'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#dff1f4'; f(c, cw, ch); });
  const F = k.face(root, 'left', 0, 0, Z * s), R = k.face(root, 'right', 0, 0, -Z * s), part = (Fc, n, o, x, y, z = 0, o2 = {}) => { k.part(n, o, { zoom: 4.6, ...o2 }); put(Fc, o, x, y, z); };
  if (!m2) {
    const g = k.face(root, 'left', 0, 0, -Z * s); g.add(rb(W, H, D, 8, BODY, .8));
    put(F, rb(W - 4, H - 4, .12, 6.6, SEAM), 0, 0, 0); put(F, rb(W - 4.6, H - 4.6, .2, 6.4, PAN), 0, 0, 0); put(R, rb(W - 4, H - 4, .12, 6.6, SEAM)); put(R, rb(W - 4.6, H - 4.6, .2, 6.4, PAN));
    const BT = k.face(root, 'bottom', 0, -Y * s, 0); for (const x of [-66, 66]) for (const y of [-34, 34]) put(BT, cy(5, 1.1, BLK), x, y, 0);
    const fx = x => (x - 630) / 6.03, fy = y => (152 - y) / 6.03, rx = x => (x - 627.5) / 6, ry = y => (414 - y) / 6, z = .2;
    put(F, tx('TERADEK', 2.7, { w: 700 }), fx(318), fy(151), .26);
    { const g = G(rb(54.6, 13.4, .08, 1.2, HOLE)); put(g, rb(54, 12.8, .12, 1, P.dark('#1d2022', .2)), 0, 0, .02); const m = oled(52.6, 12, (c, w, h) => { c.font = `600 ${h * .27}px "DejaVu Sans Mono",Menlo,Consolas,monospace`; c.textBaseline = 'middle'; c.fillText('AUTO(4K60-UHD)', w * .01, h * .19); c.fillText('Video: HEVC (4K60)', w * .045, h * .52); c.fillText('Audio: Embd, 512kbps', w * .045, h * .84); c.fillRect(w * .92, h * .1, w * .035, h * .17); c.fillRect(w * .88, h * .165, w * .1, h * .045); }); put(g, m, 0, 0, .18); part(F, 'oled', g, 0, 0, z, { zoom: 5.6 }); }
    { const g = G(rg(6.9, 6.5, .1, HOLE)), d = P.dark('#1a1b1d', .35); put(g, cy(6.5, .5, d, { top: 6.2, seg: 56 })); put(g, rg(6.1, 5, .35, P.dark('#141517', .4)), 0, 0, .4); put(g, cy(5, .1, P.dark('#0d0e0f', .3), { seg: 48 }), 0, 0, .45); part(F, 'menu', g, fx(952), fy(153), z, { press: .025 }); }
    const at = (n, o, x, y, o2) => part(R, n, o, rx(x), ry(y), z, o2), t = (o, x, y) => put(R, o, rx(x), ry(y), .26);
    { const g = new T.Group; for (const x of [190, 1064]) put(g, B.sma(), rx(x), ry(364), 0); part(R, 'sma', g, 0, 0, z, { zoom: 9 }); }
    at('lin', B.jack(), 400, 371); at('hp', B.jack(), 473, 371); t(B.lin(), 401, 398); t(B.hp(), 473, 398);
    { const g = new T.Group; for (const x of [553, 637]) { put(g, P.usbc(), rx(x) - rx(595), 0, 0); t(tx(x < 600 ? '1' : '2', 1.6), x, 354); t(tx('USB 2.0', 1.5), x, 396); } at('usbc', g, 595, 376); }
    at('sd', B.sd(25), 780, 373); t(tx('SD', 1.6), 780, 396); { const g = B.slide(); at('sw', g, 967, 370); t(line([[0, .8], [0, -.8]], .3), 945, 370); t(line(B.arc(0, 0, .75, 0, 2 * PI, 20), .26), 994, 370); t(B.pow(.95), 967, 396); }
    { const g = new T.Group; for (const x of [309, 437]) { put(g, P.rj45(1), rx(x) - rx(373), 0, 0); t(tx(x < 400 ? '1' : '2', 1.6), x, 491); } at('eth', g, 373, 443, { zoom: 5.4 }); t(B.net(), 373, 491); }
    at('hdmi', P.hdmi(), 595, 434); t(tx('HDMI', 1.6, { w: 700 }), 595, 459);
    { const a = new T.Group; a.add(P.bnc(12)); at('sdiout', a, 728, 447); const b = new T.Group; b.add(P.bnc(12)); at('sdiin', b, 832, 447); t(tx('A', 1.5), 728, 498); t(tx('12G-SDI', 1.5), 780, 498); t(tx('B', 1.5), 832, 498); }
    at('dc', B.lemo(2), 968, 447); t(tx('6-28V DC', 1.4), 955, 488); t(tx('3A MAX', 1.4), 956, 498); t(B.pol(), 990, 492);
    for (const d of [0, 1]) for (let i = 0; i < 7; i++) { const a = [0, 0, 0, 1, 1, 2, 4][i], w = 11 - a, x = (d ? 1052 : 200); put(R, rb(w, 1.1, .05, .5, HOLE), rx(x) + (d ? -a / 2 : a / 2), ry(408 + i * 13), z); }
  } else {
    /* outline of the ends seen from above: x to the right, y = -z; 24 fins on each side */
    
    for (const d of [-1, 1]) {
      const g = k.face(root, 'top', 0, -Y * s, 0), xi = 55.9, a = 34.6, q = [[xi, Z], ...B.arc(X - 9.5, Z - 9.5, 9.5, PI / 2, 0, 10), [X, a - 1]]; for (let y = a - 1; y > -a + 2; y -= 3.35) q.push([X, y], [X, y - 1.5], [X - 2.6, y - 1.7], [X - 2.6, y - 3.2]); q.push([X, -a], ...B.arc(X - 9.5, 9.5 - Z, 9.5, 0, -PI / 2, 10), [xi, -Z]);
      const pts = q.map(([x, y]) => [x * d, y]); if (d > 0) pts.reverse(); const hole = (x, y, r) => { const h = B.arc(x * d, y, r, 0, 2 * PI, 28).slice(0, -1); return d > 0 ? h : h.reverse(); }, vents = Array.from({ length: 9 }, (_, i) => { const y = 14.6 - i * 3.35, v = [[57 * d, y], [57 * d, y - 1.7], [72.6 * d, y - 1.7], [72.6 * d, y]]; return v; });
      const o = P.holed(sh(pts), [hole(73, 42, 3.2), hole(73, -42.4, 3.2), ...vents], H, BODY, 0); g.add(o); put(g, rb(16, 34, 1, .5, HOLE), 65 * d, -.6, 3);
      for (let y = a - 4.4; y > -a + 3; y -= 3.35) for (const zt of [H + .02]) put(g, bx(16.5, .5, .03, SEAM), 65.6 * d, y + .7, zt);
    }
    const mid = k.face(root, 'top', 0, -Y * s, 0); mid.add(rb(111.4, D, H, .6, BODY, .4)); for (const d of [-1, 1]) put(mid, bx(.3, D, .06, SEAM), d * 55.9, 0, H);
    const BT = k.face(root, 'bottom', 0, -Y * s, 0); for (const x of [-62, 62]) put(BT, rb(8, 70, .8, 2, BLK), x, 0, 0);
    { const g = new T.Group; for (const x of [-73, 73]) for (const y of [42, -42.4]) put(g, rg(3.9, 3.2, .12, BLK), x, y, 0); const TF = k.face(root, 'top', 0, Y * s, 0); k.part('mnt', g, { zoom: 11 }); put(TF, g, 0, 0, .02); }
    const f = 7.31, fx = x => (x - 656) / f, fy = y => (740 - y) / f, rx = x => (x - 652) / f, ry = y => (1047 - y) / f;
    { const g = G(cy(8.3, .1, P.dark('#0b0c0d', .5), { seg: 60 })); put(g, rg(8.6, 8.2, .14, BLK)); const c = G(cy(5.2, 1.3, P.dark('#141517', .5), { top: 4.9, seg: 48 })); put(c, line(B.arc(0, 0, 2.3, 0, 2 * PI, 40), .5), 0, 0, 1.36); g.add(c); part(F, 'menu', g, fx(243), fy(740), .02, { press: .025 }); }
    { const g = G(rb(58.3, 22.2, .1, 3.4, P.dark('#0b0c0d', .5))); put(g, rb(55, 19.2, .2, 2, P.dark('#090a0b', .12)), 0, 0, .02); const m = oled(52, 11.4, (c, w, h) => { c.font = `600 ${h * .28}px "DejaVu Sans Mono",Menlo,Consolas,monospace`; c.textBaseline = 'middle'; c.textAlign = 'right'; c.fillText('Playing', w * .93, h * .19); c.textAlign = 'left'; c.fillText('Teradek Cloud', w * .06, h * .52); c.fillText('4K60-UHD', w * .06, h * .84); const x = w * .1, y = h * .3; c.lineWidth = h * .035; c.strokeStyle = '#dff1f4'; for (const r of [.08, .15, .22]) { c.beginPath(); c.arc(x, y, h * r, -2.4, -.74); c.stroke(); } const q = (a, b) => c.fillRect(w * a, h * b, w * .022, h * .09); q(.19, .08); q(.166, .22); q(.19, .22); q(.214, .22); c.fillRect(w * .2, h * .15, 3, h * .08); }); put(g, m, 0, 2.2, .24); put(g, tx('TERADEK', 2.5, { w: 700 }), -14.8, -6.6, .24); put(g, tx('Prism Flex', 1.9, { w: 400 }), 17.4, -6.8, .24); part(F, 'oled', g, fx(557), fy(741), .02, { zoom: 5.8 }); }
    { const g = new T.Group, D1 = P.dark('#0d0e0f', .55), K = P.dark('#17181a', .5), c = []; for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const l = [[a * 14.8, b * 3], [a * 13, b * 4.7], [a * 8, b * 5], [a * 5.6, b * 7], [a * 5.2, b * 13.6]]; c.push(...(a * b > 0 ? l : l.reverse())); } g.add(P.pl(c, .08, D1)); [['up', 0, 8.3], ['dn', 0, -8.3], ['lt', -8.75, 0], ['rt', 8.75, 0], ['ok', 0, 0]].forEach(([n, x, y]) => put(g, rb(6.8, 6.6, 1.3, 1.1, K, .3), x, y, .05)); part(F, 'nav', g, fx(920), fy(740), .02, { press: .015 }); }
    const at = (n, o, x, y, o2) => part(R, n, o, rx(x), ry(y), .05, o2), t = (o, x, y) => put(R, o, rx(x), ry(y), .1);
    { const g = new T.Group; for (const x of [190, 1110]) put(g, B.sma(), rx(x), ry(992), 0); part(R, 'sma', g, 0, 0, .05, { zoom: 9 }); }
    at('usb5', B.lemo(5, 6.2, '#d9b400'), 314, 987); t(tx('USB', 1.7), 248, 995); at('usba', B.usbA(), 443, 980); t(B.usbs(), 443, 1019); at('lin', B.jack(3.4), 558, 990); at('hp', B.jack(3.4), 649, 990); t(B.lin(), 560, 1030); t(B.hp(), 650, 1030);
    at('sd', B.sd(26.5, 3), 805, 993); t(tx('SD', 1.7), 805, 1025); at('sw', B.slide(), 999, 988); t(line(B.arc(0, 0, .7, 0, 2 * PI, 20), .26), 966, 1028); t(B.pow(1), 997, 1028); t(line([[0, .8], [0, -.8]], .3), 1028, 1028);
    { const g = new T.Group; for (const x of [238, 393]) { const j = P.rj45(1); j.scale.setScalar(.94); put(g, j, rx(x) - rx(315.5), 0, 0); t(B.net(), x - 4, 1133); t(tx(x < 300 ? '1' : '2', 1.7), x + 21, 1133); } at('eth', g, 315.5, 1080, { zoom: 5.4 }); }
    at('hdmi', P.hdmi(), 586, 1066); t(tx('HDMI', 1.6), 573, 1108); t(tx('IN', 1.6), 611, 1108);
    { const a = new T.Group; a.add(B.gold(P.bnc(12))); at('sdiout', a, 752, 1088); const b = new T.Group; b.add(B.gold(P.bnc(12))); at('sdiin', b, 879, 1088); t(tx('OUT', 1.5), 680, 1135); t(tx('12G-SDI', 1.5), 815, 1136); t(tx('IN', 1.5), 940, 1135); }
    at('dc', B.lemo(2, 6.3, '#c81f1f'), 1027, 1080); t(tx('7-28V DC', 1.5), 1110, 1066); t(tx('25 W', 1.5), 1097, 1082); t(B.pol(), 1090, 1101);
  }
  P.backlight(root); P.finish(root);
}
