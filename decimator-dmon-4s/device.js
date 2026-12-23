/* Decimator Design DMON-4S. Facts: operating manual for firmware version 2.0. p = printed page; the PDF page is one higher. */
{
const DS = 'https://www.markertek.com/Attachments/Specifications/Decimator/DEC-DMON-4S_Data_Sheet.pdf', SP = { t: 'DMON-4S brochure', n: 'specifications', s: 'brochure', u: DS }, im = a => `https://www.markertek.com/productImage/${a}hi-res/DEC-DMON-4S.JPG`;
const loop = { 2: 1, 4: 3 };
const input = n => ({ id: 'in' + n, n: loop[n] ? `SDI input ${n} or loop output` : 'SDI input ' + n, label: loop[n] ? `SDI INPUT ${n} or ACTIVE LOOP OUTPUT` : 'SDI INPUT ' + n, g: 'right', what: `SDI source ${n}, SD, HD or 3G. The unit finds the format by itself, and the inputs do not have to be in sync.` + (loop[n] ? ` You can also turn this connector into an output with a copy of input ${loop[n]}.` : ''), spec: [['Connector', 'BNC'], ['3G', 'Level A and level B']], p: loop[n] ? [1, 3] : [1], go: loop[n] ? 'c|l' + n : 'r|w' + n, k: 'camera source' + (loop[n] ? ' loop through' : '') });
const hdmi = n => ({ id: 'hdmi' + n, n: 'HDMI output ' + n, label: 'HDMI OUTPUT ' + n, g: n > 1 ? 'left' : 'right', what: 'Sends out the multiviewer or one SDI input. Each HDMI output has its own choice.' + (n > 1 ? '' : ' No picture shows this socket, so the model points at its name on the top.'), spec: [['Connector', 'Mini HDMI (Type C)'], ['Audio', '2 or 8 channels, chosen with HDMI Out' + n + ' Type']], p: [1, n < 3 ? 2 : 3, 3].filter((v, i, a) => a.indexOf(v) == i), ref: SP, go: 'c|src' + n, k: 'monitor mini hdmi type c' });
Guide({
 title: 'Decimator DMON-4S', maker: 'Decimator Design', example: 'loop output, flip a window, umd, layout',
 intro: 'Turns up to four SDI sources into HDMI. Each of its four HDMI outputs shows one source, or a multiviewer with all of them.',
 manual: { url: 'https://www.markertek.com/Attachments/Manuals/Decimator/DEC-DMON-4S_User-Manual.pdf', name: 'DMON-4S operating manual (PDF)', date: 'firmware version 2.0, 2015-2023', offset: 1, note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the DMON-4S (V1.0), copy at Markertek: size, power and connectors', url: DS }, { n: 'Picture of the DMON-4S at Markertek: top and printing', url: im('') }, { n: 'Photo of the SDI side', url: im('alternate-2/') }, { n: 'Photo of the HDMI side', url: im('alternate-3/') }],
 dist: 17, center: [0, 0, 0], floor: -1.13,
 views: { main: { n: 'Overview', az: 20, el: 46, d: 16 }, top: { n: 'Top', az: 0, el: 86, d: 15 }, hdmi: { n: 'HDMI side', az: -90, el: 8, d: 13 }, hdmia: { n: 'HDMI side, angled', az: -50, el: 30, d: 16 }, sdi: { n: 'SDI side', az: 90, el: 8, d: 13 }, sdia: { n: 'SDI side, angled', az: 50, el: 30, d: 16 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 15 } },
 groups: [{ id: 'menu', n: 'Screen and buttons', zoom: 7 }, { id: 'left', n: 'HDMI side', zoom: 6 }, { id: 'right', n: 'SDI side', zoom: 6 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the converter. Tap a part to read what it does. The four buttons work: the small screen on the model follows.' },
 controls: [
  { id: 'lcd', n: 'Screen', g: 'menu', what: 'Four lines. In a menu, the top line is the main menu, the second line the setting in it, the third line its value.', pos: [['S in the top right corner', 'You changed something that is not saved yet. It goes away when the change is saved after 10 seconds'], ['1: to 4: in Input Status', 'Format on SDI inputs 1 to 4']], warn: 'Do not switch the unit off while the S is on the screen.', p: [2], go: 's' },
  { id: 'left', n: 'Left button', label: '◀', g: 'menu', what: 'Moves one menu or setting to the left. Inside a sub-menu it changes the value.', p: [2, 4], k: 'previous', try: [['Press', 'left']] },
  { id: 'right', n: 'Right button', label: '▶', g: 'menu', what: 'Moves one menu or setting to the right. Inside a sub-menu it changes the value.', p: [2, 4], k: 'next', try: [['Press', 'right']] },
  { id: 'back', n: 'Back button', label: 'BACK', g: 'menu', what: 'Leaves a sub-menu or goes back to the main menu.', pos: [['Press twice', 'Always returns to the main menu']], p: [2], try: [['Press', 'back'], ['Press twice', 'back', 'back']] },
  { id: 'enter', n: 'Enter button', label: 'ENTER', g: 'menu', what: 'Goes into the menu. On a setting it steps to the next choice, or opens the sub-menu of that setting. Changes work at once.', p: [2], try: [['Press', 'enter']] },
  ...[2, 3, 4].map(hdmi),
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer and for firmware updates.', p: [1], k: 'update firmware usb control panel' },
  { id: 'dc', n: 'Power socket', label: '+5V to +32V DC', g: 'left', what: 'Takes the power supply that comes with the unit. The metal thread locks the plug.', spec: [['Voltage', '5 to 32 V DC, 6 W'], ['Plus', 'Centre pin']], p: [1], ref: SP, k: 'dc psu adapter' },
  hdmi(1), ...[1, 2, 3, 4].map(input)
 ],
 tasks: [
  { n: 'Choose what an HDMI output shows', say: 'route source to monitor, sdi to hdmi, bron kiezen, omzetten', steps: ['Go to Control and press ENTER.', 'Press ▶ to HDMI Out1, Out2, Out3 or Out4 Source.', 'Press ENTER until it shows Multi-View or the input you want.'], c: ['hdmi2'], go: 'c|src1', p: [3] },
  { n: 'Use it as four separate SDI to HDMI converters', say: '4 converters, no multiview, vier omzetters', steps: ['Go to Control and press ENTER.', 'At HDMI Out1 Source, press ENTER until it shows Input 1.', 'Set Out2, Out3 and Out4 Source to Input 2, 3 and 4 in the same way.'], go: 'c|src1', p: [1, 3] },
  { n: 'Pass an SDI source on to other equipment', say: 'loop through, sdi loop out, doorlussen, active loop', steps: ['Go to Control and press ENTER.', 'Press ▶ to Loop 2 Enable for a copy of input 1, or Loop 4 Enable for a copy of input 3.', 'Press ENTER until it shows Yes. The SDI INPUT 2 or 4 connector is now an output.'], c: ['in2', 'in4'], go: 'c|l2', p: [1, 3] },
  { n: 'Show two or three sources instead of four', say: 'split screen, number of windows, dual view, minder vensters', steps: ['Go to Multi-Viewer and press ENTER.', 'Press ▶ to Windows.', 'Press ENTER until it shows the number you want.', 'Choose the arrangement in Layout.'], go: 'm|win', p: [4] },
  { n: 'Put another input in a window', say: 'swap cameras, wissel, change source order', steps: ['Go to M.V. Routing and press ENTER.', 'Press ▶ to the window you want to change.', 'Press ENTER until it shows the input you want.'], go: 'r|w1', p: [5] },
  { n: 'Change the multiviewer format', say: 'resolution, frame rate, 1080p, 720p, formaat, monitor shows nothing', steps: ['Go to Multi-Viewer and press ENTER.', 'Press ▶ to Output Format and press ENTER.', 'Choose the format with ◀ and ▶.', 'Press BACK when you are done.'], go: 'm|fmt', p: [4] },
  { n: 'Hear the sound of another source', say: 'audio source, sound, embedded audio, geluid', steps: ['Go to Multi-Viewer and press ENTER.', 'Press ▶ to MV Audio Source and press ENTER.', 'Choose the window with ◀ and ▶.', 'Press BACK when you are done.'], go: 'm|aud', p: [5] },
  { n: 'Hide the names in the picture', say: 'umd off, remove labels, source names, namen weg', steps: ['Go to M.V. UMDs and press ENTER.', 'Press ▶ to All Off and press ENTER.'], go: 'n|uoff', p: [7] },
  { n: 'Take the input format text off the picture', say: 'text on screen, format display, tekst weg', steps: ['Go to Multi-Viewer and press ENTER.', 'Press ▶ to Format Status.', 'Press ENTER until it shows Off.'], go: 'm|fst', p: [5] },
  { n: 'Flip a window', say: 'mirror, upside down, spiegelen, omdraaien, ondersteboven', steps: ['Go to M.V. Flip and press ENTER.', 'Press ▶ to the H Flip or V Flip of the window.', 'Press ENTER until it shows Yes.'], go: 'v|h1', p: [8, 9] },
  { n: 'See if a source comes in', say: 'no signal, input status, geen signaal, geen beeld', steps: ['Press BACK twice.', 'Press ◀ until you are at Input Status.', 'Read the format after the number of the input.'], c: ['lcd'], go: 's', p: [2] },
  { n: 'Go back to the default settings', say: 'factory reset, fabrieksinstellingen', steps: ['Go to Setup and press ENTER.', 'At LOAD DEFAULTS, press ENTER.'], go: 'u|def', p: [9] }
 ],
 menus: { title: 'The screen and its menus', intro: 'A working copy of the screen and the four buttons. Press the buttons, or choose a setting to jump to it. The model above shows the same screen.', frame: 'menu.html',
  tabs: MENU.menus.map(m => ({ n: m.n, p: m.p, items: m.items.length ? m.items.map(i => { const d = i.d == null ? '' : i.r ? i.d + i.r[2] : i.o[i.d]; return { n: i.n, what: i.what + (d ? ' Default: ' + d + '.' : ''), ...(i.opts ? { opts: i.opts } : i.o ? { opts: i.o.join(', ') } : i.r ? { opts: `${i.r[0]} to ${i.r[1]}${i.r[2]}` } : {}), p: i.p, go: m.id + '|' + i.id }; }) : [{ n: 'Input Status', what: m.what, p: m.p, go: m.id }] })) },
 modelNote: 'Built to the maker’s published size. The top, the HDMI side and the SDI side follow pictures of the DMON-4S. No picture shows the underside or the socket of HDMI output 1, so those are blank and marked.',
 unsure: ['The positions of the printing and connectors are measured from angled photos. They can be off by about 2 mm.', 'The rear side is not in the photos and is drawn plain.', 'The depth of the recessed ends and the height of the curved top are read from photos, not from a drawing.', 'The photos show only part of the mini HDMI sockets, so their inside is simplified.'],
 gaps: [
  'The manual pictures seven different screens. The other screens here follow the same lines, with the names from the manual, and a line under the screen says so. Where the manual does not show how a long value is written on the 16 letter screen, that line stays empty and the choice is written under the screen.',
  'M.V. UMDs: the manual prints the M.V. Flip screen in this place, so the real UMDs screen is not pictured.',
  'MV Audio Source: the pictured screen shows Input 1, but the text lists Window 1 to 4. The practice screen uses the text.',
  'The manual calls one menu Multi-View in its text and Multi-Viewer on the pictured screen. The practice screen follows the picture.',
  'Layout: the manual does not mark a default, so the value line starts empty.',
  'Output Select: the manual says that it also sets the SDI outputs, but it describes no SDI output for the multiviewer on this unit.',
  'Loop 4 Enable: page 1 says that input 4 becomes a copy of input 2. Page 3 and the lines printed on the top say input 3, which this guide follows.',
  'The manual does not say what windows 2 and 4 show when their input connector is used as a loop output.',
  'UMD Foreground and Background: the manual marks half transparent black for the text and yellow for the background as defaults. That may be the wrong way round.',
  'The manual does not picture the screen with only a main menu highlighted, nor which line is highlighted while you change a value. The practice screen highlights the menu name, and then the value line.',
  'The manual does not draw the layouts, so this guide does not show how the windows are placed. How to make the custom layouts 9 to 30 is not described either.',
  'The names (UMD) and the places and sizes in the picture are changed with the USB Control Panel. The manual does not describe that program.',
  'Demo Cycle Time: only the default and the highest value are given. The practice screen uses steps of 1 and stops at 1 second.',
  'The manual does not say whether ◀ and ▶ go round at the end of a list. The practice screen stops there.',
  'The practice screen does not switch its light off, jump back to Input Status or run the demo cycle by itself.',
  'The name on the top is printed in a brush style, here in a plain letter. The maker’s logo and the HDMI logo are left out.'
 ],
 build: k => DecimatorCase(k, [['DMON-4S', 3.4, 24.5, -6.2, -32.4], ['Quad (3G/HD/SD)-SDI to HDMI', 2, 35.8, -6.8, -29.1], ['Multiviewer and Converter', 2, 31.1, -6.8, -25.8]], { d4s: 1, noUnder: 1 })
});
}
