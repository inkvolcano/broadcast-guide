/* Sound Devices MixPre-6, firmware 3.00. Pages are those of the MixPre-6 User Guide of November 2018 (page in the PDF = printed page). */
MX.cfg = MX.make({
 model: 'MixPre-6', six: 1, K: 4, N: 6, usb: 4, lrmin: -30, rates: ['44.1 kHz', '48 kHz', '96 kHz', '192 kHz'],
 P: { home: 12, main: 13, ch: 15, chs: 21, star: 15, mode: 16, cus: 18, pre: 18, pre2: 19, link: 21, dly: 22, pha: 23, ms: 23, inp: 23, aux: 23, cam: 24, out: 25, outm: 25, hp: 26, bell: 26, met0: 27, fmt: 30, sd: 14, tr: 30, rec: 31, pr: 35, trg: 49, rmx: 34, cue: 33, usb: 36, ft: 37, tc: 39, tc2: 40, nam: 42, ren: 43, prj: 43, prj2: 44, tone: 16, tone2: 17, sys: 86, plug: 61, pow: 14, weak: 12, amb: 82, mus: 64, mctl: 65, hist: 65, bank: 67, mch: 68, rt: 69, mon: 69, sm: 70, rev: 71, punch: 72, cuep: 73, setas: 74, met: 76, met2: 77, aac: 77, rend: 78, np: 62, files: 42 },
 main: [['presets', 'project', 'inputs', 'outputs'], ['timecode', 'tone', 'record', 'sd'], ['star', 'system', 'power']],
 hp1: ['LR Stereo', 'LR Mono', 'USB 1,2', 'USB 3,4'], hpb: ['LR Stereo', 'USB 1,2', 'USB 3,4'],
 chp: [['solo', 'mute', 'arm', 'gain', 'pan', 'lc'], ['src', 'phan', 'ph', 'dly', 'link']],
 lr: [-30.5, -21.5], left: '5h25', dur: 241, name: 'MixPre-007', proj: '09-07-17', files: [], mus: 1, star: [['star', '*']], starCh: [4, 5], lcs: ['Off', '40 Hz', '80 Hz', '120 Hz', '160 Hz'], hpgap: 0,
 src: (i, m) => i == 4 ? ['Off', 'Aux In 1', 'USB 1'] : i == 5 ? ['Off', 'Aux In 2', 'USB 2'] : ['Off', 'Mic', 'Line', ...(/Mic|Line/.test(m) ? ['Aux In 1', 'Aux In 2'] : []), 'USB 1', 'USB 2', 'USB 3', 'USB 4'],
 links: i => ['Off', ...[['1-2', '1-2ms', '1-3', '1-4'], 0, ['3-4', '3-4ms'], 0, ['5-6'], 0][i] || []],
 ch: [{ sig: -26.5, pk: 23, arm: 1 }, { sig: -26.5, pk: 0, arm: 1 }, {}, {}, { src: 'Off' }, { src: 'Off' }],
 route: [['Mic', 4], ['Line', 4], ['Aux', 2], ['USB', 4]], rx: { 4: [70, 62, 55], 2: [70, 124, 117] },
 tr: [-30, -26.5, -35, -39, -30.5, -32.5, -36.5, -33.5, -32, -36, -38.5, -44].map((sig, i) => ({ sig, pk: [13, 15, 12, 13, 8, 11, 9, 11, 12, 14, 12, 12][i], audio: i > 3 && i < 8 ? 0 : 1, arm: i > 3 && i < 8 ? 1 : 0, src: i > 3 && i < 8 ? 'Mic ' + (i - 3) : 'Off' }))
});
