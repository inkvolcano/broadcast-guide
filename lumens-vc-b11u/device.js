/* Facts of the Lumens VC-B11U. Everything comes from the maker's manual (December 2020). p = printed page; the PDF page is one higher. Picture formats and lens data come from the maker's product page. */
{
const I = (n, go, p, w) => ({ n, go, p, w }), T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens VC-B11U', maker: 'Lumens',
 intro: 'A 4K USB conference camera with a wide view, two microphones and a clip for the top of a screen. Turn the 3D model, tap a part to read what it does, or practise with the small remote below.',
 example: 'keep everybody in the picture',
 manual: { url: CARD.url, name: 'Lumens VC-B11U Installation Manual, English (PDF)', date: 'December 2020', offset: 1, note: 'The page numbers here are the printed ones. The page in the PDF is one higher.' },
 sources: [{ n: 'Lumens, product page of the VC-B11U (picture formats, lens, zoom, microphones, colour photos)', url: 'https://www.mylumens.com/en/Products_detail/1047/VC-B11U-4K-USB-Conference-Camera' }],
 dist: 17, center: [0, 0, 0], floor: -2.66,
 views: { main: { n: 'Camera', az: 26, el: 10, d: 17 }, front: { n: 'Front', az: 0, el: 0, d: 17 }, right: { n: 'Side with USB', az: 90, el: 0, d: 11 }, conn: { n: 'USB port', az: 78, el: 4, d: 6.5, t: [2, 1.5, .6] }, rear: { n: 'Rear', az: 180, el: 0, d: 17 }, reara: { n: 'Rear from above', az: 208, el: 26, d: 17 }, under: { n: 'From below', az: 150, el: -34, d: 16 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'conn', n: 'Connection', zoom: 5 }, { id: 'mount', n: 'Body and clip', zoom: 9 }],
 controls: [
  { id: 'lens', n: 'Lens', label: '4K, USB 3.0, Video Conference Camera', g: 'front', what: 'A wide 4K lens of 8.5 megapixels. The camera has no motor: zoom, pan and tilt choose a part of the wide picture.', spec: [['View', '110 degrees wide, 74 degrees high'], ['Aperture', 'F2.2'], ['Closest distance', '0.5 m'], ['Zoom', 'Digital, up to 4 times'], ['Sensor', '1/2.8 inch CMOS']], p: [5, 9], go: 'k:z+,z+', k: 'zoom wide angle eptz objectief groothoek megapixel', try: [['Zoom in', 'z+'], ['Zoom out', 'z-']] },
  { id: 'mic', n: 'Microphones', label: 'No label', g: 'front', what: 'Two microphones, left and right of the lens. Each one sits behind six small holes.', spec: [['Direction', 'All around'], ['Distance', 'Up to 5 m']], use: 'In the video software, choose Lumens VC-B11U Audio as the microphone.', p: [5, 9], k: 'sound audio geluid microfoon mic' },
  { id: 'led', n: 'Light', label: 'No label', g: 'front', what: 'Blue while the camera sends a picture over USB, and off when USB is not in use. It flashes when the camera receives a signal from the remote.', p: [5, 10], k: 'led indicator blue flash lampje blauw aan' },
  { id: 'usb', n: 'USB port', label: 'No label', g: 'conn', what: 'A USB-C socket for the cable to a computer or a touchscreen TV. The cable also gives the camera its power.', spec: [['Kind', 'USB 3.0 Type C, also works with USB 2.0'], ['Pictures', '3840x2160, 1920x1080, 1280x720 or 640x360 at 30 or 25 frames'], ['Formats', 'YUY2, MJPEG, NV12'], ['Computer', 'Windows 7 or later, Chrome, Mac OS X 10.12 or later']], use: 'The cable in the box goes from USB-A on the computer to USB-C on the camera. The computer installs the driver by itself.', p: [4, 5, 7], k: 'type c power computer pc mac 4k uvc webcam cable voeding stroom kabel resolution' },
  { id: 'body', n: 'Camera body', label: 'No label', g: 'mount', what: 'A long bar with a box behind it.', spec: [['Size without clip', '210 wide, 30 high, 35 mm deep'], ['Size with clip', '210 wide, 47.4 high, 73.6 mm deep'], ['Weight', '0.5 kg']], p: 6, k: 'size weight afmeting gewicht dimensions' },
  { id: 'clip', n: 'Screen clip', label: 'No label', g: 'mount', what: 'Holds the camera on top of a screen. The lip hangs over the front of the screen, and the folding arm rests against the back.', spec: [['Open', '88 mm high and 84.1 mm deep, as in the drawing']], p: 6, k: 'mount monitor laptop screen klem beeldscherm bracket foot' },
  { id: 'mount', n: 'Tripod thread', label: 'No label', g: 'mount', what: 'A 1/4 inch thread in the lower arm of the clip, for a tripod.', p: 5, k: 'tripod statief screw schroef 1/4' }
 ],
 tasks: [
  T('Use the camera with a computer', 'usb webcam zoom teams pc laptop conference vergadering connect', ['Plug the USB cable into the camera and into the computer. The driver installs by itself.', 'Start the video software and choose the camera.'], { p: 7, part: 'usb' }),
  T('Choose the camera in Skype', 'skype settings audio video select microphone', ['Open Setting and then Audio & Video.', 'Select Lumens VC-B11U Video Camera and Lumens VC-B11U Audio.'], { p: 9, part: 'mic' }),
  T('Put the camera on a screen', 'mount install monitor laptop clip beeldscherm plaatsen', ['Place the camera on top of the screen.', 'Set the clip so that it holds the camera firmly.'], { p: 6, part: 'clip' }),
  T('Keep everybody in the picture', 'auto frame framing people group zoom automatic smart viewfinder iedereen in beeld', ['Press [Auto Frame] on the remote.', 'The camera looks for people and changes the zoom when the group changes.'], { p: 9, go: 'k:auto', note: 'The product page says that this works in 1080p and lower, up to 5 meters away.' }),
  T('Zoom in or out', 'zoom closer wider inzoomen uitzoomen', ['Press [ZOOM +] or [ZOOM -] on the remote.'], { p: 9, go: 'k:z+,z+' }),
  T('Show another part of the room', 'pan tilt move direction left right bewegen draaien', ['Zoom in first.', 'Press the arrows [Pan] and [Tilt].'], { p: 9, go: 'k:z+,z+,z+,right' }),
  T('Go back to the widest picture', 'home wide reset zoom breed beeld', ['Press [HOME] briefly.'], { p: 8, go: 'k:z+,z+,home' }),
  T('Save a preset', 'save position store shot preset number positie opslaan', ['Set the picture.', 'Press [PRESET], and within 3 seconds a number from 1 to 6.'], { p: 9, go: 'k:z+,z+,left,preset,1' }),
  T('Go to a preset', 'recall load position preset oproepen', ['Press the number, 1 to 6.'], { p: 8, go: 'k:z+,z+,left,preset,1,home,1' }),
  T('Delete a preset', 'delete clear erase preset wissen', ['Press [RESET], and within 3 seconds the number.'], { p: 9, go: 'k:preset,1,reset,1' }),
  T('Make the picture brighter or darker', 'brightness too dark light helderheid donker lichter', ['Press [BRT +] or [BRT -] on the remote.'], { p: 9, go: 'k:b+,b+' }),
  T('Control the camera from a computer', 'software usb ptz camera controller pc besturen', ['Install the program USB PTZ Camera Controller from the Lumens website.'], { p: 9, part: 'usb' }),
  T('Reset the camera', 'factory reset default restore fabrieksinstellingen', ['Hold [HOME] for 3 seconds.'], { p: 8, go: 'k:home3' }),
  T('There is no picture', 'no image black screen geen beeld zwart not detected', ['Try another USB cable.', 'Check that the computer sees the camera.'], { p: 10, part: 'usb' }),
  T('The remote does not work', 'remote control dead no reaction afstandsbediening werkt niet', ['Check that the camera is connected to the computer and that the video software runs.', 'Look at the light. It flashes when the signal of the remote arrives.'], { p: 10, part: 'led', go: 'k:z+' }),
  T('The picture is not 4K', 'low resolution 1080p blurry lage resolutie instellen', ['The camera starts at 1920 x 1080. Choose a higher resolution in the settings of the video software.', 'Some programs, such as Skype, have no such setting.'], { p: 10, part: 'usb' })
 ],
 menus: { title: 'Remote control', intro: 'A working copy of the small remote. This camera has no menu on the screen.', frame: 'menu.html', tabs: [
  { n: 'Remote control', p: 8, items: [I('[1] to [6]', 'k:z+,z+,left,preset,1,home,1', 8, 'Goes to the saved position.'), I('[PRESET] and a number', 'k:preset,1', 9, 'Saves the position.'), I('[RESET] and a number', 'k:preset,1,reset,1', 9, 'Deletes the position.'), I('[Pan] and [Tilt]', 'k:z+,z+,right', 9, 'Shows another part of the picture.'), I('[HOME]', 'k:z+,home', 8, 'Goes back to the widest picture.'), I('[HOME] for 3 seconds', 'k:home3', 8, 'Goes back to the factory settings.'), I('[BRT +] and [BRT -]', 'k:b+', 9, 'Makes the picture brighter or darker.'), I('[ZOOM +] and [ZOOM -]', 'k:z+', 9, 'Makes the picture larger or smaller.'), I('[Auto Frame]', 'k:auto', 9, 'Keeps all people in the picture.')] } ] },
 modelNote: 'Built from the size drawings on page 6 of the manual, with the clip open as in the side view there. Colours and texts follow the photos on the maker’s product page.',
 unsure: ['The drawings do not show the rear of the box. It is plain on the model.', 'The lens elements behind the front glass are a simple stand-in.'],
 gaps: [
  'The manual does not say where the receiver for the remote is.',
  'The manual names one button Auto Frame and does not say how you switch it off again.',
  'The product page speaks of 64 presets. The remote reaches 1 to 6.',
  'The picture in the copy is a practice pattern with three drawn figures. The steps of zoom and brightness are ours.',
  'The maker’s name on the front is left out of the model. The remote is not in 3D because its size is not given.'
 ],
 build: k => B11U(k)
});
}
