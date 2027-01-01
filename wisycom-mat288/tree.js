/* Menu SETUP of the MAT288, printed page 6 of the manual. o = values, d = place of the value that is set, u = unit, k = special screen */
const maR = (a, b, st = 1, f = 0) => Array.from({ length: Math.round((b - a) / st) + 1 }, (_, i) => (a + i * st).toFixed(f)), maI = (id, n, v, t) => ({ id, n, v, k: 'info', p: [6], t });
const MASET = [
  { id: 'mx', n: 'RF matrix', o: MAMX, d: 0, p: [6, 7], t: 'How the inputs are combined. 8 -> 1: all inputs to one output. 8 -> 4: all inputs to four outputs. 2x4 -> 2: inputs 1 to 4 to W and X, inputs 5 to 8 to Y and Z.' },
  { id: 'diag', n: 'Antennas diagnosis', k: 'diag', p: [7], t: 'Voltage (V) and current (I) of the 16 antenna inputs. A and B are the two diversity halves.' },
  { id: 'name', n: 'Name', k: 'name', p: [7], t: 'Name of the unit in the main screen.' },
  { id: 'bri', n: 'DISPLAY brightness', o: maR(1, 15), d: 14, p: [6, 7], t: 'Brightness of the display.' },
  { id: 'tim', n: 'DISPLAY timeout', o: maR(5, 120), d: 25, p: [6, 7], t: 'Time until the display gets darker. The manual does not name the unit.' },
  { id: 'info', n: 'Info', p: [6, 7], t: 'Values to read.', c: [
    maI('ip', 'IP address', '192.168.10.1', 'Network address. This one is on the label in the photo of the rear. The Manager program can change it.'), maI('ser', 'Serial', 'U0749548', 'Serial number. This one is on the label in the photo of the rear.'),
    { id: 'fw', n: 'FW', p: [6], t: 'Firmware versions. The manual gives no example values.', c: [maI('f1', 'FW ver', '-', 'Firmware as a whole.'), maI('f2', 'Boot ver', '-', 'Start program.'), maI('f3', 'App FW ver', '-', 'Main program.')] },
    { id: 'tmp', n: 'Temperatures', p: [6], t: 'Temperature of the main board and the two receiving boards. The manual gives no example values.', c: [maI('t0', 'Main Board', '-', 'Main board.'), maI('t1', 'RX-A', '-', 'Board of the A inputs.'), maI('t2', 'RX-B', '-', 'Board of the B inputs.')] },
    { id: 'sup', n: 'Supply diagnostic', p: [6], t: 'Power supply in use and the voltages inside. The manual gives no example values.', c: [maI('s1', 'Supply source', 'AC', 'Mains or DC.'), maI('s2', 'External DC', '-', 'Voltage at the DC input.'), maI('s3', 'Main RF (5V)', '-', 'Radio part.'), maI('s4', 'Main logic (5V)', '-', 'Digital part.'), maI('s5', 'Main PWR (12V)', '-', 'Supply of the boosters.')] },
    { id: 'alr', n: 'Alarms', k: 'alarms', p: [6, 10, 11], t: 'List of alarms. Try one of the examples below the display first.' }] },
  { id: 'dca', n: 'Ext. DC alarm threshold', o: ['OFF', ...maR(10, 28, .1, 1)], u: 'V', d: 0, p: [6, 7], t: 'Voltage at the DC input that gives an alarm. Only with the DC option.' }];
