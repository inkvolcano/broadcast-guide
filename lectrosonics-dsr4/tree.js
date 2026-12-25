/* The menu of the DSR4 (manual pages 7 to 14, map on pages 8 and 9): [id, name, choices, start value, pages, what it does]. */
const D4M = [
 ['RF Setup', [7, 12], [
  ['smart', 'Smart Tune', 'Rx 1, Rx 2, Rx 3, Rx 4', '', [7, 10], 'Scans the range you choose and puts the receiver on a frequency with little or no signal. After that you can send the frequency to the transmitter by infrared.'],
  ['freq', 'Frequency', 'Receiver, group, name, MHz, kHz; in Hybrid modes also block and hex code', '', [10], 'Sets the frequency by hand, or picks one from a group. UP and DOWN together for about 1 second bring you here from any menu.'],
  ['scan', 'Scan', '', '', [10, 11], 'Shows all signals around you as a graph. All four receivers scan at the same time, each a quarter of the range.'],
  ['clear', 'Clear Scan Data', '', '', [8, 11], 'Clears the scan results.'],
  ['group', 'Group Edit', 'Groups u, v, w, x; 32 entries each', '', [8, 11], 'Adds, changes or deletes entries in a group. An entry holds a frequency, a name of up to 8 characters and a compat mode.'],
  ['div', 'Diversity', 'Switch, Vector Pair, Frequency (Operate, Calibrate)', 'Switch', [5, 11], 'Switch keeps four separate channels. Vector Pair uses two receivers for one audio channel. Frequency uses two receivers and two transmitters on different frequencies for one audio channel.'],
  ['pilot', 'Pilot Bypass', 'OFF, ON', 'OFF', [8, 11, 12], 'Off: audio passes only with a pilot tone. On: no pilot tone needed, but without a transmitter you hear loud noise. Only in Hybrid modes.'],
  ['tx', 'TxInfo', 'Block, Step', '', [8, 12], 'The tuning range and the step of the transmitter on each channel. Smart Tune uses the range.']]],
 ['Audio Setup', [12], [
  ['lvl', 'Audio Level', '−50 to +7 dBu in steps of 1 dB', '', [5, 12], 'Output level of each channel. With AES3 there is nothing to set.'],
  ['tone', 'Test Tone', 'Level −48 to 0 dBu in steps of 6 dB; 100 Hz to 20 kHz', '', [12], 'Sends a tone to all 4 channels, to match the level of the connected equipment.'],
  ['out', 'Output Type', 'AES3, ANLG', '', [6, 8, 12], 'Digital or analog outputs, per pair.'],
  ['nr', 'Smart NR', 'Off, Norm, Full', 'Off in digital modes, Normal in Hybrid modes', [5, 8, 12], 'Removes hiss. Normal takes away most hiss of the microphone preamp. Full takes away most hiss of nearly any source.'],
  ['tb', 'Talkback', 'Off, Override, Mix, TB Only', '', [12], 'What happens with the talkback of the transmitter. Only in digital modes.'],
  ['pol', 'Polarity', 'POS, NEG', '', [8, 12], 'Audio polarity of each channel.']]],
 ['Compat Mode', [12], [
  ['compat', 'Compat Mode', 'D2, HDM, Duet Ch 1, Duet Ch 2, DCHX Ch 1, DCHX Ch 2, NA Hybrid, NU Hybrid, EU Hybrid, JA Hybrid', '', [5, 12], 'Must match the transmitter. D2 and HDM are mono digital, Duet is stereo digital, DCHX is encrypted stereo, and Hybrid is for the Digital Hybrid Wireless transmitters.']]],
 ['IR & Keys', [12, 13], [
  ['sfreq', 'Send Freq', 'Rx 1 to Rx 4', '', [12], 'Sends the frequency of one channel to the transmitter by infrared.'],
  ['sall', 'Send All', 'Rx 1 to Rx 4', '', [12], 'Sends frequency, channel name and talkback state. Only in digital modes.'],
  ['gfreq', 'Get Freq', 'Rx 1 to Rx 4', '', [13], 'Takes the frequency from the transmitter. Only in digital modes.'],
  ['gall', 'Get All', 'Rx 1 to Rx 4', '', [13], 'Takes frequency, talkback state and channel name from the transmitter. Only in digital modes.'],
  ['gsync', 'Group Sync', 'Group u, v, w, x; Send, Get', '', [13], 'Sends a tuning group to another device or takes one from it: DSR4, DCHR, DBSM, DBSMD, DPR, DCR822 or DPR-A.'],
  ['ktype', 'Key Type', 'Universal, Shared, Standard, Volatile', 'Universal', [13], 'Who can share an encryption key. Universal works at once with all encryption-capable Lectrosonics devices. The others need a key that you make here.'],
  ['mkey', 'Make Key', 'Yes, No', '', [13], 'Makes a new key. Not needed for the Universal type.'],
  ['skey', 'Send Key', '', '', [13], 'Sends the key to the transmitter by infrared.']]],
 ['Settings', [13, 14], [
  ['lock', 'Lock/Unlock', 'Locked, Unlocked', '', [13], 'Locked: you can look through the menus but not change anything or switch off. It stays locked without power.'],
  ['light', 'Backlight', 'Always on, 30 Seconds, 5 Seconds', '', [6, 13], 'How long the display stays lit after the last press.'],
  ['rx', 'RX On/Off', 'ON, OFF', '', [14], 'Switches a receiver channel off to save power, about 180 mW per channel.'],
  ['btype', 'TXBat Type', 'LB50, AAalk, 9VLth and more', '', [9, 14], 'The battery in the transmitter of each channel. The manual shows LB50, AAalk and 9VLth, but has no full list.'],
  ['btime', 'TXBat Timer', 'Time, alert', '', [9, 14], 'How long the transmitter battery has been in use. MENU/SEL with UP sets it back.'],
  ['bicon', 'TXBat Icon', 'BAR, VOLT, TIME', '', [9, 14], 'How the transmitter battery is shown.'],
  ['auto', 'Auto On', 'Enabled, Disabled', '', [14], 'Enabled: the receiver starts as soon as it gets power.'],
  ['loc', 'Locale', 'NA, EU, AU', 'NA', [14], 'NA keeps the range 608 to 614 MHz closed. EU opens the whole band. AU starts at 520 MHz on the A1B1 model.'],
  ['def', 'Default', 'No, Yes', '', [9, 14], 'Back to the factory settings.'],
  ['about', 'About', '', '', [9, 14], 'Band, firmware versions and serial number.']]]];
const D4TABS = () => D4M.map(([n, p, L]) => ({ n, p, items: L.map(([id, n, opts, def, p, d]) => ({ n, opts, def: def || undefined, p, what: d, go: id })) }));
