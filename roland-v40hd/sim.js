/* V-40HD practice panel: a working copy of the switching, the inset, DSK, the memories and the whole menu. */
{
const S=V40.start(),M=V40M,PG=M.pages,$=s=>document.querySelector(s),OM='https://static.roland.com/assets/media/pdf/V-40HD_e05_W.pdf';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
const K=(a,t,l=a)=>`<button class="k" data-a="${a}" data-l="${l}">${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,G=(h,b,c='')=>`<div class="g ${c}"><h3>${h}</h3><div>${b}</div></div>`;
const sl=(id,n,v,s=.01)=>`<label><span>${n}</span><input type="range" data-s="${id}" min="0" max="1" step="${s}" value="${v}" aria-label="${n}"></label>`,lp=(l,t)=>`<span class="lp"><i data-i="${l}"></i>${t}</span>`,five=(p,h)=>`<div class="g"><h3>${h}</h3><div class="five">${N(5,i=>K(p+i,i<5?i:'BACK\u00adGROUND')).join('')}</div></div>`;
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>Preview monitor on PVW OUT. The coloured drawings stand in for your pictures.</p><canvas id="c" width="1280" height="720" role="img" aria-label="Preview monitor"></canvas></div><div class="mon"><p>What the audience sees: OUTPUT 1</p><canvas id="o" width="960" height="540" role="img" aria-label="Output 1"></canvas></div></div>
${G('PVW, view of the preview monitor',['INPUT','PST','PGM','DSK'].map((n,i)=>K('v'+(i+1),n)).join(''))}
<div class="ctl">${K('menu','MENU')}${K('lf','◀')}${K('up','▲')}${K('dn','▼')}${K('rt','▶')}${K('exit','EXIT')}${K('enter','ENTER')}${B('v:-1','VALUE −','Turn VALUE left')}${B('v:1','VALUE +','Turn VALUE right')}</div>
<div class="ctl thr">${B('hold:m','Hold MENU')}${B('hold:e','Hold ENTER')}${B('all','ENTER + EXIT, 3 s')}</div>
<div class="mon" id="mw" hidden><p>The menu, enlarged. On the unit it lies over the preview.</p><canvas id="mc" width="880" height="744" role="img" aria-label="Menu page"></canvas></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3>Connector of the channel, and INPUT STATUS</h3><div>${K('qhd','HDMI')}${K('qrgb','RGB/COMPONENT')}${K('qcmp','COMPOSITE')}</div><div class="lights">${N(5,i=>lp('a'+i,i<5?i:'BACKGROUND')).join('')}</div></div>
${five('u','A-BUS / PGM')}${five('l','B-BUS / PST')}
<div class="two">${G('PinP',N(4,i=>K('p'+i,i)).join(''))}${G('WIPE PATTERN',K('w1','1')+K('w2','2')+K('w3','CUT')+K('w4','MIX'))}
${G('&nbsp;',K('auto','AUTO')+K('fade','OUTPUT FADE'))}${sl('fp','Video fader, right = towards the back',1)}
${G('DSK',K('dsk','DSK AUTO'))}${sl('k2','DSK KEY LEVEL',.13)}</div>
<div class="two"><div class="g"><h3>SCALING</h3><div>${K('ctl','CONTROL')}<span class="lps">${lp('i0','INPUT')}${lp('i1','OUTPUT')}${lp('i2','PinP')}</span>${B('sz:-1','SIZE −')}${B('sz:1','SIZE +')}</div><div>${B('js:-1:0','◀','Joystick left')}${B('js:0:-1','▲','Joystick up')}${B('js:0:1','▼','Joystick down')}${B('js:1:0','▶','Joystick right')}</div></div><div class="g"><h3>TRANSITION time</h3><div>${B('tm:-1','−','Shorter')}<canvas id="sg" width="177" height="89" role="img" aria-label="Transition time"></canvas>${B('tm:1','+','Longer')}</div></div></div>
<div class="g"><h3>MEMORY</h3><div class="sev">${N(5,i=>K('m'+i,i)).join('')}${K('bank','BANK')}${K('store','STORE')}</div></div>
<div class="ln"><div class="g"><h3>OUTPUT</h3><div>${K('fmt','FORMAT')}</div></div><div class="lights">${lp('osd','SD')}${lp('ohd','HD')}${lp('orgb','RGB')}${lp('hdcp','HDCP')}</div></div>`;
const MH=744;

/* ---------- menu ---------- */
const val={},mems={},drive={v04:[]};let m=null,ask=null,ed=null,lst=null,note='',hm=0,he=0,lastP=1;
const MAIN={id:'main',n:'Setup',p:11,items:M.cats.map(c=>({n:PG[c].n,l:PG[c].n,what:PG[c].what,p:PG[c].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},WPN=['','1','2','CUT','MIX'];
const LIVE={'pp|Status':()=>S.pp?S.fs?'PGM':'PVW':'OFF','dsk|PGM Output':()=>S.dg?'ON':'OFF','trn|Wipe Pattern':()=>WPN[S.wp]};
const raw=(id,o)=>{const k=id+'|'+o.n;return LIVE[k]?LIVE[k]():val[k]??o.st??o.def??null},look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[id+'|'+n]=v},on_=(id,n)=>look(id,n)=='ON';
const top=()=>m.at(-1),met=o=>!o.when||o.when[2].includes(String(look(o.when[0],o.when[1])));
function plan(id){const P=page(id),f=id=='main'?()=>[{p:11,r:P.items.map(o=>o.n)}]:V40PIC[id],used=new Set;
 const get=x=>{const o=P.items.find(y=>y.n==x);if(!o)throw Error('layout '+id+' '+x);used.add(o);return o};
 const segs=(f?f(n=>look(id,n)):[]).map(q=>({p:q.p,T:q.T,r:q.r.flatMap(x=>{if(!x)return [{}];if(x[0]=='=')return [{t:x.slice(1)}];if(x=='VER')return [{v:'V-40HD  Version 1.05'}];if(x=='BG')return [{t:'Background',o:get('Background'),bg:1}];if(x=='OF')return [{t:'HDMI,RGB/Component',ind:1,o:get('HDMI/RGB Component')},{o:get('HDMI/RGB Component'),size:1}];if(x.startsWith('IN ')){const n=x.slice(3);return [{t:'Ch.'+n,sig:+n},{o:get('Ch.'+n)}]}
  let ind=0;while(x[0]=='>'){ind++;x=x.slice(1)}const h=x.indexOf('#'),o=get(h<0?x:x.slice(h+1));return [{t:h<0?o.l:x.slice(0,h),o,ind}]})}));
 segs.forEach(s=>s.os=[...new Set(s.r.flatMap(r=>r.o?[r.o]:[]))]);
 const rest=P.items.filter(o=>!used.has(o)&&met(o));if(rest.length)segs.push({list:1,os:rest});return segs}
const cur=()=>{const s=plan(top().id),t=top();t.pg=Math.min(t.pg,s.length-1);t.cur=Math.min(t.cur,s[t.pg].os.length-1);return s[t.pg].os[t.cur]};
const fr50=()=>look('sys','Frame Rate')=='50Hz',FM=v=>fr50()?v.replace('480','576'):v,small=v=>FM(v).replace('4:3','|').replace('16:9','~');
/* size of every output format, page 25 */
const SIZE={480:'720x480',720:'1280x720',1080:'1920x1080',VGA:'640x480',SVGA:'800x600',XGA:'1024x768',WXGA:'1280x768',FWXGA:'1366x768',SXGA:'1280x1024','SXGA+':'1400x1050',UXGA:'1600x1200',WUXGA:'1920x1200'};
const pad=(a,b)=>a.padStart(4,' ')+'X'+b.padStart(4,' '),size=v=>{const k=(/^\d+/.exec(v)||[v])[0];let [a,b]=SIZE[k].split('x');const vid=/^\d/.test(v);if(k=='480'&&fr50())b='576';const hz=vid?fr50()?'50.00':'59.94':fr50()&&!/UXGA/.test(v)?'75.00':'60.00';return '('+pad(a,b)+'@'+hz+(/^\d+i/i.test(v)?'i':'p')+')'};
const cls=v=>/^480i/.test(v)?'SD':/^\d/.test(v)?'HD':'RGB',sigT=n=>S.sc[n-1]?`1920x1080@${fr50()?'50.00':'59.94'}p`:'No Signal';
const sh=(id,o,v=raw(id,o),px)=>{if(o.n=='Background'&&px)return ['Red','Green','Blue'].map((c,i)=>'RGB'[i]+':'+String(bgv(c)).padStart(3,' ')).join(' ');if(o.t=='enter'||o.t=='list')return 'Enter';if(o.t=='exec')return 'Execute';if(o.t=='text')return `"${v}"`;if(id=='trn'&&o.n=='Time')return tmText();
 if(id=='out'&&o.n=='Composite Format'){const q=(px?small:FM)(v);return `${fr50()?'PAL':'NTSC'}(${q})`}if(id=='out'&&/^HDMI/.test(o.n))return (px?small:FM)(v);return M.fmt(o,v)};
const bgv=c=>Math.max(0,16+look('in.bg','Color Setting: '+c));
const secs=()=>+look('trn','Time');function tmText(){const t=secs(),u=look('trn','Unit'),f=fr50()?25:30;return u=='Seconds'?t.toFixed(1)+'s':u=='Frames'?Math.round(t*f)+'f':`${Math.floor(t+1e-6)}s${Math.round((t%1)*f)%f}f`}
const segText=()=>{const t=secs(),u=look('trn','Unit'),f=fr50()?25:30;return u=='Seconds'?t.toFixed(1):u=='Frames'?String(Math.round(t*f)):`${Math.floor(t+1e-6)}.${String(Math.round((t%1)*f)%f).padStart(2,'0')}`};
const open_=id=>{(m=m||[]).push({id,cur:0,pg:0})};
/* a message of the unit. The manual gives the words, not the look. f runs after ENTER */
const say=(t,w,f,p)=>{ask={t,w,f,p}};
const EXE='Push ENTER to execute';
function enter(){if(ask){const q=ask;ask=null;q.f?.();return}if(ed){const e=ed;ed=null;e.f(e.s.join('').trim());return}if(lst){const r=lst.rows[lst.cur];if(r)lst.pick(r);return}if(!m)return;const {id}=top(),o=cur();
 if(o.t=='enter')open_(o.to);else if(o.sub)open_(o.sub);else if(o.t=='exec')exec(id,o);else if(o.t=='list')files(id,o);else if(o.t=='text')ed={lab:1,t:o.l,s:[...String(raw(id,o)).slice(0,8).padEnd(8,' ')],i:0,f:s=>{put(id,o.n,s||o.def);note='The new name shows after you leave the menu.'}}}
function exec(id,o){if(/Format/.test(o.n))return say(EXE,'Erases everything on the USB flash drive.',()=>{drive.v04=[];note='The drive is empty and ready for this unit.'},[41,51]);
 if(/Fader/.test(o.n))return say('Set at upper position and push ENTER.','Move the fader all the way to the back.',()=>say('Set at lower position and push ENTER.','Move the fader all the way to the front.',()=>note='The fader is calibrated.',[51,55]),[51,55]);
 if(/Reset/.test(o.n))return say(EXE,'Puts everything back. All memories are lost.',()=>{m=null;reset();note='Everything is back to the factory settings.'},[44]);
 note='The unit now looks for the best settings for the analog signal. There is no analog signal here.'}
function reset(){for(const k in val)delete val[k];for(const k in mems)delete mems[k];stop_();const {fp}=S;Object.assign(S,V40.start(),{fp});for(const k in FF)delete FF[k];fe=Math.round(fp);dirty=0;sync()}
/* the lines that the manual shows in gray on page 50 are not part of a memory */
const COMMON=/^midi\||^sys\|(?!Panel Mode|Test Pattern)/;
const snap=()=>JSON.stringify({v:Object.fromEntries(Object.entries(val).filter(([k])=>!COMMON.test(k))),s:Object.fromEntries(['hi','lo','sd','wp','pp','fs','dg','ct','vw'].map(k=>[k,S[k]]))});
function load(j){const d=JSON.parse(j);stop_();for(const k in val)if(!COMMON.test(k))delete val[k];Object.assign(val,d.v);Object.assign(S,d.s);S.fa=S.fs?1:0;S.dv=S.dg;sync()}
function files(id,o){const name=f=>ed={t:'Save File Name',s:[...'NEW_FILE'],i:0,f:n=>{n=(n||'NEW_FILE')+'.V04';if(drive.v04.some(x=>x.n==n))return say('There is a file with this name already.','This sentence is ours, the manual does not print one. Choose another name, or use Save.');say(EXE,'Saves all 25 memories and the common settings as '+n+'.',()=>f(n),[42])}};
 if(o.n=='Save As')return name(n=>{drive.v04.push({n,j:JSON.stringify(mems)});note=n+' is on the drive. It holds all memories.'});
 if(!drive.v04.length){note='There is no .V04 file on the drive yet. Use Save As first.';return}
 lst={t:o.n,p:[42,51],cur:0,rows:drive.v04.map(f=>f.n),what:{Load:'Replaces the memories in the unit.',Save:'Saves over this file.',Delete:'Removes this file from the drive.'}[o.n],pick:n=>say(EXE,o.n+': '+n,()=>{const f=drive.v04.find(x=>x.n==n);if(o.n=='Load'){for(const k in mems)delete mems[k];Object.assign(mems,JSON.parse(f.j));note='The memories come from the file now. Call one up with a MEMORY button.'}else if(o.n=='Save'){f.j=JSON.stringify(mems);note='The file is replaced.'}else{drive.v04=drive.v04.filter(x=>x!=f);note='The file is gone.'}lst=null},[42])}}
const clamp=(a,b,v)=>Math.round(Math.max(a,Math.min(b,v))*100)/100;
const CS=[...' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-.'];
function turn(d){if(ask)return;if(ed){const i=Math.max(0,CS.indexOf(ed.s[ed.i]));ed.s[ed.i]=CS[(i+d+CS.length)%CS.length];return}if(!m||lst)return;const {id}=top(),o=cur();if(he)d*=10;
 if(o.t=='opt'){const i=o.o.indexOf(String(raw(id,o))),j=Math.max(0,Math.min(o.o.length-1,i+Math.sign(d)*(i<0?1:1)));if(o.o.length<2)note='This format is fixed.';else if(j!=i)set(id,o,o.o[j])}else if(o.t=='range')set(id,o,clamp(o.min,o.max,(raw(id,o)??0)+d*o.step));else if(o.t!='text')note='This line opens or runs with ENTER.'}
const FF={};
function set(id,o,v){const k=id+'|'+o.n;dirty=1;
 if(k=='sys|HDCP'&&v=='ON')return say(EXE,'This is the confirmation screen for HDCP. COMPOSITE and RGB/COMPONENT outputs then give no picture.',()=>{val[k]=v;sync()},[26,50]);
 if(k=='pp|Status'){if(v=='OFF')S.pp=S.fs=S.fa=0;else{S.pp=S.pp||lastP;S.fs=S.fa=+(v=='PGM');sync()}return}
 if(k=='dsk|PGM Output')return dskOn(+(v=='ON'));if(k=='trn|Wipe Pattern'){S.wp=WPN.indexOf(v);return}
 val[k]=v;if(k=='out|HDMI/RGB Component')FF[cls(v)]=v;if(id=='aud.fol'&&v!='OFF'){val['aud|HDMI Output']='Mixer';note='HDMI Output in the Audio menu is now at Mixer. The unit does this by itself.'}
 if(k=='sys|Panel Mode')panel();sync()}
const back=(id,o)=>{if(o.def==null)return 0;const k=id+'|'+o.n;if(LIVE[k])set(id,o,o.def);else{val[k]=o.def;if(k=='out|HDMI/RGB Component')FF[cls(o.def)]=o.def;if(o.n=='Panel Mode')panel();sync()}return 1};
function all(){if(!m||ask||ed||lst)return note='Open a menu page first. Then hold ENTER and EXIT for 3 seconds.';const {id}=top(),g=plan(id)[top().pg].os.filter(o=>o.t=='opt'||o.t=='range');let n=0;for(const o of g)n+=back(id,o);note=n?'All lines on this page are back at their factory setting. Lines on other pages do not change.':'This page has no lines with a printed factory setting.'}
function exit(){if(he&&m&&!ask&&!ed&&!lst){const {id}=top(),o=cur();if(o.t=='opt'||o.t=='range')note=back(id,o)?'Holding ENTER and pressing EXIT puts the factory setting back.':'The manual does not print a factory setting for this line.';return}
 if(ask){ask=null;return}if(ed){ed=null;return}if(lst){lst=null;return}if(!m)return;m.pop();if(!m.length){m=null;sync()}}
function close_(){m=ask=ed=lst=null}
var dirty=0;const autoMem=()=>{if(dirty&&on_('sys','Auto Memory')){mems['1-1']=snap();dirty=0}};
function move(a){if(ask)return;autoMem();if(ed){const e=ed;if(a=='lf')e.i=Math.max(0,e.i-1);if(a=='rt')e.i=Math.min(7,e.i+1);if(a=='up'){e.s.splice(e.i,0,' ');e.s.length=8}if(a=='dn'){e.s.splice(e.i,1);e.s.push(' ')}return}
 if(lst){lst.cur=Math.max(0,Math.min(lst.rows.length-1,lst.cur+(a=='up'?-1:a=='dn'?1:0)));return}if(!m){note='These buttons work in the menu. Press MENU first.';return}const t=top(),s=plan(t.id);cur();if(a=='up'||a=='dn')t.cur=Math.max(0,Math.min(s[t.pg].os.length-1,t.cur+(a=='up'?-1:1)));else{const p=Math.max(0,Math.min(s.length-1,t.pg+(a=='lf'?-1:1)));if(p!=t.pg){t.pg=p;t.cur=0}}}

/* ---------- what the settings do ---------- */
const KT=t=>/White/.test(t)?'W':/Black/.test(t)?'K':'C',CN={HDMI:'HDMI','RGB/Component':'RGB/Component',Composite:'Composite'};
function sync(){S.src=N(4,i=>look('in','Ch.'+i));S.sc=[];S.rs=[];N(4,i=>{const v=S.src[i-1];S.rs.push(v=='Shared Input'?S.rs[i-2]:v);S.sc.push(v=='Shared Input'?S.sc[i-2]:v=='HDMI'?i:0)});S.sm=look('sys','Source Assign Mode');
 S.ad=N(5,i=>i<5?[look('in.'+i,'Scaling: Zoom')/100,look('in.'+i,'Scaling: Position H')/1920,look('in.'+i,'Scaling: Position V')/1080]:[1,0,0]);S.ad.unshift([1,0,0]);S.oz=[look('out.1','Scaling: Zoom')/100,look('out.1','Scaling: Position H')/1920,look('out.1','Scaling: Position V')/1080];S.ba=look('out.1','Bus Assign');
 S.wn=N(2,i=>{const d=look('trn.'+i,'Direction');return [look('trn.'+i,'Pattern'),d=='N/R'?nr[i]||0:+(d=='Reverse')]});
 const p='pp.'+(S.pp||lastP),g=n=>look(p,n),ct=g('Cropping Type'),ar={'4:3':4/3,'5:4':1.25,'16:9':16/9}[ct],cr=ct=='Manual'?[Math.max(.02,1+g('Manual Cropping H')/2000),Math.max(.02,1+g('Manual Cropping V')/2000)]:ar?[ar/(16/9),1]:[1,1];S.pn=[g('Size')/100,g('Position H')/100,g('Position V')/100,cr,g('View: Size')/100,g('View: Position H')/1920,g('View: Position V')/1200];
 S.dt=KT(look('dsk','Type'));S.dl=look('dsk','Level');S.k2=S.dl/15;S.dc=+look('dsk','Source Channel');S.bg=`rgb(${['Red','Green','Blue'].map(bgv).join(',')})`;S.fc=`rgb(${['Red','Green','Blue'].map(c=>look('fade','Color Setting: '+c)).join(',')})`;
 if(!m){S.ind=+on_('lab','Indicate');S.lb={PST:look('lab','PST'),PGM:look('lab','PGM'),DSK:look('lab','DSK')};N(4,i=>S.lb[i]=look('lab',`Ch.${i} ${S.src[i-1]}`))}
 S.hd=+on_('sys','HDCP');S.fmt=cls(look('out','HDMI/RGB Component'));S.tm=segText();S.ts=secs();S.mp=+(look('sys','Menu Position')=='Right');S.tp=look('sys','Test Pattern');S.ab=+(look('sys','Panel Mode')=='A/B')}

/* ---------- switching ---------- */
const nr={};
var raf=0,anim=[],fe=1,wait=0;
const ease=(id,d,f,end)=>{anim=anim.filter(a=>a.id!=id);if(d<=0){f(1);end?.();return}anim.push({id,t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>60||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
function panel(){S.ab=+(look('sys','Panel Mode')=='A/B');stop_();if(S.ab)S.sd=S.fp>.5?0:1;else if(S.sd){S.sd=0}fe=Math.round(S.fp);wait=0}
function stop_(){anim=anim.filter(a=>a.id=='fade');S.tr=0;S.t=0;S.fa=S.fs?1:0;S.dv=S.dg}
function done(){S.tr=0;if(S.pp){S.fs=1-S.fs;S.fa=S.fs}else{[S.hi,S.lo]=[S.lo,S.hi];if(S.ab)S.sd=1-S.sd;if(S.wp<3){nr[S.wp]=1-(nr[S.wp]||0);sync()}}S.t=0}
const prog=p=>{if(S.pp)S.fa=S.fs?1-p:p;else S.t=p};
function auto(){if(S.tr==2)return;const p0=S.tr==1?(S.pp?S.fs?1-S.fa:S.fa:S.t):0,w=S.tr==1;S.tr=2;ease('tr',S.wp==3?0:secs()*(1-p0),q=>prog(p0+(1-p0)*q),()=>{done();if(w||S.ab)wait=1;checkWait()})}
/* before a change the fader must stand at one of its ends */
function checkWait(){if(!wait)return;const E=S.ab&&!S.pp?(S.sd?0:1):null;if((S.fp==0||S.fp==1)&&(E==null||S.fp==E)){wait=0;fe=S.fp}}
function fader(v){S.fp=v;if(S.tr==2)return;if(wait){checkWait();if(wait)note='Move the fader all the way to an end first.';return}const p=Math.abs(v-fe);if(p>=.999){prog(1);S.tr=1;done();fe=v>.5?1:0}else{S.tr=p>0?1:0;prog(p)}}
function bus(up,b){const out=up!=S.sd;if(S.tr==2)stop_();if(out){S.hi=b;note=S.ab?'You pressed the row that is on the output, so the picture changed at once.':'The A-BUS / PGM row changes the output at once.'}else S.lo=b;if(b<5&&!S.sc[b-1])note+=` Channel ${b} has no signal on ${S.rs[b-1]} here.`}
function dskOn(v){S.dg=v;const a=S.dv,ct=S.dt=='C'||look('dsk','Transition')=='Cut';ease('dsk',ct?0:secs(),q=>S.dv=a+(v-a)*q);if(S.dt=='C')note='With a blue or green key the text comes and goes at once. The text card here is on black, so a colour key takes nothing away.'}
function pip(i){if(S.tr)stop_();if(S.pp==i){S.pp=S.fs=S.fa=0}else S.pp=lastP=i;if(!S.pp)S.fs=S.fa=0;sync();if(S.pp&&!S.fs)note='Green: you see it only in the PST view of the preview monitor. Press AUTO to put it on the output.'}
function fadeB(){const T=look('fade','Time'),to=S.oa>.5||S.fd_==0&&S.ob?0:1,a=S.oa;S.fd_=to;S.ob=1;ease('fade',T,q=>S.oa=a+(to-a)*q,()=>S.ob=0)}
function mem(i){if(S.mb){S.bank=i;S.mb=0;note=`Bank ${i} is chosen. Now press the number of the memory.`;return}const k=S.bank+'-'+i;if(S.ms){S.ms=0;if(on_('sys','Memory Protect'))return note='Nothing is saved: Memory Protect is ON in the System menu.';S.mem=i;mems[k]=snap();note=`Saved in memory ${k}.`;return}
 if(on_('sys','Recall Lock'))return note='Recall Lock is ON in the System menu, so the memory buttons do nothing.';if(!mems[k])return note=`You have not saved memory ${k} here yet. Press STORE and then a number to save one. What the factory memories hold is not in the manual.`;const go=()=>{load(mems[k]);S.mem=i};
 if(on_('sys','Memory Switch Fade')){const T=look('fade','Time');S.ob=1;ease('fade',T,q=>S.oa=q,()=>{go();ease('fade',T,q=>S.oa=1-q,()=>S.ob=0)})}else go();note=`Memory ${k} is called up.`}
function assign(v){if(S.sm=='OFF')return note='Source Assign Mode is OFF in the System menu, so these buttons do nothing.';const c=S.sm=='PST Select'?S.lo:S.hi;if(c>4)return note='BACKGROUND has no connector. Choose channel 1 to 4 first.';put('in','Ch.'+c,v);dirty=1;sync();note=`Channel ${c} now uses ${v}. ${S.sc[c-1]?'':'Here only HDMI has a signal, so its INPUT STATUS light goes out.'}`}
function fmtB(){const n={SD:'HD',HD:'RGB',RGB:'SD'}[S.fmt],v=FF[n]||{SD:'480i4:3',HD:'1080i',RGB:'XGA'}[n];FF[S.fmt]=look('out','HDMI/RGB Component');put('out','HDMI/RGB Component',v);dirty=1;sync();note=`OUTPUT 1 and 2 now give ${FM(v)}.${/i/.test(v)?' RGB/COMPONENT gives no picture with this format.':''}`}
const TG=()=>S.ct==1?S.lo<5?['in.'+S.lo,'Scaling: Zoom','Scaling: ']:0:S.ct==2?['out.1','Scaling: Zoom','Scaling: ']:S.ct==3?['pp.'+(S.pp||lastP),'Size','']:null;
function scale(z,x,y){const t=TG();if(t===0)return note='BACKGROUND has no size.';if(!t)return note='Press CONTROL first, to choose what you move: INPUT, OUTPUT or PinP.';dirty=1;const st=S.ct==3?1:S.ct==2?5:20,ad=(id,n,d)=>{const o=it(id,n);put(id,n,clamp(o.min,o.max,raw(id,o)+d))};for(const id of S.ct==2?['out.1','out.2']:[t[0]]){if(z)ad(id,t[1],z*(S.ct==3?2:5));if(x)ad(id,t[2]+'Position H',x*st);if(y)ad(id,t[2]+'Position V',y*st)}sync();
 note=S.ct==3?(S.pp?'':'Nothing to see yet: press a PinP button first.'):S.ct==1?'You change the picture that comes next. Look at the PST view.':'You change the whole output picture.'}
function act(a){note='';let q;if(a=='power'){S.pw=1-S.pw;close_();anim=[];S.tr=S.t=S.ob=S.oa=0;S.mb=S.ms=0;hm=he=0;if(S.pw){S.bank=S.mem=1;if(mems['1-1'])load(mems['1-1']);else{for(const k in val)if(!COMMON.test(k))delete val[k];const {fp}=S,b=V40.start();for(const k of ['hi','lo','sd','wp','pp','fs','fa','dg','dv','ct','vw'])S[k]=b[k];panel();sync()}}note=S.pw?'After switching on, the unit loads memory 1-1.':'The power is off. What was not saved in a memory is lost.';return post()}
 if((q=/^sl:fp=(.*)$/.exec(a))){const v=Math.max(0,Math.min(1,+q[1]));if(S.pw)fader(v);else S.fp=v;return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(hm&&!/^hold/.test(a)){hm=0;if(a=='lf'||a=='rt'){put('sys','Menu Position',a=='lf'?'Left':'Right');if(!m)open_('main');sync();note='MENU with the left or right cursor button moves the menu to the other side.';return post()}note='The manual lists nothing for MENU with this control.';return post()}
 if(a=='hold:m'){hm=1-hm;note=hm?'MENU is held down. Now press cursor left or right to move the menu to the other side.':''}
 else if(a=='hold:e'){he=1-he;note=he?'ENTER is held down. VALUE now takes steps of 10, and EXIT puts the factory setting back.':''}else if(a=='all')all();
 else if((q=/^([ul])([1-5])$/.exec(a)))bus(q[1]=='u'?1:0,+q[2]);else if((q=/^v([1-4])$/.exec(a)))S.vw=['INPUT','PST','PGM','DSK'][q[1]-1];
 else if((q=/^m(\d)$/.exec(a)))mem(+q[1]);else if(a=='bank'){S.mb=1-S.mb;if(S.mb)note='Choose a bank with 1 to 5.'}else if(a=='store'){S.ms=1-S.ms;if(S.ms)note='Press the number where you want to save. Press BANK first for another bank.'}
 else if((q=/^p([1-4])$/.exec(a)))pip(+q[1]);else if(a=='dsk')dskOn(1-S.dg);else if((q=/^w([1-4])$/.exec(a)))S.wp=+q[1];else if(a=='auto')auto();else if(a=='fade')fadeB();else if(a=='fmt')fmtB();
 else if((q=/^q(hd|rgb|cmp)$/.exec(a)))assign({hd:'HDMI',rgb:'RGB/Component',cmp:'Composite'}[q[1]]);
 else if(a=='ctl')S.ct=S.ct%3+1;else if((q=/^sz:(-?\d)$/.exec(a)))scale(+q[1],0,0);else if((q=/^js:(-?\d):(-?\d)$/.exec(a)))scale(0,+q[1],+q[2]);
 else if((q=/^tm:(-?\d)$/.exec(a))){put('trn','Time',clamp(0,10,secs()+q[1]*.1));dirty=1;sync()}
 else if((q=/^sl:k2=(.*)$/.exec(a))){put('dsk','Level',Math.round(Math.max(0,Math.min(1,+q[1]))*15));dirty=1;sync();if(S.dt=='C')note='With a blue or green key, Level is not in the menu. The manual does not say what the KEY LEVEL knob does then.'}
 else if((q=/^kn:k2:(.*)$/.exec(a)))return act('sl:k2='+Math.max(0,Math.min(1,S.k2+ +q[1])));
 else if(a=='menu'){autoMem();if(m)note='Press EXIT to go back one level, until the menu is gone.';else open_('main')}else if(a=='enter')enter();else if(a=='exit')exit();else if(/^(up|dn|lf|rt)$/.test(a))move(a);
 else if((q=/^v:(-?\d)$/.exec(a))){if(!m&&on_('aud','Volume Control')){const o=it('aud','Main Volume');put('aud','Main Volume',clamp(o.min,o.max,raw('aud',o)+ +q[1]));note='Volume Control is ON, so VALUE sets Main Volume: '+M.fmt(o,raw('aud',o))+'.'}else if(!m)note='VALUE works in the menu. With Volume Control ON in the Audio menu it also sets Main Volume here.';else turn(+q[1])}
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id||o.sub==id));
function go(s){const i=s.indexOf('/'),id=i<0?s:s.slice(0,i),n=i<0?null:s.slice(i+1);ask=ed=lst=null;note='';const o=n&&it(id,n);if(o&&!met(o)){put(o.when[0],o.when[1],o.when[2][0]);sync()}
 const path=[id];let p;while(path[0]!='main'&&(p=parent_(path[0])))path.unshift(p);const at=(q,f)=>{const s=plan(q);for(let pg=0;pg<s.length;pg++){const c=s[pg].os.findIndex(f);if(c>=0)return {id:q,pg,cur:c}}return {id:q,pg:0,cur:0}};m=path.map((q,k)=>at(q,x=>k<path.length-1?x.to==path[k+1]||x.sub==path[k+1]:x==o))}

/* ---------- drawing and messages ---------- */
function menu(){if(!m)return null;if(ed){const L=ed.lab;return {title:L?'▸ Label ▸ '+ed.t:'Save File Name',p:L?43:42,rows:[{},{c:[['"',L?10:9],...ed.s.map((c,i)=>[c,(L?11:10)+i,i==ed.i]),L?['"',19]:['.V04"',18]]},{},{},...(L?[['▲',9,'Insert'],['▼',9,'Delete'],['◀',9,'Cursor Left'],['▶',9,'Cursor Right'],['VALUE',5,'Character Select'],['ENTER',5,'Execute'],['EXIT',6,'Cancel']]:[['Up',5,'Insert'],['Down',5,'Delete'],['Left',5,'Cursor Left'],['Right',5,'Cursor Right'],['Value',5,'Character Select'],['Enter',5,'Execute'],['Exit',5,'Cancel']]).map(([a,x,b])=>({c:[[a,x],[':',11],[b,13]]}))]}}
 if(lst||ask)return null;const t=top(),s=plan(t.id),o=cur(),g=s[t.pg];if(g.list)return null;const sel=x=>x==o,id=t.id;
 return {title:g.T||page(id).n,p:g.p,l:id=='sys'&&t.pg>0,r:id=='sys'&&!t.pg,e:!!o.sub||o.t=='exec',rows:g.r.map(r=>r.sig?{t:r.t,v:sigT(r.sig)}:r.size?{v:size(raw(id,r.o)),cur:sel(r.o)}:r.o?{t:r.t,ind:r.ind,v:sh(id,r.o,undefined,1),cur:sel(r.o)}:{t:r.t,ind:r.ind,v:r.v})}}
function list(){const el=$('#list');let h='';
 if(ask)h=`<b>${esc(ask.t)}</b><p>The unit shows this message. The manual gives its words, not its look.</p>`.replace(/The unit shows.*look\./,ask.p?'$&':'');
 else if(lst)h=`<b>${esc(lst.t)}</b><p>The manual does not picture this list. ${esc(lst.what)}</p>${lst.rows.map((r,i)=>`<button data-f="${i}" class="${i==lst.cur?'on':''}"><span>${esc(r)}</span></button>`).join('')}`;
 else if(m&&!ed){const t=top(),s=plan(t.id),o=cur(),g=s[t.pg];if(g.list){const more=t.pg>0;h=`<b>${esc(page(t.id).n)}${more?', other lines':''}</b><p>${more?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${g.os.map((x,j)=>`<button data-r="${j}" class="${x==o?'on':''}"><span>${esc(x.n)}</span><span>${esc(sh(t.id,x))}</span></button>`).join('')}`}}
 el.hidden=!h;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('button.on');el.scrollTop=on?Math.max(0,on.offsetTop-el.offsetTop-160):0}}
const pgl=p=>[].concat(p).filter(Boolean).map(p=>`<a href="${OM}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' '),cx=$('#c').getContext('2d'),ox=$('#o').getContext('2d'),mx=$('#mc').getContext('2d'),sx=$('#sg').getContext('2d');
function why(){let h=note?`<p>${esc(note)}</p>`:'';
 if(ask)h+=`<b>${esc(ask.t)}</b><p>${esc(ask.w||'')}</p><p class="o">${ask.f?'ENTER goes on, EXIT cancels.':'Press ENTER or EXIT to close it.'}</p>${pgl(ask.p)}`;
 else if(lst)h+=`<b>${esc(lst.rows[lst.cur]||'')}</b><p class="o">▲ and ▼ choose, ENTER confirms, EXIT goes back.</p>${pgl(lst.p)}`;
 else if(m&&!ed){const o=cur(),id=top().id,t=M.opts(o),s=plan(id)[top().pg];h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${t?`<p class="o">${esc(t)}${o.st!=null?` The practice panel starts at ${o.t=='opt'?o.st:M.fmt(o,o.st)}.`:''}</p>`:''}<p class="o">${o.t=='opt'&&o.o.length>1||o.t=='range'?'VALUE changes it.':''}${o.sub?' ENTER opens more settings.':o.t=='enter'?'ENTER opens it.':''}</p>${pgl([...new Set([o.p,...[].concat(s.p||[])])])}`}
 else if(ed)h+=`<b>Type a name</b><p class="o">VALUE changes the letter. ENTER is ready.</p>${pgl(ed.lab?43:42)}`;
 else if(!note)h=`<b>Practice panel</b><p>Choose the next picture in the B-BUS / PST row and press AUTO. Or press MENU.</p>${pgl([14,28,29])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;
function post(){S.mo=+!!m;const L=V40.lights(S),q=c=>Array.isArray(c)?c[bl]:c;document.querySelectorAll('[data-l]').forEach(b=>{const c=q(L[b.dataset.l]);b.style.borderColor=c;b.style.color=c==V40.C.off?'#e4e8e9':c});document.querySelectorAll('[data-i]').forEach(b=>b.style.background=q(L[b.dataset.i]));document.querySelectorAll('[data-s]').forEach(e=>e.value=S[e.dataset.s]);
 for(const [k,v] of [['m',hm],['e',he]])document.querySelector(`[data-a="hold:${k}"]`).className=v?'b hd':'b';const p=S.pw?menu():null;V40.multi(cx,1280,720,S,p);V40.pgm(ox,960,540,S);$('#mw').hidden=!p;if(p)V40.menu(mx,0,0,880,MH,p);V40.seg(sx,177,89,S.tm,S.pw);list();why();
 parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl,M:p})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(Object.values(V40.lights(S)).some(Array.isArray))post()},350);
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f&&lst){lst.cur=+f.dataset.f;enter();return post()}const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;top().cur=k;note='';if(same||/^(enter|exec|list|text)$/.test(cur().t))enter();return post()}const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* hold VALUE, SIZE, TIME or the joystick to go on */
let ht;document.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a||'';clearTimeout(ht);if(/^(v|sz|js|tm):/.test(a)){const r=()=>{act(a);ht=setTimeout(r,110)};ht=setTimeout(r,500)}});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('input',e=>{const s=e.target.dataset?.s;if(s)act('sl:'+s+'='+e.target.value)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
sync();document.fonts?.ready.then(post);document.fonts?.load?.('600 24px "M PLUS 1 Code"').then(post);post();window.__sim={S,act,go,post,val,menu,plan,look,mems,drive,sh,size,get m(){return m},get note(){return note},get ask(){return ask},get ed(){return ed},get lst(){return lst}};
}
