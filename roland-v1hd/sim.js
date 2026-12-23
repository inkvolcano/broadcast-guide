/* V-1HD practice panel: a working copy of the switching and of the three menus. */
{
const S=V1H.start(),M=V1HMENU,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-1HD_v2_eng01_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N4=[1,2,3,4],N8=[1,2,3,4,5,6,7,8];
const K=(a,t,l,x)=>`<button class="k" data-a="${a}" data-l="${l||a}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const row=q=>`<div class="row" style="grid-template-columns:repeat(4,minmax(0,1fr))">${N4.map(n=>K(q+n,n,'',q.toUpperCase()+'-'+n)).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,KN=(a,n)=>B(a+':-1',n+' ◀',n+' left')+B(a+':1','▶',n+' right');
$('#a').innerHTML=`<div class="two" id="mons"><div class="mon"><p>OUTPUT: what your audience sees</p><canvas id="c" width="960" height="540" role="img" aria-label="Monitor on OUTPUT"></canvas></div><div class="mon"><p>PREVIEW: your own monitor</p><canvas id="pv" width="960" height="540" role="img" aria-label="Monitor on PREVIEW"></canvas></div></div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it is shown on the PREVIEW monitor.</p><canvas id="mc" width="1064" height="593" role="img" aria-label="Menu page"></canvas></div>
<div id="why" aria-live="polite"></div>
<div class="two">${G('Menus and tempo',K('bpm','(TAP) BPM')+K('hold:bpm','hold BPM:<br>SETUP','bpm')+K('mem','MEMORY')+K('audio','AUDIO'))}${G('TRANSFORMER, in a menu: choose the line',K('tra','▲','','TRANSFORMER up')+K('trb','▼','','TRANSFORMER down'))}
${G('Transition, in a menu: MIX and CUT change the page',K('wipe','WIPE')+K('mix','MIX')+K('cut','CUT')+K('sync','BPM SYNC'))}<label id="fl"><span>A/B fader: A to B</span><input type="range" id="f" min="0" max="1" step="any" value="0"></label></div>
<div class="g"><h3 id="ra">A-1 to A-4</h3>${row('a')}<h3 id="rb">B-1 to B-4</h3>${row('b')}</div>
<div class="two">${G('Effects',K('ona','ON A')+K('onb','ON B')+K('freeze','FREEZE'))}<label>OUTPUT FADE: left, centre, right<input type="range" id="fd" min="-1" max="1" step=".02" value="0"></label>
${G('EFFECTS A knob',KN('ka','A'))}${G('EFFECTS B knob',KN('kb','B'))}${G('Hold ON A and turn A: other effect',KN('fxa','A'))}${G('Hold ON B and turn B: other effect',KN('fxb','B'))}</div>`;

/* ---------- menus ---------- */
let val={},snap=null,m=null,pend=null,fr=null,note='',saved={};          // m: {id,pg,cur}. pend: a value that still has to be confirmed. fr: factory reset waits for the button
const pages=id=>M.menus[id].pages,items=()=>pages(m.id)[m.pg].items,cur=()=>items()[m.cur],key=(o,n=S.mem)=>(o.m?n+'|':'')+o.n;
const raw=o=>val[key(o)]??(o.m?M.fac[S.mem-1][o.n]:undefined)??o.def??null,find=(id,n)=>{for(const [pg,p] of pages(id).entries()){const cur=p.items.findIndex(o=>o.n==n);if(cur>=0)return {id,pg,cur,o:p.items[cur]}}throw Error(id+'/'+n)};
const look=(id,n)=>raw(find(id,n).o),put=(id,n,v)=>{val[key(find(id,n).o)]=v},on_=n=>look('setup',n)=='ON';
const sh=o=>o.t=='info'?o.v:o.t=='exec'?(fr==o?'PRESS [⤒]':o.v):M.fmt(o,pend?.o==o?pend.v:raw(o));
const sec=t=>{const q=/BPM x (.*)/.exec(t);return q?60/look('setup','BPM')/({'1/4':.25,'1/2':.5}[q[1]]||+q[1]):parseFloat(t)};
function open_(id){quit();m={id,pg:0,cur:0};S.menu=id;S.fsel=0;snap=JSON.stringify(val)}
function quit(){if(!m)return;drop();m=null;fr=null;S.menu='';snap=null;S.latch=near()}
function drop(){if(pend){clearTimeout(pend.h);pend=null}}
function move(d){if(fr){const o=fr;fr=null;if(d<0)return factory();note='The factory reset is cancelled.';return}
 if(pend&&d<0){const p=pend;drop();val[key(p.o)]=p.v;sync();note=`${p.o.n} is now ${p.v}.`;return}drop();m.cur=Math.max(0,Math.min(items().length-1,m.cur+d))}
function turnPage(d){drop();fr=null;m.pg=Math.max(0,Math.min(pages(m.id).length-1,m.pg+d));m.cur=0}
const DIR=' The manual does not say which end of the fader is the lowest value. Here that is B.';
/* where the fader puts a value; tones move in musical steps */
function at(o,p){if(o.t=='opt')return o.o[Math.round(p*(o.o.length-1))];if(o.hz){const v=o.min*(o.max/o.min)**p;return Math.max(o.min,Math.min(o.max,Number(v.toPrecision(3))))}return Math.round((o.min+Math.round(p*(o.max-o.min)/o.step)*o.step)*10)/10}
function change(f){const o=cur();if(o.t=='info')return;if(o.t=='exec'){if(/CALIB/.test(o.n)){note='On the unit you now follow the instructions on the screen. The manual does not show them, so they are not rebuilt here.';return}
  if(f<=.01){fr=o;note='The screen asks for the upper TRANSFORMER button. That erases every setting and all memories. Fader to B or the lower button cancels.'}else if(fr&&f>=.99){fr=null;note='The factory reset is cancelled.'}else if(!fr)note='Move the fader to A.';return}
 const v=at(o,1-f);if(o.ap){drop();if(v!=raw(o)){pend={o,v,h:setTimeout(()=>{pend=null;note=`Ten seconds went by without the button, so ${o.n} went back to ${raw(o)}.`;post()},10000)};note='Press the upper TRANSFORMER button within 10 seconds to use this value. Otherwise it goes back.'}return}
 val[key(o)]=v;note='';after(o)}
function reset(all){drop();const l=all?items():[cur()];for(const o of l)if(o.def!=null){delete val[key(o)];after(o)}note=all?'All lines of this page are back at their defaults.':cur().def==null?'The manual prints no default for this line.':'This line is back at its default.'}
function after(o){if(o.n=='A/B MODE'){S.side=0;S.t=0;rest=S.f>.5?1:0;S.latch=near()}if(/^AUTO SCAN/.test(o.n))tick=0;sync()}
function factory(){val={};saved={};snap='{}';S.on=[0,0];S.ab=1;rest=0;sync();note='Everything is back at the factory settings and the memories are cleared.'}
/* ---------- what the settings do ---------- */
function sync(){const w=n=>look('setup',n),q=n=>look('mem',n);S.fx=[q('EFFECTS A'),q('EFFECTS B')];S.wp=q('WIPE');S.mix=q('MIX');S.trn=['A','B'].map(x=>+(q('TRANSFORMER '+x)!='NONE'));S.pin=['A','B'].map(x=>['CROPPING H','CROPPING V','VIEW POS H','VIEW POS V'].map(y=>q(`PinP ${x} ${y}`)));
 S.ab=+(w('A/B MODE')=='A/B');if(!S.ab)S.side=0;S.hdcp=+on_('HDCP');S.po=w('PREVIEW OUT');S.bw=w('PinP BORDER');S.bc=w('PinP BORDER COLOR');S.pgmc=w('PGM LED');S.pstc=w('PST LED');S.inl=+on_('INPUT LED');S.trl=+on_('TRANSFORMER LED');S.lm=w('AUDIO LEVEL METER');S.fl=w('OUTPUT FADE LEFT');S.fr=w('OUTPUT FADE RIGHT');S.bar=+on_('COLOR BAR OUTPUT');S.fol=+(look('audio','AUDIO FOLLOW')=='ON');S.pgv=''}

/* ---------- switching ---------- */
let rest=0,raf=0,anim=[],tick=0;S.latch=true;const near=()=>!S.ab||Math.abs(S.f-S.side)<.02;
const ease=(d,f,end)=>{anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const cuts=()=>S.pat=='CUT'||[0,1].some(q=>S.on[q]&&V1H.comp(S.fx[q]));
const swap=()=>{S.t=0;if(S.ab)S.side=1-S.side;else [S.A,S.B]=[S.B,S.A]};
function take(d,cut){if(S.busy||S.t>0)return;if(cut||cuts()||d<=0){swap();S.latch=near();return}S.busy=1;ease(d,q=>S.t=Math.min(.999,Math.max(.001,q)),()=>{S.busy=0;swap();S.latch=near()})}
const auto=()=>on_('AUTO SCAN')?(note='AUTO SCAN is on, so you cannot switch by hand.',1):0;
function fader(v){S.f=v;if(m){change(v);return}if(S.busy||auto())return;
 if(S.ab&&!S.latch){if(near()){S.latch=true;note='The fader matches the output again.'}else note='The picture was changed without the fader. It does nothing until its place matches the output again.';return}
 const p=Math.abs(v-(S.ab?S.side:rest));if(cuts()){S.t=0;if(p>.5){rest=1-rest;swap();note='The manual does not say at which point of the fader a cut happens. Here that is the middle.'}return}if(p>=1){rest=v;swap()}else S.t=p}
/* TRANSFORMER buttons (page 17): press, and release for the jobs that only last while you hold */
let held_=null;const job=i=>look('mem','TRANSFORMER '+'AB'[i]);
function trDown(i){const j=job(i),t=sec(look('mem','TRANSFORM TIME'));held_=null;if(j=='NONE'){note='The menu gives this button no job, so it is dark.';return}if(/^(\||◂|TRANSFORM$)/.test(j)&&auto())return;
 if(j=='|◂-'){if(!S.ab)return i?take(t):void(note='In the PGM/PST mode row A is always on the output, so there is nothing to change.');if(S.side!=i)take(t);else note='This row is already on the output.';return}if(j=='◂-▸')return take(t);
 if(j=='TRANSFORM'){if(S.busy||S.t||S.ab&&S.side==i||!S.ab&&!i)return;swap();held_=()=>{swap();S.latch=near()};return}
 if(j=='WHITE'||j=='BLACK'){S.flood=j;held_=()=>S.flood='';return}if(j=='BPM SYNC'){const o=S.sync;S.sync=1;tick=0;held_=()=>S.sync=o;return}if(j=='EFFECTS'){const o=S.on[i];S.on[i]=1;held_=()=>S.on[i]=o;return}const o=S.pat;S.pat=j;held_=()=>S.pat=o}
const trUp=()=>{const f=held_;held_=null;f?.()};
/* automatic switching: AUTO SCAN (page 19) and BPM SYNC (page 18) */
setInterval(()=>{if(document.hidden||!S.pw||S.busy||S.t||S.fsel)return;const now=performance.now(),as=on_('AUTO SCAN');if(!as&&!S.sync)return;const c=V1H.src(S,S.side),T=n=>look('setup','AUTO SCAN TIME CH'+n),real=60/look('setup','BPM')/{'x1/4':.25,'x1/2':.5,x1:1,x2:2}[look('setup','BPM SYNC')],gap=as?(T(c)=='OFF'?1:parseInt(T(c))):Math.max(.6,real);
 if(!tick){tick=now;return}if(now-tick<gap*1000)return;tick=now;if(!as){take(0,1);return post()}const l=[1,2,3].map(i=>(c-1+i)%4+1).filter(n=>T(n)!='OFF');if(!l.length)return;const n=look('setup','AUTO SCAN SEQUENCE')=='RANDOM'?l[Math.random()*l.length|0]:l[0];S[S.ab&&S.side?'A':'B']=n;take(look('setup','AUTO SCAN TRANS TIME'));post()},60);
/* the light above (TAP) BPM blinks with the tempo, here at most three times a second */
let bt=0;setInterval(()=>{if(document.hidden||!S.pw)return;const p=Math.max(334,60000/look('setup','BPM')),b=+(performance.now()%p<p*.35);if(b!=bt){bt=S.beat=b;post()}},40);
/* memories (page 13) */
const PS=['fd','ka','kb','on','A','B','sync','pat','side'];
function recall(n){drop();S.mem=n;if(on_('MEMORY PANEL LOAD')){if(saved[n]){Object.assign(S,JSON.parse(saved[n]));S.t=0;S.latch=near()}else note=`No panel state is saved in memory ${n} here. The manual does not say what the factory memories hold for it.`}sync();if(!note)note=`Memory ${n} is recalled.`}
function save(n){saved[n]=JSON.stringify(Object.fromEntries(PS.map(k=>[k,S[k]])));S.mem=n;sync();S.flash=1;setTimeout(()=>{S.flash=0;post()},500);note=`Buttons, knobs and fader are saved in memory ${n}. They only come back when MEMORY PANEL LOAD is on in the SETUP menu.`}
const cyc=(n,d)=>{const o=find('mem',n).o,l=o.o,v=l[(l.indexOf(raw(o))+d+l.length)%l.length];val[key(o)]=v;sync();return v};
function pat(p){if(S.pat==p&&p!='CUT'){if(!on_(p+' TYPE CHANGE'))return;note=`${p} pattern: ${cyc(p,1)}.`}S.pat=p;if(!S.busy&&S.t&&p=='CUT')S.t=0;
 if(p=='MIX'&&S.mix!='MIX')note=`MIX pattern: ${S.mix}. The picture here always shows an ordinary fade.`}
function fxOn(i){const o=1-i;if(!S.on[i]&&S.on[o]&&V1H.comp(S.fx[o])){note=`${S.fx[o]} is on for the other row. It uses both pictures, so this row cannot have an effect now.`;return}S.on[i]=1-S.on[i];if(!S.on[i])return;const e=S.fx[i];S.t=0;
 note=`${e} is on for row ${'AB'[i]}.`+(S.side!=i&&S.ab?` Bring row ${'AB'[i]} to the output to see it.`:'')+(V1H.comp(e)?/KEY/.test(e)?' There is no real picture to cut out here, so a label shows it.':'':' The tiles here are not real pictures, so a label shows it.')}
function knob(i,d){const q=[0,1].find(x=>S.on[x]&&V1H.comp(S.fx[x])),k=i?'kb':'ka';S[k]=Math.round(Math.max(-1,Math.min(1,S[k]+d*.1))*10)/10;if(q==null){note=S.on[i]?`${S.fx[i]}: the knob sets how strong the effect is. The manual shows no scale.`:'This knob does nothing until the effect of its row is on.';return}const e=S.fx[q];
 note=/PinP/.test(e)?`The inset moves ${i?'up or down':'sideways'}. The manual does not say which way, so the direction here is not confirmed.`:/KEY/.test(e)?(i?'This sets how soft the edge of the cut-out is.':'This sets how much is cut out.'):/C$/.test(e)?`This moves the ${/-V/.test(e)?(i?'right':'left'):(i?'lower':'upper')} picture. The direction here is not confirmed.`:`With ${e} the knobs have no job in the manual.`}
let taps=[];function tap(){const t=performance.now();taps=taps.filter(x=>t-x<4000);taps.push(t);tick=t;if(taps.length>1){const b=Math.max(20,Math.min(250,Math.round(60000*(taps.length-1)/(t-taps[0]))));put('setup','BPM',b);note=`BPM: ${b}.`}else note='Press the button in the beat of the music.'}
const LK=[[/^a\d/,'A BUS SW'],[/^b\d/,'B BUS SW'],[/^tr/,'TRANSFORMER SW'],[/^sync/,'BPM SYNC SW'],[/^wipe/,'WIPE SW'],[/^mix/,'MIX SW'],[/^cut/,'CUT SW'],[/^freeze/,'FREEZE SW'],[/^mem/,'MEMORY SW'],[/^audio/,'AUDIO SW'],[/^on[ab]/,'EFFECTS SW'],[/^(k|fx)[ab]/,'EFFECTS VOL'],[/^fade/,'OUTPUT FADE VOL'],[/^fader/,'A/B FADER']];
const locked=a=>{a=a.replace(/^(hold|dn|up):/,'');return !m&&!/^(bpm|power|format)/.test(a)&&(on_('PANEL LOCK ALL')||LK.some(([r,n])=>r.test(a)&&(n!='OUTPUT FADE VOL'||!/^fader/.test(a))&&on_(n)))};
function act(a){if(a.startsWith('up:')){trUp();return post()}note='';
 if(a=='power'){S.pw=1-S.pw;anim=[];S.t=S.busy=S.fsel=0;S.flood='';held_=null;if(!S.pw){if(m&&snap){val=JSON.parse(snap);note='The power is off. Changes in a menu that you did not close first are lost.'}else note='The power is off.';drop();m=null;fr=null;S.menu=''}else{S.mem=+look('setup','POWER ON LOAD');recall(S.mem);note=`The power is on. Memory ${S.mem} is loaded.`}return post()}
 if(!S.pw){note='The power is off. Pick the POWER button on the model to turn it on.';return post()}if(locked(a)){note='This control is locked. Unlock it in the SETUP menu.';return post()}
 const q=/^(hold:)?([ab])(\d)$/.exec(a),tr=/^(dn:)?tr([ab])$/.exec(a);
 if(q){const n=+q[3],k=n+(q[2]=='b'?4:0);if(S.menu=='mem')q[1]?save(k):recall(k);else if(S.menu=='audio'){drop();m.pg=0;m.cur=k-1}else if(m)note='You cannot switch while a menu is open. Close it with (TAP) BPM first.';
  else if(S.fsel){if(q[2]=='a'){S.frz[n-1]=1;S.fsel=0;note=`Input ${n} is frozen. Press FREEZE again to stop.`}else note='Press A-1 to A-4 to choose the input to freeze.'}
  else if(auto());else{S[q[2].toUpperCase()]=n}}
 else if(tr){const i=tr[2]=='b'?1:0;if(m)move(i?1:-1);else{trDown(i);if(!tr[1]&&held_){note='This job lasts as long as you hold the button. Here it lets go after 1.5 seconds.';setTimeout(()=>{trUp();post()},1500)}}}
 else if(a=='bpm'){if(S.menu=='setup')quit();else if(m)note='Hold (TAP) BPM for the SETUP menu.';else tap()}else if(a=='hold:bpm'){S.menu=='setup'?quit():open_('setup')}
 else if(a=='mem'||a=='audio')S.menu==a?quit():open_(a);
 else if(m&&/^(mix|cut)$/.test(a))turnPage(a=='mix'?-1:1);else if(m&&a=='wipe')note='In a menu, hold WIPE for 2 seconds to put the line back at its default, or 5 seconds for the whole page.';else if(a=='hold:wipe'){if(m)reset()}else if(a=='hold5:wipe'){if(m)reset(1)}
 else if(/^(wipe|mix|cut)$/.test(a))pat(a.toUpperCase());else if(m&&!/^(fade|k[ab]|format)/.test(a))note='Close the menu first. The panel cannot switch while a menu is open.';
 else if(a=='sync'){S.sync=1-S.sync;tick=0;if(S.sync)note='The rows now change places in the tempo of BPM. This copy always cuts and never goes faster than once in 0.6 seconds, against flashing.'}
 else if(a=='freeze'){if(S.fon){S.fon=S.fsel=0;S.frz=[0,0,0,0]}else{S.fon=1;if(look('setup','FREEZE MODE')=='ALL')S.frz=[1,1,1,1];else{S.fsel=1;note='A-1 to A-4 flash red. Press the input to freeze.'}}}
 else if(a=='ona'||a=='onb')fxOn(a=='onb'?1:0);else if(/^k[ab]:/.test(a))knob(a[1]=='b'?1:0,+a.slice(3));
 else if(/^fx[ab]:/.test(a)){const i=a[2]=='b'?1:0;if(!on_('EFFECTS TYPE CHANGE'))note='EFFECTS TYPE CHANGE is off in the SETUP menu.';else note=`Effect of row ${'AB'[i]}: ${cyc('EFFECTS '+'AB'[i],+a.slice(4))}.`+(S.on[i]?'':' Press ON to use it.')}
 else if(a.startsWith('fade:')){S.fd=+a.slice(5);const v=S.fd<0?S.fl:S.fr;if(S.fd&&/AUD/.test(v))note=`${v}: the sound goes down too. There is no sound here.`}
 else if(a.startsWith('fader:'))fader(+a.slice(6));else if(a=='format')note='Turn the power off before you change the FORMAT switch.';
 post()}
/* open a line from the list beside the panel: "menu/line" */
function go(s){const i=s.indexOf('/'),q=find(s.slice(0,i),s.slice(i+1));note='';if(S.menu!=q.id)open_(q.id);drop();fr=null;m.pg=q.pg;m.cur=q.cur}

/* ---------- drawing and messages ---------- */
function page(){if(!m)return null;const P=pages(m.id),n=P.length,t=m.id=='setup'?'[ SETUP ]':m.id=='mem'?`[ MEMORY = ${S.mem} ]`:`[ AUDIO ] MEMORY = ${S.mem}`;return {title:t,page:String(m.pg+1).padStart(2)+'/'+String(n).padStart(2),rows:items().map((o,i)=>({t:o.n,v:sh(o),cur:i==m.cur,info:o.t=='info'}))}}
const cx=$('#c').getContext('2d'),px=$('#pv').getContext('2d'),mx=$('#mc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
const RC='https://static.roland.com/assets/media/pdf/V-1HD_RC_guide_eng02_W.pdf#page=';
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(m){const o=cur(),P=pages(m.id)[m.pg];h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${M.opts(o)?`<p class="o">${esc(M.opts(o))} Move the A/B fader to change it.${DIR}</p>`:''}${pg(o.q&&o.q!=o.p?[o.q,o.p]:o.p)}${o.rc?` <a href="${RC}${o.rc}" target="_blank" rel="noopener">Remote Control Guide page ${o.rc}</a>`:''}${P.pic?'':'<p class="o">The manual lists this page but does not picture it. The order of the lines follows its list.</p>'}`}
 else if(!note)h=`<b>Practice panel</b><p>Choose a picture on rows A and B, then move the A/B fader. The coloured tiles stand in for your sources.</p>${pg(16)}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){const L=V1H.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#ra').textContent=S.menu=='mem'?'A-1 to A-4: memories 1 to 4':S.menu=='audio'?'A-1 to A-4: HDMI IN 1 to 4 LEVEL':'A-1 to A-4';$('#rb').textContent=S.menu=='mem'?'B-1 to B-4: memories 5 to 8':S.menu=='audio'?'B-1 to B-4: AUDIO IN, MIC, MASTER OUT, AUDIO FOLLOW':'B-1 to B-4';
 $('#fl span').textContent=m?'A/B fader (A to B): changes the chosen line':'A/B fader: A to B';if(+$('#f').value!=S.f)$('#f').value=S.f;$('#fd').value=S.fd;
 V1H.output(cx,960,540,S);V1H.preview(px,960,540,S);const p=S.pw?page():null;$('#mw').hidden=!p;if(p)V1H.menu(mx,p);why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V1H.lights(S)).some(Array.isArray))post()},400);
/* long presses: (TAP) BPM, WIPE and the memory buttons; the TRANSFORMER buttons work for as long as you hold them */
let ht,held=0;const end=()=>{clearTimeout(ht);if(held=='tr'){act('up:tr')}};
document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^tr[ab]$/.test(a)){held='tr';act('dn:'+a);if(m){let n=0;const r=()=>{act('dn:'+a);ht=setTimeout(r,120)};ht=setTimeout(r,500)}}else if(a=='wipe'&&m)ht=setTimeout(()=>{held=1;act('hold:wipe');ht=setTimeout(()=>act('hold5:wipe'),3000)},2000);else if(a=='bpm'||/^[ab]\d$/.test(a)&&S.menu=='mem')ht=setTimeout(()=>{held=1;act('hold:'+a)},a=='bpm'?2000:800)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,end);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(held&&e.detail){held=0;return}held=0;act(b.dataset.a)});
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};
$('#fd').oninput=e=>{const v=+e.target.value;act('fade:'+(Math.abs(v)<.07?0:v))};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 58px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,look,page,get val(){return val},get m(){return m},get note(){return note}};
}
