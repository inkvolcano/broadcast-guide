// Shure ADXR (Axient Digital PSM) bodypack: menus, practice panel, 3D model and guide. Pages: ADPSM guide v2.2, 95 pages.
const AR_U='…',AR_LIM=['OFF','0 dBFS',...Array.from({length:16},(_,i)=>`-${(i+1)*3} dBFS`)],arB=(n,mid)=>({n,p:56,what:mid?'Cuts or boosts one part of the sound. You choose the frequency and the width.':n=='LOW'?'Cuts or boosts the low sound, fixed at 100 Hz.':'Cuts or boosts the high sound, fixed at 10 kHz.',f:[...(mid?[{l:'Freq',t:1},{l:'Q',t:1}]:[]),{l:'GAIN',min:-12,max:12,step:2,v:0,u:'dB',sg:1}]});
const AR_SET={
 root:{n:'Main',p:[54,55],what:'The three menus of the bodypack.',it:['radio','audio','util']},
 radio:{n:'Radio',p:[55,56],what:'Frequency, scan and reception.',it:['freq','scan','adv']},
 freq:{n:'Frequency',p:[21,22,55],what:'Sets the group, channel or frequency by hand.',use:'Only when the bodypack is not linked. A linked one follows the transmitter.',f:[{l:'G',t:1},{l:'C',t:1},{l:'MHz, first 3 digits',min:470,max:636,v:470,fr:1},{l:'MHz, last 3 digits',min:0,max:975,step:25,v:625,fr:1}]},
 scan:{n:'Spectrum Scan',p:[20,55],what:'Shows which frequencies are in use, as a graph.',use:'O opens the functions, such as zoom. X leaves the scan.',it:['now','recall']},
 now:{n:'Scan Now',p:55,what:'Starts a new scan.'},recall:{n:'Recall',p:[20,55],what:'Shows the last saved scan. The arrows move the cursor.'},
 adv:{n:'Advanced RF',p:[55,56],what:'Less common radio settings.',it:['band','tmode','sq','pad','antn']},
 band:{n:'RF Band',p:[55,56],what:'Changes the frequency band. The bodypack may be unlinked.',f:[{l:'RF Band',t:1}]},
 tmode:{n:'Trans. Mode',p:56,what:'Digital or analog. It must match the transmitter.',use:'The bodypack is unlinked and starts again.',f:[{l:'Trans. Mode',o:['Digital (D)','Analog (FM)']}]},
 sq:{n:'Squelch',p:[23,56],what:'When the sound is shut because the signal gets noisy. Only in analog mode.',use:'First look for a better frequency. Turn the volume down before you change it.',f:[{l:'Squelch',t:1}]},
 pad:{n:'RF Pad',p:56,what:'Weakens the antenna signal in steps of 3 dB.',f:[{l:'RF Pad',t:1}]},
 antn:{n:'Antenna',p:56,what:'Use of one or two antennas.',f:[{l:'Antenna',o:['Single','Dual'],v:AR_U}]},
 audio:{n:'Audio',p:[56,57],what:'How you hear the mix.',it:['mode','eq','vlock','vlim','gain','lim','imp']},
 mode:{n:'Mode',p:56,what:'What you hear in each ear.',f:[{l:'Mode',o:['Stereo','Left','Right','Mix Mode'],d:['Left and right as a stereo signal.','Only the left input.','Only the right input.','Left and right together in mono. The arrows set the balance between them.']}]},
 eq:{n:'Equalizer',p:56,what:'Equalizer with four bands.',f:[{l:'EQ',o:['Off','On'],v:AR_U}],it:['low','lm','hm','high','eqr']},
 low:arB('LOW'),lm:arB('LOW MID',1),hm:arB('HIGH MID',1),high:arB('HIGH'),eqr:{n:'Reset EQ',p:56,what:'Sets the equalizer back to its default values.',act:1},
 vlock:{n:'Volume Lock',p:56,what:'Keeps the volume at the position the knob has now.',use:'After you unlock it, a knob that stands higher must first come down to the locked position. So the sound never jumps.',f:[{l:'Volume Lock',o:['Off','On']}]},
 vlim:{n:'Volume Limit',p:56,what:'The highest volume, as a position of the knob.',f:[{l:'Volume Limit',o:['4','5','6','7','8','9'],v:AR_U}]},
 gain:{n:'Gain Trim',p:56,what:'Makes the earphones softer or louder.',f:[{l:'Gain Trim',min:-20,max:20,v:20,u:'dB',sg:1}]},
 lim:{n:'Limiter',p:56,what:'The highest possible level, in steps of 3 dB.',f:[{l:'Limiter',o:AR_LIM,v:AR_U}]},
 imp:{n:'Impedance Drive',p:[56,57],what:'Matches the earphone amplifier to your earphones.',f:[{l:'Impedance Drive',o:['Auto Z','Low Z','High Z','Power Efficient'],v:AR_U,d:['Finds the right power for your earphones by itself.','For earphones with a low impedance.','For earphones with a high impedance.','Saves the battery, with the least protection against distortion.']}]},
 util:{n:'Utilities',p:[57,58],what:'Cues, locks, link, battery and display.',it:['cue','devid','locks','link','slt','slid','batt','stby','psave','ident','homeo','ledb','dto','reset','about']},
 cue:{n:'CueMode',p:[57,60,61],what:'Keeps up to 64 sets of settings in one bodypack, so you can listen to every mix in turn.',use:'The bodypack must be unlinked.'},
 cmenu:{n:'CueMode',p:[60,61],what:'What you can do with the list.',it:['cadd','crep','cdel','call','cexit']},
 cadd:{n:'ADD',p:[60,61],what:'Adds a cue. Now sync with a transmitter.'},crep:{n:'REPLACE',p:61,what:'Replaces the chosen cue. Press sync on the transmitter.'},cdel:{n:'DELETE',p:61,what:'Removes the chosen cue.',act:1},call:{n:'DELETE LIST',p:61,what:'Removes all cues.',act:1},cexit:{n:'EXIT CUEMODE',p:61,what:'Leaves CueMode. The bodypack keeps the settings of the last cue you used.',act:1},
 devid:{n:'Device ID',p:57,what:'A name of up to 31 characters for this bodypack.',f:[{l:'Device ID',t:1}]},
 locks:{n:'Locks',p:[54,57],what:'Stops changes by accident. The volume still works.',use:'To unlock: press O twice, choose None and press O.',f:[{l:'Locks',o:['None','Power','Menu','All'],d:['Nothing is locked.','The power switch is locked.','The menus are locked.','The power switch and the menus are locked.']}]},
 link:{n:'Link Info',p:57,what:'Shows if the bodypack is linked to a transmitter. You can unlink it here.'},
 slt:{n:'ShowLink Test',p:[31,57],what:'Tests how far the ShowLink remote control reaches.',use:'Press O and walk around. Watch the bars.'},
 slid:{n:'SL Net ID (Client)',p:[32,57],what:'The number of the ShowLink network, 4 characters. The access point has the same one.',f:[{l:'SL Net ID',t:1}]},
 batt:{n:'Battery',p:[57,58,59],what:'Details of the battery.',info:['Battery Life','Health','Cycle Count','Temperature','Voltage']},
 stby:{n:'Standby',p:[19,57],what:'Switches the sound and radio off, while the bodypack stays on.'},
 psave:{n:'Power Save',p:[57,58],what:'Switches the sound and radio off after 5 minutes without earphones.',f:[{l:'Power Save',o:['Off','On'],v:AR_U}],it:['aoff']},
 aoff:{n:'Auto Off',p:58,what:'Switches the bodypack off after some time in power save.',f:[{l:'Auto Off',t:1}]},
 ident:{n:'Identify',p:58,what:'Flashes the icon of this bodypack in Wireless Workbench, so you can find it.'},
 homeo:{n:'Home Option',p:[53,58],what:'Chooses what the home screen shows.',info:['Name','Freq','G/C','Device ID']},
 ledb:{n:'LED Brightness',p:58,what:'Brightness of the two lights on top.',f:[{l:'LED Brightness',t:1}]},
 dto:{n:'Display Timeout',p:58,what:'After how long the display goes dark.',f:[{l:'Display Timeout',t:1}]},
 reset:{n:'Reset All',p:58,what:'Brings back all factory settings.'},
 about:{n:'About',p:58,what:'Shows information about the bodypack.'}
};
const arLoud=q=>q.toFixed(1);
class ArSim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:AR_SET,hello:'The home screen. O opens the menus.'});for(const k in AR_SET)(AR_SET[k].f||[]).forEach((f,i)=>{if(f.t)this.vals[k+i]=AR_U});Object.assign(this,{b:0,tx:1,lk:1,vol:2.6,out:2.6,safe:0,cm:0,cues:0,ci:0,used:0,fl:0,bl:0,ok:0,unl:0})}
 get blinks(){return !!(this.on&&(this.ed||this.fl))}
 tick(){this.bl=this.bl?0:1;if(this.fl)this.fl--}
 parent(id){for(const k in AR_SET)if(AR_SET[k].it?.includes(id))return k}
 rows(){const s=this.S;return[...(s.f||[]).map((f,i)=>({f,i})),...(s.it||[]).map(id=>({id}))]}
 locked(w){const v=this.vals.locks0;return v=='All'||v==w}
 enter(id){const s=AR_SET[id];
  if(id=='cue'){if(this.lk){this.unl=1;this.path.push(id);this.say='CueMode needs an unlinked bodypack. Press O to unlink it, or X to go back.';return}this.cm=1;this.path=[];this.ev.cue=1;this.say=this.cues?'CueMode. Go through the list with the arrows.':'CueMode. The list is empty. Press O and choose ADD.';return}
  if(s.act){if(id=='eqr'){for(const k of ['low0','lm2','hm2','high0'])this.vals[k]=0;this.ev.eqr=1;this.say='The equalizer is back to its default values.'}else{if(id=='cdel'&&this.cues){this.cues--;this.ci=Math.max(0,Math.min(this.ci,this.cues-1));this.say='The cue is removed.'}else if(id=='call'){this.cues=this.ci=0;this.say='All cues are removed.'}else if(id=='cexit'){this.cm=0;this.ev.cx=1;this.say='CueMode is off.'}else this.say='The list is empty.';this.path=[]}return}
  this.path.push(id);this.cur=0;this.ed=0;if(id=='locks'||id=='mode')this.cur=0;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p)[0]})`}
 open(go){this.on=1;this.path=[];this.ed=0;this.old=null;this.ok=0;this.unl=0;if(go=='home'){this.say=this.c.hello;return}if(go=='sync')return this.press('sync');if(!AR_SET[go])return;if(/^c(menu|add|rep|del|all|exit)$/.test(go)){this.lk=0;this.cm=1}const p=this.chain(go);this.path=p.slice(0,-1);this.enter(go)}
 desc(){const r=this.rows()[this.cur];if(!r)return;const f=r.f;this.say=r.id?`${AR_SET[r.id].n}: ${AR_SET[r.id].what}`:f.t?`${f.l}. The guide gives no values, so the panel leaves this empty.`:`${f.l}. Press O to change it.`}
 knob(d){this.vol=Math.max(0,Math.min(10,+(this.vol+d).toFixed(1)));if(this.vals.vlock0=='On'){this.say='The volume is locked. The knob does nothing now.';return}if(this.safe){if(this.vol<=this.out){this.safe=0;this.out=this.vol;this.ev.safe=1;this.say='The knob works again.'}else this.say=`Turn the knob down to ${arLoud(this.out)} first.`;return}this.out=this.vol;this.ev.vol=1;this.say=`The volume is ${arLoud(this.out)}.`}
 press(a){
  if(a=='power'){if(this.on&&this.locked('Power')){this.fl=6;this.say='The power switch is locked. The lock icon flashes.';return}this.on=this.on?0:1;this.path=[];this.ed=0;this.old=null;this.ok=this.unl=0;this.say=this.on?this.c.hello:'The bodypack is off.';return}
  if(!this.on){this.say='The bodypack is off. Turn the knob clockwise until it clicks.';return}
  if(a=='batt'){this.b=this.b?0:1;this.say=this.b?'Red: the battery is low, or there is a battery error.':'Green: the battery is fine.';return}
  if(a=='tx'){this.tx=this.tx?0:1;this.say=this.tx?'The blue light is on: the bodypack gets a signal.':'The blue light is off: no signal.';return}
  if(a.startsWith('kn:'))return this.knob(+a.slice(3)*.4);
  if(a=='sync'){this.ed=0;this.old=null;if(this.id=='cadd'||this.id=='crep'){if(this.id=='cadd'&&this.cues<64){this.cues++;this.ci=this.cues-1}this.ev.add=(this.ev.add||0)+1;this.path=[];this.ok=1;this.say=`SYNC SUCCESS. Cue ${this.ci+1} is in the list. Your other settings did not change.`}else if(this.cm){this.say='In CueMode, press O and choose ADD first.'}else{this.lk=1;this.tx=1;this.path=[];this.ev.sync=1;this.say='Sync Success, says the transmitter. The bodypack is linked and takes over the frequency.'}return}
  if(this.ok){this.ok=0;this.say='Press sync on the next transmitter after ADD, or go through the list with the arrows.';if(a=='x')return}
  const menuL=this.locked('Menu');
  if(!this.path.length){
   if(a=='x')return;
   if(a=='o'){if(menuL){if(this.fl){this.fl=0;this.path=['root','util','locks'];this.cur=0;this.ed=1;this.old={...this.vals};this.lku=1;this.say='Choose None with the arrows and press O.'}else{this.fl=8;this.say='The menus are locked. Press O again to unlock.'}return}
    if(this.cm){if(this.cues&&this.used!=this.ci+1){this.used=this.ci+1;this.ev.use=this.used;this.say=`The bodypack now uses cue ${this.used}. Press O again for the CueMode menu.`;return}return this.enter('cmenu')}return this.enter('root')}
   if(menuL){this.fl=6;this.say='The menus are locked. Press O twice to unlock.';return}
   if(this.cm){if(!this.cues){this.say='The list is empty. Press O and choose ADD.';return}this.ci=(this.ci+(a=='up'?1:-1)+this.cues)%this.cues;this.ev.go=1;this.say=`Cue ${this.ci+1} of ${this.cues}. Press O to use it.`;return}
   if(this.vals.mode0=='Mix Mode'){this.ev.bal=1;this.say='The balance between left and right changes. The guide does not say which arrow is which.';return}
   this.say='The arrows change the balance only in Mix Mode.';return}
  const R=this.rows(),r=R[this.cur],id=this.id;
  if(a=='x'){if(this.unl){this.unl=0;this.path.pop();this.cur=0;this.say='Still linked.';return}if(this.old){this.vals=this.old;this.old=null;this.ed=0;if(this.lku){this.lku=0;this.path=[]}this.say='Cancelled. The old value is back.';return}const was=this.path.pop();this.cur=Math.max(0,this.S?this.rows().findIndex(x=>x.id==was):0);this.say=this.S?this.S.n+'.':this.c.hello;return}
  if(a=='o'){
   if(this.unl){this.unl=0;this.lk=0;this.path.pop();return this.enter('cue')}
   if(id=='link'){if(this.lk){this.lk=0;this.ev.unlink=1;this.say='Unlinked. Now you can set the frequency by hand.'}else this.say='Not linked. Sync with a transmitter to link it.';return}
   if(id=='slt'){this.ev.slt=1;this.say='The test runs. Walk around and watch the bars. The panel does not copy this screen.';return}
   if(!r)return;if(r.id)return this.enter(r.id);if(r.f.t)return this.desc();
   if(r.f.fr&&this.lk){this.say='The bodypack is linked. Change the frequency on the transmitter, or unlink first in Utilities, Link Info.';return}
   if(this.ed){this.ed=0;const o=this.old;this.old=null;this.ev['save:'+id+this.cur]=1;this.say='Saved.';
    if(id=='vlock'){if(this.vals.vlock0=='Off'&&o.vlock0=='On'){if(this.vol>this.out){this.safe=1;this.say=`Unlocked. Turn the knob down to ${arLoud(this.out)} first. Then it works again.`}else this.out=this.vol}else if(this.vals.vlock0=='On'){this.say=`The volume stays at ${arLoud(this.out)}.`;this.ev.vl=1}}
    if(id=='tmode'&&o.tmode0!=this.vals.tmode0){this.lk=0;this.path=[];this.say='The bodypack starts again. It is unlinked, so sync it.'}
    if(id=='locks'){if(this.lku)this.ev.unlock=this.vals.locks0=='None'?1:0;this.lku=0;if(this.vals.locks0!='None'){this.path=[];this.say=`Locked: ${this.vals.locks0}.`}else{this.path=this.ev.unlock?[]:this.path;this.say='Nothing is locked.'}}return}
   this.ed=1;this.old={...this.vals};this.say=`Change ${r.f.l} with the arrows. O saves, X cancels.`;return}
  if(a=='up'||a=='down'){const d=a=='up'?1:-1;if(this.unl)return;if(this.ed){const f=r.f,k=id+r.i;if(f.o)this.vals[k]=f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(this.vals[k])+d))];else this.vals[k]=Math.max(f.min,Math.min(f.max,this.vals[k]+d*(f.step||1)));this.say=(f.d?.[f.o.indexOf(this.vals[k])]||`${f.l}: ${this.show(f,k)}.`)+' Press O to save.';return}if(!R.length)return;this.cur=Math.max(0,Math.min(R.length-1,this.cur-d));this.desc()}}
 show(f,k){const v=this.vals[k];return f.min!=null?(f.fr?String(v).padStart(3,'0'):(f.sg&&v>0?'+':'')+v+(f.u?' '+f.u:'')):v}
 // home screen: points of Shure's product photo, 1024 x 680
 draw(g,W,H){g.fillStyle='#050607';g.fillRect(0,0,W,H);if(!this.on)return;const fg='#eef3f4',q={bg:'#050607',fg};
  if(this.unl)return this.card(g,W,H,{...q,t:'CueMode',p:57,lines:['Unlink the bodypack?','O: yes','X: no']});
  if(this.ok){g.fillStyle=fg;g.save();g.scale(W/1024,H/680);PIX(g,'SYNC SUCCESS',90,190,12,{h:18});PIX(g,`${this.ci+1} / ${this.cues}`,90,390,12,{h:18});g.restore();return}
  if(this.path.length){const s=this.S,p=[].concat(s.p)[0],R=this.rows();
   if(this.id=='root'){g.save();g.scale(W/440,H/284);g.fillStyle=fg;g.textBaseline='middle';g.font='400 34px Barlow,Arial,sans-serif';g.textAlign='center';g.fillText('Main',220,46);g.textAlign='left';g.fillRect(20,72,400,3);g.font='500 48px Barlow,Arial,sans-serif';g.fillText(AR_SET[s.it[this.cur]].n,44,124);const A=(y,d)=>{g.beginPath();g.moveTo(348,y);g.lineTo(382,y);g.lineTo(365,y-17*d);g.fill()};if(this.cur>0)A(102,1);if(this.cur<2)A(198,-1);g.fillRect(348,108+this.cur*33,34,16);g.restore();return}
   const L=this.id=='link'?[this.lk?'Linked':'Not Linked',...(this.lk?['Unlink?']:[])]:s.info||[s.what.split('. ')[0].replace(/\.$/,'')];
   return this.card(g,W,H,{...q,t:s.n,p,foot:`Words from the guide, p. ${p}. No picture.`,sel:R.length>0,cur:this.cur,ed:this.ed&&!this.bl,lines:R.length?R.map(({f,i,id})=>id?AR_SET[id].n+'  ▸':[f.l,this.show(f,this.id+i)]):L})}
  g.save();g.scale(W/1024,H/680);g.translate(-55,-142);g.fillStyle=fg;const T=(t,x,y,w,h,b)=>{PIX(g,t,x,y,w,{h});if(b)PIX(g,t,x+w*.5,y,w,{h})};
  if(this.cm&&!this.cues){T('CueMode',82,175,11,16.4,1);T('0 cues',82,322,11,11);g.restore();return}
  T('Channel'+(this.cm?this.ci+1:1),80,175,11,16.4,1);const fm=this.vals.tmode0!='Digital (D)',f=this.cm?null:[this.vals.freq2,this.show(AR_SET.freq.f[3],'freq3')];
  if(f){T(f[0],80,322,12.6,16.4,1);g.fillRect(330,415,24,23);T(f[1],364,322,12.6,16.4,1);T('MHz',634,322,10.8,10.6)}if(!fm&&!this.cm)T('s1',966,322,8.4,10.6);if(this.cm)T(this.ci+1,990,175,11,16.4,1);
  T('A',82,470,10.4,10.6);T('RF',572,470,10,10.6);T('Q',572,574,10.6,10.6);if(this.tx){g.fillRect(164,468,212,34);g.fillRect(164,509,212,34);g.fillRect(384,468,44,34);g.fillRect(384,509,44,34)}
  for(let i=0;i<5;i++){const x=687+i*73;if(this.tx){g.fillRect(x,466,63,34);g.fillRect(x,509,63,34)}if(!fm&&this.tx){g.beginPath();g.moveTo(x,614);g.lineTo(x+22,582);g.lineTo(x+42,582);g.lineTo(x+64,614);g.lineTo(x+42,646);g.lineTo(x+22,646);g.fill()}}
  g.fillRect(82,592,20,40);g.beginPath();g.moveTo(100,592);g.lineTo(128,572);g.lineTo(128,650);g.lineTo(100,632);g.fill();if(this.vals.vlock0=='On'){g.fillRect(138,602,40,40);g.lineWidth=8;g.strokeStyle=fg;g.beginPath();g.arc(158,600,12,Math.PI,0);g.stroke()}else{g.lineWidth=9;g.strokeStyle=fg;g.beginPath();g.arc(124,611,36,-.8,.8);g.stroke()}
  T(arLoud(this.out)+(this.safe?'*':''),246,574,10.6,10.6);
  g.lineWidth=11;g.strokeStyle=fg;g.strokeRect(88,684,282,105);g.fillRect(376,712,12,46);T(this.b?'7%':'98%',this.b?170:134,702,10.6,10.6);
  if(this.lk){g.save();g.translate(824,730);g.rotate(-.8);g.lineWidth=9;for(const x of [-26,26]){g.beginPath();g.roundRect(x-32,-19,64,38,19);g.stroke()}g.restore()}
  if(this.vals.locks0!='None'&&!(this.fl&&this.bl)){g.fillRect(940,720,60,54);g.lineWidth=10;g.beginPath();g.arc(970,718,19,Math.PI,0);g.stroke()}
  g.restore()}
 lights(){return{on:this.on,btn:{},led:this.on?{rf:this.tx?'b':'',bat:this.b?'r':'g'}:{}}}
}
const AR_PANEL=bt=>`<div class="r"><div class="g"><b>Behind the battery door</b><div class="r">${bt('x','✕','X, back')+bt('o','◯','O, enter')+bt('down','∨','Down')+bt('up','∧','Up')}</div></div></div><div class="r"><div class="g"><b>Volume knob</b><div class="r">${bt('kn:-1','⟲','Softer')+bt('kn:1','⟳','Louder')}</div></div></div><div class="leds"><span><i data-l="rf"></i>RF</span><span><i data-l="bat"></i>BATT</span></div>`;
const AR_EXTRA=S=>[['power',S.on?'Turn the knob to off':'Turn the knob to on',!S.on],['sync','Press sync on a transmitter, windows in line'],['tx',S.tx?'No signal':'Signal again',!S.tx],['batt',S.b?'Full battery':'Battery almost empty',!!S.b]];
const AR_TASKS=[
 {n:'Switch to Mix Mode and change the balance',p:56,s:[['Press O, go down to Audio and press O.',S=>S.id=='audio'],['Open Mode, press O, choose Mix Mode with the arrows and press O.',S=>S.vals.mode0=='Mix Mode'&&!S.ed],['Go back with X and press an arrow on the home screen.',S=>!S.path.length&&!!S.ev.bal]]},
 {n:'Lock the menus and unlock them again',p:54,s:[['Choose Utilities, then Locks.',S=>S.id=='locks'],['Press O, choose Menu and press O.',S=>S.vals.locks0=='Menu'&&!S.ed],['Press O twice, choose None and press O.',S=>S.vals.locks0=='None'&&!!S.ev.unlock]]},
 {n:'Set the frequency by hand',p:[21,22],s:[['Unlink first: Utilities, Link Info, O.',S=>!S.lk],['Choose Radio, then Frequency.',S=>S.id=='freq'],['Go to the first 3 digits and press O.',S=>S.id=='freq'&&S.cur==2&&!!S.ed],['Change them with the arrows and press O.',S=>S.vals.freq2!=470&&!S.ed]]},
 {n:'Put two mixes in CueMode',p:60,s:[['Choose Utilities, then CueMode. Press O to unlink.',S=>!!S.cm],['Press O, choose ADD and press O.',S=>S.id=='cadd'],['Press sync on the transmitter (button below the display).',S=>S.cues>0],['Do the same for the second transmitter.',S=>S.cues>1],['Go through the list with the arrows and press O to use a cue.',S=>!!S.ev.go&&!!S.ev.use]]},
 {n:'Lock the volume',p:56,s:[['Choose Audio, then Volume Lock.',S=>S.id=='vlock'],['Press O, choose On and press O.',S=>S.vals.vlock0=='On'&&!S.ed],['Turn the volume knob. Nothing changes.',S=>S.vals.vlock0=='On'&&S.vol!=S.out]]}];
// ---------- model, millimetres. Size: guide (102 x 68 x 21.5, with the knob). Positions: Shure's photos of the front (closed, open), back and top.
const build=k=>{
 const s=.055,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const blk=P.paint('#1b1c1e',.75),deep=P.dk('#101113',.7),W='#e9ecec',root=k.group(null,0,0,0),q=.1083,X=x=>(x-330)*q,Y=y=>42.2-(y-395)*q,F=k.face(root,'left',0,0,0),YH=15.2;
 // outline: half width w, bottom y0, top y1, cut corners c at the top, radius r at the bottom
 const out=(w,y0,y1,c,r,N=8)=>{const a=[[w,y1-c],[w-c*.84,y1],[-w+c*.84,y1],[-w,y1-c]];for(const [cx,k0] of [[-w+r,2],[w-r,3]])for(let i=0;i<=N;i++){const t=(k0+i/N)*Math.PI/2;a.push([cx+Math.cos(t)*r,y0+r+Math.sin(t)*r])}return a};
 const ring=(p,z)=>p.map(v=>[u(v[0]),u(v[1]),u(z)]),loft=(par,L,mt=blk)=>{const g=G();for(let i=1;i<L.length;i++)g.add(SHLoft(k,[L[i-1],L[i]].map(([z,p])=>ring(p,z)),mt));par.add(g);return g};
 // back half
 loft(F,[[2.4,out(34,-42.2,42.2,8,8)],[-8.6,out(34,-42.2,42.2,8,8)],[-10,out(33.2,-41.4,41.4,7.6,7.6)],[-10.7,out(32,-40.2,40.2,7,7)]]);put(F,pl(out(32,-40.2,40.2,7,7),.1,blk),0,0,-10.75);
 put(F,P.holed(out(34,-42.2,42.2,8,8),[out(30.4,-38.4,YH-1.4,.5,5)],8.6,blk,.1),0,0,-6.2);put(F,rb(62,54,.3,3,deep),0,-12,-6.3);
 // head with the display
 const HD=[[2.5,34,42.2,8],[6,33,41.9,8.2],[10,26.6,40.6,5],[10.7,25.6,40,4.6]];loft(F,HD.map(([z,w,y,c])=>[z,out(w,YH,y,c,.05)]));{const [z,w,y,c]=HD[3];put(F,pl(out(w,YH,y,c,.05),.05,blk),0,0,z-.05);const o=[];for(const [z,w] of HD)o.push([w,z]);const p=[...o,...o.slice().reverse().map(v=>[-v[0],v[1]])],m=k.ext(k.shape(p.map(v=>[u(v[0]),u(-v[1])])),u(.3),blk,0);m.rotation.x=-Math.PI/2;const g=G();g.add(m);put(root,g,0,YH,0)}
 {const y=42.2-(571.5-437)*q,g=G();g.add(rb(27.8,23.2,.9,3.2,k.mat('#7d8184',{metalness:.7,roughness:.4}),.3));g.add(rb(27,22.4,1.1,2.8,P.dk('#060708',.25),.2));const S0=new ArSim,d=k.screen(u(20.5),u(13.6),1024,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;for(const n in r)if(n!='blinks')S0[n]=r[n]}S0.draw(c,CW,CH);P.setLights(S0.lights())});put(g,d,0,2.05,1.16);put(g,P.text('ADX',{h:2.3,color:'#c9cccc',w:300}),-1.05,-8.1,1.14);put(g,P.text('R',{h:2.3,color:'#d5d8d8',w:700}),2.85,-8.1,1.14);part('lcd',put(F,g,0,y,10.6),{zoom:3})}
 // strip with the four buttons, latch hooks
 {put(F,rb(38.6,8.4,6.6,.8,blk,.3),0,Y(689),-2.6);for(const [x,t,c] of [[206,'x','#ff5a2a'],[285,'o','#b6e02a'],[374,'down','#e4e8e8'],[455,'up','#e4e8e8']]){const g=G(),i=P.ink(c);g.add(rb(5.6,5,.15,1,HOLE));g.add(rb(5,4.5,.9,.9,P.dk('#1b1c1e',.45),.25));const m=G(),L=(x0,y0,x1,y1)=>{const b=bx(Math.hypot(x1-x0,y1-y0)+.2,.36,.04,i);b.rotation.z=Math.atan2(y1-y0,x1-x0);put(m,P.flat(b),(x0+x1)/2,(y0+y1)/2,0)};if(t=='x'){L(-1.3,-1.3,1.3,1.3);L(-1.3,1.3,1.3,-1.3)}else if(t=='o')m.add(P.flat(k.mesh(new T.RingGeometry(u(1.2),u(1.55),36),i)));else{const e=t=='up'?1:-1;L(-1.6,-.7*e,0,.8*e);L(0,.8*e,1.6,-.7*e)}put(g,m,0,0,.95);part(t,put(F,g,X(x),Y(683),4),{press:.012,zoom:2.4})}
  for(const e of [-1,1]){put(F,rb(5,4.6,1,.4,deep,.2),e*24.4,Y(696),2);put(F,rb(2,2.4,2.4,.3,P.dk('#1d1e20',.5),.2),e*24.8,Y(696),2)}put(F,rb(38,3.6,2.4,.5,blk,.3),0,Y(746),-1)}
 // battery SB910
 {const g=G(),p=[[-26,-18.9],[26,-18.9],[26,-6],[27.3,-6],[27.3,3.6],[26,3.6],[26,12.4],[22,16.6],[19.4,18.9],[-19.4,18.9],[-22,16.6],[-26,12.4],[-26,3.6],[-27.3,3.6],[-27.3,-6],[-26,-6]];g.add(pl(p,8.6,P.paint('#eef0f0',.6),.6));put(g,pl([[-19,-16.6],[19,-16.6],[19,14.6],[17,16.4],[-19,16.4]],.12,P.dk('#0c0d0e',.6)),0,0,9.1);const t=(a,x,y,h,w=500)=>put(g,P.text(a,{h,color:'#e4e7e8',w,align:'left'}),x,y,9.26);t('SHURE',-18.2,14.3,2.2,700);t('SB910',-18.2,11.2,1.7,600);t('Rechargeable Li-ion Battery Pack',-18.2,8.8,1.4);t('3.6 V   2200 mAh   7.92 Wh',-18.2,6.6,1.4);t('Li-ion 20',-8,-14.6,2);part('batt',put(F,g,0,Y(930),-6),{zoom:5});put(F,rb(23,3.4,1.6,.6,deep,.3),0,-38.6,1.6)}
 // door. Origin at the hinge, y = up when closed
 {const DR=[[2.6,33.4,0],[6,32.4,.3],[10,29.4,1.2],[10.6,28.6,2]],mk=()=>{const t=G(),L=DR.map(([z,w,b])=>[z-2.6,out(w,b,YH+42,.05,8-b*.6)]);loft(t,L);put(t,pl(L[3][1],.05,blk),0,0,L[3][0]-.05);t.add(P.holed(L[0][1],[out(30.6,2.4,YH+40,.05,6)],3,blk,.1));put(t,pl(out(31,1.4,YH+41.2,.05,7),.3,deep),0,0,3.2);put(t,P.text('SHURE',{h:5.4,color:'#a9adb0',w:700}),0,12,8.06);
   for(const e of [-1,1]){const g=G();g.add(rb(5,8.4,5,1.8,k.mat('#c3c7c9',{metalness:.85,roughness:.35}),.5));part('latch',put(t,g,e*31.6,YH+42-(755-693)*q,1.4),{zoom:4})}return t};
  const a=G();const t=mk();part('door',t,{zoom:9});for(const e of [-1,1]){put(t,rb(6.6,7,2,.6,deep,.3),e*24,YH+36,1.6);put(t,rb(6,7,3,.8,blk,.4),e*14,-1.6,.4)}t.rotation.x=1.9;put(a,t,0,-42.6,2.2);root.add(a);k.extra('shut',a,true);
  const b=G(),c=mk();part('door',c,{zoom:7});put(b,c,0,-42,2.6);root.add(b);k.extra('shut',b)}
 // top
 const U=k.face(root,'top',0,u(42.2),0),tx=x=>-(x-1498)*.0711,tz=y=>-10.75+(1069-y)*.0711,at=(id,g,x,y,o)=>part(id,put(U,g,tx(x),-tz(y),0),{zoom:3.4,...o}),ink=P.ink('#d6dada'),wr=(t,x,y,h)=>{const g=P.text(t,{h,color:'#d6dada',w:600});g.rotation.z=Math.PI;put(U,g,tx(x),-tz(y),.06)};
 {const g=G(),M=P.dk('#17181a',.5),D=P.dk('#26282a',.45),h=13.6;g.add(cy(5.2,1.2,M,{seg:48}));put(g,cy(6,h-1.2,M,{top:4.9,seg:56}),0,0,1.1);put(g,cy(4.9,1.2,M,{top:4.2,seg:56}),0,0,h-.1);put(g,cy(4.1,.1,P.dk('#0c0d0e',.6),{seg:48}),0,0,h+1.1);const n=26,geo=new T.BoxGeometry(u(.28),u(.28),u(h)),I=new T.InstancedMesh(geo,D,n*2),m=new T.Object3D;for(let i=0;i<n*2;i++){const a=i/n*Math.PI*2;m.position.set(u(Math.cos(a)*5.5),u(Math.sin(a)*5.5),u(h*.5));m.rotation.set(0,0,a);m.rotateX(i<n?.42:-.42);m.rotateY(-.09);m.updateMatrix();I.setMatrixAt(i,m.matrix)}g.add(I);
  const d=G();put(d,bx(1,4.4,.12,ink),0,-2.2,h+1.22);const l=bx(1,.5,h-.6,ink);l.rotation.x=-.085;put(d,l,0,-5.55,h*.5+.6);d.rotation.z=Math.PI-.52;g.add(d);at('vol',g,1600,950,{turn:1,zoom:4})}
 for(const [x,y] of [[1510,903],[1544,846],[1651,846],[1687,903],[1500,954],[1696,954],[1510,1005],[1687,1005]])put(U,P.flat(cy(.42,.05,ink,{seg:16})),tx(x),-tz(y),.02);put(U,P.flat(rb(.8,1.8,.04,.4,ink)),tx(1596),-tz(832),.02);
 wr('OFF',1545,1042,1.35);wr('10',1649,1042,1.35);wr('RF',1302,895,1.45);wr('BATT',1420,897,1.35);{const h=P.phones('#d6dada',.66);h.rotation.z=Math.PI;put(U,h,tx(1289),-tz(1028),.06)}
 for(const [id,x,f,o] of [['rf',1337,'rf','#27415c'],['blt',1470,'bat','#2b4a30']]){const g=G();g.add(cy(1.15,.1,HOLE,{seg:28}));const l=P.flat(cy(.95,.35,P.ink('#3a3d40').clone(),{seg:28}));g.add(l);P.lit.push(L=>l.material.color.copy(P.C({b:'#3aa0ff',g:'#35e05a',r:'#ff3a30'}[L.led?.[f]]||o)));at(id,g,x,896,{zoom:2.6})}
 {const g=G();g.add(rb(11.4,9,.4,2,deep,.1));g.add(rb(10,7.4,1.2,1.2,NI,.4));put(g,rg(2.9,1.85,3.4,NI),0,0,1);for(let i=0;i<4;i++)put(g,rg(3.05,2.6,.35,NI),0,0,1.7+i*.75);put(g,cy(1.85,.1,HOLE),0,0,1.25);at('hp',g,1398,985,{zoom:2.8})}
 for(const x of [1217,1780]){const g=G(),chr=k.mat('#c9cccd',{metalness:.9,roughness:.28}),B=P.dk('#131416',.55);g.add(cy(4.9,.5,B,{seg:40}));put(g,cy(4.7,2.4,B,{seg:6}),0,0,.4);put(g,cy(3.3,1.2,GOLD,{seg:28}),0,0,2.8);put(g,cy(3.55,8.4,chr,{seg:32}),0,0,3.9);for(let i=0;i<18;i++){const a=i/18*6.283,b=bx(.7,.4,7.4,chr);b.rotation.z=a+Math.PI/2;put(g,b,Math.cos(a)*3.6,Math.sin(a)*3.6,8.2)}put(g,cy(3.7,8,B,{seg:32}),0,0,12.3);put(g,cy(3.7,11.2,B,{top:1.7,seg:32}),0,0,20.3);put(g,cy(.85,118,P.dk('#1d1f21',.5),{seg:14}),0,0,31);put(g,cy(1.2,9,B,{seg:18}),0,0,148);at('ant',g,x,966,{zoom:10})}
 // back
 const R=k.face(root,'right',0,0,u(-10.75)),bX=x=>(x-987)*q,bY=y=>42.2-(y-392)*q;
 for(const [x,y] of [[750,456],[1230,456],[926,441],[751,759],[1223,759],[746,1110],[1228,1110]])put(R,P.screw(2,.5,'#1b1c1e'),bX(x),bY(y),.05);
 {const w=new T.MeshPhysicalMaterial({color:'#330a0a',roughness:.18,metalness:0,envMapIntensity:.7});w.color.convertSRGBToLinear();part('ir',put(R,rb(10.3,7.3,.3,3.4,w,.1),bX(988),bY(481),.02),{zoom:2.8})}
 {const x=bX(988),y=bY(784);put(R,rb(24.7,15,.16,2.2,P.dk('#303337',.7)),x,y,.02);const i='#e3e7e7';put(R,P.text('WARNING',{h:2.1,color:i,w:700}),x+2,y+4.9,.22);['PROLONGED EXPOSURE','TO HIGH SOUND LEVELS','CAN RESULT IN HEARING LOSS'].forEach((t,n)=>put(R,P.text(t,{h:1.15,color:i,w:500}),x,y+2.2-n*1.9,.22));put(R,P.flat(bx(24.7,.18,.02,P.ink(i))),x,y-3.5,.2);put(R,P.text('A  470-636 MHz',{h:1.5,color:i,w:600}),x,y-5.5,.22)}
 {const g=G();g.add(rb(13.6,7,.2,.6,HOLE,.05));for(let i=0;i<5;i++)put(g,rb(1.9,4.4,.25,.2,GOLD,.05),-4.9+i*2.45,0,.18);part('chg',put(R,g,bX(988),bY(1080),0),{zoom:3})}
 {const w=[[-34.6,bY(765),6],[-35.1,bY(700),4],[-35.2,bY(560),1.6],[-34.8,bY(520),1.2],[-32,bY(514),1.6],[-21,bY(515),2.6],[-17,bY(530),2.7],[-16.4,bY(570),2.7],[-16.4,bY(940),2.9],[-16,bY(985),2.9],[-12.6,bY(1012),2.9],[0,bY(1013),2.9]].map(p=>new T.Vector3(...p.map(u))),c=new T.CatmullRomCurve3([...w,...w.slice(0,-1).reverse().map(v=>new T.Vector3(-v.x,v.y,v.z))],false,'catmullrom',.2),g=G();const o=k.mesh(new T.TubeGeometry(c,260,u(.7),10),P.dk('#101112',.3));g.add(o);for(const p of [w[0],w[0].clone().setX(-w[0].x)]){const e=cy(.9,2.4,P.dk('#101112',.3),{seg:16});e.rotation.y=-Math.sign(p.x)*Math.PI/2;const h=G();h.add(e);h.position.copy(p);g.add(h)}part('clip',put(R,g,0,0,0),{zoom:6})}
 P.backlight(root);P.setLights(new ArSim().lights())};
function ADXR_GUIDE(){
const url='https://pubs.shure.com/view/guide/ADPSM/en-US.pdf',od='Open the battery door and press O.';
const controls=[
{id:'lcd',n:'Display',g:'front',what:'Shows the name, the frequency, the sound level A, the signal strength RF and the quality Q. Below that are the volume and the battery.',use:'The chain means that the bodypack is linked. A star next to the volume means that you must first turn the knob down.',p:[8,53,54],k:'screen OLED'},
{id:'x',n:'X button',g:'door',what:'Goes back, or leaves a setting without saving.',p:[8,53,55],try:[['Press','x']],k:'exit cancel'},
{id:'o',n:'O button',g:'door',what:'Opens the menus and saves a setting.',p:[8,53,55],try:[['Press','o']],k:'enter'},
{id:'down',n:'Down button',g:'door',what:'Goes through the menus and changes settings.',use:'In Mix Mode the arrows also change the balance.',p:[8,53,56],try:[['Press','down']],k:'arrow'},
{id:'up',n:'Up button',g:'door',what:'Goes through the menus and changes settings.',use:'In Mix Mode the arrows also change the balance.',p:[8,53,56],try:[['Press','up']],k:'arrow'},
{id:'batt',n:'Battery',g:'door',what:'A Shure SB910 rechargeable battery. Put the contacts in first, then press the tab down.',use:'The SB913A holder takes three AAA batteries instead. The display then shows bars and no percentage.',spec:[['Time','Up to 5.25 hours'],['Charging','Half full in 1 hour, full within 3 hours'],['Bodypack','102 x 68 x 21.5 mm, 124 g without battery']],p:[8,58,59,77],try:[['Almost empty','batt']],go:'batt',k:'accu charge'},
{id:'door',n:'Battery door',g:'door',what:'Covers the battery and the buttons.',p:[8,59]},
{id:'latch',n:'Door latches',g:'door',what:'Press both latches to open the door.',p:[8,59]},
{id:'vol',n:'Volume knob and power switch',g:'top',what:'Turn it clockwise until it clicks to switch the bodypack on. Turn further for more volume.',p:8,try:[['Softer','kn:-1'],['Louder','kn:1'],['Switch','power']],go:'vlock',k:'on off aan uit'},
{id:'rf',n:'RF light',label:'RF',g:'top',what:'Blue while the bodypack gets a signal.',use:'In analog mode it goes off when squelch shuts the sound.',p:[8,9,23],try:[['Signal on or off','tx']],k:'LED'},
{id:'blt',n:'Battery light',label:'BATT',g:'top',what:'Shows if the bodypack is on and the battery is fine.',pos:[['Green','On, battery fine'],['Red','Battery low or battery error'],['Off','Bodypack is off']],p:9,try:[['Change','batt']],go:'batt',k:'power LED'},
{id:'hp',n:'Earphone socket',g:'top',what:'Connect your earphones here. You can screw the plug on.',use:'The bodypack notices if earphones are plugged in.',spec:[['Connector','3.5 mm jack, stereo, with thread'],['Power','100 mW into 32 Ω'],['Lowest impedance','2 Ω']],p:[9,78],go:'imp',k:'headphone oortjes'},
{id:'ant',n:'Antennas',g:'top',what:'Two antennas for the radio signal.',use:'Tighten by hand only. Do not use tools.',spec:[['Connector','SMA'],['Type','Quarter wave']],p:[8,58,78],go:'antn'},
{id:'ir',n:'Infrared window',g:'back',what:'Hold it in front of the infrared window of the transmitter to sync.',p:[8,21],try:[['Press sync on the transmitter','sync']],k:'IR koppelen'},
{id:'chg',n:'Charging contacts',g:'back',what:'For a Shure docking charger. The battery stays in the bodypack.',spec:[['Charger','SBC441, up to 4 bodypacks or batteries']],p:[8,14],k:'laden'},
{id:'clip',n:'Belt clip',g:'back',what:'Hooks the bodypack on a belt. You can take it off and turn it round.',p:9,k:'riem'}];
const I=id=>{const x=AR_SET[id],o=(x.f||[]).filter(f=>f.o||f.min!=null&&!f.fr).map(f=>(x.f.length>1?f.l+': ':'')+(f.o?f.o.join(', '):`${f.min} to +${f.max} ${f.u}${f.step?', in steps of '+f.step:''}`)).join('. ');return{n:x.n,p:x.p,go:id,what:x.what,...(x.use?{use:x.use}:{}),opts:o||x.info?.join(', ')}},tab=(n,ids,p)=>({n,p,items:ids.map(I)});
Guide({title:'ADXR',maker:'Shure',intro:'Bodypack receiver for in-ear monitors, from Shure’s Axient Digital PSM range. It works with the ADTQ and ADTD transmitters. Turn the model, tap a control and try it out.',example:'sync, volume lock, CueMode',
 manual:{name:'Axient Digital PSM guide (PDF)',url,date:'version 2.2, 2026-E'},
 sources:[{n:'Shure product page of the ADXR: photos of the front, open and closed, the back and the top, used for shape, colors, positions and the home screen',url:'https://www.shure.com/en-US/products/in-ear-monitoring/adpsm/adxr'}],
 dist:21,center:[0,.8,0],floor:-3.9,extras:[{id:'shut',n:'Closed door'}],
 views:{front:{n:'Front',az:24,el:14,d:15,t:[0,1.2,0]},face:{n:'Straight on',az:0,el:0,d:12,t:[0,.3,.5]},keys:{n:'Buttons behind the door',az:0,el:6,d:4.8,t:[0,1,.4]},bay:{n:'Battery',az:12,el:18,d:7.5,t:[0,-.9,.3]},top:{n:'Top',az:14,el:56,d:6.2,t:[0,2.3,0]},back:{n:'Back',az:180,el:4,d:10.5,t:[0,.2,0]},all:{n:'With antennas',az:-28,el:8,d:23,t:[0,3.4,0]}},
 groups:[{id:'front',n:'Front'},{id:'door',n:'Behind the battery door'},{id:'top',n:'Top'},{id:'back',n:'Back'}],
 start:{n:'Tap any control',what:'Drag to turn the bodypack. Tap a part to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Sync with a transmitter',say:'pair, koppelen, link, IR sync, verbinden, ADTQ, ADTD',steps:['Switch the bodypack on.','On the transmitter, open the channel and press Sync.','Hold the infrared windows in line until the transmitter shows Sync Success.'],c:['vol','ir'],go:'sync',p:21},
 {n:'Set the frequency by hand',say:'MHz, tune, group, channel, frequentie instellen',steps:['If it is linked, change the frequency on the transmitter.','Otherwise: '+od.toLowerCase(),'Choose Radio, then Frequency.','Choose G, C or MHz and press O. For MHz, press O twice for the last 3 digits.','Change it with the arrows, press O, then X.'],c:['o','up','down','x'],go:'freq',p:[21,22]},
 {n:'See which frequencies are free',say:'spectrum scan, storing, interference, scan, zoeken',steps:[od,'Choose Radio, Spectrum Scan, Scan Now.','To send the result to the transmitter, use Sync Scan from ADXR there.'],c:['o','ir'],go:'scan',p:[20,55]},
 {n:'Hear more of one side (Mix Mode)',say:'balance, more me, eigen stem, mono, balans',steps:[od,'Choose Audio, then Mode. Set it to Mix Mode.','Change the balance with the arrows.'],c:['o','up','down'],go:'mode',p:56},
 {n:'Hear only the left or right input',say:'left, right, links, rechts, mono, one ear',steps:[od,'Choose Audio, then Mode. Set it to Left or Right.'],c:['o'],go:'mode',p:56},
 {n:'Lock the volume',say:'volume lock, knob, vergrendelen, vastzetten',steps:['Turn the knob to the volume you want.',od,'Choose Audio, then Volume Lock and switch it on.'],c:['vol','o'],go:'vlock',p:56},
 {n:'Fix a volume knob that does nothing',say:'star, asterisk, geen volume, knop werkt niet, volume safety',steps:['Is there a lock next to the volume? Switch Volume Lock off.','Is there a star? Turn the knob down to the old position first.'],c:['lcd','vol'],go:'vlock',p:[54,56]},
 {n:'Protect your ears from loud sound',say:'limiter, volume limit, gehoor, te hard, hearing, maximum',steps:[od,'Choose Audio. Set Volume Limit for the knob, and Limiter for the highest level.'],c:['o','vol'],go:'lim',p:56},
 {n:'Make the earphones louder or softer',say:'gain trim, te zacht, harder, zachter',steps:['Turn the volume knob.','Not enough? Look at Gain Trim in the Audio menu.'],c:['vol'],go:'gain',p:56},
 {n:'Change the tone',say:'EQ, equalizer, bass, treble, hoog, laag, klank',steps:[od,'Choose Audio, then Equalizer. Switch it on.','Choose a band and set the gain.'],c:['o','up','down'],go:'eq',p:56},
 {n:'Match it to your earphones',say:'impedance drive, low Z, high Z, vervorming, distortion, oortjes',steps:[od,'Choose Audio, then Impedance Drive. Auto Z finds it by itself.'],c:['hp','o'],go:'imp',p:[56,57]},
 {n:'Listen to every mix with one bodypack',say:'CueMode, engineer, cue list, meerdere mixen, monitor technicus',steps:[od,'Choose Utilities, then CueMode. Confirm to unlink.','Press O, choose ADD and sync with a transmitter. Do this for each one.','Go through the list with the arrows. Press O to use a cue.'],c:['o','up','down','ir'],go:'cue',p:[60,61]},
 {n:'Lock the menus or the power switch',say:'vergrendelen, slot, lock',steps:[od,'Choose Utilities, then Locks.','Choose Power, Menu or All and press O.'],c:['o'],go:'locks',p:[54,57]},
 {n:'Unlock the menus',say:'ontgrendelen, unlock, lock icon flashes',steps:['Press O twice.','Choose None and press O.'],c:['o'],go:'locks',p:54},
 {n:'Unlink the bodypack',say:'ontkoppelen, unlink, not linked',steps:[od,'Choose Utilities, then Link Info.','Choose Unlink? and confirm.'],c:['o'],go:'link',p:57},
 {n:'Change or charge the battery',say:'accu, batterij, opladen, laden, vervangen, AAA',steps:['Press both latches and open the door.','Pull the tab at the bottom of the battery up.','Put the new battery in, contacts first, and press the tab down.','Or put the whole bodypack in the charger.'],c:['latch','batt','chg'],go:'batt',p:[14,59]},
 {n:'See how healthy the battery is',say:'cycle count, health, battery life, accu status',steps:[od,'Choose Utilities, then Battery.'],c:['o','batt'],go:'batt',p:[58,59]},
 {n:'Save the battery',say:'standby, power save, auto off, energie',steps:[od,'Choose Utilities, then Power Save, or use Standby for a break.'],c:['o'],go:'psave',p:[57,58]},
 {n:'Control it from a distance',say:'ShowLink, remote, access point, op afstand',steps:['Set the same ShowLink network ID as the access point in SL Net ID (Client).','Test the reach with ShowLink Test.'],c:['o'],go:'slid',p:[31,32,57]},
 {n:'Fix sound that drops out',say:'hapert, uitval, dropouts, Q meter, storing',steps:['Look at Q on the display. Three or more is good.','Keep the bodypack away from metal and in sight of the transmitter antenna.','Use another frequency.'],c:['lcd','ant'],go:'scan',p:22},
 {n:'Go back to the factory settings',say:'reset, fabrieksinstellingen, default',steps:[od,'Choose Utilities, then Reset All.'],c:['o'],go:'reset',p:58}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Use the four buttons, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[tab('Radio',['freq','now','recall','band','tmode','sq','pad','antn'],55),tab('Audio',['mode','eq','vlock','vlim','gain','lim','imp'],56),tab('CueMode',['cue','cadd','crep','cdel','call','cexit'],60),tab('Utilities: lock and link',['locks','link','slt','slid','ident'],57),tab('Utilities: other',['devid','batt','stby','psave','aoff','homeo','ledb','dto','reset','about'],58)]},
 modelNote:'The 3D model follows the size and drawing in the guide, and Shure’s product photos.',
 unsure:['How far the knob, sockets and antennas stick out is read from the photos.','The photos do not show the sides or the inside of the door, so they are plain here.'],
 gaps:['Copied from Shure’s pictures: the home screen, the Main menu and the words SYNC SUCCESS. The other menus use the words of the guide in our own layout.','Where the guide gives no values, the panel shows three dots.','The guide has one tip that O applies a cue, and one that O opens the CueMode menu. In the panel the first press applies it and the next one opens the menu.','Volume Limit and Impedance Drive are in the text of the guide, but not in its menu map.','The frequency range of the panel is the one on the label in Shure’s photo, 470 to 636 MHz.','Shure’s logo is left off on purpose.']})}
