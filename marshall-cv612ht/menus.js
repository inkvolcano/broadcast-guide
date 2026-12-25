/* On-screen menu of the Marshall CV612HT-4K, from the table on pages 19 to 25 of the user manual (January 2017). d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, sh = '1/10000,1/6000,1/4000,1/3000,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/125,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), ir = 'F1.8,F2,F2.4,F2.8,F3.4,F4,F4.8,F5.6,F6.8,F8,F9.6,F11,F14,Close'.split(','), db = '0 dB,3 dB,6 dB,9 dB,12 dB,15 dB,18 dB,21 dB,24 dB,27 dB,30 dB,33 dB'.split(',');
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), LIM = md('Pan / Tilt Limit', 'On'), S50 = { pn: 'In the 50 and 25 modes some times are a little different: the default is then 1/50.' };
window.LUM = { url: 'https://www.mediatec.de/media/19/35/9e/1698134658/Marshall%20-%20CV612HT-4K%20-%20Anleitung.pdf.pdf', off: 1, p: { remote: 18, menu: 19, ir: 31, led: 6, limit: 24 }, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 19, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Brightness', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure_Comp.', 'On', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure_Comp. Level', 'C', 0, 'How much lighter or darker.', 19, { ...md('Exposure_Comp.', 'On'), ...CC('-7 to C to 7') }),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position.', 19, md('Mode', 'Shutter Pri')),
  R('Spot Light Position', '', 0, 'The place of the spot.', 19, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 15 and Y 0 to 15.' }),
  R('Shutter Pri', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 19, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Iris Pri', 'F1.8', ir, 'Opening of the lens that you choose. The camera sets the rest.', 20, md('Mode', 'Iris Pri')),
  R('Manual Gain', '0 dB', db, 'Electronic amplification. More gain gives a lighter picture.', 20, md('Mode', 'Manual')),
  R('Manual Speed', '1/60', sh, 'Shutter time in Manual.', 21, { ...md('Mode', 'Manual'), ...S50 }),
  R('Manual Iris', 'F1.8', ir, 'Opening of the lens in Manual.', 22, md('Mode', 'Manual')),
  R('Bright', 'C', 0, 'The manual lists this setting without an explanation. Brightness is also one of the choices under Mode.', 22, CC('1 to C to 28')),
  R('Gain Limit', '33 dB', db.slice(3), 'The most gain that the camera may use by itself.', 22),
  R('WDR', 'OFF', ['OFF', '1', '2', '3'], 'For a picture with very bright and very dark parts.', 22)] },
 'White Balance': { p: 23, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'Trigger White Balance', 'Auto White Balance', 'Manual', 'Outdoor Auto', 'Sodium Lamp Auto', 'Sodium Lamp', 'Sodium Lamp Outdoor Auto'], 'Matches the colours to the light.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 23, { x: 'Press the middle button.' }),
  R('R-Gain', 'C', 0, 'More or less red.', 23, { ...md('Mode', 'Manual'), ...CC('0 to C to 255') }), R('B-Gain', 'C', 0, 'More or less blue.', 23, { ...md('Mode', 'Manual'), ...CC('0 to C to 255') })] },
 'Picture': { p: 23, rows: [
  R('Picture effect', 'Off', ['Off', 'B&W'], 'A black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 23, CC('1 to A to 16')),
  R('NR', '3', ['Off', '1', '2', '3', '4', '5'], 'Noise reduction.'),
  R('Saturation', 'A', 0, 'Strength of the colours.', 23, CC('0 to A to 14')), R('Hue', 'A', 0, 'Shifts all colours.', 23, CC('0 to A to 14')),
  R('Gamma', '1', ['1', '2'], 'Brightness of the middle tones.', 24)] },
 'Pan Tilt Zoom': { p: 24, rows: [
  R('Pan / Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 24, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 24, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 24, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 24, { ...LIM, x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'The manual gives no explanation. In the sister camera CV620 it reverses left and right.'), R('Tilt Flip', 'Off', oo, 'The manual gives no explanation. In the sister camera CV620 it reverses up and down.'),
  R('Preset Speed', '150 per second', ['5 per second', '25 per second', '50 per second', '150 per second', '250 per second', '300 per second'], 'How fast the camera moves to a preset.')] },
 'D-Effect': { p: 24, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling. The table calls this part of the menu Dig. -Effect.')] },
 'Auto Focus': { p: 24, rows: [R('AF Sensitivity', 'Normal', ['Low', 'Normal'], 'How fast the autofocus reacts. Low helps in the dark, or with still objects in changing light.'), R('AF speed', 'Normal', ['Normal', '1', '2', '3', '4', '5'], 'How fast the lens focuses once the autofocus reacts. The manual advises Normal against a flickering picture.')] },
 'System': { p: 24, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'), R('Control Device', 'Encoder', ['Encoder', 'Controller'], 'The kind of device that controls the camera.'),
  R('Protocol', 'Protocol V', ['Protocol V', 'Protocol PD'], 'Control language. Protocol V is VISCA and Protocol PD is Pelco D.', 25), R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 25), R('Low Latency', 'Off', oo, 'Makes the delay of the picture shorter.', 25),
  R('Digital Zoom', 'Clear Image Zoom', ['Off', 'Clear Image Zoom', 'Digital Zoom'], 'What happens when the lens can not zoom in further. The manual does not explain the two kinds.', 25), R('Tally Mode', 'Low', ['Low', 'High', 'Off'], 'Brightness of the tally light, or off. The table prints High as Height.', 25),
  R('PD Address', 'C', 0, 'Camera number for Pelco D.', 25, { ...md('Protocol', 'Protocol PD'), ...CC('1 to C to 255') }),
  R('Output Mode', '3840x2160/29.97p', ['3840x2160/29.97p', '3840x2160/25p', '1920x1080/59.94p', '1920x1080/50p', '1920x1080/59.94i', '1920x1080/50i', '1280x720/59.94p', '1280x720/50p'], 'Resolution and frame rate of the outputs.', 25), R('Digital Output', 'YUV', ['YUV', 'RGB'], 'Colour format of the digital output.', 25),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 25)] },
 'Status': { p: 25, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
