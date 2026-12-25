/* Elgato Stream Deck Mini. Facts: the maker's quick start guide (web page), help articles and product pages, read on 25 December 2026. */
{
const X = SdText('https://www.elgato.com/us/en/explorer/products/stream-deck/elgato-stream-deck-mini-quick-start-guide/', 'Stream Deck Mini Quick Start Guide', { act: 'Setting Up Actions', look: 'Customize Appearance', fold: 'Create Folders', edit: 'Manage Keys', px: '72 x 72 pixels, jpg or png,', still: 1 }), { A } = X, M = A.spec('10836894087309');
const PP = { t: 'Product page', n: 'Stream Deck Mini', s: 'specifications and customer reviews with photos', u: 'https://www.elgato.com/us/en/p/stream-deck-mini' }, PD = { t: 'Product page', n: 'Stream Deck Mini: Discord Edition', s: 'photos', u: 'https://www.elgato.com/us/en/p/stream-deck-mini-discord' }, REV = { t: 'Review', n: 'TweakTown, photos of the front, side and rear', s: 'photos', u: 'https://www.tweaktown.com/reviews/9300/elgato-stream-deck-mini-review-pocketsized-companion/index.html' };
Guide({
 title: 'Elgato Stream Deck Mini', maker: 'Elgato', example: 'folder, cable, brightness',
 intro: 'A small control panel with 6 LCD keys. You choose what each key does in the Stream Deck app on your computer.',
 manual: X.manual,
 sources: [{ n: 'Elgato: Stream Deck Mini Technical Specifications', url: M.u }, { n: 'Elgato product page', url: PP.u }, { n: 'Elgato product page: Discord Edition', url: PD.u }, { n: 'TweakTown review: photos of the front, side and rear', url: REV.u }],
 dist: 11, center: [0, 1.7, 0], floor: 0,
 models: [{ id: 'black', n: 'Black' }, { id: 'discord', n: 'Discord Edition' }],
 views: { main: { n: 'Front', az: -28, el: 28, d: 11 }, straight: { n: 'Straight on', az: 0, el: 38, d: 9 }, side: { n: 'Side', az: 90, el: 6, d: 10 }, rear: { n: 'Rear', az: 158, el: 24, d: 12 }, keys: { n: 'Keys close up', az: -16, el: 40, d: 6 } },
 groups: [{ id: 'front', n: 'Front', zoom: 7 }, { id: 'rear', n: 'Rear and cable', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the device. Tap a part to read what it is. The pictures on the keys are examples from photos. Yours depend on the app.' },
 controls: [
  { id: 'keys', n: 'LCD keys', label: 'No label', g: 'front', what: '6 keys, each with its own small color screen. Press one to start its action.', use: 'Choose the actions and the pictures in the Stream Deck app. A key can also open a folder with more keys.', spec: [['Keys', '6, in two rows of three'], ['Best picture size', '72 x 72 pixels']], p: ['Setting Up Actions', 'Customize Appearance', 'Create Folders'], ref: M, go: 'main', k: 'buttons screen icon toetsen knoppen macro shortcut' },
  { id: 'face', n: 'Front', label: 'STREAM DECK', m: ['black'], g: 'front', what: 'The front of the device around the keys. The housing holds it at a fixed angle.', spec: [['Size', '84 x 60 x 58 mm'], ['Weight', '160 g']], ref: M, k: 'dimensions size weight angle afmetingen' },
  { id: 'face', n: 'Front', label: 'No text', m: ['discord'], g: 'front', what: 'The front of the device in the blue of Discord. The function is the same as on the black one.', spec: [['Size', '84 x 60 x 58 mm']], ref: PD, k: 'dimensions size color blurple afmetingen kleur' },
  { id: 'cable', n: 'USB cable', label: 'No label', g: 'rear', what: 'Connects the device to your computer. It is fixed to the device, so you cannot take it out.', use: 'Plug it straight into a USB port of your PC or Mac. Older ones have a USB-A plug. Elgato changed it to USB-C in 2026.', spec: [['Plug', 'USB-C, before 2026 USB-A'], ['Type', 'USB 2.0'], ['Length', '150 cm']], p: 'Connect Stream Deck Mini', ref: M, k: 'connect power computer kabel aansluiten fixed plug' },
  { id: 'body', n: 'Rear and sides', label: 'S/N', g: 'rear', what: 'The housing is also the stand. The cable comes out at the bottom of the rear. The serial number is on the side.', spec: [['Computer', 'Windows 10 (64-bit) or macOS 10.15, or newer']], ref: [M, REV], k: 'stand foot serial number system requirements standaard serienummer' }
 ],
 menus: X.menus,
 tasks: [...X.tasks,
  { n: 'Connect the Stream Deck Mini', say: 'set up install plug usb aansluiten', steps: ['Install the Stream Deck app on your computer.', 'Plug the cable straight into a USB port.', 'Open the app.'], p: ['Get the app', 'Connect Stream Deck Mini'], c: ['cable'] },
  { n: 'Turn the device on its side', say: 'rotate portrait orientation draaien', steps: ['Open the preferences in the app and go to Devices.', 'Choose 90°, 180° or 270° at Device Orientation.'], ref: A.orient, c: ['keys'], go: 'prefs' }],
 modelNote: 'Built from the maker’s size, and from photos of the front, side and rear in a review and on the maker’s pages. The emblems of the makers are left out.',
 unsure: ['The angle of the front and the shape of the rear are measured on photos.'],
 gaps: ['The underside is not pictured, so it is plain.', 'The cable on the model is short. The real one is 150 cm.', 'The app copy has the actions that Elgato’s guides picture. The settings of most actions are not pictured, so they are not drawn.', 'The quick start guide has no page numbers. Links open the page, and the name of the section is given.'],
 build: (k, m) => SdMini(k, m)
});
}
