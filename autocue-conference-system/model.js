/* 3D model of the Autocue Conference System. Millimetres, 1 mm = .01 units.
   x to the right as the speaker sees it, y 0 = top of the base, z towards the speaker, z 0 = middle of the base.
   Places: one camera fit on the two photos of the whole unit in the guide (tools/fitcs.py), ruler = the 17 inch screen of the monitor on the cover. One pixel is about 3 mm. */
function CONF(k) {
  const T = k.T, s = .01, P = HDParts(k, s), { cy, rg, bx, rb, put, pl, HOLE } = P, V = (...a) => new T.Vector3(...a), all = new T.Group; all.position.y = .48; k.scene.add(all);
  const G = (x = 0, y = 0, z = 0) => { const g = new T.Group; g.rotation.set(x, y, z); return g; }, wrap = (g, m) => { g.add(m); return g; }, UP = m => wrap(G(-Math.PI / 2), m), DN = m => wrap(G(Math.PI / 2), m), SX = (e, m) => wrap(G(0, e * Math.PI / 2), m), BA = m => wrap(G(0, Math.PI), m), mir = f => { for (const e of [-1, 1]) f(e); }, part = (i, g, o) => { all.add(g); k.part(i, g, o); return g; };
  const BK = P.dark('#17191b', .5), DK = P.dark('#0e1011', .55), KN = P.dark('#111314', .4), AL = P.dark('#1b1e20', .42), PLT = P.dark('#1f2224', .5), STEEL = P.NI, CAP = P.dark('#5d6266', .7), CLOTH = P.dark('#151517', 1, { side: T.DoubleSide }), BRASS = k.mat('#b8952e', { roughness: .4, metalness: .7 }), GOLD = k.mat('#c9a646', { roughness: .3, metalness: .85 });
  const hex = (r = 3.2, m = KN) => { const g = new T.Group; g.add(cy(r, 1.6, m, { top: r * .8 })); put(g, cy(r * .48, .12, HOLE, { seg: 6 }), 0, 0, 1.6); return g; };
  const knurl = (r, h, m, n = 26) => { const g = new T.Group; g.add(cy(r * .95, h, m)); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = bx(r * .09, r * .09, h * .86, m); b.rotation.z = a; put(g, b, Math.cos(a) * r * .95, Math.sin(a) * r * .95, h / 2); } return g; };
  const panel = (pts, th, m, holes = []) => { const p = pts.map(q => V(...q)), u = p[1].clone().sub(p[0]).normalize(), n = u.clone().cross(p[2].clone().sub(p[0])).normalize(), w = n.clone().cross(u), g = new T.Group, f = p.map(q => { const d = q.clone().sub(p[0]); return [d.dot(u), d.dot(w)]; }); g.add(P.holed(P.shape(f), holes, th, m, .2)); g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u, w, n)); g.position.copy(p[0]).multiplyScalar(s); return g; };
  const knob = (r = 7.5, l = 7) => { const g = new T.Group; g.add(cy(3, 5, STEEL)); put(g, knurl(r, l, KN, 30), 0, 0, 4); put(g, cy(r * .7, .2, BK), 0, 0, 4 + l); return g; };
  const live = (c, W, H) => { c.fillStyle = '#050607'; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, H / 2); c.scale(-1, 1); c.fillStyle = '#f4f6f6'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${H * .125}px Barlow,Arial`; ['Good evening', 'and welcome.', 'This is the text', 'that you read', 'from the glass.'].forEach((t, i) => c.fillText(t, 0, (i - 2) * H * .185)); c.restore(); };
  const PZ = -216;

  /* base: folded sheet with two pairs of slots and four feet */
  { const g = new T.Group, hs = [-51, -39, 39, 51].map(x => P.rr(4.5, 310, 2.2, x, 2).reverse()); put(g, UP(P.holed(P.shape(P.rr(460, 366, 3)), hs, 3, BK, .6)), 0, -3, 0); mir(e => { put(g, bx(3, 33, 366, BK), e * 228.5, -19.5, 0); put(g, bx(460, 33, 3, BK), 0, -19.5, e * 181.5); }); put(g, bx(452, 1.5, 358, DK), 0, -34.5, 0); part('base', g, { zoom: 8, at: [1.6, 0, 1.0], n: [0, 1, 0] });
    const f = new T.Group; mir(e => mir(q => { put(f, DN(cy(10, 11, P.dark('#2b2e30', .9), { top: 8.6 })), e * 214, -36, q * 168); })); part('feet', f, { zoom: 5, at: [2.14, -.42, 1.77], n: [.5, -.2, 1] }); }

  /* foot of the lower stem: upright plate, clamp for the tube, plate under the base with two thumb screws */
  { const g = new T.Group; put(g, bx(92, 117, 3, AL), 0, 58, -188); mir(e => { put(g, bx(3, 117, 22, AL), e * 44.5, 58, -198); }); put(g, UP(P.holed(P.shape(P.rr(36, 50, 9)), [P.rr(22, 22, 10.9, 0, 5).reverse()], 117, AL, .5)), 0, 0, -211); put(g, bx(92, 40, 3, AL), 0, -20, -186); put(g, bx(92, 3, 60, AL), 0, -38, -160); part('foot', g, { zoom: 6, at: [.46, .7, -1.98], n: [1, 0, -.2] });
    const t = new T.Group; mir(e => put(t, BA(knob(8, 8)), e * 31, 16, -189.5)); part('footscrews', t, { zoom: 5, at: [.31, .16, -2.02], n: [0, 0, -1] }); }

  /* stems, collar */
  { const g = new T.Group; put(g, UP(cy(11, 690, BK)), 0, 10, PZ); put(g, UP(cy(8.4, 90, BK)), 0, 720, PZ); part('lower', g, { zoom: 9, at: [.11, 4.2, PZ * s], n: [1, 0, .3] });
    const c = new T.Group; put(c, UP(knurl(15.5, 32, KN, 34)), 0, 699, PZ); part('collar', c, { zoom: 5, at: [.155, 7.15, PZ * s], n: [1, 0, .3] });
    const u = new T.Group; put(u, UP(cy(6, 6, STEEL)), 0, 809, PZ); put(u, UP(cy(8.4, 412, BK)), 0, 812, PZ); part('upper', u, { zoom: 9, at: [.084, 10.2, PZ * s], n: [1, 0, .3] }); }

  /* glass holder: steel pin, thumb screw, joint with knob, clamp with two knobs */
  const TH = 47 * Math.PI / 180, YH = 1262, F = put(all, G(Math.PI / 2 - TH), 0, YH, PZ);
  { const g = new T.Group; put(g, UP(cy(4.6, 26, STEEL)), 0, YH - 46, PZ); put(g, rb(17, 34, 14, 5, BK, .8), 0, YH - 12, PZ - 7); part('holder', g, { zoom: 5, at: [-.085, (YH - 10) * s, PZ * s], n: [-1, 0, .3] });
    const a = new T.Group; put(a, SX(-1, cy(2.4, 6, STEEL)), -8, YH - 26, PZ); put(a, SX(-1, knurl(6.5, 6, KN, 22)), -14, YH - 26, PZ); part('pinscrew', a, { zoom: 4, at: [-.2, (YH - 26) * s, PZ * s], n: [-1, 0, .3] });
    const q = new T.Group; put(q, SX(1, cy(4, 5, STEEL)), 8.5, YH - 8, PZ); put(q, SX(1, knurl(10.5, 8, KN, 34)), 13, YH - 8, PZ); part('angleknob', q, { zoom: 4, at: [.21, (YH - 8) * s, PZ * s], n: [1, 0, .2] });
    const c = new T.Group, FELT = k.mat('#c9a868', { roughness: .95 }); put(c, bx(64, 8, 22, BK), 0, 4, 0); mir(e => put(c, bx(64, 34, 5, BK), 0, 21, e * 8.5)); mir(e => put(c, bx(63, 33, 2.6, FELT), 0, 21.6, e * 4.6)); F.add(c); k.part('clamp', c, { zoom: 5, at: [-.32, .28, .085], n: [-1, .3, .4] });
    const n = new T.Group; for (const x of [-4, 20]) { put(n, BA(cy(2.6, 7, STEEL)), x, 17, -11); put(n, BA(rb(12, 9, 9, 3.6, KN, .6)), x, 17, -17); } F.add(n); k.part('clampknobs', n, { zoom: 4, at: [.2, .17, -.265], n: [0, .3, -1] }); }
  { const g = new T.Group, GL = new T.MeshPhysicalMaterial({ color: '#dfe7e8', roughness: .03, metalness: .15, transparent: true, opacity: .42, clearcoat: 1, clearcoatRoughness: .02, side: T.DoubleSide, depthWrite: false }), q = put(g, pl(P.rr(190, 260, 36, 0, 138), 5, GL, .4), 0, 0, -2.5); q.renderOrder = 6; put(g, pl([...P.rr(190.6, 260.6, 36.2, 0, 138)], 5.1, new T.MeshStandardMaterial({ color: '#4f8f80', transparent: true, opacity: .18, side: T.DoubleSide, depthWrite: false }), .1), 0, 0, -2.55); F.add(g); k.part('glass', g, { zoom: 6, at: [.4, 1.9, .03], n: [0, 0, 1] });
    const d = new T.Group; put(d, P.flat(cy(3.4, .2, P.ink('#2f6fd6'))), 74, 32, 2.8); F.add(d); k.part('dot', d, { zoom: 3.4, at: [.74, .32, .032], n: [0, 0, 1] }); }

  /* monitor: an example, 17 inch */
  { const g = new T.Group, X = 187.5, Z = 167.5, y = 92, z = -20, b2 = P.dark('#1c1f21', .6, { side: T.DoubleSide }); put(g, UP(P.holed(P.shape(P.rr(2 * X, 2 * Z, 5)), [P.rr(338, 270.4, 1).reverse()], 24, BK, 1.2)), 0, y - 24, z); put(g, UP(bx(345, 280, 3, DK)), 0, y - 8, z); put(g, UP(bx(2 * X - 6, 2 * Z - 6, 1.5, b2)), 0, y - 23.4, z);
    const A = [[-X + 40, y - 23.5, z - Z + 40], [X - 40, y - 23.5, z - Z + 40], [X - 40, y - 23.5, z + Z - 40], [-X + 40, y - 23.5, z + Z - 40]], B = [[-X + 74, 14, z - Z + 60], [X - 74, 14, z - Z + 60], [X - 74, 14, z + Z - 60], [-X + 74, 14, z + Z - 60]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; g.add(panel([A[j], A[i], B[i], B[j]], .8, b2)); } g.add(panel([B[0], B[1], B[2], B[3]], .8, b2)); part('monitor', g, { zoom: 8, at: [X * s, (y - 12) * s, .6], n: [1, 0, .2] });
    const m = new T.Group; put(m, UP(rb(150, 160, 3, 3, BK, .4)), 0, 0, z); mir(e => mir(q => { put(m, UP(cy(5, 14, BK)), e * 45, 0, z + q * 50); put(m, DN(hex(4.4, STEEL)), e * 45, -3.2, z + q * 50); })); part('monfix', m, { zoom: 6, at: [.74, .03, (z + 60) * s], n: [1, .4, .3] });
    const sc = new T.Group, q = G(-Math.PI / 2); q.add(k.screen(3.38, 2.704, 1024, live)); put(sc, q, 0, y - 3, z); part('screen', sc, { zoom: 8, at: [-.6, (y - 2.6) * s, .6], n: [0, 1, 0] }); }
  P.backlight(k.scene); P.finish(all);
}
