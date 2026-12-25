/* On-screen menu of the first Marshall CV620 (CV620-BK and CV620-WH), from the table on pages 20 to 27 of the user manual (version 3). d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, sh = '1/10000,1/6000,1/4000,1/3000,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/125,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), ir = 'F1.6,F2,F2.4,F2.8,F3.4,F4,F4.8,F5.6,F6.8,F8,F9.6,F11,F14,Close'.split(','), db = '0 dB,3.4 dB,6.8 dB,10.2 dB,13.7 dB,17.1 dB,20.5 dB,23.9 dB,27.3 dB,30.7 dB,34.1 dB,37.5 dB,41 dB,44.4 dB,47.8 dB'.split(',');
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), LIM = md('Pan/Tilt Limit', 'On'), S50 = { pn: 'In the 50 and 25 modes some times are a little different: the default is then 1/50.' };
window.LUM = { url: 'https://www.fullcompass.com/common/files/83990-CV620TIManual.pdf', off: 1, p: { remote: 19, menu: 20, ir: 32, led: 6, limit: 25 }, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 20, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Bright', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'On', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure_Comp. Level', '0', num(-7, 7), 'How much lighter or darker.', 20, md('Exposure Comp.', 'On')),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position.', 20, md('Mode', 'Full Auto', 'Shutter Pri')),
  R('Spot Light Position', '', 0, 'The place of the spot.', 20, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 15 and Y 0 to 15.' }),
  R('Shutter Priority', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 20, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Iris Priority', 'F1.6', ir, 'Opening of the lens that you choose. The camera sets the rest.', 21, md('Mode', 'Iris Pri')),
  R('Manual Gain', '0 dB', db, 'Electronic amplification. More gain gives a lighter picture.', 22, md('Mode', 'Manual')),
  R('Manual Speed', '1/60', sh, 'Shutter time in Manual.', 22, { ...md('Mode', 'Manual'), ...S50 }),
  R('Manual Iris', 'F1.6', ir, 'Opening of the lens in Manual.', 23, md('Mode', 'Manual')),
  R('Bright', 'C', 0, 'The manual lists this setting without an explanation. Bright is also one of the choices under Mode.', 23, CC('1 to C to 28')),
  R('Gain Limit', '47.8 dB', db.slice(3), 'The most gain that the camera may use by itself.', 23),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'For a picture with very bright and very dark parts.', 24)] },
 'White Balance': { p: 24, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Outdoor Auto', 'Sodium Lamp Auto', 'Sodium Lamp', 'Sodium Lamp Outdoor Auto'], 'Matches the colours to the light.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 24, { x: 'Press the middle button.' }),
  R('R-Gain', 'C', 0, 'More or less red.', 24, { ...md('Mode', 'Manual'), ...CC('0 to C to 255') }), R('B-Gain', 'C', 0, 'More or less blue.', 24, { ...md('Mode', 'Manual'), ...CC('0 to C to 255') })] },
 'Picture': { p: 24, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B&W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 24, CC('1 to A to 16')),
  R('NR', '3', ['Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture (2D).'), R('3D NR', 'Low', ['Off', 'Low', 'Typ', 'Max'], 'Noise reduction across pictures.', 25),
  R('Saturation', 'A', 0, 'Strength of the colours.', 25, CC('0 to A to 14')), R('Hue', 'A', 0, 'Shifts all colours.', 25, CC('0 to A to 14')),
  R('Gamma', 'Standard', ['Off', 'Standard'], 'Brightness of the middle tones.', 25), R('Brightness', 'A', 0, 'Brightness of the picture.', 25, CC('0 to A to 31')), R('Contrast', 'A', 0, 'Difference between light and dark.', 25, CC('0 to A to 31')),
  R('Black Level', 'Off', ['Off', 'Type1', 'Type2', 'Type3'], 'How much you see in the dark parts.', 25)] },
 'Pan Tilt Zoom': { p: 25, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 25, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 25, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 25, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 25, { ...LIM, x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '150 deg/sec', ['5 deg/sec', '25 deg/sec', '50 deg/sec', '150 deg/sec', '250 deg/sec', '300 deg/sec'], 'How fast the camera moves to a preset.')] },
 'D-Effect': { p: 26, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 26, rows: [R('AF Sensitivity', 'Normal', ['Low', 'Normal'], 'How fast the autofocus reacts. Low helps in the dark, or with still objects in changing light.'), R('AF speed', 'Normal', ['Normal', '1', '2', '3', '4', '5'], 'How fast the lens focuses once the autofocus reacts. 1 to 5 are fast, but the picture may flicker more easily.')] },
 'System': { p: 26, rows: [
  R('C-Video', 'NTSC SQ', ['NTSC LB', 'NTSC CP', 'NTSC SQ', 'PAL LB', 'PAL CP', 'PAL SQ'], 'Picture mode of the output VIDEO OUT. The manual does not explain LB, CP and SQ.'), R('Video Type', 'DVI/SDI', ['DVI/SDI', 'YPbPr'], 'The kind of video output: DVI and SDI, or component (YPbPr).'), R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'), R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.'),
  R('Control Device', 'Encoder', ['Encoder', 'Controller'], 'The kind of device that controls the camera.'),
  R('Protocol', 'Protocol V', ['Protocol V', 'Protocol PD'], 'Control language. Protocol V is VISCA and Protocol PD is Pelco D.'), R('PD Address', '1', 0, 'Camera number for Pelco D.', 26, { ...md('Protocol', 'Protocol PD'), x: 'Range: 1 to 255.' }),
  R('Output Mode', '1920x1080/60p', ['1920x1080/60p', '1920x1080/50p', '1920x1080/30p', '1920x1080/25p', '1920x1080/60i', '1920x1080/50i', '1280x720/60p', '1280x720/50p', '1280x720/30p', '1280x720/25p', '1080/59.94p', '1080/59.94i', '1080/29.97p', '720/59.94p', '720/29.97p'], 'Resolution and frame rate of the outputs.', 27),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 27)] },
 'Status': { p: 27, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
