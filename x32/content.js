// Behringer X32 (full-size console): all content for the guide.
// Every fact is from the official "X32 Digital Mixer Preliminary User Manual"; p = PDF page = printed page.
// Record shapes follow ../CONVENTIONS.md. device.js builds the 3D model; menu.html is the working display.
const MANUAL = {
  title: 'X32 Digital Mixer Preliminary User Manual',
  url: 'https://cdn-media.empowertribe.com/e452c7959c0d4002908c23044a9558a7/8849399545886.pdf',
  product: 'https://www.behringer.com/en/products/0603-ACE',
  offset: 0,
  shape: [
    { n: 'Behringer X32 product page: photos from every side (shape and colors only)', url: 'https://www.behringer.com/en/products/0603-ACE' },
    { n: 'Behringer X32 CAD drawing, DXF, 86 MB (shape and sizes only)', url: 'https://cdn-media.empowertribe.com/fcd3e1dee24a45989645da33e95bd235/X32.dxf' },
  ],
};

const GROUPS = [
  { id: 'strip',   n: 'Channel strip', p: 13, about: 'Knobs and buttons for the one channel you have selected.' },
  { id: 'input',   n: 'Input channels', p: 14, about: 'Sixteen identical fader strips. The layer buttons change which channels they control.' },
  { id: 'display', n: 'Display and monitoring', p: 15, about: 'The main screen, its keys, headphones, monitors and talkback.' },
  { id: 'bus',     n: 'Groups, buses and main', p: 16, about: 'Eight strips for DCA groups, mix buses and matrices, plus the main fader.' },
  { id: 'assign',  n: 'Scenes, assign and mute groups', p: 17, about: 'Saved scenes, controls you set up yourself, and the six mute groups.' },
  { id: 'rear',    n: 'Rear panel and side sockets', p: 17, about: 'Every connection on the back, and the headphone sockets in the sides.' },
];

const CONTROLS = [
  // ---- Channel strip, page 13
  { id: 'gain', n: 'Gain knob', label: 'GAIN', g: 'strip', what: 'Sets the preamp gain of the selected channel.', use: 'Press Select on a channel first. The knob goes dark when an output bus is selected, because a bus has no input gain.', p: [13, 6], go: 'home/config' },
  { id: 'inmeter', n: 'Preamp level meter', label: 'LEVEL / dB', g: 'strip', what: 'Shows the level of the selected channel.', p: [13] },
  { id: 'phantom', n: 'Phantom power button', label: '48V', g: 'strip', what: 'Sends 48 V phantom power to the selected input, for condenser microphones.', warn: 'Mute the channel before you switch this on or off. The change can make an audible pop.', p: [13] },
  { id: 'phase', n: 'Phase button', label: 'Ø', g: 'strip', what: 'Reverses the phase of the selected channel.', p: [13] },
  { id: 'lowfreq', n: 'Low cut frequency knob', label: 'FREQUENCY', g: 'strip', what: 'Sets the frequency below which the low cut filter removes sound.', p: [13], go: 'home/config' },
  { id: 'lowcut', n: 'Low cut button', label: 'LOW CUT', g: 'strip', what: 'Switches the low cut filter on or off, to remove unwanted low sound.', p: [13], go: 'home/config' },
  { id: 'gatethr', n: 'Gate threshold knob', label: 'THRESHOLD', g: 'strip', what: 'Sets the level at which the noise gate acts. When the signal drops below it, the gate silences the channel.', p: [13], go: 'home/gate' },
  { id: 'gate', n: 'Gate button', label: 'GATE / DUCKER', g: 'strip', what: 'Switches the noise gate on or off.', p: [13], go: 'home/gate' },
  { id: 'grmeter', n: 'Gate and dynamics meter', label: 'GR / dB', g: 'strip', what: 'Shows gain reduction, with a light for the gate and one for the compressor.', p: [13] },
  { id: 'compthr', n: 'Dynamics threshold knob', label: 'THRESHOLD', g: 'strip', what: 'Sets the level at which the compressor acts. Peaks that reach it are compressed.', p: [13], go: 'home/dyn' },
  { id: 'comp', n: 'Compressor button', label: 'COMP / EXP', g: 'strip', what: 'Switches the compressor on or off.', p: [13], go: 'home/dyn' },
  { id: 'eqon', n: 'Equalizer button', label: 'EQUALIZER', g: 'strip', what: 'Switches the equalizer of the selected channel on or off.', p: [13], go: 'home/eq' },
  { id: 'eqband', n: 'EQ band buttons', label: 'HIGH, HIGH MID, LOW MID, LOW', g: 'strip', what: 'Choose which band the three EQ knobs adjust.', use: 'Input channels have four bands. Buses have six.', p: [13, 49], go: 'home/eq' },
  { id: 'eqmode', n: 'EQ mode button', label: 'MODE', g: 'strip', what: 'Steps through the filter types for the selected band. The lights beside it show which one is active.', pos: [['HCUT / LCUT', 'High cut and low cut'], ['HSHV / LSHV', 'High shelf and low shelf'], ['PEQ', 'Standard parametric'], ['VEQ', 'Vintage style']], p: [13, 49], go: 'home/eq' },
  { id: 'eqq', n: 'EQ Q knob', label: 'Q', g: 'strip', what: 'Sets how wide or narrow the selected band is.', p: [13], go: 'home/eq' },
  { id: 'eqfreq', n: 'EQ frequency knob', label: 'FREQ', g: 'strip', what: 'Sets the frequency the selected band works on.', use: 'Every band can move from 20 Hz to 20 kHz, so “Low” does not have to stay low.', p: [13, 49], go: 'home/eq' },
  { id: 'eqgain', n: 'EQ gain knob', label: 'GAIN', g: 'strip', what: 'Boosts or cuts the selected band.', p: [13], go: 'home/eq' },
  { id: 'sendknob', n: 'Bus send knobs', label: '1 to 4', g: 'strip', what: 'Set how much of the selected channel goes to four of the mix buses.', use: 'Choose a bank of four buses first, then turn a knob.', p: [13], go: 'home/sends' },
  { id: 'sendbank', n: 'Bus send bank buttons', label: '1-4, 5-8, 9-12, 13-16', g: 'strip', what: 'Choose which four mix buses the send knobs control.', p: [13], go: 'home/sends' },
  { id: 'usb', n: 'USB recorder port', label: 'USB RECORDER', g: 'strip', what: 'Takes a USB drive, for recording and for firmware updates.', use: 'To update: put the file on the top level of the drive, plug it in with the console off, then hold the USB View button while you switch on.', warn: 'Without a valid update file, the console stays in update mode. Switch it off and on again without holding View.', p: [13, 12], go: 'usb/home' },
  { id: 'monolevel', n: 'Mono level knob', label: 'LEVEL', g: 'strip', what: 'Sets how much of the channel goes to the mono (center) bus.', p: [13], go: 'home/main' },
  { id: 'monobus', n: 'Mono Bus button', label: 'MONO BUS', g: 'strip', what: 'Sends the selected channel to the mono (center) bus.', p: [13], go: 'home/main' },
  { id: 'pan', n: 'Pan / balance knob', label: 'PAN / BAL', g: 'strip', what: 'Places the channel left or right when Stereo Bus is on.', p: [13], go: 'home/main' },
  { id: 'stereobus', n: 'Stereo Bus button', label: 'STEREO BUS', g: 'strip', what: 'Sends the selected channel to the main left and right mix.', warn: 'A channel that must be heard in the PA needs this switched on.', p: [13, 29], go: 'home/main' },
  { id: 'view', n: 'View button', label: 'VIEW', g: 'strip', what: 'Shows the settings for its own section on the main display.', use: 'You rarely need to search through menus. Press View beside the knobs you are using.', p: [5, 13] },

  // ---- Input channels, page 14
  { id: 'remote', n: 'DAW remote button', label: 'DAW REMOTE', g: 'input', what: 'Makes the console control recording software on a computer.', use: 'Choose the protocol first, on the Remote tab of the Setup screen.', p: [14, 55], go: 'setup/remote' },
  { id: 'inlayer', n: 'Input layer buttons', g: 'input', what: 'Choose what the sixteen faders control. The active button is lit.', use: 'Try a layer below and watch the small displays on the model.', try: [['CH 1-16', 'in:0'], ['CH 17-32', 'in:1'], ['AUX / USB / FX', 'in:2'], ['BUS MASTER', 'in:3']], p: [14, 6] },
  { id: 'select', n: 'Select button', label: 'SELECT', g: 'input', what: 'Points the channel strip and main display at this channel.', use: 'Exactly one channel is selected at any time.', p: [14, 6] },
  { id: 'chmeter', n: 'Channel meter', g: 'input', what: 'Shows the signal level of the channel. Separate lights show when its gate or compressor is active.', p: [14] },
  { id: 'solo', n: 'Solo button', label: 'SOLO', g: 'input', what: 'Sends the channel to the solo bus, so you can listen to it on headphones or monitors.', use: 'It does not change what the audience or the performers hear.', p: [14, 31] },
  { id: 'lcd', n: 'Channel mini display', g: 'input', what: 'Shows the channel number, nickname, source and icon.', use: 'Change the name, color and icon on the Scribble Strip tab of the Setup screen.', spec: [['Screen', '128 x 64, with color backlight']], p: [14, 57, 69], go: 'setup/scribble' },
  { id: 'mute', n: 'Mute button', label: 'MUTE', g: 'input', what: 'Silences the channel.', p: [14] },
  { id: 'fader', n: 'Channel fader', g: 'input', what: 'Sets the channel level.', use: 'With Sends on Fader on, it sets the level sent to a mix bus instead. The faders move by themselves when you change layer.', spec: [['Type', 'Motorized, 100 mm']], p: [14, 7] },

  // ---- Display and monitoring, page 15
  { id: 'screen', n: 'Main display', g: 'display', what: 'Shows the settings of the current screen. The six fields at the bottom belong to the six encoders below them.', use: 'The bar at the top always shows the selected channel, scene, USB recorder, AES50, clock and time.', spec: [['Screen', '7 inch, 800 x 480']], p: [15, 44, 69] },
  { id: 'encoder', n: 'Push encoders', g: 'display', what: 'Change the six settings at the bottom of the display. You can turn them and press them.', pos: [['Turn', 'Changes a value or moves through a list'], ['Press', 'Switches something on or off, or confirms']], p: [15, 45] },
  { id: 'layerkeys', n: 'Layer up and down keys', label: 'LAYER', g: 'display', what: 'Show the next set of six settings when a screen has more than six.', try: [['Layer up', 'layer:-1'], ['Layer down', 'layer:1']], p: [15, 45] },
  { id: 'pagekeys', n: 'Page select keys', label: 'PAGE SELECT', g: 'display', what: 'Move left or right through the tabs of a screen. Some messages also use them to confirm or cancel.', try: [['Page left', 'page:-1'], ['Page right', 'page:1']], p: [15] },
  { id: 'mainmeter', n: 'Main and solo meters', label: 'M/C SOLO, L, R', g: 'display', what: 'Show the level of the main left and right mix, and of the mono bus.', use: 'When something is soloed, the M/C meter shows the solo level instead.', spec: [['Steps', '24, from -57 dB to clip']], p: [15, 43, 69] },
  { id: 'k-home', n: 'Home key', label: 'HOME', g: 'display', what: 'Opens the overview of the selected channel.', use: 'It also locks the console. Page 12 and page 28 disagree on how long to hold it: 5 or 3 seconds.', p: [15, 46, 28], go: 'home/home' },
  { id: 'k-meters', n: 'Meters key', label: 'METERS', g: 'display', what: 'Opens the level meters for channels, buses, inputs and outputs, and the real time analyzer.', p: [15, 50], go: 'meters/channel' },
  { id: 'k-routing', n: 'Routing key', label: 'ROUTING', g: 'display', what: 'Opens the screen that connects sockets to channels and mixes to outputs.', p: [15, 51], go: 'routing/home' },
  { id: 'k-setup', n: 'Setup key', label: 'SETUP', g: 'display', what: 'Opens the settings for the console as a whole.', p: [15, 55], go: 'setup/global' },
  { id: 'k-library', n: 'Library key', label: 'LIBRARY', g: 'display', what: 'Opens saved presets for channels, effects and routing.', p: [15, 58], go: 'library/channel' },
  { id: 'k-effects', n: 'Effects key', label: 'EFFECTS', g: 'display', what: 'Opens the eight internal effects processors.', p: [15, 59], go: 'effects/home' },
  { id: 'k-mute', n: 'Mute group key', label: 'MUTE GRP', g: 'display', what: 'Opens the mute group panel, which is also how you safely choose the channels in a group.', p: [15, 59], go: 'mutegrp/groups' },
  { id: 'k-utility', n: 'Utility key', label: 'UTILITY', g: 'display', what: 'Offers extra functions for the screen you are on, such as copy, paste, load and save.', p: [15, 5, 60], go: 'utility/utility' },
  { id: 'monlevel', n: 'Monitor level knob', label: 'MONITOR LEVEL', g: 'display', what: 'Sets the level of the monitor outputs on the rear panel.', p: [15, 7] },
  { id: 'phoneslevel', n: 'Phones level knob', label: 'PHONES LEVEL', g: 'display', what: 'Sets the headphone volume.', p: [15] },
  { id: 'monmono', n: 'Monitor mono button', label: 'MONO', g: 'display', what: 'Lets you hear the monitor signal in mono.', p: [15] },
  { id: 'dim', n: 'Dim button', label: 'DIM', g: 'display', what: 'Turns the monitor volume down. You set by how much on the Monitor tab.', p: [15, 61], go: 'monitor/monitor' },
  { id: 'lamp', n: 'Lamp socket', label: 'LAMP', g: 'display', what: 'Powers a gooseneck lamp. You set its brightness on the Talkback tab.', spec: [['Lamp', '12 V, 5 W']], p: [15, 61], go: 'monitor/talk-a' },
  { id: 'extmic', n: 'Talkback microphone socket', label: 'EXT MIC', g: 'display', what: 'Connects an external talkback microphone.', spec: [['Connector', 'XLR']], p: [15], go: 'monitor/talk-a' },
  { id: 'talklevel', n: 'Talk level knob', label: 'TALK LEVEL', g: 'display', what: 'Sets the level of the talkback microphone.', p: [15] },
  { id: 'talk', n: 'Talk A and Talk B buttons', label: 'TALK A, TALK B', g: 'display', what: 'Send your voice to the places set up for A or B, such as a mix bus.', use: 'You can set them to stay on after a press, or to work only while held.', p: [15, 61], go: 'monitor/talk-a' },

  // ---- Groups, buses and main, page 16
  { id: 'sof', n: 'Sends on Fader button', label: 'SENDS ON FADER', g: 'bus', what: 'Turns the faders into send levels for the mix buses.', pos: [['Monitor mix', 'Select a bus, switch this on, choose an input layer. The input faders now feed that bus.'], ['Check one input', 'Select the input, switch this on, choose a bus layer. The bus faders show where it goes.']], warn: 'It works for mix buses 1 to 16 only. It does not work for DCA groups, the main mix or matrices.', p: [16, 8] },
  { id: 'buslayer', n: 'Group and bus layer buttons', g: 'bus', what: 'Choose what the eight right-hand faders control. The active button is lit.', use: 'Try a layer below and watch the small displays on the model.', try: [['DCA 1-8', 'bus:0'], ['BUS 1-8', 'bus:1'], ['BUS 9-16', 'bus:2'], ['MATRIX / MAIN C', 'bus:3']], p: [16, 7] },
  { id: 'busselect', n: 'Bus Select button', label: 'SELECT', g: 'bus', what: 'Selects a bus or matrix for editing. On a DCA group, it lights the Select buttons of the channels in that group.', use: 'To add channels to a DCA group, hold its Select button and press the Select buttons of the channels.', p: [16, 8] },
  { id: 'busmeter', n: 'Bus meter', g: 'bus', what: 'Shows the level of the group or bus.', pos: [['COMP light', 'The compressor is active'], ['PRE light', 'The bus is fed from before the fader']], p: [16] },
  { id: 'bussolo', n: 'Bus Solo button', label: 'SOLO', g: 'bus', what: 'Solos the DCA group or bus.', p: [16] },
  { id: 'buslcd', n: 'Bus mini display', g: 'bus', what: 'Shows the number, nickname, source and icon of the group or bus.', p: [16], go: 'setup/scribble' },
  { id: 'busmute', n: 'Bus Mute button', label: 'MUTE', g: 'bus', what: 'Mutes the DCA group or bus.', p: [16] },
  { id: 'busfader', n: 'Bus fader', g: 'bus', what: 'Sets the level of the group or bus. It moves by itself when the layer changes.', use: 'A DCA fader changes the level of all its channels together, without mixing them into one signal.', p: [16, 32] },
  { id: 'mainselect', n: 'Main Select button', label: 'SELECT', g: 'bus', what: 'Selects the main bus for editing. The light below it shows when its compressor is active.', p: [16] },
  { id: 'clearsolo', n: 'Clear Solo button', label: 'CLEAR SOLO', g: 'bus', what: 'Switches off every solo at once.', use: 'Handy when the soloed channel is on a layer you cannot see.', p: [16, 31] },
  { id: 'mainsolo', n: 'Main Solo button', label: 'SOLO', g: 'bus', what: 'Solos the main bus.', p: [16] },
  { id: 'mainlcd', n: 'Main mini display', g: 'bus', what: 'Labels the main fader strip.', p: [16] },
  { id: 'mainmute', n: 'Main Mute button', label: 'MUTE', g: 'bus', what: 'Mutes the main bus.', p: [16] },
  { id: 'mainfader', n: 'Main fader', g: 'bus', what: 'Sets the output level of the main left and right mix. It works whatever layer is active.', p: [16, 7] },

  // ---- Scenes, assign, mute groups, page 17
  { id: 'scprev', n: 'Previous and Next buttons', label: 'PREV, NEXT', g: 'assign', what: 'Step through the saved scenes. Scenes marked “skip” are passed over.', p: [17, 65], go: 'scenes/home' },
  { id: 'scundo', n: 'Undo button', label: 'UNDO', g: 'assign', what: 'One of the scene buttons. The manual explains it for resetting the console.', use: 'Hold it while the console starts to get the factory settings. Press it again right after to return to the previous state.', p: [17, 12], go: 'scenes/home' },
  { id: 'scgo', n: 'Go button', label: 'GO', g: 'assign', what: 'Loads the scene that comes up next.', p: [17, 65], go: 'scenes/home' },
  { id: 'asgknob', n: 'Assignable knobs', label: '1 to 4', g: 'assign', what: 'Four knobs that you give your own function.', use: 'Press View in this section, choose the set, the control, then the function.', p: [17, 8], go: 'assign/set-a' },
  { id: 'asglcd', n: 'Assign displays', g: 'assign', what: 'Show what the assignable controls do in the active set.', p: [17] },
  { id: 'asgbtn', n: 'Assignable buttons', label: '5 to 12', g: 'assign', what: 'Eight buttons that you give your own function, such as muting a channel or jumping to a page.', p: [17, 8, 64], go: 'assign/set-a' },
  { id: 'asgset', n: 'Set buttons', label: 'SET A, B, C', g: 'assign', what: 'Choose which of three sets the assignable controls use. That makes 36 functions in total.', p: [17, 8], go: 'assign/home' },
  { id: 'mutegrp', n: 'Mute group buttons', label: 'MUTE GROUPS 1 to 6', g: 'assign', what: 'Mute or unmute all channels in a group with one press.', use: 'To fill a group: press MUTE GRP beside the display, hold the group button, press Select on the channels, then press MUTE GRP again.', warn: 'Switch MUTE GRP on first. That prevents you from muting channels by accident during a show.', p: [17, 8, 32], go: 'mutegrp/groups' },

  // ---- Rear, pages 17 and 18
  { id: 'monout', n: 'Monitor / control room outputs', label: 'MONITOR / CONTROL ROOM OUT', g: 'rear', what: 'Connect a pair of studio monitors.', spec: [['Connectors', 'XLR or 1/4 inch, left and right']], p: [17] },
  { id: 'xlrout', n: 'Outputs 1 to 16', label: 'OUT 1-16', g: 'rear', what: 'Send sound to other equipment, such as the PA.', use: 'Outputs 15 and 16 carry the main left and right mix unless you change it.', spec: [['Connector', 'XLR'], ['Level', '+4 dBu nominal, +21 dBu maximum']], p: [17, 69], go: 'routing/analog' },
  { id: 'power', n: 'Power switch and mains socket', label: 'POWER', g: 'rear', what: 'Switches the console on and off.', warn: 'Switch the console on first and off last, so the sound system does not get unexpected noises.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '120 W']], p: [17, 12, 69] },
  { id: 'slot', n: 'Card slot with X-USB card', label: 'SLOT', g: 'rear', what: 'Carries up to 32 channels each way between the console and a computer.', use: 'The first consoles came with an X-UF card, which has FireWire as well as USB.', spec: [['Connection', 'USB 2.0']], p: [17, 12, 37], go: 'setup/card' },
  { id: 'remoteports', n: 'Remote control ports', label: 'REMOTE CONTROL', g: 'rear', what: 'Connect a computer that controls the console.', spec: [['Connections', 'USB type B and Ethernet']], p: [17, 68], go: 'setup/network' },
  { id: 'midi', n: 'MIDI in and out', label: 'MIDI', g: 'rear', what: 'Receive and send MIDI commands, for example to change scenes.', spec: [['Connector', '5-pin DIN']], p: [18, 67], go: 'scenes/midi' },
  { id: 'aes', n: 'AES/EBU output', label: 'AES/EBU OUT', g: 'rear', what: 'Sends digital sound to other equipment.', spec: [['Connector', '3-pin XLR']], p: [18], go: 'routing/aux' },
  { id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET', g: 'rear', what: 'Sends 16 channels to a P-16 personal monitoring system.', warn: 'This port does not supply power.', p: [18, 53, 68], go: 'routing/p16' },
  { id: 'aes50', n: 'AES50 ports A and B', label: 'AES50 A, B', g: 'rear', what: 'Connect stage boxes such as the S16. The two ports carry up to 96 channels in and out.', spec: [['Cable', 'Shielded Cat-5e, EtherCon ends'], ['Longest cable', '100 m']], p: [18, 9], go: 'routing/aes50a' },
  { id: 'xlrin', n: 'Inputs 1 to 32', label: 'IN 1-32', g: 'rear', what: 'Connect microphones and other sound sources.', spec: [['Connector', 'XLR'], ['Highest input level', '+23 dBu']], p: [18, 68], go: 'routing/home' },
  { id: 'aux', n: 'Aux in and out', label: 'AUX IN, AUX OUT', g: 'rear', what: 'Connect other equipment, such as a player, recorder or effects unit.', spec: [['Connectors', 'Six 1/4 inch in and six out; 5 and 6 also on RCA']], p: [18, 68], go: 'routing/aux' },
  { id: 'phones', n: 'Headphone sockets', g: 'rear', what: 'One in the handle on each side of the console.', use: 'They play the monitor source, or whatever is soloed.', spec: [['Connector', '1/4 inch, stereo']], p: [15, 29, 68] },
];

// ---- Main display, pages 43 to 67. slot = [short label, what turning does, what pressing does]
const SCREENS = [
  { id: 'home', n: 'Home', key: 'HOME', p: 46, tabs: [
    { id: 'home', n: 'Home', p: 46, what: 'Overview of the selected channel and its signal path.', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Gate', 'Gate threshold', 'Gate on or off'], ['Insert', 'Insert before or after the fader', 'Insert on or off'], ['EQ', 'Dynamics before or after the EQ', 'EQ on or off'], ['Comp', 'Compressor threshold', 'Compressor on or off'], ['Pan', 'Pan in the main mix', 'Assign to the main mix']],
      [['Channel', 'Choose the channel', '48 V on or off'], ['Phase', '', 'Reverse the phase'], ['DCA', 'Choose a DCA group', 'Assign to that DCA group'], ['Mute group', 'Choose a mute group', 'Assign to that mute group'], ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
    { id: 'config', n: 'Config', p: 47, what: 'Source, low cut, delay and insert point of the channel.', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Source', 'Scroll through the sources', 'Use the highlighted source'], ['Delay', 'Delay time. This is not an echo effect', 'Delay on or off'], ['Insert position', 'Insert before or after EQ and compressor', 'Insert on or off'], ['Insert', 'Scroll through the insert choices', 'Use the highlighted choice']] ] },
    { id: 'gate', n: 'Gate', view: 'Gate', p: 47, what: 'All settings of the noise gate.', L: [
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Mode', 'Gate, ducker or one of three expanders', ''], ['Attack', 'Attack time', ''], ['Hold', 'Hold time', ''], ['Release', 'Release time', ''], ['Range', 'How much the signal is reduced', '']],
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Mode', 'Gate, ducker or one of three expanders', ''], null, ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the gate', 'Use the chosen source']] ] },
    { id: 'dyn', n: 'Dyn', view: 'Dynamics', p: 48, what: 'All settings of the compressor and expander.', L: [
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Attack', 'Attack time', 'Peak or RMS detection'], ['Hold', 'Hold time', 'Linear or logarithmic'], ['Release', 'Release time', 'Auto on or off'], ['Gain', 'Makeup gain', '']],
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Mix', 'Blend with the uncompressed sound', ''], ['Knee', 'Five steps, from hard to soft', 'Compressor before or after the EQ'], ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the compressor', 'Use the chosen source']] ] },
    { id: 'eq', n: 'EQ', view: 'Equalizer', p: 49, what: 'The EQ curve and its bands. The Layer keys also change the band.', L: [
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Frequency', 'Frequency of the band', 'Analyzer as bars or spectrograph'], ['Gain', 'Boost or cut', 'Analyzer before or after the EQ'], ['Q', 'Width, for PEQ and VEQ only', 'Reset this band'], ['Mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut', 'Reset all bands'], ['Band', 'Choose the band', 'EQ on or off']] ] },
    { id: 'sends', n: 'Sends', view: 'Bus Sends', p: 49, what: 'Levels from this channel to the sixteen mix buses.', L: [
      [['Send 1 of 4', 'Send level', 'Mute this send'], ['Send 2 of 4', 'Send level', 'Mute this send'], ['Send 3 of 4', 'Send level', 'Mute this send'], ['Send 4 of 4', 'Send level', 'Mute this send'], null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']],
      [['Tap 1 and 2', 'Pre-EQ, post-EQ, pre-fader, post-fader or sub-group', ''], null, ['Tap 3 and 4', 'Same choices for the other two sends', ''], null, null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']] ] },
    { id: 'main', n: 'Main', view: 'Main Bus', p: 49, what: 'How the channel goes to the main outputs.', L: [
      [['Pan', 'Pan in the main mix', 'Assign to the main mix'], ['Mono', 'Level to the mono (center) bus', 'Assign to the mono bus'], null, null, ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
  ] },
  { id: 'meters', n: 'Meters', key: 'METERS', p: 50, tabs: [
    { id: 'channel', n: 'Channel', p: 50, what: 'Levels and fader positions of the 32 input channels, with gate and gain reduction meters.', L: [] },
    { id: 'mixbus', n: 'Mix bus', p: 50, what: 'Levels, faders and gain reduction of the 16 buses, 6 matrices, main and mono.', L: [] },
    { id: 'auxfx', n: 'Aux/FX', p: 50, what: 'Levels of aux sends, aux returns and effects returns.', L: [] },
    { id: 'inout', n: 'In/Out', p: 50, what: 'Levels of all inputs and outputs, including monitor and Ultranet.', L: [] },
    { id: 'rta', n: 'RTA', p: 50, what: 'Real time analyzer. Helps you find problem or feedback frequencies.', L: [
      [['Options', 'Move through six checkboxes', 'Tick the box'], ['View', '', 'Bars or spectrograph'], null, ['Gain', 'Manual gain, with Auto Gain off', 'Auto Gain on or off'], ['Overlay', 'How visible the analyzer is on the EQ screens', 'Source before or after the EQ'], ['Source', 'Choose what to analyze', '']] ] },
  ] },
  { id: 'routing', n: 'Routing', key: 'ROUTING', p: 51, tabs: [
    { id: 'home', n: 'Home', p: 51, what: 'Chooses which sockets feed the input channels, in blocks of eight. The manual gives encoder 1 for channels 1-8 and says the others work the same way.', L: [
      [['Channels 1-8', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block']] ] },
    { id: 'analog', n: 'Analog out', p: 52, what: 'Chooses what each of the 16 XLR outputs carries.', L: [
      [['Output', 'Choose output 1 to 16', ''], null, ['Category', 'Off, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Insert, input, pre-EQ, pre-fader or post-fader', 'Assign it'], ['Delay', 'Delay in feet, meters and milliseconds', 'Delay on or off']] ] },
    { id: 'aux', n: 'Aux out', p: 52, what: 'Chooses what the six aux outputs and the AES/EBU output carry.', L: [
      [['Output', 'Aux out 1 to 6, or AES/EBU left or right', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], null] ] },
    { id: 'p16', n: 'P16 out', p: 53, what: 'Chooses the 16 signals on the Ultranet port, for personal monitoring.', L: [
      [['Channel', 'Choose P16 channel 1 to 16', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], ['iQ', '', 'Open the iQ speaker setup']] ] },
    { id: 'card', n: 'Card out', p: 54, what: 'Chooses what goes to the 32 outputs of the USB card.', L: [
      [['Card 1-8', 'Choose a block of 8 signals', 'Assign it'], ['Card 9-16', 'Choose a block of 8 signals', 'Assign it'], ['Card 17-24', 'Choose a block of 8 signals', 'Assign it'], ['Card 25-32', 'Choose a block of 8 signals', 'Assign it'], null, null] ] },
    { id: 'aes50a', n: 'AES50-A', p: 54, what: 'Chooses what goes out on AES50 port A, in six blocks of eight channels.', L: [
      [['1-8', 'Choose a block of 8 signals', 'Connect it'], ['9-16', 'Choose a block of 8 signals', 'Connect it'], ['17-24', 'Choose a block of 8 signals', 'Connect it'], ['25-32', 'Choose a block of 8 signals', 'Connect it'], ['33-40', 'Choose a block of 8 signals', 'Connect it'], ['41-48', 'Choose a block of 8 signals', 'Connect it']] ] },
    { id: 'aes50b', n: 'AES50-B', p: 54, what: 'Works the same as AES50-A, for port B.', L: [] },
    { id: 'xlr', n: 'XLR out', p: 54, what: 'Reassigns the XLR outputs in blocks of four. Turn an encoder to choose a source and press it to confirm.', L: [] },
  ] },
  { id: 'setup', n: 'Setup', key: 'SETUP', p: 55, tabs: [
    { id: 'global', n: 'Global', p: 55, what: 'System controls, sample rate, clock, date and brightness.', L: [
      [['System', 'Shutdown, reboot or update firmware', 'Do it'], ['Sample rate', 'Sample rate and synchronization', 'Confirm'], null, ['Initialize', 'Choose what to initialize', 'Initialize it'], ['Time and date', 'Change the value', 'Go to the next value'], ['Brightness', 'LCD or LED brightness', 'Switch between LCD and LED']] ] },
    { id: 'config', n: 'Config', p: 55, what: 'Preferences for how the console works.', L: [
      [['Preferences', 'Scroll the list', 'Confirm'], null, null, ['Link and pan', 'Scroll the preferences', 'Confirm'], ['Buses', 'Choose a ready-made bus layout', 'Use it'], null] ] },
    { id: 'remote', n: 'Remote', p: 55, what: 'Makes the console a controller for recording software.', L: [
      [['Remote', '', 'Switch on the REMOTE button'], ['Protocol', 'Mackie Control or HUI', 'Use it'], null, null, ['Port', 'MIDI sockets or the X-USB card', 'Confirm'], ['MIDI', 'Choose a MIDI option', 'Option on or off']] ] },
    { id: 'network', n: 'Network', p: 55, what: 'The network address of the console.', L: [
      [['Field', 'IP address, subnet mask or gateway', ''], ['Number 1', 'First number', ''], ['Number 2', 'Second number', ''], ['Number 3', 'Third number', ''], ['Number 4', 'Fourth number', ''], ['Save', '', 'Use these settings']] ] },
    { id: 'scribble', n: 'Scribble strip', p: 57, what: 'Name, color and icon on the small channel displays.', L: [
      [['Channel', 'Choose the channel, bus, matrix or DCA', ''], ['Color', 'Choose the color', ''], ['Icon', 'Choose the icon', ''], ['Preset name', 'Choose a ready-made name', 'Use it'], ['Name', '', 'Type your own name'], null] ] },
    { id: 'preamps', n: 'Preamps', p: 57, what: 'Gain and phantom power for the local and AES50 inputs. The Layer keys choose the top or bottom row.', L: [
      [['Block', 'Choose a block of 8 inputs', ''], ['Preamp', 'Gain', '48 V on or off'], ['Preamp', 'Gain', '48 V on or off'], ['Preamp', 'Gain', '48 V on or off'], ['Preamp', 'Gain', '48 V on or off'], ['Options', 'Lock Stagebox, HA Gain Split, HA Remote', 'Tick the box']] ] },
    { id: 'card', n: 'Card', p: 57, what: 'Settings of the card in the slot. Without a card you cannot open this tab.', L: [
      [['Connector', 'FireWire or USB', 'Confirm'], ['Channels', '32/32, 16/16, 32/8, 8/32, 8/8 or 2/2 in and out', 'Confirm'], null, null, null, null] ] },
  ] },
  { id: 'library', n: 'Library', key: 'LIBRARY', p: 58, tabs: [
    { id: 'channel', n: 'Channel', p: 58, what: 'Saves and loads channel settings. Encoders 5 and 6 import and export presets on a USB drive (page 34).', L: [
      [['Recall', 'Preamp, config, gate, compressor, EQ or sends', 'Include it or not'], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['USB', '', 'Import or export'], ['USB', '', 'Import or export']] ] },
    { id: 'effects', n: 'Effects', p: 58, what: 'Saves and loads effects settings. Encoder 1 chooses the slot. The rest works as on the Channel tab.', L: [] },
    { id: 'routing', n: 'Routing', p: 58, what: 'Saves and loads routing, for example for a weekly event.', L: [
      [['Recall', 'Inputs, analog, aux, P16, card, AES50 or XLR out', 'Include it or not']] ] },
  ] },
  { id: 'effects', n: 'Effects', key: 'EFFECTS', p: 59, tabs: [
    { id: 'home', n: 'Home', p: 59, what: 'Shows the eight effects slots, with their inputs and outputs. There are 60 effects to choose from.', L: [
      [['Input left', 'Insert or mix bus 1 to 16', 'Use it'], ['Input right', 'Insert or mix bus 1 to 16', 'Use it'], null, ['Mute', '', 'Mute one side'], ['Effect', 'Choose an effect', 'Mute, or use the effect. The manual gives both'], ['Slot', 'Choose slot 1 to 8', 'Edit this slot']] ] },
    { id: 'fx', n: 'FX 1-8', p: 59, what: 'Each slot has its own tab. The encoders change what the screen shows, and depend on the effect. The manual describes every effect on pages 21 to 28.', L: [] },
  ] },
  { id: 'mutegrp', n: 'Mute group', key: 'MUTE GRP', p: 59, tabs: [
    { id: 'groups', n: 'Mute groups', p: 60, what: 'Covers only the bottom of the display. Press an encoder to mute or unmute a group.', L: [
      [1, 2, 3, 4, 5, 6].map(i => ['Group ' + i, '', 'Mute or unmute group ' + i]) ] },
  ] },
  { id: 'utility', n: 'Utility', key: 'UTILITY', p: 60, tabs: [
    { id: 'utility', n: 'Utility', p: 60, what: 'Adds functions to the screen you are on. It opens the matching library for channels, effects and routing, the folder list for USB, and copy, paste, load and save for scenes.', L: [] },
  ] },
  { id: 'monitor', n: 'Monitor and talkback', view: 'Monitor or Talkback', p: 60, tabs: [
    { id: 'monitor', n: 'Monitor', p: 60, what: 'Solo options, dim, delay and what you hear in the monitors.', L: [
      [['Gain', 'Level of the monitor signal', ''], ['Solo options', 'Exclusive, solo follows select, and others', 'Switch it on or off'], ['Delay', 'Delay of the monitor signal', 'Delay on or off'], ['Dim', 'Amount, from -40 to 0 dB', 'Dim on or off'], ['Trim', 'Source trim, -20 to +20 dB', 'Mono or stereo'], ['Source', 'Main, PFL, AFL or aux returns', 'Use it']] ] },
    { id: 'talk-a', n: 'Talkback A', p: 61, what: 'Where your voice goes when you press Talk A.', L: [
      [['Talk', '', 'Talkback on or off'], ['Microphone', '', 'Internal or external'], ['Gain', 'Talkback gain', 'Auto-dim on or off'], ['Destination', 'Mix bus 1-16, main or center', 'Use it. You can pick several'], ['Latch', '', 'Stay on, or only while held'], ['Lamp', 'Lamp brightness', 'Lamp on or off']] ] },
    { id: 'talk-b', n: 'Talkback B', p: 61, what: 'Works the same as Talkback A.', L: [] },
    { id: 'osc', n: 'Oscillator', p: 62, what: 'Test tones for checking a sound system.', L: [
      [['Level', 'Tone level', 'Oscillator on or off'], ['Frequency 1', 'First frequency', ''], ['Frequency 2', 'Second frequency', 'Switch between the two'], ['Type', 'Sine, pink noise or white noise', 'Use it'], null, ['Destination', 'Mix buses, main, center or matrices', 'Use it']] ] },
  ] },
  { id: 'usb', n: 'USB recorder', view: 'USB Recorder', p: 62, tabs: [
    { id: 'home', n: 'Home', p: 62, what: 'Records to and plays from the USB drive.', L: [
      [['Stop', '', 'Stop'], ['Play', '', 'Play'], ['Rewind', '', 'Rewind'], ['Forward', '', 'Fast forward'], ['Record', '', 'Record to the drive'], ['Track', 'Choose a file', 'Play it']] ] },
    { id: 'config', n: 'Config', p: 62, what: 'Chooses what is recorded and where it is saved.', L: [
      [['Folder', '', 'Choose the folder'], ['Trim', 'Input level', 'Left or right input'], ['Category', 'Main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', ''], ['Tap', 'Before or after EQ, or before or after the fader', ''], ['Folder play', '', 'Play one file or the whole folder']] ] },
  ] },
  { id: 'assign', n: 'Assign', view: 'Assign', p: 63, tabs: [
    { id: 'home', n: 'Home', p: 63, what: 'Shows all three sets of twelve controls. The up and down keys choose the set.', L: [
      [['Set', '', 'Next set'], ['Control', 'Adjust the assigned setting', ''], ['Control', 'Adjust the assigned setting', ''], ['Control', 'Adjust the assigned setting', ''], ['Control', 'Adjust the assigned setting', ''], ['Edit', '', 'Edit this set']] ] },
    { id: 'set-a', n: 'Set A', p: 64, what: 'Gives each knob and button its function. Sets B and C work the same.', L: [
      [['Color', 'Color of the small displays', 'Swap text and background'], ['Control', 'Knob 1-4 or button 5-12', ''], ['Category', 'Such as mute, jump to page, sends or MIDI', 'Use it'], ['Function', 'Choose the exact function', 'Use it'], ['More', 'Choose extra options', ''], null] ] },
    { id: 'set-b', n: 'Set B', p: 64, what: 'Works the same as Set A.', L: [] },
    { id: 'set-c', n: 'Set C', p: 64, what: 'Works the same as Set A.', L: [] },
  ] },
  { id: 'scenes', n: 'Scenes', view: 'Scenes', p: 65, tabs: [
    { id: 'home', n: 'Home', p: 65, what: 'The list of scenes. Keep it open when a show depends on scenes.', L: [
      [['Go', 'Choose a scene', 'Load it'], ['Skip', 'Choose a scene', 'Skip it with Prev and Next'], ['Cue', 'Add a cue', 'Name the cue'], ['Scene', 'Scroll the scenes', 'Select it'], ['Snippet', 'Scroll the snippets', 'Select it'], ['Undo', '', 'Undo']] ] },
    { id: 'scenes', n: 'Scenes', p: 65, what: 'Saves, edits and loads scenes. The console holds 100 (page 68).', L: [
      [['Load', 'Choose a scene', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Edit', 'Choose a scene', 'Edit it'], ['Import', '', 'Load from USB'], ['Export', '', 'Save to USB'], ['Safes', 'Scroll the list', 'Leave this out']] ] },
    { id: 'snippets', n: 'Snippets', p: 65, what: 'Saves only the parts you choose.', L: [
      [['Load', 'Choose a snippet', 'Load it'], ['Save', 'Choose a slot', 'Save'], ['Include', 'Scroll what to save', 'Tick the box'], ['Include', 'Scroll what to save', 'Tick the box'], ['Include', 'Scroll what to save', 'Tick the box'], ['Include', 'Scroll what to save', 'Tick the box']] ] },
    { id: 'param', n: 'Parameter safe', p: 66, what: 'Keeps chosen settings, such as microphone gain, from changing with a scene.', L: [
      [1, 2, 3, 4].map(() => ['Settings', 'Move through the checkboxes', 'Protect it']).concat([null, null]) ] },
    { id: 'chan', n: 'Channel safe', p: 66, what: 'Keeps chosen channels from changing with a scene.', L: [] },
    { id: 'midi', n: 'MIDI', p: 67, what: 'Links scenes to MIDI messages. Program changes 1 to 100 can recall scenes, if you allow it on the Setup Remote tab.', L: [
      [['Cue', 'Scroll the cue list', '']] ] },
  ] },
];

const GAPS = [
  'Locking the console: page 12 says to hold HOME for about 5 seconds to unlock. Page 28 says 3 seconds, to lock and to unlock.',
  'DCA groups: page 16 says you can select one for editing. Pages 6 and 7 say you cannot. We follow pages 6 to 8.',
  'Naming DCA groups: pages 7 and 32 point to a DCA Groups page in Setup. The Setup chapter on page 55 has no such tab, but its Scribble Strip tab covers DCA groups.',
  'Matrix layer: the manual does not say which of the last two faders is the center bus, so both displays stay empty.',
  'Effects screen: page 59 says that pressing encoder 5 mutes one side, and also that it loads the chosen effect.',
  'The manual is marked “Preliminary” and its file dates from 2017. Behringer now lists firmware 4.15, so some screens may look different on your console.',
  'Behringer’s CAD drawing shows 15 mm feet. The manual and the photos show 22 mm, so we used 22 mm.',
  'Behringer publishes no numbers for the depth of the hand grips or the height of the knobs. On the model these are read from the photos, so they can be off by a few millimeters.',
  'The console carries Behringer, X32 and Midas logos. We left them out and use plain text.',
  'Main display: the manual pictures seven tabs and the product photo shows the Home tab. We redrew only those. All other tabs are described in words, because no official picture shows their layout.',
  'Small channel displays: the mix bus, DCA, main and assign displays follow the product photo, and the channel number follows the example on page 7. For aux, USB, effects and matrix channels there is no picture, so the displays stay dark.',
];

const LAYERS = {
  input: [
    Array.from({ length: 16 }, (_, i) => 'Ch' + String(i + 1).padStart(2, '0')),
    Array.from({ length: 16 }, (_, i) => 'Ch' + (i + 17)),
    ['Aux1', 'Aux2', 'Aux3', 'Aux4', 'Aux5', 'Aux6', 'USB L', 'USB R', 'FX 1L', 'FX 1R', 'FX 2L', 'FX 2R', 'FX 3L', 'FX 3R', 'FX 4L', 'FX 4R'],
    Array.from({ length: 16 }, (_, i) => 'Bus' + String(i + 1).padStart(2, '0')),
  ],
  bus: [
    Array.from({ length: 8 }, (_, i) => 'DCA' + (i + 1)),
    Array.from({ length: 8 }, (_, i) => 'Bus' + String(i + 1).padStart(2, '0')),
    Array.from({ length: 8 }, (_, i) => 'Bus' + String(i + 9).padStart(2, '0')),
    ['Mtx1', 'Mtx2', 'Mtx3', 'Mtx4', 'Mtx5', 'Mtx6', '', ''],
  ],
};

// Menu reference for the kit: one item per tab. k makes the encoder functions searchable.
const MENUS = {
  title: 'Main display',
  intro: 'Pick a tab to read what each knob does there. Where Behringer shows a picture of the tab, you see it on the display too. PAGE SELECT changes the tab and LAYER shows more settings.',
  frame: 'menu.html',
  tabs: SCREENS.map(s => ({
    n: s.n, p: s.p, what: s.key ? 'Opens with the ' + s.key + ' key beside the display.' : 'Opens with the VIEW button in the ' + s.view + ' section.',
    items: s.tabs.map(t => ({
      n: t.n, p: t.p, what: t.what, go: s.id + '/' + t.id,
      at: t.view ? 'Also opens with VIEW in the ' + t.view + ' section' : undefined,
      k: t.L.flat().filter(Boolean).flat().join(' '),
    })),
  })),
};

/* Jobs in steps, for the search by task (CONVENTIONS.md). Pages of the X32 manual. */
const TASKS = [
  { n: 'Set the input level of a channel', say: 'lower gain, raise gain, too loud, distortion, clipping, set gain, microphone level', steps: ['Press SELECT on the channel.', 'Turn the GAIN knob in the channel strip. The meter beside it shows the level of that channel.'], c: ['select', 'gain', 'inmeter'], go: 'home/config', p: [13] },
  { n: 'Make a monitor mix with the faders', say: 'aux mix, stage monitor, in-ear mix, sends on fader', steps: ['On the right side, select the mix bus (1-8 or 9-16) that feeds the stage monitor.', 'Press SENDS ON FADER. It lights up.', 'Choose an input layer on the left. The input faders now set how much of each channel goes to that bus.'], c: ['busselect', 'sof', 'inlayer', 'fader'], p: [8, 30] },
  { n: 'Control several channels with one DCA fader', say: 'group channels, dca group, one fader for several channels', steps: ['Press GROUP DCA 1-8.', 'Hold the SELECT button of the DCA group.', 'Keep holding it and press SELECT on each channel you want in the group.'], c: ['buslayer', 'busselect', 'select'], p: [32] },
  { n: 'Mute several channels with one button', say: 'mute group, mute all microphones', steps: ['Press MUTE GRP beside the display.', 'Hold the button of the mute group and press SELECT on each channel.', 'Press MUTE GRP again.', 'Press the mute group button to mute or unmute the group.'], c: ['k-mute', 'mutegrp', 'select'], go: 'mutegrp/groups', p: [32, 59] },
  { n: 'Listen to one channel on headphones', say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug in headphones.', 'Press SOLO on the channel. This does not change what the audience hears.', 'Press CLEAR SOLO above the main fader to switch off every solo.'], c: ['phones', 'solo', 'phoneslevel', 'clearsolo'], p: [31] },
  { n: 'Talk to the stage', say: 'talkback, speak to musicians', steps: ['Press VIEW in the Talkback section.', 'Turn the fourth knob under the display to choose where your voice goes, and press it to connect.', 'Set the microphone volume with the third knob.', 'Press TALK A.'], c: ['talk', 'talklevel'], go: 'monitor/talk-a', p: [31] },
  { n: 'Record to a USB drive', say: 'record the mix, stereo recording, usb stick', steps: ['Put a USB drive in the USB port.', 'Open the USB screen, Home tab.', 'Press the fifth knob under the display to record. It records the sound chosen on the Config tab.'], c: ['usb'], go: 'usb/home', p: [62] },
  { n: 'Name a channel', say: 'rename channel, label, scribble strip, color, colour', steps: ['Open Setup and go to the Scribble Strip tab.', 'Choose the channel with the first knob under the display.', 'Turn the second knob for a color.', 'Turn the fourth knob to a ready-made name and press it, or press the fifth knob to type your own.'], c: ['k-setup', 'encoder'], go: 'setup/scribble', p: [57] },
  { n: 'Go back to factory settings', say: 'factory reset, initialize, start over', steps: ['Open Setup and go to the Config tab.', 'Choose Initialize.'], c: ['k-setup'], go: 'setup/config', p: [12, 28] },
  { n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Put the firmware file on the top level of a USB drive, not in a folder.', 'Plug the drive in while the mixer is off.', 'Hold the VIEW button of the USB section while you switch the mixer on. The update takes 2 to 3 minutes longer than a normal start.'], c: ['usb', 'power'], p: [12] },
  { n: 'Lock or unlock the console', say: 'locked, nothing responds, stop others from changing settings', steps: ['Hold HOME for 3 seconds to lock.', 'Hold HOME for 3 seconds again to unlock.'], c: ['k-home'], p: [28] },
];
