/* The two pages of the recorder's web page that belong to the LC-RC01, drawn after the pictures in the user manual 1.0, printed page 8 (PDF page = printed + 1). */
window.LUMURL = 'https://www.mylumens.com/Download/LC-RC01-User%20Manual-English_1_0.pdf';
{
const { sel, sw, tbl, note } = WEBUI.r, P = (p, a) => a.map(q => ({ p, ...q })), SC = ['Scene001', 'Scene002', 'Scene003', 'Scene004', 'Scene005'];
window.LUMWEB = [{ id: 'web', tab: 'Recorder web page', title: 'CaptureVision Station - Configuration', doc: LUMURL, off: 1, note: 'The web page of the recorder. This copy has only the two pages that belong to the LC-RC01.',
 skin: { bg: '#fff', pn: '#fff', ink: '#1c2226', mut: '#55636a', gh: '#1c2226', acc: '#2fd0b8', ai: '#06231f', sd: '#23292e', si: '#e6efef', fd: '#fff', fi: '#1c2226', fb: '#8b979c', ln: '#cfd6d9', bt: '#e8eeef', bi: '#1c2226', hd: '#1a2024' }, heads: { rcp: 'System', mac: 'Scenes' }, said: {},
 pages: [
  { id: 'rcp', n: 'Remote Control Panel', p: 8, g: [{ n: 'Information', rows: P(8, [tbl('rt', 'Remote Control Panel', 'Shows if the recorder sees the wall panel. Without a connection the line is empty. The picture shows OK and Fail together.', ['Model Name', 'FW Version', 'Connected'], [['LC-RC01', 'VAG100', 'OK / Fail']], { k: 'connection check status firmware' })]) }] },
  { id: 'mac', n: 'Macro', p: 8, g: [1, 2, 3].map(i => ({ n: 'Macro ' + i, rows: P(8, [sel('s' + i, 'Scene for button ' + i, 'The picture layout that button ' + i + ' shows. On the recorder you click its picture. It can hold up to 9 scenes; the manual shows 5.', SC, [2, 1, 2][i - 1], { lab: 'Scene', k: 'layout macro' }), sw('c' + i, 'Camera Preset for button ' + i, 'Also sends the camera to a saved position.', true, { lab: 'Camera Preset' }), sel('n' + i, 'Position for button ' + i, 'Number of the saved camera position, 1 to 9.', ['1', '2', '3', '4', '5', '6', '7', '8', '9'], i - 1, { lab: 'Position', if: V => V['c' + i], no: 'Switch Camera Preset on first.', want: { ['c' + i]: 1 } })]) })) }
 ] }];
}
