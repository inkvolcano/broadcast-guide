/* MD-CROSS V2 menus: operating manual version 1.3, printed pages 3 to 15. d = the default (yellow in the manual). Format of an item: see ../decimator-shared/sim.js. */
const MENU = (() => {
  const { yn, time, sd2sd, sd2hd, hd2sd, hd2hd, fmt, pairs, how } = DECI, src = ['SDI IN', 'HDMI IN', 'Scaler/TPG'], off = ['Off', 'On'];
  const names = ['Black', 'Blue', 'Green', 'Cyan', 'Red', 'Magenta', 'Yellow', 'White'], colors = ['None', ...[50, 25, 0].flatMap(t => names.map(n => `${n} (Transparent ${t}%)`))], C = s => colors.indexOf(s);
  const W25 = C('White (Transparent 25%)'), B50 = C('Black (Transparent 50%)');
  const zp = (c, l) => l.map(x => `${c} ${x} ZP`.replace('X/L ZP', 'X ZP/L').replace('X/H ZP', 'X ZP/H')), moves = ['Static X/L', 'Static X/H', 'Static Y', 'Moving Left X', 'Moving Right X', 'Moving Up Y', 'Moving Down Y', 'Moving Up XY', 'Moving Down XY', 'Static C', 'Moving In C', 'Moving Out C'];
  const pats = ['SMPTE HD Bars', 'Bars 100/0/100/0', 'Bars 100/0/75/0', 'Bars 75/0/75/0', 'Bars 100% & Red', 'SMPTE EG 1 Bars', 'Path Equalizer & PLL', 'Square on 4:3 Mon.', 'Square on 16:9 Mon.', '5 Step Y Staircase', '5 Step C Staircase', 'Y Sweep', 'C Sweep', 'Y Multiburst', 'C Multiburst', 'Y Ramp', 'C Ramp', 'Pluge', 'Convergence', 'Tartan Bars', '1 Field in 8 White', 'White 100%', 'White 75%', 'Black', 'Red', 'Yellow', 'Green', 'Blue', 'Magenta', 'Cyan', ...zp('Y', moves), ...zp('C', moves)];
  const tone = ['Off', '1kHz Tone', '1kHz Tone / 500Hz Tone / 1kHz Broken Tone / 500Hz Broken Tone', 'Left = 1kHz Tone, Right = 1kHz Broken Tone'], bal = ['VU', 'IEC1', 'IEC2'];
  const pct = (id, n, d, p, what) => ({ id, n, r: [0, 100, '%'], sub: 1, d, p, what });
  const PIC = { 'Input Status/S:3G 1080p59.94/H:ED 480p59.94/D:HD 1080i59.94': 3, 'Control/SDI OUT SOURCE/SDI IN/': 3, 'Scaling/TPG/Test Pattern On/No/': 5, 'Audio/SDI Out Pair 1/Group 1 Pair 1/': 7, 'Audio Meters/Group 1/Off/': 8, 'Graticules/Safe Action/Off/': 10, 'Text Overlays/Enable/Off/': 12, 'Setup/Load Defaults//': 14 };
  const menus = [
    { id: 's', n: 'Input Status', p: 3, items: [], what: 'Shows the format on the SDI input (S), on the HDMI input (H) and the output format of the scaler (D). It has no settings. The converter starts here.' },
    { id: 'c', n: 'Control', p: 3, items: [
      { id: 'sdi', n: 'SDI OUT SOURCE', o: src, d: 0, p: 3, what: 'Chooses what goes out on SDI: the SDI input, the HDMI input, or the scaler and test pattern generator.' },
      { id: 'hdmi', n: 'HDMI OUT SOURCE', o: src, d: 0, p: 3, what: 'Chooses what goes out on HDMI: the SDI input, the HDMI input, or the scaler and test pattern generator.' },
      { id: 'type', n: 'HDMI OUT TYPE', o: ['DVI RGB444', 'HDMI RGB444 2C', 'HDMI YCbCr444 2C', 'HDMI YCbCr422 2C', 'HDMI RGB444 8C', 'HDMI YCbCr444 8C', 'HDMI YCbCr422 8C'], d: 1, p: 4, what: 'Chooses the kind of HDMI signal: colour format, and 2 or 8 channels of audio (2C, 8C). DVI RGB444 is DVI-D.' },
      { id: 'duc', n: 'DUC/TPG Source', o: src.slice(0, 2), d: 0, p: 4, what: 'Chooses which input feeds the scaler and the test pattern generator. The manual uses DUC (down, up and cross conversion) and Scaler for the same thing.' },
      { id: 'ref', n: 'DUC/TPG REF', o: ['SOURCE', 'FREE-RUN'], d: 0, p: 4, what: 'Chooses what the scaler and test pattern generator take their timing from: the source, or FREE-RUN without a reference.' },
      { id: 'ov', n: 'APPLY OVERLAY TO', o: [...src, 'None'], d: null, p: 4, what: 'Chooses which picture gets the overlays, such as audio meters, safe areas and text. The manual does not mark a default here.' },
      { id: 'coff', key: 'off', n: 'LCD OFF TIME', o: time, d: 7, p: 4, what: 'How long after the last button press the light of the screen goes off. The manual lists the same setting under Setup.' },
      { id: 'cb2s', key: 'b2s', n: 'BACK2STATUS TIME', o: time, d: 7, p: 4, what: 'How long after the last button press the screen goes back to Input Status. The manual lists the same setting under Setup.' },
      { id: '3gb', n: '3G Output is B', o: yn, d: 0, p: 4, what: 'Yes sends 3G-SDI as level B. No sends level A.' },
      { id: 'loop', n: 'Output 1 is loop', o: yn, d: 1, p: 4, what: 'Yes makes SDI OUTPUT 1 an active loop copy of the SDI input. No makes it the same as SDI OUTPUT 2.' }] },
    { id: 'f', n: 'Scaling/TPG', p: 5, items: [
      { id: 'tpg', n: 'Test Pattern On', o: yn, d: 0, p: 5, what: 'Switches the test pattern generator on or off.' },
      { id: 'pat', n: 'Pattern', o: pats, d: 0, sub: 1, p: 5, what: 'The test picture: 54 patterns, with colour bars, ramps, sweeps, plain colours and still or moving zone plates (ZP).' },
      { id: 'fmt', n: 'Output Format', o: fmt, d: 5, sub: 1, no: 1, p: 5, what: 'The video format that the scaler and the test pattern generator make. 28 formats, from SD to 3G 1080p.' },
      { id: 'ss', n: 'SD2SD ASPECT', o: sd2sd, d: 0, sub: 1, no: 1, p: 6, what: how('SD', 'SD') },
      { id: 'sh', n: 'SD2HD ASPECT', o: sd2hd, d: 0, sub: 1, no: 1, p: 6, what: how('SD', 'HD') },
      { id: 'hs', n: 'HD2SD ASPECT', o: hd2sd, d: 0, sub: 1, no: 1, p: 6, what: how('HD', 'SD') },
      { id: 'hh', n: 'HD2HD ASPECT', o: hd2hd, d: 0, sub: 1, no: 1, p: 6, what: how('HD', 'HD') },
      { id: 'psf', n: '1080i=1080psf', o: yn, d: 0, p: 7, what: 'Yes makes the converter treat a 1080i input as 1080psf. The two have the same structure.' },
      { id: 'filt', n: 'Horz Filter', o: ['Auto', 'None', 'Low', 'Medium', 'High'], d: 0, p: 7, what: 'Strength of the horizontal anti-aliasing filter in front of the scaler.' },
      { id: 'sta', n: 'SDI Out Test Aud', o: tone, d: 0, p: 7, what: 'Puts a test tone on the SDI output.' },
      { id: 'hta', n: 'HDMI Out Test Au', o: tone, d: 0, p: 7, what: 'Puts a test tone on the HDMI output.' },
      { id: 'hf', n: 'Horizontal Flip', o: yn, d: 0, p: 7, what: 'Flips the picture horizontally. This works in the scaler.' },
      { id: 'vf', n: 'Vertical Flip', o: yn, d: 0, p: 7, what: 'Flips the picture vertically. This works in the scaler.' }] },
    { id: 'a', n: 'Audio', p: 7, items: [...Array(12)].map((_, i) => { const s = i < 8, q = s ? i + 1 : i - 7; return { id: 'a' + i, n: `${s ? 'SDI' : 'HDMI'} Out Pair ${q}`, o: pairs, d: q - 1, p: [7, 8], what: `Chooses which incoming audio pair goes to pair ${q} of the ${s ? 'SDI' : 'HDMI'} output, or switches that pair off.` }; }) },
    { id: 'm', n: 'Audio Meters', p: 8, items: [
      ...[1, 2, 3, 4].map(g => ({ id: 'g' + g, n: 'Group ' + g, o: off, d: 0, p: 8, what: `Shows the audio meters of group ${g} in the picture.` })),
      { id: 'style', n: 'Style', o: ['Vertical Bars', 'Horizontal Bars'], d: 0, p: 8, what: 'Direction of the meters.' },
      { id: 'comb', n: 'Combination', o: ['None', 'Bar Only', 'Float Only', 'Bar and Float'], d: 3, p: 8, what: 'Chooses the bar meter, the float meter, or both together.' },
      { id: 'tr', n: 'Transparency', o: ['0%', '25%', '50%'], d: 0, p: 9, what: 'How much of the picture shows through the meters.' },
      { id: 'scale', n: 'Show Scale', o: off, d: 0, p: 9, what: 'Shows the scale beside the meters.' },
      { id: 'bs', n: 'Bar Scale', o: ['AES/EBU', 'VU', 'Extended VU', 'BBC PPM (IEC 2a)', 'EBU PPM (IEC 2b)', 'DIN PPM (IEC 1a)', 'NORDIC (IEC 1b)'], d: 0, p: 9, what: 'Which scale the meters use.' },
      { id: 'bb', n: 'Bar Ballistics', o: bal, d: 0, p: 9, what: 'How the bar meter moves.' },
      { id: 'fb', n: 'Float Ballistics', o: bal, d: 2, p: 9, what: 'How the float meter moves.' },
      { id: 'rl', n: 'Ref Level', o: ['-20 dBFS', '-18 dBFS', '-15 dBFS'], d: 0, p: 9, what: 'Audio reference level of the meters.' },
      { id: 'ys', n: 'Yellow Start', r: [0, -100, 'dBFS'], inv: 1, sub: 1, d: -10, p: 9, what: 'Level where the yellow part of the meter starts.' },
      { id: 'gs', n: 'Green Start', r: [0, -100, 'dBFS'], inv: 1, sub: 1, d: -20, p: 9, what: 'Level where the green part of the meter starts.' },
      { id: 'bt', n: 'Bar Thickness', r: [2, 24, ''], sub: 1, d: 6, p: 9, what: 'Thickness of the meters.' },
      { id: 'mg', n: 'Margin', r: [0, 25, '%'], sub: 1, d: 5, p: 10, what: 'Distance from the meters to the side of the picture, in percent of the picture size.' }] },
    { id: 'g', n: 'Graticules', p: 10, items: [
      { id: 'sa', n: 'Safe Action', o: off, d: 0, p: 10, what: 'Shows the safe action area in the picture.' },
      { id: 'st', n: 'Safe Title', o: off, d: 0, p: 10, what: 'Shows the safe title area in the picture.' },
      { id: 'cc', n: 'Centre Cross', o: off, d: 0, p: 10, what: 'Shows a cross in the middle of the picture.' },
      ...[['an', 'Anamorphic', 'anamorphic'], ['lb', '16:9 LB on 4:3', 'a 16:9 letterbox in a 4:3 picture'], ['pb', '4:3 PB on 16:9', 'a 4:3 pillarbox in a 16:9 picture']].map(([id, n, w]) => ({ id, n, act: 1, p: 10, what: `ENTER sets the shape of the safe areas to ${w}.`, done: `The safe areas are now set to ${w}. The manual does not say which positions this gives, so the numbers here stay the same.` })),
      { id: 'sac', n: 'SA Color', o: colors, d: W25, p: 10, what: 'Colour of the safe action area.' },
      { id: 'stc', n: 'ST Color', o: colors, d: W25, p: 11, what: 'Colour of the safe title area.' },
      { id: 'ccc', n: 'CC Color', o: colors, d: W25, p: 11, what: 'Colour of the centre cross.' },
      { id: 'osa', n: 'Outside SA Color', o: colors, d: 0, p: 11, what: 'Colour of everything outside the safe action area.' },
      pct('ahs', 'SA Horz Start', 5, 11, 'Where the safe action area starts, horizontally.'), pct('ahe', 'SA Horz End', 95, 11, 'Where the safe action area ends, horizontally.'),
      pct('avs', 'SA Vert Start', 5, 11, 'Where the safe action area starts, vertically.'), pct('ave', 'SA Vert End', 95, 12, 'Where the safe action area ends, vertically.'),
      pct('ths', 'ST Horz Start', 10, 12, 'Where the safe title area starts, horizontally.'), pct('the', 'ST Horz End', 90, 12, 'Where the safe title area ends, horizontally.'),
      pct('tvs', 'ST Vert Start', 10, 12, 'Where the safe title area starts, vertically.'), pct('tve', 'ST Vert End', 90, 12, 'Where the safe title area ends, vertically.')] },
    { id: 't', n: 'Text Overlays', p: 12, items: [
      { id: 'ten', n: 'Enable', o: off, d: 0, p: 12, what: 'Shows your text in the picture, for example the name of the source (UMD).' },
      { id: 'tfg', n: 'Foreground', o: colors, d: C('Yellow (Transparent 25%)'), p: 13, what: 'Colour of the letters.' },
      { id: 'tbg', n: 'Background', o: colors, d: B50, p: 13, what: 'Colour behind the letters.' },
      { id: 'txt', n: 'Text', text: 1, d: 'DECIMATOR DESIGN', p: 13, what: 'The text itself. ENTER goes in and then moves to the next letter, ◀ and ▶ change the letter, BACK leaves. A dot in the middle marks the end of the line.' },
      { id: 'inf', n: 'Input Format', o: ['Off', 'Show for 20 sec', 'Show Always'], d: 1, p: 13, what: 'Shows the format of the input in the picture.' },
      { id: 'iff', n: 'In Format ForeGD', o: colors, d: W25, p: 13, what: 'Colour of the letters of the input format.' },
      { id: 'ifb', n: 'In Format BackGD', o: colors, d: B50, p: 14, what: 'Colour behind the letters of the input format.' },
      { id: 'nsf', n: 'No Signal ForeGD', o: names, d: 7, p: 14, what: 'Colour of the letters of the message that appears when there is no signal.' },
      { id: 'bg', n: 'No Signal BackGD', o: names, d: 0, p: 14, what: 'Background colour of the message that appears when there is no signal.' }] },
    { id: 'u', n: 'Setup', p: 14, items: [
      { id: 'def', n: 'Load Defaults', act: 1, p: 14, what: 'ENTER loads the default settings. The converter then goes back to Input Status.' },
      { id: 'off', n: 'LCD OFF TIME', o: time, d: 7, p: 14, what: 'How long after the last button press the light of the screen goes off.' },
      { id: 'b2s', n: 'BACK2STATUS TIME', o: time, d: 7, p: 15, what: 'How long after the last button press the screen goes back to Input Status.' },
      { id: 'save', n: 'AUTO SAVE', o: ['Yes', 'No'], d: 0, p: 15, what: 'Chooses whether changes are saved to memory when you make them.' }] }
  ];
  /* a plain diagram of the two safe areas, from the percentages and colours in the Graticules menu */
  const css = i => { const m = /^(\w+) \(Transparent (\d+)%\)/.exec(colors[i]); return m ? [m[1].toLowerCase().replace('green', 'lime'), 1 - m[2] / 100] : null; };
  const extra = (V, id) => {
    if (id != 'g') return '';
    const box = (on, c, a, b, d, e) => { const k = css(c); return on && k && b > a && e > d ? `<rect x="${a * 1.6}" y="${d * .9}" width="${(b - a) * 1.6}" height="${(e - d) * .9}" fill="none" stroke="${k[0]}" stroke-opacity="${k[1]}" stroke-width=".8"/>` : ''; };
    const o = css(V.osa), out = V.sa && o && V.ahe > V.ahs && V.ave > V.avs ? `<path fill-rule="evenodd" fill="${o[0]}" fill-opacity="${o[1]}" d="M0 0H160V90H0ZM${V.ahs * 1.6} ${V.avs * .9}H${V.ahe * 1.6}V${V.ave * .9}H${V.ahs * 1.6}Z"/>` : '';
    return `<svg viewBox="0 0 160 90" role="img" aria-label="Diagram of the safe areas"><rect width="160" height="90" fill="#46585a"/>${out}${box(V.sa, V.sac, V.ahs, V.ahe, V.avs, V.ave)}${box(V.st, V.stc, V.ths, V.the, V.tvs, V.tve)}</svg><p>${V.sa || V.st ? 'Our own diagram of the safe areas, from your percentages and colours. How thick the real lines are is not in the manual.' : 'Switch on Safe Action or Safe Title to see where they are.'}</p>`;
  };
  const flow = V => [['Overlays go on', V.ov == null ? 'unknown: no default in the manual' : ['the SDI input', 'the HDMI input', 'the scaler or test pattern', 'nothing'][V.ov]]];
  return { menus, first: 'S:3G 1080p59.94', pic: PIC, extra, flow, find: id => menus.flatMap(m => m.items).find(i => i.id == id) };
})();
