/* 3D model of the Dejero EnGo mobile transmitters. Millimetres; the unit stands up: x = left to right seen from the screen, y = up, screen towards +z.
   Sizes from Dejero: EnGo 3 and 3x 156 x 98 x 251, the others 142 x 84 x 218. Everything else measured in the straight photos on dejero.com: sides 3.9 (EnGo 3, 3x) and 3.876 dots per mm, front 6.65. */
function DejeroEnGo(k, id) {
  const T = k.T, s = .03, B = PrismBits(k, s), { P, lam, HOLE, BLK, line, dot, arc, sq, tx, poly, G, cy, rg, rb, bx, put } = B, PI = Math.PI, root = new T.Group; k.scene.add(root);
  const big = id == '3' || id == '3x', old = id == '260', CAP = lam('#232427'), BODY = lam('#1c1d1f'), BW = 137, BD = 80, H = big ? 251 : 218, CW = big ? 156 : 142, CD = big ? 98 : 84, CH = big ? 42.5 : 34.7, FT = big ? 6.5 : 0, INK = '#e9ebec';
  const L = k.face(root, 'front', -BW / 2 * s, 0, 0), R = k.face(root, 'rear', BW / 2 * s, 0, 0), F = k.face(root, 'left', 0, 0, BD / 2 * s), K = k.face(root, 'right', 0, 0, -BD / 2 * s);
  { const g = k.face(root, 'top', 0, (-H / 2 + 20) * s, 0); g.add(P.pl(P.rr(BW, BD, 2.5), H - 40, BODY, 0)); }
  /* antenna end caps: both ends form one part */
  { const caps = new T.Group; for (const up of [1, -1]) { const g = k.face(caps, up > 0 ? 'top' : 'bottom', 0, 0, 0), z0 = H / 2 - FT - CH, a = CW / 2, b = CD / 2;
      if (big) { put(g, P.rb(CW, CD, CH, 8, CAP, 1.6), 0, 0, z0); put(g, rb(CW - 5, CD - 5, 1.4, 7, HOLE), 0, 0, z0 - 1); for (const x of [-1, 1]) for (const y of [-1, 1]) { put(g, rb(21.5, 17.5, 3, 3.5, CAP, .4), x * (a - 11.6), y * (b - 9.6), z0 + CH); put(g, rb(20.5, 16.5, 3.6, 3.5, CAP, .6), x * (a - 11), y * (b - 9), z0 + CH + 2.9); } }
      else { const N = (n, half) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * 10), w = 2.7, d = 5, o = []; const e = (n, len, f) => { o.push(f(-len + 5, 0)); for (const c of N(n)) o.push(f(c - w, 0), f(c - w, d), f(c + w, d), f(c + w, 0)); o.push(f(len - 5, 0)); };
        e(6, a, (u, q) => [u, -b + q]); e(3, b, (u, q) => [a - q, u]); e(6, a, (u, q) => [-u, b - q]); e(3, b, (u, q) => [-a + q, -u]);
        const put2 = (sh, z, h) => { const m = P.pl(sh, h, CAP, .5); m.traverse(q => { const p = q.geometry?.attributes.position; if (!p) return; for (let i = 0; i < p.count; i++) { const t = (z + p.getZ(i) / s) / CH, f = 1 - .021 * t; p.setX(i, p.getX(i) * f); p.setY(i, p.getY(i) * (1 - .036 * t)); } q.geometry.computeVertexNormals(); }); put(g, m, 0, 0, z0 + z); };
        put2(P.rr(CW, CD, 5), 0, 10.6); put2(o, 10.4, 24); put(g, P.rb(CW - 13, CD - 13, 21, 4, P.dark('#0c0c0d', .8)), 0, 0, z0 + 11); } }
    k.part('cap', caps, { zoom: 15 }); root.add(caps); }
  const scr = (r = 2.6, m) => { const g = G(rg(r + .5, r, .1, HOLE)); g.add(cy(r, .5, m || P.dark('#1d1e20', .4), { top: r * .85, seg: 28 })); for (const w of [[r * 1.1, r * .24], [r * .24, r * 1.1]]) put(g, bx(w[0], w[1], .1, HOLE), 0, 0, .5); return g; };
  const side = (F, cx, sc) => ({ at: (o, x, y, z = .05) => put(F, o, (x - cx) / sc, (500 - y) / sc, z), part: (n, o, x, y, o2 = {}) => { k.part(n, o, { zoom: 5, ...o2 }); put(F, o, (x - cx) / sc, (500 - y) / sc, 0); }, txt: (a, h, x, y, dir, o = {}) => { const m = tx(a, h, o); m.rotation.z = dir * PI / 2; put(F, m, (x - cx) / sc, (500 - y) / sc, .08); } }), rot = (o, a) => { const g = G(o); o.rotation.z += a; return g; }, sc = big ? 3.9 : 3.876;
  const net = () => { const g = new T.Group, q = (x, y) => put(g, line([[-1, .8], [1, .8], [1, -.8], [-1, -.8], [-1, .8]], .3), x, y); q(0, 1.7); q(-1.7, -1.7); q(1.7, -1.7); g.add(line([[0, .9], [0, 0]], .3)); g.add(line([[-1.7, -.9], [-1.7, 0], [1.7, 0], [1.7, -.9]], .3)); return g; };
  /* the SDI connectors lie in a round recess, level with the side */
  const bnc = () => { const g = new T.Group; g.add(cy(8.1, .08, HOLE, { seg: 44 })); put(g, rg(5.4, 4.6, .8, P.NI), 0, 0, .05); put(g, cy(4.6, .1, P.dark('#77787a', .5), { seg: 40 }), 0, 0, .08); for (const x of [-5.9, 5.9]) put(g, cy(.8, .5, P.NI, { seg: 14 }), x, 0, .1); put(g, cy(3, .5, P.dark('#d8d4c8', .7), { seg: 36 }), 0, 0, .1); put(g, cy(.9, .3, P.GOLD, { seg: 16 }), 0, 0, .6); return g; }, supp = (D, x, y, dir) => { D.txt('24/7', 4.4, x, y, dir, { w: 400 }); D.txt('support', 2.7, x + (dir > 0 ? 15 : -15), y, dir, { w: 400 }); };
  /* left side, seen from the left; the screen is on the right */
  const A = side(L, 427, sc), sim = (m) => { const g = new T.Group; g.add(rb(9.2, 64, .12, .3, P.dark('#101112', .6))); for (const y of [32.2, -32.2]) { const t = new T.Group; t.add(rg(6, 5.4, .08, HOLE)); t.add(cy(5.4, 5.6, m, { top: 5.2, seg: 44 })); for (let i = 0; i < 28; i++) { const a = i * PI / 14, b = bx(.35, .35, 4.4, m); put(t, b, Math.cos(a) * 5.4, Math.sin(a) * 5.4, 2.6); } put(t, cy(2.6, .3, m, { seg: 28 }), 0, 0, 5.6); for (const w of [[2.8, .6], [.6, 2.8]]) put(t, bx(w[0], w[1], .1, HOLE), 0, 0, 5.92); put(g, t, 0, y); } return g; };
  const jack = () => { const g = new T.Group; g.add(cy(3.6, .06, HOLE, { seg: 32 })); g.add(rg(2.9, 1.9, 1, P.dark('#4b4d50', .4))); g.add(cy(1.9, .1, HOLE, { seg: 28 })); return g; };
  if (!old) {
    put(L, line([[-34.6, 67.7], [36, 67.7], [36, -67.9], [-34.6, -67.9], [-34.6, 67.7]], .25, '#060607'), 0, 0, .04);
    for (const [x, y] of [[305, 251], [549, 221], [549, 252], [308, 502], [550, 502], [310, 749], [553, 749], [553, 779]]) A.at(scr(), x, y);
    A.part('sim', sim(P.dark('#85898c', .35)), 434, 468.5, { zoom: 8 }); for (const y of [395, 539]) A.at(scr(2.4), 472, y);
    A.part('ifb', jack(), 479, 286); A.part('com', jack(), 479, 343); A.txt('IFB', 2.4, 508, 285, 1); A.txt('INTERCOM', 2.4, 508, 344, 1); A.txt('SIM MODULE', 2.4, 473, 468, 1);
    if (id != '3x') { A.part('hdmi', rot(P.hdmi(), PI / 2), 395, 469); for (const y of [415, 521]) A.at(scr(2.2), 395, y); A.txt('HDMI IN', 2.4, 372, 469, 1); A.txt('Dejero', 6.6, 328, 365, 1, { w: 700 }); supp(A, 512, 713, 1); if (id != '263') { A.part('sdi', bnc(), 365, 661); A.txt('SDI IN', 2.4, 414, 661, 1); } }
    else { const g = new T.Group; g.add(line([[-8.5, -6.9], [-8.5, 59.6], [-6.9, 60.4], [10.6, 60.4], [12.2, 59.6], [12.2, -59.6], [10.6, -60.8], [-6.9, -60.8], [-8.5, -59.6], [-8.5, -35.4]], .3)); put(L, g, -17.6, 0, .08);
      [['sdid', 'D', 44.9], ['sdic', 'C', 19.5], ['sdib', 'B', -5.6], ['sdia', 'A', -42]].forEach(([n, a, y]) => { const b = bnc(); k.part(n, b, { zoom: 5 }); put(L, b, -16, y, 0); const t = tx(a, 2.4); t.rotation.z = PI / 2; put(L, t, -16, y - (a == 'A' ? 13.6 : 11.8), .08); });
      A.txt('(12G)', 2.4, 427 - 13 * sc, 500 + 55.6 * sc, 1); A.txt('SDI IN', 2.4, 427 - 26.2 * sc, 500 + 21 * sc, 1); A.txt('Dejero', 6.6, 427 + 7.7 * sc, 500 + 46.4 * sc, 1, { w: 700 }); supp(A, 427 + 21.8 * sc, 500 + 54.6 * sc, 1); }
  } else {
    for (const y of [224, 500, 777]) A.at(scr(2.6, P.dark('#161718', .5)), 549, y);
    A.part('sim', sim(P.dark('#1a1b1c', .55)), 434, 467, { zoom: 8 }); A.txt('SIM MODULE', 2.4, 461, 442, -1);
    { const g = new T.Group, h = cy(8, 1.6, P.NI, { seg: 6 }); h.rotation.z = .25; g.add(h); put(g, rg(6.2, 4.2, 5, P.dark('#5b5d60', .35)), 0, 0, 1.6); put(g, cy(4.2, .3, HOLE), 0, 0, 1.8); for (const [x, y] of [[-1.6, 1], [1.6, 1], [0, -1.8]]) put(g, cy(.5, 3, P.GOLD, { seg: 14 }), x, y, 1.9); A.part('ifb', g, 463, 289); A.txt('IFB OUT', 2.6, 513, 291, -1); }
    A.part('sdi', bnc(), 388, 670); A.txt('SDI IN', 2.6, 438, 669, -1); A.part('hdmi', rot(P.hdmi(), -PI / 2), 479, 670); A.txt('HDMI IN', 2.6, 511, 669, -1);
  }
  /* right side, seen from the right; the screen is on the left */
  const D = side(R, old ? 232 : 234, sc), usb = () => { const g = new T.Group; for (const x of [-4.1, 4.1]) { const u = B.usbA('#1f62c4'); u.scale.setScalar(.9); u.rotation.z = PI / 2; put(g, u, x, 0, 0); } return g; }, eth = () => { const g = new T.Group; g.add(rb(11.4, 29.2, .1, .4, HOLE)); for (const y of [7.2, -7.2]) { const e = P.rj45(1); e.scale.setScalar(.78); e.rotation.z = PI / 2; put(g, e, 0, y, 0); } return g; };
  const barrel = () => { const g = new T.Group; put(g, rg(6, 5.4, .3, HOLE)); g.add(rg(5.4, 3, 4.6, P.NI)); for (let i = 0; i < 4; i++) put(g, rg(5.6, 5.2, .4, P.NI), 0, 0, 1 + i); put(g, cy(3, .2, HOLE)); put(g, cy(1.1, 3.6, P.GOLD, { seg: 20 }), 0, 0, .2); return g; };
  if (!old) {
    for (const [x, y] of [[108, 222], [109, 503], [112, 782]]) D.at(scr(), x, y); D.part('usb', usb(), 200.5, 306); D.part('eth', eth(), 199, 421); D.part('hout', rot(P.hdmi(), -PI / 2), 182, 532); D.at(scr(2.2), 217, 532); D.part('dc', barrel(), 190, 652);
    { const u = B.usbs(); u.rotation.z = -PI / 2; D.at(u, 243, 318); D.txt('SS', 2.4, 243, 297, -1); const n = net(); n.rotation.z = -PI / 2; D.at(n, 253, 423); } D.txt('PORT1', 2.4, 231, 391, -1); D.txt('PORT2', 2.4, 231, 451, -1); D.txt('HDMI OUT', 2.4, 153, 533, -1); D.txt('DC IN', 2.4, 221, 652, -1);
  } else {
    for (const [x, y] of [[109, 222], [353, 222], [109, 501], [353, 501], [109, 778], [353, 778]]) D.at(scr(2.6, P.dark('#161718', .5)), x, y); D.part('usb', usb(), 198, 323); D.part('eth', eth(), 196, 438); D.part('dc', barrel(), 187, 650);
    { const g = new T.Group, o = [[-3.9, 2], [3.9, 2], [3.9, -.9], [2.7, -2], [-2.7, -2], [-3.9, -.9]]; g.add(P.pl(o.map(p => [p[0] * 1.12, p[1] * 1.2]), .06, HOLE)); put(g, P.holed(P.shape(o), [o.map(p => [p[0] * .88, p[1] * .78]).reverse()], .6, P.NI, .05)); put(g, bx(4.6, .7, .5, BLK), 0, .1, .2); D.part('hout', rot(g, -PI / 2), 179, 546); }
    { const u = B.usbs(); u.rotation.z = -PI / 2; D.at(u, 246, 334); D.txt('SS', 2.4, 246, 312, -1); const n = net(); n.rotation.z = -PI / 2; D.at(n, 256, 440); } D.txt('PORT1', 2.4, 233, 408, -1); D.txt('PORT2', 2.4, 233, 470, -1); D.txt('DP OUT', 2.6, 206, 548, -1); D.txt('DC IN', 2.6, 226, 650, -1); D.txt('Dejero', 6.6, 335, 362, -1, { w: 700 }); supp(D, 340, 552, -1);
  }
  /* front */
  { const g = new T.Group; g.add(rb(109.4, 64.4, .25, 1, HOLE)); const m = k.screen(106.6 * s, 62.2 * s, 1100, (c, w, h, st) => ENGO_UI(c, w, h, id, st.id == null || st.id == id ? st.on : '')); put(g, m, 0, 0, .32); k.part('lcd', g, { zoom: 9 }); put(F, g, 1, 33, 0); }
  { const g = new T.Group; if (!old) { put(g, rb(110, 16, .3, .4, P.dark('#1a1c1e', .5)), .5, 0, 0); } const a = tx('Dejero', 7, { w: 700, color: '#d6e2ea' }), b = tx({ '3x': 'EnGo 3x', 3: 'EnGo 3', 265: 'EnGo 265', 263: 'EnGo 263', 260: 'EnGo' }[id], 7, { w: 400, color: '#d6e2ea' }); put(g, a, -36, .3, .4); put(g, b, { '3x': -2.2, 3: -3.8, 265: .3, 263: .3, 260: -6 }[id], .3, .4); if (big) put(g, tx('5G', 7, { w: 800, color: '#d6e2ea' }), 44, .3, .4); if (id == '3x') { put(g, line([[-4, 3], [4, 3], [4, -3], [-4, -3], [-4, 3]], .35, '#d6e2ea'), 29, .2, .4); put(g, tx('4K', 3.2, { color: '#d6e2ea' }), 29, .9, .42); put(g, tx('ULTRA HD', 1.1, { color: '#d6e2ea' }), 29, -1.9, .42); } put(F, g, 0, -13.4, 0); }
  { const g = G(rg(5.3, 4.6, .8, P.dark('#0d0e0f', .4)), cy(4.6, 1.1, P.dark('#141517', .45), { top: 4.3 })), r = rg(3.7, 2.7, .12, P.ink('#29a4e6')); P.flat(r); put(g, r, 0, 0, 1.12); put(g, line([[0, .8], [0, 3.6]], 1.5, '#141517'), 0, 0, 1.3); put(g, line([[0, 1], [0, 3.6]], .7, '#29a4e6'), 0, 0, 1.36); k.part('pow', g, { zoom: 5, press: .02 }); put(F, g, -51.7, -35.5, 0); }
  put(F, old ? dot(.6, '#050506') : dot(1.1, '#c9ccce'), 56.8, -35.6, .1);
  /* back: only pictured for the EnGo 3x */
  if (big) { put(K, line([[-53.5, 71], [53.5, 71], [53.5, -72], [-53.5, -72], [-53.5, 71]], .3, '#060607'), 0, 0, .05); for (const x of [-1, 1]) for (const [X, y] of [[57, 64.7], [48, 47], [48, -51], [57, -66.7]]) put(K, scr(X == 57 ? 1.9 : 2.6), x * X, y, .05); }
  P.backlight(root); P.finish(root);
}
