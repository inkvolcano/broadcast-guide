/* The site around the guides. The list of devices is catalog.js, made by build.cjs. */
{
const C=window.CATALOG||[],$=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const TYPE={camera:'Cameras',lens:'Lenses and lens control',support:'Tripods, gimbals and robotics',prompter:'Prompters',switcher:'Switchers',panel:'Control panels',recorder:'Recorders',router:'Routers',converter:'Converters',audio:'Audio',wireless:'Wireless audio',intercom:'Intercom',monitor:'Monitors',measure:'Measuring gear',streaming:'Encoders and streaming',link:'Live links and wireless video',graphics:'Graphics',accessory:'Accessories'};
const by=Object.fromEntries(C.map(c=>[c.id,c])),makers=[...new Set(C.map(c=>c.maker))].sort((a,b)=>C.filter(c=>c.maker==a).every(c=>c.consumer)-C.filter(c=>c.maker==b).every(c=>c.consumer)||a.localeCompare(b)),count=(n,a,b)=>n.toLocaleString('en')+' '+(n==1?a:b),TITLE=document.title,total=C.reduce((n,c)=>n+c.n,0);
const pic=c=>`<img data-p="${c.id}" width="${Math.round(c.pic[0])}" height="${Math.round(c.pic[1])}" alt="">`,short=c=>c.name.replace(/^Blackmagic /,'');
/* pictures come in one file per maker, fetched when the first of them comes near the window */
const packs={},pack=n=>packs[n]??=fetch('pics/'+n+'.json').then(r=>r.json()).catch(()=>({})),near=new IntersectionObserver(l=>{for(const {target:i,isIntersecting:v} of l)if(v){near.unobserve(i);const c=by[i.dataset.p];pack(c.home?'_home':c.p).then(p=>{if(p[c.id])i.src=p[c.id]})}},{rootMargin:'500px'}),lazy=()=>document.querySelectorAll('img[data-p]:not([src])').forEach(i=>near.observe(i));
const models=c=>c.variants.length>1?count(c.variants.length,'model','models')+', ':'';

const sd=$('#sd'),dd=$('#dd');

/* ---------- home ---------- */
/* the number of devices is counted from the list, so it follows every build */
$('#find span').textContent=`Search ${count(C.length,'device','devices')}`;$('#big span').textContent=`Search ${total.toLocaleString('en')} parts and menus on ${count(C.length,'device','devices')}`;
/* the questions on the home page: each one opens the search with these words */
const FAQ=['Lower the gain','Picture too dark','Set white balance','Fade to black','Add phantom power'];
const fill=(id,l)=>$(id+' ul').innerHTML=l.map(t=>`<li><button data-try="${esc(t)}">${esc(t)}</button></li>`).join('');fill('#faq',FAQ);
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
let fm='',all=null;const q=$('#q');
/* the list comes in parts of about 5 MB, with the devices of a maker together. A question with a device or brand in it only gets the parts it needs; any other question gets them all, and shows what it has while the rest comes in. */
const S=[],got=new Set,asked=new Map,nParts=Math.max(...C.map(c=>c.s))+1;let queue=[],busy=0,failed=false,redraw=0;
const next=()=>{while(busy<4&&queue.length){const n=queue.shift();busy++;asked.set(n,1);fetch('find/'+n+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{for(const [id,l] of d)if(by[id])S.push({c:by[id],l:l.map(r=>({n:r[0],label:r[1],g:r[2],what:r[3],id:r[4],k:r[5],v:r[6],also:r[7],kind:r[8].t,pos:r[8].pos,steps:r[8].steps}))});got.add(n)}).catch(e=>{console.error(e);asked.delete(n);failed=true}).finally(()=>{busy--;next();clearTimeout(redraw);redraw=setTimeout(()=>{if(sd.open&&!prob)look()},queue.length||busy?250:0)})}};
const need=l=>{const w=l.filter(n=>!asked.has(n)&&!queue.includes(n));if(w.length){queue=[...w,...queue];next()}else{queue=[...l.filter(n=>queue.includes(n)),...queue.filter(n=>!l.includes(n))]}};
let later2=0;const needAll=()=>{clearTimeout(later2);later2=setTimeout(()=>{const l=[...Array(nParts).keys()];if(now)l.unshift(...l.splice(now.s,1));need(l)},250)};
/* the same window searches parts and menus, or problems and the makers' fixes */
let prob=false,P=null,pwait=null;
const loadP=()=>pwait??=fetch('problems.json').then(r=>r.json()).then(d=>{P=d.map(([id,man,none,l])=>({c:by[id],man,none,l})).filter(x=>x.c);look()}).catch(e=>{console.error(e);pwait=null;$('#sr').innerHTML='<p>The list of fixes did not load. Close this and try again.</p>'});
const setMode=p=>{prob=p;document.querySelectorAll('#sm button').forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.sm==p));q.placeholder=p?'What goes wrong?':'What do you want to do?';fm='';all=null;failed=false;if(p)loadP()};
function find(text,p=false){if(text!=null)q.value=text;setMode(p);if(!sd.open)sd.showModal();q.focus();q.select();look()}
$('#sm').onclick=e=>{const b=e.target.closest('button');if(b){setMode(!!b.dataset.sm);look();q.focus()}};
const names=c=>c._d??=(c.name+' '+c.maker+' '+c.variants.map(v=>v[1]).join(' ')).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(x=>x.length>1&&!/^(and|control|panel|panels|camera|cameras|studio|monitoring|first|generation|converter|converters|broadcast|design|cinema)$/.test(x));
const flat=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
/* a model as people type it: V-1HD, v1hd and V1 HD are the same. An exact name wins; otherwise the start or a part of a name will do, but never half a number: x32 is not X3200 */
const parts=c=>c._p??=[c.name,...c.variants.map(v=>v[1])].map(n=>n.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
const exact=(c,x,f)=>names(c).includes(x)||f.length>2&&parts(c).some(t=>t.some((_,i)=>{let k='';for(let j=i;j<t.length&&k.length<f.length;j++)k+=t[j];return k==f}));
const loose=(c,x,f)=>x.length>3&&flat(c.maker).replace(/\d+$/,'')==f||x.length>3&&/\d/.test(x)&&names(c).some(n=>n.startsWith(x)&&!(/\d$/.test(x)&&/\d/.test(n[x.length])))||/\d/.test(x)&&/[a-z]/.test(x)&&f.length>2&&parts(c).some(t=>{const n=t.join('');for(let i=n.indexOf(f);i>-1;i=n.indexOf(f,i+1))if(!(/\d/.test(f[0])&&/\d/.test(n[i-1]))&&!(/\d$/.test(f)&&/\d/.test(n[i+f.length])))return true});
const PLAIN=new Set(window.PLAIN||[]);
/* a brand can be an everyday word too: "no sound" is not about Sound Devices, "zoom in" not about Zoom. The full name of a brand of two words does count. */
const brand=(x,text)=>makers.some(m=>{const k=m.toLowerCase();return /\s/.test(k)&&k.split(/\s+/).includes(x)&&text.toLowerCase().includes(k)}),makerWord=new Set(makers.flatMap(m=>m.toLowerCase().split(/[^a-z0-9]+/)));
const inNames=w=>new Map(w.map(x=>{const f=flat(x),e=C.filter(c=>exact(c,x,f));return[x,e.length?e:C.filter(c=>loose(c,x,f))]}));
const chipRow=l=>`<div class="ch">${l.map(t=>`<button data-say="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
/* problems: the symptom, and if you like a brand or model. An open guide is searched first. */
/* a word such as "media" is in some model names, but in a question about a problem it is part of the message */
const common=x=>{if(/\d/.test(x)||makers.some(m=>m.toLowerCase().split(/\W+/).includes(x)))return false;let n=0;for(const p of P)if(p.l.some(y=>y.n.toLowerCase().split(/\W+/).includes(x))&&++n>9)return true;return false};
function lookP(){
 const text=q.value.trim(),w=text.toLowerCase().split(/\s+/).filter(Boolean),out=$('#sr');$('#sf').innerHTML='';
 if(!P){out.innerHTML='<p>Loading the list…</p>';return}
 const n=P.filter(x=>x.l.length).length;
 if(!w.length){const here=now&&P.find(x=>x.c==now);out.innerHTML=`<p>${here?.l.length?`Say what goes wrong with the ${esc(short(now))}, or type the message it shows.`:'Say what goes wrong, or type the message you see. Add the name of your device, such as “no picture V-1HD”.'} The fixes come from the makers' manuals, for ${count(n,'device','devices')} so far.</p>${chipRow(here?.l.length?FIX.chips(here.l):FIX.SYM.slice(0,14).map(s=>s.n))}`;return}
 const m=inNames(w),devW=w.filter(x=>m.get(x).length&&m.get(x).length<C.length*.75&&(brand(x,text)||!FIX.read(x).sy.length&&!common(x)&&!(PLAIN.has(x)&&makerWord.has(x)))),rest=w.filter(x=>!devW.includes(x)).join(' '),hits=[],bare=[];
 const most=Math.max(0,...C.map(c=>devW.filter(x=>m.get(x).includes(c)).length));
 for(const x of P){const d=devW.filter(k=>m.get(k).includes(x.c)).length;if(most&&d<most&&x.c!=now)continue;
  const r=rest?FIX.find(rest,x.l):x.l.map(y=>({x:y,s:1}));if(!r.length){if(d&&d==most)bare.push(x);continue}hits.push({...x,r,s:d*30+r[0].s+(x.c==now&&!most?40:0)-(x.c.consumer?.5:0)})}
 /* nothing for the device in the question: say so first, then show the same problem on other devices */
 const other=!hits.length;if(other)for(const x of P){const r=FIX.find(most&&rest||text,x.l);if(r.length)hits.push({...x,r,s:r[0].s+(x.c==now?40:0)})}
 const top=Math.max(0,...hits.map(h=>h.s));hits.sort((a,b)=>b.s-a.s||b.r.length-a.r.length);const keep=hits.filter(h=>h.c==now||h.s>=top*(top>=30?.1:.6)),ms=[...new Set(keep.map(h=>h.c.maker))].sort();if(!ms.includes(fm))fm='';
 if(ms.length>1)$('#sf').innerHTML=['',...ms].map(m=>`<button data-fm="${esc(m)}" aria-pressed="${m==fm}">${esc(m||'All makers')}</button>`).join('');
 const l=keep.filter(h=>!fm||h.c.maker==fm),un=most?C.filter(c=>devW.filter(x=>m.get(x).includes(c)).length==most&&!P.some(x=>x.c==c)):[],some=a=>a.length<7?a.map(c=>esc(c.name)).join(', '):a.slice(0,5).map(c=>esc(c.name)).join(', ')+` and ${a.length-5} more`;
 const non=bare.filter(x=>!x.l.length),had=bare.filter(x=>x.l.length),first=!most||!other?'':(had.length?`<h3>${had.length==1?esc(had[0].c.name):'The device you named'}</h3><p>${had.length==1?'Its':'The'} manual${had.length==1?' has':'s have'} no fix for ${rest?`“${esc(rest)}”`:'this'}${had.length==1?'':': '+some(had.map(x=>x.c))}.</p>${had.slice(0,3).map(x=>`<button class="row more" data-c="${x.c.id}" data-v="" data-t="fix:${esc(x.l[0].id)}">See the problems it does cover${had.length>1?': '+esc(x.c.name):''}</button>`).join('')}`:'')+(non.length==1?`<h3>${esc(non[0].c.name)}</h3><p>${esc(non[0].none||'We found no troubleshooting section and no list of error messages in its manual ('+non[0].man.join('; ')+').')}</p>`:non.length?`<p>We found no troubleshooting section and no list of error messages in the manuals of: ${some(non.map(x=>x.c))}.</p>`:'')+(un.length?`<p>We have not gone through the manual${un.length>1?'s':''} for problems yet of: ${some(un)}.</p>`:'')+(l.length&&rest?`<h2>The same problem on other devices</h2><p>These fixes are for other devices and may not fit yours.</p>`:'');
 out.innerHTML=first+(l.length>5&&!most?'<p>Many devices have this problem. Add the name of yours to see its own fix.</p>':'')+l.slice(0,30).map(({c,r})=>{const k=all==c.id?300:l.length==1?12:2;return `<h3>${esc(c.name)}</h3>${r.slice(0,k).map(({x})=>`<button class="row" data-c="${c.id}" data-v="${esc(x.m?.find(i=>c.variants.some(v=>v[0]==i))||'')}" data-t="fix:${esc(x.id)}"><b>${esc(x.n)}</b>${x.msg?'<small class="pl">Message</small>':''}${x.do.slice(0,3).map(([a,b])=>`<span class="do">${a?`<i>${esc(a)}${b?': ':'.'}</i>`:''}${esc(b)}</span>`).join('')}${x.do.length>3?`<small>and ${count(x.do.length-3,'more cause','more causes')}</small>`:''}</button>`).join('')}${r.length>k?`<button class="row more" data-all="${c.id}">Show all ${r.length} in this device</button>`:''}`}).join('')
  ||'<p>No fix found. Try other words, or type the message exactly as it shows.</p>'}
function look(){
 if(prob)return lookP();
 const text=q.value.trim(),w=text.toLowerCase().split(/\s+/).filter(Boolean),out=$('#sr');
 if(!w.length){$('#sf').innerHTML='';out.innerHTML='<p>Say it in your own words, such as “I want to lower the gain” or “picture too dark”. Or type the word printed on the device. You can add a device or brand name.</p>';return}
 /* a brand or model in the question narrows it down; the rest is what to look for. An everyday word that is also in some model name, such as "white" or "focus", only counts as a model next to a real one: "ursa mini", but not "white balance". */
 const inName=inNames(w),hits=[],dev=x=>inName.get(x).length&&inName.get(x).length<C.length*.75,sure=w.filter(x=>dev(x)&&(!PLAIN.has(x)||brand(x,text))),both=C.filter(c=>sure.length&&sure.every(x=>inName.get(x).includes(c)));
 const devW=w.filter(x=>sure.includes(x)||dev(x)&&both.some(c=>inName.get(x).includes(c))),score=c=>devW.reduce((n,x)=>n+inName.get(x).includes(c),0),most=Math.max(0,...C.map(score)),mine=devW.length?C.filter(c=>score(c)==most):[];clearTimeout(later2);
 const every=[...Array(nParts).keys()],want=mine.length?[...new Set(mine.map(c=>c.s))]:every;let left=want.filter(n=>!got.has(n)).length;if(left&&!failed)mine.length?need(want):needAll();
 const rest=w.filter(x=>!devW.includes(x)).join(' '),full=ASK.read(text),part=ASK.read(rest);
 for(const {c,l} of S){const d=mine.includes(c);if(mine.length&&!d)continue;const whole=d&&(!rest||!part.words.length),r0=whole&&!rest?[]:ASK.best(d?part:full,l,300);
  if(whole||r0.length)hits.push({c,d,whole,r:r0,s:(whole?20:0)+(r0[0]?.s||0)+(!d&&w.includes(c.maker.toLowerCase())?3:0)+(c==now?12:0)-(c.consumer?.5:0)})}
 /* the device in the question has nothing: say so, and look at the others */
 const none=!!mine.length&&!left&&!hits.length;if(none){left=every.filter(n=>!got.has(n)).length;if(left&&!failed)needAll();for(const {c,l} of S){if(mine.includes(c))continue;const r=ASK.best(part,l,300);if(r.length)hits.push({c,r,s:r[0].s+(c==now?12:0)-(c.consumer?.5:0)})}}
 const named=mine.length&&!none,top=Math.max(0,...hits.map(h=>h.s));hits.sort((a,b)=>b.s-a.s||b.r.length-a.r.length);
 const keep=hits.filter(h=>named||h.s>=Math.min(top*.5,top-3)||h.s>4.5);
 /* only everyday words: a device with just that name comes first */
 if(!mine.length){const l=C.filter(c=>w.every(x=>names(c).includes(x)&&c.name.toLowerCase().split(/[^\p{L}\p{N}]+/u).includes(x)));if(l.length<9)keep.unshift(...l.map(c=>({c,whole:true,r:[]})))}
 const ms=[...new Set(keep.map(h=>h.c.maker))].sort();if(!ms.includes(fm))fm='';
 $('#sf').innerHTML=ms.length>1?['',...ms].map(m=>`<button data-fm="${esc(m)}" aria-pressed="${m==fm}">${esc(m||'All makers')}</button>`).join(''):'';
 const l=keep.filter(h=>!fm||h.c.maker==fm),title=(devW.length?part:full).title,no=none?`<p>Nothing found for “${esc(rest)}” in the ${mine.length==1?esc(mine[0].name):'devices you named'}.${l.length?' These are other devices.':''}</p>`:'';
 const go2=/\b(no|not|wont|won't|doesn't|doesnt|can't|cant|geen|niet|error|alarm|fout)\b/i.test(text)?`<button class="to" data-prob="1">Something not working? Look for “${esc(text)}” in the problem solver</button>`:'';
 const more=!left?'':failed?'<p>Part of the search list did not load. Close this and try again.</p>':`<p>${l.length?'Still searching':'Searching'} ${mine.length&&!none?'':'the other devices'}…</p>`;
 out.innerHTML=go2+no+(l.length?more:'')+(l.length?(title?`<h2>${esc(title)}</h2>`:'')+l.slice(0,40).map(({c,whole,r})=>{const m=all==c.id?300:l.length==1?12:3;return `<h3>${esc(c.name)}</h3>${whole?`<button class="row" data-c="${c.id}"><b>Open the guide</b><span>${models(c)}${c.n.toLocaleString('en')} explanations</span></button>`:''}${r.slice(0,m).map(({row:x,tip})=>`<button class="row" data-c="${c.id}" data-v="${esc(x.v)}" data-t="${esc(x.id)}"><b>${esc(x.n)}</b>${x.kind=='quirk'?'<small class="pl">User report</small>':x.label&&x.label.toLowerCase()!=x.n.toLowerCase()?`<small class="pl">${esc(x.label.replace(/\n/g,' '))}</small>`:''} <small>${esc(x.g)}${x.v?', '+esc(c.variants.find(v=>v[0]==x.v)?.[1]||''):''}${x.also>1?' and '+count(x.also-1,'other model','other models'):''}</small><span>${esc(x.what)}</span>${tip&&tip!=x.what?`<span class="tip">${esc(tip)}</span>`:''}</button>`).join('')}${r.length>m?`<button class="row more" data-all="${c.id}">Show all ${r.length} in this device</button>`:''}`}).join(''):more||no&&' '||'<p>Nothing found. Try other words, or the text printed on the device.</p>')}
/* wait for a short pause in the typing: going through every device takes a phone a moment */
let typing=0;const typed=()=>{clearTimeout(typing);typing=0;all=null;look();$('#sr').scrollTop=0};q.oninput=()=>{clearTimeout(typing);typing=setTimeout(typed,150)};q.onkeydown=e=>{if(e.key=='Enter'){if(typing)typed();$('#sr .row')?.click()}};
$('#sr').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.say){q.value=b.dataset.say+(now?'':' ');look();return q.focus()}if(b.dataset.prob){setMode(true);return look()}if(b.dataset.all){all=b.dataset.all;return look()}sd.close();go(by[b.dataset.c],b.dataset.v,b.dataset.t)};
$('#sf').onclick=e=>{const b=e.target.closest('button');if(b){fm=b.dataset.fm;look()}};
fill('#sfaq',FIX.SYM.slice(0,8).map(s=>s.n));$('#sfaq').onclick=e=>{const b=e.target.closest('button');if(b)find(b.dataset.try,true)};$('#sbig').onclick=()=>find('',true);
$('#find').onclick=()=>find();$('#big').onclick=()=>find();$('#faq').onclick=e=>{const b=e.target.closest('button');if(b)find(b.dataset.try)};
addEventListener('keydown',e=>{if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();find()}});

/* ---------- device list ---------- */
$('#dl').innerHTML=makers.map(m=>`<h3>${esc(m)}</h3>${C.filter(c=>c.maker==m).map(c=>`<a class="row" href="#${c.id}" data-d="${c.id}"><b>${esc(c.name)}</b> <small>${TYPE[c.type]}</small></a>`).join('')}`).join('');
$('#pick').onclick=()=>{document.querySelectorAll('[data-d]').forEach(a=>a.dataset.d==now?.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));dd.showModal();$('#dl [aria-current]')?.scrollIntoView({block:'center'})};
$('#dl').onclick=e=>{if(e.target.closest('a'))dd.close()};
for(const d of [sd,dd]){$('.x',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d)d.close()})}
theme();route();
}
