// FOR-A HVS-AUX units: where everything sits on each front panel (mm, x from the middle, y from the top) and the working part of the panels.
// Used by the 3D models (model.js) and by the practice copy (menu.js). Places: drawings on pages 9, 10 and 21 to 23 of the HVS-AUX manual.
// Behaviour: pages 10 and 15 to 19 of the same manual, and pages 188 to 192 of the HVS-490 manual (what a switcher lets a button do).
const AUX_P=(()=>{
 const row=(n,x0,dx,y,o)=>Array.from({length:n},(_,i)=>({x:x0+dx*i,y,...o})),two=(y,ny)=>[...row(8,-151,16.95,y,{w:12.4,h:12.4,ny}),...row(8,1,16.95,y,{w:12.4,h:12.4,ny})];
 const L1=(x,s,a,b,c)=>({led:[[x,a],[x,b],[x,c]],set:[s,b],rst:[s,c]}),L2=(x,a,b,c,d,e)=>({led:[[x,a],[x,b],[x,c]],set:[x,d],rst:[x,e]});
 const dk=y=>row(8,-59.4,18.5,y,{w:15.7,h:15.7});
 const P={
 a16:{n:'HVS-AUX16A',H:44,D:27,W:480,...L1(-193.4,-183.1,15.5,25.5,35.5),keys:two(30.8,40),lk:[157.1,13.7],tk:[157.1,30.8],strip:[20.4],tn:'SHIFT/TAKE'},
 a32:{n:'HVS-AUX32A',H:44,D:27,W:480,...L1(-193.4,-183.1,15.8,25.8,35.6),keys:[...two(14.2,23.2),...two(31.1,40.3)],lk:[157.1,14],tk:[157.1,30.8],strip:[3.9],tn:'SHIFT/TAKE'},
 a64:{n:'HVS-AUX64A',H:88,D:27,W:480,...L2(-193.4,16.3,26.3,36.3,46.3,56.3),keys:[...two(20.3,29.2),...two(37.1,46.1),...two(57.7,66.6),...two(74.5,83.5)],lk:[157.1,20.3],tk:[157.1,37.1],strip:[10.3],tn:'TAKE'},
 b16:{n:'HVS-AUX16B',H:88,D:43,W:215,...L2(-93.7,22.5,32.4,42.3,52.4,62.3),keys:[...dk(31.9).map(k=>({...k,ny:43.4})),...dk(74.7).map(k=>({...k,ny:85.8}))],lk:[-80.9,31.9],tk:[-80.9,74.7],strip:[20.4,63.4],tn:'SHIFT/TAKE'},
 c16:{n:'HVS-AUX16C',H:44,D:42,W:430,...L1(-194,-183.1,16.5,26.7,36.6),keys:row(18,-155.1,18.5,32.3,{w:15.7,h:15.4,dy:13.9}),knob:[191.2,22,5.8],glass:[[2.2,13.9,330,11.6]],tn:'TAKE',lcd:1},
 d16:{n:'HVS-AUX16D',H:88,D:43,W:215,...L2(-93.7,22.6,32.9,42.9,53.2,63.2),keys:[...dk(32.4).map(k=>({...k,dy:14})),...dk(76).map(k=>({...k,dy:57.4}))],lk:[-80.9,32.4],tk:[-80.9,76],inh:[91.4,32.4],knob:[91.9,64.8,5.8],glass:[[5.4,14,146,12.4],[5.4,57.4,146,12.4]],tn:'TAKE',lcd:1}};
 for(const i in P){P[i].id=i;P[i].nk=P[i].keys.length;P[i].nb=i=='c16'?16:P[i].nk;P[i].all=P[i].lcd?64:i=='a64'?64:P[i].nb*2}
 return P})();
const z2=n=>String(n).padStart(2,'0'),SEQ=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
// FUNCTION and TARGET lists of the HVS-490, pages 190 and 191 of its manual
const AUX_SIG=['BLACK',...SEQ(40,i=>'IN'+z2(i)),...SEQ(4,i=>'STILL'+i),...SEQ(4,i=>`STILL${i} KEY`),'COLOR BAR','WHITE','MATTE1','MATTE2','GMAT',...SEQ(4,i=>`CK${i} FILL`),...SEQ(4,i=>`CK${i} KEY`),...SEQ(4,i=>'SUBEFF'+i),...['PGM','PVW','CLN1','CLN2','KEY'].flatMap(s=>SEQ(2,i=>`M/E${i} ${s}`)),...['PGM','PST'].flatMap(s=>SEQ(2,i=>`MELite${i} ${s}`)),...SEQ(3,i=>'MV'+i)];
const AUX_ME=SEQ(2,m=>['PGM','PST','A BUS','B BUS',...SEQ(4,k=>`KEY${k} INSERT`),...SEQ(4,k=>`KEY${k} SOURCE`)].map(s=>`M/E${m} ${s}`)).flat().concat(['INSERT','SOURCE'].flatMap(s=>SEQ(4,i=>`FLX${i} ${s}`)));
const AUX_BUS=[...SEQ(20,i=>'AUX'+z2(i)),...SEQ(12,i=>`AUX${z2(i)} PST`),...AUX_ME],TRG=[...SEQ(2,m=>[`M/E${m} BKGD`,...SEQ(4,k=>`M/E${m} KEY${k}`)]).flat(),...SEQ(4,i=>'FLX'+i),...SEQ(12,i=>'AUX'+z2(i))],A12=SEQ(12,i=>'AUX'+i);
const AUX_FN=[['NONE',['(NOT ASSIGN)'],''],['AUX SELECT',AUX_BUS,'Selects a bus.'],['AUX XPT',AUX_SIG,'Selects a signal for the selected bus.'],...AUX_BUS.slice(0,32).map(b=>[b,AUX_SIG,'Selects a signal for '+b+'.']),['AUX TRANS',A12,'Turns the AUX bus transition on or off.'],['AUX CUT',A12,'Selects the AUX bus transition type.'],['AUX MIX',A12,'Selects the AUX bus transition type.'],['AUX WIPE',A12,'Selects the AUX bus transition type.'],['EVENT RECALL',SEQ(100,i=>'EVENT NO.'+(i-1)),'Loads an event.'],['MACRO RECALL',SEQ(100,i=>'MACRO NO.'+(i-1)),'Recalls a macro.'],...AUX_ME.map(b=>[b,AUX_SIG,'Selects the signal for '+b+'.']),['AUTO TRANS',TRG,'Performs an AUTO transition.'],['CUT TRANS',TRG,'Performs a CUT transition.'],['TRANS TYPE MIX',TRG,'Selects the transition type.'],['TRANS TYPE WIPE',TRG,'Selects the transition type.'],['USER FLG PUSH',SEQ(60,i=>'USER FLG '+i),'Turns a user flag on while you press.'],['USER FLG TOGGLE',SEQ(60,i=>'USER FLG '+i),'Turns a user flag on or off.'],['ROUTER DST',SEQ(256,i=>'DST'+i),'Selects a destination on the router.'],['ROUTER SRC',SEQ(1024,i=>'SRC'+z2(i)),'Selects a source on the router.']];
// Example assignment, made for practice: blocks of eight (the manuals name no start assignment)
const AUX_EX=n=>{const b=(n-1)>>3,i=(n-1)%8+1;return b==0?['AUX SELECT','AUX'+z2(i)]:b==1?['AUX XPT','IN'+z2(i)]:b==2?['AUX SELECT','AUX'+z2(i+8)]:b==3?['AUX XPT','IN'+z2(i+8)]:b==4?['ROUTER DST','DST'+i]:b==5?['ROUTER SRC','SRC'+z2(i)]:b==6?['ROUTER DST','DST'+(i+8)]:['ROUTER SRC','SRC'+z2(i+8)]};
const DEF=()=>({ip:[192,168,0,20],mask:[255,255,255,0],gw:[192,168,0,1],sw:[192,168,0,10],id:[1],fmt:['FIX']});
const NM={ip:'AUX IP',mask:'NET MASK',gw:'default gateway',sw:'SW IP',id:'AUX ID',fmt:'FMT'};
function AUX(id){
 const p=AUX_P[id],S={fn:{},xp:{},sel:'AUX01',rd:1,rs:{},flg:{},tr:{},ty:{},pg:1,shift:0,pend:null,lock:0,cfg:DEF(),setup:null,held:null,inh:{},inhOn:0,inhF:0,flash:0,boot:0,msg:'',m:{shift:'OFF',take:'OFF',lockb:'ENABLE',lockm:'LIT OFF',hi:8,lo:1}};
 const N=p.nb,num=i=>i+1+(p.lcd?(S.pg-1)*16:S.shift&&id!='a64'?N:0),fn=n=>S.fn[n]||AUX_EX(n),say=t=>{S.msg=t},sig=b=>S.xp[b]||(/^AUX/.test(b)?'IN01':'BLACK'),ip=a=>a.join('.'),lit=n=>{const [f,t]=fn(n);
  return f=='NONE'?0:f=='AUX SELECT'?S.sel==t:f=='AUX XPT'?sig(S.sel)==t:f=='AUX TRANS'?!!S.tr[t]:/^AUX (CUT|MIX|WIPE)$/.test(f)?(S.ty[t]||'AUX CUT')==f:/^TRANS TYPE/.test(f)?(S.ty['T'+t]||'TRANS TYPE MIX')==f:/^USER/.test(f)?!!S.flg[t]:f=='ROUTER DST'?'DST'+S.rd==t:f=='ROUTER SRC'?(S.rs[S.rd]||'SRC01')==t:/RECALL|^(AUTO|CUT) TRANS/.test(f)?S.last==n:sig(f)==t};
 const run=n=>{const [f,t]=fn(n);S.last=null;if(f=='NONE')return say(`Button ${n} has no function.`);
  if(f=='AUX SELECT'){S.sel=t;return say(`${t} selected. It shows ${sig(t)} now. Press a button with AUX XPT.`)}
  if(f=='AUX XPT'){S.xp[S.sel]=t;return say(`${S.sel} now shows ${t}.`)}
  if(f=='AUX TRANS'){S.tr[t]=!S.tr[t];return say(`Bus transition of ${t} ${S.tr[t]?'on':'off'}.`)}
  if(/^AUX (CUT|MIX|WIPE)$/.test(f)){S.ty[t]=f;return say(`${t}: transition type ${f.slice(4)}.`)}
  if(/^TRANS TYPE/.test(f)){S.ty['T'+t]=f;return say(`${t}: transition type ${f.slice(11)}.`)}
  if(/^USER/.test(f)){if(f.endsWith('PUSH')){S.flg[t]=1;S.off=[t,2];return say(`${t} is on as long as you press.`)}S.flg[t]=!S.flg[t];return say(`${t} ${S.flg[t]?'on':'off'}.`)}
  if(f=='ROUTER DST'){S.rd=+t.slice(3);return say(`Router destination ${S.rd} selected. Its source is ${S.rs[S.rd]||'SRC01'}.`)}
  if(f=='ROUTER SRC'){S.rs[S.rd]=t;return say(`The router sends ${t} to DST${S.rd}.`)}
  if(/RECALL|^(AUTO|CUT) TRANS/.test(f)){S.last=n;return say(`${f}: ${t}. The switcher does this at once.`)}
  S.xp[f]=t;say(`${f} now shows ${t}.`)};
 const restart=t=>{S.setup=null;S.boot=5;S.lock=0;S.shift=0;S.pend=null;say(t)};
 // ---- SETUP menu. Panels without displays: binary on the buttons (p. 16). With displays: page 17.
 const openS=()=>{if(S.setup){S.setup=null;S.held=null;return say('SETUP menu closed. The panel works again.')}S.pend=null;S.setup={g:null,o:null,e:0,ch:0,v:JSON.parse(JSON.stringify(S.cfg)),pg:null};say(p.lcd?'SETUP menu: press AUX SET1, AUX SET2 or TARGET SET.':'SETUP menu: press AUX IP, NET MASK, SW IP or AUX ID.')};
 const reset=t=>{S.cfg=DEF();restart(t)};
 const save=()=>{const q=S.setup;if(!q?.ch)return say('Nothing changed yet.');const only=JSON.stringify({...q.v,id:0,fmt:0})==JSON.stringify({...S.cfg,id:0,fmt:0});S.cfg=q.v;const l=Object.keys(NM).map(k=>k=='ip'||k=='id'?`${NM[k]} ${ip(S.cfg[k])}`:0).filter(Boolean).join(', ');if(p.lcd&&only){S.setup=null;S.held=null;return say(`Saved: ${l}, FMT ${S.cfg.fmt}. The panel does not restart for ID and FMT.`)}restart(`Saved: ${l}. The panel restarts.`)};
 const setKey=(i,long)=>{const q=S.setup,n=i+1;
  if(id=='c16'){
   if(n==17){S.setup=null;return say('CANCL: closed without saving.')}
   if(n==18)return long?save():say('Press and hold SAVE to store the change.');
   if(n<4){q.pg=n;q.g=q.o=null;q.e=0;return say(['','AUX SET1: IP address and netmask of this panel. Hold the number you want to change.','AUX SET2: gateway, ID and FMT. The manual only gives the place of the ID, button 14.','TARGET SET: the IP address of the switcher.'][n])}
   let g,o;if(q.pg==1&&n>7&&n<12){g='ip';o=n-8}else if(q.pg==1&&n>12&&n<17){g='mask';o=n-13}else if(q.pg==2&&n==14){g='id';o=0}
   return g?edit(g,o,long):say('Nothing is assigned here.')}
  if(id=='d16')return say('The manual does not show which button does what in the SETUP menu of the HVS-AUX16D. Use the list under the panel.');
  if(n<5){if(n==1&&long)return reset('Back to the default settings. The panel restarts.');q.g=['ip','mask','sw','id'][n-1];q.o=n==4?0:null;q.e=0;return say(n==4?`AUX ID ${q.v.id[0]}, shown on buttons 9 to 16. Hold button 5 to change it.`:`${NM[q.g]}: press buttons 5 to 8 to see the four numbers.`)}
  if(!q.g)return say('First press AUX IP, NET MASK, SW IP or AUX ID.');
  if(n<9){if(q.g=='id'&&n>5)return;q.o=n-5;q.e=long?1:0;return say(long?`Button ${n} blinks. Change the number with buttons 9 to 16.`:`${NM[q.g]}, number ${n-4}: ${q.v[q.g][q.o]}. Hold the button to change it.`)}
  if(n<17){if(!q.e)return say('First hold the button of the number, until it blinks.');const b=1<<(16-n);q.v[q.g][q.o]^=b;q.ch=1;return say(`Number is now ${q.v[q.g][q.o]}. LOCK blinks: hold LOCK to store it.`)}
  say('Only buttons 1 to 16 work in the SETUP menu.')};
 const edit=(g,o,long)=>{const q=S.setup;q.g=g;q.o=o;q.e=long?1:0;say(long?`${NM[g]} blinks. Turn the rotary encoder to change it, then hold SAVE.`:'Press and hold it to change it.')};
 const gate=()=>{const q=S.setup;if(!q||p.lcd)return;q.g='gw';q.o=null;q.e=0;say('AUX IP and NET MASK together: the default gateway. Press buttons 5 to 8.')};
 const blocked=()=>{if(S.boot){say('The panel is restarting.');return 1}return 0};
 function key(i,long){if(blocked())return;if(S.setup)return setKey(i,long);
  if(id=='c16'&&i>15)return other(i==16?'tk':'lk',long);
  if(S.held=='inh'){S.inh[i]=!S.inh[i];S.used=1;return say(`Button ${i+1} is ${S.inh[i]?'on':'off'} the INHIBIT list. Press INHIBIT again to let go.`)}
  if(S.lock)return say('The panel is locked. Hold LOCK for 3 seconds to unlock it.');
  if(S.inhOn&&S.inh[i]){S.xs={i,t:4};return say(`Button ${i+1} is inhibited, so its display shows an x.`)}
  const n=num(i);if(S.m.take=='ON'){if(fn(n)[0]=='NONE')return say(`Button ${n} has no function.`);S.pend={n,t:10};return say(`${fn(n).join(' ')}: press TAKE within 5 seconds.`)}
  run(n);if(S.shift&&S.m.shift=='PUSH')S.shift=0}
 function other(k,long){
  if(k=='reset')return restart('RESET: the panel starts again. Your settings stay.');
  if(blocked())return;
  if(k=='setup')return openS();
  if(k=='gate')return gate();
  if(k=='lk'){if(S.setup&&!p.lcd)return S.setup.ch?long?save():say('Press and hold LOCK to store the change.'):say('LOCK stores a change. Nothing changed yet.');if(S.setup)return;
   if(!long)return say('Hold LOCK for 3 seconds.');if(S.m.lockb!='ENABLE')return say('LOCK BUTTON is DISABLE in the menu of the switcher, so LOCK does nothing.');S.lock=!S.lock;S.held=null;return say(S.lock?'Locked. LOCK blinks, and so does the red LOCK light.':'Unlocked.')}
  if(k=='tk'){if(S.setup&&!p.lcd){if(S.setup.ch){S.setup.v=JSON.parse(JSON.stringify(S.cfg));S.setup.ch=S.setup.e=0;return say('Cancelled. Nothing is stored.')}return say('SHIFT/TAKE cancels a change. Nothing changed yet.')}if(S.setup)return;if(S.lock)return say('The panel is locked.');
   if(S.m.take=='ON'){if(!S.pend)return say('First press an action button, then TAKE.');const n=S.pend.n;S.pend=null;return run(n)}
   if(p.tn!='TAKE'&&S.m.shift!='OFF'){S.shift=!S.shift;return say(S.shift?`SHIFT on: the buttons are now ${N+1} to ${N*2}.`:'SHIFT off.')}
   return say(p.tn=='TAKE'?'TAKE is OFF in the menu of the switcher. Set it to ON first.':'SHIFT and TAKE are OFF in the menu of the switcher.')}
  if(k=='inh'){if(S.setup)return;if(S.held=='inh'){S.held=null;if(S.used){S.used=0;return say('INHIBIT released. The list is stored. Hold INHIBIT once more to switch the function.')}S.inhOn=!S.inhOn;return say(S.inhOn?'INHIBIT blinks: the function is on.':'INHIBIT is off: the function is off.')}
   if(!long)return say('Press and hold INHIBIT.');S.held='inh';S.used=0;return say('INHIBIT is held. Press a button or the encoder to put it on the list, or press INHIBIT again to switch the function on or off.')}
  if(k=='knob'){if(S.setup)return;if(S.held=='inh'){S.inh.k=!S.inh.k;S.used=1;return say(`The rotary encoder is ${S.inh.k?'on':'off'} the INHIBIT list.`)}if(S.lock)return say('The panel is locked.');if(S.inhOn&&S.inh.k){S.inhF=6;return say('The rotary encoder is inhibited. INHIBIT blinks.')}return say(`AUX ID ${S.cfg.id[0]}, page ${S.pg}, connected to HVS-490.`)}
  if(k=='left'||k=='right'){const d=k=='left'?-1:1,q=S.setup;if(q){if(!q.e)return say('First hold the button you want to change.');q.ch=1;if(q.g=='fmt')q.v.fmt=[q.v.fmt[0]=='FIX'?'AUTO':'FIX'];else q.v[q.g][q.o]=Math.max(q.g=='id'?1:0,Math.min(255,q.v[q.g][q.o]+d));return say(`${NM[q.g]}: ${ip(q.v[q.g])}. Hold SAVE to store it.`)}
   if(S.lock)return say('The panel is locked.');if(S.inhOn&&S.inh.k){S.inhF=6;return say('The rotary encoder is inhibited. INHIBIT blinks.')}S.pg=Math.max(1,Math.min(4,S.pg+d));return say(`PAGE ${S.pg}: buttons ${S.pg*16-15} to ${S.pg*16}.`)}
  if(k=='save')return S.setup&&(long?save():say('Press and hold SAVE.'));if(k=='cancl'){S.setup=null;return say('CANCL: closed without saving.')}
  if(k[0]=='~'){const [g,o]=k.slice(1).split('.');if(S.setup)edit(g,+o,long)}}
 // values that the SETUP menu has, but whose place on the panel the manual does not show
 const loose=()=>{const q=S.setup;if(!q||!p.lcd)return null;const all={ip:'IP',mask:'MASK',gw:'GW',id:'ID',fmt:'--FMT--',sw:'TARGET SET IP'},L=id=='d16'?Object.keys(all):q.pg==2?['gw','fmt']:q.pg==3?['sw']:[];return {save:id=='d16',L:L.map(g=>({g,n:all[g],v:q.v[g],o:q.g==g?q.o:null,e:q.e}))}};
 const short=([f,t])=>f=='NONE'?'':t.length<7?t:t.replace('COLOR BAR','COLOR\nBAR').replace(/^(\S+) (.+)$/,'$1\n$2');
 const CL=f=>f=='AUX SELECT'?'y':/^(AUX|M\/E|FLX)/.test(f)?'m':/ROUTER|EVENT/.test(f)?'c':'g';
 function view(){const q=S.setup,k=p.keys.map((_,i)=>{const n=i+1;
   if(S.boot)return {t:''};
   if(q){if(id=='d16')return {t:''};
    if(id=='c16'){let t='',on=0,bl=0;const H=(g,o)=>{t=String(q.v[g][o]);if(q.g==g&&q.o==o&&q.e)on=bl=1};if(n<4){t=['','AUX\nSET1','AUX\nSET2','TARGET\nSET'][n];on=q.pg==n}else if(n==17)t='CANCL';else if(n==18)t='SAVE';else if(q.pg==1){if(n==7)t='IP';else if(n==12)t='Mask';else if(n>7&&n<12)H('ip',n-8);else if(n>12)H('mask',n-13)}else if(q.pg==2&&n==14)H('id',0);return {t,dc:'w',c:'g',on,bl}}
    let on=0,bl=0;if(n<5)on=q.g&&(q.g=='gw'?n<3:['ip','mask','sw','id'][n-1]==q.g);else if(n<9){on=q.o===n-5;bl=on&&q.e}else if(n<17)on=q.g&&q.o!=null&&!!(q.v[q.g][q.o]>>(16-n)&1);return {t:'',c:'g',on:on?1:0,bl:bl?1:0}}
   if(id=='c16'&&i>15)return i==16?{t:`ID: ${S.cfg.id[0]}\nTAKE`,dc:'g',top:'y',on:S.pend?1:0,bl:1,c:'g'}:{t:`PG: ${S.pg}\nLOCK`,dc:'r',top:'w',on:S.lock?1:0,bl:1,c:'g'};
   const u=num(i),f=fn(u),x=S.xs?.i==i,off=S.lock&&S.m.lockm=='LIT OFF',on=!off&&(S.pend?.n==u||lit(u));return {t:p.lcd?short(f):'',nm:f[0]=='NONE'?'empty':f.join(' '),dc:CL(f[0]),c:'g',on:on?1:0,bl:S.pend?.n==u?1:0,dim:!off&&f[0]!='NONE'?1:0,x:x?1:0}});
  const o=S.boot?'':q?'o':null;return {p:id,k,led:S.boot?['','','']:[o||'g',o||'g',o||(S.lock?'r*':'')],x:{lk:q?(q.ch&&!p.lcd?2:0):S.lock?2:0,tk:S.pend?2:S.shift?1:0,inh:S.held=='inh'?1:S.inhOn||S.inhF?2:0},hi:S.m.hi,lo:S.m.lo,lo2:loose()}}
 // every half second
 function tick(){let r=!!S.setup||S.lock||S.pend||S.inhOn||S.held;for(const k of ['boot','inhF'])if(S[k]){S[k]--;r=1;if(k=='boot'&&!S.boot)say('The panel is ready again.')}if(S.xs){r=1;if(!--S.xs.t)S.xs=null}if(S.off){r=1;if(!--S.off[1]){S.flg[S.off[0]]=0;S.off=null}}if(S.pend&&!--S.pend.t){S.pend=null;say('No TAKE within 5 seconds: cancelled.')}return r}
 return {p,S,key,other,view,tick,fn,num,sig,say,set:(n,f,t)=>{S.fn[n]=[f,t];say(`Button ${n}: ${f} ${f=='NONE'?'':t}`)}}}
// Draws the text of one small display. top: color of a separate first line, as over the TAKE and LOCK buttons of the HVS-AUX16C.
function AUX_TXT(c,w,h,t,o={}){const L=String(t).split('\n'),R={r:'#ff4038',g:'#3fe04a',y:'#ffd83a',w:'#e9f4f6',c:'#35d3e0',m:'#e79be6'},f=R[o.c]||R.w;c.fillStyle='#06070a';c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';const z=Math.min(w*1.55/Math.max(4,...L.map(l=>l.length)),h*(L.length>1?.42:.6));c.font=`600 ${z}px "Roboto Mono","DejaVu Sans Mono",Consolas,monospace`;
 if(t)L.forEach((l,i)=>{const y=h*(L.length>1?.27+.46*i:.53);if(o.top){c.fillStyle=i?f:R[o.top];c.fillRect(w*.03,h*(.03+.48*i),w*.94,h*.46);c.fillStyle='#0a0b0d'}else c.fillStyle=f;c.fillText(l,w/2,y,w*.94)});
 if(o.x){c.fillStyle='#06070a';c.fillRect(0,0,w,h);c.fillStyle=f;c.font=`600 ${h*.8}px sans-serif`;c.fillText('x',w/2,h*.5)}}
if(typeof module!='undefined')module.exports={AUX,AUX_P,AUX_FN,AUX_EX};
