/* Practice remote for remote-controlled cameras: a picture, the camera's own menu and the buttons that work it. Shared by several makers; everything that belongs to one camera is in PTZ (its menus.js).
   PTZ = { doc, off, top:[page names in the main menu], main: title of the main list, pages:{ NAME:{ title, p, rows:[[row, value on the manual's picture]], by: row that changes the page, modes:{ value:{ p, title, rows } } } },
     D:{ 'NAME/row' or row:[options or null, what it does, page, {sub:'page', act:text, ask:text, info:1, restart:1, exit:1}] },
     pan:[min,max], tilt:[min,max], limP: page, zoom, presets:[digits], preP: page, art: svg inside, vb, hint:[title,text,page], key(k,api): own buttons, true when done } */
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const $ = i => document.getElementById(i), cv = $('cv'), cx = cv.getContext('2d'), TOP = PTZ.top;
const fresh = () => ({ on: 1, pan: 0, tilt: 0, zoom: 1, mf: 0, blur: 0, menu: '', row: 0, v: {}, pre: {}, frozen: 0, dark: 0, x: {} });
let S = fresh(), buf = [], frozen = null;
const P = n => PTZ.pages[n], modeOf = n => { const g = P(n); return g.by ? S.v[n + '/' + g.by] ?? g.start : ''; };
const L = n => { const g = P(n); if (!g.by) return g; return g.modes[modeOf(n)] || { p: g.p, title: g.title, rows: [[g.by, modeOf(n)]], bare: 1 }; };
const D = (n, r) => PTZ.D[n + '/' + r] || PTZ.D[r] || [null, '', L(n).p];
const val = (n, r) => { const m = modeOf(n), a = S.v[n + '/' + r]; if (r == P(n).by) return m; const b = S.v[n + '/' + m + '/' + r]; return P(n).by ? b ?? a ?? L(n).rows.find(x => x[0] == r)?.[1] : a ?? P(n).rows.find(x => x[0] == r)?.[1]; };
const set = (n, r, v) => { S.v[n + '/' + r] = v; };
const opt = (n, r) => { const o = D(n, r)[0]; return typeof o == 'function' ? o(modeOf(n)) : o; };
const OP = o => o.length > 10 ? `${o[0]} to ${o[o.length - 1]}` : o.join(', ');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
$('rc').setAttribute('viewBox', PTZ.vb); $('rc').innerHTML = PTZ.art;
$('keys').innerHTML = (PTZ.tries || []).map(([n, q]) => `<button type="button" data-q="${q}">${n}</button>`).join('');

function paint() {
  const W = 1280, H = 720; cx.setTransform(1, 0, 0, 1, 0, 0); cx.filter = 'none';
  if (!S.on || S.dark) { cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); }
  else if (frozen) cx.drawImage(frozen, 0, 0);
  else { const f = W / ((PTZ.fov || 60) / S.zoom), X = a => W / 2 + (a - S.pan) * f, Y = a => H / 2 - (a - S.tilt) * f, fx = PTZ.fx ? PTZ.fx(val) : {};
    if (fx.mirror) { cx.translate(W, 0); cx.scale(-1, 1); } if (fx.flip) { cx.translate(0, H); cx.scale(1, -1); }
    cx.filter = ((fx.bw ? 'grayscale(1) ' : '') + (fx.neg ? 'invert(1) ' : '') + (S.blur ? `blur(${Math.abs(S.blur) * 5}px)` : '')) || 'none'; cx.fillStyle = '#25424c'; cx.fillRect(-40, -40, W + 80, H + 80); cx.fillStyle = '#4c4a3f'; cx.fillRect(-40, Math.max(-40, Y(0)), W + 80, H * 9);
    cx.strokeStyle = 'rgba(255,255,255,.22)'; cx.lineWidth = 2; cx.beginPath(); for (let a = -360; a <= 360; a += 10) if (X(a) > -40 && X(a) < W + 40) { cx.moveTo(X(a), -40); cx.lineTo(X(a), H + 40); } for (let a = -130; a <= 220; a += 10) if (Y(a) > -40 && Y(a) < H + 40) { cx.moveTo(-40, Y(a)); cx.lineTo(W + 40, Y(a)); } cx.stroke();
    for (let a = -360; a <= 360; a += 30) for (let b = -120; b <= 210; b += 30) { const r = 5 * f, x = X(a), y = Y(b); if (x < -r || x > W + r || y < -r || y > H + r) continue; cx.fillStyle = `hsl(${(a + 360) * 1.7 + b} 55% 58%)`; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); cx.fillStyle = '#10181b'; cx.beginPath(); cx.arc(x, y, r * .35, 0, 7); cx.fill(); } }
  const o = $('osd'); o.hidden = !(S.on && S.menu) || !!S.dark; if (!o.hidden) { o.innerHTML = ''; const pane = (t, rows) => { const d = document.createElement('div'), h = document.createElement('h3'); h.textContent = t; d.append(h); for (const [a, b, on] of rows) { const q = document.createElement('p'), i = document.createElement('i'); q.className = on ? 'on' : ''; i.textContent = on ? '▶' : ''; q.append(i); for (const x of [a, b]) { const s = document.createElement('span'); s.textContent = x ?? ''; q.append(s); } d.append(q); } o.append(d); };
    const main = S.menu == 'main', root = main ? '' : S.menu.split('>')[0]; if (main || !PTZ.single) pane(PTZ.main || 'OSD', TOP.map((n, i) => [n, '', main ? i == S.row : n == (P(S.menu).root || S.menu)])); if (!main) { const l = L(S.menu); pane(l.title || P(S.menu).title || S.menu, l.rows.map((r, i) => [r[0], val(S.menu, r[0]), i == S.row])); } }
  $('st').textContent = S.on ? `Pan ${S.pan}°, tilt ${S.tilt}°, ${S.zoom <= 1 ? 'widest view' : S.zoom >= PTZ.zoom ? 'fully zoomed in' : 'zoomed in'}, focus ${S.mf ? 'by hand' : 'automatic'}.${PTZ.status ? ' ' + PTZ.status(S) : ''}` : 'Standby.';
  document.querySelectorAll('#rc .held').forEach(e => e.classList.remove('held')); buf.forEach(k => $('rc').querySelector(`[data-k="${CSS.escape(k)}"]`)?.classList.add('held'));
  document.querySelectorAll('#rc .lamp').forEach(e => e.classList.remove('lamp')); if (S.x.lamp) $('rc').querySelector(`[data-k="${CSS.escape(S.x.lamp)}"]`)?.classList.add('lamp');
}
function say(b, t, ...p) { const d = $('say'); d.innerHTML = ''; const x = document.createElement('b'), y = document.createElement('span'), l = document.createElement('div'); x.textContent = b; y.textContent = t; d.append(x, y, l); for (const n of p.flat()) if (n) { const a = document.createElement('a'); a.href = PTZ.doc + '#page=' + (PTZ.pdf ? PTZ.pdf(n) : n + (PTZ.off || 0)); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Manual, page ' + n; l.append(a); } }
const post = () => parent.postMessage({ sim: { h: $('w').offsetHeight + 4, state: { ptz: { pan: S.pan, tilt: S.tilt, on: S.on, back: S.on ? 0 : PTZ.back }, ...(PTZ.more ? PTZ.more(S) : {}) } } }, '*');
function tell(extra = '') {
  if (S.menu == 'main') { const n = TOP[S.row]; return say(n, P(n)?.what || PTZ.open || 'Press [HOME] to open this menu.', PTZ.menuP); }
  const l = L(S.menu), n = l.rows[S.row][0], d = D(S.menu, n), v = val(S.menu, n), o = opt(S.menu, n), x = d[3] || {};
  say(n + (v === undefined || v === '' ? '' : ': ' + v), [d[1], o ? `Options: ${OP(o)}.` : '', l.bare && n == P(S.menu).by ? (P(S.menu).note?.[v] ?? 'The manual does not picture the menu in this mode, so the other lines are left out here.') : P(S.menu).note?.[v] && n == P(S.menu).by ? P(S.menu).note[v] : '', x.sub ? PTZ.open || 'Press [HOME] to open it.' : '', x.when && x.when[v] ? x.when[v] : ''].filter(Boolean).join(' ') + extra, d[2] || l.p);
}
function change(d) { if (S.menu == 'main') return tell(); const n = L(S.menu).rows[S.row][0], o = opt(S.menu, n); if (!o) return tell(); const i = o.indexOf(val(S.menu, n)); set(S.menu, n, o[i < 0 ? (d > 0 ? 0 : o.length - 1) : (i + d + o.length) % o.length]); tell(); }
function step(d) { const n = S.menu == 'main' ? TOP.length : L(S.menu).rows.length; S.row = (S.row + d + n) % n; tell(); }
function openPage(n, row = 0) { S.menu = n; S.row = row; tell(); }
function enter() {
  if (S.menu == 'main') { const n = TOP[S.row]; if (P(n)) return openPage(n); if (PTZ.miss) return say(n, PTZ.miss, (PTZ.missP || {})[n] || PTZ.menuP); return closeMenu(); }
  const n = L(S.menu).rows[S.row][0], d = D(S.menu, n), x = d[3] || {};
  if (x.sub) return openPage(x.sub); if (x.exit) return x.exit == 1 && P(S.menu).parent ? openPage(P(S.menu).parent, Math.max(0, L(P(S.menu).parent).rows.findIndex(r => D(P(S.menu).parent, r[0])[3]?.sub == S.menu))) : back();
  if (x.reset) { const k = S; S = fresh(); S.menu = k.menu; S.row = k.row; frozen = null; return say(n, x.reset, d[2]); } if (x.act) return say(n, x.act, d[2]);
  if (x.restart) { S.dark = 1; S.menu = ''; setTimeout(() => { S.dark = 0; paint(); post(); }, 1800); return say(n + ': ' + val(k0(n), n), x.restart, d[2]); } tell(PTZ.enterNote ? ' ' + PTZ.enterNote : '');
}
const k0 = n => Object.keys(PTZ.pages).find(q => P(q).rows?.some(r => r[0] == n)) || TOP[0];
function back() { const g = P(S.menu); if (g.parent) return openPage(g.parent); S.row = Math.max(0, TOP.indexOf(S.menu)); S.menu = 'main'; tell(); }
function closeMenu() { S.menu = ''; say('Menu closed', 'The camera can move again.', PTZ.menuP); }
function openMain() { S.menu = 'main'; S.row = 0; tell(); }
function freeze(on) { if (on) { const m = S.menu; S.menu = ''; frozen = null; paint(); S.menu = m; frozen = document.createElement('canvas'); frozen.width = 1280; frozen.height = 720; frozen.getContext('2d').drawImage(cv, 0, 0); } else frozen = null; S.frozen = on ? 1 : 0; }
function move(k) { const st = PTZ.step || 10; if (k == 'left' || k == 'right') { const o = S.pan; S.pan = clamp(S.pan + (k == 'left' ? -st : st) * (S.x.rev ? -1 : 1), ...PTZ.pan); say('Pan', o != S.pan ? `The camera turns, and so does the model above. One press is ${st} degrees in this copy.` : 'The camera is at its limit.', PTZ.moveP, PTZ.limP); } else { const o = S.tilt; S.tilt = clamp(S.tilt + (k == 'up' ? st : -st), ...PTZ.tilt); say('Tilt', o != S.tilt ? `The head tilts, and so does the model above. One press is ${st} degrees in this copy.` : 'The camera is at its limit.', PTZ.moveP, PTZ.limP); } }
function zoom(d, fast) { S.zoom = clamp(+(S.zoom * Math.pow(fast ? 1.6 : 1.2, d)).toFixed(2), 1, PTZ.zoom); say(d > 0 ? 'Zoom in' : 'Zoom out', (d > 0 ? 'The subject comes closer.' : 'You see more of the room.') + (PTZ.fov ? '' : ' The manual does not give the angle of view, so the width of this practice picture is not the real one.'), PTZ.zoomP); }
const api = { get S() { return S; }, set S(v) { S = v; }, get buf() { return buf; }, set buf(v) { buf = v; }, say, tell, change, step, enter, back, closeMenu, openMain, openPage, freeze, move, zoom, val, set, clamp, fresh, D, P, L };
function key(k) { PTZ.key(k, api); }
const press = k => { key(k); paint(); post(); };
$('rc').addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) press(g.dataset.k); });
$('rc').addEventListener('keydown', e => { const g = e.target.closest('[data-k]'); if (g && (e.key == 'Enter' || e.key == ' ')) { e.preventDefault(); press(g.dataset.k); } });
$('keys').addEventListener('click', e => { const q = e.target.dataset.q; if (q) go(q.includes(':') ? q : 'k:' + q); });
/* k:key,key  m:PAGE:ROW[:mode]  */
function go(g) { S.on = 1; S.dark = 0; freeze(false); buf = []; PTZ.ready?.(api); const [k, a, b, c] = g.split(':');
  if (k == 'k') { S.menu = ''; a.split(',').forEach(key); }
  else if (k == 'm' && P(a)) { const G = P(a); if (G.by) { const w = c || (L(a).rows.some(r => r[0] == b) ? modeOf(a) : Object.keys(G.modes).find(m => G.modes[m].rows.some(r => r[0] == b))); if (w) set(a, G.by, w); } S.menu = a; S.row = Math.max(0, L(a).rows.findIndex(r => r[0] == b)); tell(); }
  else openMain();
  paint(); post(); }
addEventListener('message', e => { if (e.source != parent) return; const g = e.data?.guide; if (g?.go) go(g.go); else if (g?.act) press(g.act); });
addEventListener('resize', post);
say(...PTZ.hint); paint(); post();
