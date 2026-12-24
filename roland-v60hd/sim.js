/* V-60HD practice panel: a working copy of the switching and of the whole menu. */
{
const S=V60.start(),M=V60MENU,PG=M.pages,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const K=(a,t,c='',x)=>`<button class="k ${c}" data-a="${a}" data-l="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,KN=(a,n)=>`<div class="g"><h3>${n}</h3><div>${B(a+':-1','◀',n+' left')}${B(a+':1','▶',n+' right')}</div></div>`,G=(t,h)=>`<div class="g"><h3>${t}</h3><div>${h}</div></div>`;
$('#a').innerHTML=`<div class="mon"><p>Monitor on the MULTI-VIEW connector</p><canvas id="c" width="960" height="540" role="img" aria-label="Monitor on the MULTI-VIEW connector"></canvas></div>
<div class="top"><canvas id="lc" width="1024" height="512" role="img" aria-label="Built-in display"></canvas><div class="pad"><div>${K('menu','MENU')}${K('exit','EXIT')}</div><div style="--n:3">${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div></div></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="two">${G('Composition',K('pinp1','PinP 1')+K('pinp2','PinP 2')+K('split','SPLIT'))}${G('Transition',K('mix','MIX')+K('wipe1','WIPE 1')+K('wipe2','WIPE 2'))}</div>
<div class="kn">${KN('kh','H/PGM-CTR')}${KN('kv','V/PST-CTR')}${KN('kt','TIME')}${G('DSK preview',K('pvw','PVW'))}${KN('kl','DSK LEVEL')}${KN('kg','DSK GAIN')}</div>
<div class="g"><h3 id="ph"></h3><div class="xp" style="grid-auto-flow:row;grid-auto-columns:auto">${N(1,8).map(n=>K('x'+n,n,'t','AUX/MEMORY '+n)).join('')}<i></i>${K('mode','MODE','s t')}<b>PGM/A</b>${N(1,8).map(n=>K('a'+n,n,'','PGM/A '+n)).join('')}<i></i>${K('fade','OUTPUT FADE','s')}<b>PST/B</b>${N(1,8).map(n=>K('b'+n,n,'','PST/B '+n)).join('')}<i></i>${K('dsk','DSK','s')}</div></div>
<div class="fd">${K('cut','CUT')}${K('auto','AUTO')}<div class="g"><h3><span id="t0"></span>Video fader (left is up)<span id="t1"></span></h3><input type="range" id="fd" min="0" max="100" value="0" aria-label="Video fader"></div></div>
<div class="kn">${[1,2,3,4,5].map(n=>KN('k'+n,'AUDIO INPUT '+(n<5?n:'5/6'))).join('')}${KN('km','MASTER OUTPUT')}${KN('kp','PHONES')}${G('Auto Mixing',K('am','AUTO MIXING'))}</div>
<label>Hold a button while you turn a knob<select id="hb"><option value="">none held</option>${N(1,8).map(n=>`<option value="b${n}">PST/B button ${n} held</option>`).join('')}<option value="exit">EXIT held</option></select></label>
<div class="g"><div>${B('lock','EXIT + MENU, hold 3 seconds')}${B('hold:mode','MODE, hold')}${B('power','POWER')}</div></div>`;

/* ---------- menu ---------- */
const val={},saved={};let m=null,ask=null,ed=null,note='',held_='',lock=0,ip=0;       // m: [{id,cur}, ...] ; ip = 1: OUTPUT INFO on the display
const camN=()=>+(/\d/.exec(val['cam|CAMERA ID']||'1')[0]),camPg=()=>{const v=val[`cam|${camN()}|PROTOCOL`];return v=='Canon'?'cam.c':v&&v!='N/A'?'cam.j':'cam.n'},R=id=>id=='cam'?camPg():id;
const MAIN={id:'main',n:'MENU',list:5,pics:[['1/3'],['2/3']],items:M.cats.map((c,i)=>({n:M.MN[i],what:PG[R(c)].what,p:PG[R(c)].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[R(id)];
function key(id,o){const n=o.n;if(/^cam/.test(id))return /^(CAMERA ID|ALL CAMERAS RECALL)$/.test(n)?'cam|'+n:`cam|${camN()}|${n}`;if(id=='vin.6'&&n!='INPUT 6 ASSIGN')return `vin.6|${val['vin.6|INPUT 6 ASSIGN']||'HDMI'}|${n}`;return id+'|'+n}
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},raw=(id,o)=>val[key(id,o)]??(o.def??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=(id,o)=>!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0]))),rows=id=>page(id).items,cur=()=>rows(top().id)[top().cur],fps=()=>parseFloat(look('sys','FRAME RATE')),fm=()=>{const f=look('sys','SYSTEM FORMAT');return f.slice(0,-1)+'/'+(fps()==50?'50':'59.94')+f.slice(-1)};
const star=v=>/^STILL IMAGE \d/.test(v)&&S.still[v.slice(-1)-1]?'*'+v:v;
function sh(id,o,v=raw(id,o)){if(!met(id,o))return o.n=='IP ADDRESS'||o.n=='SUBNET MASK'?'---.---.---.---':'---';if(o.t=='enter')return 'ENTER';if(o.t=='exec')return o.v||'EXEC';if(o.t=='info'){if(o.n=='OUTPUT STATUS')return id[5]=='s'&&on_('sys','HDCP')?'HDCP MASKED':id=='vout.m'?'1080/'+(fps()==50?'50':'59.94')+'p':fm();if(o.n=='VERSION')return '3.00 b000';if(o.n=='CAMERA IP ADDRESS')return '192.168.  2.10'+camN();return o.v||''}
 if(v==null)return '';if(/DELAY$/.test(o.n))return `${v.toFixed(1)}ms(${(v*fps()/1000).toFixed(1).padStart(4)}frame)`;return star(M.fmt(o,v))}
const question=(t,f,p)=>{ask={t,y:0,f,p}},FXA=/^(HPF|GATE|COMP|EQ)/;
function push(){if(ask){const q=ask;if(!q.y){note='Turn VALUE to YES first, or press EXIT to cancel.';return}ask=null;note='Done. ';q.f();return}if(!m)return;const {id}=top(),o=cur();if(!met(id,o)){note=`This line is only used when ${o.when[0]} is ${o.when[1].join(' or ')}.`;return}
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=o.o[e.i];if(o.do)return pick(id,o,v);const old=raw(id,o);val[key(id,o)]=v;after(id,o,old)}return}
 if(o.t=='enter')return void m.push({id:o.to,cur:0});if(o.t=='exec')return exec(id,o);
 if(o.t=='info'){note=o.n=='INPUT STATUS'?'On the unit a page now shows the real signal. The manual does not show that page.':/PRESET$/.test(o.n)?'There is no USB flash drive here, so there are no files to choose.':/STATUS|VERSION|TIME/.test(o.n)||id=='lan.i'?'This line only shows something.':'On the unit you change this here. The manual does not show how, so it is not rebuilt.';return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0])))}:{}}
function pick(id,o,v){val[key(id,o)]=v;const n=+(/\d/.exec(v)||[0])[0];
 if(id=='mem'){if(o.n=='LOAD')return recall(n);if(o.n=='SAVE')return save(n);return question('Delete '+v,()=>{delete saved[n];if(S.now==n)S.now=0;note=v+' is empty.'},32)}
 if(o.n=='DELETE STILL IMAGE')return question('Delete '+v,()=>{S.still[n-1]=0;note=v+' is deleted.'},19);if(id=='usb'){note='There is no USB flash drive here, so there is nothing to load or save.';return}
 if(o.n=='MULTI-VIEW LABEL EDIT'){note='On the unit a page opens where you change this name. The manual does not show it.';return}
 if(/STORE/.test(o.n))return question('Store '+v,()=>note='On the unit the camera now saves this position. There is no camera here.',118);
 note=/RECALL/.test(o.n)?'On the unit the camera now goes to this position. There is no camera here.':'On the unit you now push and hold VALUE and the camera moves. There is no camera here.'}
function exec(id,o){if(o.n=='FACTORY RESET')return question('Factory reset',()=>{for(const k in val)delete val[k];for(const k in saved)delete saved[k];const f=S.f;Object.assign(S,V60.start(),{f});sync_=S.f<=.02;anim=[];m=null;lock=link=ph=0;sync();note='Everything is back to the factory settings.'},34);if(o.n=='FORMAT')return question('Format the USB flash drive',()=>note='There is no USB flash drive here, so nothing happens.',34);
 if(o.n=='CAPTURE EXECUTE')return question('Take a still',()=>{const s=look('cap','CAPTURE SOURCE');grab(s=='PROGRAM OUT'?V60.outCh(S):M.CH8.indexOf(s)+1,+look('cap','TARGET STORAGE NO').slice(-1))},18);
 note=o.n=='AUTO SAMPLING'?'On the unit the picture quality of the analog input is now adjusted by itself.':o.n=='PRESET SET'?'On the unit the camera now takes what it sees as white.':'On the unit a page with instructions opens. The manual does not show it.'}
function grab(n,k){S.still[k-1]=n>6?S.still[S.seven[n-7].slice(-1)-1]||0:n;note=`The picture is saved in STILL IMAGE ${k}.`}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* one step of a value; frequencies move in small steps; silent (-INF) lies below the lowest number */
const step=(o,v,d)=>{v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){ask.y=d>0?1:0;return}if(!m){if(S.sm==2){put('cam','CAMERA ID','CAMERA '+Math.max(1,Math.min(6,camN()+d)));return}ip=d>0?1:0;return}
 const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
function after(id,o,old){const v=raw(id,o);
 if(o.n=='EFFECT PRESET'){for(const x of page(id).items)if(FXA.test(x.n))delete val[key(id,x)];if(v!='DEFAULT')note='The manual does not print which effect settings this preset holds, so the lines above show the defaults.'}
 if(o.n=='PANEL OPERATION'&&v!=old){S.t=S.busy=0;anim=[];S.comp='';S.ca=0;note='The manual does not say what happens to the picture at this moment. Here the output starts again at the side of the fader light.'}
 if(id=='dsk'&&o.n=='PGM OUT')S.da=+(v=='ON');if(o.n=='AUX LINKED PGM'){link=+(v!='OFF');if(link)S.X=V60.outCh(S)}if(o.n=='AUTO SCAN')nx=0;sync()}
function back(){if(ask){ask=null;note='Cancelled.';return}if(!m)return;if(ed){ed=null;return}m.pop();if(!m.length)m=null}
function reset(){if(!m||ask)return;const {id}=top(),o=cur();if(!met(id,o)||o.t!='opt'&&o.t!='range'||o.do)return;if(o.def==null){note='Holding VALUE brings back the default. The manual does not print the default of this line.';return}const old=raw(id,o);delete val[key(id,o)];if(ed?.i!=null)ed.i=o.o.indexOf(o.def);after(id,o,old);note='Holding VALUE brings back the default.'}

/* ---------- what the settings do ---------- */
const NM=['ain.1','ain.2','ain.3','ain.4','ain.5'],VI=[...N(1,4).map(i=>'SDI IN '+i),'HDMI IN 5','HDMI IN 6'];
function sync(){S.md=look('sys','PANEL OPERATION');S.am=+on_('amix','AUTO MIXING');S.dsk=+on_('dsk','PGM OUT');S.dv=+on_('dsk','PVW OUT');S.hdcp=+on_('sys','HDCP');S.flip=N(1,6).map(n=>+on_('vin.'+n,'H FLIP'));S.an=look('vin.6','INPUT 6 ASSIGN');S.seven=[look('vin.7','INPUT 7 ASSIGN'),look('vin.7','INPUT 8 ASSIGN')];S.bg=look('vin.7','BACKGROUND COLOR');S.tr={w:S.eff=='wipe1'?look('tr','WIPE 1 TYPE'):S.eff=='wipe2'?look('tr','WIPE 2 TYPE'):''};
 const c=n=>look('comp.'+(S.comp=='P2'?2:1),n),q=n=>look('comp.s',n);S.p={z:c('SIZE'),h:c('POSITION H'),v:c('POSITION V'),c:c('BORDER COLOR'),w:c('BORDER WIDTH'),s:c('SHAPE'),a:c('ASPECT'),ch:c('CROPPING H'),cv:c('CROPPING V'),vh:c('VIEW POSITION H'),vv:c('VIEW POSITION V')};S.sp={k:q('PATTERN'),a:q('PGM-CENTER'),b:q('PST-CENTER'),c:q('CENTER POSITION')};
 S.ds=1+M.CH8.indexOf(look('dsk','DSK SOURCE CH'));S.dm=look('dsk','MIX LEVEL');S.lab=+on_('sys','MULTI-VIEW LABEL');S.tal=+on_('sys','MULTI-VIEW TALLY');S.lm=+on_('sys','AUDIO LEVEL METER');S.osd=look('sys','ON SCREEN MENU');S.lay=look('sys','MULTI-VIEW LAYOUT');S.af=N(1,6).filter(n=>on_('follow',VI[n-1]));const t=look('sys','TEST PATTERN');S.pat=t=='OFF'?'':t;S.bk=+on_('sys','LCD BACKLIGHT');
 /* pointer of the knobs: the 0 dB dot stands at about 2 o'clock on the panel */
 const a=v=>v<-80?-150:v<=0?-150+205*(v+80)/80:55+9.5*v;S.kn=Object.fromEntries(NM.map((q,i)=>['k'+(i+1),a(look(q,'INPUT LEVEL'))]));S.kn.km=a(look('aout.m','OUTPUT LEVEL'));S.kn.kt=-150+75*look('tr','TIME');S.kn.kl=-150+300*look('dsk','KEY LEVEL')/255;S.kn.kg=-150+300*look('dsk','KEY GAIN')/255;S.kn.kp=-150+300*ph;S.saved=Object.keys(saved).map(Number)}
/* ---------- switching ---------- */
var raf=0,anim=[],nx=0,link=0,ph=0,sync_=true;        // sync_ = the fader stands at the side of the output
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const time=()=>look('tr','TIME'),PINP=()=>S.comp=='P1'||S.comp=='P2',shown=()=>S.ca>=.5;
let c0=0;
/* AUX link, Reference Manual page 16 */
function aux(){const v=look('sys','AUX LINKED PGM');if(v=='AUTO LINK')link=1;if(v!='OFF'&&link)S.X=V60.outCh(S)}
function done(){S.t=S.busy=0;S.end=1-S.end;if(PINP())S.ca=c0?0:1;else if(S.md!='A/B')[S.A,S.B]=[S.B,S.A];sync_=Math.abs(S.f-S.end)<.02;aux()}
/* p = how far the change is (0 to 1) */
function prog(p){if(PINP()){S.ca=c0?1-p:p;S.t=0}else S.t=Math.min(.999,p)}
function can(){if(S.comp=='SP'){note='The manual does not say what [CUT], [AUTO] and the fader do while the split screen is on. Turn [SPLIT] off first.';return 0}if(S.busy)return 0;if(PINP()&&S.B>6)note='Inset from channel '+S.B+'.';return 1}
function go_(d,x){if(!can())return;c0=S.ca>=1?1:0;S.busy=+(d>0);ease(d,q=>prog(q),()=>done())}
let fa=0;function fader(v){v=Math.max(0,Math.min(1,v));S.f=v;if(S.busy)return;if(!sync_){if(Math.abs(v-S.end)<.03)sync_=true;else{note='The fader does nothing until it reaches the side of the output again: move it all the way '+(S.end?'down':'up')+' first.';return}}
 if(S.comp=='SP'){can();return}const p=Math.abs(v-S.end);if(p<.01){if(fa){prog(0);S.t=0;fa=0}return}if(!fa){c0=S.ca>=1?1:0;fa=1}if(p>.985){fa=0;done();sync_=true}else prog(p)}

function cross(r,n){if(S.busy)return;if(fa){note='Finish the movement of the fader first.';return}const on=(S.md=='A/B'&&S.end?'b':'a')==r;S[r.toUpperCase()]=n;if(on&&!S.comp)note='This row is on the output, so the picture changes at once.';if(on)aux()}
function comp(k){if(S.busy||fa){note='Wait until the change is finished.';return}if(S.comp==k){const f=S.ca;if(k=='SP'||!f){S.comp='';S.ca=0}else ease(time(),q=>S.ca=f*(1-q),()=>{S.comp='';sync()});return}
 if(S.md=='A/B'){note='The manual explains the inset and the split only for the PGM/PST mode, so they are not rebuilt in the A/B mode.';return}
 S.comp=k;sync();if(k=='SP'){S.ca=1;note='The split goes to the output at once, and the preview does not show it. The upper row is the left or upper picture, the lower row the right or lower one.';return}S.ca=0;note='Look at the preview. The upper row is the background, the lower row the inset. [CUT], [AUTO] or the fader puts it on the output.'}
function auxb(n){if(S.sm==2){note=`Preset ${n} of ${on_('cam.j','ALL CAMERAS RECALL')?'all cameras':'camera '+camN()} is recalled. There is no camera here.`;return}if(S.sm==1)return recall(n);const v=look('sys','AUX LINKED PGM');if(v=='MANUAL LINK'&&!link&&n==S.X){link=1;S.X=V60.outCh(S);note='The AUX bus follows the output again.'}else{link=0;S.X=n}}
/* automatic switching, Reference Manual pages 15 and 16 */
setInterval(()=>{if(document.hidden||!S.pw||S.busy||fa||S.comp||!on_('sys','AUTO SCAN'))return;const now=performance.now(),o=V60.outCh(S),t=Math.max(1,look('sys.t',M.CH8[o-1]));if(!nx){nx=now+t*1000;return}if(now<nx)return;nx=0;const l=N(1,7).map(i=>(o-1+i)%8+1).filter(n=>look('sys.t',M.CH8[n-1])>=0);if(!l.length)return;const n=look('sys','AUTO SCAN SEQUENCE')=='RANDOM'?l[Math.random()*l.length|0]:l[0];S[S.md=='A/B'&&S.end?'A':'B']=n;go_(look('sys','SCAN TRANSITION TIME'));post()},200);
/* memories, page 32: system, network and remote settings are not part of them. The factory state of the other lines is not said */
const NOT=/^(sys|lan|gpi|mem|usb)/;
function save(n){if(on_('mem','MEMORY PROTECT')){note='MEMORY PROTECT is on, so nothing can be saved.';return}saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>!NOT.test(k))),s:Object.fromEntries(['A','B','X','comp','ca','da','eff'].map(k=>[k,S[k]]))});S.now=n;S.all=1;setTimeout(()=>{S.all=0;post()},600);sync();note=`The present settings are saved in MEMORY ${n}.`}
function recall(n){if(!saved[n]){note=`MEMORY ${n} is empty here. Save something in it first: make [MODE] blue and hold a button for 2 seconds.`;return}if(S.busy||fa)return;const go=()=>{const q=JSON.parse(saved[n]);for(const k in val)if(!NOT.test(k))delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);S.now=n;sync()};note=`MEMORY ${n} is recalled.`;go()}
const amt=(id,n,d)=>{const o=it(id,n);val[key(id,o)]=step(o,raw(id,o),d);sync();return `${n}: ${M.fmt(o,raw(id,o))}`};
function knob(k,d){const h=held_;if(k=='kp'){ph=Math.max(0,Math.min(1,ph+d*.1));sync();note='Volume of the headphones. There is no sound here.';return}
 if(k=='kt'){note=h=='exit'?amt('sys','SCAN TRANSITION TIME',d):amt('tr','TIME',d);return}if(k=='kl'){note=amt('dsk','KEY LEVEL',d*5)+'. The tiles here do not show the effect.';return}if(k=='kg'){note=amt('dsk','KEY GAIN',d*5)+'. The tiles here do not show the effect.';return}
 if(k=='kh'||k=='kv'){const V=k=='kv';if(!S.comp){note='This knob works while [PinP 1], [PinP 2] or [SPLIT] is on.';return}const b=/^b\d/.test(h);if(S.comp=='SP'){if(!/CENTER/.test(S.sp.k)&&!b){note='This only works with the patterns V-CENTER and H-CENTER.';return}note=amt('comp.s',b?'CENTER POSITION':V?'PST-CENTER':'PGM-CENTER',d*10);return}const id='comp.'+S.comp[1];note=b?amt(id,V?'CROPPING V':'CROPPING H',d*4):amt(id,V?'POSITION V':'POSITION H',d*10);return}
 let id=k=='km'?'aout.m':NM[k[1]-1],x=k=='km'?'OUTPUT LEVEL':'INPUT LEVEL',t=k=='km'?'Main mix':k[1]==5?'AUDIO IN 5/6':'AUDIO IN '+k[1];
 if(/^b[1-6]/.test(h)&&k!='km'){const n=+h[1],kn=n>4?5:n;if(+k[1]!=kn){note=`With PST/B button ${n} held, turn the AUDIO INPUT LEVEL knob ${kn==5?'5/6':kn}.`;return}id=n<5?'ain.s'+n:'ain.h'+n;t=VI[n-1]}
 const o=it(id,x);val[key(id,o)]=step(o,raw(id,o),d*10);sync();note=`${t}: ${M.fmt(o,raw(id,o))}. There is no sound here.`}
const LK=[[/^(menu|exit)$/,'MENU SW + EXIT SW'],[/^(hold:)?(push|turn|fast)/,'VALUE ENCODER'],[/^(hold:)?a\d$/,'PGM/A 1-8 SW'],[/^(hold:)?b\d$/,'PST/B 1-8 SW'],[/^(hold:)?x\d$/,'AUX/MEMORY 1-8 SW'],[/^(hold:)?mode$/,'MODE SW'],[/^(cut|auto)$/,'CUT SW + AUTO SW'],[/^f:/,'VIDEO FADER'],[/^fade$/,'OUTPUT FADE SW'],[/^dsk$/,'DSK ON/OFF SW'],[/^(kh:|kv:|pinp|split)/,'COMPOSITION BLOCK'],[/^(mix|wipe|kt:)/,'TRANSITION BLOCK'],[/^(kl:|kg:|pvw)/,'DSK BLOCK'],[/^k\d:/,'AUDIO IN 1-6 VOLUME'],[/^am$/,'AUTO MIXING SW'],[/^km:/,'MASTER OUTPUT VOLUME']],locked=a=>lock&&!/^(lock|power|kp:)/.test(a)&&(on_('sys.l','ALL SW & VOLUME')||LK.some(([r,n])=>r.test(a)&&on_('sys.l',n)));
function act(a){note='';if(a=='power'){S.pw=1-S.pw;m=ask=ed=null;S.t=S.busy=S.fb=0;anim=[];fa=0;if(!S.pw)note='The power is off.';else{S.fo=0;delete val['sys|TEST PATTERN'];delete val['sys|TEST TONE'];sync()}return post()}
 if(a.startsWith('f:')&&(!S.pw||locked(a)))S.f=+a.slice(2),sync_=Math.abs(S.f-S.end)<.03;
 if(!S.pw){note='The power is off. Press POWER to turn it on.';return post()}
 if(locked(a)){note='OPERATION LOCKED. This control is locked. Hold EXIT and MENU for 3 seconds to unlock.';return post()}
 const k=/^(k[1-5mphvtlg]):(-?1)$/.exec(a),h=/^hold:([abx])(\d)$/.exec(a);
 if(a=='menu'){if(m||ask){m=ask=ed=null}else m=[{id:'main',cur:0}]}else if(a=='exit')back();else if(a=='push')push();else if(a=='hold:push')reset();else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(a=='mode')S.sm=S.sm==2?0:1-S.sm;else if(a=='hold:mode'){S.sm=2;m=ask=ed=null}else if(a=='am'){put('amix','AUTO MIXING',S.am?'OFF':'ON');sync()}else if(a=='cut')go_(0);else if(a=='auto')go_(time());else if(/^(mix|wipe[12])$/.test(a)){if(!S.busy&&!fa){S.eff=a;sync()}}
 else if(a=='pinp1')comp('P1');else if(a=='pinp2')comp('P2');else if(a=='split')comp('SP');else if(a=='pvw'){put('dsk','PVW OUT',S.dv?'OFF':'ON');sync()}else if(a=='dsk'){const v=!S.dsk,f=S.da;put('dsk','PGM OUT',v?'ON':'OFF');sync();ease(time(),q=>S.da=f+(+v-f)*q)}
 else if(a=='fade'){if(S.fb)return post();const to=S.fo>=1?0:1;S.fb=1;ease(time(),q=>S.fo=to?q:1-q,()=>{S.fb=0;S.fo=to})}
 else if(a.startsWith('f:'))fader(+a.slice(2));else if(k)knob(k[1],+k[2]);
 else if(h){if(h[1]=='x'){if(S.sm==1)save(+h[2]);else auxb(+h[2])}else if(+h[2]<7&&look('cap','CAPTURE SHORTCUT')=='ENABLE')grab(+h[2],h[1]=='a'?1:2);else cross(h[1],+h[2])}
 else if(/^[ab]\d$/.test(a))cross(a[0],+a[1]);else if(/^x\d$/.test(a))auxb(+a[1]);else if(a=='lock'){lock=1-lock;note=lock?'PANEL LOCKED. '+(PG['sys.l'].items.some(o=>on_('sys.l',o.n))?'What is ON under SYSTEM, PANEL LOCK is locked.':'Nothing is ON under SYSTEM, PANEL LOCK, so everything still works.'):'LOCK RELEASED.'}
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/');let id=s.slice(0,i);const n=s.slice(i+1);ask=ed=null;note='';if(id=='main'){m=[{id:'main',cur:Math.max(0,M.MN.indexOf(n))}];return}if(/^cam/.test(id)){val[`cam|${camN()}|PROTOCOL`]={'cam.n':'N/A','cam.j':'JVC','cam.c':'Canon'}[id];id='cam'}
 const show=o=>{if(!o.when)return;const w=it(id,o.when[0]);show(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}},o=it(id,n);show(o);const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));
 m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):rows(p).indexOf(o)}))}

/* ---------- drawing and messages ---------- */
function pic(){const {id,cur:c}=top(),P=page(id);if(P.list){const q=Math.floor(c/P.list);return P.pics[q]?[P.pics[q],q]:null}const n=P.items[c].n,x=P.pics.find(x=>x[2].includes(n));return x?[x,0]:null}
function screen(){if(!m){if(S.sm==2)return {rows:[[1,'    CAMERA PRESET    '],[33,on_('cam.j','ALL CAMERAS RECALL')?'     ALL CAMERAS     ':`    CAMERA ID : ${camN()}    `]],line:[]};const o=n=>look('vout.'+n,'OUTPUT ASSIGN');
  if(ip)return V60.info('     OUTPUT INFO  ◀| ',[['SDI OUT 1',o('s1')],['SDI OUT 2',o('s2')],['HDMI OUT 1',o('h1')],['HDMI OUT 2',o('h2')],['SYSTEM FORMAT',look('sys','SYSTEM FORMAT')]],[9,17,25,33,49]);
  return {panel:1,...V60.info('     PANEL INFO    |▶',[['PinP 1',look('comp.1','SIZE')],['PinP 2',look('comp.2','SIZE')],['SPLIT',look('comp.s','PATTERN')],['MIX',look('tr','MIX TYPE')],['WIPE 1',look('tr','WIPE 1 TYPE')],['WIPE 2',look('tr','WIPE 2 TYPE')],['DSK SRC',look('dsk','DSK SOURCE CH')]])}}
 const {id,cur:c}=top(),P=page(id),x=pic();if(!x)return {none:1};if(P.list)return V60.list(P.n,x[0][0],P.items.slice(x[1]*P.list,(x[1]+1)*P.list).map((o,i)=>({i:x[1]*P.list+i+1,n:o.n,s:+(x[1]*P.list+i==c)})));
 const [no,foot,names,a]=x[0],o=cur();return V60.page(P.n,no,names.map(n=>{const q=it(id,n);return {n:q.d||q.n,v:q==o&&ed?.i!=null?star(o.o[ed.i]):sh(id,q),s:+(q==o),e:+(q==o&&!!ed)}}),foot,a)}
function list(){const el=$('#list');if(!m||pic()){el.hidden=true;return}const {id}=top(),r=rows(id),i=top().cur;el.hidden=false;
 const h=`<b>${esc(page(id).n)}</b><p>The manual lists these lines but shows no picture of this display page, so this is a plain list, not the real layout.</p>${r.map((o,k)=>{const on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?star(o.o[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const cx=$('#c').getContext('2d'),lx=$('#lc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${p>100?M.label(p):"Owner's Manual "+M.label(p)}</a>`).join(' ');
function why(){let h='';if(ask)h=`<b>${esc(ask.t)}?</b><p>${ask.y?'<b style="display:inline">YES</b>':'Not chosen yet'}</p><p class="o">Turn VALUE right to YES and push, or press EXIT to cancel. The manual describes this question but does not show it.</p>${note?`<p>${esc(note)}</p>`:''}${pg(ask.p)}`;else{if(note)h=`<p>${esc(note)}</p>`;
 if(m){const {id}=top(),o=cur(),ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${!met(id,o)?`<p class="o">Only used when ${esc(o.when[0])} is ${esc(o.when[1].join(' or '))}.</p>`:''}${pg(o.p)}`}
 else if(!note)h='<b>Practice panel</b><p>Press MENU, or switch pictures: press a PST/B button, then CUT or AUTO. The coloured tiles stand in for your pictures.</p>'+pg([7,16])}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;const MD=['green: AUX bus','blue: memories','light blue: camera presets'];
function post(){S.mo=+!!m;S.lcd=S.pw?screen():null;const L=V60.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});for(const t of ['t0','t1'])$('#'+t).style.background=L[t];$('#ph').textContent=`MODE is ${MD[S.sm]}. Way of switching: ${S.md}`;const f=$('#fd');if(document.activeElement!=f||+f.value!=Math.round(S.f*100))f.value=Math.round(S.f*100);
 V60.draw(cx,960,540,S);V60.lcd(lx,0,0,1024,512,S.lcd,S.pw,S.bk);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V60.lights(S)).some(Array.isArray))post()},300);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|mode|[abx]\d)$/.test(a)&&!(a[0]=='x'&&S.sm!=1))ht=setTimeout(()=>{held=1;act('hold:'+a)},a[0]=='x'?2000:800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#hb').onchange=e=>held_=e.target.value;$('#fd').oninput=e=>act('f:'+e.target.value/100);
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
sync();post();document.fonts?.ready.then(post);window.__sim={S,act,go,val,look,screen,hold:n=>held_=n,get m(){return m},get note(){return note},get ask(){return ask},get lock(){return lock}};
}
