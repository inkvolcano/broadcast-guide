/* What the receiver does when its keys are used. Every step follows the manual. One program for the EM 2, the EM 2 Dante and the EM 4 Dante (EMX.n channels, two per display). */
function EM2(){
 const mk=(l,o={})=>{for(const x of l){if(x.d!==undefined)o[x.k]=x.d;if(x.sub)mk(x.sub,o)}return o};
 let ch,sys,on,sel,hp,st,led,msg,amute,tm=0,lk=0,lt=0;const N=EMX.n,PG=EP;const D={};
 const reset=()=>{ch=Array.from({length:N},(_,i)=>i%2?{name:'EW-DX 2',freq:'521.100',af:18,lc:'80 Hz',txs:'1.1.1',...Object.fromEntries(EM2CH[10].sub.map(x=>[x.k,true]))}:mk(EM2CH));sys=mk(EM2SYS);on=true;sel=0;hp=0;amute=ch.map(()=>false);led=ch.map(()=>'green');clearTimeout(lt);lk=0;st=[{k:'home',i:0}];msg=null};reset();
 const top=()=>st[st.length-1],V=(x,c)=>(c==null?sys:ch[c])[x.k],set=(x,c,v)=>{(c==null?sys:ch[c])[x.k]=v};
 const fm=(x,v)=>v==null?'–':x.u=='%'?v+' %':x.t=='num'?(v>0?'+ ':v<0?'- ':'')+Math.abs(v)+' '+x.u:v;
 const top1=()=>[...ch.map((_,c)=>({n:'Ch '+(c+1),c})),{n:'System',hd:1},...EM2SYS,{n:'Up',up:1}];
 const stop=()=>{clearInterval(tm);tm=0};
 const openList=(c,i=0)=>({k:'list',title:'Ch '+(c+1),l:EM2CH,c,i,bars:1});
 function open(x,c){
  if(x.c!=null)return st.push(openList(x.c));if(x.up){st.pop();return}
  if(x.t=='sub')return st.push({k:'list',title:x.n,l:x.sub,c,i:0,bars:c!=null,of:x});if(x.t=='walk')return st.push({k:'walk',x,c});
  if(x.t=='ro'){msg=x.k=='txs'?'You cannot open this item. It only shows the version.':x.ad&&sys[x.k.replace(/(ip|nk|gw)$/,'nm')]=='Manual'?'In Manual you can set this one. The manual does not show how that looks.':'This line only shows information.';return}
  if(x.t=='reset'){msg='The manual does not show what happens on the display after this.';return}if(x.t=='text'&&!V(x,c)){msg='The manual does not show this screen.';return}
  if(x.t=='apply'){st.pop();msg='The network settings are saved.';return}
  if(x.t=='freq')return st.push({k:'list',title:'Ch '+(c+1),c,i:0,bars:1,l:[{n:'List Std',t:'lst',k:'lst',p:PG(168),what:'Pick a frequency from the preset list or from your own list.'},{n:'Frequency',t:'fman',k:'freq',p:PG(169),what:'Set the frequency by hand: first the MHz, then the kHz.'}],of:x});
  if(x.t=='scan'){if(x.k=='net'&&!sys.as){msg='Auto Setup in the System menu is off, so only Scan Me works.';return}}
  if(x.t=='text')return st.push({k:'edit',x,c,v:V(x,c),pos:0});if(x.t=='fman')return st.push({k:'edit',x,c,v:ch[c].freq,stage:0});
  if(x.t=='lst'||x.t=='scan')return st.push({k:'edit',x,c,v:'Channel 01',list:'List Std',stage:0});
  st.push({k:'edit',x,c,v:V(x,c)??null})}
 function turn(d){const s=top();if(s.k=='home'){s.i=Math.max(0,Math.min(2,s.i+d));return}if(s.k=='chan'){s.i=Math.max(0,Math.min(2,s.i+d));s.v=amute[s.c];return}
  if(s.k=='list'){let i=s.i+d;if(s.l[i]?.hd)i+=d;if(s.l[i])s.i=i;return}if(s.k!='edit')return;const x=s.x;
  if(s.v==null&&(x.r||x.o||x.t=='chk')){s.v=x.r?x.r[0]:x.o?x.o[0]:true;return}
  if(x.t=='num'){if(!x.r){msg=x.more;return}s.v=Math.max(x.r[0],Math.min(x.r[1],s.v+d*x.r[2]));return}
  if(x.t=='list'){s.v=x.o[Math.max(0,Math.min(x.o.length-1,x.o.indexOf(s.v)+d))];return}
  if(x.t=='chk'||x.t=='syn'){s.v=!s.v;return}
  if(x.t=='text'){const c=s.v[s.pos],q=c?.charCodeAt()+d;if(!/[A-Z]/.test(c)||q<65||q>90){msg='The pictures only show that the letters follow the alphabet. The place of other characters is not documented.';return}s.v=s.v.slice(0,s.pos)+String.fromCharCode(q)+s.v.slice(s.pos+1);return}
  if(x.t=='fman'){if(s.stage){msg='The manual does not give the size of a kHz step, so it stays at .'+s.v.split('.')[1]+' here.';return}const [m,k]=s.v.split('.');s.v=Math.max(471,Math.min(549,+m+d))+'.'+k;return}
  if(x.t=='lst'||x.t=='scan'){if(!s.stage){s.list=s.list=='List Std'?'List Usr':'List Std'}else msg='The frequencies behind the other channel numbers are in separate frequency tables. This manual only shows Channel 01.'}}
 function press(){const s=top();
  if(s.k=='home')return st.push({k:'list',title:'Settings',l:top1(),c:null,i:0,main:1});
  if(s.k=='chan'){if(s.i==2){amute[s.c]=s.v;led[s.c]=amute[s.c]?'yellow':'green';msg=amute[s.c]?'The audio of this channel is muted.':'The audio of this channel is on.'}else st.push(openList(s.c));return}
  if(s.k=='list')return open(s.l[s.i],s.c);
  if(s.k=='walk'){if(s.run){st.pop();msg='The walk test has ended.'}else s.run=1;return}
  if(s.k=='ask'){if(s.of=='ld'){sys.ld=!sys.ld;st=[{k:'home',i:0}];msg='The receiver restarts in the new mode. Synchronize the transmitters again.'}
   if(s.of=='scan'){ch.forEach((q,i)=>{if(s.x.k=='net'||s.c==i)q.freq=i%2?'472.000':'471.400'});st.length=st.findIndex(f=>f.k=='list'&&f.c!=null)+1;msg='The free frequencies are set. Now synchronize the transmitters.'}
   if(s.of=='upd')run(s);return}
  if(s.k!='edit')return;const x=s.x;
  if(x.t=='text'){if(s.pos<s.v.length-1){s.pos++;return}set(x,s.c,s.v);st.pop();msg='Saved.';return}
  if(x.t=='fman'){if(!s.stage){s.stage=1;return}ch[s.c].freq=s.v;st.pop();msg='Saved.';return}
  if(x.t=='lst'){if(!s.stage){if(s.list=='List Usr'){msg='Your own list is empty until you load one with the Wireless Systems Manager software.';return}s.stage=1;return}ch[s.c].freq='470.200';st.pop();msg='Channel 01 is saved: 470.200 MHz.';return}
  if(x.t=='scan')return run(s);
  if(x.k=='ld'&&s.v!==sys.ld){st.pop();return st.push({k:'ask',of:'ld'})}
  if(s.v==null){st.pop();return}set(x,s.c,s.v);st.pop();msg=x.k=='dlock'&&s.v?'Saved. After 10 seconds without use the receiver locks.':'Saved.'}
 function run(s){stop();const scan=s.x?.t=='scan'&&s.of!='upd',f={k:'prog',n:0,scan,x:s.x,c:s.c};st.pop();st.push(f);tm=setInterval(()=>{if(++f.n>=10){stop();st.pop();if(scan)st.push({k:'ask',of:'scan',x:f.x,c:f.c});else msg='The update is ready.'}D.redraw?.()},350)}
 const arm=()=>{clearTimeout(lt);if(sys.dlock&&on&&!lk)lt=setTimeout(()=>{if(!sys.dlock)return;lk=1;stop();st=[{k:'home',i:0}];msg=null;D.redraw?.()},10000)};
 D.act=a=>{act(a);arm()};
 function act(a){msg=null;
  if(a=='power'){if(!on){on=true;st=[{k:'home',i:0}];return}msg='A short press switches the receiver on. Hold the button to go to standby.';return}
  if(a=='hold'){on=!on;stop();st=[{k:'home',i:0}];return}if(!on)return;
  if(lk&&a!='base'){if(a=='set'){if(lk==3){lk=0;msg='Unlocked. The receiver locks again after 10 seconds without use.'}else lk=2}else if((a=='up'||a=='down')&&lk>1)lk=lk==2?3:2;else msg='The receiver is locked. Press the jog dial, turn it, and press it again.';return}
  if(a=='sync'){const c=sel;led[c]='blue!';msg='sync';st=[{k:'chan',c,i:0}];D.sy=1;return}
  if(a=='tx'){led[sel]=amute[sel]?'yellow':'green';ch[sel].sync=true;D.sy=0;msg='The receiver and transmitter are synchronized. The LED shows the link again.';return}
  if(D.sy){led[sel]=amute[sel]?'yellow':'green';D.sy=0}
  if(tm&&a!='esc'){msg='Wait until the bar is full, or press ESC.';return}
  if(+a>0&&+a<=N){stop();sel=hp=+a-1;st=[{k:'home',i:0},{k:'chan',c:sel,i:0,v:amute[sel]}];return}
  if(a=='esc'){stop();if(st.length>1){st.pop();}else st[0].i=0;return}
  if(a=='set')press();else if(a=='up')turn(-1);else if(a=='down')turn(1);
  else if(a=='base'){stop();st=[{k:'home',i:0}]}
  else if(a=='upd'){run({of:'upd'})}}
 D.go=g=>{stop();lk=0;clearTimeout(lt);on=true;msg=null;D.sy=0;if(g=='base'){st=[{k:'home',i:0}];return}const q=g.split('.');st=[{k:'home',i:0},{k:'list',title:'Settings',l:top1(),c:null,i:0,main:1}];if(q[0]=='c')st.push(openList(sel,+q[1]));else st[1].i=N+1+(+q[1]);let l=q[0]=='c'?EM2CH:EM2SYS;for(let j=2;j<q.length;j++){const x=l[q[j-1]];if(!x.sub)break;open(x,q[0]=='c'?sel:null);top().i=+q[j];l=x.sub}};
 const line=(x,c)=>{if(!x)return null;if(x.up)return {up:1};if(x.t=='apply')return {apply:1};if(x.hd)return {n:x.n,dim:1};if(x.c!=null)return {n:x.n,v:'sub'};
  if(x.t=='sub'&&x.k=='net'&&x.ic)return {n:x.n,ic:'net',v:sys.nm=='Auto'?'auto':'manual'};if(x.t=='sub'||x.t=='walk')return {n:x.n,v:'sub',...(x.k=='nctl'?{ic:'net',v:sys.nm=='Auto'?'auto':'manual'}:{})};if(x.t=='scan'||x.t=='upd'||x.t=='reset')return {n:x.n};if(x.t=='lst')return {n:x.n,v:'Channel 01'};if(x.t=='fman'||x.t=='freq')return {n:x.n,v:ch[c].freq+' MHz'};
  const v=V(x,c);if(x.t=='syn')return {n:x.n,v:v?true:'nosync'};return {n:x.n,v:fm(x,v),ic:x.ic,dim:x.t=='ro'}};
 function view(){if(!on)return null;const s=top();
  if(D.sy)return {k:'sync',no:sel+1,p:482};if(lk>1)return {none:1,p:PG(147)};
  if(s.k=='home')return s.i==0?{k:'home',p:PG(151)}:s.i==1?{k:'rows',p:PG(153),rows:[['Mode',sys.nm],['IP',sys.ip],['Netmask',sys.nk],['Gateway',sys.gw]]}:{k:'rows',p:PG(153),x:320,rows:[['Software',sys.sw],['HW Main',sys.hw],['Ch1 TX Software','1.1.1'],['Ch2 TX Software','1.1.1']]};
  if(s.k=='chan'){const c=ch[s.c];if(s.i==2)return s.c%2?{none:1,p:PG(158)}:{k:'amute',no:s.c+1,v:s.v,p:PG(158)};return {k:'chan',ch:s.c%2,p:PG(N>2||!s.c?158:160),info:s.i?['Capsule - MMD 835','Model - DX SKM-S']:['Gain '+fm(EM2CH[2],c.gain).replace('+ ','+').replace('- ','-'),'AF Out '+fm(EM2CH[3],c.af).replace('+ ','+'),'Low Cut '+(c.lc??'–')]}}
  if(s.k=='list'){const l=s.l,i=s.i;const t=s.main?(i>=N+3?'System':'Settings'):s.title,nx=!s.bars||l!=EM2CH||i<l.length-1?line(l[i+1],s.c):{n:'System',dim:1};return {k:'list',bars:s.bars,title:t,right:s.of?.k=='scan',vx:s.main?330:296,rule:s.of?.k=='mm',p:s.main?PG(i<N?162:190):s.of?.p||PG(163),rows:[line(l[i-1],s.c),line(l[i],s.c),nx]}}
  if(s.k=='edit'){const x=s.x,b=s.c!=null,q={k:'edit',bars:b,title:b?(x.t=='syn'?x.n:x.t=='scan'?x.n:'Ch '+(s.c+1)):x.k=='enc'||x.k=='ld'||x.k=='as'?x.n:/nm$|mdns$|^nmode|^stp/.test(x.k)?'Network':'This Device',n:x.n,p:x.p};
   if(x.k=='nmode'){const i=x.o.indexOf(s.v);return {k:'list',title:'Network',vx:296,p:x.p,ar:[i>0,i<x.o.length-1],rows:[null,{n:x.n,v:s.v},null]}}if(/nm$|mdns$|^(id|stp|dlock|brt|boost|mmS|mmT)$/.test(x.k))return {none:1,p:x.p};if(x.t=='upd')return {...q,title:'TX Update',n:'Version',t:'val',v:'1.0.1'};
   if(x.t=='num')return {...q,t:x.k=='trim'?'val':'num',wedge:x.k!='trim',f:s.v==null?0:x.r?(s.v-x.r[0])/(x.r[1]-x.r[0])*1.3+.08:.69,v:fm(x,s.v)};if(x.t=='chk')return s.v==null?{...q,t:'val',v:'–'}:{...q,t:'chk',v:s.v};if(x.t=='syn')return {...q,t:'chk',v:s.v?true:'nosync'};
   if(x.t=='text'){const c=s.v[s.pos],L=/[B-Y]/.test(c);return {...q,t:'text',v:s.v,pos:s.pos,up:L&&String.fromCharCode(c.charCodeAt()-1),dn:L&&String.fromCharCode(c.charCodeAt()+1)}}
   if(x.t=='fman')return {...q,t:'freq',v:s.v,stage:s.stage};if(x.t=='lst'||x.t=='scan')return {...q,t:'list2',list:s.list,v:s.v,stage:s.stage,f:'470.200'};return {...q,t:'val',v:s.v??'–'}}
  if(s.k=='prog')return s.scan?{k:'msg',thin:1,lines:['Scan / Auto Setup'],y:[65],bar:s.n,p:PG(185)}:{k:'msg',thin:1,arrows:1,lines:['TX Update'],y:[112],by:143,bar:s.n,p:PG(197)};
  if(s.k=='walk')return {k:'walk',no:s.c+1,run:s.run,p:s.x.p};
  if(s.k=='ask')return s.of=='ld'?{k:'msg',lines:['LD Mode changed!','Restart required','','Press SET to apply or ESC to cancel'],p:PG(193)}:s.of=='upd'?{k:'msg',thin:1,arrows:1,lines:['TX Update... (TX SYNC 3s press)'],y:[112],by:143,bar:10,p:PG(197)}:{k:'msg',lines:['Auto Setup','CH1: 471.400 MHz','CH2: 472.000 MHz','Press SET to accept or ESC to abort'],p:PG(185)}}
 /* a firmware update first asks for the transmitter */
 const p0=press;press=function(){const s=top();if(s.k=='edit'&&s.x.t=='upd'){st.pop();st.push({k:'ask',of:'upd'});return}p0()};
 const pair=q=>[0,1].map(j=>{const i=q*2+j,c=ch[i];return {x:j,name:c.name,freq:c.freq,hp:hp==i,mute:amute[i],diff:j==1&&!c.sync}});
 D.state=()=>{const q=sel>>1,v=view();return {on,side:q,view:lk==1?{k:'home'}:v,sel,led:Object.fromEntries(led.map((l,i)=>[i+1,on?l:''])),ch:pair(q),other:N>2?pair(1-q):0,sys:{ld:sys.ld,enc:sys.enc,net:1,lock:sys.dlock}}};
 D.draw=(g,z,s)=>em2Lcd(g,z,s);
 D.info=()=>{if(!on)return {t:'Standby',x:'Press the ON/OFF button to switch the receiver on.',p:PG(146),none:' '};const s=top(),v=view(),o=v.none?{none:1}:{},p=v.p;if(D.sy)return {t:'Synchronizing channel '+(sel+1),x:'The LED of the channel flashes blue. Now briefly press SYNC on the transmitter.',p:[481,482],btn:[['Press SYNC on the transmitter','tx']]};
  if(lk)return lk==1?{t:'Locked',x:[...(msg?[msg]:[]),'Device Lock is on. Press the jog dial to begin unlocking.'],p}:{none:'The manual gives the word on the display, not a picture of the screen.',more:[lk==2?'Locked':'Unlock?'],t:lk==2?'Locked':'Unlock?',x:lk==2?'Now turn the jog dial until Unlock? appears.':'Press the jog dial to unlock.',p};
  const m=msg?[msg]:[];
  if(s.k=='home')return {...o,t:['Home screen','Home screen 2: network','Home screen 3: versions'][s.i],x:[...m,'Turn the jog dial for the other home screens. Press it for the menu. Press a number for a channel.'],p};
  if(s.k=='chan')return {...o,t:s.i==2?'Channel '+(s.c+1)+': Audio Mute':'Channel '+(s.c+1),x:[...m,s.i==2?'Turn to mute or unmute the audio of this channel, then press to confirm.':'Status and audio settings. Turn right for the transmitter, and further for Audio Mute. The headphones now follow this channel.'],p};
  if(s.k=='list'){const x=s.l[s.i];return {...o,t:x.up?'Up':x.n,x:[...m,x.c!=null?'Press the jog dial to open the settings of this channel.':x.up?'Back to the previous screen.':x.what,...(x.use?[x.use]:[]),...(x.warn?[x.warn]:[]),...[]],p:x.p||p}}
  if(s.k=='edit'){const x=s.x;return {...o,more:v.none&&x.o?x.o.map(q=>q+(q==s.v?' (picked)':'')):v.none&&x.t=='chk'?['On','Off'].map((q,i)=>q+(s.v==!i?' (picked)':'')):v.none?[s.v]:null,t:x.n,x:[...m,x.t=='text'?x.how||'Turn to pick a character, press for the next one. The last press saves.':x.t=='upd'?'The available firmware for the transmitter. Press the jog dial to start.':x.t=='scan'?'Pick the frequency from which the scan starts, then press.':'Turn to change the value and press to save. ESC leaves it as it was.',...(x.opts?['Options: '+x.opts+'.']:[])],p}}
  if(s.k=='walk')return {t:'Walktest, channel '+(s.c+1),x:[...m,s.run?'Walk through the area with the transmitter. Press the jog dial to finish. The values are those on the picture in the manual.':'Press the jog dial to start, then walk through the whole area with the transmitter.'],p};
  if(s.k=='prog')return {t:s.scan?'Scanning':'Updating the transmitter',x:[...m,s.scan?'The receiver looks for free frequencies above the start frequency.':'Do not switch off the transmitter now.'],p};
  return s.of=='ld'?{t:'Restart needed',x:'Press the jog dial to restart in the new mode, or ESC to keep the old one.',p}:s.of=='upd'?{t:'Waiting for the transmitter',x:'Hold SYNC on the transmitter for 3 seconds. You have about 20 seconds.',p,btn:[['Hold SYNC on the transmitter','upd']]}:{t:'Free frequencies found',x:'Press the jog dial to use these frequencies, or ESC to keep the old ones. The frequencies are those on the picture in the manual.',p}};
 D.reset=reset;return D}
