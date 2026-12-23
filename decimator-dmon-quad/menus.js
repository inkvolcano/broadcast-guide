/* DMON-QUAD menus: hardware manual for firmware version 1.0 (2017), printed pages 2 to 13. d = index of the default (yellow in the manual), sub:1 = own sub-menu moved with < and >.
   Used by ../decimator-shared/sim.js and device.js. */
const MENU = (() => {
  const yn = ['Yes', 'No'], ny = ['No', 'Yes'], W = [1, 2, 3, 4], show = ['Show for 5 sec', 'Show Always', 'Off'], bal = ['VU', 'IEC1', 'IEC2'];
  const time = ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '10 minutes', '30 minutes', 'Never'];
  const col = ['Black', 'Blue', 'Green', 'Cyan', 'Red', 'Magenta', 'Yellow', 'White'], tcol = ['None', ...[50, 25, 0].flatMap(t => col.map(c => `${c} (Transparent ${t}%)`))];
  const fmt = ['SD 720x487i59.94', 'SD 720x576i50', ...['i60', 'i59.94', 'i50', 'psf30', 'psf29.97', 'psf25', 'psf24', 'psf23.98', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25', '24', '23.98'].map(x => 'HD 1280x720p' + x), '3G 1920x1080p60', '3G 1920x1080p59.94', '3G 1920x1080p50'];
  const lay = ['100%', '100% with Border', '90%', '90% with Border', '100% with Gap', '100% with Border + Gap', '90% with Gap', '90% with Border + Gap', ...Array.from({ length: 22 }, (_, i) => `Custom layout, number ${i + 9}`), 'Top to Bottom', 'Left to Right'];
  const PIC = { '1:3GB 1080p59.94/2:HD 720p50/3:SD 480i59.94/4:HD 1080i59.94': 2, 'Control/HDMI Output Type/HDMI RGB444 2C/': 2, 'Routing/Window 1 Source/Input 1/': 5, 'Colours/Background Color/Black/': 6, 'UMDs/All On//': 8, 'Audio Meters/All On//': 8, 'M.V. Flip/Window 1 H Flip/No/': 10, 'GPI/GPI Mode/00/': 11, 'Setup/LOAD DEFAULTS//': 12 };
  const PINS = [[['1', 'W1_TALLY_EN', 'Tally on window 1'], ['2', 'W2_TALLY_EN', 'Tally on window 2'], ['3', 'W3_TALLY_EN', 'Tally on window 3'], ['4', 'RX+', 'RS422/RS485 receive, positive'], ['5', 'RX-', 'RS422/RS485 receive, negative'], ['6', 'W4_TALLY_EN', 'Tally on window 4'], ['7', 'OS_TOGGLE', 'Steps the outputs between Multi-View and windows 1, 2, 3 and 4'], ['8', 'GROUND', 'Reference ground']],
    [['1', 'W1_PT_EN', 'Window 1 to the outputs'], ['2', 'W2_PT_EN', 'Window 2 to the outputs'], ['3', 'W3_PT_EN', 'Window 3 to the outputs'], ['4', 'RX+', 'RS422/RS485 receive, positive'], ['5', 'RX-', 'RS422/RS485 receive, negative'], ['6', 'W4_PT_EN', 'Window 4 to the outputs'], ['7', 'MV_EN', 'Multi-View to the outputs'], ['8', 'GROUND', 'Reference ground']]];
  const menus = [
    { id: 's', n: 'Input Status', p: 2, items: [], what: 'Shows the format on each of the four SDI inputs. It has no settings. The unit starts here.' },
    { id: 'c', n: 'Control', p: 2, items: [
      { id: 'type', n: 'HDMI Output Type', o: ['DVI RGB444', 'HDMI RGB444 2C', 'HDMI YCbCr444 2C', 'HDMI YCbCr422 2C', 'HDMI RGB444 8C', 'HDMI YCbCr444 8C', 'HDMI YCbCr422 8C'], d: 1, p: 3, what: 'Chooses the kind of HDMI signal: colour format, and 2 or 8 channels of audio (2C, 8C). DVI RGB444 is listed without audio.' },
      { id: 'out', n: 'Output Select', o: ['Multi-View', ...W.map(w => 'Window ' + w)], d: 0, sub: 1, p: 3, what: 'Chooses what goes out on HDMI and SDI: the multiviewer or one window full screen.' },
      { id: 'fmt', n: 'MV Output Format', o: fmt, d: 3, sub: 1, no: 1, p: 3, what: 'The video format that the multiviewer makes. 26 formats. HD 1280x720p24 and p23.98 do not work on the HDMI output.' },
      { id: 'win', n: 'MV Windows', o: ['1 window', '2 windows', '3 windows', '4 windows'], d: 3, sub: 1, no: 1, p: 3, what: 'How many windows the multiviewer shows, from 1 to 4.' },
      { id: 'lay', n: 'MV Layout', o: lay, d: 0, sub: 1, p: 4, opts: '1: 100%, 2: 100% with Border, 3: 90%, 4: 90% with Border, 5: 100% with Gap, 6: 100% with Border + Gap, 7: 90% with Gap, 8: 90% with Border + Gap, 9 to 30: Custom, 31: Top to Bottom, 32: Left to Right', what: 'How the windows are arranged. There are 32 layouts, kept separately for every format and every number of windows. Ten are ready made. A window sent out full screen uses the layout for 1 window.' },
      { id: 'aud', n: 'MV Audio Source', o: W.map(w => 'Window ' + w), d: 0, sub: 1, p: 4, what: 'Chooses the window that the sound of the multiviewer comes from.' },
      { id: 'ref', n: 'MV Reference', o: ['Window 1', 'Free-Run'], d: 1, p: 4, what: 'Chooses what the multiviewer takes its timing from.' },
      { id: 'pass', n: 'Pass Scaled', o: yn, d: 0, p: 4, what: 'For one window on the outputs. Yes scales it, with the layout that is chosen for window 1. No passes it through unchanged.' },
      { id: 'fst', n: 'Format Status', o: show, d: 0, p: 4, what: 'Shows the detected input format in the picture, in the top left of each window. The USB Control Panel can move it.' },
      { id: 'aid', n: 'Audio Source ID', o: show, d: 0, p: 5, what: 'Shows an icon in front of the format text of the window that the sound comes from.' },
      { id: 'tal', n: 'Apply Tally to', o: ['Border', 'Tally Boxes'], d: 1, p: 5, what: 'Shows a tally as a border around the window, or as a small box, normally at the bottom left of the window.' },
      { id: 'ttr', n: 'Tally Transparency', o: ['0%', '25%', '50%'], d: 1, p: 5, what: 'How transparent the tally box or border is.' },
      { id: '3gb', n: '3G Output is B', o: yn, d: 1, p: 5, what: 'Yes sends 3G-SDI as level B. No sends level A.' }] },
    { id: 'r', n: 'Routing', p: 5, items: W.map(w => ({ id: 'w' + w, n: `Window ${w} Source`, o: W.map(i => 'Input ' + i), d: w - 1, sub: 1, p: 5, what: `Chooses the SDI input that window ${w} shows.` })) },
    { id: 'k', n: 'Colours', p: 6, items: [
      { id: 'bg', n: 'Background Color', o: col, d: 0, sub: 1, p: 6, what: 'Background colour of the multiviewer.' },
      { id: 'bc', n: 'Border Colour', o: col, d: 0, sub: 1, p: 6, what: 'Border colour of the multiviewer.' },
      { id: 'uf', n: 'UMD Foreground', o: tcol, d: 15, sub: 1, p: 6, what: 'Colour and transparency of the UMD text. A UMD is the name shown with a window.' },
      { id: 'ub', n: 'UMD Background', o: tcol, d: 1, sub: 1, p: 7, what: 'Colour and transparency behind the UMD text.' },
      { id: 'ff', n: 'Format ForeGrnd', o: tcol, d: 16, sub: 1, p: 7, what: 'Colour and transparency of the input format text.' },
      { id: 'fb', n: 'Format BackGrnd', o: tcol, d: 1, sub: 1, p: 7, what: 'Colour and transparency behind the input format text.' }] },
    { id: 'n', n: 'UMDs', p: 8, items: [
      { id: 'uon', n: 'All On', act: 1, p: 8, done: 'All UMD overlays are switched on. The manual does not say whether this also changes the four Enable settings.', what: 'ENTER switches all UMD overlays on. A UMD is the name shown with a window.' },
      { id: 'uoff', n: 'All Off', act: 1, p: 8, done: 'All UMD overlays are switched off. The manual does not say whether this also changes the four Enable settings.', what: 'ENTER switches all UMD overlays off.' },
      ...W.map(w => ({ id: 'ue' + w, n: `W${w} UMD Enable`, o: yn, d: 0, p: 8, what: `Yes or No for the UMD of window ${w}.` })),
      { id: 'uj', n: 'UMD Justify', o: ['Centre', 'Left', 'Right'], d: 0, p: 8, what: 'Puts the text in the centre, left or right of its 16 character space.' }] },
    { id: 'm', n: 'Audio Meters', p: 8, items: [
      { id: 'mon', n: 'All On', act: 1, p: 9, done: 'All audio meters are switched on.', what: 'ENTER switches all audio meters in the picture on.' },
      { id: 'moff', n: 'All Off', act: 1, p: 9, done: 'All audio meters are switched off.', what: 'ENTER switches all audio meters in the picture off.' },
      { id: 'cmb', n: 'Combination', o: ['None', 'Bar Only', 'Float Only', 'Bar and Float'], d: 3, p: 9, what: 'Shows a bar, a floating mark, or both.' },
      { id: 'mtr', n: 'Transparency', o: ['0%', '25%', '50%'], d: 0, p: 9, what: 'How transparent the audio meters are.' },
      { id: 'ssc', n: 'Show Scale', o: ny, d: 0, p: 9, what: 'Shows the scale next to the audio meters.' },
      { id: 'sc', n: 'Meter Scale', o: ['AES/EBU', 'VU', 'Extended VU', 'BBC PPM (IEC 2a)', 'EBU PPM (IEC 2b)', 'DIN PPM (IEC 1a)', 'NORDIC (IEC 1b)'], d: 0, p: 9, what: 'The scale of the audio meters.' },
      { id: 'bb', n: 'Bar Ballistics', o: bal, d: 0, p: 9, what: 'How the bar moves.' },
      { id: 'fbl', n: 'Float Ballistics', o: bal, d: 2, p: 9, what: 'How the floating mark moves.' },
      { id: 'ref2', n: 'Ref Level', o: ['-20 dBFS', '-18 dBFS', '-15 dBFS'], d: 0, p: 10, what: 'The reference level of the audio meters.' },
      { id: 'ys', n: 'Yellow Start', r: [0, -100, 'dBFS'], d: -10, sub: 1, inv: 1, p: 10, what: 'The level where the yellow part of the meter starts.' },
      { id: 'gs', n: 'Green Start', r: [0, -100, 'dBFS'], d: -20, sub: 1, inv: 1, p: 10, what: 'The level where the green part of the meter starts.' }] },
    { id: 'v', n: 'M.V. Flip', p: 10, items: W.flatMap(w => ['H', 'V'].map(x => ({ id: x.toLowerCase() + w, n: `Window ${w} ${x} Flip`, o: ny, d: 0, p: w * 2 + (x == 'V') > 6 ? 11 : 10, what: `Flips window ${w} ${x == 'H' ? 'horizontally' : 'vertically'}.` }))) },
    { id: 'g', n: 'GPI', p: 11, items: [{ id: 'gpi', n: 'GPI Mode', o: ['00', '01'], d: 0, p: 11, what: 'Chooses what the pins of the GPI socket do. 00: tallies, and one pin that steps through the outputs. 01: one pin for each window and one for the multiviewer.' }] },
    { id: 'u', n: 'Setup', p: 12, items: [
      { id: 'def', n: 'LOAD DEFAULTS', act: 1, p: 12, what: 'ENTER loads the default settings. The unit then goes back to Input Status.' },
      { id: 'off', n: 'LCD OFF TIME', o: time, d: 7, p: 12, what: 'How long after the last button press the light of the screen goes off.' },
      { id: 'b2s', n: 'BACK2STATUS TIME', o: time, d: 7, p: 12, what: 'How long after the last button press the screen goes back to Input Status.' },
      { id: 'save', n: 'AUTO SAVE', o: yn, d: 0, p: 12, what: 'Chooses whether changes are saved to memory when you make them.' },
      { id: 'cyc', n: 'Demo Cycle', o: ['None', 'Output Select', 'MV Windows', 'MV Layouts'], d: 0, sub: 1, p: 12, what: 'Steps by itself through the outputs, the number of windows or the layouts. A change works when you leave this sub-menu.' },
      { id: 'cyt', n: 'Demo Cycle Time', r: [1, 256, ' Seconds'], d: 10, sub: 1, no: 1, p: 13, opts: 'up to 256 Seconds', what: 'The time before the next step of the demo cycle. A change works when you leave this sub-menu.' }] }
  ];
  const find = id => menus.flatMap(m => m.items).find(i => i.id == id);
  const status = () => ['1:3GB 1080p59.94', '2:HD 720p50', '3:SD 480i59.94', '4:HD 1080i59.94'].map(l => [l]);
  const flowAll = V => {
    const inp = w => 'Input ' + (V['w' + w] + 1), flip = w => [V['h' + w] && 'horizontally', V['v' + w] && 'vertically'].filter(Boolean).join(' and ');
    return [['HDMI and SDI OUTPUT', V.out ? `Window ${V.out} (${inp(V.out)}), ${V.pass ? 'passed through unchanged' : 'scaled'}` : `Multi-View with ${find('win').o[V.win]}`], ['Multiviewer makes', fmt[V.fmt]], ['Multiviewer sound', `from Window ${V.aud + 1} (${inp(V.aud + 1)})`],
      ...W.map(w => ['Window ' + w, inp(w) + (flip(w) ? ', flipped ' + flip(w) : '') + (w > V.win + 1 ? ', not in the multiviewer' : '')])];
  };
  const extra = (V, id) => id != 'g' ? '' : `<h2>GPI socket in mode ${['00', '01'][V.gpi]}</h2><p>Connect a pin to ground to switch its function on. Pins 4 and 5 are the serial input.</p><dl>${PINS[V.gpi].map(([p, n, w]) => `<dt>${p}. ${n}</dt><dd>${w}</dd>`).join('')}</dl>`;
  return { menus, pic: PIC, PINS, status, flowAll, extra, find, sayStatus: 'These formats are the example that the manual pictures on page 2, not real inputs.', enterStatus: 'The manual says that ENTER changes to inputs 5 and 6 here. This unit has four inputs, so nothing changes on the practice screen.' };
})();
