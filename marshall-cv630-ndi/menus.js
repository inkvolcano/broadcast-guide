/* On-screen menu of the Marshall CV630-NDI and CV630-NDIW, from the table on pages 22 to 30 of the user manual. Two printed pages share every PDF page. d = factory setting, bold and underlined in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. Made by mkcv630.py from lumens-vc-a61p. */
const CVURL = 'https://www.adorama.com/col/productManuals/MACV630NDI.pdf', CVPAGE = p => CVURL + '#page=' + Math.floor((p + 3) / 2);
{
const oo = ['On', 'Off'], up = 'Works only with Exposure Mode on ', S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), F = 'F1.6,F2,F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11,F13,F16,F18'.split(',').concat('Close'), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 3) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, PN = { pn: 'On the VC-A61PN, switch NDI|HX off first.' }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', AB = r => ({ x: `Range: ${r}. The manual does not explain the letter.` });
window.LUM = { url: CVURL, off: 9000, p: { remote: 21, menu: 22, ir: 45, led: 8, limit: 27 }, webp: 34, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 22, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.', 22),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 22),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 22, { need: ['Exposure Comp.', ['On']], ...AB('-5 to C to 5') }),
  R('Spot Light', 'Off', oo, 'Switches Spot Light on.', 22),
  R('Spot Light Position', '', 0, 'Place of the spot in the picture.', 22, { need: ['Spot Light', ['On']], x: 'Range: X 0 to 6, Y 0 to 4. The manual gives no factory setting.' }),
  R('Shutter Pri', '1/60', S6, 'Shutter speed. ' + sh50, 22, { need: ['Mode', ['Shutter Pri']] }),
  R('Iris Pri', 'F3.2', F, 'Opening of the lens. A lower number lets in more light.', 23, { need: ['Mode', ['Iris Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 45), 'Electronic amplification. More gain gives a lighter picture.', 24, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter speed, set by hand. ' + sh50, 24, { need: ['Mode', ['Manual']] }),
  R('Manual Iris', 'F3.2', F, 'Opening of the lens, set by hand.', 25, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '27 dB', dB(9, 45), 'The highest gain that the camera may use.', 25),
  R('Iris Limit', 'F3.2', 'F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11'.split(','), 'The limit of the iris.', 26),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'Wide dynamic range, for a picture with very bright and very dark parts.', 26)] },
 'White Balance': { p: 26, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp'], 'Matches the colours to the light. Auto works from 4000 to 7000 K. Indoor is 3200 K, Outdoor 5800 K and Sodium Lamp 2800 K. One Push WB and ATW work from 1700 to 10000 K.', 26),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 26, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 26, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') }),
  R('Manual Blue', 'C', 0, 'More or less blue.', 26, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') })] },
 'Picture': { p: 26, rows: [
  R('Picture Effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.', 26),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 26, AB('0 to A to 14')),
  R('2D NR', '1', ['Off', '1', '2', '3'], 'Noise reduction within one picture.', 26),
  R('3D NR', 'Typ', ['Off', 'Low', 'Typ', 'Max'], 'Noise reduction across pictures.', 27),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'The look of the picture. Custom opens the settings below.', 27),
  R('Image Mode Load', 'ENTER', 0, 'Copies the settings of the chosen Image Mode to Custom.', 27, { ...IM, x: 'Press the middle button.' }),
  R('Brightness', 'A', 0, 'Brightness of the picture.', 27, { ...IM, ...AB('0 to A to 15') }), R('Hue', 'A', 0, 'Colour shade of the picture.', 27, { ...IM, ...AB('0 to A to 15') }), R('Saturation', 'A', 0, 'Strength of the colours.', 27, { ...IM, ...AB('0 to A to 15') }),
  R('Gamma', 'A', 0, 'Brightness of the middle tones.', 27, { ...IM, ...AB('0 to A to 3') })] },
 'Pan Tilt Zoom': { p: 27, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits for turning and tilting on.', 27),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 27, { x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 27, { x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may tilt up.', 27, { x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may tilt down.', 27, { x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.', 27), R('Tilt Flip', 'Off', oo, 'Reverses up and down.', 27),
  R('Preset Speed', '160 deg/sec', [5, 25, 50, 80, 120, 160, 200, 300].map(x => x + ' deg/sec'), 'How fast the camera moves to a preset.', 28),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the speed of turning and tilting with the zoom position.', 28),
  R('D-Zoom Limit', '', num(1, 12).map(x => 'x' + x), 'The most digital zoom. The manual marks no factory setting.', 28)] },
 'D-Effect': { p: 28, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture or turns it upside down.', 28)] },
 'Auto Focus': { p: 28, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts.', 28),
  R('AF Frame', 'Auto', ['Center', 'Full Frame', 'Auto'], 'The part of the picture that the autofocus looks at.', 28),
  R('PTZ Assist', 'Off', oo, 'Focuses once after a move of the camera. Works only in manual focus.', 28),
  R('Preset AF', 'On', oo, 'Focuses after the camera has gone to a preset.', 28)] },
 'Ethernet': { p: 28, rows: [
  R('DHCP', 'Off', oo, 'On: the network gives the camera its address. Press the middle button to apply.', 28),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', 29, { x: 'Press the middle button, choose a part with up and down, and change it with left and right or the numbers. This copy does not change it.' }), R('Subnet Mask', '255.255.255.0', 0, 'Size of the network.', 29), R('Gateway', '192.168.100.1', 0, 'Address of the router.', 29)] },
 'Audio': { p: 29, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.', 29), R('Audio Enable', 'Off', oo, 'Switches the sound in the outputs on.', 29), R('Audio Volume', 'A', 0, 'Volume of the sound.', 29, AB('0 to A to 10'))] },
 'System': { p: 29, rows: [
  R('Prompt', 'Off', oo, 'Shows messages on the picture.', 29), R('IR Receive', 'On', oo, 'Off: the camera ignores the remote.', 29),
  R('Tally Lamp', 'Enable', ['Enable', 'Disable'], 'Lets the tally light work.', 29),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.', 29),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or the first preset.', 29),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller is for a joystick, Encoder for a tracking system.', 29),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 30),
  R('Control Port', 'RS-232', ['RS-232', 'RS-422'], 'The serial connection that you use.', 30), R('Protocol', 'VISCA', ['VISCA', 'Pelco D'], 'The language of the control signal.', 30), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Use the same speed on the controller.', 30),
  R('VISCA Address', '0', num(0, 7), 'Number of the camera for VISCA.', 30, { need: ['Protocol', ['VISCA']] }), R('Pelco D Address', '1', num(1, 255), 'Number of the camera for Pelco D.', 30, { need: ['Protocol', ['Pelco D']] }),
  R('Output Mode', '1080p/59.94', ['3840x2160/29.97p', '3840x2160/25p', '1080p/59.94', '1080p/50', '1080p/29.97', '1080p/25', '720p/59.94', '720p/50', '1080i/59.94', '1080i/50'], 'Resolution and frame rate of the outputs.', 30, { pn: 'SDI goes up to 1080p.' }),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 30)] },
 'Status': { p: 30, rows: [R('Status', '', 0, 'Shows the present settings of the camera.', 30, { x: 'The manual does not picture it.' })] }
} };
}
