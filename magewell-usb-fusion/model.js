/* USB Fusion. Millimetres, .05 units per mm. 186 x 101.2 x 30 mm from the specifications, feet included.
   Outline, buttons and ports measured in Magewell's straight pictures of the top, front and rear. */
function USBFusion(k) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, pl, put } = P, H = 30, root = new T.Group; k.scene.add(root);
  const G = () => new T.Group, HOLE = P.HOLE, BODY = P.dark('#0b0b0c', .5, { envMapIntensity: .4 }), VENT = P.dark('#020202', .7, { envMapIntensity: .3 }), INK = '#f1f1ee', ICO = k.mat('#e8e8e4', { roughness: .6, metalness: 0 }), LEDC = k.mat('#8d9195', { roughness: .6, metalness: 0 });
  const part = (id, o, z = 5) => { k.part(id, o, { zoom: z }); return o };
  /* local frame with z up; the front of the unit is at -y */
  const up = G(); up.rotation.x = -Math.PI / 2; put(root, up, 0, -H / 2, 0);
  const wall = [[79, 0], [79, 19.5], [82.6, 27], [91.6, 35.6], [92.4, 37.4], [91.6, 39.6], [75.5, 50.1], [73.6, 50.6]], plate = [[78.6, 0], [78.6, 19.5], [81.4, 26], [81.8, 28.6], [81.2, 31.6], [79.4, 34.4], [76.6, 36.2], [73.6, 36.7]];
  const loop = (q, z, d = 0) => { const o = [], f = (x, y) => o.push([x - Math.sign(x) * d, y - Math.sign(y) * d, z]); q.forEach(([x, y]) => f(x, y)); [...q].reverse().forEach(([x, y]) => f(-x, y)); q.slice(1).forEach(([x, y]) => f(-x, -y)); [...q].reverse().slice(0, -1).forEach(([x, y]) => f(x, -y)); return o };
  up.add(P.skin([loop(wall, 5.7, .9), loop(wall, 6.6), loop(wall, 24.2), loop(wall, 24.7, .25), loop(wall, 25, .8), loop(plate, 29.6, -.4), loop(plate, 29.85, .1), loop(plate, 30, .9)], BODY));
  /* open grilles on both short sides */
  for (const a of [-1, 1]) { const g = G(); up.add(g); const X = v => a * v, rim = [[90.4, -31], [90.4, 31], [91.4, 33.4], [93, 31.6], [93, -31.6], [91.4, -33.4]].map(([x, y]) => [X(x), y]); put(g, pl(a > 0 ? rim.reverse() : rim, 14, VENT), 0, 0, 8.9);
    for (let i = -8; i <= 8; i++) { const y = i * 3.72, far = Math.abs(y) > 19.5 ? 79 + (Math.abs(y) - 19.5) * .6 : 79, q = pl([[X(far - .5), 9.2], [X(91), 9.2], [X(91), 22.7], [X(far - .5), 27.2]].slice()[a > 0 ? 'slice' : 'reverse'](), 1.3, VENT); q.rotation.x = Math.PI / 2; put(g, q, 0, y + .65, 0) } }
  /* feet */
  for (const x of [-73.7, 73.7]) for (const y of [-43.5, 43.5]) { put(up, cy(3.85, 6, BODY), x, y, .7); put(up, cy(3.2, .8, P.BLK), x, y, 0) }
  { const t = k.face(root, 'top', 0, H / 2 * s, 0), L = P.text('MAGEWELL', 11.4, { color: '#c6c8ca', w: 900, maxWidth: 68.7 * s }); put(t, L, 0, 0, .12) }
  /* five buttons in the front slope */
  const sym = (g, pts) => pts.forEach(([x, y, w, h]) => put(g, bx(w, h, .05, ICO), x, y, .03));
  ['1', '2', '3', 'pip', 'sbs'].forEach((n, i) => { const g = G(); g.add(rb(14, 9.7, .5, 1.6, BODY, .2)); put(g, rb(13, 8.7, .2, 1.2, HOLE), 0, 0, .42); const c = rb(12.4, 8.1, 1, 1, P.dark('#020202', .5, { envMapIntensity: .3 }), .25); put(g, c, 0, 0, .3); const f = G(); put(g, f, 0, 0, 1.32);
    if (n.length < 2) f.add(P.text(n, 3.4, { color: INK, w: 800 })); else { sym(f, [[0, 1.9, 5.6, .35], [0, -1.9, 5.6, .35], [-2.7, 0, .35, 4], [2.7, 0, .35, 4]]); sym(f, n == 'sbs' ? [[0, 0, .35, 4]] : [[-1.2, .3, 2.8, .35], [.35, -.9, .35, 2.6]]) }
    g.rotation.x = -70 * Math.PI / 180; put(root, g, (i - 2) * 20.3, 27.35 - H / 2, 43.4); part('b' + (i + 1), g, 5) });
  const F = (side, z) => { const f = k.face(root, side, 0, 0, z * s); return { at: (o, x, y, d = 0) => put(f, o, x, y - H / 2, d), tx: (t, x, y, h, o = {}) => put(f, P.text(t, h, { color: INK, w: 800, ...o }), x, y - H / 2, .12) } }, fr = F('left', 50.6), re = F('right', -50.6);
  fr.at(rb(143, 14.7, .25, .8, P.dark('#020203', .16, { envMapIntensity: .7 }), .1), 0, 14.9);
  const Z = .28, y0 = 14.8, bar = (g, x, y, w, h, r = 0, m = LEDC) => { const o = bx(w, h, .05, m); o.rotation.z = r; put(g, o, x, y, .03) }, arc = (g, r, a0, a1, w = .3, m = LEDC, x = 0, y = 0) => { const n = 12, out = [], inn = []; for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n; out.push([Math.cos(t) * (r + w / 2), Math.sin(t) * (r + w / 2)]); inn.unshift([Math.cos(t) * (r - w / 2), Math.sin(t) * (r - w / 2)]) } put(g, pl([...out, ...inn], .05, m), x, y, 0) }, pad = (w, h) => { const g = G(); g.add(rb(w, h, .02, .5, P.dark('#020203', .16, { envMapIntensity: .7 }))); return g };
  { const g = pad(5, 5); arc(g, 1.45, Math.PI * .68, Math.PI * 2.32); bar(g, 0, 1.05, .3, 1.6); fr.at(part('lpw', g, 3.6), -56.1, y0, Z) }
  { const g = pad(5.4, 5); for (const r of [.9, 1.75, 2.6]) arc(g, r, Math.PI * .27, Math.PI * .73, .32, LEDC, 0, -1.4); put(g, cy(.3, .05, LEDC), 0, -1.3, 0); fr.at(part('lwf', g, 3.6), -43.5, y0, Z) }
  const lh = (n, usb) => { const g = pad(7.4, 5.2), o = usb ? [[-2.3, 1], [2.3, 1], [2.3, -1.3], [-2.3, -1.3]] : [[-1.5, 1.2], [1.5, 1.2], [2.3, .3], [2.3, -1.3], [-2.3, -1.3], [-2.3, .3]]; o.forEach((p, i) => { const q = o[(i + 1) % o.length], dx = q[0] - p[0], dy = q[1] - p[1]; bar(g, -.6 + (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.hypot(dx, dy) + .2, .24, Math.atan2(dy, dx)) }); bar(g, -.6, -.5, 2.9, .35); put(g, P.text(n, 2.3, { color: '#8d9195', w: 700 }), 2.6, 1.2, .1); return g };
  [['l1', '1', -30.6], ['l2', '2', -18], ['l3', '3', -5.4]].forEach(([id, n, x], i) => fr.at(part(id, lh(n, i == 2), 3.6), x, y0, Z));
  { const g = pad(4.8, 5); for (const a of [0, Math.PI]) for (const r of [1.1, 2]) arc(g, r, a - .85, a + .85, .28); put(g, cy(.55, .05, LEDC)); bar(g, 0, 0, 2.4, .26); fr.at(part('lli', g, 3.6), 44.6, y0, Z) }
  { const g = pad(4.8, 5); arc(g, 1.7, 0, Math.PI, .3); for (const a of [-1, 1]) put(g, rb(.85, 1.7, .05, .3, LEDC), a * 1.6, -.6); arc(g, 1.5, -Math.PI * .5, -.35, .25, LEDC, .1, -.4); fr.at(part('lhs', g, 3.6), 57.4, y0, Z) }
  const jack = () => { const g = G(); g.add(rg(2.6, 1.85, .5, P.PLB)); g.add(cy(1.9, .06, HOLE)); return g };
  fr.at(part('lin', jack(), 4), 50.2, y0, Z); fr.at(part('hs', jack(), 4), 63, y0, Z);
  /* rear, seen from the rear */
  { const g = G(); g.add(cy(3, .08, HOLE)); put(g, rg(3.05, 2.7, .25, P.dark('#0b0b0c', .5))); put(g, cy(1, .3, P.NI, { top: .8 }), 0, 0, .05); re.at(part('dc', g), -60.2, 13.4) }
  { const g = G(), c = P.usbc(); g.add(c); const u = G(); put(g, u, 0, -4, 0); bar(u, 0, 0, 3.4, .22, 0, ICO); put(u, cy(.42, .05, ICO), -1.7, 0); put(u, pl([[1.5, -.4], [2.2, 0], [1.5, .4]], .05, ICO)); bar(u, -.4, .4, 1, .2, .75, ICO); bar(u, .4, .75, .8, .2, 0, ICO); bar(u, 0, -.4, 1, .2, -.75, ICO); bar(u, .7, -.75, .7, .2, 0, ICO); re.at(part('uout', g), -47.6, 14) }
  { const g = G(), c = P.rj45(); c.scale.set(.84, .82, .9); g.add(c); re.at(part('eth', g), -28.9, 12) }
  { const g = G(), B = k.mat('#1a3fb8', { roughness: .45, metalness: 0 }); g.add(rb(13.2, 5.9, .08, .3, HOLE)); put(g, k.frame(12.8 * s, 5.5 * s, .4 * s, .3 * s, .2 * s, P.dark('#0e1a55', .5))); put(g, bx(11.6, 2.2, 1, B), 0, -.9, .3); for (let i = 0; i < 4; i++) put(g, bx(1, .7, .1, P.GOLD), -3.4 + i * 2.27, .5, .2); re.at(part('web', g), -5, 11) }
  const num = n => { const g = G(); g.add(cy(1.15, .06, ICO)); put(g, P.text(n, 1.9, { color: '#1b1c1e', w: 800 }), 0, 0, .15); return g };
  for (const [id, x] of [['h2', 17.1], ['h1', 39.2], ['hout', 61.3]]) { const g = G(), c = P.hdmi(); c.rotation.z = Math.PI; g.add(c); re.at(part(id, g), x, 11.4) }
  for (const [t, x, y] of [['12V/3A', -60.2, 19.1], ['OUT', -47.6, 19.1], ['ETHERNET', -28.9, 19.1], ['WEB', -5.1, 19.1], ['CAMERA', -5, 16.6], ['HDMI', 16.8, 19.1], ['CAMERA', 17.1, 16.6], ['HDMI', 38.8, 19.1], ['COMPUTER', 39.2, 16.6], ['OUT', 61.3, 16.6]]) re.tx(t, x, y, 1.95);
  re.at(num('3'), -.9, 19.7, .02); re.at(num('2'), 21.5, 19.7, .02); re.at(num('1'), 43.5, 19.7, .02);
}
