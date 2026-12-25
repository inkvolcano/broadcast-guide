/* SKAARHOJ SDI-B4 Link. Facts: the maker's sheet "SDI-B4 Link Upgrade Instructions" (28 January 2020) and the product page with photos at Markertek.
   Positions were measured on the straight photos of both ends. Case: ../skaarhoj-air-fly/box.js */
{
const SHOP = 'https://www.markertek.com/product/ska-sdi-b4linkv1/skaarhoj-sdi-b4-link-v1-sdi-b4-link-camera-lens-control-extractor-over-sdi-for-blackmagic';
const D = { box: 'sdib4', body: '#00203f', front: '#002a4e', rear: '#002d5e', parts3d: A => { const { P, k, T } = A, { rb, cy, bx, rg, put } = P, H = P.HOLE, CH = k.mat('#c4c7c9', { metalness: .8, roughness: .3 }), NI = k.mat('#b9b5ab', { metalness: .8, roughness: .3 }), BL = P.dark('#0b0b0c', .6);
  const ring = (x, y, rear) => { const g = new T.Group, M = k.mat('#aeb2b5', { metalness: .8, roughness: .3 }), t = k.mesh(new T.TorusGeometry(4.35 * A.s, 1.15 * A.s, 14, 44), M); g.add(cy(1.7, 3.4, M)); t.rotation.y = Math.PI / 2; put(g, t, 0, 0, 7); A.part('eye', g, x, y, { zoom: 5 }, rear); };
  /* end with the lens connector */
  for (const [t, x, y, h] of [['TLY', -16.8, 10.2, 1.9], ['LENS', 1.3, 10.2, 1.9], ['CAM#', 14.5, 10.2, 1.9], ['GND-OUT-VIN', -13.7, 1.15, 1.35], ['SDI-B4 LINK', 10, -10.2, 1.7]]) A.print(t, x, y, h);
  { const g = new T.Group; g.add(rg(2.7, 2.4, .1, H)); g.add(cy(2.5, .7, k.mat('#a9abb0', { roughness: .45, metalness: 0 }), { top: 2 })); A.part('tly', g, -16.9, 5.7); }
  { const g = new T.Group, G = k.mat('#3f9a5c', { roughness: .55, metalness: 0 }), I = P.dark('#173d27', .7); put(g, bx(12, 7.4, 2.2, G), 0, 0, 1.1); put(g, bx(12, .9, 5, G), 0, -3.25, 4.4); put(g, bx(12, .7, 5, G), 0, 3.35, 4.4); for (const x of [-5.75, -1.9, 1.9, 5.75]) put(g, bx(.5, 7.4, 5, G), x, 0, 4.4); put(g, bx(11.4, 6, .1, I), 0, 0, 2.25); for (const x of [-3.8, 0, 3.8]) { put(g, bx(1, 1, 4.6, k.mat('#c9ccce', { metalness: .7, roughness: .35 })), x, 0, 4.4); put(g, bx(1.4, 1, 1.4, G), x, 2.9, 6); } A.part('term', g, -13.75, -3.8); }
  { const g = new T.Group; g.add(rg(7, 5.8, 1.4, CH)); put(g, rg(6.5, 5.3, 7.2, CH), 0, 0, 1); put(g, rg(6.75, 5.3, 1.1, CH), 0, 0, 7.2); g.add(cy(5.3, 4.6, BL)); for (const [a, w] of [[Math.PI / 2, 1.8], [0, 1.2], [Math.PI, 1.2], [-Math.PI / 2, 1.2]]) { const b = bx(.7, w, 3.6, BL); b.rotation.z = a; put(g, b, Math.cos(a) * 5.05, Math.sin(a) * 5.05, 6.4); }
   const pin = (x, y) => { put(g, rg(.55, .3, .5, P.GOLD), x, y, 4.6); }; for (let i = 0; i < 9; i++) { const a = Math.PI / 2 + (i + .5) / 9 * Math.PI * 2; pin(Math.cos(a) * 3.05, Math.sin(a) * 3.05); } for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + i / 3 * Math.PI * 2; pin(Math.cos(a) * 1.15, Math.sin(a) * 1.15); } A.part('lens', g, 1.4, -.2); }
  SkRotary(A, 'cam', 14.5, -.2, 4.9, '0123456789ABCDEF', -Math.PI / 2, -Math.PI / 2);
  ring(28.6, -8.6);
  /* end with the SDI connectors */
  A.print('IN – 3G-SDI – OUT', -7.7, 10.1, 2.1, {}, 1); A.print('12V (+)', 17.2, 10.1, 2.1, {}, 1);
  const bnc = (id, x) => { const g = new T.Group; g.add(cy(8, .6, NI)); put(g, cy(7.4, 2, NI, { seg: 6 }), 0, 0, .5); put(g, rg(5.4, 4.5, 9.5, NI), 0, 0, 2.4); put(g, rg(5.75, 4.5, 1, NI), 0, 0, 2.5); put(g, rg(5.05, 4.2, .8, NI), 0, 0, 11.9); put(g, cy(4.5, 6.5, k.mat('#8b8983', { metalness: .6, roughness: .4 })), 0, 0, 2.4); put(g, cy(2.6, 2.6, k.mat('#e9e8e4', { roughness: .6, metalness: 0 })), 0, 0, 8.9); put(g, cy(.75, .5, P.GOLD), 0, 0, 11.4); put(g, cy(.35, .06, H), 0, 0, 11.9); for (const d of [-1, 1]) { const b = cy(1, 1.7, NI); b.rotation.y = d * Math.PI / 2; put(g, b, d * 5.1, 0, 8.6); } A.part(id, g, x, -.6, { zoom: 4.5 }, 1); };
  bnc('in', -17.2); bnc('out', 1.5);
  { const g = new T.Group, B = P.dark('#17181a', .55), n = 8, oct = Array.from({ length: 24 }, (_, i) => { const a = -i / 24 * Math.PI * 2, r = i % 3 ? 3.15 : 2.85; return [Math.cos(a) * r, Math.sin(a) * r]; }); g.add(rb(10.7, 10.7, .12, .3, H)); g.add(P.holed(P.shape(P.rr(10.1, 10.1, .3)), [oct], 1.4, B, .1)); put(g, cy(3.2, .1, H), 0, 0, .2); put(g, cy(1.15, 1, CH, { top: .8 }), 0, 0, .3); A.part('dc', g, 17.3, -1.8, { zoom: 5 }, 1); }
  ring(-29.5, -8.8, 1);
 } };
const IT = (n, go, p, what, opts) => ({ n, go, p, what, ...(opts ? { opts } : {}) });
Guide({
 title: 'SKAARHOJ SDI-B4 Link', maker: 'SKAARHOJ', example: 'iris, tally, camera number, firmware',
 intro: 'An older small box that lets you control the iris of an analog B4 lens over SDI. It reads the camera control data that a Blackmagic ATEM switcher puts in its SDI signal, and turns it into iris control, a tally light and a relay. It works on its own, without a network. It is discontinued.',
 manual: { url: 'https://www.skaarhoj.com/_files/ugd/9c7364_571f032948554692be461360a13f6bad.pdf', name: 'SDI-B4 Link Upgrade Instructions (PDF)', date: '28 January 2020', offset: 0, size: '2 MB' },
 sources: [{ n: 'Product page with photos and specifications (Markertek)', url: SHOP }, { n: 'Firmware files at SKAARHOJ', url: 'https://www.skaarhoj.com/legacy-standalone' }],
 dist: 17, center: [0, 1.1, 0], floor: 0,
 views: { main: { n: 'Lens end', az: -30, el: 24, d: 17 }, front: { n: 'Lens end, straight', az: 0, el: 4, d: 13 }, rear: { n: 'SDI end', az: 180, el: 4, d: 13 }, back: { n: 'SDI end, turned', az: 150, el: 24, d: 17 }, top: { n: 'Top', az: -30, el: 70, d: 17 } },
 groups: [{ id: 'btn', n: 'Lens end', zoom: 5 }, { id: 'rear', n: 'SDI end', zoom: 5 }],
 start: { n: 'Pick a part', what: 'Drag to turn the box. Tap a part to read what it is.' },
 controls: [
  { id: 'lens', g: 'btn', n: 'Lens connector', label: 'LENS', p: [1], what: 'Connects to the 12-pin plug of an analog B4 lens. The box moves the iris over this cable.', spec: [['Connector', 'Hirose, 12 pins']], k: 'hirose b4 iris objectief lens cable diafragma' },
  { id: 'cam', g: 'btn', n: 'Camera selector', label: 'CAM#', what: 'A rotary switch that chooses the camera number the box listens to. The shop page says it supports cameras 1 to 10. The switch itself is marked 0 to 9 and A to F.', use: 'Set it to the same number as the camera has on the ATEM switcher.', k: 'number id dip switch nummer kiezen' },
  { id: 'tly', g: 'btn', n: 'Tally light', label: 'TLY', what: 'A small light that shows the tally of the chosen camera.', k: 'red lamp led on air' },
  { id: 'term', g: 'btn', n: 'Relay and power terminal', label: 'GND-OUT-VIN', what: 'Green plug with three contacts, marked GND, OUT and VIN. The shop page lists a relay and a 3-pin Phoenix connector, but no source explains the contacts.', k: 'relay output contact connector phoenix tally' },
  { id: 'in', g: 'rear', n: '3G-SDI input', label: 'IN', what: 'Takes the SDI return feed of the ATEM switcher. This signal carries the camera control data and the tally.', spec: [['Connector', 'BNC'], ['Signal', '3G-SDI, level B'], ['Formats', '720p 50, 59.94, 60; 1080i 50, 59.94, 60; 1080p 23.98, 24, 25, 29.97, 30']], k: 'program return ccu bnc ingang' },
  { id: 'out', g: 'rear', n: '3G-SDI output', label: 'OUT', what: 'Passes the signal of the input on. Connect it to the SDI input of the camera, so that the camera also gets its control data.', spec: [['Connector', 'BNC']], k: 'loop through camera bnc uitgang' },
  { id: 'dc', g: 'rear', n: 'Power input', label: '12V (+)', what: 'Takes the 12 V power supply that came with the box.', spec: [['Power', '12 V DC, plus on the centre pin'], ['Power supply', 'Included, 1.5 m cable']], k: 'power dc adapter voeding stroom' },
  { id: 'eye', g: 'btn', n: 'Metal rings', label: 'No label', p: [1], what: 'A ring is screwed into each end of the box. The sources picture them but do not explain them.', k: 'strap hang ring' }],
 tasks: [
  { n: 'Connect the box between switcher and camera', say: 'setup connect cable sdi return atem ursa aansluiten', steps: ['Connect the SDI return feed of the ATEM switcher to IN.', 'Connect OUT to the SDI input of the camera.', 'Connect the cable of the B4 lens to LENS.', 'Set CAM# to the number of the camera.', 'Connect the 12 V power supply.'], c: ['in'] },
  { n: 'Make the iris work again after an ATEM update', say: 'iris stopped working atem software control 7.4 update firmware werkt niet', steps: ['Blackmagic changed the iris command in ATEM Software Control 7.4.', 'Boxes with older firmware do not know the new command.', 'Load firmware SDI-B4 Link V1.1 on the box.'], p: [1], go: 'main', c: ['lens'] },
  { n: 'Reach the USB port for an update', say: 'micro usb inside open case screws', steps: ['The Micro USB port is inside the case.', 'Remove the four screws of the end with the lens connector.', 'Slide the end panel off with care and move it to the side.', 'Connect a Micro USB cable to the port and to a computer. A small blue light comes on.'], p: [1], c: ['lens'] },
  { n: 'Update the firmware', say: 'upgrade load hex file firmware updater v1.1 bijwerken', steps: ['Install the SKAARHOJ Firmware Updater, version 2.4.1 or newer, and download the file SDI-B4 Link V1.1.', 'Open the case and connect the USB cable.', 'In the program choose Options, then Load firmware from file, and open the .hex file.', 'Wait for Firmware successfully updated!', 'Disconnect the cable and close the case.'], p: [2], go: 'main' },
  { n: 'Solve “Unable to reset device into programming mode!”', say: 'update fails error waiting for device programming mode fout', steps: ['Check the version of the Firmware Updater. It must be 2.4.1 for this box.', 'Install that version and load the file again.', 'Open Options, then Show Log, to see how far the update got.'], p: [3], go: 'fail' }],
 menus: { frame: 'menu.html', tabs: [{ n: 'Firmware Updater', p: 2, items: [
   IT('Port', 'main', 2, 'Chooses the USB port that the box is connected to.'),
   IT('Options, Load firmware from file', 'options', 2, 'Opens a window to choose the .hex firmware file. The update starts when you open the file.'),
   IT('Options, Show Log', 'log', 3, 'Opens the log file. A good update ends with “Avrdude terminated successfully”.'),
   IT('Firmware successfully updated!', 'done', 2, 'The update is finished. You can disconnect the USB cable.'),
   IT('Waiting for device to go into programming mode..', 'wait', 3, 'The program tries to restart the box for the update. If it stays here, check that you have version 2.4.1.'),
   IT('Unable to reset device into programming mode!', 'fail', 3, 'The update did not start. Check that you have version 2.4.1 of the program.')] }] },
 modelNote: 'Built from the straight product photos of both ends and the maker’s photos of the open box. The shop page gives 158 x 81 x 29 mm.',
 unsure: ['The length of 158 mm fits the case of SKAARHOJ’s other large boxes (126 mm) plus the rings at both ends, so the model has that case. No source gives the length of the case alone.', 'The feet and the grooves of the case are taken from those boxes.'],
 gaps: ['No user manual of this box was found, only the maker’s update sheet. The shop page also lists a test mode for iris and tally and a calibration of the lens, but no source explains how to start them.', 'The sources do not say which camera number belongs to the positions 0 and A to F.', 'The inside of the box is not modelled. The update sheet has a photo of the USB port on page 1.', 'The other buttons of the Firmware Updater are pictured but not explained on this sheet.', 'The maker’s logo on both ends is left out of the model.'],
 build: k => SkBoxBuild(k, D) });
}
