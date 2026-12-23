/* Decimator Design 12G-CROSS. Facts: operating manual version 1.0. p = printed page; the PDF page is one higher. */
{
const DS = 'https://www.markertek.com/Attachments/Specifications/Decimator/DEC-12G-CROSS_Data_Sheet.pdf', SP = { t: '12G-CROSS brochure', n: 'specifications', s: 'brochure', u: DS }, im = 'https://www.markertek.com/productImage/hi-res/DEC-12G-CROSS.JPG';
const blind = ' The maker’s pictures show only the printing on top for this, not the connector itself, so the model marks the printing.', RATE = 'SD, HD, 3G, 6G and 12G';
Guide({
 title: 'Decimator 12G-CROSS', maker: 'Decimator Design', example: 'genlock, flip, 3G level B, audio pair',
 intro: 'A 4K converter between HDMI and SDI that works in both directions at once. Its scaler changes the format and the frame rate.',
 manual: { url: 'https://www.markertek.com/Attachments/Manuals/Decimator/DEC-12G-CROSS_User-Manual.pdf', name: '12G-CROSS operating manual (PDF)', date: 'version 1.0, 2020-2023', offset: 1, note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the 12G-CROSS (V1.0), copy at Markertek: size, power, connectors and the picture that the model follows', url: DS }, { n: 'Picture of the 12G-CROSS at Markertek', url: im }],
 dist: 19, center: [0, 0, 0], floor: -1.2,
 views: { main: { n: 'Overview', az: 28, el: 46, d: 18.5 }, top: { n: 'Top', az: 0, el: 86, d: 18 }, hdmi: { n: 'HDMI side (not pictured)', az: -90, el: 8, d: 16 }, sdi: { n: 'SDI side', az: 90, el: 8, d: 16 }, sdia: { n: 'SDI side, angled', az: 52, el: 30, d: 18.5 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 18 } },
 groups: [{ id: 'menu', n: 'Screen and buttons', zoom: 7 }, { id: 'left', n: 'HDMI side', zoom: 6 }, { id: 'right', n: 'SDI side', zoom: 6 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the converter. Tap a part to read what it does. The four buttons work: the small screen on the model follows.' },
 controls: [
  { id: 'lcd', n: 'Screen', g: 'menu', what: 'Four lines. In a menu, the top line is the main menu, the second line the setting in it, the third line its value.', pos: [['S in the top right corner', 'You changed something that is not saved yet. It goes away when the change is saved after 10 seconds'], ['S: in Input Status', 'Format on the SDI input'], ['H: in Input Status', 'Format on the HDMI input'], ['G: in Input Status', 'Format on the genlock input'], ['D: in Input Status', 'Output format of the scaler']], warn: 'Do not switch the converter off while the S is on the screen.', p: [3], go: 's' },
  { id: 'left', n: 'Left button', label: '◀', g: 'menu', what: 'Moves one menu or setting to the left. Inside a sub-menu it changes the value.', p: [3, 5, 6], k: 'previous', try: [['Press', 'left']] },
  { id: 'right', n: 'Right button', label: '▶', g: 'menu', what: 'Moves one menu or setting to the right. Inside a sub-menu it changes the value.', p: [3, 5, 6], k: 'next', try: [['Press', 'right']] },
  { id: 'back', n: 'Back button', label: 'BACK', g: 'menu', what: 'Leaves a sub-menu or goes back to the main menu.', pos: [['Press twice', 'Always returns to the main menu']], p: [3, 5], try: [['Press', 'back'], ['Press twice', 'back', 'back']] },
  { id: 'enter', n: 'Enter button', label: 'ENTER', g: 'menu', what: 'Goes into the menu. On a setting it steps to the next choice, or opens the sub-menu of that setting. Changes work at once.', p: [3, 5], try: [['Press', 'enter']] },
  { id: 'hdmiin', n: 'HDMI input', label: 'HDMI 2.0 INPUT', g: 'left', what: 'The HDMI source. It can go to the HDMI output, the SDI outputs and the scaler. VESA computer formats work too.' + blind, spec: [['Connector', 'HDMI Type A']], p: [1, 2], ref: SP, go: 'c|duc', k: 'camera computer laptop vesa' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI 2.0 OUTPUT', g: 'left', what: 'Sends out the SDI input, the HDMI input or the picture from the scaler. You choose it with HDMI OUT SOURCE.' + blind, spec: [['Connector', 'HDMI Type A'], ['Audio', '2 or 8 channels, chosen with HDMI OUT TYPE']], p: [2, 3, 4], ref: SP, go: 'c|hdmi', k: 'monitor' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer with the USB Control panel program, and for firmware updates.' + blind, p: [1], k: 'update firmware' },
  { id: 'dc', n: 'Power socket', label: '+5V to +32V DC', g: 'left', what: 'Takes the power supply that comes with the converter. The metal thread locks the plug.' + blind, spec: [['Voltage', '5 to 32 V DC'], ['Plus', 'Centre pin']], p: [1], ref: SP, k: 'dc psu adapter' },
  { id: 'sdiin', n: 'SDI input', label: '12G/6G/3G/HD/SD SDI INPUT', g: 'right', what: 'The SDI source. It can go to the SDI outputs, the HDMI output and the scaler.', spec: [['Connector', 'BNC'], ['Signals', RATE], ['3G', 'Level A and level B']], p: [1, 2], ref: SP, go: 's', k: 'camera 4k uhd' },
  { id: 'out1', n: 'SDI outputs 1', label: '12G/6G/3G/HD/SD SDI OUTPUT 1', g: 'right', what: 'Two sockets with the same signal: an active loop copy of the SDI input, or the same picture as SDI outputs 2.', pos: [['Output 1 is loop: Yes', 'Copy of the SDI input. This is the default'], ['Output 1 is loop: No', 'The same as SDI OUTPUT 2']], spec: [['Connectors', '2 × BNC'], ['Signals', RATE]], p: [1, 2, 4], ref: SP, go: 'c|loop', k: 'loop through' },
  { id: 'out2', n: 'SDI outputs 2', label: '12G/6G/3G/HD/SD SDI OUTPUT 2', g: 'right', what: 'Two sockets with the same signal. They send out the SDI input, the HDMI input or the picture from the scaler. You choose it with SDI OUT SOURCE.', spec: [['Connectors', '2 × BNC'], ['Signals', RATE]], p: [2, 3], ref: SP, go: 'c|sdi' },
  { id: 'genlock', n: 'Genlock input', label: 'GENLOCK', g: 'right', what: 'Takes a sync signal. The scaler can lock its timing to it. Use Genlock switches this on or off.', spec: [['Connector', 'BNC']], p: [1, 2, 4], go: 'c|gen', k: 'reference sync blackburst tri-level' }
 ],
 tasks: [
  { n: 'Send the HDMI input out as SDI', say: 'hdmi to sdi, hdmi naar sdi, convert camera, laptop to switcher', steps: ['Go to Control and press ENTER.', 'At SDI OUT SOURCE, press ENTER until it shows HDMI IN.', 'Take the signal from SDI OUTPUT 2. For the same picture on SDI OUTPUT 1, set Output 1 is loop to No.'], c: ['hdmiin', 'out2'], go: 'c|sdi', p: [3, 4] },
  { n: 'Send the SDI input out as HDMI', say: 'sdi to hdmi, sdi naar hdmi, tv, monitor', steps: ['Go to Control and press ENTER.', 'At HDMI OUT SOURCE, press ENTER until it shows SDI IN. This is the default.'], c: ['sdiin', 'hdmiout'], go: 'c|hdmi', p: [3] },
  { n: 'Change the video format or frame rate', say: 'resolution, scale, upconvert, downconvert, 4k to 1080p, formaat, framerate', steps: ['In Control, set Scaler Source to the input you want to convert.', 'In Control, set SDI OUT SOURCE or HDMI OUT SOURCE to Scaler.', 'In Scaling, press ENTER at Output Format and choose the format with ◀ and ▶.', 'Press BACK when you are done.'], c: ['lcd'], go: 'f|fmt', p: [3, 4, 5, 12] },
  { n: 'Use it as a distribution amplifier', say: 'sdi splitter, 1 to 4, verdelen, copies', steps: ['Go to Control and press ENTER.', 'Leave SDI OUT SOURCE at SDI IN.', 'All four SDI output sockets now carry the SDI input.'], c: ['sdiin', 'out1', 'out2'], go: 'c|sdi', p: [2, 3, 4] },
  { n: 'Lock to a sync signal', say: 'genlock, reference, blackburst, sync, synchroniseren', steps: ['Connect the sync signal to GENLOCK.', 'In Control, set Use Genlock to If Present or Always.'], c: ['genlock'], go: 'c|gen', p: [4] },
  { n: 'Keep a signal when the source drops out', say: 'free run, no signal, stable output, geen signaal', steps: ['The scaler does this, so set the output source to Scaler in Control.', 'In Control, set Scaler REF to FREE-RUN.'], go: 'c|ref', p: [3, 4] },
  { n: 'Flip the picture', say: 'mirror, upside down, spiegelen, omdraaien, ondersteboven', steps: ['The flip works in the scaler, so set the output source to Scaler in Control.', 'In Scaling, go to Horizontal Flip or Vertical Flip.', 'Press ENTER until it shows Yes.'], go: 'f|hf', p: [1, 3, 6] },
  { n: 'Swap or mute audio channels', say: 'audio routing, embedded audio, channels, geluid, kanalen', steps: ['Go to Audio and press ENTER.', 'Press ▶ to the output pair you want to change.', 'Press ENTER until it shows the source pair, or Off.'], go: 'p|sdip1', p: [8] },
  { n: 'Send 3G as level B', say: '3g level a, no picture on 3g monitor', steps: ['Go to Control and press ENTER.', 'Press ▶ to 3G Output is B.', 'Press ENTER until it shows Yes.'], go: 'c|3gb', p: [4] },
  { n: 'See if a source comes in', say: 'no signal, input status, geen beeld', steps: ['Press BACK twice.', 'Press ◀ until you are at Input Status.', 'Read the format behind S for SDI, H for HDMI and G for genlock.'], c: ['lcd'], go: 's', p: [3] },
  { n: 'Go back to the default settings', say: 'factory reset, fabrieksinstellingen', steps: ['Go to Setup and press ENTER.', 'At Load Defaults, press ENTER.'], go: 'u|def', p: [11] }
 ],
 menus: { title: 'The screen and its menus', intro: 'A working copy of the screen and the four buttons. Press the buttons, or choose a setting to jump to it. The model above shows the same screen.', frame: 'menu.html',
  tabs: MENU.menus.map(m => ({ n: m.n, p: m.p, items: m.items.length ? m.items.map(i => { const d = i.d == null ? '' : i.r ? i.d + i.r[2] : i.o[i.d]; return { n: i.n, what: i.what + (d ? ' Default: ' + d + '.' : ''), ...(i.opts ? { opts: i.opts } : i.o ? { opts: i.o.join(', ') } : {}), p: i.p, go: m.id + '|' + i.id }; }) : [{ n: 'Input Status', what: m.what, p: m.p, go: m.id }] })) },
 modelNote: 'Built to the maker’s published size. The top, the front and the SDI side follow the maker’s picture of the 12G-CROSS. The maker’s pictures do not show the HDMI side, the rear and the underside, so those are blank or marked.',
 unsure: ['All positions are measured from one angled picture. They can be off by about 2 mm.', 'The rear side is not in the pictures and is drawn plain.', 'How deep the SDI sockets sit and how far they stick out is read from the same picture.', 'The dished edge around each button is simplified.'],
 gaps: [
  'The HDMI side and the underside are not in the maker’s pictures. The printing on top names what the HDMI side has: HDMI input, HDMI output, USB and a power socket. Where they sit on that side, and the type of the USB port, are not shown.',
  'The manual pictures one screen for each main menu. The other screens here follow the same lines, with the names from the manual, and a line under the screen says so. Where the manual does not show how a format is written on the 16 letter screen, that line stays empty and the choice is written under the screen.',
  'Colours: the manual pictures this screen with the title M.V. Colours, but its menu list says Colours. The practice screen uses the menu list.',
  'Page 12 shows SDI OUTPUT SOURCE and the format 6G 2160p59.94 on the screen. Page 3 has SDI OUT SOURCE, and the format list has 2160p59.94 only as 12G. This guide follows page 3 and the list.',
  'HDMI 3G, 6G/12G and VESA IN: the manual says that the default choice is used if the signal does have an AVI InfoFrame. For SDI it says the opposite, that it is used if the label is missing.',
  'No Signal Colour: the heading says that it has a sub-menu, the text says that ENTER steps through the colours. The practice screen follows the text.',
  'Motion Det Level: only the default and the highest value are given, and not which button raises it. The practice screen uses ▶ to raise, steps of 1, and stops at 0.',
  'OUT IMAGE ASPECT: the short codes AN, LB, PB, CC, RC, BC, LC and TC are not explained.',
  'IN IMAGE ASPECT: the manual writes choice 13 as 960:617: with a second colon. It is left out here.',
  'The manual lists GENLOCK in the flow chart as a source for the scaler timing, but Scaler REF has no such choice. Use Genlock is the setting for it.',
  'The brochure speaks of 3G/HD/SD outputs in one place and of 12G/6G/3G/HD/SD outputs in another. The printing on the unit has 12G/6G/3G/HD/SD.',
  'The manual does not picture the screen with only a main menu highlighted, nor which line is highlighted while you change a value. The practice screen highlights the menu name, and then the value line.',
  'The manual does not say whether ◀ and ▶ go round at the end of a list. The practice screen stops there.',
  'The practice screen does not switch its light off or jump back to Input Status by itself.',
  'The USB Control panel program is not described in the manual. The maker’s logo and the HDMI logo are left out.'
 ],
 build: k => DecimatorCase(k, [['12G-CROSS', 5.6, 64.4, -5.7, -42.5], ['HDMI / SDI', 4.2, 34.8, -7.4, -12.1], ['4K CROSS CONVERTER', 4.2, 67.2, -7.2, -2.4]], { big: 1, noLeft: 1, noUnder: 1 })
});
}
