/* Pro Convert IP to USB. Millimetres, 0.1 units per mm. Case 98.1 x 56.78 x 18 mm from the maker's specifications.
   Positions measured in the drawing on page 6 of the manual; colors from the photos on the maker's product page. */
function IpToUsb(k) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, bx, put } = P, W = 56.78, D = 98.1, H = 18, root = new T.Group; k.scene.add(root);
  const AL = k.mat('#a9acb2', { metalness: .75, roughness: .42 }), AL2 = k.mat('#c3c6cb', { metalness: .85, roughness: .3 }), BLK = P.dark('#020203', .35, { envMapIntensity: .35 }), HOLE = new T.MeshBasicMaterial({ color: 0 }), GR = '#4c5058';
  const F = (side, z) => { const f = k.face(root, side, ...(side == 'left' ? [0, 0, z * s] : side == 'right' ? [0, 0, -z * s] : [0, z * s, 0])), h = side == 'top' ? D : H; return { f, at: (o, x, y, d = 0) => put(f, o, x - W / 2, h / 2 - y, d) } };
  const top = F('top', -H / 2); put(top.f, rb(W, D, H - .5, 6.2, AL, .3)); put(top.f, rb(W - .4, D - .4, .5, 6, AL2, .3), 0, 0, H - .5); put(top.f, rb(W - 2, D - 2, .15, 5.2, BLK, .05), 0, 0, H - .05);
  { const t = P.text('MAGEWELL', 7, { color: '#c9ccd1', w: 800 }); t.rotation.z = Math.PI / 2; put(top.f, t, 0, 0, H + .14); }
  const G = () => new T.Group, front = F('left', D / 2), rear = F('right', D / 2), part = (id, o, z) => { k.part(id, o, { zoom: z }); return o; };
  /* USB end: the socket, three small holes and the SuperSpeed sign */
  { const g = G(); g.add(rb(9.4, 3.7, .06, 1.8, HOLE)); put(g, k.frame(9.2 * s, 3.5 * s, .3 * s, .3 * s, 1.6 * s, P.NI2)); put(g, rb(6.6, .75, .35, .2, P.dark('#0a0a0b', .5)), 0, 0, .05); front.at(part('usb', g, 4), 28.5, 12); }
  for (const [x, y] of [[20.6, 12], [36.6, 12]]) front.at(cy(.75, .05, HOLE), x, y); front.at(cy(.7, .05, HOLE), 42.5, 13.1);
  { const g = G(), m = P.dark('#121419', .6, { envMapIntensity: .3 }); put(g, P.text('SS', 2.2, { color: GR, w: 700 }), -1.9, 0, .02); put(g, bx(3.2, .25, .04, m), 1.4, 0); const a = bx(1.2, .22, .04, m); a.rotation.z = .8; put(g, a, 1.3, .45); const b = bx(1.2, .22, .04, m); b.rotation.z = -.8; put(g, b, 1.9, -.45); put(g, cy(.32, .04, m), 1.8, .9); put(g, bx(.55, .55, .04, m), 2.4, -.9); const c = cy(.45, .04, m, { seg: 3 }); c.rotation.z = -Math.PI / 2; put(g, c, 3.1, 0); front.at(g, 28.2, 5.6, .03); }
  /* network end: the clip side points to the top */
  { const g = G(), op = [[-6.2, -4.6], [-6.2, 2], [-3.2, 2], [-3.2, 3.4], [-2, 3.4], [-2, 4.6], [2, 4.6], [2, 3.4], [3.2, 3.4], [3.2, 2], [6.2, 2], [6.2, -4.6]]; g.add(rb(15.3, 10.6, .05, .4, HOLE)); put(g, P.holed(P.shape(P.rr(15.1, 10.4, .3)), [op], .35, AL, .05)); for (const x of [-5.2, 5.2]) put(g, bx(2.4, 1.6, .06, P.dark('#050506', .5)), x, 3.6, .35); for (let i = 0; i < 8; i++) put(g, bx(.35, 3, .1, P.GOLD), -3.5 + i, -2.7, .06); rear.at(part('net', g, 5), 28.6, 10.5); put(rear.f, P.text('ETH', 2.2, { color: GR, w: 600 }), 28.6 - W / 2, H / 2 - 3, .05); }
}
