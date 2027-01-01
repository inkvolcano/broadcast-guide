/* Working copy of the ACL 204 menu, firmware 3.x. Every screen is pictured in manual V3.11, p. 8 to 21. */
(() => {
  const $ = q => document.querySelector(q), cv = $('#c'), cx = cv.getContext('2d'), RATES = ['23.976', '24', '25', '29.97', '30', '50', '59.94', '60'], TYPES = ['NTSC/480', 'PAL', '720P', '1080I', '1080P', '1080PsF'], FPS = ['23.976 F', '24 F', '25 F', '29.97 F', '30 F', '29.97 D', '30 D'], SR = ['32000', '44100', '48000', '88200', '96000', '176400', '192000'], AUTO = ['never', '5sec', '30sec', '1min', '5min'];
  const S = { jam: 'AUTO', off: 0, jamub: 'normal', ub: '11111111', sync: 'Video 1080I 50', fps: '25 F', mtc: 'MTCout', bri: 3, auto: '30sec', bnc: 'Single', usb: 'COM', bat: 'Alk', acn: 'JAM', ch: 20, ant: 'ext', lna: 'on', pwr: 8 };
  let t = Date.now(), base = 2 * 3600 + 34 * 60 + 41, cur = { n: 'main', i: 0 }, stay = null;
  const p2 = n => String(n).padStart(2, '0'), frac = v => /\.(97|976|94)/.test(v), nf = () => Math.round(parseFloat(S.fps)), tc = () => { const e = base + (Date.now() - t) / 1000, q = Math.floor(e) % 86400; return [Math.floor(q / 3600), Math.floor(q / 60) % 60, q % 60, Math.floor(e % 1 * nf())].map(p2).join(':'); };
  const offs = () => (S.off < 0 ? '-' : '+') + p2(Math.floor(Math.abs(S.off) / 100)) + '.' + p2(Math.abs(S.off) % 100), ubs = u => u.match(/../g).join('.'), clash = () => { const v = S.sync.match(/^Video \S+ (\S+)/); return !!v && frac(v[1]) != frac(S.fps); };
  const go = (n, x = {}) => { cur = { n, i: 0, ...x }; draw(); }, home = () => go('menu');
  /* after a change of sync or time code: keep going until both fit (p. 13, 15) */
  const settle = from => clash() ? go('mis', { to: from == 'sync' ? 'fps' : 'sync' }) : home();
  const ask = (o, n, yes, from) => o == n ? settle(from) : go('ask', { o, nw: n, yes, from });
  const L = (list, on, pick, say, p, pre) => ({ list, on, pick, say, p, pre });
  const at = (l, v) => Math.max(0, l.indexOf(v));
  const M = {
    menu: () => L(['GEN', 'SYNC', 'TC', 'SYS', 'ACN', 'EXIT'], 0, v => v == 'EXIT' ? go('main') : v == 'ACN' ? S.acn == 'OFF' ? go('mode') : go('acn') : v == 'SYNC' && /X$/.test(S.acn) ? go('no') : go(v.toLowerCase()), ['Main menu', 'Push left or right to choose, press to open. Without any action the unit goes back to the main screen.'], 8),
    gen: () => L(['JamTC', 'EDIT', 'OffSet', 'UB'], 0, v => v == 'EDIT' ? go('edit', { f: 0, v: tc().split(':').map(Number) }) : go(v == 'OffSet' ? 'off' : v.toLowerCase()), ['Generator', 'How the unit takes over time code, the time itself, an offset and the user bits.'], 9),
    jamtc: () => L(['AUTO', 'Off', 'manual/once'], at(['AUTO', 'Off', 'manual/once'], S.jam), v => { S.jam = v; home(); }, ['Take over time code', 'AUTO takes it over each time you connect a source. Off never does. Manual/once does it one time and then locks.'], 9),
    ub: () => L(['JamUB', 'EDIT-UB', 'EXIT'], 0, v => v == 'EXIT' ? home() : v == 'JamUB' ? go('jamub') : go('eub', { f: 0, v: [...S.ub] }), ['User bits', 'Extra characters that travel with the time code, such as a date or a camera name.'], 11),
    jamub: () => L(['normal', 'manual', 'insert'], at(['normal', 'manual', 'insert'], S.jamub), v => { S.jamub = v; home(); }, ['Take over user bits', 'Normal takes them from the source. Manual keeps your own. Insert adds changed user bits while running.'], 11),
    sync: () => L(['VIDEO', 'AUDIO', 'PPF', 'OFF'], 0, v => v == 'OFF' ? ask(S.sync, 'OFF', () => S.sync = 'OFF', 'sync') : go(v.toLowerCase()), ['Sync', 'The signal on the SYNC connector. Off saves almost half of the power.'], 12),
    video: () => L(TYPES, S.sync.startsWith('Video') ? at(TYPES, S.sync.split(' ')[1]) : 3, v => go('vrate', { ty: v }), ['Genlock type', 'Push left or right to choose the video format.'], 12, 'Video:'),
    vrate: c => L(RATES, S.sync.startsWith('Video') ? at(RATES, S.sync.split(' ')[2]) : 2, v => { const n = `Video ${c.ty} ${v}`; ask(S.sync, n, () => S.sync = n, 'sync'); }, ['Genlock rate', 'The real unit offers only the rates that exist for this format. The manual does not list which, so you see all of them here.'], 12, 'Video: ' + c.ty),
    audio: () => L(['Wordclock', 'Black Audio'], 0, v => go('arate', { ty: v }), ['Audio sync type', 'Wordclock or black audio (AES3).'], 13, 'Audio:'),
    arate: c => L(SR, 2, v => { const n = `${c.ty} ${v}`; ask(S.sync, n, () => S.sync = n, 'sync'); }, ['Sample rate', 'The real unit also has pull-up and pull-down versions of these rates.'], 13, 'Audio: ' + c.ty),
    ppf: () => L(['1x', '2x', '4x'], 0, v => { const n = `PPF: ${v} HIGH`; ask(S.sync, n, () => S.sync = n, 'sync'); }, ['Pulse per frame', 'A trigger for some cameras, on pin 3 of connector A. You can also choose a rising or falling edge. The manual shows only HIGH, so that part is fixed here.'], 14, 'PPF:'),
    tc: () => L(['FPS', 'MTC'], 0, v => go(v.toLowerCase()), ['Time code', 'The frame rate, and MIDI time code over USB.'], 15),
    fps: () => L(FPS, at(FPS, S.fps), v => ask('TC ' + S.fps, 'TC ' + v, () => S.fps = v, 'fps'), ['Frame rate', 'D means drop frame.'], 15, 'FPS:'),
    mtc: () => L(['MTCout', 'MIDI→LTC', 'LTC→MIDI'], at(['MTCout', 'MIDI→LTC', 'LTC→MIDI'], S.mtc), v => { S.mtc = v; S.usb = 'MTC'; home(); }, ['MIDI time code', 'Send MIDI time code over USB, or change one kind into the other. This also sets the USB port to MTC.'], 16),
    sys: () => L(['CONFIG', 'INFO', 'Factory Reset'], 0, v => go(v == 'Factory Reset' ? 'reset' : v.toLowerCase()), ['System', 'Settings of the unit, information, and factory reset.'], 16),
    config: () => L(['DISPLAY', 'BNC', 'USB', 'BAT'], 0, v => go(v.toLowerCase()), ['Configuration', 'Screen, connector load, USB and battery type.'], 16),
    display: () => L([...Array(10)].map((_, i) => String(i + 1)), S.bri - 1, v => { S.bri = +v; go('auto'); }, ['Brightness', 'From 1 to 10. Press to go on to the switch-off time.'], 16, 'Brightness:'),
    auto: () => L(AUTO, at(AUTO, S.auto), v => { S.auto = v; home(); }, ['Switch the screen off', 'After how long the screen goes dark.'], 16, `Brightness:${S.bri}  AutoOff:`),
    bnc: () => L(['Single', 'Dual/3D'], at(['Single', 'Dual/3D'], S.bnc), v => { S.bnc = v; home(); }, ['Load on SYNC', 'Single for one camera (75 ohm). Dual/3D for a split to two cameras (37.5 ohm).'], 17, 'BNC Load:'),
    usb: () => L(['MTC', 'COM'], at(['MTC', 'COM'], S.usb), v => { S.usb = v; home(); }, ['USB', 'MTC makes it a MIDI device for a computer. COM is for updates.'], 17, 'USB:'),
    bat: () => L(['Li', 'Alk', 'NiMH'], at(['Li', 'Alk', 'NiMH'], S.bat), v => { S.bat = v; home(); }, ['Battery type', 'Needed for a correct battery reading. Li is a lithium cell that you cannot charge.'], 17),
    reset: () => L(['yes', 'no'], 0, v => { if (v == 'yes') Object.assign(S, { sync: 'OFF', fps: '25 F', acn: 'OFF', bri: 3, auto: '30sec', off: 0, usb: 'MTC' }); home(); }, ['Factory reset', 'Sync off, 25 frames, ACN off, brightness 3, screen off after 30 seconds, no offset, USB to MTC. The time code and battery type stay.'], 17, 'Reset Settings?'),
    mode: () => L(['OFF', 'JAM', 'C-JAM', 'TX', 'RX'], at(['OFF', 'JAM', 'C-JAM', 'TX', 'RX'], S.acn), v => { S.acn = v; if (/X$/.test(v)) S.sync = 'OFF'; v == 'OFF' ? home() : go('chnl'); }, ['ACN mode', 'JAM sends or takes the time once. C-JAM keeps all units together all the time. TX and RX send the time code of a recorder or camera.'], 18, 'ACN:'),
    chnl: () => L([...Array(16)].map((_, i) => String(i + 11)), S.ch - 11, v => { S.ch = +v; go('main'); }, ['Channel', 'Units that work together need the same channel, 11 to 26.'], 18, 'Select ACN channel:'),
    acn: () => ({ ...L(/X$/.test(S.acn) ? ['MODE', 'CHNL', 'ANT', 'PWR'] : ['MODE', 'CHNL', 'ANT', 'PWR', 'SYNC'], 0, v => go(v == 'SYNC' ? 'send' : v.toLowerCase()), ['ACN wireless network', 'Mode, channel, antenna, power, and sending the time.'], 18), bare: 1 }),
    ant: () => L(['int', 'ext'], S.ant == 'ext' ? 1 : 0, v => { if (v == 'ext' && S.ant != 'ext') return go('pin'); S.ant = v; go('lna'); }, ['Antenna', 'Inside or outside antenna. The outside one asks for a code, which you get from your dealer or Ambient.'], 18, 'Select ACN antenna:'),
    lna: () => L(['off', 'on'], S.lna == 'on' ? 1 : 0, v => { S.lna = v; go('main'); }, ['Receiver amplifier', 'For a longer range. It uses more power, so only turn it on if you need it.'], 18, 'Select LNA:'),
    pwr: () => L([...Array(11)].map((_, i) => i + 8 + ' dBm'), S.pwr - 8, v => v == '8 dBm' ? go('main') : go('pin'), ['Transmit power', 'From 8 to 18 dBm. More than 8 asks for a code.'], 19, 'Select ACN tx power:'),
    pin: () => ({ ...L(['----'], 0, () => home(), ['Code needed', 'Ask your dealer or Ambient Recording for the code. Press to go back.'], 18, 'enter PIN:'), flat: 1 }),
    send: () => { const c = S.acn == 'C-JAM'; return { ...L(['yes', 'no'], c ? 0 : 1, v => v == 'yes' ? go('sent') : home(), c ? ['Start continuous jam', 'This unit becomes the master. Every five seconds it sends the time to the others.'] : ['Send the time', 'All units on the same channel in JAM mode take over the time of this one.'], c ? 20 : 19), bare: 1, l1: c ? '' : 'Send sync broadcast?', l2: c ? 'Start continuous jam?' : '' }; },
    ask: c => ({ ...L(['old', 'new'], 0, v => { if (v == 'new') { c.yes(); settle(c.from); } else clash() ? settle(c.from) : home(); }, ['Confirm', 'Choose new to keep the change, old to go back. A new setting restarts the signal, which damages a running recording.'], c.from == 'fps' ? 15 : c.from == 'gen' ? 10 : 12, 'Values changed, use'), bare: 1, l0: c.from == 'gen' ? '' : 'old: ' + c.o, l1: 'new: ' + c.nw }),
    mis: c => L(['adjust'], 0, () => go(c.to), ['Sync and time code do not fit', 'Rates such as 29.97 fit only with each other, and so do whole numbers. You can go on only after you change one of them.'], c.to == 'fps' ? 13 : 15, 'SYNC/TC mismatch')
  };
  const ONE = { video: 1, vrate: 1, audio: 1, arate: 1, ppf: 1, fps: 1, display: 1, auto: 1, chnl: 1, pwr: 1 }; // one value at a time, changes in place
  const FREE = {
    main: { say: ['Main screen', 'Time code, sync signal, frame rate, and the wireless network. Press SET for the menu.'], p: 8, s: () => go('menu') },
    off: { say: ['Offset', 'Shifts the time code to make up for a delay in the camera. Steps of 0.05 frame, up to 10 frames.'], p: 10, s: () => go('main'), d: d => S.off = Math.max(-1000, Math.min(1000, S.off + d * 5)) },
    edit: { say: ['Set the time', 'Change each pair with left and right, and press to go on. The last press sets the time.'], p: 10, d: d => { const m = [24, 60, 60, nf()][cur.f]; cur.v[cur.f] = (cur.v[cur.f] + d + m) % m; cur.seen = 1; }, s: () => { cur.seen = 0; if (++cur.f > 3) { const v = cur.v; ask('', v.map(p2).join(':'), () => { base = v[0] * 3600 + v[1] * 60 + v[2] + v[3] / nf(); t = Date.now(); }, 'gen'); } } },
    eub: { say: ['Set the user bits', 'Eight characters, 0 to 9 and A to F. Press to go to the next one.'], p: 11, d: d => { const h = '0123456789ABCDEF'; cur.v[cur.f] = h[(h.indexOf(cur.v[cur.f]) + d + 16) % 16]; cur.seen = 1; }, s: () => { cur.seen = 0; if (++cur.f > 7) { const v = cur.v.join(''); ask('', ubs(v), () => S.ub = v, 'gen'); } } },
    info: { say: ['Information', 'Serial number, versions and network address of your own unit. The version numbers here are those in the manual.'], p: 17, s: () => home() },
    sent: { say: ['Sending', 'How many other units took over the time code and the user bits. This example has one, as in the manual.'], p: 19, s: () => go('main') },
    no: { say: ['No sync in TX and RX', 'In these modes the unit gives no sync signal.'], p: 21, s: () => home() }
  };
  const mark = () => S.jam == 'AUTO' ? 'A' : S.jam == 'Off' ? 'L' : 'M', status = () => ({ tc: tc(), mark: mark(), off: S.off ? offs() : '', fps: parseInt(S.fps) + S.fps.slice(-1), warn: clash(), l2: S.sync, r2: S.lna == 'on' && S.acn != 'OFF' ? 'LNA' : '' });
  const view = () => {
    const c = cur, f = FREE[c.n];
    if (c.n == 'main') return { ...status(), l3: S.acn == 'OFF' ? [[S.usb, 0]] : [['ACN', 0], ['', 0], [S.usb, 0]], r3: S.acn == 'OFF' ? '' : { JAM: 'Jam', 'C-JAM': 'C' }[S.acn] ? `${{ JAM: 'Jam', 'C-JAM': 'C' }[S.acn]}  ${S.ch}` : `${S.acn}  ${S.ch}`, ant: S.acn != 'OFF' && S.ant == 'ext' };
    if (c.n == 'off') return { ...status(), off: '', l3: [['Offset: ' + offs(), 0]] };
    if (c.n == 'edit') return { tc: tc(), low: c.v.map((v, i) => i == c.f && !c.seen ? '--' : p2(v)).join(':') };
    if (c.n == 'eub') return { ...status(), l2: ubs(S.ub), l3: [[ubs(c.v.map((v, i) => i == c.f && !c.seen ? '-' : v).join('')), 0]] };
    if (c.n == 'info') return { l0: 'SERIAL NR.:  –', l1: 'VERSION FW:  3.08.0028', l2: 'VERSION FPGA: 2', l3: [['MAC:  –', 0]] };
    if (c.n == 'sent') return { l0: tc(), l1: 'syncing...', l2: 'TC 1 (1 ok, 0 failed)', l3: [['UB 1 (1 ok, 0 failed)', 0]], fps: status().fps };
    if (c.n == 'no') return { ...status(), l2: 'OFF', l3: [['not allowed in TX/RX mode', 0]] };
    const m = M[c.n](c), o = m.bare ? {} : status(), l = m.pre ? [[m.pre, 0]] : [];
    if (/^(ub|jamub)$/.test(c.n)) o.l2 = ubs(S.ub);
    if (ONE[c.n]) l.push([m.list[c.i], !/^(fps|chnl|pwr)$/.test(c.n)]); else m.list.forEach((v, i) => l.push([v, i == c.i && !m.flat]));
    if (c.n == 'display') l.push(['AutoOff:' + S.auto, 0]); if (c.n == 'audio') l.push(['48000', 0]); if (c.n == 'ppf') l.push(['HIGH', 0]);
    return { ...o, ...(m.l0 != null ? { l0: m.l0 } : {}), ...(m.l1 != null ? { l1: m.l1 } : {}), ...(m.l2 != null ? { l2: m.l2 } : {}), l3: l };
  };
  let last = '';
  function draw(tick) { if (cur.i == 0 && !cur.set && M[cur.n]) { cur.i = M[cur.n](cur).on; cur.set = 1; } const o = view(); OLED(cx, cv.width, cv.height, o); if (!tick || Math.floor(Date.now() / 1000) != draw.s) { draw.s = Math.floor(Date.now() / 1000); parent.postMessage({ sim: { h: document.documentElement.offsetHeight + 4, state: { oled: o } } }, '*'); } if (!tick) { const f = FREE[cur.n] || M[cur.n](cur); const h = `<b>${f.say[0]}</b><p>${f.say[1]}</p><p class="c">Manual V3.11, p. ${f.p}</p>`; if (h != last) $('#say').innerHTML = last = h; } }
  const act = a => { const f = FREE[cur.n]; if (a == 's') { if (f) f.s(); else { const m = M[cur.n](cur); m.pick(m.list[cur.i]); } } else { const d = a == 'l' ? -1 : 1; if (f) f.d?.(d); else { const n = M[cur.n](cur).list.length; cur.i = (cur.i + d + n) % n; } } draw(); };
  let hold; const stop = () => { clearTimeout(hold); clearInterval(hold); };
  document.querySelectorAll('#b button').forEach(b => { b.onclick = () => act(b.dataset.a); b.onpointerdown = () => { if (b.dataset.a != 's') hold = setTimeout(() => hold = setInterval(() => act(b.dataset.a), 90), 500); }; b.onpointerup = b.onpointerleave = b.onpointercancel = stop; });
  addEventListener('keydown', e => { const a = { ArrowLeft: 'l', ArrowRight: 'r' }[e.key]; if (a) { e.preventDefault(); act(a); } });
  addEventListener('message', e => { const g = e.data?.guide; if (!g) return; if (g.act) act(g.act); if (g.go) { if (g.go == 'edit') go('edit', { f: 0, v: tc().split(':').map(Number) }); else if (g.go == 'eub') go('eub', { f: 0, v: [...S.ub] }); else if (g.go == 'vrate') go('vrate', { ty: '1080I' }); else if (g.go == 'arate') go('arate', { ty: 'Wordclock' }); else if (FREE[g.go] || M[g.go]) go(g.go); } });
  addEventListener('resize', () => draw()); setInterval(() => draw(1), 80); document.fonts?.ready.then(() => draw()); draw(); window.__acl = { S, M, FREE, go, act, get cur() { return cur; }, view };
})();
