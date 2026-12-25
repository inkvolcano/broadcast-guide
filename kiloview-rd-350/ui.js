/* Web page of the RD-350 and RD-260 cards: the copy of the D350 web page (kiloview-d350/ui.js) without the display. The quick start guide of the cards
   pictures the same windows. This file changes D3_UI, so never load it in the D350 guide. */
KVcardweb(D3_UI, 'D350 manual');
{ const C = D3_UI, all = [...C.pages.flatMap(p => p.cards), ...Object.values(C.dialogs)].flatMap(c => MWrows(c)), one = k => all.find(r => r.k == k);
  one('addpane').w = 'Adds a window. The RD-350 decodes up to 12 streams, the RD-260 up to 4 (quick start guide, page 8).'; one('res').w = 'Format of this output. HDMI gives the nearest format when you choose one with SDI only. The RD-260 is an HD card.'; one('res').opts = one('res').opts.replace('D350', 'RD-350');
  one('aout').w = one('aout').w.replace('HDMI1, HDMI2, SDI', 'HDMI, SDI'); one('dn').v = 'RD-350'; }
const RD_T = KVcardrefs(D3tabs().slice(1), { t: 'D350 user manual V2.1', s: 'D350 manual', u: 'https://enstatic.kiloview.com/wp-content/uploads/2025/08/D350-D260-Decoder-User-Manual-V2.120250528.pdf', off: 0 });
{ const C = D3_UI, H = C.head, P = C.pre, A = C.act.addpane; C.pages = C.pages.filter(p => p.id != 'oled'); C.start = 'home'; C.modes = [['home', 'Web page']]; C.brand = 'RD-350'; C.models = [{ id: 'd350', n: 'RD-350' }, { id: 'd260', n: 'RD-260' }];
  C.head = (V, nav) => H(V, nav).replace(/<u>D(\d+)/, '<u>RD-$1'); C.pre = S => { P(S); if (/^RD-(350|260)$/.test(S.dn)) S.dn = 'R' + S.model.replace('d', 'D-'); }; C.act.addpane = V => { const s = V.say; V.say = t => s(t.replace(/The D(\d+)/, 'The RD-$1')); A(V); V.say = s; }; }
