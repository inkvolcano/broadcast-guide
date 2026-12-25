/* Facts of the Lumens VC-B10U. Everything comes from the maker's manual (February 2023). p = printed page; the PDF page is one higher. Size, picture formats and lens data come from the maker's data sheet and product page. */
{
const I = (n, go, p, w) => ({ n, go, p, w }), T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens VC-B10U', maker: 'Lumens',
 intro: 'A small USB conference camera with a very wide view and two microphones. Turn the 3D model, tap a part to read what it does, or practise with the small remote below.',
 example: 'save a preset',
 manual: { url: CARD.url, name: 'Lumens VC-B10U Installation Manual, English (PDF)', date: 'February 2023', offset: 1, note: 'The page numbers here are the printed ones. The page in the PDF is one higher.' },
 sources: [{ n: 'Lumens, data sheet of the VC-B10U, October 2020 (size, views)', url: 'https://www.mylumens.com/Download/VC-B10U_DataSheet_English-2020-1007.pdf' }, { n: 'Lumens, product page of the VC-B10U (picture formats, lens, colour photos)', url: 'https://www.mylumens.com/en/Products_detail/22/VC-B10U' }],
 dist: 15, center: [0, 0, 0], floor: -1.93,
 views: { main: { n: 'Camera', az: 26, el: 12, d: 15 }, front: { n: 'Front', az: 0, el: 0, d: 15 }, right: { n: 'Side', az: 90, el: 0, d: 11 }, rear: { n: 'Rear', az: 180, el: 0, d: 14 }, reara: { n: 'Rear from below', az: 205, el: -28, d: 14 }, under: { n: 'Underside', az: 180, el: -88, d: 14 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'conn', n: 'Connection and setup', zoom: 5 }, { id: 'mount', n: 'Body', zoom: 9 }],
 controls: [
  { id: 'lens', n: 'Lens', label: '12MP F1.8 FoV 120°', g: 'front', what: 'A wide lens with a fixed focus. The camera has no motor: zoom, pan and tilt choose a part of the wide picture.', spec: [['View', '120 degrees from corner to corner, 110 degrees wide'], ['Aperture', 'F1.8'], ['Closest distance', '0.5 m'], ['Zoom without loss', '2 times at 1080p, 3 times at 720p'], ['Digital zoom', 'Up to 8 times'], ['Sensor', '1/2.3 inch CMOS, 12 million pixels']], p: [6, 13], go: 'k:z+,z+', k: 'zoom wide angle eptz objectief groothoek megapixel', try: [['Zoom in', 'z+'], ['Zoom out', 'z-']] },
  { id: 'ir', n: 'Remote receiver', label: 'No label', g: 'front', what: 'The dark window that receives the signal of the remote.', p: 6, k: 'infrared ir sensor afstandsbediening ontvanger' },
  { id: 'led', n: 'Light', label: 'No label', g: 'front', what: 'Shows what the camera does.', pos: [['Off', 'No power'], ['Red', 'Standby'], ['Blue', 'On, or the picture is in use'], ['Blue, blinking', 'Signal from the remote received']], p: 7, k: 'led indicator blue red flash lampje blauw rood' },
  { id: 'mic', n: 'Microphones', label: 'No label', g: 'front', what: 'Two microphones that hear all around, behind the small holes left and right.', p: 6, k: 'sound audio geluid microfoon mic' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'conn', what: 'A USB 3.0 socket for the cable to a computer or a touchscreen TV. It faces down, in an open corner of the rear, so that the plug goes in from below.', spec: [['Pictures', '3264x2448 or 3264x1836 at 10 frames, 1080p at 30, 720p at 60 or 30, and smaller'], ['Formats', 'YUV, MJPEG'], ['Also works with', 'USB 2.0'], ['System', 'Windows 7 or later, Chrome, Mac OS X 10.8 or later, Android 5.0 or later']], p: [6, 7, 10], k: 'type b computer pc mac uvc webcam cable kabel resolution android' },
  { id: 'system', n: 'System Switch', label: 'SYSTEM SWITCH', g: 'conn', what: 'Two small switches in a red block.', pos: [['1 off', 'Bulk mode: Mac OS X 10.10 or later'], ['1 on', 'ISO mode: Mac OS X 10.8 and 10.9'], ['2 off / on', '60 Hz / 50 Hz mains']], warn: 'Switch the camera off before you move a switch.', p: 14, k: 'dip bulk iso 50hz 60hz mac flicker' },
  { id: 'reset', n: 'Reset hole', label: 'RESET', g: 'conn', what: 'Hold the button in this hole for 3 seconds to go back to the factory settings. The camera picture must be running.', p: [6, 13], go: 'k:home3', k: 'factory default restore fabrieksinstellingen' },
  { id: 'mount', n: 'Tripod thread', label: 'No label', g: 'mount', what: 'The lock hole for a tripod. The knob of the TV stand from the box also goes in here.', p: [6, 8], k: 'tripod statief screw schroef tv stand mount' },
  { id: 'body', n: 'Camera body', label: 'No label', g: 'mount', what: 'A small box with a curved front.', spec: [['Size', '95 wide, 35 high, 48 mm deep'], ['Weight', '120 g, or 180 g with the TV stand']], p: 6, k: 'size weight afmeting gewicht dimensions' }
 ],
 tasks: [
  T('Use the camera with a computer', 'usb webcam zoom teams pc laptop conference vergadering connect', ['Connect the camera to the computer with the USB 3.0 cable.', 'Start the video software and choose the camera.'], { p: [10, 15], part: 'usb' }),
  T('Choose the camera in Skype', 'skype settings audio video select', ['Open Function and then Audio and Video Setting.', 'Select Lumens VC-B10U Video Camera in the list and press [Enter].'], { p: 12, part: 'usb' }),
  T('Put the camera on a TV', 'mount install television clip stand monitor plaatsen', ['Plug in the USB cable.', 'Screw the knob of the TV stand into the thread under the camera.', 'Put the stand on top of the TV, set the angle and tighten the clip knob.'], { p: 8, part: 'mount' }),
  T('Put the camera on the wall', 'wall mount muur bevestigen screws', ['Fix the TV stand to the wall with the screws from the box.', 'Plug in the USB cable, put the camera on the stand and tighten the knob.'], { p: 9, part: 'mount' }),
  T('Zoom in or out', 'zoom closer wider inzoomen uitzoomen', ['Press [ZOOM +] or [ZOOM -] on the remote.'], { p: 13, go: 'k:z+,z+' }),
  T('Show another part of the room', 'pan tilt move direction left right bewegen draaien', ['Zoom in first.', 'Press the arrows [Pan] and [Tilt].'], { p: [11, 13], go: 'k:z+,z+,z+,right' }),
  T('Go back to the normal picture', 'home wide reset zoom breed beeld default', ['Press [HOME] briefly.'], { p: 11, go: 'k:z+,z+,home' }),
  T('Save a preset', 'save position store shot preset number positie opslaan', ['Set the picture.', 'Press [PRESET], and within 3 seconds a number from 1 to 6.'], { p: 12, go: 'k:z+,z+,left,preset,1', note: 'The manual does not say how to go back to a preset with the remote.' }),
  T('Delete a preset', 'delete clear erase preset wissen', ['Press [RESET], and within 3 seconds the number.'], { p: 12, go: 'k:preset,1,reset,1' }),
  T('Make the picture brighter or darker', 'brightness too dark light helderheid donker lichter', ['Press [BRT +] or [BRT -] on the remote.'], { p: 12, go: 'k:b+,b+' }),
  T('Hold the picture still', 'freeze still image stop bevriezen', ['Press [FREEZE] on the remote.'], { p: 13, go: 'k:freeze' }),
  T('Control the camera from a computer', 'software usb ptz camera controller pc besturen', ['Install the program USB PTZ Camera Controller from the Lumens website.'], { p: 12, part: 'usb' }),
  T('Stop lamps from flickering', 'flicker banding led lights 50hz 60hz knipperen lampen frequency', ['Switch the camera off.', 'Set switch 2 to off for 60 Hz mains, or to on for 50 Hz.'], { p: 14, part: 'system' }),
  T('Reset the camera', 'factory reset default restore fabrieksinstellingen', ['Start the camera picture.', 'Hold RESET on the rear for 3 seconds, or hold [HOME] on the remote for 3 seconds.'], { p: 13, part: 'reset', go: 'k:home3' }),
  T('There is no picture', 'no image black screen geen beeld zwart not detected', ['Try another USB cable.', 'Check that the computer sees the camera.'], { p: 15, part: 'usb' }),
  T('The remote does not work', 'remote control dead no reaction afstandsbediening werkt niet', ['Check that the camera is connected to the computer and that the video software runs.', 'Look at the light. It blinks blue when the signal of the remote arrives.'], { p: 15, part: 'led', go: 'k:z+' }),
  T('The picture flickers or freezes on a Mac', 'mac os x apple flicker freeze usb iso bulk', ['On Mac OS X 10.8 or 10.9: switch the camera off and set switch 1 to on.'], { p: [14, 15], part: 'system', note: 'Page 14 wants the switch off from 10.10, page 15 wants it on for 10.10 or earlier. On 10.10, try both.' }),
  T('The picture is not sharp enough', 'low resolution 640x480 blurry lage resolutie instellen', ['The camera starts at 640 x 480. Choose a higher resolution in the settings of the video software.', 'Some programs, such as Skype, have no such setting.'], { p: 15, part: 'usb' })
 ],
 menus: { title: 'Remote control', intro: 'A working copy of the small remote. This camera has no menu on the screen.', frame: 'menu.html', tabs: [
  { n: 'Remote control', p: 11, items: [I('[PRESET] and a number', 'k:preset,1', 12, 'Saves the position.'), I('[RESET] and a number', 'k:preset,1,reset,1', 12, 'Deletes the position.'), I('[Pan] and [Tilt]', 'k:z+,z+,right', 13, 'Shows another part of the picture.'), I('[HOME]', 'k:z+,home', 11, 'Goes back to the default size.'), I('[HOME] for 3 seconds', 'k:home3', 13, 'Goes back to the factory settings.'), I('[BRT +] and [BRT -]', 'k:b+', 12, 'Makes the picture brighter or darker.'), I('[ZOOM +] and [ZOOM -]', 'k:z+', 13, 'Makes the picture larger or smaller.'), I('[FREEZE]', 'k:freeze', 13, 'Holds the picture still.')] } ] },
 modelNote: 'Built from the size in the maker’s data sheet, the views on page 6 of the manual and the photos on the product page. The camera also exists in white; this is the black one.',
 unsure: ['The curve of the front is measured in a photo of the underside, not in a size drawing.', 'The lens elements behind the front glass are a simple stand-in.'],
 gaps: [
  'The TV stand from the box is not on the model, because no source gives its size.',
  'Page 11 of the manual says that presets go from 0 to 9, page 12 says 1 to 6. The remote only has 1 to 6.',
  'The manual does not say in which position the System Switch leaves the factory. The model shows both off, as in the photo.',
  'The picture in the copy is a practice pattern with three drawn figures. The steps of zoom and brightness are ours.',
  'The maker’s name on the front is left out of the model. The remote is not in 3D because its size is not given.'
 ],
 build: k => B10U(k)
});
}
