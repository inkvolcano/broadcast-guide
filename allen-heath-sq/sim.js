/* Working copy of an Allen & Heath touchscreen: takes the taps, keys and knob turns. Used by the menu.html of each console.
   Sim({ M: AH.make(...), name, groups: { id: name }, keys: [[act, label, what]...], knob, maker, page: n => link, bar: { key: text }, noTurn, lib: { screen: screen } })
   Talks to the guide page: gets {guide:{act}} and {guide:{go}}, sends {sim:{h,state}}. */
function Sim(C) {
  const css = `*{box-sizing:border-box;min-width:0}body{margin:0;background:#26282b;color:#eef1f3;font:16px/1.4 Barlow,Arial,sans-serif}main{padding:12px;display:grid;gap:10px}
button,select,input{font:inherit;color:inherit}button{cursor:pointer;touch-action:manipulation;border:0;border-radius:5px;background:#4b5156;min-height:44px;padding:6px 10px;font-weight:600;font-size:15px}
:focus-visible{outline:3px solid #7fd6e8;outline-offset:2px}h1{font:600 20px/1.1 "Barlow Semi Condensed",Barlow,sans-serif;margin:0}p{margin:0}a{color:#8fdcec}
label{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:center}select{width:100%;min-height:44px;background:#14181b;border:1px solid #6d767c;border-radius:5px;padding:0 8px}
#pic{border:6px solid #0f1011;border-radius:6px;overflow-x:auto;line-height:0;background:#000}#in{position:relative;min-width:${C.min || 620}px}#in canvas{width:100%;display:block}
#hot button{position:absolute;background:none;min-height:0;padding:0;border-radius:3px}#hot button:hover{box-shadow:inset 0 0 0 2px #fffa}#hot .pick{box-shadow:inset 0 0 0 3px #7fd6e8}
#keys{display:flex;flex-wrap:wrap;gap:4px}#keys button{flex:1 1 92px;font-size:14px;padding:4px 6px;line-height:1.15}#keys [aria-pressed=true]{background:#1f9c78;color:#fff}
#info{background:#33383c;border-radius:5px;padding:12px;display:grid;gap:8px}#info small{color:#bac3c8}.op{display:flex;flex-wrap:wrap;gap:4px}.op [aria-pressed=true]{background:#e4f4f8;color:#0b1b24}
.val{display:grid;grid-template-columns:48px 1fr 48px;gap:6px;align-items:center;text-align:center}.val button{background:#14181b;font-size:20px;padding:0}.val b{font-size:18px}.val input{grid-column:1/4;width:100%;height:28px;accent-color:#7fd6e8}
details{background:#1f2326;border-radius:5px;padding:4px 12px}summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}.li{display:flex;flex-wrap:wrap;gap:4px;padding-bottom:10px}.li button{font-size:14px;font-weight:500;background:#3b4247}`;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  document.body.innerHTML = `<main><label><b>Screen</b><select id="pick"></select></label><div id="pic"><div id="in"><canvas></canvas><div id="hot"></div></div></div><div id="keys" role="group" aria-label="Keys on the console"></div><section id="info" aria-live="polite"></section><details id="more"><summary>Everything on this screen</summary><div class="li"></div></details></main>`;
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';'), { M } = C, { SCR } = M; let W = 0, H = 0;
  const cv = $('canvas'), g = cv.getContext('2d'), st = M.start(), hist = []; let pick = null, msg = '', hot = [];
  const ids = Object.keys(SCR).filter(i => i[0] != '$'), NO = SCR.$no || {}, S = () => SCR[st.scr], item = k => S().it[k] || S().it[AH.base(k)];
  const val = (k, d) => { const v = st.val[st.scr + '/' + k]; if (v !== undefined) return v; if (d !== undefined) return d; const q = (item(k) || [])[2]; return Array.isArray(q) ? (q.find(o => o[0] == '*') || '').slice(1) : q == 'sw!' ? true : q == 'sw' ? false : q && q.r ? q.d : undefined; };
  const put = (k, v) => { st.val[st.scr + '/' + k] = v; }, num = q => q && typeof q == 'object' && q.r;
  const pages = p => 'Manual: ' + [].concat(p).map(n => `<a href="${esc(C.page(n))}" target="_blank" rel="noopener">${esc(C.plab ? C.plab(n) : 'page ' + n)}</a>`).join(', ');
  function open(id, back) { if (!SCR[id]) return; if (!back && id != st.scr) hist.push(st.scr); if (hist.length > 30) hist.shift(); st.scr = id; st.foc = ''; pick = null; }
  const say = (n, t, p) => { pick = null; st.foc = ''; msg = { n, t, p }; };
  function tap(h) {
    msg = ''; const k = h.k, b = AH.base(k);
    if (k.startsWith('tab:n:')) { const n = NO[k.slice(6)]; return n ? say(n[0], n[1] + ' ' + (C.noPic || 'The manual has no picture of this page, so it is not drawn here.'), n[2]) : 0; }
    if (k.startsWith('tab:')) return k.slice(4) == st.scr ? 0 : SCR[k.slice(4)] ? open(k.slice(4)) : say(h.l || 'This page', C.noPic || 'The manual has no picture of this page, so it is not drawn here.', S().p);
    if (k == 'close') { open(hist.pop() || M.start().scr, 1); return; }
    const t = item(k);
    if (C.bar && C.bar[k] && !t) return say(...C.bar[k]);
    if (k == 'apply') { pick = null; return say(t ? t[0] : 'Apply', (t ? t[1] : 'Uses the changes you made on this screen.')); }
    if (k == 'cancel') { for (const x in st.val) if (x.startsWith(st.scr + '/')) delete st.val[x]; return say(t ? t[0] : 'Cancel', t ? t[1] : 'Drops the changes. The values are back as they were.'); }
    if (!t) return h.l && say(h.l, '', S().p);
    const q = t[2]; pick = { k, d: h.d, l: h.l }; st.foc = '';
    if (typeof q == 'string' && q.startsWith('go:')) return open(q.slice(3));
    if (q == 'fxslot') { const go = (C.slots || {})[h.set]; if (go) return open(go); return say('FX slot ' + (h.set + 1), 'Opens this effect unit. The manual shows the pictures of other units only, so this one is not drawn here.', S().p); }
    if (q == 'patch') { if (val('patch')) put(k, !val(k, h.d)); else if (SCR.sockpop && st.scr == 'ipatch') return open('sockpop'); else msg = 'Switch Patch on first. Then a touch makes or removes a connection.'; return; }
    if (h.set !== undefined) { put(k, h.set); return; }
    if (q == 'sw' || q == 'sw!') { put(k, !val(k, h.d)); return; }
    if (num(q)) st.foc = k;
  }
  function turn(n) { if (!pick || !num((item(pick.k) || [])[2])) { msg = `First touch a value on the screen that has a bar. Then this knob changes it.`; return; } const q = item(pick.k)[2], v = val(pick.k, pick.d); st.foc = pick.k; if (typeof v != 'number') return; put(pick.k, AH.at(q, Math.min(1, Math.max(0, AH.pos(q, v) + n * .02)))); }
  function info() {
    const s = S(); let h = '';
    if (msg && msg.n) h += `<h1>${esc(msg.n)}</h1>${msg.t ? `<p role="status">${esc(msg.t)}</p>` : ''}<small>${pages(msg.p || s.p)}</small>`; else {
      if (msg) h += `<p role="status"><b>${esc(msg)}</b></p>`;
      if (pick) {
        const t = item(pick.k), q = t[2], v = val(pick.k, pick.d), sub = pick.l && pick.l != t[0] ? pick.l : pick.k.includes('#') ? pick.k.split('#')[1] : '';
        h += `<h1>${esc(t[0])}${sub && /^[\x20-\x7e]+$/.test(sub) && !t[0].includes(sub) ? ': ' + esc(sub) : ''}</h1><p>${esc(t[1])}</p>`;
        if (Array.isArray(q)) h += `<div class="op">${q.map(o => o.replace('*', '')).filter(Boolean).map(o => `<button data-v="${esc(o)}" aria-pressed="${v == o}">${esc(o)}</button>`).join('')}</div>`;
        else if (q == 'sw' || q == 'sw!') h += `<div class="op"><button data-sw="1" role="switch" aria-checked="${!!v}" aria-pressed="${!!v}">${v ? 'On' : 'Off'}</button></div>`;
        else if (num(q) && typeof v == 'number') h += `<div class="val"><button data-t="-1" aria-label="Lower">−</button><b>${esc(AH.show(q, v) || Math.round(AH.pos(q, v) * 100) + '%')}</b><button data-t="1" aria-label="Higher">+</button><input type="range" min="0" max="1" step=".002" value="${AH.pos(q, v)}" aria-label="${esc(t[0])}"></div>${q.nor ? '<small>The manual gives no range for this value. The slider only shows that it can change.</small>' : `<small>Range in the manual: ${esc(AH.show(q, q.r[0]))} to ${esc(AH.show(q, q.r[1]))}</small>`}`;
      } else h += `<h1>${esc(s.n)}</h1><p>${esc(s.what)}</p>${s.warn ? `<p><b>Watch out.</b> ${esc(s.warn)}</p>` : ''}<p><b>To open it:</b> ${esc(s.at)}.</p>`;
      h += `<small>${pages(s.p)}</small>`; }
    $('#info').innerHTML = h;
  }
  function paint() { const s = S(), w = s.w || M.w || 800, h = s.h || M.h || 480; if (w != W || h != H) { W = w; H = h; const z = w > 800 ? 1.5 : 2; cv.width = W * z; cv.height = H * z; } hot = []; M.draw(g, cv.width, st, hot); }
  function draw(foc) {
    paint(); const act = document.activeElement?.dataset?.h;
    $('#hot').innerHTML = hot.map((h, i) => { const t = item(h.k); return `<button data-h="${i}" class="${pick && pick.k == h.k && (h.set === undefined || val(h.k, h.d) == h.set) ? 'pick' : ''}" style="left:${h.x / W * 100}%;top:${h.y / H * 100}%;width:${h.w / W * 100}%;height:${h.h / H * 100}%" aria-label="${esc((t ? t[0] + (h.l && h.l != t[0] ? ': ' + h.l : '') : h.l || h.k.replace(/^tab:/, '')).replace(/\s+/g, ' '))}"></button>`; }).join('');
    if (act != null && foc) $(`#hot [data-h="${act}"]`)?.focus({ preventScroll: true });
    $('#pick').value = st.scr; info();
    $('#keys').innerHTML = C.keys.map(([a, l, on]) => `<button data-a="${a}"${on ? ` aria-pressed="${[].concat(on).includes(S().g)}"` : ''}>${esc(l)}</button>`).join('');
    $('#more .li').innerHTML = Object.entries(S().it).filter(([k, t]) => t).map(([k, t]) => `<button data-i="${esc(k)}">${esc(t[0])}</button>`).join('') || 'Nothing to change on this screen.'; post();
  }
  const post = () => parent.postMessage({ sim: { h: $('main').offsetHeight + 2, state: JSON.parse(JSON.stringify(st)) } }, '*');
  function key(a) { msg = ''; let m; if (m = /^turn(-?1)$/.exec(a)) turn(+m[1]); else if (a == 'lib') { const L = C.lib[st.scr]; if (L) open(L); else say('Library', 'The Library key lights when the screen on show has a library. For this screen the manual shows no library picture.', C.libPage); } else if (a == 'fn') { const h = hot.find(x => x.k == 'fn'); h ? tap(h) : say('Fn', 'This screen has no page behind the Fn key. When it has one, its name stands at the bottom left.', S().p); } else if (/^model-/.test(a)) { st.model = a.slice(6); } else { const x = a.split('/'); if (SCR[x[0]]) { open(x[0]); if (x[1] && item(x[1])) { pick = { k: x[1] }; if (num(item(x[1])[2])) st.foc = x[1]; } } } draw(); }
  $('#pick').innerHTML = Object.entries(C.groups).map(([gr, n]) => `<optgroup label="${esc(n)}">${ids.filter(i => SCR[i].g == gr).map(i => `<option value="${i}">${esc(SCR[i].n)}</option>`).join('')}</optgroup>`).join('');
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset, keep = s => $(s)?.focus({ preventScroll: true });
    if (d.h != null) { tap(hot[d.h]); draw(1); } else if (d.a) { key(d.a); keep(`[data-a="${d.a}"]`); } else if (d.t) { msg = ''; turn(+d.t); draw(); keep(`[data-t="${d.t}"]`); }
    else if (d.v != null) { put(pick.k, d.v); draw(); keep(`[data-v="${CSS.escape(d.v)}"]`); } else if (d.sw) { put(pick.k, !val(pick.k, pick.d)); draw(); keep('[data-sw]'); }
    else if (d.i) { msg = ''; const h = hot.find(x => x.k == d.i) || hot.find(x => AH.base(x.k) == d.i); pick = { k: h ? h.k : d.i, d: h && h.d }; st.foc = num(item(d.i)[2]) ? pick.k : ''; draw(); $('#info').scrollIntoView({ block: 'nearest' }); }
  });
  document.addEventListener('input', e => { if (e.target.type == 'range' && pick) { const q = item(pick.k)[2]; put(pick.k, AH.at(q, +e.target.value)); st.foc = pick.k; $('.val b').textContent = AH.show(q, val(pick.k)) || Math.round(e.target.value * 100) + '%'; paint(); post(); } });
  $('#pick').addEventListener('change', e => { msg = ''; open(e.target.value); draw(); }); $('#more').addEventListener('toggle', post);
  addEventListener('message', e => { if (e.source != parent) return; const q = e.data && e.data.guide; if (!q) return; if (q.act) key(q.act); if (q.go) key(q.go); });
  addEventListener('resize', post); draw(); document.fonts?.ready.then(() => draw());
}
