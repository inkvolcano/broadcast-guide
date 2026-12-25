/* The setting list of the guide, made from the same menu tree as the working screen, so that both always agree. One tab per key. Needs tree.js, tabs.js, core.js and help.js. */
function ZenList(skip) {
  const N = { INPUT: 'INPUT', SYS: 'SYS', CAP: 'CAP', MEM: 'MEM', RECALL: 'RECALL', WFM: 'WFM', VECT: 'VECT', PIC: 'PIC', AUDIO: 'AUDIO', STATUS: 'STATUS', MULTI: 'MULTI', EYE: 'EYE' }, PG = window.ZENUI?.tabPages || { INPUT: 97, SYS: 159, CAP: 226, MEM: 237, RECALL: 239, WFM: 243, VECT: 278, PIC: 318, AUDIO: 389, STATUS: 439, MULTI: 126, EYE: 536 }, out = [], pn = x => typeof x == 'string' ? +x : window.ZENUI?.fam === '53' ? ZENUI.pg[x] || x : x;
  const NO = /(YES|NO|DONE|CANCEL|COMPLETE|PREV TAB|NEXT TAB|prev menu)$/, HID = /DOLBY|EBI|METADATA>.*SUBSTREAM|>(LINK|SUB)$|RTP PORT|CS LOG>(LOUDNESS MODE|LOG\/CHART CLEAR)$|HDR>f STOP SETUP|SCTE-104>DUMP MODE$/;
  for (const m of ['WFM', 'VECT', 'PIC', 'AUDIO', 'STATUS', 'EYE', 'MULTI', 'INPUT', 'CAP', 'MEM', 'RECALL', 'SYS']) { const items = [], seen = new Set();
    if (m == 'RECALL') items.push({ n: 'No.1 to No.6', at: 'F1 to F6', what: 'Load a preset.', p: PG.RECALL, go: 'RECALL' }, { n: 'more', at: 'F7', what: 'The next six presets, up to number 60.', p: PG.RECALL, go: 'RECALL' });
    else (function w(L, path, at) { for (const n of L) { if (typeof n == 'string') continue; const k = ZenKey(n), q = path + '>' + k; if (NO.test(k) || HID.test(q) || seen.has(q) || skip && skip.test(q) || window.ZENUI?.skip?.test(q)) continue; seen.add(q); const [, t, p] = zenHelp(q) || [0, '', String(n.p)], tabs = ZenTabs[q];
        items.push({ n: k, at: [at, 'F' + n.f].filter(Boolean).join(', '), what: t, opts: n.o ? n.o.join(', ') : n.n && !n.hex ? `${n.n[0]} to ${n.n[2]}, normally ${n.n[1]}` : undefined, p: pn(p), go: q });
        if (tabs) tabs.forEach(b => items.push({ n: 'Page ' + b.t, at: at ? at + ' > ' + k : k, what: 'Has: ' + [...new Set([...(b.g || []).map(g => g[0]).filter(x => x != 'SETUP'), ...b.r.filter(r => r.k == 't' && typeof r.t == 'string' && r.t.length > 2 && !/^(CH|\d|\(|SDI-|Input-|Unit|0)/.test(r.t)).map(r => r.t)])].slice(0, 16).join(', ') + '.', p: pn(b.p), go: q + '|' + b.t }));
        if (Array.isArray(n.c)) w(n.c, q, at ? at + ' > ' + k : k); } })(ZenTree[m], m, '');
    out.push({ n: N[m], p: PG[m], items }); }
  return out; }
