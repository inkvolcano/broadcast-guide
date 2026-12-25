/* BirdDog Studio NDI. Facts: the maker's user guide (copy kept by Rentex, printed page = PDF page) and the maker's specification page. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), SPEC = { t: 'Specifications', n: 'BirdDog Studio NDI tech specs', s: 'birddog.tv', u: 'https://birddog.tv/studio-overview/studio-techspecs/' }, FM = ['Formats', '1080p up to 60, 1080i at 50 to 60, 720p at 50 to 60'];
Guide({
 title: 'BirdDog Studio NDI', maker: 'BirdDog', example: 'decode, tally, reset, input selection',
 intro: 'Studio NDI is a small converter for HD. It sends an SDI or HDMI picture over the network as NDI, or shows an NDI stream on SDI and HDMI. The LED display on the front shows a name and the tally.',
 manual: { url: STUDIO_DOC, name: 'BirdDog Studio NDI User Guide (PDF)', date: 'without a date', offset: 0, note: 'This is the maker’s guide. BirdDog does not offer it on its own site any more, so the links open the copy at Rentex, a rental company.' },
 sources: [{ n: 'BirdDog Studio NDI tech specs: size, formats, power', url: SPEC.u }, { n: 'BirdDog Studio NDI product page with photos', url: 'https://birddog.tv/studio-overview/' }],
 dist: 24, center: [0, 0, 0], floor: -1.07,
 views: { main: { n: 'Display side', az: -14, el: 24, d: 24 }, rear: { n: 'Connectors', az: 180, el: 24, d: 22 }, right: { n: 'Power side', az: 90, el: 14, d: 17 }, left: { n: 'USB and reset side', az: -90, el: 14, d: 17 }, top: { n: 'Top', az: 0, el: 88, d: 24 }, under: { n: 'Underside', az: 180, el: -72, d: 23 } },
 groups: [{ id: 'av', n: 'Picture and sound', zoom: 8 }, { id: 'net', n: 'Network, power and reset', zoom: 7 }, { id: 'case', n: 'Display and case', zoom: 13 }],
 start: { n: 'Pick a part', what: 'Drag to turn the converter. Tap a part to read what it does. The practice page below also changes the display on this model.' },
 controls: [
  { id: 'sdiin', n: 'SDI input', label: '3G-SDI IN', g: 'av', what: 'For a camera with SDI.', spec: [['Connector', 'BNC, 3G-SDI level A and B'], FM], p: 4, ref: SPEC, go: 'web:is', k: 'camera bnc signaal ingang' },
  { id: 'sdiout', n: 'SDI output', label: '3G-SDI OUT', g: 'av', what: 'Passes on the input. In decode mode it shows the NDI stream.', spec: [['Connector', 'BNC, 3G-SDI level A']], p: [4, 8], ref: SPEC, k: 'loop out monitor bnc uitgang' },
  { id: 'hdmiin', n: 'HDMI input', label: 'HDMI IN', g: 'av', what: 'For a camera or computer with HDMI.', spec: [['Connector', 'HDMI 1.4a'], FM], p: 4, ref: SPEC, go: 'web:is', k: 'camera computer signaal ingang' },
  { id: 'hdmiout', n: 'HDMI output', label: 'HDMI OUT', g: 'av', what: 'Passes on the input. In decode mode it shows the NDI stream.', spec: [['Connector', 'HDMI 1.4a']], p: [4, 8], ref: SPEC, go: 'web:ta', k: 'loop out monitor screen beeldscherm uitgang' },
  { id: 'headset', n: 'Headset connector', label: 'Headset symbol', g: 'av', what: 'For a headset with a microphone.', spec: [['Connector', '3.5 mm'], ['Jobs', 'Input and output']], p: 4, ref: SPEC, k: 'headphones microphone comms koptelefoon' },
  { id: 'gpio', n: 'Tally connector', label: 'TALLY', g: 'av', what: 'For a tally light of your own.', spec: [['Connector', '3.5 mm with 2 contacts'], ['Voltage', '5 V']], p: 4, ref: SPEC, k: 'gpio external tally lamp' },
  { id: 'lan', n: 'Network', label: 'Gb ETH PoE', g: 'net', what: 'Carries the NDI stream and the web page. The same cable gives power from a PoE switch.', spec: [['Connector', 'RJ45, 10/100/1000'], ['Power', 'PoE 802.3af or at'], ['Uses', 'About 7 W']], p: 4, ref: SPEC, go: 'web:cm', k: 'ethernet lan poe rj45 netwerk' },
  { id: 'dc', n: 'Power input', label: 'DC Input 5-18V', g: 'net', what: 'For the adapter, or for the D-Tap cable to a battery. Both are included. On a very hot day this gives less heat than PoE.', spec: [['Voltage', '5 to 18 V DC'], ['Power', '7 W']], p: 4, ref: SPEC, k: 'adapter battery d-tap psu voeding accu' },
  { id: 'usb', n: 'USB', label: 'No label', g: 'net', what: 'The manual calls it an accessory port and does not say what fits.', p: 4 },
  { id: 'reset', n: 'Reset button', label: 'No label', g: 'net', what: 'A small button in a hole. Hold it for 6 seconds. The display flashes red and green, and then the name and the network settings are back to the first values.', p: 12, go: 'k:reset', k: 'factory reset forgot password lost ip pinhole fabrieksinstellingen', try: [['Hold it', 'reset']] },
  { id: 'display', n: 'LED display', label: 'No label', g: 'case', what: 'Shows the start, the IP address, the input and then a name. As tally the whole display lights up.', pos: [['Red', 'On air (program)'], ['Green', 'On preview']], spec: [['Size', '35 by 5 lights']], p: [5, 11, 12], go: 'web:bs', k: 'tally screen name cam1 on air licht scherm', try: [['Start', 'boot'], ['On air', 'program'], ['Preview', 'preview']] },
  { id: 'serial', n: 'Serial number', label: 'SERIAL', g: 'case', what: 'You need the last five characters for the address of the web page.', p: 5, go: 'web:bn', k: 'serial number sticker web address serienummer' },
  { id: 'lid', n: 'Case', label: 'BirdDog', g: 'case', what: 'There is no fan. The whole case takes the heat away, so it feels warm.', p: 4, k: 'hot heat warm fanless' },
  { id: 'mounts', n: 'Large holes', label: 'No label', g: 'case', what: 'Two holes in the top. The manual does not explain them.', p: 4, k: 'mount screw montage' },
  { id: 'screws', n: 'Side holes', label: 'No label', g: 'case', what: 'One hole in each short side. The manual does not explain them.', p: 4, k: 'mount thread screw montage' },
  { id: 'texts', n: 'Texts on the underside', label: 'Gb ETH PoE, HDMI IN and more', g: 'case', what: 'The names of the rear connectors are printed on the underside.', ref: { t: 'Product page', n: 'BirdDog Studio NDI photos', s: 'birddog.tv', u: 'https://birddog.tv/studio-overview/' }, k: 'labels names connectors' }
 ],
 tasks: [
  T('Open the web page', 'browser login password ip address webpagina', ['Connect the network cable and wait for the IP address on the display.', 'Type that address in a browser. Or type birddog-xxxxx.local with the end of the serial number.', 'Without a DHCP server the address is 192.168.100.100.', 'Log in with the password birddog.'], { p: [5, 6], go: 'web:net', part: 'lan' }),
  T('Choose the input', 'input selection sdi hdmi auto ingang kiezen', ['Open Video and set Input selection to MANUAL.', 'Choose SDI or HDMI and click APPLY.'], { p: 7, go: 'web:in', part: 'sdiin' }),
  T('Use a camera that is not recognised', 'no picture format frame rate not detected geen beeld', ['Open Video and set Input selection to MANUAL.', 'Set Configuration to MANUAL too.', 'Choose the format, the frame rate and the colour space of the camera, and click APPLY.'], { p: 7, go: 'web:fo' }),
  T('Show an NDI stream on a screen', 'decode output monitor receive source bron', ['Open Config. and choose DECODE.', 'Click REBOOT DEVICE and wait. The display shows DECODE during the start.', 'Choose the source at Available Sources and click APPLY.'], { p: [8, 9], go: 'web:om', part: 'hdmiout' }),
  T('Send a picture over the network again', 'encode mode back terug', ['Open Config. and choose ENCODE.', 'Click REBOOT DEVICE before APPLY.'], { p: 9, go: 'web:om' }),
  T('Mute the sound', 'audio mute sound geluid uit no sound', ['Open Video and set Mute to ON.', 'OFF sends the sound again.'], { p: 8, go: 'web:mu' }),
  T('Repair damaged HDMI sound', 'distorted corrupted audio hdmi krakend geluid', ['Check the serial number. This is only for converters below 7e350.', 'Open Video and set Audiosetup to ON.'], { p: 8, go: 'web:au', part: 'serial' }),
  T('Show the tally in the picture on the output', 'tally border loop monitor camera operator rand', ['Open Video and set Tally to ON.', 'A red or green border appears on the output.'], { p: 11, go: 'web:ta', part: 'hdmiout' }),
  T('Change the name on the display', 'cam1 shortname led text naam', ['Open System and type the name at BirdDog shortname.', 'Use only letters and digits, and click APPLY.'], { p: 12, go: 'web:bs', part: 'display' }),
  T('Dim the display', 'brightness led helderheid dimmen', ['Open System and choose one of the three buttons at Led display brightness.'], { p: 12, go: 'web:lb', part: 'display' }),
  T('Give the converter a fixed IP address', 'static ip address dhcp vast adres', ['Open Network and choose STATIC.', 'Type the address, the mask and the gateway with care, and click APPLY.', 'With a wrong address you need a factory reset.'], { p: 10, go: 'web:ip' }),
  T('Change the network name', 'rename ndi source birddog name naam', ['Open Network and type the name at BirdDog Name. Use a to z, 0 to 9 and a dash.', 'Click APPLY.'], { p: 10, go: 'web:bn' }),
  T('Reset the converter', 'factory reset forgot password lost ip fabrieksinstellingen', ['Wait about 20 seconds after you give it power.', 'Hold the reset button for 6 seconds.', 'Wait until the display stops flashing.'], { p: 12, go: 'k:reset', part: 'reset' }),
  T('Update the firmware', 'upgrade software version bijwerken', ['Open System, choose the file at System update and click UPDATE.', 'When the page asks for a power cycle, take away all power for 5 seconds.'], { p: [12, 13], go: 'web:uf' }),
  T('Power it from a battery', 'd-tap battery accu', ['Connect the included D-Tap cable to the power input and to a D-Tap battery.'], { p: 4, part: 'dc' })
 ],
 menus: { title: 'LED display and web page', intro: 'Try what the display shows, and use a copy of the web page of the converter. The pages follow the pictures in the manual, with the values from those pictures.', frame: 'menu.html', tabs: [WEBUI.tab(STUDIOWEB)] },
 modelNote: 'Built to the maker’s size of 150 by 105 by 21 mm, with positions measured in the drawings of the manual.',
 unsure: ['The depth of the opening for the SDI connectors is an estimate from the drawings.', 'A bird on the top and on the display glass is left out.', 'Three approval marks on the underside are left out.'],
 gaps: ['The manual draws the LED display with red text. The photos of the maker show yellow text. The manual does not explain the colour.', 'The manual says that the web page can be set to a tab called Decode or Settings in some pictures, and Config. or System in others. This guide uses Config. and System.', 'The manual says that the power input is at the bottom and the reset button on the top. Its drawings show both on a short side.', 'The specification page calls PoE 802.3af and at. The manual writes 802.11.'],
 build: k => STUDIOMODEL(k)
});
}
