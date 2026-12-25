/* Elgato Stream Deck XL. Facts: the maker's quick start guide (web page) and help articles, read on 25 December 2026. */
{
const X = SdText('https://www.elgato.com/us/en/explorer/products/stream-deck/elgato-stream-deck-xl-quick-start-guide/', 'Stream Deck XL Quick Start Guide', { act: 'Setting Up Actions', look: 'Customize Appearance', fold: 'Create Folders', edit: 'Manage Keys', px: '144 x 144 pixels, jpg, png or gif,' }), { A } = X, M = A.spec('18170516758157'), L = { t: 'Review', n: 'LanOC, photos of the rear and the stand', s: 'photos', u: 'https://lanoc.org/review/other/elgato-stream-deck-xl?start=2' };
Guide({
 title: 'Elgato Stream Deck XL', maker: 'Elgato', example: 'folder, profile, brightness',
 intro: 'A control panel with 32 LCD keys. You choose what each key does in the Stream Deck app on your computer.',
 manual: X.manual,
 sources: [{ n: 'Elgato: Stream Deck XL Technical Specifications', url: M.u }, { n: 'Elgato: Pinned Actions and Folders', url: A.pin.u }, { n: 'Elgato: Screensaver', url: A.saver.u }, { n: 'Elgato product page: photos', url: 'https://www.elgato.com/us/en/p/stream-deck-xl' }, { n: 'LanOC review: photos of the side, rear and stand', url: L.u }],
 dist: 12, center: [0, 1.7, 0], floor: 0, extras: [{ id: 'stand', n: 'Stand', on: true }],
 views: { main: { n: 'Front', az: -28, el: 28, d: 12 }, straight: { n: 'Straight on', az: 0, el: 42, d: 11 }, side: { n: 'Side', az: 90, el: 4, d: 10 }, rear: { n: 'Rear', az: 152, el: 22, d: 12 }, keys: { n: 'Keys close up', az: -20, el: 46, d: 5 } },
 groups: [{ id: 'front', n: 'Front', zoom: 7 }, { id: 'rear', n: 'Rear and stand', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the device. Tap a part to read what it is. The pictures on the keys are examples from the maker’s photo. Yours depend on the app.' },
 controls: [
  { id: 'keys', n: 'LCD keys', label: 'No label', g: 'front', x: 'stand', what: '32 keys, each with its own small color screen. Press one to start its action.', use: 'Choose the actions and the pictures in the Stream Deck app. A key can also open a folder with more keys.', spec: [['Keys', '32, in four rows of eight'], ['Best picture size', '144 x 144 pixels']], p: ['Setting Up Actions', 'Customize Appearance', 'Create Folders'], ref: M, go: 'main', k: 'buttons screen icon toetsen knoppen macro shortcut' },
  { id: 'face', n: 'Front', label: 'STREAM DECK', g: 'front', x: 'stand', what: 'The front of the device around the keys.', spec: [['Size', '182 x 112 x 34 mm'], ['Weight', '410 g without the stand']], ref: M, k: 'dimensions size weight afmetingen' },
  { id: 'usb', n: 'USB port', label: 'USB 3.0, Type-C >>', g: 'rear', off: 'stand', what: 'Connects the device to your computer. The port is in the side of the recess on the rear.', use: 'Plug the cable straight into a USB port of the computer.', warn: 'Do not use a USB hub.', spec: [['Connector', 'USB-C'], ['Type', 'USB 3.0'], ['Cable in the box', 'USB-C to USB-C. Older boxes have USB-C to USB-A.']], p: 'Connecting Stream Deck XL', ref: M, k: 'cable connect power computer kabel aansluiten' },
  { id: 'body', n: 'Rear of the device', label: 'Model: 20GAT9901', g: 'rear', off: 'stand', what: 'The rear without the stand. The recess and the channel leave room for the cable.', spec: [['Computer', 'Windows 10 (64-bit) or macOS 10.15, or newer']], ref: [M, L], k: 'type plate system requirements serial' },
  { id: 'feet', n: 'Rubber feet', label: 'No label', g: 'rear', off: 'stand', what: 'Four feet. The device can lie on the desk without the stand. The feet also fit in the hollows of the stand.', ref: L, k: 'pads flat desk voetjes' },
  { id: 'stand', n: 'Magnetic stand', label: 'No label', g: 'rear', x: 'stand', what: 'Holds the device at an angle. Magnets keep them together.', p: 'Connecting Stream Deck XL', ref: M, k: 'magnet angle foot desk standaard voet' },
  { id: 'cablehole', n: 'Cable opening', label: 'No label', g: 'rear', x: 'stand', what: 'An opening low in the rear of the stand for the USB cable.', ref: L, k: 'cable exit kabel' }
 ],
 menus: X.menus,
 tasks: [...X.tasks,
  { n: 'Connect the Stream Deck XL', say: 'set up install plug usb aansluiten', steps: ['Install the Stream Deck app on your computer.', 'Plug the USB cable into the device and straight into the computer, without a hub.', 'Put the device on the stand.'], p: ['Get the app', 'Connecting Stream Deck XL'], c: ['usb', 'stand'] },
  { n: 'Turn the device on its side', say: 'rotate portrait orientation draaien', steps: ['Open the preferences in the app and go to Devices.', 'Choose 90°, 180° or 270° at Device Orientation.'], ref: A.orient, c: ['keys'], go: 'prefs' }],
 modelNote: 'Built from the maker’s size and front photo, and from photos of the side, rear and stand in a review. The key pictures are examples from the maker’s photo. The maker’s emblem on the front and on the stand is left out.',
 unsure: ['The shape of the stand and the depth of the recess in the rear are measured on photos.'],
 gaps: ['The hollows inside the stand are not on the model, because the device covers them.', 'The app copy has the actions that Elgato’s guides picture. The settings of most actions are not pictured, so they are not drawn.', 'The quick start guide names a cable from USB-C to USB-A. The specifications page says new boxes have USB-C to USB-C.', 'The quick start guide has no page numbers. Links open the page, and the name of the section is given.'],
 build: k => SdXl(k)
});
}
