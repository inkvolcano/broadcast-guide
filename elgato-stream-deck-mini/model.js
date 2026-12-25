/* Elgato Stream Deck Mini, black and Discord Edition. Size from the maker: 84 x 60 x 58 mm. Front measured on two photos (one in a buyer's review on the maker's page), side and rear on photos in the TweakTown review. */
function SdMini(k, m) {
  const A = SdKit(k, .075), { P, T, all, s } = A, { put, rb, pl } = P, D = m == 'discord', a = 52 * Math.PI / 180, L = 60; all.position.z = 29 * s;
  const M = D ? k.mat('#0f4ed2', { roughness: .75, metalness: 0 }) : A.BODY, SH = D ? k.mat('#0f4ed2', { roughness: .75, metalness: 0, side: T.DoubleSide }) : A.SHELL, PAN = D ? SH : k.mat('#3a3c3f', { roughness: .6, metalness: .35, side: T.DoubleSide });
  const f = A.slope(all, a, 6.3), face = new T.Group; put(face, pl(P.rr(84, L, 4.2, 0, L / 2), 9.4, M, .7), 0, 0, -9.4); put(face, P.flat(rb(83.2, L - .8, .5, 4.4, P.ink(D ? '#1c2a78' : '#030304'))), 0, L / 2, -10); f.add(face); k.part('face', face, { zoom: 8 });
  if (!D) A.name(f, 'STREAM DECK', 3.5, 4.5, L - 8, .06);
  for (let i = 0; i < 6; i++) A.key(f, (i % 3 - 1) * 19.4, L - (D ? 21.3 : 21) - (i / 3 | 0) * 19.4, 0, SdMini.keys[D ? 'discord' : 'black'][i], {});
  /* body: points [x, height, depth behind the front edge] */
  const b = new T.Group, q = (x, h, d) => [x, h, -d], sk = [], pan = [];
  for (const e of [-1, 1]) { const X = v => e * v, t = q(X(38.6), 47.3, 43.4), t2 = q(X(41.2), 44.3, 41.2), S = q(X(41.2), 2.6, 9), S2 = q(X(38.6), 0, 7), Aa = q(X(41.2), 39.5, 41.8), Ab = q(X(40.2), 42.6, 44.2), B = q(X(33.6), 7.6, 51.6), Bb = q(X(33), 9.6, 53.4), G = q(X(31.5), 0, 49.5), R = q(X(27), 0, 57), P1 = q(X(34), 45, 45.2), P2 = q(X(22.5), 10.2, 57.3), P2a = q(X(24.2), 11.8, 56.8);
    sk.push([t, Ab, t2], [t2, Ab, Aa], [t2, Aa, B, S], [S, B, G, S2], [Aa, Ab, Bb, B], [t, P1, P2a, Bb, Ab], [P2a, P2, Bb], [B, Bb, R, G], [Bb, P2, q(X(4.6), 10.2, 57.3), q(X(4.6), 0, 57), R], [q(X(4.6), 10.2, 57.3), q(X(4.6), 0, 57), q(X(4.6), 0, 50), q(X(4.6), 7.4, 50), q(X(4.6), 7.4, 57.2)]);
    pan.push([q(0, 45, 45.2), P1, P2a, P2, q(0, 10.2, 57.3)]); sk.push([q(0, 47.3, 43.4), t, P1, q(0, 45, 45.2)], [q(0, 0, 6.8), S2, G, q(0, 0, 49.5)], [q(X(4.6), 0, 49.5), G, R, q(X(4.6), 0, 57)]); }
  sk.push([q(-4.6, 10.2, 57.3), q(4.6, 10.2, 57.3), q(4.6, 7.4, 57.2), q(-4.6, 7.4, 57.2)], [q(-4.6, 7.4, 57.2), q(4.6, 7.4, 57.2), q(4.6, 7.4, 50), q(-4.6, 7.4, 50)], [q(-4.6, 7.4, 50), q(4.6, 7.4, 50), q(4.6, 0, 50), q(-4.6, 0, 50)]);
  b.add(A.poly(sk, SH)); b.add(A.poly(pan, PAN)); all.add(b); k.part('body', b, { zoom: 8, az: 2.75, el: .3 });
  /* fixed cable; the plug lies behind the device */
  { const g = new T.Group, l = [[0, 4, -49.6], [0, 4, -58], [0, 3, -66], [2, 1.9, -78], [14, 1.8, -98], [40, 1.8, -108], [70, 1.8, -104]], c = new T.CatmullRomCurve3(l.map(p => new T.Vector3(p[0] * s, p[1] * s, p[2] * s))), B = k.mat('#1a1b1c', { roughness: .9, metalness: 0 }); g.add(k.mesh(new T.TubeGeometry(c, 140, 1.8 * s, 14), B)); const n = new T.Group; n.rotation.y = Math.PI / 2 - .12; put(n, rb(9.4, 5.6, 20, 2.4, B, .6)); put(n, rb(8.3, 2.5, 6.6, 1.2, P.CHR), 0, 0, 20); put(g, n, 70, 2.8, -104); all.add(g); k.part('cable', g, { zoom: 9, az: 2.6, el: .35 }); }
  P.finish(all);
}
SdMini.keys = { black: [{ i: 'folder', bg: '#1f42d6', t: 'Scenes' }, { i: 'folder', bg: '#1f42d6', t: 'Sound Board', h: 13 }, null, { i: 'folder', bg: '#1f42d6', t: 'Voice Changer', h: 12 }, null, null], discord: [{ i: 'mic', bg: '#4f5fea' }, { bg: '#b03ad0', t: 'Redeem', h: 19, y: 52 }, { i: 'spk', bg: '#4f5fea' }, { i: 'phones', bg: '#4f5fea', t: 'Deafen' }, { i: 'share', bg: '#4f5fea', t: 'Share' }, { i: 'next', bg: '#4f5fea' }] };
