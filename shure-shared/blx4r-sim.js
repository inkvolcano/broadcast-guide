// Shure BLX4R rack receiver: display, light and buttons as its guide describes them (version 7.1, 2024-C, p. 6, 7, 9 to 14, 17). Needs blx-sim.js.
const BLR_SET={home:{n:'Read the display',p:7,what:'Large: group (letter) and channel (number). Right: the bars for reception (rf) and sound (audio). Top: the TV channel, and which antenna is in use.',use:'OL means too strong.'},
 scan:{n:'Group scan',p:[6,9],what:'Press the group button once. The receiver looks for the best group and channel by itself.',use:'Switch off your transmitters first, and switch on other wireless equipment. Press group again to stop the scan.'},
 cscan:{n:'Channel scan',p:6,what:'Press the channel button once. The receiver looks for a free channel in the same group.'},
 man:{n:'Choose the group yourself',p:11,what:'Hold the group button until the display flashes, press it again for the next group, and let go. The receiver then finds a free channel in that group.',use:'You need this when you add a second system: all systems use the same group.'},
 chan:{n:'Choose the channel yourself',p:11,what:'Hold the channel button until the display flashes and press it for the next channel.',use:'It is better to use the channel that the scan finds.'},
 lock:{n:'Lock the buttons',p:14,what:'Hold the group and channel buttons together until a lock flashes at the bottom left of the display. Do the same to unlock.',use:'A locked receiver also stays on.'}};
class BlrSim extends BlxSim{
 constructor(){super(1);this.s[0].c=4;this.bat=1;this.say='The receiver is on and shows group A, channel 4.'}
 open(go){super.open(go);const q=BLR_SET[go];if(!q)return;if(go=='lock')this.flash=10;this.say=q.n+'. '+q.what}
 press(a){const q=this.s[0],m=q.man;
  if(a=='bat'){this.bat=1-this.bat;this.ev.bat=1;this.say=this.bat?'Green light: the transmitter has more than 1 hour left.':'Red light: the transmitter has less than 1 hour left.';return}
  if(a=='c0'&&this.on&&!this.lock&&!m){this.set(q,q.g,1);this.ev.cscan=1;this.say=`The channel scan is ready: group ${BLX_L[q.g]}, channel 1.`;return}
  super.press(a);
  this.say=this.say.replace('The ready light is green.','The rf bars and the battery light come on.').replace('Green audio light: the level is good.','The audio bars move: the level is good.').replace('Red audio light: too loud.','The display shows OL: too loud.').replace('The display flashes quickly.','The lock flashes on the display.').replace('The receiver stays on. The display flashes.','The receiver stays on.').replace('Unlocked. The lock flashes on the display.','Unlocked. The lock is gone.')}
 // the display, drawn on 584 x 262 like the photo and the drawing on p. 7
 draw(g,W,H){const on=this.on,q=this.s[0],tx=q.tx==2;g.save();g.scale(W/584,H/262);g.fillStyle=on?'#cfd3d6':'#8d9396';g.fillRect(0,0,584,262);if(!on){g.restore();return}
  const I='#23273a';g.fillStyle=g.strokeStyle=I;const sg=(ch,x,y,w,h,t)=>{const S=BLX_SEG[ch],m=h/2,e=t*.9,P=(a,b)=>[x+a+(h-b)*.12,y+b],G={a:[[e,0],[w-e,0]],b:[[w,e],[w,m-e]],c:[[w,m+e],[w,h-e]],d:[[e,h],[w-e,h]],e:[[0,m+e],[0,h-e]],f:[[0,e],[0,m-e]],g:[[e,m],[w-e,m]]};g.lineWidth=t;for(const s of S){g.beginPath();g.moveTo(...P(...G[s][0]));g.lineTo(...P(...G[s][1]));g.stroke()}},tx_=(t,x,y,z,al='center',w=500)=>{g.font=`${w} ${z}px Barlow,Arial,sans-serif`;g.textAlign=al;g.fillText(t,x,y)};
  const hide=q.man&&this.bl;tx_('tv',14,34,26,'left',600);if(q.g==0&&q.c==4&&!q.man){sg(3,54,14,16,26,3);sg(4,78,14,16,26,3)}
  if(!hide){sg(BLX_L[q.g],96,84,50,88,8);if(q.man!='g')sg(q.c,188,84,50,88,8)}
  g.fillRect(12,206,560,3);tx_('group',112,238,26);tx_('channel',224,238,26);tx_('rf',420,238,26);tx_('audio',540,238,26);
  if(this.lock&&!(this.flash>0&&this.bl)){g.fillRect(16,226,26,20);g.lineWidth=4;g.beginPath();g.arc(29,226,8,Math.PI,0);g.stroke()}
  if(tx){const an=(x,t,tx)=>{g.lineWidth=3;g.beginPath();g.moveTo(x,50);g.lineTo(x,32);g.stroke();for(const r of [8,14]){g.beginPath();g.arc(x,36,r,Math.PI*1.22,Math.PI*1.78);g.stroke()}tx_(t,tx,50,24,'center',700)};an(350,'A',376);
   g.lineCap='round';g.lineWidth=14;[28,44,62,80,98].forEach((h,i)=>{const x=366+i*27;g.beginPath();g.moveTo(x,186);g.lineTo(x,186-h+14);g.stroke()});const n=q.au?4:0;g.lineWidth=11;for(let i=0;i<n;i++){g.beginPath();g.moveTo(530,186-i*20);g.lineTo(550,186-i*20);g.stroke()}if(q.au=='r'){g.beginPath();g.moveTo(522,106);g.lineTo(558,106);g.stroke();tx_('OL',540,88,28,'center',600)}g.lineCap='butt'}
  g.restore()}
 lights(){return{btn:{},led:{b:this.on&&this.s[0].tx==2?(this.bat?'g':'r'):''},on:this.on}}
}
const BLR_PANEL=bt=>`<div class="leds"><span><i data-l="b"></i>transmitter battery</span></div><div class="r">${bt('g0','group')+bt('c0','channel')+bt('gh0','Hold group')+bt('ch0','Hold channel')}</div><div class="r">${bt('both0','Hold group + channel')+bt('power','Hold power')}</div>`;
const BLR_EXTRA=S=>[...BLX_EXTRA(S),...(S.s[0].tx==2?[['bat',S.bat?'Battery almost empty':'New battery',!S.bat]]:[])];
const BLR_TASKS=[
 {n:'Connect a microphone',p:[9,10],s:[['Press group. The receiver finds a free channel.',S=>!!S.ev.scan],['Switch the transmitter on.',S=>!!S.ev.scan&&S.s[0].tx>0],['Set it to the same group and channel. The rf bars come on.',S=>S.s[0].tx==2],['Speak, and look at the audio bars.',S=>!!S.ev.talk]]},
 {n:'Choose group d yourself',p:11,s:[['Hold group until the display flashes.',S=>S.s[0].man=='g'],['Press group until you see d.',S=>S.s[0].g==3],['Let go. The receiver finds a channel.',S=>!!S.ev.man&&S.s[0].g==3]]},
 {n:'Lock the buttons',p:14,s:[['Hold group and channel together.',S=>!!S.ev.lock],['Unlock them the same way.',S=>!!S.ev.unlock]]}];
