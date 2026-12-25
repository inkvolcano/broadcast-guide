/* 3D models of the Autoscript wireless controls: rat = WSC-RAT hand control, wfc = WFC foot control, rec = WSC-REC receiver, scbw = SCB-W Wireless Smart Combiner box. Millimetres, 1 mm = .05 units.
   The guide has only angled drawings. Shapes were worked back from those with a camera fitted to the width and length in the table on page 27: WSC-RAT from pages 4 and 9, WFC from pages 4 and 16, WSC-REC from page 5, SCB-W from page 6.
   The WFC has the body of the wired MFC, so it comes from ../autoscript-control-net/model.js, as do the antenna, the slide switch and the 16 way switch (WPARTS). */
function WSCWFC(k, id) {
  if (id == 'wfc') return CNET(k, 'wfc');
  const T = k.T, s = .05, P = HDParts(k, s), Q = IPParts(k, P), W = WPARTS(k, P, s), { cy, rg, bx, rb, put, pl, HOLE, NI } = P, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#33373a', .55), DECK = P.dark('#2f3336', .5), KEY = P.dark('#54595d', .5), LOW = P.dark('#2a2d30', .6), META = k.mat('#a9acae', { metalness: .7, roughness: .4 });
  const part = (n, o, q = {}) => k.part(n, o, { zoom: 5, ...q }), lens = () => new T.MeshPhysicalMaterial({ color: '#6a7176', roughness: .25, emissive: '#000000' }), lit = (m, on) => { m.emissive.copy(P.C(on ? '#dfeef2' : '#000000')); m.color.copy(P.C(on ? '#e8f2f4' : '#6a7176')); };
  const plain = (g, o, x, y, z) => { o.position.set(x * s, y * s, z * s); g.add(o); return o; };
  /* 9 way D plug with pins, as drawn on pages 5 and 6 */
  const de9 = hex => { const g = new T.Group, D = f => [[-8.4, 4.1], [-9.1, 3], [-7.4, -3.4], [-6.2, -4.1], [6.2, -4.1], [7.4, -3.4], [9.1, 3], [8.4, 4.1]].map(([x, y]) => [x * f, y * f]).reverse(); g.add(P.holed(P.shape(D(1).reverse()), [D(.9)], 5.6, NI, .1)); g.add(pl(D(.92).reverse(), .3, P.BLK)); for (let i = 0; i < 9; i++) put(g, cy(.5, 4, P.GOLD), i < 5 ? -5.5 + i * 2.75 : -4.1 + (i - 5) * 2.75, i < 5 ? 1.4 : -1.4, .3); for (const x of [-12.5, 12.5]) { put(g, hex ? cy(3, 5, NI, { seg: 6 }) : rg(2.9, 1.6, 1.4, NI), x, 0, 0); put(g, cy(1.6, .1, HOLE), x, 0, hex ? 5 : .1); } return g; };
  const dc = () => { const g = new T.Group; g.add(rg(6.4, 5.2, 1.2, NI)); g.add(rg(5.4, 4.3, 9, NI)); g.add(cy(4.3, 1.5, P.BLK)); for (const [x, y] of [[-1.5, 1.5], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5]]) put(g, cy(.55, 5.5, P.GOLD), x, y, 1.5); return g; };

  if (id == 'rat' || id == 'hc7') { /* hc7 = the wired USB model of the same hand control, used by ../autoscript-xbox-usb/ */
    const h7 = id == 'hc7';
    all.position.y = -22 * s;
    /* sections: right half from the middle of the base up the side, then the top; z = 0 at the button end */
    const low = [[0, 0], [5, 0], [9, .1], [10.8, 1.4], [12.4, 4.6], [13.8, 8.6], [14.7, 12.6], [15.2, 16.5]], ST = [
      [-110, 20, 14, 21.4, 22, 22], [-103, 20.5, 13.7, 22.3, 23.6, 24], [-100, 20.5, 13.6, 22.4, 26.5, 27.2], [-92, 20.5, 13.5, 23, 37, 37.8], [-51, 21, 13.5, 25, 38.8, 39.8], [-47, 25, 13.3, 32, 42, 43.2], [-43, 33, 13.2, 39.8, 43.8, 45.2], [-34.4, 34, 13.2, 40.5, 44, 45.5], [-14, 34, 13.2, 40.5, 44, 45.5]], col = i => Q.line(ST.map(r => [r[0], r[i]])), [ya, xb, yb, yc, yd] = [1, 2, 3, 4, 5].map(col);
    const up = z => { const a = ya(z), x = xb(z), b = yb(z), c = yc(z), d = yd(z); return [[15.3, (16.5 + a) / 2], [15.1, a], [(15 + x) / 2 + .2, a + (b - a) * .62], [x, b], [(x + 9) / 2, b + (c - b) * .56], [9, c], [4.5, d - (d - c) * .25], [0, d]]; };
    const ring = (h, z, o = 0) => { const r = h.map(([x, y]) => [x, y, z]), l = h.slice(1, -1).reverse().map(([x, y]) => [-x, y, z]); return [...r, ...l].map(([x, y, q]) => { const cx = 0, c0 = 20, d = Math.hypot(x - cx, y - c0) || 1; return [x + (x - cx) / d * o, Math.max(0, y + (y - c0) / d * o), q]; }); };
    const run = (a, b, n, f, m) => { const R = []; for (let i = 0; i <= n; i++) R.push(f(a + (b - a) * i / n)); const o = Q.skin(R, m); all.add(o); return o; };
    run(-97, -34.4, 40, z => ring([...low, ...up(z)], z), BODY); run(-16.6, -14, 3, z => ring([...low, ...up(z)], z), BODY);
    const flatTop = [[15.3, 20], [15.1, 25], [14.9, 26.6], [13.6, 27.5], [11, 27.6], [9, 27.6], [4.5, 27.6], [0, 27.6]]; run(-34.4, -16.6, 1, z => ring([...low, ...flatTop], z), LOW);
    /* end cap with the buttons */
    const cap = [[15.3, 20], [15.2, 29], [15, 35], [14.6, 37.2], [13.4, 37.9], [9, 38], [4.5, 38], [0, 38]]; { const R = [[-13.7, .1], [-1.2, .1], [-.35, -.35], [0, -1.2]].map(([z, o]) => ring([...low, ...cap], z, o)); all.add(Q.skin(R, BODY)); all.add(Q.skin([ring([...low, ...cap], -14, -.5), ring([...low, ...cap], -13.6, -.5)], P.BLK)); }
    /* rib between the two buttons */
    { const o = pl([[-13.8, 37], [-13.8, 45], [-12, 44.4], [-8, 42.2], [-4.6, 39.6], [-2.6, 37]].map(([z, y]) => [-z, y]).reverse(), 3, BODY, .5), g = new T.Group; o.rotation.y = Math.PI / 2; g.add(o); g.position.x = -1.5 * s; all.add(g); }
    /* the antenna end is cut away below: only the cover side, and a block with the switch, reach the end */
    if (h7) run(-110, -97, 8, z => ring([...low, ...up(z)], z), BODY); else { const f = [[0, 14.5], [5, 14.5], [9, 14.5], [13, 14.5], [15, 14.6], [15.1, 15], [15.15, 15.6], [15.2, 16.5]]; run(-110, -97, 8, z => ring([...f, ...up(z)], z), BODY); const b = pl([[-15.2, 15.4], [-14.7, 12.4], [-13.9, 8.8], [-13.2, 7.6], [-5, 7.6], [-5, 15.4]], 13, BODY, .3); plain(all, b, 0, 0, -110); }
    if (!h7) { const g = new T.Group, sw = W.slide(7.4, 3.6, 3, 'power', S => S.power); g.add(sw); g.rotation.set(Math.PI / 2, 0, 0); const h = new T.Group; h.add(g); g.rotation.z = Math.PI / 2; h.position.set(-9.6 * s, 7.5 * s, -104 * s); all.add(h); k.part('power', g, { zoom: 4, n: [0, 0, 1] }); }
    /* battery cover: a second skin over the hump */
    { const g = new T.Group, R = []; for (let i = 0; i <= 34; i++) { const z = -110.3 + i * (110.3 - 42.4) / 34, e = z > -48 ? (z + 48) / 5.6 : 0, h = [[15.25, 17.4 + (z + 110) * .03 + e * 13], ...up(Math.max(z, -110)).slice(1)].map(([x, y], j) => [x, Math.max(y, 17.4 + (z + 110) * .03 + e * 13)]); const l = h.slice(0, -1).reverse().map(([x, y]) => [-x, y]); R.push([...h, ...l].map(([x, y]) => { const d = Math.hypot(x, y - 14); return [x + x / d * .45, y + (y - 14) / d * .45, z]; })); } g.add(Q.skin(R, DECK, false, false)); const e = Q.skin([R[0], R[0].map(([x, y, z]) => [x * .9, Math.min(y - .3, y * .97), z])], DECK, false, false); g.add(e); plain(g, k.box(6 * s, .5 * s, 1.6 * s, HOLE), 0, 45.5, -43.6); all.add(g); if (!h7) part('batt', g, { zoom: 6, n: [0, 1, .2], at: [0, 38.6 * s, -72 * s] }); }
    /* thumb rocker: tilts left and right about the long axis */
    { const piv = new T.Group, g = new T.Group; piv.position.set(0, 30 * s, 0); all.add(piv); piv.add(g); const H = [[0, 43.2], [3, 43.3], [6, 44.2], [8.6, 46.6], [10.6, 50.2], [12.2, 51.9], [13.7, 51.6], [14.9, 48.6], [15.7, 43], [15.9, 36], [15.6, 28.6]], R = [[-33.9, 6.5, .5], [-33.4, 3.4, .2], [-32, 1.4, 0], [-29.5, .2, 0], [-26, 0, 0], [-21, 0, 0], [-19, .6, 0], [-17.8, 2, .2], [-17.2, 4.6, .5]].map(([z, d, i]) => { const h = H.map(([x, y]) => [x - (x > 12 ? i : 0), y - d * Math.max(0, (y - 43) / 9)]); return [...h.map(([x, y]) => [x, y - 30, z]), ...h.slice(1).reverse().map(([x, y]) => [-x, y - 30, z])]; }); g.add(Q.skin(R, KEY)); part('thumb', g, { zoom: 5, n: [0, 1, .3], at: [12.9 * s, 21.8 * s, -25 * s] }); k.screens.push(S => piv.rotation.z = -(S.roll || 0) * .2); }
    const top = k.face(all, 'top', 0, 38 * s, 0), btn = (n, x) => { const g = new T.Group; put(top, bx(5, 4.6, .1, HOLE), x, 4.4, .12); g.add(P.pl ? rb(4.2, 3.9, 3, .4, KEY, .35) : bx(4.2, 3.9, 3, KEY)); put(top, g, x, 4.4, .1); part(n, g, { zoom: 4 }); k.screens.push(S => g.position.z = ([].concat(S.press || []).includes(n) ? -1.1 : .1) * s); };
    btn('prev', -7.3); btn('next', 7.1);
    /* slot in the end face with the light, the function button and the channel switch */
    if (!h7) { const f = new T.Group; all.add(f); f.position.z = .02 * s; const o = [...Q.arc(0, 25.6, 2.9, 0, 180, 12), [-2.9, 17], ...Q.arc(0, 13.2, 5.3, 125, 415, 30), [2.9, 17]], rim = o.map(([x, y]) => [x * 1.09, 17.5 + (y - 17.5) * 1.045]); put(f, P.holed(P.shape(rim), [o.slice().reverse()], .35, P.dark('#24272a', .5), .1), 0, 0, 0); put(f, pl(o, .06, HOLE), 0, 0, 0);
      const m = lens(), l = new T.Group; l.add(cy(1.9, .6, m)); put(l, cy(1.9, .7, m, { top: 1 }), 0, 0, .6); put(f, l, 0, 26, .06); part('led', l, { zoom: 4 }); k.screens.push(S => lit(m, S.led)); const b = new T.Group; b.add(rb(4.6, 4.4, 1.1, .4, KEY, .3)); put(f, b, 0, 21.2, .06); part('func', b, { zoom: 4 }); k.screens.push(S => b.position.z = (S.press == 'func' ? -.5 : .06) * s);
      const r = W.rotary(4.9, 15.5, false); put(f, r, 0, 13.2, .06); part('chan', r, { zoom: 4 }); }
    if (!h7) { const a = new T.Group; a.position.set(0, 9 * s, -97 * s); a.rotation.y = Math.PI; all.add(a); a.add(cy(3.2, 6, NI)); for (let i = 0; i < 6; i++) put(a, rg(3.45, 3, .4, NI), 0, 0, .5 + i * .8); const r = W.rod(), g = new T.Group; r.rotation.x = Math.PI / 2; g.add(r); for (let i = 0; i < 24; i++) { const t = i / 24 * 2 * Math.PI, n = bx(.35, .5, 5.4, P.dark('#1d2022', .6)); n.rotation.z = t; put(g, n, -Math.sin(t) * 3.85, Math.cos(t) * 3.85, 3.6); } put(a, g, 0, 0, 1.2); part('ant', g, { zoom: 8, n: [0, 1, 0], at: [0, 2.5 * s, 45 * s] }); }
    if (h7) { /* cable with a USB type A plug, coiled as on page 5; built from short pieces so that a name arrow can point at it */
      const g = new T.Group, CB = P.dark('#1b1e20', .6), p = [[0, 14, -109], [0, 13.6, -118], [3, 9, -132], [12, 5, -142]], c = [26, -178], n = 4; for (let i = 0; i <= n * 20 + 6; i++) { const t = i / 20 * 2 * Math.PI, a = Math.PI * .62 - t; p.push([c[0] + Math.cos(a) * 36, 2.6 + 5.1 * (n - Math.min(n, i / 20)) * .55, c[1] + Math.sin(a) * 36]); } const e = p[p.length - 1], q = p[p.length - 2], d = [e[0] - q[0], e[2] - q[2]], l = Math.hypot(...d); for (let i = 1; i < 4; i++) p.push([e[0] + d[0] / l * 11 * i, 3.6, e[2] + d[1] / l * 11 * i]);
      const cv = new T.CatmullRomCurve3(p.map(v => new T.Vector3(...v.map(x => x * s)))), N = 60, SUB = class extends T.Curve { constructor(a, b) { super(); this.a = a; this.b = b; } getPoint(t) { return cv.getPointAt(this.a + (this.b - this.a) * t); } }; for (let i = 0; i < N; i++) g.add(k.mesh(new T.TubeGeometry(new SUB(i / N, (i + 1) / N), 8, 2.5 * s, 12, false), CB));
      const u = new T.Group, z = p[p.length - 1]; u.position.set(z[0] * s, 4.4 * s, z[2] * s); u.rotation.y = Math.atan2(d[0], d[1]); u.add(rb(16, 8.5, 32, 2, CB, .6)); put(u, P.holed(P.shape(P.rr(12, 4.5, .3)), [P.rr(11.3, 3.8, .2).reverse()], 12, NI, .05), 0, 0, 32); put(u, bx(11.2, 1.7, 11, P.dark('#e4e6e6', .5)), 0, -.95, 37.5); g.add(u); all.add(g); const f = cy(3.6, 3, CB); f.rotation.x = Math.PI; plain(all, f, 0, 14, -109.6); part('usb', g, { zoom: 9, n: [0, 1, .2], at: [26 * s, 10 * s, -142 * s] }); }
    if (!h7) { const g = new T.Group, h = new T.Mesh(new T.TorusGeometry(3.4 * s, 1.15 * s, 10, 24, Math.PI), BODY); h.rotation.x = -Math.PI / 2; g.add(h); plain(all, g, 3, 17, -110); part('lanyard', g, { zoom: 4, n: [0, .3, -1], at: [0, 0, -3.4 * s] }); }
    /* holes near the edge of the base */
    for (const q of [-1, 1]) for (const [x, z] of [[10.9, -28], [10.9, -44], [10.9, -91]]) { const c = cy(2.3, .3, HOLE), h = new T.Group; h.add(c); h.position.set(q * 11.6 * s, 2.7 * s, z * s); h.lookAt(new T.Vector3(q * 30, -20, z * s)); h.rotation.set(0, 0, 0); h.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(q * .86, -.51, 0)); all.add(h); }
    all.position.z = (h7 ? 85 : 52) * s;
  }

  if (id == 'rec') {
    all.position.set(-56 * s, 0, 30 * s); const H = 32, x0 = d => P.rr(112 - 2 * d, 60 - 2 * d, 6, 0, 0, 8), RG = (y, d) => x0(d).map(([x, z]) => [x + 56, y, -z - 30]);
    all.add(Q.skin([RG(-H, 1.6), RG(-H + .6, 1.1), RG(-4.6, .1), RG(-4.4, .6)], BODY)); all.add(Q.skin([RG(-4.4, .3), RG(-4.1, 0), RG(-.5, 0), RG(0, .5)], BODY));
    const top = k.face(all, 'top', 0, 0, 0), f = k.face(all, 'left', 0, 0, -.1 * s); put(top, pl(P.rr(111, 59, 5.6, 56, 30, 8), .1, BODY), 0, 0, -.07); for (const x of [6.5, 105.5]) for (const y of [6.5, 53.5]) { put(top, rg(3.2, 2.5, .15, LOW), x, y, 0); put(top, cy(2.5, .08, HOLE), x, y, .02); }
    { const a = W.rod(); a.position.set(45.6 * s, 0, -31 * s); all.add(a); part('ant', a, { zoom: 9, n: [0, .2, 1], at: [0, 55 * s, 2.5 * s] }); }
    const slot = (w, y) => { const o = [[-w / 2, -4.4], ...Q.arc(0, y + w / 2, w / 2, 180, 360, 14), [w / 2, -4.4]]; return P.flat(pl(o, .1, HOLE)); };
    { put(f, slot(5.4, -12.2), 37.7, 0, -.02); const m = lens(), l = new T.Group; l.add(cy(1.9, .3, m)); put(l, cy(1.9, .4, m, { top: 1.2 }), 0, 0, .3); put(f, l, 37.7, -9.2, .08); part('led', l, { zoom: 5 }); k.screens.push(S => lit(m, S.rx)); }
    { put(f, slot(8.6, -16.1), 68.3, 0, -.02); const r = W.rotary(4, 2.5); put(f, r, 68.3, -11.6, .08); part('chan', r, { zoom: 5 }); }
    { const l = k.face(all, 'front', .7 * s, -17.5 * s, -30 * s), d = dc(); l.add(d); part('dcin', d); }
    { const r = new T.Group; r.rotation.y = Math.PI; r.position.z = -59.4 * s; all.add(r); const a = de9(false), b = P.bnc(18); put(r, a, -68.8, -14.6, 0); part('serial', a); put(r, b, -40.4, -14, 0); part('cnet', b); }
  }

  if (id == 'scbw') {
    const H = 29, t = 2; all.position.y = -14 * s; const g = all, q = (cx, c, r, a, b) => Q.arc(cx, c, r, a, b, 8);
    { const outer = [[-80, 0], ...q(83, 7, 7, -90, 0), ...q(80, H - 10, 10, 0, 90), [-80, H]], inner = [[-80, H - t], ...q(80, H - 10, 10 - t, 90, 0), ...q(83, 7, 7 - t, 0, -90), [-80, t]], b = pl([...outer, ...inner], 260, BODY, .15); b.rotation.y = Math.PI / 2; b.position.x = -130 * s; g.add(b); }
    const f = [[130, 10.2], [-130, 10.2], ...Q.arc(-124, 6, 6, 180, 270, 6), ...Q.arc(124, 6, 6, 270, 360, 6)]; for (const y of [t, H]) { const o = pl(f, t, BODY, .15), h = new T.Group; put(h, o, 0, -90, -t); h.rotation.x = -Math.PI / 2; h.position.y = y * s; g.add(h); }
    plain(g, k.box(256.5 * s, (H - 2 * t) * s, 174 * s, LOW), 0, H / 2, 0);
    const top = k.face(g, 'top', 0, H * s, 0); for (const [x, b] of [[14.8, 51], [14.8, 132], [130, 132], [244.5, 51], [244.5, 132]]) put(top, rg(4.7, 4.3, .06, P.dark('#1b1e20', .6)), x - 130, b - 90, .02);
    const F = new T.Group; g.add(F); F.position.set(-129 * s, t * s, 87.1 * s); const so = (n, o, x, y, z) => { put(F, o, x, y, 0); part(n, o, z); };
    so('serial', de9(true), 22, 10); so('cnet', P.bnc(17), 69, 10.8); so('range', W.slide(9.8, 7, 4.6, 'range', S => S.range == 5), 105.5, 10.4, { zoom: 4 }); { const b = W.slide(9.8, 7, 4.6, 'bw', () => false); so('band', b, 132.5, 10.4, { zoom: 4 }); }
    { const sw = new T.Group; sw.add(rb(15, 20, 1.4, .6, P.BLK)); const w = new T.Group, c = bx(11, 15, 2.6, P.dark('#2a2c2e', .4)); w.add(c); put(w, P.flat(rg(1.3, .95, .05, P.ink('#f4f5f5'))), 0, 4.4, 1.32); put(w, P.flat(bx(.5, 2.8, .05, P.ink('#f4f5f5'))), 0, -4.4, 1.32); put(sw, w, 0, 0, 1.5); so('power', sw, 176, 12); k.screens.push(S => w.rotation.x = S.power ? .14 : -.14); }
    { const u = new T.Group; u.add(cy(7.3, 3.4, P.dark('#1b1e20', .5), { top: 6.6 })); put(u, rg(6, 5.6, .15, LOW), 0, 0, 3.35); put(u, bx(1.6, 8.6, .2, HOLE), 0, 0, 3.45); so('fuse', u, 202, 12); }
    { const o = P.iec(), i = new T.Group; i.add(o); o.rotation.z = Math.PI / 2; o.scale.set(.84, .97, 1); so('mains', i, 233.8, 12.2); }
    const B = new T.Group; B.rotation.y = Math.PI; B.position.set(130 * s, 0, -90 * s); g.add(B); const led = r => { const m = lens(), l = new T.Group; l.add(rg(2.4, 1.8, .3, P.dark('#1b1e20', .5))); l.add(cy(1.8, .5, m, { top: 1.3 })); return [l, m]; };
    { const [l, m] = led(); put(B, l, 132, 14, .02); part('led', l, { zoom: 4 }); k.screens.push(S => lit(m, S.power)); } const chs = new T.Group; B.add(chs); for (let i = 0; i < 5; i++) { const [l, m] = led(); put(chs, l, [161, 176, 191, 206, 221][i], 14, .02); k.screens.push(S => lit(m, S.power && S.on && S.on[i])); } part('chled', chs, { zoom: 5 });
    { const e = W.elbow(17.5); put(B, e, 237.5, 15.5, 0); part('ant', e.rod, { zoom: 9, n: [0, .2, 1], at: [0, 55 * s, 2.5 * s] }); }
  }
  P.backlight(k.scene); P.finish(all);
}
