/* 205.74 x 43.18 x 457.2 mm (data sheet p. 7). Scale: 10 units = 205.74 mm. Positions: front drawing (manual p. 8, 1080 px wide) and rear drawing (p. 9, 1100 px wide). */
function WVR5000(k, id) {
  const W = 205.74, H = 43.18, s = 10 / W, D = 430, q = TekParts(k, s, W, H), P = q.P, u = q.u, T = k.T, root = k.group(null, 0, 0, 0), zf = u(D / 2), F = W / 1080, B = W / 1100, fy = H / 220;
  const body = k.box(u(W), u(H), u(D - 4), q.CASE); root.add(body);
  const f = k.face(root, 'left', 0, 0, u(D / 2 - 2)), r = k.face(root, 'right', 0, 0, -u(D / 2 - 2)), fx = (x, y) => [x * F, y * fy], bx = (x, y) => [x * B, y * fy];
  P.put(f, P.rb(W - 1.2, H - 1.2, 2.2, 1.6, q.PAN, .4)); const g = k.group(f, 0, 0, u(2.2)), G = k.group(r, 0, 0, u(1.6)); P.put(r, P.rb(W - 1.2, H - 1.2, 1.6, .8, q.CASE, .3));
  /* top and side: slots as on the photo */
  const top = k.face(root, 'top', 0, u(H / 2), 0), side = k.face(root, 'front', -u(W / 2), 0, 0); for (const [y, n, w, L] of [[-38, 26, 118, 26], [78, 20, 98, 15]]) for (let i = 0; i < n; i++) { const o = P.bx(2.2, L, .1, P.HOLE); o.rotation.z = -.3; P.put(top, P.flat(o), -14 - w / 2 + i * w / (n - 1), y, .06); }
  for (let i = 0; i < 26; i++) for (let j = 0; j < 7; j++) { const o = P.flat(P.cy(1.5, .06, P.HOLE, { seg: 6 })); P.put(side, o, 95 + (i - 13) * 3.7 + (j % 2 ? 1.85 : 0), 9 - j * 3.2, .03); }
  for (const x of [-70, 0, 70]) P.put(top, P.cross(2.4), x, -D / 2 + 14, 0); for (const z of [-150, 0, 150]) P.put(side, P.cross(2.2), z, -14, 0);
  /* printing */
  const t = (s, x, y, h, o) => q.txt(g, s, ...fx(x, y), h, o); t('Tektronix', 210, 24, 3.4, { w: 700 }); t(id == 'wvr4000' ? 'WVR 4000' : 'WVR 5000', 366, 25, 3.4); t('Thumbnail', 128, 89, 2.4); t('GENERAL', 776, 19, 2.3); t('VERTICAL', 876, 19, 2.3); t('HORIZONTAL', 983, 19, 2.3); t('Inputs', 832, 155, 2.3); t('USB', 1024, 174, 2.5, { w: 700 }); t('VOLUME', 987, 96, 1.7); t('For Menu,\nPress and\nHold Button', 620, 183, 1.75);
  for (const [n, x, y] of [[1, 244, 97], [2, 322, 97], [3, 244, 151], [4, 322, 151], [5, 244, 204], [6, 322, 204]]) t('P' + n, x, y, 1.9);
  const L = p => q.line(g, p.map(a => fx(...a))); L([[230, 204], [208, 204], [208, 50], [358, 50], [358, 204], [334, 204]]); L([[258, 204], [308, 204]]); L([[358, 101], [392, 101], [392, 88]]); L([[446, 72], [438, 72], [438, 180], [446, 180]]); L([[506, 72], [512, 72], [512, 180], [506, 180]]); L([[782, 164], [782, 155], [806, 155]]); L([[858, 155], [882, 155], [882, 164]]); L([[1008, 113], [1022, 113], [1022, 124]]); L([[1022, 180], [1022, 185], [1008, 185]]);
  /* keys */
  const key = (cid, x, y, w, t, lamp, o = {}) => k.part(cid, q.put(g, q.key(w * F, (o.h || 30) * fy, t, { lamp, ...o }), ...fx(x, y)), { press: u(.8) });
  [['wfm', 246, 69, 'WFM'], ['vec', 324, 69, 'VECTOR'], ['pic', 246, 123, 'PICTURE'], ['aud', 324, 123, 'AUDIO'], ['gam', 246, 176, 'GAMUT'], ['sta', 324, 176, 'STATUS'], ['preset', 399, 69, 'PRESET'], ['freeze', 399, 123, 'FREEZE'], ['line', 399, 176, 'LINE SEL'], ['gain', 476, 69, 'GAIN'], ['sweep', 476, 123, 'SWEEP'], ['mag', 476, 176, 'MAG'], ['help', 552, 69, 'HELP'], ['config', 552, 123, 'CONFIG'], ['main', 552, 176, 'MAIN']].forEach(([i, x, y, t]) => key(i, x, y, 61, t, i, { h: 31, }));
  key('ext', 747, 181, 44, 'EXT', 'ext'); key('ina', 804, 181, 44, 'A', 'inA'); key('inb', 859, 181, 44, 'B', 'inB'); key('power', 135, 177, 58, '', null, { icon: q.power() }); key('sel', 674, 126, 36, 'SEL', null, { h: 35 });
  for (const [d, x, y] of [['up', 673, 76], ['down', 673, 177], ['left', 623, 126], ['right', 722, 126]]) k.part('arrows', q.put(g, q.arrow(d), ...fx(x, y)), { press: u(.8) });
  { const o = new T.Group(); o.add(P.cy(3.6, .5, P.BLK)); o.add(P.cy(3.2, 1.7, q.KEY)); P.put(o, P.flat(P.fr(3.2, 2.3, .05, .3, .1, P.ink('#f1f3f2'))), 0, 0, 1.75); P.put(o, P.flat(P.bx(1.4, 1, .05, P.ink('#f1f3f2'))), .7, -.4, 1.78); const l = P.flat(P.rg(3.2, 2.7, .06, new T.MeshBasicMaterial({ color: '#56f03c' }))); l.visible = false; P.put(o, l, 0, 0, 1.75); q.lamps.push(['thumb', l]); k.part('thumb', q.put(g, o, ...fx(131, 123)), { press: u(.8) }); }
  for (const [i, x] of [['general', 779], ['vert', 878], ['horz', 983]]) k.part(i, q.put(g, q.knob(5.1), ...fx(x, 60)), { turn: 1 });
  k.part('phones', q.put(g, q.phones(5), ...fx(933, 153))); q.put(g, q.phIcon(1.9), ...fx(933, 101), .1); k.part('usb', q.put(g, q.usb(6.8, 14.3), ...fx(990, 149))); q.put(g, q.usbIcon(6.4), ...fx(1024, 138), .1);
  /* rear */
  const R = (s, x, y, h, o) => q.txt(G, s, ...bx(x, y), h, o), rp = (i, o, x, y, z) => k.part(i, q.put(G, o, ...bx(x, y), z)); R('11-17 VDC', 89, 18, 2.4); R('AES IN', 215, 98, 2.2); R('SDI B', 377, 98, 2.2); R('SDI A', 595, 98, 2.2); R('DVI', 944, 18, 2.4); R('GCI', 863, 97, 2.2); R('EXT REF', 985, 97, 2.2);
  const RL = p => q.line(G, p.map(a => bx(...a))); for (const [a, b, c, d] of [[325, 354, 400, 430], [541, 572, 618, 648], [933, 953, 1018, 1040]]) { RL([[a, 107], [a, 97], [b, 97]]); RL([[c, 97], [d, 97], [d, 107]]); } RL([[868, 104], [846, 126]]);
  { const x = P.xlr('m4'); x.scale.setScalar(11.6 / 11); rp('dc', x, 90, 112); }
  for (const [i, x] of [['aes', 218], ['sdib', 326], ['sdib', 434], ['sdia', 541], ['sdia', 652], ['ref', 935], ['ref', 1043]]) rp(i, P.bnc(12), x, 145);
  { const o = P.rj45(1); o.scale.setScalar(.84); rp('eth', o, 762, 66); } rp('dvi', q.dvi(16.2), 951, 55); rp('gci', q.hd15(12.5), 789, 150); q.put(G, q.warn(5), ...bx(834, 97), .1); q.put(G, q.warn(5), ...bx(987, 122), .1);
  for (let c = 0; c < 9; c++) for (const y of [39, 69]) q.put(G, P.flat(P.cy(2.05, .06, P.HOLE)), ...bx(183 + c * 52.6, y), .06); for (let c = 0; c < 9; c++) for (const y of [24, 54]) q.put(G, P.flat(P.cy(2.05, .06, P.HOLE)), ...bx(210 + c * 52.6, y), .06);
  q.state();
}
