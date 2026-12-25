/* Working copy of the Vision menus. pages.js holds the places, sizes, colours and texts, measured in the pictures of the manuals; draw.js draws a menu. */
{
const $=s=>document.querySelector(s),NAV=HXN,GR={};NAV.forEach((g,i)=>g[1].forEach(k=>GR[k]=i));
const D='https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Vision/Manuals/',MAN={o:[D+'Vision-Operators-Manual%20%284800DR-403%29.pdf','Operator\'s Manual'],e:[D+'Vision-Engineering-Manual%284800DR-401%29.pdf','Engineering Manual']};
const pg=p=>[].concat(p).map(x=>{const e=String(x)[0]=='e',n=e?String(x).slice(1):x,m=MAN[e?'e':'o'];return`<a target="_blank" rel="noopener" href="${m[0]}#page=${n}">${m[1]} page ${n}</a>`}).join(', '),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IT={};HXM.forEach(t=>t.items.forEach(i=>HXG.includes(i)||[i.go.split('|')[0],...i.on||[]].forEach(k=>(IT[k]??=[]).push(i))));
const PC={},ST={},parts=k=>PC[k]??=HXS(HXP[k]).filter(b=>b[4]||b[5]||ex(k,b)).sort((a,b)=>b[2]*b[3]-a[2]*a[3]),ex=(k,b)=>'nm'.includes(b[6])?HXG.find(i=>i.f.includes(b[4])):HXF(IT[k]||[],k,b);
let cur=NAV[0][1][0],sel='',hot=-1,old=[],next=[];
/* What a click changes in the copy: the bold word of an On/Off button, and the marked row of a list. */
const inn=(t,b)=>t[0]+t[2]/2>b[0]&&t[0]+t[2]/2<b[0]+b[2]&&t[1]+t[3]/2>b[1]&&t[1]+t[3]/2<b[1]+b[3],two=(k,b)=>HXP[k].t.map((t,i)=>[t,i]).filter(([t])=>/^(On|Off|Yes|No|In|Out)$/.test(t[4])&&inn(t,b)),mark=(k,b)=>{const p=HXP[k],L=parts(k).filter(a=>a[6]=='l'&&a[5]==b[5]&&Math.abs((a[1]-b[1])-(a[7]-b[7])*14)<14),y0=Math.min(...L.map(a=>a[1])),y1=Math.max(...L.map(a=>a[1]+a[3]));return p.r.findIndex(r=>r[4]==5&&r[0]>610&&r[1]+r[3]/2>y0-3&&r[1]+r[3]/2<y1+3)};
const press=(k,b)=>{const s=ST[k]??={b:{},g:{}};if(b[6]=='l'){const i=mark(k,b);if(i>=0)s.g[i]=b[1]+7-HXP[k].r[i][3]/2;return}
 if(b[6]=='s'){const q=two(k,b);if(q.length==2){const on=q.map(([t,i])=>s.b[i]??t[6]);if(!!on[0]!=!!on[1])q.forEach(([,i],n)=>s.b[i]=on[n]?0:1)}}};
/* the chosen word of On/Off is bold and larger; the slash and the second word move along */
const flip=(T,B)=>{T=T.map(t=>[...t]);for(const i in B){const t=T[i];if(!!t[6]==!!B[i])continue;const w=t[2]*(B[i]?1.2:.83),e=t[0]+t[2],d=w-t[2];T.forEach(q=>{if(q!=t&&Math.abs(q[1]-t[1])<5&&q[0]>=e-3&&q[0]<e+30)q[0]+=d});t[2]=w;t[6]=B[i];t[7]=B[i]?14:11.7}return T};
const view=k=>{const p=HXP[k],s=ST[k];return s?{...p,r:p.r.map((r,i)=>s.g[i]==null?r:[r[0],s.g[i],r[2],r[3],r[4]]),t:flip(p.t,s.b)}:p};
const goTo=(k,b)=>b[6]=='n'?b[4]=='Back'?old.at(-1)||HXT[k]?.Back||'':b[4]=='Forward'?next.at(-1)||'':'':'sm'.includes(b[6])?HXT[k]?.[b[4]]||'':'';
function nav(){$('#nav').innerHTML=`<label>Menu <select id="g">${[...new Set(NAV.map(g=>g[2]))].map(t=>`<optgroup label="${esc(t)}">${NAV.map((g,i)=>g[2]==t?`<option value="${i}"${GR[cur]==i?' selected':''}>${esc(g[0])}</option>`:'').join('')}</optgroup>`).join('')}</select></label><div>${NAV[GR[cur]][1].map(k=>`<button data-s="${k}" aria-current="${cur==k}">${esc(HXP[k].s)}</button>`).join('')}</div>`}
function draw(){const p=HXP[cur],W=p.W,H=p.H,L=parts(cur),pct=(b)=>`left:${b[0]/W*100}%;top:${b[1]/H*100}%;width:${b[2]/W*100}%;height:${b[3]/H*100}%`;nav();const sx=$('#st').scrollLeft;$('#st').style.maxWidth='1000px';
 $('#st').innerHTML=`<div class="p" style="aspect-ratio:${W}/${H};min-width:600px"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${HXD(view(cur))}</svg>${L.map((b,i)=>{const it=ex(cur,b),to=goTo(cur,b);return`<button data-n="${i}" data-i="${it?.go||''}" data-to="${to}" class="${hot==i?'hot':''}${to?' to':''}" style="${pct(b)}" aria-label="${esc([b[5],b[4]].filter(Boolean).join(': ')||it?.n||'Field')}"></button>`}).join('')}</div>`;$('#st').scrollLeft=sx;
 const src=pg(p.p);$('#cap').innerHTML=`${esc(p.n)}: drawn after the picture in the ${src}, with its values. ${HXNOTE[cur]||''}${innerWidth<760?' Swipe sideways to see the whole menu.':''}`;
 const i=[...HXG,...IT[cur]||[]].find(i=>i.go==sel);
 $('#ex').innerHTML=i?`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${i.opts?`<p>${esc(i.opts)}</p>`:''}<small>${pg(i.p)}</small>`:hot>=0?`<b>${esc(p.n)}</b><p>The manual shows this part in the picture, but does not explain it.</p><small>${src}</small>`:`<b>${esc(p.n)}</b><p>Click a part of the menu to read what it does. A red corner marks buttons that open another menu.</p><small>${src}</small>`;size()}
const size=()=>parent!=window&&parent.postMessage({sim:{h:document.body.offsetHeight,state:{}}},'*'),show=(s,i='')=>{cur=s;sel=i;hot=i?parts(s).findIndex(b=>ex(s,b)?.go==i):-1;draw();if(hot>=0)$('#st').querySelector('.hot')?.scrollIntoView?.({block:'nearest',inline:'center'})},go=(s,i)=>{if(s!=cur){old.push(cur);if(old.length>40)old.shift();next=[]}show(s,i)};
document.addEventListener('change',e=>{if(e.target.id=='g'){go(NAV[e.target.value][1][0]);$('#g').focus()}});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.s){go(d.s);$(`[data-s="${d.s}"]`)?.focus();return}
 const b=parts(cur)[+d.n];if(d.to){if(b[4]=='Back'&&b[6]=='n'&&old.length){next.push(cur);old.pop();return show(d.to)}if(b[4]=='Forward'&&b[6]=='n'){next.pop();old.push(cur);return show(d.to)}return go(d.to)}
 hot=+d.n;sel=d.i;press(cur,b);draw();$(`[data-n="${hot}"]`)?.focus({preventScroll:true})});
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go){const s=String(g.go).split('|')[0];if(HXP[s])go(s,String(g.go).includes('|')?g.go:'')}});
addEventListener('resize',size);show(cur);document.fonts?.ready.then(size);
}
