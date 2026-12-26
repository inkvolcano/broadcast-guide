/* State and rules of the MixPre-D, from the User Guide v1.0. The sound levels are examples. */
const MD = {
  L: [[719, 200], [750, 185], [781, 172], [814, 160], [846, 150], [879, 141], [913, 134], [947, 127], [981, 123], [1015, 120], [1049, 119], [1083, 120], [1117, 122], [1152, 127], [1186, 132], [1219, 142], [1252, 143]],
  R: [[743, 250], [772, 236], [802, 224], [832, 213], [862, 203], [893, 194], [924, 187], [955, 182], [986, 179], [1018, 176], [1050, 175], [1081, 176], [1113, 179], [1145, 183], [1177, 186], [1208, 190], [1239, 197]],
  DB: [-30, -18, -16, -14, -12, -10, -8, -6, -4, -2, 0, 4, 8, 12, 16, 20], RATE: ['44.1 kHz', '48 kHz', '96 kHz'], MON: ['mixer output', 'return signal', 'computer'], LINK: ['not linked', 'stereo (X/Y)', 'MS stereo'], TO: ['return (RTN)', 'left output', 'both outputs', 'right output'],
  start: () => ({ g1: .55, g2: .5, hp: .4, p1: 0, p2: 2, lim: 0, h1: 0, h2: 0, link: 0, tone: 0, slate: 0, pw: 2, i1: 1, i2: 1, o1: 1, o2: 1, ph12: 0, rate: 1, usb: 0, mon: 0, rtn: 0, mic: 1, c3: 0, c4: 0, l3: .5, l4: .5, lr: .5, thr: 18, br: 1, k1: 0, k2: 0, kh: 0, ks: 0, tick: 0, show: null }),
  on: S => S.pw != 1,
  /* example level in dBu of output r (0 left, 1 right) */
  out(S, r) { if (!MD.on(S)) return -99; if (S.tone) return 0; const j = n => 8 * Math.abs(Math.sin(S.tick * .9 + n * 1.7)); if (S.slate) return -14 + j(5); const g = (v, n) => !S.mic || v < .02 ? -99 : -34 + v * 44 + j(n) - (S['i' + n] == 2 ? 6 : 0), to = (p, v) => p == 1 || p == (r ? 2 : 0) ? v : -99; let a;
    if (!S.link) a = [to(S.p1, g(S.g1, 1)), to(S.p2, g(S.g2, 2))]; else if (S.link == 1) a = S.p2 == 1 ? [g(S.g2, 1), g(S.g2, 2)] : [g(S.g2, (S.p2 == 2) != !!r ? 2 : 1)]; else a = [g(S.g2, 1) + (S.p2 == 1 ? 0 : S.g1 * 3 * ((S.p2 == 0) == !r ? 1 : -1))];
    if (S.rtn) for (const [c, l, n] of [[S.c3, S.l3, 3], [S.c4, S.l4, 4]]) if (c) a.push(to(c - 1, -30 + l * 34 + j(n) / 2)); return Math.max(...a); },
  seg(S, r, i) { if (!MD.on(S)) return 0; if (S.show && r) return i < 16 && (S.show[0] == 'at' ? i == S.show[1] : i <= Math.round(S.show[1] * 15)); let v = MD.out(S, r), l = S.lim && !S.tone && v > S.thr - 6; if (l) v = Math.min(v, S.thr); return i == 16 ? l && v > S.thr - 6 : v >= MD.DB[i]; },
  lamp(S, k) { if (!MD.on(S)) return 0; const fl = S.tick % 2; return { h1a: S.h1 > 0, h1b: S.h1 > 1, h2a: S.h2 > 0, h2b: S.h2 > 1, ms: S.link == 2, st: S.link > 0, rs: S.rtn, mo: S.mon == 1 || S.mon == 2 && fl, r44: (S.usb || S.o2 == 2) && S.rate != 1, r48: (S.usb || S.o2 == 2) && S.rate != 0, pwr: 1, ph: S.ph12 }[k]; }
};
