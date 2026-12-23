/* Known quirks: user reports, kept apart from the manual content.
   Load after kit.js, then the guide's quirks.js, which calls Quirks({...}). Format: CONVENTIONS.md, "Known quirks".
   Draws its own section above Sources and draws it again when the kit rebuilds the page (model switch). */
{
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const WHO={maker:'Confirmed by the maker',several:'Reported by several users',single:'One report'},
 NOW={fixed:'Fixed by an update',open:'No fix reported',design:'Works as designed',part:'Workaround reported',soon:'Fix announced'};
const css=`.qk{border-top:6px solid var(--stage)}.qk-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:0 36px;margin-top:20px}
.qk-l article{border-top:3px solid var(--ink);padding:14px 0 26px;display:grid;gap:10px;align-content:start;scroll-margin-top:16px}.qk-l h3{text-wrap:balance}
.qk-t{display:flex;flex-wrap:wrap;gap:6px}.qk-t span{border:1px solid var(--mut);border-radius:4px;padding:1px 8px;font-size:14px;font-weight:600}.qk-t .f{background:var(--soft);border-color:transparent}
.qk-f{background:var(--soft);padding:10px 12px;border-radius:4px}.qk small{color:var(--mut);font-size:14px}.qk-s{display:flex;flex-wrap:wrap;gap:0 14px}.qk-s a{display:inline-flex;align-items:center;min-height:32px;font-weight:600}
.qk button{justify-self:start;min-height:44px;border:2px solid var(--ink);border-radius:4px;background:none;padding:0 14px;font-weight:600}`;
let Q=null,put=0;
function names(m){const b=[...document.querySelectorAll('[data-model]')];return m.map(i=>b.find(x=>x.dataset.model==i)?.textContent).filter(Boolean)}
function draw(){
 const app=document.querySelector('#app'),src=document.querySelector('#sources');if(!Q||!app||!src||document.querySelector('#quirks'))return;
 if(!put){put=1;const s=document.createElement('style');s.textContent=css;document.head.append(s)}
 /* a model is a button on the page, or the folder of the page itself */
 const mod=document.querySelector('[data-model][aria-pressed=true]')?.dataset.model,dir=location.pathname.split('/').filter(x=>x&&!/\.html$/.test(x)).pop(),
  me=Q.pages?dir:'',mine=x=>!x.m||x.m.includes(mod)||x.m.includes(me)||(!mod&&!me);
 /* an empty list counts as a search only when the file says searched:true */
 const done=Q.searched||(Q.items||[]).length,list=(Q.items||[]).filter(mine),has=id=>[...document.querySelectorAll('.list [data-id]')].some(b=>b.dataset.id==id);
 const el=document.createElement('section');el.className='band qk';el.id='quirks';
 el.innerHTML=`<h2>Known quirks</h2><p>${list.length?'What users ran into, from forums, support pages and release notes, in our own words. None of this comes from the manual. We have not tested it, and your unit may behave differently.':done?'We searched forums and support pages for this range and found no report that we could tie to this model.':e(Q.none||'Not researched yet for this device.')}${done?` Checked ${e(Q.checked)}.`:''}</p>
 ${list.length?`<div class="qk-l">${list.map(x=>`<article id="quirk-${e(x.id)}"><h3>${e(x.n)}</h3><div class="qk-t"><span>${WHO[x.who]||WHO.single}</span><span class="f">${NOW[x.now]||NOW.open}</span></div>${x.ver||x.m&&names(x.m).length?`<small>${[x.m&&names(x.m).join(', '),x.ver].filter(Boolean).map(e).join('. ')}</small>`:''}<p>${e(x.what)}</p>${x.fix?`<p class="qk-f"><b>What helped:</b> ${e(x.fix)}</p>`:''}${x.c&&has(x.c)?`<button data-id="${e(x.c)}">Show on the model</button>`:''}<div class="qk-s">${x.src.map(s=>`<a href="${e(s[1])}" target="_blank" rel="noopener nofollow">${e(s[0])}</a>`).join('')}</div></article>`).join('')}</div>`:''}`;
 src.before(el);
}
window.Quirks=q=>{Q=window.__quirks=q;draw()};
new MutationObserver(draw).observe(document.documentElement,{childList:true,subtree:true});
}
