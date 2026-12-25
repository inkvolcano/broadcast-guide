/* Lumens LC-RC01. Facts: the maker's user manual 1.0. p = printed page, PDF page = p + 1. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens LC-RC01', maker: 'Lumens', example: 'record, stream, USB stick',
 intro: 'A wall panel for the Lumens recorders LC100, LC200 and LC300. With six buttons you record, stream, copy to a USB stick and change the scene. An adapter at the recorder connects it with one network cable. Turn the 3D model, tap a part to read what it does, or practise with the copy below.',
 manual: { url: LUMURL, name: 'Lumens LC-RC01 User Manual, English, version 1.0 (PDF)', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the LC-RC01 (photos of both covers)', url: 'https://www.mylumens.com/en/Products_detail/46/LC-RC01-Remote-Control-Panel' }],
 dist: 17, center: [0, 0, 0], floor: -4.45, models: [{ id: 'u', n: 'LC-RC01U (North America)' }, { id: 'e', n: 'LC-RC01E (Europe)' }],
 views: { main: { n: 'Panel and adapter', az: 18, el: 10, d: 19 }, front: { n: 'Panel', az: 0, el: 0, d: 11, t: [0, 2.4, 0] }, rear: { n: 'Rear of the panel', az: 200, el: -14, d: 12, t: [0, 2.2, 0] }, adapter: { n: 'Adapter close up', az: 24, el: 14, d: 11, t: [0, -3.1, -.5] } },
 groups: [{ id: 'btn', n: 'Buttons', zoom: 6 }, { id: 'wall', n: 'Panel in the wall', zoom: 8 }, { id: 'adp', n: 'Adapter', zoom: 8 }],
 controls: [
  { id: 'macro', n: 'Buttons 1, 2 and 3', label: '1 2 3', g: 'btn', what: 'Each button shows a scene and can send the camera to a saved position. You choose both on the web page of the recorder.', pos: [['Off', 'Not in macro mode'], ['Blue', 'In macro mode']], p: [7, 8], try: [['Press 1', '1'], ['Press 2', '2'], ['Press 3', '3']], go: 'web:s1', k: 'macro scene layout preset scène' },
  { id: 'backup', n: 'BACKUP', label: 'BACKUP', g: 'btn', what: 'Copies the last recording to the USB stick in the panel. Press again to stop.', pos: [['Off', 'No USB stick found'], ['Blue', 'USB stick found'], ['Blinking blue', 'Copying'], ['Six red blinks', 'Writing to the stick failed']], p: 7, try: [['Press', 'backup']], go: 'k:stick,backup', k: 'copy usb kopie opslaan' },
  { id: 'stream', n: 'STREAM', label: 'STREAM', g: 'btn', what: 'Starts streaming. Press again to stop.', pos: [['Off', 'No power'], ['Blue', 'Ready'], ['Red', 'Streaming']], p: 7, try: [['Press', 'stream']], go: 'k:stream', k: 'live push uitzenden' },
  { id: 'record', n: 'RECORD', label: 'RECORD', g: 'btn', what: 'Starts recording. Press again to stop.', pos: [['Off', 'No power'], ['Blue', 'Ready'], ['Red', 'Recording'], ['Six red blinks', 'Recording failed']], p: 7, try: [['Press', 'record']], go: 'k:record', k: 'rec opnemen opname' },
  { id: 'usb', n: 'USB port', label: 'USB sign', g: 'btn', what: 'For the USB stick that BACKUP copies to. USB 2.0.', p: [3, 7], try: [['Put a stick in or take it out', 'stick']], go: 'k:stick', k: 'stick flash drive' },
  { id: 'cover', n: 'Cover', label: 'No label', g: 'wall', what: 'Goes over the frame after you screw it to the wall.', p: [3, 6], k: 'plate front' },
  { id: 'frame', n: 'Metal frame', label: 'No label', g: 'wall', what: 'Two screws hold it on the wall. There are two versions, for wall boxes in North America and in Europe.', spec: [['LC-RC01U', '61.6 wide, 106.6 mm high'], ['LC-RC01E', '77.6 wide, 77.6 mm high']], p: [4, 6], k: 'size maat wall box inbouwdoos screws' },
  { id: 'box', n: 'Box behind the frame', label: 'No label', g: 'wall', what: 'The part that goes into the wall.', p: [3, 6], k: 'depth inbouw' },
  { id: 'rj2', n: 'Network connector of the panel', label: 'No label', g: 'wall', what: 'For the cable to the adapter. It opens downwards.', p: 3, k: 'rj45 cat6 cable kabel' },
  { id: 'tie', n: 'Hole for the cable tie', label: 'No label', g: 'wall', what: 'A cable tie through this hole holds the network cable.', p: 6, k: 'strain relief kabelbinder' },
  { id: 'adapter', n: 'Adapter', label: 'No label', g: 'adp', what: 'Sits at the recorder and joins power and USB into one network cable to the panel. You screw it to the recorder with the two M3 screws in the box.', p: [2, 3, 5], k: 'power box kastje' },
  { id: 'rj1', n: 'Network connector of the adapter', label: 'RJ-45', g: 'adp', what: 'For the CAT6 cable to the wall panel. This is not a normal network connection.', spec: [['Longest cable', '30 meters']], p: [3, 5], k: 'cat6 length kabel lengte' },
  { id: 'dcin', n: 'Power input', label: 'DC', g: 'adp', what: 'The power cable that was in the recorder goes in here.', p: 3, k: 'power stroom' },
  { id: 'dcout', n: 'Power plug', label: 'No label', g: 'adp', what: 'Goes into the power connector of the recorder.', p: 3, k: 'power stroom plug' },
  { id: 'usbout', n: 'USB plug', label: 'No label', g: 'adp', what: 'Goes into a USB port of the recorder. On the LC200, use the lower port.', p: [3, 5], k: 'usb control lc200' }
 ],
 tasks: [
  T('Record', 'start stop recording opnemen', ['Press RECORD. The light turns red.', 'Press RECORD again to stop.'], { p: 7, part: 'record', go: 'k:record' }),
  T('Stream', 'live start stop streaming uitzenden', ['Press STREAM. The light turns red.', 'Press STREAM again to stop.'], { p: 7, part: 'stream', go: 'k:stream' }),
  T('Copy the recording to a USB stick', 'backup usb kopie', ['Put a USB stick in the panel and wait for a blue light at BACKUP.', 'Press BACKUP. The light blinks while it copies.'], { p: 7, part: 'backup', go: 'k:stick,backup' }),
  T('Stop copying to the USB stick', 'cancel backup stop', ['Press BACKUP again while the light blinks.'], { p: 7, part: 'backup', go: 'k:stick,backup,backup' }),
  T('Change the scene or the camera position', 'layout macro preset scene wisselen', ['Press 1, 2 or 3.'], { p: 7, part: 'macro', go: 'k:1' }),
  T('Choose what buttons 1, 2 and 3 do', 'macro settings program button instellen', ['Open the web page of the recorder, then Scenes and Macro.', 'Click a scene under Macro 1, 2 or 3.', 'Tick Camera Preset and choose a number to move the camera too.'], { p: 8, part: 'macro', go: 'web:s1' }),
  T('Connect the panel to the recorder', 'install adapter cable aansluiten', ['Screw the adapter to the recorder.', 'Put its power plug and USB plug in the recorder. On the LC200, use the lower USB port.', 'Put the power cable of the recorder in the adapter.', 'Connect the adapter and the panel with a CAT6 cable of 30 meters at most.'], { p: [3, 5], part: 'adapter' }),
  T('Mount the panel on the wall', 'install wall inbouwen', ['Fix the network cable to the panel with a cable tie.', 'Put the box in the wall and screw the frame down with two screws.', 'Put the cover on.'], { p: 6, part: 'frame' }),
  T('Check the connection', 'status firmware version connected', ['Open the web page of the recorder, then System and Remote Control Panel.', 'LC-RC01 is in the list when it is connected.'], { p: 8, go: 'web:rt' }),
  T('All lights blink blue', 'flashing blinking not connected knipperen', ['The panel has no connection with the recorder. Check the cables and the adapter.'], { p: 7, part: 'adapter', go: 'k:link' }),
  T('The panel shows no light', 'no light off dead geen licht', ['Check the CAT6 cable between the panel and the adapter.'], { p: 9, part: 'rj1' }),
  T('The recorder does not find the panel', 'not detected lc200 usb niet gevonden', ['Check the USB plug of the adapter. On the LC200 it goes in the lower USB port.'], { p: 9, part: 'usbout' }),
  T('A light blinks red', 'error red flashing fout', ['BACKUP: writing to the USB stick failed.', 'RECORD: the recording failed.'], { p: 7, part: 'record' })
 ],
 menus: { title: 'Practice panel and web page', intro: 'A working copy of the buttons and their lights, and of the two pages of the recorder’s web page that belong to this panel.', frame: 'menu.html', tabs: [{ n: 'Buttons', p: 7, items: [['Buttons 1, 2 and 3', 'k:1'], ['BACKUP', 'k:stick,backup'], ['STREAM', 'k:stream'], ['RECORD', 'k:record'], ['No connection', 'k:link']].map(([n, go]) => ({ n, go, p: 7 })) }, WEBUI.tab(LUMWEB[0])] },
 modelNote: 'Built from the drawings on pages 2 to 6 of the manual. The covers and colours follow the photos on the maker’s product page.',
 unsure: ['The manual gives only the size of the metal frames. The size of the covers, the box behind the frame and the adapter is measured in the drawings and photos.', 'No source shows the colour of the adapter, its cables, the frame or the box. They are a guess.', 'The box behind the frame is drawn from the side and from below only.'],
 gaps: ['The manual does not show which part of a button lights up.', 'The text on BACKUP stops in the middle of a sentence: “back up the last video directory to the”. The USB stick follows from the table of the lights.', 'The manual does not say if light 1, 2 and 3 go on together or one by one. In the copy only the pressed one is on.', 'The maker’s name on the cover is left out of the model.'],
 build: (k, m) => LumensRC01(k, m)
});
}
