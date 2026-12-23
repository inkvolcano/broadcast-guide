/* Behringer X32 RACK and X32 CORE: all text. Facts come from the X32 RACK user manual and the X32 CORE quick start guide.
   Core page numbers are PDF pages: each PDF page of that guide shows two printed pages. */
const CDN = 'https://cdn-media.empowertribe.com/', site = id => 'https://www.behringer.com/en/products/' + id;
const MAN = {
  rack: { url: CDN + '1cac2faf617a4c548ffd4dc893ec4ebb/8849854726174.pdf', name: 'Official X32 RACK user manual (PDF)', date: '2014', size: '7 MB', offset: 0 },
  core: { url: CDN + '8644a6909189458f864c7b62b3f9e62e/8850227920926.pdf', name: 'Official X32 CORE quick start guide (PDF)', date: '2013', size: '3 MB', offset: 0 },
};
const SRC = {
  rack: [{ n: 'X32 RACK product page: photos (shape and colors only)', url: site('0604-AAA') }, { n: 'X32 RACK CAD drawing, DXF (shape and sizes only)', url: CDN + 'ced049241af44774808b990752061274/X32RACK.dxf' }],
  core: [{ n: 'X32 CORE product page: photos (shape and colors only)', url: site('0604-AAB') }],
};
const R = ['rack'], C = ['core'];
const GROUPS = [
  { id: 'channel', n: 'Channel controls', m: R }, { id: 'display', n: 'Main display' }, { id: 'keys', n: 'Menu buttons', m: R }, { id: 'assign', n: 'User controls', m: C },
  { id: 'mon', n: 'Talkback, monitoring and main level' }, { id: 'front', n: 'USB and power' }, { id: 'audio', n: 'Rear: audio connections' }, { id: 'net', n: 'Rear: network and control' }];
const key = (id, n, label, p, go, what) => ({ m: R, id: 'k-' + id, n, label, g: 'keys', what, p: [9, p], go, zoom: 4.5 });
const CONTROLS = [
  /* ---- X32 RACK, pages 9 and 10 ---- */
  { m: R, id: 'chsel', n: 'Channel select knob', label: 'PUSH', g: 'channel', what: 'Turn it to walk through all channels. Press it to jump to the next type of channel.', p: 9, k: 'choose channel' },
  { m: R, id: 'chnum', n: 'Channel number display', g: 'channel', what: 'Shows the number of the selected channel.', p: 9 },
  { m: R, id: 'chtype', n: 'Channel type lights', label: 'IN, AUX/FX, BUS, DCA, MAIN, MATRIX', g: 'channel', what: 'Show what type of channel is selected.', p: 9 },
  { m: R, id: 'chmeter', n: 'Input meter', label: 'CLIP to SIG', g: 'channel', what: 'Shows the input level of the selected channel, before the fader.', p: 9 },
  { m: R, id: 'solo', n: 'Solo button', label: 'SOLO', g: 'channel', what: 'Sends the selected channel to the monitors, so you can listen to it. The light is on while solo is active.', p: 9 },
  { m: R, id: 'mute', n: 'Mute button', label: 'MUTE', g: 'channel', what: 'Mutes the selected channel. The light is on while it is muted.', p: 9 },
  { m: R, id: 'chlevel', n: 'Channel level knob', label: 'CHANNEL LEVEL', g: 'channel', what: 'Sets the output level of the selected channel, like a fader.', p: 9, k: 'fader louder quieter lower volume' },
  { m: R, id: 'screen', n: 'Main display', g: 'display', what: 'Shows the state of the mixer and the menu you have opened.', spec: [['Size', '5 inch, 800 x 480']], p: [9, 32, 59], go: 'home/home' },
  { m: R, id: 'encoder', n: 'Display encoders', g: 'display', what: 'Six knobs for the six fields at the bottom of the display. Turn to change a value. Press to switch something on or off.', p: [9, 33], go: 'home/home' },
  { m: R, id: 'pagekeys', n: 'Page select buttons', label: '◀ ▶', g: 'display', what: 'Go to the previous or next tab. They also answer No and Yes when the mixer asks something.', p: [9, 33], try: [['Page left', 'page:-1'], ['Page right', 'page:1']] },
  { m: R, id: 'layerkeys', n: 'Layer buttons', label: '▲ ▼', g: 'display', what: 'Give the six encoders another set of settings, when a tab has more than six.', p: [9, 33], try: [['Layer up', 'layer:-1'], ['Layer down', 'layer:1']] },
  { m: R, id: 'mainmeter', n: 'Main meter', label: 'M/C SOLO, L, R', g: 'display', what: 'The left column shows the mono level, or the solo level while solo is active. The two right columns show the main left and right level.', spec: [['Steps', '18, from -45 dB to clip']], p: [9, 31, 59] },
  key('home', 'Home button', 'HOME', 34, 'home/home', 'Opens the overview and all settings of the selected channel.'),
  key('meters', 'Meters button', 'METERS', 38, 'meters/channel', 'Opens the level meters.'),
  key('routing', 'Routing button', 'ROUTING', 39, 'routing/home', 'Opens the screens that connect sockets to channels and channels to outputs.'),
  key('library', 'Library button', 'LIBRARY', 44, 'library/channel', 'Saves and loads settings for channels, effects and routing.'),
  key('effects', 'Effects button', 'EFFECTS', 45, 'effects/home', 'Opens the eight built-in effects.'),
  key('setup', 'Setup button', 'SETUP', 46, 'setup/global', 'Opens the settings for the whole mixer, such as brightness, sample rate and network.'),
  key('monitor', 'Monitor button', 'MONITOR', 51, 'monitor/monitor', 'Opens the settings for monitoring, talkback and the test tone.'),
  key('scenes', 'Scenes button', 'SCENES', 53, 'scenes/home', 'Saves and loads all settings of the mixer as a scene.'),
  key('mute', 'Mute group button', 'MUTE GRP', 55, 'mutegrp/groups', 'Opens the six mute groups at the bottom of the display.'),
  key('utility', 'Utility button', 'UTILITY', 55, 'utility/utility', 'Gives extra functions for the screen that is open.'),
  { m: R, id: 'talk', n: 'Talk button', g: 'mon', what: 'Switches the talkback microphone on. The Monitor screen decides where your voice goes.', p: [9, 52], go: 'monitor/talk-a' },
  { m: R, id: 'talklevel', n: 'Talk level knob', label: 'TALK LEVEL', g: 'mon', what: 'Sets the gain of the talkback microphone.', p: 9 },
  { m: R, id: 'clearsolo', n: 'Clear solo button', label: 'CLEAR SOLO', g: 'mon', what: 'Lights when any channel is soloed. Press it to switch off all solos.', p: 9 },
  { m: R, id: 'mainlevel', n: 'Main level knob', label: 'MAIN LR LEVEL', g: 'mon', what: 'Sets the level of the main stereo output.', use: 'Turn it up slowly when you start a new channel.', p: [9, 19], k: 'master volume fader' },
  { m: R, id: 'monlevel', n: 'Monitor level knob', label: 'MONITOR LEVEL', g: 'mon', what: 'Sets the volume of the headphones and of the monitor outputs.', p: 9 },
  { m: R, id: 'phones', n: 'Headphone socket', g: 'mon', what: 'Plays the monitor source, or whatever is soloed.', spec: [['Connector', '1/4 inch, stereo']], p: [9, 19, 58] },
  { m: R, id: 'usbbtn', n: 'USB button', label: 'USB', g: 'front', what: 'Opens the recorder on the main display.', pos: [['Green', 'The recorder screen is open'], ['Red', 'The USB drive is being used'], ['Off', 'No access, and the screen is closed']], use: 'Hold it while you switch the mixer on to update the firmware from a USB drive.', p: [9, 19], go: 'usb/home', k: 'record firmware update' },
  { m: R, id: 'usb', n: 'USB port', label: 'DATA / AUDIO', g: 'front', what: 'Takes a USB drive for firmware updates, for scenes and shows, and to play or record WAV files.', warn: 'It is only for storage. Do not connect keyboards, mice or lamps.', p: [9, 19], go: 'usb/home' },
  { m: R, id: 'power', n: 'Power button', label: 'POWER', g: 'front', what: 'Switches the mixer on or off.', warn: 'Switch the mixer on before the amplifiers and loudspeakers. Use Safe Shutdown in Setup, Global before you switch it off.', spec: [['Power use', '60 W']], p: [9, 19, 46, 59], go: 'setup/global' },
  { m: R, id: 'xlrin', n: 'Inputs 1 to 16', label: 'IN 1-16', g: 'audio', what: 'Connect microphones and line sources. A red light next to each input shows that 48 V phantom power is on.', spec: [['Connector', 'XLR female, preamps designed by Midas'], ['Gain range', '72 dB'], ['Highest level', '+23 dBu']], p: [10, 58], go: 'routing/home', k: 'mic microphone' },
  { m: R, id: 'xlrout', n: 'Outputs 1 to 8', label: 'OUT 1-8', g: 'audio', what: 'Send sound to other equipment, such as the PA.', use: 'Outputs 7 and 8 carry the main left and right mix unless you change it. Outputs 1 to 6 carry mix buses 1 to 6.', spec: [['Connector', 'XLR male'], ['Level', '+4 dBu nominal, +21 dBu maximum']], p: [10, 19, 59], go: 'routing/analog' },
  { m: R, id: 'aux', n: 'Aux in and out', label: 'AUX IN, AUX OUT', g: 'audio', what: 'Connect other equipment, such as a player, recorder or effects unit.', spec: [['Connectors', 'Six 1/4 inch in and six out. 5 and 6 also on RCA'], ['Highest input level', '+16 dBu']], p: [10, 58, 59], go: 'routing/aux' },
  { m: R, id: 'monout', n: 'Monitor outputs', label: 'MONITOR L, R', g: 'audio', what: 'Connect monitor loudspeakers.', spec: [['Connector', '1/4 inch, balanced']], p: [10, 58], go: 'monitor/monitor' },
  { m: R, id: 'talkin', n: 'Talkback input', label: 'TALKBACK MIC', g: 'audio', what: 'Connects the talkback microphone. The X32 RACK has no built-in microphone.', spec: [['Connector', 'XLR']], p: [10, 58], go: 'monitor/talk-a' },
  { m: R, id: 'aes50', n: 'AES50 ports A and B', label: 'AES50 A, B', g: 'net', what: 'Connect stage boxes such as the S16, or other X32 mixers. The two ports carry up to 96 channels in and out.', warn: 'Always use shielded CAT-5e cable.', spec: [['Longest cable', '100 m']], p: [10, 5], go: 'routing/aes50a', k: 'stage box s16' },
  { m: R, id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET', g: 'net', what: 'Sends 16 channels to a P16 personal monitoring system.', warn: 'This port gives no power.', p: [10, 58], go: 'routing/p16' },
  { m: R, id: 'midi', n: 'MIDI in and out', label: 'MIDI IN, OUT', g: 'net', what: 'Receive and send MIDI commands, for example to change scenes.', spec: [['Connector', '5-pin DIN']], p: [10, 53], go: 'scenes/midi' },
  { m: R, id: 'ethernet', n: 'Ethernet port', label: 'REMOTE ETHERNET', g: 'net', what: 'Lets a computer or tablet control the whole mixer over the network.', p: [10, 24, 48], go: 'setup/network', k: 'ipad app remote control osc' },
  { m: R, id: 'slot', n: 'X-USB card', label: 'EXPANSION SLOT', g: 'net', what: 'Carries 32 channels each way between the mixer and recording software on a computer.', spec: [['Connection', 'USB 2.0']], p: [10, 25], go: 'setup/card', k: 'daw multitrack recording' },
  { m: R, id: 'mains', n: 'Mains socket', label: 'AC INPUT', g: 'net', what: 'Connects the mains cable.', spec: [['Mains', '100-240 V, 50/60 Hz']], p: 59 },

  /* ---- X32 CORE, PDF pages 6, 9, 14 and 17 ---- */
  { m: C, id: 'scenebtn', n: 'Scene/Setup button', label: 'SCENE/SETUP', g: 'display', what: 'Changes what the SELECT knob does. The light also turns red while a USB drive is being used.', pos: [['Short press', 'Switches between choosing channels (light off) and recalling scenes (green)'], ['Hold', 'Opens Setup (green). Press again to leave'], ['Hold for 5 seconds while locked', 'Unlocks the mixer'], ['Hold while you switch on', 'Updates the firmware from a USB drive']], p: [6, 9, 14], go: 'channel', try: [['Press', 'btn'], ['Hold', 'hold']], k: 'unlock firmware update' },
  { m: C, id: 'select', n: 'Select knob', label: 'SELECT', g: 'display', what: 'Chooses channels, scenes and settings, depending on the mode.', pos: [['Turn', 'Chooses a channel, the next scene or a setting'], ['Press', 'Solo on or off, loads the scene, or confirms a setting'], ['Hold', 'In channel mode, clears all solos']], p: [6, 9], go: 'channel', try: [['Turn left', 'turn:-1'], ['Turn right', 'turn:1'], ['Press', 'press'], ['Hold', 'long']] },
  { m: C, id: 'lcd', n: 'Display', g: 'display', what: 'Shows the channel name and icon, the scene, or a Setup page.', spec: [['Type', '128 x 64, with color backlight']], p: [6, 9, 17], go: 'channel' },
  { m: C, id: 'chmeter', n: 'Level meter', label: 'CLIP to SIG', g: 'display', what: 'Shows the input level of the selected channel.', p: [6, 17] },
  { m: C, id: 'chtype', n: 'Channel type lights', label: 'IN, AUX, BUS, MTX, DCA', g: 'display', what: 'Show what type of channel is selected.', p: 6, go: 'channel' },
  { m: C, id: 'netled', n: 'AES50 link lights', label: 'AES50 NETWORK LINK A, B', g: 'display', what: 'Show the state of the two AES50 ports.', pos: [['Green', 'In step'], ['Red', 'Sync error'], ['Off', 'Nothing connected']], p: 6 },
  { m: C, id: 'userknob', n: 'User knobs', label: '1, 2', g: 'assign', what: 'Two knobs that change a setting of your choice. You choose the setting in the control software.', p: 6, k: 'assignable encoder' },
  { m: C, id: 'userbtn', n: 'User buttons', label: '3 to 6', g: 'assign', what: 'Four buttons that switch something of your choice on or off. You choose it in the control software.', p: 6, k: 'assignable' },
  { m: C, id: 'talk', n: 'Talkback button', label: 'TALKBACK', g: 'mon', what: 'Switches on the talkback microphone at the rear. You set where your voice goes in the control software.', p: 6 },
  { m: C, id: 'monlevel', n: 'Phones level knob', label: 'PHONES LEVEL', g: 'mon', what: 'Sets the volume of the headphones.', p: 6 },
  { m: C, id: 'phones', n: 'Headphone socket', g: 'mon', what: 'Lets you listen directly at the mixer. The control software decides what you hear.', use: 'In channel mode, press SELECT to solo the selected channel.', spec: [['Connector', '1/4 inch, stereo']], p: [6, 17] },
  { m: C, id: 'usb', n: 'USB port', label: 'DATA/AUDIO', g: 'front', what: 'Takes a USB drive for firmware updates, for scenes and shows, and to play or record WAV files.', p: 6, go: 'setup/0' },
  { m: C, id: 'power', n: 'Power button', label: 'POWER', g: 'front', what: 'Switches the mixer on or off.', spec: [['Power use', '40 W']], p: [6, 17] },
  { m: C, id: 'monout', n: 'Monitoring outputs', label: 'MONITORING OUTPUT L, R', g: 'audio', what: 'Connect monitor loudspeakers.', spec: [['Connector', '1/4 inch, balanced or unbalanced']], p: [6, 17] },
  { m: C, id: 'talkin', n: 'Talkback input', label: 'TALKBACK INPUT MIC', g: 'audio', what: 'Connects a dynamic talkback microphone.', warn: 'This input has no phantom power.', spec: [['Connector', '1/4 inch TRS']], p: [6, 17] },
  { m: C, id: 'trim', n: 'Talkback trim knob', label: 'TRIM', g: 'audio', what: 'Sets the gain of the talkback microphone.', p: 6 },
  { m: C, id: 'aes50', n: 'AES50 ports A and B', label: 'AES50 B, A', g: 'net', what: 'Connect stage boxes such as the S16, or other X32 mixers. The two ports carry up to 96 channels in and out.', use: 'The X32 CORE has no microphone inputs of its own, so the sound comes in through these ports.', warn: 'Always use shielded CAT-5e cable.', p: [6, 5, 17], k: 'stage box s16 mic microphone input' },
  { m: C, id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET', g: 'net', what: 'Sends 16 channels to a P16 personal monitoring system.', warn: 'This port gives no power.', p: [6, 17] },
  { m: C, id: 'midi', n: 'MIDI in and out', label: 'MIDI IN, OUT', g: 'net', what: 'Receive and send MIDI commands.', spec: [['Connector', '5-pin DIN']], p: 6 },
  { m: C, id: 'ethernet', n: 'Ethernet port', label: 'REMOTE ETHERNET', g: 'net', what: 'Lets a computer or iPad control the whole mixer over the network.', use: 'This is the main way to mix on the X32 CORE. Set its address in Setup.', p: [6, 14], go: 'setup/5', k: 'ipad app remote control osc network' },
  { m: C, id: 'slot', n: 'X-USB card', label: 'EXPANSION SLOT', g: 'net', what: 'Carries up to 32 channels each way between the mixer and a computer.', spec: [['Connection', 'USB 2.0']], p: [6, 14], k: 'daw multitrack recording' },
  { m: C, id: 'mains', n: 'Mains socket', label: 'AC INPUT', g: 'net', what: 'Connects the mains cable.', spec: [['Mains', '100-240 V, 50/60 Hz']], p: 17 },
];

const MENUS = {
  title: 'Main display', frame: 'menu.html', intro: 'Pick a tab to read what each knob does there. Where Behringer shows a picture of the tab, you see it on the display too. The arrows change the tab and the layer.',
  tabs: [
    ...SCREENS.map(s => ({ m: R, n: s.n, p: s.p, what: s.key ? 'Opens with the ' + s.key + ' button beside the display.' : 'Opens with the USB button on the left.',
      items: s.tabs.map(t => ({ n: t.n, p: t.p, what: t.what, go: s.id + '/' + t.id, k: (t.k || '') + ' ' + t.L.flat().filter(Boolean).flat().join(' ') })) })),
    { m: C, n: 'Modes', p: 9, items: CORE_MODES.map(x => ({ n: x.n, at: x.at, what: x.what, p: 9, go: x.go, k: x.k })) },
    { m: C, n: 'Setup', p: 9, what: 'Hold SCENE/SETUP to open Setup. Turn SELECT to choose a page and press it to open the page.', items: CORE_SETUP.map((x, i) => ({ n: x.n, what: x.what, opts: x.opts, p: x.p || 9, go: 'setup/' + i, k: x.k })) },
  ],
};
const GAPS = [
  { m: R, t: 'The Scenes section on page 19 mentions a Scenes/UNDO button for a factory reset. The front panel has no such button. Setup, Config, Initialize does the same.' },
  { m: R, t: 'Page 31 says the main meters have 24 steps. The specifications on page 59 and the photo show 18, so we used 18.' },
  { m: R, t: 'Pages 42 to 52 mention an AES/EBU output, a lamp and channel displays. Those belong to the larger X32. The X32 RACK does not have them.' },
  { m: R, t: 'The CAD drawing shows a newer USB card with a second USB socket. We followed the card in the manual.' },
  { m: R, t: 'Behringer has no square-on photo of the rear. It follows the CAD drawing and the drawing in the manual.' },
  { m: R, t: 'Main display: the manual pictures seven tabs and the product photo shows the Home tab. We redrew only those. All other tabs are described in words, because no official picture shows their layout.' },
  { m: C, t: 'The guide does not say which channel type light is on for the main channel or for effects returns.' },
  { m: C, t: 'The guide lists what the display shows, but has no picture of it. Only the product photo shows one display, for mix bus 7. For everything else we give the list and the steps, without a picture.' },
  { m: C, t: 'All mixing on the X32 CORE is done with an app or computer program. Those have their own manuals and are not in this guide.' },
  { m: C, t: 'There is no CAD drawing of this model. The size comes from the specifications and the front and rear from photos. The sides have rows of small vents, and no picture shows the sides straight on or the underside. We left those details off the model.' },
  { m: C, t: 'The guide shows two printed pages on each PDF page. The page numbers here are PDF pages.' },
  'The mixers carry Behringer, X32 and Midas logos. We left them out and use plain text.',
];

/* Jobs in steps, for the search by task (CONVENTIONS.md). Pages of the X32 RACK manual (R) and the X32 CORE guide (C). */
const TASKS = [
  { m: R, n: 'Set the input level of a channel', say: 'lower gain, raise gain, too loud, distortion, clipping, set gain, microphone level', steps: ['Choose the channel with the channel select knob.', 'Press HOME.', 'Turn the first knob under the display. It sets the input gain.'], c: ['chsel', 'k-home', 'encoder'], go: 'home/home', p: [9, 34] },
  { m: R, n: 'Listen to one channel on headphones', say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug headphones into the front.', 'Choose the channel and press SOLO. This does not change what the audience hears.', 'Press CLEAR SOLO to switch off every solo.'], c: ['phones', 'chsel', 'solo', 'clearsolo'], p: [21] },
  { m: R, n: 'Talk to the stage', say: 'talkback, speak to musicians', steps: ['Press MONITOR and go to the Talkback A tab.', 'Turn the fourth knob under the display to choose where your voice goes, and press it to connect.', 'Set the microphone volume with the third knob.', 'Press the button below the TALK LEVEL knob.'], c: ['k-monitor', 'talk', 'talklevel'], go: 'monitor/talk-a', p: [21] },
  { m: R, n: 'Record to a USB drive', say: 'record the mix, stereo recording, usb stick', steps: ['Put a USB drive in the USB port.', 'Press the USB button to open the recorder.', 'Press the fifth knob under the display to record. It records the sound chosen on the Config tab.'], c: ['usb', 'usbbtn'], go: 'usb/home', p: [9, 56] },
  { m: R, n: 'Name a channel', say: 'rename channel, label, scribble strip, color, colour', steps: ['Open Setup and go to the Scribble Strip tab.', 'Choose the channel with the first knob under the display.', 'Turn the second knob for a color.', 'Turn the fourth knob to a ready-made name and press it, or press the fifth knob to type your own.'], c: ['k-setup', 'encoder'], go: 'setup/scribble', p: [50] },
  { m: R, n: 'Go back to factory settings', say: 'factory reset, initialize, start over', steps: ['Open Setup and go to the Config tab.', 'Choose Console with the first knob under the display and press it.', 'The mixer asks if you are sure. Press the right Page Select key to confirm, or the left one to cancel.'], c: ['k-setup', 'pagekeys'], go: 'setup/config', p: [47] },
  { m: R, n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Put the firmware file on the top level of a USB drive, not in a folder.', 'Plug the drive in while the mixer is off.', 'Hold the USB button while you switch the mixer on. The update takes 2 to 3 minutes longer than a normal start.'], c: ['usb', 'usbbtn', 'power'], p: [8] },
  { m: R, n: 'Unlock the mixer', say: 'locked, display shows X, nothing responds', steps: ['Hold HOME for about 5 seconds.'], c: ['k-home'], p: [8] },
  { m: C, n: 'Load a scene', say: 'recall scene, next scene', steps: ['Press SCENE/SETUP briefly. The light turns green.', 'Turn SELECT to choose the next scene.', 'Press SELECT to load it.'], c: ['scenebtn', 'select'], go: 'scene', p: [9] },
  { m: C, n: 'Listen to one channel', say: 'solo, pfl, hear one microphone', steps: ['Turn SELECT to the channel.', 'Press SELECT to solo it.', 'Hold SELECT to clear all solos.'], c: ['select'], go: 'channel', p: [9] },
  { m: C, n: 'Lock the mixer', say: 'stop others from changing settings', steps: ['Hold SCENE/SETUP to open Setup.', 'Turn SELECT to Lock and press it.', 'Turn SELECT to the right. The display turns red and shows LOCKED.'], c: ['scenebtn', 'select'], go: 'setup/8', p: [9] },
  { m: C, n: 'Unlock the mixer', say: 'locked, red display, nothing responds', steps: ['Hold SCENE/SETUP for 5 seconds.'], c: ['scenebtn'], go: 'setup/8', p: [9] },
  { m: C, n: 'Change the network address', say: 'ip address, connect ipad, network settings', steps: ['Hold SCENE/SETUP to open Setup.', 'Turn SELECT to IP Address and press it.', 'Turn to set the first number and press to go to the next. After the fourth number, a press confirms.'], c: ['scenebtn', 'select'], go: 'setup/5', p: [9] },
];
