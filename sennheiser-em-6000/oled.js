/* The two displays and the menu of the Sennheiser EM 6000 and EM 6000 DANTE, after the pictures in the
   Digital 6000 manual v5.4 (firmware 3.0). Used by menu.html and by the 3D model. */
const D6W=1144,D6H=332;
const D6MAN={url:'https://assets.sennheiser.com/download/assets/digital-6000_instruction_manual_07_2026_en.pdf/0aa37f1af2f111f0b1be2e4518a8e27d',name:'Digital 6000 instruction manual v5.4',date:'July 2026',size:'16 MB',note:'Page numbers are PDF pages.'};
/* id: name, manual pages, explanation, options */
const D6X={
 freq:['Frequency','78, 79','The frequency of this channel, from a bank or typed by hand.','Banks B1 to B6 (fixed), U1 to U6 (your own), or manual'],
 name:['Name','80','The name of the radio link between transmitter and receiver.'],
 sync:['Sync Settings','81-86','Which settings the receiver sends to the transmitter when you synchronize.','Gain, Low Cut, Auto Lock, Display, Cable, Power LED Mode, MIC Line Mode, Frequency Only'],
 enc:['Encryption','87, 88','AES 256 encryption of the radio link. Synchronize the transmitter afterwards.','On, Off'],
 cmd:['Command Mode','89, 90','What each audio output does when the Command button of the transmitter is pressed.','On, Talk, Mute'],
 'scan.new':['New Scan','91-97','Scans the whole surroundings for free frequencies.','Country All, USA, Japan, China, Korea, or a range by hand'],
 'scan.old':['Use Old Scan','92-97','Uses the result of the last scan, when only a few devices are added.'],
 walk:['Walktest','98, 99','Records the highest and lowest reception while you walk around with the transmitter.','Start, Stop'],
 af:['AF Output','100','The level of the audio outputs of this channel.','-10 to +18 dB'],
 tone:['Test Tone','101, 102','A tone on the outputs, to check them or to line up a mixer. The audio of the transmitter is muted meanwhile.','Off, -60 to 0 dB'],
 bank:['Bank Edit','103, 104','Fills your own frequency banks.','Bank U1 to U6, channel 00 to 99'],
 'sys.tm':['Transmission Mode','106-108','Long Range, or Link Density for more channels in the same spectrum. The receiver restarts. Synchronize the transmitters afterwards.','LR, LD'],
 'sys.wc':['Wordclock','109','The clock for the digital audio.','Internal 48 kHz, Internal 96 kHz, External BNC, External Dante (EM 6000 DANTE only)'],
 'sys.net':['Network','110, 111','The addresses of the Ethernet connection.','Auto, mDNS, Manual'],
 'sys.id':['Device ID','112','The name of this receiver in the network.'],
 'sys.dante.id':['Device ID','113','Shows the name of the receiver in the Dante network. It cannot be changed here.'],
 'sys.dante.mode':['Mode','114','What the two Dante sockets do. Wrong cabling for the chosen mode can stop the Dante system.','Through (daisy chain), Redundant (two separate networks)'],
 'sys.dante.prim':['PrimNet','114, 115','The addresses of the primary Dante socket.','Auto, Manual'],
 'sys.dante.sec':['SecNet','115','The addresses of the secondary Dante socket.','Auto, Manual'],
 'sys.dante.info':['Info','115','The MAC address, the network state and the firmware of the Dante interface, and the device type.'],
 'sys.boost':['Booster Feed','116, 117','Puts 12 V on the antenna sockets for active antennas or amplifiers. It stays on when the receiver is off but plugged in.','On, Off'],
 'sys.br':['Brightness','118','The brightness of both displays.'],
 'sys.as':['Auto Setup','119','Lets this receiver take part in the automatic frequency setup.','On, Off'],
 'sys.info':['Info','120','The MAC address and the firmware version.'],
 'sys.hw':['Hardware','121','Information about the hardware.'],
 'sys.help':['Help','122','A link to the English manual.'],
 'sys.tx':['TX Update','123','Updates the firmware of a transmitter over the infrared link.'],
 'sys.reset.r':['Reset','124','Resets everything except the network settings and your own banks U1 to U6.'],
 'sys.reset.f':['Factory Reset','124','Resets everything to the factory settings.']};
const D6L=d=>({main:['freq','name','sync','enc','cmd','scan','walk','af','tone','bank','sys','back'],scan:['scan.new','scan.old'],sys:['sys.tm','sys.wc','sys.net','sys.id',...(d?['sys.dante']:[]),'sys.boost','sys.br','sys.as','sys.info','sys.hw','sys.help','sys.tx','sys.reset'],'sys.dante':['sys.dante.id','sys.dante.mode','sys.dante.prim','sys.dante.sec','sys.dante.info'],'sys.reset':['sys.reset.r','sys.reset.f']});
const D6N={scan:'Scan & Auto-Setup',sys:'System','sys.dante':'Dante Settings','sys.reset':'Reset',back:'-- Back --'};
const D6S=[['Gain',['no sync',...Array.from({length:23},(_,i)=>i*3-6+' dB')],'12 dB'],['Low Cut',['no sync','30 Hz','60 Hz','90 Hz','120 Hz'],'60 Hz'],['Auto Lock',['no sync','On','Off'],'On'],['Display',['no sync','Name','Frequency','Preset'],'Frequency'],['Cable',['no sync','Line','Type 1','Type 2','Type 3'],'Type 1'],['Power LED Mode',['no sync','On','Lock Off'],'On'],['MIC Line Mode',['no sync','Auto','MIC','LINE'],'LINE']];
function EM6(dante){
 const L=D6L(dante),CH=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',clone=x=>JSON.parse(JSON.stringify(x)),wrap=(L,v,d)=>L[(L.indexOf(v)+d+L.length)%L.length],lim=(v,a,b)=>Math.max(a,Math.min(b,v)),p3=n=>String(n).padStart(3,'0'),p2=n=>String(n).padStart(2,'0');
 const ch0=()=>({bank:'B1',ch:0,fr:'470.200',name:'LINK SKM',sync:['0 dB','30 Hz','Off','Name','Line','Lock Off','Auto',true],enc:'On',cmd:dante?['On','On','Talk','Mute']:['On','On'],af:0,tone:null,mute:false,n:{v:'home',h:0}});
 let S={on:1,ch:0,hp:[0,0],sys:{tm:'LR',wc:'Internal 48 kHz',net:{m:'Auto',a:[192,168,2,2,255,255,255,0,192,168,2,1]},id:'Digital6000',boost:'Off',br:20,as:'On',dante:{mode:null,prim:{m:'Auto',a:[169,254,45,13,255,255,255,0,0,0,0,0]},sec:null},star:{}},u:{},c:[ch0(),ch0()]};
 const c=()=>S.c[S.ch],n=()=>c().n,Y=S.sys;
 const par=id=>{for(const k in L){const i=L[k].indexOf(id);if(i>=0)return {v:'list',id:k,i}}};
 const open=id=>{const C=c(),y=S.sys;if(L[id]){C.n={v:'list',id,i:0};return}if(id=='back'){C.n={v:'home',h:0};return}
  const d={freq:()=>({b:C.bank,c:C.ch,m:+C.fr.slice(0,3),k:+C.fr.slice(4)}),name:()=>({s:C.name}),sync:()=>({o:0,v:clone(C.sync)}),enc:()=>({v:C.enc}),cmd:()=>({v:clone(C.cmd)}),'scan.new':()=>({co:'All',r:[470,100,713,900],st:0}),'scan.old':()=>({st:2,b:'B1'}),walk:()=>({st:0}),af:()=>({v:C.af}),tone:()=>({v:C.tone}),bank:()=>({b:'U1',c:0,...ub('U1',0)}),
   'sys.tm':()=>({v:y.tm}),'sys.wc':()=>({v:y.wc}),'sys.net':()=>clone(y.net),'sys.id':()=>({s:y.id}),'sys.dante.prim':()=>clone(y.dante.prim),'sys.boost':()=>({v:y.boost}),'sys.br':()=>({v:y.br}),'sys.as':()=>({v:y.as})}[id];
  C.n={v:'it',id,f:id=='sync'?0:0,d:d?d():{}}};
 const ub=(b,c)=>{const f=S.u[b+p2(c)]||'470.200';return {m:+f.slice(0,3),k:+f.slice(4)}};
 const known=(b,c)=>b[0]=='U'?S.u[b+p2(c)]:b=='B1'&&c==0?'470.200':null;
 const BK=['B1','B2','B3','B4','B5','B6','U1','U2','U3','U4','U5','U6'];
 const mhz=(d,f,x)=>{if(f)d.k=(d.k+x*25+1000)%1000;else d.m=lim(d.m+x,470,713);if(d.m==470&&d.k<200)d.k=200;if(d.m==713&&d.k>800)d.k=800};
 const spin=(s,i,x)=>{s=s.padEnd(i+1);const q=s[i].toUpperCase();return (s.slice(0,i)+wrap([...CH],q,x)+s.slice(i+1))};
 const NM=['Auto','mDNS','Manual'];
 const turn=x=>{const N=n(),d=N.d,f=N.f;
  if(N.v=='home'){N.h=(N.h+x+5)%5;N.m=c().mute;return}
  if(N.v=='list'){N.i=lim(N.i+x,0,(N.id=='main'&&S.ch?L.main.filter(q=>q!='sys'):L[N.id]).length-1);return}
  if(N.v!='it')return;
  switch(N.id){
   case'freq':if(f==0){d.b=wrap(BK,d.b,x);d.c=0;d.man=0}else if(f==1){d.c=(d.c+x+(d.b[0]=='U'?100:65))%(d.b[0]=='U'?100:65);d.man=0}else{mhz(d,f-2,x);d.man=1}break;
   case'name':case'sys.id':d.s=spin(d.s,f,x);break;
   case'sync':if(f==0)d.o=(d.o+x+8)%8;else if(d.o==7)d.v[7]=!d.v[7];else{const O=D6S[d.o][1];d.v[d.o]=O[lim(O.indexOf(d.v[d.o])+x,0,O.length-1)]}break;
   case'enc':case'sys.boost':case'sys.as':d.v=d.v=='On'?'Off':'On';break;
   case'cmd':d.v[f]=wrap(['On','Talk','Mute'],d.v[f],x);break;
   case'scan.new':case'scan.old':if(d.st==0){if(f==0)d.co=wrap(['All','USA','Japan','China','Korea'],d.co,x);else if(f<5){const i=f-1;d.r[i]=i%2?(d.r[i]+x*100+1000)%1000:lim(d.r[i]+x,470,713)}}else if(d.st==2){if(f==0)d.b=wrap(BK,d.b,x);else N.f=x>0?2:1}else if(d.st==3){if(f==0)d.c=0;else d.sk=!d.sk}else if(d.st==4)d.inc=!d.inc;break;
   case'af':d.v=lim(d.v+x,-10,18);break;
   case'tone':d.v=x>0?(d.v==null?-60:Math.min(0,d.v+1)):(d.v==null||d.v==-60?null:d.v-1);break;
   case'bank':if(f==0)d.b=wrap(BK.slice(6),d.b,x);else if(f==1)d.c=(d.c+x+100)%100;else{mhz(d,f-2,x);break}Object.assign(d,ub(d.b,d.c));break;
   case'sys.tm':d.v=d.v=='LR'?'LD':'LR';break;
   case'sys.wc':d.v=wrap(['Internal 48 kHz','Internal 96 kHz','External BNC',...(dante?['External Dante']:[])],d.v,x);break;
   case'sys.net':case'sys.dante.prim':if(f==0)d.m=wrap(N.id=='sys.net'?NM:['Auto','Manual'],d.m,x);else d.a[f-1]=(d.a[f-1]+x+256)%256;break;
   case'sys.br':d.v=lim(d.v+x*10,0,100)}};
 const press=()=>{const N=n(),d=N.d;
  if(N.v=='home'){if(N.h==4){N.m=!N.m;return}c().n={v:'list',id:'main',i:0};return}
  if(N.v=='list'){const M=N.id=='main'&&S.ch?L.main.filter(q=>q!='sys'):L[N.id];return open(M[N.i])}
  if(N.v!='it')return;const cyc=k=>N.f=(N.f+1)%k;
  switch(N.id){case'freq':case'bank':cyc(4);break;case'name':case'sys.id':N.f=N.f>=d.s.length-1?0:N.f+1;break;case'sync':cyc(2);break;case'cmd':cyc(d.v.length);break;
   case'scan.new':case'scan.old':if(d.st==0){if(N.f==5){d.st=1;return}cyc(6)}else if(d.st==1){d.st=2;d.b='B1';N.f=0}else if(d.st==2){if(N.f==0)N.f=1;else if(N.f==1){d.st=4;d.inc=true}else{d.st=3;N.f=0;d.c=0}}else if(d.st==3)cyc(2);else if(d.st==4){if(S.sys.as=='Off'){d.st=5;return}for(const q of S.c)q.n={v:'as'}}break;
   case'walk':d.st=d.st==1?2:1;break;
   case'sys.net':case'sys.dante.prim':d.m=='Auto'||cyc(13);break;
   case'sys.reset.r':case'sys.reset.f':N.f=1}};
 const save=()=>{const N=n(),d=N.d,C=c(),y=S.sys;
  if(N.v=='home'&&N.h==4){C.mute=!!N.m;N.h=0;return}
  if(N.v=='list'&&N.id=='sys.dante'){y.star={};C.n=par('sys.dante');return}
  if(N.v=='tm'){y.tm=N.to;for(const q of S.c)q.n={v:'home',h:0};S.sy='restart';return}
  if(N.v!='it')return;let ok=1;
  switch(N.id){case'freq':{const f=d.man?d.m+'.'+p3(d.k):known(d.b,d.c);C.bank=d.b;C.ch=d.c;C.man=!!d.man;C.fr=f;break}
   case'name':C.name=d.s;break;case'sync':C.sync=d.v;break;case'enc':C.enc=d.v;break;case'cmd':C.cmd=d.v;break;case'af':C.af=d.v;break;case'bank':S.u[d.b+p2(d.c)]=d.m+'.'+p3(d.k);break;
   case'scan.new':case'scan.old':if(d.st==3){d.st=2;N.f=1}return;
   case'sys.tm':if(d.v!=y.tm){C.n={v:'tm',to:d.v};return}break;case'sys.wc':y.wc=d.v;break;case'sys.net':y.net=d;break;case'sys.id':y.id=d.s;break;case'sys.dante.prim':y.dante.prim=d;y.star.prim=1;break;case'sys.dante.mode':case'sys.dante.sec':y.star[N.id.slice(10)]=1;break;case'sys.boost':y.boost=d.v;break;case'sys.br':y.br=d.v;break;case'sys.as':y.as=d.v;break;
   case'sys.reset.r':case'sys.reset.f':{if(!N.f)return;const net=clone(y.net),u=S.u,all=N.id.endsWith('f');S.c=[ch0(),ch0()];Object.assign(y,{tm:'LR',boost:'Off',wc:'Internal 48 kHz',as:'On',br:20,id:'Digital6000'});if(all){S.u={};y.net={m:'Auto',a:[192,168,2,2,255,255,255,0,192,168,2,1]}}else{y.net=net;S.u=u}return}
   default:ok=0}
  if(ok)C.n=par(N.id)};
 const esc=()=>{const N=n(),C=c();if(N.v=='home'){if(C.mute)C.mute=false;else N.h=0}else if(N.v=='list'){if(N.id=='main')C.n={v:'home',h:0};else{if(N.id=='sys.dante')S.sys.star={};C.n=par(N.id)}}else if(N.v=='it'){if(N.id.startsWith('scan')&&N.d.st>2){N.d.st=2;N.f=1}else C.n=par(N.id)}else if(N.v=='as')for(const q of S.c)q.n={v:'home',h:0};else if(N.v=='tm')C.n=par('sys.tm');else C.n={v:'home',h:0}};
 const act=a=>{const m=/^([12]):(.*)/.exec(a);if(m){S.ch=m[1]-1;a=m[2]}S.sy=null;if(a=='ch1'||a=='ch2'){S.ch=a[2]-1;return}
  if(a=='hold'){S.on=0;return}if(a=='power'){if(!S.on){S.on=1;for(const q of S.c)q.n={v:'home',h:0};S.sy='start'}else S.sy='pw';return}if(!S.on)return;
  if(a=='next')turn(1);else if(a=='prev')turn(-1);else if(a=='press')press();else if(a=='save')save();else if(a=='esc')esc();else if(a=='phones')S.hp[S.ch]^=1,S.sy='hp';else if(a=='vol')S.sy='vol';
  else if(a=='sync'){const N=n();if(N.v=='it'&&N.id=='sys.tx')S.sy='upd';else if(N.v=='ir'){c().n={v:'ok'}}else c().n={v:'ir'}}else if(a=='mute'){c().n={v:'home',h:4,m:true}}};
 const go=p=>{p=String(p);S.on=1;S.sy=null;const m=/^([12]):(.*)/.exec(p);if(m){S.ch=m[1]-1;p=m[2]}if(/^h\d/.test(p)){c().n={v:'home',h:+p[1],m:c().mute};return}if(p=='sync1'){c().n={v:'ir'};return}if(p=='mute'){act('mute');return}if(p.startsWith('sys')&&S.ch)S.ch=0;const q=/^sync\.(\d)$/.exec(p);if(q){open('sync');n().d.o=+q[1];return}if(p=='main'||L[p]){c().n={v:'list',id:p,i:0};return}if(D6X[p])open(p)};
 const info=()=>{const C=c(),N=n(),W='Channel '+(S.ch+1)+': ',pg=s=>String(s).replace(/-/g,' to ');
  if(!S.on)return {t:'The receiver is off',x:['While it is plugged in, the ON/OFF button stays dimly lit.','Press ON/OFF briefly to switch it on.'],p:59,none:'Off',btn:[['ON/OFF','power']]};
  if(S.sy=='start')return {t:'Starting',x:'The displays first show the maker\'s logo, and then the home screen of each channel.',p:59};
  if(S.sy=='restart')return {t:'Transmission mode '+S.sys.tm,x:['The receiver restarts, and both channels use the new mode.','Now synchronize every transmitter, otherwise there is no connection.'],p:[107,108]};
  if(S.sy=='pw')return {t:'Hold it to switch off',x:'Hold the ON/OFF button until the receiver switches off.',p:59};
  if(S.sy=='hp')return {t:'Headphones: '+(S.hp[0]&&S.hp[1]?'channel 1 and 2':S.hp[0]?'channel 1':S.hp[1]?'channel 2':'no channel chosen'),x:'Press the headphone button of a channel to hear it. Press both to hear both channels.',p:56};
  if(S.sy=='upd')return {t:'Updating the transmitter',x:'Hold the transmitter in front of the infrared window, and do not interrupt it. If it stops halfway, start again.',p:123};
  if(N.v=='home'){if(N.h==4)return {t:W+'Audio Mute',x:'Press the dial to tick the box, then SAVE. Until you save, nothing changes.',p:74};
   const m=C.mute?['The outputs of this channel are muted. The message flashes on the real display. ESC brings the sound back.']:[];
   return [{t:W+'home screen 1',x:[...m,'Name, frequency, Link Density (LD), command mode (COM), encryption (AES), and the battery of the transmitter.','Turn the dial for the other home screens. Press it for the menu.'],p:[63,64,65]},{t:W+'home screen 2',x:[...m,'The settings of the receiver.'],p:66},{t:W+'home screen 3',x:[...m,'The settings of the transmitter. "Capsule" is the microphone module on a handheld.'],p:[67,68]},{t:W+'home screen 4',x:[...m,'The network settings of the receiver.'],p:69}][N.h]}
  if(N.v=='ir')return {t:W+'synchronize',x:['Hold the infrared window of the transmitter 3 to 30 cm in front of the infrared window of the receiver.','The manual has no picture of the display during this step.'],p:233,none:'Hold the transmitter in front of the infrared window',btn:[['The transmitter is in front of it','sync'],['Cancel','esc']]};
  if(N.v=='ok')return {t:'Sync ok',x:'The transmitter has the settings of this channel.',p:71,none:'The status message "Sync ok" appears',btn:[['Back to the home screen','esc']]};
  if(N.v=='as')return {t:'Automatic setup is done',x:['Now synchronize every channel with its transmitter.','ESC cancels it for both channels of this receiver. On the channel where you started it, ESC cancels it for all receivers.'],p:97,btn:[['SYNC','sync']]};
  if(N.v=='tm')return {t:'Change to '+N.to+' for both channels?',x:['A message says that the change counts for both channels. The manual does not show its words.','Press SAVE again. The receiver then restarts.'],p:107,none:'A message about the change'};
  if(N.v=='list'){const M=N.id=='main'&&S.ch?L.main.filter(q=>q!='sys'):L[N.id],q=M[N.i],D=D6X[q],nm=D?.[0]||D6N[q];return {t:W+nm,x:[D?D[2]:{scan:'Finds free frequencies and hands them out to all receivers in the network.',sys:'Settings for the whole receiver. They are only in the menu of channel 1.','sys.dante':'The Dante network. Save this list with SAVE at the end, because ESC throws all changes away.','sys.reset':'Two ways to reset the receiver.',back:'Goes back to the home screen.'}[q],'Turn the dial to choose, press it to open.',...(N.id=='sys.dante'?['On the real receiver a star marks what you have saved in here.']:[])],p:pg(D?.[1]||{scan:'91',sys:'105, 106','sys.dante':'113','sys.reset':'124',back:'61'}[q])}}
  const D=D6X[N.id],d=N.d,o={t:W+D[0],p:pg(D[1]),x:[D[2]]};
  switch(N.id){
   case'freq':o.x=[N.f<2?'Turn the dial to choose the '+(N.f?'channel':'bank')+', press it for the next field.':'Turn the dial to set the frequency by hand.','Press SAVE to keep it, then synchronize the transmitter.'];if(!d.man&&!known(d.b,d.c))o.x.push(d.b[0]=='U'?'This place in your own bank is still empty. Fill it in Bank Edit.':'The frequency of this channel is in a separate frequency table, not in the manual.');break;
   case'name':case'sys.id':o.x.push('Turn the dial for the character, press it for the next position, and press SAVE.');break;
   case'sync':o.x=[N.f?'Turn the dial to choose, then press SAVE.':'Turn the dial to choose a setting, and press it to change its value.',d.o==7?'When this is on, only the frequency goes to the transmitter.':'"Set" is what will be sent. "Tx" is what the transmitter has now. "no sync" leaves the transmitter as it is.'];break;
   case'cmd':o.x=['Press the dial for the next output, turn it to change.'];o.more=['On: the Command button does nothing, the output is always heard.','Talk: heard only while the button is pressed.','Mute: silent while the button is pressed.'];break;
   case'scan.new':case'scan.old':Object.assign(o,[{x:['Switch off all transmitters first, or their frequencies count as occupied.','Press the dial until Start is highlighted, and press it once more.']},{x:'Scanning. The display counts up in %.',btn:[['Show the result','press']]},{x:['Free frequencies per bank. The numbers are those on the picture in the manual.','Press the dial for Party, turn it to the right for Edit.']},{x:['Choose a channel, press the dial, and turn it to tick Skip. The automatic setup then leaves it out.','SAVE keeps it, ESC cancels.']},{x:['Choose if the sync settings go to the transmitters too.','Press the dial to start the automatic setup.']},{x:'Auto Setup is off for this receiver, so it cannot take part. Switch it on under System, Auto Setup.',btn:[['Open Auto Setup','as!']]}][d.st]);break;
   case'walk':o.x=d.st==1?['Walk through the whole area with the transmitter. The highest and lowest values are kept.','Press the dial to stop. The values are those on the picture in the manual.']:['Press the dial on Start, and walk through the whole area with the transmitter.'];o.more=['RF A and RF B: reception of the two antennas','LQI: link quality. It should be well above 50 %','AF: level of the transmitter'];break;
   case'sys.net':case'sys.dante.prim':o.x.push(d.m=='Auto'?'Auto fills in the addresses by itself.':'Press the dial for the next number, turn it to change, and press SAVE.');break;
   case'sys.dante.sec':o.x.push('This works the same as PrimNet. The manual has no picture of it.');o.none=1;break;
   case'sys.dante.mode':o.x.push('Turn the dial to choose, and press SAVE.');o.more=['Through: the signal goes on to the next receiver. The order of the sockets does not matter.','Redundant: both sockets carry the same audio, for two separate networks.'];o.none=1;break;
   case'sys.dante.info':o.more=['Dante 1: one RJ-45 socket, the old version','Dante 2: two RJ-45 sockets'];case'sys.help':o.none=1;break;
   case'sys.tx':o.x.push('New is the version that is ready. Ch1 and Ch2 are the versions in the transmitters. Press SYNC and hold the transmitter in front of the infrared window.');break;
   case'sys.reset.r':case'sys.reset.f':o.none=1;o.x.push(N.f?'Chosen. Press SAVE to carry it out.':'Press the dial to choose it, then SAVE.');break;
   case'sys.info':case'sys.hw':o.x.push('The values are those on the picture in the manual.');break;
   case'enc':case'sys.tm':case'sys.wc':case'sys.boost':case'sys.br':case'sys.as':case'af':case'tone':case'bank':o.x.push(N.id=='tone'?'Turn the dial to set the level.':N.id=='bank'?'Press the dial for the next field. SAVE keeps the frequency.':'Turn the dial to choose, then press SAVE.')}
  return o};
 return {act:a=>{if(a=='as!'){go('sys.as')}else act(a)},go,info,state:()=>({...clone(S),dante:!!dante,led:{}}),draw:(g,s,st)=>em6Draw(g,s,st,st.ch)}}
/* draws the display of one channel; s is the number of canvas pixels per display dot */
function em6Draw(g,s,S,ci){
 g.save();g.scale(s,s);g.fillStyle='#0b0b0b';g.fillRect(0,0,D6W,D6H);if(!S?.on){g.restore();return}
 const W='#f1f3f2',B='#0b0b0b',C=S.c[ci],N=C.n,y=S.sys,d=N.d||{},X=x=>420+(x-53)*1.88,Yy=v=>(v-38)*1.896;
 const T=(t,x,v,z,al='left',o={})=>{g.font=(o.w||400)+' '+z+'px Arimo,Arial,sans-serif';g.textAlign='left';g.textBaseline='alphabetic';let w=g.measureText(t).width,k=o.fit?o.fit/w:o.max&&w>o.max?o.max/w:1;w*=k;const x0=al=='right'?x-w:al=='center'?x-w/2:x;if(o.hi){g.fillStyle=W;g.fillRect(x0-3,v-z*.83,w+6,z*1.04)}g.fillStyle=o.hi?B:W;g.save();g.translate(x0,v);g.scale(k,1);g.fillText(t,0,0);g.restore();return x0+w};
 const R=(x,v,w,h,c=W)=>{g.fillStyle=c;g.fillRect(x,v,w,h)},dash=(x0,x1,v)=>{for(let x=x0;x<x1;x+=6)R(x,v,3.4,1.6,'#9a9c9b')};
 /* meters, always in view */
 {T('RF',68,44,31,'center',{w:700,max:36});T('LQI',254,44,31,'center',{w:700,max:44});T('AF',380,44,31,'center',{w:700,max:36});
  for(const x of [20,70])R(x,56,44,19);for(let v=84;v<306;v+=9.5){R(20,v,44,3);R(70,v,44,3);R(246,v,44,3);if(v>158)R(366,v,44,3)}
  [60,70,80,90,100].forEach((t,i)=>{const v=84+i*47.5;R(114,v,14,3);T(''+t,132,v+13,33,'left',{w:700,max:t==100?42:28})});[100,75,50,25].forEach((t,i)=>{const v=84+i*57.5;R(236,v,12,3);T(''+t,232,v+13,33,'right',{w:700,max:t==100?42:28})});[0,-10,-20,-30,-40].forEach((t,i)=>{const v=84+i*47.5;R(356,v,8,3);T(''+t,354,v+13,33,'right',{w:700,max:t?38:15})});
  for(let v=20;v<316;v+=5)R(422,v,1.6,2.4,'#b9bbba')}
 const head=(t,start,hi)=>{T(t,X(429),Yy(63),51,'right');if(start)T(start,X(63),Yy(63),51,'left',{hi});R(X(63),Yy(69),X(439)-X(63),1.8,'#a9abaa')},foot=()=>dash(X(63),X(438),Yy(169)),Q=(t,x,v,z,al,o)=>T(t,X(x),Yy(v),z*1.88,al,o),box=(x,v,on,hi=1,q=27)=>{x=X(x);v=Yy(v);q*=1.88;if(hi)R(x,v,q,q);else{g.strokeStyle=W;g.lineWidth=2;g.strokeRect(x+1,v+1,q-2,q-2)}if(hi){g.strokeStyle='#777';g.lineWidth=2;g.strokeRect(x+2,v+2,q-4,q-4)}if(on){g.strokeStyle=hi?B:W;g.lineWidth=q*.12;g.beginPath();g.moveTo(x+q*.2,v+q*.5);g.lineTo(x+q*.42,v+q*.76);g.lineTo(x+q*.82,v+q*.2);g.stroke()}},frame=()=>{g.strokeStyle=W;g.lineWidth=6;g.strokeRect(X(76),Yy(52),X(417)-X(76),Yy(198)-Yy(52))};
 const on=N.v;
 if(on=='home'&&C.mute&&N.h!=4){frame();Q('Audio Mute!',105,131,47,'left',{fit:X(357)-X(105)});Q('Press Esc To Unmute',105,177,29);g.restore();return}
 if(on=='home'){
  if(N.h==0){T(C.name,460,97,71,'left',{w:700,...(C.name=='LINK SKM'?{fit:342}:{max:530})});if(C.fr){T(C.fr,460,180,71,'left',{w:700,fit:254});T('MHZ',736,180,41,'left',{w:700,fit:80})}
   if(y.tm=='LD'){R(870,114,104,70);T('LD',922,174,72,'center',{w:700,fit:92,});g.save();R(870,114,104,70);g.font='700 72px Arimo,Arial';g.fillStyle=B;g.textAlign='center';g.fillText('LD',922,174,92);g.restore()}
   if(C.cmd.some(v=>v!='On')){g.strokeStyle=W;g.lineWidth=2.4;g.strokeRect(1021,42,86,40);T('COM',1064,76,38,'center',{w:700,fit:78})}
   if(C.enc=='On'){T('AES',1067,156,38,'center',{w:700,fit:70});g.strokeStyle=W;g.lineWidth=2.6;g.beginPath();g.arc(1044,174,11,0,7);g.moveTo(1055,174);g.lineTo(1098,174);g.moveTo(1084,174);g.lineTo(1084,184);g.moveTo(1096,174);g.lineTo(1096,186);g.stroke()}
   g.strokeStyle=W;g.lineWidth=2.6;g.beginPath();g.moveTo(868,228);g.lineTo(986,228);g.lineTo(986,246);g.lineTo(995,246);g.lineTo(995,272);g.lineTo(986,272);g.lineTo(986,289);g.lineTo(868,289);g.closePath();g.stroke();for(const x of [875,910,946])R(x,236,32,45);T('4:34',1110,274,48,'right',{w:700,fit:98})}
  else if(N.h==4){head('Audio Mute');Q('Mute On',116,131,39);box(287,106,N.m);foot();Q('To Apply: Press Save',63,198,24)}
  else{const r=[[],[['B/Ch',C.man?'':C.bank+' / '+String(C.ch).padStart(2,'0')],['AF Out',(C.af>0?'+':'')+C.af+' dB'],['Wordclock',y.wc.includes('96')?'96000 Hz':y.wc.includes('48')?'48000 Hz':''],['Booster',y.boost]],[['Capsule','MME 865'],['Gain','0 dB'],['Low Cut','60 Hz'],['Model','SKM A5-A8 US']],[['IP Mode',y.net.m],['IP Addr',y.net.m=='Auto'?'169.254.180.79':y.net.a.slice(0,4).join('.')],['Netmask',y.net.m=='Auto'?'255.255.0.0':y.net.a.slice(4,8).join('.')],['Gateway',y.net.m=='Auto'?'0.0.0.0':y.net.a.slice(8).join('.')]]][N.h],q=[0,[432,740,772],[432,670,702],[450,712,745]][N.h];r.forEach(([a,b],i)=>{const v=78+i*72.5;T(a,q[0],v,66,'left',{max:q[1]-q[0]-8});T('-',q[1],v,66);T(b,q[2],v,66,'left',{max:1132-q[2]})})}
  g.restore();return}
 if(on=='list'){const L=D6L(S.dante),M=N.id=='main'&&ci?L.main.filter(q=>q!='sys'):L[N.id],nm=q=>D6X[q]?.[0]||D6N[q],val=q=>({freq:C.fr?C.fr+' MHz':'',name:C.name,enc:C.enc,af:(C.af<0?'':'+')+C.af+'dB',scan:'...',sys:'...'})[q]||'';
  if(N.id=='scan')head('Scan & Auto-Setup');
  for(const j of [-1,0,1]){const q=M[N.i+j];if(!q||N.id=='scan'&&j<0)continue;const v=[116,157,197][j+1];let t=nm(q);if(S.sys.star?.[q.slice(10)]&&N.id=='sys.dante')t+=' *';const e=Q(t,72,v,37),k=val(q);if(k)T(k,X(q=='name'?424:k=='...'?425:429),Yy(v),69.6,'right',{max:X(429)-e-14})}
  g.strokeStyle=W;g.lineWidth=2;g.strokeRect(X(64),Yy(122),X(434)-X(64),Yy(165)-Yy(122));g.restore();return}
 if(on=='as'){frame();Q('Auto-Setup',244,89,30,'center');Q('Sync Tx For',244,133,30,'center');Q('New Frequency',244,178,30,'center');g.restore();return}
 if(on!='it'){g.restore();return}
 const f=N.f,mid=t=>Q(t,240,145,33,'center'),p3=n=>String(n).padStart(3,'0'),p2=n=>String(n).padStart(2,'0'),FR=(x,v,z,o,h1,h2,u,uz)=>{const m=d.m+'',k=p3(d.k);let e=T(m,X(x),Yy(v),z*1.88,'left',{...o,hi:h1});e=T('.',e,Yy(v),z*1.88,'left',o);e=T(k,e,Yy(v),z*1.88,'left',{...o,hi:h2});T(u,e+uz*.55,Yy(v),uz*1.88)};
 const ramp=(v,n)=>{for(let i=0;i<27;i++){const h=i<n?3+i*2.1:1.6;R(X(108+i*4.85),Yy(165)-h*1.9,2,h*1.9)}},nam=(t)=>{let x=X(106);const s=d.s;for(let i=0;i<s.length;i++){const u=i==f;const e=Q(s[i],0,-300,33),w=e-X(0);T(s[i],x+(u?2:0),Yy(145),62);if(u){R(x,Yy(150),w+14,2.4);x+=8}x+=w}head(t)};
 const net=t=>{head(t);const rows=d.m=='Auto'?1:4;['IP Mode','IP Address','Netmask','Gateway'].slice(0,rows).forEach((q,i)=>{const v=98+i*28.7;Q(q,63,v,25);if(!i)Q(d.m,203,v,25,'left',{hi:f==0});else{let x=X(203);d.a.slice(i*4-4,i*4).forEach((k,j)=>{x=T(k+'',x,Yy(v),47,'left',{hi:f==i*4-4+j+1});if(j<3)x=T('.',x,Yy(v),47)})}})};
 switch(N.id){
  case'freq':head('Frequency');if(f<2){let e=Q('Bank: ',106,118,32);T(d.b,e,Yy(118),60,'left',{hi:f==0});e=Q('Channel: ',259,118,32);T(p2(d.c),e,Yy(118),60,'left',{hi:f==1});const k=d.man?d.m+'.'+p3(d.k):d.b[0]=='U'?S.u[d.b+p2(d.c)]:d.b=='B1'&&d.c==0?'470.200':null;if(k){e=Q(k,106,162,41,'left',{w:700,max:261});Q('MHz',256,162,25)}}else{Q('Manual',115,117,32);FR(106,162,41,{w:700},f==2,f==3,'MHz',25)}break;
  case'name':nam('Name');break;case'sys.id':nam('Device-ID/Name');break;
  case'sync':{head('Sync Settings');const o=d.o,O=D6S[o];Q(O?O[0]:'Frequency Only',245,101,32,'center',{hi:f==0});if(O){Q('Set:',161,146,25,'center');Q('Tx:',338,146,25,'center');Q(d.v[o],161,178,25,'center',{hi:f==1});Q(O[2],338,178,25,'center')}else{Q('Enabled',136,146,24);box(224,129,d.v[7],1,18)}break}
  case'enc':head('Encryption');mid(d.v);break;case'sys.boost':head('Booster Feed');mid(d.v);break;case'sys.as':head('Auto Setup');mid(d.v);break;case'sys.tm':head('Transmission Mode');mid(d.v);break;case'sys.wc':head('Wordclock');mid(d.v);break;
  case'cmd':head('Command Mode');['Analog','AES 3','Dante a','Dante b'].slice(0,d.v.length).forEach((t,i)=>{const v=102+i*33;Q(t,75,v,30);Q(d.v[i],252,v,30,'left',{hi:f==i})});break;
  case'scan.new':case'scan.old':{const t=N.id=='scan.new'?'New Scan':'Use Old Scan';if(d.st<2){head(t,'Start',f==5);let e=Q('Country: ',82,107,31);T(d.co,e,Yy(107),58,'left',{hi:f==0});e=T(d.r[0]+'',X(82),Yy(151),58,'left',{hi:f==1});e=T('.',e,Yy(151),58);e=T(p3(d.r[1]),e,Yy(151),58,'left',{hi:f==2});e=T(' - ',e,Yy(151),58);e=T(d.r[2]+'',e,Yy(151),58,'left',{hi:f==3});e=T('.',e,Yy(151),58);e=T(p3(d.r[3]),e,Yy(151),58,'left',{hi:f==4});T(' MHz',e,Yy(151),58);foot();if(d.st)Q('37 %',235,198,23,'center')}
   else if(d.st==2||d.st==5){head(t);const e=Q('Bank: ',65,107,31);T(d.b,e,Yy(107),58,'left',{hi:f==0});Q('Total: 64',417,107,31,'right');Q('A1-A4: 33',65,142,25,'left',{max:192});Q('A5-A8:17',198,142,25,'left',{max:180});Q('B1-B4:18',421,142,25,'right',{max:180});foot();Q('Party',63,198,24,'left',{hi:f==1});Q('Edit',428,198,24,'right',{hi:f==2})}
   else if(d.st==3){head('Edit Scan');Q('Bank: '+d.b,65,107,31);const e=Q('Channel: ',238,107,31);T(d.c+'',e,Yy(107),58,'left',{hi:f==0});Q('470.200 MHz',65,149,31);foot();Q('Skip',63,198,24);box(115,182,d.sk,f==1,18)}
   else{head('Party');Q('Including Sync Settings',65,130,31);box(391,106,d.inc);foot();Q('Start Party: Press Encoder',63,198,24)}break}
  case'walk':{head('Walktest',d.st==1?'Stop':'Start',1);[['RF A','dBm',126],['RF B','dBm',207],['LQI','%',290],['AF','dBFS',355]].forEach(([a,b,x])=>{Q(a,x,103,27);Q(b,x+(a=='LQI'?11:a=='AF'?-5:a=='RF B'?5:0),124,17)});dash(X(63),X(438),Yy(139));Q('max',63,164,17);Q('min',63,192,17);if(d.st==1)[[139,'-24','-61'],[219,'-28','-58'],[295,'100','100'],[357,'-69','-101']].forEach(([x,a,b])=>{Q(a,x,164,17);Q(b,x,192,17)});break}
  case'af':head('AF Output');ramp(0,d.v+10);{const e=Q((d.v<0?'- ':'+ ')+Math.abs(d.v),279,146,31,'left',{hi:1});T(' dB',e,Yy(146),58)}break;
  case'tone':head('Test Tone');ramp(0,d.v==null?0:Math.round((d.v+60)/60*27));if(d.v==null)Q('Off',279,146,31,'left',{hi:1});else{const e=Q(d.v+'',279,146,31,'left',{hi:1});T(' dB',e,Yy(146),58)}break;
  case'sys.br':head('Brightness');ramp(0,Math.round(d.v/100*27));{const e=Q(d.v+'',290,146,31,'left',{hi:1});T(' %',e,Yy(146),58)}break;
  case'bank':{head('Bank Edit');let e=Q('Bank: ',65,118,32);T(d.b,e,Yy(118),60,'left',{hi:f==0});e=Q('Channel: ',239,118,32);T(p2(d.c),e,Yy(118),60,'left',{hi:f==1});FR(65,168,32,{},f==2,f==3,'MHz',32);break}
  case'sys.net':net('Network');break;case'sys.dante.prim':net('Dante Network Primary');break;
  case'sys.dante.id':head('Dante Name');Q('EM6000-0d7a2c',68,110,33);break;
  case'sys.info':head('Info');Q('MAC:',63,110,31);Q('00:1b:66:81:4f:b3',429,110,31,'right');Q('SW Version:',63,148,31);Q('1.1.4.74',429,148,31,'right');break;
  case'sys.hw':head('Hardware');Q('HW 1:',63,110,30);Q('HW 2: FRONTRev3.6',63,147,30);Q('HW 3:',63,184,30);break;
  case'sys.tx':head('TX Update');Q('Press Sync To Start',63,121,35,'left',{max:X(355)-X(63)});Q('New: 1.1.18',63,174,24);Q('Ch1: 1.1.12',252,166,24);Q('Ch2: 1.1.12',252,192,24)}
 g.restore()}
const em6Menus=d=>{const I=id=>{const [n,p,what,opts]=D6X[id],w=/reset\.r/.test(id)?undefined:undefined;return {n,p:p.split(', ').flatMap(q=>{const [a,b]=q.split('-').map(Number);return b?Array.from({length:b-a+1},(_,i)=>a+i):[a]}),what,...(opts?{opts}:{}),go:id}},L=D6L(d);
 return {title:'Working menu',intro:'Choose a channel, then use its dial and buttons. Turning the dial moves, pressing it opens or goes to the next field, and SAVE keeps a change. The screens and values are those on the pictures in the manual.',frame:'menu.html'+(d?'?dante':''),tabs:[
  {n:'Home screens',p:63,items:[['Home screen 1','Name, frequency, encryption, command mode, link mode and transmitter battery.','h0',[64,65]],['Home screen 2','Bank and channel, output level, word clock and booster feed.','h1',[66]],['Home screen 3','Capsule, gain, low cut and model of the transmitter.','h2',[67,68]],['Home screen 4','The network addresses.','h3',[69]],['Audio Mute','Mutes the outputs of one channel. Tick the box and press SAVE.','h4',[74]]].map(([n,what,go,p])=>({n,what,go,p}))},
  {n:'Menu (both channels)',p:77,items:L.main.filter(q=>D6X[q]).map(I)},
  {n:'Sync Settings',p:81,items:D6S.map(([n,o],i)=>({n,what:['The gain of the transmitter.','The low cut filter of the transmitter.','Locks the buttons of the transmitter by itself.','What the display of the transmitter shows.','Imitates the sound of a guitar cable, in three steps. Line switches it off.','Lock Off: the blue light goes out when the transmitter locks.','What is connected to the SK 6000. Auto finds out by itself.'][i],opts:i?o.join(', '):'no sync, -6 to 60 dB in steps of 3 dB',go:'sync.'+i,p:[82,83,83,84,84,85,85][i]})).concat([{n:'Frequency Only',what:'Only the frequency goes to the transmitter, whatever the other settings say.',go:'sync.7',p:86}])},
  {n:'Scan & Auto-Setup',p:91,items:L.scan.map(I)},
  {n:'System (channel 1)',p:105,items:L.sys.filter(q=>D6X[q]).map(I)},
  ...(d?[{n:'Dante Settings',p:113,items:L['sys.dante'].map(I)}]:[]),
  {n:'Reset',p:124,items:L['sys.reset'].map(I)}]}};
