/* Display of the TASCAM CD-500B: segments and letters as on pages 13 and 19 to 34 of the manual. 272 x 82 points. */
var CD5 = (() => {
  const SEG = { K: 'bdefg', 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'fabc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', _: 'd', ' ': '', A: 'abcefg', b: 'cdefg', C: 'adef', d: 'bcdeg', E: 'adefg', F: 'aefg', H: 'bcefg', I: 'bc', J: 'bcde', L: 'def', M: 'aef', W: 'abc', N: 'abcef', O: 'abcdef', P: 'abefg', r: 'eg', S: 'afgcd', t: 'defg', U: 'bcdef', V: 'acde', Y: 'bcdfg', c: 'deg', g: 'abcdfg', i: 'c', n: 'ceg', o: 'cdeg' };
  /* menu: number, six letters of the time display, options, key */
  const O = ['OFF', ' ON'], M = [['01', 'Origin', O, 'org'], ['02', 'EJECt ', ['OFF', ' bL'], 'ej'], ['03', 'A_CUE ', ['24', '30', '36', '42', '48', '54', '60', '66', '72'], 'cue'], ['04', 'Prog  ', 0, 'prog'], ['05', 'FAdE  ', 0, 'fade'], ['06', 'rELAY ', ['OFF', ' ON', 'Fdr'], 'relay'], ['07', 'P onPL', O, 'pon'], ['08', 'MWono ', O, 'mono'], ['09', 'rESUMW', O, 'res'], ['10', 'EOMW  ', ['OFF', '5', '10', '15', '20', '25', '30', '35'], 'eom'], ['11', 'INc-P ', O, 'inc'], ['12', 'P-StEP', ['0.1', '0.5', '1.0'], 'step'], ['13', '232C  ', ['96', '192', '384'], 'baud'], ['14', 'S-bAC ', [...Array(121)].map((_, i) => (i / 2).toFixed(1)), 'sb'], ['15', 'Ir    ', O, 'ir'], ['16', 'INtVAL', [...Array(31)].map((_, i) => String(i * 10)), 'int'], ['17', 'FrAMW ', O, 'fram'], ['18', 'rEMWOt', ['OFF', '1', '2', '3', '4'], 'foot'], ['19', 'FLASH ', O, 'flash'], ['20', 'rESEt ', 0, 'reset'], ['21', 'INFO  ', 0, 'info'], ['22', 'U-dAtA', O, 'udata'], ['23', 'PArALL', ['1', '2'], 'par'], ['24', 'OUtAtt', [...Array(17)].map((_, i) => (i ? '-' : '') + i + '.0'), 'att']];
  const V0 = { org: 0, ej: 0, cue: 0, relay: 0, pon: 0, mono: 0, res: 0, eom: 6, inc: 0, step: 0, baud: 0, sb: 6, ir: 1, int: 0, fram: 1, foot: 1, flash: 0, udata: 1, par: 0, att: 0 };
  const start = () => ({ off: 0, disc: 1, st: 'stop', tr: 1, t: 0, from: [1, 0], disp: 0, shift: 0, mode: 0, rep: 0, ab: 0, pt: 0, pv: 0, acue: 0, ardy: 0, intro: 0, lock: 0, fi: 0, fo: 0, v: { ...V0 }, menu: null, prog: [], pi: 0, sel: 0, inp: '', msg: '', bl: 1, idx: 1, jog: 0 });
  /* example disc: 12 tracks, 65:43:21 in all, as on the manual's pictures. The lengths of the tracks are ours. */
  const LEN = [312, 288, 341, 305, 355, 299, 330, 401, 276, 318, 362, 356], TOT = LEN.reduce((a, b) => a + b);
  const ON = '#f4f4ff', BG = '#4a4fe0', FN = '"Barlow Semi Condensed",Barlow,sans-serif';
  function dig(c, ch, x, y, w, h) { const s = SEG[ch] || '', t = 1.9, m = y + h / 2, sk = Y => (y + h - Y) * .14, P = { a: [x + 1.2, y, x + w - 1.2, y], g: [x + 1.2, m, x + w - 1.2, m], d: [x + 1.2, y + h, x + w - 1.2, y + h], f: [x, y + 1.2, x, m - 1.2], e: [x, m + 1.2, x, y + h - 1.2], b: [x + w, y + 1.2, x + w, m - 1.2], c: [x + w, m + 1.2, x + w, y + h - 1.2] }; c.lineWidth = t; c.lineCap = 'round'; for (const k of s) { const q = P[k]; c.beginPath(); c.moveTo(q[0] + sk(q[1]), q[1]); c.lineTo(q[2] + sk(q[3]), q[3]); c.stroke(); } }
  const ms = s => { s = Math.max(0, Math.floor(s)); return [String(Math.floor(s / 60)).padStart(2, '0'), String(s % 60).padStart(2, '0')]; };
  function draw(c, W, H, S) {
    c.setTransform(W / 272, 0, 0, H / 82, 0, 0); c.fillStyle = S.off ? '#23264f' : BG; c.fillRect(0, 0, 272, 82); if (S.off) return; c.strokeStyle = c.fillStyle = ON; c.textBaseline = 'middle';
    const T = (t, x, y, z = 8.6, a = 'left') => { c.font = `600 ${z}px ${FN}`; c.textAlign = a; c.fillStyle = ON; c.fillText(t, x, y); }, pill = (t, x, w, on) => { if (!on) return; c.lineWidth = .7; c.beginPath(); c.roundRect(x, 69, w, 9, 4); c.stroke(); T(t, x + w / 2, 73.8, 7.4, 'center'); };
    const y = 30, h = 26, w = 10.5, put = (s, xs) => [...s].forEach((ch, i) => dig(c, ch, xs[i], y, w, h)), TR = [6, 21.5, 37], IX = [62, 77.5], TM = [100, 115, 138, 153, 176, 191], PV = [224, 239, 254];
    const val = s => { const n = s.replace('.', ''), sg = /^[+-]/.test(n) ? n[0] : '', d = n.replace(/^[+-]/, '').slice(-3).padStart(3, ' '); put(d, PV); if (s.includes('.')) { c.beginPath(); c.arc(250.4, y + h, 1.3, 0, 7); c.fill(); } if (sg) { c.lineWidth = 1.7; c.beginPath(); c.moveTo(212, y + h / 2); c.lineTo(219, y + h / 2); if (sg == '+') { c.moveTo(215.5, y + h / 2 - 3.5); c.lineTo(215.5, y + h / 2 + 3.5); } c.stroke(); } };
    const time = (a, b, f, col = 1) => { put(a + b + f, TM); if (col) for (const x of [131.5, 169.5]) for (const q of [.3, .7]) { c.beginPath(); c.arc(x + (1 - q) * 3, y + h * q, 1.1, 0, 7); c.fill(); } T('M', 129.5, 59.5, 6.6); T('S', 168, 59.5, 6.6); if (f.trim()) T('F', 205, 59.5, 6.6); };
    const v = S.v, m = S.menu;
    pill('A.CUE', 4, 27, S.acue); pill('A.RDY', 33, 27, S.ardy); pill('RELAY', 62, 27, v.relay); pill('FADE', 91, 25, S.fi || S.fo); pill('MONO', 118, 26, v.mono); pill('RESUME', 146, 28, v.res); pill('INCR', 176, 24, v.inc); if (v.org) { c.fillStyle = ON; c.fillRect(208, 69, 55, 9.5); c.font = `700 7.6px ${FN}`; c.textAlign = 'center'; c.fillStyle = BG; c.fillText('KEY ORIG', 235.5, 74); c.fillStyle = ON; }
    const rem = () => { const e = LEN[S.tr - 1] - S.t; return e; };
    if (m) { const it = M[m.i]; if (m.sub == 'sure') { put('-SUrE-', TM); return; } if (m.sub == 'info') { put('no', [6, 21.5]); return; }
      if (m.sub == 'prog') { T('TRACK', 5, 8); T('PGM', 158, 8); if (S.bl || !S.sel) put(String(S.sel || S.prog[S.pi] || 0).padStart(2, '0').padStart(3, ' '), TR); put(String(S.pi + 1).padStart(3, ' '), PV); return; }
      if (S.bl || m.sub) put(' ' + it[0], TR); if (it[3] == 'fade') { put(m.sub == 'fi' ? 'F-IN  ' : m.sub == 'fo' ? 'F-OUt ' : 'FAdE  ', TM); if (m.sub == 'pick' && S.bl) val(m.io ? 'OUt' : ' IN'); if (m.sub == 'fi' || m.sub == 'fo') { const q = m.tmp; val(q ? (q / 2).toFixed(1) : 'OFF'); } return; }
      put(it[1], TM); if (it[2] && (!m.sub || S.bl || m.tmp == v[it[3]])) val(it[2][m.sub ? m.tmp : v[it[3]]]); return; }
    if (S.msg == 'LOCKED') { put('LOCKEd', TM.map(x => x)); return; } if (!S.disc) { return; }
    if (S.mode == 1) T('S', 151, 8); if (S.mode == 2) T('PGM', 158, 8); if (S.mode == 3) T('RANDOM', 113, 8); if (S.rep || S.ab) { if (S.ab != 1 || S.bl) T('REPEAT', 178, 8); if (S.ab > 1 && (S.ab == 4 || S.bl)) T('A-B', 209, 8); }
    T('TRACK', 5, 8); if (S.pt) T('PITCH', 262, 8, 8.6, 'right');
    if (S.pt && !S.intro) val((S.pv >= 0 ? '+' : '-') + Math.abs(S.pv).toFixed(1)); if (S.intro) put('INt', PV);
    if (v.flash) { put('FLASH ', [...TR, ...IX, 0]); put(S.pg ? '11-20 ' : '01-10 ', TM); return; }
    if (S.inp) { put(' ' + S.inp.padEnd(2, '-'), TR); return; }
    if (S.st == 'stop') { put(' 12', TR); if (S.disp) T(S.disp == 1 ? 'REMAIN' : 'T.REMAIN', 74, 8); const [a, b] = ms(TOT); time(a, b, '21'); return; }
    put(' ' + String(S.tr).padStart(2, '0'), TR); if (S.ix !== 0) { T('INDEX', 62, 20, 6.8); put('01', IX); } if (S.disp) T(S.disp == 1 ? 'REMAIN' : 'T.REMAIN', 74, 8);
    const s = S.disp == 1 ? rem() : S.disp == 2 ? rem() + LEN.slice(S.tr).reduce((a, b) => a + b, 0) : S.t, [a, b] = ms(s), warn = v.eom && rem() <= v.eom * 5; time(a, b, v.fram ? String(Math.floor((s * 75) % 75)).padStart(2, '0') : '  ', !warn || S.bl);
  }
  return { draw, start, M, V0, LEN, TOT };
})();
