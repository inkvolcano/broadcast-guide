// Shure BLX4 and BLX88 receivers: the displays, lights and buttons as the guide describes them (version 5.4, 2024-D, p. 6 and 10 to 14).
const BLX_L=['A','b','C','d','E','F'],BLX_SEG={A:'abcefg',b:'cdefg',C:'adef',d:'bcdeg',E:'adefg',F:'aefg',0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg'};
const BLX_SET={home:{n:'Ready to use',p:6,what:'The display shows the group (letter) and the channel (number). The ready light is green when the receiver gets the transmitter.'},
 scan:{n:'Group scan',p:[6,10],what:'Press the group button once. The receiver looks for the best group and channel by itself.',use:'Switch off your transmitters first, and switch on other wireless equipment. Press group again to stop the scan.'},
 man:{n:'Choose the group yourself',p:12,what:'Hold the group button until the display flashes, press it again for the next group, and let go. The receiver then finds a free channel in that group.',use:'You need this when you add a second system: all systems use the same group.'},
 chan:{n:'Choose the channel yourself',p:12,what:'Hold the channel button until the display flashes and press it for the next channel.',use:'It is better to use the channel that the scan finds.'},
 lock:{n:'Lock the buttons',p:12,what:'Hold the group and channel buttons together. The display flashes quickly. Do the same to unlock.',use:'A locked receiver also stays on.'}};
class BlxSim{
 constructor(n=1){Object.assign(this,{n,on:1,lock:0,bl:0,flash:0,ev:{},s:Array.from({length:n},(_,i)=>({g:0,c:i+1,man:'',tx:0,au:''})),say:'The receiver is on and shows group A, channel 1.'+(n>1?' The right side has channel 2.':'')})}
 get blinks(){return this.flash>0||this.s.some(q=>q.man)}
 nm(i){return this.n>1?(i?'right side: ':'left side: '):''}
 set(q,g,c){if(q.g!=g||q.c!=c){q.g=g;q.c=c;if(q.tx==2)q.tx=1;q.au=''}}
 tick(){this.bl=1-this.bl;if(this.flash>0)this.flash--}
 open(go){this.on=1;this.flash=0;this.s.forEach(q=>q.man='');if(go!='lock')this.lock=0;const q=BLX_SET[go];if(!q)return;if(go=='man')this.s[0].man='g';if(go=='chan')this.s[0].man='c';if(go=='scan')this.s.forEach((v,i)=>this.set(v,0,i+1));if(go=='lock'){this.lock=1;this.flash=10}this.say=q.n+'. '+q.what}
 press(a){const k=a.replace(/\d$/,''),i=/\d$/.test(a)?+a.slice(-1):0,q=this.s[i],L=BLX_L,at=()=>`${L[q.g]} ${q.c}`;
  if(k=='tx'){q.tx=q.tx?0:1;q.au='';this.say=q.tx?`The transmitter is on, but not on the same group and channel yet.`:'The transmitter is off.';return}
  if(k=='mt'){if(!q.tx){this.say='Switch the transmitter on first.';return}q.tx=2;this.ev['mt'+i]=1;this.say=this.on?`The transmitter is on group ${L[q.g]}, channel ${q.c} too. The ready light is green.`:'The transmitter is set.';return}
  if(k=='talk'||k=='loud'){if(q.tx!=2||!this.on){this.say='No sound yet. The receiver must be on, and the transmitter must be on the same group and channel.';return}q.au=k=='talk'?'g':'r';this.ev[k]=1;this.say=k=='talk'?'Green audio light: the level is good.':'Red audio light: too loud. Lower the gain on the transmitter.';return}
  if(a=='power'){if(this.on&&this.lock){this.flash=8;this.say='The buttons are locked, so the receiver stays on. The display flashes.';return}this.on=1-this.on;this.flash=0;this.s.forEach(v=>v.man='');this.say=this.on?'The receiver is on.':'You held the power button. The receiver is off.';return}
  if(!this.on){this.say='The receiver is off. Hold the power button to switch it on.';return}
  if(k=='both'){this.lock=1-this.lock;this.flash=10;this.s.forEach(v=>v.man='');this.ev[this.lock?'lock':'unlock']=1;this.say=(this.lock?'Locked. ':'Unlocked. ')+'The display flashes quickly.'+(this.n>1?' This works for both sides.':'');return}
  if(this.lock){this.flash=8;this.say='The buttons are locked. Hold group and channel together to unlock them.';return}
  if(k=='rel'){if(!q.man)return;const m=q.man;q.man='';if(m=='g'){this.set(q,q.g,i+1);this.ev.man=1;this.say=`You let go. The receiver scans the channels of group ${L[q.g]} and shows ${at()}.`}else{this.ev.chan=1;this.say=`You let go. The receiver is on ${at()}.`}return}
  if(k=='gh'||k=='ch'){this.s.forEach(v=>v.man='');q.man=k[0];this.say=k=='gh'?'You held the button. The display flashes and only shows the group. Press group for the next one, then let go.':'You held the button. The display flashes. Press channel for the next one, then let go.';return}
  if(k=='g'){if(q.man=='g'){this.set(q,(q.g+1)%L.length,q.c);this.say=`Group ${L[q.g]}.`;return}if(q.man){this.say='Let go of the channel button first.';return}const w=this.s.some(v=>v.tx);this.s.forEach((v,j)=>this.set(v,0,j+1));this.ev.scan=1;this.say=`The scan is ready: ${this.n>1?'both sides have a free channel in group A.':'group A, channel 1.'}`+(w?' Tip: switch the transmitters off before you scan.':' Now set the transmitter to the same.');return}
  if(k=='c'){if(q.man=='c'){this.set(q,q.g,(q.c+1)%10);this.say=`Channel ${q.c}.`;return}this.say=q.man?'Let go of the group button first.':'To change the channel, hold the channel button until the display flashes.'}}
 // one display with two green characters
 one(g,W,H,i){g.fillStyle='#070908';g.fillRect(0,0,W,H);if(!this.on||this.flash>0&&this.bl)return;const q=this.s[i];if(q.man&&this.bl)return;const h=H*.56,w=h*.5,t=h*.085,d=(ch,x0)=>{const S=BLX_SEG[ch],y0=(H-h)/2,m=h/2,P=(x,y)=>[x0+x+(h-y)*.12,y0+y],bar=(a,b)=>{const [x1,y1]=P(...a),[x2,y2]=P(...b);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()},e=t*.9;g.strokeStyle='#b7ee2f';g.lineWidth=t;g.lineCap='butt';const G={a:[[e,0],[w-e,0]],b:[[w,e],[w,m-e]],c:[[w,m+e],[w,h-e]],d:[[e,h],[w-e,h]],e:[[0,m+e],[0,h-e]],f:[[0,e],[0,m-e]],g:[[e,m],[w-e,m]]};for(const s of S)bar(...G[s])};
  d(BLX_L[q.g],W*.2);if(q.man!='g')d(q.c,W*.55)}
 draw(g,W,H){g.fillStyle='#33363a';g.fillRect(0,0,W,H);const w=this.n>1?(W-40)/2:W;for(let i=0;i<this.n;i++){g.save();g.translate(i*(w+40),0);this.one(g,w,H,i);g.restore()}}
 lights(){const D={};this.s.forEach((q,i)=>{D['rdy'+i]=this.on&&q.tx==2?'g':'';D['aud'+i]=this.on&&q.tx==2?q.au:''});return{btn:{},led:D,on:this.on}}
}
class Blx88Sim extends BlxSim{constructor(){super(2)}}
const BLX_PANEL=n=>bt=>`<div class="r">${Array.from({length:n},(_,i)=>`<div class="g">${n>1?`<b>${i?'Right':'Left'} side</b>`:''}<div class="leds"><span><i data-l="aud${i}"></i>audio</span><span><i data-l="rdy${i}"></i>ready</span></div><div class="r">${bt('g'+i,'group')+bt('c'+i,'channel')}</div><div class="r">${bt('gh'+i,'Hold group')+bt('ch'+i,'Hold channel')}</div></div>`).join('')}</div><div class="r">${bt('both0','Hold group + channel')+bt('power','Hold power')}</div>`;
const BLX_EXTRA=S=>S.s.flatMap((q,i)=>{const t=S.n>1?(i?' (right)':' (left)'):'';return[...(q.man?[['rel'+i,'Let go'+t,1]]:[]),['tx'+i,(q.tx?'Transmitter off':'Transmitter on')+t,q.tx>0],...(q.tx==1?[['mt'+i,'Set it to the same group and channel'+t]]:q.tx?[['talk'+i,'Speak'+t],['loud'+i,'Speak too loud'+t]]:[])]});
const BLX_TASKS=n=>[
 {n:'Connect a microphone',p:10,s:[['Press group. The receiver finds a free channel.',S=>!!S.ev.scan],['Switch the transmitter on.',S=>!!S.ev.scan&&S.s[0].tx>0],['Set it to the same group and channel. The ready light turns green.',S=>S.s[0].tx==2],['Speak, and look at the audio light.',S=>!!S.ev.talk]]},
 {n:'Choose group d yourself',p:[12],s:[['Hold group until the display flashes.',S=>S.s.some(q=>q.man=='g')],['Press group until you see d.',S=>S.s.some(q=>q.g==3)],['Let go. The receiver finds a channel.',S=>!!S.ev.man&&S.s.some(q=>q.g==3)]]},
 {n:'Lock the buttons',p:12,s:[['Hold group and channel together.',S=>!!S.ev.lock],['Unlock them the same way.',S=>!!S.ev.unlock]]}];
