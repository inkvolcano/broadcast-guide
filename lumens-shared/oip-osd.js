/* Practice copy of the on-screen menu of the Lumens OIP Bridge, worked with the MENU dial. OSD (set before this file) = { doc, p:[pages of the table], sp: page of the picture, menu:[{n, w, rows:[{n, w, o:[choices], d}|{n,w,v,ip:1}|{n,w}]}], status:[[name,value]], lights:[{id,n,power,status,tally,w}], start }.
   Only the page Status has a picture in the manual. The other pages use its style with the words of the table, and the menu says so. */
const $ = i => document.getElementById(i), S = { on: 0, lv: 0, pg: 0, rw: 0, ed: 0, turn: 0, light: OSD.start || 0 }, VAL = {}, esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
OSD.menu.forEach((m, i) => (m.rows || []).forEach((r, j) => { VAL[i + '.' + j] = r.o ? r.o.indexOf(r.d) : r.v; }));
const say = (b, t, p) => { $('say').innerHTML = `<b>${esc(b)}</b>${esc(t)}<br>` + [].concat(p || OSD.p).map(p => `<a href="${OSD.doc}#page=${p + 1}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(''); };
const M = () => OSD.menu[S.pg], rows = () => M().rows || [], st = () => { const n = OSD.menu.findIndex(m => m.n == 'Network'), i = n < 0 ? -1 : OSD.menu[n].rows.findIndex(r => r.n == 'IP Mode'); return i >= 0 && OSD.menu[n].rows[i].o[VAL[n + '.' + i]] == 'Static'; };
function draw() {
  const m = M(), L = OSD.lights[S.light], C = $('scr'); C.dataset.on = S.on;
  C.innerHTML = !S.on ? `<p class="off">${esc(OSD.idle || 'Press MENU to open the menu.')}</p>` : `<div class="tabs">${OSD.menu.map((q, i) => `<button data-p="${i}" class="${i == S.pg ? 'cur' : ''} ${S.lv == 0 && i == S.pg ? 'hot' : ''}">${esc(q.n)}</button>`).join('')}</div><div class="rows">${m.status ? OSD.status.map(([a, b]) => `<div class="r"><span>${esc(a)} :</span><span>${esc(b)}</span></div>`).join('') : rows().map((r, j) => { const v = VAL[S.pg + '.' + j]; return `<button class="r ${S.lv == 1 && j == S.rw ? 'hot' : ''}" data-r="${j}"><span>${esc(r.n)}${r.o || r.v ? ' :' : ''}</span><span class="${S.ed && j == S.rw ? 'ed' : ''}">${esc(r.o ? r.o[v] : v || '')}</span></button>`; }).join('')}</div><button class="ex ${S.lv == 1 && S.rw == rows().length ? 'hot' : ''}" data-x="1">Exit</button>`;
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l == S.light));
  try { parent.postMessage({ sim: { h: Math.max($('w').offsetHeight, 200), state: { power: L.power, status: L.status, tally: L.tally, turn: S.turn } } }, '*'); } catch (e) {}
}
const about = () => { const r = rows()[S.rw]; if (S.lv && r) return say(r.n, r.w + (r.o ? ' Choices: ' + r.o.join(', ') + '. Factory setting: ' + r.d + '.' : r.ip ? ' Factory setting: ' + r.v + '. You can change it only when IP Mode is Static.' : '')); if (S.lv) return say('Exit', 'Closes the menu.', OSD.sp); say(M().n, M().w, M().status ? OSD.sp : OSD.p); };
function press(k) {
  if (k == 'left' || k == 'right') { const d = k == 'left' ? -1 : 1; S.turn += d; if (!S.on) { say('The menu is closed', 'Press the dial to open it.', OSD.sp); return draw(); }
    if (S.ed) { const r = rows()[S.rw], i = S.pg + '.' + S.rw; VAL[i] = Math.max(0, Math.min(r.o.length - 1, VAL[i] + d)); } else if (S.lv) S.rw = Math.max(0, Math.min(rows().length, S.rw + d)); else S.pg = Math.max(0, Math.min(OSD.menu.length - 1, S.pg + d)); about(); return draw(); }
  if (!S.on) { S.on = 1; S.lv = S.ed = 0; about(); return draw(); }
  if (!S.lv) { S.lv = 1; S.rw = 0; about(); return draw(); }
  const r = rows()[S.rw]; if (!r) { S.on = 0; S.lv = 0; say('Menu closed', 'Press the dial to open it again.', OSD.sp); return draw(); }
  if (S.ed) { S.ed = 0; say(r.n, 'Saved: ' + r.o[VAL[S.pg + '.' + S.rw]] + '.'); return draw(); }
  if (r.o) { S.ed = 1; say(r.n, r.w + ' Turn the dial to choose, then press it.'); } else if (r.ip) say(r.n, st() ? 'Now you can type an address. The manual does not show how you change the numbers with the dial.' : 'You can change this only when IP Mode is Static.'); else say(r.n, r.w); draw();
}
const light = i => { S.light = +i; const L = OSD.lights[i]; say(L.n, L.w, OSD.lp); draw(); };
$('keys').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); });
$('lts').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) light(b.dataset.l); });
$('scr').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.ed = 0; if (b.dataset.p) { S.pg = +b.dataset.p; S.lv = 0; S.rw = 0; about(); draw(); } else if (b.dataset.x) { S.lv = 1; S.rw = rows().length; press('press'); } else { S.lv = 1; S.rw = +b.dataset.r; press('press'); } });
addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; if (g.act) { if (g.act[0] == 'l' && g.act[1] == ':') return light(OSD.lights.findIndex(l => l.id == g.act.slice(2))); return press(g.act); } const o = g.go || ''; if (o.startsWith('l:')) return light(OSD.lights.findIndex(l => l.id == o.slice(2))); if (o.startsWith('k:')) { S.on = S.lv = S.ed = S.pg = 0; return o.slice(2).split(',').forEach(press); } if (o.startsWith('m:')) { const [, p, r] = o.split(':'); S.on = 1; S.ed = 0; S.pg = OSD.menu.findIndex(m => m.n == p); S.lv = r ? 1 : 0; S.rw = r ? rows().findIndex(q => q.n == r) : 0; about(); draw(); } });
$('lts').innerHTML = OSD.lights.map((l, i) => `<button data-l="${i}">${esc(l.n)}</button>`).join('');
addEventListener('resize', draw); say('Try the menu', 'Press the dial to open the menu. Turn it to move, press it to choose.', OSD.sp); draw(); document.fonts && document.fonts.ready.then(draw);
