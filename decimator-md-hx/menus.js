/* MD-HX menus: operating manual version 1.3, printed pages 3 to 8. d = index of the default (yellow in the manual), sub:1 = own sub-menu moved with < and >.
   lcd = how the manual pictures the value on the screen. Used by ../decimator-shared/sim.js and device.js. */
const MENU = (() => {
  const { yn, time, sd2sd, sd2hd, hd2sd, hd2hd, fmt, pairs, how } = DECI, src = ['SDI IN', 'HDMI IN', 'Scaler'];
  /* the screens that the manual pictures, with their pages */
  const PIC = { 'Input Status/S:3GB 1080p59.94/H:ED 480p59.94/D:HD 1080i59.94': 3, 'Control/SDI OUT SOURCE/SDI IN/': 3, 'Scaling/Output Format/HD 1080i59.94/': 4, 'Audio/SDI Out Pair 1/Group 1 Pair 1/': 7, 'Setup/Load Defaults//': 8 };
  const menus = [
    { id: 's', n: 'Input Status', p: 3, items: [], what: 'Shows the format on the SDI input (S), on the HDMI input (H) and the output format of the scaler (D). It has no settings. The converter starts here.' },
    { id: 'c', n: 'Control', p: 3, items: [
      { id: 'sdi', n: 'SDI OUT SOURCE', o: src, d: 0, p: 3, what: 'Chooses what goes out on SDI: the SDI input, the HDMI input or the output of the scaler.', k: 'sdi output source' },
      { id: 'hdmi', n: 'HDMI OUT SOURCE', o: src, d: 0, p: 3, what: 'Chooses what goes out on HDMI: the SDI input, the HDMI input or the output of the scaler.' },
      { id: 'type', n: 'HDMI OUT TYPE', o: ['DVI RGB444', 'HDMI RGB444 2C', 'HDMI YCbCr444 2C', 'HDMI YCbCr422 2C', 'HDMI RGB444 8C', 'HDMI YCbCr444 8C', 'HDMI YCbCr422 8C'], d: 1, p: 4, what: 'Chooses the kind of HDMI signal: colour format, and 2 or 8 channels of audio (2C, 8C). DVI RGB444 is DVI-D.' },
      { id: 'duc', n: 'DUC Source', o: src.slice(0, 2), d: 0, p: 4, what: 'Chooses which input feeds the scaler. The manual uses DUC (down, up and cross conversion) and Scaler for the same thing.' },
      { id: 'ref', n: 'DUC REF', o: ['SOURCE', 'FREE-RUN'], d: 0, p: 4, what: 'Chooses what the scaler takes its timing from: its source, or FREE-RUN without a reference.' },
      { id: 'bg', n: 'No Signal BackGD', o: ['Black', 'Blue', 'Green', 'Cyan', 'Red', 'Magenta', 'Yellow', 'White'], d: 0, p: 4, what: 'Background colour of the message that appears when there is no signal.' },
      { id: '3gb', n: '3G Output is B', o: yn, d: 0, p: 4, what: 'Yes sends 3G-SDI as level B. No sends level A.' },
      { id: 'loop', n: 'Output 1 is loop', o: yn, d: 1, p: 4, what: 'Yes makes SDI OUTPUT 1 an active loop copy of the SDI input. No makes it the same as SDI OUTPUT 2.' }] },
    { id: 'f', n: 'Scaling', p: 4, items: [
      { id: 'fmt', n: 'Output Format', o: fmt, d: 5, sub: 1, no: 1, p: 5, lcd: { 5: 'HD 1080i59.94' }, what: 'The video format that the scaler makes. 28 formats, from SD to 3G 1080p.' },
      { id: 'ss', n: 'SD2SD ASPECT', o: sd2sd, d: 0, sub: 1, no: 1, p: 5, what: how('SD', 'SD') },
      { id: 'sh', n: 'SD2HD ASPECT', o: sd2hd, d: 0, sub: 1, no: 1, p: 5, what: how('SD', 'HD') },
      { id: 'hs', n: 'HD2SD ASPECT', o: hd2sd, d: 0, sub: 1, no: 1, p: 6, what: how('HD', 'SD') },
      { id: 'hh', n: 'HD2HD ASPECT', o: hd2hd, d: 0, sub: 1, no: 1, p: 6, what: how('HD', 'HD') },
      { id: 'psf', n: '1080i=1080psf', o: yn, d: 0, p: 6, what: 'Yes makes the converter treat a 1080i input as 1080psf. The two have the same structure, so it cannot tell them apart by itself.' },
      { id: 'filt', n: 'Horz Filter', o: ['Auto', 'None', 'Low', 'Medium', 'High'], d: 0, p: 6, what: 'Strength of the horizontal anti-aliasing filter in front of the scaler.' },
      { id: 'hf', n: 'Horizontal Flip', o: yn, d: 0, p: 6, what: 'Flips the picture horizontally. This works in the scaler.' },
      { id: 'vf', n: 'Vertical Flip', o: yn, d: 0, p: 6, what: 'Flips the picture vertically. This works in the scaler.' }] },
    { id: 'a', n: 'Audio', p: 7, items: [...Array(12)].map((_, i) => { const s = i < 8, q = s ? i + 1 : i - 7; return { id: 'a' + i, n: `${s ? 'SDI' : 'HDMI'} Out Pair ${q}`, o: pairs, d: q - 1, p: 7, what: `Chooses which incoming audio pair goes to pair ${q} of the ${s ? 'SDI' : 'HDMI'} output, or switches that pair off.` }; }) },
    { id: 'u', n: 'Setup', p: 8, items: [
      { id: 'def', n: 'Load Defaults', act: 1, p: 8, what: 'ENTER loads the default settings. The converter then goes back to Input Status.' },
      { id: 'off', n: 'LCD OFF TIME', o: time, d: 7, p: 8, what: 'How long after the last button press the light of the screen goes off.' },
      { id: 'b2s', n: 'BACK2STATUS TIME', o: time, d: null, p: 8, what: 'How long after the last button press the screen goes back to Input Status. The manual does not mark a default here.' },
      { id: 'save', n: 'AUTO SAVE', o: ['Yes', 'No'], d: 0, p: 8, what: 'Chooses whether changes are saved to memory when you make them.' }] }
  ];
  return { menus, first: 'S:3GB 1080p59.94', pic: PIC, find: id => menus.flatMap(m => m.items).find(i => i.id == id) };
})();
