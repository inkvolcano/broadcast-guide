/* Working copy of the Carbonite pages. pages.js holds the places, sizes, colours and texts, measured in the pictures of the manual; draw.js draws a page. */
{
const $=s=>document.querySelector(s),NAV=HXN,GR={};NAV.forEach(([n,l])=>l.forEach(k=>GR[k]=n));
const MAN='https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Manuals/Carbonite-Manual%284802DR-110%29.pdf';
const pg=p=>[].concat(p).map(x=>`<a target="_blank" rel="noopener" href="${MAN}#page=${x}">page ${x}</a>`).join(', '),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IT={};HXM.forEach(t=>t.items.forEach(i=>[i.go.split('|')[0],...i.on||[]].forEach(k=>(IT[k]??=[]).push(i))));
const PC={},RW={},ST={},raw=k=>RW[k]??=HXS(HXP[k]),ex=(k,b)=>HXF(IT[k]||[],k,b,raw(k)),parts=k=>PC[k]??=raw(k).filter(b=>b[4]||b[5]||ex(k,b)).sort((a,b)=>b[2]*b[3]-a[2]*a[3]),nm=t=>t.replace(/\s+/g,' ').trim();
const IN={play:'Play',back:'Direction',left:'Back',right:'Forward',up:'Up',down:'Down',eject:'Eject',loop:'Loop',x:'Close',tri:'Open the list',film:'Animation',first:'First frame',prev:'Previous',next:'Next',bin:'Delete',sq:'',lamp:'',check:'On'},say=t=>nm(t.replace(/@(\w+)/g,(_,k)=>IN[k]??''));
let cur='diss',sel='',hot=-1;
/* boxes of the same size next to each other, of which one has another colour: a click moves that colour. A row in which only the chosen one has a box: a click moves the box. */
const col=(k,i)=>ST[k]?.c?.[i]??HXP[k].r[i][4],blue=c=>{const h=HXC[c],[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return b>r+34&&b>g+10||r>g+60&&g>b+20};
const near=(a,b)=>Math.abs(a[2]-b[2])<6&&Math.abs(a[3]-b[3])<6&&(Math.abs(a[1]-b[1])<4&&Math.min(Math.abs(a[0]+a[2]-b[0]),Math.abs(b[0]+b[2]-a[0]))<14||Math.abs(a[0]-b[0])<4&&Math.min(Math.abs(a[1]+a[3]-b[1]),Math.abs(b[1]+b[3]-a[1]))<14);
const press=(k,b)=>{const s=ST[k]??={c:{},g:{}},all=parts(k);
 if(b[6]<0){const on=all.find(a=>a[6]>=0&&a[7]==b[7]);if(!on)return;const r=HXP[k].r[b[7]],w=on[2];s.g[on[6]]=Math.max(r[0]+2,Math.min(r[0]+r[2]-w-2,b[0]+b[2]/2-w/2));s.v={...s.v,[b[7]]:b[4]};return}
 if(b[7]>=0&&s.g[b[6]]!=null){delete s.g[b[6]];return}
 const G=[b];for(let i=0;i<G.length;i++)all.forEach(a=>{if(a[6]>=0&&!G.includes(a)&&near(a,G[i]))G.push(a)});if(G.length<2)return;
 const on=G.filter(a=>blue(col(k,a[6]))),off=G.filter(a=>!blue(col(k,a[6])));if(on.length!=1||!off.length||on[0]==b||off.some(a=>col(k,a[6])!=col(k,off[0][6])))return;
 const c=col(k,on[0][6]);s.c[on[0][6]]=col(k,b[6]);s.c[b[6]]=c};
const view=k=>{const p=HXP[k],s=ST[k];return s?{...p,r:p.r.map((r,i)=>[s.g[i]??r[0],r[1],r[2],r[3],s.c[i]??r[4]])}:p};
const goTo=(k,b)=>{const m=HXT[k]||{},t=nm(b[4]),v=m[t]!==undefined?m[t]:m['='+nm(b[5])]??Object.entries(m).find(([q])=>q[0]=='='&&q.includes('#')&&'='+nm(b[8]||b[5]).replace(/\d+/g,'#')==q)?.[1]??(b[8]?m['='+nm(b[8])]:null)??m['!'+ex(k,b)?.go];return v&&HXP[v]&&v!=k?v:''};
function nav(){$('#nav').innerHTML=`<label>Menu <select id="g">${NAV.map(([n])=>`<option${GR[cur]==n?' selected':''}>${esc(n)}</option>`).join('')}</select></label><div>${NAV.find(q=>q[0]==GR[cur])[1].map(k=>`<button data-s="${k}" aria-current="${cur==k}">${esc(HXP[k].n)}</button>`).join('')}</div>`}
function draw(){const p=HXP[cur],W=p.W,H=p.H,L=parts(cur);nav();const sx=$('#st').scrollLeft;
 const po=b=>{const x=ST[cur]?.g?.[b[6]]??b[0];return`left:${x/W*100}%;top:${b[1]/H*100}%;width:${b[2]/W*100}%;height:${b[3]/H*100}%`};
 $('#st').style.maxWidth=Math.round(Math.max(420,Math.min(1200,W*1.25)))+'px';
 $('#st').innerHTML=`<div class="p" style="aspect-ratio:${W}/${H};min-width:${Math.round(Math.min(1180,W*.66))}px"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${HXD(view(cur))}</svg>${L.map((b,i)=>{const it=ex(cur,b),to=goTo(cur,b);return`<button data-n="${i}" data-i="${it?.go||''}" data-to="${to}" class="${hot==i?'hot':''}${to?' to':''}" style="${po(b)}" aria-label="${esc([say(b[5]),say(b[4])].filter(Boolean).join(': ')||it?.n||'Field')}"></button>`}).join('')}</div>`;$('#st').scrollLeft=sx;
 $('#cap').innerHTML=`${esc(p.n)}: drawn after the picture on page ${p.p} of the Carbonite User Manual, with its values. ${HXNOTE[cur]||''}${innerWidth<760?' Swipe sideways to see the whole page.':''}`;
 const i=(IT[cur]||[]).find(i=>i.go==sel);
 $('#ex').innerHTML=i?`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${i.opts?`<p>${esc(i.opts)}</p>`:''}${i.warn?`<i>${esc(i.warn)}</i>`:''}<small>Manual ${pg(i.p)}</small>`:hot>=0?`<b>${esc(p.n)}</b><p>The manual shows this part in the picture, but does not explain it at this page.</p><small>Manual ${pg(p.p)}</small>`:`<b>${esc(p.n)}</b><p>Click a part of the page to read what it does. A yellow corner marks buttons that open another page.</p><small>Manual ${pg(p.p)}</small>`;size()}
const size=()=>parent!=window&&parent.postMessage({sim:{h:document.body.offsetHeight,state:{}}},'*'),show=(s,i='')=>{cur=s;sel=i;hot=-1;if(i){const q=parts(s),is=b=>ex(s,b)?.go==i;hot=q.findIndex(b=>is(b)&&!(b[1]<30&&b[2]>HXP[s].W*.5));if(hot<0)hot=q.findIndex(is)};draw();if(hot>=0)$('#st').querySelector('.hot')?.scrollIntoView?.({block:'nearest',inline:'center'});else{const t=$('#st'),l=parts(s).filter(b=>b[1]<HXP[s].H*.72&&b[1]>HXP[s].H*.05&&b[2]<HXP[s].W*.4).map(b=>b[0]);t.scrollLeft=l.length&&t.scrollWidth>t.clientWidth+4?Math.max(0,Math.min(...l)/HXP[s].W*t.scrollWidth-10):0}};
document.addEventListener('change',e=>{if(e.target.id=='g'){show(NAV[e.target.selectedIndex][1][0]);$('#g').focus()}});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.s){show(d.s);$(`[data-s="${d.s}"]`)?.focus();return}
 if(d.to)return show(d.to);hot=+d.n;sel=d.i;press(cur,parts(cur)[hot]);draw();$(`[data-n="${hot}"]`)?.focus({preventScroll:true})});
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go){const s=String(g.go).split('|')[0];if(HXP[s])show(s,String(g.go).includes('|')?g.go:'')}});
addEventListener('resize',size);show(cur);document.fonts?.ready.then(size);
}
