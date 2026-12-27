{
const DOC = 'https://lectrosonics.com//wp-content/uploads/filr/12677/IFBR1a_man_ALL.pdf', S = {}; let say, seq = [], tick = 0;
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), hx = v => v.toString(16).toUpperCase(), h2 = v => hx(v >> 4) + hx(v & 15), mhz = v => (563.2 + v / 10).toFixed(3), code = () => S.c * 16 + S.f;
/* examples: IFB transmitters that are on the air. weak = only found in the second scan */
const TX = [{ f: 0x2C }, { f: 0x80 }, { f: 0xC4 }, { f: 0xE7, weak: 1 }];
Object.assign(S, { on: 0, vol: 0, c: 8, f: 0, mode: 0, mem: Array(10).fill(null), ch: 0, st: 'run', pos: 0, step: 0, want: 0, sel: 0, moved: 0 });
const now = () => S.ch ? S.mem[S.ch - 1] : code(), heard = v => TX.some(t => t.f == v), max = () => S.mode ? 10 : 5;
/* light patterns: [colour or '', number of 0.2 s steps] */
const off = n => { const r = []; for (let i = 0; i < n; i++) r.push(['', 2], ['g', 2]); return r; }, burst = n => { const r = []; for (let j = 0; j < n; j++) { for (let i = 0; i < 4; i++) r.push(['g', 1], ['', 1]); r.push(['', 3]); } return r; };
const listen = () => { const v = now(); return (S.ch ? 'Channel ' + S.ch : 'The switches') + ': code ' + h2(v) + ', ' + mhz(v) + ' MHz. ' + (heard(v) ? 'There is a transmitter here, so you hear it.' : 'No transmitter here, so it is silent.'); };
function power(held) {
  S.on = 1; S.vol = S.vol || 4; S.st = 'run'; S.ch = 0; S.pos = 0; S.weak = 0;
  if (held) { if (S.mode) { S.st = 'entry'; S.sel = 0; S.moved = 0; S.step = 0; return say = ['Setting the channels', 'The light blinks rapidly. Press the knob once for channel 1, twice for channel 2, and so on.', 8]; } S.mem = Array(10).fill(null); S.st = 'scan'; S.step = 0; return say = ['Memory erased', 'All channels are empty, and the receiver starts to scan at once.', 7]; }
  const v = code(); if (v == 0xFF) S.step = 1; else if (S.step == 1 && (v == 0x22 || v == 0x11)) { S.step = 2; S.want = v == 0x22 ? 1 : 0; } else if (S.step == 2 && v == 0) { S.mode = S.want; S.step = 0; seq = burst(S.mode ? 2 : 1); return say = [S.mode ? 'Direct Entry Mode: two bursts' : 'Scan Mode: one burst', S.mode ? 'You now fill 10 channels by hand. To start, switch off and switch on again with the knob held.' : 'You now find transmitters by scanning. 5 channels.', 8]; } else S.step = 0;
  seq = burst(S.mode ? 2 : 1); say = ['On', listen() + (S.step ? ' Step ' + S.step + ' of 3 to choose the mode is done.' : ''), S.step ? 8 : 6];
}
const down = () => { S.on = 0; S.st = 'run'; seq = []; S.ch = 0; say = ['Off', S.step ? 'Change the switches for the next step, then switch on quickly.' : 'Turn the knob clockwise to switch on. The memory stays, also without a battery.', S.step ? 8 : 6]; };
const stored = v => S.mem.slice(0, 5).includes(v) || v == code() && 0;
function push() {
  if (!S.on) return say = ['Off', 'Turn the knob clockwise to switch on. Do not press it while you do that, unless you want to erase the memory.', 6];
  if (S.st == 'scan') return say = ['Scanning', 'Wait until the light blinks slowly.', 7];
  if (S.st == 'found') { S.pos++; S.st = 'scan'; return say = ['Skipped', 'The search goes on.', 7]; }
  if (S.st == 'end') { S.st = 'scan'; S.pos = 0; S.weak = 1; return say = ['Second scan', 'Now with high sensitivity, for weaker transmitters.', 7]; }
  if (S.st == 'entry') { S.sel = S.sel % 10 + 1; S.moved = 0; return say = ['Channel ' + S.sel + (S.mem[S.sel - 1] == null ? ', empty' : ', ' + mhz(S.mem[S.sel - 1]) + ' MHz'), 'Turn a switch to the new code and hold the knob for 3 seconds to store it. Without turning a switch, holding clears the channel.', 8]; }
  const L = S.mem.map((v, i) => v == null || i >= max() ? 0 : i + 1).filter(Boolean); if (!L.length) { seq = [['g', 2], ['r', 2], ['y', 2], ['g', 2]]; S.ch = 0; return say = ['No stored channels', 'Green, red, yellow, green. The receiver stays on the frequency of the switches.', 6]; }
  S.ch = L.find(n => n > S.ch) || L[0]; seq = off(S.ch); say = ['Channel ' + S.ch, 'The light goes out ' + S.ch + (S.ch > 1 ? ' times. ' : ' time. ') + listen(), 6];
}
function hold() {
  if (!S.on) return power(1);
  if (S.st == 'entry') { if (!S.sel) return say = ['First choose a channel', 'Press the knob once for channel 1, twice for channel 2, and so on.', 8]; const n = S.sel - 1; if (S.moved) { S.mem[n] = code(); S.moved = 0; return say = ['Stored in channel ' + S.sel, 'Code ' + h2(code()) + ', ' + mhz(code()) + ' MHz. Press the knob for the next channel, or switch off and on to finish.', 8]; } S.mem[n] = null; return say = ['Channel ' + S.sel + ' cleared', 'You did not turn a switch, so holding the knob clears the channel.', 8]; }
  if (S.st == 'found') { const n = S.mem.slice(0, 5).indexOf(null); if (n < 0) return say = ['All 5 channels are full', 'The manual does not say what the receiver does now. In this copy nothing changes. Erase the memory to start again.', 7]; const v = TX[S.hit].f; S.mem[n] = v; seq = off(n + 1); S.st = 'scan'; S.pos = S.hit + 1; return say = ['Stored in channel ' + (n + 1), mhz(v) + ' MHz. The light goes out ' + (n + 1) + (n ? ' times' : ' time') + ' and the search goes on.', 7]; }
  if (S.mode) return say = ['Nothing happens', 'In Direct Entry Mode the receiver does not scan. Switch off, then switch on with the knob held to fill a channel.', 8];
  if (S.st == 'scan') return; S.st = 'scan'; S.pos = 0; S.t = 0; S.weak = 0; S.ch = 0; say = ['Scanning', 'The light blinks fast. Let the knob go. A real scan takes 15 to 40 seconds.', 6];
}
function turn(k, d) { S[k] = (S[k] + d + 16) % 16; S.moved = 1; if (S.st == 'entry') return say = ['Switches at ' + h2(code()), mhz(code()) + ' MHz. Hold the knob for 3 seconds to store it' + (S.sel ? ' in channel ' + S.sel : ', after you have chosen a channel') + '.', 8]; if (S.on && S.st == 'run') S.ch = 0; say = ['Switches at ' + h2(code()), S.on && S.st == 'run' ? listen() : mhz(code()) + ' MHz in block 22. Both at 0 is the lowest frequency of the block, both at F the highest.', 6]; }
function act(a) {
  if (a == 'up') { if (!S.on) { S.vol = 1; return power(0); } S.vol = cl(S.vol + 1, 1, 10); return say = ['Louder', 'Start low when you plug in the earphone, then turn up.', 5]; }
  if (a == 'dn') { if (!S.on) return; if (S.vol <= 1) { S.vol = 0; return down(); } S.vol--; return say = ['Softer', 'All the way to the left switches the receiver off.', 5]; }
  if (a == 'power') { if (S.on) return S.keep = S.vol, down(); S.vol = S.keep || 4; return power(0); } if (a == 'onhold') { if (S.on) return say = ['First switch off', 'Then switch on with the knob held.', 7]; S.vol = S.keep || 4; return power(1); }
  if (a == 'push') return push(); if (a == 'hold') return S.on ? hold() : (S.vol = S.keep || 4, power(1)); const m = /^([cf])([+-])$/.exec(a); if (m) turn(m[1], m[2] == '+' ? 1 : -1);
}
function light() { if (!S.on) return ''; if (seq.length) return seq[0][0]; const slow = tick % 10 < 5 ? 'g' : '', fast = tick % 2 ? 'g' : ''; return S.st == 'scan' || S.st == 'entry' ? fast : S.st == 'found' || S.st == 'end' ? slow : 'g'; }
const vm = () => ({ v: S.st, led: light(), vol: S.on ? S.vol / 10 : 0, c: S.c, f: S.f });
function step() { tick++; if (seq.length) { if (!--seq[0][1]) seq.shift(); return; } if (S.on && S.st == 'scan') { S.t = (S.t || 0) + 1; if (S.t < 9) return; S.t = 0; while (S.pos < TX.length && (stored(TX[S.pos].f) || (TX[S.pos].weak && !S.weak))) S.pos++; if (S.pos >= TX.length) { S.st = 'end'; return say = ['End of the scan', 'The light blinks slowly. Press the knob for a second scan with high sensitivity, or switch off and on to use the channels.', 7]; } S.hit = S.pos; S.st = 'found'; say = ['Found ' + mhz(TX[S.hit].f) + ' MHz', 'You hear the transmitter and the light blinks slowly. Press the knob briefly to skip, or hold it to store.', 7]; } }
function go(p) { seq = []; S.step = 0; S.vol = S.vol || 4; const run = () => { S.on = 1; S.st = 'run'; S.ch = 0; };
  if (p == 'scan') { S.mode = 0; run(); return hold(); } if (p == 'entry') { S.mode = 1; return power(1); } if (p == 'erase') { S.mode = 0; down(); return say = ['Erase the memory', 'The receiver is off now. Hold the knob and switch on.', 7]; } if (p == 'mode') { run(); S.c = S.f = 15; S.step = 0; return say = ['Choose the mode', 'The switches are at FF. Now off and on, set 22 for Direct Entry or 11 for Scan, off and on, set 00, off and on. Count the bursts of the light.', 8]; } if (p == 'chan') { if (!S.mem.some(v => v != null)) S.mem[0] = 0x2C, S.mem[1] = 0xC4; run(); return push(); } run(); say = ['Listening', listen(), 6]; }
/* front panel and switches; only the parts that move or light up are for tapping */
function DRAW(c, W, H, v) {
  c.fillStyle = '#26292c'; c.fillRect(0, 0, W, H); const T = (t, x, y, h, al = 'left', col = '#e6e8e8', w = 500) => { c.fillStyle = col; c.font = w + ' ' + h + 'px "Barlow Semi Condensed", Arial, sans-serif'; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); }, box = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.fill(); }, disc = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  box(20, 14, 920, 306, 40, '#0c0d0e'); const X = x => 480 + x * 15, Y = y => 167 - y * 15;
  T('SCAN', X(-28), Y(7.1), 34); T('(PUSH)', X(-28), Y(4.7), 34); T('AUDIO', X(-8.6), Y(1.3), 34); T('LEVEL', X(-8.6), Y(-1.3), 34); T('OFF', X(-24.2), Y(-7.8), 30); T('MAX', X(-9.2), Y(-7.8), 30); T('R1a', X(27), Y(7), 42, 'right', '#e6e8e8', 700); T('IFB RECEIVER', X(27), Y(4.2), 30, 'right');
  disc(X(-16.4), Y(-.3), 100, '#1d2023'); disc(X(-16.4), Y(-.3), 74, '#0a5fb5'); { const a = (215 + 290 * v.vol) * Math.PI / 180, k = (r) => [X(-16.4) + Math.sin(a) * r, Y(-.3) - Math.cos(a) * r]; c.strokeStyle = '#eef0f0'; c.lineWidth = 11; c.beginPath(); c.moveTo(...k(14)); c.lineTo(...k(66)); c.stroke(); }
  const col = { g: '#2fe060', y: '#ffd23a', r: '#ff3a2a' }[v.led]; if (col) { c.save(); c.shadowColor = col; c.shadowBlur = 40; disc(X(-2.1), Y(5.9), 23, col); c.restore(); } else disc(X(-2.1), Y(5.9), 23, '#8f8e94');
  disc(X(12.9), Y(-2.6), 70, '#55585b'); disc(X(12.9), Y(-2.6), 60, '#c4c2bd'); disc(X(12.9), Y(-2.6), 32, '#0a0a0a');
  box(20, 338, 920, 206, 24, '#121416'); [[250, v.c, '1.6MHz'], [710, v.f, '100kHz']].forEach(([x, n, t]) => { disc(x, 441, 92, '#a5a6a4'); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; T(hx(i), x + Math.sin(a) * 73, 441 - Math.cos(a) * 73, 27, 'center', '#15171a', i == n ? 700 : 500); } disc(x, 441, 52, '#c62c1c'); const a = n / 16 * Math.PI * 2, p = (r, w) => [x + Math.sin(a) * r + Math.cos(a) * w, 441 - Math.cos(a) * r + Math.sin(a) * w]; c.fillStyle = '#fff'; c.beginPath(); [[46, 0], [14, 24], [14, 9], [-40, 9], [-40, -9], [14, -9], [14, -24]].forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...p(...q))); c.fill(); T(t, x, 0, 1); }); T('1.6MHz', 372, 420, 32); T('100kHz', 588, 420, 32, 'right'); T('FREQUENCY', 480, 470, 32, 'center');
}
S.on = 1; S.vol = 4; say = ['Listening', listen(), 6];
const sh = LXShell({ doc: DOC, W: 960, H: 560, key: 'ifb', draw: DRAW, vm, act, go, say: () => say, tick: step, hit: (x, y) => { if (y > 330) act((x < 480 ? 'c' : 'f') + ((x < 480 ? x < 250 : x < 710) ? '-' : '+')); else if (Math.hypot(x - 234, y - 171) < 105) act('push'); } });
window.SIM = { S, P: { home: 1, scan: 1, entry: 1, erase: 1, mode: 1, chan: 1 }, act: sh.act, vm, go, tick: step };
}
