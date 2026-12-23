/* SR-20HD practice panel: a working copy of the switching, the four knobs under the display and the whole menu. */
{
const S=SR20.start(),M=SR20MENU,PG=M.pages,$=s=>document.querySelector(s),URL_='https://static.roland.com/assets/media/pdf/SR-20HD_reference_eng07_W.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),CH=['1','2','3','4'].map(n=>'AUDIO IN '+n).concat('HDMI IN 1','HDMI IN 2'),SL=['AUDIO 1','AUDIO 2','AUDIO 3','AUDIO 4','HDMI 1','HDMI 2'],CID=['ain.1','ain.2','ain.3','ain.4','ain.h1','ain.h2'],KN=['LINE IN','USB AUDIO','PLAYER','MAIN'],KID=['ain.l','ain.u','ain.pl','aout.m'],ABC=[...'ABCDE'];
const K=(a,t,l,x)=>`<button class="k" data-a="${a}" data-l="${l||a}"${x?` aria-label="${x}"`:''}>${t}</button>`,B=(a,t,x)=>`<button class="b" data-a="${a}"${x?` aria-label="${x}"`:''}>${t}</button>`,G=(h,b,c='')=>`<div class="g ${c}"><h3>${h}</h3><div>${b}</div></div>`;
$('#a').innerHTML=`<div class="mon"><canvas id="c" width="1059" height="596" role="img" aria-label="Display of the unit"></canvas><p>The card size and free space are the ones in the picture in the manual (page 46).</p></div>
<div class="fs">${[1,2,3,4].map(n=>`<div class="g"><h3>F${n}</h3><div>${B(`f${n}:-1`,'◀',`Turn F${n} left`)}${B('f'+n,'push',`Push F${n}`)}${B(`f${n}:1`,'▶',`Turn F${n} right`)}</div></div>`).join('')}</div>
<div class="ctl">${K('menu','MENU')}${K('exit','EXIT')}${B('turn:-1','VALUE ◀','Turn VALUE left')}${B('push','VALUE<br>push','Push VALUE')}${B('turn:1','▶ VALUE','Turn VALUE right')}</div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
${G('Shown under the pictures',K('arec','AUDIO REC')+K('vrec','VIDEO REC')+K('strm','STREAM')+K('air','REC/ON AIR'))}
${G('INPUT, KEY and AUTO SW',K('i1','HDMI IN 1')+K('i2','HDMI IN 2')+K('i3','STILL 1')+K('i4','STILL 2')+K('key','KEY')+K('auto','AUTO SW TAKE'),'big')}
<div class="two">${G('SCENE/VIDEO FUNCTION',ABC.map(k=>K('s'+k,k)).join(''))}${G('AUDIO FUNCTION',[1,2,3,4,5].map(k=>K('f_'+k,k,'f'+k,'Audio function '+k)).join(''))}</div>
<div class="ch">${CH.map((n,i)=>`<div class="g"><h3>${SL[i]}</h3>${K('st:'+i,'SETUP','st'+i,n+' SETUP')}${K('mu:'+i,'MUTE','mu'+i,n+' MUTE')}<input type="range" data-v="${i}" min="0" max="1" step=".01" value="0" aria-label="${n} fader"><output id="o${i}"></output></div>`).join('')}</div>
<div class="kn"><div class="g"><h3>Others</h3>${K('setup','SETUP','setup','SETUP of the other channels')}</div>${KN.map((n,i)=>`<div class="g"><h3>${n}</h3><input type="range" data-n="${i}" min="0" max="1" step=".01" value="0" aria-label="${n} knob"><output id="q${i}"></output></div>`).join('')}</div>
<div class="two">${G('Held together',B('eject','EXIT held<br>+ MENU')+B('lock','VALUE + MENU<br>3 seconds'))}</div>`;

/* ---------- menu ---------- */
const val={};let m=null,ask=null,ed=null,lst=null,note='',pm=null;          // m: [{id,cur}, ...]; lst = a list of files; pm = what the area with four settings shows
const key=(id,o)=>id+'|'+o.n;
const MAIN={id:'main',n:'Setup Menu',items:M.cats.map(c=>({n:PG[c].n,what:PG[c].what,p:PG[c].p,t:'enter',to:c}))},page=id=>id=='main'?MAIN:PG[id];
const it=(id,n)=>{const o=page(id).items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const raw=(id,o)=>val[key(id,o)]??(o.def??o.pic??null),look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>{val[key(id,it(id,n))]=v},on_=(id,n)=>look(id,n)=='On';
const top=()=>m.at(-1),met=(id,o)=>!o.when||met(id,it(id,o.when[0]))&&o.when[1].includes(String(look(id,o.when[0])));
/* what is on the SD card and in the unit. The card starts empty, because the manual does not say what a new unit holds */
const mem={still:{},audio:{},safe:null},files={},svc={1:0,2:0};
const STAR={'Still Memory':'still','Audio Memory':'audio'};
/* pages of the display that the manual pictures, then the other lines */
function plan(id){const P=page(id),f=SR20PIC(id),used=new Set,g=n=>look(id,n);
 const segs=(f?f(g):[]).map(q=>({...q,r:q.r.map(x=>{if(!x)return {t:''};if(x=='__Save'){const o=it(id,'Save');used.add(o);return {t:'',o,foot:1}}if(x[0]=='~')return {t:x.slice(1)||(id=='sys.t'?clock():'')};const i=x.indexOf('>'),t=i<0?x:x.slice(0,i),n=i<0?x:x.slice(i+1),o=P.items.find(y=>y.n==n);if(!o)throw Error('layout '+x);used.add(o);return met(id,o)?{t,o}:{t:''}})}));
 return {segs,rest:P.items.filter(o=>!used.has(o)&&met(id,o))}}
const clock=()=>{const d=new Date,z=n=>String(n).padStart(2,'0'),D=[d.getFullYear(),z(d.getMonth()+1),z(d.getDate())],f=look('sys.t','Date Format');return (f[0]=='M'?[D[1],D[2],D[0]]:f[0]=='D'?[D[2],D[1],D[0]]:D).join('/')+' '+[d.getHours(),d.getMinutes(),d.getSeconds()].map(z).join(':')};
const rows=id=>{const q=plan(id);return [...q.segs.flatMap(s=>s.r.filter(r=>r.o).map(r=>r.o)),...q.rest]},cur=()=>rows(top().id)[top().cur];
const fps=()=>on50()?50:59.94,on50=()=>look('sys','Frame Rate')=='50 Hz';
const pad=id=>/^ain\.\d$/.test(id)?+on_(id,'PAD'):undefined;
const sh=(id,o,v=raw(id,o))=>{if(o.t=='enter')return '[Enter]';if(o.t=='exec')return /\.p$/.test(id)?'[Load]':'[Exec]';if(o.t=='info')return id.startsWith('str.')&&/^(URL|Stream Key)$/.test(o.n)?(svc[id.slice(-1)]?'(filled in)':''):o.v;
 if(v==null)return '';if(STAR[o.n]&&/^\d$/.test(v))return (mem[STAR[o.n]][v]?'*':'')+v;if(v=='Safety Image'&&o.n=='Still Memory')return (mem.safe?'*':'')+v;
 if(id=='aout.m'&&o.n=='Delay')return `${v.toFixed(1)}ms (${(v*fps()/1000).toFixed(1)}frame)`;return M.fmt(o,v,pad(id))};
const title=id=>page(id).n;
const open_=id=>{if(!m)m=[];m.push({id,cur:0})};
/* a question on the display. i = the choice that is marked first: Cancel. x = the manual does not picture this one */
const question=(r,o,f,p,x,right)=>ask={r:[].concat(r),o,i:0,f,p,x,right},done=(t='Completed',p,f)=>ask={r:[t],o:[],i:0,f:f||(()=>{}),p,x:1,msg:1};
function push(){if(ask){const q=ask;ask=null;q.f(q.o[q.i]);return}if(lst)return pickFile();if(!m)return;const {id}=top(),o=cur();if(!o)return;
 if(ed){const e=ed;ed=null;if(e.i!=null)val[key(id,o)]=o.o[e.i];after(id,o,e.was);return}
 if(o.t=='enter'){const f={'sd.o':'over','sd.l':'load','sd.d':'del'}[o.to];return f?openFiles(f):open_(o.to)}if(o.t=='exec')return exec(id,o);
 if(o.t=='info')return info(id,o);
 if(why_(id,o))return;ed=o.t=='opt'?{i:Math.max(0,o.o.indexOf(String(raw(id,o)??o.o[0]))),was:raw(id,o)}:{was:raw(id,o)}}
/* lines that depend on another setting (pages 12, 38 and 71) */
function why_(id,o){if(id=='as'&&o.n=='SW'&&!on_('tr','PGM Direct')){note='Automatic switching cannot be used while PGM Direct is Off (Transition menu).';return 1}return 0}
function info(id,o){note=o.n=='Status'?'On the unit this line reports the real signal. There is none here.':/USB Memory|SD Card \(rec\)/.test(o.n)&&id.startsWith('imp')?`There is no ${/rec/.test(o.n)?'recorded video':'USB flash drive'} here. On the unit you choose a file from a list, then OK.`:o.n=='Delete Video Memory'?'There is no video in this place.':/^(Start|End) Time$/.test(o.n)?'This appears once the place holds a video.':o.n=='Use Web App'?'':id=='sys.t'&&o.n=='Manual'?'On the unit this opens a page where you set Date and Time and close it with Set (page 9). The clock here follows your computer.':/Speed Test|USB Memory: Eject|MAC|Version|Link|NTP|Time Zone/.test(o.n)?'On the unit this line works with the real card, drive or network. There is none here.':/IP|Mask|Gateway|DNS|ID|Passphrase/.test(o.n)?'You type this on the unit. There is no network here, so it stays as it is.':'';if(o.n=='Use Web App')web(id)}
function web(id){ask={r:[],o:['Cancel'],i:0,web:1,p:40,f:()=>{if(/^str\.\d$/.test(id)){svc[id.slice(-1)]=1;note='On the unit, the web page now sends the address and the stream key. This practice panel acts as if that happened. No real service is contacted.'}else note='On the unit you fill in these settings on that web page.'}}}
const delay=(t,f)=>setTimeout(()=>{f();post()},t),memOf=id=>look(id,id=='imp.s'?'Still Memory':'Audio Memory');
function exec(id,o){const n=o.n;
 if(id=='fn.copy'||id=='af.copy')return question('Are you sure you want to copy?',['Cancel','OK'],a=>{if(a!='OK')return;const A=look(id,'Source').slice(-1),Z=look(id,'Destination').slice(-1),p=id.slice(0,2)+'.';if(A!=Z){const src=PG[p+A].items.map(x=>raw(p+A,x));PG[p+Z].items.forEach((x,i)=>{if(src[i]!=null)val[key(p+Z,x)]=src[i]})}sync();note=`Button ${Z} now has the settings of button ${A}.`},id=='fn.copy'?16:37);
 if(n=='Import from Internal')return openFiles(id=='imp.s'?'still':'audio');
 if(/^Delete (Still|Audio) Memory/.test(n)){const k=id=='imp.s'?'still':'audio',v=memOf(id),has=v=='Safety Image'?mem.safe:mem[k][v];if(!has){note='This place is empty.';return}return question('Are you sure you want to delete?',['Cancel','OK'],a=>{if(a!='OK')return;if(v=='Safety Image')mem.safe=null;else delete mem[k][v];sync();done('Completed',22)},22)}
 if(id=='imp.c')return capture(look(id,'Capture Source'));
 if(/\.p$/.test(id))return question('Are you sure you want to load preset?',['Cancel','OK'],a=>{if(a=='OK')note=`On the unit, "${n}" now replaces PAD, Analog Gain, HPF 75 Hz and EQ of this input. The manual does not print the values, so nothing changes here.`},31);
 if(n=='Use Web App')return web(id);
 if(id=='net'){note='There is no phone on USB CONTROL here. On the unit the display changes from "Tethering:---" to "Tethering:Up".';return}
 if(id=='sd.s')return question('Are you sure you want to save?',['Cancel','OK'],a=>{if(a!='OK')return;const f=it('sd.s','File Name').v;files[f]=snap();m.pop();done('Completed',48)},48);
 if(n=='SD Card: Eject')return eject();
 if(n=='SD Card: Format')return question('SD Card: Format',['Cancel','OK'],a=>{if(a!='OK')return;for(const k of ['still','audio'])mem[k]={};mem.safe=null;for(const k in files)delete files[k];sync();done('Completed',7)},7,1);
 if(n=='Shut Down')return shut();
 if(n=='Factory Reset')return question(['Factory Reset.','All settings will be lost!'],['Cancel','OK'],a=>{if(a!='OK')return;for(const k in val)delete val[k];svc[1]=svc[2]=0;const q=S.fl,k=S.kn;stopAll();Object.assign(S,SR20.start());S.fl=q;S.kn=k;m=null;pm=null;q.forEach((v,i)=>put(CID[i],'Level',dB(v)));k.forEach((v,i)=>put(KID[i],'Level',dB(v)));sync();done('Completed',50)},50)}
const shut=()=>question(['Shut Down?','Cancel : Press the power button again.'],['OK'],()=>{power(0)},7);
const eject=()=>question('SD Card: Eject',['Cancel','OK'],a=>{if(a!='OK')return;done('The SD Card is safe to remove',7);note=''},7,1);
function capture(src){const k=KEY(src);if(!SR20.valid(S,k)){note='There is no picture on that source to take a still from.';return}const c=k=='i3'?S.s1:{h:k=='i1'?8:205,n:SR20.nm[k]};S.s2={h:c.h,n:'STILL from '+c.n.replace(/\.\w+$/,'')};sync();done('Capture completed.',22)}
/* what a settings file holds, and the parts that System Only brings back (page 49) */
const snap=()=>({v:JSON.stringify(val),f:`1080${on50()?'p50':'p29.97'}`,d:clock().slice(0,16)});
const SYS=/^(net|str|rec|sys)/;
function openFiles(k){const r=k=='still'||k=='audio'?SR20FILES[k]:Object.keys(files).sort().map(n=>[n,look('sys','Stream/Rec Format'),files[n].d]);if(!r.length){note='There is no settings file on the card yet. Make one with Save Settings as.';return}lst={k,r,cur:0}}
function pickFile(){const l=lst,f=l.r[l.cur][0];
 if(l.k=='still'||l.k=='audio'){const id=l.k=='still'?'imp.s':'imp.a',v=memOf(id);return question('Are you sure you want to import?',['Cancel','Preview','OK'],a=>{if(a=='Preview'){question('Are you sure you want to import?',['Cancel','Preview','OK'],ask0,19);note=l.k=='still'?'Preview shows the still on HDMI OUT PVW, not on this display.':'Preview plays the file through PLAYER/SRT In. There is no sound here.';return}ask0(a)},l.k=='still'?19:35);
  function ask0(a){if(a=='Preview')return pickFile();if(a!='OK')return;const c={n:f,h:(l.cur*67+30)%360};if(v=='Safety Image')mem.safe=c;else mem[l.k][v]=c;lst=null;sync();done('Completed',19)}}
 const N={over:['save','save?',48],load:['load','load?',49],del:['delete','delete?',49]}[l.k];
 question([`Are you sure you want to ${N[1]}`,`"${f}"`],l.k=='load'?['Cancel','OK','System Only']:['Cancel','OK'],a=>{if(a=='Cancel')return;if(l.k=='over')files[f]=snap();else if(l.k=='del'){delete files[f]}else{const q=JSON.parse(files[f].v),all=a=='OK';for(const k in val)if(all||SYS.test(k))delete val[k];for(const k in q)if(all||SYS.test(k))val[k]=q[k];S.nmf=f.replace(/\.sr20$/,'');sync()}lst=null;done('Completed',N[2])},N[2],0,l.k=='load')}
const clamp=(o,v)=>Math.round(Math.max(o.min,Math.min(o.max,v))*100)/100;
/* one step of a value; frequencies move in small musical steps, silent (-INF) lies below the lowest number */
const step=(o,v,d)=>{if(o.t=='opt')return o.o[Math.max(0,Math.min(o.o.length-1,o.o.indexOf(String(v))+Math.sign(d)*Math.max(1,Math.abs(d)>5?3:1)))];v=v??(o.min>0||o.inf?o.min:Math.max(o.min,0));if(o.hz)return clamp(o,Number((v*2**(d/6)).toPrecision(3)));if(o.inf&&v<=-80.05&&d>0)return clamp(o,-80+(d-1)*o.step);const r=clamp(o,v+d*o.step);return o.inf&&r<-80?o.min:r};
function turn(d,big){if(ask){ask.i=Math.max(0,Math.min(ask.o.length-1,ask.i+d));return}if(lst){lst.cur=Math.max(0,Math.min(lst.r.length-1,lst.cur+d));return}
 if(!m){if(pm?.n>1){pm.pg=Math.max(0,Math.min(pm.n-1,pm.pg+d));pm.w={}}else note='VALUE changes the page when the lower area has more than four settings.';return}
 const {id}=top(),n=rows(id).length;if(!ed){top().cur=Math.max(0,Math.min(n-1,top().cur+d*(big?3:1)));return}
 const o=cur();if(ed.i!=null){ed.i=Math.max(0,Math.min(o.o.length-1,ed.i+d*(big?5:1)));return}val[key(id,o)]=step(o,raw(id,o),d*(big?10:1));sync()}
function after(id,o,was){const v=raw(id,o);if(id=='sys.l'&&o.n=='All')for(const x of PG[id].items)val[key(id,x)]=v;
 if(id=='tr'&&o.n=='PGM Direct'){if(v=='Off')S.V=S.P[0]=='i'?S.P:'i1';S.al=0}if(id=='as')next_=0;if(id=='vin.s1'&&o.n=='Start/Stop'&&v=='Start')note='The unit now waits for or calls the other device. There is no network here, so no picture arrives.';
 if(id=='sys'&&o.n=='Stream/Rec Mode'&&v!='Standard')note=v[0]=='H'?'High Quality switches off USB video, video playback and SRT input.':'SRT In Only cannot stream, record or play video.';
 if(/^str\.\d$/.test(id)&&o.n=='Service RTMP'&&v!=was)svc[id.slice(-1)]=0;sync();if(m){const i=rows(id).indexOf(o);top().cur=Math.max(0,i)}}
function back(){if(ask){if(ask.o[0]=='Cancel')ask.f('Cancel');ask=null;return}if(lst){lst=null;return}if(!m)return;if(ed){const o=cur();if(ed.i==null){if(ed.was==null)delete val[key(top().id,o)];else val[key(top().id,o)]=ed.was}ed=null;sync();return}m.pop();if(!m.length)m=null}
function menu_(){if(ask&&!ask.msg)return;ask=null;if(m){if(ed)back();m=lst=null}else open_('main')}
function reset(){if(!m||ask||lst)return;const {id}=top(),o=cur();if(!o||o.t!='opt'&&o.t!='range')return;if(o.def==null){note='A long press puts the default back on the unit. The manual does not print the default of this line.';return}val[key(id,o)]=o.def;if(ed?.i!=null)ed.i=o.o.indexOf(o.def);after(id,o,null);note='A long press puts the default back.'}

/* ---------- sound: faders, knobs and the area with four settings (pages 28 and 29) ---------- */
/* printed marks on the panel: +10 dB at the top, 0 dB at the bold line, -INF at the bottom. The other marks have no numbers, so the values between them are approximate here */
const F0=.761,dB=f=>f<=.005?-80.1:Math.round((f>=F0?(f-F0)/(1-F0)*10:-80*(1-f/F0)**1.7)*10)/10,pos=v=>v<=-80.05?0:v>=0?F0+v/10*(1-F0):F0*(1-(-v/80)**(1/1.7));
const LBL={'MAIN Bus':'MAIN','Monitor Bus':'Monitor'};
const cel=(l,n,k,x={})=>({l,n,k,...x}),EQ=[[cel('','EQ','btn',{t:'EQ',c:'blue'}),cel('EQ Mid Gain','Mid Gain','dial',{c:'yellow'}),cel('EQ Mid Freq','Mid Freq','bar',{c:'yellow'}),cel('EQ Mid Q','Mid Q','bar',{c:'yellow',sym:1})],[cel('EQ Lo Gain','Lo Gain','dial',{c:'red'}),cel('EQ Lo Freq','Lo Freq','bar',{c:'red'}),cel('EQ Hi Gain','Hi Gain','dial',{c:'blue'}),cel('EQ Hi Freq','Hi Freq','bar',{c:'blue'})]];
const pages_=id=>{const has=n=>PG[id].items.some(o=>o.n==n),mic=has('Analog Gain'),c=(ok,...a)=>ok?cel(...a):null,DGN=mic?'Digial Gain':'Digital Gain',mu={t:'MUTE',c:'red'},b=t=>({t,c:'blue'});
 if(id.startsWith('aout'))return [[cel('Level','Level','bar',{c:'blue'}),cel('Mute','Mute','btn',mu),cel('','Limiter','btn',b('LIMITER')),c(has('Delay'),'Delay','Delay','txt')],...EQ];
 const P=[[mic?cel('Analog Gain','Analog Gain','bar',{c:'red'}):null,cel(DGN,'Digital Gain','bar',{c:'blue',mid:1}),cel('Level','Level','bar',{c:'blue'}),id=='ain.pl'?{l:'SRT In',k:'s',srt:1}:cel('Phase','Phase','btn',b('∅'))],
 [cel('Main Mute','MAIN Mute','btn',mu),cel('Monitor Mute','Monitor Mute','btn',mu),cel('Rec Send','REC Send','bar',{c:'yellow'}),has('Pan')?cel('Pan','Pan','bar',{c:'blue',mid:1}):c(has('Delay'),'Delay','Delay','txt')]];
 if(has('HPF 75 Hz'))P.push([cel('','HPF 75 Hz','btn',b('HPF 75Hz')),null,c(has('Gate'),'','Gate','btn',b('GATE')),c(has('Compressor'),'','Compressor','btn',b('COMPRESSOR'))]);return [...P,...EQ]};
const RECS={arec:['AUDIO REC','AUDIO REC (WAV)'],vrec:['VIDEO REC','VIDEO REC (MP4)']};
function show(t,id){pm={t,id,pg:0,w:{},P:pages_(id)};pm.n=pm.P.length;S.show=t}
function strip(){if(!pm)return null;const c=[null,null,null,null];if(pm.none)return {t:pm.t,none:1};
 if(pm.id=='rec'){const o=it('rec',pm.o),v=pm.w[0]??raw('rec',o);c[0]={l:pm.t,k:'btn',t:v.toUpperCase(),c:'rec',on:v=='On'};c[2]={k:'txt',v:'Preview'};return {t:pm.t,c}}
 if(pm.id=='air'){const s=n=>look('str','SRT Out')=='Enable'?n==1?'SRT':'':'S'+n+': '+look('str.'+n,'Service RTMP');c[0]={k:'svc',r:[S.nmf||'',s(1),s(2)]};c[1]={k:'stop',dim:!S.run};c[2]={k:'air',t:'STAND BY',c:'green',on:S.run=='STAND BY'};c[3]={k:'air',t:'ON AIR',c:'red',on:S.run=='ON AIR'};return {t:pm.t,c}}
 return {t:pm.t,pg:pm.n>1?`${pm.pg+1}/${pm.n}`:'',c:pm.P[pm.pg].map((x,i)=>x&&draw_(x,i))}}
function draw_(x,i){if(x.srt)return {l:x.l,k:'s',on:look('vin.s1','SRT In')=='Enable'&&look('vin.s1','Start/Stop')=='Start'};if(x.k=='btn'&&x.exec)return {l:x.l,k:'btn',t:'Exec',c:'green'};
 const id=x.id||pm.id,o=it(id,x.n),v=pm.w[i]??raw(id,o),s=M.fmt(o,v,pad(id));if(x.k=='btn')return {l:x.l,k:'btn',t:x.t,c:x.c,on:v=='On'};if(x.k=='txt')return {l:x.l,k:'txt',v:s};
 if(x.k=='dial')return {l:x.l,k:'dial',c:x.c,q:(v+15)/30,v:(v>0?'+':'')+v.toFixed(1)};
 const u=/(dBu|dB|Hz|kHz|kbps)$/.exec(s),q=o.gain!=null?v/42:o.inf?pos(v):o.hz?Math.log(v/o.min)/Math.log(o.max/o.min):x.sym?(o.o.indexOf(v)+2)/15:x.n=='Video Bitrate'?v/20000:x.n=='Audio Bitrate'?(o.o.indexOf(v)+1)/11:x.n=='Stream Delay'?o.o.indexOf(v)/12:(v-o.min)/(o.max-o.min);
 return {l:x.l,k:'bar',c:x.c,q,q2:x.mid?.5:x.sym?1-q:null,z:o.inf?F0:x.mid?.5:null,v:u?s.slice(0,-u[0].length):s,u:u?u[0]:''}}
const item=i=>{if(!pm||pm.none||!pm.P)return null;return pm.P[pm.pg][i-1]};
/* turning an F knob changes the value, pushing it confirms (page 28) */
function fturn(n,d,big){if(!pm){note='Press a SETUP button, AUDIO REC, VIDEO REC, STREAM or REC/ON AIR first. F1 to F4 then work the four settings at the bottom of the display.';return}
 if(pm.id=='rec'){if(n!=1){note=n==3?'The manual shows "Preview" here but does not explain it.':'This knob has no setting here.';return}pm.w[0]=d>0?'On':'Off';note='Push F1 to confirm.';return}
 const x=item(n);if(!x||x.srt||x.exec){note=pm.id=='air'||x?'Push this knob to use it.':pm.none?'The manual does not say what F1 to F4 do on this screen.':'This knob has no setting on this page.';return}
 const id=x.id||pm.id,o=it(id,x.n);pm.w[n-1]=step(o,pm.w[n-1]??raw(id,o),d*(big?20:o.t=='range'&&!o.hz&&o.max>9?5:1));note=`${x.n}: ${M.fmt(o,pm.w[n-1],pad(id))}. Push F${n} to confirm.`}
function fpush(n){if(!pm){note='There is nothing at the bottom of the display yet. Press a SETUP button first.';return}
 if(pm.id=='rec'){if(n!=1)return fturn(n,1);const o=it('rec',pm.o);val[key('rec',o)]=pm.w[0]??raw('rec',o);pm.w={};note=S.run?'This counts from the next start. Recording and streaming start and stop together.':`${pm.t} is ${look('rec',pm.o)}. It starts together with STAND BY or ON AIR.`;return sync()}
 if(pm.id=='air')return n==2?stop():n==3?start('STAND BY'):n==4?start('ON AIR'):note='F1 has no job here.';
 const x=item(n);if(!x){note='This knob has no setting on this page.';return}if(x.exec)return exec('net',{n:'Start Tethering/Stop Tethering'});
 if(x.srt){if(look('vin.s1','SRT In')!='Enable'){note='First set SRT In to Enable in Video Input, STILL 1/SRT In.';return}put('vin.s1','Start/Stop',look('vin.s1','Start/Stop')=='Start'?'Stop':'Start');note=look('vin.s1','Start/Stop')=='Start'?'The connection is started. There is no network here, so no picture arrives.':'The connection is stopped.';return sync()}
 if(pm.w[n-1]===undefined){note='Turn the knob first, then push it to confirm.';return}const id=x.id||pm.id,o=it(id,x.n);val[key(id,o)]=pm.w[n-1];delete pm.w[n-1];note=`${x.n} is now ${M.fmt(o,raw(id,o),pad(id))}.`;sync()}
const OTH=[['LINE IN','ain.l'],['USB AUDIO','ain.u'],['PLAYER/SRT In','ain.pl'],['HEADSET Mic','ain.hs'],['MAIN Bus','aout.m'],['Monitor Bus','aout.o']];
function strm(){pm={t:'STREAM',id:'str',pg:0,n:1,w:{},P:[[cel('Audio Bitrate','Audio Bitrate','bar',{c:'red'}),cel('Video Bitrate','Video Bitrate','bar',{c:'red'}),cel('Stream Delay','Stream Delay','bar',{c:'green'}),{l:'Start Tethering',k:'btn',exec:1}]]};S.show='STREAM'}
function audioFn(k){const id='af.'+k,a=look(id,'Assign');if(a=='None'){note='This button has no job. Give it one in the Audio Function menu.';return}
 if(a=='Auto Mixing'){put('am','SW',on_('am','SW')?'Off':'On');sync();note=`Auto mixing is ${on_('am','SW')?'on':'off'}. It sets the levels of the microphones for you.`;return}
 if(a=='Audio Player'){const f=mem.audio[look(id,'Audio Memory')];if(!f){note='There is no sound file in this memory. Import one with Import, Import Audio File.';return}S.ap[k]=!S.ap[k];note=S.ap[k]?`${f.n} plays through PLAYER/SRT In. There is no sound here.${look(id,'SW Mode')=='Momentary'?' With SW Mode on Momentary it only plays while you hold the button.':''}`:'The file stops.';return sync()}
 if(a=='Display Audio Setup'){const t=look(id,'Display Target'),o=OTH.find(x=>x[0]==t);return show(...o)}
 pm={t:a.slice(8),none:1,n:1,w:{},ls:a=='Display Analog Gain'?[1,2,3,4].map(n=>['ain.'+n,'Analog Gain']).concat([['ain.hs','Analog Gain']]):a=='Display Mute'?(t=>/AUDIO IN/.test(t)?[1,2,3,4].map(n=>['ain.'+n,'Monitor Mute']):/HDMI/.test(t)?[1,2].map(n=>['ain.h'+n,'Monitor Mute']):['ain.l','ain.u','ain.pl','ain.hs'].map(n=>[n,t.split(' - ')[0]]))(look(id,'Display Target (mute)')):['ain.am','ain.h1','ain.h2','aout.m'].map(n=>[n,'Delay'])};S.show=a}
function level(id,v,n){put(id,'Level',v);if(pm?.id==id)pm.w={};note=`${n}: ${M.fmt(it(id,'Level'),v)}. ${v>-80&&v!=0?'Only +10, 0 and -INF are certain marks. Values between them are approximate here. ':''}There is no sound here, so the lights and meters stay dark.`}

/* ---------- pictures ---------- */
const KEY=n=>({'HDMI IN 1':'i1','HDMI IN 2':'i2','STILL 1/SRT In':'i3','STILL 2':'i4'})[n]||(/^Scene [A-E]$/.test(n)?n.slice(-1):'');
const win=(id,p,z)=>{const g=n=>look(id,p+n);return {h:g(z?'Pos H':'Position H'),v:g(z?'Pos V':'Position V'),ar:g('Aspect'),s:g('Size'),ch:g(z?'Crop H':'Cropping H'),cv:g(z?'Crop V':'Cropping V')}};
function scene(k){const id='fn.'+k,g=n=>look(id,n),ty=g('Type'),q={ty};if(ty=='PinP'){q.bg=KEY(g('Background Ch'));q.a={k:KEY(g('Window Ch')),...win(id,'Window ',1),vh:g('View Pos H'),vv:g('View Pos V'),z:g('View Zoom')}}
 else if(ty=='Split'){q.pt=g('Pattern');q.c=g('Center');q.ka=KEY(g('A Ch (Left/Upper)'));q.kb=KEY(g('B Ch (Right/Lower)'));q.da=g('A-Center');q.db=g('B-Center')}
 else{q.lo=g('Layer Order');for(const [a,c] of [['a','A'],['b','B']])q[a]={k:KEY(g(c+' Ch')),...win(id,c+' Ch: '),vh:g(c+' Ch: View Pos H'),vv:g(c+' Ch: View Pos V'),z:g(c+' Ch: View Zoom')}}return q}
const isScene=k=>look('fn.'+k,'Mode')=='Scene',hue=c=>c&&{h:c.h,n:c.n.replace(/\.\w+$/,'')};
function sync(){const g=look;for(const k of ABC){S.sc[k]=scene(k);const on=isScene(k),ty=g('fn.'+k,'Type (video)');S.sf[k]={c:g('fn.'+k,'LED Color'),on:+(!on&&(ty=='Safety Image'&&S.safe||ty=='Output Fade'&&S.fout)||0),bl:0}}
 if(S.P.length==1&&!isScene(S.P)){S.P='i1';S.Q=''}
 const s1=g('vin.s1','SRT In')=='Enable'?null:g('vin.s1','Type')=='Still'?mem.still[g('vin.s1','Still Memory')]:null;S.s1=hue(s1)||null;S.pd=+on_('tr','PGM Direct');S.pv=KEY(g('vout','PVW Source'));S.tt='mix';S.key=+on_('key','SW');S.ks=KEY(g('key','Key Source Ch'));S.fc=g('tr','Output Fade: Off Color')=='White'?'#fff':'#000';S.as=+(on_('as','SW')&&S.pd);S.am=+on_('am','SW');
 S.mu=CID.map(i=>+on_(i,'MAIN Mute'));for(let k=1;k<6;k++){const a=g('af.'+k,'Assign');if(a!='Audio Player')S.ap[k]=false;S.af[k]={c:g('af.'+k,'LED Color'),on:+(a=='Auto Mixing'?S.am:a=='Audio Player'&&!!S.ap[k]),bl:+(a=='Audio Player')}}
 const b=g('str','Video Bitrate');S.vb=b.toLocaleString('en-US')+'kbps';S.vq=b/20000;S.sr=+(g('str','SRT Out')=='Enable');if(!S.run)S.rec={srt:S.sr}}
let raf=0,anim=[],next_=0;
const ease=(d,f,end)=>{if(d<=0){f(1);end?.();return}anim.push({t0:performance.now(),d:d*1000,f,end});run()};
function run(){if(raf)return;let lp=0;const st=now=>{anim=anim.filter(a=>{if(a.off)return false;const q=Math.max(0,Math.min(1,(now-a.t0)/a.d));a.f(q);if(q>=1)a.end?.();return q<1});if(now-lp>70||!anim.length){lp=now;post()}raf=anim.length?requestAnimationFrame(st):0};raf=requestAnimationFrame(st)}
const stopAll=()=>{for(const a of anim)a.off=1;anim=[]};
/* change to another picture. Pressing an input while a change is running cuts (page 12) */
function to(k,cut){if(k==S.P&&!S.Q)return;const d=look('tr','Time'),sc=k.length==1||S.P.length==1;for(const x of anim)if(x.tr)x.off=1;S.al=S.asw?1:0;S.asw=0;if(cut||d<=0||S.Q){S.P=k;S.Q='';S.t=0;S.al=0;return}
 S.tt=sc?{'Black Fade':'black','Mix Fade':'mix',Motion:'motion'}[look('tr','Scene Transition')]:'mix';S.Q=k;S.t=0;const a={t0:performance.now(),d:d*1000,f:q=>S.t=q,end:()=>{S.P=k;S.Q='';S.t=0;S.al=0}};trx(a)}
function trx(a){a.tr=1;anim.push(a);run()}
const EMPTY={i3:'STILL 1 is empty. Import a still first, or take the picture from another source. The manual does not say what the unit does when you press an unlit INPUT button, so nothing changes here.',i4:'STILL 2 is empty. Take a still first with Import, Input Capture. The manual does not say what the unit does when you press an unlit INPUT button, so nothing changes here.'};
function input(k){if(!SR20.valid(S,k)){note=EMPTY[k];return}if(!S.pd){S.V=k;note=`${SR20.nm[k]} is on the preview. Press AUTO SW/TAKE to put it on air.`;return}to(k)}
function fn(k){const id='fn.'+k,md=look(id,'Mode');if(md=='None'){note='This button has no job. Give it one in the Scene/Video Function menu.';return}if(md=='Scene')return to(k);const ty=look(id,'Type (video)'),s1=(t,v)=>{put('vin.s1','SRT In','Disable');put('vin.s1','Type',t);if(v)put('vin.s1','Still Memory',String(v))},n=+look('vin.s1','Still Memory');
 if(ty=='Input Capture')return capture(look('imp.c','Capture Source'));
 if(ty=='Output Fade'){S.fout=S.fout?0:1;const a=S.fd,b=S.fout;sync();ease(look('tr','Time'),q=>S.fd=a+(b-a)*q);note=S.fout?'The main picture fades out. HDMI OUT PVW does not fade.':'The main picture comes back.';return}
 if(ty=='Safety Image'){if(!S.run||!(S.rec.S1||S.rec.S2||S.rec.S)){note='The safety image only works during a livestream. Start one with REC/ON AIR first.';return}S.safe=S.safe?0:1;sync();note=S.safe?`Viewers of the stream now see the safety image${mem.safe?` (${mem.safe.n})`:''} and hear nothing. The display and the HDMI outputs do not change.${mem.safe?'':' No safety image was imported here. The manual does not say what viewers see then.'}`:'The stream shows the normal picture and sound again.';return}
 if(ty=='Save Still'){note=S.run?'The unit saves a JPEG of the stream or recording on the SD card.':'Save Still only works during streaming or video recording.';return}
 if(ty=='Still'){s1('Still',look(id,'Still Memory'));sync();note=`STILL 1 now shows still memory ${look(id,'Still Memory')}${S.s1?'':', which is empty here'}.`;return}
 if(ty=='Prev Still'||ty=='Next Still'){const d=ty[0]=='P'?-1:1;let q=0;for(let i=1;i<8&&!q;i++){const c=(n-1+d*i+16)%8+1;if(mem.still[c])q=c}if(!q){note='There is no other still on the card.';return}s1('Still',q);sync();note=`STILL 1 now shows still memory ${q}. Empty places are skipped here; the manual does not say whether the unit does that.`;return}
 if(ty=='USB VIDEO IN'){s1(ty);sync();note='STILL 1 now shows the picture from USB VIDEO IN. Nothing is connected there here.';return}
 note='There is no video in this memory. Import one from a USB flash drive first. On the unit the button blinks and the video plays when STILL 1 is set to Video Player.'}
/* automatic switching (pages 12, 13 and 59). Sources without a picture are skipped */
setInterval(()=>{if(document.hidden||!S.pw||!S.as||S.Q||m||ask||look('as','Type')!='Auto Scan')return;const L=[['i1','HDMI IN 1'],['i2','HDMI IN 2'],['i3','STILL 1/SRT In'],['i4','STILL 2'],...ABC.map(k=>[k,'Scene '+k])],T=q=>{const v=look('as',(q[0][0]=='i'?'Video Input':'Scene')+' Duration: '+q[1]);return v=='Off'?0:parseInt(v)},i=L.findIndex(q=>q[0]==S.P),t=performance.now();
 if(!next_){next_=t+(T(L[i])||1)*1000;return}if(t<next_)return;next_=0;const ok=[];for(let j=1;j<9;j++){const q=L[(i+j)%9];if(T(q)&&(q[0].length==1?isScene(q[0]):SR20.valid(S,q[0])))ok.push(q[0])}if(!ok.length)return;const k=look('as','Sequence')=='Random'?ok[Math.random()*ok.length|0]:ok[0];S.asw=1;note='';to(k);post()},200);

/* ---------- streaming and recording (pages 39 to 45) ---------- */
function start(mode){const srt=S.sr,r={A:+on_('rec','AUDIO REC (WAV)'),V:+on_('rec','VIDEO REC (MP4)'),srt},se=n=>look('str.'+n,'Service RTMP')!='Off';if(srt)r.S=1;else for(const n of [1,2])if(se(n)&&svc[n])r['S'+n]=1;
 if(look('sys','Stream/Rec Mode')=='SRT In Only'){note='In the mode SRT In Only the unit cannot stream or record. Change it in System, Stream/Rec Mode.';return}
 if(!S.run){if(!r.A&&!r.V&&!r.S&&!r.S1&&!r.S2){note=[1,2].some(se)&&!srt?'A service is chosen, but it has no stream key yet. Open Stream, Service RTMP, Use Web App first.':'Nothing is set to stream or record yet. Turn on AUDIO REC or VIDEO REC, or choose a service in the Stream menu.';return}S.rec=r;S.el=0;S.t0=performance.now()}
 S.run=mode;const id=mode=='ON AIR'?'str.oa':'str.sb',v=look(id,'Video Input Select'),k=look(id,'Key'),a=look(id,'Audio Player');if(k!='None')put('key','SW',k);let x='';const af=/AF(\d)/.exec(a);if(af){if(look('af.'+af[1],'Assign')=='Audio Player'&&mem.audio[look('af.'+af[1],'Audio Memory')])S.ap[af[1]]=true;else x=' The chosen audio button has no sound file.'}else if(/^Stop/.test(a))S.ap={};
 sync();if(v!='None'){const q=KEY(v);if(q.length==1?isScene(q):SR20.valid(S,q))to(q);else x+=' The chosen picture is empty.'}
 note=`${mode}: ${[r.S1||r.S2||r.S||S.rec.S1||S.rec.S2||S.rec.S?'the stream':'',S.rec.A?'the sound recording':'',S.rec.V?'the video recording':''].filter(Boolean).join(', ')} running. STAND BY and ON AIR both start everything. Nothing really goes out here.${x}`}
function stop(){if(!S.run){note='Nothing is running.';return}question('Are you sure you want to stop streaming?',['Cancel','OK'],a=>{if(a!='OK')return;S.run=0;S.safe=0;S.rec={};sync();note='Stream and recordings have stopped.'},40,1)}
setInterval(()=>{if(S.run&&S.pw&&!document.hidden){const e=Math.floor((performance.now()-S.t0)/1000);if(e!=S.el){S.el=e;post()}}},250);

/* ---------- panel lock (page 50) ---------- */
const LK=[[/^menu$/,'MENU'],[/^(turn:|fast:|push|hold:push)/,'VALUE'],[/^f[1-4](:|$)/,'F1-F4'],[/^(arec|vrec|strm)$/,'AUDIO REC/VIDEO REC/STREAM'],[/^air$/,'REC/ON AIR'],[/^i[1-4]$/,'Video INPUT'],[/^s[A-E]$/,'SCENE/VIDEO FUNCTION'],[/^auto$/,'AUTO SW'],[/^key$/,'KEY'],[/^f_/,'AUDIO FUNCTION'],[/^(st:|setup)/,'Audio SETUP'],[/^mu:/,'Audio MUTE'],[/^kn:/,'Audio Knob'],[/^fd:/,'Audio Fader']];
const locked=a=>S.lk&&LK.some(([r,n])=>r.test(a)&&on_('sys.l',n));
function power(on){if(on){S.pw=1;return}const q=S.fl,k=S.kn;stopAll();Object.assign(S,SR20.start(),{pw:0,fl:q,kn:k,s2:null,safe:0,fout:0});m=ask=ed=lst=pm=null;sync();S.pw=0;note='The unit has shut down. The still in STILL 2 is lost. Pick the POWER switch on the model to turn it on.'}
function act(a){note='';if(a=='power'){if(!S.pw)power(1);else if(ask&&/^Shut/.test(ask.r[0]||''))ask=null;else{ask=lst=null;shut()}return post()}
 if(!S.pw){note='The power is off. Pick the POWER switch on the model to turn it on.';return post()}
 if(a=='lock'){if(!S.lk&&!PG['sys.l'].items.some(o=>on_('sys.l',o.n)))note='No control is chosen for the lock yet. Choose them in System, Panel Lock.';else{S.lk=1-S.lk;if(S.lk){if(m)menu_();note='The chosen controls are locked. Hold VALUE and MENU for three seconds again to unlock.'}else done('Lock Released.',50)}return post()}
 if(locked(a)){note='This control is locked. Hold VALUE and MENU together for three seconds to unlock.';return post()}
 let k;if(a=='menu')menu_();else if(a=='exit')back();else if(a=='push')push();else if(a=='hold:push')reset();else if(a=='eject'){m=lst=ed=null;eject()}else if(a.startsWith('turn:'))turn(+a.slice(5));else if(a.startsWith('fast:'))turn(+a.slice(5),1);
 else if(k=/^f([1-4])(?::(-?\d+))?$/.exec(a)){if(ask||m)note='Close the menu first. It covers the four settings.';else k[2]?fturn(+k[1],Math.sign(k[2]),Math.abs(k[2])>1):fpush(+k[1])}
 else if(ask&&!ask.msg)note='Answer the question on the display first, with VALUE.';
 else if(/^i[1-4]$/.test(a))input(a);else if(/^s[A-E]$/.test(a))fn(a[1]);else if(a.startsWith('f_'))audioFn(+a[2]);
 else if(a=='key'){put('key','SW',S.key?'Off':'On');sync();if(S.key){const v=SR20.valid(S,S.ks);note=v?'The key is on. It appears at once, without a fade.':`The key is on, but its source ${SR20.nm[S.ks]} is empty here.`}}
 else if(a=='auto'){if(!S.pd){if(S.V==S.P)note='The preview is already on air.';else if(!SR20.valid(S,S.V))note='The preview has no picture.';else to(S.V)}else{put('as','SW',S.as?'Off':'On');next_=0;sync();note=S.as?look('as','Type')=='Auto Scan'?'Automatic switching is on. Without other settings each input stays 7 seconds. It waits while a menu is open here.':'Video Follows Audio is on. There is no sound here, so nothing switches.':'Automatic switching is off.'}}
 else if(k=/^st:(\d)$/.exec(a))show(CH[k[1]],CID[k[1]]);else if(k=/^mu:(\d)$/.exec(a)){const i=+k[1];put(CID[i],'MAIN Mute',S.mu[i]?'Off':'On');sync();note=`${CH[i]} is ${S.mu[i]?'muted in the main mix, and so in the monitor mix too':'not muted'}.`}
 else if(a=='setup'){const i=OTH.findIndex(x=>x[0]==S.show),n=OTH[(i+1)%6];show(...n)}
 else if(RECS[a]){pm={t:RECS[a][0],id:'rec',o:RECS[a][1],n:1,pg:0,w:{}};S.show=pm.t}else if(a=='strm')strm();else if(a=='air'){pm={t:'REC/ON AIR',id:'air',n:1,pg:0,w:{}};S.show=pm.t}
 else if(k=/^fd:(\d):(.+)$/.exec(a)){S.fl[k[1]]=+k[2];level(CID[k[1]],dB(+k[2]),CH[k[1]])}else if(k=/^kn:(\d):(.+)$/.exec(a)){S.kn[k[1]]=+k[2];level(KID[k[1]],dB(+k[2]),KN[k[1]])}
 post()}
/* open a line from the list beside the panel: "page/line" */
const parent_=id=>M.cats.includes(id)?'main':Object.keys(PG).find(k=>PG[k].items.some(o=>o.to==id));
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);ask=ed=lst=null;const shw=o=>{if(!o.when)return;const w=it(id,o.when[0]);shw(w);if(!o.when[1].includes(String(raw(id,w)))){val[key(id,w)]=o.when[1][0];sync()}},pr=q=>{const p=parent_(q);if(p=='main')return;const o=PG[p].items.find(x=>x.to==q);if(o.when&&!met(p,o)){val[key(p,it(p,o.when[0]))]=o.when[1][0];sync()}pr(p)},o=it(id,n);pr(id);shw(o);note='';
 const path=[id];while(path[0]!='main')path.unshift(parent_(path[0]));m=path.map((p,k)=>({id:p,cur:k<path.length-1?Math.max(0,rows(p).findIndex(x=>x.to==path[k+1])):0}));top().cur=Math.max(0,rows(id).indexOf(o))}

/* ---------- drawing and messages ---------- */
const LT={still:'Still File List',audio:'Audio File List',over:'Save Settings from SD Card',load:'Load Settings from SD Card',del:'Delete Settings'};
function menu(){if(lst)return {title:LT[lst.k],page:'1/1',rows:lst.r.slice(0,7).map((r,i)=>({t:r[0],v:`${r[1]}  ${r[2]}`,s:1,cur:i==lst.cur}))};
 if(!m)return null;const {id}=top(),o=cur(),pl=plan(id),si=pl.segs.findIndex(q=>q.r.some(x=>x.o==o)),ev=ed?.i!=null?o.o[ed.i]:undefined;if(si<0)return {title:title(id),none:1,rows:[]};const q=pl.segs[si],R=q.r.filter(x=>!x.foot),ft=q.r.find(x=>x.foot);
 return {title:title(id),page:q.n,top:q.top,p:q.p,foot:ft&&{cur:ft.o==o},rows:R.map(x=>x.o?{t:x.t,v:x.o==o&&ev!==undefined?sh(id,o,ev):sh(id,x.o),cur:x.o==o,ed:x.o==o&&!!ed,wd:x.o==o&&ed&&o.t=='opt'?Math.max(...o.o.map(v=>v.length)):0}:{t:x.t,v:''})}}
const LI=(k,a,b,on,e)=>`<button data-r="${k}" class="${on?'on':''}"><span>${esc(a)}</span><span class="${e?'ed':''}">${esc(b||'')}</span></button>`;
function list(){const el=$('#list');let h='';if(!lst&&m){const {id}=top(),pl=plan(id),r=rows(id),i=top().cur,from=r.length-pl.rest.length;if(pl.rest.length)h=`<b>${esc(title(id))}${from?', other lines':''}</b><p>${from?'The manual lists these but does not picture them, so this is a plain list, not the real layout.':'The manual lists this page but shows no picture of it, so this is a plain list, not the real layout.'}</p>${pl.rest.map((o,j)=>{const k=from+j,on=k==i;return LI(k,o.n,on&&ed?.i!=null?sh(id,o,o.o[ed.i]):sh(id,o),on,on&&ed)}).join('')}`}
 else if(!m&&pm?.none&&S.pw)h=`<b>${esc(pm.t)}</b><p>The manual names this screen but does not picture it. These are the settings of that kind in the menu. Pick one to open it.</p>${pm.ls.map(([id,n])=>`<button data-g="${id}/${n}"><span>${esc(title(id))}</span><span>${esc(sh(id,it(id,n)))}</span></button>`).join('')}`;
 el.hidden=!h;if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');el.scrollTop=on?Math.max(0,on.offsetTop-el.offsetTop-160):0}}
const cx=$('#c').getContext('2d'),pg=p=>[].concat(p).map(p=>`<a href="${URL_}${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(ask){h+=ask.msg?`<b>${esc(ask.r[0])}</b><p>Push VALUE to close this message.</p>`:ask.web?`<b>Web app</b><p>On the unit you open this address on a computer or phone, or scan the code, and fill in the service there. Push VALUE to close.</p>`:`<b>${esc(ask.r.join(' '))}</b><p>Turn VALUE to choose, push to confirm.${ask.o.includes('Preview')?' Preview lets you check the file first.':''}</p>`;if(ask.x)h+='<p class="o">The manual names this message but does not picture it.</p>';h+=pg(ask.p)}
 else if(lst)h+=`<b>${esc(lst.r[lst.cur][0])}</b><p>Turn VALUE to choose a file, push to pick it.</p>${/still|audio/.test(lst.k)?'<p class="o">These are the names in the picture in the manual. The list goes on there, but the rest is not visible.</p>':''}${pg({still:19,audio:35,over:48,load:49,del:49}[lst.k])}`;
 else if(m){const o=cur();if(o){const ot=M.opts(o);h+=`<b>${esc(o.n)}</b><p>${esc(o.what)}</p>${ot?`<p class="o">${ed?'Turn VALUE to change it, push to confirm. ':''}${esc(ot)}</p>`:''}${o.no?'<p class="o">The value shown before you change it is only a stand-in.</p>':''}${pg(o.p)}`}}
 else if(!note)h=pm?`<b>${esc(pm.t)}</b><p>${pm.none?'Pick a line in the list above.':pm.id=='air'?'F2 stops, F3 is STAND BY and F4 is ON AIR. F3 and F4 both start the stream and the recordings.':`Turn F1 to F4 to change the setting above each knob, then push to confirm.${pm.n>1?' VALUE goes to the next page.':''}`}</p>${pg(pm.id=='air'?40:pm.id=='str'||pm.id=='rec'?39:pm.none?37:28)}`:`<b>Practice panel</b><p>Press MENU, switch pictures with the INPUT buttons, or press SETUP above a fader. The coloured tiles stand in for your sources.</p>${pg([8,12])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
let bl=0;const T=v=>v<=-80.05?'-INF':(v>0?'+':'')+v.toFixed(1)+' dB';
function post(){S.mn=S.pw?menu():null;S.dlg=ask?{r:ask.r,o:ask.o,i:ask.i,right:ask.right?1:0,web:ask.web?1:0}:null;S.pa=strip();S.show=pm?S.show:'';if(!S.pw)S.mn=S.dlg=null;const L=SR20.lights(S),q=c=>Array.isArray(c)?c[bl]:c;document.querySelectorAll('[data-l]').forEach(b=>{const c=q(L[b.dataset.l]);b.style.borderColor=c;b.style.color=c});
 document.querySelectorAll('[data-v]').forEach(e=>{const i=+e.dataset.v;e.value=S.fl[i];$('#o'+i).textContent=T(look(CID[i],'Level'))});document.querySelectorAll('[data-n]').forEach(e=>{const i=+e.dataset.n;e.value=S.kn[i];$('#q'+i).textContent=T(look(KID[i],'Level'))});
 SR20.draw(cx,1059,596,S);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify({...S,bl,t0:0})),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;bl=1-bl;if(S.pw&&Object.values(SR20.lights(S)).some(Array.isArray))post()},400);
document.addEventListener('click',e=>{const gg=e.target.closest('[data-g]');if(gg){go(gg.dataset.g);return post()}const q=e.target.closest('[data-r]');if(q&&m){const k=+q.dataset.r,same=k==top().cur;if(!same&&ed)back();ask=null;top().cur=k;note='';if(same)push();return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}act(b.dataset.a)});
/* a long press on VALUE puts the default back; holding a turn button turns faster */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(a=='push')ht=setTimeout(()=>{held=1;act('hold:push')},800);const k=/^(turn|f[1-4]):(-?1)$/.exec(a);if(k)ht=setTimeout(()=>{held=1;const r=()=>{act(k[1]=='turn'?'fast:'+k[2]:`${k[1]}:${k[2]*9}`);ht=setTimeout(r,160)};r()},500)});for(const t of ['pointerup','pointercancel','pointerleave'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.v)act(`fd:${d.v}:${e.target.value}`);else if(d.n)act(`kn:${d.n}:${e.target.value}`)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;note='';if(g.act)act(g.act);if(g.go){if(!S.pw)S.pw=1;go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('400 25px "Noto Sans Mono"').then(post);sync();post();window.__sim={S,act,go,val,menu,plan,look,rows,mem,strip,get m(){return m},get note(){return note},get ask(){return ask},get lst(){return lst}};
}
