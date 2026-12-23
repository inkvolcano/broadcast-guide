/* DMON-4S menus: operating manual for firmware version 2.0, printed pages 2 to 10. d = index of the default (yellow in the manual), sub:1 = own sub-menu moved with < and >.
   Used by ../decimator-shared/sim.js and device.js. */
const MENU = (() => {
  const yn = ['Yes', 'No'], ny = ['No', 'Yes'], W = [1, 2, 3, 4], show = ['Show for 5 sec', 'Show Always', 'Off'], inputs = W.map(i => 'Input ' + i);
  const time = ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '10 minutes', '30 minutes', 'Never'];
  const col = ['Black', 'Blue', 'Green', 'Cyan', 'Red', 'Magenta', 'Yellow', 'White'], tcol = ['None', ...[50, 25, 0].flatMap(t => col.map(c => `${c} (Transparent ${t}%)`))];
  const fmt = ['SD 720x487i59.94', 'SD 720x576i50', ...['i60', 'i59.94', 'i50', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25'].map(x => 'HD 1280x720p' + x), '3G 1920x1080p60', '3G 1920x1080p59.94', '3G 1920x1080p50'];
  const lay = ['100%', '100% with Border', '90%', '90% with Border', '100% with Gap', '100% with Border + Gap', '90% with Gap', '90% with Border + Gap', ...Array.from({ length: 22 }, (_, i) => `Custom layout, number ${i + 9}`), 'Top to Bottom', 'Left to Right'];
  const type = ['DVI RGB444', 'HDMI RGB444 2C', 'HDMI YCbCr444 2C', 'HDMI YCbCr422 2C', 'HDMI RGB444 8C', 'HDMI YCbCr444 8C', 'HDMI YCbCr422 8C'];
  const PIC = { '1:3GB 1080p59.94/2:3GA 1080p50/3:SD 480i59.94/4:HD 1080i59.94': 2, 'Control/HDMI Out1 Type/HDMI RGB444 2C/': 2, 'M.V. Routing/Window 1 Source/Input 1/': 5, 'M.V. Colours/Background Color/Black/': 6, 'M.V. Flip/Window 1 H Flip/No/': 8, 'Setup/LOAD DEFAULTS//': 9 };
  const menus = [
    { id: 's', n: 'Input Status', p: 2, items: [], what: 'Shows the format on each of the four SDI inputs. It has no settings. The unit starts here.' },
    { id: 'c', n: 'Control', p: 2, items: [
      ...W.map(w => ({ id: 'type' + w, n: `HDMI Out${w} Type`, o: type, d: 1, p: w < 3 ? 2 : 3, what: `Chooses the kind of signal on HDMI output ${w}: the colour format, and 2 or 8 channels of audio (2C, 8C). DVI RGB444 is listed without audio.` })),
      ...W.map(w => ({ id: 'src' + w, n: `HDMI Out${w} Source`, o: ['Multi-View', ...inputs], d: 0, p: 3, what: `Chooses what goes out on HDMI output ${w}: the multiviewer or one of the SDI inputs.` })),
      { id: 'l2', n: 'Loop 2 Enable', o: ny, d: 0, p: 3, what: 'Yes turns the SDI INPUT 2 connector into an output with a copy of input 1.' },
      { id: 'l4', n: 'Loop 4 Enable', o: ny, d: 0, p: 3, what: 'Yes turns the SDI INPUT 4 connector into an output with a copy of input 3.' }] },
    { id: 'm', n: 'Multi-Viewer', p: 4, items: [
      { id: 'out', n: 'Output Select', o: ['Multi-View', ...W.map(w => 'Window ' + w)], d: 0, p: 4, what: 'Chooses what the multiviewer sends out: all windows, or one window full screen.' },
      { id: 'fmt', n: 'Output Format', o: fmt, d: 3, sub: 1, no: 1, p: 4, what: 'The video format that the multiviewer makes.' },
      { id: 'win', n: 'Windows', o: ['01', '02', '03', '04'], d: 3, p: 4, what: 'How many windows the multiviewer shows, from 1 to 4.' },
      { id: 'lay', n: 'Layout', o: lay, d: null, sub: 1, p: 4, opts: '1: 100%, 2: 100% with Border, 3: 90%, 4: 90% with Border, 5: 100% with Gap, 6: 100% with Border + Gap, 7: 90% with Gap, 8: 90% with Border + Gap, 9 to 30: Custom, 31: Top to Bottom, 32: Left to Right', what: 'How the windows are arranged. There are 32 layouts, kept separately for every format and every number of windows. Ten are ready made. A window sent out full screen uses the layout for 1 window.' },
      { id: 'aud', n: 'MV Audio Source', o: W.map(w => 'Window ' + w), d: 0, sub: 1, p: 5, what: 'Chooses the window that the sound of the multiviewer comes from.' },
      { id: 'ref', n: 'Reference', o: ['Input 1', 'Free-Run'], d: 1, p: 5, what: 'Chooses what the multiviewer takes its timing from.' },
      { id: 'fst', n: 'Format Status', o: show, d: 0, p: 5, what: 'Shows the detected input format in the picture, in the top left of each window. The USB Control Panel can move it.' },
      { id: 'aid', n: 'Audio Source ID', o: show, d: 0, p: 5, what: 'Shows an icon in front of the format text of the window that the sound comes from.' }] },
    { id: 'r', n: 'M.V. Routing', p: 5, items: W.map(w => ({ id: 'w' + w, n: `Window ${w} Source`, o: inputs, d: w - 1, p: 5, what: `Chooses the SDI input that window ${w} shows.` })) },
    { id: 'k', n: 'M.V. Colours', p: 6, items: [
      { id: 'bg', n: 'Background Color', o: col, d: 0, sub: 1, p: 6, what: 'Background colour of the multiviewer.' },
      { id: 'bc', n: 'Border Colour', o: col, d: 0, sub: 1, p: 6, what: 'Border colour of the multiviewer.' },
      { id: 'uf', n: 'UMD Foreground', o: tcol, d: 1, sub: 1, p: 6, what: 'Colour and transparency of the UMD text. A UMD is the name shown with a window.' },
      { id: 'ub', n: 'UMD Background', o: tcol, d: 15, sub: 1, p: 6, what: 'Colour and transparency behind the UMD text.' },
      { id: 'ff', n: 'Format ForeGrnd', o: tcol, d: 16, sub: 1, p: 7, what: 'Colour and transparency of the input format text.' },
      { id: 'fb', n: 'Format BackGrnd', o: tcol, d: 1, sub: 1, p: 7, what: 'Colour and transparency behind the input format text.' }] },
    { id: 'n', n: 'M.V. UMDs', p: 7, items: [
      { id: 'uon', n: 'All On', act: 1, p: 7, done: 'All UMD overlays are switched on. The manual does not say whether this also changes the four Enable settings.', what: 'ENTER switches all UMD overlays on. A UMD is the name shown with a window.' },
      { id: 'uoff', n: 'All Off', act: 1, p: 7, done: 'All UMD overlays are switched off. The manual does not say whether this also changes the four Enable settings.', what: 'ENTER switches all UMD overlays off.' },
      ...W.map(w => ({ id: 'ue' + w, n: `W${w} UMD Enable`, o: yn, d: 0, p: w < 3 ? 7 : 8, what: `Shows the UMD on window ${w}, or not.` })),
      { id: 'uj', n: 'UMD Justify', o: ['Centre', 'Left', 'Right'], d: 0, p: 8, what: 'Puts the text in the centre, left or right of its 16 character space.' }] },
    { id: 'v', n: 'M.V. Flip', p: 8, items: W.flatMap(w => ['H', 'V'].map(x => ({ id: x.toLowerCase() + w, n: `Window ${w} ${x} Flip`, o: ny, d: 0, p: w < 4 ? 8 : 9, what: `Flips window ${w} ${x == 'H' ? 'horizontally' : 'vertically'}.` }))) },
    { id: 'u', n: 'Setup', p: 9, items: [
      { id: 'def', n: 'LOAD DEFAULTS', act: 1, p: 9, what: 'ENTER loads the default settings. The unit then goes back to Input Status.' },
      { id: 'off', n: 'LCD OFF TIME', o: time, d: 7, p: 9, what: 'How long after the last button press the light of the screen goes off.' },
      { id: 'b2s', n: 'BACK2STATUS TIME', o: time, d: 7, p: 9, what: 'How long after the last button press the screen goes back to Input Status.' },
      { id: 'save', n: 'AUTO SAVE', o: yn, d: 0, p: 9, what: 'Chooses whether changes are saved to memory when you make them.' },
      { id: 'cyc', n: 'Demo Cycle', o: ['None', 'Output Select', 'MV Windows', 'MV Layouts'], d: 0, sub: 1, p: 9, what: 'Steps by itself through the outputs, the number of windows or the layouts.' },
      { id: 'cyt', n: 'Demo Cycle Time', r: [1, 256, ' Seconds'], d: 10, sub: 1, no: 1, p: 10, opts: 'up to 256 Seconds', what: 'The time before the next step of the demo cycle. A change works when you leave this sub-menu.' }] }
  ];
  const find = id => menus.flatMap(m => m.items).find(i => i.id == id);
  const status = () => ['1:3GB 1080p59.94', '2:3GA 1080p50', '3:SD 480i59.94', '4:HD 1080i59.94'].map(l => [l]);
  const flowAll = V => {
    const inp = n => 'Input ' + n, win = w => inp(V['w' + w] + 1), flip = w => [V['h' + w] && 'horizontally', V['v' + w] && 'vertically'].filter(Boolean).join(' and ');
    const mv = V.out ? `Window ${V.out} full screen (${win(V.out)})` : `Multi-View with ${V.win + 1} window${V.win ? 's' : ''}`;
    return [...W.map(n => ['HDMI OUTPUT ' + n, V['src' + n] ? inp(V['src' + n]) : mv]), ['SDI connector 2', V.l2 ? 'loop output, copy of Input 1' : 'Input 2'], ['SDI connector 4', V.l4 ? 'loop output, copy of Input 3' : 'Input 4'], ['Multiviewer makes', fmt[V.fmt]], ['Multiviewer sound', `from Window ${V.aud + 1} (${win(V.aud + 1)})`],
      ...W.map(w => ['Window ' + w, win(w) + (flip(w) ? ', flipped ' + flip(w) : '') + (w > V.win + 1 ? ', not in the multiviewer' : '')])];
  };
  return { menus, pic: PIC, status, flowAll, find, sayStatus: 'These formats are the example that the manual pictures on page 2, not real inputs.', enterStatus: 'Input Status has no sub-menu, so ENTER does nothing here.' };
})();
