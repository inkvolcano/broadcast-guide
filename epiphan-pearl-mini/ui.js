/* Epiphan Pearl Mini: what this device has. The pages are in ../encoder-shared/pearl.js, the touch screen in pearl-touch.js. Facts: Pearl Mini User Guide UG122-18, release 4.24.6 */
const MINI_UI = () => PEARL_UI({
  name: 'Pearl Mini', touch: 1, sdcard: 1, faud: 1, outs: ['HDMI'], outTouch: 'Output port', edgeName: 'Epiphan Cloud™', pages: PEARL_PAGES,
  inputs: [['HDMI-A', 'video'], ['HDMI-B', 'video'], ['SDI', 'video'], ['XLR/TRS Audio', 'xlr'], ['RCA/3.5mm Audio', 'rca'], ['HDMI-A Audio', 'dig'], ['HDMI-B Audio', 'dig'], ['SDI Audio', 'dig'], ['USB-A', 'video'], ['USB-B', 'video']],
  chans: [['HDMI-A', 'HDMI-A', 'HDMI-A Audio'], ['HDMI-B', 'HDMI-B', 'HDMI-B Audio']], sigs: ['HDMI-A', 'HDMI-B', 'SDI'], sigp: 'Front and back view of Pearl Mini',
  grid: ['1x2', '2x2'], res: ['640x360', '640x480', '960x540', '1024x768', '1280x720', '1280x960', '1360x768', '1400x1050', '1920x1080', '1920x1200', '2560x1440'],
  rca: ['RCA and 3.5 mm', ['RCA + 3.5mm', 'RCA', '3.5mm']], phan: 'Enable or disable phantom power on Pearl', gainNote: 'The guide advises up to 60 dB for a microphone on XLR, but its specifications give 0 to +30 dB. Not more than 12 dB on RCA.',
  ndi: 'Connect an NDI|HX source', ndiName: 'NDI|HX', dante: 'About Dante on Pearl Mini', addon: 'Current list of Pearl Mini add-ons', rot: "Rotate the Pearl Mini's touch screen orientation", serial: 'Pearl Mini tech specs|Flow control',
  usbl: [['Idle', '', 'Disable'], ['Recording', 'Red', 'Solid'], ['Streaming', 'Red', 'Solid'], ['CMS event is about to start', 'Red', 'Slow pulse'], ['CMS event is running', 'Red', 'Solid'], ['CMS event is paused', 'Red', 'Slow pulse'], ['CMS event is about to end', 'Red', 'Solid'], ['Error', 'Red', 'Solid']],
  kbl: ['American English', 'Dutch', 'French', 'German', 'Italian', 'Netherlands', 'Norwegian (Bokmal)', 'Portuguese (European)', 'Spanish (Spain)', 'Swiss', 'Russian'],
  media: 'Together the files can use 2 GB.', wake: 'The unit is off. Press the power button twice to start it again.'
});
const MINI_TASKS = () => PEARL_TASKS({ touch: 1, sd: 1, phan: 1, phl: 1, rot: 1, wake: 'You can also press the power button. After Shutdown Now you have to press the power button twice to switch it on again.', ids: { screen: 'screen', lan: 'lan', leds: 'leds', ledr: 'ledr', sd: 'sd', phones: 'phones', usb: 'usbf', xlr: 'xlr1', rca: 'rca', phl: 'phl', out: 'hdmio', power: 'power', hdmi: 'hdmia' } });
