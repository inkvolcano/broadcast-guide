/* 3D model of the Lumens VS-KB30. Millimetres; x = right, y = up from the bottom plate, front towards +z.
   Outline and layout measured in the top drawing (page 7), heights in the rear drawing (page 6), finish from the cover photo. Scaled to 278 mm wide. */
function LumensKB30(k) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, all = new T.Group; k.scene.add(all); all.position.y = -13 * s;
  const M = (c, r, m = 0) => k.mat(c, { roughness: r, metalness: m }), SILVER = M('#8d8e91', .42, .55), RING = M('#7d7e82', .34, .6), RTOP = M('#3a3b40', .5, .3), PAN = P.dark('#0c0d0f', .75), BLK = P.dark('#0c0d0e', .6), DK = P.dark('#17181a', .55), KN = P.dark('#141416', .6), GREY = P.dark('#292a2e', .45), HOLE = P.HOLE, KEY = k.mat('#f1f2f3', { roughness: .45, emissive: '#c9ccd0', emissiveIntensity: .28 }), INK = '#e6e8ea', W = P.ink('#d6d9dc'), TX = '#1b1c1e';
  for (const m of [SILVER, RING, RTOP, BLK, DK, KN, PAN]) m.side = T.DoubleSide;
  /* position in the enlarged top drawing to millimetres */
  const X = a => a * .0976 - 146.03, Y = a => 73.98 - a * .0976, L = a => a * .0976;
  const lathe = (p, m, g, n = 96) => { const o = k.mesh(new T.LatheGeometry(p.map(([r, y]) => new T.Vector2(r * s, y * s)), n), m); g.add(o); return o; };

  /* body: rings between the outer outline (t = 0) and the edge of the black panel (t = 1) */
  const mix = (a, b, t) => a + (b - a) * t, arc = (cx, cyy, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const q = (a + (b - a) * i / n) * Math.PI / 180; return [cx + Math.cos(q) * r, cyy + Math.sin(q) * r]; });
  const outline = t => { const l = mix(70, 125, t), up = mix(84, 140, t), r = mix(92, 36, t), R = mix(1030, 974, t), cx = mix(2918 - 1030, 2863 - 974, t), x1 = 2625, h = 759 - up, A = Math.asin(Math.min(1, (h - mix(36, 12, t)) / R)) * 180 / Math.PI, o = [];
    o.push(...arc(l + r, up + r, r, 180, 270, 10)); const e = arc(cx, 759, R, -A, A, 48), q = (a, b, c) => Array.from({ length: 9 }, (_, i) => { const u = i / 9, v = 1 - u; return [v * v * a[0] + 2 * u * v * b[0] + u * u * c[0], v * v * a[1] + 2 * u * v * b[1] + u * u * c[1]]; }); const c1 = [mix(2672, 2640, t), up], c2 = [c1[0], 1518 - up];
    o.push(...q([x1, up], c1, e[0]), ...e, ...q(e[48], c2, [x1, 1518 - up]).slice(1), [x1, 1518 - up], ...arc(l + r, 1518 - up - r, r, 90, 180, 10)); return o.map(([a, b]) => [X(a), -Y(b)]); };
  { const v = [], ix = [], rings = [[1.5, .55], [1.5, .5], [2.2, .5], [4, 0], [4, 0], [19.9, 0], [19.9, 0], [25.1, 1]].map(([y, t]) => outline(t).map(([x, z]) => [x, y, z])), n = rings[0].length;
    for (let j = 0; j < rings.length - 1; j++) { const b0 = v.length / 3; for (const r of [rings[j], rings[j + 1]]) for (const p of r) v.push(...p.map(P.u)); for (let i = 0; i < n; i++) { const a = b0 + i, b = b0 + (i + 1) % n; ix.push(a, a + n, b, b, a + n, b + n); } }
    const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); all.add(k.mesh(g, SILVER)); }
  const top = k.face(all, 'top', 0, 25 * s, 0), panel = outline(1).map(([x, z]) => [x, -z]).reverse(), base = outline(.6).map(([x, z]) => [x, -z]).reverse();
  top.add(pl(panel, .25, PAN)); { const b = k.face(all, 'top', 0, 0, 0); b.add(pl(base, 1.7, M('#7b7e82', .6))); }
  const on = (o, x, y, z = .25) => put(top, o, X(x), Y(y), z), part = (id, o, x, y, q = {}) => { k.part(id, o, { zoom: 6, ...q }); return on(o, x, y); }, tx = (t, x, y, h = 2, a = 'center', c = INK) => on(P.text(t, h, { color: c, align: a }), x, y, .3);
  /* printed line of width w through points of the drawing, corners rounded by r */
  const line = (pts, w = .45, r = 0, shut) => { const q = pts.map(([a, b]) => [X(a), Y(b)]), n = q.length, o = []; for (let i = 0; i < n; i++) { if (!r || (!shut && (!i || i == n - 1))) { o.push(q[i]); continue; } const c = q[i], a = q[(i + n - 1) % n], b = q[(i + 1) % n], f = p => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + (p[0] - c[0]) * r / d, c[1] + (p[1] - c[1]) * r / d]; }, A = f(a), B = f(b); for (let j = 0; j <= 6; j++) { const t = j / 6, v = 1 - t; o.push([v * v * A[0] + 2 * v * t * c[0] + t * t * B[0], v * v * A[1] + 2 * v * t * c[1] + t * t * B[1]]); } } if (shut) o.push(o[0]);
    const v = [], ix = []; o.forEach((p, i) => { const a = o[i - 1] || (shut ? o[o.length - 2] : p), b = o[i + 1] || (shut ? o[1] : p), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * w / 2, ny = (b[0] - a[0]) / d * w / 2; v.push(...[p[0] + nx, p[1] + ny, .29, p[0] - nx, p[1] - ny, .29].map(P.u)); if (i) { const e = i * 2; ix.push(e - 2, e - 1, e, e - 1, e + 1, e); } });
    const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); top.add(P.flat(k.mesh(g, W))); };

  /* print */
  line([[1002, 465], [690, 465], [690, 625], [1365, 625], [1365, 465], [1055, 465]], .45, 2.4); tx('IP', 1028, 465, 2.1);
  line([[838, 982], [690, 982], [690, 658], [1190, 658], [1190, 982], [1043, 982]], .45, 2.4); tx('ASSIGN KEY', 940, 984, 2.2);
  line([[1413, 649], [2036, 649], [2036, 985], [2181, 985], [2181, 1310], [1413, 1310]], .45, 2.2, 1);
  line([[1470, 465], [1645, 465]]); line([[1807, 465], [1982, 465]]); tx('POSITION', 1724, 465, 2.1);
  line([[1520, 216], [1520, 158], [2084, 158], [2084, 184]]); line([[1776, 158], [1776, 184]]); tx('SELECT', 1828, 180, 1.9, 'left'); tx('VALUE', 2138, 180, 1.9, 'left'); tx('P/T SPEED', 1776, 389, 2.1); tx('ZOOM SPEED', 2084, 389, 2.1);
  line([[368, 586], [401, 586], [401, 892], [368, 892]], .55); line([[401, 734], [434, 734]], .55); line([[434, 1129], [401, 1129], [401, 1272], [434, 1272]], .55); line([[368, 1200], [401, 1200]], .55);
  tx('IRIS/SHUTTER', 264, 389, 2); tx('R', 264, 696, 2); tx('B', 264, 1003, 2); tx('FOCUS', 264, 1086, 2); tx('NEAR', 212, 1314, 2); tx('FAR', 324, 1314, 2);
  for (const y of [417, 724, 1030]) on(P.flat(rb(14.2, 2.1, .05, 1, W)), 264, y); for (const x of [1637, 1945]) on(P.flat(rb(2.1, 14.2, .05, 1, W)), x, 278);
  for (const y of [197, 652, 1046]) tx('AUTO', 484, y, 1.9, 'left');
  { const a = -30 * Math.PI / 180, r = (t, x, y, h, w) => { const o = P.text(t, h, { color: INK, w }); o.rotation.z = a; on(o, x, y, .3); }; r('T', 850, 1168, 3.6, 700); r('ZOOM', 972, 1246, 2.6); r('W', 1108, 1316, 3.6, 700); }

  /* lights beside the buttons */
  const LED = {}; for (const [id, y] of [['exp', 197], ['lock', 467], ['wb', 652], ['af', 1046]]) { const m = P.ink('#5a5c60'); LED[id] = m; on(P.flat(bx(1.9, 1.9, .06, m)), 465, y); }

  /* white buttons */
  const box = (w, h, t, th) => { const g = new T.Group; put(g, rb(w + .5, h + .5, .12, 2, BLK), 0, 0, 0); g.add(rb(w, h, 2.1, 1.9, KEY, .55)); if (t) put(g, P.text(t, th, { color: TX, w: 700 }), 0, 0, 2.13); return g; }, round = (r, t, th, m = KEY) => { const g = new T.Group; g.add(cy(r + .3, .12, BLK)); g.add(cy(r, 1.5, m)); const d = lathe([[r, 0], [r * .97, .35], [r * .85, .6], [r * .5, .8], [0, .86]], m, g, 48); d.rotation.x = Math.PI / 2; d.position.z = 1.5 * s; m.side = T.DoubleSide; if (t) put(g, P.text(t, th, { color: TX, w: 700 }), 0, 0, 2.42); return g; };
  const Q = { press: .05, zoom: 5 };
  for (const [id, t, y] of [['exposure', 'EXPOSURE', 278], ['lock', 'LOCK', 550], ['wb', 'WB', 734], ['onepushwb', 'ONE PUSH\nWB', 897], ['autofocus', 'AUTO\nMANUAL', 1128], ['onepushaf', 'ONE PUSH\nAF', 1272]]) part(id, box(15.6, 10.5, t, 1.7), 526, y, Q);
  for (const [id, t, x] of [['search', 'SEARCH', 941], ['inquiry', 'INQUIRY', 1115], ['add', 'ADD', 1289]]) part(id, round(5.7, t, 1.55), x, 550, Q);
  { const g = round(5.7, 'BACK\nSPACE', 1.55); g.children[g.children.length - 1].position.y = -.7 * s; const a = P.flat(bx(3.4, .3, .04, P.ink(TX))); put(g, a, .3, 2.7, 2.35); put(g, P.flat(bx(.3, 2, .04, P.ink(TX))), -1.7, 2.7, 2.35); put(g, P.flat(pl([[-1.5, 0], [-.1, .8], [-.1, -.8]], .04, P.ink(TX))), 0, 2.7, 2.35); part('backspace', g, 766, 550, Q); }
  for (let i = 0; i < 6; i++) part('fkeys', round(5.7, 'F' + (i + 1), 2.9), [766, 941, 1115][i % 3], i < 3 ? 734 : 897, Q);
  part('menu', round(5.7, 'MENU', 1.8), 1289, 734, Q); part('blc', round(5.7, 'BLC', 1.8), 1289, 897, Q); part('setup', round(4.8, 'SETUP', 1.6), 1520, 278, Q);
  for (const [id, t, x] of [['reset', 'RESET', 1520], ['preset', 'PRESET', 1725], ['call', 'CALL', 1930]]) part(id, round(5.7, t, 1.7), x, 550, Q);
  const SUB = { 7: 'PQRS', 8: 'TUV', 9: 'WXYZ', 4: 'GHI', 5: 'JKL', 6: 'MNO', 1: '', 2: 'ABC', 3: 'DEF', 0: '.' };
  '789456123'.split('').concat('MON', '0', 'CAM').forEach((t, i) => { const g = box(15.6, 11.5), z = 2.13, wide = t.length > 1; put(g, P.text(t, wide ? 3.6 : 4.8, { color: TX, w: 700 }), 0, wide ? 0 : .3, z); if (SUB[t]) put(g, P.text(SUB[t], 1.5, { color: TX, w: 700 }), t == '0' ? 2.6 : 3.8, -3.2, z); if (t == '1') for (const [x, y, w, h] of [[3.2, -3.9, 4, .35], [1.35, -3.4, .35, 1.2], [5.05, -3.4, .35, 1.2]]) put(g, P.flat(bx(w, h, .04, P.ink(TX))), x, y, z); part(t == 'MON' ? 'mon' : t == 'CAM' ? 'cam' : 'keypad', g, 1520 + i % 3 * 205, 735 + Math.floor(i / 3) * 163.700, Q); });
  const LIT = {}; for (const [id, t, y] of [['seta', 'A', 1062], ['setb', 'B', 1226]]) { const m = KEY.clone(); LIT[t] = m; part(id, round(4.8, t, 3.4, m), 2104, y, Q); }

  /* rotary controls */
  const knob = t => { const g = new T.Group; g.add(cy(7, 5, KN)); put(g, rg(7.05, 6.5, .5, BLK), 0, 0, 4.7); put(g, cy(6.75, 10.2, KN), 0, 0, 5); for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r = bx(.36, .36, 8.8, KN); r.rotation.z = a; put(g, r, Math.cos(a) * 6.78, Math.sin(a) * 6.78, 10); } put(g, cy(6.75, .5, KN, { top: 6.3 }), 0, 0, 15.1); if (t) put(g, P.text(t, 1.9, { color: INK }), 0, 0, 15.68); return g; };
  for (const [id, x, y, t] of [['iris', 264, 278], ['red', 264, 585], ['blue', 264, 892], ['focus', 264, 1199], ['ptspeed', 1776, 278, 'L/R\nDIRECTION'], ['zoomspeed', 2084, 278, 'U/D\nDIRECTION']]) { on(P.flat(rg(9, 8.2, .05, W)), x, y); part(id, knob(t), x, y, { zoom: 5.5, ...(t ? { press: .05 } : { turn: 1 }) }); }

  /* screen */
  { const g = new T.Group, w = 57.6, h = 15.2; g.add(P.flat(rb(w, h, .06, .6, P.ink('#07080c')))); const q = k.screen(w * s, h * s, 1200, (c, W0, H, S) => { c.fillStyle = '#0b0b0c'; c.fillRect(0, 0, W0, H); const L4 = S.lcd || ['CAM: 1  VISCA', '>Title: MAIN CAM|OK', '192.168.0.100|+', '']; c.fillStyle = '#e4e4e4'; c.font = '600 66px "Barlow Semi Condensed",Arial,sans-serif'; c.textBaseline = 'middle'; L4.forEach((t, i) => { const [a, b] = t.split('|'), y = H * (i + .5) / 4 + 3; c.textAlign = 'left'; c.fillText(a, 60, y); if (b) { c.textAlign = 'right'; c.fillText(b, W0 - 90, y); } }); }); put(g, q, 0, 0, .08); part('lcd', g, 1028, 279, { zoom: 5 }); }

  /* zoom rocker */
  const rock = new T.Group; { const g = new T.Group; g.rotation.z = -30 * Math.PI / 180; g.add(rb(44.6, 12.4, .1, .4, HOLE)); const p = [[-21.4, -1], [21.4, -1], [21.4, .6], [17.2, 6.4], [12.8, 6.7]]; for (let i = 1; i < 24; i++) { const x = 12.8 - i / 24 * 25.6; p.push([x, 3.3 + 3.4 * (x / 12.8) ** 2]); } p.push([-12.8, 6.7], [-17.2, 6.4], [-21.4, .6]); const b = pl(p, 11.1, GREY, .3); b.rotation.x = Math.PI / 2; b.position.y = 5.55 * s; rock.add(b); g.add(rock); k.part('zoom', g, { zoom: 6 }); on(g, 1024, 1158); }

  /* joystick */
  const JX = X(2447), jb = new T.Group, stick = new T.Group; jb.position.set(JX * s, 0, 0); all.add(jb);
  lathe([[32.2, 25.1], [32.2, 30]], DK, jb); lathe([[32.2, 30], [28.3, 36.6]], RING, jb); lathe([[28.3, 36.6], [27.9, 36.8]], RING, jb); lathe([[27.9, 36.8], [21.1, 36.8]], RTOP, jb); lathe([[21.1, 36.8], [20.7, 36.6]], M('#a9abb0', .3, .7), jb); lathe([[20.7, 36.6], [20.7, 31.5]], BLK, jb);
  { const p = [[20.7, 32]]; for (let i = 0; i <= 60; i++) { const r = 20.5 - i / 60 * 16.4; p.push([r, 33 + (20.5 - r) * .16 + Math.cos(i / 60 * Math.PI * 10) * 1.1]); } p.push([2.6, 37.500]); lathe(p, BLK, jb); }
  stick.position.y = 33 * s; jb.add(stick); const st = new T.Group; st.position.y = -33 * s; stick.add(st);
  { const g = new T.Group; g.add((() => { const q = new T.Group; lathe([[2.5, 34], [2.5, 45.5]], M('#74767a', .3, .8), q); return q; })()); for (const p of [[[0, 45.5], [6.2, 45.5], [6.6, 46], [8, 53.6], [12, 54.2]], [[12, 54.2], [14.8, 56], [16.6, 59], [16.9, 60.4]], [[16.9, 60.4], [17.3, 60.9]], [[17, 61], [16.1, 79]], [[16.4, 79], [16.2, 81.5], [15, 88.2]], [[15, 88.2], [14.2, 88.9], [11.7, 89.2]], [[11.7, 89.2], [11.4, 94.8]], [[11.4, 94.8], [9.8, 96.5]], [[9.8, 96.5], [5.4, 96.5]]]) lathe(p, KN, g); for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, r = bx(.5, 18, .7, KN); r.position.set(Math.sin(a) * 16.6 * s, 70 * s, Math.cos(a) * 16.6 * s); r.rotation.order = 'YXZ'; r.rotation.y = a; r.rotation.x = -.05; g.add(r); } k.part('joystick', g, { zoom: 9 }); st.add(g);
    const b = k.face(st, 'top', 0, 96.3 * s, 0), q = new T.Group; q.add(cy(5.2, 1.1, BLK)); put(q, cy(4.4, 1.9, KN, { top: 4 }), 0, 0, 1.1); k.part('joybutton', q, { press: .05, zoom: 6 }); b.add(q); }
  k.part('joystick', jb.children[1], { zoom: 9 });

  /* rear. x from left to right seen from behind, y up from the bottom plate, both measured in the rear drawing */
  const B = k.face(all, 'right', 0, 0, -65.8 * s), rx = a => (a - 970.5) * .1495, ry = a => (713 - a) * .1495, rp = (id, o, x, y) => { k.part(id, o, { zoom: 4.6 }); return put(B, o, rx(x), ry(y), .05); };
  { const g = new T.Group; g.add(cy(7.1, .9, P.NI, { top: 6 })); put(g, rg(5.6, 4.4, .4, BLK), 0, 0, .9); put(g, cy(4.3, 2.1, BLK, { top: 4 }), 0, 0, .9); rp('power', g, 331, 633); }
  { const g = new T.Group; g.add(rb(10.8, 11.7, .5, .5, BLK)); put(g, rg(4, 2.9, .6, DK), 0, 0, .4); put(g, cy(2.9, .1, HOLE), 0, 0, .46); put(g, cy(1, .5, P.NI), 0, 0, .46); rp('dc', g, 432, 635); }
  { const g = new T.Group; g.add(cy(.85, .06, HOLE)); rp('firmware', g, 497, 622); } { const g = new T.Group; g.add(rb(7.6, 3, .06, .7, HOLE)); rp('slot', g, 679, 633); }
  { const g = new T.Group, GR = M('#3d9a55', .5); g.add(rb(33.2, 7.5, .3, .2, GR)); for (let i = 0; i < 9; i++) { const x = (i - 4) * 3.5; put(g, rb(2.9, 5.6, .1, .2, HOLE), x, .4, .3); put(g, bx(.8, .8, .5, P.GOLD), x, .9, .3); put(g, bx(1.3, .8, .1, HOLE), x, -3, .3); } rp('tally', g, 1028, 622); }
  put(B, rb(64, 13.3, .08, .2, BLK), rx(1360.5), ry(641.5), .02);
  for (const [id, x] of [['rs232', 1202.5], ['ip', 1308.5], ['rs422b', 1412.5], ['rs422a', 1519]]) { const g = new T.Group; g.add(rb(13.4, 11.4, .3, .3, P.dark('#26282b', .5))); put(g, pl([[-6, 5.1], [6, 5.1], [6, -1.9], [3.2, -1.9], [3.2, -3.4], [1.9, -3.4], [1.9, -4.9], [-1.9, -4.9], [-1.9, -3.4], [-3.2, -3.4], [-3.2, -1.9], [-6, -1.9]].reverse(), .08, HOLE), 0, 0, .3); for (let i = 0; i < 8; i++) put(g, bx(.5, 2.6, .1, P.GOLD), (i - 3.5) * 1.02, 3.5, .37); rp(id, g, x, 641.5); }
  { const g = new T.Group; g.add(rb(14.2, 6.8, .1, .4, HOLE)); put(g, P.fr(13.6, 6.2, .9, .45, .4, P.NI), 0, 0, .05); put(g, bx(11.4, 2, .7, M('#e9ebeb', .5)), 0, -1, .1); for (let i = 0; i < 4; i++) put(g, bx(1.1, .25, .6, P.GOLD), (i - 1.5) * 2.5, .15, .12); rp('usb', g, 1641.5, 625); }
  /* no colour source for these sides: plain gray, openings darker, with a tag on the model */
  const NG = { a: k.mat('#7b7e82', { roughness: .6, metalness: 0 }), b: k.mat('#94979b', { roughness: .6, metalness: 0 }), d: k.mat('#bfc2c5', { roughness: .55, metalness: 0 }), c: k.mat('#3f4246', { roughness: .8, metalness: 0 }) }; for (const i in NG) NG[i].side = T.DoubleSide;
  const plain = (g, base) => g.traverse(o => { const m = o.material; if (!m || m.map) return; const c = m.color, v = Math.max(c.r, c.g, c.b); o.material = base.includes(m) ? NG.a : v < .03 ? NG.c : m.metalness > .3 || v > .6 ? NG.d : NG.b; }), tag = (g, w, h, x, y, z) => { const q = new T.Group; q.add(rb(w, h, .4, 1, k.mat('#eceeed', { roughness: .6 }), .1)); put(q, P.text('Colours not confirmed', h * .42, { color: '#17191b' }), 0, 0, .46); put(g, q, x, y, z); };
  { const w = pl([[-131, 4.1], [109.5, 4.1], [109.5, 19.8], [-131, 19.8]].reverse(), .06, NG.a); put(B, w, 0, 0, -.02); plain(B, [NG.a]); tag(B, 28.5, 4, rx(811), ry(633), .05); }
  /* the feet and screws whose outline shows in the rear drawing */
  for (const [x, d] of [[318.500, 1], [1682.500, 1]]) { const f = k.mesh(new T.CylinderGeometry(5.7 * s, 5 * s, 3.7 * s, 40), NG.c); f.position.set(-rx(x) * s, -1.85 * s, -52 * s); all.add(f); } for (const x of [232, 1840.5]) { const f = k.mesh(new T.CylinderGeometry(2.6 * s, 2.3 * s, 2 * s, 32), NG.b); f.position.set(-rx(x) * s, -1 * s, -58 * s); all.add(f); }

  k.screens.push(S => { const l = S.leds || {}; for (const i in LED) LED[i].color.copy(P.C(l[i] ? '#f4f4f4' : '#5a5c60')); for (const t of ['A', 'B']) LIT[t].emissiveIntensity = S.set && S.set != t ? .02 : .4; const j = S.joy || [0, 0]; stick.rotation.z = -j[0] * .3; stick.rotation.x = -j[1] * .3; rock.rotation.y = (S.rock || 0) * .1; });
  P.finish(all);
}
