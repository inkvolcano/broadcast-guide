/* Touch screen pages of the Si Performer where they differ from the Si Expression. Changes the tables of ../soundcraft-si-expression/display.js.
   Values are those of the pictures in the Si Performer manual (pages in PICS, content.js). */
{
  const T = SI.tables, OnOff = ['Off', 'On'], PAN = [['- Pan Mode', 'LCR', ['LCR', 'LR']], ['- LCR Pan Width', '0%']];
  for (const [a, b] of [['INPUTS', 'INPUTS\n& VCA'], ['OUTPUTS', 'OUTPUTS\n& DMX']]) SI.menu.find(m => m[0] == a)[0] = b;
  T['fader/setup'][2].push(['Assign VCA', 'Unassigned'], ['Assign DMX', 'Unassigned']);
  T['ch/in'][2] = ['General', ['- Input Name', 'CH 01'], ['- Isolate', 'Disabled'], ['- Type', 'Mono', ['Mono', 'Linked']], ...PAN, ['- DirectOut Pre/Post', 'Unused', 0, 1], 'Patching', ['- Input Patch', 'MIC 01', 0, 0, 'patch/mic'], ['- DirectOut Patch', 'Unused']];
  T['ch/mix'][2] = ['General', ['- Mix Name', 'MIX 10'], ['- Isolate', 'Disabled'], ['- Mix Width', 'Stereo', ['Stereo', 'Mono']], ...PAN, 'Bus Sends', ['-Set Mix Sends Pre/Post', 'Click To Select'], ['Pre Fader Source', 'Post EQ', ['Post EQ', 'Pre Dynamics']], 'Patching'];
  T['show/edit'][2] = [['Show Name', ''], 'DMX Recall Isolate', ['- Mic Gain', ''], ['- Slaves', ''], 'Input Recall Isolate', ['- Mic Gain', ''], ['- Phase/Delay/48V/Name', 'Isolate'], ['- Filters', '']];
  T['cue/edit'][2] = [['Cue Name', 'Snapshot 1'], ['Cue Type', 'Audio & DMX', ['Audio & DMX', 'Audio Only', 'DMX Only']], 'DMX', ['- Fade Time', 'Off'], 'MIDI Transmit', ['- Program Change', 'Off', OnOff], ['- Program Number', '1'], ['- Channel', '1'], 'MIDI Receive', ['- Program Change', 'Off', OnOff]];
  T['cue/edit'][4] = 5;
  T['sys/prefs'][2] = [['LED Brightness', '100%'], ['Button Brightness', '100%'], ['FaderGlow Brightness', '100%'], ['Screen Brightness', '100%'], ['Channel LCD Brightness', '60%'], ['Channel LCD Contrast', '37'], ['Logo Brightness', 'Off'], ['Littlite Brightness', '100%'], ['D.O.G.S.', 'Off', OnOff]];

  const { box, txt, title, btn, metal, ctx, state, hit } = SI.ui;
  /* four signs per cue: MIDI, HiQnet, DMX, audio */
  const SIGN = [
    ['#1c3f7d', (g, x, y) => { g.beginPath(); g.arc(x, y, 8.5, 0, 7); g.stroke(); for (const t of [0, .8, 1.57, 2.35, 3.14]) { g.beginPath(); g.arc(x - Math.cos(t) * 5.4, y + 1 + Math.sin(t) * 5.4, 1, 0, 7); g.fill(); } }],
    ['#f0861e', (g, x, y) => { g.lineWidth = 2; g.beginPath(); g.arc(x, y, 7.5, .95, 6.6); g.moveTo(x, y); g.lineTo(x + 8.5, y + 8); g.stroke(); }],
    ['#cfd400', (g, x, y) => { g.beginPath(); g.arc(x, y - 1, 4.6, 0, 7); g.stroke(); g.fillRect(x - 2.4, y + 5, 4.8, 4); for (let i = 0; i < 8; i++) { const a = i * .7 - 3.95; g.beginPath(); g.moveTo(x + Math.cos(a) * 6.6, y - 1 + Math.sin(a) * 6.6); g.lineTo(x + Math.cos(a) * 9.5, y - 1 + Math.sin(a) * 9.5); g.stroke(); } }],
    ['#4fa82e', (g, x, y) => { g.beginPath(); g.moveTo(x - 8, y - 4); g.lineTo(x - 5, y - 4); g.lineTo(x, y - 9); g.lineTo(x, y + 9); g.lineTo(x - 5, y + 4); g.lineTo(x - 8, y + 4); g.fill(); for (const r of [4, 7.5]) { g.beginPath(); g.arc(x + 1, y, r, -1, 1); g.stroke(); } }],
  ];
  SI.pages['cue/list'] = () => {
    const g = ctx(), cur = state()['cue.row'] ?? 0;
    metal(0, SI.H); title('CUE LIST - "Cue 1" active', '#ff9a3c'); box(1, 30, 464, 166, '#000');
    [['001', 'Show Default', '1111'], ['002', 'Emergency', '1111'], ['003', 'Cue 1', '0011'], ['004', 'Cue 2', '1001'], ['005', 'Cue 3', '1001']].forEach(([n, a, on], i) => {
      const y = 30 + i * 28, c = i == 2 ? '#1fae3a' : '#fff'; if (i == cur) box(1, y, 352, 27, '#8c8c8c'); txt(n, 5, y + 14, 19, c, 'left', 1); txt(a, 54, y + 14, 18, c);
      SIGN.forEach(([col, draw], j) => { const x = 354 + j * 28; box(x, y + 1, 26, 26, on[j] == 1 ? col : '#0a0a0a'); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 1.2; draw(g, x + 13, y + 14); });
      box(1, y + 27, 464, 1, '#bbb'); hit({ x: 1, y, w: 464, h: 28, act: { k: 'cue.row', v: i } });
    });
    for (const x of [49, 353, 381, 409, 437]) box(x, 30, 1, 170, '#bbb'); box(467, 30, 17, 166, '#c4c4c8'); g.fillStyle = '#111'; g.beginPath(); g.moveTo(475.5, 33); g.lineTo(481, 38); g.lineTo(470, 38); g.moveTo(475.5, 193); g.lineTo(481, 188); g.lineTo(470, 188); g.fill();
    [['UPDATE', 11], ['EDIT\nCUE', 105, 'cue/edit'], ['MOVE ^', 200], ['MOVE v', 295], ['DELETE', 389]].forEach(([s, x, o]) => btn(s, x, 214, 85, 50, '#f0ee9a', o && { open: o }, 1, 13));
  };
}
