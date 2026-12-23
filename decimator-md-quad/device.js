/* Decimator Design MD-QUAD version 3. Facts: hardware manual for firmware version 2.0 (2014). p = printed page; the PDF page is one higher. */
{
const DS = 'https://www.markertek.com/Attachments/Specifications/Decimator/DEC-MD-QUAD_Data_Sheet.pdf', SP = { t: 'MD-QUAD V3 data sheet', n: 'specifications', s: 'data sheet', u: DS }, im = a => `https://www.markertek.com/productImage/${a}hi-res/DEC-MD-QUAD.JPG`, { SET, all, HEX, PINS } = MENU;
const turn = (m, n) => m ? ['Turn MENU to 1 and press BUTTON until only LED4 is green. This opens menu subset 1.', `Turn MENU to ${n}.`] : [`Turn MENU to ${n}. This is for menu subset 0, the default.`];
const led = n => ({ id: 'led' + n, n: 'LED ' + n, label: 'LED' + n, g: 'left', what: `With MENU at 0 it shows what comes in on SDI input ${n}. At the other positions the four LEDs together show the setting.`, pos: [['Off', 'No signal'], ['Green', 'SD'], ['Red', 'HD'], ['Orange', '3G']], p: [1], go: 'x|0', k: 'status light lampje' });
const input = n => ({ id: 'in' + n, n: 'SDI input ' + n, label: '3G/HD/SD SDI INPUT ' + n, g: 'right', what: `Video source ${n}, SD, HD or 3G. The manual calls it Video Source ${n} in the settings.`, spec: [['Connector', 'BNC']], p: [1], ref: SP, go: 'x|0', k: 'camera source' });
const item = (m, r) => { const s = SET[m + '|' + r], run = s.o.length > 12; return { n: `${HEX[r]}. ${s.n}`, what: `${s.what} Default: ${s.o[s.d]}.`, opts: r == 7 && !m ? s.o.slice(0, 8).map((o, i) => `${i + 1}: ${o}`).join(', ') + ', 9 to 30: Custom, 31: Top to Bottom, 32: Left to Right' : s.o.join(run || !/,/.test(s.o.join('')) ? ', ' : ' | '), p: s.p, go: m + '|' + r }; };
Guide({
 title: 'Decimator MD-QUAD', maker: 'Decimator Design', example: 'tally, test pattern, 3G level B, umd',
 intro: 'A small multiviewer, version 3, that puts up to four SDI sources in one picture on an SDI and an HDMI output. You set it with a dial, one button and four lights.',
 manual: { url: 'https://www.markertek.com/Attachments/Manuals/Decimator/DEC-MD-QUAD_User-Manual.pdf', name: 'MD-QUAD hardware manual (PDF)', date: 'version 3, firmware version 2.0, 2014', offset: 1, note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design data sheet for the MD-QUAD V3 (V1.1), copy at Markertek: size, power and connectors', url: DS }, { n: 'Photo of the MD-QUAD at Markertek: top, front and SDI side', url: im('') }, { n: 'Photo of the SDI side', url: im('alternate-2/') }, { n: 'Photo of the HDMI side', url: im('alternate-3/') }],
 dist: 17, center: [.5, 0, 0], floor: -1,
 views: { main: { n: 'Overview', az: -38, el: 36, d: 15.5 }, panel: { n: 'HDMI side', az: -90, el: 10, d: 12 }, top: { n: 'Top', az: 0, el: 86, d: 14 }, sdi: { n: 'SDI side', az: 90, el: 10, d: 13 }, sdia: { n: 'SDI side, angled', az: 42, el: 36, d: 15.5 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 14 } },
 groups: [{ id: 'menu', n: 'Dial and button', zoom: 6 }, { id: 'left', n: 'HDMI side', zoom: 6 }, { id: 'right', n: 'SDI side', zoom: 6 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the multiviewer. Tap a part to read what it does. The dial, the button and the lights work together with the copy below.' },
 controls: [
  { id: 'menu', n: 'Menu dial', label: 'MENU', g: 'menu', what: 'Chooses the setting. It has 16 positions, 0 to 9 and A to F. There are two lists of settings, menu subset 0 and 1. The manual calls this dial the rotary.', pos: [['0', 'Input status'], ['1', 'Menu subset'], ['2 to D, and F', 'A setting, see the menus below'], ['E', 'Reset all settings with the button']], p: [1, 5], go: 'x|0', k: 'rotary switch encoder draaiknop', try: [['Turn left', 'ccw'], ['Turn right', 'cw']] },
  { id: 'button', n: 'Button', label: 'BUTTON', g: 'menu', what: 'Steps to the next choice of the setting that the MENU dial points at.', pos: [['MENU at 0', 'Does nothing'], ['MENU at E', 'Puts all settings back to their defaults']], warn: 'With MENU at E, one press resets everything.', p: [1, 5], try: [['Press', 'btn']] },
  ...[1, 2, 3, 4].map(led),
  { id: 'power', n: 'Power LED', label: 'POWER LED', g: 'left', what: 'Shows that the unit has power, and whether your changes are saved.', pos: [['Green', 'Settings are saved'], ['Red', 'A setting was changed and is not saved yet']], p: [1], k: 'light lampje' },
  { id: 'dc', n: 'Power socket', label: '+5V to +24V DC', g: 'left', what: 'Takes the power supply that comes with the unit.', spec: [['Voltage', '5 to 24 V DC, 6 W'], ['Plus', 'Centre pin'], ['Type', 'Locking']], ref: SP, k: 'dc psu adapter' },
  { id: 'gpi', n: 'GPI socket', label: 'GPI', g: 'left', what: 'For tallies and remote switching. Connect a pin to ground to switch its function on. Pins 4 and 5 are a serial input for changing names (UMD) and tallies. The setting GPI Configuration chooses what the other pins do.', pos: PINS[0].map(([p, n, w], i) => ['Pin ' + p, w == PINS[1][i][2] ? w : `Table 0: ${w}. Table 1: ${PINS[1][i][2]}`]), spec: [['Connector', 'RJ-45'], ['Serial', 'RS422/485']], p: [6, 7], ref: SP, go: '1|6', k: 'rj45 tally remote contact closure umd rs422 rs485 pinout' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer and for updates. The program is called USB Control Software.', p: [1], ref: SP, k: 'update firmware' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUTPUT', g: 'left', what: 'Sends out the multiviewer or one source.', spec: [['Connector', 'HDMI Type A'], ['Audio', 'None, 2 or 8 channels, chosen with HDMI Output Type']], p: [1], ref: SP, go: '0|2', k: 'monitor' },
  ...[1, 2, 3, 4].map(input),
  { id: 'sdiout', n: 'SDI output', label: '3G/HD/SD SDI OUTPUT', g: 'right', what: 'Sends out the multiviewer or one source.', spec: [['Connector', 'BNC'], ['3G', 'Level A or B']], p: [1, 6], ref: SP, go: '0|3' }
 ],
 tasks: [
  { n: 'Show one source full screen', say: 'single view, solo, switch input, volledig scherm, bron kiezen', steps: [...turn(0, 3), 'Press BUTTON until only the LED of that source is green. Four green LEDs mean the multiviewer.'], c: ['menu', 'button'], go: '0|3', p: [1] },
  { n: 'Show two or three sources instead of four', say: 'split screen, number of windows, dual view, minder vensters', steps: [...turn(0, 6), 'Press BUTTON until the LEDs show the number of windows you want.', 'Turn MENU to 7 to choose the arrangement.'], c: ['menu', 'button'], go: '0|6', p: [2, 3] },
  { n: 'Change the output format', say: 'resolution, frame rate, 1080p, 720p, formaat', steps: [...turn(0, 5), 'Press BUTTON until the LEDs show the format you want.'], c: ['menu', 'button'], go: '0|5', p: [2] },
  { n: 'Hear the sound of another source', say: 'audio source, embedded audio, geluid', steps: [...turn(0, 4), 'Press BUTTON until the LED of that source is green.'], c: ['menu', 'button'], go: '0|4', p: [2] },
  { n: 'Show audio meters for one source', say: 'vu meter, ppm, sound level, geluidsniveau', steps: [...turn(0, 8), 'Press BUTTON until only the LED of that source is green. All LEDs off means all inputs.', 'Turn MENU to A.', 'Press BUTTON until the LEDs show the meters you want.'], c: ['menu', 'button'], go: '0|10', p: [3, 4] },
  { n: 'Show the names in the picture', say: 'umd, source name, label, naam in beeld', steps: [...turn(0, 8), 'Press BUTTON until the LEDs show the inputs you want. All LEDs off means all inputs.', 'Turn MENU to 9.', 'Press BUTTON until LED1 is green.'], c: ['menu', 'button'], go: '0|9', p: [3] },
  { n: 'Send out a test pattern', say: 'colour bars, test signal, smpte, kleurenbalk, testbeeld', steps: [...turn(0, 13), 'Press BUTTON until the LEDs show the pattern you want.', 'Turn MENU to F.', 'Press BUTTON until LED1 is green.'], c: ['menu', 'button'], go: '0|13', p: [4, 5] },
  { n: 'Send out a test tone', say: '1 khz, tone, testtoon, line up audio', steps: [...turn(0, 12), 'Press BUTTON until the LEDs show the tone you want.'], c: ['menu', 'button'], go: '0|12', p: [4] },
  { n: 'See if a source comes in', say: 'no signal, input status, lock, geen signaal', steps: ['Turn MENU to 0.', 'Look at the LED of that input. Off means no signal, green SD, red HD and orange 3G.'], c: ['menu', 'led1'], go: 'x|0', p: [1] },
  { n: 'Take the input format text off the picture', say: 'text on screen, format display, tekst weg', steps: [...turn(1, 4), 'Press BUTTON until LED1 is off.'], c: ['menu', 'button'], go: '1|4', p: [1, 6] },
  { n: 'Send 3G as level B', say: '3g level a, no picture on 3g monitor', steps: [...turn(1, 7), 'Press BUTTON until LED1 is green.'], c: ['menu', 'button'], go: '1|7', p: [1, 6] },
  { n: 'Go back to the default settings', say: 'factory reset, fabrieksinstellingen', steps: ['Turn MENU to E.', 'Press BUTTON.'], c: ['menu', 'button'], go: 'x|14', p: [5] }
 ],
 menus: { title: 'The menu dial and its settings', intro: 'A working copy of the dial, the button and the lights. Turn the dial, press the button, or choose a setting to jump to it. The model above follows.', frame: 'menu.html',
  tabs: [{ n: 'Both subsets', p: 1, items: [0, 1, 14].map(r => ({ n: `${HEX[r]}. ${all[r].n}`, what: all[r].what + (r == 1 ? ' Default: 0.' : ''), ...(all[r].o ? { opts: all[r].o.join(', ') } : {}), p: all[r].p, go: 'x|' + r })) },
   { n: 'Menu subset 0', p: 1, items: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15].map(r => item(0, r)) }, { n: 'Menu subset 1', p: 6, items: [2, 3, 4, 5, 6, 7].map(r => item(1, r)) }] },
 modelNote: 'Built to the maker’s published size. The top, the front, the HDMI side and the SDI side follow photos of the MD-QUAD version 3. The photos do not show the rear and the underside, so those are blank and marked.',
 unsure: ['The positions of the printing and connectors are measured from angled photos. They can be off by about 1 mm.', 'The colours of the lights are drawn brighter than a photo can show; the photos show the unit switched off.', 'The length of the SDI sockets is read from one photo.'],
 gaps: [
  'The data sheet says that a menu appears in the picture when you turn the dial. Neither the manual nor the data sheet pictures it, so it is not shown.',
  'The manual says that the button toggles the setting, but not in which order. The practice copy follows the order of the tables and starts again after the last choice.',
  'The manual does not say how long the power LED stays red after a change. The practice copy uses 3 seconds.',
  'GPI Configuration is called 1 and 2 in the settings on page 6, and 0 and 1 in the pin tables on page 7. This guide takes them in the same order.',
  'With all inputs selected, the manual does not say what the lights show when the inputs have different settings.',
  'Menu subset 1 has no settings at positions 8, 9, A, B, C, D and F. The manual calls them reserved.',
  'The manual does not draw the layouts, and it does not describe how to make the custom layouts 9 to 30.',
  'The manual does not say what format goes out when you choose one source instead of the multiviewer. The data sheet speaks of a pass-through mode.',
  'The USB Control Software, the serial commands and the pin numbers on the GPI socket itself are not described.',
  'What to look for on an older MD-QUAD: this manual is for version 3 only, with serial numbers that start with MQC.',
  'The slot above the dial is not described in the manual. The maker’s logo and the HDMI logo are left out.'
 ],
 build: k => MDQuad(k)
});
}
