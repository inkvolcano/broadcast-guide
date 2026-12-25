/* Datavideo PTC-140 and PTC-140NDI. Measured in the drawings of the manual: size drawings on page 112, rear on page 10, underside on page 12; colours from product photos. */
function PTC140(k, ndi) {
  const C = PTCBody(k), { P, X, M, B, under, part, lb, line, patch, onWall, INK, T } = C, { put, cy, rb, bx, rg } = P, { two } = X, s = C.s;
  /* front: window for the remote and two tally lights */
  const win = new T.Group; C.base.add(win); patch(win, -40, 40, 14.5, 28, M.GLOSS); k.part('irwin', win, { zoom: 9, el: .14, az: 0 });
  const on = two(new T.MeshBasicMaterial({ color: '#ff2a1c', toneMapped: false })), off = two(new T.MeshPhysicalMaterial({ color: '#5c1512', roughness: .35 })); const qs = [1, -1].map(d => { const g = new T.Group; C.base.add(g); const q = patch(g, d < 0 ? -60 : 43.4, d < 0 ? -43.4 : 60, 14.5, 28, off, .15, 2); k.part('tally', g, { zoom: 7, el: .14, az: d * .85 }); return q; }); const cl = qs.map(q => q.material); k.screens.push(S => { const v = S.tally; qs.forEach((q, i) => { q.material = v ? on : cl[i]; if (v) on.color.set(v == 'g' ? '#27d34f' : '#ff2a1c'); }); });
  C.base.add(onWall(new T.Group, P.text('datavideo', 6, { color: INK, w: 700 }), 0, 7.5));
  if (ndi) for (const d of [1]) { const g = k.face(C.base, 'left', d * C.wall(18) * s, 18 * s, -46 * s); g.rotation.set(0, Math.PI / 2, 0); put(g, P.text('NDI', 13, { color: INK, w: 600 }), -13, 0, .5); put(g, P.flat(bx(.5, 20, .05, P.ink(INK))), 1, 0, .5); put(g, P.text('HX', 9, { color: INK, w: 300 }), 9.5, -1, .5); }
  /* lens */
  PTCLens(k, C, [[28.9, 51.5], [29.1, 53.6], [28.6, 54.2, M.GLOSS], [25.6, 54.2, two(P.dark('#262a33', .35))], [24, 52.6], [22.5, 52.4], [21.3, 49.4], [19.6, 49], [18.4, 44]].map(r => [r[0], r[1], r[2] || M.GLOSS]), 126.3 - C.o.head.y, 18.3);
  /* rear */
  const rj = (g, x, m = '#a7aaac') => { const o = [[-6.6, -4.9], [6.6, -4.9], [6.6, 3], [3.6, 3], [3.6, 4.7], [2.4, 4.7], [2.4, 6], [-2.4, 6], [-2.4, 4.7], [-3.6, 4.7], [-3.6, 3], [-6.6, 3]]; put(g, P.pl(o, .1, M.HOLE), x, -.4, 1.05); for (let i = 0; i < 8; i++) put(g, bx(.5, 2.8, .1, P.GOLD), x + (i - 3.5) * 1.05, -3.7, 1.15); };
  const nut = (r, t, m) => { const h = cy(r, t, m, { seg: 6 }); h.rotation.z = Math.PI / 6; return h; };
  { const J = P.dark('#1b1c1f', .5); const f = new T.Group; f.add(rb(33, 14.2, 1, .4, J, .1)); put(B, f, -40.1, 20.3, .4); for (const [id, x] of [['rs232', -48], ['rs422', -31.7]]) { const g = new T.Group; put(g, rb(15.6, 13.6, .1, .3, J), 0, 0, .95); rj(g, 0); part(id, g, x, 20.3, .4); } }
  lb('RS-232', -48, 31.8); lb('RS-422/', -31.7, 32); lb('RS-485', -31.7, 29.4);
  { const g = new T.Group; g.add(X.jack(1.8, 3.1, M.BLK)); part('audioin', g, -17, 16.1); lb('AUDIO', -16.8, 32); lb('IN', -16.8, 29.4); line(-17, 23.6, 1.1, 7.6); }
  { const g = new T.Group; put(g, nut(9.9, 1.6, P.NI), 0, 0, 0); put(g, P.bnc(14), 0, 0, .6); part('sdi', g, -1.8, 20.3); lb('SDI OUT', -1.8, 32); }
  part('hdmi', P.hdmi(), 18.5, 16.9); lb('HDMI', 18.5, 32); lb('OUT', 18.5, 29.4); line(18.5, 24, 1.4, 6.6);
  { const g = new T.Group; g.add(P.fr(22.4, 7.4, 2.2, .9, 1.2, P.dark('#202226', .5))); put(g, bx(20, 5.6, 1, M.BLK), 0, 0, .3); for (const x of [-6.2, 6.2]) { put(g, cy(2.7, 1.2, P.NI), x, 0, 1.2); const c = P.cross(2.1); put(g, c, x, 0, 2.3); } part('clamp', g, 18.5, 8.3); }
  { const g = new T.Group; g.add(rb(17.4, 14.4, 1, .3, k.mat('#a7aaac', { metalness: .85, roughness: .35 }), .1)); rj(g, 0); for (const [x, c] of [[-6.9, '#4fae3c'], [6.9, '#c9a21c']]) put(g, rb(2.8, 2.2, .3, .15, k.mat(c, { roughness: .4 })), x, 5.7, .95); part('lan', g, 38.4, 20.3); if (ndi) { lb('NDI|HX', 38.4, 32, 1.9); lb('DVIP', 38.4, 29.4, 1.9); } else lb('LAN', 38.4, 32); }
  { const g = new T.Group; g.add(nut(5.6, 1.3, P.NI)); put(g, rg(3.9, 2.9, 3.4, P.NI), 0, 0, 1); put(g, cy(2.9, .2, M.HOLE), 0, 0, 1.25); put(g, cy(.75, 2.4, P.NI, { seg: 20 }), 0, 0, 1.4); part('dc', g, 53.9, 20.2); lb('DC IN 12V', 53.6, 32, 1.9); line(50.6, 28.6, 1.6, .22); line(50.6, 28.6, .22, 1.6); line(56.9, 28.6, 1.6, .22); line(52.2, 28.6, 1, .2); line(55.2, 28.6, 1.4, .2); put(B, P.flat(rg(1.5, 1.2, .04, P.ink(INK))), 53.8, 28.6, .56); put(B, P.flat(cy(.8, .04, P.ink(INK))), 53.8, 28.6, .56); }
  { const w = ndi ? 25 : 21, x = ndi ? -44.5 : -46.6; put(B, P.flat(rb(w, 3.6, .06, .2, P.ink('#7fbfe6'))), x, 7.2, .52); put(B, P.text(ndi ? 'PTC-140 NDI' : 'PTC-140', 2.5, { color: '#16202a', w: 700 }), x, 7.2, .62); const t = (q, y) => put(B, P.text(q, 2.4, { color: INK, w: 600, align: 'left' }), ndi ? -30.5 : -34.7, y, .6); ndi ? t('NDI PTZ CAMERA', 7.2) : (t('PTZ IP STREAMING', 8.7), t('CAMERA', 5.5)); put(B, P.text('datavideo', 4.6, { color: INK, w: 700 }), 47, 7.8, .6); }
  /* loops for the safety rope */
  { const G = P.dark('#16171a', .5); for (const d of [1, -1]) { const g = new T.Group; B.add(g); const o = P.rr(20, 26, 4.5, 6, 0), q = P.holed(P.shape(o.concat()), [P.rr(8.6, 15.6, 1.6, 7.4, -.5).reverse()], 1.5, G, .1); q.rotation.y = -Math.PI / 2; put(g, q, d * 65.8 + .75, 16.2, 0); k.part('rope', g, { zoom: 5, az: -d * .7 }); } }
  /* underside. Seen from below with the front up */
  { const U = under, seat = (x, y, m) => { put(U, rg(6.2, 5.9, .06, M.BLK), x, y, .2); put(U, rg(4.7, 4.4, .06, M.BLK), x, y, .2); if (m) put(U, m, x, y, .15); }, R = (x, y, w, h) => put(U, rb(w, h, .1, .8, M.HOLE), x, y, .2);
    const sc = new T.Group; for (const [x, y] of [[-38.1, 53.8], [38.2, 53.8], [-66.4, -77.2], [66.5, -77.2], [0, 52.5], [-65.5, -9.9], [65.5, -9.9], [0, -53.6]]) seat(x, y, P.cross(3));
    const ft = new T.Group; for (const [x, y] of [[-48.4, 25.5], [48.4, 25.5], [-48.4, -59.3], [48.4, -59.3]]) { const o = new T.Group; o.add(cy(6.4, .9, M.BLK)); const d = X.lathe([[5.2, .9], [4.4, 1.35], [2.4, 1.5], [0, 1.5]], P.dark('#17181a', .8), o, 40); d.rotation.x = Math.PI / 2; put(ft, o, x, y, .1); } k.part('feet', ft, { zoom: 11, el: -.2, az: 0 }); U.add(ft);
    R(0, 30.2, 41.6, 26); R(0, -33.5, 51.2, 26); put(U, rb(30.4, 15, .1, 1.5, P.dark('#24272d', .7)), 0, -35, .28); R(0, -68.4, 41.6, 10.9);
    const m = new T.Group; for (const [y, r] of [[5.5, 3.1], [-8.6, 3.3]]) { put(m, rg(r + .8, r, .5, P.NI), 0, y, .1); put(m, cy(r, .1, M.HOLE), 0, y, .2); } k.part('mount', m, { zoom: 5, el: -.2, az: 0 }); U.add(m);
    const h = new T.Group; for (const [x, y] of [[0, 65], [-56.7, -33.5], [56.7, -33.5]]) { put(h, rg(1.9, 1.4, .3, P.NI), x, y, .15); put(h, cy(1.4, .1, M.HOLE), x, y, .22); } k.part('holes', h, { zoom: 10, el: -.2, az: 0 }); U.add(h);
    X.tag(U, 30, 5, .3, 3.6); }
  C.finish();
}
