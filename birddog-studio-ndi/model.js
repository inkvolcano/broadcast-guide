/* 3D model of the BirdDog Studio NDI. Millimetres, 150 x 105 x 21 mm (maker's specification page). x = right and y = up seen from the display side.
   Positions: measured in the four drawings on page 4 of the manual. Colours and texts: the maker's product photos. */
function STUDIOMODEL(k) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, all = new T.Group; k.scene.add(all); all.position.y = -10.5 * s;
  const BODY = P.dark('#17181b', .75), HOLE = P.HOLE, WH = '#dfe3e6', W = 150, D = 105, H = 21, R = 6, hw = W / 2, hd = D / 2;
  const deck = k.face(all, 'top', 0, 0, 0), arc = (cx, cy, r, a0, a1) => { const o = []; for (let i = 0; i <= 8; i++) { const a = (a0 + (a1 - a0) * i / 8) * Math.PI / 180; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
  /* outline from above, rear = +y: the SDI connectors sit in a notch at the rear left */
  const nd = 19, a = 133.8, b = 94.1, xa = hw - a, xb = hw - b, plan = [...arc(hw - R, -hd + R, R, -90, 0), ...arc(hw - R, hd - R, R, 0, 90), ...arc(xb + 4, hd - 4, 4, 90, 180), ...arc(xb - 3, hd - nd + 3, 3, 0, -90), ...arc(xa + 3, hd - nd + 3, 3, -90, -180), ...arc(xa - 5, hd - 5, 5, 0, 90), ...arc(-hw + R, hd - R, R, 90, 180), ...arc(-hw + R, -hd + R, R, 180, 270)];
  { const g = new T.Group; g.add(pl(plan, H, BODY, .7)); const t = P.text('BirdDog', 13, { color: WH, w: 700 }); t.rotation.z = Math.PI / 2; put(g, t, 27, 0, H + .06); k.part('lid', g, { zoom: 18 }); deck.add(g); }
  { const g = new T.Group; for (const y of [-hd + 7.8, hd - 7.8]) { put(g, rg(3.7, 3.1, .12, P.dark('#0d0e0f', .4)), -hw + 8.2, y, H + .02); put(g, cy(3.1, .05, HOLE), -hw + 8.2, y, H + .02); } k.part('mounts', g, { zoom: 9 }); deck.add(g); }

  /* display side */
  const F = k.face(all, 'left', 0, 0, hd * s), fx = x => x - hw;
  { const g = new T.Group; g.add(P.fr(141.8, 15, .12, 2.6, .5, P.dark('#0c0d0e', .4))); g.add(rb(141, 14.2, .08, 2.3, P.dark('#141517', .3))); const scr = k.screen(78.6 * s, 11.3 * s, 1400, (c, w, h, S) => STDRAW(c, w, h, S)); put(g, scr, 0, 0, .1); k.part('display', g, { zoom: 14 }); put(F, g, 0, 10.4, .02); }
  { const g = new T.Group; g.add(rg(2.4, 1.8, .16, P.dark('#1d1f22', .4))); g.add(cy(1.8, .14, HOLE)); const m = P.ink('#27c065'), i = new T.Group, c = []; for (let q = 0; q <= 24; q++) { const t = (35 + 290 * q / 24) * Math.PI / 180; c.push([Math.cos(t) * 2.5, Math.sin(t) * 2.5]); } for (let q = 24; q >= 0; q--) { const t = (35 + 290 * q / 24) * Math.PI / 180; c.push([Math.cos(t) * 2.2, Math.sin(t) * 2.2]); } i.add(P.flat(pl(c, .04, m))); for (const y of [2.3, -2.3]) put(i, P.flat(rb(1.7, .9, .04, .3, m)), .2, y, 0); put(g, i, -8.4, 0, .15); k.part('headset', g, { zoom: 6 }); put(F, g, fx(139.6), 10.4, .06); }

  /* right end: power, threaded hole, label */
  const E = k.face(all, 'rear', hw * s, 0, 0), ex = v => v - hd;
  { const g = new T.Group; g.add(rg(3.9, 3.3, .1, BODY)); g.add(cy(3.3, .06, HOLE)); g.add(cy(.9, .5, P.NI)); k.part('dc', g, { zoom: 6 }); put(E, g, ex(27.2), 13.2, .02); }
  { const g = new T.Group; g.add(rb(27.4, 7.4, .08, .8, k.mat('#f1f2f2', { roughness: .6 }))); put(g, P.text('BirdDog Studio NDI - REV nº', 1.55, { color: '#1b1d1f', w: 600 }), 0, 1.5, .1); put(g, P.text('SERIAL xx:xx:xx:xx:xx:xx', 1.55, { color: '#1b1d1f', w: 600 }), 0, -1.5, .1); k.part('serial', g, { zoom: 6 }); put(E, g, ex(82.4), 10.6, .02); }
  /* left end: threaded hole, USB, reset */
  const L = k.face(all, 'front', -hw * s, 0, 0), lx = v => v - hd;
  { const g = new T.Group; g.add(P.fr(14.6, 6.4, .12, .6, .4, P.NI)); g.add(rb(13.4, 5.2, .08, .2, HOLE)); put(g, bx(11, 1.7, .1, k.mat('#e9ebec', { roughness: .5 })), 0, .5, .05); k.part('usb', g, { zoom: 5 }); put(L, g, lx(71), 11.5, .02); }
  { const g = new T.Group; g.add(cy(1.1, .05, HOLE)); k.part('reset', g, { zoom: 4 }); put(L, g, lx(85.4), 11.9, .02); }
  for (const [f, x, y] of [[E, ex(45.5), 10.5], [L, lx(53.5), 11.6]]) { const g = new T.Group; g.add(rg(3.4, 2.9, .1, P.dark('#101113', .4))); g.add(cy(2.9, .05, HOLE)); k.part('screws', g, { zoom: 6 }); put(f, g, x, y, .02); }

  /* rear */
  const B = k.face(all, 'right', 0, 0, -hd * s), pb = (n, o, x, y, z = 0, zoom = 6) => { k.part(n, o, { zoom }); return put(B, o, x - hw, y, z + .02); };
  { const g = new T.Group, j = P.rj45(true), c = j.children; for (const i of [1, 2]) { const l = c[c.length - i]; if (l && l.material) l.material = P.NI; } j.scale.set(.96, .92, .6); g.add(j); pb('lan', g, 18.1, 10.2); }
  for (const [n, x] of [['hdmiin', 41.8], ['hdmiout', 65.9]]) { const g = new T.Group; g.add(P.hdmi()); pb(n, g, x, 10.2); }
  { const g = new T.Group; g.add(rg(2.8, 1.9, .16, P.dark('#1a1b1e', .4))); g.add(cy(1.9, .06, HOLE)); pb('gpio', g, 83.8, 10.2, 0, 5); }
  for (const [n, x] of [['sdiin', 105.5], ['sdiout', 121.6]]) { const g = new T.Group; g.add(P.bnc(17)); pb(n, g, x, 10, -nd, 7); }

  /* underside: the names of the rear connectors are printed here */
  { const U = k.face(all, 'bottom', 0, 0, 0), g = new T.Group; g.rotation.z = Math.PI; const t = (str, x, y, h = 2.1) => { const o = P.text(str, h, { color: '#b4b9be' }); o.rotation.z = -Math.PI / 2; put(g, o, x, y, 0); };
    /* g is turned: rear edge at the top */
    const X = v => v - hw, y = hd - 9; t('Gb ETH', X(18.1) + 1.6, y); t('PoE', X(18.1) - 1.6, y); t('HDMI', X(41.8) + 1.6, y); t('IN', X(41.8) - 1.6, y); t('HDMI', X(65.9) + 1.6, y); t('OUT', X(65.9) - 1.6, y); t('TALLY', X(83.8), y); t('3G-SDI', X(105.5) + 1.6, y - nd); t('IN', X(105.5) - 1.6, y - nd); t('3G-SDI', X(121.6) + 1.6, y - nd); t('OUT', X(121.6) - 1.6, y - nd);
    ['BirdDog Studio NDI', 'Designed by BirdDog in Australia', 'Assembled in USA', 'DC Input 5-18V'].forEach((q, i) => t(q, X(38) - i * 3.2, 4, i ? 1.7 : 2.1)); put(U, g, 0, 0, .06); k.part('texts', g, { zoom: 14, el: -80 }); }
  P.finish(all);
}
