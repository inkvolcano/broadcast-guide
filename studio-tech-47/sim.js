/* Practice panel of the Model 47: power on the party line, termination, levels and auto null (user guide pages 16 to 26). */
{
  const L4 = [0, 4, 6, 8], L2 = [-14, -10], NAMES = ['+6', '0', '-6', '-12', '-18'], TH = [6, 0, -6, -12, -18], now = () => performance.now(), CHT = 3000, run = { 1: [], 2: [] }, tap = { 1: 0, 2: 0 }, last = { 1: 0, 2: 0 }, sh = { t: 0 };
  const F = n => [['p' + n, `Interface ${n}, switch 1: 2-wire power source`, ['Down: External', 'Up: Internal, 30 V']], ['l' + n, `Interface ${n}, switch 2: 2-wire nominal level`, ['Down: -14 dBu', 'Up: -10 dBu']], ['f' + n, `Interface ${n}, switches 3 and 4: 4-wire nominal level`, ['Down, down: 0 dBu', 'Up, down: +4 dBu', 'Down, up: +6 dBu', 'Up, up: +8 dBu']]];
  /* channels waiting to be nulled, with the time that the first one started */
  const cur = n => { const q = run[n]; while (q.length && now() - q[0].t > CHT) { q.shift(); if (q.length) q[0].t = now(); } return q.length ? q[0].c : 0; };
  STPanel({
    title: 'Switches', noDef: 1, noId: 1,
    fields: [...F(1), ...F(2), ['term', 'Rear, switch 1: auto terminate', ['Down: On', 'Up: Off']], ['ind', 'Rear, switch 2: auto null button', ['Down: Both channels', 'Up: One channel at a time']], ['ref', 'Rear, switch 3: logic refresh', ['Down: On', 'Up: Off']], ['test', 'Rear, switch 4: factory test', ['Down: Normal', 'Up: Factory test']], ['s4', 'Your matrix or 4-wire system works at', L4.map(v => (v ? '+' : '') + v + ' dBu')], ['s2', 'Your beltpacks work at', ['-14 dBu, such as Clear-Com', '-10 dBu, such as RTS']]],
    keys: [['n1', 'INTERFACE 1', '', () => 'ptt', 'AUTO NULL'], ['n2', 'INTERFACE 2', '', () => 'ptt', 'AUTO NULL']], flashKeys: [], knobTitle: '', knobs: [], leds: [['pw', 'POWER'], ...[1, 2].flatMap(n => [['p' + n + '2', n + ': PIN 2'], ['p' + n + '3', n + ': PIN 3'], ['c' + n + '1', n + ': CH 1'], ['c' + n + '2', n + ': CH 2']])],
    extra: [['talk4', 'Talk from the matrix'], ['talk2', 'Talk on a beltpack'], ['ext', 'Connect an external power supply'], ['short', 'Short circuit on pin 2, interface 1']], onSwitch(x) { if (x == 'short') sh.t = now(); },
    tick: st => run[1].length || run[2].length || tap[1] || tap[2] || st.sw.short,
    note: 'The practice panel starts with all switches down. That is a choice for practice, because the guide does not name a factory setting. Nulling takes three seconds a channel here; the real unit takes less than ten. "Your matrix" and "your beltpacks" stand for the equipment around the unit, so you can see what a wrong level does on the meters.',
    calc({ S, on, sw }) {
      const led = { pw: 'r' }, dip = { adv: [S.term, S.ind, S.ref, S.test] }, out = [], bl = now() % 340 < 170, say = [];
      for (const n of [1, 2]) { if (on['n' + n] && !last[n]) { if (!S.ind) { if (!run[n].length) run[n] = [{ c: 1, t: now() }, { c: 2, t: now() }]; } else if (tap[n] && now() - tap[n] < 1000) { tap[n] = 0; run[n].push({ c: 2, t: now() }); } else tap[n] = now(); } last[n] = on['n' + n]; if (tap[n] && now() - tap[n] >= 1000) { tap[n] = 0; run[n].push({ c: 1, t: now() }); }
        dip[n] = [S['p' + n], S['l' + n], S['f' + n] & 1, S['f' + n] >> 1]; const int = S['p' + n], ph = sw.short && n == 1 && int ? (now() - sh.t) % 9000 : -1, dead = ph >= 4000, a = cur(n), dc = int || sw.ext, pin = [dc && !dead, dc];
        led['p' + n + '2'] = dead ? bl ? 'g' : '' : pin[0] ? 'g' : ''; led['p' + n + '3'] = pin[1] ? 'g' : ''; for (const c of [1, 2]) led[`c${n}${c}`] = a == c && bl ? 'y' : '';
        const lv = { f: sw.talk4 ? L4[S.s4] - L4[S['f' + n]] : -99, t: sw.talk2 ? L2[S.s2] - L2[S['l' + n]] : -99 }, term = int ? '200 ohm by this unit' : S.term ? sw.ext ? 'by the power supply' : 'missing' : sw.ext ? 'by the power supply' : '200 ohm, added by auto terminate';
        for (const c of [1, 2]) for (const d of ['f', 't']) TH.forEach((v, i) => led[`m${n}${c}${d}${i}`] = a != c && lv[d] >= v ? i ? 'g' : 'y' : '');
        const m = v => v < -50 ? 'nothing' : (v > 0 ? '+' : '') + v + ' dB'; out.push([`Interface ${n}, party line`, `Pin 2: ${pin[0] ? int ? '30 V' : 'power from outside' : 'no power'}. Pin 3: ${pin[1] ? int ? '30 V' : 'power from outside' : 'no power'}. Termination: ${term}`, dc], [`Interface ${n}, meters`, `FROM ${m(lv.f)}, TO ${m(lv.t)}${a ? '. Channel ' + a + ' is silent now' : ''}`, lv.f > -50 || lv.t > -50]);
        if (a) say.push(`Interface ${n} nulls channel ${a}.`); if (dead) say.push('The short circuit is noticed: pin 2 is off for five seconds and its light flashes.'); else if (ph >= 0) say.push('Short circuit on pin 2.'); if (!int && !sw.ext && S.term && n == 1) say.push('No termination: expect loud noise on the 4-wire outputs.'); if (tap[n]) say.push('One tap. A second tap within a second chooses channel 2.'); }
      if (S.test) say.push('Factory test is on. Only for the maker’s staff.'); if (!say.length && (sw.talk4 && L4[S.s4] != L4[S.f1] || sw.talk2 && S.s2 != S.l1)) say.push('The level switches of interface 1 do not match your equipment.');
      return { btn: {}, led, more: { dip }, out, say: say.join(' ') || 'Ready.' };
    }
  });
}
