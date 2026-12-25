/* Shared by the SKAARHOJ guides: desktop case, elastomer buttons, OLED tiles, rear connection drawing.
   Millimetres. x = right, y = up, front towards +z. Positions on the panel are the pixels of the maker's hardware diagram (Figure 2 of each manual).
   o = { w: width in mm, px: diagram pixels per mm, cx: middle of the diagram, y0,y1: top and bottom edge of the case in the diagram, blue:[top,bottom], s: units per mm } */
function SkPanel(k, o) {
  const T = k.T, s = o.s, P = HDParts(k, s), { rb, cy, bx, rg, pl, put } = P, all = new T.Group; k.scene.add(all);
  const BLACK = P.dark('#141517', .62), CAP = P.dark('#101113', .55), GROOVE = k.mat('#050506', { roughness: 1 }), RUB = k.mat('#0a0a0b', { roughness: .9, metalness: 0 }), GLASS = P.dark('#050506', .25);
  /* end plate: outline read from the side drawing (Figure 1), 2.652 px per mm */
  const Q = o.outline || [[1140, 139.5], [1131, 136], [1126.5, 129], [1126.5, 121], [1131, 114], [1140, 108], [1152, 102], [1168, 98], [1364, 63.5], [1560, 29.5], [1575, 28.5], [1590, 33], [1598, 43], [1597.5, 54], [1590, 63], [1580, 71], [1576, 80], [1577, 92], [1593.5, 185], [1592, 200], [1582, 212], [1567, 217], [1390, 217], [1212, 217], [1199, 213], [1190, 204], [1185, 190], [1178, 175], [1166, 158], [1154, 146]].map(([x, y]) => [(x - 1363) / 2.652, (221 - y) / 2.652]);
  const curve = new T.CatmullRomCurve3(Q.map(p => new T.Vector3(p[0], p[1], 0)), true, 'centripetal').getPoints(260).slice(0, -1).map(p => [p.x, p.y]);
  if (o.straight) curve.splice(0, curve.length, ...o.straight);
  const area = curve.reduce((a, p, i) => { const q = curve[(i + 1) % curve.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0), OUT = area < 0 ? curve.slice().reverse() : curve;
  const inset = d => OUT.map((p, i) => { const a = OUT[(i + OUT.length - 2) % OUT.length], b = OUT[(i + 2) % OUT.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d]; });
  const side = (pts, x, th, m, b = 0) => { const g = pl(pts, th, m, b); g.rotation.y = Math.PI / 2; g.position.x = x * s; all.add(g); return g; }, W = o.w / 2, TH = o.th ?? 6;
  const R = o.rack, caps = R ? [] : [side(OUT, -W, TH, CAP, .5), side(OUT, W - TH, TH, CAP, .5)], body = !R && side(inset(o.inset ?? 1.3), -W + TH - .2, o.w - 2 * TH + .4, o.bodyCol ? P.dark(o.bodyCol, .8, { reflectivity: 0 }) : BLACK);
  /* groove and four screws on the end plates */
  const gv = [[1172, 125], [1176, 121], [1552, 55], [1560, 57], [1561, 66], [1553, 78], [1552, 90], [1567, 180], [1565, 189], [1557, 191], [1390, 191], [1214, 191], [1207, 187], [1197, 162], [1184, 140]].map(([x, y]) => [(x - 1363) / 2.652, (221 - y) / 2.652]);
  if (!o.straight) for (const d of [-1, 1]) {
    const c = new T.CatmullRomCurve3(gv.map(p => new T.Vector3(d * (W + .02) * s, p[1] * s, -p[0] * s)), true, 'centripetal'); all.add(k.mesh(new T.TubeGeometry(c, 200, .3 * s, 6, true), GROOVE));
    for (const [x, y] of [[1141, 125], [1584, 45], [1206, 198], [1567, 198]]) { const g = new T.Group; g.add(rg(2.3, 1.2, .25, GROOVE)); g.add(cy(1.2, .1, k.mat('#2a2c2f', { metalness: .5 }))); g.rotation.y = d * Math.PI / 2; g.position.set(d * W * s, (221 - y) / 2.652 * s, (1363 - x) / 2.652 * s); all.add(g); }
  }
  if (o.straight && !R) for (const d of [-1, 1]) for (const [a, y] of o.screws) { const g = new T.Group; g.add(cy(2.4, .5, P.dark('#0a0a0b', .5), { top: 2 })); put(g, cy(1.1, .05, GROOVE), 0, 0, .5); g.rotation.y = d * Math.PI / 2; g.position.set(d * W * s, y * s, -a * s); all.add(g); }
  if (!R) for (const x of [-1, 1]) for (const z of o.feet || [1228, 1547]) { const f = cy(5, 1.7, RUB, { top: 4.2 }); f.rotation.x = Math.PI / 2; f.position.set(x * (W - 10.5) * s, 1.6 * s, (1363 - z) / 2.652 * s); all.add(f); }
  /* panel plane, 10 degrees */
  const th = o.tilt ?? Math.atan2(69, 392), c = Math.cos(th), n = Math.sin(th), pr = OUT.map(([a, y]) => a * c + y * n), hi = Math.max(...pr), lo = Math.min(...pr), N0 = Math.max(...OUT.map(([a, y]) => y * c - a * n)) - (o.drop ?? 1.35), mid = R ? R.mid : (hi + lo) / 2, ym = (o.y0 + o.y1) / 2;
  const top = k.group(all, 0, (mid * n + N0 * c) * s, (N0 * n - mid * c) * s); top.rotation.x = -Math.PI / 2 + th;
  const X = x => (x - o.cx) / o.px, Y = y => (ym - y) / o.px, L = a => a / o.px;
  if (!R && !o.ownPlate) { const h = L(o.blue[1] - o.blue[0]); put(top, bx(o.w - 2 * TH, h, .5, o.skin || (() => { const m = P.dark(o.blueCol || '#00233f', .8, { reflectivity: 0 }); return m; })()), 0, Y((o.blue[0] + o.blue[1]) / 2), 0); }
  const Z = .5, A = { k, T, s, P, all, top, X, Y, L, Z, W, N0, th };
  A.part = (id, obj, x, y, q = {}, z = Z) => { k.part(id, obj, { zoom: 5, ...q }); return put(top, obj, X(x), Y(y), z); };
  /* elastomer button with light inside. rectangle in diagram pixels: left, top, width, height. The lit face has the exact colour of the photo */
  const shade = (c, f) => { const v = new T.Color(c); return '#' + v.multiplyScalar(f).getHexString(); };
  A.btn = (id, r, col, t, q = {}) => { const [x, y, w, h] = r, a = L(w), b = L(h), g = new T.Group; g.add(rb(a + .8, b + .8, .12, 1.2, GROOVE)); g.add(rb(a - .1, b - .1, 3, 1.1, P.dark(shade(col, .72), .6), .5)); g.add(P.glow(a - 1, b - 1, 3.06, .8, col)); if (t) put(g, P.text(t, q.h || 3.7, { color: q.ink || '#26282b', w: 700 }), 0, 0, 3.1); return A.part(id, g, x + w / 2, y + h / 2, { press: .03, ...q }); };
  /* OLED tile: title bar (inv = black on white) and value, as pictured */
  A.oled = (id, r, title, val, q = {}) => { const [x, y, w, h] = r, a = L(w), b = L(h), g = new T.Group; g.add(rb(a, b, .35, .5, GLASS)); const sc = k.screen(a * s * .97, b * s * .94, 256, (d, W2, H) => { d.fillStyle = '#030304'; d.fillRect(0, 0, W2, H); d.fillStyle = '#f4f6f8'; d.textAlign = 'center'; d.textBaseline = 'middle'; const f = (t, z, yy, m) => { d.font = `${z}px "Courier New",monospace`; const mw = d.measureText(t).width; d.save(); d.translate(W2 / 2, yy); if (mw > m) d.scale(m / mw, 1); d.fillText(t, 0, 0); d.strokeStyle = d.fillStyle; d.lineWidth = z * .035; d.strokeText(t, 0, 0); d.restore(); };
      if (q.draw) return q.draw(d, W2, H, f); if (title) { if (q.inv) { d.fillRect(W2 * .06, H * .1, W2 * .88, H * .24); d.fillStyle = '#030304'; } f(title, H * .24, H * .23, W2 * .84); d.fillStyle = '#f4f6f8'; if (!q.inv) d.fillRect(W2 * .06, H * .36, W2 * .88, 2); } f(val, H * .5, title ? H * .65 : H * .52, W2 * .88); }); put(g, sc, 0, 0, .38); return A.part(id, g, x + w / 2, y + h / 2, q); };
  /* light bar: three lights behind one diffuser */
  A.bar = (id, r, col, lit) => { const [x, y, w, h] = r, g = new T.Group; g.add(rb(L(w) + .5, L(h) + .5, .1, 1.5, GROOVE)); g.add(P.glow(L(w), L(h), .35, L(h) / 2, col)); return A.part(id, g, x + w / 2, y + h / 2); };
  /* encoder with a ring of light. Sizes from the diagram, height from the drawing (80 mm above the table) */
  A.enc = (id, x, y, col, q = {}) => { const g = new T.Group; g.add(rg(8.95, 6.8, .7, P.dark('#0c0d0e', .8))); g.add(P.flat(rg(8.9, 7.2, .75, P.ink(col)))); g.add(cy(7.2, 2, P.dark('#060607', .8, { reflectivity: 0 }), { top: 6.7 })); put(g, cy(5.4, 9.8, P.dark('#060607', .8, { reflectivity: 0 }), { top: 4.6, seg: 48 }), 0, 0, 2); for (let i = 0; i < 20; i++) { const c = i / 20 * Math.PI * 2, b = bx(.7, .7, 9, P.dark('#0a0a0b', .8, { reflectivity: 0 })); b.rotation.z = c; put(g, b, Math.cos(c) * 5, Math.sin(c) * 5, 6.5); } put(g, cy(4.5, .4, P.dark('#0c0c0d', .7, { reflectivity: 0 })), 0, 0, 11.7); return A.part(id, g, x, y, q); };
  /* fader: slot from the diagram, knob where the photo has it, profile from the side drawing. x, slot top, slot bottom, middle of the knob */
  A.fader = (id, x, y0, y1, yk, sw, q = {}) => { const g = new T.Group; put(g, rb(sw, L(y1 - y0), .1, 1, P.HOLE), 0, L(yk - (y0 + y1) / 2), 0); const m = P.dark('#101113', .5), pts = [[12.5, 0], [12.5, 4], [11.5, 9], [9, 11.6], [6.5, 10.6], [3.5, 7.4], [0, 6.4], [-3.5, 7.4], [-6.5, 10.6], [-9, 11.6], [-11.5, 9], [-12.5, 4], [-12.5, 0]], b = pl(pts, 11.2, m, .3), h = new T.Group, kn = new T.Group; h.add(b); b.position.z = -5.6 * s; h.rotation.set(Math.PI / 2, Math.PI / 2, 0); kn.add(h); put(kn, P.flat(bx(11.3, .7, .1, P.ink('#f4f6f8'))), 0, 0, 6.5); for (const y of [-6.2, -4.6, 4.6, 6.2]) put(kn, bx(11.35, .35, .2, P.HOLE), 0, y, Math.abs(y) > 5 ? 10.2 : 8.4); kn.position.z = 1.2 * s; g.add(kn); return A.part(id, g, x, yk, q); };
  A.print = (t, x, y, h, q = {}) => put(top, P.flat(P.text(t, h, { color: '#f4f7fa', w: 600, ...q })), X(x), Y(y), Z + .03);
  A.rule = (x0, x1, y) => put(top, P.flat(bx(L(x1 - x0), .3, .02, P.ink('#f4f7fa'))), X((x0 + x1) / 2), Y(y), Z + .02);
  /* the drawing of the connections on a plate behind the panel. Order and arrangement from the manual; the drawing is not to scale, so the connectors have their standard size (14 drawing pixels per mm between them) */
  A.rear = (page, usb = true) => { const g = k.face(all, 'right', 0, 0, (o.back ?? -(1599 - 1363) / 2.652) * s - 55 * s), x = v => (v - 930) / 14, y = v => (512 - v) / 14 + 22, PLATE = P.dark('#6f777d', .8), NI = P.NI, H = P.HOLE, INK = '#ffffff';
    put(g, rb(104, 58, 1.4, 2, PLATE), 0, 26, -1.4); put(g, P.flat(P.text('Connections as arranged on page ' + page + ' of the manual', 3.6, { color: INK })), 0, 50, .05); put(g, P.flat(P.text('Their place on the panel is not shown there', 3, { color: INK })), 0, 45, .05);
    const at = (id, ob, a, b) => { k.part(id, ob, { zoom: 4.4, el: .1 }); put(g, ob, x(a), y(b), 0); };
    { const q = new T.Group; q.add(cy(2.6, 1.2, NI)); for (const r of [0, Math.PI / 2]) { const b = bx(2.6, .5, .1, H); b.rotation.z = r; put(q, b, 0, 0, 1.2); } at('earth', q, 389, 430); }
    { const q = new T.Group, v = [[-3.7, 1.4], [3.7, 1.4], [3.7, .4], [2.7, -1.3], [-2.7, -1.3], [-3.7, .4]].reverse(), f = m => v.map(p => p.map(c => c * m)); q.add(rb(9.4, 4.4, .2, .5, H)); q.add(pl(f(1.05), .7, NI)); put(q, pl(f(.86), .1, H), 0, 0, .7); put(q, bx(4.6, .6, .3, k.mat('#2a2c2f')), 0, .3, .75); at('usbmicro', q, 389, 562); }
    { const q = new T.Group; q.add(rb(16, 13.5, 1.2, .5, P.dark('#1d2126', .6))); const op = [[-5.9, 5.2], [5.9, 5.2], [5.9, -2.2], [2.5, -2.2], [2.5, -4.9], [-2.5, -4.9], [-2.5, -2.2], [-5.9, -2.2]].reverse(); put(q, pl(op, .08, H), 0, 0, 1.2); for (let i = 0; i < 8; i++) put(q, bx(.35, 2.6, .12, P.GOLD), -4.6 + i * 1.31, 3.7, 1.25); at('lan', q, 725, 512); }
    { const q = new T.Group; q.add(k.frame(14 * s, 14 * s, .5 * s, .3 * s, 1 * s, k.mat('#c5cacd'))); q.add(cy(4.6, 1.6, P.dark('#1d2126', .6))); put(q, rg(3.5, 3.1, .15, k.mat('#8b9299')), 0, 0, 1.6); put(q, cy(3, .1, H), 0, 0, 1.6); put(q, cy(1.05, .6, NI), 0, 0, 1.6); at('dc', q, 1071, 492); }
    { const q = new T.Group; q.add(cy(1.5, .5, H)); put(q, cy(1.1, .3, P.ink('#7fe08a')), 0, 0, .5); at('status', q, 1020, 644); } { const q = new T.Group; q.add(rb(4.2, 2.2, .5, 1.1, H)); put(q, rb(2.9, 1.2, .4, .6, k.mat('#c9cdd0')), 0, 0, .4); at('config', q, 1152, 644); }
    if (usb) { const q = new T.Group; q.add(k.frame(7 * s, 14.5 * s, 1.4 * s, .6 * s, .5 * s, NI)); q.add(rb(6.2, 13.7, .12, .3, H)); put(q, bx(1.9, 11, 1, k.mat('#c9cdd0')), -1.2, 0, .1); at('usba', q, 1477, 512); }
    k.extra('conn', g); return g; };
  /* 19-inch rack panel: plate with ears and slots, body 444 mm wide, 50 mm free space for the cables at the left end */
  if (R && !R.none) { const poly = (q, p, d) => { const f = v => (v[0] - p[0]) * d[0] + (v[1] - p[1]) * d[1], u = []; q.forEach((a, i) => { const b = q[(i + 1) % q.length], x = f(a), y = f(b); if (x >= 0) u.push(a); if (x * y < 0) { const t = x / (x - y); u.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return u; };
    const skin = P.dark(o.blueCol || '#00233f', .8, { reflectivity: 0 }), sh = new T.Shape(P.rr(o.w, L(R.ear[1] - R.ear[0]), 2.6).map(p => new T.Vector2(p[0] * s, p[1] * s))), holes = []; for (const x of R.slotX) for (const y of R.slot) holes.push(P.rr(10.6, 8, 3.2, X(x), Y(y) - Y((R.ear[0] + R.ear[1]) / 2)).reverse());
    put(top, P.holed(sh, holes, 2.9, skin, .15), 0, Y((R.ear[0] + R.ear[1]) / 2), -2.65);
    if (R.strip) for (const y of [R.y[0] + 15, R.y[1] - 15]) put(top, bx(439.5, 3, 4, BLACK), X((268 + 4663) / 2), Y(y), -.75);
    const N = [-n, c], pt = [0, (N0 - .25 - 2.7) / c], low = poly(OUT, pt, [-N[0], -N[1]]), [p, q] = R.notch, nl = Math.hypot(q[0] - p[0], q[1] - p[1]), up = [(q[1] - p[1]) / nl, -(q[0] - p[0]) / nl], U = up[1] > 0 ? up : [-up[0], -up[1]];
    side(low, -172, 394, BLACK, .3); side(poly(low, p, U), -222, 50.2, BLACK, .3); if (R.cut != null) side(poly(low, [R.cut, 0], [-1, 0]), -222, 50.2, BLACK, .3);
    for (const [x, y] of R.out || []) { const g = new T.Group; g.add(cy(2.4, .5, P.dark('#0a0a0b', .5), { top: 2 })); put(g, cy(1.1, .05, GROOVE), 0, 0, .5); g.rotation.y = -Math.PI / 2; g.position.set(-222 * s, y * s, x * s); all.add(g); }
    (R.feet || []).forEach((a, i) => { for (const x of [i ? (R.cut == null ? -166 : -216) : -166, 215]) { const f = cy(4.6, 2.8, RUB, { top: 4.2 }); f.rotation.x = Math.PI / 2; f.position.set(x * s, 2.9 * s, -a * s); all.add(f); } }); }
  A.done = () => { P.finish(all); };
  A.info = { hi, lo, len: (hi - lo) };
  return A;
}
