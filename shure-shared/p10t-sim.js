// Shure P10T (PSM 1000) practice panel. The home screen is copied dot by dot from Shure's product photo. The menus are from the drawing of the menu structure in the 2014 guide (Rev. 3), which the current guide leaves out; it pictures no menu screens, so they are cards with the words of the guide.
// pages: number = current guide, 'g5' = printed page 5 of the 2014 guide
const PT_MW=['10','50','100'],PT_SET={
 radio:{n:'Radio',p:['g5','g6'],what:'Frequency and power of this transmitter.',f:[{l:'G',v:'01',t:1},{l:'Ch',v:'03',t:1},{l:'MHz, steps of 1 MHz',v:471,min:470,max:541,step:1},{l:'MHz, steps of 25 kHz',v:975,min:0,max:975,step:25,pad:3},{l:'RF POWER',o:PT_MW.map(x=>x+'mW')}],it:['custom']},
 custom:{n:'Custom',p:['g5',18],what:'Makes your own groups of frequencies: U1, U2 and so on.',use:'Pick a group, a channel and a frequency. Then use Next for the next channel.',f:[{l:'Group',v:'U1',t:1},{l:'Channel',v:'01',t:1},{l:'Freq',v:'',t:1}],it:['next','load','clear']},
 next:{n:'Next',p:18,what:'Goes to the next channel in the group.'},
 load:{n:'Load',p:18,what:'Finds all other devices of the same model and band on the network. Then press enter to copy the custom groups to them.',use:'This replaces all custom groups they have.'},
 clear:{n:'Clear',p:18,what:'Deletes all custom groups on every device on the network.'},
 audio:{n:'Audio',p:['g5',9],what:'Input sensitivity, mono or stereo, and level.',f:[{l:'Input',o:['Line','Aux'],d:['Line: +4 dBu, for line level.','Aux: -10 dBV, for aux level.']},{l:'Mode',o:['Stereo/MX','Mono','PTP'],d:['Each input is sent as its own channel. Use this for stereo and for MixMode.','Both inputs are mixed into one channel.','Point to point: sends to a Shure UHF-R receiver.']},{l:'Level',o:['-16dB','-9dB','0dB']}]},
 util:{n:'Util',p:'g6',what:'Name, display, locks, network and more.',it:['chname','disp','lock','net','more']},
 chname:{n:'Channel Name',p:'g6',what:'Name of this transmitter. A sync copies it to the bodypack.',f:[{l:'Channel Name',v:'',t:1}]},
 disp:{n:'Display',p:'g6',what:'How the display looks.',f:[{l:'Brightness',o:['High','Med','Low']},{l:'Disp. Invert',o:['Off','On'],d:['Light letters on a dark background.','Dark letters on a light background.']},{l:'Contrast',v:'',t:1}]},
 lock:{n:'Lock',p:'g6',what:'Locks the power switch or the buttons.',f:[{l:'Power Switch',o:['Off','Locked'],d:['The front power switch works.','The front power switch is locked. The power switch on the back always works.']},{l:'Front Panel',o:['Off','Locked'],d:['The buttons work.','The buttons of this transmitter are locked.']}]},
 net:{n:'Network',p:['g6',21],what:'The network settings. Both transmitters share one set.',it:['device','netset','find']},
 device:{n:'Device',p:'g6',what:'Name of the whole unit on the network.',f:[{l:'Device',v:'',t:1}]},
 netset:{n:'Setup',p:['g6',21],what:'How the unit gets its network address.',f:[{l:'Mode',o:['Automatic','Manual'],d:['For networks with DHCP.','You enter the address and the mask yourself.']},{l:'IP',v:'',t:1},{l:'SUB',v:'',t:1},{l:'MAC',v:'view only',t:1}]},
 find:{n:'Find All',p:'g6',what:'Lists all devices on the network.',use:'Choose a device and press Show Info for its details. Flash makes the lights of the devices flash.',info:['Show Info','Flash','Back']},
 more:{n:'More',p:'g6',what:'Serial number, reset and firmware.',it:['pid','reset','fw']},
 pid:{n:'Product ID',p:'g6',what:'Shows the serial number.'},
 reset:{n:'Reset All',p:'g6',what:'Puts all devices on the network back to the factory settings.',use:'This is for every networked device, not only this one.'},
 fw:{n:'FW Update',p:['g6',23],what:'Shows the bodypack firmware that is stored in the transmitter. Download sends it to a bodypack by infrared.',use:'Keep the infrared windows in line. It can take 50 seconds or longer. Do not switch the bodypack off before it is ready.',info:['Download']},
 unlock:{n:'Util',p:'g6',what:'The front panel of this transmitter is locked. Press enter for Unlock.',info:['Unlock']},
 sync:{n:'Sync',p:['g5',18],what:'Copies settings to a bodypack, or gets a frequency from it, by infrared.',it:['rx','spec','dosync']},
 rx:{n:'RxSetup',p:['g5',18],what:'Settings that a sync also changes on the bodypack.',use:'NoChange leaves a setting as it is.',f:[{l:'Lock',o:['NoChange','ON','Off']},{l:'V Lim',o:['NoChange','ON','Off']},{l:'Lim Val',v:'NoChange',t:1},{l:'HiBoost',v:'NoChange',t:1},{l:'Mode',o:['NoChange','ST','MX'],d:['','Stereo.','MixMode.']},{l:'Bal Mx',v:'NoChange',t:1},{l:'Bal St',v:'NoChange',t:1}]},
 spec:{n:'Spectrum',p:['g5',22],what:'Shows a scan of the radio band that a bodypack made.',use:'Hold the windows in line and press SyncScan to load the scan.',info:['Sync Scan','Deploy: give open frequencies to all transmitters','Cursor: move the cursor','Zoom: zoom in at the cursor']},
 dosync:{n:'Sync',p:[9,18],what:'Starts the sync. Hold the bodypack in front of the sync window.'}
};
const PG=p=>String(p)[0]=='g'?'2014 guide, p. '+String(p).slice(1):'p. '+p;
class PtSim extends MenuSim{
 constructor(){const hello='The home screens of both transmitters. The four buttons beside a display open Radio, Audio, Util and Sync.';
  super({n:2,multi:0,SET:PT_SET,hello});Object.assign(this,{a:0,main:1,lv:[4,4],rf:[1,1],mon:1,syn:0,lk:0});const v0=this.vals;
  this.V=[{...v0,audio0:'Aux',audio2:'0dB'},{...v0,radio1:'04',radio2:472,radio3:300,audio0:'Line',audio2:'-16dB'}];this.vals=this.V[0]}
 rows(){const s=this.S;return[...(s.f||[]).map((f,i)=>({f,i})),...(s.it||[]).map(id=>({id}))]}
 use(t){if(t==this.a)return;if(this.old)this.cancel();this.V[this.a]=this.vals;this.a=t;this.vals=this.V[t];this.path=[];this.ed=0;this.syn=0}
 cancel(){this.vals=this.V[this.a]=this.old;this.old=null;this.ed=0}
 enter(id){this.path.push(id);this.cur=0;this.ed=0;const s=this.S;this.ev['at:'+id]=1;if(id=='dosync'){this.syn=1}this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (${PG([].concat(s.p)[0])})`}
 open(go){this.on=1;this.main=1;this.path=[];this.syn=0;if(this.old)this.cancel();if(go=='home'){this.say=this.c.hello;return}if(!PT_SET[go])return;const p=this.chain(go);this.path=p.slice(0,-1);this.enter(go);if(go=='dosync')this.syn=1}
 desc(){const r=this.rows()[this.cur];if(!r)return;this.say=r.id?`${PT_SET[r.id].n}: ${PT_SET[r.id].what} Press enter to open it.`:r.f.t?`${r.f.l}. The practice panel does not change this value.`:`${r.f.l}. Turn the control wheel to change it.`}
 turn(d){const R=this.rows(),r=R[this.cur];if(!r){this.say='There is nothing to change with the wheel here.';return}if(r.id){this.cur=Math.max(0,Math.min(R.length-1,this.cur+d));this.desc();return}
  const f=r.f,k=this.id+r.i;if(f.t){this.say='The practice panel does not change this value. Push the wheel for the next item.';return}this.old??={...this.vals};const v=this.vals[k];
  this.vals[k]=f.o?f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(v)+d))]:Math.max(f.min,Math.min(f.max,v+d*f.step));this.ed=1;this.say=(f.d?.[f.o.indexOf(this.vals[k])]||f.l+'.')+' Press enter to save or exit to cancel.'}
 push(){const n=this.rows().length;if(!n)return;this.cur=(this.cur+1)%n;this.desc()}
 save(){if(this.id=='dosync')return;if(this.id=='unlock'){this.vals.lock1='Off';this.ev.unlock=1;this.path=[];this.say='The front panel is unlocked.';return}const r=this.rows()[this.cur];if(this.old){const w=this.old;this.old=null;this.ed=0;if(this.id=='radio'&&(w.radio2!=this.vals.radio2||w.radio3!=this.vals.radio3))this.vals.radio0=this.vals.radio1='--';this.V[this.a]=this.vals;this.ev['save:'+this.id]=1;this.say='Saved.'+(this.id=='lock'&&this.vals.lock1=='Locked'?' To unlock, press exit and then Util.':'');return}if(r?.id)return this.enter(r.id);if(r)this.say='Turn the control wheel first to change the value.'}
 back(){if(this.old){this.cancel();this.say='Cancelled. The old value is back.';return}const was=this.path.pop();this.syn=0;const i=this.S?this.rows().findIndex(r=>r.id==was):0;this.cur=Math.max(0,i);this.say=this.S?this.S.n+'.':this.c.hello}
 press(a){
  if(a=='main'){this.main=this.main?0:1;this.path=[];this.syn=0;if(this.old)this.cancel();this.say=this.main?this.c.hello:'The power switch on the back cuts all power. It always works, also when the front switch is locked.';return}
  if(!this.main){this.say='There is no power. Use the power switch on the back.';return}
  if(a=='power'){if(this.V.some((v,i)=>(i==this.a?this.vals:v).lock0=='Locked')){this.say='The front power switch is locked. Unlock it with Util, Lock, Power Switch.';return}this.on=this.on?0:1;this.path=[];this.syn=0;if(this.old)this.cancel();this.say=this.on?this.c.hello:'The transmitter is off.';return}
  if(!this.on){this.say='The transmitter is off. Use the power switch on the right.';return}
  if(a=='mon'){this.mon=1-this.mon;this.say=`You now hear transmitter ${this.mon+1} on the headphones.`;return}
  if(a=='level'){this.lv[this.a]=(this.lv[this.a]+1)%9;const l=this.lv[this.a];this.say=`Transmitter ${this.a+1}: `+(l==8?'the red clip light is on. Turn the source down or set the input to Line.':l>5?'the two yellow lights should flicker at the average level.':l?'more sound.':'no sound.');return}
  let m=a.match(/^rf([12])$/);if(m){const t=m[1]-1;this.rf[t]=this.rf[t]?0:1;this.say=`Transmitter ${t+1}: the radio signal is ${this.rf[t]?'on':'off. No signal leaves the antenna'}.`;this.ev['rf'+t]=this.rf[t];return}
  m=a.match(/^nav([12]):([1-4])$/);if(m){const t=m[1]-1,k=+m[2];this.use(t);if(this.path.length&&!this.old&&this.id!='dosync'||this.path.length&&this.old){this.say='The guide does not show what these buttons do inside this menu. Use the control wheel, enter and exit.';return}this.path=[];this.syn=0;
   if(this.vals.lock1=='Locked'){if(k==3)this.enter('unlock');else this.say='The front panel of this transmitter is locked. Choose Util to unlock it.';return}
   return this.enter(['radio','audio','util','sync'][k-1])}
  if(a=='hold'){if(this.id=='dosync'&&this.syn==1){this.syn=2;this.ev.sync=1;this.say='SYNC SUCCESS. The level lights flash. Now both use the same frequency.'}else this.say='First press Sync, then choose Sync in that menu.';return}
  if(this.vals.lock1=='Locked'&&!this.path.length&&/^(enter|push|wheel)/.test(a)){this.say='The front panel of this transmitter is locked. Choose Util to unlock it.';return}
  if(!this.path.length){this.say='Press one of the four buttons beside a display first.';return}
  if(a=='exit')return this.back();if(this.syn==2&&a=='enter')return this.back();if(a=='enter')return this.save();if(a=='push')return this.push();if(a.startsWith('wheel:'))return this.turn(+a.slice(6))}
 // drawing space = the glass in the photo, 1740 x 590
 draw(g,W,H,t=this.a){const v=t==this.a?this.vals:this.V[t],on=this.on&&this.main,inv=v.disp1=='On',L={High:1,Med:.72,Low:.45}[v.disp0]||1,mix=c=>`rgb(${c.map(x=>Math.round(x*L))})`,A=mix([44,54,14]),B=mix([224,232,8]),bg=inv?B:A,fg=inv?A:B;
  if(!on){g.fillStyle='#10140a';g.fillRect(0,0,W,H);return}
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(t==this.a&&this.path.length){const s=this.S,p=[].concat(s.p)[0],foot=`Words from the ${String(p)[0]=='g'?'2014 guide, p. '+p.slice(1):'guide, p. '+p}. No picture of this screen.`,q={bg,fg,t:s.n,foot,sel:1,cur:this.cur,ed:!!this.old};
   if(this.id=='dosync')return this.card(g,W,H,{...q,sel:0,lines:this.syn==2?['SYNC SUCCESS']:['Hold the bodypack in front of the','sync window. If it fails: Retry']});
   const R=this.rows();return this.card(g,W,H,{...q,lines:R.length?R.map(({f,i,id})=>{if(id)return PT_SET[id].n+'  ▸';const x=v[this.id+i];return[f.l,f.t?x||'…':f.pad?String(x).padStart(f.pad,'0'):x]}):s.info||[s.what.split('. ')[0].replace(/\.$/,'')],sel:R.length>0||this.id=='unlock'})}
  g.save();g.scale(W/1740,H/590);g.translate(-75,-85);g.fillStyle=fg;
  const T=(s,x,y,w,h)=>PIX(g,s,x,y,w,{w,h}),r=(s,x,y,w,h)=>{const n=String(s);T(n,x-PIX.w(n,w),y,w,h)},mhz=(x,y,w,h)=>{const [a,b]=[v.radio2,String(v.radio3).padStart(3,'0')];T(a,x,y,w,h);const x2=x+PIX.w(String(a),w)+w;g.fillRect(x2+w*.4,y+5.6*h,w*1.5,h*1.4);T(b,x2+w*2.8,y,w,h)};
  T(['VOX1','VOX2'][t],92,98,18,21.2);mhz(92,310,14.9,21);T('MHz',694,356,9.5,10.8);T('G:'+v.radio0,92,522,9.5,13.4);T('Ch:'+v.radio1,425,520,10,13.4);
  const md={'Stereo/MX':'St',Mono:'Mono',PTP:'PTP'}[v.audio1],mw=PIX.w(md,9.4)+22,x=1373-mw;g.fillRect(x,88,mw,130);g.fillStyle=bg;T(md,x+11,100,9.4,12.6);g.fillStyle=fg;
  if(v.lock1=='Locked'||v.lock0=='Locked'){const X=x-104;g.fillRect(X,142,68,58);g.fillRect(X+14,198,40,14);g.fillRect(X+12,106,44,12);g.fillRect(X+4,114,14,32);g.fillRect(X+50,114,14,32);g.fillStyle=bg;g.fillRect(X+28,162,18,24);g.fillStyle=fg;g.fillRect(X+37,170,9,8)}
  r(v.audio0,1373,236,8.7,10.8);r('TV: '+(14+Math.floor((v.radio2+v.radio3/1000-470)/6)),1373,340,8.7,10.8);r(v.radio4,1373,444,8.7,10.8);r('Lvl:'+v.audio2.padStart(5),1373,549,8.3,10.8);
  ['Radio','Audio','Util','Sync'].forEach((s,i)=>{const y=93+i*140,w=PIX.w(s,9.9);r(s,1790,y,9.9,13.8);g.fillRect(1790-w-5,y+104,w+9,8)});g.restore()}
 lights(){const on=this.on&&this.main,b={};if(on){b.enter=!!this.old;b.exit=this.path.length>0}
  return{on,btn:{},main:this.main,rf:this.rf.map(x=>on&&x),lv:this.lv.map((l,t)=>on?this.syn==2&&t==this.a?8:l:0),mon:on?this.mon+1:0,ent:on?b.enter?2:1:0,led:{r1:on&&this.rf[0]?'b':'',r2:on&&this.rf[1]?'b':'',m1:on&&this.mon==0?'a':'',m2:on&&this.mon==1?'a':'',c1:on&&this.lv[0]==8?'r':'',c2:on&&this.lv[1]==8?'r':''}}}
}
const PT_PANEL=bt=>{const nav=t=>`<div class="g"><b>Display ${t}</b><div class="r">${['Radio','Audio','Util','Sync'].map((n,i)=>bt(`nav${t}:${i+1}`,n,n+' button of transmitter '+t)).join('')}</div></div>`;
 return `<div class="r">${nav(1)}${nav(2)}</div><div class="r"><div class="g"><b>control</b><div class="r">${bt('wheel:-1','◀','Turn the control wheel left')+bt('push','push')+bt('wheel:1','▶','Turn the control wheel right')}</div></div><div class="g"><b>&nbsp;</b><div class="r">${bt('enter','enter')+bt('exit','exit')}</div></div></div>
 <div class="r">${bt('rf1','RF 1')+bt('rf2','RF 2')+bt('mon','monitor','Push the monitor knob')+bt('power','power')}</div><div class="leds"><span><i data-l="r1"></i><i data-l="r2"></i>RF 1, 2</span><span><i data-l="c1"></i><i data-l="c2"></i>Clip 1, 2</span><span><i data-l="m1"></i><i data-l="m2"></i>Monitor 1, 2</span></div>`};
const PT_EXTRA=S=>[['hold','Hold a bodypack in front of the sync window'],['level','Louder sound on transmitter '+(S.a+1)],['main',S.main?'Power switch on the back off':'Power switch on the back on',!S.main]];
const PT_TASKS=[
 {n:'Set the input to line level',p:'5 of the 2014 guide',s:[['Press Audio beside display 1.',S=>S.id=='audio'&&S.a==0],['Set Input to Line with the control wheel and press enter.',S=>S.vals.audio0=='Line'&&!S.old&&!!S.ev['save:audio']]]},
 {n:'Change the frequency to 480.975 MHz',p:'5 of the 2014 guide',s:[['Press Radio.',S=>S.id=='radio'],['Push the wheel until the line with steps of 1 MHz is chosen and turn to 480.',S=>S.id=='radio'&&S.vals.radio2==480],['Press enter to save.',S=>S.vals.radio2==480&&!S.old&&!!S.ev['save:radio']]]},
 {n:'Sync a bodypack',p:'9',s:[['Press Sync beside a display.',S=>S.path[0]=='sync'],['Choose Sync in the menu and press enter.',S=>S.id=='dosync'],['Hold the bodypack in front of the sync window (button below).',S=>!!S.ev.sync]]},
 {n:'Lock the front panel and unlock it again',p:'6 of the 2014 guide',s:[['Press Util, choose Lock and press enter.',S=>S.id=='lock'],['Push the wheel to go to Front Panel, turn to Locked and press enter.',S=>S.vals.lock1=='Locked'&&!S.old&&!!S.ev['save:lock']],['Press exit until you see the home screen. Then press Util and enter to unlock.',S=>!!S.ev.unlock]]},
 {n:'Switch off the radio signal of transmitter 1',p:'9',s:[['Press the RF 1 switch.',S=>S.ev.rf0===0]]}
];
