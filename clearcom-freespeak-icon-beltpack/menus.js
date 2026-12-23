/* One menu description for the reference list and for the working copy. p = page in the FreeSpeak Icon user guide.
   lv: the menu levels that have the line: a advanced, n normal, b basic, 0 none, f = beltpack not connected (offline).
   kind: list = choose one, num = pick a value, info = read only, act = does something, code = PIN first. d = the standard value in the manual (list: position). */
const AL=['Off','Audio','Vibrate','Both'];
const ICONMENU=[
 {n:'Audio Routing',kind:'list',lv:'anb0',d:0,o:['Wired Headset','Bluetooth Headset','Bluetooth Listen In','Mic/Speaker'],p:[12,13,17,21,23,24],what:'Chooses what you talk and listen with.',more:'Bluetooth Listen In: you only listen on the Bluetooth headset, and you talk and listen on the wired one. Mic/Speaker: you use the beltpack without a headset, one way at a time, like a walkie-talkie.',warn:'Mic/Speaker shows only if it is enabled in the configuration software, and keys do not latch in that mode. The Bluetooth choices need Bluetooth to be on.'},
 {n:'Bluetooth',kind:'list',lv:'a',d:1,o:['Enabled','Disabled'],p:[13,17,21],what:'Switches Bluetooth on or off.',more:'On the normal and basic levels, only the configuration software can switch it.'},
 {n:'Audio',kind:'menu',lv:'anb',p:[13,17,21],what:'Volumes, headset and microphone settings.',sub:[
  {n:'Volume Level Control',kind:'menu',lv:'anb',p:[13,17,21],what:'Sets each volume with a number.',sub:[
   {n:'Master volume',kind:'num',min:-80,max:0,u:' dB',lv:'anb',p:[13,17,21],what:'Sets the overall volume.',more:'The manual gives 9.6 dB as the standard value, which is outside its own range.'},
   ...['A','B','C','D','1','2','3','4'].map(c=>({n:'Key '+c,kind:'num',min:-80,max:12.1,u:' dB',step:.1,free:1,d:9.6,lv:'anb',p:[13,17,21],what:'Sets the volume of the channel on key '+c+'.'}))]},
  {n:'Headset Options',kind:'menu',lv:'an',p:[14,18],what:'Everything about the headset.',sub:[
   {n:'Headset Type',kind:'info',lv:'a',p:13,rows:['The manual names this line but does not list its choices'],what:'Chooses the kind of headset once Bluetooth is on.'},
   {n:'Sidetone control',kind:'list',d:0,o:['Tracking','Non tracking','Disabled'],lv:'an',p:[14,18],what:'Sidetone is your own voice in your headset. Choose how it is controlled, or switch it off.'},
   {n:'Sidetone level',kind:'num',min:-80,max:0,u:' dB',lv:'an',p:[14,18],what:'Sets how loudly you hear your own voice.',more:'The manual gives 9.6 dB as the standard value, which is outside its own range.'},
   {n:'Headphone gain',kind:'list',d:0,o:['0 dB','3 dB','6 dB'],lv:'an',p:[14,18],what:'Makes the headphones louder.'},
   {n:'Limiter',kind:'num',min:-13,max:8,u:' dB',off:1,d:0,lv:'an',p:[14,18],what:'Stops the sound from getting too loud, which could hurt your ears.',opts:'Off, or -12 to 8 dB'},
   {n:'Low level limit',kind:'num',min:-55,max:0,u:' dB',off:1,lv:'an',p:[14,18],what:'Stops the sound from getting so low that you think the beltpack is broken.',opts:'Off, or -54 to 0 dB'},
   {n:'High level limit',kind:'info',lv:'an',p:[14,18],rows:['The manual names this line but does not explain it'],what:'A limit for loud sound.'},
   {n:'Mic Type',kind:'list',d:2,o:['Electret','Dynamic','Auto detection'],lv:'an',p:[14,18],what:'Tells the beltpack which kind of microphone your headset has.',more:'Auto detection reads 90 to 320 ohms as dynamic, and 1.3 to 6.5 kilohms as electret.'},
   {n:'Echo Cancellation',kind:'list',d:1,o:['On','Off'],lv:'an',p:[14,18],what:'Switches echo cancellation on or off.'}]},
  {n:'Contour filter',kind:'list',d:1,o:['On','Off'],lv:'anb',p:[14,18,21],what:'Switches the contour filter on or off.',more:'The manual does not explain what it does.'}]},
 {n:'Beltpack Settings',kind:'menu',lv:'an',p:[14,18],what:'Flashlight and alerts.',sub:[
  {n:'Flashlight',kind:'list',o:['On','Off'],lv:'an',p:[14,18],do:'torch',what:'Switches the flashlight on or off. The power button does this too.',warn:'You only see this line if it is enabled in the configuration software.'},
  {n:'Call alert mode',kind:'list',d:3,o:AL,lv:'an',p:[14,18],what:'Chooses how an incoming call gets your attention.'},
  {n:'Low battery alert mode',kind:'list',d:3,o:AL,lv:'an',p:[14,18],what:'Chooses how the beltpack warns you that the battery is low.'},
  {n:'Alarm battery threshold',kind:'num',min:0,max:100,step:5,d:10,u:'%',lv:'an',p:[14,18],what:'Sets at which charge the battery warning starts.',opts:'0 to 100%, in steps of 5%'},
  {n:'Out/zone alert mode',kind:'list',d:1,o:AL,lv:'an',p:[14,18],what:'Sets how the out of zone alert reaches you.'}]},
 {n:'Bluetooth Settings',kind:'menu',lv:'anb0f',p:[15,19,22,24,25],what:'Connects a Bluetooth headset. You only see it while Bluetooth is on.',sub:[
  {n:'Discover',kind:'info',lv:'anb0f',p:[15,25],rows:['The beltpack is now in pairing mode'],what:'Puts the beltpack in pairing mode.'},
  {n:'Device',kind:'info',lv:'anb0f',p:[15,26],rows:['The headsets that were found'],what:'Selects your headset.'},
  {n:'Volume',kind:'info',lv:'anb0f',p:[15,26],rows:['The manual gives no range for this volume'],what:'Sets the volume of the Bluetooth headset.'}]},
 {n:'Brightness Settings',kind:'menu',lv:'anb',p:[15,19,22],what:'The display.',sub:[
  {n:'Darkmode',kind:'list',d:0,o:['Off','On'],lv:'anb',p:[15,19,22],do:'dark',what:'Turns the display off completely, for places that must stay dark.',warn:'If Darkmode is disabled in the software of the Arcadia, the flashlight is always off.'},
  {n:'Display brightness',kind:'list',d:3,o:['Very low','Low','Medium','High','Very high'],lv:'an',p:[15,19],what:'Sets how bright the display is.'},
  {n:'Display dim timeout',kind:'num',min:0,max:120,step:5,d:30,u:' s',off:1,lv:'an',p:[15,19],what:'Sets when the display gets darker.',opts:'Off, or 5 to 120 seconds, in steps of 5'},
  {n:'Display off timeout',kind:'num',min:5,max:120,step:5,d:60,u:' s',lv:'an',p:[15,19],what:'Sets when the display goes off.',opts:'5 to 120 seconds, in steps of 5'}]},
 {n:'System',kind:'menu',lv:'anb0f',p:[15,19,22,24,26],what:'Connects the beltpack to an intercom system.',sub:[
  {n:'System connect',kind:'info',lv:'anb0f',p:[15,30],rows:['The systems that are available where you are'],what:'Registers the beltpack and connects it. Pick your system and press D.',more:'If the beltpack is already connected, it first asks you to confirm the disconnect.',warn:'Registration must be open in the configuration software. The beltpack asks for a registration code. The standard code is 0000.'},
  {n:'System delete',kind:'info',lv:'anb0f',p:[15,34],rows:['The systems this beltpack is registered to'],what:'Removes the registration of a system from this beltpack.',warn:'Delete the beltpack in the configuration software too. If you do only one of the two, it cannot connect but stays in the list.'}]},
 {n:'Administration',kind:'menu',lv:'anb0f',p:[16,20,22,24,26],what:'Version, resets, power and the menu level.',sub:[
  {n:'Software info',kind:'info',lv:'anb0f',p:[16,44],rows:['The software version'],what:'Shows the software version.'},
  {n:'Reset settings',kind:'act',lv:'a',p:16,what:'Puts the audio, beltpack and display settings back to standard and clears the role.'},
  {n:'Reset to default',kind:'act',lv:'anb0f',p:[16,20,22,25,26],what:'Clears all settings and the role, and also removes all system registrations.',warn:'You have to register the beltpack again afterwards.'},
  {n:'Reboot',kind:'act',do:'reboot',lv:'anb0f',p:16,what:'Restarts the beltpack.'},
  {n:'Shutdown',kind:'act',do:'off',lv:'anb0f',p:[10,16],what:'Switches the beltpack off.',warn:'With USB connected or in the charger it restarts instead.'},
  {n:'Menu Access Level',kind:'code',lv:'anb0',p:[12,16],what:'Changes how many menu lines you see. It asks for the administration code first.',o:['Advanced','Normal','Basic','None'],more:'The standard code is 1111 on an Arcadia and 4632 on an Eclipse HX system.'}]},
 {n:'Diagnostics',kind:'menu',lv:'anb0f',p:[16,20,23,25,26],what:'Checks of the radio link, the battery and the hardware.',sub:[
  {n:'Site Survey',kind:'info',lv:'anb0f',p:[16,26],rows:['RPN: the transceiver','Signal strength'],rowsF:['RPN: the transceiver','Channels','Signal strength','Packet loss','Number of beltpacks','Overall score'],what:'Shows how well you receive each transceiver.'},
  {n:'Connection status',kind:'info',lv:'anb0f',p:[16,27],rows:['Signal strength','Audio codec: BV32','Link quality: signal strength and frame error rate','Rx connection stats','Tx connection stats','DECT region'],rowsF:['Signal strength','Packet loss','Skipped','Channel number'],what:'Shows the state of the radio link.'},
  {n:'Channel scan',kind:'info',lv:'f',p:27,rows:['The manual does not show or explain the scan further'],what:'Restarts the beltpack and starts a scan of the channels.',warn:'You have no intercom while it scans.'},
  {n:'Battery status',kind:'info',lv:'anb0f',p:[16,27],rows:['Charge in percent','Battery power in V and mA','Temperature','Lifetime in charge cycles','Time to empty'],what:'Shows the state of the battery.'},
  {n:'Hardware',kind:'info',lv:'anb0f',p:[16,27],rows:['Beltpack ID','Part','Hardware revision','Serial number','Board revision'],rowsF:['Beltpack ID','Serial number'],what:'Shows the ID, serial number and version of the hardware.'}]}
];
/* every item gets a path such as 1.0.2, used to jump to it */
(function w(l,b,crumb){l.forEach((x,i)=>{x.path=b.concat(i).join('.');x.crumb=crumb;if(x.sub)w(x.sub,b.concat(i),crumb.concat(x.n))})})(ICONMENU,[],[]);
const ICONLV={a:'advanced',n:'normal',b:'basic',0:'none',f:'not connected'},iconLv=x=>[...x.lv].map(c=>ICONLV[c]).join(', ');
const iconSay=(x,q)=>x.o?x.o[q]:x.off&&q==x.min?'Off':(+q.toFixed(1))+x.u,iconOpts=x=>(x.opts||(x.o?x.o.join(', '):x.kind=='num'?`${x.min} to ${x.max}${x.u}`:''))+(x.d!=null?`. Standard: ${iconSay(x,x.d)}`:'');
