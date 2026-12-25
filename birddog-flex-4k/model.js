/* 3D model of the BirdDog FLEX 4K IN, OUT and BACKPACK. Millimetres; x = right, y = up from the underside, connectors towards +z.
   Size 107 x 63 x 31 mm (BACKPACK 42.5 mm high) from the maker's specification page. Positions measured in the maker's square product photos and in the top drawing on page 5 of the manual. */
function FLEXMODEL(k, id) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, out = id == 'out', bp = id == 'bp', all = new T.Group; k.scene.add(all); all.position.y = (bp ? -10 : -15.5) * s;
  const BODY = P.dark('#161719', .85), LID = P.dark('#17181b', .85), HOLE = P.HOLE, WH = '#e6e8ea', PLAIN = k.mat('#7b7e82', { roughness: .6, metalness: 0 }), BRASS = k.mat('#c79a48', { roughness: .3, metalness: .8 }), lab = (f, t, x, y, h = 2.35, c = WH) => put(f, P.text(t, h, { color: c, w: 600 }), x, y, .06);
  const W = 107, D = 63, R = 8.2, deck = k.face(all, 'top', 0, 0, 0), slab = (w, d, r, y0, y1, m, b = 0) => { const o = rb(w, d, y1 - y0, r, m, b); put(deck, o, 0, 0, y0); return o; };
  slab(W - 1.6, D - 1.6, R - .6, 0, 1.2, BODY, .5); slab(W, D, R, 1, 27.4, BODY);
  /* light around the top */
  const HALO = k.mat('#21c25e', { roughness: .5, emissive: '#21c25e', emissiveIntensity: .5 }).clone(), halo = new T.Group, hm = rb(W + .1, D + .1, 2.5, R, HALO, .3); halo.add(hm); put(deck, halo, 0, 0, 27.4); k.part('halo', halo, { zoom: 14 });
  /* lid with ten grooves */
  slab(W - 2.6, D - 2.6, R - 1.3, 29.6, 30, LID); { const y0 = -(D / 2 - 1.3), yF = -18.8, front = rb(W - 2.6, 1, 1, .1, LID); void front;
    const g = new T.Group, pitch = (25.2 + 18.8) / 9.6; const strip = (a, b, h) => { const w = W - 2.6, r = R - 1.3, H = D / 2 - 1.3, inset = y => { const e = Math.abs(y) - (H - r); return e > 0 ? r - Math.sqrt(Math.max(0, r * r - e * e)) : 0; }, L = [], Rr = [], n = 10; for (let i = 0; i <= n; i++) { const y = a + (b - a) * i / n, q = inset(y); L.push([-w / 2 + q, y]); Rr.push([w / 2 - q, y]); } return pl([...Rr, ...L.reverse()], h, LID, .25); };
    put(g, strip(y0, yF, 1.1), 0, 0, 29.9); for (let i = 0; i < 9; i++) put(g, strip(yF + i * pitch + 2.2, yF + (i + 1) * pitch, 1.1), 0, 0, 29.9); put(g, strip(yF + 9 * pitch + 2.2, D / 2 - 1.3, 1.1), 0, 0, 29.9); g.add(put(new T.Group, P.text('BirdDog', 6.6, { color: '#c9ccce', w: 700 }), 16.8, -24.4, 31.3)); deck.add(g); k.part('lid', g, { zoom: 15 }); }

  /* connector side */
  const F = k.face(all, 'left', 0, 0, D / 2 * s), pt = (n, o, x, y, q = {}) => { k.part(n, o, { zoom: 6, ...q }); return put(F, o, x, y, .02); };
  { const g = P.rj45(true), c = g.children; for (const [i, col] of [[1, '#c99a2e'], [2, '#2f8f45']]) { const l = c[c.length - i]; if (l && l.material) l.material = k.mat(col, { roughness: .5 }); } const h = new T.Group; h.add(g); g.scale.set(.86, .98, .6); pt('lan', h, -22.2, 14.4); lab(F, 'PoE/NDI', -22.2, 5); }
  const dc = () => { const g = new T.Group; g.add(rg(4.6, 3.3, .35, BODY)); g.add(cy(3.3, .06, HOLE)); g.add(cy(1.05, .8, BRASS)); return g; };
  pt('dcin', dc(), -4.7, 13.4); lab(F, 'DC IN', -4.7, 5);
  if (out) { const g = new T.Group; g.add(rg(4.5, 4.2, .04, HOLE)); put(F, g, 10.3, 13.4, .02); } else { pt('dcout', dc(), 10.3, 13.4); lab(F, 'DC OUT', 10.3, 5); }
  { const g = new T.Group; g.add(P.hdmi()); pt('hdmi', g, 27.5, 10.6); lab(F, out ? 'HDMI OUT' : 'HDMI IN', 27.5, 5); }

  /* other long side */
  const B = k.face(all, 'right', 0, 0, -D / 2 * s), pb = (n, o, x, y) => { k.part(n, o, { zoom: 5 }); return put(B, o, x, y, .02); }, jack = (r) => { const g = new T.Group; g.add(rg(r + .55, r, .25, BODY)); g.add(cy(r, .06, HOLE)); return g; };
  { const g = new T.Group; g.add(cy(.85, .06, HOLE)); pb('reset', g, -33.4, 8.3); } pb('rs232', jack(1.6), -18.2, 7.8); lab(B, 'RS232', -18.2, 16.2); pb('phones', jack(2.05), .3, 8.2);
  { const g = new T.Group, m = P.ink(WH), c = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; c.push([Math.cos(a) * 1.9, Math.sin(a) * 1.9]); } for (let i = 24; i >= 0; i--) { const a = Math.PI * i / 24; c.push([Math.cos(a) * 1.6, Math.sin(a) * 1.6]); } g.add(P.flat(pl(c, .04, m))); for (const x of [-1.8, 1.8]) put(g, P.flat(rb(.8, 1.7, .04, .35, m)), x, -.6, 0); put(g, P.flat(bx(.25, 1, .04, m)), 1.9, -1.7, 0); put(g, P.flat(bx(1.6, .25, .04, m)), 1.1, -2.2, 0); put(g, P.flat(rb(.8, .5, .04, .2, m)), .1, -2.2, 0); put(B, g, .3, 16.6, .06); }

  /* short sides: two fans at the right, slots at the left, a threaded hole at both ends */
  const RT = k.face(all, 'rear', W / 2 * s, 0, 0), LF = k.face(all, 'front', -W / 2 * s, 0, 0), thr = () => { const g = new T.Group; g.add(rg(1.7, 1.15, .1, BRASS)); g.add(cy(1.15, .05, HOLE)); return g; };
  { const g = new T.Group; for (const x of [-10.7, 10.7]) for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, b = pl([[4.6, -.32], [9.6, -.72], [9.9, 0], [9.6, .72], [4.6, .32]], .05, HOLE); b.rotation.z = a; put(g, b, x, 13.6, .02); } k.part('fans', g, { zoom: 9 }); RT.add(g); }
  { const g = new T.Group; for (let i = 0; i < 14; i++) put(g, rb(1.4, 13.5, .05, .7, HOLE), (i - 6.5) * 3, 13.6, .02); k.part('fans', g, { zoom: 9 }); LF.add(g); }
  { for (const f of [RT, LF]) { const g = new T.Group; for (const x of [-25.6, 25.6]) put(g, thr(), x, 13.6, .02); k.part('holes', g, { zoom: 7 }); f.add(g); } }

  /* underside */
  const U = k.face(all, 'bottom', 0, 0, 0);
  if (bp) { put(U, rb(W - 3.4, D - 3.4, .06, R - 1, BODY), 0, 0, .02); { const t = P.text('BirdDog', 8.6, { color: '#c9ccce', w: 700 }); t.rotation.z = Math.PI / 2; put(U, t, 36.5, 0, .1); } for (const x of [-44.5, 44.5]) for (const y of [-23.5, 23.5]) put(U, rg(4, 3.7, .04, HOLE), x, y, .08);
    const g = new T.Group, w = 38.4, a = -50.7, b = 21.6, arc = []; for (let i = 0; i <= 10; i++) { const q = i / 10 * Math.PI / 2; arc.push([b - 9 + Math.sin(q) * 9, 2 + (1 - Math.cos(q)) * 0 + Math.cos(q) * 9.2]); } const side = [[a, 0], [b, 0], ...arc.slice().reverse(), [a, 11.5]].map(([x, y]) => [x, Math.min(11.5, y)]);
    const body = pl(side, w - 4, BODY, .4); body.matrixAutoUpdate = false; body.matrix.set(1, 0, 0, 0, 0, 0, -1, (w - 4) / 2 * s, 0, 1, 0, 0, 0, 0, 0, 1); g.add(body);
    for (const q of [-1, 1]) { for (const [x0, x1] of [[a + 7, a + 20], [a + 27, a + 47], [a + 54, b - 9]]) put(g, bx(x1 - x0, 2, 6.4, BODY), (x0 + x1) / 2, q * (w / 2 - 1.2), 0); put(g, bx(b - a - 12, 2, 3.2, BODY), (a + b) / 2 - 4, q * (w / 2 - 1.2), 0); }
    put(g, rb(4.4, 6.5, .05, .8, HOLE), 9.5, 0, 11.52); { const l = new T.Group; l.add(rb(17, 28, .08, .6, P.dark('#0b0b0c', .5))); for (const [t, y, h] of [['4K BACKPACK', 5.6, 1.7], ['Designed by BirdDog in Australia', 2.6, 1.55], ['DC Input 12 V', -.3, 1.55], ['FC   CE', -4.6, 2.6]]) { const o = P.text(t, h, { color: WH }); o.rotation.z = Math.PI / 2; put(l, o, y, 0, .1); } put(g, l, -13.5, 0, 11.52); }
    for (const [y, t] of [[14, '–'], [-14, '+']]) { put(g, bx(6, 6.4, 7.2, P.dark('#232528', .6)), a + 3.1, y, 0); const c = new T.Group; c.add(rg(1.6, 1, .5, BRASS)); c.add(cy(1, .1, HOLE)); c.rotation.y = -Math.PI / 2; put(g, c, a - .05, y, 4.2); const o = P.text(t, 2.6, { color: WH }); o.rotation.z = Math.PI / 2; put(g, o, a + 4.2, y, 7.3); }
    k.part('battery', g, { zoom: 11, az: 0, el: -70 }); U.add(g);
  } else { put(U, rb(W - 3.4, D - 3.4, .06, R - 1, PLAIN), 0, 0, .02); const g = new T.Group; g.rotation.z = Math.PI; g.add(rb(62, 6.4, .3, 1.2, k.mat('#eceeed', { roughness: .6 }), .1)); put(g, P.text('Underside not pictured by the maker', 2.7, { color: '#17191b' }), 0, 0, .36); put(U, g, 0, 0, .1); }

  k.screens.push(S => { const c = { green: '#0a9a48', red: '#e0161d', orange: '#f08a12', off: '#24262a' }[S.halo || 'green'], m = hm.material; m.color.copy(P.C(c)).convertSRGBToLinear(); m.emissive.copy(m.color); m.emissiveIntensity = S.halo == 'off' ? 0 : .5; });
  P.finish(all);
}
