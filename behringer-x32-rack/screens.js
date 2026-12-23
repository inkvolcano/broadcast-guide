/* X32 RACK main display: every screen, tab and encoder. Source: X32 RACK user manual, chapter 7 (pages 31 to 57).
   slot = [short label, what turning does, what pressing does] */
const MANURL = 'https://cdn-media.empowertribe.com/1cac2faf617a4c548ffd4dc893ec4ebb/8849854726174.pdf';
const X6 = f => [1, 2, 3, 4, 5, 6].map(f);
const SCREENS = [
  { id: 'home', n: 'Home', key: 'HOME', p: 34, tabs: [
    { id: 'home', n: 'Home', p: 34, what: 'Overview of the selected channel and its signal path.', k: 'gain phantom louder quieter', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Gate', 'Gate threshold', 'Gate on or off'], ['Insert', 'Insert before or after the fader', 'Insert on or off'], ['EQ', 'Dynamics before or after the EQ', 'EQ on or off'], ['Comp', 'Compressor threshold', 'Compressor on or off'], ['Pan', 'Pan in the main mix', 'Assign to the main mix']],
      [['Channel', 'Choose the channel', '48 V on or off'], ['Phase', '', 'Reverse the phase'], ['DCA', 'Choose a DCA group', 'Assign to that DCA group'], ['Mute group', 'Choose a mute group', 'Assign to that mute group'], ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
    { id: 'config', n: 'Config', p: 34, what: 'Source, low cut, delay and insert point of the channel.', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Source', 'Scroll through the sources', 'Use the highlighted source'], ['Delay', 'Delay time. This is not an echo effect', 'Delay on or off'], ['Insert position', 'Insert before or after EQ and compressor', 'Insert on or off'], ['Insert', 'Scroll through the insert choices', 'Use the highlighted choice']] ] },
    { id: 'gate', n: 'Gate', p: 35, what: 'All settings of the noise gate.', L: [
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Ducker', 'Range of the ducking effect', 'Ducker on or off'], ['Attack', 'Attack time', ''], ['Hold', 'Hold time', ''], ['Release', 'Release time', ''], null],
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Ducker', 'Range of the ducking effect', 'Ducker on or off'], null, ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the gate', 'Use the chosen source']] ] },
    { id: 'dyn', n: 'Dyn', p: [35, 36], what: 'All settings of the compressor and expander.', L: [
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Attack', 'Attack time', 'Peak or RMS detection'], ['Hold', 'Hold time', 'Linear or logarithmic'], ['Release', 'Release time', ''], ['Gain', 'Makeup gain', '']],
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Knee', 'Five steps, from hard to soft', 'Compressor before or after the EQ'], ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the compressor', 'Use the chosen source']] ] },
    { id: 'eq', n: 'EQ', p: 36, what: 'The EQ curve and its bands. Inputs have four bands and buses have six. The Layer keys switch the encoders between gain, frequency, width (Q) and mode.',
      L: [['gain', 'Boost or cut'], ['freq.', 'Frequency'], ['Q', 'Width'], ['mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut']].map(([a, b]) => [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low ' + a, b, ''], ['Low-mid ' + a, b, ''], ['High-mid ' + a, b, ''], ['High ' + a, b, ''], ['EQ', '', 'EQ on or off']]) },
    { id: 'sends', n: 'Sends', p: 37, what: 'Levels from this channel to the sixteen mix buses.', k: 'monitor mix musician', L: [
      [...[1, 2, 3, 4].map(i => ['Send ' + i + ' of 4', 'Send level', 'Mute this send']), null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']],
      [['Tap 1 and 2', 'Pre-EQ, post-EQ, pre-fader, post-fader or sub-group', ''], null, ['Tap 3 and 4', 'Same choices for the other two sends', ''], null, null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']] ] },
    { id: 'main', n: 'Main', p: 37, what: 'How the channel goes to the main outputs.', L: [
      [['Pan', 'Pan in the main mix', 'Assign to the main mix'], ['Mono', 'Level to the mono (center) bus', 'Assign to the mono bus'], null, null, ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
  ] },
  { id: 'meters', n: 'Meters', key: 'METERS', p: 38, tabs: [
    { id: 'channel', n: 'Channel', p: 38, what: 'Levels and fader positions of the 32 input channels. Shows gate and gain reduction for 16 channels.', L: [] },
    { id: 'mixbus', n: 'Mix bus', p: 38, what: 'Levels, faders and gain reduction of the 16 buses, 6 matrices, main and mono.', L: [] },
    { id: 'auxfx', n: 'Aux/FX', p: 38, what: 'Levels of aux sends, aux returns and effects returns.', L: [] },
    { id: 'inout', n: 'In/Out', p: 38, what: 'Levels of all inputs and outputs, including monitor and Ultranet.', L: [] },
  ] },
  { id: 'routing', n: 'Routing', key: 'ROUTING', p: 39, tabs: [
    { id: 'home', n: 'Home', p: 39, what: 'Chooses which sockets feed the input channels, in blocks of eight.', L: [
      [...['1-8', '9-16', '17-24', '25-32'].map(c => ['Channels ' + c, 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block']), ['Aux in 1-4', 'Aux, Local, AES50-A, AES50-B or Card 1-4', 'Connect the chosen block'], null] ] },
    { id: 'analog', n: 'Analog out', p: 40, what: 'Chooses what each of the 8 XLR outputs carries.', L: [
      [['Output', 'Choose the output', ''], null, ['Category', 'Off, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], ['Delay', 'Delay in feet, meters and milliseconds', 'Delay on or off']] ] },
    { id: 'aux', n: 'Aux out', p: 41, what: 'Chooses what the six aux outputs carry. The list also has AES/EBU left and right.', L: [
      [['Output', 'Aux out 1 to 6, or AES/EBU left or right', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], null] ] },
    { id: 'p16', n: 'P16 out', p: 42, what: 'Chooses the 16 signals on the Ultranet port, for personal monitoring.', L: [
      [['Channel', 'Choose P16 channel 1 to 16', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], null] ] },
    { id: 'card', n: 'Card out', p: 42, what: 'Chooses what goes to the 32 outputs of the USB card.', L: [
      [...['1-8', '9-16', '17-24', '25-32'].map(c => ['Card ' + c, 'Choose a block of 8 signals', 'Assign it']), null, null] ] },
    { id: 'aes50a', n: 'AES50-A', p: 43, what: 'Chooses what goes out on AES50 port A, in six blocks of eight channels.', L: [
      ['1-8', '9-16', '17-24', '25-32', '33-40', '41-48'].map(c => [c, 'Choose a block of 8 signals', 'Connect it']) ] },
    { id: 'aes50b', n: 'AES50-B', p: 43, what: 'Works the same as AES50-A, for port B.', L: [
      ['1-8', '9-16', '17-24', '25-32', '33-40', '41-48'].map(c => [c, 'Choose a block of 8 signals', 'Connect it']) ] },
  ] },
  { id: 'library', n: 'Library', key: 'LIBRARY', p: 44, tabs: [
    { id: 'channel', n: 'Channel', p: 44, what: 'Saves and loads channel settings.', L: [
      [['Recall', 'Preamp, config, gate, compressor, EQ or sends', 'Include it or not'], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['Import', '', 'Import from USB'], ['Export', '', 'Export to USB']] ] },
    { id: 'effects', n: 'Effects', p: 44, what: 'Saves and loads effects settings. Encoder 1 chooses the slot. The rest works as on the Channel tab.', L: [
      [['Slot', 'Choose effects slot 1 to 8', ''], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['Import', '', 'Import from USB'], ['Export', '', 'Export to USB']] ] },
    { id: 'routing', n: 'Routing', p: 44, what: 'Saves and loads routing, for example for a weekly event.', L: [
      [['Recall', 'Inputs, analog, aux, P16, card or AES50 out', 'Include it or not'], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['Import', '', 'Import from USB'], ['Export', '', 'Export to USB']] ] },
  ] },
  { id: 'effects', n: 'Effects', key: 'EFFECTS', p: 45, tabs: [
    { id: 'home', n: 'Home', p: 45, what: 'Shows the eight effects slots, with their inputs and outputs. There are 39 effects to choose from.', k: 'reverb delay chorus', L: [
      [['Input left', 'Insert or mix bus 1 to 16', 'Use it'], ['Input right', 'Choose the input for the right side', 'Use it'], null, null, ['Effect', 'Choose an effect', 'Put it in the slot'], ['Slot', 'Choose slot 1 to 8', 'Edit this slot']] ] },
    { id: 'fx', n: 'FX 1-8', p: [45, 13], what: 'Each slot has its own tab. The encoders change what the screen shows, and depend on the effect. The effects are described from page 13.', L: [
      X6(i => ['Setting ' + i, 'Depends on the effect', i == 6 ? 'Back to Home' : '']) ] },
  ] },
  { id: 'setup', n: 'Setup', key: 'SETUP', p: 46, tabs: [
    { id: 'global', n: 'Global', p: 46, what: 'Preferences, panning mode, brightness, safe shutdown and lock.', k: 'lock shut down turn off dim', L: [
      [['Preferences', 'Choose a setting, such as pop-up messages', 'Setting on or off'], ['Link', 'Choose a link setting', 'Setting on or off'], ['Panning', 'LR + Mono, or LCR', ''], ['LEDs', 'Brightness of the lights', ''], ['Screen', 'Brightness of the main display', 'Safe shutdown'], ['Lock', 'Brightness of the channel displays', 'Lock the console']] ] },
    { id: 'config', n: 'Config', p: 47, what: 'Factory reset, sample rate, clock, date and bus layout.', k: 'reset factory initialize sync', L: [
      [['Initialize', 'Console, show data or libraries', 'Initialize it'], ['Sample rate', '48 or 44.1 kHz', 'Use it'], ['Clock', 'Internal, AES50-A, AES50-B or X-USB card', ''], ['Date and time', 'Change the value', 'Go to the next value'], ['Buses', 'Choose a ready-made bus layout', 'Use it'], null] ] },
    { id: 'remote', n: 'Remote', p: 48, what: 'Makes the mixer a controller for recording software.', L: [
      [['Remote', '', 'Remote control on or off'], ['Protocol', 'Mackie Control or HUI', 'Use it'], null, null, ['Port', 'MIDI sockets or the X-USB card', 'Confirm'], ['MIDI', 'Choose a MIDI option', 'Option on or off']] ] },
    { id: 'network', n: 'Network', p: 48, what: 'The network address of the mixer.', k: 'ip wifi ipad tablet', L: [
      [['Field', 'IP address, subnet mask or gateway', ''], ['Number 1', 'First number', ''], ['Number 2', 'Second number', ''], ['Number 3', 'Third number', ''], ['Number 4', 'Fourth number', ''], ['Save', '', 'Use these settings']] ] },
    { id: 'scribble', n: 'Scribble strip', p: 50, what: 'Name, color and icon of a channel.', k: 'rename', L: [
      [['Channel', 'Choose the channel, bus, matrix or DCA', ''], ['Color', 'Choose the color', ''], ['Icon', 'Choose the icon', ''], ['Preset name', 'Choose a ready-made name', 'Use it'], ['Name', '', 'Type your own name'], null] ] },
    { id: 'preamps', n: 'Preamps', p: 50, what: 'Gain and phantom power for the local and AES50 inputs. The Layer keys choose the top or bottom row.', L: ['Top', 'Bottom'].map(r =>
      [['Block', 'Choose a block of 8 inputs', ''], ...[1, 2, 3, 4].map(i => [r + ' row ' + i, 'Gain', '48 V on or off']), null]) },
    { id: 'card', n: 'Card', p: 50, what: 'Settings of the X-USB card. Without a card you cannot open this tab.', L: [
      [null, ['Channels', '32/32, 16/16, 32/8, 8/32, 8/8 or 2/2 in and out', 'Confirm'], null, null, null, null] ] },
  ] },
  { id: 'monitor', n: 'Monitor and talkback', key: 'MONITOR', p: 51, tabs: [
    { id: 'monitor', n: 'Monitor', p: 51, what: 'Solo options, dim, delay and what you hear in the monitors.', k: 'headphones', L: [
      [['Gain', 'Level of the monitor signal', ''], ['Solo options', 'Exclusive, solo follows select, and others', 'Switch it on or off'], ['Delay', 'Delay of the monitor signal', 'Delay on or off'], ['Dim', 'Amount, from -40 to 0 dB', 'Dim on or off'], ['Trim', 'Source trim, -20 to +20 dB', 'Mono or stereo'], ['Source', 'Off, LR, LR + C/M, PFL, AFL or aux returns', 'Use it']] ] },
    ...['A', 'B'].map(t => ({ id: 'talk-' + t.toLowerCase(), n: 'Talkback ' + t, p: 52, what: t == 'A' ? 'Where your voice goes when you talk through the talkback microphone.' : 'Works the same as Talkback A.', L: [
      [['Talk', '', 'Talkback on or off'], null, ['Gain', 'Talkback gain', 'Auto-dim on or off'], ['Destination', 'Mix bus 1-16, main or center', 'Use it. You can pick several'], ['Latch', '', 'Stay on, or only while held'], ['Lamp', 'Lamp brightness', 'Lamp on or off']] ] })),
    { id: 'osc', n: 'Oscillator', p: 52, what: 'Test tones for checking a sound system.', L: [
      [['Level', 'Tone level', 'Oscillator on or off'], ['Frequency 1', 'First frequency', ''], ['Frequency 2', 'Second frequency', 'Switch between the two'], ['Type', 'Sine, pink noise or white noise', 'Use it'], null, ['Destination', 'Mix buses, main, center or matrices', 'Use it']] ] },
  ] },
  { id: 'scenes', n: 'Scenes', key: 'SCENES', p: 53, tabs: [
    { id: 'home', n: 'Home', p: 53, what: 'The list of scenes. Keep it open when a show depends on scenes.', k: 'save load recall', L: [
      [['Go', 'Choose a scene', 'Load it'], ['Skip', 'Choose a scene', 'Skip it with Prev and Next'], ['Undo', 'Scroll back through changes', 'Undo'], ['Save', 'Choose a slot', 'Save. This overwrites the slot'], null, ['Safe', 'Choose a part, such as routing or preamp gain', 'Keep it from changing']] ] },
    { id: 'midi', n: 'MIDI', p: 53, what: 'Links scenes to MIDI messages. Program changes 1 to 100 can recall scenes, if you allow it on the Setup Remote tab.', L: [
      [['Scene', 'Choose a scene', ''], ['Safe', '', 'Ignore incoming MIDI'], ['Event', 'Off, program change, control change or note', ''], ['Channel', 'MIDI channel', ''], ['Number', 'Number to send', ''], ['Velocity', 'Velocity, if used', '']] ] },
    { id: 'param', n: 'Parameter safe', p: 54, what: 'Keeps chosen settings, such as microphone gain, from changing with a scene.', L: [
      ['Inputs', 'Input sends', 'Mix buses', 'Console'].map(c => [c, 'Move through the checkboxes', 'Protect it']).concat([null, null]) ] },
    { id: 'chan', n: 'Channel safe', p: 54, what: 'Keeps chosen channels from changing with a scene.', L: [
      ['Ch 1-16', 'Ch 17-32', 'Aux and FX', 'Mix 1-16', 'Main, groups', 'FX slots'].map(c => [c, 'Move through the checkboxes', 'Protect it']) ] },
  ] },
  { id: 'mutegrp', n: 'Mute group', key: 'MUTE GRP', p: 55, tabs: [
    { id: 'groups', n: 'Mute groups', p: 55, what: 'Covers only the bottom of the display. Press an encoder to mute or unmute a group. Channels are put in a group with an iPad or computer.', L: [
      X6(i => ['Group ' + i, '', 'Mute or unmute group ' + i]) ] },
  ] },
  { id: 'utility', n: 'Utility', key: 'UTILITY', p: 55, tabs: [
    { id: 'utility', n: 'Utility', p: 55, what: 'Adds functions to the screen you are on. It opens the matching library for channels, effects and routing, the folder list for USB, and copy, paste, load and save for scenes.', L: [] },
  ] },
  { id: 'usb', n: 'USB recorder', view: 'USB', p: 56, tabs: [
    { id: 'home', n: 'Home', p: 56, what: 'Records to and plays from the USB drive.', L: [
      [['Stop', '', 'Stop'], ['Play', '', 'Play'], ['Rewind', '', 'Rewind'], ['Forward', '', 'Fast forward'], ['Record', '', 'Record to the drive'], ['Track', 'Choose a file', 'Play it']] ] },
    { id: 'config', n: 'Config', p: [56, 57], what: 'Chooses what is recorded and where it is saved.', L: [
      [['Folder', '', 'Choose the folder'], ['Trim', 'Input level', 'Left or right input'], ['Category', 'Main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', ''], ['Tap', 'Before or after EQ, or before or after the fader', ''], ['Folder play', '', 'Play one file or the whole folder']] ] },
  ] },
];
