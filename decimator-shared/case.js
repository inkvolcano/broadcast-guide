/* 3D model of the case that the MD-HX and MD-CROSS V2, DMON-QUAD and DMON-4S share. print = lines at the top: [text, letter height, width, x, z] in mm. Millimetres; s = scene units per mm. Size 123 x 79.5 x 29.5 mm from the maker's brochure.
   x = left (HDMI) to right (BNC), y = up from the table, z = towards the buttons. Positions measured from photos of the real unit. */
/* opt.noLeft / opt.noUnder: no picture of the HDMI side or the underside of this model exists, so it stays blank and is marked; the connectors of a blank HDMI side point at their printing on top.
   opt.big: the larger case of the 12G-CROSS, 130 x 106 x 31 mm: straight SDI end, six BNC sockets.
   opt.d4s: labels and connectors of the DMON-4S (three mini HDMI outputs, USB, power; four SDI connectors; the fourth mini HDMI is not pictured, so its part is the printing on top).
   opt.quad: labels and connectors of the DMON-QUAD (GPI, HDMI output, USB, power; four SDI inputs, one SDI output). */
function DecimatorCase(k, print, opt = {}) {
  const plain = opt.noLeft, big = opt.big, TOP = big ? 31 : 29.5;
  const T = k.T, s = .075, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root); root.position.y = -TOP / 2 * s;
  const lin = c => new T.Color(c).convertSRGBToLinear(), red = (c = '#8e0a10') => new T.MeshPhysicalMaterial({ color: lin(c), roughness: .5, metalness: 0, reflectivity: .3, envMapIntensity: .35, side: T.DoubleSide });
  const RED = red(), INNER = red('#940c11'), DARK = k.mat('#2a0506', { roughness: .9, metalness: 0 }), WHITE = '#f3efec';
  const D = big ? 53 : 39.75, ZC = D - 5.25, ZB = D - 5.75, crown = z => TOP - 2.6 * (z / ZC) ** 2, FLAT = big ? 28.3 : 26.8, SEAM = big ? 12.3 : 11.8;
  /* outlines seen from the end, from the front seam over the top (or under the bottom) to the rear seam */
  const up = [], dn = [], N = 14;
  up.push([D, SEAM + .15], [D, 15.5]); for (let i = 0; i <= N; i++) { const a = i / N * Math.PI / 2; up.push([ZC + 5.25 * Math.cos(a), 19.3 + (crown(ZC) - 19.3) * Math.sin(a)]); }
  for (let z = ZC - 1.5; z > .5 - ZC; z -= 1.5) up.push([z, crown(z)]); for (let i = N; i >= 0; i--) { const a = i / N * Math.PI / 2; up.push([-ZC - 5.25 * Math.cos(a), 19.3 + (crown(ZC) - 19.3) * Math.sin(a)]); } up.push([-D, 15.5], [-D, SEAM + .15]);
  dn.push([D, SEAM - .15]); for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; dn.push([ZB + 5 * Math.cos(a) + (i ? 0 : .1), 5 - 5 * Math.sin(a)]); } for (let z = ZB - 4; z > 3 - ZB; z -= 6) dn.push([z, 0]); for (let i = 10; i >= 0; i--) { const a = i / 10 * Math.PI / 2; dn.push([-ZB - 5 * Math.cos(a), 5 - 5 * Math.sin(a)]); } dn.push([-D, SEAM - .15]);
  const bow = (z, b) => b * (1 - (z / D) ** 2), L = z => big ? -61.5 - bow(z, 3.5) : -58.5 - bow(z, 3), Ru = z => big ? 65 : 58.5 + bow(z, 3), Rd = z => big ? 65 : 59.1 - bow(z, 1.9);
  const bL = z => big ? -42.5 - bow(z, 3) : -41 - bow(z, 4.4), bR = z => big ? 28.4 : 28.6 + bow(z, 3.6);
  const grid = (rows, m, flip) => { if (flip) rows = rows.slice().reverse(); /* triangles must face outwards, or the light is wrong */ const v = [], ix = [], c = rows[0].length; rows.forEach(r => r.forEach(p => v.push(p[0] * s, p[1] * s, p[2] * s))); for (let a = 0; a < rows.length - 1; a++) for (let b = 0; b < c - 1; b++) { const i = a * c + b; ix.push(i, i + c, i + 1, i + 1, i + c, i + c + 1); } const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); root.add(k.mesh(g, m)); };
  /* moves an outline inwards by d */
  const inset = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], q = (pts == up ? d : -d) / Math.hypot(x, y); return [p[0] - y * q, p[1] + x * q]; });
  const smooth = t => t * t * (3 - 2 * t), XL = big ? -57 : -54.5, XR = big ? 57 : 48.5, XE = (X, z) => plain && X == XL ? L(z) + .15 : X;
  for (const [pts, R, top] of [[up, Ru, 1], [dn, Rd, 0]]) {
    const in1 = inset(pts, .5), in2 = inset(pts, 3);
    const rows = pts.map(([z, y], i) => {
      const l = L(z), r = R(z), q = in1[i], o = [[l, q[1], q[0]], [l + .25, (y + q[1]) / 2, (z + q[0]) / 2], [l + .6, y, z]];
      if (top) { const low = Math.min(y, FLAT); for (const [b, d] of [[bL(z), 1], [bR(z), -1]]) for (let j = 0; j <= 6; j++) { const t = j / 6, w = d > 0 ? t : 1 - t; o.push([b + (t - .5) * 4.6, Math.abs(z) < ZC + .1 ? y + (low - y) * smooth(w) : y, z]); } }
      else for (let j = 1; j < 6; j++) o.push([l + (r - l) * j / 6, y, z]);
      o.push([r - .6, y, z], [r - .25, (y + q[1]) / 2, (z + q[0]) / 2], [r, q[1], q[0]]); return o;
    });
    grid(rows, RED, top);
    for (const [E, X] of [[L, XL], [R, XR]]) { grid(pts.map(([z], i) => [[E(z), in1[i][1], in1[i][0]], [E(z), in2[i][1], in2[i][0]]]), RED); grid(pts.map(([z], i) => [[E(z), in2[i][1], in2[i][0]], [XE(X, z), in2[i][1], in2[i][0]]]), plain && X == XL ? RED : INNER); }
    /* the two end plates, half in each shell */
    for (const X of [XL, XR]) grid(in2.map(([z, y], i) => { const e = XE(X, pts[i][0]); return [[e, y, z], [e, SEAM, z]]; }), plain && X == XL ? RED : INNER);
  }
  /* dark line where the shells meet */
  for (const z of [D - .55, -D + .55]) { const b = bx(big ? 125.8 : 116.4, .5, .5, DARK); put(root, b, big ? 1.7 : 0, SEAM, z); }
  /* printing on the top. (x, z) in mm; the raised ends are curved, so each piece sits on the surface */
  const top = k.face(root, 'top'), Y = (x, z) => (x > bL(z) + 2 && x < bR(z) - 2 ? Math.min(FLAT, crown(z)) : crown(z)) + .06;
  let into = top; const lay = (o, x, z, tilt = 0) => { const q = new T.Group; q.add(o); o.rotation.x = tilt; put(into, q, x, -z, Y(x, z)); return o; };
  const slope = z => Math.atan(2 * 2.6 * z / ZC / ZC), /* printed text, fitted to the width measured on the photo (mm) */
    fit = (o, w) => { o.scale.x = w * s / o.geometry.parameters.width; return o; }, txt = (t, h, w, x, z, a = 'center') => { const flat = x > bL(z) + 2 && x < bR(z) - 2; return lay(fit(P.text(t, h, { color: WHITE, align: a }), w), x, z, flat ? 0 : slope(z)); };
  const ink = P.ink(lin(WHITE)); ink.side = T.DoubleSide;
  const tri = (x, z, dir, r = 1.05) => lay(P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-r * dir, r], [r * dir, 0], [-r * dir, -r]])), ink)), x, z, slope(z));
  const line = (x1, z1, x2, z2) => { const n = Math.max(1, Math.round(Math.abs(z2 - z1) / 2)); for (let i = 0; i < n; i++) { const a = z1 + (z2 - z1) * i / n, b = z1 + (z2 - z1) * (i + 1) / n; lay(P.flat(k.mesh(new T.PlaneGeometry((Math.abs(x2 - x1) + .22) * s, (Math.abs(b - a) + .22) * s), ink)), (x1 + x2) / 2, (a + b) / 2, slope((a + b) / 2)); } };
  print.forEach(p => txt(...p));
  const LW = { HDMI: 5.5, INPUT: 5.9, OUTPUT: 7.8, USB: 3.8, '+5V to': 6, '+32V DC': 7.8, '3G/HD/SD': 9.7, 'SDI INPUT': 9.6, 'SDI OUTPUT 1': 12.8, 'SDI OUTPUT 2': 12.8, GPI: 2.9, 'SDI OUTPUT': 11.4, 'SDI INPUT 1': 11.3, 'SDI INPUT 2': 11.3, 'SDI INPUT 3': 11.3, 'SDI INPUT 4': 11.3 };
  const lab = (l, x, z, a = 'left') => l.forEach((t, i) => txt(t, 1.75, LW[t], x, z + i * 2.45, a));
  const by = (id, f, on = plain) => { if (on) { into = new T.Group; top.add(into); } f(); if (on) { k.part(id, into, { zoom: 5.5, el: 55 }); into = top; } };
  const power = z => by('dc', () => { lab(['+5V to', '+32V DC'], -53.6, z); const g = new T.Group; for (const [a, b, f, t] of [[1.25, .85, .6, 5.1], [.5, 0, 0, 6.283]]) g.add(P.flat(k.mesh(new T.RingGeometry(b * s, a * s, 30, 1, f, t), ink))); g.add(P.flat(k.mesh(new T.PlaneGeometry(2.4 * s, .3 * s).translate(1.2 * s, 0, 0), ink))); lay(g, -56, z, slope(z)); });
  if (big) {
    by('hdmiin', () => { tri(-58.1, -35.5, 1); txt('HDMI 2.0', 1.75, 6.9, -55.3, -36.7, 'left'); txt('INPUT', 1.75, 5, -55.4, -34.2, 'left'); });
    by('hdmiout', () => { tri(-57.5, -12.7, -1); txt('HDMI 2.0', 1.75, 6.9, -55.4, -13.8, 'left'); txt('OUTPUT', 1.75, 7.4, -55.1, -11.2, 'left'); });
    by('usb', () => { tri(-59, 30.5, 1); txt('USB', 1.75, 3.7, -56.4, 30.7, 'left'); }); power(42);
    const Q = '12G/6G/3G/HD/SD', z = i => -39.2 + 16.5 * i; tri(61.3, z(0), -1); txt(Q, 1.75, 15.6, 58.6, z(0) - 1.6, 'right'); txt('SDI INPUT', 1.75, 8.6, 59.4, z(0) + 1.3, 'right');
    for (const n of [1, 2]) { const a = z(n * 2 - 1), b = z(n * 2), m = (a + b) / 2; line(59.2, a, 59.2, b); for (const q of [a, b]) { line(59.2, q, 60.2, q); tri(61.1, q, 1); } txt(Q, 1.75, 15.6, 58.1, m - 1.4, 'right'); txt('SDI OUTPUT ' + n, 1.75, 11.6, 58.3, m + 1.5, 'right'); }
    tri(61.2, z(5), -1); txt('GENLOCK', 1.75, 8.4, 59.3, z(5) + .3, 'right');
  } else if (opt.d4s) {
    [2, 3, 4].forEach((n, i) => { const z = [-29.4, -15.6, -2.4][i]; tri(-57.4, z + 1.2, -1); txt('HDMI', 1.75, 5.1, -55.4, z, 'left'); txt('OUTPUT ' + n, 1.75, 8.9, -55.4, z + 2.45, 'left'); }); tri(-57.4, 11, 1); txt('USB', 1.75, 3.7, -54.9, 11, 'left'); power(22.6);
    by('hdmi1', () => { txt('HDMI OUTPUT 1', 1.75, 14.2, 54, -30.2, 'right'); tri(55.7, -30.2, 1); }, 1);
    for (const [n, z, x] of [[1, -16.5, 55.7], [3, 12, 55]]) { const z2 = z + 13.9, v = x - 2.1, e = x - 3.5; txt('SDI INPUT ' + n, 1.75, 10.1, e, z, 'right'); tri(x, z, -1); txt(`SDI INPUT ${n + 1} or`, 1.75, 12.6, e, z2 - 1.2, 'right'); txt('ACTIVE LOOP OUTPUT', 1.75, 19.4, e, z2 + 1.25, 'right'); tri(x - .6, z2 - 1.2, -1); tri(x - .6, z2 + 1.25, 1); line(v, z, x - 1, z); line(v, z, v, z2 + 1.25); line(v, z2 + 1.25, x - 1.6, z2 + 1.25); }
  } else {
  if (opt.quad) { tri(-56.8, -21, 1); lab(['GPI'], -54.6, -21); } else by('hdmiin', () => { tri(-58, -21.2, 1); lab(['HDMI', 'INPUT'], -56.7, -22.7); }); by('hdmiout', () => { tri(-57.8, 0, -1); lab(['HDMI', 'OUTPUT'], -56.1, -1.3); }); by('usb', () => { tri(-57.4, 15, 1); lab(['USB'], -55.5, 15); });
  power(24.3);
  if (opt.quad) [[-30.3, 58], [-14.4, 57.4], [.4, 57.4], [14.6, 57.7], [28.4, 58.3]].forEach(([z, x], i) => { tri(x, z, i < 4 ? -1 : 1); lab(['3G/HD/SD', i < 4 ? 'SDI INPUT ' + (i + 1) : 'SDI OUTPUT'], x - 2.2, z - 1.05, 'right'); });
  else {
  tri(58.2, -30.3, -1); lab(['3G/HD/SD', 'SDI INPUT'], 56, -31.4, 'right');
  for (const [z1, z2, x, t] of [[-14.4, .4, 55, 'SDI OUTPUT 1'], [14.6, 28.4, 54.2, 'SDI OUTPUT 2']]) { line(x, z1, x, z2); for (const z of [z1, z2]) { line(x, z, x + 1.6, z); tri(x + 2.6, z, 1, .95); } lab(['3G/HD/SD', t], x - 1.3, (z1 + z2) / 2 - 1.2, 'right'); }
  }
  }
  /* screen behind a red window */
  const F = o => put(top, o[0], o[1], -o[2], FLAT + (o[3] || 0));
  { const g = new T.Group; g.add(rb(54, 15.9, .1, 1.6, DARK)); put(g, rb(53.4, 15.3, .22, 1.4, red('#7c0a0f')), 0, 0, 0);
    put(g, rb(35.8, 10.3, .05, .1, k.mat('#6d0c10', { roughness: .7 })), .4, .2, .2);
    const sc = k.screen(34.8 * s, 9.3 * s, 700, (c, w, h, st) => { c.fillStyle = '#b4bdae'; c.fillRect(0, 0, w, h); if (!st?.lcd) return; c.font = `700 ${h * .23}px "Courier New",Courier,monospace`; c.textBaseline = 'middle'; const cw = w * .058, x0 = (w - cw * 16) / 2, rh = h * .235;
      st.lcd.forEach(([t, hl, at], r) => { const y = h * .03 + rh * r; if (hl) { c.fillStyle = '#5b645a'; c.fillRect(x0 - 3, y, cw * 16 + 6, rh); } c.fillStyle = hl ? '#e9eee4' : '#141a14';[...t].forEach((q, i) => c.fillText(q, x0 + i * cw, y + rh * .54)); if (at >= 0) { c.fillStyle = '#141a14'; c.fillRect(x0 + cw * at, y, cw, rh); c.fillStyle = '#b4bdae'; c.fillText(t[at], x0 + cw * at, y + rh * .54); } });
      if (st.s) { c.fillStyle = '#141a14'; c.fillRect(x0 + cw * 15, h * .03, cw, rh); c.fillStyle = '#b4bdae'; c.fillText('S', x0 + cw * 15, h * .03 + rh * .54); } });
    put(g, sc, .4, .2, .27); k.part('lcd', g, { zoom: 5.5, el: 62 }); F(big ? [g, -6.8, -28.2] : [g, -6.9, -15.8]); }
  /* four white buttons in dished wells */
  const wht = k.mat('#e9e6e0', { roughness: .45, metalness: 0, envMapIntensity: .5 });
  [['left', '◀', -27.7], ['right', '▶', -13.8], ['back', 'BACK', .4], ['enter', 'ENTER', 14.5]].forEach(([id, t, x], i) => {
    const kz = big ? 36.2 : 20.2; if (big) x += 1.8;
    F([cy(5.45, .03, DARK), x, kz]); F([k.mesh(new T.RingGeometry(5.2 * s, 6.4 * s, 56), red('#5a070b')), x, kz, .05]);
    const g = new T.Group, prof = [[0, 0], [5.1, 0], [5.1, 2.3], [5, 2.6], [4.75, 2.85], [4.4, 2.9], [0, 2.9]], b = new T.LatheGeometry(prof.map(p => new T.Vector2(p[0] * s, p[1] * s)), 56); b.rotateX(Math.PI / 2); g.add(k.mesh(b, wht));
    if (i < 2) { const d = i ? 1 : -1; put(g, P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-.85 * d, .95], [.95 * d, 0], [-.85 * d, -.95]])), Object.assign(P.ink(lin('#c8151b')), { side: T.DoubleSide }))), 0, 0, 2.96); } else put(g, fit(P.text(t, 1.5, { color: '#c8151b' }), i == 2 ? 6.4 : 7.3), 0, 0, 2.96);
    k.part(id, g, { press: 1, zoom: 5.5, el: 62 }); F([g, x, kz]);
  });
  /* left end: HDMI, HDMI, USB mini-B, locking power socket. On this face x runs from the rear to the front */
  const LF = k.face(root, 'front', XL * s, 0, 0), ends = (id, o, x, y, z = .1, q = {}) => { k.part(id, o, { zoom: 5, ...q }); return put(LF, o, x, y, z); };
  const hd = () => { const g = new T.Group, h = P.hdmi(); h.rotation.z = Math.PI; g.add(h); return g; };
  if (plain) { put(k.face(root, 'front', (big ? -64.9 : -61.4) * s, 0, 0), P.text('NOT PICTURED BY THE MAKER', 2.6, { color: '#d9b9b9' }), 0, 15.4, .1); }
  else {
  if (opt.d4s) { /* mini HDMI, the narrow side up */
    const o = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h * .08], [w / 2 - h * .36, h / 2], [-w / 2 + h * .36, h / 2], [-w / 2, h * .08]];
    [2, 3, 4].forEach((n, i) => { const g = new T.Group; g.add(rb(12.4, 4.2, .08, .5, P.HOLE)); g.add(P.holed(P.shape(o(11.2, 3.2)), [o(10.4, 2.45).reverse()], .8, P.CHR, .1)); const h = k.mesh(new T.ShapeGeometry(P.shape(o(10.5, 2.5))), P.HOLE); put(g, h, 0, 0, .14); put(g, bx(7.4, .6, .6, k.mat('#1b1c1e')), 0, .1, .2); ends('hdmi' + n, g, [-28.2, -13.7, 1][i], 17.2); });
  } else if (opt.quad) { /* RJ-45 socket: black housing, open at the top, contacts at the bottom */
    const g = new T.Group, B1 = k.mat('#2b2c2e', { roughness: .7, metalness: 0 }), B2 = k.mat('#121314', { roughness: .8, metalness: 0 }), GC = k.mat('#e0b24c', { metalness: .9, roughness: .3 });
    g.add(rb(15.1, 12.2, .08, .1, P.HOLE)); put(g, bx(13, 10, .1, B2), 0, 0, .1);
    const hole = [[-5.9, -3.9], [5.9, -3.9], [5.9, -1.8], [6.4, -1.8], [6.4, 1.1], [5.9, 1.1], [5.9, 3], [3.1, 3], [3.1, 4.9], [-3.1, 4.9], [-3.1, 3], [-5.9, 3], [-5.9, 1.1], [-6.4, 1.1], [-6.4, -1.8], [-5.9, -1.8]];
    g.add(P.holed(P.shape(P.rr(14.8, 11.3, .5)), [hole.slice().reverse()], .9, B1, .08));
    for (const a of [-1, 1]) put(g, bx(2.4, .6, .04, P.HOLE), a * 5.3, 5.1, 1);
    put(g, bx(11.4, .15, .5, P.HOLE), 0, .25, .15); for (let n = 0; n < 8; n++) { put(g, bx(.42, 3.2, .3, P.HOLE), -3.5 + n, -1.5, .16); put(g, bx(.42, .5, .5, GC), -3.5 + n, -3.5, .3); }
    ends('gpi', g, -22.3, 12.8); }
  else ends('hdmiin', hd(), -22.2, 15.4); if (!opt.d4s) ends('hdmiout', hd(), -1.2, 15.4);
  { const g = new T.Group, o = (w, h) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h * .05], [w * .4, -h * .28], [w * .4, -h / 2], [-w * .4, -h / 2], [-w * .4, -h * .28], [-w / 2, -h * .05]]; g.add(rb(8.4, 4.8, .1, .5, P.HOLE)); g.add(P.holed(P.shape(o(7.7, 4)), [o(6.9, 3.2).reverse()], .9, P.CHR, .1)); g.add(k.mesh(new T.ShapeGeometry(P.shape(o(7, 3.3))), P.HOLE)); g.children.at(-1).position.z = .16 * s; put(g, bx(4.2, .9, .7, k.mat('#1b1c1e')), 0, .35, .2); for (let i = 0; i < 5; i++) put(g, bx(.35, .2, .75, P.GOLD), -1.6 + i * .8, .9, .2); g.rotation.z = Math.PI; const q = new T.Group; q.add(g); ends('usb', q, 14.6, 16.8); }
  { const g = new T.Group; const hex = cy(5.9, 2, P.NI, { seg: 6 }); hex.rotation.z = .3; g.add(hex); for (let i = 0; i < 5; i++) put(g, cy(4.2, .35, P.NI, { top: 3.9 }), 0, 0, 2 + i * .7), put(g, cy(3.9, .35, P.NI), 0, 0, 2.35 + i * .7);
    put(g, rg(4.1, 3.2, .7, P.CHR), 0, 0, 5.4); put(g, cy(3.2, .1, P.HOLE), 0, 0, 5.52); put(g, cy(1, .8, P.CHR), 0, 0, 5.5); ends('dc', g, 26, 11.4); }
  }
  /* right end: five gold BNC sockets; on this face x runs from the front to the rear */
  const RF = k.face(root, 'rear', XR * s, 0, 0), G1 = k.mat('#e0b24c', { metalness: .92, roughness: .24 }), G2 = k.mat('#b98a34', { metalness: .92, roughness: .34 }), G3 = k.mat('#c9c1b0', { roughness: .6, metalness: 0 });
  const bnc = () => { const g = new T.Group, lt = (p, m) => { const q = new T.LatheGeometry(p.map(v => new T.Vector2(v[0] * s, v[1] * s)), 40); q.rotateX(Math.PI / 2); const mm = m.clone(); mm.side = T.DoubleSide; g.add(k.mesh(q, mm)); };
    lt([[6.6, 0], [6.6, .5], [6.35, .7], [5.6, .7]], G1); lt([[5.9, .7], [5.9, 1.9], [5.7, 2.1], [4.8, 2.1]], G1); lt([[4.8, 2.1], [4.8, 9.6], [4.95, 9.8], [4.95, 10.3], [4.7, 10.5], [4.3, 10.5], [4.15, 10.2], [4.15, 3]], G1); lt([[4.15, 3], [0, 3]], G2); lt([[2.3, 3], [2.3, 7.6], [1, 7.6]], G3); lt([[.95, 3], [.95, 8.4], [.5, 8.4], [.5, 6.5], [0, 6.5]], G2);
    for (const a of [1, -1]) { const p = cy(.95, 1.3, G1, { seg: 16 }), h = new T.Group; p.rotation.x = a > 0 ? -Math.PI / 2 : Math.PI / 2; h.add(p); put(g, h, 0, a * 4.6, 7.4); } return g; };
  if (opt.d4s) ['HDMI OUTPUT 1', 'NOT PICTURED'].forEach((q, i) => put(RF, P.text(q, 1.25, { color: '#e3c4c4' }), 29.6, 16.2 - i * 2.2, .1));
  (big ? ['sdiin', 'out1', 'out1', 'out2', 'out2', 'genlock'].map((id, i) => [id, -40.4 + 16.5 * i]) : opt.d4s ? [['in1', -15.2], ['in2', -.8], ['in3', 13.6], ['in4', 28.2]] : opt.quad ? [['in1', -29], ['in2', -14.5], ['in3', 0], ['in4', 14.5], ['sdiout', 29]] : [['sdiin', -29], ['out1', -14.5], ['out1', 0], ['out2', 14.5], ['out2', 29]]).forEach(([id, z]) => { const o = bnc(); k.part(id, o, { zoom: 5 }); put(RF, o, -z, big ? 14.5 : 14, .05); });
  /* underside: vent, four screws, four threaded holes, four small feet, blank label */
  const B = k.face(root, 'bottom'), bt = (o, x, z, h = 0) => put(B, o, x, z, h);
  B.updateMatrixWorld(); const sgn = new T.Vector3(1, 0, 0).applyQuaternion(B.quaternion).x < 0 ? -1 : 1, up1 = new T.Vector3(0, 1, 0).applyQuaternion(B.quaternion).z < 0 ? -1 : 1, U = (o, x, z, h = 0) => bt(o, x * sgn, z * up1, h);
  if (opt.noUnder) U(P.text('NOT PICTURED BY THE MAKER', 3.4, { color: '#d9b9b9' }), 0, 0, .1);
  else {
  for (let i = 0; i < 11; i++) { const z = -23.4 + i * 4.85; U(rb(53.2, 3.3, .06, .25, DARK), -6.1, z); const f = new T.Group; f.add(bx(52.6, 1.1, .05, k.mat('#8e0e13', { roughness: .8, metalness: 0 }))); U(f, -6.1, z + 1, .05); }
  for (const [x, z] of [[29.3, -33.6], [-33.1, -33.6], [27.7, 33.2], [-32.7, 33.2]]) { U(cy(3.3, .05, DARK), x, z); const g = new T.Group; g.add(cy(2.3, .6, P.NI, { top: 1.7 })); for (const a of [.4, 1.97]) { const b = bx(2.4, .55, .08, P.HOLE); b.rotation.z = a; put(g, b, 0, 0, .58); } U(g, x, z); }
  for (const [x, z] of [[15, -28.2], [-26.9, -28.2], [13.9, 29.4], [-26.5, 29.4]]) { U(cy(1.45, .06, P.HOLE), x, z); U(rg(1.6, 1.25, .1, P.NI), x, z); }
  for (const [x, z] of [[52, -28.3], [-54, -28.3], [52.4, 29.8], [-52.9, 29.8]]) U(rb(6.2, 3.7, .7, 1.8, RED, .5), x, z);
  U(rb(10.6, 23.6, .08, 1.2, k.mat('#d9dadb', { roughness: .6, metalness: 0 })), -39.3, 15.9);
  }
  P.backlight(root);
}
