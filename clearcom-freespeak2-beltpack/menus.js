/* One menu description for the reference list and for the working copy. p = page in the FreeSpeak II for Eclipse guide; 'n (Bluetooth guide)' = the Bluetooth quick start guide.
   kind: list = choose one, num = pick a value, info = read only, vol = the volume screen, code = PIN first, dev = a device in a list, act = does something, seen = visible in a picture but not explained.
   d = standard value given in the manual. Without d the manual gives none, and the page says so.
   pic: the menu pictures in the documents. rows = the lines shown, w = where they come from, f = the footer in that picture. A screen without pic is never drawn. */
const FS2BT=n=>n+' (Bluetooth guide)';
const FS2ALL=[
 {n:'Vol Level Ctrl',full:'Volume Level Control',kind:'vol',p:44,what:'Sets the volume of keys A to D one by one, and the master volume (M).',how:'The left knob picks the channel, the right knob changes the level. Press D to confirm.',opts:'Channels start at 0 dB, master at -9.6 dB',warn:'Only keys that have been set up can be changed.'},
 {n:'Vol Operation',full:'Volume Operation',kind:'list',o:['Talk Key','Master'],p:45,what:'Chooses what the two knobs control in normal use: the volume of keys A and B, or the master volume.'},
 {n:'Line In Vol Lvl',full:'Line In Volume Level',kind:'num',min:-15,max:6,u:' dB',p:[44,45],what:'Sets the volume of audio fed into the line input.'},
 {n:'Settings',kind:'menu',p:[42,FS2BT(2)],what:'Holds the headset, microphone, display, alarm and admin settings.',sub:[
  {n:'Headset Options',kind:'menu',p:45,what:'Everything about the headset.',sub:[
   {n:'Type',kind:'list',o:['Wired','Wireless','BT Listen In'],m:['bp19'],p:FS2BT(2),what:'Chooses a wired headset, a Bluetooth headset, or a wired headset plus a Bluetooth one that only listens.',warn:'Only on 1.9 GHz beltpacks with firmware 5.3.32.0 or newer. They have a blue label on the bottom.'},
   {n:'Auto Detect',kind:'list',o:['On','Off'],p:[45,46],what:'Lets the beltpack notice when you plug in a headset and send the sound to it.',warn:'Set Mic Type to Automatic first.'},
   {n:'Listen In',kind:'seen',m:['bp19'],p:FS2BT(2),what:"This line is visible in the Bluetooth guide's picture of the menu, but none of the guides used here explains it."},
   {n:'Sidetone Level',kind:'num',min:-70,max:0,u:' dB',m:['bp19'],p:[46,FS2BT(3)],what:'Sets how loudly you hear your own voice in the headset.',more:'The user guide places it one level deeper, under Headset Options > Sidetone.',warn:'Bluetooth adds 100 ms of delay, so turn sidetone off or down to -45 dB with a Bluetooth headset (Bluetooth guide, page 3).'},
   {n:'Sidetone Ctrl',kind:'list',o:['Disabled','Non-Tracking','Tracking'],m:['bp19'],p:[46,FS2BT(3)],what:'Turns sidetone off, or chooses if it follows the master volume (tracking) or not.',more:"The guide's picture also shows a Sidetone Level line at the top of this list.",warn:'The Bluetooth guide says sidetone settings are lost at a restart unless local settings are switched on for the role.'},
   {n:'Sidetone',kind:'menu',m:['bp24'],p:46,what:'How loudly you hear your own voice: a fixed level, or a level that follows the master volume.',more:'The guide gives steps only for the fixed level.',sub:[
    {n:'Sidetone Level',kind:'num',min:-70,max:0,u:' dB',p:46,what:'Sets a fixed sidetone level.'}]},
   {n:'Limiter',kind:'num',min:-12,max:8,u:' dB',d:0,p:46,what:'Caps the incoming sound so that it cannot get too loud.'},
   {n:'Low Level Limit',kind:'list',o:['-6','-12','-21','-70 (Off)'],d:3,m:['bp19'],p:['73 (Base II guide)','74 (Base II guide)',FS2BT(2)],what:'Stops the beltpack from being turned down so low that you cannot hear it. When it is off, the sound can be turned down completely.',warn:'Needs advanced menu access. The values and the standard value come from the guide of the FreeSpeak II Base II station.'},
   {n:'Bluetooth',kind:'menu',m:['bp19'],p:FS2BT(2),what:'Finds, connects and removes Bluetooth headsets. Up to 8 are remembered, and the last one reconnects at start-up.',sub:[
    {n:'Discover',kind:'menu',t:'Discovered Devices',p:FS2BT(2),what:'Puts Bluetooth in pairing mode. Put the headset in pairing mode too; its name appears after a few seconds.',sub:[
     {n:'Device Name',kind:'act',do:'pair',p:FS2BT(2),what:'Stands for the name of your headset. Select it to pair.'}]},
    {n:'Devices',kind:'menu',p:FS2BT(3),what:'Lists the paired headsets. Select one by name to connect to it.',sub:[
     {n:'A paired headset',kind:'menu',t:'',p:FS2BT(3),what:'On the beltpack this is the name of a headset you paired before.',sub:[
      {n:'Disconnect',kind:'act',do:'disc',p:FS2BT(3),what:'Disconnects the paired headset.'},
      {n:'Forget',kind:'act',do:'forget',p:FS2BT(3),what:'Removes the paired headset.'}]}]}]}]},
  {n:'Mic Options',kind:'menu',p:46,what:'Microphone type and echo cancellation.',sub:[
   {n:'Mic Type',kind:'list',o:['Automatic','Electret','Dynamic Unbalanced'],d:0,p:47,what:'Tells the beltpack which kind of microphone is connected, or lets it find out.',more:'With automatic detection, 90 to 320 ohm is read as dynamic and 1.3 to 6.5 kilohm as electret.'},
   {n:'Echo Cancellation',kind:'list',o:['On','Off'],d:1,p:47,what:'Cleans up the sound of the microphone by removing echo.'}]},
  {n:'Display Options',kind:'menu',p:47,what:'Brightness and when the display dims or switches off.',sub:[
   {n:'Brightness Level',kind:'num',min:1,max:5,u:'',d:5,p:48,what:'Sets how bright the display and key lights are.'},
   {n:'Dim Timeout',kind:'num',min:0,max:120,u:' s',off:1,d:120,p:48,what:'Sets how long the beltpack can sit unused, without a call, before the display dims.'},
   {n:'Off Timeout',kind:'num',min:0,max:120,u:' s',off:1,d:35,p:48,what:'Sets how long a dimmed display stays on before it goes dark.'}]},
  {n:'Alarm Options',kind:'menu',p:[48,49],what:'How the beltpack warns you about a low battery, lost signal or a call.',sub:[
   {n:'Alarm Mode',kind:'list',o:['Vibrate & Audio','Vibrate Only','Audio Only','Off'],d:0,p:49,what:'Chooses how the low battery alarm gets your attention.'},
   {n:'Low Battery Threshold',kind:'num',min:0,max:100,u:' %',p:49,what:'Sets the battery level at which the low battery alarm starts.'},
   {n:'Out of Range Alarm',kind:'list',o:['Audio only','Off'],p:50,what:'Chooses if you hear an alarm when you walk out of reach of a transceiver.'},
   {n:'Call Alert Mode',kind:'list',o:['Vibrate & Audio','Vibrate Only','Audio Only','Off'],d:0,p:50,what:'Chooses how an incoming call gets your attention.'}]},
  {n:'Role Default Set',kind:'list',o:['On','Off'],d:0,p:51,what:'Puts the beltpack back to the settings its role has in the EHX configuration.'},
  {n:'Listen Again Opt',kind:'menu',p:52,what:'Replay of the last message when you tap MENU.',sub:[
   {n:'Recording Time',kind:'num',min:0,max:15,u:' s',off:1,p:53,what:'Sets how long the recording can be.'},
   {n:'Auto Delete Time',kind:'num',min:0,max:240,u:' min',off:1,p:53,what:'Sets how long a recording is kept before the beltpack deletes it.'}]},
  {n:'Menu key oper',kind:'list',o:['Listen Again','Switch to Vol Ctrl'],d:0,p:53,what:'Chooses what a quick tap on MENU does: replay the last message, or let the knobs control the volume of keys C and D.',more:'With volume control, the knobs return to A and B after 5 seconds without use. Tap MENU again to switch.',warn:'Only in the advanced menu.'},
  {n:'Admin Options',kind:'code',p:[51,52,'78 (Base II guide)'],what:'Asks for a four-digit code before you get in. The standard code is 4632 on an Eclipse HX system.',warn:'On a FreeSpeak II Base II station the guide gives the code 1111.',how:'Turn the left and right knobs to enter the code.',sub:[
   {n:'Enable Pair Mode',kind:'list',o:['Disable','Enable'],p:[51,54,55,56],what:'Opens the system so that another beltpack can be registered over the air. The system stays open for 2 minutes.',how:'Press D, then choose Y on the confirmation screen.',warn:'Do this on a beltpack that is already registered and connected.'},
   {n:'Full Menu Access',kind:'list',o:['Disable','Enable'],d:0,p:[51,52],what:'Shows every menu on this beltpack, whatever its role allows (none, basic, normal or advanced).',warn:'It ends when the role changes or the beltpack is restarted.'},
   {n:'System Sync',kind:'info',rows:['Not currently available'],p:52,what:'Meant for reading the synchronization of a group of transceivers.',warn:'The manual marks this as not currently available.'}]}]},
 {n:'Information',kind:'info',rows:['Beltpack role: the role name','SW: the software version','Beltpack ID: its ID number','RFP: the ID number of the transceiver','Regional: the DECT region, for example US_DECT','Battery Level: charge in percent, hours of use'],p:[53,54],what:'Shows the role, software version, beltpack ID, the transceiver in use (RFP), the radio region and the battery.'},
 {n:'Display Mode',kind:'list',o:['Intercom mode','Partyline mode'],p:[54,26,27,28],what:'Switches the main screen between key labels for A to D, and a simpler screen with the volume of A and B.',warn:'Needs advanced menu access.'},
 {n:'System Connect',kind:'info',rows:['The systems that are available where you are'],p:54,what:'Lists the systems in reach, so that you can pick the one to connect to.'},
 {n:'Site Survey',kind:'info',rows:['The FreeSpeak II transceivers it detects'],p:56,what:'Shows which transceivers the beltpack can detect, either on the connected system or on any system.',warn:'Needs advanced menu access.'}
];
/* the menu pictures: path in names -> pictures by the line they are used for */
const FS2PIC={
 '':[{w:'2 (Bluetooth guide)',rows:['Line In Vol Lvl','Settings','Information'],f:'Settings'}],
 'Settings':[{w:'2 (Bluetooth guide)',rows:['Headset Options','Mic Options'],f:'Headset Options'}],
 'Settings/Headset Options':[{w:'2 (Bluetooth guide)',rows:['Type','Sidetone Level','Listen In'],f:'Type'},{w:'3 (Bluetooth guide)',rows:['Sidetone Level','Sidetone Ctrl','Bluetooth'],f:'Sidetone Ctrl'},{w:'2 (Bluetooth guide)',rows:['Low Level Limit','Bluetooth'],f:'Bluetooth'}],
 'Settings/Headset Options/Type':[{w:'2 (Bluetooth guide)',rows:['Wired','Wireless','BT Listen In'],f:'Wireless'}],
 'Settings/Headset Options/Sidetone Ctrl':[{w:'3 (Bluetooth guide)',rows:['Sidetone Level','Disabled','Non-Tracking'],f:'Disabled'}],
 'Settings/Headset Options/Bluetooth':[{w:'2 (Bluetooth guide)',rows:['Discover','Devices'],f:'Discover'},{w:'3 (Bluetooth guide)',rows:['Discover','Devices'],f:'Devices'}],
 'Settings/Headset Options/Bluetooth/Discover':[{w:'2 (Bluetooth guide)',rows:['Device Name'],f:'Device Name',mid:1,foot:''}],
 'Settings/Headset Options/Bluetooth/Devices/A paired headset':[{w:'3 (Bluetooth guide)',rows:['Disconnect','Forget'],f:'Disconnect',foot:''},{w:'3 (Bluetooth guide)',rows:['Disconnect','Forget'],f:'Forget',foot:''}]};
/* the picture that shows exactly this line picked, or null. These pictures are of the Bluetooth firmware, so only the 1.9 GHz beltpack has them. */
const fs2Pic=(model,names,line)=>model=='bp19'&&(FS2PIC[names.join('/')]||[]).find(q=>q.f==line)||null;
/* every item gets a path such as 3.1.0, used to jump to it */
const fs2Menu=model=>(function w(l,b,crumb){return l.filter(x=>!x.m||x.m.includes(model)).map((x,i)=>({...x,path:b.concat(i).join('.'),crumb,sub:x.sub&&w(x.sub,b.concat(i),crumb.concat(x.n))}))})(FS2ALL,[],[]);
const fs2Opts=x=>x.opts||(x.kind=='list'?x.o.map((o,i)=>o+(x.d===i?' (standard)':'')).join(', ')+(x.d==null?'. No standard value is given':''):x.kind=='num'?`${x.off?'Off':x.min+x.u} to ${x.max}${x.u}`+(x.d!=null?`, standard ${x.d}${x.u}`:'. No standard value is given'):'');
