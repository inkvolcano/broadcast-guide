/* 3D model of the Autoscript HC-IP. Millimetres, 1 mm = .05 units; x = right for the operator, y = up from the desk, front (towards the operator) = +z.
   Size 134 x 230 x 42 mm (page 11). Outline and buttons from the top view on page 4, heights and rear panel from the drawing on page 5, shape of the top from the drawing on page 6, finish from the cover photo. */
function HCIP(k) {
  const T = k.T, s = .05, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE } = P, all = new T.Group; k.scene.add(all); all.position.y = -15 * s;
  const GLOSS = P.dark('#0c0d0f', .25, { clearcoat: .35, clearcoatRoughness: .15 }), MATT = P.dark('#1c1e20', .6), KNOB = P.dark('#1b1c1e', .5), PANEL = P.dark('#141517', .6), INK = '#e6e8e9';
  const wide = Q.line([[-111, 53.5], [-98, 60], [-81, 64.8], [-60, 66.6], [-40, 67], [-26, 67], [0, 65.6], [28, 62.4], [64, 57], [111, 47]]);
  const mid = Q.line([[-115, 30.3], [-70, 28.4], [-27, 24.4], [0, 21.6], [40, 17], [80, 11.6], [115, 6.2]]), edge = Q.line([[-115, 21], [-85, 21], [-69, 20.4], [-60, 16.6], [-50, 12], [-38, 8.8], [-27, 7.5], [40, 7], [115, 6.2]]);
  const H = (x, z) => { const q = x / wide(z), m = mid(z); return m - (m - edge(z)) * q * q; };
  const back = q => -116 + 3.8 * q * q, seam = q => -30 + 4.4 * q * q, front = q => 116 - 4 * q * q, span = (a, b) => (q, t) => { const z = a(q) + (b(q) - a(q)) * t; return [q * wide(z), z]; };
  const open = q => 27 - 5.4 * (q / 50) ** 2, wallFoot = (x, z, side) => side == 'back' && Math.abs(x) < 50 ? open(x) : 0, us = [-1, -.965, -.938, -.935, ...Array.from({ length: 27 }, (_, i) => -.9 + i * 1.8 / 26), .935, .938, .965, 1];
  all.add(Q.slab({ plan: span(back, q => seam(q) - .5), H, base: wallFoot, lean: h => h * .11, r: 2.2, m: GLOSS, us, nt: 40, floor: false }));
  all.add(Q.slab({ plan: span(q => seam(q) + .5, front), H, lean: (h, side) => side == 'back' ? 0 : h * .11, r: 1.1, m: MATT, nt: 34, floor: false }));
  all.add(Q.slab({ plan: span(q => back(q) + 9, q => front(q) - 3), H: (x, z) => H(x, z) - 1.4, lean: h => h * .11 + 1.2, r: .5, m: PANEL, nt: 24 }));

  /* rear, seen from behind: x from the middle, height above the desk (page 5) */
  const zr = -106.6, r = k.face(all, 'right', 0, 0, zr * s), out = [[-49.5, .3], [49.5, .3]]; for (let i = 0; i <= 20; i++) { const x = 49.5 - i * 4.95; out.push([x, open(x) + 1]); }
  put(r, pl(out, .8, PANEL), 0, 0, 0);
  const part = (id, o, x, y, q) => { put(r, o, x, y, .8); k.part(id, o, { zoom: 5, ...q }); };
  { const g = new T.Group; g.add(rg(1.9, 1.35, .3, P.PLB)); g.add(cy(1.35, .2, HOLE)); part('reset', g, -32, 11); }
  const lamp = c => { const g = new T.Group; g.add(rg(2, 1.5, .4, P.PLB)); g.add(cy(1.5, .7, new T.MeshStandardMaterial({ color: P.C(c), emissive: P.C(c), emissiveIntensity: .35, roughness: .4 }))); return g; };
  part('data', lamp('#e9a90c'), -20, 14.6); part('link', lamp('#1fa04b'), -20, 9.4);
  { const g = new T.Group; g.add(rb(20, 16.5, .5, .4, P.PLB)); const j = P.rj45(1); j.scale.set(.86, 1.05, 1); put(g, j, 0, 0, .5); part('poe', g, 20, 13.6); }

  /* top: places from the drawing on page 4. The top follows the surface, so everything sits on it */
  const X = a => (a - 402) * .241, Z = a => (a - 585) * .241, on = (x, z, d) => Q.on(all, H, x, z, d);
  const key = (id, pts, txt, sym) => { const c = [pts.reduce((q, p) => q + X(p[0]), 0) / 4, pts.reduce((q, p) => q + Z(p[1]), 0) / 4], g = on(c[0], c[1], 0), o = pts.map(p => [X(p[0]) - c[0], c[1] - Z(p[1])]), rim = o.map(([x, y]) => [x * 1.05, y * 1.07]), cap = new T.Group; put(g, pl(rim, .35, P.dark('#08090a', .5), .15), 0, 0, 0); put(cap, pl(o, 2.5, GLOSS, .5), 0, 0, 0); g.add(cap);
    const W = P.ink(INK), t = P.text(txt, 2.9, { color: INK, w: 700 }), tri = p => P.flat(k.mesh(new T.ShapeGeometry(P.shape(p)), W)); W.side = T.DoubleSide;
    if (sym == 'u') { put(cap, t, 0, 3, 2.56); put(cap, P.flat(bx(5.6, .45, .04, W)), 0, .6, 2.55); put(cap, tri([[-2.4, -3.9], [2.4, -3.9], [0, -.5]]), 0, 0, 2.57); }
    else { const d = sym == 'l' ? -1 : 1; put(cap, t, -d * 2.4, 0, 2.56); put(cap, tri([[d * 4.2, 2.3], [d * 4.2, -2.3], [d * 7.8, 0]]), 0, 0, 2.57); }
    k.part(id, cap, { zoom: 5 }); k.screens.push(S => cap.position.z = (S.press == id ? -1.2 : 0) * s); };
  key('prev', [[266, 231], [347, 228], [347, 271], [256, 276]], 'PREV', 'l'); key('top', [[360, 228], [444, 228], [444, 271], [360, 271]], 'TOP', 'u'); key('next', [[457, 228], [538, 231], [548, 276], [457, 271]], 'NEXT', 'r');
  for (const [id, d] of [['f1', -1], ['f2', 1]]) { const g = on(d * 47.4, Z(380), 0), a = d * .06, o = [[-9.6 , 4.6 - d * .9], [9.6, 4.6 + d * .9], [9.6, -4.6 + d * .9], [-9.6, -4.6 - d * .9]]; const frame = pl(o.map(([x, y]) => [x * 1.05, y * 1.12]), .25, P.dark('#050606', .4)), glass = new T.MeshPhysicalMaterial({ color: '#18221c', roughness: .2, metalness: 0, reflectivity: .3, emissive: '#ffffff', emissiveIntensity: 0 }), w = pl(o, .45, glass); g.add(frame); g.add(w); k.part(id, w, { zoom: 5 }); k.screens.push(S => glass.emissiveIntensity = S.press == id || S.light == 'once' ? .8 : 0); }
  { const g = on(0, Z(208), .05), m = new T.MeshBasicMaterial({ color: '#23272c' }), o = P.flat(rb(8.8, 1.9, .12, .95, m)); g.add(o); const n = Q.name(30, '#1f3fd0'); on(X(362), Z(160), .12).add(n); on(X(528), Z(163), .12).add(Q.badge(13, INK)); k.part('status', o, { zoom: 5 });
    k.screens.push(S => m.color.copy(P.C(S.light == 'blue' || S.blink && (S.light == 'flash' || S.light == 'once') ? '#2f8dff' : '#23272c'))); }

  /* scroll wheel */
  const wheel = new T.Group, turn = new T.Group; wheel.position.set(0, 22.6 * s, -30 * s); wheel.rotation.x = -Math.PI / 2; all.add(wheel); wheel.add(turn);
  const prof = [[25, 0], [25, 1.8], [24.4, 4], [23.7, 9], [23, 15.2], [22.4, 17.2], [21, 18.4], [18.4, 19], [17.6, 19.1], [17.2, 18.6], [0, 18.6]].map(([a, b]) => new T.Vector2(a * s, b * s)), body = k.mesh(new T.LatheGeometry(prof, 72), KNOB); body.rotation.x = Math.PI / 2; turn.add(body);
  { const n = rb(1.1, 3.6, .5, .5, P.ink('#d7dadc')); put(turn, n, 0, 20.2, 18.5); }
  k.part('wheel', turn, { zoom: 8, at: [15 * s, -14 * s, 15 * s] }); k.screens.push(S => turn.rotation.z = -(S.turn || 0) * 2.3);
  P.backlight(k.scene); P.finish(all);
}
