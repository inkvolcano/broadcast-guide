// Shure ADX5D portable slot-in receiver: menus, practice panel, 3D model and guide. Guide of 53 pages, PDF page = printed page.
const NOV='',X5_SET={
 dev:{n:'Device Configuration',p:24,what:'Settings for the whole receiver.',it:['party','c35','disp','adv','about','reset','presets','lock','pstat']},
 party:{n:'Party Dial',p:[24,32,33],what:'Listen to two transmitters at a time and switch quickly between channel IDs.',use:'The arrows change the channel ID, O goes to the other receiver channel. It switches off encryption and frequency diversity and unlinks all transmitter slots. That stays so after you leave it.'},
 c35:{n:'3.5mm Cfg',p:25,what:'Settings of the 3.5 mm output.',it:['lvl35','lim35','out35','fds35']},
 lvl35:{n:'3.5mm Level',p:25,what:'Volume of the 3.5 mm output.',f:[{l:'Level',min:-60,max:12,v:0,u:'dB'}]},
 lim35:{n:'3.5mm Limiter',p:25,what:'Keeps the headphones from getting too loud.',f:[{l:'Limiter',min:-30,max:0,v:0,u:'dB'}]},
 out35:{n:'3.5mm Output',p:[25,39],what:'What you hear, and the type of signal.',use:'Balanced is for a line input, Stereo, Solo and Sum are for headphones.',f:[{l:'Mode',o:['Stereo Rx1/Rx2','Solo Rx1','Solo Rx2','Sum Rx1 + Rx2','Balanced Rx1','Balanced Rx2','Balanced Sum'],d:['Channel 1 left, channel 2 right. This is the factory setting.','Channel 1 on both sides.','Channel 2 on both sides.','Both channels together on both sides.','Channel 1 as a balanced mono signal.','Channel 2 as a balanced mono signal.','Both channels together as a balanced mono signal.']}]},
 fds35:{n:'3.5mm FD-S Options',p:25,what:'With frequency diversity by selection: listen before or after the receiver makes its choice.',f:[{l:'Listen',o:['Pre','Post']}]},
 disp:{n:'Display',p:25,what:'Settings of the display and lights.',it:['bri','tout','leds','dho','cho']},
 bri:{n:'Brightness',p:25,what:'Brightness of the display and lights. A darker display uses less power.',use:'Normally the light sensor does this by itself.',f:[{l:'Brightness',t:1}]},
 tout:{n:'Timeout',p:25,what:'After how long the display and lights go off.',f:[{l:'Timeout',o:['30 s','1 min','2 min','3 min','5 min'],v:'1 min'}]},
 leds:{n:'LEDs',p:25,what:'When the lights for antenna, sound and quality are on.',f:[{l:'LEDs',o:['Always On','Always Off','Follow Display'],d:['All lights work as normal.','Only the power light and the IR light still work.','The lights go on and off with the display.']}]},
 dho:{n:'Dev Home Options',p:25,what:'Chooses what the home screen of the receiver shows.',f:[{l:'Screen',t:1}]},
 cho:{n:'Ch Home Options',p:25,what:'Chooses what the home screen of a channel shows.',f:[{l:'Screen',t:1}]},
 adv:{n:'Advanced',p:25,what:'More settings.',it:['daud','drf','did','sl','acc','nb','hwid','txfw','third']},
 daud:{n:'Device Audio',p:25,what:'Type of signal on the outputs at the back.',it:['afmt','aes']},
 afmt:{n:'Audio Format',p:[25,11],what:'Analog or digital sound on the backplate.',use:'With AES3, output 1 carries the sound and analog output 2 is off.',f:[{l:'Format',o:['Analog','AES3']}]},
 aes:{n:'AES3 Rate',p:25,what:'Sample rate of the AES3 output.',f:[{l:'Rate',t:1}]},
 drf:{n:'Device RF',p:26,what:'Radio settings for both channels.',it:['band','enc','tmode','cg','tv']},
 band:{n:'RF Band',p:[26,43],what:'The frequency band of the receiver. It must match the transmitters.',f:[{l:'Band',t:1}]},
 enc:{n:'Encryption',p:26,what:'Protects the sound with AES-256.',use:'Sync the transmitters again after a change.',f:[{l:'Encryption',o:['Off','On']}]},
 tmode:{n:'Trans Mode',p:[26,34],what:'How close together the channels can be.',f:[{l:'Mode',o:['Standard','High Density'],d:['Use this when there is enough room, or for more range.','More channels fit in the same space, with 2 mW and a shorter range.']}]},
 cg:{n:'Custom Groups',p:[26,33],what:'Your own lists of frequencies.',use:'Set the group, channel and frequency. Load copies them to other receivers of the same band, Clear removes them here.',info:['Group, channel, frequency','Load','Clear']},
 tv:{n:'TV Format',p:26,what:'Width of the TV channels in your region.',f:[{l:'Format',t:1}]},
 did:{n:'Device ID',p:26,what:'Gives the receiver a name.',f:[{l:'ID',t:1}]},
 sl:{n:'ShowLink',p:[26,19],what:'Remote control of the transmitters.',it:['slm','slc','sld','sln']},
 slm:{n:'SL Mode',p:[26,19],what:'How the receiver controls the transmitters.',f:[{l:'Mode',o:['Direct','Network','Off'],d:['Controls up to 16 ADX transmitters without a network. This is the factory setting.','Works through an AD610 access point, with Wireless Workbench. The receiver restarts.','Saves battery and leaves the 2.4 GHz band alone.']}]},
 slc:{n:'SL Current Channel',p:26,what:'Shows the ShowLink channel in use.',info:[]},
 sld:{n:'SL Direct Cfg',p:[26,20],what:'Settings for the Direct mode.',it:['slsel','slman','slmask','slcap']},
 slsel:{n:'SL Ch Selection',p:[26,20],what:'Who chooses the ShowLink channel.',f:[{l:'Selection',o:['Automatic','Manual']}]},
 slman:{n:'SL Ch (Manual)',p:26,what:'The ShowLink channel you choose yourself.',f:[{l:'Channel',t:1}]},
 slmask:{n:'SL Ch Mask (Auto)',p:[20,27],what:'Which channels the receiver may choose, one by one.',f:[{l:'Each channel',o:['Use','Avoid']}]},
 slcap:{n:'SL Capacity',p:27,what:'How many devices are connected, and how many fit.',info:[]},
 sln:{n:'SL Network Cfg',p:27,what:'Settings for the Network mode.',it:['slt','slid']},
 slt:{n:'SL Test (Rx)',p:[27,22],what:'Tests the link between the receiver and the AD610.',use:'Press O and walk around with the receiver. One bar or more is enough. X stops the test.',info:['0 to 5 bars']},
 slid:{n:'SL ID (Client)',p:[27,21],what:'Must be the same as the network ID in the AD610.',f:[{l:'ID',t:1}]},
 acc:{n:'Access Ctrl',p:27,what:'Shows if a PIN protects the remote control. You set the PIN in Wireless Workbench.',info:['Status','PIN']},
 nb:{n:'Net Browse',p:27,what:'Shows all Shure devices on the network.',it:['nbm','nbf']},
 nbm:{n:'By Model',p:27,what:'Sorts the list by model.',info:[]},
 nbf:{n:'By FW Version',p:27,what:'Sorts the list by firmware version.',info:[]},
 hwid:{n:'HW Identify',p:27,what:'Shows in Wireless Workbench which receiver this is.',info:[]},
 txfw:{n:'TX FW Update',p:[27,40],what:'Copies new firmware to a transmitter.',use:'Hold the infrared windows in line and press O. Keep them in line until it is done.',info:['Progress in percent']},
 third:{n:'3rd Party Control',p:27,what:'Control by equipment of other makers. Restart the receiver after a change.',f:[{l:'Control',o:['Off','On']}]},
 about:{n:'About',p:27,what:'Details of the receiver.',info:[]},
 reset:{n:'Factory Reset',p:[27,28],what:'Clears all settings and restarts the receiver.',info:[]},
 presets:{n:'User Presets',p:28,what:'Saves all settings, up to 4 times.',it:['prr','prs','prd']},
 prr:{n:'Restore Preset',p:28,what:'Brings back a saved preset.',info:[]},
 prs:{n:'Save Preset',p:28,what:'Saves the settings of now.',info:[]},
 prd:{n:'Delete Preset',p:28,what:'Removes a preset.',info:[]},
 lock:{n:'Menu Lock',p:28,what:'Stops anyone from changing a setting by accident.',use:'Change it with the arrows. A lock appears on the display.',f:[{l:'Menu Lock',t:1}]},
 pstat:{n:'Power Status',p:[28,42],what:'Shows the voltage and which power source is in use.',use:'You can also set a warning for low voltage.',f:[{l:'Low voltage at',min:6.1,max:18,step:.1,dp:1,u:'V'}]},
 chm:{n:'Channel menu',p:29,what:'Settings of one channel.',it:['newf','radio','stop','cscan','gscan','cname','sync','cadv','stby','txd','slots','aud']},
 newf:{n:'New Freq',p:29,what:'Asks the frequency server for a new frequency.',use:'You only see this when a frequency server is set.',info:[]},
 radio:{n:'Radio',p:29,what:'Sets the group, channel and frequency by hand.',f:[{l:'G',t:1,k:0},{l:'C',t:1,k:1},{l:'MHz',t:1,k:2}]},
 stop:{n:'Stop Scan',p:29,what:'In the menu map of the guide, without an explanation.',info:[]},
 cscan:{n:'Channel Scan',p:[18,29],what:'Finds a free channel in the chosen group.',use:'Switch your transmitters off first.',steps:['Choose the group','Find Next: the nearest free channel','Find Best: the least noise']},
 gscan:{n:'Group Scan',p:[18,29],what:'Finds the group with the most free channels.',use:'Switch your transmitters off first.',steps:['Press O to scan','Number of free frequencies: press O to use them']},
 cname:{n:'Channel Name',p:29,what:'Gives the channel a name.',f:[{l:'Name',t:1}]},
 sync:{n:'Sync',p:[18,29],what:'Copies the frequency and settings to a transmitter by infrared.'},
 cadv:{n:'Advanced',p:29,what:'More settings of the channel.',it:['spec','rfl','im','fd','fdsa','irp','talk','clink','pap']},
 spec:{n:'Spectrum Scan',p:[18,30],what:'Shows all radio signals in the band.',use:'Move the cursor with the arrows.',info:['Set Zoom: up to 16 times','Save','Recall','Rescan']},
 rfl:{n:'RF Level',p:30,what:'Shows the strength of the radio signal in detail.',info:[]},
 im:{n:'Interf. Mgt',p:35,what:'What the receiver does when something disturbs the signal.',it:['det','unr','srv']},
 det:{n:'Detection Mode',p:35,what:'Who chooses a new frequency when there is interference.',f:[{l:'Mode',o:['Manual','Automatic'],d:['You choose a new frequency yourself.','The receiver changes the frequency by itself.']}]},
 unr:{n:'Unreg Tx Action',p:35,what:'What to do with a transmitter that is not in Tx Slots.',f:[{l:'Action',o:['Allow','Warn','Block'],d:['You hear it.','A warning appears.','You do not hear it.']}]},
 srv:{n:'Freq Server',p:35,what:'A Spectrum Manager on the network that gives free frequencies.',f:[{l:'Server',t:1}]},
 fd:{n:'Freq Diversity',p:[34,30],what:'Uses two frequencies for one sound channel, against dropouts.',use:'Sync the transmitters afterwards.',f:[{l:'Mode',o:['Off','Combining','Selection'],d:['Two separate channels.','For one ADX2FD microphone.','For two AD or ADX transmitters.']}]},
 fdsa:{n:'FD-S Advanced',p:[34,35],what:'Extra settings for Selection.',it:['fov','fev','fpp']},
 fov:{n:'Override/Lock To',p:34,what:'You choose the receiver channel yourself.',f:[{l:'Lock to',t:1}]},
 fev:{n:'Audio Eval',p:35,what:'Also compares the loudness of the two sounds. Leave it off with two separate microphones.',f:[{l:'Audio Eval',o:['Off','On']}]},
 fpp:{n:'Pre/Post',p:35,what:'The 3.5 mm output plays the sound from before or after the choice.',f:[{l:'Listen',o:['Pre','Post']}]},
 irp:{n:'IR Presets',p:[30,29],what:'Settings that a sync copies to the transmitter. No Change leaves a setting as it is.',f:['BP Pad','BP Offset','PO Phant Pwr','PO Pad/Boost','PO Offset','PO HPF','HH Offset','Polarity','RF Power','Locks','Mute Mode','Battery','Custom Groups'].map(l=>({l,o:['No Change']}))},
 talk:{n:'Talk Switch',p:30,what:'Where the sound goes while someone presses a talk switch.',f:[{l:'Backplate',t:1},{l:'3.5mm',t:1}]},
 clink:{n:'Channel Linking',p:[36,37],what:'Makes up to 8 channels of other receivers follow this channel.',steps:['Choose a slot, then Link','Choose a channel. Flash shows which one it is','Link and press O']},
 pap:{n:'Preferred Access Point',p:30,what:'Which AD610 the transmitters may use.',f:[{l:'ID',o:['Open'],v:'Open'},{l:'Mode',o:['N/A','Priority','Strict']}]},
 stby:{n:'Standby',p:31,what:'Puts a channel that you do not use to sleep, to save power.',info:[]},
 txd:{n:'Tx Details',p:31,what:'Details of the transmitter.',info:[]},
 slots:{n:'Tx Slots',p:[31,32],what:'Room for 8 transmitters per channel.',use:'Choose a slot and press O.',it:['tset','tsync','tun','tfl','tact','tsl']},
 tset:{n:'Settings',p:29,what:'In the menu map of the guide, without an explanation.',info:[]},
 tsync:{n:'Sync',p:[31,32],what:'Puts a transmitter in the slot. A transmitter that was there goes out.'},
 tun:{n:'Unlink',p:31,what:'Takes the transmitter out of the slot.',info:[]},
 tfl:{n:'Flash',p:31,what:'Makes the display of the transmitter flash, so you can find it.',info:[]},
 tact:{n:'Activate',p:31,what:'Mutes the radio signal of all other slots.',info:[]},
 tsl:{n:'SL Test',p:[31,22],what:'Tests how far the remote control reaches.',use:'Press O and walk around with the transmitter. One bar or more is enough. X stops the test.',info:['0 to 5 bars']},
 aud:{n:'Audio',p:31,what:'Loudness, mute and test tone.',it:['gain','tone']},
 gain:{n:'Gain / Mute',p:[31,46],what:'Loudness of the channel, or no sound at all.',use:'Turn the gain down if the red light comes on often.',f:[{l:'Gain',min:-18,max:42,v:0,u:'dB',sg:1},{l:'Output',o:['On','Mute']}]},
 tone:{n:'Tone Generator',p:31,what:'A test tone. Set the level to Off to stop it.',f:[{l:'Level',o:['Off']},{l:'Frequency',t:1}]},
 short:{n:'Shortcut Menu',p:[23,24],what:'Opens when you hold X.',it:['soff','sswi','lvl35','shome','lock','srx1','srx2']},
 soff:{n:'Power Off?',p:23,what:'Switches the receiver off.'},
 sswi:{n:'Switch Channels',p:23,what:'Goes to the other channel. Only there when you came from a channel menu.'},
 shome:{n:'Home',p:23,what:'Opens the home screen.'},
 srx1:{n:'Rx1 Sync',p:23,what:'Syncs a transmitter with channel 1.'},
 srx2:{n:'Rx2 Sync',p:24,what:'Syncs a transmitter with channel 2.'}
};
const X5F=[['1','1','606.425'],['1','2','606.875']];
class X5Sim extends MenuSim{
 constructor(){super({n:2,multi:1,SET:X5_SET,hello:'The home screen. The arrows go to channel 1 and 2. Press O for the menus, or hold X for the shortcuts.',press:(S,a)=>S.key(a),txsay:S=>S.txsay(),
  enter:(S,id)=>{S.st=0;if(id=='gain'){S.vals.gain0=S.gains[S.ch-1];S.vals.gain1=S.mute[S.ch-1]?'Mute':'On'}if(id=='party')Object.assign(S.vals,{enc0:'Off',fd0:'Off',unr0:'Allow'})},
  saved:(S,id)=>{if(id=='gain'){S.gains[S.ch-1]=S.vals.gain0;S.mute[S.ch-1]=+(S.vals.gain1=='Mute')}if(id=='enc'){S.lk=[0,0];S.say='Saved. Sync the transmitters again, or you hear nothing.'}if(id=='slm')S.say='Saved. The receiver restarts to use the new mode.'}}); 
  Object.assign(this,{st:0,tx:0,lk:[1,0],pd:[1,2],ps:0,from:0})}
 txsay(){return this.tx?(this.lk[0]?'The transmitter of channel 1 is on. The blue lights show its signal.':'The transmitter is on, but it needs a sync first.'):'The transmitter is off.'}
 open(go){if(go=='pair1'||go=='pair2'){this.startSync(+go[4]);return}super.open(go);const r=this.chain(go)[0];if(go!='home'&&X5_SET[go]){if(r=='chm')this.ch=this.ch||1;else this.ch=0;if(go=='sync'||go=='tsync'||/^srx/.test(go))this.startSync(go=='srx2'?2:this.ch||1)}}
 startSync(c){this.on=1;this.path=[];this.ch=c;this.ir=1;this.say=`Channel ${c}: hold the infrared window of the transmitter in line with the red window.`}
 press(a){if(a=='power'||a=='hold'){this.ir=0;if(!this.on)return super.press('power');if(a=='power')return super.press('power');this.from=this.path.length?this.ch:0;this.path=[];this.old=null;this.enter('short');return}super.press(a)}
 push(){const s=this.S,id=s.it?s.it[this.cur]:0;
  if(id=='soff')return super.press('power');if(id=='sswi'){if(!this.from){this.say='This only works when you open the shortcuts from a channel menu.';return}this.ch=3-this.from;this.path=['chm'];this.cur=0;this.say='Now you are in the menu of channel '+this.ch+'.';return}
  if(id=='shome'){this.path=[];this.ch=0;this.say=this.c.hello;return}if(id=='srx1'||id=='srx2')return this.startSync(+id[3]);if(id=='sync'||id=='tsync')return this.startSync(this.ch||1);
  if(s.steps){if(++this.st>=s.steps.length){this.ev['scan:'+this.id]=1;this.path=[];this.st=0;this.say='Done. Sync your transmitter to give it the new frequency.'}else this.say=s.steps[this.st]+'.';return}
  if(this.ed)return this.save();super.push();if(this.ed)this.say=`The arrows change ${s.f[this.cur].l}. O saves, X cancels.`;else if(s.f?.[this.cur]?.t)this.say='You choose this with the arrows. The practice panel leaves it empty, because the guide does not list the values.'}
 key(k){if(k=='near'){if(!this.ir){this.say='Choose Sync in a channel menu first.';return 1}const c=this.ch;this.ir=0;this.lk[c-1]=1;this.tx=1;this.ev.sync=c;this.say=`Success. The transmitter now has the frequency of channel ${c}.`;return 1}
  if(k=='level'){this.lvl=(this.lvl+1)%4;this.say=['No sound.','The green light: the sound comes in.','The yellow light: the sound gets loud.','The red light: too loud. Turn the gain down if this happens often.'][this.lvl];return 1}
  if(this.ir&&k!='exit')return 1;const pa=this.id=='party';
  if(k=='enter'){if(pa){this.ps^=1;this.ev.pswap=1;return 1}if(this.path.length)this.push();else this.enter(this.ch?'chm':'dev');return 1}
  if(k=='up'||k=='down'){const d=k=='up'?1:-1;if(pa){this.pd[this.ps]=Math.max(1,Math.min(16,this.pd[this.ps]+d));this.ev.pd=1;this.say='The change works at once. You do not have to confirm it.';return 1}
   if(!this.path.length){this.ch=(this.ch-d+3)%3;this.say=this.ch?`The home screen of channel ${this.ch}. Press O for its menu.`:this.c.hello;return 1}
   if(this.S.steps||this.S.info)return 1;this.turn(this.ed&&this.S.f[this.cur].min!=null?d:-d);return 1}
  return 0}
 draw(g,W,H){const bg='#050608',fg='#bfe4f5',R=(x,y,w,h)=>g.fillRect(x,y,w,h);g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;const q={bg,fg},c=this.card,card=(a,b,d,o)=>c.call(this,a,b,d,{...q,foot:`Words from the guide, p. ${o.p}. It shows no picture.`,...o});
  if(this.ir)return card(g,W,H,{t:`Rx${this.ch} Sync`,p:18,lines:['Align the IR windows']});
  if(this.path.length&&this.id!='party'){const s=this.S;if(s.steps)return card(g,W,H,{t:s.n,p:[].concat(s.p)[0],lines:s.steps,cur:this.st,sel:1});this.card=card;this.drawMenu(g,W,H);delete this.card;return}
  // home screens: Shure's photo and the pictures on p. 24, 28 and 32, on a grid of 128 x 64
  g.save();g.scale(W/128,H/64);g.fillStyle=fg;const t=(s,x,y,w=.78,h=1)=>PIX(g,s,x,y,1,{w,h}),box=(x,y,w,h,l=.7)=>{R(x,y,w,l);R(x,y+h-l,w,l);R(x,y,l,h);R(x+w-l,y,l,h)},b2=(s,x,y,w=1.05,h=1.45)=>{t(s,x,y,w,h);t(s,x+.55,y,w,h)};
  const ab=(x,y,n)=>{t('A',x,y,.82,.95);t('B',x+5.8,y,.82,.95);for(const i of [0,1]){box(x+.6+i*5.2,y+9,3.6,17);if(this.tx&&this.lk[n]&&!this.ir)R(x+1.7+i*5.2,y+14,1.4,11)}},key=(x,y)=>{box(x,y,3.4,3.4);R(x+3.4,y+1.3,5,.8);R(x+6,y+2,.8,1.5);R(x+7.6,y+2,.8,1.5)};
  if(this.id=='party'){b2('Party Dial',29,5,1.05,1.4);R(8,18.4,112,.8);for(const [n,x] of [['1',0],['2',117]]){t(n,x+3.6,5.4,.8,1);R(x,3.4,11,.7);R(x,14,11,.7);R(n=='1'?10.4:117,3.4,.7,11)}
   [['[ADX2]',24,'5:10'],['[ADHH1]',71,'8:15']].forEach(([a,x,v],i)=>{t(a,x,21.5,.85,.95);t('G:U1',x+5,30,.85,.95);t('C:',x+5,38.5,.85,.95);const m=String(this.pd[i]).padStart(2,'0');if(this.ps==i){R(x+14.6,37.8,10.8,8.4);g.fillStyle=bg}t(m,x+15.4,38.5,.85,.95);g.fillStyle=fg;box(x,48.5,31,12.5);R(x+31,52,1.4,5.5);t(v,x+7,51.3,.95,1);const bx=i?118:4;box(bx,24,4,30)});g.restore();return}
  if(!this.ch){b2('1',5,3.4);b2('2',115.4,3.4);R(18,1.5,.7,14);R(110,1.5,.7,14);R(18,15,92.7,.7);t(this.vals.tmode0=='Standard'?'STD':'HD',56.5,5.2);if(this.vals.enc0=='On')key(76,6.4);ab(2,17.6,0);ab(115,17.6,1);[0,1].forEach(i=>{const x=i?68.6:20.4;t('Channel'+(i+1),x,21);t(X5F[i][2],x+(i?1:1),32.6,.84,1);if(this.mute[i])t('Mute',x+8,44)});g.restore();return}
  const n=this.ch-1,x=n?8:26,z=X5F[n];R(n?111:0,4.6,17,.7);R(n?111:0,16,17,.7);R(n?111:16.3,4.6,.7,12);t(String(this.ch),n?114.6:8,7,.95,1);b2('Channel'+this.ch,x,4,1.1,1.45);b2(z[2],x+8,20.5,1.15,1.5);ab(n?112:4,23,n);t('G:',x-1,38);b2(z[0],x+7,36.6,.95,1.3);t('C:',x+21,38);b2(z[1],x+29,36.6,.95,1.3);
  if(this.mute[n])b2('Mute',x+49,48.6,.95,1.25);else{const v=this.gains[n];t((v<0?'-':'+'),x+45,51,.8,1);b2(String(Math.abs(v)),x+51,48.6,1.05,1.4);t('dB',x+65,51,.8,1)}if(this.vals.enc0=='On')key(x+62,38);g.restore()}
 lights(){const o=this.on,on=o&&this.tx,h=this.vals.leds0!='Always Off',L={pwr:o?'g':'r',ir:this.ir&&this.ch?'':''};for(const c of [1,2]){const a=on&&this.lk[c-1]&&h;L['a'+c]=L['b'+c]=a?'b':'';L['q'+c]=a?'w':'';['g','y','r'].forEach((x,i)=>L['s'+c+x]=a&&!this.mute[c-1]&&this.lvl>i?x:'')}return{led:L,btn:{}}}
}
const X5_PANEL=bt=>`<div class="r"><div class="g"><b>Power</b><div class="r">${bt('exit','X','Exit')+bt('enter','O','Enter')}</div></div><div class="g"><b>&nbsp;</b><div class="r">${bt('down','▼','Down')+bt('up','▲','Up')}</div></div></div><div class="leds"><span><i data-l="a1"></i><i data-l="b1"></i>Antennas, channel 1</span><span><i data-l="s1g"></i><i data-l="s1y"></i><i data-l="s1r"></i>Sound, channel 1</span><span><i data-l="pwr"></i>Power</span></div>`;
const X5_EXTRA=S=>[['hold',S.on?'Hold X (shortcuts)':'Hold X (switch on)',!S.on],['tx',S.tx?'Switch the transmitter off':'Switch the transmitter on',!!S.tx],['near','Hold a transmitter in front of the IR window'],['level','Change the sound level']];
const X5_TASKS=[
 {n:'Sync a transmitter',p:18,s:[['Go to the home screen of channel 1 with an arrow.',S=>S.ch==1&&!S.path.length||S.id=='chm'],['Press O and choose Sync.',S=>S.ir==1],['Hold the transmitter in front of the red window (button below the display).',S=>!!S.ev.sync]]},
 {n:'Find a free frequency',p:18,s:[['Open the menu of a channel.',S=>S.id=='chm'],['Choose Group Scan.',S=>S.id=='gscan'],['Press O to scan, and O again to use the result.',S=>!!S.ev['scan:gscan']]]},
 {n:'Hear only channel 1 in the headphones',p:39,s:[['Go to 3.5mm Cfg, then 3.5mm Output.',S=>S.id=='out35'],['Choose Solo Rx1 and press O.',S=>S.vals.out350=='Solo Rx1'&&!!S.ev['save:out35']]]},
 {n:'Mute channel 1',p:31,s:[['In the menu of channel 1, choose Audio, then Gain / Mute.',S=>S.id=='gain'&&S.ch==1],['Set Output to Mute and press O.',S=>!!S.mute[0]]]},
 {n:'Switch off with the shortcut menu',p:23,s:[['Hold X (button below the display).',S=>S.id=='short'],['Choose Power Off? and press O.',S=>!S.on]]},
 {n:'Switch transmitters with Party Dial',p:32,s:[['In the device menu, choose Party Dial.',S=>S.id=='party'],['Change the channel ID with the arrows.',S=>!!S.ev.pd],['Press O to go to the other channel.',S=>!!S.ev.pswap]]}];
// ---------- 3D model, millimetres. Size: guide p. 47. Proportions: drawings on p. 7, 10, 12 and 48, and Shure's product photos.
const build=k=>{
 const s=.075,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,G=()=>new T.Group,INK='#e6e9ea',part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q}),root=k.group(null,0,0,0);
 const blk=P.paint('#17181a',.6),gloss=P.dk('#070809',.22),silver=P.paint('#75787a',.55),sm=k.mat('#7f8284',{metalness:.85,roughness:.3}),steel=k.mat('#86898c',{metalness:.85,roughness:.35});
 const W=88,H=29,PD=23.6,BL=84.4,BW=66,BH=17.7,Z0=54,BY=3.6;
 // front plate, with open slots for the mounting screws
 const plate=(()=>{const a=W/2,b=H/2,r=3.4,q=[],arc=(x,y,f,t,R=r)=>{for(let i=0;i<=8;i++){const w=(f+(t-f)*i/8)*Math.PI/180;q.push([x+R*Math.cos(w),y+R*Math.sin(w)])}},n=(d)=>{const c=40.6*d;for(let i=0;i<=12;i++){const w=(d>0?-90-i*15:90-i*15)*Math.PI/180;q.push([c+3*Math.cos(w),3*Math.sin(w)])}};q.push([a,-b+r]);q.push([a,-3]);n(1);q.push([a,3]);arc(a-r,b-r,0,90);arc(-a+r,b-r,90,180);q.push([-a,3]);n(-1);q.push([-a,-3]);arc(-a+r,-b+r,180,270);arc(a-r,-b+r,270,360);return q})();
 put(root,pl(plate,PD,blk,.45),0,0,Z0-PD);
 const F=k.face(root,'left',0,0,u(Z0)),Z=.02,lab=(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:400,...c}),x,y,.36);
 for(const q of [-1,1]){const g=G(),c=P.screw(2.3,1.6,'#35383b');g.add(c);part('mscr',put(F,g,q*40.6,0,-6),{zoom:3})}
 put(F,rb(67.2,25.9,.3,3.4,gloss,.12),-.2,.4,Z);for(const x of [-16.8,17.2])put(F,P.flat(bx(.35,25.6,.04,P.ink('#6b7073'))),x,.4,.33);
 {const S0=new X5Sim,scr=k.screen(u(29.6),u(14.8),1024,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;Object.assign(S0,r)}S0.draw(c,CW,CH);P.setLights(S0.lights())}),g=G();put(g,rb(30.4,15.6,.05,.4,P.dk('#020203',.3)),0,0,0);put(g,scr,0,0,.08);part('lcd',put(F,g,.4,2.9,.3),{zoom:3.4})}
 {const a=P.text('ADX',{h:2.9,color:INK,w:400}),b=P.text('5D',{h:2.9,color:INK,w:700});put(F,a,-2.7,-9.4,.36);put(F,b,4.2,-9.4,.36)}
 const lamps=(id,L)=>{const g=G();let x0=0,y0=0;L.forEach(q=>{x0+=q[0]/L.length;y0+=q[1]/L.length});L.forEach(([x,y,n])=>put(g,P.lamp(.62,S=>S.led?.[n]||''),x-x0,y-y0,0));part(id,put(F,g,x0,y0,.3),{zoom:3.4})};
 for(const [c,x1,x2,x3] of [[1,-31.2,-25.8,-20.3],[2,19.8,25.1,30.5]]){lamps('ant'+c,[[x1,8.95,'a'+c],[x2,8.95,'b'+c]]);lamps('aul'+c,[[x1,3.05,'s'+c+'r'],[x1,.1,'s'+c+'y'],[x1,-2.85,'s'+c+'g']]);lamps('qual'+c,[8.95,5.95,3.05,.1,-2.85].map(y=>[x3,y,'q'+c]))}
 lamps('irl',[[25.1,5.9,'ir']]);part('als',put(F,rb(2.5,4.5,.1,1.2,P.dk('#8b8f91',.4)),-25.8,-1.4,.31),{zoom:3});part('ir',put(F,rb(2.1,7,.1,1,P.dk('#5c0f14',.22)),25.1,0,.31),{zoom:3});
 {const key=(id,x,t)=>{const g=G();g.add(cy(3.1,.1,HOLE,{seg:40}));put(g,cy(2.6,1.1,P.dk('#1a1b1d',.5),{top:2.45,seg:40}),0,0,.05);const b=(x,y,l,r)=>{const o=P.flat(bx(.34,l,.04,P.ink(INK)));o.rotation.z=r;put(g,o,x,y,1.17)};if(t=='x'){b(0,0,3.1,.8);b(0,0,3.1,-.8)}else if(t=='o'){const o=P.flat(k.mesh(new T.RingGeometry(u(1),u(1.34),32),P.ink(INK)));put(g,o,0,0,1.18)}else for(const q of [-1,1])b(q*.72,0,1.9,q*t*.95);part(id,put(F,g,x,-8.5,.3),{press:.02,zoom:3})};key('exit',-29.7,'x');key('enter',-22,'o');key('down',21.7,-1);key('up',28.9,1)}
 lab('POWER',-29.6,-12.1,1.15);part('pwr',put(F,P.lamp(.6,L=>L.led?.pwr||'','#23402b'),41,-8.8,.3),{zoom:3});
 // SMA sockets, whips and ShowLink aerial
 const sma=()=>{const g=G();g.add(cy(4.6,.7,sm,{seg:40}));put(g,cy(4.35,2,sm,{seg:6}),0,0,.7);put(g,rg(3.05,2.1,7.6,sm),0,0,2.7);for(let i=0;i<7;i++)put(g,rg(3.2,2.9,.36,sm),0,0,5.2+i*.72);put(g,cy(2.15,5.6,P.dk('#d9d4c8',.6),{seg:28}),0,0,2.7);put(g,cy(.5,.1,GOLD,{seg:16}),0,0,8.4);return g};
 part('smaA',put(F,sma(),-39.8,9.9,.3),{zoom:3.4});part('smaB',put(F,sma(),39.8,9.9,.3),{zoom:3.4});part('smaS',put(F,sma(),-39.8,-9.7,.3),{zoom:3.4});
 {const A=G(),rub=P.dk('#141517',.7);for(const q of [-1,1]){const g=G();put(g,cy(4.3,4.4,sm,{seg:24}),0,0,0);for(let i=0;i<20;i++){const b=bx(.4,.5,3.4,NI2);const w=i/20*6.283;b.rotation.z=w;put(g,b,Math.cos(w)*4.2,Math.sin(w)*4.2,2.2)}put(g,cy(3.5,3,sm,{seg:32}),0,0,4.4);const b=k.mesh(new T.SphereGeometry(u(3.5),28,18),sm);put(g,b,0,0,7.6);const h=G();h.rotation.x=-Math.PI/2;const w=G();w.rotation.z=-q*.64;w.add(h);put(g,w,0,0,7.6);put(h,cy(2.3,6,sm,{seg:28}),0,0,2);put(h,cy(4,7.5,rub,{top:3.6,seg:28}),0,0,6);for(let i=0;i<4;i++)put(h,cy(3.3-i*.2,1.6,rub,{seg:28}),0,0,14.2+i*2.6);put(h,cy(2.4,11,rub,{top:1.9,seg:24}),0,0,13.5);put(h,cy(1.25,82,P.dk('#101113',.5),{seg:18}),0,0,24);put(h,cy(2.3,10,P.paint('#e6e8e9',.6),{seg:24}),0,0,103);const t=k.mesh(new T.SphereGeometry(u(2.3),20,12),P.paint('#e6e8e9',.6));put(h,t,0,0,113);part(q<0?'smaA':'smaB',put(A,g,q*39.8,9.9,3.2),{zoom:8})}
  {const g=G();put(g,cy(4.3,4.2,k.mat('#8f7a45',{metalness:.85,roughness:.35}),{seg:6}),0,0,0);const h=G();h.rotation.x=.75;put(g,h,0,0,3.4);put(h,cy(3.9,9,rub,{seg:32}),0,0,0);const t=k.mesh(new T.SphereGeometry(u(3.9),28,16),rub);put(h,t,0,0,9);part('smaS',put(A,g,-39.8,-9.7,3.2),{zoom:4})}
  put(F,A,0,0,0);k.extra('ant',A)}
 // body, seams, screw holes and label
 {const b=rb(BW,BH,BL,1.8,silver,.3);put(root,b,0,BY,Z0-PD-BL);const zs=Z0-PD-BL+13.6;for(const [w,h,x,y] of [[BW+.06,.3,0,BY+BH/2],[BW+.06,.3,0,BY-BH/2]]){const o=bx(w-3,.12,.35,HOLE);put(root,o,x,y,zs)}for(const q of [-1,1])put(root,bx(.12,BH-3,.35,HOLE),q*BW/2,BY,zs)}
 const B=k.face(root,'bottom',0,u(-H/2),u(Z0-PD/2)),BB=k.face(root,'bottom',0,u(BY-BH/2),0),TT=k.face(root,'top',0,u(BY+BH/2),0),TP=k.face(root,'top',0,u(H/2),0);
 const hole=(f,x,z,r=1.6)=>{const g=G();g.add(cy(r,.06,NI2,{seg:28}));put(g,cy(r*.62,.05,HOLE,{seg:24}),0,0,.04);put(f,g,x,z,.02)},zz=d=>Z0-PD-d;
 for(const q of [-1,1]){hole(BB,q*30.6,zz(2.4));hole(BB,q*30.6,zz(63.7));hole(TT,q*31,zz(49.5));hole(TT,q*31,zz(80))}
 {const g=G(),t=(s,x,y,h,w=600)=>put(g,P.text(s,{h,color:'#1b1c1e',w}),x,y,.12);g.add(rb(50,29,.08,1.4,P.paint('#e9ebec',.7)));t('MODEL: ADX5D',-13.6,12,1.3);t('FREQ: 470 - 636 MHz',-10.8,9.9,1.3);part('label',put(BB,g,0,zz(43.5),.02),{zoom:5})}
 {const y=-Z0+1.7;const t=(s,x,h,w=400)=>put(TP,P.text(s,{h,color:INK,w}),x,-y,.05);t('A',-39.2,1.2);t('RX 1',-24.7,1.2,500);t('SHURE',0,1.7,700);t('RX 2',26,1.2,500);t('B',39.6,1.2)}
 // underside of the front plate
 put(B,P.text('ShowLink',{h:1.9,color:INK,w:400}),-34.8,PD/2-3.1,.05);
 {const r=P.dk('#1d1e20',.8),r2=P.dk('#121315',.75);for(const y of [7.2,-7.2])put(B,rb(41,1.3,1.3,.5,r,.2),0,-.6+y,0);put(B,bx(1.6,13,.4,r2),0,-.6,.3);const c=(id,x,f)=>{const g=G();g.add(rb(19.4,12.8,1,.4,r,.15));f(g);part(id,put(B,g,x,-.6,0),{zoom:3.4})};
  c('usb',-10.4,g=>{const i=P.dk('#060607',.4);put(g,cy(1,.1,i,{seg:24}),-4,0,1);put(g,bx(8,.4,.1,i),0,0,1.03);put(g,pl([[4,-.8],[5.4,0],[4,.8]],.1,i),0,0,1);for(const q of [-1,1]){const b=bx(2.3,.35,.1,i);b.rotation.z=q*.9;put(g,b,-1.4+(q<0?1.6:0),q*.9,1.03);put(g,bx(1.7,.35,.1,i),.3+(q<0?1.6:0),q*1.75,1.03)}put(g,cy(.6,.1,i,{seg:20}),1.3,1.75,1);put(g,bx(1.1,1.1,.1,i),3,-1.75,1.03)});
  c('hp',10.4,g=>{const i=P.dk('#060607',.4),a=[];put(g,k.mesh(new T.RingGeometry(u(2.7),u(3.2),32,1,0,Math.PI),i),0,-.2,1.04);for(const q of [-1,1]){put(g,bx(.5,1.6,.1,i),q*2.95,-1,1.03);put(g,bx(1.3,2.2,.1,i),q*2,-1.4,1.03)}});
  for(const q of [-1,1]){const g=G();g.add(cy(3.1,.12,HOLE,{seg:36}));put(g,cy(2.8,1,k.mat('#26282a',{metalness:.6,roughness:.35}),{top:2.1,seg:36}),0,0,.05);put(g,cy(1.2,.1,HOLE,{seg:6}),0,0,1.05);put(B,g,q*27.1,-.6,0)}}
 // rear: tray with connector, or the TA3 backplate
 const R=k.face(root,'right',0,u(BY),u(zz(BL)));
 {const g=G(),M=(x,y)=>[-(x-815)/15,(1649-y)/15];put(g,P.holed(P.rr(BW-.4,BH-.4,1.6),[P.rr(BW-4,BH-3.4,.8)],.5,silver,.1),0,0,0);put(g,rb(BW-4,BH-3.4,.1,.8,P.paint('#5c5f61',.8)),0,0,.02);put(g,rb(47,9.8,.06,.6,P.paint('#797c7e',.8)),0,0,.12);
  for(const q of [-1,1]){put(g,cy(2.25,.08,HOLE,{seg:32}),q*25.2,3.1,.14);const h=G();h.add(cy(2.3,.12,steel,{seg:28}));put(h,cy(1.35,.05,HOLE,{seg:28}),0,0,.12);part('bhole',put(g,h,q*27.2,-2.7,.14),{zoom:3.4})}
  const c=G();c.add(rb(23.6,7.6,.5,.7,P.dk('#0d0e10',.5),.1));put(c,rb(20,4.6,.1,.3,P.dk('#c9cbc8',.6)),0,.5,.5);put(c,rb(17.4,2.9,1,.7,P.dk('#0f1012',.5),.1),0,.6,.6);for(const q of [-1,1])for(let i=0;i<30;i++)put(c,bx(.22,.75,.2,GOLD),-6.3+i*.434,.6+q*1.75,.72);part('rcon',put(g,c,0,0,.12),{zoom:4});put(R,g,0,0,0);k.extra('bp',g,true)}
 {const g=G(),m=P.paint('#17181a',.6);put(g,rb(BW,BH,13,1.4,m,.4),0,0,-.1);const N=G();N.position.z=u(12.9);g.add(N);const X=x=>(x-426.5)/9.02,Y=y=>(968-y)/9.02;
  for(const x of [158,695]){const h=G();h.add(cy(2.5,.08,HOLE,{seg:30}));put(h,P.screw(2,.7,'#56595c'),0,0,.05);part('bscr',put(N,h,X(x),Y(994),0),{zoom:3.4})}
  {const c=G();c.add(rb(6.8,16,.1,1,HOLE));put(c,rb(4.6,13.2,1.2,.9,P.dk('#1e2022',.6),.2),0,0,0);for(const y of [930,955,980,1005])put(c,bx(3.4,.75,.6,GOLD),0,Y(y),1.2);part('sledc',put(N,c,X(229),0,0),{zoom:3.4})}
  const ta=(id,x,t)=>{const c=G();c.add(rg(5.6,4.4,1.4,steel));put(c,rg(5,4.2,.6,steel),0,0,1.4);put(c,cy(4.3,.1,P.dk('#0c0d0e',.6),{seg:36}));put(c,bx(1.8,1,1.6,steel),0,4,.1);for(const [a,b] of [[-1.5,.75],[1.5,.75],[0,-1.8]])put(c,cy(.6,1.8,GOLD,{seg:16,top:.4}),a,b,.1);part(id,put(N,c,X(x),Y(966),0),{zoom:3.4});put(N,P.text(t,{h:1.6,color:INK,w:400}),X(x),Y(1031),.06)};ta('o2',345,'output 2');ta('o1',475,'output 1');
  {const c=G();c.add(cy(6,.1,HOLE,{seg:40}));put(c,rg(5.6,3.9,2,steel),0,0,.05);put(c,cy(3.95,1.2,P.dk('#0c0d0e',.6),{seg:36}));for(const a of [-1.2,1.2])for(const b of [-1.2,1.2])put(c,cy(.4,.08,GOLD,{seg:14}),a,b,1.2);part('pin',put(N,c,X(613),Y(966),0),{zoom:3.4});put(N,P.text('power',{h:1.6,color:INK,w:400}),X(613),Y(1031),.06)}
  put(R,g,0,0,0);k.extra('bp',g)}
 P.backlight(root);P.setLights(new X5Sim().lights())};
// ---------- guide
function X5_GUIDE(){
const S=X5_SET,url='https://pubs.shure.com/view/guide/ADX5D/en-US.pdf',B=['up','down','enter'],dm='On the home screen, press O.',cm='Go to channel 1 or 2 with an arrow and press O.',bp={x:'bp',go2:0};
const C=(c,x)=>[
 {id:'ant'+c,n:`Antenna lights, channel ${c}`,g:'rx'+c,what:'One light for antenna A and one for B. You only hear sound when one of them is blue.',pos:[['Blue','Good signal from the transmitter'],['Red','Interference'],['Off','No signal']],p:8,...(c==1?{try:[['Transmitter on or off','tx']]}:{}),k:'RF LED signal diversity'},
 {id:'aul'+c,n:`Sound lights, channel ${c}`,g:'rx'+c,what:'Green, yellow and red show how loud the sound is.',use:'Turn the gain down when red comes on often.',p:[8,31],...(c==1?{try:[['Change the level','level']]}:{}),go:'gain',k:'audio level meter LED'},
 {id:'qual'+c,n:`Quality lights, channel ${c}`,g:'rx'+c,what:'Five lights: a clean radio signal. Fewer lights warn you early, so you can choose another frequency.',p:8,go:'cscan',k:'channel quality noise LED'}];
const controls=[
{id:'lcd',n:'Display',g:'ctl',what:'Shows both channels: name, frequency, signal of antennas A and B, and the menus.',use:'Press any button to wake it.',pos:[['STD or HD','Standard or High Density mode'],['Key','Encryption is on'],['Lock','The menu is locked'],['Box with a cross','The radio signal of the transmitter is muted']],p:[8,23,24],k:'screen OLED'},
{id:'exit',n:'X button (exit and power)',label:'X POWER',g:'ctl',what:'Goes back one screen. Hold it for the shortcuts, where you can switch off.',use:'Is the receiver off? Hold it to switch on.',p:[8,23],try:[['Press','exit'],['Hold','hold']],k:'power aan uit back'},
{id:'enter',n:'O button (enter)',label:'O',g:'ctl',what:'Opens a menu and saves a change.',p:8,try:[['Press','enter']]},
{id:'down',n:'Down button',g:'ctl',what:'Goes through the home screens, menus and values.',p:[8,22],try:[['Press','down']]},
{id:'up',n:'Up button',g:'ctl',what:'Goes through the home screens, menus and values.',p:[8,22],try:[['Press','up']]},
{id:'ir',n:'Infrared window',g:'ctl',what:'Sends the frequency and settings to a transmitter.',use:'Hold the window of the transmitter in line with it during a sync.',p:[8,18],try:[['Hold a transmitter here','near']],go:'pair1',k:'IR sync pair koppelen'},
{id:'irl',n:'Infrared light',g:'ctl',what:'Red when the windows are in line.',p:[8,18],k:'IR sync LED'},
{id:'als',n:'Light sensor',g:'ctl',what:'Measures the light around you and adjusts the brightness of the display.',p:[8,25],go:'bri'},
{id:'pwr',n:'Power light',g:'ctl',what:'Shows if the receiver has power.',pos:[['Green','On'],['Red','Off'],['Dark','No power supply']],p:8,try:[['On or off','power']],k:'LED'},
...C(1),...C(2),
{id:'smaA',n:'Antenna A',label:'A',g:'con',what:'Connector for the first antenna.',use:'Point the antennas at 45 degrees.',spec:[['Connector','SMA, 50 Ω']],p:[7,10,45],k:'aerial'},
{id:'smaB',n:'Antenna B',label:'B',g:'con',what:'Connector for the second antenna.',use:'Point the antennas at 45 degrees.',spec:[['Connector','SMA, 50 Ω']],p:[7,10,45],k:'aerial'},
{id:'smaS',n:'ShowLink antenna',label:'ShowLink',g:'con',what:'For the remote control of transmitters.',spec:[['Connector','SMA, 50 Ω'],['Frequency','2.4 GHz'],['Reach','30 m']],p:[8,10,45],go:'slm',k:'2.4 GHz remote'},
{id:'mscr',n:'Mounting screws',g:'con',what:'Two screws that stay in the receiver. They fix it in other equipment.',spec:[['Thread','M2.5 x 0.45']],p:[7,8]},
{id:'usb',n:'USB-C port',g:'con',what:'Behind the rubber cover. Connect a computer to update the firmware.',warn:'It does not power the receiver.',p:[9,40,46],k:'firmware'},
{id:'hp',n:'3.5 mm output',g:'con',what:'Behind the rubber cover. For headphones, or for a line input.',use:'You choose the channel and the type of signal in the menu.',p:[9,14,39],go:'out35',k:'headphone koptelefoon jack'},
{id:'label',n:'Label',g:'con',what:'Shows the model and the frequency band. This is the band in Shure’s photo.',spec:[['Receiver','29 x 88 x 108 mm, 0.24 kg'],['Case','Aluminum']],p:[43,47],k:'band frequentie'},
{id:'o1',n:'Output 1',label:'output 1',g:'back',x:'bp',what:'Sound of channel 1, on the TA3 backplate.',use:'It can also carry AES3 digital sound. Output 2 is then off.',spec:[['Connector','TA3 (mini XLR): 1 ground, 2 sound +, 3 sound -'],['Most it can give','9 dBV']],p:[11,12,46,49],go:'afmt',k:'audio out'},
{id:'o2',n:'Output 2',label:'output 2',g:'back',x:'bp',what:'Sound of channel 2, on the TA3 backplate.',use:'Off when you choose AES3.',spec:[['Connector','TA3 (mini XLR)']],p:[11,12,49],go:'afmt',k:'audio out'},
{id:'pin',n:'Power input',label:'power',g:'back',x:'bp',what:'Connects a power supply or battery distributor.',use:'With a battery sled as well, the sled is the backup.',spec:[['Connector','4-pin Hirose: 1 ground, 4 plus'],['Voltage','6 to 18 V DC'],['Power','4.8 W at most']],warn:'Attach the backplate before you connect power.',p:[11,12,47,49],go:'pstat',k:'voeding stroom'},
{id:'sledc',n:'Battery sled contacts',g:'back',x:'bp',what:'Power from a battery sled: L-type batteries or six AA.',p:[11,12,13],k:'accu batterij'},
{id:'bscr',n:'Backplate screws',g:'back',x:'bp',what:'They hold the backplate. They stay in the plate when loose.',p:11},
{id:'rcon',n:'Rear connector',g:'back',off:['bp'],what:'Connects the backplate, for sound, power and data.',p:9},
{id:'bhole',n:'Backplate screw holes',g:'back',off:['bp'],what:'The screws of the backplate go in here.',p:[9,11]}];
const it=id=>{const q=S[id];return{n:q.n,p:q.p,go:id,what:q.what+(q.use?' '+q.use:''),opts:id=='irp'?q.f.map(f=>f.l).join(', '):q.f?.filter(f=>f.o||f.min!=null).map(f=>(q.f.length>1?f.l+': ':'')+(f.o?f.o.join(', '):`${f.min} to ${f.max} ${f.u}`)).join('. ')||(q.info?.length?q.info.join(', '):undefined)}},leaf=id=>S[id].it?S[id].it.flatMap(leaf):[id],tab=(n,ids,p)=>({n,p,items:ids.flatMap(leaf).map(it)});
Guide({title:'ADX5D Axient Digital',maker:'Shure',intro:'Portable receiver for two wireless microphones, from Shure’s Axient Digital range. It slides into a camera or sound bag, or works on its own with a backplate. Turn the model, tap a control and try it out.',example:'sync, headphone, camera',
 manual:{name:'ADX5D guide (PDF)',url},sources:[{n:'Shure product page of the ADX5D: photos, used for shape, colours and the home screen',url:'https://www.shure.com/en-US/products/wireless-systems/axient_digital/adx5d'}],
 dist:20,center:[0,0,0],floor:-1.75,extras:[{id:'ant',n:'Antennas',on:true},{id:'bp',n:'TA3 backplate',on:true}],
 views:{front:{n:'Front',az:-20,el:20,d:20,t:[0,1.4,2]},face:{n:'Straight on',az:0,el:0,d:12.5,t:[0,0,4]},disp:{n:'Display and buttons',az:0,el:4,d:8.6,t:[0,0,4]},top:{n:'Top',az:0,el:58,d:20,t:[0,0,0]},under:{n:'Underside',az:0,el:-52,d:17,t:[0,0,1]},back:{n:'Back',az:180,el:6,d:12,t:[0,.2,-4]}},
 groups:[{id:'ctl',n:'Display and buttons'},{id:'rx1',n:'Lights, channel 1'},{id:'rx2',n:'Lights, channel 2'},{id:'con',n:'Antennas, underside and case'},{id:'back',n:'Back'}],
 start:{n:'Tap any control',what:'Drag to turn the receiver. Tap a part to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Switch on or off',say:'power, aan, uit, aanzetten, uitzetten',steps:['Hold X to switch on.','To switch off, hold X, choose Power Off? and press O.'],c:['exit','enter'],go:'short',p:[8,23]},
 {n:'Sync a transmitter',say:'pair, koppelen, link microphone, IR sync, verbinden',steps:['Switch the transmitter on.','Hold X and choose Rx1 Sync or Rx2 Sync, or choose Sync in the channel menu.','Hold the infrared windows in line until Success appears.'],c:['exit','ir'],go:'pair1',p:[18,23]},
 {n:'Find a free frequency',say:'scan, interference, storing, frequentie zoeken, dropouts',steps:['Switch your transmitters off. Leave other equipment on.',cm,'Choose Group Scan and press O.','Press O to use the result, then sync the transmitters.'],c:B,go:'gscan',p:[17,18]},
 {n:'Set the frequency by hand',say:'MHz, group, channel, tune, frequentie instellen',steps:[cm,'Choose Radio.','Set the group, channel or frequency and press O.','Sync the transmitter.'],c:B,go:'radio',p:29},
 {n:'Change the loudness of a channel',say:'gain, louder, softer, volume, harder, zachter, te hard',steps:[cm,'Choose Audio, then Gain / Mute.','Change the gain while someone speaks. Red should not come on often.'],c:B,go:'gain',p:31},
 {n:'Mute a channel',say:'geluid uit, dempen, silence',steps:[cm,'Choose Audio, then Gain / Mute.','Set Output to Mute.'],c:B,go:'gain',p:31},
 {n:'Listen with headphones',say:'monitor, koptelefoon, solo, one channel, luisteren',steps:['Open the rubber cover and plug in the headphones.',dm,'Choose 3.5mm Cfg, then 3.5mm Output.','Choose Stereo, Solo or Sum.'],c:['hp','enter'],go:'out35',p:[25,39]},
 {n:'Change the headphone volume',say:'3.5mm level, louder, harder, zachter',steps:['Hold X and choose 3.5mm Level.','Change it with the arrows.'],c:['exit','up','down'],go:'lvl35',p:[23,25]},
 {n:'Put it in a camera',say:'camera slot, DB15, DB25, SuperSlot, UniSlot, inbouwen',steps:['Choose the backplate: DB15 for Sony cameras, DB25 for SuperSlot and UniSlot.','Screw it to the back of the receiver.','Add the spacer plate if it does not fit well.','Slide the receiver into the slot.'],c:['rcon','bhole','mscr'],p:[14,15,16,17]},
 {n:'Use it in a sound bag',say:'TA3, recorder, battery, standalone, geluidstas',steps:['Attach the TA3 backplate.','Connect 6 to 18 V to the power input, or attach a battery sled.','Connect outputs 1 and 2 to the mixer or recorder.'],c:['pin','o1','o2','sledc'],p:[11,12]},
 {n:'Send digital sound to the recorder',say:'AES3, AES, digital audio, digitaal',steps:[dm,'Choose Advanced, Device Audio, then Audio Format.','Choose AES3. Use output 1.'],c:[...B,'o1'],go:'afmt',p:[11,25]},
 {n:'Lock the menu',say:'vergrendelen, slot, menu lock',steps:['Hold X and choose Menu Lock.','Change it with the arrows and press O.'],c:['exit','up','down'],go:'lock',p:[23,28]},
 {n:'Encrypt the sound',say:'encryption, afluisteren, versleutelen, beveiligen, AES-256',steps:[dm,'Choose Advanced, Device RF, then Encryption.','Choose On.','Sync all transmitters again.'],c:B,go:'enc',p:[19,26]},
 {n:'Fit more channels in the same space',say:'high density, HD, many microphones, veel microfoons',steps:[dm,'Choose Advanced, Device RF, then Trans Mode.','Choose High Density.'],c:B,go:'tmode',p:[26,34]},
 {n:'Prevent dropouts with two frequencies',say:'frequency diversity, backup, ADX2FD, uitval',steps:[cm,'Choose Advanced, then Freq Diversity.','Choose Combining for one ADX2FD, or Selection for two transmitters.','Sync the transmitters.'],c:B,go:'fd',p:34},
 {n:'Switch quickly between many transmitters',say:'party dial, multi-mic, snel wisselen',steps:['Choose a group first.',dm,'Choose Party Dial.','The arrows change the channel, O goes to the other receiver channel.'],c:B,go:'party',p:[32,33]},
 {n:'Use it with Wireless Workbench',say:'network, netwerk, AD610, software, client ID',steps:['Connect an AD610 access point and set its ShowLink network ID.',dm,'Choose Advanced, ShowLink, then SL Mode, and choose Network.','Set the same ID under SL ID (Client).'],c:B,go:'slm',p:[20,21]},
 {n:'Update the firmware',say:'software update, bijwerken, Shure Update Utility',steps:['Connect the receiver to a computer with USB-C. Keep the normal power on.','Open Shure Update Utility and find the update.','Send it to the receiver and wait until it is done.'],c:['usb'],p:40},
 {n:'Save your settings',say:'preset, opslaan, backup',steps:[dm,'Choose User Presets, then Save Preset.'],c:B,go:'prs',p:28},
 {n:'Go back to the factory settings',say:'reset, fabrieksinstellingen, default',steps:[dm,'Choose Factory Reset. This clears all settings.'],c:B,go:'reset',p:[27,28]}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Press O for the menus, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[tab('Device',['party','c35','disp'],24),tab('Advanced',['adv'],25),tab('More device settings',['about','reset','presets','lock','pstat'],27),tab('Channel',S.chm.it.filter(i=>i!='cadv'),29),tab('Channel, Advanced',['cadv'],29)]},
 modelNote:'The 3D model follows the size and drawings in the guide, and Shure’s product photos.',
 unsure:['The back is only in line drawings. How deep the parts sit there, and the thickness of the TA3 backplate, are estimates.','The height of the case behind the front comes from the drawing of the backplate.','The guide does not name the colour of the quality lights. They are white here.'],
 gaps:['Copied from Shure: the home screens (photo, p. 24 and 28) and Party Dial (p. 32). All other screens are plain cards with the words of the guide.','Where the guide does not list the values of a setting, the practice panel leaves it empty. Start values that the guide does not give are examples.','“Off” for frequency diversity and the start value of most settings are not listed in the guide.','The DB15 and DB25 backplates, the battery sleds and the mounting plate are not in the 3D model.','The plugs behind the two rubber covers are not in Shure’s pictures, so the covers stay closed.','Shure’s logo is left off on purpose.']});
}
