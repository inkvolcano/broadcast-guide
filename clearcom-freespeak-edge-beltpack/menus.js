/* One menu description for the reference list and for the working copy. p = page in the FreeSpeak Edge for Eclipse user guide; 'n (RF guide)' = printed page in the RF guide.
   lv: the menu levels that have the line: a advanced, n normal, b basic, 0 none, f = beltpack not connected (offline).
   kind: list = choose one, num = pick a value, info = read only, act = does something, code = PIN first. The manual gives no standard values. */
const EDGEMENU=[
 {n:'Speaker',kind:'menu',lv:'anb0',p:[63,67,71,73],what:'Lets you use the beltpack without a headset.',sub:[
  {n:'On/off',kind:'list',o:['On','Off'],lv:'anb0',p:63,what:'On: you talk and listen through the built-in microphone and speaker, one way at a time, like a walkie-talkie. Off: the sound goes back to the headset.'}]},
 {n:'Audio',kind:'menu',lv:'anb',p:[64,68,71],what:'Volumes, headset and microphone settings.',sub:[
  {n:'Volume Level Control',kind:'menu',lv:'anb',p:[64,68,71],what:'Sets each volume with a number.',sub:[
   {n:'Master volume',kind:'num',min:-70,max:0,u:' dB',lv:'anb',p:[64,68,71],what:'Sets the overall volume.'},
   ...['A','B','C','D','1','2','3','4'].map(c=>({n:'Key '+c,kind:'num',min:-80,max:12,u:' dB',top:'12.1',lv:'ab',p:[64,71],what:'Sets the volume of the channel on key '+c+'.'})),
   {n:'Sidetone',kind:'num',min:-70,max:0,u:' dB',lv:'n',p:68,what:'Sets how loudly you hear your own voice.'}]},
  {n:'Headset Options',kind:'menu',lv:'an',p:[64,68],what:'Everything about the headset.',sub:[
   {n:'Sidetone control',kind:'list',o:['Tracking','Non tracking','Disabled'],lv:'an',p:[64,68],what:'Sidetone is your own voice in your headset. Choose how it is controlled, or switch it off.'},
   {n:'Sidetone level',kind:'num',min:-70,max:0,u:' dB',lv:'an',p:[64,68],what:'Sets how loudly you hear your own voice.'},
   {n:'Headphone gain',kind:'list',o:['0 dB','3 dB','6 dB'],lv:'an',p:[64,68],what:'Makes the headphones louder.'},
   {n:'Limiter',kind:'num',min:-13,max:8,u:' dB',off:1,lv:'an',p:[64,68],what:'Stops the sound from getting too loud, which could hurt your ears.',opts:'Off, or -12 to 8 dB'},
   {n:'Low level limit',kind:'list',o:['Off','-21 dB','-12 dB','-6 dB'],lv:'an',p:[64,68],what:'Stops the sound from getting so low that you think the beltpack is broken.'},
   {n:'Mic Type',kind:'list',o:['Electret','Dynamic','Auto detection'],lv:'an',p:[64,68],what:'Tells the beltpack which kind of microphone your headset has.',more:'Auto detection reads 90 to 320 ohms as dynamic, and 1.3 to 6.5 kilohms as electret.'}]},
  {n:'Eavesdropping',kind:'list',o:['On','Off'],lv:'a',p:64,what:'When it is on, your beltpack sends sound even when no talk key is pressed.',warn:'Others can hear you all the time. With the microphone off, nothing is sent.'},
  {n:'Contour filter',kind:'list',o:['On','Off'],lv:'anb',p:[64,68,71],what:'Switches the contour filter on or off.',more:'The manual does not explain what it does.'}]},
 {n:'Beltpack Settings',kind:'menu',lv:'anb',p:[65,68,71],what:'Flashlight, alerts and the feel of the reply key.',sub:[
  {n:'Flashlight',kind:'list',o:['On','Off'],lv:'an',p:[65,68],do:'torch',what:'Switches the flashlight on or off. The power button does this too.'},
  {n:'Call alert mode',kind:'list',o:['Off','Audio','Vibrate','Both'],lv:'an',p:[65,68],what:'Chooses how an incoming call gets your attention.'},
  {n:'Low battery alert mode',kind:'list',o:['Off','Audio','Vibrate','Both'],lv:'an',p:[65,68],what:'Chooses how the beltpack warns you that the battery is low.',more:'The normal menu calls it Alarm battery alert.'},
  {n:'Alarm battery threshold',kind:'num',min:0,max:100,step:5,u:'%',lv:'an',p:[65,68],what:'Sets at which charge the battery warning starts.',opts:'0 to 100%, in steps of 5%'},
  {n:'Out/zone alert mode',kind:'list',o:['Off','Audio','Vibrate','Both'],lv:'an',p:[65,68],what:'Sets how the out of zone alert reaches you.',more:'The normal menu lists it without Off.'},
  {n:'Haptic feedback',kind:'list',o:['Enable','Disable'],lv:'anb',p:[65,68,71],what:'Switches the vibration of the reply key on or off. The key itself keeps working.'}]},
 {n:'Brightness Settings',kind:'menu',lv:'anb',p:[65,69,71],what:'The display.',sub:[
  {n:'Dark mode',kind:'list',o:['Off','On'],lv:'anb',p:[65,69,71],do:'dark',what:'Turns the display off completely, for places that must stay dark.'},
  {n:'Display brightness',kind:'list',o:['Very low','Low','Medium','High','Very high'],lv:'an',p:[65,69],what:'Sets how bright the display is.'},
  {n:'Display dim timeout',kind:'num',min:0,max:120,step:5,u:' s',off:1,lv:'an',p:[65,69],what:'Sets when the display gets darker.',opts:'Off, or 5 to 120 seconds, in steps of 5'},
  {n:'Display off timeout',kind:'num',min:5,max:120,step:5,u:' s',lv:'an',p:[65,69],what:'Sets when the display goes off.',opts:'5 to 120 seconds, in steps of 5'}]},
 {n:'System',kind:'menu',lv:'anb0f',p:[66,69,72,74,76],what:'Connects the beltpack to an intercom system.',sub:[
  {n:'System connect',kind:'info',lv:'anb0f',p:[54,66],rows:['The systems that are available where you are'],what:'Registers the beltpack and connects it. Pick your system and press D.',more:'If the beltpack is already connected, it first asks you to confirm the disconnect.',warn:'The registration mode must be on in the EHX software. It stays open for 10 minutes. No PIN is needed.'},
  {n:'System delete',kind:'info',lv:'anb0f',p:[55,66],rows:['The systems this beltpack is registered to'],what:'Removes the registration of a system from this beltpack.',warn:'Delete the beltpack in the EHX software too. If you do only one of the two, it cannot connect but stays in the list.'},
  {n:'Standalone mode',kind:'info',lv:'anb',p:[22,66],rows:['Name (read only)','IP address (read only)','RF channel 1','RF channel 2','Tx power applied, in dBm'],what:'Settings of a transceiver that runs on its own, for a coverage test with two beltpacks.',warn:'You only see this line in standalone mode. The choices depend on the radio region of the transceiver.'}]},
 {n:'Administration',kind:'menu',lv:'anb0f',p:[66,70,72,74,76],what:'Version, resets, power and the menu level.',sub:[
  {n:'Software info',kind:'info',lv:'anb0f',p:66,rows:['The software version'],what:'Shows the software version.'},
  {n:'Reset settings',kind:'act',lv:'a',p:66,what:'Puts the audio, beltpack and display settings back to standard and clears the role.'},
  {n:'Reset to default',kind:'act',lv:'a',p:66,what:'Does the same as Reset settings and also removes all system registrations.',warn:'You have to register the beltpack again afterwards.'},
  {n:'Reboot',kind:'act',do:'reboot',lv:'anb0f',p:66,what:'Restarts the beltpack.'},
  {n:'Shutdown',kind:'act',do:'off',lv:'anb0f',p:[60,66],what:'Switches the beltpack off.',warn:'With USB connected or in the charger it restarts instead.'},
  {n:'Menu Access Level',kind:'code',lv:'anb0',p:[62,63,66],what:'Changes how many menu lines you see. It asks for the menu access code first. The standard code is 4632.',o:['Advanced','Normal','Basic','None'],more:'You find the code in the EHX software under Matrix > Configuration > Preferences.'}]},
 {n:'Diagnostics',kind:'menu',lv:'anb0f',p:[67,70,73,75,77],what:'Checks of the radio link, the battery and the hardware.',sub:[
  {n:'Site survey',kind:'info',lv:'anb0f',p:[24,25,67],rows:['RPN: the transceiver','Channels','Signal strength','Packet loss','Number of beltpacks','Overall score'],what:'Shows how well you receive each transceiver.',more:'A green dot means that the channels are set correctly. A red dot warns of a wrong channel setup, such as the same channels on two transceivers in range.'},
  {n:'Connection status',kind:'info',lv:'anb0f',p:67,rows:['Signal strength','Packet loss','Skipped: always zero, not in use','Channel number'],what:'Shows these values for RF channel 1 and 2.'},
  {n:'Channel scan',kind:'act',do:'scan',lv:'anb0f',p:[23,24,67,'5 (RF guide)','6 (RF guide)'],what:'Restarts the beltpack as a scanner that shows which 5 GHz channels are free.',warn:'You have no intercom while it scans.',more:'Choose channels with a score above 66 percent. They are green.'},
  {n:'Battery status',kind:'info',lv:'anb0f',p:67,rows:['Charge in percent','Battery power in V and mA','Temperature','Lifetime in charge cycles','Time to empty'],what:'Shows the state of the battery.'},
  {n:'Hardware',kind:'info',lv:'anb0f',p:67,rows:['Beltpack ID','Serial number'],what:'Shows the ID and serial number.'}]}
];
/* every item gets a path such as 1.0.2, used to jump to it */
(function w(l,b,crumb){l.forEach((x,i)=>{x.path=b.concat(i).join('.');x.crumb=crumb;if(x.sub)w(x.sub,b.concat(i),crumb.concat(x.n))})})(EDGEMENU,[],[]);
const EDGELV={a:'advanced',n:'normal',b:'basic',0:'none',f:'not connected'},edgeLv=x=>[...x.lv].map(c=>EDGELV[c]).join(', ');
const edgeOpts=x=>x.opts||(x.o?x.o.join(', '):x.kind=='num'?`${x.min} to ${x.top||x.max}${x.u}`:'');
