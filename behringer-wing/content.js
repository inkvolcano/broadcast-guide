/* Behringer WING: all text. Every page number belongs to the one user manual for the WING series (October 2025). */
const CDN = 'https://cdn-media.empowertribe.com/';
const MAN = { url: WMAN, name: 'Official WING series user manual (PDF)', date: 'October 2025', size: '167 pages', offset: 0 };
const SRC = [{ n: 'WING dimension drawing, PDF (shape and sizes only)', url: CDN + 'a8c998d19b0af1283e740ba3cbde2185/BE_0603-AFC_WING_DRW-Dimensional.pdf' }, { n: 'WING product page: photos (labels, colors and rear panel)', url: 'https://www.behringer.com/en/products/0603-AEN' }];
const GROUPS = [
  { id: 'display', n: 'Main display', about: 'The touch screen with its keys and knobs. You can tilt it.' },
  { id: 'mon', n: 'USB, monitoring and talkback' },
  { id: 'faders', n: 'Faders and layers', about: 'Three fader sections: 12 on the left, 8 in the center and 4 on the right. The layer buttons change what they control.' },
  { id: 'strip', n: 'Channel strip', about: 'Knobs and buttons for the channel you have selected.' },
  { id: 'four', n: '4-channel section', about: 'Changes four channels without selecting them. A second person can work here.' },
  { id: 'cc', n: 'Custom controls', about: 'Knobs and buttons that you give your own function.' },
  { id: 'audio', n: 'Analog audio' }, { id: 'net', n: 'Digital audio and network' }, { id: 'ctl', n: 'Control and power' },
];
const key = (id, label, n, what, p, go, o) => ({ id: 'k-' + id, n, label, g: 'display', what, p, go, zoom: 4.5, ...o });
const CONTROLS = [
  // ---- main display
  { id: 'screen', n: 'Touch screen', g: 'display', what: 'Shows the settings and lets you change all of them by touch.', p: [13, 166], spec: [['Size', '10.1 inch, 1280 x 800'], ['Tilt', '15° to 60°']], go: 'home' },
  { id: 'knobs', n: 'Six touch knobs', g: 'display', what: 'Change the six values at the bottom of the screen. Touching a knob lights up its value.', p: 13, go: 'home' },
  { id: 'fine', n: 'Extra knob', g: 'display', what: 'Fine changes to the item you selected on the screen.', p: 13 },
  { id: 'blank', n: 'Blank button', g: 'display', what: 'Its job depends on the screen. For example, you tap the tempo with it while you edit a delay.', use: 'Hold it and turn the knob under the main meter to change the brightness of the display.', p: [14, 91], k: 'tap tempo brightness' },
  { id: 'clrsolo', n: 'Clear Solo button', label: 'CLR SOLO', g: 'display', what: 'Switches off every solo at once.', use: 'Hold it and press UTILITY to save a picture of the screen on a USB drive. The drive needs a folder named “screens”.', p: [14, 91], k: 'screenshot' },
  { id: 'mainmeter', n: 'Main meter', g: 'display', what: 'Shows the stereo level of a bus that you choose.', use: 'Choose what it shows on the Surface tab of Setup.', spec: [['Steps', '18, from -60 dB to clip']], p: [14, 47, 167], go: 'surface' },
  key('home', 'HOME', 'Home key', 'Opens the overview of the selected channel.', [30, 91], 'home', { use: 'Hold it to lock or unlock the console. The sound keeps going.', k: 'lock unlock' }),
  key('effects', 'EFFECTS', 'Effects key', 'Opens the sixteen effect slots.', 36, 'effects'),
  key('meters', 'METERS', 'Meters key', 'Opens the level meters of everything.', 37, 'meters'),
  key('routing', 'ROUTING', 'Routing key', 'Opens the screens that connect inputs, channels and outputs.', 38, 'channels'),
  key('setup', 'SETUP', 'Setup key', 'Opens the settings of the console.', [41, 25], 'general', { use: 'Press it twice to open Custom Controls.' }),
  key('library', 'LIBRARY', 'Library key', 'Opens your saved shows, snapshots and presets.', [52, 91], 'lib-show', { use: 'Hold it while you switch on the console to skip the files that load at startup.' }),
  key('utility', 'UTILITY', 'Utility key', 'Offers extra functions on some screens. It lights up only where it does something.', [13, 42], undefined, { use: 'Hold it while you switch on the console to register an optional network audio module.' }),

  // ---- USB, monitoring, talkback
  { id: 'monview', n: 'View button', label: 'VIEW', g: 'mon', what: 'Opens the Monitors screen.', use: 'Hold it to open the USB recorder.', p: 20, go: 'monitors' },
  { id: 'usb', n: 'USB port', label: 'USB AUDIO/DATA', g: 'mon', what: 'Takes a USB drive, to save settings and to record and play sound. It also charges a phone or tablet.', warn: 'Remove the drive only when the amber ACCESS light is off.', spec: [['Power', '5 V, 1 A'], ['Files', 'WAV, 2 or 4 tracks']], p: [24, 165], go: 'usbrec', k: 'record stick' },
  { id: 'talklevel', n: 'Talk level knob', label: 'TALK LEVEL', g: 'mon', what: 'Sets the volume of the talkback microphone.', p: 24 },
  { id: 'phoneslevel', n: 'Phones level knob', label: 'PHONES LEVEL', g: 'mon', what: 'Sets the headphone volume.', p: 24, go: 'monitors' },
  { id: 'monlevel', n: 'Monitor level knob', label: 'MONITOR LEVEL', g: 'mon', what: 'Sets the volume of the monitor speakers.', p: 24, go: 'monitors' },
  { id: 'talk', n: 'Talk A and Talk B buttons', label: 'TALK A, TALK B', g: 'mon', what: 'Send your voice to the places set up for A or B.', use: 'Tap to keep it on, or hold it while you talk. You can change this on the Monitors screen.', p: [24, 81], go: 'monitors', k: 'talkback speak to stage' },
  { id: 'dim', n: 'Dim button', label: 'DIM, ATTENUATE', g: 'mon', what: 'Turns the monitors down for a moment.', use: 'Hold it to mute them. The button then blinks. Press it again to undo.', p: 24, go: 'monitors' },
  { id: 'mono', n: 'Mono button', label: 'MONO', g: 'mon', what: 'Plays the monitors in mono.', use: 'Hold it to swap left and right. The button then blinks. Press it again to undo.', p: 24, go: 'monitors' },

  // ---- faders
  { id: 'fview', n: 'View buttons', label: 'VIEW', g: 'faders', what: 'Show the channels of that fader section on the display.', use: 'Hold one to open Config, where you decide what is on each layer.', p: 20, go: 'overview', try: [['Left', 'go:overviewL'], ['Center', 'go:overview'], ['Hold: Config', 'go:config']] },
  { id: 'llayer', n: 'Left layer buttons', g: 'faders', what: 'Choose what the 12 faders on the left control.', pos: [['1-12, 13-24, 25-36', 'Input channels'], ['37-40 AUX IN', 'Input channels 37 to 40 and aux channels 1 to 8'], ['BUS MASTER', 'Buses 1 to 16'], ['USER 1, USER 2', 'Empty layers for you to fill']], p: [14, 15], go: 'config', k: 'more channels bank' },
  { id: 'clayer', n: 'Center layer buttons', g: 'faders', what: 'Choose what the 8 faders in the center control.', pos: [['DCA', 'DCA groups 1 to 16'], ['MAIN MATRIX', 'Mains 1 to 4 and matrices 1 to 8'], ['AUX IN', 'Aux channels 1 to 8'], ['BUS MASTER', 'Buses 1 to 16'], ['USER 1, USER 2', 'Empty layers for you to fill']], p: 15, go: 'overview' },
  { id: 'rlayer', n: 'Right layer buttons', g: 'faders', what: 'Choose what the 4 faders on the right control.', pos: [['MAIN MATRIX', 'Mains 1 to 4 and matrices 1 to 8'], ['DCA', 'DCA groups 1 to 16'], ['INPUTS', 'Input channels 1 to 40'], ['AUX IN', 'Aux channels 1 to 8'], ['BUS MASTER', 'Buses 1 to 16'], ['USER 1, USER 2', 'Empty layers for you to fill']], p: 15 },
  { id: 'shift', n: 'Arrow buttons', label: '◀4, 4▶', g: 'faders', what: 'Move the faders 4 channels along when a layer has more channels than faders.', use: 'They can also move a whole page. Change this on the Surface tab of Setup.', p: [14, 49], go: 'surface' },
  { id: 'sof', n: 'Sends on Faders button', label: 'SOF FLIP', g: 'faders', what: 'Turns the faders into send levels.', pos: [['One bus', 'Select a bus on the center or right faders. The channel faders now set how much goes to it. Unmute a channel to switch its send on.'], ['One channel', 'Select an input channel. The bus faders show where it goes.']], p: 28, go: 'sends', k: 'monitor mix aux' },
  { id: 'lcd', n: 'Channel display', g: 'faders', what: 'Shows the number, name and icon of the channel. The color bar above it helps you find groups.', use: 'Change the name, icon and color on the Channel Home screen.', p: [19, 31], go: 'home', k: 'scribble strip label' },
  { id: 'select', n: 'Select button', label: 'SELECT', g: 'faders', what: 'Points the channel strip and the display at this channel.', use: 'A second press opens Channel Home, opens the effect of a bus, or does nothing. You choose this in Setup.', p: [19, 48], go: 'home' },
  { id: 'solo', n: 'Solo button', label: 'SOLO', g: 'faders', what: 'Lets you listen to this channel, together with others you solo.', p: [21, 45], go: 'audio', k: 'pfl listen' },
  { id: 'meter', n: 'Channel meter', g: 'faders', what: 'Shows the stereo level of the channel.', pos: [['DYN light', 'The compressor is working'], ['GATE light', 'The signal is below the gate, so the gate turns it down']], spec: [['Range', '-60 dB to clip']], p: 21, go: 'surface' },
  { id: 'mute', n: 'Mute button', label: 'MUTE', g: 'faders', what: 'Silences the channel.', p: 21 },
  { id: 'fader', n: 'Fader', g: 'faders', what: 'Sets the level of the channel. Faders move by themselves when you change the layer.', spec: [['Type', 'Motorized, 100 mm, 12 + 8 + 4']], p: [14, 49, 167], k: 'louder quieter volume' },

  // ---- channel strip
  { id: 'csview', n: 'View button', label: 'VIEW', g: 'strip', what: 'Opens the Input screen of the selected channel.', p: 20, go: 'input' },
  { id: 'csdisp', n: 'Channel strip display', g: 'strip', what: 'Shows the setting that you are changing.', use: 'The dots at the bottom right show how many settings the block has. Press its button again for the next one.', spec: [['Size', '2.4 inch, 320 x 240']], p: [22, 167] },
  { id: 'csdetail', n: 'Channel detail lights', label: 'CHANNEL STRIP DETAILS', g: 'strip', what: 'Show how the input of the selected channel is set up, such as 48 V, filters, stereo or mono.', p: 22, go: 'input' },
  { id: 'cslevel', n: 'Level meter', label: 'LEVEL', g: 'strip', what: 'Shows the level of the selected channel.', p: 22 },
  { id: 'csgr', n: 'GR meter', label: 'GR', g: 'strip', what: 'One of the channel strip meters. The scale runs from -2 to -21.', use: 'The manual does not explain it separately.', p: 22 },
  { id: 'cssend', n: 'Bus send lights', label: 'BUS SEND', g: 'strip', what: 'Show to which of the 16 buses the channel goes.', p: 22, go: 'bussends' },
  { id: 'csgroup', n: 'Group lights', label: 'GROUPS', g: 'strip', what: 'Show the mains, automix group, DCA groups and mute groups of the channel.', p: 22 },
  { id: 'procknob', n: 'Processing knobs', label: 'CHANNEL PROCESSING', g: 'strip', what: 'Each knob changes the block of the button below it. Touching a knob is enough to show the block.', p: [22, 48], go: 'input' },
  { id: 'proc', n: 'Processing buttons', label: 'INPUT, FILTER, GATE, COMP, INSERT, MAIN', g: 'strip', what: 'Show a block of the channel on the small display.', pos: [['Press', 'Shows the block'], ['Press again', 'Goes to the next setting of the block'], ['Hold', 'Switches the block on or off']], p: 22, try: [['Input', 'go:input'], ['Filter', 'go:filter'], ['Main', 'go:mainsends']], k: 'gate compressor noise' },
  { id: 'eqbtn', n: 'EQ button', label: 'EQ', g: 'strip', what: 'Hold it to switch the equalizer on or off.', p: 22, go: 'home' },
  { id: 'eqshift', n: 'EQ Shift button', label: 'SHIFT, 5-8', g: 'strip', what: 'Gives the four EQ knobs the other bands: the low and high shelf, or more bands on a bus.', p: 22 },
  { id: 'eqknob', n: 'EQ band knobs', label: 'CHANNEL EQUALIZER', g: 'strip', what: 'Touch a knob to choose its band, then turn it.', spec: [['Bands', '6 on input channels, 8 on buses']], p: 22, k: 'bass treble tone' },
  { id: 'eqsel', n: 'Gain, Width and Freq buttons', label: 'GAIN, WIDTH, FREQ', g: 'strip', what: 'Choose what the EQ knob changes: how much, how wide, or which frequency.', p: 22 },
  { id: 'eqtype', n: 'Filter shape lights', g: 'strip', what: 'Two small windows with a shelf, a bell and a cut shape. The manual does not explain them.', p: 22 },
  { id: 'eqblend', n: 'Blend/Mix knob', label: 'BLEND/MIX', g: 'strip', what: 'Makes the whole EQ weaker or stronger. Above 100% it gets stronger than you set it.', p: 23 },
  { id: 'eqlisten', n: 'Listen button', label: 'LISTEN, EQ-BAND/KEY', g: 'strip', what: 'Lets you hear only the EQ band you selected.', p: 22 },

  // ---- 4-channel section
  { id: 'fourlayer', n: 'Function buttons', g: 'four', what: 'Choose what the four knobs and buttons below do.', pos: [['GAIN 48V', 'Knob: preamp gain. Button: phantom power'], ['GATE', 'Knob: threshold. Button: on or off'], ['COMP', 'Knob: threshold. Button: on or off'], ['FILTER', 'Knob: low cut, press again for high cut. Button: low cut on or off'], ['PAN MAIN', 'Knob: pan, press again for width. Button: send to main 1'], ['F1, F2, F3', 'Knob: level to a bus. Button: send on or off. Hold F1 to F3 to change the bus']], p: 23, go: 'surface', k: 'gain phantom power 48v lower gain preamp' },
  { id: 'fourlcd', n: '4-channel display', g: 'four', what: 'Shows the values of the four channels.', p: 23 },
  { id: 'fourknob', n: 'Four knobs', g: 'four', what: 'Change the chosen setting for four channels.', p: 23, k: 'gain' },
  { id: 'fourbtn', n: 'Four buttons', g: 'four', what: 'Switch the chosen function on or off for each channel.', p: 23, k: 'phantom 48v' },

  // ---- custom controls
  { id: 'ccview', n: 'View buttons', label: 'VIEW', g: 'cc', what: 'Open the Custom Controls screen.', p: [20, 25], go: 'cc' },
  { id: 'cclcd', n: 'Upper custom display', g: 'cc', what: 'Shows what the four knobs and eight buttons below it do.', use: 'Put * in front of a name to see the value too.', p: 26, go: 'cc' },
  { id: 'ccnum', n: 'Number display', g: 'cc', what: 'Two digits beside the custom knobs. The manual does not explain it. The photo shows a 7.', p: 27 },
  { id: 'ccknob', n: 'Custom knobs', label: 'CUSTOM CONTROLS', g: 'cc', what: 'Four knobs that you give your own function, on 16 layers.', p: 26, go: 'cc' },
  { id: 'ccbtn', n: 'Custom buttons', g: 'cc', what: 'Eight buttons that you give your own function, on 16 layers.', use: 'If a button has more than two settings, hold it and turn the knob above it.', p: [25, 26], go: 'cc', k: 'user button assign' },
  { id: 'ccud', n: 'Preset Up and Down buttons', label: 'PRESETS UP, DOWN', g: 'cc', what: 'Step through the 16 layers of the upper controls.', p: 26 },
  { id: 'ccrow', n: 'Lower layer buttons', g: 'cc', what: 'Choose what the lower display and its eight buttons do.', pos: [['USER', 'Your own functions'], ['2-TRACK TRANSP', 'USB recorder'], ['MULTI TRANSP', 'WING-LIVE recorder'], ['MUTE GROUPS', 'The 8 mute groups'], ['SHOW CNTRL', 'Scenes of the open show']], p: 26, try: [['USB recorder', 'go:usbrec'], ['WING-LIVE', 'go:live'], ['Mute groups', 'go:mutegrp'], ['Show', 'go:lib-open']], k: 'mute group play record' },
  { id: 'cclowlcd', n: 'Lower custom display', g: 'cc', what: 'Shows what the eight buttons below it do.', p: 27, go: 'cc' },
  { id: 'cclowbtn', n: 'Lower custom buttons', g: 'cc', what: 'Do what the lower display shows.', p: 26 },
  { id: 'daw', n: 'DAW button', label: 'DAW, REMOTE CONTROL', g: 'cc', what: 'Makes the console control recording software on a computer.', use: 'Switch on DAW Enable in Setup first.', p: [27, 51], go: 'daw' },
  { id: 'arrows', n: 'Arrow buttons', g: 'cc', what: 'Move to the setting you want on the display.', p: [26, 43] },
  { id: 'wheel', n: 'Wheel', g: 'cc', what: 'Changes the selected setting. In DAW mode it moves the play position.', use: 'Switch this on with USE CRSR/WHEEL on the General tab of Setup.', p: [26, 27, 43], go: 'general' },

  // ---- analog audio
  { id: 'micin', n: 'Inputs 1 to 8', label: 'IN 1-8', g: 'audio', what: 'Connect microphones and other sound sources.', spec: [['Connector', 'Combo, XLR or 1/4 inch'], ['Highest input level', '+21 dBu'], ['Phantom power', '48 V, per input']], p: [10, 165, 166], go: 'sources', k: 'mic microphone xlr' },
  { id: 'xlrout', n: 'Outputs 1 to 8', label: 'OUT 1-8', g: 'audio', what: 'Send sound to other equipment, such as the PA.', spec: [['Connector', 'XLR'], ['Level', '+4 dBu nominal, +21 dBu maximum']], p: [10, 166], go: 'outputs' },
  { id: 'auxin', n: 'Aux inputs 1 to 8', label: 'AUX IN 1-8', g: 'audio', what: 'Connect equipment with line level, such as a player.', spec: [['Connector', '1/4 inch, balanced'], ['Highest input level', '+16 dBu']], p: [10, 39, 166], go: 'channels' },
  { id: 'auxout', n: 'Aux outputs 1 to 8', label: 'AUX OUT 1-8', g: 'audio', what: 'Send line level sound to other equipment.', use: 'Outputs 7 and 8 carry the same sound as the headphone sockets.', spec: [['Connector', '1/4 inch, balanced'], ['Level', '+4 dBu nominal, +16 dBu maximum']], p: [10, 24, 166], go: 'outputs' },
  { id: 'phones', n: 'Headphone sockets', label: 'PHONES', g: 'audio', what: 'Two sockets under the rear corners of the top. Both play the same sound.', spec: [['Connector', '1/4 inch, stereo']], p: [10, 24], go: 'monitors', k: 'headphones' },

  // ---- digital
  { id: 'ether', n: 'Ethernet ports', label: 'CONTROL/AUDIO NETWORK', g: 'net', what: 'Connect the console to a network, for the remote apps and for sound with an optional module.', use: 'Up to 16 devices can control the console at the same time.', spec: [['Ports', 'Two, 1 Gbit/s']], p: [11, 50, 166], go: 'remote', k: 'wifi ipad app' },
  { id: 'usbb', n: 'USB port for a computer', g: 'net', what: 'Carries 48 channels each way to a computer. Also for MIDI, firmware and saved files.', spec: [['Connector', 'USB type B, USB 2.0']], p: [11, 165], go: 'audio', k: 'daw recording' },
  { id: 'aes50', n: 'AES50 ports A, B and C', label: 'AES50 SUPERMAC PORTS', g: 'net', what: 'Connect stage boxes and other consoles. Each port carries 48 channels in and out.', use: 'They work with X32 and M32 mixers, and with Behringer S and Midas DL stage boxes.', spec: [['Cable', 'Shielded Cat-5e with lockable ends'], ['Longest cable', '80 m']], p: 11, go: 'channels', k: 'stage box s16 snake' },
  { id: 'sc', n: 'StageConnect socket', label: 'StageConnect', g: 'net', what: 'Carries 32 digital channels over one XLR cable. You choose how many go in and out.', spec: [['Cable', 'Balanced XLR, 110 ohm DMX cable advised'], ['Longest cable', '40 m'], ['Supplies', '12 V, 18 W']], p: [11, 12, 165] },
  { id: 'aes', n: 'AES/EBU out and in', label: 'DIGITAL AUDIO AES/EBU', g: 'net', what: 'One stereo digital output and one stereo digital input.', spec: [['Connector', 'XLR']], p: [12, 165] },
  { id: 'slot', n: 'Expansion slot with WING-LIVE card', label: 'EXPANSION SLOT, WING-LIVE', g: 'net', what: 'Records and plays up to 64 channels on two SD cards.', use: 'You can swap the card for one with Dante or MADI. The WING-LIVE card can hold a CR123 battery, so a recording is saved if the power fails.', warn: 'Unplug the console before you take the card out.', spec: [['Cards', 'SD or SDHC, FAT32'], ['Sound', '48 kHz, 32 bit']], p: [12, 83, 86], go: 'live', k: 'multitrack record sd' },

  // ---- control and power
  { id: 'lamp', n: 'Lamp socket', label: 'LAMP', g: 'ctl', what: 'Powers a standard 12 V lamp. Set its brightness in Setup, General.', spec: [['Lamp', '12 V, 5 W (printed on the panel)']], p: [10, 43], go: 'general' },
  { id: 'patchlight', n: 'Rear panel lights', g: 'ctl', what: 'Light up the rear panel, so you can see the sockets in the dark. Set them with PATCH in Setup, General.', p: 43, go: 'general' },
  { id: 'midi', n: 'MIDI out and in', label: 'MIDI OUT, IN', g: 'ctl', what: 'Send and receive MIDI commands.', spec: [['Connector', '5-pin DIN']], p: [10, 49], go: 'remote' },
  { id: 'gpio', n: 'GPIO sockets', label: 'GPIO 1-2, 3-4', g: 'ctl', what: 'Four simple contacts, for things like a foot switch.', use: 'Set them up with the GPIO button on the Custom Controls screen.', spec: [['Connector', 'Two 1/4 inch sockets, two contacts each']], p: [10, 27], go: 'cc', k: 'footswitch foot pedal' },
  { id: 'power', n: 'Power switch and mains socket', label: 'POWER', g: 'ctl', what: 'Switches the console on and off.', use: 'First go to SETUP and press SHUTDOWN. Switch off when the screen says it is safe.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '130 W']], p: [42, 166, 167], go: 'general', k: 'turn off restart' },
];

const MENUS = {
  title: 'Touch screen', frame: 'menu.html', intro: 'Press the keys and the buttons on the screen, as on the console. Each screen is redrawn from a picture in the manual, with the names and values of that picture. So every screen has its own example channel.',
  tabs: WGROUPS.map(g => ({ n: g.n, p: g.p, what: g.what, items: g.s.flatMap(s => [{ n: s.n, p: s.p, what: s.what + (s.x ? ' The manual has no picture of this screen.' : ''), go: s.id, k: s.k }, ...s.items.map(([n, what, p]) => ({ n, what, p: p || s.p, go: s.id, at: s.n + ' screen', k: s.k }))]) })),
};
const GAPS = [
  'Gate, EQ, Comp and Insert screens: the manual describes them but shows no picture of the whole screen. We describe them in words and do not draw them. The same goes for the Icon/Color, Name and Tags tabs.',
  'The pages with all effects and their settings (92 to 164 of the manual) are not copied here. Use the manual link for those.',
  'Screens show the example from the manual, so meters, colors and names do not match each other. Small pictures of instruments and effect units are simplified or left out. Levels and curves are drawn roughly.',
  'The product photo shows an older version of the Home screen. We used the newer pictures from the manual.',
  'The General screen in the manual comes from a WING COMPACT. The text says a WING also has settings for the channel strip display and for a light under the console (GLOW). The manual does not show where that light is, so it is not on the model.',
  'Dimensions: the specifications say 575 mm deep and the drawing says 574 mm. We used the drawing.',
  'Display tilt: the specifications say 15° to 60°, and the drawing shows 14° closed and 64° at most. The model shows it opened to 64°.',
  'The specifications count 8 aux outputs as 6 plus 2 for monitors or headphones. The rear panel has 8 sockets.',
  'GR meter, filter shape lights and the number display: the manual does not explain them. We only say what you can see.',
  'Behringer gives no numbers for the height of the knobs, the thickness of the wooden rest or the hinge of the display. These are read from the drawing and photos, so they can be off by a few millimeters.',
  'The stand of the display and the space under it follow the drawing and the rear photo. Hidden parts there are estimated.',
  'The console carries Behringer and WING logos. We left them out and use plain text.',
];
/* Jobs in steps, for the search by task (CONVENTIONS.md). */
const TASKS = [
  { n: 'Set the gain of a microphone', say: 'lower gain, raise gain, too loud, distortion, clipping, preamp, input level', steps: ['Use the 4-channel section, top right. Press GAIN 48V.', 'Turn the knob of the channel to set the preamp gain.', 'Or press ROUTING, open Sources, select the source and set its gain there.'], c: ['fourlayer', 'fourknob', 'k-routing'], go: 'sources', p: [23, 40] },
  { n: 'Switch on phantom power', say: '48 volt, condenser microphone, no sound from microphone, phantom', steps: ['Press GAIN 48V in the 4-channel section.', 'Press the button under the knob of the channel.', 'You can also use the +48V button on the Sources screen.'], c: ['fourlayer', 'fourbtn'], go: 'sources', p: [23, 40] },
  { n: 'Connect an input to a channel', say: 'patch, routing, assign source, stage box to channel', steps: ['Press ROUTING and open Channels.', 'Check that the lock is green.', 'Press the channel on the left.', 'Pick a Source Group, then press the source.', 'With +1 AUTO on, the next channel is selected for you.'], c: ['k-routing'], go: 'channels', p: 39 },
  { n: 'Make a monitor mix with the faders', say: 'aux mix, stage monitor, in-ear mix, sends on fader, bus mix', steps: ['Press SELECT on the bus, on the center or right faders.', 'Press SOF FLIP.', 'Set how much of each channel goes to the bus with the channel faders. Unmute a channel to switch its send on.', 'Press SOF FLIP again to stop.'], c: ['select', 'sof', 'fader', 'mute'], go: 'sends', p: [28, 29] },
  { n: 'Listen to one channel on headphones', say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug in headphones under a rear corner of the console.', 'Press SOLO on the channel.', 'Set the volume with PHONES LEVEL.', 'Press CLR SOLO to switch off every solo.'], c: ['phones', 'solo', 'phoneslevel', 'clrsolo'], go: 'monitors', p: [10, 14, 21, 24] },
  { n: 'Talk to the stage', say: 'talkback, speak to musicians', steps: ['Press SETUP, open Audio, and choose a channel at TALKBACK.', 'Press VIEW in the monitoring section and choose the buses at TALK TO BUS.', 'Hold or tap TALK A.', 'Set the volume with TALK LEVEL.'], c: ['k-setup', 'monview', 'talk', 'talklevel'], go: 'monitors', p: [24, 45, 81] },
  { n: 'Name a channel', say: 'rename channel, label, scribble strip, color, colour, icon', steps: ['Press SELECT on the channel, then HOME.', 'Open the ICON/COLOR tab to choose a picture and a color.', 'Open the NAME tab and type the name.'], c: ['select', 'k-home', 'lcd'], go: 'home', p: 31 },
  { n: 'Change what is on the faders', say: 'move channel, fader order, layer, arrange, user layer', steps: ['Hold the VIEW button of the fader section. Config opens.', 'Choose the layer on the right side of the screen.', 'Drag a channel from the top to the row at the bottom.', 'Drag a fader out of the row to remove it.'], c: ['fview', 'llayer'], go: 'config', p: [64, 65] },
  { n: 'Mute several channels with one button', say: 'mute group, mute all microphones', steps: ['Press VIEW in a fader section, then MUTEGRP at the top of the screen.', 'Press the grid of a mute group, then select the channels.', 'Press the button of the group on the right of the screen, or use MUTE GROUPS in the custom controls.'], c: ['fview', 'ccrow'], go: 'mutegrp', p: [26, 66, 67] },
  { n: 'Save all settings', say: 'save scene, snapshot, store, recall', steps: ['Press LIBRARY and open SNAP.', 'Press SAVE to make a new snapshot.', 'To go back to it later, select it and press LOAD.'], c: ['k-library'], go: 'lib-snap', p: 54 },
  { n: 'Record many tracks on an SD card', say: 'multitrack recording, wing-live, record all channels', steps: ['Put an SD card in the WING-LIVE card at the rear.', 'Press ROUTING, open Outputs and pick the group WLIVE REC. Choose what goes to each track.', 'Press the SD card icon at the top of the screen and press the red record button.', 'For more than 32 channels, use two cards and press LINK CARDS first.'], c: ['slot', 'k-routing'], go: 'live', p: [83, 84] },
  { n: 'Record to a USB drive', say: 'record the mix, stereo recording, usb stick', steps: ['Put a USB drive in the USB port on top.', 'Press ROUTING, open Outputs and pick the group RECORDER. Choose what to record.', 'Hold VIEW in the monitoring section, or press the USB icon on the screen.', 'Press REC.'], c: ['usb', 'monview'], go: 'usbrec', p: [20, 83, 86] },
  { n: 'Lock the console', say: 'lock screen, unlock, nothing responds, prevent changes', steps: ['Hold HOME. The surface and the screen stop reacting, the sound keeps going.', 'Hold HOME again to unlock.', 'If you locked it with HOME and other buttons, hold those same buttons.'], c: ['k-home'], p: 91 },
  { n: 'Switch off safely or restart', say: 'shutdown, reboot, power off', steps: ['Press SETUP and then SHUTDOWN on the screen.', 'Wait for the message that it is safe.', 'Use the power switch. Or restart: hold EFFECTS and press HOME.'], c: ['k-setup', 'power', 'k-effects', 'k-home'], go: 'general', p: [42, 90] },
  { n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Put the firmware file for your model on a USB drive formatted as FAT32, and put the drive in the USB port.', 'Press SETUP, open General and press UPDATE.', 'Select the file and press UPDATE.', 'Press SHUTDOWN and confirm. Then hold EFFECTS and press HOME.'], c: ['usb', 'k-setup'], go: 'general', p: 88 },
  { n: 'Go back to the starting settings', say: 'factory reset, initialize, start over, problem after loading scene', steps: ['Press SETUP and then INITIALIZE CONSOLE. Choose what to reset.', 'Or hold CLR SOLO while you switch the console on. Saved snapshots are kept.'], c: ['k-setup', 'clrsolo'], go: 'general', p: [41, 91] },
];
