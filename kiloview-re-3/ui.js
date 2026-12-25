/* Web page of the RE-3 card: the copy of the E3 web page (kiloview-e3/ui.js) without the front screen. The RE-3 quick start guide pictures
   the same Home page, stream list, Mix menu and firmware page. This file changes KV_UI, so never load it in the E3 guide. */
KVcardweb(KV_UI, 'E3 manual');
const REtabs = () => KVcardrefs(KVtabs().slice(1), { t: 'E3 user manual', s: 'E3 manual', u: 'https://enstatic.kiloview.com/wp-content/uploads/2025/08/User-Manual_E3.pdf', off: 4 }), RE_T = REtabs();
{ const C = KV_UI, dn = C.pages.find(p => p.id == 'gen').cards[0].rows.find(r => r.k == 'dn'); C.pages = C.pages.filter(p => p.id != 'lcd'); C.start = 'home'; C.modes = null; C.brand = 'RE-3'; dn.v = 'RE-3'; }
