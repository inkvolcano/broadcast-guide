/* RTS UIO-256: explanations, tasks and gaps. PDF page = printed page. */
const MAN='https://products.rtsintercoms.com/download/98343',PHO='https://www.avgear.com/products/rts-systems-telex-uio-256-16-input-16-output-gpi-interface';
const CONTROLS=[
 {id:'leds',n:'Status lights',label:'OUTPUT STATUS and INPUT STATUS',g:'front',what:'Show which of the 16 outputs and 16 inputs are active.',pos:[['Top row, red','Output is active'],['Bottom row, green','Input is active']],use:'With more than one UIO-256, the second one shows numbers 17 to 32, and so on.',try:[['Output 1','out'],['Input 1','inp']],p:[4,9],k:'led gpo gpi red green tally'},
 {id:'rst',n:'Reset switch',label:'RESET',g:'front',what:'Restarts the unit if it stops working. Normally the unit repairs lost data by itself.',try:[['Try it','rst']],p:[4,9],k:'restart reboot hangs'},
 {id:'gpo',n:'Output connector',label:'J5',g:'back',what:'The contacts of the 16 relays, on a 50-pin telco connector.',pos:[['Each output','Common, open at rest (NO), closed at rest (NC)']],spec:[['Contact, at most','1 A at 24 V DC, 0.5 A at 120 V AC, 0.3 A at 60 V DC']],use:'The practice screen shows the three pins of each output.',go:'out',p:[4,7,8,10],k:'gpo relay contact closure pinout telco punch block lamp transmitter'},
 {id:'gpi',n:'Input connector',label:'J7',g:'back',what:'The 16 inputs, on a 50-pin telco connector.',pos:[['Each input','One + pin and one - pin'],['18, 22','+18 V DC from the unit'],['24, 25','Ground']],spec:[['Input','5 to 18 V DC, optically isolated']],use:'With your own voltage: + to the + pin, common to the - pin. With the 18 V of the unit: connect the - pin to ground, and put your switch between 18 V and the + pin.',go:'inp',p:[4,7,9,10],k:'gpi button switch contact pinout telco punch block 18v'},
 {id:'data',n:'Data connector',label:'J2',g:'back',what:'RS-485 connection to the matrix. A cable comes with the unit.',pos:[['ADAM','J3 of the XCP-ADAM-MC breakout panel'],['ADAM CS','J902. Fit the female plug from the box'],['Zeus','J26']],use:'More units, or a PAP or LCP-102 panel, go on the same line with a Y-cable. The manual draws the pins.',p:[4,6,7],k:'db9 rs485 polling multidrop cable pinout'},
 {id:'j3',n:'Connector J3',label:'J3',g:'back',what:'Not used.',p:4,k:'da15 15-pin'},
 {id:'j4',n:'Connector J4',label:'J4',g:'back',what:'Not used.',p:4,k:'da15 15-pin'},
 {id:'sw1',n:'Switches 1 to 8, first bank',label:'SW1',g:'back',what:'Options and the frame number.',pos:[['1','Open for normal use. Closed: outputs follow the inputs, as a test'],['2','Closed: multi-drop. Open: token ring'],['3','Not used, leave open'],['4 to 7','Frame number, 1 to 16'],['8','Must be closed']],use:'Matrix firmware 9.2.1 or newer needs multi-drop. Older firmware needs token ring, with 4 units at most.',try:[['Frame number','frame'],['Test','s1'],['Multi-drop','s2']],p:[4,5],k:'dip polling id baud diagnostics mode'},
 {id:'sw2',n:'Switches 1 to 8, second bank',label:'SW2',g:'back',what:'Not used.',p:4,k:'dip'},
 {id:'ac',n:'Mains connector, fuse and voltage selector',g:'back',what:'Set the round selector to the voltage of your country before you plug in the cable.',pos:[['Left','Mains cable'],['Middle','Fuse drawer'],['Right','110 or 220 V selector']],use:'There is no power switch and no power light. Take out the mains cable before you change the fuse, and use the same type and value.',p:[4,5,7,10],k:'iec power inlet 110 220 fuse blown'},
 {id:'panel',n:'Rack front',g:'case',what:'Metal front with four slots for rack screws.',spec:[['Height','1 rack unit']],use:'Mount it where you can see the lights and reach Reset, and where you can reach the switches and the fuse at the back.',p:[5,10],k:'mount ears'},
 {id:'case',n:'Case',g:'case',what:'Adds 16 inputs and 16 relay outputs to an RTS matrix.',spec:[['Depth','178 mm (7 in) behind the front']],use:'It needs no extra air. Zeus takes up to 4 units, a system with multi-drop up to 16.',p:[4,5,7,10],k:'size dimensions ventilation'}];
const TASKS=[
 {n:'Switch a lamp or transmitter with a key',say:'output, relay, gpo, contact closure, tally, paging',steps:['Connect the lamp or transmitter control to the common and NO pin of an output on J5.','Assign the output to a key, in AZedit or on a keypanel that can assign keys.','Press the key. The red light of that output comes on.'],c:['gpo','leds'],go:'out',p:[4,8,9]},
 {n:'Let an outside button work a key',say:'input, gpi, external switch, foot switch',steps:['Connect the - pin of the input on J7 to ground, pin 24 or 25.','Put the button between 18 V, pin 18 or 22, and the + pin.','In AZedit, click GPI Inputs and assign the input. A keypanel cannot do this.','Press the button. The green light of that input comes on.'],c:['gpi','leds'],go:'inp',p:[8,9]},
 {n:'Connect it to the matrix',say:'install, adam, adam cs, zeus, first setup',steps:['Set SW1: switch 2 closed for matrix firmware 9.2.1 or newer and for Zeus, open for older firmware. Switch 8 closed.','Set the voltage selector.','Connect J2 to J3 of the XCP-ADAM-MC, to J902 of ADAM CS or to J26 of Zeus.','In AZedit, open Options, Intercom Configuration and set the number of inputs and outputs. This resets the matrix and erases all data, so save your setup first.'],c:['sw1','ac','data'],go:'s2',p:[4,5,6,7,8]},
 {n:'Use more than one UIO-256',say:'several units, daisy chain, multidrop, expand, frame number',steps:['Give every unit its own frame number with switches 4 to 7 of SW1.','Frame 1 is inputs and outputs 1 to 16, frame 2 is 17 to 32, and so on.','Connect J2 of all units in parallel with a Y-cable.'],c:['data','sw1'],go:'frame',p:[5,6,7]},
 {n:'Test inputs and outputs without the matrix keys',say:'diagnostics, check wiring, self test',steps:['Close switch 1 of SW1.','Activate an input. The output with the same number follows.','Open switch 1 again after the test.'],c:['sw1','leds'],go:'s1',p:[5]},
 {n:'It stopped working',say:'hangs, not responding, no reaction, error, dead',steps:['Press RESET on the front.','No lights at all? Take out the mains cable and check the fuse.'],c:['rst','ac'],go:'rst',p:[9,10]}];
const GAPS=[
 'The manual drawing prints the lights white. The colors come from photos: red on top for outputs, green below for inputs.',
 'The drawing in the manual shows an open fuse drawer, the photo of a used unit a darker block. The numbers on the voltage selector are placed after the figure on page 10.',
 'The manual does not say what J3, J4 and SW2 were meant for, only that they are not used.',
 'The manual says 110 or 220 V. It gives no value for the fuse.',
 'Both pin tables carry the name Table 3. The first one, on page 8, is for the outputs, the second one, on page 9, for the inputs.',
 'On page 7 the names under figures 3 and 4 do not match the plugs in the drawings: they look swapped. Check the plug names in the drawing before you make a cable.',
 'The bottom of the unit is not in any photo or drawing. It is plain in the model.',
 'The maker\'s logo is replaced by plain letters.'];
const I=(n,what,p,go,opts,def)=>({n,what,p,go,opts,def});
Guide({title:'RTS UIO-256 input and output frame',maker:'RTS',example:'frame number',
 manual:{url:MAN,name:'UIO-256 User Manual',date:'9330-7499-000 revision F, February 2005',size:'12 pages'},
 sources:[{n:'Photos of a used unit, front, sides and back',url:PHO}],
 modelNote:'Front and back are measured from the drawing on page 4. Colors, sides and connectors follow photos of a used unit.',
 intro:'Adds 16 inputs and 16 relay outputs to an RTS ADAM, ADAM CS or Zeus matrix. The GPIO-16 is a similar unit with a network connector. Turn the model and tap a part to read what it does.',
 dist:19.5,center:[0,0,0],floor:-.54,
 views:{hero:{n:'Front',az:-24,el:20,d:19.5},front:{n:'Straight on',az:0,el:0,d:14.5,t:[0,0,2.2]},lights:{n:'Lights',az:0,el:0,d:6,t:[-.9,0,2.2]},back:{n:'Back',az:180,el:0,d:13.8,t:[0,0,-2.2]},backt:{n:'Back, from above',az:155,el:22,d:19}},
 groups:[{id:'front',n:'Front panel',zoom:9},{id:'back',n:'Back panel',zoom:9},{id:'case',n:'Case',zoom:18}],
 controls:CONTROLS,tasks:TASKS,gaps:GAPS,
 menus:{title:'Practice unit',intro:'The UIO-256 has no display. Here you can set the frame number and look up the pins of each input and output.',frame:'menu.html',tabs:[
  {n:'Inputs and outputs',what:'Tap a number to see its light and its pins.',p:[8,9],items:[I('Outputs','Relay contacts on J5.',8,'out'),I('Inputs','Isolated inputs on J7.',9,'inp')]},
  {n:'Switches SW1',what:'Up is open, down is closed.',p:5,items:[I('Switch 1, test','Closed: every output follows the input with the same number.',5,'s1','Open, closed','Open'),I('Switch 2, connection','Closed: multi-drop, for matrix firmware 9.2.1 or newer and for Zeus. Open: token ring, for older firmware.',[5,7],'s2','Open, closed','Closed'),I('Switch 3','Not used.',5,'s3','Open'),I('Switches 4 to 7, frame number','Sets which numbers this unit has.',5,'frame','1 to 16'),I('Switch 8, speed','Must be closed: 76,800 baud.',5,'s8','Closed','Closed')]},
  {n:'Switches SW2',what:'The unit does not use these.',p:4,items:[I('Switches 1 to 8','Not used.',4,'t1')]}]},
 build(k){UIO256Model(k)}});
