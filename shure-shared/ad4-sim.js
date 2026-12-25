// Works the Shure AD4D / AD4Q front panel. Screens follow the pictures in the guides; ad4-menus.js holds texts and pages.
class Ad4Sim{
 constructor(){this.on=1;this.view=1;this.ch=0;this.path=[];this.cur=0;this.ed=0;this.vals={};this.old=null;this.ir=0;this.tx=1;this.msg='';this.wake=1;this.gains=Array(AQ?4:2).fill(12);this.freq=AQ?[470.175,470.875,471.4,472.025]:[470.175,470.875];this.hs=-1;this.slot=1;this.ev={};
  for(const k in AD4_SET)(AD4_SET[k].f||[]).forEach((f,i)=>this.vals[k+i]=f.v);this.say='The home screen. Turn the control wheel for the other three views. Push it for the device menu, or press a channel button first.'}
 get id(){return this.path[this.path.length-1]}
 get inv(){return this.vals.display1=='On'}
 fields(){return AD4_SET[this.id]?.f||[]}
 enter(id){this.path.push(id);this.cur=0;this.ed=0;this.msg='';this.ev['at:'+id]=1;const s=AD4_SET[id],l=AD4_LIST[id];
  if(l)this.say=`${l.t}. Turn the control wheel to choose a line and push it.${l.pic?'':' The guide lists these lines in its menu map, but shows no picture of this list.'} (p. ${l.p})`;
  else{const p=[].concat(s.p).join(', ');this.say=(s.pic?'':'The guide has no picture of this screen, so the display stays empty here. ')+s.what+(s.use?' '+s.use:'')+` (p. ${p}${s.old?'; '+s.old:''})`;if(['gain','sys'].includes(id))this.ed=0}}
 top(ch,first){this.ch=ch;this.path=[];this.hs=-1;this.enter(first)}
 open(go){const [a]=String(go).split('/');const L=Object.entries(AD4_LIST).filter(([k,l])=>l.it.includes(a));if(AD4_LIST[a]&&!L.length){this.ch=a=='ch'?this.ch||1:0;this.path=[];this.enter(a);return}
  if(!L.length)return;const chain=[a];let x=a;for(;;){const u=Object.entries(AD4_LIST).find(([k,l])=>l.it.includes(x));if(!u)break;chain.unshift(x=u[0])}this.on=1;this.ch=chain[0]=='ch'?this.ch||1:0;this.path=[];chain.slice(0,-1).forEach(c=>{this.path.push(c)});const par=AD4_LIST[this.id];this.lc={...(this.lc||{}),[this.id]:par.it.indexOf(a)};this.enter(a)}
 home(){this.path=[];this.ed=0;this.cur=0;this.msg=''}
 press(a){
  if(a=='power'){if(this.vals.locks0=='Locked'&&this.on){this.say='The power switch is locked, so nothing happens. Unlock it in Device Configuration, Locks.';this.ev.plock=1;return}this.on=+!this.on;this.ch=0;this.home();this.ir=0;this.say=this.on?'On. The home screen opens.':'Off.';return}
  if(a=='tx'){this.tx=+!this.tx;if(this.ir&&this.tx){}this.say=this.tx?'The transmitter of channel 1 is on: a blue antenna light, orange signal lights and a full quality meter.':'The transmitter of channel 1 is off: no blue antenna light, so channel 1 gives no sound.';return}
  if(!this.on){this.say='The receiver is off. Flip POWER first.';return}
  if(a=='hold'){if(this.ir){this.say='Sync Success! The transmitter now has the frequency and settings of this channel.';this.msg='Sync Success!';this.ir=0;this.tx=1;this.ev.sync=this.synced=this.sch}else this.say='Press SYNC on a channel first, then hold the transmitter in front of the IR window.';return}
  if(this.vals.locks1=='Locked'&&this.id!='locks'){this.say='The front panel is locked. On this practice panel you can still open Locks: choose it in the list next to it. How the receiver itself is unlocked is not in the guide.';return}
  const [k,v]=a.split(':');if(this.msg&&k!='sync'){this.msg='';if(k=='enter'||k=='exit'||k=='push')return void(this.say='Back to the screen you had.')}
  if(k=='ch'){const n=+v;if(this.path[0]=='ch'){this.ch=n;this.ed=0;this.say=`Channel ${n}, same menu.`}else{this.home();this.ch=n;this.hs=-1;this.say=`Channel ${n}: its name, gain, group, channel and frequency, and the linked transmitter. Push the control wheel for the channel menu. F1 (EDIT) changes the values here.`}this.ev.ch=n;return}
  if(k=='sync'){this.sch=+v;this.ir=1;this.say=`Sync for channel ${v}. Hold the infrared window of the transmitter in front of the IR window, within 15 cm. The red light next to the window comes on when they line up.`;return}
  if(k=='phones'){if(v){this.say='Headphone volume. The knob sets how loud you hear the chosen channel.';return}this.ch=0;this.path=[];this.enter('hp');return}
  if(/^f[1-4]$/.test(k))return this.fkey(+k[1]);
  if(k=='wheel')return this.turn(+v);if(k=='push')return this.push();if(k=='enter')return this.push(1);if(k=='exit')return this.exit()}
 fkey(n){const i=this.id;
  if(!i&&this.ch){if(n==1){if(this.hs<0){this.hs=0;this.say='EDIT: turn the wheel to choose GAIN or FREQ, push it to change the value, and press ENTER to save.'}else{this.hs=-1;this.ed=0;this.say='Editing stopped.'}return}if(n==4){this.path=['ch'];this.enter('slots');return}}
  if(i=='slots'){if(n==3){this.unl={...(this.unl||{}),[this.slot]:1};this.say=`Slot ${this.slot+1} is unlinked.`;this.ev.unlink=1}if(n==4)this.press('sync:'+this.ch);return}
  if(i=='cscan'&&n<3){this.say=n==1?'FIND NEXT: the receiver takes the nearest free channel. Press ENTER to accept it.':'FIND BEST: the receiver takes the channel with the least radio noise. Press ENTER to accept it.';this.ev.scan=n;return}
  if(i=='gscan'&&n==1){this.say='DEPLOY: the free frequencies go to the channels and to other devices on the network. Then sync the transmitters.';this.ev.deploy=1;return}
  if(i=='browser'){if(n==4)return this.exit();if(n==1)this.say='FLASH: the panel lights of the chosen device blink.';if(n==2)this.say='INFO: device name, model, IP address and firmware version.';return}
  this.say='This button has no function on this screen.'}
 turn(d){const i=this.id,L=AD4_LIST[i];
  if(L){this.lc={...(this.lc||{}),[i]:Math.max(0,Math.min(L.it.length-1,(this.lc?.[i]||0)+d))};const x=L.it[this.lc[i]];this.say=(AD4_SET[x]||AD4_LIST[x]).n||AD4_LIST[x].t;return}
  if(i=='slots'){this.slot=Math.max(0,Math.min(7,this.slot+d));this.say=`Transmitter slot ${this.slot+1} of 8.`;return}
  if(i){const F=this.fields();if(!F.length)return;if(this.ed||i=='sys')this.change(d);else this.cur=Math.max(0,Math.min(F.length-1,this.cur+d));return}
  if(this.ch){if(this.hs<0)return void(this.say='On this screen the wheel goes through the linked transmitters. This practice panel has one.');if(!this.ed){this.hs=Math.max(0,Math.min(1,this.hs+d));return}const c=this.ch-1;if(this.hs==0)this.gains[c]=Math.max(-18,Math.min(42,this.gains[c]+d));else this.freq[c]=this.fr(this.freq[c]+d*.025);return}
  this.view=Math.max(1,Math.min(4,this.view+d));this.ev.view=this.view;this.say=['','View 1: quality, battery time and frequency.','View 2: quality, battery time, group and channel.','View 3: quality, battery time and gain.','View 4: the channel quality meter and battery time. Five filled dots is the best signal.'][this.view]}
 fr(v){return +Math.max(470,Math.min(636,v)).toFixed(3)}
 val(j){const i=this.id;return i=='gain'&&j==0?this.gains[this.ch-1]:this.vals[i+j]}
 change(d){const i=this.id,f=this.fields()[this.cur],key=i+this.cur;if(f.o){const n=f.o.indexOf(this.vals[key]),m=Math.max(0,Math.min(f.o.length-1,n+d));if(f.o.length==1)this.say='The guide shows only this value here, so the practice panel does not change it.';this.vals[key]=f.o[m]}else if(i=='gain'){const c=this.ch-1;this.gains[c]=Math.max(-18,Math.min(42,this.gains[c]+d));this.ev.gain=this.gains[c]}else{const [a,b,s]=f.r;this.vals[key]=+Math.max(a,Math.min(b,this.vals[key]+d*s)).toFixed(3)}
  if(i=='gain'&&this.cur==1)this.ev.mute=this.vals.gain1}
 push(ent){const i=this.id,L=AD4_LIST[i];
  if(L)return this.enter(L.it[this.lc?.[i]||0]);
  if(!i){if(!this.ch){if(ent){this.say='ENTER saves a change. There is nothing to save here.';return}return this.enter('dev')}if(this.hs>=0){if(this.ed){this.ed=0;this.say='Saved.'}else if(!ent){this.ed=1;this.old=[this.gains[this.ch-1],this.freq[this.ch-1]];this.say='Turn the wheel to change the value, then press ENTER.'}return}if(ent)return;return this.enter('ch')}
  const F=this.fields();if(i=='gscan'&&ent){this.say='The scan is done. DEPLOY (F1) hands the frequencies out.';return}
  if(!F.length||i=='sys'){this.say='The guide does not show what the display does next here.';return}
  if(this.ed){this.ed=0;this.say=['quad'].includes(i)?'Saved. The receiver restarts to change this.':'Saved.';this.ev['save:'+i]=JSON.stringify(F.map((f,j)=>this.val(j)));return}
  if(ent)return void(this.say='ENTER saves a change. Push the control wheel first to change the value.');
  this.ed=1;this.old=JSON.stringify([this.vals,this.gains]);this.say='Turn the wheel to change the value'+(AD4_SET[i].live?'. It works right away.':', then press ENTER to save or EXIT to cancel.')}
 exit(){if(this.ed){this.ed=0;const i=this.id;if(!i){this.gains[this.ch-1]=this.old[0];this.freq[this.ch-1]=this.old[1];this.say='Cancelled.';return}if(!AD4_SET[i].live){const [v,g]=JSON.parse(this.old);this.vals=v;this.gains=g;this.say='Cancelled. The old value is back.';return}}
  if(!this.id&&this.hs>=0){this.hs=-1;return}
  if(this.path.length){this.path.pop();this.cur=0;const L=AD4_LIST[this.id];this.say=L?L.t+'.':this.ch?`Channel ${this.ch}.`:'The home screen.'}else if(this.ch){this.ch=0;this.say='The home screen.'}else this.say='This is the home screen.'}
 lights(){const btn={},led={};if(!this.on)return{btn,led,on:0};if(this.ch)btn['ch:'+this.ch]=1;const f=n=>btn['f'+n]=1,i=this.id;if(!i&&this.ch)f(1);if(i=='slots'){f(3);f(4)}if(i=='cscan'){f(1);f(2)}if(i=='gscan')f(1);if(i=='browser'){f(1);f(2);f(4)}if(this.ir)led.ir='r';if(this.tx){led.ant='b';led.rf='a'}led.bias=this.vals.bias0=='ON'?'g':'';if(AQ)led.quad=this.vals.quad0=='ON'?'g':'';return{btn,led,on:1}}
 draw(g,W=800,H=360){
  const fg=this.inv?'#0c0e10':'#f3f5f5',bg=this.inv?'#e9eff0':'#08090b';g.setTransform(W/800,0,0,H/360,0,0);g.fillStyle=this.on?bg:'#07090b';g.fillRect(0,0,800,360);if(!this.on)return;
  const X=f=>f*800,Y=f=>f*320+20,F=(s,w=600)=>`${w} ${s}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`;g.textBaseline='middle';g.lineWidth=2.5;
  const T=(t,x,y,s=32,o={})=>{g.font=F(s,o.w);g.textAlign=o.a||'left';g.fillStyle=o.c||fg;g.fillText(t,X(x),Y(y));return g.measureText(t).width},hr=(x0,x1,y)=>{g.fillStyle=fg;g.fillRect(X(x0),Y(y),X(x1)-X(x0),2.5)},fr=(x,y,w,h,r=0)=>{g.strokeStyle=fg;g.beginPath();r?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.stroke()};
  const title=(t,x)=>{const w=T(t,x,.17,42);hr(x,x+w/800,.25)},num=(n,x,y,s)=>{fr(X(x)-s/2,Y(y)-s/2,s,s);T(n,x,y+.005,s*.72,{a:'center'})},tri=(x,y,d,s=9,o)=>{g.beginPath();const q={r:[[-.6,-1],[.7,0],[-.6,1]],l:[[.6,-1],[-.7,0],[.6,1]],d:[[-1.3,-.6],[1.3,-.6],[0,.8]]}[d];q.forEach(([a,b])=>g.lineTo(X(x)+a*s,Y(y)+b*s));if(o){g.strokeStyle=fg;g.lineWidth=2;g.stroke();g.lineWidth=2.5}else{g.closePath();g.fillStyle=fg;g.fill()}};
  const bat=(x,y,t,h=38,s=30,w=92)=>{const a=X(x),b=Y(y);fr(a,b-h/2,w,h,8);g.fillStyle=fg;g.fillRect(a+w+1,b-7,5,14);T(t,x+w/1600,y+.005,s,{a:'center'})},soft=(t,n)=>{const y=[.17,.37,.57,.77][n-1];if(t=='-')return T('-',.94,y,30,{a:'right'});const w=T(t,.945,y,32,{a:'right'});hr(.945-w/800,.945,y+.065)};
  // a value: plain, boxed when chosen, reversed while you change it
  const val=(t,x,y,s,j,o={})=>{const sel=j===this.cur&&o.sel!==0,ed=sel&&this.ed;g.font=F(s);const w=o.bw?o.bw*800:g.measureText(t).width,x0=o.a=='center'?X(x)-w/2:X(x);if(ed){g.fillStyle=fg;g.fillRect(x0-5,Y(y)-s*.56,w+10,s*1.1)}else if(sel)fr(x0-6,Y(y)-s*.6,w+12,s*1.18);T(t,x0/800,y+.005,s,{c:ed?bg:fg});return w};
  const chan=()=>{num(this.ch,.09,.17,44);T(this.vals.mode0=='Standard'?'STD':'HD',.062,.33,24);T('G55',.062,.44,24)};
  const net=(x,y)=>{const a=X(x),b=Y(y);g.lineWidth=2;for(const [p,q] of [[-5,-16],[-16,4],[6,4]])fr(a+p,b+q,10,10);g.fillStyle=fg;g.fillRect(a-1,b-6,2,5);g.fillRect(a-12,b-1,24,2);g.fillRect(a-12,b,2,4);g.fillRect(a+10,b,2,4);g.lineWidth=2.5};
  const phones=(x,y)=>{const a=X(x),b=Y(y);g.strokeStyle=fg;g.lineWidth=4;g.beginPath();g.arc(a,b+2,13,Math.PI*.9,Math.PI*2.1);g.stroke();g.fillStyle=fg;g.fillRect(a-16,b+4,8,13);g.fillRect(a+8,b+4,8,13);g.lineWidth=2.5},gear=(x,y)=>{const a=X(x),b=Y(y);g.strokeStyle=g.fillStyle=fg;g.lineWidth=4;g.beginPath();g.arc(a,b,9,0,7);g.stroke();for(let i=0;i<8;i++){g.save();g.translate(a,b);g.rotate(i*Math.PI/4);g.fillRect(-2.5,-17,5,6);g.restore()}g.lineWidth=2.5};
  if(this.msg){T(this.msg,.5,.5,58,{a:'center'});return}
  const i=this.id,L=AD4_LIST[i],S=AD4_SET[i];
  if(!i&&!this.ch){ // home, four views
   const v=this.view,n=this.gains.length;tri(.075,.16,'l',7,v==1);tri(.098,.16,'r',7,v==4);T('View '+v,.115,.16,22);net(.86,.17);T(this.vals.mode0=='Standard'?'STD':'HD',.9,.17,24);
   for(let c=0;c<n;c++){const y=.34+c*.165,on=!c&&this.tx;num(c+1,.08,y,32);T('Channel'+(c+1),.112,y,42);
    if(v<4){if(on){g.fillStyle=fg;g.fillRect(X(.452),Y(y)-17,36,34);T('05',.475,y+.005,28,{a:'center',c:bg});bat(.515,y,AQ?'8:02':'6:33')}else T('Q--',.455,y,24)}
    if(v==1){T(this.freq[c].toFixed(3),.885,y,42,{a:'right'});T('MHz',.892,y+.015,23)}
    if(v==2){T('G:',.68,y+.015,26);T('1',.715,y,42);T('C:',.81,y+.015,26);T(c+1,.845,y,42)}
    if(v==3){const w=T('dB',.945,y+.01,28,{a:'right'});T('GAIN: '+dB(this.gains[c]),.94-w/800,y,37,{a:'right'})}
    if(v==4){T('Q',.575,y,22);for(let q=0;q<5;q++){g.beginPath();g.arc(X(.625+q*.034),Y(y),10,0,7);if(on){g.fillStyle=fg;g.fill()}else{g.strokeStyle=fg;g.lineWidth=2;g.setLineDash([3,3]);g.stroke();g.setLineDash([]);g.lineWidth=2.5}}if(on)bat(.8,y,AQ?'7:57':'6:31')}}
   return}
  if(!i){ // channel home
   const c=this.ch-1,on=!c&&this.tx,e=this.hs;chan();T('Q',.195,.17,24,{a:'center'});for(let q=0;q<5;q++){g.beginPath();g.arc(X(.195),Y(.275+q*.088),11.5,0,7);g.fillStyle=g.strokeStyle=fg;if(on)g.fill();else{g.setLineDash([3,3]);g.stroke();g.setLineDash([])}}
   T('Channel'+this.ch,.25,.19,68);soft('EDIT',1);[['GAIN (dB)',.25],['GROUP',.395],['CHANNEL',.515],['FREQ (MHz)',.655],['TV',.88]].forEach(([t,x])=>T(t,x,.45,24));this.cur=e;val(dB(this.gains[c]),.25,.57,42,0,{sel:e<0?0:1});T('1',.395,.57,42);T(this.ch,.515,.57,42);val(this.freq[c].toFixed(3),.655,.57,42,1,{sel:e<0?0:1});T('--',.88,.57,36);hr(.06,.94,.7);
   if(on){bat(.07,.81,'7:52',42,34,106);T('[AD1]',.25,.82,42);T('POWER',.63,.765,24);const w=T('10',.63,.85,34);T('mW',.63+w/800+.002,.855,28)}tri(.9,.765,'l',7,1);tri(.922,.765,'r',7);T('1',.91,.86,24,{a:'center'});return}
  if(L){const t=i=='ch'?'Channel'+this.ch:L.t,s=42;g.font=F(s);const w=g.measureText(t).width;if(i=='dev')gear(.5-w/1600-.03,.17);if(i=='hp')phones(.5-w/1600-.03,.165);if(i=='ch')num(this.ch,.5-w/1600-.035,.17,32);T(t,.5,.17,s,{a:'center'});hr(.08,.92,.265);
   const n=this.lc?.[i]||0,o=Math.max(0,Math.min(n-3,L.it.length-4));L.it.slice(o,o+4).forEach((x,r)=>{const y=.36+r*.16,sub=AD4_LIST[x],w=T(sub?sub.t:AD4_SET[x].n,.115,y,42);if(sub)T('>',.115+w/800+.022,y,42,{w:400});if(o+r==n)tri(.095,y,'r',9)});if(o+4<L.it.length)tri(.91,.87,'d',9);return}
  if(!S.pic){T('No picture of this screen in the guide',.5,.42,30,{a:'center',w:400});T(S.n,.5,.56,30,{a:'center'});return}
  const v=j=>this.vals[i+j],two=(ls,ys,lx,vx)=>ls.forEach((f,j)=>{T(f.l,lx,ys[j],32);val(this.val(j),vx,ys[j],38,j)});
  if(S.ch)chan();title(i=='gscan'?'Group Scan Result':S.n=='Transmitter(s)'||i=='browser'?'':S.n,S.ch?.165:.06);
  if(i=='band'){val(v(0),.36,.36,40,0,{a:'center'});T('470-636 MHz',.46,.36,38);g.fillStyle=fg;g.fillRect(X(.07),Y(.74),X(.7),7);g.fillRect(X(.8),Y(.74),X(.12),7);hr(.07,.36,.83);hr(.62,.92,.83);g.fillRect(X(.07),Y(.79),2.5,26);g.fillRect(X(.92),Y(.79),2.5,26);T('Receiver',.49,.835,25,{a:'center'})}
  if(i=='mode')val(v(0),.5,.47,42,0,{a:'center'});if(i=='quad')val(v(0),.5,.44,42,0,{a:'center'});
  if(i=='bias'){const on=v(0)=='ON';val(v(0),.53,.37,42,0,{a:'center'});T('Antennas',.41,.58,30,{a:'center'});hr(.06,.31,.6);hr(.51,.76,.6);['A','B','C','D','Total'].forEach((t,j)=>{const x=[.15,.32,.49,.665,.84][j];T(t,x,.67,32,{a:'center'});T(j==2||j==3?'---':'0 mA',x,.8,32,{a:'center'})})}
  if(i=='locks')two(S.f,[.39,.61],.06,.44);if(i=='display')two(S.f,[.44,.59],.06,.36);if(i=='fan'){two(S.f,[.42],.06,.39);T('TEMPERATURE:',.06,.57,32);T('49° C',.4,.57,32)}
  if(i=='gain'){T('GAIN:',.165,.34,34);const w=val(dB(this.val(0)),.3,.34,40,0);T('dB',.3+w/800+.02,.34,34);T('OUTPUT:',.165,.51,34);val(v(1),.35,.51,40,1)}
  if(i=='tone'){T('LEVEL:',.165,.34,34);const w=val(v(0),.32,.34,40,0);if(v(0)!='Off')T('dB',.32+w/800+.02,.34,34);T('FREQUENCY:',.165,.51,34);val(v(1),.42,.51,40,1);T('Hz',.52,.51,34)}
  if(i=='sys'){const q=v(0);T('Tx: []',.165,.28,24);T('Rx:',.425,.28,24);T('Net Gain',.815,.28,24);hr(.165,.395,.33);hr(.425,.785,.33);hr(.815,.935,.33);T('INPUT',.165,.48,24);T('PAD:',.165,.555,24);T('+0 dB',.165,.63,24);T('→',.235,.555,26);T('MIC',.27,.48,24);T('OFFSET:',.27,.555,24);T('+0 dB',.27,.63,24);T('→',.385,.555,26);T('GAIN:',.425,.48,24);g.fillStyle=fg;g.fillRect(X(.425),Y(.57),X(.165),36);T(dB(q)+' dB',.43,.63,36,{c:bg});
   g.fillRect(X(.6),Y(.61),18,2.5);g.fillRect(X(.622),Y(.475),2.5,X(.106));T('→',.625,.48,26);T('→',.625,.745,26);T('1/4" OUT',.66,.41,24);T('FIXED:',.66,.48,24);T('+12 dB',.66,.575,24);T('→',.782,.48,26);T('1/4" OUT',.815,.41,24);T('NET:',.815,.48,24);T(dB(q+12)+' dB',.812,.575,34);T('XLR OUT',.66,.68,24);T('(MIC):',.66,.75,24);T('-8 dB',.66,.835,24);T('→',.782,.75,26);T('XLR OUT',.815,.68,24);T('(MIC):',.815,.75,24);T(dB(q-8)+' dB',.812,.835,34)}
  if(i=='radio'){T('G:',.165,.48,34);val(v(0),.215,.475,42,0);T('C:',.33,.48,34);val(v(1),.385,.475,42,1);const w=val(v(2).toFixed(3),.165,.65,42,2);T('MHz',.165+w/800+.025,.655,34);T('TV:--',.51,.655,34)}
  if(i=='cscan'){T('G:',.175,.4,38);g.fillStyle=fg;g.fillRect(X(.222),Y(.4)-26,34,52);T('4',.243,.405,54,{a:'center',c:bg});T('C:',.355,.4,36);T('1',.4,.4,42);soft('FIND NEXT',1);soft('FIND BEST',2);soft('-',3);soft('-',4);T('Tip: Select Group to scan in.',.18,.85,23)}
  if(i=='gscan'){T('GROUP:',.165,.35,34);g.fillStyle=fg;g.fillRect(X(.325),Y(.35)-22,30,44);T('1',.344,.355,40,{a:'center',c:bg});g.strokeStyle=fg;g.lineWidth=5;g.beginPath();g.moveTo(X(.455),Y(.35));g.lineTo(X(.465),Y(.385));g.lineTo(X(.49),Y(.32));g.stroke();g.lineWidth=2.5;T('(Full Range Standard Option 1 )',.165,.49,23);T('# OPEN CH: 52',.165,.67,34);T('# RX CH: 6',.52,.67,34);T('TRANSMISSION MODE: Standard',.165,.85,34);soft('DEPLOY',1);for(const q of [2,3,4])soft('-',q)}
  if(i=='slots'){T('Transmitter Slots:',.165,.12,34);const o=Math.max(0,this.slot-4);for(let r=0;r<5;r++){const s=o+r,y=.26+r*.137,x=this.unl?.[s]?'':['[AD2]','[TX3]'][s]||'';if(s==this.slot)fr(X(.158),Y(y)-20,X(.53),40);T(`${s+1}:${x}`,.17,y+.005,34)}if(o<3)tri(.72,.85,'d',10);soft('-',1);soft('-',2);soft('UNLINK',3);soft('SYNC',4)}
  if(i=='im'){two(S.f,[.41,.55,.69],.155,.61);if(v(0)=='Manual')T('Detect interference w/Manual resolution',.155,.88,23)}
  if(i=='fd'){val(v(0),.56,.45,56,0,{a:'center'});const c=v(0)=='Combining';T('*',.165,.61,36);g.fillStyle=fg;g.beginPath();g.roundRect(X(.195),Y(.6)-13,60,28,4);g.fill();T(c?'FD-C':'FD-S',.2325,.607,23,{a:'center',c:bg});T('Intended for operation with',.2,.73,32);T(c?'a single ADX2FD only.':'two AD transmitters.',.2,.86,32)}
  if(i=='browser'){T('Found: 1 Device',.06,.13,40);fr(X(.055),Y(.27)-20,X(.5),40);T('[AD4Q-A]',.065,.275,40);T('- AD4Q-A',.42,.28,24);soft('FLASH',1);soft('INFO',2);soft('-',3);soft('BACK',4)}
  if(i=='irp'){S.f.forEach((f,j)=>{const y=.36+j*.145;T(f.l,.19,y,34);T(v(j),.57,y,38);if(j==this.cur){tri(.17,y,'r',9);fr(X(.56),Y(y)-21,X(.35),42)}});tri(.925,.78,'d',10)}
 }
}
const AD4_TASKS=[
 {n:'Turn up the gain of channel 1',p:AP(31,29),s:[['Press channel button 1.',S=>S.ch==1],['Push the control wheel to open the channel menu.',S=>S.path[0]=='ch'],['Turn to Audio and push the wheel.',S=>S.path.includes('caud')],['Push the wheel on Gain/Mute.',S=>S.id=='gain'],['Push the wheel, then turn it to raise the gain above +12 dB.',S=>S.id=='gain'&&S.gains[0]>12]]},
 {n:'Sync a transmitter to channel 2',p:AP(25,23),s:[['Press SYNC under channel 2.',S=>S.ir&&S.sch==2],['Hold the transmitter in front of the IR window (button below the display).',S=>S.ev.sync==2]]},
 {n:'Lock the front panel',p:AP(38,36),s:[['From the home screen, push the control wheel.',S=>S.path[0]=='dev'],['Turn to Locks and push the wheel.',S=>S.id=='locks'],['Turn to FRONT PANEL, push the wheel and turn it to Locked.',S=>S.vals.locks1=='Locked'],['Press ENTER to save.',S=>S.vals.locks1=='Locked'&&!S.ed&&!!S.ev['save:locks']]]},
 {n:'Look for the best free channel',p:AP(27,24),s:[['Press a channel button.',S=>S.ch>0],['Push the control wheel.',S=>S.path[0]=='ch'],['Turn to Channel Scan and push the wheel.',S=>S.id=='cscan'],['Press F2, next to FIND BEST.',S=>S.ev.scan==2]]},
 {n:'Switch the antenna power off',p:AP(31,29),s:[['From the home screen, push the control wheel.',S=>S.path[0]=='dev'],['Push the wheel on Device RF.',S=>S.path.includes('rf')],['Turn to Antenna Bias and push the wheel.',S=>S.id=='bias'],['Push the wheel, turn it to OFF and press ENTER.',S=>S.vals.bias0=='OFF'&&!S.ed]]}
];
const AD4_PANEL=bt=>{const n=AQ?4:2,g=(t,b)=>`<div class="g"><b>${t}</b><div class="r">${b}</div></div>`;
 return `<div class="r">${Array.from({length:n},(_,i)=>g('RX '+(i+1),bt('ch:'+(i+1),i+1,'Channel '+(i+1))+bt('sync:'+(i+1),'SYNC','Sync channel '+(i+1)))).join('')}</div>${g('FUNCTION',[1,2,3,4].map(i=>bt('f'+i,'F'+i)).join(''))}<div class="r">${g('CONTROL',bt('wheel:-1','◀','Turn the control wheel left')+bt('push','Push')+bt('wheel:1','▶','Turn the control wheel right'))}${g('&nbsp;',bt('enter','ENTER')+bt('exit','EXIT'))}</div><div class="leds"><span><i data-l="ir"></i>IR sync</span><span><i data-l="ant"></i>RX 1 antenna</span><span><i data-l="rf"></i>RX 1 signal</span><span><i data-l="bias"></i>Antenna bias</span>${AQ?'<span><i data-l="quad"></i>Quadversity</span>':''}</div>`};
const AD4_EXTRA=S=>[['power',S.on?'Switch off':'Switch on',!S.on],['phones','Press the headphone knob'],['hold','Hold a transmitter in front of the IR window'],['tx',S.tx?'Switch transmitter 1 off':'Switch transmitter 1 on',S.tx]];
