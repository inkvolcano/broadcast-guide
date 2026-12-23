/* V-02HD MK II practice panel: a working copy of the switching and of the whole menu. */
{
const S=V02.start(),M=V02MENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-02HD_MKII_reference_eng03_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N8=[1,2,3,4,5,6,7,8];
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,KN=(a,n)=>B(a+':-1',n+' ◀',n+' left')+B(a+':1','▶',n+' right'),lamp=(l,t)=>`<span class="lp"><i data-l="${l}"></i>${t}</span>`;
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>PROGRAM OUT: the final picture</p><canvas id="c" width="640" height="360" role="img" aria-label="Final picture"></canvas></div><div class="mon"><p id="pl"></p><canvas id="pv" width="640" height="360" role="img" aria-label="Preview picture"></canvas></div></div>
<div class="ctl" style="grid-template-columns:repeat(4,minmax(0,1fr))">${K('menu','MENU')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it is shown on the screen at PREVIEW OUT.</p><canvas id="mc" width="1024" height="520" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3>Buttons 1 and 2, with the fader between them</h3><div class="sw">${K('b1','1')}<label><span class="ln">${lamp('l_l','')}<span>Video fader</span>${lamp('l_r','')}</span><input type="range" id="f" min="0" max="1" step=".01" value="0" aria-label="Video fader, left to right"></label>${K('b2','2')}</div></div>
<div class="two">${G('Effect',K('type','TYPE'))}<div class="lps">${['MIX','WIPE','PinP','KEY'].map(e=>lamp('l_'+e,e)).join('')}</div>
${G('CONTROL 1',KN('ctl1','turn'))}${G('CONTROL 1, turned while pressed',KN('ctl1p','turn'))}${G('CONTROL 2',KN('ctl2','turn'))}${G('CONTROL 2, turned while pressed',KN('ctl2p','turn'))}
${G('Effect on the whole picture',K('vfx','VFX'))}<label><span class="ln">${lamp('l_blk','')}<span>OUTPUT FADE: left, centre, right</span>${lamp('l_still','')}</span><input type="range" id="fd" min="-1" max="1" step=".02" value="0" aria-label="OUTPUT FADE"></label>
${G('VFX held + CONTROL 1',KN('actl1','turn'))}${G('VFX held + CONTROL 2',KN('actl2','turn'))}</div>`;

/* ---------- menu ---------- */
const val={};let m=null,ask=null,ed=null,nm=null,note='';          // m: [{id,cur}, ...]
const key=(id,o)=>id+'|'+o.n;
const MAIN={id:'main',n:'MENU',items:M.cats.map(c=>({n:PG[c].n,what:PG[c].what,p:38,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const names=Object.fromEntries(N8.map(n=>[n,'MEMORY'+n]));
const raw=(id,o)=>val[key(id,o)]??(o.def??o.pic??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
/* the VFX line and the VFX button are the same switch. TIME shows other lines for each kind of automatic switching */
const top=()=>m.at(-1),met=(id,o)=>id=='sys.t'?(look('sys','TYPE')=='INPUT SCAN')!=/^MEMORY/.test(o.n):!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])));
const saved={};
/* pages of the screen that the manual pictures, then the other lines */
const vrow=k=>{const c=look('exp',k+' CATEGORY'),n=`${k} VALUE (${c})`;return page('exp').items.some(o=>o.n==n)?' -VALUE>'+n:'~ -VALUE'};
function plan(id){const P=page(id),f=V02PIC(id),used=new Set,g=n=>look(id,n);
 const segs=(f?f(g,vrow):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {t:''};if(x[0]=='~')return {t:x.slice(1)};const nv=x[0]=='!';if(nv)x=x.slice(1);const i=x.indexOf('>'),t=i<0?x:x.slice(0,i),n=i<0?x:x.slice(i+1),o=P.items.find(y=>y.n==n);if(!o)throw Error('layout '+x);used.add(o);return met(id,o)?{t,o,nv}:{t,v:'---'}})}));
 return {segs,rest:P.items.filter(o=>!used.has(o)&&met(id,o))}}
const rows=id=>{const q=plan(id);return [...q.segs.flatMap(s=>s.r.filter(r=>r.o).map(r=>r.o)),...q.rest]},cur=()=>rows(top().id)[top().cur];
const fps=()=>parseFloat(look('sys','FRAME RATE'));
const sh=(id,o,v=raw(id,o))=>{if(o.t=='enter')return id=='sys'||id=='aout.x'?'ENTER':'';if(o.t=='exec')return /^DELETE/.test(o.n)&&!S.still?'---':'EXEC';if(o.t=='info')return o.n=='OUTPUT STATUS'?'':o.v;
 if(v==null)return '';if(id=='mem'&&/^MEMORY \d$/.test(v)){const n=+v.slice(-1);return `${n}:  ${names[n]}`}if(id=='vout.3'&&o.n=='FORMAT'){const q=/^(\d+)([ip])$/.exec(v);return q?`${q[1]}/${fps()==50?50:59.94}${q[2]}`:v}
 if(/DELAY$/.test(o.n)&&o.t=='range')return `${v.toFixed(1)}msec(${(Math.floor(v*fps()/100)/10).toFixed(1)}f)`;return M.fmt(o,v)};
const title=id=>page(id).n;
function open_(id){if(!m)m=[];m.push({id,cur:0})}
/* x = the manual does not picture this question */
const question=(t,f,p,x)=>ask={t,y:0,f,p,x};
function push(){if(nm)return npush();if(ask){const q=ask;ask=null;if(q.y){note='COMPLETE. ';q.f()}return}if(S.cap||!m)return;const {id}=top(),o=cur();if(!o)return;
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=o.o[e.i];if(o.do)return pick(id,o,v);if(o.n=='EFFECT PRESET')return question('EFFECT PRESET: '+v,()=>{const l=page(id).items;for(const x of l.slice(l.findIndex(q=>q.n=='COMPRESSOR'),l.findIndex(q=>q.n=='Lo FREQUENCY')+1).concat(it(id,'HIGH PASS FILTER 80Hz')))delete val[key(id,x)];val[key(id,o)]=v;if(v!='DEFAULT')note='COMPLETE. The manual does not print which settings this preset holds, so the lines below show the defaults.'},24,1);val[key(id,o)]=v;after(id,o)}return}
 if(o.t=='enter')return open_(o.to);if(o.t=='exec')return exec(id,o);
 if(o.t=='info'){note=/STATUS/.test(o.n)?'On the unit this line reports the real signal. There is none here.':o.n=='EXP CALIBRATE'?'On the unit you press the pedal fully back, push VALUE, press it fully forward and push VALUE again. There is no pedal here.':/CALIBRATE/.test(o.n)?'On the unit this opens a page with instructions. The manual does not show it, so it is not rebuilt here.':'';return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0])))}:{}}
function pick(id,o,v){val[key(id,o)]=v;const n=+/\d/.exec(v)[0],prot=on_('mem','MEMORY PROTECT');
 if(o.n=='LOAD')return question('LOAD MEMORY '+n,()=>recall(n),31,1);
 if(prot){note='MEMORY PROTECT is on, so memories cannot be saved, initialized or renamed.';return}
 if(o.n=='NAME EDIT'){nm={n,s:names[n],c:0,ed:0};return}
 if(o.n=='SAVE')return question('SAVE MEMORY '+n,()=>save(n),31);question('INITIALIZE MEMORY '+n,()=>{delete saved[n];names[n]='MEMORY'+n},31,1)}
/* PRESET MEMORY NAME (page 32). Which characters the unit offers is not printed */
const CH=' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-';
function npush(){if(nm.c==0){names[nm.n]=nm.s.trimEnd()||nm.s;note=`Memory ${nm.n} is now called ${names[nm.n]}.`;nm=null;return}if(nm.c==1){nm.s='MEMORY'+nm.n;return}nm.ed=1-nm.ed;if(nm.ed&&nm.c-2>=nm.s.length)nm.s+=' '}
function nturn(d){if(nm.ed){const i=nm.c-2,k=(CH.indexOf(nm.s[i])+d+CH.length)%CH.length;nm.s=nm.s.slice(0,i)+CH[k]+nm.s.slice(i+1);return}nm.c=Math.max(0,Math.min(2+Math.min(7,nm.s.length),nm.c+d))}
function nback(){if(nm.c>1&&nm.c-2<nm.s.length){nm.s=nm.s.slice(0,nm.c-2)+nm.s.slice(nm.c-1);nm.ed=0;nm.c=Math.min(nm.c,2+nm.s.length);return}nm=null;note='The name is not changed.'}
function capture(n){S.cap=n;S.capT=setTimeout(()=>{S.cap=0;S.still=n==2&&S.sh?1:n;note=`COMPLETE. The still now holds input ${S.still}.`;post()},2000);note=look('cap','SAVE TO INTERNAL STORAGE')=='ENABLE'?'Capturing. The picture of this input stops for the moment. On the unit this takes about 30 seconds.':'Capturing. The picture of this input stops for the moment.'}
function exec(id,o){if(o.n=='FACTORY RESET')return question('FACTORY RESET',()=>{for(const k in val)delete val[k];for(const k in saved)delete saved[k];for(const n of N8)names[n]='MEMORY'+n;const p=S.f;clearTimeout(S.capT);Object.assign(S,V02.start());S.f=p;rest=p;S.fp=0;m=null;now_=0;sync();note='COMPLETE. Everything is back to the factory state, with the sample still.'},36);
 if(o.n=='SAMPLING EXECUTE')return question('CHROMA SAMPLING',()=>{put(id,'SAMPLING MARKER','OFF');sync();note='COMPLETE. On the unit the hue and saturation lines are now set to the colour under the marker. There is no real picture here, so they stay as they are.'},17);
 if(o.n=='CAPTURE EXECUTE'){const n=+look('cap','CAPTURE SOURCE').slice(-1);return question('CAPTURE INPUT '+n,()=>capture(n),21)}
 if(o.n=='DELETE STILL IMAGE'){if(!S.still){note='There is no still in the unit.';return}return question('DELETE STILL IMAGE',()=>{S.still=0;S.so=0;sync()},21)}
 note='On the unit this connects to the computer again. There is no computer here.'}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* one step of a value; frequencies move in small musical steps, silent (-INF) lies below the lowest number */
const step=(o,v,d)=>{v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.t=='opt')return o.o[Math.max(0,Math.min(o.o.length-1,o.o.indexOf(v)+Math.sign(d)))];if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(nm)return nturn(d);if(ask){ask.y=d>0?1:0;return}if(!m||S.cap)return;const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
function after(id,o){const v=raw(id,o);if(id=='sys.l'&&/^ALL/.test(o.n))for(const x of PG[id].items)val[key(id,x)]=v;if(id=='sys.d'&&/^ALL/.test(o.n))for(const x of PG[id].items)if(/LED$/.test(x.n))val[key(id,x)]=v;
 if(id=='sys'&&/^(AUTO SWITCHING|TYPE)$/.test(o.n))next_=0;if(id=='vfx'&&o.n=='VFX')S.vfx=+(v=='ON');sync();top().cur=Math.max(0,rows(id).indexOf(o))}
function back(){if(nm)return nback();if(ask){ask=null;return}if(S.cap)return;if(!m){open_('main');return}if(ed){ed=null;return}m.pop();if(!m.length)m=null}
function reset(){if(!m||ask||S.cap||nm)return;const {id}=top(),o=cur();if(!o||o.t!='opt'&&o.t!='range'||o.do)return;if(o.def==null){note='A long press puts the default back on the unit. The manual does not print the default of this line.';return}delete val[key(id,o)];if(ed?.i!=null)ed.i=o.o.indexOf(o.def);if(o.t=='opt')after(id,o);sync();note='A long press puts the default back.'}

/* ---------- what the menu settings do to the picture ---------- */
function fades(){S.fk=[look('sys','FADE TURN LEFT'),look('sys','FADE TURN RIGHT')];const v=S.fd?S.fk[S.fd<0?0:1]:'',a=Math.abs(S.fd);S.fx=/^STILL/.test(v)?{k:'STILL',a:a>=.99&&S.still?1:0}:{k:v,a}}
function sync(){S.flip=[1,2].map(n=>on_('vin.'+n,'FLIP H')+2*on_('vin.'+n,'FLIP V'));S.sh=+on_('vin.2','SHARED INPUT');
 const w=n=>look('pip',n);Object.assign(S.w,{h:w('WINDOW: POSITION H'),v:w('WINDOW: POSITION V'),s:w('WINDOW: SIZE'),ch:w('WINDOW: CROPPING H'),cv:w('WINDOW: CROPPING V'),vh:w('VIEW: POSITION H'),vv:w('VIEW: POSITION V'),z:w('VIEW: ZOOM'),b:w('WINDOW: BORDER WIDTH'),c:w('WINDOW: BORDER COLOR'),sh:w('WINDOW: SHAPE')});
 S.ks=look('key','KEY SOURCE');S.km=look('key','MIX LEVEL');S.mk=+(S.ef=='KEY'&&look('key','KEY TYPE')=='CHROMA'&&on_('key','SAMPLING MARKER'));S.mx=look('key','MARKER POSITION H');S.my=look('key','MARKER POSITION V');
 S.wp={k:look('mix','WIPE TYPE'),c:look('mix','WIPE BORDER COLOR'),w:look('mix','WIPE BORDER WIDTH'),r:+(look('mix','WIPE DIRECTION')=='REVERSE')};S.vfx=+on_('vfx','VFX');S.vt=look('vfx','VFX TYPE');
 S.pa2=look('vout.2','OUTPUT ASSIGN');S.lm=+on_('sys','AUDIO LEVEL METER');S.mu=[...['a','b','u','1','2'].map(k=>+on_('ain.'+k,'INPUT MUTE')),+on_('aout.m','OUTPUT MUTE')];S.af=[...['AUDIO IN 1','AUDIO IN 2','USB IN','HDMI IN 1','HDMI IN 2'].map(n=>+(look('follow',n)!='OFF')),0];
 S.lc=['PROGRAM LED COLOR','PREVIEW LED COLOR','BG SELECT COLOR'].map(n=>look('sys.d',n));S.ld=Object.fromEntries(Object.entries({b1:'INPUT 1 LED',b2:'INPUT 2 LED',vf:'VIDEO FADER LED',menu:'MENU LED',vfx:'VFX LED',ef:'EFFECTS LED',fl:'OUTPUT FADE LEFT LED',fr:'OUTPUT FADE RIGHT LED'}).map(([k,n])=>[k,+on_('sys.d',n)]));fades()}

/* ---------- switching ---------- */
var rest=0,raf=0,anim=[],next_=0,now_=0;S.fp=0;                   // rest = fader end where it stood last, fp = end that matches the output
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
/* with PinP and KEY the fader and button 2 change pa, with MIX and WIPE they change t */
const cp=()=>V02.comp(S),swap=()=>{S.t=0;S.P=3-S.P;S.fp=1-S.fp};let from=0;
function take(cut,d){if(S.busy||S.t>0||cp())return;if(cut)return swap();S.busy=1;ease(d??look('time','MIX/WIPE TIME'),q=>S.t=Math.min(.999,Math.max(.001,q)),()=>{S.busy=0;swap()})}
function show(to){if(S.busy)return;const f=S.pa;S.busy=1;ease(look('time',S.ef=='PinP'?'PinP TIME':'KEY TIME'),q=>S.pa=f+(to-f)*q,()=>{S.busy=0;S.fp=1-S.fp})}
function fader(v){S.f=v;if(S.busy)return;if(rest!=S.fp){if(v==S.fp){rest=v;note='The fader matches the output again.'}else if(!S.t)note='The fader does not match the output now, so nothing changes. Move it fully to the other side first.';return}
 const p=Math.abs(v-rest);if(cp()){if(!mv&&p){from=S.pa;mv=1}if(mv)S.pa=from+((from>.5?0:1)-from)*p;if(p>=1){rest=S.fp=v;mv=0}else if(!p)mv=0;return}
 if(p>=1){rest=v;swap();S.fp=v}else S.t=p}
let mv=0;
function type(e){if(S.busy||S.t||mv){note='Finish the change with the fader first.';return}const ok=['MIX','WIPE','PinP','KEY'].filter(x=>look('sys.e',x)=='ENABLE');if(!e){if(!ok.length){note='All four effects are switched off in the menu.';return}const l=['MIX','WIPE','PinP','KEY'];let i=l.indexOf(S.ef);do i=(i+1)%4;while(!ok.includes(l[i]));e=l[i]}
 if(e==S.ef)return;const was=cp();if(was)S.P=S.bg;S.ef=e;if(cp()){S.bg=S.P;const au=look(e=='PinP'?'pip':'key',e+' PROGRAM OUT MODE')=='AUTO';S.pa=+au;note=au?`${e} is on the final output at once.`:`${e} is only on the preview now. Press 2 or move the fader to put it on the final output.`}else S.pa=0;S.fp=rest=S.f<.5?0:1;if(!(S.f==0||S.f==1))S.f=S.fp;sync();if(S.ef=='KEY'&&S.ks=='STILL IMAGE'&&!S.still)note+=' There is no still in the unit, so there is nothing to show.'}
function btn(n){if(S.cap||S.so||S.busy||mv)return;if(cp()){if(n==1){S.bg=3-S.bg;note='Background and top picture change places. The manual describes this for the preview; the final output shows the chosen background too.'}else show(S.pa>.5?0:1);return}
 if(S.t){note='Finish the change with the fader first.';return}const v=look('sys',`INPUT ${n} SW ASSIGN`),both=/◀.*▶/.test(v),cut=/CUT/.test(v);
 if(/TRANSFORM/.test(v)){if(S.P==n)return;take(1);note='TRANSFORM only lasts while you hold the button. Here the picture goes back by itself after 1.5 seconds.';setTimeout(()=>{take(1);post()},1500);return}if(!both&&S.P==n)return;take(cut)}
function hold(n){if(look('cap','SHORTCUT (INPUT SW)')!='ENABLE'){note='Holding this button takes a still only after you set SHORTCUT (INPUT SW) to ENABLE in the CAPTURE IMAGE menu.';return}if(cp()){note='Taking a still with a button only works with MIX or WIPE chosen.';return}if(/TRANSFORM/.test(look('sys',`INPUT ${n} SW ASSIGN`))){note='With TRANSFORM as its job, this button cannot take a still.';return}capture(n)}
/* memories (pages 31 and 49). On a recall, a line whose menu is switched off in LOAD PARAMETER keeps its value */
const LP={'VIDEO INPUT':/^vin/,'VIDEO OUTPUT':/^vout/,'TRANSITION TIME':/^time/,'MIX/WIPE/PinP/KEY':/^(mix|pip|key)/,'VFX':/^vfx/,'AUDIO INPUT':/^ain/,'AUDIO OUTPUT':/^aout/,'AUDIO FOLLOW':/^follow/};
function save(n){saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>Object.values(LP).some(r=>r.test(k)))),s:{ef:S.ef,P:S.P,bg:S.bg,pa:Math.round(S.pa)}});now_=n;note=`COMPLETE. The present settings are in memory ${n}.`}
function recall(n){if(!saved[n]){note=`Memory ${n} still has its factory state here. The manual does not print what that is, so nothing changes. Save something in it first.`;return}const q=JSON.parse(saved[n]);for(const [p,r] of Object.entries(LP))if(look('mem','LOAD PARAMETER: '+p)!='OFF'){for(const k in val)if(r.test(k))delete val[k];for(const k in q.v)if(r.test(k))val[k]=q.v[k]}
 if(on_('mem','LOAD PARAMETER: MIX/WIPE/PinP/KEY')){Object.assign(S,q.s,{t:0});mv=0;S.f=rest=S.fp=S.f<.5?0:1}now_=n;sync();note=`COMPLETE. Memory ${n} is recalled.`}
/* automatic switching (page 37). Memories that were never saved are skipped */
const sec=v=>v=='OFF'?0:parseInt(v);
setInterval(()=>{if(document.hidden||!S.pw||!on_('sys','AUTO SWITCHING')||S.busy||S.t||mv||S.cap||m)return;const inp=look('sys','TYPE')=='INPUT SCAN',t=performance.now();if(inp&&cp())return;const T=n=>sec(look('sys.t',(inp?'INPUT ':'MEMORY ')+n+' TIME')),gap=T(inp?S.P:now_||1)||1;if(!next_){next_=t+gap*1000;return}if(t<next_)return;next_=0;note='';
 if(inp){if(T(3-S.P))take(0,look('sys.t','SCAN TRANSITION TIME'))}else{const dir=look('sys','SEQUENCE'),c=now_||1,l=[];for(let i=1;i<9;i++)l.push(dir=='REVERSE'?(c-1-i+16)%8+1:(c-1+i)%8+1);const ok=l.filter(n=>saved[n]&&T(n)),n=dir=='RANDOM'?ok[Math.random()*ok.length|0]:ok[0];if(n)recall(n);else note='There are no saved memories to go through.'}post()},200);
function add(id,n,d){const o=it(id,n),b=raw(id,o)==null?' (the manual gives no start value)':'';val[key(id,o)]=step(o,raw(id,o),d);sync();return sh(id,o)+b}
const NOPIC=' The manual does not say which way the picture moves, so the direction here is not confirmed.';
/* page 42: with VFX on the knobs work the lines CONTROL 1 and CONTROL 2, pressed the area and the block size. Page 55: the other jobs */
function ctl(n,pr,d){if(S.vfx){const t=S.vt,mo=/^(PART|BACKGROUND)/.test(t),o=PG.vfx.items.find(x=>x.n.startsWith(t+': '+(pr?(mo?(n==1?'AREA SIZE':'BLOCK SIZE'):'-'):'CONTROL '+n)));if(!o){note=`${t} has no setting on this knob.`;return}note=`${o.n}: ${add('vfx',o.n,o.t=='opt'?d:/POSITION|SIZE/.test(o.n)?d*20:d*(o.max>100?8:1))}.`;return}
 if(S.ef=='PinP'){const [x,l]=n==1?(pr?['WINDOW: SIZE','Size of the inset']:['WINDOW: POSITION H','Inset sideways']):pr?['VIEW: ZOOM','Zoom of the video in the inset']:['WINDOW: POSITION V','Inset up or down'];note=`${l}: ${add('pip',x,d*(x=='VIEW: ZOOM'?100:20))}.${pr?'':NOPIC}`;return}
 if(S.ef=='KEY'&&!pr){if(S.mk){note=`Marker ${n==1?'sideways':'up or down'}: ${add('key','MARKER POSITION '+'HV'[n-1],d*20)}.${NOPIC}`;return}note=n==1?`Key level: ${add('key','KEY LEVEL',d*8)}.`:`Key gain: ${add('key','KEY GAIN',d*8)}.`;return}
 note=S.ef=='KEY'?'The manual gives no job for turning this knob while pressed with KEY.':`With ${S.ef} chosen and VFX off, the manual gives this knob no job.`}
/* VFX held + knob (pages 3, 23 and 53) */
const FXL=v=>{let q=/^AUDIO IN ([12]) (.*)$/.exec(v);if(q)return ['ain.'+'ab'[q[1]-1],{'ANALOG GAIN':'ANALOG GAIN','LEVEL':'INPUT LEVEL','VOICE PITCH':'PITCH','VOICE FORMANT':'FORMANT','VOICE MIX':'VOICE MIX'}[q[2]]||q[2]];q=/^(USB IN|HDMI IN [12]) (.*)$/.exec(v);if(q)return ['ain.'+(q[1]=='USB IN'?'u':q[1].slice(-1)),q[2]=='LEVEL'?'INPUT LEVEL':q[2]];return {'MASTER OUTPUT LEVEL':['aout.m','MASTER OUTPUT LEVEL'],'AUX OUT LEVEL':['aout.x','AUX LEVEL'],'USB OUT LEVEL':['aout.u','USB OUT LEVEL'],'USB OUT DELAY':['aout.u','USB OUT DELAY'],'REVERB LEVEL':['aout.m','LEVEL']}[v]};
function actl(n,d){const v=look('sys','AUDIO FX CTR '+n),[id,x]=FXL(v),o=it(id,x);note=`${v}: ${add(id,x,d*(o.step<1?10:o.max>100?5:1))}. There is no sound here.`}
const LK=[[/^(hold:)?b1/,'INPUT 1 SW'],[/^(hold:)?b2/,'INPUT 2 SW'],[/^fader/,'VIDEO FADER'],[/^fade:/,'OUTPUT FADE'],[/^vfx/,'VFX SW'],[/^type/,'EFFECT TYPE SW'],[/^a?ctl1/,'CONTROL 1 ENCODER'],[/^a?ctl2/,'CONTROL 2 ENCODER']];
const locked=a=>LK.some(([r,n])=>r.test(a)&&on_('sys.l',n)),LOCK='This control is locked. Unlock it in the menu: SYSTEM, PANEL LOCK.';
function act(a){note='';if(a=='power'){S.pw=1-S.pw;m=ask=ed=nm=null;clearTimeout(S.capT);S.t=S.busy=S.cap=0;mv=0;S.pa=Math.round(S.pa);anim=[];if(!S.pw){if(look('cap','SAVE TO INTERNAL STORAGE')=='DISABLE'&&S.still)S.still=0;note='The power is off.'}return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(locked(a)){note=LOCK;return post()}
 const k=/^(a?ctl)(\d)(p?):(-?1)$/.exec(a);
 if(k)(k[1]=='actl')?actl(+k[2],+k[4]):ctl(+k[2],!!k[3],+k[4]);
 else if(/^b[12]$/.test(a))btn(+a[1]);else if(/^hold:b[12]$/.test(a))hold(+a[6]);else if(a=='type')type();
 else if(a=='vfx'){put('vfx','VFX',S.vfx?'OFF':'ON');sync();note=S.vfx?`The effect ${S.vt} is on the final picture. Here only its name is shown.`:'The effect is off.'}
 else if(a.startsWith('fade:')){S.fd=+a.slice(5);fades();if(/CONTRAST|^AUDIO/.test(S.fx.k)&&S.fd)note=`This side of the knob now works ${S.fx.k=='AUDIO'?'the output volume':'the contrast of the final picture'}. That is not shown here.`;else if(/^STILL/.test(S.fx.k)&&S.fd>=.99&&!S.still)note='There is no still in the unit.'}
 else if(a=='menu')back();else if(a=='hold:push')reset();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);else if(a.startsWith('fader:'))fader(+a.slice(6));
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=nm=null;const show_=o=>{if(id=='sys.t')put('sys','TYPE',/^MEMORY/.test(o.n)?'PRESET MEMORY SCAN':'INPUT SCAN');if(!o.when)return;const w=it(id,o.when[0]);show_(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}},o=it(id,n);show_(o);note='';
 const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):0}));top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
function menu(){if(nm)return {title:'PRESET MEMORY NAME',page:'1/ 3',p:32,rows:[],name:nm};
 if(!m)return null;const {id}=top(),o=cur(),pl=plan(id),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o)),dl=ask&&!ask.x?{t:ask.t,y:ask.y}:null;if(si<0)return dl?{title:'',p:ask.p,rows:[],ask:dl}:null;const q=pl.segs[si],ev=ed?.i!=null?o.o[ed.i]:undefined;
 return {title:title(id),page:q.n,p:q.p,ask:dl,rows:q.r.map(x=>x.o?{t:x.t,v:x.nv?'':x.o==o&&ev!==undefined?sh(id,o,ev):sh(id,x.o),cur:x.o==o,ed:x.o==o&&!!ed}:{t:x.t,v:x.v})}}
function list(){const el=$('#list');if(!m||nm){el.hidden=true;return}const {id}=top(),pl=plan(id),r=rows(id),i=top().cur,from=r.length-pl.rest.length;if(!pl.rest.length){el.hidden=true;return}el.hidden=false;
 const h=`<b>${esc(title(id))}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160);else el.scrollTop=0}}
const cx=$('#c').getContext('2d'),px=$('#pv').getContext('2d'),mx=$('#mc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h='';if(nm)h=`<b>Name of memory ${nm.n}</b><p>${nm.ed?'Turn VALUE to change the letter, push to confirm.':nm.c==0?'CLOSE keeps the name and closes the page. Turn VALUE to go to a letter.':nm.c==1?'INIT puts the factory name back.':'Push VALUE to change this letter. MENU deletes it.'}</p><p class="o">Up to 8 characters. The manual does not print which characters there are; here you get letters, digits, a space and a hyphen.</p>${pg(32)}`;
 else if(ask)h=`<b>${esc(ask.t)}</b><p>${ask.y?'NO &nbsp; <b style="display:inline">[YES]</b>':'<b style="display:inline">[NO]</b> &nbsp; YES'}</p><p class="o">Turn VALUE to choose, push to confirm. MENU cancels.${ask.x?' The unit asks for a confirmation here too. The manual does not picture that screen.':''}</p>${pg(ask.p)}`;
 else{if(note)h=`<p>${esc(note)}</p>`;
 if(m){const o=cur();if(o){const ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${pg(o.p)}`}}
 else if(!note)h=`<b>Practice panel</b><p>Press MENU, or switch between the two inputs with buttons 1 and 2 or the fader. The coloured tiles stand in for your sources.</p>${pg([2,12])}`}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){S.mo=+!!m;const L=V02.lights(S),q=c=>Array.isArray(c)?c[bl]:c;document.querySelectorAll('[data-l]').forEach(b=>{const c=q(L[b.dataset.l]);if(b.tagName=='I')b.style.background=c;else{b.style.borderColor=c;b.style.color=c}});$('#f').value=S.f;$('#fd').value=S.fd;
 $('#pl').textContent='PREVIEW OUT: '+(S.pa2=='PROGRAM'?'set to the final picture':'the preview');V02.draw(cx,640,360,S,'pgm');V02.draw(px,640,360,S,'pvw');const p=S.pw?menu():null;$('#mw').hidden=!p;if(p)V02.menu(mx,p);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl,capT:0})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V02.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE and for buttons 1 and 2 (3 seconds, page 20); holding VALUE left or right turns faster */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|b[12])$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},a=='push'?800:3000);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;note=S.pw?LOCK:'The power is off.';return post()}note='';fader(+e.target.value);post()};
$('#fd').oninput=e=>{const v=+e.target.value;act('fade:'+(Math.abs(v)<.07?0:v))};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 58px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,val,menu,plan,look,rows,get m(){return m},get note(){return note},get ask(){return ask},get nm(){return nm}};
}
