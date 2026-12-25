/* 3D model of the BirdDog Mini. Millimetres; x = right and y = up seen from the light side. Width and depth from the maker's specification page (105 x 113 mm).
   Front and rear: measured in the maker's straight product photos. Short sides: the drawings on page 4 of the manual. */
function MINIMODEL(k) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, all = new T.Group; k.scene.add(all); all.position.y = -11.1 * s;
  const BODY = P.dark('#17181a', .7), END = P.dark('#121315', .8), HOLE = P.HOLE, PLAIN = k.mat('#7b7e82', { roughness: .6, metalness: 0 }), W = 105, D = 113, H = 22.2, hw = W / 2, hd = D / 2;
  const deck = k.face(all, 'top', 0, 0, 0), F = k.face(all, 'left', 0, 0, hd * s), B = k.face(all, 'right', 0, 0, -hd * s);
  { const g = new T.Group, o = P.rr(W, H, 4.2, 0, 0); void o; const m = rb(W, H, D - 1.6, 4.2, BODY); put(g, m, 0, H / 2, -D + .8); k.part('lid', g, { zoom: 16 }); F.add(g); const t = P.text('BirdDog', 9.1, { color: '#dfe3e6', w: 700 }); const tg = new T.Group; put(tg, t, 0, 0, H + .05); deck.add(tg); }
  put(F, rb(W, H, .85, 4.2, END, .2), 0, H / 2, -.85); put(B, rb(W, H, .85, 4.2, END, .2), 0, H / 2, -.85);
  const screw = (f, x) => { const g = new T.Group; g.add(cy(3, .12, P.dark('#1f2124', .5))); put(g, cy(1.2, .04, HOLE, { seg: 6 }), 0, 0, .12); put(f, g, x - hw, 5.5, .02); }; for (const f of [F, B]) { screw(f, 4.9); screw(f, 100.1); }

  /* light side */
  const led = (n, x, w, h) => { const g = new T.Group, m = rb(w, h, .25, Math.min(w, h) / 2 - .02, k.mat('#1fae4d', { roughness: .45, emissive: '#1fae4d', emissiveIntensity: .5 }).clone(), .08); g.add(m); k.part(n, g, { zoom: n == 'tally' ? 7 : 5 }); put(F, g, x - hw, 11.5, .02); return m; };
  const lp = led('power', 16.4, 4, 4), ls = led('status', 25.3, 4, 4), lt = led('tally', 52.5, 39.8, 7.8), C = { green: '#0a9a48', red: '#e0161d', blue: '#1668d8', white: '#e8f2f4', off: '#24262a' };
  k.screens.push(S => { for (const [m, v] of [[lp, S.power || 'green'], [ls, S.status || 'white'], [lt, S.tally || 'off']]) { const q = m.material; q.color.copy(P.C(C[v])).convertSRGBToLinear(); q.emissive.copy(q.color); q.emissiveIntensity = v == 'off' ? 0 : .55; } });

  /* connector side, seen from behind */
  const pb = (n, o, x, y, zoom = 6) => { k.part(n, o, { zoom }); return put(B, o, x - hw, y, .02); };
  { const g = new T.Group, j = P.rj45(true), c = j.children; for (const i of [1, 2]) { const l = c[c.length - i]; if (l && l.material) l.material = P.NI; } j.scale.set(.96, .95, .6); g.add(j); pb('lan', g, 22.1, 13.4); }
  for (const [n, x] of [['hdmiin', 46.1], ['hdmiout', 71.1]]) { const g = new T.Group; g.add(P.hdmi()); pb(n, g, x, 12.8); }
  { const g = new T.Group; g.add(rg(3.1, 1.9, .25, P.dark('#101113', .3))); g.add(cy(1.9, .06, HOLE)); pb('headset', g, 89.6, 12.1, 5); }

  /* short sides */
  const E = k.face(all, 'rear', hw * s, 0, 0), L = k.face(all, 'front', -hw * s, 0, 0), tag = (f, y) => { const g = new T.Group; g.add(rb(46, 4.2, .1, .8, k.mat('#eceeed', { roughness: .6 }))); put(g, P.text('This side: left or right not confirmed', 1.9, { color: '#17191b' }), 0, 0, .12); put(f, g, 0, y, .02); };
  { const g = new T.Group; g.add(rg(2.9, 2.4, .1, BODY)); g.add(cy(2.4, .06, HOLE)); g.add(cy(.8, .4, P.NI)); k.part('dc', g, { zoom: 6 }); put(E, g, 37.4 - hd, 10.9, .02); }
  { const g = new T.Group; g.add(rb(34.8, 11, .08, 1, k.mat('#f1f2f2', { roughness: .6 }))); put(g, P.text('BirdDog Mini - REV nº', 2.1, { color: '#1b1d1f', w: 600 }), -1.5, 2.2, .1); put(g, P.text('SERIAL xx:xx:xx:xx:xx:xx', 2.1, { color: '#1b1d1f', w: 600 }), 0, -2, .1); k.part('serial', g, { zoom: 6 }); put(E, g, 86.6 - hd, 11.2, .02); }
  { const g = new T.Group; g.add(cy(1.1, .05, HOLE)); k.part('reset', g, { zoom: 5 }); put(L, g, 46.8 - hd, 11.1, .02); } tag(E, 2.9); tag(L, 2.9);

  { const U = k.face(all, 'bottom', 0, 0, 0); put(U, rb(W - 10, D - 3, .06, 1, PLAIN), 0, 0, .02); const g = new T.Group; g.rotation.z = Math.PI; g.add(rb(66, 7, .3, 1.2, k.mat('#eceeed', { roughness: .6 }), .1)); put(g, P.text('Underside not pictured by the maker', 2.9, { color: '#17191b' }), 0, 0, .36); put(U, g, 0, 0, .1); }
  P.finish(all);
}
