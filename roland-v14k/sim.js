/* V-1-4K practice panel: a working copy of the switching and of the whole menu. */
{
const S=V14.start(),M=V14MENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/V-1-4K_Reference_eng01_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N8=[1,2,3,4,5,6,7,8];
const K=(a,t,l)=>`<button class="k" data-a="${a}" data-l="${l||a}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`;
const row=q=>`<div class="row">${N8.map(n=>K(q+n,n)).join('')}</div>`,G=(h,b)=>`<div class="g"><h3>${h}</h3><div>${b}</div></div>`,KN=(a,n)=>B(a+':-1',n+' ◀',n+' left')+B(a+':1','▶',n+' right');
$('#a').innerHTML=`<div class="mon"><p>External monitor on OUTPUT 5 (MULTI-VIEW)</p><canvas id="c" width="960" height="540" role="img" aria-label="Multi-view monitor"></canvas></div>
<div class="ctl" style="grid-template-columns:repeat(4,minmax(0,1fr))">${K('menu','MENU (EXIT)')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it is shown on the monitor.</p><canvas id="mc" width="1024" height="896" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3 id="ph"></h3>${row('p')}</div>
<div class="g"><h3>PGM/A</h3>${row('a')}<h3>PST/B</h3>${row('b')}</div>
<div class="two">${G('Change the picture',K('cut','CUT')+K('auto','AUTO'))}<label>Video fader: up to down<input type="range" id="f" min="0" max="1" step=".01" value="0"></label>
${G('TRANSITION: <span id="tr"></span>',K('trans','TRANSITION'))}${G('Final output',K('fade','OUTPUT FADE'))}
${G('Inset and split',K('pip','PinP & KEY')+K('split','SPLIT'))}${G('Pads and stills',K('sel','SELECT')+K('cap','CAPTURE IMAGE'))}
${G('CONTROL 1',KN('ctl1','turn'))}${G('CONTROL 1, pressed',KN('ctl1p','turn'))}${G('CONTROL 2',KN('ctl2','turn'))}${G('CONTROL 2, pressed',KN('ctl2p','turn'))}
${G('DSK',K('dpvw','PVW')+K('dpgm','PGM'))}${G('DSK LEVEL, GAIN',KN('dlev','level')+KN('dgain','gain'))}
${G('AUDIO IN',KN('kin','volume'))}${G('USB OUT, MAIN',KN('kusb','usb')+KN('kmain','main'))}</div>`;

/* ---------- menu ---------- */
const val={},key=(id,o)=>id+'|'+o.n;let m=null,ask=null,ed=null,te=null,note='';          // m: [{id,cur}, ...]
const MAIN={id:'main',n:'MENU',items:M.cats.map(c=>({n:PG[c].n,what:PG[c].what,p:49,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const raw=(id,o)=>val[key(id,o)]??(o.def??o.pic??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=(id,o)=>!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])));
const names=N8.map(n=>'MEMORY'+n),saved={},fill=()=>on_('fill','MODE');
/* what a pad can be set to depends on the lines above it */
const opts=(id,o)=>{if(!/^pads\./.test(id))return o.o;const c=look(id,'CATEGORY'),f=M.PADF[c];return o.n=='CATEGORY'?o.o:o.n=='FUNCTION'?Object.keys(f):f[look(id,'FUNCTION')]||Object.values(f)[0]};
const padOf=id=>[look(id,'CATEGORY'),look(id,'FUNCTION'),look(id,'VALUE')],padText=id=>{const [c,f,v]=padOf(id);return c=='N/A'?'N/A':(f+' '+v).replace('OUTPUT 3','OUT 3').replace('OUTPUT 4','OUT 4').replaceAll('---','').trim()};
/* pages of the screen that the manual pictures, then the other lines */
function plan(id,cp){const P=page(id),f=cp?.how=='SWAP'?null:V14PIC(id),used=new Set,g=n=>n=='Fill'?fill():n=='Aux'?id[5]:look(id,n);
 const segs=(f?f(g):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {t:''};if(x[0]=='~')return {t:x.slice(1)};const nv=x[0]=='!';if(nv)x=x.slice(1);const i=x.indexOf('>'),t=i<0?x:x.slice(0,i),n=i<0?x:x.slice(i+1),o=P.items.find(y=>y.n==n);if(!o)throw Error('layout '+x);used.add(o);return met(id,o)?{t,o,nv}:{t,v:'---'}})}));
 return {segs,rest:id=='dsk'&&fill()?[]:P.items.filter(o=>!used.has(o)&&met(id,o))}}
const rows=(id,cp)=>{const q=plan(id,cp);return [...q.segs.flatMap(s=>s.r.filter(r=>r.o).map(r=>r.o)),...q.rest]},cur=()=>rows(top().id,top().cp)[top().cur];
const fps=()=>parseFloat(look('sys.f','FRAME RATE')),fmtOut=()=>`${look('sys.f','SYSTEM FORMAT').slice(0,-1)}/${look('sys.f','FRAME RATE').slice(0,-2)}p`;
const mm=v=>{const q=/^MEMORY (\d)$/.exec(v);return q?`${q[1]}:${names[q[1]-1].padStart(9)}`:v};
const sh=(id,o,v=raw(id,o))=>{if(id=='pads')return padText(o.to);if(id=='sys'&&o.n=='SYSTEM FORMAT')return fmtOut();if(o.t=='enter')return 'ENTER';if(o.t=='exec')return 'EXEC';if(o.t=='info')return id=='vout.5'?'1080/60p':o.v;
 if(v==null)return '';if(id=='mem')return mm(v);if(id=='still'){const q=/^STILL (\d)/.exec(v);return (q&&S.still[q[1]-1]?'*':'')+v}if(o.n=='DELAY')return `${v.toFixed(1)}msec(${(v*fps()/1000).toFixed(1)}frame)`;return M.fmt(o,v)};
const title=(id,cp)=>cp?`${cp.how} PAD ${cp.from}`:page(id).n;
function open_(id,cp){if(!m)m=[];m.push({id,cur:0,cp})}
const question=(t,f,p,done='COMPLETED')=>ask={t,y:0,f,p,done};
function push(){if(ask){const q=ask;ask=null;if(q.y){q.f();if(q.done)note=q.done+(note?'. '+note:'')}return}if(S.cap)return;if(!m)return;if(te)return tpush();const {id,cp}=top(),o=cur();if(!o)return;
 if(cp){const to=o.n.slice(4);return question(`${cp.how} ${cp.from} TO ${to}`,()=>{const a='pads.'+cp.from.replace('-',''),b=o.to,A=padOf(a),Q=padOf(b),w=(i,v)=>['CATEGORY','FUNCTION','VALUE'].forEach((n,k)=>put(i,n,v[k]));w(b,A);if(cp.how=='SWAP')w(a,Q)},37)}
 if(ed){const e=ed;ed=null;if(e.i!=null){const v=opts(id,o)[e.i];if(o.do)return pick(id,o,v);val[key(id,o)]=v;after(id,o)}return}
 if(o.t=='enter')return open_(o.to);if(o.t=='exec')return exec(id,o);
 if(o.t=='info'){if(/^(COPY|SWAP)$/.test(o.n))return open_('pads',{how:o.n,from:id[5]+'-'+id[6]});note=/STORAGE|ALL SETTINGS/.test(o.n)?'There is no USB flash drive here, so there are no files to choose.':id=='net.st'||/STATUS|^vin/.test(o.n+id)?'':/EDIT$/.test(o.n)&&id!='sys'?'The manual does not show this page, so it is not rebuilt here.':/CALIBRATE|LABEL|NAME|PASSWORD/.test(o.n)?'On the unit this opens a page of its own. The manual does not show it, so it is not rebuilt here.':'';return}
 ed=o.t=='opt'?{i:Math.max(0,opts(id,o).indexOf(String(raw(id,o)??opts(id,o)[0])))}:{}}
function pick(id,o,v){val[key(id,o)]=v;const n=+(/\d/.exec(v)||[0])[0],prot=on_('mem','MEMORY PROTECT');
 if(id=='still')return question('DELETE '+(v=='ALL'?'ALL':v),()=>{v=='ALL'?S.still.fill(0):S.still[n-1]=0;sync()},21);
 if(o.n=='LOAD')return question('LOAD '+v,()=>recall(n),38);if(o.n=='NAME EDIT'){te={n,s:names[n-1].padEnd(8),pos:-2,ed:0};return}
 if(prot){note='MEMORY PROTECT is on, so memories cannot be saved or cleared.';return}
 if(o.n=='SAVE')return question('SAVE '+v,()=>save(n),38);question('INITIALIZE '+(v=='ALL'?'ALL':v),()=>{for(const i of N8)if(v=='ALL'||i==n){delete saved[i];names[i-1]='MEMORY'+i}},39)}
/* typing a name (page 39): CLOSE, INIT, then the characters */
const ABC=' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function tpush(){if(te.pos==-2){names[te.n-1]=te.s.trimEnd();te=null;return}if(te.pos==-1){te.s=('MEMORY'+te.n).padEnd(8);return}te.ed=1-te.ed}
function tturn(d){if(!te.ed){te.pos=Math.max(-2,Math.min(7,te.pos+d));return}const i=Math.max(0,ABC.indexOf(te.s[te.pos]));te.s=te.s.slice(0,te.pos)+ABC[(i+d+ABC.length)%ABC.length]+te.s.slice(te.pos+1)}
function exec(id,o){if(o.n=='FACTORY RESET')return question('FACTORY RESET',()=>{for(const k in val)delete val[k];for(const k in saved)delete saved[k];names.forEach((_,i)=>names[i]='MEMORY'+(i+1));const pw=S.pw;Object.assign(S,V14.start(),{pw});m=null;rest=0;S.fp=0;sync()},47);
 if(o.n=='FORMAT')return question('FORMAT USB MEMORY',()=>note='There is no USB flash drive here, so nothing happens.',10,'');
 if(o.n=='ALL FLAT'){for(const x of PG[id].items)if(/Hz$/.test(x.n))val[key(id,x)]=0;note='All 15 bands are at 0.0 dB.';return}note=o.n+': done on the unit. Nothing changes here.'}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* one step of a value; frequencies move in small musical steps, silent (-INF) lies below the lowest number */
const step=(o,v,d)=>{v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){ask.y=d>0?1:0;return}if(!m||S.cap)return;if(te)return tturn(d);const {id,cp}=top(),n=rows(id,cp).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(opts(id,o).length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
const LG={'ALL':/./,'PGM/A ALL':/^PGM\/A \d/,'PST/B ALL':/^PST\/B \d/,'ASSIGNABLE PADS ALL':/^(ASSIGNABLE PAD |BANK)/,'PinP&KEY SPLIT ALL':/^(PinP&KEY B|SPLIT B|CONTROL)/,'DSK ALL':/^(LEVEL|GAIN|PVW|PGM) /,'AUDIO MIXER ALL':/^(AUDIO IN|USB OUT|MAIN) /};
function after(id,o){const v=raw(id,o);if(id=='sys.l'&&LG[o.n])for(const x of PG[id].items)if(LG[o.n].test(x.n))val[key(id,x)]=v;if(id=='follow'&&o.n=='ALL AUDIO FOLLOW')for(let i=1;i<6;i++)put(id,'HDMI IN '+i,v);
 if(/^pads\./.test(id)){if(o.n=='CATEGORY')put(id,'FUNCTION',Object.keys(M.PADF[v])[0]);if(o.n!='VALUE')put(id,'VALUE',M.PADF[look(id,'CATEGORY')][look(id,'FUNCTION')][0])}
 if(id=='sys'&&o.n=='PANEL OPERATION'){S.side=v=='A/B'?rest:0;S.fp=rest}if(id=='fill'&&v=='ON'){S.pip=S.pa=S.split=0;note='PinP and SPLIT cannot be used now. DSK takes its picture from INPUT 5.'}if(id=='sys'&&o.n=='HDCP'&&v=='ON')note='HDCP is on. Nothing goes out over USB now.';if(id=='scan')next_=0;
 if(id=='still'&&o.n=='LOAD FROM STORAGE')note='There is no USB flash drive here, so there are no pictures to choose.';if(id=='cam'&&/^(PAN|TILT|ZOOM|FOCUS|CAMERA PRESET)/.test(o.n))note='There is no camera here, so nothing moves.';
 sync();top().cur=Math.max(0,rows(id).indexOf(o))}
function back(){if(ask){ask=null;return}if(S.cap){S.cap=0;note='The capture is cancelled.';return}if(te){if(te.ed)te.s=te.s.slice(0,te.pos)+te.s.slice(te.pos+1)+' ';else te=null;return}if(!m){open_('main');return}if(ed){ed=null;return}m.pop();if(!m.length)m=null}
function reset(){if(!m||te||ask||S.cap)return;const {id}=top(),o=cur();if(!o||o.t!='opt'&&o.t!='range')return;if(o.def==null){note='A long press puts the default back on the unit. The manual does not print the default of this line.';return}delete val[key(id,o)];if(ed?.i!=null)ed.i=opts(id,o).indexOf(o.def);sync();note='A long press puts the default back.'}

/* ---------- what the menu settings do to the picture ---------- */
function sync(){S.roi=+on_('roi','MODE');S.src=N8.map(n=>S.roi?(n<5?'ROI '+n:'HDMI IN '+(n-3)):look('assign','INPUT '+n));S.rois.forEach((r,i)=>{r.z=look('roi',`ROI ${i+1}: ZOOM`);r.h=look('roi',`ROI ${i+1}: POSITION H`);r.v=look('roi',`ROI ${i+1}: POSITION V`)});
 const w=n=>look('pip.p',n);Object.assign(S.w,{h:w('WINDOW: POSITION H'),v:w('WINDOW: POSITION V'),s:w('WINDOW: SIZE'),ch:w('WINDOW: CROPPING H'),cv:w('WINDOW: CROPPING V'),vh:w('VIEW: POSITION H'),vv:w('VIEW: POSITION V'),z:w('VIEW: ZOOM'),b:w('WINDOW: BORDER WIDTH'),c:w('WINDOW: BORDER COLOR'),key:+(w('TYPE')!='PinP')});
 const p=n=>look('pip.s',n);S.sp={k:p('SPLIT TYPE'),a:p('PGM/A-CENTER'),b:p('PST/B-CENTER'),c:p('CENTER POSITION'),w:p('BORDER WIDTH'),col:p('BORDER COLOR')};
 const ds=look('dsk','DSK SOURCE'),q=/^INPUT (\d)/.exec(ds);S.dsrc=q?S.src[q[1]-1]:ds;S.dm=look('dsk','MIX LEVEL');S.fk=+fill();S.wp={k:look('mix.wipe','WIPE TYPE'),r:+(look('mix.wipe','WIPE DIRECTION')=='REVERSE')};S.ab=+(look('sys','PANEL OPERATION')=='A/B');
 S.lab=+(look('sys','PREVIEW LABEL')!='OFF');S.tf=+(look('sys','TALLY FRAME')!='OFF');S.lay=look('sys','MULTI-VIEW LAYOUT')||'PVW/PGM'}

/* ---------- switching ---------- */
let rest=0,raf=0,anim=[],next_=0,seen=0;S.fp=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const swap=()=>{S.t=0;S.fp=1-S.fp;if(S.pip)S.pa=1-S.pa;else if(S.ab)S.side=1-S.side;else [S.A,S.B]=[S.B,S.A]};
const stop=()=>{if(S.split){note='The manual does not say what CUT, AUTO and the fader do during a split, so nothing changes here.';return 1}};
const tt=()=>S.pat=='MIX'?look('mix.mix','MIX TIME'):look('mix.wipe','WIPE TIME');
function take(cut,d){if(S.busy||S.t>0||stop())return;if(cut){S.cutl=1;setTimeout(()=>{S.cutl=0;post()},350);return swap()}if(d==null){d=tt();if(d==null){d=1;note='The manual prints no factory value for MIX TIME. The practice panel uses 1 second until you set it.'}}S.busy=1;ease(d,q=>S.t=Math.min(.999,Math.max(.001,q)),()=>{S.busy=0;swap()})}
/* CUT and AUTO in the A/B mode can have another job (page 17) */
function btn(a){if(!S.ab||S.pip)return take(a=='cut');const v=look('sys',a=='cut'?'CUT SW ASSIGN':'AUTO SW ASSIGN');if(/▲/.test(v)&&!/▼/.test(v)&&!S.side||/▼/.test(v)&&!/▲/.test(v)&&S.side){note=`The menu gives ${a.toUpperCase()} the job ${v}, and that bus is already on the output.`;return}take(/CUT/.test(v))}
function fader(v){S.f=v;if(S.busy)return;if(S.split){if(v==0||v==1)rest=S.fp=v;stop();return}if(rest!=S.fp){if(v==S.fp){rest=v;note='The fader matches the output again.'}else note='After CUT or AUTO the fader does nothing until its position matches the output. Move it to the other end first.';return}const p=Math.abs(v-rest);S.t=p;if(p>=1){rest=v;swap();S.fp=v}}
/* automatic switching (page 18). Inputs without a picture are skipped */
const live=n=>/HDMI|ROI/.test(S.src[n-1])||/STILL (\d)/.test(S.src[n-1])&&S.still[S.src[n-1].slice(-1)-1];
function scan(dir,d){const c=S.ab&&S.side?S.B:S.A;let n=c,ok=0;if(dir=='RANDOM'){const l=N8.filter(i=>i!=c&&live(i)&&look('scan',`INPUT ${i} TIME`)>0);if(l.length){n=l[Math.random()*l.length|0];ok=1}}else for(let i=0;i<8;i++){n=dir=='REVERSE'?(n+6)%8+1:n%8+1;if(live(n)&&look('scan',`INPUT ${n} TIME`)>0){ok=n!=c;break}}if(!ok)return;S[S.ab&&S.side?'A':'B']=n;take(0,d)}
setInterval(()=>{if(document.hidden||!S.pw||!on_('scan','AUTO SWITCHING')||S.busy||S.t||S.split||S.pip)return;const now=performance.now();if(!next_){next_=now+look('scan',`INPUT ${S.ab&&S.side?S.B:S.A} TIME`)*1000;return}if(now>=next_){next_=0;scan(look('scan','SCAN SEQUENCE'),look('scan','SCAN TRANSITION TIME'));post()}},250);
/* memories: which settings are kept is the LOAD PARAMETER list on page 59 */
const LP={'VIDEO ASSIGN':/^assign/,'VIDEO INPUT':/^vin/,'VIDEO OUTPUT':/^vout/,'MIX/WIPE':/^mix/,'PinP&KEY':/^pip\.p/,'SPLIT':/^pip\.s/,'DSK':/^dsk/,'AUDIO KNOB ASSIGN':/^knob/,'AUDIO INPUT':/^ain/,'AUDIO OUTPUT':/^aout/,'AUDIO FOLLOW':/^follow/,'AUDIO AUTO MIXING':/^auto/,'ROI MODE':/^roi\|MODE/,'ROI SETTINGS':/^roi\|ROI/},ST={'TRANSITION TYPE':['pat'],'PinP&KEY':['pip','pa'],'SPLIT':['split'],'PGM/A, PST/B':['A','B']};
const lpOn=n=>look('mem','LOAD PARAMETER: '+n)!='OFF',kept=k=>Object.values(LP).some(r=>r.test(k));
function save(n){saved[n]=JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>kept(k))),s:S});note=`The present settings are in memory ${n}.`}
function recall(n){if(!saved[n]){note=`Memory ${n} is empty here. Save something in it first.`;return}const q=JSON.parse(saved[n]);for(const [p,r] of Object.entries(LP))if(lpOn(p)){for(const k in val)if(r.test(k))delete val[k];for(const k in q.v)if(r.test(k))val[k]=q.v[k]}for(const [p,l] of Object.entries(ST))if(lpOn(p))for(const x of l)S[x]=q.s[x];sync();note=`Memory ${n} is recalled.`}
const LV=n=>({'AUDIO IN':['ain.a','INPUT LEVEL'],'USB IN':['ain.u','INPUT LEVEL'],'MAIN BUS':['aout.m','LEVEL'],'AUX 1 BUS':['aout.1','LEVEL'],'AUX 2 BUS':['aout.2','LEVEL'],'USB OUT':['aout.usb','LEVEL']}[n]||['ain.'+n.slice(-1),'INPUT LEVEL']);
function add(id,n,d){const o=it(id,n),b=raw(id,o)==null?' (the manual gives no start value, so this counts up from the lowest)':'';val[key(id,o)]=step(o,raw(id,o),d);sync();return M.fmt(o,raw(id,o))+b}
const NOPIC=' The manual does not say which way the picture moves, so the direction here is not confirmed.';
function ctl(n,pr,d){if(S.split){const V=S.sp.k=='SPLIT V';if(pr)note=`Border: ${add('pip.s','CENTER POSITION',d*20)}.`;else note=`${n==1?(V?'Left':'Upper'):V?'Right':'Lower'} picture: ${add('pip.s',n==1?'PGM/A-CENTER':'PST/B-CENTER',d*20)}.`;note+=NOPIC;return}
 if(!S.pip){note='Press PinP & KEY or SPLIT first. This knob adjusts the one that is lit.';return}
 if(pr)note=n==1?`Size of the inset: ${add('pip.p','WINDOW: SIZE',d*20)}.`:`Zoom of the video in the inset: ${add('pip.p','VIEW: ZOOM',d*100)}.`;else note=n==1?`Inset sideways: ${add('pip.p','WINDOW: POSITION H',d*20)}.`:`Inset up or down: ${add('pip.p','WINDOW: POSITION V',d*20)}.`}
/* pads (pages 36 and 60) */
const TG={'INPUT MUTE':['ain','INPUT MUTE'],'INPUT SOLO':['ain','SOLO'],'HPF ON/OFF':['ain','HIGH PASS FILTER'],'NOISE GATE':['ain','NOISE GATE'],'INPUT COMPRESSOR':['ain','COMPRESSOR'],'INPUT EQUALIZER':['ain','EQUALIZER'],'OUTPUT MUTE':['aout','MUTE'],'OUTPUT SOLO':['aout','SOLO'],'OUTPUT EQUALIZER':['aout','EQUALIZER'],'OUTPUT GEQ':['aout','GEQ'],'OUTPUT COMP/LIMIT':['aout','COMPRESSOR/LIMITER']};
function pad(n,hold){const id='pads.'+S.bank+n,[c,f,v]=padOf(id),tg=(i,x)=>{const w=look(i,x)=='ON'?'OFF':'ON';put(i,x,w);sync();return w};
 if(c=='MEMORY'){const k=+v.slice(-1);if(!hold)return recall(k);if(on_('mem','MEMORY PROTECT')){note='MEMORY PROTECT is on, so nothing is saved.';return}return save(k)}
 if(c=='N/A')note='This pad has no job.';else if(c=='VIDEO'){if(f=='DSK SOURCE')put('dsk',f,v.replace('HDMI IN','HDMI'));else put('assign',f=='OUTPUT 3 ASSIGN'?'HDMI OUT 3':'HDMI OUT 4/USB OUT',v);sync();note=f=='DSK SOURCE'?`The DSK source is now ${v}.`:`${f=='OUTPUT 3 ASSIGN'?'OUTPUT 3 now carries':'OUTPUT 4 and USB now carry'} ${v}. The multi-view does not show this.`}
 else if(c=='AUDIO')note=f=='AUTO MIXING ON/OFF'?`Auto mixing: ${tg('auto','AUDIO AUTO MIXING')}.`:`${TG[f][1]} of ${v}: ${tg(LV(v)[0],TG[f][1])}.`;
 else if(c=='AUTO SWITCHING'){if(f=='AUTO SWITCHING'){next_=0;note=`Automatic switching: ${tg('scan','AUTO SWITCHING')}.`}else scan(v,look('scan','SCAN TRANSITION TIME'))}
 else if(c=='SYSTEM'){put('sys','PANEL OPERATION',v.replace('PANEL OPERATION ',''));S.side=/A\/B/.test(v)?rest:0;S.fp=rest;sync();note=v+'.'}else note=`On the unit this does: ${f}${v=='---'?'':', '+v}. There is no camera here.`}
const LK=[[/^a(\d)/,q=>`PGM/A ${q[1]} BUTTON`],[/^b(\d)/,q=>`PST/B ${q[1]} BUTTON`],[/^trans/,()=>'TRANSITION BUTTON'],[/^cut/,()=>'CUT BUTTON'],[/^auto/,()=>'AUTO BUTTON'],[/^fader/,()=>'VIDEO FADER'],[/^(hold:)?p\d/,()=>'ASSIGNABLE PAD BUTTON'],[/^sel/,()=>'BANK A–D BUTTON'],[/^pip/,()=>'PinP&KEY BUTTON'],[/^split/,()=>'SPLIT BUTTON'],[/^ctl(\d)/,q=>`CONTROL ${q[1]} KNOB`],[/^dlev/,()=>'LEVEL KNOB'],[/^dgain/,()=>'GAIN KNOB'],[/^dpvw/,()=>'PVW BUTTON'],[/^dpgm/,()=>'PGM BUTTON'],[/^kin/,()=>'AUDIO IN KNOB'],[/^kusb/,()=>'USB OUT KNOB'],[/^kmain/,()=>'MAIN KNOB'],[/^cap/,()=>'CAPTURE IMAGE BUTTON'],[/^fade$/,()=>'OUTPUT FADE BUTTON']];
const locked=a=>LK.some(([r,f])=>{const q=r.exec(a);return q&&on_('sys.l',f(q))});
function act(a){note='';S.lb=0;if(a=='power'){S.pw=1-S.pw;m=ask=ed=te=null;S.t=S.busy=S.cap=0;anim=[];if(!S.pw)note='The power is off.';return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(locked(a)){S.lb=1;note='This control is locked, so MENU blinks. Unlock it in the menu: SYSTEM, PANEL LOCK.';return post()}
 const q=/^([abp])(\d)$/.exec(a),k=/^([a-z]+)(\dp?)?:(-?1)$/.exec(a);
 if(q){const n=+q[2];if(q[1]=='p')pad(n);else if(q[1]=='a'&&S.cap){if(S.cap==1&&n<3){S.ct=n;S.cap=2}else if(S.cap==2&&n<6){S.still[S.ct-1]=n;S.cap=1;sync();note=`COMPLETED. Input ${n} is now STILL ${S.ct}. Press CAPTURE IMAGE to stop.`}}
  else if(!S.busy&&!S.t)S[q[1].toUpperCase()]=n}
 else if(a.startsWith('hold:p')&&a!='hold:push')pad(+a[6],1);
 else if(k&&/^ctl/.test(a))ctl(+a[3],a[4]=='p',+k[3]);
 else if(k&&/^k(in|usb|main)/.test(a)){const n=look('knob',{kin:'INPUT KNOB AUDIO IN',kusb:'OUTPUT KNOB USB OUT',kmain:'OUTPUT KNOB MAIN'}[k[1]]),[id,x]=LV(n);note=`${n}, ${x}: ${add(id,x,k[3]*10)}. There is no sound here.`}
 else if(k&&/^d(lev|gain)/.test(a)){if(S.fk)note='With Roland FILL+KEY on, the title brings its own key.';else{const x=k[1]=='dlev'?'DSK LEVEL':'DSK GAIN';note=`${x}: ${add('dsk',x,k[3]*5)}. Keying itself is not shown here.`}}
 else if(a=='cut'||a=='auto')btn(a);else if(a=='trans')S.pat=S.pat=='MIX'?'WIPE':'MIX';
 else if(a=='pip'||a=='split'){if(S.fk)note='PinP and SPLIT cannot be used while Roland FILL+KEY is on (page 27).';else if(!S.busy&&!S.t){const v=1-S[a];S.pip=S.split=S.pa=0;S[a]=v;if(v)note=a=='pip'?'The inset is on the preview. Press CUT or AUTO, or move the fader, to put it on air.':'PGM/A is on the left or above, PST/B on the right or below.'}}
 else if(a=='dpvw')S.dv=1-S.dv;else if(a=='dpgm'){S.dp=1-S.dp;const f=S.da,to=S.dp;ease(look('dsk','TIME'),x=>S.da=f+(to-f)*x)}
 else if(a=='sel')S.bank='ABCD'['ABCD'.indexOf(S.bank)%4+1]||'A';else if(a=='cap'){S.cap=S.cap?0:1;ask=ed=te=null}
 else if(a=='fade'){if(S.fade==0||S.fade==1){const to=S.fade?0:1,d=look('sys','OUTPUT FADE: TIME');ease(d??1,x=>S.fade=to?x:1-x,()=>S.fade=to);note='The button blinks during the fade and stays lit when the picture is black. The manual does not give the colour, so it stays grey here.'+(d==null?' It prints no factory value for the time either: the panel uses 1 second until you set it.':'')}}
 else if(a=='menu')back();else if(a=='hold:push')reset();else if(a=='push')push();
 else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);else if(a.startsWith('fader:'))fader(+a.slice(6));
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=te=null;S.cap=0;const show=o=>{if(!o.when)return;const w=it(id,o.when[0]);show(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}},o=it(id,n);show(o);if(id=='dsk'&&fill()){put('fill','MODE','OFF');sync()}
 const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));m=path.map((p,k)=>({id:p,cur:k<path.length-1?rows(p).findIndex(x=>x.to==path[k+1]):0}));top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
function menu(){const blank=n=>Array.from({length:n},()=>({t:''}));
 if(S.cap)return {title:' CAPTURE IMAGE',p:20,rows:S.cap==1?[{t:'   SELECT TARGET STORAGE'},{t:''},{t:' [PGM/A 1]   : STILL 1'},{t:' [PGM/A 2]   : STILL 2'},...blank(3),{t:' [EXIT]      : CANCEL'}]:[{t:'   SELECT CAPTURE SOURCE'},{t:''},{t:' [PGM/A 1-5] : HDMI IN 1-5'},...blank(4),{t:' [EXIT]      : CANCEL'}]};
 if(!m)return null;const {id,cp}=top();
 if(te){const r=blank(13);r[2]={t:'    CLOSE INIT',sel:te.pos==-2?[4,5]:te.pos==-1?[10,4]:0};r[3]={t:'     '+te.s,sel:te.pos>=0?[5+te.pos,1]:0};r[11]={t:'            [ENTER] : SAVE'};r[12]={t:'             [MENU] : CANCEL'};return {title:'MEMORY NAME',page:'1/ 3',p:39,rows:r}}
 const o=cur(),pl=plan(id,cp),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o)),dl=ask&&{t:ask.t,y:ask.y};if(si<0)return id=='dsk'&&fill()?{title:'DSK',page:'1/ 1',p:26,rows:pl.segs[0].r.map(x=>({t:x.t,v:x.o?sh(id,x.o):x.v}))}:dl?{title:'',p:ask.p,rows:[],ask:dl}:null;const q=pl.segs[si],ev=ed?.i!=null?opts(id,o)[ed.i]:undefined;
 return {title:title(id,cp),page:q.n,p:q.p,cut:q.cut,ask:dl,rows:q.r.map(x=>x.o?{t:x.t,v:x.nv?'':x.o==o&&ev!==undefined?sh(id,o,ev):sh(id,x.o),cur:x.o==o,ed:x.o==o&&!!ed}:{t:x.t,v:x.v})}}
function list(){const el=$('#list');if(!m||te||S.cap){el.hidden=true;return}const {id,cp}=top(),pl=plan(id,cp),r=rows(id,cp),i=top().cur,from=r.length-pl.rest.length;if(!pl.rest.length){el.hidden=true;return}el.hidden=false;
 const h=`<b>${esc(title(id,cp))}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return `<button data-r="${k}" class="${on?'on':''}"><span>${esc(o.n)}</span><span class="${on&&ed?'ed':''}">${esc(on&&ed?.i!=null?sh(id,o,opts(id,o)[ed.i]):sh(id,o)||'')}</span></button>`}).join('')}`;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160);else el.scrollTop=0}}
const cx=$('#c').getContext('2d'),mx=$('#mc').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h='';if(ask)h=`<b>${esc(ask.t)}</b><p>${ask.y?'NO &nbsp; <b style="display:inline">[YES]</b>':'<b style="display:inline">[NO]</b> &nbsp; YES'}</p><p class="o">Turn VALUE to choose, push to confirm. MENU cancels.</p>${pg(ask.p)}`;else{if(note)h=`<p>${esc(note)}</p>`;
 if(S.cap)h+=`<b>Capture a still</b><p class="o">${S.cap==1?'Press PGM/A 1 or 2: where the still is kept.':'Press PGM/A 1 to 5: the input to capture.'} MENU cancels.</p>${pg(20)}`;
 else if(te)h+=`<b>NAME EDIT</b><p class="o">${te.ed?'Turn VALUE to change the character, push to confirm. MENU deletes it. The manual does not give the order of the characters.':'Turn VALUE to move, push to change a character. CLOSE saves the name, INIT puts the first name back.'}</p>${pg(39)}`;
 else if(m){const o=cur();if(o){const ot=/^pads\./.test(top().id)&&o.t=='opt'?opts(top().id,o).slice(0,8).join(', ')+(opts(top().id,o).length>8?' …':''):M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${pg(o.p)}`}}
 else if(!note)h=`<b>Practice panel</b><p>Press MENU, or switch sources with the PGM/A and PST/B rows, CUT, AUTO and the fader. The coloured tiles stand in for your sources.</p>${pg([8,9])}`}if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){S.mo=+!!m;const L=V14.lights(S);document.querySelectorAll('[data-l]').forEach(b=>{const c=L[b.dataset.l];b.style.background=Array.isArray(c)?c[bl]:c});$('#ph').textContent='ASSIGNABLE PADS, BANK '+S.bank;$('#tr').textContent=S.pat;$('#f').value=S.f;
 V14.draw(cx,960,540,S);const p=S.pw?menu():null;$('#mw').hidden=!p;if(p)V14.menu(mx,p);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V14.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;ed=same?ed:null;ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press works for VALUE and the pads; holding VALUE left or right turns faster */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^(push|p\d)$/.test(a))ht=setTimeout(()=>{held=1;act('hold:'+a)},800);if(/^turn:/.test(a)){const d=a.slice(5);ht=setTimeout(()=>{held=1;const r=()=>{act('fast:'+d);ht=setTimeout(r,160)};r()},500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
$('#f').oninput=e=>{if(!S.pw||locked('fader')){e.target.value=S.f;S.lb=+S.pw;note='The fader is locked or the power is off.';return post()}note='';fader(+e.target.value);post()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('600 58px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,val,menu,plan,get m(){return m},get te(){return te},get note(){return note}};
}
