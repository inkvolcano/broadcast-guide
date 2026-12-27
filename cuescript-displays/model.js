/* 3D models of the CueScript CSTD time display and CSCN CueNumber. Millimetres. Uses csmOutline of ../cuescript-csm/model.js and dots.js.
   Outer sizes: CSTD manual p. 1 and CSCN manual p. 1. Everything else is measured in the maker's product photos with tools/fit.py (errors of 1 to 4 image pixels).
   No photo shows the rear of the CSTD. The photo of the CSCN shows an early unit of 2015 without the tally socket. y below = down from the top edge. */
function dotSet(k, P, s, g, list) { const T = k.T, n = list.length, r = new T.CylinderGeometry(1, 1, 1, 20); r.rotateX(Math.PI / 2); const im = new T.InstancedMesh(r, new T.MeshBasicMaterial({ color: '#fff' }), n), m = new T.Matrix4, off = P.C('#33383a'), CC = { g: P.C('#1fe08d'), r: P.C('#ff3026'), a: P.C('#ffb020') };
  list.forEach((d, i) => { m.makeScale(d.r * s, d.r * s, .4 * s); m.setPosition(d.x * s, d.y * s, d.z * s); im.setMatrixAt(i, m); im.setColorAt(i, off); }); im.userData.ink = true; g.add(im);
  return f => { list.forEach((d, i) => { const c = f(d); im.setColorAt(i, c ? CC[c] : off); }); im.instanceColor.needsUpdate = true; }; }
const matrix = (n, x, y, px, py, r, z) => { const o = []; for (let q = 0; q < 7; q++) for (let c = 0; c < 5; c++) o.push({ n, c, q, r, z, x: x + (c - 2) * px, y: y - (q - 3) * py }); return o; };
function CSTD(k) {
  const T = k.T, s = .022, P = HDParts(k, s), { cy, rg, bx, rb, put, pl, HOLE } = P, W = 388, H = 108, D = 28.5, sag = 18.7, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#212325', .55), INK = '#eceeed', WI = P.ink(INK), BLK = P.dark('#07090a', .4), O = csmOutline(W, H, sag, 0, 7, 9).P.map(([x, y]) => [-x, -y]), Y = y => H / 2 - y, f = k.face(all, 'left', 0, 0, D / 2 * s);
  put(f, P.holed(P.shape(O), [P.rr(310, 71, 3, -32.5, Y(44.5)).reverse(), P.rr(48.6, 32.4, 2, 158.8, Y(63.5)).reverse()], 4, BODY, .8), 0, 0, -4); put(f, pl(O, D - 4.2, BODY, .8), 0, 0, -D);
  const g = new T.Group; put(f, g, 0, 0, -4); put(g, bx(312, 73, .2, BLK), -32.5, Y(44.5)); put(g, bx(50, 34, .2, BLK), 158.8, Y(63.5));
  const X = [-160, -110, -54, -4, 52, 101], L = []; X.forEach((x, i) => { put(g, rb(40, 57, 1.4, .8, P.dark('#111416', .6), .2), x, Y(44), .2); L.push(...matrix(i, x, Y(44), 7.75, 7.8, 2.75, 1.8)); }); [147.4, 172.6].forEach((x, i) => { put(g, rb(24.4, 32, 1.2, .5, P.dark('#111416', .6), .2), x, Y(63.4), .2); L.push(...matrix(6 + i, x, Y(63.4), 4.45, 4.62, 1.7, 1.6)); }); for (const x of [-82, 24]) for (const y of [34, 52]) L.push({ n: 'c', r: 2.1, z: 1.6, x, y: Y(y) });
  const set = dotSet(k, P, s, g, L), t0 = [...'12405797']; k.part('disp', g, { zoom: 10, at: [-32.5 * s, Y(44.5) * s, 2 * s] });
  { const q = new T.Group; put(q, P.flat(bx(.1, .1, .1, BLK))); put(f, q, 160, Y(63.4), -2.2); q.add(new T.Mesh(new T.PlaneGeometry(47 * s, 31 * s), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))); k.part('small', q, { zoom: 5 }); }
  k.screens.push(S => { const t = S.txt || t0, c = S.cols || 'gggggggg'; set(d => d.n == 'c' ? (S.colon === false ? '' : c[1] == 'r' && c[2] == 'r' ? 'r' : c[1] == 'a' ? 'a' : 'g') : DOTS(t[d.n], d.c, d.q) ? c[d.n] : ''); });
  put(f, P.text('CueScript', 16, { color: INK, w: 600 }), 0, Y(93), .1);
  /* side with the buttons */
  const r = k.face(all, 'rear', W / 2 * s, 0, 0), zz = z => z - D / 2, tx = (t, z, y, h) => put(r, P.text(t, h, { color: INK, w: 500 }), zz(z), Y(y), .1), LED = {};
  for (const [id, y] of [['mode', 25.2], ['set', 35.2], ['up', 45.5], ['down', 55.8]]) { const b = new T.Group, c = cy(1.9, 2.4, P.dark('#0d0f10', .4), { top: 1.7 }); b.add(rg(2.5, 1.95, .2, HOLE)); b.add(c); put(r, b, zz(22.4), Y(y)); k.part(id, b, { zoom: 3 }); LED[id] = c; }
  k.screens.push(S => { for (const i in LED) LED[i].position.z = (S.key == i ? -1.2 : 0) * s; });
  tx('CueScript', 14.6, 9.6, 3.2); tx('www.cuescript.tv', 14.6, 14.6, 1.7); tx('12/24hr', 12.6, 25.3, 2.5); tx('Set', 14, 35.3, 2.5); tx('Brightness', 14.6, 50.4, 2.5); tx('Model# CST-2.0', 14.8, 79, 2.1); for (const [y, a] of [[45.4, 0], [55.6, Math.PI]]) { const o = P.flat(pl([[-.4, -1.2], [.4, -1.2], [.4, 0], [1.1, 0], [0, 1.3], [-1.1, 0], [-.4, 0]], .05, WI)); o.rotation.z = a; put(r, o, zz(15.4), Y(y), .08); }
  /* mounting arms, 154 mm long, towards the monitor */
  for (const e of [1, -1]) { const a = new T.Group, m = k.mat('#7d858a', { metalness: .6, roughness: .4 }); put(a, bx(10, 7, 153, m), 0, 0, -153 / 2 + 76.5); a.children[0].position.z = -76.5 * s; for (const z of [79.5, 89.5, 113.5, 122.5, 130.5, 139.5]) { const h = new T.Group; h.rotation.x = -Math.PI / 2; h.add(rg(2.6, 1.9, .08, P.NI)); h.add(cy(1.9, .1, HOLE)); put(a, h, 0, 3.5, -z); } put(all, a, e * 113, Y(31.5), -D / 2); k.part('arm', a, { zoom: 7, at: [0, 3.6 * s, -110 * s], n: [0, .6, -.8] }); }
  { const b = k.face(all, 'right', 0, 0, -D / 2 * s), q = new T.Group; q.add(new T.Mesh(new T.PlaneGeometry(200 * s, 70 * s), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))); put(b, q, 0, 0, .1); k.part('rear', q, { zoom: 9 }); }
  P.backlight(k.scene); P.finish(all);
}
function CSCN(k) {
  const T = k.T, s = .05, P = HDParts(k, s), { cy, rg, bx, rb, put, pl, HOLE } = P, W = 109, H = 86, D = 30, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#232527', .55), INK = '#eceeed', WI = P.ink(INK), BLK = P.dark('#07090a', .4), O = csmOutline(W, H, 5.5, 0, 8, 9).P.map(([x, y]) => [-x, -y]), Y = y => H / 2 - y, f = k.face(all, 'left', 0, 0, D / 2 * s), hw = 53, y0 = 3.4, y1 = 78.6, bcy = Y((y0 + y1) / 2), bh = y1 - y0;
  put(f, P.holed(P.shape(O), [P.rr(91, 58.5, 1.5, 0, Y(38.7)).reverse()], 2.8, BODY, .7), 0, 0, -2.8); put(f, rb(hw * 2, bh, D - 3.4, 2, BODY, .4), 0, bcy, -D); const back = put;
  const g = new T.Group; put(f, g, 0, 0, -3.3); put(g, bx(93, 60, .2, BLK), 0, Y(38.7)); const L = []; [-22.6, 22.6].forEach((x, i) => { put(g, rb(40, 56, 1, .6, P.dark('#111416', .6), .2), x, Y(38.4), .2); L.push(...matrix(i, x, Y(38.4), 7.85, 7.75, 2.75, 1.4)); });
  const set = dotSet(k, P, s, g, L); k.part('disp', g, { zoom: 6, at: [0, Y(38.7) * s, 2 * s] }); k.screens.push(S => { const t = S.txt || ['1', 'A'], c = S.cols || 'gg'; set(d => DOTS(t[d.n], d.c, d.q) ? c[d.n] : ''); });
  put(f, P.text('CueScript', 9.8, { color: INK, w: 600 }), 0, Y(76.6), .1);
  const hs = (side, x, y, z, pts) => { const q = k.face(all, side, x * s, y * s, z * s), im = new T.InstancedMesh(new T.CylinderGeometry(.75 * s, .75 * s, .08 * s, 12), HOLE, pts.length), m = new T.Matrix4; m.makeRotationX(Math.PI / 2); pts.forEach(([a, b], i) => { m.setPosition(a * s, b * s, .03 * s); im.setMatrixAt(i, m); }); q.add(im); };
  const sp = [], tp = []; for (let c = 0; c < 3; c++) { for (let i = 0; i < 14; i++) sp.push([(c - 1) * 5 + 3, Y(12.4 + i * 4.23 + (c == 1 ? 1 : 0))]); for (let i = 0; i < 17; i++) tp.push([-42 + i * 5.25 + (c == 1 ? 2.6 : 0) - 1.3, (c - 1) * 5 + 2]); }
  hs('rear', hw, 0, 0, sp); hs('front', -hw, 0, 0, sp.map(([a, b]) => [-a, b])); hs('top', 0, Y(y0), 0, tp);
  /* rear. Local x runs to the left of the front */
  const b = k.face(all, 'right', 0, 0, -D / 2 * s), tx = (t, x, y, h) => put(b, P.text(t, h, { color: INK, w: 500 }), -x, Y(y), .1), LED = {};
  for (const [id, x] of [['left', 16.9], ['select', 0], ['right', -16.9]]) { const q = new T.Group, c = cy(1.8, 2.2, P.dark('#0d0f10', .4), { top: 1.6 }); q.add(rg(2.4, 1.85, .2, HOLE)); q.add(c); put(b, q, -x, Y(9.8)); k.part(id, q, { zoom: 3 }); LED[id] = c; }
  k.screens.push(S => { for (const i in LED) LED[i].position.z = (S.key == i ? -1.1 : 0) * s; }); tx('Select', 0, 16.4, 3); for (const [x, a] of [[16.8, Math.PI / 2], [-17.2, -Math.PI / 2]]) { const o = P.flat(pl([[-.4, -1.3], [.4, -1.3], [.4, 0], [1.2, 0], [0, 1.4], [-1.2, 0], [-.4, 0]], .05, WI)); o.rotation.z = a; put(b, o, -x, Y(16.4), .08); }
  tx('CueScript', -1.6, 26.2, 11); tx('A WAY WITH WORDS...', 2, 35, 3.2); tx('www.cuescript.tv', 2, 39.6, 2.8); tx('UK +44 (0) 20 3757 8880', -25.4, 49.1, 3); tx('US  203-763-4030', 33, 49.3, 3); tx('Input', 0, 58.4, 3.2);
  put(b, rb(45, 13, .15, .4, P.dark('#0f1112', .35), .05), -30.5, Y(59.8), 0);
  { const q = new T.Group; q.add(P.holed(P.shape(P.rr(12, 13, .8)), [P.rr(9, 9.4, .6).reverse()], .8, P.CHR, .15)); q.add(bx(9.2, 9.6, .1, HOLE)); put(q, rb(5.6, 4.6, .7, .4, P.dark('#dfded8', .5), .2)); put(b, q, 0, Y(68), .1); k.part('usb', q, { zoom: 3.5 }); }
  for (const x of [-49.8, 49.8]) for (const y of [8.8, 71.2]) { const q = new T.Group; q.add(cy(2.6, .35, P.dark('#33383b', .4))); for (const [a, c] of [[.6, 3.2], [3.2, .6]]) put(q, bx(a, c, .1, HOLE), 0, 0, .36); put(b, q, x, Y(y)); }
  { const q = new T.Group; q.add(new T.Mesh(new T.PlaneGeometry(30 * s, 14 * s), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))); put(b, q, 28, Y(64), .3); k.part('tally', q, { zoom: 5 }); }
  for (const x of [26, -26]) { const q = k.face(all, 'bottom', x * s, Y(y1) * s, 0), h = new T.Group; h.add(cy(3, 2, P.NI)); put(h, cy(7, 5, P.dark('#141618', .5), { seg: 36 }), 0, 0, 2); put(q, h, 0, 0); k.part('foot', h, { zoom: 5, n: [0, -.9, .4], at: [0, -7 * s, 4.5 * s] }); }
  P.backlight(k.scene); P.finish(all);
}
