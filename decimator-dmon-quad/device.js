/* Decimator Design DMON-QUAD. Facts: hardware manual for firmware version 1.0 (2017). p = printed page; the PDF page is one higher. */
{
const SP = { t: 'DMON-QUAD specification table', n: 'specifications', s: 'table', u: 'https://www.markertek.com/productImage/alternate-4/hi-res/DEC-DMON-QUAD.JPG' }, im = a => `https://www.markertek.com/productImage/${a}hi-res/DEC-DMON-QUAD.JPG`;
const input = n => ({ id: 'in' + n, n: 'SDI input ' + n, label: '3G/HD/SD SDI INPUT ' + n, g: 'right', what: `SDI source ${n}, SD, HD or 3G. The unit finds the format by itself, and the inputs do not have to be in sync. At the factory setting it is shown in window ${n}.`, spec: [['Connector', 'BNC'], ['3G', 'Level A and level B']], p: [1, 5], go: 'r|w' + n, k: 'camera source' });
Guide({
 title: 'Decimator DMON-QUAD', maker: 'Decimator Design', example: 'tally, flip a window, umd, layout',
 intro: 'A small multiviewer that puts up to four SDI sources in one picture, with names, tallies and audio meters, on an SDI and an HDMI output.',
 manual: { url: 'https://www.markertek.com/Attachments/Manuals/Decimator/DMON-QUAD-Manual.pdf', name: 'DMON-QUAD hardware manual (PDF)', date: 'firmware version 1.0, 2017', offset: 1, note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Specification table of the DMON-QUAD at Markertek: size, power and connectors', url: SP.u }, { n: 'Photo of the DMON-QUAD at Markertek: top and printing', url: im('') }, { n: 'Photo of the HDMI side', url: im('alternate-2/') }, { n: 'Photo of the SDI side', url: im('alternate-3/') }],
 dist: 17, center: [0, 0, 0], floor: -1.13,
 views: { main: { n: 'Overview', az: -24, el: 42, d: 16 }, top: { n: 'Top', az: 0, el: 86, d: 15 }, hdmi: { n: 'HDMI side', az: -90, el: 8, d: 13 }, hdmia: { n: 'HDMI side, angled', az: -50, el: 30, d: 16 }, sdi: { n: 'SDI side', az: 90, el: 8, d: 13 }, sdia: { n: 'SDI side, angled', az: 50, el: 30, d: 16 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 15 } },
 groups: [{ id: 'menu', n: 'Screen and buttons', zoom: 7 }, { id: 'left', n: 'HDMI side', zoom: 6 }, { id: 'right', n: 'SDI side', zoom: 6 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the multiviewer. Tap a part to read what it does. The four buttons work: the small screen on the model follows.' },
 controls: [
  { id: 'lcd', n: 'Screen', g: 'menu', what: 'Four lines. In a menu, the top line is the main menu, the second line the setting in it, the third line its value.', pos: [['S in the top right corner', 'You changed something that is not saved yet. It goes away when the change is saved after 10 seconds'], ['1: to 4: in Input Status', 'Format on SDI inputs 1 to 4']], warn: 'Do not switch the unit off while the S is on the screen.', p: [2], go: 's' },
  { id: 'left', n: 'Left button', label: '◀', g: 'menu', what: 'Moves one menu or setting to the left. Inside a sub-menu it changes the value.', pos: [['In a list, such as MV Layout', 'The choice before'], ['In Yellow Start and Green Start', 'Raises the level']], p: [2, 4, 10], k: 'previous', try: [['Press', 'left']] },
  { id: 'right', n: 'Right button', label: '▶', g: 'menu', what: 'Moves one menu or setting to the right. Inside a sub-menu it changes the value.', pos: [['In a list, such as MV Layout', 'The next choice'], ['In Yellow Start and Green Start', 'Lowers the level']], p: [2, 4, 10], k: 'next', try: [['Press', 'right']] },
  { id: 'back', n: 'Back button', label: 'BACK', g: 'menu', what: 'Leaves a sub-menu or goes back to the main menu.', pos: [['Press twice', 'Always returns to the main menu']], p: [2, 3], try: [['Press', 'back'], ['Press twice', 'back', 'back']] },
  { id: 'enter', n: 'Enter button', label: 'ENTER', g: 'menu', what: 'Goes into the menu. On a setting it steps to the next choice, or opens the sub-menu of that setting. Changes work at once.', p: [2, 3], try: [['Press', 'enter']] },
  { id: 'gpi', n: 'GPI socket', label: 'GPI', g: 'left', what: 'For tallies and remote switching. Connect a pin to ground to switch its function on. Pins 4 and 5 are a serial input for changing names (UMD) and tallies. GPI Mode chooses what the other pins do.', pos: MENU.PINS[0].map(([p, n, w], i) => [`Pin ${p}`, w == MENU.PINS[1][i][2] ? w : `Mode 00: ${w}. Mode 01: ${MENU.PINS[1][i][2]}`]), spec: [['Connector', 'RJ-45'], ['Serial', 'RS422/485']], p: [1, 11], go: 'g|gpi', k: 'rj45 tally remote contact closure umd rs422 rs485 pinout' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUTPUT', g: 'left', what: 'Sends out the multiviewer or one window. It always carries the same choice as the SDI output.', pos: [['HD 1280x720p24 and p23.98', 'Do not work on this output']], spec: [['Connector', 'HDMI Type A'], ['Audio', '2 or 8 channels, chosen with HDMI Output Type']], p: [1, 3], go: 'c|type', k: 'monitor' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer and for firmware updates.', p: [1], k: 'update firmware usb control panel' },
  { id: 'dc', n: 'Power socket', label: '+5V to +32V DC', g: 'left', what: 'Takes the power supply that comes with the unit. The metal thread locks the plug.', spec: [['Voltage', '5 to 32 V DC'], ['Plus', 'Centre pin']], p: [1], ref: SP, k: 'dc psu adapter' },
  ...[1, 2, 3, 4].map(input),
  { id: 'sdiout', n: 'SDI output', label: '3G/HD/SD SDI OUTPUT', g: 'right', what: 'Sends out the multiviewer or one window. It always carries the same choice as the HDMI output.', spec: [['Connector', 'BNC'], ['3G', 'Level A, or level B with 3G Output is B']], p: [1, 3, 5], go: 'c|out' }
 ],
 tasks: [
  { n: 'Show one source full screen', say: 'single view, solo, switch input, full screen, volledig scherm, bron kiezen', steps: ['Go to Control and press ENTER.', 'Press ▶ to Output Select and press ENTER.', 'Choose the window with ◀ and ▶.', 'Press BACK when you are done.'], c: ['hdmiout', 'sdiout'], go: 'c|out', p: [3] },
  { n: 'Show two or three sources instead of four', say: 'split screen, number of windows, dual view, minder vensters', steps: ['Go to Control and press ENTER.', 'Press ▶ to MV Windows and press ENTER.', 'Choose the number of windows with ◀ and ▶.', 'Press BACK, then choose the arrangement in MV Layout.'], go: 'c|win', p: [3, 4] },
  { n: 'Put another input in a window', say: 'route, swap cameras, wissel, change source order', steps: ['Go to Routing and press ENTER.', 'Press ▶ to the window you want to change and press ENTER.', 'Choose the input with ◀ and ▶.', 'Press BACK when you are done.'], go: 'r|w1', p: [5] },
  { n: 'Change the output format', say: 'resolution, frame rate, 1080p, 720p, formaat, monitor shows nothing', steps: ['Go to Control and press ENTER.', 'Press ▶ to MV Output Format and press ENTER.', 'Choose the format with ◀ and ▶.', 'Press BACK when you are done.'], go: 'c|fmt', p: [3] },
  { n: 'Hear the sound of another source', say: 'audio source, sound, embedded audio, geluid', steps: ['Go to Control and press ENTER.', 'Press ▶ to MV Audio Source and press ENTER.', 'Choose the window with ◀ and ▶.', 'Press BACK when you are done.'], go: 'c|aud', p: [4] },
  { n: 'Connect tally lights', say: 'tally, on air, red light, gpi, contact closure, rood lampje', steps: ['Leave GPI Mode at 00.', 'On the GPI socket, connect pin 1, 2, 3 or 6 to ground for windows 1, 2, 3 or 4. Pin 8 is the ground.', 'In Control, choose Border or Tally Boxes at Apply Tally to.'], c: ['gpi'], go: 'g|gpi', p: [5, 11] },
  { n: 'Switch the outputs with external buttons', say: 'remote switching, gpi, relay, afstandsbediening', steps: ['In GPI, set GPI Mode to 01.', 'On the GPI socket, connect pin 1, 2, 3 or 6 to ground for windows 1, 2, 3 or 4, and pin 7 for the multiviewer. Pin 8 is the ground.'], c: ['gpi'], go: 'g|gpi', p: [11] },
  { n: 'Hide the names in the picture', say: 'umd off, remove labels, source names, namen weg', steps: ['Go to UMDs and press ENTER.', 'Press ▶ to All Off and press ENTER.'], go: 'n|uoff', p: [8] },
  { n: 'Hide the audio meters', say: 'vu meter off, ppm, remove bars, meters weg', steps: ['Go to Audio Meters and press ENTER.', 'Press ▶ to All Off and press ENTER.'], go: 'm|moff', p: [9] },
  { n: 'Take the input format text off the picture', say: 'text on screen, format display, tekst weg', steps: ['Go to Control and press ENTER.', 'Press ▶ to Format Status.', 'Press ENTER until it shows Off.'], go: 'c|fst', p: [4] },
  { n: 'Flip a window', say: 'mirror, upside down, spiegelen, omdraaien, ondersteboven', steps: ['Go to M.V. Flip and press ENTER.', 'Press ▶ to the H Flip or V Flip of the window.', 'Press ENTER until it shows Yes.'], go: 'v|h1', p: [10, 11] },
  { n: 'Go back to the default settings', say: 'factory reset, fabrieksinstellingen', steps: ['Go to Setup and press ENTER.', 'At LOAD DEFAULTS, press ENTER.'], go: 'u|def', p: [12] }
 ],
 menus: { title: 'The screen and its menus', intro: 'A working copy of the screen and the four buttons. Press the buttons, or choose a setting to jump to it. The model above shows the same screen.', frame: 'menu.html',
  tabs: MENU.menus.map(m => ({ n: m.n, p: m.p, items: m.items.length ? m.items.map(i => { const d = i.d == null ? '' : i.r ? i.d + i.r[2] : i.o[i.d]; return { n: i.n, what: i.what + (d ? ' Default: ' + d + '.' : ''), ...(i.opts ? { opts: i.opts } : i.o ? { opts: i.o.join(', ') } : i.r ? { opts: `${i.r[0]} to ${i.r[1]}${i.r[2]}` } : {}), p: i.p, go: m.id + '|' + i.id }; }) : [{ n: 'Input Status', what: m.what, p: m.p, go: m.id }] })) },
 modelNote: 'Built to the maker’s published size. The top, the HDMI side and the SDI side follow photos of the DMON-QUAD. The photos do not show the underside, so it is blank and marked.',
 unsure: ['The printing on the raised ends is measured from one angled photo. It can be off by about 2 mm.', 'The rear side is not in the photos and is drawn plain.', 'The depth of the recessed ends and the height of the curved top are read from photos, not from a drawing.', 'The dished edge around each button is simplified.'],
 gaps: [
  'The manual pictures nine screens, one for each main menu. The other screens here follow the same lines, with the names from the manual, and a line under the screen says so. Where the manual does not show how a long name or value is written on the 16 letter screen, that line stays empty and the choice is written under the screen.',
  'The manual does not picture the screen with only a main menu highlighted, nor which line is highlighted while you change a value. The practice screen highlights the menu name, and then the value line.',
  'The manual counts 14 settings in Control, 6 in Routing, 10 in Colours and 3 in UMDs, but describes 13, 4, 6 and 7. This guide has the ones it describes.',
  'In a few places the manual speaks of windows 1 to 6 and inputs 5 and 6. This unit has four inputs and four windows.',
  'W1 to W4 UMD Enable: the manual gives Yes and No, but its text repeats that of All Off.',
  'Apply Tally to: the manual says that there are three types and that a tally can also fill the area outside the safe action box, but it lists only Border and Tally Boxes.',
  'The manual does not draw the layouts, so this guide does not show how the windows are placed. How to make the custom layouts 9 to 30 is not described either.',
  'The UMD names and the changes in place and size are made with the USB Control Panel or over the serial input. The manual does not describe the program or the serial commands.',
  'The manual does not say how the pins of the GPI socket are numbered on the socket itself.',
  'Yellow Start and Green Start: the size of one step is not given. Demo Cycle Time: only the default and the highest value are given. The practice screen uses steps of 1 and stops at 1 second.',
  'The manual does not say whether ◀ and ▶ go round at the end of a list. The practice screen stops there.',
  'The practice screen does not switch its light off, jump back to Input Status or run the demo cycle by itself.',
  'The name on the top is printed in a brush style, here in a plain letter. The maker’s logo and the HDMI logo are left out.'
 ],
 build: k => DecimatorCase(k, [['DMON-QUAD', 3.6, 31.8, -7.8, -33.2], ['1 to 4 Channel MultiViewer / Quad-Split', 2, 47.1, -7.4, -28.9], ['with SDI and HDMI outputs for 3G/HD/SD', 1.9, 42.8, -7.6, -25.9]], { quad: 1, noUnder: 1 })
});
}
