// Midas M32: all content for the guide.
// Every fact is from the official "M32 Digital Console User Manual"; p = PDF page = printed page.
// Record shapes follow ../CONVENTIONS.md. device.js builds the 3D model; display.js draws the screens; menu.html is the working display.
const MANUAL = {
  title: 'M32 Digital Console User Manual',
  url: 'https://www.fullcompass.com/common/files/34154-MidasM32UserManual.pdf',
  offset: 0,
  /* Klark Teknik's guide of the card in the M32 LIVE: two printed pages per PDF page */
  live: { url: 'https://images.static-thomann.de/pics//atg/atgdata/document/manual/459316_dn32_live_qsg_ww.pdf', pdf: n => (n >> 1) + 1 },
};
const LIVE = ['live'];

const GROUPS = [
  { id: 'strip',   n: 'Channel strip', p: 8, about: 'Knobs and buttons for the one channel you have selected.' },
  { id: 'display', n: 'Display, monitor and talkback', p: 12, about: 'The main screen with its keys, the USB port, monitor and headphone levels, and the talkback microphone.' },
  { id: 'input',   n: 'Input channels', p: 6, about: 'Sixteen identical fader strips. The layer buttons change which channels they control.' },
  { id: 'bus',     n: 'Groups, buses and main', p: 7, about: 'Eight strips for DCA groups, mix buses and matrices, plus the main fader.' },
  { id: 'assign',  n: 'Show control, assign and mute groups', p: 16, about: 'Saved scenes, controls you set up yourself, and the six mute groups.' },
  { id: 'rear',    n: 'Rear panel and headphones', p: 44, about: 'Every connection on the back, and the two headphone sockets under the front.' },
];

const CONTROLS = [
  // ---- Preamp, pages 8 and 21
  { id: 'gain', n: 'Gain knob', label: 'GAIN', g: 'strip', what: 'Sets how much the microphone preamp amplifies the selected channel.', use: 'Press SEL on a channel first.', p: [8, 21], go: 'home/config' },
  { id: 'inmeter', n: 'Preamp level meter', label: 'CLIP to SIG', g: 'strip', what: 'Shows the input level of the selected channel between 0 and -30 dB. SIG lights for a signal below -30 dB. CLIP lights above 0 dB.', use: 'The meter on the main display shows a wider range, from 0 to -60 dB.', p: [8] },
  { id: 'phantom', n: 'Phantom power button', label: '48V', g: 'strip', what: 'Sends 48 V phantom power to the input socket of the selected channel. Condenser microphones and many active direct boxes need it.', p: [8] },
  { id: 'phase', n: 'Phase button', label: 'Ø', g: 'strip', what: 'Turns the phase of the selected channel by 180 degrees. This can help when channels cancel each other.', p: [8] },
  { id: 'lowfreq', n: 'Low cut frequency knob', label: 'FREQUENCY', g: 'strip', what: 'Sets the frequency below which the low cut filter takes sound away.', use: 'Only the 32 main input channels have this filter.', p: [8, 21], go: 'home/config' },
  { id: 'lowcut', n: 'Low cut button', label: 'LOW CUT', g: 'strip', what: 'Switches the low cut filter of the selected channel on or off.', p: [8], go: 'home/config' },
  { id: 'preview', n: 'Preamp view button', label: 'VIEW', g: 'strip', what: 'Opens the Config tab on the main display, with source, delay and insert.', p: [8, 21], go: 'home/config' },
  // ---- Gate and dynamics, pages 8, 9, 21, 22
  { id: 'gatethr', n: 'Gate threshold knob', label: 'THRESHOLD', g: 'strip', what: 'Sets the level at which the noise gate acts. Sound below this level is turned down.', p: [8, 21], go: 'home/gate' },
  { id: 'gate', n: 'Gate button', label: 'GATE', g: 'strip', what: 'Switches the noise gate of the selected channel on or off.', p: [8], go: 'home/gate' },
  { id: 'gateview', n: 'Gate view button', label: 'VIEW', g: 'strip', what: 'Opens the Gate tab on the main display.', p: [8, 21], go: 'home/gate' },
  { id: 'grmeter', n: 'Gate and dynamics meter', label: 'COMP to GATE', g: 'strip', what: 'Shows how much the compressor turns the signal down, from 0 to -30 dB. COMP lights when the compressor works, and GATE when the gate works.', p: [8, 9] },
  { id: 'compthr', n: 'Dynamics threshold knob', label: 'THRESHOLD', g: 'strip', what: 'Sets the level at which the compressor acts. Sound above this level is turned down.', p: [9, 22], go: 'home/dyn' },
  { id: 'comp', n: 'Compressor button', label: 'COMP', g: 'strip', what: 'Switches the compressor of the selected channel on or off.', p: [9], go: 'home/dyn' },
  { id: 'dynview', n: 'Dynamics view button', label: 'VIEW', g: 'strip', what: 'Opens the Dyn tab on the main display.', p: [9, 22], go: 'home/dyn' },
  // ---- Equaliser, pages 9, 10, 23
  { id: 'eqmode', n: 'EQ mode button and lights', label: 'MODE', g: 'strip', what: 'Steps through the filter types of the chosen band. The lights beside it show which type is on.', use: 'HCUT and LCUT cut everything above or below the frequency, and have no gain or width. HSHV and LSHV are shelves. PEQ is a normal bell, and VEQ is a bell with a vintage sound.', p: [9], go: 'home/eq' },
  { id: 'eqwidth', n: 'EQ width knob', label: 'WIDTH', g: 'strip', what: 'Sets how wide the area around the chosen frequency is.', p: [10, 23], go: 'home/eq' },
  { id: 'eqfreq', n: 'EQ frequency knob', label: 'FREQUENCY', g: 'strip', what: 'Sets the frequency of the chosen band, from 20 Hz to 20 kHz.', p: [10, 23], go: 'home/eq' },
  { id: 'eqgain', n: 'EQ gain knob', label: 'GAIN', g: 'strip', what: 'Boosts or cuts the chosen band. In the middle position (0 dB) the band does nothing.', p: [10, 23], go: 'home/eq' },
  { id: 'eqon', n: 'EQ button', label: 'EQ', g: 'strip', what: 'Switches the equaliser of the selected channel on or off.', p: [10], go: 'home/eq' },
  { id: 'eqband', n: 'EQ band buttons', label: 'HIGH, HI MID, LO MID, LOW', g: 'strip', what: 'Choose which band the three EQ knobs change.', use: 'Buses have two extra bands. Press HIGH and HI MID together for HIGH 2, and LOW and LO MID together for LOW 2.', p: [10], go: 'home/eq' },
  { id: 'eqview', n: 'EQ view button', label: 'VIEW', g: 'strip', what: 'Opens the EQ tab on the main display, with the curve.', p: [10, 23], go: 'home/eq' },
  // ---- Bus sends and main bus, pages 10, 11, 23, 24
  { id: 'sendknob', n: 'Bus send knobs', label: '1 to 4', g: 'strip', what: 'Set how much of the selected channel goes to four mix buses at a time.', p: [10, 23], go: 'home/sends' },
  { id: 'sendbank', n: 'Bus send bank buttons', label: 'BUS 1-4, 5-8, 9-12, 13-16', g: 'strip', what: 'Choose which four mix buses the send knobs control.', p: [10], go: 'home/sends' },
  { id: 'sendview', n: 'Bus sends view button', label: 'VIEW', g: 'strip', what: 'Opens the Sends tab on the main display, where you can also mute each send.', p: [10, 23], go: 'home/sends' },
  { id: 'mclevel', n: 'Mono/center level knob', label: 'M/C LEVEL', g: 'strip', what: 'Sets how much of the selected channel goes to the mono bus.', p: [11, 24], go: 'home/main' },
  { id: 'pan', n: 'Pan knob', label: 'PAN/BAL', g: 'strip', what: 'Places the selected channel between left and right, when it goes to the stereo bus.', p: [11, 24], go: 'home/main' },
  { id: 'monobus', n: 'Mono/center button', label: 'MONO CENTRE', g: 'strip', what: 'Sends the selected channel to the main mono/center bus.', p: [11], go: 'home/main' },
  { id: 'stbus', n: 'Main stereo button', label: 'MAIN STEREO', g: 'strip', what: 'Sends the selected channel to the main stereo bus.', p: [11], go: 'home/main' },
  { id: 'mainview', n: 'Main bus view button', label: 'VIEW', g: 'strip', what: 'Opens the Main tab on the main display.', p: [11, 24], go: 'home/main' },
  // ---- Recorder, page 11
  { id: 'usb', n: 'USB port', label: 'USB', g: 'display', what: 'For a USB drive: record the mix, play files, or install firmware.', use: 'The drive must be FAT formatted (FAT12, FAT16 or FAT32). The mixer plays and records stereo WAV files.', spec: [['Connector', 'USB type A']], p: [11, 46], go: 'usb/home' },
  { id: 'access', n: 'Access light', label: 'ACCESS', g: 'display', what: 'Lights when a USB drive is in place and is being read or written.', p: [11] },
  { id: 'recview', n: 'Recorder view button', label: 'VIEW', g: 'display', what: 'Opens the USB recorder on the main display.', p: [11], go: 'usb/home' },
  // ---- Display, pages 12, 13, 20
  { id: 'screen', n: 'Main display', g: 'display', what: 'Color screen for settings that have no knob of their own. The top line always shows the selected channel, the scene, the recorder, the clock source and the time.', use: 'The six fields at the bottom belong to the six knobs under the screen.', spec: [['Display', '7 inch, 800 x 480']], p: [12, 20, 47], go: 'home/home' },
  { id: 'mainmeter', n: 'Main and solo meters', label: 'M/C SOLO, L, R', g: 'display', what: 'Three meters of 24 lights. They show the level of the main bus, and of the center or solo bus.', spec: [['Range', '-57 dB to clip']], p: [12, 47] },
  { id: 'encoder', n: 'Six push knobs', g: 'display', what: 'Each knob changes the field right above it. You can turn it and press it.', p: [13] },
  { id: 'nav', n: 'Navigation keys', label: 'Up, down, left, right', g: 'display', what: 'Left and right change the tab. Up and down show more settings on the same tab.', use: 'Left and right sometimes also answer a question on the screen: left cancels, right confirms.', p: [13, 29] },
  { id: 'k-home', n: 'Home key', label: 'HOME', g: 'display', what: 'Opens the overview of the selected channel.', p: [12, 20], go: 'home/home' },
  { id: 'k-meters', n: 'Meters key', label: 'METERS', g: 'display', what: 'Opens the level meters.', p: [12, 24], go: 'meters/channel' },
  { id: 'k-routing', n: 'Routing key', label: 'ROUTING', g: 'display', what: 'Opens the pages that connect sockets to channels and mixes to outputs.', p: [12, 25], go: 'routing/home' },
  { id: 'k-setup', n: 'Setup key', label: 'SETUP', g: 'display', what: 'Opens the settings of the whole console.', p: [12, 28], go: 'setup/global' },
  { id: 'k-library', n: 'Library key', label: 'LIBRARY', g: 'display', what: 'Opens the saved presets for channels, effects and routing.', p: [13, 31], go: 'library/channel' },
  { id: 'k-effects', n: 'Effects key', label: 'EFFECTS', g: 'display', what: 'Opens the eight effect slots.', p: [13, 32], go: 'effects/home' },
  { id: 'k-mute', n: 'Mute group key', label: 'MUTE GRP', g: 'display', what: 'Opens the mute group page, to put channels in a group. While it is open, the mute group buttons do not mute anything.', p: [13, 19, 33], go: 'mutegrp/groups' },
  { id: 'k-utility', n: 'Utility key', label: 'UTILITY', g: 'display', what: 'Shows extra functions for the page you are on, such as copy, paste, load and save.', use: 'Hold SEL on a channel and press UTILITY to change its name, icon or color.', p: [13, 33] },
  // ---- Monitor, pages 13, 14
  { id: 'monlevel', n: 'Monitor level knob', label: 'MONITOR LEVEL', g: 'display', what: 'Sets the volume of the control room outputs on the back.', p: [13], go: 'monitor/monitor' },
  { id: 'phoneslevel', n: 'Phones level knob', label: 'PHONES LEVEL', g: 'display', what: 'Sets the volume of the headphone sockets under the front.', p: [13] },
  { id: 'monmono', n: 'Monitor mono button', label: 'MONO', g: 'display', what: 'Plays the monitor sound in mono.', p: [13], go: 'monitor/monitor' },
  { id: 'dim', n: 'Dim button', label: 'DIM', g: 'display', what: 'Turns the monitor volume down by a fixed amount. You choose the amount on the Monitor tab.', p: [13, 14], go: 'monitor/monitor' },
  { id: 'monview', n: 'Monitor view button', label: 'VIEW', g: 'display', what: 'Opens the Monitor tab, with the solo options, delay and source.', p: [14], go: 'monitor/monitor' },
  // ---- Talkback, page 15
  { id: 'extmic', n: 'Talkback microphone socket', label: 'EXT MIC', g: 'display', what: 'Connect a talkback microphone with an XLR cable.', warn: 'This socket carries 48 V phantom power.', spec: [['Connector', 'XLR']], p: [15, 46] },
  { id: 'talklevel', n: 'Talk level knob', label: 'TALK LEVEL', g: 'display', what: 'Sets the volume of the talkback microphone.', p: [15] },
  { id: 'talk', n: 'Talk buttons', label: 'TALK A, TALK B', g: 'display', what: 'Send your voice to the places chosen for A or B.', p: [15], go: 'monitor/talk-a' },
  { id: 'talkview', n: 'Talkback view button', label: 'VIEW', g: 'display', what: 'Opens the Talkback tab, where you choose where A and B go.', p: [15], go: 'monitor/talk-a' },
  // ---- Input channels, page 6
  { id: 'rem', n: 'DAW remote button', label: 'REM', g: 'input', what: 'Lets the group and bus faders control recording software on your computer.', use: 'It works with software that supports HUI or Mackie Control.', p: [6, 30], go: 'setup/remote' },
  { id: 'inlayer', n: 'Input layer buttons', label: 'INPUTS 1-16, INPUTS 17-32, AUX IN/USB, BUS MAST', g: 'input', what: 'Choose what the sixteen strips control: channels 1-16, channels 17-32, the aux, USB and effect returns, or the 16 mix buses.', try: ['Channels 1-16', 'Channels 17-32', 'Aux, USB, effects', 'Bus masters'], p: [6] },
  { id: 'select', n: 'Select button', label: 'SEL', g: 'input', what: 'Selects this channel. The channel strip and the main display then work on it.', p: [6] },
  { id: 'chmeter', n: 'Channel meter', label: 'COMP to GATE', g: 'input', what: 'Shows the level of the channel. COMP and GATE light when the compressor or the gate is working.', p: [6] },
  { id: 'solo', n: 'Solo button', label: 'SOLO', g: 'input', what: 'Sends the channel to the solo bus, so you can listen to it on its own.', p: [6, 14] },
  { id: 'scribble', n: 'Channel display', g: 'input', what: 'Small screen with the channel number, the input source and an icon. You can change its name, color and icon.', spec: [['Display', '128 x 64, color backlight']], p: [6, 30, 47], go: 'setup/scribble' },
  { id: 'mute', n: 'Mute button', label: 'MUTE', g: 'input', what: 'Mutes the channel.', p: [6] },
  { id: 'fader', n: 'Channel fader', g: 'input', what: 'Sets the volume of the channel. It is motorised, so it moves by itself when you change layers.', use: 'In Sends on Fader mode, it sets how much of the channel goes to the selected bus.', p: [6, 7] },
  // ---- Groups, buses and main, pages 7, 8
  { id: 'sof', n: 'Fader flip button', label: 'FADER FLIP (SENDS ON FADER)', g: 'bus', what: 'Turns the faders into send levels for one mix bus. This makes monitor mixes quick. The button flashes while it is on.', use: 'It only works for mix buses 1-16, not for DCA groups, main or matrix buses.', p: [7] },
  { id: 'buslayer', n: 'Bus layer buttons', label: 'GROUP DCA 1-8, BUS 1-8, BUS 9-16, MTX 1-6 MAIN C', g: 'bus', what: 'Choose what the eight strips on the right control.', try: ['DCA groups 1-8', 'Buses 1-8', 'Buses 9-16', 'Matrix 1-6, main center'], p: [7] },
  { id: 'busselect', n: 'Bus select button', label: 'SEL', g: 'bus', what: 'Selects this DCA group or bus, so the channel strip and the main display work on it.', p: [7] },
  { id: 'busmeter', n: 'Bus meter', label: 'COMP to PRE', g: 'bus', what: 'Shows the level of the DCA group or bus. PRE lights when the bus gets its sound before the faders. COMP lights when the compressor works.', p: [7] },
  { id: 'bussolo', n: 'Bus solo button', label: 'SOLO', g: 'bus', what: 'Sends this bus or group to the solo bus.', p: [7] },
  { id: 'busscribble', n: 'Bus display', g: 'bus', what: 'Small screen with the number, source and icon of the bus or group.', p: [7, 30], go: 'setup/scribble' },
  { id: 'busmute', n: 'Bus mute button', label: 'MUTE', g: 'bus', what: 'Mutes this bus or group.', p: [7] },
  { id: 'busfader', n: 'Bus fader', g: 'bus', what: 'Sets the volume of the bus or DCA group.', use: 'A DCA fader changes the level of all channels in the group. It does not mix them together.', p: [7] },
  { id: 'mainselect', n: 'Main select button', label: 'SEL', g: 'bus', what: 'Selects the main bus for editing.', p: [8] },
  { id: 'maincomp', n: 'Main compressor light', label: 'COMP', g: 'bus', what: 'Lights when the compressor works on the main stereo mix.', p: [8] },
  { id: 'clearsolo', n: 'Clear solo button', label: 'CLR SOLO', g: 'bus', what: 'Switches off every solo at once.', p: [8] },
  { id: 'mainsolo', n: 'Main solo button', label: 'SOLO', g: 'bus', what: 'Sends the main bus to the solo bus.', p: [8] },
  { id: 'mainscribble', n: 'Main display strip', g: 'bus', what: 'Small screen with the information of the main bus.', p: [8] },
  { id: 'mainmute', n: 'Main mute button', label: 'MUTE', g: 'bus', what: 'Mutes the main bus.', p: [8] },
  { id: 'mainfader', n: 'Main fader', label: 'MAIN', g: 'bus', what: 'Sets the volume of the main mix.', p: [8] },
  // ---- Show control, assign, mute groups, pages 16 to 20
  { id: 'showkeys', n: 'Show control buttons', label: 'LAST, NEXT, UNDO, NOW', g: 'assign', what: 'LAST goes to the previous scene, NEXT to the next scene, UNDO takes back the last action, and NOW goes to the current scene.', use: 'They can work on cues, scenes or snippets. You choose which on the Global tab of Setup.', p: [16], go: 'scenes/home' },
  { id: 'showview', n: 'Show control view button', label: 'VIEW', g: 'assign', what: 'Opens the scenes pages on the main display.', p: [16], go: 'scenes/home' },
  { id: 'asknob', n: 'Assignable knobs', label: '1 to 4', g: 'assign', what: 'Four knobs that do what you choose.', p: [18, 19], go: 'assign/set-a' },
  { id: 'aslcd', n: 'Assign displays', g: 'assign', what: 'Show what the knobs and buttons of the active set do.', p: [18] },
  { id: 'asbtn', n: 'Assignable buttons', label: '5 to 12', g: 'assign', what: 'Eight buttons that do what you choose.', p: [18, 19], go: 'assign/set-a' },
  { id: 'setabc', n: 'Set buttons', label: 'A, B, C', g: 'assign', what: 'Switch between three sets of your own controls. Each set has 4 knobs and 8 buttons.', p: [18], go: 'assign/home' },
  { id: 'asview', n: 'Assign view button', label: 'VIEW', g: 'assign', what: 'Opens the assign pages on the main display.', p: [18], go: 'assign/home' },
  { id: 'mutegrp', n: 'Mute group buttons', label: '1 to 6', g: 'assign', what: 'Mute or unmute all channels of a group with one press.', p: [19, 20], go: 'mutegrp/groups' },
  // ---- Rear panel, pages 44 to 47
  { id: 'lamp', n: 'Lamp socket', g: 'rear', what: 'Power for a console lamp. You set its brightness on the Talkback tab.', spec: [['Power', '12 V, 5 W']], p: [44, 15], go: 'monitor/talk-a' },
  { id: 'monxlr', n: 'Monitor outputs, XLR', label: 'L, R', g: 'rear', what: 'Connect a pair of studio monitors with XLR cables.', p: [44, 46] },
  { id: 'montrs', n: 'Monitor outputs, jack', label: 'L, R', g: 'rear', what: 'Connect a pair of studio monitors with 1/4 inch cables, balanced or unbalanced.', p: [44, 46] },
  { id: 'xlrout', n: 'XLR outputs 1-16', label: 'OUT 1 to 16', g: 'rear', what: 'Sound to other equipment. Outputs 15 and 16 carry the main left and right mix, unless you change that.', spec: [['Level', '+4 dBu normal, +21 dBu maximum']], p: [44, 47, 26], go: 'routing/out' },
  { id: 'xlrin', n: 'XLR inputs 1-32', label: 'IN 1 to 32', g: 'rear', what: 'Inputs for microphones and other sources, each with a Midas PRO preamp.', spec: [['Level', '+23 dBu maximum, 48 V phantom power per input']], p: [44, 46] },
  { id: 'power', n: 'Power switch and inlet', g: 'rear', what: 'Switches the console on and off. The mains cable goes in the socket below it.', spec: [['Mains', '100-240 V, 50/60 Hz, 120 W']], p: [44, 47] },
  { id: 'card', m: ['m32'], n: 'Expansion card', label: 'DN32-USB', g: 'rear', what: 'Sends up to 32 channels to a computer and back over USB.', p: [44, 27], go: 'routing/card' },
  { id: 'livecard', m: LIVE, n: 'Recording card', label: 'DN32-LIVE', g: 'rear', what: 'Records and plays up to 32 channels on SD cards, and sends up to 32 channels to a computer and back over USB. Both work on their own, at the same time.', use: 'Set it up on the Card tab of the Setup screen.', spec: [['Channels over USB', '32, 16, 8 or 2'], ['Channels on SD', '32, 16 or 8'], ['Sample rate', '44.1 or 48 kHz'], ['Files', 'WAV with 8, 16 or 32 channels, 32 bit'], ['Longest take', '200 minutes, with 32 channels at 44.1 kHz on two 32 GB cards'], ['Battery', 'Room for a CR123A cell on the card, which keeps files safe when the power fails']], p: ['live17'], go: 'setup/live', k: 'multitrack recorder dn32-live usb sd' },
  { id: 'sdslot', m: LIVE, n: 'SD card slots', label: '1, 2', g: 'rear', what: 'Two slots for SD and SDHC cards, to record and play many tracks without a computer. A recording that fills one card goes on on the other.', spec: [['Cards', 'SD up to 2 GB, SDHC up to 32 GB'], ['Format', 'FAT32'], ['Speed', 'Class 10 for 32 channels, class 6 for 8 or 16']], warn: 'Format the card before an important recording. That deletes everything on it.', p: ['live13'], go: 'setup/sdutil', k: 'sdhc memory card record tracks' },
  { id: 'sdaccess', m: LIVE, n: 'Access lights', label: 'ACCESS', g: 'rear', what: 'An amber light beside each SD card slot. It shows that the card is busy.', p: ['live17'], k: 'sd activity led' },
  { id: 'liveusb', m: LIVE, n: 'USB port of the card', label: 'USB 2.0', g: 'rear', what: 'Connects a computer for up to 32 channels each way, for MIDI, and for remote control of recording software. A Mac needs no driver. Windows needs the free ASIO driver.', pos: [['Red light beside it', 'USB is active']], spec: [['Connector', 'USB type B, USB 2.0']], p: ['live10'], go: 'setup/live', k: 'computer daw asio audio interface' },
  { id: 'ethernet', n: 'Ethernet port', label: 'ETHERNET', g: 'rear', what: 'Connect a computer to control the mixer over the network.', spec: [['Connector', 'RJ45']], p: [44, 30], go: 'setup/network' },
  { id: 'remoteusb', n: 'Remote control USB port', label: 'USB', g: 'rear', what: 'Connect a computer to control the mixer over USB.', use: 'Next to the Ethernet port. It is missing from the maker’s drawing, so it is not on the model.', spec: [['Connector', 'USB type B']], p: [44, 46] },
  { id: 'midi', n: 'MIDI sockets', label: 'IN, OUT', g: 'rear', what: 'Send and receive MIDI with 5-pin DIN cables.', p: [45, 48], go: 'setup/remote' },
  { id: 'aes', n: 'Digital output', label: 'AES/EBU OUT', g: 'rear', what: 'Sends digital sound through a 3-pin XLR cable.', p: [45] },
  { id: 'ultranet', n: 'Ultranet port', label: 'ULTRANET', g: 'rear', what: 'Connects a personal monitoring system, such as the Behringer P16. It carries 16 channels and gives no power.', p: [45, 46, 27], go: 'routing/p16' },
  { id: 'aes50', n: 'AES50 ports', label: 'AES50 A, B', g: 'rear', what: 'Connect digital stage boxes or a second console. Together they carry up to 96 channels in and out.', p: [45, 27], go: 'routing/aes50a' },
  { id: 'aux', n: 'Aux inputs and outputs', label: 'AUX IN, AUX OUT', g: 'rear', what: 'Extra line connections for other equipment: six in and six out. Numbers 5 and 6 also have RCA sockets.', spec: [['Connector', '1/4 inch jack and RCA']], p: [45, 46], go: 'routing/aux' },
  { id: 'phones', n: 'Headphone sockets', label: 'PHONES', g: 'rear', what: 'Two headphone sockets under the front of the console, one on each side.', spec: [['Connector', '1/4 inch stereo jack']], p: [13, 46] },
];

/* Main display. L = layers of six knobs: [label, what turning does, what pressing does]. lcd = the name on the screen's own tab. */
const TAPS = 'IN/LC, IN/LC +M, PreEQ, PreEQ +M, PostEQ, PostEQ +M, PreFdr, PreFdr +M or Post Fader';
const OUT = (a, extra) => [[a, 'Choose the output', ''], null, ['Category', 'Choose the kind of source: main, mix bus, matrix, direct out or monitor', ''], ['Source', 'Choose the exact source', 'Use it'], ['Tap', 'Choose where in the path the sound is taken: ' + TAPS, 'Use it'], extra || null];
const PRESET = [['Presets', 'Choose a preset', 'Load it'], ['Slot', 'Choose a slot to save in', 'Save. A page to name the preset opens first'], ['Delete', '', 'Delete the preset'], null, null];
const AES = [1, 9, 17, 25, 33, 41].map(n => [`Outputs ${n}-${n + 7}`, 'Choose eight signals', 'Use them']);
const SCREENS = [
  { id: 'home', n: 'Home', key: 'HOME', p: 20, tabs: [
    { id: 'home', lcd: 'home', n: 'Home', p: 20, what: 'Overview of the selected channel and its signal path.', L: [
      [['Gain', 'Input gain', 'Link with the channel next to it'], ['Gate', 'Gate threshold', 'Gate on or off'], ['Insert', 'Insert before or after the fader', 'Insert on or off'], ['EQ', 'Dynamics before or after the EQ', 'EQ on or off'], ['Comp', 'Compressor threshold', 'Compressor on or off'], ['Pan', 'Pan in the main mix', 'Send to the main mix or not']],
      [['Channel', 'Choose the channel', '48 V on or off'], ['Phase', '', 'Turn the phase'], ['DCA', 'Choose a DCA group', 'Put the channel in that group'], ['Mute group', 'Choose a mute group', 'Put the channel in that group'], ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']]] },
    { id: 'config', lcd: 'config', n: 'Config', view: 'Preamp', p: 21, what: 'Source, low cut, delay and insert point of the channel. Mix buses have no gain, low cut, phantom power, phase, source or delay here.', L: [
      [['Gain', 'Input gain', 'Link with the channel next to it'], ['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Source', 'Scroll through the sources', 'Use the marked source'], ['Delay', 'Delay time', 'Delay on or off'], ['Insert position', 'Insert before or after EQ and compressor', 'Insert on or off'], ['Insert', 'Scroll through the insert choices', 'Use the marked choice']]] },
    { id: 'gate', lcd: 'gate', n: 'Gate', view: 'Gate', p: 21, what: 'All settings of the noise gate.', L: [
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Range', 'Range of the ducking effect', 'Ducker on or off'], ['Attack', 'Attack time', ''], ['Hold', 'Hold time', ''], ['Release', 'Release time', ''], null],
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Range', 'Range of the ducking effect', 'Ducker on or off'], null, ['Key filter', 'Frequency of the key filter', 'Key filter on or off'], ['Slope', 'Steepness of the key filter', 'Hear the key source on the solo bus'], ['Key source', 'Choose the sound that opens the gate. Self is the channel itself', 'Use it']]] },
    { id: 'dyn', lcd: 'dyn', n: 'Dynamics', view: 'Dynamics', p: 22, what: 'All settings of the compressor and expander.', L: [
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Attack', 'Attack time', 'Peak or RMS'], ['Hold', 'Hold time', 'Linear or logarithmic'], ['Release', 'Release time', ''], ['Gain', 'Make-up gain', '']],
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Knee', 'Knee, in five steps', 'Compressor before or after the EQ'], ['Key filter', 'Frequency of the key filter', 'Key filter on or off'], ['Slope', 'Steepness of the key filter', 'Hear the key source on the solo bus'], ['Key source', 'Choose the sound that drives the compressor', 'Use it']]] },
    { id: 'eq', lcd: 'eq', n: 'EQ', view: 'Equaliser', p: 23, what: 'The equaliser with its curve. Inputs have four bands and buses have six. Up and down choose what the knobs change.', L: [
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low', 'Gain of the low band', ''], ['Low mid', 'Gain of the low mid band', ''], ['High mid', 'Gain of the high mid band', ''], ['High', 'Gain of the high band', ''], ['EQ', '', 'EQ on or off']],
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low', 'Frequency of the low band', ''], ['Low mid', 'Frequency of the low mid band', ''], ['High mid', 'Frequency of the high mid band', ''], ['High', 'Frequency of the high band', ''], ['EQ', '', 'EQ on or off']],
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low', 'Width of the low band', ''], ['Low mid', 'Width of the low mid band', ''], ['High mid', 'Width of the high mid band', ''], ['High', 'Width of the high band', ''], ['EQ', '', 'EQ on or off']],
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low', 'Filter type of the low band', ''], ['Low mid', 'Filter type of the low mid band', ''], ['High mid', 'Filter type of the high mid band', ''], ['High', 'Filter type of the high band', ''], ['EQ', '', 'EQ on or off']]] },
    { id: 'sends', lcd: 'sends', n: 'Sends', view: 'Bus sends', p: 23, what: 'Levels, mutes and tap points of the 16 bus sends of the channel.', L: [
      [['Send 1', 'Level of the first send of the four', 'Mute it'], ['Send 2', 'Level of the second send', 'Mute it'], ['Send 3', 'Level of the third send', 'Mute it'], ['Send 4', 'Level of the fourth send', 'Mute it'], null, ['Select', 'Move two sends at a time', 'Move four sends at a time']],
      [['Tap 1 and 2', 'Tap point of the first two sends: before the EQ, after the EQ, before the fader, after the fader, or subgroup', ''], null, ['Tap 3 and 4', 'Tap point of the other two sends', ''], null, null, ['Select', 'Move two sends at a time', 'Move four sends at a time']]] },
    { id: 'main', lcd: 'main', n: 'Main', view: 'Main bus', p: 24, what: 'How the channel goes to the main mix.', L: [
      [['Pan', 'Place in the stereo mix', 'Send to the stereo mix or not'], ['Mono', 'Level in the mono or center bus', 'Send to the mono bus or not'], null, null, ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']]] },
  ] },
  { id: 'meters', n: 'Meters', key: 'METERS', p: 24, tabs: [
    { id: 'channel', lcd: 'channel', n: 'Channel', p: 24, what: 'Meters and fader levels of the 32 input channels. There is nothing to set here.', L: [null] },
    { id: 'mixbus', lcd: 'mix bus', n: 'Mix bus', p: 24, what: 'Meters, fader levels and gain reduction of the 16 buses, the six matrices, and the main stereo and mono buses.', L: [null] },
    { id: 'auxfx', lcd: 'aux/fx', n: 'Aux/FX', p: 24, what: 'Meters of the aux sends, the aux returns and the effect returns.', L: [null] },
    { id: 'inout', lcd: 'in/out', n: 'In/out', p: 24, what: 'Meters of all inputs and outputs, including the digital, monitor and Ultranet outputs.', L: [null] },
    { id: 'rta', lcd: 'rta', n: 'RTA', p: 24, what: 'Real-time analyser. It shows which frequencies are in the sound, in 100 bands from 20 Hz to 20 kHz.', L: [[null, null, null, ['Gain', 'Gain of the analyser', 'Auto gain on or off'], ['Pre / post', '', 'Measure before or after the EQ'], ['Source', 'Choose the signal to measure', '']]] },
  ] },
  { id: 'routing', n: 'Routing', key: 'ROUTING', p: 25, tabs: [
    { id: 'home', lcd: 'home', n: 'Home', p: 25, what: 'Chooses which sockets feed the input channels, eight at a time. Normally the 32 inputs on the back go to channels 1-32.', L: [[['Channels 1-8', 'Choose eight inputs: local, AES50 A, AES50 B or card', 'Connect them'], ['Channels 9-16', 'Choose eight inputs', 'Connect them'], ['Channels 17-24', 'Choose eight inputs', 'Connect them'], ['Channels 25-32', 'Choose eight inputs', 'Connect them'], ['Aux in', 'Choose the inputs for the aux channels', 'Connect them'], null]] },
    { id: 'out', lcd: 'out 1-16', n: 'Out 1-16', p: 26, what: 'Chooses what each of the 16 XLR outputs carries.', L: [OUT('Output', ['Delay', 'Delay time of the output, in feet, metres and milliseconds', 'Delay on or off'])] },
    { id: 'aux', lcd: 'aux out', n: 'Aux out', p: 26, what: 'Chooses what the six aux outputs and the digital AES/EBU output carry.', L: [OUT('Output')] },
    { id: 'p16', lcd: 'p16 out', n: 'P16 out', p: 27, what: 'Chooses what the 16 Ultranet channels carry to personal monitor mixers.', L: [OUT('P16 channel')] },
    { id: 'card', lcd: 'card out', n: 'Card out', p: 27, what: 'Chooses what the 32 outputs of the expansion card carry, eight at a time.', L: [[...[1, 9, 17, 25].map(n => [`Outputs ${n}-${n + 7}`, 'Choose eight signals', 'Use them']), null, null]] },
    { id: 'aes50a', lcd: 'aes50-a', n: 'AES50-A', p: 27, what: 'Chooses what the 48 outputs of the AES50 A port carry, eight at a time.', L: [AES] },
    { id: 'aes50b', lcd: 'aes50-b', n: 'AES50-B', p: 28, what: 'Works like AES50-A, for the B port.', L: [AES] },
    { id: 'xlr', lcd: 'xlr out', n: 'XLR out', p: 28, what: 'Connects the XLR outputs in blocks of four. The manual lists the choices per block, but does not say what each knob does.', L: [null] },
  ] },
  { id: 'setup', n: 'Setup', key: 'SETUP', p: 28, tabs: [
    { id: 'global', lcd: 'global', n: 'Global', p: 28, what: 'Preferences for the whole console: pop-ups, linking, panning, show control and brightness.', L: [[['Preferences', 'Choose a setting', 'On or off'], ['Link', 'Choose a link setting', 'On or off'], ['Panning', 'LR + mono, or left-center-right', ''], ['Lights', 'Brightness of the lights, 1-100', ''], ['Display', 'Brightness of the main display, 1-100', ''], ['LCD', 'Contrast of the channel displays, 1-100', '']]] },
    { id: 'config', lcd: 'config', n: 'Config', p: 29, what: 'Factory reset, sample rate, clock, date and time, and bus setup. The firmware version is here too.', L: [[['Initialize', 'Choose console, show data or libraries', 'Go back to factory settings. Confirm with the right key, cancel with the left key'], ['Sample rate', '44.1 or 48 kHz', 'Use it'], ['Clock', 'Choose the clock: internal, AES50-A, AES50-B or card', ''], ['Date and time', 'Change the value', 'Go to the next value'], ['Bus setup', 'Choose how the 16 buses are divided', 'Use it'], null]] },
    { id: 'remote', lcd: 'remote', n: 'Remote', p: 30, what: 'Makes the mixer a controller for recording software, and sets the MIDI options.', L: [[['Enable', '', 'Remote control on or off'], ['Protocol', 'Mackie Control, HUI or MIDI CC', 'Use it'], null, null, ['MIDI port', 'MIDI sockets, card or RTP MIDI', 'Use it'], ['MIDI options', 'Choose an option, such as program change, faders, mutes and pan', 'On or off']]] },
    { id: 'network', lcd: 'network', n: 'Network', p: 30, what: 'Sets the network address of the console.', L: [[['Field', 'IP address, subnet mask or gateway', ''], ['Number 1', 'Change the first number', ''], ['Number 2', 'Change the second number', ''], ['Number 3', 'Change the third number', ''], ['Number 4', 'Change the fourth number', ''], ['Save', '', 'Use the new settings']]] },
    { id: 'scribble', lcd: 'scribble strip', n: 'Scribble strip', p: 30, what: 'Name, color and icon of every channel display.', L: [[['Channel', 'Choose the channel', ''], ['Color', 'Choose the color', 'Invert the color'], ['Icon', 'Choose the icon', ''], ['Ready-made name', 'Choose a name', 'Use it'], ['Text', 'Scroll through the letters', 'Start to edit the name, then pick each letter'], ['Letters', 'Switch between sets of letters', 'Save and close']]] },
    { id: 'preamps', lcd: 'preamps', n: 'Preamps', p: 31, what: 'Gain and phantom power of every preamp, on the console and on stage boxes. Up and down switch between two sets.', L: [[['Block', 'Choose a block of eight preamps', 'Confirm'], null, null, null, null, null]] },
    { id: 'card', lcd: 'card', n: 'Card', m: ['m32'], p: 31, what: 'How many channels the expansion card uses.', L: [[null, ['Channels in / out', '32/32, 16/16, 32/8, 8/32, 8/8 or 2/2', ''], null, null, null, null]] },
    { id: 'live', lcd: 'card', n: 'Card (M32 LIVE)', m: LIVE, p: 'live13', what: 'Records and plays many tracks on SD cards, and sets the USB channels. A green square means the card is ready. SD cards and USB work apart from each other. Page down for the settings.', L: [[['Play', '', 'Play the session'], ['Stop', '', 'Stop'], ['Record', '', 'Record. Each take becomes a new session'], ['Session', 'Choose a recorded session', ''], ['Marker', 'Choose a marker, up to 100 for each session', ''], ['Add marker', '', 'Mark this spot while you record or play']]], list: ['Playback config: play from the SD card or from USB', 'Channel routing: recording inputs, playback from the card, or automatic', 'USB interface: 32/32, 16/16, 32/8, 8/32, 8/8 or 2/2 channels', 'Select SD card: slot 1 or 2, to record or to edit markers', 'SD recording: 32, 16 or 8 channels'] },
    { id: 'sdutil', lcd: 'card', n: 'SD card utilities (M32 LIVE)', m: LIVE, p: 'live13', what: 'Opens with the UTILITY key while the Card tab is on. Formats the SD card, and deletes sessions and markers. Formatting deletes everything on the card.', L: [[['Format', '', 'Format the chosen SD card'], ['Delete session', '', 'Delete the chosen session'], ['Delete marker', '', 'Delete the chosen marker'], ['Session', 'Choose a session', ''], ['Save marker', 'Choose a marker', 'Save the marker'], ['Play marker', '', 'Play from the marker']]] },
  ] },
  { id: 'library', n: 'Library', key: 'LIBRARY', p: 31, tabs: [
    { id: 'channel', lcd: 'channel', n: 'Channel', p: 31, what: 'Saves and loads the settings of a channel, such as EQ and compressor.', L: [[['Recall', 'Choose a part of the channel', 'Load that part or not'], ...PRESET]] },
    { id: 'effects', lcd: 'effects', n: 'Effects', p: 32, what: 'Saves and loads effect settings. The rest works like the Channel tab.', L: [[['Slot', 'Choose one of the eight effect slots', ''], ...PRESET]] },
    { id: 'routing', lcd: 'routing', n: 'Routing', p: 32, what: 'Saves and loads routing. The rest works like the Channel tab.', L: [[['Recall', 'Choose a part of the routing', 'Load that part or not'], ...PRESET]] },
  ] },
  { id: 'effects', n: 'Effects', key: 'EFFECTS', p: 32, tabs: [
    { id: 'home', lcd: 'home', n: 'Home', p: 32, what: 'The eight effect slots with their input, output and levels. Slots 1-4 can be fed from a bus or inserted. Slots 5-8 are inserts only, and cannot hold reverbs and other heavy effects.', L: [[['Input left', 'Insert or mix bus 1-16', 'Use it'], ['Input right', 'Choose the input of the right side', 'Use it'], ['Mute', '', 'Mute the effect'], ['Mute', '', 'Mute the effect'], ['Type', 'Choose an effect', 'Load it in the slot'], ['Select', 'Choose a slot', 'Open its settings']]] },
    ...Array.from({ length: 8 }, (_, i) => ({ id: 'fx' + (i + 1), lcd: 'fx' + (i + 1), n: 'FX' + (i + 1), p: 33, what: `Settings of the effect in slot ${i + 1}. The six knobs change what the screen shows above them, and up and down show more. With a graphic EQ, press the first knob to use the faders for its bands.`, L: [null] })),
  ] },
  { id: 'mutegrp', n: 'Mute groups', key: 'MUTE GRP', p: 33, tabs: [
    { id: 'groups', n: 'Mute groups', p: 33, what: 'Covers only the bottom of the screen, so you still see the page you were on. The mute group buttons on the console are safe to hold while this is open.', L: [Array.from({ length: 6 }, (_, i) => ['Group ' + (i + 1), '', 'Mute or unmute this group'])] },
  ] },
  { id: 'utility', n: 'Utility', key: 'UTILITY', p: 33, tabs: [
    { id: 'where', n: 'What it does per screen', p: 33, what: 'On Home it opens the channel library. On Routing it opens the routing library, and on Effects the effects library. On Scribble Strip it edits color, name and icon. On the USB recorder it opens the page to choose a folder or file. On Meters, Library, Monitor, Talkback, Assign and the other Setup tabs it does nothing.', L: [null] },
    { id: 'cues', n: 'With cues', p: 17, what: 'The extra functions for cues. The manual names them, but not which knob has which one.', list: ['Copy: copies the cue', 'Edit cue: changes the cue', 'Add cue: adds a new cue', 'Delete: deletes the cue', 'Import show: loads a show from a USB drive. This replaces the show in the console', 'Export show: saves the show to a USB drive'], L: [null] },
    { id: 'scn', n: 'With scenes', p: 17, what: 'The extra functions for scenes.', list: ['Copy and paste a scene', 'Edit: changes the scene', 'Delete: deletes the scene', 'Import and export scenes with a USB drive'], L: [null] },
    { id: 'snp', n: 'With snippets', p: 17, what: 'The extra functions for snippets.', list: ['Copy and paste a snippet', 'Edit: changes the snippet', 'Delete: deletes the snippet', 'Import and export snippets with a USB drive'], L: [null] },
  ] },
  { id: 'usb', n: 'USB recorder', view: 'Recorder', p: 11, tabs: [
    { id: 'home', lcd: 'home', n: 'Home', p: 11, what: 'A tape deck that plays and records on a USB drive.', L: [[['Stop', '', 'Stop'], ['Play / pause', '', 'Play or pause'], ['Rewind', '', 'Rewind'], ['Fast forward', '', 'Fast forward'], ['Record', '', 'Record'], null]] },
    { id: 'config', lcd: 'config', n: 'Config', p: 11, what: 'Chooses what you record. Normally that is the main left and right mix.', L: [null] },
  ] },
  { id: 'monitor', n: 'Monitor and talkback', view: 'Monitor', p: 14, tabs: [
    { id: 'monitor', lcd: 'monitor', n: 'Monitor', p: 14, what: 'What you hear in the control room, and how solo works.', L: [[['Level', 'Digital gain of the monitor signal', ''], ['Solo options', 'Choose an option', 'On or off'], ['Delay', 'Delay of the monitor sound, in feet, metres and milliseconds', 'Delay on or off'], ['Dim', 'How much DIM turns the sound down, -40 to 0 dB', 'Dim on or off'], ['Trim', 'Level of the monitor source, -20 to +20 dB', 'Mono on or off'], ['Source', 'What you hear when no solo is on', 'Use it']]] },
    { id: 'talk-a', lcd: 'talkback A', n: 'Talkback A', view: 'Talkback', p: 15, what: 'Where your voice goes when you press TALK A, and the console lamp.', L: [[['Talkback', '', 'Talkback on or off'], null, ['Level', 'Extra gain for your voice', 'Dim the monitors while you talk'], ['Destination', 'Mix bus 1-16, LR or center/mono', 'Add or remove it. You can choose more than one'], ['Latch', '', 'The talk button stays on, or works only while you hold it'], ['Lamp', 'Brightness of the lamp', 'Lamp on or off']]] },
    { id: 'talk-b', lcd: 'talkback B', n: 'Talkback B', p: 15, what: 'The manual describes one Talkback tab for A and B. Another picture shows a tab for each.', L: [null] },
    { id: 'osc', lcd: 'oscillator', n: 'Oscillator', p: 15, what: 'Makes a test tone or noise to check speakers and cables.', L: [[['Level', 'Level of the tone', 'Tone on or off'], ['F1', 'First frequency', ''], ['F2', 'Second frequency', 'Switch between F1 and F2'], ['Type', 'Sine wave, pink noise or white noise', 'Use it'], null, ['Destination', 'Mix bus, main or matrix', 'Use it']]] },
  ] },
  { id: 'scenes', n: 'Scenes', view: 'Show control', p: 16, tabs: [
    { id: 'home', lcd: 'home', n: 'Home', p: 16, what: 'The list of cues. A cue is an event, such as a scene, a snippet or a MIDI command, or several together. The console holds up to 500.', L: [[['Go', 'Choose a cue', 'Go to that cue'], ['Skip', 'Choose a cue to skip', 'Skip it'], ['Undo', 'Go back through recent changes', 'Undo'], ['Save', 'Choose a slot', 'Save the current state there. This overwrites the cue'], null, ['Scene safes', 'Choose a part that cues must not change', 'Safe or not']]] },
    { id: 'scenes', lcd: 'scenes', n: 'Scenes', p: 17, what: 'Load, save and edit scenes. A scene also holds the preamp gains. The console stores 100 scenes.', L: [null] },
    { id: 'snippets', lcd: 'snippets', n: 'Snippets', p: 17, what: 'Load, save and edit snippets. A snippet changes only the settings stored in it and leaves the rest as it is. The console stores 100.', L: [null] },
    { id: 'param', lcd: 'param safe', n: 'Param safe', p: 17, what: 'Chooses which settings a scene change must leave alone.', L: [[['Inputs', 'Choose a setting: preamp, configuration, EQ, gate and compressor, insert, groups, or fader, pan and mute', 'Safe or not'], ['Input sends', 'Choose a mix send, 1-16', 'Safe or not'], ['Mix buses', 'Choose a bus setting', 'Safe or not'], ['Console', 'Configuration, solo, routing or output patch', 'Safe or not'], null, null]] },
    { id: 'chan', lcd: 'chan safe', n: 'Chan safe', p: 18, what: 'Chooses which channels a scene change must leave alone.', L: [[['Channels', 'Inputs 1-16', 'Safe or not'], ['Channels', 'The next input channels', 'Safe or not'], ['Aux and FX', 'Aux 1-8 and effects 1L to 4R', 'Safe or not'], ['Mixes', 'Choose a mix bus', 'Safe or not'], ['Main', 'Matrix, LR, center and DCA groups', 'Safe or not'], ['Effects', 'Effects 1-8', 'Safe or not']]] },
    { id: 'midi', lcd: 'MIDI', n: 'MIDI', p: 18, what: 'Sends a MIDI message with a cue, or changes cues from MIDI.', L: [[['Cue', 'Choose a cue', ''], null, ['Message', 'Off, program change, control change or note', ''], ['Channel', 'MIDI channel', ''], ['Number', 'Number', ''], ['Value', 'Value or velocity', '']]] },
  ] },
  { id: 'assign', n: 'Assign', view: 'Assign', p: 18, tabs: [
    { id: 'home', lcd: 'home', n: 'Home', p: 19, what: 'Overview of the 12 controls in all three sets.', L: [[...[1, 2, 3, 4, 5].map(() => ['Move', 'Move to another control', 'Open its settings']), null]] },
    { id: 'set-a', lcd: 'set A', n: 'Set A', p: 19, what: 'Chooses what the 4 knobs and 8 buttons of set A do.', L: [[['Color', 'Color of the displays in this set', ''], ['Control', 'Choose one of the 12 controls', ''], ['Type', 'Choose the kind of function', 'Use it'], ['Setting', 'Not described', 'Choose the exact setting, where there is one'], ['Setting', 'Not described', 'Choose the exact setting, where there is one'], ['Setting', 'Not described', 'Choose the exact setting, where there is one']]] },
    { id: 'set-b', lcd: 'set B', n: 'Set B', p: 19, what: 'Works like Set A, for set B.', L: [null] },
    { id: 'set-c', lcd: 'set C', n: 'Set C', p: 19, what: 'Works like Set A, for set C.', L: [null] },
  ] },
];

/* The effects in the manual's own order: name, page, what it does, its settings. */
const EFFECTS = [
  ['Hall Reverb', 34, 'Reverb of a medium to large concert hall.', 'Pre delay, decay, size, damp, diffusion, shape, low cut, high cut, bass multiplier, modulation speed'],
  ['Ambience', 34, 'Adds warmth and depth without coloring the direct sound.', 'Pre delay, decay, size, damping, diffusion, level, low cut, high cut, modulation, tail gain'],
  ['Rich Plate Reverb', 34, 'Bright reverb of a vibrating metal plate.', 'Pre delay, decay, size, damp, diffusion, low cut, high cut, bass multiplier, modulation speed, shape, spin, echo, echo feed'],
  ['Room Reverb', 34, 'Reverb of a small room.', 'Pre delay, decay, size, damp, diffusion, shape'],
  ['Chamber Reverb', 35, 'Between a small room and a large hall.', 'Pre delay, decay, size, damp, diffusion, shape'],
  ['Plate Reverb', 35, 'The plate reverb of older records.', 'Pre delay, decay, size, damp, diffusion, level, low cut, high cut, bass multiplier, crossover, modulation depth and speed'],
  ['Vintage Reverb', 35, 'Bright reverb that does not cover the mix.', 'Decay time, low and high multiplier, modulation, pre delay, low cut, high cut, output level'],
  ['Vintage Room', 35, 'Warm reverb of a small room, for guitars and drums.', 'Early reflection delay left and right, early reflection level, reverb delay, level, freeze, high and low multiplier, decay, room size, high cut, density, low cut'],
  ['Gated Reverb', 35, 'Reverb that stops suddenly, for snare and kick drums.', 'Pre delay, decay, attack, density, spread, level, low cut, high shelf frequency and gain, diffusion'],
  ['Reverse Reverb', 36, 'Reverb that swells before the sound.', 'Pre delay, decay, rise, diffusion, spread, low cut, high shelf frequency and gain'],
  ['Stereo Delay', 36, 'Echo with separate left and right times, up to three seconds.', 'Mix, time, low cut, high cut, factor left and right, offset, feedback filters, feedback left and right, mode'],
  ['Triple Delay', 36, 'Three echoes with their own time, gain and pan.', 'Time, gain base, pan base, low cut, high cut, cross feed, mono, feedback, factor, gain and pan for A and B'],
  ['Rhythm Delay', 36, 'Four echoes with their own time and gain.', 'Time, gain base, low cut, high cut, cross feed, mono, feedback, spread, factor and gain for A, B and C'],
  ['Stereo Chorus', 37, 'Makes a sound thicker, for example backing vocals.', 'Delay and width left and right, speed, mix, low cut, high cut, phase, spread, wave'],
  ['Stereo Flanger', 37, 'A strong wobbling sound.', 'As the chorus, plus feedback with its own high and low cut'],
  ['Stereo Phaser', 37, 'A swirling sound.', 'Speed, depth, base, resonance, stages, mix, wave, phase, envelope modulation, attack, hold, release'],
  ['Dimension-C', 37, 'A chorus you set with buttons, in three strengths.', 'Mono or stereo, on, dry, three effect strengths'],
  ['Mood Filter', 37, 'A moving filter, as on a synthesiser.', 'Envelope modulation, attack, release, wave, phase, speed, depth, resonance, base, mode, mix, 2 or 4 pole, drive, side chain'],
  ['Rotary Speaker', 38, 'A rotating organ speaker.', 'Low and high speed, fast, acceleration, stop, distance, balance, mix'],
  ['Tremolo / Panner', 38, 'Volume that goes up and down, or moves left and right.', 'Speed, depth, phase, wave, attack, hold, release, envelope to speed and depth'],
  ['Suboctaver', 38, 'Adds a sound one or two octaves lower.', 'On, mix, range, level of each lower octave'],
  ['Delay + Chamber', 38, 'Echo and reverb in one slot.', 'Balance, low cut, mix, time, pattern, feedback, high cut, cross feed, pre delay, decay, size, damping'],
  ['Chorus + Chamber', 38, 'Chorus and reverb in one slot.', 'Balance, low cut, mix, speed, delay, depth, phase, wave, pre delay, decay, size, damping'],
  ['Flanger + Chamber', 38, 'Flanger and reverb in one slot.', 'Balance, low cut, mix, speed, delay, depth, feedback, phase, pre delay, decay, size, damping'],
  ['Delay + Chorus', 39, 'Echo and chorus in one slot.', 'Time, pattern, high cut, feedback, cross feed, balance, speed, delay, depth, phase, wave, mix'],
  ['Delay + Flanger', 39, 'Echo and flanger in one slot.', 'Time, pattern, high cut, feedback, cross feed, balance, speed, delay, depth, phase, feed, mix'],
  ['Modulation Delay', 39, 'Echo, chorus and reverb together.', 'Balance, parallel or serial, time, feed, low cut, high cut, mix, depth, rate, decay, damping, reverb type'],
  ['Graphic EQ, dual or stereo', 39, '31 sliders from 20 Hz to 20 kHz, each with up to 15 dB boost or cut.', '31 bands and a master volume'],
  ['TruEQ, dual or stereo', 40, 'A graphic EQ in which the result matches the sliders exactly.', '31 bands and a master volume'],
  ['DeEsser, dual or stereo', 40, 'Takes sharp S sounds out of a voice.', 'Low band, high band, male or female voice, stereo or M/S'],
  ['Xtec EQ1, dual or stereo', 40, 'Model of a classic tube EQ (Pultec EQP-1a).', 'Low frequency, boost and cut, high frequency, boost and cut, high bandwidth, transformer, gain, active'],
  ['Xtec EQ5, dual or stereo', 40, 'Model of a classic midrange EQ (Pultec MEQ5).', 'Low, mid and high frequency, low boost, mid cut, high boost, transformer, gain, active'],
  ['Wave Designer', 41, 'Makes the start of a sound sharper or softer.', 'Attack, sustain, gain'],
  ['Precision Limiter', 41, 'Keeps the level under a fixed limit.', 'Auto gain, stereo link, input gain, output gain, squeeze, attack, release, knee'],
  ['Combinator, dual or stereo', 41, 'Compressor with five separate bands.', 'Mix, active, attack and release, auto, spectral balance control, crossover, ratio, threshold, gain, band settings'],
  ['Fair Comp, stereo, dual or M/S', 41, 'Model of a classic tube compressor (Fairchild 670).', 'Input gain, active, threshold, time, bias, out gain'],
  ['Leisure Comp, dual or stereo', 42, 'Model of a smooth optical compressor (Teletronix LA-2A).', 'Gain, active, compress or limit, output gain, peak reduction'],
  ['Ultimo Comp, dual or stereo', 42, 'Model of a very fast compressor (Urei 1176LN).', 'Input gain, out gain, attack, release, ratio'],
  ['Enhancer, dual or stereo', 42, 'Adds punch and detail without more volume.', 'Bass, mid and high gain, bass and high frequency, mid Q, out gain, spread, solo mode'],
  ['Exciter, dual or stereo', 42, 'Adds clear high harmonics.', 'Tune, peak, zero fill, timbre, harmonics, mix, solo mode'],
  ['Stereo Imager', 42, 'Changes how wide the stereo sound is.', 'Balance, mono pan, stereo pan, out gain, shelf frequency, Q and gain'],
  ['Edison EX1', 43, 'Changes the width and depth of the stereo sound.', 'Stereo spread, balance, center distance, LMF spread'],
  ['Sound Maxer', 43, 'Brings back clarity.', 'Low contour, process, gain, active'],
  ['Guitar Amp, dual or stereo', 43, 'Makes a guitar sound as if it plays through an amp.', 'Preamp, buzz, punch, crunch, drive, low, high, level, cabinet'],
  ['Tube Stage, dual or stereo', 43, 'Warm or distorted tube sound.', 'Drive, even, odd, gain, low cut, high cut, bass and treble gain and frequency'],
  ['Pitch Shifter, dual or stereo', 43, 'Changes the pitch, up to an octave up or down.', 'Semitones, cents, delay, low cut, high cut, mix'],
];

const GAPS = [
  'Matrix layer: page 7 says that MTX 1-6 / MAIN C selects the aux and USB channels. That text is copied from the input side. We follow the label on the button.',
  'Remote control: page 44 shows a USB port next to the Ethernet port. The maker’s drawing on page 50 does not have it. We list it, but did not place it on the model.',
  'Ultranet port: the drawing on page 50 shows a round locking socket, and the picture on page 45 a plain one. The model follows the drawing.',
  'Show control: the text on page 16 mentions a GO button. The console has LAST, NEXT, UNDO and NOW.',
  'Fourth and fifth knob of the Show control Home tab: page 16 describes other functions than its own picture shows.',
  'Talkback: one picture shows a single Talkback tab, another one shows tabs for A and B.',
  'Gate, dynamics and EQ tabs: the pictures show the six knobs with other functions than the text on pages 21 to 23. The list under the screen follows the text, and the screen follows the picture.',
  'Chan safe: page 18 says that the second column covers channels 17-21, and the fourth one mixes 1-6. The console has 32 channels and 16 mixes.',
  'Main display: the manual pictures 26 screens, and we redrew only those. All other tabs are described in words. The pictures show firmware 2.00 (public beta), so your console can look different. The Global, Network and Remote pictures come from the computer program X32-Edit.',
  'Channel displays: the manual shows only “01” and “Midas” on them. We do not know what they show for other channels.',
  'The precautions on page 4 mention three mains inlets. The M32 has one.',
  'There is a small round grille at the bottom left of the display. The manual does not say what it is.',
  'We could not check the manual against a newer version on the maker’s site. The file is from October 2014.',
  { m: LIVE, t: 'M32 LIVE: its own quick start guide describes the same surface and rear panel, with a DN32-LIVE card in the slot. Page numbers without another name point to the M32 manual.' },
  { m: LIVE, t: 'Card tab: the pictures come from the DN32-LIVE guide. They show other status text at the top than the M32 manual, so the redrawn screens keep the status bar of the M32 pictures.' },
];

const LAYERS = {
  input: [
    Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0')),
    Array.from({ length: 16 }, () => ''), Array.from({ length: 16 }, () => ''), Array.from({ length: 16 }, () => ''),
  ],
};

const MENUS = {
  title: 'Main display',
  intro: 'Pick a tab to see the screen and what each knob does there. You can press the tabs, lists and tick boxes on the screen too.',
  frame: 'menu.html',
  tabs: [...SCREENS.map(s => ({
    n: s.n, p: s.p, what: s.key ? 'Opens with the ' + s.key + ' key beside the display.' : 'Opens with the VIEW button in the ' + s.view + ' section.',
    items: s.tabs.map(t => ({
      n: t.n, m: t.m, p: t.p, what: t.what, go: s.id + '/' + t.id,
      at: t.view ? 'Also opens with VIEW in the ' + t.view + ' section' : undefined,
      k: [...t.L.flat().filter(Boolean).flat(), ...(t.list || [])].join(' '),
    })),
  })), { n: 'Effect types', p: 34, what: 'The effects you can load in a slot, with the settings the manual describes.', items: EFFECTS.map(([n, p, what, set]) => ({ n, p, what: what + ' Settings: ' + set[0].toLowerCase() + set.slice(1) + '.', go: 'effects/home' })) }],
};

/* Jobs in steps, for the search by task (CONVENTIONS.md). */
const TASKS = [
  { m: LIVE, n: 'Record all channels on SD cards', say: 'multitrack recording, multichannel, record the show, sd card, record 32 tracks', steps: ['Put an SD or SDHC card in slot 1 or 2 at the rear.', 'Press SETUP and go to the Card tab. A green square means the card is ready.', 'Page down, and choose the SD card and 32, 16 or 8 channels.', 'Press the third knob under the display to record. A new session is made by itself.'], c: ['sdslot', 'k-setup', 'nav', 'encoder'], go: 'setup/live', p: ['live13', 'live14'] },
  { m: LIVE, n: 'Do a virtual sound check', say: 'play back the recording through the channels, soundcheck without the band', steps: ['Press ROUTING. On the Home tab, choose Record with the sixth knob and choose the normal inputs with knobs 1-5.', 'Choose Play with the sixth knob and press it. Then choose Card 1-8, 9-16 and so on with knobs 1-5.', 'Press SETUP, go to the Card tab and set Channel routing to Playback, or to Automatic.', 'Press the first knob to play the session.'], c: ['k-routing', 'k-setup', 'encoder'], go: 'setup/live', p: ['live15'] },
  { m: LIVE, n: 'Format an SD card', say: 'erase sd card, empty card, delete recordings', steps: ['Press SETUP and go to the Card tab.', 'Press UTILITY.', 'Press the first knob under the display to format the card. Everything on it is deleted.'], c: ['k-setup', 'k-utility', 'encoder', 'sdslot'], go: 'setup/sdutil', p: ['live13'] },
  { n: 'Set the input level of a channel', say: 'lower gain, raise gain, too loud, distortion, clipping, set gain, microphone level', steps: ['Press SEL on the channel.', 'Turn the GAIN knob at the top left. The meter beside it shows the level. CLIP means it is too loud.'], c: ['select', 'gain', 'inmeter'], go: 'home/config', p: [6, 8] },
  { n: 'Turn on phantom power', say: '48v, condenser microphone has no sound, active di box', steps: ['Press SEL on the channel.', 'Press 48V.'], c: ['select', 'phantom'], p: [8] },
  { n: 'Remove rumble from a microphone', say: 'low cut, high pass filter, handling noise, wind, hum', steps: ['Press SEL on the channel.', 'Press LOW CUT.', 'Turn FREQUENCY to set below which frequency sound is removed.'], c: ['select', 'lowcut', 'lowfreq'], go: 'home/config', p: [8] },
  { n: 'Change the tone of a channel', say: 'equalizer, eq, bass, treble, feedback, sound is dull, sound is sharp', steps: ['Press SEL on the channel.', 'Press EQ to switch the equaliser on.', 'Press HIGH, HI MID, LO MID or LOW.', 'Set FREQUENCY, GAIN and WIDTH.'], c: ['select', 'eqon', 'eqband', 'eqfreq', 'eqgain', 'eqwidth'], go: 'home/eq', p: [9, 10] },
  { n: 'Even out a loud and soft voice', say: 'compressor, compression, dynamics, level jumps', steps: ['Press SEL on the channel.', 'Press COMP.', 'Turn THRESHOLD in the Dynamics section until the meter shows that the level is turned down.', 'Press VIEW there for ratio, attack, release and gain.'], c: ['select', 'comp', 'compthr', 'dynview'], go: 'home/dyn', p: [9, 22] },
  { n: 'Silence a channel when nobody speaks', say: 'noise gate, background noise, bleed', steps: ['Press SEL on the channel.', 'Press GATE.', 'Turn THRESHOLD in the Gate section. Sound below it is turned down.'], c: ['select', 'gate', 'gatethr'], go: 'home/gate', p: [8] },
  { n: 'Make a monitor mix with the faders', say: 'aux mix, stage monitor, in-ear mix, sends on fader, fader flip', steps: ['On the right side, choose BUS 1-8 or BUS 9-16 and select the bus that feeds the stage monitor.', 'Press FADER FLIP. It flashes.', 'Choose an input layer on the left. The input faders now set how much of each channel goes to that bus.'], c: ['buslayer', 'busselect', 'sof', 'inlayer', 'fader'], p: [7] },
  { n: 'See where one channel goes', say: 'which bus gets this microphone, sends of a channel', steps: ['Select the channel on the left.', 'Press FADER FLIP. It flashes.', 'Choose BUS 1-8 or BUS 9-16. The bus faders now show the send levels of that channel.'], c: ['select', 'sof', 'buslayer', 'busfader'], p: [7] },
  { n: 'Mute several channels with one button', say: 'mute group, mute all microphones', steps: ['Press MUTE GRP beside the display.', 'Hold a mute group button, 1 to 6, and press SEL on each channel you want in it.', 'Let go of the mute group button and press MUTE GRP again.', 'Press the mute group button to mute or unmute the group.'], c: ['k-mute', 'mutegrp', 'select'], go: 'mutegrp/groups', p: [19, 20] },
  { n: 'Put a channel in a DCA group', say: 'one fader for several channels, group channels', steps: ['Press SEL on the channel and open the Home tab.', 'Press the down key for the second page.', 'Turn the third knob to choose the DCA group, and press it.'], c: ['select', 'k-home', 'nav', 'encoder'], go: 'home/home', p: [20, 7] },
  { n: 'Listen to one channel on headphones', say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug in headphones under the front of the console.', 'Press SOLO on the channel.', 'Set the volume with PHONES LEVEL.', 'Press CLR SOLO above the main fader to switch off every solo.'], c: ['phones', 'solo', 'phoneslevel', 'clearsolo'], p: [6, 8, 13] },
  { n: 'Talk to the stage', say: 'talkback, speak to musicians', steps: ['Press VIEW in the Talkback section.', 'Turn the fourth knob under the display to choose where your voice goes, and press it.', 'Set the volume with TALK LEVEL.', 'Press TALK A.'], c: ['talkview', 'encoder', 'talklevel', 'talk'], go: 'monitor/talk-a', p: [15] },
  { n: 'Send a test tone', say: 'oscillator, pink noise, check speakers, line up', steps: ['Press VIEW in the Monitor or Talkback section and go to the Oscillator tab.', 'Choose the type with the fourth knob and the destination with the sixth, and press each one.', 'Turn the first knob for the level and press it to switch the tone on.'], c: ['talkview', 'nav', 'encoder'], go: 'monitor/osc', p: [15, 16] },
  { n: 'Record to a USB drive', say: 'record the mix, stereo recording, usb stick', steps: ['Put a FAT formatted USB drive in the USB port.', 'Press VIEW in the Recorder section.', 'Check the source on the Config tab. Normally it is the main mix.', 'On the Home tab, press the fifth knob under the display.'], c: ['usb', 'recview', 'encoder'], go: 'usb/home', p: [11] },
  { n: 'Play music from a USB drive', say: 'playback, walk in music, wav file, volume of usb', steps: ['Put the USB drive in and press VIEW in the Recorder section.', 'Press the second knob under the display to play.', 'Press AUX IN/USB beside the input faders, and set the volume with aux faders 7 and 8.'], c: ['usb', 'recview', 'encoder', 'inlayer', 'fader'], go: 'usb/home', p: [11] },
  { n: 'Name a channel', say: 'rename channel, label, scribble strip, color, colour, icon', steps: ['Press SETUP and go to the Scribble Strip tab.', 'Choose the channel with the first knob under the display.', 'Turn the second knob for a color and the third for an icon.', 'Turn the fourth knob to a ready-made name and press it, or press the fifth knob to type your own.'], c: ['k-setup', 'nav', 'encoder', 'scribble'], go: 'setup/scribble', p: [30, 31] },
  { n: 'Use a stage box', say: 'aes50, digital snake, remote inputs, dl16, s16', steps: ['Connect the stage box to an AES50 port on the back.', 'Press ROUTING. On the Home tab, turn the first knob to an AES50 block for channels 1-8, and press it.', 'Do the same with the next knobs for the other channels.'], c: ['aes50', 'k-routing', 'encoder'], go: 'routing/home', p: [25, 45] },
  { n: 'Choose what an XLR output carries', say: 'output patch, routing, send bus to output, matrix', steps: ['Press ROUTING and go to the Out 1-16 tab.', 'Choose the output with the first knob.', 'Choose the kind of source with the third knob. Choose the exact source with the fourth knob, and press it.'], c: ['k-routing', 'nav', 'encoder', 'xlrout'], go: 'routing/out', p: [26] },
  { n: 'Delay a second row of speakers', say: 'delay speakers, time alignment, output delay', steps: ['Press ROUTING and go to the Out 1-16 tab.', 'Choose the output with the first knob.', 'Turn the sixth knob to set the delay in feet, metres or milliseconds, and press it to switch the delay on.'], c: ['k-routing', 'encoder'], go: 'routing/out', p: [26] },
  { n: 'Go to the next scene', say: 'show, cue, recall, theatre', steps: ['Press NEXT in the Show control section. LAST goes back.', 'Press UNDO if you want to go back to how it was.'], c: ['showkeys'], go: 'scenes/home', p: [16] },
  { n: 'Keep a channel out of scene changes', say: 'safe, protect channel, recall safe', steps: ['Press VIEW in the Show control section and go to the Chan safe tab.', 'Turn a knob to the channel and press it.'], c: ['showview', 'nav', 'encoder'], go: 'scenes/chan', p: [18] },
  { n: 'Set up your own knob or button', say: 'custom controls, user defined keys, assign', steps: ['Press VIEW in the Assign section and go to Set A, B or C.', 'Choose the control with the second knob.', 'Choose the kind of function with the third knob, and press it.', 'Set the details with the last three knobs, where there are any.'], c: ['asview', 'encoder', 'asknob', 'asbtn'], go: 'assign/set-a', p: [19] },
  { n: 'Add reverb', say: 'effects, echo, fx send', steps: ['Press EFFECTS.', 'Choose one of slots 1-4 with the sixth knob.', 'Choose a reverb with the fifth knob, and press it.', 'Turn up the sends to the mix bus that feeds the slot.'], c: ['k-effects', 'encoder', 'sendknob'], go: 'effects/home', p: [32, 33] },
  { n: 'Control recording software', say: 'daw remote, mackie control, hui, pro tools, controller', steps: ['Press SETUP and go to the Remote tab.', 'Press the first knob to switch remote control on.', 'Choose Mackie Control, HUI or MIDI CC with the second knob, and press it.', 'Press REM. The bus faders now control the software.'], c: ['k-setup', 'encoder', 'rem'], go: 'setup/remote', p: [6, 30] },
  { n: 'Change the sample rate', say: '44.1, 48 kHz, clock, word clock, sync', steps: ['Press SETUP and go to the Config tab.', 'Choose 44.1 or 48 kHz with the second knob, and press it.', 'Choose the clock with the third knob.'], c: ['k-setup', 'encoder'], go: 'setup/config', p: [29] },
  { n: 'Go back to factory settings', say: 'factory reset, initialize, start over', steps: ['Press SETUP and go to the Config tab.', 'Choose Console, Show Data or Libraries with the first knob, and press it.', 'The screen asks if you are sure. Press the right key to go on or the left key to stop.'], c: ['k-setup', 'encoder', 'nav'], go: 'setup/config', p: [29] },
  { n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Put the firmware file on the top level of a USB drive, not in a folder.', 'Hold the USB button while the console starts.', 'When the display says “waiting for USB”, put the drive in.'], c: ['usb', 'power'], p: [29] },
];
