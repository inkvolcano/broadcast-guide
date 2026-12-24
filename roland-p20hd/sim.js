/* P-20HD practice panel: a working copy of recording, replay, clips, palettes, stills, sounds and the whole menu. */
{
const S=P20.start(),M=P20MENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/P-20HD_reference_v20_eng02_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N8=[0,1,2,3,4,5,6,7],TABS={still:'STILL',audio:'AUDIO',clip:'CLIP LIST',pal:'PALETTE'};
const K=(a,t,l,x)=>`<button class="k" data-a="${a}" data-l="${l||a}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,G=(h,b,c='')=>`<div class="g ${c}"><h3>${h}</h3><div>${b}</div></div>`;
$('#a').innerHTML=`<div class="scr"><div class="mon"><canvas id="c" width="1059" height="596" role="img" aria-label="Display of the unit"></canvas></div><div class="mon"><h3>Screen on OUTPUT MAIN</h3><canvas id="o" width="480" height="270" role="img" aria-label="The picture that goes out"></canvas><p>The moving balls stand in for your cameras.</p>${B('skip','Practice help:<br>record 30 seconds now')}</div></div>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="pan"><div class="col">${G('Record',K('rec','REC')+B('stop','EXIT held<br>+ REC: stop'))}${G('INPUT',`${K('sel','SELECT')}<span class="leds">${['LIVE IN 1','LIVE IN 2','PinP','SPLIT'].map((n,i)=>`<i data-l="in${i}"></i>${n}`).join('<br>')}</span>`)}
${G('Pads',K('t:still','STILL')+K('t:audio','AUDIO')+K('t:clip','CLIP LIST')+K('t:pal','PALETTE'))}<div class="pads">${N8.map(i=>K('p'+i,i+1,0,'Pad '+(i+1))).join('')}</div><div class="two">${K('pg:-1','&lt;','','Previous page')}${K('pg:1','&gt;','','Next page')}</div></div>
<div class="col">${G('MARKER',K('ml','LIVE IN')+K('del','DELETE'))}${G('',K('in','IN')+K('out','OUT'))}${G('',K('bm','BOOKMARK')+K('mc','MAKE CLIP'))}${G('AUTO PLAY',K('ac','CLIP')+K('al','PLAYLIST'))}${G('OUTPUT',K('oL','LIVE IN')+K('oR','REPLAY'),'big')}</div>
<div class="col">${G('Transport',K('prev','|◀','','Previous bookmark')+K('pause','▮▮','','Pause')+K('play','▶','','Play')+K('next','▶|','','Next bookmark'),'big')}
<div class="two">${G('JOG/SHUTTLE',K('jog','JOG')+K('shu','SHUTTLE'))}${G('Dial',B('d:-1','◀','Turn the dial left')+B('dp','push','Push the dial')+B('d:1','▶','Turn the dial right'))}</div>
${G('SPEED',K('sr','SPEED RANGE')+`<label>lever<input type="range" data-v="lev" min="0" max="1" step=".01" value="1"></label>`)}<label>AUDIO OUT<input type="range" data-v="ao" min="0" max="1" step=".01" value="0"></label></div></div>
<details><summary>Buttons held together</summary><div class="held">${[['exprev','EXIT + |◀: start'],['exnext','EXIT + ▶|: end'],['shift','▶ + ▶|: delayed play'],['jd:-1','JOG held, dial ◀'],['jd:1','JOG held, dial ▶'],['sd:-1','SHUTTLE held, dial ◀'],['sd:1','SHUTTLE held, dial ▶'],['cdel','CLIP LIST or PALETTE + DELETE'],['cpal','CLIP LIST + PALETTE: add clip'],['alp','Pad + PLAYLIST: from this clip'],['cue','EXIT + PLAYLIST: go to first clip'],['pmenu','STILL, AUDIO, CLIP LIST or PALETTE + MENU'],['ins','MENU + VALUE: insert a letter'],['mp:-1','MENU held, VALUE ◀: page'],['mp:1','MENU held, VALUE ▶: page'],['eject','EXIT + MENU: remove card'],['lock','VALUE + MENU 3 seconds: lock']].map(([a,t])=>B(a,t)).join('')}</div>${G('PALETTE held + pad: choose palette',N8.map(i=>B('pl:'+i,i+1,'Palette '+(i+1))).join(''))}</details>`;

/* ---------- projects ---------- */
const z2=n=>String(n).padStart(2,'0'),W0=performance.now()/1000,wall=()=>performance.now()/1000-W0,D0=Date.now()/1000-W0*0-wall();
const dstr=(d=new Date)=>[d.getFullYear(),z2(d.getMonth()+1),z2(d.getDate())].join('/')+' '+z2(d.getHours())+':'+z2(d.getMinutes());
let uid=1;const fresh=(n,pr,d)=>({n,pr,d:d||dstr(),len:0,seg:[],bm:[],clips:[],pals:N8.map(()=>[]),st:Array(16).fill(null),au:Array(16).fill(null),val:{},tl:'',tr:''});
let prjs=[fresh('School Basketball','Frame Rate','2021/03/15 10:26'),...P20FILES.prj.map(a=>({...fresh(a[0],a[1],a[3]),shown:a[2]}))],P=prjs[0],card=1,arch=[];const files={};
/* playback: pp = position in the recording, sp = speed (1 = 100%), on = a playback has been started, au = automatic play of clips */
let pp=0,sp=0,on=0,ip=null,auto=null,shv=0,used=0,cu={still:0,audio:0,clip:0,pal:0},padsel=null,recMk=0;
const fps=()=>S.hz=='50Hz'?50:60;
const tc=(t,abs)=>{t=Math.max(0,t+1e-6);if(abs&&look('sys','Recording Time Display')[0]=='R'){const d=new Date((D0+at(t).w)*1000);return [d.getHours(),d.getMinutes(),d.getSeconds()].map(z2).join(':')+(fps()==50?':':';')+z2(Math.floor((t%1)*fps()))}return [t/3600,t/60%60,t%60].map(x=>z2(Math.floor(x))).join(':')+(fps()==50?':':';')+z2(Math.floor((t%1)*fps()))};
const hms=t=>tc(t).slice(0,8);

/* ---------- menu ---------- */
const val={};let m=null,ask=null,ed=null,lst=null,note='';          // m: [{id,cur,o}, ...] (o = the clip, still or project it belongs to); lst = a list
const PJ=/^(prj\.set|tr|pl|pad)(\.|$)/,OB=/^(clip|clip\.p|still|audio)$/;
const store=id=>PJ.test(id)&&P?P.val:val;
let ctx=null;const key=(id,o)=>(OB.test(id)?(id=='clip.p'?'clip':id)+'#'+(ctx?.id??0):id)+'|'+o.n;
const MAIN={id:'main',n:'Menu',items:M.cats.map(c=>({n:PG[c].n,what:PG[c].what,p:PG[c].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const vs=id=>OB.test(id)&&P?P.val:store(id);
const dflt=(id,o)=>o.n=='Pad Color'?(S.pal%2?'Magenta':'Blue'):o.def??o.pic??null;
const pk=(id,o)=>o.n=='Pad Color'?'pad.p#'+S.pal+'|'+o.n:key(id,o);
const raw=(id,o)=>vs(id)[pk(id,o)]??dflt(id,o),setv=(id,o,v)=>{v==null?delete vs(id)[pk(id,o)]:vs(id)[pk(id,o)]=v},look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>setv(id,it(id,n),v),on_=(id,n)=>look(id,n)=='On';
const withC=(c,f)=>{const q=ctx;ctx=c;const r=f();ctx=q;return r},ob=(id,c,n)=>withC(c,()=>look(id,n));
const top=()=>m.at(-1),met=(id,o)=>!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])));
const clock=()=>{const d=new Date,f=look('sys','Time Display Format'),h=d.getHours(),H=/am/.test(f)?(h%12||12):h,t=[H,d.getMinutes(),...(/Sec/.test(f)?[d.getSeconds()]:[])].map((x,i)=>i||!/am/.test(f)?z2(x):x).join(':')+(/am/.test(f)?h<12?'am':'pm':'');return (on_('sys','Date Display')?date()+' ':'')+t};
const date=()=>{const d=new Date,D=[d.getFullYear(),z2(d.getMonth()+1),z2(d.getDate())],f=look('sys.t','Date Format');return (f[0]=='M'?[D[1],D[2],D[0]]:f[0]=='D'?[D[2],D[1],D[0]]:D).join('/')},time=()=>new Date().toTimeString().slice(0,8);
/* pages that the manual pictures, then the other lines */
function plan(id){const Q=page(id),f=P20PIC(id),us=new Set,g=n=>look(id,n);
 const segs=(f?f(g):[]).map(q=>({...q,foot:null,r:q.r.map(x=>{if(!x)return {t:''};if(x.startsWith('__'))return {ft:x.slice(2).split('|').map(n=>{const o=it(id,n);us.add(o);return o})};if(x=='=L')return {t:'',v:P?.tl||''};if(x[0]=='~')return {t:x.slice(1)};const hide=x[0]=='?';if(hide)x=x.slice(1);const i=x.indexOf('>'),t=i<0?x:x.slice(0,i),n=i<0?x:x.slice(i+1),o=Q.items.find(y=>y.n==n);if(!o)throw Error('layout '+x);const ok=met(id,o);us.add(o);return ok?{t,o}:hide?{t:''}:{t,o,dim:1}})}));
 return {segs,rest:Q.items.filter(o=>!us.has(o)&&met(id,o))}}
const rows=id=>{const q=plan(id);return [...q.segs.flatMap(s=>s.r.flatMap(r=>r.ft||(r.o&&!r.dim?[r.o]:[]))),...q.rest]},cur=()=>rows(top().id)[top().cur];
const ENT=/^(Open|Project Utility|Import|Import (LIVE IN|REPLAY) Title|Add to PALETTE|Move to|Swap with|Export \(mp4\)|Load from SD Card|Save to SD Card)$/,qt=(s,n)=>`"${s||' '.repeat(n)}"`;
const acc=val.acc={u:'',p:''};
const clipOf=()=>ctx;
function sh(id,o,v=raw(id,o)){if(id=='sys'&&o.n=='Date & Time Settings')return date()+' '+time();if(o.t=='enter')return '[Enter]';if(o.t=='exec')return ENT.test(o.n)&&!(id=='prj.u'&&o.n=='Open')?'[Enter]':'[Exec]';
 if(o.t=='info'){if(o.n=='Project Name')return id=='prj.new'?nw():P?P.n:'';if(id=='prj.set'&&o.n=='Priority')return P?P.pr:'';if(id.startsWith('pl.')){return tc(total(id=='pl.c'?-1:+id.slice(3)-1))}
  if(id=='sys.t')return o.n=='Date'?date():o.n=='Time'?time():o.v;if(o.n=='User ID')return qt(acc.u,8);if(o.n=='Password')return qt(acc.p,12);if(id=='sd.n')return fname+'.p20';
  if(ctx&&/^clip/.test(id))return {Name:ctx.n,'In Position':tc(ctx.a,1),'Out Position':tc(ctx.b,1),Duration:tc(ctx.b-ctx.a)}[o.n]??o.v;
  if(ctx&&(id=='still'||id=='audio'))return ctx.f?{Name:ctx.n,File:ctx.f,'Alpha Channel':'',Duration:'00:00:30'}[o.n]:'';return o.v}
 if(v==null)return '';if(o.n=='Delay'){const f=(v*fps()/1000).toFixed(1);return `${v.toFixed(1)}ms (${f}Frame)`}if(id=='vout.m'&&o.n=='Output Format'&&S.hz=='50Hz')return {'1080/59.94p':'1080/50p','1080/59.94i':'1080/50i','720/59.94p':'720/50p'}[v];if(id=='ain.a'&&o.n=='Send To'&&v=='LIVE IN Bus')return 'Live In Bus';return M.fmt(o,v)}
let newName='',fname='Backup_0001';const nw=()=>newName||(newName=dstr().replace(/\D/g,''));
const title=id=>{const n=page(id).n,h=` (${S.hz})`;if(id=='prj.new')return n+h;if(id=='prj.u'||id=='exp')return `${top().o?.n||P?.n||n} (${hms(top().o?.len||0)})`;if(!ctx)return n;const i=ctxI;return id=='clip'?'CLIP-'+String(i+1).padStart(3,'0'):id=='clip.p'?`PALETTE-${S.pal+1} CLIP-${z2(i+1)}`:id=='still'?'STILL-'+z2(i+1):id=='audio'?'AUDIO-'+z2(i+1):n};
let ctxI=0;const open_=(id,o)=>{if(!m)m=[];m.push({id,cur:0,o:o||top_o()})},top_o=()=>m?.length?m.at(-1).o:null;
const question=(r,o,f,p,x)=>ask={r:[].concat(r),o,i:0,f,p,x},done=(t,p,x=1)=>ask={r:[t],o:['OK'],i:0,f:()=>{},p,x,msg:1};
const entry=(l,s,n,end,f,p)=>ask={e:{l,s:[...s],n,end,on:0},i:0,f,p};
const CH=[...' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'];
function closeAll(){m=lst=ed=null;ctx=null}
function push(){if(ask){const q=ask;if(q.e){const e=q.e;if(q.i<e.n){e.on=1-e.on;return}ask=null;if(q.i==e.n+1){const s=e.s.join('').replace(/\s+$/,'');if(s)q.f(s);else note='The name is empty, so nothing changes here. The manual does not say what the unit does.'}return}ask=null;q.f(q.o[q.i]);return}
 if(lst)return pickFile();if(!m){if(auto){note='You cannot edit clips while a clip or playlist plays.';return}return openObj()}const {id}=top(),o=cur();if(!o)return;
 if(ed){const e=ed;ed=null;if(e.i!=null)setv(id,o,o.o[e.i]);after(id,o);return}
 if(o.t=='enter'){open_(o.to);top().ex=o.n;return}if(o.t=='exec')return exec(id,o);if(o.t=='info')return info(id,o);
 ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0]))),was:raw(id,o)}:{was:raw(id,o)}}
function info(id,o){const n=o.n;
 if(n=='Project Name')return entry('Project Name',id=='prj.new'?nw():P?.n||'',22,'',s=>{if(id=='prj.new')newName=s;else if(P)P.n=s;sync()},15);
 if(n=='Name'&&/^clip/.test(id))return entry('Clip Name',ctx.n,10,'',s=>{ctx.n=s;sync()},23);if(n=='Name'){if(!ctx.f){note='This place is empty. Import a file first.';return}return entry(id=='still'?'Still Name':'Audio Name',ctx.n,10,'',s=>{ctx.n=s;sync()},48)}
 if(id=='sd.n')return entry('File Name',fname,20,'.p20',s=>fname=s,40);
 if(n=='User ID')return entry('User ID',acc.u,8,'',s=>{if(s.length<4)note='The user ID needs 4 to 8 characters.';else acc.u=s},52);
 if(n=='Password'){if(!acc.u){note='Fill in the user ID first.';return}return entry('Password',acc.p,12,'',s=>{if(s.length<8)note='The password needs 8 to 12 characters.';else acc.p=s},52)}
 if(n=='Ref Info'){const l=P.pals.map((p,i)=>p.includes(ctx)?i+1:0).filter(Boolean);note=l.length?`This clip is in palette ${l.join(', ')}. The manual does not show what this looks like on the unit.`:'This clip is in no palette.';return}
 if(n=='In Position'||n=='Out Position'){note=`To move this point, play to the new place and press MARKER ${n[0]=='I'?'IN':'OUT'} while this menu is open.`;return}
 if(id=='prj.imp'&&/SD/.test(n)){if(!arch.length){note='There is no archive on the card yet. Make one with Project Utility, Export Project.';return}lst={k:'arch',t:'Import from SD Card',r:arch.map(a=>[a.n+'.pav',a.d]),cur:0,p:44};return}
 note=/USB/.test(n)?'There is no USB drive here.':id=='sys.t'?'On the unit this opens a small window where you change the value and choose OK. The clock here follows your computer.':n=='Calibration'?'On the unit you click four crosses with the pen. There is no pen display here.':n=='Exp Calibration'?'On the unit you set the pedal to its lowest and highest position and push VALUE each time. There is no pedal here.':/Speed Test|MAC|Version|Licen|Status|Start, Stop/.test(n)?'On the unit this line works with the real card, screen or network. There is none here.':/IP|Mask|Gateway|Destination/.test(n)?'You type this on the unit. There is no network here, so it stays as it is.':'This line only shows information.'}
const tapes=f=>!P?(note='No project is open. Make or open one in the Project menu.',0):f();
function exec(id,o){const n=o.n;
 if(n=='Cancel'){if(id=='prj.new')newName='';m.pop();return}
 if(n=='Create'){const q=fresh(nw(),look('prj.new','Priority'));newName='';prjs.unshift(q);load(q);closeAll();note=`The project ${q.n} is made and open.`;return}
 if(n=='Set'){done('OK?',9);ask=null;question('OK?',['Cancel','OK'],a=>{if(a=='OK')m.pop()},9,1);return}
 if(id=='prj')return needCard(()=>{lst={k:n=='Open'?'open':'util',t:(n=='Open'?'Open Project':'Project Utility')+` (${S.hz})`,pic:1,p:n=='Open'?15:43,r:prjs.map(q=>[(n=='Open'?'':q==P?'▶':' ')+q.n,q.pr,q.shown||hms(q.len),q.d]),cur:Math.max(0,prjs.indexOf(P))}});
 if(id=='prj.u'){const q=top().o||P;if(n=='Open'){load(q);closeAll();return}return question('Are you sure you want to delete?',['Cancel','OK'],a=>{if(a!='OK')return;prjs=prjs.filter(x=>x!=q);if(q==P)load(null);m.pop();note=`The project ${q.n} is deleted.`},60,1)}
 if(id=='exp'){if(/USB/.test(n)){note='There is no USB drive here.';return}const q=top().o||P,w=top().ex;m.pop();if(w=='Export Project'){arch.unshift({n:q.n,d:dstr(),q:JSON.stringify(q)});note=`${q.n}.pav is now in the folder P-20HD_Export on the card.`}else note='On the unit the MP4 file now goes to the folder P-20HD_Export. There is no real video here.';return}
 if(id=='mk')return tapes(()=>{const b=P.bm;if(!b.length){note='There are no bookmarks yet.';return}lst={k:'mk',t:'Marker',r:b.map((t,i)=>[z2(i+1),tc(t,1)]),cur:0,p:62}});
 if(/^Import .* Title$/.test(n)){lst={k:'title',w:n[7],t:n,pic:1,p:42,r:P20FILES.title,cur:0};return}
 if(n=='Create Thumbnails')return question('Are you sure you want to create?',['Cancel','OK'],a=>{if(a!='OK')return;(id=='pad.c'?P.clips:P.pals[S.pal]).forEach(c=>c.th=at(c.a));sync();note='Every clip has a small picture now.'},25,1);
 if(n=='Clear All')return tapes(()=>question('Are you sure you want to clear?',['Cancel','OK'],a=>{if(a!='OK')return;stopAuto();if(id=='pad.s')P.st.fill(null);if(id=='pad.a')P.au.fill(null);if(id=='pad.c'){P.clips=[];P.pals=N8.map(()=>[])}if(id=='pad.p')P.pals[S.pal]=[];cu={still:0,audio:0,clip:0,pal:0};note='Cleared.'},25));
 if(OB.test(id))return obj(id,n);
 if(n=='SD Card: Eject')return eject();
 if(n=='SD Card: Format')return needCard(()=>question(['Are you sure you want to format the SD card?','All data will be lost!'],['Cancel','OK'],a=>{if(a!='OK')return;prjs=[];arch=[];for(const k in files)delete files[k];load(null);note='The card is empty. Make a new project before you record.'},41));
 if(id=='sd.l'||id=='sd.s'){const f=Object.keys(files).sort();if(!f.length){note='There is no settings file on the card yet. Make one with Save Settings As.';return}lst={k:id=='sd.l'?'load':'save',t:id=='sd.l'?'Load from SD Card':'Save to SD Card',pic:1,p:id=='sd.l'?41:40,r:f.map(x=>[x,files[x].f,files[x].d]),cur:0};return}
 if(n=='Save')return needCard(()=>question('Are you sure you want to save?',['Cancel','OK'],a=>{if(a!='OK')return;files[fname+'.p20']=snap();note=`${fname}.p20 is saved on the card.`;const k=/^(.*?)(\d+)$/.exec(fname);if(k)fname=k[1]+String(+k[2]+1).padStart(k[2].length,'0');m.pop()},40));
 if(n=='Reset'){acc.u=acc.p='';note='The user ID and password are empty again.';return}
 if(n=='Shutdown')return question('Shutdown?',['Cancel','OK'],a=>{if(a=='OK')power(0)},45);
 if(n=='Factory Reset')return question(['Factory Reset.','All settings will be lost!'],['Cancel','OK'],a=>{if(a!='OK')return;for(const k in val)if(k!='acc')delete val[k];acc.u=acc.p='';S.lk=0;closeAll();sync();note='The settings are as new. Projects and their settings stay.'},47)}
const needCard=f=>card?f():(note='There is no SD card in the slot. Pick the card slot on the model to put it back.');
const eject=()=>needCard(()=>{closeAll();stopRec();load(null,1);card=0;done('The SD Card is safe to remove',8);note='Press the card into the slot again to go on: pick the card slot on the model.'});
const snap=()=>({v:JSON.stringify(val),f:look('vout.m','Output Format'),d:dstr()});
/* clips, stills and sounds */
function openObj(){if(!P){note='No project is open. Make or open one in the Project menu.';return}const t=S.tab,i=cu[t];if(t=='clip'||t=='pal'){const c=(t=='clip'?P.clips:P.pals[S.pal])[i];if(!c){note='There is no clip here yet.';return}ctx=c;ctxI=i;m=[{id:t=='clip'?'clip':'clip.p',cur:0,o:c}]}else{const L=t=='still'?P.st:P.au;ctx=L[i]||{id:0};ctxI=i;m=[{id:t,cur:0,o:ctx}]}}
function dup(c){return P.pals.some(p=>p.includes(c))}
function delClip(c,pal){question('Are you sure you want to delete?',['Cancel','OK'],a=>{if(a!='OK')return;if(pal)P.pals[S.pal].splice(cu.pal,1);else{P.clips=P.clips.filter(x=>x!=c);P.pals=P.pals.map(p=>p.filter(x=>x!=c))}closeAll();clampC();note=pal?'The clip is out of this palette. It stays in the clip list.':'The clip is deleted.'},27)}
function obj(id,n){const c=ctx;
 if(n=='Update Thumbnail'){c.th=at(pp);note='The small picture of the clip now shows the place you are at.';return}
 if(n=='Add to PALETTE'){padsel=c;note='Press the pad with the number of the palette.';return}
 if(n=='Move to'){const L=id=='clip'?P.clips:P.pals[S.pal];if(L.length<2){note='You need two clips or more to move one.';return}lst={k:'move',t:`Move to (${title('clip').replace(/PALETTE.*/,'')})`,L,c,at:0,ph:0,fi:2,p:25};return}
 if(n=='Delete'&&/^clip/.test(id))return delClip(c,id=='clip.p');
 if(n=='Export (mp4)'){note='On the unit you now choose the SD card or a USB drive, and the clip goes to the folder P-20HD_Export. There is no real video here.';return}
 const still=id=='still',A=still?P.st:P.au;
 if(n=='Import'){lst=still?{k:'still',t:`Import Still Image (${title('still')})`,pic:1,p:28,r:P20FILES.still,cur:0}:{k:'audio',t:'Import Audio',r:[['Opening.wav','']],cur:0,p:30};return}
 if(!c.f){note='This place is empty. Import a file first.';return}
 if(n=='Swap with'){lst={k:'swap',A,t:'Swap with',r:A.map((x,i)=>[(still?'STILL-':'AUDIO-')+z2(i+1),x?.n||'empty']),cur:0,p:29};return}
 if(n=='Delete')return question('Are you sure you want to delete?',['Cancel','OK'],a=>{if(a!='OK')return;A[ctxI]=null;closeAll();note='Deleted.'},75,1)}
function pickFile(){const l=lst,r=l.r?.[l.cur];if(l.k=='move'){if(!l.ph){l.ph=1;l.fi=2;return}if(l.fi==0){l.ph=0;return}if(l.fi==1){lst=null;return}return question('Are you sure you want to move?',['Cancel','OK'],a=>{if(a!='OK')return;const i=l.L.indexOf(l.c);let j=l.at;l.L.splice(i,1);if(j>i)j--;l.L.splice(j,0,l.c);cu[l.L==P.clips?'clip':'pal']=j;closeAll();note='The clip has moved.'},25,1)}
 if(l.k=='open'){const q=prjs[l.cur];closeAll();load(q);return}if(l.k=='util'){lst=null;m.push({id:'prj.u',cur:0,o:prjs[l.cur]});return}
 if(l.k=='mk'){lst=null;jump(P.bm[l.cur]);closeAll();note='The replay picture is at this bookmark.';return}
 if(l.k=='arch')return question('Are you sure you want to import?',['Cancel','OK'],a=>{if(a!='OK')return;const q=JSON.parse(arch[l.cur].q);relink(q);prjs.unshift(q);lst=null;note=`${q.n} is back in the list of projects.`},44,1);
 if(l.k=='title')return question('Are you sure you want to import?',['Cancel','OK'],a=>{if(a!='OK')return;const t=l.w=='L'?'LIVE IN':'REPLAY';if(l.w=='L')P.tl=r[0];else P.tr=r[0];lst=null;note=`Now set ${t} Title to Imported to show it.`},42,1);
 if(l.k=='still'||l.k=='audio')return question('Are you sure you want to import?',['Cancel','OK'],a=>{if(a!='OK')return;const c={id:uid++,f:r[0],n:r[0].replace(/\.\w+$/,'').slice(0,10),h:(l.cur*67+20)%360};(l.k=='still'?P.st:P.au)[ctxI]=c;ctx=top().o=c;lst=null;note='The file is in this place. '+(l.k=='still'?'Its pad lights up yellow.':'The length, 30 seconds, is from the picture in the manual.')},l.k=='still'?28:30,1);
 if(l.k=='swap')return question('Are you sure you want to swap?',['Cancel','OK'],a=>{if(a!='OK')return;const A=l.A,x=A[ctxI];A[ctxI]=A[l.cur];A[l.cur]=x;closeAll();note='The two have changed places.'},29,1);
 question([`Are you sure you want to ${l.k}?`,`"${r[0]}"`],['Cancel','OK'],a=>{if(a!='OK')return;if(l.k=='save')files[r[0]]=snap();else{const v=JSON.parse(files[r[0]].v);for(const k in val)if(k!='acc')delete val[k];delete v.acc;Object.assign(val,v);sync()}lst=null;note=l.k=='save'?'The settings are saved over this file.':'The settings from this file are active.'},l.k=='save'?40:41)}
const relink=q=>{for(const k in q.val){const x=/^(clip|still|audio)#(\d+)/.exec(k);if(x)uid=Math.max(uid,+x[2]+1)}q.pals=q.pals.map(p=>p.map(c=>q.clips.find(x=>x.id==c.id)))};
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
const step=(o,v,d)=>{v=v??Math.max(o.min,0);if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){if(ask.e){const e=ask.e;if(e.on){const i=CH.indexOf(e.s[ask.i]||' ');e.s[ask.i]=CH[(i+d+CH.length)%CH.length];for(let j=0;j<ask.i;j++)e.s[j]??=' '}else ask.i=Math.max(0,Math.min(e.n+1,ask.i+d))}else ask.i=Math.max(0,Math.min(ask.o.length-1,ask.i+d));return}
 if(lst){if(lst.k=='move'){if(lst.ph)lst.fi=Math.max(0,Math.min(2,lst.fi+d));else lst.at=Math.max(0,Math.min(lst.L.length,lst.at+d))}else lst.cur=Math.max(0,Math.min(lst.r.length-1,lst.cur+d));return}
 if(!m)return move(d);const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}setv(id,o,step(o,raw(id,o),d*(big?10:1)));sync()}
function after(id,o){const v=raw(id,o);if(id=='sys.l'){const L=M.LK,i=L.indexOf(o.n),G_={'All':[1,99],'INPUT/OUTPUT Section':[4,6],'SPEED Control Section':[7,9],'AUTO PLAY Section':[10,12],'Pad Section':[13,19],'MARKER Section':[20,26],'Transport Control Section':[27,33]}[o.n];if(G_)L.forEach((n,j)=>{if(j>i&&j<=G_[1])put(id,n,v)})}
 if(id=='sys'&&o.n=='Frame Rate')note='The manual does not say what happens to the open project when you change this.';sync();if(m)top().cur=Math.max(0,rows(id).indexOf(o))}
function back(){if(ask){if(ask.e?.on){ask.e.s.splice(ask.i,1);return}if(ask.o?.[0]=='Cancel')ask.f('Cancel');ask=null;return}if(padsel){padsel=null;return}if(lst){if(lst.k=='move'&&lst.ph)lst.ph=0;else lst=null;return}if(!m)return;if(ed){const o=cur();if(ed.i==null)setv(top().id,o,ed.was);ed=null;sync();return}m.pop();if(!m.length)closeAll()}
function menu_(){if(ask&&!ask.msg)return;ask=null;padsel=null;if(m){if(ed)back();closeAll()}else open_('main')}
function reset(){if(!m||ask||lst)return;const {id}=top(),o=cur();if(!o||o.t!='opt'&&o.t!='range')return;if(o.def==null&&o.n!='Pad Color'){note='A long press puts the default back on the unit. The manual does not print the default of this line.';return}setv(id,o,null);if(ed?.i!=null)ed.i=o.o.indexOf(dflt(id,o));after(id,o);note='A long press puts the default back.'}
function pageTurn(d){if(!m)return;const {id}=top(),s=plan(id),L=s.segs.map(q=>q.r.flatMap(r=>r.ft||(r.o&&!r.dim?[r.o]:[]))).concat(s.rest.length?[s.rest]:[]),o=cur(),i=L.findIndex(x=>x.includes(o)),q=L[Math.max(0,Math.min(L.length-1,i+d))];top().cur=rows(id).indexOf(q[0])}

/* ---------- pictures ---------- */
const BW=v=>v=='Off'?0:+v,COL={Black:'#000',White:'#fff',Gray:'#808080',Green:'#0a0',Blue:'#0030d0'},BC={White:'#fff',Yellow:'#fe3',Cyan:'#3ee',Green:'#2c4',Magenta:'#e4d',Red:'#e33',Blue:'#24e',Black:'#000'},kk=n=>n=='LIVE IN 1'?'i1':'i2';
function src(){const p=n=>look('vin.p',n),s=n=>look('vin.s',n),q={k:S.inp},co={};for(const i of [1,2]){const v=look('vin.'+i,'Input Source');if(v!='HDMI')co['i'+i]=COL[v]}if(Object.keys(co).length)q.col=co;
 if(S.inp=='pip')q.pip={bg:kk(p('Background Ch')),k:kk(p('Window Ch')),h:p('Window Pos H'),v:p('Window Pos V'),ar:p('Window Aspect'),s:p('Window Size'),ch:p('Window Crop H'),cv:p('Window Crop V'),vh:p('View Pos H'),vv:p('View Pos V'),z:p('View Zoom'),bc:BC[p('Border Color')],bw:BW(p('Border Width'))};
 if(S.inp=='spl')q.spl={pt:s('Pattern'),c:s('Center'),a:kk(s('A-Ch (Left/Upper)')),b:kk(s('B-Ch (Right/Lower)')),da:s('A-Center'),db:s('B-Center'),bc:BC[s('Border Color')],bw:BW(s('Border Width'))};return q}
let SRC=null;const at=t=>{const g=P?.seg||[];let q=g[0];for(const s of g)if(s.t<=t+1e-6)q=s;return q?{...q.s,w:q.w+t-q.t}:{k:'i1',w:0}};
const mark=()=>P.seg.push({t:P.len,w:wall(),s:SRC});
function sync(){S.hz=look('sys','Frame Rate');const n=src(),ch=JSON.stringify(n)!=JSON.stringify(SRC);SRC=n;if(ch&&S.rec&&P)mark();const T=(t,f)=>{if(!P)return null;const g=n=>look('prj.set',`${t} Title${n}`),v=g('');return v=='Off'?null:{t:v=='Imported'?f?.replace(/\.\w+$/,'')||'':v,pos:g(': Position'),h:v=='Imported'?g(': Offset H'):0,v:v=='Imported'?g(': Offset V'):0}};S.tl=T('LIVE IN',P?.tl);S.tr2=T('REPLAY',P?.tr);S.tp=look('sys','Test Pattern')=='Off'?'':look('sys','Test Pattern')}
function load(q,quiet){stopRec();auto=null;P=q;pp=q?q.len:0;sp=on=0;ip=null;shv=0;S.st=[];S.jog=S.shu=0;cu={still:0,audio:0,clip:0,pal:0};S.pal=0;if(q?.shown){delete q.shown;if(!quiet)note='This name comes from a picture in the manual. Here the project opens empty.'}clampC();sync()}

/* ---------- recording and replay (pages 16 to 22) ---------- */
function rec(){if(!card)return needCard();if(!P){note='No project is open. Make or open one in the Project menu.';return}if(S.rec){note='It is recording. To stop, hold EXIT and press REC.';return}if(auto){note='Wait until the clip has ended.';return}if(P.len>=43200){note='A project holds 12 hours at most.';return}
 if(P.len&&P.bm.length<64)P.bm.push(P.len);mark();S.rec=1;recMk=P.len;pp=P.len;sp=0;on=1;chase=1;note='Recording. About one second later the replay picture starts too.'}
let chase=0;function stopRec(){if(!S.rec)return;S.rec=0;chase=0;sp=0}
const pos=()=>S.ml?P.len:pp,busy=()=>{if(auto){note='You cannot do this while a clip or playlist plays.';return 1}return 0};
const lever=()=>{const u=look('prj.set','Speed Range Upper'),l=look('prj.set','Speed Range Lower');return (l+(u-l)*S.lev)/100};
function jump(t){if(!P)return;pp=Math.max(0,Math.min(P.len-(S.rec?1:0),t));on=1}
function play(){if(!P?.len){note='There is nothing recorded yet. Press REC first.';return}if(auto)return;if(S.jog||S.shu){note='Turn JOG and SHUTTLE off first. The manual asks for this when a video does not play.';return}if(pp>=P.len-.05&&!S.rec){note='The replay is at the end. Go back first, with the bookmarks or the dial.';return}sp=on_('sys','Start Playing at SPEED Lever Speed')?lever():1;on=1;chase=0}
function pause(){if(auto){stopAuto();note='The clip has stopped. The manual does not say whether the output then goes back to the live picture. Here it does.';return}sp=0;chase=0;on=P?.len?1:0}
function speed(){if(!P?.len)return;if(auto){note='The SPEED lever does not work while a clip or playlist plays.';return}if(S.jog||S.shu){note='Turn JOG and SHUTTLE off first.';return}if(pp>=P.len-.05&&!S.rec)return;sp=lever();on=1;chase=0;note=`Speed ${Math.round(sp*100)}%. At another speed than 100% you hear no sound.`}
const SP=[1,2,4,8,16,32,64,128];
function dial(d,hold){const j=hold=='j'||!hold&&S.jog,s=hold=='s'||!hold&&S.shu;if(!j&&!s){note='The dial does nothing while JOG and SHUTTLE are both off.';return}if(busy())return;if(!P?.len){note='There is nothing recorded yet.';return}S.dl+=d*.35;on=1;chase=0;
 if(j){sp=0;const hi=look('prj.set',hold?'[JOG] + Dial':'JOG Speed')=='High',n=hi?P.pr=='Resolution'?9:18:1;pp=Math.max(0,Math.min(P.len-(S.rec?1:0),pp+d*n/fps()));note=`${n} frame${n>1?'s':''} ${d>0?'forward':'back'}.`}
 else{const mx=parseInt(look('prj.set',hold?'[SHUTTLE] + Dial':'SHUTTLE Speed').slice(1)),n=SP.indexOf(mx)+1;shv=Math.max(-n,Math.min(n,shv+d));sp=shv?Math.sign(shv)*SP[Math.abs(shv)-1]:0;note='Turn further for more speed. On the unit a gauge in the replay picture shows the angle. The manual does not picture it.'}}
/* bookmarks and clips */
const lit={bm:()=>P&&P.len>0&&!auto&&P.bm.length<64,in:()=>P&&P.len>0&&!auto&&(m&&/^clip/.test(m[0].id)||ip==null),out:()=>P&&!auto&&(m&&/^clip/.test(m[0].id)||ip!=null&&pos()-ip>=1),mc:()=>P&&!auto&&pos()>=look('prj.set','Default Clip Length')-1e-6&&P.len>0,del:()=>P&&!auto&&P.bm.some(b=>Math.abs(b-pp)<.04)};
function make(a,b){if(P.clips.length>=512){note='The clip list is full: 512 clips.';return}const c={id:uid++,n:'CLIP'+String(P.clips.length+1).padStart(3,'0'),a,b,th:S.out=='R'?null:at(a)};P.clips.push(c);S.tab='clip';cu.clip=P.clips.length-1;note=`${c.n} is made: ${tc(b-a)} long. It is in the clip list.${c.th?'':' It has no small picture yet, because REPLAY is on air.'}`}
function edge(k){if(busy())return;if(m&&/^clip/.test(m[0].id)&&!lst&&!ask){const c=m[0].o,a=k=='in'?pp:c.a,b=k=='in'?c.b:pp;if(b-a<1){note='The clip must stay at least one second long, with the end after the start.';return}c.a=a;c.b=b;note=`${k=='in'?'Start':'End'} of ${c.n} moved to ${tc(pp)}.`;return}
 if(!P?.len){note='There is nothing recorded yet.';return}if(k=='in'){if(ip!=null){note='The start is set already. Press OUT where the clip must end.';return}ip=pos();note='The start of the clip is set. OUT lights up one second further on.';return}
 if(!lit.out()){note=ip==null?'Press IN first.':'A clip must be at least one second long. Wait until OUT is lit.';return}const a=ip;ip=null;make(a,pos())}
const list_=()=>!P?[]:S.tab=='clip'?P.clips:S.tab=='pal'?P.pals[S.pal]:S.tab=='still'?P.st:P.au;
const clampC=()=>{cu.clip=Math.max(0,Math.min((P?.clips.length||1)-1,cu.clip));cu.pal=Math.max(0,Math.min((P?.pals[S.pal].length||1)-1,cu.pal))};
function move(d){const t=S.tab,n=Math.max(1,list_().length);cu[t]=Math.max(0,Math.min(n-1,cu[t]+d))}
function cueC(c){if(S.rec)chase=0;pp=c.a;sp=0;on=1;if(!c.th)c.th=at(c.a)}
function pad(i){const t=S.tab;if(!P){note='No project is open.';return}if(padsel){const c=padsel;padsel=null;return question(`Add to PALETTE ${i+1}?`,['Cancel','OK'],a=>{if(a=='OK')add(c,i)},26,1)}
 const n=Math.floor(cu[t]/8)*8+i,x=list_()[n];if(!x){if(t=='still'||t=='audio')cu[t]=n;note='This pad is empty.';return}cu[t]=n;
 if(t=='clip'||t=='pal'){if(auto){note='Another clip is playing. This one is chosen now.';return}cueC(x);note=`${x.n} is chosen. The replay picture waits at its start. Press AUTO PLAY CLIP to play it on air.`;return}
 if(t=='still'){const q=S.st.find(s=>s.id==x.id&&!s.o),md=ob('still',x,'On/Off');if(q)still(x,0);else{still(x,1);note=`${x.n} is on OUTPUT MAIN only. The display of the unit does not show stills.${md=='Momentary'?' With Momentary it would go away when you let go of the pad. Here you press again.':''}`}return}
 x.on=x.on?0:1;x.t0=wall();note=x.on?`${x.n} plays. There is no sound here.`:`${x.n} stops.`}
function add(c,i){const L=P.pals[i];if(L.length>=64){note='This palette is full: 64 clips.';return}L.push(c);note=`${c.n} is in palette ${i+1}. Hold PALETTE and press pad ${i+1} to see it.`}
function still(x,o){const g=n=>ob('still',x,n),p=o?'In Transition':'Out Transition';if(o){S.st=S.st.filter(s=>s.id!=x.id);S.st.push({id:x.id,n:x.n,h:x.h})}const s=S.st.find(q=>q.id==x.id),ty=g(p),T=ty=='Off'?0:g(p+': Time');Object.assign(s,{ty,d:g(p+': Direction'),o:o?0:1,t0:wall(),T,q:o?T?0:1:T?1:0})}
/* output and automatic play */
function out(k){if(S.tr)S.out=S.tr.to,S.tr=null;if(k==S.out)return;const p=k=='R'?'LIVE IN ▶ REPLAY':'REPLAY ▶ LIVE IN',g=n=>look('tr',p+': '+n),T=g('Time');if(!T){S.out=k;return}S.tr={to:k,q:0,T,t0:wall(),ty:g('Type'),pat:g('Wipe Pattern'),rev:g('Wipe Direction')=='Reverse'}}
const total=i=>P?(i<0?P.clips:P.pals[i]||[]).reduce((a,c)=>a+c.b-c.a,0):0;
function autoP(all,from=0){if(auto){note='A clip or playlist is playing already.';return}if(S.tab!='clip'&&S.tab!='pal'){note='Press CLIP LIST or PALETTE first.';return}const L=list_();if(!L.length){note='There are no clips here yet. Make one with MAKE CLIP.';return}
 auto={L:all?L.slice(from):[L[cu[S.tab]]],all,k:from,i:0,t:0,back:{o:S.tr?S.tr.to:S.out,pp,sp,chase},tab:S.tab};if(all)cu[S.tab]=from;sp=1;on=1;out('R');note=all?'The clips play one after the other on air. Afterwards the output goes back to what it was.':'The clip plays on air. Afterwards the output goes back to what it was.'}
function stopAuto(){if(!auto)return;const b=auto.back;auto=null;pp=b.pp;sp=S.rec?b.sp:0;chase=b.chase&&S.rec;S.dk=0;out(b.o)}

/* ---------- time ---------- */
let last=wall();
function tick(t){const d=Math.min(1,t-last);last=t;run(d,t)}
function run(d,t){if(!S.pw)return;if(S.rec){const o=P.len;P.len=Math.min(43200,P.len+d);const am=look('prj.set','Auto Marker');if(am!='Off'){const q=parseInt(am)*60;if(Math.floor((P.len-recMk)/q)>Math.floor((o-recMk)/q)&&P.bm.length<64)P.bm.push(P.len)}if(P.len>=43200){stopRec();note='The recording has stopped at 12 hours, the most that a project holds.'}}
 if(auto){const a=auto,c=a.L[a.i],l=c.b-c.a;a.t+=d;pp=Math.min(c.b,c.a+a.t);if(!c.th)c.th=at(c.a);if(a.all){const id='pl.'+(a.tab=='clip'?'c':S.pal+1),T=look(id,'Transition: Time')/2;S.dc=look(id,'Transition: Type')[0]=='B'?'#000':'#fff';S.dk=T?Math.max(0,a.i<a.L.length-1?1-(l-a.t)/T:0,a.i?1-a.t/T:0):0;S.dk=Math.min(1,S.dk)}
  if(a.t>=l){if(a.i<a.L.length-1){a.i++;a.t=0;cu[a.tab]=a.k+a.i}else stopAuto()}}
 else if(P?.len){const e=S.rec?Math.max(0,P.len-1):P.len;if(chase){sp=P.len-recMk>=1?1:0;pp=P.len-recMk>=1?e:Math.min(pp,P.len)}else if(sp){pp+=sp*d;if(pp>=e){pp=e;if(S.rec){if(sp>1){sp=1;shv=S.shu?1:0}}else{sp=0;shv=0}}if(pp<=0&&sp<0){pp=0;sp=0;shv=0}}}
 if(S.tr){S.tr.q=Math.min(1,(t-S.tr.t0)/S.tr.T);if(S.tr.q>=1){S.out=S.tr.to;S.tr=null}}
 S.st=S.st.filter(s=>{if(s.T){const q=Math.min(1,(t-s.t0)/s.T);s.q=s.o?1-q:q}return !(s.o&&s.q<=0)});
 for(const x of P?.au||[])if(x?.on&&t-x.t0>=30-(ob('audio',x,'Offset')||0)){if(ob('audio',x,'Loop')=='On')x.t0=t;else x.on=0}}
setInterval(()=>{const t=wall();if(document.hidden||!S.pw){last=t;return}const busy=S.rec||sp||auto||S.tr||S.st.some(s=>s.T&&(s.q<1))||P?.au.some(x=>x?.on);if(!busy&&t-used>60&&t-last<1)return;tick(t);post()},125);

/* ---------- panel ---------- */
const LK=[[/^(rec|stop)$/,'REC Button'],[/^ao:/,'AUDIO OUT Knob'],[/^sel$/,'INPUT SELECT Button'],[/^o[LR]$/,'OUTPUT SELECT Buttons'],[/^lev:/,'SPEED Lever'],[/^sr$/,'SPEED RANGE Button'],[/^ac$/,'CLIP Button'],[/^(al|alp|cue)$/,'PLAYLIST Button'],[/^t:still$/,'STILL Button'],[/^t:audio$/,'AUDIO Button'],[/^t:clip$/,'CLIP LIST Button'],[/^(t:pal|pl:|cpal)/,'PALETTE Button'],[/^p\d$/,'Pads'],[/^pg:/,'Page Buttons'],[/^ml$/,'LIVE IN Button'],[/^c?del$/,'DELETE Button'],[/^in$/,'Mark IN Button'],[/^out$/,'Mark OUT Button'],[/^bm$/,'BOOKMARK Button'],[/^mc$/,'MAKE CLIP Button'],[/^(ex)?(prev|next)$/,'Marker Jump Buttons'],[/^(play|pause|shift)$/,'Play/Pause Buttons'],[/^jog$/,'JOG Button'],[/^shu$/,'SHUTTLE Button'],[/^(d|jd|sd):/,'JOG/SHUTTLE Wheel'],[/^dp$/,'JOG/SHUTTLE Push Button']];
const locked=a=>S.lk&&LK.some(([r,n])=>r.test(a)&&on_('sys.l',n));
function power(o){if(o){S.pw=1;last=wall();return}stopRec();stopAuto();closeAll();ask=padsel=null;S.st=[];S.jog=S.shu=0;S.tr=null;S.pw=0;note='The unit has shut down. Pick the POWER switch on the model to turn it on.'}
function act(a){note='';used=wall();
 if(a=='power'){if(!S.pw)power(1);else if(ask?.off)ask=null;else{closeAll();question('Shutdown?',['OK'],()=>power(0),8,1);ask.off=1;note='Push VALUE to shut down. Press POWER again to cancel. The manual does not show this message.'}return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(a=='card'){if(card)eject();else{card=1;ask=null;load(prjs[0]||null);note='The card is in again.'+(P?' The last project opens.':'')}return post()}
 if(a=='lock'){if(!S.lk&&!PG['sys.l'].items.some(o=>on_('sys.l',o.n)))note='No control is chosen for the lock yet. Choose them in System, Panel Lock.';else{S.lk=1-S.lk;closeAll();done(S.lk?'Panel Locked.':'Lock Released.',47)}return post()}
 if(locked(a)){note='This control is locked. Hold VALUE and MENU together for three seconds to unlock.';return post()}
 let k;if(a=='menu')menu_();else if(a=='exit')back();else if(a=='push')push();else if(a=='hold:push')reset();else if(a=='eject')eject();else if(k=/^(turn|fast):(-?\d+)$/.exec(a))turn(+k[2],k[1]=='fast');else if(k=/^mp:(.+)$/.exec(a))pageTurn(+k[1]);
 else if(a=='ins'){if(ask?.e?.on){ask.e.s.splice(ask.i,0,' ');ask.e.s.length=Math.min(ask.e.n,ask.e.s.length)}else note='This only works while you change a letter in a name.'}
 else if(ask&&!ask.msg)note='Answer the question on the display first, with VALUE.';
 else if(k=/^ao:(.+)$/.exec(a)){S.ao=+k[1];note='This sets the volume of the output. There is no sound here.'}else if(k=/^lev:(.+)$/.exec(a)){S.lev=+k[1];speed()}
 else if(a=='rec')rec();else if(a=='stop'){if(S.rec){stopRec();note='The recording has stopped. The replay stops too, but you can play again at once.'}else note='It is not recording.'}
 else if(a=='skip')skip();
 else if(a=='sel'){const L=['i1','i2','pip','spl'],N=['LIVE IN 1','LIVE IN 2','PinP','SPLIT'];let i=L.indexOf(S.inp);for(let j=1;j<=4;j++)if(look('sys.i',N[(i+j)%4])=='Enable'){i=(i+j)%4;break}S.inp=L[i];note=`Input: ${N[i]}.`;sync()}
 else if(a=='oL'||a=='oR'){if(a=='oR'&&!P?.len)note='There is nothing recorded yet, so REPLAY is black.';out(a[1])}
 else if(k=/^t:(.+)$/.exec(a)){if(m)closeAll();S.tab=k[1]}else if(k=/^pl:(\d)$/.exec(a)){if(m)closeAll();S.pal=+k[1];S.tab='pal';cu.pal=0;note=`Palette ${S.pal+1}. ${P?.pals[S.pal].length?'':'It is empty.'}`}
 else if(k=/^p(\d)$/.exec(a))pad(+k[1]);else if(k=/^pg:(.+)$/.exec(a)){const t=S.tab,n=Math.max(1,list_().length),q=Math.floor(cu[t]/8)+ +k[1];if(q<0||q*8>=n)note='There is no other page.';else cu[t]=q*8}
 else if(a=='ml'){S.ml=1-S.ml;note=S.ml?'IN, OUT, BOOKMARK and MAKE CLIP now count from the live picture, the end of the recording.':'IN, OUT, BOOKMARK and MAKE CLIP now count from the place where the replay is.'}
 else if(a=='bm'){if(!busy()){if(!lit.bm())note=P?.bm.length>=64?'A recording holds 64 bookmarks at most.':'There is nothing recorded yet.';else{P.bm.push(pos());P.bm.sort((x,y)=>x-y);note='Bookmark set.'}}}
 else if(a=='del'){if(!busy()){if(!lit.del())note='DELETE only works at a bookmark. Go there with |◀ or ▶|.';else{P.bm=P.bm.filter(b=>Math.abs(b-pp)>=.04);note='The bookmark is deleted.'}}}
 else if(a=='prev'||a=='next'){if(!busy()&&P?.len){chase=0;const g=sp>0?.6:.04;jump(a=='prev'?P.bm.filter(b=>b<pp-g).at(-1)??0:P.bm.find(b=>b>pp+.04)??P.len)}}
 else if(a=='exprev'||a=='exnext'){if(!busy()&&P?.len){chase=0;jump(a=='exprev'?0:P.len)}}
 else if(a=='in'||a=='out')edge(a);else if(a=='mc'){if(!busy()){if(!lit.mc())note=`This needs at least ${look('prj.set','Default Clip Length')} seconds of recording before this point.`;else make(pos()-look('prj.set','Default Clip Length'),pos())}}
 else if(a=='play')play();else if(a=='pause')pause();else if(a=='shift'){const T=look('prj.set','Time-Shift Delay Time');if(!busy()){if(!S.rec)note='Delayed play works while you record.';else if(P.len<T)note=`There are not yet ${T} seconds recorded.`;else{chase=0;pp=P.len-T;sp=1;on=1;S.jog=S.shu=0;note=`The replay now runs ${T} seconds behind the live picture.`}}}
 else if(a=='jog'){S.jog=1-S.jog;S.shu=0;if(shv){shv=0;sp=0}}else if(a=='shu'){S.shu=1-S.shu;S.jog=0;if(shv){shv=0;sp=0}}else if(a=='dp'){if(S.shu){S.shu=0;shv=0;if(!auto)sp=0;note='Shuttle is off.'}else note='Pressing the dial only turns shuttle off.'}
 else if(k=/^(d|jd|sd):(-?\d+)$/.exec(a))dial(+k[2],k[1]=='d'?'':k[1][0]);
 else if(a=='sr'){S.sr=1-S.sr;note='The manual only says that this button switches between ranges of speed for the lever, not which ranges. So here only its light changes.'}
 else if(a=='ac')autoP(0);else if(a=='al')autoP(1);else if(a=='alp')autoP(1,cu[S.tab]);else if(a=='cue'){const L=list_();if(!busy()&&/clip|pal/.test(S.tab)&&L[0]){cu[S.tab]=0;cueC(L[0])}}
 else if(a=='cdel'){const c=list_()[cu[S.tab]];if(busy());else if(!/clip|pal/.test(S.tab)||!c)note='Show the clip list or a palette with a clip first.';else{closeAll();delClip(c,S.tab=='pal')}}
 else if(a=='cpal'){const c=P?.clips[cu.clip];if(S.tab!='clip'||!c)note='Show the clip list and choose a clip first.';else add(c,S.pal)}
 else if(a=='pmenu'){closeAll();go('pad.'+{still:'s',audio:'a',clip:'c',pal:'p'}[S.tab]+'/Clear All')}
 post()}
/* practice help: thirty seconds of recording at once */
function skip(){if(!P||!card){note=card?'No project is open.':'There is no card in the slot.';return}if(auto){note='Wait until the clip has ended.';return}const r=S.rec;if(!r&&P.len&&P.bm.length<64)P.bm.push(P.len);P.seg.push({t:P.len,w:wall()-30,s:SRC});P.len+=30;if(r){mark()}else{pp=P.len;sp=0;on=1}note='Practice help: there are 30 more seconds of recording. The unit itself cannot do this.'}
/* open a line from the list beside the panel: "page/line" */
const UP={'prj.u':'prj'},parent_=id=>M.cats.includes(id)?'main':UP[id]||Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=lst=padsel=null;ctx=null;let ex='';
 if(OB.test(id)){if(!card)card=1;if(!P)load(prjs[0]||(prjs=[fresh(nw(),'Frame Rate')],newName='',prjs[0]));if(auto)stopAuto();if(/^clip/.test(id)){if(!P.clips.length){if(P.len<8)skip();make(Math.max(0,P.len-7),P.len);ex='For practice there is now a clip to look at.'}if(id=='clip.p'&&!P.pals[S.pal].length)P.pals[S.pal].push(P.clips[0]);S.tab=id=='clip'?'clip':'pal';clampC()}else S.tab=id;openObj();note=ex}
 else{if(PJ.test(id)&&!P)load(prjs[0]||(prjs=[fresh(nw(),'Frame Rate')],newName='',prjs[0]));const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));m=path.map(p=>({id:p,cur:0,o:/^(prj\.u|exp)$/.test(p)?P:null}));path.forEach((p,k)=>{if(k<path.length-1){const nx=path[k+1],q=rows(p).findIndex(x=>x.to==nx||nx=='prj.u'&&x.n=='Project Utility');m[k].cur=Math.max(0,q)}});note=''}
 const o=it(id,n),shw=o=>{if(!o.when)return;const w=it(id,o.when[0]);shw(w);if(!o.when[1].includes(String(raw(id,w)))){setv(id,w,o.when[1][0]);sync()}};shw(o);top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
function menu(){if(lst){if(lst.k=='move'){const L=lst.L,p=Math.min(Math.floor((L.length-1)/8),Math.floor(lst.at/8)),i=L.indexOf(lst.c),NR=x=>String(x+1).padStart(3,'0');return {title:lst.t,page:`${p+1}/${Math.ceil(L.length/8)}`,pad:i%8,rows:[],foot:['Select','Cancel','Move'],fi:lst.ph?lst.fi:null,mv:{at:lst.at,p,n:'CLIP-'+NR(i),th:lst.c.th,l:lst.at==0?'001':lst.at>=L.length?NR(L.length-1):NR(lst.at-1)+'-'+NR(lst.at),c:L.slice(p*8,p*8+8).map((c,j)=>({no:NR(p*8+j),n:c.n,d:hms(c.b-c.a),i:hms(c.a),th:c.th,sel:c==lst.c}))}}}
  if(!lst.pic)return {title:lst.t,none:1,rows:[]};const p=Math.floor(lst.cur/7);return {title:lst.t,page:lst.k=='still'?'1/2':`${p+1}/${Math.ceil(lst.r.length/7)}`,pad:lst.k=='still'?ctxI%8:null,rows:lst.r.slice(p*7,p*7+7).map((r,i)=>({t:r[0],c:r.slice(1),cur:i+p*7==lst.cur}))}}
 if(!m)return null;const {id}=top(),o=cur(),pl=plan(id),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o||x.ft?.includes(o))),ev=ed?.i!=null?o.o[ed.i]:undefined,X={title:title(id)};if(ctx){X.pad=ctxI%8;X.th=id=='audio'?'a':id=='still'?(ctx.f?{h:ctx.h}:null):ctx.th}if(si<0)return {title:title(id),none:1,rows:[]};
 const q=pl.segs[si],ft=q.r.find(x=>x.ft)?.ft;return {...X,page:q.n,top:q.top,p:q.p,foot:ft&&ft.map(x=>x.n),fi:ft?ft.indexOf(o):null,rows:q.r.filter(x=>!x.ft).map(x=>x.o?{t:x.t,v:x.o==o&&ev!==undefined?sh(id,o,ev):sh(id,x.o),dim:x.dim,cur:x.o==o,ed:x.o==o&&!!ed,wd:x.o==o&&ed&&o.t=='opt'?Math.max(...o.o.map(v=>v.length)):0}:{t:x.t,v:x.v||''})}}
const LI=(k,a,b,on,e)=>`<button data-r="${k}" class="${on?'on':''}"><span>${esc(a)}</span><span class="${e?'ed':''}">${esc(b||'')}</span></button>`;
function list(){const el=$('#list');let h='';if(lst){if(!lst.pic&&lst.r)h=`<b>${esc(lst.t)}</b><p>The manual does not picture this list, so this is a plain list, not the real layout.</p>${lst.r.map((r,i)=>LI(i,r[0],r[1],i==lst.cur)).join('')}`}
 else if(m){const {id}=top(),pl=plan(id),r=rows(id),i=top().cur,from=r.length-pl.rest.length;if(pl.rest.length)h=`<b>${esc(title(id))}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return LI(k,o.n,on&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o),on,on&&ed)}).join('')}`}
 el.hidden=!h;if(el.innerHTML!=h&&el._h!=h){el.innerHTML=h;el._h=h;const on=el.querySelector('.on');el.scrollTop=on?Math.max(0,on.offsetTop-el.offsetTop-160):0}}
const cx=$('#c').getContext('2d'),ox=$('#o').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
let whyH='';function why(){let h=note?`<p>${esc(note)}</p>`:'';if(ask){h+=ask.e?`<b>${esc(ask.e.l)}</b><p>${ask.e.on?'Turn VALUE to choose the letter, push when it is right. EXIT deletes it.':'Turn VALUE to a letter and push to change it. Turn on to OK when the name is right. You can also type on your keyboard, as with a USB keyboard on the unit.'}</p>`:ask.msg?`<b>${esc(ask.r[0])}</b><p>Push VALUE to close this message.</p>`:`<b>${esc(ask.r.join(' '))}</b><p>Turn VALUE to choose, push to confirm.</p>`;if(ask.x)h+='<p class="o">The manual names this message but does not picture it, so the words on the unit can differ.</p>';h+=pg(ask.p)}
 else if(lst)h+=(lst.k=='move'?`<b>Move the clip</b><p>${lst.ph?'Choose Move, Select to pick another place, or Cancel.':'Turn VALUE to put the green line at the new place, then push.'}</p>`:`<b>${esc(lst.r[lst.cur][0])}</b><p>Turn VALUE to choose, push to pick it.</p>${/still|title/.test(lst.k)?'<p class="o">These are the files in the picture in the manual.</p>':''}`)+pg(lst.p);
 else if(m){const o=cur();if(o){const ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${o.def==null&&o.pic!=null&&!o.no?'<p class="o">The value shown before you change it comes from that picture.</p>':o.no&&o.n!='Pad Color'?'<p class="o">The value shown before you change it is only a stand-in.</p>':''}${pg(o.p)}`}}
 else if(!note)h=`<b>Practice panel</b><p>${P?.len?'Press PLAY, make clips with MAKE CLIP, or put REPLAY on air.':'Press REC to start. About one second later you see the replay at the right.'}</p><p class="o">Roland does not give the light colour of every button. Those light up plain white here: DELETE, MENU, AUTO PLAY CLIP, JOG, MARKER LIVE IN, BOOKMARK, MAKE CLIP, STILL, AUDIO, PALETTE and the sound pads.</p>${pg([16,20])}`;if(whyH!=h){whyH=h;$('#why').innerHTML=h}}
/* everything that the display and the lights need, as plain data */
function view(){const t=wall(),c=clampC();S.now=t;S.prj=P?.n||'';S.clock=clock();S.lv={...SRC,w:t};S.len=P?.len||0;S.rv=P?.len?at(pp):null;S.sd=card;const free=card?Math.max(0,46020-prjs.reduce((a,q)=>a+q.len,0)):null;S.free=free==null?'--H--M':z2(Math.floor(free/3600))+'H'+z2(Math.floor(free/60%60))+'M';S.fc=free==null?'':free<=900?'#ff4a3d':free<=1800?'#ffe23a':'';
 S.rt=P&&(P.len||S.rec)?tc(P.len,1):'--:--:--:--';if(P&&!P.len&&!S.rec)S.rt='00:00:00'+(fps()==50?':':';')+'00';const x=Math.abs(shv)?`x${sp}`:`${Math.round(sp*100)}%`;S.spd=x;S.ic=!on||!P?.len?'':sp==0?'pause':sp>1?'ff':sp<-1?'rr':sp>0?'play':'rev';S.dk=auto?S.dk:0;S.tq=null;
 if(auto){const a=auto,l=a.L.reduce((q,c)=>q+c.b-c.a,0),e=a.L.slice(0,a.i).reduce((q,c)=>q+c.b-c.a,0)+a.t;S.pt=tc(e);S.bar='b';S.q=Math.min(1,e/l);S.left=on_('sys','OSD Remaining Time Display')?tc(l-e):'';S.lf='-'+tc(l-e);S.tq=S.q}
 else{S.pt=P?.len?tc(pp,1):S.rt;S.bar='g';S.q=P?.len?pp/P.len:0;S.left=S.lf=''}const L=P?.len||1;S.bm=(P?.bm||[]).map(b=>b/L);S.in=ip==null?null:ip/L;S.mk=P?.len?S.ml?1:pp/L:null;
 const T=S.tab,A=list_(),b=Math.floor(cu[T]/8)*8,NW=T=='clip'?3:2;S.cells=N8.map(i=>{const c=A[b+i],sel=b+i==cu[T],no=String(b+i+1).padStart(NW,'0');if(!c)return T=='still'||T=='audio'?{no,sel}:null;const id=T=='pal'?'clip':T,co=ob(id,c,'Color'),q={no,sel,n:c.n,c:co=='Off'?'':co};
  if(T=='still')return {...q,h:c.h,m:ob(id,c,'On/Off'),on:S.st.some(s=>s.id==c.id)?1:0};if(T=='audio'){const e=c.on?t-c.t0:0;return {...q,d:'DUR 00:00:30',m:(ob(id,c,'Loop')=='On'?'Loop ':'')+ob(id,c,'On/Off'),...(c.on?{q:Math.min(1,e/30),rem:hms(30-e)}:{})}}
  q.d=tc(c.b-c.a);q.i=tc(c.a,1);q.th=c.th;if(auto&&auto.tab==T&&auto.L[auto.i]==c&&(!auto.all||auto.k+auto.i==b+i)){q.q=auto.t/(c.b-c.a);q.rem=tc(c.b-c.a-auto.t)}return q});S.num=T=='still'||T=='audio'?`${cu[T]+1}/16`:A.length?`${cu[T]+1}/${A.length}`:'';
 S.mn=menu();S.dlg=ask?{r:ask.r||[],o:ask.o||[],i:ask.i,...(ask.e?{e:{...ask.e,s:Array.from({length:ask.e.n},(_,i)=>ask.e.s[i]||' ')},bl:S.bl}:{})}:null;
 const l=S.L={},f=(k,v,c)=>l[k]=v?c:0;f('rec',S.rec,'Red');['i1','i2','pip','spl'].forEach((k,i)=>f('in'+i,S.inp==k,'Green'));for(const k in TABS)f('t:'+k,T==k,/still|audio|pal/.test(k)?'white':'Green');const pc=ob('pad.p',null,'Pad Color');N8.forEach(i=>l['p'+i]=A[b+i]?T=='still'?'Yellow':T=='pal'?pc:T=='audio'?'white':'Green':0);if(padsel){l['t:pal']=['white',0];N8.forEach(i=>l['p'+i]=[pc,0])}
 /* white: Roland does not give the colour */f('ml',S.ml,'white');for(const k of ['bm','in','out','mc'])f(k,lit[k](),k=='bm'||k=='mc'?'white':'Green');f('del',lit.del(),'white');f('ac',auto&&!auto.all,'white');f('al',auto&&auto.all,'Green');const o=S.tr?S.tr.to:S.out;f('oL',o=='L','Red');f('oR',o=='R','Red');f('play',on&&sp!=0,'Green');f('jog',S.jog,'white');f('shu',S.shu,'Green');f('sr',S.sr,'Green');f('menu',m||lst,'white');f('exit',0);}
function post(){view();const L=P20.lights(S),q=c=>Array.isArray(c)?c[S.bl||0]:c;document.querySelectorAll('[data-l]').forEach(b=>{const c=q(L[b.dataset.l]);if(b._c==c)return;b._c=c;if(b.tagName=='I')b.style.background=c==P20.C.off||c==P20.C.dark?'#3a4042':c;else{b.style.borderColor=c;b.style.color=c}});document.querySelectorAll('[data-v]').forEach(e=>{e.value=S[e.dataset.v]});
 P20.draw(cx,1059,596,S);P20.main(ox,480,270,S);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify(S)),h:document.documentElement.offsetHeight}},'*')}
S.bl=0;setInterval(()=>{if(document.hidden)return;S.bl=1-S.bl;if(S.pw&&(padsel||ask?.e?.on))post()},400);
document.addEventListener('click',e=>{const q=e.target.closest('[data-r]');if(q&&(m||lst)){const k=+q.dataset.r;note='';used=wall();if(lst){if(lst.cur==k)push();else lst.cur=k}else{const same=k==top().cur;if(!same&&ed)back();ask=null;top().cur=k;if(same)push()}return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press on VALUE puts the default back; holding a turn button or a marker button repeats it */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(a=='push')ht=setTimeout(()=>{held=1;act('hold:push')},800);const k=/^(turn|d|jd|sd|pg):(-?1)$|^(prev|next)$/.exec(a);if(k)ht=setTimeout(()=>{held=1;const r=()=>{act(k[1]=='turn'?'fast:'+k[2]:a);ht=setTimeout(r,k[1]=='sd'||k[3]||k[1]=='pg'?400:150)};r()},500)});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.v)act(`${d.v}:${e.target.value}`)});
document.addEventListener('keydown',e=>{if(!ask?.e||e.ctrlKey||e.metaKey||e.target.closest?.('button')&&/^( |Enter)$/.test(e.key))return;const q=ask.e;if(e.key=='Backspace'||e.key=='Delete'){const i=e.key=='Delete'?ask.i:ask.i-1;if(i>=0&&i<q.n){q.s.splice(i,1);ask.i=i}}else if(e.key=='ArrowLeft')ask.i=Math.max(0,ask.i-1);else if(e.key=='ArrowRight')ask.i=Math.min(q.n+1,ask.i+1);else if(e.key=='Enter'){push();e.preventDefault();return post()}else if(CH.includes(e.key)&&ask.i<q.n){for(let j=0;j<ask.i;j++)q.s[j]??=' ';q.s.splice(ask.i,0,e.key);q.s.length=Math.min(q.n,q.s.length);ask.i++}else return;q.on=0;e.preventDefault();post()});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';used=wall();if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
S.lev=1;document.fonts?.ready.then(post);document.fonts?.load?.('400 25px "Noto Sans Mono"').then(post);sync();post();window.__sim={S,act,go,val,plan,look,rows,sh,run,step:d=>{const n=Math.ceil(d/.125);for(let i=0;i<n;i++)run(d/n,wall())},post,get P(){return P},get pp(){return pp},get sp(){return sp},get auto(){return auto},get m(){return m},get note(){return note},get ask(){return ask},get lst(){return lst},cur:()=>m&&cur()};
}
