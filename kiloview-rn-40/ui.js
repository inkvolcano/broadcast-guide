/* Web page of the RN-40 and RN-3 cards: the copy of the N40 web page (kiloview-n40/ui.js). The RN-40 user manual has the same text, pictures and
   page numbers as the N40 manual. This file changes N4_UI, so never load it in the N40 guide. */
{ const C = N4_UI, f = s => typeof s == 'string' ? s.replace(/N4 and N40/g, 'RN-40').replace(/N3 and N30/g, 'RN-3') : s; C.models = [{ id: 'n40', n: 'RN-40' }, { id: 'n3', n: 'RN-3' }]; C.brand = 'RN-40';
  for (const c of [...C.pages.flatMap(p => p.cards), ...Object.values(C.dialogs)]) for (const r of MWrows(c)) { r.w = f(r.w); r.opts = f(r.opts); } }
