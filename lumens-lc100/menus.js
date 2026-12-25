/* Data of the LC100, LC100N and LC100A from the user manual 1.5: the menu on the front display (page 7) and the page numbers and values for the web page and the Director. PDF page = printed + 1. */
window.LUMURL = 'https://www.mylumens.com/Download/LC100_LC100N_LC100A-User%20Manual-English_1_5.pdf';
{
const RC = ['Full HD 60/50FPS 6Mbps', 'Full HD 30/25FPS 4Mbps', 'Full HD 30/25FPS 3Mbps', 'HD 30/25FPS 2Mbps', 'HD 30/25FPS 1.5Mbps', 'SD 30/25FPS 800Kbps', 'SD 30/25FPS 500Kbps', 'User Defined'], ST = ['Full HD 4Mbps', 'Full HD 3Mbps', 'HD 2Mbps', 'HD 1.5Mbps', 'SD 800Kbps', 'SD 500Kbps', 'User Defined'], VS = n => ['HDMI' + n, 'SDI' + n, 'USB Video', 'Source Name 6', 'Source Name 7', 'Source Name 8'];
/* [page, [row, what, options | fixed text, more]] */
window.LC100M = [
 ['Information', [['IP', 'The network address of the recorder.', '192.168.7.13', { k: 'address adres' }], ['FW', 'The software version.', 'v1.0.0.14'], ['Mode', 'Size and speed of the picture.', '1080P 30FPS'], ['SN', 'The serial number.', 'VC5A00037'], ['MAC', 'The fixed address of the network connection.', '-']]],
 ['Video Source', [['Ch 1', 'The source for channel 1.', VS(1), { k: 'input select ingang' }], ['Ch 2', 'The source for channel 2.', VS(2), { k: 'input select ingang' }]]],
 ['Audio Level', [['PGM Audio Level', 'Shows how loud the program sound is.', '-'], ['PGM Volume', 'Loudness of the program sound, 0 to 125.', [0, 125], { d: 100, k: 'volume sound geluid' }], ['PGM Mute', 'Switches the program sound off.', ['UnMute', 'Mute'], { k: 'silent dempen' }]]],
 ['Mode Settings', [['RC(Record)', 'Quality of the recording.', RC, { k: 'bitrate resolution kwaliteit' }], ['ST(Stream)', 'Quality of the stream.', ST, { k: 'bitrate resolution kwaliteit' }]]],
 ['IP Configuration', [['IP Assignment', 'DHCP gets an address from the network. With Static IP you type it.', ['DHCP', 'Static IP'], { k: 'fixed address vast' }], ['IP', 'The network address.', '192.168.100.150'], ['SM', 'The subnet mask.', '255.255.255.0'], ['GW', 'The address of the router.', '192.168.100.254'], ['DNS1', 'The first name server.', '192.168.1.211'], ['DNS2', 'The second name server.', '192.168.1.212'], ['Edit', 'Choose Edit to change the addresses and Save to keep them.', ['Edit', 'Save']]]],
 ['Storage', [['System Storage', 'Where the recorder saves.', ['SATA', 'USB'], { ro: 1 }], ['Remaining space', 'The free space and the total space.', '-', { k: 'disk full free schijf' }]]]
];
window.LUMWEB = LCWEB({ m: 100, url: LUMURL, off: 1, pg: { sys: 13, sys2: 14, net: 15, svc: 16, cfg: 17, acc: 18, ndm: 19, vsm: 20, rec: 21, enc: 22, str: 22, sc: 23, sc2: 24, mac: 24, ts: 25, sto: 27, cms: 28, sch: 29, bak: 31, dir: 33, drec: 35, daud: 36, dsc: 36, dcam: 37, ann: 10 },
 v: { desc: 'LC100_02808C', ip: '192.168.4.115', fw: 'v1.0.0.12', sn: 'VC-A50P', su: 'http://192.168.4.50:8557/h264', delay: 0, cap: '931.48 GB', free: '566.27 GB', about: [['Manufacturer', 'The maker.', 'Lumens Digital Optics Inc.'], ['Model', 'The model.', 'LC100'], ['Master Firmware Version (About)', 'Software in the recorder.', 'v1.1.0.29'], ['Serial Number', 'Serial number of the recorder.', 'VC5A02242'], ['MAC', 'Fixed address of the network connection.', 'DC:E2:AC:02:80:C2'], ['Webpage', 'Website of the maker.', 'www.MyLumens.com'], ['Support', 'Website for help.', 'service.lumens.com.tw']] } });
}
LUMWEB.push(LCMINI());
