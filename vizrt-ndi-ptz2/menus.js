/* On-screen menu of the NewTek NDI-PTZ1 and NDIHX-PTZ2: the same table in both manuals (PTZ1 pages 12 to 18, PTZ2 pages 14 to 20). Pages here are those of the PTZ2; the last line changes them for the PTZ1. d = factory setting, bold and underlined in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), F = 'F1.6,F2,F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11,F13,F16,F18'.split(','), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', AB = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), IPX = 'Press the middle button, choose a part with left and right, and type the new number with the number keys. This copy does not change it.';
window.LUM = { url: TWO ? 'https://www.adorama.com/col/productManuals/NE002963R001.pdf' : 'https://downloads.ndi.tv/Firmware/PTZ1/NewTek%20NDI-PTZ1%20Manual.pdf', off: 4, p: TWO ? { remote: 13, menu: 14, ir: 7, led: 2, limit: 18 } : { remote: 11, menu: 12, ir: 7, led: 2, limit: 16 }, webp: 7, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 14, rows: [
  R('Mode', 'Smooth Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board', 'Smooth Auto'], 'Who sets the brightness: the camera, or you.', 14),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 14),
  R('Exposure Comp. Level', '0', num(-6, 5), 'How much lighter or darker.', 14, { need: ['Exposure Comp.', ['On']] }),
  R('Shutter Pri', '1/60', S6, 'Shutter speed. ' + sh50, 14, { need: ['Mode', ['Shutter Pri']] }),
  R('Iris Pri', 'F1.6', F, 'Opening of the lens. A lower number lets in more light.', 15, { need: ['Mode', ['Iris Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 15, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter speed, set by hand. ' + sh50, 15, { need: ['Mode', ['Manual']] }),
  R('Manual Iris', 'F1.6', F, 'Opening of the lens, set by hand.', 16, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '20 dB', dB(8, 20), 'The highest gain that the camera may use.', 16),
  R('Iris Limit', 'F2.2', 'F1.6,F2.2,F3.2,F4.5,F6.3,F9,F13,F18'.split(','), 'The highest value of the iris that the camera may use.', 16),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'The manual only says: WDR settings. WDR usually means wide dynamic range, for a picture with very bright and very dark parts.', 17)] },
 'White Balance': { p: 17, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000 to 7000 K and WideAuto from 3000 to 7000 K. Indoor is 3200 K, Outdoor 5800 K and Sodium Lamp 2800 K. One Push WB and ATW work from 1700 to 10000 K.', 17),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 17, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 17, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') }),
  R('Manual Blue', 'C', 0, 'More or less blue.', 17, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') })] },
 'Picture': { p: 17, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.', 17),
  R('Sharpness', 'C', 0, 'How hard the edges look.', 17, AB('0 to C to 15')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.', 17),
  R('3D NR', 'Typ', ['Off', 'Low', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.', 17),
  R('Image Mode', 'Mode 2', ['Mode 1', 'Mode 2', 'Mode 3', 'Mode 4', 'Mode 5', 'Mode 6', 'Custom'], 'The look of the picture. Custom opens the settings below.', 18),
  R('Image Mode Load', 'Mode 2', ['Mode 1', 'Mode 2', 'Mode 3', 'Mode 4', 'Mode 5', 'Mode 6'], 'Copies the settings of one of the six modes to Custom.', 18, IM),
  R('Brightness', 'C', 0, 'Brightness of the picture.', 18, { ...IM, ...AB('0 to C to 25') }), R('Contrast', 'C', 0, 'Difference between light and dark.', 18, { ...IM, ...AB('0 to C to 25') }), R('Saturation', 'C', 0, 'Strength of the colours.', 18, { ...IM, ...AB('0 to C to 25') }),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3', 'Type 4', 'Type 5'], 'Level of the dark parts. The manual does not say how the types differ.', 18, IM),
  R('Gamma', 'C', 0, 'Brightness of the middle tones.', 18, { ...IM, ...AB('0 to C to 3') }), R('Skin Tone', 'C', 0, 'Skin tone setting.', 18, { ...IM, ...AB('0 to C to 5') })] },
 'Pan Tilt Zoom': { p: 18, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits for turning and tilting on.', 18),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 18, { x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 18, { x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may tilt up.', 18, { x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may tilt down.', 18, { x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.', 18), R('Tilt Flip', 'Off', oo, 'Reverses up and down.', 18),
  R('Preset Speed', '120 per second', [5, 25, 50, 120].map(x => x + ' per second'), 'How fast the camera turns to a preset.', 18),
  R('PTZ Speed Comp', 'Off', oo, 'Speed compensation for turning and tilting. The manual does not explain it further.', 18),
  R('Zoom Limit', 'X20', num(1, 20).map(x => 'X' + x), 'How far the camera may zoom in.', 19)] },
 'Dig-Effect': { p: 19, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture or turns it upside down.', 19)] },
 'Auto Focus': { p: 19, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts.', 19),
  R('AF speed', 'Normal', ['Fast', 'Normal'], 'How fast it focuses after it has reacted.', 19),
  R('AF Frame', 'Full Frame', ['Full Frame', 'Center'], 'The part of the picture that the autofocus looks at.', 19),
  R('PTZ Assist', 'Off', oo, 'For manual focus. On: the camera focuses once after it turns, tilts or zooms. Off: it does not, but the focus still follows the zoom.', 19)] },
 'Ethernet': { p: 19, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Press the middle button to apply.', 19),
  R('IP Address', '192.168.100.168', 0, 'Address of the camera when DHCP is off.', 19, { x: IPX }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', 19, { x: IPX }), R('Gateway', '0.0.0.0', 0, 'Address of the router.', 19, { x: IPX })] },
 'Audio': { p: 19, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.', 19),
  R('Audio Enable', 'On', oo, 'Switches the sound on. The manual writes “Line In” and “On” as the choices here, and marks Off as the default of the same setting under System.', 19),
  R('Audio Volume', '5', num(0, 10), 'Volume of the sound.', 20),
  R('Audio Delay', 'Off', oo, 'Delays the sound.', 20), R('Audio Delay Time', '-1 ms', 0, 'Length of the delay.', 20, { x: 'Range: -1 to -500 ms.' })] },
 'System': { p: 20, rows: [
  R('Prompt', 'Off', oo, 'Shows messages on the picture.', 20), R('IR Receive', 'On', oo, 'Off: the camera ignores the remote.', 20),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 20),
  R('Tally Lamp', 'Enable', ['Enable', 'Disable'], 'Lets the tally lights work.', 20),
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'The same setting as under Audio.', 20), R('Audio Enable', 'Off', oo, 'The same setting as under Audio. There the manual marks On as the default.', 20), R('Audio Volume', 'C', 0, 'Volume of the sound.', 20, AB('0 to C to 10')),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.', 20),
  R('Initial Position', 'Last Mem', ['Last Mem', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 1.', 20),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller: the camera speeds up gradually. Encoder: it does not.', 20),
  R('Protocol', 'Protocol V', ['Protocol V', 'Protocol PD'], 'The language of the control signal. Protocol V is VISCA, Protocol PD is Pelco D.', 20),
  R('PD Address', 'C', 0, 'Number of the camera for Pelco D.', 20, { need: ['Protocol', ['Protocol PD']], ...AB('1 to C to 255') }),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 20),
  R('FW Upgrade', 'Off', oo, 'For new firmware. The manual does not describe the steps.', 20)] },
 'Status': { p: 20, rows: [R('Status', '', 0, 'Shows the present settings of the camera.', 20, { x: 'The manual does not picture it.' })] }
} };
if (!TWO) for (const g of Object.values(LUM.menu)) { g.p -= 2; for (const r of g.rows) r.p -= 2; }
}
