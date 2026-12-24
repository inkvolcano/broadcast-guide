/* V-160HD practice panel: a working copy of the switching and of the whole menu. */
{
const S=V160.start(),M=V160MENU,P=V160PIC,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-160HD_Reference_eng09_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const ten=q=>`<div class="ten">${[1,2,3,4,5,6,7,8,9,10].map(n=>K(q+n,n)).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,layerUI=(n,h)=>G(h,K(n+'src','SOURCE')+K(n+'pvw','PVW')+K(n+'pgm','PGM'));
$('#a').innerHTML=`<canvas id="c" width="960" height="544" role="img" aria-label="Built-in monitor"></canvas>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="xh"></h3>${ten('x')}</div>
<div class="g"><h3>PGM/A</h3>${ten('a')}<h3>PST/B</h3>${ten('b')}</div>
<div class="two">${G('Change the picture',K('cut','CUT')+K('auto','AUTO')+K('trans','<span id="tt"></span>'))}<label>Video fader: up to down<input type="range" id="f" min="0" max="1" step=".01" value="0"></label>
${G('MODE and INPUT ASSIGN',K('mode','<span id="md"></span>')+B('hold:mode','Hold MODE')+K('inas','INPUT ASSIGN'))}${G('Output',K('fade','OUTPUT FADE')+K('cap','CAPTURE IMAGE'))}
${[1,2,3,4].map(n=>layerUI('p'+n,'PinP &amp; KEY '+n)).join('')}${[1,2].map(n=>layerUI('d'+n,'DSK '+n)).join('')}
${G('SPLIT',K('split1','1')+K('split2','2'))}${G('MONITOR',[1,2,3,4].map(n=>K('mon'+n,n)).join(''))}
${G('USER',K('user1','FREEZE')+K('user2','AUTO SWITCHING')+K('user3','REC CONTROL')+K('user4','CAMERA CONTROL'))}${G('SEQUENCER',K('hold:sqon','ON (hold)','sqon')+K('sqauto','AUTO SEQUENCE')+K('sqprev','PREVIOUS')+K('sqnext','NEXT'))}</div>`;

/* ---------- menu ---------- */
const val={},key=(c,s,n,o,sub)=>[c,s,n,sub||'',o.n].join('|'),CI=n=>M.cats.findIndex(c=>c.n==n);
/* the list prints no default for these; the start value is the one in the manual's own screen pictures (pages 32 and 76) */
const first=(ci,si,ni,o)=>{if(!o.nodef)return o.def;const c=M.cats[ci].n;if(c=='PinP&KEY')return o.n=='SOURCE'?'HDMI 1':ni?null:'PinP&KEY 2';return o.n=='PROTOCOL'?'JVC':null};
const ORDER=[...M.cats.filter(c=>c.no<13&&c.no!=9),...M.cats.filter(c=>c.no>=13&&c.no<14),...M.cats.filter(c=>c.no==9||c.no>13)],MAIN=12;      // page 1 of the main menu as pictured on page 10
let m=null,ask=null,ed=0,note='';                       // m: {lv:'main'|'sub'|'items'|'deep', c, s, n, d, cur:[...]}
const get=(o,sub)=>val[key(m.c,m.s,m.n,o,sub)]??first(m.c,m.s,m.n,o);
const find=(cat,name,sub=-1)=>{const ci=CI(cat);for(const [si,s] of M.cats[ci].subs.entries())if(sub<0||sub==si)for(const o of s.items)if(o.n==name)return [ci,si,o];throw Error(cat+'/'+name)};
const look=(cat,name,n=0)=>{const [c,s,o]=find(cat,name);return val[key(c,s,n,o)]??first(c,s,n,o)};
const put=(cat,name,v,n=0)=>{const [c,s,o]=find(cat,name);val[key(c,s,n,o)]=v};
const deep=(cat,ent,name)=>{const [c,s,o]=find(cat,ent),d=o.sub.find(x=>x.n==name);return val[key(c,s,0,d,ent)]??d.def};
const names=c=>c.subs.flatMap((s,si)=>s.names.map((n,ni)=>({n,si,ni})));
const base=()=>m.lv=='deep'?m.d.sub:M.cats[m.c].subs[m.s].items,val1=o=>get(o,m.lv=='deep'?m.d.n:'');
const met=o=>!o.when||o.when[1].includes(String(val1(base().find(x=>x.n==o.when[0]))));
/* order of the lines: first the pages that the manual pictures, then everything else */
function plan(){const all=base(),by=n=>all.find(x=>x.n==n),f=P.pic[m.lv=='deep'?m.d.n:M.cats[m.c].n+'/'+m.s],used=new Set;
 const g=(n,on)=>{const o=by(n);return !o?null:on&&!met(o)?'---':val1(o)};
 const pages=(f?f(g,m.n):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {l:''};if(x[0]=='=')return {l:x.slice(1)};const [,l,b='']=x.match(/^([^>]*)>?(.*)$/);if(b[0]=='~')return {l,v:b.slice(1)};const [n,w]=(b||l).split('?'),o=by(n);if(!o)throw Error('layout: '+x);used.add(o);const y=w&&[w.slice(0,w.lastIndexOf('=')),w.slice(w.lastIndexOf('=')+1)];return met(o)&&(!w||String(g(y[0]))==y[1])?{l,o}:{l,v:'---'}})}));
 return {pages,rest:all.filter(o=>!used.has(o)&&met(o))}}
const rows=()=>{if(m.lv=='main')return ORDER;if(m.lv=='sub')return names(M.cats[m.c]);const q=plan();return [...q.pages.flatMap(p=>p.r.filter(r=>r.o).map(r=>r.o)),...q.rest]};
const cur=()=>rows()[m.cur.at(-1)];
const num=v=>+(String(v).match(/\d+/)||[0])[0];
const sh=o=>{if(o.t=='enter')return o.n=='AUX LINKED PGM'?deep('SYSTEM',o.n,o.n):'ENTER';if(o.t=='exec')return 'EXEC';if(o.t=='info')return o.v;const v=val1(o);if(v==null)return '';if(/DELAY$/.test(o.n))return `${v.toFixed(1)}msec(${(v*parseFloat(look('SYSTEM','FRAME RATE'))/1000).toFixed(1)}frame)`;if(M.cats[m.c].n=='STILL IMAGE'&&/^STILL/.test(v))return (S.stills[num(v)-1]?'*':'')+v;const q=/^(\d+): (.*)$/.exec(v),nm=q&&(lx.D[{'PRESET MEMORY':'sn',MACRO:'mn'}[M.cats[m.c].n]]||{})[q[1]];return q?`${q[1]}: ${(nm||q[2]).padStart(8)}`:M.fmt(o,v)};
function enterCat(c){const i=m.cur.at(-1);m.c=M.cats.indexOf(c);m.cur=[i,0];if(names(c).length>1)m.lv='sub';else{m.lv='items';m.s=0;m.n=0}}
function push(){if(ask){const q=ask;ask=null;if(q.y){note='';q.f();note=(note?note+' ':'')+'The unit shows the message COMPLETE when it is done.'}return}if(lx.T())return lx.push();if(!m)return;
 const o=cur();if(m.lv=='main')return enterCat(o);if(m.lv=='sub'){m.s=o.si;m.n=o.ni;m.lv='items';m.cur.push(0);return}
 if(ed){ed=0;if(o.ask)confirm(o);return}
 if(o.t=='exec')return confirm(o);if(o.t=='enter'){if(screens(o))return;if(o.sub.length&&m.lv!='deep'){m.d=o;m.lv='deep';m.cur.push(0)}else note=`On the unit, ${o.n} opens a screen of its own. That screen is not rebuilt here.`;return}
 if(o.t=='info')return;ed=1}
const COMMON=['PRESET MEMORY','MACRO','SEQUENCER','STILL IMAGE','LAN CONTROL','SYSTEM'].map(CI),saved={};
const inMem=k=>!COMMON.includes(+k.split('|')[0]);
function save(n){if(look('PRESET MEMORY','MEMORY PROTECT')=='ON'){note='MEMORY PROTECT is on, so nothing is saved.';return}saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>inMem(k))),s:{A:S.A,B:S.B,t:S.t,p:S.p,d:S.d}});S.saved[n]=1;S.mem=n;note=`The present settings are saved in memory ${n}. On the unit all the MEMORY buttons light up light blue for a moment.`}
function load(n){S.mem=n;if(!saved[n]){note=`Memory ${n} is empty in this practice panel. Save something in it first: hold the button.`;return}const q=JSON.parse(saved[n]);for(const k in val)if(inMem(k))delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);latch=Math.abs(S.f-S.t)<.02||S.op!='A/B';sync();note=`Memory ${n} is recalled.`}
/* the question box, only where the manual pictures it; anything else is done at once */
function confirm(o){if(screens(o))return;const c=M.cats[m.c],q=P.ask[(m.lv=='deep'?m.d.n:c.n)+'/'+o.n],v=val1(o),n0=m.n,cn=c.n;
 const swap=(a,b,sw)=>{for(const x of c.subs[0].items){if(x.t=='exec'||x.ask)continue;const A=look(cn,x.n,a),B=look(cn,x.n,b);put(cn,x.n,B,a);if(sw)put(cn,x.n,A,b)}sync()};
 const f=()=>{if(o.n=='FACTORY RESET'){for(const k in val)delete val[k];for(const k in saved)delete saved[k];Object.assign(lx.D,{...lx.fresh(),files:lx.D.files});lx.seqOff();Object.assign(S,V160.start());$('#f').value=0;rest=0;latch=true;sync();return}
  if(cn=='PRESET MEMORY'){if(o.n=='LOAD')return load(num(v));if(o.n=='SAVE')return save(num(v));if(o.n=='INITIALIZE'){if(v=='ALL'){for(const k in saved)delete saved[k];S.saved={};lx.D.sn={}}else{delete lx.D.sn[num(v)];delete saved[num(v)];delete S.saved[num(v)]}return}}
  if(cn=='MACRO'){if(o.n=='EXECUTE')return lx.macro(num(v));if(v=='ALL')Object.assign(lx.D,{mac:{},mn:{}});else{delete lx.D.mac[num(v)];delete lx.D.mn[num(v)]}return}if(cn=='SEQUENCER'){lx.D.seq=[];return}
  if(o.n=='DELETE STILL IMAGE'){v=='ALL'?S.stills.fill(0):S.stills[num(v)-1]=0;return}
  if(cn=='PinP&KEY'&&o.ask&&v){const b=num(v)-1;if(b!=n0)swap(n0,b,o.n[0]=='S');return}if(cn=='DSK'&&/^(COPY|SWAP) SET/.test(o.n)){swap(n0,1-n0,o.n[0]=='S');return}
  if(o.n=='CHROMA: SAMPLING EXECUTE'){put('DSK','CHROMA: SAMPLING MARKER','OFF',n0);return}if(o.n=='TEMPLATE'||o.t)return};
 if(q)ask={y:0,f,t:q[1].map(x=>x.replace('#',v=='ALL'?'ALL':num(v))),b:['NO','YES'],q:'ARE YOU SURE?'};else{note='';f();note=note||`${o.n}: done on the unit. Nothing else changes in this practice panel.`}}
function turn(d,big){if(ask){ask.y=d>0?1:0;return}if(lx.T())return lx.turn(d,big);if(!m)return;
 const r=rows(),i=m.cur.length-1;if(!ed){m.cur[i]=Math.max(0,Math.min(r.length-1,m.cur[i]+d));return}
 const o=cur(),k=key(m.c,m.s,m.n,o,m.lv=='deep'?m.d.n:''),v=val1(o);
 if(o.t=='opt')val[k]=o.o[Math.max(0,Math.min(o.o.length-1,(v==null&&d<0?0:o.o.indexOf(v)+d)))];else val[k]=clamp(o,v+d*o.step*(big?10:1));
 if(m.lv=='deep'&&/ALL( SW & VOLUME)?$/.test(o.n))for(const x of m.d.sub)if(o.n=='ALL SW & VOLUME'||x.n.startsWith(o.n.slice(0,-3)))val[key(m.c,m.s,m.n,x,m.d.n)]=val[k];
 if(o.n=='ALL AUDIO FOLLOW')for(const x of base())if(/^(HDMI|SDI) IN/.test(x.n))val[key(m.c,m.s,m.n,x)]=val[k];
 if(cat()=='AUDIO INPUT'&&o.n=='STEREO LINK')val[key(m.c,m.s,m.n,base().find(x=>x.n=='PHANTOM +48V'))]='OFF';
 sync();m.cur[i]=Math.max(0,rows().indexOf(o))}
const cat=()=>M.cats[m.c].n,clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
function back(){if(S.cap){S.cap=0;return}if(ask){ask=null;return}if(lx.T()){if(lx.T().k!='seq')lx.exit();return}if(!m)return;if(ed){ed=0;return}if(m.lv=='main'){m=null;return}m.cur.pop();m.lv=m.lv=='deep'?'items':m.lv=='items'&&names(M.cats[m.c]).length>1?'sub':'main';if(m.lv=='main')m.cur=[ORDER.indexOf(M.cats[m.c])]}
function reset(){if(lx.T()){if(lx.T().k=='files'&&lx.T().save)note='Holding VALUE on a file is marked EDIT on the screen. The manual does not say more about it.';return}if(!m||m.lv=='main'||m.lv=='sub')return;const o=cur();if(o.def!=null){delete val[key(m.c,m.s,m.n,o,m.lv=='deep'?m.d.n:'')];ed=0;sync()}}
/* menu settings that change the picture here */
const real=v=>/^INPUT/.test(v)?S.asn[num(v)-1]:v,wide=op=>op=='DISSOLVE'||op=='PGM/PST(20)';
function sync(){S.tt=look('MIX/WIPE','TRANSITION TYPE');S.wt=look('MIX/WIPE','WIPE TYPE');const op=look('SYSTEM','PANEL OPERATION');if(op!=S.op){if(S.t>=1)[S.A,S.B]=[S.B,S.A];S.op=op;if(!wide(op)){if(S.A>10)S.A-=10;if(S.B>10)S.B-=10}S.t=op=='A/B'?(S.f>.5?1:0):0;if(S.t)[S.A,S.B]=[S.B,S.A];rest=S.f>.5?1:0;latch=true}
 for(let n=1;n<21;n++)S.asn[n-1]=look('VIDEO ASSIGN','INPUT '+n);
 S.p.forEach((p,i)=>{const w=x=>look('PinP&KEY',x,i);p.src=real(w('SOURCE'));p.h=w('WINDOW: POSITION H');p.v=w('WINDOW: POSITION V');p.s=w('WINDOW: SIZE');p.ch=w('WINDOW: CROPPING H');p.cv=w('WINDOW: CROPPING V');p.z=w('VIEW: ZOOM');p.sh=w('WINDOW: SHAPE');p.bc=w('WINDOW: BORDER COLOR');p.bw=w('WINDOW: BORDER WIDTH')});
 S.d.forEach((d,i)=>d.src=real(look('DSK',look('DSK','DSK MODE',i)=='EXTERNAL KEY'?'FILL SOURCE':'DSK SOURCE',i)));S.aux=[1,2,3].map(i=>real(look('VIDEO ASSIGN',`AUX ${i} SOURCE`)));
 S.split=[0,1].map(i=>+(look('SPLIT','SPLIT',i)=='ON'));S.vt=[0,1].map(i=>look('SPLIT','SPLIT TYPE',i));S.sc=[0,1].map(i=>['CENTER POSITION','PGM/A-CENTER','PST/B-CENTER'].map(x=>look('SPLIT',x,i)));
 for(const [k,n] of [['lab','MULTI-VIEW LABEL'],['tal','TALLY FRAME'],['ind','AUX/SOURCE INDICATOR']])S[k]=+(look('SYSTEM',n)=='ON');S.lay=['LEFT','RIGHT'].map(x=>look('SYSTEM','MULTI-VIEW LAYOUT: '+x));S.fc=look('SYSTEM','OUTPUT FADE: VIDEO FADE');
 S.view=deep('SYSTEM','MONITOR SW ASSIGN',`MONITOR ${S.mon} SW`);S.am=+(look('AUDIO AUTO MIXING','AUDIO AUTO MIXING')=='ON');
 S.frz=+(look('FREEZE','FREEZE')=='ON');S.as=+(look('AUTO SWITCHING','AUTO SWITCHING')=='ON')}
/* open a setting from the list beside the panel: "cat.sub.item.deep" */
function go(s){const [c,b,i,d]=s.split('.').map(Number);ask=null;ed=0;lx.close();const ct=M.cats[c],it=ct.subs[b].items,o=it[i];m={lv:'items',c,s:b,n:0,cur:[ORDER.indexOf(ct)]};if(names(ct).length>1)m.cur.push(names(ct).findIndex(x=>x.si==b));
 const show=x=>{if(!x.when)return;const w=it.find(y=>y.n==x.when[0]);show(w);if(!x.when[1].includes(String(get(w)))){val[key(c,b,0,w)]=x.when[1][0];sync()}};show(o);m.cur.push(Math.max(0,rows().indexOf(o)));
 if(d>=0&&ct.n=='SEQUENCER')return toStep(o.sub[d].n);if(d>=0){m.d=o;m.lv='deep';const x=o.sub[d];if(x.when)val[key(c,b,0,o.sub.find(y=>y.n==x.when[0]),o.n)]=x.when[1][0];m.cur.push(Math.max(0,rows().indexOf(x)))}}
const pad=n=>String(n).padStart(2,' '),title=()=>{const c=M.cats[m.c];return m.lv=='main'?'MENU':m.lv=='sub'?c.n:m.lv=='deep'?m.d.n.replace(/^AUX SEND/,`AUX ${m.n+1} SEND`):c.subs[m.s].names[m.n]||c.n};
/* what the monitor draws: a pictured page, or null */
function menu(){const dl=ask&&{t:ask.t,q:ask.q,b:ask.b,y:ask.y};if(lx.T())return {...lx.lines(),dlg:dl};if(!m)return null;const r=rows(),i=m.cur.at(-1),T={title:title(),dlg:ask&&{t:ask.t,q:ask.q,b:ask.b,y:ask.y}};
 if(m.lv=='main')return i<MAIN?{...T,p:10,pg:' 1',pgs:' 2',lines:r.slice(0,MAIN).map((o,j)=>[`${pad(j+1)}:${o.n}`,'',+(j==i)])}:null;
 if(m.lv=='sub'){const q=P.subs[M.cats[m.c].n];if(!q)return null;let a=0;for(const [k,z] of q[2].entries()){if(i<a+z)return {...T,p:q[0],pg:pad(k+1),pgs:pad(q[1]),lines:r.slice(a,a+z).map((o,j)=>[`${pad(a+j+1)}:${o.n}`,'',+(a+j==i)])};a+=z}return null}
 const o=r[i],q=plan().pages.find(q=>q.r.some(x=>x.o==o));return q?{...T,p:q.p,pg:pad(q.i),pgs:pad(q.t),lines:q.r.map(x=>[x.l,x.o?sh(x.o):x.v||'',x.o==o?(ed?2:1):0])}:null}
/* everything the manual lists but does not picture */
function list(){const el=$('#list');if(!m||menu()){el.hidden=true;el.innerHTML='';return}el.hidden=false;const r=rows(),i=m.cur.at(-1),lv=m.lv,from=lv=='main'?MAIN:lv=='sub'?(P.subs[M.cats[m.c].n]?.[2].reduce((a,b)=>a+b)||0):r.length-plan().rest.length;
 const h=`<b>${esc(lv=='main'?'More categories':title())}</b><p>${'The manual lists these but shows no picture of the screen, so this is a plain list, not the real layout.'}</p>${r.slice(from).map((o,j)=>{const k=from+j;return `<button data-r="${k}" class="${k==i?'on':''}"><span>${esc(o.n)}</span><span class="${k==i&&ed?'ed':''}">${lv=='main'||lv=='sub'?'':esc(sh(o))}</span></button>`}).join('')}${ask?`<p>${esc(ask.t.join(' '))} ${esc(ask.q)}</p>`:''}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}

/* ---------- switching ---------- */
let rest=0,latch=true,raf=0,anim=[],kind='auto';
const secs=n=>look('TRANSITION TIME',n);
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const step=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)}
const air=()=>S.op=='A/B'&&S.t>=1?S.B:S.A;
function done(){if(look('SYSTEM','EFFECTS TRANSITION SYNC')=='ON')for(const l of [...S.p,...S.d])l.on=l.pvw?1:0;if(deep('SYSTEM','AUX LINKED PGM','AUX LINKED PGM')!='OFF'){for(const i of [1,2,3])if(deep('SYSTEM','AUX LINKED PGM','AUX '+i)=='ON')put('VIDEO ASSIGN',`AUX ${i} SOURCE`,S.asn[air()-1]);sync()}}
function take(cut){if(S.busy||S.t>0&&S.t<1)return;const ab=S.op=='A/B',to=ab&&S.t>=1?0:1;S.dir=to?0:1;const fin=()=>{S.busy=0;if(!ab){[S.A,S.B]=[S.B,S.A];S.t=0}else{S.t=to;latch=Math.abs(S.f-S.t)<.02}done()};if(cut){S.t=to;fin();return}S.busy=1;ease(secs('MIX/WIPE TIME'),q=>S.t=Math.min(.999,Math.max(.001,to?q:1-q)),fin)}
/* a step of a macro or of the sequencer puts a source on air; gives the time it takes */
function toAir(src,cut){const n=num(src);if(S.busy)return .2;if(air()==n)return 0;S[S.op=='A/B'&&S.t>=1?'A':'B']=n;take(cut);return cut?0:secs('MIX/WIPE TIME')}
const snap=()=>JSON.stringify({v:val,s:{A:S.A,B:S.B,t:S.t,p:S.p,d:S.d,fade:S.fade}}),unsnap=j=>{const q=JSON.parse(j);anim=[];S.busy=0;for(const k in val)delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);latch=Math.abs(S.f-S.t)<.02||S.op!='A/B';sync()};
const lx=V160TEXT({note:s=>note=s,said:()=>note,post:()=>post(),load:n=>load(n),save:n=>save(n),clear:n=>{delete saved[n];delete S.saved[n]},prot:()=>look('PRESET MEMORY','MEMORY PROTECT')=='ON',
 ask:(t,p,f)=>ask={y:0,f,t,p,b:['NO','YES'],q:'ARE YOU SURE?'},ext:{preset:'.V16preset',macro:'.RMC',seq:'.RSQ'},newName:{preset:'PRESET_0000',macro:'MACRO_DATA_0000',seq:'SEQ_DATA_0001'},
 take:toAir,snap,back:unsnap,on:()=>!!S.sq,repeat:t=>{if(t)put('SEQUENCER','REPEAT EXECUTE',look('SEQUENCER','REPEAT EXECUTE')=='ON'?'OFF':'ON');return look('SEQUENCER','REPEAT EXECUTE')=='ON'},
 bus(a,b){if(/^I/.test(a))S.A=num(a);if(/^I/.test(b))S.B=num(b);return 0},split(i,v){put('SPLIT','SPLIT',v,i);if(v=='ON')put('SPLIT','SPLIT','OFF',1-i);sync();return 0},fade(){act('fade');return secs('OUTPUT FADE TIME')},
 layer(k,i,pgm,pvw){const l=S[k][i];if(pvw=='ON'||pvw=='OFF')l.pvw=+(pvw=='ON');if((pgm=='ON'||pgm=='OFF')&&(pgm=='ON')!=l.on>0){layer(l,LN(k+(i+1))+' TIME');return secs(LN(k+(i+1))+' TIME')}return 0},
 pack:(k,D)=>JSON.stringify(k=='preset'?[saved,D.sn]:k=='macro'?[D.mac,D.mn]:D.seq),
 unpack(k,j,D){const q=JSON.parse(j);if(k=='preset'){for(const n in saved)delete saved[n];Object.assign(saved,q[0]);S.saved=Object.fromEntries(Object.keys(q[0]).map(n=>[n,1]));D.sn=q[1]}else if(k=='macro')[D.mac,D.mn]=q;else D.seq=q}});
/* menu lines that open a screen of their own */
const NAMES={'PRESET MEMORY':['PRESET MEMORY NAME',' 4','sn','MEMORY',55],MACRO:['MACRO NAME EDIT',' 1','mn','MACRO',63]};
function screens(o){const c=cat(),v=val1(o),n=num(v),q=NAMES[c];
 if(q&&o.n=='NAME EDIT'){const [t,pgs,k,w,pp]=q,D=lx.D;lx.open({k:'name',t,pgs,v:D[k][n]||w+n,def:c=='MACRO'&&n==1?'DEMO 1':w+n,max:8,at:2,up:2,pp,cur:'n',cb:s=>{D[k][n]=s;note=`${c=='MACRO'?'Macro':'Memory'} ${n} is now called ${s}.`}});return 1}
 if(c=='MACRO'&&o.n=='LIST EDIT'){lx.open(lx.mlist(n));return 1}if(c=='SEQUENCER'&&o.n=='LIST EDIT'){lx.open({k:'slist',cur:lx.D.seq.length?'r:0':'add'});return 1}
 const f=/^(LOAD FROM|SAVE TO) USB MEMORY$/.exec(o.n),kd={'PRESET MEMORY':'preset',MACRO:'macro',SEQUENCER:'seq'}[c];if(!f||!kd)return 0;lx.open({k:'files',kind:kd,md:0,save:+(f[1][0]=='S'),cur:f[1][0]=='S'?'new':'f:0'});return 1}
/* the lines of FUNCTION EDIT in the list beside the panel open the first step of the list */
const toStep=n=>{if(!lx.D.seq.length)lx.D.seq.push({f:'PGM TAKE',v:'INPUT 1',t:'5sec'});lx.open({k:'slist',cur:'r:0'});lx.go({k:'sfn',i:0,cur:{FUNCTION:'f:1',NAME:'nm','NAME: EDIT':'nm','AUTO SEQUENCE':'f:3','MOVE THIS FUNCTION':'b:mv','COPY THIS FUNCTION':'b:cp','DELETE THIS FUNCTION':'b:del'}[n]||'f:1'})};
const swMac=n=>{const [c,s,o]=find('MACRO','SW ASSIGN'),d=o.sub.find(x=>x.n==(n>20?`PST/B ${n-20}`:n>10?`PGM/A ${n-10}`:`MACRO ${n}`)),v=val[key(c,s,0,d,'SW ASSIGN')];return v?num(v):n};
/* what a press on the panel leaves in the macro that is being recorded */
function record(a){const q=/^([ab])(\d+)$/.exec(a),l=/^([pd])(\d)(pgm|pvw)$/.exec(a),D='----',w=wide(S.op),st=(f,v)=>lx.rec({f,v,t:'AFTER PREVIOUS'});
 if(q){const s='INPUT '+(+q[2]+(w&&q[1]=='b'?10:0));return st('PGM/PST SELECT',q[1]=='a'&&!w||S.op=='DISSOLVE'?[s,D]:[D,s])}
 if(l){const L=S[l[1]][l[2]-1],p=l[3]=='pgm'?[L.on?'OFF':'ON',D]:[D,L.pvw?'OFF':'ON'];return l[1]=='p'?st(lx.PP,['PinP&KEY '+l[2],'AUTO',...p]):st('DSK ON/OFF',[+l[2],...p])}
 if(/^split\d$/.test(a))return st('SPLIT ON/OFF',[+a[5],S.split[a[5]-1]?'OFF':'ON']);if(a=='fade')return st('OUTPUT FADE',[1]);if(a=='cut'||a=='auto')st('PGM TAKE',[a=='cut'?'':'AUTO','INPUT '+(S.op=='A/B'&&S.t>=1?S.A:S.B)])}
function press(cut){if(S.op=='DISSOLVE'){kind=cut?'cut':'auto';note=`The next source you press comes in ${cut?'as a cut':'with the '+S.tt.toLowerCase()}.`;return}
 if(S.op=='A/B'){const v=look('SYSTEM',cut?'CUT SW ASSIGN':'AUTO SW ASSIGN');if(/TRANSFORM/.test(v)){note='TRANSFORM switches only while you hold the button. That is not rebuilt here.';return}if(!v.includes(S.t>=1?'◀':'▶')){note=`With ${v} this button only switches to the ${S.t>=1?'PST/B':'PGM/A'} bus, which is already on air.`;return}cut=/CUT/.test(v)}take(cut)}
function fader(v){S.f=v;if(S.busy||S.op=='DISSOLVE')return;if(S.op=='A/B'){if(!latch){if(Math.abs(v-S.t)<.04)latch=true;else return}if(S.t<=0)S.dir=0;if(S.t>=1)S.dir=1;const was=S.t;S.t=v;if((v<=0||v>=1)&&was!=v)done()}else{const p=Math.abs(v-rest);S.dir=0;S.t=p;if(p>=1){[S.A,S.B]=[S.B,S.A];S.t=0;rest=v;done()}}}
const layer=(l,n)=>{if(l.on>0&&l.on<1)return;const to=l.on?0:1;ease(secs(n),q=>l.on=to?q:1-q,()=>l.on=to)};
const LN=l=>(l[0]=='p'?'PinP & KEY ':'DSK ')+l[1],LOCKS=[[/^a(\d+)$/,q=>`PGM/A ${q[1]} SW`],[/^b(\d+)$/,q=>`PST/B ${q[1]} SW`],[/^cut$/,()=>'CUT SW'],[/^auto$/,()=>'AUTO SW'],[/mode$/,()=>'MODE SW'],[/^inas$/,()=>'INPUT ASSIGN SW'],[/^trans$/,()=>'TRANSITION SW'],[/^fader/,()=>'VIDEO FADER'],[/^split(\d)/,q=>`SPLIT ${q[1]} BLOCK`],[/sq/,()=>'SEQUENCER BLOCK'],[/^([pd]\d)(src|pvw|pgm)$/,q=>`${LN(q[1])} ${{src:'SOURCE',pvw:'PVW',pgm:'PGM'}[q[2]]} SW`],[/^mon(\d)/,q=>`MONITOR ${q[1]} SW`],[/^fade$/,()=>'OUTPUT FADE SW'],[/^cap$/,()=>'CAPTURE IMAGE SW'],[/^user(\d)/,q=>`USER ${q[1]} SW`],[/^automix$/,()=>'AUTO MIXING SW'],[/^(hold:)?x\d/,()=>S.row?'':['AUX SW','MEMORY SW','MACRO SW'][S.mode]]];
const locked=a=>{for(const [r,f] of LOCKS){const q=r.exec(a);if(q){const n=f(q);return !!n&&deep('SYSTEM','PANEL LOCK',n)=='ON'}}return false};
const FULL=[...Array(8)].map((_,i)=>'HDMI '+(i+1)).concat([...Array(8)].map((_,i)=>'SDI '+(i+1)),[...Array(16)].map((_,i)=>'STILL '+(i+1)));
let seq=0;const REC=/^([ab]\d+|[pd]\d(pgm|pvw)|split\d|fade|cut|auto)$/;
const srcName=l=>l[0]=='p'?['PinP&KEY','SOURCE']:['DSK',look('DSK','DSK MODE',l[1]-1)=='EXTERNAL KEY'?'FILL SOURCE':'DSK SOURCE'];
function act(a){note='';const q=a.match(/^(a|b|x)(\d+)$/),rec=lx.recording();
 if(a=='power'){S.pw=1-S.pw;m=null;ask=null;lx.seqOff();lx.close();S.sq=S.cap=0;return post()}if(!S.pw){note='The power is off. Pick the POWER button on the model to turn it on.';return post()}
 if(locked(a)){note='This control is locked. On the unit the MENU button blinks. Unlock it in SYSTEM, PANEL LOCK.';return post()}
 if(S.cap&&a!='exit'&&a!='cap'){if(S.cap==1&&q&&q[1]!='x'&&q[2]<9){S.slot=+q[2]+(q[1]=='b'?8:0);S.cap=2;note='Now press a blinking button to choose what to capture.'}else if(S.cap==2&&(q&&q[1]!='x'&&(q[2]<9||q[1]+q[2]=='a10')||a=='cut'||a=='auto')){S.stills[S.slot-1]=1;S.cap=1;note=`Saved as STILL ${S.slot}. The unit shows COMPLETE. Press CAPTURE IMAGE to stop.`}return post()}
 if(S.hold&&!(q&&q[1]!='x'))S.hold=0;if(rec&&REC.test(a)&&!S.busy)record(a);
 if(!rec&&q&&q[1]!='x'&&!S.row&&!S.hold&&!S.ia&&S.mode&&look(...(S.mode==1?['PRESET MEMORY','NUMBER OF MEMORY SW']:['MACRO','NUMBER OF MACRO SW']))==30){const n=+q[2]+(q[1]=='a'?10:20);S.mode==1?load(n):lx.macro(swMac(n));return post()}
 if(q){const n=+q[2],r=q[1];if(r=='x'){const s=S.asn[n-1];if(S.row=='cam'){S.preset=n;note=`On the unit the camera now moves to its preset ${n}.`}else if(S.row){const [c,i]=srcName(S.row);if(s=='N/A')note='Nothing is assigned to this button.';else put(c,i,s,S.row[1]-1);sync()}else if(S.mode==0){if(s!='N/A')put('VIDEO ASSIGN','AUX 1 SOURCE',s);sync()}else if(S.mode==1)load(n);else if(rec)note='A macro is being recorded. Choose APPLY to keep it, or press EXIT to stop.';else lx.macro(swMac(n))}
  else if(S.hold){if(S.asn[n-1]!='N/A')put('VIDEO ASSIGN',`AUX ${r=='a'?2:3} SOURCE`,S.asn[n-1]);sync()}
  else if(S.ia){const i=n+(wide(S.op)&&r=='b'?10:0),k=FULL.indexOf(S.asn[i-1]),L=FULL.length;put('VIDEO ASSIGN','INPUT '+i,FULL[k<0?(r=='a'?L-1:0):(k+(r=='a'?L-1:1))%L]);sync();note=`Cross-point ${i} now shows ${S.asn[i-1]}. Press INPUT ASSIGN again to let go of it.`}
  else if(S.op=='DISSOLVE'){const i=n+(r=='b'?10:0);if(!S.busy&&i!=S.A){S.B=i;take(kind=='cut')}}
  else if(S.op=='PGM/PST(20)')S.B=n+(r=='b'?10:0);else S[r.toUpperCase()]=n}
 else if(a=='cut'||a=='auto')press(a=='cut');else if(a=='trans'){put('MIX/WIPE','TRANSITION TYPE',S.tt=='MIX'?'WIPE':'MIX');sync()}
 else if(a=='mode'){if(S.row)S.row='',S.cam=0;else S.mode=(S.mode+1)%3}else if(a=='hold:mode'){S.row='';S.cam=0;if(S.mode){note='Choose AUX with MODE first. Then hold MODE.'}else{S.hold=1;note='MODE is held. The PGM/A row now chooses AUX 2 and the PST/B row AUX 3. Press any other button to let go.'}}
 else if(a=='inas'){S.ia=1-S.ia;if(S.ia)note='INPUT ASSIGN is held. Press a PGM/A or PST/B button to step it to another source. Press INPUT ASSIGN again to let go.'}
 else if(/^[pd]\dsrc$/.test(a)){const l=a.slice(0,2);S.row=S.row==l?'':l;S.cam=0}
 else if(/^[pd]\dpvw$/.test(a)){const l=S[a[0]][a[1]-1];l.pvw=1-l.pvw}else if(/^[pd]\dpgm$/.test(a))layer(S[a[0]][a[1]-1],LN(a)+' TIME');
 else if(a.startsWith('set:')){const [,g,n,d]=a.split(':'),[c,s,i]=g.split('.'),o=M.cats[c].subs[s].items[i],k=key(c,s,n,o);val[k]=clamp(o,(val[k]??first(c,s,n,o))+ +d);if(M.cats[c].n=='PinP&KEY'&&!S.p[n].on)S.p[n].pvw=1;sync();note=`${M.cats[c].subs[s].names[n]||M.cats[c].n}, ${o.n}: ${M.fmt(o,val[k])}${/POSITION|CENTER/.test(o.n)?'. The manual does not say which way the picture moves, so the direction here is not confirmed.':''}`}
 else if(/^split\d$/.test(a)){const i=a[5]-1,on=S.split[i];put('SPLIT','SPLIT',on?'OFF':'ON',i);if(!on)put('SPLIT','SPLIT','OFF',1-i);sync()}
 else if(/^mon\d$/.test(a)){S.mon=+a[3];sync()}
 else if(a=='fade'){if(S.fade>0&&S.fade<1)return post();const to=S.fade?0:1;ease(secs('OUTPUT FADE TIME'),x=>S.fade=to?x:1-x,()=>S.fade=to)}
 else if(/^user\d$/.test(a)){const n=a[4],f=deep('SYSTEM','USER SW ASSIGN',`USER ${n} SW: CATEGORY`);
  if(f=='FREEZE'){put('FREEZE','FREEZE',S.frz?'OFF':'ON');sync();note=S.frz?'The incoming pictures are frozen. The manual does not say how this button lights up.':'The pictures move again.'}
  else if(f=='AUTO SWITCHING'){put('AUTO SWITCHING','AUTO SWITCHING',S.as?'OFF':'ON');seq=performance.now();sync();const t=look('AUTO SWITCHING','TYPE');note=!S.as?'Auto switching is off.':t=='INPUT SCAN'?'Input scan is on: the picture changes by itself, after the time set for each input.':'On the unit this now runs as '+t+'. Only INPUT SCAN is rebuilt here.'}
  else if(f=='REC CONTROL'){S.rec=1-S.rec;note=S.rec?'A connected recorder that supports it starts recording.':'The recorder stops.'}
  else if(f=='CAMERA CONTROL'){S.cam=1-S.cam;S.row=S.cam?'cam':'';if(S.cam)note='The 1 to 10 buttons now recall presets of the connected camera.'}
  else note=`On the unit this button now works as ${f}.`}
 else if(a=='cap'){S.cap=S.cap?0:1;if(S.cap)note='Press a blinking button to choose where to store the picture.'}
 else if(a=='automix'){put('AUDIO AUTO MIXING','AUDIO AUTO MIXING',S.am?'OFF':'ON');sync()}
 else if(a=='hold:sqon'){S.sq=1-S.sq;if(S.sq){m=null;ask=null;lx.seqOn()}else lx.seqOff();note=S.sq?'The sequencer is on. Press NEXT for the first step.':'The sequencer is off.'}else if(a=='sqon')note='Hold this button to turn the sequencer on or off.'
 ;else if(/^sq/.test(a)){if(!S.sq)note='Turn the sequencer on first: hold ON.';else if(a=='sqauto'){if(!lx.Q.auto)lx.Q.at=0;lx.auto(1-lx.Q.auto)}else if(a=='sqnext')lx.next();else lx.prev()}
 else if(/^hold:x\d+$/.test(a)){if(!S.row&&S.mode==2){const b=+a.slice(6);m=null;ask=null;S.mb=b;lx.open({k:'mrec',n:swMac(b),r:[],cur:'pg'});note='Recording. Work the panel; each step comes into the list.';return post()}if(S.row||S.mode!=1)return act(a.slice(5));save(+a.slice(6))}
 else if(a=='menu'){if(m||lx.T()&&lx.T().k!='seq')m=null;else m={lv:'main',c:0,s:0,n:0,cur:[0]};lx.close();ed=0;ask=null}else if(a=='exit'||a=='hold:exit')back();else if(a=='hold:push')reset();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(a.startsWith('fader:')){$('#f').value=a.slice(6);fader(+a.slice(6))}
 post()}

/* ---------- drawing and messages ---------- */
const cx=$('#c').getContext('2d'),pg=p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`;
const pgs=p=>[].concat(p||[]).map(pg).join(' '),LT={mlist:['Macro, LIST EDIT','Push a line to change it, or ADD NEW FUNCTION to add one. The second page has PREVIEW, COPY and SWAP.'],mfn:['FUNCTION EDIT','Push a line, turn VALUE to change it, and push again. EXIT goes back to the list.'],mrec:['Record a macro','Each step on the panel comes into this list. Turn VALUE to the second page for CLEAR and APPLY. EXIT stops without keeping anything.'],slist:['Sequencer, LIST EDIT','Push a line to change it, or ADD NEW FUNCTION to add one.'],sfn:['FUNCTION EDIT','Push a line, turn VALUE to change it, and push again. EXIT goes back to the list.'],seq:['Sequencer','NEXT plays the next step and PREVIOUS goes back one. Choose a line with VALUE and push it to go on from there.'],files:['Files on the USB flash drive','Turn VALUE to choose a file, and push it.'],name:['Name','Turn VALUE to move the cursor. Push to highlight a character, turn to change it, push again. EXIT deletes the character. Turn left to '+'CLOSE or SAVE when you are done.']};
function why(){let h;if(ask?.p)h=`<b>${esc(ask.t[0])}</b><p>Turn VALUE to choose NO or YES, and push.</p>${pgs(ask.p)}`;else if(lx.T()){const X=lx.T(),t=LT[X.k];h=`${note?`<p>${esc(note)}</p>`:''}<b>${esc(t[0])}</b><p>${X.mv!=null?'Turn VALUE to choose the new place, and push. EXIT cancels.':esc(t[1])}</p>${pgs(lx.page(X))}`}else if(note)h=`<p>${esc(note)}</p>`;else if(m){const o=cur(),c=M.cats[m.c];if(m.lv=='main')h=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p><p class="o">Push VALUE to open it.</p>${pg(o.p)}`;else if(m.lv=='sub')h=`<b>${esc(o.n)}</b><p>${esc(c.what)}</p>${pg(c.subs[o.si].p)}`;else h=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(M.opts(o))}</p>`:''}${pg(o.p)}`}
 else h=`<b>Practice panel</b><p>Press MENU, or switch sources with the PGM/A and PST/B rows, CUT, AUTO and the fader. The numbered tiles stand in for your cameras.</p>${pg(10)}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){if(S.sq&&!m&&!lx.T()){lx.go({k:'seq',cur:'r:0'});lx.sync()}const Q=lx.Q;S.sqa=Q.auto;S.sqb=Q.run;S.sqn=S.sq&&Q.at?1:0;S.sqp=Q.auto&&!Q.run&&lx.D.seq[Q.at-1]?.t=='PAUSE'?1:0;S.mh=Object.fromEntries([1,2,3,4,5,6,7,8,9,10].map(n=>[n,+lx.has(swMac(n))]));S.mr=lx.recording()?S.mb:0;S.menu=menu();S.mo=+!!m;list();const L=V160.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#tt').textContent='TRANSITION: '+S.tt;$('#md').textContent='MODE: '+['AUX','MEMORY','MACRO'][S.mode];$('#xh').textContent='AUX / MEMORY / MACRO / SOURCE buttons, now: '+(S.row=='cam'?'CAMERA PRESET':S.row?LN(S.row)+' SOURCE':['AUX 1','MEMORY (hold to save)','MACRO (hold to record)'][S.mode]);$('#f').value=S.f;
 V160.draw(cx,960,544,S);why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
let hidden=false;new IntersectionObserver(e=>hidden=!e[0].isIntersecting).observe($('#c'));
function scan(){if(!S.as||S.busy||S.cap||look('AUTO SWITCHING','TYPE')!='INPUT SCAN'||look('AUTO SWITCHING','SCAN TARGET')!='PGM/A&PST/B')return;const t=n=>look('AUTO SWITCHING',`INPUT ${n} TIME`),c=air(),w=parseFloat(t(c));if(performance.now()-seq<(w||0)*1000)return;seq=performance.now();
 const ok=n=>t(n)!='OFF'&&S.asn[n-1]!='N/A'&&(!/STILL/.test(S.asn[n-1])||S.stills[num(S.asn[n-1])-1]),all=[1,2,3,4,5,6,7,8,9,10].filter(n=>ok(n)&&n!=c);if(!all.length)return;const o=look('AUTO SWITCHING','SCAN SEQUENCE'),n=o=='RANDOM'?all[Math.floor(Math.random()*all.length)]:o=='REVERSE'?all.filter(x=>x<c).at(-1)??all.at(-1):all.find(x=>x>c)??all[0];S[S.op=='A/B'&&S.t>=1?'A':'B']=n;take(0)}
setInterval(()=>{if(document.hidden)return;bl=1-bl;scan();if(Object.values(V160.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){ed=0;m.cur[m.cur.length-1]=+q.dataset.r;note='';if(m.lv=='main'||m.lv=='sub')push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for MODE, EXIT, VALUE and the ten buttons above PGM/A */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(mode|exit|push|x\d+)$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;S.cap=0;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);sync();post();window.__sim={S,act,go,val,lx,post,get m(){return m},get note(){return note},get ask(){return ask}};
}
