// Menus of the Shure QLX-D transmitters. TM = 'QLXD1' | 'QLXD2', set by the page. Every screen is drawn after the pictures in the guide (p. 19 to 21).
const TX=false,TB=TM=='QLXD1',TH=!TB,EN='enter',EX='menu';
const TX_SET={
 group:{n:'group',p:21,what:'Chooses the group. Only some models have groups.',use:'Use the arrows, then press enter.'},
 chan:{n:'channel',p:21,what:'Chooses the channel.',use:'Use the arrows, then press enter.'},
 freq:{n:'frequency',p:21,what:'Sets the frequency by hand.',use:'Use the arrows, then press enter. Hold an arrow to go faster.'},
 lock:{n:'lock',p:21,what:'Locks the buttons and the power switch.',use:'Use the arrows, then press enter.',o:['On','OFF']},
 pow:{n:'rf power',p:21,what:'Sets the transmit power.',use:'Lo is 1 mW, Hi is 10 mW. Use Lo when the receiver is close.',o:['Lo','Hi']},
 offs:{n:'mic offset',p:[21,32],what:'Matches the level of two transmitters that share a receiver. From 0 to 21 dB, in steps of 3 dB.',use:'You hear the change at once. With one transmitter, keep it at 0 dB.'},
 aa:{n:'battery type',p:[21,24],what:'Tells the transmitter which AA batteries you use, so that the battery symbol is right.',use:'AL is alkaline, nH is nickel metal hydride, Li is lithium. This screen does not show with a Shure battery.',o:['AL','nH','Li']}};
const TQ_AA=['AL','nH','Li'];
class TxSim{
 constructor(){this.ev={};this.hello='The home screen. The arrows choose what it shows. Press menu for the menus.';Object.assign(this,{on:1,id:null,t:null,st:0,h:0,bl:1,flash:0,bat:0,group:2,chan:TB?3:1,freq:780.2,lock:0,pow:1,offs:0,aa:0,enc:0});this.say=this.hello}
 get S(){return TX_SET[this.id]}
 get blinks(){return this.on&&(this.flash||this.t!=null)}
 tick(){this.bl=this.bl?0:1;if(this.flash)this.flash--}
 home(s){this.id=null;this.t=null;this.st=0;this.say=s||this.hello}
 enter(id){this.id=id;this.t=null;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what} ${s.use} (p. ${[].concat(s.p).slice(-1)[0]})`}
 open(go){this.on=1;this.lock=0;if(!TX_SET[go])return this.home();if(go=='aa')this.bat=1;this.enter(go)}
 press(a){
  if(a=='power'){if(this.on&&this.lock){this.flash=4;this.say='The transmitter is locked. The lock on the display flashes. Hold menu to unlock.';return}this.on=this.on?0:1;this.home(this.on?'':'The transmitter is off.');return}
  if(a=='bat'){this.bat=this.bat?0:1;if(this.id=='aa')this.home();if(this.bat&&this.h==2)this.h=0;this.say=this.bat?'Two AA batteries. The menu now has battery type, and the hours no longer show.':'A Shure battery. The home screen can show the hours and minutes left.';return}
  if(!this.on){this.say='The transmitter is off. Use the power switch.';return}
  if(a=='sync'){this.home();this.ev.sync=1;this.say='The infrared light on the receiver stays on, and its display shows good. Both now use the same frequency.';return}
  if(a=='hold'){if(!this.lock){this.home();return}this.id='lock';this.t=0;this.st=1;this.say='The display shows OFF and the open lock. Press enter to unlock.';return}
  if(this.lock&&!this.st){this.flash=4;this.say='The buttons are locked. The lock on the display flashes. Hold menu to unlock.';return}
  const d=a=='up'?1:a=='down'?-1:0,cl=(v,l,h)=>Math.max(l,Math.min(h,v)),L=['group','chan','freq','lock','pow','offs',...(this.bat?['aa']:[])],id=this.id;
  if(!id){if(a=='menu')return this.enter('group');if(d){const n=this.bat?2:3;this.h=(this.h+d+n)%n;this.ev['h'+this.h]=1;this.say='The home screen shows '+['the group and channel','the frequency','the hours and minutes left'][this.h]+'.'}return}
  if(a=='menu'){if(this.st)return this.home();const i=L.indexOf(id);if(id=='offs')this.t=null;return i+1<L.length?this.enter(L[i+1]):this.home()}
  if(d){const v=this.t??this[id];this.t=id=='group'||id=='chan'?cl(v+d,1,99):id=='freq'?+cl(v+d*.025,470,937.5).toFixed(3):id=='offs'?cl(v+d*3,0,21):id=='aa'?cl(v+d,0,2):v?0:1;if(id=='offs')this[id]=this.t;
   this.say=({group:'Group '+this.t,chan:'Channel '+this.t,freq:this.t.toFixed(3)+' MHz',lock:this.t?'On: locked':'OFF: not locked',pow:this.t?'Hi: 10 mW':'Lo: 1 mW',offs:'+'+this.t+' dB. You hear it at once',aa:['Alkaline','Nickel metal hydride','Lithium'][this.t]})[id]+'. Press enter to save.';return}
  if(a=='enter'){const ch=this.t!=null;if(ch)this[id]=this.t;this.t=null;this.ev['save:'+id]=1;if(id=='lock'){this.ev[this.lock?'lk':'un']=1;return this.home(this.lock?'Locked. The lock shows on the display. To unlock, hold menu.':'Not locked.')}this.say='Saved.'+(/group|chan|freq/.test(id)?' Set the receiver to the same.':'')}}
 // 1000 x 490 points for the window of the display
 draw(g,W,H){const bg=this.on?'#f3f6f6':'#8f9a9c',fg='#1b1d20';g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;g.save();g.scale(W/1000,H/490);g.fillStyle=g.strokeStyle=fg;
  const id=this.id,b=this.t==null||this.bl,X=[62,197,332,516,651,786],D=(t,i)=>b&&[...String(t)].forEach((c,j)=>QX(g,c,X[i+j],196,112,176,0,{s:17})),L=(t,x,y,s=52)=>QT(g,t,x,y,s),bat=()=>QBAT(g,76,52,316,126,5),fr=v=>{const [p,q]=v.toFixed(3).split('.');if(!b)return;D(p,0);D(q,3);g.fillRect(470,352,20,20)},gc=(q,c,bq=1,bc=1)=>{if(bq)QX(g,String(q).padStart(2).slice(-2),X[1],196,112,176,135,{s:17});if(bc)QX(g,String(c).padStart(2).slice(-2),X[3],196,112,176,135,{s:17});L('group',256,446);L('channel',500,446)};
  const lk=(o)=>QLOCK(g,846,52,84,92,o,bg);
  if(!id){bat();if(this.lock&&!(this.flash&&!this.bl))lk(0);if(this.enc)QKEY(g,60,428,130);if(this.h==0)gc(this.group,this.chan);if(this.h==1){fr(this.freq);L('MHz',790,446)}if(this.h==2){D('8',2);D('30',3);for(const y of [246,322])g.fillRect(476,y,18,18)}}
  const v=this.t??this[id];
  if(id=='group')gc(v,this.chan,b,1);if(id=='chan')gc(this.group,v,1,b);
  if(id=='freq'){fr(v);L('MHz',790,446)}
  if(id=='lock'){lk(!v);if(v){D('ON',0)}else D('OFF',0)}
  if(id=='pow'){L('rf power',490,116);D(v?'Hi':'Lo',3)}
  if(id=='offs'){L('mic offset',468,172);L('dB',862,172,46);if(b){L('+',472,310,64);v>9?D(v,3):D(v,3)}}
  if(id=='aa'){bat();D(TQ_AA[v],0)}
  g.restore()}
 lights(){const on=this.on;return{on,mu:0,sw:on,btn:{},led:on?{p:'g'}:{}}}
}
const TX_PANEL=bt=>`<div class="r">${bt('menu','menu','Menu')+bt('enter','enter','Enter')+bt('down','▼','Down')+bt('up','▲','Up')}</div>${TB?'<div class="leds"><span><i data-l="p"></i>Power</span></div>':''}`;
const TX_EXTRA=S=>[['power',S.on?'Power switch':'Switch on',!S.on],['hold','Hold menu'],['bat',S.bat?'Use a Shure battery':'Use AA batteries'],['sync','Press sync on the receiver, windows in line']];
const TX_TASKS=[
 {n:'Sync with a receiver',p:29,s:[['Scan on the receiver. Then press sync there, with both windows in line (button below the display).',S=>!!S.ev.sync]]},
 {n:'Raise a soft microphone by 6 dB',p:32,s:[['Press menu until mic offset shows.',S=>S.id=='offs'],['Choose +6 and press enter.',S=>S.offs==6&&S.t==null]]},
 {n:'Set the transmit power to Lo',p:32,s:[['Press menu until rf power shows.',S=>S.id=='pow'],['Choose Lo and press enter.',S=>!S.pow&&S.t==null]]},
 {n:'Lock the transmitter and unlock it again',p:23,s:[['Press menu until the lock shows.',S=>S.id=='lock'],['Choose On and press enter.',S=>!!S.lock],['Hold menu (button below the display) until OFF shows, then press enter.',S=>!S.lock&&!!S.ev.un]]},
 {n:'Use lithium AA batteries',p:24,s:[['Put in AA batteries (button below the display).',S=>!!S.bat],['Press menu until the battery and AL show.',S=>S.id=='aa'],['Choose Li and press enter.',S=>S.aa==2&&S.t==null]]},
 {n:'Show the frequency on the home screen',p:19,s:[['Press an arrow on the home screen until MHz shows.',S=>!S.id&&S.h==1&&!!S.ev.h1]]}];
