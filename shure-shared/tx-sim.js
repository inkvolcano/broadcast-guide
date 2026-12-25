// Menus of the Shure Axient Digital transmitters. TM = 'AD1' | 'AD2' | 'AD3' | 'ADX1' | 'ADX2' | 'ADX3', set by the page.
// Drawn like the pictures in the guides and Shure's product photos: home screen, Main, Freq, RF Output, Offset, Tone Gen, Battery, Charge, Safe Start and the overload message. All other screens are cards with the words of the guide.
const TI={AD1:0,AD2:1,AD3:2,ADX1:3,ADX2:4,ADX3:5,ADX1M:3}[TM],TX=TM[2]=='X',TM1=TM=='ADX1M',TB=/1M?$/.test(TM),TH=/2$/.test(TM),TP=/3$/.test(TM),HX=TP||TM1,pg=(...a)=>a[TI],EN=TM=='AD1'||TM=='AD2'?'enter':'O',EX=EN=='O'?'X':'exit';
const TPW=TM1?['2 mW','10 mW','20 mW']:TX&&!TP?['2 mW','10 mW','40 mW']:['2 mW','10 mW','35 mW'],LK=['None','Power','Menu','All'],LKD=['Everything works.','The power switch is locked.','The menus are locked.','The power switch and the menus are locked.'];
const ONE=(o,x={})=>[{l:'',o,...x}];
const TX_SET={
 root:{n:'Main',p:pg(11,13,10,10,11,16),what:'The menus of the transmitter.',it:['radio','audio','util']},
 radio:{n:'Radio',p:pg(12,13,15,11,12,17),what:'Frequency, power and RF mute.',it:['freq','power','out']},
 freq:{n:'Freq',p:pg([12,15],[13,16],[12,15],[11,14],[12,15],[17,20]),what:'Sets the group, channel or frequency.',use:`On the frequency, press ${EN} once for the first three digits and twice for the last three.`,f:[{l:'G',v:1,t:1},{l:'C',v:1,t:1},{l:'MHz',v:470,min:470,max:509,step:1},{l:'kHz',v:TP?125:700,min:0,max:975,step:25}]},
 power:{n:'Power',p:pg(12,14,15,11,12,17),what:'Sets the transmit power.',use:'More power gives more range, but the battery runs out sooner.',f:ONE(TPW,{v:'10 mW'})},
 out:{n:'Output',p:pg([13,16],[14,16],[13,15],[11,15],[12,15],[17,21]),what:'Switches the radio signal on or off, while the transmitter stays on.',f:ONE(['On','Mute'],{d:['The radio signal is on.','The radio signal is off. The home screen shows RF MUTED.']})},
 audio:{n:'Audio',p:pg(13,14,15,11,13,18),what:'Sound level and test tone.',it:[...(TP?['phan']:[]),...(TH?[]:['pad']),...(TM=='AD3'?['hpf']:[]),...(TH||TM=='ADX3'?[]:['pol']),'offs',...(TM=='AD3'?[]:['mute']),'tone']},
 ...(TP?{phan:{n:'Phantom',p:pg(0,0,15,0,0,22),what:'Gives power to a condenser microphone.',use:'Choose what the microphone needs.',f:ONE(['Off','+12V','+48V'])}}:{}),
 ...(TH?{}:{pad:{n:'Pad',p:pg(13,0,[7,16],11,0,13),what:TP?'Turns the input down for a loud source, or up for a soft one.':'Turns the input down, so that a loud source does not overload it.',f:TP?ONE(['-12 dB','Off','+12 dB'],{v:'Off',d:['For strong sources, such as line level.','For normal microphones.','For soft sources.']}):ONE(['Off','-12 dB'])}}),
 ...(TM=='AD3'?{hpf:{n:'HP Filter',p:16,what:'Takes away low rumble below the frequency you choose.',f:ONE(['Off',...Array.from({length:11},(_,i)=>40+i*20+' Hz')])}}:{}),
 ...(TH||TM=='ADX3'?{}:{pol:{n:'Polarity',p:pg(13,0,16,12),what:'Sets the polarity of the input.',f:ONE(['Pos','Neg'],{d:['Pressure on the microphone gives a positive voltage on pin 2.','Pressure on the microphone gives a negative voltage on pin 2.']})}}),
 offs:{n:TX?'Mic Offset':'Offset',p:pg([13,17],[14,18],[15,16],[11,16],[13,17],[18,23]),what:'Matches the level of two or more transmitters.',use:'With one transmitter, keep it at 0 dB.',f:[{l:'',v:0,min:-12,max:21,step:1,sg:1,u:'dB'}]},
 ...(TM=='AD3'?{}:{mute:{n:'Mute',p:pg(13,14,0,12,13,18),what:'Turns the power switch into a mute switch for the sound.',f:ONE(['Off','On'],{d:['The power switch works as normal.','Switch to O to mute the sound. Switch to | to hear it again.']})}}),
 tone:{n:'Tone Gen',p:pg([13,18],[14,18],[14,16],[12,16],[13,16],[18,22]),what:'Sends a test tone.',use:'Start at -60 dB, so you do not overload speakers or headphones.',f:[{l:'Tone',o:['Off','400Hz','1000Hz']},{l:'Level',v:-60,min:-60,max:0,step:1,u:'db'}]},
 util:{n:'Utilities',p:pg(13,14,16,12,13,18),what:'Name, locks, battery and reset.',it:['id','locks',...(TX?['link','sl']:[]),'mark','bat',...(TX?['ident','talk']:[]),'about','reset']},
 id:{n:'Device ID',p:pg(13,14,16,12,13,18),what:`Gives the transmitter a name. You can use up to ${TM=='AD3'?8:9} letters or numbers.`},
 locks:{n:'Locks',p:pg([7,13],[8,14],[11,16],[7,12],[9,13],[18,20]),what:'Locks the buttons or the power switch.',use:TP?'To unlock, press O and choose None.':`To unlock, press ${EN} twice, choose None and press ${EN}.`,f:ONE(LK,{d:LKD})},
 ...(TX?{link:{n:'Link Info',p:pg(0,0,0,12,13,18),what:'Shows if the transmitter is linked to a receiver.',use:'When it is linked, choose Unlink? to free it.',info:['Not Linked','Linked','Unlinked']},
 sl:{n:'SL Test',p:pg(0,0,0,[12,17],[13,17],[18,24]),what:'Shows how far ShowLink remote control reaches.',use:'Press O to start and walk around. One bar is enough. Press X to stop.'},
 ident:{n:'Identify',p:pg(0,0,0,13,14,19),what:'Flashes its icon in the software. That is Shure’s Wireless Workbench.'},
 talk:{n:'Talk Sw',p:pg(0,0,0,13,14,19),what:'Links a talk switch.',use:'Press O, then press the button on the talk switch twice.'}}:{}),
 mark:{n:'Marker',p:pg(13,14,16,12,13,18),what:'Puts markers in the software. That is Shure’s Wireless Workbench.',use:`When it is on, press ${EN} to drop a marker.`},
 bat:{n:'Battery',p:pg([8,9,13],[10,14],[7,16],[8,12],[9,13],[14,19]),what:'Shows the state of the battery.',use:TX&&!TP?'':'With AA batteries, also choose the type here, so that the remaining time is right.',f:TX&&!TP?undefined:[{l:'Battery',o:['Alkaline','NiMH','Lithium']}],info:['Battery','Bars','Time','Charge','Health','Cycle Count','Temperature']},
 about:{n:'About',p:pg(14,15,17,13,14,19),what:'Shows details of the transmitter.',info:['Model','Band','FW Version','HW Version',...(TX?['Serial Num']:[])]},
 reset:{n:'Reset All',p:pg(14,15,17,13,14,19),what:'Puts all settings back to the factory settings.'},
 safe:{n:'Safe Start',p:pg(17,17,13,15,16,22),what:'Switches the transmitter on without disturbing others.',use:TP?'To leave the menu, press X.':'To leave the menu, switch off and on again.',f:[{l:'RF',o:['On','Mute'],v:'Mute'},{l:'Locks',o:LK},...(TP?[{l:'Phantom',o:['Off','+12V','+48V']}]:[])]}
};
if(TM=='ADX3')Object.assign(TX_SET,{hpf:undefined});
if(TM1){TX_SET.pad=undefined;TX_SET.audio.it=['offs','pol','mute','tone'];TX_SET.util.it=['id','locks','link','sl','mark','bat','talk','help','ident','about','reset'];TX_SET.help={n:'Btn Help',what:'Shows a picture that names each button when you switch on.',f:ONE(['On','Off'])};TX_SET.offs.n='Offset';TX_SET.mute.f[0].d=['The power button works as normal.','The power button mutes the sound, or switches it back on.'];TX_SET.mute.what='Turns the power button into a mute button for the sound.';TX_SET.locks.f[0].d=['Everything works.','The power button is locked.','The menus are locked.','The power button and the menus are locked.'];TX_SET.about.info=['Model','Band','FW Version','HW Version','Serial Num'];
 const P={root:[9,10],radio:10,freq:[10,13],power:10,out:[10,13],audio:10,offs:[10,15],pol:11,mute:11,tone:[11,15],util:11,id:11,locks:[7,11],link:11,sl:[11,16],mark:11,bat:[8,11],talk:12,help:12,ident:12,about:12,reset:12,safe:14};for(const k in P)TX_SET[k].p=P[k]}for(const k in TX_SET)if(!TX_SET[k])delete TX_SET[k];
class TxSim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:TX_SET,hello:'The home screen. The arrows choose what it shows.'});for(const k in TX_SET)(TX_SET[k].f||[]).forEach((f,i)=>{if(f.v!=null)this.vals[k+i]=f.v});Object.assign(this,{h:0,ov:0,mu:0,ir:0,slt:0});if(TP){this.h=1;this.vals.freq3=125}}
 enter(id){this.path.push(id);this.cur=0;this.ed=0;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p)[0]})`}
 get lock(){return this.vals.locks0}
 set(k,v){this.vals[k]=v;const m={safe0:'out0',safe1:'locks0',safe2:'phan0'};if(m[k])this.vals[m[k]]=v}
 open(go){this.on=1;this.path=[];this.ed=0;this.old=null;this.slt=0;this.ov=0;if(go=='home'){this.say=this.c.hello;return}if(!TX_SET[go])return;if(go=='safe'){this.boot();return}const p=this.chain(go);this.path=p.slice(0,-1);this.enter(go);const o=TX_SET[p[0]];if(o.it)this.cur=0}
 boot(){this.on=1;this.set('safe0','Mute');this.vals.safe1=this.lock;if(TP)this.vals.safe2=this.vals.phan0;this.path=[];this.enter('safe');this.say=`Safe Start: the transmitter is on, but RF is on Mute. Choose a line, press ${EN} and change it.`}
 off(){if(this.lock=='Power'||this.lock=='All'){this.say='The power switch is locked. The lock on the home screen flashes.';return 1}this.on=0;this.path=[];this.ed=0;this.old=null;this.slt=0;this.ov=0;this.mu=0;this.say='The transmitter is off.'}
 start(){this.on=1;this.path=[];if(!TX||TP)this.vals.out0='On';this.say=this.c.hello}
 press(a){
  if(a=='power'){if(!this.on)return this.start();if(this.vals.mute0=='On'){this.mu=this.mu?0:1;this.ev.mu=1;this.say=this.mu?'The sound is muted. The transmitter stays on.':'The sound is on again.';return}this.off();return}
  if(a=='safe'){if(this.on&&this.off())return;return this.boot()}
  if(a=='lk'){if(this.on&&(this.lock=='Power'||this.lock=='All')&&this.off())return;this.on=1;this.path=[];this.vals.locks0=this.lock=='None'?'All':'None';this.say=this.lock=='None'?'Unlocked.':'Locked. The guide does not say which of the locks this is. The practice panel uses All.';return}
  if(!this.on){this.say=HX?'The transmitter is off. Hold X to switch it on.':'The transmitter is off. Use the power switch.';return}
  if(a=='ov'){this.ov=this.ov?0:1;this.path=[];this.ed=0;this.old=null;this.say=this.ov?(TH||TM1?'The sound is too loud. Turn the source down or move away from it.':'The input is too loud. Turn the source down, or set Pad to -12 dB in the Audio menu.'):'The level is fine again.';return}
  if(a=='sync'){this.path=[];this.ed=0;this.old=null;this.ev.sync=1;this.say='The red infrared light on the receiver comes on, then the receiver shows Sync Success! Both now use the same frequency.';return}
  if(a=='exithold'&&HX)return this.off();
  const L=this.lock=='Menu'||this.lock=='All';
  if(!this.path.length){if(this.ov&&a!='enter')return;
   if(a=='enter'){if(L){this.path=['root','util','locks'];this.cur=0;this.ed=TP?1:0;if(this.ed)this.old={...this.vals};this.lkp=1;this.say=TP?'Choose None and press O.':`Press ${EN} once more, choose None and press ${EN}.`;return}this.ov=0;return this.enter('root')}
   if(a=='up'||a=='down'){this.h=(this.h+(a=='down'?1:3))%4;this.ev['h'+this.h]=1;this.say='The home screen shows '+['the name','the frequency','the group and channel','the device ID'][this.h]+'.'}return}
  const s=this.S,F=s.f||[],id=this.id,k=id+this.cur;
  if(a=='exit'){if(this.slt){this.slt=0;this.say='The test has stopped.';return}if(this.old){this.vals=this.old;this.old=null;this.ed=0;this.say='Cancelled. The old value is back.';return}if(id=='safe'){if(TP){this.path=[];this.say=this.c.hello}else this.say='To leave this menu, switch the transmitter off and on again.';return}if(this.lkp){this.lkp=0;this.path=[];this.say='Still locked.';return}const was=this.path.pop();this.cur=Math.max(0,this.S?.it?.indexOf(was)??0);this.say=this.S?this.S.n+'.':this.c.hello;return}
  if(a=='enter'){if(s.it)return this.enter(s.it[this.cur]);
   if(id=='sl'){this.slt=1;this.say='The test runs. The display shows zero to five bars. The panel shows no real signal.';this.ev.sl=1;return}
   if(id=='reset'){const t=new TxSim;this.vals=t.vals;this.path=[];this.say='All settings are back to the start of the practice panel.';return}
   const f=F[this.cur];if(!f){this.say=s.what;return}if(f.t){this.say=`${f.l}: the group and channel list is not in this guide, so the panel leaves it as it is.`;return}
   if(!this.ed){this.ed=1;this.old={...this.vals};this.say=id=='freq'?`Change the first three digits with the arrows. Press ${EN} for the last three.`:`Change it with the arrows. ${EN} saves, ${EX} cancels.`;return}
   if(id=='freq'&&this.cur==2){this.cur=3;this.say=`Change the last three digits. ${EN} saves.`;return}
   this.ed=0;this.old=null;if(id=='freq')this.cur=2;this.ev['save:'+id]=1;this.say='Saved.';if(id=='mute')this.mu=0;if(this.lkp){this.lkp=0;this.path=[];this.ev.unlock=this.lock=='None'?1:0;this.say=this.lock=='None'?'Unlocked.':'Still locked.'}else if(id=='locks'&&this.lock!='None'){this.path=[];this.say=TP?'Locked. To unlock, press O and choose None.':`Locked. To unlock, press ${EN} twice, choose None and press ${EN}.`}return}
  if(a=='up'||a=='down'){const d=a=='up'?1:-1;
   if(this.ed){const f=F[this.cur],v=this.vals[k],n=f.o?f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(v)+d))]:Math.max(f.min,Math.min(f.max,v+d*f.step));this.set(k,n);if(f.d)this.say=f.d[f.o.indexOf(n)];return}
   if(id=='bat'){this.bp=Math.max(0,Math.min(s.info.length-1,(this.bp||0)-d));this.say=s.info[this.bp]+(s.info[this.bp]=='Charge'?'. The value is the example from the guide.':'.');return}
   const n=s.it?s.it.length:id=='freq'?3:F.length;if(!n)return;this.cur=Math.max(0,Math.min(n-1,this.cur-d));if(s.it){const q=TX_SET[s.it[this.cur]];this.say=q.n+': '+q.what}else this.say=F[this.cur].l+'.'}}
 draw(g,W,H){const oled=HX,bg=!this.on?(oled?'#05070a':'#6f7a5c'):oled?'#05070a':'#a9b78c',fg=oled?'#dfeaf6':'#1a2118';g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;const v=this.vals;
  g.save();g.scale(W/860,H/430*(TM1&&this.path.length?.8:1));g.fillStyle=fg;g.strokeStyle=fg;g.textBaseline='alphabetic';
  const T=(t,x,y,s,al='left',w=500,mx)=>{g.font=`${w} ${s}px Arial,Helvetica,sans-serif`;g.textAlign=al;mx?g.fillText(t,x,y,mx):g.fillText(t,x,y);return g.measureText(t).width},R=(x,y,w,h)=>g.fillRect(x,y,w,h),tri=(x,y,d)=>{g.beginPath();g.moveTo(x-32,y);g.lineTo(x+32,y);g.lineTo(x,y+d*32);g.fill()},box=(x,y,w,h,l=5)=>{g.lineWidth=l;g.strokeRect(x,y,w,h)},
   head=(t,s=58)=>{T(t,430,70,s,'center');R(6,92,848,5)},boxed=(t,x,y,s,al='left')=>{g.font=`500 ${s}px Arial,Helvetica,sans-serif`;const w=g.measureText(t).width,x0=al=='center'?x-w/2:x;T(t,x0,y,s);if(this.ed)box(x0-12,y-s*.86,w+24,s*1.12)},
   bat=t=>{box(55,316,262,84,7);R(321,340,12,36);PIX(g,t,82,331,0,{w:8.6,h:7.8,sp:.8})},px=(t,x,y,q=9)=>PIX(g,t,x,y,q),card=q=>{g.restore();this.card(g,W,H,{bg,fg,...q})};
  if(!this.path.length){
   if(this.ov){px('Shure',55,48,9.6);T(TP?'Tx Overload':'OVERLOAD',50,262,TP?130:138,'left',700,760);bat('7:45');g.restore();return}
   if(v.out0=='Mute')return card({t:'RF MUTED',p:TX_SET.out.p.at(-1),lines:['The radio signal is off.','The rest of the home screen','stays the same.'],foot:`Words from the guide, p. ${TM1?13:pg(16,16,13,15,15,21)}. No picture.`});
   if(this.h>1)return card({t:this.h==2?'Group (G) and Channel (C)':'Device ID',p:TX_SET.locks.p[0],lines:[this.h==2?'The home screen shows the group':'The home screen shows the name',this.h==2?'and the channel.':'you gave the transmitter.'],foot:`Words from the guide, p. ${TM1?6:pg(7,8,10,7,8,19)}. No picture.`});
   if(HX){g.beginPath();for(const [y,d] of [[47,-1],[55,1]]){g.moveTo(28,y);g.lineTo(76,y);g.lineTo(52,y+d*24)}g.fill();const q={w:9.2,h:7.4};PIX(g,this.h?'MHz':'Name',84,24,0,q);const lk=this.lock!='None';if(lk){R(785,40,46,38);g.lineWidth=8;g.beginPath();g.arc(808,40,14,Math.PI,0);g.stroke()}else PIX(g,'STD',736,24,0,{w:6.8,h:8});
    const t=this.h?v.freq2+'.'+String(v.freq3).padStart(3,'0'):'Channel1';for(const o of [0,5])PIX(g,t,22+o,146,0,{w:11.5,h:15.6,sp:1.1});g.lineWidth=7;box(24,324,236,84,7);R(262,346,10,40);PIX(g,TM1?'6:29':'5:01',68,340,0,{w:7.4,h:7.4});if(TM1){for(let i=0;i<5;i++)R(738+i*17,404-(i+1)*13,9,(i+1)*13);g.lineWidth=7;g.beginPath();g.moveTo(724,372);g.lineTo(724,350);g.lineTo(762,328);g.moveTo(744,326);g.lineTo(766,324);g.lineTo(764,346);g.stroke()}g.restore();return}
   tri(77,72,-1);g.fillStyle=bg;g.beginPath();g.moveTo(62,67);g.lineTo(92,67);g.lineTo(77,52);g.fill();g.fillStyle=fg;tri(77,84,1);px(this.h?'MHz':'Name',140,48);
   const lk=this.lock!='None';if(lk){R(735,62,56,46);g.lineWidth=9;g.beginPath();g.arc(763,62,18,Math.PI,0);g.stroke();g.fillStyle=bg;R(758,76,10,20);g.fillStyle=fg}else px('STD',645,48);
   {const t=this.h?v.freq2+'.'+String(v.freq3).padStart(3,'0'):'Channel1';T(t,48,268,this.h?170:178,'left',500,728);g.lineWidth=6;g.strokeText(t,48,268,728)}
   bat(TP?'5:01':'4:29');if(TX&&!TP){for(let i=0;i<5;i++)R(712+i*15,398-(i+1)*14,8,(i+1)*14);g.lineWidth=7;g.beginPath();g.moveTo(700,365);g.lineTo(700,340);g.lineTo(740,318);g.moveTo(722,316);g.lineTo(744,314);g.lineTo(742,336);g.stroke()}
   g.restore();return}
  const s=this.S,id=this.id,p=[].concat(s.p)[0];
  if(id=='root'){head('Main');T(TX_SET[s.it[this.cur]].n,40,205,84);if(this.cur>0||TX){tri(745,150,-1);R(713,160,64,26)}if(this.cur<2||TX)tri(745,345,1);g.restore();return}
  if(id=='freq'){head('Freq');T('G: '+v.freq0,8,180,66);T('C:'+v.freq1,846,180,66,'right');const f=String(v.freq2),d=String(v.freq3).padStart(3,'0');let x=8;if(this.ed){const wf=T(f,x,290,66);const w1=(g.measureText('.').width);if(this.cur==2)box(x-5,232,wf+10,70);T('.',x+wf,290,66);const wd=T(d,x+wf+w1,290,66);if(this.cur==3)box(x+wf+w1-3,232,wd+8,70);T('MHz',x+wf+w1+wd+20,290,66)}else T(f+'.'+d+' MHz',8,290,66);if(!this.ed)R(...[[8,196,110,6],[740,196,106,6],[8,306,390,6]][Math.min(2,this.cur)]);g.restore();return}
  if(id=='out'){head('RF Output',62);boxed(v.out0,430,270,110,'center');g.restore();return}
  if(id=='offs'){const n=v.offs0,t=(n>0?'+':'')+n;if(TX){head('Mic Offset');boxed(t+' dB',430,255,84,'center')}else{T('Audio',430,120,82,'center');boxed(`Offset: ${t}dB`,430,240,82,'center')}g.restore();return}
  if(id=='tone'){head('Tone Gen',74);s.f.forEach((f,i)=>{const y=270+i*110;T(f.l+':',10,y,74);const t=v[id+i]+(f.u||''),w=g.measureText(t).width;T(t,848,y,74,'right');if(i==this.cur)this.ed?box(840-w,y-66,w+14,80):R(10,y+12,200,6)});g.restore();return}
  if(id=='safe'){head('Safe Start',78);const st=TP?92:125;s.f.forEach((f,i)=>{const y=(TP?180:225)+i*st,z=TP?80:92;g.font=`500 ${z}px Arial,Helvetica,sans-serif`;const a=g.measureText(f.l+': ').width,b=g.measureText(v[id+i]).width,x=TP?430-(a+b)/2:44;T(f.l+': ',x,y,z);T(v[id+i],x+a,y,z);if(i==this.cur)this.ed?box(x+a-10,y-z*.84,b+20,z*1.08,8):box(x+a-10,y-z*.84,b+20,z*1.08,3)});g.restore();return}
  if(id=='bat'){const q=s.info[this.bp||0];if(q=='Charge'){head('Charge',70);T('85%',430,260,90,'center');tri(745,150,-1);R(713,160,64,26);tri(745,345,1);g.restore();return}
   if(q=='Battery'&&s.f){T('Battery',430,110,78,'center');boxed('Battery: '+v.bat0,430,225,78,'center');g.restore();return}return card({t:'Battery',p,lines:s.info,cur:this.bp||0,sel:1})}
  card({t:s.n,p,foot:`Words from the guide, p. ${p}. No picture.`,cur:this.cur,sel:!!(s.it||s.f),ed:this.ed,lines:s.it?s.it.map(i=>TX_SET[i].n):s.f?s.f.map((f,i)=>[f.l||s.n,v[id+i]]):id=='sl'?[this.slt?'The test runs: 0 to 5 bars':'Press O to start']:s.info||[s.what.split('. ')[0].replace(/\.$/,'')]})}
 lights(){const on=this.on;return{on,ov:this.ov,mu:this.mu,sw:on&&!this.mu,btn:{},led:on&&!TH?TP?{p:'g',a:this.ov?'r':'g'}:{p:this.ov||this.mu?'r':'g'}:{}}}
}
const TX_PANEL=bt=>`<div class="r">${bt('exit',EX,'Exit')+bt('enter',EN=='O'?'O':'enter','Enter')+bt('down','▼','Down')+bt('up','▲','Up')}</div>${TH?'':`<div class="leds"><span><i data-l="p"></i>Power</span>${TP?'<span><i data-l="a"></i>Audio</span>':''}</div>`}`;
const TX_EXTRA=S=>[['power',HX?(S.on?'Hold X: off':'Hold X: on'):S.on?'Power switch':'Switch on',!S.on],['safe',`Switch on with ${HX?'∧':EX} held (Safe Start)`],...(HX?[]:[['lk','Switch on with ∧ held (lock)']]),['sync','Press SYNC on the receiver, windows in line'],['ov',S.ov?'Normal sound level':'Sound too loud',S.ov]];
const TX_TASKS=[
 {n:'Sync with a receiver',p:pg(14,15,11,13,14,20),s:[['On the receiver, choose a channel and a free frequency. Then press SYNC there, with both windows in line (button below the display).',S=>!!S.ev.sync]]},
 {n:'Set the frequency to 472.700 MHz',p:pg(15,16,12,14,15,20),s:[[`Press ${EN}, choose Radio, then Freq.`,S=>S.id=='freq'],[`Go down to MHz, press ${EN} and choose 472.`,S=>S.vals.freq2==472],[`Press ${EN} until it is saved.`,S=>S.vals.freq2==472&&!S.ed&&!!S.ev['save:freq']]]},
 {n:'Mute the radio signal',p:pg(16,16,13,15,15,21),s:[['Choose Radio, then Output.',S=>S.id=='out'],['Choose Mute and save.',S=>S.vals.out0=='Mute'&&!S.ed]]},
 {n:'Lock everything and unlock it again',p:pg(7,8,11,7,9,20),s:[['Choose Utilities, then Locks.',S=>S.id=='locks'],['Choose All and save.',S=>S.vals.locks0=='All'&&!S.ed],[`${TP?'Press O':`Press ${EN} twice`}, choose None and press ${EN}.`,S=>!!S.ev.unlock]]},
 {n:'Start without disturbing others',p:pg(16,17,13,15,16,22),s:[[`Switch on with ${HX?'∧':EX} held (button below the display).`,S=>S.id=='safe'],['Check that RF is on Mute.',S=>S.vals.safe0=='Mute'&&S.id=='safe']]}];
if(TM1)[12,13,13,7,14].forEach((p,i)=>TX_TASKS[i].p=p);
