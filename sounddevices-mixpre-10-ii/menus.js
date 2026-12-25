/* Sound Devices MixPre-10 II, firmware 9.01. Pages: MixPre II Series User Guide v9.01, printed page numbers. */
MX.cfg = MX.make2({
 model: 'MixPre-10 II', ten: 1, ext: 1, six: 1, K: 8, N: 10, usb: 4, uo: 12, vert: 1, jamT: 'Jam GEN to BNC', hps: ['LR Stereo', 'LR Mono', 'X1X2 Stereo', 'USB 1,2', 'USB 3,4'], linkT: 'Joins channels: a pair such as 1 and 2 as stereo or mid-side, or 1-3 up to 1-8 together.', star: [['star', '*'], ['star2', '**']], starCh: [8, 9],
 statT: 'The guide pictures the card, the USB drive and the playing time.', plugT: 'A green battery is healthy, and a flashing red one is almost empty. Change batteries at about a quarter. The guide also pictures EXT in this place, but does not explain it.',
 src: (i, m) => { const a = [...(/Mic|Line|In 2/.test(m) ? ['Aux In 1'] : []), ...(/Mic|Line|In 1/.test(m) ? ['Aux In 2'] : [])]; return i == 8 ? ['Off', ...a, 'USB 1', 'USB 3'] : i == 9 ? ['Off', ...a, 'USB 2', 'USB 4'] : ['Off', 'Mic', 'Line', ...a, 'USB 1', 'USB 2', 'USB 3', 'USB 4']; },
 links: i => ['Off', ...(i % 2 ? [] : [`${i + 1}-${i + 2}`, `${i + 1}-${i + 2}ms`]), ...(i ? [] : ['1-3', '1-4', '1-5', '1-6', '1-7', '1-8'])],
 lr: [-20, -12], ch: [[-18, 6], [-22, 9], [-28, 6], [-17, 6], [-27, 11], [-32, 12], [-32, 6], [-23, 11]].map(([sig, pk]) => ({ sig, pk, arm: 1 })).concat([{ src: 'Off' }, { src: 'Off' }])
});
