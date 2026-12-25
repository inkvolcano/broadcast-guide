/* On-screen menu of the VC-A70H, from the table on pages 22 to 28 of the user manual (English, March 2020). d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, sh = '1/10000,1/6000,1/4000,1/3000,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/125,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), ir = 'F1.8,F2,F2.4,F2.8,F3.4,F4,F4.8,F5.6,F6.8,F8,F9.6,F11,F14,Close'.split(','), db = (a, b) => { const o = []; for (let i = a; i <= b; i += 3) o.push(i + ' dB'); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), LIM = md('Pan / Tilt Limit', 'On'), S50 = { pn: 'In the 50 and 25 modes the times are a little different: the default is then 1/50.' }, CM = ' The manual says that it works only when the image mode is Custom, but its table has no such setting.';
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A70H-Installation%20Manual-English-2020-0302.pdf', off: 1, p: { remote: 21, menu: 22, ir: 35, led: 8, limit: 27 }, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 22, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Brightness', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure_Comp.', 'On', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure_Comp. Level', 'C', 0, 'How much lighter or darker.', 22, { ...md('Exposure_Comp.', 'On'), ...CC('-7 to C to 7') }),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position.', 22, md('Mode', 'Shutter Pri')),
  R('Spot Light Position', '', 0, 'The place of the spot.', 22, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 15 and Y 0 to 15.' }),
  R('Shutter Pri', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 22, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Iris Pri', 'F1.8', ir, 'Opening of the lens that you choose. The camera sets the rest.', 23, md('Mode', 'Iris Pri')),
  R('Manual Gain', '0 dB', db(0, 33), 'Electronic amplification. More gain gives a lighter picture.', 24, md('Mode', 'Manual')),
  R('Manual Speed', '1/60', sh, 'Shutter time in Manual.', 24, { ...md('Mode', 'Manual'), ...S50 }),
  R('Manual Iris', 'F1.8', ir, 'Opening of the lens in Manual.', 25, md('Mode', 'Manual')),
  R('Bright', 'C', 0, 'The table gives only the range.', 25, CC('1 to C to 28')),
  R('Gain Limit', '33 dB', db(9, 33), 'The most gain that the camera may use by itself.', 25),
  R('WDR', 'OFF', ['OFF', '1', '2', '3'], 'For a picture with very bright and very dark parts.', 25)] },
 'White Balance': { p: 26, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'Trigger White Balance', 'Auto White Balance', 'Manual', 'Outdoor Auto', 'Sodium Lamp Auto', 'Sodium Lamp', 'Sodium Lamp Outdoor Auto'], 'Matches the colours to the light.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 26, { x: 'Press the middle button.' }),
  R('R-Gain', 'C', 0, 'More or less red.', 26, { ...md('Mode', 'Manual'), ...CC('0 to C to 255') }), R('B-Gain', 'C', 0, 'More or less blue.', 26, { ...md('Mode', 'Manual'), ...CC('0 to C to 255') })] },
 'Picture': { p: 26, rows: [
  R('Picture effect', 'Off', ['Off', 'B&W'], 'A black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 26, CC('1 to A to 16')),
  R('NR', '3', ['Off', '1', '2', '3', '4', '5'], 'Noise reduction.'),
  R('Saturation', 'A', 0, 'Strength of the colours.' + CM, 26, CC('0 to A to 14')), R('Hue', 'A', 0, 'Shifts all colours.' + CM, 26, CC('0 to A to 14')),
  R('Gamma', '1', ['1', '2'], 'Brightness of the middle tones.' + CM, 27)] },
 'Pan Tilt Zoom': { p: 27, rows: [
  R('Pan / Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 27, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 27, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 27, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 27, { ...LIM, x: 'Range: -30 to 0.' }),
  R('Pan/Tilt Speed', 'Normal', ['Normal', 'Smooth'], 'Normal or calm movement.'),
  R('Preset Speed', '150 per second', ['150 per second', '250 per second', '300 per second'], 'How fast the camera moves to a preset.')] },
 'Dig.-Effect': { p: 27, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 27, rows: [R('AF Sensitivity', 'Normal', ['Low', 'Normal'], 'How fast the autofocus starts to react.'), R('AF speed', 'Normal', ['Normal', '1', '2', '3', '4', '5'], 'How fast the lens focuses once the autofocus has started. The table lists these values; the steps on page 32 speak of Fast and Normal.')] },
 'System': { p: 27, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'), R('Control Device', 'Encoder', ['Encoder', 'Controller'], 'The kind of device that controls the camera.'), R('Protocol', 'Protocol V', ['Protocol V', 'Protocol PD'], 'Control language. V is VISCA and PD is PELCO D.'),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 28), R('Low Latency', 'Off', oo, 'Makes the delay of the picture smaller.', 28), R('Digital Zoom', 'Clear Image Zoom', ['Off', 'Clear Image Zoom', 'Digital Zoom'], 'What the camera does after the end of the optical zoom.', 28),
  R('Tally Mode', 'Low', ['Low', 'Height', 'Off'], 'Brightness of the tally light on the front. The table writes Height; the steps on page 29 call it High.', 28), R('PD Address', 'C', 0, 'Camera number for PELCO D.', 28, { ...md('Protocol', 'Protocol PD'), ...CC('1 to C to 255') }),
  R('Output Mode', '3840x2160/29.97p', ['3840x2160/29.97p', '3840x2160/25p', '1920x1080/59.94p', '1920x1080/50p', '1920x1080/59.94i', '1920x1080/50i', '1280x720/59.94p', '1280x720/50p'], 'Resolution and frame rate of the outputs.', 28), R('Digital Output', 'YUV', ['YUV', 'RGB'], 'The kind of colour signal.', 28),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 28)] },
 'Status': { p: 28, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
