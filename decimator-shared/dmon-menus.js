/* Menus of the long Decimator multiviewers DMON-16S, DMON-12S, DMON-6S and DMON-16SL. Their hardware manuals (firmware version 1.3, for the DMON-16SL 1.2) describe the same settings; what differs comes from menus.js of each guide:
   o.n = number of inputs, o.st = the pages of Input Status as printed, o.pg = per menu the manual page of its screen and then of each setting, o.pins = the 37 GPI pins per mode, o.gpi = text for GPI Mode (without it the GPI menu has no settings in the manual), o.b2s = other choices for BACK2STATUS TIME.
   A main menu that is not in o.pg does not exist in that model. o.no = ids of settings that it does not have. o.fmt = its own list of output formats, o.fmtSay = the text for it. o.outs: 0 = only an HDMI output.
   d = index of the default (yellow in the manual), sub:1 = own sub-menu moved with < and >. Used by sim.js and dmon-guide.js. */
const DmonMenu = o => {
  const yn = ['Yes', 'No'], W = Array.from({ length: o.n }, (_, i) => i + 1), show = ['Show for 5 sec', 'Show Always', 'Off'], bal = ['VU', 'IEC1', 'IEC2'], tr = ['0%', '25%', '50%'], wins = W.map(w => 'Window ' + w);
  const time = ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '10 minutes', '30 minutes', 'Never'];
  const col = ['Black', 'Blue', 'Green', 'Cyan', 'Red', 'Magenta', 'Yellow', 'White'], tcol = ['None', ...[50, 25, 0].flatMap(t => col.map(c => `${c} (Transparent ${t}%)`))];
  const fmt = o.fmt || ['SD 720x487i59.94', 'SD 720x576i50', ...['i60', 'i59.94', 'i50', 'psf30', 'psf29.97', 'psf25', 'psf24', 'psf23.98', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25', '24', '23.98'].map(x => 'HD 1280x720p' + x), '3G 1920x1080p60', '3G 1920x1080p59.94', '3G 1920x1080p50'];
  const lay = ['100%', '100% with Border', '90%', '90% with Border', '100% with Gap', '100% with Border + Gap', '90% with Gap', '90% with Border + Gap', ...Array.from({ length: 22 }, (_, i) => `Custom layout, number ${i + 9}`), 'Top to Bottom', 'Left to Right'];
  const ST = o.st, PG = Object.fromEntries(Object.entries(o.pg).map(([k, v]) => [k, v.split(' ').map(Number)])), first = k => PG[k]?.[0];
  const PIC = { ...Object.fromEntries(ST.map(p => [p.concat('', '').slice(0, 4).join('/'), first('s')])), 'Control/HDMI Output Type/HDMI RGB444 2C/': first('c'), 'Routing/Window 1 Source/Input 1/': first('r'), 'Colours/Background Color/Black/': first('k'), 'UMDs/All On//': first('n'), 'Audio Meters/All On//': first('m'), 'Graticules/S.Action All On//': first('g'), 'Setup/LOAD DEFAULTS//': first('u') };
  if (o.gpi) PIC['GPI/GPI Mode/00/'] = first('p');
  for (const k in PIC) if (!PIC[k]) delete PIC[k];
  const PIN_MODES = (o.pins || []).map((_, i) => '0' + i);
  const on = (id, n, all, what) => ({ id, n, act: 1, done: all, what });
  let menus = [
    { id: 's', n: 'Input Status', items: [], what: 'Shows the format on the ' + o.n + ' SDI inputs, four at a time. ENTER steps through inputs ' + o.steps + '. The unit starts here.' },
    { id: 'c', n: 'Control', items: [
      { id: 'type', n: 'HDMI Output Type', o: ['DVI RGB444', 'HDMI RGB444 2C', 'HDMI YCbCr444 2C', 'HDMI YCbCr422 2C', 'HDMI RGB444 8C', 'HDMI YCbCr444 8C', 'HDMI YCbCr422 8C'], d: 1, what: 'Chooses the kind of HDMI signal: colour format, and 2 or 8 channels of audio (2C, 8C). DVI RGB444 is listed without audio.' },
      { id: 'out', n: 'Output Select', o: ['Multi-View', ...wins], d: 0, sub: 1, what: (o.outs ? 'Chooses what goes out on HDMI and SDI' : 'Chooses what goes out on HDMI') + ': the multiviewer or one window full screen.' },
      { id: 'fmt', n: 'MV Output Format', o: fmt, d: 3, sub: 1, no: 1, what: o.fmtSay || 'The video format that the multiviewer makes. 26 formats. HD 1280x720p24 and p23.98 do not work on the HDMI output.' },
      { id: 'win', n: 'MV Windows', o: W.map(w => `${w} window${w > 1 ? 's' : ''}`), d: o.n - 1, sub: 1, no: 1, what: `How many windows the multiviewer shows, from 1 to ${o.n}.` },
      { id: 'lay', n: 'MV Layout', o: lay, d: 0, sub: 1, opts: '1: 100%, 2: 100% with Border, 3: 90%, 4: 90% with Border, 5: 100% with Gap, 6: 100% with Border + Gap, 7: 90% with Gap, 8: 90% with Border + Gap, 9 to 30: Custom, 31: Top to Bottom, 32: Left to Right', what: 'How the windows are arranged. There are 32 layouts, kept separately for every format and every number of windows. Ten are ready made. A window sent out full screen uses the layout for 1 window.' },
      { id: 'aud', n: 'MV Audio Source', o: wins, d: 0, sub: 1, what: 'Chooses the window that the sound of the multiviewer comes from.' },
      { id: 'ref', n: 'MV Reference', o: ['Window 1', 'Free-Run'], d: 1, what: 'Chooses what the multiviewer takes its timing from.' },
      { id: 'pass', n: 'Pass Scaled', o: yn, d: 0, what: 'For one window on the outputs. Yes scales it, with the layout that is chosen for window 1. No passes it through unchanged.' },
      { id: 'fst', n: 'Format Status', o: show, d: 0, what: 'Shows the detected input format in the picture, in the top left of each window. The USB Control Panel can move it.' },
      { id: 'aid', n: 'Audio Source ID', o: show, d: 0, what: 'Shows an icon in front of the format text of the window that the sound comes from.' },
      { id: 'tal', n: 'Apply Tally to', o: ['Border', 'Out Safe Action', 'Tally Boxes'], d: 2, what: 'Shows a tally as a border around the window, as a fill outside the safe action area, or as a small box, normally at the bottom left of the window.' },
      { id: 'ttr', n: 'Tally Transparency', o: tr, d: 1, what: 'How transparent the tally box, border or fill is.' },
      { id: '3gb', n: '3G Output is B', o: yn, d: 1, what: 'Yes sends 3G-SDI as level B. No sends level A.' }] },
    { id: 'r', n: 'Routing', items: W.map(w => ({ id: 'w' + w, n: `Window ${w} Source`, o: W.map(i => 'Input ' + i), d: w - 1, sub: 1, what: `Chooses the SDI input that window ${w} shows.` })) },
    { id: 'k', n: 'Colours', items: [
      { id: 'bg', n: 'Background Color', o: col, d: 0, sub: 1, what: 'Background colour of the multiviewer.' },
      { id: 'bc', n: 'Border Colour', o: col, d: 0, sub: 1, what: 'Border colour of the multiviewer.' },
      { id: 'uf', n: 'UMD Foreground', o: tcol, d: 1, sub: 1, what: 'Colour and transparency of the UMD text. A UMD is the name shown with a window.' },
      { id: 'ub', n: 'UMD Background', o: tcol, d: 15, sub: 1, what: 'Colour and transparency behind the UMD text.' },
      { id: 'ff', n: 'Format ForeGrnd', o: tcol, d: 16, sub: 1, what: 'Colour and transparency of the input format text.' },
      { id: 'fb', n: 'Format BackGrnd', o: tcol, d: 1, sub: 1, what: 'Colour and transparency behind the input format text.' },
      { id: 'osa', n: 'Outside S.Action', o: tcol, d: 0, sub: 1, what: 'Colour and transparency of the area outside the safe action lines.' },
      { id: 'sa', n: 'Safe Action', o: tcol, d: 16, sub: 1, what: 'Colour and transparency of the safe action lines.' },
      { id: 'st', n: 'Safe Title', o: tcol, d: 16, sub: 1, what: 'Colour and transparency of the safe title lines.' },
      { id: 'cc', n: 'Centre Cross', o: tcol, d: 16, sub: 1, what: 'Colour and transparency of the cross in the middle of a window.' }] },
    { id: 'n', n: 'UMDs', items: [
      on('uon', 'All On', 'All UMD overlays are switched on.', 'ENTER switches all UMD overlays on. A UMD is the name shown with a window.'),
      on('uoff', 'All Off', 'All UMD overlays are switched off.', 'ENTER switches all UMD overlays off.'),
      { id: 'uj', n: 'UMD Justify', o: ['Centre', 'Left', 'Right'], d: 0, what: 'Puts the text in the centre, left or right of its 16 character space.' }] },
    { id: 'm', n: 'Audio Meters', items: [
      on('mon', 'All On', 'All audio meters are switched on.', 'ENTER switches all audio meters in the picture on.'),
      on('moff', 'All Off', 'All audio meters are switched off.', 'ENTER switches all audio meters in the picture off.'),
      { id: 'cmb', n: 'Combination', o: ['None', 'Bar Only', 'Float Only', 'Bar and Float'], d: 3, what: 'Shows a bar, a floating mark, or both.' },
      { id: 'mtr', n: 'Transparency', o: tr, d: 0, what: 'How transparent the audio meters are.' },
      { id: 'ssc', n: 'Show Scale', o: ['Off', 'On'], d: 1, what: 'Shows the scale next to the audio meters.' },
      { id: 'sc', n: 'Meter Scale', o: ['AES/EBU', 'VU', 'Extended VU', 'BBC PPM (IEC 2a)', 'EBU PPM (IEC 2b)', 'DIN PPM (IEC 1a)', 'NORDIC (IEC 1b)'], d: 0, what: 'The scale of the audio meters.' },
      { id: 'bb', n: 'Bar Ballistics', o: bal, d: 0, what: 'How the bar moves.' },
      { id: 'fbl', n: 'Float Ballistics', o: bal, d: 2, what: 'How the floating mark moves.' },
      { id: 'ref2', n: 'Ref Level', o: ['-20 dBFS', '-18 dBFS', '-15 dBFS'], d: 0, what: 'The reference level of the audio meters.' },
      { id: 'ys', n: 'Yellow Start', r: [0, -100, 'dBFS'], d: -10, sub: 1, inv: 1, what: 'The level where the yellow part of the meter starts.' },
      { id: 'gs', n: 'Green Start', r: [0, -100, 'dBFS'], d: -20, sub: 1, inv: 1, what: 'The level where the green part of the meter starts.' }] },
    { id: 'g', n: 'Graticules', items: [
      ...['On', 'Off'].flatMap(x => [['S.Action', 'safe action lines', 'a'], ['S.Title', 'safe title lines', 't'], ['C.Cross', 'centre crosses', 'c']].map(([n, w, i]) => on(i + x.toLowerCase(), `${n} All ${x}`, `All ${w} are switched ${x.toLowerCase()}.`, `ENTER switches all ${w} ${x.toLowerCase()}.`))),
      on('ana', 'All Anamorphic', 'All safe action and safe title lines are set to anamorphic.', 'ENTER sets all safe action and safe title lines to anamorphic.'),
      on('lb', 'All 16:9 LB', 'All safe action and safe title lines are set to a 16:9 letter box in a 4:3 picture.', 'ENTER sets all safe action and safe title lines to a 16:9 letter box in a 4:3 picture. For 16:9 inputs on a 4:3 SD output.'),
      on('pb', 'All 4:3 PB', 'All safe action and safe title lines are set to 4:3 in a 16:9 picture.', 'ENTER sets all safe action and safe title lines to 4:3 in a 16:9 picture. For 4:3 SD inputs on a 16:9 output.')] },
    { id: 'p', n: 'GPI', items: o.gpi ? [{ id: 'gpi', n: 'GPI Mode', o: PIN_MODES, d: 0, what: o.gpi }] : [], ...(o.gpi ? {} : { what: 'The manual names this menu but does not describe it. The list of the pins of the GPI socket is under the screen.' }) },
    { id: 'u', n: 'Setup', items: [
      { id: 'def', n: 'LOAD DEFAULTS', act: 1, what: 'ENTER loads the default settings. The unit then goes back to Input Status.' },
      { id: 'off', n: 'LCD OFF TIME', o: time, d: 7, what: 'How long after the last button press the light of the screen goes off.' },
      { id: 'b2s', n: 'BACK2STATUS TIME', o: o.b2s || time, d: (o.b2s || time).length - 1, what: 'How long after the last button press the screen goes back to Input Status.' },
      { id: 'save', n: 'AUTO SAVE', o: yn, d: 0, what: 'Chooses whether changes are saved to memory when you make them.' },
      { id: 'cyc', n: 'Demo Cycle', o: ['None', 'Output Select', 'MV Windows', 'MV Layouts'], d: 0, sub: 1, what: 'Steps by itself through the outputs, the number of windows or the layouts. A change works when you leave this sub-menu.' },
      { id: 'cyt', n: 'Demo Cycle Time', r: [1, 256, ' Seconds'], d: 10, sub: 1, no: 1, opts: 'up to 256 Seconds', what: 'The time before the next step of the demo cycle. A change works when you leave this sub-menu.' }] }
  ];
  menus = menus.filter(m => PG[m.id]); for (const m of menus) m.items = m.items.filter(i => !o.no?.includes(i.id));
  for (const m of menus) { m.p = first(m.id); m.items.forEach((it, i) => it.p = PG[m.id][i + 1] || PG[m.id].at(-1)); }
  const find = id => menus.flatMap(m => m.items).find(i => i.id == id), status = (V, p) => ST[p].concat('', '').slice(0, 4).map(l => [l]);
  const flowAll = V => { const inp = w => 'Input ' + (V['w' + w] + 1);
    return [[o.outs ? 'HDMI and SDI OUTPUT' + (o.outs > 1 ? 'S' : '') : 'HDMI OUTPUT', V.out ? `Window ${V.out} (${inp(V.out)}), ${V.pass ? 'passed through unchanged' : 'scaled'}` : `Multi-View with ${find('win').o[V.win]}`], ['Multiviewer makes', fmt[V.fmt]], ['Multiviewer sound', `from Window ${V.aud + 1} (${inp(V.aud + 1)})`], ...W.map(w => ['Window ' + w, inp(w) + (w > V.win + 1 ? ', not in the multiviewer' : '')])]; };
  const extra = (V, id) => id != 'p' ? '' : `<h2>GPI socket${o.gpi ? ' in mode ' + PIN_MODES[V.gpi] : ''}</h2><dl>${Object.entries(o.pins[V.gpi || 0]).map(([p, n]) => `<dt>Pin ${p}</dt><dd>${n}</dd>`).join('')}</dl>`;
  return { menus, pic: PIC, PINS: o.pins, pages: ST.length, status, flowAll, extra, find, sayStatus: 'These formats are the example that the manual pictures on page 2, not real inputs. Press ENTER for the next inputs.' };
};
/* 37 GPI pins from a list of 'first pin: text, text, ...' lines */
const dmonPins = l => Object.fromEntries(Object.entries({ 1: 'Ground', 2: 'RS485+', 19: 'Ground', 20: 'Ground', 21: 'RS485-', ...Object.assign({}, ...Object.entries(l).map(([a, t]) => Object.fromEntries(t.map((x, i) => [+a + i, x])))) }));
const dmonW = (from, to, t) => Array.from({ length: (to - from) / 2 + 1 }, (_, i) => `Window ${from + 2 * i} ${t}`);
