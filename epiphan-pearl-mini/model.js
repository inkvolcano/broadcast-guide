/* Epiphan Pearl Mini. Millimetres, 0.05 units per mm. Size 261 x 172 x 60 (specifications, page 39 of the user guide).
   Front, top and rear measured in the pictures on pages 19, 20 and 149, the cover underneath in the picture on page 140. The maker's logo is left out. */
function PearlMini(k) {
  const T = k.T, s = .05, P = HDParts(k, s), { rb, cy, rg, bx, put, HOLE } = P, half = Math.PI / 2, root = new T.Group, Y0 = 30, D2 = 86; k.scene.add(root);
  const BODY = P.dark('#202427', .55, { metalness: .25, reflectivity: .35 }), CAP = P.dark('#191d20', .55, { metalness: .25, reflectivity: .35 }), DK = P.dark('#040506', .4), BLK = P.dark('#060606', .55), GLASS = P.dark('#020203', .12, { envMapIntensity: .35 }), CHR = P.CHR, INK = '#e6eaec', G = () => new T.Group;
  const part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o };
  const print = (w0, h0, M, draw) => { const o = k.screen(w0 * s, h0 * s, w0 * M, (c, w, h) => { c.clearRect(0, 0, w, h); c.textBaseline = 'middle'; draw((t, x, y, mm, a = 'center', col = INK, st = '500') => { c.font = `${st} ${mm * 1.38 * M}px "Open Sans",Arial,"Liberation Sans",sans-serif`; c.textAlign = a; c.fillStyle = col; c.fillText(t, w / 2 + x * M, h / 2 - y * M) }, c, (x, y) => [w / 2 + x * M, h / 2 - y * M], M) }); o.material.transparent = true; o.material.depthWrite = false; o.raycast = () => { }; return o };
  /* case: one side profile, pulled out over the width. Points are [towards the rear, height above the table] */
  const PR = [[-86, 4.6], [86, 4.6], [86, 47], [76, 60], [-76, 37], [-86, 23]].map(([z, y]) => [z, y - Y0]), slab = (w, m, b) => { const g = G(), o = P.holed(P.shape(PR), [], w, m, b); o.rotation.y = half; put(g, o, -w / 2, 0, 0); return g };
  { const g = G(); g.add(slab(245.4, BODY, .5)); for (const a of [-1, 1]) put(g, slab(7.4, CAP, 1.1), a * 126.8, 0, 0); part('case', g, 11, { at: [-105 * s, (47 - Y0) * s, 20 * s] }); root.add(g) }
  /* faces: straight front and rear, the sloping bands, the top */
  const tilt = (p, y, z, a) => { const g = G(); g.position.set(0, (y - Y0) * s, z * s); g.rotation.x = -a; p.add(g); return g };
  const front = k.face(root, 'left', 0, 0, D2 * s), rear = k.face(root, 'right', 0, 0, -D2 * s), top = tilt(root, 48.5, 0, half - Math.atan2(23, 152)), band = tilt(root, 30, 81, Math.atan2(10, 14)), rband = tilt(rear, 53.5, -5, Math.atan2(10, 13));
  const F = (o, x, y, z = 0) => put(front, o, x, y - Y0, z), B = (o, x, y, z = 0) => put(rear, o, x, y - Y0, z);
  for (const g of [band, rband]) { const o = print(44, 8, 20, t => { t('PEARL', 6.5, -.4, 5.2, 'right', '#0a0b0c', '800'); t('MINI', 7.6, .9, 2.4, 'left', '#0a0b0c', '800') }); put(g, o, 84, 0, .4) }
  /* touch screen: 7 inch, under one sheet of glass. The top plane runs from z 76 to z -76; the centre of the glass is 2.5 mm in front of the middle */
  { const g = G(); g.add(rb(182, 126, .5, 3, GLASS, .2)); const c0 = { ch: [{ n: 'HDMI-A', sig: 1, a: 1, ly: ['Layout 1'], live: 0, pv: 0 }, { n: 'HDMI-B', sig: 1, a: 1, ly: ['Layout 1'], live: 0, pv: 0 }], s: 'grid', pv: 1, ctl: 1, st: 1, i: 0, hp: 0, one: {}, src: [] };
    const o = k.screen(154 * s, 86 * s, 1600, (c, w, h, S) => { c.setTransform(1, 0, 0, 1, 0, 0); if (S.rot) c.setTransform(-1, 0, 0, -1, w, h); c.scale(w / 800, h / 480); try { PTS.draw(c, S.v || c0) } catch (e) { PTS.draw(c, { ...c0, s: 'off' }) } c.setTransform(1, 0, 0, 1, 0, 0) }); put(g, o, 0, -1.5, .56); part('screen', g, 11); put(top, g, 0, -2.5, 0) }
  /* front */
  const led = (id, x, on) => { const g = G(); g.add(rg(2.6, 2.1, .25, BLK)); const o = P.flat(cy(2.15, .3, P.ink('#ffffff').clone(), { seg: 28 })); g.add(o); k.screens.push(S => o.material.color.copy(P.C(on(S)))); F(part(id, g, 4.5), x, 18.8) };
  led('ledp', -104, S => S.pwr === 0 ? '#26292b' : '#ffffff'); led('leds', -89, S => S.s && S.pwr !== 0 ? '#5fb4ff' : '#26292b'); led('ledr', -73.6, S => S.r && S.pwr !== 0 ? '#ff3f7e' : '#26292b');
  { const g = G(); for (const x of [-6, 6]) put(g, P.flat(cy(.75, .06, HOLE, { seg: 20 })), x, 0, .02); F(part('pins', g, 4), -48.2, 18) }
  { const g = G(), w = 25; g.add(P.holed(P.shape(P.rr(w + 1, 3.6, .5)), [P.rr(w, 2.6, .3).reverse()], .15, BLK, .03)); put(g, bx(w, 2.6, .1, HOLE), 0, 0, .06); const card = G(); put(card, rb(24, 2.1, 1.1, .2, P.dark('#0c1a33', .5), .1), 0, 0, 0); g.add(card); k.screens.push(S => { card.visible = S.sd !== false }); F(part('sd', g, 4.5), 48.5, 15.4) }
  const usba = () => { const g = G(); g.add(P.holed(P.shape(P.rr(14.6, 6.9, .7)), [P.rr(13.3, 5.6, .3).reverse()], .7, CHR, .1)); put(g, bx(13.4, 5.7, .1, HOLE), 0, 0, .06); put(g, bx(12, 2.1, .5, k.mat('#1c5fc4', { roughness: .4 })), 0, 1.15, .35); for (const x of [-3.5, -1.2, 1.2, 3.5]) put(g, bx(1.1, .12, .5, P.GOLD), x, .05, .35); for (const x of [-3.2, 3.2]) put(g, bx(2, .5, .4, CHR), x, -2.4, .4); return g };
  F(part('usbf', usba(), 4.5), 82.5, 15);
  const mini = r => { const g = G(); g.add(rg(r + 1, r - .2, .6, BLK)); put(g, rg(r - .2, 1.8, .4, P.NI), 0, 0, 0); g.add(P.flat(cy(1.8, .12, HOLE))); return g };
  F(part('phones', mini(3.1), 4.5), 103, 16.3);
  F(print(261, 50, 11, (t, c, q, M) => { t('Power', -104, 13.7 - Y0, 1.8); t('Streaming', -89, 13.7 - Y0, 1.8); t('Recording', -73.6, 13.7 - Y0, 1.8); const [x, y] = q(110.3, 16.4 - Y0); c.strokeStyle = c.fillStyle = INK; c.lineWidth = .4 * M; c.beginPath(); c.arc(x, y, 1.5 * M, Math.PI, 0); c.stroke(); c.fillRect(x - 1.8 * M, y, .9 * M, 1.5 * M); c.fillRect(x + .9 * M, y, .9 * M, 1.5 * M) }), 0, Y0, .1);
  /* rear */
  { const g = G(); g.add(P.flat(rb(8.5, 3.4, .06, .6, HOLE))); B(part('lock', g, 4), -118.4, 28, .02) }
  { const g = G(); g.add(rg(6, 5.2, .25, DK)); put(g, cy(5.2, 1, BLK, { top: 4.9 }), 0, 0, 0); const o = print(6, 6, 40, (t, c, q, M) => { c.strokeStyle = '#8b9094'; c.lineWidth = .45 * M; c.beginPath(); c.arc(3 * M, 3.1 * M, 1.5 * M, -half + .55, 1.5 * Math.PI - .55); c.stroke(); c.beginPath(); c.moveTo(3 * M, 1.2 * M); c.lineTo(3 * M, 2.9 * M); c.stroke() }); put(g, o, 0, 0, 1.06); B(part('power', g, 4.5, { press: .05 }), -113, 17.5) }
  { const g = G(); g.add(rg(4.6, 3.2, .8, BLK)); g.add(P.flat(cy(3.2, .1, HOLE))); put(g, rg(3.2, 2.6, .5, P.NI), 0, 0, 0); put(g, cy(.9, .8, P.NI), 0, 0, 0); B(part('dc', g, 4.5), -97.7, 20) }
  const up = o => { const g = G(); o.rotation.z = half; g.add(o); return g };
  B(part('usba', up(usba()), 4.5), -81.8, 22); B(part('usbb', up(usba()), 4.5), -70, 22);
  B(part('hdmio', up(P.hdmi()), 4.5), -54.9, 23.8); B(part('hdmia', up(P.hdmi()), 4.5), 1.3, 23.8); B(part('hdmib', up(P.hdmi()), 4.5), 17.3, 23.8);
  B(part('lan', P.rj45(true), 4.5), -35.7, 21.8); B(part('sdi', P.bnc(11), 4.5), -16, 18);
  const rca = c => { const g = G(); g.add(rg(5.4, 4.4, .8, CHR)); put(g, rg(4.4, 3.4, 5.5, CHR), 0, 0, 0); put(g, cy(3.4, 4.6, k.mat(c, { roughness: .45 })), 0, 0, 0); put(g, cy(1.5, .06, HOLE), 0, 0, 4.6); return g };
  { const g = G(); put(g, rca('#f1f1ee'), 0, 7.5, 0); put(g, rca('#c3202b'), 0, -7.5, 0); B(part('rca', g, 5), 34.8, 28.5) }
  B(part('jack', mini(2.7), 4.5), 52.5, 21.5);
  const combo = () => { const g = G(); g.add(cy(12.8, 1.6, BLK, { seg: 64, top: 12.4 })); put(g, rg(12.4, 10.4, 1, DK, 64), 0, 0, 1.4); put(g, cy(10.4, .3, HOLE, { seg: 64 }), 0, 0, 1.5); put(g, cy(9.8, .5, P.dark('#0b0c0d', .4), { seg: 64 }), 0, 0, 1.6); put(g, rg(4.1, 3.2, .3, DK), 0, 0, 2.05); put(g, P.flat(cy(3.3, .08, HOLE)), 0, 0, 2.08); for (const [x, y] of [[-6.4, 0], [6.4, 0], [0, -6.6]]) { put(g, P.flat(cy(1.7, .06, HOLE, { seg: 24 })), x, y, 2.1); put(g, rg(1.5, 1, .12, P.GOLD), x, y, 2.1) } put(g, bx(1.8, 1.6, .3, HOLE), 0, 9.3, 2);
    const t = P.pl([[-5, 0], [5, 0], [5.8, 3], [5.6, 5.6], [3.8, 7.2], [-3.8, 7.2], [-5.6, 5.6], [-5.8, 3]], 2, k.mat('#c9c6bd', { metalness: .7, roughness: .38 }), .5); put(g, t, 0, 10.6, 1); put(g, P.text('PUSH', 2, { color: '#77736a' }), 0, 14.2, 3.06); return g };
  B(part('xlr1', combo(), 5), 75, 29.2); B(part('xlr2', combo(), 5), 104, 29.2);
  { const g = G(); g.add(rg(1.5, 1.05, .15, DK)); const o = P.flat(cy(1.1, .12, P.ink('#fff').clone(), { seg: 20 })); g.add(o); k.screens.push(S => o.material.color.copy(P.C(S.ph && S.pwr !== 0 ? '#ff3a2a' : '#0b0c0c'))); B(part('phl', g, 4), 120, 14.3) }
  for (const [x, y] of [[-117.5, 41], [-.5, 41], [117.5, 41], [44, 28.4], [64.6, 41.9], [85, 17.6], [93.9, 41.9], [114.4, 17.6]]) B(P.cross(x == 44 || y == 17.6 || y == 41.9 ? 1.9 : 2.2), x, y);
  B(print(261, 50, 11, (t, c, q, M) => { const L = (a, x, y, m = 1.9) => t(a, x, y - Y0, m); L('12V DC', -97.7, 10.3); L('USB A', -81.8, 10.3); L('USB B', -70, 10.3); L('HDMI OUT', -54.9, 10.3); L('SDI', -16, 8.4); L('HDMI A', 1.3, 10.3); L('HDMI B', 17.3, 10.3); L('RCA', 34.8, 13.2); L('3.5mm', 52.5, 13.2); L('XLR/TRS 1', 75, 13.2); L('XLR/TRS 2', 104, 13.2); L('L', 41.5 + 2.6, 36); L('R', 44, 21); L('AUDIO INPUTS', 72, 8.3, 2);
    c.strokeStyle = c.fillStyle = INK; c.lineWidth = .3 * M; const ln = p => { c.beginPath(); p.forEach(([x, y], i) => { const a = q(x, y - Y0); i ? c.lineTo(...a) : c.moveTo(...a) }); c.stroke() }, ci = (x, y, r, f) => { const a = q(x, y - Y0); c.beginPath(); c.arc(...a, r * M, 0, 7); f ? c.fill() : c.stroke() };
    ln([[28, 11], [28, 8.3], [61, 8.3]]); ln([[83, 8.3], [117.6, 8.3], [117.6, 11]]);
    /* power sign */ { const [x, y] = q(-113, 9.6 - Y0); c.beginPath(); c.arc(x, y, 1.2 * M, -half + .6, 1.5 * Math.PI - .6); c.stroke(); ln([[-113, 11.2], [-113, 9.8]]) }
    /* centre-positive sign */ ci(-101.3, 13.3, .9); ln([[-101.8, 13.3], [-100.8, 13.3]]); ci(-97.7, 13.3, .45, 1); { const [x, y] = q(-97.7, 13.3 - Y0); c.beginPath(); c.arc(x, y, 1 * M, .7, 2 * Math.PI - .7); c.stroke() } ln([[-100.4, 13.3], [-98.7, 13.3]]); ln([[-97.3, 13.3], [-95, 13.3]]); ci(-94.1, 13.3, .9); ln([[-94.6, 13.3], [-93.6, 13.3]]); ln([[-94.1, 13.8], [-94.1, 12.8]]);
    /* network sign */ const sq = (x, y) => { const a = q(x - .7, y + .7 - Y0); c.fillRect(...a, 1.4 * M, 1.4 * M) }; sq(-35.7, 12.6); for (const x of [-38, -35.7, -33.4]) sq(x, 9.4); ln([[-35.7, 12], [-35.7, 9.6]]); ln([[-38, 9.6], [-38, 11], [-33.4, 11], [-33.4, 9.6]]) }), 0, Y0, .1);
  /* underside: feet, cover of the SSD slot, holes for the VESA plate. Which long side is the front is not in the guide */
  const under = k.face(root, 'bottom', 0, (4.6 - Y0) * s, 0), U = (o, x, y, z = 0) => put(under, o, x, y, z);
  { const g = G(); for (const x of [-105, 105]) for (const y of [-57, 57]) put(g, cy(6, 4.6, BLK, { top: 5.4 }), x, y, 0); part('feet', g, 9, { at: [105 * s, 57 * s, 4 * s] }); under.add(g) }
  { const g = G(); g.add(P.flat(rb(128, 32, .05, 2.4, HOLE))); put(g, rb(127.2, 31.2, .5, 2, BODY, .1), 0, 0, .02); put(g, P.cross(2.4), -60, 0, .5); for (const [x, y] of [[-45, 15.6], [54, 15.6], [-45, -15.6], [54, -15.6]]) put(g, P.flat(bx(1.6, 1, .1, HOLE)), x, y, .56); U(part('ssd', g, 8), 31.5, -57) }
  { const g = G(); for (const x of [-37.5, 37.5]) for (const y of [-37.5, 37.5]) { put(g, rg(3.1, 2, .1, DK), x, y, 0); put(g, P.flat(cy(2, .08, HOLE)), x, y, .02) } U(part('vesa', g, 9, { at: [37.5 * s, 37.5 * s, 0] }), 0, 0) }
  P.finish(root); return root;
}
