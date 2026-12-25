/* 3D models of the Autoscript Control Net set: hc = HC-1, mfc = MFC, desk = MFC-D, scb = SCB. Millimetres, 1 mm = .05 units; x = right for the operator, y = up, towards the operator = +z.
   The guide has no straight views. Its rear drawings are true isometric views, so the shapes were worked back from those: HC-1 from the rear view on page 4, MFC from the rear view on page 5, MFC-D from page 6, SCB from page 7.
   Widths follow the table on page 25. No colour photo was found, so the grey is neutral. */
function CNET(k, id) {
  const T = k.T, s = .05, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE, NI } = P, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#33373a', .55), DECK = P.dark('#2f3336', .5), KEY = P.dark('#54595d', .5), LOW = P.dark('#2a2d30', .6), INK = '#f4f5f5', EDGE = P.dark('#24272a', .5), META = k.mat('#a9acae', { metalness: .7, roughness: .4 });
  const lens = (off = '#3a3f44') => new T.MeshPhysicalMaterial({ color: off, roughness: .25, emissive: '#000000' }), lit = (m, c) => { m.emissive.copy(P.C(c || '#000000')); m.color.copy(P.C(c || '#3a3f44')); };
  const part = (n, o, q = {}) => k.part(n, o, { zoom: 5, ...q });
  /* sheet with rounded corners: outline [x, back], thickness d below its top at z = 0 */
  const sheet = (pts, d, m, holes = [], b = .6) => { const o = holes.length ? P.holed(P.shape(pts), holes.map(h => h.slice().reverse()), d, m, b) : pl(pts, d, m, b), g = new T.Group; put(g, o, 0, 0, -d); return g; };
  /* body under a sheet: rows from back to front, half width w(y), lower edge z(y) */
  const tub = (y0, y1, w, z, top, m, bottom = true, cx = 0) => { const v = [], n = 40, u = P.u, R = Array.from({ length: n + 1 }, (_, i) => { const y = y0 + (y1 - y0) * (1 - Math.cos(i / n * Math.PI)) / 2; return [y, w(y), z(y)]; }), tri = (a, b, c) => v.push(...a.map(u), ...b.map(u), ...c.map(u)), quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
    for (let i = 0; i < n; i++) { const [a, p, e] = R[i], [b, q, f] = R[i + 1]; quad([cx + p, a, top], [cx + p, a, e], [cx + q, b, f], [cx + q, b, top]); quad([cx - p, a, top], [cx - q, b, top], [cx - q, b, f], [cx - p, a, e]); if (bottom) quad([cx - p, a, e], [cx - q, b, f], [cx + q, b, f], [cx + p, a, e]); }
    const [a, p, e] = R[0], [b, q, f] = R[n]; quad([cx - p, a, top], [cx - p, a, e], [cx + p, a, e], [cx + p, a, top]); quad([cx + q, b, top], [cx + q, b, f], [cx - q, b, f], [cx - q, b, top]); return Q.solid(v, m); };
  const round = (W, y0, y1, r) => y => { const e = Math.min(y0 - y, y - y1); return e >= r ? W : W - r + Math.sqrt(Math.max(0, r * r - (r - e) ** 2)); };
  const button = (r, h, m = KEY) => { const g = new T.Group, cap = new T.Group; g.add(rg(r, r * .72, .5, EDGE)); g.add(cy(r * .72, .15, HOLE)); cap.add(cy(r * .64, h - .5, m)); put(cap, cy(r * .64, .5, m, { top: r * .57 }), 0, 0, h - .5); g.add(cap); return [g, cap]; };
  const press = (cap, n, d = 1) => k.screens.push(S => cap.position.z = [].concat(S.press || []).includes(n) ? -d * s : 0);
  const tri = (pts, line) => { const g = new T.Group, m = P.ink(INK); for (let i = 0; i < 3; i++) { const [a, b] = [pts[i], pts[(i + 1) % 3]], o = P.flat(bx(Math.hypot(b[0] - a[0], b[1] - a[1]) + .3, .3, .04, m)); o.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(g, o, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .05); } if (line) put(g, P.flat(bx(10, .3, .04, m)), line[0], line[1], .05); return g; };
  /* sockets */
  const dc = () => { const g = new T.Group; g.add(rg(6.4, 5.2, 1.2, NI)); g.add(rg(5.4, 4.3, 9, NI)); g.add(cy(4.3, 1.5, P.BLK)); for (const [x, y] of [[-1.5, 1.5], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5]]) put(g, cy(.55, 5.5, P.GOLD), x, y, 1.5); return g; };
  const rj11 = () => { const g = new T.Group; g.add(rb(13, 13, .5, .6, P.PLB)); put(g, bx(9.6, 6.6, .1, HOLE), 0, .6, .5); put(g, bx(4, 2.4, .1, HOLE), 0, -3.7, .5); for (let i = 0; i < 4; i++) put(g, bx(.5, 3, .3, P.GOLD), -1.8 + i * 1.2, 1.8, .55); return g; };

  /* the shared top sheet of the HC-1 and MFC-D: right half of the outline, from the back to the front */
  const HALF = [[0, 66.5], [5.8, 66.3], [11.6, 65.6], [17.3, 64.7], [23, 63.3], [28.7, 61.6], [34.4, 59.6], [40, 57.1], [45.7, 54.4], [51.3, 51.3], [56.7, 47.6], [59.6, 45.2], [61.5, 43.1], [63, 40.3], [64.1, 37], [65.1, 30.4], [65.8, 23.9], [66.2, 17.7], [66.5, 11.7], [66.5, 5.8], [66.2, 0], [65.9, -5.8], [65.2, -11.5], [64.3, -17.2], [63.4, -23.1], [62.3, -29], [60.9, -35.1], [59, -41.3], [57.4, -44.4], [55.5, -46.6], [50.3, -50.3], [44.9, -53.5], [39.5, -56.3], [34, -58.8], [28.4, -61], [22.9, -62.9], [17.2, -64.3], [11.5, -65.5], [5.8, -66.2], [0, -66.5]];
  const outline = f => [...HALF.map(([x, y]) => [x, y * f]), ...HALF.slice(1, -1).reverse().map(([x, y]) => [-x, y * f])].reverse();
  const plane = (h, a) => { const g = new T.Group; g.position.y = h * s; g.rotation.x = a - Math.PI / 2; all.add(g); return g; };

  if (id == 'hc' || id == 'hc5') { /* hc5 = the USB model of the HC-1, used by ../autoscript-xbox-usb/ */
    const h5 = id == 'hc5', a = 13 * Math.PI / 180, F = h5 ? .932 : .98, g = plane(37.75, a), Y = z => -z * F; all.position.y = -26 * s;
    g.add(sheet(outline(F), 4.4, DECK, [], 1.1));
    const y0 = 52.7 * F, y1 = -43.9 * F, yb = -14.7 * F; g.add(tub(y0, y1, round(46.5, y0, y1, 6.8), y => y > yb ? -31.3 : -31.3 + (yb - y) * Math.tan(a), -3.6, BODY));
    /* bent foot under the back */
    { const f = pl([[-38.5, 0], [38.5, 0], [38.5, 15], [-38.5, 15]], 2.1, META, .15); f.rotation.x = Math.PI / 2; f.position.set(0, 2.1 * s, -51.5 * s); all.add(f); const t = pl([[-38.5, 0], [38.5, 0], [32, 12], [-32, 12]], 2.1, META, .15); t.rotation.x = Math.PI / 2 - .9; t.position.set(0, 2.1 * s, -36.8 * s); all.add(t); }
    const at = (o, x, z, y = 0) => put(g, o, x, Y(z), y), key = (n, x, z, m) => { const [b, c] = button(7.9, 2.4, m); at(b, x, z); part(n, c); press(c, n); };
    const Y1 = P.dark('#54595d', .4, { emissive: '#000000' }), R1 = P.dark('#54595d', .4, { emissive: '#000000' });
    key('next', -39.4, 1); key('prev', -27.5, -16.4); key('top', 9.6, -28); if (!h5) { key('f1', 27.6, -16.3, Y1); key('f2', 39.4, 1.1, R1); }
    k.screens.push(S => { lit(Y1, S.f1 && '#f2c200'); lit(R1, S.f2 && '#e02a1c'); if (!S.f1) Y1.color.copy(P.C('#54595d')); if (!S.f2) R1.color.copy(P.C('#54595d')); });
    if (!h5) { const l = new T.Group, m = lens(); l.add(rg(3.3, 1.7, .4, EDGE)); l.add(cy(1.7, .9, m, { top: 1.3 })); at(l, 0, -12.9); part('led', l); k.screens.push(S => lit(m, S.led == 'red' && '#ff2a1c')); }
    const T1 = (t, x, z, h = 2) => at(P.text(t, h, { color: INK, w: 600 }), x, z, .08);
    T1('NEXT', -52.8, -7.2, 2.2); T1('PREV', -39.3, -23, 2.2); T1('RUN ORDER TOP', 28.9, -34, 1.9); if (!h5) { T1('FUNCTION', 42.8, -24.6, 1.8); T1('BLANK', 54.2, -9.4, 1.8); T1('SCREEN', 54.8, -6.6, 1.8); T1('on/off', 53, -3.7, 1.8); }
    at(tri([[-44.4, -12.4], [-34.8, -12.2], [-39.5, -16.8]]), 0, 0); at(tri([[-31.3, 27.6], [-22.5, 27.6], [-26.9, 31.6]]), 0, 0); at(tri([[4.7, 36.8], [12.7, 36.7], [8.8, 40.9]], [8.8, 41.1]), 0, 0);
    /* dial: the mark on its side faces the operator at the stop position */
    { const d = new T.Group, prof = [[24, 0], [24, 18.2], [23.6, 19.4], [22.6, 20.3], [21, 20.7], [0, 20.7]].map(([x, y]) => new T.Vector2(x * s, y * s)), b = k.mesh(new T.LatheGeometry(prof, 72), KEY); b.rotation.x = Math.PI / 2; d.add(b); const m = cy(1.7, .35, P.ink('#d9dcde')), h = new T.Group; m.rotation.x = Math.PI / 2; h.add(m); put(d, h, 0, -23.85, 14.5); at(d, 0, 17.3); part('dial', d, { zoom: 8, at: [14 * s, -12 * s, 18 * s] }); k.screens.push(S => d.rotation.z = -(S.turn || 0) * 2.3); }
    /* sockets, seen from behind: x runs to the operator's left */
    const r = new T.Group; r.position.y = y0 * s; g.add(r); const back = (n, o, x, d) => { const h = new T.Group; h.add(o); put(r, h, -x, -d, 0); part(n, h); };
    r.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1, 0, 0), new T.Vector3(0, 0, 1), new T.Vector3(0, 1, 0)));
    if (h5) back('usb', WPARTS(k, P, s).usbb(13, 11.4), 3.7, 20.3); else { back('cnet', P.bnc(17), 30.6, 21.5); back('serial', P.de9(), 2, 22.5); back('dcin', dc(), -31.9, 21.5); }
  }

  if (id == 'desk') {
    const a = 12 * Math.PI / 180, F = .954, h0 = 39.8, g = plane(h0, a); all.position.y = -26 * s;
    g.add(sheet(outline(F), 2.7, DECK, [], .8));
    const y0 = 36.6 * F, y1 = -35 * F, bz = y => (4 - h0 - y * Math.sin(a)) / Math.cos(a); g.add(tub(y0, y1, round(53.3, y0, y1, 4), bz, -2.2, BODY, false));
    /* underside with its recess, socket, clamp and feet */
    const wz = y => { const z = bz(y); return y * Math.cos(a) - z * Math.sin(a); }, u = new T.Group; u.position.y = 4 * s; u.rotation.x = Math.PI / 2; all.add(u); const U = y => -wz(y), yb = U(y0), yf = U(y1), cy0 = (yb + yf) / 2;
    const fx = [16.2, yb + 6.4, yf - 19]; { const p = P.holed(P.shape(P.rr(106.6, yf - yb, 4, 0, cy0)), [[[fx[0], fx[1]], [fx[0], fx[2]], [-fx[0], fx[2]], [-fx[0], fx[1]]]], 1.2, BODY, .1); put(u, p, 0, 0, -1.2); }
    { const L = fx[2] - fx[1], c = (fx[1] + fx[2]) / 2, d = 11; put(u, bx(33, L + .6, .6, LOW), 0, c, -d); for (const q of [-1, 1]) { put(u, bx(.6, L + .6, d, LOW), q * 16.5, c, -d / 2); put(u, bx(33, .6, d, LOW), 0, q < 0 ? fx[1] - .3 : fx[2] + .3, -d / 2); }
      const j = rj11(); put(u, j, -2, fx[1] + 13, -d + .6); part('rj', j);
      const c1 = new T.Group; for (const q of [-1, 1]) put(c1, P.cross(2.2), q * 8.6, 0, 1); const arch = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI; arch.push([Math.cos(t) * 5.6, Math.sin(t) * 5]); } const inn = arch.map(([x, y]) => [x * .8, y * .76]).reverse(), b = pl([[11, 0], [11, 1.1], [5.8, 1.1], ...arch.slice(1, -1), [-5.8, 1.1], [-11, 1.1], [-11, 0], ...inn], 4.6, META, .15), h = new T.Group; b.rotation.x = Math.PI / 2; put(h, b, 0, 2.3, 0); c1.add(h); put(u, c1, -2, fx[2] - 11, -d + .6); part('clamp', c1); }
    for (const x of [-44, 44]) for (const y of [yb + 9, yf - 9]) put(u, cy(6.2, 4, P.dark('#1c1e20', .9), { top: 5 }), x, y, 0);
    const at = (o, x, z, y = 0) => put(g, o, x, -z * F, y), key = (n, x, z, r) => { const [b, c] = button(r, 2.4); at(b, x, z); part(n, c); press(c, n); }, T1 = (t, x, z, h) => at(P.text(t, h, { color: INK, w: 600 }), x, z, .08);
    key('next', -40.6, 2.5, 8.4); key('prev', -30.6, -17.9, 8.4); key('top', -14.7, -33.9, 8.4); key('reverse', 22, -33.8, 8.4); key('f1', 39.1, -18, 7.1); key('f2', 45.2, 2.4, 7.1);
    { const l = new T.Group, m = lens(); l.add(rg(2.1, 1.35, .4, EDGE)); l.add(cy(1.35, .8, m, { top: 1 })); at(l, 30.5, -43); part('led', l); k.screens.push(S => lit(m, S.led == 'red' ? '#ff2a1c' : S.led == 'green' && '#28d060')); }
    T1('NEXT', -55.2, .6, 2.2); T1('PREV', -45.2, -19.8, 2.2); T1('RUN ORDER TOP', -38.3, -36.6, 1.7); T1('REVERSE', 39.3, -34.8, 2); T1('F1', 50.6, -18.9, 2); T1('F2', 57.2, 1.4, 2);
    at(tri([[-28.4, -4.4], [-18.8, -4.4], [-23.5, -8.8]]), 0, 0); at(tri([[-19.2, 16], [-10.3, 16], [-14.7, 20]]), 0, 0); at(tri([[-3.9, 30.6], [4.1, 30.5], [.2, 34.5]], [.2, 34.7]), 0, 0);
  }

  if (id == 'mfc' || id == 'wfc') { /* wfc = the wireless model of the same foot control, used by ../autoscript-wsc-wfc/ */
    const wf = id == 'wfc';
    all.position.y = -40 * s; const side = (pts, x0, x1, m, b = 0) => { const o = pl(pts.map(([z, y]) => [-z, y]), x1 - x0, m, b); o.rotation.y = Math.PI / 2; o.position.x = x0 * s; all.add(o); return o; };
    /* housing on the right */
    side([[-119, 0], [128, 0], [128, 4.4], [126.6, 5.4], [-48, 65.2], [-54, 66.4], [-119, 66.4]].map(([z, y]) => [z, y]).reverse(), 10, 103, BODY, 2);
    { const top = bx(93, 26, 2, BODY), g = k.face(all, 'top', 0, 66.6 * s, 0); put(g, top, 56.5, 133, -1.1); for (const x of [10, 101]) side([[-119, 66.5], [-146, 66.5], [-128, .4], [-119, .4]].reverse(), x, x + 2, BODY); if (!wf) part('guard', top, { zoom: 6 });
      for (let i = 0; i < 4; i++) { const z = -123.5 - i * 5.3, m = P.dark('#0f1112', .8); for (const [x, w] of [[16, 9], [56.5, 62], [97, 9]]) { const o = bx(w, 1.1, .12, m); put(g, o, x, -z, 0); } for (const [y, h] of [[60.5, 9], [31 + i * 4.5, 44 - i * 9]]) for (const x of [9.93, 103.07]) { const o = k.box(.12 * s, h * s, 1.1 * s, m); o.position.set(x * s, y * s, z * s); all.add(o); } } }
    const slope = z => 4.4 + .344 * (128 - z), tilt = Math.atan(.344);
    { const g = new T.Group, cap = new T.Group; g.position.set(56.5 * s, (slope(4) + .1) * s, 4 * s); g.rotation.x = tilt - Math.PI / 2; all.add(g); g.add(rg(6.8, 5.2, 1.4, EDGE)); cap.add(cy(5.2, 5.4, KEY)); put(cap, cy(5.2, .8, KEY, { top: 4.5 }), 0, 0, 5.4); g.add(cap); part('reverse', cap); k.screens.push(S => cap.position.z = -(S.rev || 0) * 3 * s); }
    { const g = k.face(all, 'top', 56.5 * s, 66.45 * s, -89 * s), m = lens(), l = new T.Group; l.add(rg(4.3, 2.8, .6, EDGE)); l.add(cy(2.8, 1.5, m, { top: 2 })); g.add(l); part('led', l); k.screens.push(S => lit(m, wf ? S.led && '#e8f2f4' : S.led == 'red' ? '#ff2a1c' : S.led == 'green' && '#28d060')); }
    /* foot pedal on the left: a slotted plate over a tray */
    const e = Math.atan(.285), pv = [9.5, 120.5], hinge = new T.Group, pe = new T.Group; hinge.position.set(-47.5 * s, pv[0] * s, pv[1] * s); all.add(hinge); hinge.add(pe); pe.rotation.x = e - Math.PI / 2; const L = z => (pv[1] - z) / Math.cos(e);
    const hw = [[120.5, 52.5], [119, 54.6], [116, 55.6], [57, 55.8], [55, 54.6], [53.6, 50], [50, 47.6], [45, 48.4], [9, 51.2], [-28, 54.4], [-66, 56], [-120, 56], [-133, 55.6], [-136.4, 54], [-138.4, 51]], arc = Array.from({ length: 15 }, (_, i) => { const x = 48 - i * 48 / 7; return [x, L(-139 - 8.2 * (1 - (x / 48) ** 2))]; }), yf = L(100), rt = [[55.7, yf], ...hw.filter(h => h[0] < 100).map(([z, x]) => [x, L(z)])], out = [...rt, ...arc, ...rt.slice().reverse().map(([x, y]) => [-x, y])];
    const slot = (x, y, w, h) => P.rr(w, h, 5, x, y, 6), hs = [slot(0, L(78), 70, 10), slot(0, L(58), 70, 10), ...[[25.5, 1, -75], [0, 1, -117], [-25.5, 1, -75]].map(([x, a, b]) => slot(x, (L(a) + L(b)) / 2, 10, L(b) - L(a)))];
    const plate = sheet(out, 3, DECK, hs, .7); pe.add(plate); const W = Q.line([...hw].reverse().map(([z, x]) => [z, x - 1])), y0 = L(-138), y1 = yf + 3; { const hx = Q.line([...hw].reverse()), R = []; for (let i = 0; i <= 10; i++) { const y = yf * i / 10, w = hx(pv[1] - y * Math.cos(e)), z = -5 * (1 - y / yf) ** 1.6; R.push([[-w, y, z], [w, y, z], [w, y, z - 3], [-w, y, z - 3]]); } const lip = new T.Group; lip.add(Q.skin(R, DECK)); plate.add(lip); } pe.add(tub(y0, y1, y => W(pv[1] - y * Math.cos(e)), y => -7 - 17 * Math.max(0, (y - 20) / (y0 - 20)), -4.5, P.dark('#2a2d30', .7)));
    part('pedal', plate, { zoom: 10, at: [0, L(-20) * s, .2 * s] }); k.screens.push(S => hinge.rotation.x = (S.pedal || 0) * .04);
    side([[-121, 0], [114, 0], [114, 2.6], [-121, 2.6]].reverse(), -98, 10, LOW, .3); side([[-121, 2.6], [70, 2.6], [70, 4.5], [-121, 36]].reverse(), -98, -14.3, LOW, .3);
    if (!wf) {
    /* sockets, seen from behind */
    const r = k.face(all, 'right', 56.5 * s, 0, -121.2 * s); r.rotation.set(0, Math.PI, 0); r.position.set(56.5 * s, 0, -121.2 * s); put(r, bx(88, 63.5, .4, LOW), 0, 32.5, -.2);
    const so = (n, o, x, y) => { put(r, o, 56.5 - x, y, .2); part(n, o); }; so('dcin', dc(), 85, 41); so('serial', P.de9(), 82, 21); so('rj', rj11(), 60, 31); so('cnet', P.bnc(17), 37, 34); { const o = cy(1.6, .3, HOLE); put(r, o, 56.5 - 67, 53, .2); }
    } else {
      /* rear panel, antenna and battery drawer of the wireless model: rear drawing on page 16 and detail on page 4 of its guide */
      const W3 = WPARTS(k, P, s), r = new T.Group; r.rotation.y = Math.PI; r.position.set(56.5 * s, 0, -121.2 * s); all.add(r); put(r, bx(89, 63.5, .4, LOW), 0, 32.5, -.2); const X = x => 56.5 - x;
      { const t = pl([...Q.arc(-10, 4, 5, 180, 270, 6), ...Q.arc(10, 4, 5, 270, 360, 6), [15, 7.2], [-15, 7.2]], .8, LOW, .1); put(r, t, X(61.6), 47.5, .2); put(r, P.cross(2.4), X(61.3), 51, 1); const u = pl([[-3.9, -9.6], [0, -9.6], ...Q.arc(0, -5.7, 3.9, -90, 0, 6), ...Q.arc(0, 4.7, 3.9, 0, 90, 6), [-3.9, 8.6]], .8, LOW, .1); put(r, u, X(96.5), 9.8, .2); put(r, P.cross(2.4), X(96.8), 11.6, 1); for (const x of [89.1, 33.4]) put(r, P.cross(2.4), X(x), 19.4, .2); }
      const sw = W3.slide(12.7, 6, 5.4, 'power', S => S.power); put(r, sw, X(76.3), 20, .2); part('power', sw, { zoom: 4 });
      const ro = W3.rotary(5.6, 4); put(r, ro, X(59.6), 20.9, .2); part('chan', ro, { zoom: 4 });
      const f = k.face(all, 'right', 103 * s, 0, 0); f.rotation.y = Math.PI / 2; const an = W3.elbow(17.5); put(f, an, 106, 48.7, 0); part('ant', an.rod, { zoom: 9, n: [1, .2, .4], at: [0, 55 * s, 0] });
      const b = new T.Group; b.add(P.holed(P.shape([[-23, 0], [-15, -11.2], [15, -11.2], [23, 0], [15, 11.2], [-15, 11.2]]), [P.rr(24, 17.4, .8).reverse()], 1.2, P.PLB, .2)); const dr = new T.Group; dr.add(bx(23.2, 16.6, .9, P.dark('#1b1e20', .5))); put(dr, bx(6, 2.4, .5, HOLE), 0, -7, .6); b.add(dr); for (const x of [-18.2, 18.2]) put(b, cy(1.6, .2, HOLE), x, 0, 1.2); put(f, b, -47, 12, 0); part('batt', b, { zoom: 5 });
    }
  }

  if (id == 'scb') {
    const H = 43, t = 2.6; all.position.y = -21 * s; const g = new T.Group; all.add(g);
    /* one bent sheet: top, back and bottom */
    { const o = [], i = [], q = (cx, c, r, a, b) => Q.arc(cx, c, r, a, b, 8); const outer = [[-80, 0], ...q(82, 8, 8, -90, 0), ...q(82, H - 8, 8, 0, 90), [-80, H]], inner = [[-80, H - t], ...q(82, H - 8, 8 - t, 90, 0), ...q(82, 8, 8 - t, 0, -90), [-80, t]]; const b = pl([...outer, ...inner], 260, BODY, .15); b.rotation.y = Math.PI / 2; b.position.x = -130 * s; g.add(b); }
    const f = [[130, 10.2], [-130, 10.2], ...Q.arc(-124, 6, 6, 180, 270, 6), ...Q.arc(124, 6, 6, 270, 360, 6)];
    for (const y of [t, H]) { const o = pl(f, t, BODY, .15), h = new T.Group; put(h, o, 0, -90, -t); h.rotation.x = -Math.PI / 2; h.position.y = y * s; g.add(h); }
    const box = bx(256.5, H - 2 * t, 174, LOW); put(g, box, 0, H / 2, 0);
    const top = k.face(g, 'top', 0, H * s, 0); for (const [x, b] of [[64.4, 13.4], [181.2, 13.4], [21.6, 67.8], [21.6, 155], [249, 67.8], [249, 155]]) { put(top, cy(2.5, .1, HOLE), x - 130, b - 90, .02); }
    const F = new T.Group; g.add(F); F.position.set(-128.25 * s, 5 * s, 87 * s); const so = (n, o, x, y, q) => { put(F, o, x, y, 0); part(n, o, q); };
    { const inp = new T.Group; for (let i = 0; i < 5; i++) put(inp, P.bnc(18), 19 + i * 21.25, 12.6, 0); F.add(inp); part('inputs', inp, { zoom: 7 }); so('loop', P.bnc(18), 125.2, 12.6); }
    so('serial', P.de9(), 160.5, 13.4); { const l = new T.Group; l.add(rg(3.6, 2.5, 3.2, NI)); l.add(cy(2.5, 2.4, P.WHT)); so('led', l, 160, 26); }
    const m = new T.Group; put(F, m, 217.4, 16.4, 0); m.add(rb(63, 32, 3, 1.6, P.PLB, .3));
    { const sw = new T.Group; sw.add(rb(20, 25, 1, .6, P.BLK)); const w = new T.Group;  const cap = bx(17, 21, 3, P.dark('#2a2c2e', .4)); w.add(cap); cap.position.z = 1.5 * s; put(w, P.flat(bx(.7, 4, .05, P.ink(INK))), 0, 5.6, 3.02); put(w, P.flat(rg(2, 1.5, .05, P.ink(INK))), 0, -5.6, 3.02); put(sw, w, 0, 0, .6); put(m, sw, -17.3, 0, 3); part('power', sw); k.screens.push(S => w.rotation.x = S.power ? -.13 : .13); }
    { const f = new T.Group; f.add(rb(11.4, 25, .8, .4, P.dark('#2c2f31', .5))); for (const y of [-13, 13]) put(f, bx(4, 1.6, .8, P.dark('#2c2f31', .5)), 0, y, 0); put(m, f, .2, 0, 3); part('fuse', f); }
    { const i = P.iec(); i.scale.set(.86, .86, 1); put(m, i, 18.6, 0, 2.2); part('mains', i); }
  }
  P.backlight(k.scene); P.finish(all);
}

/* Parts of the wireless models, in millimetres. Antenna measured from the drawings of the receiver on page 5 of the wireless guide: 119 mm from its base to the tip. */
function WPARTS(k, P, s) {
  const T = k.T, { cy, rg, bx, put, pl, HOLE, NI } = P, RUB = P.dark('#141618', .6), W = {};
  W.rod = () => { const p = [[0, 0], [3.9, 0], [3.9, 6.8], [3.55, 7.2], [3.75, 10.4], [3.15, 17.4], [2.8, 17.8], [2.8, 20.2], [2.65, 20.4], [2.8, 20.6], [2.8, 23], ...Array.from({ length: 11 }, (_, i) => [2.5, 23.4 + i * 7.9]), [3.8, 102.4], [3.9, 103]]; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push([3.9 * Math.cos(a), 115.1 + 3.9 * Math.sin(a)]); } const g = new T.Group, v = p.map(([x, y]) => new T.Vector2(Math.max(x, .001) * s, y * s)), add = (a, b) => g.add(k.mesh(new T.LatheGeometry(v.slice(a, b + 1), 40), RUB)); add(0, 11); for (let i = 11; i < 21; i++) add(i, i + 1); add(21, v.length - 1); return g; }; /* short pieces, so that a name arrow can point at the rod itself */
  /* z = out of the panel, y = up */
  W.elbow = d => { const g = new T.Group, h = cy(6, 2.2, NI, { seg: 6 }); g.add(h); put(g, cy(4.6, 3, NI), 0, 0, 2.2); put(g, cy(5, 4.6, NI, { seg: 6 }), 0, 0, 5.2); put(g, cy(3.6, d - 12.5, NI), 0, 0, 9.5); put(g, bx(7.4, 9, 7.4, P.dark('#3a3e42', .45)), 0, 0, d); put(g, cy(1.5, .2, HOLE), 0, 0, d + 3.7); const r = W.rod(); r.position.set(0, 4.5 * s, d * s); g.add(r); g.rod = r; return g; };
  W.slide = (w, h, kw, key, on) => { const g = new T.Group; g.add(P.holed(P.shape(P.rr(w, h, .3)), [P.rr(w - 1.2, h - 1.2, .2).reverse()], .4, P.dark('#0d0f10', .5), .05)); g.add(bx(w - 1, h - 1, .1, HOLE)); const c = new T.Group, m = P.dark('#54595d', .5); c.add(bx(kw, h - 1.6, 2.6, m)); for (let i = 0; i < 4; i++) put(c, bx(.35, h - 1.8, .3, P.dark('#24272a', .5)), -kw / 2 + (i + 1) * kw / 5, 0, 1.4); c.position.z = 1.3 * s; g.add(c); k.screens.push(S => c.position.x = (on(S) ? 1 : -1) * (w - 1.4 - kw) / 2 * s); return g; };
  /* 16 way switch: 0 to F clockwise; top = the mark that stands at the top */
  W.rotary = (r, top, wells = true) => { const g = new T.Group, m = P.dark('#1a1d1f', .5), I = '#e6e8e9'; if (wells) g.add(rg(r, r * .9, .5, P.dark('#0d0f10', .5))); g.add(cy(r * .9, .3, m)); [...'0123456789ABCDEF'].forEach((c, i) => { const a = Math.PI / 2 - (i - top) * Math.PI / 8, t = P.text(c, r * .24, { color: I, w: 600 }), o = new T.Group; o.add(t); o.rotation.z = a - Math.PI / 2; put(g, o, Math.cos(a) * r * .69, Math.sin(a) * r * .69, .32); }); const d = new T.Group; d.add(cy(r * .5, .5, P.dark('#54595d', .5))); const q = r * .5, ar = pl([[-.14, -.72], [.14, -.72], [.14, .1], [.42, .1], [0, .74], [-.42, .1], [-.14, .1]].map(([x, y]) => [x * q, y * q]), .1, HOLE); put(d, ar, 0, 0, .5); put(g, d, 0, 0, .3); k.screens.push(S => d.rotation.z = -((S.chan || 0) - top) * Math.PI / 8); return g; };
  /* USB type B socket: metal plate w x h, opening with cut upper corners, tongue inside */
  W.usbb = (w, h) => { const g = new T.Group, o = [[-4.2, -3.9], [4.2, -3.9], [4.2, 2], [2.4, 3.9], [-2.4, 3.9], [-4.2, 2]]; g.add(P.holed(P.shape(P.rr(w, h, .4)), [o.slice().reverse()], 1, NI, .1)); g.add(pl(o, .1, HOLE)); put(g, bx(5.4, 3, 1, P.dark('#e4e6e6', .5)), 0, .2, .5); for (const [x, y] of [[-1.3, 1.75], [1.3, 1.75], [-1.3, -1.35], [1.3, -1.35]]) put(g, bx(.9, .15, .9, P.GOLD), x, y, .55); return g; };
  return W;
}
