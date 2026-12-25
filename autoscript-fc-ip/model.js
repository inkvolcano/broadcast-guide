/* 3D model of the Autoscript FC-IP. Millimetres, 1 mm = .05 units; x = right, y = up from the floor, toe end of the pedal = +z.
   Size 195 x 232 x 63 mm (page 10). Outline from the top view on page 4, heights and connector side from the drawing on page 5, shape from the drawing on page 8, finish from the cover photo. */
function FCIP(k) {
  const T = k.T, s = .05, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE } = P, all = new T.Group; k.scene.add(all); all.position.set(-32 * s, -26 * s, 0);
  const BLK = P.dark('#121416', .55), LOW = P.dark('#0e1011', .65), PANEL = P.dark('#1a1c1e', .6), INK = '#e6e8e9', F = 2.3, X = a => (a - 389) * .2435, Z = a => (a - 550) * .2435;

  /* rear housing */
  const hw = Q.line([[-101, 60], [-94, 62.6], [-80, 64.6], [-60, 65.6], [-26, 66]]), back = q => -102.8 + 3.4 * q * q, hf = q => -38.5 + 3.6 * q * q, crown = Q.line([[-103, 61.8], [-38, 48.7]]);
  const HH = (x, z) => F + crown(z) - 3.6 * (x / 54) ** 2, open = x => F + 56 - 2.2 * (x / 48) ** 2, us = [-1, -.9, -.81, -.803, ...Array.from({ length: 25 }, (_, i) => -.76 + i * 1.52 / 24), .803, .81, .9, 1];
  all.add(Q.slab({ plan: (q, t) => { const z = back(q) + (hf(q) - back(q)) * t; return [q * hw(z), z]; }, H: HH, base: (x, z, side) => side == 'back' && Math.abs(x) < 48.4 ? open(x) : F, lean: (h, side) => side == 'front' ? (h - 48) * .25 : side == 'back' ? 0 : h * .1, r: 6.5, m: BLK, us, nt: 20, floor: false }));
  all.add(Q.slab({ plan: (q, t) => { const z = back(q) + 6 + (hf(q) - 2 - back(q) - 6) * t; return [q * (hw(z) - .8), z]; }, H: (x, z) => HH(x, z) - 1.6, base: () => F, lean: h => h * .1, r: 6.5, m: PANEL, nt: 8 }));

  /* pedal: turns about its back edge, under the housing */
  const pw = Q.line([[-44, 64.6], [-22, 65], [12, 62.4], [49, 57.2], [85, 49.8], [103, 45.4]]), pf = q => 103.4 - 3.2 * q ** 4, pc = Q.line([[-44, 48.3], [-18.7, 44.5], [84, 28.8], [104, 26.2]]), low = Q.line([[-44, 1], [-17, 1.4], [35, 7.6], [79, 13.6], [104, 17.8]]);
  const PH = (x, z) => F + pc(z) - 1.8 * (x / 37) ** 2 * Math.min(1, 37 / Math.max(37, Math.abs(x)) + .3), hinge = new T.Group, pedal = new T.Group, hy = F + 8, hz = -40; hinge.position.set(0, hy * s, hz * s); pedal.position.set(0, -hy * s, -hz * s); hinge.add(pedal); all.add(hinge);
  pedal.add(Q.slab({ plan: (q, t) => { const z = -44 + (pf(q) + 44) * t; return [q * pw(z), z]; }, H: PH, base: (x, z) => F + low(z), lean: (h, side) => side == 'back' ? 0 : h * .1, r: 3, m: BLK, nt: 36 }));
  const dots = (list, H, parent) => { const a = new T.TorusGeometry(2.5 * s, .7 * s, 8, 24), b = new T.SphereGeometry(2.5 * s, 20, 10, 0, 6.3, 0, 1.57); b.rotateX(Math.PI / 2); b.scale(1, 1, .72); const o = new T.Group; for (const g of [a, b]) { const m = new T.InstancedMesh(g, BLK, list.length); list.forEach(([x, z], i) => { const h = Q.on(all, H, x, z, .1); h.updateMatrix(); m.setMatrixAt(i, h.matrix); all.remove(h); }); m.castShadow = true; o.add(m); } parent.add(o); return o; };
  const grid = []; for (const x of [235, 296, 357, 419, 480, 542]) for (let i = 0; i < 8; i++) grid.push([X(x), Z(473 + i * 60.3)]);
  dots(grid, PH, pedal); k.part('pedal', pedal, { zoom: 10, n: [0, .97, .25], at: [20 * s, (PH(20, 45) + .5) * s, 45 * s] }); k.screens.push(S => hinge.rotation.x = (S.pedal || 0) * .062);

  /* base plate, feet and the arm with the button */
  all.add(Q.slab({ plan: (q, t) => { const z = -36 + (pf(q) + 36) * t; return [q * (pw(z) - .5), z]; }, H: () => F + 8, base: () => F, lean: h => h * .06, r: 1.4, m: LOW, nt: 24 }));
  for (const [x, z] of [[-48, -88], [48, -88], [-38, 84], [38, 84]]) { const f = cy(7, F, P.dark('#0c0d0e', .85)); f.rotation.x = -Math.PI / 2; f.position.set(x * s, 0, z * s); all.add(f); }
  const quad = (a, b, c, d) => (q, t) => { const e = (q + 1) / 2, m = (p, n) => p.map((v, i) => v + (n[i] - v) * e), i = m(a, b), j = m(d, c); return [i[0] + (j[0] - i[0]) * t, i[1] + (j[1] - i[1]) * t]; }, px = (a, b) => [X(a), Z(b)];
  const bow = (f, w) => (q, t) => { const [x, z] = f(q, t); return [x + w * .42 * (1 - q * q), z - w * (1 - q * q)]; };
  all.add(Q.slab({ plan: bow(quad(px(627, 813), px(925, 945), px(828, 1073), px(585, 970)), 4.2), H: () => F + 7.5, base: () => F, lean: h => h * .05, r: .9, m: BLK, nt: 10 }));
  { const o = bx(9, 5, 26, LOW); o.rotation.y = -.28; o.position.set(X(606) * s, (F + 1.2) * s, Z(890) * s); all.add(o); }
  { const btn = new T.Group, c = [X(817), Z(958)], H = (x, z) => F + 36.3 - .0155 * (x - 92.5) - .168 * (z - 75);
    const f = bow(quad(px(769, 858), px(924, 944), px(829, 1072), px(707, 1003)), 1.6); btn.add(Q.slab({ plan: f, H, base: () => F + 10.4, lean: h => (h - 10) * .05, r: 1.6, m: BLK, nt: 12 })); all.add(btn);
    const neck = Q.slab({ plan: (q, t) => { const [x, z] = f(q * .93, .035 + t * .93); return [x, z]; }, H: () => F + 11, base: () => F + 7, lean: () => 0, r: .2, m: LOW, nt: 6 }); all.add(neck);
    dots([[807, 912], [861, 942], [783, 953], [837, 983], [759, 995], [812, 1024]].map(p => px(...p)), H, btn); k.part('button', btn, { zoom: 6, n: [0, .97, .25], at: [c[0] * s, (H(...c) + 1) * s, c[1] * s] }); k.screens.push(S => btn.position.y = S.press == 'button' ? -2 * s : 0); }

  /* name, badge and light on the housing */
  { const on = (x, y, d) => Q.on(all, HH, X(x), Z(y), d), m = new T.MeshBasicMaterial({ color: '#24282d' }), o = P.flat(rb(22, 2.4, .12, 1.2, m)); on(389, 295, .05).add(o); k.part('status', o, { zoom: 6 }); on(330, 212, .12).add(Q.name(38.5, '#1f7fd0')); on(522, 204, .12).add(Q.badge(13, INK));
    k.screens.push(S => m.color.copy(P.C(S.light == 'red' ? '#ff3226' : S.light == 'blue' || S.blink && (S.light == 'flash' || S.light == 'once') ? '#2f8dff' : '#24282d'))); }

  /* connector side, seen from there: x from the middle, height above the plate (page 5) */
  const r = k.face(all, 'right', 0, F * s, -94.6 * s), out = [[-47.8, .2], [47.8, .2]]; for (let i = 0; i <= 20; i++) { const x = 47.8 - i * 4.78; out.push([x, open(x) - F + 1.4]); } put(r, pl(out, .8, PANEL), 0, 0, 0);
  const part = (id, o, x, y) => { put(r, o, x, y, .8); k.part(id, o, { zoom: 5 }); }, tx = (t, x, y) => put(r, P.text(t, 1.9, { color: INK, w: 600 }), x, y, .86);
  { const g = new T.Group; g.add(cy(.8, .1, HOLE)); g.add(rg(1.15, .8, .15, P.PLB)); part('reset', g, -31, 17.7); }
  const lamp = () => { const g = new T.Group, c = P.C('#1fa04b'); g.add(rg(1.8, 1.35, .3, P.PLB)); g.add(cy(1.35, .6, new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, roughness: .4 }))); return g; };
  part('data', lamp(), -19.7, 20); part('link', lamp(), -19.7, 14.8); tx('ACT', -13, 20); tx('LINK', -12.6, 14.8);
  { const g = new T.Group; g.add(rb(20.2, 16.8, .5, .4, P.PLB)); const j = P.rj45(1); j.scale.set(.87, 1.07, 1); put(g, j, 0, 0, .5); part('poe', g, 19.8, 19); tx('PoE PD PORT', 19.8, 8.6); }
  P.backlight(k.scene); P.finish(all);
}
