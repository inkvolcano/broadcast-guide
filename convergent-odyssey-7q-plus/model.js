/* 3D model of the Convergent Design Odyssey7Q+. Millimetres; x = left to right seen from the screen, y = up, screen towards +z, z = 0 is the front edge.
   200.7 x 131.4 x 25.4 mm from the mechanical drawings (printed page 19). Rear and sides measured in those drawings; bottom, top and sides also in the square-on pictures on pages 17 and 18; front in the pictures on the cover and page 24. */
function Odyssey7Q(k) {
  const T = k.T, s = .055, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root); root.position.z = 12.7 * s;
  const BODY = P.dark('#18191b', .66), FIN = P.dark('#161719', .7), DK = P.dark('#121315', .7), HOLE = P.HOLE, INK = '#e8eaeb', NI = k.mat('#d0d1d2', { metalness: .92, roughness: .28 }), GR = k.mat('#8b8e93', { metalness: .3, roughness: .5 });
  const W = 200.7, H = 131.4, X0 = W / 2, Y0 = H / 2, RR = 15.9, D = 21.9, NZ = 4.8;
  /* case: a full front slice, then a slice with the notch in the middle of the top edge */
  const arc = (o, i, q, n = 12) => { const r = RR - i, sx = q == 0 || q == 3 ? 1 : -1, sy = q < 2 ? 1 : -1; for (let j = 0; j <= n; j++) { const t = (q + j / n) * Math.PI / 2; o.push([sx * (X0 - i - r) + Math.cos(t) * r, sy * (Y0 - i - r) + Math.sin(t) * r]); } };
  const ring = (i, z) => { const o = []; for (let q = 0; q < 4; q++) arc(o, i, q); return o.map(([x, y]) => [x, y, z]); };
  root.add(P.skin([ring(0, -NZ), ring(0, -.7), ring(.25, -.2), ring(.7, 0)], BODY));
  { const o = []; arc(o, 0, 0); o.push([9.25, Y0], [9.25, 51.5]); for (let j = 1; j <= 6; j++) { const t = -j / 6 * Math.PI / 2; o.push([4.65 + Math.cos(t) * 4.6, 51.5 + Math.sin(t) * 4.6]); } for (let j = 0; j <= 6; j++) { const t = -Math.PI / 2 - j / 6 * Math.PI / 2; o.push([-4.65 + Math.cos(t) * 4.6, 51.5 + Math.sin(t) * 4.6]); } o.push([-9.25, Y0]); arc(o, 0, 1); arc(o, 0, 2); arc(o, 0, 3); put(root, P.pl(o, D - NZ + .02, BODY), 0, 0, -D); }
  const seam = P.dark('#101113', .9);

  /* rear: fins, centre channel, screws. r = x as in the rear drawing */
  const R = k.face(root, 'right', 0, 0, -D * s), fin = (x, y0, y1, h = 3.5) => { const g = new T.Group; g.add(rb(2.3, y1 - y0, 1, 1.1, FIN, .3)); put(g, rb(1.2, y1 - y0 - .8, h, .55, FIN, .25), 0, 0, 0); put(R, g, x, (y0 + y1) / 2, 0); };
  const PX = 7.34, fx = [193, 262, 332, 402, 471, 541, 611, 681].map(v => (v - 785.5) / PX), heat = new T.Group;
  { const keep = R.children.length; for (const x of fx) for (const d of [-1, 1]) { const pock = x < -40 && x > -54; fin(d * x, -47.8, pock ? 61.9 : 65.3); } for (const d of [-1, 1]) { fin(d * 90.25, -47.8, 47.3); fin(d * 99.2, -47.8, 47.3); }
    const mv = R.children.slice(keep); mv.forEach(o => heat.add(o)); R.add(heat); k.part('fins', heat, { zoom: 9 }); }
  for (const d of [-1, 1]) { put(R, rb(12.8, 12.9, .12, 1.6, DK), d * (422 - 785.5) / PX, 47.7, .02); fin(d * (402 - 785.5) / PX, 41, 61.9); fin(d * (471 - 785.5) / PX, 41, 61.9); }
  for (const d of [-1, 1]) put(R, rb(1.7, 112, 3.5, .7, FIN, .3), d * 4.8, -9.7, 0);
  /* raised pad with the rear mount */
  { const pad = [[-4.6, -56], [4.6, -56], [4.6, -29.5]]; const a = [[-4.6, -58]]; for (let j = 0; j <= 10; j++) { const t = Math.PI - j / 10 * Math.PI; a.push([Math.cos(t) * 4.3, -58.6 + Math.sin(t) * 5]); } a.push([4.6, -58], [4.6, -29]); for (let j = 0; j <= 10; j++) { const t = -j / 10 * Math.PI; a.push([Math.cos(t) * 4.3, -24.8 + Math.sin(t) * 4.4]); } a.push([-4.6, -29]); put(R, P.pl(a.reverse(), 3.4, FIN, .15), 0, 0, 0); }
  const thread = r => { const g = new T.Group; g.add(rg(r + .55, r, .35, NI)); put(g, cy(r, .12, HOLE)); for (let i = 0; i < 2; i++) put(g, rg(r, r - .25, .08, GR), 0, 0, .14 + i * .1); return g; };
  const mount = new T.Group; root.add(mount); { const m = k.face(mount, 'right', 0, 0, -(D + 3.4) * s); put(m, thread(3.1), 0, -47.5, .02); put(m, cy(2.3, .1, HOLE), 0, -33.5, .02); for (const x of [-88.9, 88.9]) for (const y of [30, -30]) { const g = new T.Group; put(g, rb(4.6, 9.8, .9, 1.4, FIN, .2)); put(g, rg(1.9, 1.35, .3, NI), 0, 0, .9); put(g, cy(1.35, .1, HOLE), 0, 0, .92); put(m, g, x, y, -3.35); } k.part('mount', mount, { zoom: 11 }); }
  { const g = new T.Group; for (const [x, y] of [[-91.8, 51.4], [91.8, 51.4], [-91.8, -51.9], [91.8, -51.9], [0, 13.8]]) { put(g, rg(3.4, 3, .3, DK), x, y, 0); const q = P.torx(2.7); q.scale.z = .5; put(g, q, x, y, .02); } put(R, g, 0, 0, .02); k.part('screws', g, { zoom: 9 }); }

  /* front: glass with the printed names, and the screen */
  const F = k.face(root, 'left', 0, 0, 0), g = new T.Group; { const o = []; for (let q = 0; q < 4; q++) arc(o, 1.1, q); g.add(P.pl(o, .12, P.dark('#070708', .75, { reflectivity: 0 }))); } put(F, g, 0, 0, .02);
  const scr = k.screen(165.8 * s, 103.6 * s, 1280, (c, w, h, st) => OD_DRAW(c, w, h, st.od)); put(g, scr, 0, 1.05, .2); k.part('screen', g, { zoom: 10 }); document.fonts?.ready.then(() => k.screens.forEach(f => f({})));
  const tx = (t, h, x, y, a = 'center') => put(F, P.text(t, h, { color: INK, align: a, w: 500 }), x, y, .2), two = (a, b, x, y) => { tx(a, 1.9, x, y + 1.3); tx(b, 1.9, x, y - 1.3); };
  tx('SSD 1', 1.9, -50, 56.7); tx('SSD 2', 1.9, 48.4, 56.7); tx('ODYSSEY7Q+', 3.6, 0, 58.4); tx('convergent design', 2.6, 4.4, -54.4);
  two('F1', 'LOCK', -91.6, 31.9); two('F2', 'SHUT DOWN', -91.6, 11.9); tx('USB', 1.7, 91.6, 34); two('HDMI', 'IN', 91.6, 13.4); tx('RMT', 1.7, 91.6, -34.2);
  const BX = [-61.6, -45.1, -28.7, -12.2, 20.8, 37.2, 53.7]; [['PWR', 'ON', -77.8], ['SDI A', 'IN', BX[0]], ['SDI B', 'IN', BX[1]], ['LTC', 'IO', BX[2]], ['SDI A', 'IO', BX[3]], ['HDMI', 'OUT', 4.4], ['SDI B', 'IO', BX[4]], ['SDI A', 'OUT', BX[5]], ['SDI B', 'OUT', BX[6]], ['AUD', 'IN', 67], ['AUD', 'OUT', 79]].forEach(([a, b, x]) => two(a, b, x, -60.2));

  /* underside: x left to right, y towards the front (picture on page 17) */
  const U = k.face(root, 'bottom', 0, -Y0 * s, 0), add = (id, o, x, z, q = {}) => { k.part(id, o, { zoom: 5, ...q }); put(U, o, x, -z, .02); };
  const bnc = () => { const b = new T.Group, m = NI.clone(); m.side = T.DoubleSide; b.add(rg(6.1, 5.2, .25, HOLE)); const q = new T.LatheGeometry([[5.4, .1], [5.4, 1], [4.85, 1.3], [4.85, 6], [4.6, 6.6], [4.6, 8], [4.85, 8.6], [4.85, 11], [4.1, 11], [4.1, 1.5], [0, 1.5]].map(v => new T.Vector2(v[0] * s, v[1] * s)), 48); q.rotateX(Math.PI / 2); b.add(k.mesh(q, m)); put(b, rg(3.4, 1.4, 7.6, k.mat('#e8e6de', { roughness: .6 })), 0, 0, 1.6); put(b, rg(1.05, .5, 7.8, P.GOLD), 0, 0, 1.6); for (const a of [1, -1]) { const h = new T.Group, p = cy(.95, 1.1, NI, { seg: 18 }); p.rotation.x = -a * Math.PI / 2; h.add(p); put(b, h, 0, a * 4.7, 7.1); } return b; };
  ['ain', 'bin', 'ltc', 'aio', 'bio', 'aout', 'bout'].forEach((id, i) => add(id, bnc(), BX[i], 9));
  { const b = new T.Group; b.add(rg(3.2, 2.2, .2, HOLE)); b.add(cy(2.1, .7, GR, { top: 1.95 })); add('pwrbtn', b, -77.6, 6.4, { press: .02, zoom: 4 }); }
  { const b = new T.Group; b.add(rg(3.9, 2.35, 3, NI)); b.add(cy(2.35, 1.6, P.dark('#3a3b3e', .6))); for (const x of [-.85, .85]) for (const y of [-.85, .85]) put(b, cy(.32, 1, P.GOLD, { seg: 12 }), x, y, 1.6); add('dc', b, -78, 15, { zoom: 4 }); }
  const mini = () => { const b = new T.Group, q = [[-5.6, 1.6], [5.6, 1.6], [5.6, -.2], [4.4, -1.6], [-4.4, -1.6], [-5.6, -.2]], i = q.map(([x, y]) => [x * .92, y * .78]); b.add(P.holed(P.shape(q.slice().reverse()), [i], .9, P.CHR, .08)); put(b, P.pl(i.slice().reverse(), .1, HOLE)); put(b, bx(8.4, .7, .7, k.mat('#2f7a3a', { roughness: .6 })), 0, .15, .1); for (let n = 0; n < 12; n++) put(b, bx(.32, .14, .72, P.GOLD), -3.85 + n * .7, .55, .12); return b; };
  { const b = new T.Group; b.add(rb(14.7, 9.8, .1, 2.8, DK)); put(b, rb(13.8, 4, .12, 1.6, HOLE), 0, .2, .04); const m = mini(); m.rotation.z = Math.PI; put(b, m, 0, .2, .14); add('hdmiout', b, 4.4, 10.3, { zoom: 4 }); }
  const jack = () => { const b = new T.Group; b.add(rg(2.5, 1.75, .9, P.dark('#1a1b1d', .5))); put(b, rg(1.8, 1.6, .5, GR)); b.add(cy(1.65, .12, HOLE)); return b; }; add('audin', jack(), 67, 11.1, { zoom: 4 }); add('audout', jack(), 79, 11.1, { zoom: 4 });

  /* top: x left to right, y towards the rear. SSDs with their handles, page 17 and the drawing on page 19 */
  const TF = k.face(root, 'top', 0, Y0 * s, 0); [['ssd1', -49.7], ['ssd2', 49.5]].forEach(([id, x]) => { const b = new T.Group; b.add(rb(73, 8.7, .1, 1.2, HOLE)); put(b, rb(69.8, 7, .3, .5, P.dark('#1c1d1f', .7)), 0, .2, .05);
    /* handle: a loop of folded plate, standing 12 mm above the case */
    const tr = [[-17.6, 0], [17.6, 0], [13.6, 10], [13.3, 11.9], [-13.3, 11.9], [-13.6, 10]], win = P.rr(26, 6, 3, 0, 5).reverse(), up = new T.Group; for (const z of [-1.5, 1.1]) { const q = P.holed(P.shape(tr), [win.map(p => p.slice())], .9, P.dark('#1b1c1f', .5), .1); put(up, q, 0, 0, z); } put(up, rb(26.6, 1, 3.4, .45, P.dark('#1b1c1f', .5), .1), 0, 11.4, -1.5); up.rotation.x = -Math.PI / 2; up.rotation.y = 0; const st = new T.Group; up.rotation.x = Math.PI / 2; st.add(up); put(b, st, 0, .8, .2); put(b, bx(39, 3, .5, k.mat('#55585d', { metalness: .3, roughness: .5 })), 0, 2.4, .3); put(b, rb(11, 3.2, .8, .4, DK, .1), 0, 2.4, .3);
    k.part(id, b, { zoom: 6 }); put(TF, b, x, 15.8, .02); });

  /* left side: x from the rear to the front; right side: x from the front to the rear */
  const L = k.face(root, 'front', -X0 * s, 0, 0), Rt = k.face(root, 'rear', X0 * s, 0, 0), side = (f, id, o, y, z, q) => { if (id) k.part(id, o, { zoom: 4.5, ...q }); put(f, o, (f == L ? -1 : 1) * z, y, .02); };
  for (const [id, y] of [['f1', 31.9], ['f2', 11.9]]) { const b = new T.Group; b.add(rg(3.1, 2.3, .2, HOLE)); b.add(cy(2.2, .7, GR, { top: 2.05 })); side(L, id, b, y, 9.4, { press: .02 }); }
  { const all = new T.Group; root.add(all); const l = k.face(all, 'front', -X0 * s, 0, 0), r = k.face(all, 'rear', X0 * s, 0, 0); for (const [f, d] of [[l, -1], [r, 1]]) { put(f, thread(3.1), d * 14.9, -4.7, .02); for (const y of [30, -30]) { put(f, rg(1.65, 1.3, .25, NI), d * 18.2, y, .02); put(f, cy(1.3, .1, HOLE), d * 18.2, y, .02); } } k.part('sidemount', all, { zoom: 9, az: -90 }); }
  const V = o => { const q = new T.Group; o.rotation.z = Math.PI / 2; q.add(o); return q; };
  { const b = new T.Group; b.add(rb(11.3, 8, .1, 2, DK)); put(b, rb(9.2, 3.6, .1, 1.5, HOLE), 0, 0, .04); const q = [[-3.7, .95], [3.7, .95], [3.7, 0], [2.6, -1], [-2.6, -1], [-3.7, 0]], i = q.map(([x, y]) => [x * .9, y * .75]); put(b, P.holed(P.shape(q.slice().reverse()), [i], .8, P.CHR, .06), 0, 0, .14); put(b, bx(4.6, .5, .6, DK), 0, .1, .15); side(Rt, 'usb', V(b), 34, 9.8); }
  { const b = new T.Group; b.add(rb(15.2, 9.7, .1, 2.8, DK)); put(b, rb(13.8, 4, .12, 1.6, HOLE), 0, .1, .04); put(b, mini(), 0, .1, .14); side(Rt, 'hdmiin', V(b), 13.4, 10.1); }
  { const b = new T.Group; b.add(rb(7, 3.1, .1, .8, HOLE)); side(Rt, 'lock', V(b), -18.1, 14.6); }
  { const b = new T.Group; b.add(rb(9.7, 7.4, .1, .7, HOLE)); put(b, rb(5.2, 3, 1.2, .3, P.dark('#17181a', .5), .1), 0, .1, .05); for (let i = 0; i < 4; i++) put(b, bx(.4, .8, .1, P.GOLD), -1.35 + i * .9, .1, 1.26); side(Rt, 'rmt', V(b), -34.2, 10.5); }
  P.backlight(root); P.finish(root);
}
