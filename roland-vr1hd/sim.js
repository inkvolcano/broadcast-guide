/* VR-1HD practice panel: a working copy of the switching, the scenes and the whole menu. */
{
const S=VR1.start(),M=VR1MENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/VR-1HD_reference_v12_eng02_W.pdf#page=',SK=['A','B','C','D','E'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,sl=(id,n,v,step=.01)=>`<label><span>${n}</span><input type="range" data-s="${id}" min="0" max="1" step="${step}" value="${v}" aria-label="${n}"></label>`;
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>MAIN: the final picture</p><canvas id="c" width="640" height="360" role="img" aria-label="Picture on MAIN"></canvas></div><div class="mon"><p>MONITOR (MENU): the same, before the fade</p><canvas id="pv" width="640" height="360" role="img" aria-label="Picture on MONITOR"></canvas></div></div>
${G('INPUT',K('i1','1')+K('i2','2')+K('i3','3'))}
<div class="two">${G('SCENE',SK.map(k=>K('s'+k,k)).join(''))}${G('&nbsp;',K('sedit','SCENE EDIT')+K('auto','AUTO SW')+K('key','KEY')+K('onair','ON AIR'))}</div>
<div class="ctl" style="grid-template-columns:repeat(5,minmax(0,1fr))">${K('menu','MENU')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}${K('lset','LEVEL SETUP')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it is shown on the screen at MONITOR (MENU).</p><canvas id="mc" width="1024" height="528" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="two">${G('AUDIO EFFECTS',[1,2,3,4].map(i=>K('fx'+i,i)).join(''))}${G('Two buttons at once',B('hold','<span id="hm">MENU held</span>')+B('lock','MENU + SCENE EDIT, 3 s'))}
${sl('f0','MIC 1 fader',0)}${sl('f1','MIC 2 fader',0)}${sl('f2','LINE fader',0)}${sl('k0','USB STREAM knob',0)}${sl('k1','PHONES knob',0)}${sl('k2','MAIN knob',0)}</div>`;

/* ---------- menu ---------- */
const val={},drive={vr1:[],fmt:1};let m=null,ask=null,ed=null,lst=null,note='',hold=0,lk=0,busyT=null;
const MAIN={id:'main',n:'SETUP MENU',items:M.cats.map(c=>({n:PG[c].n,l:PG[c].n,what:PG[c].what,p:PG[c].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const key=(id,o)=>o.same?o.same.replace('/','|'):id+'|'+o.n;
const defOf=o=>o.def??null,raw=(id,o)=>val[key(id,o)]??defOf(o),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=(id,o)=>!o.when||o.when[1].includes(String(look(id,o.when[0])));
function plan(id){const P=page(id),f=VR1PIC(id),used=new Set;
 const segs=(f?f(n=>look(id,n))||[]:[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {t:''};const sub=x[0]=='>';if(sub)x=x.slice(1);const o=P.items.find(y=>y.n==x);if(!o)throw Error('layout '+x);used.add(o);return {t:(sub?' ':'')+o.l,o}})}));
 return {segs,rest:P.items.filter(o=>!used.has(o)&&met(id,o))}}
const rows=id=>{const q=plan(id);return [...q.segs.flatMap(s=>s.r.filter(r=>r.o).map(r=>r.o)),...q.rest]},cur=()=>rows(top().id)[top().cur];
const fps=()=>look('sys','FRAME RATE')=='50Hz'?50:59.94;
const NOENT=/^(main|vin|fx|ain|aout)$/;
const sh=(id,o,v=raw(id,o))=>{
 if(o.t=='enter'){if(/^scn\.[A-E]$/.test(o.to))return `(${look(o.to,'TYPE')})`;if(/\.q$/.test(o.to))return `(${look(o.to,'SW')})`;if(/\.d$/.test(o.to))return on_(o.to,'GATE')||on_(o.to,'COMP/LMT')?'(ON)':'(OFF)';return NOENT.test(id)||id=='scn'?'':'[ENTER]'}
 if(o.t=='exec')return '[EXEC]';if(o.t=='list')return id=='usb'?'[EXEC]':o.n=='AUDIO ASSIGN'?assign(id):'[ENTER]';
 if(o.t=='info'){if(/PHANTOM/.test(o.n))return S.ph?'ON':'OFF';return o.v||''}
 if(/^(LOAD|DELETE) STILL IMAGE$/.test(o.n))return (S.st[v-1]?'*':'')+v;if(v==null)return '';
 if(o.n=='USB FORMAT'&&fps()==50)return v.replace('29.97p','25p').replace('59.94p','50p');
 if(o.n=='DELAY')return `${v.toFixed(1)}ms(${(Math.floor(v*fps()/100+1e-9)/10).toFixed(1)}frame)`;return M.fmt(o,v)};
const assign=id=>val[id+'|AUDIO ASSIGN']??{'fx.2':'BriskAfternoon','fx.3':'Applause'}[id]??'';
function open_(id){if(!m)m=[];m.push({id,cur:0})}
/* l = the lines of the question. x = the manual does not picture this question */
const question=(l,f,p,x)=>ask={l:[...l,'SURE?'],y:0,f,p,x},done=(p,t)=>{ask={l:['    COMPLETED','[ENTER]'],done:1,p};if(t)note=t};
function push(){if(ask){const q=ask;ask=null;if(q.done)return;clearTimeout(busyT);if(q.y)q.f();else q.no?.();return}
 if(lst){const r=lst.rows[lst.cur];if(r)lst.pick(r.t);return}if(!m)return;const {id}=top(),o=cur();if(!o)return;
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=o.o[e.i],k=key(id,o),was=raw(id,o);if(/^(LOAD|DELETE) STILL IMAGE$/.test(o.n)){val[k]=v;return still(o.n[0]=='D',+v)}val[k]=v;
   if(o.n=='OUTPUT FORMAT'&&v!=was){question(['KEEP OUTPUT FORMAT'],()=>done(7),7);const back=ask.no=()=>{val[k]=was;note='The old output format is back.'};busyT=setTimeout(()=>{if(ask&&ask.no==back){ask=null;back();post()}},10000);note='Answer YES within ten seconds, or the old format comes back.'}
   after(id,o)}return}
 if(o.t=='enter')return open_(o.to);if(o.t=='exec')return exec(id,o);if(o.t=='list')return list_(id,o);
 if(o.t=='info'){note=/PHANTOM/.test(o.n)?'This line only shows the PHANTOM switch on the left side.':/STATUS/.test(o.n)?'On the unit this line reports the real signal. There is none here.':'';return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0])))}:{}}
function still(del,n){if(del){if(!S.st[n-1]){note=`There is no still in place ${n}.`;return}return question(['DELETE STILL IMAGE '+n],()=>{S.st[n-1]=0;done(17)},17,1)}
 if(!drive.fmt)return;lst={t:'Still images on the USB flash drive',x:1,p:17,cur:0,rows:[{t:'LOGO.bmp'}],what:'LOGO.bmp stands in for a picture that you put on the drive yourself.',pick:f=>question([`LOAD ${f} TO ${n}`],()=>{S.st[n-1]=1;lst=null;done(17,`Place ${n} now holds a still. Show it by choosing it as INPUT SOURCE or as KEY SOURCE CH.`)},17,1)}}
const PRE={'DEFAULT':'Flat settings without any effect.','WIND NR':'Less wind noise.','VIBRATION NR':'Less vibration and other low noise.','LIP NR':'Less lip noise when speaking or singing.','SPEECH':'Makes speech easier to understand.','VOCAL':'Brings out a singing voice.'};
function list_(id,o){if(o.n=='LOAD PRESET'){lst={t:'LOAD PRESET',p:21,cur:0,rows:Object.keys(PRE).map(t=>({t,w:PRE[t]})),pick:t=>question(['UNSAVED SETTINGS','  WILL BE LOST.'],()=>{for(const x of PG[id+'.q'].items)delete val[key(id+'.q',x)];delete val[id+'|HPF 75Hz'];lst=null;done(21,t=='DEFAULT'?'':'The manual does not print which values this preset holds, so the equalizer lines show the defaults here.')},21)};return}
 if(o.n=='AUDIO ASSIGN'){const set=t=>{val[id+'|AUDIO ASSIGN']=t;lst=null};lst={t:'AUDIO ASSIGN '+id.slice(-1),p:26,cur:0,rows:[{t:'BriskAfternoon',w:'Sample of background music in the unit.'},{t:'Applause',w:'Sample of a sound effect in the unit.'},{t:'USB MEMORY',v:'[ENTER]',w:'A WAV file on a USB flash drive.'}],pick:t=>{if(t!='USB MEMORY')return set(t);lst={t:'Music files on the USB flash drive',x:1,p:26,cur:0,rows:[{t:'MUSIC.wav'}],what:'MUSIC.wav stands in for a file that you put on the drive yourself.',pick:f=>question([f],()=>{set(f);done(26,'The file plays from the drive, so leave the drive in.')},26,1)}}};return}
 if(!drive.vr1.length){note='There is no settings file on the drive yet. Use SAVE SETTINGS AS first.';return}const load=o.n[0]=='L';
 lst={t:o.n,p:29,cur:0,rows:drive.vr1.map(f=>({t:f.n,w:load?'Loads this file. It replaces the present settings.':'Saves the present settings over this file.'})),pick:t=>{const f=drive.vr1.find(x=>x.n==t);question([o.n,'   '+t],()=>{lst=null;if(load){for(const k in val)delete val[k];Object.assign(val,JSON.parse(f.v));sync();fresh()}else f.v=snap();done(29)},29,1)}}}
const snap=()=>JSON.stringify(Object.fromEntries(Object.entries(val).filter(([k])=>!/TEST (PATTERN|TONE)/.test(k))));
function exec(id,o){if(o.n=='COPY'){const a=look('scn.c','SOURCE'),b=look('scn.c','DESTINATION');return question(['COPY '+a,'  TO '+b],()=>{const A='scn.'+a.at(-1),Z='scn.'+b.at(-1);if(A!=Z)for(const x of PG[A].items){const v=raw(A,x),y=it(Z,x.n);if(v==null)delete val[key(Z,y)];else val[key(Z,y)]=v}sync();fresh();done(14)},14,1)}
 if(o.n=='SAVE SETTINGS AS'){const n='SYS'+String(drive.vr1.length).padStart(4,'0')+'.VR1';return question(['SAVE SETTINGS AS','   '+n],()=>{drive.vr1.push({n,v:snap()});done(29)},29)}
 if(o.n=='FORMAT')return question(['FORMAT'],()=>{drive.vr1=[];done(30,'Everything on the drive is erased.')},30);
 if(o.n=='FACTORY RESET')return question(['FACTORY RESET'],()=>{reset_();done(31)},31);
 note='On the unit this connects to the computer again. There is no computer here.'}
function reset_(){for(const k in val)delete val[k];const {fd,kn,ph}=S;anim=[];Object.assign(S,VR1.start(),{fd,kn,ph});lk=0;next_=0;sync()}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
const step=(o,v,d)=>{v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){if(!ask.done)ask.y=d>0?1:0;return}if(lst){lst.cur=Math.max(0,Math.min(lst.rows.length-1,lst.cur+d));return}if(!m)return;const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync();fresh()}
function after(id,o){const v=raw(id,o);if(id=='sys.l'&&o.n=='ALL')for(const x of PG[id].items)val[key(id,x)]=v;if(id=='auto')next_=0;
 if(/^fx\./.test(id)&&o.n=='ASSIGN')put(id,'SW','OFF');sync();if(/^scn\./.test(id)||id=='vin')fresh();top().cur=Math.max(0,rows(id).indexOf(o))}
function back(){if(ask){const q=ask;ask=null;clearTimeout(busyT);q.no?.();return}if(lst){lst=null;return}if(!m){open_('main');return}if(ed){ed=null;return}m.pop();if(!m.length)m=null}
function long(){if(!m||ask||lst)return;const {id}=top(),o=cur();if(!o||o.t!='opt'&&o.t!='range')return;if(o.def==null){note='A long press puts the default back on the unit. The manual does not print the default of this line.';return}delete val[key(id,o)];if(ed?.i!=null)ed.i=o.o.indexOf(o.def);after(id,o);note='A long press puts the default back.'}

/* ---------- what the settings do to the picture ---------- */
const n3=v=>v==null?null:+String(v).slice(-1);
/* position: 100 % is taken as one whole screen away from the middle. That puts the two PbyP windows (-25 % and 25 %, size 50 %) exactly side by side. The manual does not print the unit */
function win(k,p,s){const g=n=>look(k,p+n)??0,a={'1:1':1,'4:3':4/3,'3:2':1.5,'16:9':16/9}[g('ASPECT')]||16/9,z=g('SIZE')/100,W=z*a/(16/9),H=z,cx=.5+g('POSITION H')/100,cy=.5+g('POSITION V')/100,w=W*(1-g('CROPPING H')/100),h=H*(1-g('CROPPING V')/100),V=p.replace('WINDOW ','')+'VIEW ',q=(g2(k,V+'ZOOM')??100)/100;
 return {r:[cx-w/2,cy-h/2,w,h],v:[cx-z*q/2+z*(g2(k,V+'POSITION H')??0)/100,cy-z*q/2+z*(g2(k,V+'POSITION V')??0)/100,z*q,z*q]}}
const g2=(k,n)=>look(k,n);
function scene(c){const k='scn.'+c,g=n=>look(k,n),L=[],T=g('TYPE'),F=[0,0,1,1];
 if(T=='PinP'){const b=n3(g('PinP: BACKGROUND CH')),w=n3(g('PinP: WINDOW CH'));if(b)L.push({s:b,r:F,v:F});if(w&&g('PinP: WINDOW SIZE'))L.push({s:w,...win(k,'PinP: WINDOW ')})}
 else if(T=='PbyP'){for(const x of g('PbyP: LAYER ORDER')=='A/B'?['B','A']:['A','B'])L.push({s:n3(g(`PbyP: ${x} CH`)),...win(k,`PbyP: ${x} `)})}
 else{const p=g('SPLIT: PATTERN'),a=n3(g('SPLIT: A CH(LEFT/UPPER)')),b=n3(g('SPLIT: B CH(RIGHT/LOWER)')),c0=g('SPLIT: CENTER');if(p&&c0!=null)[[a,0,c0/100,'A'],[b,c0/100,1-c0/100,'B']].forEach(([s,x,w,q])=>{if(!s||w<=0)return;const o=(g(`SPLIT: ${q}-CENTER`)||0)/100,V=p[0]=='V',r=V?[x,0,w,1]:[0,x,1,w];L.push({s,r,v:/STRETCH/.test(p)?r:V?[x+w/2-.5+o,0,1,1]:[0,x+w/2-.5+o,1,1]})})}
 return L}
const layersOf=q=>typeof q=='number'?[{s:q,r:[0,0,1,1],v:[0,0,1,1]}]:scene(q);
function sync(){S.src=[1,2,3].map(i=>look('vin.'+i,'INPUT SOURCE').replace(/^HDMI$/,'HDMI '+i));S.ad=[1,2,3].map(i=>{const g=n=>look('vin.'+i,n);return [g('ZOOM')/100,g('POSITION H')/1920,g('POSITION V')/1080]});S.key=+on_('key','SW');S.ks=look('key','KEY SOURCE CH');S.oc=look('air','OFF COLOR');S.au=+on_('auto','SW');
 S.fx=[1,2,3,4].map(i=>+(look('fx.'+i,'ASSIGN')!='NONE'&&on_('fx.'+i,'SW')));S.fc=[1,2,3,4].map(i=>look('fx.'+i,'LED COLOR'))}
const fresh=()=>{if(!S.B)S.A=layersOf(S.sel)};

/* ---------- switching ---------- */
var raf=0,anim=[],next_=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const keyTo=v=>{put('key','SW',v);S.key=+(v=='ON')};
function pick(q){if(S.sel===q&&!S.B)return;const ks=look(typeof q=='number'?'vin.'+q:'scn.'+q,'KEY SW'),k=/^(ON|OFF) \((BEFORE|AFTER)/.exec(ks),T=look('trn','TIME'),tm=look('trn','SCENE TRANSITION');let cut=T<=0;
 if(S.B){anim=anim.filter(a=>!a.tr);S.A=S.B;S.B=null;S.busy=0;cut=1;note='Pressing a button during a change makes the next change a cut.'}
 S.sel=q;if(k&&k[2]=='BEFORE')keyTo(k[1]);const end=()=>{S.A=layersOf(S.sel);S.B=null;S.t=0;S.busy=0;if(k&&k[2]=='AFTER')keyTo(k[1])};
 if(typeof q=='string'){const b=PG['scn.'+q].items.filter(o=>met('scn.'+q,o)&&o.when&&(o.t=='opt'||o.t=='range')&&raw('scn.'+q,o)==null);if(b.length)note=`This scene got another type. The manual does not print the start values for that, so ${b.length} lines are still blank. Fill them in under SCENE ${q}.`}
 if(tm=='MOTION'&&!cut)note='With MOTION the pictures move to their new place on the unit. The manual does not show how, so you see a mix here.';
 if(cut)return end();S.B=layersOf(q);S.t=0;S.busy=1;S.tm=typeof q=='string'&&tm=='BLACK FADE'?'BLACK FADE':'MIX';ease(T,p=>S.t=p,end);anim.at(-1).tr=1}
function air(){const to=S.oa>.5||S.air==0&&S.ob?0:1,f=S.oa,T=look('trn','TIME');anim=anim.filter(a=>!a.ar);S.air=to;S.ob=1;note=to?`The picture on MAIN fades to ${S.oc.toLowerCase()}. MONITOR (MENU) keeps showing it.`:'The picture on MAIN fades in again.';ease(T,p=>S.oa=f+(to-f)*p,()=>{S.ob=0;S.oa=to});if(T>0)anim.at(-1).ar=1}
function fxb(i){const id='fx.'+i,a=look(id,'ASSIGN');if(a=='NONE'){note='No job is assigned to this button.';return}const on=on_(id,'SW')?'OFF':'ON',mom=look(id,'SW MODE')=='MOMENTARY';put(id,'SW',on);sync();const w={'VOICE CHANGER':`Voice changer on ${look(id,'TARGET')}`,'PLAYBACK(BGM/SE)':`${assign(id)||'The music file'}`,REVERB:'Reverb',MUTE:'Mute on '+look(id,'MUTE: CH'),SOLO:'Solo of '+look(id,'SOLO: CH')}[a];note=`${w}: ${on=='ON'?'on':'off'}. There is no sound here.`;
 if(mom&&on=='ON'){note=`${w} is on only while you hold the button. Here it goes off by itself after 1.5 seconds.`;setTimeout(()=>{put(id,'SW','OFF');sync();post()},1500)}}
/* automatic switching: only AUTO SCAN can run here, the other two listen to sound */
setInterval(()=>{if(document.hidden||!S.pw||!S.au||S.B||look('auto','TYPE')!='AUTO SCAN')return;const all=[1,2,3,...SK],D=q=>{if(typeof q=='number'&&/^STILL/.test(S.src[q-1])&&!S.st[+S.src[q-1].at(-1)-1])return 0;const v=look('auto',(typeof q=='number'?'INPUT ':'SCENE ')+q+' DURATION');return v=='OFF'?0:parseInt(v)},t=performance.now(),gap=D(S.sel)||1;if(!next_){next_=t+gap*1000;return}if(t<next_)return;next_=0;
 const i=all.indexOf(S.sel),l=[...all.slice(i+1),...all.slice(0,i)].filter(D),q=look('auto','SCAN: SEQUENCE')=='RANDOM'?l[Math.random()*l.length|0]:l[0];if(q){pick(q);S.ai=1;setTimeout(()=>{S.ai=0;post()},500)}post()},200);
/* the page that opens when you hold MENU and use a control (page 53) */
const SHORT=a=>({key:'key',onair:'air',auto:'auto',f0:'ain.m1',f1:'ain.m2',f2:'ain.l',k0:'aout.u',k2:'aout.m'})[a]||(/^i[123]$/.test(a)?'vin.'+a[1]:/^s[A-E]$/.test(a)?'scn.'+a[1]:/^fx[1-4]$/.test(a)?'fx.'+a[2]:null);
const parent_=id=>id=='ls'?null:M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
const jump=id=>{ask=ed=lst=null;m=[{id,cur:0}]};
const LK=[[/^menu|^hold$/,'MENU'],[/^(turn|fast|push|long)/,'VALUE'],[/^i\d/,'INPUT SELECT'],[/^sedit/,'SCENE EDIT'],[/^s[A-E]/,'SCENE SELECT'],[/^auto/,'AUTO SW'],[/^onair/,'ON AIR'],[/^key/,'KEY'],[/^fx/,'AUDIO EFFECTS'],[/^f0/,'MIC 1 FADER'],[/^f1/,'MIC 2 FADER'],[/^f2/,'LINE IN FADER'],[/^k2/,'MAIN VOLUME'],[/^k0/,'USB STREAM VOLUME'],[/^k1/,'PHONES VOLUME'],[/^lset/,'LEVEL SETUP']];
const locked=a=>lk&&LK.some(([r,n])=>r.test(a)&&on_('sys.l',n)),LOCK='This control is locked. Hold MENU and SCENE EDIT for three seconds to unlock the panel.';
function lock(){lk=1-lk;let n=lk?4:2;const any=PG['sys.l'].items.some(o=>on_('sys.l',o.n));note=lk?'MENU and SCENE EDIT blink twice: the panel is locked.'+(any?'':' All lines under SYSTEM, PANEL LOCK are still OFF, so nothing is blocked yet.'):'MENU and SCENE EDIT blink once: the panel is unlocked.';const f=()=>{S.lb=n%2?0:1;S.lbf=S.lb;post();if(n-->0)setTimeout(f,300);else{S.lb=0;post()}};f()}
function act(a){note='';let q;if(a=='power'){S.pw=1-S.pw;m=ask=ed=lst=null;hold=0;anim=[];if(S.B){S.A=S.B;S.B=null}S.t=S.busy=S.ob=0;if(!S.pw){S.st=[0,0];put('sys','TEST PATTERN','OFF');put('sys','TEST TONE','OFF');for(const i of [1,2,3,4])if(/^PLAY/.test(look('fx.'+i,'ASSIGN')))put('fx.'+i,'SW','OFF');note='The power is off. Stills in the unit are deleted.'}else{S.oa=0;S.air=0;note='After switching on, ON AIR is always lit.'}sync();return post()}
 if(a=='phantom'){S.ph=1-S.ph;note=`Phantom power for MIC 1 and MIC 2 is ${S.ph?'on':'off'}.`;return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(a=='lock'){lock();return post()}
 if(locked(a.replace(/^(sl:)/,''))){note=LOCK;return post()}
 if(hold&&a!='hold'&&!/^(turn|fast|push|long)/.test(a)){const b=a.replace(/^sl:(\w\d).*/,'$1'),p=SHORT(b);hold=0;if(p){jump(p);return post()}note='The manual lists no shortcut for this control.';return post()}
 if(a=='hold'){hold=1-hold;note=hold?'MENU is held down. Now use a button, a fader or a knob to open its menu page.':''}
 else if(/^i\d$/.test(a))pick(+a[1]);else if(/^s[A-E]$/.test(a))pick(a[1]);
 else if(a=='sedit'){if(m&&/^scn/.test(m[0].id))back();else jump('scn')}
 else if(a=='lset'){if(m&&m[0].id=='ls'){m=ask=ed=lst=null}else jump('ls')}
 else if(a=='key'){keyTo(S.key?'OFF':'ON');note=S.key?`The key is on: ${S.ks} lies over the picture, as a cut. Here only its name is shown.`+(/^STILL/.test(S.ks)&&!S.st[+S.ks.at(-1)-1]?' That place holds no still yet.':''):'The key is off, as a cut.'}
 else if(a=='auto'){put('auto','SW',S.au?'OFF':'ON');next_=0;sync();const t=look('auto','TYPE');note=!S.au?'Automatic switching is off.':t=='AUTO SCAN'?'The unit switches by itself after the set time.':`Automatic switching is on, type ${t}. That type listens to sound, and there is no sound here. Choose AUTO SCAN in the menu to see it work.`}
 else if(a=='onair')air();else if((q=/^fx(\d)$/.exec(a)))fxb(+q[1]);
 else if(a=='menu')back();else if(a=='long')long();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if((q=/^sl:([fk])(\d)=(.*)$/.exec(a)))S[q[1]=='f'?'fd':'kn'][+q[2]]=Math.max(0,Math.min(1,+q[3]));
 post()}
/* open a line from the list beside the panel: "page/line" */
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=lst=null;const o=it(id,n);note='';if(!met(id,o)){val[id+'|'+o.when[0]]=o.when[1][0];if(/^fx/.test(id))put(id,'SW','OFF');sync();fresh()}
 const path=[id];let p;while(path[0]!='main'&&(p=parent_(path[0])))path.unshift(p);m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):0}));top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
function menu(){const A=ask&&!ask.x?{l:ask.l,y:ask.y,done:ask.done}:null;if(lst&&!lst.x)return {title:lst.t,p:lst.p,ask:A,rows:lst.rows.slice(Math.max(0,lst.cur-8),Math.max(9,lst.cur+1)).map(r=>({t:r.t,v:r.v,cur:r==lst.rows[lst.cur]}))};
 if(!m)return A?{title:'',rows:[],ask:A}:null;const {id}=top(),o=cur(),pl=plan(id),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o));if(si<0||lst)return A?{title:'',p:ask.p,rows:[],ask:A}:null;const q=pl.segs[si],ev=ed?.i!=null?o.o[ed.i]:undefined;
 return {title:q.t||page(id).n,page:q.n,up:si>0,p:q.p,ask:A,rows:q.r.map(x=>x.o?{t:x.t,v:x.o==o&&ev!==undefined?sh(id,o,ev):sh(id,x.o),cur:x.o==o,ed:x.o==o&&!!ed}:{t:x.t})}}
function list(){const el=$('#list');if(lst?.x){el.hidden=false;const h=`<b>${esc(lst.t)}</b><p>The manual does not picture this list. ${esc(lst.what)}</p>${lst.rows.map((r,i)=>`<button data-f="${i}" class="${i==lst.cur?'on':''}"><span>${esc(r.t)}</span></button>`).join('')}`;if(el.innerHTML!=h)el.innerHTML=h;return}
 if(!m||lst){el.hidden=true;return}const {id}=top(),pl=plan(id),r=rows(id),i=top().cur,from=r.length-pl.rest.length;if(!pl.rest.length){el.hidden=true;return}el.hidden=false;
 const h=`<b>${esc(page(id).n)}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(id=='ls'?o.n:o.l)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160);else el.scrollTop=0}}
const cx=$('#c').getContext('2d'),px=$('#pv').getContext('2d'),mx=$('#mc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h='';if(note)h=`<p>${esc(note)}</p>`;
 if(ask)h+=ask.done?`<b>Completed</b><p class="o">Push VALUE to close the message.</p>${pg(ask.p)}`:`<b>${esc(ask.l.slice(0,-1).map(s=>s.trim()).join(' '))}</b><p>${ask.y?'NO &nbsp; <b style="display:inline">[YES]</b>':'<b style="display:inline">[NO]</b> &nbsp; YES'}</p><p class="o">Turn VALUE to choose, push to confirm. MENU cancels.${ask.x?' The unit asks for a confirmation here too. The manual does not picture that message.':''}</p>${pg(ask.p)}`;
 else if(lst)h+=`<b>${esc(lst.rows[lst.cur]?.t||'')}</b><p>${esc(lst.rows[lst.cur]?.w||lst.what||'')}</p><p class="o">Turn VALUE to choose, push to confirm. MENU goes back.</p>${pg(lst.p)}`;
 else if(m){const o=cur();if(o){const ot=M.opts(o),bl=o.def==null&&(o.t=='opt'||o.t=='range')&&raw(top().id,o)==null;h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}${bl?' It is blank here for that reason.':''}</p>`:''}${pg(o.p)}`}}
 else if(!note)h=`<b>Practice panel</b><p>Switch between the inputs and scenes, or press MENU. The coloured tiles stand in for your sources.</p>${pg([3,10,12])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){S.mo=+!!m;const L=VR1.lights(S),q=c=>Array.isArray(c)?c[S.lb?0:bl]:c;document.querySelectorAll('[data-l]').forEach(b=>{const c=q(L[b.dataset.l]);b.style.borderColor=c;b.style.color=c});document.querySelectorAll('[data-s]').forEach(e=>{const s=e.dataset.s;e.value=S[s[0]=='f'?'fd':'kn'][+s[1]]});$('[data-a=hold]').style.background=hold?'#eef2f2':'';$('[data-a=hold]').style.color=hold?'#0c0d0e':'';
 VR1.draw(cx,640,360,S,'main');VR1.draw(px,640,360,S,'mon');const p=S.pw?menu():null;$('#mw').hidden=!p;if(p)VR1.menu(mx,p);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl:S.lb?0:bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(VR1.lights(S)).some(Array.isArray))post()},300);
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f&&lst){lst.cur=+f.dataset.f;push();return post()}const q=e.target.closest('[data-r]');if(q&&m){if(locked('push')){note=LOCK;return post()}const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE; holding VALUE left or right turns faster */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(a=='push')ht=setTimeout(()=>{held=1;act('long')},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('input',e=>{const s=e.target.dataset?.s;if(s)act('sl:'+s+'='+e.target.value)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 52px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,post,val,menu,plan,look,rows,layersOf,get m(){return m},get note(){return note},get ask(){return ask},get lst(){return lst},get lk(){return lk},drive};
}
