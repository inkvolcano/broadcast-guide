/* 3D model of the Bolin VCC-M2H10BI-4FN1. Millimetres; x = right seen from the front, y = up from the bottom, lens towards +z, z = 0 is the axis the camera turns on.
   Measured in the size drawing (manual page 35: 145 across, 154.5 high, tilt axis at 105.5), the drawings of page 8 and product photos of the front, rear and side. */
function BOLIN2(k) {
  const T = k.T, s = .05, P = HDParts(k, s), X = PTZShape(k, P, s), { rb, cy, rg, bx, put } = P, { grid, lathe, round, two } = X, root = new T.Group, all = new T.Group; k.scene.add(root); root.add(all); all.position.y = -77 * s;
  const BODY = two(P.dark('#17181a', .42)), GRAY = two(P.dark('#2f3033', .6)), DEEP = two(P.dark('#0d0e10', .95, { reflectivity: 0 })), MATT = two(P.dark('#1c1d20', .7)), PAN = P.dark('#37322f', .6), BLK = two(P.dark('#0a0b0c', .6)), UNDER = P.dark('#26282b', .6), INK = '#e2e5e7', R = 72.5;

  /* base: a drum with a chamfered top edge, open at the back where the connectors are (between -A and A) */
  const base = new T.Group; all.add(base); const HX = 47.6, A = Math.asin(HX / R), arc = (p, m, g, a = A) => { for (let i = 1; i < p.length; i++) { const [r0, y0] = p[i - 1], [r1, y1] = p[i]; grid(1, 150, (v, u) => { const t = Math.PI + a + u * (Math.PI * 2 - 2 * a), r = v ? r1 : r0; return [Math.sin(t) * r, v ? y1 : y0, Math.cos(t) * r]; }, m, g); } };
  arc([[71.5, .6], [R, 1.6], [R, 38.6], [69.6, 41.8]], BODY, base); lathe([[69.6, 41.8], [66.2, 41.8]], BODY, base); lathe([[66.4, 41.8], [66.4, 43]], BLK, base);
  /* turning plate on the base */
  const yoke = new T.Group; all.add(yoke); lathe([[65.4, 42.4], [65.4, 44.6], [62.8, 46.9], [0, 46.9]], BODY, yoke, 120, 0);
  /* back: flat panel, lid above it, lip below it, a fin on each side */
  const zp = -63, back = z => z * s, SB = [];
  { const lid = (y0, y1, r) => { const n = 40, w = 46.6, zz = x => -Math.sqrt(r * r - x * x); grid(1, n, (v, u) => { const x = (u * 2 - 1) * w; return [x, v ? y1 : y0, zz(x)]; }, BODY, base, [0, 0, -1]); for (const [y, o] of [[y1, 1], [y0, -1]]) grid(1, n, (v, u) => { const x = (u * 2 - 1) * w; return [x, y, v ? zz(x) : zp + 2]; }, BODY, base, [0, o, 0]); for (const d of [-1, 1]) grid(1, 1, (v, u) => [d * w, v ? y1 : y0, u ? zz(w) : zp + 2], BODY, base, [d, 0, 0]); };
    lid(36.8, 41.6, 78.5); lid(.8, 2.8, 78.5);
    grid(1, 24, (v, u) => { const x = (u * 2 - 1) * HX; return [x, 41.6, v ? -Math.sqrt(69.6 ** 2 - x * x) + 6 : zp + 2]; }, BODY, base, [0, 1, 0]);
    for (const d of [-1, 1]) { const g = new T.Group; put(g, bx(3, 41, 14, BODY), 0, 0, 0); g.position.set(d * 49.4 * s, 20.8 * s, -59 * s); base.add(g); put(base, bx(1.2, 38, 12, DEEP), d * 47.4, 20.8, -65); } }
  /* front window with the two receivers and the names */
  { const g = new T.Group, w = 43.3; for (const [r, m, a0, y0, y1] of [[R + .05, BLK, 1, 6.6, 27.6], [R + .12, two(P.dark('#101113', .3)), .985, 7, 27.2]]) { const a = Math.asin(w / R) * a0; grid(1, 60, (v, u) => { const t = (u * 2 - 1) * a; return [Math.sin(t) * r, v ? y1 : y0, Math.cos(t) * r]; }, m, g, [0, 0, 1]); } k.part('strip', g, { zoom: 7 }); base.add(g);
    const deg = x => Math.asin(x / R) * 180 / Math.PI, wide = (t, h, y) => { const o = P.text(t, h, { color: '#f2f3f4', w: 700 }); X.on(base, o, 0, y, R + .9); }; wide('BOLIN', 5.2, 22.2); wide('HD', 5.6, 11);
    const ir = new T.Group; for (const x of [-34.5, 34.5]) { const q = new T.Group; q.add(P.flat(rb(2.8, 3, .15, .3, P.ink('#cfd3d8')))); put(q, P.flat(bx(1.2, 1.4, .05, P.ink('#8b8f96'))), 0, 0, .15); X.on(ir, q, deg(x), 17.6, R + .14); } k.part('irwin', ir, { zoom: 6 }); base.add(ir);
    const mc = new T.Group; { const q = new T.Group; q.add(P.flat(rb(.7, 1.8, .1, .3, P.HOLE))); put(q, P.text('MIC', 1.7, { color: '#d5d8db', w: 600 }), 0, -4.2, .1); X.on(mc, q, deg(38.6), 17.8, R + .16); } k.part('mic', mc, { zoom: 5 }); base.add(mc); }

  /* rear panel: x to the right seen from the rear; positions from the drawing on page 8 */
  const B = k.face(all, 'right', 0, 0, zp * s), XX = v => (v - 706) / 6.07, Y = v => (1073 - v) / 6.07, part = (n, o, a, b, z = .5, q = {}) => { k.part(n, o, { zoom: 5, az: 180, ...q }); return put(B, o, XX(a), Y(b), z); }, lb = (t, a, b, h = 1.7) => put(B, P.text(t, h, { color: INK, w: 500 }), XX(a), Y(b), .56);
  put(B, rb(96, 38, .6, 1, PAN), 0, 19.8, -.1); put(B, P.fr(88.6, 30, .1, .25, .2, P.ink('#8d8884')), 0, 19.1, .5);
  for (const a of [452, 480, 508, 659, 690, 720, 903, 934, 962]) for (const b of [887, 918]) put(B, P.flat(P.rr ? rb(1.6, 3, .06, .75, P.HOLE) : bx(1.6, 3, .06, P.HOLE)), XX(a), Y(b), .52);
  part('dc', X.dc(4.1, 2.8), 480, 987);
  const cage = a => put(B, rb(19, 22.8, .5, .4, k.mat('#b9bcbe', { metalness: .9, roughness: .35 })), XX(a), Y(957.5), .3), rj = () => { const g = P.rj45(); for (const [x, c] of [[-4.8, '#c9b23a'], [4.8, '#3fa35a']]) put(g, rb(2.8, 1.9, .3, .2, P.ink(c)), x, 5.1, 1.05); return g; };
  cage(580.5); cage(806.5); part('ip', rj(), 580, 929, .7); part('hdmi', P.hdmi(), 580, 1006, .7); part('ctl', rj(), 806, 929, .7);
  { const g = X.usba(); g.rotation.z = Math.PI / 2; const h = new T.Group; h.add(g); put(h, bx(11, 2, .75, k.mat('#1766a8', { roughness: .5 })), 0, 1.1, .2); part('audio', h, 806, 1002, .7); }
  part('sdi', P.bnc(15), 693, 982);
  { const g = new T.Group, BL = k.mat('#1766a8', { roughness: .5 }); g.add(rb(12.6, 12.8, .5, .5, k.mat('#c7cacc', { metalness: .9, roughness: .3 }))); put(g, P.pl([[-4.8, -5.6], [4.8, -5.6], [4.8, 1.6], [3.6, 3], [3.6, 5.6], [-3.6, 5.6], [-3.6, 3], [-4.8, 1.6]], .15, P.HOLE), 0, 0, .5); put(g, bx(6, 3.4, .5, BL), 0, -2, .6); put(g, bx(5.8, 1.5, .5, BL), 0, 3.8, .6); for (const y of [-.1, -3.9]) for (const x of [-1.4, 1.4]) put(g, bx(1, .5, .3, P.GOLD), x, y, .8); part('usb', g, 918, 985); }
  lb('IP', 580, 878); lb('RS-232/422', 805, 878); lb('DC 9~36V', 478, 1037, 1.6); lb('HDMI', 580, 1037); lb('3G-SDI', 692, 1040, 1.6); lb('Audio', 805, 1037); lb('USB', 918, 1037);
  { const li = X.lines(B, INK, .16, .56), y = Y(1021); for (const x of [-39.6, -34.8]) put(B, P.flat(rg(.75, .6, .04, P.ink(INK))), x, y, .56); put(B, P.flat(cy(.35, .04, P.ink(INK))), -37.2, y, .56); put(B, P.flat(rg(.9, .72, .04, P.ink(INK))), -37.2, y, .56); li([-38.8, y], [-37.6, y]); li([-36.3, y], [-35.6, y]); li([-40, y], [-39.2, y]); li([-35.2, y], [-34.4, y]); li([-34.8, y - .4], [-34.8, y + .4]); }

  /* arms: two posts with a round disc, and a round cap outside each */
  const arms = new T.Group, AX = 105.5; for (const d of [-1, 1]) { const g = k.face(arms, d > 0 ? 'rear' : 'front', 0, 0, 0), D = d > 0 ? 1 : 1;
    const out = r => { const p = [], b = Math.asin(26.2 / r); for (let i = 0; i <= 96; i++) { const t = -Math.PI / 2 + b + i / 96 * (Math.PI * 2 - 2 * b); p.push([Math.cos(t) * r, AX + Math.sin(t) * r]); } p.push([-26.2, 47], [26.2, 47]); return p; };
    put(g, P.pl(out(46.4), 11.4, GRAY, 1.6), 0, 0, 33.2 * D); put(g, rg(43.2, 41.2, .25, two(k.mat('#8d9094', { metalness: .4, roughness: .5 }))), 0, AX, 44.6);
    const c = new T.Group; round([[0, 55.5], [35.6, 55.5], [39.6, 52.6], [39.6, 44]], BODY, c, 0); c.position.y = AX * s; c.rotation.y = d > 0 ? Math.PI / 2 : -Math.PI / 2; arms.add(c);
    /* corner piece between the post and the turning plate */
    const q = k.face(arms, 'left', 0, 0, 0); const o = P.pl(d > 0 ? [[33.4, 47], [33.4, 57], [23, 47]] : [[-33.4, 57], [-33.4, 47], [-23, 47]], 40, BODY, .3); put(q, o, 0, 0, -20); }
  k.part('arms', arms, { zoom: 11 }); yoke.add(arms);
  { const g = k.face(yoke, 'top', 0, 46.9 * s, 0); for (const x of [-6.5, 6.5]) put(g, P.cross(1.6), x, -14, 0); }

  /* head: a drum on its side with the lens in the front */
  const head = new T.Group; head.position.y = AX * s; yoke.add(head); const RH = 49, W = 32.4, body = new T.Group; head.add(body); const LR = 23.4;
  grid(80, 360, (v, u) => { const x = (v * 2 - 1) * (W - 1.6), a = u * Math.PI * 2; return [x, Math.cos(a) * RH, Math.sin(a) * RH]; }, BODY, body, null, (x, y, z) => z > 0 && x * x + y * y < (LR - 1.2) ** 2);
  for (const d of [-1, 1]) { const q = new T.Group; round([[RH, W - 1.6], [RH - 1.6, W], [0, W]], BODY, q, 0); q.rotation.y = d * Math.PI / 2; body.add(q); }
  grid(1, 1, (v, u) => { const x = (u * 2 - 1) * W * .98, a = (v - .5) * .006, r = RH + .05; return [x, Math.sin(a) * r, -Math.cos(a) * r]; }, BLK, body, [0, 0, -1]);
  k.part('head', body, { zoom: 11 });
  { const l = new T.Group; for (const d of [-1, 1]) { const q = new T.Group; q.add(P.flat(rb(8.6, 2.2, .2, .2, P.ink('#6d6f73')))); put(q, P.flat(rb(3, 1.4, .1, .2, P.ink('#d9dcde'))), -d * 0, 0, .2); put(l, q, d * 28, 0, RH - .02); } k.part('led', l, { zoom: 5 }); head.add(l); }
  { const g = new T.Group, RING = two(k.mat('#a59f97', { metalness: .55, roughness: .45 })); round([[LR, 42], [LR, 51], [22.8, 51.9], [21.8, 51.9], [21.2, 51.2]], RING, g, 0); const st = [[21.2, 51.2], [20.6, 49.4], [19.7, 49.4], [19.2, 47.8], [18.3, 47.8], [17.8, 46.2], [17, 46.2], [16.7, 38]]; for (let i = 1; i < st.length; i++) round([st[i - 1], st[i]], i % 2 ? DEEP : MATT, g); put(g, cy(16.9, .2, BLK), 0, 0, 37); for (const [r, z] of [[15, 42], [11.6, 40.5], [8, 39.4]]) put(g, rg(r, r - 1.4, .9, MATT), 0, 0, z); X.glass('#231418', 7.6, 40.6, .9, g); X.glass('#101426', 16.7, 46, .42, g); k.part('lens', g, { zoom: 7 }); head.add(g); }

  /* underside, from the size drawing on page 35 (rear = down) */
  const U = k.face(all, 'bottom', 0, 1.2 * s, 0); { const q = [[-HX, -62.7], [HX, -62.7]], a = Math.asin(62.7 / 1000); const p = []; const t0 = -Math.acos(HX / R); for (let i = 0; i <= 120; i++) { const t = t0 + i / 120 * (Math.PI - 2 * t0); p.push([Math.cos(t) * R, Math.sin(t) * R]); } p.push(...q); const win = P.rr(55, 51.7, 4.5, .8, -34.8), dw = P.rr(32.7, 13.7, 4, 0, 49); U.add(P.holed(P.shape(p), [win.slice().reverse(), dw.slice().reverse()], 1.2, UNDER, .1)); put(U, rb(55, 51.7, .3, 4.5, UNDER), .8, -34.8, 0); put(U, rb(32.7, 13.7, .3, 4, BLK), 0, 49, 0);
    const d = new T.Group; for (const x of [-7, 7]) { const w = new T.Group; w.add(rb(13, 7, .8, .3, k.mat('#2f62b0', { roughness: .5 }))); for (let i = 0; i < 8; i++) { put(w, bx(.8, 3.6, .1, P.HOLE), (i - 3.5) * 1.5, 0, .8); put(w, bx(.7, 1.4, .5, k.mat('#f0f1f1', { roughness: .5 })), (i - 3.5) * 1.5, -1, .8); } put(d, w, x, 0, 0); } k.part('dip', d, { zoom: 6, el: -70, az: 0 }); put(U, d, 0, 49, .3);
    const f = new T.Group; for (const x of [-35.8, 35.8]) for (const y of [-35.3, 34.3]) put(f, cy(4.7, 1.2, BLK, { top: 4.2 }), x, y, 1.2); k.part('feet', f, { zoom: 11, el: -70, az: 0 }); U.add(f);
    const tr = new T.Group; put(tr, rb(21.6, 31.6, 1.2, 4, k.mat('#a9acaf', { metalness: .8, roughness: .4 })), 0, 12.6, 0); for (const [y, r] of [[7.4, 3.2], [21.6, 2.5]]) { put(tr, rg(r + .5, r, .3, P.NI), 0, y, 1.2); put(tr, cy(r, .1, P.HOLE), 0, y, 1.22); } for (const [x, y] of [[-6, 4.6], [6, 4.6], [0, 14.4]]) put(tr, P.cross(1.4), x, y, 1.2); k.part('mount', tr, { zoom: 6, el: -70, az: 0 }); put(U, tr, 0, 0, 1.2);
    const mh = new T.Group; for (const [x, y] of [[0, 61], [-47.4, -35.3], [47.4, -35.3]]) { put(mh, rg(2, 1.5, .2, P.NI), x, y, 1.2); put(mh, cy(1.5, .1, P.HOLE), x, y, 1.25); } k.part('holes', mh, { zoom: 11, el: -70, az: 0 }); U.add(mh);
    for (const x of [-45.8, 45.8]) for (const y of [-45.6, 45.6]) { put(U, rg(4.7, 3, .2, MATT), x, y, 1.2); put(U, P.cross(2.2), x, y, 1.2); } X.plain(U, [UNDER]); X.tag(U, 0, -34.8, .4, 5); }

  /* the arrows of the practice remote turn the model */
  k.screens.push(S => { const c = S.ptz; yoke.rotation.y = -(c ? c.on === 0 ? c.back || 0 : c.pan : 0) * Math.PI / 180; head.rotation.x = -(c && c.on !== 0 ? c.tilt : 0) * Math.PI / 180; });
  P.backlight(root); P.finish(root);
}
