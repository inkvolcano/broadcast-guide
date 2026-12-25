/* Camera menu of the Marshall CV355-10X, from its user manual. Values are the ones in the pictures of the manual. Format: ../marshall-cv503/menus.js and sim.js. */
const CVMAN = 'https://www.fullcompass.com/common/files/59427-CV35510XUserManual.pdf', CVPAGE = p => CVMAN + '#page=' + (Math.floor((p + 1) / 2) + 1);
{
const num = (a, b, u = '') => { const o = []; for (let i = a; i <= b; i++) o.push(i + u); return o; }, R = (n, d, w, o, x) => ({ n, d, w, ...(o ? { o } : {}), ...x }), RET = R('RETURN', '', 'Goes back to the main menu.', 0, { back: 1 }), ae = (...m) => ({ on: V => m.includes(V['AE CONTROL/AE MODE']), need: 'AE MODE on ' + m.join(', ').replace(/, ([^,]*)$/, ' or $1') }), dn = m => ({ on: V => V['DAY/NIGHT/MODE'] == m, need: 'MODE on ' + m }), NO = ' The manual gives no list of values.', ON = ['OFF', 'ON'];
window.CVPOVMENU = () => ({
 'WB CONTROL': { p: 6, rows: [
  R('MODE', 'MANUAL', 'How the camera finds the right colours. AWB: automatic, from 3000 to 8000 K. ATW: follows the light all the time, from 1900 to 11000 K. ONE PUSH: measures once. INDOOR and OUTDOOR: fixed. MANUAL: you set blue and red.', ['AWB', 'ATW', 'ONE PUSH', 'INDOOR', 'OUTDOOR', 'MANUAL']),
  R('PUSH', '', 'Hold a white paper in front of the camera and press the joystick. The camera measures the colour of the light.', 0, { act: 'The camera measures the white balance once.', on: V => V['WB CONTROL/MODE'] == 'ONE PUSH', need: 'MODE on ONE PUSH' }),
  ...['BLUE', 'RED'].map(c => R(c, '50', `More or less ${c.toLowerCase()}, from 0 to 255.`, num(0, 255), { bar: 1, step: 5, on: V => V['WB CONTROL/MODE'] == 'MANUAL', need: 'MODE on MANUAL' })), { ...RET, d: '>' }] },
 'AE CONTROL': { p: 7, rows: [
  R('AE MODE', 'AUTO', 'Who sets the brightness. AUTO: the camera. SHUT PRI: you choose the shutter speed. IRIS PRI: you choose the iris. AGC PRI: you choose the gain. BRIGHT: you choose only how bright the picture is. MANUAL: you choose shutter, iris and gain.', ['AUTO', 'SHUT PRI', 'IRIS PRI', 'AGC PRI', 'BRIGHT', 'MANUAL']),
  R('SHUTTER', '', 'Shutter speed, from 1/30 (NTSC) or 1/25 (PAL) to 1/10000. The manual does not list the steps.', 0, ae('SHUT PRI', 'MANUAL')),
  R('IRIS', '', 'Opening of the lens, from F1.6 to F16. The manual does not list the steps.', 0, ae('IRIS PRI', 'MANUAL')),
  R('AGC', '', 'Gain (electronic amplification), from 0 to 75 dB.', num(0, 75, ' dB'), { step: 3, ...ae('AGC PRI', 'MANUAL') }),
  R('AGC MAX', '', 'The most gain that the camera may use, from 0 to 15. A lower number gives less noise.', num(0, 15), { bar: 1, ...ae('AUTO', 'SHUT PRI', 'IRIS PRI') }),
  R('BRIGHT LEVEL', '13', 'How bright the picture is. Only for the mode BRIGHT.' + NO, 0, { bar: 1, ...ae('BRIGHT') }),
  R('SENS UP', '', 'A slow digital shutter that lets in more light, from x2 to x15.', ['OFF', ...num(2, 15).map(x => 'x' + x)], ae('AUTO', 'SHUT PRI', 'IRIS PRI', 'AGC PRI', 'MANUAL')),
  R('AE BRIGHT', '7', 'How bright the automatic exposure makes the picture, from 0 to 24.', num(0, 24), { bar: 1, ...ae('AUTO', 'SHUT PRI', 'IRIS PRI', 'AGC PRI') }),
  R('FLICKERLESS', '', 'Matches the sensor to the frequency of the mains power, against flicker from lamps.' + NO, 0, ae('AUTO', 'IRIS PRI', 'AGC PRI')), RET] },
 'FOCUS CONTROL': { p: 8, rows: [
  R('FOCUS MODE', 'AUTO', 'AUTO: the camera focuses. MANUAL: the focus stays, until you use PUSH.', ['AUTO', 'MANUAL']),
  R('PUSH', '', 'Focuses once by itself.', 0, { act: 'The camera focuses once.', on: V => V['FOCUS CONTROL/FOCUS MODE'] == 'MANUAL', need: 'FOCUS MODE on MANUAL' }),
  R('AF MODE', '', 'When the autofocus works. NORMAL: always. INTERVAL AF: every so many seconds. ZOOM TRIG: within 5 seconds after you zoom.', ['NORMAL', 'INTERVAL AF', 'ZOOM TRIG']),
  R('DZOOM', '', 'Digital zoom, from x1 to x12.', num(1, 12).map(x => 'x' + x)), R('ZOOM SPEED', '4', 'Speed of the optical zoom, from 0 to 7.', num(0, 7), { bar: 1 }),
  R('NEAR LIMIT', '', 'The nearest distance for the focus, from 30 cm to 10 m. The manual does not list the steps.'),
  R('AF INTERVAL', '', 'Seconds between two times of focusing, in steps of 1. It starts at 5 seconds.', 0, { on: V => V['FOCUS CONTROL/AF MODE'] == 'INTERVAL AF', need: 'AF MODE on INTERVAL AF' }),
  R('AF AREA/SIZE', '', 'The part of the picture that the camera focuses on. It starts in the middle.'), RET] },
 'DAY/NIGHT': { p: 9, rows: [
  R('MODE', 'DAY (COLOR)', 'DAY gives a colour picture. NIGHT gives a black and white picture. AUTO switches by the light.', ['DAY (COLOR)', 'NIGHT', 'AUTO']),
  R('DELAY [SEC]', '', 'Time before the camera switches.' + NO, 0, dn('AUTO')), R('D->N LEVEL', '', 'The light at which it goes from day to night.' + NO, 0, dn('AUTO')), R('N->D LEVEL', '', 'The light at which it goes from night to day.' + NO, 0, dn('AUTO')),
  R('NIGHT COLOR', '', 'ON keeps the picture in colour in NIGHT.', ['ON', 'OFF'], dn('NIGHT')), RET] },
 'AUDIO': { p: 10, rows: [
  R('MODE', 'OFF', 'The sound input. Choose MIC for a microphone or LINE for a line signal.', ['OFF', 'MIC', 'LINE']), R('AUDIO LEVEL', '0 dB', 'Level of the sound.' + NO), R('MIC ATTENUATOR', 'OFF', 'Lowers the microphone level, for less noise.' + NO), R('AGC LIMIT', '', 'Limit for the gain of the sound, when MIC ATTENUATOR is in use.' + NO), R('SAMPLE BITS', '24 BITS', 'Bit depth of the sound.' + NO), RET] },
 'BACKLIGHT': { p: 11, rows: [
  R('BACKLIGHT', '', 'For a bright background. BLC: makes up for light from behind. HLM: covers very bright places. SPOT: you choose the area.', ['BLC', 'HLM', 'SPOT']), R('WDR', '', 'Shows both the subject and a very bright background. The sensor does this.' + NO), R('DWDR', '', 'The same, but done digitally.' + NO), R('DEFOG', '', 'Clearer picture in fog, rain or very strong light.' + NO), RET] },
 'IMAGE CONTROL': { p: 12, rows: [
  R('LENS SHADING', '', 'Corrects uneven brightness across the picture.' + NO), ...[['CONTRAST', '11', 'Contrast of the picture.'], ['BRIGHTNESS', '10', 'Brightness of the picture.'], ['SATURATION', '10', 'Strength of the colours.'], ['HUE', '0', 'Colour shade of the picture.'], ['EDGE ENHANCE', '5', 'Sharpness of the picture.']].map(([n, d, w]) => R(n, d, w + ' The manual does not give the range.', 0, { bar: 1 })),
  R('AUTO SATURATE', '', 'Lowers the saturation by itself when the picture is noisy.' + NO), R('IMAGE EFFECT', '', 'Different colour looks.' + NO), R('IMAGE MIRROR', '', 'Swaps left and right.' + NO), R('IMAGE FLIP', '', 'Turns the picture upside down.' + NO), R('BLACK WHITE LV', '>', 'Black level and white level.', 0, { sub: 'BLACK WHITE LV' }), R('GAMMA CORRECT', '', 'Gamma of the picture.' + NO), R('DNR', '>', 'Noise reduction, for low light.', 0, { sub: 'DNR' }), RET] },
 'BLACK WHITE LV': { p: 12, plain: 1, up: 'IMAGE CONTROL', rows: [R('BLACK LEVEL', '', 'Brightness of the dark parts.' + NO), R('WHITE LEVEL', '', 'Brightness of the bright parts.' + NO)] },
 'DNR': { p: 12, plain: 1, up: 'IMAGE CONTROL', rows: [R('DNR MODE', '', 'The manual lists this setting but does not explain it.'), R('DNR LEVEL', '', 'Strength of the noise reduction.', ['AUTO', 'LOW', 'MIDDLE', 'HIGH'])] },
 'SPECIAL': { p: 13, rows: [
  R('ZOOM MAG', '', 'Shows the zoom ratio at the top left of the picture.', ON), R('DIS', '', 'Digital image stabilization, against a shaking picture.' + NO), R('BINNING', '', 'Joins pixels of the sensor.', ON), R('DEFECT PIXEL', '>', 'Corrects broken pixels. The manual does not picture the page behind it.'), R('FREEZE', '', 'Holds the picture still.', ON), R('MOTION DETECT', '', 'Watches areas of the picture for movement.' + NO), R('PRIVACY', '>', 'Covers a part of the picture. The manual does not picture the page behind it.'), RET] },
 'SETUP': { p: 14, rows: [
  R('CAM TITLE', '', 'Shows the title of the camera.', ON), R('COMMUNICATION', '>', 'Settings for control over RS-485 with VISCA.', 0, { sub: 'COMMUNICATION' }), R('MODEL', '', 'Model number of the camera.'), R('S/W VER', '', 'Version of the software.'),
  R('OUTPUT FORMAT', '1080p30', 'Resolution and frame rate. A new camera starts at 1080p 30.', ['1080p60', '1080p59.94', '1080p50', '1080p30', '1080p29.97', '1080p25', '1080p24', '1080p23.98', '1080i60', '1080i59.94', '1080i50', '720p60', '720p59.94', '720p50']), RET] },
 'COMMUNICATION': { p: 14, plain: 1, up: 'SETUP', rows: [R('CAM ID', '', 'Number of the camera, from 0 to 254.', num(0, 254)), R('ID DISPLAY', '', 'Shows the number in the picture.' + NO), R('BAUDRATE', '', 'Speed of the control signal. Use the same speed on the controller.', ['2400', '4800', '9600', '19200', '38400', '115200']), R('SAVE', '', 'Saves the settings of this page.', 0, { act: 'On the camera the settings of this page are saved.' })] },
 'RESET': { p: 15, rows: [
  R('RESET MODE', 'USER', 'FACTORY goes back to the factory settings. USER goes back to the settings that you saved.', ['FACTORY', 'USER']), R('RESET', '>', 'Starts the reset.', 0, { reset: 1 }), R('SAVE AS USER', '', 'Saves the present settings as USER.', 0, { act: 'The present settings are saved as USER.', save: 1 }), RET] }
});
window.CVSIM = { p: { open: 5, exit: 16, reset: 15, combo: 2 }, keep: [], keepText: '', what: { 'FOCUS CONTROL': 'Focus and zoom.', BACKLIGHT: 'For a bright background and for fog.', 'AE CONTROL': 'Exposure: shutter speed, iris, gain and brightness.', SPECIAL: 'Zoom display, stabilization, freeze and more.' },
 tries: [['Open the menu', 'k:set'], ['Manual exposure', 'm:AE CONTROL:AE MODE:MANUAL'], ['Focus by hand', 'm:FOCUS CONTROL:PUSH'], ['Output format', 'm:SETUP:OUTPUT FORMAT']], boot: V => { V['SETUP/OUTPUT FORMAT'] = '1080p30'; },
 fix: (a, b) => ({ 'WB CONTROL': ['MODE', b == 'PUSH' ? 'ONE PUSH' : 'MANUAL'], 'AE CONTROL': ['AE MODE', b == 'BRIGHT LEVEL' ? 'BRIGHT' : ['SHUTTER', 'AGC', 'IRIS'].includes(b) ? 'MANUAL' : 'AUTO'], 'DAY/NIGHT': ['MODE', b == 'NIGHT COLOR' ? 'NIGHT' : 'AUTO'], 'FOCUS CONTROL': b == 'PUSH' ? ['FOCUS MODE', 'MANUAL'] : ['AF MODE', 'INTERVAL AF'] }[a]) };
}
