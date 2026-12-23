/* Decimator Design DMON-16SL. Facts: hardware manual for firmware version 1.2. p = printed page; the PDF page is one higher. Text that is the same for the long multiviewers: ../decimator-shared/dmon-guide.js */
{
const DS = DMONDOC + 'Specifications/Decimator/DD-16SL-Specifications.pdf', PH = DMONIM('DEC-DMON-16SL', ''), SP = { t: 'DMON-16SL brochure', n: 'specifications', s: 'brochure', u: DS }, PR = { t: 'Picture of the DMON-16SL', n: 'printing on the top', s: 'picture', u: PH };
const blank = ' No picture shows the socket itself, so the model points at its name on the top.', input = n => ({ id: 'in' + n, n: 'SDI input ' + n, label: 'SDI INPUT ' + n, g: n > 13 ? 'left' : 'right', what: `SDI source ${n}, SD, HD or 3G. The unit finds the format by itself, and the inputs do not have to be in sync.` + (n == 13 ? ' The arrow printed next to it points outwards, unlike the ones at inputs 1 to 12.' : n > 13 ? blank : ''), spec: [...(n > 13 ? [] : [['Connector', 'BNC']]), ['3G', 'Level A and level B']], p: [1, 5], go: 'r|w' + n, k: 'camera source' });
const z = i => -97.4 + 14.93 * i;
DmonGuide({
 name: 'DMON-16SL', noLeft: 1, outs: 0, outIds: [], lp: [1, 2], pics: 'nine', example: 'layout, umd, routing, format',
 intro: 'A small multiviewer that puts up to 16 SDI sources in one picture, with names, on an HDMI output.',
 manual: { url: DMONDOC + 'Manuals/Decimator/DD-16SL-Manual.pdf', date: 'firmware version 1.2, 2015', note: 'Page links open the maker’s own manual, in the copy that the dealer Markertek keeps online.' },
 sources: [{ n: 'Decimator Design brochure for the DMON-16SL (V1.0), copy at Markertek: size, power, connectors', url: DS }, { n: 'Picture of the DMON-16SL at Markertek: top, SDI side and printing', url: PH }],
 spec: SP, left: [14, 15, 16].map(input),
 right: [...Array.from({ length: 13 }, (_, i) => input(i + 1)),
  { id: 'nused', n: 'Unused socket', label: 'NOT USED', g: 'right', what: 'The unit has NOT USED printed next to this socket.', spec: [['Connector', 'BNC']], ref: PR, k: 'sdi output spare' }],
 tasks: [
  { n: 'Step through sources by itself', say: 'demo cycle, automatic switching, rotate, carousel, automatisch wisselen', steps: ['Go to Setup and press ENTER.', 'Press ▶ to Demo Cycle Time and press ENTER. Choose the seconds with ◀ and ▶, then press BACK.', 'Press ◀ to Demo Cycle and press ENTER.', 'Choose Output Select, MV Windows or MV Layouts with ◀ and ▶.', 'Press BACK. The change works when you leave the sub-menu.'], go: 'u|cyc', p: [9] }],
 modelNote: 'Built to the maker’s published size. The top and the SDI side follow the maker’s picture of the DMON-16SL. No picture shows the HDMI side, the underside or the end next to the screen, so those are blank and marked. The sockets on the HDMI side point at their names on the top.',
 unsure: ['The only picture shows the unit at an angle, so positions on the far side of the top can be off by a little more.'],
 gaps: [
  'No picture shows the sockets on the HDMI side: SDI inputs 14 to 16, HDMI, USB and power. The text describes them from the manual, the brochure and the printing on the top.',
  'The manual speaks of HDMI and SDI outputs. The brochure lists only the HDMI output, the unit has no SDI output printed on it, and the 14th socket on the SDI side is marked NOT USED. This guide follows the unit and the brochure.',
  'The text next to SDI INPUT 13 is printed with an arrow that points outwards. The manual and brochure list 16 inputs, so this guide treats it as an input.',
  'The list of main menus on page 1 leaves out UMDs, but pages 7 and 8 describe that menu. The practice screen puts it between Colours and Setup, in the order of the pages.',
  'Input Status: the manual prints 163GB 1080p59.94 for input 16, without a colon. The practice screen does the same.'],
 build: { noLeft: 1,
  print: [['DMON-16SL', 9.6, 66.3, -.1, 43.2], ['16 Channel MultiViewer', 4, 47.5, -.6, 53.8], ['with HDMI Output', 4, 36.5, -.6, 59.8], ['for 3G/HD/SD', 4, 27.5, -.7, 65.5]],
  left: [...[14, 15, 16].map((n, i) => ({ id: 'in' + n, z: -96.8 + 14.7 * i, d: 1, t: [['SDI', 2.8], ['INPUT ' + n, 7.9]] })), { id: 'hdmiout', z: 42.3, d: -1, t: [['HDMI', 4.8], ['OUTPUT', 7.1]] }, { id: 'usb', z: 71.5, d: 1, t: [['USB', 3.4]] }, { id: 'dc', z: 87, a: 1, t: [['+5V to', 5.5], ['+32V DC', 7.2]] }],
  right: Array.from({ length: 14 }, (_, i) => ({ z: z(i), d: i < 12 ? -1 : i < 13 ? 1 : 0, t: [i < 13 ? ['SDI INPUT ' + (i + 1), i > 8 ? 11.5 : 10.3] : ['NOT USED', 8.9]] })),
  bncL: [], bncR: [...Array.from({ length: 13 }, (_, i) => 'in' + (i + 1)), 'nused'] }
});
}
