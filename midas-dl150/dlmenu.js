/* Working copy of the two-line display menus of the DL150 series and the DL231. Used by menu.html of both guides.
   DLMenu({ manual, def, defPage, defText, root, vals }). A node = { t: top line, items: [{ n: bottom line, p, w, node, stop }], val, mark, said }.
   val = name of the setting; mark = 'flash' or 'star' shows options that are not the present one; said(i) = the messages after SELECT; back = 1: SELECT goes one level up. */
function DLMenu(M) {
  let model = '', stack = [], msg = null, timer = 0, hint = ''; const V = { ...M.vals }, $ = s => document.querySelector(s);
  const doc = p => `<a href="${M.manual.url}#page=${p + (M.manual.offset || 0)}" target="_blank" rel="noopener">Manual, page ${p}</a>`;
  const top = () => stack[stack.length - 1], open = (node, i) => stack.push({ node, i: i ?? (node.val ? V[node.val] : 0) });
  function now() {
    if (msg) return { l: msg.l, h: 'Saving', w: msg.w, p: msg.p };
    if (!stack.length) return { l: M.def(model, V), h: 'Default screen', w: hint || M.defText, p: M.defPage };
    const { node, i } = top(), it = node.items[i], off = node.val && i != V[node.val] && !it.none; let n = it.n;
    if (off && node.mark == 'star') n = n.length > 14 ? n + '*' : n.padEnd(15) + '*';
    return { l: [node.t, n], fl: off && node.mark == 'flash', h: it.h || node.h || it.n, w: hint || it.w || node.w || '', p: it.p || node.p };
  }
  function draw() {
    const s = now(), f = document.activeElement?.dataset?.a, key = (a, t, l) => `<button data-a="${a}" aria-label="${l}">${t}</button>`;
    $('#m').innerHTML = `<div class="top"><canvas id="c" width="1000" height="236" role="img" aria-label="Display: ${s.l.join(', ')}${s.fl ? ' (flashing)' : ''}"></canvas><div class="keys">${key('menu', 'MENU', 'Menu')}${key('up', '↑', 'Up')}${key('select', 'SELECT', 'Select')}${key('down', '↓', 'Down')}</div></div>
      <div class="row"><button data-a="hold">Hold MENU for 2 seconds</button></div><div aria-live="polite"><h1>${s.h}</h1><p>${s.w} ${s.p ? doc(s.p) : ''}</p></div>`;
    if (f) $(`[data-a="${f}"]`)?.focus({ preventScroll: true });
    const c = $('#c'); dlLcd(c.getContext('2d'), c.width, c.height, s.l, s.fl);
    parent.postMessage({ sim: { h: $('#m').offsetHeight + 30, state: { l: s.l, fl: !!s.fl } } }, '*');
  }
  const ACT = {
    hold() { if (!stack.length) open(M.root, 0); },
    menu() { if (stack.length) stack.pop(); else hint = 'A short press does nothing here. Hold MENU for about two seconds to open the menu.'; },
    up() { move(-1); }, down() { move(1); },
    select() {
      if (!stack.length) return; const { node, i } = top(), it = node.items[i];
      if (it.node) return open(it.node); if (it.stop) { hint = it.stop; return; } if (node.back) { stack.pop(); return; }
      if (node.val) { const ch = !it.none && i != V[node.val]; if (!it.none) V[node.val] = i; if (ch && node.said) say(node.said(it.n), () => { if (!node.stay) stack.pop(); }); else if (!node.stay) stack.pop(); }
    },
  };
  function move(d) { if (!stack.length) return; const t = top(), n = t.node.items.length; t.i = t.node.wrap === 0 ? Math.max(0, Math.min(n - 1, t.i + d)) : (t.i + d + n) % n; }
  function say(list, done) { const p = top().node.items[top().i].p || top().node.p; const next = i => { if (i == list.length) { msg = null; done(); } else { msg = { l: list[i], w: 'The unit shows this for a moment.', p }; timer = setTimeout(() => { next(i + 1); draw(); }, 1100); } }; next(0); }
  function act(a) { if (msg) return; hint = ''; ACT[a]?.(); draw(); }
  function go(t) { clearTimeout(timer); msg = null; hint = ''; const [m, ...p] = t.split('/'); if (m != 'x') { model = m; stack = []; } if (p.length) { stack = []; if (p[0] != 'def') { open(M.root, +p[0]); p.slice(1).forEach(v => { const n = top().node.items[top().i].node; if (n) open(n, v == '' ? undefined : +v); }); } } draw(); }
  document.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) act(a); });
  addEventListener('message', e => { const g = e.data?.guide; if (g?.go) go(g.go); if (g?.act) act(g.act); });
  addEventListener('resize', () => parent.postMessage({ sim: { h: $('#m').offsetHeight + 30 } }, '*'));
  document.fonts?.ready?.then(draw); go(location.hash.slice(1) || M.first);
}
