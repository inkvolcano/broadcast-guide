/* Yamaha MG20XU, MG16XU, MG12XU: the effect display and its two knobs, after pages 11, 22, 23, 28 and 33 of the Owner's Manual. */
const MGFX = (() => {
  const P = [['REV HALL 1', 'Reverb Time', 'Reverb of a large space, such as a concert hall.'], ['REV HALL 2', 'Reverb Time', 'Reverb of a large space, such as a concert hall.'], ['REV ROOM 1', 'Reverb Time', 'Reverb of a small room.'], ['REV ROOM 2', 'Reverb Time', 'Reverb of a small room.'], ['REV STAGE 1', 'Reverb Time', 'Reverb of a large stage.'], ['REV STAGE 2', 'Reverb Time', 'Reverb of a large stage.'], ['REV PLATE', 'Reverb Time', 'Copies a metal-plate reverb, with a harder edge.'], ['DRUM AMB', 'Reverb Time', 'Short reverb for a drum kit.'], ['EARLY REF', 'Room Size', 'Only the early reflections of a reverb, for a flashier effect.'], ['GATE REVERB', 'Room Size', 'Cuts the tail of the reverb halfway, for a more powerful sound.'], ['SINGLE DELAY', 'Delay Time', 'Repeats the sound once. A short time gives a doubling effect.'], ['DELAY', 'Delay Time', 'Delay with several repeats.'], ['VOCAL ECHO', 'Delay Time', 'Echo for vocals.'], ['KARAOKE', 'Delay Time', 'Echo for karaoke.'], ['PHASER', 'LFO Freq', 'Shifts the phase in cycles, so that the sound moves.'], ['FLANGER', 'LFO Freq', 'Moves like the rise and fall of a jet engine.'], ['CHORUS 1', 'LFO Freq', 'Thicker, like an ensemble, by adding sounds with different delay times.'], ['CHORUS 2', 'LFO Freq', 'Thicker, like an ensemble, by adding sounds with different delay times.'], ['SYMPHONIC', 'LFO Depth', 'Multiplies the sound for a thicker texture.'], ['TREMOLO', 'LFO Freq', 'Makes the volume go up and down in cycles.'], ['AUTO WAH', 'LFO Freq', 'Wah-wah with a filter that moves in cycles. PARAMETER sets how fast.'], ['RADIO VOICE', 'Cutoff Offset', 'The lo-fi sound of an AM radio. PARAMETER sets the band that stands out.'], ['DISTORTION', 'Drive', 'Adds sharp-edged distortion.'], ['PITCH CHANGE', 'Pitch', 'Changes the pitch.']];
  /* prog = enabled effect, sel = flashing number, par = knob place per effect (0 to 10, null = not known), n = presses in a row, att = attenuator open, db = its value */
  const fresh = m => ({ m: m || 'mg20xu', prog: 24, sel: null, par: Array(24).fill(null), n: 0, att: 0, db: 0, on: 0, foot: 0, note: '' });
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const key = (s, a) => {
    s.note = ''; const t = { cw: 1, ccw: -1 }[a];
    if (t) { s.n = 0; if (s.att) s.db = cl(s.db + t, 0, 24); else { s.sel = cl((s.sel ?? s.prog) + t, 1, 24); s.note = 'The number flashes. Press PROGRAM to enable this effect.'; } }
    else if (a == 'hcw' || a == 'hccw') { s.n = 0; if (!s.att) { s.prog = cl((s.sel ?? s.prog) + (a == 'hcw' ? 1 : -1), 1, 24); s.sel = null; s.note = 'Turned while held down: the effect is selected at once.'; } }
    else if (a == 'press') { if (s.att) { s.att = 0; s.n = 0; s.note = 'Out of the attenuator setting.'; } else if (s.sel != null) { s.prog = s.sel; s.sel = null; s.n = 0; s.note = 'The effect is enabled.'; } else if (++s.n >= 5) { s.n = 0; s.att = 1; s.note = 'Five presses in a row: the display now shows the attenuation in dB, without the minus sign.'; } }
    else if (a == 'wait') { if (s.sel != null) { s.sel = null; s.note = 'Several seconds passed without a press, so the last number came back.'; } s.n = 0; }
    else if (a == 'pcw' || a == 'pccw') { const i = s.prog - 1; s.par[i] = cl((s.par[i] ?? 5) + (a == 'pcw' ? 1 : -1), 0, 10); s.note = `${P[i][1]} changed. The display does not show this value.`; }
    else if (a == 'fxon') { s.on ^= 1; s.foot = 0; }
    else if (a == 'foot') { if (s.on) { s.foot ^= 1; s.note = s.foot ? 'Off by the foot switch: the ON switch flashes.' : 'On again.'; } else s.note = 'The manual only describes the foot switch while the ON switch is on.'; }
    else if (a == 'power') Object.assign(s, fresh(s.m));
    else if (/^p\d+$/.test(a)) { s.prog = cl(+a.slice(1), 1, 24); s.sel = null; s.att = 0; s.n = 0; }
    return s;
  };
  /* go: p7 = that effect enabled, sel = a number flashing, att = attenuator, attset = attenuator with a value, on, foot */
  const go = (s, g) => { const f = fresh(s.m); if (/^p([1-9]|1\d|2[0-4])$/.test(g)) f.prog = +g.slice(1); else if (g == 'sel') { f.prog = 24; f.sel = 7; } else if (g == 'att') f.att = 1; else if (g == 'attset') { f.db = 12; } else if (g == 'on') f.on = 1; else if (g == 'foot') { f.on = 1; f.foot = 1; } else if (g != 'main') return 0; Object.assign(s, f); return 1; };
  const val = s => s.att ? s.db : s.sel ?? s.prog;
  /* two seven-segment digits and the dot at the lower right */
  const SG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const lcd = (g, w, h, s, blink) => {
    g.fillStyle = '#060606'; g.fillRect(0, 0, w, h); const dw = w * .3, dh = h * .78, t = h * .085, sk = -.1, on = '#ff8a1e', off = '#1d130a';
    const str = String(val(s)).padStart(2, ' '), hide = s.sel != null && blink;
    [...str].forEach((c, i) => { const x0 = w * (.13 + i * .4), y0 = h * .11, L = hide ? '' : SG[c] || '', H2 = dh / 2;
      const seg = (n, x, y, v) => { g.save(); g.transform(1, 0, sk, 1, dh * .1, 0); g.fillStyle = L.includes(n) ? on : off; g.beginPath(); const l = v ? H2 : dw, q = t / 2, gap = t * .35, P2 = [[gap, 0], [gap + q, -q], [l - gap - q, -q], [l - gap, 0], [l - gap - q, q], [gap + q, q]]; P2.forEach(([a, b], j) => { const X = x + (v ? b : a), Y = y + (v ? a : b); j ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.fill(); g.restore(); };
      seg('a', x0, y0); seg('g', x0, y0 + H2); seg('d', x0, y0 + dh); seg('f', x0, y0, 1); seg('b', x0 + dw, y0, 1); seg('e', x0, y0 + H2, 1); seg('c', x0 + dw, y0 + H2, 1); });
    g.fillStyle = s.db > 0 ? on : off; g.beginPath(); g.arc(w * .935, h * .89, t * .62, 0, 7); g.fill();
  };
  const info = s => { const p = P[val(s) - 1], q = P[s.prog - 1];
    if (s.att) return { n: 'Attenuator: ' + (s.db ? '-' : '') + s.db + ' dB', t: 'Turns the sound from the computer down, from 0 to -24 dB. The minus sign is not shown. Press PROGRAM to leave.', p: 28 };
    if (s.sel != null) return { n: `${s.sel} ${p[0]}, flashing`, t: p[2] + ` ${s.prog} ${q[0]} still runs until you press PROGRAM.`, p: [22, 33] };
    return { n: `${s.prog} ${q[0]}`, t: `${q[2]} PARAMETER sets: ${q[1]}.`, p: [22, 33] }; };
  return { P, fresh, key, go, val, lcd, info };
})();
