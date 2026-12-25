/* Practice panel of the Model 204 and 206. Behaviour and settings: user guide pages 14 to 23, factory settings page 27. */
function STConsoleSim(M) {
  const four = M == 206, tb = four ? ['tb1', 'tb2', 'tb3'] : ['tb1'], nm = i => four ? 'Talkback ' + (i + 1) : 'Talkback', KM = ['ptm', 'ptt', 'latch', 'both', 'ptmtap'], KT = ['ptt', 'latch', 'both'], T3 = ['Push to Talk', 'Latching', 'Push to Talk/Tap to Latch'], RC = ['Off', 'Main button', ...tb.map((_, i) => nm(i) + ' button')];
  const HP = [['Ch1L', 'Ch2R', 'SidetoneLR'], ['Ch1LCh2R', 'BalanceLR', 'SidetoneLR'], ['Ch1LCh2R', 'Ch3LCh4R', 'SidetoneLR'], ['Ch1L', 'Ch2R', 'Ch3LCh4R'], ['Ch1LR', 'Ch2LR', 'Ch3LCh4R']];
  STPanel({
    fields: [['p48', 'Microphone P48 Phantom Power', ['Off', 'On']], ['gain', 'Microphone Input Gain', ['35 dB', '43 dB', '52 dB', '59 dB']], ['hp', 'Headphone Audio Sources and Routing', HP.map((m, i) => `Mode ${i + 1} - ${m.join('/')}`)], ['side', 'Headphone Sidetone', ['Off', 'Main Button', four ? 'Talkback Buttons' : 'Talkback Button', 'Main and Talkback Buttons'], 3], ['range', 'Headphone Gain Range', ['Low', 'High']], ['min', 'Headphone Minimum Level', ['-40 dB', 'Full mute']], ['mb', 'Button Operation - Main', ['Push to Mute', ...T3, ...(four ? [] : ['Push to Mute/Tap to Latch'])]], ['tbm', 'Button Operation - Talkback', T3], ['sys', 'System Operating Mode', ['On-Air', 'Production', 'Production with Dim']], ['r1', 'Remote Control Input 1', RC], ['r2', 'Remote Control Input 2', RC], ['light', 'Button Backlight Intensity', ['Low', 'High'], 1]],
    keys: [['main', 'MAIN', '', S => KM[S.mb]], ...tb.map((id, i) => [id, four ? String(i + 1) : 'TALKBACK', four ? 'TALKBACK' : ' ', S => KT[S.tbm]])],
    knobTitle: 'PHONES', knobs: [['a', 'A', .5], ['b', 'B', .5], ['c', 'C', .5]],
    leds: [['link', 'LINK ACT'], ['sys', 'SYS'], ['sync', 'SYNC'], ['comp', 'COMP'], ['p48', 'P48']],
    extra: [['loud', 'Speak loudly'], ['r1', 'Remote switch 1'], ['r2', 'Remote switch 2']],
    onSwitch(x, st, f) { if (x[0] == 'r') { const v = st.S[x]; if (v) f[st.sw[x] ? 'press' : 'release'](v == 1 ? 'main' : tb[v - 2]); } },
    note: 'The guide lists these settings but does not picture the program, so this is a plain form. How short a tap must be is not in the guide.',
    calc({ S, on, knob, sw }) {
      const talk = tb.filter(t => on[t]), cut = S.sys == 0 && talk.length > 0, main = on.main && !cut, dim = S.sys == 2 && (main || talk.length), m = HP[S.hp], side = S.hp < 3 && ((S.side & 1 && main) || (S.side & 2 && talk.length)), out = [];
      out.push(['Dante output Main', main ? 'Microphone' : cut && on.main ? 'Silent, because talkback is on' : 'Silent', main], ['MIC OUT connector', main ? 'Microphone' : 'Silent', main]); tb.forEach((t, i) => out.push(['Dante output ' + nm(i), on[t] ? 'Microphone' : 'Silent', on[t]]));
      const ears = { L: [], R: [] }, add = (w, t) => [...w].forEach(e => ears[e].push(t)), lev = (p, t) => t + (knob[p] > .01 ? '' : S.min ? ' (muted)' : ' (minimum level)');
      if (S.hp == 0) { add('L', lev('a', 'input 1')); add('R', lev('b', 'input 2')); } if (S.hp == 1) { const mute = S.min ? ' (muted)' : ' (minimum level)', l = knob.b > .99, r = knob.b < .01; add('L', l && knob.a > .01 ? 'input 1' + mute : lev('a', 'input 1')); add('R', r && knob.a > .01 ? 'input 2' + mute : lev('a', 'input 2')); } if (S.hp == 2) { add('L', lev('a', 'input 1')); add('R', lev('a', 'input 2')); add('L', lev('b', 'input 3')); add('R', lev('b', 'input 4')); } if (S.hp == 3) { add('L', lev('a', 'input 1')); add('R', lev('b', 'input 2')); add('L', lev('c', 'input 3')); add('R', lev('c', 'input 4')); } if (S.hp == 4) { add('LR', lev('a', 'input 1')); add('LR', lev('b', 'input 2')); add('L', lev('c', 'input 3')); add('R', lev('c', 'input 4')); }
      if (side && knob.c > .01) add('LR', 'your own voice'); const d = dim ? ', 18 dB lower' : ''; out.push(['Headphones left', ears.L.join(' + ') + d, 1], ['Headphones right', ears.R.join(' + ') + d, 1]);
      const btn = { main: main ? 'g' : 'r' }; tb.forEach(t => btn[t] = on[t] ? 'g' : '');
      return { btn, dim: !S.light, led: { link: 'g', sys: 'g', sync: 'g', p48: S.p48 ? 'r' : '', comp: sw.loud ? 'o' : '' }, out, say: cut ? 'On-Air mode: while you talk to the crew, the main output is silent.' : main ? 'You are live: the microphone goes to the main output.' : 'The main output is silent.' };
    }
  });
}
