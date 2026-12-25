/* Elgato Stream Deck MK.2 and Stream Deck Scissor Keys. Size from the maker: 118 x 84 x 25 mm (Scissor Keys 118 x 84 x 30 mm). Keys measured on the maker's front photo, stand on a side photo, rear and stand on photos in the Tom's Hardware review. */
function SdMk2(k, m) {
  const A = SdKit(k, .05), { P, T, all } = A, { put, rb, bx, pl, cy } = P, sc = m == 'scissor', a = 48.1 * Math.PI / 180, dev = new T.Group, D = 45; all.position.z = D * .05; all.add(dev);
  const unit = f => { const body = new T.Group, face = new T.Group; put(face, rb(118, 84, 5, 6, A.BODY, 1), 0, 42, -5); put(face, rb(117, 83, .5, 5.6, P.HOLE), 0, 42, -5.5); k.part('plate', face, { zoom: 8 }); f.add(face);
  /* rear half with the recess for the cable plug */
  const o = [[-52, -38], [52, -38], [55, -35], [55, 22], [40, 38], [30, 38], [30, 5], [-30, 5], [-30, 38], [-40, 38], [-55, 22], [-55, -35]]; put(body, pl(o, 12, A.BODY, .8), 0, 42, -22.4); put(body, bx(108, 76, 5, A.BODY), 0, 42, -8); put(body, rb(26, 5, .3, .6, P.dark('#0d0e0f', .5)), 0, 57, -10.7); { const r = new T.Group; r.rotation.y = Math.PI; put(body, r, 0, 42, -22.5); put(r, pl(o.map(([x, y]) => [x * .955, y > 4 && y < 6 ? 1 : y * .95]).map(([x, y]) => [Math.abs(x) < 29 ? Math.sign(x) * 34.5 : x, y]), .05, P.dark('#101112', .8, { reflectivity: 0 }), 0), 0, 0, 0); A.name(r, '◄ USB Type C', 1.7, 43, 17.5, .1); if (!sc) A.name(r, 'Model: 20GBA9901', 2, 0, -4, .1); }
  k.part('body', body, { zoom: 11, az: 3.14, el: .15 }); f.add(body);
  { const u = A.usb(), h = new T.Group; h.rotation.y = Math.PI / 2; h.add(u); u.rotation.z = Math.PI / 2; k.part('usb', h, { zoom: 6, az: 2.6, el: .2 }); put(f, h, -29.9, 60, -16.5); }
  A.name(f, 'STREAM DECK', 4.6, 0, 76.6, .06);
  /* keys as on the maker's photo; keys with another maker's logo are left empty */
  const K = [{ bg: '#1a9ddf', i: 'chat', t: 'I’m Live!' }, { bg: '#e4244a', i: 'pad' }, { bg: '#2c43d6', i: 'mic' }, { bg: '#120a2c', i: 'bars' }, { bg: '#10bf95', i: 'spk' }, null, { bg: '#c9d31a', i: 'bubble' }, { bg: '#f3cf5e', i: 'power' }, { bg: '#1c39de', i: 'cam' }, null, { i: 'temp' }, { i: 'sun' }, { bg: '#d81ccb', i: 'note' }, { bg: '#ee7446', i: 'wave' }, null];
  K.forEach((q, i) => A.key(f, (i % 5 - 2) * 19.4, 84 - (25 + (i / 5 | 0) * 19.4), 0, q, { scissor: sc })); };
  /* on the stand, and upright without the stand */
  { const f = A.slope(dev, a, 11), g = new T.Group; unit(f); k.extra('stand', f); put(all, g, 0, 0, 0); unit(g); k.extra('stand', g, true); }
  /* stand */
  const st = new T.Group, g = A.stand({ w: 118, a, y0: 11, len: 84, prof: [[60.4, 70], [67.9, 62.5], [95, 11.7], [89.3, 0], [10, 0], [4.3, 7]], L: [[67.9, 62.5], [75, 0]], kk: .89, hole: [[58.5, 42.5], [72.5, 11.5], [21, 11]] }); st.add(g);
  { const rim = new T.Group, q = A.slope(rim, a, 11); put(q, P.holed(P.shape(P.rr(118, 84, 6)), [P.rr(111.5, 77.5, 3).reverse()], 5, A.BODY, .3), 0, 42, -10.6); st.add(rim); }
  { const h = new T.Group; h.rotation.y = Math.PI; h.rotation.x = 0; const w = new T.Group; w.rotation.x = Math.atan2(5.7, 11.7); h.add(w); w.add(rb(26, 8, .2, 4, P.HOLE)); put(st, h, 0, 5.85, -92.3); k.part('cablehole', h, { zoom: 7, az: 3.14, el: .2 }); }
  { const b = new T.Group; b.rotation.x = Math.PI / 2; b.add(rb(100, 58, .3, 3, P.dark('#0b0b0c', 1, { reflectivity: 0 }))); put(st, b, 0, -.05, -45); }
  k.part('stand', st, { zoom: 10, az: 2.4 }); dev.add(st); k.extra('stand', st);
  P.finish(all);
}
