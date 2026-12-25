/* Working copy of the Teradek web page with a side menu (firmware before Prism 2.26: Serv, and others with the same layout).
   TDWEB(cfg): name, pages (PAGE of pages.js), nav [[section id, name, [card ids], group heading]] (or apps [{t, name, nav, side: 0}] for more than one page), cards {id: card}, front {units}, start, light: 1 = starts light, flat: 1 = one card per page and no save bar (the cards draw their own buttons).
   Card: n, p (article), h, info [[label, value or fn]], f fields, b buttons [action, label, class], html fn, dot fn.
   Field: t (r choice, s list, n number, x text, w password, g on/off switch, i fixed text, h heading), l, k, o, d, h, c (condition). */
function TDWEB(cfg) {
  try { const R = parent.document.documentElement, f = () => { const t = R.dataset.theme; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }; f(); new MutationObserver(f).observe(R, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
  const apps = cfg.apps || [{ t: 'Web page', name: cfg.name, nav: cfg.nav }], app = id => apps.find(a => a.nav.some(n => n[2].includes(id)));
  const G = 'https://guide.teradek.com/a/', esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const S = { tab: 'web', card: cfg.start, V: {}, P: {}, D: {}, adv: {}, dlg: '', live: 0, rec: 0, files: [], n: {}, say: null, lt: cfg.light, unit: cfg.front ? cfg.front.units[0].id : '', fs: 0, fm: null };
  const all = (c, g) => { const x = cfg.cards[c]; return typeof x.f == 'function' ? x.f(g) : x.f || []; };
  const def = (q, sc) => q in S.D ? (typeof S.D[q] == 'function' ? S.D[q](get(sc)) : S.D[q]) : '';
  const get = sc => k => { const q = k.includes('.') ? k : sc + '.' + k; return q in S.P ? S.P[q] : q in S.V ? S.V[q] : def(q, q.split('.')[0]); };
  const B = (a, l, c = 'b', x = '') => `<button class="${c}" data-a="${esc(a)}"${x}>${l}</button>`, on = b => ` aria-pressed="${!!b}"`;
  const api = { S, B, esc, get, msg: (t, m, p) => { S.say = [t, m, p]; }, info: a => a.map(([l, v]) => `<div class="f"><span>${l}</span><span>${v}</span></div>`).join('') };
  const FD = {}, reg = (c, f) => { if (f.k) FD[c + '.' + f.k] = f; if (f.k && !(c + '.' + f.k in S.D)) S.D[c + '.' + f.k] = f.d; };
  function field(c, f) {
    if (f.c && !f.c(get(c))) return ''; if (f.t == 'h') return `<h3>${f.l}</h3>`; if (f.t == 'i') return `<div class="f"><span>${f.l}</span><span>${typeof f.v == 'function' ? f.v(get(c)) : f.v}</span></div>`;
    const q = c + '.' + f.k, v = get(c)(f.k), o = typeof f.o == 'function' ? f.o(get(c)) : f.o, hb = f.h ? B('?|' + c + '|' + f.k, '?', 'ib hq', ` aria-label="About ${esc(f.l)}"`) : ''; let i;
    if (f.t == 'r') i = `<div class="seg" role="group" aria-label="${esc(f.l)}">${o.map(x => B('set|' + q + '|' + x, esc(x), '', on(x == v))).join('')}</div>`;
    else if (f.t == 'g') i = `<button class="sw" role="switch" aria-checked="${v == 'Enabled'}" aria-label="${esc(f.l)}" data-a="set|${q}|${v == 'Enabled' ? 'Disabled' : 'Enabled'}"><i></i></button>`;
    else if (f.t == 's') i = `<select data-k="${q}" aria-label="${esc(f.l)}">${o.map(x => `<option${x == v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
    else if (f.t == 'v') i = `<div class="vo"><input type="range" data-k="${q}" min="${f.o[0]}" max="${f.o[1]}" value="${v}" aria-label="${esc(f.l)}"><output>${v} dB</output></div>`;
    else i = `<input data-k="${q}" type="${f.t == 'n' ? 'number' : f.t == 'w' ? 'password' : 'text'}" value="${esc(v)}" autocomplete="off"${f.t == 'n' && f.o ? ` min="${f.o[0]}" max="${f.o[1]}"` : ''} aria-label="${esc(f.l)}">`;
    return `<div class="f"><span>${f.l}${hb}</span>${i}</div>`;
  }
  const fields = (c, a) => { a.forEach(f => reg(c, f)); return a.map(f => field(c, f)).join(''); };
  api.fields = fields;
  function card(id) {
    const c = cfg.cards[id], open = id == S.card, dot = c.dot ? `<i class="dt ${c.dot(api) ? 'g' : ''}"></i>` : '';
    if (!open) return `<div class="cd shut">${B('go|' + id, `<span>${dot}${c.n}</span><span aria-hidden="true">⌄</span>`, 'hd', ' aria-expanded="false"')}</div>`;
    const f = all(id, get(id)), a = f.filter(x => !x.adv), v = f.filter(x => x.adv);
    return (c.top ? c.top(api) : '') + `<div class="cd"><h2>${dot}${c.n}</h2>${c.h ? `<p class="so">${c.h}</p>` : ''}${c.info ? api.info(typeof c.info == 'function' ? c.info(api) : c.info) : ''}${fields(id, a)}${v.length ? `<p class="ad">${B('adv|' + id, (S.adv[id] ? '⌃' : '⌄') + ' Advanced', 'b q', ` aria-expanded="${!!S.adv[id]}"`)}</p>` + (S.adv[id] ? fields(id, v) : (v.forEach(x => reg(id, x)), '')) : ''}${c.html ? c.html(api) : ''}${c.b ? `<p class="bs">${c.b.map(b => B(...b)).join('')}</p>` : ''}</div>` + (c.end ? c.end(api) : '');
  }
  const sec = id => app(id).nav.find(n => n[2].includes(id));
  function act(a) {
    const [k, ...r] = a.split('|'), v = r[0];
    if (k == 'tab') { S.tab = v; if (v == 'fp') sayF(); else open(S.card); }
    else if (k == 'go') { S.dlg = ''; S.tab = 'web'; open(v); }
    else if (k == 'adv') S.adv[v] = 1 ^ (S.adv[v] || 0); else if (k == 'advon') { S.tab = 'web'; open(v); S.adv[v] = 1; }
    else if (k == 'set') setv(v, r.slice(1).join('|'));
    else if (k == '?') help(v, r[1]);
    else if (k == 'save') { Object.assign(S.V, S.P); S.P = {}; const h = cfg.saved && cfg.saved(api); S.say = h || [cfg.btn ? cfg.btn[0] : 'Save', 'The settings are stored.', cfg.cards[S.card].p]; }
    else if (k == 'cancel') { S.P = {}; S.say = [cfg.btn ? cfg.btn[1] : 'Cancel', 'The changes are gone.', cfg.cards[S.card].p]; }
    else if (k == 'dlg') { S.dlg = r.join('|'); const d = cfg.dlg[v]; if (d.say) S.say = d.say; }
    else if (k == 'cls') S.dlg = '';
    else if (k == 'unit') { S.unit = v; S.fs = 0; S.fm = null; S.tab = 'fp'; sayF(); }
    else if (k == 'fs') { S.tab = 'fp'; const [u, s] = r.length > 1 ? r : [S.unit, v]; S.unit = u; const i = F().screens.findIndex(x => x.id == s); S.fs = i < 0 ? 0 : i; S.fm = null; sayF(); }
    else if (k == 'fk') { S.tab = 'fp'; key(v); }
    else if (k == 'dark') S.lt = v == '0';
    else if (cfg.act[k]) cfg.act[k](api, ...r);
    paint();
  }
  const open = id => { S.card = id; const c = cfg.cards[id]; S.say = [c.n, c.what || c.h || '', c.p]; };
  function setv(q, v) { S.P[q] = v; if ((q in S.V ? S.V[q] : def(q, q.split('.')[0])) == v) delete S.P[q]; const i = q.indexOf('.'); help(q.slice(0, i), q.slice(i + 1), v); }
  function help(c, k, v) { const f = cfg.cards[c] && (all(c, get(c)).find(x => x.k == k) || FD[c + '.' + k]); if (f) S.say = [f.l + (v != null && f.t != 'w' ? ': ' + v : ''), f.h || 'The manual gives no more about this setting.', f.p || cfg.cards[c].p]; }
  const F = () => cfg.front && cfg.front.units.find(u => u.id == S.unit), sayF = () => { const s = F().screens[S.fs]; S.say = [s.n, s.say, F().p]; };
  function key(id) { const u = F(), n = u.screens.length, d = u.keys.find(x => x[0] == id); if (!d) return; const e = d[2], s = u.screens[S.fs]; if (S.off) { if (e == 'pw') { S.off = 0; S.say = [d[1], 'The unit is on again.', u.p]; } return; } if (e == 'next' || e == 'prev') { S.fs = (S.fs + (e == 'next' ? 1 : n - 1)) % n; S.fm = null; sayF(); } else if (e == 'pw') { S.off = 1; S.say = [d[1], 'The unit is off. Hold the button again to switch it on.', u.p]; } else { const r = s[e]; if (r) { S.fm = r[0]; S.say = [s.n, r[1], u.p]; } else S.say = [d[1], 'The manual gives no action for this button on the ' + s.n + ' screen.', u.p]; } }
  const size = () => { try { parent.postMessage({ sim: { h: document.documentElement.scrollHeight, state: { unit: S.unit, ...(F() ? { fs: F().screens[S.fs].id } : {}), ...(cfg.state ? cfg.state(api) : {}) } } }, '*'); } catch (e) {} };
  function paint() {
    const w = document.getElementById('w'), ae = document.activeElement, af = ae && ae.dataset && (ae.dataset.a || ae.dataset.k); let u;
    if (S.tab == 'fp') { const f = F(), s = f.screens[S.fs]; u = `<div id="fp" class="${f.id}"><div class="sc">${S.off ? '' : S.fm ? `<small>${s.n}</small><b>${S.fm}</b>` : s.lines ? `<pre>${s.lines.join('\n')}</pre>` : `<small>Screen</small><b>${s.n}</b><br>${s.d}`}</div><div class="ks ${f.cls || ''}">${f.keys.map(([i, l, , c, st, al]) => B('fk|' + i, l, c || '', ` style="${st || ''}"${al ? ` aria-label="${al}"` : ''}`)).join('')}</div></div><p>${f.note}</p>`; }
    else {
      const s = sec(S.card), nav = `<nav id="nav"><b>${app(S.card).name}</b>${app(S.card).nav.map((n, i, N) => (n[3] && (!i || N[i - 1][3] != n[3]) ? `<b class="gh">${n[3]}</b>` : '') + B('go|' + n[2][0], n[1], '', n == s ? ' aria-current="page"' : '') + (n == s && !n[3] && !cfg.flat && n[2].length > 1 ? n[2].map(c => B('go|' + c, `<span>${cfg.cards[c].dot ? `<i class="dt ${cfg.cards[c].dot(api) ? 'g' : ''}"></i>` : ''}${cfg.cards[c].n}</span>`, 's' + (c == S.card ? ' on' : ''))).join('') : '')).join('')}<div class="ft">${B('dark|1', '☾', '', on(!S.lt) + ' aria-label="Dark"')}${B('dark|0', '☀', '', on(S.lt) + ' aria-label="Light"')}</div></nav>`;
      let b; if (S.dlg) { const [n, ...r] = S.dlg.split('|'), d = cfg.dlg[n]; b = `<div class="cd dlg" role="dialog" aria-label="${d.n}"><h2>${typeof d.n == 'function' ? d.n(...r) : d.n}<span class="sp"></span>${B('cls', '✕', 'ib', ' aria-label="Close"')}</h2>${d.html(api, ...r)}</div>`; } else b = (cfg.flat ? [S.card] : s[2]).map(card).join('');
      const np = Object.keys(S.P).length;
      u = `<div id="ui" class="td ${S.lt ? '' : 'dk'}${app(S.card).side === 0 ? ' ns' : ''}">${nav}<main id="pg">${b}${np && !cfg.flat ? `<div class="bar"><span class="un">Not saved yet</span><span class="sp"></span>${B('save', cfg.btn ? cfg.btn[0] : '✓ Save', 'b p')}${B('cancel', cfg.btn ? cfg.btn[1] : '✕ Cancel', 'b q')}</div>` : ''}</main>${app(S.card).side === 0 ? '' : `<aside>${cfg.side(api)}</aside>`}</div>`;
    }
    const y = S.say || ['', '', cfg.cards[S.card].p], a = cfg.pages[y[2]];
    w.innerHTML = `<div class="top">${apps.length > 1 ? apps.map(p => B('go|' + p.nav[0][2][0], p.t, '', on(S.tab == 'web' && p == app(S.card)))).join('') : B('tab|web', apps[0].t, '', on(S.tab == 'web'))}${cfg.front ? B('tab|fp', cfg.front.tab, '', on(S.tab == 'fp')) : ''}${S.tab == 'fp' && cfg.front.units.length > 1 ? cfg.front.units.map(x => B('unit|' + x.id, x.n, '', on(x.id == S.unit))).join('') : ''}</div>${u}<div id="say" aria-live="polite"><b>${y[0]}</b>${y[1]} <br><a href="${/^http/.test(a[1]) ? a[1] : G + a[1]}" target="_blank" rel="noopener">Teradek: ${a[0]}</a></div>`;
    if (af) { const e = [...w.querySelectorAll('[data-a],[data-k]')].find(e => (e.dataset.a || e.dataset.k) == af); if (e) e.focus({ preventScroll: true }); }
    size();
  }
  document.body.innerHTML = '<div id="w"></div>'; for (const c in cfg.cards) all(c, get(c)).forEach(f => reg(c, f)); open(S.card);
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b.dataset.a); });
  document.addEventListener('change', e => { if (e.target.dataset.k) { setv(e.target.dataset.k, e.target.value); paint(); } });
  addEventListener('resize', size);
  addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; if (g.act) act(g.act); if (g.go) for (const x of g.go.split(',')) act(x.includes('|') ? x : 'go|' + x); });
  window.__td = { S, act }; paint();
}
