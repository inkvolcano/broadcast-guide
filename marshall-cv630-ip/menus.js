/* On-screen menu of the Marshall CV630-IP and CV630-IPW, from the table on pages 21 to 27 of the user manual. Two printed pages share every PDF page. d = factory setting, bold and underlined in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. Made by mkcv630ip.py from marshall-cv630-ndi. */
const CVURL = 'https://static.bhphoto.com/lit_files/972213.pdf', CVPAGE = p => CVURL + '#page=' + Math.floor((p + 3) / 2);
{
const oo = ['On', 'Off'], up = 'Works only with Exposure Mode on ', S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), F = 'F1.6,F2,F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11,F13,F16,F18'.split(',').concat('Close'), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 3) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', AB = r => ({ x: `Range: ${r}. The manual does not explain the letter.` });
window.LUM = { url: CVURL, off: 9000, p: { remote: 20, menu: 21, ir: 41, led: 7, limit: 24 }, webp: 31, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 21, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.', 21),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 21),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 21, { need: ['Exposure Comp.', ['On']], ...AB('-5 to C to 5') }),
  R('Spot Light', 'Off', oo, 'Switches Spot Light on.', 21),
  R('Spot Light Position', '', 0, 'Place of the spot in the picture.', 21, { need: ['Spot Light', ['On']], x: 'Range: X 0 to 6, Y 0 to 4. The manual gives no factory setting.' }),
  R('Shutter Pri', '1/60', S6, 'Shutter speed. ' + sh50, 21, { need: ['Mode', ['Shutter Pri']] }),
  R('Iris Pri', 'F3.2', F, 'Opening of the lens. A lower number lets in more light.', 21, { need: ['Mode', ['Iris Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 45), 'Electronic amplification. More gain gives a lighter picture.', 22, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter speed, set by hand. ' + sh50, 22, { need: ['Mode', ['Manual']] }),
  R('Manual Iris', 'F3.2', F, 'Opening of the lens, set by hand.', 23, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '27 dB', dB(9, 45), 'The highest gain that the camera may use.', 23),
  R('Iris Limit', 'F3.2', 'F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11'.split(','), 'The limit of the iris.', 23),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'Wide dynamic range, for a picture with very bright and very dark parts.', 23)] },
 'White Balance': { p: 23, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp'], 'Matches the colours to the light. Auto works from 4000 to 7000 K. Indoor is 3200 K, Outdoor 5800 K and Sodium Lamp 2800 K. One Push WB and ATW work from 1700 to 10000 K.', 23),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 24, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 24, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') }),
  R('Manual Blue', 'C', 0, 'More or less blue.', 24, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') })] },
 'Picture': { p: 24, rows: [
  R('Picture Effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.', 24),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 24, AB('0 to A to 14')),
  R('2D NR', '1', ['Off', '1', '2', '3'], 'Noise reduction within one picture.', 24),
  R('3D NR', 'Typ', ['Off', 'Low', 'Typ', 'Max'], 'Noise reduction across pictures.', 24),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'The look of the picture. Custom opens the settings below.', 24),
  R('Image Mode Load', 'ENTER', 0, 'Copies the settings of the chosen Image Mode to Custom.', 24, { ...IM, x: 'Press the middle button.' }),
  R('Brightness', 'A', 0, 'Brightness of the picture.', 24, { ...IM, ...AB('0 to A to 15') }), R('Hue', 'A', 0, 'Colour shade of the picture.', 24, { ...IM, ...AB('0 to A to 15') }), R('Saturation', 'A', 0, 'Strength of the colours.', 24, { ...IM, ...AB('0 to A to 15') }),
  R('Gamma', 'A', 0, 'Brightness of the middle tones.', 24, { ...IM, ...AB('0 to A to 3') })] },
 'Pan Tilt Zoom': { p: 24, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits for turning and tilting on.', 24),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 24, { x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 24, { x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may tilt up.', 24, { x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may tilt down.', 25, { x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.', 25), R('Tilt Flip', 'Off', oo, 'Reverses up and down.', 25),
  R('Preset Speed', '160 deg/sec', [5, 25, 50, 80, 120, 160, 200, 300].map(x => x + ' deg/sec'), 'How fast the camera moves to a preset.', 25),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the speed of turning and tilting with the zoom position.', 25)] },
 'D-Effect': { p: 25, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture or turns it upside down.', 25)] },
 'Auto Focus': { p: 25, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts.', 25),
  R('AF Frame', 'Auto', ['Center', 'Full Frame', 'Auto'], 'The part of the picture that the autofocus looks at.', 25),
  R('PTZ Assist', 'Off', oo, 'Focuses once after a move of the camera. Works only in manual focus.', 25)] },
 'Ethernet': { p: 25, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Press the middle button to apply.', 25),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', 25, { x: 'Press the middle button, choose a part with up and down, and change it with left and right or the numbers. This copy does not change it.' }), R('Subnet Mask', '255.255.255.0', 0, 'Size of the network.', 25), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 26)] },
 'Audio': { p: 26, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.', 26), R('Audio Enable', 'Off', oo, 'Switches the sound in the outputs on.', 26), R('Audio Volume', 'A', 0, 'Volume of the sound.', 26, AB('0 to A to 10')),
  R('Encode Sample Rate', '48 KHz (AAC)', ['48 KHz (AAC)', '44.1 KHz (AAC)', '16 KHz (G.711)', '8 KHz (G.711)'], 'Compression and sample rate of the sound. The sound on SDI is 48 kHz only.', 26)] },
 'System': { p: 26, rows: [
  R('Prompt', 'Off', oo, 'Shows messages on the picture.', 26), R('IR Receive', 'On', oo, 'Off: the camera ignores the remote.', 26),
  R('Tally Lamp', 'Enable', ['Enable', 'Disable'], 'Lets the tally light work.', 26),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.', 26),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or the first preset.', 26),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller is for a joystick, Encoder for a tracking system.', 26),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 26),
  R('Control Port', 'RS-232', ['RS-232', 'RS-422'], 'The serial connection that you use.', 26), R('Protocol', 'VISCA', ['VISCA', 'Pelco D'], 'The language of the control signal.', 26), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Use the same speed on the controller.', 26),
  R('VISCA Address', '0', num(0, 7), 'Number of the camera for VISCA.', 26, { need: ['Protocol', ['VISCA']] }), R('Pelco D Address', '1', num(1, 255), 'Number of the camera for Pelco D.', 26, { need: ['Protocol', ['Pelco D']] }),
  R('Output Mode', '1080p/59.94', ['3840x2160/29.97p', '3840x2160/25p', '1080p/59.94', '1080p/50', '1080p/29.97', '1080p/25', '720p/59.94', '720p/50', '720p/29.97', '720p/25'], 'Resolution and frame rate of the outputs.', 27, { pn: 'SDI goes up to 1080p.' }),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 27)] },
 'Status': { p: 27, rows: [R('Status', '', 0, 'Shows the present settings of the camera.', 27, { x: 'The manual does not picture it.' })] }
} };
}
