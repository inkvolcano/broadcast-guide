/* Menus of the MFL, manual pages 22 to 28 and the maker's menu tree. o = values, d = place of the example value, u = unit, k = special screen */
const mrg = (a, b, st = 1) => Array.from({ length: Math.round((b - a) / st) + 1 }, (_, i) => String(Math.round((a + i * st) * 10) / 10)), d1 = L => L.map(v => (+v).toFixed(1));
const inf = (id, n, v, t, p) => ({ id, n, v, k: 'info', p: [p], t });
const MFMAIN = [
  { id: 'name', n: 'Name', k: 'name', p: [25], opts: '12 characters', t: 'Name of the unit in the main screen.' },
  { id: 'con', n: 'Optical connectors', p: [11, 12, 25], t: 'What each of the five optical connectors carries, and how much light the way through the unit costs.', c: [['1590-1610', 'Data at 1590 and 1610 nm. The rear in this model has AUX here.'], ['1310', 'Extra optical signal around 1300 nm, such as a camera link.'], ['N.C', 'Not connected.'], ['N.C', 'Not connected.'], ['I/O MPX', 'All channels together on one fibre.']].map(([v, t], i) => inf('cn' + (i + 1), 'Conn#' + (i + 1), v + ' : ' + (v == 'N.C' ? '0.0' : '-.7') + ' dB', t + ' Example of the manual, from a unit with the OMS option.', 25)) },
  { id: 'bri', n: 'DISPLAY brightness', o: mrg(0, 15), d: 0, p: [25], t: 'Brightness of the display. Factory value 0.' },
  { id: 'tim', n: 'DISPLAY timeout', o: mrg(5, 120, 5), d: 5, p: [25], t: 'Seconds until the display gets darker and goes back to the main screen. Factory value 30.' },
  { id: 'info', n: 'Info', p: [25], t: 'Values to read. All values here are the examples of the manual.', c: [
    inf('ip', 'IP Address', '192.168.10.240', 'Network address. The manual prints 192.168.1.10.240, which is one number too many.', 25), inf('ser', 'Serial', 'T3427043', 'Serial number.', 25),
    { id: 'fw', n: 'FW', p: [25], t: 'Firmware versions.', c: [inf('f1', 'FW ver', '1.1', 'Firmware as a whole.', 25), inf('f2', 'Boot ver', '1.0.d', 'Bootloader.', 25), inf('f3', 'App FW ver', '1.9.d', 'Main program.', 25)] },
    { id: 'tmp', n: 'Temperatures', p: [25], t: 'Temperature of the main board and the modules.', c: [inf('t0', 'Main Board', '31\u00b0C', 'Main board.', 25), inf('t1', '1 TX.51', '38\u00b0C', 'Transmitter module.', 25)] },
    { id: 'sup', n: 'Supply diagnostic', p: [25], t: 'Power supply in use and the voltages inside.', c: [inf('s1', 'Supply source', 'AC', 'Mains or DC.', 25), inf('s2', 'External DC', '12.40V', 'Voltage at the DC input.', 25), inf('s3', 'Main RAW (+12v6)', '12.82V', 'Main supply.', 25), inf('s4', 'Main Digital (+5v)', '5.20V', 'Digital part.', 25), inf('s5', 'Main Analog (+5v)', '5.21V', 'Analog part.', 25), inf('s6', 'Laser supply (-5v)', '-5.21V', 'Lasers.', 25)] },
    { id: 'alr', n: 'Alarms', k: 'alarms', p: [25, 28], t: 'Number of alarms. ENTER shows those of now, HIST the old ones.' },
    inf('dt', 'Date/time', '28/04/14 14:02', 'Date and time.', 25), inf('lt', 'Life time', '3d - 00h - 01m', 'Hours that the unit was on.', 25)] },
  { id: 'dca', n: 'Ext. DC alarm threshold', o: ['OFF', ...d1(mrg(10, 28, .1))], u: 'V', d: 0, p: [25], t: 'Warns when the voltage at the DC input gets lower than this.' },
  { id: 'hop', n: 'High opt. power alarm', o: ['disabled', 'enabled'], d: 1, p: [7, 25], t: 'Warns when a receiver gets too much light.' },
  { id: 'pre', n: 'Preset', k: 'preset', o: ['FACTORY', ...mrg(1, 10).map(n => 'PRESET ' + n)], d: 0, p: [22, 25], t: 'Loads a stored set of settings, or the factory settings.' },
  { id: 'cal', n: 'Opt. loss calibration', k: 'no', p: [22, 26], t: 'Measures the loss of the fibre. First calibrate with a short fibre. The manual does not show the screens.' }];
const MODES = ['4ifb', '3ifb', '2ifb', '1ifb', 'IFB', 'ANT'];
const MFTX = [
  { id: 'tst', n: 'Status', o: ['OFF', 'ON'], d: 1, p: [23, 26], t: 'Switches this transmitter on or off.' },
  { id: 'tmo', n: 'Mode', o: MODES, d: 5, p: [6, 23, 26], t: 'ANT for a remote receiving antenna, IFB for one transmitter to a remote antenna, 2ifb to 4ifb for more transmitters on one antenna. Set both ends the same.' },
  { id: 'fil', n: 'Filter', o: ['150-960', '470-960', 'EXTERN'], d: 0, p: [10, 23, 26], t: 'Radio filter, only in ANT mode. EXTERN uses a filter on the BNC sockets. With a filter option there are more choices.' },
  { id: 'tga', n: 'Gain', k: 'gain', o: d1(mrg(-24, 7.5, .5)), u: 'dB', d: 48, p: [8, 23, 26], opts: '-24 to +7.5 dB in steps of 0.5 dB. The range depends on mode and filter', t: 'Gain of the radio signal before the laser. Keep the level at 0 dB or lower.' },
  { id: 'tbo', n: 'Booster', o: ['disabled', 'enabled'], d: 0, p: [9, 23, 26], t: '12 V on the radio input, for an active antenna or a booster. Only in ANT mode.' },
  { id: 'tbs', n: 'Booster supply', v: '', k: 'info', p: [23, 26], t: 'Voltage and current of the booster supply.' },
  { id: 'tfa', n: 'Failsafe', o: ['disabled', 'enabled'], d: 0, p: [17, 23, 26], t: 'Goes to the failsafe socket when something fails.' },
  { id: 'eat', n: 'Ext filter att.', o: d1(mrg(0, 6, .5)), u: 'dB', d: 4, p: [23, 26], t: 'Loss of the external filter. The unit makes up for it.' },
  { id: 'tpa', n: 'Transmitter param', p: [27], t: 'Data of this module. Example values of the manual.', c: [inf('p1', 'ID', 'OTM001', 'Type of the module.', 27), inf('p2', 'Serial', 'T1845210', 'Serial number of the module.', 27), inf('p3', 'TX laser current', '34.08 mA', 'Current through the laser.', 27), inf('p4', 'Current limits', '10.0mA - 50.0mA', 'Safe range of the laser current.', 27), inf('p5', 'Optical power', '2.0 mW', 'Light that goes out.', 27), inf('p6', 'Temperature', '39\u00b0C', 'Temperature of the module.', 27), inf('p7', 'Offset gain', '0.0 dB', 'Correction from the maker.', 27), inf('p8', 'Wavelength', '1510nm', 'Colour of the laser light.', 27), inf('p9', 'Life time', '3 d - 00 h - 49 m', 'Hours that the module was on.', 27)] }];
const MFRX = [
  { id: 'rst', n: 'Status', o: ['OFF', 'ON'], d: 1, p: [24, 27], t: 'Switches this receiver on or off.' },
  { id: 'rmo', n: 'Mode', o: MODES, d: 5, p: [6, 24, 27], t: 'The same as at the transmitter on the other end: ANT, IFB or 1ifb to 4ifb.' },
  { id: 'rga', n: 'Gain', k: 'gain', o: d1(mrg(-13.5, 18, .5)), u: 'dB', d: 27, p: [7, 24, 27], opts: '-13.5 to +18 dB in steps of 0.5 dB. The range depends on the module and the mode', t: 'Gain of the radio signal at the output.' },
  { id: 'rbo', n: 'Booster', o: ['disabled', 'enabled'], d: 0, p: [7, 24], t: '12 V on the radio output for an amplifier such as the PAW. Only in IFB mode and with the RXB option.' },
  { id: 'rbs', n: 'Booster supply', v: '', k: 'info', p: [24], t: 'Voltage and current of the booster supply.' },
  { id: 'rfa', n: 'Failsafe', o: ['disabled', 'enabled'], d: 0, p: [17, 24, 27], t: 'Takes the signal of the failsafe socket when the light is gone.' },
  { id: 'opw', n: 'Optical power', v: '2.58 mW', k: 'info', p: [7, 24, 27], t: 'Light that comes in. It must be between 0.3 and 3 mW.' },
  { id: 'opc', n: 'Optical pwr. corr.', o: ['OFF', 'ON'], d: 1, p: [24, 27], t: 'Keeps the level the same when the light gets weaker or stronger.' },
  { id: 'amp', n: 'EXT_IFB amplifier', p: [20, 24], t: 'Amplifier behind the output, for the modes with more carriers.', c: [{ id: 'sam', n: 'Selected amplifier', o: ['None', 'Custom', 'MPA4', 'PAW'], d: 0, p: [20, 24], t: 'MPA4 counts as 30 dB, PAW as 20 dB. Custom takes your own value.' }, { id: 'cam', n: 'Custom amplifier gain', o: mrg(-10, 40), u: 'dB', d: 10, p: [20, 24], t: 'Gain of your own amplifier.' }] },
  { id: 'rpa', n: 'Receiver param', p: [24, 27], t: 'Data of this module. Example values of the manual.', c: [inf('r1', 'ID', 'ORM002', 'Type of the module.', 27), inf('r2', 'Serial', 'Y0600004', 'Serial number of the module.', 27), inf('r3', 'RX optical power', '2.58 mW', 'Light that comes in.', 27), inf('r4', 'Opt rx pwr limits', '0.20 mW - 3.00 mW', 'Range that this module can use.', 27), inf('r5', 'Temperature', '28\u00b0C', 'Temperature of the module.', 27), inf('r6', 'Offset gain', '0.0 dB', 'Correction from the maker.', 27), inf('r7', 'Wavelength', '1550nm', 'Colour of the laser light.', 27), inf('r8', 'Life time', '3 d - 00 h - 49 m', 'Hours that the module was on.', 27)] }];
