/* Camera menu of the Marshall CV506-H12, from its user manual. Values are the ones in the pictures of the manual. Format: ../marshall-cv503/menus.js and sim.js. PDF page = printed + 1. */
const CVMAN = 'https://www.fullcompass.com/common/files/36334-CV506H12UserManual.pdf', CVPAGE = p => CVMAN + '#page=' + (p + 1);
{
const num = (a, b, u = '') => { const o = []; for (let i = a; i <= b; i++) o.push(i + u); return o; }, R = (n, d, w, o, x) => ({ n, d, w, ...(o ? { o } : {}), ...x }), RET = R('RETURN', '>', 'Goes back to the main menu.', 0, { back: 1 }), ae = (...m) => ({ on: V => m.includes(V['AE CONTROL/MODE']), need: 'MODE on ' + m.join(', ').replace(/, ([^,]*)$/, ' or $1') }), NO = ' The manual shows only this value and gives no list.', NR = ' The manual does not give the range.', NP = ' The manual does not picture the page behind it.', NL = ' The manual gives no list of values.';
window.CVPOVMENU = () => ({
 'WB CONTROL': { p: 5, rows: [
  R('MODE', 'PUSH', 'How the camera finds the right colours. AUTO: automatic, from 3000 to 8000 K. ATW: follows the light all the time, from 1900 to 11000 K. PUSH: measures once. INDOOR and OUTDOOR: fixed. MANUAL: you set blue and red.', ['AUTO', 'ATW', 'PUSH', 'INDOOR', 'OUTDOOR', 'MANUAL']),
  ...['BLUE', 'RED'].map(c => R(c, '10', `More or less ${c.toLowerCase()}, from 0 to 20.`, num(0, 20), { on: V => V['WB CONTROL/MODE'] == 'MANUAL', need: 'MODE on MANUAL' })), RET] },
 'AE CONTROL': { p: 6, rows: [
  R('MODE', 'AUTO', 'Who sets the brightness. AUTO: the camera. SHUT FIX: you choose the shutter speed. AGC FIX: you choose the gain. MANUAL: you choose both. IRIS FIX is only in the text and the picture on page 6, not in the list of menus on page 2.', ['AUTO', 'SHUT FIX', 'IRIS FIX', 'AGC FIX', 'MANUAL']),
  R('SHUTTER', '', 'Shutter speed, from 1/30 to 1/10000. The manual does not list the steps.', 0, ae('SHUT FIX', 'MANUAL')),
  R('AGC', '', 'Gain (electronic amplification). The manual gives no values.', 0, ae('AGC FIX', 'MANUAL')),
  R('AGC MAX', '', 'The most gain that the camera may use, against noise. The manual names the seven choices but does not explain DMIN, DMID and DMAX.', ['OFF', 'LOW', 'MIDDLE', 'HIGH', 'DMIN', 'DMID', 'DMAX'], ae('AUTO', 'SHUT FIX')),
  R('SENS UP', '', 'A slow digital shutter that lets in more light, from x2 to x10.', ['OFF', ...num(2, 10).map(x => 'x' + x)], ae('AUTO', 'SHUT FIX', 'MANUAL')),
  R('AE BRIGHT', '', 'How bright the automatic exposure makes the picture, from 0 to 10.', num(0, 10), { bar: 1, ...ae('AUTO', 'SHUT FIX', 'AGC FIX') }),
  R('FLK CONTROL', '', 'Matches the sensor to the frequency of the mains power, against flicker from lamps.' + NL, 0, ae('AUTO', 'AGC FIX', 'MANUAL')), RET] },
 'DAY/NIGHT': { p: 7, rows: [
  R('MODE', 'DAY (COLOR)', 'DAY gives a colour picture, with the infrared filter in place. NIGHT gives a black and white picture, without the filter.', ['DAY (COLOR)', 'NIGHT']),
  R('NIGHT COLOR', '', 'ON keeps the picture in colour in NIGHT.', ['ON', 'OFF'], { on: V => V['DAY/NIGHT/MODE'] == 'NIGHT', need: 'MODE on NIGHT' }),
  R('COLOR BURST', '', 'Switches the colour burst of a CVBS signal on or off. The manual does not say which connector has CVBS.', ['ON', 'OFF'], { on: V => V['DAY/NIGHT/MODE'] == 'NIGHT', need: 'MODE on NIGHT' }), RET] },
 'AUDIO': { p: 8, rows: [
  R('MIC LINE', '', 'The sound input. MIC for a microphone, LINE for other sound sources.', ['MIC', 'LINE']), R('AUDIO LEVEL', '24', 'Level of the sound.' + NO), R('MIC ATTENUATOR', '', 'Lowers the microphone level, for less noise.' + NL), R('SAMPLE BITS', '24 BITS', 'Bit depth of the sound.' + NO), RET] },
 'IMAGE CONTROL': { p: 9, rows: [
  R('LENS SHADING', 'OFF', 'Corrects uneven brightness across the picture.' + NO), ...[['CONTRAST', '10', 'Contrast of the picture.'], ['BRIGHTNESS', '10', 'Brightness of the picture.'], ['SATURATION', '10', 'Strength of the colours.'], ['HUE', '0', 'Colour shade of the picture.'], ['EDGE ENHANCE', '5', 'Sharpness of the picture.']].map(([n, d, w]) => R(n, d, w + NR)),
  R('AUTO SATURATE', 'MIDDLE', 'Lowers the saturation by itself when the picture is noisy.' + NO), R('BLACK LEVEL', '0', 'Brightness of the dark parts.' + NR), R('GAMMA CORRECT', 'DEFAULT', 'Gamma of the picture.' + NO), R('DNR', '', 'Noise reduction, for low light.', 0, { sub: 'DNR' }), RET] },
 'DNR': { p: 9, plain: 1, up: 'IMAGE CONTROL', rows: [R('DNR MODE', '', 'The manual lists this setting but does not explain it.'), R('DNR LEVEL', '', 'Strength of the noise reduction.', ['OFF', 'LOW', 'MIDDLE', 'HIGH'])] },
 'SPECIAL': { p: 10, rows: [
  R('DZOOM', 'ON', 'Digital zoom.' + NO), R('DEFOG', 'OFF', 'Clearer picture in fog, rain or very strong light.' + NO), R('DWDR', 'OFF', 'Shows both the subject and a very bright background.' + NO), R('DIS', 'OFF', 'Digital image stabilization, against a shaking picture.' + NO), R('BACKLIGHT', 'OFF', 'For a bright background. Choose BLC or HLM. The manual does not explain the two names.', ['OFF', 'BLC', 'HLM']), R('BINNING', 'OFF', 'Joins pixels of the sensor.', ['OFF', 'ON']), R('DEFECT PIXEL', 'ON>', 'Corrects broken pixels.' + NP), R('DISP FUNCTION', '>', 'Freeze, mirror, rotation and style of the picture.' + NP), R('FLICKER DETECT', 'ON>', 'Matches the sensor to the frequency of the mains power. The picture in the manual spells it FLICKER DEFECT.' + NP), R('PRIVACY', '>', 'Covers a part of the picture.' + NP), RET] },
 'SETUP': { p: 11, rows: [
  R('CAM TITLE', 'ON', 'Shows the title of the camera.', ['OFF', 'ON']), R('COMMUNICATION', '>', 'Settings for control over RS-485 with VISCA.', 0, { sub: 'COMMUNICATION' }), R('SYSTEM INFO', '>', 'Shows information about the camera.' + NP),
  R('OUTPUT FORMAT', '1080p 59.94', 'Resolution and frame rate, up to 120 frames per second.', [...['120', '100', '60', '59.94', '50', '30', '29.97', '25', '24', '23.98'].map(f => '1080p ' + f), '1080i 60', '1080i 59.94', '1080i 50', ...['120', '100', '60', '59.94', '50'].map(f => '720p ' + f)]), RET] },
 'COMMUNICATION': { p: 11, plain: 1, up: 'SETUP', rows: [R('CAM ID', '', 'Number of the camera, from 0 to 7.', num(0, 7)), R('ID DISPLAY', '', 'Shows the number in the picture.'), R('BAUDRATE', '', 'Speed of the control signal. Use the same speed on the controller.', ['2400', '4800', '9600', '19200', '38400'])] },
 'RESET': { p: 12, rows: [
  R('RESET MODE', 'FACTORY', 'FACTORY goes back to the factory settings. USER goes back to the settings that you saved last. The manual says about frame rate, CAM ID and BAUDRATE that they do not change.', ['FACTORY', 'USER']), R('RESET', '', 'Starts the reset.', 0, { reset: 1 }), R('SAVE AS USER', '', 'Saves the present settings as USER.', 0, { act: 'The present settings are saved as USER.', save: 1 }), RET] }
});
window.CVSIM = { p: { open: 4, exit: 13, reset: 12, combo: 12 }, title: 'MENU', combo: 0, what: { SPECIAL: 'Zoom, fog, stabilization, back light and more.' },
 tries: [['Open the menu', 'k:set'], ['Manual exposure', 'm:AE CONTROL:MODE:MANUAL'], ['Black and white', 'm:DAY/NIGHT:MODE:NIGHT'], ['120 frames', 'm:SETUP:OUTPUT FORMAT:1080p 120']],
 fix: (a, b) => ({ 'WB CONTROL': ['MODE', 'MANUAL'], 'AE CONTROL': ['MODE', ['SHUTTER', 'AGC'].includes(b) ? 'MANUAL' : 'AUTO'], 'DAY/NIGHT': ['MODE', 'NIGHT'] }[a]) };
}
