/* RTS SIP-ISDN: explanations, tasks and gaps. PDF page = printed page. */
const MAN='https://products.rtsintercoms.com/download/100538',PHO='https://products.rtsintercoms.com/binary/img/SIP-ISDN.png';
const CONTROLS=[
 {id:'lcd',n:'Display',g:'front',what:'Shows the menus, the phone book and the state of both lines.',pos:[['R','Level that comes in'],['T','Level that goes out'],['CALLIN','Somebody calls'],['DISC','Line not in use']],spec:[['Size','160 x 32 pixels']],use:'During a call the dark bar shows the chosen line.',go:'stat',p:[16,21,22],k:'screen lcd level meter status'},
 {id:'soft',n:'Two softkeys',g:'front',what:'Do what the display shows beside them. In the main screen that is NAMES and MENU.',try:[['NAMES','names'],['MENU','menu']],p:[16,19,23],k:'soft key phone book menu select back'},
 {id:'nav',n:'Arrow keys',g:'front',what:'Move up and down in a list.',try:[['Up','k:up'],['Down','k:dn']],p:16,k:'cursor navigation scroll'},
 {id:'ok',n:'OK key',label:'OK',g:'front',what:'Confirms a choice. In the main screen it opens the status window with both lines.',try:[['Press','k:ok']],p:[16,21],k:'confirm status enter'},
 {id:'call',n:'Call key',g:'front',what:'Dials the number, or answers a call. In the main screen it opens the redial list.',try:[['Make a call','call'],['Get a call','ring']],p:[16,21,22,23],k:'dial answer accept pick up redial phone receiver'},
 {id:'end',n:'Hang-up key',g:'front',what:'Ends or rejects a call. Without a call it brings you to the main screen.',try:[['Press','k:end']],p:[16,19,22],k:'drop disconnect reject home'},
 {id:'num',n:'Number keys',label:'0 to 9',g:'front',what:'Type a phone number or letters.',use:'For letters, press a key more than once. Hold a key for 3 seconds in the main screen for a quick dial number. In a menu, the number opens that item.',try:[['Make a call','call']],p:[16,19,23],k:'keypad digits letters quick dial speed dial'},
 {id:'star',n:'Star key',label:'* +',g:'front',what:'MENU and then this key locks the keys. The light of the display goes off. The same two keys unlock.',try:[['Lock the keys','lock']],p:19,k:'keypad lock key lock'},
 {id:'hash',n:'Shift key',label:'# Shift',g:'front',what:'Switches between line 1 and line 2 during a call. While you type, it switches between capitals and small letters.',try:[['Press','k:#']],p:[16,21,23],k:'hash pound channel line 2 upper case'},
 {id:'panel',n:'Front panel',g:'front',what:'The SIP-ISDN sends intercom sound and keypanel data over an ISDN line or an IP network. It has two lines, G.711 and G.722 sound.',p:[7,11,13],k:'codec phone hybrid remote keypanel'},
 {id:'isdn',n:'ISDN connector',label:'ISDN',g:'back',what:'Connects to an ISDN phone line with two channels.',pos:[['3 and 6','Sending'],['4 and 5','Receiving']],spec:[['Speed','2 x 64 kbit/s'],['Protocol','Euro ISDN (DSS-1)']],p:[17,86],k:'s0 rj45 telephone line pinout'},
 {id:'lan',n:'Network connector',label:'LAN',g:'back',what:'For calls over IP with SIP, and for a PC with the setup program.',spec:[['Speed','10 or 100 Mbit/s'],['Cable','CAT5, 100 m at most']],p:[18,32,37,48,86],k:'ethernet rj45 ip sip voip'},
 {id:'ctrl',n:'Data and control connector',label:'RS232/TTL/RELAY',g:'back',what:'For a PC, the separate keypad, keypanel data, six switching lines and two relays.',pos:[['2, 3, 5','PC and data 1: out, in, ground'],['1, 4','Data 2: out, in'],['6, 7','Relay 1'],['8, 15','Relay 2'],['9 to 14','TTL 1 to 6, in or out']],spec:[['Relay, at most','48 V, 200 mA'],['TTL output, at most','5 V, 10 mA']],use:'An adapter cable splits it into two 9-pin plugs for data and one 15-pin plug for the contacts.',p:[42,77,87],k:'db15 rs485 gpio contact pinout tally'},
 {id:'x21',n:'X.21 connector',label:'X.21/DATA',g:'back',what:'On the picture of the back. The manual does not describe it.',p:85,k:'db15'},
 {id:'hs',n:'Headset connector',label:'HEADSET, MIC',g:'back',what:'For a headset or microphone. The manual gives no pins.',p:[17,85],k:'xlr 5-pin'},
 {id:'ain',n:'Audio inputs',label:'LEFT/AES IN, RIGHT/CLK IN',g:'back',what:'Two analogue inputs. With digital input, the left one takes AES/EBU and the right one a 48 kHz clock.',pos:[['1','Ground'],['2 and 3','Sound (clock: only pin 2)']],spec:[['Analogue level','-3 to +9 dBu'],['Digital','32, 44.1 or 48 kHz']],go:'audio',p:[41,42,88,89],k:'xlr aes ebu line in pinout'},
 {id:'aout',n:'Audio outputs',label:'LEFT/AES OUT, RIGHT/CLK OUT',g:'back',what:'Two analogue outputs. With digital output, the left one gives AES/EBU and the right one a 48 kHz clock.',pos:[['1','Ground'],['2 and 3','Sound (clock: only pin 2)']],spec:[['Analogue level','-3 to +9 dBu']],go:'out',p:[41,42,88,89],k:'xlr aes ebu line out pinout'},
 {id:'dc',n:'Power connector',label:'+12V DC/15W',g:'back',what:'For the power supply that comes with the unit. There is no power switch.',pos:[['1','Ground'],['2','+12 V'],['3','Not used']],p:[15,90],k:'psu supply on off'},
 {id:'gnd',n:'Ground screw',g:'back',what:'The manual says that you must connect the ground here. Without it the unit can have faults.',p:[15,16],k:'earth hum noise'},
 {id:'rear',n:'Back panel',g:'back',what:'All cables connect here.',p:85,k:'rear'},
 {id:'case',n:'Case',g:'case',what:'Half a rack wide. Use it on a desk, in a rack with brackets, or two side by side with a mounting kit.',spec:[['Size','220 x 44.5 x 220 mm'],['In use','5 to 45 °C, 5 to 85 % humidity']],use:'There is no fan. Keep 3 cm free in front of the openings.',p:[11,15,95],k:'dimensions rack mount ventilation temperature'}];
const TASKS=[
 {n:'Call somebody',say:'dial, make a call, connect, phone number',steps:['Type the number in the main screen.','Press the call key.','To use the phone book, press NAMES, choose a name and press the call key.'],c:['num','call'],go:'call',p:21},
 {n:'Answer a call',say:'accept, pick up, incoming, callin',steps:['The display shows CALLIN.','Press the call key to answer, or the hang-up key to reject.'],c:['call','end'],go:'ring',p:22},
 {n:'Hang up',say:'end call, drop, disconnect',steps:['Check that the right line is chosen. # switches lines.','Press the hang-up key.'],c:['end','hash'],go:'ring',p:[21,22]},
 {n:'Connect a keypanel over a phone line',say:'remote keypanel, operating mode, matrix to keypanel, trunk',steps:['Press MENU, 2, 1 and 1 for line 1.','Choose what is at both ends, for example Keypanel to Matrix.','Set the data interface and the RS485 address if the mode asks for it.'],c:['lcd','ctrl'],go:'mode',p:[33,69,79,80]},
 {n:'Switch between analogue and digital sound',say:'aes ebu, audio input, audio output, digital',steps:['Press MENU, 1, 1 and 1 for the input, or MENU, 1, 1 and 2 for the output.','Choose Analogue or Digital with SELECT, and press OK.','Go back to the main screen and answer Yes to save.'],c:['ain','aout'],go:'audio',p:[19,20]},
 {n:'Set the sound level',say:'gain, lower volume, too loud, too quiet, nominal level',steps:['Press MENU, 1, 1 and 3 for the input or 4 for the output.','Choose a level from -3 to +9 dBu.'],c:['ain','aout'],go:'sys',p:[42,68]},
 {n:'Store a phone number',say:'phone book, contact, new entry, name',steps:['Press NAMES and OPTS.','Choose New Entry.','Type the name, press OK, type the number and press OK.'],c:['soft','num'],go:'newname',p:23},
 {n:'Make a quick dial key',say:'speed dial, one key call, shortcut',steps:['Press NAMES and choose a name.','Press OPTS and choose Save as Quickdial.','Choose a key from 0 to 9.','Hold that key for 3 seconds in the main screen to call.'],c:['soft','num'],go:'quick',p:23},
 {n:'Load a preset',say:'recall settings, configuration, stored setup',steps:['Press MENU and choose Presets.','Mark a preset and press OK. It loads at once.'],c:['soft','ok'],go:'presets',p:24},
 {n:'Lock the keys',say:'keypad lock, child lock, prevent accidental keys, unlock',steps:['Press MENU and then the star key.','Do the same again to unlock.'],c:['star','soft'],go:'lock',p:19},
 {n:'Connect over a network',say:'sip, voip, lan, ip address, stun, firewall',steps:['In the PC program, set Line Mode to LAN/SIP.','Turn on SIP Registration, and enter the user name, password and address of the SIP server.','Behind a firewall, turn on the STUN server and enter its address.','Enter the IP address and gateway of the unit under LAN.'],c:['lan'],p:[34,37,48]},
 {n:'Stop echo on a line',say:'echo canceller, echo, phone hybrid',steps:['In the PC program, open Signal Processing and edit the line.','Set the Echo Canceller to Auto, or to Always ON if Auto does not catch it.','Echoes that come later than 32 ms, such as over a satellite, cannot be removed.'],c:['lcd'],p:[38,39,83]},
 {n:'Too hot or an alarm',say:'overheated, temperature, alarm, fault',steps:['Press MENU, 4 and 3 to read the temperature. 30 to 40 °C is normal.','Above 57 °C the unit gives an alarm. Unplug it or cool the room.'],c:['case'],go:'status',p:[60,71]}];
const GAPS=[
 'The practice display only shows screens that the manual pictures. For other settings, such as contrast or passwords, the text below the panel says what they do.',
 'The question “Save settings?” and the delete questions are in the text of the manual, but not in a picture. They stand below the panel.',
 'The titles of the option lists and of a few submenus follow the menu maps. The pictures in the manual show the same kind of list.',
 'The word Dialling stands in the text of the manual. Its place in the status window is not pictured.',
 'The LINE softkey is in the pictures, but the manual does not say what it does.',
 'One picture shows CONFIGURATIONS as the third item of the menu, the menu map shows Presets. The practice panel follows the map.',
 'In the menu on the unit, Line Mode lists only ISDN choices. In the PC program it also has LAN/SIP.',
 'The names in the practice phone book come from the pictures in the manual. They have no numbers there.',
 'The manual prints different data pin names on page 77 and page 87 for pins 1 to 4. This guide follows page 87.',
 'The manual shows the back in dark blue, the photo on the maker\'s page a black case. The model follows both.',
 'The bottom is not in any picture and is plain in the model. The number of holes in the top is close to the photo, not counted.',
 'The maker\'s logo is replaced by plain letters.'];
const I=(n,what,p,go,opts,def)=>({n,what,p,go,opts,def}),PG=n=>n;
const flat=(m,go)=>m.i.flatMap(a=>a.i?a.i.flatMap(b=>b.i?b.i.map(c=>I(a.n+', '+b.n+', '+c.n,c.w,c.p,go,c.o&&c.o.join(', '),c.d)):[I(a.n+', '+b.n,b.w,b.p,go,b.o&&b.o.join(', '),b.d)]):[I(a.n,a.w,a.p,go,a.o&&a.o.join(', '),a.d)]);
const [SY,OP,,ST,LO]=SIPMENU.ROOT.i;
Guide({title:'RTS SIP-ISDN phone line codec',maker:'RTS',example:'phone book',
 manual:{url:MAN,name:'SIP-ISDN Dual ISDN Audio Codec, Dual IP Audio Codec, Hardware/Software Manual',date:'LIT000441000 Rev A, October 2009',size:'102 pages'},
 sources:[{n:'Product photo of the maker',url:PHO}],
 modelNote:'Front and back are measured from the figures on pages 11, 16 and 85. Colors and the case follow the maker\'s photo.',
 intro:'Carries intercom sound and keypanel data over an ISDN phone line or a network, for a keypanel or matrix in another place. Turn the model and tap a part to read what it does.',
 dist:26,center:[0,0,0],floor:-1.12,
 views:{hero:{n:'Front',az:-24,el:18,d:26},front:{n:'Straight on',az:0,el:0,d:15,t:[0,0,5.5]},keys:{n:'Keys',az:0,el:0,d:8,t:[2.6,0,5.5]},back:{n:'Back',az:180,el:0,d:14.5,t:[0,0,-5.5]},backt:{n:'Back, from above',az:152,el:20,d:24}},
 groups:[{id:'front',n:'Front panel',zoom:9},{id:'back',n:'Back panel',zoom:9},{id:'case',n:'Case',zoom:14}],
 controls:CONTROLS,tasks:TASKS,gaps:GAPS,
 menus:{title:'Working front panel',intro:'Make calls, use the phone book and open the menus. The display follows the pictures in the manual.',frame:'menu.html',tabs:[
  {n:'System Settings',what:'MENU, 1',p:68,items:flat(SY,'sys')},{n:'Operation Settings',what:'MENU, 2',p:69,items:flat(OP,'op')},
  {n:'Presets',what:'MENU, 3',p:[24,70],items:[I('Load','Uses the stored preset.',24,'presets'),I('New','Stores the current operation settings as a new preset.',24,'presets'),I('Save','Writes the current settings over this preset.',24,'presets'),I('Delete','Removes the preset.',24,'presets'),I('Load Factory Settings','Goes back to the settings of the factory.',70,'presets')]},
  {n:'Status Information',what:'MENU, 4',p:71,items:flat(ST,'status')},{n:'Login',what:'MENU, 5',p:72,items:flat(LO,'login')},
  {n:'Names',what:'The phone book, with OPTS',p:[23,73],items:[I('New Entry','Adds a name and number.',23,'newname'),I('Edit','Changes the marked name or number.',23,'names'),I('View','Shows the name and number.',23,'names'),I('Delete Entry','Removes the marked name.',23,'names'),I('Save as Quickdial','Puts the number under a key from 0 to 9.',23,'quick')]}]},
 build(k){SIPModel(k)}});
