/* On-screen menu of the VC-A52S, from the table on pages 22 to 30 of the user manual (English, June 2023). d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, sh = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), ir = 'F1.6,F2,F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11,F13,F16,F18'.split(','), db = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Custom'), LIM = md('Pan/Tilt Limit', 'On'), S50 = { pn: 'In the 50 and 25 modes the times are a little different: the default is then 1/50.' };
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A52S-Installation%20Manual-English_2023-0615.pdf', off: 1, p: { remote: 21, menu: 22, ir: 34, led: 7, limit: 28 }, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 22, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 22, { ...md('Exposure Comp.', 'On'), ...CC('-6 to C to 4') }),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position.', 22, md('Mode', 'Full Auto', 'Shutter Pri')),
  R('Spot Light Position', '', 0, 'The place of the spot.', 22, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 8 and Y 0 to 6.' }),
  R('Shutter Pri', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 22, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Iris Pri', 'F1.6', ir, 'Opening of the lens that you choose. The camera sets the rest.', 23, md('Mode', 'Iris Pri')),
  R('Manual Gain', '0 dB', db(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 24, md('Mode', 'Manual')),
  R('Manual Speed', '1/60', sh, 'Shutter time in Manual.', 24, { ...md('Mode', 'Manual'), ...S50 }),
  R('Manual Iris', 'F1.6', ir, 'Opening of the lens in Manual.', 25, md('Mode', 'Manual')),
  R('Gain Limit', '30 dB', db(8, 30), 'The most gain that the camera may use by itself.', 25),
  R('Iris Limit', 'F2.2', ['F1.6', 'F2.2', 'F3.2', 'F4.5', 'F6.3', 'F9', 'F13', 'F18'], 'The limit of the iris.', 26),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 26),
  R('Anti Flicker', 'Off', ['50Hz', '60Hz', 'Off'], 'Matches the camera to the mains frequency, so that lamps do not flicker in the picture.', 26)] },
 'White Balance': { p: 26, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Sodium Lamp', 'Manual', '3000K', '4300K', '5000K', '6500K', '8000K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000K to 7000K, ATW from 1700K to 10000K and WideAuto from 3000K to 7000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K. The table writes 8300K in one column and 8000K in the other.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 26, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 26, { ...md('Mode', 'Manual'), ...CC('0 to C to 60') }), R('Manual Blue', 'C', 0, 'More or less blue.', 27, { ...md('Mode', 'Manual'), ...CC('0 to C to 60') })] },
 'Picture': { p: 27, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 27, CC('1 to A to 16')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.'), R('3D NR', 'LOW', ['Off', 'LOW', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.'),
  R('Image Mode', 'Mode5', ['Mode1', 'Mode2', 'Mode3', 'Mode4', 'Mode5', 'Mode6', 'Custom'], 'The look of the picture. Custom opens the settings below.'),
  R('Image Mode Load', 'Mode1', ['Mode1', 'Mode2', 'Mode3', 'Mode4', 'Mode5', 'Mode6'], 'Copies the settings of a mode to Custom.', 27, IM),
  R('Saturation', 'A', 0, 'Strength of the colours.', 27, { ...IM, ...CC('0 to A to 25') }),
  ...[['Hue', 'Shifts all colours.', '0 to A to 14'], ['Gamma', 'Brightness of the middle tones.', '0 to A to 3'], ['Skin Tone', 'Colour of skin.', '1 to A to 5'], ['Brightness', 'Brightness of the picture.', '0 to A to 14'], ['Contrast', 'Difference between light and dark.', '0 to A to 14']].map(([n, w, r]) => R(n, 'A', 0, w, 28, { ...IM, ...CC(r) })),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3'], 'How much you see in the dark parts.', 28, IM)] },
 'Pan Tilt Zoom': { p: 28, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 28, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 28, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 28, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 28, { ...LIM, x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'), R('Pan/Tilt Speed', 'Normal', ['Normal', 'Smooth'], 'Normal or calm movement.'),
  R('Preset Speed', '160 deg/sec', ['80 deg/sec', '120 deg/sec', '160 deg/sec', '200 deg/sec', '300 deg/sec'], 'How fast the camera moves to a preset.', 29),
  R('PTZ Speed Comp', 'On', oo, 'Changes the pan and tilt speed with the zoom position.', 29), R('D-Zoom Limit', 'x1', num(1, 12).map(v => 'x' + v), 'The limit of the digital zoom.', 29)] },
 'D-Effect': { p: 29, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 29, rows: [R('AF Sensitivity', 'Middle', ['LOW', 'Middle', 'High'], 'How fast the autofocus reacts.'), R('AF Frame', 'Full Frame', ['Full Frame', 'Center'], 'The part of the picture that the autofocus looks at.')] },
 'System': { p: 29, rows: [
  R('Video Type', 'DVI-I', ['SDI', 'DVI-I'], 'The kind of video output. The manual does not explain it, and this camera has HDMI in place of DVI-I.'), R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'), R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.'),
  R('Initial Position', 'Last MEM Off', ['Last MEM Off', '1st Preset On'], 'Where the camera looks after switching on: the last position, or the first preset.'), R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller: for a joystick. Encoder: for a tracking system.'),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 30), R('Control Port', 'RS-232C', ['RS-232C', 'RS-422'], 'The kind of serial control that you use.', 30), R('Protocol', 'VISCA', ['VISCA', 'Pelco D'], 'Control language.', 30), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Set the same speed on the control panel.', 30),
  R('VISCA Address', '0', num(0, 7), 'Camera number for VISCA.', 30, md('Protocol', 'VISCA')), R('Pelco D Address', 'C', 0, 'Camera number for Pelco D.', 30, { ...md('Protocol', 'Pelco D'), ...CC('1 to C to 255') }),
  R('Output Mode', '1920x1080/60p', ['1920x1080/60p', '1920x1080/50p', '1920x1080/30p', '1920x1080/25p', '1920x1080/60i', '1920x1080/50i', '1280x720/60p', '1280x720/50p', '1280x720/30p', '1280x720/25p', '1080/59.94p', '1080/59.94i', '1080/29.97p', '720/59.94p', '720/29.97p'], 'Resolution and frame rate of the outputs.', 30),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 30)] },
 'Status': { p: 30, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
