/* On-screen menu of the PTZOptics 30X-SDI (second generation), user manual rev. 1.5 7/19, printed pages 32 to 35.
   Row: [name on screen, value in the manual's picture, options, what it does, page]. */
const seq = (a, b, s = 1) => { const o = []; for (let i = a; i <= b; i += s) o.push(String(i)); return o; }, OO = ['On', 'Off'], TUNE = seq(-10, 10).map(v => v > 0 ? '+' + v : v);
const PTZ_MENU = {
  Exposure: { title: 'EXPOSURE', p: 32, rows: [
    ['Mode', 'Auto', ['Auto', 'Manual', 'SAE', 'AAE', 'Bright'], 'Chooses what the camera sets by itself.'],
    ['ExpCompMode', 'Off', OO, 'Exposure compensation. Works in Auto only. With this on, the setting ExpComp goes from -7 to 7.'],
    ['Backlight', 'Off', OO, 'Backlight compensation. Works in Auto only.'],
    ['Gain Limit', '3', seq(0, 15), 'Highest gain. Works in Auto, AAE and Bright.'],
    ['Anti-Flicker', '60Hz', ['Off', '50Hz', '60Hz'], 'Works in Auto and Bright.'],
    ['Meter', 'Average', ['Average', 'Center', 'Bottom', 'Top'], 'How the camera measures the light.'],
    ['DRC', '2', seq(0, 8), 'Strength of the dynamic range control, which keeps detail in bright and dark parts.', 33]],
    by: 0, pictured: ['Auto'], modes: {
      Manual: 'Iris (F1.8 to F11.0, or Close) and Shutt (1/30 to 1/10000)',
      SAE: 'Shutt (1/30 to 1/10000)',
      AAE: 'Iris (F1.8 to F11.0, or Close) and Gain Limit (0 to 15)',
      Bright: 'Bright (0 to 17), Gain Limit (0 to 15) and Anti-Flicker' } },
  Color: { title: 'COLOR', p: 33, rows: [
    ['WB Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push', 'Manual', 'VAR'], 'How the camera sets the white balance.'],
    ['RG Tuning', '0', TUNE, 'Fine adjustment of red. Works only with AWB Sens on Low.'],
    ['BG Tuning', '0', TUNE, 'Fine adjustment of blue. Works only with AWB Sens on Low.'],
    ['Saturation', '100%', seq(60, 200, 10).map(v => v + '%'), 'Strength of the colours, from 60% to 200%. This copy uses steps of 10%; the manual does not give the step.'],
    ['Hue', '7', seq(0, 14), 'Hue of the picture.'],
    ['AWB Sens', 'Low', ['Low', 'Normal', 'High'], 'Sensitivity of the automatic white balance.']],
    by: 0, pictured: ['Auto'], modes: {
      Manual: 'RG and BG, the red and blue gain (each 0 to 255)',
      VAR: 'colortemp (2500K to 8000K)' } },
  Image: { title: 'IMAGE', p: 33, rows: [
    ['Luminance', '7', seq(0, 14), 'Brightness of the picture.'],
    ['Contrast', '10', seq(0, 14), 'Contrast of the picture.'],
    ['Sharpness', '3', ['Auto', ...seq(0, 15)], 'Sharpness of the picture.'],
    ['Flip-H', 'Off', OO, 'Mirrors the picture from left to right.'],
    ['Flip-V', 'Off', OO, 'Turns the picture upside down.'],
    ['B&W-Mode', 'Off', OO, 'Black and white picture.'],
    ['Gamma', 'Default', ['Default', '0.45', '0.5', '0.56', '0.63'], 'Gamma curve.'],
    ['Style', 'Clarity', ['Norm', 'Clarity', 'Clarity (LED)', 'Bright', 'Soft', '5S'], 'Six picture styles. The manual only gives their names.'],
    ['LDC', 'Off', OO, 'The manual gives On and Off without more explanation.']] },
  'P/T/Z': { title: 'P/T/Z', p: 34, rows: [
    ['SpeedByZoom', 'On', OO, 'The manual calls this the “depth of field scale switch”.'],
    ['AF-Zone', 'Center', ['Top', 'Center', 'Bottom'], 'The part of the picture that autofocus uses.'],
    ['AF-Sense', 'High', ['Low', 'Normal', 'High'], 'Sensitivity of the autofocus.'],
    ['L/R Set', 'STD', ['STD', 'REV'], 'Normal or reversed left and right. The remote has the same choice: [L/R SET] with [1] or [2].'],
    ['Display Info', 'On', OO, 'The manual gives On and Off without more explanation.'],
    ['Image Freeze', 'Off', OO, 'Holds the picture still. [F4] on the remote does the same.'],
    ['Digital Zoom', 'Off', ['Off', '2x', '4x', '8x', '16x'], 'Zooms in further by enlarging the picture.'],
    ['Call Preset Speed', '24', seq(1, 24), 'Speed of the move to a preset.'],
    ['Pre Zoom Speed', '5', seq(0, 7), 'A speed from 0 to 7. The manual gives no more explanation.']] },
  'Noise Reduction': { title: 'NOISE REDUCTION', p: 34, rows: [['NR2D-Level', '3', ['Off', 'Auto', ...seq(1, 5)], '2D noise reduction.'], ['NR3D-Level', '3', ['Off', ...seq(1, 8)], '3D noise reduction.']] },
  Setup: { title: 'SETUP', p: 34, rows: [
    ['Language', 'EN', ['EN', 'Chinese', 'Russian'], 'Language of the menu. The manual only pictures the English menu, so this copy stays in English.'],
    ['DVI Mode', 'HDMI', ['DVI', 'HDMI'], 'Type of signal on the HDMI connector.'],
    ['Lens', 'Type 2', ['Type 1', 'Type 2'], 'The manual gives two types without explaining them.'],
    ['auto scan shoot', 'Off', OO, 'The manual gives On and Off without more explanation.']] },
  'Communication Setup': { title: 'COMMUNICATION SETUP', p: 35, rows: [
    ['Protocol', 'VISCA', ['AUTO', 'VISCA', 'PELCO-D', 'PELCO-P'], 'Language of the serial control.'],
    ['V_Address', '1', seq(1, 7), 'VISCA address of the camera.'],
    ['V_AddrFix', 'Off', OO, 'With this on, a controller cannot change the VISCA address.'],
    ['Net Mode', 'Serial', ['Serial', 'Paral'], 'Networking of the serial port.'],
    ['Baudrate', '9600', ['2400', '4800', '9600', '38400'], 'Speed of the serial control.']],
    by: 0, pictured: ['VISCA', 'AUTO'], modes: { 'PELCO-D': 'P_D_Address (0 to 254)', 'PELCO-P': 'P_P_Address (0 to 31)' } },
  'Restore Default': { title: 'RESTORE DEFAULT', p: 35, confirm: 1, rows: [['Restore?', 'No', ['No', 'Yes'], 'Choose Yes and press [HOME]. All settings go back to their default, and so do the addresses for the remote and for VISCA.']] }
};
const PTZ_URL = 'https://www.adorama.com/col/productManuals/PT30XSDIGYG2.pdf', PTZ_OFF = 3;
