/* Touch screen pages of the Si Compact, redrawn from the pictures in its user guide V2 (pages in PICS, content.js).
   Builds on ../soundcraft-si-expression/display.js: replaces its tables and pages. */
{
  const T = SI.tables, P = SI.pages, { box, txt, title, btn, metal, focus, mod, kn, fader, lex, xlr, table, ctx, state, hit } = SI.ui, OnOff = ['Off', 'On'], AMB = '#ff8a1e', RD = '#e01818', LY = '#fff9a0', ISO = ['', 'Isolate'];
  for (const id of Object.keys(P)) if (id != 'menu/main') delete P[id]; for (const id of Object.keys(T)) delete T[id];
  const to = { SHOW: 'show/edit', 'COPY\nPASTE': 'copy/channel', SECURITY: 'sec/home', SYSTEM: 'sys/system', PREFS: 0, 'FADER\nSETUP': 'fader/setup', INSERT: 'ins/patch', SOLO: 'solo/setup', OSC: 'osc/setup', MONITOR: 'mon/setup', INPUTS: 'ch/in', OUTPUTS: 'ch/bus' };
  for (const m of SI.menu) m[4] = to[m[0]] || undefined;

  const show = [['Show Name', 'VERSION 2 DEMO'], 'Input Recall Isolate', ...['Mic Gain', 'Phase/Delay/48V', 'Filters', 'EQ', 'Compressor', 'Gate'].map(n => ['- ' + n, '', ISO])], RESET = [['RESET\nCHANNELS', 5, 'sys/reset'], ['RESET\nBUSES', 102], ['RESET\nPATCHING', 199], ['RESET\nALL', 294], ['EVENT\nLOG', 390]];
  Object.assign(T, {
    'show/edit': ['EDIT SHOW', 0, show, [['NEW\nSHOW', 8, 'show/new'], ['LOAD', 104, 'show/load'], ['SAVE\nAS', 200, 'show/name'], ['RESET\nCONFIG', 392, 'show/config']], 0, LY],
    'sys/system': ['SYSTEM', RD, [['Console Name', 'My Console'], 'System', ['- Console type', 'Si Compact 24'], ['- Software version', '0.9 Build 0043'], ['- Date', '07/12/2011'], ['- Time', '11:55:09'], 'Clocking', ['- Wordclock', 'INTernal', ['INTernal', 'EXTernal']]], RESET, 0, RD],
    'sys/network': ['SYSTEM', RD, ['Network', ['- MAC Address', 'FF:FF:FF:FF:FF:FF'], ['- IP Address Resolution', 'Manual', ['Manual', 'DHCP']], ['- IP Address (requires reboot)', '192.168.0.201'], ['- Subnet Mask', '255.255.255.0'], 'HiQnet', ['- HiQnet', 'Enabled', ['Enabled', 'Disabled']], ['- HiQnet Address', '65535']], RESET, -1, RD],
    'sec/home': ['SECURITY HOME', 0, [['User Select', 'Administrator'], ['Administrator', 'Administrator'], ['NEW USER NAME1', 'House'], ['NEW USER NAME2', 'Guest']], [['ADD\nUSER', 5], ['EDIT\nUSER', 101], ['DELETE\nUSER', 198], ['PROFILES', 294, 'sec/profile'], ['LOCK', 390]], 1, LY],
    'sec/profile': ['SECURITY (Edit Profile)', 0, [['Profile', 'Guest'], ...['Input Processing', 'Bus Sends'].map(n => [n, 'Unlocked', ['Unlocked', 'Locked']]), ...['Bus Processing', 'Matrix Sends', 'Matrix Processing', 'Main Output Processing', 'Main Output Matrix Sends'].map(n => [n, 'Locked', ['Locked', 'Unlocked']])], [['DELETE\nPROFILE', 5], ['NEW\nPROFILE', 101], ['CANCEL', 292, 'sec/home'], ['SAVE', 388]], 0, LY],
    'fader/setup': ['FADER SETUP', RD, [['Fader Bank', 'IN A'], ['Slot Number', '01'], ['Current Assignment', 'KICK'], ['Assign Inputs 1-32', 'KICK'], ['Assign Stereo Inputs', 'Unassigned'], ['Assign Buses', 'Unassigned'], ['Assign MTX', 'Unassigned']], [['INSERT\n<<', 5], ['SHIFT\n<<', 104], ['SHIFT\n>>', 201], ['INSERT\n>>', 298], ['RESET\nLAYER', 395]], 3],
    'osc/setup': ['OSCILLATOR', 0, [['Route to bus', 'Off', OnOff], ['Route to all buses', 'Off', OnOff], ['Level', '0.0 dB'], ['Frequency', '1.0 kHz'], ['Type', 'Sine', ['Sine', 'Pink']], ['Oscillator Out Patch', 'Unused']], [], 0],
    'mon/setup': ['MONITORS', 0, [['L/R Monitor Speakers', 'On', ['On', 'Off']], ['Mono check', 'Off', OnOff], ['Delay', 'Off', OnOff], ['Delay time', '0 smp'], ['Monitor L/R Out Patch', 'Unused']], [], 0],
    'ch/in': ['INPUT 01 SETUP', 0, [['Input Name', 'CH01'], ['Type', 'Mono', ['Mono', 'Linked']], ['DirectOut Pre/Post', 'Unused', 0, 1], ['Input Patch', 'MIC01', 0, 0, 'patch/in'], ['DirectOut Patch', 'Unused', 0, 0, 'patch/dir']], [], 0],
    'ch/bus': ['BUS 01 SETUP', 0, [['Bus Name', 'BS01'], ['Bus Width', 'Mono', ['Mono', 'Stereo']], ['Bus Pre/Post', 'Pre-fader', ['Pre-fader', 'Post-fader']], ['Pre Fader Source', 'Post EQ', ['Post EQ', 'Pre EQ']], ['Patch 01', 'O/P01', 0, 0, 'patch/out'], ['Patch 02', 'Unused', 0, 0, 'patch/out']], [], 0],
    'cue/edit': ['EDIT CUE', 0, [['Cue Name', 'Unnamed Snapshot 1'], 'MIDI Transmit', ['- Program Change', 'Off', OnOff], ['- Program Number', '1'], ['- Channel', '1'], 'MIDI Receive', ['- Program Change', 'Off', OnOff], ['- Program Number', '1'], ['- Channel', 'Omni'], 'HiQnet Transmit'], [], 0],
    'solo/setup': ['SOLO', 0, [['Solo In Place', 'On', ['On', 'Off']], ['Highlight Level', '-20.0 dB', 0, 1], ['Blend Level', '-∞ dB', 0, 1], ['Input Priority', 'On', ['On', 'Off'], 1], ['Solo Trim', '0.0 dB', 0, 1]], [], 0],
  });
  for (const id in T) P[id] = table;

  const gray = l => { for (const [s, x] of l) btn(s, x, 236, 86, 44, RD, null, 0, 12.5); };
  P['fader/setup'] = () => { table(); ['Fader Bank', 'Slot Number', 'Current Assignment'].forEach((n, i) => { const g = ctx(), y = 26 + i * 20; if (state()['fader/setup.row'] != i) { box(2, y + 1, 238, 18, '#000'); txt(n, 5, y + 11, 17, '#f4f04a'); } }); gray([['INSERT\n<<', 5], ['SHIFT\n<<', 104], ['SHIFT\n>>', 201]]); };
  P['sec/home'] = () => { table(); gray([['DELETE\nUSER', 198]]); };
  P['sec/profile'] = () => { table(); gray([['SAVE', 388]]); };
  /* While solo in place is on, the other lines are gray. */
  P['solo/setup'] = () => { const sip = !(state()['solo/setup.v0'] ?? 0); T['solo/setup'][2].forEach((r, i) => { if (i) r[3] = sip ? 1 : 0; }); table(); if (sip) { box(380, 4, 40, 18, '#f01c1c'); txt('SIP', 400, 14, 14, '#fff', 'center', 1); } };
  P['focus/comp'] = () => { focus('Kick Drum', 'COMP', '#1d6a24', [['52.0', 'ms', 'ATTACK', 9], ['80.0', 'ms', 'RELEASE', 6], ['0', 'dB', 'GAIN', 0], ['-15', 'dBfs', 'THRESH', 11], ['3.6', '', 'RATIO', 7], [null]], ['-15', 'dBfs', 'THRESH', 11]); title('"Unnamed Snapshot 5" active', '#e8e000'); };

  /* questions over a page */
  const ask = (back, name, head, lines) => () => { const keep = state()['x']; T['x'] = T[back]; const t = T[back]; metal(0, SI.H); title(t[0], 0); box(1, 26, 465, 201, '#000'); t[3].forEach(([s, x]) => btn(s, x, 236, 86, 44, t[1] || t[5], null, 1, 12.5)); delete T['x']; box(40, 34, 385, 204, '#4c4d50'); box(40, 34, 385, 26, '#66686b'); txt(head, 46, 48, 19, '#fff'); box(40, 59, 385, 2, RD); lines.forEach((l, i) => txt(l, 54, 80 + i * 20, 17, '#d6d6d8')); btn('YES', 114, 158, 82, 56, RD, { open: back }); btn('NO', 284, 158, 82, 56, RD, { open: back }); };
  P['show/new'] = ask('show/edit', '', 'CONFIRM NEW SHOW...', ['This will destroy your existing show and all its', 'cues.', 'Are you sure you wish to continue?']);
  P['show/load'] = ask('show/edit', '', 'LOAD SHOW...', ['This will overwrite all cues and recall filter', 'settings from the current show.', 'Are you sure you wish to continue?']);
  P['show/config'] = ask('show/edit', '', 'RESET IO CONFIG...', ['This will overwrite all IO configuration with', 'currently discovered.', 'Are you sure you wish to continue?']);
  P['sys/reset'] = ask('sys/system', '', 'CONFIRM CHANNELS RESET...', ['This action will reset parameters for all', 'channels.', 'Are you sure you wish to continue?']);

  /* keyboard for names: works */
  P['show/name'] = () => {
    metal(0, SI.H); title('ENTER NAME', LY); const g = ctx(), v = state()['kb.text'] ?? 'VERSION 2 DEMO', set = t => ({ k: 'kb.text', v: t.slice(0, 26) });
    box(4, 36, 376, 38, '#e8e8e8'); box(7, 39, 370, 32, '#000'); txt(v, 12, 56, 20);
    const key = (s, x, y, w, act) => { const q = g.createLinearGradient(0, y, 0, y + 44); q.addColorStop(0, '#c9cacc'); q.addColorStop(1, '#6e7072'); g.fillStyle = q; g.beginPath(); g.roundRect(x, y, w, 44, 4); g.fill(); box(x + 4, y + 4, w - 8, 36, '#2a2b2d'); txt(s, x + w / 2, y + 23, 20, '#fff', 'center'); if (act) hit({ x, y, w, h: 44, act }); };
    key('←', 388, 33, 92, set(v.slice(0, -1)));
    [['QWERTYUIOP', 5], ['ASDFGHJKL', 22], ['ZXCVBNM', 72]].forEach(([r, x0], j) => [...r].forEach((c, i) => key(c, x0 + i * 47.8, 84 + j * 49, 45, set(v + c))));
    key('CAPS', 28, 233, 100); key('', 134, 233, 220, set(v + ' ')); key('123', 360, 233, 90);
  };

  /* insert points: three columns, with the open choice list of the picture */
  P['ins/patch'] = () => {
    metal(0, SI.H); title('INSERT PATCHING', '#5ad0e0'); const g = ctx(), n = 10, h = 21, cur = state()['ins.v'] ?? 0; box(1, 26, 465, n * h, '#000'); g.fillStyle = '#d8d8d8'; for (let i = 0; i <= n; i++) g.fillRect(1, 26 + i * h, 465, 1); for (const x of [120, 238]) g.fillRect(x, 26, 1, n * h);
    [['Insert 1', 'Pre-EQ', 'Kick Drum'], ['Insert 2', 'Post-EQ', 'Lucy'], ['Insert 3', '', ''], ['Insert 4', '', '']].forEach((r, i) => { const y = 26 + i * h; if (i == 2) box(1, y + 1, 119, h - 1, '#8c8c8c'); r.forEach((a, j) => txt(a, [5, 126, 244][j], y + 12, 17)); });
    box(120, 26 + 2 * h, 346, 63, '#3a3b3d'); [['Unassigned', ''], ['Pre-EQ', 'L & R'], ['Post-EQ', 'L & R']].forEach((r, i) => { const y = 26 + (2 + i) * h; if (i == (state()['ins.v'] ?? 1)) box(121, y + 1, 345, h - 1, '#f4f4f4'); const c = i == (state()['ins.v'] ?? 1) ? '#111' : '#d0d0d0'; txt(r[0], 126, y + 12, 17, c); txt(r[1], 244, y + 12, 17, c); hit({ x: 120, y, w: 346, h, act: { k: 'ins.v', v: i } }); });
    box(467, 26, 17, n * h + 1, '#c4c4c8');
  };

  /* patching: orange tick is this channel, gray ticks are in use */
  const patch = (head, name, first, cur, used, prev, next, key, male) => () => {
    metal(0, SI.H); title(head, AMB); const g = ctx(); box(0, 28, SI.W, 165, '#000');
    for (const [s, x, on] of [['<', 20, prev], ['>', 422, next]]) { g.fillStyle = on ? '#bfc1c4' : '#77797b'; g.beginPath(); g.roundRect(x, 36, 42, 42, 3); g.fill(); box(x + 5, 41, 32, 32, on ? '#1c1d1f' : '#5c5e60'); txt(s, x + 21, 58, 22, on ? '#fff' : '#aaa', 'center', 1); } txt(name, 242, 57, 21, '#fff', 'center');
    const v = state()[key] ?? cur;
    for (let i = 0; i < 8; i++) { const x = 37 + i * 51.8; g.strokeStyle = AMB; g.lineWidth = 2.5; g.fillStyle = '#a9abae'; g.beginPath(); g.roundRect(x, 121, 45, 45, 6); g.fill(); g.stroke(); box(x + 5, 126, 35, 35, '#0c0c0d'); xlr(x + 22.5, 143.5);
      if (i == v || used[i]) { g.strokeStyle = i == v ? '#f07a1e' : '#b9bbbe'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(x + 27, 151); g.lineTo(x + 32, 158); g.lineTo(x + 43, 144); g.stroke(); } txt(first + i, x + 22, 178, 15, '#fff', 'center', 1); hit({ x, y: 121, w: 45, h: 62, act: { k: key, v: i } }); }
    btn('AUTO\nCOMPLETE', 390, 212, 90, 62, AMB, null, 1, 13);
  };
  const ALL = [1, 1, 1, 1, 1, 1, 1, 1];
  P['patch/in'] = patch('INPUT PATCH TO Bass DI (CH01)', 'MIC', 1, 0, [], 0, 1, 'patch.in');
  P['patch/dir'] = patch('DIR. OUT PATCH FROM Bass DI (CH01)', 'O/P', 1, 0, ALL, 0, 1, 'patch.dir');
  P['patch/out'] = patch('OUTPUT PATCH 1 FROM Lead Vocal (BS 09)', 'O/P', 9, 0, [0, 0, 1, 1, 1, 1, 1, 1], 1, 1, 'patch.out');

  /* copy and paste */
  const paste = () => btn('PASTE\nhold', 8, 220, 90, 60, '#ffe600', null, 1, 17);
  P['copy/channel'] = () => {
    metal(0, SI.H); title('COPY LEAD VOCAL (BS01)', '#d8d000'); box(4, 30, 477, 184, '#050505'); const S = state(), g = ctx();
    if (S['copy.2'] == null) S['copy.2'] = 1;
    [['CHAN', 6, 32, '#8a8a8a'], ['IN', 40, 34, '#4a8ac8'], ['GATE', 76, 62, '#1f9a2c'], ['COMP', 140, 34, '#1f9a2c'], ['EQUALISER', 176, 100, '#a81c3a'], ['OUT', 278, 32, '#a39a22']].forEach(([n, x, w, c], i) => mod(n, x, w, c, 'copy.' + i));
    for (const [i, n, y, c] of [[6, 'MATRIX SENDS', 34, '#d86a1e'], [7, 'GEQ', 124, '#a81c4a']]) { const on = !(S['copy.' + i] ?? 0); g.fillStyle = on ? c : '#4a4a4a'; g.beginPath(); g.roundRect(314, y, 164, 86, 4); g.fill(); box(316, y + 13, 160, 71, '#141414'); txt(n, 396, y + 7, 8.4, '#fff', 'center', 1); (i == 6 ? [.35, .6, .2, .45, .7, .3] : [.5, .3, .62, .4, .55, .25]).forEach((v, j) => fader(330 + j * 26.5, y + 20, 56, v)); hit({ x: 314, y, w: 164, h: 86, act: { k: 'copy.' + i, v: on ? 1 : 0 } }); }
    for (const [xs, ys] of [[[57], [150, 178]], [[91, 122], [66, 94, 122, 150]], [[157], [66, 94, 122, 150]], [[192, 222], [66, 94, 122, 150]], [[256], [94, 122]], [[294], [94, 122]]]) for (const x of xs) for (const y of ys) kn(x, y, x == 91 || x == 122 ? '#555' : '#e8762a');
    fader(22, 96, 90, .5); paste();
  };
  P['copy/mix'] = () => { metal(0, SI.H); title('COPY LEAD VOCAL CONTRIB. (BS01)', '#d8d000'); const g = ctx(); g.fillStyle = '#9a9620'; g.beginPath(); g.roundRect(8, 34, 469, 176, 4); g.fill(); box(10, 48, 465, 160, '#101010'); txt('BUS SENDS', 242, 41, 9, '#fff', 'center', 1); [.72, .7, .56, .56, .44, .4, .74, .3, .5, .84, .86, .4, .86, .84, .86, .86].forEach((v, i) => { fader(27 + i * 28.6, 60, 122, v); txt(i + 1, 27 + i * 28.6, 200, 8, '#ccc', 'center'); }); paste(); };
  P['copy/fx'] = () => { metal(0, SI.H); title('COPY Lexicon 01', '#d8d000'); const v = state()['fx.sel'] ?? 0; [['FX ONE', 8, 34], ['FX TWO', 246, 34], ['FX THREE', 8, 124], ['FX FOUR', 246, 124]].forEach(([n, x, y], i) => { lex(n, '1. Small Hall', x, y, i == v); hit({ x, y, w: 226, h: 84, act: { k: 'fx.sel', v: i } }); }); paste(); };

  /* cue list: the manual shows only the top of the page */
  P['cue/list'] = () => {
    const g = ctx(), cur = state()['cue.row'] ?? 1; metal(0, SI.H); title('CUE LIST - "Opening - BGM" active', 0); box(1, 28, 465, 112, '#000');
    ['Opening - BGM', 'Support band', 'Main band', 'Closing BGM'].forEach((a, i) => { const y = 28 + i * 28; if (i == cur) box(1, y, 412, 27, '#8c8c8c'); txt('00' + (i + 1), 5, y + 14, 19, '#fff', 'left', 1); txt(a, 50, y + 14, 18);
      for (const [x, on, c] of [[414, i == 0, '#2a86d8'], [440, i == 1, '#f0861e']]) { box(x, y + 1, 25, 26, on ? c : '#0a0a0a'); g.strokeStyle = g.fillStyle = on ? '#fff' : '#777'; g.lineWidth = 1.4; g.beginPath(); g.arc(x + 12.5, y + 14, 8, 0, 7); g.stroke(); if (x < 430) for (const t of [0, .8, 1.57, 2.35, 3.14]) { g.beginPath(); g.arc(x + 12.5 - Math.cos(t) * 5, y + 15 + Math.sin(t) * 5, 1.1, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(x + 13, y + 15); g.lineTo(x + 21, y + 22); g.stroke(); } }
      box(1, y + 27, 465, 1, '#bbb'); hit({ x: 1, y, w: 465, h: 28, act: { k: 'cue.row', v: i } }); });
    box(47, 28, 1, 112, '#bbb'); box(0, 141, SI.W, 144, '#3a3b3e'); txt('The manual shows only this top part of the page.', 242, 212, 16, '#c8c9cc', 'center');
  };
  P['fx/setup'] = () => {
    box(0, 0, SI.W, SI.H, '#000'); title('LEXICON', '#2222d0'); const g = ctx(), cur = state()['fx.row'] ?? 0, pg = state()['fx.page'] ?? 0;
    ['One', 'Two', 'Three', 'Four'].forEach((n, i) => { const y = 28 + i * 21; if (i == cur) box(0, y, 466, 21, '#8a8a8a'); txt('Processor ' + n + ' Effect', 5, y + 11, 17); txt('1. Small Hall', 252, y + 11, 17); hit({ x: 0, y, w: 466, h: 21, act: { k: 'fx.row', v: i } }); }); g.fillStyle = '#c8c8c8'; for (let i = 1; i < 8; i++) g.fillRect(0, 28 + i * 21, 466, 1); g.fillRect(246, 28, 1, 147); box(467, 28, 17, 147, '#c4c4c8');
    ['PAGE 1', 'PAGE 2', 'PAGE 3'].forEach((n, i) => { g.strokeStyle = '#4a5af0'; g.lineWidth = 2.5; g.beginPath(); g.roundRect(6 + i * 88, 180, 82, 34, 8); g.stroke(); txt(n, 47 + i * 88, 196, 15, '#fff', 'center'); }); box(0, 208, SI.W, 77, '#000'); box(0, 208, SI.W, 1.5, '#ddd');
    [['Pre Dly', '20.0 ms'], ['Mid Rt', '806.0 ms'], ['ER Level', '0'], ['Size', '12']].forEach(([a, b], i) => { const x = 62 + i * 120; txt(a, x, 230, 17, '#fff', 'center', 1); txt(b, x, 258, 16, '#1ed83a', 'center', 1); if (i) box(x - 60, 218, 1.5, 58, '#ddd'); });
  };
}
