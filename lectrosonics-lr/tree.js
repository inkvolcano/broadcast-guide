/* Display and menus of the LR. Display: 128 x 64 dots, read from the photos in the manual, pages 8, 9, 13, 14, 15 and 16. Menus: pages 10 to 16. q counts steps of 25 kHz from 537.6 MHz (band B1). */
const LRDOC = 'https://lectrosonics.com//wp-content/uploads/filr/3376/LRman.pdf', LRC = { ink: '#1c2fc4', bg: '#93a0f0' };
const LRF = { max: 3071, get: q => Math.round((537.6 + q * .025) * 1000) / 1000, blk: q => 21 + Math.floor(q / 1024), hex: q => Math.floor(q % 1024 / 4).toString(16).toUpperCase().padStart(2, '0'), mhz: (q, step) => LRF.get(q).toFixed(step || q % 4 ? 3 : 1) };
/* the example radio picture: height 0 to 40 at step q. Shape after the photo of WideView */
const LRSPEC = q => { const c = q / 24, n = Math.floor(q / 6), r = ((n * 7919 + (n >> 2) * 104729) % 7) - 3, a = (x0, x1, h) => c >= x0 && c < x1 ? h + (r >> 1) : 0; return Math.max(c >= 1 && c < 2 ? 32 : 0, a(7, 20, 33), a(20, 27, 27), a(37, 43, 30), a(43, 47, 36), a(47, 48, 30), a(97, 107, 32), a(107, 113, 19), a(113, 117, 22), a(117, 118, 13), (c >= 5 && c < 7) || (c >= 48 && c < 50) || (c >= 93 && c < 96) ? 1 : 0); };
function LRDRAW(c, W, H, vm) {
  const ink = vm.inv ? '#dfe6ff' : LRC.ink, bg = vm.inv ? '#2236c0' : LRC.bg, mid = vm.inv ? '#8f9cf0' : '#5b69dc', o = LXB(128, 64, bg);
  const pt = (L, x, y) => L.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] == '#') o.px(x + i, y + j, ink); }), big = (s, x, y, f) => { const b = LXB(s.length * 8, 16, '0'); b.t(s, 0, 0, '1'); if (f) o.box(x, y + 3, s.length * 16, 22, ink); b.d.forEach((v, i) => { if (v == '1') o.box(x + i % b.W * 2, y + Math.floor(i / b.W) * 2, 2, 2, f ? bg : ink); }); };
  const TINY = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#', '.#', '.#', '.#', '.#'], 2: ['###', '..#', '###', '#..', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'], m: ['....', '####', '#.##', '#.##', '#..#'], u: ['...', '#.#', '#.#', '#.#', '###'], '-': ['...', '...', '###', '...', '...'] }, tiny = (s, x, y) => { for (const ch of s) { const g = TINY[ch]; pt(g, x, y); x += g[0].length + 1; } };
  if (vm.off) { o.d.fill('#5a6697'); o.put(c, W, H); return; }
  if (vm.splash) { for (let y = 0; y < 46; y++) for (let x = 0; x < 60; x++) { const X = x - 26, Y = y - 24, r = Math.hypot(X, Y), k = [[0, 0, 21, 1], [.2, 2, 18, 0], [-1, 4, 16, 1], [-1.4, 4.6, 13, 0], [-3, 7, 12, 1], [-3.4, 7.4, 9, 0], [-5, 9, 8.5, 1], [-6, 9, 6, 0]].reduce((v, [a, b, R, on]) => Math.hypot(X - a, Y - b) < R ? on : v, 0); if (k) o.px(x + 34, y + 6, ink); } o.box(8, 33, 112, 11, bg); o.s('LECTROSONICS', 16, 35, ink); }
  if (vm.home) { const h = vm.home; for (const [s, y, l] of [['1m', 3, 1], ['100', 10, 15], ['10u', 23, 29], ['1u', 37, 43]]) { tiny(s, 1, y); o.box(1, l, s == '1m' ? 6 : 9, 1, ink); }
    const H0 = Math.round(h.rf * 42); for (let j = 0; j <= H0; j++) { const w = Math.round(j / 42 * 14.5); o.box(24 - w, 43 - j, w * 2 + 1, 1, ink); }
    const a = ['###########', '#.........#', '.#.......#.', '..#.....#..', '...#...#...', '....#.#....', '.....#.....', '.....#.....', '.....#.....', '.....#.....']; pt(h.flip ? a.slice().reverse() : a, 42, 3); if (h.pilot) pt(['####.', '#...#', '#...#', '#...#', '####.', '#....', '#....', '#....'], 63, 4);
    if (h.bat) { o.box(83, 3, 2, 1, ink); o.box(81, 4, 6, 10, ink); }
    o.t('b ' + h.blk, 96, 0, ink); big(h.hex, 96, 16); o.s(h.mhz, 40, 32, ink); if (h.time) { pt(['..###..', '.#...#.', '#..#..#', '#..##.#', '#.....#', '.#...#.', '..###..'], 40, 40); o.s(h.time, 56, 40, ink); }
    const w = Math.max(0, Math.min(122, Math.round((h.lv + 40) * 3))); if (w) o.box(1, 49, w, 5, ink); for (const x of [1, 61, 121]) o.box(x, 53, 1, 6, ink); tiny('-40', 0, 59); tiny('-20', 60, 59); tiny('0', 117, 59); }
  if (vm.menu) { const { L, s, t, h } = vm.menu, n = L.length; o.t(h, 0, 0, ink); L.slice(t, t + 4).forEach((x, i) => { const f = t + i == s; if (f) o.box(40, i * 16, 88, 16, ink); o.t(x, 40, i * 16, f ? bg : ink); });
    if (n > 4) { if (t) [7, 7, 5, 5, 3, 3, 1, 1].forEach((n, i) => o.box(32 + (7 - n) / 2, 13 - i, n, 1, ink)); else { o.box(33, 11, 5, 1, ink); o.box(32, 12, 7, 2, ink); } for (let y = 16; y < 48; y++) for (let x = y % 2; x < 7; x += 2) o.px(32 + x, y, ink); if (t + 4 < n) [7, 7, 5, 5, 3, 3, 1, 1].forEach((n, i) => o.box(32 + (7 - n) / 2, 50 + i, n, 1, ink)); else { o.box(32, 50, 7, 2, ink); o.box(33, 52, 5, 1, ink); } } }
  if (vm.scan) { const s = vm.scan, y0 = 22; if (s.done != null && s.lines) for (let i = 0; i < 6; i++) o.box(s.done, y0 + i * 8, 128 - s.done, 1, ink); o.box(0, 63, s.done ?? 128, 1, ink); s.h.forEach((v, x) => { if (v) o.box(x, 63 - v, 1, v, ink); }); if (s.cur != null) { if (s.run) o.box(s.cur, 16, 3, 48, mid); else o.box(s.cur, 16, 1, 48, ink); } }
  (vm.L || []).forEach(l => { const s = String(l.t), n = s.length, x = l.r ? 128 - n * 8 : l.x || 0; if (l.dd) return big(s, x, l.y, l.f); if (l.f) o.box(x, l.y, n * 8, l.s ? 8 : 16, ink); (l.s ? o.s : o.t)(s, x, l.y, l.f ? bg : ink); });
  (vm.radio || []).forEach(([x, y, on]) => { pt(['..###..', '.#...#.', '#.....#', '#.....#', '#.....#', '.#...#.', '..###..'], x, y + 5); if (on) o.box(x + 2, y + 7, 3, 3, ink); });
  if (vm.mark != null) { if (vm.mark != 2) pt(['...#...', '..###..', '.#####.', '#######'], 120, 3); if (vm.mark != 1) pt(['#######', '.#####.', '..###..', '...#...'], 120, 8); }
  o.put(c, W, H);
}
/* k: r = list with circles, n = one value at a time, others have their own screen. at: places of the circles [column x, row y] */
const LRAT = n => n == 2 ? [[16, 32], [16, 48]] : [[16, 16], [16, 32], [16, 48], [80, 32], [80, 48]];
const LRMAIN = () => [
  { id: 'smart', n: 'Smart Tune', h: 'Tx Block', k: 'r', o: ['B1', 'B1 NA', '23 NA', '21', '22', '23'], d: 0, at: [[16, 16], [16, 32], [16, 48], [80, 16], [80, 32], [80, 48]], p: [10, 11, 13], opts: 'B1 (the whole range), B1 NA, 23 NA, 21, 22, 23', t: 'Finds a clear frequency by itself. Choose the range to search and press MENU/SEL. NA leaves out 608 to 614 MHz.' },
  { id: 'freq', n: 'Frequency', k: 'freq', p: [11, 16], opts: 'Block, hex code, MHz; with a group also its number', t: 'Sets the frequency by hand. MENU/SEL chooses the field, UP and DOWN change it.' },
  { id: 'ir', n: 'IR Sync', k: 'ir', p: [10, 11, 14], t: 'Sends the frequency, step size and compatibility mode to the transmitter. Hold the infrared ports together, within about 60 cm, and press UP.' },
  { id: 'scan', n: 'RF Scan', k: 'scan', p: [13, 14], t: 'Shows the radio signals across the range. The marker keeps going round until you press MENU/SEL.' },
  { id: 'clear', n: 'Clear Scan', k: 'clear', p: [10, 11], t: 'Erases the scan picture from the memory.' },
  { id: 'level', n: 'Audio Level', k: 'n', o: Array.from({ length: 56 }, (_, i) => { const v = i - 50; return (v < 0 ? '-' : v > 0 ? '+' : ' ') + String(Math.abs(v)).padStart(2, '0') + ' dBu'; }), d: 50, p: [10, 11, 15], opts: '−50 to +5 dBu, steps of 1 dB', t: 'The output level. MENU/SEL with UP turns a test tone of 1 kHz on and off.' },
  { id: 'step', n: 'Step Size', k: 'r', o: ['100 kHz', '25 kHz'], d: 0, p: [11, 12], t: 'The steps of the frequency. Must be the same as on the transmitter.' },
  { id: 'group', n: 'Group', k: 'r', o: ['None', 'U', 'V', 'W', 'X'], d: 0, p: [11, 15], t: 'Four groups for frequencies of your own, each with room for 32.' },
  { id: 'txbat', n: 'Tx Battery', k: 'n', o: ['AA alkaline', 'AA lithium', 'Timer'], d: 2, p: [8, 10, 11, 20], t: 'The battery in the transmitter, for the right battery sign. Timer counts how long the transmitter has run; use it for rechargeable batteries.' },
  { id: 'rxbat', n: 'Rx Battery', k: 'n', o: ['Alkaline', 'Lithium', 'NiMH'], d: 0, p: [8, 10, 11], t: 'The battery in the receiver, for the right BATT light.' },
  { id: 'compat', n: 'Compat.Mode', k: 'n', o: ['NU Dig. Hybrid', '100 Series', '200 Series', 'Mode 3', 'NA Dig. Hybrid', 'IFB', 'Mode 6', 'Mode 7', '300 Series', 'EU Dig. Hybrid', 'JA Dig. Hybrid'], d: 4, p: [12, 13], t: 'Must match the transmitter.', os: ['For Digital Hybrid transmitters with the ETSI mode Nu Digital Hybrid.', 'For the UM100.', 'For the older UM200, UH200 and UT200 series.', 'For another make. Ask the factory for details.', 'The best choice when both devices are North American Digital Hybrid models.', 'For analog models with IFB in the name, and Digital Hybrid models set to IFB.', 'For another make. Ask the factory for details.', 'For another make. Ask the factory for details.', 'For older transmitters sold in Europe, such as the UM300B and UT300.', 'For European Digital Hybrid transmitters, with a name that ends in /E01.', 'For Japanese Digital Hybrid transmitters.'] },
  { id: 'pol', n: 'Polarity', k: 'r', o: ['Normal', 'Inverted'], d: 0, p: [10, 11], t: 'Turns the audio polarity around, to match other devices or the wiring of a microphone.' },
  { id: 'nr', n: 'Smart NR', k: 'r', o: ['Off', 'Normal', 'Full'], d: 1, p: [5, 10, 11, 20], t: 'Noise reduction. Works only in the Digital Hybrid modes.' },
  { id: 'sq', n: 'Sq. Bypass', h: 'Squelch Bypass', k: 'r', o: ['Normal', 'Bypass'], d: 0, p: [10, 11], t: 'Bypass: the receiver never mutes, also without a matching transmitter. Meant for finding faults.' },
  { id: 'light', n: 'Backlight', h: 'Backlight Time', k: 'r', o: ['Always On', '30 Seconds', '5 Minutes'], d: 0, p: [10, 11], t: 'How long the display stays lit.' },
  { id: 'lcd', n: 'LCD Mode', k: 'r', o: ['Wht-on-Blk', 'Blk-on-Wht'], d: 1, p: [9, 10, 11], t: 'Light letters on a dark display, or dark letters on a light one.' },
  { id: 'def', n: 'Default', k: 'def', p: [10, 11], opts: 'No, Yes', t: 'Puts everything back to the factory settings.' }];
const LRPOW = () => [
  { id: 'res', n: 'Resume', k: 'act', p: [12], t: 'Goes back to the screen you came from.' },
  { id: 'poff', n: 'Power Off', k: 'act', p: [12], t: 'Switches the receiver off.' },
  { id: 'lock', n: 'LockUnlock', k: 'r', o: ['Unlock', 'Lock'], d: 0, p: [12], t: 'Lock stops the buttons, so nothing changes by accident.' },
  { id: 'auto', n: 'AutoOn?', k: 'r', o: ['No', 'Yes'], d: 0, p: [12], t: 'With Yes the receiver switches on by itself after a power failure or with fresh batteries.' },
  { id: 'about', n: 'About', k: 'about', p: [12], t: 'Shows the start screen again, with the firmware version.' },
  { id: 'b606', n: 'Block 606', k: 'note', p: [12], t: 'Turns on the older block 606. Only in bands B1 and C1.' }];
const LRTABS = () => [['Main menu (MENU/SEL)', LRMAIN()], ['Power button menu', LRPOW()]].map(([n, L]) => ({ n, items: L.map(e => ({ n: e.n, p: e.p, go: e.id, opts: e.opts || (e.o ? e.o.join(', ') : undefined), what: e.t })) }));
const LRHOME = S => ({ home: { rf: S.rf, flip: S.flip, pilot: S.pilot, blk: LRF.blk(S.q), hex: LRF.hex(S.q), mhz: LRF.mhz(S.q, S.v.step), time: S.v.txbat == 2 ? Math.floor(S.min / 60) + ':' + String(S.min % 60).padStart(2, '0') : '', bat: S.v.txbat != 2, lv: S.lv } });
const LRREST = () => LRHOME({ q: 820, rf: 1, flip: 0, pilot: 1, min: 3, lv: -8, v: { txbat: 2, step: 0 } });
