/* Matrox Maevex 7112A and 7112H, 139.7 x 31.8 x 183.1 mm (page 57 of the user guide). 0.09 units per mm.
   Front and rear places: the maker's straight product photos (also on page 15); sides and top: the maker's photo from the corner. m = a or h. */
function Maevex7112(k, m) {
  const T = k.T, s = .09, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root);
  const W = 139.7, D = 183.1, H = 31.8, PAN = 1.6, hh = H / 2, PI = Math.PI, Q = PI / 2, G = () => new T.Group;
  const AL = P.dark('#0c0d0e', .62), PL = P.dark('#060607', .6), HOLE = P.HOLE, WH = '#eef1f2', M = P.ink(WH), NI = k.mat('#c9ccd0', { metalness: .8, roughness: .3 });
  const part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o }, lamp = (mat, f) => k.screens.push(S => { S = S || {}; mat.color.copy(P.C(f(S, Math.floor(S.t || 0)))) });
  /* cover: one sheet over front, top and rear, rounded along both top edges */
  { const r = 2.6, a = D / 2, p = [], A = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const q = a0 + Q * i / 8; p.push([cx + Math.cos(q) * r, cy + Math.sin(q) * r]) } }; p.push([-a, -hh + PAN], [a, -hh + PAN]); A(a - r, hh - r, 0); A(-a + r, hh - r, Q);
    const o = new T.Mesh(new T.ExtrudeGeometry(P.shape(p), { depth: (W - 2.4) * s, bevelEnabled: false }), AL); o.castShadow = o.receiveShadow = true; o.rotation.y = -Q; put(root, o, W / 2 - 1.2, 0, 0);
    for (const x of [-1, 1]) { const q = new T.Mesh(new T.ExtrudeGeometry(P.shape(p.map(([x, y]) => [x * .9985, y - .15])), { depth: 1.2 * s, bevelEnabled: false }), AL); q.castShadow = true; q.rotation.y = -Q; put(root, q, x > 0 ? W / 2 : -W / 2 + 1.2, 0, 0) } }
  /* pan: 2 mm narrower on every side */
  { const o = bx(W - 4.6, PAN + 1, D - 2, PL); put(root, o, 0, -hh + PAN / 2 + .5, 0) }
  const front = k.face(root, 'left', 0, 0, D / 2 * s), rear = k.face(root, 'right', 0, 0, -D / 2 * s), Y = t => hh - t;
  const F = (o, x, t, d = 0) => put(front, o, x, Y(t), d), R = (o, x, t, d = 0) => put(rear, o, x, Y(t), d), txt = (f, t, x, y, h, o = {}) => f(P.text(t, h, { color: WH, w: 600, ...o }), x, y, .06);
  const ln = (q, x1, y1, x2, y2, w = .3) => { const b = P.flat(bx(Math.hypot(x2 - x1, y2 - y1) + w, w, .03, M)); b.rotation.z = Math.atan2(y2 - y1, x2 - x1); put(q, b, (x1 + x2) / 2, (y1 + y2) / 2, .05) };
  const tri = (q, x, y, r, a) => put(q, P.flat(new T.Mesh(new T.CircleGeometry(r * s, 3, a), M)), x, y, .06), arc = (q, x, y, r, w, a, l) => put(q, P.flat(new T.Mesh(new T.RingGeometry((r - w) * s, r * s, 32, 1, a, l), M)), x, y, .06);
  const usbSign = (q, x, y, f) => { const L = (a, b, c, d) => ln(q, x + a * f, y + b * f, x + c * f, y + d * f, .34 * f); L(-3.8, 0, 3.6, 0); put(q, P.flat(cy(.8 * f, .04, M, { seg: 20 })), x - 4 * f, y, .03); tri(q, x + 4 * f, y, .85 * f, 0); L(-2, 0, -.7, 1.2); L(-.7, 1.2, .8, 1.2); put(q, P.flat(cy(.55 * f, .04, M, { seg: 16 })), x + f, y + 1.2 * f, .03); L(-1, 0, .3, -1.2); L(.3, -1.2, 1.7, -1.2); put(q, P.flat(bx(1.1 * f, 1.1 * f, .04, M)), x + 2 * f, y - 1.2 * f, .05) };
  /* front */
  { txt(F, 'SS', -56.2, 10.1, 1.9, { w: 800 }); usbSign(front, -52.2, Y(10.1), .66);
    const g = G(); put(g, rb(5.6, 14, .06, .3, HOLE)); g.add(P.holed(P.shape(P.rr(5.4, 13.6, .3)), [P.rr(4.6, 12.6, .15).reverse()], .5, NI, .06)); put(g, rb(2.3, 11.4, .5, .1, k.mat('#3f86cf', { roughness: .5 })), -.7, 0, .08); for (const y of [-4, 4]) put(g, bx(.4, 1.5, .3, NI), 1.75, y, .3); F(part('usb', g, 6), -54.2, 19);
    { const o = P.flat(P.holed(P.shape(P.rr(66, 8.1, 1.5)), [P.rr(65.3, 7.4, 1.2).reverse()], .04, M, .001)); F(o, 28, 8.2, .02) }
    txt(F, 'Matrox', 7.9, 8.2, 4.7, { w: 400 }); txt(F, `Maevex 7112${m == 'h' ? 'H' : 'A'}`, 37.9, 8.2, 4.9, { w: 700 });
    { const g = G(); g.add(cy(3.2, .06, HOLE, { seg: 40 })); put(g, cy(2.75, 1.3, P.dark('#0a0b0c', .35), { seg: 40, top: 2.6 })); F(part('reset', g, 6), 33.4, 16.1); txt(F, 'RESET', 33.4, 22.3, 1.7, { w: 500 }) }
    const g2 = G(); [['PWR', 'pwr'], ['LCK', 'lck'], ['ACT', 'act'], ['STAT', 'stat']].forEach(([n, id], i) => { const t = 14.4 + i * 2.6, o = P.flat(cy(.72, .35, P.ink('#3a3d3f'), { seg: 28, top: .6 })), h = G(); h.add(rg(1, .72, .12, P.dark('#1a1c1d', .4))); h.add(o); put(g2, h, 60.3, Y(t)); const w = n.length * 1.35 + (n == 'ACT' ? .2 : 0); F(P.text(n, 1.75, { color: WH, w: 500 }), 57.4 - w / 2, t, .06);
      const c = { green: '#35e04f', amber: '#ffb020', red: '#ff3b30', off: '#3a3d3f' }; lamp(o.material, (S, t) => { const v = String(S[id] || 'off').split(' '); return v[1] == 'both' ? t % 2 ? c.red : c.green : v[1] == 'slow' ? t % 4 < 2 ? c[v[0]] : c.off : v[1] == 'fast' ? t % 2 ? c[v[0]] : c.off : c[v[0]] }) }); part('leds', g2, 6); front.add(g2) }
  /* rear, x from the middle as seen from behind */
  { put(rear, bx(W - 3, .5, .04, HOLE), 0, Y(2.5), .02);
    { const x = -57.9, y = Y(11.4); txt(R, '12V', x - 3.7, 11.4, 1.9); txt(R, '2A', x + 4.5, 11.4, 1.9); ln(rear, x - 1.4, y + .4, x + 2.2, y + .4, .26); for (const q of [-1.2, .4, 2]) ln(rear, x + q - .3, y - .4, x + q + .3, y - .4, .26) }
    { const g = G(); g.add(cy(5.1, 1.6, NI, { seg: 6 })); put(g, rg(4, 2.9, 3.2, NI), 0, 0, 1.2); put(g, cy(2.9, .06, P.dark('#050506', .5), { seg: 40 }), 0, 0, 1.62); put(g, cy(1, 2.3, NI, { seg: 24, top: .8 }), 0, 0, 1.6); R(part('power', g, 6), -57.9, 20.5) }
    { const g = P.rj45(true), [a, b] = g.children.slice(-2); g.remove(a, b); [[-5.2, 1], [5.2, 0]].forEach(([x, q]) => { const l = P.flat(rb(3.2, 1.7, .3, .2, P.ink('#174a2e'))); put(g, l, x, -4.6, 1); lamp(l.material, (S, t) => q ? S.net ? '#e8d83a' : '#5a5214' : S.net && t % 2 ? '#5fe04a' : '#1f4a22') }); g.scale.setScalar(1.02); R(part('lan', g, 6), -36.9, 18.6); txt(R, 'LAN', -36.9, 8, 2.1) }
    for (const [x, id, n] of [[16.8, 'hout', 'OUT'], [40.5, 'hin', 'IN']]) { R(part(id, P.hdmi(), 6), x, 15.2); txt(R, 'HDMI ' + n, x, 8.3, 2.1, { w: 700 }); const g = G(); g.add(rg(2, 1.05, .12, P.dark('#17191a', .4))); put(g, cy(1.05, .05, HOLE, { seg: 24 })); R(g, x, 25.3) }
    { const g = G(); put(g, rg(3.6, 1.75, 1.3, P.dark('#1b1d1f', .45))); put(g, cy(1.75, .08, HOLE, { seg: 32 }), 0, 0, .02); R(part('ain', g, 6), 57.9, 18.3); const y = Y(11.4), x = 57.9; for (const q of [-1, 1]) for (const r of [1.1, 1.8, 2.5]) arc(rear, x - .4 + q * .4, y, r, .27, q > 0 ? -.8 : PI - .8, 1.6); ln(rear, x - 1.2, y, x + 2.8, y, .26); tri(rear, x - .6, y, .8, PI) } }
  /* sides: screws and small holes, mm from the front */
  { const sc = () => { const g = G(); g.add(cy(2.7, .25, P.dark('#16181a', .35), { seg: 36, top: 2.4 })); for (const a of [0, Q]) { const b = bx(2.2, .5, .1, HOLE); b.rotation.z = a; put(g, b, 0, 0, .22) } return g }, hole = () => cy(1, .04, HOLE, { seg: 20 });
    const L = k.face(root, 'front', -W / 2 * s, 0, 0), Rr = k.face(root, 'rear', W / 2 * s, 0, 0);
    /* on the left side the rear of the unit is at -x, on the right side at +x */
    for (const [z, t, f] of [[160, .74, sc], [107, .5, hole], [59, .75, sc], [40, .75, hole]]) put(L, f(), D / 2 - z, Y(t * (H - 1.6)), .02); for (const [z, t, f] of [[17, .75, hole], [24, .75, sc], [49, .5, hole], [123, .76, sc]]) put(Rr, f(), -D / 2 + z, Y(t * (H - 1.6)), .02);
    put(k.face(root, 'top', 0, hh * s, 0), sc(), 0, D / 2 - 8, .02) }
  P.finish(root);
}
