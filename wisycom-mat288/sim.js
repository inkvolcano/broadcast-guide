{
const DOC = 'https://wisycom.com/app/uploads/2024/03/MAT288_en-u03-A4.pdf', S = {}, N = {}, cl = (v, a, b) => Math.max(a, Math.min(b, v)); let tick = 0, say;
const walk = (L, f) => L.forEach(e => { f(e); if (e.c) walk(e.c, f); }); walk(MASET, e => { N[e.id] = e; });
S.v = {}; walk(MASET, e => { if (e.o) S.v[e.id] = e.d; });
Object.assign(S, { on: 1, lock: 0, name: 'MAT288', ch: Array.from({ length: 8 }, () => ({ off: 0, rf: 0, dc: 0, a: 0, b: 0, fl: 0 })), scr: 'main', path: [], ed: null, t: {}, al: {}, idle: 0, sel: [0, 0], pk: [null, null] });
const HOME = ['Main screen', 'For each input 1 to 8: which halves are on (RF), power for the antenna booster (DC) and the attenuators of A and B in dB (AT.A, AT.B). Press the knob to change them.', 4];
const main = () => { S.scr = 'main'; S.path = []; S.ed = null; S.t = {}; say = HOME; }, here = () => S.path[S.path.length - 1], cur = () => here().c[here().s], tell = e => say = [e.n, e.t, e.p[e.p.length > 1 && e.p[1] == 7 ? 1 : 0]];
const val = (e, i = S.v[e.id]) => e.id == 'name' ? S.name : e.id == 'alr' ? String(ALS().length) : e.k == 'info' ? e.v : e.o ? e.o[i] + (e.u && /\d/.test(e.o[i]) ? e.u : '') : '...';
const AL = { fan: ['Fan #1', "Fan #1 does't work properly.", 'Service required.', 'Yellow light. FAN 1 blinks fast.', 11], tmp: ['High temperature', 'Internal high temperature', '', 'Red light. OVER TEMP. blinks fast.', 10], dcl: ['External DC low', 'External DC low level', '', 'Red light. Check the supply at the DC input.', 11] }, ALS = () => Object.keys(AL).filter(k => S.al[k]);
const ROW = ['RF', 'DC', 'AT.A', 'AT.B'], KEY = ['rf', 'dc', 'a', 'b'], RT = ['AB: both halves receive. A-: only A. -B: only B. The round button of the input switches both off.', '12 V for an antenna booster: AB both, A- only A, -B only B, -- off. H gives 800 mA, only at inputs 1 and 5. Else 250 mA.', 'Attenuator of the A input, 0 to 31.5 dB in steps of 0.5 dB.', 'Attenuator of the B input, 0 to 31.5 dB in steps of 0.5 dB.'];
const opts = (c, r) => r == 0 ? 3 : r == 1 ? c == 0 || c == 4 ? 7 : 4 : 64, cv = (c, r, v) => r == 0 ? MARF[v] : r == 1 ? MADC[v] : maDb(v) + ' dB';
const cell = () => { const [c, r] = S.sel, h = S.ch[c]; say = ['Input ' + (c + 1) + ', ' + ROW[r] + ': ' + (r == 0 && h.off ? 'off' : cv(c, r, S.ed ?? h[KEY[r]])), (S.ed != null ? 'Turn the knob to change it, then press it to save. ' : '') + RT[r], 5]; };
const setC = (c, r, v) => { const h = S.ch[c]; h[KEY[r]] = v; if (r == 0) h.off = 0; if (r == 1) h.fl = v > 1 && v != 4 ? 25 : 0; };
const CHS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-', turnCh = (s, c, d) => { const n = CHS.length, q = CHS[(Math.max(0, CHS.indexOf(s[c])) + d + n) % n]; return s.slice(0, c) + q + s.slice(c + 1); };
const LV = h => S.ch.some(c => !c.off && c.rf != (h ? 1 : 2)) ? [-24.5, -17][h] + Math.round(Math.sin(tick / 3 + h) * 15) / 10 : null;
const openL = (e, c) => { S.path.push({ e, c, s: 0 }); S.scr = 'list'; S.ed = null; tell(cur()); }, bars = () => { S.scr = 'bars'; S.pk = [null, null]; say = ['RF bars', 'Radio level of all A and all B inputs, over the whole band. 0 stands for -20 dBm. The thin marks are the highest levels since you opened this page.', 8]; };
const start = e => { S.scr = e.k; S.t = { e }; tell(e); if (e.k == 'name') { S.t = { e, s: S.name.padEnd(12), c: 0 }; say = [e.n, 'Turn the knob to change the letter. NEXT goes to the next one, SAVE stores the name.', 7]; } if (e.k == 'alarms') { S.t = { e, s: 0 }; if (!ALS().length) say = ['Alarms', 'The list is empty now. Try an example below the display.', 10]; } };
const K = {
  main(a) { if (a == 'b1') return openL({ id: 'main', n: 'Setup' }, MASET); if (a == 'b2') return bars(); if (a == 'ok') { S.scr = 'pick'; return cell(); } if (a != 'b3') say = HOME; },
  pick(a) { const d = a == 'up' ? 1 : a == 'dn' ? -1 : 0, [c, r] = S.sel; if (S.ed != null) { if (d) { S.ed = cl(S.ed + d, 0, opts(c, r) - 1); return cell(); } if (a == 'ok') { setC(c, r, S.ed); S.ed = null; return cell(); } if (a == 'b3') { S.ed = null; return cell(); } return; } if (d) { const i = cl(c * 4 + r + d, 0, 31); S.sel = [i >> 2, i % 4]; return cell(); } if (a == 'ok') { S.ed = S.ch[c][KEY[r]]; return cell(); } if (a == 'b3') main(); },
  bars(a) { if (a == 'b3') main(); }, diag(a) { if (a == 'b3') back(); },
  list(a) { const p = here(), e = cur(), d = a == 'up' ? 1 : a == 'dn' ? -1 : 0; if (S.ed != null) { if (d) { S.ed = cl(S.ed + d, 0, e.o.length - 1); return say = [e.n + ': ' + val(e, S.ed), e.t, e.p[0]]; } if (a == 'b1' || a == 'ok') { S.v[e.id] = S.ed; S.ed = null; return say = [e.n + ': ' + val(e), 'Saved. ' + e.t, e.p[0]]; } if (a == 'b3') { S.ed = null; tell(e); } return; }
    if (d) { p.s = cl(p.s + d, 0, p.c.length - 1); return tell(cur()); } if (a == 'b3') { S.path.pop(); if (!S.path.length) return main(); return back(); } if (a != 'b2' && a != 'ok') return; if (e.c) return openL(e, e.c); if (e.k == 'info') return tell(e); if (e.k) return start(e); S.ed = S.v[e.id]; say = [e.n + ': ' + val(e), 'Turn the knob to change it, then press SAVE. ' + e.t, e.p[0]]; },
  name(a) { const t = S.t; if (a == 'b3') return back(); if (a == 'b1') { S.name = t.s.trimEnd() || 'MAT288'; return back(); } if (a == 'ok' || a == 'b2') t.c = (t.c + 1) % 12; else t.s = turnCh(t.s, t.c, a == 'up' ? 1 : -1); },
  alarms(a) { const n = ALS().length; if (a == 'b3') return back(); if (n && (a == 'up' || a == 'dn')) S.t.s = cl(S.t.s + (a == 'up' ? 1 : -1), 0, n - 1); }
}, back = () => { S.scr = 'list'; S.t = {}; tell(cur()); };
function act(a) {
  if (a == 'power') { S.on ^= 1; main(); say = S.on ? ['On', 'The main screen comes up.', 4] : ['Off', 'Both mains wires are disconnected. Press POWER to switch on.', 3]; return; }
  if (!S.on) return say = ['Off', 'Press POWER to switch on.', 3];
  if (a == 'lock') { S.lock ^= 1; return say = [S.lock ? 'Locked' : 'Unlocked', S.lock ? 'The light above the button is yellow. Settings in the main screen and the buttons 1 to 8 do nothing. Press LOCK again to unlock.' : 'Settings and buttons work again.', 3]; }
  if (a[0] == 'x') { const k = a.slice(1); S.al[k] ^= 1; S.pop = S.al[k] ? k : 0; return say = S.al[k] ? ['ALARM: ' + AL[k][0], AL[k][3] + ' Press a button to close the message. The alarm stays in Info, Alarms.', AL[k][4]] : [AL[k][0] + ' is over', 'The light goes off.', 10]; }
  if (/^a\d$/.test(a)) { const i = a[1] - 1, h = S.ch[i]; if (S.lock) return say = ['Locked', 'Press LOCK first.', 3]; h.off ^= 1; return say = ['Input ' + a[1] + (h.off ? ' off' : ' on'), h.off ? 'Radio of both A and B is off, so the lamp above is dark.' : 'Radio is on again. The lamp is ' + (h.dc ? 'blue: the antenna booster gets power.' : 'green: no power for a booster.'), 5]; }
  S.idle = 0; if (S.pop) { S.pop = 0; return; } if (S.lock && (S.scr == 'pick' || S.scr == 'main' && a == 'ok')) { S.scr = 'main'; return say = ['Locked', 'Press LOCK to change settings in the main screen.', 3]; } if (K[S.scr]) return K[S.scr](a);
}
const word = (o, s, x, y, n) => [...s].forEach((c, k) => { const e = o.t(c, x, y, 'bold'); if (k == n) o.inv(x - 1, y - 1, e - x + 1, 11); x = e; });
function draw() { const o = MKBuf(), D = L => MASide(o, L), mainP = sel => MAMain(o, { name: S.name, m: S.v.mx, ch: S.ch.map((c, i) => sel && S.ed != null && S.sel[0] == i ? { ...c, off: S.sel[1] ? c.off : 0, [KEY[S.sel[1]]]: S.ed } : c), sel: sel && S.sel, ed: S.ed != null });
  if (S.scr == 'main') { mainP(); D(['', 'SETUP', 'RF BARS', '']); } if (S.scr == 'pick') { mainP(1); D(['', '', '', 'EXIT']); }
  if (S.scr == 'bars') { const L = [LV(0), LV(1)]; L.forEach((v, i) => { if (v != null) S.pk[i] = Math.max(S.pk[i] ?? -99, v + (i ? 1.5 : 1)); }); MABars(o, L, S.pk); D(['rf bars', '', '', 'EXIT']); }
  if (S.scr == 'list') { const p = here(), e = cur(), L = p.c.map((e, k) => [e.n, S.ed != null && k == p.s ? val(e, S.ed) : e.c ? '...' : val(e)]); MKList(o, L, p.s, cl(p.s - 1, 0, Math.max(0, L.length - 4))); D([p.e.id == 'main' ? 'setup' : 'info', S.ed != null ? 'SAVE' : '', S.ed != null || e.k == 'info' ? '' : 'EDIT', 'EXIT']); }
  if (S.scr == 'diag') { MADiag(o, S.name, [Array(8).fill('12.1'), Array(8).fill('12.2')], [Array(8).fill('0'), Array(8).fill('0')]); D(['diag', '', '', 'EXIT']); }
  if (S.scr == 'name') { o.t('Name', 1, 4); word(o, S.t.s, 0, 28, S.t.c); D(['name', 'SAVE', 'NEXT', 'EXIT']); }
  if (S.scr == 'alarms') { const L = ALS().map(k => [AL[k][0], '']); if (L.length) MKList(o, L, S.t.s, 0); D(['alarms', '', '', 'EXIT']); }
  if (S.pop) MAMsg(o, AL[S.pop][1], AL[S.pop][2]); return o.hex(); }
const vm = () => S.on ? { v: S.scr, a: draw(), d: S.idle > +N.tim.o[S.v.tim] * 5 ? 1 : 0 } : { v: 'off', a: '' };
function leds() { if (!S.on) return { on: 0 }; const L = { on: 1, ac: 1, act: Math.floor(tick / 2) % 3 ? 1 : 0, link: 1, lock: S.lock, w: S.al.tmp || S.al.dcl ? 'r' : S.al.fan ? 'y' : '' }, ff = tick % 2; L.tmp = S.al.tmp && ff ? 1 : 0; L.fan1 = S.al.fan && ff ? 1 : 0; S.ch.forEach((c, i) => { L['c' + i] = c.off ? 0 : c.dc ? c.fl && ff ? 0 : 'b' : 'g'; }); return L; }
function step() { tick++; if (!S.on) return; S.idle++; S.ch.forEach(c => { if (c.fl) c.fl--; }); }
const find = (id, L, pre = []) => { for (const e of L) { if (e.id == id) return [...pre, e]; if (e.c) { const q = find(id, e.c, [...pre, e]); if (q) return q; } } };
function go(p) { S.on = 1; S.lock = 0; S.pop = 0; S.idle = 0; main(); if (!p || p == 'home') return; if (p == 'lock') return act('lock'); if (p[0] == 'x') { S.al[p.slice(1)] = 0; return act(p); } if (p == 'bars') return bars(); const m = p.match(/^(rf|dc|ata|atb)(\d)$/); if (m) { S.sel = [m[2] - 1, ['rf', 'dc', 'ata', 'atb'].indexOf(m[1])]; S.scr = 'pick'; return cell(); }
  const q = find(p, MASET); if (!q) return; openL({ id: 'main', n: 'Setup' }, MASET); q.forEach((e, k) => { here().s = here().c.indexOf(e); if (k < q.length - 1) openL(e, e.c); }); const e = q[q.length - 1]; tell(e); if (['diag', 'name', 'alarms'].includes(e.k)) start(e); }
main();
const sh = LXShell({ doc: DOC, off: 1, W: 256, H: 64, key: 'ma', draw: (c, W, H, v) => MK_DRAW(c, W, H, v.a, v.d), vm, act: a => act({ menu: 'ok', back: 'b3' }[a] || a), go, say: () => say, leds, tick: step, pressed: a => a == 'lock' ? S.lock : a[0] == 'x' ? S.al[a.slice(1)] : /^a\d/.test(a) ? !S.ch[a[1] - 1].off : 0 });
window.__sim = { S, go: p => { go(p); sh.show(); } };
}
