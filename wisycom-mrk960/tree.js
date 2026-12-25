/* Menus of the MRK960, manual pages 9 to 16 and the maker's menu tree for firmware 1.1.0.H. o = values, d = place of the example value, u = unit, k = special screen */
const mrg = (a, b, st = 1) => Array.from({ length: Math.round((b - a) / st) + 1 }, (_, i) => String(a + i * st)), NRO = ['NONE-d50', 'NONE-d75', 'ENR-Wisy', 'ENC-Wisy'], sgn = v => +v > 0 ? '+' + v : String(v);
const MKINFO = [['Range', '470-840', 'Lowest and highest frequency, in MHz.'], ['Temp.', '', 'Temperature inside.'], ['Ant. A', '', 'Current that goes to the booster on antenna A. Only measured while the booster supply is on.'], ['Ant. B', '', 'Current that goes to the booster on antenna B.'], ['Serial', '', 'Serial number.'], ['Errors', '', 'Number of internal errors, for service.'], ['App', '1.1.0.H', 'Version of the main firmware. This manual is for 1.1.0.H.'], ['App bl', '', 'Bootloader of the main firmware.'], ['Netw', '', 'Version of the network firmware.'], ['Netw bl', '', 'Bootloader of the network firmware.'], ['DSP', '', 'Version of the sound processor.']].map(([n, v, t], i) => ({ id: 'inf' + i, n, v, k: 'info', p: [12], t }));
const MKRADIO = [
  { id: 'freq', n: 'Group/Channel', k: 'freq', p: [10], opts: '40 groups of 60 channels, 470 to 840 MHz in steps of 25 kHz', t: 'Channel, group and frequency. With a padlock the frequency cannot be changed.' },
  { id: 'gname', n: 'Group name', k: 'gname', p: [10], opts: '8 characters', t: 'Short name of a group, shown beside the group number.' },
  { id: 'sq', n: 'Squelch', k: 'sq', p: [10], opts: 'OFF to 1 mV (60 dBuV)', t: 'Below this radio level the sound is off. The unit can be dBµV or µV.' },
  { id: 'walk', n: 'Walk test', k: 'walk', p: [11], t: 'Records the radio level for 90 seconds while you walk with the microphone. The coverage is good when MAX AB never drops below 20 dBµV (10 µV).' },
  { id: 'opt', n: 'Options', p: [11], t: 'Name, display, antenna supply, information and factory settings.', c: [
    { id: 'name', n: 'Name', k: 'name', p: [11], opts: '12 characters', t: 'Name of the receiver. A sync also sends it to the transmitter.' },
    { id: 'bri', n: 'Display brightness', o: mrg(0, 15), d: 15, p: [11], t: 'Brightness of this display. The text says 1 to 15, the menu tree 0 to 15.' },
    { id: 'low', n: 'Display low', o: mrg(0, 120, 5), d: 12, u: 'sec', p: [11], t: 'After this time the display dims. After the same time again it dims more and leaves the menu.' },
    { id: 'doff', n: 'Display off', o: ['OFF', ...mrg(5, 240, 5)], d: 0, u: 'min', p: [11], t: 'After this time the display goes dark. OFF: it never does.' },
    { id: 'boost', n: 'Boost active on', o: ['A', 'B', 'A+B'], d: 2, p: [11], t: 'Which antenna input gets power when you press the BOOSTER button.' },
    { id: 'info', n: 'Info', p: [12], t: 'Range, temperature, booster current, errors and versions.', c: MKINFO },
    { id: 'rftest', n: 'RF test', k: 'rftest', p: [12], t: 'Radio level of both antennas, the difference with a reference, and the level of the tone squelch signal.' },
    { id: 'fac', n: 'Factory preset', k: 'fac', p: [12], t: 'Resets tone squelch, noise reduction (ENR), output level (12 dBu), test tone, audio matrix, booster supply and headphones. Names, frequencies and groups stay.' },
    { id: 'code', n: 'Activation code', k: 'info', v: '', p: [9], t: 'Only named in the menu tree. The manual does not explain it.' }] }];
const MKAUDIO = [
  { id: 'nr', n: 'Noise reduction', o: NRO, d: 2, p: [13], t: 'Must be the same as in the transmitter. ENR: least noise. ENC: voice and best sound. NONE: no compander, with 50 or 75 µs de-emphasis.' },
  { id: 'tsq', n: 'Tone squelch', o: ['OFF', 'ON', 'ADV'], d: 0, p: [13, 14], t: 'ON: sound only when your own transmitter is heard. ADV: also switches the outputs with the talk button of the transmitter. CONFIG chooses which output is on.' },
  { id: 'tsd', n: 'Audio delay at TSQ_ON', o: ['OFF', ...mrg(100, 2000, 100)], d: 5, u: 'ms', p: [14], t: 'Waits this long before the sound comes on, so that a short interference with the same tone does nothing. From firmware 1.1.0.w.' },
  { id: 'lev', n: 'Max audio level', o: ['6', '12', '18'], d: 1, u: 'dBu', p: [13, 14], t: 'Level of LINE and COM. Older firmware calls it Out level, with 0, 6 and 12 dBu. A switch on the rear panel takes off another 30 dB.' },
  { id: 'ag', n: 'Analog gain', o: mrg(-24, 24).map(sgn), d: 24, u: 'dB', p: [13], t: 'Gain of the analog outputs. From firmware 1.1.0.H.' },
  { id: 'dg', n: 'AES/EBU gain', o: mrg(-24, 24).map(sgn), d: 24, u: 'dB', p: [13], t: 'Gain of the digital output. From firmware 1.1.0.H.' },
  { id: 'cal', n: 'Calibration tone', p: [15], t: 'A test tone or a sweep on the outputs, to match the next device.', c: [
    { id: 'cm', n: 'Mode', o: ['Tone', 'Sweep'], d: 0, p: [15], t: 'One tone, or a row of tones from low to high.' },
    { id: 'co', n: 'Out', o: ['LINE', 'COM', 'LINE+COM'], d: 2, p: [15], t: 'The output that gets the tone. The other one is silent.' },
    { id: 'cl', n: 'Level', o: ['-26', '-6'], d: 0, u: 'dBFS', p: [15], t: 'Level of the tone.' },
    { id: 'cf', n: 'Frequency', o: ['440', '442', '444', '1000'], d: 3, u: 'Hz', p: [15], t: 'Pitch, only for Tone.' },
    { id: 'cs', n: 'Freq step', o: ['octave', '1/3 octave', '1/6 octave', '1/12 octave', '1/24 octave'], d: 0, p: [15], t: 'Size of the steps, only for Sweep.' },
    { id: 'ct', n: 'Time step', o: ['100ms', '1sec'], d: 1, p: [15], t: 'Length of each step, only for Sweep.' }] },
  { id: 'fd', n: 'Frequency diversity', o: ['NO', 'YES'], d: 0, p: [15], t: 'YES: this output takes the best of the two receivers. For two transmitters on the same sound source, set the same way. Tone squelch ADV is not possible then.' },
  { id: 'alarm', n: 'TSQ detect alarm', o: ['disable', 'enable'], d: 0, p: [16], t: 'Shows a warning when the sound stops because the tone of the transmitter is missing.' }];
const MKROOT = [{ id: 'radio', n: 'RADIO', p: [9], t: 'Frequency, squelch, walk test and options.', c: MKRADIO }, { id: 'audio', n: 'AUDIO', p: [13], t: 'Compander, tone squelch, levels and test tone.', c: MKAUDIO }, { id: 'sync', n: 'SYNC', k: 'sync', p: [16], t: 'Sends the settings to a transmitter through the infrared window.' }];
