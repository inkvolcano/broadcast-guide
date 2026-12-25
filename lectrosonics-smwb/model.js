/* SMWB: the panel measured in the maker's large product photo, set on the case of TXModel. */
function LectroSMWB(k) { const m = (x, y) => [468 + (x - 420) / 720 * 922, 305 + (y - 234) / 1152 * 1437];
  TXModel(k, { label: '#20262b', whip: 132.8, wlab: '', cap: '#111214', ir: 'dome', glass: SMC.bg, act: [.88, .88], rest: SMREST, wr: 1.1, pos: { up: m(722, 413), dn: m(980, 400), menu: m(722, 1187), back: m(980, 1171), pwr: m(980, 787), batt: m(536, 425), m10: m(536, 1133), m20: m(536, 1272), tb: m(597, 425), logo: m(845, 520), lr: 2.35, win: [...m(543, 655), ...m(842, 955)] } }); }
