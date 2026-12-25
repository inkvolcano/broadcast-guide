/* 3D model of the Autocue Navigator conference set. Millimetres, 1 mm = .01 units; floor at y 0, presenter at +z, pole at z -184.
   Size: scaled from the maker's photo of all parts seen from above (P7018-0900, picture 05) with the VESA slots of 75 and 100 mm; tray 409 x 328 mm agrees with the 17 inch monitors.
   Bracket, studs and feet: picture 03, fitted with tools/cam.py of autoscript-control-net. Glass clamp: side drawing in the manual, page Assembly.
   The monitors are the models of ../autocue-pioneer-monitor and ../autocue-explorer-monitor. */
function NAVIGATOR(k, kind) {
  const T = k.T, s = .01, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE } = P, all = new T.Group; k.scene.add(all);
  const DK = P.dark('#23292b', .5), TOP = P.dark('#15181a', .55), KN = P.dark('#101213', .5), FACE = P.dark('#8f9698', .35), STEEL = P.NI, WHITE = k.mat('#e3e9e8', { roughness: .45, metalness: 0 }), RUB = k.mat('#8b9294', { roughness: .8, metalness: 0 }), BRASS = P.GOLD;
  const G = (rx = 0, ry = 0, rz = 0) => { const g = new T.Group; g.rotation.set(rx, ry, rz); return g; }, UP = -Math.PI / 2, W = 409, D = 328, YT = 46, ZR = -D / 2, ZP = ZR - 20.5, CH = 1.5;
  const up = o => { const g = G(UP); g.add(o); return g; }, rod = (r, y0, y1, m, z = ZP, x = 0) => put(all, up(cy(r, y1 - y0, m, { seg: 48 })), x, y0, z), slot = (x, y0, y1, w) => [...Q.arc(x, y1 - w / 2, w / 2, 0, 180, 10), ...Q.arc(x, y0 + w / 2, w / 2, 180, 360, 10)];
  /* knurled screw: axis along +z, silver face at the end */
  const knob = (r, h) => { const g = new T.Group, n = 44; g.add(cy(r - .5, h, KN, { seg: 48 })); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, o = bx(.7, .7, h - 1, KN); o.rotation.z = a; put(g, o, Math.cos(a) * (r - .4), Math.sin(a) * (r - .4), h / 2); } put(g, cy(r - 1.2, .25, FACE, { seg: 48 }), 0, 0, h); return g; };

  /* tray: folded sheet, open below, four slots, rubber feet */
  { const g = new T.Group, t = G(UP), sl = []; for (const x of [-50, -37.5, 37.5, 50]) sl.push(slot(x, -146, 150, 6).reverse()); put(t, P.holed(P.shape(P.rr(W, D, .8)), sl, CH, TOP, .15), 0, 0, 0); put(g, t, 0, YT - CH, 0);
    for (const e of [-1, 1]) { put(g, bx(W - 3, 30.5, CH, DK), 0, YT - CH - 15.25, e * (D / 2 - CH / 2)); put(g, bx(CH, 30.5, D - 3, DK), e * (W / 2 - CH / 2), YT - CH - 15.25, 0); }
    all.add(g); k.part('tray', g, { zoom: 7, at: [1.35, YT * s, .9], n: [0, 1, 0] }); }
  { const g = new T.Group; for (const x of [-1, 1]) for (const z of [-1, 1]) { const f = up(cy(13, 15, RUB, { seg: 40 })); put(g, f, x * (W / 2 - 22), 0, z * (D / 2 - 22)); put(g, bx(28, 1.2, 28, DK), x * (W / 2 - 22), 15.6, z * (D / 2 - 22)); } all.add(g); k.part('feet', g, { zoom: 6, at: [(W / 2 - 22) * s, .07, (D / 2 - 9) * s], n: [.3, 0, 1] }); }
  /* four thumbscrews that hold the monitor */
  { const g = new T.Group; for (const x of [-50, 50]) for (const y of [95, 194]) { const z = D / 2 - y; put(g, up(cy(2, 13, STEEL, { seg: 24 })), x, YT - 3, z); const q = G(-UP); q.add(knob(10, 7)); put(g, q, x, YT - CH, z); } all.add(g); k.part('vesa', g, { zoom: 5.5, ...(kind ? { at: [.5, (YT - 8.5) * s, D / 2 * s - .95], n: [0, -1, 0] } : { at: [.5, (YT + 9) * s, D / 2 * s - .95], n: [0, 1, 0] }) }); }

  /* stand foot: plate with two slots, foot plate behind it, top plate that holds the pole */
  { const g = new T.Group, f = put(g, new T.Group, 0, 0, ZR - CH); put(f, P.holed(P.shape([[-54, 0], [54, 0], [54, 150], [-54, 150]]), [slot(-43.2, 22, 66, 5).reverse(), slot(43.2, 22, 66, 5).reverse()], CH, DK, .1), 0, 0, 0);
    put(g, up(pl([[-54, 0], [54, 0], ...[[54, 102], [44, 112]], ...[[-44, 112], [-54, 102]]], CH, DK, .1)), 0, 0, ZR - .5);
    { const o = [[-54, 0], [54, 0], ...Q.arc(0, 20.5, 19.5, 28, 152, 20)]; put(g, up(P.holed(P.shape(o), [Q.arc(0, 20.5, 12.7, 0, 354, 40).reverse(), Q.arc(-27, 10, 6.8, 0, 350, 28).reverse()], CH, DK, .1)), 0, 150 - CH, ZR - .5); }
    put(g, up(rg(19, 12.6, 2.4, KN, { seg: 48 })), 0, 150, ZP); all.add(g); k.part('bracket', g, { zoom: 5, at: [.25, .95, ZR * s], n: [0, 0, 1] }); }
  { const g = new T.Group; for (const x of [-1, 1]) { const q = G(0, Math.PI); q.add(knob(10, 8)); put(q, cy(2.4, 6, STEEL), 0, 0, -6); put(g, q, x * 43.2, 32, ZR - CH); } all.add(g); k.part('screws', g, { zoom: 4.5, at: [.432, .32, (ZR - 9.5) * s], n: [0, 0, -1] }); }
  { const g = new T.Group; g.add(up(cy(6.5, 11, KN, { seg: 36 }))); put(g, up(cy(3, .4, STEEL)), 0, 11, 0); put(all, g, -27, CH, ZR - 10); k.part('store', g, { zoom: 3.5, at: [0, .115, 0], n: [0, 1, -.4] }); }

  /* pole: base pole, clamp ring, extension pole */
  k.part('base', rod(12.5, CH, 531, DK), { zoom: 6, at: [0, 3.6, .125], n: [0, 0, 1] });
  { const g = new T.Group; g.add(cy(14.4, 26, KN, { seg: 60 })); for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, o = bx(.9, .9, 23, KN); o.rotation.z = a; put(g, o, Math.cos(a) * 14.4, Math.sin(a) * 14.4, 13); } put(all, up(g), 0, 531, ZP); k.part('ring', g, { zoom: 3.6, at: [0, -.15, .13], n: [0, -1, 0] }); }
  { const g = new T.Group; put(g, up(cy(8.5, 45, DK, { seg: 48 })), 0, 557, 0); put(g, up(cy(8.6, 550, DK, { seg: 48 })), 0, 602.4, 0); put(g, up(cy(8.2, .5, HOLE, { seg: 48 })), 0, 602, 0); put(all, g, 0, 0, ZP); k.part('ext', g, { zoom: 6, at: [0, 8.8, .086], n: [0, 0, 1] }); }

  /* glass clamp. Local axes: u = along the glass, v = across it, x = width. O lies 26 mm above and 22 mm in front of the top of its post */
  const O = new T.Group, Y1 = 1152.6; put(all, O, 0, Y1 + 50 + 25.8, ZP + 22.2);
  { const g = new T.Group, prof = [[8.5, 0], [8.5, 33], [8.1, 37], [7.2, 41], [5.8, 45.5], [4.2, 49], [2.4, 50.6], [0, 51]].map(p => new T.Vector2(p[0] * s, p[1] * s)); g.add(new T.Mesh(new T.LatheGeometry(prof, 48), DK)); put(g, up(cy(8.2, .5, HOLE)), 0, -.4, 0); put(all, g, 0, Y1, ZP);
    /* ring points (u, v): square in the middle, bevelled at both ends */
    const R = G(Math.PI / 4); O.add(R);   /* local y = u, local z = v */
    const op = Q.arc(0, 0, 13.7, 61.5, 298.5, 40).map(([a, b]) => [a, b]), body = (x0, x1, e) => { const a = [[6.4, -18], [-13.4, -18], [-30.7, -18], [-30.7, -9], [-30.7, 9.2], [-30.7, 18], [-13, 18], [6.4, 18]], b = a.slice(); b[2] = [-13.4 - 8.65, -13.4]; b[5] = [-22, 13.6]; const cs = q => { const m = [...q, ...op.slice().reverse().map(p => p)]; return m; }; return [x0, x1].map((x, i) => cs(i ? b : a).map(p => [x, p[0], p[1]])); };
    const tri = (ring, x) => { const sh = new T.Shape(ring.map(p => new T.Vector2(p[0] * s, p[1] * s))), q = new T.ShapeGeometry(sh); return q; };
    const mesh = (r0, r1, cap) => { const v = [], n = r0.length, q = (a, b, c) => v.push(...a, ...b, ...c); for (let i = 0; i < n; i++) { const j = (i + 1) % n; q(r0[i], r1[i], r1[j]); q(r0[i], r1[j], r0[j]); } const pts = r1.map(p => new T.Vector2(p[1], p[2])), f = T.ShapeUtils.triangulateShape(pts, []); if (cap) f.forEach(t => q(r1[t[0]], r1[t[1]], r1[t[2]])); const geo = new T.BufferGeometry; geo.setAttribute('position', new T.Float32BufferAttribute(v.map(c => c * s), 3)); geo.computeVertexNormals(); const m = DK.clone(); m.side = T.DoubleSide; return new T.Mesh(geo, m); };
    for (const e of [-1, 1]) { const sg = e * 6, [r0, r1] = body(sg, e * 28.5); R.add(mesh(r0, r1, true)); }
    { const [r0] = body(-6, 0), r1 = r0.map(p => [6, p[1], p[2]]); R.add(mesh(r0, r1, false)); }
    k.part('clamp', R, { zoom: 3.4, at: [.2, -.05, .185], n: [0, 0, 1] });
    /* white insert that turns in the body: three jaws */
    const ins = o => { const h = new T.Group; h.rotation.set(0, Math.PI / 2, 0); h.add(pl(o.map(([u, v]) => [-v, u]), 57.4, WHITE, .3)); put(R, h, -28.7, 0, 0); return h; }, r = 13.4, seg = v => { const a = Math.acos(Math.abs(v) / r) * 180 / Math.PI; return a; };
    const a1 = seg(7.6), a3 = seg(7.3); ins(Q.arc(0, 0, r, -90 - a1, -90 + a1, 24).filter(p => p[0] < 11.5)); ins([[-9.5, -4.5], [12, -4.5], [12, 1.6], [-9.5, 1.6]]); ins(Q.arc(0, 0, r, 90 - a3, 90 + a3, 24).filter(p => p[0] < 11.5)); { const a = Math.acos(9.4 / r) * 180 / Math.PI; ins(Q.arc(0, 0, r, 180 - a, 180 + a, 16)); }
    /* fixing screws at the back and the clamp block of the tilt screw */
    { const d = G(0, Math.PI); d.add(cy(4, 2.4, KN)); put(R, d, -19.6, -24, -18); put(R, bx(12, 5, 10, KN), -19.6, -33.2, -2.3); }
    /* tightening screw */
    const kn = new T.Group; put(R, kn, 0, 1.8, 18); kn.add(cy(2.5, 4, BRASS, { seg: 24 })); put(kn, cy(2.5, 14, BRASS, { seg: 24 }), 0, 0, -14.5); for (let i = 0; i < 5; i++) put(kn, rg(2.75, 2.3, .4, BRASS), 0, 0, -10 + i * 3); { const c = new T.Mesh(new T.CylinderGeometry(5.1 * s, 3.9 * s, 12.4 * s, 40), KN); c.rotation.x = -Math.PI / 2; put(kn, c, 0, 0, 9.8); for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, o = bx(1, .8, 10.5, KN), h = new T.Group; h.rotation.z = a; o.rotation.y = -.097; put(h, o, 4.7, 0, 10); kn.add(h); } put(kn, cy(3.6, .5, KN), 0, 0, 15.9); }
    k.part('tight', kn, { zoom: 2.6, at: [0, 0, .165], n: [0, 0, 1] });
    const wh = new T.Group; put(R, wh, -19.6, -21.8, 18); wh.add(cy(5.2, 9, KN, { seg: 36 })); { const q = knob(10.5, 5); put(wh, q, 0, 0, 8.4); } k.part('tilt', wh, { zoom: 2.8, at: [0, 0, .137], n: [0, 0, 1] });
    /* glass */
    const GL = new T.MeshPhysicalMaterial({ color: '#c9dedc', roughness: .05, metalness: 0, transparent: true, opacity: .34, clearcoat: 1, clearcoatRoughness: .05, side: T.DoubleSide, depthWrite: false }), gl = new T.Group, pane = pl(P.rr(208, 278, 40, 0, 0, 12), 3, GL, .2); pane.renderOrder = 5; gl.add(pane); put(R, gl, 0, -8.2 + 139, -7.5);
    k.part('glass', gl, { zoom: 5.5, at: [.55, .75, .032], n: [0, 0, 1] });
    { const d = P.flat(cy(2.6, .15, P.ink('#2c86d3'), { seg: 28 })); d.renderOrder = 6; put(gl, d, -93, -87, 3.05); k.part('dot', d, { zoom: 3, at: [0, 0, .002], n: [0, 0, 1] }); } }

  /* the monitor of the package, buttons towards the presenter */
  if (kind) { const box = new T.Group, kk = Object.create(k); kk.scene = box; kk.part = () => { }; (kind == 'plus' ? PIONEERMON : EXPLORERMON)(kk, 17); box.children.filter(o => o.isLight).forEach(o => box.remove(o)); box.scale.setScalar(s / .022); put(all, box, 0, YT + (kind == 'plus' ? 28 : 28.5), 0); k.part('monitor', box, { zoom: 6.5, at: [-1.2, .56 - .27, .9], n: [0, 1, 0] }); }
  P.backlight(k.scene); P.finish(all);
}
