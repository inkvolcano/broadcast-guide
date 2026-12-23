/* The site around the guides. The list of devices is catalog.js, made by build.cjs. */
{
const C=window.CATALOG||[],$=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const TYPE={camera:'Cameras',switcher:'Switchers',panel:'Control panels',recorder:'Recorders',router:'Routers',converter:'Converters',audio:'Audio mixers',monitor:'Monitors',streaming:'Streaming',graphics:'Graphics',intercom:'Intercom',accessory:'Accessories'};
const by=Object.fromEntries(C.map(c=>[c.id,c])),makers=[...new Set(C.map(c=>c.maker))].sort((a,b)=>C.filter(c=>c.maker==a).every(c=>c.consumer)-C.filter(c=>c.maker==b).every(c=>c.consumer)||a.localeCompare(b)),count=(n,a,b)=>n.toLocaleString('en')+' '+(n==1?a:b),TITLE=document.title,total=C.reduce((n,c)=>n+c.n,0);
const pic=c=>`<img data-p="${c.id}" width="${Math.round(c.pic[0])}" height="${Math.round(c.pic[1])}" alt="">`,short=c=>c.name.replace(/^Blackmagic /,'');
/* pictures come in one file per maker, fetched when the first of them comes near the window */
const packs={},pack=n=>packs[n]??=fetch('pics/'+n+'.json').then(r=>r.json()).catch(()=>({})),near=new IntersectionObserver(l=>{for(const {target:i,isIntersecting:v} of l)if(v){near.unobserve(i);const c=by[i.dataset.p];pack(c.home?'_home':slug(c.maker)).then(p=>{if(p[c.id])i.src=p[c.id]})}},{rootMargin:'500px'}),lazy=()=>document.querySelectorAll('img[data-p]:not([src])').forEach(i=>near.observe(i));
const models=c=>c.variants.length>1?count(c.variants.length,'model','models')+', ':'';

const sd=$('#sd'),dd=$('#dd');

/* ---------- home ---------- */
const best=C.filter(c=>c.shelf).sort((a,b)=>a.shelf-b.shelf);
$('#shelf').innerHTML=best.map(c=>`<a href="#${c.id}" style="--r:${(Math.sqrt(c.pic[0]/c.pic[1])).toFixed(2)}">${pic(c)}${esc(c.name)}</a>`).join('');
$('#big span').textContent=`Search ${total.toLocaleString('en')} parts and menus`;
$('#tries').innerHTML=['Lower the gain','Picture too dark','Set white balance','Fade to black','Add phantom power'].map(t=>`<button data-try="${t}">${t}</button>`).join('');
$('#mk').innerHTML=makers.map(m=>{const l=C.filter(c=>c.maker==m);return `<a href="#maker-${slug(m)}" data-m="${slug(m)}">${pic([...l].sort((a,b)=>b.n-a.n)[0])}<b>${esc(m)}</b><span>${count(l.length,'device','devices')}</span></a>`}).join('');
$('#ml').innerHTML=makers.map(m=>{const s=new Map;for(const c of C.filter(c=>c.maker==m))for(const [u,n,d] of c.man)if(c.main.includes(u)&&!s.has(u))s.set(u,[n,d]);return `<section><h3>${esc(m)}</h3><ul>${[...s].map(([u,[n,d]])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>${d?`<small>${esc(d)}</small>`:''}</li>`).join('')}</ul></section>`}).join('');
function gear(maker,type){
 const inM=C.filter(c=>maker?slug(c.maker)==maker:!c.consumer),types=Object.keys(TYPE).filter(t=>inM.some(c=>c.type==t)),l=inM.filter(c=>!type||c.type==type),mk=makers.find(m=>slug(m)==maker);
 const to=(m,t)=>'#'+(m&&t?`maker-${m}--${t}`:m?'maker-'+m:t?'type-'+t:'gear');
 $('#gh h2').textContent=mk?(type?mk+', '+TYPE[type].toLowerCase():mk):type?TYPE[type]:'All devices';
 $('#ty').innerHTML=(maker?`<a href="${to('',type)}">All manufacturers</a>`:'')+`<a href="${to(maker,'')}" ${type?'':'aria-current="true"'}>All types <small>${inM.length}</small></a>`+types.map(t=>`<a href="${to(maker,t)}" ${t==type?'aria-current="true"':''}>${TYPE[t]} <small>${inM.filter(c=>c.type==t).length}</small></a>`).join('');
 const g=type?[['',l]]:types.map(t=>[TYPE[t],l.filter(c=>c.type==t)]);
 const cards=l=>`<div class="cards">${l.map(c=>`<a href="#${c.id}"><i>${pic(c)}</i><b>${esc(c.name)}</b><span>${models(c)}${c.n.toLocaleString('en')} explanations</span></a>`).join('')}</div>`;
 $('#grid').innerHTML=g.filter(x=>x[1].length).map(([n,l])=>(n?`<h3>${esc(n)}</h3>`:'<br>')+cards(l)).join('');
 const con=C.filter(c=>c.consumer);$('#consumer').hidden=!!maker||!con.length;$('#cgrid').innerHTML='<br>'+cards(con);lazy();
 document.querySelectorAll('#mk a').forEach(a=>a.dataset.m==maker?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}

/* ---------- a guide, shown in a frame under the bar ---------- */
let now=null,variant='',frame=null,homeY=0,later=null;
const root=document.documentElement,dark=()=>root.dataset.theme?root.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches,theme=()=>{frame?.contentWindow?.postMessage({site:{theme:dark()?'dark':'light'}},'*');$('#mode span').textContent=dark()?'Light':'Dark';$('#mode').setAttribute('aria-label',dark()?'Switch to light mode':'Switch to dark mode')};
/* the switch: the choice stays in this browser and wins over the system setting */
let chosen='';try{chosen=localStorage.getItem('site-theme')||''}catch(e){}
$('#mode').onclick=()=>{chosen=dark()?'light':'dark';root.dataset.theme=chosen;try{localStorage.setItem('site-theme',chosen)}catch(e){}theme()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>theme());
function open(c,v,target){
 sd.close();dd.close();
 if(!now)homeY=scrollY;now=c;variant=c.variants.some(x=>x[0]==v)?v:c.multi?c.variants[0][0]:'';
 document.body.classList.add('guide');$('#where').hidden=false;$('#pick span').textContent=short(c);$('#pick').title=c.name;document.title=c.name;
 const s=$('#variant');s.hidden=!c.multi||c.variants.length<2;s.innerHTML=c.multi?c.variants.map(([i,n])=>`<option value="${esc(i)}" ${i==variant?'selected':''}>${esc(n)}</option>`).join(''):'';
 const g=$('#guide');g.hidden=false;g.innerHTML=`<p>Loading the ${esc(c.name)}…</p>`;frame=document.createElement('iframe');frame.title=c.name;frame.allow='fullscreen';
 if(c.pack)frame.name='g:'+c.dir;frame.src=(c.pack?'g/'+c.pack+'.html':c.dir+(c.multi?'/'+variant:'')+'/index.html')+'#~'+(c.multi?'':encodeURIComponent(variant))+'~'+encodeURIComponent(target||'')+'~'+(dark()?'dark':'light');frame.onload=theme;frame.style.position='relative';g.append(frame);scrollTo(0,0)}
function close(){if(!now)return;now=frame=null;$('#guide').hidden=true;$('#guide').innerHTML='';$('#where').hidden=true;document.body.classList.remove('guide');document.title=TITLE;scrollTo(0,homeY)}
const ok=s=>/^[A-Za-z0-9]+(-[A-Za-z0-9]+)*$/.test(s),addr=(c,v,t)=>'#'+c.id+(v&&ok(v)||t&&ok(t)?'--'+(v&&ok(v)?v:'0')+(t&&ok(t)?'--'+t:''):'');
const go=(c,v,t)=>{const h=addr(c,v,t);if(location.hash!=h){later=[c,v,t];location.hash=h}else open(c,v,t)};
function route(){
 let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
 if(later){const l=later;later=null;return open(...l)}
 const p=h.split('--');if(Object.hasOwn(by,p[0]))return open(by[p[0]],p[1]||'',p[2]||'');
 const was=!!now;close();const m=h.match(/^maker-(.+?)(?:--(.+))?$/),t=h.match(/^type-(.+)$/);
 gear(m&&makers.some(x=>slug(x)==m[1])?m[1]:'',m?.[2]in TYPE?m[2]:t?.[1]in TYPE?t[1]:'');
 if((m||t||h=='gear')&&!was)$('#gear').scrollIntoView();else if(h=='home'&&!was)scrollTo(0,0)}
addEventListener('hashchange',route);
addEventListener('message',e=>{const m=e.data?.site;if(!m||!frame||e.source!==frame.contentWindow)return;if(m.ready)theme();if(m.search)find();
 if('at'in m){if(!now.multi)variant=m.model||'';try{history.replaceState(null,'',addr(now,variant,m.at))}catch(e){}}});
new MutationObserver(()=>{if(chosen&&root.dataset.theme!=chosen)root.dataset.theme=chosen;theme()}).observe(root,{attributes:true,attributeFilter:['data-theme']});
$('#variant').onchange=e=>go(now,e.target.value);

/* ---------- search over every device ---------- */
let S=null,wait=null,fm='',all=null;const q=$('#q');
const load=()=>wait??=fetch('search.json').then(r=>r.json()).then(d=>{S=d.map(([id,l])=>({c:by[id],l:l.map(r=>({n:r[0],label:r[1],g:r[2],what:r[3],id:r[4],k:r[5],v:r[6],also:r[7],kind:r[8].t,pos:r[8].pos,steps:r[8].steps}))})).filter(x=>x.c);look()}).catch(e=>{console.error(e);wait=null;$('#sr').innerHTML='<p>The search list did not load. Close this and try again.</p>'});
function find(text){if(text!=null)q.value=text;all=null;if(!sd.open)sd.showModal();q.focus();q.select();look();load()}
const names=c=>c._d??=(c.name+' '+c.maker+' '+c.variants.map(v=>v[1]).join(' ')).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(x=>x.length>1&&!/^(and|control|panel|panels|camera|cameras|studio|monitoring|first|generation|converter|converters|broadcast|design|cinema)$/.test(x));
function look(){
 const text=q.value.trim(),w=text.toLowerCase().split(/\s+/).filter(Boolean),out=$('#sr');
 if(!w.length){$('#sf').innerHTML='';out.innerHTML='<p>Say it in your own words, such as “I want to lower the gain” or “picture too dark”. Or type the word printed on the device. You can add a device or brand name.</p>';return}
 if(!S){out.innerHTML='<p>Loading the list…</p>';return}
 /* a brand or model in the question narrows it down; the rest is what to look for */
 const inName=new Map,hits=[];for(const x of w)inName.set(x,C.filter(c=>names(c).includes(x)||x.length>3&&/\d/.test(x)&&names(c).some(n=>n.startsWith(x))));
 const devW=w.filter(x=>inName.get(x).length&&inName.get(x).length<C.length*.75),rest=w.filter(x=>!devW.includes(x)).join(' '),full=ASK.read(text),part=ASK.read(rest);
 for(const {c,l} of S){const d=devW.filter(x=>inName.get(x).includes(c)).length,r0=ASK.best(d?part:full,l,300),whole=d==w.length||d&&!part.words.length;
  if(!whole&&!r0.length)continue;hits.push({c,d,whole,r:whole&&!rest?[]:r0,s:d*30+(whole?20:0)+(r0[0]?.s||0)+(c==now?12:0)-(c.consumer?.5:0)})}
 const top=Math.max(0,...hits.map(h=>h.s));hits.sort((a,b)=>b.s-a.s||b.r.length-a.r.length);
 const named=hits.some(h=>h.d),keep=hits.filter(h=>named?h.d:h.s>=Math.min(top*.5,top-3)||h.s>4.5),ms=[...new Set(keep.map(h=>h.c.maker))].sort();if(!ms.includes(fm))fm='';
 $('#sf').innerHTML=ms.length>1?['',...ms].map(m=>`<button data-fm="${esc(m)}" aria-pressed="${m==fm}">${esc(m||'All makers')}</button>`).join(''):'';
 const l=keep.filter(h=>!fm||h.c.maker==fm),title=(devW.length?part:full).title;
 out.innerHTML=l.length?(title?`<h2>${esc(title)}</h2>`:'')+l.slice(0,40).map(({c,whole,r})=>{const m=all==c.id?300:l.length==1?12:3;return `<h3>${esc(c.name)}</h3>${whole?`<button class="row" data-c="${c.id}"><b>Open the guide</b><span>${models(c)}${c.n.toLocaleString('en')} explanations</span></button>`:''}${r.slice(0,m).map(({row:x,tip})=>`<button class="row" data-c="${c.id}" data-v="${esc(x.v)}" data-t="${esc(x.id)}"><b>${esc(x.n)}</b>${x.kind=='quirk'?'<small class="pl">User report</small>':x.label&&x.label.toLowerCase()!=x.n.toLowerCase()?`<small class="pl">${esc(x.label.replace(/\n/g,' '))}</small>`:''} <small>${esc(x.g)}${x.v?', '+esc(c.variants.find(v=>v[0]==x.v)?.[1]||''):''}${x.also>1?' and '+count(x.also-1,'other model','other models'):''}</small><span>${esc(x.what)}</span>${tip&&tip!=x.what?`<span class="tip">${esc(tip)}</span>`:''}</button>`).join('')}${r.length>m?`<button class="row more" data-all="${c.id}">Show all ${r.length} in this device</button>`:''}`}).join(''):'<p>Nothing found. Try other words, or the text printed on the device.</p>'}
q.oninput=()=>{all=null;look();$('#sr').scrollTop=0};q.onkeydown=e=>{if(e.key=='Enter')$('#sr .row')?.click()};
$('#sr').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.all){all=b.dataset.all;return look()}sd.close();go(by[b.dataset.c],b.dataset.v,b.dataset.t)};
$('#sf').onclick=e=>{const b=e.target.closest('button');if(b){fm=b.dataset.fm;look()}};
$('#find').onclick=()=>find();$('#big').onclick=()=>find();$('#tries').onclick=e=>{const b=e.target.closest('button');if(b)find(b.dataset.try)};
addEventListener('keydown',e=>{if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();find()}});

/* ---------- device list ---------- */
$('#dl').innerHTML=makers.map(m=>`<h3>${esc(m)}</h3>${C.filter(c=>c.maker==m).map(c=>`<a class="row" href="#${c.id}" data-d="${c.id}"><b>${esc(c.name)}</b> <small>${TYPE[c.type]}</small></a>`).join('')}`).join('');
$('#pick').onclick=()=>{document.querySelectorAll('[data-d]').forEach(a=>a.dataset.d==now?.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));dd.showModal();$('#dl [aria-current]')?.scrollIntoView({block:'center'})};
$('#dl').onclick=e=>{if(e.target.closest('a'))dd.close()};
for(const d of [sd,dd]){$('.x',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d)d.close()})}
theme();route();
}
