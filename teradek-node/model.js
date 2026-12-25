/* 3D models of the Teradek Node II / Node II CBRS (n2, same housing) and Node 5G (5g). Millimetres; x = left to right seen from the front, y = up, front towards +z, from the middle of the housing.
   Sizes: Node II 62.7 x 38.1 x 30.5 (2.47 x 1.50 x 1.20 in), Node 5G 91.4 x 55.9 x 25.4. Everything else measured in Teradek's straight photos of all six sides. */
function TeradekNode(k, id) {
  const s = .05, B = PrismBits(k, s), { T, P, HOLE, line, tx, G, rb, cy, rg, bx, put, arc, dot, poly, sq } = B, root = new T.Group, PI = Math.PI, five = id == '5g'; k.scene.add(root);
  const BODY = P.dark('#121314', .78), COV = P.dark('#151617', .6), BLK = P.dark('#0b0b0c', .7), ANT = P.dark('#101112', .55), pl = P.pl, F = (f, x, y, z) => k.face(root, f, x * s, y * s, z * s);
  /* signs */
  const pow = () => B.pow(1.35), rad = () => { const g = G(dot(.5), poly([[0, -.4], [.75, -2.1], [-.75, -2.1]].reverse())); for (const r of [1.05, 1.75]) for (const m of [0, 1]) g.add(line(arc(0, 0, r, m * PI - .28 * PI, m * PI + .28 * PI, 8), .26)); return g; };
  const din = () => { const g = G(line(arc(0, 0, 1.7, 0, 2 * PI, 28), .2)); for (let i = 0; i < 5; i++) { const t = PI / 2 + i * PI * .4; put(g, dot(.24), Math.cos(t) * .85, Math.sin(t) * .85); } return g; };
  const card = () => line([[-1, 1.4], [.4, 1.4], [1, .8], [1, -1.4], [-1, -1.4], [-1, 1.4]], .2), led = on => G(rg(1.35, 1.05, .1, BLK), dot(1.05, on));
  const hole = () => G(cy(3.15, .04, HOLE, { seg: 36 }), rg(3.45, 3.1, .06, BLK));
  /* antennas, along local z from the thread */
  const nut = (h, r) => { const g = new T.Group; g.add(cy(r, h, BLK, { seg: 40 })); for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * PI, b = bx(.35, .5, h * .86, ANT); b.rotation.z = a + PI / 2; put(g, b, Math.cos(a) * r, Math.sin(a) * r, h / 2); } return g; };
  const long = (w, d, len, nh) => { const g = new T.Group, z0 = nh + 13, b = z0 + 2, m = len - b; put(g, nut(nh, 5.6), 0, 0, 0); put(g, cy(6.2, 12.5, ANT), 0, 0, nh + .3); put(g, cy(4.6, 3, ANT), 0, 0, z0 - .5);
    const v = new T.BufferGeometry, n = 28, L = [[0, 1, 1], [.02, 1.02, 1.04], [.3, 1, .95], [.93, .98, .62], [.985, .9, .52], [1, .62, .3]], q = [], ix = []; for (const [t, fw, fd] of L) for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, c = Math.cos(a), e = Math.sin(a), p = .5; q.push(Math.sign(c) * Math.abs(c) ** p * w / 2 * fw * s, Math.sign(e) * Math.abs(e) ** p * d / 2 * fd * s, (b + t * m) * s); }
    for (let r = 0; r < L.length - 1; r++) for (let i = 0; i < n; i++) { const a = r * (n + 1) + i, c = a + n + 1; ix.push(a, a + 1, c, a + 1, c + 1, c); } const top = (L.length - 1) * (n + 1); for (let i = 1; i < n - 1; i++) ix.push(top, top + i, top + i + 1); for (let i = 1; i < n - 1; i++) ix.push(0, i + 1, i);
    v.setAttribute('position', new T.Float32BufferAttribute(q, 3)); v.setIndex(ix); v.computeVertexNormals(); const me = k.mesh(v, ANT); g.add(me); return g; };
  const short = (len, r0, r1) => { const g = new T.Group; g.add(cy(r0, len * .28, ANT, { top: r0 * .92 })); put(g, cy(r0 * .92, len * .52, ANT, { top: r1 }), 0, 0, len * .28); put(g, cy(r1, 1, BLK), 0, 0, len * .8); put(g, cy(r1 * 1.04, len * .2 - 1, ANT, { top: r1 * .9 }), 0, 0, len * .8 + 1); return g; };
  const FR = F('left', 0, 0, 0), BK = F('right', 0, 0, 0), RT = F('rear', 0, 0, 0), LF = F('front', 0, 0, 0), TP = F('top', 0, 0, 0), BT = F('bottom', 0, 0, 0);
  const usb5 = () => B.lemo(5, 5.25);
  let low, ax;
  if (!five) {
    const W = 19.05, H = 31.35, D = 15.25, sp = 3.85;
    /* front shell and the back half with its two notches (drawn seen from the back, x mirrored) */
    put(FR, rb(2 * W, 2 * H, D - sp - .12, 4, COV, 1.5), 0, 0, sp + .12); put(FR, rb(2 * W - .5, 2 * H - .5, 1.4, 3.8, BLK), 0, 0, sp - .8);
    put(BK, rb(2 * W, 2 * H, 3, 4, BODY), 0, 0, -sp);
    { const c = (x, y, r, a, b) => arc(x, y, r, a * PI, b * PI, 8), o = [...c(-1.1 + 4 + .0, H - 3, 3, 1, .5), ...c(W - 4, H - 4, 4, .5, 0), ...c(W - 1.5, 7.15 + 1.5, 1.5, 0, -.5), ...c(2.4 + 2.5, 7.15 - 2.5, 2.5, .5, 1), ...c(2.4 - 1.5, -H + 1.5, 1.5, 0, -.5), ...c(-W + 4, -H + 4, 4, -.5, -1), ...c(-W + 1.5, 11.85 - 1.5, 1.5, 1, .5), ...c(-1.1 - 2, 11.85 + 2, 2, -.5, 0)]; put(BK, pl(o.reverse(), D + 2.6, BODY, 1.2), 0, 0, -2.6); }
    /* the big inner curves of both notches */
    const cur = r => [[0, 0], ...arc(r, r, r, 1.5 * PI, PI, 12)].reverse(); { const a = pl(cur(6), 19, BODY); put(TP, a, 1.1, -.95, 11.9); const b = pl(cur(6), 38, BODY); b.rotation.z = PI / 2; put(BT, b, -2.4, .8, -7); const p = F('top', 0, 0, 0); }
    put(FR, tx('TERADEK', 3.4, { w: 700 }), 0, 1, D + .02);
    /* antenna socket on the floor of the top notch */
    ax = 10; { const g = B.sma(); k.part('sma', g, { zoom: 3.4, az: 2.7, el: -1.25 }); put(TP, g, ax, 7.5, 11.9); const a = long(17, 13, 154, 9.5); a.rotation.z = PI / 2; k.part('along', a, { zoom: 11, el: -1.2 }); put(TP, a, ax, 7.5, 11.9 + 4.2); }
    for (const [x, y, z] of [[-14, 26, -2], [13.5, -25.5, -.75]]) put(BK, P.cross(2.3), x, y, z + (z < -1 ? 0 : 0));
    /* 5-pin port hangs from the ceiling of the lower notch */
    { const g = usb5(), w = new T.Group; g.rotation.x = PI / 2; w.add(g); k.part('usb', w, { zoom: 3.8, az: .3, el: -.55 }); put(BK, w, 9.9, 7.1, 7.75); } put(BK, din(), 9.8, -2.4, -.75); { const q = B.usbs(); q.scale.setScalar(.6); put(BK, q, 9.8, -6.9, -.75); }
    put(LF, line(P.rr(4, 16, .4).concat([P.rr(4, 16, .4)[0]]), .14, '#050506'), -9.2, -11.8, 2.42);
    /* 1/4-20 threads: back, right side and underside */
    { const a = hole(); k.part('mount', a, { zoom: 5 }); put(BK, a, -6.7, -22.3, D + .02); put(BK, tx('1/4-20', 1.5), -6.7, -17.3, D + .03); const b = hole(); k.part('mount', b, { zoom: 5 }); put(RT, b, 2.85, -22.5, W + .02); put(RT, tx('1/4-20', 1.5), 2.85, -17.4, W + .03); const c = hole(); k.part('mount', c, { zoom: 5 }); put(BT, c, 6.8, -3.3, H + .02); put(BT, tx('1/4-20', 1.5), 6.8, -8.6, H + .03); }
    /* SIM cover on the left side */
    { const g = new T.Group; g.add(rb(6.7, 26.9, .04, 3.3, HOLE)); put(g, rb(6.2, 26.4, .16, 3.1, BODY, .05), 0, 0, 0); for (const y of [10.2, -10.3]) put(g, P.cross(1.6), 0, y, -.1); k.part('sim', g, { zoom: 4.6 }); put(LF, g, 8.1, -7.7, W); const t = (o, x, y) => { o.rotation.z = PI / 2; put(LF, o, x, y, W + .03); }; t(tx('2', 1.5), 6.3, -22.8); t(tx('1', 1.5), 10.3, -22.8); t(card(), 8.2, -25.1); }
    /* lights on top of the front shell */
    const L = (n, x, m, y) => { const g = new T.Group; put(g, P.flat(k.mesh(new T.PlaneGeometry(7 * s, 4.4 * s), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))), 0, 0, 0); put(g, led('#3fb0ff'), m * 1.65, 0, .02); put(g, y, -m * 1.6, 0, .03); k.part(n, g, { zoom: 3 }); put(TP, g, x, -7.2, H + .03); }; L('lpow', -6.5, 1, pow()); L('lnet', 6.9, -1, rad());
    low = -H;
  } else {
    const W = 45.7, H = 27.95, D = 12.7, sp = D - 3.5, yt = 17;
    /* cover */
    put(FR, rb(2 * W, 2 * H - .8, 3.4, 5, COV, 1.6), 0, -.4, sp + .1); put(FR, rb(2 * W - .5, 2 * H - 2, 1.4, 4.6, BLK), 0, -.8, sp - .8);
    for (const x of [-38, 38]) for (const y of [19.3, -20]) { const g = G(cy(2.35, .04, HOLE)); put(g, P.torx(1.75), 0, 0, -.95); put(FR, g, x, y, D + .02); }
    put(FR, tx('TERADEK', 6.2, { w: 700 }), 0, -.4, D + .03);
    /* body: a full layer behind the cover, then the part with the notch at the bottom (seen from the back) */
    const c = (x, y, r, a, b) => arc(x, y, r, a * PI, b * PI, 8), zn = 1.8; put(BK, pl([[W, yt], ...c(W - 7, -H + 7, 7, 0, -.5), ...c(-W + 7, -H + 7, 7, -.5, -1), [-W, yt]].reverse(), sp - zn, BODY), 0, 0, -sp);
    put(BK, pl([[W, yt], ...c(W - 1.5, -12.45 + 1.5, 1.5, 0, -.5), ...c(-15.2 + 2, -12.45 - 2, 2, .5, 1), ...c(-15.2 - 1.5, -H + 1.5, 1.5, 0, -.5), ...c(-W + 7, -H + 7, 7, -.5, -1), [-W, yt]].reverse(), D + zn + 1.7, BODY, 1.4), 0, 0, -zn - 1.7);
    { const a = pl([[0, 0], ...arc(6, 6, 6, 1.5 * PI, PI, 12)].reverse(), 60, BODY); const h = F('front', 0, 0, 0); a.rotation.z = PI; put(h, a, zn + .05, -12.4, -15.3); }
    /* top with four sunken sockets */
    ax = [-37.8, -12.5, 12.5, 37.8]; { const o = P.rr(2 * W, 2 * D - 3.6, .6, 0, 1.75), hs = ax.map(x => arc(x, .9, 6.6, 2 * PI, 0, 36)); put(TP, P.holed(P.shape(o), hs, H - yt - .5, BODY, .5), 0, 0, yt); put(BK, bx(2 * W - 2.6, 4, 12, BODY), 0, yt, D - 6.02); for (const x of ax) { put(TP, P.holed(P.shape(arc(0, 0, 7.6, 0, 2 * PI, 48)), [arc(0, 0, 6.6, 2 * PI, 0, 48)], .7, BODY, .2), x, .9, H - .6); put(TP, cy(6.7, .1, HOLE), x, .9, yt); } }
    ax.forEach((x, i) => { const g = B.sma(); if (i == 3) k.part('sma', g, { zoom: 4.5, el: -.4 }); put(TP, g, x, .9, yt + .1); if (i == 3) return; const a = long(21, 13.5, 150, 9); k.part('along', a, { zoom: 11, el: -1.2 }); put(TP, a, x, .9, yt + 5); });
    /* back */
    for (const x of [-30.1, 0, 30.1]) { const g = hole(); k.part('mount', g, { zoom: 6 }); put(BK, g, x, -.6, D + .02); put(BK, tx('1/4-20', 1.5), x, -6.6, D + .03); }
    put(BK, din(), -22.8, -20.2, D + .03); { const q = B.usbs(); q.scale.setScalar(.7); q.rotation.z = PI / 2; put(BK, q, -18.2, -20.2, D + .03); }
    { const g = usb5(); k.part('usb', g, { zoom: 4.4, az: -1.5 }); put(LF, g, -6, -17.8, -15.2); }
    { const g = G(rb(18.8, 6.2, .08, .8, P.WHT)); for (let i = 0; i < 30; i++) if (i % 5 != 3) put(g, sq(i % 3 ? .22 : .42, 2.6, '#111'), -8 + i * .55, -1, .1); put(BK, g, 15, -21, -zn + .05); }
    /* SIM cover on the left side, lights on the right side */
    { const g = new T.Group; g.add(rb(13, 16.6, .04, 2.4, HOLE)); put(g, rb(12.5, 16.1, .16, 2.2, BODY, .05), 0, 0, 0); put(g, cy(2.45, .04, HOLE), -3.2, .1, .17); put(g, cy(2.05, .3, P.dark('#2a2c2e', .4)), -3.2, .1, .17); const q = bx(3.8, .5, .06, HOLE); q.rotation.z = -.5; put(g, q, -3.2, .1, .5); k.part('sim', g, { zoom: 4.4 }); put(LF, g, .1, -1.7, W); const o = card(); o.rotation.z = PI / 2; put(LF, o, 3.5, 8.4, W + .03); }
    const L = (n, y, o) => { const g = new T.Group; put(g, P.flat(k.mesh(new T.PlaneGeometry(8 * s, 4 * s), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))), 0, 0, 0); put(g, led('#3fb0ff'), 1.8, 0, .02); o.rotation.z = PI / 2; put(g, o, -1.8, 0, .03); k.part(n, g, { zoom: 3 }); put(RT, g, -5.4, y, W + .03); }; L('lpow', 9.7, pow()); L('lnet', 5, rad());
    low = -H;
  }
  /* beside it: a short antenna and the cable, 5-pin to USB-C */
  { const fl = F('top', five ? 66 : 46, low, -55), a = short(five ? 45 : 43, 5.6, 3.9), g = new T.Group; g.add(rg(4.6, 3.4, 1.2, P.GOLD)); put(g, a, 0, 0, 1); k.part('ashort', g, { zoom: 5, el: -1.2 }); put(fl, g, 0, 0, 0);
    const c = new T.Group, x0 = five ? 90 : 70, v = (x, y, z) => new T.Vector3(x * s, y * s, z * s), t = (p, r, m) => { const e = k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), 80, r * s, 14, false), m); c.add(e); }, at = (o, x, y, r = 0) => { const h = new T.Group; h.rotation.set(-PI / 2, 0, 0); h.add(o); put(c, h, x, y, 0); h.rotation.z = r; };
    t([v(x0, 54, 0), v(x0 + 3, 80, 0), v(x0 + 22, 108, 0), v(x0 + 50, 108, 0), v(x0 + 69, 80, 0), v(x0 + 72, 44, 0)], 1.9, BLK); const Y = k.mat('#d9b90c', { roughness: .55 }); at(cy(3.9, 14, Y, { top: 3.4 }), x0, 27); at(cy(3.4, 14, Y, { top: 2.7 }), x0, 41); at(cy(4.3, 10, k.mat('#c9ccce', { metalness: .8, roughness: .5 })), x0, 16); at(cy(3.5, 12, P.CHR), x0, 5); at(rg(3.6, 3, 1.4, P.NI), x0, 13); { const r = k.box(.9 * s, 2.4 * s, .3 * s, k.mat('#c02020')); put(c, r, x0, 24, 4.2); }
    at(cy(3.3, 14, BLK, { top: 2.4 }), x0 + 72, 30); { const b = rb(9, 4.8, 19, 1.8, BLK, .5); at(b, x0 + 72, 12); const u = P.holed(P.shape(P.rr(8.2, 2.5, 1.2)), [P.rr(7.4, 1.8, .9).reverse()], 7, k.mat('#c3c6c8', { metalness: .85, roughness: .3 }), 0); at(u, x0 + 72, 5); }
    k.part('cable', c, { zoom: 12 }); c.position.set(0, low * s, -55 * s); root.add(c); }
  P.backlight(root); P.finish(root);
}
