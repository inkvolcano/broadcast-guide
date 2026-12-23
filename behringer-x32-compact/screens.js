/* X32 COMPACT and X32 PRODUCER main display: every screen, tab and encoder, each from its own user manual, chapter 7.
   slot = [short label, what turning does, what pressing does]. SCREENS is the list of the model on show. */
const XMAN = {
  compact: 'https://cdn-media.empowertribe.com/13241f187345464c84d59367d5ea4e54/8849797021726.pdf',
  producer: 'https://cdn-media.empowertribe.com/2cfef5bd1a124d4a876562b55dc81806/8849385750558.pdf',
};
const XSCREENS = { compact: [
  { id: 'home', n: 'Home', key: 'HOME', p: 43, tabs: [
    { id: 'home', n: 'Home', p: 43, what: 'Overview of the selected channel and its signal path.', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Gate', 'Gate threshold', 'Gate on or off'], ['Insert', 'Insert before or after the fader', 'Insert on or off'], ['EQ', 'Dynamics before or after the EQ', 'EQ on or off'], ['Comp', 'Compressor threshold', 'Compressor on or off'], ['Pan', 'Pan in the main mix', 'Assign to the main mix']],
      [['Channel', 'Choose the channel', '48 V on or off'], ['Phase', '', 'Reverse the phase'], ['DCA', 'Choose a DCA group', 'Assign to that DCA group'], ['Mute group', 'Choose a mute group', 'Assign to that mute group'], ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
    { id: 'config', n: 'Config', p: 43, what: 'Source, low cut, delay and insert point of the channel.', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Source', 'Scroll through the sources', 'Use the highlighted source'], ['Delay', 'Delay time. This is not an echo effect', 'Delay on or off'], ['Insert position', 'Insert before or after EQ and compressor', 'Insert on or off'], ['Insert', 'Scroll through the insert choices', 'Use the highlighted choice']] ] },
    { id: 'gate', n: 'Gate', view: 'Gate', p: 44, what: 'All settings of the noise gate.', L: [
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Mode', 'Gate, ducker or one of three expanders', ''], ['Attack', 'Attack time', ''], ['Hold', 'Hold time', ''], ['Release', 'Release time', ''], ['Range', 'How much the signal is reduced', '']],
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Mode', 'Gate, ducker or one of three expanders', ''], null, ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the gate', 'Use the chosen source']] ] },
    { id: 'dyn', n: 'Dyn', view: 'Dynamics', p: 44, what: 'All settings of the compressor and expander.', L: [
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Attack', 'Attack time', 'Peak or RMS detection'], ['Hold', 'Hold time', 'Linear or logarithmic'], ['Release', 'Release time', 'Auto on or off'], ['Gain', 'Makeup gain', '']],
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Mix', 'Blend with the uncompressed sound', ''], ['Knee', 'Five steps, from hard to soft', 'Compressor before or after the EQ'], ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the compressor', 'Use the chosen source']] ] },
    { id: 'eq', n: 'EQ', view: 'EQ', p: 45, what: 'The EQ curve and its bands. The Layer keys also change the band.', L: [
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Frequency', 'Frequency of the band', 'Analyzer as bars or spectrograph'], ['Gain', 'Boost or cut', 'Analyzer before or after the EQ'], ['Q', 'Width, for PEQ and VEQ only', 'Reset this band'], ['Mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut', 'Reset all bands'], ['Band', 'Choose the band', 'EQ on or off']] ] },
    { id: 'sends', n: 'Sends', view: 'Bus Mixes', p: 46, what: 'Levels from this channel to the sixteen mix buses.', L: [
      [['Send 1 of 4', 'Send level', 'Mute this send'], ['Send 2 of 4', 'Send level', 'Mute this send'], ['Send 3 of 4', 'Send level', 'Mute this send'], ['Send 4 of 4', 'Send level', 'Mute this send'], null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']],
      [['Tap 1 and 2', 'Pre-EQ, post-EQ, pre-fader, post-fader or sub-group', ''], null, ['Tap 3 and 4', 'Same choices for the other two sends', ''], null, null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']] ] },
    { id: 'main', n: 'Main', view: 'Main Bus', p: 46, what: 'How the channel goes to the main outputs.', L: [
      [['Pan', 'Pan in the main mix', 'Assign to the main mix'], ['Mono', 'Level to the mono (center) bus', 'Assign to the mono bus'], null, null, ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
  ] },
  { id: 'meters', n: 'Meters', key: 'METERS', p: 47, tabs: [
    { id: 'channel', n: 'Channel', p: 47, what: 'Levels and fader positions of the 32 input channels, with gate and gain reduction meters.', L: [] },
    { id: 'mixbus', n: 'Mix bus', p: 47, what: 'Levels, faders and gain reduction of the 16 buses, 6 matrices, main and mono.', L: [] },
    { id: 'auxfx', n: 'Aux/FX', p: 47, what: 'Levels of aux sends, aux returns and effects returns.', L: [] },
    { id: 'inout', n: 'In/Out', p: 47, what: 'Levels of all inputs and outputs, including monitor and Ultranet.', L: [] },
    { id: 'rta', n: 'RTA', p: 47, what: 'Real time analyzer. Helps you find problem or feedback frequencies.', L: [
      [['Options', 'Move through six checkboxes', 'Tick the box'], ['View', '', 'Bars or spectrograph'], null, ['Gain', 'Manual gain, with Auto Gain off', 'Auto Gain on or off'], ['Overlay', 'How visible the analyzer is on the EQ screens', 'Source before or after the EQ'], ['Source', 'Choose what to analyze', '']] ] },
  ] },
  { id: 'routing', n: 'Routing', key: 'ROUTING', p: 48, tabs: [
    { id: 'home', n: 'Home', p: 48, what: 'Chooses which sockets feed the input channels, in blocks of eight.', L: [
      [['Channels 1-8', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Channels 9-16', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Channels 17-24', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Channels 25-32', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Aux in 1-4', 'Aux, Local, AES50-A, AES50-B or Card 1-4', 'Connect the chosen block'], null] ] },
    { id: 'analog', n: 'Analog out', p: 49, what: 'Chooses what the XLR outputs carry. Outputs marked * are virtual: they have no socket, but you can send them on through AES50 or the USB card (page 9).', L: [
      [['Output', 'Choose the output', ''], null, ['Category', 'Off, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], ['Delay', 'Delay in feet, meters and milliseconds', 'Delay on or off']] ] },
    { id: 'aux', n: 'Aux out', p: 50, what: 'Chooses what the six aux outputs and the AES/EBU output carry.', L: [
      [['Output', 'Aux out 1 to 6, or AES/EBU left or right', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], null] ] },
    { id: 'p16', n: 'P16 out', p: 51, what: 'Chooses the 16 signals on the Ultranet port, for personal monitoring.', L: [
      [['Channel', 'Choose P16 channel 1 to 16', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], ['iQ', '', 'Open the iQ speaker setup']] ] },
    { id: 'card', n: 'Card out', p: 52, what: 'Chooses what goes to the 32 outputs of the USB card.', L: [
      [['Card 1-8', 'Choose a block of 8 signals', 'Assign it'], ['Card 9-16', 'Choose a block of 8 signals', 'Assign it'], ['Card 17-24', 'Choose a block of 8 signals', 'Assign it'], ['Card 25-32', 'Choose a block of 8 signals', 'Assign it'], null, null] ] },
    { id: 'aes50a', n: 'AES50-A', p: 52, what: 'Chooses what goes out on AES50 port A, in six blocks of eight channels.', L: [
      [['1-8', 'Choose a block of 8 signals', 'Connect it'], ['9-16', 'Choose a block of 8 signals', 'Connect it'], ['17-24', 'Choose a block of 8 signals', 'Connect it'], ['25-32', 'Choose a block of 8 signals', 'Connect it'], ['33-40', 'Choose a block of 8 signals', 'Connect it'], ['41-48', 'Choose a block of 8 signals', 'Connect it']] ] },
    { id: 'aes50b', n: 'AES50-B', p: 52, what: 'Works the same as AES50-A, for port B.', L: [] },
    { id: 'xlr', n: 'XLR out', p: 52, what: 'Reassigns the XLR outputs in blocks of four. Turn an encoder to choose a source and press it to confirm.', L: [] },
  ] },
  { id: 'setup', n: 'Setup', key: 'SETUP', p: 53, tabs: [
    { id: 'global', n: 'Global', p: 53, what: 'System controls, sample rate, clock, date and brightness.', L: [
      [['System', 'Shutdown, reboot or update firmware', 'Do it'], ['Sample rate', 'Sample rate and synchronization', 'Confirm'], null, ['Initialize', 'Choose what to initialize', 'Initialize it'], ['Time and date', 'Change the value', 'Go to the next value'], ['Brightness', 'LCD or LED brightness', 'Switch between LCD and LED']] ] },
    { id: 'config', n: 'Config', p: [53, 54], what: 'Factory reset, sample rate, clock, date and bus layout.', k: 'reset factory initialize sync', L: [
      [['Initialize', 'Console, show data or libraries', 'Initialize it'], ['Sample rate', '48 or 44.1 kHz', 'Use it'], ['Clock', 'Internal, AES50-A, AES50-B or X-USB card', ''], ['Date and time', 'Change the value', 'Go to the next value'], ['Buses', 'Choose a ready-made bus layout', 'Use it'], null] ] },
    { id: 'remote', n: 'Remote', p: 54, what: 'Makes the console a controller for recording software.', L: [
      [['Remote', '', 'Switch on the REMOTE button'], ['Protocol', 'Mackie Control or HUI', 'Use it'], null, null, ['Port', 'MIDI sockets or the X-USB card', 'Confirm'], ['MIDI', 'Choose a MIDI option', 'Option on or off']] ] },
    { id: 'network', n: 'Network', p: 54, what: 'The network address of the console.', L: [
      [['Field', 'IP address, subnet mask or gateway', ''], ['Number 1', 'First number', ''], ['Number 2', 'Second number', ''], ['Number 3', 'Third number', ''], ['Number 4', 'Fourth number', ''], ['Save', '', 'Use these settings']] ] },
    { id: 'scribble', n: 'Scribble strip', p: 56, what: 'Name, color and icon on the small channel displays.', L: [
      [['Channel', 'Choose the channel, bus, matrix or DCA', ''], ['Color', 'Choose the color', ''], ['Icon', 'Choose the icon', ''], ['Preset name', 'Choose a ready-made name', 'Use it'], ['Name', '', 'Type your own name'], null] ] },
    { id: 'preamps', n: 'Preamps', p: 56, what: 'Gain and phantom power for the local and AES50 inputs. The Layer keys choose the top or bottom row.', L: [
      [['Block', 'Choose a block of 8 inputs', ''], ['Top row 1', 'Gain', '48 V on or off'], ['Top row 2', 'Gain', '48 V on or off'], ['Top row 3', 'Gain', '48 V on or off'], ['Top row 4', 'Gain', '48 V on or off'], ['Options', 'Lock Stagebox, HA Gain Split, HA Remote', 'Tick the box']],
      [['Block', 'Choose a block of 8 inputs', ''], ['Bottom row 1', 'Gain', '48 V on or off'], ['Bottom row 2', 'Gain', '48 V on or off'], ['Bottom row 3', 'Gain', '48 V on or off'], ['Bottom row 4', 'Gain', '48 V on or off'], ['Options', 'Lock Stagebox, HA Gain Split, HA Remote', 'Tick the box']] ] },
    { id: 'card', n: 'Card', p: 56, what: 'Settings of the X-USB card. Without a card you cannot open this tab.', L: [
      [null, ['Channels', '32/32, 16/16, 32/8, 8/32, 8/8 or 2/2 in and out', 'Confirm'], null, null, null, null] ] },
  ] },
  { id: 'library', n: 'Library', key: 'LIBRARY', p: 57, tabs: [
    { id: 'channel', n: 'Channel', p: 57, what: 'Saves and loads channel settings. Encoders 5 and 6 import and export presets on a USB drive.', L: [
      [['Recall', 'Preamp, config, gate, compressor, EQ or sends', 'Include it or not'], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['USB', '', 'Import or export'], ['USB', '', 'Import or export']] ] },
    { id: 'effects', n: 'Effects', p: 57, what: 'Saves and loads effects settings. Encoder 1 chooses the slot. The rest works as on the Channel tab.', L: [] },
    { id: 'routing', n: 'Routing', p: 57, what: 'Saves and loads routing, for example for a weekly event.', L: [
      [['Recall', 'Inputs, analog, aux, P16, card, AES50 or XLR out', 'Include it or not']] ] },
  ] },
  { id: 'effects', n: 'Effects', key: 'EFFECTS', p: 58, tabs: [
    { id: 'home', n: 'Home', p: 58, what: 'Shows the eight effects slots, with their inputs and outputs. There are 60 effects to choose from.', L: [
      [['Input left', 'Insert or mix bus 1 to 16', 'Use it'], ['Input right', 'Insert or mix bus 1 to 16', 'Use it'], null, ['Mute', '', 'Mute one side'], ['Effect', 'Choose an effect', 'Mute, or use the effect. The manual gives both'], ['Slot', 'Choose slot 1 to 8', 'Edit this slot']] ] },
    { id: 'fx', n: 'FX 1-8', p: [58, 18], what: 'Each slot has its own tab. The encoders change what the screen shows, and depend on the effect. The effects are described from page 18.', L: [] },
  ] },
  { id: 'mutegrp', n: 'Mute group', key: 'MUTE GRP', p: 59, tabs: [
    { id: 'groups', n: 'Mute groups', p: 59, what: 'Covers only the bottom of the display. Press an encoder to mute or unmute a group.', L: [
      [['Group 1', '', 'Mute or unmute group 1'], ['Group 2', '', 'Mute or unmute group 2'], ['Group 3', '', 'Mute or unmute group 3'], ['Group 4', '', 'Mute or unmute group 4'], ['Group 5', '', 'Mute or unmute group 5'], ['Group 6', '', 'Mute or unmute group 6']] ] },
  ] },
  { id: 'utility', n: 'Utility', key: 'UTILITY', p: 59, tabs: [
    { id: 'utility', n: 'Utility', p: 59, what: 'Adds functions to the screen you are on. It opens the matching library for channels, effects and routing, the folder list for USB, and copy, paste, load and save for scenes.', L: [] },
  ] },
  { id: 'monitor', n: 'Monitor and talkback', view: 'Monitor or Talkback', p: 60, tabs: [
    { id: 'monitor', n: 'Monitor', p: 60, what: 'Solo options, dim, delay and what you hear in the monitors.', L: [
      [['Gain', 'Level of the monitor signal', ''], ['Solo options', 'Exclusive, solo follows select, and others', 'Switch it on or off'], ['Delay', 'Delay of the monitor signal', 'Delay on or off'], ['Dim', 'Amount, from -40 to 0 dB', 'Dim on or off'], ['Trim', 'Source trim, -20 to +20 dB', 'Mono or stereo'], ['Source', 'Main, PFL, AFL or aux returns', 'Use it']] ] },
    { id: 'talk-a', n: 'Talkback A', p: 61, what: 'Where your voice goes when you press Talk A.', L: [
      [['Talk', '', 'Talkback on or off'], ['Microphone', '', 'Internal or external'], ['Gain', 'Talkback gain', 'Auto-dim on or off'], ['Destination', 'Mix bus 1-16, main or center', 'Use it. You can pick several'], ['Latch', '', 'Stay on, or only while held'], ['Lamp', 'Lamp brightness', 'Lamp on or off']] ] },
    { id: 'talk-b', n: 'Talkback B', p: 61, what: 'Works the same as Talkback A.', L: [] },
    { id: 'osc', n: 'Oscillator', p: 61, what: 'Test tones for checking a sound system.', L: [
      [['Level', 'Tone level', 'Oscillator on or off'], ['Frequency 1', 'First frequency', ''], ['Frequency 2', 'Second frequency', 'Switch between the two'], ['Type', 'Sine, pink noise or white noise', 'Use it'], null, ['Destination', 'Mix buses, main, center or matrices', 'Use it']] ] },
  ] },
  { id: 'usb', n: 'USB recorder', view: 'USB', p: 62, tabs: [
    { id: 'home', n: 'Home', p: 62, what: 'Records to and plays from the USB drive.', L: [
      [['Stop', '', 'Stop'], ['Play', '', 'Play'], ['Rewind', '', 'Rewind'], ['Forward', '', 'Fast forward'], ['Record', '', 'Record to the drive'], ['Track', 'Choose a file', 'Play it']] ] },
    { id: 'config', n: 'Config', p: 62, what: 'Chooses what is recorded and where it is saved.', L: [
      [['Folder', '', 'Choose the folder'], ['Trim', 'Input level', 'Left or right input'], ['Category', 'Main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', ''], ['Tap', 'Before or after EQ, or before or after the fader', ''], ['Folder play', '', 'Play one file or the whole folder']] ] },
  ] },
  { id: 'assign', n: 'Assign', view: 'Assign', p: 63, tabs: [
    { id: 'home', n: 'Home', p: 63, what: 'Shows all three sets of eight controls. The up and down keys choose the set.', L: [
      [['Set', '', 'Next set'], ['Control', 'Adjust the assigned setting', ''], ['Control', 'Adjust the assigned setting', ''], ['Control', 'Adjust the assigned setting', ''], ['Control', 'Adjust the assigned setting', ''], ['Edit', '', 'Edit this set']] ] },
    { id: 'set-a', n: 'Set A', p: 64, what: 'Gives each of the eight buttons its function. Sets B and C work the same.', k: 'custom user button', L: [
      [['Color', 'Color of the set', 'Swap text and background'], ['Control', 'Choose control 1 to 8', ''], ['Category', 'Not assigned, jump to page, mute channel, inserts, effect button, MIDI or remote', 'Use it'], ['Function', 'Choose the exact function', 'Use it'], ['More', 'Choose extra options', ''], null] ] },
    { id: 'set-b', n: 'Set B', p: 64, what: 'Works the same as Set A.', L: [] },
    { id: 'set-c', n: 'Set C', p: 64, what: 'Works the same as Set A.', L: [] },
  ] },
  { id: 'scenes', n: 'Scenes', view: 'Scenes', p: 65, tabs: [
    { id: 'home', n: 'Home', p: 65, what: 'The list of scenes. Keep it open when a show depends on scenes.', L: [
      [['Go', 'Choose a scene', 'Load it'], ['Skip', 'Choose a scene', 'Skip it with Prev and Next'], ['Cue', 'Add a cue', 'Name the cue'], ['Scene', 'Scroll the scenes', 'Select it'], ['Snippet', 'Scroll the snippets', 'Select it'], ['Undo', '', 'Undo']] ] },
    { id: 'scenes', n: 'Scenes', p: 65, what: 'Saves, edits and loads scenes. The console holds 100 (page 67).', L: [
      [['Load', 'Choose a scene', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Edit', 'Choose a scene', 'Edit it'], ['Import', '', 'Load from USB'], ['Export', '', 'Save to USB'], ['Safes', 'Scroll the list', 'Leave this out']] ] },
    { id: 'snippets', n: 'Snippets', p: 65, what: 'Saves only the parts you choose.', L: [
      [['Load', 'Choose a snippet', 'Load it'], ['Save', 'Choose a slot', 'Save'], ['Include', 'Scroll what to save', 'Tick the box'], ['Include', 'Scroll what to save', 'Tick the box'], ['Include', 'Scroll what to save', 'Tick the box'], ['Include', 'Scroll what to save', 'Tick the box']] ] },
    { id: 'param', n: 'Parameter safe', p: 66, what: 'Keeps chosen settings, such as microphone gain, from changing with a scene.', L: [
      [['Settings', 'Move through the checkboxes', 'Protect it'], ['Settings', 'Move through the checkboxes', 'Protect it'], ['Settings', 'Move through the checkboxes', 'Protect it'], ['Settings', 'Move through the checkboxes', 'Protect it'], null, null] ] },
    { id: 'chan', n: 'Channel safe', p: 66, what: 'Keeps chosen channels from changing with a scene.', L: [] },
    { id: 'midi', n: 'MIDI', p: 66, what: 'Links scenes to MIDI messages. Program changes 1 to 100 can recall scenes, if you allow it on the Setup Remote tab.', L: [
      [['Cue', 'Scroll the cue list', '']] ] },
  ] },
], producer: [
  { id: 'home', n: 'Home', key: 'HOME', p: 41, tabs: [
    { id: 'home', n: 'Home', p: 41, what: 'Overview of the selected channel and its signal path.', k: 'gain phantom louder quieter', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Gate', 'Gate threshold', 'Gate on or off'], ['Insert', 'Insert before or after the fader', 'Insert on or off'], ['EQ', 'Dynamics before or after the EQ', 'EQ on or off'], ['Comp', 'Compressor threshold', 'Compressor on or off'], ['Pan', 'Pan in the main mix', 'Assign to the main mix']],
      [['Channel', 'Choose the channel', '48 V on or off'], ['Phase', '', 'Reverse the phase'], ['DCA', 'Choose a DCA group', 'Assign to that DCA group'], ['Mute group', 'Choose a mute group', 'Assign to that mute group'], ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
    { id: 'config', n: 'Config', p: 41, what: 'Source, low cut, delay and insert point of the channel.', L: [
      [['Gain', 'Input gain', 'Link with the next channel'], ['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Source', 'Scroll through the sources', 'Use the highlighted source'], ['Delay', 'Delay time. This is not an echo effect', 'Delay on or off'], ['Insert position', 'Insert before or after EQ and compressor', 'Insert on or off'], ['Insert', 'Scroll through the insert choices', 'Use the highlighted choice']] ] },
    { id: 'gate', n: 'Gate', p: 42, what: 'All settings of the noise gate.', view: 'Gate', L: [
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Ducker', 'Range of the ducking effect', 'Ducker on or off'], ['Attack', 'Attack time', ''], ['Hold', 'Hold time', ''], ['Release', 'Release time', ''], null],
      [['Threshold', 'Gate threshold', 'Gate on or off'], ['Ducker', 'Range of the ducking effect', 'Ducker on or off'], null, ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the gate', 'Use the chosen source']] ] },
    { id: 'dyn', n: 'Dyn', p: [42, 43], what: 'All settings of the compressor and expander.', view: 'Dynamics', L: [
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Attack', 'Attack time', 'Peak or RMS detection'], ['Hold', 'Hold time', 'Linear or logarithmic'], ['Release', 'Release time', ''], ['Gain', 'Makeup gain', '']],
      [['Threshold', 'Compressor threshold', 'Compressor on or off'], ['Ratio', 'Compression ratio', 'Compressor or expander'], ['Knee', 'Five steps, from hard to soft', 'Compressor before or after the EQ'], ['Key filter', 'Filter frequency', 'Key filter on or off'], ['Filter slope', 'How steep the filter is', 'Listen to the key source on the solo bus'], ['Key source', 'Choose what triggers the compressor', 'Use the chosen source']] ] },
    { id: 'eq', n: 'EQ', p: 43, what: 'The EQ curve and its bands. Inputs have four bands and buses have six. The Layer keys switch the encoders between gain, frequency, width (Q) and mode.', view: 'Equalizer', L: [
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low gain', 'Boost or cut', ''], ['Low-mid gain', 'Boost or cut', ''], ['High-mid gain', 'Boost or cut', ''], ['High gain', 'Boost or cut', ''], ['EQ', '', 'EQ on or off']],
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low freq.', 'Frequency', ''], ['Low-mid freq.', 'Frequency', ''], ['High-mid freq.', 'Frequency', ''], ['High freq.', 'Frequency', ''], ['EQ', '', 'EQ on or off']],
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low Q', 'Width', ''], ['Low-mid Q', 'Width', ''], ['High-mid Q', 'Width', ''], ['High Q', 'Width', ''], ['EQ', '', 'EQ on or off']],
      [['Low cut', 'Low cut frequency', 'Low cut on or off'], ['Low mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut', ''], ['Low-mid mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut', ''], ['High-mid mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut', ''], ['High mode', 'Low cut, low shelf, PEQ, VEQ, high shelf or high cut', ''], ['EQ', '', 'EQ on or off']] ] },
    { id: 'sends', n: 'Sends', p: 44, what: 'Levels from this channel to the sixteen mix buses.', k: 'monitor mix musician', view: 'Bus Send', L: [
      [['Send 1 of 4', 'Send level', 'Mute this send'], ['Send 2 of 4', 'Send level', 'Mute this send'], ['Send 3 of 4', 'Send level', 'Mute this send'], ['Send 4 of 4', 'Send level', 'Mute this send'], null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']],
      [['Tap 1 and 2', 'Pre-EQ, post-EQ, pre-fader, post-fader or sub-group', ''], null, ['Tap 3 and 4', 'Same choices for the other two sends', ''], null, null, ['Which four', 'Move two sends at a time', 'Move four sends at a time']] ] },
    { id: 'main', n: 'Main', p: 44, what: 'How the channel goes to the main outputs.', view: 'Main Bus', L: [
      [['Pan', 'Pan in the main mix', 'Assign to the main mix'], ['Mono', 'Level to the mono (center) bus', 'Assign to the mono bus'], null, null, ['Solo', '', 'Solo on or off'], ['Fader', 'Fader level', 'Mute on or off']] ] },
  ] },
  { id: 'meters', n: 'Meters', key: 'METERS', p: 45, tabs: [
    { id: 'channel', n: 'Channel', p: 45, what: 'Levels and fader positions of the 32 input channels. Shows gate and gain reduction for 16 channels.', L: [] },
    { id: 'mixbus', n: 'Mix bus', p: 45, what: 'Levels, faders and gain reduction of the 16 buses, 6 matrices, main and mono.', L: [] },
    { id: 'auxfx', n: 'Aux/FX', p: 45, what: 'Levels of aux sends, aux returns and effects returns.', L: [] },
    { id: 'inout', n: 'In/Out', p: 45, what: 'Levels of all inputs and outputs, including monitor and Ultranet.', L: [] },
  ] },
  { id: 'routing', n: 'Routing', key: 'ROUTING', p: 46, tabs: [
    { id: 'home', n: 'Home', p: 46, what: 'Chooses which sockets feed the input channels, in blocks of eight.', L: [
      [['Channels 1-8', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Channels 9-16', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Channels 17-24', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Channels 25-32', 'Local, AES50-A, AES50-B or Card, in blocks of 8', 'Connect the chosen block'], ['Aux in 1-4', 'Aux, Local, AES50-A, AES50-B or Card 1-4', 'Connect the chosen block'], null] ] },
    { id: 'analog', n: 'Analog out', p: 47, what: 'Chooses what each of the 8 XLR outputs carries.', L: [
      [['Output', 'Choose the output', ''], null, ['Category', 'Off, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], ['Delay', 'Delay in feet, meters and milliseconds', 'Delay on or off']] ] },
    { id: 'aux', n: 'Aux out', p: 48, what: 'Chooses what the six aux outputs carry. The list also has AES/EBU left and right.', L: [
      [['Output', 'Aux out 1 to 6, or AES/EBU left or right', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], null] ] },
    { id: 'p16', n: 'P16 out', p: 49, what: 'Chooses the 16 signals on the Ultranet port, for personal monitoring.', L: [
      [['Channel', 'Choose P16 channel 1 to 16', ''], null, ['Category', 'Insert, main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', 'Assign it'], ['Tap', 'Input, pre-EQ, pre-fader or post-fader', 'Assign it'], null] ] },
    { id: 'card', n: 'Card out', p: 49, what: 'Chooses what goes to the 32 outputs of the USB card.', L: [
      [['Card 1-8', 'Choose a block of 8 signals', 'Assign it'], ['Card 9-16', 'Choose a block of 8 signals', 'Assign it'], ['Card 17-24', 'Choose a block of 8 signals', 'Assign it'], ['Card 25-32', 'Choose a block of 8 signals', 'Assign it'], null, null] ] },
    { id: 'aes50a', n: 'AES50-A', p: 50, what: 'Chooses what goes out on AES50 port A, in six blocks of eight channels.', L: [
      [['1-8', 'Choose a block of 8 signals', 'Connect it'], ['9-16', 'Choose a block of 8 signals', 'Connect it'], ['17-24', 'Choose a block of 8 signals', 'Connect it'], ['25-32', 'Choose a block of 8 signals', 'Connect it'], ['33-40', 'Choose a block of 8 signals', 'Connect it'], ['41-48', 'Choose a block of 8 signals', 'Connect it']] ] },
    { id: 'aes50b', n: 'AES50-B', p: 50, what: 'Works the same as AES50-A, for port B.', L: [
      [['1-8', 'Choose a block of 8 signals', 'Connect it'], ['9-16', 'Choose a block of 8 signals', 'Connect it'], ['17-24', 'Choose a block of 8 signals', 'Connect it'], ['25-32', 'Choose a block of 8 signals', 'Connect it'], ['33-40', 'Choose a block of 8 signals', 'Connect it'], ['41-48', 'Choose a block of 8 signals', 'Connect it']] ] },
  ] },
  { id: 'library', n: 'Library', key: 'LIBRARY', p: 51, tabs: [
    { id: 'channel', n: 'Channel', p: 51, what: 'Saves and loads channel settings.', L: [
      [['Recall', 'Preamp, config, gate, compressor, EQ or sends', 'Include it or not'], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['Import', '', 'Import from USB'], ['Export', '', 'Export to USB']] ] },
    { id: 'effects', n: 'Effects', p: 51, what: 'Saves and loads effects settings. Encoder 1 chooses the slot. The rest works as on the Channel tab.', L: [
      [['Slot', 'Choose effects slot 1 to 8', ''], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['Import', '', 'Import from USB'], ['Export', '', 'Export to USB']] ] },
    { id: 'routing', n: 'Routing', p: 51, what: 'Saves and loads routing, for example for a weekly event.', L: [
      [['Recall', 'Inputs, analog, aux, P16, card or AES50 out', 'Include it or not'], ['Load', 'Choose a preset', 'Load it'], ['Save', 'Choose a slot', 'Name and save'], ['Delete', '', 'Delete the preset'], ['Import', '', 'Import from USB'], ['Export', '', 'Export to USB']] ] },
  ] },
  { id: 'effects', n: 'Effects', key: 'EFFECTS', p: 52, tabs: [
    { id: 'home', n: 'Home', p: 52, what: 'Shows the eight effects slots, with their inputs and outputs. There are 39 effects to choose from.', k: 'reverb delay chorus', L: [
      [['Input left', 'Insert or mix bus 1 to 16', 'Use it'], ['Input right', 'Choose the input for the right side', 'Use it'], null, null, ['Effect', 'Choose an effect', 'Put it in the slot'], ['Slot', 'Choose slot 1 to 8', 'Edit this slot']] ] },
    { id: 'fx', n: 'FX 1-8', p: [52, 18], what: 'Each slot has its own tab. The encoders change what the screen shows, and depend on the effect. The effects are described from page 18.', L: [
      [['Setting 1', 'Depends on the effect', ''], ['Setting 2', 'Depends on the effect', ''], ['Setting 3', 'Depends on the effect', ''], ['Setting 4', 'Depends on the effect', ''], ['Setting 5', 'Depends on the effect', ''], ['Setting 6', 'Depends on the effect', 'Back to Home']] ] },
  ] },
  { id: 'setup', n: 'Setup', key: 'SETUP', p: 53, tabs: [
    { id: 'global', n: 'Global', p: 53, what: 'Preferences, panning mode, brightness, safe shutdown and lock.', k: 'lock shut down turn off dim', L: [
      [['Preferences', 'Choose a setting, such as pop-up messages', 'Setting on or off'], ['Link', 'Choose a link setting', 'Setting on or off'], ['Panning', 'LR + Mono, or LCR', ''], ['LEDs', 'Brightness of the lights', ''], ['Screen', 'Brightness of the main display', 'Safe shutdown'], ['Lock', 'Brightness of the channel displays', 'Lock the console']] ] },
    { id: 'config', n: 'Config', p: 54, what: 'Factory reset, sample rate, clock, date and bus layout.', k: 'reset factory initialize sync', L: [
      [['Initialize', 'Console, show data or libraries', 'Initialize it'], ['Sample rate', '48 or 44.1 kHz', 'Use it'], ['Clock', 'Internal, AES50-A, AES50-B or X-USB card', ''], ['Date and time', 'Change the value', 'Go to the next value'], ['Buses', 'Choose a ready-made bus layout', 'Use it'], null] ] },
    { id: 'remote', n: 'Remote', p: 55, what: 'Makes the mixer a controller for recording software.', L: [
      [['Remote', '', 'Remote control on or off'], ['Protocol', 'Mackie Control or HUI', 'Use it'], null, null, ['Port', 'MIDI sockets or the X-USB card', 'Confirm'], ['MIDI', 'Choose a MIDI option', 'Option on or off']] ] },
    { id: 'network', n: 'Network', p: 55, what: 'The network address of the mixer.', k: 'ip wifi ipad tablet', L: [
      [['Field', 'IP address, subnet mask or gateway', ''], ['Number 1', 'First number', ''], ['Number 2', 'Second number', ''], ['Number 3', 'Third number', ''], ['Number 4', 'Fourth number', ''], ['Save', '', 'Use these settings']] ] },
    { id: 'scribble', n: 'Scribble strip', p: 57, what: 'Name, color and icon of a channel.', k: 'rename', L: [
      [['Channel', 'Choose the channel, bus, matrix or DCA', ''], ['Color', 'Choose the color', ''], ['Icon', 'Choose the icon', ''], ['Preset name', 'Choose a ready-made name', 'Use it'], ['Name', '', 'Type your own name'], null] ] },
    { id: 'preamps', n: 'Preamps', p: 57, what: 'Gain and phantom power for the local and AES50 inputs. The Layer keys choose the top or bottom row.', L: [
      [['Block', 'Choose a block of 8 inputs', ''], ['Top row 1', 'Gain', '48 V on or off'], ['Top row 2', 'Gain', '48 V on or off'], ['Top row 3', 'Gain', '48 V on or off'], ['Top row 4', 'Gain', '48 V on or off'], null],
      [['Block', 'Choose a block of 8 inputs', ''], ['Bottom row 1', 'Gain', '48 V on or off'], ['Bottom row 2', 'Gain', '48 V on or off'], ['Bottom row 3', 'Gain', '48 V on or off'], ['Bottom row 4', 'Gain', '48 V on or off'], null] ] },
    { id: 'card', n: 'Card', p: 57, what: 'Settings of the X-USB card. Without a card you cannot open this tab.', L: [
      [null, ['Channels', '32/32, 16/16, 32/8, 8/32, 8/8 or 2/2 in and out', 'Confirm'], null, null, null, null] ] },
  ] },
  { id: 'monitor', n: 'Monitor and talkback', key: 'MONITOR', p: 58, view: 'Monitor', tabs: [
    { id: 'monitor', n: 'Monitor', p: 58, what: 'Solo options, dim, delay and what you hear in the monitors.', k: 'headphones', L: [
      [['Gain', 'Level of the monitor signal', ''], ['Solo options', 'Exclusive, solo follows select, and others', 'Switch it on or off'], ['Delay', 'Delay of the monitor signal', 'Delay on or off'], ['Dim', 'Amount, from -40 to 0 dB', 'Dim on or off'], ['Trim', 'Source trim, -20 to +20 dB', 'Mono or stereo'], ['Source', 'Off, LR, LR + C/M, PFL, AFL or aux returns', 'Use it']] ] },
    { id: 'talk-a', n: 'Talkback A', p: 59, what: 'Where your voice goes when you press Talk A.', L: [
      [['Talk', '', 'Talkback on or off'], ['Microphone', '', 'Internal or external'], ['Gain', 'Talkback gain', 'Auto-dim on or off'], ['Destination', 'Mix bus 1-16, main or center', 'Use it. You can pick several'], ['Latch', '', 'Stay on, or only while held'], ['Lamp', 'Lamp brightness', 'Lamp on or off']] ] },
    { id: 'talk-b', n: 'Talkback B', p: 59, what: 'Works the same as Talkback A.', L: [
      [['Talk', '', 'Talkback on or off'], ['Microphone', '', 'Internal or external'], ['Gain', 'Talkback gain', 'Auto-dim on or off'], ['Destination', 'Mix bus 1-16, main or center', 'Use it. You can pick several'], ['Latch', '', 'Stay on, or only while held'], ['Lamp', 'Lamp brightness', 'Lamp on or off']] ] },
    { id: 'osc', n: 'Oscillator', p: 59, what: 'Test tones for checking a sound system.', L: [
      [['Level', 'Tone level', 'Oscillator on or off'], ['Frequency 1', 'First frequency', ''], ['Frequency 2', 'Second frequency', 'Switch between the two'], ['Type', 'Sine, pink noise or white noise', 'Use it'], null, ['Destination', 'Mix buses, main, center or matrices', 'Use it']] ] },
  ] },
  { id: 'assign', n: 'Assign', view: 'Assign', p: 65, tabs: [
    { id: 'home', n: 'Home', p: 65, what: 'Shows all three sets of eight controls.', L: [
      [['Move', 'Move to another control', 'Edit the highlighted control'], ['Move', 'Move to another control', 'Edit the highlighted control'], ['Move', 'Move to another control', 'Edit the highlighted control'], ['Move', 'Move to another control', 'Edit the highlighted control'], ['Move', 'Move to another control', 'Edit the highlighted control'], null] ] },
    { id: 'set-a', n: 'Set A', p: 66, what: 'Gives each of the eight buttons its function. Sets B and C work the same.', k: 'custom user button', L: [
      [['Color', 'Color of the set', 'Swap text and background'], ['Control', 'Choose control 1 to 8', ''], ['Category', 'Not assigned, jump to page, mute channel, inserts, effect button, MIDI or remote', 'Use it'], ['Function', 'Choose the exact function', 'Use it'], ['More', 'Choose extra options', ''], null] ] },
    { id: 'set-b', n: 'Set B', p: 66, what: 'Works the same as Set A.', L: [] },
    { id: 'set-c', n: 'Set C', p: 66, what: 'Works the same as Set A.', L: [] },
  ] },
  { id: 'scenes', n: 'Scenes', key: 'SCENES', p: 60, tabs: [
    { id: 'home', n: 'Home', p: 60, what: 'The list of scenes. Keep it open when a show depends on scenes.', k: 'save load recall', L: [
      [['Go', 'Choose a scene', 'Load it'], ['Skip', 'Choose a scene', 'Skip it with Prev and Next'], ['Undo', 'Scroll back through changes', 'Undo'], ['Save', 'Choose a slot', 'Save. This overwrites the slot'], null, ['Safe', 'Choose a part, such as routing or preamp gain', 'Keep it from changing']] ] },
    { id: 'midi', n: 'MIDI', p: 60, what: 'Links scenes to MIDI messages. Program changes 1 to 100 can recall scenes, if you allow it on the Setup Remote tab.', L: [
      [['Scene', 'Choose a scene', ''], ['Safe', '', 'Ignore incoming MIDI'], ['Event', 'Off, program change, control change or note', ''], ['Channel', 'MIDI channel', ''], ['Number', 'Number to send', ''], ['Velocity', 'Velocity, if used', '']] ] },
    { id: 'param', n: 'Parameter safe', p: 61, what: 'Keeps chosen settings, such as microphone gain, from changing with a scene.', L: [
      [['Inputs', 'Move through the checkboxes', 'Protect it'], ['Input sends', 'Move through the checkboxes', 'Protect it'], ['Mix buses', 'Move through the checkboxes', 'Protect it'], ['Console', 'Move through the checkboxes', 'Protect it'], null, null] ] },
    { id: 'chan', n: 'Channel safe', p: 61, what: 'Keeps chosen channels from changing with a scene.', L: [
      [['Ch 1-16', 'Move through the checkboxes', 'Protect it'], ['Ch 17-32', 'Move through the checkboxes', 'Protect it'], ['Aux and FX', 'Move through the checkboxes', 'Protect it'], ['Mix 1-16', 'Move through the checkboxes', 'Protect it'], ['Main, groups', 'Move through the checkboxes', 'Protect it'], ['FX slots', 'Move through the checkboxes', 'Protect it']] ] },
  ] },
  { id: 'mutegrp', n: 'Mute group', key: 'MUTE GRP', p: 62, tabs: [
    { id: 'groups', n: 'Mute groups', p: 62, what: 'Covers only the bottom of the display. Press an encoder to mute or unmute a group.', L: [
      [['Group 1', '', 'Mute or unmute group 1'], ['Group 2', '', 'Mute or unmute group 2'], ['Group 3', '', 'Mute or unmute group 3'], ['Group 4', '', 'Mute or unmute group 4'], ['Group 5', '', 'Mute or unmute group 5'], ['Group 6', '', 'Mute or unmute group 6']] ] },
  ] },
  { id: 'utility', n: 'Utility', key: 'UTILITY', p: 63, tabs: [
    { id: 'utility', n: 'Utility', p: 63, what: 'Adds functions to the screen you are on. It opens the matching library for channels, effects and routing, the folder list for USB, and copy, paste, load and save for scenes.', L: [] },
  ] },
  { id: 'usb', n: 'USB recorder', view: 'USB', p: 64, tabs: [
    { id: 'home', n: 'Home', p: 64, what: 'Records to and plays from the USB drive.', L: [
      [['Stop', '', 'Stop'], ['Play', '', 'Play'], ['Rewind', '', 'Rewind'], ['Forward', '', 'Fast forward'], ['Record', '', 'Record to the drive'], ['Track', 'Choose a file', 'Play it']] ] },
    { id: 'config', n: 'Config', p: [64, 65], what: 'Chooses what is recorded and where it is saved.', L: [
      [['Folder', '', 'Choose the folder'], ['Trim', 'Input level', 'Left or right input'], ['Category', 'Main, mix bus, matrix, direct out or monitor', ''], ['Signal', 'Choose the exact signal', ''], ['Tap', 'Before or after EQ, or before or after the fader', ''], ['Folder play', '', 'Play one file or the whole folder']] ] },
  ] },
] };
let SCREENS = XSCREENS.compact;
