/* Tiled menu screens, drawn after the pictures in the manual. Load after kit.js.
 menus.live = { tiles:{ skin:'mini'|'cine', tabs:['Record',...], pages:model=>[page,...] }, order:[p] }
 page = { t:'Record' (menu tab), p:98 (page of the picture), rows:[[cell,...],...] or (g,out)=>rows,
          outs:['LCD',...] (monitor outputs this page belongs to), per:1 (own values per output), when:['label',value] (page exists only then), dots:3, h:9 (tile height), foot:[...], art:'text', txt:g=>'...', also:['setting'] }
 cell = built with SW, CH, ST, SL, TX, BT below. w = width in %, l = label on the screen, n = name of the setting in menus.tabs.
 Values are those in the picture. A setting of a tab that no cell shows stays in the plain list. */
const SW=(w,l,n,v,o={})=>({k:'sw',w,l,n,v,...o}),CH=(w,l,n,opts,v,o={})=>({k:'ch',w,l,n,opts,v,...o}),ST=(w,l,n,opts,v,o={})=>({k:'st',w,l,n,opts,v,...o}),
 SL=(w,l,n,v,o={})=>({k:'sl',w,l,n,v,r:[0,100,1],u:'%',...o}),TX=(w,l,n,v,o={})=>({k:'tx',w,l,n,v,...o}),BT=(w,l,n,v,o={})=>({k:'bt',w,l,n,v,...o}),SP=w=>({k:'sp',w});
const TILE_IC=(()=>{const s=p=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;return {
 add:s('<path d="M12 4v16M4 12h16"/>'),load:s('<path d="M4 13l5 5L20 6"/>'),update:s('<path d="M19 9a8 8 0 0 0-14-1M5 15a8 8 0 0 0 14 1M5 4v4h4M19 20v-4h-4"/>'),edit:s('<path d="M5 19l1-4L16 5l3 3L9 18z"/>'),manage:s('<path d="M4 9h15l-4-4M20 15H5l4 4"/>'),del:s('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/>'),
 list:s('<path d="M4 4h16v16H4zM8 9h.01M11 9h6M8 12h.01M11 12h6M8 15h.01M11 15h6"/>'),imp:s('<path d="M20 4v16H4V4h8M18 6l-7 7M11 8v5h5"/>'),aim:s('<path d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M12 2v7M12 15v7M2 12h7M15 12h7"/>'),again:s('<path d="M18 7a8 8 0 1 0 2 5M20 4v5h-5"/>'),doc:s('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>'),off:s('<path d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M9 9l6 6M15 9l-6 6"/>'),set:s('<path d="M3 6h18M3 12h18M3 18h18"/><g fill="currentColor"><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></g>'),
 cut:s('<path d="M4 17h4l7-10h5"/>'),mute:s('<path d="M4 10v4h4l5 4V6l-5 4zM17 10l4 4M21 10l-4 4"/>')}})();
/* outline of a picture shape inside the sensor */
const tileShape=r=>{const [a,b]=r.split(':').map(Number),q=a/b,W=34,H=20,w=q>1.7?W:H*q,h=q>1.7?W/q:H;return `<svg class="shp" viewBox="0 0 38 24" aria-hidden="true" fill="none" stroke="currentColor"><rect x="2" y="2" width="34" height="20" opacity=".35"/><rect x="${19-w/2}" y="${12-h/2}" width="${w}" height="${h}" stroke-width="1.4"/></svg>`};

function Tiles(el,D,{pages,pick,state,Live,esc}){
 const L=D.menus.live.tiles,tabs=D.menus.tabs,P0=L.pages(D.model),V={},item=(t,n)=>{const ti=tabs.findIndex(x=>x.n==t),i=ti<0?-1:tabs[ti].items.findIndex(x=>x.n.toLowerCase()==String(n).toLowerCase());return i<0?null:{x:tabs[ti].items[i],id:ti+'.'+i,ti,i}};
 const key=(pg,c,o)=>pg.t+'|'+(c.key||c.l)+(pg.per&&!c.all?'|'+o:'');
 const S={t:P0[0].t,p:0,o:P0.find(p=>p.outs)?.outs[0],sel:null,dlg:null,msg:''};
 const outs=t=>[...new Set(P0.filter(p=>p.t==t&&p.outs).flatMap(p=>p.outs))],pgs=(t=S.t,o=S.o)=>P0.filter(p=>p.t==t&&(!p.outs||p.outs.includes(o))&&(!p.when||V[t+'|'+p.when[0]]==p.when[1]));
 const gt=(pg,o)=>l=>V[key(pg,{l},o)]??V[pg.t+'|'+l],rows=(pg,o)=>typeof pg.rows=='function'?pg.rows(gt(pg,o),o):pg.rows;
 const init=(pg,o)=>{for(const c of rows(pg,o).flat())if(c.k!='sp'){const K=key(pg,c,o);if(!(K in V)&&c.v!==undefined)V[K]=c.v}};
 const all=[];for(const pg of P0)for(const o of pg.outs||[undefined]){init(pg,o);init(pg,o);for(const c of rows(pg,o).flat())if(c.n)all.push({pg,o,c});for(const a of pg.also||[]){const [n,want]=[].concat(a);all.push({pg,o,want,c:{n,l:n}})}}
 const drawn=new Set(all.map(a=>item(a.pg.t,a.c.n)?.id).filter(Boolean));
 el.miss=all.filter(a=>!item(a.pg.t,a.c.n)&&!a.c.what).map(a=>a.pg.t+': '+a.c.n);
 /* settings without a picture go to the plain list */
 const rest=tabs.some((t,ti)=>t.items.some((x,i)=>!drawn.has(ti+'.'+i)));
 el.innerHTML=`${rest?`<div class="tl-m" role="group" aria-label="Part of the menu"><button data-v="0" aria-pressed="true">Menu screens</button><button data-v="1" aria-pressed="false">Settings without a menu picture</button></div>`:''}<div class="tl ${L.skin}"><div class="tl-s"></div><p class="lm-n"></p><div class="tl-p"></div><div class="lm-x" aria-live="polite"></div></div><div class="tl-l" hidden></div>`;
 const M=el.querySelector('.tl-m'),B=el.querySelector('.tl'),U=el.querySelector('.tl-s'),X=el.querySelector('.lm-x'),Q=el.querySelector('.tl-p'),N=el.querySelector('.lm-n'),PL=el.querySelector('.tl-l');
 const lst=rest?Live(PL,{...D,menus:{...D.menus,live:{order:D.menus.live.order,note:D.menus.live.note,only:id=>!drawn.has(id)}}},{pages,pick,state}):null;
 const view=v=>{B.hidden=!!v;PL.hidden=!v;M?.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))};
 const NOPG={rows:[],p:L.p||D.menus.live.order,txt:L.nopg||'The manual has no picture of this tab for this camera. Its settings are in the list "Settings without a menu picture".',none:1},cur=()=>pgs()[S.p]||pgs()[0]||NOPG,lab=c=>c.lt||c.l,LB=s=>String(s).toUpperCase().replace(/(\d)DB/g,'$1dB').replace(/(\d)X /g,'$1x ');
 function cell(c,pg){if(c.k=='sp')return `<div class="c" style="--w:${c.w}"></div>`;
  const K=key(pg,c,S.o),v=V[K],off=c.off?' off':'',A=`data-k="${esc(K)}"`,l=esc(lab(c)||c.n||''),dis=c.off?' aria-disabled="true"':'',stp=(a,b)=>`<button class="ar" ${A} data-d="-1" aria-label="${l}, previous"${dis}>${CHV(0)}</button><output>${esc(a)}</output><button class="ar" ${A} data-d="1" aria-label="${l}, next"${dis}>${CHV(1)}</button>${b||''}`;
  const lin=(c.k=='sl'||c.slide)?(()=>{const [a,b,s]=c.slide?[0,c.opts.length-1,1]:c.r,x=c.slide?Math.max(0,c.opts.indexOf(v)):v;return `<input type="range" aria-label="${l}" min="${a}" max="${b}" step="${s}" value="${x}" style="--f:${(x-a)/(b-a)*100}%" ${A}${c.off?' disabled':''}>`})():'';
  let h='';
  if(c.k=='sw')h=`<div class="t"><button class="sw" role="switch" aria-checked="${!!v}" aria-label="${l}" ${A} data-d="1"${dis}><b>${v?'ON':'OFF'}</b><i></i></button></div>`;
  else if(c.k=='ch')h=`<div class="g${c.solid?' solid':''}${c.list?' ls':''}${c.join?' jn':''}">${c.opts.map((o,i)=>{const [a,b,ic]=[].concat(o),on=c.multi?(v||[]).includes(a):v===a;return `<button class="t" ${A} data-o="${i}" aria-pressed="${on}"${dis||(c.no?.includes(a)?' aria-disabled="true"':'')}>${ic?tileShape(ic):''}<span>${esc(a)}</span>${b?`<small>${esc(b)}</small>`:''}</button>`}).join('')}</div>`;
  else if(c.k=='st')h=`<div class="t st${c.slide?' ss':''}">${stp(v,lin)}</div>`;
  else if(c.k=='sl')h=`<div class="t sl"><output>${esc(v+c.u)}</output>${lin}</div>`;
  else if(c.k=='tx'||c.k=='bt')h=`<${c.k=='bt'||c.dlg?'button':'div'} class="t tx${c.k=='bt'&&!c.ic?' mid':''}" ${A} ${c.k=='bt'||c.dlg?'data-b="1"':''}${dis}><span>${esc(v)}</span>${c.ic?TILE_IC[c.ic]:''}</${c.k=='bt'||c.dlg?'button':'div'}>`;
  else if(c.k=='card')h=card(c,K,v);
  return `<div class="c${off}${S.sel==K?' cur':''}" style="--w:${c.w}">${c.l&&!c.hide?`<button class="l" ${A} data-i="1">${esc(LB(lab(c)))}</button>`:''}${h}</div>`}
 /* audio channel card */
 const card=(c,K,v)=>{const A=`data-k="${esc(K)}"`,[a,b,s]=v.r;return `<div class="t cd"><div class="sr"><span>${esc(v.src)}</span></div><div class="mt" aria-hidden="true"><i style="width:${v.lv}%"></i></div><input type="range" aria-label="${esc(c.l)} level" min="${a}" max="${b}" step="${s}" value="${v.g}" style="--f:${(v.g-a)/(b-a)*100}%" ${A} data-g="1"><div class="bs">${v.b.map((q,i)=>`<button ${A} data-c="${i}" aria-pressed="${!!q[2]}" aria-label="${esc(c.l)}, ${esc(q[1])}"${q[3]?' aria-disabled="true"':''}>${TILE_IC[q[0]]||esc(q[0])}</button>`).join('')}<output>${v.g>0?'+':''}${(+v.g).toFixed(v.f||0)} dB</output></div></div>`};
 const CHV=r=>`<svg viewBox="0 0 12 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="${r?'M2 3l8 9-8 9':'M10 3L2 12l8 9'}"/></svg>`;
 const find=K=>{const pg=cur();return rows(pg,S.o).flat().find(c=>c.k!='sp'&&key(pg,c,S.o)==K)};
 function ui(){const pg=cur(),n=pgs().length,os=outs(S.t),f=el.contains(document.activeElement)?document.activeElement:null,sg=f&&[...f.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join('');
  init(pg,S.o);const R=rows(pg,S.o),st=P0.some(q=>q.dots&&q.t==S.t)?pg.dots:0,g=gt(pg,S.o);
  let h=`<div class="tb" role="group" aria-label="Menu tabs">${L.tabs.map(t=>`<button data-t="${esc(t)}" aria-pressed="${t==S.t}">${esc(t)}</button>`).join('')}${L.skin=='cine'?`<span class="ic">${TILE_IC.set}</span>`:''}</div>`;
  if(S.dlg){const d=S.dlg;h=`<div class="dg"><h4>${esc(d.h)}</h4>${d.txt?`<p>${esc(d.txt).replace(/\n/g,'<br>')}</p>`:''}${d.opts?`<div class="op" style="--c:${d.cols||3}">${d.opts.map((o,i)=>`<button class="t" data-s="${i}" aria-pressed="${d.v===o}">${esc(o)}</button>`).join('')}</div>`:''}${d.input!=null?`<input class="nm" aria-label="${esc(d.h)}" value="${esc(d.input)}">`:''}<div class="bn">${d.btn.map((b,i)=>`<button data-x="${i}">${esc(b)}</button>`).join('')}</div></div>`}
  else{h+=`<div class="bd${pg.foot?' ft':''}">${os.length?`<div class="os">${os.map(o=>`<button class="t" data-out="${esc(o)}" aria-pressed="${o==S.o}">${esc(o)}</button>`).join('')}</div>`:''}${pg.art?`<p class="at">${esc(pg.art)}</p>`:''}<div class="rs${pg.art?' ra':''}" style="--h:${pg.h||10}">${R.map(r=>`<div class="r${r.some(c=>c.l&&!c.hide)?'':r.some(c=>c.sep)?' sep':' nl'}">${r.map(c=>cell(c,pg)).join('')}</div>`).join('')}${pg.txt?`<p class="tt">${esc(typeof pg.txt=='function'?pg.txt(g):pg.txt).replace(/\n/g,'<br>')}</p>`:''}</div>
   ${n>1||pg.dots?`<button class="pv l" data-p="-1" aria-label="Previous page"${S.p?'':' disabled'}>${CHV(0)}</button><button class="pv n" data-p="1" aria-label="Next page"${S.p<n-1?'':' disabled'}>${CHV(1)}</button>`:''}${pg.dots?`<div class="dt" aria-label="Page ${(pg.at||S.p+1)} of ${pg.dots}">${Array.from({length:pg.dots},(_,i)=>`<i class="${i+1==(pg.at||S.p+1)?'on':''}"></i>`).join('')}</div>`:''}</div>${pg.foot?`<div class="fo">${pg.foot.map((q,i)=>`<button data-f="${i}" aria-label="${esc(q[1])}"${q[2]&&!q[2](V,g)?' aria-disabled="true"':''}>${TILE_IC[q[0]]}</button>`).join('')}</div>`:''}`}
  const sx=U.querySelector('.tb')?.scrollLeft||0;U.innerHTML=h;{const b=U.querySelector('.tb'),a=b?.querySelector('[aria-pressed=true]');if(a){b.scrollLeft=sx;const l=a.offsetLeft,r=l+a.offsetWidth;if(l<sx)b.scrollLeft=l-20;else if(r>sx+b.clientWidth)b.scrollLeft=r-b.clientWidth+20}}if(sg)U.querySelector(sg)?.focus({preventScroll:true});
  N.textContent=pg.none?'':(pg.note?pg.note+' ':'')+'Drawn after the picture in the manual, with the values in that picture. They are examples, not the start values of the camera.';Q.innerHTML=pages(pg.p);
  const c=S.sel&&find(S.sel)||S.it&&{n:'',l:''},[a0,b0]=(S.it||'.').split('.'),q=S.sel?c&&item(pg.t,c.n):S.it?{x:tabs[a0].items[b0],ti:+a0,i:+b0}:null,x=q?.x,w=c?.what||x?.what;X.innerHTML=(S.msg?`<p class="ms1"><b>${esc(S.msg)}</b></p>`:'')+(c&&w?`<h3>${esc(c.title||x?.n||lab(c))}</h3><p>${esc(w)}</p>${x?.opts&&!c.what?`<p><b>Options:</b> ${esc(x.opts)}</p>`:''}${x?.warn?`<p><b>Watch out:</b> ${esc(x.warn)}</p>`:''}${pages(c.p||x?.p)}`:S.msg?'':'<p>Tap a setting to change it and read what it does. The arrows at the sides go to the next page.</p>');
  state?.({menu:true,tab:S.t,row:S.p,values:V});if(q&&S.ev){pick(q.ti,q.i);S.ev=0}}
 const NOOPT='The manual does not list the other choices, so this value stays as it is in the picture.';
 function touch(c,K,f){S.it=null;S.sel=K;S.msg='';S.ev=1;if(c.off){S.msg=typeof c.off=='string'?c.off:'Greyed out, as in the picture.'}else f?.()}
 function dlg(d,ok){S.dlg={...d,ok}}
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||PL.contains(b))return;const d=b.dataset;e.stopPropagation();
  if(d.v!=null)return view(+d.v);
  if(d.t!=null){S.it=null;S.t=d.t;S.p=0;S.sel=null;S.msg=''}
  else if(d.p){S.it=null;S.p+=+d.p;S.sel=null;S.msg=''}
  else if(d.out!=null){S.o=d.out;S.p=Math.min(S.p,pgs().length-1);S.sel=null;S.msg=''}
  else if(d.s!=null)S.dlg.v=S.dlg.opts[+d.s];
  else if(d.x!=null){const q=S.dlg,n=q.btn[+d.x];if(q.input!=null)q.input=U.querySelector('.nm').value;S.dlg=null;S.msg=q.ok?.(n,q)||''}
  else if(d.f!=null){const q=cur().foot[+d.f],pg=cur();if(b.getAttribute('aria-disabled'))S.msg=q[4]||'Select a line in the list first.';else{S.msg='';q[3]({V,set:(l,v)=>V[pg.t+'|'+l]=v,get:gt(pg,S.o),dlg,msg:m=>S.msg=m,item:n=>{S.sel=Object.keys(V).find(K=>K.startsWith(pg.t+'|'+n))||S.sel}})}}
  else if(d.k!=null){const K=d.k,c=find(K);if(!c)return;touch(c,K,()=>{
    if(d.d&&c.k=='sw')V[K]=!V[K];
    else if(d.d){if(!c.opts){S.msg=c.why||NOOPT;return}if(Array.isArray(c.opts)){const i=c.opts.indexOf(V[K])+ +d.d;V[K]=c.opts[Math.max(0,Math.min(c.opts.length-1,i))]}else{const [a,z,s]=c.opts.r,f=c.opts.f||(x=>x+(c.opts.u||'')),n=parseFloat(String(V[K]).replace(/^[^\d-]+/,''));V[K]=f(Math.max(a,Math.min(z,n+d.d*s)))}}
    else if(d.o!=null){const o=[].concat(c.opts[+d.o])[0];if(b.getAttribute('aria-disabled'))S.msg=c.noWhy||'Greyed out, as in the picture.';else if(c.multi){const s=new Set(V[K]||[]);s.has(o)?s.delete(o):s.add(o);V[K]=[...s]}else V[K]=o;c.on?.(V,o)}
    else if(d.c!=null){const v=V[K],q=v.b[+d.c];if(q[3])S.msg=typeof q[3]=='string'?q[3]:'Greyed out, as in the picture.';else{q[2]=!q[2];S.msg=q[1]+(q[2]?': on.':': off.')}}
    else if(d.b){if(c.dlg)dlg({...c.dlg,v:c.dlg.opts?V[K]:undefined,input:c.dlg.input!=null?V[K]:undefined},(n,q)=>{if(n!=c.dlg.btn.at(-1))return;if(q.opts)V[K]=q.v;else if(q.input)V[K]=q.input;return c.dlg.done});else S.msg=c.msg||''}
   })}
  else return;ui()});
 el.addEventListener('input',e=>{const i=e.target,K=i.dataset.k;if(K==null||PL.contains(i))return;const c=find(K);S.sel=K;S.msg='';if(c.k=='card'){V[K].g=+i.value;i.closest('.cd').querySelector('output').textContent=(V[K].g>0?'+':'')+V[K].g.toFixed(V[K].f||0)+' dB'}else{V[K]=c.slide?c.opts[+i.value]:+i.value;i.closest('.t').querySelector('output').textContent=c.slide?V[K]:V[K]+c.u}i.style.setProperty('--f',(i.value-i.min)/(i.max-i.min)*100+'%')});
 el.addEventListener('change',e=>{if(e.target.dataset.k!=null&&!PL.contains(e.target)){S.ev=1;ui()}});
 function go(g){const q=/^\d+\.\d+$/.test(g)?g:(()=>{let r;tabs.some((t,ti)=>t.items.some((x,i)=>x.go==g&&drawn.has(ti+'.'+i)&&(r=ti+'.'+i)));if(!r)tabs.some((t,ti)=>t.items.some((x,i)=>x.go==g&&(r=ti+'.'+i)));return r})();if(!q)return;
  if(!drawn.has(q)){view(1);lst?.go(q);return}view(0);S.dlg=null;S.msg='';const A=all.filter(a=>item(a.pg.t,a.c.n)?.id==q),a=A.find(a=>!a.o||a.o==S.o)||A[0],w=A.find(a=>a.want)?.want,now=()=>rows(a.pg,S.o).flat().find(c=>c.n&&item(a.pg.t,c.n)?.id==q);S.t=a.pg.t;if(a.o)S.o=a.o;if(a.pg.when)V[a.pg.t+'|'+a.pg.when[0]]=a.pg.when[1];S.p=pgs().indexOf(a.pg);let c=now();if(!c&&w){for(const l in w)V[a.pg.t+'|'+l]=w[l];init(a.pg,S.o);c=now()}S.sel=c?key(a.pg,c,S.o):null;S.it=c?null:q;ui()}
 view(0);ui();return {act(a){if(a=='menu')view(0)},go,V,S,miss:el.miss,pages:P0}}
