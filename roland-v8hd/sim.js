/* V-8HD practice panel: a working copy of the switching and of the whole menu. */
{
const S=V8.start(),M=V8MENU,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-8HD_reference_v3_eng01_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
$('#a').innerHTML=`<canvas id="c" width="960" height="544" role="img" aria-label="Built-in monitor"></canvas>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="list" hidden></div>
<div id="why" aria-live="polite"></div>
<div class="g"><h3 id="xh">AUX / PinP SOURCE / MEMORY</h3><div class="row" style="grid-auto-flow:row;grid-template-columns:repeat(8,minmax(0,1fr))">${[1,2,3,4,5,6,7,8].map(n=>K('x'+n,n)).join('')}</div></div>
<div class="g"><h3>A / PGM</h3><div class="row" style="grid-auto-flow:row;grid-template-columns:repeat(8,minmax(0,1fr))">${[1,2,3,4,5,6,7,8].map(n=>K('a'+n,n)).join('')}</div><h3>B / PST</h3><div class="row" style="grid-auto-flow:row;grid-template-columns:repeat(8,minmax(0,1fr))">${[1,2,3,4,5,6,7,8].map(n=>K('b'+n,n)).join('')}</div></div>
<div class="two"><div class="g"><h3>Change the picture</h3><div>${K('cut','CUT')}${K('auto','AUTO')}${K('trans','<span id="tt"></span>')}</div></div><label>Video fader: A to B<input type="range" id="f" min="0" max="1" step=".01" value="0"></label>
<div class="g"><h3>MODE</h3><div>${K('mode','<span id="md"></span>')}${B('hold:mode','Hold MODE')}</div></div><label>OUTPUT FADE: black, normal, white<input type="range" id="fd" min="-1" max="1" step=".05" value="0"></label>
<div class="g"><h3>PinP 1</h3><div>${K('p1pvw','PVW')}${K('p1on','ON')}</div></div><div class="g"><h3>PinP 2</h3><div>${K('p2pvw','PVW')}${K('p2on','ON')}</div></div>
<div class="g"><h3>DSK</h3><div>${K('dskpvw','PVW')}${K('dskon','ON')}</div></div><div class="g"><h3>SPLIT / VFX</h3><div>${K('spa','A')}${K('spb','B')}</div></div>
<div class="g"><h3>USER</h3><div>${K('user1','FREEZE')}${K('user2','AUTO SWITCHING')}</div></div><div class="g"><h3>Still image</h3><div>${K('cap','CAPTURE IMAGE')}</div></div></div>`;

/* ---------- menu ---------- */
const PICS=V8PIC.pic,val={},key=(c,s,n,o,sub)=>[c,s,n,sub||'',o.n].join('|');
const PIC={'FRAME RATE':'59.94Hz','CTL/EXP TYPE':'OFF'};                    // start values taken from the manual's own screen pictures (pages 8 and 64)
const first=(ci,si,ni,o)=>{const c=M.cats[ci];if(o.nodef){if(o.n=='OUTPUT ASSIGN')return ['PROGRAM','PREVIEW','MULTI-VIEW'][ni];if(PIC[o.n])return PIC[o.n];if(/CATEGORY$|^KEYPAD/.test(o.n))return 'N/A';return null}return o.def};
let m=null,ask=null,ed=0;                               // m: {lv:'main'|'sub'|'items'|'deep', c, s, n, d, cur:[...]}
const get=(o,sub)=>{const k=key(m.c,m.s,m.n,o,sub);return val[k]??first(m.c,m.s,m.n,o)};
const look=(cat,name,n=0)=>{const ci=M.cats.findIndex(c=>c.n==cat);for(const [si,s] of M.cats[ci].subs.entries())for(const o of s.items)if(o.n==name)return val[key(ci,si,n,o)]??first(ci,si,n,o)};
const put=(cat,name,v,n=0)=>{const ci=M.cats.findIndex(c=>c.n==cat);for(const [si,s] of M.cats[ci].subs.entries())for(const o of s.items)if(o.n==name)val[key(ci,si,n,o)]=v};
const shown=(list,sub)=>list.filter(o=>!o.when||o.when[1].includes(String(get(list.find(x=>x.n==o.when[0]),sub))));
const names=c=>c.subs.flatMap((s,si)=>s.names.map((n,ni)=>({n,si,ni})));
/* order of the lines: first the pages that the manual pictures, then everything else */
const base=()=>{const s=M.cats[m.c].subs[m.s];return m.lv=='deep'?m.d.sub:s.items};
const val1=o=>get(o,m.lv=='deep'?m.d.n:'');
const met=o=>!o.when||o.when[1].includes(String(val1(base().find(x=>x.n==o.when[0]))));
function plan(){const all=base(),by=n=>all.find(x=>x.n==n),f=PICS[m.lv=='deep'?m.d.n:M.cats[m.c].n+'/'+m.s],used=new Set;
 const g=(n,on)=>{const o=by(n);return !o?null:on&&!met(o)?'---':val1(o)};
 const pages=(f?f(g,m.n):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {l:''};if(x[0]=='=')return {l:x.slice(1)};const [,l,b='']=x.match(/^([^>]*)>?(.*)$/);if(b[0]=='~')return {l,v:b.slice(1)};const [n,w]=(b||l).split('?'),o=by(n);if(!o)throw Error('layout: '+x);used.add(o);const y=w&&w.split('=');return met(o)&&(!w||String(g(y[0]))==y[1])?{l,o}:{l,v:'---'}})}));
 return {pages,rest:all.filter(o=>!used.has(o)&&met(o))}}
const rows=()=>{const c=M.cats[m.c];if(m.lv=='main')return M.cats;if(m.lv=='sub')return names(c);const q=plan();return [...q.pages.flatMap(p=>p.r.filter(r=>r.o).map(r=>r.o)),...q.rest]};
const cur=()=>rows()[m.cur.at(-1)];
const fps=()=>parseFloat(look('SYSTEM','FRAME RATE'));
const sh=o=>{if(o.t=='enter')return 'ENTER';if(o.t=='exec')return 'EXEC';if(o.t=='info')return o.v;const v=val1(o);if(v==null)return '';if(o.n=='DELAY')return `${v.toFixed(1)}msec(${(v*fps()/1000).toFixed(1)}frame)`;if(M.cats[m.c].n=='STILL IMAGE'&&/^STILL/.test(v))return (S.stills[v.slice(6)-1]?'*':'')+v;const q=/^MEMORY (\d+)$|^MACRO (\d+)$/.exec(v);return q?`${q[1]||q[2]}:  ${v.replace(' ','')}`:M.fmt(o,v)};
function enterCat(i){m.c=i;const n=names(M.cats[i]);if(n.length>1){m.lv='sub';m.cur=[i,0]}else{m.lv='items';m.s=0;m.n=0;m.cur=[i,0]}}
const say=t=>{note=t};
function push(){if(!m)return;if(ask){const q=ask;ask=null;if(q.y){q.f();say('The unit shows the message COMPLETE when it is done.')}return}
 const o=cur();if(m.lv=='main')return enterCat(m.cur.at(-1));if(m.lv=='sub'){m.s=o.si;m.n=o.ni;m.lv='items';m.cur.push(0);return}
 if(ed){ed=0;if(o.ask)confirm(o);return}
 if(o.t=='exec')return confirm(o);if(o.t=='enter'){if(o.sub?.length&&m.lv!='deep'){m.d=o;m.lv='deep';m.cur.push(0)}else say(`On the unit, ${o.n} opens a screen of its own. That screen is not rebuilt here.`);return}
 if(o.t=='info')return;ed=1}
/* the question box, only where the manual pictures it; anything else is done at once */
function confirm(o){const c=M.cats[m.c],q=V8PIC.ask[c.n+'/'+o.n],v=get(o,m.lv=='deep'?m.d.n:'');
 const f=()=>{if(o.n=='FACTORY RESET'){for(const k in val)delete val[k];Object.assign(S,V8.start());$('#f').value=0;$('#fd').value=0;rest=0;latch=true;sync()}if(o.n=='LOAD'&&c.n=='PRESET MEMORY')S.mem=parseInt(String(v).replace(/\D+/,''));if(o.n=='DELETE STILL IMAGE')v=='ALL'?S.stills.fill(0):S.stills[v.slice(6)-1]=0;
  if(/^(SWAP|COPY) SETTINGS/.test(o.n)&&c.n=='PinP'){const sw=o.n[0]=='S',it=c.subs[0].items;for(const x of it){if(x.t=='exec')continue;const a=look('PinP',x.n,m.n),b=look('PinP',x.n,1-m.n);put('PinP',x.n,b,m.n);if(sw)put('PinP',x.n,a,1-m.n)}sync()}};
 if(q)ask={y:0,f,t:q[1].map(x=>x.replace('#',v=='ALL'?'ALL':String(v).replace(/\D+/,''))),b:(q[2]||'NO YES').split(' '),q:q[2]?'':'ARE YOU SURE?'};else{f();say(`${o.n}: done on the unit. Nothing else changes in this practice panel.`)}}
function turn(d,big){if(!m)return;if(ask){ask.y=d>0?1:0;return}
 const r=rows(),i=m.cur.length-1;if(!ed){m.cur[i]=Math.max(0,Math.min(r.length-1,m.cur[i]+d));return}
 const o=cur(),k=key(m.c,m.s,m.n,o,m.lv=='deep'?m.d.n:''),v=val[k]??first(m.c,m.s,m.n,o);
 const o0=o;if(o.t=='opt')val[k]=o.o[Math.max(0,Math.min(o.o.length-1,o.o.indexOf(v)+d))];else val[k]=Math.round(Math.max(o.min,Math.min(o.max,v+d*o.step*(big?10:1)))*100)/100;
 if(o.n=='ALL SW & VOLUME')for(const x of m.d.sub)val[key(m.c,m.s,m.n,x,m.d.n)]=val[k];if(o.n=='ALL AUDIO FOLLOW')for(let j=1;j<9;j++)put('AUDIO FOLLOW','INPUT '+j,val[k]);sync(o.n);m.cur[i]=Math.max(0,rows().indexOf(o0))}
function back(){if(S.cap){S.cap=0;return}if(!m)return;if(ask){ask=null;return}if(ed){ed=0;return}if(m.lv=='main'){m=null;return}m.cur.pop();if(m.lv=='deep')m.lv='items';else if(m.lv=='items')m.lv=names(M.cats[m.c]).length>1?'sub':'main';else m.lv='main';if(m.lv=='main')m.cur=[m.c]}
function reset(){if(!m||m.lv=='main'||m.lv=='sub')return;const o=cur();if(o.def!=null){val[key(m.c,m.s,m.n,o,m.lv=='deep'?m.d.n:'')]=o.nodef?first(m.c,m.s,m.n,o):o.def;ed=0;sync(o.n)}}
/* menu settings that change the picture here */
const chan=v=>v.startsWith('STILL')?8+ +v.slice(6):+v.slice(5);
function sync(){S.tt=look('MIX/WIPE','TRANSITION TYPE');S.wt=look('MIX/WIPE','WIPE TYPE');const op=look('SYSTEM','PANEL OPERATION');if(op!=S.op){S.op=op;if(op!='A/B'&&S.t>=1)[S.A,S.B]=[S.B,S.A];S.t=op=='A/B'?(S.f>.5?1:0):0;rest=S.f>.5?1:0;if(op!='A/B'){}}
 S.p.forEach((p,i)=>{p.src=chan(look('PinP','PinP SOURCE',i));p.h=look('PinP','WINDOW: POSITION H',i);p.v=look('PinP','WINDOW: POSITION V',i);p.s=look('PinP','WINDOW: SIZE',i);p.z=look('PinP','VIEW: ZOOM',i);p.sh=look('PinP','WINDOW: SHAPE',i);p.bc=look('PinP','WINDOW: BORDER COLOR',i);p.bw=look('PinP','WINDOW: BORDER WIDTH',i)});
 S.split=[0,1].map(i=>+(look('SPLIT/VFX','SPLIT/VFX',i)=='ON'));S.vt=[0,1].map(i=>look('SPLIT/VFX','SPLIT/VFX TYPE',i));S.at=look('AUTO SWITCHING','TYPE');S.dsrc=look('DSK','DSK MODE')=='EXTERNAL KEY'?look('DSK','FILL SOURCE'):look('DSK','DSK SOURCE');
 for(const [k,n] of [['lab','MULTI-VIEW LABEL'],['tal','TALLY FRAME'],['ind','AUX/PinP INDICATOR'],['met','AUDIO LEVEL METER']])S[k]=+(look('SYSTEM',n)=='ON');S.lay=look('SYSTEM','MULTI-VIEW LAYOUT');S.pos=look('SYSTEM','ON SCREEN MENU');
 for(let n=1;n<9;n++){const s=n>6?1:0,c=M.cats[0],o=c.subs[s].items.find(x=>x.n=='INPUT ASSIGN'),v=val[key(0,s,s?n-7:n-1,o)]??'HDMI';S.asn[n-1]=v=='HDMI'?n:8+ +v.slice(6)}
 const fz=look('FREEZE','FREEZE')=='ON';if(fz&&!S.frz)S.fT=S.T;S.frz=+fz;S.as=+(look('AUTO SWITCHING','AUTO SWITCHING')=='ON')}
/* open a setting from the list beside the panel: "cat.sub.item.deep" */
function go(s){const [c,b,i,d]=s.split('.').map(Number);ask=null;ed=0;const ct=M.cats[c],o=ct.subs[b].items[i];m={lv:'items',c,s:b,n:0,cur:[c]};if(names(ct).length>1)m.cur.push(names(ct).findIndex(x=>x.si==b));
 const show=x=>{if(x?.when){const it=ct.subs[b].items,w=it.find(y=>y.n==x.when[0]);show(w);if(!x.when[1].includes(String(get(w)))){val[key(c,b,0,w)]=x.when[1][0];sync()}}};show(o);m.cur.push(Math.max(0,rows().indexOf(o)));
 if(d>=0){m.d=o;m.lv='deep';const x=o.sub[d];if(x.when)val[key(c,b,0,o.sub.find(y=>y.n==x.when[0]),o.n)]=x.when[1][0];m.cur.push(Math.max(0,rows().indexOf(x)))}}
const pad=n=>String(n).padStart(2,' '),title=()=>{const c=M.cats[m.c];return m.lv=='main'?'MENU':m.lv=='sub'?c.n:m.lv=='deep'?m.d.n:c.subs[m.s].names[m.n]||c.n};
/* what the monitor draws: a pictured page, or null */
function menu(){if(!m)return null;const r=rows(),i=m.cur.at(-1),T={title:title(),dlg:ask&&{t:ask.t,q:ask.q,b:ask.b,y:ask.y}};
 if(m.lv=='main')return i<10?{...T,p:7,pg:' 1',pgs:' 2',lines:r.slice(0,10).map((o,j)=>[`${pad(o.no)}:${o.n}`,'',+(j==i)])}:null;
 if(m.lv=='sub')return M.cats[m.c].n=='VIDEO OUTPUT'?{...T,p:7,pg:' 1',pgs:' 1',lines:r.map((o,j)=>[`${pad(j+1)}:${o.n}`,'',+(j==i)])}:null;
 const o=r[i],P=plan().pages.find(q=>q.r.some(x=>x.o==o));return P?{...T,p:P.p,pg:pad(P.i),pgs:pad(P.t),lines:P.r.map(x=>[x.l,x.o?sh(x.o):x.v||'',x.o==o?(ed?2:1):0])}:null}
/* everything the manual lists but does not picture */
function list(){const el=$('#list');if(!m||menu()){el.hidden=true;el.innerHTML='';return}el.hidden=false;const r=rows(),i=m.cur.at(-1),lv=m.lv,from=lv=='main'?10:lv=='sub'?0:r.length-plan().rest.length;
 const h=`<b>${esc(lv=='main'?'More categories':title())}</b><p>${lv=='deep'&&/LIST EDIT/.test(m.d.n)?'The unit has its own screens for this. They are not rebuilt here.':'The manual lists these but shows no picture of the screen, so this is a plain list, not the real layout.'}</p>${r.slice(from).map((o,j)=>{const k=from+j;return `<button data-r="${k}" class="${k==i?'on':''}"><span>${esc(o.n)}</span><span class="${k==i&&ed?'ed':''}">${lv=='main'||lv=='sub'?'':esc(sh(o))}</span></button>`}).join('')}${ask?`<p>${esc(ask.t.join(' '))} ${esc(ask.q)}</p>`:''}`;if(el.innerHTML!=h)el.innerHTML=h}

/* ---------- switching ---------- */
let rest=0,latch=true,raf=0,anim=[];
const secs=n=>look('TRANSITION TIME',n);
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const step=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)}
function done(){if(look('SYSTEM','EFFECTS TRANSITION SYNC')=='ON')for(const l of [S.p[0],S.p[1],S.d])l.on=l.pvw?1:0;if(look('SYSTEM','AUX LINKED PGM')!='OFF')S.aux=S.t>=1?S.B:S.A}
function take(cut){if(S.busy||S.t>0&&S.t<1)return;const ab=S.op=='A/B',to=ab&&S.t>=1?0:1;S.dir=to?0:1;const fin=()=>{S.busy=0;if(!ab){[S.A,S.B]=[S.B,S.A];S.t=0}else{S.t=to;latch=Math.abs(S.f-S.t)<.02}done()};if(cut){S.t=to;fin();return}S.busy=1;ease(secs('MIX/WIPE TIME'),q=>S.t=to?Math.min(.999,Math.max(.001,q)):Math.min(.999,Math.max(.001,1-q)),fin)}
function fader(v){S.f=v;if(S.busy)return;if(S.op=='A/B'){if(!latch){if(Math.abs(v-S.t)<.04)latch=true;else return}if(S.t<=0)S.dir=0;if(S.t>=1)S.dir=1;const was=S.t;S.t=v;if((v<=0||v>=1)&&was!=v)done()}else{const p=Math.abs(v-rest);S.dir=0;S.t=p;if(p>=1){[S.A,S.B]=[S.B,S.A];S.t=0;rest=v;done()}}}
const layer=(l,n)=>{if(l.on>0&&l.on<1)return;const to=l.on?0:1;ease(secs(n),q=>l.on=to?q:1-q,()=>l.on=to)};
const LOCKS=[[/^a\d$/,a=>`A/PGM ${a[1]} SW`],[/^b\d$/,'B/PST 1-8 SW'],[/^cut$/,'CUT SW'],[/^auto$/,'AUTO SW'],[/mode$/,'MODE SW'],[/^trans$/,'TRANSITION SW'],[/^fader/,'VIDEO FADER'],[/^spa/,'SPLIT/VFX A BLOCK'],[/^spb/,'SPLIT/VFX B BLOCK'],[/^p1/,'PinP 1 BLOCK'],[/^p2/,'PinP 2 BLOCK'],[/^dsk/,'DSK BLOCK'],[/^user1$/,'USER 1 SW'],[/^user2$/,'USER 2 SW'],[/^cap$/,'CAPTURE IMAGE SW'],[/^fade:/,'OUTPUT FADE']];
const locked=a=>{let n=LOCKS.find(l=>l[0].test(a))?.[1];if(n?.call)n=n(a);if(/^x\d/.test(a))n=['AUX SW','PinP 1 SOURCE SW','PinP 2 SOURCE SW','MEMORY SW','MACRO SW'][S.mode];if(!n)return;const ci=19,it=M.cats[ci].subs[0].items.find(o=>o.n=='PANEL LOCK');return val[key(ci,0,0,it.sub.find(o=>o.n==n),'PANEL LOCK')]=='ON'};
let seq=0,note='';
function act(a){note='';const q=a.match(/^(a|b|x)(\d)$/);
 if(a=='power'){S.pw=1-S.pw;m=null;S.cap=0;return post()}if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(locked(a)){note='This control is locked. On the unit the MENU button blinks. Unlock it in SYSTEM, PANEL LOCK.';return post()}
 if(S.cap&&a!='exit'&&a!='cap'){if(S.cap==1&&q?.[1]=='a'){S.slot=+q[2];S.cap=2;note='Now press the input you want to capture on the A row, or CUT for the program picture.'}else if(S.cap==2&&(q?.[1]=='a'||a=='cut')){S.stills[S.slot-1]=1;S.cap=0;note='The unit shows COMPLETE. Then EXIT ends the capture.'}return post()}
 if(q){const n=+q[2];if(q[1]=='x'){if(S.mode==0)S.aux=n;else if(S.mode<3){put('PinP','PinP SOURCE','HDMI '+n,S.mode-1);sync()}else if(S.mode==3){S.mem=n;note=`Memory ${n} is recalled. On the unit all stored settings change with it.`}else note=`On the unit this runs macro ${n}, if something is recorded in it.`}else S[q[1].toUpperCase()]=n}
 else if(a=='cut'||a=='auto')take(a=='cut');else if(a=='trans'){put('MIX/WIPE','TRANSITION TYPE',S.tt=='MIX'?'WIPE':'MIX');sync()}
 else if(a=='mode')S.mode=S.mode==4?0:(S.mode+1)%4;else if(a=='hold:mode')S.mode=4;
 else if(/^p[12]pvw$/.test(a)){const p=S.p[a[1]-1];p.pvw=1-p.pvw}else if(/^p[12]on$/.test(a))layer(S.p[a[1]-1],`PinP ${a[1]} TIME`);
 else if(/^p[12]:/.test(a)){const i=a[1]-1,[,n,d]=a.split(':'),o={h:'WINDOW: POSITION H',v:'WINDOW: POSITION V',s:'WINDOW: SIZE',z:'VIEW: ZOOM'}[n],lim={h:[-50,50],v:[-50,50],s:[10,100],z:[100,400]}[n];put('PinP',o,Math.max(lim[0],Math.min(lim[1],look('PinP',o,i)+ +d)),i);if(!S.p[i].on)S.p[i].pvw=1;sync();if(n=='v')note='POSITION V: '+look('PinP',o,i)+'%. The manual does not say if a higher number means up or down, so the direction here is not confirmed.'}
 else if(a=='dskpvw')S.d.pvw=1-S.d.pvw;else if(a=='dskon')layer(S.d,'DSK TIME');
 else if(/^sp[ab]$/.test(a)){const i=+(a[2]=='b'),on=look('SPLIT/VFX','SPLIT/VFX',i)=='ON';put('SPLIT/VFX','SPLIT/VFX',on?'OFF':'ON',i);if(!on&&/SPLIT/.test(look('SPLIT/VFX','SPLIT/VFX TYPE',i)))put('SPLIT/VFX','SPLIT/VFX','OFF',1-i);sync()}
 else if(a=='user1'){put('FREEZE','FREEZE',S.frz?'OFF':'ON');sync()}else if(a=='user2'){put('AUTO SWITCHING','AUTO SWITCHING',S.as?'OFF':'ON');seq=performance.now();sync();note=!S.as?'':S.at=='INPUT SCAN'?'Input scan: the picture changes by itself, after the time set for each input.':S.at?'On the unit this now runs as '+S.at+'.':'The manual does not say which type is set from the factory. Choose TYPE in the AUTO SWITCHING menu to see it work.'}
 else if(a=='cap'){S.cap=S.cap?0:1;if(S.cap)note='Press a blinking A button to choose where to store the picture (STILL 1 to 8).'}
 else if(a=='menu'){if(m)m=null;else m={lv:'main',c:0,s:0,n:0,cur:[0]};ed=0;ask=null}else if(a=='exit')back();else if(a=='hold:exit'||a=='hold:push')reset();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(a.startsWith('fader:')){$('#f').value=a.slice(6);fader(+a.slice(6))}else if(a.startsWith('fade:')){$('#fd').value=a.slice(5);S.fade=+a.slice(5)}
 post()}

/* ---------- drawing and messages ---------- */
const cx=$('#c').getContext('2d');
function why(){let h;if(note)h=`<p>${esc(note)}</p>`;else if(m){const o=cur(),c=M.cats[m.c];if(m.lv=='main')h=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p><p class="o">Push VALUE to open it.</p>${pg(o.p)}`;else if(m.lv=='sub')h=`<b>${esc(o.n)}</b><p>${esc(c.what)}</p>${pg(c.subs[o.si].p)}`;else h=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(M.opts(o))}</p>`:''}${pg(o.p)}`}
 else h=`<b>Practice panel</b><p>Press MENU, or switch sources with the A and B rows, CUT, AUTO and the fader. The numbered tiles stand in for your cameras.</p>${pg(7)}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
const pg=p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`;
let bl=0;
function post(){S.menu=menu();S.mo=+!!m;list();const L=V8.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#tt').textContent='TRANSITION: '+S.tt;$('#md').textContent=['AUX','PinP 1 SOURCE','PinP 2 SOURCE','MEMORY','MACRO'][S.mode];$('#xh').textContent='AUX / PinP SOURCE / MEMORY buttons, now: '+$('#md').textContent;$('#f').value=S.f;
 V8.draw(cx,960,544,S);why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let hidden=false;new IntersectionObserver(e=>hidden=!e[0].isIntersecting).observe($('#c'));
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(S.as&&S.at=='INPUT SCAN'&&!S.busy&&!S.cap){const n=S.op=='A/B'&&S.t>=1?'A':'B',c=S.op=='A/B'&&S.t>=1?S.B:S.A,w=parseFloat(look('AUTO SWITCHING',`INPUT ${c} TIME`));if(performance.now()-seq>(w||5)*1000){seq=performance.now();S[n]=c%8+1;take(0)}}const L=V8.lights(S);if(Object.values(L).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){if(ed){ed=0}m.cur[m.cur.length-1]=+q.dataset.r;note='';if(m.lv=='main'||m.lv=='sub')push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for MODE, EXIT and VALUE */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a;if(['mode','exit','push'].includes(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a||'')){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(locked('fader')||!S.pw){e.target.value=S.f;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};$('#fd').oninput=e=>{if(locked('fade:0')){e.target.value=S.fade;return}S.fade=+e.target.value;note='';post()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;S.cap=0;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);sync();post();window.__sim={S,act,go,val};
}
