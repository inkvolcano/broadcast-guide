/* 3D model of the Marshall CV620-BK4 (black) and CV620-WH4 (white). Same body as the Lumens VC-A51S and VC-A52S: the size drawings and the underside in the manual are the same. Rear, texts and colours from the maker's photos. */
function CV620(k, white) {
  const s = .052, W = '#d6d7da';
  LumensA61(k, { small: 1, bigscrew: 1, steel: 1, col: white ? { matte: 1, side: '#d3d4d7', body: W } : { body: '#1b1c1f', side: '#1d1e21' }, mods: A52PORTS(),
    head(k0, g, H) {
      const k1 = Object.create(k0); if (white) k1.mat = (c, o) => k0.mat(c == '#17140f' ? W : c, o); headA50(k1, g, H);
      for (const e of [-1, 1]) { const q = H.P.text('Marshall', 10.4, { color: white ? '#6d7178' : '#9b9ea3', w: 700 }), t = new H.T.Group; q.rotation.set(0, e * Math.PI / 2, -Math.PI / 2, 'YXZ'); t.add(q); t.rotation.z = e * .097; t.position.set(e * 77.3 * s, 103 * s, 0); g.parent.add(t); }
    } });
}
