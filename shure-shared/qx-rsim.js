// Shure QLXD4 receiver, practice panel. Every screen is drawn after the pictures in the guide (p. 8 to 17, 34 and 36) and Shure's front photo.
const QR_MAIN=['scan','nscan','group','chan','lock','enc','freq'],QR_ADV=['cust','tvch','alert','preset','upd','ip','nrst','all'];
const QR_SET={
 scan:{n:'Scan',p:[8,15],what:'Looks for the best free channel.',use:'Press enter to start. First switch off your own transmitters.'},
 nscan:{n:'Network scan',p:[15,29],what:'Looks for free channels for all receivers of the same band in the network.',use:'Press enter to start, and enter again to send the frequencies out.'},
 group:{n:'Group',p:[15,30],what:'Chooses a group of frequencies that work together. Only some models have groups.',use:'Use the arrows, then press enter.'},
 chan:{n:'Channel',p:[15,30],what:'Chooses a channel.',use:'Use the arrows, then press enter.'},
 lock:{n:'Lock',p:[15,22],what:'Locks the menus, the power button or the gain, in any combination.',use:'Use the arrows, then press enter.',o:['menu','power','gain']},
 enc:{n:'Encryption',p:[15,27],what:'Encrypts the sound.',use:'After every change, sync the transmitter again.',o:['on','OFF']},
 freq:{n:'Frequency',p:[16,31],what:'Sets the frequency by hand, in steps of 25 kHz.',use:'Set the transmitter to the same frequency, or sync it.'},
 cust:{n:'Custom groups',p:[17,34],what:'Makes your own groups, U1 to U6. Each holds up to 60 channels.',use:'Press enter and choose the group, the channel and the frequency.'},
 tvch:{n:'TV channel spacing',p:[17,33],what:'Sets the width of TV channels in your region, so that the TV number on the display is right.',o:['6 MHz','7 MHz','8 MHz','6 JP (Japan)','off']},
 alert:{n:'Low battery alert',p:[17,26],what:'Makes the display flash when the transmitter battery has less than 30 minutes left.',o:['on','off']},
 preset:{n:'Boundary and gooseneck presets',p:[17,32],what:'Sends settings from Wireless Workbench to a ULXD6 or ULXD8.',use:'The infrared light flashes. Hold the transmitter in front of the window.'},
 upd:{n:'Transmitter update',p:[17,38],what:'Sends new firmware to a transmitter.',use:'Press enter, then hold the transmitter in front of the infrared window until it is done.',o:['HH BP: handheld or bodypack','BN GN: boundary or gooseneck']},
 ip:{n:'IP settings',p:[17,36],what:'Sets the network address, automatic or by hand.',o:['AU: automatic','St: by hand']},
 nrst:{n:'Network reset',p:17,what:'Puts the network settings back to the default.',use:'Press enter to do it.'},
 all:{n:'Factory reset',p:[17,37],what:'Puts all settings back to the factory state.',use:'Press enter to do it.'}};
const QR_LK=['','m','p','g','mp','mg','pg','mpg'];
class QrSim{
 constructor(){this.ev={};this.hello='The home screen. The arrows change the gain. Press menu for the menus.';this.reset();this.say=this.hello}
 reset(){Object.assign(this,{on:1,id:null,st:0,t:null,ir:0,msg:'',bl:1,n:0,lvl:3,tx:1,flash:0,gain:12,group:2,chan:3,freq:573.925,lock:'',enc:'OFF',tvch:0,alert:1,mode:0,ip:[0,0,0,0],cg:[1,1,573.925]})}
 get S(){return QR_SET[this.id]}
 get blinks(){return this.on&&(this.ir==1||this.flash||this.st>0&&['scan','nscan'].includes(this.id)||['group','chan','lock'].includes(this.id)||this.t!=null)}
 tick(){this.bl=this.bl?0:1;if(this.flash)this.flash--;if(this.st==1&&(this.id=='scan'||this.id=='nscan')&&++this.n>5)this.press('done')}
 home(s){this.id=null;this.st=0;this.t=null;this.ir=0;this.msg='';this.say=s||this.hello}
 enter(id){this.id=id;this.st=0;this.t=null;this.ir=id=='preset'?1:0;this.msg='';this.n=0;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p).slice(-1)[0]})`;if(id=='lock')this.t=this.lock}
 open(go){this.on=1;if(go=='sync'){this.home();return this.press('sync')}if(go=='unlock'){this.home();if(!this.lock)this.lock='m';return this.press('holdm')}if(!QR_SET[go])return this.home();this.enter(go)}
 lockd(w){this.flash=4;this.say={m:'The menus are locked. Hold menu to unlock.',p:'The power button is locked. Hold menu to unlock.',g:'The gain is locked. Hold menu to unlock.'}[w]}
 press(a){
  if(a=='power'){if(!this.on){this.on=1;return this.home()}if(this.lock.includes('p'))return this.lockd('p');this.on=0;this.id=null;this.t=null;this.ir=0;this.msg='';this.st=0;this.say='The receiver is off. Hold the power button to switch it on.';return}
  if(a=='tx'){this.tx=this.tx?0:1;this.say=this.tx?'The transmitter is on: the blue rf light is on.':'The transmitter is off: the rf light is off.';return}
  if(a=='level'){this.lvl=(this.lvl+1)%8;this.say=['No sound.','Soft sound.','Soft sound.','Good: at least 3 bars and a green light.','Good, loud sound.','Yellow light: close to the limiter.','Red light: the limiter works. Lower the gain.','TxOL: the input of the transmitter is overloaded. Turn the microphone or instrument down.'][this.lvl];return}
  if(!this.on){this.say='The receiver is off. Switch it on first.';return}
  if(a=='done'){if(this.st!=1||!/scan/.test(this.id))return;if(this.id=='scan'){this.group=2;this.chan=1;this.ev.scan=1;this.home('The scan is ready. The display shows the group and channel it found. Now sync the transmitter.')}else{this.st=2;this.say='The scan is ready. The displays of the other receivers flash. Press enter to send the frequencies out, or menu to cancel.'}return}
  if(a=='hold'){if(this.ir!=1){this.say='Press sync on the receiver first.';return}this.ir=2;this.tx=1;
   if(this.id=='upd'){this.msg='good';this.ev.upd=1;this.say='The infrared light stays on and the update runs from 0 to 100%. Then the display shows TX Update good.';return}
   if(this.id=='preset'){this.ev.preset=1;this.say='The infrared light stays on. The transmitter gets the settings.';return}
   this.msg='good';this.ev.sync=1;this.say='The infrared light stays on, and the display shows good. The transmitter now has the same frequency.';return}
  if(a=='sync'){if(this.lock.includes('m'))return this.lockd('m');if(this.id!='cust')this.id=null;this.t=null;this.st=0;this.ir=1;this.msg='sync';this.say='The red infrared light flashes. Hold the infrared windows less than 15 cm apart.';return}
  if(a=='holdm'){if(!this.id&&!this.msg&&this.lock){this.id='lock';this.t='';this.st=9;this.say='The open lock shows. Press enter to take off all locks.';return}this.home();return}
  if(a=='adv'){if(this.id||this.msg)this.home();if(this.lock.includes('m'))return this.lockd('m');return this.enter('cust')}
  if(this.msg||this.ir&&!this.id){if(a=='menu'||a=='enter')this.home();return}
  const id=this.id,d=a=='up'?1:a=='down'?-1:0,cl=(v,l,h)=>Math.max(l,Math.min(h,v));
  if(!id){if(d){if(this.lock.includes('g'))return this.lockd('g');this.gain=cl(this.gain+d,-18,42);this.ev.gain=1;this.say=`Gain ${this.gain>0?'+':''}${this.gain} dB.`;return}
   if(a=='menu'){if(this.lock.includes('m'))return this.lockd('m');return this.enter('scan')}if(a=='enter')this.say='For the advanced menu, hold enter and press menu.';return}
  if(a=='menu'){const L=QR_MAIN.includes(id)?QR_MAIN:QR_ADV,i=L.indexOf(id);if(this.st&&id!='cust'){this.enter(id);this.say='Cancelled. '+this.say;return}return i+1<L.length?this.enter(L[i+1]):this.home()}
  if(id=='scan'||id=='nscan'){if(a=='enter'){if(!this.st){this.st=1;this.n=0;this.say='The receiver scans.'}else if(this.st==2){this.ev.dep=1;this.home('Sent. The lights of each receiver flash when it has its new frequency.')}}return}
  if(id=='group'||id=='chan'){if(d){this.t=cl((this.t??this[id])+d,1,99);this.say=`${this.S.n} ${this.t}. Press enter to save.`}else if(a=='enter'){if(this.t!=null)this[id]=this.t;this.t=null;this.ev['save:'+id]=1;if(id=='group'){this.enter('chan')}else this.say='Saved. Set the transmitter to the same channel, or sync it.'}return}
  if(id=='lock'){if(d&&this.st!=9){const i=QR_LK.indexOf(this.t);this.t=QR_LK[(i+d+8)%8];this.say=this.t?'Lock: '+[...this.t].map(c=>({m:'menu',p:'power',g:'gain'})[c]).join(', ')+'. Press enter to save.':'Nothing locked. Press enter to save.'}else if(a=='enter'){this.lock=this.t;this.ev[this.lock?'locked':'unlocked']=1;this.home(this.lock?'Saved. The lock and the locked parts show on the display.':'Saved. Nothing is locked.')}return}
  if(id=='enc'){if(d){this.t=(this.t??this.enc)=='OFF'?'on':'OFF';this.say=(this.t=='on'?'Encryption on.':'Encryption off.')+' Press enter to save.'}else if(a=='enter'){if(this.t!=null&&this.t!=this.enc){this.enc=this.t;this.ev.enc=this.enc}this.t=null;this.home('Saved. Now sync the transmitter, or the display shows FAIL.')}return}
  if(id=='freq'){if(d){this.t=+cl((this.t??this.freq)+d*.025,572,636).toFixed(3);this.say=this.t.toFixed(3)+' MHz. Press enter to save.'}else if(a=='enter'){if(this.t!=null)this.freq=this.t;this.t=null;this.ev['save:freq']=1;this.home('Saved. Set the transmitter to the same frequency, or sync it.')}return}
  if(id=='tvch'||id=='alert'){const n=id=='tvch'?5:2;if(d){this.t=cl((this.t??this[id])+d,0,n-1);this.say=(id=='tvch'?this.S.o[this.t]:this.t?'On':'Off')+'. Press enter to save.'}else if(a=='enter'){if(this.t!=null)this[id]=this.t;this.t=null;this.ev['save:'+id]=1;this.say='Saved.'}return}
  if(id=='cust'){const c=this.cg;if(a=='enter'){this.st=this.st==3?2:this.st+1;this.t=this.st;if(this.st==1)this.say='The group flashes. Choose U1 to U6 with the arrows and press enter.';if(this.st==2)this.say=(this.ev.cf?'Saved. ':'')+'The channel flashes. Choose 1 to 60 and press enter. Press menu when you are done.';if(this.st==3)this.say='The frequency flashes. Choose it with the arrows and press enter.';return}
   if(d&&this.st==1)c[0]=cl(c[0]+d,1,6);if(d&&this.st==2)c[1]=cl(c[1]+d,1,60);if(d&&this.st==3){c[2]=+cl(c[2]+d*.025,572,636).toFixed(3);this.ev.cf=1}if(d&&!this.st)this.say='Press enter first.';return}
  if(id=='upd'){if(a=='enter'&&!this.st){this.st=1;this.ir=1;this.say='The infrared light flashes. Hold the transmitter in front of the window and keep it still.'}return}
  if(id=='ip'){if(a=='enter'){if(!this.st){if(this.t!=null)this.mode=this.t;this.t=null;if(this.mode){this.st=1;this.t=1;this.say='The first group flashes. Change it with the arrows and press enter for the next one.'}else{this.ev.au=1;this.say='Saved. The receiver gets its address from the network.'}}else if(this.st<4){this.st++;this.t=1;this.say=`Now group ${this.st} of the address.`}else{this.st=0;this.t=null;this.ev.ip=1;this.say='Saved. The real receiver now shows the subnet mask, where you choose from ready values. The guide has no picture of it.'}return}
   if(d){if(!this.st){this.t=(this.t??this.mode)?0:1;this.say=this.S.o[this.t]+'. Press enter.'}else this.ip[this.st-1]=cl(this.ip[this.st-1]+d,0,255)}return}
  if(id=='nrst'){if(a=='enter'){this.mode=0;this.ip=[0,0,0,0];this.ev.nrst=1;this.home('Done. The receiver gets its address from the network again.')}return}
  if(id=='all'){if(a=='enter'){const e=this.ev;this.reset();this.ev=e;this.ev.all=1;this.say='Done. The receiver has its factory settings again. The guide only gives the factory gain, 12 dB.'}}}
 // 1040 x 420 points: twice the photo of the front
 draw(g,W,H){const bg='#050608',fg='#f4f7f8';g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;g.save();g.scale(W/1040,H/420);g.fillStyle=g.strokeStyle=fg;
  const id=this.id,b=this.bl,L=(t,x,y,s=40,o)=>QT(g,t,x,y,s,o),tv=t=>QX(g,t,98,16,40,58,52),top=(t,x=676)=>QX(g,t,x,14,36,60,44),fr=f=>top(f.toFixed(3)),mhz=()=>L('MHz',938,70,32),big=(t,x=122,y=232)=>QX(g,t,x,y,76,102,92),G=(t)=>QX(g,String(t).padStart(2),36,232,76,102,88),C=t=>QX(g,String(t).padStart(2),236,232,76,102,88),lb=(...n)=>n.forEach(n=>L(n,{group:56,channel:224,rf:516,audio:670,gain:842}[n],400,46)),net=(x=246,y=12)=>{g.lineWidth=4;for(const [a,c] of [[26,0],[0,34],[54,34]])g.strokeRect(x+a,y+c,24,19);g.beginPath();g.moveTo(x+38,y+19);g.lineTo(x+38,y+27);g.moveTo(x-4,y+27);g.lineTo(x+82,y+27);g.moveTo(x+12,y+27);g.lineTo(x+12,y+34);g.moveTo(x+66,y+27);g.lineTo(x+66,y+34);g.stroke()},ant=(x)=>{g.lineWidth=4;g.beginPath();g.moveTo(x-17,372);g.lineTo(x+17,372);g.lineTo(x,390);g.closePath();g.moveTo(x,372);g.lineTo(x,406);g.stroke()},pad=(l,o)=>{QLOCK(g,838,118,62,80,o,bg);[['menu','m'],['power','p'],['gain','g']].forEach(([t,c],i)=>l.includes(c)&&L(t,910,142+i*28,32))};
  g.fillRect(16,88,990,5);g.fillRect(16,350,990,5);
  if(this.msg){if(this.msg=='sync')big('SyNC',140);else if(b||!this.blinks)big('good',140);g.restore();return}
  if(!id){L('TV',34,74,32);if(this.tvch<4)tv('31');fr(this.freq);mhz();net();if(this.enc=='on')QKEY(g,440,128,92);if(this.lock&&!(this.flash&&!b))pad(this.lock,0);
   if(this.tx){QBAT(g,34,140,102,44,5);QX(g,'09',146,130,38,60,47);L('hr',244,188,34);QX(g,'30',288,130,38,60,47);L('mn',386,188,34);for(let i=0;i<4;i++){const h=[46,74,106,140][i];g.beginPath();g.roundRect(434+i*43,326-h,28,h,14);g.fill()}ant(622)}
   if(this.tx){const n=Math.min(4,this.lvl);for(let i=0;i<n;i++){g.beginPath();g.roundRect(702,300-i*35,56,26,13);g.fill()}if(this.lvl==7){g.beginPath();g.roundRect(684,160,92,26,13);g.fill();L('TxOL',676,146,36)}}
   G(this.group);C(this.chan);const v=Math.abs(this.gain);L(this.gain<0?'−':'+',788,298,44);QX(g,String(v).padStart(2),816,232,76,102,88);L('dB',984,326,34);lb('group','channel','rf','audio','gain');g.restore();return}
  if(id=='scan'||id=='nscan'){const on=!(this.st==1&&b);if(on)L('scan',514,70,58,{w:700});if(id=='nscan')L('network',388,70,36);if(this.st!=2||b){g.save();if(this.st==2)C(1);else if(!this.st)C(1);else{g.lineWidth=11;g.beginPath();const p=b?[[246,280],[250,240],[300,240]]:[[318,330],[368,330],[374,290]];g.moveTo(...p[0]);g.lineTo(...p[1]);g.lineTo(...p[2]);g.stroke()}g.restore()}lb('channel')}
  if(id=='group'){if(b||!this.blinks)G(this.t??this.group);lb('group')}
  if(id=='chan'){if(b)C(this.t??this.chan);lb('channel')}
  if(id=='lock'){if(b||this.st==9)pad(this.t??this.lock,!(this.t??this.lock))}
  if(id=='enc'){QKEY(g,440,128,92);if(this.t==null||b)big((this.t??this.enc)=='on'?'ON':'OFF')}
  if(id=='freq'){if(this.t==null||b)fr(this.t??this.freq);mhz()}
  if(id=='cust'){const c=this.cg;if(this.st!=1||b)QX(g,'U'+c[0],36,232,76,102,88);if(this.st!=2||b)C(c[1]);if(this.st!=3||b)fr(c[2]);mhz();lb('group','channel')}
  if(id=='tvch'){L('TV',34,74,32);tv('CH');top('SPACE');mhz();const v=['6','7','8','6JP','OFF'][this.t??this.tvch];if(this.t==null||b)big(v,v.length>1?122:190)}
  if(id=='alert'){top('ALERt');g.lineWidth=5;g.strokeRect(68,146,72,36);g.fillRect(140,155,9,18);QX(g,'Lo',164,130,38,60,47);if(this.t==null||b)big((this.t??this.alert)?'ON':'OFF')}
  if(id=='preset'){top('PrESEt');L('Tx',700,146,38);big('bn gn',30)}
  if(id=='upd'){top('UPdAtE');big('HH bP',30)}
  if(id=='ip'){tv('IP');const z=v=>String(v).padStart(3,'0'),s=this.st,o=i=>s!=i||b,[p,q,r,t]=this.ip;const E=(v,x,y,w,h,d)=>QX(g,z(v),x,y,w,h,d);if(o(1))E(p,620,14,36,60,46);g.fillRect(762,66,8,8);if(o(2))E(q,778,14,36,60,46);if(o(3))E(r,146,122,44,72,62);if(o(4))E(t,130,232,76,102,92);if(s||this.t==null||b)QX(g,(!s&&this.t!=null?this.t:this.mode)?'St':'AU',650,232,76,102,92)}
  if(id=='nrst'){L('network',388,70,36);big('RSEt',90)}
  if(id=='all'){top('ALL',800);big('RSEt',90)}
  g.restore()}
 lights(){const o=this.on,l=this.lvl;return{on:o,btn:{},led:o?{rf:this.tx?'b':'',au:this.tx&&l?l==6?'r':l==5?'y':'g':'',ir:this.ir==1?this.bl?'r':'':this.ir==2?'r':''}:{}}}
}
const QR_PANEL=bt=>`<div class="r">${bt('up','▲','Up')+bt('down','▼','Down')+bt('menu','menu')+bt('enter','enter')+bt('sync','sync')}</div><div class="leds"><span><i data-l="au"></i>audio</span><span><i data-l="rf"></i>rf</span><span><i data-l="ir"></i>ir</span></div>`;
const QR_EXTRA=S=>[['power',S.on?'Switch off':'Switch on',!S.on],['adv','Hold enter and press menu'],['holdm','Hold menu'],['hold','Hold a transmitter in front of the window'],['tx',S.tx?'Transmitter off':'Transmitter on',!S.tx],['level','Louder sound']];
const QR_TASKS=[
 {n:'Turn the gain up to +15 dB',p:27,s:[['Press ▲ on the home screen until the gain is +15 dB.',S=>S.gain==15]]},
 {n:'Find a free channel and sync',p:29,s:[['Press menu. The display shows scan.',S=>S.id=='scan'],['Press enter and wait for the scan.',S=>!!S.ev.scan],['Press sync.',S=>S.ir==1&&S.msg=='sync'],['Hold the transmitter in front of the window (button below the display).',S=>!!S.ev.sync]]},
 {n:'Lock the menus and unlock them again',p:22,s:[['Press menu until the lock shows.',S=>S.id=='lock'],['Choose menu with ▲ and press enter.',S=>S.lock.includes('m')],['Hold menu (button below the display).',S=>S.st==9],['Press enter.',S=>!!S.ev.unlocked]]},
 {n:'Encrypt the sound',p:27,s:[['Press menu until the key shows.',S=>S.id=='enc'],['Choose on and press enter.',S=>S.enc=='on'],['Press sync and hold the transmitter in front of the window.',S=>!!S.ev.sync]]},
 {n:'Make a custom group',p:34,s:[['Hold enter and press menu.',S=>S.id=='cust'],['Press enter and choose the group. Press enter again.',S=>S.id=='cust'&&S.st==2],['Choose the channel and press enter.',S=>S.id=='cust'&&S.st==3],['Choose the frequency and press enter.',S=>S.id=='cust'&&S.st==2&&!!S.ev.cf]]},
 {n:'Switch the low battery alert off',p:26,s:[['Hold enter and press menu, then press menu until ALErt shows.',S=>S.id=='alert'],['Choose off and press enter.',S=>!S.alert]]}];
