/* Sound Devices MixPre-6 II, firmware 9.01. Pages: MixPre II Series User Guide v9.01, printed page numbers. */
MX.cfg = MX.make2({
 model: 'MixPre-6 II', six: 1, K: 4, N: 6, usb: 4, uo: 8, uoPic: 1, hps: ['LR Stereo', 'LR Mono', 'USB 1,2', 'USB 3,4'], linkT: 'Joins channels: 1 and 2, 3 and 4, or 5 and 6 as stereo or mid-side, or 1-3 and 1-4 together.', star: [['star', '*']], starCh: [4, 5],
 viewT: ' The guide pictures this view only for the MixPre-10 II; the rows are those in the guide of the first MixPre-6.', statT: 'The guide pictures the card, the USB drive and the playing time.', plugT: '',
 src: (i, m) => { const a = [...(/Mic|Line|In 2/.test(m) ? ['Aux In 1'] : []), ...(/Mic|Line|In 1/.test(m) ? ['Aux In 2'] : [])]; return i == 4 ? ['Off', ...a, 'USB 1', 'USB 3'] : i == 5 ? ['Off', ...a, 'USB 2', 'USB 4'] : ['Off', 'Mic', 'Line', ...a, 'USB 1', 'USB 2', 'USB 3', 'USB 4']; },
 links: i => ['Off', ...[['1-2', '1-2ms', '1-3', '1-4'], 0, ['3-4', '3-4ms'], 0, ['5-6', '5-6ms'], 0][i] || []],
 ch: [{ sig: -29, pk: 14, arm: 1 }, { sig: -33, pk: 12, arm: 1 }, { sig: -36, pk: 10, arm: 1 }, { sig: -29, pk: 11, arm: 1 }, { src: 'Off' }, { src: 'Off' }]
});
