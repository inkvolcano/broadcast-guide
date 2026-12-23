/* V-1HD+ practice panel: a working copy of the switching and of the whole menu. */
{
const S=V1P.start(),M=V1PMENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-1HD_plus_reference_eng02_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N4=[1,2,3,4],N8=[1,2,3,4,5,6,7,8],ab=n=>'ab'[n-1];
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const row=(q,f=n=>n)=>`<div class="row" style="grid-template-columns:repeat(4,minmax(0,1fr))">${N4.map(n=>K(q+n,f(n))).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,KN=(a,n)=>B(a+':-1',n+' ◀',n+' left')+B(a+':1','▶',n+' right');
$('#a').innerHTML=`<div class="mon"><p>External monitor on OUTPUT 2 (multi-view)</p><canvas id="c" width="960" height="540" role="img" aria-label="Multi-view monitor"></canvas></div>
<div class="ctl" style="grid-template-columns:repeat(4,minmax(0,1fr))">${K('menu','MENU')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it is shown on the monitor.</p><canvas id="mc" width="1024" height="640" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="ph"></h3><div class="row" style="grid-template-columns:repeat(5,minmax(0,1fr))">${K('mode','MODE')}${N4.map(n=>K('m'+n,n+'/'+(n+4))).join('')}</div></div>
<div class="g"><h3>A / PGM</h3>${row('a')}<h3>B / PST</h3>${row('b')}</div>
<div class="two">${G('Change the picture',K('cut','CUT')+K('auto','AUTO'))}<label>Video fader: up (A) to down (B)<input type="range" id="f" min="0" max="1" step=".01" value="0"></label>
${G('TRANSITION: <span id="tr"></span>',K('trans','TRANSITION'))}<label>OUTPUT FADE: left, centre, right<input type="range" id="fd" min="-1" max="1" step=".02" value="0"></label>
${G('Split and inset',K('split','SPLIT')+K('pip','PinP'))}${G('DSK (USER)',K('dpvw','DSK PVW')+K('dpgm','DSK ON'))}
${G('CONTROL 1',KN('ctl1','turn'))}${G('CONTROL 1, pressed (3)',KN('ctl1p','turn'))}${G('CONTROL 2',KN('ctl2','turn'))}${G('CONTROL 2, pressed (4)',KN('ctl2p','turn'))}
${G('Audio mixer',K('setup','SETUP')+K('lim','LIMITER'))}${G('GAIN 1, GAIN 2',KN('g1','1')+KN('g2','2'))}${G('AUDIO IN 1, 2',KN('k1','1')+KN('k2','2'))}${G('LINE IN, MAIN',KN('kl','line')+KN('km','main'))}</div>`;

/* ---------- menu ---------- */
const val={};let m=null,ask=null,ed=null,note='';          // m: [{id,cur}, ...]
const ALL8={'INPUT 1':'ain.1','INPUT 2':'ain.2','INPUT 3':'ain.3','INPUT 4':'ain.4','AUDIO IN 1':'ain.a','AUDIO IN 2':'ain.b','LINE IN':'ain.l','MIC/AUX IN':'ain.m'};
/* the MUTE/SOLO page holds the same switches as the pages of the inputs; with the stereo link on, AUDIO IN 2 follows AUDIO IN 1 */
const key=(id,o)=>{let n=o.n;const q=id=='ain.x'&&/^(.*) (MUTE|SOLO)$/.exec(n);if(q){id=ALL8[q[1]];n=q[2]=='MUTE'?'INPUT MUTE':'SOLO'}if(id=='ain.b'&&(n=='SETUP (LINK) SW'||val['ain.a|SETUP (LINK) SW']=='ON'))id='ain.a';return id+'|'+n};
const MAIN={id:'main',n:'MENU',items:M.cats.map(c=>({n:PG[c].n,what:PG[c].what,p:44,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const raw=(id,o)=>val[key(id,o)]??(o.def??o.pic??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON',linked=()=>on_('ain.a','SETUP (LINK) SW');
const top=()=>m.at(-1),met=(id,o)=>id=='ain'&&/^AUDIO IN/.test(o.n)?/LINKED/.test(o.n)==linked():!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])));
const saved={};
/* pages of the screen that the manual pictures, then the other lines */
function plan(id){const P=page(id),f=V1PPIC(id),used=new Set,g=n=>n=='LINK'?linked():look(id,n);
 const segs=(f?f(g):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {t:''};if(x[0]=='~')return {t:x.slice(1)};const nv=x[0]=='!';if(nv)x=x.slice(1);const i=x.indexOf('>'),t=i<0?x:x.slice(0,i),n=i<0?x:x.slice(i+1),o=P.items.find(y=>y.n==n);if(!o)throw Error('layout '+x);used.add(o);return met(id,o)?{t,o,nv}:{t,v:'---'}})}));
 return {segs,rest:P.items.filter(o=>!used.has(o)&&met(id,o))}}
const rows=id=>{const q=plan(id);return [...q.segs.flatMap(s=>s.r.filter(r=>r.o).map(r=>r.o)),...q.rest]},cur=()=>rows(top().id)[top().cur];
const fps=()=>parseFloat(look('sys','FRAME RATE'));
const sh=(id,o,v=raw(id,o))=>{if(o.t=='enter')return id=='sys'||/STATUS/.test(o.n)?'ENTER':'';if(o.t=='exec')return o.n=='SOLO CLEAR'?'ENTER':'EXEC';if(o.t=='info')return o.v;
 if(v==null)return '';if(id=='still'){const q=/^STILL (\d)/.exec(v);return (q&&S.still[q[1]-1]?'*':'')+v}if(o.n=='DELAY')return `${v.toFixed(1)}msec(${(Math.floor(v*fps()/100)/10).toFixed(1)}frame)`;if(/CENTER$|POSITION/.test(o.n)&&o.step==1&&o.u=='%')return v+'%';return M.fmt(o,v)};
const title=id=>id=='ain.a'&&linked()?'AUDIO IN 1/2 (LINKED)':page(id).n;
function open_(id){if(!m)m=[];m.push({id,cur:0})}
const question=(t,f,p,no)=>ask={t,y:0,f,p,no};
function push(){if(ask){const q=ask;ask=null;if(q.y){note='COMPLETE. ';q.f()}return}if(S.cap||!m)return;const {id}=top(),o=cur();if(!o)return;
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=o.o[e.i];if(o.do)return pick(id,o,v);if(o.n=='EFFECT PRESET')return question(['UNSAVED SETTING','      WILL BE LOST.'],()=>{for(const x of page(id).items.slice(page(id).items.indexOf(o)+1))if(!/PLUG-IN/.test(x.n))delete val[key(id,x)];val[key(id,o)]=v;if(v!='DEFAULT')note='COMPLETE. The manual does not print which effect settings this preset holds, so the lines below show the defaults.'},34,'CANCEL');val[key(id,o)]=v;after(id,o)}return}
 if(o.t=='enter')return open_(o.to);if(o.t=='exec')return exec(id,o);
 if(o.t=='info'){if(o.n=='CAPTURE IMAGE'){S.cap=1;return}note=/ALL SETTINGS/.test(o.n)?'There is no USB flash drive here, so there are no files to choose.':/\.s$/.test(id)||/STATUS/.test(o.n)?'On the unit this line reports the real signal. There is none here.':/CALIBRATE|LABEL/.test(o.n)?'On the unit this opens a page of its own. The manual does not show it, so it is not rebuilt here.':/CLIP|MAKEUP/.test(o.n)?'The manual does not say what you can choose here.':'';return}
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0])))}:{}}
function pick(id,o,v){val[key(id,o)]=v;const n=+/\d/.exec(v)[0],prot=on_('mem','MEMORY PROTECT');
 if(id=='still')return question('DELETE STILL IMAGE '+n,()=>{S.still[n-1]=0;if(S.so==n)S.so=0;sync()},21);
 if(o.n=='LOAD')return recall(n);if(o.n=='NAME EDIT'){note='On the unit you type a name here. The manual does not show that page, so it is not rebuilt.';return}
 if(prot){note='MEMORY PROTECT is on, so memories cannot be saved or initialized.';return}
 if(o.n=='SAVE')return save(n);question('INITIALIZE '+v,()=>{delete saved[n];if(S.now==n)S.now=0;mems()},39)}
function exec(id,o){if(o.n=='FACTORY RESET')return question('FACTORY RESET',()=>{for(const k in val)delete val[k];for(const k in saved)delete saved[k];Object.assign(S,V1P.start());m=null;rest=0;S.fp=0;sync();note='COMPLETE. Everything is back to the factory state.'},43);
 if(o.n=='FORMAT')return question('FORMAT USB MEMORY',()=>note='There is no USB flash drive here, so nothing happens.',39);
 if(o.n=='SAMPLING EXECUTE')return question('CHROMA SAMPLING',()=>{put(id,'SAMPLING MARKER','OFF');sync();note='COMPLETE. On the unit the hue and saturation lines are now set to the colour under the cross. There is no real picture here, so they stay as they are.'},31);
 for(const a in ALL8)put(ALL8[a],'SOLO','OFF');note='All solo switches are off.'}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* one step of a value; frequencies move in small musical steps, silent (-INF) lies below the lowest number */
const step=(o,v,d)=>{v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){ask.y=d>0?1:0;return}if(!m||S.cap)return;const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
function after(id,o){const v=raw(id,o);if(id=='sys.l'&&/^ALL/.test(o.n))for(const x of PG[id].items)val[key(id,x)]=v;if(id=='follow'&&/^ALL/.test(o.n))for(const i of N4)put(id,'INPUT '+i,v);
 if(/^ain\.[ab]$/.test(id)&&o.n=='SETUP (LINK) SW')link(v);if(id=='sys'&&o.n=='PANEL OPERATION'){S.side=v=='A/B'?rest:0;S.fp=rest}if(id=='sys'&&o.n=='HDCP'&&v=='ON')note='HDCP is on. The HDCP light blinks, because no HDCP screen is connected here.';if(id=='scan')next_=0;
 if(id=='pip'&&o.n=='PinP TARGET'){S.pip=S.pa=0;S.p1=null}if(id=='still'&&/^LOAD/.test(o.n))note='There is no USB flash drive here, so there are no pictures to choose. Use CAPTURE IMAGE.';if(id=='dsk'&&o.n=='DSK')return dskOn(v=='ON');
 sync();top().cur=Math.max(0,rows(id).indexOf(o))}
/* page 32: with the link on, AUDIO IN 1 also sets AUDIO IN 2; switching it turns phantom power off */
function link(v){for(const k in val)if(/^ain\.b\|/.test(k))delete val[k];val['ain.a|SETUP (LINK) SW']=v;if(v=='OFF')for(const k in val)if(/^ain\.a\|/.test(k)&&!/LINK/.test(k))val[k.replace('ain.a','ain.b')]=val[k];val['ain.a|PHANTOM +48V']=val['ain.b|PHANTOM +48V']='OFF';if(m)for(const x of m)if(x.id=='ain.b')x.id='ain.a';
 note=v=='ON'?'AUDIO IN 1 and 2 are now one stereo channel. GAIN 2 and AUDIO IN 2 do nothing.':'The stereo link is off.'}
function back(){if(ask){ask=null;return}if(S.cap){S.cap=0;note='The CAPTURE IMAGE page is closed.';return}if(!m){open_('main');return}if(ed){ed=null;return}m.pop();if(!m.length)m=null}
function reset(){if(!m||ask||S.cap)return;const {id}=top(),o=cur();if(!o||o.t!='opt'&&o.t!='range'||o.do)return;if(o.def==null){note='A long press puts the default back on the unit. The manual does not print the default of this line.';return}delete val[key(id,o)];if(ed?.i!=null)ed.i=o.o.indexOf(o.def);if(o.t=='opt')after(id,o);sync();note='A long press puts the default back.'}

const KB={k1:['ain.a','INPUT LEVEL','AUDIO IN 1'],k2:['ain.b','INPUT LEVEL','AUDIO IN 2'],kl:['ain.l','INPUT LEVEL','LINE IN'],km:['aout.m','OUTPUT LEVEL','MAIN'],kx:['ain.m','INPUT LEVEL','MIC/AUX IN'],kp:['aout.p','OUTPUT LEVEL','PHONES'],g1:['ain.a','ANALOG GAIN','AUDIO IN 1'],g2:['ain.b','ANALOG GAIN','AUDIO IN 2']};
/* ---------- what the menu settings do to the picture ---------- */
const mems=()=>{S.saved=Object.keys(saved).map(Number)};
function fades(){const v=S.fd?look('sys',S.fd<0?'FADE TURN LEFT':'FADE TURN RIGHT'):'',q=/^STILL (\d)/.exec(v);S.fx=q?{k:'STILL',a:Math.abs(S.fd)>=.99&&S.still[q[1]-1]?+q[1]:0}:{k:v,a:Math.abs(S.fd)}}
function sync(){S.src=N4.map(n=>{const v=look('vin.'+n,'INPUT ASSIGN');return v=='HDMI'?'HDMI '+n:v});S.flip=N4.map(n=>on_('vin.'+n,'FLIP H')+2*on_('vin.'+n,'FLIP V'));
 const w=n=>look('pip',n);Object.assign(S.w,{h:w('WINDOW: POSITION H'),v:w('WINDOW: POSITION V'),s:w('WINDOW: SIZE'),ch:w('WINDOW: CROPPING H'),cv:w('WINDOW: CROPPING V'),vh:w('VIEW: POSITION H'),vv:w('VIEW: POSITION V'),z:w('VIEW: ZOOM'),b:w('WINDOW: BORDER WIDTH'),c:w('WINDOW: BORDER COLOR'),key:+(w('PinP TYPE')!='PinP')});S.w.sh=S.w.key?'RECTANGLE':w('WINDOW: SHAPE');S.psrc=w('PinP SOURCE');S.pt=w('PinP TARGET');
 const p=n=>look('split',n);S.split=+(p('SPLIT')=='ON');S.sp={k:p('SPLIT TYPE'),a:p('A-CENTER'),b:p('B-CENTER'),c:p('CENTER POSITION'),w:p('BORDER WIDTH'),col:p('BORDER COLOR')};
 S.dsrc=look('dsk','DSK SOURCE');S.dm=look('dsk','MIX LEVEL');S.dv=+on_('dsk','DSK PVW');S.dp=+on_('dsk','DSK');if(!dA)S.da=S.dp;S.pat=look('mix','TRANSITION TYPE');S.wp={k:look('mix','WIPE TYPE'),r:+(look('mix','WIPE DIRECTION')=='REVERSE'),c:look('mix','WIPE BORDER COLOR'),w:look('mix','WIPE BORDER WIDTH')};
 S.ab=+(look('sys','PANEL OPERATION')=='A/B');S.lab=+(on_('sys','MULTI-VIEW LABEL')&&on_('sys.o','LABEL/LEVEL METER/MARK'));S.tf=+(on_('sys','TALLY FRAME')&&on_('sys.o','TALLY FRAME'));S.ind=+on_('sys','STILL/PinP INDICATOR');S.lay=look('sys','MULTI-VIEW LAYOUT');
 S.frz=N4.map(n=>+(on_('freeze','FREEZE')&&(look('freeze','TYPE')=='ALL'||look('freeze','INPUT '+n)=='ENABLE')));S.link=+linked();S.lim=+on_('aout.m','LIMITER');S.ph=['a','b'].map(k=>+on_('ain.'+k,'PHANTOM +48V'));S.hdcp=+on_('sys','HDCP');
 S.job=[look('sys','DSK PVW SW ASSIGN'),look('sys','DSK ON SW ASSIGN')];S.user=+(S.job[0]!='DSK PVW'||S.job[1]!='DSK SW');
 /* pointer of the knobs, in degrees from the top: -INF and +10 dB at the two dots, 0 dB at the orange mark (page 32) */
 const kv=(id,n)=>{const o=it(id,n),v=raw(id,o)??o.min;return !o.inf?-150+300*(v-o.min)/(o.max-o.min):v<-80?-150:v<=0?-150+226*(v+80)/80:76+74*v/10};S.kn=Object.fromEntries(Object.entries(KB).map(([k,q])=>[k,kv(q[0],q[1])]));fades();mems()}

/* ---------- switching ---------- */
var rest=0,raf=0,anim=[],next_=0,dA=0;S.fp=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
/* with PinP TARGET on PVW, a change also puts the inset on air or takes it off (page 27) */
const goal=()=>S.pt=='PVW'?(S.pip?(S.pa>=1?0:1):0):S.pa,begin=()=>{S.p0=S.pa;S.p1=goal()},mid=q=>{S.t=q;S.pa=S.p0+(S.p1-S.p0)*q};
const swap=()=>{S.t=0;S.fp=1-S.fp;S.pa=S.p1;S.p1=null;if(S.ab)S.side=1-S.side;else [S.A,S.B]=[S.B,S.A]};
const stop=()=>{if(S.split){note='The manual does not say what CUT, AUTO and the fader do during a split, so nothing changes here.';return 1}};
function take(cut,d){if(S.busy||S.t>0||stop())return;begin();if(cut)return swap();S.busy=1;ease(d??look('time','MIX/WIPE TIME'),q=>mid(Math.min(.999,Math.max(.001,q))),()=>{S.busy=0;swap()})}
/* CUT and AUTO in the A/B mode can have another job (page 17) */
function btn(a){if(!S.ab)return take(a=='cut');const v=look('sys',a=='cut'?'CUT SW ASSIGN':'AUTO SW ASSIGN');if(/▲/.test(v)&&!/▼/.test(v)&&!S.side||/▼/.test(v)&&!/▲/.test(v)&&S.side){note=`The menu gives ${a.toUpperCase()} the job ${v}, and that bus is already on the output.`;return}
 if(/TRANSFORM/.test(v)){if(S.busy||S.t>0||stop())return;take(1);note='TRANSFORM only lasts while you hold the button. Here the picture goes back by itself after 1.5 seconds.';setTimeout(()=>{take(1);post()},1500);return}take(/CUT/.test(v))}
function fader(v){S.f=v;if(S.busy)return;if(S.split){if(v==0||v==1)rest=S.fp=v;stop();return}if(rest!=S.fp){if(v==S.fp){rest=v;note='The fader matches the output again.'}else note='After CUT or AUTO the fader does nothing until its position matches the output. Move it to the other end first.';return}const p=Math.abs(v-rest);if(!S.t&&p)begin();if(p>=1){rest=v;swap();S.fp=v}else if(p)mid(p);else if(S.t){S.t=0;S.pa=S.p0;S.p1=null}}
function pin(){if(S.busy||S.t)return;if(S.pt=='PVW'){S.pip=1-S.pip;note=S.pip?'The inset is on the preview. Press CUT or AUTO, or move the fader, to put it on air.':'The inset is off the preview.';return}inPgm(S.pip=1-S.pip)}
function inPgm(to){const f=S.pa;ease(look('time','PinP TIME'),q=>S.pa=f+(to-f)*q)}
function dskOn(v){put('dsk','DSK',v?'ON':'OFF');const f=S.da;dA=1;sync();ease(look('time','DSK TIME'),x=>S.da=f+(+v-f)*x,()=>{dA=0;S.da=S.dp})}
/* automatic switching (pages 18 and 19). Inputs without a picture and empty memories are skipped */
const live=n=>/HDMI/.test(S.src[n-1])||S.still[S.src[n-1].slice(-1)-1];
function pickNext(c,n,dir,ok){const l=[];for(let i=1;i<n;i++)l.push(dir=='REVERSE'?(c-1-i+2*n)%n+1:(c-1+i)%n+1);const q=l.filter(ok);return dir=='RANDOM'?q[Math.random()*q.length|0]:q[0]}
function scan(dir,d){const c=V1P.final(S),n=pickNext(c,4,dir,i=>live(i)&&(d==null||look('scan',`INPUT ${i} TIME`)!='OFF'));if(!n)return;S[S.ab&&S.side?'A':'B']=n;take(d==null,d)}
function mscan(dir,timed){const n=pickNext(S.now||1,8,dir,i=>saved[i]&&(!timed||look('scan',`MEMORY ${i} TIME`)!='OFF'));if(n)recall(n);else note='There are not enough saved memories to go through.'}
const sec=v=>v=='OFF'?1:parseInt(v);
setInterval(()=>{if(document.hidden||!S.pw||!on_('scan','AUTO SWITCHING')||S.busy||S.t||S.split||S.cap)return;const ty=look('scan','TYPE'),now=performance.now(),gap=ty=='INPUT SCAN'?sec(look('scan',`INPUT ${V1P.final(S)} TIME`)):ty=='BPM SYNC'?Math.max(.6,60/look('scan','BPM')/({'x1/4':.25,'x1/2':.5,x1:1,x2:2}[look('scan','SPEED')])):S.now?sec(look('scan',`MEMORY ${S.now} TIME`)):1;
 if(!next_){next_=now+gap*1000;return}if(now<next_)return;next_=0;note='';if(ty=='INPUT SCAN')scan(look('scan','SCAN SEQUENCE'),look('scan','SCAN TRANSITION TIME'));else if(ty=='BPM SYNC')take(look('scan','MODE')=='CUT',Math.min(look('time','MIX/WIPE TIME'),gap*.7));else mscan(look('scan','SCAN SEQUENCE'),1);post()},100);
/* memories (pages 38, 55 and 56) */
const LP={'VIDEO INPUT':/^vin/,'VIDEO OUTPUT':/^vout/,'TRANSITION TIME':/^time/,'MIX/WIPE':/^mix/,'SPLIT':/^split/,'PinP':/^pip/,'DSK':/^dsk/,'AUDIO INPUT':/^ain/,'AUDIO OUTPUT':/^aout/,'AUDIO FOLLOW':/^follow/},ST={'PinP':['pip','pa'],'VIDEO CROSSPOINT':['A','B'],'STILL IMAGE OUTPUT':['so']};
const NOT=/^aout\.p\|OUTPUT|LINK|PHANTOM|PLUG-IN/,KNOB=/^ain\.[ablm]\|INPUT LEVEL|^ain\.[ab]\|ANALOG|^aout\.m\|OUTPUT LEVEL/;
function save(n){saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>!NOT.test(k)&&Object.values(LP).some(r=>r.test(k)))),s:S});S.now=n;S.fl=1;setTimeout(()=>{S.fl=0;post()},500);mems();note=`The present settings are in memory ${n}.`}
function recall(n){if(!saved[n]){note=`Memory ${n} is empty here. Save something in it first: hold the button, or use SAVE in the menu.`;return}const q=JSON.parse(saved[n]),skip=k=>NOT.test(k)||look('mem','PRIORITY')=='PANEL'&&KNOB.test(k),P=x=>look('mem','LOAD PARAMETER: '+x)!='OFF';for(const [p,r] of Object.entries(LP))if(P(p)){for(const k in val)if(r.test(k)&&!skip(k))delete val[k];for(const k in q.v)if(r.test(k)&&!skip(k))val[k]=q.v[k]}for(const [p,l] of Object.entries(ST))if(P(p))for(const x of l)S[x]=q.s[x];S.now=n;sync();note=`Memory ${n} is recalled.`}
function add(id,n,d){const o=it(id,n),b=raw(id,o)==null?' (the manual gives no start value, so this counts up from the lowest)':'';val[key(id,o)]=step(o,raw(id,o),d);sync();return M.fmt(o,raw(id,o))+b}
const cyc=(id,n,d)=>{const o=it(id,n),l=o.o,v=l[(l.indexOf(raw(id,o))+d+l.length)%l.length];put(id,n,v);sync();return v};
const NOPIC=' The manual does not say which way the picture moves, so the direction here is not confirmed.';
function ctl(n,pr,d){const sp=S.split,pi=S.pip||S.pa;if(!sp&&!pi){note='Press SPLIT or PinP first. This knob adjusts the one that is on.';return}
 if(sp&&(!pi||look('sys','CONTROL KNOB PRIORITY')=='SPLIT')){const V=S.sp.k=='SPLIT V';if(pr)note=n==1?`Line between the pictures: ${add('split','CENTER POSITION',d*20)}.${NOPIC}`:`Split: ${cyc('split','SPLIT TYPE',d)}.`;else note=`${n==1?(V?'Left':'Upper'):V?'Right':'Lower'} picture: ${add('split',n==1?'A-CENTER':'B-CENTER',d*20)}.${NOPIC}`;return}
 if(pr)note=n==1?`Size of the inset: ${add('pip','WINDOW: SIZE',d*20)}.`:`Zoom of the picture in the inset: ${add('pip','VIEW: ZOOM',d*10)}.`;else note=(n==1?`Inset sideways: ${add('pip','WINDOW: POSITION H',d*20)}.`:`Inset up or down: ${add('pip','WINDOW: POSITION V',d*20)}.`)+NOPIC}
/* TRANSITION held + CONTROL 1 to 4 (page 16) */
function tctl(k,d){if(S.pat=='MIX'){note=k==1?`Mix type: ${cyc('mix','MIX TYPE',d)}. The picture here always shows an ordinary fade.`:'With MIX chosen, only CONTROL 1 has a job while you hold TRANSITION.';return}note=k==1?`Wipe type: ${cyc('mix','WIPE TYPE',d)}.`:k==2?`Wipe direction: ${cyc('mix','WIPE DIRECTION',d)}.`:k==3?`Wipe border colour: ${cyc('mix','WIPE BORDER COLOR',d)}.`:`Wipe border width: ${add('mix','WIPE BORDER WIDTH',d)}.`}
/* jobs of DSK PVW and DSK ON (pages 41 and 59) */
let taps=[];const tg=(id,n)=>{const v=on_(id,n)?'OFF':'ON';put(id,n,v);sync();return v};
function job(i){const j=S.job[i],q=/(\d)/.exec(j),n=q&&+q[1];if(j=='N/A')note='This button has no job now.';else if(j=='DSK SW')dskOn(!S.dp);else if(j=='DSK PVW')tg('dsk','DSK PVW');else if(j=='FREEZE')note=`Freeze: ${tg('freeze','FREEZE')}.`;
 else if(j=='AUTO SWITCHING'){next_=0;note=`Automatic switching: ${tg('scan','AUTO SWITCHING')}.`}
 else if(j=='BPM TAP'){const t=performance.now();taps=taps.filter(x=>t-x<4000);taps.push(t);if(taps.length>1){const b=Math.max(20,Math.min(250,Math.round(60000*(taps.length-1)/(t-taps[0]))));put('scan','BPM',b);if(on_('scan','TAP RESET'))next_=0;note=`BPM: ${b}.`}else note='Press the button in the beat of the music.'}
 else if(/^INPUT \d ASSIGN/.test(j)){const o=it('vin.'+n,'INPUT ASSIGN'),l=o.o.filter((x,k)=>!k||S.still[k-1]);put('vin.'+n,o.n,l[(l.indexOf(raw('vin.'+n,o))+1)%l.length]);sync();note=`INPUT ${n} now shows ${look('vin.'+n,'INPUT ASSIGN')}.${l.length<2?' Empty still memories are skipped.':''}`}
 else if(/OUTPUT$/.test(j))stillOut(n);else if(j=='OUTPUT MUTE')note=`Mute of the output: ${tg('aout.m','OUTPUT MUTE')}.`;else if(/MUTE$/.test(j))note=`Mute of ${j.replace(' MUTE','').replace('AUXIN','AUX IN')}: ${tg(ALL8[j.replace(' MUTE','').replace('AUXIN','AUX IN')],'INPUT MUTE')}.`;
 else if(j=='REVERB SW')note=`Reverb: ${tg('aout.r','REVERB')}.`;else if(/^INPUT SCAN/.test(j))scan(/R$/.test(j)?'REVERSE':'NORMAL');else if(/^MEMORY SCAN/.test(j))mscan(/R$/.test(j)?'REVERSE':'NORMAL');else{S['rec'+i]=S['rec'+i]?0:1;note=S['rec'+i]?'The recorder gets the command to start. The light shows the state of this unit, not of the recorder.':'The recorder gets the command to stop.'}
 if(note&&!/^(DSK|REC|BPM|N\/A)/.test(j))note+=' The manual does not say whether or how the button lights with this job, so it stays grey here.'}
function stillOut(n){if(S.so==n){S.so=0;note='The normal output is back.'}else if(S.still[n-1]){S.so=n;note=`STILL ${n} is on the output and on the preview. Press the button again to go back.`}else note=`STILL ${n} is empty here. Take one first: MENU, STILL IMAGE, CAPTURE IMAGE.`}
function small(n,hold){if(S.md==0)return stillOut(n);if(S.md==1){put('pip','PinP SOURCE','HDMI '+n);return sync()}const k=S.md==3?n+4:n;if(!hold)return recall(k);if(on_('mem','MEMORY PROTECT')){note='MEMORY PROTECT is on, so nothing is saved.';return}save(k)}
const LK=[[/^a(\d)/,q=>`A/PGM ${q[1]} SW`],[/^b(\d)/,q=>`B/PST ${q[1]} SW`],[/^(trans|tctl)/,()=>'TRANSITION SW'],[/^cut/,()=>'CUT SW'],[/^auto/,()=>'AUTO SW'],[/^fader/,()=>'VIDEO FADER'],[/^(?:hold:)?m(\d)/,q=>`${q[1]}/${+q[1]+4} SW`],[/^mode/,()=>'MODE SW'],[/^(hold:)?pip/,()=>'PinP SW'],[/^split/,()=>'SPLIT SW'],[/^t?ctl/,()=>'CONTROL KNOB'],[/^dpvw/,()=>'DSK PVW SW'],[/^dpgm/,()=>'DSK ON SW'],[/^k[12lm]:/,()=>'AUDIO LEVEL'],[/^g\d:/,()=>'AUDIO GAIN'],[/^(hold:)?setup/,()=>'SETUP (LINK) SW'],[/^lim/,()=>'LIMITER SW'],[/^fade:/,()=>'OUTPUT FADE']];
const locked=a=>LK.some(([r,f])=>{const q=r.exec(a);return q&&on_('sys.l',f(q))});
function act(a){note='';S.lb=0;if(a=='power'){S.pw=1-S.pw;m=ask=ed=null;S.t=S.busy=S.cap=0;S.p1=null;anim=[];if(!S.pw)note='The power is off.';return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(locked(a)){S.lb=1;note='This control is locked, so MENU blinks. Unlock it in the menu: SYSTEM, PANEL LOCK.';return post()}
 const q=/^([ab])(\d)$/.exec(a),k=/^(t?ctl\dp?|k[12lmxp]|g\d):(-?1)$/.exec(a);
 if(q){const n=+q[2];if(S.cap){if(S.cap==1&&q[1]=='b'){S.ct=n;S.cap=2}else if(S.cap==2&&q[1]=='a'){S.still[S.ct-1]=n;S.cap=3;sync();note=`Input ${n} is now STILL ${S.ct}.`}}else if(!S.busy&&!S.t)S[q[1].toUpperCase()]=n}
 else if(/^m\d$/.test(a))small(+a[1]);else if(/^hold:m\d$/.test(a))small(+a[6],1);else if(a=='mode')S.md=(S.md+1)%4;
 else if(k&&/^tctl/.test(a))tctl(+a[4],+k[2]);else if(k&&/^ctl/.test(a))ctl(+a[3],a[4]=='p',+k[2]);
 else if(k){const [id,x,t]=KB[k[1]];if(id=='ain.b'&&S.link)note='The stereo link is on, so this knob does nothing. Use the one of AUDIO IN 1.';else note=`${t}, ${x}: ${add(id,x,k[2]*(x=='ANALOG GAIN'?1:k[1]=='kp'?5:10))}. There is no sound here.`}
 else if(a=='cut'||a=='auto')btn(a);else if(a=='trans')cyc('mix','TRANSITION TYPE',1);else if(a=='pip')pin();
 else if(a=='hold:pip'){if(!S.busy&&!S.t){const to=S.pa>=1?0:1;inPgm(to);note=to?'The inset is shown on the final output.':'The inset is hidden on the final output. The preview does not change.'}}
 else if(a=='split'){if(!S.busy&&!S.t){const v=tg('split','SPLIT');if(v=='ON')note='A/PGM is on the left or above, B/PST on the right or below.'}}
 else if(a=='dpvw')job(0);else if(a=='dpgm')job(1);else if(a=='lim')note=`Limiter: ${tg('aout.m','LIMITER')}.`;
 else if(a=='setup'){ask=ed=null;S.cap=0;m=[{id:'main',cur:7},{id:'ain',cur:0}]}else if(a=='hold:setup'){link(S.link?'OFF':'ON');sync()}
 else if(a.startsWith('fade:')){S.fd=+a.slice(5);fades()}
 else if(a=='menu')back();else if(a=='hold:push')reset();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);else if(a.startsWith('fader:'))fader(+a.slice(6));
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=null;S.cap=0;const show=o=>{if(!o.when)return;const w=it(id,o.when[0]);show(w);if(!o.when[1].includes(String(raw(id,w)))){if(w.n=='SETUP (LINK) SW')link('OFF');else val[key(id,w)]=o.when[1][0];sync()}},o=it(id,n);show(o);
 if(id=='ain.b'&&linked()||id=='ain'&&/^AUDIO IN \d$/.test(n)&&linked()){link('OFF');sync()}if(id=='ain'&&/LINKED/.test(n)&&!linked()){link('ON');sync()}note='';
 const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):0}));top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
function menu(){if(S.cap){const r=t=>({t});return {title:'CAPTURE IMAGE',p:21,rows:S.cap==3?[r(''),r(''),r('        COMPLETE'),r(''),r(' [MENU]    : EXIT')]:[r(S.cap==1?'SELECT TARGET STORAGE':'SELECT CAPTURE SOURCE'),r(''),r(S.cap==1?' [B1]-[B4] : STILL 1-4':' [A1]-[A4] : INPUT 1-4'),r(''),r(' [MENU]    : CANCEL')]}}
 if(!m)return null;const {id}=top(),o=cur(),pl=plan(id),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o)),dl=ask&&{t:ask.t,y:ask.y,no:ask.no};if(si<0)return dl?{title:'',p:ask.p,rows:[],ask:dl}:null;const q=pl.segs[si],ev=ed?.i!=null?o.o[ed.i]:undefined;
 return {title:title(id),page:q.n,p:q.p,ask:dl,rows:q.r.map(x=>x.o?{t:x.t,v:x.nv?'':x.o==o&&ev!==undefined?sh(id,o,ev):sh(id,x.o),cur:x.o==o,ed:x.o==o&&!!ed}:{t:x.t,v:x.v})}}
function list(){const el=$('#list');if(!m||S.cap){el.hidden=true;return}const {id}=top(),pl=plan(id),r=rows(id),i=top().cur,from=r.length-pl.rest.length;if(!pl.rest.length){el.hidden=true;return}el.hidden=false;
 const h=`<b>${esc(title(id))}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160);else el.scrollTop=0}}
const cx=$('#c').getContext('2d'),mx=$('#mc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h='';if(ask){const n=ask.no||'NO',y=ask.no?'OK':'YES';h=`<b>${esc([].concat(ask.t).map(x=>x.trim()).join(' '))}</b><p>${ask.y?`${n} &nbsp; <b style="display:inline">[${y}]</b>`:`<b style="display:inline">[${n}]</b> &nbsp; ${y}`}</p><p class="o">Turn VALUE to choose, push to confirm. MENU cancels.</p>${pg(ask.p)}`}else{if(note)h=`<p>${esc(note)}</p>`;
 if(S.cap)h+=`<b>Capture a still</b><p class="o">${S.cap==1?'Press B/PST 1 to 4: where the still is kept. MENU cancels.':S.cap==2?'Press A/PGM 1 to 4: the input to capture. MENU cancels.':'Press MENU to close this page.'}</p>${pg(21)}`;
 else if(m){const o=cur();if(o){const ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${pg(o.p)}`}}
 else if(!note)h=`<b>Practice panel</b><p>Press MENU, or switch sources with the A/PGM and B/PST rows, CUT, AUTO and the fader. The coloured tiles stand in for your sources.</p>${pg([5,14])}`}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;const MD=['STILL IMAGE','PinP SOURCE','MEMORY 1-4','MEMORY 5-8'];
function post(){S.mo=+!!(m||S.cap);const L=V1P.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#ph').textContent='Small buttons, now: '+MD[S.md];$('#tr').textContent=S.pat;$('#f').value=S.f;$('#fd').value=S.fd;
 V1P.draw(cx,960,540,S);const p=S.pw?menu():null;$('#mw').hidden=!p;if(p)V1P.menu(mx,p);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V1P.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE, SETUP, PinP and the small buttons; holding VALUE left or right turns faster */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|setup|pip|m\d)$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;S.lb=+S.pw;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};
$('#fd').oninput=e=>{const v=+e.target.value;act('fade:'+(Math.abs(v)<.07?0:v))};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 58px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,val,menu,plan,look,get m(){return m},get note(){return note},get ask(){return ask}};
}
