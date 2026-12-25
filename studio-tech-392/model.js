/* 3D model of the Model 392 in the horizontal position. Millimetres, front towards +z, z = 0 is the front of the mounting plate.
   Measured in the maker's dimension drawing (user guide, page 18); finish and labels from the photos in the maker's data sheet. s = scene units per mm. */
function Model392(k) {
  const T = k.T, s = .085, P = HDParts(k, s), { rb, cy, rg, bx, put, pl, rr, HOLE, GOLD } = P, all = new T.Group; k.scene.add(all);
  const Z = k.mat('#a9adb0', { metalness: .55, roughness: .5 }), ZB = k.mat('#a3aaa8', { metalness: .5, roughness: .55 }), LAB = k.mat('#e9eaea', { roughness: .5, metalness: 0 }), INK = '#16181a', ink = P.ink('#16181a'), ST = k.mat('#c2c0bc', { metalness: .6, roughness: .42 });
  const circ = (x, y, r, n = 28) => Array.from({ length: n }, (_, i) => { const a = -i / n * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
  const slot = (x, y, w, h) => rr(w, h, w / 2, x, y).reverse(), rect = (x, y, w, h) => rr(w, h, .3, x, y, 2).reverse();
  const face = k.face(all, 'left', 0, 0, 0), txt = (g, t, h, x, y, z, a = 'center') => put(g, P.text(t, h, { color: INK, align: a, w: 700 }), x, y, z);

  /* mounting plate: chamfered corners, ears between two notches */
  { const q = [[47.6, 27.9], [29.5, 41.2]], tab = []; for (let i = 0; i <= 16; i++) { const a = (-90 + i / 16 * 180) * Math.PI / 180; tab.push([47.7 + Math.cos(a) * 4.9, Math.sin(a) * 4.9]); }
    const right = [[29.5, -41.2], [47.6, -27.9], [47.6, -8.1], [43.7, -8.1], [42.4, -7.3], [42.4, -5.7], [43.7, -4.9], ...tab, [43.7, 4.9], [42.4, 5.7], [42.4, 7.3], [43.7, 8.1], [47.6, 8.1], ...q], left = right.map(([x, y]) => [-x, -y]);
    const holes = [circ(48.4, 0, 1.4), circ(-48.4, 0, 1.4), circ(41.3, 0, 2.1), circ(-41.3, 0, 2.1), circ(-11.1, 24, 1.5), circ(11.6, 24, 2.6), rect(0, 23.5, 15.2, 7.4), rect(0, 0, 66.9, 33.8)];
    for (const x of [-41.3, 41.3]) for (const y of [-23.1, 23.1]) holes.push(slot(x, y, 4.3, 6.1));
    const o = P.holed(P.shape([...right, ...left]), holes, 1.3, Z, .1), g = new T.Group; put(g, o, 0, 0, -1.3); for (const x of [-48.4, 48.4]) put(g, rg(2.4, 1.4, 1, k.mat('#c3c6c8', { metalness: .85, roughness: .3 })), x, 0, -2.1); k.part('plate', g, { zoom: 11, at: [-41.3 * s, -23.1 * s, 0] }); face.add(g); }
  { const g = new T.Group; g.add(cy(1.5, .15, k.mat('#c9ced2', { metalness: .3, roughness: .5 }))); put(face, g, 24.5, 22.7, 0); }

  /* printed labels */
  { const g = new T.Group; put(g, rb(50.5, 12.6, .14, 2, LAB), .5, 33.8, 0); txt(g, 'CE', 3.6, -15.3, 36.8, .2); put(g, P.flat(P.fr(4.4, 4.6, .05, .25, .1, ink)), -20.6, 36.9, .15); put(g, P.flat(bx(3, .8, .05, ink)), -20.6, 34, .15); for (const a of [.75, -.75]) { const b = P.flat(bx(4.4, .3, .05, ink)); b.rotation.z = a; put(g, b, -20.6, 36.9, .16); }
    txt(g, 'USB STATUS', 2.1, -16.3, 30.6, .2); txt(g, 'FIRMWARE', 2.1, .2, 33.3, .2); txt(g, 'UPDATE', 2.1, .2, 30.8, .2); txt(g, 'RESET', 2.1, 13.8, 30.6, .2); for (const x of [-11.1, 0, 11.6]) put(g, P.flat(bx(.25, 1.6, .05, ink)), x, 28.5, .15); face.add(g); }
  { const g = new T.Group; put(g, rb(70, 19, .14, 2, LAB), 0, -27.1, 0); txt(g, 'STUDIO', 2.6, -19.5, -20.2, .2); txt(g, 'TECHNOLOGIES', 2.6, -19.5, -22.9, .2); txt(g, 'studio-tech.com', 1.7, -19.5, -26, .2); txt(g, 'MADE IN USA', 1.8, 8.5, -26, .2); put(g, P.flat(bx(50.5, .25, .05, ink)), -8, -28.1, .15); txt(g, 'MODEL 392 VISUAL INDICATOR UNIT', 2, -10.5, -30.2, .2); txt(g, 'S/N', 2.3, 1, -33.6, .2);
    /* the code on the label: only its frame and corner marks, so it can't be scanned for something it is not */
    { const q = new T.Group; q.add(P.flat(bx(12, 12, .04, P.ink('#9fa3a6')))); for (const [x, y] of [[-4.3, 4.3], [4.3, 4.3], [-4.3, -4.3]]) { put(q, P.flat(bx(3.4, 3.4, .05, P.ink('#e9eaea'))), x, y, .01); put(q, P.flat(P.fr(3, 3, .05, .45, .05, ink)), x, y, .03); put(q, P.flat(bx(1.3, 1.3, .06, ink)), x, y, .03); } put(g, q, 26, -25.6, .14); txt(g, 'PRODUCT INFO', 1.3, 26, -33.4, .2); }
    k.part('label', g, { zoom: 7 }); face.add(g); }

  /* status light, USB, reset */
  const led = P.ink('#3b3f42');
  { const g = new T.Group; put(g, cy(1.5, .2, HOLE), 0, 0, -1.6); put(g, P.flat(cy(1.1, .2, led)), 0, 0, -1.35); k.part('status', g, { zoom: 5 }); put(face, g, -11.1, 24, 0); }
  { const g = new T.Group; put(g, rb(14.9, 7.1, 1, .2, HOLE), 0, 0, -3); put(g, P.fr(14.6, 6.8, 2.6, .5, .3, P.NI), 0, 0, -1.8); put(g, bx(11.6, 2.2, 2.2, k.mat('#131416', { roughness: .6 })), 0, .8, -2); for (let i = 0; i < 4; i++) put(g, bx(1.1, .25, 1.9, GOLD), (i - 1.5) * 2.5, -.45, -1.9); k.part('usb', g, { zoom: 5 }); put(face, g, 0, 23.5, 0); }
  { const g = new T.Group; put(g, cy(2.6, .2, HOLE), 0, 0, -2); put(g, bx(3.6, 3.6, .8, P.NI), 0, 0, -2); put(g, cy(1.1, .8, k.mat('#e6e0d2', { roughness: .5 })), 0, 0, -1.3); k.part('reset', g, { zoom: 5 }); put(face, g, 11.6, 24, 0); }

  /* lens: a wedge with rounded edges, frosted */
  const LENS = new T.MeshPhysicalMaterial({ color: '#dfe0ec', roughness: .42, metalness: 0, transparent: true, opacity: .93, reflectivity: .35 }); LENS.emissive = new T.Color(0);
  { const L = (w, h, r, z) => rr(w, h, r, 0, 0, 6).map(([x, y]) => [x, y, z]), g = new T.Group; g.add(P.skin([L(66.5, 33.5, 1.8, -1), L(66.5, 33.5, 1.8, 1), L(65.7, 32.7, 1.8, 2.2), L(37.8, 9.6, 2.6, 46.2), L(36.6, 8.4, 2.6, 47.6), L(34.4, 6.2, 2.2, 48.4), L(33, 4.8, 1.8, 48.5)], LENS)); put(g, rg(1.3, 1.05, .12, k.mat('#c4c5d6', { roughness: .5, metalness: 0 })), -5, 0, 48.45); k.part('lens', g, { zoom: 10, at: [0, 0, 48.5 * s] }); face.add(g);
    g.traverse(o => { if (o.isMesh && o.material.transparent) g.userData.m = o.material; }); all.userData.lens = g.userData.m; }

  /* housing behind the plate */
  { const g = new T.Group, by = -1.3; put(g, rb(68.6, 56.6, 27.4, .5, Z, .2), 0, by, -28.7); put(g, rb(68.6, 56.6, 1, .5, ZB, .2), 0, by, -29.7); for (const y of [-26.7, 26.7]) put(g, bx(66, .12, .06, k.mat('#7f8583')), 0, by + y, -29.74); k.part('housing', g, { zoom: 11, az: 180, el: 6, n: [0, 0, -1] }); face.add(g); }
  { const r = k.face(all, 'right', 0, 0, -29.7 * s); for (const [x, y] of [[25.1, 22.5], [-24.4, -22.8]]) { const g = new T.Group; g.add(rg(3.5, 1.8, .6, P.NI)); put(g, cy(2.9, 1.9, P.NI, { top: 1.9 }), 0, 0, .5); put(g, bx(2.6, .6, .1, HOLE), 0, 0, 2.38); put(g, bx(.6, 2.6, .1, HOLE), 0, 0, 2.38); put(r, g, -x, y, 0); } }
  { const b = k.face(all, 'bottom', 20.5 * s, -29.6 * s, -22.1 * s), g = new T.Group, j = new T.Group; b.rotation.y = 0; j.rotation.z = Math.PI; g.add(j); j.add(rb(16.5, 15.2, .25, .3, P.NI)); put(j, rb(14.2, 13, .12, .2, HOLE), 0, .2, .2);
    { const body = k.mat('#141517', { roughness: .6 }); put(j, P.holed(P.shape(rr(14.2, 13, .2, 0, .2)), [[[-5.9, -4.9], [5.9, -4.9], [5.9, 2.4], [3.1, 2.4], [3.1, 4], [-3.1, 4], [-3.1, 2.4], [-5.9, 2.4]].reverse()], .5, body, .05), 0, 0, .25); for (let i = 0; i < 8; i++) put(j, bx(.5, 3, .3, GOLD), -3.57 + i * 1.02, -3.2, .3); }
    const lk = P.ink('#5b5a3a'), ac = P.ink('#3a4d3e'); /* local x is mirrored by the half turn: -x is the side of the corner */
    k.part('eth', g, { zoom: 6, az: 25, el: -45, n: [0, -1, 0] }); { const a = new T.Group, l = P.flat(bx(3, 1.6, .2, lk)), m = P.flat(bx(3, 1.6, .2, ac)); put(a, l, 5, -4.9, .75); put(a, m, -5, -4.9, .75); a.userData.l = l; k.part('ethled', a, { zoom: 5, az: 25, el: -45, n: [0, -1, 0] }); g.parent || b.add(g); b.add(a); } }

  /* the wall plate that comes with it */
  { const g = new T.Group, w = 114.3, h = 115.8; const o = P.holed(P.shape(rr(w, h, 1.5)), [rr(67, 33.7, 1.6).reverse(), circ(48.4, 0, 1.9), circ(-48.4, 0, 1.9)], 2.2, ST, .9); put(g, o, 0, 0, .3); for (const x of [-48.4, 48.4]) { put(g, cy(3.7, .8, ST, { top: 3 }), x, 0, 2.3); put(g, bx(.8, 5, .1, HOLE), x, 0, 3.06); }
    k.part('wall', g, { zoom: 13, at: [-45 * s, 45 * s, 2.5 * s], n: [0, 0, 1] }); face.add(g); k.extra('wall', g); }

  k.screens.push(S => { const m = all.userData.lens, l = S.lens; { const q = !(l && l.i > 0 && l.c != '#ffffff'); if (m.toneMapped != q) { m.toneMapped = q; m.needsUpdate = true; } } if (l && l.i > 0) { m.color.copy(P.C(l.c)).multiplyScalar(.3); m.color.lerp(P.C('#77788a'), .25 + .3 * (1 - l.i)); m.emissive.copy(P.C(l.c)); m.emissiveIntensity = l.i * (l.c == '#ffffff' ? .35 : .55); } else { m.color.copy(P.C('#85869a')); m.emissiveIntensity = 0; } led.color.copy(P.C({ g: '#2fe06a', r: '#ff3426', o: '#ff9a1f' }[S.usb] || '#3b3f42')); });
  P.backlight(all); P.finish(all);
}
