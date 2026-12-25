/* V-800HD practice panel: a working copy of the switching, the effects, the memories and the whole menu. */
{
const S=V8.start(),M=V8M,PG=M.pages,G2=window.V8GEN==2,$=s=>document.querySelector(s);
const U_='https://static.roland.com/assets/media/pdf/',OM=U_+(G2?'V-800HD_MK-II_eng03_W.pdf':'V-800HD_e03.pdf'),RM=U_+(G2?'V-800HD_MK-II_reference_eng01_W.pdf':'V-800HD_reference_e02.pdf');
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
const K=(a,t,l=a)=>`<button class="k" data-a="${a}" data-l="${l}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,G=(h,b,c='')=>`<div class="g ${c}"><h3>${h}</h3><div>${b}</div></div>`;
const sl=(id,n,v,s=.01)=>`<label><span>${n}</span><input type="range" data-s="${id}" min="0" max="1" step="${s}" value="${v}" aria-label="${n}"></label>`,lp=(l,t)=>`<span class="lp"><i data-i="${l}"></i>${t}</span>`,ten=(p,h,x='')=>`<div class="g"><h3>${h}</h3><div class="ten">${N(10,i=>K(p+i,i)).join('')}</div>${x}</div>`;
$('#a').innerHTML=`<div class="mon"><p>Multi-view on HDMI OUT. The coloured drawings stand in for your pictures.</p><canvas id="c" width="1280" height="720" role="img" aria-label="Multi-view"></canvas></div>
<div class="ctl">${K('menu','MENU')}${K('lf','◀')}${K('up','▲')}${K('dn','▼')}${K('rt','▶')}${K('exit','EXIT')}${K('enter','ENTER')}${B('v:-1','VALUE −','Turn VALUE left')}${B('v:1','VALUE +','Turn VALUE right')}</div>
<div class="ctl two2">${B('hold:m','Hold MENU')}${B('hold:e','Hold ENTER')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it lies over the multi-view.</p><canvas id="mc" width="880" height="690" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
${ten('a',G2?'AUX':'INPUT STATUS')}${ten('u',G2?'PGM':'PGM / A')}${ten('l',G2?'PST/EFFECT':'PST/EFFECT / B')}
<div class="two">${G('&nbsp;',K('dsk','DSK')+K('cut','CUT')+K('auto','AUTO')+K('fade','OUTPUT FADE'))}${sl('fp','Video fader, right = towards the back',1)}</div>
<div class="two">${G('WIPE PATTERN',N(7,i=>K('w'+i,i)).join('')+K('w8','MIX'))}<div class="g"><h3>TRANSITION time</h3><div>${B('tm:-1','−','Shorter')}<canvas id="sg" width="177" height="89" role="img" aria-label="Transition time"></canvas>${B('tm:1','+','Longer')}</div></div></div>
<div class="two">${G('PinP',N(4,i=>K('p'+i,i)).join(''))}<div class="g"><h3>SCALING</h3><div>${K('ctl','CONTROL')}<span class="lps">${lp('i0','INPUT')}${lp('i1','OUTPUT')}${lp('i2','PinP')}</span>${B('sz:-1','SIZE −')}${B('sz:1','SIZE +')}</div><div>${B('js:-1:0','◀','Joystick left')}${B('js:0:-1','▲','Joystick up')}${B('js:0:1','▼','Joystick down')}${B('js:1:0','▶','Joystick right')}</div></div></div>
<div class="two">${G('KEY',K('kon','ON'))}${G('DSK',K('dpv','PVW'))}${sl('k1','KEY LEVEL',.12)}${sl('k2','DSK LEVEL',.12)}${G2?sl('g1','KEY GAIN',0)+sl('g2','DSK GAIN',0):''}</div>
<div class="g"><h3>MEMORY</h3><div class="ten">${N(8,i=>K('m'+i,i)).join('')}${K('bank','BANK')}${K('store','STORE')}</div></div>
<div class="lights">${lp('int','REFERENCE INT')}${lp('ext','EXT')}${lp('sd','FORMAT SD')}${lp('hd','HD')}${lp('rgb','RGB')}${lp('hdcp','HDCP')}</div>`;

const MH=G2?690:744;$('#mc').height=MH;$('#mc').style.aspectRatio='880/'+MH;

/* ---------- menu ---------- */
const val={},mems={},drive={fmt:1,v08:[],bmp:['LOGO.BMP']},sig={5:'D',6:'D',7:'D',8:'D'};let m=null,ask=null,ed=null,lst=null,note='',hm=0,he=0,lastP=1;
const MAIN={id:'main',n:'Setup Menu',p:M.pages.in.p,items:M.cats.map(c=>({n:PG[c].n,l:PG[c].n,what:PG[c].what,p:PG[c].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const LIVE={'pp|Status':()=>S.pp?S.fs?'PGM':'PVW':'OFF','key|Status':()=>S.kk?S.fs?'PGM':'PVW':'OFF','dsk|PGM Output':()=>S.dg?'ON':'OFF','dsk|PVW Output':()=>S.dp?'ON':'OFF','trn|Wipe Pattern':()=>S.wp==8?'MIX':String(S.wp),'out|Source Assign: Composite':()=>look('out','Source Assign: RGB/Component')};
const raw=(id,o)=>{const k=id+'|'+o.n;return LIVE[k]?LIVE[k]():val[k]??o.def??o.st??null},look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[id+'|'+n]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=o=>!o.when||o.when[2].includes(String(look(o.when[0],o.when[1])));
function plan(id){const P=page(id),f=id=='main'?()=>[{p:MAINP,r:P.items.map(o=>o.n)}]:V8PIC?.[id],used=new Set;
 const get=x=>{const o=P.items.find(y=>y.n==x);if(!o)throw Error('layout '+id+' '+x);used.add(o);return o};
 const segs=(f?f(n=>look(id,n)):[]).map(q=>({p:q.p,r:q.r.flatMap(x=>{if(!x)return [{}];if(x[0]=='=')return [{t:x.slice(1)}];if(x[0]=='!')return [{t:get(x.slice(1)).l}];if(x[0]=='^')return [{o:get(x.slice(1)),bare:1}];if(x[0]=='*')return [{t:x.slice(1),v:'No Signal',ch:+x.slice(4)}];if(x=='XP')return [{t:'Cross-point',v:'Input'}];
  if(x=='KC')return [{c:[['Fill – Source',1],['Fill – Source',17]]},...[[1,5],[2,6],[3,7],[4,8],[0,9],[0,10]].map(a=>({k:a.map((n,i)=>n?{o:get('Key Coupling: Ch.'+n),l:`Ch.${n} – `,col:i?17:1}:null).filter(Boolean)}))];
  let ind=0;while(x[0]=='>'){ind++;x=x.slice(1)}const o=get(x);return [{t:id=='xp'?x.slice(12):o.l,o,ind}]})}));
 segs.forEach(s=>s.os=[...new Set(s.r.flatMap(r=>r.o?[r.o]:r.k?r.k.map(q=>q.o):[]))].sort((a,b)=>/^Key C/.test(a.n)&&/^Key C/.test(b.n)?P.items.indexOf(a)-P.items.indexOf(b):0));
 const rest=P.items.filter(o=>!used.has(o)&&met(o));if(rest.length)segs.push({list:1,os:rest});return segs}
const MAINP=G2?13:51;
const cur=()=>{const s=plan(top().id),t=top();t.pg=Math.min(t.pg,s.length-1);t.cur=Math.min(t.cur,s[t.pg].os.length-1);return s[t.pg].os[t.cur]};
const fr50=()=>look('sys','Frame Rate')=='50Hz',FM=v=>fr50()?v.replace('480','576'):v,small=v=>FM(v).replace('4:3','|').replace('16:9','~');
const sh=(id,o,v=raw(id,o),px)=>{if(o.t=='enter'||o.t=='list')return 'ENTER';if(o.t=='exec')return 'Execute';if(o.t=='info')return '';if(o.t=='text')return `"${v}"`;const q=px?small:FM;
 if(o.n=='Still Image Memory No.'||/Destination/.test(o.n))return (S.st[v-1]?'*':'')+v;if(id=='trn'&&o.n=='Time')return tmText();
 if(/^Format/.test(o.n))return q(v);if(/^Source Assign/.test(o.n)&&!px)return v;if(/^Source Assign/.test(o.n)){const f=/HDMI$/.test(o.n)?'1080p':/RGB/.test(o.n)?look('out','Format: RGB/Component'):/Comp/.test(o.n)?look('out','Format: Composite'):look('out','Format: Main'),t=q(f),n=[...t].reduce((a,c)=>a+(c=='|'||c=='~'?2:1),0);return `${v}(${' '.repeat(Math.max(0,6-n))}${t})`}
 if(v==='DVI-D/HDMI'&&sig[o.n.slice(3)]=='A')return 'DVI-A';return M.fmt(o,v)};
const secs=()=>+look('trn','Time');function tmText(){const t=secs(),u=look('trn','Unit'),f=fr50()?25:30;return u=='Seconds'?t.toFixed(1)+'s':u=='Frames'?Math.round(t*f)+'f':`${Math.floor(t+1e-6)}s${Math.round((t%1)*f)%f}f`}
const segText=()=>{const t=secs(),u=look('trn','Unit'),f=fr50()?25:30;return u=='Seconds'?t.toFixed(1):u=='Frames'?String(Math.round(t*f)):`${Math.floor(t+1e-6)}.${String(Math.round((t%1)*f)%f).padStart(2,'0')}`};
const open_=id=>{if(id=='dsk'&&look('key','Mode')=='External Key')return say('[External Key] mode. [DSK] is not available.','Set Mode in the Key menu back to Self Key first.');(m=m||[]).push({id,cur:0,pg:0})};
/* a message of the unit. The manual gives the words, not the look. f runs after ENTER */
const say=(t,w,f)=>{ask={t,w,f}};
const EXE='Push ENTER to execute.';
function enter(){if(ask){const q=ask;ask=null;q.f?.();return}if(ed){const e=ed;ed=null;e.f(e.s.join('').trim());return}if(lst){const r=lst.rows[lst.cur];if(r)lst.pick(r);return}if(!m)return;const {id}=top(),o=cur();
 if(o.t=='enter')open_(o.to);else if(o.sub)open_(o.sub);else if(o.t=='exec')exec(id,o);else if(o.t=='list')files(id,o);else if(o.t=='text')ed={pic:G2?0:42,lab:1,t:o.l,s:[...String(raw(id,o)).padEnd(8,' ')],i:0,f:s=>{put(id,o.n,s||o.def);note='The new name shows in the multi-view.'}};else if(o.t=='info')note='On the unit this shows the version of its software. There is none here.'}
function exec(id,o){if(id=='cap'){if(look('in','Ch.10')!='Background')return say('Select [Background] for [Input Ch.10] at first.','A still picture cannot be made while channel 10 shows a still.');if(look('fade','Mode')=='Fade to Still Image')return say('Select [Fade to Background] in [Output Fade] at first.','A still picture cannot be made while OUTPUT FADE uses a still.');const n=look('cap','Destination: Still Image Memory No.');S.st[n-1]=1;note=`Place ${n} now holds a still picture. Show it on channel 9. The practice panel uses a plain drawing for it.`;return}
 if(id=='del'){const n=look('del','Still Image Memory No.');return say(EXE,`Removes still picture ${n}.`,()=>{note=S.st[n-1]?`Place ${n} is empty again.`:`There was no picture in place ${n}.`;S.st[n-1]=0})}
 if(/Format/.test(o.n))return say(EXE,'Erases the USB flash drive.',()=>{drive.v08=[];drive.bmp=[];note='The drive is empty and ready for this unit.'});
 if(/Fader/.test(o.n))return say('Set at upper '+(G2?'posision':'position')+' and push ENTER.','Move the fader all the way to the back.',()=>say('Set at lower '+(G2?'posision':'position')+' and push ENTER.','Move the fader all the way to the front.',()=>note='The fader is calibrated.'));
 if(/Reset/.test(o.n))return say(EXE,'Puts everything back. All memories and still pictures are lost.',()=>{reset();m=null;note='Everything is back to the factory settings.'});
 note='The unit now looks for the best sampling of the analog signal. There is no signal here.'}
function reset(){for(const k in val)delete val[k];for(const k in mems)delete mems[k];stop_();const {fp}=S;Object.assign(S,V8.start(),{fp});fe=Math.round(fp);sync()}
const snap=()=>JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>!/^(midi|fade)\||^sys\|Remote/.test(k))),s:Object.fromEntries(['hi','lo','sd','wp','pp','kk','fs','dp','dg','ct'].map(k=>[k,S[k]]))});
function load(j){const d=JSON.parse(j);stop_();if(look('sys','Memory Recall Parameters')=='Cross-point'){for(const k in d.v)if(/^(key|pp|dsk|trn)|^in\|/.test(k))val[k]=d.v[k]}else{for(const k in val)if(!/^(midi|fade)\||^sys\|Remote/.test(k))delete val[k];Object.assign(val,d.v)}const {ct,...s}=d.s;Object.assign(S,s,look('sys','Memory Recall Parameters')=='Cross-point'?{}:{ct});S.fa=S.fs?1:0;S.dv=S.dg;sync()}
function files(id,o){if(id=='usb.s'){lst={t:'Load File Select',p:G2?24:47,cur:0,rows:[...drive.bmp],what:'LOGO.BMP stands in for a picture that you put on the drive yourself.',pick:f=>{const n=look('usb.s','Still Image Memory No.');say(EXE,`Copies ${f} to place ${n}.`,()=>{S.st[n-1]=1;lst=null;note=`Place ${n} now holds a still picture. Choose it under Input, Ch.9.`})}};if(!lst.rows.length){lst=null;say('File not found.','There is no picture on the drive.')}return}
 const name=(f,s='NEW_FILE')=>ed={pic:G2?32:45,t:'Save File Name',s:[...s.padEnd(8,' ')],i:0,f:n=>{n=(n||'NEW_FILE')+'.V08';if(drive.v08.some(x=>x.n==n))return say('File exists.','Choose another name, or use Save.');say(EXE,'Saves all 64 memories as '+n+'.',()=>f(n))}};
 if(o.n=='Save As')return name(n=>{drive.v08.push({n,j:JSON.stringify(mems)});note=n+' is on the drive. It holds all memories.'});
 if(!drive.v08.length)return say('File not found.','There is no .V08 file on the drive yet. Use Save As first.');
 lst={t:o.n,p:G2?32:45,cur:0,rows:drive.v08.map(f=>f.n),what:{Load:'Replaces all memories in the unit.',Save:'Saves over this file.',Delete:'Removes this file from the drive.'}[o.n],pick:n=>say(EXE,o.n+': '+n,()=>{const f=drive.v08.find(x=>x.n==n);if(o.n=='Load'){for(const k in mems)delete mems[k];Object.assign(mems,JSON.parse(f.j));note='The memories come from the file now. Call one up with a MEMORY button.'}else if(o.n=='Save'){f.j=JSON.stringify(mems);note='The file is replaced.'}else{drive.v08=drive.v08.filter(x=>x!=f);note='The file is gone.'}lst=null})}}
const clamp=(a,b,v)=>Math.round(Math.max(a,Math.min(b,v))*100)/100;
const CS=[...' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-.'];
function turn(d){if(ask)return;if(ed){const i=Math.max(0,CS.indexOf(ed.s[ed.i]));ed.s[ed.i]=CS[(i+d+CS.length)%CS.length];return}if(!m||lst)return;const {id}=top(),o=cur();if(he)d*=10;
 if(o.t=='opt'){const i=o.o.indexOf(String(raw(id,o))),j=Math.max(0,Math.min(o.o.length-1,i+Math.sign(d)*(i<0?1:1)));if(o.o.length>1&&j!=i)set(id,o,o.o[j])}else if(o.t=='range')set(id,o,clamp(o.min,o.max,raw(id,o)+d*o.step));else if(o.t!='text')note='This line opens or runs with ENTER.'}
function set(id,o,v){const k=id+'|'+o.n;
 if(k=='sys|HDCP'){const f=()=>{val[k]=v;sync()};return v=='ON'?say('DVI output will be continued. Others will be stopped. Push ENTER to execute.','SDI OUT, SD OUT and RGB/COMPONENT OUT then give no picture.',f):say('Signal with HDCP cannot be input. Push ENTER to execute.','',f)}
 if(k=='fade|Mode'&&v!='Fade to Background'&&look('in','Ch.10')!='Background')return say('Select [Background] for [Input Ch.10] at first.','This choice needs channel 10 on Background.');
 if(k=='in|Ch.10'&&v!='Background'&&look('fade','Mode')!='Fade to Background')return say('Select [Fade to Background] in [Output Fade] at first.','Channel 10 cannot show a still while OUTPUT FADE uses that memory.');
 if(k=='key|Mode'&&v=='External Key'&&(S.dp||S.dg))return say('Turn off [DSK].','External Key and DSK do not work together.');
 if(k=='out|Source Assign: Composite')return put('out','Source Assign: RGB/Component',v);
 if(k=='pp|Status'||k=='key|Status'){const q=k[0]=='p'?'pp':'kk';if(v=='OFF')S[q]=0;else S[q]=S[q]||(q=='pp'?lastP:1);if(v!='OFF'){S.fs=+(v=='PGM');S.fa=S.fs}else if(!S.pp&&!S.kk)S.fs=S.fa=0;return}
 if(k=='dsk|PGM Output')return dskOn(+(v=='ON'));if(k=='dsk|PVW Output'){if(dskOK())S.dp=+(v=='ON');return}
 if(k=='trn|Wipe Pattern'){S.wp=v=='MIX'?8:+v;return}val[k]=v;if(k=='out|AUX Source'&&/^Input/.test(v))dskOff();if(k=='sys|Panel Operation')panel();sync()}
function exit(){if(he&&m&&!ask&&!ed&&!lst){const {id}=top(),o=cur();if(o.t=='opt'||o.t=='range'){if(o.def==null)return note='The manual does not print a factory setting for this line.';if(LIVE[id+'|'+o.n])set(id,o,o.def);else{delete val[id+'|'+o.n];if(o.n=='Panel Operation')panel();sync()}note='Holding ENTER and pressing EXIT puts the factory setting back.'}return}
 if(ask){ask=null;return}if(ed){ed=null;return}if(lst){lst=null;return}if(!m)return;m.pop();if(!m.length)close_()}
function close_(){m=ask=ed=lst=null;if(on_('sys','Auto Memory'))mems['1-1']=snap()}
function move(a){if(ask)return;if(!G2&&m&&on_('sys','Auto Memory'))mems['1-1']=snap();if(ed){const e=ed;if(a=='lf')e.i=Math.max(0,e.i-1);if(a=='rt')e.i=Math.min(7,e.i+1);if(a=='up'){e.s.splice(e.i,0,' ');e.s.length=8}if(a=='dn'){e.s.splice(e.i,1);e.s.push(' ')}return}
 if(lst){lst.cur=Math.max(0,Math.min(lst.rows.length-1,lst.cur+(a=='up'?-1:a=='dn'?1:0)));return}if(!m){note='These buttons work in the menu. Press MENU first.';return}const t=top(),s=plan(t.id);cur();if(a=='up'||a=='dn')t.cur=Math.max(0,Math.min(s[t.pg].os.length-1,t.cur+(a=='up'?-1:1)));else{const p=Math.max(0,Math.min(s.length-1,t.pg+(a=='lf'?-1:1)));if(p!=t.pg){t.pg=p;t.cur=0}}}

/* ---------- what the settings do ---------- */
const g3=(id,k)=>`rgb(${['Red','Green','Blue'].map(c=>look(id,k+': '+c)).join(',')})`;
const srcOf=n=>{let c=n;while(c>1&&c!=5&&look('in','Ch.'+c)=='Shared Input')c--;return c};
const KT=t=>/White/.test(t)?'W':/Black/.test(t)?'K':'C';
function sync(){S.ad=Array.from({length:11},(_,i)=>i&&i<9?[look('in.'+i,'Scaling: Zoom')/100,look('in.'+i,'Scaling: Position H')/1920,look('in.'+i,'Scaling: Position V')/1080]:[1,0,0]);S.oz=[look('out.m','Scaling: Zoom')/100,look('out.m','Scaling: Position H')/1920,look('out.m','Scaling: Position V')/1080];
 S.xp=N(10,i=>{const v=look('xp','Cross-point '+i);return v=='None'?0:+v.slice(3)});S.wn=N(7,i=>[look('trn.'+i,'Pattern'),+(look('trn.'+i,'Direction')=='Reverse'),look('trn.'+i,'Border: Width'),g3('trn.'+i,'Border')]);
 const p='pp.'+(S.pp||lastP),g=n=>look(p,n),ct=g('PinP: Cropping Type'),ar={'4:3':4/3,'5:4':1.25,'16:9':16/9}[ct],cr=ct=='Manual'?[Math.max(.02,1+g('PinP: Manual Cropping H')/2000),Math.max(.02,1+g('PinP: Manual Cropping V')/2000)]:ar?[ar/(16/9),1]:[1,1];S.pn=[Math.max(.01,g('PinP: Size')/100),g('PinP: Position H')/100,g('PinP: Position V')/100,g('Border: Width'),g3(p,'Border'),cr,g('View: Size')/100,g('View: Position H')/1920,g('View: Position V')/1080];
 S.kt=look('key','Mode')=='Self Key'?KT(look('key','Type')):'E';S.kl=look('key','Level');S.k1=S.kl/255;S.g1=look('key','Gain')/255;S.dt=KT(look('dsk','Type'));S.dl=look('dsk','Level');S.k2=S.dl/255;S.g2=look('dsk','Gain')/255;S.dc=look('dsk','Source Channel');
 S.as=look('out','AUX Source');S.ax=/^Input/.test(S.as)?+S.as.slice(9):0;S.s10=+(look('in','Ch.10')=='Still Image');S.s9=look('in.9','Still Image Memory No.');S.sn=look('in.10','Still Image Memory No.');S.bg=g3('in.10','Color');S.fm=look('fade','Mode');S.fc=g3('fade','Color Setting');S.fi=look('fade','Still Image Memory No.');
 S.ind=+on_('lab','Indicate');S.lb={PVW:look('lab','Label: PVW'),PGM:look('lab','Label: PGM')};for(let c=1;c<11;c++){const v=look('in','Ch.'+c),t=c==9?'Still Image':c==10?v:v=='Shared Input'?v:c<5?(v=='Composite'?v:'SDI'):v=='RGB/Component'?v:'DVI-I';S.lb[c]=look('lab',`Label: Ch.${c} ${t}`)}
 S.hd=+on_('sys','HDCP');const F=look('out','Format: Main');S.fmt=/^480i/.test(F)?'SD':/^(480p|720|1080)/.test(F)?'HD':'RGB';S.rx=+(look('sys','Reference')!='Internal');S.tm=segText();S.mp=+(look('sys','Menu Position')=='Right');S.tp=look('sys','Test Pattern');S.ab=+(look('sys','Panel Operation')=='A/B');S.sh=N(8,srcOf)}

/* ---------- switching ---------- */
var raf=0,anim=[],fe=1,wait=0;
const ease=(id,d,f,end)=>{anim=anim.filter(a=>a.id!=id);if(d<=0){f(1);end?.();return}anim.push({id,t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>60||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const eff=()=>S.pp||S.kk;
function panel(){S.ab=+(look('sys','Panel Operation')=='A/B');stop_();if(S.ab){const d=S.fp>.5?0:1;if(d!=S.sd){S.sd=d}}else S.sd=0;fe=Math.round(S.fp);wait=0}
function stop_(){anim=anim.filter(a=>a.id=='fade');S.tr=0;S.t=0;S.fa=S.fs?1:0;S.dv=S.dg}
function done(){S.tr=0;if(eff()){S.fs=1-S.fs;S.fa=S.fs}else{[S.hi,S.lo]=[S.lo,S.hi];if(S.ab)S.sd=1-S.sd}S.t=0}
const prog=p=>{if(eff())S.fa=S.fs?1-p:p;else S.t=p};
function auto(){if(S.tr==2)return;const p0=S.tr==1?(eff()?S.fs?1-S.fa:S.fa:S.t):0,w=S.tr==1;S.tr=2;ease('tr',secs()*(1-p0),q=>prog(p0+(1-p0)*q),()=>{done();if(w||S.ab)wait=1;checkWait()})}
function cut(){anim=anim.filter(a=>a.id!='tr');const w=S.tr==1;done();if(w||S.ab)wait=1;checkWait()}
/* the fader does nothing until it is where the output is */
function checkWait(){if(!wait)return;const E=S.ab?(S.sd?0:1):null;if((S.fp==0||S.fp==1)&&(E==null||S.fp==E)){wait=0;fe=S.fp}}
function fader(v){S.fp=v;if(S.tr==2)return;if(wait){checkWait();if(wait)note='The fader does nothing until it stands where the output is. Move it all the way.';return}const p=Math.abs(v-fe);if(p>=.999){prog(1);S.tr=1;done();fe=v>.5?1:0}else{S.tr=p>0?1:0;prog(p)}}
function bus(up,b){if(!S.xp[b-1]){note='This button has no channel: it is set to None under Cross-point Assign.';return}const out=up!=S.sd;if(S.tr==2)stop_();if(out){S.hi=b;note=S.ab||up?'You pressed the row that is on the output, so the picture changed at once.':''}else S.lo=b;
 if(!V8.st(S).st[S.s9-1]&&S.xp[b-1]==9)note='Channel 9 has no still picture yet, so it is black. Load or capture one in the System menu.'}
const dskOK=()=>{if(S.ax){note='DSK does not work while an input channel goes to the AUX bus. Set AUX Source in the Output menu to something else.';return 0}if(look('key','Mode')=='External Key'){note='DSK does not work with External Key.';return 0}return 1},dskOff=()=>{if(S.dp||S.dg)note='An input channel on the AUX bus switches DSK off.';S.dp=S.dg=S.dv=0};
function dskOn(v){if(v&&!dskOK())return;S.dg=v;const a=S.dv;ease('dsk',secs(),q=>S.dv=a+(v-a)*q)}
function comp(k,i){if(k=='pp'){if(S.pp==i)S.pp=0;else{S.pp=lastP=i}}else S.kk=1-S.kk;if(S.tr)stop_();if(!eff())S.fs=S.fa=0;sync();if(eff()&&!S.fs)note='Green: you see it only in the preview, PVW. Press AUTO or CUT to put it on the output.'}
function fadeB(){const T=look('fade','Time');if(S.fm=='Output Freeze'){S.fz=S.fz?null:JSON.parse(JSON.stringify({...S,fz:null}));note=S.fz?'The output stands still. Press again to go on.':'';return}const to=S.oa>.5||S.fd_==0&&S.ob?0:1,a=S.oa;S.fd_=to;S.ob=1;ease('fade',T,q=>S.oa=a+(to-a)*q,()=>S.ob=0)}
function mem(i){if(S.mb){S.bank=i;S.mb=0;note=`Bank ${i} is chosen. Now press the number of the memory.`;return}const k=S.bank+'-'+i;if(S.ms){S.ms=0;if(on_('sys','Memory Protect'))return note='Nothing is saved: Memory Protect is ON in the System menu.';S.mem=i;mems[k]=snap();note=`Saved in memory ${k}.`;return}
 if(!mems[k])return note=`You have not saved memory ${k} here yet. Press STORE and then a number to save one. What the factory memories hold is not in the manual.`;const go=()=>{load(mems[k]);S.mem=i;if(on_('sys','Auto Memory'))mems['1-1']=snap()};
 if(on_('sys','Memory Switch Fade')){const T=look('fade','Time');S.ob=1;ease('fade',T,q=>S.oa=q,()=>{go();ease('fade',T,q=>S.oa=1-q,()=>S.ob=0)})}else go();note=`Memory ${k} is called up.`}
const TG=()=>S.ct==1?['in.'+S.xp[S.lo-1],'Scaling: Zoom','Scaling: ']:S.ct==2?['out.m','Scaling: Zoom','Scaling: ']:S.ct==3?['pp.'+(S.pp||lastP),'PinP: Size','PinP: ']:null;
function scale(z,x,y){const t=TG();if(!t)return note='Press CONTROL first, to choose what you move: INPUT, OUTPUT or PinP.';if(/^in\.(9|10|0)$/.test(t[0])&&z)return note='This channel has no size setting.';if(t[0]=='in.0')return;const pre=/^in\.(9|10)$/.test(t[0])?'':t[2],st=S.ct==3?1:20,ad=(n,d)=>{const o=it(t[0],n);put(t[0],n,clamp(o.min,o.max,raw(t[0],o)+d))};if(z)ad(t[1],z*(S.ct==3?2:5));if(x)ad(pre+'Position H',x*st);if(y)ad(pre+'Position V',y*st);sync();
 note=S.ct==3?(S.pp?'':'Nothing to see yet: switch on a PinP button first.'):S.ct==1?'You change the picture that comes next. Look at PVW.':'You change the whole output picture.'}
function act(a){note='';let q;if(a=='power'){S.pw=1-S.pw;close_();anim=[];S.ob=S.oa=0;S.fz=null;S.mb=S.ms=0;if(S.pw&&mems['1-1']){load(mems['1-1']);S.bank=S.mem=1}note=S.pw?'After switching on, the unit loads memory 1-1.':'The power is off.';return post()}
 if((q=/^sig:(\d)$/.exec(a))){sig[q[1]]=sig[q[1]]=='D'?'A':'D';S.sg={...sig};note=`The SIGNAL switch of input ${q[1]} is at DVI-${sig[q[1]]}. The Input menu shows ${sig[q[1]]=='A'?'DVI-A, for analog':'DVI-D/HDMI, for digital'}.`;return post()}
 if((q=/^sl:fp=(.*)$/.exec(a))){const v=Math.max(0,Math.min(1,+q[1]));if(S.pw)fader(v);else S.fp=v;return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(hm&&!/^hold/.test(a)){hm=0;if(a=='lf'||a=='rt'){put('sys','Menu Position',a=='lf'?'Left':'Right');sync();if(!m)open_('main');note='MENU with the left or right CURSOR button moves the menu to the other side.';return post()}
  if((q=/^l(\d+)$/.exec(a))&&!m){const c=S.xp[q[1]-1];if(c&&c<9){const o=it('in','Ch.'+c),i=o.o.indexOf(raw('in',o));put('in','Ch.'+c,o.o[(i+1)%o.o.length]);sync();note=`Channel ${c} now uses ${sh('in',o)}.`}else if(c){const id=c==10&&S.s10?'in.10':c==9?'in.9':null;if(c==10&&!S.s10){put('in','Ch.10','Still Image')}else{const n=look(id,'Still Image Memory No.');put(id,'Still Image Memory No.',n%16+1)}sync();note=`Channel ${c} shows still picture ${c==9?S.s9:S.sn}.`}return post()}note='The manual lists nothing for MENU with this control.';return post()}
 if(a=='hold:m'){hm=1-hm;note=hm?'MENU is held down. Now press CURSOR left or right to move the menu, or, with the menu closed, a button of the PST/EFFECT row to step through the sources of that channel.':''}
 else if(a=='hold:e'){he=1-he;note=he?'ENTER is held down. VALUE now takes large steps, and EXIT puts the factory setting back.':''}
 else if((q=/^([ul])(\d+)$/.exec(a)))bus(q[1]=='u'?1:0,+q[2]);
 else if((q=/^a(\d+)$/.exec(a))){if(!G2){note='These are lights, not buttons. Choose the channel for the AUX bus with AUX Source in the Output menu.';return post()}dskOff();put('out','AUX Source','Input Ch.'+q[1]);sync();note=`Channel ${q[1]} goes to the AUX bus.${note?' '+note:' DSK cannot be used now.'}`}
 else if((q=/^m(\d)$/.exec(a)))mem(+q[1]);else if(a=='bank'){S.mb=1-S.mb;if(S.mb)note='Choose a bank with 1 to 8.'}else if(a=='store'){S.ms=1-S.ms;if(S.ms)note='Press the number where you want to save. Press BANK first for another bank.'}
 else if((q=/^p(\d)$/.exec(a)))comp('pp',+q[1]);else if(a=='kon')comp('kk');else if(a=='dpv'){if(S.dp||dskOK())S.dp=1-S.dp}else if(a=='dsk')dskOn(1-S.dg);
 else if((q=/^w(\d)$/.exec(a)))S.wp=+q[1];else if(a=='cut')cut();else if(a=='auto')auto();else if(a=='fade')fadeB();
 else if(a=='ctl')S.ct=(S.ct+1)%4;else if((q=/^sz:(-?\d)$/.exec(a)))scale(+q[1],0,0);else if((q=/^js:(-?\d):(-?\d)$/.exec(a)))scale(0,+q[1],+q[2]);
 else if((q=/^tm:(-?\d)$/.exec(a))){put('trn','Time',clamp(0,10,secs()+q[1]*.1));sync()}
 else if((q=/^sl:([kg])([12])=(.*)$/.exec(a))){put(q[2]=='1'?'key':'dsk',q[1]=='k'?'Level':'Gain',Math.round(Math.max(0,Math.min(1,+q[3]))*255));sync()}
 else if((q=/^kn:([kg])([12]):(.*)$/.exec(a)))return act(`sl:${q[1]}${q[2]}=${Math.max(0,Math.min(1,S[q[1]+q[2]]+ +q[3]))}`);
 else if(a=='menu'){if(m)close_();else open_('main')}else if(a=='enter')enter();else if(a=='exit')exit();else if(/^(up|dn|lf|rt)$/.test(a))move(a);else if((q=/^v:(-?\d)$/.exec(a)))turn(+q[1]);
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id||o.sub==id));
function go(s){const i=s.indexOf('/'),id=i<0?s:s.slice(0,i),n=i<0?null:s.slice(i+1);ask=ed=lst=null;note='';const o=n&&it(id,n);if(o&&!met(o)){put(o.when[0],o.when[1],o.when[2][0]);sync()}
 const path=[id];let p;while(path[0]!='main'&&(p=parent_(path[0])))path.unshift(p);const at=(q,f)=>{const s=plan(q);for(let pg=0;pg<s.length;pg++){const c=s[pg].os.findIndex(f);if(c>=0)return {id:q,pg,cur:c}}return {id:q,pg:0,cur:0}};m=path.map((q,k)=>at(q,x=>k<path.length-1?x.to==path[k+1]||x.sub==path[k+1]:x==o))}

/* ---------- drawing and messages ---------- */
function menu(){if(!m)return null;if(ed?.pic)return {title:ed.lab?'Multi-view Label ▸ '+ed.t:'Save File Name',p:ed.pic,rows:[{},{c:[['"',9],...ed.s.map((c,i)=>[c==' '&&i==ed.i?' ':c,10+i,i==ed.i]),[ed.lab?'"':'.V08"',18]]},{},{},...[['▲','Insert'],['▼','Delete'],['◀','Cursor Left'],['▶','Cursor Right']].map(([a,b])=>({c:[[a,9],[':',11],[b,13]]})),{c:[['VALUE',5],[':',11],['Character Select',13]]},{c:[['ENTER',5],[':',11],['Execute',13]]},{c:[['EXIT',6],[':',11],['Cancel',13]]}]};
 if(ed||lst)return null;const t=top(),s=plan(t.id),o=cur(),g=s[t.pg];if(g.list)return null;const sel=x=>x==o,id=t.id;
 return {title:page(id).n,p:g.p,l:t.pg>0,r:t.pg<s.length-1&&(id!='sys'||t.pg<(G2?2:1))&&id!='key'&&id!='fade'&&(G2||id!='out'),e:!!o.sub||id=='sys'&&t.pg==(G2?2:1)||!G2&&id=='cap',msg:!G2&&ask?.t==EXE?EXE:0,rows:g.r.map(r=>r.k?{c:r.k.flatMap(q=>[[q.l,q.col],[sh(id,q.o),q.col+q.l.length,sel(q.o)]])}:r.c?{c:r.c}:r.o?{t:r.bare?'':r.t,ind:r.ind,v:sh(id,r.o,undefined,1),cur:sel(r.o),sel:/^Source Assign/.test(r.o.n)?raw(id,r.o).length:undefined}:{t:r.t,ind:r.ind,v:r.ch==9?'Memory No. '+S.s9:r.ch==10?S.s10?'Memory No. '+S.sn:['R','G','B'].map((c,i)=>c+':'+String(look('in.10','Color: '+['Red','Green','Blue'][i])).padStart(3,' ')).join(' '):r.v})}}
function list(){const el=$('#list');let h='';
 if(ask&&!G2&&ask.t==EXE&&menu())h='';
 else if(ask)h=`<b>${esc(ask.t)}</b><p>The unit shows this message. The manual gives its words, not its look.</p>`;
 else if(ed&&!ed.pic)h=`<b>Name: ${esc(ed.t)}</b><p class="nm">${ed.s.map((c,i)=>`<i class="${i==ed.i?'on':''}">${esc(c==' '?'\u00a0':c)}</i>`).join('')}</p><p>VALUE changes the letter, ◀ and ▶ move, ▲ inserts, ▼ deletes. ENTER keeps the name, EXIT cancels.${G2?' The MK II manual does not picture this page.':''}</p>`;
 else if(lst)h=`<b>${esc(lst.t)}</b><p>The manual does not picture this list. ${esc(lst.what)}</p>${lst.rows.map((r,i)=>`<button data-f="${i}" class="${i==lst.cur?'on':''}"><span>${esc(r)}</span></button>`).join('')}`;
 else if(m&&!ed){const t=top(),s=plan(t.id),o=cur(),g=s[t.pg];if(g.list){const more=t.pg>0;h=`<b>${esc(page(t.id).n)}${more?', other lines':''}</b><p>${more?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${g.os.map((x,j)=>`<button data-r="${j}" class="${x==o?'on':''}"><span>${esc(x.n.replace(' (External)',''))}</span><span>${esc(sh(t.id,x))}</span></button>`).join('')}`}}
 el.hidden=!h;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('button.on');el.scrollTop=on?Math.max(0,on.offsetTop-el.offsetTop-160):0}}
const pgl=p=>[].concat(p).filter(Boolean).map(p=>`<a href="${p>100?RM:OM}#page=${p>100?p-100:p}" target="_blank" rel="noopener">${p>100?'Reference Manual':'Owner’s Manual'} page ${p>100?p-100:p}</a>`).join(' '),cx=$('#c').getContext('2d'),mx=$('#mc').getContext('2d'),sx=$('#sg').getContext('2d');
function why(){let h=note?`<p>${esc(note)}</p>`:'';
 if(ask)h+=`<b>${esc(ask.t)}</b><p>${esc(ask.w||'')}</p><p class="o">${ask.f?'ENTER goes on, EXIT cancels.':'Press ENTER or EXIT to close it.'}</p>${pgl(G2?113:!m||ask.t!=EXE?119:[50,119])}`;
 else if(lst)h+=`<b>${esc(lst.rows[lst.cur]||'')}</b><p class="o">▲ and ▼ choose, ENTER confirms, EXIT goes back.</p>${pgl(lst.p)}`;
 else if(m&&!ed){const o=cur(),id=top().id,t=M.opts(o),s=plan(id)[top().pg];h+=`<b>${esc(o.n.replace(' (External)',''))}</b><p>${esc(o.what)}</p>${t?`<p class="o">${esc(t)}${o.def==null&&o.st!=null?G2?' Here it starts as in the pictures: DSK Source.':` The practice panel starts at ${o.t=='opt'?o.st:M.fmt(o,o.st)}.`:''}</p>`:''}<p class="o">${o.t=='opt'&&o.o.length>1||o.t=='range'?'VALUE changes it.':''}${o.sub?' ENTER opens more settings.':o.t=='enter'?'ENTER opens it.':''}</p>${pgl([...new Set([o.p,...[].concat(s.p||[])])])}`}
 else if(ed)h+=`<b>Type a name</b><p class="o">VALUE changes the letter. ENTER is ready.</p>${pgl(ed.pic||(G2?111:42))}`;
 else if(!note)h=`<b>Practice panel</b><p>Choose the next picture in the PST/EFFECT row and press AUTO or CUT. Or press MENU.</p>${pgl(G2?[8,22,23]:[14,31,32])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){S.mo=+!!m;S.cap=m&&top().id=='cap'?look('cap','Source Bus'):0;const L=V8.lights(S),q=c=>Array.isArray(c)?c[bl]:c;document.querySelectorAll('[data-l]').forEach(b=>{const c=q(L[b.dataset.l]);b.style.borderColor=c;b.style.color=c==V8.C.off?'#e4e8e9':c});document.querySelectorAll('[data-i]').forEach(b=>b.style.background=q(L[b.dataset.i]));document.querySelectorAll('[data-s]').forEach(e=>e.value=S[e.dataset.s]);
 for(const [k,v] of [['m',hm],['e',he]])document.querySelector(`[data-a="hold:${k}"]`).className=v?'b hd':'b';const p=S.pw?menu():null;V8.multi(cx,1280,720,S,p);$('#mw').hidden=!p;if(p)V8.menu(mx,0,0,880,MH,p);V8.seg(sx,177,89,S.tm,S.pw);list();why();
 parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl,M:p})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V8.lights(S)).some(Array.isArray))post()},350);
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f&&lst){lst.cur=+f.dataset.f;enter();return post()}const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;top().cur=k;note='';if(same||/^(enter|exec|list|text)$/.test(cur().t))enter();return post()}const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* hold VALUE, SIZE, TIME or the joystick to go on */
let ht;document.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a||'';clearTimeout(ht);if(/^(v|sz|js|tm):/.test(a)){const r=()=>{act(a);ht=setTimeout(r,110)};ht=setTimeout(r,500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('input',e=>{const s=e.target.dataset?.s;if(s)act('sl:'+s+'='+e.target.value)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
sync();S.sg={...sig};document.fonts?.ready.then(post);document.fonts?.load?.('600 24px "M PLUS 1 Code"').then(post);post();window.__sim={S,act,go,post,val,menu,plan,look,mems,drive,get m(){return m},get note(){return note},get ask(){return ask},get ed(){return ed},get lst(){return lst}};
}
