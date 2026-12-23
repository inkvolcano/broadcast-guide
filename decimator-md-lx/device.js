/* Decimator Design MD-LX. Facts: the maker's one-page brochure V1.0 (2017) and the printing on the unit. No operating manual was found. */
{
const im = a => `https://www.markertek.com/productImage/${a}hi-res/DEC-MD-LX.JPG`, SHOP = 'https://www.markertek.com/product/dec-md-lx/decimator-design-md-lx-hdmi-3g-sdi-smpte-bi-directional-converter', TOP = { t: 'Photo of the MD-LX', n: 'printing on the top', s: 'photo', u: im('alternate-1/') };
const lights = [['Orange', 'No signal'], ['Green', 'HD or 3G'], ['Red', 'SD']], mode = i => ({ n: `${i + 1}. ${FLOW.modes[i].n}`, what: FLOW.modes[i].what, p: [1], go: i + '|x|x' });
const pick = n => ['Connect the USB port to a computer.', `Choose mode ${n + 1}, ${FLOW.modes[n].n}, in the maker’s control program. The brochure does not show the program.`];
Guide({
 title: 'Decimator MD-LX', maker: 'Decimator Design', example: 'lock light, 3G level B, usb power',
 intro: 'A small converter between HDMI and SDI that works in both directions at the same time. It has no screen and no buttons, only two lights.',
 manual: { url: 'https://www.markertek.com/Attachments/Specifications/Decimator/MD-LX-Specifications.pdf', name: 'MD-LX brochure (PDF)', date: 'V1.0, 2017', offset: 0, label: n => 'brochure, page ' + n, note: 'I found no operating manual for the MD-LX. This guide uses the maker’s one-page brochure, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Product page of the MD-LX at Markertek: names the USB connector', url: SHOP }, { n: 'Photo of the MD-LX: top, front and HDMI side', url: im('alternate-1/') }, { n: 'Photo of the HDMI side', url: im('alternate-2/') }, { n: 'Photo of the SDI side', url: im('alternate-3/') }],
 dist: 17, center: [.5, 0, 0], floor: -1.3,
 views: { main: { n: 'Overview', az: -40, el: 36, d: 15.5 }, hdmi: { n: 'HDMI side', az: -90, el: 8, d: 11 }, top: { n: 'Top', az: 0, el: 86, d: 14 }, sdi: { n: 'SDI side', az: 90, el: 8, d: 12 }, sdia: { n: 'SDI side, angled', az: 42, el: 36, d: 15.5 }, under: { n: 'Underside (not pictured)', az: 0, el: -86, d: 14 } },
 groups: [{ id: 'left', n: 'HDMI side', zoom: 5 }, { id: 'right', n: 'SDI side', zoom: 5 }],
 start: { n: 'Pick a connector or light', what: 'Drag to turn the converter. Tap a part to read what it does. The two lights follow the signal helper below.' },
 controls: [
  { id: 'hdmiin', n: 'HDMI input', label: 'HDMI INPUT', g: 'left', what: 'Takes the HDMI source. Where it goes depends on the mode.', spec: [['Connector', 'HDMI Type A'], ['Formats', 'PAL, NTSC, 720p, 1080i and 1080p up to 60 Hz']], p: [1], go: '3|2|0', k: 'camera laptop source' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUTPUT', g: 'left', what: 'Sends out the SDI or the HDMI input. Which one depends on the mode.', spec: [['Connector', 'HDMI Type A']], p: [1], go: '2|0|2', k: 'monitor tv' },
  { id: 'hdmilock', n: 'HDMI input light', label: 'HDMI INPUT LOCK', g: 'left', what: 'Shows what comes in on the HDMI input.', pos: lights, ref: TOP, go: 'x|0|x', k: 'led lamp lampje status' },
  { id: 'sdiin', n: 'SDI input', label: 'SDI INPUT', g: 'right', what: 'Takes the SDI source: SD, HD or 3G. Where it goes depends on the mode.', spec: [['Connector', 'BNC'], ['3G', 'Level A or B']], p: [1], go: '2|0|2', k: 'bnc camera source' },
  { id: 'sdiout', n: 'SDI output', label: 'SDI OUTPUT', g: 'right', what: 'Sends out the HDMI or the SDI input. Which one depends on the mode.', spec: [['Connector', 'BNC'], ['3G', 'Level A or B']], p: [1], go: '3|2|0', k: 'bnc' },
  { id: 'sdilock', n: 'SDI input light', label: 'SDI INPUT LOCK', g: 'right', what: 'Shows what comes in on the SDI input.', pos: lights, ref: TOP, go: 'x|x|0', k: 'led lamp lampje status' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'right', what: 'Powers the unit. It is also for control and firmware updates from a computer. A power supply and a USB cable come with the unit.', spec: [['Voltage', '4.4 to 5.25 V DC'], ['Power', 'Under 2.5 W'], ['Connector', 'USB-C in the photo and on the dealer’s page, Micro USB in the 2017 brochure']], p: [1], k: 'power supply psu voeding firmware update micro usb type c' }
 ],
 tasks: [
  { n: 'Turn an HDMI source into SDI', say: 'laptop or camera to switcher, hdmi to sdi, omzetten', steps: ['Connect the source to HDMI INPUT.', 'Take the signal from SDI OUTPUT.', 'This works in modes 1, 2 and 4. In mode 1, the HDMI source goes to both outputs when nothing comes in on SDI.'], c: ['hdmiin', 'sdiout'], go: '0|2|0', p: [1] },
  { n: 'Turn an SDI source into HDMI', say: 'sdi to hdmi, tv, monitor, omzetten', steps: ['Connect the source to SDI INPUT.', 'Take the signal from HDMI OUTPUT.', 'This works in modes 1, 2 and 3. In mode 1, the SDI source goes to both outputs when nothing comes in on HDMI.'], c: ['sdiin', 'hdmiout'], go: '0|0|2', p: [1] },
  { n: 'Convert both ways at the same time', say: 'two conversions, bi-directional, beide kanten op', steps: ['Connect both sources.', 'In mode 1 or 2, HDMI INPUT goes to SDI OUTPUT and SDI INPUT goes to HDMI OUTPUT.'], c: ['hdmiin', 'sdiin'], go: '1|2|2', p: [1] },
  { n: 'Send one SDI source to both outputs', say: 'loop through, sdi distribution, splitter, doorlussen', steps: pick(2), c: ['sdiin', 'usb'], go: '2|0|2', p: [1] },
  { n: 'Send one HDMI source to both outputs', say: 'loop through, hdmi splitter, doorlussen', steps: pick(3), c: ['hdmiin', 'usb'], go: '3|2|0', p: [1] },
  { n: 'See if a source comes in', say: 'no signal, no picture, geen beeld, geen signaal', steps: ['Look at the light next to that input.', 'Orange means no signal, green HD or 3G, and red SD.'], c: ['hdmilock', 'sdilock'], go: 'x|0|0', p: [1], ref: TOP },
  { n: 'Power the converter', say: 'usb power, power bank, voeding', steps: ['Connect the supplied power supply, or another USB supply of 4.4 to 5.25 V DC, to the USB port.'], c: ['usb'], p: [1] }
 ],
 menus: { title: 'The four modes', intro: 'A helper made for this guide, not a screen of the MD-LX. Choose a mode and what comes in, and see what goes out. The lights on the model above follow.', frame: 'menu.html', tabs: [{ n: 'Modes', p: 1, items: [0, 1, 2, 3].map(mode) }] },
 modelNote: 'Built to the maker’s published size. Both ends follow straight-on photos of the MD-LX, and the top and front follow an angled photo. The photos do not show the rear and the underside, so those are blank and marked.',
 unsure: ['The positions of the printing are measured from one angled photo. They can be off by about 1 mm.', 'The photos show the unit switched off. The colours of the lights come from the printing on the top.', 'The length of the SDI sockets is read from one angled photo.'],
 gaps: [
  'I found no operating manual, only the maker’s brochure. If you have a manual, send it and the guide can go further.',
  'The brochure lists four modes and says that USB is for control. It does not show the control program, or say how to choose a mode in it.',
  'The brochure does not say which mode a new unit starts in.',
  'The brochure does not say what an output sends when its input has no signal.',
  'The brochure does not say if the lights keep showing an input that the mode does not use. The helper shows them for both inputs.',
  'The brochure says that the unit converts between 3G level A and B, but not how to choose the level.',
  'The brochure says Micro USB. The photos and the dealer’s page show USB-C. Look at your own unit before you buy a cable.',
  'The second screw above the USB port is not described. The maker’s logo and the HDMI logo are left out, and the name MD-LX is in a plain letter.'
 ],
 build: k => MDLX(k)
});
}
