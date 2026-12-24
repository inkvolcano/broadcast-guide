/* 3D model of the Teradek VidiU Go. Millimetres; x = left to right seen from the front, y = up, front towards +z, from the middle.
   Size 124 x 80 x 33 mm from the reference guide, page 32. Rear measured in the photo on page 4; front in the photos on pages 1, 4, 6 and 7. */
function VidiUGo(k) {
  const T = k.T, s = .06, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root);
  const L = 58.3, Z = 39.7, H = 15.7, R = 3.6, INK = '#dfe2e3', BODY = P.dark('#0d0f11', .55), GLS = P.dark('#040405', .12), RIB = P.dark('#101214', .6), SIL = k.mat('#8d9294', { metalness: .75, roughness: .42 }), HOLE = P.ink('#050506'), sh = P.shape;
  const arc = (cx, cy0, r, a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [cx + Math.cos(t) * r, cy0 + Math.sin(t) * r]; }), PI = Math.PI;
  /* body: one profile, drawn along x. On the 'rear' face x runs from front to back */
  const S0 = k.face(root, 'rear', -L * s, 0, 0); S0.add(P.pl(P.rr(2 * Z, 2 * H, R), 2 * L, BODY));
  { const r = R + .12, e = .12, cut = -Z + 9; put(S0, P.pl([[cut, H + e], ...arc(-Z + R, H - R, r, PI / 2, PI), ...arc(-Z + R, -H + R, r, PI, 1.5 * PI), [cut, -H - e]], 2 * L, GLS), 0, 0, 0); }
  for (const x of [-46, 46]) for (const z of [-27, 27]) { const f = k.face(root, 'bottom', x * s, -H * s, z * s); f.add(cy(4, 1.2, P.dark('#0a0a0b', .9), { top: 3.4 })); }
  /* end plates: silver rim with the detachable ribbed plate in it */
  const clip = (pts, a, b, c) => { const o = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], d = a * p[0] + b * p[1] - c, e = a * q[0] + b * q[1] - c; if (d <= 0) o.push(p); if (d * e < 0) { const t = d / (d - e); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
  for (const d of [1, -1]) { const F = k.face(root, d > 0 ? 'rear' : 'front', d * L * s, 0, 0), w = 73.4, h = 25.4;
    F.add(P.holed(sh(P.rr(2 * Z + .6, 2 * H + .6, R + .3)), [P.rr(w, h, 2).reverse()], 3.7, SIL, .7)); F.add(rb(w - .1, h - .1, 1, 2, HOLE));
    const g = new T.Group; g.add(rb(w - .8, h - .8, 1.2, 1.8, RIB)); for (let i = -14; i <= 14; i++) { const x = i * 3.3, q = clip(clip(clip(clip([[x - 14, -16], [x - 11.9, -16], [x + 14, 16], [x + 11.9, 16]], 1, 0, w / 2 - 1), -1, 0, w / 2 - 1), 0, 1, h / 2 - 1), 0, -1, h / 2 - 1); if (q.length > 2) put(g, P.pl(q, 1.2, RIB, .3), 0, 0, 1.2); }
    k.part('plate', g, { zoom: 7 }); put(F, g, 0, 0, .9); k.extra('node', g, true); }
  /* front */
  const FR = k.face(root, 'left', 0, 0, (Z + .13) * s), btn = (id, r, sym) => { const g = new T.Group; g.add(rg(r + .35, r - .15, .12, P.dark('#1b1c1e', .3))); const b = cy(r - .2, .5, GLS, { top: r - .7, seg: 64 }); g.add(b); sym(g); k.part(id, g, { press: .015, zoom: 4.6 }); return g; };
  const ink = (geo, c) => { const m = k.mesh(geo, P.ink(c || INK)); m.material.side = T.DoubleSide; return P.flat(m); }, line = (pts, w, c) => { const g = new T.Group; pts.slice(1).forEach((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = ink(new T.PlaneGeometry((l + w * .6) * s, w * s), c); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(g, m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }); return g; };
  put(FR, btn('power', 5.9, g => { put(g, ink(new T.RingGeometry(1.15 * s, 1.4 * s, 40, 1, PI / 2 + .55, 2 * PI - 1.1)), 0, 0, .56); put(g, line([[0, .1], [0, 1.7]], .28), 0, 0, .56); }), -50, 0, 0);
  put(FR, btn('cast', 5.9, g => put(g, ink(new T.CircleGeometry(1.45 * s, 40), '#c81d24'), 0, 0, .56)), -37.4, 0, 0);
  { const g = new T.Group; g.add(rg(9.95, 9.4, .12, P.dark('#1b1c1e', .3))); g.add(cy(9.4, .5, GLS, { top: 8.9, seg: 72 })); put(g, rg(4.6, 4.35, .06, P.dark('#1b1c1e', .3)), 0, 0, .5); put(g, cy(2.1, .15, GLS, { seg: 48 }), 0, 0, .5); put(g, ink(new T.RingGeometry(.75 * s, 1.02 * s, 40)), 0, 0, .7); for (let i = 0; i < 4; i++) { const a = i * PI / 2, q = line([[-.9, -.5], [0, .45], [.9, -.5]], .3), c = new T.Group; c.rotation.z = a; put(c, q, 0, 6, .56); g.add(c); } k.part('nav', g, { zoom: 4.6 }); put(FR, g, 39.7, 0, 0); }
  { const g = new T.Group, m = k.screen(55 * s, 13.75 * s, 1024, VG_OLED); put(g, rb(59, 17.4, .03, .4, P.dark('#020203', .2)), 0, 0, 0); put(g, m, 0, 0, .06); k.part('oled', g, { zoom: 5.4 }); put(FR, g, -1, 0, 0); }
  /* top: status icons in the glossy strip, names */
  const TP = k.face(root, 'top', 0, (H + .14) * s, 0), ty = z => -z, tag = (id, x, g) => { put(g, P.flat(k.mesh(new T.PlaneGeometry(7 * s, 4.4 * s), P.ink('#050506'))), 0, 0, -.01); k.part(id, g, { zoom: 4.4, az: 0, el: -.25 }); put(TP, g, x, ty(33.4), .02); };
  { const g = new T.Group; put(g, line([[-1.9, 1], [.9, 1], [.9, -1], [-1.9, -1], [-1.9, 1]], .22), 0, 0, .02); put(g, line([[.9, .35], [1.9, .9], [1.9, -.9], [.9, -.35]], .22), 0, 0, .02); tag('lvid', -10, g); }
  { const g = new T.Group, p = [...arc(-1.25, -.35, .65, 1.5 * PI, .55 * PI, 6), ...arc(-.2, .15, .95, .9 * PI, .2 * PI, 8), ...arc(1.2, -.3, .7, .55 * PI, -.5 * PI, 8)]; p.push(p[0]); put(g, line(p, .22), 0, 0, .02); tag('lnet', -.3, g); }
  { const g = new T.Group; put(g, ink(new T.CircleGeometry(1.25 * s, 32), '#d1202a'), 0, 0, .02); tag('lcast', 9.5, g); }
  put(TP, P.text('TERADEK', 6, { color: INK, w: 700 }), 0, ty(0), -.1); put(TP, P.text('VidiU GO', 3.4, { color: INK, w: 600 }), 46, ty(26.5), -.1);
  /* rear. x runs left to right seen from the rear; positions from the photo, 8.53 dots per mm */
  const RC = k.face(root, 'right', 0, 0, -Z * s), add = (id, o, x, y, z = 0, zoom = 4.2) => { k.part(id, o, { zoom }); put(RC, o, x, y, z); }, tx = (t, h, x, y) => put(RC, P.text(t, h, { color: INK, w: 600 }), x, y, .06);
  const sma = () => { const b = new T.Group; b.add(cy(5.2, .5, P.GOLD, { seg: 40 })); put(b, cy(4.6, 1.8, P.GOLD, { seg: 6 }), 0, 0, .5); for (let j = 0; j < 8; j++) put(b, rg(3.2, 2.3, .5, P.GOLD), 0, 0, 2.3 + j * .85); put(b, rg(2.95, 2.2, 7, P.GOLD), 0, 0, 2.2); put(b, cy(2.2, .1, HOLE), 0, 0, 2.4); put(b, cy(1.8, 5.6, P.WHT), 0, 0, 2.4); put(b, cy(.55, .2, HOLE), 0, 0, 8); return b; };
  add('wifi', sma(), -48.8, -1.4); add('wifi', sma(), 49.1, -1.4);
  add('hdmi', P.hdmi(), -31, -2.9); tx('HDMI', 1.5, -31, -8.8);
  { const b = P.bnc(12), g = new T.Group; b.scale.setScalar(.82); g.add(b); add('sdi', g, -12.8, -.6); tx('3G-SDI', 1.5, -12.6, -8.8); }
  { const g = new T.Group, b = P.rj45(); b.scale.x = -1; g.add(b); add('eth', g, 6.7, -.9); } { const g = line([[-1.2, .7], [-1.9, 0], [-1.2, -.7]], .24), h = line([[1.2, .7], [1.9, 0], [1.2, -.7]], .24); put(RC, g, 6.7, -8.8, .06); put(RC, h, 6.7, -8.8, .06); for (const x of [-.7, 0, .7]) put(RC, ink(new T.CircleGeometry(.2 * s, 12)), 6.7 + x, -8.8, .06); }
  add('usbc', P.usbc(), 29.3, 2.6); tx('TYPE-C', 1.3, 29.3, -.1);
  const jk = () => { const b = new T.Group; b.add(rg(3.3, 2.9, .1, P.PLB)); b.add(rg(2.9, 1.8, .5, P.GOLD)); b.add(cy(1.8, .06, HOLE)); return b; };
  add('mic', jk(), 23.6, -4.2); add('phones', jk(), 35, -4.2);
  { const g = new T.Group; put(g, ink(k.shape ? new T.ShapeGeometry(sh(P.rr(.9, 1.7, .45))) : 0), 0, .4); put(g, line([[-.8, .2], [-.8, -.2], [-.4, -.75], [.4, -.75], [.8, -.2], [.8, .2]], .18)); put(g, line([[0, -.75], [0, -1.3]], .18)); put(RC, g, 23.6, -8.8, .06); }
  { const g = new T.Group; put(g, line(arc(0, -.1, 1.05, PI, 0, 12), .2)); for (const x of [-1.05, 1.05]) put(g, ink(new T.PlaneGeometry(.55 * s, 1 * s)), x, -.6); put(RC, g, 35, -8.8, .06); }
  /* rod with a round top; w = lower radius */
  const RUB = P.dark('#0a0b0c', .75), rod = (l, r, r2) => { const g = new T.Group; g.add(cy(r, l, RUB, { top: r2 || r, seg: 32 })); put(g, k.mesh(new T.SphereGeometry((r2 || r) * s, 24, 14), RUB), 0, 0, l); return g; };
  /* accessory: the two WiFi antennas on the cover photo */
  { const g = new T.Group; RC.add(g); for (const x of [-48.8, 49.1]) { const b = new T.Group; put(b, cy(4.6, 9, RUB), 0, 0, 2.6); put(b, rb(9, 10, 8, 2, RUB, .6), 0, .5, 11.4); const u = k.group(b, 0, 3 * s, 15.4 * s); u.rotation.x = -PI / 2; const a = new T.Group; put(a, cy(4.6, 28, RUB, { top: 4, seg: 32 }), 0, 0, 0); put(a, rod(66, 4), 0, 0, 28); put(a, rg(4.2, 3.9, .7, P.dark('#050506', .9)), 0, 0, 82); u.add(a); k.part('want', b, { zoom: 14, el: .17 }); put(g, b, x, -1.4, 0); } k.extra('want', g); }
  /* accessory: VidiU Node on each side */
  { const N = new T.Group; root.add(N); const D2 = 38, U = 42, rc = 9, prof = [[0, 15.2], [3, 15], [6, 13], [9, 9.8], [13, 7], [18, 5.4], [24, 4.8], [U - 1.4, 4.6], [U, 3.2], [U, -11.4], [U - 1.4, -12.8], [14, -12.8], [8, -13], [4, -14.4], [2, -15.2], [0, -15.2]], top = u => { let i = 1; while (i < 8 && prof[i][0] < u) i++; const a = prof[i - 1], b = prof[i], t = Math.min(1, (u - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * t; };
    const lim = z => { const e = Math.abs(z) - (D2 - rc); return e <= 0 ? U : U - rc + Math.sqrt(Math.max(0, rc * rc - e * e)); }, zs = [-1, -.985, -.95, -.9, -.84, -.763, -.4, 0, .4, .763, .84, .9, .95, .985, 1].map(v => v * D2);
    for (const d of [1, -1]) { const g = new T.Group; const X = u => d * (L + 3.9 + u); let rings = zs.map(z => prof.map(([u, y]) => [X(Math.min(u, lim(z))), y, z])); if (d < 0) rings = rings.map(r => r.slice().reverse()); const ndark = P.dark('#0b0d0f', .6); ndark.side = T.DoubleSide; g.add(P.skin(rings, ndark));
      /* ribs over the top */
      const L0 = [], q = new T.Object3D; for (let i = -14; i <= 13; i++) for (let j = 0; j < 13; j++) { const u0 = 3 + j * 3, u1 = u0 + 3, z0 = i * 3.6 + u0 * .75, z1 = z0 + 2.25; if (Math.abs(z0) > D2 - 1.2 || Math.abs(z1) > D2 - 1.2 || u1 > lim(z1) - 1 || u1 > lim(z0) - 1) continue; const a = new T.Vector3(X(u0), top(u0), z0), b = new T.Vector3(X(u1), top(u1), z1); q.position.copy(a).add(b).multiplyScalar(.5 * s); q.lookAt(b.clone().multiplyScalar(s)); q.scale.set(1.5 * s, .9 * s, a.distanceTo(b) * 1.03 * s); q.updateMatrix(); L0.push(q.matrix.clone()); }
      const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), P.dark('#121518', .55), L0.length); L0.forEach((m, i) => im.setMatrixAt(i, m)); im.frustumCulled = false; g.add(im);
      k.part('node', g, { zoom: 10, el: .42, az: d * .55 }); N.add(g);
      /* antennas near the outer edge */
      for (const z of [-26, 26]) { const a = new T.Group, G = P.GOLD; a.add(cy(5.4, 1.4, G, { seg: 6 })); put(a, cy(4, 2.6, G), 0, 0, 1.4); put(a, cy(4.5, 9.5, G), 0, 0, 3.6); for (let i = 0; i < 24; i++) { const t = i * PI / 12, b = bx(.55, .55, 8, G); b.rotation.z = t; put(a, b, Math.cos(t) * 4.5, Math.sin(t) * 4.5, 8.2); } put(a, rod(48, 4.1, 3.7), 0, 0, 13); k.part('nant', a, { zoom: 10, el: -.95, az: d * .52 }); const f = k.face(N, 'top', X(U - 8) * s, 4.7 * s, z * s); f.add(a); }
      /* thumb screw: a wheel in the front end, close to the unit */
      { const f = k.face(N, 'left', X(5.6) * s, -1 * s, D2 * s), b = new T.Group, w = cy(6.2, 2.8, P.dark('#17191b', .5), { seg: 48 }), h = new T.Group; h.add(w); for (let i = 0; i < 28; i++) { const t = i * PI / 14, c = bx(.6, .6, 2.8, P.dark('#1d2022', .5)); c.rotation.z = t; put(h, c, Math.cos(t) * 6.2, Math.sin(t) * 6.2, 1.4); } h.rotation.y = d * PI / 2; h.position.set(-d * 1.4 * s, 0, -4 * s); b.add(h); k.part('thumb', b, { zoom: 6, az: d * .35, el: .14 }); f.add(b); } }
    k.extra('node', N); }
  P.backlight(root); P.finish(root);
}
