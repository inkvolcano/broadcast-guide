/* Midas DL8: all text. Facts come from the official quick start guide.
   Page numbers are PDF pages: each PDF page of this guide shows two printed pages. */
const MAN = { url: 'https://cdn-media.empowertribe.com/69cd101469184e38985ff967f3c493ae/FACE-PRIN-PH1_MI_P0DM2_DL8_QSG_WW.pdf', name: 'Official DL8 quick start guide (PDF)', date: 'file of June 2022', size: '4 MB', offset: 0 };
const SRC = [{ n: 'DL8 product page: photos (shape, colors and printed labels)', url: 'https://www.midasconsoles.com/en/products/0606-ACX' }];
const OUTSEL = ['1–8', '9–16', '17–24'];
const GROUPS = [{ id: 'front', n: 'Front: inputs and outputs' }, { id: 'panel', n: 'Front: lights' }, { id: 'net', n: 'Digital connections' }, { id: 'power', n: 'Power and service' }];
const CONTROLS = [
  { id: 'in', n: 'Combo inputs 1 to 8', label: '1-8', g: 'front', what: 'Microphone and line inputs with Midas PRO preamps. Each takes a balanced XLR plug or a 1/4 inch plug.', use: 'The inputs reach the console on AES50 A channels 1 to 8.', p: [10, 15], k: 'microphone mic preamp xlr jack combo' },
  { id: 'out', n: 'Outputs 1 to 8', label: 'OUT 1-8', g: 'front', what: 'Eight balanced XLR outputs. The OUT switch on the left side decides which console channels they play.', spec: [['Connector', 'XLR male, balanced']], p: [10, 15], go: 'dl8/0', k: 'line output pa speaker' },
  { id: 'powerled', n: 'Power light', g: 'panel', what: 'Lights when the unit is on.', p: [10], k: 'led' },
  { id: 'sync', n: 'AES50 lights', label: 'AES50 A, B', g: 'panel', what: 'Show the state of the two AES50 ports.', pos: [['Green', 'Connected and in step'], ['Red', 'Connected, but not in step']], p: [10], k: 'word clock led link' },
  { id: 'ultranet', n: 'Ultranet ports', label: 'ULTRANET PERSONAL MONITORING', g: 'net', what: 'Connect up to two P16-M personal mixers directly. They carry AES50 A channels 33 to 48.', use: 'The ports also power the mixers, so these need no power supply of their own.', p: [10, 15], go: 'dl8/0', k: 'p16 rj45 personal monitoring' },
  { id: 'aes50', n: 'AES50 ports A and B', label: 'AES50-A PoE/SYNC IN, AES50-B', g: 'net', what: 'Connect the DL8 to the console and to more stage boxes. The ports are on the left side. Port A can also power the DL8 from a compatible Midas hub.', use: 'A second DL8 goes on port B. Its inputs then reach the console on AES50 A channels 9 to 16.', warn: 'The clock master, usually the digital mixer, must be on port A. More stage boxes go on port B. Use shielded cable only.', spec: [['Cable', 'shielded CAT5e with etherCON ends, up to 80 m'], ['Power over Ethernet', 'on port A']], p: [10, 15, 20], go: 'dl8/0', k: 'supermac network cat5e poe hub4' },
  { id: 'outsel', n: 'Output select switch', label: 'OUT', g: 'net', what: 'Chooses which eight channels of AES50 A appear at the XLR outputs.', use: 'With more than one stage box, give each box its own group.', pos: [['1–8', 'Outputs play AES50 A channels 1 to 8'], ['9–16', 'Outputs play AES50 A channels 9 to 16'], ['17–24', 'Outputs play AES50 A channels 17 to 24']], p: [10, 15], go: 'dl8/0', try: [['1–8', 'out:0'], ['9–16', 'out:1'], ['17–24', 'out:2']] },
  { id: 'power', n: 'Power switch and mains socket', label: 'AC POWER', g: 'power', what: 'Turns the unit on and off. It is on the right side.', use: 'Mains is not needed when a compatible Midas hub powers the DL8 over AES50 A.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '35 W']], p: [9, 10, 20] },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'power', what: 'Only for firmware updates from a computer.', spec: [['Connector', 'USB type B']], p: [10], k: 'firmware update' },
];
const MENUS = { title: 'Output switch and channels', intro: 'Pick a switch position to see which channels the outputs play.', frame: 'menu.html', tabs: [
  { n: 'Output switch', p: 15, items: [
    { n: 'OUT 1–8', what: 'Outputs 1 to 8 play AES50 A channels 1 to 8.', p: 15, go: 'dl8/0' }, { n: 'OUT 9–16', what: 'Outputs 1 to 8 play AES50 A channels 9 to 16.', p: 15, go: 'dl8/1' }, { n: 'OUT 17–24', what: 'Outputs 1 to 8 play AES50 A channels 17 to 24.', p: 15, go: 'dl8/2' }] },
  { n: 'More boxes', p: 15, items: [
    { n: 'Two DL8 units', what: 'Connect the second DL8 to AES50 B of the first. Its inputs move up by 8 channels, so the console gets them as 9 to 16. Set its OUT switch to 9–16 to give it its own outputs.', p: 15, go: 'dl8/1' },
    { n: 'Clock and Ultranet', what: 'The clock always comes in on AES50 A. Ultranet always carries AES50 A channels 33 to 48.', p: 15 },
    { n: 'Without mains power', what: 'The guide shows a stage with DL8 boxes that a HUB4 powers over AES50 A. No mains is needed on stage.', p: 9 }] },
] };
const GAPS = [
  'The guide shows two printed pages on each PDF page. The page numbers here are PDF pages.',
  'The DL8 has no display or menu. The only setting on the box is the output switch.',
  'The guide gives no levels or impedances for the inputs and outputs. We left them out.',
  'The Midas logos on the front and rear are left out or shown as plain text.',
  'The rack mounting ears on one of the product photos are not in the model.',
];
const TASKS = [
  { n: 'Choose which console channels the outputs play', say: 'output 9-16, second stage box, output offset', steps: ['Set the OUT switch on the left side to 1–8, 9–16 or 17–24.'], c: ['outsel', 'out'], go: 'dl8/0', p: [15] },
  { n: 'Add a second DL8', say: 'chain two stage boxes, daisy chain, more inputs', steps: ['Connect AES50 A of the second DL8 to AES50 B of the first one.', 'Set the OUT switch of the second DL8 to 9–16.', 'Find its inputs on the console on AES50 channels 9 to 16.'], c: ['aes50', 'outsel'], go: 'dl8/1', p: [15] },
  { n: 'Run the DL8 without a mains socket', say: 'poe power, no power on stage, hub4', steps: ['Connect AES50 A to a compatible Midas hub, such as the HUB4.'], c: ['aes50'], p: [9, 10] },
  { n: 'Connect personal mixers', say: 'p16, in-ear monitoring, musicians own mix', steps: ['Plug up to two P16-M mixers into the ULTRANET ports. The ports also power them.', 'On the console, send the channels for them to AES50 A channels 33 to 48.'], c: ['ultranet'], p: [10, 15] },
];
