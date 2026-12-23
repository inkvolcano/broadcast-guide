/* Decimator Design MD-HX. Facts: operating manual version 1.3 (2015). p = printed page; the PDF page is one higher. */
{
const go = (m, i) => MENU.menus.find(x => x.id == m) && m + '|' + i, SP = { t: 'MD-HX brochure', n: 'specifications', s: 'brochure', u: 'https://www.markertek.com/Attachments/Specifications/Decimator/DD-HX-Specifications.pdf' };
Guide({
 title: 'Decimator MD-HX', maker: 'Decimator Design', example: 'flip, level B, 1080i',
 intro: 'A small converter between HDMI and SDI that works in both directions at once, with a scaler and frame rate conversion.',
 manual: { url: 'https://www.markertek.com/Attachments/Manuals/Decimator/DD-HX-Manual.pdf', name: 'MD-HX operating manual (PDF)', date: 'version 1.3, 2015', offset: 1, note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the MD-HX, copy at Markertek: size, power and SDI formats', url: SP.u }, { n: 'Photos of a real unit from all sides at Markertek, used for the shape only', url: 'https://www.markertek.com/productImage/hi-res/DEC-MD-HX-BSTK2.JPG' }],
 dist: 17, center: [0, 0, 0], floor: -1.13,
 views: { main: { n: 'Overview', az: -24, el: 42, d: 16 }, top: { n: 'Top', az: 0, el: 86, d: 15 }, hdmi: { n: 'HDMI side', az: -90, el: 8, d: 13 }, sdi: { n: 'SDI side', az: 90, el: 8, d: 13 }, sdia: { n: 'SDI side, angled', az: 50, el: 30, d: 16 }, under: { n: 'Underside', az: 0, el: -86, d: 15 } },
 groups: [{ id: 'menu', n: 'Screen and buttons', zoom: 7 }, { id: 'left', n: 'HDMI side', zoom: 6 }, { id: 'right', n: 'SDI side', zoom: 6 }],
 start: { n: 'Pick a button or connector', what: 'Drag to turn the converter. Tap a part to read what it does. The four buttons work: the small screen on the model follows.' },
 controls: [
  { id: 'lcd', n: 'Screen', g: 'menu', what: 'Four lines. The top line is the main menu, the second line the setting in it, the third line its value. The line you are on is highlighted.', pos: [['S in the top right corner', 'You changed something that is not saved yet. It goes away when the change is saved after 10 seconds'], ['S: in Input Status', 'Format on the SDI input'], ['H: in Input Status', 'Format on the HDMI input'], ['D: in Input Status', 'Output format of the scaler']], warn: 'Do not switch the converter off while the S is on the screen. The change may be lost.', p: [3], go: 's' },
  { id: 'left', n: 'Left button', label: '◀', g: 'menu', what: 'Moves one menu or setting to the left. In a list of choices, such as Output Format, it goes to the choice before.', p: [3, 5], k: 'previous', try: [['Press', 'left']] },
  { id: 'right', n: 'Right button', label: '▶', g: 'menu', what: 'Moves one menu or setting to the right. In a list of choices, such as Output Format, it goes to the next choice.', p: [3, 5], k: 'next', try: [['Press', 'right']] },
  { id: 'back', n: 'Back button', label: 'BACK', g: 'menu', what: 'Goes one step back.', pos: [['Press twice', 'Always returns to the main menu']], p: [3], try: [['Press', 'back'], ['Press twice', 'back', 'back']] },
  { id: 'enter', n: 'Enter button', label: 'ENTER', g: 'menu', what: 'Goes into the highlighted menu. On a setting it steps to the next choice, which works at once on the output.', p: [3], try: [['Press', 'enter']] },
  { id: 'hdmiin', n: 'HDMI input', label: 'HDMI INPUT', g: 'left', what: 'The HDMI source. It can go to the HDMI output, the SDI outputs and the scaler.', p: [1, 3], go: 's', k: 'camera computer' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUTPUT', g: 'left', what: 'Sends out the SDI input, the HDMI input or the output of the scaler. You choose it with HDMI OUT SOURCE.', spec: [['Audio', '2 or 8 channels, chosen with HDMI OUT TYPE']], p: [1, 3, 4], go: go('c', 'hdmi') },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'left', what: 'For control from a computer and for firmware updates.', p: [1], k: 'update firmware mini usb' },
  { id: 'dc', n: 'Power socket', label: '+5V to +32V DC', g: 'left', what: 'Takes the power supply that comes with the converter. The metal thread locks the plug.', spec: [['Voltage', '5 to 32 V DC'], ['Plus', 'Centre pin']], p: [1], ref: SP, k: 'dc psu adapter' },
  { id: 'sdiin', n: 'SDI input', label: '3G/HD/SD SDI INPUT', g: 'right', what: 'The SDI source, SD, HD or 3G. Level A and level B are both accepted.', spec: [['Connector', 'BNC']], p: [1, 3], go: 's' },
  { id: 'out1', n: 'SDI outputs 1', label: '3G/HD/SD SDI OUTPUT 1', g: 'right', what: 'Two sockets with the same signal: an active loop copy of the SDI input, or the same picture as SDI outputs 2.', pos: [['Output 1 is loop: Yes', 'Copy of the SDI input. This is the default'], ['Output 1 is loop: No', 'The same as SDI OUTPUT 2']], spec: [['Connectors', '2 × BNC']], p: [1, 2, 4], go: go('c', 'loop'), k: 'loop through' },
  { id: 'out2', n: 'SDI outputs 2', label: '3G/HD/SD SDI OUTPUT 2', g: 'right', what: 'Two sockets with the same signal. They send out the SDI input, the HDMI input or the output of the scaler. You choose it with SDI OUT SOURCE.', spec: [['Connectors', '2 × BNC']], p: [1, 2, 3], go: go('c', 'sdi') }
 ],
 tasks: [
  { n: 'Send the HDMI input out as SDI', say: 'hdmi to sdi, hdmi naar sdi, convert camera', steps: ['Go to Control and press ENTER.', 'At SDI OUT SOURCE, press ENTER until it shows HDMI IN.', 'Take the signal from SDI OUTPUT 2. For the same picture on SDI OUTPUT 1, set Output 1 is loop to No.'], c: ['hdmiin', 'out2'], go: 'c|sdi', p: [3, 4] },
  { n: 'Show the SDI input on an HDMI screen', say: 'sdi to hdmi, sdi naar hdmi, monitor', steps: ['Go to Control and press ENTER.', 'Press ▶ to HDMI OUT SOURCE.', 'Press ENTER until it shows SDI IN.'], c: ['sdiin', 'hdmiout'], go: 'c|hdmi', p: [3] },
  { n: 'Change the video format or frame rate', say: 'resolution, scale, upconvert, downconvert, 1080p to 1080i, formaat, framerate', steps: ['In Control, set DUC Source to the input you want to convert.', 'In Control, set SDI OUT SOURCE or HDMI OUT SOURCE to Scaler.', 'In Scaling, press ENTER at Output Format and choose the format with ◀ and ▶.', 'Press BACK when you are done.'], c: ['lcd'], go: 'f|fmt', p: [3, 4, 5] },
  { n: 'Flip the picture', say: 'mirror, upside down, spiegelen, omdraaien, ondersteboven', steps: ['The flip works in the scaler, so set the output source to Scaler in Control.', 'In Scaling, go to Horizontal Flip or Vertical Flip.', 'Press ENTER until it shows Yes.'], go: 'f|hf', p: [1, 3, 6] },
  { n: 'Switch 3G-SDI between level A and level B', say: 'no picture 3g, level a, level b, geen beeld', steps: ['Go to Control and press ENTER.', 'Press ▶ to 3G Output is B.', 'Press ENTER: Yes is level B, No is level A.'], c: ['out2'], go: 'c|3gb', p: [4] },
  { n: 'See which signal comes in', say: 'input format, is there signal, welk signaal', steps: ['Press BACK twice for the main menu.', 'Press ◀ until you are at Input Status.', 'S: is the SDI input, H: the HDMI input, D: the output of the scaler.'], c: ['lcd'], go: 's', p: [3] },
  { n: 'Move or switch off audio channels', say: 'audio mapping, sound, swap channels, geluid, mute pair', steps: ['Go to Audio and press ENTER.', 'Press ▶ to the output pair you want to change.', 'Press ENTER until it shows the group and pair you want, or Off.'], go: 'a|a0', p: [7] },
  { n: 'Go back to the default settings', say: 'factory reset, fabrieksinstellingen', steps: ['Go to Setup and press ENTER.', 'At Load Defaults, press ENTER.'], go: 'u|def', p: [8] }
 ],
 menus: { title: 'The screen and its menus', intro: 'A working copy of the screen and the four buttons. Press the buttons, or choose a setting to jump to it. The model above shows the same screen.', frame: 'menu.html',
  tabs: MENU.menus.map(m => ({ n: m.n, p: m.p, items: m.items.length ? m.items.map(i => ({ n: i.n, what: i.what + (i.d != null && i.o.length < 40 ? ' Default: ' + i.o[i.d] + '.' : ''), ...(i.o ? { opts: i.o.join(i.sub && i.id != 'fmt' ? ' | ' : ', ') } : {}), p: i.p, go: m.id + '|' + i.id })) : [{ n: 'Input Status', what: m.what, p: m.p, go: m.id }] })) },
 modelNote: 'Built to the maker’s published size, with the shape and the places of all parts measured from photos of a real unit.',
 unsure: ['The depth of the recessed ends and the height of the curved top are read from angled photos, not from a drawing.', 'The dished edge around each button is simplified.'],
 gaps: [
  'The manual pictures five screens (pages 3, 4, 7 and 8). The other screens here follow the same four lines, with the names from the manual, and a line under the screen says so. Where the manual does not show how a long value is written on the 16 letter screen, the value line stays empty and the choice is written under the screen.',
  'The manual does not picture the screen with only a main menu highlighted, nor which line is highlighted while you choose a format or aspect ratio. The practice screen highlights the menu name, and then the value line.',
  'The manual does not say whether ◀ and ▶ go round at the end of a list. The practice screen stops there.',
  'No Signal BackGD: the manual says that it has its own sub-menu, and also that ENTER steps through the colours. The practice screen follows the second.',
  'BACK2STATUS TIME: the manual marks no default.',
  'The short codes in the aspect ratio names (FS, LB, PB, CC, ZM) are not explained in the manual.',
  'The manual names the USB port for control and firmware updates, but does not describe the computer program.',
  'The practice screen does not switch its light off or jump back to Input Status by itself.',
  'The four threaded holes and the vent on the underside are on the photos but not in the manual. The maker’s logo, the HDMI logo and the text on the label are left out.'
 ],
 build: k => DecimatorCase(k, [['MD-HX', 3.7, 20.4, -7.3, -32], ['HDMI / (3G/HD/SD)-SDI CROSS CONVERTER', 2.1, 52.5, -7.3, -27.3]])
});
}
