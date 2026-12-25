/* Display and menu of the EW-DX handheld and bodypack transmitters. TXK says which one: {k:'skm'|'sk'}.
   The display is drawn on a 400 x 178 raster, measured on the pictures in the manual. Pages are PDF pages of the manual v6.1. */
const TXW=400,TXH=178;
const TXPG={skm:{over:355,batt:[357],mod:[358,359],on:360,check:361,ident:362,link:[363,364],data:[364,365],info:367,icons:368,btn:369,nav:370,name:[370,371],freq:372,low:373,trim:374,tone:375,mute:376,lock:377,bright:378,led:379,dev:380,reset:[380,381],off:382,amute:[383,384],fw:385,spec:547,sync:[481,482]},
 sk:{over:386,batt:[388,389],mic:[390,391,392],line:[393,394],clip:395,on:396,check:397,ident:398,link:[399,400],data:[400,401],info:403,icons:404,btn:405,nav:406,name:[406,407],freq:408,low:409,trim:410,cable:411,tone:412,mute:413,lock:414,bright:415,led:416,dev:417,reset:[417,418],off:419,amute:420,fw:421,spec:549,sync:[481,482]},
 dskm:{over:106,batt:[107],mod:[108,109],color:110,on:111,check:112,ident:113,link:[114,115],data:[115,116],amute:118,spec:546,sync:[479,480]},
 dsk:{over:119,batt:[120,121],mic:[122,123],line:124,color:125,clip:126,on:127,check:128,ident:129,link:[130,131],data:[131,132],amute:134,spec:548,sync:[479,480]}};
const TXO=' Synchronizing with a receiver replaces it with the value of the receiver.';
function txMenu(sk){const P=TXPG[sk?'sk':'skm'],r=(a,b,s)=>{const o=[];for(let i=a;i<=b;i+=s)o.push(i);return o};return [
 {n:'Name',k:'name',p:P.name,what:'The name of the radio link.'+TXO,use:'UP and DOWN pick a character, SET goes to the next position. SET at the last position saves.',more:'The manual does not list the characters. This copy only steps through capitals and digits.'},
 {n:'Frequency',k:'freq',p:P.freq,what:'The transmission frequency: first the MHz, then the kHz.'+TXO,more:'The manual does not give the size of a kHz step.'},
 {n:'Low Cut',k:'low',p:P.low,what:'Cuts low sounds such as rumble below this frequency.'+TXO,list:sk?['Off',30,60,80,100,120]:[60,80,100,120],u:' Hz',opts:(sk?'Off, 30, ':'')+'60, 80, 100 or 120 Hz'},
 {n:'Trim',k:'trim',p:P.trim,what:'Fits the audio level of the transmitter to loud or quiet sources.'+TXO,list:r(-12,6,1),u:' dB',opts:'-12 dB to +6 dB, in steps of 1 dB. Higher is louder'},
 ...sk?[{n:'Cable Emulation',k:'cable',p:P.cable,what:'Copies the sound of an instrument cable of a certain length.'+TXO,opt:['Off','Type 1','Type 2','Type 3'],x:21,opts:'Off, Type 1, Type 2 or Type 3'}]:[],
 {n:'Test Tone',k:'tone',p:P.tone,what:'Sends a test tone instead of the microphone, for example to set the levels of the whole chain.',list:['Off',...r(-90,0,6)],u:' dB',opts:'Off, or -90 dB to 0 dB in steps of 6 dB'},
 {n:'Mute Button',k:'mute',p:P.mute,m:sk?null:['skms'],what:'What the mute switch does.'+TXO,opt:['disabled','RF Mute','AF Mute'],ic:1,opts:'disabled: the switch does nothing. RF Mute: the switch turns off the radio signal. AF Mute: the switch turns off the audio signal'},
 {n:'Auto Lock',k:'lock',p:[P.lock,P.off],what:'Locks the keys by itself, so that nobody can switch off the transmitter or change the menu by accident.'+TXO,opt:['On','Off'],ic:1,opts:'On or Off. The lock comes back after 10 seconds without a key press'},
 {n:'Brightness',k:'bright',p:P.bright,what:'The brightness of the display light.',opts:'Off, or one of five levels'},
 {n:'LED',k:'led',p:P.led,what:'What the LINK LED does while the transmitter is locked.'+TXO,opt:['On','Off when locked'],opts:'On: the LED stays on. Off when locked: the LED goes out while the lock is active'},
 {n:'This Device >',k:'dev',p:P.dev,what:'Shows the software and hardware version, and holds the factory reset.',sub:[
  {n:'Software',k:'sw',p:P.dev,what:'The software version.',info:['1.0.1']},{n:'Hardware',k:'hw',p:P.dev,what:'The hardware version.',info:['1082000062','0592161_003']},
  {n:'Reset >',k:'reset',p:P.reset,what:'Puts the transmitter back to its factory settings.',opt:['No','Yes'],t:'Factory reset',opts:'Yes or No'}]}]}
const TX0={name:'EW-DX 1',freq:'510.100',low:60,trim:0,cable:'Type 2',tone:'Off',mute:'disabled',lock:'Off',bright:2,led:'On'};
function TX(o){const sk=o.k=='sk',M=txMenu(sk),P=TXPG[o.k],D={};let on,v,s,st,i,j,e,c,msg,mu,sy,lk;
 const base=()=>{st='home';i=0;j=-1;lk=0},init=()=>{v={...TX0};on=true;mu=false;sy=0;msg=null;base()};init();
 const it=()=>j<0?M[i]:M[i].sub[j],save=t=>{st='menu';msg=t||'Saved.'};
 const open=()=>{const m=it();s={...v};if(m.sub){j=0;return}if(m.info){msg='This item only shows information.';return}st='edit';c=0;e=m.k=='reset'?'No':v[m.k]};
 D.act=a=>{msg=null;
  if(a=='mute'){mu=!mu;msg=v.mute=='disabled'?'The switch does nothing, because Mute Button is set to disabled.':mu?(v.mute=='AF Mute'?'The audio is muted. The LINK LED is yellow.':'The radio signal is off.'):'The mute is off again.';return}
  if(!on){if(a=='power'){on=true;base()}else msg='The transmitter is off.';return}
  if(a=='hold'){if(v.lock=='On'){msg='The lock prevents switching off by accident. Unlock first: SET, UP or DOWN, SET.';return}on=false;base();sy=0;return}
  if(a=='sync'){sy=!sy;base();return}sy=0;
  if(a=='power'){if(st=='home'){st='check';msg='The LINK LED flashes to show how full the battery is. On the receiver an eye flashes next to the paired channel.';return}if(sk)a='esc';else return}
  if(st=='check')base();
  if(st=='locked'){if(a=='up'||a=='down')st='unlock';else if(a=='esc')base();return}
  if(st=='unlock'){if(a=='set'){lk=1;st='menu';i=0;j=-1;msg='Unlocked. After 10 seconds without a key press the lock comes back.'}else if(a=='esc')base();return}
  if(a=='esc'){if(st=='edit')st='menu';else if(j>=0)j=-1;else base();return}
  if(a=='set'){if(st=='home'){if(v.lock=='On'){st='locked';return}st='menu';return}if(st=='menu')return open();
   const m=it();if(m.k=='name'){if(++c>=v.name.length){v.name=e;save()}return}if(m.k=='freq'&&!c){c=1;return}
   if(m.k=='reset'){if(e=='Yes'){init();msg='The transmitter has its factory settings again. The manual does not list them, so this copy shows the values of its pictures.'}else st='menu';return}
   v[m.k]=e;save(m.k=='freq'?'Saved. The receiver must use the same frequency.':'');return}
  const d=a=='up'?1:-1;if(st=='home'){msg='Press SET to open the menu.';return}
  if(st=='menu'){if(j<0)i=Math.max(0,Math.min(M.length-1,i-d));else j=Math.max(0,Math.min(M[i].sub.length-1,j-d));return}
  const m=it();
  if(m.k=='name'){const q=e[c],A=/\d/.test(q)?'0123456789':/[A-Z]/.test(q)?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':q,n=A[A.indexOf(q)-d];if(n)e=e.slice(0,c)+n+e.slice(c+1);msg=m.more}
  else if(m.k=='freq'){if(c)msg=m.more;else e=Math.max(471,Math.min(549,parseInt(e)+d))+'.100'}
  else if(m.k=='bright')e=Math.max(0,Math.min(5,e+d));
  else if(m.list){const n=m.list[m.list.indexOf(e)+d];if(n!=null)e=n}else{const n=m.opt[m.opt.indexOf(e)-d];if(n!=null)e=n}};
 D.go=g=>{on=true;sy=0;msg=null;base();if(g=='base')return;[i,j=-1]=String(g).split('.').map(Number);st='menu'};
 D.state=()=>({k:o.k,on,st,i,j,e,c,v:{...v},mu:mu&&v.mute!='disabled',led:{link:!on||mu&&v.mute=='RF Mute'||v.led!='On'&&v.lock=='On'&&st=='home'?'':st=='check'?'green!':mu&&v.mute=='AF Mute'?'yellow':'green',data:on&&sy?'blue!':''}});
 D.draw=(g,z,q)=>txLcd(g,z,q);
 D.info=()=>{const m=msg?[msg]:[];if(!on)return {t:'Switched off',x:[...m,'The display keeps showing the last name and frequency, because this kind of display needs no power for that. Press ON/OFF to switch on.'],p:[P.icons,P.on]};
  if(sy)return {t:'Synchronizing',x:'The DATA LED flashes blue. The receiver must be in its sync mode; it then sends its settings to this transmitter.',p:P.sync};
  if(st=='home')return {t:'Home screen',x:[...m,'Press SET to open the menu.'],p:[P.info,P.icons]};
  if(st=='check')return {t:'Battery check',x:[...m,'After about 5 seconds the battery disappears from the display again. The value here is the one in the picture of the manual.'],p:[P.check,P.info,P.ident]};
  if(st=='locked')return {t:'Locked',x:'The display says "Locked". Press UP or DOWN.',p:P.off,none:'The display says: Locked'};
  if(st=='unlock')return {t:'Unlock?',x:'The display says "Unlock?". Press SET to unlock.',p:P.off,none:'The display says: Unlock?'};
  const q=it(),x=[...m,q.what];if(st=='menu')return {t:q.n.replace(' >',''),x:[...x,...(q.opts?[q.opts+'.']:[]),...(q.info?[]:['Press SET to open it.'])],p:q.p,none:brNo(v.bright,q)};
  return {t:q.n.replace(' >',''),x:[...x,...(q.use?[q.use]:[]),...(q.opts?[q.opts+'.']:[]),...(q.k=='name'?[]:[q.k=='freq'&&!c?'Now the MHz. SET goes to the kHz.':'UP and DOWN change it, SET saves, ESC cancels.'])],p:q.p,none:brNo(e,q)}};
 const brNo=(b,q)=>q.k=='bright'&&b!=2&&(st=='edit'||b==v.bright)?(b?'Level '+b:'Light off')+'. The manual only shows the picture of one level.':undefined;
 return D}
function txLcd(g,z,s={}){const K='#161614',W=s.model?'#a9c0ea':'#fff',v={...TX0,...s.v},st=s.st||'home',M=txMenu(s.k=='sk');g.save();g.scale(z,z);g.fillStyle=W;g.fillRect(0,0,TXW,TXH);
 let col=K;const R=(x,y,w,h,c=col)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},F=(q,b)=>g.font=(b||500)+' '+q+'px Barlow,Arial,sans-serif',T=(t,x,y,q=45,b,al='left',c=col)=>{F(q,b);g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y);return g.measureText(t).width};
 const A=(x,y,d)=>{g.fillStyle=K;g.beginPath();g.moveTo(x-14,y+d*7);g.lineTo(x+14,y+d*7);g.lineTo(x,y-d*7);g.fill()};
 const lock=(x,y,c=col)=>{R(x,y,36,24,c);g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(x+18,y,11,Math.PI,0);g.stroke()};
 const spk=(x,y)=>{g.strokeStyle=g.fillStyle=col;g.lineWidth=3;g.beginPath();g.arc(x,y,18,0,7);g.stroke();g.beginPath();g.moveTo(x-9,y-6);g.lineTo(x-3,y-6);g.lineTo(x+7,y-13);g.lineTo(x+7,y+13);g.lineTo(x-3,y+6);g.lineTo(x-9,y+6);g.fill()};
 const rf=(x,y)=>{g.strokeStyle=col;g.lineWidth=3;for(const r of [9,17])for(const a of [0,Math.PI]){g.beginPath();g.arc(x,y,r,a-.8,a+.8);g.stroke()}g.beginPath();g.moveTo(x-9,y+18);g.lineTo(x+9,y-18);g.stroke()};
 if(st=='locked'||st=='unlock'){g.restore();return}
 if(s.on===false||st=='home'||st=='check'){if(s.on===false){R(0,0,TXW,TXH,K);col=W;g.fillStyle=W;g.beginPath();g.moveTo(TXW,64);g.lineTo(TXW,TXH);g.lineTo(292,TXH);g.fill();T('off',342,158,38,500,'left',K)}
  T(v.name,7,45,54,700);T(v.freq,7,106,54);
  if(s.on!==false){if(st=='check'){R(6,115,96,52);R(101,124,13,34);R(54,124,40,35,W);T('6:43',129,162,54)}
   if(v.mute=='disabled'&&s.k!='x'&&s.icons)spk(327,147);if(v.lock=='On')lock(355,143)}g.restore();return}
 const m=s.j>=0?M[s.i].sub[s.j]:M[s.i],n=s.j>=0?s.j:s.i,ed=st=='edit',val=ed?s.e:v[m.k];
 const wedge=()=>{if(val!=2)return;g.fillStyle=K;g.beginPath();g.moveTo(16,161);g.lineTo(164,161);g.lineTo(164,113);g.fill();R(102,110,2.5,52,W)};
 const title=()=>T(m.t&&ed?m.t:m.n,7,40);
 if(!ed){title();T(String(n+1),379,19+15*n,17,500,'right');g.fillStyle=K;g.beginPath();g.moveTo(382,6+15*n);g.lineTo(390,12.5+15*n);g.lineTo(382,19+15*n);g.fill();
  if(m.info)m.info.forEach((t,q)=>T(t,7,101+60*q));else if(m.k=='bright')wedge();else if(!m.sub&&m.k!='reset'){const x=m.ic&&val!='AF Mute'?74:6;if(m.ic){if(m.k=='lock')lock(16,77);else if(val=='disabled')spk(34,84);else if(val=='RF Mute')rf(34,84)}
   if(m.k=='led'&&val!='On'){T('Off',6,101,45,700);T('when',6,161,45,700);lock(140,138)}else T(val+(m.k=='freq'?' MHz':typeof val=='number'?m.u:''),x,101,45,700)}g.restore();return}
 const bar=()=>R(4,60,390,51,K);
 if(m.k=='name'||m.k=='freq'){bar();const t=m.k=='name'?val:val+' MHz',a=m.k=='name'?s.c:s.c?4:0,b=m.k=='name'?a+1:a+3;F(45);const x0=8+g.measureText(t.slice(0,a)).width,w=g.measureText(t.slice(a,b)).width;T(t,8,101,45,500,'left',W);R(x0-3,62,w+6,47,W);T(t.slice(a,b),x0,101);
  if(m.k=='name'){const L=/\d/.test(t[a])?'0123456789':/[A-Z]/.test(t[a])?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':'',q=L.indexOf(t[a]);if(L[q-1])T(L[q-1],x0,47);if(q>=0&&L[q+1])T(L[q+1],x0,157);if(L){const ax=x0+w+(x0>300?-60:45);A(ax,40,1);A(ax,130,-1)}}else{A(x0+w/2,40,1);A(x0+w/2,130,-1)}g.restore();return}
 if(m.list){bar();const q=m.list.indexOf(val),X=x=>typeof x=='number'?208:212;T(String(val),X(val),101,45,500,'right',W);if(typeof val=='number')T(m.u,212,101,45,500,'left',W);const u=m.list[q+1],d=m.list[q-1];if(u!=null){T(String(u),X(u),47,45,500,'right');A(256,38,1)}if(d!=null){T(String(d),X(d),160,45,500,'right');A(256,128,-1)}g.restore();return}
 title();if(m.k=='bright'){wedge();if(val<5)A(364,106,1);if(val>0)A(364,156,-1);g.restore();return}
 {const q=m.opt.indexOf(val),x=m.x||(m.ic&&val!='AF Mute'?64:4);if(m.ic){if(m.k=='lock')lock(16,77);else if(val=='disabled')spk(34,84);else if(val=='RF Mute')rf(34,84)}
  if(val=='Off when locked'){R(4,61,191,107);T('Off',8,101,45,500,'left',W);T('when',8,161,45,500,'left',W);lock(147,138,W);A(373,112,1)}
  else{F(45);R(x,61,g.measureText(val).width+7,51);T(val,x+3,101,45,500,'left',W);const y=m.k=='led'||m.k=='reset'?[112,152]:m.k=='cable'?[94,142]:[94,143];if(q>0)A(m.k=='led'||m.k=='reset'?373:364,y[0],1);if(q<m.opt.length-1)A(m.k=='led'||m.k=='reset'?373:364,y[1],-1)}}g.restore()}
const txMenus=sk=>({title:'Working menu',intro:'The display and keys of the transmitter. The screens and values are those on the pictures in the manual.',frame:'menu.html',tabs:[{n:'Menu',p:TXPG[sk?'sk':'skm'].nav,items:txMenu(sk).flatMap((m,i)=>m.sub?m.sub.map((q,j)=>({n:'This Device: '+q.n.replace(' >',''),what:q.what,opts:q.opts,p:q.p,go:i+'.'+j})):[{n:m.n,what:m.what,opts:m.opts,p:m.p,go:''+i,...(m.m?{m:m.m}:{})}])}]});
