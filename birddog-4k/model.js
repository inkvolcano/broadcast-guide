/* 3D model of the BirdDog 4K SDI, 4K HDMI and 4K QUAD. Millimetres, 135 x 85 x 25 mm (maker's specification page). x = right and y = up seen from the display side.
   Rear: the maker's line drawings on the product page. Other sides: measured in the pictures on page 4 of the manuals and in the maker's product photos. */
function BD4KMODEL(k, id) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, all = new T.Group; k.scene.add(all); all.position.y = -12.5 * s;
  const BODY = P.dark('#161719', .85), LID = P.dark('#17181b', .85), HOLE = P.HOLE, PLAIN = k.mat('#7b7e82', { roughness: .6, metalness: 0 }), W = 135, D = 85, R = 5.5, hw = W / 2, hd = D / 2;
  const deck = k.face(all, 'top', 0, 0, 0), arc = (cx, cy, r, a0, a1) => { const o = []; for (let i = 0; i <= 8; i++) { const a = (a0 + (a1 - a0) * i / 8) * Math.PI / 180; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
  /* case with the deep opening for the SDI connectors (rear = +y in the top view) */
  const nx0 = -60.4, nx1 = 17.6, nd = 9, plan = notch => [...arc(hw - R, -hd + R, R, -90, 0), ...arc(hw - R, hd - R, R, 0, 90), ...(notch ? [[nx1, hd], [nx1, hd - nd], [nx0, hd - nd], [nx0, hd]] : []), ...arc(-hw + R, hd - R, R, 90, 180), ...arc(-hw + R, -hd + R, R, 180, 270)];
  put(deck, pl(plan(), 1.6, BODY, .5), 0, 0, 0); put(deck, pl(plan(1), 20.8, BODY), 0, 0, 1.5); put(deck, pl(plan(), .7, BODY), 0, 0, 22.2);
  /* lid: 14 grooves over the full width */
  { const g = new T.Group, strip = (y0, y1) => { const w = W - .02, H = hd, q = y => { const e = Math.abs(y) - (H - R); return e > 0 ? R - Math.sqrt(Math.max(0, R * R - e * e)) : 0; }, L = [], O = []; for (let i = 0; i <= 10; i++) { const y = y0 + (y1 - y0) * i / 10, d = q(y); O.push([w / 2 - d, y]); L.push([-w / 2 + d, y]); } return pl([...O, ...L.reverse()], 2.1, LID, .5); }, y = v => hd - v, p = 4.15, a = 7.5, gw = 1.8;
    put(g, strip(y(a - gw / 2), hd), 0, 0, 22.9); for (let i = 0; i < 13; i++) put(g, strip(y(a + (i + 1) * p - gw / 2), y(a + i * p + gw / 2)), 0, 0, 22.9); put(g, strip(-hd, y(a + 13 * p + gw / 2)), 0, 0, 22.9);
    put(g, P.text('BirdDog', 8.7, { color: '#d3d6d8', w: 700 }), 23.5, y(74), 25.35); k.part('lid', g, { zoom: 18 }); deck.add(g);
    const f = new T.Group; [[22, 36], [16.5, 42], [16.5, 42], [16.5, 42], [16.5, 42], [16.5, 42], [22, 36]].forEach(([x0, x1], i) => put(f, bx(x1 - x0, gw - .1, .06, HOLE), (x0 + x1) / 2 - hw, y(a + (i + 5) * p), 22.92)); k.part('fan', f, { zoom: 9 }); deck.add(f); }

  /* display side */
  const F = k.face(all, 'left', 0, 0, hd * s), fx = x => x - hw, pf = (n, o, x, y, z = 7) => { k.part(n, o, { zoom: z }); return put(F, o, fx(x), y, .02); };
  { const g = new T.Group; g.add(P.fr(59, 19.6, .5, 1, 1.2, BODY)); g.add(rb(57, 17.6, .1, .6, P.dark('#0a0a12', .35))); const scr = k.screen(54 * s, 14.6 * s, 1080, (c, w, h, S) => BD4KLCD(c, w, h, id, S)); put(g, scr, 0, 0, .16); pf('display', g, 39.3, 11.1, 9); }
  { const g = new T.Group; g.add(rb(13.2, 5.9, .5, .4, P.NI)); put(g, rb(12.2, 4.9, .1, .2, HOLE), 0, 0, .45); put(g, bx(11, 1.7, .1, k.mat('#e9ebec', { roughness: .5 })), 0, 1, .5); pf('usb', g, 106.3, 10.4, 5); }
  { const g = new T.Group; g.add(cy(.8, .05, HOLE)); pf('hole', g, 120.6, 11.1, 4); }

  /* tally end (left) */
  const L = k.face(all, 'front', -hw * s, 0, 0), screw = () => { const g = new T.Group; g.add(cy(1.7, .04, HOLE)); return g; };
  { const g = new T.Group; const m = rb(48, 12.4, .7, 6.1, k.mat('#1fae4d', { roughness: .45, emissive: '#1fae4d', emissiveIntensity: .5 }).clone(), .25); g.add(m); put(L, g, 39.3 - hd, 12.9, .02); k.part('tally', g, { zoom: 9 }); k.screens.push(S => { const c = { green: '#0a9a48', red: '#e0161d', off: '#24262a' }[S.tally || 'green']; m.material.color.copy(P.C(c)).convertSRGBToLinear(); m.material.emissive.copy(m.material.color); m.material.emissiveIntensity = S.tally == 'off' ? 0 : .55; }); for (const v of [5.8, 78]) put(L, screw(), v - hd, 3.2, .02); }

  /* connector end (right): from the rear to the display side: headset, SFP+, network, power */
  const E = k.face(all, 'rear', hw * s, 0, 0), ex = v => hd - v, pe = (n, o, v, y, z = 5) => { k.part(n, o, { zoom: z }); return put(E, o, ex(v), y, .02); };
  { const g = new T.Group; g.add(rg(2.9, 1.85, .3, BODY)); g.add(cy(1.85, .06, HOLE)); g.add(rg(1.85, 1.6, .12, P.NI)); pe('headset', g, 22.7, 9.3); }
  { const g = new T.Group; g.add(P.fr(15.4, 9.9, .35, .55, .3, P.NI)); g.add(rb(14.3, 8.8, .06, .1, HOLE)); put(g, bx(5, 1.4, .3, P.NI), 0, -4.1, .1); const t = pl([[-1.4, -1], [1.4, -1], [0, 1.2]], .1, P.NI); put(g, t, 0, -1.4, .1); pe('sfp', g, 38.2, 11.1); }
  { const g = new T.Group, j = P.rj45(true), c = j.children; for (const i of [1, 2]) { const l = c[c.length - i]; if (l && l.material) l.material = P.NI; } g.add(j); j.scale.set(.96, .85, .6); pe('lan', g, 57.4, 13.4); }
  { const g = new T.Group; g.add(rg(4.2, 3.2, .3, BODY)); g.add(cy(3.2, .06, HOLE)); g.add(cy(1, .9, P.NI)); pe('dc', g, 71.8, 12.4); } for (const v of [7.7, 77.5]) put(E, screw(), ex(v), 3, .02);

  /* rear: vents, HDMI and SDI. x from the left seen from behind */
  const B = k.face(all, 'right', 0, 0, -hd * s), pb = (n, o, x, y, z = 0, zoom = 6) => { k.part(n, o, { zoom }); return put(B, o, x - hw, y, z + .02); };
  { const g = new T.Group; for (const x of [13.2, 26.5, 40]) for (const y of [21.8, 18.7, 15.5]) { put(g, rb(12.4, 2, .05, 1, k.mat('#4a4b58', { roughness: .8 })), x - hw, y, .02); put(g, rb(11.2, .9, .05, .4, HOLE), x - hw, y + .4, .06); }; k.part('vents', g, { zoom: 8 }); B.add(g); }
  put(B, bx(77.8, 20.6, .1, P.dark('#0e0f10', .8)), 88.9 - hw, 12, -nd + .06);
  const HD = id == 'hdmi' ? [['hdmiout', 37.8], ['hdmiin', 15.1]] : [['hdmiout', 37.8]]; for (const [n, x] of HD) { const g = new T.Group; g.add(P.hdmi()); pb(n, g, x, 7.5); }
  const SD = { sdi: [['sdiin', 60.5], ['sdiout', 79.3]], hdmi: [['sdiout', 79.3]], quad: [['sdi1', 60.3], ['sdi2', 79.3], ['sdi3', 98], ['sdi4', 117]] }[id]; for (const [n, x] of SD) { const g = new T.Group; g.add(P.bnc(15)); pb(n, g, x, 12.7, -nd, 7); }

  /* underside: not pictured */
  { const U = k.face(all, 'bottom', 0, 0, 0); put(U, rb(W - 3, D - 3, .06, R - 1, PLAIN), 0, 0, .02); const g = new T.Group; g.rotation.z = Math.PI; g.add(rb(72, 7, .3, 1.2, k.mat('#eceeed', { roughness: .6 }), .1)); put(g, P.text('Underside not pictured by the maker', 3.1, { color: '#17191b' }), 0, 0, .36); put(U, g, 0, 0, .1); }
  P.finish(all);
}
