/* Touch screen pages of the Si Impact where they differ from the Si Expression. Changes the tables of ../soundcraft-si-expression/display.js.
   Values are those of the pictures in the Si Impact manual (pages in PICS, content.js), the brochure (equaliser graph) and the guide of software 2.1. */
{
  const T = SI.tables, OnOff = ['Off', 'On'], PAN = [['- Pan Mode', 'LCR', ['LCR', 'LR']], ['- LCR Pan Width', '0%']];
  SI.menu.find(m => m[0] == 'INPUTS')[0] = 'INPUTS\n& VCA'; SI.menu.find(m => m[0] == 'EQ')[4] = 'eq/graph';
  T['fader/setup'][2].push(['Assign VCA', 'Unassigned']);
  T['ch/in'][2] = ['General', ['- Input Name', 'CH 01'], ['- Isolate', 'Disabled', ['Disabled', 'Enabled']], ['- Type', 'Mono', ['Mono', 'Linked']], ...PAN, ['- DirectOut Pre/Post', 'Unused', 0, 1], 'Patching', ['- Input Patch', 'MIC 01', 0, 0, 'patch/mic'], ['- DirectOut Patch', 'Unused']];
  T['ch/mix'][2] = ['General', ['- Mix Name', 'MIX 10'], ['- Isolate', 'Disabled', ['Disabled', 'Enabled']], ['- Mix Width', 'Stereo', ['Stereo', 'Mono']], ...PAN, 'Bus Sends', ['-Set Mix Sends Pre/Post', 'Click To Select'], ['Pre Fader Source', 'Post EQ', ['Post EQ', 'Pre Dynamics']], 'Patching'];
  T['cue/edit'][2] = [['Cue Name', 'Snapshot 1'], 'HiQnet Transmit', ['- Venue Recall', 'Off', OnOff], ['- Venue Number', '1']]; T['cue/edit'][4] = -1;
  T['sys/prefs'][2] = [['LED Brightness', '100%'], ['Button Brightness', '100%'], ['FaderGlow Brightness', '100%'], ['Screen Brightness', '100%'], ['Channel LCD Brightness', '60%'], ['Channel LCD Contrast', '37'], ['D.O.G.S.', 'Off', OnOff], ['Auto Bus Master Select', 'On', ['On', 'Off']]];
  T['show/new'] = ['EDIT SHOW', 0, [['Show Name', 'Default Show'], ['ISO protects on show load', 'Enabled', ['Enabled', 'Disabled']], 'Input Recall Isolate', ['- Mic Gain', ''], ['- Phase/Delay/48V/Name', ''], ['- Filters', ''], ['- EQ', ''], ['- Compressor', '']], [['NEW\nSHOW', 14], ['LOAD', 104], ['SAVE\nAS', 196], ['RESET\nCONFIG', 388]], 1, '#fff9a0'];
  SI.pages['show/new'] = SI.pages['show/edit'];

  const { box, txt, title, btn, metal, ctx, state, hit } = SI.ui;
  SI.pages['cue/list'] = () => {
    const g = ctx(), cur = state()['cue.row'] ?? 0;
    metal(0, SI.H); title('CUE LIST - "Cue 1" active', '#ff9a3c'); box(1, 30, 464, 168, '#000');
    [['001', 'Show Default', 1], ['002', 'Emergency', 1], ['003', 'Cue 1', 0], ['004', 'Cue 2', 0], ['005', 'Cue 3', 0]].forEach(([n, a, on], i) => {
      const y = 30 + i * 28, c = i == 2 ? '#1fae3a' : '#fff'; if (i == cur) box(1, y, 436, 27, '#8c8c8c'); txt(n, 5, y + 14, 19, c, 'left', 1); txt(a, 54, y + 14, 18, c);
      box(438, y + 1, 26, 26, on ? '#f0861e' : '#0a0a0a'); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(451, y + 14, 7.5, .95, 6.6); g.moveTo(451, y + 14); g.lineTo(459.5, y + 22); g.stroke();
      box(1, y + 27, 464, 1, '#bbb'); hit({ x: 1, y, w: 464, h: 28, act: { k: 'cue.row', v: i } });
    });
    for (const x of [49, 437]) box(x, 30, 1, 168, '#bbb'); box(467, 30, 17, 168, '#c4c4c8'); g.fillStyle = '#111'; g.beginPath(); g.moveTo(475.5, 33); g.lineTo(481, 38); g.lineTo(470, 38); g.moveTo(475.5, 195); g.lineTo(481, 190); g.lineTo(470, 190); g.fill();
    [['UPDATE', 11], ['EDIT\nCUE', 105, 'cue/edit'], ['MOVE ^', 200], ['MOVE v', 295], ['DELETE', 389]].forEach(([s, x, o]) => btn(s, x, 214, 85, 50, '#f0ee9a', o && { open: o }, 1, 13));
  };
  /* equaliser graph of the brochure picture: 24 Hz to 20 kHz, 18 dB up and down */
  SI.pages['eq/graph'] = () => {
    const g = ctx(), X = f => 28 + 153 * Math.log10(f / 22), Y = v => 149 - 6.05 * v, L = 28, R = 482, A = 32, B = 263;
    metal(0, SI.H); title('KICK', '#c02a4a'); box(0, 28, SI.W, 257, '#33456e'); box(L, A, R - L, B - A, '#10131f');
    g.lineWidth = 1; for (let d = 10; d < 1e5; d *= 10) for (let i = 1; i < 10; i++) { const x = X(d * i); if (x > L && x < R) box(x, A, i == 1 ? 1.6 : 1, B - A, i == 1 ? '#5a6296' : '#2c3354'); }
    for (const v of [15, 10, 5, 0, -5, -10, -15]) { box(L, Y(v) - .5, R - L, 1, v ? '#2c3354' : '#6a5a9a'); txt(Math.abs(v), 25, Y(v), 10, '#c4cee6', 'right'); }
    for (const [f, n] of [[40, '40Hz'], [100, '100Hz'], [400, '400Hz'], [1000, '1kHz'], [4000, '4kHz'], [10000, '10kHz']]) txt(n, X(f), 274, 10, '#c4cee6', 'center');
    const low = f => 6 / (1 + (f / 62) ** 3.2), cut = f => -12.5 / (1 + (f / 33) ** 5), bell = (f, c, v, w) => v / (1 + (Math.log10(f / c) / w) ** 2 * 1), mid = f => bell(f, 620, -4.8, .09) * Math.exp(-((Math.log10(f / 620) / .3) ** 2)) + bell(f, 2200, 2.9, .07) * Math.exp(-((Math.log10(f / 2200) / .16) ** 2));
    const line = (fn, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let x = L; x <= R; x += 1.5) { const f = 22 * 10 ** ((x - 28) / 153); g[x == L ? 'moveTo' : 'lineTo'](x, Y(fn(f))); } g.stroke(); };
    line(low, '#6f6796', 1); line(cut, '#6f6796', 1); line(f => low(f) + cut(f) + mid(f), '#f2f4ff', 2);
  };
  /* main menu of software 2.1. The gray buttons do not work for the channel that is selected in that picture. */
  SI.pages['menu/new'] = () => {
    const g = ctx(); metal(0, SI.H); title('MAIN MENU', '#8a8a8a'); for (const [x, w] of [[7, 96], [106, 186], [296, 186]]) box(x, 66, w, 219, 'rgba(0,0,0,.2)');
    for (const x of [79, 270, 456]) { g.fillStyle = '#6c6e70'; g.beginPath(); g.arc(x, 66, 25, Math.PI, 0); g.fill(); }
    g.strokeStyle = '#d8dadb'; g.lineWidth = 2; g.strokeRect(70, 49, 18, 19); g.lineWidth = 5; g.beginPath(); g.arc(266, 57, 6, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(281, 62, 4, 0, 7); g.stroke();
    for (const [s, x, y, c, o, off] of [['SHOW', 12, 76, '#fff9a0', 'show/new'], ['COPY\nPASTE', 12, 141, '#ffe600', 'copy/channel'], ['SECURITY', 12, 205, 0, 0, 1], ['SYSTEM', 110, 76, '#f01c1c', 'sys/system'], ['PREFS', 110, 141, '#1a1aa8', 'sys/prefs'], ['FADER\nSETUP', 201, 76, '#9a1c1c', 'fader/setup'], ['HIQNET', 201, 141, '#f08a2a'], ['OSC', 299, 76, '#c22ac8', 'osc/setup'], ['INPUTS\n& VCA', 390, 76, '#16c816', 'ch/in'], ['MONITOR\n/SOLO', 299, 141, '#6a1a7a', 'mon/setup'], ['OUTPUTS', 390, 141, 0, 0, 1], ['INSERT', 299, 205, '#5ab0f0'], ['EQ', 390, 205, '#e01010', 'eq/graph']]) { g.globalAlpha = off ? .45 : 1; btn(s, x, y, 85, 56, c, o && { open: o }, !off, s.length > 7 ? 14 : 16); g.globalAlpha = 1; }
  };
}
