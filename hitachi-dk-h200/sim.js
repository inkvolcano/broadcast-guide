/* Working copy of the function menu of the DK-H200: MENU, U, D, L, R and FILTER on the back. Screens: vf.js, settings: data.js. Operation: manual p. 3, 6, 9 to 13, 22, 29 to 48. */
(() => {
  const $ = q => document.querySelector(q), cx = $('#c').getContext('2d'), D = SKMENU, V = {};
  const nm = r => r[0].trim(), key = (s, r) => r[4]?.key || (/^LENS.FILE$/.test(r[0]) ? 'LENSFILE' : `${s.user ? V.user + '/' : ''}${s.k0}/${r[0]}${typeof r[2] == 'number' || r[1] === 'info' ? '#' : ''}`);
  const vals = t => Array.isArray(t) && typeof t[0] == 'number' ? null : Array.isArray(t) ? t : t.l ? Array.from({ length: t.l }, (_, i) => t.pre + (i + 1)) : Array.from({ length: t.r[1] - t.r[0] + 1 }, (_, i) => { const v = t.r[0] + i; return (t.pre || '') + (t.sign ? '+' : '') + (t.div ? (v / t.div).toFixed(1) : t.mul ? (v * t.mul).toFixed(t.dec) : v) + (t.u || ''); });
  const cells = s => { const o = []; s.rows.forEach((r, i) => { if (!r) return; if (r.pair) r.pair.forEach((p, j) => o.push({ row: i, j, k: `mask1/${p[0]}/${p[1]}`, t: r.r, n: `${p[0]} ${p[1]}`, what: p[2], v0: 0 })); else if (r.lin) r.lin.forEach((p, j) => o.push({ row: i, j, k: `mask2/${p}`, t: r.r, n: 'LINEAR ' + p, what: `Part ${p} of the linear matrix.`, v0: 0 })); else o.push({ row: i, r, k: key(s, r), t: r[1], n: nm(r), what: r[3], v0: r[2] }); }); return o; };
  const T2 = { 'other/CENTER MARK': u => 'TYPE' + u.slice(-1), 'other/SAFETY MARK': u => 'TYPE' + ({ 4: 1 }[u.slice(-1)] || u.slice(-1)) }, get = c => V[c.k] ?? (T2[c.k.replace(/^USER \d\//, '')]?.(V.user) ?? c.v0);
  V.user = 'USER 1'; let open = false, sid = 'top', cur = 0, up = [], busy = null, msg = '', nd = 0, cc = 0, bars = 0, fl = false, note = null, tm;
  const S = () => D[sid], list = () => { const s = S(), c = cells(s); return s.top ? c : [{ n: 'title' }, ...c]; }, pad = (t, n) => (t + ' '.repeat(40)).slice(0, n), show = (c, v) => typeof c.t?.[0] == 'number' ? String(v).padStart(4) : String(v), scene = () => V['scene/SCENE FILE'] || 'SCENE 0';
  const p2 = n => String(n).padStart(2, '0'), MON = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
  const text = () => {
    const s = S(), L = list(), at = L[cur], mk = c => c && at == c ? '■' : ' ', out = [], arrow = s.top || /MENU$/.test(s.title) ? '' : `:${s.next ? '>' : '<'}`;
    let t = pad(s.title, arrow ? 12 : 16) + arrow + (s.user ? V.user : ''); if (s.scene) t = pad(t, 16) + scene(); out.push((s.top ? ' ' : mk(L[0])) + t);
    if (!s.tight && s.rows.length + (s.head ? 1 : 0) < 11) out.push(''); if (s.head) out.push(s.id == 'time' ? V.clock || '(00:00:00, 01-DEC-2014)' : ' ' + s.head);
    s.rows.forEach((r, i) => {
      const cs = L.filter(c => c.row === i); if (!r) return out.push('');
      if (r.pair) { const f = j => String(get(cs[j])).padStart(3), a = r.pair; out.push(`${mk(cs[0]) != ' ' ? mk(cs[0]) : mk(cs[1])}${pad(a[0][0], 3)}:${f(0)}${cs[1] == at ? '<' : ' '}${f(1)} ${mk(cs[2]) != ' ' ? mk(cs[2]) : mk(cs[3])}${pad(a[2][0], 3)}:${f(2)}${cs[3] == at ? '<' : ' '}${f(3)}`); }
      else if (r.lin) out.push(r.lin.map((n, j) => `${mk(cs[j])}${n}:${String(get(cs[j])).padStart(3)}`).join(''));
      else { const c = cs[0], t = r[1], plain = r[0] == 'STORE' || r[0] == 'ALL INITIALIZE', v = t == '>' ? r[2] : t == 'push' ? busy && at == c ? busy : 'PUSH > 1SEC' : t == 'set' ? plain ? '' : 'PUSH >' : t == 'init' ? '' : show(c, get(c)) + (r[4]?.tail || ''); out.push(`${mk(c)}${pad(r[0], Math.max(11, r[0].length))}${plain ? '' : r[5] ? ' ' : ':'}${v}`); }
    }); return out;
  };
  const back = () => { const q = up.pop(); [sid, cur] = q || ['top', 0]; }, enter = id => { up.push([sid, cur]); sid = id; cur = 0; };
  const step = (c, d) => { const l = vals(c.t); if (!l) { V[c.k] = Math.max(c.t[0], Math.min(c.t[1], +get(c) + d)); return; } V[c.k] = l[Math.max(0, Math.min(l.length - 1, l.indexOf(get(c)) + d))]; if (c.n == 'USER SEL') V.user = V[c.k]; };
  const later = (ms, f) => { clearTimeout(tm); tm = setTimeout(() => { f(); draw(); }, ms); };
  const auto = w => {
    const n = w ? 'AUTO WHITE' : 'AUTO BLACK', m = V['white/W.BAL MODE'] || 'MEMORY', ng = (...a) => { note = [n + ':NG', ...a, 'TRY AGAIN']; later(6000, () => note = null); };
    if (bars) { msg = 'It fails, because the color bars are on. Press D to turn them off.'; return ng('CHANGE TO CAM'); } if (w && m != 'MEMORY') { msg = 'It fails, because W.BAL MODE in the WHITE GAIN menu is not on MEMORY.'; return ng('CHANGE WHITE BAL TO MEM'); }
    msg = w ? 'Fill the picture with something white first.' : 'The camera closes the iris by itself.'; note = [n + ':']; later(1500, () => { note = w ? [n + ':OK', '', 'C.TEMP : 3200K'] : [n + ':OK']; later(3000, () => note = null); });
  };
  const press = (a, long) => {
    const L = list(), c = L[cur], s = S(), t = c.t; if (busy) return;
    if (a == 'u' || a == 'd') { cur = Math.max(0, Math.min(L.length - 1, cur + (a == 'd' ? 1 : -1))); return; }
    if (a == 'lr') { if (t != 'init') { msg = 'L and R together only work on the INITIALIZE line.'; return; } const all = c.n == 'ALL INITIALIZE'; for (const q of cells(s)) if (!all && q.k && q.k != 'LENSFILE') delete V[q.k]; msg = all ? 'The scene files are cleared.' : 'This screen is back at the values from the factory.'; return; }
    if (c.n == 'title') { if (a == 'l') return back(); if (s.next) { sid = s.next; cur = 0; } else msg = 'This is the last page. Press L to go back.'; return; }
    if (t == '>') { if (a == 'r') enter(c.r[4]); else msg = s.top ? '' : 'Go to the first line and press L to go back.'; return; }
    if (t == 'init') { msg = 'Press L and R together.'; return; } if (t == 'info') return;
    if (t == 'push') { if (a != 'r') return; if (!long) { msg = 'Hold R for a second.'; return; } msg = 'On the camera the automatic set-up runs now.'; return; }
    if (t == 'set') { if (a != 'r') return; if (s.id == 'time') { const g = n => V[`time/${n}#`] ?? { YEAR: 2014, MONTH: 12, DAY: 17, HOUR: 16, MINITE: 29 }[n]; V.clock = `(${p2(g('HOUR'))}:${p2(g('MINITE'))}:00, ${p2(g('DAY'))}-${MON[g('MONTH') - 1]}-${g('YEAR')})`; msg = 'The clock is set.'; } else msg = s.id == 'fmt' ? 'The outputs switch to the new format.' : `Stored in ${V['scene/STORE FILE'] || 'SCENE 1'}.`; return; }
    step(c, a == 'r' ? 1 : -1);
  };
  const act = (a, long) => {
    msg = ''; if (a == 'menu') { open = !open; sid = 'top'; cur = 0; up = []; busy = note = null; fl = false; } else if (a == 'filter') { fl = !fl; if (fl) msg = 'Now press L or R for the ND filter, U or D for the ECC filter.'; }
    else if (/^f[lrud]$/.test(a) || (fl && /^[lrud]$/.test(a))) { const q = a.slice(-1); if (q == 'l' || q == 'r') nd = Math.max(0, Math.min(3, nd + (q == 'r' ? 1 : -1))); else if (V['white/W.BAL MODE'] == 'AUTO') msg = 'The ECC filter does nothing while W.BAL MODE is on AUTO.'; else cc = Math.max(0, Math.min(4, cc + (q == 'd' ? 1 : -1))); }
    else if (a == 'awb' || a == 'abb') { if (open) msg = 'Close the menu first. In the menu L and R change the settings.'; else auto(a == 'awb'); }
    else if (open) press(a, long); else if (a == 'd') bars = !bars; else if (a == 'u') msg = 'U does nothing when the menu is closed.'; else if (a == 'l' || a == 'r') long ? auto(a == 'l') : msg = `Hold ${a.toUpperCase()} for two seconds to set the ${a == 'l' ? 'white' : 'black'} balance.`;
    draw();
  };
  const on = n => (V['disp/' + n] ?? { FILTER: 'ON', 'WHITE BAL': 'ON', IRIS: 'ON' }[n] ?? 'OFF') == 'ON';
  const view = () => { if (open) return { rows: text() }; const m = V['shut/SHUTTER'] || 'OFF'; return { bars, st: { ext: '', sh: on('SHUTTER') && m != 'OFF' ? m == 'AES' ? 'AES' : V[m == 'PRESET' ? 'shut/SHUTTER PRE' : 'shut/SHUTTER VAR'] || (m == 'PRESET' ? '1/100' : '1/60.15') : '', zoom: on('ZOOM') ? 'Z:99' : '', focus: on('FOCUS') ? 'F:255' : '', nd: on('FILTER') ? '1234'[nd] + 'ABCDE'[cc] : '', wb: on('WHITE BAL') ? (V['white/W.BAL MODE'] || 'MEMORY')[0] : '', gain: on('M.GAIN') ? V['mgain/PRESET'] || '0dB' : '', iris: on('IRIS') ? 'F8.0' : '', msg: note } }; };
  const opts = c => { if (!c.t || typeof c.t == 'string') return ''; const t = c.t; if (Array.isArray(t) && typeof t[0] == 'number') return `${t[0]} to ${t[1]}`; const l = vals(t); return l.length > 12 ? `${l[0]} to ${l[l.length - 1]}` : l.join(', '); };
  function draw() {
    const o = view(); SKVF(cx, 1280, 720, o); const s = S(), c = open && list()[cur]; let h;
    if (!open) h = ['Picture on MON OUT', 'Press MENU to open the menu. D turns the color bars on. The bottom line shows the ND and ECC filter, the white balance mode and the iris. Zoom, focus and iris are example values.', 6]; else if (c.n == 'title') h = [s.title.replace(/ +/g, ' '), s.next ? 'Press R for the next page, or L to go back.' : 'Press L to go back.', s.p]; else h = [c.n, c.what + (c.t == '>' ? ' <b>Press R to open it.</b>' : typeof c.t == 'object' ? ' <b>Press L or R to change it.</b>' : ''), s.p, opts(c)];
    $('#say').innerHTML = `<b>${h[0]}</b><p>${h[1]}</p>${h[3] ? `<p class="c">Values: ${h[3]}</p>` : ''}${msg ? `<p><i>${msg}</i></p>` : ''}<p class="c">Manual p. ${h[2]}</p>`;
    $('[data-a=filter]').setAttribute('aria-pressed', fl); parent.postMessage({ sim: { h: document.documentElement.offsetHeight + 4, state: { vf: o } } }, '*');
  }
  let hold, rep, did; const stop = () => { clearTimeout(hold); clearInterval(rep); };
  document.querySelectorAll('.b button').forEach(b => { const a = b.dataset.a; b.onpointerdown = () => { did = 0; if (a != 'l' && a != 'r') return; const c = open && list()[cur]; if (c && !fl && typeof c.t == 'object') hold = setTimeout(() => rep = setInterval(() => act(a), 45), 400); else if (!fl) hold = setTimeout(() => { did = 1; act(a, 1); }, open ? 1000 : 2000); }; b.onpointerup = b.onpointerleave = b.onpointercancel = stop; b.onclick = () => { if (did) return did = 0; act(a); }; });
  addEventListener('keydown', e => { const a = { ArrowDown: 'd', ArrowUp: 'u', ArrowRight: 'r', ArrowLeft: 'l', Escape: 'menu' }[e.key]; if (a) { e.preventDefault(); act(a); } });
  const group = id => { for (const s of Object.values(D)) if (s.next == id) return group(s.id); return id; };
  const jump = g => { open = false; msg = ''; busy = note = null; fl = false; if (g == 'base') return draw(); const [id, n] = g.split('|'); if (!D[id]) return; open = true; const path = []; for (let i = id; i; i = D[i].up) path.unshift(i); up = []; sid = 'top'; cur = 0; for (const q of path.slice(1)) { const i = list().findIndex(c => c.t == '>' && c.r[4] == group(q)); if (i >= 0) cur = i; enter(q); } if (n) { const i = list().findIndex(c => c.n == n || c.k == n); if (i >= 0) cur = i; } draw(); };
  addEventListener('message', e => { const g = e.data?.guide; if (!g) return; if (g.act) act(g.act); if (g.go) jump(g.go); }); addEventListener('resize', draw); document.fonts?.ready.then(draw); draw();
  window.__sk = { act, jump, V, text, list, get sid() { return sid; }, get cur() { return cur; }, S };
})();
