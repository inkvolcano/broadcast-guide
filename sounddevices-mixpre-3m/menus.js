/* Sound Devices MixPre-3M. Pages are those of the MixPre-3M User Guide 2-A, June 2018, firmware 2.21 (page in the PDF = printed page). */
MX.cfg = MX.makeM({
 model: 'MixPre-3M', six: 0, K: 3, N: 3, usb: 2, rates: ['44.1 kHz', '48 kHz', '96 kHz'],
 P: { home: 15, mus: 15, main: 17, mctl: 18, mch: 19, ch: 19, chs: 20, rt: 20, mon: 21, sm: 22, rev: 23, rvc: 22, pha: 24, link: 24, aux: 24, inp: 24, bank: 25, out: 27, outm: 27, hp: 28, met0: 30, prj: 32, opn: 33, hist: 34, rend: 35, fmt: 37, sd: 37, tr: 38, rec: 46, cuep: 39, cue: 41, cuen: 41, setas: 41, punch: 42, met: 45, met2: 45, aac: 46, usb: 49, ft: 50, pre: 53, pre2: 53, sys: 54, tone: 54, pow: 12, pows: 11, weak: 16, modes: 13, ren: 34, files: 34, np: 32, star: 17, lim: 54, nam: 41, ph: 24, cus: 54, mode: 13, plug: 54, cam: 24, ms: 24, bell: 28, trg: 38, pr: 46, dly: 24 },
 chp: [['solo', 'mute', 'arm', 'gain', 'pan', 'lc']], hpb: ['LR Stereo'], lr: [-30, -20], mlr: [-18.7, -8.6], left: '20h07', dur: 310, name: 'Song1', proj: '', files: [], bank0: 1,
 src: () => ['Off', 'Mic', 'Line'], links: () => ['Off'], ch: [{}, {}, {}],
 route: [['Mic', 3], ['Line', 3], ['Aux', 2], ['USB', 2]], rx: { 3: [70, 84, 78], 2: [70, 124, 117] },
 tr: [{ sig: -31.8, pk: 7.3, audio: 1, arm: 0, src: 'Off' },
  { sig: -22.7, pk: 7.2, audio: 1, arm: 0, src: 'Off' },
  { sig: -31.8, pk: 10.9, audio: 1, arm: 0, src: 'Off' },
  { sig: -22.7, pk: 12.7, audio: 0, arm: 1, src: 'Mic 1' },
  { sig: -28.2, pk: 14.6, audio: 0, arm: 1, src: 'Mic 2' },
  { sig: -33.6, pk: 12.7, audio: 0, arm: 1, src: 'Mic 3' },
  { sig: -28.2, pk: 9.1, audio: 1, arm: 0, src: 'Off' },
  { sig: -20.9, pk: 9.1, audio: 1, arm: 0, src: 'Off' },
  { sig: -35.5, pk: 11.0, audio: 1, arm: 0, src: 'Off' },
  { sig: -17.3, pk: 7.3, audio: 1, arm: 0, src: 'Off' },
  { sig: -20.9, pk: 7.3, audio: 1, arm: 0, src: 'Off' },
  { sig: -37.3, pk: 9.1, audio: 1, arm: 0, src: 'Off' }]
});
