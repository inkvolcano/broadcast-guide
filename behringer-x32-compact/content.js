/* Behringer X32 COMPACT and X32 PRODUCER: all text. Each model has its own user manual, and each page number belongs to that manual. */
const CDN = 'https://cdn-media.empowertribe.com/', site = id => 'https://www.behringer.com/en/products/' + id;
const MAN = {
  compact: { url: XMAN.compact, name: 'Official X32 COMPACT user manual (PDF)', date: '2016', size: '74 pages', offset: 0 },
  producer: { url: XMAN.producer, name: 'Official X32 PRODUCER user manual (PDF)', date: '2013', size: '74 pages', offset: 0 },
};
const SRC = {
  compact: [{ n: 'X32 COMPACT product page: photos (shape and colors only)', url: site('0603-AAB') }],
  producer: [{ n: 'X32 PRODUCER product page: photos (shape and colors only)', url: site('0603-ADP') }, { n: 'X32 PRODUCER CAD drawing, DXF (shape and sizes only)', url: CDN + 'c4dbba254953a595d0e8e40942b0b104/0603-ADP%28X32%20PRODUCER%29_2026-01-13_Rev.00.dxf' }],
};
const CO = ['compact'], PR = ['producer'];
const GROUPS = [
  { id: 'strip', n: 'Channel strip', about: 'Knobs and buttons for the one channel you have selected.' },
  { id: 'input', n: 'Input channels', about: 'Eight identical fader strips. The layer buttons change which channels they control.' },
  { id: 'display', n: 'Main display', about: 'The main screen, its knobs and its buttons.' },
  { id: 'mon', n: 'Talkback, monitoring and USB' },
  { id: 'bus', n: 'Groups, buses and main', about: 'Eight strips for DCA groups, mix buses and matrices, plus the main fader.' },
  { id: 'assign', n: 'Scenes, assign and mute groups', m: CO }, { id: 'assign', n: 'Assign buttons', m: PR },
  { id: 'audio', n: 'Audio connections' }, { id: 'net', n: 'Network, control and power' },
];
/* One control on both models: x(id, name, group, what, page in the COMPACT manual, page in the PRODUCER manual, shared extras, COMPACT extras, PRODUCER extras). A page of 0 leaves the control out of that model. */
const x = (id, n, g, what, pc, pp, o = {}, oc = {}, op = {}) => [pc && { m: CO, id, n, g, what, p: pc, ...o, ...oc }, pp && { m: PR, id, n, g, what, p: pp, ...o, ...op }].filter(Boolean);
const key = (id, n, label, pc, pp, go, what, o) => x('k-' + id, n, 'display', what, [13, pc], [13, pp], { label, go, zoom: 4.5, ...o });
const CONTROLS = [
  // ---- channel strip
  x('gain', 'Gain knob', 'strip', 'Sets the preamp gain of the selected channel.', [12, 6], [12, 6], { label: 'GAIN', use: 'Press Select on a channel first. The knob goes dark when an output bus is selected, because a bus has no input gain.', go: 'home/config', k: 'louder quieter lower raise input level' }),
  x('inmeter', 'Preamp level meter', 'strip', 'Shows the level of the selected channel.', 12, 12, { label: 'LEVEL / dB' }),
  x('phantom', 'Phantom power button', 'strip', 'Sends 48 V phantom power to the selected input, for condenser microphones.', 12, 12, { label: '48V', warn: 'Mute the channel before you switch this on or off. The change can make an audible pop.' }),
  x('phase', 'Phase button', 'strip', 'Reverses the phase of the selected channel.', 12, 12, { label: 'Ø' }),
  x('lowfreq', 'Low cut frequency knob', 'strip', 'Sets the frequency of the low cut filter.', 12, 12, { label: 'FREQUENCY', go: 'home/config' }),
  x('lowcut', 'Low cut button', 'strip', 'Switches the low cut filter on or off, to remove unwanted low sound.', 12, 12, { label: 'LOW CUT', go: 'home/config', k: 'rumble' }),
  x('gatethr', 'Gate threshold knob', 'strip', 'Sets the threshold of the noise gate. When the signal drops below it, the gate silences the channel.', 12, 12, { label: 'THRESHOLD', go: 'home/gate' }),
  x('gate', 'Gate button', 'strip', 'Switches the noise gate on or off.', 12, 12, { label: 'GATE', go: 'home/gate' }),
  x('grmeter', 'Gate and dynamics meter', 'strip', 'Has one light for the gate, one for the compressor, and a gain reduction scale.', 12, 12, { label: 'GR / dB' }),
  x('compthr', 'Dynamics threshold knob', 'strip', 'Sets the threshold of the compressor. Peaks that reach it are compressed.', 12, 12, { label: 'THRESHOLD', go: 'home/dyn' }),
  x('comp', 'Compressor button', 'strip', 'Switches the compressor on or off.', 12, 12, { label: 'COMPRESSOR', go: 'home/dyn' }),
  x('eqon', 'Equalizer button', 'strip', 'Switches the equalizer of the selected channel on or off.', 12, 12, { label: 'EQ', go: 'home/eq' }),
  x('eqband', 'EQ band buttons', 'strip', 'Choose which band the three EQ knobs adjust.', 12, 12, { label: 'HIGH, HIGH MID, LOW MID, LOW', go: 'home/eq', k: 'bass treble tone' }),
  x('eqmode', 'EQ mode button', 'strip', 'Steps through the types of EQ for the selected band. The strip beside it shows which one is active.', 12, 12, { label: 'MODE', go: 'home/eq' }, { p: [12, 45] }, { p: [12, 43] }),
  x('eqq', 'EQ Q knob', 'strip', 'Sets how wide or narrow the selected band is.', 12, 12, { label: 'Q', go: 'home/eq' }),
  x('eqfreq', 'EQ frequency knob', 'strip', 'Sets the frequency the selected band works on.', 12, 12, { label: 'FREQ', go: 'home/eq' }),
  x('eqgain', 'EQ gain knob', 'strip', 'Boosts or cuts the selected frequency.', 12, 12, { label: 'GAIN', go: 'home/eq' }),
  x('busview', 'Bus sends button', 'strip', 'Opens the levels from the selected channel to the sixteen mix buses.', [44, 46], [42, 44], { go: 'home/sends', k: 'monitor mix aux send view' }, { n: 'Mix bus sends button', label: 'MIX BUS SENDS', p: 46 }, { label: 'BUS SEND, VIEW', p: 44 }),
  x('monolevel', 'Mono level knob', 'strip', 'Sets how much of the channel goes to the mono bus.', 12, 12, { go: 'home/main' }, { label: 'LEVEL' }, { label: 'MONO LEVEL' }),
  x('monobus', 'Mono Bus button', 'strip', 'Sends the selected channel to the main mono bus.', 12, 12, { label: 'MONO BUS', go: 'home/main' }),
  x('pan', 'Pan / balance knob', 'strip', 'Places the channel left or right when Main LR Bus is on.', 12, 12, { label: 'PAN / BAL', go: 'home/main' }),
  x('stereobus', 'Main LR Bus button', 'strip', 'Sends the selected channel to the main left and right mix.', 12, 12, { label: 'MAIN LR BUS', go: 'home/main' }),
  x('view', 'View button', 'strip', 'Shows the settings of its own section on the main display.', [6, 12], [6, 12], { label: 'VIEW' }),

  // ---- input channels
  x('inlayer', 'Input layer buttons', 'input', 'Choose what the eight faders control. The active button is lit.', 13, 13, { label: 'INPUTS', try: ['CH 1-8', 'CH 9-16', 'CH 17-24', 'CH 25-32', 'AUX IN / USB', 'EFFECTS', 'BUS 1-8', 'BUS 9-16'].map((a, i) => [a, 'in:' + i]) }),
  x('select', 'Select button', 'input', 'Points the channel strip and main display at this channel.', [13, 6], [13, 6], { label: 'SELECT', use: 'Exactly one channel is selected at any time.' }),
  x('chmeter', 'Channel meter', 'input', 'Shows the signal level of the channel.', 13, 13, { pos: [['COMP light', 'The compressor is active'], ['GATE light', 'The noise gate is active']] }),
  x('solo', 'Solo button', 'input', 'Sends the channel to the solo bus, so you can listen to it on headphones or monitors.', [13, 28], [13, 26], { label: 'SOLO', use: 'It does not change what the audience or the performers hear.' }),
  x('lcd', 'Channel mini display', 'input', 'Shows the channel number, nickname, source and icon.', 13, 0, { use: 'Change the name, color and icon on the Scribble Strip tab of the Setup screen.', spec: [['Screen', '128 x 64, with color backlight']], p: [13, 56, 68], go: 'setup/scribble' }),
  x('mute', 'Mute button', 'input', 'Mutes the channel.', 13, 13, { label: 'MUTE' }),
  x('fader', 'Channel fader', 'input', 'Sets the channel level.', [13, 6], [13, 6], { use: 'With Sends on Fader on, it sets the level sent to a mix bus instead. The faders move by themselves when you change layer.', spec: [['Type', 'Motorized, 100 mm']], k: 'louder quieter volume' }),

  // ---- main display
  x('screen', 'Main display', 'display', 'Shows the settings of the current screen. The six fields at the bottom belong to the six knobs below them.', [7, 41, 68], [7, 39, 68], { go: 'home/home' }, { spec: [['Screen', '7 inch, 800 x 480']] }, { spec: [['Screen', '5 inch, 800 x 480']] }),
  x('encoder', 'Push encoders', 'display', 'Change the six settings at the bottom of the display. You can turn them and press them.', 13, 13, { pos: [['Turn', 'Changes a value or moves through a list'], ['Press', 'Switches something on or off, or confirms']], go: 'home/home' }),
  x('layerkeys', 'Layer up and down keys', 'display', 'Show the next set of six settings when a screen has more than six.', 13, 13, { try: [['Layer up', 'layer:-1'], ['Layer down', 'layer:1']] }, { label: 'LAYER' }, { label: '▲ ▼' }),
  x('pagekeys', 'Page select keys', 'display', 'Move left or right through the tabs of a screen. They also cancel or confirm when the console asks something.', 13, 13, { try: [['Page left', 'page:-1'], ['Page right', 'page:1']] }, { label: 'PAGE SELECT, NO, YES' }, { label: '◀ ▶' }),
  x('mainmeter', 'Main and solo meters', 'display', 'Show the level of the main left and right mix. The M/C SOLO column shows the mono level, or the solo level while something is soloed.', [13, 40, 68], [13, 38, 68], { label: 'M/C SOLO, L, R' }, { spec: [['Steps', '24, from -57 dB to clip']] }, { spec: [['Steps', '18, from -45 dB to clip']] }),
  key('home', 'Home key', 'HOME', 43, 41, 'home/home', 'Opens the overview of the selected channel.', { use: 'When the console is locked, hold it for about 5 seconds to unlock.', k: 'unlock' }).map(c => ({ ...c, p: [...c.p, 11] })),
  key('meters', 'Meters key', 'METERS', 47, 45, 'meters/channel', 'Opens the level meters.'),
  key('routing', 'Routing key', 'ROUTING', 48, 46, 'routing/home', 'Opens the screen that connects sockets to channels and mixes to outputs.'),
  key('setup', 'Setup key', 'SETUP', 53, 53, 'setup/global', 'Opens the settings for the console as a whole.'),
  key('library', 'Library key', 'LIBRARY', 57, 51, 'library/channel', 'Opens saved presets for channels, effects and routing.'),
  key('effects', 'Effects key', 'EFFECTS', 58, 52, 'effects/home', 'Opens the eight internal effects processors.'),
  { m: PR, id: 'k-monitor', n: 'Monitor key', label: 'MONITOR', g: 'display', what: 'Opens the settings for monitoring, talkback and the test tone.', use: 'The View button in the Monitor section opens the same screen.', p: [13, 58], go: 'monitor/monitor', zoom: 4.5 },
  { m: PR, id: 'k-scenes', n: 'Scenes key', label: 'SCENES', g: 'display', what: 'Saves and loads all settings of the console as a scene.', p: [13, 60], go: 'scenes/home', zoom: 4.5 },
  key('mute', 'Mute group key', 'MUTE GRP', 59, 62, 'mutegrp/groups', 'Opens the mute group panel at the bottom of the display.'),
  key('utility', 'Utility key', 'UTILITY', 59, 63, 'utility/utility', 'Offers extra functions for the screen you are on.'),

  // ---- talkback, monitoring, USB
  x('talk', 'Talk A and Talk B buttons', 'mon', 'Send your voice to the places set up for A or B, such as a mix bus.', [12, 61], [12, 59], { label: 'TALK A, TALK B', use: 'You can set them to stay on after a press, or to work only while held.', go: 'monitor/talk-a', k: 'talkback speak to stage' }),
  x('talklevel', 'Talk level knob', 'mon', 'Sets the level of the talkback microphone.', 12, 12, { label: 'TALK LEVEL' }),
  x('monlevel', 'Monitor level knob', 'mon', 'Sets the level of the monitor outputs on the rear panel.', 12, 12, { label: 'MONITOR LEVEL' }),
  x('dim', 'Dim button', 'mon', 'Turns the monitor volume down. You set by how much on the Monitor tab.', [12, 60], [12, 58], { label: 'DIM', go: 'monitor/monitor' }),
  x('phoneslevel', 'Phones level knob', 'mon', 'Sets the headphone volume.', 12, 12, { label: 'PHONES LEVEL' }),
  x('usb', 'USB recorder port', 'mon', 'Takes a USB drive, to record and play audio and to install firmware updates.', [12, 11, 26], [12, 11, 24], { label: 'DATA/AUDIO', use: 'To update: put the file on the top level of the drive, plug it in with the console off, then hold the USB View button while you switch on.', warn: 'Do not connect keyboards, mice or lamps. Without a valid update file, the console stays in update mode. Switch it off and on again without holding View.', go: 'usb/home', k: 'record playback stick firmware' }),
  { m: CO, id: 'mic', n: 'Built-in talkback microphone', label: 'MIC', g: 'mon', what: 'Picks up your voice for talkback. You can also use an external microphone.', p: [67, 61], go: 'monitor/talk-a', zoom: 4.5 },

  // ---- groups, buses, main
  x('remote', 'DAW remote button', 'bus', 'Makes the console control recording software on a computer.', [14, 54], [14, 55], { label: 'DAW REMOTE', use: 'Choose the protocol first, on the Remote tab of the Setup screen.', go: 'setup/remote' }),
  x('sof', 'Sends on Fader button', 'bus', 'Turns the faders into send levels for the mix buses.', [14, 8], [14, 8], { label: 'SENDS ON FADER', pos: [['Monitor mix', 'Select a bus, switch this on, choose an input layer. The input faders now feed that bus.'], ['Check one input', 'Select the input, switch this on, choose a bus layer. The bus faders show where it goes.']], warn: 'It works for mix buses 1 to 16 only. It does not work for DCA groups, the main mix or matrices.', k: 'monitor mix aux' }),
  x('buslayer', 'Group and bus layer buttons', 'bus', 'Choose what the eight right-hand faders control. The active button is lit.', 14, 14, { label: 'BUSES/GROUPS', try: [['DCA 1-8', 'bus:0'], ['BUS 1-8', 'bus:1'], ['BUS 9-16', 'bus:2'], ['MATRIX / MAIN C', 'bus:3']] }),
  x('busselect', 'Bus Select button', 'bus', 'Selects a bus or matrix for editing. On a DCA group, it lights the Select buttons of the channels in that group.', [14, 29], [14, 27], { label: 'SELECT', use: 'To add channels to a DCA group, hold its Select button and press the Select buttons of the channels.' }),
  x('busmeter', 'Bus meter', 'bus', 'Shows the level of the group or bus.', 14, 14, { pos: [['COMP light', 'The compressor is active'], ['PRE light', 'The bus is fed from before the fader']] }),
  x('bussolo', 'Bus Solo button', 'bus', 'Solos the DCA group or bus.', 14, 14, { label: 'SOLO' }),
  x('buslcd', 'Bus mini display', 'bus', 'Shows the number, nickname, source and icon of the group or bus.', 14, 0, { go: 'setup/scribble' }),
  x('busmute', 'Bus Mute button', 'bus', 'Mutes the DCA group or bus.', 14, 14, { label: 'MUTE' }),
  x('busfader', 'Bus fader', 'bus', 'Sets the level of the group or bus. It moves by itself when the layer changes.', [14, 29], [14, 27], { use: 'A DCA fader changes the level of all its channels together, without mixing them into one signal.' }),
  x('mainselect', 'Main Select button', 'bus', 'Selects the main bus for editing.', 14, 14, { label: 'SELECT' }),
  x('clearsolo', 'Clear Solo button', 'bus', 'Switches off every solo at once.', [14, 28], [14, 26], { label: 'CLEAR SOLO', use: 'Handy when the soloed channel is on a layer you cannot see.' }),
  x('mainsolo', 'Main Solo button', 'bus', 'Solos the main bus.', 14, 14, { label: 'SOLO' }),
  { m: CO, id: 'mainlcd', n: 'Main mini display', g: 'bus', what: 'Labels the main fader strip.', p: 68 },
  x('mainmute', 'Main Mute button', 'bus', 'Mutes the main bus.', 14, 14, { label: 'MUTE' }),
  x('mainfader', 'Main fader', 'bus', 'Sets the output level of the main bus. It works whatever layer is active.', [14, 7], [14, 7], { label: 'MAIN', k: 'master volume' }),

  // ---- scenes, assign, mute groups
  { m: CO, id: 'scprev', n: 'Previous and Next buttons', label: 'PREV, NEXT', g: 'assign', what: 'Step through the saved scenes. Scenes marked “skip” are passed over.', p: [14, 65], go: 'scenes/home' },
  { m: CO, id: 'scgo', n: 'Go button', label: 'GO', g: 'assign', what: 'Loads the scene that comes up next.', p: [14, 65], go: 'scenes/home' },
  { m: CO, id: 'scundo', n: 'Undo button', label: 'UNDO', g: 'assign', what: 'One of the scene buttons. The manual explains it for resetting the console.', use: 'Hold it while the console starts to get the factory settings. Press it again right after to return to the previous state.', p: [14, 11], go: 'scenes/home', k: 'factory reset' },
  x('asgbtn', 'Assign buttons 1 to 8', 'assign', 'Eight buttons that you give your own function, such as muting a channel or jumping to a page.', [14, 7, 64], [12, 7, 66], { label: '1 to 8', use: 'Press View in this section, choose set A, B or C, the control, then the function. Three sets make 24 functions.', go: 'assign/set-a', k: 'custom user button' }),
  { m: CO, id: 'mutegrp', n: 'Mute group buttons', label: 'MUTE GROUPS 1 to 6', g: 'assign', what: 'Mute or unmute all channels in a group with one press.', use: 'To fill a group: press MUTE GRP beside the display, hold the group button, press Select on the channels, then press MUTE GRP again.', warn: 'Switch MUTE GRP on first. That prevents you from muting channels by accident during a show.', p: [14, 29, 59], go: 'mutegrp/groups' },

  // ---- audio connections
  x('xlrin', 'Inputs 1 to 16', 'audio', 'Connect microphones and other sound sources.', [15, 67], [15, 67], { label: 'IN 1-16', spec: [['Connector', 'XLR, preamps designed by Midas'], ['Highest input level', '+23 dBu']], go: 'routing/home', k: 'mic microphone' }),
  x('xlrout', 'Outputs 1 to 8', 'audio', 'Send sound to other equipment, such as the PA.', [15, 68], [14, 68], { label: 'OUT 1-8', use: 'Outputs 7 and 8 carry the main stereo mix unless you change it.', spec: [['Connector', 'XLR'], ['Level', '+4 dBu nominal, +21 dBu maximum']], go: 'routing/analog' }),
  x('monout', 'Monitor outputs', 'audio', 'Connect a pair of studio monitors.', [15, 67], [14, 67], { spec: [['Connector', '1/4 inch, balanced']], go: 'monitor/monitor' }, { label: 'MON OUT' }, { label: 'MONITOR' }),
  x('talkin', 'Talkback input', 'audio', 'Connects an external talkback microphone.', [15, 67], [14, 67], { label: 'TALKBACK MIC', spec: [['Connector', 'XLR']], go: 'monitor/talk-a' }, {}, { use: 'The X32 PRODUCER has no built-in microphone, so talkback needs one here.' }),
  x('aux', 'Aux in and out', 'audio', 'Connect other equipment, such as a player, recorder or effects unit.', [15, 67, 68], [14, 67, 68], { label: 'AUX IN, AUX OUT', spec: [['Connectors', 'Six 1/4 inch in and six out. 5 and 6 also on RCA'], ['Highest input level', '+16 dBu']], go: 'routing/aux' }),
  { m: CO, id: 'aes', n: 'AES/EBU output', label: 'AES/EBU OUT', g: 'audio', what: 'Sends digital sound to other equipment.', spec: [['Connector', '3-pin XLR']], p: [15, 50], go: 'routing/aux' },
  { m: CO, id: 'phones', n: 'Headphone sockets', g: 'audio', what: 'One in the cap on each side of the console.', use: 'They play the monitor source, or whatever is soloed.', spec: [['Connector', '1/4 inch, stereo']], p: [12, 26, 67], k: 'headphones' },
  { m: PR, id: 'phones', n: 'Headphone socket', g: 'audio', what: 'In the front edge of the console.', use: 'It plays the monitor source, or whatever is soloed.', spec: [['Connector', '1/4 inch, stereo']], p: [24, 67], k: 'headphones' },

  // ---- network, control, power
  x('aes50', 'AES50 ports A and B', 'net', 'Connect stage boxes such as the S16, or other X32 mixers. The two ports carry up to 96 channels in and out.', [15, 8], [15, 8], { label: 'AES50 A, B', spec: [['Cable', 'Shielded Cat-5e, Ethercon ends recommended'], ['Longest cable', '100 m']], go: 'routing/aes50a', k: 'stage box s16 snake' }),
  x('ultranet', 'Ultranet port', 'net', 'Connects a Behringer P-16 personal monitoring system.', [15, 67], [15, 67], { label: 'ULTRANET', warn: 'This port does not supply power.', go: 'routing/p16' }),
  x('slot', 'Card slot with X-USB card', 'net', 'Carries up to 32 channels each way between the console and a computer.', [15, 34], [14, 32], { label: 'EXPANSION SLOT', spec: [['Connection', 'USB 2.0']], go: 'setup/card', k: 'daw multitrack recording' }),
  x('remoteports', 'Remote control ports', 'net', 'Connect a computer that controls the console.', [15, 67, 54], [14, 55], { go: 'setup/network', k: 'ipad app network ethernet' }, { label: 'REMOTE CONTROL', spec: [['Connections', 'USB type B and Ethernet']], use: 'The specifications list the USB port for system updates.' }, { n: 'Ethernet port', label: 'ETHERNET, REMOTE' }),
  x('midi', 'MIDI in and out', 'net', 'Receive and send MIDI commands, for example to change scenes.', [15, 66], [15, 60], { label: 'MIDI IN, OUT', spec: [['Connector', '5-pin DIN']], go: 'scenes/midi' }),
  { m: CO, id: 'lamp', n: 'Lamp socket', label: 'LAMP', g: 'net', what: 'Powers a gooseneck lamp. You set its brightness on the Talkback tab.', spec: [['Lamp', '12 V, 5 W']], p: [15, 61], go: 'monitor/talk-a' },
  x('power', 'Power switch and mains socket', 'net', 'Switches the console on and off.', [15, 11, 68], [14, 11, 68], { label: 'POWER', warn: 'Switch the console on first and off last, so the sound system does not get unexpected noises.' }, { spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '120 W']], go: 'setup/global' }, { spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '70 W']], use: 'Use Safe Shutdown on the Global tab of the Setup screen before you switch it off.', go: 'setup/global' }),
].flat();

const MENUS = {
  title: 'Main display', frame: 'menu.html', intro: 'Pick a tab to read what each knob does there. Where Behringer shows a picture of the tab, you see it on the display too. The page keys change the tab and the layer keys show more settings.',
  tabs: Object.entries(XSCREENS).flatMap(([id, S]) => S.map(s => ({ m: [id], n: s.n, p: s.p, what: s.key ? 'Opens with the ' + s.key + ' key beside the display.' : 'Opens with the VIEW button in the ' + s.view + ' section.',
    items: s.tabs.map(t => ({ n: t.n, p: t.p, what: t.what, go: s.id + '/' + t.id, at: t.view ? 'Also opens with VIEW in the ' + t.view + ' section' : undefined, k: (t.k || '') + ' ' + t.L.flat().filter(Boolean).flat().join(' ') })) }))),
};
const GAPS = [
  { m: CO, t: 'Assign screen: page 63 says there are 8 controls in each set, and the console has 8 buttons. The picture of Set A on page 64 lists 4 encoders and 8 buttons. We show the picture as it is and follow the text.' },
  { m: CO, t: 'Page 49 says the console has 16 XLR outputs. The rear has 8, and page 9 explains that 9 to 16 are virtual outputs without a socket.' },
  { m: CO, t: 'Page 48 speaks of 32 inputs on the rear panel. The console has 16.' },
  { m: CO, t: 'Small channel displays: the mix bus, DCA and main displays follow the product photo, and the channel number follows the example on page 8. For aux, USB, effects and matrix channels there is no picture, so the displays stay dark.' },
  { m: CO, t: 'The manual shows the lamp socket with one pin layout and the product photo with another. We followed the photo.' },
  { m: PR, t: 'Mute groups: pages 27 and 62 tell you to hold a mute group button on the console. The X32 PRODUCER has no such buttons. You can mute the groups with the six knobs under the display.' },
  { m: PR, t: 'Pages 11 and 24 mention a Scenes/Undo button for a factory reset. The console has no such button. Setup, Config, Initialize does the same.' },
  { m: PR, t: 'Page 15 describes an AES/EBU output and page 59 a lamp. The rear panel has neither socket.' },
  { m: PR, t: 'Page 59 describes a switch between an internal and an external talkback microphone. The specifications on page 67 say there is no internal one.' },
  { m: PR, t: 'Headphones: pages 12 and 26 speak of sockets in the side caps. The console has one socket in the front edge, as pages 24 and 67 say.' },
  { m: PR, t: 'Page 38 says the main meter has 24 steps. The specifications on page 68 and the photo show 18, so we used 18.' },
  { m: PR, t: 'Pages 53 and 57 describe small displays above the channels. This console has none.' },
  { m: PR, t: 'The product photo of the rear has AUX OUT printed twice. The drawing in the manual on page 14 shows AUX IN for the top row, so we used that.' },
  { m: PR, t: 'Assign screen: page 65 says there are 8 controls in each set. The picture of Set A on page 66 lists 4 encoders and 8 buttons. We show the picture as it is and follow the text.' },
  'Matrix layer: the manual does not say which of the last two faders is the center bus.',
  'Main display: the manual pictures a few tabs and the product photo shows the Home tab. We redrew only those. All other tabs are described in words, because no official picture shows their layout.',
  'Behringer gives no numbers for the height of the knobs or the depth of the hand grips. On the model these are read from the photos, so they can be off by a few millimeters.',
  'The consoles carry Behringer, X32 and Midas logos. We left them out and use plain text.',
];
/* Jobs in steps, for the search by task (CONVENTIONS.md). Pages: C = X32 COMPACT manual, P = X32 PRODUCER manual. */
const TASKS = [
  { n: 'Set the input level of a channel', say: 'lower gain, raise gain, too loud, distortion, clipping, set gain, microphone level', steps: ['Press SELECT on the channel.', 'Turn the GAIN knob in the channel strip. The meter beside it shows the level of that channel.'], c: ['select', 'gain', 'inmeter'], go: 'home/config', C: 12, P: 12 },
  { n: 'Make a monitor mix with the faders', say: 'aux mix, stage monitor, in-ear mix, sends on fader', steps: ['On the right side, select the mix bus (1-8 or 9-16) that feeds the stage monitor.', 'Press SENDS ON FADER. It lights up.', 'Choose an input layer on the left. The input faders now set how much of each channel goes to that bus.'], c: ['busselect', 'sof', 'inlayer', 'fader'], C: [8, 27, 28], P: [8, 25, 26] },
  { n: 'Control several channels with one DCA fader', say: 'group channels, dca group, one fader for several channels', steps: ['Press GROUP DCA 1-8.', 'Hold the SELECT button of the DCA group.', 'Keep holding it and press SELECT on each channel you want in the group.'], c: ['buslayer', 'busselect', 'select'], C: 29, P: 27 },
  { n: 'Mute several channels with one button', say: 'mute group, mute all microphones', steps: ['Press MUTE GRP beside the display.', 'Hold the button of the mute group and press SELECT on each channel.', 'Press MUTE GRP again.', 'Press the mute group button to mute or unmute the group.'], c: ['k-mute', 'mutegrp', 'select'], go: 'mutegrp/groups', C: 29 },
  { n: 'Listen to one channel on headphones', say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug in headphones.', 'Press SOLO on the channel. This does not change what the audience hears.', 'Press CLEAR SOLO above the main fader to switch off every solo.'], c: ['phones', 'solo', 'phoneslevel', 'clearsolo'], C: 28, P: 26 },
  { n: 'Talk to the stage', say: 'talkback, speak to musicians', steps: ['Press VIEW in the Talkback section.', 'Turn the fourth knob under the display to choose where your voice goes, and press it to connect.', 'Set the microphone volume with the third knob.', 'Press TALK A.'], c: ['talk', 'talklevel'], go: 'monitor/talk-a', C: 28, P: 26 },
  { n: 'Record to a USB drive', say: 'record the mix, stereo recording, usb stick', steps: ['Put a USB drive in the USB port.', 'Open the USB screen, Home tab.', 'Press the fifth knob under the display to record. It records the sound chosen on the Config tab.'], c: ['usb'], go: 'usb/home', C: 62, P: 64 },
  { n: 'Name a channel', say: 'rename channel, label, scribble strip, color, colour', steps: ['Open Setup and go to the Scribble Strip tab.', 'Choose the channel with the first knob under the display.', 'Turn the second knob for a color.', 'Turn the fourth knob to a ready-made name and press it, or press the fifth knob to type your own.'], c: ['k-setup', 'encoder'], go: 'setup/scribble', C: 56, P: 57 },
  { n: 'Go back to factory settings', say: 'factory reset, initialize, start over', steps: ['Open Setup and go to the Config tab.', 'Choose Console with the first knob under the display and press it.', 'The mixer asks if you are sure. Press the right Page Select key to confirm, or the left one to cancel.'], c: ['k-setup', 'pagekeys'], go: 'setup/config', C: 53, P: 54 },
  { n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Put the firmware file on the top level of a USB drive, not in a folder.', 'Plug the drive in while the mixer is off.', 'Hold the VIEW button of the USB section while you switch the mixer on. The update takes 2 to 3 minutes longer than a normal start.'], c: ['usb', 'power'], C: 11, P: 11 },
  { n: 'Unlock the mixer', say: 'locked, display shows X, nothing responds', steps: ['Hold HOME for about 5 seconds.'], c: ['k-home'], C: 11, P: [11, 53] },
].flatMap(({ C, P, ...t }) => [['compact', C], ['producer', P]].filter(a => a[1]).map(([m, p]) => ({ ...t, m: [m], p: [].concat(p) })));
