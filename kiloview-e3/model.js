/* Kiloview E3. Millimetres, 0.08 units per mm. Case 140 x 100 x 28 mm from the data sheet.
   Front and back measured in the drawing of the quick start guide, top, sides and the diamonds on the front in the maker's photos. */
function KVE3(k) {
  const T = k.T, s = .08, P = HDParts(k, s), CO = c => new T.MeshBasicMaterial({ color: new T.Color(c), toneMapped: false }), { rb, cy, rg, bx, put } = P, W = 140, D = 100, H = 28, root = new T.Group; k.scene.add(root);
  const BODY = k.mat('#505356', { metalness: .55, roughness: .5, envMapIntensity: .55 }), PLATE = k.mat('#494c4f', { metalness: .5, roughness: .55, envMapIntensity: .5 }), GLOSS = P.dark('#010102', .2, { envMapIntensity: .3, reflectivity: .2 }), HOLE = new T.MeshBasicMaterial({ color: 0 }), WELL = P.dark('#020203', .8, { envMapIntensity: .2, reflectivity: .08 }), CH = k.mat('#d5d7d9', { metalness: 1, roughness: .16 }), WH = CO('#f3f5f6'), BL = CO('#12a0e8'), LN = P.dark('#060708', .9, { envMapIntensity: .15 }), INK = '#f0f2f3';
  const G = () => new T.Group, part = (id, o, z = 5) => { k.part(id, o, { zoom: z }); return o; };
  /* case with the small groove halfway up both sides */
  { const h = W / 2, v = H / 2, y = 1.2, n = 1.1, sh = P.shape([[-h, -v], [h, -v], [h, -y], [h - n, -y + n], [h - n, y - n], [h, y], [h, v], [-h, v], [-h, y], [-h + n, y - n], [-h + n, -y + n], [-h, -y]]); put(root, P.holed(sh, [], D, BODY, .25), 0, 0, -D / 2); }
  const F = side => { const w = /left|right|top/.test(side) ? W : D, h = side == 'top' ? D : H, f = k.face(root, side, ...({ left: [0, 0, D / 2 * s], right: [0, 0, -D / 2 * s], rear: [W / 2 * s, 0, 0], front: [-W / 2 * s, 0, 0], top: [0, H / 2 * s, 0] })[side]); return { f, at: (o, x, y, d = 0) => put(f, o, x - w / 2, h / 2 - y, d), tx: (t, x, y, sz, o = {}) => put(f, P.text(t, sz, { color: INK, w: 600, ...o }), x - w / 2, h / 2 - y, (o.z || 0) + .4) } };
  const front = F('left'), back = F('right');
  const usb = () => { const g = G(); g.add(bx(4.2, .24, .05, WH)); put(g, cy(.5, .05, WH), -2.1, 0, 0); const a = k.plate([[0, .45 * s], [0, -.45 * s], [.9 * s, 0]], .05 * s, WH); put(g, a, 1.9, 0, 0); for (const [x, y, u] of [[-.6, .8, 1], [.1, -.8, 0]]) { const l = bx(1.1, .22, .05, WH); l.rotation.z = u ? .9 : -.9; put(g, l, x - .35, y / 2, 0); put(g, bx(.7, .22, .05, WH), x + .3, y, 0); put(g, u ? cy(.32, .05, WH) : bx(.6, .6, .05, WH), x + .8, y, 0); } return g; };
  /* front plate */
  front.at(rb(W - 3, H - 3, .5, 3.3, GLOSS, .12), W / 2, H / 2, -.05); const Z = .5;
  front.at(usb(), 21.4, 6, Z);
  for (const [i, x] of [[1, 17.4], [2, 25.4]]) { const g = G(); g.add(rb(3.9, 9.6, .06, 1.9, WELL)); const c = k.frame(3.5 * s, 9.2 * s, .5 * s, .3 * s, 1.7 * s, k.mat('#4a4d50', { metalness: .9, roughness: .3 })); g.add(c); put(g, rb(1, 6.6, .4, .3, P.PLB), 0, 0, .05); front.at(part('usbc' + i, g, 4), x, 12.5, Z); front.tx(String(i), x, 19.2, 2.1, { z: .15 }); }
  const chev = d => { const g = G(); for (const u of [1, -1]) { const l = rb(2.5, .62, .05, .28, WH); l.rotation.z = u * d * .82; put(g, l, 0, u * .84, 0); } put(g, bx(7, 9, .04, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), 0, 0, -.03); return g; };
  front.at(part('left', chev(1).rotateY(0), 4), 43.7, 13.9, Z); front.at(part('right', chev(-1), 4), 88.2, 13.9, Z);
  { const g = G(); put(g, bx(7, 9, .04, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })), 0, 0, -.03); g.add(rg(1.7, 1.25, .05, WH)); front.at(part('ok', g, 4), 103.2, 13.9, Z); }
  { const g = G(), sc = k.screen(24.5 * s, 14.3 * s, 720, (c, w, h, S) => E3draw(c, w, h, S && S.L || E3L())); put(g, sc, 0, 0, .08); g.add(rb(25, 14.8, .05, .3, GLOSS)); front.at(part('lcd', g, 5), 65.8, 13.9, Z); }
  front.at(part('led', cy(.5, .12, CO('#ffffff')), 3.5), 116.5, 5.3, Z); front.tx('ON', 116.1, 7.1, 1.45, { z: .15 }); front.tx('OFF', 121.2, 7.1, 1.45, { z: .15 });
  { const g = G(), K = P.dark('#0d0e0f', .5, { envMapIntensity: .5 }); g.add(rb(8, 4.9, .06, .25, WELL)); put(g, bx(3.2, 4.1, .15, k.mat('#303336', { metalness: .3, roughness: .5 })), 2.1, 0, 0); put(g, bx(4, 4.3, 1.3, K), -1.8, 0, 0); for (let i = 0; i < 6; i++) put(g, bx(.25, 4.2, .25, K), -3.4 + i * .63, 0, 1.3); front.at(part('power', g, 4), 119.1, 10.8, Z); }
  /* diamonds, positions from the photo; the plate edge cuts the outer ones */
  { const X = p => 1.5 + (p - 40) * .0848, Y = p => 1.5 + (p - 168) * .0871, dia = (px, py, m, fill) => { const x = X(px), y = Y(py), r = 1.45, i = .26, x1 = W - 1.8, y0 = 1.8, y1 = H - 1.8, c = (a, b, q) => { const t = Math.PI / 4, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; };
      const clip = pts => { const cut = (p, f) => { const o = []; for (let n = 0; n < p.length; n++) { const a = p[n], b = p[(n + 1) % p.length], u = f(a), v = f(b); if (u >= 0) o.push(a); if (u * v < 0) { const t = u / (u - v); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o; }; let p = pts; for (const f of [a => x1 - a[0], a => a[1] - y0, a => y1 - a[1]]) p = cut(p, f); return p; };
      const draw = pts => { const p = clip(pts); if (p.length > 2) front.at(k.plate(p.map(([a, b]) => [(a - x) * s, (y - b) * s]), .04 * s, m), x, y, Z); };
      if (fill) draw([[x, y - r], [x + r, y], [x, y + r], [x - r, y]]); else for (const [a, b] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) draw([[x, y + b * r], [x + a * r, y], [x + a * (r - i), y], [x, y + b * (r - i)]]); };
    for (const [x, y, c, f] of [[1597, 172], [1547, 250], [1623, 277], [1655, 235], [1498, 320, 1], [1517, 315, 0, 1], [1578, 306, 1, 1], [1639, 320], [1637, 340, 1], [1451, 375], [1394, 388], [1393, 402, 1, 1], [1395, 434, 1], [1445, 434], [1458, 434], [1332, 450], [1540, 450], [1595, 450, 1, 1], [1655, 400]]) dia(x, y, c ? BL : WH, f);
    front.at(k.frame(2.1 * s, 2.1 * s, .04 * s, .22 * s, .3 * s, BL), X(1603), Y(230), Z); front.at(k.frame(2.1 * s, 2.1 * s, .04 * s, .22 * s, .3 * s, WH), X(1563), Y(307), Z - .02); }
  /* E3 logo: blue outlined E with slab ends, white 3 */
  { const L = (pts, m, o) => { const g = G(); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], q = bx(Math.hypot(c - a, d - b) + o, o, .05, m); q.rotation.z = Math.atan2(d - b, c - a); put(g, q, (a + c) / 2, (b + d) / 2, 0); } return g; };
    front.at(L([[.2, 0], [4.7, 0], [4.7, 1.5], [3.7, 1.5], [3.7, 1.1], [2.2, 1.1], [2.2, 1.9], [3.1, 1.9], [3.1, 2.9], [2.2, 2.9], [2.2, 3.7], [3.7, 3.7], [3.7, 3.3], [4.7, 3.3], [4.7, 4.7], [.2, 4.7], [.2, 3.7], [.9, 3.7], [.9, 1], [.2, 1], [.2, 0]], BL, .3), 124.5, 23.2, Z);
    front.at(L([[0, .5], [3.2, .5], [3.2, 4.3], [0, 4.3]], WH, 1), 130.6, 23.2, Z); front.at(bx(2.4, 1, .05, WH), 132.6, 20.8, Z); }
  /* back plate, seen from the back */
  back.at(rb(W - 2, H - 2, .1, 2.8, WELL), W / 2, H / 2, -.05); back.at(rb(W - 3, H - 3, .4, 2.5, PLATE, .1), W / 2, H / 2); const B = .4;
  const at = (id, o, x, y, z) => back.at(part(id, o, z), x, y, B), tx = (t, x, y, z = 1.75) => back.tx(t, x, y, z, { z: .1 });
  for (const [x, y] of [[4.9, 4.9], [134.9, 4.9], [4.9, 22.8], [134.9, 22.8]]) back.at(P.cross(2.9), x, y, B - .1);
  { const g = G(); g.add(rb(17.4, 14, .1, .3, WELL)); const j = P.rj45(true); j.scale.set(.93, 1.12, 1); g.add(j); at('net', g, 23.2, 14.1); tx('ETHERNET', 23.2, 4.35); tx('PoE', 23.4, 23.4); }
  for (const [id, x, t] of [['hin', 37.9, 'IN'], ['hout', 50.8, 'LOOP']]) { const g = G(), h = P.hdmi(); h.rotation.z = Math.PI / 2; g.add(h); at(id, g, x, 16.7); tx(t, x - .7, 4.35); }
  for (const [id, x, t] of [['sin', 64.8, 'IN'], ['sout', 82.8, 'LOOP']]) { at(id, P.bnc(13), x, 13.8); tx(t, x, 4.35); }
  { const g = G(); g.add(rb(8, 15.2, .1, .8, WELL)); put(g, k.frame(7 * s, 14.4 * s, 1 * s, .5 * s, .4 * s, P.NI2)); put(g, bx(2.2, 12, .9, P.PLB), 1, 0, .1); for (let i = 0; i < 4; i++) put(g, bx(.25, 1.1, .1, P.GOLD), -.2, -3.6 + i * 2.4, .9); at('usba', g, 97.6, 14.9); back.at(usb(), 97.4, 4.2, B); }
  { const g = G(); g.add(rg(2.7, 1.8, .6, P.PLB)); put(g, cy(1.8, .1, HOLE)); at('line', g, 108.7, 9.8, 4); tx('LINE IN', 108.7, 4.35); }
  { const g = G(), hex = cy(5.6, 2.2, CH, { seg: 6 }); hex.rotation.z = Math.PI / 6; g.add(hex); const o = rg(4.3, 3, 7, CH); put(g, o, 0, 0, 2); put(g, cy(3, .2, HOLE), 0, 0, 2.2); put(g, cy(.9, 4, P.NI), 0, 0, 2.3); at('dc', g, 121.5, 13.9, 4); tx('DC12~18V', 121.5, 4.2, 1.6); const p = G(); p.add(bx(5, .16, .05, WH)); put(p, rg(1, .8, .05, WH)); put(p, cy(.35, .06, WH)); for (const x of [-2.6, 2.6]) { put(p, cy(.75, .04, PLATE), x, 0, .02); put(p, rg(.75, .58, .06, WH), x, 0, 0); put(p, bx(.7, .16, .08, WH), x, 0, 0); } put(p, bx(.16, .7, .08, WH), 2.6, 0, 0); back.at(p, 121.5, 6.5, B); }
  /* right side: two columns of two air slots, under the groove */
  { const q = F('rear'); for (const x of [49.3, 65.6]) for (const y of [17.8, 22.4]) q.at(rb(14.6, 2.9, .06, 1.4, HOLE), x, y, .02); }
  /* top: logo on the left part, engraved lines on the right part */
  { const q = F('top'), r = new T.Mesh(new T.RingGeometry(5.6 * s, 8.6 * s, 48, 1, .75, 4.8), BL); r.userData.ink = 1; q.at(r, 32, 52, .06); q.at(cy(3, .06, BL), 32, 52); q.tx('KILOVIEW', 61, 52, 7.2, { color: '#f4f6f7', w: 700, z: -.3 });
    const g = G(); KVweave(P, g, LN, 90, 25, W, D); q.at(g, W / 2, D / 2, .02); }
}
