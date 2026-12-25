// Menus of the UFM-30MUX on its 8-character display. Names, defaults and rules: operation manual, pages 14 to 35.
const $=q=>document.querySelector(q),esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const MAN='https://www.for-a.com/download_file.php?id=26230&product_id=27851',S={},N=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
const F3=['1080/59a','1080/50a','1080/60a','1080/59b','1080/50b','1080/60b'],FH=['1080/59i','1080/50i','1080/60i','1080/30p','1080/29p','1080/25p','1080/24p','1080/23p','1080/24s','1080/23s','720/59p','720/50p','720/60p','720/24p','720/23p','1035/59i','1035/60i'],FS=['525/60','625/50'];
const SIG=[['sdi','SDI input',['1080/59i','1080/50i','1080/59a','720/59p','525/60','625/50','None','With CRC errors'],'1080/59i'],['emb','Audio in the SDI signal',['Group 1','Groups 1 and 2','All 4 groups','None'],'Group 1'],['syn','That audio is',['synchronous','asynchronous'],'synchronous'],['aes','AES inputs',['None','1/2','1/2 and 3/4','All four'],'All four'],['tc','Timecode at 7/8-LTC',['No','Yes'],'No'],['opt','Option UFM-3MUXAI',['Installed','Not installed'],'Installed']];
const X=k=>S['x.'+k]??SIG.find(s=>s[0]==k)[3],opt=()=>X('opt')=='Installed',fmt=()=>({None:'','With CRC errors':'1080/59i'})[X('sdi')]??X('sdi'),sd=()=>FS.includes(S['System/Format/']&&S['System/SDI Lock/']=='Internal'?S['System/Format/']:fmt());
const grp=()=>fmt()?['None','Group 1','Groups 1 and 2','','All 4 groups'].indexOf(X('emb')):0,aes=i=>i<=['None','1/2','1/2 and 3/4','','All four'].indexOf(X('aes'))&&!(i==4&&LTC),G4=N(4,i=>'Group'+i),PR=N(4,i=>`CH${i*2-1}/${i*2}`),C8=N(8,i=>'CH'+i),C16=N(16,i=>'CH'+i);
let LTC=0,LOCK=0,LV=0,M=0,Q=0,CH=0,VAL,MSG='',TAB='op';
const E=(n,f,o,d,x,p,e={})=>({n,f,o,d,x,p,...e}),GN=(n,f,ch,x,p)=>({n,f,ch,g:1,d:0,x,p}),RO=(n,f,ro,x,e={})=>({n,f,ro,x,p:e.p||29,...e}),bits=(L,f)=>L.map(f).join('');
const MENU=[
 ['Input','input','Sets how the audio comes in.',18,[
  E('SDI SYNC','SDI IN SYNC MODE',['Auto','Sync','Async'],'Auto','How the audio in the SDI signal runs with the video. Auto finds it by itself.',24,{ch:G4}),
  E('AES SYNC','AES IN SYNC MODE',['SRC On','Sync','Async'],'SRC On','SRC On converts the sample rate, so that the AES audio runs with the video.',24,{ch:['CH1-4','CH5-8']}),
  E('SDI PCM','SDI IN PCM MODE',['Auto','PCM','NonPCM'],'Auto','PCM is normal audio. NonPCM is compressed audio, such as Dolby E or AC3.',[24,25],{ch:G4}),
  E('AES PCM','AES IN PCM MODE',['Auto','PCM','NonPCM'],'Auto','The same for the AES inputs.',[24,25],{ch:PR}),
  E('ANA LVL','ANALOG INPUT LEVEL',['-20dB','-10dB','-4dB','0dB','+4dB','+8dB','+10dB'],'+4dB','The level of the analog audio that you connect. Needs the option.',[25,34],{ch:PR,opt:1}),
  GN('SDI Gain','SDI IN GAIN',C16,'Makes a channel from the SDI signal louder or softer. Not for NonPCM.',25),GN('AES Gain','AES IN GAIN',C8,'The same for the AES channels.',25),{...GN('ANA Gain','ANALOG GAIN',C8,'The same for the analog channels. Needs the option.',25),opt:1}]],
 ['Mapping','mapping','Chooses which sound goes to which channel of the output.',18,[
  {n:'SDI MAP',f:'SDI OUT MAPPING',ch:C16,map:1,get o(){return [...N(16,i=>'SDI CH'+i),...N(8,i=>'AES CH'+i),...(opt()?N(8,i=>'ANA CH'+i):[]),...N(4,i=>'SDI GRP'+i)]},d:c=>'SDI '+c,x:'Choose an output channel, and then the sound for it. Asynchronous audio goes per group: use SDI GRP1 to 4.',p:25}]],
 ['Output','output','Sets how the audio goes out.',19,[
  {n:'EMB THRU',f:'EMB THRU',get ch(){return sd()?['---']:G4},o:['Embed','Through'],d:'Embed',x:'Embed puts in the sound that you chose at SDI MAP. Through keeps the sound of the SDI input. In SD this is one setting for all groups.',p:26},
  E('SDI MODE','SDI OUT STEREO MODE',['Stereo','L-CH','R-CH','L+R','L-Mute','R-Mute'],'Stereo','Stereo, one channel on both sides, both mixed, or one side silent.',26,{ch:N(8,i=>`CH${i*2-1}/${i*2}`)}),
  E('SDI RESO','SDI OUT RESOLUTION',['24bit','20bit','16bit'],'24bit','The number of bits of the output audio. Not for NonPCM.',26,{ch:C16}),
  GN('SDI Gain','SDI OUT GAIN',C16,'Makes an output channel louder or softer. Not for NonPCM.',26)]],
 ['LTC','ltc','Puts timecode in the SDI output.',19,[
  E('LTC MUX','LTC MUX',['Through','MUX'],'Through','Through keeps the timecode of the SDI input. MUX puts in the timecode that you connect.',27),
  E('LTC SEL','LTC SEL',['AES','Analog'],'AES','AES uses the input 7/8-LTC. Analog uses LTC IN of the option.',27)]],
 ['System','system','Bypass, format, delay, test tone and factory settings.',19,[
  E('SDI BYPS','SDI BYPASS',['Operate','Bypass'],'Operate','Bypass sends the SDI input straight to the output through a relay.',27),
  E('SDI Lock','SDI LOCK MODE',['Auto','Internal'],'Auto','Auto finds the video format by itself. Internal uses the one at Format.',27),
  E('Format','TV SYSTEM',[...F3,...FH,...FS],'1080/59i','The video format. a is Level A, b is Level B, s is PsF.',28),
  E('MIN DLY','MINIMUM DELAY',['On','Off'],'Off','On makes the delay less than 4 µs. Then you can’t move the SDI audio to other channels. Off gives a delay of one line.',[28,32]),
  E('REF LVL','REF LEVEL',['-20dB','-18dB'],'-20dB','The reference level of the digital audio.',[28,34]),
  E('Test SIG','TEST MODE',['On','Off'],'Off','On sends a test tone of 1 kHz.',28),
  {n:'FACT SET',f:'FACTORY SET',o:['EXEC'],d:'EXEC',exec:1,x:'Puts everything back to the factory settings.',p:28}]],
 ['Status','status','Only information: what comes in.',20,[
  RO('SDI ERR','SDI STATUS',()=>({None:'No SIG','With CRC errors':'CRC ERR'})[X('sdi')]||'No Error','The state of the SDI input.'),
  RO('Format','SDI TV SYSTEM',()=>fmt()||'UNKNOWN','The video format that comes in. UNKNOWN when the card can’t find it.'),
  RO('SDI AUD','SDI AUDIO IN ON/OFF',c=>{const g=+c.slice(-1),o=(g<=grp()?'o':'x').repeat(4);return `${g*4}`.padStart(2)+o+`${g*4-3}`.padStart(2)},'Which channels have sound. The highest channel is at the left. o is sound, x is none.',{ch:N(4,i=>'Group '+i)}),
  RO('SDI Sync','SDI AUDIO IN SYNC',()=>'G4'+bits([4,3,2,1],g=>g<=grp()?X('syn')[0]:'x')+'G1','For group 4 to 1. s is synchronous, a is asynchronous, x is no signal.'),
  RO('SDI PCM','SDI AUDIO IN PCM',()=>'G4'+bits([4,3,2,1],g=>g<=grp()?'p':'x')+'G1','For group 4 to 1. p is PCM, n is compressed audio, x is no signal.'),
  RO('LTC In','LTC IN ON/OFF',c=>c=='AES'&&LTC&&X('tc')=='Yes'?'On':'Off','If there is timecode.',{ch:['SDI','AES','ANA']}),
  RO('AES In','AES IN ON/OFF',()=>'78'+bits([4,3,2,1],i=>aes(i)?'o':'x')+'12','For input 7/8 to 1/2. o is sound, x is none.',{p:30}),
  RO('AES Sync','AES IN SYNC',()=>'78'+bits([4,3,2,1],i=>aes(i)?'s':'x')+'12','For input 7/8 to 1/2. s is synchronous, a is asynchronous, x is no signal.',{p:30}),
  RO('AES PCM','AES AUDIO IN PCM',()=>'78'+bits([4,3,2,1],i=>aes(i)?'p':'x')+'12','For input 7/8 to 1/2. p is PCM, n is compressed audio, x is no signal.',{p:30}),
  RO('Slot','SLOT',()=>'1','The place of the card in the frame.',{p:30}),RO('Option','OPTION',()=>opt()?'3MUXAI':'No Opt','If the option is there.',{p:30}),
  RO('Version','VERSION',()=>'XX.XX','The versions of the card. The manual shows XX.XX.',{p:30,ch:['CPU','FPGA','CPLD']})]]];
const par=()=>MENU[M][4][Q],key=(m,q,c)=>`${m[0]}/${q.n}/${c||''}`,def=(q,c)=>typeof q.d=='function'?q.d(c):q.d,chn=()=>par().ch?par().ch[Math.min(CH,par().ch.length-1)]:'',val=(m=MENU[M],q=par(),c=chn())=>S[key(m,q,c)]??def(q,c),byName=(a,b,c='')=>{const m=MENU.find(m=>m[0]==a),q=m[4].find(q=>q.n==b);return val(m,q,c)};
const show=(q,v)=>q.g?(v>0?'+':'')+(+v).toFixed(1)+'dB':v,op=()=>X('sdi')=='None'?'NO SIG':X('sdi')=='With CRC errors'?'CRC ERR':'READY';
const txt=()=>LV<0?'UFM30MUX':LV==0?op():LV==1?MENU[M][0]:LV==2?par().n:LV==3?chn():par().ro?par().ro(chn()):show(par(),VAL);
const say=m=>{MSG=m||'';draw()},clamp=(x,n)=>Math.max(0,Math.min(n-1,x));
const enter=()=>{const q=par();if(q.opt&&!opt())return say('This line needs the option UFM-3MUXAI.');LV=4;if(!q.ro)VAL=val();say(q.ro||q.exec?'':'Turn the knob to choose. Press it, or move the switch down, to use the value.')};
const apply=()=>{const q=par(),c=chn();if(q.ro){LV=q.ch?3:2;return say()}if(q.exec){for(const k in S)if(!k.startsWith('x.'))delete S[k];LV=2;return say('Everything is back at the factory settings.')}
 if(q.map&&byName('System','MIN DLY')=='On'&&/^SDI/.test(VAL)&&VAL!='SDI '+c)return say('With MIN DLY on, you can only choose AES and ANA channels. Set MIN DLY to Off first.');
 S[key(MENU[M],q,c)]=VAL;LV=q.ch?3:2;let m=`${q.n}${c?' '+c:''} is now ${show(q,VAL)}.`;if(q.map){const g=Math.ceil(c.slice(2)/4);if(/GRP/.test(VAL))m=`Group ${VAL.slice(-1)} of the SDI input now goes to output channels ${g*4-3} to ${g*4}.`;if(!sd()&&byName('Output','EMB THRU','Group'+g)=='Through'||sd()&&byName('Output','EMB THRU','---')=='Through')m+=' You hear it only when EMB THRU is on Embed.'}
 if(q.n=='LTC SEL'&&VAL=='AES'&&!LTC)m+=' Set the switch AES/LTC to LTC too.';say(m)};
const ok=()=>{if(LOCK){say('The switch is on LOCK. Set it to OPERATE first.');return 0}if(LV<0)LV=0;return 1};
const turn=n=>{if(!ok())return;if(LV==0)return say('Move the up/down switch down to open the menu.');const q=par();if(LV==1){M=clamp(M+n,MENU.length);Q=CH=0}else if(LV==2){Q=clamp(Q+n,MENU[M][4].length);CH=0}else if(LV==3)CH=clamp(CH+n,q.ch.length);else if(q.ro)return say('This is only information.');else if(q.g)VAL=Math.round(10*Math.min(20,Math.max(-20,VAL+n/10)))/10;else VAL=q.o[clamp(q.o.indexOf(VAL)+n,q.o.length)];if(LV==1)TAB=MENU[M][1];say(LV==4?MSG:'')};
const inn=()=>{if(LV==0){LV=1;TAB=MENU[M][1];return say()}if(LV==1){LV=2;Q=CH=0;return say()}if(LV==2){if(par().ch){LV=3;return say()}return enter()}if(LV==3)return enter();apply()};
const KEY={cw(){turn(1)},ccw(){turn(-1)},cw9(){turn(10)},ccw9(){turn(-10)},push(){if(!ok())return;if(LV==0)return say('Move the up/down switch down to open the menu.');inn()},down(){if(ok())inn()},
 up(){if(!ok())return;if(LV==0)return say('This is the normal display, with the state of the SDI input.');if(LV==4&&par().exec)return apply();if(LV==4)LV=par().ch?3:2;else LV--;if(!LV)TAB='op';say()},
 lock(){LOCK=1-LOCK;say(LOCK?'LOCK: the menu can’t be changed.':'OPERATE: you can use the menu.')},aes(){LTC=1-LTC;say(LTC?'The input 7/8-LTC now takes timecode. For the output, set LTC MUX to MUX.':'The input 7/8-LTC now takes AES channels 7 and 8.')}};
const go=t=>{const [m,q,c]=t.split('/');MSG='';LOCK=0;if(m=='op'){LV=0;TAB='op';return draw()}const i=MENU.findIndex(x=>x[1]==m);if(i<0)return;M=i;TAB=m;Q=CH=0;LV=1;if(q){Q=Math.max(0,MENU[i][4].findIndex(x=>x.n.replace(/ /g,'_')==q));LV=2;if(c&&par().ch){CH=Math.max(0,par().ch.indexOf(c));LV=3}}draw()};
const T=Object.fromEntries([['op',1],...MENU.map(m=>[m[1],1])]);
// where the sound of each output channel comes from
const outs=()=>{const by=byName('System','SDI BYPS')=='Bypass'||!fmt(),t=byName('System','Test SIG')=='On';return N(16,i=>{const g=Math.ceil(i/4),c='CH'+i;if(by)return ['SDI '+c,'Bypass'];if(byName('Output','EMB THRU',sd()?'---':'Group'+g)=='Through')return ['SDI '+c,'Through'];if(t)return ['1 kHz test tone',''];const f=byName('Mapping','SDI MAP','CH'+(g*4-3)),p=Math.ceil(i/2),md=byName('Output','SDI MODE',`CH${p*2-1}/${p*2}`),src=n=>{const e=byName('Mapping','SDI MAP','CH'+n);return /GRP/.test(f)?`SDI CH${(f.slice(-1)-1)*4+(n-1)%4+1}`:e},L=src(p*2-1),R=src(p*2),l=i%2;const s=md=='L-CH'?L:md=='R-CH'?R:md=='L+R'?L+' + '+R:(md=='L-Mute'&&l)||(md=='R-Mute'&&!l)?'silent':l?L:R,gn=byName('Output','SDI Gain',c);return [s,(gn?show({g:1},gn)+', ':'')+byName('Output','SDI RESO',c)]})};
const post=()=>parent!=window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{ufm:{txt:txt(),lock:LOCK,ltc:LTC}}}},'*');
const pg=p=>[].concat(p).map(n=>`<a href="${MAN}#page=${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ');
function draw(){const a=document.activeElement,D=a&&a.dataset||{},fk=['a','t','x','i'].map(q=>D[q]&&`[data-${q}="${D[q]}"]`).find(Boolean),t=txt().slice(0,8).padEnd(8),m=MENU[M],q=par(),path=LV>0?[m[0],...(LV>1?[q.n]:[]),...(LV>2&&chn()&&chn()!='---'?[chn()]:[])]:[];
 $('#mode').innerHTML=`<button data-t="op" aria-pressed="${TAB=='op'}">Normal display</button>`+MENU.map(x=>`<button data-t="${x[1]}" aria-pressed="${TAB==x[1]}">${x[0]}</button>`).join('');
 $('#v').innerHTML=`<div class="fp mx"><div class="sws"><button data-a="lock" aria-pressed="${!!LOCK}">OPERATE<i class="${LOCK?'dn':''}"></i>LOCK</button><button data-a="aes" aria-pressed="${!!LTC}">AES<i class="${LTC?'dn':''}"></i>LTC</button></div><div class="dsp${LV==4&&!q.ro?' bl':''}" role="img" aria-label="Display: ${esc(t)}">${t.split('').map(c=>`<b>${c==' '?'&nbsp;':esc(c)}</b>`).join('')}</div><div class="sw"><button data-a="up" aria-label="Switch up">▲</button><button data-a="down" aria-label="Switch down">▼</button></div><div class="kn"><button data-a="ccw" aria-label="Turn the knob left">↺ Turn</button><button data-a="cw" aria-label="Turn the knob right">Turn ↻</button><button data-a="ccw9">↺ 10 steps</button><button data-a="cw9">10 steps ↻</button><button class="w" data-a="push">Press the knob</button></div></div><p class="full"><b>${LV<1?'Normal display':path.map(esc).join(' › ')}</b> ${LV<1?'':LV==1?m[2]:q.x}</p>`;
 $('#msg').textContent=MSG;
 $('#nt').innerHTML=TAB=='op'?`<h2>Normal display</h2><p>The state of the SDI input. ${pg(14)}</p><dl><dt>READY</dt><dd>There is a good SDI signal.</dd><dt>NO SIG</dt><dd>There is no SDI signal.</dd><dt>CRC ERR</dt><dd>The SDI signal has errors.</dd><dt>OP ERR</dt><dd>An option card that doesn’t fit is connected. Turn the frame off and take it out.</dd></dl>`:`<h2>${m[0]}</h2><p>${m[2]} ${pg(m[3])}</p><dl>${m[4].map((r,i)=>`<dt${LV>1&&i==Q?' class="on"':''}><button class="li" data-i="${i}">${esc(r.f)}</button><br><code>${esc(r.n)}</code></dt><dd>${r.x} ${pg(r.p)}${r.ro&&!r.ch?` <code>${esc(r.ro())}</code>`:r.ro||r.ch||r.exec?'':` Now: <code>${esc(show(r,val(m,r,'')))}</code>`}</dd>`).join('')}</dl>`;
 $('#ex').innerHTML=`<div class="bx"><h2>What goes out</h2><p>The sound of the 16 channels in the SDI output, with your settings.</p><div class="ou">${outs().map(([s,x],i)=>`<div><b>CH${i+1}</b>${s}${x?`<small>${x}</small>`:''}</div>`).join('')}</div><p>Timecode: ${byName('LTC','LTC MUX')=='MUX'&&byName('System','SDI BYPS')!='Bypass'?(byName('LTC','LTC SEL')=='AES'?(LTC?'from the input 7/8-LTC':'from the input 7/8-LTC, but its switch is on AES'):opt()?'from LTC IN of the option':'from LTC IN, but the option isn’t there'):'unchanged, from the SDI input'}.</p></div>`;
 $('#op').innerHTML=SIG.map(([k,l,o])=>`<label>${l}<select data-x="${k}">${o.map(v=>`<option${v==X(k)?' selected':''}>${v}</option>`).join('')}</select></label>`).join('');
 if(fk){const e=$(fk);e&&e.focus({preventScroll:true})}post()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.t)go(d.t);else if(d.i){Q=+d.i;CH=0;LV=2;LOCK=0;say()}else if(d.a)KEY[d.a]()});
document.addEventListener('change',e=>{const k=e.target.dataset.x;if(!k)return;S['x.'+k]=e.target.value;if(LV==4&&!par().ro){LV=par().ch?3:2}say()});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.go)go(g.go);if(g.act&&KEY[g.act])KEY[g.act]()});
addEventListener('resize',post);LV=-1;draw();
