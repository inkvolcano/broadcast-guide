/* Sound Devices MixPre-3 II, firmware 9.01. Pages: MixPre II Series User Guide v9.01, printed page numbers. */
MX.cfg = MX.make2({
 model: 'MixPre-3 II', six: 0, plus: 1, K: 3, N: 3, usb: 2, uo: 6, hps: ['LR Stereo', 'LR Mono', 'USB 1,2'], linkT: 'Joins channels 1 and 2 as stereo or mid-side.', star: 0, starCh: [0, 1],
 viewT: ' The guide pictures this view only for the MixPre-10 II; the rows are those in the guide of the first MixPre-3.', statT: 'The guide pictures the card, the USB drive and the playing time.', plugT: '', bigrows: 1,
 src: (i, m) => ['Off', 'Mic', 'Line', ...(/Mic|Line|In 2/.test(m) ? ['Aux In 1'] : []), ...(/Mic|Line|In 1/.test(m) ? ['Aux In 2'] : []), 'USB 1', 'USB 2'],
 links: i => ['Off', ...(i ? [] : ['1-2', '1-2ms'])],
 ch: [{ sig: -29, pk: 14, arm: 1 }, { sig: -33, pk: 12, arm: 1 }, { sig: -36, pk: 10, arm: 1 }]
});
