/* SKAARHOJ Blue Pill Server. Facts: the maker's user manual of 15 November 2026 (p = printed page, PDF page = p + 1), the technical drawing at full size
   (https://pid.skaarhoj.com/drawings/BP-BluePill_5V%20Drawing.pdf, 6.3 px per mm at 1900 px) and two product photos of the maker. */
{
const NAME = 'Blue Pill Server', base = 'https://pid.skaarhoj.com/', fix = o => JSON.parse(JSON.stringify(o).replace(/one of the displays of the panel/g, 'the display').replace(/a display of the panel/g, 'the display').replace(/The pictures show other SKAARHOJ panels as examples/g, 'The pictures show SKAARHOJ panels as examples').replace(/Configuration of the panel/g, 'Configuration').replace(/what the panel does/g, 'what the unit does').replace(/the panel/g, 'the unit').replace(/The panel/g, 'The unit').replace(/Choose a panel|Chooses a panel/g, 'Chooses a unit'));
const C = SkCommon({ name: NAME, d: 0, q: {} });
const O = { lan: { what: 'Connects the unit to the network, for control over IP. A PoE switch powers it through the same cable.', p: [10, 11, 12] },
  usbmicro: { what: 'Power and service. It takes 5 V when the network gives no PoE. With a computer and the SKAARHOJ Firmware Updater you can set the IP address here.', spec: [['Power', '5 V']], p: [8, 12, 17, 20], k: 'service port usb computer ip address firmware power supply voeding 5v' },
  config: { p: [10, 11, 18], unsure: 1 }, status: { p: [10, 11, 18] },
  usba: { what: 'For accessories. The manual names Stream Deck, X-keys, extra network adapters and frame grabbers.', p: [8, 11, 12], g: 'left' } };
const conn = C.rear.filter(c => O[c.id]).map(c => ({ ...c, x: undefined, est: undefined, ...O[c.id] }));
Guide({
  title: 'SKAARHOJ ' + NAME, maker: 'SKAARHOJ', example: 'hdmi, stream deck, usb, ip address',
  intro: 'A small server with the program Reactor, for control of cameras, switchers, routers and audio mixers. It has no buttons of its own: it connects other panels, a Stream Deck, X-keys or a touch screen to those devices. It weighs 124 g.',
  manual: { url: base + 'Manuals/SKAARHOJ_manual-BLUEPILL-V1.pdf', name: NAME + ' User Manual (PDF)', date: '15 November 2026', offset: 1, size: '2 MB' },
  sources: [{ n: 'Technical drawing at full size', url: base + 'drawings/BP-BluePill_5V%20Drawing.pdf' }, { n: 'Data sheet', url: base + 'ext/SKAARHOJ_datasheet-BLUEPILL-V1.pdf' }],
  dist: 15, center: [0, 1.6, 0], floor: 0,
  views: { main: { n: 'Top', az: 0, el: 62, d: 15 }, angle: { n: 'Angled', az: -35, el: 28, d: 15 }, right: { n: 'Network end', az: 90, el: 6, d: 11 }, left: { n: 'HDMI end', az: -90, el: 6, d: 11 }, side: { n: 'Long side', az: 0, el: 5, d: 14 }, bottom: { n: 'Bottom', az: 0, el: -70, d: 14 } },
  groups: [{ id: 'btn', n: 'Top', zoom: 6 }, { id: 'rear', n: 'Network end', zoom: 6 }, { id: 'left', n: 'HDMI end', zoom: 6 }, { id: 'case', n: 'Case', zoom: 5 }],
  start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it is.' },
  controls: [
    { id: 'screen', n: 'Display', label: 'No label', g: 'btn', p: [8, 12, 17], what: 'A color OLED display. After you connect the unit to the network it shows the IP address. On the cover photo it also shows the name Reactor and a code to scan for the start guide.', spec: [['Fields', '7: one of 128 x 16, two of 128 x 72 and four of 128 x 36 pixels'], ['Component ID', '1 to 7']], k: 'screen oled ip address scherm qr' },
    ...conn,
    { id: 'hdmi', n: 'HDMI port', label: 'No label pictured', g: 'left', p: [8, 11], what: 'For a monitor. The manual names the port but does not explain it. It does say that the unit can run touch screen pages that work in a browser.', k: 'monitor touch screen video output scherm' },
    { id: 'slot', n: 'Narrow slot', label: 'No label pictured', g: 'left', p: [11], what: 'A narrow slot between the USB-A and HDMI ports. The drawing shows it. The manual does not say what it is for.' },
    { id: 'holes', n: 'Two small holes', label: 'No label pictured', g: 'left', p: [11], what: 'Two round holes near the bottom of this end. The manual does not explain them.' },
    { id: 'round', n: 'Round hole', label: 'No label pictured', g: 'case', p: [11], what: 'A round hole of about 5 mm in the middle of the long side. The drawing shows it. The manual does not explain it.', k: 'mount thread screw' },
    { id: 'lid', n: 'Bottom plate', label: 'No label pictured', g: 'case', p: [9, 11], what: 'Held by four screws. The two long slots near the edges are in the drawing, but not explained.', k: 'mount strap screws' },
    { id: 'plate', n: 'Label area', label: 'No label pictured', g: 'case', p: [9, 11], what: 'The label on the bottom shows the product code, the serial number and the certification marks. The drawing has a long area for it, without a text.', k: 'serial number wifi name serienummer' }],
  tasks: fix([{ n: 'Use a Stream Deck or X-keys over the network', say: 'stream deck x-keys usb network connect koppelen', steps: ['Connect the Stream Deck or X-keys to the USB-A port.', 'Connect the unit to the network and open its web page.', 'Add the devices you want to control and choose a configuration.'], p: [8, 12, 21, 22], c: ['usba'], go: 'home' }, ...C.tasks]),
  menus: fix(C.menus),
  modelNote: 'Built from the technical drawing on page 11 (81 x 51 x 27 mm), measured at full size, and the photo on the cover. The colour comes from the photos of the maker.',
  unsure: ['Which of the two small parts next to the network connection is the button and which is the light is not written in the drawing. The model follows their shape: in the general picture on page 10 the button is a slot and the light is round.', 'The bottom is only shown as a line drawing, so its colour is not known. The model has it in the same blue.', 'The inside of the connectors has the standard shape.'],
  gaps: ['Page 10 pictures the connections of “most SKAARHOJ products”, with a 12 V input and an earth screw. The drawing of this unit on page 11 shows neither, and the table on page 12 lists PoE and 5 V. The model follows the drawing.', 'Page 16 says that the unit works on PoE or 12 V DC. No 12 V input is in the drawing.', 'The code to scan on the display is left out. The model shows a gray square in its place.', 'The pages Configuration (beta) and Simulator are only named in the menu bar. They are not pictured, so the copy does not open them.', 'The logo of the program on the display is left out of the model.'],
  build: k => {
    const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, bx, rg, pl, put } = P, all = new T.Group; k.scene.add(all);
    const M = P.dark('#004c7c', .75, { reflectivity: .12 }), M2 = P.dark('#004570', .8, { reflectivity: .1 }), H = P.HOLE, NI = P.NI, Y = v => v * s;
    /* outline: four gentle arcs and round corners, from the drawing */
    const ctr = [[-40.5, 0], [-40.3, 8], [-39.8, 16.7], [-38.7, 19.8], [-36.6, 22.2], [-33.1, 23.6], [-26, 24.4], [-13, 25.1], [0, 25.35]], q1 = ctr, full = [...q1, ...q1.slice(0, -1).reverse().map(([x, y]) => [-x, y]), ...q1.slice(1).map(([x, y]) => [-x, -y]), ...q1.slice(1, -1).reverse().map(([x, y]) => [x, -y])];
    const cv = new T.CatmullRomCurve3(full.map(([x, y]) => new T.Vector3(x, y, 0)), true, 'centripetal').getPoints(200).slice(0, 200).map(v => [v.x, v.y]);
    /* world: x right, y up, z to the front. Drawing up = to the rear = -z */
    const ring = (f, h) => cv.map(([x, y]) => { const e = f; return [x * e, h(x * e, y * e), -y * e]; }), dome = (x, y) => 27 - 1.15 * Math.pow(Math.abs(x) / 40.5, 2.2) - .75 * Math.pow(Math.abs(y) / 25.4, 6), ins = (d, z) => { return cv.map(([x, y]) => { const r = Math.hypot(x, y), t = (r - d) / r; return [x * t, z, -y * t]; }); };
    { const L = [ins(.35, 3), ins(0, 3), ins(0, 24.2)]; for (const a of [.3, .6, .9]) L.push(cv.map(([x, y]) => { const r = Math.hypot(x, y), d = .8 * (1 - Math.cos(a * Math.PI / 2)), t = (r - d) / r; return [x * t, dome(x * .97, y * .97) - .8 + .8 * Math.sin(a * Math.PI / 2), -y * t]; })); for (const f of [.965, .9, .8, .7, .6, .5, .4, .3, .2, .1, .002]) L.push(ring(f, dome));
      const g = P.skin(L, M); g.material && (g.material.side = T.DoubleSide); all.add(g); }
    { const L = [ins(1.2, 0), ins(.5, .1), ins(.35, .5), ins(.35, 3)], g = P.skin(L, M2), lid = new T.Group; g.material.side = T.DoubleSide; lid.add(g); const u = new T.Group; u.rotation.x = Math.PI / 2; const cap = pl(cv.map(([x, y]) => { const r = Math.hypot(x, y); return [x * (r - 1.2) / r, y * (r - 1.2) / r]; }).reverse(), .1, M2); put(u, cap, 0, 0, -.1);
      for (const x of [-22, 22]) for (const y of [-21.6, 21.6]) { const c = new T.Group; c.add(cy(2.1, .1, H)); put(c, P.cross(1.7), 0, 0, .02); put(u, c, x, y, .02); }
      for (const y of [-22.1, 22.1]) put(u, rb(28.6, 2.7, .1, 1.3, H), 0, y, .02); lid.add(u); k.part('lid', lid, { zoom: 3, el: -70 }); all.add(lid);
      /* seen from below, the rear edge is at the bottom of the picture: local +y = world -z ... the label area lies towards the rear */
      const lb = rb(57, 5, .08, .7, P.dark('#15181b', .8)); k.part('plate', lb, { zoom: 4, el: -70 }); put(u, lb, 0, -14.6, .03); }
    { const g = new T.Group; g.rotation.x = -Math.PI / 2; g.position.y = Y(26.62); all.add(g); const q = new T.Group; q.add(rb(28.4, 35.2, .5, 1.6, M2)); put(q, rb(27.2, 34, .12, 1, H), 0, 0, .46);
      put(q, k.screen(26.6 * s, 33.2 * s, 512, (d, W, H2) => { const G = d.createLinearGradient(0, 0, 0, H2); G.addColorStop(0, '#12131f'); G.addColorStop(.3, '#23252f'); G.addColorStop(.85, '#6c6e74'); d.fillStyle = G; d.fillRect(0, 0, W, H2); d.fillStyle = '#0b0c12'; d.fillRect(0, H2 * .9, W, H2 * .1); d.fillStyle = '#8b8d91'; d.fillRect(0, H2 * .9, W * .22, H2 * .09); d.textBaseline = 'middle'; const f = (t, x, y, z, c, al = 'center', w = 500) => { d.font = `${w} ${z * H2}px Barlow,Arial,sans-serif`; d.textAlign = al; d.fillStyle = c; d.fillText(t, x * W, y * H2); };
        f('Reactor', .5, .14, .1, '#fff'); f('Blue Pill ships with DHCP', .5, .3, .058, '#d2d4d8'); f('For static IP and config:', .5, .385, .058, '#d2d4d8'); d.fillStyle = '#55585e'; d.fillRect(W * .05, H2 * .5, W * .44, H2 * .35); f('Getting', .74, .63, .078, '#17181d', 'center', 700); f('Started', .74, .73, .078, '#17181d', 'center', 700); f('IP:', .11, .945, .05, '#20222a', 'center', 700); f('192.168.10.59', .62, .945, .05, '#9a9ca2'); }), 0, 0, .6);
      k.part('screen', q, { zoom: 5, el: 70 }); g.add(q);
      for (const [t, x] of [['BLUE', -26.3], ['PILL', 26.2]]) { const o = P.flat(P.text(t, 6.7, { color: '#003a60', w: 500 })), z = dome(x, 0) - 26.62; o.rotation.y = Math.sign(x) * Math.atan(1.15 * 2.2 * Math.pow(Math.abs(x) / 40.5, 1.2) / 40.5); put(g, o, x, 0, z + .1); } }
    /* ends: local x to the right as seen from outside */
    const R = new T.Group, F = new T.Group, S = new T.Group; R.rotation.y = Math.PI / 2; R.position.x = 40 * s; F.rotation.y = -Math.PI / 2; F.position.x = -40 * s; S.position.z = 25.3 * s; all.add(R, F, S);
    const at = (id, o, g, x, y, q = {}, z = 0) => { k.part(id, o, { zoom: 5, el: .1, ...q }); if (g !== S) { o.rotation.y = Math.atan(1.4 * x / 279); z = .55 - .7 * x * x / 279; } return put(g, o, x, y, z); };
    { const q = new T.Group, W = 16; q.add(rb(W, 13.7, .8, .3, k.mat('#b9bdc0', { metalness: .8, roughness: .35 }))); const op = [[-5.9, -4.9], [5.9, -4.9], [5.9, 2.2], [2.5, 2.2], [2.5, 4.4], [-2.5, 4.4], [-2.5, 2.2], [-5.9, 2.2]]; put(q, pl(op, .08, H), 0, -.6, .8); for (let i = 0; i < 8; i++) put(q, bx(.35, 2.6, .1, P.GOLD), -4.6 + i * 1.31, -4, .86); for (const x of [-5.6, 5.6]) put(q, rb(3.6, 1.8, .1, .2, k.mat('#d8d3a8')), x, 5.5, .8); at('lan', q, R, 0, 9.9, {}, .4); }
    { const q = new T.Group; q.add(rb(11, 7.7, .12, .5, H)); const v = [[-3.7, 1.25], [3.7, 1.25], [3.7, .1], [2.8, -1.25], [-2.8, -1.25], [-3.7, .1]].reverse(), f = m => v.map(p => p.map(e => e * m)); put(q, pl(f(1.08), .3, NI), 0, 0, .1); put(q, pl(f(.92), .1, H), 0, 0, .4); put(q, bx(4.4, .5, .1, k.mat('#2a2c2f')), 0, .1, .48); at('usbmicro', q, R, 14.1, 15.5); }
    { const q = new T.Group; q.add(rb(4.6, 2.1, .14, 1, H)); put(q, rb(3, 1.2, .1, .5, k.mat('#c9cdd0')), 0, 0, .1); at('config', q, R, -15.9, 15.6, { zoom: 7 }); }
    { const q = new T.Group; q.add(cy(1, .14, H)); put(q, cy(.75, .08, P.ink('#7fe08a')), 0, 0, .1); at('status', q, R, -10.8, 15.6, { zoom: 7 }); }
    { const q = new T.Group; q.add(rb(14.6, 7, .14, 1.1, H)); const w = k.mat('#c3c6c8', { metalness: .8, roughness: .3 }); put(q, P.holed(P.shape(P.rr(13.4, 5.8, .4)), [P.rr(12.4, 4.8, .3).slice().reverse()], .5, w, 0), 0, 0, .1); put(q, bx(11.4, 1.7, .4, k.mat('#e4e6e7')), 0, 1.1, .3); for (let i = 0; i < 4; i++) put(q, bx(1.1, .1, .3, P.GOLD), -3.5 + i * 2.33, .2, .4); at('usba', q, F, -10.3, 21.4); }
    { const q = new T.Group, v = [[-7.4, 2.7], [7.4, 2.7], [7.4, -.6], [5.4, -2.7], [-5.4, -2.7], [-7.4, -.6]].reverse(), f = m => v.map(p => p.map(e => e * m)); q.add(pl(f(1.06), .14, H)); put(q, pl(f(1), .3, k.mat('#aeb2b5', { metalness: .8, roughness: .3 })), 0, 0, .1); put(q, pl(f(.92), .08, H), 0, 0, .4); put(q, bx(10.6, 1, .2, k.mat('#1c1d20')), 0, .1, .48); at('hdmi', q, F, 11.6, 21.2); }
    at('slot', rb(14.2, 1.5, .14, .7, H), F, .2, 13.3, {}, .42); { const q = new T.Group; for (const x of [-14.2, 14.4]) { const c = new T.Group; c.add(cy(1.3, .14, H)); put(q, c, x, 0, 0); } at('holes', q, F, 0, 5.1, { zoom: 4 }); }
    { const q = new T.Group; q.add(rg(2.9, 2.5, .2, M2)); q.add(cy(2.5, .14, H)); at('round', q, S, 0, 13, { zoom: 6 }); } put(S, rb(26, 4.9, .1, .3, M2), 0, 5.4, -.05);
    P.finish(all); return all;
  }
});
}
