/* 3D model of the Lumens VC-TR1. Millimetres. Measured in the size drawings on page 7 and the drawings on pages 5 and 6 of the manual; the rear and the colours in the maker's photos of front and rear. x = right seen from the front, z = 0 is the axis on which the camera turns. */
function TR1(k) { LumensPTZ(k, { s: .052, mid: 82, col: { side: '#a3a4ad', body: '#17181b', panel: '#1d1e22', metal: '#4a4d52' }, mods: [], box(H, KIND) {
  const { T, s, P, S, A, B2, C, D, HOLE, INK, two, grid, round, lathe, all, put } = H, { rb, rg, cy, bx } = P, F = 69, R = -66, W = 122.5, rad = Math.PI / 180;
  const box = (x, y0, y1, z0, z1, m, e = 1) => { const o = rb(x * 2, y1 - y0, z1 - z0, e, m); return put(all, o, 0, (y0 + y1) / 2, z0); };
  /* base: silver shell above a black tray */
  box(W, 10.7, 37.9, R, F, S, .8); box(W - .3, 2.6, 31.2, R - .1, F - .6, A, .8);
  const front = k.face(all, 'left', 0, 0, F * s), rear = k.face(all, 'right', 0, 0, (R - .1) * s), under = k.face(all, 'bottom', 0, 2.6 * s, 0);
  /* wide lens in an oval window */
  { const g = new T.Group; g.add(rb(34.2, 22.4, .8, 11.1, C)); put(g, rb(30.6, 19, .5, 9.4, D), 0, 0, .8); put(g, rg(9.4, 8, 1.6, C), 0, 0, 1); put(g, cy(8, .5, C), 0, 0, 1); [[6.4, '#1a1f24'], [4.9, '#2a3540'], [3.4, '#0a0c10'], [1.6, '#33424a']].forEach(([r, c], i) => put(g, cy(r, .1, k.mat(c, { roughness: .15 })), 0, 0, 1.5 + i * .11)); k.part('pano', g, { zoom: 5 }); put(front, g, 0, 24.2, 0); }
  { const g = new T.Group; g.add(cy(1.9, .3, C)); const L = P.flat(cy(1.5, .2, P.ink('#35e06a'))); put(g, L, 0, 0, .3); k.screens.push(q => L.material.color.copy(P.C(q.on === 0 ? '#e23b30' : q.trk ? '#e8a13a' : '#35e06a'))); k.part('led', g, { zoom: 3.6 }); put(front, g, 84.6, 22.2, 0); }
  { const g = new T.Group; g.add(cy(3, .5, two(P.dark('#0c0d12', .15)))); k.part('ir', g, { zoom: 3.6 }); put(front, g, 94.7, 22.2, 0); }
  /* rear: places from the photo */
  put(rear, P.fr(159.6, 23.6, .3, .7, .3, HOLE), 0, 19.2, 0);
  const lb = (t, x, y, h = 1.8) => put(rear, P.text(t, h, { color: INK }), x, y, .12), mod = (id, x, y, f, o) => { const g = new T.Group; f(g, o || {}); if (id) k.part(id, g, { zoom: 4.4, az: 180 }); put(rear, g, x, y, .1); };
  mod('dip', -72.1, 17, KIND.dip4r); lb('OUTPUT', -72.1, 28.1); lb('SWITCH', -72.1, 25.3);
  mod('lan', -54.2, 18.4, KIND.rj45, { leds: 1 }); lb('ETHERNET', -54.2, 28.2);
  mod('reserved', -39.2, 18.8, KIND.jack); lb('RESERVED', -39.2, 24.7, 1.5); mod('audio', -26.9, 18.8, KIND.jack); lb('AUDIO IN', -26.9, 24.7, 1.5);
  mod('usb', -11.2, 16, g => { g.add(P.fr(13.7, 6.1, 1, .5, .3, P.NI)); g.add(bx(12.7, 5.1, .1, HOLE)); put(g, bx(11.8, 2, .8, k.mat('#c69a78', { roughness: .6 })), 0, 1, .1); }); mod('', -11.2, 22.2, KIND.usbsym);
  mod('hdmi', 8.4, 15.4, KIND.hdmi); lb('HDMI OUT', 8.4, 22.1, 1.9); mod('sdi', 27.1, 17.2, KIND.bnc, { len: 9.3 }); lb('SDI', 27.1, 25.7, 1.9);
  mod('rs232', 43.5, 18.2, g => { g.add(rb(14.4, 13, .4, .3, A)); const q = new T.Group; KIND.din8(q); put(g, q, 0, 0, .4); }); lb('RS-232 IN', 43.5, 27.4, 1.9);
  mod('dc', 59.6, 18.8, KIND.dc); lb('DC IN', 59.6, 28.6); lb('12V', 59.6, 26.1); mod('switch', 72.5, 18.6, g => { g.add(rb(8.8, 13, .7, .4, D)); put(g, bx(6, 10.2, .1, HOLE), 0, 0, .7); const r = bx(5.6, 9.8, 1.1, C); r.rotation.x = .12; put(g, r, 0, 0, .7); const a = P.text('I', 2.3, { color: INK }), b = P.text('O', 2.1, { color: INK }); put(g, a, 0, 2.4, 2.2); put(g, b, 0, -2.1, 1.75); }); lb('ON', 72.5, 27.4, 1.9); lb('OFF', 72.5, 9.5, 1.9);
  mod('lock', 102.6, 19.4, g => { g.add(rb(4.4, 8.6, .15, 1.2, D)); put(g, rb(3.4, 7.6, .1, 1, HOLE), 0, 0, .15); });
  /* underside, front at the top; no colour source, so plain gray */
  { const U = two(k.mat('#85888c', { roughness: .6 })), Y = z => F - z, sc = (x, z) => { const q = new T.Group; q.add(rg(2.6, 1.9, .15, U)); q.add(cy(1.9, .1, HOLE)); put(q, P.cross(1.6), 0, 0, .1); put(under, q, x, Y(z), 0); };
    put(under, rb(2 * W - 2, 133, .2, .6, U), 0, 1.5, 0); for (const x of [-99.6, -35.6, 35.6, 99.6]) sc(x, 11.8); for (const x of [-97, 97]) sc(x, 125);
    const feet = new T.Group; for (const x of [-94.7, 94.7]) for (const z of [28, 109]) put(feet, cy(10.1, 2.4, two(P.dark('#1b1c1e', .85))), x, Y(z), .2); under.add(feet); k.part('feet', feet, { zoom: 11, az: 0, el: -80 });
    for (const x of [-69.8, 69.8]) { put(under, P.fr(50, 30, .3, .8, 1.5, D), x, Y(68), .2); }
    const g = new T.Group; g.add(rb(40.3, 50, 1.2, 1.6, U)); put(g, P.fr(31.6, 42, .3, .8, 2, D), 0, 0, 1.2); for (const [x, y] of [[-13, 18], [13, 18], [-13, -18], [13, -18]]) put(g, cy(1.1, .1, D), x, y, 1.2); put(under, g, 0, Y(79), .2);
    const h = new T.Group; h.add(rg(3.2, 2.6, .2, P.NI)); h.add(cy(2.6, .1, HOLE)); put(under, h, 0, Y(78.3), 1.45); k.part('mount', h, { zoom: 4.4, az: 0, el: -80 }); const l = new T.Group; l.add(rg(3, 2.5, .2, D)); l.add(cy(2.5, .1, HOLE)); put(under, l, 0, Y(92.3), 1.45); k.part('guide', l, { zoom: 4.4, az: 0, el: -80 });
    const tg = new T.Group; tg.add(rb(40, 4.6, .4, 1, k.mat('#eceeed', { roughness: .6 }))); put(tg, P.text('Colours not confirmed', 2.7, { color: '#17191b' }), 0, 0, .46); put(under, tg, 0, Y(30), .3); }
  /* turning U: inner face, dark band, silver outside that bulges */
  const yoke = new T.Group; all.add(yoke); lathe([[0, 38.6], [26, 38.6], [26, 37.6]], C, yoke);
  { const Q = { I: [[0, 40.3, 155], [.5, 38.9, 68], [.57, 38.3, 62], [.64, 35.6, 57.6], [.8, 20, 49.6], [.9, 10, 46], [1, 0, 45]], B: [[0, 45.6, 155], [.05, 44.4, 148], [.5, 42.6, 66], [.57, 41.3, 59.4], [.64, 38, 54.4], [.8, 22, 45], [.9, 11, 41], [1, 0, 39.6]], O: [[0, 53.4, 155], [.02, 53.9, 152], [.5, 52.4, 65.5], [.57, 50.9, 59.6], [.64, 46.4, 54.6], [.8, 27.6, 39], [.83, 25, 38.2], [1, 0, 38.2]] }, N = 160;
    const tab = q => { let a = []; for (let i = 0; i <= N; i++) { const u = i / N; let j = 1; while (j < q.length - 1 && u > q[j][0]) j++; const [a0, x0, y0] = q[j - 1], [a1, x1, y1] = q[j], t = (u - a0) / (a1 - a0); a.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]); } for (let n = 0; n < 5; n++) a = a.map((p, i) => i && i < N ? [(a[i - 1][0] + p[0] * 2 + a[i + 1][0]) / 4, (a[i - 1][1] + p[1] * 2 + a[i + 1][1]) / 4] : p); return a; }, I = tab(Q.I), B = tab(Q.B), O = tab(Q.O);
    const wd = i => { const d = 155 - I[i][1], r = 11; return d < r ? 29.2 - r + Math.sqrt(Math.max(0, r * r - (r - d) ** 2)) : 29.2; }, sh = new T.Group; yoke.add(sh);
    for (const e of [-1, 1]) { grid(N, 1, (v, u, j) => [e * I[j][0], I[j][1], (u * 2 - 1) * wd(j)], A, sh, [-e, .2, 0]); for (const f of [-1, 1]) grid(N, 1, (v, u, j) => { const p = u ? B[j] : I[j]; return [e * p[0], p[1], f * wd(j)]; }, A, sh, [0, 0, f]);
      const out = (j, t) => { const c = Math.pow(Math.max(0, 1 - Math.abs(t) ** 2.6), .55), p = B[j], q = O[j]; return [e * (p[0] + (q[0] - p[0]) * c), p[1] + (q[1] - p[1]) * c, t * wd(j)]; }; grid(N, 40, (v, u, j) => out(j, Math.sin((u - .5) * Math.PI)), S, sh, [e, 0, 0]);
      grid(1, 40, (v, u) => { const t = Math.sin((u - .5) * Math.PI), q = out(0, t); return v ? q : [e * I[0][0], 155, t * wd(0)]; }, A, sh, [0, 1, 0]);
      for (const f of [-1, 1]) { const g = new T.Group; g.add(cy(1.7, .15, C)); const j = Math.round(.76 * N), p = out(j, f * .86); put(sh, g, p[0] + e * .1, p[1] - .1, p[2] + f * .3); g.lookAt(new T.Vector3((p[0] + e * 5) * s, (p[1] - 5) * s, (p[2] + f * 7) * s)); }
      const hub = cy(13, 5, B2); hub.rotation.y = -e * Math.PI / 2; put(yoke, hub, e * 40.6, 126.8, 0); }
    k.part('arms', sh, { zoom: 11, n: [1, 0, .4] }); }
  /* head */
  const head = new T.Group; head.position.y = 126.8 * s; yoke.add(head);
  { const b = new T.Group; round([[36.9, -65.8], [37.8, 60], [37.8, 62.4]], S, b); round([[37.8, 62.4], [37.6, 65.6], [37, 66.2], [35.8, 66.2]], C, b); round([[31.6, -68.5], [36.9, -65.8]], S, b); round([[0, -68.5], [31.6, -68.5]], S, b); head.add(b); k.part('head', b, { zoom: 9, at: [0, 41 * s, 5 * s] });
    const v = new T.Group; for (let i = 0; i < 28; i++) for (const r of [21.5, 24.5, 27.5]) { const a = (i + .5) / 28 * Math.PI * 2; put(v, cy(.75, .1, HOLE, { seg: 12 }), Math.cos(a) * r, Math.sin(a) * r, 0); } v.add(rg(15.8, 15.5, .05, D)); const w = new T.Group; w.rotation.y = Math.PI; w.position.z = -68.55 * s; w.add(v); head.add(w); k.part('headvents', v, { zoom: 6, az: 180 });
    const L = new T.Group; round([[35.8, 66.2], [35, 64.4], [25.2, 59.4], [23.4, 59.4], [23.2, 57], [20.8, 57], [20.4, 58], [18.2, 58], [17.6, 55]], C, L); for (let r = 27; r < 34.5; r += 1.2) { const z = 59.4 + (r - 25.2) * .51; round([[r, z + .12], [r + .35, z + .3]], two(k.mat('#34373a', { roughness: .4 })), L); }
    [[17.6, 55], [16, 52, '#15181a'], [13.4, 51, '#3a3228'], [10.6, 50, '#161c1d'], [7.8, 49, '#4d3b33'], [5.4, 48, '#23262f'], [3.2, 47, '#4a5560'], [0, 46.5, '#050506']].reduce((a, c) => { round([a, c], two(k.mat(c[2], { roughness: .3 })), L); return c; });
    const gl = new T.MeshPhysicalMaterial({ color: '#2c2a3d', roughness: .05, metalness: 0, clearcoat: 1, transparent: true, opacity: .3, depthWrite: false }), q = k.mesh(new T.SphereGeometry(40 * s, 48, 16, 0, Math.PI * 2, 0, .455), gl); q.rotation.x = Math.PI / 2; q.position.z = (57.4 - 40) * s; q.userData.ink = 0; L.add(q); head.add(L); k.part('lens', L, { zoom: 6 }); }
  k.screens.push(q => { const c = q.ptz; yoke.rotation.y = -(c ? c.pan : 0) * rad; head.rotation.x = -(c ? c.tilt : 0) * rad; });
  let root = all; while (root.parent && root.parent != k.scene) root = root.parent; P.backlight(root); P.finish(root);
} }); }
