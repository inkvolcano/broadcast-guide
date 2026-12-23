/* XS-62S practice panel: a working copy of the switching and of the whole menu. */
{
const S=X62.start(),M=X62MENU,PG=M.pages,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const K=(a,t,c='',l=a,x)=>`<button class="k ${c}" data-a="${a}" data-l="${l}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,KN=(a,n)=>`<div class="g"><h3>${n}</h3><div>${B(a+':-1','◀',n+' left')}${B(a+':1','▶',n+' right')}</div></div>`;
$('#a').innerHTML=`<div class="mon"><p id="mt"></p><canvas id="c" width="960" height="540" role="img" aria-label="Monitor on HDMI OUT 3"></canvas></div>
<div class="top"><canvas id="lc" width="1024" height="512" role="img" aria-label="Built-in display"></canvas><div class="pad"><div>${K('menu','MENU')}${K('sw','SW MODE')}${K('exit','EXIT')}${K('frz','FREEZE')}</div><div style="--n:3">${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div></div></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="ph"></h3><div class="xp" style="grid-auto-flow:row;grid-auto-columns:auto">${N(1,8).map(n=>K('a'+n,n,'','a'+n,'Upper button '+n)).join('')}<i></i>${K('take','TAKE','s')}${N(1,6).map(n=>K('b'+n,n,'','b'+n,'Lower button '+n)).join('')}${K('b7','PinP','s')}${K('b8','DSK','s')}</div></div>
<div class="kn">${N(1,5).map(n=>KN('k'+n,'AUDIO MIXER '+(n<5?n:'5/6'))).join('')}${KN('km','MASTER')}${KN('kp','PHONES')}<div class="g"><h3>Auto Mixing</h3><div>${K('am','AUTO MIXING')}</div></div></div>
<label>Hold a lower button while you turn an AUDIO MIXER knob<select id="hb"><option value="0">none held</option>${N(1,6).map(n=>`<option value="${n}">button ${n} held</option>`).join('')}</select></label>
<div class="g"><div>${B('lock','EXIT + MENU, hold 3 seconds')}${B('power','POWER')}</div></div>`;

/* ---------- menu ---------- */
const val={},saved={};let m=null,ask=null,ed=null,note='',view=null,held_=0,lock=0;       // m: [{id,cur}, ...] ; view = a line that is only shown, not selectable
const lan=()=>val['cam|CONNECTION']=='LAN',camN=()=>+(/\d/.exec(val[lan()?'cam.n|CAMERA ID':'cam.r|CAMERA ID']||'CAMERA1')[0]);
const camPg=()=>!lan()?'cam.r':{Canon:'cam.c'}[val[`cam.n|${camN()}|PROTOCOL`]]||(val[`cam.n|${camN()}|PROTOCOL`]&&val[`cam.n|${camN()}|PROTOCOL`]!='N/A'?'cam.j':'cam.n'),R=id=>id=='cam'?camPg():id;
const MAIN={id:'main',n:'MENU',pic:1,items:M.cats.map((c,i)=>({n:M.MN[i],what:PG[R(c)].what,p:PG[R(c)].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[R(id)];
function key(id,o){const n=o.n;if(/^cam/.test(id)){const p=id=='cam.r'||id=='cam'&&!lan()?'cam.r':'cam.n';return n=='CONNECTION'?'cam|'+n:/^(CAMERA ID|ALL CAMERAS|RS-422 BAUDRATE|RESET)$/.test(n)?p+'|'+n:`${p}|${camN()}|${n}`}if(id=='vin.6'&&!/ASSIGN|EDID/.test(n))return `vin.6|${val['vin.6|INPUT6 ASSIGN']||'HDMI'}|${n}`;return id+'|'+n}
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},raw=(id,o)=>val[key(id,o)]??(o.def??o.pic??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=(id,o)=>!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0]))),rows=id=>page(id).items.filter(o=>!o.nc),cur=()=>rows(top().id)[top().cur],fps=()=>parseFloat(look('sys','FRAME RATE'));
const fm=()=>`${look('sys','SYSTEM FORMAT').slice(0,-1)}/${fps()==50?50:59}${look('sys','SYSTEM FORMAT').slice(-1)}`;
function sh(id,o,v=raw(id,o)){if(!met(id,o))return '---';if(o.t=='enter')return 'ENTER';if(o.t=='exec')return 'EXEC';if(o.t=='info'){if(o.n=='OUTPUT STATUS'){const sdi=/s\d$/.test(id);return sdi&&on_('sys','HDCP')?'HDCP MASKED':look('sys','SYSTEM FORMAT').slice(0,-1)+'/'+fps().toFixed(fps()==50?0:2)+look('sys','SYSTEM FORMAT').slice(-1)}if(o.n=='VERSION')return '3.00 d000';if(o.n=='CAMERA IP ADRS')return '192.168.  2.10'+camN();return o.v||''}
 if(v==null)return '';if(/^STILL IMAGE\d/.test(v))return (S.still[v.slice(-1)-1]?'*':'')+v;if(/DELAY$/.test(o.n))return `${v.toFixed(1)}ms(${(v*fps()/1000).toFixed(1).padStart(4)}f)`;const s=M.fmt(o,v);return s.length>16?s.replace(/ /g,''):s}
const question=(t,f,p)=>{ask={t,y:0,f,p}},FXA=/^(HPF|DELAY|GATE|COMP|EQ)/;
function push(){if(ask){const q=ask;if(!q.y){note='Turn VALUE to YES first, or press EXIT to cancel.';return}ask=null;note='Done. ';q.f();return}if(!m)return;const {id}=top(),o=cur();view=null;if(!o)return;if(!met(id,o)){note=`This line is only used when ${o.when[0]} is ${o.when[1].join(' or ')}.`;return}
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=o.o[e.i];if(o.do)return pick(id,o,v);const old=raw(id,o);val[key(id,o)]=v;after(id,o,old)}return}
 if(o.t=='enter')return void m.push({id:o.to,cur:0});if(o.t=='exec')return exec(id,o);
 if(o.t=='info'){note=/PRESET$/.test(o.n)&&id=='usb'?'There is no USB flash drive here, so there are no files to choose.':/\.s$/.test(id)?'On the unit this page reports the real signal. The text here is the example from the manual.':id=='cam'||id=='sys.m'||id=='lan'?'On the unit you change this here. The manual does not show how, so it is not rebuilt.':'This line only shows something.';return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0])))}:{}}
function pick(id,o,v){val[key(id,o)]=v;const n=+(/\d/.exec(v)||[0])[0];
 if(id=='mem'){if(o.n=='LOAD')return recall(n);if(o.n=='SAVE'){if(on_('mem','MEMORY PROTECT')){note='MEMORY PROTECT is on, so nothing can be saved.';return}return question('Save in '+v,()=>save(n),34)}return question('Delete '+v,()=>{delete saved[n];if(S.now==n)S.now=0;mems();note=v+' is empty.'},34)}
 if(o.n=='DELETE STILL')return question('Delete '+v,()=>{S.still[n-1]=0;note=v+' is deleted.'},21);if(id=='usb'){note='There is no USB flash drive here, so there is nothing to load or save.';return}
 note=/RECALL|STORE/.test(o.n)?'On the unit the camera now goes to or saves this position. There is no camera here.':'On the unit you now push and hold VALUE and the camera moves. There is no camera here.'}
function exec(id,o){if(o.n=='FACTORY RESET')return question('Factory reset',()=>{for(const k in val)delete val[k];for(const k in saved)delete saved[k];Object.assign(S,X62.start());m=null;lock=0;link=0;sync();note='Everything is back to the factory settings.'},37);if(o.n=='FORMAT')return question('Format the USB flash drive',()=>note='There is no USB flash drive here, so nothing happens.',36);
 if(o.n=='CAPTURE EXECUTE')return S.frz?void(note='A frozen picture cannot be captured. Turn FREEZE off first.'):question('Take a still',()=>{const s=look('cap','CAPTURE SOURCE');grab(s=='PROGRAM'?S.A:+s.slice(-1),+look('cap','TARGET STORAGE').slice(-1))},20);
 note=o.n=='AUTO SAMPLING'?'On the unit the picture quality of the analog input is now adjusted by itself.':o.n=='RESET'?'On the unit the cameras are now numbered again.':'On the unit the camera now takes what it sees as white.'}
function grab(n,k){S.still[k-1]=n>6?S.still[S.seven[n-7].slice(-1)-1]||0:n;note=`The picture is saved in STILL IMAGE${k}.`}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* one step of a value; frequencies move in small steps; silent (-INF) lies below the lowest number */
const step=(o,v,d)=>{v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){ask.y=d>0?1:0;return}view=null;if(!m){if(S.sm!=3){note='VALUE does something in the menu, and while SW MODE is pink.';return}const p=lan()?'cam.n':'cam.r',mx=lan()?6:7,n=Math.max(1,Math.min(mx,camN()+d));val['cam|CONNECTION']=lan()?'LAN':'RS-422';val[p+'|CAMERA ID']='CAMERA'+n;S.cam=0;return}
 const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
function after(id,o,old){const v=raw(id,o);
 if(o.n=='EFFECT PRESET'){for(const x of page(id).items)if(FXA.test(x.n))delete val[key(id,x)];if(v!='DEFAULT')note='The manual does not print which effect settings this preset holds, so the lines above show the defaults.'}
 if(id=='mode'&&v!=old){S.t=S.to=S.busy=0;anim=[];S.comp=S.ca=0;S.dsk=S.da=0;put('dsk','PGM OUT','OFF');if(v=='DISSOLVE')S.B=S.A;else if(old=='DISSOLVE')S.B=S.A%6+1;note=old=='DISSOLVE'?'The manual does not say which channel is on PVW/2 now. Here it is the next one.':''}
 if(id=='dsk'&&o.n=='PGM OUT'){S.dsk=S.da=+(v=='ON');if(S.md=='MATRIX'){S.dsk=S.da=0;put(id,o.n,'OFF');note='There is no DSK in the MATRIX mode.'}}if(id=='comp'&&o.n=='COMPOSITION TYPE')S.ca=0;if(o.n=='AUX LINKED PGM'){link=+(v!='OFF');if(link)S.X=S.A}if(o.n=='AUTO SCAN')nx=0;
 if(o.n=='MENU CONTEXT')note='On the unit the menu then jumps to the part you touch. The manual does not say to which line, so that is not rebuilt here.';sync()}
function back(){if(ask){ask=null;note='Cancelled.';return}if(!m)return;if(ed){ed=null;return}view=null;m.pop();if(!m.length)m=null}
function reset(){if(!m||ask)return;const {id}=top(),o=cur();if(!met(id,o)||o.t!='opt'&&o.t!='range'||o.do)return;if(o.def==null){note='Holding VALUE brings back the default. The manual does not print the default of this line.';return}const old=raw(id,o);delete val[key(id,o)];if(ed?.i!=null)ed.i=o.o.indexOf(o.def);after(id,o,old);note='Holding VALUE brings back the default.'}

/* ---------- what the settings do ---------- */
const mems=()=>{S.saved=Object.keys(saved).map(Number)},NM=['ain.1','ain.2','ain.3','ain.4','ain.5'],NAMES=[...N(1,4).map(i=>'SDI IN'+i),'HDMI IN5','HDMI IN6'];
function sync(){S.md=look('mode','MODE');S.am=+on_('amix','AUTO MIXING');S.dsk=+on_('dsk','PGM OUT');S.flip=N(1,6).map(n=>+on_('vin.'+n,'H FLIP'));S.an=look('vin.6','INPUT6 ASSIGN');S.seven=[look('vin.7','INPUT7 ASSIGN'),look('vin.7','INPUT8 ASSIGN')];S.bg=look('vin.7','BKG COLOR');S.tr={y:look('tr','TYPE'),w:look('tr','WIPE TYPE')};
 const c=n=>look('comp',n);S.ct=c('COMPOSITION TYPE');S.p={z:c('PinP SIZE'),h:c('PinP POS H'),v:c('PinP POS V'),c:c('PinP BDR COLOR'),w:c('PinP BDR WIDTH'),s:c('PinP SHAPE'),a:c('PinP ASPECT'),ch:c('PinP CROPPING H'),cv:c('PinP CROPPING V'),vh:c('PinP VIEW POS H'),vv:c('PinP VIEW POS V')};S.sp={k:c('SPLIT PATTERN'),a:c('SPLIT PGM-CTR'),b:c('SPLIT PST-CTR'),c:c('SPLIT CTR POS')};
 S.ds=1+it('dsk','DSK SOURCE CH').o.indexOf(look('dsk','DSK SOURCE CH'));S.dm=look('dsk','MIX LEVEL');S.lab=+on_('sys','MULTI-VIEW LABEL');S.tal=+on_('sys','MULTI-VIEW TALLY');S.lm=+on_('sys','LEVEL METER');S.osd=look('sys','ON SCREEN MENU');S.lay=look('sys','MV LAYOUT');S.h3=look('vout.h3','OUTPUT ASSIGN');S.mv=+(S.h3=='MULTI-VIEW');S.af=N(1,6).filter(n=>on_('follow',NAMES[n-1]));const t=look('sys','TEST PATTERN');S.pat=t=='OFF'?'':t;
 /* pointer of the knobs: 0 dB at the orange dot, 2 o'clock (page 25) */
 const a=v=>v<-80?-150:v<=0?-150+210*(v+80)/80:60+9*v;S.kn=Object.fromEntries(NM.map((q,i)=>['k'+(i+1),a(look(q,'PGM LEVEL'))]));S.kn.km=a(look('aout.m','OUTPUT LEVEL'));S.kn.kp=-150+300*ph;mems()}
/* ---------- switching ---------- */
var raf=0,anim=[],nx=0,link=0,ph=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const time=()=>look('tr','TYPE')=='CUT'?0:look('tr','TIME');
function move(bus,to,end,d=time()){if(S.busy)return;S.busy=1;S.tb=bus;S.to=to;ease(d,q=>S.t=Math.min(.999,q),()=>{S.t=S.to=S.busy=0;end();aux()})}
/* AUX link, Reference Manual page 19 */
function aux(){const v=look('sys','AUX LINKED PGM');if(v=='AUTO LINK')link=1;if(v!='OFF'&&link)S.X=S.A}
function take(){if(S.md!='PGM-PST'){note='TAKE only works in the PGM-PST mode.';return}if(S.busy)return;if(S.comp){if(S.ca<=0&&S.B>6){note='The inset and the split only take channel 1 to 6. Press one of the lower buttons 1 to 6 first.';return}const f=S.ca,to=f>=1?0:1;ease(time(),q=>S.ca=f+(to-f)*q);return}const a=S.A,b=S.B;if(a!=b)move('A',b,()=>{S.A=b;S.B=a})}
function upper(n){if(S.sm==3){if(n>4){note='While SW MODE is pink, only the upper buttons 1 to 4 have a job: the control outputs.';return}const alt=look('gpio',`GPO${n} TYPE`)=='ALT';S.gpo[n-1]=alt?1-S.gpo[n-1]:0;note=alt?`Control output ${n} is now ${S.gpo[n-1]?'on':'off'}.`:`Control output ${n} gives a pulse of 0.5 seconds.`;return}
 if(S.sm==2)return recall(n);if(S.sm==1){const v=look('sys','AUX LINKED PGM');if(v=='MANUAL LINK'&&!link&&n==S.X){link=1;S.X=S.A;note='The AUX/3 bus follows the PGM/1 bus again.'}else{link=0;S.X=n}return}
 if(S.busy)return;if(S.md=='MATRIX'){if(n!=S.A)move('A',n,()=>S.A=n);return}if(S.md=='DISSOLVE'){if(n!=S.A)move('A',n,()=>S.A=S.B=n);return}if(S.comp){S.A=n;aux()}else S.B=n}
function lower(n){if(S.sm==3){S.cam=n;note=`Preset ${n} of ${look('cam','CONNECTION')=='LAN'&&val['cam.n|ALL CAMERAS']=='ON'?'all cameras':'camera '+camN()} is recalled. There is no camera here.`;return}
 if(S.md=='MATRIX'){if(S.sm){note='In the MATRIX mode the lower row chooses a picture while SW MODE is orange.';return}if(!S.busy&&n!=S.B)move('B',n,()=>S.B=n);return}
 if(n==8){const v=!S.dsk,f=S.da;put('dsk','PGM OUT',v?'ON':'OFF');sync();ease(time(),q=>S.da=f+(+v-f)*q);return}
 if(n==7){if(S.md=='DISSOLVE'){note='The manual only explains [PinP] in the PGM-PST mode, so it does nothing here in the DISSOLVE mode.';return}S.comp=1-S.comp;if(!S.comp){const f=S.ca;if(f)ease(time(),q=>S.ca=f*(1-q))}else note=S.B>6?'Now press a lower button 1 to 6 for the '+(S.ct=='PinP'?'inset.':'second picture.'):S.ct=='PinP'?'The preview shows the inset. Upper row: background. Lower row: inset. TAKE puts it on the output.':'Upper row: left or upper picture. Lower row: right or lower picture. TAKE puts it on the output. The preview does not show the split.';return}
 if(S.sm){note='The manual gives the lower buttons 1 to 6 no job while SW MODE has this colour.';return}if(S.comp){S.B=n;return}note='The lower buttons 1 to 6 are for the inset, the split and the MATRIX mode. Press [PinP] first.'}
/* automatic switching, Owner's Manual page 19 */
const TN=['SDI IN 1','SDI IN 2','SDI IN 3','SDI IN 4','HDMI IN 5','HDMI/ANLG IN 6','STILL/BKG IN 7','STILL/BKG IN 8'],liveCh=n=>n<7||S.seven[n-7]=='BACKGROUND'||S.still[S.seven[n-7].slice(-1)-1];
setInterval(()=>{if(document.hidden||!S.pw||S.busy||S.md=='MATRIX'||!on_('sys','AUTO SCAN')){return}const now=performance.now(),t=look('sys.t',TN[S.A-1])||1;if(!nx){nx=now+t*1000;return}if(now<nx)return;nx=0;const l=N(1,7).map(i=>(S.A-1+i)%8+1).filter(n=>liveCh(n)&&look('sys.t',TN[n-1])>0);if(!l.length)return;const n=look('sys','AUTO SCAN SEQ')=='RANDOM'?l[Math.random()*l.length|0]:l[0];move('A',n,()=>{S.A=n;if(S.md=='DISSOLVE')S.B=n},look('sys','SCAN TRANS TIME'));post()},200);
/* memories, page 34: system, network and remote settings are not part of them */
const NOT=/^(sys|lan|gpio|cam|mem|usb|cap)/;
function save(n){saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>!NOT.test(k))),s:Object.fromEntries(['A','B','X','comp','ca','dsk','da'].map(k=>[k,S[k]]))});S.now=n;mems();note=`The present settings are saved in MEMORY${n}.`}
function recall(n){if(!saved[n]){note=`MEMORY${n} is empty here. Save something in it first: MENU, PRESET MEMORY, SAVE.`;return}const q=JSON.parse(saved[n]);for(const k in val)if(!NOT.test(k))delete val[k];Object.assign(val,q.v);Object.assign(S,q.s);S.now=n;sync();note=`MEMORY${n} is recalled.`}
function knob(k,d){if(k=='kp'){ph=Math.max(0,Math.min(1,ph+d*.1));sync();note='Volume of the headphones. There is no sound here.';return}let id=k=='km'?'aout.m':NM[k[1]-1],x=k=='km'?'OUTPUT LEVEL':'PGM LEVEL',t=k=='km'?'PGM/1 bus':k[1]==5?'AUDIO IN 5/6':'AUDIO IN '+k[1];
 if(held_&&k!='km'){const kn=held_>4?5:held_;if(S.sm){note='This shortcut only works while SW MODE is orange.';return}if(+k[1]!=kn){note=`With lower button ${held_} held, turn the AUDIO MIXER knob ${kn==5?'5/6':kn}.`;return}id=held_<5?'ain.s'+held_:'ain.h'+held_;t=NAMES[held_-1]}
 const o=it(id,x);val[key(id,o)]=step(o,raw(id,o),d*10);sync();note=`${t}: ${M.fmt(o,raw(id,o))}. There is no sound here.`}
const LK=[[/^(menu|exit)$/,'MENU+EXIT'],[/^(hold:)?(push|turn|fast)/,'VALUE'],[/^(hold:)?(a\d|b[1-6])$/,'CROSS POINT'],[/^sw$/,'SW MODE'],[/^frz$/,'FREEZE'],[/^b7$/,'PinP'],[/^b8$/,'DSK'],[/^take$/,'TAKE'],[/^am$/,'AUTO MIXING SW'],[/^k\d:/,'CH VOLUME'],[/^km:/,'MASTER VOLUME']],locked=a=>lock&&LK.some(([r,n])=>r.test(a)&&on_('sys.l',n)&&!(n=='CROSS POINT'&&S.sm>1));
let dk;function light(){S.bk=1;clearTimeout(dk);const v=look('sys','LCD BACKLIGHT');if(v=='OFF')S.bk=0;else if(v=='AUTO OFF')dk=setTimeout(()=>{S.bk=0;post()},10000)}
function act(a){note='';if(a=='power'){S.pw=1-S.pw;m=ask=ed=view=null;S.t=S.to=S.busy=0;anim=[];if(!S.pw)note='The power is off.';else{delete val['sys|TEST PATTERN'];delete val['sys|TEST TONE'];sync()}return post()}
 if(!S.pw){note='The power is off. Press POWER to turn it on.';return post()}
 if(locked(a)){note='OPERATION LOCKED. This control is locked. Hold EXIT and MENU for 3 seconds to unlock.';return post()}
 const k=/^(k[1-5mp]):(-?1)$/.exec(a),h=/^hold:([ab])([1-6])$/.exec(a);
 if(a=='menu'){view=null;if(m||ask){m=ask=ed=null}else m=[{id:'main',cur:0}]}else if(a=='exit')back();else if(a=='push')push();else if(a=='hold:push')reset();else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(a=='sw')S.sm=(S.sm+1)%4;else if(a=='frz')S.frz=1-S.frz;else if(a=='am'){put('amix','AUTO MIXING',S.am?'OFF':'ON');sync()}else if(a=='take')take();else if(k)knob(k[1],+k[2]);
 else if(h){if(S.sm||look('cap','CAPTURE SHORTCUT')!='ENABLE'){(h[1]=='a'?upper:lower)(+h[2])}else if(S.frz)note='A frozen picture cannot be captured. Turn FREEZE off first.';else grab(+h[2],h[1]=='a'?1:2)}
 else if(/^a\d$/.test(a))upper(+a[1]);else if(/^b\d$/.test(a))lower(+a[1]);else if(a=='lock'){lock=1-lock;note=lock?'PANEL LOCKED. '+(PG['sys.l'].items.some(o=>on_('sys.l',o.n))?'What is ON under SYSTEM, PANEL LOCK is locked.':'Nothing is ON under SYSTEM, PANEL LOCK, so everything still works.'):'LOCK RELEASED.'}
 light();post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/');let id=s.slice(0,i);const n=s.slice(i+1);ask=ed=null;note='';if(/^cam/.test(id)){val['cam|CONNECTION']=id=='cam.r'?'RS-422':'LAN';if(id!='cam.r')val[`cam.n|${camN()}|PROTOCOL`]={'cam.n':'N/A','cam.j':'JVC','cam.c':'Canon'}[id];id='cam'}
 const show=o=>{if(!o.when)return;const w=it(id,o.when[0]);show(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}},o=it(id,n);show(o);const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));
 m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):0}));const r=rows(id).indexOf(o);view=r<0?o:null;top().cur=r<0?page(id).items.indexOf(o)?rows(id).length-1:0:r}

/* ---------- drawing and messages ---------- */
function screen(){if(!m){if(S.sm==3)return {h:'GPO / CAMERA',st:1,rows:[{t:'GPO',v:''},{t:lan()?val['cam.n|ALL CAMERAS']=='ON'?'ALL CAMERAS':'LAN CAMERA '+camN():'RS-422 CAMERA '+camN(),v:''}]};if(S.sm==0&&S.md=='PGM-PST')return {h:'PGM-PST',st:1,rows:[{t:'PGM:',v:fm()},{t:'PST:',v:fm()}]};return {none:1}}
 const {id,cur:c}=top(),P=page(id),o=cur();if(!P.pic)return {none:1};if(/\.s$/.test(id))return {h:P.n,r:'I▶',rows:P.items.map(x=>({t:x.n,v:x.v}))};
 const all=P.items,nr=rows(id).length,h={h:P.n,r:String(c+1).padStart(2)+'/'+String(nr).padStart(2)};if(all.every(x=>x.t=='enter')){const w=Math.max(0,Math.min(all.length-4,top().w??0)),q=c<w?c:c>w+3?c-3:w;top().w=q;return {...h,list:1,rows:all.slice(q,q+4).map((x,i)=>({t:String(q+i+1).padStart(2)+':'+x.n,s:+(q+i==c)}))}}
 const j=all.indexOf(view||o);let w=top().w??0;if(j<w)w=j;if(j>w+1)w=j-1;if(all[w-1]?.nc&&j==w&&w==1)w=0;if(all.at(-1).nc&&j==all.length-2)w=j;top().w=w;
 return {...h,rows:all.slice(w,w+2).map(x=>({t:x.n,v:x==o&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,x),s:+(x==o),e:+(x==o&&!!ed)}))}}
function list(){const el=$('#list');if(!m||page(top().id).pic){el.hidden=true;return}const {id}=top(),r=rows(id),i=top().cur;el.hidden=false;
 const h=`<b>${esc(page(id).n)}</b><p>The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.</p>${r.map((o,k)=>{const on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const cx=$('#c').getContext('2d'),lx=$('#lc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${M.url(p)}" target="_blank" rel="noopener">${p>100?M.label(p):"Owner's Manual "+M.label(p)}</a>`).join(' ');
function why(){let h='';if(ask)h=`<b>${esc(ask.t)}?</b><p>${ask.y?'<b style="display:inline">[YES]</b>':'Not chosen yet'}</p><p class="o">Turn VALUE right to YES and push, or press EXIT to cancel. The manual describes this question but does not show it.</p>${note?`<p>${esc(note)}</p>`:''}${pg(ask.p)}`;else{if(note)h=`<p>${esc(note)}</p>`;
 if(m){const {id}=top(),o=view||cur(),ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${!met(id,o)?`<p class="o">Only used when ${esc(o.when[0])} is ${esc(o.when[1].join(' or '))}.</p>`:''}${pg(o.p)}`}
 else if(!note)h='<b>Practice panel</b><p>Press MENU, or switch pictures: press an upper button, then TAKE. The coloured tiles stand in for your pictures.</p>'+pg([7,17])}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;const MD=['orange: PGM/1 and PVW/2','green: AUX/3','blue: memories','pink: control outputs and cameras'];
function post(){S.mo=+!!m;S.lcd=S.pw?screen():null;const L=X62.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#ph').textContent=`Cross-point buttons. SW MODE is ${MD[S.sm]}. Mode: ${S.md}`;$('#mt').textContent='Monitor on HDMI OUT 3 ('+(S.mv?'multi-view':S.h3)+')';
 X62.draw(cx,960,540,S);X62.lcd(lx,0,0,1024,512,S.lcd,S.pw,S.bk);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(X62.lights(S)).some(Array.isArray))post()},300);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=view=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|[ab][1-6])$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#hb').onchange=e=>held_=+e.target.value;
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
sync();post();document.fonts?.ready.then(post);window.__sim={S,act,go,val,look,screen,hold:n=>held_=n,get m(){return m},get note(){return note},get ask(){return ask},get lock(){return lock}};
}
