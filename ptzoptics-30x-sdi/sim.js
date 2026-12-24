/* Working copy of the remote control (page 8) and the on-screen menu (pages 32 to 35). */
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const $ = i => document.getElementById(i), M = PTZ_MENU, TOP = Object.keys(M), cv = $('cv'), cx = cv.getContext('2d');
const values = () => Object.fromEntries(TOP.map(k => [k, M[k].rows.map(r => r[1])]));
const FRESH = () => ({ on: 1, pan: 0, tilt: 0, zoom: 1, mf: 0, blur: 0, menu: '', row: 0, v: values(), pre: {}, ir: 1, sel: 1 });
let S = FRESH(), buf = [], frozen = null, fzT = 0;
const val = (pg, name, set) => { const i = M[pg].rows.findIndex(r => r[0] == name); if (set !== undefined) S.v[pg][i] = set; return S.v[pg][i]; };

/* ---------- the remote, traced from the drawing on page 8 ---------- */
{ const NS = 'http://www.w3.org/2000/svg', rc = $('rc'); let h = '<rect x="160" y="44" width="544" height="1963" fill="#fff" stroke="#8d979b" stroke-width="3"/><circle cx="597" cy="146" r="12" fill="none" stroke="#16181a" stroke-width="3.4"/>';
  const t = (x, y, s, v, c = '', o = '') => `<text x="${x}" y="${y}" font-size="${s}" class="${c}" ${o}>${v}</text>`, line = d => `<path d="${d}" fill="none" stroke="#16181a" stroke-width="3.4"/>`;
  const key = (k, name, shape, inner = '', c = '') => `<g data-k="${k}" class="${c}" tabindex="0" role="button" aria-label="${name}">${shape}${inner}</g>`, box = (x, y, w, hh) => `<rect class="f" x="${x}" y="${y}" width="${w}" height="${hh}"/>`, poly = p => `<polygon class="f" points="${p}"/>`;
  h += key('pw', 'Standby', box(223, 113, 122, 63), '<path d="M273 135.500a17 17 0 1 0 22 0" fill="none" stroke="#fff" stroke-width="7"/><path d="M284 124v24" stroke="#fff" stroke-width="7"/>', 'c red');
  h += line('M294 211H213V288H651V211H570') + t(432, 222, 30, 'CAMERA SELECT'); [1, 2, 3, 4].forEach((n, i) => h += key('c' + n, 'Camera select ' + n, box(224 + i * 110.4, 234, 84, 42), t(266 + i * 110.4, 266, 30, n)));
  h += t(284, 316, 30, 'STD', 'bl') + t(431, 316, 30, 'REV', 'bl'); ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].forEach((n, i) => { const x = 224 + i % 3 * 148, y = 321.500 + Math.floor(i / 3) * 88.300; h += key(n, n == '*' ? 'Star' : n == '#' ? 'Hash' : n, box(x, y, 119, 59), n == '*' ? `<path d="M${x + 60} ${y + 13}v34M${x + 45} ${y + 21.5}l30 17M${x + 75} ${y + 21.5}l-30 17" stroke="#16181a" stroke-width="5"/>` : t(x + 59.500, y + 44, 40, n)); });
  ['red', 'grn', 'org', 'blu'].forEach((c, i) => h += key('f' + (i + 1), 'F' + (i + 1), box(223 + i * 110.400, 674, 86, 63), t(266 + i * 110.400, 717, 34, 'F' + (i + 1), 'w'), 'c ' + c));
  h += '<path d="M584 754v16l16-8zM604 754v16M611 754v16" fill="#16181a" stroke="#16181a" stroke-width="3.4"/><g transform="translate(0 -5)">';
  h += key('preset', 'Preset', poly('225,858 370,858 225,1003'), t(290, 884, 27, 'PRESET')) + key('reset', 'Reset', poly('493,858 638,858 638,1003'), t(579, 884, 27, 'RESET')) + key('ret', 'Return', poly('225,1127 370,1272 225,1272'), '<path d="M246 1229h12a13 13 0 0 1 0 28h-15" fill="none" stroke="#16181a" stroke-width="7"/><path d="M233 1229l18-10v20z" fill="#16181a"/>') + key('menu', 'Menu', poly('638,1127 638,1272 493,1272'), t(586, 1258, 27, 'MENU'));
  h += key('up', 'Up', poly('413,858 450,858 533,941 486,988 377,988 330,941'), '<path d="M432 903l24 41h-48z"/>') + key('down', 'Down', poly('377,1142 486,1142 533,1189 450,1272 413,1272 330,1189'), '<path d="M432 1227l24-41h-48z"/>') + key('left', 'Left', poly('308,963 355,1010 355,1120 308,1167 225,1084 225,1046'), '<path d="M270 1065l41-24v48z"/>') + key('right', 'Right', poly('555,963 638,1046 638,1084 555,1167 508,1120 508,1010'), '<path d="M592 1065l-36-24v48z"/>') + key('home', 'Home, also Enter', box(384, 1018, 95, 95), t(431.500, 1075, 28, 'HOME'));
  h += '</g><g transform="translate(0 52)">' + t(284, 1325, 28, 'SLOW') + t(432, 1326, 32, 'ZOOM') + t(579, 1325, 28, 'FAST') + line('M337 1315h40M491 1315h40'); for (const [x, c, n] of [[225, 'zs', 'slow'], [521, 'zf', 'fast']]) { h += key(c + '+', 'Zoom in, ' + n, box(x, 1340, 118, 101), `<path d="M${x + 59} 1364v47M${x + 35.500} 1387.500h47" stroke="#16181a" stroke-width="8"/>`) + key(c + '-', 'Zoom out, ' + n, box(x, 1441, 118, 101), `<path d="M${x + 38} 1506h42" stroke="#16181a" stroke-width="10"/>`) + `<rect x="${x + 32}" y="1424" width="54" height="50" fill="#fff" pointer-events="none"/><circle cx="${x + 67}" cy="1445" r="13" fill="none" stroke="#16181a" stroke-width="4" pointer-events="none"/><path d="M${x + 57} 1455l-19 18" stroke="#16181a" stroke-width="7" pointer-events="none"/>`; }
  h += '</g><g transform="translate(0 58)">' + t(266, 1592, 28, 'L/R SET', 'bl') + t(431, 1592, 28, 'BACKLIGHT') + t(606, 1592, 28, 'P/T RST') + key('lr', 'L/R set', box(225, 1600, 83, 47)) + key('bl', 'Backlight', box(336, 1600, 192, 47)) + key('pt', 'P/T reset', box(556, 1600, 83, 47));
  h += '</g><g transform="translate(0 51)">' + line('M377 1687v-15h220v15M487 1672v10M266 1744v14h95M503 1758h94v-14') + t(431, 1770, 29, 'FOCUS'); [['auto', 'AUTO', 26], ['far', 'FAR', 26], ['near', 'NEAR', 26], ['manual', 'MANUAL', 20]].forEach(([k, n, s], i) => h += key(k, 'Focus ' + n.toLowerCase(), box(225 + i * 110.400, 1690, 83, 48), t(266.500 + i * 110.400, 1723, s, n)));
  rc.innerHTML = h + '</g>'; }

/* ---------- picture ---------- */
function paint() {
  const W = 1280, H = 720; cx.setTransform(1, 0, 0, 1, 0, 0); cx.filter = 'none';
  if (!S.on) { cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); }
  else if (frozen) cx.drawImage(frozen, 0, 0);
  else { const f = W / (60.7 - (60.7 - 3.36) * (S.zoom - 1) / 19), X = a => W / 2 + (a - S.pan) * f, Y = a => H / 2 - (a - S.tilt) * f;
    if (val('Image', 'Flip-H') == 'On') { cx.translate(W, 0); cx.scale(-1, 1); } if (val('Image', 'Flip-V') == 'On') { cx.translate(0, H); cx.scale(1, -1); }
    cx.filter = (val('Image', 'B&W-Mode') == 'On' ? 'grayscale(1) ' : '') + (S.blur ? `blur(${S.blur * 5}px)` : '') || 'none'; cx.fillStyle = '#25424c'; cx.fillRect(-40, -40, W + 80, H + 80); cx.fillStyle = '#4c4a3f'; cx.fillRect(-40, Math.max(-40, Y(0)), W + 80, H * 9);
    cx.strokeStyle = 'rgba(255,255,255,.22)'; cx.lineWidth = 2; cx.beginPath(); for (let a = -210; a <= 210; a += 10) { cx.moveTo(X(a), -40); cx.lineTo(X(a), H + 40); } for (let a = -50; a <= 130; a += 10) { cx.moveTo(-40, Y(a)); cx.lineTo(W + 40, Y(a)); } cx.stroke();
    for (let a = -210; a <= 210; a += 30) for (let b = -30; b <= 120; b += 30) { const r = 5 * f, x = X(a), y = Y(b); if (x < -r || x > W + r || y < -r || y > H + r) continue; cx.fillStyle = `hsl(${(a + 210) * 1.7 + b} 55% 58%)`; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); cx.fillStyle = '#10181b'; cx.beginPath(); cx.arc(x, y, r * .35, 0, 7); cx.fill(); } }
  const o = $('osd'); o.hidden = !(S.on && S.menu); if (!o.hidden) { o.innerHTML = ''; const put = (a, b, on) => { const d = document.createElement('div'); if (on) { const i = document.createElement('i'); i.textContent = '▶'; d.append(i); } for (const x of [a, b]) { const s = document.createElement('span'); s.textContent = x ?? ''; d.append(s); } o.append(d); }, hd = document.createElement('h3'), P = M[S.menu]; hd.textContent = P ? P.title : 'MENU'; o.append(hd);
    if (!P) { TOP.forEach((n, i) => put(n, '', i == S.row)); put('[Home] Enter'); put('[Menu] Exit'); }
    else { rows().forEach(i => put(P.rows[i][0], S.v[S.menu][i], i == S.row)); if (!P.confirm) put('▲▼ Select Item'); put('◀▶ Change Value'); if (P.confirm) put('[Home] OK'); put('[Menu] Back'); } }
  $('fz').hidden = !(S.on && fzT); $('fz').textContent = frozen ? 'Freeze' : 'Unfreeze'; $('st').textContent = S.on ? `Pan ${S.pan}°, tilt ${S.tilt}°, ${S.zoom <= 1 ? 'widest view' : S.zoom >= 20 ? 'fully zoomed in' : 'zoomed in'}, focus ${S.mf ? 'by hand' : 'automatic'}. Remote set to camera ${S.sel}, camera address ${S.ir}.` : 'Standby.';
  document.querySelectorAll('#rc .held').forEach(e => e.classList.remove('held')); buf.forEach(k => $('rc').querySelector(`[data-k="${CSS.escape(k)}"]`)?.classList.add('held'));
}
const rows = () => { const P = M[S.menu]; return P.modes && !P.pictured.includes(S.v[S.menu][P.by]) ? [P.by] : P.rows.map((r, i) => i); };
function say(b, t, ...p) { const d = $('say'); d.innerHTML = ''; const x = document.createElement('b'), y = document.createElement('span'), l = document.createElement('div'); x.textContent = b; y.textContent = t; d.append(x, y, l); for (const n of p) { const a = document.createElement('a'); a.href = PTZ_URL + '#page=' + (n + PTZ_OFF); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Manual, page ' + n; l.append(a); } }
const post = () => parent.postMessage({ sim: { h: $('w').offsetHeight + 4, state: { ptz: { pan: S.pan, tilt: S.tilt } } } }, '*');
const OP = o => o.length > 8 ? `${o[0]} to ${o[o.length - 1]}` : o.join(', ');
function tellRow(extra = '') { const P = M[S.menu]; if (S.menu == 'main') { const n = TOP[S.row]; return say(n, 'Press [HOME] to open this page.', 32); }
  const r = P.rows[S.row], v = S.v[S.menu][S.row], md = P.modes && S.row == P.by && P.modes[v]; say(r[0] + (v == null ? '' : ': ' + v), (md ? `The manual does not picture this page with ${v}. It says these settings work there: ${md}.` : r[3] + (r[5] ? ` The manual does not picture this page. It lists: ${r[5]}.` : r[2] ? ` Options: ${r[0] == 'Sharpness' || r[0] == 'NR3D-Level' ? r[2][0] + ', or ' + OP(r[2].slice(1)) : OP(r[2])}.` : '')) + extra, r[4] || P.p); }
function change(d) { const P = M[S.menu], r = P?.rows[S.row]; if (!r) return tellRow(); if (!r[2]) return tellRow(); const o = r[2], i = o.indexOf(S.v[S.menu][S.row]); S.v[S.menu][S.row] = o[i < 0 ? 0 : (i + d + o.length) % o.length]; if (r[0] == 'Image Freeze') freeze(S.v[S.menu][S.row] == 'On'); tellRow(); }
function freeze(on, quiet) { clearTimeout(fzT); fzT = 0; val('P/T/Z', 'Image Freeze', on ? 'On' : 'Off'); if (on) { frozen = null; const m = S.menu; paint(); S.menu = m; frozen = document.createElement('canvas'); frozen.width = 1280; frozen.height = 720; frozen.getContext('2d').drawImage(cv, 0, 0); fzT = setTimeout(() => { fzT = 0; paint(); }, 5000); } else { if (frozen && !quiet) fzT = setTimeout(() => { fzT = 0; paint(); }, 5000); frozen = null; } }
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- keys ---------- */
const COMBO = {
  '*#1': () => { S.menu = 'main'; S.row = 0; val('Setup', 'Language', 'EN'); say('Menu in English', 'This opens the menu in English.', 9); },
  '*#3': () => { val('Setup', 'Language', 'Chinese'); say('Menu in Chinese', 'This opens the menu in Chinese. The manual does not picture it, so it is not shown here.', 9); },
  '*#4': () => say('Show the IP address', 'The camera now shows its IP address on the picture. New cameras have 192.168.100.88. The manual does not show how this looks.', 9, 37),
  '*#6': () => { restore(); say('Default settings', 'All settings are back to their default. In this copy those are the values in the manual’s pictures.', 9); },
  '*#8': () => say('Camera version', 'The camera shows its version. The manual does not show how this looks.', 9),
  '*#9': () => say('Mount mode', 'Changes between a normal and an upside-down mount.', 9),
  '*#reset': () => { S.pre = {}; say('All presets erased', 'There are no saved positions left.', 8, 11); }
};
function restore() { freeze(false, 1); const f = FRESH(); S.v = f.v; S.ir = 1; S.menu = ''; }
function key(k) {
  if (k[0] == 'c' && k[1]) { S.sel = +k[1]; buf = []; return say('Camera select ' + k[1], S.sel == S.ir ? 'The remote controls the camera with address ' + S.sel + '. That is this camera.' : `The remote now controls a camera with address ${S.sel}. This camera has address ${S.ir}, so it does not react.`, 8, 12); }
  const L = $('rc').querySelector(`[data-k="c${S.sel}"]`); L.classList.add('lit'); setTimeout(() => L.classList.remove('lit'), 250);
  if (S.sel != S.ir) { buf = []; return say('No reaction', `The remote is set to camera ${S.sel}, but this camera has address ${S.ir}. Press Camera select ${S.ir}.`, 55); }
  if (k == 'pw') { S.on = !S.on; S.menu = ''; buf = []; return say(S.on ? 'Normal mode' : 'Standby', S.on ? 'The camera works again.' : 'The camera gives no picture and uses about half of its normal power. Press the button again to go back.', 8, 11); }
  if (!S.on) { buf = []; return say('Standby', 'The camera is in standby. Press the red button first.', 11); }
  if (k == '*' || k == '#' || !buf.length && (k == 'preset' || k == 'reset' || k == 'lr')) { if (buf.length > 2 || buf[0] && !'*#'.includes(buf[0])) buf = []; buf.push(k); return say('Pressed so far: ' + buf.map(x => `[${NAME[x] || x}]`).join(' '), k == 'preset' ? 'Now press a number to save this position under it.' : k == 'reset' ? 'Now press a number to erase that preset.' : k == 'lr' ? 'Now press 1 for normal or 2 for reversed. On the real remote, hold [L/R SET] while you press the number.' : 'Now press the rest of the shortcut. The marked keys count as pressed.', k == 'preset' || k == 'reset' || k == 'lr' ? 11 : 9); }
  if (buf.length) { const b = buf.join(''), s = b + k; buf = []; const n = /^\d$/.test(k);
    if (b == 'preset' && n) { S.pre[k] = [S.pan, S.tilt, S.zoom]; return say(`Preset ${k} saved`, k == '0' ? 'The camera also goes to preset 0 each time it starts.' : 'Press ' + k + ' to come back to this position.', ...(k == '0' ? [11, 3] : [11, 12])); }
    if (b == 'reset' && n) { delete S.pre[k]; return say(`Preset ${k} erased`, 'The number is free again.', 11); }
    if (b == 'lr' && (k == '1' || k == '2')) { val('P/T/Z', 'L/R Set', k == '1' ? 'STD' : 'REV'); return say(k == '1' ? 'Normal direction' : 'Left and right reversed', k == '1' ? 'The left and right buttons work normally.' : 'The left and right buttons are swapped now. Press [L/R SET] and [1] to go back.', 11); }
    if (b == '*#' && /^f\d$/.test(k)) { S.ir = +k[1]; return say('Camera address ' + S.ir, `The camera now listens to address ${S.ir}. ${S.ir == S.sel ? '' : `Press Camera select ${S.ir} to keep controlling it. `}If more cameras receive the signal, they all change.`, 9, 12); }
    if (COMBO[s]) return COMBO[s](); return say('Unknown combination', 'The manual does not list this shortcut.', 9); }
  if (k == 'menu') { S.row = S.menu && S.menu != 'main' ? TOP.indexOf(S.menu) : 0; S.menu = S.menu == 'main' ? '' : 'main'; return S.menu ? say(TOP[S.row], 'Use the arrows to choose a page and [HOME] to open it. [MENU] closes the menu.', 9, 32) : say('Menu closed', 'The arrows turn the camera again.', 9); }
  if (S.menu && k == 'ret') { if (S.menu == 'main') return say('Main menu', 'There is no page above this one. [MENU] closes the menu.', 8); S.row = TOP.indexOf(S.menu); S.menu = 'main'; return tellRow(); }
  if (S.menu && (k == 'up' || k == 'down')) { const L = S.menu == 'main' ? TOP.map((x, i) => i) : rows(); if (L.length) S.row = L[(L.indexOf(S.row) + (k == 'up' ? -1 : 1) + L.length) % L.length]; return tellRow(); }
  if (S.menu == 'main') { if (k == 'home') { S.menu = TOP[S.row]; S.row = 0; return tellRow(); } if (k == 'left' || k == 'right') return tellRow(); }
  else if (S.menu) { if (k == 'home') { if (!M[S.menu].confirm) return tellRow(' Change the value with the left and right arrows.'); if (S.v[S.menu][0] == 'Yes') { restore(); return say('Default settings', 'All settings are back to their default. In this copy those are the values in the manual’s pictures.', 35); } S.row = TOP.indexOf(S.menu); S.menu = 'main'; return say('Nothing changed', 'Restore? was set to No.', 35); } if (k == 'left' || k == 'right') return change(k == 'left' ? -1 : 1); }
  if (/^\d$/.test(k)) { const p = S.pre[k]; if (!p) return say('Preset ' + k, `Nothing is saved under ${k} yet. Press [PRESET] and then ${k} to save this position.`, 11, 12); [S.pan, S.tilt, S.zoom] = p; return say('Preset ' + k, 'The camera goes to the saved position.', 12); }
  const mv = (n, a) => { say(n, a ? 'The camera turns, and so does the model above. One press is 10 degrees in this copy.' : 'The camera is at its limit.', 10, 5); };
  if (k == 'left' || k == 'right') { const o = S.pan, r = val('P/T/Z', 'L/R Set') == 'REV' ? -1 : 1; S.pan = clamp(S.pan + (k == 'left' ? -10 : 10) * r, -170, 170); return mv('Pan', o != S.pan); }
  if (k == 'up' || k == 'down') { const o = S.tilt; S.tilt = clamp(S.tilt + (k == 'up' ? 10 : -10), -30, 90); return mv('Tilt', o != S.tilt); }
  if (k == 'home') { S.pan = S.tilt = 0; return say('Home', 'The camera faces the front again.', 10); }
  if (k == 'ret') return say('Return', 'Goes back one step in the menu. The menu is closed now.', 8);
  if (k[0] == 'z') { S.zoom = clamp(S.zoom + (k[1] == 's' ? 1 : 3) * (k[2] == '+' ? 1 : -1), 1, 20); return say(k[2] == '+' ? 'Zoom in' : 'Zoom out', `${k[1] == 's' ? 'The left button zooms slowly.' : 'The right button zooms fast.'} The view goes from 60.7 degrees wide to 3.36 degrees.`, 8, 5); }
  if (k == 'auto') { S.mf = S.blur = 0; return say('Automatic focus', 'The camera focuses on the object in the centre.', 10); }
  if (k == 'manual') { S.mf = 1; return say('Manual focus', 'You focus by hand now, with [FAR] and [NEAR].', 10); }
  if (k == 'far' || k == 'near') { if (!S.mf) return say('Automatic focus is on', 'Press [MANUAL] first, then use [FAR] and [NEAR].', 10); S.blur = clamp(S.blur + (k == 'far' ? 1 : -1), -4, 4); return say(k == 'far' ? 'Focus further away' : 'Focus nearer', S.blur ? 'The practice picture is out of focus now.' : 'The practice picture is sharp again.', 10); }
  if (k == 'bl') { if (val('Exposure', 'Mode') != 'Auto') return say('Backlight', 'This works only with automatic exposure. The mode is ' + val('Exposure', 'Mode') + ' now.', 11); const v = val('Exposure', 'Backlight', val('Exposure', 'Backlight') == 'On' ? 'Off' : 'On'); return say('Backlight compensation ' + v.toLowerCase(), 'Use it when a subject looks dark because of light behind it.', 9, 11); }
  if (k == 'pt') return say('Pan and tilt reset', 'The camera calibrates its pan and tilt limits.', 11);
  if (k == 'f1' || k == 'f2') return say(k == 'f1' ? 'Four photos' : 'Four videos', k == 'f1' ? 'The camera takes four photos, about 4 seconds apart. Open them in a browser at the camera’s address, as photo1.jpg to photo4.jpg.' : 'The camera records four videos of 10 seconds, about 4 seconds apart. Open them in a browser at the camera’s address, as video1.mp4 to video4.mp4.', 52);
  if (k == 'f4') { const on = val('P/T/Z', 'Image Freeze') != 'On'; freeze(on); return say(on ? 'Picture frozen' : 'Picture live again', on ? 'The word “Freeze” stays in the top left corner for 5 seconds. Press [F4] again to go back.' : 'The word “Unfreeze” shows for 5 seconds.', 9); }
  if (k[0] == 'f') return say('F' + k[1], 'The manual uses this button only with [*] and [#], to set the camera address.', 9);
  if (k == 'reset' || k == 'preset' || k == 'lr') return;
}
const NAME = { preset: 'PRESET', reset: 'RESET', lr: 'L/R SET' }, press = k => { key(k); paint(); post(); };
$('rc').addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) press(g.dataset.k); });
$('rc').addEventListener('keydown', e => { const g = e.target.closest('[data-k]'); if (g && (e.key == 'Enter' || e.key == ' ')) { e.preventDefault(); press(g.dataset.k); } });
$('keys').addEventListener('click', e => { const q = e.target.dataset.q; if (q) go('k:' + q); });
function go(g) { S.on = 1; S.sel = S.ir = 1; freeze(false, 1); buf = []; const [k, a, b] = g.split(':');
  if (k == 'k') { S.menu = ''; a.split(',').forEach(key); }
  else if (k == 'm') { if (M[a]) { S.menu = a; S.row = Math.max(0, M[a].rows.findIndex(r => r[0] == b)); if (M[a].modes && !rows().includes(S.row)) S.v[a][M[a].by] = M[a].pictured[0]; tellRow(); } else { S.menu = 'main'; S.row = 0; tellRow(); } }
  else if (k == 'v') { S.menu = a; S.row = 0; S.v[a][0] = b; tellRow(); }
  paint(); post(); }
addEventListener('message', e => { if (e.source != parent) return; const g = e.data?.guide; if (g?.go) go(g.go); else if (g?.act) press(g.act); });
addEventListener('resize', post);
say('Practice remote', 'Press the buttons as on the real remote. The arrows turn the camera, [MENU] opens the menu. The picture is only a practice pattern with a line every 10 degrees.', 8); paint(); post();
