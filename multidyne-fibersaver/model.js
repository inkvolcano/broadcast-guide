/* MultiDyne FiberSaver FS-12G transmitter in the VB6 box. Back measured in the two photos of the data sheet of July 2024 (6.56 px per mm). Front from the angled photo there; its lamps use the same raster as the VB-3822. Box: ../multidyne-lightbrix-vb-3822/model.js */
function FiberSaver(k, id) {
  const { P, u, put, rb, cy, rg, flat, pl, HOLE, BLK, NI, NI2, T, PI, G, W, H, INK, bx, tx, z, line, F, R, LID, PAN, logo } = MDBox(k), RD = P.paint('#7a0a10', .55), PU = P.paint('#560a24', .6), CU = id == 'cu', LED = () => G(rg(1.05, .8, .12, BLK), cy(.8, .3, k.mat('#8f938c', { roughness: .35 })));
  put(F, rb(W - .6, H - 3.2, 1.5, 4.6, PAN, .15), 0, 0, 0); put(R, rb(W - .6, H - 3.2, 1.5, 4.6, PAN, .15), 0, 0, 0);
  /* white label on the cover */
  { const g = G(rb(66, 44, .15, 1.5, P.paint('#c9cacc', .6))); put(g, tx('MultiDyne', 7.6, '#1c2a6b'), 3, 3, .25); put(g, tx('Video & Fiber Optic Systems', 2.7, '#3b4a7a'), 3, -4.5, .25); const o = G(g); g.rotation.x = -PI / 2; put(LID, o, 0, H / 2 + .1, 0); }
  /* front: x of the power lights as on the VB-3822 */
  { const X = p => (p - 841.5) / 9.85, Y = p => (283 - p) / 9.85, t = (q, h, x, y, o) => put(F, tx(q, h, INK, o), x, y, 1.66), PX = [495, 668, 841, 1013, 1186, 1358].map(X); logo(X(344.5), Y(139)); t('FS-12G-TX', 3.4, X(652), Y(140), { w: 400 });
    { const g = G(); for (const x of [0, 31]) for (let i = 0; i < 7; i++) put(g, G(cy(1.35, .1, HOLE), rg(1.6, 1.35, .06, k.mat('#2b2c2e', { roughness: .6 }))), x / 9.85, -i * 31.3 / 9.85, 0); put(F, g, X(247), Y(197), 1.5); k.part('vent', g, z(45)); }
    put(F, rb(118.8, 3.55, .08, 1.2, PU), X(850), Y(440.5), 1.5); t('POWER', 2.3, X(353), Y(441));
    const S = { l12: G(), l6: G(), l3: G(), opt: G() }, y0 = 0, L = [['l12', 4.6, -5.9], ['l6', -1.9, -5.9], ['l3', -8.4, -5.9], ['opt', -7.6, 4.3]];
    PX.forEach((p, i) => { const x = p - 7.35, c = -1.2; put(F, rb(14.7, 23.2, .08, 1.3, RD), x, c, 1.5); t('TX ' + (6 - i), 2.1, x, c + 9.4); t('12G', 2, x - 2.2, c + 4.6); t('6G', 2, x - 2.8, c - 1.9); t('3G/', 2, x - 2.6, c - 7.1); t('HD', 2, x - 2.8, c - 9.7); t('OPT', 1.9, x + 4.2, c - 1.9); t('IN', 1.9, x + 4.3, c - 4.5); for (const [n, dy, dx] of L) { if (!S[n].f) { S[n].f = 1; put(F, S[n], x + dx, c + dy, 1.58); S[n].x = x; } put(S[n], LED(), x - S[n].x, 0, 0); } });
    for (const n in S) k.part(n, S[n], { ...z(110), at: 0 }); const g = G(); PX.forEach(x => put(g, LED(), x - PX[0], 0, 0)); put(F, g, PX[0], Y(440.5), 1.58); k.part('lpow', g, z(120)); }
  /* back, photo pixels of the fiber-only version */
  { const X = p => (p - 524) / 6.56, Y = p => (462 - p) / 6.56, at = (n, g, x, y, zz) => { put(R, g, X(x), Y(y), 1.55); k.part(n, g, z(zz)); }, t = (q, h, x, y) => put(R, tx(q, h, INK, { w: 500 }), X(x), Y(y), 1.72), st = () => { const g = G(rg(5.6, 3.6, .1, HOLE), cy(4.9, 1.4, NI2, { seg: 40 })); put(g, rg(4.4, 3.5, 7.5, NI), 0, 0, 1.4); put(g, cy(3.5, .8, BLK), 0, 0, 1.4); put(g, rg(1.9, 1.1, 5.5, k.mat('#c9c7bf', { roughness: .4 })), 0, 0, 1.4); for (const a of [-1, 1]) put(g, bx(1.4, 1.1, .9, NI), a * 4.6, 0, 6.6); return g; };
    t('COMMON', 2.1, 141, 376); t('9~24VDC', 2.1, 143, 483); at('com', st(), 137, 431, 32); { const g = G(cy(5.6, 1.6, NI2, { seg: 6 })); put(g, rg(4.6, 3.2, 3.6, NI), 0, 0, 1.6); put(g, cy(3.2, 1.8, BLK), 0, 0, 1.6); put(g, cy(1, 2.2, NI), 0, 0, 3.2); at('dc', g, 145, 527, 32); }
    [306, 418, 531, 643, 755, 865].forEach((x, i) => { const b = [236, 350, 468, 582, 692, 802][i]; put(R, rb(13.6, 17, .08, 1.2, RD), X(x), Y(514), 1.5); put(R, bx(6, 1.6, .06, HOLE), X(x + 11), Y(565), 1.58); t('TX' + (i + 1) + ' IN', 2.1, x + 3, 551);
      if (CU) { const e = [[b - 45, 338], [b + 40, 338], [b + 40, 432], [b + 48, 447], [x + 45, 458], [x + 45, 470], [x - 44, 470], [x - 44, 462], [b - 5, 447], [b - 30, 447], [b - 45, 437]]; put(R, pl(e.map(([p, q]) => [X(p), Y(q)]).reverse(), .06, RD), 0, 0, 1.5); at('sdi' + (i + 1), P.bnc(15), b, 398, 36); }
      at('tx' + (i + 1), st(), x, 503, 30); });
    { const g = G(); for (const x of [922, 955]) for (const y of [430, 490]) put(g, rb(1.8, 6, .06, .9, HOLE), X(x) - X(938), Y(y) - Y(460), 0); at('slots', g, 938, 460, 45); } }

}
