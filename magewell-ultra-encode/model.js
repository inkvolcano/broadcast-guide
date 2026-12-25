/* Ultra Encode HDMI and SDI. Millimetres, 0.08 units per mm. Case 106.6 x 106.2 x 25 mm from the data sheets.
   Positions measured in the photos on pages 11 and 12 of the manual, after straightening each side to its real size. */
function UltraEncode(k, m) {
  const T = k.T, s = .08, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, W = 106.6, D = 106.2, H = 25, root = new T.Group; k.scene.add(root);
  const BODY = P.dark('#030405', .72, { envMapIntensity: .3, reflectivity: .1 }), HOLE = P.HOLE, INK = '#d5dbde', sdi = m == 'sdi';
  /* case: a folded sheet. Top and sides stand 1.2 mm past the front and rear plates */
  put(root, bx(W - 2.4, H - 1.4, D - 2.4, BODY), 0, -.5, 0);
  put(root, bx(W, 1.2, D, BODY), 0, H / 2 - .6, 0); for (const d of [-1, 1]) put(root, bx(1.2, H, D, BODY), d * (W / 2 - .6), 0, 0); put(root, bx(W - 2.4, 1, D - 1, BODY), 0, -H / 2 + .5, 0);
  /* a face with positions from its left and top edge */
  const F = (side, z) => { const f = k.face(root, side, ...(side == 'left' ? [0, 0, z * s] : side == 'right' ? [0, 0, -z * s] : side == 'rear' ? [z * s, 0, 0] : side == 'front' ? [-z * s, 0, 0] : [0, z * s, 0])), w = /left|right|top/.test(side) ? W : D, h = side == 'top' ? D : H; return { f, at: (o, x, y, d = 0) => put(f, o, x - w / 2, h / 2 - y, d), tx: (t, x, y, sz, o = {}) => put(f, P.text(t, sz, { color: INK, w: 600, ...o }), x - w / 2, h / 2 - y, .06) } };
  const part = (id, o, z = 4.6) => { k.part(id, o, { zoom: z }); return o; }, G = () => new T.Group;
  const Z = D / 2 - 1.2, front = F('left', Z), rear = F('right', Z), jack = r => { const g = G(); g.add(cy(r + .55, .12, P.dark('#050709', .7))); put(g, rg(r + .25, r - .55, .35, P.PLB)); put(g, cy(r - .55, .2, HOLE)); return g; };
  /* front */
  front.at(part('lout', jack(2.5)), 16.3, 15.8); front.tx('LINE OUT', 17.9, 9.6, 2); front.at(part('lin', jack(2.5)), 28, 15.9); front.tx('LINE IN', 29.6, 9.6, 2);
  [['pwr', 'PWR', 39.2], ['in', 'IN', 47.3], ['live', 'LIVE', 55.3], ['eth', 'ETH', 63.3], ['wifi', 'Wi-Fi', 71.3]].forEach(([id, t, x]) => { const g = G(); g.add(cy(1.65, .12, P.dark('#0a0b0c', .6, { envMapIntensity: .4 }), { seg: 32 })); put(g, cy(1.35, .1, P.dark('#0d0e0e', .5, { envMapIntensity: .4 }), { seg: 32 }), 0, 0, .1); front.at(part('led-' + id, g, 4), x, 14.2); front.tx(t, x, 9.6, 2); });
  { const g = G(); g.add(rb(13.4, 6, .15, .5, HOLE)); put(g, k.frame(12.6 * s, 5.2 * s, .5 * s, .35 * s, .4 * s, P.NI2), 0, 0, 0); put(g, bx(10.6, 1.9, .5, P.PLB), 0, .8, .1); for (let i = 0; i < 4; i++) put(g, bx(1.1, .25, .1, P.GOLD), -3.6 + i * 2.4, -.2, .45); front.at(part('opt', g), 89.4, 14.3); front.tx('OPTION', 90.3, 9.3, 2); }
  /* rear, seen from the rear */
  { const g = G(); g.add(cy(4.6, .4, P.GOLD, { seg: 40 })); put(g, cy(4.2, 1.8, P.GOLD, { seg: 6 }), 0, 0, .4); for (let j = 0; j < 8; j++) put(g, rg(3.1, 2.3, .55, P.GOLD), 0, 0, 2.2 + j * .95); put(g, rg(2.9, 2.2, 7.8, P.GOLD), 0, 0, 2.2); put(g, cy(2.2, .1, HOLE), 0, 0, 2.4); put(g, cy(.55, 6.6, P.GOLD), 0, 0, 2.4); rear.at(part('ant', g), 11, 12.3); }
  { const g = G(); g.add(cy(1, .08, HOLE)); g.add(rg(1.25, 1, .1, P.dark('#07090b', .7))); rear.at(part('reset', g, 3.6), 19.8, 14); }
  const X = sdi ? [32.7, 55.4] : [34.2, 56.8];
  if (sdi) for (const [i, id] of ['vin', 'vout'].entries()) { const g = G(); g.add(cy(6.2, .1, HOLE)); const b = P.bnc(13); b.scale.setScalar(.86); g.add(b); rear.at(part(id, g, 5), X[i], 13); }
  else for (const [i, id] of ['vin', 'vout'].entries()) rear.at(part(id, P.hdmi()), X[i], 14.2);
  rear.tx('IN', X[0], 4.4, 2.2); rear.tx('OUT', X[1] + .2, 4.4, 2.2);
  { const g = G(); g.add(rb(16.8, 11, .1, .8, HOLE)); const b = P.rj45(true); b.scale.setScalar(.88); g.add(b); rear.at(part('net', g), 77, 12.6); rear.tx('ETHERNET', 77, 4.4, 2.2); }
  { const g = G(); g.add(rb(10.6, 10, .1, .8, HOLE)); put(g, P.holed(P.shape([[-4.3, -4.1], [4.3, -4.1], [4.3, 2.2], [2.5, 4.1], [-2.5, 4.1], [-4.3, 2.2]]), [[[-3.5, -3.3], [-3.5, 1.9], [-2.1, 3.3], [2.1, 3.3], [3.5, 1.9], [3.5, -3.3]]], .5, P.NI2, .05)); put(g, rb(4.6, 2.9, .5, .2, P.WHT), 0, 0, .1); for (const x of [-1, 1]) for (const y of [-1.65, 1.65]) put(g, bx(1.1, .25, .5, P.GOLD), x, y, .1); rear.at(part('power', g), 94.5, 12.8); rear.tx('POWER 5V', 94.8, 4.4, 2.2); }
  /* sides: 34 slots and two countersunk screws, the same left and right */
  for (const sd of ['rear', 'front']) { const q = F(sd, W / 2); for (let i = 0; i < 34; i++) { const o = rb(1.35, 8.6, .05, .67, HOLE); q.at(o, (sd == 'rear' ? 8.7 : D - 98.3) + i * 2.715, 8.1); } for (const x of [7.4, 98.2]) { const g = P.cross(2.9); q.at(g, x, 18.3, -.35); } }
  /* top */
  { const q = F('top', H / 2); q.tx(sdi ? 'Ultra Encode SDI' : 'Ultra Encode HDMI', 53.4, 49, 5, { w: 500 }); q.tx('MAGEWELL', 53.4, 55, 2.9, { color: '#4a86dc', w: 700 }); }
  /* antenna, pictured on page 51: a pivot on the socket and a flat blade */
  { const RUB = P.dark('#060607', .75), g = G(), up = G(); put(g, cy(5, 9, RUB, { top: 4.6 }), 0, 0, 2.6); put(g, rb(10, 11, 10, 2.2, RUB, .8), 0, 0, 11.4); put(up, cy(4.7, 22, RUB, { top: 5 }), 0, 0, 0); put(up, rb(9.4, 7, 58, 3, RUB, .8), 0, 0, 20); put(up, rb(11, 5.4, 78, 2.6, RUB, 1), 0, 0, 74); up.rotation.x = -Math.PI / 2; put(g, up, 0, -9, 16.4); k.part('blade', g, { zoom: 18, at: [0, 60 * s, 16 * s] }); rear.at(g, 11, 12.3); k.extra('ant', g); }
}
