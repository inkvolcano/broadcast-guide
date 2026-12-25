/* Sound Devices MixPre-3, first version. Pages are those of the MixPre-3 User Guide (page in the PDF = printed page). */
MX.cfg = MX.make({
 model: 'MixPre-3', six: 0, K: 3, N: 3, usb: 2, lrmin: -60, rates: ['44.1 kHz', '48 kHz', '96 kHz'], maxName: 9,
 P: { home: 11, main: 12, ch: 14, chs: 14, mode: 15, cus: 17, pre: 17, pre2: 18, link: 20, ms: 20, inp: 20, aux: 20, cam: 21, out: 22, outm: 22, hp: 22, bell: 23, met0: 24, fmt: 27, sd: 13, tr: 27, rec: 28, pr: 31, trg: 28, cue: 29, usb: 32, ft: 33, tc: 35, tc2: 36, nam: 38, ren: 39, prj: 39, prj2: 40, tone: 15, tone2: 16, sys: 76, plug: 57, pow: 13, weak: 11, mus: 60, mctl: 61, hist: 61, bank: 62, mch: 64, rt: 65, mon: 65, sm: 66, rev: 67, punch: 68, cuep: 69, setas: 70, met: 72, met2: 73, aac: 73, rend: 74, np: 58, files: 38 },
 main: [['presets', 'project', 'inputs', 'outputs'], ['tone', 'record', 'sd', 'date'], ['system', 'power']],
 hp1: ['LR Stereo', 'LR Mono', 'USB 1,2', 'Preset 1'], hpb: ['LR Stereo', 'USB 1,2'],
 chp: [['solo', 'mute', 'arm', 'gain', 'pan', 'lc']], chx: ['src', 'phan', 'link'], chn: 2,
 lr: [-35.5, -22], mlr: [-12, -9], left: '5h29', dur: 241, name: 'MixPre-007', proj: '09-07-17', files: [], mus: 1, lcs: ['Off', '40 Hz', '80 Hz', '120 Hz', '160 Hz'], hpgap: 1, bigrows: 1,
 src: (i, m) => ['Off', 'Mic', 'Line', ...(/Mic|Line/.test(m) ? ['Aux In 1', 'Aux In 2'] : []), 'USB 1', 'USB 2'], links: i => i < 2 ? ['Off', '1-2', '1-2ms'] : ['Off'],
 ch: [{ sig: -35.5, pk: 10.5, arm: 1, phan: 1 }, {}, { src: 'Off' }],
 route: [['Mic', 3], ['Line', 3], ['Aux', 2], ['USB', 2]], rx: { 3: [70, 84, 78], 2: [70, 124, 117] },
 tr: [[-16.4, 2], [-37, 13.5], [-16.4, 4], [-40, 18], [-22, 11], [-34.5, 15.5], [-8.2, 7], [-12, 8], [-25, 6], [-12, 6], [-28, 9], [-20.5, 10]].map(([sig, pk], i) => ({ sig, pk, audio: i == 9 ? 0 : 1, arm: i == 9 ? 1 : 0, src: i == 9 ? 'Mic 1' : 'Off' }))
});
