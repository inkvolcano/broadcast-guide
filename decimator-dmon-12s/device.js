/* Decimator Design DMON-12S. Facts: hardware manual for firmware version 1.3. p = printed page; the PDF page is one higher. Text that is the same for the three long multiviewers: ../decimator-shared/dmon-guide.js */
{
const DS = DMONDOC + 'Specifications/Decimator/DD-12S-Specifications.pdf', SP = { t: 'DMON-12S brochure', n: 'specifications', s: 'brochure', u: DS }, N12 = Array.from({ length: 12 }, (_, i) => i + 1), z = i => -97.4 + 14.93 * i;
DmonGuide({
 name: 'DMON-12S', gpiMode: 1, outs: 2, outIds: ['sdiout1', 'sdiout2'], pinPages: [1, 12, 13], pics: 'eleven', example: 'tally, umd, layout, lights',
 intro: 'A small multiviewer that puts up to 12 SDI sources in one picture, with names, tallies, audio meters and safe areas, on two SDI outputs and an HDMI output.',
 manual: { url: DMONDOC + 'Manuals/Decimator/DD-12S-Manual.pdf', date: 'firmware version 1.3, 2015', note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the DMON-12S (V1.1), copy at Markertek: size, power, connectors, lights', url: DS }, { n: 'Photo of the top', url: DMONIM('DEC-DMON-12S', 'alternate-1/') }, { n: 'Photo of the SDI side', url: DMONIM('DEC-DMON-12S', 'alternate-3/') }, { n: 'Photo of the HDMI side', url: DMONIM('DEC-DMON-12S', 'alternate-4/') }],
 spec: SP, left: [],
 leds: [
  { id: 'leds', n: 'Lock status lights', label: 'LOCK STATUS LEDS', g: 'left', what: 'Twelve small lights, one for each SDI input. They show if the unit sees a signal, and which kind. The colours are printed on the top.', pos: [['Off', 'No input signal'], ['Green', 'SD'], ['Red', 'HD'], ['Blue', '3G']], ref: SP, k: 'led lamp signal present no signal indicator' },
  { id: 'pwr', n: 'Power light', label: 'POWER LED', g: 'left', what: 'Shows that the unit has power.', ref: SP, k: 'led lamp on' }],
 right: [...N12.map(n => ({ id: 'in' + n, n: 'SDI input ' + n, label: 'SDI INPUT ' + n, g: 'right', what: `SDI source ${n}, SD, HD or 3G. The unit finds the format by itself, and the inputs do not have to be in sync.`, spec: [['Connector', 'BNC'], ['3G', 'Level A and level B']], p: [1, 6], go: 'r|w' + n, k: 'camera source' })),
  ...[1, 2].map(n => ({ id: 'sdiout' + n, n: 'SDI output ' + n, label: 'SDI OUTPUT ' + n, g: 'right', what: 'Sends out the same picture as the HDMI output: the multiviewer, or one window.', spec: [['Connector', 'BNC'], ['3G', 'Level A or level B, chosen with 3G Output is B']], p: [1, 3, 5], ref: SP, go: 'c|out', k: 'program monitor' }))],
 tasks: [
  { n: 'Connect tally lights', say: 'tally, on air, red light, gpi, contact closure, rood lampje', steps: ['Leave GPI Mode at 00.', 'Use the pins of the GPI socket for the green and red tally of each window. The list is at the GPI socket.', 'In Control, choose Border, Out Safe Action or Tally Boxes at Apply Tally to.'], c: ['gpi'], go: 'p|gpi', p: [5, 12] },
  { n: 'Switch the outputs with external buttons', say: 'remote switching, gpi, relay, afstandsbediening', steps: ['In GPI, set GPI Mode to 01.', 'Pins 12 to 17 choose the odd windows, pins 31 to 36 the even windows and pin 18 the multiviewer.', 'Pin 37 steps through the outputs. Pins 18 and 37 also work in mode 00.'], c: ['gpi'], go: 'p|gpi', p: [12, 13] }],
 modelNote: 'Built to the maker’s published size. The top, the HDMI side and the SDI side follow photos of the DMON-12S. No picture shows the underside or the end next to the screen, so those are blank and marked.',
 unsure: [],
 gaps: [
  'Lock status lights: the maker’s photo has BLUE = 3G printed on the top, and this guide follows it. The picture in brochure V1.1 has ORANGE = 3G and BLUE = Output Mode instead. The manual does not describe the lights, so look at the text on your own unit.',
  'The lights stay dark on the model.',
  'GPI Mode 00: the manual lists the green tally of windows 1, 3 and 5 twice (pins 3 to 5 and 15 to 17), and that of windows 2, 4 and 6 too (pins 22 to 24 and 34 to 36). That may be a misprint. This guide lists what is printed.',
  'BACK2STATUS TIME: the manual leaves out 10 minutes here, although LCD OFF TIME has it.',
  'The manual does not say what switches a GPI pin on, such as a connection to ground, nor how the pins are numbered on the socket.',
  'The manual says that the SDI and HDMI outputs are linked. It does not describe the two SDI outputs one by one.'],
 build: {
  print: [['DMON-12S', 9.6, 59.5, .3, 51.4], ['12 CHANNEL MULTIVIEWER', 4, 54.8, -.1, 62.1], ['with', 4, 8.6, -.2, 67.9], ['SDI and HDMI OUTPUTS', 4, 47.8, -.2, 73.6], ['for 3G/HD/SD', 4, 27.5, -.2, 79.4]],
  left: [{ z: -67.4, d: 1, t: [['GPI', 3]] }, { z: 45.6, d: -1, t: [['HDMI', 4.8], ['OUTPUT', 7.1]] }, { z: 75.1, d: 1, t: [['USB', 3.4]] }, { z: 90.7, a: 1, t: [['+5V to', 5.5], ['+32V DC', 7.2]] }],
  small: [...N12.map((n, i) => ['' + n, n > 9 ? 2.2 : 1, -48.5, -28.2 + 5.59 * i]), ['POWER LED', 10.2, -48.3, 61.5], ['LOCK STATUS LEDS', 16, -45.8, -2.8], ['OFF = No Input Signal', 18.5, -45.8, -.2], ['GREEN = SD', 10.3, -45.8, 2.3], ['RED = HD', 8.2, -45.8, 4.9], ['BLUE = 3G', 8.8, -45.8, 7.4]],
  lines: [[-45.8, -1.7, -29.8, -1.7]],
  right: Array.from({ length: 14 }, (_, i) => ({ z: z(i), d: i < 12 ? -1 : 1, t: [i < 12 ? ['SDI INPUT ' + (i + 1), i > 8 ? 11.2 : 10.1] : ['SDI OUTPUT ' + (i - 11), 12.1]] })),
  bncL: [], bncR: [...N12.map(n => 'in' + n), 'sdiout1', 'sdiout2'], leds: [...N12.map((_, i) => ['leds', -27.8 + 5.52 * i, 19.2]), ['pwr', 61, 19.4]], gpi: -66.7, hdmi: 45.4, usb: 74.9, dc: 90.9 }
});
}
