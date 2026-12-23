/* Decimator Design DMON-16S. Facts: hardware manual for firmware version 1.3. p = printed page; the PDF page is one higher. Text that is the same for the three long multiviewers: ../decimator-shared/dmon-guide.js */
{
const DS = DMONDOC + 'Specifications/Decimator/DD-16S-Specifications.pdf';
const input = n => ({ id: 'in' + n, n: 'SDI input ' + n, label: 'SDI INPUT ' + n, g: n > 13 ? 'left' : 'right', what: `SDI source ${n}, SD, HD or 3G. The unit finds the format by itself, and the inputs do not have to be in sync.` + (n == 13 ? ' The arrow printed next to it points outwards, like the one at the output.' : ''), spec: [['Connector', 'BNC'], ['3G', 'Level A and level B']], p: [1, 6], go: 'r|w' + n, k: 'camera source' });
const z = i => -97.4 + 14.93 * i, w = n => n > 9 ? 11.2 : 10.1;
DmonGuide({
 name: 'DMON-16S', gpiMode: 1, outs: 1, outIds: ['sdiout'], pinPages: [1, 13, 14], pics: 'twelve',
 intro: 'A small multiviewer that puts up to 16 SDI sources in one picture, with names, tallies, audio meters and safe areas, on an SDI and an HDMI output.',
 manual: { url: DMONDOC + 'Manuals/Decimator/DD-16S-Manual.pdf', date: 'firmware version 1.3, 2015', note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the DMON-16S (V1.0), copy at Markertek: size, power, connectors, SDI side', url: DS }, { n: 'Photo of the top', url: DMONIM('DEC-DMON-16S', 'alternate-3/') }, { n: 'Photo of the HDMI side', url: DMONIM('DEC-DMON-16S', 'alternate-4/') }],
 spec: { t: 'DMON-16S brochure', n: 'specifications', s: 'brochure', u: DS },
 left: [14, 15, 16].map(input),
 right: [...Array.from({ length: 13 }, (_, i) => input(i + 1)),
  { id: 'sdiout', n: 'SDI output', label: 'SDI OUTPUT', g: 'right', what: 'Sends out the same picture as the HDMI output: the multiviewer, or one window.', spec: [['Connector', 'BNC'], ['3G', 'Level A or level B, chosen with 3G Output is B']], p: [1, 3, 6], go: 'c|out', k: 'program monitor' }],
 tasks: [
  { n: 'Connect tally lights', say: 'tally, on air, red light, gpi, contact closure, rood lampje', steps: ['Leave GPI Mode at 00.', 'Use the pins of the GPI socket for the red and green tally of each window. The list is at the GPI socket.', 'In Control, choose Border, Out Safe Action or Tally Boxes at Apply Tally to.'], c: ['gpi'], go: 'p|gpi', p: [5, 13] },
  { n: 'Switch the output with external buttons', say: 'remote switching, gpi, relay, afstandsbediening', steps: ['In GPI, set GPI Mode to 02.', 'Pins 10 to 17 choose the odd windows, pins 29 to 36 the even windows and pin 18 the multiviewer.', 'Pin 37 steps through the outputs. It also does that in mode 01.'], c: ['gpi'], go: 'p|gpi', p: [13, 14] }],
 modelNote: 'Built to the maker’s published size. The top, the HDMI side and the SDI side follow pictures of the DMON-16S. No picture shows the underside or the end next to the screen, so those are blank and marked.',
 unsure: ['The size 220 x 103.7 x 29.5 mm is taken as the size of the case without the three SDI sockets that stick out.'],
 gaps: [
  'The manual does not say what switches a GPI pin on, such as a connection to ground, nor how the pins are numbered on the socket.',
  'The text next to SDI INPUT 13 is printed with an arrow that points outwards in the maker’s photo and in the brochure. The manual lists 16 inputs and one SDI output, so this guide treats it as an input.',
  'Input Status: the manual prints 163GB 1080p59.94 for input 16, without a colon. The practice screen does the same.'],
 build: {
  print: [['DMON-16S', 9.6, 60, .2, 44.9], ['16 CHANNEL MULTIVIEWER', 4, 54.5, .3, 55.7], ['with', 4, 8.6, 0, 61.7], ['SDI and HDMI OUTPUTS', 4, 47.8, -.2, 67.3], ['for 3G/HD/SD', 4, 27.6, -.2, 73.1]],
  left: [...[14, 15, 16].map((n, i) => ({ z: z(i), d: 1, t: [['SDI', 2.8], ['INPUT ' + n, 7.9]] })), { z: -22.2, d: 1, t: [['GPI', 3]] }, { z: 44.7, d: -1, t: [['HDMI', 4.8], ['OUTPUT', 7.1]] }, { z: 74.3, d: 1, t: [['USB', 3.4]] }, { z: 89.9, a: 1, t: [['+5V to', 5.5], ['+32V DC', 7.2]] }],
  right: Array.from({ length: 14 }, (_, i) => ({ z: z(i), d: i < 12 ? -1 : 1, t: [i < 13 ? ['SDI INPUT ' + (i + 1), w(i + 1)] : ['SDI OUTPUT', 10.4]] })),
  bncL: [['in14', -96.9], ['in15', -81.6], ['in16', -66.2]], bncR: [...Array.from({ length: 13 }, (_, i) => 'in' + (i + 1)), 'sdiout'], gpi: -21, hdmi: 45.1, usb: 74.6, dc: 91 }
});
}
