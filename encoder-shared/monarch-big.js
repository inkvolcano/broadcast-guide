/* Case of the Matrox Monarch HDX and Monarch LCS. Millimetres, 0.07 units per mm. Case 216 wide x 35.6 high x 142 deep, feet 1.8 more (HDX guide, pages 66 and 67).
   Places on front and rear measured in the drawings on page 6 of both guides; top, side holes and screws in the drawings on pages 66 and 67; colours from photos of the unit. */
function MonarchBig(k, lcs) {
  const T = k.T, s = .07, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, W = 216, D = 142, H = 35.6, root = new T.Group; k.scene.add(root);
  const AL = k.mat('#a2a4a6', { metalness: .5, roughness: .5 }), AL2 = k.mat('#b9bbbd', { metalness: .45, roughness: .52 }), DK = P.dark('#0c0c0e', .5), BT = P.dark('#101113', .55), HOLE = P.HOLE, INK = '#26272a', M = P.ink(INK), PIT = new T.MeshBasicMaterial({ color: P.C('#0a0b0c') }), G = () => new T.Group;
  const fx = lcs ? x => (x - 1025.5) * .2136 : x => (x - 1006) * .1115, fy = lcs ? y => (447 - y) * .2136 : y => (299 - y) * .1115, rx = lcs ? x => (x - 1017) * .2147 : x => (x - 996) * .1115, ry = lcs ? y => (830.8 - y) * .2147 : y => (329 - y) * .1115;
  const part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o };
  const COL = { g: '#43e05a', b: '#3d8bff', r: '#ff3a2a', y: '#ffc72e' }, lamp = (id, c) => { const g = G(); g.add(cy(.95, .06, PIT, { seg: 24 })); const o = P.flat(cy(.72, .16, P.ink('#26262a'), { seg: 24 })); k.screens.push(S => { let v = id == 'pw' ? 1 : (S || {})[id] || 0, q = c; if (Array.isArray(v)) [q, v] = v; const t = (S || {}).t || 0; o.material.color.copy(P.C(!v || v == 2 && t % 5 > 2 || v == 3 && t % 2 ? '#26262a' : COL[q])) }); put(g, o, 0, 0, .04); return g };
  /* holes as one mesh: list of [x, y, z, normal] in mm */
  const dots = (l, r) => { const m = new T.InstancedMesh(new T.CircleGeometry(r * s, 18), PIT, l.length), a = new T.Matrix4, q = new T.Quaternion, z = new T.Vector3(0, 0, 1), one = new T.Vector3(1, 1, 1); l.forEach(([x, y, d, n], i) => m.setMatrixAt(i, a.compose(new T.Vector3(x * s, y * s, d * s), q.setFromUnitVectors(z, n || z), one))); m.raycast = () => {}; m.userData.ink = 1; return m };
  /* sheet round top, sides and the two lips underneath */
  const R0 = 8.1;
  { const t = 1.4, a = W / 2, b = H / 2, r = R0, lip = 87, p = [], arc = (cx, cy, R, a0, a1) => { for (let i = 0; i <= 14; i++) { const q = a0 + (a1 - a0) * i / 14; p.push([cx + Math.cos(q) * R, cy + Math.sin(q) * R]) } }, Q = Math.PI / 2;
    p.push([-lip, -b]); arc(-a + r, -b + r, r, -Q, -2 * Q); arc(-a + r, b - r, r, 2 * Q, Q); arc(a - r, b - r, r, Q, 0); arc(a - r, -b + r, r, 0, -Q); p.push([lip, -b], [lip, -b + t]); arc(a - r, -b + r, r - t, -Q, 0); arc(a - r, b - r, r - t, 0, Q); arc(-a + r, b - r, r - t, Q, 2 * Q); arc(-a + r, -b + r, r - t, -2 * Q, -Q); p.push([-lip, -b + t]);
    const o = new T.Mesh(new T.ExtrudeGeometry(P.shape(p.reverse()), { depth: D * s, bevelEnabled: false, curveSegments: 1 }), AL); o.castShadow = o.receiveShadow = true; put(root, o, 0, 0, -D / 2);
    const h = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) [17, 31, 45, 60, 74].forEach((g, i) => { const w = g * Math.PI / 180, n = new T.Vector3(sx * Math.cos(w), sy * Math.sin(w), 0); for (let j = 0; j < 22 - i % 2; j++) h.push([sx * (a - r) + n.x * (r + .03), sy * (b - r) + n.y * (r + .03), -64 + (i % 2) * 3.05 + j * 6.1, n]) }); root.add(dots(h, 1)) }
  /* inner box with front and rear plate */
  { const w = W - 3.2, y = .65, h = 31.1; put(root, bx(w - 1, h - .6, D - 4, AL2), 0, y, 0); for (const z of [D / 2 - 2, -D / 2 + .6]) put(root, rb(w, h, 1.4, 6.6, AL2, .1), 0, y, z) }
  const front = k.face(root, 'left', 0, 0, (D / 2 - .5) * s), rear = k.face(root, 'right', 0, 0, -(D / 2 - .5) * s);
  const mk = (q, X, Y) => { const f = (o, x, y, d = 0) => put(q, o, X(x), Y(y), d); f.ln = (x1, y1, x2, y2, w = .2) => { const dx = X(x2) - X(x1), dy = Y(y2) - Y(y1), b = P.flat(bx(Math.hypot(dx, dy) + w, w, .03, M)); b.rotation.z = Math.atan2(dy, dx); put(q, b, (X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2, .05) }; f.path = (...p) => { for (let i = 2; i < p.length; i += 2) f.ln(p[i - 2], p[i - 1], p[i], p[i + 1]) }; f.txt = (t, x, y, h = 1.5, o = {}) => f(P.text(t, h, { color: INK, w: 500, ...o }), x, y, .06); return f };
  const F = mk(front, fx, fy), R = mk(rear, rx, ry), arc = (r, w, a0, len) => P.flat(new T.Mesh(new T.RingGeometry((r - w) * s, r * s, 32, 1, a0, len), M)), tri = (r, a) => P.flat(new T.Mesh(new T.CircleGeometry(r * s, 3, a), M));
  /* tabs at the top edge and the two notches below, front and rear */
  for (const f of [front, rear]) { for (const x of [-45.8, 45.8]) { put(f, bx(10.4, .18, .06, PIT), x, 16.05, 0); for (const q of [-5.2, 5.2]) put(f, bx(.7, 1.3, .1, PIT), x + q, 15.6, 0) } for (const x of [-99, 99]) put(f, bx(.8, 1.3, .1, PIT), x, -14.2, 0) }
  const button = (id, x, y, z = 4) => { const g = G(); g.add(rb(6.1, 6.1, .08, .3, PIT)); put(g, rb(5.5, 5.5, 2.4, .5, BT, .25), 0, 0, 0); F(part(id, g, z), x, y) };
  const usb = (id, x, y) => { const g = G(); g.add(rb(7, 15, .1, .3, HOLE)); put(g, k.frame(6.5 * s, 14.4 * s, .7 * s, .4 * s, .3 * s, P.NI)); put(g, rb(5.2, 12.9, .1, .1, HOLE), 0, 0, .1); put(g, bx(1.9, 11.2, .7, k.mat('#1c1d20', { roughness: .5 })), -1.2, 0, .1); for (let i = 0; i < 4; i++) put(g, bx(.12, 1, .5, P.GOLD), -.2, -3.6 + i * 2.4, .3); F(part(id, g, 4.4), x, y) };
  const L = (id, l, c, x, y) => F(part(id, lamp(l, c), 3), x, y);
  const u = lcs ? .52 : 1, mm = v => v / (lcs ? .2136 : .1115);
  /* signs: x, y in picture points, sizes in mm */
  const power = (x, y) => { F(arc(1.6, .3, Math.PI * .68, Math.PI * 1.64), x, y, .06); F.ln(x, y - mm(2.3), x, y - mm(.2), .3) }, warn = (x, y) => { const a = mm(2.1), t = y - mm(2.1), b = y + mm(1.5); F.path(x - a, b, x, t, x + a, b, x - a, b); F.ln(x, y - mm(.8), x, y + mm(.4), .34); F.ln(x, y + mm(.9), x, y + mm(1), .34) };
  const trident = (x, y) => { const v = (a, b) => [x + mm(a), y - mm(b)]; F(P.flat(cy(.85, .04, M, { seg: 24 })), ...v(0, -3.4), .04); F.ln(...v(0, -3), ...v(0, 3.4), .28); F(tri(.9, Math.PI / 2), ...v(0, 3.9), .06); F.path(...v(0, -1.6), ...v(-1.7, .2), ...v(-1.7, 1.6)); F(P.flat(cy(.55, .04, M, { seg: 20 })), ...v(-1.7, 1.9), .04); F.path(...v(0, -.6), ...v(1.7, 1.1), ...v(1.7, 2.2)); F(P.flat(bx(1, 1, .04, M)), ...v(1.7, 2.6), .05) };
  const reset = (x, y, sx, sy) => { const g = G(); g.add(cy(.55, .06, PIT, { seg: 24 })); put(g, rg(.72, .55, .04, k.mat('#8b8e92', { metalness: .6 }))); F(part('reset', g, 10), x, y); F(arc(1.55, .26, .42, Math.PI * 2 - .95), sx, sy, .06); F(tri(.85, -.2), sx + mm(1.65), sy + mm(.1), .06) };
  const sd = (x, y) => { const g = G(); g.add(rb(26.8, 3.2, .1, .2, HOLE)); put(g, k.frame(26.4 * s, 2.9 * s, .3 * s, .25 * s, .2 * s, P.NI)); put(g, bx(24.4, .5, .1, k.mat('#1d3a26')), 0, -.9, .14); F(part('sdc', g, 5.4), x, y) };
  const name = (t, x, y) => { const a = P.text('Matrox', 3, { color: INK, w: 400 }), b = P.text('Monarch ' + t, 3, { color: INK, w: 700 }), box = o => { const q = new T.Box3().setFromObject(o); return (q.max.x - q.min.x) / s }, wa = box(a), wb = box(b), tot = wa + wb - .1; put(front, a, fx(x) - tot / 2 + wa / 2, fy(y), .06); put(front, b, fx(x) + tot / 2 - wb / 2, fy(y), .06) };
  if (!lcs) {
    power(105, 287); L('lpw', 'pw', 'g', 105, 322);
    button('inp', 238, 290); L('lsdi', 'sdi', 'g', 196, 322); L('lhdmi', 'hdmi', 'g', 287, 322); F.path(211, 292, 196, 292, 196, 314); F.path(268, 292, 287, 292, 287, 314); F.txt('SDI / HDMI', 242, 343);
    for (const [n, x] of [[1, 353], [2, 467]]) { button('enc' + n, x, 290); L('le' + n, 'e' + n, 'b', x + 47, 322); F.path(x + 31, 292, x + 47, 292, x + 47, 314); F.txt('ENCD ' + n, x - 1, 343); F.path(x + 47, 332, x + 47, 343) }
    for (const [n, x, lx] of [[1, 1088, 1161], [2, 1258, 1331]]) { usb('usb' + n, x, 262); F.txt('USB ' + n, x, 343); L('lu' + n, 'u' + n, 'r', lx, 322); F.path(x + 28, 343, lx, 343, lx, 332) } trident(1172, 262);
    name('HDX', 1637, 234); sd(1655, 310); F.txt('SD CARD', 1657, 343); L('lsd', 'sd', 'r', 1825, 322); F.path(1706, 343, 1825, 343, 1825, 332); reset(1869, 291, 1869, 322); warn(1913, 290); L('lerr', 'err', 'y', 1913, 322);
  } else {
    power(554, 441); L('lpw', 'pw', 'g', 554, 459);
    button('inp', 625, 443); F.txt('INPUT', 626, 405.5, 1.45); F.txt('SELECT', 626, 417, 1.45); F.txt('A', 602, 443, 1.8); F.txt('B', 649.5, 443, 1.8); L('la', 'ia', 'g', 602, 459); L('lb', 'ib', 'g', 649.5, 459); F.path(595, 443, 585, 443, 585, 461); F.txt('HDMI', 579, 470, 1.6); F.ln(594, 470, 610, 470); F.txt('SDI', 584, 482, 1.6); for (const x of [594, 600, 606]) F.ln(x, 482, x + 3.4, 482);
    button('swi', 685, 443); F.txt('SWITCH', 685, 417, 1.45); button('enc', 744, 443); F.txt('ENCD', 744, 417, 1.45); L('le', 'en', 'b', 768, 459); F.path(759, 443, 768, 443, 768, 454);
    for (const [n, x, lx] of [[1, 1068, 1107], [2, 1157, 1196]]) { usb('usb' + n, x, 427); F.txt('USB ' + n, x, 470); L('lu' + n, 'u' + n, 'r', lx, 459); F.path(x + 16, 470, lx, 470, lx, 464) } trident(1113, 427);
    name('LCS', 1354, 413); sd(1364, 454); F.txt('SD CARD', 1364, 470); L('lsd', 'sd', 'r', 1454, 459); F.path(1391, 470, 1454, 470, 1454, 464); reset(1476, 442, 1478, 458.5); warn(1499, 442); L('lerr', 'err', 'y', 1499, 459);
  }
  /* rear */
  const din = (x, y, ly) => { const g = G(); g.add(cy(7, .25, DK, { seg: 56 })); put(g, rg(7, 6, 1.6, DK), 0, 0, .1); put(g, rg(5.6, 5.3, 1.2, k.mat('#8d9094', { metalness: .8, roughness: .3 })), 0, 0, .2); put(g, cy(5.2, .5, k.mat('#141517', { roughness: .6 }), { seg: 48 }), 0, 0, .2); for (const [a, b] of [[-1.9, 2], [1.9, 2], [-1.6, -1.8], [1.6, -1.8]]) { put(g, rg(1.15, .7, .3, k.mat('#2b2c2f')), a, b, .65); put(g, cy(.7, .1, HOLE, { seg: 20 }), a, b, .66) } R(part('power', g, 5), x, y); R.txt('9-24V ⎓ 42W', x, ly, 1.5) };
  const rj = (id, x, y, lamps) => { const g = P.rj45(true), [a, b] = g.children.slice(-2); g.remove(a, b); if (lamps) for (const [q, c] of [[-6.3, '#1f7a38'], [6.3, '#c9a415']]) put(g, rb(2.7, 1.5, .3, .2, k.mat(c, { roughness: .4 })), q, -4.5, 1); g.scale.set(.97, 1.2, 1); R(part(id, g, 5), x, y) };
  const hatch = (x0, y0, x1, y1, a0, b0, a1, b1, st, bar) => { for (let c = x0 - (y1 - y0); c < x1; c += st) { let run = null; const end = (x, y) => { if (run) { R.ln(run[0], run[1], x, y, .26); run = null } }; let px = 0, py = 0; for (let t = 0; t <= y1 - y0; t += (y1 - y0) / 60) { const x = c + t, y = y0 + t, ok = x >= x0 && x <= x1 && !(x > a0 && x < a1 && y > b0 && y < b1) && !(x > bar[0] && x < bar[1] && y > bar[2]); if (ok && !run) run = [x, y]; if (!ok) end(px, py); [px, py] = [x, y] } end(px, py) } };
  const hd = (id, x, y, sy, t, ly) => { R(part(id, P.hdmi(), 4.8), x, y); { const g = G(); g.add(rg(2.05, 1.25, .5, AL2)); put(g, cy(1.25, .2, PIT, { seg: 24 })); R(g, x, sy) } R.txt(t, x, ly, 1.6) };
  const bnc = (id, x, y, t, ly) => { const g = P.bnc(11.2); g.scale.set(.78, .78, 1); R(part(id, g, 5.4), x, y); R.txt(t, x, ly, 1.6) };
  const jack = (id, x, y, t, ly) => { const g = G(); g.add(cy(4, .15, DK, { seg: 48 })); put(g, rg(3.7, 1.75, 1.3, k.mat('#101113', { roughness: .4 })), 0, 0, .1); put(g, rg(2.1, 1.75, .25, k.mat('#8d9094', { metalness: .8, roughness: .3 })), 0, 0, 1.3); put(g, cy(1.75, .1, HOLE), 0, 0, .15); R(part(id, g, 4.4), x, y); R.txt(t, x, ly, 1.6) };
  const bracket = (x1, x2, y0, y, t, xt, w) => { R.path(x1, y0, x1, y, xt - w, y); R.path(xt + w, y, x2, y, x2, y0); R.txt(t, xt, y, 1.6) };
  if (!lcs) {
    din(153, 293, 377); rj('lan', 338, 295, 1); R.txt('LAN', 338, 377, 1.6); hatch(438, 198, 643, 390, 456, 226, 626, 364, 14.5, [505, 577, 362]); rj('rs232', 541, 295); R.txt('RS232', 541, 377, 1.6);
    hd('hout', 925, 324, 235, 'OUT', 275); hd('hin', 1107, 324, 235, 'IN', 275); bracket(919, 1113, 358, 377, 'HDMI', 1016, 34);
    bnc('sout', 1274, 296, 'OUT', 225); bnc('sin', 1445, 296, 'IN', 225); bracket(1274, 1445, 360, 377, 'SDI', 1357, 25); bnc('aux', 1615, 296, 'AUX', 377);
    jack('aout', 1748, 296, 'OUT', 225); jack('ain', 1867, 296, 'IN', 225); bracket(1748, 1867, 340, 377, 'AUDIO', 1805, 40);
  } else {
    din(580, 812, 857); rj('lan', 676, 813, 1); R.txt('LAN', 676, 857, 1.6); hatch(730, 764, 837, 863, 739, 777, 828, 849, 7.5, [764, 803, 848]); rj('rs232', 783.5, 813); R.txt('RS232', 783.5, 857, 1.6);
    hd('hinb', 889, 829, 782, 'IN B', 803); hd('hout', 984, 829, 782, 'OUT', 803); hd('hina', 1078, 829, 782, 'IN A', 803); bracket(889, 1078, 846, 856, 'HDMI', 984, 18);
    bnc('sout', 1165, 814, 'OUT', 776); bnc('sina', 1253, 814, 'IN A', 776); bracket(1165, 1253, 847, 856, 'SDI', 1209, 13);
    jack('aout', 1408, 812, 'OUT', 776); jack('ain', 1469, 812, 'IN', 776); bracket(1408, 1469, 834, 855, 'AUDIO', 1439, 21);
  }
  { const h = []; for (let j = 0; j < 35; j++) { h.push([-94.3 + j * 5.57, -9.03, .03], [-94.3 + j * 5.57, -12.04, .03]); if (j < 34) h.push([-91.5 + j * 5.57, -10.6, .03]) } rear.add(dots(h, .95)) }
  /* top: name and four screws */
  const screw = (r, m) => { const g = G(); g.add(cy(r, .35, m || k.mat('#c5c8cb', { metalness: .85, roughness: .3 }), { seg: 40, top: r * .84 })); for (const a of [0, Math.PI / 2]) { const b = bx(r * 1.05, r * .24, .1, HOLE); b.rotation.z = a + .3; put(g, b, 0, 0, .32) } return g };
  { const q = k.face(root, 'top', 0, H / 2 * s, 0); put(q, P.text('matrox', 19, { color: '#66696d', w: 800 }), 0, 1.5, .05); for (const x of [-46.1, 46.1]) for (const y of [-62, 62]) put(q, screw(3.3), x, y) }
  /* sides: two screw holes for the rack brackets */
  for (const [f, x, d] of [['front', -W / 2, 1], ['rear', W / 2, -1]]) { const q = k.face(root, f, x * s, 0, 0), g = G(); for (const z of [-19, 31.8]) { const o = G(); o.add(rg(2.2, 1.5, .12, k.mat('#8f9296', { metalness: .7, roughness: .4 }))); put(o, cy(1.5, .08, PIT, { seg: 24 })); put(g, o, d * z, -1.9) } part('mount', g, 7); q.add(g) }
  /* underside: four feet on the lips */
  { const q = k.face(root, 'bottom', 0, -H / 2 * s, 0), g = G(); for (const x of [-95, 95]) for (const y of [-61, 61]) put(g, cy(4.6, 1.8, P.dark('#050505', .8), { seg: 40, top: 4.2 }), x, y); part('feet', g, 13); q.add(g) }
  P.finish(root);
}
