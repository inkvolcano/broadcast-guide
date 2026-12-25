/* VR-3 practice panel: a working copy of the switching, the sound mixer, the touch screen and the settings whose choices the manual gives. */
{
const M=VR3MENU,PG=M.pages,D=VR3,$=s=>document.querySelector(s),URL_=n=>'https://static.roland.com/assets/media/pdf/vr3_manual_e02.pdf#page='+n,esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),cp=x=>JSON.parse(JSON.stringify(x)),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),N4=[0,1,2,3];
const IT={};for(const p of Object.values(PG))for(const o of p.items)IT[o.id]=o;const PS=c=>Object.values(PG).filter(p=>p.cat==M.CATS[c]);
const SRC=['1','2','3','4','5/6','7/8','INT MIC'];
/* ---------- state. V holds only what was changed ---------- */
const S={pw:1};let V,pg=null,cat=0,open_=0,cur=null,pend=null,scr=0,note='',ask=null,held=0,mem,run=0,sr=0,autoT=0,snd=Array(7).fill(0),prev={pip:1,split:[0,1],key:[0,3]},hold=null,std='NTSC';
const KN0=()=>({...Object.fromEntries(N4.flatMap(i=>[['g'+i,.5],['hi'+i,.5],['lo'+i,.5],['pan'+i,.5]])),usb:.5,mic:0,l78:0,ph:.5,rev:0,out:.5,keyl:.5,f0:.7,f1:.7,f2:.7,f3:.7,f4:.7,ms:.7});
const fresh=()=>{V={};mem=Array(8).fill(null);Object.assign(S,{view:'INPUT',hide:0,fx:'MIX',on:0,to:null,p:0,comp:'',sec:-1,so:0,frz:0,ov:[.31,.26,.42],in_:[.6,.08,1/3,1/3],k:KN0()});hold=null};fresh();
const get=o=>V[o.id]!==undefined?V[o.id]:o.d,gid=id=>{if(!IT[id])throw Error('no '+id);return get(IT[id])},page=()=>pg?PG[pg]:null;
function set(o,v){V[o.id]=v;if(o.id=='tr/CH SCAN')autoT=performance.now();if(o.id=='setup/NTSC / PAL')note=v==std?'':'Turn the unit off and on. Only then it changes.'}
const T=500;/* 0.5 seconds, the start value of TRANSITION TIME */
/* ---------- the pictures ---------- */
const vin=n=>({n,l:''}),off=()=>(S.k.out-.5)*2;
function pics(){S.vin=N4.map(vin);const q={bg:vin(S.on)};if(S.to!=null)Object.assign(q,{to:vin(S.to),p:S.p,fx:S.fx});
 if(S.comp=='split'&&S.sec>=0)q.sp={pat:gid('split/PATTERN'),b:vin(S.sec),a:50,bc:50};if(S.sk=='pip'&&S.so>0&&S.sec>=0)q.in={s:vin(S.sec),b:S.in_,bw:3/720,bc:'#fff',sh:0,sc:'#000',tr:0,o:S.so};
 if(S.sk=='key'&&S.so>0&&S.sec>=0){const l=(S.k.keyl-.5)*2;q.key={s:vin(S.sec),k:l<0?'CHROMA '+gid('key/CHROMA KEY COLOR'):'LUMI '+gid('key/LUMI KEY COLOR'),a:Math.abs(l),o:S.so}}
 let P=q;if(S.frz){hold=hold||cp(P);P=hold}else hold=null;const f=off(),c=f<0?'#000':'#fff';S.pgm={...P,f:Math.abs(f),fc:c};S.fd=+(f!=0);S.live=[S.on];
 S.vb=N4.map(i=>S.comp?S.sec<0?'G':S.sec==i?'g':'':S.to==i?'G':S.on==i?'r':'')}
const anim=(ms,f,done)=>{const t0=performance.now(),s=()=>{const q=cl((performance.now()-t0)/ms,0,1);f(q);if(q<1)setTimeout(s,40);else done&&done();post()};s()};
function cutTo(n){if(S.to==n||S.to==null&&S.on==n)return;const me=++run;if(S.to!=null||S.comp||S.fx=='CUT'){S.on=n;S.to=null;return}S.to=n;S.p=0;anim(T,q=>{if(me==run)S.p=q},()=>{if(me==run){S.on=n;S.to=null}})}
const fadeIn=(a,b,done)=>{const me=++sr;anim(T,q=>{if(me==sr)S.so=a+(b-a)*q},()=>{if(me==sr)done&&done()})},PV={pip:'pinp',split:'split',key:'key'};
function keep(){if(S.sec<0)return;if(S.comp=='pip')prev.pip=S.sec;else if(S.comp)prev[S.comp]=[S.on,S.sec]}
function comp(c){const was=S.comp;run++;if(S.to!=null){S.on=S.to;S.to=null}keep();if(was==c){S.comp='';if(was!='split'&&S.sec>=0)fadeIn(S.so,0,()=>{if(!S.comp)S.sec=-1});else{S.sec=-1;S.so=0}return}
 sr++;S.comp=S.sk=c;S.so=0;S.sec=-1;if(gid(PV[c]+'/PREVIOUS SELECT')=='ON'){if(c=='pip')S.sec=prev.pip;else [S.on,S.sec]=prev[c];if(c!='split')fadeIn(0,1)}
 else note=c=='pip'?'Touch a picture on the screen for the background. Then press VIDEO SELECT for the inset.':c=='split'?'Touch a picture on the screen for side A. Then press VIDEO SELECT for side B.':'Touch a picture on the screen for the background. Then press VIDEO SELECT for the front picture, and turn KEY LEVEL.'}
const scan=()=>gid('tr/CH SCAN')=='ON',noHand='CH SCAN is on, so you cannot switch by hand.';
/* ---------- practice sound: made-up levels, only to move the meters ---------- */
const DB=v=>v<=0?null:(v-.7)*60,plus=(...a)=>a.some(v=>v==null)?null:a.reduce((x,y)=>x+y);
function levels(){const k=S.k,raw=SRC.map((_,i)=>snd[i]?i<4?-32+k['g'+i]*50:-12:null),f=[k.f0,k.f1,k.f2,k.f3,k.f4,k.l78,k.mic];S.inl=raw.slice(0,4);const a=raw.map((v,i)=>v==null?null:plus(Math.min(v,3),DB(f[i]))).filter(v=>v!=null);S.main=a.length?plus(Math.max(...a),DB(k.ms)):null}
function auto(){if(!S.pw||!scan()||S.to!=null||S.frz||S.comp)return;const s=parseInt(gid('tr/SCAN TIME'))||5,now=performance.now();if(now-autoT<s*1000)return;autoT=now+(S.fx=='CUT'?0:T);cutTo((S.on+1)%4);post()}
/* ---------- the menu ---------- */
const val=o=>pend&&pend.id==o.id?pend.v:get(o),show=o=>o.x?null:val(o)??o.v??'',items=()=>page().items.slice(scr*8,scr*8+8),parts=()=>Math.max(1,Math.ceil(page().items.length/8));
function els(){const ic=(c,on,q)=>({k:'icons',l:PS(c).map(p=>p.l),a:PS(c).map(p=>p.id),on,cur:q});if(!pg)return [{k:'bg'},{k:'pre'},{k:'cats',on:cat,cur:cur<3?cur:-1},ic(cat,-1,cur-3)];if(!page().pic)return [{k:'no'}];return [{k:'bg'},...items().map((o,i)=>({k:'row',i,l:o.n,v:show(o),cur:cur==o.id,a:'it:'+o.id})),{k:'strip'},ic(cat,PS(cat).findIndex(p=>p.id==pg),-1)]}
const root=()=>{pg=null;pend=null;ask=null;scr=0;cur=cat},goP=id=>{pg=id;cat=M.CATS.indexOf(PG[id].cat);open_=1;pend=null;ask=null;scr=0;cur=page().items[0]?.id??null},close=()=>{open_=0;pg=null;pend=null;ask=null;S.hide=0};
const curO=()=>typeof cur=='string'?IT[cur]:null;
function press(){if(ask){const f=ask.f;ask=null;f();return}if(!open_)return;if(!pg){if(cur<3){cat=cur;cur=3}else goP(PS(cat)[cur-3].id);return}const o=curO();if(!o)return;
 if(o.id=='setup/FACTORY RESET'){ask={q:'put everything back to the factory settings',f(){fresh();close();note='Everything is back at the factory settings. The eight memories are lost too.'}};return}
 if(/^mem\/(SAVE|LOAD)/.test(o.id)){const n=+val(o);pend=null;V[o.id]=String(n);if(/SAVE/.test(o.id)){mem[n-1]=cp({V,k:S.k,view:S.view,fx:S.fx,on:S.on,comp:S.comp,sk:S.sk,sec:S.sec,in_:S.in_});note=`The settings are saved in memory ${n}.`}else if(mem[n-1]){load(n);note=`Memory ${n} is loaded.`}else note=`Nothing was saved in memory ${n} here.`;return}
 if(pend){const p=pend;pend=null;set(IT[p.id],p.v)}}
function load(n){const m=cp(mem[n-1]);run++;sr++;S.to=null;V=m.V;delete m.V;Object.assign(S,m);S.so=+(S.comp&&S.sec>=0)}
const fixed='The manual does not give the choices for this setting, so you cannot change it here.';
function step(d){if(ask)return;if(!open_){const n=held?5:1;if(S.frz){note='FREEZE is on. The screen and VALUE do nothing now.';return}if(S.view=='OUTPUT'&&S.comp=='pip'&&S.sec>=0){const w=cl(S.in_[2]+d*n*.01,.1,1);S.in_[2]=S.in_[3]=w}else if(S.view=='OVERLAY')S.ov[2]=cl(S.ov[2]+d*n*.01,.15,1);else note='VALUE changes a setting in the menu, the size of the inset in the OUTPUT view, and the size of the output picture in the overlay view.';return}
 if(!pg){cur=cl(cur+d,0,7);return}const o=curO();if(!o)return;if(o.x){note='Press VALUE to start this.';return}if(!o.o){note=fixed;return}const i=o.o.indexOf(val(o)),n=held?10:1;pend={id:o.id,v:o.o[i<0?0:cl(i+d*n,0,o.o.length-1)]};note='Press VALUE to use this.'}
/* ---------- buttons ---------- */
function act(a){note='';if(a=='power'){S.pw=1-S.pw;close();run++;S.to=null;if(!S.pw)note='Off. What you did not save in a memory is lost on the unit.';else{std=gid('setup/NTSC / PAL');note=`The unit starts in ${std}.`;S.frz=0;const u=V['mem/POWER ON LOAD'];if(u&&mem[u-1]){load(+u);note+=` It starts with memory ${u}.`}autoT=performance.now()}return post()}if(!S.pw){note='The unit is off. Press POWER.';return post()}act_(a);post()}
function act_(a){const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),r=i<0?'':a.slice(i+1),n=+r;
 if(k=='ok')press();else if(k=='no'){ask=null;note='Cancelled.'}else if(k=='menu'){if(ask){ask=null;note='Cancelled.'}else if(!open_){open_=1;cat=0;root()}else if(pg)root();else close()}
 else if(k=='v')step(n);else if(k=='push')press();else if(k=='big')held=1-held;else if(k=='cat'){cat=n;root()}else if(k=='page')goP(r);
 else if(k=='scr'){const w=cl(scr+n,0,parts()-1);if(w==scr)note='There are no more lines this way.';else{scr=w;pend=null;cur=items()[0].id}}
 else if(k=='it'){if(pend&&pend.id!=r)pend=null;ask=null;cur=r}
 else if(k=='tap'){if(S.frz&&S.comp){note='FREEZE is on. The screen does nothing now.'}else if(scan())note=noHand;else cutTo(n)}else if(k=='out'){}
 else if(k=='vi'){if(S.comp){const first=S.sec<0;S.sec=n;if(S.comp!='split'&&first)fadeIn(0,1);return}if(scan()){note=noHand;return}cutTo(n)}
 else if(k=='co')comp(r);else if(k=='tr')S.fx=r;else if(k=='frz')S.frz=1-S.frz;
 else if(k=='view'){if(open_&&S.view==r)S.hide=1-S.hide;else{S.view=r;S.hide=0}}else if(k=='snd')snd[n]=1-snd[n];
 else if(k=='kn'){const [id,d]=r.split(':');if(!(id in S.k))throw Error('knob '+id);S.k[id]=cl(+(S.k[id]+ +d).toFixed(2),0,1)}else throw Error('act '+a)}
/* ---------- the page ---------- */
const K=(a,l,n,c='k')=>`<button class="${c}" data-a="${a}"${l?` data-l="${l}"`:''}>${n}</button>`,SK=(id,l)=>`<label><span>${l}</span><input type="range" data-k="${id}" min="0" max="1" step=".01" aria-label="${l}"></label>`;
$('#a').innerHTML=`<div class="top"><canvas id="c" width="1280" height="960" role="img" aria-label="Touch screen"></canvas><div class="side">${K('menu','menu','MENU','b')}<h3>VALUE</h3><div class="tri">${K('v:-1','','◀','b')}${K('push','','Press','b')}${K('v:1','','▶','b')}</div><button class="b" data-a="big" aria-pressed="false">Hold and turn</button></div></div>
<div id="why" aria-live="polite"></div><div id="list" hidden></div>
<div class="g"><canvas id="o" width="1300" height="480" role="img" aria-label="Main output and preview output"></canvas><div class="cap"><span>VIDEO OUTPUT 1 and 2</span><span>PREVIEW</span></div><p id="now"></p></div>
<section><h2>Video</h2><div class="two"><div class="g"><h3>MONITOR</h3><div>${K('view:INPUT','input','INPUT')}${K('view:OUTPUT','output','OUTPUT')}${K('view:OVERLAY','','Both at once: OVERLAY','b')}</div></div><div class="g"><h3>COMPOSITION</h3><div>${K('co:pip','pip','PinP')}${K('co:split','split','SPLIT')}${K('co:key','key','KEY')}</div></div>
<div class="g"><h3>VIDEO SELECT</h3><div class="big">${N4.map(i=>K('vi:'+i,'v'+i,i+1)).join('')}</div></div><div class="g"><h3>TRANSITION</h3><div>${['CUT','MIX','WIPE'].map(n=>K('tr:'+n,n,n)).join('')}</div></div></div>
<div class="two"><div class="g">${SK('out','OUTPUT FADE: BLACK, normal, WHITE')}</div><div class="g">${SK('keyl','KEY LEVEL: CHR KEY, middle, LUMI KEY')}</div></div><div class="g"><div class="big">${K('frz','frz','FREEZE')}</div></div></section>
<section><h2>Sound</h2><div class="two"><div class="g"><label>Knobs and faders of<select id="ch">${SRC.map((c,i)=>`<option value="${i}">${c}</option>`).join('')}</select></label><div id="chk"></div></div><div class="g">${SK('ms','MASTER')}${SK('usb','USB LEVEL')}${SK('ph','PHONES')}${SK('rev','REVERB')}</div></div>
<div class="g"><h3>Practice sound: made-up levels, only to move the meters</h3><div class="wr">${SRC.map((n,i)=>`<button class="b" data-a="snd:${i}" data-s="${i}" aria-pressed="false">${n}</button>`).join('')}</div></div></section><div class="g"><div>${K('power','','POWER button','b')}</div></div>`;
const c=$('#c'),x=c.getContext('2d'),ox=$('#o').getContext('2d');let hot=[],whyH='',listH='';
const chK=()=>{const i=+$('#ch').value;$('#chk').innerHTML=(i<4?[['g'+i,'GAIN'],['hi'+i,'EQ HI'],['lo'+i,'EQ LO'],['pan'+i,'PAN'],['f'+i,'Fader']]:[[['f4','Fader'],['l78','LEVEL'],['mic','LEVEL']][i-4]]).map(q=>SK(...q)).join('')};chK();
const pgl=p=>p.map(n=>`<a href="${URL_(n)}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ');
function why(){const p=page(),o=curO();let h='';if(note)h+=`<p><b>${esc(note)}</b></p>`;if(ask)h+=`<b>Do you want to ${ask.q}?</b><p>The unit asks this on its screen. The manual does not picture that.</p><button class="b" data-a="ok">Press VALUE</button> <button class="b" data-a="no">Cancel</button>`;
 else if(open_&&o){const r=M.range(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.w)}</p>${r?`<p class="o">Choices: ${esc(r)}</p>`:o.x||o.n=='VERSION'?'':`<p class="o">${fixed}</p>`}${o.o?'<p class="o">Turn VALUE to choose, then press it.</p>':''}${pgl(o.p)}`}
 else if(!note||open_)h+=p?`<b>${esc(p.t)}</b><p>The manual lists no settings here. It sends you to a separate MIDI document.</p>${pgl(p.p)}`:open_?`<b>MENU</b><p>Choose VIDEO, AUDIO or SYSTEM on the right, then a group at the bottom.</p>${pgl([44])}`:`<b>Practice panel</b><p>Touch a picture on the screen or press VIDEO SELECT to change the picture. Press MENU for the settings.</p>${pgl([22,44])}`;if(whyH!=h){whyH=h;$('#why').innerHTML=h}}
function list(){const p=page();let h='';if(p&&!p.pic&&p.items.length)h=`<b>${esc(p.t)}</b><p>A plain list, because the manual does not picture this screen. Empty means that the manual gives no value.</p>`+items().map(o=>{const on=cur==o.id;return `<button data-a="it:${esc(o.id)}" class="${on?'on':''}"><span>${esc(o.n)}</span><span>${esc(show(o)??'')}</span></button>${on&&o.o?'<div class="pm"><button data-a="v:-1" aria-label="Before">◀</button><button data-a="v:1" aria-label="Next">▶</button><button data-a="push">Use it</button></div>':''}`}).join('')+(parts()>1?'<div class="pm"><button data-a="scr:-1">▲</button><button data-a="scr:1">▼</button></div>':'');if(h==listH)return;listH=h;const e=$('#list');e.hidden=!h;e.innerHTML=h}
function post(){pics();levels();const k=S.k;S.fdr=[k.f0,k.f1,k.f2,k.f3,k.f4,k.ms];S.kn=k;if(!open_)S.hide=0;S.menu=S.pw&&open_?{els:els()}:null;hot=[];x.setTransform(1,0,0,1,0,0);D.draw(x,0,0,1280,960,S,hot);D.outs(ox,1300,480,S);why();list();lamps();$('#now').textContent=S.pw&&S.frz?'The output is frozen.':'';
 document.querySelectorAll('[data-k]').forEach(e=>e.value=k[e.dataset.k]);document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',!!snd[b.dataset.s]));$('[data-a=big]').setAttribute('aria-pressed',!!held);parent.postMessage({sim:{state:cp(S),h:document.documentElement.offsetHeight}},'*')}
function lamps(){const L=D.lights(S),q=c=>Array.isArray(c)?c[S.bl||0]:c;document.querySelectorAll('[data-l]').forEach(b=>{const v=q(L[b.dataset.l]),off=[D.C.off,D.C.dark,D.C.bar0].includes(v);if(b.classList.contains('b')){b.style.borderColor=off?'':v;return}if(/^v\d$/.test(b.dataset.l)){b.style.borderTopColor=off?'':v;b.style.borderTopWidth='9px'}else b.style.background=v})}
setInterval(()=>{if(document.hidden)return;S.bl=1-(S.bl||0);auto();if(S.pw&&(S.comp||S.to!=null||S.fd))lamps()},300);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});$('#ch').addEventListener('change',()=>{chK();post()});
document.addEventListener('input',e=>{const q=e.target.dataset.k;if(!q)return;note='';if(S.pw){let v=+e.target.value;if(/^(out|keyl|pan)/.test(q)&&Math.abs(v-.5)<.035)v=.5;S.k[q]=v}else note='The unit is off. Press POWER.';post()});
/* touch screen */
let dr=null;const at=e=>{const r=c.getBoundingClientRect(),bw=c.clientLeft;return [(e.clientX-r.left-bw)/(r.width-2*bw)*320,(e.clientY-r.top-bw)/(r.height-2*bw)*240]},under=(X,Y)=>{for(let i=hot.length-1;i>=0;i--){const [a,b,w,h]=hot[i];if(X>=a&&X<=a+w&&Y>=b&&Y<=b+h)return hot[i][4]}};
c.addEventListener('pointerdown',e=>{const [X,Y]=at(e);dr={X,Y,m:0};if(!S.pw||open_||S.frz)return;if(S.view=='OUTPUT'&&S.comp=='pip'&&S.sec>=0){dr.p=S.in_}else if(S.view=='OVERLAY'&&under(X,Y)=='out')dr.p=S.ov;if(dr.p){dr.h=dr.p[0];dr.v=dr.p[1];c.setPointerCapture(e.pointerId);e.preventDefault()}});
c.addEventListener('pointermove',e=>{if(!dr||!dr.p)return;const [X,Y]=at(e);if(Math.hypot(X-dr.X,Y-dr.Y)>3)dr.m=1;if(!dr.m)return;dr.p[0]=cl(dr.h+(X-dr.X)/320,0,1-dr.p[2]);dr.p[1]=cl(dr.v+(Y-dr.Y)/240,0,1-dr.p[2]);note='';post()});
c.addEventListener('pointerup',e=>{const d=dr;dr=null;if(!d||d.m)return;const a=under(...at(e));if(a)act(a);else if(!S.pw){note='The unit is off. Press POWER.';post()}else if(!open_&&S.view=='OVERLAY'){note='In the overlay view you cannot switch by touch. Use VIDEO SELECT.';post()}});c.addEventListener('wheel',e=>{if(pg){e.preventDefault();act('v:'+(e.deltaY<0?1:-1))}},{passive:false});
function goTo(g){close();note='';S.pw=1;if(g=='r'){open_=1;cat=0;root();return post()}const i=g.indexOf('/'),id=i<0?g:g.slice(0,i);if(!PG[id]||i>=0&&!IT[g])throw Error('go '+g);goP(id);if(i>=0){scr=Math.floor(PG[id].items.indexOf(IT[g])/8);cur=g}post()}
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go)goTo(g.go)});
window._sim=window.__sim={S,act,go:goTo,open:goTo,IT,gid,get pg(){return pg},get isOpen(){return open_},get cur(){return cur},get hot(){return hot},get note(){return note},get ask(){return ask},post};post();document.fonts&&document.fonts.ready.then(post);addEventListener('resize',post);
}
