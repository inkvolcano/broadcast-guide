// Menus of the Shure SLX-D and SLX-D+ transmitters. TM = 'SLXD1+' | 'SLXD2+' | 'SLXD3+' | 'SLXD1' | 'SLXD2' | 'SLXD3', set by the page.
// The home screens with frequency and with the large name are drawn like Shure's product photos. All other screens are cards with the words of the guide.
const SP=/\+$/.test(TM),TB=/1\+?$/.test(TM),TH=/2\+?$/.test(TM),TP=/3\+?$/.test(TM),pg=(a,b)=>SP?a:b,ONE=(o,x={})=>[{l:'',o,...x}];
const LKS=SP?['Unlock','Menu Only','Menu & Power']:['Menu Only','Menu & Power'],LKD={Unlock:'Nothing is locked.','Menu Only':'The menus are locked.','Menu & Power':'The menus and the power switch are locked.'};
const SX_L={
 locks:{n:'Lock Type',p:pg([10,23],22),what:'Chooses what Auto Lock locks.',use:'Then switch Auto Lock on.',f:ONE(LKS,{v:'Menu Only',d:LKS.map(k=>LKD[k])})},
 auto:{n:'Auto Lock',p:pg([10,23],22),what:'Locks the controls when you go back to the home screen.',use:'To unlock, press enter, then menu.',f:ONE(['Off','On'],{d:['The controls stay open.','The controls lock when you go back to the home screen.']})}};
const TX_SET={
 offs:{n:'Mic Offset',p:pg(10,21),what:'Matches the level of two transmitters on one receiver.',use:'Raise it on the softest one.',f:[{l:'',v:0,min:0,max:21,step:3,sg:1,u:' dB'}]},
 power:{n:'RF Power',p:pg(10,21),what:'Sets the transmit power.',use:'Choose 1 mW when the transmitter is close to the receiver.',f:ONE(TP?['1 mW','10 mW','30 mW']:['1 mW','10 mW'],{v:'10 mW'})},
 hpf:{n:'High Pass',p:pg(10,21),what:'Takes away low rumble.',f:ONE(['Off','On'])},
 bat:{n:'Battery',p:pg(10,[21,22]),what:'Tells the transmitter which AA batteries you use, so that the battery symbol is right.',use:'You can only choose it with AA batteries in the transmitter.',f:ONE(['Alkaline','NiMH','Lithium'])},
 ...(SP?{locks:SX_L.locks,auto:SX_L.auto}:{auto:SX_L.auto,locks:SX_L.locks}),
 ...(TP?{phan:{n:'Phantom Power',p:pg(10,22),what:'Gives power to a condenser microphone.',use:'Choose what the microphone needs.',f:ONE(['Off','+12 V','+48 V'])},
 pad:{n:'Pad/Boost',p:pg(10,22),what:'Turns the input down for a loud source, or up for a soft one.',f:ONE(['-12 dB','Off','+12 dB'],{v:'Off',d:['Pad: for a loud source.','For normal sources.','Boost: for a soft source.']})}}:{}),
 about:{n:'About',p:pg(10,22),what:'Shows details of the transmitter.',info:['Firmware','Hardware','Band']}};
const SX_O=Object.keys(TX_SET),SX_H=SP?['the frequency and the name','the name in large letters']:['the name, group and channel, and battery','the name, frequency and battery','the name, battery, and group and channel','the name and battery'];
class TxSim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:TX_SET,hello:'The home screen. enter changes what it shows, menu goes to the settings.'});Object.assign(this,{h:SP?(TP?1:0):1,lk:0,ua:0,aa:0})}
 enter(id){this.path=[id];this.cur=0;this.ed=0;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p)[0]})`}
 home(){this.path=[];this.ed=0;this.old=null;this.ua=0;if(this.vals.auto0=='On'&&this.vals.locks0!='Unlock'){this.lk=1;this.ev.lock=1;this.say='The controls are locked now. To unlock, press enter, then menu.'}else this.say=this.c.hello}
 open(go){this.on=1;this.lk=0;this.ua=0;this.ed=0;this.old=null;if(go=='bat')this.aa=1;if(TX_SET[go])this.enter(go);else{this.path=[];this.say=this.c.hello}}
 press(a){
  if(a=='power'){if(!this.on){this.on=1;this.path=[];this.say=this.c.hello;return}if(this.lk&&this.vals.locks0=='Menu & Power'){this.say='The power switch is locked. To unlock, press enter, then menu.';return}this.on=0;this.path=[];this.ed=0;this.old=null;this.ua=0;this.say='The transmitter is off.';return}
  if(a=='aa'){this.aa=this.aa?0:1;this.say=this.aa?'Two AA batteries are in. You can now choose the type in the Battery menu.':'The Shure SB903 is in. The home screen shows the time left.';return}
  if(!this.on){this.say='The transmitter is off. Use the power switch.';return}
  if(a=='sync'){this.path=[];this.ed=0;this.old=null;this.ev.sync=1;this.say='The sync light on the receiver stays on when both windows are in line. The transmitter gets its frequency.';return}
  if(!this.path.length){
   if(a=='enter'){this.h=(this.h+1)%SX_H.length;this.ev['h'+this.h]=1;this.ua=this.lk;this.say='The home screen shows '+SX_H[this.h]+'.'+(this.lk?' Now press menu to unlock.':'');return}
   if(a=='menu'){if(this.lk){if(this.ua){this.lk=0;this.ua=0;this.ev.unlock=1;this.say='Unlocked. To keep it open, switch Auto Lock off.'}else this.say='The controls are locked. Press enter, then menu.';return}this.enter(SX_O[0])}return}
  const id=this.id,s=this.S,f=s.f?.[0],k=id+'0';
  if(a=='menu'){if(this.ed){const v=this.vals[k],n=f.o?f.o[(f.o.indexOf(v)+1)%f.o.length]:v+f.step>f.max?f.min:v+f.step;this.vals[k]=n;this.say=f.d?f.d[f.o.indexOf(n)]:'Press enter to save.';return}
   const i=SX_O.indexOf(id)+1;return i<SX_O.length?this.enter(SX_O[i]):this.home()}
  if(a=='enter'){if(!f){this.say=s.what;return}if(id=='bat'&&!this.aa){this.say='You can’t choose this with a Shure battery in the transmitter.';return}
   if(!this.ed){this.ed=1;this.old={...this.vals};this.say='Press menu to change it, and enter to save.';return}
   this.ed=0;this.old=null;this.ev['save:'+id]=1;this.say=id=='auto'&&this.vals.auto0=='On'?'Saved. Go on with menu: the controls lock at the home screen.':'Saved.'}}
 draw(g,W,H){const bg='#04070b',fg='#a9dcff';g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;const v=this.vals;
  const card=q=>this.card(g,W,H,{bg,fg,...q});
  if(this.path.length){const s=this.S,id=this.id,p=[].concat(s.p)[0];return card({t:s.n,p,foot:id=='bat'&&!this.aa?'Not selectable with a Shure battery.':`Words from the guide, p. ${p}. No picture.`,cur:0,sel:!!s.f&&!(id=='bat'&&!this.aa),ed:this.ed,lines:s.f?[[s.n,(s.f[0].sg&&v[id+'0']>0?'+':'')+v[id+'0']+(s.f[0].u||'')]]:s.info})}
  if(!SP&&this.h!=1)return card({t:'Home screen '+(this.h+1),p:21,lines:['Channel name',...[['Group and channel','Battery icon'],0,['Battery icon','Group and channel'],['Battery icon']][this.h]],foot:'Words from the guide, p. 21. No picture.'});
  // 128 x 96 dots, like the display in the photos
  g.save();g.scale(W/128,H/96);g.fillStyle=fg;const R=(x,y,w,h)=>g.fillRect(x,y,w,h),px=(t,x,y,w,h,b)=>{for(let i=0;i<=(b||0);i++)PIX(g,t,x+i*.9,y,1,{w,h,sp:1.1})},mid=(t,y,w,h,b)=>px(t,64-PIX.w(t,w,1.1)/2,y,w,h,b);
  if(SP){for(const [x,y,d] of [[14,5,1],[6,13,-1]]){R(d>0?x-4:x,y,5,1.4);R(x,d>0?y:y-4,1.4,5)}for(let i=0;i<6;i++)R(7+i*1.25,12.4-i*1.25,1.4,1.4)}
  if(this.lk){R(114,8,9,7);R(115.4,4.5,1.4,4);R(120.2,4.5,1.4,4);R(116,3.4,5,1.4)}
  if(SP&&this.h==1)mid('SHURE1',30,2.35,2.9,1);else{mid('Shure1',4,1.35,1.75);mid('481.750',33,2,2.5,.5)}
  g.lineWidth=1.6;g.strokeStyle=fg;g.strokeRect(38,70,50,18);R(89,75,2.4,8);if(!this.aa)mid(TP?'7:54':'7:27',73,1.5,1.7);
  g.restore()}
 lights(){const on=this.on;return{on,sw:on,btn:{},led:on?{p:'g'}:{}}}
}
const TX_PANEL=bt=>`<div class="r">${bt('menu','menu','Menu')+bt('enter','enter','Enter')}</div><div class="leds"><span><i data-l="p"></i>Power</span></div>`;
const TX_EXTRA=S=>[['power',S.on?'Power switch':'Switch on',!S.on],['sync','Press Sync on the receiver, windows in line'],['aa',S.aa?'Put in the Shure battery':'Put in AA batteries',S.aa]];
const TX_TASKS=[
 {n:'Link with a receiver',p:pg(19,29),s:[['Press Sync on the receiver, with both windows in line (button below the display).',S=>!!S.ev.sync]]},
 {n:'Set the transmit power to 1 mW',p:pg(10,21),s:[['Press menu until you see RF Power.',S=>S.id=='power'],['Press enter, then menu to choose 1 mW.',S=>S.vals.power0=='1 mW'],['Press enter to save.',S=>S.vals.power0=='1 mW'&&!S.ed]]},
 {n:'Raise a soft microphone by 6 dB',p:pg(10,21),s:[['Press menu until you see Mic Offset.',S=>S.id=='offs'],['Press enter, choose +6 dB with menu and save.',S=>S.vals.offs0==6&&!S.ed]]},
 {n:'Lock the controls and unlock them',p:pg(23,22),s:[['Go to Auto Lock.',S=>S.id=='auto'],['Press enter, then menu for On. Save with enter.',S=>S.vals.auto0=='On'&&!S.ed],['Press menu until the home screen is back.',S=>!!S.ev.lock],['Press enter, then menu.',S=>!!S.ev.unlock]]},
 ...(TP?[{n:'Switch 48 V phantom power on',p:pg(10,22),s:[['Press menu until you see Phantom Power.',S=>S.id=='phan'],['Choose +48 V and save.',S=>S.vals.phan0=='+48 V'&&!S.ed]]}]:[{n:'Show something else on the home screen',p:pg(9,21),s:[['Press enter on the home screen.',S=>!!(S.ev.h0||S.ev.h1||S.ev.h2||S.ev.h3)]]}])];
