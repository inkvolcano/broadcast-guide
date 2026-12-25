/* Epiphan Pearl Nexus: what this device has. The pages are in ../encoder-shared/pearl.js. Facts: Pearl Nexus User Guide, release 4.24.7 */
const NEXUS_UI = () => PEARL_UI({
  name: 'Pearl Nexus', sdcard: 1, sdi: 'Install and format an SD card for the Pearl Nexus', faud: 2, devinfo: 1, outs: ['HDMI'], edgeName: 'Epiphan Cloud™', pages: PEARL_PAGES,
  inputs: [['HDMI-A', 'video'], ['HDMI-B', 'video'], ['SDI', 'video'], ['XLR/TRS Audio', 'xlr'], ['RCA/3.5mm Audio', 'rca'], ['HDMI-A Audio', 'dig'], ['HDMI-B Audio', 'dig'], ['SDI Audio', 'dig'], ['USB-A', 'video'], ['USB-B', 'video']],
  chans: [['HDMI-A', 'HDMI-A', 'HDMI-A Audio'], ['HDMI-B', 'HDMI-B', 'HDMI-B Audio']], sigs: ['HDMI-A', 'HDMI-B', 'SDI'], sigp: 'Front and back view of Pearl Nexus',
  grid: ['1x2', '2x2'], res: ['640x360', '640x480', '960x540', '1024x768', '1280x720', '1280x960', '1360x768', '1400x1050', '1920x1080', '1920x1200', '2560x1440'],
  rca: ['RCA and 3.5 mm', ['RCA + 3.5mm', 'RCA', '3.5mm']], phan: 'Enable or disable phantom power on Pearl', gainNote: 'The guide advises up to 60 dB for a microphone on XLR, but its specifications give 0 to +30 dB. Not more than 12 dB on RCA.',
  ndi: 'Connect an NDI|HX source', ndiName: 'NDI|HX', dante: 'About Dante on Pearl Nexus', addon: 'Current list of Pearl Nexus add-ons', serial: 'Pearl Nexus tech specs|Flow control', rs232: 'For a USB to serial adapter.',
  usbl: [['Idle', '', 'Disable'], ['Recording', 'Red', 'Solid'], ['Streaming', 'Red', 'Solid'], ['CMS event is about to start', 'Red', 'Slow pulse'], ['CMS event is running', 'Red', 'Solid'], ['CMS event is paused', 'Red', 'Slow pulse'], ['CMS event is about to end', 'Red', 'Solid'], ['Error', 'Red', 'Solid']],
  kbl: ['American English', 'Dutch', 'French', 'German', 'Italian', 'Netherlands', 'Norwegian (Bokmal)', 'Portuguese (European)', 'Spanish (Spain)', 'Swiss', 'Russian'],
  drop: ['one', 'rone', 'mj'], /* not in this guide */
  wake: 'The unit is off. Press the power button on the rear twice to start it again.'
});
const NEXUS_TASKS = () => PEARL_TASKS({ sd: 1, sdi: 'Install and format an SD card for the Pearl Nexus', phan: 1, phl: 1, fa: 1, rpin: 'You can also hold a pin in the small hole on the front for about 15 seconds. The red and blue lights blink. The unit is ready when they stop.', wake: 'You can also press the power button on the rear. After Shutdown Now you have to press it twice to switch the unit on again.', ids: { lan: 'lan', leds: 'leds', ledr: 'ledr', sd: 'sd', phones: 'phones', usb: 'usbf', xlr: 'xlr1', rca: 'rca', phl: 'phl', out: 'hdmio', power: 'power', hdmi: 'hdmia', rpin: 'rpin' } });
