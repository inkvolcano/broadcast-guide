/* Midas DL16 and DL32: all text. Facts come from the two official quick start guides.
   Page numbers are PDF pages: each PDF page of these guides shows two printed pages. */
const CDN = 'https://cdn-media.empowertribe.com/', NOTE = 'The guides show two printed pages on each PDF page. The page numbers here are PDF pages.';
const MAN = {
  dl16: { url: CDN + '894b7cde815a4141b8d680ee4b6b1abe/QSG_MI_0606-ACJ_DL16_WW.pdf', name: 'Official DL16 quick start guide (PDF)', date: 'file of July 2024', size: '87 MB', offset: 0 },
  dl32: { url: CDN + '225d65092c484ec38ec47bca8bbd21bd/QSG_MI_0606-ACR_DL32_WW.pdf', name: 'Official DL32 quick start guide (PDF)', date: 'file of August 2023', size: '6 MB', offset: 0 },
};
const site = id => 'https://www.midasconsoles.com/en/products/' + id, CAD = n => ({ n: 'Behringer ' + n + ' CAD drawing, DXF: a box of the same size (depth and vents of the case only)', url: CDN + { S16: '957b365be9364245a00ff858a6e0676c/S16.dxf', S32: 'df928fbc70f649048f7c644ebab83118/S32.dxf' }[n] });
const SRC = {
  dl16: [{ n: 'DL16 product page: photos (shape, colors and the text In 1 on the display)', url: site('0606-ACJ') }, CAD('S16')],
  dl32: [{ n: 'DL32 product page: photos (shape and colors only)', url: site('0606-ACR') }, CAD('S32')],
};
const GROUPS = [{ id: 'front', n: 'Front: inputs and outputs' }, { id: 'panel', n: 'Front: buttons, lights and headphones' }, { id: 'net', n: 'Digital connections' }, { id: 'power', n: 'Power and service' }];
const CONTROLS = [
  /* DL16 */
  { m: ['dl16'], id: 'in', n: 'Inputs 1 to 16', label: 'IN 1-16', g: 'front', what: 'Sixteen microphone and line inputs with preamps designed by Midas. A Midas M series, Behringer X series or WING console can set them from a distance.', use: 'You can also set gain and phantom power of each input on the DL16 itself.', spec: [['Connector', 'XLR female'], ['Gain', '-2.5 to +45 dB'], ['Maximum level', '+23 dBu'], ['Impedance', '10 kΩ']], p: [6, 67], k: 'microphone mic preamp xlr' },
  { m: ['dl16'], id: 'phantom', n: 'Phantom power lights', g: 'front', what: 'A light next to each input. It is on when 48 V phantom power is on for that input.', p: [6], k: '48v led', try: [['Press 48 V', 'v48']] },
  { m: ['dl16'], id: 'out', n: 'Outputs 1 to 8', label: 'OUT 1-8', g: 'front', what: 'Eight balanced line outputs. They can feed the loudspeakers or the monitor mixes for the musicians.', use: 'Which console channels they play depends on the operation mode.', spec: [['Connector', 'XLR male'], ['Level', '+4 dBu nominal, +21 dBu maximum']], p: [6, 67], go: 'dl16/0', k: 'line output pa speaker' },
  { m: ['dl16'], id: 'gain', n: 'Gain button', label: 'GAIN', g: 'panel', what: 'Hold it and turn SELECT/ADJUST to set the preamp gain of the selected input.', spec: [['Range', '-2.5 to +45 dB']], p: [6], k: 'lower raise gain louder quieter level', go: 'dl16/ch', try: [['Hold or let go', 'hold:gain'], ['Turn SELECT/ADJUST', 'turn:1']] },
  { m: ['dl16'], id: 'v48', n: '48 V button', label: '48V', g: 'panel', what: 'Turns phantom power on for the selected microphone input.', p: [6], k: 'phantom power condenser', go: 'dl16/ch', try: [['Press', 'v48']] },
  { m: ['dl16'], id: 'config', n: 'Config button', label: 'CONFIG (HOLD)', g: 'panel', what: 'Hold it together with another control to reach the settings.', pos: [['Hold and turn SELECT/ADJUST', 'Changes the operation mode'], ['Hold and press SELECT/ADJUST', 'Turns stereo listening to the AES50 inputs on or off'], ['Hold while you switch the DL16 on', 'Starts the firmware update']], p: [6], go: 'dl16/0', k: 'mode setup firmware', try: [['Hold or let go', 'hold:config'], ['Turn SELECT/ADJUST', 'turn:1']] },
  { m: ['dl16'], id: 'adjust', n: 'Select/adjust knob', label: 'HEAD AMP SELECT/ADJUST', g: 'panel', what: 'Turn it to walk through the channels. With GAIN or CONFIG held, it sets the gain or the operation mode.', pos: [['Press', 'Steps between the 16 analog inputs (In), the 48 inputs from AES50 A (A) and the 48 inputs from AES50 B (b)'], ['Turn', 'Selects the channel']], p: [6], go: 'dl16/ch', k: 'encoder', try: [['Press', 'press'], ['Turn right', 'turn:1'], ['Turn left', 'turn:-1']] },
  { m: ['dl16'], id: 'display', n: 'Display', g: 'panel', what: 'Shows the selected channel and its gain, the splitter setting, or the sample rate when the DL16 is the clock master.', use: 'Pick a mode below to see what the display shows.', spec: [['Type', '4 digits, 7 segments']], p: [6, 67], go: 'dl16/0', try: [['Next mode', 'mode:1'], ['Previous mode', 'mode:-1']] },
  { m: ['dl16'], id: 'link', n: 'AES50 link lights', label: 'AES50 NETWORK LINK A, B', g: 'panel', what: 'Show the state of the two AES50 ports.', pos: [['Green', 'Connected and the clocks are in step'], ['Blinking red', 'Connected, but the clocks are not in step']], p: [6], k: 'sync word clock led' },
  { m: ['dl16'], id: 'status', n: 'Status lights', label: 'HA LOCKED, SN MASTER, SPLITTER, OUT +16, OUT +8', g: 'panel', what: 'Show the operation mode. HA LOCKED means that the console has blocked changes to the preamp gain.', p: [6, 8], go: 'dl16/0', try: [['Next mode', 'mode:1'], ['Previous mode', 'mode:-1']] },
  { m: ['dl16'], id: 'meter', n: 'Level meter', g: 'panel', what: 'Shows the signal level of the selected channel.', spec: [['Steps', 'SIG, -30, -18, -12, -9, -6, -3 dB, CLIP']], p: [6, 67] },
  { m: ['dl16'], id: 'monlevel', n: 'Monitoring level knob', label: 'MONITORING LEVEL', g: 'panel', what: 'Sets the volume of the headphone socket.', p: [6] },
  { m: ['dl16'], id: 'phones', n: 'Headphone socket', label: 'PHONES', g: 'panel', what: 'Lets you listen to one input, or to a stereo pair of digital inputs.', use: 'One input: press SELECT/ADJUST to choose the input group, then turn it to the channel. Stereo pair: hold CONFIG and press SELECT/ADJUST, then hold GAIN and turn SELECT/ADJUST to choose a pair from AES50 A.', spec: [['Connector', '1/4 inch TRS']], p: [6], k: 'listen solo jack' },
  { m: ['dl16'], id: 'aes50', n: 'AES50 ports A and B', label: 'AES50 A, B', g: 'net', what: 'Carry audio and MIDI to and from the console over one network cable. The second port lets you chain up to three DL16 units.', warn: 'Use shielded CAT5e cable with terminated ends.', spec: [['Channels', 'up to 48 in and 48 out per cable at 44.1 or 48 kHz, 24 bit'], ['Connector', 'Neutrik etherCON']], p: [6, 8, 67], go: 'dl16/0', k: 'supermac network cat5e daisy chain' },
  { m: ['dl16'], id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET', g: 'net', what: 'Sends 16 tracks to Behringer P16-M personal mixers or a P16-D distributor.', warn: 'This port gives no power.', spec: [['Cable', 'shielded CAT5']], p: [6, 67], go: 'dl16/0', k: 'p16 personal monitoring rj45' },
  { m: ['dl16'], id: 'adat', n: 'ADAT outputs', label: 'ADAT OUT 1-8, 9-16', g: 'net', what: 'Two optical connectors with 16 extra digital output channels. The operation mode decides which channels they carry.', use: 'A converter such as the Behringer ADA8200 turns them into analog outputs.', spec: [['Connector', '2 × Toslink, 8 channels each']], p: [6, 8, 67], go: 'dl16/0', k: 'optical toslink' },
  { m: ['dl16'], id: 'split', n: 'Splitter mode light', label: 'SPLITTER MODE INPUTS 1-16', g: 'net', what: 'Orange light on the rear for splitter mode.', p: [6, 67], go: 'dl16/3' },
  { m: ['dl16'], id: 'midi', n: 'MIDI in and out', label: 'MIDI IN, OUT', g: 'net', what: 'Pass MIDI to and from the console. They can also control preamp gain and phantom power from a distance.', use: 'Control by MIDI works only while no console controls the preamps over AES50. It uses MIDI channel 1.', spec: [['Connector', '5-pin DIN'], ['Gain of inputs 1 to 16', 'CC 80 to 95, value 0 to 19, steps of 2.5 dB'], ['Phantom power of inputs 1 to 16', 'CC 96 to 111, value 0 or 127']], p: [6, 11], k: 'control change remote' },
  { m: ['dl16'], id: 'power', n: 'Power switch and mains socket', label: 'POWER', g: 'power', what: 'Turns the unit on and off.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '45 W']], p: [6, 67] },
  { m: ['dl16'], id: 'usb', n: 'USB port', label: 'USB', g: 'power', what: 'Only for firmware updates.', use: 'Connect the DL16 while it is off, hold CONFIG, switch it on and run the firmware program on the computer.', spec: [['Connector', 'USB type B']], p: [6], k: 'firmware update' },
  /* DL32 */
  { m: ['dl32'], id: 'in', n: 'Inputs 1 to 32', label: 'IN 1-32', g: 'front', what: 'Thirty-two microphone and line inputs with preamps designed by Midas, set from the console.', spec: [['Connector', 'XLR female, balanced'], ['Maximum level', '+23.5 dBu'], ['Impedance', '10 kΩ']], p: [9, 13], k: 'microphone mic preamp xlr' },
  { m: ['dl32'], id: 'phantom', n: 'Phantom power lights', g: 'front', what: 'A light next to each input. It is on when 48 V phantom power is on for that channel.', p: [9], k: '48v led' },
  { m: ['dl32'], id: 'out', n: 'Outputs 1 to 16', label: 'OUT 1-16', g: 'front', what: 'Sixteen balanced outputs. They play channels 1 to 16 of AES50 port A.', spec: [['Connector', 'XLR male, balanced'], ['Level', '+21 dBu maximum']], p: [9, 13], go: 'dl32/0', k: 'line output pa speaker' },
  { m: ['dl32'], id: 'muteall', n: 'Mute All button', label: 'MUTE ALL', g: 'panel', what: 'Mutes all inputs, so you can plug and unplug cables safely while the loudspeakers are on.', use: 'Keep it pressed while you patch the inputs. The red light goes out shortly after you let go: then the inputs are live again.', p: [9] },
  { m: ['dl32'], id: 'sync', n: 'AES50 sync lights', label: 'AES50 SYNC A, B', g: 'panel', what: 'Show the clock state of the two AES50 ports.', pos: [['Green', 'In step'], ['Red', 'Connected, but not in step'], ['Off', 'Nothing connected']], p: [9], k: 'word clock led link' },
  { m: ['dl32'], id: 'aes50', n: 'AES50 ports A and B', label: 'AES50 A, B', g: 'net', what: 'Connect the DL32 to the console and to more stage boxes.', warn: 'The clock master, usually the digital mixer, must be on port A. More stage boxes go on port B.', spec: [['Channels', '2 × 48, both ways'], ['Cable', 'shielded CAT5e, etherCON ends, up to 100 m']], p: [9, 13], go: 'dl32/0', k: 'supermac network cat5e' },
  { m: ['dl32'], id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET', g: 'net', what: 'Sends AES50 channels 33 to 48 to a Behringer P16 personal monitoring system.', warn: 'This port gives no power.', spec: [['Cable', 'shielded CAT5, up to 75 m']], p: [9, 13], go: 'dl32/0', k: 'p16 personal monitoring' },
  { m: ['dl32'], id: 'adat', n: 'ADAT outputs', label: 'ADAT OUT', g: 'net', what: 'Send AES50 channels 17 to 32 to other equipment over optical cable.', spec: [['Connector', '2 × Toslink, 8 channels each']], p: [9, 13], go: 'dl32/0', k: 'optical toslink' },
  { m: ['dl32'], id: 'aesebu', n: 'AES/EBU outputs', label: 'AES/EBU OUT 13-14, 15-16', g: 'net', what: 'Two digital stereo outputs. They carry AES50 channels 13/14 and 15/16.', spec: [['Connector', 'XLR male, 110 Ω']], p: [9, 13], go: 'dl32/0', k: 'aes3 digital' },
  { m: ['dl32'], id: 'midi', n: 'MIDI in and out', label: 'MIDI IN, OUT', g: 'net', what: 'Pass MIDI to and from an M32 console.', spec: [['Connector', '5-pin DIN']], p: [9] },
  { m: ['dl32'], id: 'power', n: 'Power switch and mains socket', label: 'AC/POWER', g: 'power', what: 'Turns the unit on and off.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '55 W']], p: [9, 13] },
  { m: ['dl32'], id: 'usb', n: 'USB port', label: 'USB', g: 'power', what: 'Only for firmware updates from a computer.', spec: [['Connector', 'USB type B']], p: [9] },
];

/* Routing. Rows: XLR out, ADAT 1-8, 9-16, Ultranet 1-8, 9-16, AES50 A out (6 blocks), AES50 B out (6 blocks).
   Values: X = XLR in, A or B = AES50 in; the number is the block of eight channels, from 1. */
const std = 'A1 A3 A4 A5 A6 X1 X2 B1 B2 B3 B4 A1 A2 A3 A4 A5 A6', sp1 = 'A1 A3 A4 A5 A6 X1 X2 B1 B2 B3 B4 X1 X2 A1 A2 A5 A6';
const DL16 = [
  { n: 'Standard', d: '1-8', l: '', r: std, p: 6, w: 'The default. The 16 inputs go to AES50 A channels 1 to 16. AES50 B out is a copy of AES50 A in.' },
  { n: 'Standard, OUT +8', d: '9-16', l: '8', r: std.replace('A1', 'A2'), p: 6, w: 'As Standard, but the XLR outputs play AES50 A channels 9 to 16. For the second unit in a chain.' },
  { n: 'Standard, OUT +16', d: '17.24', l: '6', r: std.replace('A1', 'A3'), p: 6, w: 'As Standard, but the XLR outputs play AES50 A channels 17 to 24. For the third unit in a chain.' },
  { n: 'Split 1.3', d: 'SP1', l: 's', r: sp1, p: 7, w: 'Sends the 16 inputs to the first 16 channels of both AES50 A and AES50 B, for two consoles. For the first of three units.' },
  { n: 'Split 2.3', d: 'SP2.3', l: 's8', r: 'A4 A5 A6 A5 A6 X1 X2 B1 B2 B3 B4 A1 A2 X1 X2 A5 A6', p: 7, w: 'Sends the inputs to AES50 B channels 17 to 32 instead. For the second of three units with two consoles.' },
  { n: 'Split 3.3', d: 'SP3.3', l: 's6', r: 'B1 B3 B4 B5 B6 X1 X2 B1 B2 B3 B4 A1 A2 A3 A4 X1 X2', p: 7, w: 'Sends the inputs to AES50 B channels 33 to 48 instead. For the third of three units with two consoles.' },
  { n: 'Split 2.2', d: 'SP2.2', l: 's68', r: 'B1 B3 B4 B5 B6 X1 X2 B1 B2 B3 B4 A1 A2 X1 X2 A5 A6', p: 8, w: 'Sends the inputs to AES50 B channels 17 to 32. For the second of two units with two consoles.' },
  { n: 'Master 44.1', d: '44.1', l: 'm', r: std, p: 8, w: 'The DL16 is the word clock master at 44.1 kHz. The routing is the same as Standard.' },
  { n: 'Master 48', d: '48.0', l: 'm', r: std, p: 8, w: 'The DL16 is the word clock master at 48 kHz. The routing is the same as Standard.' },
  { n: 'Split Master 1.3, 44.1', d: 'S44.1', l: 'ms', r: sp1, p: 8, w: 'Word clock master at 44.1 kHz with the Split 1.3 routing.' },
  { n: 'Split Master 1.3, 48', d: 'S48.0', l: 'ms', r: sp1, p: 8, w: 'Word clock master at 48 kHz with the Split 1.3 routing.' },
  { n: 'Converter 44.1', d: 'C44.1', l: 'ms68', r: 'A1 X1 X2 X1 X2 X1 X2 B1 B2 B3 B4 X1 X2 A3 A4 A5 A6', p: 8, w: 'Sends the 16 inputs to all digital outputs at 44.1 kHz.' },
  { n: 'Converter 48', d: 'C48.0', l: 'ms68', r: 'A1 X1 X2 X1 X2 X1 X2 B1 B2 B3 B4 X1 X2 A3 A4 A5 A6', p: 8, w: 'Sends the 16 inputs to all digital outputs at 48 kHz.' },
];
const MENUS = { title: 'Front panel settings and routing', intro: 'Click through a working copy of the DL16 front panel, and see where each group of eight channels goes.', frame: 'menu.html', tabs: [
  { n: 'Front panel', m: ['dl16'], p: 6, what: 'The DL16 has no menu tree. All settings are made with three buttons and one knob.', items: [
    { n: 'Select a channel', at: 'display In, A or b', what: 'Turn SELECT/ADJUST to pick a channel. Press it to step between the analog inputs, the AES50 A inputs and the AES50 B inputs. The headphones follow your choice.', p: 6, go: 'dl16/ch' },
    { n: 'Preamp gain', at: 'hold GAIN', what: 'Hold GAIN and turn SELECT/ADJUST to set the gain of the selected input.', opts: '-2.5 to +45 dB', p: 6, go: 'dl16/gain' },
    { n: 'Phantom power', at: '48 V', what: 'Press 48 V to switch phantom power for the selected input. The red light next to the input shows it.', p: 6, go: 'dl16/ch' },
    { n: 'Stereo listening', at: 'hold CONFIG, press', what: 'Hold CONFIG and press SELECT/ADJUST to listen in stereo. Then hold GAIN and turn the knob to choose a pair from AES50 A. Repeat the first step to stop.', p: 6, go: 'dl16/stereo' }] },
  { n: 'Operation modes', m: ['dl16'], p: 6, what: 'Hold CONFIG and turn SELECT/ADJUST to change the mode.', items: DL16.map((s, i) => ({ n: s.n, at: 'display ' + s.d, what: s.w, p: s.p, go: 'dl16/' + i })) },
  { n: 'Chain and two consoles', m: ['dl16'], p: 8, what: 'Setups from the guide.', items: [
    { n: 'One DL16', what: 'Connect AES50 A to the console. All 16 inputs go to the console and 48 channels come back over the same cable.', p: 8, go: 'dl16/0' },
    { n: 'Three DL16 units', what: 'Chain the units over AES50. Set the second to OUT +8 and the third to OUT +16. That gives 48 inputs and 24 outputs on stage.', p: 9, go: 'dl16/1' },
    { n: 'Two consoles', what: 'Connect a second console to AES50 B of the last unit, for example for monitors or a broadcast mix. The console on AES50 A of the first unit controls gain and phantom power.', p: 9, go: 'dl16/3' }] },
  { n: 'DL32 outputs', m: ['dl32'], p: 12, items: [
    { n: 'Outputs 1-16 and AES/EBU', what: 'The XLR outputs carry AES50 A channels 1 to 16. The two AES/EBU outputs repeat channels 13 to 16.', p: 12, go: 'dl32/0' },
    { n: 'ADAT and Ultranet', what: 'ADAT carries AES50 A channels 17 to 32. Ultranet carries channels 33 to 48.', p: 12, go: 'dl32/0' },
    { n: 'DL32 with a DL16', what: 'Connect the DL16 to port B of the DL32. Its inputs arrive as 33 to 48, and its outputs can play channels 17 to 24.', warn: 'What each output plays is set on the M32, on the Routing page for AES50 outputs.', p: 8 },
    { n: 'Two M32 consoles', what: 'One DL32 can sit between a console at front of house and one at the side of the stage.', p: 8 }] },
] };
const GAPS = [
  { m: ['dl16'], t: 'Split 2.3: section 5.5 and Table 3 send the inputs to AES50 B channels 17 to 32. A note in section 5.7 says 33 to 48. We follow the table.' },
  { m: ['dl16'], t: 'The guide pictures the display for every operation mode and for a gain of 45.0. The text In 1 for input 1 comes from the product photo. For other channels and gains the display stays dark and the text explains the step.' },
  { m: ['dl16'], t: 'The guide does not say how far one click of the knob goes.' },
  { m: ['dl32'], t: 'The DL32 has no display or menu. Its settings are made on the console.' },
  { m: ['dl16'], t: 'The guide does not explain the fuse drawer in the mains socket.' },
  { m: ['dl32'], t: 'The front has a power light. The guide does not describe it.' },
  { m: ['dl32'], t: 'The routing tables in the guide still name the S32 in places. That is the Behringer model with the same connections.' },
  'The boxes carry Midas logos. We left them out and use plain text.',
];

/* Jobs in steps, for the search by task (CONVENTIONS.md). Pages of the guide of each model. */
const TASKS = [
  { m: ['dl16'], n: 'Set the gain of an input', say: 'lower gain, raise gain, too loud, distortion, clipping, microphone level', steps: ['Turn SELECT/ADJUST to the input.', 'Hold GAIN and turn SELECT/ADJUST.'], c: ['adjust', 'gain'], go: 'dl16/ch', p: [6] },
  { m: ['dl16'], n: 'Turn on phantom power', say: '48 volt, condenser microphone', steps: ['Turn SELECT/ADJUST to the input.', 'Press the 48 V button.'], c: ['adjust', 'v48', 'phantom'], go: 'dl16/ch', p: [6] },
  { m: ['dl16'], n: 'Listen to one input on headphones', say: 'solo, monitor, hear one microphone', steps: ['Press SELECT/ADJUST until the display shows In for the analog inputs, A for AES50 A or b for AES50 B.', 'Turn SELECT/ADJUST to the channel.', 'Set the volume with MONITORING LEVEL.'], c: ['adjust', 'phones', 'monlevel'], go: 'dl16/ch', p: [6] },
  { m: ['dl16'], n: 'Listen to a stereo pair on headphones', say: 'stereo monitoring', steps: ['Hold CONFIG and press SELECT/ADJUST.', 'Hold GAIN and turn SELECT/ADJUST to the pair from AES50 A.', 'Hold CONFIG and press SELECT/ADJUST again to stop.'], c: ['config', 'adjust', 'gain'], p: [6] },
  { m: ['dl16'], n: 'Change the operation mode', say: 'output 9-16, split, second stage box, output offset', steps: ['Hold CONFIG and turn SELECT/ADJUST. The STATUS lights show the mode.'], c: ['config', 'adjust', 'status'], go: 'dl16/0', p: [6] },
  { m: ['dl16'], n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Download the file from midasconsoles.com.', 'Connect the DL16 to the computer while it is off.', 'Hold CONFIG and switch the DL16 on.', 'Run the firmware program on the computer, wait until it is done and unplug the USB cable.'], c: ['config', 'usb', 'power'], p: [6] },
  { m: ['dl32'], n: 'Mute all inputs to change cables', say: 'silence inputs, unplug cables, avoid pops', steps: ['Press MUTE ALL and keep it pressed while you patch the cables.', 'Let go. The inputs are live again when the red light goes out.'], c: ['muteall'], p: [9] },
];
