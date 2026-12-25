// Menus of the Shure ULX-D transmitters. TM = 'ULXD1' | 'ULXD2', set by the page.
// Drawn like the pictures in the guide: the three home screens (p. 15 and 16) and RF MUTED (p. 12). All other screens are cards with the words of the guide. The guide has no list of all menus, so only the items it names are here.
const TX=false,TB=TM=='ULXD1',TH=!TB,EN='enter',EX='exit',ONE=(o,x={})=>[{l:'',o,...x}];
const TX_SET={
 root:{n:'Main menu',p:TB?21:18,what:'The menus of the transmitter.',it:[...(TB?['pad']:[]),'util']},
 ...(TB?{pad:{n:'INPUT PAD',p:[21,15],what:'Turns the input down by 12 dB, for a loud source.',use:'First set MIC.OFFSET to 0 dB and try a lower gain on the receiver.',f:ONE(['0 dB','-12 dB'],{d:['The input is not turned down.','The input is turned down by 12 dB. The home screen shows a small box with a minus.']})}}:{}),
 util:{n:'UTILITY',p:[12,18],what:'Offset, mute mode, locks and battery.',it:['offs','mute','locks','bat']},
 offs:{n:'MIC.OFFSET',p:12,what:'Matches the level of transmitters that share a receiver channel.',use:'Raise it on the softest transmitter. For normal level changes, use the gain of the receiver.',f:[{l:'',v:0,min:0,max:21,step:3,sg:1,u:' dB'}]},
 mute:{n:'MUTE MODE',p:12,what:'Turns the power switch into a mute switch for the sound.',use:'Set it to OFF to use the power switch as normal.',f:ONE(['OFF','ON'],{d:['The power switch works as normal.','The power switch mutes the sound. The radio signal stays on.']})},
 locks:{n:'LOCK',p:18,what:'Locks the menus or the power switch.',use:'To unlock the menus, press enter four times.',f:[{l:'MENU',o:['Unlocked','Locked'],d:['The menus are open.','All menus are locked.']},{l:'POWER',o:['Unlocked','Locked'],d:['The power switch works.','The power switch is locked.']}]},
 bat:{n:'BATTERY',p:[18,19],what:'Battery type and state.',it:['aa','stats']},
 aa:{n:'SET.AA.TYPE',p:18,what:'Tells the transmitter which AA batteries you use, so that the battery symbol is right.',f:ONE(['Alkaline','NiMH','Lithium'])},
 stats:{n:'BATT. STATS',p:19,what:'Shows the state of a Shure battery.',info:['HEALTH','CHARGE','CYCLES','TEMP']}
};
const UX_ST=['Condition, compared with a new battery.','How full it is.','How many times it was charged.','Temperature in Celsius and Fahrenheit.'];
class TxSim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:TX_SET,hello:'The home screen. The arrows choose what it shows.'});Object.assign(this,{h:TB?1:2,rm:0,mu:0,un:0,bp:0,key:0,wait:0})}
 get mL(){return this.vals.locks0=='Locked'}get pL(){return this.vals.locks1=='Locked'}
 enter(id){this.path.push(id);this.cur=0;this.ed=0;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p)[0]})`}
 open(go){this.on=1;this.path=[];this.ed=0;this.old=null;this.un=0;this.wait=0;if(go=='rf'){this.rm=1;this.say='RF MUTED: the transmitter is on, but sends no radio signal. Switch off and on to undo it.';return}if(go=='home'||!TX_SET[go]){this.say=this.c.hello;return}const p=this.chain(go);this.path=p.slice(0,-1);this.enter(go)}
 off(){if(this.pL){this.say='The power switch is locked. The light is amber.';return 1}this.on=0;this.path=[];this.ed=0;this.old=null;this.mu=0;this.rm=0;this.un=0;this.say='The transmitter is off.'}
 press(a){
  if(a=='power'){if(!this.on){this.on=1;this.path=[];this.rm=0;this.say=this.c.hello;return}if(this.vals.mute0=='ON'){this.mu=this.mu?0:1;this.ev.mu=1;this.say=this.mu?'AUDIO MUTED: the sound is off and the light is red. The radio signal stays on.':'The sound is on again. The light is green.';return}this.off();return}
  if(a=='safe'){if(this.on&&this.off())return;this.open('rf');this.ev.rf=1;return}
  if(a=='lk'){const w=this.mL&&this.pL;this.on=1;this.path=[];this.ed=0;this.old=null;this.rm=0;this.un=0;this.vals.locks0=this.vals.locks1=w?'Unlocked':'Locked';this.ev[w?'qu':'ql']=1;this.say=w?'Unlocked: the power switch and the menus work again.':'Locked: the power switch and the menus. To unlock, switch off, hold ▲ and switch on.';return}
  if(!this.on){this.say='The transmitter is off. Use the power switch.';return}
  if(a=='sync'){this.path=[];this.ed=0;this.old=null;this.ev.sync=1;this.say='The infrared window on the receiver turns red, then the receiver shows SYNC SUCCESS! Both now use the same frequency.';return}
  if(!this.path.length){
   if(a=='enter'){if(this.mL){this.un++;this.say=['','Press enter again: LOCK.','Press enter again: MENU UNLOCK.','Press enter once more to unlock.'][this.un]||'';if(this.un>3){this.un=0;this.vals.locks0='Unlocked';this.ev.unlock=1;this.say='The menus are unlocked.'}return}return this.enter('root')}
   if(a=='exit'){this.un=0;this.say=this.mL?'The menus are still locked.':this.c.hello;return}
   if(a=='up'||a=='down'){this.un=0;this.h=(this.h+(a=='down'?1:2))%3;this.ev['h'+this.h]=1;this.say='The top line shows '+['the channel name','the group and channel','the frequency'][this.h]+'.'}return}
  const s=this.S,F=s.f||[],id=this.id,k=id+this.cur;
  if(a=='exit'){if(this.old){this.vals=this.old;this.old=null;this.ed=0;this.say='Cancelled. The old value is back.';return}const was=this.path.pop();this.cur=Math.max(0,this.S?.it?.indexOf(was)??0);this.say=this.S?this.S.n+'.':this.mL?'The menus are now locked. To unlock, press enter four times.':this.c.hello;return}
  if(a=='enter'){if(s.it)return this.enter(s.it[this.cur]);const f=F[this.cur];if(!f){this.say=s.what;return}
   if(!this.ed){this.ed=1;this.old={...this.vals};this.say='Change it with the arrows. enter saves, exit cancels.';return}
   this.ed=0;this.old=null;this.ev['save:'+id]=1;this.say='Saved.';if(id=='mute')this.mu=0;if(id=='locks'&&this.cur==0&&this.mL){this.path=[];this.say='The menus are locked. To unlock, press enter four times.'}return}
  if(a=='up'||a=='down'){const d=a=='up'?1:-1;
   if(this.ed){const f=F[this.cur],v=this.vals[k],n=f.o?f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(v)+d))]:Math.max(f.min,Math.min(f.max,v+d*f.step));this.vals[k]=n;if(f.d)this.say=f.d[f.o.indexOf(n)];return}
   if(id=='stats'){this.bp=Math.max(0,Math.min(3,this.bp-d));this.say=s.info[this.bp]+': '+UX_ST[this.bp];return}
   const n=s.it?s.it.length:F.length;if(!n)return;this.cur=Math.max(0,Math.min(n-1,this.cur-d));if(s.it){const q=TX_SET[s.it[this.cur]];this.say=q.n+': '+q.what}else if(F.length>1)this.say=F[this.cur].l+'.'}}
 draw(g,W,H){const bg=!this.on?'#8f9a9c':'#f1f5f8',fg='#1c1d2c';g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;const v=this.vals;
  // one dot of the guide's pictures: the display is 128 dots wide and about 70 high
  g.save();g.scale(W/132,H/70);g.translate(2,2);g.fillStyle=fg;const R=(x,y,w,h,c=fg)=>{g.fillStyle=c;g.fillRect(x,y,w,h);g.fillStyle=fg},px=(t,x,y,o)=>PIX(g,t,x,y,1,o),
   big=(t,x,y,w=2,h=2.6)=>{px(t,x,y,{w,h});return px(t,x+.9,y,{w,h})},lock=(x,y)=>{R(x,y+4,7,8);R(x+1,y+1,1,3);R(x+5,y+1,1,3);R(x+2,y,3,1);R(x+3,y+6,1,3,bg);R(x+2,y+6,3,1,bg)},
   mhz=()=>px(v.f||'470.150 MHz',0,22,{w:1.15,h:1.5}),bat=x=>{R(x,38,50,24);R(x+3,41,44,18,bg);R(x+50,44,3,12);px('7:50',x+5,43,{w:1.75,h:2});px('7:50',x+5.8,43,{w:1.75,h:2})},
   low=(pad)=>{if(this.pL)lock(0,45);bat(12);if(this.mL)lock(68,45);px('10mW',pad?98:80,pad?38:46,{w:1.15,h:1.5});};
  const card=q=>{g.restore();this.card(g,W,H,{bg,fg,...q})};
  if(!this.path.length){
   if(this.un)return card({t:['','UTILITY','LOCK','MENU UNLOCK'][this.un],p:18,lines:['Press enter '+(4-this.un)+(this.un<3?' more times':' more time')],foot:'Words from the guide, p. 18. No picture.'});
   if(this.mu)return card({t:'AUDIO MUTED',p:12,lines:['The sound is off.','The radio signal stays on.'],foot:'Words from the guide, p. 12. No picture.'});
   if(this.rm){big('G:01 CH:01',0,0);mhz();R(-2,36,132,36);g.fillStyle=bg;px('RF MUTED',16,43,{w:2,h:2.6});px('RF MUTED',16.9,43,{w:2,h:2.6});g.restore();return}
   const pad=v.pad0=='-12 dB',of=v.offs0,mw=80;
   if(this.h==0){big('CHAN NAME',0,0,2,2.7);mhz()}
   if(this.h==1){big('G:01 CH:01',0,0);mhz()}
   if(this.h==2){const w=big('470.150',0,0,2.05,2.6);px('MHz',w+5,7,{w:1.2,h:1.6});px('G:01  CH:01',0,22,{w:1.1,h:1.4})}
   if(this.pL)lock(0,45);bat(12);if(this.mL)lock(68,45);
   if(this.h==1){if(pad){R(115,23,12,11);R(116,24,10,9,bg);R(118.5,28,5,1.4)}px('10mW',98,38,{w:1.15,h:1.5});if(of)px(of+'dB',of>9?98:105,52,{w:1.15,h:1.5})}else px('10mW',mw+(this.mL?0:0),46,{w:1.4,h:1.6});
   g.restore();return}
  const s=this.S,id=this.id,p=[].concat(s.p)[0];
  card({t:s.n,p,foot:id=='root'?'The guide names no other items. No picture.':`Words from the guide, p. ${p}. No picture.`,cur:id=='stats'?this.bp:this.cur,sel:!!(s.it||s.f||id=='stats'),ed:this.ed,lines:s.it?s.it.map(i=>TX_SET[i].n):s.f?s.f.map((f,i)=>[f.l||s.n,(f.sg&&v[id+i]>0?'+':'')+v[id+i]+(f.u||'')]):s.info})}
 lights(){const on=this.on;return{on,mu:this.mu,sw:on&&!this.mu,btn:{},led:on?{p:this.mu?'r':this.pL?'a':'g'}:{}}}
}
const TX_PANEL=bt=>`<div class="r">${bt('exit','exit','Exit')+bt('enter','enter','Enter')+bt('down','▼','Down')+bt('up','▲','Up')}</div>${TB?'<div class="leds"><span><i data-l="p"></i>Power</span></div>':''}`;
const TX_EXTRA=S=>[['power',S.on?'Power switch':'Switch on',!S.on],['safe','Switch on with exit held (RF mute)'],['lk','Switch on with ▲ held (lock)'],['sync','Press sync on the receiver, windows in line']];
const TX_TASKS=[
 {n:'Sync with a receiver',p:22,s:[['On the receiver, scan for a free channel. Then press sync there, with both windows in line (button below the display).',S=>!!S.ev.sync]]},
 {n:'Raise a soft microphone by 6 dB',p:12,s:[['Press enter, choose UTILITY, then MIC.OFFSET.',S=>S.id=='offs'],['Press enter, choose +6 dB and press enter.',S=>S.vals.offs0==6&&!S.ed]]},
 {n:'Use the power switch as a mute switch',p:12,s:[['Choose UTILITY, then MUTE MODE.',S=>S.id=='mute'],['Set it to ON and save.',S=>S.vals.mute0=='ON'&&!S.ed],['Use the power switch (button below the display).',S=>!!S.ev.mu]]},
 {n:'Lock the menus and unlock them again',p:18,s:[['Choose UTILITY, then LOCK.',S=>S.id=='locks'],['Set MENU to Locked and save.',S=>S.vals.locks0=='Locked'&&!S.ed],['Press enter four times.',S=>!!S.ev.unlock]]},
 {n:'Start without disturbing others',p:12,s:[['Switch on with exit held (button below the display).',S=>!!S.ev.rf],['The display shows RF MUTED. Switch off and on again.',S=>S.on&&!S.rm]]}];
