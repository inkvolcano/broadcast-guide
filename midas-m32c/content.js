/* Midas M32C: all text. Facts come from the official user manual.
   Page numbers are PDF pages: each PDF page of this manual shows two printed pages. */
const MAN = { url: 'https://cdn-media.empowertribe.com/bfa1b15e166944dfbc932e8e19b3ecda/M32C_QSG_WW.pdf', name: 'Official M32C user manual (PDF)', date: 'file of September 2015', size: '9 MB', offset: 0 };
const SRC = [{ n: 'M32C product page: photos (shape, colors and printed labels)', url: 'https://www.midasconsoles.com/en/products/0604-AAC' }];
const GROUPS = [{ id: 'front', n: 'Front' }, { id: 'lights', n: 'Front: lights' }, { id: 'audio', n: 'Rear: monitoring and talkback' }, { id: 'net', n: 'Rear: network, stage boxes and computer' }, { id: 'power', n: 'Power' }];
const CONTROLS = [
  { id: 'lcd', n: 'Display', g: 'front', what: 'Shows the name M32C after you switch on. It shows other information when you choose scenes or change settings.', spec: [['Type', '128 x 64, with color backlight']], p: [6, 8, 17], go: 'start', k: 'screen lcd' },
  { id: 'select', n: 'Select knob', g: 'front', what: 'Moves through the menus on the display and changes the settings.', pos: [['Press', 'Opens the Setup pages, chooses a page or confirms a value'], ['Turn', 'Chooses a page, a value or the next scene'], ['Hold for 2 seconds', 'Opens scene select'], ['Hold for 5 seconds while locked', 'Unlocks the mixer'], ['Hold while you switch on', 'Updates the firmware from a USB drive']], p: [6, 8, 13], go: 'start', try: [['Turn left', 'turn:-1'], ['Turn right', 'turn:1'], ['Press', 'press'], ['Hold 2 seconds', 'hold']], k: 'encoder setup scene unlock firmware' },
  { id: 'usb', n: 'USB port', g: 'front', what: 'Takes a USB drive for firmware updates, for scenes and shows, and to play or record WAV files.', use: 'Use a drive with a FAT format. A recording can be up to 2 GB, about 3 hours of stereo.', p: [6, 13], go: 'setup/0', k: 'flash drive stick recorder wav' },
  { id: 'usbled', n: 'USB data light', label: 'USB/DATA', g: 'lights', what: 'Lights up when a USB drive is connected and its data has been read.', p: 6, k: 'led' },
  { id: 'netled', n: 'AES50 link lights', label: 'AES50 PORT A, B', g: 'lights', what: 'Show the state of the two AES50 ports.', pos: [['Green', 'In step'], ['Red', 'Sync error'], ['Off', 'Nothing connected']], p: 6, k: 'led sync network link' },
  { id: 'power', n: 'Power button', label: '⏻', g: 'power', what: 'Switches the mixer on and off.', p: 6, k: 'on off standby' },
  { id: 'monout', n: 'Monitoring outputs', label: 'MONITORING OUTPUT L, R', g: 'audio', what: 'Connect active monitor loudspeakers.', spec: [['Connector', '1/4 inch, balanced or unbalanced'], ['Maximum level', '+21 dBu'], ['Impedance', '50 Ω']], p: [6, 17], k: 'speakers control room' },
  { id: 'talkin', n: 'Talkback input', label: 'TALKBACK INPUT MIC', g: 'audio', what: 'Connects a dynamic talkback microphone.', warn: 'This input has no phantom power.', spec: [['Connector', '1/4 inch TRS'], ['Maximum gain', '+50 dB']], p: [6, 17], k: 'microphone' },
  { id: 'trim', n: 'Talkback trim knob', label: 'TRIM', g: 'audio', what: 'Sets the gain of the talkback microphone.', p: 6, k: 'gain level' },
  { id: 'aes50', n: 'AES50 ports A and B', label: 'AES50 B, A', g: 'net', what: 'Connect stage boxes such as the DL16, or other M32 mixers. Together they carry 96 channels each way.', use: 'The M32C has no microphone inputs of its own, except for talkback. The sound comes in through a stage box.', warn: 'Always use shielded CAT-5e cable, up to 100 m long.', p: [6, 7, 17], k: 'stage box dl16 dl32 microphone input' },
  { id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET PERSONAL MONITORING', g: 'net', what: 'Sends 16 channels to a P16 personal monitoring system.', warn: 'This port gives no power.', p: [6, 17], k: 'p16 headphones musicians' },
  { id: 'midi', n: 'MIDI in and out', label: 'MIDI IN, OUT', g: 'net', what: 'Receive and send MIDI commands.', spec: [['Connector', '5-pin DIN']], p: [6, 18] },
  { id: 'ethernet', n: 'Ethernet port', label: 'REMOTE ETHERNET', g: 'net', what: 'Lets a computer or iPad control the whole mixer over the network.', use: 'You mix with the M32-Edit program or the M32-Mix app. Set the address of the mixer in Setup first.', p: [6, 13], go: 'setup/5', k: 'ipad app remote control osc network' },
  { id: 'slot', n: 'USB audio card', label: 'EXPANSION SLOT, DN32-USB', g: 'net', what: 'Carries up to 32 channels each way between the mixer and a computer.', use: 'Change the number of channels on the Setup/Card screen of the control software.', spec: [['Connection', 'USB 2.0']], p: [6, 14], k: 'daw multitrack recording virtual sound check' },
  { id: 'mains', n: 'Mains socket', label: 'AC INPUT', g: 'power', what: 'Connects the mains cable.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '40 W']], p: 17, k: 'iec' },
];
const MENUS = { title: 'Display and SELECT knob', frame: 'menu.html', intro: 'Try the steps of the SELECT knob. The manual has no pictures of most displays, so we list what they show.', tabs: typeof CORE_SETUP == 'undefined' ? [] : [
  { n: 'Scenes', p: 8, what: 'Hold SELECT for 2 seconds to choose a scene.', items: [{ n: 'Scene select', at: 'hold SELECT for 2 seconds', what: 'Shows the current scene and the next one. Turn to choose the next scene and press to load it from the memory of the mixer.', p: 8, go: 'scene', k: 'recall load go' }] },
  { n: 'Setup', p: 8, what: 'Press SELECT to open Setup. Turn to choose a page and press to open it.', items: CORE_SETUP.map((x, i) => ({ n: x.n, what: x.what, opts: x.opts, p: 8, go: 'setup/' + i, k: x.k })) },
] };
const GAPS = [
  'The manual shows two printed pages on each PDF page. The page numbers here are PDF pages.',
  'All mixing is done in the M32-Edit program or the M32-Mix app. This guide does not cover their screens.',
  'The manual opens Setup with a press of SELECT on page 8, but with a press and hold on page 13. This guide follows page 8, the full table.',
  'The manual does not say how to leave Setup or scene select. Use Start again in the copy.',
  'The line drawing in the manual shows 07 and MixBus on the display, without explaining it. This guide shows the name from the product photo.',
  'The specifications name a Mute All light. No such light is on the photos or in the list of parts.',
  'The photos show the air holes in the sides only at an angle, so their exact place on the model is not certain.',
  'The Midas and Klark Teknik logos are shown as plain text.',
];
const TASKS = [
  { n: 'Load a scene', say: 'recall scene, change settings, next song', steps: ['Hold SELECT for 2 seconds.', 'Turn SELECT to the scene you want.', 'Press SELECT to load it.'], c: ['select', 'lcd'], go: 'scene', p: [8] },
  { n: 'Load a show from a USB drive', say: 'usb stick, import show file', steps: ['Plug the USB drive into the front.', 'Press SELECT, turn to Load Show and press again.', 'Turn to the show file and press to load it.'], c: ['usb', 'select'], go: 'setup/0', p: [8] },
  { n: 'Connect a computer or iPad', say: 'remote control, network, ip address, wifi, m32-edit, m32-mix app', steps: ['Connect the Ethernet port to your network.', 'Press SELECT, turn to IP Address and press again.', 'Set each of the four numbers: turn, then press.', 'Set the IP Mask in the same way, and the IP Gateway if you need it.', 'Enter the address of the mixer in the M32-Edit program or the M32-Mix app.'], c: ['ethernet', 'select'], go: 'setup/5', p: [13] },
  { n: 'Lock the mixer', say: 'prevent changes, secure, unlock, red display', steps: ['Press SELECT, turn to Lock and press again.', 'Turn SELECT to the right. The display turns red and shows LOCKED.', 'To unlock, hold SELECT for 5 seconds.'], c: ['select', 'lcd'], go: 'setup/8', p: [8] },
  { n: 'Change the sample rate', say: '44.1 48 khz, clock rate', steps: ['Press SELECT, turn to Clock Rate and press again.', 'Turn to 44.1 or 48 kHz and press to confirm.', 'Restart the M32C.'], c: ['select'], go: 'setup/3', p: [8] },
  { n: 'Change the clock source', say: 'sync, word clock, clicks, aes50', steps: ['Press SELECT, turn to Sync and press again.', 'Turn to INT, AES50 A or AES50 B and press to confirm.'], c: ['select', 'netled'], go: 'setup/4', p: [8] },
  { n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Put the firmware file in the main folder of a USB drive.', 'With the mixer off, plug the drive into the front.', 'Hold SELECT while you switch the mixer on.', 'Wait. The update takes 2 to 3 minutes longer than a normal start.'], c: ['usb', 'select', 'power'], p: [13] },
];
