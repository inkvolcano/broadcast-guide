/* Menus of the MPR50-IEM: menu map on page 8 and tables on pages 9 to 20 of the manual (printed numbers), firmware 1.7. o = values, d = place of the example value, k = special screen */
const rng = (a, b, st = 1) => Array.from({ length: Math.round(Math.abs(b - a) / st) + 1 }, (_, i) => String(a < b ? a + i * st : a - i * st)), SQL = ['OFF', ...'0 3 6 9 12 15 18 21 24 28 32 36 40 46'.split(' ').map(x => x + ' dBuV')];
const RXROOT = [
  { id: 'audio', n: 'Audio settings', p: [9], t: 'Everything for the headphones.', c: [
    { id: 'jack', n: 'Head jack', o: ['Stereo', 'Mono'], d: 0, p: [9], t: 'The plug of the headphone: stereo or mono.' },
    { id: 'out', n: 'Out mode', o: ['Stereo', 'Mono', 'Mix'], d: 0, p: [9], t: 'Stereo: left and right as they come. Mono: both mixed, in both ears. Mix: the same, but you choose how loud channel 1 and channel 2 are.' },
    { id: 'bal', n: 'Balance', k: 'bal', p: [9], opts: 'Left to right', t: 'Only with Out mode on Stereo. UP and DOWN change it.' },
    { id: 'mix', n: 'Mix mode', k: 'mix', p: [9], opts: 'CH1 to CH2', t: 'Only with Out mode on Mix. UP and DOWN change it.' },
    { id: 'eq', n: 'Equalizer', k: 'eq', p: [8, 9], opts: 'Low −14 to +14, Hi −12 to +12 dB, in steps of 1 dB', t: 'Low is at 50 Hz, Hi at 10 kHz. SEL goes from Low to Hi, holding SEL saves.' },
    { id: 'boost', n: 'Vol. boost', o: ['0dB', '5dB', '10dB', '15dB'], d: 0, p: [10], t: 'Makes the headphone louder. Set the volume with the knob again afterwards.' },
    { id: 'load', n: 'Output load', o: ['32Ω', '16Ω'], d: 0, p: [10], t: 'The impedance of the headphone.' },
    { id: 'lim', n: 'Pwr limit', o: ['OFF', '100mW', '50mW'], d: 1, p: [10], t: 'Limits the power to the ears. OFF works with a lithium battery only; with AA batteries the limit is then 100 mW.' }] },
  { id: 'rx', n: 'Edit RX', p: [10], t: 'Frequency, squelch and scan.', c: [
    { id: 'gc', n: 'Gr-Ch', k: 'gc', p: [10], opts: 'Group 0 to 39, channel 0 to 59', t: 'Choose the group and the channel. The name of the group and the frequency stand on the right.' },
    { id: 'freq', n: 'Frequency', k: 'freq', p: [10], opts: '470 to 700 MHz (model N), 566 to 798 MHz (model M)', t: 'Set the frequency by hand, when the channel is not locked.' },
    { id: 'sq', n: 'Squelch', o: SQL, d: 5, p: [8, 10], t: 'Below this radio level the sound is muted. 0 dBµV is −107 dBm.' },
    { id: 'scan', n: 'Scan', p: [10, 11], t: 'Finds a quiet frequency.', c: [
      { id: 'now', n: 'Scan now', p: [11, 12, 13], t: 'Three kinds of scan.', c: [
        { id: 'sch', n: 'Channel', k: 'sch', p: [11], t: 'Scans one group. The channels come in order of level: the first one is the quietest.' },
        { id: 'sgr', n: 'Groups', k: 'sgr', p: [12], t: 'Scans up to 10 groups and shows how many channels are free in each.' },
        { id: 'sfr', n: 'Freq', k: 'sfr', p: [13], t: 'Scans a range that you choose, in steps of 100 or 200 kHz.' }] },
      { id: 'ssq', n: 'Squelch scan', o: SQL, d: 6, p: [8, 10], t: 'Below this level a channel counts as free or almost free. It is the dotted line in the graph.' },
      { id: 'sbt', n: 'Scan BTN', o: ['Channel', 'Groups', 'Freq'], d: 1, p: [10], t: 'Which scan starts with the DOWN and SEL buttons together.' },
      { id: 'last', n: 'View last', k: 'last', p: [11], t: 'Shows the result of the last scan again.' },
      { id: 'dep', n: 'Deploy', k: 'dep', p: [11], t: 'Sends the last scan to an MTK952 transmitter, which shows it as a graph.' }] }] },
  { id: 'set', n: 'Settings', p: [14], t: 'Name, display, lights and battery.', c: [
    { id: 'name', n: 'Name', k: 'name', p: [14], opts: '12 characters', t: 'The name at the top of the status screen. A sync sends it to the transmitter too.' },
    { id: 'quick', n: 'Quick menu', o: ['Bal/Mix', 'Clone', 'Ch', 'Vol view', 'OFF'], d: 0, p: [14], t: 'What the UP and DOWN buttons open on the status screen.' },
    { id: 'disp', n: 'Display', p: [14], t: 'Contrast, time and direction of the display.', c: [
      { id: 'con', n: 'Contrast', o: rng(0, 5), d: 3, p: [14], t: '0 is the darkest, 5 the brightest.' },
      { id: 'low', n: 'Low timeout', o: rng(5, 60, 5), d: 5, p: [14], opts: '5 to 60 seconds, in steps of 5', t: 'After this time the display gets darker.' },
      { id: 'doff', n: 'Off timeout', o: [...rng(10, 120, 10), 'OFF'], d: 12, p: [14], opts: '10 to 120 seconds, or OFF', t: 'After this time the display goes off. With OFF it stays on.' },
      { id: 'dir', n: 'Direction', o: ['up', 'down'], d: 0, p: [14], t: 'Turns the picture upside down.' }] },
    { id: 'led', n: 'LED', p: [14], t: 'The lights.', c: [
      { id: 'lmode', n: 'Mode', o: ['Full', 'Alarm', 'OFF'], d: 0, p: [14], t: 'Full: all lights. Alarm: only for an alarm. OFF: never.' },
      { id: 'lbri', n: 'Brightness', o: rng(1, 5), d: 2, p: [14], t: 'Brightness of the lights.' },
      { id: 'ltop', n: 'Act Top', o: ['OFF', 'LED ON', 'LED RF', 'LED ONLY'], d: 1, p: [14], t: 'What the light on the top does, near the headphone jack.' }] },
    { id: 'mon', n: 'Monitor mode', o: ['OFF', 'ON'], d: 0, p: [14, 15, 16], t: 'A large screen with only the number and the name of the channel. UP and DOWN go through the channels of the group. Only channels with a name show something; you give the names in Wisycom Manager.' },
    { id: 'batt', n: 'Battery', o: ['Type1', 'Type2', 'Type3'], d: 0, p: [8], opts: 'Lithium: Type1, Type2, Type3. AA: Alkaline or Nimh', t: 'The battery inside. With lithium: 1 is Cameron Sino, 2 is Patona, 3 is NewMowa.' }] },
  { id: 'sync', n: 'Sync', k: 'sync', p: [17], t: 'Sends the frequency to a transmitter through the infrared window. First switch on infrared in the transmitter.' },
  { id: 'ir', n: 'Infrared', k: 'ir', p: [17], t: 'Opens the infrared connection, for the computer or for another receiver.' },
  { id: 'adv', n: 'Advanced', p: [17], t: 'Volume lock, pilot tone, clones and type of operation.', c: [
    { id: 'lock', n: 'Lock volume', o: ['Disable', 'Max', 'Fixed'], d: 0, p: [17], t: 'Max: the knob cannot go above a level. Fixed: the knob does nothing. Switching off and on within a second takes the lock off.' },
    { id: 'max', n: 'Max level', o: rng(-64, 0), d: 44, p: [17], opts: '−64 to 0 dB', t: 'The highest or the fixed volume, for Lock volume.' },
    { id: 'show', n: 'Show volume', o: ['No', 'Yes'], d: 1, p: [8], t: 'In the menu map only; the manual does not explain it.' },
    { id: 'pil', n: 'Pilot Squelch', o: ['Yes', 'No'], d: 0, p: [17], t: 'Yes: sound only when the 19 kHz pilot tone is there. No: sound as soon as the radio level is above the squelch.' },
    { id: 'clone', n: 'Clone', p: [18, 19], t: 'Up to 24 settings of other receivers, to listen to another mix quickly.', c: [
      { id: 'cadd', n: 'Add', k: 'cadd', p: [18], opts: '00 to 23', t: 'Takes the settings of another receiver over infrared. Switch on Infrared in that receiver first.' },
      { id: 'cload', n: 'Load', k: 'cload', p: [18, 19], opts: 'default, 00 to 23', t: 'Uses a clone. default brings your own settings back.' },
      { id: 'cdel', n: 'Delete', k: 'cdel', p: [18], opts: '00 to 23', t: 'Deletes one clone.' },
      { id: 'call', n: 'Delete all', k: 'ask', q: ['Delete all', 'clones?'], p: [18], t: 'Deletes all clones.' }] },
    { id: 'op', n: 'OP mode', o: ['IEM', 'IFB', 'IEM L.L.'], d: 0, p: [8, 18], t: 'IEM: stereo with a pilot tone. IFB: mono in a narrow channel of 100 kHz; set Pilot Squelch to No for that. IEM L.L. is only in the menu map.' }] },
  { id: 'info', n: 'Info', p: [20], t: 'Model, versions, battery and errors. The values here are the examples of the manual.', c: [
    { id: 'i1', n: 'Model', v: 'MPR50-IEM' }, { id: 'i2', n: 'Range', v: '470-700' }, { id: 'i3', n: 'Serial', v: 'S2334437' }, { id: 'i4', n: 'FW Version', v: 'V1.6' }, { id: 'i5', n: 'HW Version', v: '6' }, { id: 'i6', n: 'HW Option', v: 'N' }, { id: 'i7', n: 'Battery', v: '3.71 Volt' }, { id: 'i8', n: 'Errors', v: '4' }].map(e => ({ k: 'info', p: [20], opts: 'For example ' + e.v, t: { i4: 'Version of the firmware. The menu also shows the bootloader (BL) and the application (App).', i6: 'N is 470 to 700 MHz, M is 566 to 798 MHz.', i7: 'Voltage of the batteries.', i8: 'Number of errors. When there are any, SEL shows the list with the codes of page 21.' }[e.id] || 'Only to read.', ...e })) },
  { id: 'pre', n: 'Preset', p: [20], t: 'Six memories for all settings.', c: [
    { id: 'pres', n: 'Restore', k: 'pres', p: [20], opts: '1 to 6, Factory', t: 'Loads a preset, or the factory settings. Hold SEL to do it.' },
    { id: 'psav', n: 'Save', k: 'psav', p: [20], opts: '1 to 6', t: 'Saves all settings. Hold SEL to do it.' }] }];
const RXCFG = { doc: 'https://wisycom.com/app/uploads/2024/06/MPR50-IEM-en-u06.pdf', off: 1, name: 'MPR50-IEM RX', key: 'rx', band: [470, 700], lo: 14 };
