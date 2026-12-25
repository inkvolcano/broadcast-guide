/* 3D model of the Model 372A and Model 374A beltpacks. Millimetres; x right, y up from the clip side, the panel with the buttons towards +z.
   Positions worked out from the two photos on page 5 of each user guide, scaled with the width of page 21. */
function STBelt3D(k, M) {
  const s = .1, T = k.T, H = STHW(k, s), { put, bx, rb, cy, pl, txt } = H, all = new T.Group, big = M == '374A'; k.scene.add(all);
  const W = big ? 92 : 79, h = big ? 40 : 36, D = big ? 126 : 125, F = D / 2, bend = big ? 2.6 : 7, side = big ? .9 : 6.6, Z = .14; all.position.y = -h / 2 * s;
  /* bent cover: rounded front edge, open at the rear */
  { const N = 10, ring = (hh, z) => { const o = [[-W / 2, 0]]; for (const e of [-1, 1]) for (let i = 0; i <= N; i++) { const a = (e < 0 ? 180 - 90 * i / N : 90 - 90 * i / N) * Math.PI / 180; o.push([e * (W / 2 - side) + Math.cos(a) * side, hh - side + Math.sin(a) * side]); } o.push([W / 2, 0]); return o.map(p => new T.Vector3(p[0] * s, p[1] * s, z * s)); };
    const rows = [ring(h, -F)]; for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 * i / 10; rows.push(ring(h - bend * (1 - Math.cos(a)), F - bend + bend * Math.sin(a))); }
    const v = [], ix = [], n = rows[0].length; rows.forEach(r => r.forEach(p => v.push(p.x, p.y, p.z))); for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i + 1 < n; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; ix.push(a, c, b, b, c, d); }
    const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(v, 3)); G.setIndex(ix); G.computeVertexNormals(); const mt = H.CASE.clone(); mt.side = T.DoubleSide; const q = new T.Group, m = new T.Mesh(G, mt); m.castShadow = m.receiveShadow = true; q.add(m);
    const cap = new T.Mesh(new T.ShapeGeometry(H.P0.shape(rows[rows.length - 1].map(p => [p.x / s, p.y / s]).reverse())), mt); cap.position.z = F * s; q.add(cap);
    /* tray: floor and rear plate, a little inside the cover */
    const inR = Math.max(.4, side - 1.3), pr = [[-W / 2 + 1.3, .2]]; for (const e of [-1, 1]) for (let i = 0; i <= N; i++) { const a = (e < 0 ? 180 - 90 * i / N : 90 - 90 * i / N) * Math.PI / 180; pr.push([e * (W / 2 - 1.3 - inR) + Math.cos(a) * inR, h - 1.3 - inR + Math.sin(a) * inR]); } pr.push([W / 2 - 1.3, .2]);
    put(q, pl(pr.reverse(), 1.4, H.CASE, .2), 0, 0, -F + .5); const fl = rb(W - .3, D - .6, 1.2, .4, H.CASE, .2); fl.rotation.x = Math.PI / 2; put(q, fl, 0, 1.3, .1);
    for (const e of [1, -1]) for (const z of big ? [-44, 40] : [-44, 40]) { const g = H.phil(2.2); g.rotation.y = e * Math.PI / 2; put(q, g, e * W / 2, big ? 10 : 14, z); }
    k.part('case', q, { zoom: 11, at: [W * .3 * s, h * s, -28 * s] }); all.add(q); }
  /* belt clip: a bent strip; only its front end shows in the photos */
  { const w = big ? 21.6 : 23, g = new T.Group, st = k.mat('#1b1d20', { metalness: .55, roughness: .42 }), p = [[-46, 0], [-30, 0], [-26, -4.6], [44, -4.6], [51, -2], [57, -7], [56, -7.8], [51, -3.3], [44, -5.6], [-26.4, -5.6], [-30.6, -1], [-46, -1]]; const m = pl(p.map(q => [q[0], q[1]]).reverse(), w, st, .15); m.rotation.y = -Math.PI / 2; put(g, m, w / 2, 0, 0); for (const x of [-5, 5]) { const f = H.phil(2.6); f.rotation.x = Math.PI / 2; put(g, f, x, -1, -38); } k.part('clip', g, { zoom: 9 }); put(all, g, big ? -3.2 : -1.4, -.1, 0); }
  const A = k.face(all, 'left', 0, 0, F * s), R = k.face(all, 'right', 0, 0, (-F + .5) * s), tx = (t, hh, x, y, o) => txt(A, t, hh, x, y, Z, o), rt = (t, hh, x, y, o) => txt(R, t, hh, x, y, .06, o), ink = P => P;
  const pot = (id, x, y) => { const g = H.pot(id, big ? 5.8 : 6, big ? 4.9 : 4.6, 3.8); k.part('pot' + id, g, { zoom: 6 }); put(A, g, x, y, 0); }, btn = (id, x, y, w) => { const g = H.cap(id, w, w, 0, 3); k.part('talk' + (big ? id : ''), g, { press: .05, zoom: 6 }); H.lit(g); put(A, g, x, y, 0); };
  /* round mark of the maker: green disc with dark stripes */
  const disc = (x, y, r) => { put(A, H.flat(cy(r, .05, H.GREEN)), x, y, .06); for (let i = 0; i < 4; i++) { const b = H.flat(bx(r * (1.25 - i * .08), r * .13, .04, H.CASE)); b.rotation.z = -.45; put(A, b, x - r * .12 + i * .12 * r, y + r * (.55 - i * .3), .15); } };
  const E = (id, l, x, y) => { const g = H.led(l, .8); k.part(id, g, { zoom: 5 }); put(R, g, x, y, 0); }, con = (id, kd, x, y) => { const g = H.con(kd); k.part(id, g, { zoom: 7 }); put(R, g, x, y, 0); }, B = { w: 600 };
  if (big) {
    [-25.7, -5.6, 15, 35.8].forEach((x, i) => { H.box(A, 16.6, 31, 2.6, x, 22.1, Z - .04, .4); btn('t' + (i + 1), x, 30.6, 10.7); tx('CH ' + (i + 1), 2.7, x, 22.6, B); pot('k' + (i + 1), x, 14.4); });
    H.stripes(A, -45.8, 36.9, 9.2, 5.3, 2.05, 1.25, Z); disc(-40.4, 7.3, 2.75); tx('studio-tech.com', 2.4, -34.2, 2.7, B); tx('MODEL ' + M + ' INTERCOM BELTPACK', 2.75, 16.2, 2.8, B);
    rt('PoE ETHERNET', 2.4, -15.8, 37, B); rt('HEADSET', 2.4, 13.3, 36.6, B); rt('STUDIO', 1.95, 31.7, 34.8, B); rt('TECHNOLOGIES,', 1.95, 31.7, 32.3, B); rt('INC.', 1.95, 31.7, 29.7, B); rt('Dante', 3.5, -33.2, 24.8, B); rt('100BASE-TX', 2.1, -34.7, 20.9, B); rt('CE', 4.4, -38.2, 4.3); rt('LINK', 1.8, -23.1, 7.9, B); rt('ACT', 1.8, -23.1, 2.7, B); rt('SYS', 1.8, -15.9, 2.7, B); rt('SYNC', 1.8, -8.3, 2.6, B); rt('COMP', 1.8, 5.5, 2.5, B); rt('MIC PWR', 1.8, 21, 2.3, B); rt('MADE', 1.8, 36.8, 4.6, B); rt('IN USA', 1.8, 36.8, 2.3, B);
    con('eth', 'eth', -15.8, 21); con('headset', 'f5', 13.4, 21); E('link', 'link', -23.1, 5.4); E('sys', 'sys', -15.8, 5.4); E('sync', 'sync', -8.2, 5.3); E('comp', 'comp', 5.6, 5.2); E('micpwr', 'mic', 21.1, 4.9);
  } else {
    pot('a', -19.9, 13.8); pot('b', -.9, 13.8); btn('talk', 19.2, 12.4, 12.7); H.line(A, -25.8, -16.3, 21.1, Z - .04, .4); H.line(A, -5.5, 4.3, 21.2, Z - .04, .4); tx('LISTEN', 2.1, -10.8, 20.9, B); tx('TALK', 2.1, 19.1, 20.8, B); tx('A', 2.1, -19.8, 5.7, B); tx('B', 2.1, -1, 5.7, B);
    H.stripes(A, -38.2, 21.3, 7.6, 3.9, 1.85, 1.05, Z); disc(-33.1, 7.6, 2.7); tx('studio-tech.com', 2.2, -26.6, 2.7, B); tx('MODEL ' + M + ' INTERCOM BELTPACK', 2.1, 16.2, 2.6, B);
    rt('PoE ETHERNET', 1.95, -19.3, 32.8, B); rt('HEADSET A', 1.95, 4.4, 32.7, B); rt('STUDIO', 1.95, 25.7, 32.5, B); rt('TECHNOLOGIES,', 1.95, 25.7, 30.1, B); rt('INC.', 1.95, 25.7, 27.7, B); { const g = new T.Group; txt(g, 'Dante', 2.8, 0, 0, .06, B); g.rotation.z = Math.PI / 2; put(R, g, -34.6, 19.6, 0); } rt('LINK', 1.7, -28.8, 6.7, B); rt('ACT', 1.7, -28.8, 2.1, B); rt('SYS', 1.7, -21.3, 2.1, B); rt('SYNC', 1.7, -13.8, 2, B); rt('COMP', 1.7, -4.3, 2, B); rt('MIC PWR', 1.7, 10.7, 1.9, B); rt('HEADSET B', 1.95, 24.6, 17.1, B); rt('(TRRS)', 1.95, 24.6, 14.6, B); rt('CE', 3, 33.2, 6); rt('MADE IN USA', 1.6, 28.6, 2, B);
    con('eth', 'eth', -21.2, 19.8); con('heada', 'f5', 3.4, 19.6); { const g = new T.Group; put(g, H.rg(3.1, 1.8, 1.5, H.BLACK), 0, 0, 0); put(g, cy(1.8, .1, H.HOLE), 0, 0, .1); k.part('headb', g, { zoom: 6 }); put(R, g, 24.1, 9.1, 0); } E('link', 'link', -28.8, 4.4); E('sys', 'sys', -21.4, 4.4); E('sync', 'sync', -13.9, 4.4); E('comp', 'comp', -4.3, 4.3); E('micpwr', 'mic', 10.6, 4.2);
  }
  H.done(all);
}
