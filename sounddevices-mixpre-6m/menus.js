/* Sound Devices MixPre-6M. Pages are those of the MixPre-6M User Guide 2-A, June 2018, firmware 2.21 (page in the PDF = printed page). */
MX.cfg = MX.makeM({
 model: 'MixPre-6M', six: 1, K: 4, N: 4, usb: 4, rates: ['44.1 kHz', '48 kHz', '96 kHz'],
 P: { home: 15, mus: 15, main: 17, mctl: 18, star: 19, mch: 21, ch: 21, chs: 22, rt: 22, mon: 23, sm: 24, rev: 25, rvc: 25, pha: 26, link: 26, aux: 26, inp: 26, bank: 27, out: 29, outm: 29, hp: 30, met0: 32, prj: 34, opn: 35, hist: 36, rend: 37, fmt: 39, sd: 39, tr: 40, rec: 48, cuep: 41, cue: 43, cuen: 42, setas: 43, punch: 44, met: 47, met2: 47, aac: 48, usb: 51, ft: 52, pre: 55, pre2: 55, sys: 56, tone: 56, pow: 12, pows: 11, weak: 16, modes: 13, ren: 36, files: 36, np: 34, lim: 56, nam: 42, ph: 26, cus: 56, mode: 13, plug: 56, cam: 26, ms: 26, bell: 30, trg: 40, pr: 48, dly: 26 },
 chp: [['solo', 'mute', 'arm', 'gain', 'pan', 'lc']], hpb: ['LR Stereo'], lr: [-30, -20], mlr: [-24.7, -13.3], left: '29h55', dur: 310, name: 'Song1', proj: '', files: [], bank0: 1, star: [['star', '*']],
 src: () => ['Off', 'Mic', 'Line'], links: () => ['Off'], ch: [{}, {}, {}, {}],
 route: [['Mic', 4], ['Line', 4], ['Aux', 2], ['USB', 4]], rx: { 4: [70, 62, 55], 2: [70, 124, 117] },
 tr: [{ sig: -30.0, pk: 12.7, audio: 1, arm: 0, src: 'Off' },
  { sig: -26.4, pk: 14.6, audio: 1, arm: 0, src: 'Off' },
  { sig: -33.6, pk: 12.7, audio: 1, arm: 0, src: 'Off' },
  { sig: -35.5, pk: 11.0, audio: 1, arm: 0, src: 'Off' },
  { sig: -30.0, pk: 7.3, audio: 0, arm: 1, src: 'Mic 1' },
  { sig: -31.8, pk: 10.9, audio: 0, arm: 1, src: 'Mic 2' },
  { sig: -31.8, pk: 5.4, audio: 0, arm: 1, src: 'Mic 3' },
  { sig: -33.6, pk: 9.1, audio: 0, arm: 1, src: 'Mic 4' },
  { sig: -31.8, pk: 10.9, audio: 1, arm: 0, src: 'Off' },
  { sig: -35.5, pk: 12.8, audio: 1, arm: 0, src: 'Off' },
  { sig: -37.3, pk: 10.9, audio: 1, arm: 0, src: 'Off' },
  { sig: -40.9, pk: 10.9, audio: 1, arm: 0, src: 'Off' }]
});
