/* Sound Devices MixPre-10T, firmware 3.00. Pages are those of the MixPre-10T User Guide of December 2018 (page in the PDF = printed page). */
MX.cfg = MX.make({
 model: 'MixPre-10T', ten: 1, six: 1, ext: 1, vert: 1, drawn: ['power'], K: 8, N: 10, usb: 4, lrmin: -30, rates: ['44.1 kHz', '47.952 kHz', '48 kHz', '48.048 kHz', '96 kHz', '192 kHz'],
 P: { home: 13, main: 14, ch: 16, chs: 24, star: 16, mode: 19, cus: 21, pre: 22, pre2: 22, link: 24, dly: 26, pha: 26, ms: 26, inp: 27, aux: 27, cam: 28, out: 29, outm: 30, hp: 31, hpv: 30, bell: 32, met0: 41, fmt: 34, sd: 15, tr: 35, rec: 36, pr: 36, trg: 37, rmx: 39, cue: 38, usb: 43, ft: 44, tc: 47, tc2: 47, fps: 49, jam: 50, wc: 51, nam: 56, ren: 56, prj: 53, prj2: 54, rep: 57, tone: 19, tone2: 20, slate: 19, sys: 102, plug: 76, pow: 10, weak: 13, amb: 98, mus: 79, mctl: 80, hist: 80, bank: 82, mch: 83, rt: 84, mon: 84, sm: 85, rev: 86, punch: 87, cuep: 88, setas: 89, met: 91, met2: 91, aac: 92, rend: 93, np: 77, files: 54, udr: 45, cs: 66 },
 main: [['presets', 'project', 'inputs', 'outputs'], ['timecode', 'tone', 'record', 'sd'], ['usbdrive', 'star', 'system', 'power']],
 hp1: ['LR Stereo', 'LR Mono', 'X1X2 Stereo', 'USB 1,2'], hpb: ['LR Stereo', 'X1X2 Stereo', 'USB 1,2', 'USB 3,4'], hpgap: 1,
 chp: [['solo', 'mute', 'arm', 'gain', 'pan', 'lc'], ['src', 'phan', 'ph', 'dly', 'link']], jamT: 'Jam GEN to BNC',
 statT: 'The guide pictures the card, the USB drive and the playing time.', plugT: 'EXT: power on the Hirose DC input. On batteries, green is healthy and flashing red is almost empty. Change batteries at about a quarter.', info: { formatu: ['Format', 'The recorder asks if you are sure. Tap OK. The drive becomes exFAT.'] },
 lr: [-20, -12], left: '3h02', dur: 23, name: 'MixPre-032', proj: '09-07-17', files: [['MixPre-031', '23s'], ['MixPre-030', '5s'], ['MixPre-029', '7s'], ['MixPre-028', '19s']], mus: 1, star: [['star', '*'], ['star2', '**']], starCh: [8, 9], lcs: ['Off', '40 Hz', '80 Hz', '120 Hz', '160 Hz'],
 src: (i, m) => i == 8 ? ['Off', 'Aux In 1', 'USB 1'] : i == 9 ? ['Off', 'Aux In 2', 'USB 2'] : ['Off', 'Mic', 'Line', ...(/Mic|Line/.test(m) ? ['Aux In 1', 'Aux In 2'] : []), 'USB 1', 'USB 2', 'USB 3', 'USB 4'],
 links: i => ['Off', ...(i % 2 ? [] : i == 8 ? ['9-10'] : [`${i + 1}-${i + 2}`, `${i + 1}-${i + 2}ms`]), ...(i ? i == 4 ? ['5-7', '5-8'] : [] : ['1-3', '1-4', '1-5', '1-6', '1-7', '1-8'])],
 ch: [[-18, 6], [-22, 9], [-28, 6], [-17, 6], [-27, 11], [-32, 12], [-32, 6], [-23, 11]].map(([sig, pk]) => ({ sig, pk, arm: 1 })).concat([{ src: 'Off' }, { src: 'Off' }]),
 route: [['Mic', 8], ['Line', 8], ['Aux', 2], ['USB', 4]], rx: { 8: [70, 31, 25], 4: [70, 62, 55], 2: [70, 124, 117] },
 tr: [-23, -31, -22, -36, -26, -33, -20, -21, -28, -20, -30, -22].map((sig, i) => ({ sig, pk: 9, audio: i > 7 ? 0 : 1, arm: i > 7 && i < 10 ? 1 : 0, src: i > 7 ? 'Mic ' + (i - 7) : 'Off' }))
});
