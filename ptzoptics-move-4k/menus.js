/* On-screen menu of the PTZOptics Move 4K, user manual v1_1 rev. 12-22, pages 25 to 28.
   Row: [name on screen, value in the manual's picture, options, what it does, page]. A value of null has no value beside it. */
const seq = (a, b, s = 1) => { const o = []; for (let i = a; i <= b; i += s) o.push(String(i)); return o; }, OO = ['On', 'Off'];
const PTZ_MENU = {
  Exposure: { p: 25, rows: [
    ['Mode', 'Full Auto', ['Full Auto', 'Manual', 'SAE', 'AAE', 'Bright'], 'Chooses what the camera sets by itself.'],
    ['Exp-CompMode', 'Off', OO, 'Switches exposure compensation on. Works in Full Auto only.'],
    ['Backlight', 'Off', OO, 'Backlight compensation. Works in Full Auto only.'],
    ['Gain Limit', '10', seq(0, 15), 'Limit for the gain. Works in Full Auto, AAE and Bright.'],
    ['Anti-Flicker', '60Hz', ['Off', '50Hz', '60Hz'], 'Works in Full Auto, AAE and Bright.'],
    ['Meter', 'Average', ['Average', 'Center', 'Smart', 'Top'], 'How the camera measures the light. Works in every mode except Manual.'],
    ['DRC', '1', seq(0, 7), 'A setting from 0 to 7. The manual does not explain it.']],
    by: 0, pictured: ['Full Auto'], modes: {
      Manual: 'Iris (F1.8 to F11.0, or Close), Shutter (1/30 to 1/190), Gain (0 to 7) and DRC (0 to 7)',
      SAE: 'Shutter (1/30 to 1/190), Meter and DRC (0 to 7)',
      AAE: 'Iris (F1.8 to F11.0, or Close), Bright (0 to 17), Gain Limit, Anti-Flicker, Meter and DRC (0 to 7)',
      Bright: 'Bright (0 to 17), Gain Limit, Anti-Flicker, Meter and DRC (0 to 7)' } },
  Color: { p: 26, rows: [
    ['WB Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push', 'Manual', 'VAR'], 'How the camera sets the white balance.'],
    ['RG Tuning', '0', seq(-10, 10).map(v => v > 0 ? '+' + v : v), 'Works in Auto, One Push and VAR.'],
    ['BG Tuning', '0', seq(-10, 10).map(v => v > 0 ? '+' + v : v), 'Works in Auto, One Push and VAR.'],
    ['Saturation', '100%', null, 'Strength of the colours. The picture in the manual shows 100%, but its text gives 0 to 14. So the value stays as pictured here.'],
    ['Hue', '7', seq(0, 14), 'Hue of the picture.']],
    by: 0, pictured: ['Auto'], modes: {
      Indoor: 'Saturation and Hue', Outdoor: 'Saturation and Hue',
      'One Push': 'RG Tuning, BG Tuning, Saturation and Hue. Press [#], [*] and [7] on the remote to measure the white',
      Manual: 'R. Gain (0 to 255), B. Gain (0 to 255), Saturation and Hue',
      VAR: 'Color Temp (2500K to 8000K), RG Tuning, BG Tuning, Saturation and Hue' } },
  Image: { p: 26, rows: [
    ['Luminance', '7', seq(0, 14), 'Brightness of the picture.'],
    ['Contrast', '7', seq(0, 14), 'Contrast of the picture.'],
    ['Sharpness', '6', ['Auto', ...seq(0, 11)], 'Sharpness of the picture.'],
    ['Flip-H', 'Off', OO, 'Mirrors the picture from left to right.'],
    ['Flip-V', 'Off', OO, 'Turns the picture upside down.'],
    ['B&W-Mode', 'Off', OO, 'Black and white picture.'],
    ['Style', 'Default', ['Default', 'Norm', 'Bright', 'PC'], 'Four picture styles. The manual only gives their names.']] },
  'P/T/Z': { title: 'Focus', p: 27, rows: [
    ['SpeedByZoom', 'On, Off', OO, 'The manual gives On and Off without more explanation, and its picture shows both at once.'],
    ['AF-Zone', 'Front', ['Front', 'Top', 'Center', 'Bottom'], 'The part of the picture that autofocus uses.'],
    ['AF Sense', 'High', ['High', 'Normal', 'Low'], 'Sensitivity of the autofocus.'],
    ['L/R Set', 'Std', ['Std', 'Rev'], 'Normal or reversed left and right. The remote has the same choice: [L/R SET] with [1] or [2].'],
    ['Display Info', 'On', OO, 'With this on, the camera shows its remote control address when it starts.', 55],
    ['Image Freeze', 'Off', OO, 'Holds the picture still. [F4] on the remote does the same.'],
    ['Digital Zoom', 'Off', OO, 'Zooms in further by enlarging the picture.'],
    ['Call Preset Speed', 'Off', ['Off', ...seq(1, 24)], 'Speed of the move to a preset. The picture shows Off, the text gives 1 to 24.'],
    ['Pre Zoom Speed', '5', seq(0, 7), 'A speed from 0 to 7. The manual gives no more explanation.']] },
  'Noise Reduction': { p: 27, rows: [['NR3D', '6', ['Close', ...seq(1, 8)], '3D noise reduction.']] },
  Setup: { p: 27, rows: [
    ['Language', 'English', ['English', 'Chinese', 'Russian', 'French', 'Spanish', 'Italian', 'German'], 'Language of the menu. The manual only pictures the English menu, so this copy stays in English.'],
    ['Auto Scan Shoot', 'Off', OO, 'Calls the presets one after the other.'],
    ['Auto Focus L', 'Off', OO, 'Locks the focus where it is now.'],
    ['OSD TimeOut', 'Off', ['Off', '2.5min'], 'Closes the menu by itself.'],
    ['Motion Sync', null, null, 'Makes pan, tilt and zoom arrive at a preset together.', 27, 'Motion Sync (Off or On) and Max Speed (185 to 230, in steps of 5)'],
    ['Focus Limit', null, null, 'Limits the distance in which the camera can focus.', 27, 'Focus Limit (Off or On), Furthest Pos and Nearest Pos (INF, or 1 to 20 metres)'],
    ['Video Mode', null, null, 'Settings for the video outputs.', 28, 'SDI-3G Mode (Level-A or Level-B), Video Output (HDMI or SDI) and DVI Mode (HDMI or DVI)'],
    ['Other', null, null, 'Four more switches.', 28, 'Auto Inversion (Off or On), Tally Mode (Off or On), USB Audio (Off or On) and USB2.0 Function (UVC or Host)']] },
  'Communication Setup': { p: 28, rows: [
    ['Protocol', 'VISCA', ['VISCA', 'PELCO-D', 'PELCO-P', 'Auto'], 'Language of the serial control.'],
    ['V_Address', '1', seq(1, 7), 'VISCA address of the camera. The Pelco addresses, P_D_Address (0 to 254) and P_P_Address (0 to 31), are in the text but not in the picture.'],
    ['V-AddrFix', 'Off', OO, 'With this on, the VISCA address does not change.'],
    ['Net Mode', 'Serial', ['Serial', 'Paral'], 'Control type.'],
    ['Baudrate', '9600', ['2400', '4800', '9600', '38400'], 'Speed of the serial control.']] },
  'Restore Defaults': { title: 'Restore Default', p: 28, confirm: 1, rows: [] }
};
const PTZ_URL = 'https://www.fullcompass.com/common/files/84194-PT12X4KG3UserGuide.pdf';
