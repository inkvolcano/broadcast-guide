/* Epiphan VGADVI Broadcaster. Millimetres, 0.1 units per mm. 202 x 105 x 35 mm (user guide, page 5).
   Same case as the Lecture Recorder x2. Front and rear measured in the brochure BR105-01 of that unit (one photo of each side, taken from above). The case is arched: its middle stands higher than its ends. */
function VGADVIBroadcaster(k) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, W = 202, H = 35, D = 105, BZ = 15, root = new T.Group; k.scene.add(root);
  const BK = P.dark('#100f0e', .62), AL = k.mat('#007ab4', { metalness: 0, roughness: .6, envMapIntensity: .25, toneMapped: false }), DK = P.dark('#040404', .45), HOLE = P.HOLE, CHR = P.CHR, NI = P.NI, G = () => new T.Group, part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o };
  const A = x => 4 * (1 - (x / 101) ** 2), line = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x) - H / 2] });
  const ext = (p, d, m, b) => { const o = new T.Mesh(new T.ExtrudeGeometry(P.shape(p), { depth: (d - 2 * b) * s, bevelEnabled: b > 0, bevelSize: b * s, bevelThickness: b * s, bevelOffset: -b * s, bevelSegments: 3, curveSegments: 1 }), m); o.castShadow = o.receiveShadow = true; const g = G(); put(g, o, 0, 0, b); return g };
  /* black end pieces: a flat block at each corner, a notch, a ramp and the arched middle */
  const top = x => 31 + A(x), bez = [...line(-101, 101, 40, x => A(x)), [101, 29.5 - H / 2], [92, 29.5 - H / 2], [91, 27.2 - H / 2], [89.5, 27.2 - H / 2], [81, top(81) - H / 2], ...line(80, -80, 40, top), [-81, top(81) - H / 2], [-89.5, 27.2 - H / 2], [-91, 27.2 - H / 2], [-92, 29.5 - H / 2], [-101, 29.5 - H / 2]];
  put(root, ext(bez, BZ, BK, .7), 0, 0, D / 2 - BZ); put(root, ext(bez, BZ, BK, .7), 0, 0, -D / 2);
  /* ribbed metal middle */
  { const ts = x => 28.7 + A(x), pt = [], R = Array.from({ length: 24 }, (_, i) => -71 + 6.17 * i).filter(x => x < 20.5 || x > 45.5); let i = 0;
    const xs = [...line(-100.4, 100.4, 60, ts).map(p => [p[0], p[1]])].filter(p => !R.some(r => Math.abs(p[0] - r) < 1.4)); for (const r of R) for (const [d, h] of [[-1.3, 0], [-.75, .62], [0, .8], [.75, .62], [1.3, 0]]) xs.push([r + d, ts(r + d) + h - H / 2]); xs.sort((a, b) => b[0] - a[0]);
    const body = G(); put(body, ext([...line(-100.4, 100.4, 40, x => .6 + A(x)), ...xs], D - 2 * BZ + .4, AL, 0), 0, 0, -(D / 2 - BZ) - .2);
    put(body, ext([...line(21, 45, 8, x => 28 + A(x)), ...line(45, 21, 8, x => 29.7 + A(x))], D - 2 * BZ + .3, BK, 0), 0, 0, -(D / 2 - BZ) - .15); root.add(body);
    /* the print reads from the rear to the front */
    const L = D - 2 * BZ, M = 14, f = k.face(body, 'top', 33 * s, (29.75 + A(33) - H / 2) * s, 0), lab = k.screen(L * s, 23 * s, L * M, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#f2f2f0'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.font = `600 ${7.4 * M}px Arial,"Liberation Sans",sans-serif`; c.fillText('epiphan', w * .5, h * .3); c.font = `600 ${2 * M}px Arial,sans-serif`; c.fillText('SYSTEMS INC.', w * .57, h * .5);
      c.beginPath(); c.roundRect(w * .13, h * .63, w * .6, h * .22, h * .11); c.fill(); c.fillStyle = '#1b1a19'; c.font = `italic 700 ${4 * M}px "Arial Narrow",Arial,sans-serif`; c.fillText('VGADVI Broadcaster', w * .43, h * .745, w * .54) });
    lab.material.transparent = true; const q = G(), tilt = G(); q.rotation.z = -Math.PI / 2; put(q, lab, 0, 0, .06); tilt.rotation.y = .026; tilt.add(q); f.add(tilt); part('top', body, 14) }
  const front = k.face(root, 'left', 0, 0, D / 2 * s), rear = k.face(root, 'right', 0, 0, -D / 2 * s), F = (o, x, y = 0, z = 0) => put(front, o, x, y, z), R = (o, x, y = 0, z = 0) => put(rear, o, x, y, z);
  const scr = () => { const g = G(); g.add(rg(3.5, 3, .1, DK)); g.add(cy(3, .1, HOLE, { seg: 32 })); put(g, cy(2.6, .3, k.mat('#2b2927', { metalness: .6, roughness: .4 }), { seg: 32, top: 2.3 }), 0, 0, .05); for (const a of [.35, .35 + Math.PI / 2]) { const b = bx(3, .7, .1, HOLE); b.rotation.z = a; put(g, b, 0, 0, .33) } return g }; for (const x of [-94, 94]) { F(scr(), x, -.6); R(scr(), x, -.6) }
  const btn = () => { const g = G(); g.add(cy(2.9, .1, HOLE, { seg: 40 })); put(g, cy(2.3, 1.1, DK, { seg: 40, top: 2 }), 0, 0, .05); const f = k.frame(4 * s, 3 * s, .15 * s, .3 * s, .2 * s, BK); put(g, f, .4, -5.6); return g };
  F(part('reset', btn(), 4.5, { press: .06 }), -80.3, -1.6); F(part('rec', btn(), 4.5, { press: .06 }), -66.7, -1.6);
  { const g = G(); for (const x of [-5.4, 0, 5.4]) { put(g, cy(1.25, .06, HOLE, { seg: 28 }), x, 0); put(g, cy(1.05, .2, k.mat('#4a4744', { roughness: .25, metalness: .1 }), { seg: 28, top: .8 }), x, 0) } F(part('leds', g, 5), -49.4, -.9) }
  const usba = () => { const g = G(); g.add(rb(16, 8.2, .1, 1, HOLE)); put(g, P.holed(P.shape(P.rr(14.6, 6.9, .7)), [P.rr(13.3, 5.6, .3).reverse()], 1, CHR, .1)); put(g, bx(13.4, 5.7, .1, HOLE), 0, 0, .1); put(g, bx(12, 2.1, .6, k.mat('#101011', { roughness: .5 })), 0, 1.15, .35); for (const x of [-3.5, -1.2, 1.2, 3.5]) put(g, bx(1.1, .12, .6, P.GOLD), x, .05, .35); for (const x of [-3.2, 3.2]) put(g, bx(2, .5, .5, CHR), x, -2.4, .5); const o = G(); g.rotation.z = -Math.PI / 2; o.add(g); return o };
  const dvi = () => { const g = G(), a = 12.6, b = 4.1, d = [[-a + 1, b], [a - 1, b], [a, b - 1], [a - .9, -b + 1], [a - 1.9, -b], [-a + 1.9, -b], [-a + .9, -b + 1], [-a, b - 1]], sm = q => d.map(p => p.map((v, i) => v - Math.sign(v) * q)); g.add(rb(29, 11, .1, 1, HOLE));
    put(g, P.holed(P.shape(d), [sm(.55).slice().reverse()], 5.8, CHR, .15)); const w = k.mat('#e9e7de', { roughness: .5 }); put(g, new T.Mesh(new T.ExtrudeGeometry(P.shape(sm(.75)), { depth: 5.5 * s, bevelEnabled: false }), w)); const hole = (x, y, l = 1.15, h = 1.15) => { put(g, rb(l, h, .05, .15, P.GOLD), x, y, 5.52); put(g, rb(l * .62, h * .62, .05, .1, HOLE), x, y, 5.57) };
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) hole(-9.7 + c * 1.905, 1.95 - r * 1.905); for (const x of [7.05, 9.85]) for (const y of [1.3, -1.25]) hole(x, y); hole(8.45, 0, 4.6, .55); hole(8.45, 0, .55, 4.2);
    for (const x of [-17.4, 17.4]) { put(g, cy(4, .1, HOLE, { seg: 32 }), x, 0); put(g, cy(3, 4.6, NI, { seg: 6 }), x, 0); put(g, rg(2.4, 1.45, 1.2, CHR), x, 0, 4.6); put(g, cy(1.45, .1, HOLE), x, 0, 5) } return g };
  const jack = c => { const g = G(); g.add(rg(3.4, 2.75, .7, k.mat(c, { roughness: .4, metalness: .3 }), 40)); put(g, rg(2.8, 1.85, .95, CHR, 40)); put(g, cy(1.9, .1, HOLE, { seg: 32 }), 0, 0, .1); return g };
  F(part('usbf', usba(), 4.5), -1.6); 
  { const g = G(); g.add(rg(5.4, 4.7, .6, CHR, 48)); put(g, cy(4.75, .25, P.dark('#050505', .4), { seg: 48 })); for (const [x, y] of [[-2.4, 1], [2.4, 1], [-1.7, -1.5], [1.7, -1.5]]) put(g, cy(.5, .1, HOLE, { seg: 16 }), x, y, .24); put(g, rb(2, 1, .1, .1, HOLE), 0, -3.2, .24); for (const a of [.5, Math.PI - .5]) put(g, rb(1, 1, .1, .1, HOLE), Math.cos(a) * 4.1, Math.sin(a) * 4.1, .24); F(part('svid', g, 4.5), 16.2) }
  F(part('dvii', dvi(), 6), 50.8); F(part('ain', jack('#1c1c1c'), 4), 77.6);
  R(part('aout', jack('#1c1c1c'), 4), -78); R(part('dvio', dvi(), 6), -50.2); R(part('usbr', usba(), 4.5), 32.4); R(part('lan', P.rj45(true), 5), 57);
  /* a practice drive in the rear port */
  { const g = G(); put(g, bx(4.6, 12, 6, NI), 0, 0, 1); put(g, rb(8.4, 18, 38, 1.5, k.mat('#34393f', { roughness: .5 }), .6), 0, 0, 6); g.traverse(o => { o.raycast = () => { } }); g.visible = false; R(g, 32.4); k.screens.push(S => { g.visible = !!S.usb }) }
  P.finish(root);
}
