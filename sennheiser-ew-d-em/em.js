/* Display and menu of the EW-D EM. Pages are PDF pages of the manual v6.1. The display is drawn on a 786 x 268 raster, measured on the pictures on p. 96. */
const EMW=786,EMH=268;
const EMENU=[
 {n:'GAIN',k:'gain',p:[96,97],what:'The level of the audio that comes from the transmitter.',use:'Watch the level bar AF: it should not go too high. The LINK LED flashes yellow when the signal is too loud.',vals:[24,27,33,39],more:'The manual does not give the range. This copy only steps through the values it prints.',opts:'For unity gain, so that the link is as loud as a cable: AF OUT 18 dB with GAIN 27 dB, 12 dB with 33 dB, or 6 dB with 39 dB'},
 {n:'AF OUT',k:'af',p:98,what:'The level at the audio outputs of the receiver.',use:'Make sure that the next device, such as a mixer or guitar amplifier, is not overdriven.',vals:[6,12,18],more:'The manual does not give the range. This copy only steps through the values it prints.',opts:'For unity gain: AF OUT 18 dB with GAIN 27 dB, 12 dB with 33 dB, or 6 dB with 39 dB'},
 {n:'MUTE LOCK',k:'ml',p:99,what:'Switches off the mute switch on the transmitter, so that nobody can mute it.',opts:'On: a loudspeaker in a circle appears on the display. Off'},
 {n:'AUTO SCAN',k:'scan',p:100,what:'Looks for free frequencies, from the lowest frequency up.',use:'Switch the receiver to a new frequency with SET, then synchronize the transmitter.',opts:'SET: use this frequency. UP or DOWN: next free frequency. ESC: stop and keep the old one'},
 {n:'CHANNEL',k:'ch',p:101,what:'Picks a frequency by its preset channel number.',use:'Synchronize the transmitter afterwards.',more:'The frequencies behind the other channel numbers are in separate frequency tables.'},
 {n:'TUNE',k:'tune',p:[102,103],what:'Sets the frequency by hand: first the MHz, then the kHz.',use:'Synchronize the transmitter afterwards.'},
 {n:'RESET',k:'reset',p:104,what:'Puts the receiver back to its factory settings.',opts:'YES: reset. NO: do not reset'}];
function EM(){
 let on,v,o,st,i,e,msg,sy,lock,ph=1;const D={},ask=[479,480];
 const reset=()=>{v={gain:24,af:6,ml:false,f:'470.200',ch:'01'};o={...v};on=true;st='home';i=0;msg=null;sy=0;lock=false};reset();
 const M=()=>EMENU[i],open=()=>{st='edit';const k=M().k;e=k=='reset'?false:k=='tune'?0:v[k];o={...v}},back=t=>{st='home';msg=t||null};
 D.act=a=>{msg=null;ph=1;
  if(a=='power'){if(!on){on=true;st='home'}else msg='A short press switches the receiver on. Hold the button to go to standby.';return}
  if(a=='hold'){if(on&&lock){msg='Switch off the key lock first.';return}on=!on;st='home';sy=0;return}if(!on)return;
  if(a=='lock'){lock=!lock;msg=lock?'Key lock is on. The lock icon is on the display.':'Key lock is off.';return}
  if(a=='tx'){sy=0;msg='The transmitter and receiver are linked. The LINK LED of both is green.';return}
  if(lock){msg='The keys are locked. Press UP and DOWN together to unlock them.';return}
  if(a=='sync'){sy=1;st='home';return}if(sy){sy=0}
  if(a=='esc'){if(st=='edit'){v=o;st='menu'}else st='home';return}
  if(a=='set'){if(st=='home'){st='menu';i=0;return}if(st=='menu'){open();return}const k=M().k;
   if(k=='tune'&&!e){e=1;return}if(k=='reset'){if(e){const t='The receiver has its factory settings again. The manual does not list them, so this copy keeps the values of its pictures.';reset();msg=t}else back();return}
   if(k=='ml')v.ml=e;back(k=='scan'?'The free frequency is set. Now synchronize the transmitter.':['ch','tune'].includes(k)?'Saved. Synchronize the transmitter if the frequency is new.':'Saved.');return}
  const d=a=='up'?1:-1;if(st=='home'){msg='Press SET to open the menu.';return}
  if(st=='menu'){i=Math.max(0,Math.min(EMENU.length-1,i-d));return}
  const m=M();if(m.vals){const j=m.vals.indexOf(v[m.k])+d;if(m.vals[j]!=null)v[m.k]=m.vals[j];msg=m.more}
  else if(m.k=='ml'||m.k=='reset')e=!e;else if(m.k=='ch')msg=m.more;else if(m.k=='scan')msg='The receiver shows the next free frequency. Which one depends on your surroundings.';
  else if(e)msg='The manual does not give the size of a kHz step, so it stays at .200 here.';else v.f=Math.max(470,Math.min(525,parseInt(v.f)+d))+'.200'};
 D.go=g=>{on=true;sy=0;lock=false;msg=null;if(g=='base'){st='home';return}i=+g;st='menu'};
 D.state=()=>({on,st,i,ph,e,v:{...v},sy,lock,led:{link:!on?'':sy?'red':'green',data:on&&sy?'blue!':''}});
 D.draw=(g,z,s)=>emLcd(g,z,s);
 D.info=()=>{if(!on)return {t:'Standby',x:'Press the ON/OFF button to switch the receiver on.',p:89};const m=msg?[msg]:[];
  if(sy)return {t:'Synchronizing',x:'The DATA LED flashes blue. Now briefly press SYNC on the transmitter, for less than 2 seconds.',p:ask,btn:[['Press SYNC on the transmitter','tx']]};
  if(st=='home')return {t:'Main display',x:[...m,'Press SET to open the menu.'],p:[93,94]};
  const q=M(),x=[...m,q.what];if(st=='menu')return {t:q.n,x:[...x,'The active item flashes. Press SET to open it.'],p:q.p};
  return {t:q.n,x:[...x,...(q.use?[q.use]:[]),...(q.opts?[q.opts+'.']:[]),q.k=='tune'?(e?'Now the kHz. Press SET to save.':'First the MHz. Press SET for the kHz.'):q.k=='scan'?'The manual does not show the screen with a found frequency.':'UP and DOWN change it, SET saves, ESC cancels.'],p:q.p}};
 if(typeof document!='undefined'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(on&&(st!='home'||sy)&&D.redraw){ph=!ph;D.redraw()}},600);
 return D}
/* seven-segment characters */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',S:'afgcd',C:'afed',A:'efabcg',N:'efabc',O:'abcdef',Y:'fgbcd',E:'afged','-':'g'};
function emSeg(g,t,x,y,w,h,p,c='#fff'){const q=h*.14,k=h/2;g.fillStyle=c;for(const ch of t){if(ch=='.'){g.beginPath();g.arc(x-p*.09,y+h-q*.5,q*.72,0,7);g.fill();x+=p*.14;continue}
 const H=(yy)=>{g.beginPath();g.moveTo(x+q*.6,yy);g.lineTo(x+w-q*.6,yy);g.lineTo(x+w-q*1.3,yy+q*.8);g.lineTo(x+q*1.3,yy+q*.8);g.fill()},V=(xx,yy)=>{g.beginPath();g.moveTo(xx,yy+q*.6);g.lineTo(xx+q*.8,yy+q*1.1);g.lineTo(xx+q*.8,yy+k-q*1);g.lineTo(xx,yy+k-q*.5);g.fill()};
 for(const s of SEG[ch]||''){if(s=='a')H(y);if(s=='g')H(y+k-q*.4);if(s=='d')H(y+h-q*.8);if(s=='f')V(x,y);if(s=='e')V(x,y+k);if(s=='b')V(x+w-q*.8,y);if(s=='c')V(x+w-q*.8,y+k)}x+=p}}
function emLcd(g,z,s={}){g.save();g.scale(z,z);const W='#fff',B='#1b1a18';g.fillStyle=B;g.fillRect(0,0,EMW,EMH);if(s.on===false){g.restore();return}
 const v=s.v||{gain:24,af:6,ml:false,f:'470.200',ch:'01'},st=s.st||'home',i=s.i||0,k=EMENU[i].k,ed=st=='edit',ph=s.ph!==false,hide=q=>ed&&k==q&&!ph;
 const T=(t,x,y,q=27,al='center')=>{g.fillStyle=W;g.font='500 '+q+'px Barlow,Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y+q*.06)},R=(x,y,w,h,c=W)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},ln=(w,f)=>{g.strokeStyle=W;g.lineWidth=w;g.beginPath();f();g.stroke()};
 const menu=t=>{const y=[38,72,105,139,173,206,242];EMENU.forEach((m,j)=>{if(t&&j!=i)return;if(j==i&&st!='home'&&!ph)return;T(m.n,769,y[j],27,'right')})};
 if(ed&&k=='reset'){emSeg(g,s.e?'YES':'NO',s.e?186:343,85,28,46,38);menu(1);g.restore();return}
 const ant=x=>{for(const r of [7.5,14])for(const m of [0,Math.PI])ln(2.6,()=>g.arc(x,33,r,m-.85,m+.85));g.fillStyle=W;g.beginPath();g.arc(x,33,3.6,0,7);g.fill();R(x-1.4,33,2.8,22)};ant(75);
 if(ed&&k=='ml'?s.e:v.ml){ln(2.8,()=>g.arc(163,39,17,0,7));g.fillStyle=W;g.beginPath();g.moveTo(153,34);g.lineTo(159,34);g.lineTo(168,27);g.lineTo(168,51);g.lineTo(159,44);g.lineTo(153,44);g.fill()}
 if(s.lock){ln(3,()=>g.rect(381,33,32,24));ln(3,()=>g.arc(397,33,8,Math.PI,0));g.fillStyle=W;g.beginPath();g.arc(397,45,3.6,0,7);g.fill()}
 const lost=s.sy||ed&&['ch','tune'].includes(k);
 if(!lost){R(31,83,50,137);for(const y of [117,152,186])R(31,y,50,2.6,B);if(!ed||!['ml','scan'].includes(k)){R(114,136,49,84);for(let y=150;y<215;y+=17.4)R(114,y,49,4.4,B)}
  if(!(ed&&k=='scan')){ln(3,()=>g.rect(519,91,43,129));R(523,83,35,8);for(let j=0;j<4;j++)R(524.5,96+j*31,32,26)}}
 if(ed&&k=='scan'){if(ph)emSeg(g,'SCAN',234,89,29,45,40)}else{const f=v.f;const [m,q]=f.split('.');if(!(ed&&!ph&&(k=='tune'&&!s.e||k=='ch')))emSeg(g,m,191,89,27,45,37.5);if(!(ed&&!ph&&(k=='tune'&&s.e||k=='ch')))emSeg(g,q,312,89,27,45,37);emSeg(g,'.',306,89,27,45,37);T('MHz',457,126)}
 if(!hide('gain')){emSeg(g,String(v.gain).padStart(2,'0'),202,194,16,24,20);T('dB',258,207,26)}if(!hide('af')){emSeg(g,String(v.af).padStart(2,'0'),337,194,16,24,20);T('dB',394,207,26)}if(!hide('ch'))emSeg(g,v.ch,446,194,15,24,19);
 for(const [t,x] of [['RF',60],['AF',144],['GAIN',238],['AF OUT',369],['CH',459],['BAT',543]])T(t,x,242);R(585,18,6,236);menu(ed);g.restore()}
const emMenus=()=>({title:'Working menu',intro:'The display and keys of the receiver. The screens and values are those on the pictures in the manual, for the frequency range Q1-6.',frame:'menu.html',tabs:[{n:'Menu',p:96,items:EMENU.map((m,i)=>({n:m.n,what:m.what+(m.use?' '+m.use:'')+(m.more?' '+m.more:''),opts:m.opts,p:m.p,go:''+i,k:m.k}))}]});
