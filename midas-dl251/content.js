/* Midas DL251 and DL252: all text. Facts come from the official user manual.
   Page numbers are PDF pages: each PDF page of this manual shows two printed pages. */
const MAN = { url: 'https://cdn-media.empowertribe.com/b10b636f57ea4a0083845fc7e37fbe96/M_MI_0606-AAU_DL251-DL252_WW.pdf', name: 'Official DL251 and DL252 user manual (PDF)', date: 'file of July 2024', size: '11 MB', offset: 0 };
const site = (n, id) => [{ n: n + ' product page: photos (shape, colors and printed labels)', url: 'https://www.midasconsoles.com/en/products/' + id }];
const SRC = { dl251: site('DL251', '0606-AAU'), dl252: site('DL252', '0606-AAY') };
const GROUPS = [{ id: 'front', n: 'Front: settings' }, { id: 'lights', n: 'Front: lights' }, { id: 'io', n: 'Rear: inputs and outputs' }, { id: 'net', n: 'Rear: network, MIDI and service' }, { id: 'power', n: 'Power' }];
const cyc = 'Press the round button until the light of the option you want is on.';
const inp = (m, a, l) => ({ m: [m], id: 'in', n: a + ' microphone and line inputs', label: l, g: 'io', what: `${a} inputs with Midas microphone preamps.`, use: 'If you mute all outputs with the MUTE button, the preamps are cut off from AES50 too.', spec: [['Connector', 'XLR female'], ['Gain', '-2.5 to +45 dB, steps of 2.5 dB']], p: [6, 19, 28], k: 'microphone mic preamp xlr gain' });
const out = (m, a, l) => ({ m: [m], id: 'out', n: a + ' line outputs', label: l, g: 'io', what: `${a} line outputs.`, spec: [['Connector', 'XLR male']], p: [6, 19, 28], k: 'output pa speaker amplifier xlr' });
const CONTROLS = [
  { id: 'idsel', n: 'ID select', label: 'ID select 1-4', g: 'front', what: 'Sets the ID number of the unit. The system uses it to tell this unit from others like it.', use: cyc + ' Pick the same ID as on the configuration page of the console.', pos: [['1, 2, 3, 4', 'The light that is on shows the present ID']], p: [10, 16, 25], go: 'idsel', k: 'unit number network', try: [['Press', 'idsel']] },
  { id: 'mode', n: 'Control mode', label: 'control mode', g: 'front', what: 'Tells the unit what it works with.', use: cyc, pos: [['mode 1', 'The unit is connected to a console'], ['mode 2', 'The unit is part of a snake']], p: [10, 16], go: 'mode', k: 'snake console', try: [['Press', 'mode']] },
  { id: 'clock', n: 'Clock', label: 'clock int, ext', g: 'front', what: 'Chooses where the unit takes its clock from.', use: cyc, pos: [['int', 'The unit uses its own clock, for when it is the clock master'], ['ext', 'The unit follows the clock that comes in on AES50, usually from the Midas console']], p: [16, 25], go: 'clock', k: 'sync word clock master aes50', try: [['Press', 'clock']] },
  { id: 'rate', n: 'Sample rate', label: 'sample rate 96kHz, 48kHz', g: 'front', what: 'Sets the sample rate.', use: cyc, pos: [['96kHz', 'For use with a Midas console'], ['48kHz', 'For use in a snake']], p: [10, 16, 28], go: 'rate', k: '48k 96k', try: [['Press', 'rate']] },
  { id: 'psu', n: 'Power supply lights', label: 'psu 1, 2: +18V, -18V, +5V, +3.3V, +48V', g: 'lights', what: 'Watch the two power supplies. Each supply has five yellow lights, one for each voltage. All must be on after you switch the unit on.', p: [10, 16], k: 'led fault redundant' },
  { id: 'ethled', n: 'Ethernet control light', label: 'Ethernet control', g: 'lights', what: 'Shows the state of the Ethernet control port.', pos: [['Flashing', 'Active'], ['On', 'Connected'], ['Off', 'Not connected']], p: [16], k: 'led network' },
  { id: 'aesled', n: 'AES50 lights', label: 'AES50 audio 1, 2, 3, ok, error', g: 'lights', what: 'Show the health of the three AES50 links.', pos: [['Green, ok', 'The link is good'], ['Red, error', 'There is a problem on that link']], p: [16], k: 'led sync link' },
  inp('dl251', 'Forty-eight', 'A-F, 1-48'), inp('dl252', 'Sixteen', 'A, B, 1-16'),
  { id: 'phantom', n: 'Phantom power lights', label: 'INPUT LED = ‘+48V’ STATUS', g: 'io', what: 'A red light at each input. It is on when 48 V phantom power is on for that input.', p: [19], k: '48v led' },
  out('dl251', 'Sixteen', 'A, B, 1-16'), out('dl252', 'Forty-eight', 'A-F, 1-48'),
  { id: 'muteled', n: 'Mute lights', label: 'OUTPUT LED = ‘MUTE’ STATUS', g: 'io', what: 'A red light at each output. It is on when that output is muted.', p: [19], k: 'led silent' },
  { id: 'mute', n: 'Mute button', label: 'MUTE all', g: 'io', what: 'Mutes all outputs at once, so you can patch safely. It also cuts off the preamps from AES50.', use: 'Hold it for one second. It lights up while mute is on. Mute ends half a second after you let go.', p: [6, 27], k: 'silence patch cables' },
  { id: 'aes50', n: 'AES50 ports 1, 2 and 3', label: 'AES50 audio 1, 2, 3', g: 'net', what: 'Connect the unit to the console or the snake. One of the three can be a spare cable.', spec: [['Connector', 'etherCON']], p: [6, 10, 19, 25], k: 'network redundant snake cat5e' },
  { id: 'ether', n: 'Ethernet control port', label: 'Ethernet control', g: 'net', what: 'Allows control over Ethernet, for example from a computer when the unit is part of a snake.', spec: [['Connector', 'etherCON'], ['Cable', 'CAT5e, up to 100 m']], p: [6, 10], k: 'network remote computer' },
  { id: 'midi', n: 'MIDI sockets', label: 'MIDI thru, out, in', g: 'net', what: 'Connect a MIDI device, such as a keyboard.', spec: [['Connector', '5-pin DIN'], ['Works with', 'Midas consoles only']], p: [6, 10, 25] },
  { id: 'diag', n: 'Diagnostics port', label: 'diagnostics', g: 'net', what: 'Lets service technicians test the unit.', warn: 'Only for service technicians.', p: [6] },
  { id: 'boot', n: 'Boot mode button and light', label: 'boot mode', g: 'net', what: 'A recessed button that switches between normal use and a setup mode for service.', warn: 'Only for service technicians.', p: [6, 27] },
  { id: 'switches', n: 'Mains switches', g: 'power', what: 'Two switches behind a guard bar, one for each power supply.', warn: 'Press them one after the other, never at the same time.', p: [10], k: 'power on off redundant' },
  { id: 'mains', n: 'Mains sockets', label: 'SUPPLY VOLTAGE', g: 'power', what: 'Two mains inputs, one for each power supply. The supplied plugs lock in place.', use: 'To take a plug out, release its lock first. Pull the plug, not the cable.', warn: 'Give each input its own wall socket. Unplug both cables to make the unit free of power.', spec: [['Mains', '100-240 V, 50-60 Hz'], ['Power use at 230 V', '110 W with both supplies']], p: [10, 28], k: 'iec power redundant volex' },
];
const MENUS = { title: 'Front panel settings', intro: 'A working copy of the four settings on the front. Press a round button to go to the next option.', frame: 'menu.html', tabs: [
  { n: 'Settings', p: 16, what: 'The unit has no display. Each round button steps through its options, and a light shows the choice.', items: [
    { n: 'ID select', what: 'Sets the ID number of the unit.', opts: '1, 2, 3, 4', p: 16, go: 'idsel' }, { n: 'Control mode', what: 'Mode 1 for a console, mode 2 for a snake.', opts: 'mode 1, mode 2', p: 16, go: 'mode' },
    { n: 'Clock', what: 'Own clock, or the clock from AES50.', opts: 'int, ext', p: 16, go: 'clock' }, { n: 'Sample rate', what: 'Sets the sample rate.', opts: '96kHz, 48kHz', p: 16, go: 'rate' }] },
] };
const GAPS = [
  'The manual shows two printed pages on each PDF page. The page numbers here are PDF pages.',
  'The manual does not say which options are on from the factory. The model starts with ID 1, mode 1, ext and 96kHz.',
  'The manual gives no use for the small hole and the red light next to the boot mode button of these models.',
  'The Midas logos are shown as plain text. The warning texts on the rear are left out.',
];
const TASKS = [
  { n: 'Set up the unit for a Midas console', say: 'first setup, connect stage box, configure', steps: ['Set ID select to the same ID as on the configuration page of the console.', 'Set control mode to mode 1.', 'Set clock to ext, so the unit follows the console.', 'Set sample rate to 96kHz.', 'Check that the green ok lights of AES50 audio are on.'], c: ['idsel', 'mode', 'clock', 'rate', 'aesled'], go: 'idsel', p: [16, 25, 28] },
  { n: 'Change the clock source', say: 'internal external clock, sync, clicks, master', steps: ['Press the round button in the clock field until int or ext is lit.'], c: ['clock'], go: 'clock', p: [16] },
  { n: 'Change the sample rate', say: '48k 96k', steps: ['Press the round button in the sample rate field until 96kHz or 48kHz is lit.'], c: ['rate'], go: 'rate', p: [16] },
  { n: 'Mute all outputs to change cables', say: 'silence outputs, patch on stage, avoid pops', steps: ['Hold the MUTE button on the rear for one second. It lights up.', 'Change the cables while you hold it.', 'Let go. The outputs come back after half a second.'], c: ['mute'], p: [27] },
  { n: 'Switch the unit on', say: 'power on, start', steps: ['Switch on the two mains switches one after the other.', 'Check at the front that all psu lights are on.'], c: ['switches', 'psu'], p: [10] },
];
