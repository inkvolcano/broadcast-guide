/* Midas DL231: all text. Facts come from the official quick start guide.
   Page numbers are PDF pages: each PDF page of this guide shows two printed pages. */
const MAN = { url: 'https://cdn-media.empowertribe.com/4eced00ab33248619bf58ae8c80f9c31/QSG_MI_0606-ABT_DL231_WW.pdf', name: 'Official DL231 quick start guide (PDF)', date: 'file of June 2022', size: '10 MB', offset: 0 };
const SRC = [{ n: 'DL231 product page: photos (shape, colors and printed labels)', url: 'https://www.midasconsoles.com/en/products/0606-ABT' }];
const GROUPS = [{ id: 'front', n: 'Front: display and buttons' }, { id: 'lights', n: 'Front: lights' }, { id: 'io', n: 'Rear: inputs and outputs' }, { id: 'net', n: 'Rear: network, MIDI and service' }, { id: 'power', n: 'Power' }];
const CONTROLS = [
  { id: 'display', n: 'Display', g: 'front', what: 'Shows the model and the ID of the unit. In the menu it shows the settings.', spec: [['Type', '2 lines of 16 characters, blue backlight']], p: [8, 34], go: 'x/def', k: 'lcd screen' },
  { id: 'menu', n: 'Menu button', label: 'MENU', g: 'front', what: 'Hold it for about two seconds to open the menu. After that, each press goes up one level, and in the end out of the menu.', use: 'The unit leaves the menu by itself after about 20 seconds without a press.', p: [8, 9], go: 'x/def', try: [['Hold', 'hold'], ['Press', 'menu']] },
  { id: 'select', n: 'Select button', label: 'SELECT', g: 'front', what: 'Opens the menu on the display, or chooses the option on the display.', p: [8, 9], try: [['Press', 'select']] },
  { id: 'up', n: 'Up button', label: '↑', g: 'front', what: 'Scrolls through the menus or options.', p: [8, 9], try: [['Press', 'up']] },
  { id: 'down', n: 'Down button', label: '↓', g: 'front', what: 'Scrolls the other way through the menus or options.', p: [8, 9], try: [['Press', 'down']] },
  { id: 'psu', n: 'Power supply lights', label: 'psu 1, 2: +18V, -18V, +5V, +3.3V, +48V', g: 'lights', what: 'Watch the two power supplies. Each supply has five yellow lights, one for each voltage. A light is on when that voltage is there.', p: [8], k: 'led fault redundant' },
  { id: 'ethled', n: 'Ethernet control light', label: 'Ethernet control', g: 'lights', what: 'Shows the state of the Ethernet control port.', pos: [['Flashing', 'Active'], ['On', 'Connected'], ['Off', 'Not connected']], p: [8], k: 'led network' },
  { id: 'aesled', n: 'AES50 lights', label: 'AES50 audio X–A–Y, X–B–Y, ok, error', g: 'lights', what: 'Show the health of the four AES50 links.', pos: [['Green, ok', 'The link is good'], ['Red, error', 'There is a problem on that link']], p: [8], k: 'led sync link' },
  { id: 'in', n: 'Microphone and line inputs 1 to 24', label: 'A, B, C, 1-24', g: 'io', what: 'Twenty-four inputs. Behind each one are two Midas microphone preamps, one for side A and one for side B.', use: 'So two consoles can use the same microphone, each with its own gain.', spec: [['Connector', 'XLR female, balanced'], ['Gain', '-2.5 to +45 dB, steps of 2.5 dB'], ['Maximum level', '+24 dBu'], ['Impedance', '10 kΩ']], p: [7, 8, 36], k: 'microphone mic preamp split xlr' },
  { id: 'phantom', n: 'Phantom power lights', label: 'INPUT LED = +48V STATUS', g: 'io', what: 'A red light at each input. It is on when 48 V phantom power is on for that input.', p: [8], go: 'x/3/', k: '48v led' },
  { id: 'out', n: 'Line outputs 1 to 24', label: 'A, B, C, 1-24', g: 'io', what: 'Twenty-four balanced outputs. They can play preamps A, preamps B, or the audio that comes in on AES50 A or B.', spec: [['Connector', 'XLR male, balanced'], ['Maximum level', '+21 dBu'], ['Impedance', '50 Ω']], p: [7, 8, 36], go: 'x/2/', k: 'output analog split xlr' },
  { id: 'muteled', n: 'Mute lights', label: 'OUTPUT LED = MUTE STATUS', g: 'io', what: 'A red light at each output. It is on when that output is muted.', p: [8], k: 'led silent' },
  { id: 'mute', n: 'Mute button', label: 'MUTE all', g: 'io', what: 'Mutes all outputs at once when you hold it for longer than one second. It lights up while mute is on.', p: [8], k: 'silence patch cables' },
  { id: 'aes50', n: 'AES50 ports', label: 'AES50 audio X, Y (A) and X, Y (B)', g: 'net', what: 'Connect the splitter to two consoles. A and B each have two ports: X is the main one and Y is the spare. They carry audio and control both ways.', pos: [['Green pulsing, red off', 'Good audio and control, active link'], ['Green on, red off', 'Good audio and control, link on standby'], ['Green off, red on', 'No audio, the link has failed']], spec: [['Channels', '24 each way on A and 24 on B'], ['Connector', 'etherCON'], ['Cable', 'CAT5 or CAT5e, up to 100 m']], p: [7, 9, 36], go: 'x/1/', k: 'network redundant console cat5e' },
  { id: 'ether', n: 'Ethernet control port', label: 'Ethernet control', g: 'net', what: 'Allows control over Ethernet.', pos: [['Green on', 'Connected but not active'], ['Green flashing', 'Active'], ['Green off', 'Fault or no connection']], spec: [['Connector', 'etherCON'], ['Cable', 'CAT5e, up to 100 m']], p: [9], k: 'network remote' },
  { id: 'midi', n: 'MIDI sockets', label: 'MIDI thru, out, in', g: 'net', what: 'Connect a MIDI device. In receives, thru passes on what comes in, and out sends the MIDI from the connected Midas console.', spec: [['Connector', '5-pin DIN'], ['Works with', 'Midas consoles only']], p: [8, 36] },
  { id: 'diag', n: 'Diagnostics port', label: 'diagnostics', g: 'net', what: 'Lets a service technician connect a laptop.', warn: 'Only for service technicians.', spec: [['Connector', '9-pin D, female']], p: [8] },
  { id: 'boot', n: 'Boot mode switch and light', label: 'boot mode', g: 'net', what: 'Switches between normal use and a setup mode for service. The red light is on in the service mode.', warn: 'Only for service technicians.', p: [8] },
  { id: 'switches', n: 'Mains switches', g: 'power', what: 'Two switches behind a guard bar, one for each power supply.', use: 'The unit has two power supplies. One can take over from the other.', p: [9], k: 'power on off redundant' },
  { id: 'mains', n: 'Mains sockets', g: 'power', what: 'Two mains inputs, one for each power supply.', warn: 'Give each input its own wall socket.', spec: [['Mains', '100-240 V, 50-60 Hz'], ['Power use', 'less than 150 W']], p: [8, 9, 36], k: 'iec power redundant' },
];
const MENUS = { title: 'Display menu', intro: 'A working copy of the display and its four buttons. Hold MENU to start.', frame: 'menu.html', tabs: [
  { n: 'Menus', p: 9, what: 'Hold MENU for about two seconds to get in. The arrows scroll, SELECT opens or chooses, MENU goes back.', items: [
    { n: 'MicSplit ID', at: 'menu 1', what: 'Sets the network ID of the unit.', opts: '1 to 8', p: 34, go: 'x/0/' },
    { n: 'AES50 Sync', at: 'menu 2', what: 'Sets where AES50 A and AES50 B each take their clock from.', opts: 'Sync from A, Sync from B, Internal Sync', p: 34, go: 'x/1/' },
    { n: 'Output Source', at: 'menu 3', what: 'Chooses what the outputs on the rear play.', opts: 'MIC AMP A Input, MIC AMP B Input, AES A Input, AES B Input', p: 34, go: 'x/2/' },
    { n: '48 V Control', at: 'menu 4', what: 'Chooses which side controls phantom power.', opts: 'Control From A, Control From B', p: 34, go: 'x/3/' },
    { n: 'Sample Rate', at: 'menu 5', what: 'Sets the sample rate.', opts: '48k, 96k', p: 35, go: 'x/4/' },
    { n: 'AES50 Status', at: 'menu 6', what: 'Shows the status values of AES50 A and B and lets you clear them.', p: 35, go: 'x/5/' },
    { n: 'S/W Version', at: 'menu 7', what: 'Shows the software version.', p: 35, go: 'x/6/' },
    { n: 'Reset All', at: 'menu 8', what: 'Sets everything back to the factory values.', p: 9, go: 'x/7' }] },
] };
const GAPS = [
  'The guide shows two printed pages on each PDF page. The page numbers here are PDF pages.',
  'The product photo shows a purple display. The guide says that the backlight is blue, so the model is blue.',
  'The photo shows DL231 on the second line of the display. The guide leaves that line empty, and we follow the guide.',
  'The guide does not say which settings the unit has from the factory. The copy of the menu starts on the first option of each list.',
  'The menu pictures do not show what the arrows do past the first and last main menu. Here they stop there.',
  'The status values and the software version are the examples from the guide.',
  'The guide calls the housing 2U in one place. The specifications say 5U, and the photos agree.',
  'The Midas logos are shown as plain text.',
];
const TASKS = [
  { n: 'Choose what the outputs play', say: 'output source, analog split, send mic to second console, aes50 to analog', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 3 Output Source and press SELECT.', 'Press ↓ to the source you want and press SELECT.', 'Press MENU to leave the menu.'], c: ['menu', 'down', 'select', 'out'], go: 'x/2/', p: [34] },
  { n: 'Choose who controls phantom power', say: '48 volt, condenser microphone, which console', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 4 48V Control and press SELECT.', 'Press ↓ to Control From A or Control From B and press SELECT.'], c: ['menu', 'down', 'select', 'phantom'], go: 'x/3/', p: [34] },
  { n: 'Change the clock source', say: 'aes50 sync, word clock, two consoles, clicks', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 2 AES50 Sync and press SELECT.', 'Pick Channel A or Channel B and press SELECT.', 'Pick the clock and press SELECT.'], c: ['menu', 'down', 'select'], go: 'x/1/', p: [34] },
  { n: 'Change the sample rate', say: '48k 96k', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 5 Sample Rate and press SELECT.', 'Pick 48k or 96k and press SELECT.'], c: ['menu', 'down', 'select'], go: 'x/4/', p: [35] },
  { n: 'Set the ID of the unit', say: 'unit number, network id', steps: ['Hold MENU for about two seconds.', 'At 1 MicSplit ID, press SELECT.', 'Press ↓ to the number you want and press SELECT.'], c: ['menu', 'select', 'down', 'display'], go: 'x/0/', p: [34] },
  { n: 'Mute all outputs to change cables', say: 'silence outputs, patch, unplug, avoid pops', steps: ['Hold the MUTE button on the rear for longer than one second. It lights up while mute is on.'], c: ['mute'], p: [8] },
  { n: 'Set everything back to the factory values', say: 'factory reset, default settings', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 8 Reset All and press SELECT.'], c: ['menu', 'down', 'select'], go: 'x/7', p: [9, 35] },
];
