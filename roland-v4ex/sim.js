/* V-4EX practice panel: a working copy of the switching, the touch monitor and the menus. */
{
const S=V4.start(),M=V4MENU,PG=M.pages,$=s=>document.querySelector(s),U1='https://static.roland.com/assets/media/zip/V-4EX_eng06_W.pdf#page=',U2='https://static.roland.com/assets/media/pdf/v4ex_manual_remote_e01.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N4=[1,2,3,4];
const B=(a,t,l,x)=>`<button class="b" data-a="${a}"${l?` data-l="${l}"`:''}${x?` aria-label="${x}"`:''}>${l?'<i></i>':''}${t}</button>`,G=(h,b,c)=>`<div class="g"><h3>${h}</h3><div${c?` class="${c}"`:''}>${b}</div></div>`;
const FXN=[['FEEDBACK','NEGATIVE','COLORIZE','MULTI'],['FLIP','CHROMA-KEY','LUMINANCE-KEY','P in P']];
const side=l=>{const b=l?'a':'b',U=l?'A':'B';return `<div class="bus">${G(U+' bus, INPUT SELECT',N4.map(i=>B(b+i,i,b+i,`${U} bus, input ${i}`)).join(''))}${G(U+' bus, EFFECTS',N4.map(i=>B('e'+b+i,`${i} ${FXN[l?0:1][i-1]}`,'e'+b+i)).join(''),'two2')}
<label>CONTROL ${U}<input type="range" data-r="c${b}" min="0" max="1" step=".01" aria-label="CONTROL dial of the ${U} bus"></label>${G('TRANSFORMER',B('tf'+U,U,0,'TRANSFORMER '+U))}</div>`};
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>Built-in monitor. You can touch it.</p><canvas id="c" width="640" height="480" tabindex="0" role="img" aria-label="Built-in touch monitor"></canvas><div class="row4">${[['TRANSITION'],['EFFECTS'],['TRANSFORMER'],['BPM']].map(([x])=>B('s_'+x,x,'s_'+x)).join('')}</div></div>
<div class="mon"><p>OUTPUT: the final picture</p><canvas id="pv" width="640" height="360" role="img" aria-label="Final picture"></canvas>${G('MONITOR',B('m_OUTPUT','OUTPUT','m_OUTPUT')+B('m_INPUT','INPUT','m_INPUT')+B('m_BOTH','INPUT + OUTPUT','m_BOTH'))}</div></div>
<div class="ctl">${G('INPUT',B('video','VIDEO')+B('audio','AUDIO'))}${G('MENU and VALUE',B('menu','MENU')+B('turn:-1','◀',0,'Turn VALUE left')+B('push','push',0,'Push VALUE')+B('turn:1','▶',0,'Turn VALUE right'))}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3>TRANSITION and video fader</h3><div>${B('t1','1 MIX','t1')}${B('t2','2 WIPE','t2')}${B('t3','3 EFX','t3')}${B('sync','BPM SYNC','sync')}</div></div>
<label><span class="ln"><span>A bus end</span><span>Video fader</span><span>B bus end</span></span><input type="range" data-r="f" min="0" max="1" step=".01" aria-label="Video fader, from the A bus end to the B bus end"></label>
<div class="buses">${side(1)}${side(0)}</div>
<div class="ctl"><label><span class="ln"><span class="lp"><i data-l="fade"></i>OUTPUT FADE</span><span>black, centre, white</span></span><input type="range" data-r="fd" min="-1" max="1" step=".02" aria-label="OUTPUT FADE, left black, right white"></label>${G('FREEZE',B('freeze','FREEZE','freeze'))}</div>
${G('MEMORY dial <span class="lp"><i data-l="hdcp"></i>HDCP light</span>',[1,2,3,4,5,6,7,8].map(i=>B('mem:'+i,i,0,'MEMORY '+i)).join(''),'row8')}`;

const val={};let m=null,ask=null,ed=null,note='',tab=0;           // m: [{id,cur}, ...]
const key=(id,o)=>id+'|'+o.n,it=(id,n)=>{const o=PG[id].items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const raw=(id,o)=>val[key(id,o)]??o.def??null,look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),cur=()=>PG[top().id].items[top().cur],PIC=id=>id=='set'||id=='midi';
/* ---------- memories, page 38: 1 is the factory state, 2 to 8 are saved when a setup screen or the menu closes ---------- */
const FAC=V4.start(),KEEP=['fa','fb','ta','tb','tn','bpm','dir','spd','of'],snap=()=>JSON.parse(JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,S[k]])))),fac=()=>JSON.parse(JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,FAC[k]])))),mems={};
const memv=n=>n==1?fac():mems[n]||fac(),prot={};let dirty=0;
function save(){if(!dirty)return;dirty=0;if(S.mem==1)note='The MEMORY dial is at 1. These settings work now, but they are not saved.';else if(prot[S.mem])note=`Memory ${S.mem} is protected, so the change is not saved.`;else{mems[S.mem]=snap();note=`Saved in memory ${S.mem}.`}}
function mem(n){S.mem=n;Object.assign(S,JSON.parse(JSON.stringify(memv(n))));dirty=0;put('mem','MEMORY PROTECT',prot[n]?'ON':'OFF');note=n==1?'Memory 1 is the factory state. You can change settings here, but not save them.':mems[n]?`Memory ${n} is recalled.`:`Memory ${n}. Nothing was saved here yet, so this panel shows the factory state. The manual does not say what a new unit holds in 2 to 8.`}

/* ---------- menu ---------- */
const names={key:'KEY',tr:'TRANSITION',p1:'PinP 1-4',p5:'PinP 5-8',ch4:'CH4 ADJUST',mem:'MEMORY',midi:'MIDI',set:'SETUP'};
const sh=(id,o,v=raw(id,o))=>o.t=='enter'||o.t=='exec'?'':o.t=='info'?o.v:M.fmt(o,v);
const CONF={'FADER CALIBRATE A':1,'FADER CALIBRATE B':1,'FACTORY RESET':2,HDCP:2};       // 1 = pictured on page 56, 2 = not pictured
function question(o,f){ask={n:o.n,f,x:CONF[o.n]==2,p:o.n=='HDCP'?24:o.n=='FACTORY RESET'?44:56}}
function openTab(t){if(t=='>')return tab=1;if(t=='<')return tab=0;ask=ed=null;tab=M.cats.indexOf(t)>3?1:0;m=[{id:t,cur:0}]}
function push(){if(ask){const q=ask;ask=null;return q.f()}
 if(S.setup=='VIDEO'||S.setup=='AUDIO'){if(sel==null)sel=ORD[S.setup][0];else selEd=1-selEd;return}
 if(S.setup)return;if(!m)return;const {id}=top();if(!id){return openTab(TL()[top().cur])}const o=cur();
 if(ed){const e=ed;ed=null;if(o.do)return doMem(o,o.o[e.i]);if(e.i!=null){const v=o.o[e.i];if(o.n=='HDCP'&&v!=raw(id,o))return question(o,()=>{put(id,'HDCP',v);sync();note=v=='ON'?'HDCP is on. The composite, RGB/COMPONENT and USB outputs have stopped. The light flashes, because no screen is connected here.':'HDCP is off.'});val[key(id,o)]=v;after(id,o)}return}
 if(o.t=='enter')return m.push({id:o.to,cur:0});if(o.t=='exec')return exec(id,o);if(o.t=='info'){note='Roland does not print the values of this line, so it cannot be changed here.';return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(o.do?o.def:raw(id,o)??o.o[0])))}:{}}
const TL=()=>tab?['<','ch4','mem','midi','set']:['key','tr','p1','p5','>'];
function doMem(o,v){if(S.mem==1){note='Memory 1 cannot be copied or exchanged. Turn the MEMORY dial to another number first.';return}if(o.n=='COPY MEMORY'){const l=v=='ALL'?[2,3,4,5,6,7,8]:[+v],ok=l.filter(n=>n!=S.mem&&!prot[n]);for(const n of ok)mems[n]=snap();note=ok.length?`Memory ${S.mem} is copied to ${ok.join(', ')}.`:'Nothing to copy to: this is the present memory, or it is protected.';return}
 const n=+v;if(n==S.mem||prot[n]||prot[S.mem]){note=n==S.mem?'That is the present memory itself.':'One of the two memories is protected.';return}const a=snap(),b=memv(n);mems[n]=a;mems[S.mem]=b;Object.assign(S,JSON.parse(JSON.stringify(b)));note=`Memories ${S.mem} and ${n} are exchanged.`}
function exec(id,o){if(o.n=='SAVE CURRENT PinP'){const i=+PG[id].n.slice(-1);pip[i]={ix:S.ix,iy:S.iy};note=`The inset as you see it is saved as PinP ${i}. The number lines below keep their values, because the manual does not say how they relate to the screen.`;return}
 if(/CALIB/.test(o.n)){const e=o.n.endsWith('A')?0:1;return question(o,()=>note=S.f==e?`The ${e?'B':'A'}-bus end of the fader is set again.`:`On the unit the fader must stand at the ${e?'B':'A'}-bus end when you do this.`)}
 question(o,()=>{for(const k in val)delete val[k];for(const k in mems)delete mems[k];for(const k in prot)delete prot[k];for(const k in pip)delete pip[k];const f=S.f;Object.assign(S,V4.start(),{f,o:f<.5?0:1});sel=null;m=null;selEd=0;match=1;sync();note='Everything is back to the factory state.'})}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
function turn(d,big){note='';if(ask)return;if(S.setup)return turnSel(d,big);if(!m)return;const {id}=top();if(!id){top().cur=Math.max(0,Math.min(4,top().cur+d));return}
 const n=PG[id].items.length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}
 val[key(id,o)]=clamp(o,(raw(id,o)??Math.max(o.min,0))+d*o.step*(big?10:1));sync()}
function after(id,o){if(id=='mem')prot[S.mem]=+(raw(id,o)=='ON');if(id=='mem'&&S.mem==1&&prot[1])note='Memory 1 can never be saved, so protecting it changes nothing.';sync()}
function menu(){if(S.setup)closeSetup();if(ask){ask=null;note='Cancelled.';return}if(!m){tab=0;m=[{id:'',cur:0}];return}if(ed){ed=null;return}if(m.length>1)return m.pop();if(m[0].id){const i=TL().indexOf(m[0].id);m=[{id:'',cur:Math.max(0,i)}];return}m=null}

/* ---------- setup screens under the monitor, and the INPUT screens ---------- */
let sel=null,selEd=0;const ORD={VIDEO:['1','2','3','4','PVW','OUT','USB'],AUDIO:['CH1','CH2','CH3','CH4','IN','MIX','USB','D1','D2','CF'],TRANSITION:[0,1,2],EFFECTS:['A1','A2','A3','A4','B1','B2','B3','B4'],TRANSFORMER:['ta','tb'],BPM:['of','bpm','dir','spd']};
function closeSetup(){S.setup='';sel=null;selEd=0;save()}
function setup(k){if(S.setup==k)return closeSetup();if(m){m=ask=ed=null}if(S.setup)closeSetup();S.setup=k}
const CON={4:['VIDEO','S-VIDEO','HDMI','RGB']},cons=n=>CON[n]||['HDMI','VIDEO'],CN={VIDEO:'VIDEO (composite)','S-VIDEO':'S-VIDEO',HDMI:'HDMI',RGB:'RGB/COMPONENT'};
function con(n,d,wrap){const l=cons(n),i=l.indexOf(S.con[n-1]);S.con[n-1]=l[wrap?(i+d+l.length)%l.length:Math.max(0,Math.min(l.length-1,i+d))];note=`Input ${n} now uses the ${CN[S.con[n-1]]} connector.`}
const list_=(l,v,d)=>l[Math.max(0,Math.min(l.length-1,l.indexOf(v)+d))],D2=n=>Math.round(n*10)/10;
function turnSel(d,big){const k=S.setup,l=ORD[k];if(sel==null){if(k=='VIDEO'||k=='AUDIO'){sel=l[0];return}note='Touch one of the fields on the monitor first, then turn VALUE.';return}
 if(k=='VIDEO'){if(!selEd){sel=list_(l,sel,d);return}if(+sel)return con(+sel,Math.sign(d));S.sw[sel]=S.sw[sel]=='PVW'?'MIX':'PVW';if(sel=='USB')put('set','USB STREAMING',S.sw.USB=='PVW'?'MONITOR':'OUTPUT');note=`${{PVW:'PVW OUT',OUT:'The composite output',USB:'The USB port'}[sel]} now sends ${S.sw[sel]=='PVW'?'the preview':'the final picture'}.`;return}
 if(k=='AUDIO'){if(!selEd){sel=list_(l,sel,d);return}if(sel=='CF'){S.cf=S.cf=='ON'?'OFF':'ON';return}if(sel[0]=='D'&&sel.length==2){S.au[sel]=D2(Math.max(0,Math.min(sel=='D1'?4:2,S.au[sel]+d*.1*(big?5:1))));return}S.au[sel]=D2(Math.max(-12,Math.min(12,S.au[sel]+d*.1*(big?5:1))));note='The manual does not print the lowest and highest level. For practice this panel stops at -12.0 and 12.0 dB.';return}
 dirty=1;if(k=='TRANSITION'){let n=S.tn[sel]+d*(big?10:1);S.tn[sel]=Math.max(1,Math.min(263,n));if(S.tn[sel]>259)note='The manual names your own transitions as USER 1 to 4, but prints no numbers for them in this list.'}
 else if(k=='EFFECTS'){const a=sel[0]=='A'?S.fa:S.fb,i=+sel[1]-1;a[i]=Math.max(1,Math.min(148,a[i]+d*(big?10:1)))}
 else if(k=='TRANSFORMER'){S[sel]=d>0?'Trans':'';if(!S[sel])note='A cut. The manual does not show which word the screen uses for it, so the field stays empty here.'}
 else if(sel=='of')S.of=list_(['Manual','Auto','No Ctrl'],S.of,Math.sign(d));else if(sel=='dir')S.dir=list_(['DIR','TRANS'],S.dir,Math.sign(d));else if(sel=='spd')S.spd=list_(['x1/4','x1/2','x1','x2'],S.spd,Math.sign(d));else{S.bpm=Math.max(20,Math.min(250,S.bpm+d*(big?10:1)));note='The manual does not print the lowest and highest BPM. For practice this panel stops at 20 and 250.'}}
let taps=[];function tap(){const t=performance.now();taps=taps.filter(x=>t-x<6000);if(taps.length&&t-taps.at(-1)>2500)taps=[];taps.push(t);if(taps.length>2){S.bpm=Math.max(20,Math.min(250,Math.round(60000*(taps.length-1)/(t-taps[0]))));dirty=1;note=`${S.bpm} BPM from your taps.`}else note='Keep tapping in the rhythm of the music.'}

/* ---------- what the menu does to the picture ---------- */
const pip={};
function sync(){const g=n=>look('set',n);S.hdcp=+(g('HDCP')=='ON');S.asp=g('LCD PREVIEW ASPECT');S.wl=g('OUTFADE WHITE LEVEL');S.bl=g('OUTFADE BLACK LEVEL');S.ov=g('BCKGND LEV - OVERLAY');S.br=g('LCD BRIGHTNESS');S.bar=+(g('COLOR BAR OUTPUT')=='ON');S.sw.USB=g('USB STREAMING')=='MONITOR'?'PVW':'MIX';
 S.us=N4.map(i=>[1,2,3,4,5,6,7,8].map(j=>+look('tr.'+i,'POSITION '+j).slice(0,3)))}

/* ---------- switching ---------- */
let match=1,raf=0,anim=null,next=0,before=null;
const curve=f=>{const c=look('set','FADER CURVE');return c=='CURVE-A'?f:c=='CURVE-B'?f*f*(3-2*f):Math.max(0,Math.min(1,(f-.35)/.3))};
function ease(to,d,end){if(anim)cancelAnimationFrame(raf);const from=S.o,t0=performance.now();if(d<=0){S.o=to;anim=null;end?.();return}anim=1;let lp=0;const st=t=>{const q=Math.min(1,Math.max(0,(t-t0)/d/1000));S.o=from+(to-from)*q;if(q>=1){anim=null;end?.()}if(t-lp>60||q>=1){lp=t;post()}if(q<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
function fader(v){const p=curve(S.f),n=curve(v);S.f=v;if(anim)return;if(!match){if(look('set','FADER MODE')=='QUICK'){match=1}else if((p-S.o)*(n-S.o)<=0)match=1;else{note='The fader does not match the output now. The picture waits until the fader has reached it (FADER MODE is NORMAL).';return}}S.o=n;if(S.sync)match=0}
const end=()=>S.o<=0?'A':S.o>=1?'B':'';
function tf(b,hold){const to=b=='A'?0:1;if(before!=null)return;if(S.o==to){note=`The ${b} bus is already on the output. Press the TRANSFORMER of the other bus.`;return}before=S.o;const d=S['t'+b.toLowerCase()]?.5:0;ease(to,d);if(!hold)setTimeout(()=>tfUp(),1500+d*1000);note='The other bus is on the output only while you hold the button.'+(hold?'':' Here it goes back by itself after 1.5 seconds.')+(d?' How long the transition takes is not in the manual; here it is half a second.':'')}
function tfUp(){if(before==null)return;const b=before;before=null;ease(b,S.ta||S.tb?.5:0);post()}
function input(b,n){if(b=='A')S.A=n;else S.B=n;if(S.cf=='ON'&&(b=='A')==(S.o<.5))note=`CH FOLLOW is on: only the sound of channel ${n} is heard now.`}
/* BPM SYNC, page 29 and 30, and AUTO CHANNEL SCAN, page 31 */
const gap=()=>60/S.bpm/{'x1/4':.25,'x1/2':.5,x1:1,x2:2}[S.spd];
let nb=0;setInterval(()=>{if(document.hidden||!S.pw)return;const t=performance.now();if(S.setup=='BPM'&&t>nb){S.bt=1;nb=t+60000/S.bpm;post();setTimeout(()=>{S.bt=0;post()},90)}
 if(S.sync&&!anim&&before==null&&t>=next){next=Math.max(t-50,next)+gap()*1000;match=0;ease(S.o<.5?1:0,S.dir=='DIR'?0:gap()/2);post()}
 else if(!S.sync&&on_('set','AUTO CHANNEL SCAN')&&!m&&!anim&&t>=next){if(!next){next=t+1000*look('set','AUTO SCAN TIME');return}const c=S.o<.5?S.A:S.B,n=c%4+1;if(S.o<.5)S.B=n;else S.A=n;match=0;const d=look('set','AUTO TRANSITION TIME');next=t+1000*(look('set','AUTO SCAN TIME')+d);ease(S.o<.5?1:0,d);post()}
 if(S.of=='Auto'&&S.fd){const per=6000-4500*Math.abs(S.fd);S.fa_=(1-Math.cos(2*Math.PI*t/per))/2;post()}else if(S.fa_!=null){delete S.fa_;post()}},40);
function effect(l,i){const e=l?S.ea:S.eb,f=(l?S.fa:S.fb)[i];if(!e[i]){const b=V4.blocked(S,l,i);if(b){note=`${M.FX[f]} cannot be used together with ${b}, so nothing happens. Turn that off or choose something else first.`;return}}e[i]=1-e[i];const k=l?'la':'lb';if(e[i])S[k]=i;else if(S[k]==i)S[k]=e.lastIndexOf(1);
 const C=V4.comp(S);if(e[i]&&C){note=C=='PinP'?'The inset is on the output. The fader sets how clearly you see it. Choose OUTPUT under MONITOR and slide the inset with your finger.':`${C} is on. The input of the B bus lies over the A bus. The fader sets how clearly you see it.`;if(S.o==0)note+=' The fader is at the A end, so nothing shows yet: move it to the B end.';if(C=='PinP')pinp()}}
const pnum=()=>{const n=[...S.fa.filter((_,i)=>S.ea[i]),...S.fb.filter((_,i)=>S.eb[i])].find(n=>n>=140);return n==148?1+Math.min(7,Math.floor(S.cb*8)):n?n-139:0};
function pinp(){const p=pip[pnum()];if(p)Object.assign(S,p)}
function ctl(b,v){const k='c'+b,o=pnum();S[k]=v;const e=b=='a'?S.ea:S.eb,f=b=='a'?S.fa:S.fb,i=b=='a'?S.la:S.lb;if(i<0||!e[i]||!/\*/.test(M.FX[f[i]])){note='No effect that listens to this dial is on for this bus.';return}const n=pnum();if(f[i]==148){if(n!=o){pinp()}note=`PinP ${n}. ${pip[n]?'This is the inset you saved.':'The manual does not print the factory position and size of the eight settings, so the inset stays the same until you save one.'}`;return}note=`CONTROL now works ${M.FX[f[i]].replace(' *','')}.${/FLIP|NEG/.test(M.FX[f[i]])?'':' Here only its name is shown on the picture.'}`}

/* ---------- touch monitor ---------- */
let drag=0;
function touch(x,y,mv){const t=V4.touch(S,x,y);if(mv){if(drag&&t?.[0]=='out'){S.ix=Math.max(.25,Math.min(.75,t[1]));S.iy=Math.max(.25,Math.min(.75,t[2]));return 1}return 0}
 note='';if(!t)return;const [k,v]=t;
 if(k=='tab'){ed=ask=null;return openTab(v)}if(k=='page'){if(ask)return;ed=null;const n=PG[top().id].items.length,p=Math.floor(top().cur/8)+v;if(p>=0&&p*8<n)top().cur=p*8;return}
 if(k=='row'){const c=Math.floor(top().cur/8)*8+v,same=c==top().cur;top().cur=c;if(same)push();else{ed=null;if(cur().t!='info'&&cur().t!='exec')push()}return}
 if(k=='vid'||k=='aud'){if(v){sel=v;selEd=1}return}
 if(k=='set'){if(v=='tap')return tap();sel=v;return}
 if(k=='in'){if(m||V4.comp(S)&&0)return;const e=S.f<=0?'A':S.f>=1?'B':'';if(!e){note='The monitor can only switch when the fader stands fully at one end.';return}input(e,v);note=`Input ${v} is now on the ${e} bus${end()==e?', so it is on the output':''}.`;return}
 if(k=='out'&&V4.comp(S)=='PinP'){drag=1;touch(x,y,1)}}

const LOW='The power is off. Press the POWER button on the back of the model to turn it on.';
let heldV='';
function act(a){note='';if(a=='power'){S.pw=1-S.pw;m=ask=ed=null;S.setup='';sel=null;if(S.pw){S.A=1;S.B=2;S.fz=0;S.sync=0;S.o=curve(S.f);match=1;note='At start-up input 1 is on the A bus and input 2 on the B bus.'}else note='The power is off.';return post()}
 if(!S.pw){note=LOW;return post()}
 let q;if(q=/^hold:(video|audio)\+([ab])(\d)$/.exec(a)){const n=+q[3];if(q[1]=='video'){if(q[2]=='a')con(n,1,1)}else{const k=q[2]=='a'?'CH'+n:n==1?'IN':n==4?'MIX':'';if(k){S.mu[k]=1-(S.mu[k]||0);note=`The sound of ${k=='MIX'?'the output':k=='IN'?'AUDIO IN':'channel '+n} is ${S.mu[k]?'off':'on'}. On the audio screen the level is left empty here while it is off; the manual does not show how a muted level looks.`}}return post()}
 if(q=/^([ab])([1-4])$/.exec(a))input(q[1].toUpperCase(),+q[2]);else if(q=/^e([ab])([1-4])$/.exec(a))effect(q[1]=='a',+q[2]-1);
 else if(q=/^t([123])$/.exec(a)){S.tr=+q[1];if(V4.comp(S)=='PinP')note='While PinP is on, all three buttons work as MIX.'}
 else if(a=='sync'){S.sync=1-S.sync;next=0;if(S.sync&&on_('set','AUTO CHANNEL SCAN'))note='AUTO CHANNEL SCAN waits while BPM SYNC works.';if(!S.sync){match=+(S.o==curve(S.f));if(!match)note='The fader does not match the output now. Move it to the other end.'}}
 else if(/^tf[AB]$/.test(a))tf(a[2]);else if(q=/^tf([AB])(down|up)$/.exec(a))q[2]=='up'?tfUp():tf(q[1],1);
 else if(q=/^m_(\w+)$/.exec(a)){S.mon=S.mon==q[1]?'':q[1];if(!S.mon)note='All MONITOR buttons are dark: the monitor hides the pictures and shows only menus.'}
 else if(q=/^s_(\w+)$/.exec(a))setup(q[1]);else if(a=='video'||a=='audio')setup(a.toUpperCase());
 else if(a=='freeze'){S.fz=1-S.fz;if(S.fz){const {fzs,ui,us,...r}=S;S.fzs=JSON.parse(JSON.stringify({...r,us}))}else delete S.fzs;note=S.fz?'The output stands still. Press FREEZE again to let it go on.':''}
 else if(q=/^fd:(.*)$/.exec(a)){S.fd=+q[1];if(S.of=='No Ctrl')note='OUT-FADE is set to No Ctrl, so the dial does nothing.';else if(S.of=='Auto'&&S.fd)note='Auto: the output keeps fading out and in. How far you turn sets the speed; the real speeds are not in the manual.'}
 else if(q=/^f:(.*)$/.exec(a))fader(+q[1]);else if(q=/^c([ab]):([+-]1)$/.exec(a))ctl(q[1],Math.max(0,Math.min(1,D2(S['c'+q[1]]+.13*q[2]))));else if(q=/^c([ab]):(.*)$/.exec(a))ctl(q[1],+q[2]);
 else if(q=/^mem:(-?\+?\d)$/.exec(a))mem(/[+-]/.test(q[1])?Math.max(1,Math.min(8,S.mem+ +q[1])):+q[1]);
 else if(a=='menu')menu();else if(a=='push')push();else if(q=/^(turn|fast):(-?\d+)$/.exec(a))turn(+q[2],q[1]=='fast');else if(q=/^touch:(\d+),(\d+)$/.exec(a)){touch(+q[1],+q[2]);drag=0}
 post()}
/* open a line from the list beside the panel: "page/line" */
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);if(S.setup)closeSetup();ask=ed=null;note='';if(id=='x'){setup(n);return}it(id,n);const root=id.split('.')[0];openTab(root);if(root!=id){top().cur=PG[root].items.findIndex(o=>o.to==id);m.push({id,cur:0})}top().cur=PG[id].items.findIndex(o=>o.n==n)}

/* ---------- drawing and messages ---------- */
function ui(){if(m){const {id}=top(),u={k:'menu',tab,sel:m[0].id||null};if(ask&&!ask.x)u.ask=ask.n;else if(id&&PIC(id)&&!(ask&&ask.x)){const p=Math.floor(top().cur/8)*8;u.rows=PG[id].items.slice(p,p+8).map((o,i)=>{const c=p+i==top().cur;return {n:o.n,v:c&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o),cur:c,ed:c&&!!ed,nobox:o.nobox||0}})}return u}return S.setup?{k:S.setup,sel,ed:selEd}:null}
function list(){const el=$('#list');if(!m||!m[0].id||PIC(top().id)){el.hidden=true;return}el.hidden=false;const {id}=top(),l=PG[id].items,c=top().cur;
 const h=`<b>${esc(m.length>1?PG[m[0].id].n+', '+PG[id].n:PG[id].n)}</b><p>The manual lists these lines but shows no picture of this page, so this is a plain list and not the real layout.</p>${l.map((o,k)=>`<button data-k="${k}" class="${k==c?'on':''}"><span>${esc(o.n)}</span><span class="${k==c&&ed?'ed':''}">${esc(o.t=='enter'?'open':o.t=='exec'?'run':o.do&&!(k==c&&ed)?'':k==c&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o)||'no value printed')}</span></button>`).join('')}`;
 if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const pg=p=>[].concat(p).map(p=>`<a href="${p>100?U2+(p-100):U1+p}" target="_blank" rel="noopener">${p>100?'Remote Control Guide, page '+(p-100):'Manual page '+p}</a>`).join(' ');
const HELP={TRANSITION:['Effects of the buttons MIX, WIPE and EFX','Touch one of the three pictures and turn VALUE.',[26,46]],EFFECTS:['Effects of the A and B effect buttons','Touch a name and turn VALUE. A star means that CONTROL works on it. A row of dashes means that it cannot be used together with what is on now.',[26,53,55]],TRANSFORMER:['How the TRANSFORMER buttons switch','Touch the field of A or B and turn VALUE. An empty field stands for a cut here; the manual does not show the word that the screen uses.',[26,29]],BPM:['Rhythm and output fade','Touch a field and turn VALUE, or tap TAP in the rhythm.',[26,29,30,31]],VIDEO:['Video connections','Touch a black field and turn VALUE to choose the connector. The small boxes turn yellow on the unit when it recognizes a device; there is none here. The boxes of the outputs work the same way here, though the manual only describes it for the inputs.',[17,18,22]],AUDIO:['Sound levels and delay','Touch a value and turn VALUE. D1 delays all sound, D2 only AUDIO IN. The delay is in frames.',[22,36,37]]};
function why(){let h='';if(ask)h=`<b>${esc(ask.n)}</b><p>Push VALUE to confirm, or press MENU to cancel.</p>${ask.x?'<p class="o">'+(ask.n=='HDCP'?'The manual mentions this confirmation, but does not picture it.':'The manual does not say whether the unit asks for a confirmation here. This panel does, for safety.')+'</p>':''}${pg(ask.p)}`;
 else{if(note)h=`<p>${esc(note)}</p>`;
 if(m&&m[0].id){const o=cur(),t=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${t?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(t)}</p>`:''}${pg(o.p)}`}
 else if(m)h+=`<b>Menu</b><p>Touch a field at the bottom of the monitor, or turn and push VALUE. Now at: ${esc(names[TL()[top().cur]]||'other page')}.</p>${pg(40)}`;
 else if(S.setup){const q=HELP[S.setup];h+=`<b>${q[0]}</b><p>${q[1]}</p>${pg(q[2])}`}
 else if(!note)h=`<b>Practice panel</b><p>Choose inputs on both buses and move the fader. Red is on the output, green comes next. The coloured tiles stand in for your sources. Which view the monitor starts in is not in the manual; here it is INPUT.</p>${pg([25,27])}`}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;const cx=$('#c').getContext('2d'),px=$('#pv').getContext('2d');
function post(){S.ui=ui();const L=V4.lights(S),q=c=>Array.isArray(c)?c[bl]:c;document.querySelectorAll('[data-l]').forEach(b=>{(b.tagName=='I'?b:b.querySelector('i')).style.background=q(L[b.dataset.l])});document.querySelectorAll('[data-r]').forEach(r=>{const v=S[r.dataset.r];if(document.activeElement!=r||r.dataset.r!='f')r.value=v});
 document.querySelectorAll('[data-a^="mem:"]').forEach(b=>b.classList.toggle('sel',b.dataset.a=='mem:'+S.mem));V4.lcd(cx,640,S);V4.pgm(px,0,0,640,360,S);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V4.lights(S)).some(Array.isArray))post()},400);
let ht,held=0;
document.addEventListener('click',e=>{const q=e.target.closest('[data-k]');if(q&&m){const k=+q.dataset.k,same=k==top().cur;if(!same)ed=null;top().cur=k;note='';if(same||!/exec/.test(cur().t))push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}const a=b.dataset.a;if(/^tf/.test(a)&&e.detail)return;act(a)});
/* holding: TRANSFORMER works while held; VALUE turns faster */
document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^tf[AB]$/.test(a)){heldV=a;act(a+'down')}if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(ht);if(heldV){const h=heldV;heldV='';act(h+'up')}if(drag){drag=0}});document.addEventListener('pointerleave',()=>clearTimeout(ht));
document.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const k=r.dataset.r,v=+r.value;if(!S.pw){r.value=S[k];note=LOW;return post()}act(k=='fd'?'fd:'+(Math.abs(v)<.07?0:v):`${k}:${v}`)});
const at=e=>{const b=$('#c').getBoundingClientRect(),w=5;return [(e.clientX-b.left-w)/(b.width-2*w)*320,(e.clientY-b.top-w)/(b.height-2*w)*240]};
$('#c').addEventListener('pointerdown',e=>{if(!S.pw){note=LOW;return post()}touch(...at(e));if(drag)$('#c').setPointerCapture(e.pointerId);post()});$('#c').addEventListener('pointermove',e=>{if(drag&&touch(...at(e),1))post()});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('700 28px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,val,look,mems,get m(){return m},get note(){return note},get ask(){return ask},get match(){return match}};
}
