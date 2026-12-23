/* V-1SDI practice panel: a working copy of the switching and of the two menus. */
{
const S=V1S.start(),M=V1SMENU,$=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N4=[1,2,3,4];
const K=(a,t,l,x)=>`<button class="k" data-a="${a}" data-l="${l||a}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const row=q=>`<div class="row" style="grid-template-columns:repeat(4,minmax(0,1fr))">${N4.map(n=>K(q+n,n,'',q.toUpperCase()+'-'+n)).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,KN=(a,n,l)=>B(a+':-1',n+' ◀',l+' left')+B(a+':1','▶',l+' right');
const mon=(id,t,l)=>`<div class="mon"><p>${t}</p><canvas id="${id}" width="960" height="540" role="img" aria-label="Monitor on ${l}"></canvas></div>`;
$('#a').innerHTML=`<div class="two" id="mons">${mon('mv','MULTI-VIEW (HDMI): your own monitor, with the menus','MULTI-VIEW')}<div class="two">${mon('c','PGM (SDI): the output','PGM')}${mon('pv','PVW (SDI): the preview','PVW')}</div></div>
<div class="mon" id="mw" hidden><p>The menu, enlarged</p><canvas id="mc" width="1096" height="616" role="img" aria-label="Menu page"></canvas></div>
<div id="why" aria-live="polite"></div>
<div class="two">${G('Menus',K('setup','SETUP')+K('hold:setup','hold<br>SETUP','setup')+K('audio','AUDIO')+K('hold:audio','hold<br>AUDIO','audio')+B('hold:both','hold both'))}${G('DSK and AUTO, in a menu: choose the line',K('dsk','DSK ▲','','DSK, up in a menu')+K('auto','AUTO ▼','','AUTO, down in a menu'))}
${G('Transition, in a menu: MIX and CUT change the page',K('key','KEY LEVEL')+K('wipe','WIPE')+K('mix','MIX')+K('cut','CUT'))}<label id="fl"><span>A/B fader: A to B</span><input type="range" id="f" min="0" max="1" step="any" value="0"></label></div>
<div class="g"><h3 id="ra">A-1 to A-4</h3>${row('a')}<h3 id="rb">B-1 to B-4</h3>${row('b')}</div>
<div class="two">${G('Composition, freeze and memories',K('pinp','PinP')+K('split','SPLIT')+K('freeze','FREEZE')+K('mem','MEMORY'))}<label>OUTPUT FADE: left, centre, right<input type="range" id="fd" min="-1" max="1" step=".02" value="0"></label>
${G('CONTROL 1 knob',KN('c1','1','CONTROL 1'))}${G('CONTROL 2 knob',KN('c2','2','CONTROL 2'))}${G('Hold PinP and turn CONTROL 1: other type',KN('tp','1','Hold PinP, CONTROL 1'))}${G('Hold SPLIT and turn CONTROL 2: other type',KN('ts','2','Hold SPLIT, CONTROL 2'))}</div>`;

/* ---------- menus ---------- */
let val={},unit='{}',snap=null,m=null,pend=null,ask=null,done='',note='',saved={};   // m: {id,pg,cur}. pend: a value that still has to be confirmed. ask: a job that waits for DSK
const pages=id=>M.menus[id].pages,items=()=>pages(m.id)[m.pg].items,cur=()=>items()[m.cur],find=(id,n)=>{for(const [pg,p] of pages(id).entries()){const cur=p.items.findIndex(o=>o.n==n);if(cur>=0)return {id,pg,cur,o:p.items[cur]}}throw Error(id+'/'+n)};
const raw=o=>val[o.n]??o.def??null,look=n=>{for(const id of M.cats)for(const p of pages(id))for(const o of p.items)if(o.n==n)return raw(o);throw Error(n)},on_=n=>look(n)=='ON';
const all=M.cats.flatMap(id=>pages(id).flatMap(p=>p.items)),mine=()=>Object.fromEntries(all.filter(o=>o.m&&val[o.n]!=null).map(o=>[o.n,val[o.n]]));
const sh=o=>o.t=='info'?o.v:o.t=='exec'?(ask==o?'PRESS "UP"':done==o.n?'COMPLETE':o.v):M.fmt(o,pend?.o==o?pend.v:raw(o)).padStart(o.pad||0);
function open_(id){if(S.mh)release();quit();m={id,pg:0,cur:0};S.menu=id;S.fsel=0;snap=JSON.stringify(val)}
function quit(){if(!m)return;drop();m=null;ask=null;done='';S.menu='';snap=null;S.latch=near();rest=S.f>.5?1:0;ib=S.ins;last()}
function drop(){if(pend){clearTimeout(pend.h);pend=null}}
function move(d){if(ask){const o=ask;ask=null;if(d<0){if(o.n=='FACTORY RESET')return factory();S.still=1;done=o.n;note='The present picture of channel 4 is captured. It is lost when the power goes off.';return}note='The job is cancelled.';return}
 if(pend&&d<0){const p=pend;drop();val[p.o.n]=p.v;sync();note=`${p.o.n} is now ${p.v}.`+(p.o.n=='FRAME RATE'?' Turn the power off and on now.':'');return}drop();done='';m.cur=Math.max(0,Math.min(items().length-1,m.cur+d))}
function turnPage(d){drop();ask=null;done='';m.pg=Math.max(0,Math.min(pages(m.id).length-1,m.pg+d));m.cur=0}
const DIR=' The manual does not say which end of the fader is the lowest value. Here that is B.';
/* where the fader puts a value. Tones move in 40 steps for each factor of ten: the MIDI list gives their number of steps, the manual does not print the values between the ends */
function at(o,p){if(o.t=='opt')return o.o[Math.round(p*(o.o.length-1))];if(o.hz){const n=Math.round(Math.log10(o.max/o.min)*40),v=o.min*10**(Math.round(p*n)/40);return Math.max(o.min,Math.min(o.max,Number(v.toPrecision(3))))}return Math.round((o.min+Math.round(p*(o.max-o.min)/o.step)*o.step)*10)/10}
function change(f){const o=cur();if(o.t=='info')return;done='';if(o.t=='exec'){if(/CALIB/.test(o.n)){note='The manual does not say what happens on the screen here, so this job is not rebuilt.';return}
  if(f<=.01){ask=o;note=`The screen says PRESS "UP". Press DSK to ${o.n=='FACTORY RESET'?'erase every setting and all memories':'capture the picture of channel 4'}. The fader at B or AUTO cancels.`}else if(ask&&f>=.99){ask=null;note='The job is cancelled.'}else if(!ask)note='Move the fader to A.';return}
 const v=at(o,1-f);if(o.ap){drop();if(v!=raw(o)){pend={o,v,h:setTimeout(()=>{pend=null;note=`15 seconds went by without DSK, so ${o.n} went back to ${raw(o)}.`;post()},15000)};note='Press DSK within 15 seconds to use this value. Otherwise it goes back.'}return}
 val[o.n]=v;note='';after(o)}
function reset(whole){drop();const l=whole?items():[cur()];for(const o of l)if(o.def!=null){delete val[o.n];after(o)}note=whole?'All lines of this page are back at their defaults.':cur().def==null?'The manual prints no default for this line.':'This line is back at its default.'}
function after(o){if(o.n=='PANEL MODE'){S.side=0;S.t=0;rest=S.f>.5?1:0;S.latch=near()}if(o.n=='FREEZE MODE'){S.fon=S.fsel=S.stl=0;S.frz=[0,0,0,0]}if(/SCAN/.test(o.n))tick=0;const k=/^(PinP|SPLIT) PATTERN/.exec(o.n)?.[1];if(k&&k==S.comp&&/^PinP/.test(raw(o)))S.ins=ib=1;sync()}
function factory(){val={};saved={};snap=unit='{}';Object.assign(S,{comp:'',ins:0,ab:0,side:0,key:0,still:0,stl:0,mem:1});rest=0;ib=0;sync();note='Everything is back at the factory settings and the memories are cleared.'}
/* ---------- what the settings do ---------- */
function sync(){S.ab=+(look('PANEL MODE')=='A/B');if(!S.ab)S.side=0;S.wp=look('WIPE PATTERN');S.mix=look('MIX PATTERN');S.pt={PinP:look('PinP PATTERN'),SPLIT:look('SPLIT PATTERN')};S.bw=look('PinP BORDER WIDTH');S.bc=look('PinP BORDER COLOR');const d=+on_('DSK');if(d!=S.dsk){S.dsk=d;S.dk=d}
 S.dsrc=look('DSK SOURCE CH');S.dtype=look('KEY TYPE');S.dmix=look('DSK MIX LEVEL');S.pvw=look('PVW ASSIGN');S.mv=look('OUTPUT ASSIGN');S.ch3=look('CH3 INPUT SELECT')=='HDMI'?'HDMI3':'SDI 3';S.pgmc=look('PGM LED');S.pstc=look('PST LED');S.inl=+on_('INPUT LED');S.dkl=+on_('DSK LED');S.aul=+on_('AUTO LED');S.alloff=+(look('ALL LED OFF')=='ENABLE');
 S.hdcp=+on_('HDCP');S.fa=look('OUTPUT FADE ASSIGN');S.lab=+on_('PVW LABEL');S.tal=+on_('PVW TALLY');S.lm=look('AUDIO LEVEL METER');S.bar=+on_('COLOR BAR OUTPUT');S.fol=[on_('A.FOLLOW SDI1'),on_('A.FOLLOW SDI2'),on_(S.ch3=='HDMI3'?'A.FOLLOW HDMI3':'A.FOLLOW SDI3'),on_('A.FOLLOW HDMI4')].map(Number)}

/* ---------- switching ---------- */
let rest=0,ib=0,raf=0,anim=[],tick=0;S.latch=true;const near=()=>!S.ab||!!S.comp||Math.abs(S.f-S.side)<.02;
const ease=(d,f,end)=>{anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const pip=()=>/^PinP/.test(V1S.type(S)),quad=()=>V1S.type(S)=='QUAD',swap=()=>{S.t=0;if(S.ab)S.side=1-S.side;else [S.A,S.B]=[S.B,S.A]};
const QN='With QUAD on, a transition is not possible (page 22).';
function take(d){if(S.busy||S.t>0)return;if(quad()){note=QN;return}if(pip()){const a=S.ins,b=a>.5?0:1;if(S.pat=='CUT'||d<=0){S.ins=ib=b;return}S.busy=1;ease(d,q=>S.ins=a+(b-a)*q,()=>{S.busy=0;S.ins=ib=b});return}
 if(S.comp||S.pat=='CUT'||d<=0){swap();S.latch=near();if(S.comp)note='With SPLIT on, the pictures always change with a cut.';return}S.busy=1;ease(d,q=>S.t=Math.min(.999,Math.max(.001,q)),()=>{S.busy=0;swap();S.latch=near()})}
function fader(v){S.f=v;if(m){change(v);return}if(S.busy)return;if(quad()){note=QN;rest=v>.5?1:0;return}
 if(pip()){const p=Math.abs(v-rest);if(S.pat=='CUT'){if(p>.5){S.ins=ib=1-ib;rest=1-rest}return}S.ins=ib?1-p:p;if(p>=1){rest=v;ib=S.ins}return}
 if(S.ab&&!S.latch){if(near()){S.latch=true;note='The fader matches the output again.'}else note='The picture was changed without the fader. It does nothing until its place matches the output again.';return}
 const p=Math.abs(v-(S.ab?S.side:rest));if(S.comp||S.pat=='CUT'){S.t=0;if(p>.5){rest=1-rest;swap();note='The manual does not say at which point of the fader a cut happens. Here that is the middle.'}return}if(p>=1){rest=v;swap()}else S.t=p}
/* automatic switching (page 20) */
setInterval(()=>{if(document.hidden||!S.pw||S.busy||S.t||S.fsel||S.comp||!on_('AUTO SCAN'))return;const now=performance.now();if(!tick){tick=now;return}if(now-tick<look('SCAN TIME')*1000)return;tick=now;S[S.ab&&S.side?'A':'B']=V1S.src(S,S.side)%4+1;take(look('SCAN TRANS TIME'));post()},60);
/* memories (page 13) */
const PS=['fd','c1','c2','comp','ins','A','B','key','pat','f','side'];
const store=n=>saved[n]=JSON.stringify({v:mine(),p:Object.fromEntries(PS.map(k=>[k,S[k]]))}),last=()=>{unit=JSON.stringify(Object.fromEntries(all.filter(o=>!o.m&&val[o.n]!=null).map(o=>[o.n,val[o.n]])));if(on_('AUTO MEMORY')&&!on_('MEMORY PROTECT'))store(1)};
function recall(n){drop();S.mem=n;if(!saved[n]){note=`Nothing is saved in memory ${n} here yet. The manual does not say what the memories hold from the factory.`;return}const q=JSON.parse(saved[n]);for(const o of all)if(o.m)delete val[o.n];Object.assign(val,q.v);if(on_('MEMORY PANEL LOAD')){anim=[];S.busy=0;Object.assign(S,q.p);S.t=0;rest=S.f>.5?1:0;ib=S.ins}sync();S.dk=S.dsk;S.latch=near();note=`Memory ${n} is recalled.`}
function save(n){if(on_('MEMORY PROTECT')){note='MEMORY PROTECT is on in the SETUP menu, so saving is not possible.';return}store(n);S.mem=n;S.flash=1;setTimeout(()=>{S.flash=0;post()},500);note=`The settings are saved in memory ${n}.`+(n==1&&on_('AUTO MEMORY')?' Memory 1 is overwritten each time you close a menu or let go of MEMORY, unless you turn AUTO MEMORY off.':'')}
function release(){S.mh=0;last()}
function comp(k){if(S.busy){anim=[];S.busy=0;S.dk=S.dsk}S.t=0;if(S.comp==k){S.comp='';S.ins=0;rest=S.f>.5?1:0;S.latch=near();return}S.comp=k;S.ins=ib=0;rest=S.f>.5?1:0;const e=V1S.type(S);note=pip()?`${e} is ready. PVW shows the inset on black. Press AUTO or move the fader to show it on the output.`:e=='QUAD'?'All four inputs are on the output.':`${e}: the picture of row A is ${/-V/.test(e)?'left, row B right':'on top, row B below'}.`}
const cyc=(k,d)=>{const {o}=find('setup',k+' PATTERN'),l=o.o,v=l[Math.max(0,Math.min(l.length-1,l.indexOf(raw(o))+d))];val[o.n]=v;after(o);note=`The ${k} button now makes ${v}.`+(S.comp==k?'':` Press ${k} to use it.`)};
function pat(p){S.pat=p;if(!S.busy&&S.t&&p=='CUT')S.t=0;if(p=='MIX'&&S.mix!='MIX')note=`MIX pattern: ${S.mix}. The picture here always shows an ordinary fade.`}
function knob(i,d){const step=v=>Math.round(Math.max(-1,Math.min(1,v+d*.1))*10)/10,k=i?'c2':'c1';if(S.key){const n=i?'KEY GAIN':'KEY LEVEL';val[n]=Math.max(0,Math.min(255,look(n)+d*8));sync();note=`${n}: ${val[n]}. The size of a step of the knob is ours. The effect cannot be shown on these tiles.`;return}S[k]=step(S[k]);const e=V1S.type(S);
 note=!e?'This knob does nothing until PinP, SPLIT or KEY LEVEL is lit.':pip()?`The inset moves ${i?'up or down':'sideways'}. The manual does not say which way, so the direction here is not confirmed.`:/C$/.test(e)?`This moves the ${/-V/.test(e)?(i?'right':'left'):(i?'lower':'upper')} picture. The direction here is not confirmed.`:`With ${e} the knobs have no job in the manual.`}
const LK=[[/^dsk/,'DSK SW','RIGHT SW'],[/^auto/,'AUTO SW','RIGHT SW'],[/^freeze/,'FREEZE SW','LEFT SW'],[/^mem/,'MEMORY SW','LEFT SW'],[/^audio/,'AUDIO SW','LEFT SW'],[/^[ab]\d/,'A/B BUS SW','CENTER SW'],[/^key/,'KEY LEVEL SW','CENTER SW'],[/^wipe/,'WIPE SW','CENTER SW'],[/^mix/,'MIX SW','CENTER SW'],[/^cut/,'CUT SW','CENTER SW'],[/^(pinp|tp)/,'PinP SW','CENTER SW'],[/^(split|ts)/,'SPLIT SW','CENTER SW'],[/^fade:/,'OUTPUT FADE VOL','VOLUME'],[/^(c1|tp)/,'CONTROL 1 VOL','VOLUME'],[/^(c2|ts)/,'CONTROL 2 VOL','VOLUME'],[/^fader/,'A/B FADER','VOLUME']];
const locked=a=>{a=a.replace(/^hold5?:/,'');if(m||/^(setup|both|power|format)/.test(a))return false;const q=on_('LOCK ALL SW & VOLUME')||LK.some(([r,n,g])=>r.test(a)&&(on_('LOCK '+n)||on_('LOCK '+g)));if(q){note='This control is locked, so the light above SETUP comes on. Unlock it in the SETUP menu.';S.lk=1;clearTimeout(locked.h);locked.h=setTimeout(()=>{S.lk=0;post()},900)}return q};
function act(a){note='';
 if(a=='power'){S.pw=1-S.pw;anim=[];S.t=S.busy=S.fsel=S.fon=S.stl=S.still=S.mh=0;S.frz=[0,0,0,0];if(!S.pw){note='The power is off.'+(m&&snap&&snap!=JSON.stringify(val)?' Changes in a menu that you did not close first are lost.':'');drop();m=null;ask=null;S.menu=''}else{const p=JSON.parse(unit);for(const o of all)if(!o.m){delete val[o.n];if(p[o.n]!=null)val[o.n]=p[o.n]}S.mem=+look('POWER ON LOAD');recall(S.mem);sync();note='The power is on.'+(saved[S.mem]?` Memory ${S.mem} is loaded.`:'')}return post()}
 if(!S.pw){note='The power is off. Pick the POWER button on the model to turn it on.';return post()}if(locked(a))return post();
 const q=/^(hold:)?([ab])(\d)$/.exec(a);
 if(q){const n=+q[3],k=n+(q[2]=='b'?4:0);if(S.mh)q[1]?save(k):recall(k);else if(m)note='The manual does not say what the row buttons do while a menu is open. Here they do nothing.';
  else if(S.fsel){if(q[2]=='a'){S.frz[n-1]=1;S.fsel=0;note=`Input ${n} is frozen. Press FREEZE again to stop.`}else note='Press A-1 to A-4 to choose the input to freeze.'}
  else S[q[2].toUpperCase()]=n}
 else if(a=='setup'||a=='audio'){if(m)quit();else note=`Hold ${a.toUpperCase()} for 2 seconds to open its menu.`}
 else if(a=='hold:setup'||a=='hold:audio')m?quit():open_(a.slice(5));
 else if(a=='hold:both'){quit();note='This opens the INPUT STATUS menu: the picture format and HDCP state of each channel (page 12). The manual does not show that screen, so it is not drawn here.'}
 else if(m&&a=='dsk')move(-1);else if(m&&a=='auto')move(1);else if(m&&/^(mix|cut)$/.test(a))turnPage(a=='mix'?-1:1);else if(m&&a=='wipe')note='In a menu, hold WIPE for 2 seconds to put the line back at its default, or 5 seconds for the whole page.';
 else if(a=='hold:wipe'){if(m)reset()}else if(a=='hold5:wipe'){if(m)reset(1)}
 else if(a=='mem'){if(m)note='Close the menu first. The manual does not say what MEMORY does while a menu is open.';else if(S.mh)release();else{S.mh=1;note='On the unit you keep MEMORY pressed. Here it stays pressed until you press it again. Now A-1 to A-4 and B-1 to B-4 are memories 1 to 8.'}}
 else if(m&&!/^(fade|c[12]|format)/.test(a))note='The manual does not say what this control does while a menu is open. Here it does nothing.';
 else if(/^(wipe|mix|cut)$/.test(a))pat(a.toUpperCase());else if(a=='auto')take(look('TRANSITION TIME'));
 else if(a=='key'){S.key=1-S.key;if(S.key)note='CONTROL 1 now sets KEY LEVEL and CONTROL 2 sets KEY GAIN, for DSK.'}
 else if(a=='dsk'){const v=on_('DSK')?0:1,d=look('TRANSITION TIME'),s=S.dk;val.DSK=v?'ON':'OFF';sync();S.dk=s;if(d>0)ease(d,q=>S.dk=s+(v-s)*q);else S.dk=v}
 else if(a=='pinp')comp('PinP');else if(a=='split')comp('SPLIT');else if(/^tp:/.test(a))cyc('PinP',+a.slice(3));else if(/^ts:/.test(a))cyc('SPLIT',+a.slice(3));
 else if(a=='freeze'){const f=look('FREEZE MODE');if(f=='STILL'){if(!S.still)note='There is no still image yet. Take one with CAPTURE IMAGE in the SETUP menu.';else{S.stl=1-S.stl;S.dip=1;setTimeout(()=>{S.dip=0;post()},200);if(S.stl)note='The still image is on the output. The picture goes dark for a moment at the change, also on the unit.'}}else if(S.fon){S.fon=S.fsel=0;S.frz=[0,0,0,0]}else{S.fon=1;if(f=='ALL')S.frz=[1,1,1,1];else{S.fsel=1;note='A-1 to A-4 flash red. Press the input to freeze.'}}}
 else if(/^c[12]:/.test(a))knob(a[1]=='2'?1:0,+a.slice(3));
 else if(a.startsWith('fade:')){S.fd=+a.slice(5);if(S.fd&&S.fa!='VIDEO')note=S.fa=='V & A'?'The picture fades and the sound goes down with it. There is no sound here.':S.fa=='AUDIO'||S.fd>0?'The knob now sets the volume of the output. There is no sound here.':''}
 else if(a.startsWith('fader:'))fader(+a.slice(6));else if(a=='format')note='Turn the power off before you change the FORMAT switch.';
 post()}
/* open a line from the list beside the panel: "menu/line" */
function go(s){const i=s.indexOf('/'),q=find(s.slice(0,i),s.slice(i+1));note='';if(S.menu!=q.id)open_(q.id);drop();ask=null;done='';m.pg=q.pg;m.cur=q.cur}

/* ---------- drawing and messages ---------- */
function page(){if(!m)return null;const P=pages(m.id),p=P[m.pg],c=cur();return {title:`[ ${p.title} ]`,page:String(m.pg+1).padStart(2)+'/'+P.length,rows:p.rows.map(o=>o.h?{t:o.h,h:1}:{t:o.d,v:sh(o),cur:o==c,info:o.t=='info'})}}
const x2=id=>$('#'+id).getContext('2d'),cx=x2('c'),px=x2('pv'),vx=x2('mv'),mx=x2('mc'),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${p>100?'':'Manual '}${M.label(p)}</a>`).join(' ');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(m){const o=cur(),P=pages(m.id)[m.pg];h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${esc(M.opts(o))} Move the A/B fader to change it.${DIR}</p>`:''}${pg(M.pp(o))}${P.pic?'':'<p class="o">The manual lists the lines of this page but does not picture it. Their exact place and spacing on the screen is not confirmed.</p>'}${o.t=='exec'&&!/CALIB/.test(o.n)?'<p class="o">The manual names the messages on the screen, but does not show where they appear.</p>':''}`}
 else if(!note)h=`<b>Practice panel</b><p>Choose the next picture on row B, then press AUTO or move the A/B fader. The coloured tiles stand in for your sources. The buttons that are lit at the start are our own choice; the manual does not give them.</p>${pg(18)}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){const L=V1S.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#ra').textContent=S.mh?'A-1 to A-4: memories 1 to 4. Hold one to save':'A-1 to A-4'+(S.ab?'':', on the output (PGM)');$('#rb').textContent=S.mh?'B-1 to B-4: memories 5 to 8. Hold one to save':'B-1 to B-4'+(S.ab?'':', next (PST)');
 $('#fl span').textContent=m?'A/B fader (A to B): changes the chosen line':'A/B fader: A to B';if(+$('#f').value!=S.f)$('#f').value=S.f;$('#fd').value=S.fd;
 const p=S.pw?page():null;V1S.out(cx,960,540,S);V1S.pvw(px,960,540,S);V1S.mview(vx,960,540,S,p);$('#mw').hidden=!p;if(p)V1S.menu(mx,p,1);why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V1S.lights(S)).some(Array.isArray))post()},400);
/* long presses: SETUP, AUDIO, WIPE and the memory buttons; in a menu DSK and AUTO repeat */
let ht,held=0;const end=()=>clearTimeout(ht);
document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(m&&/^(dsk|auto)$/.test(a)&&!ask&&!pend){held=1;act(a);const r=()=>{act(a);ht=setTimeout(r,120)};ht=setTimeout(r,500)}else if(a=='wipe'&&m)ht=setTimeout(()=>{held=1;act('hold:wipe');ht=setTimeout(()=>act('hold5:wipe'),3000)},2000);else if(!m&&/^(setup|audio)$/.test(a)||/^[ab]\d$/.test(a)&&S.mh)ht=setTimeout(()=>{held=1;act('hold:'+a)},2000)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,end);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(held&&e.detail){held=0;return}held=0;act(b.dataset.a)});
$('#f').oninput=e=>{if(!S.pw||locked('fader:')){e.target.value=S.f;if(!S.pw)note='The power is off.';return post()}note='';fader(+e.target.value);post()};
$('#fd').oninput=e=>{const v=+e.target.value;act('fade:'+(Math.abs(v)<.07?0:v))};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 54px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,look,page,fader:v=>{note='';fader(v);post()},get val(){return val},get m(){return m},get note(){return note},get saved(){return saved}};
}
