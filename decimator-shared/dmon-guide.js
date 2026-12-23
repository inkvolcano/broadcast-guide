/* Guide text that the long Decimator multiviewers DMON-16S, DMON-12S, DMON-6S and DMON-16SL share. Their manuals describe the same settings; o (device.js of each guide) gives what differs:
   name, n, intro, manual, sources, spec (second source), inputs / outs (controls of the SDI connectors), groups, extra controls, tasks, unsure, gaps, build. Page numbers come from MENU, the general ones (1 to 3) are the same in the manuals; o.lp = other pages for the screen and buttons, o.outs: 0 = only an HDMI output. Without pins in MENU there is no GPI socket. */
const DMONIM = (sku, a) => `https://www.markertek.com/productImage/${a}hi-res/${sku}.JPG`, DMONDOC = 'https://www.markertek.com/Attachments/';
function DmonGuide(o) {
const pg = id => MENU.find(id).p, pm = id => MENU.menus.find(m => m.id == id).p, PN = MENU.PINS, has = id => MENU.menus.some(m => m.id == id), LP = o.lp || [2, 3];
const pins = PN && Object.keys(PN[0]).map(p => { const by = {}; PN.forEach((m, i) => (by[m[p]] ??= []).push('0' + i)); const e = Object.entries(by); return [`Pin ${p}`, e.length < 2 ? e[0][0] : e.map(([t, m]) => `${m.length > 1 ? 'Modes' : 'Mode'} ${m.join(' and ')}: ${t}`).join('. ')]; });
Guide({
 title: 'Decimator ' + o.name, maker: 'Decimator Design', example: o.example || 'tally, umd, layout, audio meters',
 intro: o.intro,
 manual: { date: 'firmware version 1.3', offset: 1, ...o.manual, name: o.name + ' operating manual (PDF)' },
 sources: o.sources,
 dist: 18, center: [0, 0, 0], floor: -.76,
 views: { main: { n: 'Overview', az: -34, el: 46, d: 19 }, top: { n: 'Top', az: 0, el: 86, d: 20 }, scr: { n: 'Screen end', az: -80, el: 52, d: 12, t: [0, .3, -2.4] }, hdmi: { n: o.noLeft ? 'HDMI side (not pictured)' : 'HDMI side', az: -90, el: 8, d: 15 }, ...(o.noLeft ? {} : { hdmia: { n: 'HDMI side, angled', az: -90, el: 34, d: 16 } }), sdi: { n: 'SDI side', az: 90, el: 8, d: 15 }, sdia: { n: 'SDI side, angled', az: 50, el: 40, d: 17 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 20 } },
 groups: [{ id: 'menu', n: 'Screen and buttons', zoom: 7 }, { id: 'left', n: 'HDMI side', zoom: 7 }, { id: 'right', n: 'SDI side', zoom: 7 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the multiviewer. Tap a part to read what it does. The four buttons work: the small screen on the model follows.' },
 controls: [
  { id: 'lcd', n: 'Screen', g: 'menu', what: 'Four lines. In a menu, the top line is the main menu, the second line the setting in it, the third line its value.', pos: [['S in the top right corner', 'You changed something that is not saved yet. It goes away when the change is saved after 10 seconds'], ['1: to 4: in Input Status', 'Format on SDI inputs 1 to 4. ENTER shows the next inputs']], warn: 'Do not switch the unit off while the S is on the screen.', p: o.lp || [2], go: 's' },
  { id: 'left', n: 'Left button', label: '◀', g: 'menu', what: 'Moves one menu or setting to the left. Inside a sub-menu it changes the value.', p: LP, k: 'previous', try: [['Press', 'left']] },
  { id: 'right', n: 'Right button', label: '▶', g: 'menu', what: 'Moves one menu or setting to the right. Inside a sub-menu it changes the value.', p: LP, k: 'next', try: [['Press', 'right']] },
  { id: 'back', n: 'Back button', label: 'BACK', g: 'menu', what: 'Leaves a sub-menu or goes back to the main menu.', pos: [['Press twice', 'Always returns to the main menu']], p: o.lp ? [o.lp[0]] : [2], try: [['Press', 'back'], ['Press twice', 'back', 'back']] },
  { id: 'enter', n: 'Enter button', label: 'ENTER', g: 'menu', what: 'Goes into the menu. On a setting it steps to the next choice, or opens the sub-menu of that setting. In Input Status it shows the next inputs. Changes work at once.', p: LP, try: [['Press', 'enter']] },
  ...o.left,
  ...(PN ? [{ id: 'gpi', n: 'GPI socket', label: 'GPI', g: 'left', what: 'For tallies and remote switching, and a serial line that can change names (UMD) and tallies with the TSL protocol.' + (o.gpiMode ? ' GPI Mode chooses what the pins do.' : ''), pos: pins, spec: [['Connector', '37-pin D-SUB'], ['Contacts', '32 GPI'], ['Serial', 'RS422/485']], p: o.pinPages, go: o.gpiMode ? 'p|gpi' : 'p', k: 'tally remote contact closure umd rs422 rs485 tsl pinout db37 dc37' }] : []),
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUTPUT', g: 'left', what: o.outs ? `Sends out the same picture as the SDI output${o.outs > 1 ? 's' : ''}: the multiviewer, or one window.` : 'Sends out the picture: the multiviewer, or one window.', spec: [['Connector', o.hdmi || 'HDMI Type A'], ['Audio', '2 or 8 channels, chosen with HDMI Output Type']], p: [1, 3], ref: o.spec, go: 'c|type', k: 'monitor screen' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer and for firmware updates.', p: [1], k: 'update firmware usb control panel' },
  { id: 'dc', n: 'Power socket', label: '+5V to +32V DC', g: 'left', what: 'Takes the power supply that comes with the unit. The metal thread locks the plug.', spec: [['Voltage', '5 to 32 V DC'], ['Plus', 'Centre pin']], p: [1], ref: o.spec, k: 'dc psu adapter' },
  ...(o.leds || []),
  ...o.right
 ],
 tasks: [
  { n: 'Show fewer sources', say: 'number of windows, split screen, quad, 9 split, minder vensters', steps: ['Go to Control and press ENTER.', 'Press ▶ to MV Windows and press ENTER.', 'Choose the number with ◀ and ▶.', 'Press BACK. Choose the arrangement in MV Layout.'], go: 'c|win', p: [pg('win'), pg('lay')] },
  { n: 'Show one source full screen', say: 'switch input, full screen, multiplexer, volledig scherm, solo', steps: ['Go to Control and press ENTER.', 'Press ▶ to Output Select and press ENTER.', 'Choose the window with ◀ and ▶.', 'Press BACK when you are done.'], c: ['hdmiout', ...o.outIds], go: 'c|out', p: [pg('out')] },
  { n: 'Pass one input through without scaling', say: 'pass through, bypass, unscaled, router, doorgeven', steps: ['In Control, choose the window at Output Select.', 'Press ▶ to Pass Scaled.', 'Press ENTER until it shows No.'], go: 'c|pass', p: [pg('out'), pg('pass')] },
  { n: 'Put another input in a window', say: 'swap cameras, route, wissel, change source order', steps: ['Go to Routing and press ENTER.', 'Press ▶ to the window you want to change and press ENTER.', 'Choose the input with ◀ and ▶.', 'Press BACK when you are done.'], go: 'r|w1', p: [pg('w1')] },
  { n: 'Change the output format', say: 'resolution, frame rate, 1080p, 720p, formaat, monitor shows nothing', steps: ['Go to Control and press ENTER.', 'Press ▶ to MV Output Format and press ENTER.', 'Choose the format with ◀ and ▶.', 'Press BACK when you are done.'], go: 'c|fmt', p: [pg('fmt')] },
  { n: 'Hear the sound of another source', say: 'audio source, sound, embedded audio, geluid', steps: ['Go to Control and press ENTER.', 'Press ▶ to MV Audio Source and press ENTER.', 'Choose the window with ◀ and ▶.', 'Press BACK when you are done.'], go: 'c|aud', p: [pg('aud')] },
  ...o.tasks,
  { n: 'Hide the names in the picture', say: 'umd off, remove labels, source names, namen weg', steps: ['Go to UMDs and press ENTER.', 'Press ▶ to All Off and press ENTER.'], go: 'n|uoff', p: [pg('uoff')] },
  ...(has('m') ? [{ n: 'Hide the audio meters', say: 'vu meter off, ppm, remove bars, meters weg', steps: ['Go to Audio Meters and press ENTER.', 'Press ▶ to All Off and press ENTER.'], go: 'm|moff', p: [pg('moff')] }] : []),
  ...(has('g') ? [{ n: 'Show safe areas and a centre cross', say: 'safe title, safe action, graticules, frame guides, hulplijnen', steps: ['Go to Graticules and press ENTER.', 'Press ▶ to S.Action All On, S.Title All On or C.Cross All On.', 'Press ENTER on each one you want.'], go: 'g|aon', p: [pg('aon')] }] : []),
  { n: 'Take the input format text off the picture', say: 'text on screen, format display, tekst weg', steps: ['Go to Control and press ENTER.', 'Press ▶ to Format Status.', 'Press ENTER until it shows Off.'], go: 'c|fst', p: [pg('fst')] },
  { n: 'See if a source comes in', say: 'no signal, input status, geen signaal, geen beeld', steps: ['Press BACK twice.', 'Press ◀ until you are at Input Status.', 'Press ENTER until you see the number of the input. Read the format after it.'], c: ['lcd'], go: 's', p: [2] },
  { n: 'Go back to the default settings', say: 'factory reset, fabrieksinstellingen', steps: ['Go to Setup and press ENTER.', 'At LOAD DEFAULTS, press ENTER.'], go: 'u|def', p: [pg('def')] }
 ],
 menus: { title: 'The screen and its menus', intro: 'A working copy of the screen and the four buttons. Press the buttons, or choose a setting to jump to it. The model above shows the same screen.', frame: 'menu.html',
  tabs: MENU.menus.map(m => ({ n: m.n, p: m.p, items: m.items.length ? m.items.map(i => { const d = i.d == null ? '' : i.r ? i.d + i.r[2] : i.o[i.d]; return { n: i.n, what: i.what + (d ? ' Default: ' + d + '.' : ''), ...(i.opts ? { opts: i.opts } : i.o ? { opts: i.o.join(', ') } : i.r ? { opts: `${i.r[0]} to ${i.r[1]}${i.r[2]}` } : {}), p: i.p, go: m.id + '|' + i.id }; }) : [{ n: m.n, what: m.what, p: m.p, go: m.id }] })) },
 modelNote: o.modelNote,
 unsure: ['The positions of the printing and connectors are measured from photos. They can be off by about 2 mm.', 'The depth of the recessed sides and of the sunken area around the screen is read from photos, not from a drawing.', ...o.unsure],
 gaps: [
  'The manual pictures ' + o.pics + ' different screens. The other screens here follow the same lines, with the names from the manual, and a line under the screen says so. Where the manual does not show how a long value is written on the 16 letter screen, that line stays empty and the choice is written under the screen.',
  ...o.gaps,
  'UMD Foreground and Background: the manual marks half transparent black for the text and yellow for the background as defaults. That may be the wrong way round.',
  'The manual does not picture the screen with only a main menu highlighted, nor which line is highlighted while you change a value. The practice screen highlights the menu name, and then the value line.',
  'The manual does not draw the layouts, so this guide does not show how the windows are placed. How to make the custom layouts 9 to 30 is not described either.',
  'The names (UMD), and what each window shows separately, are changed with the USB Control Panel. The manual does not describe that program.',
  'Demo Cycle Time: only the default and the highest value are given. The practice screen uses steps of 1 and stops at 1 second.',
  'The manual does not say whether ◀ and ▶ go round at the end of a list. The practice screen stops there.',
  'The practice screen does not switch its light off, jump back to Input Status or run the demo cycle by itself.',
  'The name on the top is printed in a brush style, here in a plain letter. The maker’s logo and the HDMI logo are left out.'
 ],
 build: k => DecimatorLong(k, o.build)
});
}
