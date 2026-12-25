/* SKAARHOJ ETH-LANC Link. Facts: the maker's user manual of 17 November 2026. p = printed page, PDF page = p + 1. Case, connection plate and page: ../skaarhoj-air-fly/box.js */
{
const D = { sku: 'ETH-LANC-LINK-V2', date: '17 November 2026', mb: '2 MB',
 link: {"ip": "192.168.8.221", "mask": "255.255.248.0", "gw": "192.168.10.1", "dhcp": 1, "kind": "lanc", "ph": "e.g. ETH-LANC Link 1", "reset": "Hold the config button while you give the unit power, and keep holding it. The status light turns blue, then white, and after 10 seconds red. This clears everything, also the network settings.", "pg": {"signin": 17, "adv": 19, "fw": 20, "reset": 21, "serial": 22, "disco": 14, "usb": 15, "setip": 16, "clean": 29, "net": 18, "control": 26, "camera": 27, "http": 28}, "name": "ETH-LANC Link"},
 name: 'ETH-LANC Link', box: 'small', dist: 16.5, pc: [9, 10], pe: [10], status: 'Green: a camera answers on the cable. Red: no camera answers. It also shows the steps of a factory reset with the config button.', over: { status: { p: [10, 27], go: 'camera' } }, config: "Hold it while you give the unit power. The status light turns blue, white after 2 seconds and red after 10 seconds. Then all settings are cleared, also the network settings.", erase: "Erases the firmware when you press it while the unit is on. After that you must upload new firmware over Micro USB. Only for a unit that no longer works and cannot be updated in another way.",
 labels: { lan: 'Ethernet', dc: '12V(+)' }, prints: [['Ethernet', 0, 9.75, 1.9], ['12V(+)', 13.5, 9.75, 1.9]],
 example: 'zoom, record, camera not detected, ip address',
 intro: 'A small box that controls a camera with a LANC connection over the network. It does basic functions such as zoom, iris, and record start and stop. It weighs 106 g.',
 view: { v: { main: { n: 'Box', az: -30, el: 24, d: 16.5 }, front: { n: 'Front', az: 0, el: 4, d: 13 }, rear: { n: 'Rear', az: 180, el: 4, d: 13 }, top: { n: 'Top', az: -30, el: 70, d: 16.5 }, side: { n: 'Side', az: -90, el: 4, d: 16.5 } }, c: [0, 1.4, 0] },
 parts: [
  { id: 'lanc', n: 'LANC connector', label: 'LANC', p: [24], what: 'Connects to the remote connector of the camera. For Sony and compatible cameras, and for Canon cameras with the RC-V100 protocol.', use: 'Choose the protocol on the page Camera.', spec: [['Connector', '2.5 mm']], go: 'camera', k: 'remote cable sony canon rc-v100 jack kabel' },
  { id: 'cam', n: 'Camera selector', label: 'ADR#', p: [24], what: 'A rotary switch with the numbers 0 to 9 for the camera. The manual only names it.', k: 'address number id nummer kiezen' },
  { id: 'screw', n: 'Metal screw', p: [10], what: 'A bright screw on the front. The manual pictures it but does not explain it.' }],
 tasks: [{ n: 'Check if the camera is found', say: 'camera not detected no control cable status geen verbinding', steps: ['Look at the status light on the rear. Green means that the camera answers, red means that it does not.', 'Is it red? Check the cable and turn on the camera.', 'Open the page Camera and check that the protocol fits your camera.'], p: [27], go: 'camera', c: ['status', 'lanc'] },
  { n: 'Use a Canon cinema camera', say: 'canon rc-v100 c300 xf protocol instellen', steps: ['Open the page Camera.', 'Choose RC-V100. This is for Canon cinema cameras and the XF and ME series.', 'Press Save and Reboot.'], p: [27], go: 'camera', c: ['lanc'] },
  { n: 'Test the zoom', say: 'zoom in out tele wide test', steps: ['Open the web page of the box. The page Control opens.', 'Use Zoom Control and watch the lens of the camera.'], p: [26], go: 'control', c: ['lanc'] }],
 modelNote: 'Built from the manual: the technical drawing on page 10 (86 x 57 x 26 mm), the connections on page 9 and the photo on the cover.',
 unsure: ['The manual shows the rear plate only as a gray drawing. In the model it is black, like the front.', 'The depth of the grooves on the side is not in the drawing.'],
 gaps: ['The manual names the camera selector switch but does not explain its positions.', 'The page About is not pictured, so the copy does not open it.'],
 parts3d: A => { const { P, k, T } = A, { cy, rg, put } = P;
  for (const [t, x, y, h] of [['LANC', -15.7, -5.6, 1.8], ['ADR#', 15.2, -5.4, 1.8], ['ETH-LANC Link', 9.6, -9.7, 1.6]]) A.print(t, x, y, h);
  { const g = new T.Group; g.add(rg(2.2, 1.5, .5, P.dark('#1c1d1f', .4))); g.add(cy(1.5, .1, P.HOLE)); A.part('lanc', g, -15.75, 0); }
  { const g = new T.Group; g.add(cy(3, 1.1, k.mat('#c4c8cb', { metalness: .5, roughness: .4 }), { top: 2.6 })); put(g, cy(1.2, .06, P.HOLE, { seg: 6 }), 0, 0, 1.1); A.part('screw', g, -1.5, 3.5); }
  SkRotary(A, 'cam', 15.2, 1.7, 5, '0123456789', 2.95, 2.4); }
};
Guide(SkBoxPage(D));
}
