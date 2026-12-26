/* State of the A20-Mini transmitters and the lights that follow from it. Used by the 3D model and by the copy of the app. Facts: A20-Mini User Guide v6.00, pages 4, 5 and 16 to 27. */
const A20APP = {
  start() {
    const t = (name, freq, bat, o) => ({ name, freq, bat, sn: '', on: 1, rec: 0, mode: 'RF Only', pw: 'Normal - 10 mW', mute: 0, leds: 1, mod: 'Standard', src: 'Li-ion', id: 0, cg: 0, pair: 1, en: 1, chg: 0, cnt: 0, o: { ps: 0, lav: 1, res: 0, xh: 0 }, ...o });
    return { v: 'tx', cur: 0, grp: 'all', dlg: '', conf: 0, all: 1, cust: 1, cname: 'Custom Group', tick: 0, base: 40302, tx: [
      t('Gerald', 535, 52, { pw: 'Low - 2 mW', cg: 1, mode: 'REC + RF' }), t('Rick', 581.8, 42, { mute: 1, chg: 1 }), t('Dolores', 540.2, 47, { mode: 'REC Only', rec: 1, chg: 1 }), t('Zora', 594.2, 68, { cg: 1, mode: 'REC + RF' })] };
  },
  /* colour of one light: bat = battery light, aud = audio light, chg = the light on the top and the bottom */
  led(S, l) {
    const t = S.tx[S.cur], bl = S.tick % 2, G = '#3ff04a', R = '#ff3b2e', B = '#3a7bff', O = '#ff9d2e';
    if (S.pairing) return l == 'chg' && bl ? B : ''; if (t.id) return l != 'aud' && bl ? B : '';
    if (!t.on) return l == 'chg' && t.chg ? O : l != 'bat' && S.tick % 4 == 0 ? B : '';
    if (!t.leds) return ''; if (l == 'bat') return t.bat > 30 ? G : t.bat > 6 ? O : R;
    if (l == 'aud') return t.mute ? B : bl ? G : '#1f7a28'; return t.rec ? R : t.chg ? O : '';
  }
};
