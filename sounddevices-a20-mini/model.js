/* 3D model of the A20-Mini. Size 75.8 x 48 x 19 mm (page 38). Outlines, door, compartment and connectors are measured in the drawings on pages 4 and 6; surfaces follow the photo on the cover.
   Numbers are millimetres. x to the right, y up, z to the front (the door side). */
function A20M(k) {
  const s = .12, P = HDParts(k, s), Q = SDParts(k, P, s), T = k.T, { rb, cy, bx, rg, pl, put, NI, GOLD, HOLE } = P, U = P.u, root = new T.Group, WHT = '#d9dcdd';
  k.scene.add(root); root.position.y = U(0);
  const CASE = P.dark('#0b0c0d', .62), DOOR = P.dark('#1d1f21', .72), IN = P.dark('#08090a', .8), RUB = P.dark('#060606', .85);
  for (const m of [CASE, DOOR, IN]) m.side = T.DoubleSide;
  const W = 24, H = 37, N = 128, sg = v => v < 0 ? -1 : 1;
  /* depth of the case: a flat lens over the width, rounded at both ends */
  const zf = (x, y) => { const a = Math.min(1, Math.abs(x) / W), b = Math.max(0, Math.abs(y) - (H - 8.5)) / 8.5; return 9.5 * Math.pow(1 - Math.pow(a, 2.4), .5) * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, b), 2.3)), .5); };
  const rrp = (w, h, r, cx, cy_) => i => { const t = i / N * Math.PI * 2, c = Math.cos(t), q = Math.sin(t); let lo = 0, hi = 90; for (let n = 0; n < 26; n++) { const m = (lo + hi) / 2, x = Math.abs(c * m), y = Math.abs(q * m), dx = Math.max(0, x - (w / 2 - r)), dy = Math.max(0, y - (h / 2 - r)); (x <= w / 2 && y <= h / 2 && Math.hypot(dx, dy) <= r) ? lo = m : hi = m; } return [cx + c * lo, cy_ + q * lo]; };
  const geo = (rows, mat) => { const v = [], ix = [], R = rows.length; rows.forEach(r => r.forEach(p => v.push(U(p[0]), U(p[1]), U(p[2])))); for (let r = 0; r < R - 1; r++) for (let i = 0; i < N; i++) { const a = r * N + i, b = r * N + (i + 1) % N, c = a + N, d = b + N; ix.push(a, b, c, b, d, c); } const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return k.mesh(g, mat); };
  const I = [...Array(N).keys()], rows = (inner, outer, z, n = 22) => Array.from({ length: n + 1 }, (_, j) => { const t = Math.sin(j / n * Math.PI / 2); return I.map(i => { const a = inner(i), b = outer(i), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return [x, y, z(x, y, t)]; }); });
  const out = rrp(2 * W, 2 * H, 7.6, 0, 0), dr = rrp(36, 63.4, 7.4, 0, .6), zero = c => () => c, edge = t => t < .85 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - .85) / .15) ** 2));
  const add = (id, o, q) => { k.part(id, o, q); return o; }, V = { zoom: 7 };
  /* case with an opening for the batteries */
  const body = new T.Group; body.add(geo(rows(zero([0, 0]), out, (x, y, t) => -zf(x, y) * edge(t)), CASE)); body.add(geo(rows(dr, out, (x, y, t) => zf(x, y) * edge(t)), CASE));
  body.add(geo([I.map(i => { const [x, y] = dr(i); return [x, y, zf(x, y)]; }), I.map(i => { const [x, y] = dr(i); return [x, y, 0]; }), I.map(() => [0, 0, 0])], IN)); root.add(body); add('case', body, { zoom: 14 });
  { const w = []; for (let i = 0; i < N; i++) { const [x, y] = out(i); w.push(new T.Vector3(U(x), U(y), 0)); } const t = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(w, true), 200, U(.18), 6, true), P.dark('#2a2c2e', .6)); root.add(t); }
  const scr = (x, y, d) => { const g = new T.Group, z = zf(x, y); g.add(rg(1.35, .95, .3, P.dark('#1d1f20', .5))); g.add(cy(.95, .2, P.dark('#3a3d3f', .4))); put(g, cy(.4, .05, HOLE), 0, 0, .2); put(root, g, x, y, d * (z - .12)); g.rotation.set(0, d > 0 ? x * .032 : Math.PI + x * .032, 0); };
  for (const d of [1, -1]) for (const [x, y] of [[-21.6, 27.8], [21.6, 27.8], [21.6, -28.2], ...(d < 0 ? [[-21.6, -28.2]] : [])]) scr(x, y, d);
  /* top: raised block with the USB-C opening, antenna socket and microphone socket */
  const top = new T.Group; root.add(top); const up = (id, o, x, y, z) => { const g = new T.Group; o.rotation.x = -Math.PI / 2; g.add(o); add(id, g, { ...V, el: .8 }); return put(top, g, x, y, z); };
  put(top, rb(15.4, 5.6, 9.2, 1, CASE, .3), 0, 35.6, -3.6); put(top, rb(11.6, 1.5, 8, .6, CASE, .2), 0, 38, -3);
  { const g = new T.Group; g.add(rb(12, 6, .2, 2.9, P.dark('#1b1c1e', .8), .05)); g.add(P.usbc()); up('usb', g, 0, 38.75, 1); }
  const pad = x => { const c = cy(5.6, 6, CASE, { top: 5 }); c.rotation.x = -Math.PI / 2; put(top, c, x, 31, .4); };
  pad(-12.4); pad(12.4);
  { const g = new T.Group; g.add(cy(4.5, 1.2, P.dark('#2a2c2e', .4), { seg: 6 })); g.add(rg(3.15, 2.25, 6.4, NI)); for (let i = 0; i < 6; i++) put(g, rg(3.3, 3, .32, NI), 0, 0, 1.8 + i * .72); g.add(cy(2.3, 5, k.mat('#e9e7df', { roughness: .5 }))); put(g, rg(.75, .42, .5, GOLD), 0, 0, 4.9); put(g, cy(.42, .1, HOLE), 0, 0, 5.05); up('ant', g, -12.4, 36.9, .4); }
  { const g = new T.Group; g.add(cy(4.7, 1.2, P.dark('#2a2c2e', .4))); put(g, rg(4.3, 3.1, 1.2, NI), 0, 0, 1); put(g, rg(3.1, 2, .9, P.dark('#0b0c0d', .4)), 0, 0, 1); put(g, cy(2, 1, P.dark('#19191a', .6)), 0, 0, .8); for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + i * Math.PI * 2 / 3; put(g, cy(.36, .15, GOLD), Math.cos(a) * .85, Math.sin(a) * .85, 1.8); } put(g, bx(.7, .7, .3, NI), 0, 2.6, 1.95); up('lav', g, 12.4, 36.9, .4); }
  /* lights: on the shoulders, behind the USB-C opening and in the middle of the bottom */
  const lamp = (id, w, h, col, x, y, z, rx, rz) => { const g = new T.Group, m = P.ink('#26292b'), o = P.flat(rb(w, h, .25, Math.min(w, h) / 2, m)); g.add(o); g.rotation.set(rx, 0, rz); add(id, g, { zoom: 6, el: rx < 0 ? .9 : -.9 }); put(root, g, x, y, z); k.screens.push(st => { const c = st.sd && A20APP.led(st.sd, col); m.color.copy(P.C(c || '#26292b')); }); };
  lamp('ledbat', 5.2, 1.7, 'bat', -19.9, 35.6, 0, -Math.PI / 2, .62); lamp('ledaud', 5.2, 1.7, 'aud', 19.9, 35.6, 0, -Math.PI / 2, -.62); lamp('ledchg', 6, 1, 'chg', 0, 38.45, -4.2, -Math.PI / 2, 0); lamp('ledbot', 16.6, 3.8, 'chg', 0, -37, 0, Math.PI / 2, 0);
  /* battery compartment: numbers of the drawing with the open door */
  { const A = .1345, X = p => (p - 204) * A, Y = p => (932 - p) * A - 37, f = new T.Group, LN = '#8f9597', m = new T.Group, wire = (L, w = .22, g = m) => Q.wire(g, L.map(([a, b]) => [X(a), Y(b)]), w, .1), box = (g, a, b, c, d) => wire([[a, b], [c, b], [c, d], [a, d], [a, b]], .28, g), t = (tx, x, y, h, r = 0) => { const q = P.text(tx, h, { color: LN, w: 600 }); q.rotation.z = r; put(m, q, X(x), Y(y), .12); };
    put(root, f, 0, 0, .1); add('bay', f, { zoom: 9, open: 1 }); f.add(m); m.traverse(o => o);
    put(f, bx(33, .8, 5, IN), 0, Y(488), 0); for (const d of [-1, 1]) { put(f, bx(2.6, 24.5, 4.4, IN), d * 15.4, Y(691), 0); for (const y of [566, 791]) { const q = rg(2.6, 2.2, 3, P.dark('#3a3d3f', .4)); q.scale.x = .35; put(f, q, d * 15.2, Y(y), 0); } }
    for (const x of [134, 204, 274]) { put(f, rb(4, 1.2, 3.4, .3, k.mat('#c9ccce', { metalness: .85, roughness: .35 }), .1), X(x), Y(503), 1); put(f, rb(1.9, 3.2, 1.6, .3, GOLD, .1), X(x), Y(518), 1.8); }
    for (const x of [125, 204, 282]) { box(m, x - 15, 551, x + 15, 621); box(m, x - 8, 542, x + 8, 551); t('AAA', x, 598, 2.6, Math.PI / 2); t('+', x, 562, 2.4); } box(m, 170, 641, 238, 736); t('NP-BX1', 216, 690, 2.7, Math.PI / 2); wire([[176, 660], [184, 647], [192, 660], [176, 660]], .25);
    box(m, 180, 752, 200, 798); box(m, 231, 752, 248, 798); for (const [x, n] of [[170, '1'], [219, '2']]) { const c = P.flat(new T.Mesh(new T.RingGeometry(U(1.35), U(1.6), 28), P.ink(LN))); put(m, c, X(x), Y(809), .1); t(n, x, 809, 1.9); }
    { const g = new T.Group; g.add(rg(2.2, 1.5, 1.2, P.dark('#2a2c2e', .5))); const c = cy(1.5, 1.7, k.mat('#d8231c', { roughness: .4 }), { top: 1.2 }); g.add(c); g.scale.x = 1.25; add('red', g, { zoom: 5, open: 1 }); put(root, g, X(168), Y(466), 1.4); put(root, bx(14, 3.6, 1.3, IN), X(205), Y(468), 0); put(root, Q.screw(1.4), X(245), Y(470), 1.4); } }
  /* battery door, hinged at the top */
  const hinge = new T.Group; put(root, hinge, 0, 33.2, 7.4); const door = new T.Group; hinge.add(door); door.position.set(0, -U(33.2), -U(7.4));
  { const lift = .55, din = rrp(35, 62.4, 7, 0, .6), body = geo(rows(zero([0, .6]), din, (x, y, t) => zf(x, y) + lift * edge(t)), DOOR), ins = geo([...rows(zero([0, .6]), din, (x, y, t) => zf(x, y) - 1.1), I.map(i => { const [x, y] = din(i); return [x, y, zf(x, y)]; })], IN); door.add(body, ins);
    const logo = (g, h) => { const a = P.text('SOUND', h, { color: WHT, align: 'right', w: 800 }), b = P.text('DEVICES', h, { color: WHT, align: 'left', w: 300 }); put(g, a, -h * .8, 0, 0); put(g, b, h * .8, 0, 0); for (let i = 0; i < 3; i++) for (const d of [-1, 1]) { const u = h * .17, q = P.flat(new T.Mesh(new T.RingGeometry(U(u * (.7 + i)), U(u * (1.2 + i)), 28, 1, d > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), P.ink(WHT))); put(g, q, d * u * .8, d * u * 1.9, 0); } };
    const g = new T.Group, l = new T.Group; logo(l, 2.35); l.rotation.z = Math.PI / 2; g.add(l); g.rotation.y = .42; put(door, g, 12.5, -10.2, zf(12.5, -10) + .95);
    put(door, rb(9.4, 6.4, 1.6, .8, DOOR, .3), 0, 31.6, 7.9); put(door, bx(3.2, 3.6, 1, DOOR), 0, -32.3, zf(0, -30) - .9);
    for (const x of [-5.6, -4.4, 4.4, 5.6]) put(door, bx(.4, 53, .8, IN), x, 0, zf(5, 0) - 2); for (const [t, y, h] of [['LOCK', 1, 0]]) void t;
    add('door', door, { zoom: 11 }); }
  /* latch and finger dent */
  { const g = new T.Group; g.add(rb(17, 4, 1.8, 1.4, P.dark('#1a1c1e', .5), .4)); for (const x of [-2.8, .6, 4]) put(g, rb(1.9, 2.1, .8, .3, P.dark('#53585b', .5), .2), x, -.2, 1.7); g.rotation.x = .62; add('latch', g, { ...V, el: -.3 }); put(root, g, -4.4, -33, 6.1); }
  { const g = new T.Group, q = pl(P.rr(12, 3.4, 1.7, 0, 0, 10), .2, RUB, 0); g.add(q); g.rotation.set(.35, .2, .12); put(root, g, 11.6, -31.4, 7.3); }
  P.backlight(root); P.finish(root);
  return { root, door: v => { hinge.rotation.x = -v * 172 * Math.PI / 180; } };
}
