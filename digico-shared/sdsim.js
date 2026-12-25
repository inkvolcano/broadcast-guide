/* The practice screen of the DiGiCo SD guides (menu.html). Needs sdui.js and SDT = { url, page(p), tx:{ key:[title, text, page] }, note }. */
document.head.insertAdjacentHTML('beforeend', `<style>*{box-sizing:border-box;min-width:0}body{margin:0;background:#1b1c1e;color:#f0f2f2;font:16px/1.4 Barlow,Arial,sans-serif}main{padding:14px;display:grid;gap:12px}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}:focus-visible{outline:3px solid #ff9d8c;outline-offset:2px}a{color:#ff9d8c}
.r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.r button{min-height:44px;min-width:44px;border:1px solid #5a5e62;border-radius:5px;background:#2a2c2f;padding:0 12px;font-weight:500}.r button:disabled{opacity:.45;cursor:default}[aria-pressed=true]{border-color:#ff7a66!important;color:#ffb3a6}.r span{color:#b3bcbc;font-size:15px;margin-right:4px}.r output{min-width:86px;text-align:center;font-variant-numeric:tabular-nums}
#wrap{overflow-x:auto;border-radius:6px;background:#000}.x{overflow-x:auto;border-radius:6px}canvas{display:block;width:100%;min-width:680px;height:auto;touch-action:manipulation;cursor:pointer}h1{font:600 22px/1.15 "Barlow Semi Condensed",Barlow,sans-serif;margin:0 0 3px}p{margin:0}.s{color:#b3bcbc;font-size:15px}</style>`);
document.body.innerHTML = `<main><div class="r" id="tabs" role="group" aria-label="What the touch screen shows"></div><div id="wrap"><canvas width="${SD.kit.W * 2}" height="${SD.kit.H * 2}" role="img"></canvas></div><div aria-live="polite"><h1 id="n"></h1><p id="w"></p></div><div class="r" id="lf" role="group" aria-label="LCDs above the faders"></div><div class="x"><canvas id="lcd" width="2160" height="150" role="img" aria-label="Twelve small LCDs above the faders"></canvas></div><div class="r" id="turn" role="group" aria-label="Touch-Turn knob"></div><div class="r" id="qs" role="group" aria-label="Quick select keys"></div><div class="r" id="bk" role="group" aria-label="Bank keys"></div><div class="r" id="sn" role="group" aria-label="Snapshot keys"></div><p class="s">${SDT.note}</p></main>`;
const $ = s => document.querySelector(s); let st = SD.clone(), say = null, hits = []; const side = () => SD.cfg.secs.includes(st.scr) ? st.scr : SD.cfg.secs.length > 2 ? 'C' : 'L', cv = $('#wrap canvas');
const link = p => [].concat(p).map((q, i, l) => SDT.href ? `<a href="${SDT.href(q)}" target="_blank" rel="noopener">${SDT.label(q, i && (l[i - 1] > 1000) == (q > 1000))}</a>` : `<a href="${SDT.url}#page=${SDT.page ? SDT.page(q) : q}" target="_blank" rel="noopener">${i ? q : 'manual, page ' + q}</a>`).join(', ');
const SEC = SDT.sec || (SD.cfg.secs.length > 2 ? { L: 'Left section', C: 'Centre section', R: 'Right section', M: 'Master screen' } : { L: 'Left section', R: 'Right section', M: 'Master screen' }), SHORT = SDT.sec ? k => SDT.bn?.[k] || SEC[k] : k => ({ L: 'Left', C: 'Centre', R: 'Right' })[k], QS = { gain: 'Gain', lpf: 'Low-pass', hpf: 'High-pass', comp: 'Comp', gate: 'Gate', aux: 'Aux', pan: 'Pan' };
function text() {
  if (say) return say; const top = st.open.at(-1), P = SD.PG[top]; if (P) return [P.t, SDT.txt?.[top] ?? P.say, SDT.pg?.[top] ?? P.p];
  if (SDT.tx['scr' + st.scr]) return SDT.tx['scr' + st.scr]; return st.scr == 'M' ? SDT.tx.master : SDT.tx.strips(SD.name(st.sel), st);
}
function draw() {
  const c = cv, [n, d, p] = text(), B = (a, t, on, dis) => `<button data-a="${a}" aria-pressed="${!!on}"${dis ? ' disabled' : ''}>${t}</button>`;
  SD.fit?.(c, st); hits = SD.draw(c.getContext('2d'), c.width, c.height, st); c.setAttribute('aria-label', SEC[st.scr] + ': ' + n);
  $('#n').textContent = n; $('#w').innerHTML = d + ' ' + link(p);
  $('#tabs').innerHTML = Object.keys(SEC).map(k => B('scr:' + k, SEC[k], st.scr == k)).join('');
  const can = SD.canTurn(st); $('#turn').innerHTML = '<span>Touch-Turn:</span>' + B('turn:-1', '−', 0, !can) + `<output>${can ? SD.ttv(st) || 'ready' : 'touch a pot'}</output>` + B('turn:1', '+', 0, !can);
  $('#qs').innerHTML = ((SD.cfg.big && !SD.cfg.sd5) || SD.cfg.rows ? '<span>Aux rows:</span>' : '<span>Quick select:</span>' + Object.keys(QS).map(k => B('qs:' + k, QS[k], st.qs == k)).join('')) + B('scroll:-1', 'Scroll up') + B('scroll:1', 'Scroll down') + B('fn2', '2nd function', st.fn2);
  $('#bk').innerHTML = SD.cfg.secs.map(s => `<span>${SHORT(s)} banks:</span>` + SD.cfg.banks[s].map((b, i) => b[0] || (SD.cfg.secs.length < 3 && !SD.cfg.q) ? B(`bank:${s}:${i}`, b[0], st.bank[s] == i) : '').join('')).join('');
  $('#sn').innerHTML = '<span>Snapshots:</span>' + B('snf:-1', 'Previous') + B('snf:1', 'Next') + B('snf:0', 'Fire');
  const sd = side(), lc = $('#lcd'); SDL.row(lc.getContext('2d'), 2160, 150, st, sd); $('#lf').innerHTML = `<span>LCDs, ${SDT.sec ? SHORT(sd) : SHORT(sd).toLowerCase() + ' section'}:</span>` + B('lcdf', 'LCD function', SDL.mode(st, sd) == 'menu');
  parent.postMessage({ sim: { h: $('main').offsetHeight + 2, state: JSON.parse(JSON.stringify(st)) } }, '*');
}
function act(a, fy) {
  say = null; for (const s of String(a).split('+')) { const [k, v] = s.split(':'); if (k == 'lcdf') { if (v) { st.join = null; st.lf = { ...Object.fromEntries(SD.cfg.secs.map(k => [k, 'SOLO'])), ...st.lf, [side()]: v.replace('_', ' ').replace('_', ' ') }; } else SDL.key(st, side()); const m = SDL.mode(st, side()); say = SDT.lf[m]; } else if (k == 'lcdk') say = SDT.lf[SDL.press(st, side(), +v)] || null; else if (k == 'say') { const P = SD.PG[v]; say = SDT.tx[v] || (P && [P.t, P.say, SDT.pg?.[v] ?? P.p]) || null; if (!say) console.error('no text for ' + s); } else { if (k == 'snf' && st.open.at(-1) != 'snap') SD.press(st, 'tp:snap'); SD.press(st, s, fy); } }
  draw();
}
cv.onclick = e => { const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * SD.kit.W, y = (e.clientY - b.top) / b.height * SD.kit.H, h = hits.filter(h => x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h).at(-1); if (h) act(h.a, (y - h.y) / h.h); };
$('#lcd').onclick = e => { const b = e.currentTarget.getBoundingClientRect(); act('lcdk:' + Math.min(11, Math.floor((e.clientX - b.left) / b.width * 12))); };
document.addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (a) act(a); });
addEventListener('message', e => { if (e.source != parent) return; const a = e.data?.guide?.act || e.data?.guide?.go; if (!a) return; if (/^xa/.test(a)) { const s = st.sn; st = SD.clone(); st.sn = s; } act(a); });
addEventListener('resize', draw); document.fonts?.ready.then(draw); draw();
