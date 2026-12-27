/* Practice panel of the Model 370 (user guide pages 10 to 15). */
{
  const LR = i => i ? 'Left and Right' : null, heard = (S, knob, talk) => { const e = { L: [], R: [] }, t = n => 'input ' + n + (knob['k' + n] > .01 ? '' : ' (muted)'); e.L.push(t(1)); if (S.s4) e.R.push(t(1)); if (S.s5) e.L.push(t(2)); e.R.push(t(2)); if (talk && knob.s > .01) { e.L.push('your own voice'); e.R.push('your own voice'); } return [['Headphones left', e.L.join(' + '), 1], ['Headphones right', e.R.join(' + '), 1]]; };
  const blink = () => performance.now() % 340 < 170;
  STPanel({
    title: 'Switches on the underside', noDef: 1,
    fields: [['s1', 'SW1, microphone gain', ['Down: 40 dB', 'Up: 46 dB']], ['s2', 'SW2, talk button of channel 1', ['Down: Push to Talk', 'Up: Push to Talk/Tap to Latch']], ['s3', 'SW3, talk button of channel 2', ['Down: Push to Talk', 'Up: Push to Talk/Tap to Latch']], ['s4', 'SW4, where you hear channel 1', ['Down: Left', 'Up: Left and Right']], ['s5', 'SW5, where you hear channel 2', ['Down: Right', 'Up: Left and Right']]],
    keys: [['t1', 'TALK 1', '', S => S.s2 ? 'both' : 'ptt'], ['t2', 'TALK 2', '', S => S.s3 ? 'both' : 'ptt'], ['call', 'CALL', '', () => 'ptt']], flashKeys: [],
    knobTitle: 'Level', knobs: [['k1', 'LISTEN 1', .5], ['k2', 'LISTEN 2', .5], ['s', 'SIDETONE', .5]], leds: [['link', 'LINK ACT'], ['sys', 'SYS'], ['sync', 'SYNC'], ['comp', 'COMP']], extra: [['loud', 'Speak loudly'], ['r1', 'Call arrives on 1'], ['r2', 'Call arrives on 2'], ['clip', 'Turn the belt clip']],
    onIdentify(st) { st.on.t1 = st.on.t2 = false; }, tick: st => st.sw.r1 || st.sw.r2 || (st.on.call && (st.on.t1 || st.on.t2)),
    note: 'The practice panel starts with all switches down, as in the photo of the underside. The pattern of Identify is not described, so the buttons simply flash orange here. How short a tap must be, and how fast a call flashes, is not in the guide either.',
    calc({ S, on, knob, sw }) { const T = [1, 2].filter(n => on['t' + n]), send = on.call && T.length, btn = { call: send ? 'o' : '' }; for (const n of [1, 2]) btn['t' + n] = send && on['t' + n] ? blink() ? 'o' : 'g' : sw['r' + n] ? blink() ? 'o' : on['t' + n] ? 'g' : '' : on['t' + n] ? 'g' : ''; const c = [1, 2].filter(n => sw['r' + n]);
      return { btn, led: { link: 'g', sys: 'g', sync: 'g', comp: sw.loud ? 'r' : '' }, more: { dip: [S.s1, S.s2, S.s3, S.s4, S.s5], clip: sw.clip }, out: [...[1, 2].map(n => ['Dante output Ch' + n, on['t' + n] ? 'Microphone' + (send ? ' + call signal' : '') : 'Silent', on['t' + n]]), ...heard(S, knob, T.length)], say: send ? 'You call the others on channel ' + T.join(' and ') + '.' : on.call ? 'Nothing happens: a call needs a talk button that is on.' : c.length ? 'Someone calls you on channel ' + c.join(' and ') + '.' : T.length ? 'You talk on channel ' + T.join(' and ') + '.' : 'You only listen.' }; }
  });
}
