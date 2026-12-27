// Shure AXT600 Axient Spectrum Manager: menus, the two displays and the practice panel. Guide version 4 (2019-L), 22 pages, PDF page = printed page. pic: page of the picture that the drawing copies.
const X6_SET={
 wizard:{n:'Wizard',p:[7,10],pic:11,what:'Finds good frequencies for all your devices, step by step.',it:['wnew','','wfreq','wdev']},
 wnew:{n:'All New',p:[10,11],what:'For the first setup. Finds the devices, scans, calculates the frequencies and sends them to the devices.',nx:'found'},
 wfreq:{n:'Update Freqs',p:10,what:'New frequencies for the devices you already have. It scans, calculates and sends them.',nx:'wscan'},
 wdev:{n:'Update Devices',p:11,what:'For devices that you add later. They get frequencies from the list you already have.',nx:'found'},
 found:{n:'Found channels',p:11,pic:11,what:'The band and model of the devices on the network.',fk:['Next','Refresh','','']},
 pick:{n:'Select devices',p:11,pic:11,what:'Choose which devices the AXT600 controls.',use:'Turn the control wheel to a device and push it to set or clear the check mark. Flash shows you which device it is.',fk:['Next','Clear','Add All','Flash']},
 mute:{n:'Mute the transmitters',p:11,pic:11,what:'Switch off or mute all transmitters, so the scan does not see them.',fk:['Next','','','']},
 wscan:{n:'Scanning',p:11,pic:11,what:'The scan runs. Wait until it is ready.',fk:['','','','Exit']},
 wdone:{n:'Scan ready',p:11,what:'The left display shows the radio signals.',info:['The scan is complete.','The plot is on the data display.'],fk:['Next','','','']},
 calc:{n:'Calculation',p:11,pic:12,what:'Shows how many frequencies fit together. Deploy sends them to the devices.',fk:['Deploy','Pause','Edit','Exit']},
 write:{n:'Writing to Hardware',p:11,pic:12,what:'The devices get their frequencies.',fk:[]},
 manual:{n:'Manual',p:7,what:'Devices, scans and listening.',it:['dev','scan','listen']},
 dev:{n:'Devices',p:7,what:'The guide names this item, but does not explain it.',info:[]},
 scan:{n:'Scans',p:[14,15],pic:15,what:'Makes a plot of all radio signals. It takes about 64 seconds.',use:'Frequencies above the threshold stay out of the compatible frequency list. You can store 2 plots.',f:[{l:'Sweep',o:['Single','Continuous']},{l:'Peak Hold',o:['Off','ON']},{l:'Exclusion Threshold',t:1}],fk:['Start','','Recall','Store']},
 scanning:{n:'Scanning',p:15,pic:15,what:'The scan runs. The display shows how far it is.',fk:['','','','Exit']},
 listen:{n:'Listen',p:14,pic:14,what:'Lets you hear one frequency with headphones (FM only). The left display shows how strong it is.',use:'Choose the frequency and the antenna with the control wheel.',f:[{l:'Frequency',t:1},{l:'Ant',o:['A','B']}],fk:[]},
 util:{n:'Util',p:7,what:'Settings of the AXT600 itself.',it:['disp','net','lock','umore']},
 disp:{n:'Display',p:7,what:'The guide names this item, but does not explain it.',info:[]},
 net:{n:'Network',p:[7,9,10],what:'Network settings.',it:['nmode','nfind','nacc']},
 nmode:{n:'Mode',p:9,what:'Automatic gets an IP address from the network. With Manual you fill in the IP address and the subnet mask.',use:'Give all devices the same subnet mask.',f:[{l:'Mode',o:['Automatic','Manual']}]},
 nfind:{n:'Find All',p:10,what:'Lists all devices on the network.',info:['A list of all devices on the network']},
 nacc:{n:'Access',p:10,what:'Clears the network PIN that was set from Shure software.',use:'You can only set a PIN from the software. Choose Disabled here to clear it.',f:[{l:'Access',o:['Disabled']}]},
 lock:{n:'Lock',p:7,what:'The guide names this item, but does not explain it.',info:[]},
 umore:{n:'More',p:7,what:'Fan, serial number, reset and user group.',it:['fan','sn','reset','ug']},
 fan:{n:'Fan',p:[7,15,16],what:'Speed of the cooling fan.',use:'It can go from low to high by itself when the AXT600 gets too warm.',f:[{l:'Fan',o:['Automatic','Low Speed','High Speed'],d:['The fan only runs when it gets too warm.','Always on, quiet.','Always on, most cooling.']}]},
 sn:{n:'S/N',p:7,what:'The guide names this item, but does not explain it. S/N usually means serial number.',info:[]},
 reset:{n:'Reset All',p:[7,9,10],what:'Puts all settings back to the factory values. It also clears the network PIN.',info:['Press enter to reset the AXT600']},
 ug:{n:'User Group',p:7,what:'The guide names this item, but does not explain it.',info:[]},
 cfl:{n:'CFL',p:[3,7,8],what:'The compatible frequency list: frequencies that work well together.',it:['cnew','cedit','cmore','cdep']},
 cnew:{n:'New',p:[7,12],what:'Makes a new list. Here you also find the exclusions.',it:['excl']},
 excl:{n:'Exclusions',p:12,pic:12,what:'Frequencies that the list must avoid: one frequency, a range or a TV channel.',use:'For one frequency, make Start and Stop the same.',fk:['Format','Add','Clear','Clear All']},
 cedit:{n:'Edit',p:[7,14],what:'Changes the list. You can also listen to a frequency from here.',info:['The list with frequencies']},
 cmore:{n:'More',p:8,what:'Has Analyze and Clear, among others.',it:['cana','cclr']},
 cana:{n:'Analyze',p:8,what:'The guide names this item, but does not explain it.',info:[]},
 cclr:{n:'Clear',p:8,what:'The guide names this item, but does not explain it.',info:[]},
 cdep:{n:'Deploy',p:[3,8],what:'Sends the frequencies to the devices.',info:['Press enter']}
};
// height of the bars in the picture on p. 15, in points of that picture (21.6 points = 20 dB)
const X6_BAR=[27,31,31,30,12,6,49,49,40,21,42,43,34,19,27,27,22,16,64,65,36,46,46,23,16,4,6,2,2,1,8,8,18,40,40,16,9,6,6,4,5,9,29,29,6,12,44,44,25,19,18,5,39,41,42,42,41,41,40,38,40,41,40,40,5,5,9,9,39,51,51,28,23,15,29,29,29,65,55,55,25,67,33,33,27,42,32,32],X6_PK=X6_BAR.map((v,i)=>v>(X6_BAR[i-1]||0)&&v>=(X6_BAR[i+1]||0)&&v>35?i:-1).filter(i=>i>=0);
class Ax6Sim extends MenuSim{
 constructor(){super({n:1,multi:1,SET:X6_SET,hello:'The home screen: the event log on the right, the backup frequencies on the left.',saved:(S,id)=>{if(id=='nacc')S.say='Saved. The network PIN is cleared.'}});Object.assign(this,{dm:'mon',ck:26,pk:0,zm:0,tool:'',dv:[1,0,1],ex:0,flow:'',mon:0,plot:0,say:this.c.hello})}
 keys(){const s=this.S;if(!s)return['Wizard','Manual','Util','CFL'];if(s.it){const k=s.it.map(i=>i?X6_SET[i].n:'');while(k.length<4)k.push('');return k}return s.fk||['','','','']}
 dkeys(){return this.dm=='mon'?['More','','','']:this.dm=='plot'?['Cursor','Zoom','Peak',this.id=='wdone'?'Exit':'Listen']:['','','','']}
 enter(id){const q=X6_SET[id];if(['wnew','wfreq','wdev'].includes(id)){this.flow=id;this.dv=[1,0,1];this.path=['wizard'];this.ev['at:'+id]=1;return this.enter(q.nx)}super.enter(id);this.ch=0;if(id=='listen')this.dm='sig';else if(this.dm=='sig')this.dm=this.plot?'plot':'mon';if(id=='scan'&&this.plot)this.dm='plot';if(id=='wdone'){this.dm='plot';this.plot=1}}
 home(){this.path=[];this.old=null;this.ed=0;this.dm='mon';this.tool='';this.zm=0;this.say=this.c.hello}
 open(go){this.home();super.open(go);this.ch=0}
 swap(id){this.path.pop();this.old=null;this.ed=0;this.enter(id)}
 fin(){if(this.id=='wscan')this.swap('wdone');else if(this.id=='scanning'){this.path.pop();this.plot=1;this.dm='plot';this.cur=0;this.ev.plot=1;this.say='The scan is ready. The plot is on the left display. Use Cursor, Zoom, Peak or Listen, or Store on the right.'}else if(this.id=='write'){this.home();this.ev.deployed=1;this.say='The devices have their frequencies.'}}
 cs(){const i=this.ck,f=470+(i+.5)*482/88,v=Math.round(-20-(95-X6_BAR[i])/1.0775);return[f,v]}
 left(i){const k=this.dkeys()[i];if(!k){this.say='This button has no function on this screen.';return}
  if(k=='More'){this.say='Shows more bands. The picture in the guide only has these four.';return}if(k=='Exit')return this.home();
  if(k=='Listen'){this.path=['manual'];this.enter('listen');return}
  if(k=='Zoom'){this.zm=1-this.zm;this.ev.zoom=1;if(this.zm&&this.tool!='peak')this.tool='cursor';this.say=this.zm?'Zoom enlarges a part of the plot. Press it again to go back.':'The whole plot is back.';return}
  this.tool=k.toLowerCase();if(k=='Peak'){this.pk=X6_PK.reduce((a,q,j)=>Math.abs(q-this.ck)<Math.abs(X6_PK[a]-this.ck)?j:a,0);this.ck=X6_PK[this.pk]}this.ev[this.tool]=1;this.say=k=='Peak'?'The cursor now only jumps to the highest peaks. Turn the control wheel.':'Turn the control wheel to move the cursor.'}
 right(i){const k=this.keys()[i],s=this.S;if(!k){this.say='This button has no function on this screen.';return}
  if(!s)return this.enter(['wizard','manual','util','cfl'][i]);if(s.it)return this.enter(s.it[i]);const id=this.id;
  if(k=='Exit')return id=='scanning'?this.back():this.home();
  if(k=='Next'){if(id=='pick'&&!this.dv.some(v=>v)){this.say='Choose at least one device first.';return}const n={found:'pick',pick:this.flow=='wdev'?'write':'mute',mute:'wscan',wdone:'calc'}[id];return this.swap(n)}
  if(k=='Deploy'){this.dm='mon';return this.swap('write')}if(k=='Start'){this.old=null;this.ed=0;this.tool='';this.zm=0;return this.enter('scanning')}
  if(k=='Add All')this.dv=[1,1,1];if(id=='pick'&&k=='Clear')this.dv=[0,0,0];
  if(id=='excl'){if(k=='Add'){if(this.ex<3)this.ex++;this.ev.ex=this.ex;this.say=['','TV channel 32 is on the list. Choose TV with the control wheel and set the channel.','A range is on the list: set Start and Stop with the control wheel.','One frequency is on the list: Start and Stop are the same.'][this.ex]+' These are the examples from the guide.'}else if(k=='Clear All'||k=='Clear'){this.ex=k=='Clear'?Math.max(0,this.ex-1):0;this.say=k=='Clear'?'Clear takes one line away.':'The list is empty.'}else this.say='The guide does not explain Format.';return}
  if(k=='Store')this.ev.store=1;
  this.say={Refresh:'Looks for devices again.','Add All':'All devices have a check mark.',Clear:'The check marks are gone.',Flash:'The chosen device flashes, so you can find it.',Pause:'The calculation waits.',Edit:'Here you can change the list. The guide shows no picture of it.',Recall:'Opens a stored scan. It replaces the scan you see now.',Store:this.plot?'The scan is stored. There is room for 2.':'Make a scan first.'}[k]||k}
 push(){if(this.id=='pick'){this.dv[this.cur]=1-this.dv[this.cur];this.ev.dv=1;this.say=`[Device${this.cur+1}] ${this.dv[this.cur]?'is chosen':'is not chosen'}.`;return}const f=this.S?.f?.[this.cur];super.push();if(f?.t)this.say='You choose this with the control wheel. The practice panel keeps the value from the guide.'}
 save(){if(this.id=='reset'){this.home();this.ev.reset=1;this.say='The AXT600 goes back to the factory settings.';return}if(this.id=='cdep'){this.path=[];return this.enter('write')}if(this.id=='excl'){this.ev.exsave=this.ex;this.say='Saved.';return}super.save()}
 press(a){if(a=='power'){this.on=1-this.on;const o=this.on;this.home();this.plot=0;this.say=o?this.c.hello:'The AXT600 is off.';return}if(!this.on){this.say='The AXT600 is off. Switch it on first.';return}
  if(a=='fin')return this.fin();if(a=='mon'){this.mon=1-this.mon;this.ev.mon=this.mon;this.say=this.mon?'The monitor output is on. Turn the knob for the volume.':'The monitor output is off.';return}
  if(a[0]=='d'&&a.length==2)return this.left(+a[1]-1);if(a[0]=='m'&&a.length==2)return this.right(+a[1]-1);
  const d=a.startsWith('wheel:')?+a.slice(6):0;
  if(d&&this.dm=='plot'&&this.tool&&!this.ed){if(this.tool=='peak'){this.pk=Math.max(0,Math.min(X6_PK.length-1,this.pk+d));this.ck=X6_PK[this.pk]}else this.ck=Math.max(0,Math.min(87,this.ck+d));this.ev.move=1;const [f,v]=this.cs();this.say=`About ${Math.round(f)} MHz and ${v} dBm, read from the picture in the guide.`;return}
  if(a=='exit'&&this.path.length){if(this.old)return this.back();if(['found','pick','mute','wscan','wdone','calc','write'].includes(this.id))return this.home();this.back();if(this.dm=='sig')this.dm=this.plot?'plot':'mon';if(!this.path.length)this.home();return}
  if(!this.path.length){this.say=d?'The control wheel scrolls through the event log.':'Use the four buttons next to the right display.';return}
  if(d&&this.id=='pick'){this.cur=Math.max(0,Math.min(2,this.cur+d));this.say=`[Device${this.cur+1}]. Push the wheel to change the check mark.`;return}
  if(d&&this.S.it){this.say='Use the four buttons next to the right display to choose.';return}if(this.S.it){this.say='Use the four buttons next to the right display to choose.';return}
  super.press(a);this.ch=0}
 // one display. which: 0 = data display (left), 1 = menu display (right)
 one(g,W,H,which){g.save();g.scale(W/374,H/130);const BG='#f3f5f4',FG='#0c0d0d',R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},Z=(z,w)=>g.font=`${w||600} ${z}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`,T=(t,x,y,z,o={})=>{Z(z,o.w);g.textAlign=o.a||'left';g.textBaseline='middle';g.fillStyle=o.c||FG;o.m?g.fillText(t,x,y,o.m):g.fillText(t,x,y)};
  if(!this.on){R('#0b0c0c',0,0,374,130);g.restore();return}R(BG,0,0,374,130);
  const K=(k,z=21)=>k.forEach((t,i)=>{if(!t)return;const y=19+i*30;T(t,364,y,z,{a:'right',m:130});Z(z);const w=Math.min(130,g.measureText(t).width);R(FG,364-w,y+z*.5,w,1.5)}),tri=(x,y,d)=>{g.fillStyle=FG;g.beginPath();g.moveTo(x-6,y+d*5);g.lineTo(x+6,y+d*5);g.lineTo(x,y-d*5);g.fill()},prog=()=>{T('Scanning',50,34,24);for(let i=0;i<12;i++){R(FG,16+i*18,64,15,15);if(i>7)R(BG,17.5+i*18,65.5,12,12)}T('Antenna A',98,102,15,{a:'center'})};
  if(!which){K(this.dkeys());
   if(this.dm=='mon'){T('Axient Frequency Monitoring',16,20,17);['Band','In Use','Ready'].forEach((t,i)=>T(t,16,46+i*26,21));g.strokeStyle=FG;g.lineWidth=1.8;g.strokeRect(100,60,184,50);g.beginPath();g.moveTo(100,85);g.lineTo(284,85);for(let i=1;i<4;i++){g.moveTo(100+i*46,60);g.lineTo(100+i*46,110)}g.stroke();[['G1',6,12],['H4',10,4],['J5',4,6],['L3',6,10]].forEach((c,i)=>c.forEach((t,j)=>T(''+t,123+i*46,46+j*26+(j?1:0),18,{a:'center'})))}
   else if(this.dm=='sig'){T('Signal Strength',150,16,18,{a:'center'});g.strokeStyle=FG;g.lineWidth=1.6;g.strokeRect(106,30,54,90);for(let i=0;i<10;i++)R(FG,107,84+i*3.6,52,2);['20','40','60','80','100','120'].forEach((t,i)=>T('-'+t+' dBm',166,34+i*16.5,13))}
   else{const X=x=>44+x*234/88,Y0=100,sc=.6;T('dBm',14,24,12);['20','40','60','80','100'].forEach((t,i)=>{const y=Y0-(157-62-i*21.6)*sc;T('-'+t,34,y,12,{a:'right'});R(FG,37,y-.6,8,1.2)});R(FG,41,30,1.6,72);R(FG,41,Y0,240,1.8);
    const z=this.zm,c=this.ck,bar=(i,h)=>{const x=z?44+(i-c+11)*234/23:X(i),w=(z?234/23:234/88)+.3;if(x<43||x+w>280)return;R(FG,x,Y0-h*sc,w,h*sc)};X6_BAR.forEach((h,i)=>bar(i,h));
    if(!z){T('470.000 MHz',42,114,12);T('952.000 MHz',282,114,12,{a:'right'})}
    if(this.tool){const x=z?44+11.5*234/23:X(c+.5);for(let y=22;y<Y0;y+=5)R(FG,x-.6,y,1.3,3);if(this.tool=='peak'){const y=Y0-X6_BAR[c]*sc;g.strokeStyle=FG;g.lineWidth=1.4;g.beginPath();g.moveTo(x-4,y-4);g.lineTo(x+4,y+4);g.moveTo(x+4,y-4);g.lineTo(x-4,y+4);g.stroke()}const [f,v]=this.cs();T(`${Math.round(f)} MHz  ${v} dBm`,x<160?x+4:x-4,14,13,{a:x<160?'left':'right'})}}
   g.restore();return}
  const id=this.id,s=this.S;K(this.keys());
  if(!id){T('Event Log',16,20,18);[1,2,3,4].forEach(i=>T('* Event '+i,16,20+i*22,18));g.strokeStyle=FG;g.lineWidth=1.4;for(const [x,y] of [[220,10],[212,29],[229,29]])g.strokeRect(x,y,10,10);g.beginPath();g.moveTo(225,20);g.lineTo(225,24.5);g.moveTo(217,29);g.lineTo(217,24.5);g.lineTo(234,24.5);g.lineTo(234,29);g.stroke();tri(240,62,1);tri(240,116,-1)}
  else if(id=='wizard'){['Choose','Setup','Task'].forEach((t,i)=>T(t,66,28+i*38,26,{a:'center'}))}
  else if(id=='found'){T('Found: 1 Channels',12,20,21);T('AXT',12,48,21);T('J5',98,48,21)}
  else if(id=='pick'){T('Select devices to control',14,20,19,{m:235});this.dv.forEach((v,i)=>{const y=48+i*27;g.strokeStyle=FG;g.lineWidth=1.5;g.strokeRect(20,y-9,17,17);if(v){g.lineWidth=2.4;g.beginPath();g.moveTo(23,y-1);g.lineTo(28,y+5);g.lineTo(39,y-11);g.stroke()}T(`[Device${i+1}]–`,46,y,20);T('AXT400',134,y+2,13);if(i==this.cur){g.lineWidth=1.3;g.strokeRect(14,y-12.5,196,25)}})}
  else if(id=='mute')['Power off or RF Mute all','transmitters that will','receive frequencies','from this coordination'].forEach((t,i)=>T(t,14,20+i*28,21,{m:255}));
  else if(id=='wscan'||id=='scanning')prog();
  else if(id=='calc'){T('27 compatible frequencies',14,18,15);T('Found',14,48,13);T('27',50,46,18);R(FG,50,56,16,1.2);T('frequencies',14,66,13);R(FG,14,73,56,1.1);for(let i=0;i<4;i++){R(FG,16+i*18,88,15,15);if(i!=2)R(BG,17.3+i*18,89.3,12.4,12.4)}}
  else if(id=='write')T('Writing to Hardware',187,60,26,{a:'center'});
  else if(id=='excl'){T(this.ex?'Exclusions  (TV=6 MHz)':'Exclusions',12,20,21);const L=[['TV 32','(578.000-584.000 MHz)'],['599.000-604.000','MHz'],['650.000','MHz']];L.slice(0,this.ex).forEach((q,i)=>{T(q[0],18,48+i*29,23);Z(23);T(q[1],18+g.measureText(q[0]).width+7,49+i*29,13)});if(this.ex){tri(248,48,1);tri(248,106,-1)}}
  else if(id=='scan'||id=='listen'){const v=i=>this.val(i),B=(i,x,y,w,h)=>{if(i!=this.cur)return;g.strokeStyle=FG;g.lineWidth=this.ed?3:1.3;g.strokeRect(x,y,w,h)};if(id=='scan'){T('Sweep: '+v(0),14,24,22);B(0,9,10,190,27);T('Peak Hold: '+v(1),14,53,22);B(1,9,39,190,27);T('Exclusion',14,84,14);T('Threshold',14,104,14);T('>  -85 dB',86,94,23);B(2,9,72,190,43)}
   else{g.strokeStyle=FG;g.lineWidth=5;g.beginPath();g.arc(62,45,23,Math.PI*.95,Math.PI*2.05);g.stroke();R(FG,46,44,11,24);R(FG,67,44,11,24);T('626.350 MHz',116,38,32);B(0,108,18,176,40);T('Band: J',76,104,28);T('Ant: '+v(1),252,104,28);B(1,244,86,82,36)}}
  else if(s.it){T(s.n,14,20,23);T(`Words from the guide, p. ${[].concat(s.p)[0]}. No picture.`,14,118,11,{w:400})}
  else{T(s.n,14,20,23);if(s.f)s.f.forEach((f,i)=>{T(this.val(i),20,58+i*26,22);Z(22);const w=g.measureText(this.val(i)).width;g.strokeStyle=FG;g.lineWidth=this.ed?3:1.3;g.strokeRect(13,44+i*26,w+14,28)});else(s.info||[]).forEach((t,i)=>T(t,14,54+i*24,18,{m:275}));T(`Words from the guide, p. ${[].concat(s.p)[0]}. No picture.`,14,118,11,{w:400})}
  g.restore()}
 draw(g,W,H){g.fillStyle='#1b1d1f';g.fillRect(0,0,W,H);const w=(W-24)/2;for(const i of [0,1]){g.save();g.translate(i*(w+24),0);this.one(g,w,H,i);g.restore()}}
 lights(){const B={},o=this.on;if(o){this.dkeys().forEach((k,i)=>{if(k)B['d'+(i+1)]=1});this.keys().forEach((k,i)=>{if(k)B['m'+(i+1)]=1})}return{btn:B,led:{on:o&&this.mon?'w':'',off:o&&!this.mon?'w':''},on:o}}
}
const X6_PANEL=bt=>`<div class="r"><div class="g"><b>navigate (left display)</b><div class="r">${[1,2,3,4].map(i=>bt('d'+i,''+i,'Button '+i+' next to the left display')).join('')}</div></div><div class="g"><b>navigate (right display)</b><div class="r">${[1,2,3,4].map(i=>bt('m'+i,''+i,'Button '+i+' next to the right display')).join('')}</div></div></div><div class="r"><div class="g"><b>&nbsp;</b><div class="r">${bt('enter','enter')+bt('exit','exit')}</div></div><div class="g"><b>control</b><div class="r">${bt('wheel:-1','⟲','Turn the control wheel left')+bt('push','push','Push the control wheel')+bt('wheel:1','⟳','Turn the control wheel right')}</div></div><div class="g"><b>monitor</b><div class="r">${bt('mon','push')}</div></div></div><div class="leds"><span><i data-l="on"></i>monitor on</span><span><i data-l="off"></i>monitor off</span></div>`;
const X6_EXTRA=S=>[...(['wscan','scanning'].includes(S.id)?[['fin','Let the scan finish',1]]:S.id=='write'?[['fin','Let it finish',1]]:[]),['power',S.on?'Switch off':'Switch on',!S.on]];
const X6_TASKS=[
 {n:'Give all devices new frequencies',p:11,s:[['Choose Wizard, then All New.',S=>!!S.ev['at:wnew']],['Press Next. Choose the devices and press Next.',S=>S.id=='mute'],['Press Next to scan, and let the scan finish.',S=>S.id=='wdone'],['Press Next, then Deploy.',S=>S.id=='write'||!!S.ev.deployed]]},
 {n:'Scan and find a strong signal',p:15,s:[['Choose Manual, then Scans.',S=>S.id=='scan'],['Press Start and let the scan finish.',S=>!!S.ev.plot],['Press Peak next to the left display.',S=>S.tool=='peak'],['Turn the control wheel to another peak.',S=>S.tool=='peak'&&!!S.ev.move]]},
 {n:'Listen to a frequency',p:14,s:[['Choose Manual, then Listen.',S=>S.id=='listen'],['Set the antenna to B and press enter.',S=>S.vals.listen1=='B'&&!!S.ev['save:listen']],['Push the monitor knob to switch the sound on.',S=>!!S.mon]]},
 {n:'Keep a TV channel free',p:12,s:[['Choose CFL, New, Exclusions.',S=>S.id=='excl'],['Press Add.',S=>S.ex>0],['Press enter to save.',S=>S.ev.exsave>0]]},
 {n:'Make the fan quiet',p:16,s:[['Choose Util, More, Fan.',S=>S.id=='fan'],['Set it to Low Speed and press enter.',S=>S.vals.fan0=='Low Speed'&&!!S.ev['save:fan']]]}];
