/* Menus of the MTK952, manual pages 7 to 14. o = values, d = place of the example value, u = unit, k = special screen */
const mrg = (a, b, st = 1) => Array.from({ length: Math.round((b - a) / st) + 1 }, (_, i) => String(a + i * st)), sgn = v => +v > 0 ? '+' + v : String(v);
/* modes: name, stereo, compander, deviation in kHz, tone squelch. Only what the table on page 23 gives; x = not in the manual */
const MTMODE = [['ENR-Wisy Stereo', 1, 'ENR-Wisy', '48', 'OFF'], ['EVO Stereo', 1, 'EVO', 'x', 'x'], ['ENC-Wisy Stereo', 1, 'ENC-Wisy', '48', 'OFF'], ['SR Stereo', 1, 'SR', 'x', 'x'], ['ENR-Wisy', 0, 'ENR-Wisy', '56', 'x'], ['ENC-Wisy', 0, 'ENC-Wisy', '56', 'x'], ['IFB-Wisy', 0, 'ENR-Wisy', '40', 'x'], ['EVO', 0, 'EVO', 'x', 'x'], ['SEN', 0, 'SEN', 'x', 'x'], ['SEN-d0', 0, 'SEN-d0', 'x', 'x'], ['COM-Wisy 25K', 0, 'NR-Wisy', '4.5', 'x'], ['COM-Wisy 20K', 0, 'NR-Wisy', '4', 'x'], ['COM-Wisy 12K5', 0, 'NR-Wisy', '2.3', 'x'], ...[1, 2, 3, 4, 5, 6, 7].map(n => ['USER ' + n, 0, 'NONE-d50', 'x', 'x', 1])];
const inf = (id, n, v, t, p = 12) => ({ id, n, v, k: 'info', p: [p], t });
const MTMAIN = [
  { id: 'freq', n: 'Ch-Gr', k: 'freq', p: [9], opts: 'Channel 00 to 59, group 00 to 39, 470 to 800 MHz in steps of 5 kHz', t: 'Channel, group and frequency. With a padlock the frequency cannot be changed.' },
  { id: 'gname', n: 'Group name', k: 'gname', p: [9], opts: '8 characters', t: 'Short name of a group, shown beside the group number.' },
  { id: 'mode', n: 'Mode', o: MTMODE.map(m => m[0]), d: 0, p: [9, 14, 23], t: 'Type of transmission. Transmitter and receiver must use the same compander type.' },
  { id: 'start', n: 'TX on air at startup', o: ['No', 'Yes'], d: 0, p: [10], t: 'No: the radio output stays off after you switch on. Yes: it goes on by itself after 10 seconds.' },
  { id: 'pwr', n: 'TX Power', k: 'pwr', o: ['10', '20', '50', '100', '200'], u: 'mW', d: 4, p: [10], opts: '10, 20, 50, 100, 200 mW; up to 2 W with the 2W0 option', t: 'Radio power. The screen also shows the measured power, the reflected power and the SWR.' },
  { id: 'ext', n: 'EXT ATT compens.', o: ['disable', 'enable'], d: 0, p: [7, 10], t: 'For future use, says the manual.' },
  { id: 'src', n: 'Audio source', p: [10], t: 'Input and level of the sound.', c: [
    { id: 'in', n: 'Input', o: ['Analog', 'Digital'], d: 0, p: [10], t: 'Analog uses the AF-IN sockets, digital the AES/EBU sockets.' },
    { id: 'max', n: 'Max audio level', o: ['-6', '0', '6', '12', '18'], u: 'dBu', d: 2, p: [10], t: 'Highest level of the analog input, left and right together. Only for the analog input.' },
    { id: 'gl', n: 'Audio gain left', o: mrg(-20, 24), u: 'dB', d: 20, p: [10], t: 'Level of the left channel in the sound processor.' },
    { id: 'gr', n: 'Audio gain right', o: mrg(-20, 24), u: 'dB', d: 20, p: [10], t: 'Level of the right channel in the sound processor.' },
    { id: 'met', n: 'AF level meter', o: ['input', 'modulation'], d: 0, p: [10], t: 'What the AF LEVEL lights show: the input, or the sound after pre-emphasis and compander.' },
    { id: 'mono', n: 'Mono config', o: ['mono', 'mono-R', 'mono-L'], d: 0, p: [10], t: 'Which input a mono mode uses. Only with a mono mode.' },
    { id: 'auto', n: 'Auto switch DIG->AN', o: ['disabled', 'enabled'], d: 0, p: [10], t: 'Goes to the analog input when the digital signal is lost.' }] },
  { id: 'eq', n: 'Equalizer', k: 'eq', p: [11], opts: '-12 to +12 dB. Bass 40, 80, 160 Hz; mid 1.5, 2.2, 2.8 kHz with Q 0.7, 1.0, 2.0; treble 5, 7, 10 kHz', t: 'Bass, mid and treble of this transmitter.' },
  { id: 'opt', n: 'Options', p: [12], t: 'Name, display and information.', c: [
    { id: 'name', n: 'Name', k: 'name', p: [12], opts: '12 characters', t: 'Name of the transmitter in the status screen.' },
    { id: 'bri', n: 'DISPLAY brightness', o: mrg(0, 15), d: 15, p: [12], t: 'Brightness of the display.' },
    { id: 'tim', n: 'DISPLAY timeout', o: [...mrg(5, 55, 5), ...mrg(60, 120, 10)], u: 's', d: 11, p: [12], t: 'After this time the display gets darker and goes back to the status screen.' },
    { id: 'info', n: 'Info', p: [12], t: 'Values to read. All values here are the examples of the manual.', c: [
      inf('ip', 'IP', '192.168.10.1', 'Network address.'), inf('ser', 'Serial', 'R1825694', 'Serial number.'), inf('op', 'Option', '0W2', 'Installed option: 0W2 is at most 200 mW, 2W0 at most 2 W.'), inf('rng', 'Range', '470-800', 'Lowest and highest frequency in MHz.'),
      { id: 'tmp', n: 'Temperatures', p: [12, 20], t: 'Four sensors. The alarm comes above 60 degrees.', c: [inf('t1', 'RF amplifier', '30\u00b0C', 'Near the radio amplifier.'), inf('t2', 'RF generator', '31\u00b0C', 'Near the radio generator.'), inf('t3', 'Micro', '33\u00b0C', 'Near the microprocessor.'), inf('t4', 'Power supply', '31\u00b0C', 'Near the power supply.')] },
      inf('fwv', 'FW ver', '1.1', 'Firmware version as a whole.'), { id: 'fw', n: 'FW', p: [12], t: 'Versions of the parts of the firmware.', c: [inf('f1', 'Boot ver', '0.2.d', 'Bootloader.'), inf('f2', 'App FW ver', '0.36.d', 'Main program.'), inf('f3', 'DSP FW ver', '0.61.d', 'Sound processor.')] },
      { id: 'sup', n: 'Supply diagnostic', p: [12], t: 'Voltages inside the unit.', c: [inf('s1', 'Neg Audio (-12v5)', '-12.42V', 'Audio input stages.'), inf('s2', 'Pos Audio (+12v5)', '12.36V', 'Audio output stages.'), inf('s3', 'RF conv. (+5v)', '5.33V', 'Radio converters.'), inf('s4', 'RF amplif. (+8v)', '7.82V', 'Radio amplifiers.'), inf('s5', 'MicroP. (+5v)', '5.14V', 'Microprocessor and digital part.'), inf('s6', 'MicroP. (+3v3)', '3.41V', 'Microprocessor and digital part.'), inf('s7', 'Main RAW (+12v)', '12.62V', 'Main supply.'), inf('s8', 'PLL tune (+22v)', '23.29V', 'Radio tuning.')] },
      { id: 'alr', n: 'Alarms', k: 'alarms', p: [12, 19], t: 'Number of active alarms. With one or more you can open the list.' }] }] },
  { id: 'ms', n: 'TX configuration', o: ['master', 'slave'], d: 0, p: [13], t: 'Only on an MTK952N with the MS option. Master sends its signal to the M-S I/O socket too. Slave sends out the signal that comes in there.' }];
const MTM = [
  { id: 'sel', n: 'Select for edit', k: 'sel', p: [14], t: 'Choose the mode that you want to change. It does not change the mode on air.' },
  { id: 'mname', n: 'Name', k: 'mname', p: [14], t: 'Name of the mode. Only for USER modes.' },
  { id: 'ste', n: 'Mono/stereo', o: ['mono', 'stereo'], p: [14], u7: 1, t: 'Type of transmission. Only for USER modes.' },
  { id: 'cmp', n: 'Compander', o: ['NONE-d50', 'ENR-Wisy', 'ENC-Wisy', 'SEN', 'SEN-d0', 'EVO', 'SR', 'NR-Wisy'], p: [14, 24], u7: 1, t: 'Noise reduction. The receiver must use the same type. Only for USER modes. The names are those on the info screen.' },
  { id: 'hp', n: 'HP filter', o: ['Flat', '20', '40', '60', '80', '120', '170', '250', '300'], u: 'Hz', d: 5, p: [14], t: 'Takes away sound below this frequency.' },
  { id: 'lp', n: 'LP filter', o: ['3', '4', '12', '15', '20'], u: 'KHz', d: 3, p: [14], t: 'Takes away sound above this frequency.' },
  { id: 'pre', n: 'Pre-emphasis', o: ['Bypass', ...mrg(10, 750, 10)], u: 'us', p: [14], x: 1, t: 'Lifts the high tones before transmission. In preset modes this depends on the mode.' },
  { id: 'dev', n: 'FM peak deviation', o: ['2', '2.3', '3', '4', '4.5', ...mrg(5, 100)], u: 'KHz', p: [14, 23], x: 1, t: 'Highest swing of the radio signal, audio and tone squelch together.' },
  { id: 'tsf', n: 'TSQ frequency', o: [...mrg(30, 260, 10).map(v => v + ' Hz'), ...mrg(28, 34).map(v => v + ' KHz')], p: [14, 24], x: 1, t: 'Tone that opens the receiver: 30 to 260 Hz or 28 to 34 kHz.' },
  { id: 'tsd', n: 'TSQ deviation', o: ['OFF', ...mrg(100, 900, 100).map(v => v + ' Hz'), ...mrg(1, 5).map(v => v + ' KHz')], p: [14], x: 1, t: 'Strength of that tone.' }];
const MTROOT = [{ id: 'main', n: 'MAIN menu', p: [9], t: 'Upper button in the status screen.', c: MTMAIN }, { id: 'modem', n: 'MODE menu', p: [14], t: 'Middle button in the status screen. A mode is a set of sound and radio settings.', c: MTM }];
