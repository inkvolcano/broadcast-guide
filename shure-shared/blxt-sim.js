// Shure BLX1 and BLX2 transmitters: display, light and buttons as the guide describes them (version 5.4, 2024-D, p. 7 to 15). BLM = '1' or '2'.
const BLX_L=['A','b','C','d','E','F'],BLX_SEG={A:'abcefg',b:'cdefg',C:'adef',d:'bcdeg',E:'adefg',F:'aefg',0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg'},BP=BLM=='1';
const BLT_SET={grp:{n:'Set the group',p:10,what:'Press group to wake the display. Press it again: the display flashes. Now each press goes to the next letter.',use:'Choose the same letter as on the receiver.'},
 chan:{n:'Set the channel',p:10,what:'Press channel to wake the display. Press it again: the display flashes. Now each press goes to the next number.',use:'Choose the same number as on the receiver.'},
 gain:BP?{n:'Gain',p:14,what:'Turn the knob to plus for more level and to minus for less.',use:'Set it to minus for instruments. Turn it up for a clip-on microphone if needed.'}:{n:'Gain',p:14,what:'Hold the channel button for 5 seconds. A dot on the display means 10 dB less level.',use:'Hold it for 5 seconds again to go back. Use the dot when the audio light on the receiver often flickers red.'},
 lock:{n:'Lock the buttons',p:12,what:'Hold group and then press channel for about 2 seconds. The light flashes red quickly. Do the same to unlock.',use:'A locked transmitter also stays on.'},
 bat:{n:'Battery light',p:[9,14],what:'Green is ready. Red means less than 1 hour with alkaline batteries. Flashing red means empty: the transmitter switches off.',use:'With rechargeable batteries, red already means empty.'}};
class BltSim{
 constructor(){Object.assign(this,{on:1,g:0,c:1,m:'',ed:0,alt:0,bl:0,fl:0,lock:0,gain:5,dot:0,bat:2,ev:{},say:'The transmitter is on. The display is dark until you press a button.'})}
 get blinks(){return !!(this.ed||this.alt||this.fl||(this.on&&!this.bat))}
 tick(){this.bl=1-this.bl;if(this.fl)this.fl--;if(this.alt){this.alt--;if(!this.alt)this.m=''}}
 open(go){this.on=1;this.fl=this.alt=this.ed=0;this.m='';if(!this.bat)this.bat=2;if(go!='lock')this.lock=0;const s=BLT_SET[go];if(!s)return;if(go=='grp'||go=='chan'){this.m=go=='grp'?'g':'c';this.ed=1}if(go=='lock'){this.lock=1;this.fl=12}if(go=='bat')this.bat=1;if(go=='gain'&&!BP)this.m='c';this.say=s.n+'. '+s.what}
 press(a){const L=BLX_L;
  if(a=='bat'){this.bat=(this.bat+2)%3;if(this.bat==2)this.on=1;this.say=['Flashing red: the batteries are empty. The transmitter switches off.','Red: less than 1 hour left with alkaline batteries.','New batteries: the light is green.'][this.bat];this.ev.bat=1;return}
  if(a=='power'){if(this.on&&this.lock){this.fl=12;this.say='The buttons are locked, so the transmitter stays on. The light flashes red quickly.';return}this.on=1-this.on;this.m='';this.ed=this.alt=0;this.say=this.on?'The transmitter is on. The light is green.':'The transmitter is off.';return}
  if(!this.on){this.say='The transmitter is off. Switch it on first.';return}if(!this.bat){this.say='The batteries are empty.';return}
  if(a=='lk'){this.lock=1-this.lock;this.fl=12;this.m='';this.ed=0;this.ev[this.lock?'lock':'unlock']=1;this.say=this.lock?'Locked. The light flashes red quickly.':'Unlocked.';return}
  if(a.startsWith('gain:')){this.gain=Math.max(0,Math.min(10,this.gain+ +a.slice(5)));this.ev.gain=1;this.say=this.gain?this.gain>9?'The gain is at its highest.':'You changed the gain. Look at the audio light on the receiver.':'The gain is at its lowest, for instruments.';return}
  if(this.lock){this.fl=12;this.say='The buttons are locked. Hold group and press channel to unlock them.';return}
  if(a=='h5'){this.dot=1-this.dot;this.m='c';this.ed=0;this.ev.dot=this.dot;this.say=this.dot?'The dot is on: 10 dB less level.':'The dot is gone: normal level.';return}
  if(a=='wait'){this.ed=0;this.alt=8;this.ev.set=1;this.say=`The display shows ${L[this.g]} and ${this.c} in turn for about 2 seconds, and then goes dark.`;return}
  if(a=='g'||a=='c'){this.alt=0;if(this.m!=a){this.m=a;this.ed=0;this.say=(a=='g'?`Group ${L[this.g]}.`:`Channel ${this.c}.`)+' Press the button again to change it.';return}if(!this.ed){this.ed=1;this.say='The display flashes. Press the button for the next one.';return}if(a=='g')this.g=(this.g+1)%L.length;else this.c=(this.c+1)%10;this.say=a=='g'?`Group ${L[this.g]}.`:`Channel ${this.c}.`}}
 draw(g,W,H){g.fillStyle='#070908';g.fillRect(0,0,W,H);if(!this.on||!this.bat)return;let ch='';if(this.alt)ch=this.alt%4>1?BLX_L[this.g]:this.c;else if(this.m)ch=this.m=='g'?BLX_L[this.g]:this.c;if(ch===''||this.ed&&this.bl)return;
  const h=Math.min(H*.6,W*1.1),w=h*.5,t=h*.09,e=t*.9,m=h/2,x0=(W-w)/2-h*.05,y0=(H-h)/2,P=(x,y)=>[x0+x+(h-y)*.12,y0+y],G={a:[[e,0],[w-e,0]],b:[[w,e],[w,m-e]],c:[[w,m+e],[w,h-e]],d:[[e,h],[w-e,h]],e:[[0,m+e],[0,h-e]],f:[[0,e],[0,m-e]],g:[[e,m],[w-e,m]]};g.strokeStyle=g.fillStyle='#b7ee2f';g.lineWidth=t;for(const s of BLX_SEG[ch]){g.beginPath();g.moveTo(...P(...G[s][0]));g.lineTo(...P(...G[s][1]));g.stroke()}
  if(this.dot){g.beginPath();g.arc(x0+w*1.35,y0+h,t*.7,0,7);g.fill()}}
 lights(){const l=!this.on?'':this.fl?(this.bl?'r':''):this.bat==2?'g':this.bat?'r':this.bl?'r':'';return{btn:{},led:{p:l},on:this.on,gain:this.gain}}
}
const BLT_PANEL=bt=>`<div class="leds"><span><i data-l="p"></i>light</span></div><div class="r">${bt('g','group')+bt('c','channel')+bt('lk','Hold group, press channel')}</div><div class="r">${BP?bt('gain:-1','gain –')+bt('gain:1','gain +'):bt('h5','Hold channel 5 seconds')}${bt('power',BP?'power off / on':'power')}</div>`;
const BLT_EXTRA=S=>[...(S.ed?[['wait','Wait a moment',1]]:[]),['bat',S.bat==2?'Use the batteries':S.bat?'Use them until empty':'New batteries',S.bat<2]];
const BLT_TASKS=[
 {n:'Set group C, channel 3',p:10,s:[['Press group twice. The display flashes.',S=>S.g==2||S.m=='g'&&S.ed],['Press group until you see C.',S=>S.g==2],['Press channel twice, and then until you see 3.',S=>S.g==2&&S.c==3],['Wait a moment.',S=>S.g==2&&S.c==3&&!!S.ev.set]]},
 BP?{n:'Set the gain for a guitar',p:14,s:[['Turn the gain knob all the way to minus.',S=>!!S.ev.gain&&S.gain==0]]}:{n:'Lower the level by 10 dB',p:14,s:[['Hold channel for 5 seconds.',S=>!!S.ev.dot],['Look for the dot on the display.',S=>!!S.ev.dot]]},
 {n:'Lock the buttons',p:12,s:[['Hold group and press channel.',S=>!!S.ev.lock],['Unlock them the same way.',S=>!!S.ev.unlock]]}];
