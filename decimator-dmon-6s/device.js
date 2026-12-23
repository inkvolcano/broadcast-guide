/* Decimator Design DMON-6S. Facts: hardware manual for firmware version 1.3. p = printed page; the PDF page is one higher. Text that is the same for the three long multiviewers: ../decimator-shared/dmon-guide.js */
{
const BH = 'https://www.bhphotovideo.com/c/product/1091834-REG/decimator_dd_6s_6_channel_multi_viewer_with.html', PH = DMONIM('DEC-DMON-6S', ''), SP = { t: 'DMON-6S at B&H', n: 'specifications', s: 'dealer page', u: BH }, PR = { t: 'Picture of the DMON-6S', n: 'printing on the top', s: 'picture', u: PH }, N6 = [1, 2, 3, 4, 5, 6], z = i => -97.4 + 14.93 * i;
DmonGuide({
 name: 'DMON-6S', noLeft: 1, outs: 2, outIds: ['sdiout1', 'sdiout2'], pinPages: [1, 13], pics: 'nine', example: 'loop output, tally, umd, layout',
 intro: 'A small multiviewer that puts up to six SDI sources in one picture, with names, tallies, audio meters and safe areas. It passes every source on through a loop output.',
 manual: { url: 'https://www.adorama.com/col/productManuals/DEDD6S.pdf', date: 'firmware version 1.3, 2015-2023', note: 'Page links open the maker’s own manual, in the copy that the dealer Adorama keeps online.' },
 sources: [{ n: 'Specifications at the dealer B&H: size, power and number of connectors', url: BH }, { n: 'Picture of the DMON-6S at Markertek: top, SDI side and printing', url: PH }],
 spec: SP, left: [],
 leds: [
  { id: 'leds', n: 'Lock status lights', label: 'LOCK STATUS LEDS', g: 'left', what: 'Lights numbered 1 to 6. They show if the unit sees a signal, and which kind. No picture shows the lights themselves, so the model points at their printing on the top.', pos: [['Off', 'No input signal'], ['Green', 'SD'], ['Red', 'HD'], ['Blue', '3G']], ref: PR, k: 'led lamp signal present no signal indicator' },
  { id: 'pwr', n: 'Power light', label: 'POWER LED', g: 'left', what: 'A light for the power. No picture shows the light itself, so the model points at its name on the top.', ref: PR, k: 'led lamp on' }],
 right: [...N6.flatMap(n => [{ id: 'in' + n, n: 'SDI input ' + n, label: 'SDI INPUT ' + n, g: 'right', what: `SDI source ${n}, SD, HD or 3G. The unit finds the format by itself, and the inputs do not have to be in sync.`, spec: [['Connector', 'BNC'], ['3G', 'Level A and level B']], p: [1, 5], go: 'r|w' + n, k: 'camera source' },
   { id: 'loop' + n, n: `Loop output of input ${n}`, label: 'ACTIVE LOOP OUT', g: 'right', what: `Passes the signal of SDI input ${n} on to other equipment.`, spec: [['Connector', 'BNC']], p: [1], ref: PR, k: 'loop through active loop copy doorlussen' }]),
  ...[1, 2].map(n => ({ id: 'sdiout' + n, n: 'SDI output ' + n, label: 'SDI OUTPUT ' + n, g: 'right', what: 'Sends out the same picture as the HDMI output: the multiviewer, or one window.', spec: [['Connector', 'BNC'], ['3G', 'Level A or level B, chosen with 3G Output is B']], p: [1, 3, 5], go: 'c|out', k: 'program monitor' }))],
 tasks: [
  { n: 'Pass a source on to other equipment', say: 'loop through, sdi loop out, doorlussen, active loop', steps: ['Connect the source to an SDI INPUT.', 'Take the copy from the ACTIVE LOOP OUT that is joined to it by the printed line.'], c: ['in1', 'loop1'], p: [1] },
  { n: 'Connect tally lights', say: 'tally, on air, red light, gpi, contact closure, rood lampje', steps: ['Use the pins of the GPI socket for the green, red, blue and yellow tally of each window. The list is at the GPI socket.', 'In Control, choose Border, Out Safe Action or Tally Boxes at Apply Tally to.'], c: ['gpi'], go: 'c|tal', p: [5, 13] },
  { n: 'Switch the outputs with external buttons', say: 'remote switching, gpi, relay, afstandsbediening', steps: ['On the GPI socket, pins 15, 16 and 17 choose windows 1, 3 and 5, and pins 34, 35 and 36 windows 2, 4 and 6.', 'Pin 18 chooses the multiviewer.', 'Pin 37 steps through the outputs.'], c: ['gpi'], go: 'p', p: [13] }],
 modelNote: 'Built to the size that the dealer B&H gives. The top and the SDI side follow the maker’s picture of the DMON-6S. No picture shows the HDMI side, the underside or the end next to the screen, so those are blank and marked. The sockets on the HDMI side point at their names on the top.',
 unsure: ['The only picture shows the unit at an angle, so positions on the far side of the top can be off by a little more.'],
 gaps: [
  'No picture shows the sockets on the HDMI side: GPI, HDMI, USB and power. The text describes them from the manual and the printing on the top.',
  'GPI: the manual names this main menu in its list on page 2, but has no chapter about it and pictures no screen. It only lists the pins, on page 13.',
  'GPI pin 14: the manual prints Window 5 Tally Red, the same as pin 8. By the order of the list, Window 5 Tally Yellow would fit there. This guide lists what is printed.',
  'The manual does not say what switches a GPI pin on, such as a connection to ground, nor how the pins are numbered on the socket.',
  'The manual says that the SDI and HDMI outputs are linked. It does not describe the two SDI outputs one by one.',
  'The lock status lights and the power light are only known from the printing on the top. The manual does not describe them.'],
 build: { noLeft: 1,
  print: [['DMON-6S', 9.6, 54.6, -.7, 51.1], ['6 CHANNEL MULTIVIEWER', 4, 52.1, -1.2, 62.1], ['with', 4, 8.6, -1, 67.9], ['SDI and HDMI OUTPUTS', 4, 47.8, -1.2, 73.6], ['for 3G/HD/SD', 4, 27.2, -1.1, 78.9]],
  left: [{ id: 'gpi', z: -67.4, d: 1, t: [['GPI', 3]] }, { id: 'hdmiout', z: 45.4, d: -1, t: [['HDMI', 4.8], ['OUTPUT', 7.1]] }, { id: 'usb', z: 74.6, d: 1, t: [['USB', 3.4]] }, { id: 'dc', z: 90.4, a: 1, t: [['+5V to', 5.5], ['+32V DC', 7.2]] }],
  small: [...N6.map((n, i) => ['' + n, 1, -48.5, -12.7 + 5.64 * i, 'leds']), ['POWER LED', 10.2, -48.4, 60.9, 'pwr'], ['LOCK STATUS LEDS', 16.3, -45.9, -3.6, 'leds'], ...[['OFF', 3.4, '= No Input Signal', 14.3], ['GREEN', 5.4, '= SD', 3.7], ['RED', 3.4, '= HD', 4.2], ['BLUE', 4.3, '= 3G', 4]].flatMap(([a, w, b, v], i) => [[a, w, -45.9, -1 + 2.55 * i, 'leds'], [b, v, -38.9, -1 + 2.55 * i, 'leds']])],
  lines: [[-45.9, -2.5, -29.6, -2.5], ...N6.flatMap((_, i) => { const a = z(2 * i), b = z(2 * i + 1), x = 45.4 - i * .14; return [[x, a, x, b], [x, a, x + 1, a], [x, b, x + .5, b]]; })],
  right: Array.from({ length: 14 }, (_, i) => ({ z: z(i), d: i < 12 && !(i % 2) ? -1 : 1, dx: i < 12 && i % 2 ? .6 : 0, gap: i < 12 ? i % 2 ? 2.7 : 3.4 : 2.1, t: [i > 11 ? ['SDI OUTPUT ' + (i - 11), 12.1] : i % 2 ? ['ACTIVE LOOP OUT', 15.6] : ['SDI INPUT ' + (i / 2 + 1), 10.1]] })),
  bncL: [], bncR: [...N6.flatMap(n => ['in' + n, 'loop' + n]), 'sdiout1', 'sdiout2'] }
});
}
