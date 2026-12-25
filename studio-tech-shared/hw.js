/* Parts shared by the Studio Technologies consoles and beltpacks. Millimetres, s = scene units per mm. Needs ../hyperdeck-studio/parts.js.
   Shapes and colours from the photos in the maker's user guides. */
function STHW(k, s) {
  const T = k.T, P = HDParts(k, s), { rb, cy, rg, bx, put, pl, NI, HOLE, GOLD } = P, H = Object.create(P); H.P0 = P;
  H.CASE = P.dark('#0b0d0e', .92, { reflectivity: .08 }); H.LABEL = P.dark('#0c1419', .6); H.BLACK = P.dark('#131517', .5); H.GREEN = P.ink('#5cbf2a'); H.WHITE = P.ink('#d9dcde');
  H.txt = (g, t, h, x, y, z = .1, o = {}) => put(g, P.text(t, h, { color: '#dfe2e4', ...o }), x, y, z);
  const phil = H.phil = (r = 2.3) => { const g = new T.Group; g.add(cy(r, .9, k.mat('#2c2e31', { metalness: .6, roughness: .4 }), { top: r * .8 })); for (const [w, h] of [[r * 1.1, r * .28], [r * .28, r * 1.1]]) put(g, bx(w, h, .08, HOLE), 0, 0, .9); return g; };
  /* green outline with rounded corners */
  H.box = (g, w, h, r, x, y, z = .06, t = .45) => put(g, P.flat(P.fr(w, h, .05, t, r, H.GREEN)), x, y, z); H.line = (g, a, b, y, z = .06, t = .45) => put(g, P.flat(bx(b - a, t, .05, H.GREEN)), (a + b) / 2, y, z);
  /* the four slanted stripes of the maker's panels: x, y = top left corner */
  H.stripes = (g, x, y, w, drop, pitch, t, z = .2) => { for (let i = 0; i < 4; i++) { const o = new T.Mesh(new T.ShapeGeometry(P.shape([[x, y - i * pitch - t], [x + w, y - i * pitch - t - drop], [x + w, y - i * pitch - drop], [x, y - i * pitch]])), H.GREEN); g.add(P.flat(o)); o.position.z = z * s; } };
  /* panel connector with a metal ring: 'f3' 'f5' with latch, 'm3', 'eth' (network with latch). flip: contacts at the bottom */
  H.con = (kind, flip) => {
    const g = new T.Group, R = kind == 'm3' ? 10.4 : 11.2, B = k.mat('#101113', { roughness: .55, metalness: 0 });
    put(g, P.pl(P.rr(24, 26, 3), .5, H.BLACK), 0, 0, 0); g.children.pop(); for (const q of [[-9.9, 9.9], [9.7, -10.1]]) put(g, phil(), q[0], q[1], 0);
    put(g, rg(R, R - 1.3, 2, NI), 0, 0, 0); put(g, cy(R - 1.3, .3, HOLE), 0, 0, 0); put(g, rg(R - 1.3, R - 2.6, 1.2, B), 0, 0, 0);
    if (kind != 'm3') { const L = [[-3.4, 10.4], [3.4, 10.4], [4.6, 12], [4.9, 13], [4.9, 15.6], [3.9, 16.9], [-3.9, 16.9], [-4.9, 15.6], [-4.9, 13], [-4.6, 12]]; put(g, pl(L, 1.3, NI, .3), 0, 0, 2); put(g, P.text('PUSH', 2.3, { color: '#5d6164' }), 0, 13.6, 3.35); }
    if (kind == 'm3') { put(g, bx(3.4, .7, 1.8, B), 0, 8.3, .2); for (const [x, y] of [[-4, .3], [4, .3], [0, -3.8]]) put(g, cy(1.2, 1.9, GOLD, { top: .8 }), x, y, .3); }
    else if (kind[0] == 'f') { put(g, cy(8, 1.8, B), 0, 0, .1); put(g, bx(1.8, 2, .3, HOLE), 0, 6.6, 1.75); for (const [x, y] of kind == 'f3' ? [[-4.2, .3], [4.2, .3], [0, -3.9]] : [[-4.9, 1.4], [4.9, 1.4], [-3.5, -2.8], [3.5, -2.8], [0, -4.3]]) { put(g, cy(1.35, .12, HOLE), x, y, 1.86); put(g, rg(1.05, .7, .1, GOLD), x, y, 1.9); } }
    else { const j = new T.Group; put(j, rb(15.6, 13, 1.1, .4, B), 0, 0, .1); put(j, pl([[-6.1, 5.2], [6.1, 5.2], [6.1, -2.6], [3.3, -2.6], [3.3, -4.4], [1.9, -4.4], [1.9, -5.6], [-1.9, -5.6], [-1.9, -4.4], [-3.3, -4.4], [-3.3, -2.6], [-6.1, -2.6]].reverse(), .1, HOLE), 0, 0, 1.2); for (let i = 0; i < 8; i++) put(j, bx(.5, 2.6, .25, GOLD), -3.57 + i * 1.02, 3.5, 1.2); for (const x of [-7, 7]) put(j, bx(1.5, 3.6, .8, NI), x, .6, 1.1); if (flip) j.rotation.z = Math.PI; g.add(j); }
    return g; };
  /* round jack in a black nut (6.35 mm, r = 7.6) or a small one (3.5 mm, r = 2.9) */
  H.jackNut = () => { const g = new T.Group; put(g, cy(8.4, 1, H.BLACK), 0, 0, 0); put(g, cy(7.7, 3.4, H.BLACK, { seg: 6 }), 0, 0, 1); put(g, rg(5.6, 3.4, 5.6, H.BLACK), 0, 0, 1); put(g, cy(3.4, .1, HOLE), 0, 0, 4.5); return g; };
  H.jackSmall = () => { const g = new T.Group; put(g, rg(2.9, 1.8, .9, NI), 0, 0, 0); put(g, cy(1.8, .1, HOLE), 0, 0, .1); return g; };
  /* small light behind a hole. key = name in state.led */
  const COL = { g: '#12c94a', r: '#f01e10', o: '#ff8a10', y: '#ffd23a', w: '#eef1f6' }; H.lights = [];
  H.led = (key, r = .85, off = '#5a4a30') => { const g = new T.Group, m = P.ink(off); put(g, cy(r + .25, .08, HOLE), 0, 0, 0); put(g, P.flat(cy(r, .3, m, { seg: 20 })), 0, 0, .05); H.lights.push(S => m.color.copy(P.C(COL[(S.led || {})[key]] || off))); return g; };
  /* pushbutton with a lit cap. clear: cap of clear plastic round a white block, as on the consoles */
  H.cap = (key, w, h, clear, z = 6.2) => { const g = new T.Group, m = k.mat('#8f95a6', { roughness: .5, metalness: 0 }).clone(); m.emissive = new T.Color(0);
    if (clear) { put(g, rb(w + 1, h + 1, .12, .5, HOLE), 0, 0, 0); const c = new T.MeshPhysicalMaterial({ color: '#c9d0de', roughness: .08, metalness: 0, transparent: true, opacity: .08, reflectivity: .4 }); const b = rb(w, h, z, .5, c, .5); b.castShadow = false; b.renderOrder = 2; put(g, b, 0, 0, .1); put(g, rb(w - 2.6, h - 2.6, z - 1.1, .4, m, .2), 0, 0, .1); }
    else { put(g, rb(w + 1.1, h + 1.1, .3, .5, HOLE), 0, 0, 0); put(g, rb(w, h, z, .5, m, .35), 0, 0, .1); }
    H.lights.push(S => { const v = (S.btn || {})[key], dim = S.dim ? .45 : 1; for (const o of g.userData.m || [m]) { if (o.toneMapped == !!v) { o.toneMapped = !v; o.needsUpdate = true; } if (v) { o.color.copy(P.C(COL[v])).multiplyScalar(.04); o.roughness = 1; o.emissive.copy(P.C(COL[v])); o.emissiveIntensity = .8 * dim; } else { o.color.copy(P.C('#8f95a6')); o.roughness = .5; o.emissiveIntensity = 0; } } });
    g.userData.cap = m; return g; };
  /* after k.part the materials are copies, so look up the ones to light */
  H.lit = (g, base) => { const m = []; g.traverse(o => { if (o.isMesh && !o.material.transparent && o.material.emissive && Math.abs(o.material.roughness - .5) < .01 && o.material.color.r > .2) m.push(o.material); }); g.userData.m = m; return g; };
  /* push-in, push-out level control. a = 0 to 1 from state.knob */
  H.pot = (key, R = 5.3, r = 4.4, out = 3.6) => { const g = new T.Group, q = new T.Group; put(g, rg(R, R - 1, 1.5, H.BLACK), 0, 0, 0); put(g, cy(R - .9, .3, HOLE), 0, 0, 0); g.add(q); put(q, cy(r, out, H.BLACK, { top: r * .94 }), 0, 0, .2); put(q, rg(r * .94, r * .72, .5, H.BLACK), 0, 0, out + .2); put(q, P.flat(bx(.6, 1.7, .06, H.WHITE)), 0, r * .74, out + .72); H.lights.push(S => q.rotation.z = (150 - 300 * ((S.knob || {})[key] ?? .5)) * Math.PI / 180); return g; };
  H.done = root => { P.backlight(root); k.screens.push(S => H.lights.forEach(f => f(S))); P.finish(root); };
  return H;
}
