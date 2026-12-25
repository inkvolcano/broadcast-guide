/* 3D model of the Teradek VidiU X. Millimetres; x = left to right seen from the front, y = up, front towards +z, from the middle.
   Size 105 x 75 x 28 mm from the reference guide, page 20. Front and rear measured in the photos on page 4 (8.4 and 8.5 dots per mm); the reset hole and the top in the photos of the online manual. */
function VidiUX(k) {
  const s = .07, B = PrismBits(k, s), { T, P, HOLE, line, tx, G, rb, cy, rg, bx, put, arc, dot, poly, INK } = B, root = new T.Group; k.scene.add(root);
  const L = 52.5, Z = 37.5, H = 13.25, PI = Math.PI, BODY = P.dark('#141618', .48), GLS = P.dark('#060607', .16), CAP = P.dark('#24272b', .45);
  /* housing: a sleeve with rounded lips; the front and rear panels lie a little lower */
  const prof = (z, h) => { const o = [], r = 4.2, q = 9.3, d = .7; for (const [cx, cy0, a] of [[z - r, h - r, 0], [-z + r, h - r, 1], [-z + r, -h + r, 2], [z - r, -h + r, 3]]) { for (let i = 0; i <= 10; i++) { const t = (a + i / 10) * PI / 2; o.push([cx + Math.cos(t) * r, cy0 + Math.sin(t) * r]); } if (a == 1) o.push([-z, q], [-z + d, q], [-z + d, -q], [-z, -q]); if (a == 3) o.push([z, -q], [z - d, -q], [z - d, q], [z, q]); } return o; };
  const S0 = k.face(root, 'rear', (-L + 1.5) * s, 0, 0); S0.add(P.pl(prof(Z, H), 2 * L - 3, BODY));
  /* end caps with cut corners */
  for (const [d, id] of [[1, 'usb'], [-1, 'sd']]) { const g = new T.Group, a = Z - .1, b = H - .1, c = 3.2; g.add(P.pl([[a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c], [-a + c, -b], [a - c, -b], [a, -b + c]], 1.5, CAP, .55)); k.part(id, g, { zoom: 6.5, az: d * -.35, el: .1 }); k.face(root, d > 0 ? 'rear' : 'front', d * (L - 1.5) * s, 0, 0).add(g); }
  for (const x of [-42.5, 42.5]) for (const z of [-28, 28]) k.face(root, 'bottom', x * s, -H * s, z * s).add(cy(2.6, 1.2, P.dark('#0a0a0b', .9), { top: 2.2 }));
  /* front */
  const FR = k.face(root, 'left', 0, 0, (Z - .7) * s); put(FR, P.pl([[-50.9, -9.2], [50.9, -9.2], [50.9, 9.2], [-50.9, 9.2]], .3, GLS), 0, 0, 0);
  { const g = new T.Group; g.add(rg(5.1, 4.8, .5, P.dark('#1c1d1f', .4))); g.add(cy(4.75, .7, P.dark('#0c0c0d', .4), { top: 4.3, seg: 64 })); put(g, dot(1.05, '#d3222b'), 0, 0, .74); k.part('cast', g, { press: .02, zoom: 4.4 }); put(FR, g, -37.9, -.2, .3); }
  { const g = new T.Group, m = k.screen(45.7 * s, 11.42 * s, 1024, VX_OLED); put(g, rb(52, 12.6, .04, .4, P.dark('#020203', .2)), 0, 0, 0); put(g, m, -.8, 0, .08); k.part('oled', g, { zoom: 5 }); put(FR, g, 0, 0, .3); }
  { const g = new T.Group; g.add(cy(7.2, .04, GLS, { seg: 64 })); put(g, rg(3.5, 2.9, .3, P.dark('#0a0a0b', .5)), 0, 0, 0); const j = cy(2.55, 1.9, P.dark('#1d1f21', .45), { top: 2.25, seg: 48 }); put(g, j, 0, 0, 0); for (let i = 0; i < 4; i++) { const q = line([[-.95, -.45], [0, .45], [.95, -.45]], .3), c = new T.Group; c.rotation.z = i * PI / 2; put(c, q, 0, 5, .1); g.add(c); } k.part('nav', g, { zoom: 4.4 }); put(FR, g, 38, -.2, .3); }
  /* top: symbols with a light under each */
  const TP = k.face(root, 'top', 0, (H + .02) * s, 0), led = (id, x, g, c) => { const q = new T.Group; put(q, P.flat(k.mesh(new T.PlaneGeometry(7 * s, 6.4 * s), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))), 0, -1); put(q, g, 0, 0, .02); put(q, dot(.55, c), 0, -2.7, .03); put(q, G(line(arc(0, 0, .62, 0, 2 * PI, 20), .1, '#4a4e52')), 0, -2.7, .02); k.part(id, q, { zoom: 4, el: -.3 }); put(TP, q, x, -28.4, 0); };
  led('lvid', -9.3, G(line([[-1.7, .9], [.8, .9], [.8, -.9], [-1.7, -.9], [-1.7, .9]], .24), line([[.8, .3], [1.6, .8], [1.6, -.8], [.8, -.3]], .24)), '#eef6ff');
  { const p = [...arc(-1.15, -.3, .6, 1.5 * PI, .55 * PI, 6), ...arc(-.15, .15, .9, .9 * PI, .2 * PI, 8), ...arc(1.1, -.25, .65, .55 * PI, -.5 * PI, 8)]; p.push(p[0]); led('lnet', 0, G(line(p, .24)), '#dff0ff'); }
  led('lcast', 9.3, G(dot(1.05)), '#e0262e');
  put(TP, tx('TERADEK', 4.4, { w: 700 }), 0, 0, .02); put(TP, tx('Vidiu X', 2.3, { w: 500 }), 38.5, -28.2, .02);
  /* rear. x runs left to right seen from the rear */
  const RC = k.face(root, 'right', 0, 0, (-Z + .7) * s), y0 = -7.8, lab = (t, x) => put(RC, tx(t, 1.35, { w: 600 }), x, y0, .36), add = (id, o, x, y, zoom = 4) => { k.part(id, o, { zoom }); put(RC, o, x, y, .3); }; put(RC, P.pl([[-50.9, -9.2], [50.9, -9.2], [50.9, 9.2], [-50.9, 9.2]], .3, P.dark('#0e0f11', .5)), 0, 0, 0);
  add('hdmi', P.hdmi(), -38.2, -2.2); add('hdmio', P.hdmi(), -18.5, -2.2); lab('IN', -38.2); lab('HDMI', -28.5); lab('OUT', -18.6);
  { const g = B.jack(3.1); put(g, rg(2.4, 1.85, .7, P.GOLD), 0, 0, 0); add('mic', g, -2.9, -3.1); put(RC, B.lin(), -2.9, y0, .36); }
  { const g = new T.Group, b = P.rj45(); b.scale.set(.95, .92, 1); g.add(b); add('eth', g, 13.2, -.3); put(RC, B.net(), 13.2, y0, .36); }
  { const g = new T.Group; g.add(rg(1.25, .95, .1, P.dark('#1c1d1f', .4))); g.add(cy(.95, .05, HOLE, { seg: 32 })); add('reset', g, 28.8, -3.2, 3.6); const q = G(line(arc(0, 0, .95, .12 * PI, .82 * PI, 12), .24), line(arc(0, 0, .95, 1.12 * PI, 1.82 * PI, 12), .24), poly([[1.5, .5], [.95, -.2], [.4, .5]].reverse()), poly([[-1.5, -.5], [-.95, .2], [-.4, -.5]].reverse())); put(RC, q, 28.8, y0, .36); }
  add('usbc', P.usbc(), 40.2, -4); lab('TYPE-C', 40.2);
  P.backlight(root); P.finish(root);
}
