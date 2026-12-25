/* Display and menu of the EW-DP EK. Pages are PDF pages of the manual v6.1. The display is drawn on a 904 x 228 raster, measured on the pictures in the manual. */
const EKW=904,EKH=228,EKS=' Synchronize the transmitter afterwards.';
const EKM=[
 {n:'Gain',k:'gain',p:[453],what:'The level of the audio that comes from the transmitter.',list:['+18','+21','+24'],x:238,u:' dB',more:'The manual does not give the range. This copy only steps through the values in its pictures.'},
 {n:'Output level',k:'out',p:[454],what:'The level at the audio output, for a camera or mixer.',list:['-20','-15','0'],r:576,u:' dB',more:'The manual does not give the range. This copy only steps through the values in its pictures.'},
 {n:'Headphone',k:'hp',p:[455],what:'The volume of the headphones.',use:'Loud sound can damage your hearing. Set a medium level, and turn it down before you change the frequency or the transmitter.'},
 {n:'Mute switch',k:'mute',p:[456],what:'Decides if the mute switch on the transmitter works.',list:['active','ignored'],x:422,u:'',opts:'active: the switch works. ignored: the transmitter cannot be muted'},
 {n:'Auto scan',k:'scan',p:[457],what:'Looks for free frequencies, from the lowest frequency up.',use:'Synchronize the transmitter if you take a new frequency.',opts:'SET: use this frequency. UP or DOWN: next free one. ESC: stop and keep the old one'},
 {n:'Channel',k:'ch',p:[458],what:'Picks a frequency by its preset channel number.'+EKS,more:'The manual only shows the frequency of channels 1 and 94.'},
 {n:'Frequency',k:'freq',p:[459],what:'Sets the frequency by hand: first the MHz, then the kHz.'+EKS},
 {n:'Brightness',k:'bright',p:[460],what:'The brightness of the display.',list:['40','60','80'],x:388,u:' %',more:'The manual does not give the range. This copy only steps through the values in its pictures.'},
 {n:'Reset',k:'reset',p:[461],what:'Puts the receiver back to its factory settings.',opts:'SET: yes. ESC: no'}];
const EK0={gain:'+18',out:'-15',hp:10,mute:'ignored',mhz:470,khz:'200',ch:1,bright:'60'};
function EK(){const D={};let on,v,st,i,e,c,adv,msg,sy;const init=()=>{v={...EK0};on=true;st='home';i=0;adv=0;sy=0;msg=null};init();const M=()=>EKM[i];
 D.act=a=>{msg=null;if(!on){if(a=='esc'){on=true;st='home';adv=0}return}
  if(a=='off'){on=false;sy=0;return}if(a=='sync'){sy=1;st='home';return}if(a=='tx'){sy=0;msg='Linked. The LINK LED of both is green.';return}if(sy)sy=0;
  if(a=='esc'){if(st=='edit')st='menu';else if(st=='menu')st='home';else msg='On the main view this button switches the receiver off. Use "Off" here.';return}
  if(st=='home'){if(a=='set'){st='menu';i=0}else if(a=='up')adv=1;else adv=0;return}
  if(st=='menu'){if(a=='set'){st='edit';c=0;const k=M().k;e=k=='freq'?v.mhz:v[k]}else i=Math.max(0,Math.min(8,i+(a=='up'?-1:1)));return}
  const m=M(),d=a=='up'?1:-1,k=m.k;
  if(a=='set'){if(k=='freq'){if(!c){c=1;return}v.mhz=e;v.khz=e==526?'000':'200';v.ch=e==470?1:e==526?94:null}else if(k=='scan'){v.mhz=526;v.khz='000';v.ch=94}else if(k=='ch'){if(e!=1&&e!=94){msg=m.more+' Pick one of those here.';return}v.ch=e;v.mhz=e==1?470:526;v.khz=e==1?'200':'000'}
   else if(k=='reset'){init();msg='The receiver has its factory settings again. The manual does not list them, so this copy shows the values of its pictures.';return}else v[k]=e;
   st='home';msg='Saved.'+(['freq','ch','scan'].includes(k)?EKS:'');return}
  if(k=='hp')e=Math.max(0,Math.min(15,e+d));else if(k=='ch'){e-=d;if(e<1)e=94;if(e>94)e=1}else if(k=='freq'){if(c)msg='The manual does not give the size of a kHz step.';else{e+=d;if(e>526)e=470;if(e<470)e=526}}
  else if(k=='scan')msg='The next free frequency depends on your surroundings.';else if(m.list){const n=m.list[m.list.indexOf(e)+d];if(n)e=n;msg=m.more}};
 D.go=g=>{on=true;sy=0;msg=null;st='home';adv=0;if(g=='adv')adv=1;else if(g!='base'){i=+g;st='menu'}};
 D.state=()=>({on,st,i,e,c,adv,sy,v:{...v},led:{link:!on?'':sy?'red':'green',data:on&&sy?'blue!':''}});D.draw=(g,z,s)=>ekLcd(g,z,s);
 D.info=()=>{const m=msg?[msg]:[];if(!on)return {t:'Off',x:'Press ESC / ON/OFF briefly to switch on.',p:447};
  if(sy)return {t:'Synchronizing',x:'The DATA LED flashes blue. Now briefly press SYNC on the transmitter, for less than 2 seconds.',p:[483,484],btn:[['Press SYNC on the transmitter','tx']]};
  if(st=='home')return {t:adv?'Advanced view':'Main view',x:[...m,adv?'Also shows the name, frequency, channel and gain.':'Press UP for the view with the frequency and gain.','Press SET to open the menu.'],p:[450,451]};
  const q=M();return {t:q.n,x:[...m,q.what,...(st=='edit'&&q.use?[q.use]:[]),...(q.opts?[q.opts+'.']:[]),...(st=='menu'?['Press SET to open it.']:q.k=='freq'?[c?'Now the kHz. SET saves.':'First the MHz. SET goes to the kHz.']:q.opts?[]:['UP and DOWN change it, SET saves, ESC cancels.'])],p:q.p}};return D}
function ekLcd(g,z,s={}){g.save();g.scale(z,z);const W='#fff',G='#8b8b8a',D='#4c4c4b';g.fillStyle='#181715';g.fillRect(0,0,EKW,EKH);if(s.on===false){g.restore();return}
 const v={...EK0,...s.v},T=(t,x,y,q=52,c=W,al='left',b=400)=>{g.fillStyle=c;g.font=b+' '+q+'px Barlow,Arial,sans-serif';g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y)},R=(x,y,w,h,c=W)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const chev=(y,d)=>{g.strokeStyle=W;g.lineWidth=2.5;g.beginPath();g.moveTo(818,y+d*12);g.lineTo(841,y-d*10);g.lineTo(864,y+d*12);g.stroke()},side=(u,d)=>{T('SET',841,130,42,W,'center');if(u)chev(48,1);if(d)chev(181,-1)};
 const f=v.mhz+'.'+v.khz+' MHz',bat=(x,y)=>{g.strokeStyle=W;g.lineWidth=4;g.strokeRect(x+2,y+2,47,32);R(x+51,y+9,5,18);for(let j=0;j<4;j++)R(x+9+j*9.6,y+8,6,20)};
 if(!s.st||s.st=='home'){R(19,17,10,10,s.adv?W:G);R(19,38,10,10,s.adv?G:W);g.fillStyle=W;g.beginPath();g.moveTo(58,32);g.lineTo(70,32);g.lineTo(88,18);g.lineTo(88,65);g.lineTo(70,52);g.lineTo(58,52);g.fill();if(v.mute=='active'){g.strokeStyle=W;g.lineWidth=2;g.strokeRect(50,12,54,56)}
  R(125,26,732,33,D);R(865,26,20,33,D);R(127,106,51,20);R(130,92,5,16);R(170,92,5,16);R(142,112,20,7,'#181715');bat(196,92);T('7:30h',273,128,46);g.fillStyle=W;g.beginPath();g.arc(442,113,19,0,7);g.fill();R(470,94,33,39);R(494,85,7,12);R(475,99,23,12,'#181715');bat(518,92);T('12:00h',596,128,46);
  for(let j=0;j<5;j++)R(790+j*20,118-j*8.5,15,9+j*8.5,D);if(s.adv){T('EW-D',55,210,46);T(f,203,210,46);if(v.ch)T('('+String(v.ch).padStart(2,'0')+')',512,210,46);T(v.gain+' dB',885,210,42,W,'right')}g.restore();return}
 const m=EKM[s.i];if(s.st=='menu'){for(let j=0;j<9;j++)R(16,19+j*20.3,11,11,j==s.i?W:G);T(m.n,58,132,74,W,'left',700);if(EKM[s.i+1])T(EKM[s.i+1].n,60,201,36,G);side(s.i>0,s.i<8);g.restore();return}
 const e=s.e,tri=(x,a,b,c,al='left')=>{if(a!=null)T(a,x,48,42,G,al);T(b,x,130,52,W,al);if(c!=null)T(c,x,206,42,G,al)};
 if(m.k=='reset'){T('Reset to factory defaults?',58,128,52);T('Yes',760,54,42,G,'right');T('SET',880,54,42,W,'right');T('No',760,204,42,G,'right');T('ESC',888,204,42,W,'right');g.restore();return}
 T(m.n,58,130);side(1,1);
 if(m.list){const q=m.list.indexOf(e),n=m.list[q+1],l=m.list[q-1],w=m.k=='out';tri(m.r||m.x,n==null?null:n+(w?m.u:''),e+m.u,l==null?null:l+(w?m.u:''),m.r?'right':'left')}
 if(m.k=='gain'){R(451,97,255,34,D);R(715,97,20,34,D)}if(m.k=='hp')for(let j=0;j<15;j++)R(417+j*20.8,157-j*7,14,9+j*7,j<e?W:G);
 if(m.k=='scan')T('526.000 MHz (94)',354,134,50);if(m.k=='ch'){tri(319,String(e<2?94:e-1),String(e),String(e>93?1:e+1));if(e==1||e==94)T(e==1?'470.200 MHz':'526.000 MHz',437,128,50)}
 if(m.k=='freq'){s.c?tri(377,null,String(e),null):tri(377,String(e>525?470:e+1),String(e),String(e<471?526:e-1));T((e==526?'.000':'.200')+' MHz',472,130)}g.restore()}
