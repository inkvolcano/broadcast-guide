/* 3D model of the Marshall CV612HT-4K. Same body, head and rear as the Lumens VC-A70H (lumens-vc-a70h/model.js); the front ring is silver and the arms carry the maker's name (maker's photos). */
function CV612HT(k) {
  const s = .052; let first = 1;
  LumensA61(k, { mods: A70PORTS, under: A50UNDER(k, 1), bigscrew: 1, col: { body: '#1b1c1f', side: '#1d1e21' }, sideMods: [['dip4r', 'service', 1, 43.3, 18.7, { ink: '#8d9094', t: [['SERVICE', 8.6, 1.9]] }]],
    head(k0, g, H) {
      const k1 = Object.create(k0); k1.mat = (c, o) => c == '#1c1e20' && first ? (first = 0, k0.mat('#d4d5d6', { ...o, roughness: .28, metalness: .45 })) : k0.mat(c, o); headA70(k1, g, H);
      for (const e of [-1, 1]) { const q = H.P.text('Marshall', 10.4, { color: '#9b9ea3', w: 700 }), t = new H.T.Group; q.rotation.set(0, e * Math.PI / 2, -Math.PI / 2, 'YXZ'); t.add(q); t.rotation.z = e * .097; t.position.set(e * 77.3 * s, 103 * s, 0); g.parent.add(t); }
    } });
}
