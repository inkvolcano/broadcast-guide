/* On-screen menu of the Datavideo PTC-120, from the table on pages 17 to 21 of the manual. d = factory setting, bold in the manual. No o: the manual does not explain the letter in the range, so the value cannot be changed in the copy. */
{
const oo = ['On', 'Off'], S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', A = r => ({ x: `Range: ${r}. The manual does not explain the letter A.` }), LIM = { need: ['PAN/TILT Limit', ['On']] }, M6 = ['Mode1', 'Mode2', 'Mode3', 'Mode4', 'Mode5', 'Mode6'];
window.LUM = { url: 'http://resource.datavideo.com/Instruction_Manuals/PTC-120_E2_A5_EN.pdf', off: 0, p: { remote: 14, menu: 16, ir: 30, led: 12, limit: 21 }, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 17, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you. White Board is for a white board in the background.', 17),
  R('Exposure_Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 17),
  R('Exposure_Comp. Level', '0', num(-6, 4), 'How much lighter or darker.', 17, { need: ['Exposure_Comp.', ['On']] }),
  R('Spot Light', 'Off', oo, 'Works only in the modes Full Auto and Shutter Pri. The manual does not say what it does.', 17, { need: ['Mode', ['Full Auto', 'Shutter Pri']] }),
  R('Spot Light Position', '', 0, 'Place of the spot in the picture.', 17, { need: ['Spot Light', ['On']], x: 'Range: X 0 to 8, Y 0 to 6.' }),
  R('Shutter Pri', '1/60', S6, 'Shutter time that you choose. The camera sets the rest. ' + sh50, 18, { need: ['Mode', ['Shutter Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 18, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter time in Manual. A fast shutter gives a darker picture. ' + sh50, 19, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '30 dB', dB(8, 30), 'The most gain that the camera may use by itself.', 19),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 19)] },
 'White Balance': { p: 19, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8300K', 'Wide Auto'], 'Matches the colours to the light.', 19),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 19, { x: 'Press the middle button.' })] },
 'Picture': { p: 19, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.', 19),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 19, A('1 to A to 16')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.', 20),
  R('3D NR', 'Low', ['Off', 'Low', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.', 20),
  R('Image Mode', 'Mode5', [...M6, 'Custom'], 'The look of the picture. Mode1 to Mode6 are fixed. Custom opens the settings below.', 20),
  R('Image Mode Load', 'Mode1', M6, 'Copies the settings of the chosen mode to Custom.', 20, IM),
  R('Saturation', 'A', 0, 'Strength of the colours.', 20, { ...IM, ...A('0 to A to 25') }), R('Hue', 'A', 0, 'Shifts all colours.', 20, { ...IM, ...A('0 to A to 14') }), R('Gamma', 'A', 0, 'Brightness of the middle tones.', 20, { ...IM, ...A('0 to A to 3') }), R('Skin Tone', 'A', 0, 'Colour of skin.', 20, { ...IM, ...A('1 to A to 5') }),
  ...['Brightness', 'Contrast'].map(n => R(n, 'A', 0, n + ' of the picture.', 20, { ...IM, ...A('0 to A to 14') })),
  R('Black Level', 'Off', ['Off', 'Type1', 'Type2', 'Type3'], 'Detail in the dark parts.', 20, IM)] },
 'Pan Tilt Zoom': { p: 21, rows: [
  R('PAN/TILT Limit', 'Off', oo, 'Switches your own limits on.', 21),
  R('PAN Right Limit', '170', 0, 'How far the camera may turn to the right.', 21, { ...LIM, x: 'Range: 0 to 170.' }), R('PAN Left Limit', '-170', 0, 'How far the camera may turn to the left.', 21, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 21, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 21, { ...LIM, x: 'Range: -30 to 0.' }),
  R('D-Zoom Limit', 'x1', num(1, 12).map(v => 'x' + v), 'The most digital zoom. x1 means none.', 21),
  R('Preset Speed', '150 deg/sec', ['150 deg/sec', '250 deg/sec', '350 deg/sec'], 'How fast the camera moves to a preset.', 21)] },
 'D-Effect': { p: 21, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.', 21)] },
 'Auto Focus': { p: 21, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts. High or Middle for fast subjects, Low in the dark or when the light changes.', 22),
  R('AF Speed', 'Normal', ['Fast', 'Normal'], 'How fast the lens then focuses. With Fast the picture is more likely to flicker.', 22),
  R('AF Frame', 'Full Frame', ['Full Frame', 'Center'], 'The part of the picture that the autofocus looks at.', 21)] },
 'System': { p: 21, rows: [
  R('Composite Video (CVBS)', 'NTSC SQ', ['NTSC LB', 'NTSC CP', 'NTSC SQ', 'PAL LB', 'PAL CP', 'PAL SQ'], 'NTSC or PAL for the output VIDEO OUT, and how the picture fits. The manual does not explain the letters LB, CP and SQ.', 21),
  R('Video Type', 'YPbPr/DVI', ['SDI', 'YPbPr/DVI'], 'Kind of video output.', 21),
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.', 21),
  R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.', 21),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu.', 21),
  R('Control Device', 'Encoder', ['Encoder', 'Controller'], 'The kind of device that controls the camera.', 21),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 21)] },
 'Status': { p: 21, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.', 21)] }
} };
}
