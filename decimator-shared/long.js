/* 3D model of the long Decimator multiviewer case (DMON-16S, DMON-12S, DMON-6S, DMON-16SL). Size 220 x 103.7 x 29.5 mm from the maker's brochures; for the DMON-6S from B&H.
   x = left (HDMI side) to right (SDI side), y = up from the table, z = rear (screen end) to front (power end). Millimetres; s = scene units per mm.
   Positions are measured from the maker's photos of each model.
   o.print = lines on the top: [text, letter height, width, x, z]. o.left / o.right = printing next to the sockets: { id, z, d: arrow direction (0 = no arrow), t: [[text, width], ...], a: 1 = power symbol, id = also a clickable part (for a side that is not pictured) }.
   o.small = other small printing: [text, width, x of its left edge, z, id]. o.lines = printed lines [x1, z1, x2, z2]. o.leds = holes with lights on the HDMI side: [id, z, y]. o.noLeft = no picture of the HDMI side exists: blank, marked, no sockets.
   o.bncL = [[id, z], ...] on the HDMI side. o.bncR = ids on the SDI side, from the screen end, 14 sockets. o.gpi, o.hdmi, o.usb, o.dc = z of the other sockets. */
function DecimatorLong(k, o) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root); root.position.y = -29.5 / 2 * s;
  const lin = c => new T.Color(c).convertSRGBToLinear(), red = (c = '#8e0a10') => new T.MeshPhysicalMaterial({ color: lin(c), roughness: .5, metalness: 0, reflectivity: .3, envMapIntensity: .35, side: T.DoubleSide });
  const RED = red(), INNER = red('#940c11'), DARK = k.mat('#2a0506', { roughness: .9, metalness: 0 }), WHITE = '#f3efec';
  const D = 110, ZC = D - 5.25, ZB = D - 5, CR = 1, SEAM = 11.8, FLOOR = 27, XL = -47, XR = 40.5, crown = z => 29.5 - CR * (z / ZC) ** 2;
  /* outlines seen from the HDMI side: over the top, and under the bottom */
  const up = [[D, SEAM + .15], [D, 15.5]], dn = [[D, SEAM - .15]], q90 = (n, f) => { for (let i = 0; i <= n; i++) f(i / n * Math.PI / 2); };
  q90(14, a => up.push([ZC + 5.25 * Math.cos(a), 19.3 + (crown(ZC) - 19.3) * Math.sin(a)])); for (let z = ZC - 1; z > .5 - ZC; z -= z < 1 ? 1 : 5) up.push([z, crown(z)]);
  q90(14, a => up.push([-ZC - 5.25 * Math.sin(a), 19.3 + (crown(ZC) - 19.3) * Math.cos(a)])); up.push([-D, 15.5], [-D, SEAM + .15]);
  q90(10, a => dn.push([ZB + 5 * Math.cos(a), 5 - 5 * Math.sin(a)])); for (let z = ZB - 6; z > 3 - ZB; z -= 10) dn.push([z, 0]); q90(10, a => dn.push([-ZB - 5 * Math.sin(a), 5 - 5 * Math.cos(a)])); dn.push([-D, SEAM - .15]);
  const bow = (z, b) => b * (1 - (z / D) ** 2), L = z => -49.5 - bow(z, 2.35), Ru = z => 49.5 + bow(z, 2.35), Rd = () => 49.7;
  /* the sunken area with the screen: a round-cornered field that runs out at the screen end */
  const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, hx = 27.4, hz = 44, r0 = 9, sunk = (x, z) => { const a = Math.abs(x + 6) - hx + r0, b = Math.abs(z + 64.5) - hz + r0; return smooth(.5 - (Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r0) / 5); };
  const topY = (x, z) => Math.abs(z) > ZC ? crown(ZC) : crown(z) - Math.max(0, crown(z) - FLOOR) * sunk(x, z);
  const grid = (rows, m, flip) => { if (flip) rows = rows.slice().reverse(); const v = [], ix = [], c = rows[0].length; rows.forEach(r => r.forEach(p => v.push(p[0] * s, p[1] * s, p[2] * s))); for (let a = 0; a < rows.length - 1; a++) for (let b = 0; b < c - 1; b++) { const i = a * c + b; ix.push(i, i + c, i + 1, i + 1, i + c, i + c + 1); } const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); root.add(k.mesh(g, m)); };
  const XE = (X, z) => o.noLeft && X == XL ? L(z) + .15 : X, inset = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], q = (pts == up ? d : -d) / Math.hypot(x, y); return [p[0] - y * q, p[1] + x * q]; });
  const PL = X => o.noLeft && X == XL ? RED : INNER, cols = []; for (let x = -40; x <= 30; x += 1) cols.push(x);
  for (const [pts, R, top] of [[up, Ru, 1], [dn, Rd, 0]]) {
    const in1 = inset(pts, .5), in2 = inset(pts, 3);
    grid(pts.map(([z, y], i) => { const l = L(z), r = R(z), q = in1[i], a = [[l, q[1], q[0]], [l + .25, (y + q[1]) / 2, (z + q[0]) / 2], [l + .6, y, z]];
      if (top) for (const x of cols) a.push([x, Math.abs(z) < ZC ? topY(x, z) : y, z]); else for (let j = 1; j < 6; j++) a.push([l + (r - l) * j / 6, y, z]);
      a.push([r - .6, y, z], [r - .25, (y + q[1]) / 2, (z + q[0]) / 2], [r, q[1], q[0]]); return a; }), RED, top);
    for (const [E, X] of [[L, XL], [R, XR]]) { grid(pts.map(([z], i) => [[E(z), in1[i][1], in1[i][0]], [E(z), in2[i][1], in2[i][0]]]), RED); grid(pts.map(([z], i) => [[E(z), in2[i][1], in2[i][0]], [XE(X, z), in2[i][1], in2[i][0]]]), PL(X)); grid(in2.map(([z, y], i) => { const e = XE(X, pts[i][0]); return [[e, y, z], [e, SEAM, z]]; }), PL(X)); }
  }
  for (const z of [D - .2, -D + .2]) put(root, bx(98.6, .4, .5, DARK), 0, SEAM, z);
  /* printing on the top */
  const top = k.face(root, 'top'); let into = top; const slope = z => Math.atan(2 * CR * z / ZC / ZC), lay = (g, x, z) => { const q = new T.Group; q.add(g); g.rotation.x = slope(z); return put(into, q, x, -z, crown(z) + .06); }, by = (id, f) => { if (!id) return f(); const g = into = new T.Group; top.add(g); f(); k.part(id, g, { zoom: 6, el: 74, az: 0 }); into = top; };
  const fit = (g, w) => { g.scale.x = w * s / g.geometry.parameters.width; return g; }, txt = (t, h, w, x, z, a = 'center') => lay(fit(P.text(t, h, { color: WHITE, align: a }), w), x, z), ink = P.ink(lin(WHITE)); ink.side = T.DoubleSide;
  const tri = (x, z, d, r = 1.05) => lay(P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-r * d, r], [r * d, 0], [-r * d, -r]])), ink)), x, z);
  o.print.forEach(p => txt(...p));
  o.left.forEach(({ z, d, t, a, id }) => by(id, () => {
    if (a) { const g = new T.Group; for (const [p, q, f, l] of [[1.25, .85, .6, 5.1], [.5, 0, 0, 6.283]]) g.add(P.flat(k.mesh(new T.RingGeometry(q * s, p * s, 30, 1, f, l), ink))); g.add(P.flat(k.mesh(new T.PlaneGeometry(2.4 * s, .3 * s).translate(1.2 * s, 0, 0), ink))); lay(g, -46.9, z); } else tri(-47, z, d);
    const z0 = a ? z : z - (t.length - 1) * 1.25; t.forEach(([q, w], i) => txt(q, 1.75, w, a ? -44.3 : -45.1, z0 + i * 2.5, 'left'));
  }));
  (o.small || []).forEach(([t, w, x, z, id]) => by(id, () => txt(t, 1.75, w, x, z, 'left')));
  const line = (x1, z1, x2, z2) => { const n = Math.max(1, Math.round(Math.abs(z2 - z1) / 3)); for (let i = 0; i < n; i++) { const a = z1 + (z2 - z1) * i / n, b = z1 + (z2 - z1) * (i + 1) / n; lay(P.flat(k.mesh(new T.PlaneGeometry((Math.abs(x2 - x1) + .22) * s, (Math.abs(b - a) + .22) * s), ink)), (x1 + x2) / 2, (a + b) / 2); } };
  (o.lines || []).forEach(l => line(...l));
  o.right.forEach(({ z, d, dx = 0, gap = 2.1, t: [[q, w]] }) => { const x = 47.1 - (z + 97) / 194 * .9 - dx; if (d) tri(x, z, d); txt(q, 1.75, w, x - gap, z, 'right'); });
  /* screen and buttons are turned: they read upright from the HDMI side */
  const pad = new T.Group; pad.rotation.z = -Math.PI / 2; put(top, pad, 0, 0, FLOOR); const F = (g, x, z, h = 0) => put(pad, g, z, x, h);
  { const g = new T.Group; g.add(rb(52.6, 16.8, .1, 1.6, DARK)); g.add(rb(52, 16.2, .22, 1.4, red('#6f070c'))); put(g, rb(34.6, 11, .05, .1, k.mat('#3a0608', { roughness: .7 })), .4, .3, .2);
    const sc = k.screen(33.6 * s, 10 * s, 700, (c, w, h, st) => { c.fillStyle = '#b4bdae'; c.fillRect(0, 0, w, h); if (!st?.lcd) return; c.font = `700 ${h * .23}px "Courier New",Courier,monospace`; c.textBaseline = 'middle'; const cw = w * .058, x0 = (w - cw * 16) / 2, rh = h * .235;
      st.lcd.forEach(([t, hl], r) => { const y = h * .03 + rh * r; if (hl) { c.fillStyle = '#5b645a'; c.fillRect(x0 - 3, y, cw * 16 + 6, rh); } c.fillStyle = hl ? '#e9eee4' : '#141a14';[...t].forEach((q, i) => c.fillText(q, x0 + i * cw, y + rh * .54)); });
      if (st.s) { c.fillStyle = '#141a14'; c.fillRect(x0 + cw * 15, h * .03, cw, rh); c.fillStyle = '#b4bdae'; c.fillText('S', x0 + cw * 15, h * .03 + rh * .54); } });
    put(g, sc, .4, .3, .27); k.part('lcd', g, { zoom: 6, el: 62, az: -80 }); F(g, 6.2, -64.3); }
  const wht = k.mat('#e9e6e0', { roughness: .45, metalness: 0, envMapIntensity: .5 });
  [['left', -85], ['right', -71.2], ['back', -57.3, 'BACK', 6], ['enter', -43.4, 'ENTER', 7]].forEach(([id, z, t, w], i) => {
    F(cy(5.45, .03, DARK), -20, z); F(k.mesh(new T.RingGeometry(5.2 * s, 6.4 * s, 56), red('#5a070b')), -20, z, .05);
    const g = new T.Group, b = new T.LatheGeometry([[0, 0], [5.1, 0], [5.1, 2.3], [5, 2.6], [4.75, 2.85], [4.4, 2.9], [0, 2.9]].map(p => new T.Vector2(p[0] * s, p[1] * s)), 56); b.rotateX(Math.PI / 2); g.add(k.mesh(b, wht));
    if (i < 2) { const d = i ? 1 : -1; put(g, P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-.85 * d, .95], [.95 * d, 0], [-.85 * d, -.95]])), Object.assign(P.ink(lin('#c8151b')), { side: T.DoubleSide }))), 0, 0, 2.96); } else put(g, fit(P.text(t, 1.5, { color: '#c8151b' }), w), 0, 0, 2.96);
    k.part(id, g, { press: 1, zoom: 6, el: 62, az: -80 }); F(g, -20, z);
  });
  /* sockets. On the HDMI side x runs from the screen end to the power end, on the SDI side the other way */
  const LF = k.face(root, 'front', XL * s, 0, 0), RF = k.face(root, 'rear', XR * s, 0, 0), add = (f, id, g, x, y, z = .1) => { k.part(id, g, { zoom: 5 }); put(f, g, x, y, z); };
  const G1 = k.mat('#e0b24c', { metalness: .92, roughness: .24 }), G2 = k.mat('#b98a34', { metalness: .92, roughness: .34 }), G3 = k.mat('#c9c1b0', { roughness: .6, metalness: 0 }); [G1, G2, G3].forEach(m => m.side = T.DoubleSide);
  const bnc = () => { const g = new T.Group, lt = (p, m) => { const q = new T.LatheGeometry(p.map(v => new T.Vector2(v[0] * s, v[1] * s)), 40); q.rotateX(Math.PI / 2); g.add(k.mesh(q, m)); };
    lt([[6.6, 0], [6.6, .5], [6.35, .7], [5.6, .7]], G1); lt([[5.9, .7], [5.9, 1.9], [5.7, 2.1], [4.8, 2.1]], G1); lt([[4.8, 2.1], [4.8, 9.6], [4.95, 9.8], [4.95, 10.3], [4.7, 10.5], [4.3, 10.5], [4.15, 10.2], [4.15, 3]], G1); lt([[4.15, 3], [0, 3]], G2); lt([[2.3, 3], [2.3, 7.6], [1, 7.6]], G3); lt([[.95, 3], [.95, 8.4], [.5, 8.4], [.5, 6.5], [0, 6.5]], G2);
    for (const a of [1, -1]) { const p = cy(.95, 1.3, G1, { seg: 16 }), h = new T.Group; p.rotation.x = -a * Math.PI / 2; h.add(p); put(g, h, 0, a * 4.6, 7.4); } return g; };
  o.bncL.forEach(([id, z]) => add(LF, id, bnc(), z, 13.3, .05)); o.bncR.forEach((id, i) => add(RF, id, bnc(), 97.95 - 14.92 * i, 13.3, .05));
  if (o.noLeft) put(k.face(root, 'front', -52 * s, 0, 0), P.text('NOT PICTURED BY THE MAKER', 2.8, { color: '#d9b9b9' }), 0, 15, .1);
  else {
  (o.leds || []).forEach(([id, z, y]) => { const g = new T.Group; g.add(cy(1.3, .06, P.HOLE, { seg: 24 })); g.add(rg(1.45, 1.25, .05, DARK)); add(LF, id, g, z, y); });
  { /* 37-pin D-sub socket, wide row of 19 below, 18 above, with two hexagon posts */
    const g = new T.Group, sh = (w, h, t, r) => { const a = w / 2, b = h / 2, p = [], c = [[a - t, b], [-a + t, b], [-a, -b], [a, -b]]; c.forEach((v, i) => { const A = c[(i + 3) % 4], B = c[(i + 1) % 4], n = (q, e) => { const l = Math.hypot(q[0] - v[0], q[1] - v[1]); return [v[0] + (q[0] - v[0]) * e / l, v[1] + (q[1] - v[1]) * e / l]; }, m = n(A, r), e = n(B, r); for (let j = 0; j <= 6; j++) { const u = j / 6; p.push([0, 1].map(x => (1 - u) ** 2 * m[x] + 2 * u * (1 - u) * v[x] + u * u * e[x])); } }); return p; };
    g.add(P.holed(P.shape(sh(55.6, 8.6, 1.5, 2.3)), [sh(54.6, 7.6, 1.4, 1.9).reverse()], 5.8, P.CHR, .1)); g.add(k.plate(sh(54.7, 7.7, 1.4, 1.9).map(p => p.map(v => v * s)), 5.3 * s, k.mat('#1c1d1f', { roughness: .65, metalness: 0 }), 0));
    for (let i = 0; i < 37; i++) { const w = i < 19, x = w ? (i - 9) * 2.77 : (i - 27.5) * 2.77; put(g, cy(.72, .06, P.HOLE, { seg: 16 }), x, w ? -1.42 : 1.42, 5.3); }
    for (const a of [-31.75, 31.75]) { const n = cy(2.8, 5, P.NI, { seg: 6 }); n.rotation.z = Math.PI / 6; put(g, n, a, 0, 0); put(g, rg(2.1, 1.35, .3, P.CHR), a, 0, 5); put(g, cy(1.35, .1, P.HOLE), a, 0, 5.05); }
    add(LF, 'gpi', g, o.gpi, 12.3); }
  { const g = new T.Group, h = P.hdmi(); h.rotation.z = Math.PI; g.add(h); add(LF, 'hdmiout', g, o.hdmi, 16.7); }
  { const g = new T.Group, f = (w, h) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h * .05], [w * .4, -h * .28], [w * .4, -h / 2], [-w * .4, -h / 2], [-w * .4, -h * .28], [-w / 2, -h * .05]]; g.add(rb(8.4, 4.8, .1, .5, P.HOLE)); g.add(P.holed(P.shape(f(7.7, 4)), [f(6.9, 3.2).reverse()], .9, P.CHR, .1)); put(g, k.mesh(new T.ShapeGeometry(P.shape(f(7, 3.3))), P.HOLE), 0, 0, .16); put(g, bx(4.2, .9, .7, k.mat('#1b1c1e')), 0, .35, .2); for (let i = 0; i < 5; i++) put(g, bx(.35, .2, .75, P.GOLD), -1.6 + i * .8, .9, .2); g.rotation.z = Math.PI; const q = new T.Group; q.add(g); add(LF, 'usb', q, o.usb, 18.2); }
  { const g = new T.Group, hex = cy(5.9, 2, P.NI, { seg: 6 }); hex.rotation.z = .3; g.add(hex); for (let i = 0; i < 5; i++) { put(g, cy(4.2, .35, P.NI, { top: 3.9 }), 0, 0, 2 + i * .7); put(g, cy(3.9, .35, P.NI), 0, 0, 2.35 + i * .7); }
    put(g, rg(4.1, 3.2, .7, P.CHR), 0, 0, 5.4); put(g, cy(3.2, .1, P.HOLE), 0, 0, 5.52); put(g, cy(1, .8, P.CHR), 0, 0, 5.5); add(LF, 'dc', g, o.dc, 12.2); }
  }
  /* sides that no picture of this model shows */
  for (const [f, w, y, d] of [['right', 2.8, 15, -110], ['bottom', 4, 0, 0]]) put(k.face(root, f, 0, 0, d * s), P.text('NOT PICTURED BY THE MAKER', w, { color: '#d9b9b9' }), 0, y, .1);
  P.backlight(root);
}
