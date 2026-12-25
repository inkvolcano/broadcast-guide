/* Cyanview NIO. Facts: the maker's online manual (support.cyanview.com), read on 25 December 2026. p = name of the manual page. */
{
const B = 'https://support.cyanview.com/docs/', MAP = { 'NIO': B + 'products/nio/', 'Tally overview': B + 'configure/tally-preview/tally-overview', 'Preview and touchdown': B + 'configure/tally-preview/preview-touchdown', 'RCP web interface': B + 'products/rcp/configuration-web-interface', 'Tethering': B + 'configure/networking/tethering', 'Cellular': B + 'configure/remote-wireless/cellular', 'GPIO dongle': B + 'products/rcp/gpio-dongle' };
const N = 'NIO', TA = 'Tally overview', I = (n, go, p, what, opts) => ({ n, go, p, what, ...(opts ? { opts } : {}) });
Guide({
 title: 'Cyanview NIO', maker: 'Cyanview', example: 'tally input, gpio, red tally, polarity',
 intro: 'A network box with 16 contacts for tally and other GPIO signals. The RCP finds it by itself and uses its inputs and outputs over the network.',
 manual: { url: MAP[N], name: 'Cyanview NIO manual (web page)', label: n => n, note: 'The manual is a set of web pages. Every link opens the page with the name shown.', page: p => MAP[p] || MAP[N] },
 sources: [{ n: 'Cyanview: Tally overview', url: MAP[TA] }, { n: 'Cyanview: RCP configuration web interface', url: MAP['RCP web interface'] }],
 dist: 17, center: [0, 1.2, 0], floor: 0,
 views: { main: { n: 'From above', az: -35, el: 48, d: 16 }, top: { n: 'Top', az: 90, el: 84, d: 15 }, net: { n: 'Network end', az: -90, el: 22, d: 12 }, term: { n: 'Contacts', az: 90, el: 60, d: 8 } },
 groups: [{ id: 't', n: 'Top', zoom: 7 }, { id: 'n', n: 'Network end', zoom: 7 }, { id: 'b', n: 'Case', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the box. Tap a part to read what it is.' },
 controls: [
  { id: 'term', n: 'GPIO contacts', label: 'No label', g: 't', what: 'Two rows of spring contacts for the wires of the 16 GPIO.', use: 'In the RCP the inputs are called I1 to I16 and the outputs O1 to O16.', warn: 'Use a plain contact between the wires, or a voltage below 5 V. More is not allowed on an input.', note: 'The photo shows two rows of nine. The manual does not say which contact is which number, so check the box itself.', spec: [['Output low', '0 V'], ['Output high', '5 V'], ['Output current', '500 µA']], p: N, go: 'i', k: 'gpi gpo tally input output pinout terminal wago klem draad ingang uitgang' },
  { id: 'lan', n: 'Network', label: 'No label', g: 'n', what: 'Connects the NIO to the same switch as the RCP.', use: 'You do not need to set it up. The RCP finds it and shows it in light gray.', p: N, k: 'ethernet rj45 lan switch netwerk' },
  { id: 'usb', n: 'USB', label: 'No label', g: 'n', what: 'Two USB ports. A phone or a 4G stick here gives the NIO internet.', use: 'It does not matter which port you use.', p: ['Tethering', 'Cellular'], k: 'tethering phone 4g dongle modem telefoon' },
  { id: 'pin', n: 'Metal part at the end', label: 'No label', g: 'b', what: 'A small metal part that sticks out at the end across from the network port. The manual does not say what it is.', p: N, k: 'connector power antenna' },
  { id: 'case', n: 'Case', label: 'CY - NIO', g: 'b', what: 'A box with a blue lid, held by four screws.', use: 'Need more than 16 contacts? Put more NIOs on the network.', note: 'A NIO can also hold the licenses that let Sony RCPs work with cameras on the Cyanview network.', p: [N, 'RCP web interface'], k: 'sony rcp license several behuizing licentie' }
 ],
 menus: { title: 'The GPIO page of the RCP', intro: 'You set up the NIO on the GPIO page in the web interface of the RCP. This is a working copy, redrawn from the pictures in the manual.', frame: 'menu.html', tabs: [
  { n: 'GPIO', items: [
   I('Red Tally, Green Tally, Call, GPIO, Preview', 'm0', [N, TA], 'Chooses which signal you link in the tables. Red Tally is chosen at first.'),
   I('GPI, I1 to I16', 'i', [N, TA], 'The inputs of the NIO. Click where an input meets a camera to link them.'),
   I('L and H', 'i', TA, 'Appears next to an input that is linked. L means that the signal works at a low level, H at a high level. Click to change.', ['L', 'H']),
   I('GPO, O1 to O16', 'o', [N, TA], 'The outputs of the NIO. Click where a camera meets an output to link them.')] }] },
 tasks: [
  { n: 'Connect a NIO to an RCP', say: 'install discover add setup aansluiten', steps: ['Switch on the RCP and the NIO.', 'Connect both to the same network switch.', 'Open the GPIO page in the web interface of the RCP. The NIO is there in light gray.'], p: N, c: ['lan'], go: 'i' },
  { n: 'Bring tally from a switcher into the RCP', say: 'gpi tally input red contact closure schakelaar ingang', steps: ['Wire the tally contact of the switcher to an input of the NIO.', 'Open the GPIO page of the RCP and choose Red Tally.', 'Click where the row of that input meets the camera.', 'If the tally works the wrong way round, click L to change it to H.'], p: [TA, N], c: ['term'], go: 'i' },
  { n: 'Send tally to a light or another device', say: 'gpo output lamp uitgang', steps: ['Open the GPIO page of the RCP and choose Red Tally or Green Tally.', 'Click where the row of the camera meets an output of the NIO.', 'Wire that output. It gives 5 V at only 500 µA, so it cannot power a lamp by itself.'], p: [N, TA], c: ['term'], go: 'o' },
  { n: 'Change an input from low to high', say: 'polarity invert reversed omkeren', steps: ['Open the GPIO page of the RCP.', 'Find the row of the input that is linked.', 'Click L to change it to H, or H to change it to L.'], p: TA, go: 'i' }],
 modelNote: 'Built from the one photo in the manual, which shows the box from above. The maker’s logo is left out.',
 unsure: ['The size. The maker gives none. It is about 78 x 50 mm, worked out from the photo with the network port as scale.', 'The height of the box and of the contacts. The height is taken from the RIO, which has the same kind of case.', 'The front of the network and USB ports. The photo shows only their top edge, so they are drawn as on the RIO.'],
 gaps: ['The sides and the bottom are not pictured, so they are plain here.', 'Where the power goes in and which voltage it needs. The manual says only to power the NIO.', 'Which contact belongs to which number.'],
 build: k => CyBox(k, 'n')
});
}
