/* Elgato Stream Deck XL. Size from the maker: 182 x 112 x 34 mm. Keys measured on the maker's front photo; side, rear and stand on photos in the LanOC review. */
/* own(i) gives { q: picture or draw function, id: part } for key i, for a guide that puts its own pictures on the keys */
function SdXl(k, own) {
  const A = SdKit(k, .036), { P, T, all } = A, { put, rb, bx, pl } = P, a = 48.4 * Math.PI / 180, dev = new T.Group, st = new T.Group; all.position.z = 55 * .036; all.add(dev); dev.add(st);
  const oct = (w, h, c, z) => [[w - c, -h, z], [w, -h + c, z], [w, h - c, z], [w - c, h, z], [-w + c, h, z], [-w, h - c, z], [-w, -h + c, z], [-w + c, -h, z]];
  const K = [null, { bg: '#7a4be0', i: 'chat' }, null, { bg: '#0a32ff', i: 'card' }, null, null, null, { i: 'sliders' }, { bg: '#6d42d0', i: 'gauge' }, null, null, null, { bg: '#1fae84', i: 'card', fg: '#123' }, { bg: '#4b8f86', i: 'clap' }, { bg: '#2f7fd6', i: 'globe' }, null, { bg: '#6a4cb0', i: 'film' }, null, null, null, null, null, { bg: '#f4f4f2', i: 'bulb' }, null, { bg: '#1694ea', i: 'chat', t: 'I’m Live!' }, { bg: '#1694ea', i: 'pen' }, null, null, { bg: '#05070c', i: 'multi', t: 'Multi Action', h: 13 }, { bg: '#f3bd35', i: 'power' }, { i: 'temp' }, { i: 'sun' }];
  const unit = (f, bare) => { const face = new T.Group, body = new T.Group, F = (o, x, y, z = 0) => put(f, o, x, 112 - y, z);
    put(face, rb(182, 112, 10, 6, A.BODY, 1), 0, 56, -10); k.part('face', face, { zoom: 9 }); f.add(face); A.name(f, 'STREAM DECK', 5, 0, 102, .06);
    K.forEach((q, i) => { const o = own?.(i); A.key(f, (i % 8 - 3.5) * 19.4, 112 - (29.1 + (i / 8 | 0) * 19.5), 0, o ? o.q : q, { id: o?.id, zoom: o && 5 }); });
    if (!bare) { put(body, bx(150, 78, 14, A.BODY), 0, 58, -17); f.add(body); return; }
    /* rear half: slanted edges, cut corners, recess with the cable channel */
    const O = [oct(90, 55, 5, 0), oct(80, 48, 14, -12)], g = new T.Group, side = O[0].map((p, i) => [p, O[1][i], O[1][(i + 1) % 8], O[0][(i + 1) % 8]]); g.add(A.poly(side)); put(body, g, 0, 56, -10);
    const c = [[66, 48], [33, 48], [33, 32], [59, 32], [59, 5], [-53, 5], [-53, 32], [-33, 32], [-33, 48], [-66, 48], [-80, 34], [-80, -34], [-66, -48], [66, -48], [80, -34], [80, 34]].map(([x, y]) => [-x, y]); put(body, pl(c, 12, A.BODY, .4), 0, 56, -32.4); put(body, bx(130, 60, 4, A.BODY), 0, 70, -19); put(body, bx(130, 70, 2, A.BODY), 0, 58, -14);
    for (const e of [-1, 1]) put(body, bx(24, 15, 9, A.BODY), e * 20, 96, -26);
    const r = new T.Group; r.rotation.y = Math.PI; put(body, r, 0, 56, -32.6);
    for (const [x, y] of [[-57, 44.5], [57, 44.5], [-68, -38], [68, -38]]) { const n = new T.Group; put(n, rb(31, 9, .8, 4.4, A.BODY, .3), 0, 0, 0); put(n, rb(28, 6.4, 1.4, 3.2, P.dark('#0b0b0c', 1, { reflectivity: 0 }), .4), 0, 0, .4); k.part('feet', n, { zoom: 8, el: .15 }); put(r, n, x * .97, y * .93, 0); }
    put(r, rb(82, 41, .2, 1, P.dark('#0a0a0b', .5)), -3, -17, 0); A.name(r, 'Model: 20GAT9901', 2.2, -3, -1.5, .3); { const t = P.text('USB 3.0, Type-C >>', 1.7, { color: '#f0f1f2' }); t.rotation.z = Math.PI / 2; put(r, t, 35, -8, .3); }
    k.part('body', body, { zoom: 14, az: 3.14, el: .15 }); f.add(body);
    { const h = new T.Group, u = A.usb(); h.rotation.y = Math.PI / 2; u.rotation.z = Math.PI / 2; h.add(u); k.part('usb', h, { zoom: 7, az: 2.5, el: .25 }); put(f, h, -58.8, 74, -25); } };
  { const f = A.slope(dev, a, 8.1), g = new T.Group; unit(f); k.extra('stand', f); all.add(g); unit(g, 1); k.extra('stand', g, true); }
  /* unit and stand together have this side view */
  st.add(A.stand({ w: 182, a, y0: 8.1, len: 112, prof: [[80.2, 83.4], [92.6, 62], [118.3, 13], [110.4, 0], [9.8, 0], [7.5, 1.5]], L: [[92.6, 62], [35, 0]], kk: .53, hole: [[84, 52], [98, 19], [94, 9], [29, 8.7]] }));
  { const w = new T.Group; w.rotation.y = Math.PI; const v = new T.Group; v.rotation.x = Math.atan2(7.9, 13); w.add(v); v.add(P.flat(rb(27, 9, .3, 4.4, P.ink('#030304')))); put(st, w, 0, 6.5, -114.6); k.part('cablehole', w, { zoom: 7, az: 3.14, el: .2 }); }
  /* seam between the unit and the stand */
  { const w = 91 - A.ins(92.6, 62) + .1, b = P.flat(bx(2 * w, .5, .4, P.ink('#030304'))); put(st, b, 0, 62, -92.8); }
  { const b = new T.Group; b.rotation.x = Math.PI / 2; b.add(pl([[-46, 30], [46, 30], [62, -30], [-62, -30]].map(([x, y]) => [x, -y]).reverse(), .3, P.dark('#0b0b0c', 1, { reflectivity: 0 }), 0)); put(st, b, 0, -.05, -62); }
  k.part('stand', st, { zoom: 12, az: 2.4 }); k.extra('stand', st);
  P.finish(all);
}
