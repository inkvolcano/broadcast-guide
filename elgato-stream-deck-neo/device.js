/* Elgato Stream Deck Neo. Facts: the maker's quick start guide (web page), help articles and developer page, read on 25 December 2026. */
{
const X = SdText('https://www.elgato.com/us/en/explorer/products/neo/elgato-stream-deck-neo-quick-start-guide/', 'Stream Deck Neo Quick Start Guide', { act: 'Setup, Step 4', fold: 'Setup, Step 5', edit: 'Setup, Step 6', px: 'Elgato’s developer page gives 96 x 96 pixels for a key, and that', noOrient: 1 }), { A } = X, M = A.spec('25920614901261');
const HID = { t: 'Developer page', n: 'Stream Deck Neo, for programmers', s: 'Capabilities & Physical Characteristics', u: 'https://docs.elgato.com/streamdeck/hid/stream-deck-neo' }, REV = { t: 'Review', n: 'Tom’s Hardware, photos of the rear, side and underside', s: 'photos', u: 'https://www.tomshardware.com/peripherals/elgato-stream-deck-neo-review' }, PP = { t: 'Product page', n: 'Stream Deck Neo', s: 'comparison table', u: 'https://www.elgato.com/us/en/p/stream-deck-neo' }, R76 = { t: 'Release notes', n: 'Stream Deck app 7.6', s: 'Infobar Actions for Stream Deck Neo', u: 'https://help.elgato.com/hc/en-us/articles/51156609278737-Elgato-Stream-Deck-7-6-Release-Notes' };
X.menus.tabs[0].items.push({ n: 'Infobar', go: 'main', what: 'Shows the time, the page or live information. From app version 7.6 you can drag an action to it.', ref: R76 });
X.menus.tabs[1].items.push({ n: 'Touch points', go: 'pages', what: 'Touch the left or the right point on the device to go to another page.', p: 'Setup, Step 3' });
Guide({
 title: 'Elgato Stream Deck Neo', maker: 'Elgato', example: 'infobar, touch point, folder',
 intro: 'A small control panel with 8 LCD keys, a bar with information and two touch points. You choose what each key does in the Stream Deck app on your computer.',
 manual: X.manual,
 sources: [{ n: 'Elgato: Stream Deck Neo Technical Specifications', url: M.u }, { n: 'Elgato developer page: Stream Deck Neo', url: HID.u }, { n: 'Elgato: Stream Deck app 7.6 release notes', url: R76.u }, { n: 'Elgato product page: photos', url: PP.u }, { n: 'Tom’s Hardware review: photos of the rear, side and underside', url: REV.u }],
 dist: 12, center: [0, 1.9, 0], floor: 0, extras: [{ id: 'stand', n: 'Stand open', on: true }],
 models: [{ id: 'white', n: 'White' }, { id: 'black', n: 'Black' }],
 views: { main: { n: 'Front', az: -28, el: 28, d: 12 }, straight: { n: 'Straight on', az: 0, el: 42, d: 10 }, side: { n: 'Side', az: 90, el: 6, d: 11 }, rear: { n: 'Rear', az: 158, el: 22, d: 12 }, keys: { n: 'Keys close up', az: -16, el: 46, d: 6 } },
 groups: [{ id: 'front', n: 'Front', zoom: 7 }, { id: 'rear', n: 'Rear and stand', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the device. Tap a part to read what it is. The pictures on the keys are examples from the maker’s photo. Yours depend on the app.' },
 controls: [
  { id: 'keys', n: 'LCD keys', label: 'No label', g: 'front', x: 'stand', what: '8 keys, each with its own small color screen. Press one to start its action.', use: 'Choose the actions and the pictures in the Stream Deck app. A key can also open a folder with more keys.', spec: [['Keys', '8, in two rows of four'], ['Picture on a key', '96 x 96 pixels']], p: ['Setup, Step 4', 'Setup, Step 5'], ref: [M, HID], go: 'main', k: 'buttons screen icon toetsen knoppen macro shortcut' },
  { id: 'info', n: 'Infobar', label: 'No label', g: 'front', x: 'stand', what: 'A small screen between the touch points. It shows information, such as the date and time.', use: 'It does not react to touch. From app version 7.6 you can drag an action to it, for live information.', spec: [['Picture', '248 x 58 pixels']], ref: [HID, R76], go: 'main', k: 'display clock time date status info bar balk klok' },
  { id: 'touch', n: 'Touch points', label: 'A line and a dot', g: 'front', x: 'stand', what: 'Two sensors. Touch the left or the right one to go to another page.', use: 'You cannot give them another function.', p: 'Setup, Step 3', ref: [M, REV], go: 'pages', k: 'sensor page previous next swipe pagina vorige volgende' },
  { id: 'face', n: 'Front', label: 'No text', g: 'front', x: 'stand', what: 'The front of the device around the keys. It is made in white and in black.', spec: [['Size', '107 x 78 x 26 mm'], ['Weight', '210 g']], ref: M, k: 'dimensions size weight color afmetingen kleur' },
  { id: 'cable', n: 'USB cable', label: 'No label', g: 'rear', x: 'stand', what: 'Connects the device to your computer. It is fixed to the rear, so you cannot take it out.', use: 'Plug it straight into a USB port of your PC or Mac.', spec: [['Plug', 'USB-C'], ['Type', 'USB 2.0'], ['Length', '90 cm']], p: 'Setup, Step 2', ref: [M, REV], k: 'connect power computer kabel aansluiten fixed' },
  { id: 'stand', n: 'Stand', label: 'STREAM DECK NEO, M/N: 20GBJ9901', g: 'rear', x: 'stand', what: 'A stand that folds into the rear. You can use the device flat or at two angles.', use: 'Unfold the foot and put the end of the support in one of its slots. Turn off Stand open to see it folded, with the type label.', spec: [['Positions', '3']], ref: [PP, REV], k: 'angle foot fold tilt type label standaard voet hoek' },
  { id: 'body', n: 'Rear', label: 'Serial number', g: 'rear', x: 'stand', what: 'The rear with the room for the folded stand and a channel for the cable.', spec: [['Computer', 'Windows 10 (64-bit) or macOS 12, or newer'], ['Power', '5 V, 500 mA, on the type label']], ref: [M, REV], k: 'system requirements serial back achterkant power' }
 ],
 menus: X.menus,
 tasks: [...X.tasks,
  { n: 'Connect the Stream Deck Neo', say: 'set up install plug usb aansluiten', steps: ['Install the Stream Deck app on your computer.', 'Plug the cable straight into a USB port.', 'Open the app.'], p: ['Setup, Step 1', 'Setup, Step 2'], c: ['cable'] },
  { n: 'Go to another page of keys', say: 'next previous swipe volgende pagina', steps: ['Touch the left or the right touch point.'], p: 'Setup, Step 3', c: ['touch'], go: 'pages' },
  { n: 'Show live information on the Infobar', say: 'info bar clock now playing action balk', steps: ['Update the Stream Deck app to version 7.6 or newer.', 'Drag an action that supports it to the Infobar in the app.'], ref: R76, c: ['info'] },
  { n: 'Change the angle of the stand', say: 'tilt fold flat hoek inklappen', steps: ['Unfold the foot.', 'Put the end of the support in another slot of the foot.', 'Fold everything in to lay the device flat.'], ref: REV, c: ['stand'] },
  { n: 'Update the firmware', say: 'new version software bijwerken', steps: ['Update the Stream Deck app first.', 'Click the gear and open the tab Devices.', 'Click Update Firmware... if you see it.', 'Do not unplug the device or close the app until it is done.'], ref: A.firm, go: 'prefs' }],
 modelNote: 'Built from the maker’s size and photos, and from photos of the side, rear and underside in a review. The key pictures and the Infobar are examples from the maker’s photo. The maker’s emblem is left out.',
 unsure: ['The depth of the parts in the rear and the exact place of the slots in the foot are measured on photos.'],
 gaps: ['The type label shows only the name, model and power. The rest of the small print is not on the model.', 'Elgato announced actions for the Infobar in version 7.6 without a picture of the app, so the copy does not have them.', 'The review names two angles. The maker’s table says three positions. Folded flat is the third.', 'The quick start guide has no page numbers. Links open the page, and the number of the step is given.'],
 build: (k, m) => SdNeo(k, m)
});
}
