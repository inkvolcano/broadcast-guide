/* 3D model of the first Marshall CV620 (CV620-BK and CV620-WH). Same body as the CV620-BK4 (size drawings in both manuals); rear and side from the maker's photos, underside from page 12 of the manual. */
const CV620BKPORTS = [['dvi', 'dvi', -7.1, 36.3, { white: 1, t: [['DVI OUT', -7, 44.4, 2]] }], ['rca', 'cvideo', 21.6, 38.2, { c: '#d9b04a', t: [['VIDEO OUT', 21.8, 45.1, 1.5]] }], ['bnc', 'sdi', 37.4, 31.6, { gold: 1, len: 16, t: [['3G-SDI', 37.4, 44.4, 1.8], ['OUT', 37.4, 41.9, 1.8]] }], ['screw', '', 49.4, 42.8], ['lock', 'lock', 63.2, 36.2],
  ['dc', 'dc', -61.6, 19.3, { t: [['DC IN', -61.6, 30.2, 1.9], ['12V', -62.6, 27.2, 1.9], ['+', -69.9, 23.4, 1.7], ['−', -69.9, 16.9, 1.7]] }], ['slide3', 'irselect', -46.1, 15.8, { t: [['IR', -46.1, 23.4, 1.9], ['SELECT', -46.1, 20.3, 1.9], ['1', -49.5, 12.2, 1.8], ['2', -46.1, 12.2, 1.8], ['3', -42.6, 12.2, 1.8]] }],
  ['dip4r', 'dial', -29.6, 18.2, { t: [['OUTPUT', -29.5, 28.5, 1.9], ['SWITCH', -29.5, 25.8, 1.9]] }], ['dial10', 'address', -14.9, 18.2, { t: [['CAMERA', -14.8, 29.3, 1.6], ['ADDRESS', -14.8, 27.4, 1.6], ['SELECTOR', -14.8, 25.5, 1.6]] }],
  ['din8', 'rs232out', 1.1, 19.6, { t: [['RS-232 OUT', 1, 27.8, 1.9]] }], ['din8', 'rs232in', 21.6, 19.6, { t: [['RS-232 IN', 21.5, 27.8, 1.9]] }], ['term9', 'rs422', 50.4, 16.7, { t: [['RS-422', 50.5, 24.4, 1.9], ...[...'123456789'].map((c, i) => [c, 36.4 + i * 3.5, 9.3, 1.8])] }]];
function CV620BK(k, white) {
  const s = .052, W = '#d6d7da';
  LumensA61(k, { small: 1, bigscrew: 1, col: white ? { matte: 1, side: '#d3d4d7', body: W } : { body: '#1b1c1f', side: '#1d1e21' }, mods: CV620BKPORTS, under: A50UNDER(k, 1), sideMods: [['dip4r', 'service', 1, 43.3, 18.7, { ink: white ? '#17191b' : '#8d9094', t: [['SERVICE', 8.6, 1.9]] }]],
    head(k0, g, H) {
      /* component output: a blue 15-pin socket, drawn here because the shared body has none */
      { const P = H.P, put = H.put, R = k.face(H.all, 'right', 0, 0, -83.1 * s), c = new H.T.Group, BL = k.mat('#1f5fc4', { roughness: .45 }), tr = (w, h, d, m) => P.pl([[-w / 2 + 1.6, -h / 2], [w / 2 - 1.6, -h / 2], [w / 2, h / 2 - 1], [w / 2 - 1, h / 2], [-w / 2 + 1, h / 2], [-w / 2, h / 2 - 1]], d, m, .15); c.add(tr(18.6, 10.6, 2.6, P.NI)); put(c, tr(16.6, 8.8, 1.4, BL), 0, 0, 1.6); for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) put(c, P.cy(.55, .08, H.HOLE, { seg: 14 }), (i - 2) * 2.5 + (r == 1 ? -.6 : .6), (1 - r) * 2.2, 3);
        for (const e of [-1, 1]) { put(c, P.cy(2.6, 2, P.NI, { seg: 6 }), e * 13.6, 0, 0); put(c, P.cy(2, 1.2, P.NI), e * 13.6, 0, 2); put(c, P.cy(1.1, .08, H.HOLE), e * 13.6, 0, 3.2); } put(R, P.text('COMPONENT OUT', 1.6, { color: H.INK }), -46.4, 45.4, .56); k.part('comp', c, { zoom: 4.2, az: 180 }); put(R, c, -46.4, 37.8, .5); }
      const k1 = Object.create(k0); if (white) k1.mat = (c, o) => k0.mat(c == '#17140f' ? W : c, o); headA50(k1, g, H);
      for (const e of [-1, 1]) { const q = H.P.text('Marshall', 10.4, { color: white ? '#6d7178' : '#9b9ea3', w: 700 }), t = new H.T.Group; q.rotation.set(0, e * Math.PI / 2, -Math.PI / 2, 'YXZ'); t.add(q); t.rotation.z = e * .097; t.position.set(e * 77.3 * s, 103 * s, 0); g.parent.add(t); }
    } });
}
