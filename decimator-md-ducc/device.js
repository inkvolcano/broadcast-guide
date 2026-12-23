/* Decimator Design MD-DUCC. Facts: settings sheet for firmware version 1.7 (2016). p = printed page = PDF page. What the sheet does not say about the hardware comes from the maker's brochure and is marked as such. */
{
const DS = 'https://www.markertek.com/Attachments/Specifications/Decimator/DD-DUCC-Specifications.pdf', SP = { t: 'MD-DUCC brochure', n: 'specifications', s: 'brochure', u: DS }, im = a => `https://www.markertek.com/productImage/${a}hi-res/DEC-MD-DUCC.JPG`, { SET, PINS, CN, code } = MENU;
const lights = n => 'LED1 to LED4 = ' + code(n).map(c => CN[c]).join(', '), open = n => ['Press MENU until the power LED is red.', `Press Up or Down until you are at menu ${n} (${lights(n)}).`, 'Press MENU. The power LED turns green.'];
const led = n => ({ id: 'led' + n, n: 'LED ' + n, label: 'LED' + n, g: 'menu', what: 'The four LEDs together show the menu number when the power LED is red, and the setting when it is green.' + (n == 1 ? ' In menu 0, LED1 shows what comes in on the SDI input.' : ''), ...(n == 1 ? { pos: [['Off', 'No signal'], ['Green', 'SD'], ['Red', 'HD'], ['Orange', '3G']] } : {}), p: n == 1 ? [1, 2] : [1], go: '0', k: 'status light lampje signal lock' });
const an = (n, w, t) => ({ id: 'an' + n, n: `Analogue video, ${w}`, label: 'CVBS', g: 'right', what: 'One of three analogue video outputs. Menu 2 chooses the signal. The four columns next to the socket name the four choices.', pos: [['CVBS, CVBS, CVBS', 'CVBS'], ['Y, Pb, Pr', t[0]], ['G, B, R', t[1]], ['CVBS, C, Y', t[2]]], spec: [['Connector', 'BNC']], p: [2], ref: SP, go: '2', k: 'composite component rgb yc s-video black burst analog' });
const item = (m, i) => ({ n: `${i}. ${m.n}`, what: m.what + (m.o ? m.d == null ? ' The manual marks no default.' : ` Default: ${m.o[m.d]}.` : ''), ...(m.o ? { opts: m.o.join(/,/.test(m.o.join('')) ? ' | ' : ', ') } : i ? {} : { opts: 'Off: None, Green: SD, Red: HD, Orange: 3G' }), p: m.p, go: '' + i });
const T = (n, say, m, last, o = {}) => ({ n, say, steps: [...open(m), ...[].concat(last)], c: ['menu', 'updown'], go: '' + m, p: [SET[m].p], ...o });
Guide({
 title: 'Decimator MD-DUCC', maker: 'Decimator Design', example: 'scale, flip, cvbs, tally',
 intro: 'A small converter that turns an SDI signal into another SD, HD or 3G format, and sends it out as SDI, HDMI, analogue video and separate sound. You set it with two buttons and five lights.',
 manual: { url: 'https://www.markertek.com/Attachments/Manuals/Decimator/DD-DUCC-Manual.pdf', name: 'MD-DUCC settings sheet (PDF)', date: 'firmware version 1.7, 2016', offset: 0, note: 'Page links open the maker’s own settings sheet, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the MD-DUCC (V1.1), copy at Markertek: size, power and connectors', url: DS }, { n: 'Photo of the MD-DUCC at Markertek: top and front', url: im('') }, { n: 'Photo of the top and SDI side', url: im('alternate-2/') }, { n: 'Photo of the top and HDMI side', url: im('alternate-3/') }],
 dist: 17, center: [.5, 0, 0], floor: -.88,
 views: { main: { n: 'Overview', az: -38, el: 36, d: 16.5 }, panel: { n: 'HDMI side', az: -90, el: 10, d: 13 }, top: { n: 'Top', az: 0, el: 86, d: 16 }, sdi: { n: 'SDI side', az: 90, el: 10, d: 14 }, sdia: { n: 'SDI side, angled', az: 42, el: 36, d: 17 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 16 } },
 groups: [{ id: 'menu', n: 'Buttons and lights', zoom: 6 }, { id: 'left', n: 'HDMI side', zoom: 6 }, { id: 'right', n: 'SDI side', zoom: 6 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the converter. Tap a part to read what it does. The buttons and the lights work together with the copy below.' },
 controls: [
  { id: 'menu', n: 'Menu button', label: 'MENU', g: 'menu', what: 'The red button. It switches the lights between the menu number and the setting of that menu.', p: [1], k: 'red button', try: [['Press', 'menu']] },
  { id: 'updown', n: 'Up and Down button', label: 'UP / DOWN', g: 'menu', what: 'Changes the menu number when the power LED is red, and the setting when it is green. The top has one name, UP / DOWN, for one black control.', p: [1], k: 'plus minus change', try: [['Up', 'up'], ['Down', 'down']] },
  { id: 'power', n: 'Power LED', label: 'POWER LED', g: 'menu', what: 'Shows what the other four LEDs mean, and whether a change is saved.', pos: [['Red', 'LED1 to LED4 show the menu number'], ['Green', 'LED1 to LED4 show the setting'], ['Flashing', 'A setting was changed. It is saved after 5 seconds without another change']], warn: 'Wait until the flashing stops before you switch the unit off. A change is only saved then.', p: [1], k: 'light lampje' },
  ...[1, 2, 3, 4].map(led),
  { id: 'dc', n: 'Power socket', label: '+5V to +24V DC', g: 'left', what: 'Takes the power supply that comes with the unit.', spec: [['Voltage', '5 to 24 V DC, about 5 W'], ['Plus', 'Centre pin'], ['Type', 'Locking']], ref: SP, k: 'dc psu adapter' },
  { id: 'gpi', n: 'GPI socket', label: 'GPI', g: 'left', what: 'For tallies in the picture. Connect a pin to ground to switch its tally on. The border ends at the safe action lines: move those to move the border.', pos: PINS.map(([p, n, w]) => ['Pin ' + p, w]), spec: [['Connector', 'RJ-45'], ['Serial', 'RS422/RS485']], p: [8], ref: SP, k: 'rj45 tally contact closure rs422 rs485 pinout border' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer and for firmware updates. The program is called USB Control Software.', p: [1], ref: SP, k: 'update firmware' },
  { id: 'audl', n: 'Audio output, left or AES 1', label: 'LEFT / AES 1', g: 'left', what: 'Sound taken out of the SDI signal: the left channel as analogue sound, or AES 1 as digital sound.', spec: [['Connector', 'RCA'], ['Analogue', 'Unbalanced']], p: [2], ref: SP, go: '3', k: 'cinch audio de-embed spdif' },
  { id: 'audr', n: 'Audio output, right or AES 2', label: 'RIGHT / AES 2', g: 'left', what: 'Sound taken out of the SDI signal: the right channel as analogue sound, or AES 2 as digital sound.', spec: [['Connector', 'RCA'], ['Analogue', 'Unbalanced']], p: [2], ref: SP, go: '3', k: 'cinch audio de-embed spdif' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUTPUT', g: 'left', what: 'Sends out the picture as HDMI or DVI.', spec: [['Audio', 'None, 2 or 8 channels, chosen in menu 1']], p: [2], ref: SP, go: '1', k: 'monitor dvi' },
  { id: 'sdiin', n: 'SDI input', label: '3G/HD/SD SDI INPUT', g: 'right', what: 'The signal that is converted. The unit finds the format by itself.', spec: [['Connector', 'BNC'], ['Cable length', 'Up to 400 m SD, 200 m HD or 100 m 3G, with Belden 1694A']], p: [2], ref: SP, go: '0', k: 'camera source' },
  { id: 'loop', n: 'Loop output', label: 'ACTIVE LOOP OUTPUT', g: 'right', what: 'Passes the signal of the SDI input on. The line printed on the top joins the two.', spec: [['Connector', 'BNC']], ref: SP, k: 'loop through doorlussen' },
  ...[1, 2].map(n => ({ id: 'sdi' + n, n: 'SDI output ' + n, label: '3G/HD/SD SDI OUTPUT', g: 'right', what: 'Sends out the converted picture, with the sound of the input delayed to match. Both SDI outputs have the same name on the unit.', spec: [['Connector', 'BNC'], ['3G', 'Level A or level B, chosen in menu 5']], p: [3], ref: SP, go: '7' })),
  an(1, 'rear', ['Y', 'G', 'CVBS']), an(2, 'middle', ['Pb', 'B', 'C']), an(3, 'front', ['Pr', 'R', 'Y'])
 ],
 tasks: [
  T('Convert to another format', 'scale, up convert, down convert, cross convert, 1080p to 1080i, 720p, resolution, omzetten', 7, ['Press Up or Down until the LEDs show the format you want.', 'Go to menu 6 in the same way and choose On, so LED1 is green.'], { p: [3] }),
  T('Get composite or component video', 'cvbs, analogue monitor, rgb, y c, s-video, analoog', 2, ['Press Up or Down for the signals you want. Off is three times CVBS, green Y, Pb, Pr, red G, B, R and orange CVBS, C, Y.', 'For CVBS, the output format must be 487i or 576i.'], { c: ['an1', 'an2', 'an3'] }),
  T('Take the sound out of the SDI signal', 'de-embed, audio output, aes, analogue audio, geluid', 3, ['Choose Analogue (LED1 off) or AES/EBU (LED1 green).', 'Go to menu 4 and choose the group and pair.'], { c: ['audl', 'audr'] }),
  T('Change the level of the analogue sound', 'audio too loud, too soft, dbu, volume, geluidsniveau', 28, 'Press Up or Down until the LEDs show the level you want.'),
  T('Get sound on HDMI', 'no audio on monitor, dvi, embedded audio, geen geluid', 1, 'Choose one of the HDMI types with 2 or 8 channels. The default, DVI, passes no sound.', { c: ['hdmiout'] }),
  T('Fix a stretched picture', 'aspect ratio, 4:3, 16:9, letterbox, pillarbox, uitgerekt beeld', 9, ['This is the menu for SD to HD. Menu 8 is for SD to SD, 10 for HD to SD and 11 for HD to HD.', 'Press Up or Down until the shape is right.'], { p: [4, 5] }),
  T('Flip the picture', 'mirror, rotate, upside down, spiegelen, ondersteboven', 13, 'Choose On, so LED1 is green. Menu 14 flips the picture vertically.'),
  T('Show audio meters', 'vu meter, ppm, sound level, geluidsmeter', 20, 'Choose On, so LED1 is green. Menus 21, 22 and 23 do this for audio groups 2, 3 and 4.'),
  T('Show safe areas and a centre cross', 'safe title, safe action, graticules, hulplijnen', 16, 'Choose On, so LED1 is green. Menu 17 is for safe title, menu 18 for the centre cross.'),
  T('Take the input format text off the picture', 'text on screen, format display, tekst weg', 15, 'Press Up or Down until LED1 is off.'),
  T('Send 3G as level B', '3g level a, no picture on 3g monitor', 5, 'Press Up or Down until LED1 is green.'),
  { n: 'Show a tally in the picture', say: 'on air, red border, contact closure, rood lampje', steps: ['Connect a pin of the GPI socket to pin 8, ground.', 'Pins 1, 2 and 3 give a green, red or blue block, pins 6 and 7 a green or red border.'], c: ['gpi'], p: [8] },
  T('See if a signal comes in', 'no signal, input status, lock, geen signaal', 0, 'Look at LED1. Off means no signal, green SD, red HD and orange 3G.', { c: ['led1'] })
 ],
 menus: { title: 'The menus and their lights', intro: 'A working copy of the buttons and the lights. Press the buttons, or choose a setting to jump to it. The model above shows the same lights.', frame: 'menu.html',
  tabs: [[0, 7], [8, 14], [15, 23], [24, 30]].map(([a, b]) => ({ n: `Menus ${a} to ${b}`, p: SET[a].p, items: SET.slice(a, b + 1).map((m, i) => item(m, a + i)) })) },
 modelNote: 'Built to the maker’s published size. The top, the front, the HDMI side and the SDI side follow photos of the MD-DUCC. The photos do not show the rear and the underside, so those are blank and marked.',
 unsure: ['The positions of the printing and connectors are measured from angled photos. They can be off by about 1 mm.', 'The HDMI side is only pictured at a sharp angle. The shape of the UP / DOWN button and the inside of the GPI socket are read from that photo.', 'The colours of the lights are drawn brighter than a photo can show; the photos show the unit switched off.'],
 gaps: [
  'I found the maker’s settings sheet and brochure, but no full manual. The sheet describes the menus and the GPI pins, not the connectors.',
  'For the settings that are only on or off, and for Analogue Video Output, the sheet marks no default. The practice copy starts those without a choice.',
  'The sheet does not say whether Up goes to the next or the previous line, or what happens at the end of a list. In the practice copy, Up goes to the next line and the list stops at its ends.',
  'The photos show one black control for UP / DOWN. How it moves is not described.',
  'Input Status: the sheet says that the button is disabled there, but not which button. It also does not say what the lights show right after power on.',
  'Load Defaults: the sheet names this menu, but does not say how to start it.',
  'Auto Save: the sheet does not say how to save when it is off.',
  'The sheet does not explain the short names for the picture shapes, such as FS, LB, CC, PB and ZM.',
  'Audio Output Type: the sheet does not say which sound goes to AES 1 and which to AES 2.',
  'Audio Bar Scale: the sheet prints IEC 2b for EBU, DIN and NORDIC alike. This guide lists what is printed.',
  'The GPI page is called Configuration 1 (Tallies). The sheet has no other configuration.',
  'The brochure also lists things such as meter transparency, colours and the text itself. They are not in the menus. The USB Control Software is not described.',
  'The maker’s logo and the HDMI logo on the top are left out.'
 ],
 build: k => MDDucc(k)
});
}
