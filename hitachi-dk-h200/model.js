/* Hitachi DK-H200. Millimetres, measured in the drawings of the manual, p. 3 (front and rear) and p. 50 (all sides with sizes); colours after Hitachi's photos.
   d = distance behind the front plate, Y = height above the base, x to the right in each face. The lens looks towards +z; the side with the logo is +x. */
function SKMODEL(k) {
  const T = k.T, s = .046, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, DK = (c, r) => P.dark(P.C(c), r), BODY = DK('#1c1c1e', .62), COV = DK('#202023', .55), RIM = DK('#3a3a3e', .5), PLATE = DK('#161618', .6), SOFT = DK('#0e0e10', .85), HOLE = P.HOLE, NI = P.NI, CHR = P.CHR, GOLD = P.GOLD, KN = DK('#202225', .5), INK = '#e9ebec';
  const root = new T.Group; k.scene.add(root); const M = 52.5, L = 155, Z = d => 77.5 - d, part = (n, g, o) => { k.part(n, g, { zoom: 4.5, ...o }); return g; }, txt = (g, t, h, x, y, z = .1, o = {}) => put(g, P.text(t, h, { color: INK, w: 600, ...o }), x, y, z);
  const F = k.face(root, 'left', 0, -M * s, Z(0) * s), B = k.face(root, 'right', 0, -M * s, Z(L) * s), SL = k.face(root, 'rear', 49.5 * s, -M * s, Z(0) * s), SR = k.face(root, 'front', -49.5 * s, -M * s, Z(0) * s), TOP = k.face(root, 'top', 0, (105 - M) * s, Z(0) * s);
  const body = o => k.part('body', o, { zoom: 11 }), arc = (cx, c2, r, a, b, n = 14) => { const o = []; for (let i = 0; i <= n; i++) { const q = (a + (b - a) * i / n) * Math.PI / 180; o.push([cx + r * Math.cos(q), c2 + r * Math.sin(q)]); } return o; };
  const cross = (r = 2.6, m = CHR) => { const g = new T.Group; put(g, cy(r, 1, m, { top: r * .82 }), 0, 0, 0); put(g, bx(r * 1.1, r * .28, .1, HOLE), 0, 0, 1); put(g, bx(r * .28, r * 1.1, .1, HOLE), 0, 0, 1); return g; };

  /* ---- case: front frame, middle, rear frame ---- */
  { const g = new T.Group;
    put(g, rb(96.4, 98.5, 134, 3, BODY, .5), 0, 55, -146);
    put(g, rb(99, 105, 10.4, 5, BODY, 2.2), 0, M, -10.4);
    put(g, rb(99, 105, 4.8, 4.5, BODY, 1), 0, M, -155);
    /* the front frame runs on under the case; short feet at the back */
    put(g, pl([[-49, 0], [49, 0], [49, 7], [-49, 7]], 66, BODY, .8), 0, 0, -76); for (const x of [-37.5, 37.5]) put(g, rb(23, 7, 15, 1.5, BODY, .8), x, 3.5, -152); F.add(g); body(g); }
  /* side covers with their six screws */
  for (const [f, w] of [[SL, 1], [SR, -1]]) { const g = new T.Group; put(g, rb(139, 96, 1.6, .8, COV, .2), w * 80.6, 54.6, -1.5); for (const d of [14, 81, 148]) for (const y of [10, 97]) put(g, cross(2.7), w * d, y, .1); f.add(g); body(g); }
  /* left side: raised vent panel, name, type */
  { const g = new T.Group; put(g, rb(57.6, 76, 4.8, 4, COV, 2), 115, 47.4, 0); for (const d of [98.8, 106.7, 114.7, 122.6, 130.5]) { put(g, rb(3.3, 48.8, .1, 1.6, RIM), d, 52.7, 4.78); put(g, rb(2.5, 48, .16, 1.2, HOLE), d, 52.7, 4.78); } SL.add(g); part('vent', g, { zoom: 7 });
    const t = new T.Group; txt(t, 'HITACHI', 7.2, 40.6, 87.4, .16, { w: 800, color: '#d9dbdc' }); txt(t, 'DK-H200', 5.2, 40.8, 23.7, .16, { w: 700, color: '#d9dbdc' }); put(t, bx(43, .3, .05, P.ink('#c9cbcc')), 41, 19.6, .16); txt(t, 'HD MULTI FORMAT', 3.4, 41, 16.6, .16, { w: 600, color: '#d9dbdc' }); SL.add(t); body(t); }
  /* top: six threaded holes, four sunk screws, label */
  { const g = new T.Group; for (const x of [-42.5, 42.5]) for (const d of [20, 65, 144.5]) { put(g, rg(1.9, 1.35, .15, NI), x, d, 0); put(g, cy(1.35, .12, HOLE), x, d, 0); } TOP.add(g); part('m3', g, { zoom: 9 });
    const h = new T.Group; for (const [x, d] of [[-36.5, 136], [36.5, 136], [-27.6, 22.6], [27.6, 22.6]]) { put(h, cy(4.1, .12, HOLE), x, d, 0); put(h, cross(3.1, KN), x, d, -.6); } put(h, rb(33.5, 21.6, .15, .6, DK('#232326', .5)), 0, 39, 0); TOP.add(h); body(h); }
  /* foot under the front */
  { const g = new T.Group; put(g, rb(70, 10, 55, 1, BODY, .5), 0, -5, -70); F.add(g); const h = new T.Group; for (const f of [1, -1]) { const q = new T.Group; put(q, rb(27, 4.6, .3, .8, HOLE), 0, -2.4, 0); q.rotation.y = f * Math.PI / 2; q.position.set(f * 35 * s, 0, -42.5 * s); h.add(q); } F.add(h); part('foot', g, { zoom: 7, n: [.6, -.5, 1] }); part('foot', h); }

  /* ---- front ---- */
  { const g = new T.Group; for (const x of [-43.4, 43.4]) put(g, cross(3.4, KN), x, 7, .1);
    /* slots: each pair is a row of small openings */
    const slot = (x, a, b) => { put(g, rb(3, b - a + .8, .1, 1.2, RIM), x, (a + b) / 2, .02); put(g, rb(2.2, b - a, .16, .9, HOLE), x, (a + b) / 2, .02); const n = Math.round((b - a) / 2); for (let i = 1; i < n; i++) put(g, bx(2.2, .45, .2, BODY), x, a + (b - a) * i / n, .02); };
    for (const x of [-39.8, -36]) { slot(x, 84, 95.5); slot(x, 66.7, 78.4); slot(x, 15.5, 27); } slot(-39.8, 49.8, 61.4); slot(39.4, 66.3, 72.4); slot(39.4, 15.5, 27);
    /* cooling ribs above and below the mount, flat panel at the top right */
    const rib = (x, a, b) => { put(g, rb(2.1, b - a + .6, .1, 1, RIM), x, (a + b) / 2, .02); put(g, rb(1.5, b - a, .16, .7, HOLE), x, (a + b) / 2, .02); };
    for (let i = 0; i < 6; i++) { const x = -28 + i * 3.7; rib(x, 41.5 + Math.sqrt(Math.max(0, 38.5 ** 2 - (x - .9) ** 2)) - (Math.abs(x) > 24 ? 3 : 0), 101); } for (let i = 0; i < 13; i++) { const x = -23 + i * 4; rib(x, 1.8, Math.min(12.5, 41.5 - Math.sqrt(37.5 ** 2 - (x - .9) ** 2))); }
    put(g, rb(48, 24, .6, 3, COV, .3), 16.6, 90.6, .02); put(g, rb(9.8, 74, .7, 2, BODY, .4), 39.4, 40.4, -.55); for (let i = 0; i < 5; i++) put(g, rb(2, 3.8, .16, .5, HOLE), 17.4 + i * 3.6, 74.2, .02);
    F.add(g); body(g); }
  /* lens mount, B4 */
  { const g = new T.Group; put(g, cy(35, 1.6, BODY), 0, 0, 0); put(g, rg(32.8, 27.2, 14, KN), 0, 0, .8); put(g, rg(33.4, 31, 9.6, KN), 0, 0, 4.4); for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283, b = bx(.7, 1.1, 8, SOFT); b.rotation.z = a; put(g, b, 33.5 * Math.cos(a), 33.5 * Math.sin(a), 9.2); }
    put(g, rg(27.6, 20.9, 9, NI), 0, 0, 1); put(g, rg(21, 17, 7, SOFT), 0, 0, 1); put(g, cy(17.2, .4, k.mat('#101a1c', { roughness: .06, metalness: .2 })), 0, 0, 4.6); put(g, cy(12.4, .2, k.mat('#15383a', { roughness: .05, metalness: .3 })), 0, 0, 5);
    for (const a of [90, 210, 330]) put(g, pl([...arc(0, 0, 27.6, a - 21, a + 21), ...arc(0, 0, 24.2, a + 21, a - 21)], 2, CHR), 0, 0, 12.6);
    put(g, cy(1.5, .3, HOLE), 0, -29.8, 14.75); put(g, rg(1.9, 1.4, .3, CHR), 0, -29.8, 14.75); put(g, rb(4, 2.6, .5, .3, HOLE), 0, 31, 14.4);
    for (const x of [-27, 27]) for (const y of [-27, 27]) put(g, cross(3), x, y, .1); put(F, g, .9, 41.5, 0); part('mount', g, { zoom: 7 });
    const lv = new T.Group, a = cy(1.9, 6, CHR), b = cy(3.7, 10, CHR, { top: 3.4 }); a.rotation.y = b.rotation.y = Math.PI / 2; put(lv, a, 32, 0, 0); put(lv, b, 36.4, 0, 0); lv.rotation.z = 30 * Math.PI / 180; put(F, lv, .9, 41.5, 9.2); part('lever', lv, { zoom: 4, n: [.5, .3, 1] }); }
  /* mount cap, taken off in the default view */
  { const g = new T.Group; put(g, rg(27, 21.5, 3, SOFT), 0, 0, 0); for (const a of [30, 150, 270]) put(g, pl([...arc(0, 0, 29.6, a - 20, a + 20), ...arc(0, 0, 26.5, a + 20, a - 20)], 3, SOFT), 0, 0, 0); for (const a of [90, 210, 330]) { const b = bx(18, 3.4, 2.4, SOFT); b.rotation.z = a * Math.PI / 180; put(g, b, 13 * Math.cos(a * Math.PI / 180), 13 * Math.sin(a * Math.PI / 180), 1.2); } put(g, cy(5.6, 11, SOFT, { top: 5.2 }), 0, 0, 0); put(F, g, .9, 41.5, 13.4); k.part('cap', g, { zoom: 6 }); k.extra('cap', g); }
  /* clamp for the lens cable */
  { const g = new T.Group; put(g, rb(15, 13.6, 1.2, 1.4, KN, .3), 0, 0, 0); put(g, cross(2.5), 2.4, 0, 1.2); const pts = [...arc(-9.4, 4.6, 5.2, 0, -190, 20), ...arc(-9.4, 4.6, 4.1, -190, 0, 20)].reverse(), h = pl(pts, 13.6, KN); h.rotation.x = Math.PI / 2; put(g, h, 0, 6.8, 1); put(F, g, -42.4, 38.4, .1); part('clamp', g, { zoom: 3.6, n: [-.5, .4, 1] }); }

  /* ---- back ---- */
  for (const x of [-44.7, 44.4]) for (const y of [100.4, 15.2]) { const c = cross(2.6); put(B, c, x, y, .1); body(c); } for (const x of [-43.5, 43.2]) { const c = cross(3.3, KN); put(B, c, x, 6.2, .1); body(c); }
  /* fan behind a grille: 6 x 6 openings without the corners and the middle */
  { const g = new T.Group; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = (i - 2.5) * 6.5, y = (j - 2.5) * 6.5; if ((i % 5 == 0 && j % 5 == 0) || ((i == 2 || i == 3) && (j == 2 || j == 3))) continue; put(g, bx(5.8, 5.8, .1, RIM), x, y, .02); put(g, bx(5.3, 5.3, .14, HOLE), x, y, .02); }
    for (const r of [17, 11.6]) for (let i = 0; i < 80; i++) { const a = i / 80 * 6.283, x = r * Math.cos(a), y = r * Math.sin(a), u = (x / 6.5 + 3) % 1, v = (y / 6.5 + 3) % 1; if (Math.min(u, 1 - u) < .1 || Math.min(v, 1 - v) < .1 || (Math.abs(x) < 6.6 && Math.abs(y) < 6.6)) continue; const b = bx(1.4, .4, .03, RIM); b.rotation.z = a + Math.PI / 2; put(g, b, x, y, .16); }
    for (const x of [-16.2, 16.2]) for (const y of [-16.2, 16.2]) put(g, cross(3), x, y, .1); put(B, g, -24.6, 76.7, 0); part('fan', g, { zoom: 5 }); }
  const lab = (g, t, x, y, h = 2.2) => txt(g, t, h, x, y, .1);
  { const g = new T.Group; put(g, rb(17, 14, .2, .5, HOLE), 0, 0, 0); const j = P.rj45(1); j.scale.set(.9, 1.12, 1); put(g, j, 0, 0, .1); lab(g, 'REMOTE2', 17.4, -2); put(B, g, 21.1, 92.4, 0); part('remote2', g, { zoom: 3.4 }); }
  { const g = new T.Group, D = (w, h, t) => { const a = w / 2, b = h / 2, r = 1.8; return [[-a + r, b], [a - r, b], [a, b - r], [a - t, -b + r], [a - t - r, -b], [-a + t + r, -b], [-a + t, -b + r], [-a, b - r]]; }; g.add(P.holed(P.shape(D(18.6, 11.4, 1.5)), [D(16.4, 9.2, 1.4).reverse()], 5, CHR, .3)); g.add(pl(D(16.6, 9.4, 1.4), 4.3, k.mat('#15171b', { roughness: .6 })));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const x = -4.7 + i * 2.3 + (r == 1 ? 1.1 : 0), y = 2.4 - r * 2.4; put(g, rg(.72, .42, .2, GOLD), x, y, 4.3); put(g, cy(.42, .1, HOLE), x, y, 4.3); }
    for (const a of [-1, 1]) { put(g, cy(2.7, 3, NI, { seg: 6 }), a * 12.5, 0, 0); put(g, rg(2, 1.2, 1, CHR), a * 12.5, 0, 3); put(g, cy(1.2, .2, HOLE), a * 12.5, 0, 3.2); } lab(g, 'VF OUT', 0, 7.8); put(B, g, 13.8, 73.5, 0); part('vfout', g, { zoom: 3.4 }); }
  { const g = new T.Group; put(g, rb(3.6, 8, .3, .6, HOLE), 0, 0, 0); put(g, rb(2.7, 3.6, 1.6, .5, KN, .2), 0, -1.7, .2); lab(g, 'RS-232C', 0, 6.4, 1.9); lab(g, 'RU', 0, -6.4, 1.9); put(B, g, 34.2, 72.9, 0); part('rsw', g, { zoom: 2.8 }); }
  /* buttons: round, in arrow-shaped frames */
  const btn = (r = 2.4) => { const g = new T.Group; put(g, rg(r + .5, r - .3, .5, NI), 0, 0, 0); put(g, cy(r - .5, 1.3, KN, { top: r - .7 }), 0, 0, 0); return g; }, ink = P.ink(INK), arrow = a => { const f = (w, e) => [[-w + 1.7, -5.4 + e], [w - 1.7, -5.4 + e], [w, -3.6 + e], [w, 1.4], [0, 4.7 - e * 1.4], [-w, 1.4], [-w, -3.6 + e]], g = new T.Group; g.add(P.flat(pl(f(3.1, 0), .08, ink))); g.add(pl(f(2.8, .3), .1, BODY)); g.rotation.z = a; return g; };
  for (const [id, x, y, a, lx, ly, t] of [['u', 28.9, 55.5, 0, 0, -3.8, 'U'], ['l', 21.4, 47.9, Math.PI / 2, 3.8, 0, 'L'], ['r', 36.4, 47.9, -Math.PI / 2, -3.8, 0, 'R'], ['d', 28.9, 40.3, Math.PI, 0, 3.8, 'D']]) { const g = new T.Group; put(g, arrow(a), 0, 0, .02); put(g, btn(2.2), 0, 0, .12); lab(g, t, lx, ly, 1.9); if (id == 'l') { lab(g, 'AWB', 0, -8.2, 2); put(g, bx(.3, 2.4, .05, ink), 0, -5.6, .1); } if (id == 'r') { lab(g, 'ABB', 0, 7.6, 2); put(g, bx(.3, 2, .05, ink), 0, 5.4, .1); } if (id == 'd') { lab(g, 'BAR', 8.6, 0, 2); put(g, bx(1.6, .3, .05, ink), 5.2, 0, .1); } put(B, g, x, y, 0); part(id, g, { zoom: 2.6, press: 1 }); }
  { const g = new T.Group; put(g, btn(), 0, 0, .05); lab(g, 'MENU', 0, 4.6); put(B, g, 11.1, 55.5, 0); part('menu', g, { zoom: 2.6, press: 1 }); }
  { const g = new T.Group; put(g, btn(), 0, 0, .05); lab(g, 'FILTER', 8.9, -4.4, 2); for (const [w, h, x, y] of [[.3, 1.6, 0, -3.8], [4.3, .3, 2.15, -4.5], [3.9, .3, 15.8, -4.5], [.3, 1.8, 17.8, -3.7]]) put(g, bx(w, h, .05, ink), x, y, .1); put(B, g, 11.1, 37.9, 0); part('filt', g, { zoom: 2.8, press: 1 }); }
  for (const [id, x, t] of [['sdi', -37.9, 'SDI OUT'], ['mon', -19.8, 'MON OUT'], ['gl', -2, 'GL IN']]) { const g = new T.Group, b = P.bnc(12.4); b.scale.set(.78, .78, 1); put(g, b, 0, 0, 0); lab(g, t, 0, 8.6); put(B, g, x, 47, 0); part(id, g, { zoom: 3 }); }
  { const g = new T.Group; put(g, rb(24, 22, 1, .5, PLATE, .2), 0, 0, 0); const x = P.xlr('m4'); x.scale.set(.86, .86, 1); put(g, x, 0, 0, 1); lab(g, 'DC IN (10.5-17V)', 0, 13.6, 2.1); put(B, g, -23.3, 23.3, 0); part('dcin', g, { zoom: 3.4 }); }
  { const g = new T.Group; put(g, rg(2, 1.4, .7, KN), 0, 0, 0); const l = P.glow(2.7, 2.7, .7, 1.35, '#0fbf3f'); put(g, l, 0, 0, 0); lab(g, 'POWER', -.4, 5.4, 2.1); put(B, g, -4, 20.3, 0); part('led', g, { zoom: 2.4 }); }
  const round = (r, pins, t, ly) => { const g = new T.Group; put(g, rg(r, r * .74, 4.6, CHR), 0, 0, 0); put(g, rg(r + .4, r - .5, .8, NI), 0, 0, 0); put(g, cy(r * .75, 1.2, SOFT), 0, 0, 0); put(g, cy(r * .6, 3.8, k.mat('#101113', { roughness: .5 })), 0, 0, 0); for (const [x, y] of pins) { put(g, rg(.62, .36, .2, GOLD), x * r, y * r, 3.8); put(g, cy(.36, .1, HOLE), x * r, y * r, 3.8); } put(g, bx(1.1, .8, 3.4, CHR), 0, r * .68, .8); lab(g, t, 0, ly); return g; }, cir = (n, q, o = 0) => Array.from({ length: n }, (_, i) => [q * Math.cos(o + i / n * 6.283), q * Math.sin(o + i / n * 6.283)]);
  { const g = round(6, cir(4, .32, Math.PI / 4), 'REMOTE1', 8.5); put(B, g, 8.9, 17.8, 0); part('remote1', g, { zoom: 2.8 }); }
  { const g = round(7.5, [...cir(9, .46, .35), ...cir(3, .19, .5)], 'LENS', 9.8); put(B, g, 27.8, 19.3, 0); part('lens', g, { zoom: 2.8 }); }
  return root;
}
