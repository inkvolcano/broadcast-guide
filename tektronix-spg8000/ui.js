/* Tektronix SPG8000: the button menus of the Quick Start User Manual 071-3080-01 (PDF pages 63 to 77).
   Item: { i id, n name on line 1, o choices (list or function of the state), t text only (string, list or function), sub items of a submenu (null = not in this manual), ed edit field, dv start value, p PDF pages, w what it does, when shown } */
const SPG = (() => {
  const NON = ['1080 59.94i', '1080 23.98sf', '1080 29.97p', '1080 23.98p', '720 59.94p'], INT = ['1080 60i', '1080 50i', '1080 24sf', '1080 30p', '1080 25p', '1080 24p', '720 60p', '720 50p'], SD = ['NTSC', 'NTSC-J', 'PAL'], RATE = ['Non-Integer (59.94, 29.97, 23.98)', 'Integer (60, 50, 30, 25, 24)'];
  const OFF = ['Disable', 'Enable'], sub = (i, n, p, w, o = {}) => ({ i, n, sub: null, p, w, ...o });
  const gps = S => S.v['ref>src'] == 'GPS Signal', int = S => S.v['ref>src'] == 'Internal', isSD = (S, g) => SD.includes(S.v[g + '>fmt']);
  const grp = n => n < 4 ? 'bl13' : 'bl45', hd = (S, n) => S.v[grp(n) + '>rate'] == RATE[0] ? NON : INT;
  const short = f => f.replace(/^(1080|720) (\d+)(?:\.\d+)?(i|sf|p)$/, '$1$3$2'); /* 720p59, 1080i59 */
  const G = {}, add = (id, btn, head, items) => { G[id] = { id, btn, head, items }; };

  add('sta', 'status', 'STATUS', [
    { i: 'fault', n: 'FAULT', t: S => S.faults, cnt: 1, when: S => S.faults.length, p: [54, 62, 63], w: 'Problems with the hardware. You only see this line when there is one.' },
    { i: 'alert', n: 'ALERT', t: S => S.alerts, cnt: 1, when: S => S.alerts.length, p: [62, 63], w: 'Warnings, such as a missing reference or GPS signal. You only see this line when there is one.' },
    { i: 'ref', n: 'REFERENCE', h: S => 'STATUS : REFERENCE : ' + (S.v['ref>src'] == 'GPS Signal' ? 'GPS' : S.v['ref>src'].replace(' with 10 field ID', '')), t: S => S.refT, p: [42, 63], w: 'Which reference is in use, and whether the SPG8000 is locked to it. With GPS it goes from No Signal to Low Signal, Acquiring satellites, Adjusting phase and Locked.' },
    { i: 'time', n: 'TIME', h: () => 'STATUS : TIME : GPS', t: S => [`INT : ${S.now} (Local)`], p: [45, 63], w: 'The time of day. With the left and right arrows the SPG8000 also shows the program time.' },
    { i: 'gps', n: 'GPS', t: S => [S.lock ? 'GPS Signal Quality : 30.0 Sats : 4/4' : 'GPS Signal Quality : 0.0 Sats : 0/0'], p: [42, 63], w: 'Signal quality and the number of satellites. When it is locked, the quality is at least 30 with 4 satellites or more.' },
    { i: 'black', n: 'BLACK', h: (S, k) => 'STATUS : BLACK ' + (k ? '4-5' : '1-3'), t: S => [[1, 2, 3], [4, 5]].map(l => l.map(n => `B${n}:${short(S.v[`bl${n}>fmt`])}`).join(' ')), p: [64], w: 'The formats of the five black outputs. Left and right change between 1-3 and 4-5.' },
    { i: 'ltc', n: 'LTC', t: S => [[1, 2, 3, 4].map(n => `L${n}:${S.v[`lt${n}>fmt`].replace('30fps drop-frame', '30DF').replace('24fps @ 23.98 Hz', '23.98').replace('fps', '')}`).join(' ')], p: [64], w: 'The frame rates of the four time code signals. DF is drop-frame.' },
    { i: 'cmp', n: 'CMPST', h: (S, k) => `STATUS : CMPST ${k + 1} : ${S.v[`cm${k + 1}>fmt`]}`, t: S => [S.v['cm1>sig'], S.v['cm2>sig']], p: [64], w: 'The test signals on the two composite outputs. Left and right change between them.' },
    { i: 'aes', n: 'AES AUDIO', t: ['PP PP PP PP'], p: [64], w: 'The state of the AES sound channels. This text is the example in the manual.' },
    { i: 'sdi', n: 'SDI', h: (S, k) => `STATUS : SDI ${k + 1} : 100% Color Bars`, t: S => [1, 2].map(n => (/^HD|^SD/.exec(S.v[`sd${n}>mode`]) || ['3G'])[0] + ' ' + S.v[`sd${n}>fmt`]), p: [64], w: 'Test signal and format of the two SDI channels. Left and right change between them.' },
    { i: 'emb', n: 'EMBEDDED AUDIO', h: (S, k) => `STATUS : EMBEDDED AUDIO ${k + 1}`, t: ['PPPP PPPP ---- ----', 'PPPP PPPP ---- ----'], p: [64], w: 'The state of the sound in the SDI signals, for group 1 to 4. This text is the example in the manual.' }
  ]);

  add('sys', 'system', 'SYSTEM', [
    { i: 'preset', n: 'PRESET', p: [40, 65, 80], w: 'Keeps up to 15 sets of settings. You can save, recall, rename and delete them.', sub: [
      { i: 'rec', n: 'RECALL', o: ['Factory Default'], run: 'factory', p: [40], w: 'Recalls a preset. Factory Default puts everything back to the factory settings, except the network, the SNMP addresses and the preferred power supply.' }] },
    { i: 'net', n: 'NETWORK', p: [28, 29, 65], w: 'Information shows the network settings. Setup lets you change them.', o: ['Information', 'Setup'], into: 'Setup', head: 'SYSTEM : NET SETUP', sub: [
      { i: 'dhcp', n: 'DHCP', o: ['Enable', 'Disable'], p: [28, 29], w: 'Enable: the network gives an address by itself. Disable: you set the address yourself.' },
      { i: 'ip', n: 'IP ADDRESS', ed: 'ip', dv: '000.000.000.000', p: [29], w: 'The address of the SPG8000. For a direct cable to one computer, only the last number may differ from the address of the computer.' },
      { i: 'mask', n: 'SUBNET MASK', ed: 'ip', dv: '000.000.000.000', p: [29], w: 'Use the same mask as the computer.' }] },
    sub('snmp', 'SNMP', [65, 80], 'Sends messages about faults to a network management system. You set the addresses and choose which errors to send.'),
    { i: 'web', n: 'WEB USER INTERFACE', o: ['Full-Control', 'Disable', 'Read-Only'], p: [65, 78], w: 'What you may do from a web browser: everything, nothing, or only look.' },
    { i: 'usb', n: 'USB', h: S => `SYSTEM : USB (${S.usb == 1 ? 'Mounted' : S.usb == 2 ? 'Unmounted' : 'Not Connected'})`, t: S => [S.usb == 1 ? '' : S.usb == 2 ? 'You may now safely remove the USB drive' : 'No USB Drive Detected'], run: 'unmount', p: [65, 84, 91], w: 'Shows if a USB drive is in place. Press ENTER before you take the drive out.' },
    { i: 'bak', n: 'BACKUP / RESTORE', o: ['Backup Presets to USB', 'Backup All User Data to USB', 'Restore Presets from USB', 'Restore All User Data from USB'], run: 'backup', p: [65, 91, 92], w: 'Copies presets and your own files to or from a USB drive. A USB drive must be in the front port.' },
    { i: 'gpi', n: 'GPI', p: [44, 45, 65, 79, 80], w: 'What the contact input does and when the three contact outputs give an alarm.', sub: [
      { i: 'in', n: 'INPUT TRIGGER', o: ['Reset Program Time'], p: [45], w: 'What happens when the contact input goes low. The manual names three uses: reset the program time, get the GPS position again, and force a jam sync. It gives the exact text on the display for the first one only.' },
      { i: 'out1', n: 'OUTPUT 1', o: ['Lock Error: Enable'], p: [44], w: 'Gives an alarm on contact output 1 when the reference lock is lost. This is the only line of this submenu with its exact text in the manual.' }] },
    { i: 'lcd', n: 'LCD CONTRAST', num: [1, 15, 8], t: S => [`LOW <<${S.v['sys>lcd']}>> HIGH`], p: [48, 65], w: 'Makes the text on the display lighter or darker.' },
    { i: 'beep', n: 'BEEPER CONTROL', o: ['Enable', 'Disable'], p: [66], w: 'The beep of the buttons on or off.' },
    { i: 'fpd', n: 'FRONT PANEL DISABLE', o: ['Time Out : 1 Hour', 'Off', 'Immediately', 'Time Out : 1 Minute', 'Time Out : 10 Minutes', 'Time Out : 30 Minutes'], dv: 'Off', run: 'fpd', p: [49, 66], w: 'Locks the buttons after some time without a press, or at once. Hold ENABLE for three seconds to unlock them.' },
    { i: 'psp', n: 'POWER SUPPLY PREFERRED SELECT', bul: S => S.pref, t: S => [1, 2].map(n => `Power Supply ${n} (${S.pref == n ? 'Active, Preferred' : 'Inactive'})`), run: 'pref', p: [66, 95, 96], w: 'Picks the power supply that does the work. The other one waits as a backup. It needs two power supplies.' },
    { i: 'mem', n: 'FLASH MEMORY', t: ['Total : 100663296 (Free : 92934144)'], p: [66], w: 'Memory for your own files. The numbers are the example in the manual.' },
    { i: 'opt', n: 'OPTIONS', t: ['GPS BG AG SDI 3G'], sub: null, p: [66, 98, 99], w: 'The options in this unit. In the submenu, UNIQUE ID shows the number of the unit and KEY takes the option key for 3G.' },
    { i: 'hw', n: 'VERSION INFO (H/W)', t: ['V1.00 Fr:1.4 FP:1.1 PS:2.7'], p: [66], w: 'Versions of the hardware. The numbers are the example in the manual.' },
    { i: 'fw', n: 'VERSION INFO (F/W)', t: ['Version 1.1 Dec 04 15:29 2012'], p: [66, 81], w: 'Version of the software in the unit. The numbers are the example in the manual.' },
    { i: 'up', n: 'FIRMWARE UPGRADE', o: ['USB Upgrade', 'Network Upgrade'], run: 'fw', p: [67, 81, 83, 84], w: 'Puts new software in the unit. It deletes your own files, so make a backup first.' },
    { i: 'cal', n: 'CALIBRATE OVEN', t: ['Internal Frequency Calibration'], run: 'cal', ent: 1, p: [32, 33, 67], w: 'Sets the internal clock to the reference. Let the unit warm up for at least 20 minutes first. Do it at least once a year.' },
    sub('frs', 'FRAME RESET STATUS', [67], 'Shows the state of the frame resets.'),
    { i: 'dia', n: 'DIAGNOSTICS', p: [34, 42, 67, 95], w: 'Readings of voltages, temperatures, fans and lock. The copy shows the readings that the manual pictures or gives in words.', sub: [
      { i: 'tune', n: 'TUNE', t: S => [(S.lock ? 'Fine' : '').padStart(38)], p: [42], w: 'Shows Fine at the right when the clock follows GPS as steadily as it can.' },
      { i: 'ps1', n: 'POWER SUPPLY 1', t: ['Tmp Wtd: 0000677 (OK)(limit 131400)'], p: [94, 95], w: 'Hours that the power supply has worked, weighted by its temperature. The number is the example in the manual. On the SPG8000 the hours as active and backup supply come first, and the right arrow brings you here.' },
      { i: 'ps2', n: 'POWER SUPPLY 2', t: ['Tmp Wtd: 0000677 (OK)(limit 131400)'], p: [94, 95], w: 'The same for the second supply. The manual pictures only supply 1, so the number is that example.' }] },
    sub('load', 'POWER SUPPLY LOAD TEST', [67, 94], 'Tests the backup supply under load.')
  ]);

  add('ref', 'ref', 'REFERENCE', [
    { i: 'src', n: 'SOURCE', o: ['GPS Signal', 'NTSC Burst', 'NTSC Burst with 10 field ID', 'PAL Burst', 'HD Tri-Level Sync', 'CW', 'Internal'], p: [44, 46, 68], w: 'The signal that the SPG8000 follows. Internal uses its own clock. Watch the INT and EXT lamps.' },
    sub('gen', 'GENLOCK TIMING', [68], 'Moves the timing of all outputs against the reference. Not there with GPS or Internal.', { when: S => !gps(S) && !int(S) }),
    { i: 'loss', n: 'LOCK LOSS ACTION', o: ['Stay at Current Frequency', 'Use Internal Frequency'], when: S => !int(S), p: [68, 100], w: 'What to do when the reference is lost. Stay at Current Frequency switches on Stay Genlock: it holds the last good frequency.' },
    { i: 'hold', n: 'GPS HOLDOVER RECOVERY', o: ['Stay Legal', 'Jam Phase', 'Fast Slew'], when: gps, p: [68, 100], w: 'How the timing goes back to GPS when the signal returns. Stay Legal: slowly, within the limits for NTSC and PAL. Jam Phase: at once, with a jump. Fast Slew: 25 times faster than Stay Legal, without a jump.' },
    { i: 'ant', n: 'GPS ANTENNA POWER', o: ['Off', '3.3 Volt', '5 Volt'], p: [30, 41, 68], w: 'Power for the antenna over its cable. Set only the voltage that your antenna can take, or it can break.' },
    { i: 'pos', n: 'GPS POSITION', o: ['Fixed', 'Mobile'], when: gps, p: [68], w: 'Fixed for a unit that stays in one place, Mobile for a unit that moves.' },
    { i: 'acq', n: 'ACQUIRE GPS POSITION', t: ['Press ENTER to reacquire fixed pos.'], run: 'acq', ent: 1, when: gps, p: [68], w: 'Looks for the position again, for example after you moved the unit.' },
    { i: 'warn', n: 'GPS SIGNAL WARNING', t: ['6 - Locked ►--------'], when: gps, p: [50, 68], w: 'Below this signal quality the EXT lamp turns amber. The text is the example in the manual.' }
  ]);

  add('tim', 'time', 'TIME', [
    sub('tod', 'TIME OF DAY', [51, 69], 'Where the time of day comes from: the internal clock, GPS, VITC or LTC.'),
    { i: 'zone', n: 'TIME ZONE OFFSET', ed: 'zone', dv: '+00:00', p: [69], w: 'Difference between your local time and UTC. Press ENTER, change it with the arrows, and press ENTER again.' },
    sub('dst', 'DST SCHEDULE', [69], 'When summer time starts and ends.'),
    sub('prog', 'PROGRAM TIME', [51, 69], 'A second clock that you start yourself, for example at the start of a program.'),
    sub('jam', 'JAM SYNC', [69], 'Makes the time code jump to the right time at a moment that you choose.'),
    sub('leap', 'LEAP SECOND', [69], 'When to add a leap second. Only with GPS as the source.', { when: gps })
  ]);

  const rate = (id, a) => add(id, 'black', `BLACK ${a}`, [{ i: 'rate', n: 'HD TRI-LEVEL SYNC RATE', o: RATE, run: 'rate', p: [61, 71], w: `The outputs ${a.replace('-', ' to ')} must share one family of HD rates: with or without decimals. For both families at the same time you need Option BG.` }]);
  for (const n of [1, 2, 3, 4, 5]) { const g = 'bl' + n; add(g, 'black', `BLACK ${n}`, [
    { i: 'fmt', n: 'FORMAT', o: S => [...SD, ...(n == 3 ? ['CW 10 MHz'] : []), ...hd(S, n)], dv: 'NTSC', p: [35, 70], w: 'The sync signal on this output: black burst (NTSC, PAL) or HD tri-level sync.' + (n == 3 ? ' This output can also give 10 MHz.' : '') + ' The HD choices depend on HD TRI-LEVEL SYNC RATE.' },
    { i: 'fref', n: 'FIELD REFERENCE', o: OFF, when: S => isSD(S, g), p: [70], w: 'Adds a field reference to the black burst. Not for HD.' },
    sub('tim', 'TIMING', [70], 'Moves the timing of this output.'),
    sub('tc', 'TIMECODE', [70], 'Puts time code (VITC) in the black burst. Not for HD.', { when: S => isSD(S, g) }),
    ...(n == 2 ? [{ i: 'blk', n: 'BLANK ON REFERENCE UNLOCK', o: ['Disabled', 'Enabled'], p: [58, 70, 80], w: 'Switches output BLACK 2 off when the reference is lost, so that a changeover unit goes to the backup generator.' }, { i: 'dly', n: 'BLANK ON REFERENCE UNLOCK', ed: 'delay', dv: '00:00:10', p: [70], w: 'How long to wait before the output goes off. Press ENTER, change it with the arrows, and press ENTER again.' }] : [])]); if (n == 5) { rate('bl13', '1-3'); rate('bl45', '4-5'); } }

  for (const n of [1, 2, 3, 4]) add('lt' + n, 'ltc', `LTC ${n}`, [
    ...(n == 1 ? [{ i: 'io', n: 'INPUT-OUTPUT', o: ['Output (if allowed)', 'Input'], p: [43, 60, 72], w: 'LTC 1 can be an input for time code or an output.' }] : []),
    { i: 'fmt', n: 'FORMAT', o: ['30fps drop-frame', '24fps @ 23.98 Hz', '24fps', '25fps', '30fps'], dv: ['30fps drop-frame', '24fps', '30fps', '30fps drop-frame'][n - 1], p: [43, 72], w: 'The frame rate of the time code.' },
    { i: 'src', n: 'SOURCE', o: ['Time of Day', 'Program Time', 'Disable'], p: [43, 72], w: 'Which clock the time code follows.' },
    { i: 'off', n: 'OFFSET', ed: 'tc', dv: '+00:00:00:00', p: [72], w: 'Makes this time code run ahead or behind. Press ENTER, change it with the arrows, and press ENTER again.' },
    sub('tim', 'TIMING', [72], 'Moves the timing of the time code.'),
    { i: 'lev', n: 'OUTPUT LEVEL', o: Array.from({ length: 10 }, (_, i) => (i / 2 + .5).toFixed(1) + ' Volt'), dv: '2.0 Volt', p: [72], w: 'The strength of the time code signal.' }
  ]);

  const NT = ['Black Burst', 'Black Burst with Field REF', 'Black Burst with 10 Field ID', '100% Color Bars', '75% Color Bars (100% White)', 'SMPTE EG1 Color Bar', '40% Flat Field', 'Convergence', 'Pluge and Luma Reference', 'Shallow Ramp', 'NTC7 Combination', 'NTC7 Composite'], PL = ['Black Burst No Field Reference', 'Black Burst', '100% Color Bars', '75% Color Bars (100% White)', '100% Color Bar Over Red', '75% Color Bar Over Red', '40% Flat Field', 'Convergence', 'Pluge and Luma Reference', 'CCIR 17', 'CCIR 18'];
  for (const n of [1, 2]) add('cm' + n, 'cmpst', `CMPST ${n}`, [
    { i: 'fmt', n: 'FORMAT', o: SD, p: [37, 73], w: 'The TV standard of this composite output.' },
    { i: 'sig', n: 'TEST SIGNAL', o: S => S.v[`cm${n}>fmt`] == 'PAL' ? PL : NT, dv: '100% Color Bars', p: [37, 73], w: 'The test picture on this composite output. NTSC and PAL have their own lists.' },
    sub('tim', 'TIMING', [73], 'Moves the timing of this output.'), sub('tc', 'TIMECODE', [73], 'Puts time code (VITC) in the signal.')]);

  const MODE = ['HD (1920 x 1080)', 'HD (1280 x 720)', '3G-Level A (1920 x 1080)', '3G-Level A (1280 x 720)', '3G-Level A (2K x 1080)', '3G-Level B (1920 x 1080)', '3G-Level B (2K x 1080)', '3G-Level B (2xHD 1080)', '3G-Level B (2xHD 720)', 'SD'];
  for (const n of [1, 2]) { const g = 'sd' + n, m = S => S.v[g + '>mode'], g3 = S => m(S)[0] == '3', alpha = S => g3(S) && /A/.test(S.v[g + '>smp'].split(' ')[0].replace('YCbCr', '')); add(g, 'sdi', `SDI ${n}`, [
    { i: 'mode', n: 'OUTPUT MODE', h: S => `SDI ${n} : OUTPUT MODE` + (S.v[g + '>fmt'] ? ` (${S.v[g + '>fmt']})` : ''), o: MODE, run: 'mode', p: [38, 74], w: 'The kind of SDI signal. The 3G modes need Option 3G.' },
    { i: 'fmt', n: 'FORMAT', h: S => `SDI ${n} : FORMAT (${m(S).replace(/\((?:1920 x |1280 x )?/, '').replace(')', '')})`, o: S => m(S) == MODE[2] ? ['1080 50p', '1080 59.94p'] : m(S) == MODE[0] ? ['1080 59.94i', '1080 50i'] : [''], p: [38, 39, 74], w: 'Lines and frame rate. The choices depend on OUTPUT MODE. The manual gives no full list, so the copy has only the formats that it names.' },
    { i: 'smp', n: 'SAMPLE STRUCTURE / DEPTH', o: ['YCbCr 422 12b', 'YCbCrA 4224 12b', 'GBR 444 12b', 'GBR 444 10b', 'GBRA 4444 10b', 'YCbCr 444 12b', 'YCbCr 444 10b', 'YCbCrA 4444 10b'], when: g3, p: [74], w: 'How the color is sampled, and with how many bits. Only in the 3G modes.' },
    { i: 'alp', n: 'ALPHA CHANNEL DATA', o: ['Use Y/G Channel', ...Array.from({ length: 11 }, (_, i) => i * 10 + '% Flat Field')], when: alpha, p: [74], w: 'What is in the key (alpha) channel. Only for sample structures with an A.' },
    { i: 'two', n: '2xHD STREAM CONTENT', o: ['Test Signal / Test Signal', 'Test Signal / Black', 'Black / Test Signal'], when: S => /2xHD/.test(m(S)), p: [74], w: 'What each of the two HD signals in one 3G signal holds. Only in the 2xHD modes.' },
    { i: 'sig', n: 'TEST SIGNAL', p: [39, 75], w: 'The test picture. Up and down pick the kind, left and right pick the signal, ENTER sets it.', sub: null },
    sub('mov', 'MOVING PICTURE', [49, 75], 'Makes the test picture move.'), sub('ovl', 'OVERLAY', [49, 75], 'Puts text, a logo or other marks on the picture.'), sub('tim', 'TIMING', [75], 'Moves the timing of this output.'), sub('tc', 'TIMECODE', [75], 'Puts time code in the signal.'), sub('vid', 'VIDEO', [75], 'Settings of the picture.'), sub('anc', 'ANCILLARY DATA', [75], 'Extra data in the signal.'),
    { i: 'pid', n: 'SMPTE 352 PAYLOAD ID', o: ['Enable', 'Disable'], p: [75], w: 'Adds the code that tells the receiver which format this is.' },
    { i: 'sec', n: 'SECONDARY OUTPUT', o: ['Test Pattern', 'Black'], p: [57, 75], w: `What connector B gives: the same test picture as connector A, or black.` }]); }

  for (const n of [1, 2]) add('em' + n, 'embed', `EMBEDDED AUDIO ${n}`, [{ i: 'grp', n: 'Group', h: () => `EMBEDDED AUDIO ${n}`, o: ['Group 1', 'Group 2', 'Group 3', 'Group 4'], pick: 1, sub: null, p: [76], w: 'Settings of the sound channels in each group. Pick a group and press ENTER. In 3G Level B there are four groups for link A and four for link B.' }, { i: 'sec', n: 'SECONDARY OUTPUT', o: ['Tones', 'No Audio', 'Mute Audio'], p: [57, 76], w: 'The sound on connector B: the same tones, no sound channels, or silent channels.' }]);
  add('aes', 'aes', 'AES', [
    { i: 'chn', n: 'CHANNEL PARAMETERS', o: Array.from({ length: 8 }, (_, i) => 'Channel ' + (i + 1)), pick: 1, sub: null, p: [77], w: 'Settings of each sound channel, such as the tone. Pick a channel and press ENTER.' },
    { i: 'res', n: 'RESOLUTION', o: ['24 bits', '20 bits'], dv: '20 bits', p: [77], w: 'How many bits each sound sample has.' },
    { i: 'sync', n: 'AUDIO - VIDEO SYNC', o: ['Free Run', 'Frame Reset 1 (2.997 Hz)', 'Frame Reset 2 (6.250 Hz)', 'Frame Reset 3 (3.000 Hz)'], p: [77], w: 'Whether the sound frames follow one of the frame resets of the video.' },
    sub('tim', 'TIMING OFFSET', [77], 'Moves the timing of the sound outputs.'),
    { i: 'wc', n: 'AES WORD CLOCK OUTPUT', o: ['1 Volt (AC)', '5 Volt (DC)'], p: [47, 77], w: 'The level on the WORD CLK connector. With a 75 ohm end, 5 V gives only 2.5 V.' }]);

  const BTN = {}; for (const g of Object.values(G)) (BTN[g.btn] = BTN[g.btn] || []).push(g.id);
  return { G, BTN, NON, INT, RATE, SD, NT, PL, url: 'https://assets.tequipment.net/assets/1/26/Documents/TekVideo/SPG8000/spg8000_doc_3.pdf' };
})();

/* the menu list next to the practice panel */
function SPGTabs() {
  const G = SPG.G, D = { v: { 'ref>src': 'GPS Signal', 'bl13>rate': SPG.RATE[0], 'bl45>rate': SPG.RATE[0] } }, conv = (g, at, pre) => g.items.flatMap(x => { let o; try { o = typeof x.o == 'function' ? x.o(D) : x.o; } catch (e) {} const row = { n: x.i == 'dly' ? 'BLANK ON REFERENCE UNLOCK, delay' : x.n, at, what: x.w, opts: x.i == 'fmt' && /^bl/.test(g.id || '') ? [...SPG.SD, ...(g.id == 'bl3' ? ['CW 10 MHz'] : []), ...SPG.NON, ...SPG.INT] : x.i == 'sig' && /^cm/.test(g.id || '') ? [...new Set([...SPG.NT, ...SPG.PL])] : o, p: x.p, go: pre + '>' + x.i }; return [row, ...(x.sub ? conv({ items: x.sub }, at + ', ' + x.n, pre + '>' + x.i) : [])]; });
  const tab = (n, p, l) => ({ n, p: [p], items: l.flatMap(([id, at]) => conv(G[id], at, id)) });
  return [tab('STATUS', 63, [['sta', 'STATUS']]), tab('SYSTEM', 65, [['sys', 'SYSTEM']]), tab('REF', 68, [['ref', 'REF']]), tab('TIME', 69, [['tim', 'TIME']]), tab('BLACK', 70, [['bl1', 'BLACK, also for BLACK 4 and 5'], ['bl2', 'BLACK 2'], ['bl3', 'BLACK 3'], ['bl13', 'BLACK 1-3'], ['bl45', 'BLACK 4-5']]), tab('LTC', 72, [['lt1', 'LTC, also for LTC 2 to 4']]), tab('CMPST', 73, [['cm1', 'CMPST, also for CMPST 2']]), tab('SDI', 74, [['sd1', 'SDI, also for SDI 2']]), tab('EMBED', 76, [['em1', 'EMBED, also for SDI 2']]), tab('AES', 77, [['aes', 'AES']])];
}
