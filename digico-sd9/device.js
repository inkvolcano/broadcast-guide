/* DiGiCo SD9: 3D model and the Guide() call. Text is in content.js, the touch screen in ../digico-shared/sdui.js, shared parts in ../digico-shared/sdparts.js.
   Positions: DiGiCo's scale drawings (SD Range brochure 2016, p. 29). x = mm from the left edge, d = mm from the front edge measured on the floor, h = mm above the floor.
   Colours, printing and key shapes: the large photo in the SD9 User Manual, p. 13. */
{
const U = 1 / 85, W = 878, Z0 = 392, zOf = d => (Z0 - d) * U, xOf = x => (x - W / 2) * U, UA = 20.9, LA = 5, rad = Math.PI / 180;
function build(k) {
  const b = BehringerParts(k, U, .42), p = SDParts(k, b, U), { S, pl, metal, T } = b, scene = k.scene; b.light();
  const st0 = SD.clone(), nA = a => [0, Math.cos(a * rad), Math.sin(a * rad)], FONT = b.FONT;
  const RED = new T.MeshPhongMaterial({ color: b.lin('#92161c').multiplyScalar(.42), specular: '#2a2020', shininess: 45 }), TUBE = new T.MeshPhongMaterial({ color: b.lin('#1c1d20').multiplyScalar(.5), specular: '#3a3c40', shininess: 50 }), BODY = pl('#1b1c1f'), BASE = pl('#101113');
  const X = x => x - W / 2, px = a => p.round(a.map(([x, y, r]) => [(1804 - x) * .4912, (594 - y) * .4905, r]));

  /* ================= body ================= */
  const L0 = 42, L1 = 836;
  p.slab(px([[240, 518], [240, 165, 20], [268, 73, 14], [332, 98], [975, 344], [1748, 412, 30], [1792, 455, 26], [1784, 518]]), X(L0 - 1), X(L1 + 1), BODY, 0, Z0);
  p.slab(px([[242, 519], [242, 588], [1736, 588], [1736, 519]]), X(20), X(W - 20), BASE, 0, Z0);
  const SIDE = px([[229, 518, 8], [229, 160, 18], [262, 66, 22], [332, 91, 8], [464, 146, 10], [443, 212, 14], [906, 381, 14], [929, 317, 10], [974, 332], [1136, 345, 8], [1130, 418, 12], [1620, 462, 12], [1632, 389, 10], [1758, 400, 40], [1806, 446, 40], [1800, 518, 32]]);
  for (const s of [0, 1]) {
    const a = s ? L1 : 0, c = s ? W : L0; p.slab(SIDE, X(a), X(c), RED, 5, Z0);
    /* what fills the two gaps: black rails with a round outer edge */
    const sg = s ? -1 : 1, rs = [[42, -.6], [21, -.6], [13, 1.4], [7.500, 6], [5, 12.5], [5, 33], [42, 33]].map(([x, n]) => [X(s ? W - x : x), n]);
    p.rail(p.plane(659, 219.3, UA, Z0), rs, -(659 - 430) / Math.cos(UA * rad), 0, TUBE); p.rail(p.plane(329, 116.4, LA, Z0), rs, -(329 - 86) / Math.cos(LA * rad), 0, TUBE);
    /* side face: screws, fan grille, name */
    const f = b.panel(null, 'left', 785, 258, 1, 0, 0, 0); f.f.rotation.set(0, s ? Math.PI / 2 : -Math.PI / 2, 0); f.f.position.set(X(s ? W : 0) * U, 129 * U, 0); scene.add(f.f);
    const at = (x, y) => { const d = (1804 - x) * .4912, h = (594 - y) * .4905; return [s ? 392.5 - (Z0 - d) : 392.5 + (Z0 - d), 258 - h]; };
    f.screws([[335, 190], [981, 418], [276, 473], [1692, 464]].map(q => at(...q)), 5.4, '#15161a');
    f.many('fan', [at(408, 412)], [{ ...S(b.cyl(43, .3, pl('#070708'))), flat: 1 }, S(b.ring(43, 41, 1.4, pl('#17181a'))), ...[34, 27, 20, 13, 6].map(r => S(b.ring(r, r - 1.5, 1.2, pl('#2a2b2e')))), ...[0, 45, 90, 135].map(a => { const m = b.box(82, 1.6, .9, pl('#2a2b2e')); m.geometry.rotateZ(a * rad); return S(m); })], { zoom: 5, press: 0, n: [s ? 1 : -1, 0, 0], az: s ? 90 : -90 });
    { const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const g = c.getContext('2d'), dr = (t, w, h, q, ang, col) => { const m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map: b.tex(1024, 1024 * h / w, (g, W, H) => { g.fillStyle = col; g.font = `italic 600 ${H * .98}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; let z = H * .98; while (g.measureText(t).width > W * .98) { z *= .96; g.font = `italic 600 ${z}px ${FONT}`; } g.fillText(t, W / 2, H * .54); }), transparent: true, depthWrite: false })); m.userData.ink = 1; m.rotation.z = (s ? 1 : -1) * ang * rad; f.put(m, ...at(...q), .5); };
      dr('RED SNAPPER', 306, 20, [650, 325], s ? -20.9 : 20.9 * -1 + 41.8, '#6d1014'); dr('DiGiCo', 128, 26, [658, 482], 0, '#6d1014'); }
  }
  for (const x of [95, W - 95]) for (const d of [715, 352, 74]) { const f = p.add(b.cyl(14, 4, pl('#0a0a0b'), 13)); f.rotation.x = Math.PI / 2; f.position.set(X(x) * U, 2 * U, zOf(d)); }

  /* ================= the two working surfaces ================= */
  const UC = Math.cos(UA * rad), LC = Math.cos(LA * rad), UT = 722, UB = 408, LT = 404, LB = 34, UH = (UT - UB) / UC, LH = (LT - LB) / LC, PW = L1 - L0;
  const uh = d => 132.4 + (d - 431.8) * .3827, lh = d => 116.2 + (d - 328) * .087;
  const UG = p.plane((UT + UB) / 2, uh((UT + UB) / 2) + .8, UA, Z0), LG = p.plane((LT + LB) / 2, lh((LT + LB) / 2) + .8, LA, Z0);
  p.add(b.box(PW, UH, 2, BODY), UG).position.z = -1.05 * U; p.add(b.box(PW, LH, 2, BODY), LG).position.z = -1.05 * U;
  const P = b.panel(UG, 'left', PW, UH, 1, 0, 0, .1), L = b.panel(LG, 'left', PW, LH, 1, 0, 0, .1);
  const u = (x, d) => [x - L0, (UT - d) / UC], l = (x, d) => [x - L0, (LT - d) / LC];
  const OU = { zoom: 5.5, press: 1, n: nA(UA), az: 0 }, OL = { zoom: 5.5, press: 1, n: nA(LA), az: 0 };
  const up = (i, xy, ls, o) => P.many(i, xy.map(a => u(...a)), ls, { ...OU, ...o }), lo = (i, xy, ls, o) => L.many(i, xy.map(a => l(...a)), ls, { ...OL, ...o });

  /* ---- things that light up with the state of the touch screen ---- */
  const LIT = [], lit = (pan, at, i, xy, geo, z, f) => xy.forEach((a, j) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ toneMapped: false })); m.userData.ink = 1; m.userData.part = i; pan.put(m, ...at(...a), z); LIT.push([m.material, s => f(s, j)]); });
  const uk = (i, xy, f = () => 0, c = '#ff3038') => { up(i, xy, p.rkey()); lit(P, u, i, xy, p.ringG, 2.15, (s, j) => { const v = f(s, j); return v ? v === 1 ? c : v : '#4a4d50'; }); };
  const kn = (i, xy, f) => { up(i, xy.map(([x, d]) => [x, d + 2.5]), p.knob(), { press: 0 }); lit(P, u, i, xy.map(([x, d]) => [x, d + 2.5]), p.kring, 1.5, (s, j) => (f?.(s, j)) || '#6f2529'); };
  const sqG = new T.PlaneGeometry(13.6 * U, 11 * U), sq = (pan, at, i, xy, f, o) => { pan.many(i, xy.map(a => at(...a)), p.sq('#2a0c0e'), o); lit(pan, at, i, xy, sqG, 3.62, f); };

  /* ================= printing ================= */
  const SIL = '#c3c7c9', RD = '#c9303a', WH = '#d9dcdd';
  const kit = (g, q, at) => { const V = (x, d) => { const [a, c] = at(x, d); return [q.X(a), q.Y(c)]; }, s = q.s, A = {
    path: (pts, r = 2.2, open) => { const v = pts.map(a => V(...a)); g.beginPath(); if (open) { g.moveTo(...v[0]); for (let i = 1; i < v.length - 1; i++) g.arcTo(...v[i], ...v[i + 1], r * s); g.lineTo(...v.at(-1)); } else { const n = v.length, m = [(v[0][0] + v[n - 1][0]) / 2, (v[0][1] + v[n - 1][1]) / 2]; g.moveTo(...m); for (let i = 0; i < n; i++) g.arcTo(...v[i], ...(v[(i + 1) % n]), r * s); g.closePath(); } },
    ln: (pts, c = SIL, w = .55, r = 2.2, open = 1) => { A.path(pts, r, open); g.strokeStyle = c; g.lineWidth = w * s; g.lineJoin = 'round'; g.stroke(); }, box: (x0, d1, x1, d0, c = SIL, w = .55, r = 2.5) => A.ln([[x0, d1], [x1, d1], [x1, d0], [x0, d0]], c, w, r, 0),
    fill: (pts, c, r = 1) => { A.path(pts, r); g.fillStyle = c; g.fill(); }, rect: (x0, d1, x1, d0, c, r = 2) => A.fill([[x0, d1], [x1, d1], [x1, d0], [x0, d0]], c, r),
    /* the outline with a notch under the title */
    tab: (x0, d1, x1, d0, title, h = 9, nw = 13) => { A.ln([[x0, d1], [x1, d1], [x1, d0], [x0, d0], [x0, d1 - h - 5], [x0 + nw, d1 - h - 5], [x0 + nw, d1 - h], [x0, d1 - h]], SIL, .55, 1.6, 0); title.split('\n').forEach((t, i) => A.t(t, x0 + 2.4, d1 - 3.6 - i * 3.8, 3.4, SIL, 'left', 1)); },
    t: (t, x, d, z = 2.7, c = WH, al = 'center', it) => q.t(t, ...at(x, d), z / 1.0, c, al, it), tri: (x, d, r, up, c = SIL) => { const e = up == 'l' ? [[-r, 0], [r, r], [r, -r]] : up == 'r' ? [[r, 0], [-r, r], [-r, -r]] : up ? [[0, r], [r, -r], [-r, -r]] : [[0, -r], [r, r], [-r, r]]; A.fill(e.map(([a, c]) => [x + a, d + c]), c, .01); }, dot: (x, d, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(...V(x, d), r * s, 0, 7); g.fill(); } }; return A; };
  P.print(0, 0, PW, UH, '#17181b', (g, q) => { const a = kit(g, q, u);
    a.rect(51, 711.5, 826.6, 412, '#212327', 9);
    a.t('DiGiCo', 104, 691, 12, '#e3e6e7', 'center'); a.t('SD9', 128, 661, 18, '#d3d7d9', 'center', 1);
    /* screen frame with its arms */
    for (const [d, y] of [[676, 0], [656, 0], [610, 0], [594, 0], [545, 0], [505, 0]]) a.rect(250, d + 1.8, 274, d - 1.8, SIL, .1); a.rect(250, 632.8, 268, 629.2, SIL, .1); a.rect(264.4, 656, 268, 629.2, SIL, .1);
    a.rect(270, 703, 607, 461, '#dfe3e4', 3); a.box(275.5, 698, 601.5, 465.5, RD, 1.5, 5); a.rect(281.5, 692.5, 595.500, 469.500, '#0b0c0d', 1);
    a.t('QUICK\nSELECT', 235, 698, 3.4, SIL, 'left', 1); a.ln([[270, 702], [232.5, 702], [232.5, 688], [245, 688], [245, 685], [232.5, 685], [232.5, 492], [234, 471], [234, 421], [286.5, 421], [286.5, 461]], SIL, .55, 2);
    [['gain', 676], ['lpf', 656], ['hpf', 631], ['comp', 610], ['gate', 594], ['aux', 545], ['pan', 505]].forEach(([t, d]) => { a.rect(235, d + 8.6, 255.4, d - 8.6, SIL, 3); a.t(t, 233, d, 2.8, WH, 'right'); });
    /* snapshots */
    a.tab(58, 592, 222, 488, 'SNAPSHOT'); a.t('rtn to\naudio', 69.8, 568.5, 2.6); a.t('surface\noffline', 95.3, 568.5, 2.6); a.box(60.5, 547, 108, 505, SIL, 2, 3); a.box(60.5, 547, 108, 505, RD, .9, 3); a.t('UPDATE', 66, 543.500, 3.2, SIL, 'left', 1); a.t('group', 69.8, 538, 2.6); a.t('selected', 95.3, 538, 2.6);
    a.box(136, 575, 219, 505, SIL, 2, 3); a.box(136, 575, 219, 505, RD, .9, 3); a.ln([[108, 527], [122, 527], [136, 527]], SIL, 2, .1); a.ln([[108, 527], [122, 527], [136, 527]], RD, .9, .1); a.t('undo', 151.2, 548.500, 2.6); a.t('insert new', 176.6, 548.500, 2.6); a.t('FIRE', 201.9, 548.500, 2.8); a.tri(187, 563, 2.1, 1); a.tri(187, 516, 2.1, 0);
    /* macros */
    a.tab(58, 484, 207, 421, 'MACROS'); a.rect(60, 465, 205, 451.500, '#33363a', .4); for (let i = 0; i < 8; i++) a.t(i + 1, 72.4 + 17.77 * i, 448.4, 3, SIL, 'center', 1); a.box(211, 484, 232, 421); a.t('option\nall', 222.2, 471.500, 2.6); a.t('2nd', 222.2, 448.500, 2.6);
    a.tri(262, 449, 2, 1); a.tri(262, 430, 2, 0); a.t('screen scroll', 262, 439.5, 2.6); for (let i = 0; i <= 12; i++) a.ln([[286.5 + 25.55 * i, 461], [286.5 + 25.55 * i, 440], [286.5 + 25.55 * i, 421]], SIL, .5, .1); a.ln([[286.5, 421], [400, 421], [593.1, 421]], SIL, .5, .1);
    /* channel processing */
    a.ln([[607, 703], [822, 703]].concat([]), SIL, .55, .1); a.t('CHANNEL\nPROCESSING', 612, 697, 3.4, SIL, 'left', 1); a.ln([[611, 700], [670, 700], [670, 478], [611, 478], [611, 680], [623, 680], [623, 684], [611, 684]], SIL, .55, 2, 0); a.ln([[674, 676], [722, 676], [722, 503], [674, 503]], SIL, .55, 2, 0);
    a.t('in', 634.1, 667.3, 2.4); a.t('in', 634.1, 645.500, 2.4); a.ln([[640, 660], [645, 660], [649, 657]], SIL, .4, 1); a.ln([[640, 638], [645, 638], [649, 638]], SIL, .4, 1); for (const d of [628, 590, 551.5, 513]) a.ln([[624, d], [645, d], [650, d == 628 ? 628 : d - 0]], SIL, .45, .1);
    a.t('curve', 634, 600, 2.5); a.t('eq on', 634, 561.8, 2.5); a.t('curve', 634, 522.600, 2.5); a.t('eq-dyn', 684.8, 667.500, 2.5); a.t('dyn-eq', 710.2, 667.500, 2.5); a.tri(695, 650, 1.6, 'l'); a.tri(700, 650, 1.6, 'r'); a.ln([[677, 646.500], [700, 646.500], [720, 646.500]], SIL, .45, .1); a.t('comp', 696.500, 636, 2.5); a.t('comp\ngain', 696, 618.500, 2.5); a.t('gate', 696.500, 598, 2.5); a.ln([[677, 587.500], [700, 587.500], [720, 587.500]], SIL, .45, .1); a.t('insert', 697.5, 584.6, 2.5); a.t('direct', 697.5, 565.8, 2.5); a.ln([[677, 551], [700, 551], [720, 551]], SIL, .45, .1); a.t('undo', 697.5, 547.2, 2.5); a.t('redo', 697.5, 531, 2.5); a.t('channel select', 697.5, 524, 2.5); a.tri(680, 524, 1.5, 'l'); a.tri(715, 524, 1.5, 'r');
    /* lights, usb, headphones, talkback */
    a.box(708, 702.500, 793, 679); a.ln([[752, 700], [752, 690], [752, 681]], SIL, .5, .1); a.t('screen', 730.6, 681.8, 2.4); a.t('lights', 771.2, 681.8, 2.4); a.box(796, 702.500, 819, 679); a.t('usb', 806.700, 700, 2.4); q.usb(...u(806.7, 683), 4.4, SIL); a.rect(797.500, 697.600, 816, 686.500, SIL, 1.500);
    a.dot(718.500, 693, 1.4, SIL); for (let i = 0; i < 8; i++) { const w = i * Math.PI / 4; a.dot(718.5 + Math.cos(w) * 2.8, 693 + Math.sin(w) * 2.8, .4, SIL); } a.dot(757.500, 694, 1.9, SIL); a.rect(756.400, 692, 758.600, 689.500, SIL, .2);
    a.tab(726, 676, 819, 609, 'HEADPHONES'); a.t('mute', 766, 667.4, 2.5); a.t('volume', 794.1, 647.500, 2.5); a.ln([[745, 641.500], [780, 641.500], [817, 641.500]], SIL, .5, .1); a.t('TALKBACK', 728.4, 637.500, 3.4, SIL, 'left', 1); a.t('talk', 766, 633.4, 2.5);
    { const [cx, cy] = [750, 657]; g.strokeStyle = SIL; g.lineWidth = .8 * q.s; g.beginPath(); const c = u(cx, cy); g.arc(q.X(c[0]), q.Y(c[1]), 4 * q.s, Math.PI, 0); g.stroke(); a.rect(745, 657, 747, 652.500, SIL, .4); a.rect(753, 657, 755, 652.500, SIL, .4); a.dot(748, 627, 1.8, SIL); a.ln([[749, 626], [752, 623], [755, 620]], SIL, 1.1, .1); }
    /* solo */
    a.tab(726, 606, 819, 530, 'SOLO 1'); [[585, 'SOLO 1'], [544, 'SOLO 2']].forEach(([d]) => { a.t('afl', 748.4, d + 8.300, 2.5); a.t('single', 768.7, d + 8.300, 2.5); a.t('clear', 789, d + 8.300, 2.5); a.t('trim', 803, d + 11, 2.4); }); a.t('SOLO 2', 728.4, 561, 3.4, SIL, 'left', 1); a.t('sip', 778.9, 573.700, 2.5); a.ln([[744, 565.500], [758, 565.500], [772, 565.500]], SIL, .5, .1); a.ln([[786, 565.500], [800, 565.500], [815, 565.500]], SIL, .5, .1);
    a.box(727, 526, 819, 496.500, SIL, 1.9, 2); a.box(727, 526, 819, 496.500, RD, .9, 2); a.t('powered by', 749, 521.500, 1.9); a.t('STEALTH', 773, 517, 5, SIL, 'center', 1); a.t('DIGITAL PROCESSING', 773, 512.300, 2.2, SIL); a.fill([[748, 510], [761, 508.500], [773, 509], [785, 508.500], [798, 510], [773, 500.500]], SIL, .5);
    a.tab(726, 493, 819, 452, 'SOLO\nLEVEL 1', 10); a.t('MASTER\nLEVEL', 779, 489.400, 3.4, SIL, 'left', 1); a.ln([[776, 491], [776, 470], [776, 454]], SIL, .5, .1); a.tri(809.2, 477, 1.7, 0); a.t('solo level 2', 792, 456.500, 2.7, WH, 'center', 1); a.tri(806.500, 456.300, 1.500, 'r');
    a.tab(623, 472, 671, 421, 'TOUCH\nTURN', 10); a.tab(676, 472, 723, 440, 'MASTER\nSCREEN', 10, 10); a.rect(693.500, 462, 711.700, 446, SIL, 3); a.box(645, 434.500, 653, 426.500, SIL, .6, 2); a.ln([[653, 428], [658, 427], [662, 424]], SIL, 1, 1);
    a.tab(760, 454, 819, 413, 'SNAPSHOT', 8); a.t('previous', 804.300, 441.200, 2.5); a.rect(795.2, 438.300, 813.4, 421.700, SIL, 3); a.dot(786.500, 432, .9, SIL); a.box(784, 435, 789, 426, SIL, .5, 1);
  }, 5.15);
  P.screws([138.9, 439, 739].flatMap(x => [u(x, 718), u(x, 411)]), 2.7, '#8d9194');

  /* ================= upper surface: parts ================= */
  { const s = k.screen(307 * U, 230 * U, 1536, (g, w, h, q) => SD.draw(g, w, h, { ...st0, ...q })); s.userData.part = 'screen'; const c = u(438.5, 581); P.many('screen', [c], [{ ...S(b.box(311, 235, .5, pl('#050506'))), flat: 1 }], { ...OU, press: 0, zoom: 7.5 }); P.put(s, ...c, 1.4); }
  const QK = [['gain', 676], ['lpf', 656], ['hpf', 631], ['comp', 610], ['gate', 594], ['aux', 545], ['pan', 505]]; for (const [n, d] of QK) sq(P, u, 'q-' + n, [[245.1, d]], s => (s.qs ?? 'gain') == n ? '#ff2832' : '#4a1216', OU);
  const id = s => s.sel || 'I1', ON = (s, c, on = '#ff3038') => SD.on({ ...st0, ...s }, c) ? on : 0;
  kn('k-screen', [[730.6, 690]]); kn('k-lights', [[771.2, 690]]); up('usbtop', [[806.7, 692]], b.usbA(), { press: 0 });
  uk('filt-in', [[634.1, 659], [634.1, 637]], (s, j) => ON(s, (j ? 'hpf@' : 'lpf@') + id(s))); kn('lpf', [[656.9, 656]]); kn('hpf', [[656.9, 637]]);
  kn('eq-freq', [[656.9, 618], [656.9, 580], [656.9, 542], [656.9, 504]]); kn('eq-q', [[656.9, 599], [656.9, 561], [656.9, 523], [656.9, 485]]); kn('eq-gain', [[634, 609], [634, 569], [634, 532], [634, 494]]); uk('eq-curve', [[634, 592], [634, 515]]); uk('eq-on', [[634, 554]], s => ON(s, 'eq@' + id(s)));
  uk('order', [[684.8, 659], [710.2, 659]], (s, j) => { const v = SD.on({ ...st0, ...s }, 'ord@' + id(s)); return (j ? v : !v) ? '#ff3038' : 0; }); uk('comp-in', [[684.8, 637]], s => ON(s, 'comp@' + id(s))); kn('comp-thr', [[710.2, 635]]); kn('comp-gain', [[710.2, 616]]); uk('gate-in', [[684.8, 599]], s => ON(s, 'gate@' + id(s))); kn('gate-thr', [[710.2, 597]]);
  uk('ins', [[697.5, 577]]); uk('dir', [[697.5, 558]]); uk('undo', [[697.5, 539]]); uk('chsel', [[684.8, 515], [710.2, 515]]);
  uk('ph-mute', [[766, 659]]); kn('ph-vol', [[794.1, 656]]); uk('talk', [[766, 625]], s => ON(s, 'tbon')); kn('talk-vol', [[794, 623]]);
  uk('s-afl', [[748.4, 585], [748.4, 544]], (s, j) => ON(s, `solo${j + 1}.afl`, '#3fe04a')); uk('s-single', [[768.7, 585], [768.7, 544]], (s, j) => ON(s, `solo${j + 1}.sg`)); uk('s-clear', [[789, 585], [789, 544]], s => Object.values(s.solo || {}).some(Boolean) ? '#4a8cff' : 0); kn('s-trim', [[809.2, 582], [809.2, 542]], () => '#2f9a3a'); uk('s-sip', [[778.9, 566]]);
  kn('sl1', [[758.5, 475]]); kn('ml', [[796.5, 475]]); { const g = new T.CircleGeometry(1.5 * U, 16); lit(P, u, 'ml-led', [[809.2, 466]], g, .4, () => '#ff3038'); up('ml-led', [[809.2, 466]], [{ ...S(b.cyl(1.9, .2, pl('#0a0a0a'))), flat: 1 }], { press: 0, zoom: 3.5 }); }
  kn('tt', [[644.3, 444]], s => SD.canTurn({ ...st0, ...s }) ? '#5ae06a' : 0); uk('tt-key', [[634.1, 430]]); sq(P, u, 'mscr', [[702.6, 454]], s => s.scr == 'M' ? '#ff2832' : '#4a1216', OU); sq(P, u, 'snprev', [[804.3, 430]], () => '#f0202c', OU);
  uk('rtn', [[69.8, 556]]); uk('offline', [[95.3, 556]]); uk('upd-grp', [[69.8, 530]]); uk('upd-sel', [[95.3, 530]]); uk('sn-scroll', [[176.6, 563], [176.5, 516]]); uk('sn-undo', [[151.2, 540]]); uk('sn-ins', [[176.6, 540]]); uk('sn-fire', [[201.9, 540]]);
  uk('macro', Array.from({ length: 8 }, (_, i) => [72.4 + 17.77 * i, 439])); uk('option', [[222.2, 458]]); uk('fn2', [[222.2, 439]], s => s.fn2 ? '#5cf06a' : 0); uk('scroll', [[273.2, 449], [273.2, 430]]);
  { const xs = Array.from({ length: 12 }, (_, i) => i); kn('rot', xs.map(i => [303.7 + 25.4 * i, 444]), s => ({ aux: '#ff7ab8', gain: '#ff4a4a', lpf: '#d05ad0', hpf: '#ff4a4a', comp: '#4ae05a', gate: '#ff9a3a', pan: '#5aa8ff' })[s.qs || 'gain']); uk('rot-key', xs.map(i => [293.5 + 25.4 * i, 430])); }

  /* ================= lower surface ================= */
  const FX = [...Array.from({ length: 12 }, (_, i) => 129.9 + 26.65 * i), ...Array.from({ length: 12 }, (_, i) => 455 + 26.65 * i)], SC = [[10, 212.6], [5, 201], [0, 188], [5, 176], [10, 164.3], [20, 152.7], [30, 141.5], [40, 129.9], [50, 121.4], [60, 116.6], ['∞', 111.9]], LEDS = [338, 333, 328, 323, 318, 313, 308];
  L.print(0, 0, PW, LH, '#17181b', (g, q) => { const a = kit(g, q, l);
    a.rect(51, 367.5, 826.6, 50, '#212327', 9);
    FX.forEach((x, i) => {
      const ol = (w, c, lw) => { g.strokeStyle = c; g.lineWidth = lw * q.s; const [x0, y1] = l(x - w, 98), [x1, y0] = l(x + w, 356 - (12.6 - w)), r = w * q.s; g.beginPath(); g.moveTo(q.X(x0), q.Y(y1)); g.lineTo(q.X(x0), q.Y(y0) + 3 * q.s); g.quadraticCurveTo(q.X(x0), q.Y(y0), q.X(x0) + 3 * q.s, q.Y(y0)); g.lineTo(q.X(x1) - 3 * q.s, q.Y(y0)); g.quadraticCurveTo(q.X(x1), q.Y(y0), q.X(x1), q.Y(y0) + 3 * q.s); g.lineTo(q.X(x1), q.Y(y1)); g.arc(q.X((x0 + x1) / 2), q.Y(y1), r, 0, Math.PI); g.stroke(); };
      ol(12.4, SIL, 2.2); ol(12.4, RD, 1.1);
      a.t('OVR', x - 7.800, 343, 2.1, SIL); [[318, '-20'], [313.300, '-30'], [308.500, '-40']].forEach(() => {}); 
      a.fill([[x - 9.500, 272.500], [x + 9.500, 272.500], [x + 6.500, 258], [x, 249], [x - 6.500, 258]], SIL, 1.5); a.dot(x, 257, 7.2, '#17181b');
      a.rect(x - 9.800, 248, x + 9.800, 229.500, SIL, 3); a.fill([[x - 9.500, 234], [x + 9.500, 234], [x + 7.800, 222], [x + 7.800, 98], [x - 7.800, 98], [x - 7.800, 222]], SIL, 2); a.dot(x, 98, 7.8, SIL);
      { const c = RD; g.strokeStyle = c; g.lineWidth = .45 * q.s; const v = (dx, dy) => { const [m, n] = l(x + dx, 226.500 + dy); return [q.X(m), q.Y(n)]; }; g.beginPath(); [[-2.4, .9], [-1, .9], [1, 2.6], [1, -2.6], [-1, -.9], [-2.4, -.9]].forEach((e, i) => g[i ? 'lineTo' : 'moveTo'](...v(...e))); g.closePath(); g.moveTo(...v(-2.8, -2.600)); g.lineTo(...v(2.6, 2.800)); g.stroke(); }
      SC.forEach(([t, d]) => { a.ln([[x - 7.4, d], [x - 4.500, d], [x - 1.7, d]], RD, .3, .1); a.ln([[x + 1.7, d], [x + 4.500, d], [x + 7.4, d]], RD, .3, .1); a.t(t, x - 5.200, d + 1.700, 1.9, RD); }); a.tri(x - 2.900, 188, 1, 'r', RD); a.tri(x + 2.900, 188, 1, 'l', RD);
      const [bx, by] = [x, 0]; g.lineJoin = 'round'; for (const [c, w] of [[SIL, 1.9], [RD, .95]]) { const V = (e, d) => { const [m, n] = l(bx + e, d); return [q.X(m), q.Y(n)]; }; g.beginPath(); g.moveTo(...V(-11, 84.500)); g.quadraticCurveTo(...V(0, 78), ...V(11, 84.500)); g.lineTo(...V(11, 67)); g.lineTo(...V(-11, 67)); g.closePath(); g.strokeStyle = c; g.lineWidth = w * q.s; g.stroke(); } a.t(i % 12 + 1, x, 73.500, 3.6, WH, 'center', 1);
    });
    for (const s of [0, 1]) { const m = x => s ? W + 2.3 - x : x, kx = s ? 776.2 : 101.9, r = (x0, x1) => s ? [m(x1), m(x0)] : [x0, x1];
      a.box(...(([e, f]) => [e, 288.500, f, 271.500])(r(82, 109.500))); a.t('lcd\nfunction', s ? 790 : 89.500, 281.500, 2.4); const [e, f] = r(62, 112); a.ln(s ? [[f - 50 + 0, 254], [f, 254], [f, 64], [e, 64], [e, 76], [e + 13, 76], [e + 13, 80], [e, 80]] : [[e, 254], [f, 254], [f, 64], [e, 64], [e, 76], [e + 13, 76], [e + 13, 80], [e, 80]], SIL, .55, 2, 0); a.t('FADER\nBANK', e + 3, 72.500, 3.2, SIL, 'left', 1);
      a.t('screen\nassign', s ? 799 : 97, 237, 2.4); a.box(...(([e, f]) => [e, 247, f, 240.500])(s ? [795, 803] : [93, 101]), SIL, .5, 2); a.ln([[e + 8, 225], [e + 25, 225], [f - 8, 225]], SIL, .5, .1); }
    a.box(782, 365, 819, 339); a.rect(795.2, 359.300, 813.4, 342.700, SIL, 3); a.t('next', 804.3, 340.600, 2.3); a.dot(786.500, 353, .9, SIL); a.box(784, 356, 789, 347, SIL, .5, 1);
  }, 5.15);
  L.screws([[138.9, 374], [439, 374], [739, 374], [89, 42], [138.9, 42], [439, 42], [739, 42], [789, 42]].map(a => l(...a)), 2.7, '#8d9194');
  /* meters: dark in this model, except the signal light of the photo is not copied */
  { const t = S(b.extrude(b.shape([[-1.6, -1.4], [1.6, -1.4], [0, 1.6]]), .5, pl('#5b6a2c'))); lo('meter', FX.flatMap(x => LEDS.map(d => [x + 1, d])), [{ ...t, flat: 1 }], { press: 0, zoom: 5 }); lo('meter', FX.map(x => [x + 1, 343]), [{ ...S(b.rbox(5, 2.6, .5, 1.2, pl('#5c2426'), .1)), flat: 1 }], { press: 0, zoom: 5 }); }
  const SEL = p.rkey(); lo('sel', FX.map(x => [x, 257]), SEL); lit(L, l, 'sel', FX.map(x => [x, 257]), p.ringG, 2.15, () => '#4a4d50');
  sq(L, l, 'mute', FX.map(x => [x, 239]), (s, j) => { const z = { ...st0, ...s }, d = j < 12 ? 'L' : 'R', c = SD.cfg.banks[d][z.bank[d]][2][j % 12]; return c && SD.on(z, 'mute@' + c) ? '#ff2832' : '#4a1216'; }, OL);
  lo('fader', FX.map(x => [x, 160]), [p.slot(111)], { press: 0 }); lo('fader', FX.map(x => [x, 188]), p.saddle(), { press: 0 }); L.screws(FX.flatMap(x => [l(x, 220), l(x, 99)]), 3, '#2a2c2f');
  for (const [d, x0, i] of [['L', 116.575, 0], ['R', 441.675, 12]]) { const s = k.screen(319.8 * U, 16 * U, 2048, (g, w, h, q) => { const z = { ...st0, ...q }; SDL.row(g, w, h, z, d, '#212327', { lw: .74 }); const m = w / 319.8; for (let j = 0; j < 12; j++) for (const e of [.9, 25.75]) { const x = (j * 26.65 + e) * m; g.fillStyle = SIL; g.fillRect(x - 1.1 * m, 0, 2.2 * m, h * .42); g.fillRect(x - 1.1 * m, h * .58, 2.2 * m, h); g.fillStyle = RD; g.fillRect(x - .55 * m, 0, 1.1 * m, h * .42); g.fillRect(x - .55 * m, h * .58, 1.1 * m, h); } }); s.userData.part = 'lcd'; L.put(s, ...l(x0 + 159.9, 280), 1.4); k.part('lcd', new T.Group(), { ...OL, press: 0 }); }
  lo('lcd', FX.map(x => [x, 280]), [{ ...S(b.box(16, 12, .1, pl('#0a0b0c'))), flat: 1 }], { press: 0 });
  lo('lcdfn', [[101.9, 280], [776.2, 280]], p.rkey()); lit(L, l, 'lcdfn', [[101.9, 280], [776.2, 280]], p.ringG, 2.15, () => '#4a4d50');
  sq(L, l, 'scra', [[79, 239], [799.7 - 18.400, 239]], (s, j) => (s.scr || 'L') == (j ? 'R' : 'L') ? '#ff2832' : '#4a1216', OL); sq(L, l, 'snnext', [[804.3, 351]], () => '#1f5cff', OL);
  const BD = [210, 177, 144, 111]; for (const [d, x, kx] of [['L', 79, 101.9], ['R', 781.3, 804.3]]) { const s = k.screen(46 * U, 116 * U, 560, (g, w, h, q) => { const z = { ...st0, ...q }, m = w / 46; g.fillStyle = '#212327'; g.fillRect(0, 0, w, h); g.fillStyle = '#dfe3e4'; g.fillRect(9.8 * m, 8 * m, 3 * m, 99 * m); BD.forEach((dd, i) => { const y = (8.5 + 33 * i) * m; g.fillStyle = '#dfe3e4'; g.fillRect(12 * m, y - 1.2 * m, 22 * m, 2.4 * m); g.beginPath(); g.arc(34.3 * m, y, 7 * m, 0, 7); g.fillStyle = '#17181b'; g.fill(); SDL.lcd(g, 1 * m, y - 8 * m, 20.6 * m, 16 * m, SDL.bankCell(z, d, i)); }); }); s.userData.part = 'bank'; L.put(s, ...l(x + 11.7, 160.9), 1.4);
    lo('bank', BD.map(e => [x, e]), [{ ...S(b.box(17, 13, .1, pl('#0a0b0c'))), flat: 1 }], { press: 0 }); lo('bankkey', BD.map(e => [kx, e]), p.rkey(), { z: 1.5 }); lit(L, l, 'bankkey', BD.map(e => [kx, e]), p.ringG, 3.6, () => '#4a4d50'); }

  /* ================= headphone socket, front of the base ================= */
  { const f = b.panel(null, 'left', 200, 40, 1, X(W - 130), 24, 0); f.f.position.z = zOf(33); f.many('phones', [[165, 19]], [S(b.cyl(7.6, 1.2, metal('#8d9194'))), ...b.trs()], { zoom: 4.5, press: 0, n: [0, -.1, .99], az: 0 }); }

  /* ================= back ================= */
  const q = .4823 * .9, R = b.panel(null, 'right', W, 258, 1, 0, 129, 0); R.f.position.z = zOf(773.6) - .35 * U; /* drawing units: x 174 = left red edge seen from behind */
  const rx = x => (x - 174) * .4889, ry = y => 3 + (y - 822) * .4823, r = (x, y) => [rx(x), ry(y)], RO = { zoom: 5, press: 0, n: [0, 0, 1] }, rs = (i, xy, ls, o) => R.many(i, xy.map(a => r(...a)), ls, { ...RO, ...o });
  { const m = new T.Mesh(new T.BoxGeometry(PW * U, 210 * U, 1.2 * U), BODY); m.position.set(0, (37 + 105) * U, zOf(772.500)); p.add(m); const m2 = p.add(b.box(PW + 10, 60, 1.2, BODY)); m2.position.set(0, 32 * U, zOf(772.500)); }
  const XL = Array.from({ length: 10 }, (_, i) => 1206 + 69.2 * i + (i > 1 ? 0 : 0)), XH = x => x > 1780 ? x : x;
  R.print(rx(258), 48, rx(1887), 255, '#1b1c1f', (g, z) => {
    const t = (a, x, y, s = 2.6, c = WH, al, it) => z.t(a, ...r(x, y), s, c, al, it); z.W = SIL;
    t('SD9', 990, 857, 22, '#e6e9ea', 'center', 1); z.line(...r(536, 940), ...r(866, 1012), 3, .5); t('GPI', 588, 952, 2.4); t('MIDI', 700, 947, 2.4); t('IN', 655, 960, 2); t('THRU', 700, 960, 2); t('OUT', 745, 960, 2); t('GPO', 812, 952, 2.4); ['1', '2'].forEach((v, i) => { t(v, 584 + 43 * i, 966, 2); t(v, 810 + 43 * i, 966, 2); }); t('STEALTH', 975, 948, 7, SIL, 'center', 1); t('DIGITAL PROCESSING', 975, 966, 2.4, SIL); { g.fillStyle = SIL; g.beginPath(); [[875, 975], [935, 990], [975, 985], [1015, 990], [1075, 975], [975, 1008]].forEach((a, i) => { const [x, y] = r(...a); g[i ? 'lineTo' : 'moveTo'](z.X(x), z.Y(y)); }); g.fill(); }
    t('DiGiCo', 1230, 1080, 11, SIL); t('AES INPUTS', 1240, 1000, 2.2); t('MIC/LINE INPUTS 1-8', 1575, 1000, 2.2); t('AES OUTPUTS', 1240, 1161, 2.2); t('LINE OUTPUTS 1-8', 1575, 1161, 2.2); XL.forEach((x, i) => { t(i > 1 ? i - 1 : i + 1, x + 34, 943, 2); t(i > 1 ? i - 1 : i + 1, x + 34, 1178, 2); }); t('LAMP 1', 612, 885, 2.2); t('LAMP 2', 1636, 885, 2.2);
  }, 5);
  R.many(null, [[rx(1108 + 340), ry(1027)], [rx(1448), ry(1132)]], [p.slits(42, 16.5 * .4889, 3, 21)], { z: 1.2 });
  rs('r-lamp', [[569, 871], [1593, 871]], b.xlrF({ up: -1 })); rs('r-gpi', [[566, 985], [609, 985]], b.trs({ r: 8.6, r2: 7 })); rs('r-midi', [[655, 985], [700, 985], [745, 985]], b.din5()); rs('r-gpo', [[791, 985], [834, 985]], b.trs({ r: 8.6, r2: 7 }));
  R.many(null, [r(1127, 983)], [{ ...S(b.box(13, 13, .4, pl('#08080a'))), flat: 1 }]);
  rs('r-aesin', XL.slice(0, 2).map(x => [x, 961]), b.xlrF()); rs('r-mic', XL.slice(2).map(x => [x, 961]), b.xlrF()); rs('r-aesout', XL.slice(0, 2).map(x => [x, 1197]), b.xlrM()); rs('r-line', XL.slice(2).map(x => [x, 1197]), b.xlrM());
  /* two power supplies: metal box, slots, inlet, switch, handle */
  for (const x0 of [312, 640]) { const w = 318 * .4889, h = 192 * .4823, C = r(x0 + 159, 1214), at = (x, y) => r(x0 + x, 1118 + y); R.many('r-psu', [C], [S(b.rbox(w, h, 2, 1, pl('#26282b'), .3))], RO); const sl = []; for (let j = 0; j < 10; j++) { const hw = [22, 30, 36, 40, 42, 42, 40, 36, 30, 22][j]; for (const s of [-1, 1]) sl.push(b.box(hw - 2, 3.6, .1, pl('#fff')).geometry.translate(s * (hw / 2 + .8) * U, (4.5 - j) * 7.1 * U, 0)); }
    R.many('r-psu', [at(143, 96)], [{ ...S({ geometry: b.join(sl), material: pl('#040405') }, 2.1), flat: 1 }], RO); rs('r-ac', [[x0 + 259, 1118 + 72]], b.iec(), { z: 2 }); rs('r-psusw', [[x0 + 280, 1118 + 125]], b.rocker(20, 12), { z: 2 });
    { const B = b.bar([[-47, 0, 0], [-47, 0, 24], [-47, -24, 34], [47, -24, 34], [47, 0, 24], [47, 0, 0]], 2.6, metal('#a4a8ab', .3, .8), 6); R.many('r-psu', [at(143, 132)], [{ ...S(B), geo: B.geometry }], RO); } R.screws([[14, 12], [304, 12], [14, 180], [304, 180]].map(a => at(...a)), 2.6, '#7d8184'); }
  { R.many('r-pr', [r(986, 1214)], [S(b.rbox(33, 92, 1.2, 1, pl('#2d3034'), .3))], { ...RO, zoom: 4 }); rs('r-pr', [[990, 1210]], [{ ...S(b.box(12, 14, .4, pl('#0a0a0a')), 1.2), flat: 1 }, S(b.rbox(9.6, 11.6, 3, 1, pl('#c01c22'), .4), 1.2)], { zoom: 4 }); rs('r-pr', [[990, 1169], [990, 1251]], [S(b.cyl(2.6, 1.6, pl('#7a7420'), 2), 1.2)], { zoom: 4 }); }
  /* computer panel */
  R.many(null, [r(1135 + 334, 1272)], [{ ...S(b.box(668 * .4889, 78 * .4823, .5, pl('#111214'))), flat: 1 }]);
  R.print(rx(1138), ry(1309), rx(1800), ry(1346), '#1b1c1f', (g, z) => { const t = (a, x, s = 2.1) => z.t(a, ...r(x, 1326), s, WH); t('WORD CLOCK\nOUT · IN', 1161); t('MADI\nOUT · IN', 1285); t('D-RACK 1  2', 1371); t('RESTART', 1506); t('KEYBOARD', 1615); t('MOUSE', 1668); t('VGA', 1719); t('NETWORK, USB', 1774); }, 7);
  rs('r-wc', [[1161, 1253], [1161, 1286]], p.bnc(), { z: .6 }); rs('r-madi', [[1285, 1253], [1285, 1286]], p.bnc(), { z: .6 }); rs('r-drack', [[1341, 1278], [1402, 1278]], b.ether(), { z: .6 }); rs('r-restart', [[1506, 1294]], [S(b.rbox(7.6, 6, 2.2, .6, pl('#c01c22'), .3))], { z: .6, zoom: 3.5 }); rs('r-ps2', [[1624, 1290], [1665, 1290]], [S(b.ring(6.8, 5.3, 1.6, metal('#a4a8a9', .4))), S(b.cyl(5.3, .8, pl('#17181a'))), { ...p.holes([[-2.4, 0], [2.4, 0], [-1.3, 2.4], [1.3, 2.4], [-2, -2], [2, -2]], .6), ...{} }].map((o, i) => i == 2 ? { ...o, geo: o.geo.translate(0, 0, .85 * U) } : o), { z: .6 }); rs('r-vga', [[1719, 1290]], p.vga(), { z: .6 }); rs('r-net', [[1780, 1253]], b.rj45(), { z: .6 }); rs('r-usb', [[1780, 1278], [1780, 1294]], b.usbA(), { z: .6 });
  R.screws([[270, 935], [270, 1059], [270, 1183], [270, 1306], [1878, 935], [1878, 1059], [1878, 1183], [1878, 1306]].map(a => r(...a)), 2.4, '#3a3c40');
  const paint = s => { const z = { ...st0, ...s }; LIT.forEach(([m, f]) => m.color.copy(b.lin(f(z)))); }; k.screens.push(paint); paint({});
}
const v = (n, az, el, d, t) => ({ n, az, el, d, t }), at = (x, d, h) => [xOf(x), h * U, zOf(d)];
Guide({
  title: 'DiGiCo SD9', maker: 'DiGiCo', example: 'copy the EQ to another channel', manual: MANUAL, sources: SOURCES, floor: 0, build,
  intro: 'Compact digital mixing console for live sound and broadcast. It has 24 faders in two sections, one touch screen and 40 mono or stereo input channels. Stage racks connect over CAT5e cable or MADI.',
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap a key, knob, fader, screen or socket to read what it does. New to this console? Start with the three screen keys: they choose what the touch screen shows.' },
  groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS,
  views: { all: v('Overview', -24, 38, 16, [0, .7, 0]), front: v('Straight on', 0, 52, 15, [0, .8, .4]), scr: v('Touch screen', 0, 68, 6.5, at(438, 575, 190)), proc: v('Channel processing', 0, 68, 4.6, at(665, 580, 190)), mon: v('Solo and headphones', 0, 68, 4.2, at(775, 575, 190)), snap: v('Snapshots and macros', 0, 68, 4.6, at(145, 520, 170)), fad: v('Left faders', 0, 74, 6.2, at(230, 215, 106)), fadr: v('Right faders', 0, 74, 6.2, at(650, 215, 106)), side: v('Side', -90, 8, 10, [0, 1.3, 0]), rear: v('Back', 180, 8, 12.5, [0, 1.5, zOf(774)]), rio: v('Audio sockets', 180, 4, 6, at(240, 774, 150)), rpc: v('Power and control', 180, 4, 6.5, at(640, 774, 110)) },
  dist: 16, center: [0, .7, 0], modelNote: NOTE, unsure: UNSURE,
});
}
