/* Ultra Encode AIO. Millimetres, .045 units per mm. Case 214.9 x 128.2 x 44.55 mm from the specifications.
   Positions measured in Magewell's own straight pictures of the front and rear; top and sides follow its product photos. */
function UltraEncodeAIO(k) {
  const T = k.T, s = .045, P = HDParts(k, s), { rb, cy, rg, bx, pl, put } = P, W = 214.9, D = 128.2, H = 44.55, YS = .973, root = new T.Group; k.scene.add(root);
  const BODY = P.dark('#080707', .55, { envMapIntensity: .5 }), PLATE = P.dark('#080707', .6, { envMapIntensity: .45 }), GAP = P.dark('#020202', .9), ANT = P.dark('#050505', .5, { envMapIntensity: .6 }), HOLE = P.HOLE, INK = '#f1f1ee', G = () => new T.Group;
  /* cross section seen from the front, with the two wide grooves over the top and under the bottom */
  const g1 = 38.4, g2 = 46.7, X = v => v - W / 2, Y = v => H / 2 - v, half = [[0, 41.6], [2.9, H], [g1, H], [g1, H - .7], [g2, H - .7], [g2, H]], pts = [...half, ...half.map(([x, y]) => [W - x, y]).reverse(), [W, 4.4], [W - 2.9, 2], [W - 8, .1], [W - g1 + 1.2, 0], [W - g1, 1.2], [W - g2, 1.2], [W - g2 - 2.6, 0], [g2 + 2.6, 0], [g2, 1.2], [g1, 1.2], [g1 - 1.2, 0], [8, .1], [2.9, 2], [0, 4.4]];
  put(root, pl(pts.map(([x, y]) => [X(x), Y(y)]), D - 1, BODY), 0, 0, -D / 2 + .5);
  const F = (side, w, off) => { const f = k.face(root, side, ...off.map(v => v * s)); return { f, at: (o, x, y, d = 0, ys = YS) => put(f, o, x - w / 2, H / 2 - y * ys, d), tx: (t, x, y, sz, o = {}) => put(f, P.text(t, sz, { color: INK, w: 700, ...o }), x - w / 2, H / 2 - y * YS, .75) } };
  const part = (id, o, z = 4.6) => { k.part(id, o, { zoom: z }); return o }, Z = .55;
  const front = F('left', W, [0, 0, D / 2 - .5]), rear = F('right', W, [0, 0, -D / 2 + .5]), L = F('front', D, [-W / 2, 0, 0]), R = F('rear', D, [W / 2, 0, 0]);
  /* the front and rear plates lie between the end caps, with a thin dark gap around them */
  const slot = (x, y, l, w = 2.35) => P.rr(w, l, w / 2, x - W / 2, H / 2 - y * YS, 5).reverse(), fv = [], rv = [];
  for (let i = 0; i < 13; i++) { const x = 10.7 + i * 4; if (i % 2) fv.push(slot(x, 13.2, 7.3), slot(x, 22.2, 7.3), slot(x, 28.9, 2.7), slot(x, 33.7, 2.7)); else fv.push(slot(x, 17.7, 7.3), slot(x, 26.8, 7.3)) }
  for (let i = 0; i < 13; i++) { const x = 148.3 + i * 3.97; if (i % 2) { rv.push(slot(x, 10, 7.2, 2.2), slot(x, 18.9, 7.2, 2.2)); if (i > 4) rv.push(slot(x, 25.8, 2.6, 2.2)) } else { rv.push(slot(x, 14.6, 7.2, 2.2)); if (i == 2) rv.push(slot(x, 20.9, 2.6, 2.2)); if (i == 4) rv.push(slot(x, 22.2, 4.6, 2.2)); if (i > 4) rv.push(slot(x, 23.5, 7.2, 2.2)) } }
  for (const [f, hs] of [[front, fv], [rear, rv]]) { put(f.f, bx(W - 5.8, 40.6, .1, GAP), 0, -.25, .05); put(f.f, P.holed(P.shape(P.rr(W - 6.8, 40, .4, 0, -.1)), hs, .4, PLATE, .08), 0, 0, .1) }
  /* sides: a seam half way, seven slots above it that run on over the top, seven below it */
  for (const [f, sgn] of [[L, -1], [R, 1]]) { f.at(bx(D - 1, .5, .1, GAP), D / 2, 24.3, 0);
    for (let i = 0; i < 7; i++) { const z = (i - 3) * 7.6, o = rb(3.1, 14, .12, 1.4, HOLE), q = rb(3.1, 11.5, .12, 1.4, HOLE); put(f.f, o, z, H / 2 - 9.5, 0); put(f.f, q, z, H / 2 - 34.8, 0) }
    for (const z of [-1, 1]) for (const y of [11.5, 33.5]) f.at(cy(.9, .1, HOLE), D / 2 + z * 55, y, 0) }
  const top = k.face(root, 'top', 0, (H / 2 - .02) * s, 0);
  for (const a of [-1, 1]) { const g = G(); g.add(rb(14.4, 53.5, .05, .8, GAP)); for (let i = 0; i < 8; i++) put(g, rb(14, 4.3, .12, .3, BODY), 0, (i - 3.5) * 7.6 * .93, .03); for (const z of [-1, 1]) put(g, cy(1.6, .2, P.NI2), a * -3.2, z * 23.2, .1); put(top, g, a * (W / 2 - 10.6), 0, .02);
    for (const z of [-1, 1]) { const c = P.cross(1.7); put(top, c, a * (W / 2 - 11), z * 56, -.35) } }
  /* front */
  { const g = G(); for (let i = 0; i < 1; i++) g.add(P.text('MAGEWELL', 3.5, { color: '#62c4f0', w: 800, maxWidth: 26 * s })); put(front.f, g, 76.2 - W / 2, H / 2 - 11.4 * YS, .75) }
  front.tx('Ultra Encode AIO', 107, 22.7, 4, { w: 500 });
  const usbA = () => { const g = G(); g.add(rb(14.4, 7.3, .1, .6, HOLE)); put(g, k.frame(14 * s, 6.8 * s, .8 * s, .4 * s, .4 * s, P.NI2)); put(g, bx(11.6, 2, .8, P.PLB), 0, 1.2, .2); for (let i = 0; i < 4; i++) put(g, bx(1.1, .7, .12, P.GOLD), -3.6 + i * 2.4, -.1, .5); return g };
  const ICO = k.mat('#e8e8e4', { roughness: .6, metalness: 0 }), bar = (g, x, y, w, h, a = 0) => { const o = bx(w, h, .06, ICO); o.rotation.z = a; put(g, o, x, y, .03) };
  { front.at(part('usbf', usbA()), 91.1, 32.2, Z); const g = G(); bar(g, 0, 0, 3.2, .2); put(g, cy(.32, .06, ICO), -1.6, 0); put(g, pl([[1.4, -.35], [2, 0], [1.4, .35]], .06, ICO)); bar(g, -.2, .32, .85, .2, .8); bar(g, .55, .6, .5, .2); put(g, cy(.22, .06, ICO), .9, .6); bar(g, -.45, -.32, .85, .2, -.8); bar(g, .2, -.6, .5, .2); bar(g, .55, -.6, .4, .4); front.at(g, 91.1, 39.7, .6) }
  { const g = G(); g.add(rb(27, 3.8, .12, .7, HOLE)); for (const x of [-1, 1]) put(g, bx(.9, 2.4, .3, P.NI2), x * 12.6, 0, .15); for (let i = 0; i < 9; i++) put(g, bx(1.2, .5, .1, P.GOLD), -9.6 + i * 2.4, -.9, .14); front.at(part('sd', g), 118.6, 35.4, Z); front.tx('SD CARD', 118.6, 39.7, 1.7, { w: 800 }) }
  { const g = G(), w = 46.7, h = 25.1; g.add(rb(63.8, 31.8, .9, 3.4, P.dark('#010101', .12, { envMapIntensity: .8 }), .2)); ['#cbcbcb', '#ffff00', '#00ffff', '#00ff00', '#ff00ff', '#ff0000', '#0000ff', '#000000'].forEach((c, i) => { const o = P.glow(w / 8, h, .04, 0, c); o.material.toneMapped = false; put(g, o, -w / 2 + w / 16 + i * w / 8, 0, 1) }); put(g, P.glow(21, 5.4, .04, 0, '#000000'), 0, 0, 1.08); put(g, P.text('NO SIGNAL', 2.9, { color: '#ffffff', w: 400 }), 0, 0, 1.3); front.at(part('lcd', g, 5), 176.5, 24.1, Z) }
  /* rear, seen from the rear */
  const lab = [['DC 9-18V', 55, 40.7], ['USB', 77.9, 12.4], ['ETH/POE+', 77.9, 40.7], ['IN', 96.5, 12.4], ['LOOP THRU', 112.2, 12.4], ['IN', 128, 40.7], ['LOOP THRU', 146.1, 40.7], ['CONFIG', 159, 40.7], ['STATUS', 165.4, 33.2], ['REC', 172.9, 33.2], ['LIVE', 179, 33.2], ['LINE IN', 187.9, 40.7], ['LINE OUT', 199.2, 40.7]]; for (const [t, x, y] of lab) rear.tx(t, x, y, 1.75, { w: 800 });
  { const g = G(), K = P.dark('#060607', .5); g.add(rb(10.3, 15, 1, .4, K, .4)); const r = rb(5, 11, 1.6, .5, P.dark('#0a0b0c', .4), .3); r.rotation.x = -.13; put(g, r, 0, 0, .9); const i = rb(1.4, 2.8, .1, .1, ICO); i.rotation.x = -.13; put(g, i, 0, 2.7, 2.95); const o = rg(1, .65, .1, ICO); o.rotation.x = -.13; put(g, o, 0, -3.4, 2.15); rear.at(part('switch', g), 55, 16.7, Z) }
  { const g = G(); g.add(rg(4.3, 3.1, .9, P.CHR)); g.add(cy(3.1, .1, HOLE)); put(g, cy(1, 1.2, P.NI, { top: .8 }), 0, 0, .1); rear.at(part('dc', g), 55, 32.3, Z) }
  rear.at(part('usbr', usbA()), 77.9, 19.7, Z); { const g = G(), b = P.rj45(); b.scale.set(.89, .96, .9); g.add(b); rear.at(part('eth', g), 77.9, 31.7, Z) }
  for (const [id, x] of [['hin', 96.5], ['hout', 111.3]]) { const g = G(), b = P.hdmi(); b.rotation.z = -Math.PI / 2; g.add(b); rear.at(part(id, g), x, 27.8, Z) }
  for (const [id, x] of [['sin', 128], ['sout', 146.1]]) { const g = G(), b = P.bnc(13); b.scale.set(.84, .84, 1); put(g, b, 0, 0, -2.6); rear.at(part(id, g, 5), x, 30.7, Z) }
  const lamp = c => { const g = G(); g.add(cy(1.25, .1, HOLE)); put(g, cy(.95, .25, k.mat(c, { roughness: .4, metalness: 0 })), 0, 0, .05); return g };
  for (const [id, x] of [['lh', 104.3], ['ls', 136.9], ['lst', 166.8], ['lrec', 172.8], ['llive', 179]]) rear.at(part(id, lamp('#5c5e60'), 3.6), x, 36.7, Z);
  { const g = G(), b = P.usbc(); b.rotation.z = Math.PI / 2; g.add(b); rear.at(part('cfg', g), 159, 31.8, Z) }
  for (const [id, x] of [['lin', 187.9], ['lout', 199.2]]) { const g = G(); g.add(cy(2.95, .1, HOLE)); put(g, rg(2.85, 1.75, .5, P.PLB)); put(g, cy(1.75, .12, HOLE)); rear.at(part(id, g), x, 35, Z) }
  /* antennas: a joint on the rear panel, a round foot, a grip and a flat blade */
  [['antl', 14], ['antr', W - 13.8]].forEach(([id, x]) => { const g = G(), up = (o, y, d = 21) => { o.rotation.x = -Math.PI / 2; put(g, o, 0, y, d) }; g.add(cy(6, 2, P.NI2, { seg: 6 })); put(g, cy(5.4, 16, ANT), 0, 0, 1.5);
    up(cy(6.5, 28, ANT), -8.2); up(cy(6.5, 7, ANT, { top: 4.6 }), 19.8); up(rb(8.2, 12.4, 27.4, 2.6, ANT, .8), 26.8); const b = rb(6.4, 13, 81, 2.4, ANT, 1.2); up(b, 54.2); for (const a of [-1, 1]) { const c = rb(10.4, 24, .8, 5, ANT, .3); c.rotation.y = a * Math.PI / 2; put(g, c, a * 3.9, 40, 21); for (let i = 0; i < 3; i++) put(g, bx(.12, .35, 6.4, P.NI2), a * 4.75, 45.5 - i * 4, 21) }
    rear.at(part(id, g, 10), x, 18.6, Z) });
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const f = cy(4.7, 1.2, P.dark('#050505', .9)); f.rotation.x = Math.PI / 2; put(root, f, x * (W / 2 - 23.4), -H / 2 + .1, z * (D / 2 - 20)) }
}
