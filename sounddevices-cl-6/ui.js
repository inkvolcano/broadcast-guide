/* What the lights of the CL-6 do. Facts: CL-6 User Guide (Rev 1-A, June 2015), pages 5 to 8. */
const C6 = {
  DB: ['-30', '-20', '-18', '-16', '-14', '-12', '-10', '-8', '-6', '-4', '-2', '0', '2', '4', '6', '8', '12', '16', '20', 'LIM'], N: [7, 8, 9, 10, 11, 12], T: ['L', 'R', 'X1', 'X2'],
  start: () => ({ f: [50, 50, 50, 50, 50, 50], hp: [0, 0, 0, 0, 0, 0], l: [1, 1, 1, 0, 0, 0], r: [1, 1, 1, 0, 0, 0], sig: [1, 1, 0, 0, 0, 1], pfl: -1, set: -1, hold: -1, rec: 0, tick: 0 }),
  /* the example signal, in steps of the meter */
  lev: (S, i) => S.sig[i] && S.f[i] > 0 ? Math.max(0, Math.round(8 + (S.f[i] - 50) / 6 + 1.6 * Math.sin(S.tick * .9 + i * 2))) : 0,
  met: (S, t) => t > 1 ? 0 : Math.min(20, Math.max(0, ...C6.N.map((_, i) => (t ? S.r : S.l)[i] ? C6.lev(S, i) : 0))),
  inp: (S, i) => S.pfl == i ? (S.tick % 2 ? '#f5d020' : '') : S.sig[i] ? '#3df03d' : '',
  led: (S, t, j) => C6.met(S, t) > j ? (j < 12 ? '#35e04a' : '#ff3326') : '', ang: v => 216 - v * 2.52
};
