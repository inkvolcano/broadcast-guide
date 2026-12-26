/* Midas DL151 to DL155: all text. Facts come from the official DL150 Series user manual. PDF pages are the printed pages. */
const CDN = 'https://cdn-media.empowertribe.com/';
const MAN = { url: CDN + '748621517896417dbde95612c9f9db1f/DL152_P0AUA_MANUAL_EN.pdf', name: 'Official DL150 Series user manual (PDF)', date: 'file of January 2014', size: '7 MB', offset: 0 };
const site = (n, id) => [{ n: n + ' product page: photos (shape, colors and printed labels)', url: 'https://www.midasconsoles.com/en/products/' + id }];
const SRC = { dl151: site('DL151', '0606-ABO'), dl152: site('DL152', '0606-ABP'), dl153: site('DL153', '0606-ABQ'), dl154: site('DL154', '0606-ABR'), dl155: site('DL155', '0606-ABS') };
const GROUPS = [{ id: 'front', n: 'Front: display and buttons' }, { id: 'lights', n: 'Front: lights' }, { id: 'io', n: 'Rear: inputs and outputs' }, { id: 'net', n: 'Rear: network and service' }, { id: 'power', n: 'Power' }];
const IN = ['dl151', 'dl153', 'dl154', 'dl155'], OUT = ['dl152', 'dl153', 'dl154', 'dl155'];
const inSpec = [['Connector', 'XLR female, balanced'], ['Maximum level', '+21 dBu at unity gain, +24 dBu at -2.5 dB gain'], ['Impedance', '10 kΩ'], ['Gain', 'steps of 2.5 dB']], outSpec = [['Connector', 'XLR male, balanced'], ['Maximum level', '+21 dBu into 600 Ω'], ['Impedance', '50 Ω']];
const inp = (m, a, where) => ({ m: [m], id: 'in', n: a + ' microphone and line inputs', label: where, g: 'io', what: `${a} inputs with Midas microphone preamps, each with 48 V phantom power that you can switch.`, use: 'The console sets them from a distance.', spec: inSpec, p: [7, 11, 16], k: 'microphone mic preamp xlr gain' });
const out = (m, a, where) => ({ m: [m], id: 'out', n: a + ' line outputs', label: where, g: 'io', what: `${a} balanced line outputs.`, spec: outSpec, p: [7, 11, 16], k: 'output pa speaker amplifier xlr' });
const CONTROLS = [
  { id: 'display', n: 'Display', g: 'front', what: 'Shows the model and the ID of the unit. In the menu it shows the settings.', spec: [['Type', '2 lines of 16 characters, blue backlight']], p: [10, 15], go: 'x/def', k: 'lcd screen' },
  { id: 'menu', n: 'Menu button', label: 'MENU', g: 'front', what: 'Hold it for about two seconds to open the menu. After that, each press goes up one level, and in the end out of the menu.', use: 'The unit leaves the menu by itself after about 20 seconds without a press.', p: [10, 13], go: 'x/def', try: [['Hold', 'hold'], ['Press', 'menu']] },
  { id: 'select', n: 'Select button', label: 'SELECT', g: 'front', what: 'Opens the menu on the display, or chooses the option on the display.', p: [10, 13], try: [['Press', 'select']] },
  { id: 'up', n: 'Up button', label: '↑', g: 'front', what: 'Scrolls through the menus or options.', p: [10, 13], try: [['Press', 'up']] },
  { id: 'down', n: 'Down button', label: '↓', g: 'front', what: 'Scrolls the other way through the menus or options.', p: [10, 13], try: [['Press', 'down']] },
  { id: 'psu', n: 'Power supply lights', label: 'psu +18V, -18V, +5V, +3.3V, +48V', g: 'lights', what: 'One yellow light for each supply voltage in the unit. It is on when that voltage is there.', p: [10], k: 'led fault' },
  { id: 'ethled', n: 'Ethernet control light', label: 'Ethernet control', g: 'lights', what: 'Shows the state of the Ethernet control port.', pos: [['Flashing', 'Active'], ['On', 'Connected'], ['Off', 'Not connected']], p: [10], k: 'led network' },
  { id: 'aesled', n: 'AES50 lights', label: 'AES50 audio 1, 2, ok, error', g: 'lights', what: 'Show the health of the two AES50 links.', pos: [['Green, ok', 'The link is good'], ['Red, error', 'There is a problem on that link']], p: [10], k: 'led sync link' },
  inp('dl151', 'Twenty-four', 'A, B, C 1-8'), inp('dl153', 'Sixteen', 'A, B 1-8'), inp('dl154', 'Eight', 'C 1-8'), inp('dl155', 'Eight', 'A 1-8'),
  { m: IN, id: 'phantom', n: 'Phantom power lights', g: 'io', what: 'A red light at each input. It is on when 48 V phantom power is on for that input.', p: [11], k: '48v led' },
  out('dl152', 'Twenty-four', 'A, B, C 1-8'), out('dl153', 'Eight', 'C 1-8'), out('dl154', 'Sixteen', 'A, B 1-8'), out('dl155', 'Eight', 'B 1-8'),
  { m: ['dl155'], id: 'aesin', n: 'AES3 digital inputs', label: 'C, AES3 1-2 to 7-8', g: 'io', what: 'Four connectors that bring in eight channels of AES3 (AES/EBU) digital audio, two on each.', spec: [['Connector', 'XLR female'], ['Impedance', '110 Ω']], p: [7, 11, 16], k: 'aes/ebu digital' },
  { m: ['dl155'], id: 'aesout', n: 'AES3 digital outputs', label: 'C, AES3 1-2 to 7-8', g: 'io', what: 'Four connectors that send out eight channels of AES3 (AES/EBU) digital audio, two on each.', spec: [['Connector', 'XLR male']], p: [7, 11, 16], k: 'aes/ebu digital' },
  { m: OUT, id: 'muteled', n: 'Mute lights', g: 'io', what: 'A red light at each output. It is on when that output is muted.', p: [11], k: 'led silent' },
  { id: 'aes50', n: 'AES50 ports 1 and 2', label: 'AES50 audio 1, 2', g: 'net', what: 'Connect the unit to the console over a network cable. They carry audio and control, and have their own status lights.', spec: [['Connector', 'Neutrik etherCON'], ['Cable', 'CAT5 or CAT5e, up to 100 m']], p: [7, 11, 16], k: 'network cat5e snake console' },
  { id: 'ether', n: 'Ethernet control port', label: 'Ethernet control', g: 'net', what: 'Rugged network port for Ethernet control, with its own status lights.', spec: [['Connector', 'Neutrik etherCON']], p: [11, 12], k: 'network remote' },
  { id: 'diag', n: 'Diagnostics port', label: 'diagnostics', g: 'net', what: 'Only for service technicians.', spec: [['Connector', '9-pin D, female']], p: [11, 16] },
  { id: 'boot', n: 'Boot mode switch', label: 'boot mode', g: 'net', what: 'Switches between normal use and a setup mode for service.', warn: 'Only for service technicians.', p: [11] },
  { id: 'power', n: 'Mains socket and power switch', g: 'power', what: 'Turns the unit on and off.', spec: [['Mains', '100-240 V, 50-60 Hz'], ['Power use', 'less than 150 W']], p: [11, 16], k: 'iec on off' },
  { m: ['dl155'], id: 'aesinled', n: 'AES3 input lights', g: 'io', what: 'A green light at each AES3 input, seen on the product photo. The manual does not explain it.', p: [8], k: 'led' },
];
const MENUS = { title: 'Display menu', intro: 'A working copy of the display and its four buttons. Hold MENU to start.', frame: 'menu.html#dl151', tabs: [
  { n: 'Menus', p: 13, what: 'Hold MENU for about two seconds to get in. The arrows scroll, SELECT opens or chooses, MENU goes back.', items: [
    { n: 'AES clock', at: 'menu 1', what: 'Chooses the clock source of the unit: internal or external.', opts: 'Internal clock, External clock', p: 14, go: 'x/0/' },
    { n: 'Set ID', at: 'menu 2', what: 'Sets the network ID of the unit. The default screen shows it at the end of the bottom line.', opts: '1 to 18, or Unchanged', p: 14, go: 'x/1/' },
    { n: 'CBMA version', at: 'menu 3', what: 'Shows the CBMA version number of the unit.', p: 15, go: 'x/2/' },
    { n: 'Software version', at: 'menu 4', what: 'Shows the software version of the unit.', p: 15, go: 'x/3/' }] },
] };
const GAPS = [
  'The manual writes DL15x on the display. The product photos show the real model name, so we show that.',
  'The product photos show a purple display. The manual says that the backlight is blue and pictures it in blue, so the model is blue.',
  'The menu flowchart does not show what the arrows do past the first and last main menu. Here they stop there.',
  'The software and CBMA version numbers are the examples from the manual.',
  'Channel gain and phantom power have no menu on the unit. The manual says that the console can set everything, but does not show those pages.',
  'The Midas logos are shown as plain text. The approval marks on the rear are left out.',
];
const TASKS = [
  { n: 'Change the clock source', say: 'aes50 sync, internal external clock, word clock, no lock', steps: ['Hold MENU for about two seconds.', 'At 1 AES clock, press SELECT.', 'Press ↓ until the display shows the source you want. It flashes.', 'Press SELECT. The line stops flashing.', 'Press MENU until you are back at the default screen.'], c: ['menu', 'select', 'down'], go: 'x/0/', p: [14] },
  { n: 'Set the ID of the unit', say: 'unit number, network id, console does not find the box', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 2 Set ID and press SELECT.', 'Press ↓ until the display shows the number you want. It flashes.', 'Press SELECT and wait until the unit has saved it.', 'Press MENU to leave the menu. The default screen shows the new number.'], c: ['menu', 'select', 'down', 'display'], go: 'x/1/', p: [14] },
  { n: 'See the software version', say: 'firmware version', steps: ['Hold MENU for about two seconds.', 'Press ↓ to 4 Software Vers. and press SELECT.'], c: ['menu', 'select', 'down'], go: 'x/3/', p: [13, 15] },
  { n: 'Check why there is no connection with the console', say: 'no audio, aes50 error, red light, link failed', steps: ['Look at the AES50 lights on the front. Green ok means a good link, red error means a problem on that link.', 'Look at the psu lights. All supply voltages must be on.'], c: ['aesled', 'psu', 'aes50'], p: [10] },
];
