// Shure SLXD5+ and SLXD5 pocket receivers: menus, practice panel, 3D model and guide. S5 = 1 SLXD5+ (its own guide 2026) | 0 SLXD5 (SLX-D guide 7.0, 2026-A). Set by the page.
const S5M=S5?'SLXD5+':'SLXD5',S5P=(p,l)=>S5?p:l;
const S5_SET={
 root:{n:'Menu',p:S5P(5,15),what:'The menus of the receiver.',it:['freq','aout','name','dev','tx','multi',...(S5?['help']:[])]},
 freq:{n:'Frequency',p:S5P(5,15),what:'Finds or sets the frequency.',it:S5?['man','cscan','gscan','band','int']:['cscan','gscan','man']},
 man:{n:'Manual Setup',p:S5P([20,5],[30,16]),what:'You set the group, channel or frequency yourself.',use:S5?'Enter saves it. A linked transmitter follows by itself.':'Then sync the transmitter.',f:[{l:'G',v:'',t:1},{l:'C',v:'',t:1},{l:'MHz',v:'',t:1}]},
 cscan:{n:'Channel Scan',p:S5P([20,5],[30,31]),what:'Finds a free channel within the chosen group.',use:'Use the same group as the other receivers in the band.',steps:['Choose the group with the arrows','Channel found: press enter to use it']},
 gscan:{n:'Group Scan',p:S5P([20,5],30),what:'Finds the group with the most free channels. Some bands have only one group.',steps:['Start the scan','Best group: press enter to use it']},
 band:{n:'RF Band',p:[9,10],what:'Matches the receiver to transmitters of the earlier SLX-D series.',use:'The bands here are those of the G57 version, for the USA, Canada and Latin America.',f:[{l:'RF Band',o:['G57','G58','H55','J52']}]},
 int:{n:'Interference',p:22,what:'What the receiver does when something disturbs the radio signal.',use:'Automatic needs a group without dashes, and a linked transmitter that is on and close enough.',f:[{l:'Mode',o:['Alert','Manual','Automatic'],d:['A warning appears on the display.','A warning appears. Press enter and choose a new frequency yourself.','The receiver finds a new frequency and moves the transmitter along.']}]},
 aout:{n:'Audio Out',p:S5P(5,16),what:'Sound outputs.',it:['out','hp','mic',...(S5?['dfr','enc']:[])]},
 out:{n:'Audio Out',p:S5P([5,15],[16,12]),what:'Mode and level of the camera output.',use:'Balanced (Mono) is for XLR inputs, Dual Mono for 3.5 mm inputs.',f:[{l:'Mode',o:['Balanced (Mono)','Dual Mono']},{l:'Gain',v:'',t:1}]},
 hp:{n:'Headphone',p:S5P(5,16),what:'Volume of the headphone output.',f:[{l:'Gain',v:'',t:1}]},
 mic:{n:'Mic/Line',p:S5P([5,21],[16,29]),what:'Matches the camera output to the input of the camera or recorder.',f:[{l:'Level',o:['Line','Mic']}]},
 dfr:{n:'Feedback Reduction',p:[22,23],what:'Finds feedback and filters it out, with up to 16 filters.',use:'Lock keeps the filters as they are. Off clears them. It can make the battery run out sooner.',f:[{l:'Mode',o:['Off','On','Lock']}]},
 enc:{n:'Encryption',p:23,what:'Protects the sound with AES-256.',use:'The transmitter loses its link. Sync it again.',f:[{l:'Encryption',o:['Off','On']}]},
 name:{n:'Channel Name',p:S5P(6,16),what:'Gives the channel a name.',f:[{l:'Name',v:'',t:1}]},
 dev:{n:'Device',p:S5P(6,16),what:'Settings of the receiver itself.',it:[...(S5?['app']:[]),'lock','preset','batt','btn','disp','tone','reset','about']},
 app:{n:'App Connection',p:[23,6],what:'Connects the Wireless Workbench Mobile app over Bluetooth.',use:'Switch on App Control, then choose Pairing Mode. The display shows a device ID: pick that ID in the app.',info:['App Control','Pairing Mode']},
 lock:{n:'Device Lock',p:S5P([21,22],16),what:'Locks the receiver, so nobody changes it by accident.',f:[{l:'Lock',o:['Unlock','Menu Only','Menu & Power'],d:['Everything works.','The menus are locked.','The menus and the power switch are locked.']}]},
 preset:{n:'Device Preset',p:S5P(6,16),what:'Saves the settings of the receiver, or brings the last saved ones back.'},
 batt:{n:'Battery',p:S5P([6,11],16),what:'Type of AA battery, so the display shows the right time left.',use:'You cannot choose this with a Shure rechargeable battery in the receiver.',f:[{l:'Type',o:['Alkaline','NiMH','Lithium']}]},
 btn:{n:'Buttons Control',p:S5P(6,16),what:'What the arrow buttons do on the home screen.',f:[{l:'Buttons',o:['Audio Out','Headphone'],d:['The arrows change the level of the camera output.','The arrows change the headphone volume.']}]},
 disp:{n:'Display',p:S5P(6,16),what:'After how long the display switches off.'},
 tone:{n:'Tone Generator',p:S5P(6,16),what:'A test tone, with its own volume in dB.',f:[{l:'Tone',o:['Off','On']},{l:'Volume',v:'',t:1}]},
 reset:{n:'Factory Reset',p:S5P(6,16),what:'Brings back all factory settings and restarts the receiver.'},
 about:{n:'About',p:S5P(6,17),what:'Shows the firmware version and the serial number.',info:['Firmware version','Serial number']},
 tx:{n:'TX',p:S5P(6,17),what:'Settings of the transmitter.',it:S5?['rem','unlink','txfw','txp','txres']:['txp','txfw','txres']},
 rem:{n:'Tx Remote Control',p:6,what:'Changes the settings of the linked transmitter from here. It can also flash its lights, so you can find it.'},
 unlink:{n:'Unlink',p:6,what:'Breaks the link with the transmitter.'},
 txfw:{n:S5?'Tx FW Update':'Tx Firmware',p:S5P([24,6],17),what:'Copies new firmware to the transmitter.',use:'With infrared, keep the windows in line during the whole update.',info:S5?['IR','ShowLink Ease']:[]},
 txp:{n:'Tx Presets',p:S5P(6,17),what:'Settings that a sync copies to the transmitter.',...(S5?{}:{use:'The SLXD3 has its own choices for RF Power, Pad/Boost and Phantom.',f:[{l:'Mic Offsets',min:0,max:21,step:3,u:'dB'},{l:'SLXD3 Pad/Boost',o:['Off','-12 dB','+12 dB']},{l:'RF Power',o:['No change','Low = 1 mW','High = 10 mW']},{l:'Auto Lock',o:['Off','On']},{l:'Lock Type',o:['Menu Only','Menu & Power']},{l:'High Pass',o:['Off','On']},{l:'Phantom',o:['+12V','+48V']}]})},
 txres:{n:'Tx Factory Reset',p:S5P(6,17),what:'Restarts the transmitter with all factory settings.'},
 multi:{n:'Multi-Mic Mode',p:S5P([20,21],[17,31,32]),what:'One list of frequencies for several receivers. You pick the microphone you want to hear.',use:S5?'The transmitters lose their link while you use this. Sync them again afterwards.':undefined,it:['mlist','mnew','mshare','mdel']},
 mlist:{n:'Enter Mode/List',p:S5P([20,21],[18,32]),what:'Opens the list. The sound changes to the frequency you mark with the arrows.',info:['Name, gain or delete: press enter','Add frequency: at the end of the list']},
 mnew:{n:'Create List',p:S5P(21,[18,32]),what:'Scans and makes a new list.',steps:['Start the scan','Choose the group','Set the number of transmitters']},
 mshare:{n:'Share List',p:S5P([20,21],[18,32]),what:'Copies the list to another receiver by infrared.',use:'Hold the infrared windows together and press sync on the first receiver.'},
 mdel:{n:'Delete List',p:S5P(21,[18,32]),what:'Clears the list.'},
 help:{n:'Help',p:6,what:'Shows a QR code with a link to more information.',info:['QR code']}
};
for(const k in S5_SET){const s=S5_SET[k];if(!s.it&&!s.f&&!s.info&&!s.steps)s.info=[]}
class Sl5Sim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:S5_SET,hello:'The home screen. Press enter for the menus.',press:(S,a)=>S.key(a),enter:S=>{S.st=0;S.was=S.vals.enc0},
  saved:(S,id)=>{if(id=='enc'&&S.vals.enc0!=S.was){S.lk=0;S.was=S.vals.enc0;S.say='Saved. The transmitter lost its link. Press sync to link it again.'}if(id=='lock'&&S.vals.lock0!='Unlock')S.say='Saved. This practice panel stays open, because the guide does not say how to unlock the receiver.'},
  go:(S,g)=>{if(g=='sync'){S.key('sync');return 1}}});Object.assign(this,{st:0,lk:S5?1:0,lvl:4})}
 push(){const s=this.S;if(s.steps){if(++this.st>=s.steps.length){this.ev['scan:'+this.id]=1;this.path=[];this.st=0;this.say='Done.'+(S5?' The linked transmitter gets the new frequency by itself.':' Now switch the transmitter on and press sync.')}else this.say='The receiver scans first. Then choose with the arrows and press enter.';return}
  if(this.ed)return this.save();super.push();if(this.ed)this.say=`Press the arrows to change ${this.S.f[this.cur].l}. Enter saves, exit cancels.`;else if(s.f?.[this.cur]?.t)this.say='You choose this with the arrows. The practice panel leaves it empty, because the guide does not give the values.'}
 key(k){if(k=='level'){this.lvl=(this.lvl+1)%6;this.say='The Audio bar shows how loud the sound is.';return 1}
  if(k=='sync'){this.path=[];this.ir=1;this.say='Hold the infrared window of the transmitter in front of the IR window.';return 1}
  if(k=='hold'){if(this.ir!=1){this.say='Press sync first.';return 1}this.ir=0;this.lk=1;this.ev.sync=1;this.say=S5?'Linked. Two arrows on the display show the link.':'Done. The transmitter now has the same frequency.';return 1}
  if(k=='enter'){if(this.ir)return 1;if(this.path.length)this.push();else this.enter('root');return 1}
  if(k=='up'||k=='down'){if(this.ir)return 1;if(!this.path.length){this.say=`${k=='up'?'Louder':'Softer'}: ${this.vals.btn0=='Audio Out'?'the camera output':'the headphones'}. You choose which one in Device, Buttons Control.`;this.ev.vol=1;return 1}if(this.S.steps||this.S.info)return 1;this.turn(this.ed&&this.S.f[this.cur].min!=null?(k=='up'?1:-1):k=='up'?-1:1);return 1}
  return 0}
 // home screen: Shure's product photos, 857 x 630 points
 draw(g,W,H){const bg='#0b0c0e',fg='#dff3fb';g.fillStyle=this.on?bg:'#08090a';g.fillRect(0,0,W,H);if(!this.on)return;const q={bg,fg},c=this.card;
  const card=(a,b,d,o)=>c.call(this,a,b,d,{...q,foot:`Words from the guide, p. ${o.p}. It shows no picture.`,...o});
  if(this.ir)return card(g,W,H,{t:'Sync',p:S5P(18,29),lines:['Hold the IR windows together']});
  if(this.path.length){const s=this.S;if(s.steps)return card(g,W,H,{t:s.n,p:[].concat(s.p)[0],lines:s.steps,cur:this.st,sel:1});this.card=card;this.drawMenu(g,W,H);delete this.card;return}
  if(!S5)return card(g,W,H,{t:'Home screen',p:15,lines:['Press Enter for the menus']});
  g.save();g.scale(W/857,H/630);g.fillStyle=fg;const T=(t,x,y,w,h)=>PIX(g,t,x,y,w,{w,h});
  if(this.lk){g.lineWidth=11;g.strokeStyle=fg;g.beginPath();g.moveTo(52,68);g.lineTo(92,28);g.stroke();for(const [a,b,s] of [[102,18,1],[42,78,-1]]){g.beginPath();g.moveTo(a,b);g.lineTo(a-30*s,b);g.lineTo(a,b+30*s);g.fill()}}
  T('SHURE1',290,8,7.2,9.6);T('472.225',207,102,10.4,15);[102,86,72,64,56].forEach((w,i)=>{const y=175+i*63.5,h=42,r=17;g.beginPath();g.moveTo(60+r,y);g.arcTo(60+w,y,60+w,y+h,r);g.arcTo(60+w,y+h,60,y+h,r);g.arcTo(60,y+h,60,y,r);g.arcTo(60,y,60+w,y,r);g.fill()});T('RF',65,500,7,8.6);
  [['Tx','7:25',240],['Rx','6:08',376]].forEach(([a,b,y])=>{T(a,252,y+20,7,8.8);g.lineWidth=9;g.strokeStyle=fg;g.strokeRect(357,y+4,206,97);g.fillRect(567,y+30,9,45);T(b,460-PIX.w(b,6.6)/2,y+22,6.6,8.6)});
  g.lineWidth=8;g.strokeRect(719,199,37,287);const h=[0,50,110,170,230,287][this.lvl];g.fillRect(719,486-h,37,h);for(const y of [245,345])for(const x of [698,768])g.fillRect(x,y,9,9);T('Audio',610,515,6.8,8.4);g.restore()}
 lights(){return{on:this.on,btn:{},led:this.on?{rf:'b',pw:'g'}:{}}}
}
const S5_PANEL=bt=>`<div class="r"><div class="g"><b>&nbsp;</b><div class="r">${bt('enter','enter')+bt('exit','exit')}</div></div><div class="g"><b>&nbsp;</b><div class="r">${bt('up','▲','Up')+bt('down','▼','Down')}</div></div><div class="g"><b>Side</b><div class="r">${bt('sync','sync')}</div></div></div><div class="leds"><span><i data-l="rf"></i>rf</span><span><i data-l="pw"></i>power</span></div>`;
const S5_EXTRA=S=>[['power',S.on?'Switch off':'Switch on',!S.on],['hold','Hold a transmitter in front of the IR window'],['level','Louder sound']];
const S5_TASKS=[
 {n:'Find a free frequency',p:S5P(20,30),s:[['Press enter and choose Frequency.',S=>S.path.includes('freq')],['Choose Group Scan.',S=>S.id=='gscan'],['Press enter until the group is chosen.',S=>!!S.ev['scan:gscan']]]},
 {n:'Link a transmitter',p:S5P(18,31),s:[['Press sync.',S=>S.ir==1],['Hold the transmitter in front of the IR window (button below the display).',S=>!!S.ev.sync]]},
 {n:'Set the output for a camera with 3.5 mm input',p:S5P(15,12),s:[['Choose Audio Out, then Audio Out again.',S=>S.id=='out'],['Set the mode to Dual Mono and press enter.',S=>S.vals.out0=='Dual Mono'&&!!S.ev['save:out']]]},
 {n:'Let the arrows change the headphone volume',p:S5P(6,16),s:[['Choose Device, then Buttons Control.',S=>S.id=='btn'],['Set it to Headphone and press enter.',S=>S.vals.btn0=='Headphone'&&!!S.ev['save:btn']],['Go back to the home screen with exit and press an arrow.',S=>!S.path.length&&!!S.ev.vol]]}];
// ---------- 3D model, millimetres. Size: guide. Shape: Shure's product photos of the SLXD5+ and the drawing in the guide.
const build=k=>{
 const s=.06,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,INK='#e4e7e8',part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const blk=P.paint('#141516',.62),deep=P.dk('#0a0b0c',.5),gloss=P.dk('#060708',.2),root=k.group(null,0,0,0),W=68,H=93,D=24.6;
 // case and battery door, with the seam between them
{const g=new T.ExtrudeGeometry(k.shape(P.rr(W-12,H-12,8.5).map(p=>p.map(u))),{depth:u(D-12),bevelEnabled:true,bevelThickness:u(6),bevelSize:u(6),bevelSegments:10,curveSegments:10});put(root,k.mesh(g,blk),0,0,-(D-12)/2)}
 const F=k.face(root,'left',0,0,u(D/2)),FZ=.02;
 // seam line and latch recess
 for(const q of [-1,1])put(F,P.flat(bx(18.6,.5,.05,HOLE)),q*18.8,.6,FZ);for(const q of [-1,1])for(const w of [1]){const a=k.mesh(new T.TorusGeometry(u(6),u(.25),6,14,Math.PI/2),HOLE);a.rotation.set(Math.PI/2,0,w>0?(q>0?0:Math.PI/2):(q>0?-Math.PI/2:Math.PI));a.position.set(u(q*(W/2-6)),u(.6),u(w*(D/2-6)));root.add(P.flat(a))}for(const q of [-1,1]){const e=k.face(root,q>0?'rear':'front',u(q*(W/2)),0,0);put(e,P.flat(bx(5.6,.5,.05,HOLE)),q*-3.5,.6,.02)}
 put(F,rb(16.6,13.4,.3,3.2,deep,.2),0,-.3,-.1);{const l=new T.Group;l.add(rb(13,7.6,2.4,2.2,blk,.7));{const o=P.outline(11.2,5.8,1.6,0,0,.3);o.material=P.ink('#5a5e61');put(l,o,0,0,2.42)};for(const q of [-1,1]){const b=P.flat(bx(3.2,.5,.05,P.ink('#6c7073')));b.rotation.z=-q*.6;put(l,b,q*1.25,0,2.45)}part('latch',put(F,l,0,-1.4,.1),{press:.03,zoom:3.4})}
 put(F,P.text('SHURE',{h:6.4,color:'#1f2123',w:700}),0,-27.8,FZ+.05);
 // control panel
 const PY=24.4;put(F,rb(50.8,26,.7,8,gloss,.4),0,PY,-.1);const Z=.66,lab=(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:400,...c}),x,y,Z+.05);
 if(S5)lab('SLXD5+',0,34.1,2.5);
 {const S0=new Sl5Sim,g=k.screen(u(20),u(14.7),857,(c,CW,CH,st)=>{Object.assign(S0,st);const v=document.createElement('canvas');v.width=857;v.height=630;S0.draw(v.getContext('2d'),857,630);c.drawImage(v,0,0,CW,CH);P.setLights(S0.lights())}),q=k.group(F,0,u(24.7),u(Z+.08));q.add(g);part('lcd',q,{zoom:3.6})}
 const key=(id,x,y,g)=>{const h=new T.Group;h.add(rb(10,6.6,.1,2,gloss,.03));h.add(g);part(id,put(F,h,x,y,Z),{press:.02,zoom:3.4})},tx=t=>{const g=P.text(t,{h:2.5,color:INK,w:400});g.position.z=u(.16);return g},ar=q=>{const g=new T.Group;for(const s of [-1,1]){const b=P.flat(bx(2.6,.42,.03,P.ink(INK)));b.rotation.z=-s*q*.72;put(g,b,s*.95,0,.15)}return g};
 key('enter',-18.2,29.6,tx('enter'));key('exit',-18.2,19.8,tx('exit'));key('up',18.2,29.4,ar(1));key('down',18.2,19.6,ar(-1));for(const x of [-18.2,18.2])put(F,P.flat(rb(6.6,.7,.12,.3,P.ink('#8d9193'))),x,24.7,Z);
 // top: jacks, switch, lights
 const U=k.face(root,'top',0,u(H/2),0),at=(id,g,x,y,q)=>part(id,put(U,g,x,y,.02),{zoom:3.4,...q}),ut=(g,x,y,z=.08)=>put(U,g,x,y,z);
 ut(rb(47,11.4,.5,1,blk,.3),0,0,-.3);
 {const g=new T.Group,m=k.mat('#b9a98c',{metalness:.85,roughness:.32});g.add(cy(4.2,.8,m,{seg:28}));put(g,rg(3.4,1.85,3.4,m),0,0,.6);for(let i=0;i<4;i++)put(g,rg(3.55,3.2,.25,NI2),0,0,1+i*.7);put(g,cy(1.9,.1,HOLE),0,0,2.2);at('cam',g,-11.9,0)}
 {const g=new T.Group,m=k.mat('#b9a98c',{metalness:.85,roughness:.32});g.add(rg(3.3,1.8,.8,m));g.add(cy(1.85,.12,HOLE));at('hp',g,12.1,0)}
 {const g=new T.Group;g.add(rb(6.2,3,.12,1.4,HOLE));put(g,rb(2.2,2.2,2.6,.7,P.dk('#4b4e51',.5),.3),-1.5,0,.05);at('power',g,0,0,{zoom:3})}
 ut(P.text('I',{h:2.2,color:INK,w:500}),-5.2,0,.26);ut(P.text('O',{h:2.2,color:INK,w:500}),5.3,0,.26);{const c=new T.Group,i=P.ink(INK);put(c,P.flat(rb(2.6,1.9,.03,.3,i)),0,0,0);put(c,P.flat(pl([[1.4,.2],[2.4,.9],[2.4,-.9],[1.4,-.2]].reverse(),.03,i)),0,0,0);c.scale.x=-1;ut(c,-19.4,0,.26)}ut(P.phones(INK,.75),18.4,0,.26);
 {const B=k.group(root,0,u(H/2-6+6*Math.SQRT1_2),u(D/2-6+6*Math.SQRT1_2));B.rotation.x=-Math.PI/4;for(const [id,x,l,t] of [['rfl',-11.9,'rf','rf'],['pwl',0,'pw','power']]){part(id,put(B,P.lamp(.95,L=>L.led?.[l]||'','#2c2f32'),x,1.9,-.15),{zoom:3});const lb=P.text(t,{h:1.9,color:INK,w:400});lb.rotation.x=.32;put(B,lb,x,-1.3,.12)}}
 // antennas on corner posts
 for(const q of [-1,1]){const A=k.face(root,'top',u(q*29.8),u(H/2-14),0),g=new T.Group;put(g,cy(4.3,20.4,blk,{seg:32}),0,0,0);put(g,cy(3.55,3,P.dk('#0d0e0f',.4),{seg:28}),0,0,19);const h=new T.Group;h.add(bx(2.4,5.6,7,P.dk('#101112',.45)));put(g,h,0,0,24);const pin=cy(1.6,6.6,P.dk('#1c1d1f',.4),{seg:20});pin.rotation.y=Math.PI/2;put(g,pin,-3.3,0,25.4);put(g,cy(3.1,3.6,P.dk('#101112',.45),{seg:28}),0,0,28.2);put(g,cy(2.9,14,P.dk('#26282a',.75),{top:2.1,seg:28}),0,0,31.6);put(g,cy(1.35,82,P.dk('#141517',.6),{seg:18}),0,0,45);put(g,cy(2.2,9,P.paint('#e9ebec',.6),{seg:24}),0,0,125.6);const t=k.mesh(new T.SphereGeometry(u(2.2),20,12),P.paint('#e9ebec',.6));put(g,t,0,0,134.6);part('ant',put(A,g,0,0,0),{zoom:9})}
 // right side: IR window, sync, clip hole
 const SR=k.face(root,'rear',u(W/2),0,0),SL_=k.face(root,'front',u(-W/2),0,0);part('ir',put(SR,rb(2.6,8.8,.3,1.2,P.dk('#1c0d10',.25),.1),0,24,0),{zoom:3.4});part('sync',put(SR,rb(2.6,8.8,.9,1.2,P.dk('#1b1c1e',.6),.3),0,11.4,0),{press:.03,zoom:3.4});for(const [t,y] of [['IR',24],['sync',11.4]]){const x=P.text(t,{h:2.2,color:INK,w:500});x.rotation.z=Math.PI/2;put(SR,x,3.4,y,.06)}for(const f of [SR,SL_])put(f,cy(1.5,.1,HOLE),0,-1,.02);
 // back: wire clip, tripod thread, screws; bottom: USB-C
 const R=k.face(root,'right',0,0,u(-D/2));{const pt=[],z=2.4,V=(x,y,zz)=>pt.push(new T.Vector3(u(x),u(y),u(zz)));V(33.6,-1,-12.3);V(36.4,-1,-11.5);V(36.2,3,-7);V(35.4,8,-2);V(34.8,18,z);V(33.6,25.5,z);V(29,28.2,z);V(21.5,27.6,z);V(17.6,24,z);V(17.2,10,z);V(17.2,-30,z);V(16.8,-38,z);V(13,-40.8,z);V(0,-41,z);const m=pt.slice(0,-1).reverse().map(v=>new T.Vector3(-v.x,v.y,v.z)),c=new T.CatmullRomCurve3([...pt,...m],false,'catmullrom',.35),w=k.mesh(new T.TubeGeometry(c,220,u(.95),12),k.mat('#c9ccce',{metalness:.85,roughness:.3})),g=new T.Group;g.add(w);part('clip',put(R,g,0,0,0),{zoom:6})}
 {const g=new T.Group;g.add(rg(10,3.6,1.1,P.dk('#1c1d1f',.8)));put(g,rg(3.7,2.9,.9,NI),0,0,.2);put(g,cy(3,.1,HOLE),0,0,.3);part('tripod',put(R,g,0,-22.4,0),{zoom:4})}
 for(const q of [-1,1]){const c=P.screw(2.7,.4,'#1b1c1e');put(R,c,q*24,37,.02)}
 {const g=new T.Group;g.add(rb(16,5.6,.25,1.4,deep,.1));put(g,rb(8.9,3.1,.2,1.5,NI2,.05),0,0,.22);put(g,rb(8.2,2.4,.1,1.2,HOLE),0,0,.4);put(g,bx(5.6,.6,.3,P.dk('#2b2d30')),0,0,.55);const B=k.face(root,'bottom',0,u(-H/2),0);part('usb',put(B,g,0,-1.6,0),{zoom:4})}
 P.backlight(root);P.setLights(new Sl5Sim().lights())};
// ---------- guide
function S5_GUIDE(){
const url=S5?'https://pubs.shure.com/view/guide/SLXD5PLUS/en-US.pdf':'https://pubs.shure.com/view/guide/SLXD/en-US.pdf',pg=S5P(4,[9,10]);
const controls=[
{id:'lcd',n:'Display',g:'menu',what:'Shows the name, frequency, radio signal, sound and the time left on both batteries. Tx is the transmitter, Rx the receiver.',...(S5?{pos:[['Two arrows','The transmitter is linked'],['Key','Encryption is on']]}:{what:'Shows the menus and the settings of the receiver and the transmitter.'}),p:S5P([4,18,23],10),try:[['Louder sound','level']],k:'screen OLED battery'},
{id:'enter',n:'Enter button',label:'enter',g:'menu',what:'Opens the menus and confirms your choice.',p:S5P([4,5],[10,15]),try:[['Press','enter']]},
{id:'exit',n:'Exit button',label:'exit',g:'menu',what:'Goes back or cancels.',p:pg,try:[['Press','exit']]},
{id:'up',n:'Up button',g:'menu',what:'Goes up in a menu. On the home screen it makes the camera output or the headphones louder.',p:S5P([4,6],[10,16]),try:[['Press','up']],go:'btn',k:'volume'},
{id:'down',n:'Down button',g:'menu',what:'Goes down in a menu. On the home screen it makes the camera output or the headphones softer.',p:S5P([4,6],[10,16]),try:[['Press','down']],go:'btn',k:'volume'},
{id:'cam',n:'Camera output',g:'top',what:'The sound for a camera or recorder.',use:'Choose Dual Mono for a 3.5 mm input, or Balanced (Mono) for an XLR input.',spec:[['Connector','3.5 mm (1/8 inch), thread for a locking plug'],['Most it can give','15 dBV (balanced, line)']],p:S5P([4,15,28],[9,12,46]),go:'out',k:'audio out XLR cable'},
{id:'power',n:'Power switch',label:'I O',g:'top',what:'Switches the receiver on or off.',pos:[['I','On'],['O','Off']],p:S5P([4,15,16],[9,13]),try:[['Flip it','power']],go:'lock'},
{id:'hp',n:'Headphone output',g:'top',what:'Connect headphones here to listen along.',spec:[['Connector','3.5 mm (1/8 inch)'],['Power','13 mW into 64 Ω']],p:S5P([4,28],[10,46]),go:'hp'},
{id:'rfl',n:'Signal light',label:'rf',g:'top',what:'Blue when the receiver gets a signal from its transmitter.',p:pg},
{id:'pwl',n:'Power light',label:'power',g:'top',what:'Shows the state of the battery.',pos:[['Green','Ready to use'],['Red','Battery almost empty'],['Yellow, flashing','Charging'],['Yellow','A fault, or power from outside']],p:pg},
{id:'ant',n:'Antennas',g:'top',what:'The two antennas of the receiver.',spec:[['Type','Quarter wave']],p:S5P([4,28],[9,45])},
{id:'ir',n:'Infrared window',label:'IR',g:'side',what:'Sends the settings to the transmitter during a sync. It also copies a list of frequencies to another receiver.',p:S5P([5,18,21],[10,32]),try:[['Press sync','sync'],['Hold the transmitter in front','hold']]},
{id:'sync',n:'Sync button',label:'sync',g:'side',what:'Links a transmitter to the receiver by infrared.',use:'Hold the infrared windows of both together, then press sync.',p:S5P([5,18],[10,31]),try:[['Press','sync'],['Hold the transmitter in front','hold']],go:'sync',k:'pair link'},
{id:'latch',n:'Battery door latch',g:'side',what:'Push it up to open the battery compartment.',spec:[['Batteries','Shure SB903, or two AA of 1.5 V'],...(S5?[['Time on one battery','Up to 5.5 hours']]:[])],p:S5P([5,3,28],[10,45]),go:'batt'},
{id:'usb',n:'USB-C port',g:'side',what:'Power, charging and firmware updates.',spec:[['Power','5 V DC']],p:S5P([5,28],[10,45])},
{id:'clip',n:'Belt clip',g:'side',what:'Hooks the receiver on a belt. The ends go into the holes in the sides.',use:'To take it off, push it towards the front.',p:S5P(5,10)},
{id:'tripod',n:'Tripod thread',g:'side',what:'For a tripod or the supplied camera shoe adapter.',spec:[['Thread','1/4 inch'],['Receiver','107 x 68 x 25.3 mm, 182 g']],warn:'Use the supplied adapter, which does not conduct. It prevents hum from a ground loop.',p:S5P([5,27],[9,10,45]),k:'camera shoe mount'}];
const it=id=>{const q=S5_SET[id];return{n:q.n,p:q.p,go:id,what:q.what+(q.use?' '+q.use:''),opts:q.f?.filter(f=>f.o||f.min!=null).map(f=>(q.f.length>1?f.l+': ':'')+(f.o?f.o.join(', '):`${f.min} to ${f.max} ${f.u}, in steps of ${f.step}`)).join('. ')||(q.info?.length?q.info.join(', '):undefined)}},leaf=id=>S5_SET[id].it?S5_SET[id].it.flatMap(leaf):[id],tab=(n,ids,p)=>({n,p,items:ids.flatMap(leaf).map(it)});
const p0=S5P(5,15),p1=S5P(6,16),op='Press enter to open the menus.';
Guide({title:`${S5?'SLX-D+':'SLX-D'} ${S5M}`,maker:'Shure',intro:`Pocket receiver for one wireless microphone, for on a camera or in a sound bag${S5?'':'. The earlier model of the SLXD5+'}. Turn the model, tap a control and try it out.`,example:'sync, headphone, scan',
 manual:{name:S5?'SLXD5+ guide (PDF)':'SLX-D guide (PDF)',url,date:S5?'version 1.3, 2026-I':'version 7.0, 2026-A'},
 sources:S5?[{n:'Shure product page of the SLXD5+: photos, used for shape, colours and the home screen',url:'https://www.shure.com/en-US/products/wireless-systems/slxd-plus/slxd5plus'}]:[],
 dist:20,center:[0,2,0],floor:-2.95,
 views:{front:{n:'Front',az:26,el:12,d:22,t:[0,2.6,0]},face:{n:'Straight on',az:0,el:0,d:12,t:[0,.6,.7]},panel:{n:'Display and buttons',az:0,el:6,d:6,t:[0,1.5,.7]},top:{n:'Top',az:0,el:62,d:8,t:[0,2.8,0]},side:{n:'Right side',az:90,el:4,d:10,t:[2,.8,0]},back:{n:'Back',az:205,el:10,d:13,t:[0,.4,0]},under:{n:'Underside',az:180,el:-60,d:10,t:[0,-1.5,0]}},
 groups:[{id:'menu',n:'Display and buttons'},{id:'top',n:'Top'},{id:'side',n:'Sides, back and underside'}],
 start:{n:'Tap any control',what:'Drag to turn the receiver. Tap a button or connector to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Link a transmitter',say:'pair microphone, sync, koppelen, zender koppelen',steps:['Switch the transmitter on.','Hold the infrared windows together.','Press sync on the side of the receiver.'],c:['sync','ir'],go:'sync',p:S5P([18],[31])},
 {n:'Find a free frequency',say:'scan, interference, storing, frequentie zoeken, dropouts',steps:[...(S5?['Link the transmitter first.']:['Switch your transmitters off.']),op,'Choose Frequency, then Group Scan.','Choose a group with the arrows and press enter.',...(S5?[]:['Switch the transmitter on and press sync.'])],c:['enter','up','down'],go:'gscan',p:S5P([20],[30])},
 {n:'Connect a camera',say:'camera audio, XLR, mini jack, recorder, camera aansluiten',steps:['Connect the camera output to the camera or recorder.',op,'Choose Audio Out, then Audio Out.','Choose Dual Mono for a 3.5 mm input, or Balanced (Mono) for an XLR input.','Choose Mic or Line under Mic/Line.'],c:['cam','enter'],go:'out',p:S5P([15,5],[12,16])},
 {n:'Change the headphone volume',say:'louder, listen, koptelefoon, harder, zachter',steps:[op,'Choose Audio Out, then Headphone.','Change the volume with the arrows.'],c:['hp','enter','up','down'],go:'hp',p:[S5P(5,16)]},
 {n:'Choose what the arrows do on the home screen',say:'volume buttons, buttons control, volumeknoppen',steps:[op,'Choose Device, then Buttons Control.','Choose Audio Out or Headphone.'],c:['up','down'],go:'btn',p:[p1]},
 {n:'Listen to several microphones with one receiver',say:'multi-mic, monitor, frequency list, meerdere microfoons',steps:[op,'Choose Multi-Mic Mode, then Create List.','Choose the group and the number of transmitters.','Open Enter Mode/List and pick a microphone with the arrows.'],c:['enter','up','down'],go:'mnew',p:S5P([20,21],[32,33])},
 {n:'Lock the receiver',say:'vergrendelen, slot, lock',steps:[op,'Choose Device, then Device Lock.','Choose Menu Only or Menu & Power and press enter.'],c:['enter'],go:'lock',p:S5P([21,22],[16])},
 {n:'Change or charge the battery',say:'battery, batterij, accu, opladen, AA',steps:['Push the latch up and open the door.','Put in a Shure SB903 or two AA batteries.','With AA, choose the type under Device, Battery.','A USB-C cable charges the SB903 in the receiver.'],c:['latch','usb','pwl'],go:'batt',p:S5P([5,11],[10,11])},
 ...(S5?[{n:'Encrypt the sound',say:'encryption, secure, afluisteren, versleutelen, beveiligen',steps:[op,'Choose Audio Out, then Encryption.','Choose On.','Sync the transmitter again.'],c:['enter','sync'],go:'enc',p:[23]},
 {n:'Connect the app',say:'bluetooth, phone, telefoon, Wireless Workbench Mobile',steps:[op,'Choose Device, then App Connection.','Switch App Control on and choose Pairing Mode.','In the app, open Bluetooth and choose the device ID on the display.','Tap Connect, then Pair.'],c:['enter'],go:'app',p:[23]}]:[]),
 {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:[op,'Choose Device, then Factory Reset.'],c:['enter'],go:'reset',p:[p1]}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Press enter for the menus, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[tab('Frequency',['freq'],p0),tab('Audio and name',['aout','name'],p0),tab('Device',['dev'],p1),tab('TX',['tx'],p1),tab('Multi-Mic Mode',['multi',...(S5?['help']:[])],S5P(20,31))]},
 modelNote:S5?'The 3D model follows the size in the guide, its drawing, and Shure’s product photos.':'The 3D model follows the size and the drawings in the guide.',
 unsure:[...(S5?[]:['Shure has no product page with photos of this model any more. The drawing has no colours, so the colours are those of its successor, the SLXD5+.']),'The guide gives one height of 107 mm. The photos show that this is without the antennas. Their length is read from a photo.','The underside is only in a drawing, so the exact place of the USB-C port is approximate.','The exact shape of the seam around the latch is simplified.'],
 gaps:[S5?'The practice panel copies the home screen in Shure’s photos, with the values in those pictures. The guide gives all menus as text, so the panel shows those words on a plain card, not a copy of the real screen.':'The guide has no pictures of the screens. The panel shows the words of the guide on a plain card, not a copy of the real screen.','The guide does not say how you unlock the receiver after a lock, so the practice panel stays open.','The guide does not give the range of the output and headphone volume, or the times under Display. The practice panel shows no numbers there.','The inside of the battery compartment is not in the 3D model.','Shure’s logo is left off on purpose.']})}
