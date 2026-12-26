/* Sound Devices MixPre-10M. Pages are those of the MixPre-10M User Guide of November 2019 (page in the PDF = printed page). */
MX.cfg = MX.makeM({
 model: 'MixPre-10M', six: 1, K: 8, N: 8, usb: 4, rates: ['44.1 kHz', '48 kHz', '96 kHz'],
 P: { home: 15, mus: 15, main: 17, mctl: 18, star: 19, mch: 20, ch: 20, chs: 21, rt: 21, mon: 22, hpe: 23, sm: 24, rev: 25, rvc: 25, pant: 25, smt: 24, trash: 37, pha: 26, link: 26, aux: 27, inp: 27, bank: 27, out: 29, outm: 30, hp: 30, met0: 33, prj: 35, opn: 36, hist: 38, rend: 39, fmt: 40, sd: 40, tr: 41, cuep: 43, cue: 45, cuen: 44, setas: 45, punch: 46, met: 49, met2: 49, rec: 50, aac: 50, usb: 51, ft: 52, udr: 54, pre: 56, pre2: 56, sys: 57, tone: 57, wing: 58, pow: 12, pows: 11, weak: 16, modes: 13, mode: 13, ren: 38, files: 38, np: 35, lim: 57, nam: 44, ph: 26, cus: 57, plug: 57, cam: 27, ms: 27, bell: 30, trg: 41, pr: 50, dly: 26 },
 chp: [['solo', 'mute', 'arm', 'gain', 'pan', 'lc']], hpb: ['LR Stereo'], lr: [-30, -20], mlr: [-10.7, -4], left: '119h31', dur: 310, name: 'Song1', proj: '', files: [], bank0: 1, star: [['star', '*'], ['star2', '**']],
 src: () => ['Off', 'Mic', 'Line'], links: () => ['Off'], ch: [{}, {}, {}, {}, {}, {}, {}, {}],
 route: [['Mic', 8], ['Line', 8], ['Aux', 2], ['USB', 4]], rx: { 8: [70, 31, 25], 4: [70, 62, 55], 2: [70, 124, 117] },
 tr: [{ sig: -11.8, pk: 7.3, audio: 1, arm: 0, src: 'Off' },
  { sig: -11.8, pk: 9.1, audio: 1, arm: 0, src: 'Off' },
  { sig: -17.3, pk: 5.5, audio: 1, arm: 0, src: 'Off' },
  { sig: -39.1, pk: 20.0, audio: 1, arm: 0, src: 'Off' },
  { sig: -22.7, pk: 14.5, audio: 1, arm: 0, src: 'Off' },
  { sig: -35.5, pk: 21.9, audio: 1, arm: 0, src: 'Off' },
  { sig: -31.8, pk: 18.2, audio: 0, arm: 0, src: 'Mic 7' },
  { sig: -37.3, pk: 14.6, audio: 0, arm: 0, src: 'Mic 8' },
  { sig: -26.4, pk: 12.8, audio: 1, arm: 0, src: 'Off' },
  { sig: -11.8, pk: 9.1, audio: 0, arm: 1, src: 'Mic 1' },
  { sig: -29.1, pk: 10.0, audio: 1, arm: 0, src: 'Off' },
  { sig: -20.9, pk: 10.9, audio: 1, arm: 0, src: 'Off' }]
});
