/* On-screen menu of the VC-TR1, from the table on pages 12 and 13 of the user manual. d = factory setting, bold in the manual. No o: the manual gives only a range or does not explain the letter in it, so the value can not be changed in the copy. The table has four levels; here the settings of a mode stand under that mode. */
{
const A = r => ({ x: `Range: ${r}. The factory setting is A; the manual does not explain the letter.` }), RG = r => ({ x: `Range: ${r}.` }), R = (n, d, o, w, x) => ({ n, d, ...(o ? { o } : {}), w, ...x }), M = (...b) => ({ need: ['MODE', b] }), W = (...b) => ({ need: ['WB MODE', b] }), num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
window.LUM = { url: 'https://www.mylumens.com/Download/VC-TR1-User%20Manual-English-2023-1228.pdf', off: 1, p: { remote: 11, menu: 12, led: 6 }, pan: [-90, 90], tilt: [-30, 90], menu: {
 'ANTI-FLICKER': { p: 12, rows: [R('ANTI-FLICKER', '60HZ', ['OFF', '60HZ', '50HZ'], 'For lamps that seem to flicker. Choose the frequency of the mains.', { x: 'The manual marks both 60HZ and 50HZ as the factory setting.' })] },
 'VIDEO': { p: 12, rows: [
  R('SHARPNESS', 'A', 0, 'How hard the edges look.', A('1 to A to 15')), R('BRIGHTNESS', 'A', 0, 'Brightness of the picture.', A('1 to A to 14')), R('CONTRAST', 'A', 0, 'Difference between light and dark.', A('1 to A to 14')),
  R('GAMMA MODE', '0', num(0, 4), 'Brightness of the middle tones.'), R('2DNR LEVEL', 'A', 0, 'Noise reduction within one picture.', A('OFF, and 1 to A to 7')), R('3DNR LEVEL', 'A', 0, 'Noise reduction across pictures.', A('OFF, and 1 to A to 7')),
  R('WIDE DYNAMIC', 'OFF', ['OFF', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.')] },
 'EXPOSURE': { p: 12, rows: [
  R('MODE', '', ['FULL AUTO', 'MANUAL', 'SHUTTER PRI', 'IRIS PRI', 'BRIGHT PRI'], 'Who sets the brightness: the camera, or you. The settings below belong to one of the modes.', { x: 'The manual does not mark the factory setting.' }),
  R('EXP-COMP', 'A', 0, 'Exposure compensation: makes the picture lighter or darker.', { ...M('FULL AUTO'), ...A('-7 to A to 7') }), R('BLC', 'OFF', ['ON', 'OFF'], 'Backlight compensation, for a bright window behind the subject.', M('FULL AUTO')),
  R('GAIN', '0', num(0, 30), 'Electronic amplification. More gain gives a lighter picture.', M('MANUAL')), R('SPEED', '1/60(1/50)', 0, 'Shutter time.', { ...M('MANUAL', 'SHUTTER PRI'), ...RG('1/60 or 1/50 to 1/10000') }), R('IRIS', 'F1.6', 0, 'Opening of the lens. The iris buttons on the remote do the same.', { ...M('MANUAL', 'IRIS PRI'), ...RG('CLOSE, and F14 to F1.6') }), R('BRIGHT', 'A', 0, 'The brightness that the camera keeps to.', { ...M('BRIGHT PRI'), ...A('1 to A to 7') })] },
 'COLOR': { p: 12, rows: [
  R('WB MODE', '', ['AUTO', 'ATW', 'ONE PUSH', 'INDOOR', 'OUTDOOR', 'MANUAL', 'SODIUM LAMP', 'FLUO LAMP', 'COLOR TEMP'], 'White balance: matches the colours to the light. The settings below belong to one or more of the modes.', { p: [12, 13], x: 'The manual does not mark the factory setting.' }),
  R('ONE PUSH TRIGGER', 'PRESS OK', 0, 'Measures the white balance once.', { ...W('ONE PUSH'), x: 'Press OK, the middle button.', act: 1 }),
  R('R.GAIN/ G.GAIN/ B.GAIN', 'A', 0, 'More or less red, green or blue.', { ...W('AUTO', 'ATW'), ...A('-7 to A to 7') }), R('R.GAIN/ B.GAIN', 'A', 0, 'More or less red or blue.', { ...W('MANUAL'), p: 13, ...A('0 to A to 128') }), R('CCTLEVEL', 'A', 0, 'Colour temperature of the light.', { ...W('COLOR TEMP'), p: 13, ...A('2500K to A to 7500K') }),
  R('SATURATION/HUE', 'A', 0, 'Strength and shade of the colours. Every mode has these two.', { p: [12, 13], ...A('1 to A to 14') })] },
 'PAN TILT ZOOM': { p: 13, rows: [R('PAN/TILT SPEED', 'A', 0, 'How fast the camera turns.', A('1 to A to 8')), R('RATIO SPEED', 'ON', ['ON', 'OFF'], 'The further you zoom in, the slower the camera turns. It makes tracking smoother.', { p: [13, 18] })] },
 'SYSTEM': { p: 13, rows: [
  R('IP ASSIGNMENT', 'DHCP', ['DHCP', 'STATIC IP'], 'Part of ETHERNET. DHCP: the network gives the camera its address. STATIC IP: you type an address.'), R('IP/ MASK/ GATEWAY/ MAC', '', 0, 'Part of ETHERNET. Shows the address of the camera.', { x: 'The factory address is 192.168.100.100.', p: [13, 14] }),
  R('CAMERA TYPE', '', ['AUTO-TRACKING', 'AUTO-FRAMING'], 'What the camera does by itself. Auto-tracking follows a person. The manual does not explain auto-framing.', { x: 'The manual does not mark the factory setting.' }), R('PROTOCOL', 'VISCA', ['VISCA'], 'Control language. There is only this one. The table writes VISAC.'), R('BAUD RATE', '9600', ['9600'], 'Speed of the control signal. There is only this one.'),
  R('VIDEO FORMAT', '1080P 60', ['1080P 60', '1080P 50', '1080P 30', '1080P 25', '720P 60', '720P 50'], 'Resolution and frame rate of the outputs. It works only when all four switches of OUTPUT SWITCH on the rear are on.', { p: [13, 17] })] },
 'STATUS': { p: 13, rows: [R('STATUS', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] },
 'RESTORE DEFAULT': { p: 13, rows: [R('RESTORE DEFAULT', 'CANCEL', ['CONFIRM', 'CANCEL'], 'Sets everything back to the factory settings. Choose CONFIRM and press OK.')] }
} };
}
