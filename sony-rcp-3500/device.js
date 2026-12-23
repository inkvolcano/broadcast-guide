/* Sony RCP-3500 and RCP-3501. Source: Operating Instructions 5-017-036-12(1), © 2019 Sony. Page numbers here are the printed ones. The PDF has 3 more pages at the front. */
{
const A=['rcp3500'],B=['rcp3501'],F=n=>'paint:'+PAINT.findIndex(q=>q[0]==n);
const autorun='Lit while it works. Press again to stop. The button then flashes, and one more press ends the flashing.';
const controls=[
/* camera and panel control */
{id:'para',n:'PARA button',label:'PARA',g:'cam',what:'Lets this panel control the camera together with the panel that is active.',use:'PARA means parallel control. It does not work for the iris and master black: only the panel with IRIS/MB ACTIVE lit controls those.',p:[8,10],k:'parallel control shared two operators'},
{id:'master',n:'MASTER button',label:'MASTER',g:'cam',what:'Makes this camera the master for white balance.',use:'Subordinate cameras follow its white balance. This only works in a system with a CNU over CCA-5 cables, not over a network. With both buttons on, MASTER wins.',p:[8,10],k:'match cameras link',go:'multi'},
{id:'subord',n:'SUBORDINATE button',label:'SUBORDINATE',g:'cam',what:'Makes the white balance of this camera follow the master camera.',p:[8,10],k:'match cameras slave follow link',go:'multi'},
{id:'campw',n:'CAM PW button',label:'CAM PW',g:'cam',what:'Gives the camera power from the CCU.',pos:[['On','The camera has power'],['Slow flashing','No power. Press to turn it on'],['Fast flashing','The camera is starting up'],['Off','No power, and the button cannot turn it on']],p:10,k:'camera power on off'},
{id:'test',n:'TEST button',label:'TEST',g:'cam',what:'The camera sends its test signal instead of the picture.',warn:'BARS wins. If BARS is lit, press it to turn it off first.',p:10,k:'test signal sawtooth'},
{id:'bars',n:'BARS button',label:'BARS',g:'cam',what:'The camera sends colour bars instead of the picture.',p:10,k:'colour bars color kleurenbalk'},
{id:'close',n:'CLOSE button',label:'CLOSE',g:'cam',what:'Closes the iris of the lens. Press it again to go back to the iris you had.',pos:[['Auto iris on','The iris window shows CLS'],['Auto iris off','The iris closes, but the window keeps its value']],p:10,k:'iris cap black dicht'},
{id:'standard',n:'STANDARD button',label:'STANDARD',g:'cam',what:'Brings the camera back to its standard state. Press it again while it is lit to cancel that.',p:10,k:'reset reference default',go:'file:0'},
{id:'character',n:'CHARACTER button',label:'CHARACTER',g:'cam',what:'Shows the text of the CCU in the video output.',pos:[['Each press','Next page'],['Hold it','Last page'],['Off','No text']],use:'The manual of the CCU says which outputs show the text.',p:10,k:'overlay info status display'},
{id:'autosetup',n:'AUTO SETUP buttons',label:'SKIN DTL AUTO HUE, LEVEL, START/BREAK',g:'cam',what:'Adjust the camera by themselves. Press what you want, then START/BREAK.',pos:[['SKIN DTL AUTO HUE','Finds the colour for skin detail'],['LEVEL','Runs the auto level setup'],['START/BREAK','Starts it. Press it again to stop']],use:'When START/BREAK flashes, the setup was stopped. One more press ends the flashing.',p:11,k:'automatic adjustment skin tone',go:F('Skin DTL')},
{id:'awb',n:'WHITE button',label:'WHITE',g:'cam',what:'Sets the white balance by itself (AWB).',use:autorun,p:11,k:'auto white balance awb witbalans',go:F('White')},
{id:'abb',n:'BLACK button',label:'BLACK',g:'cam',what:'Sets the black balance by itself (ABB).',use:autorun,p:11,k:'auto black balance abb zwartbalans',go:F('Black')},
{id:'k5600',n:'5600K button',label:'5600K',g:'cam',what:'Turns the electronic colour correction for 5600K on. Lit is on.',use:'You can give this button another function.',p:[10,21],k:'daylight colour temperature kelvin',go:'swcust'},
{id:'skin',n:'SKIN DETAIL button',label:'SKIN DETAIL',g:'cam',what:'Turns skin detail on or off.',use:'You can give this button another function.',p:[10,21],k:'face skin sharpness',go:F('Skin DTL')},
{id:'gate',n:'GATE button',label:'GATE',g:'cam',what:'Shows in the picture which area skin detail or multi matrix works on. Lit is on.',use:'You can give this button another function.',p:[10,21],k:'area zebra skin matrix',go:F('Matrix')},
{id:'sat',n:'SATURATION button',label:'SATURATION',g:'cam',what:'Turns the saturation function on or off.',use:'You can give this button another function.',p:[10,21],k:'colour strength',go:F('Saturation')},
{id:'bgam',n:'BLACK GAMMA button',label:'BLACK GAMMA',g:'cam',what:'Turns the black gamma function on or off.',use:'You can give this button another function.',p:[10,21],k:'shadows dark parts',go:F('Black Gamma')},
{id:'f12',n:'F1 and F2 buttons',label:'F1, F2',g:'cam',what:'Do what you choose for them.',use:'Choose it with RCP Config > Customize > SW Customize.',p:[10,21],k:'assignable programmable user button function',go:'swcust'},
/* menu */
{id:'lcd',n:'Touch screen',g:'menu',what:'Shows the menus, or the status screen when no menu is open. Touch a button on it to press it.',spec:[['Size','3 inch'],['Resolution','640 × 480']],p:[4,11,17,28],k:'lcd display menu',go:'cat'},
{id:'select',n:'SELECT knob',label:'SELECT',g:'menu',what:'Goes through the pages of a menu.',pos:[['Turn','Next or previous page'],['Press','Shows the list of pages']],use:'It works when the lamp next to its name is lit.',p:[11,17],k:'encoder scroll page',go:'act:sel'},
{id:'selectled',n:'SELECT lamp',g:'menu',what:'Yellow when you can turn SELECT for another page.',p:11,k:'led indicator'},
{id:'menu',n:'MENU button',label:'MENU',g:'menu',what:'Opens the menu, with the Category Select screen. With the menu and all CUSTOM buttons off, you see the status screen.',p:[11,17],k:'settings open',go:'act:menu'},
{id:'custom12',n:'CUSTOM 1 and 2 buttons',label:'CUSTOM 1, 2',g:'menu',what:'Open a menu that you use often. You choose which one.',use:'Choose it with RCP Config > Customize > SW Customize > Menu Shortcut. The manual names no factory function.',p:[11,21],k:'shortcut assign',go:'swcust'},
{id:'custompaint',n:'CUSTOM PAINT button',label:'CUSTOM PAINT',g:'menu',what:'Opens your own short list of paint items. Everyone can use it, also without engineer mode.',use:'Fill the list with RCP Config > Customize > Menu Customize.',p:[11,23],k:'favourites paint menu',go:'act:paint'},
{id:'adj',n:'Four adjustment knobs',g:'menu',what:'Each knob changes the value right above it on the screen.',p:[11,17],k:'encoder rotary value',go:'act:knob'},
/* functions */
{id:'sceneled',n:'SCENE FILE lamp',label:'SCENE FILE',g:'func',what:'Lit when a scene file is in use.',use:'For files 1 to 5 the button lights too. For file 6 and up only this lamp lights.',p:11,k:'led indicator'},
{id:'scene',n:'SCENE FILE buttons 1 to 5',label:'SCENE FILE 1 to 5',g:'func',what:'Read a scene file, the saved look for a scene.',use:'Press STORE first to save instead. Which settings are in the file depends on the camera.',p:[11,12],k:'preset recall look',go:'scene'},
{id:'expand',n:'EXPAND button',label:'EXPAND',g:'func',what:'Shows the scene files on the touch screen, up to 32.',p:12,k:'more scene files',go:'scene'},
{id:'store',n:'STORE button',label:'STORE',g:'func',what:'Press it, and it flashes. Then press a SCENE FILE number to save the settings there.',use:'Press it again if you do not want to save.',p:12,k:'save preset look',go:'act:store'},
{id:'nd',n:'ND buttons',label:'ND, up and down',g:'func',what:'Change the ND filter, which lets less light in.',pos:[['Up','Next filter'],['Down','Previous filter'],['Hold it','Keeps changing'],['Lit','This panel controls the filter'],['Not lit','The camera controls the filter. Press once to take over']],use:'They never light when the camera has no ND filter or no motor for it.',p:12,k:'neutral density grey filter bright sun grijsfilter'},
{id:'ndwin',n:'ND window',g:'func',what:'Shows the number of the ND filter.',p:12,k:'display filter number'},
{id:'cc',n:'CC buttons',label:'CC, up and down',g:'func',what:'Change the CC filter, which changes the colour temperature.',pos:[['Up','Next filter'],['Down','Previous filter'],['Hold it','Keeps changing'],['Lit','This panel controls the filter'],['Not lit','The camera controls the filter. Press once to take over']],use:'They never light when the camera has no CC filter or no motor for it.',p:12,k:'colour temperature filter kelvin'},
{id:'ccwin',n:'CC window',g:'func',what:'Shows which CC filter is in use.',p:12,k:'display filter letter'},
{id:'ndcc-std',n:'ND and CC standard lamps',g:'func',what:'Tell you whether the filter is the standard one.',pos:[['Green','Standard'],['Amber','Not standard'],['Off','No standard is set in Standard Ind']],p:12,k:'indicator led',go:'stdind'},
{id:'gain',n:'MASTER GAIN buttons',label:'MASTER GAIN, up and down',g:'func',what:'Make the camera more or less sensitive to light.',pos:[['Up','More gain, a brighter picture'],['Down','Less gain, a darker picture'],['Hold it','Keeps changing']],p:12,k:'sensitivity db brightness iso noise versterking',go:F('Gain')},
{id:'gainwin',n:'MASTER GAIN window',g:'func',what:'Shows the master gain in dB.',p:12,k:'display db'},
{id:'gain-std',n:'MASTER GAIN standard lamp',g:'func',what:'Tells you whether the gain is the standard one.',pos:[['Green','Standard'],['Amber','Not standard'],['Off','No standard is set in Standard Ind']],p:12,k:'indicator led',go:'stdind'},
{id:'usb',n:'USB connector',g:'func',what:'Under this cover you put a USB drive, to save and load settings of the camera and the panel.',p:[11,26],k:'stick drive memory backup',go:'files'},
{id:'shuton',n:'Shutter ON button',label:'ON',g:'func',what:'Turns the chosen shutter function on or off.',p:12,k:'shutter',go:F('Shutter')},
{id:'shut',n:'SHUTTER buttons',label:'SHUTTER, up and down',g:'func',what:'Change the shutter speed.',pos:[['Up','Faster'],['Down','Slower']],p:12,k:'shutter speed motion blur flicker sluitertijd',go:F('Shutter')},
{id:'shutwin',n:'SHUTTER window',g:'func',what:'Shows the shutter speed in seconds, or as an angle when DEG is lit.',p:12,k:'display speed'},
{id:'shutmode',n:'SLS, SHT and ECS lamps',label:'SLS, SHT, ECS',g:'func',what:'Show which shutter function you chose in the menu.',pos:[['SLS','Slow shutter'],['SHT','Shutter'],['ECS','Extended Clear Scan']],p:12,k:'indicator mode flicker screens',go:F('Shutter')},
{id:'deg',n:'DEG lamp',label:'DEG',g:'func',what:'Lit when the window shows an angle and not seconds.',use:'Choose that on the Shutter page of the Paint menu.',p:12,k:'degrees angle',go:F('Shutter')},
/* adjustment */
{id:'absolute',n:'ABSOLUTE button',label:'ABSOLUTE',g:'bal',what:'Chooses how the WHITE, BLACK/FLARE and DETAIL knobs work.',pos:[['Lit','The place of the knob is the value'],['Not lit','You change the value from where it is now']],use:'The panel turns it off by itself, for example at start-up, after reading a scene file, after auto setup, and when you press FLARE.',p:13,k:'relative mode jump knob'},
{id:'white',n:'WHITE knobs',label:'WHITE',g:'bal',what:'Set the white balance by hand. From left to right: red, green and blue.',p:13,k:'manual white balance rgb painting colour cast',go:F('White')},
{id:'black',n:'BLACK/FLARE knobs',label:'BLACK/FLARE',g:'bal',what:'Set the black balance by hand, or the flare balance when FLARE is lit. From left to right: red, green and blue.',p:13,k:'manual black balance rgb painting shadows',go:F('Black')},
{id:'flare',n:'FLARE button',label:'FLARE',g:'bal',what:'Chooses what the BLACK/FLARE knobs change.',pos:[['Lit','Flare balance'],['Not lit','Black balance']],p:13,k:'lens haze',go:F('Flare')},
{id:'detail',n:'DETAIL knob',label:'DETAIL',g:'bal',what:'Sets how much the picture is sharpened.',p:13,k:'sharpness soft scherpte',go:F('Detail')},
{id:'assign',n:'ASSIGNABLE knob',label:'ASSIGNABLE',g:'bal',what:'Changes the item that you choose for it.',use:'Choose it with RCP Config > Customize > Assign Knob.',p:[13,22],k:'programmable user knob',go:'assign'},
{id:'assignled',n:'ASSIGNABLE lamp',g:'bal',what:'Green when the knob above it has a function.',p:13,k:'led indicator'},
/* iris */
{id:'tally',n:'Camera number and tally',g:'iris',what:'Shows the number of the camera. The background lights up when the camera gets a tally signal.',pos:[['Amber number','No tally'],['Black on red','Red tally'],['Black on green','Green tally'],['Black on orange','Third tally'],['Several colours','Several tally signals at once'],['Flashing number','You are choosing another camera for this panel']],p:14,k:'on air light camera number display'},
{id:'irisactive',n:'IRIS/MB ACTIVE button',label:'IRIS/MB ACTIVE',g:'iris',what:'You can only change the iris and master black while this is lit.',use:'PANEL ACTIVE turns it on too.',p:[8,14],k:'permission control master black',go:'pact'},
{id:'sens',n:'SENS knob',label:'SENS',g:'iris',what:'Sets the upper limit of the iris control, on the open side.',use:'It only works in absolute mode, so with IRIS RELATIVE off. Set the lower limit with COARSE first.',p:[14,15],k:'iris range sensitivity'},
{id:'coarse',n:'COARSE knob',label:'COARSE',g:'iris',what:'Changes the iris in large steps.',pos:[['Absolute mode','Sets the lower limit, on the closed side'],['Relative mode','Reaches further than the iris control itself']],p:[14,15],k:'iris rough range'},
{id:'iriswin',n:'IRIS window',g:'iris',what:'Shows the iris as an F-number, or CLS when the lens is closed.',p:14,k:'f-stop display aperture'},
{id:'mbwin',n:'MASTER BLACK window',g:'iris',what:'Shows the value of master black.',p:14,k:'display pedestal'},
{id:'autoiris',n:'AUTO IRIS button',label:'AUTO IRIS',g:'iris',what:'Lets the camera set the iris by itself.',use:'While it is lit, the iris control makes small corrections to the level that the camera aims for.',p:14,k:'automatic exposure aperture',go:F('Auto Iris')},
{id:'irisrel',n:'IRIS RELATIVE button',label:'RELATIVE',g:'iris',what:'Chooses how the iris control works.',pos:[['Lit','Relative: you change the iris from where it is now'],['Not lit','Absolute: the place of the control is the value']],p:[14,15],k:'mode absolute',go:'act:vr2'},
{id:'mbrel',n:'MASTER BLACK RELATIVE button',label:'RELATIVE',g:'iris',m:A,what:'Chooses how the master black ring works.',pos:[['Lit','Relative: you change it from where it is now'],['Not lit','Absolute: the place of the ring is the value']],p:[14,15],k:'mode absolute',go:'act:vr2'},
{id:'irislever',n:'IRIS lever',label:'IRIS',g:'iris',m:A,what:'Sets the iris by hand when AUTO IRIS is off.',use:'Press the lever down to send a preview signal.',p:14,k:'joystick aperture brightness exposure open close diafragma',go:'preview'},
{id:'mbring',n:'Master black ring',g:'iris',m:A,what:'The ring around the iris lever. Turn it to set master black by hand. The window shows the value.',p:14,k:'joystick pedestal shadows zwart'},
{id:'irisled',n:'IRIS lamps',label:'2.0 to CLS',g:'iris',m:A,what:'Show where the iris is.',use:'With IRIS RELATIVE off, dim lamps show the upper and lower limits.',p:14,k:'scale led indicator f-stop'},
{id:'irisknob',n:'IRIS knob',label:'IRIS',g:'iris',m:B,what:'Sets the iris by hand when AUTO IRIS is off.',p:14,k:'aperture brightness exposure open close diafragma'},
{id:'irisgauge',n:'IRIS gauge',g:'iris',m:B,what:'The ring around the IRIS knob. Its white line gives a click that you can feel.',use:'Turn the ring so that the line is at the iris you use most. You do not want the click? Put the line outside the range of the knob.',p:[14,15],k:'click mark scale'},
{id:'mbknob',n:'MASTER BLACK knob',label:'MASTER BLACK',g:'iris',m:B,what:'Sets master black by hand. The window shows the value.',use:'MB Knob in the menu gives it another function.',p:[14,22,51],k:'pedestal shadows zwart',go:'mbknob'},
{id:'extind',n:'EXT, D EXT and F DROP lamps',label:'EXT, D EXT, F DROP',g:'iris',what:'Tell you something about the lens.',pos:[['EXT','The lens extender is in use'],['D EXT','The digital extender is on'],['F DROP','The edges of the picture get darker'],['Fourth lamp','What you choose for it in Indicator Customize']],p:[14,22],k:'indicator assignable led doubler',go:'indcust'},
/* panel status */
{id:'panel',n:'PANEL ACTIVE button',label:'PANEL ACTIVE',g:'stat',what:'Gives this panel control of the camera.',use:'With this and PARA both off, you cannot control the camera from here. If the master device is gone in MCS mode, hold the button for a while to take control.',p:[8,15],k:'permission control nothing works locked'},
{id:'f34',n:'F3 and F4 buttons',label:'F3, F4',g:'stat',what:'Do what you choose for them.',use:'Choose it with RCP Config > Customize > SW Customize.',p:[15,21],k:'assignable programmable user button function',go:'swcust'},
{id:'network',n:'NETWORK lamp',label:'NETWORK',g:'stat',what:'Shows the state of the network.',pos:[['On','Connected'],['Flashing','The panel cannot find a device to connect to'],['Off','No connection, or LEGACY mode']],p:15,k:'lan ethernet led status',go:'cns'},
{id:'alarm',n:'ALARM lamp',label:'ALARM',g:'stat',what:'Warns about the panel or the device it controls.',pos:[['Red','The device has an error'],['Green','The panel is starting up'],['Fast red flashing','Warning from the device'],['Slow red flashing','Caution from the device'],['Yellow flashing','Error in the panel, a USB device it does not support, or the clock is not set right'],['Off','All is well']],p:15,k:'error fault led status',go:'date'},
{id:'cable',n:'CABLE lamp',label:'CABLE',g:'stat',what:'Shows how well the camera and the CCU receive each other.',pos:[['Green','Good'],['Yellow','Weak'],['Red','Very weak'],['Off','The camera is off, or there is no connection']],p:15,k:'fibre optical level signal led',go:'func1'},
{id:'call',n:'CALL button',label:'CALL',g:'stat',what:'Calls the camera operator or the person at the CCU, so that you can talk over the intercom.',use:'It also lights when they call you. Extend Call in the menu makes that last longer.',p:15,k:'intercom talk',go:'xcall'},
{id:'preview',n:'PREVIEW button',label:'PREVIEW',g:'stat',m:A,what:'Sends a preview signal for as long as you hold it.',p:[15,56],k:'monitor switch router',go:'preview'},
/* connectors and case */
{id:'ccu',n:'CCU/CNU REMOTE connector',label:'CCU/CNU REMOTE',g:'conn',what:'Goes to the RCP/CNU connector of the CCU, or the RCP connector of the CNU.',spec:[['Connector','8-pin multi-connector, female'],['Cable','CCA-5, up to 200 m']],p:[5,16,59],k:'cca-5 legacy cable camera control unit',go:'cns'},
{id:'aux',n:'AUX REMOTE connector',label:'AUX REMOTE',g:'conn',what:'A spare connector.',spec:[['Connector','8-pin multi-connector, female']],p:[16,59],k:'spare cascade'},
{id:'lan',n:'LAN connector',g:'conn',what:'Connects the panel to a network. It can also power the panel.',spec:[['Connector','RJ-45'],['Speed','1000BASE-T'],['Cable','Category 5e, shielded, up to 100 m from the PoE hub'],['Power over the cable','PoE, IEEE 802.3af class 2, 36 to 57 V'],['Address in the drawing','192.168.0.101']],p:[4,16,19,59],k:'ethernet network rj45 poe power ip',go:'tcp'},
{id:'extio',n:'EXT I/O connector',label:'EXT I/O',g:'conn',what:'For tally, call and preview signals, and for power.',spec:[['Connector','D-sub 9-pin, female'],['Pins 1 and 2','Preview contact, up to 200 mA'],['Pin 3','Preview button in. Ground is on'],['Pin 4','Call out, open collector, up to 30 mA'],['Pin 5','Tally enable. Ground is on'],['Pin 6','Red tally in'],['Pin 7','Preview in or green tally in'],['Pin 8','Power in, 10.5 to 17 V DC'],['Pin 9','Ground']],use:'Tally on this connector works in LEGACY and BRIDGE mode, not in MCS mode.',p:[16,59,60],k:'gpio power supply 12v dc tally pinout db9'},
{id:'ground',n:'Ground screw hole',g:'conn',what:'For a safety ground wire.',spec:[['Screw','M3, 10 mm or shorter']],use:'Sony says to ground the panel when only a LAN cable is connected.',p:16,k:'earth safety'},
{id:'bracket',n:'Mounting brackets',g:'conn',what:'Metal strips to screw the panel in place. Four panels fit next to each other in a 19-inch rack.',spec:[['Holes','5 mm, 332.2 mm apart'],['Length with brackets','355 mm']],p:[4,59],k:'rack mount screw install'},
{id:'case',n:'Case',g:'conn',what:'The body of the panel.',m:A,spec:[['Size','102 × 310 mm'],['Depth','67 mm, and 125 mm with the iris lever'],['Weight','1.7 kg'],['Power use','10 W'],['Temperature','5 to 40 °C']],p:59,k:'size weight dimensions'}
];
controls.push({...controls[controls.length-1],m:B,spec:[['Size','102 × 310 mm'],['Depth','67 mm, and 85 mm with the knobs'],['Power use','10 W'],['Temperature','5 to 40 °C']],p:[59,60]});
const how=(n,what,p,x={})=>({n,what,p,...x}),KN={s:'Button',v:'Value',a:'Action',i:'Only shown'},
pages=(L,k,at,sub)=>L.map(([n,p,w,it],i)=>({n:sub?n.replace(/^[^:]*: /,''):n,at,what:w,p,k:KW[n]||'',go:n=='Knee'?'knee':k=='maint'&&!i?'bshade':n=='RPN'?'rpn':k+':'+i,opts:it.map(q=>[(q[0]&&q[0]!=q[1]?q[0]+': ':'')+q[1],q[3]])})),
it=(n,what,p,go,x={})=>({n,what,p,go,at:x.at||'RCP Config',...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu for the panel settings','Press MENU, then Config, then RCP.',18,{go:'rcp'}),
 how('Get the hidden menus','Press MENU, Config, RCP, Security and then Engineer Mode. The File, Maintenance and Paint menus appear, and more buttons on other screens. Press Engineer Mode again to hide them.',18,{go:'act:eng',k:'engineer mode locked missing menu paint'}),
 how('Set the clock','Open RCP Config > Date/Time in engineer mode. Do the Time Zone tab first, then Date, then Time. Turn the knobs and press Set. The panel writes this date in the files on a USB drive.',18,{go:'date',k:'date time alarm yellow'}),
 how('Connect to a CCU with one CCA-5 cable','Open RCP Config > Network > CNS, press Legacy and then Set. You need no address and no RCP number.',[5,19],{go:'cns',k:'legacy cable'}),
 how('Connect one panel to one CCU over the network','Choose Bridge in CNS and press Set. Press Edit, enter the address of the CCU and press Set. Then set the address of the panel in TCP/IP. The CCU needs the address of the panel too.',[5,19,20],{go:'bridge',k:'lan ip bridge'}),
 how('Connect several cameras over the network','Choose MCS in CNS and press Set. Press Edit, enter the address of the master device and an RCP number that no other panel has. Then set TCP/IP. An MSU or a CNA-1 can be the master.',[7,20],{go:'mcs',k:'multi camera system msu'}),
 how('After you change the connection mode','Restart all camera systems.',5,{go:'cns',k:'reboot'}),
 how('Work with HZC-RCP5 software','The CCUs use PC Control mode, and the panel uses MCS with the computer as master. Up to six panels can connect.',6,{go:'mcs',k:'pc control computer'}),
 how('Lock the panel','Security > Page Permission > Full Lock blocks all operation. View Mode still lets you look at the values.',21,{go:'pageperm',k:'block lock children'}),
 how('Show the Paint menu to everyone','Turn on Security > Page Permission > Full Paint. Or put only the items they need in the CUSTOM PAINT button.',[21,23],{go:'pageperm'}),
 how('Ask for a code before engineer mode','Set a code of 1 to 8 digits with Security > Code Change. Turn the panel on while you hold PARA, MASTER and CUSTOM PAINT. Enter 0359, press OK and press Code Enable.',[55,56],{go:'act:boot',k:'password security'}),
 how('I forgot the security code','Turn the panel on while you hold PARA, MASTER and CUSTOM PAINT. Enter 0359 and press OK. Press Code Delete to erase the code, or turn Code Enable off.',[55,56],{go:'act:boot',k:'password lost reset'}),
 how('Give a button another function','Open RCP Config > Customize > SW Customize. All buttons that you can change light up. Press one, choose a function with knobs 2 and 3, press Enter and then Save twice.',21,{go:'swcust',k:'assign f1 f2 f3 f4 custom'}),
 how('Give a knob on the status screen a function','Open Customize > Status Customize and choose a screen type with knobs. Press Knob Customize, pick a knob, choose the function, press Enter and then Save twice.',[28,29],{go:'knobcust',k:'assign'}),
 how('Change how fast a knob works','Open RCP Config > VR Setting and choose 1/1, 1/2 or 1/4. This is for relative mode.',[25,26],{go:'vr',k:'sensitivity too fast slow'}),
 how('Make the lamps, screen or texts brighter','Open RCP Config > Display/Sound. Turn SELECT to LED, LCD or EL, and turn the knobs. EL is the light behind the texts on the panel.',[24,25],{go:'led',k:'brightness dim backlight dark'}),
 how('Turn the beeps off','Open RCP Config > Display/Sound > Sound and press OFF.',24,{go:'sound',k:'sound click volume mute'}),
 how('Save the settings of the panel on a USB drive','Open RCP Config > Backup in engineer mode. Choose RCP Config or Network Config, press Store and then Enter.',[26,27],{go:'files',k:'backup copy'}),
 how('Copy a scene file to a USB drive','Open File > Scene > Scene Transfer. Press CAM->USB, choose a file and press Enter.',[39,40],{go:'transfer',k:'backup export scene'}),
 how('Remove a white dot from the picture','First run the auto black balance, which may fix it. If not, open Maintenance > RPN, choose the colour, put the cross on the dot with the knobs, and press Enter and Save.',49,{go:'rpn',k:'dead pixel hot pixel stuck'}),
 how('Put everything back to the factory settings','Press Security > All Preset in engineer mode.',53,{go:'security',k:'factory reset default'})]},
{n:'Status screen',what:'What you see with the menu and all CUSTOM buttons off. Choose the type in Status Customize.',p:[28,29],items:TYPES.map((t,i)=>({n:t,what:['White, black, detail and black gamma','The same, with the strength of the fibre signal','The same, with four values for the four knobs','The fibre signal, and two values for the two knobs on the right','The fibre signal, and values for the left and the right knob','The fibre signal, and two values for the two knobs on the left'][i]+'.',p:i<5?28:29,go:'statcust'}))},
{n:'Scene',what:'Saved looks for the camera.',p:57,items:[it('1 to 32','Reads that scene file. Press the same number again to go back.',57,'scene',{at:'Scene'}),it('Store','Press it and then a number to save.',57,'scene',{at:'Scene',k:'save'}),it('Dissolve','Changes the picture slowly instead of at once.',57,'scene',{at:'Scene',k:'fade'}),it('Dissolve Speed','About how long the change takes. A higher number is slower.',57,'scene',{at:'Scene'})]},
{n:'Function',what:'Two pages. Turn SELECT to change the page.',p:57,items:[it('Optical Level','Shows how well the fibre signal arrives at the camera, the CCU and the BPU.',57,'func1',{at:'Function',k:'fibre signal'}),it('PIX R, G, B, ENC','Picks the signal for the picture monitor output of the CCU.',57,'func2',{at:'Function',k:'picture monitor'}),it('WF R, G, B, SEQ, ENC','Picks the signal for the waveform monitor output of the CCU.',57,'func2',{at:'Function',k:'waveform'}),it('CAM INTERCOM MIC','Shows if the intercom microphones of the camera are on.',57,'func2',{at:'Function'})]},
{n:'Multi',what:'For matching the white balance of several cameras.',p:58,items:[it('Master','Makes this camera the master.',58,'multi',{at:'Multi'}),it('Subordinate','Makes this camera follow the master.',58,'multi',{at:'Multi'})]},
{n:'Paint',what:'Picture settings. You see this menu in engineer mode, or with Full Paint on. What is in it depends on the camera.',p:[30,31],items:pages(PAINT,'paint','Paint')},
{n:'File',what:'Files with settings, in the camera and on a USB drive. Engineer mode or Full Paint.',p:39,items:pages(FILES,'file','File')},
...['Camera','Lens','CCU','SD Adjusting'].map(g=>{const L=MAINT.map((m,i)=>[m,i]).filter(q=>q[0][0].startsWith(g+':'));return{n:'Maintenance: '+g,what:'In engineer mode, or with Full Paint on.',p:L[0][0][1],items:L.map(([m,i])=>({...pages(MAINT,'maint','Maintenance > '+g,1)[i]}))}}),
{n:'Maintenance: dots',p:49,items:['RPN','APR'].map(n=>pages(MAINT,'maint','Maintenance',1)[MAINT.findIndex(m=>m[0]==n)])},
{n:'Config',what:'Settings of the camera system.',p:49,items:[
 it('Camera Mode','White gamma, auto white shading, crop and chroma filter.',50,'cammode',{at:'Config'}),it('CCU Mode','Genlock, bars text and chroma.',50,'ccu',{at:'Config',k:'genlock sync'}),it('Return Settings','The format of the return signals that go to the camera.',[50,54],'ret1',{at:'Config',k:'return video'}),it('Multi Format','Video format of the CCU output.',50,'mfmt',{at:'Config',k:'resolution frame rate'}),it('BPU Multi Format','Video format of the BPU output.',50,'bfmt',{at:'Config',k:'resolution frame rate'}),it('Converter','Settings of the converter HDRC-4000.',50,'conv',{at:'Config',k:'hdr sdr'}),it('Menu Control','Works the menu of the camera, the BPU or the CCU from this panel.',50,'menuctl',{at:'Config',k:'camera menu remote'}),it('RCP Assign','Picks which camera this panel controls. Only in MCS mode.',53,'assignrcp',{at:'Config',k:'choose other camera number'}),it('RCP','Opens RCP Config, the settings of this panel.',[50,51],'rcp',{at:'Config'})]},
{n:'RCP Config',what:'Settings of the panel itself. Without engineer mode you only see Display/Sound, Information and Security.',p:[50,51],items:[
 it('Customize > Menu Customize','Which items the CUSTOM PAINT button shows.',23,'menucust'),it('Customize > SW Customize','What F1 to F4 and the row of buttons above the screen do.',21,'swcust'),it('Customize > Assign Knob','What the ASSIGNABLE knob does.',22,'assign'),it('Customize > Standard Ind','What counts as standard for the lamps above ND, CC and MASTER GAIN.',12,'stdind'),it('Customize > Status Customize','Which status screen you see, and what its knobs do.',[28,29],'statcust'),it('Customize > MB Knob','Another function for the MASTER BLACK knob.',51,'mbknob',{m:B}),it('Customize > Detail VR','Another function for the DETAIL knob.',51,'detvr'),it('Customize > Indicator Customize','What the fourth lamp under F DROP shows.',22,'indcust'),
 it('Display/Sound > Sound','Volume and kind of the beeps.',24,'sound',{k:'volume click'}),it('Display/Sound > LED','Brightness of the buttons, the tally window and the lamps.',24,'led'),it('Display/Sound > LCD','Brightness of the touch screen.',25,'lcd'),it('Display/Sound > EL','Light behind the texts on the panel.',25,'el',{k:'backlight'}),
 it('Mode > PIX/WF','Links the outputs PIX1 and WF1 to your R, G, B choice while you adjust shading.',[53,54],'pixwf'),it('Mode > Matrix Gate','Lets this panel decide which Multi Matrix gate shows.',52,'mgate'),it('Mode > Extend Call','Keeps the lamp flashing for a while after a call.',52,'xcall'),it('Mode > Panel Active','Lets IRIS/MB ACTIVE work for the iris only.',52,'pact'),it('Mode > Preview','Where the preview signal goes: this panel, the CCU or the S-BUS system.',56,'preview'),
 it('VR Setting','How far a value moves when you turn a knob in relative mode.',[25,26],'vr',{k:'sensitivity'}),it('Date/Time','The clock of the panel.',18,'date'),
 it('Network > Network Info','Shows the network settings.',52,'network'),it('Network > CNS','How the panel is connected: Legacy, Bridge or MCS.',[19,20],'cns'),it('Network > CNS > RCP ID Set','With two panels in a chain on one CCU: 0 for the first, 1 for the second.',52,'cns',{k:'cascade'}),it('Network > TCP/IP','The address of this panel.',[20,52],'tcp',{k:'ip address subnet gateway'}),
 it('Information','Software version and network settings.',52,'info',{k:'firmware version'}),it('Security > Page Permission','Locks the panel, or shows the Paint menu to everyone.',21,'pageperm',{k:'lock'}),it('Security > Item Permission','Which file and lens functions can be used.',21,'itemperm'),it('Security > Code Change','Sets the code for engineer mode.',[55,56],'code',{k:'password'}),it('Security > All Preset','Puts all settings back to the factory state.',53,'security',{k:'factory reset'}),it('Security > Engineer Mode','Shows the hidden menus.',18,'act:eng'),
 it('Switch Setting','Long press for CAM PW, STANDARD and SCENE FILE.',53,'swset',{k:'accident hold'}),it('Backup','Saves the settings of the panel on a USB drive, and loads them.',[26,27],'backup')]}];
/* ---------- model. Scale: 1 unit = 33.3 mm. The panel stands up and you look at its front: x to the right, y up, z towards you. The front sheet is z = 0.
   Sizes and places from the dimension drawings on p. 59 and 60 and the drawings on p. 9 to 16; colours from Sony's product pictures.
   U turns millimetres into units. X and Y turn a position in the RCP-3500 drawing into x and y, X1 and Y1 do so for the RCP-3501 drawing. ---------- */
const PI=Math.PI,U=m=>m*.03,X=v=>U((v-288.5)/3.667),Y=v=>U((1116-v)/3.667),X1=v=>U((v-418.5)/2.873),Y1=v=>U((802-v)/2.868);
function build(k,model){
 const T=k.T,add=k.put,P=k.part,OLD=model!='rcp3501',M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const SHEET=M('#0f1012',.72),EDGE=M('#0a0b0c',.7),BLK=M('#0b0c0d',.55),DARK=M('#050606',.9,0),GLASS=M('#0a0d0c',.25,.2),CASE=M('#6e7675',.5,.4),CASE2=M('#7b8382',.5,.4),NIC=M('#9a9d96',.35,.7),GOLD=M('#d9b45a',.3,.8),LINE='#cfd4d4',KNOB=M('#08090a',.6),RUB=M('#101112',.8,0);
 const COL={w:'#a3a7ab',a:'#d2610a',g:'#04664d',r:'#a5141b',p:'#c79a90',b:'#4b5868'};
 const f=k.group(null,0,0,0),Z=U(.3),txt=(s,x,y,h=1.75,al,c)=>add(f,k.text(s,{h:U(h),color:c||LINE,align:al}),x,y,Z+.006);
 const ln=(pts,w=.32)=>{for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1],L=Math.hypot(c-a,d-b),q=k.box(L+U(w),U(w),.004,LINE);q.rotation.z=Math.atan2(d-b,c-a);add(f,q,(a+c)/2,(b+d)/2,Z+.003)}};
 /* rounded outline on the sheet, from corners in drawing pixels */
 const box=(a,b,c,d,FX=X,FY=Y)=>add(f,k.frame(FX(c)-FX(a),FY(b)-FY(d),.006,U(.32),U(1.2),LINE),(FX(a)+FX(c))/2,(FY(b)+FY(d))/2,Z-.002);
 const rrect=(w,h,r)=>{const s=new T.Shape,a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,PI/2,PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,PI,PI*1.5);return s};
 const circ=(x,y,r)=>{const p=new T.Path;p.absarc(x,y,r,0,PI*2);return p};
 const cross=(r,m=NIC)=>{const g=new T.Group;g.add(k.cyl(r,U(1.3),m,{top:r*.82}));for(const a of[0,PI/2]){const q=k.box(r*1.1,r*.24,.006,DARK);q.rotation.z=a+.3;add(g,q,0,0,U(1.3))}return g};

 /* ===== housing ===== */
 const W=U(102),HB=U(310),yT=Y(547),yB=Y(1685);
 const body=k.group(null,0,0,0);
 /* front tray with its edge, 11.5 mm deep */
 add(body,k.ext(rrect(W,HB,U(1.4)),U(11.5),EDGE,.012),0,0,-U(11.5));
 /* case: side outline from the drawing, 101 mm wide */
 {const S=[[-11.5,547.5],[-34.4,547.5],[-34.4,750],[-66.6,772],[-67.4,774],[-67.4,1682],[-11.5,1682]].map(([z,y])=>[-U(z),Y(y)]),m=k.ext(k.shape(S),U(100.6),CASE,.01);m.rotation.y=PI/2;add(body,m,-U(50.3),0,0)}
 /* top sheet over the upper end */
 add(body,k.box(U(97),U(1),U(22),CASE2),0,yT+U(.1),-U(23));
 P('case',body,{n:[.6,.2,-.8],at:[U(50.3),0,-U(40)],zoom:16});
 /* slot, two dents and two holes in the upper end, p. 16 */
 {const t=k.face(null,'top',0,yT+U(.6),0);add(t,k.box(U(13),U(2.1),.01,DARK),0,U(12.5),0);add(t,k.box(U(9.8),U(1.2),.014,CASE2),0,U(12.1),0);for(const s of[-1,1]){add(t,k.cyl(U(1.9),.008,M('#424a49',.6,.4)),s*U(44.8),U(15.5),0);add(t,k.cyl(U(.8),.01,DARK),s*U(44.8),U(19.7),0)}}
 /* lower end, p. 59 */
 {const t=k.face(null,'bottom',0,yB-U(.02),0);add(t,k.box(U(13),U(2.1),.01,DARK),0,-U(12.5),0);add(t,k.box(U(9.8),U(1.2),.014,CASE2),0,-U(12.1),0);for(const s of[-1,1])add(t,k.cyl(U(.8),.01,DARK),s*U(44.8),-U(31.6),0);add(t,k.ring(U(3.6),U(3.2),.012,M('#6d7675',.6,.4)),-U(9.1),-U(54.8),0)}
 /* small catch at both sides */
 for(const s of[-1,1])add(body,k.box(.02,U(4.9),U(1.6),DARK),s*U(50.35),Y(1209),-U(12.3));
 /* back: two sunk holes near the connectors, p. 16 */
 {const t=k.face(null,'right',0,0,-U(67.4));for(const s of[-1,1]){const g=k.group(t,s*U(33),Y(772)-U(19.5),0);g.add(k.ring(U(6),U(5.6),.006,M('#6d7675',.6,.4)));g.add(k.cyl(U(5.6),.004,M('#4f5756',.6,.4)));add(g,k.cyl(U(2.6),.006,DARK),0,-U(.5),0)}
  /* thread for the ground wire on the back of the thin upper end */
  const g=k.group(t,U(20.4),yT-U(7.5),-U(33));g.add(k.ring(U(2.3),U(1.5),.02,NIC));g.add(k.cyl(U(1.5),.004,DARK));P('ground',g,{zoom:6,n:[0,.35,1]})}
 /* mounting brackets with a 5 mm hole and two screws each */
 for(const s of[1,-1]){const g=k.group(null,0,s*(HB/2),0),hh=U(22.5),sh=rrect(W,hh,U(2));sh.holes.push(circ(0,U(-.13)*s+0,U(2.5)));const pl=k.ext(sh,U(1.4),EDGE,.008);add(g,pl,0,s*hh/2,-U(1.4));
  /* square off the corners at the panel side */
  for(const a of[-1,1])add(g,k.box(U(3),U(3),U(1.38),EDGE),a*(W/2-U(1.5)),s*U(1.5),-U(.7));
  const ft=k.face(g,s>0?'top':'bottom',0,s*U(.6),0);add(ft,k.ext(rrect(W,U(10.4),U(1.6)),U(1.2),EDGE,.008),0,-s*-U(5.2)*1,-U(.2));
  for(const a of[-33.2,33.2])add(ft,cross(U(3.2)),U(a),s*U(6.2),U(1));
  P(s>0?'bracket':'bracket',g,{zoom:9,n:[0,s*.3,1],at:[U(30),s*hh/2,0]})}

 /* ===== front sheet ===== */
 add(f,k.ext(rrect(X(467)-X(111),Y(555.5)-Y(1676),U(.6)),U(.3),SHEET,0),0,(Y(555.5)+Y(1676))/2,0);
 for(const y of[724,982,1345])ln([[X(111),Y(y)],[X(467),Y(y)]],.22);
 const hole=(x,y,r)=>{add(f,k.cyl(U(r),.004,DARK),x,y,Z);add(f,k.ring(U(r+.35),U(r),.008,EDGE),x,y,Z)};
 /* a button; g = raised guard at the top and sides, bar = small coloured strip under it */
 const btn=(id,x,y,c='w',{g,bar,w=8.7,h=4.9,d=1.9,n,az}={})=>{const q=k.group(f,x,y,Z);q.add(k.frame(U(w+.9),U(h+.9),.012,U(.5),U(1.3),DARK));add(q,k.ext(rrect(U(w),U(h),U(1)),U(d),M(COL[c],.42,0),.022),0,0,0);
  if(bar){add(q,k.box(U(8.6),U(.9),.008,c=='w'?'#8b9092':COL[c]),0,-U(h/2+1.9),0)}
  if(g)guard(x,y,w,h);P(id,q,{press:.03,az,zoom:n||6.5,at:[0,0,U(d)]});return q};
 const guard=(x,y,w,h,n=1,step=0)=>{const a=U(w/2+1.9),t=U(h/2+2),W2=a+step*(n-1),s=new T.Shape,r=U(2),b=-U(h/2),q=U(.95);s.moveTo(-a,b);s.lineTo(-a,t-r);s.absarc(-a+r,t-r,r,PI,PI/2,true);s.lineTo(W2-r,t);s.absarc(W2-r,t-r,r,PI/2,0,true);s.lineTo(W2,b);s.lineTo(W2-q,b);s.lineTo(W2-q,t-r);s.absarc(W2-r,t-r,r-q,0,PI/2);s.lineTo(-a+r,t-q);s.absarc(-a+r,t-r,r-q,PI/2,PI);s.lineTo(-a+q,b);s.closePath();add(f,k.ext(s,U(2.6),BLK,.012),x,y,Z)};
 /* a printed lamp with text, a pill lamp and a round lamp */
 const lampT=(id,x,y,s,on)=>{const g=k.group(f,x,y,Z);g.add(k.rbox(U(5.6),U(2.4),.012,U(.5),on?'#1f9a52':'#5a6062',.003));if(s)add(g,k.text(s,{h:U(1.35),color:on?'#031a0c':'#0c0e0f'}),0,0,.016);if(id)P(id,g,{zoom:5});return g};
 const pill=(id,x,y,c)=>{const g=k.group(f,x,y,Z);g.add(k.rbox(U(4.7),U(1.9),.02,U(.95),c?k.mat(c,{emissive:c,emissiveIntensity:.7}):'#6a6f71',.006));if(id)P(id,g,{zoom:5});return g};
 const dot=(id,x,y,c,r=.95)=>{const g=k.group(f,x,y,Z);g.add(k.ring(U(r+.35),U(r),.02,BLK));g.add(k.cyl(U(r),.022,c?k.mat(c,{emissive:c,emissiveIntensity:.7}):'#6a6f71'));if(id)P(id,g,{zoom:5});return g};
 /* ribbed knob, a little narrower at the top */
 const knob=(id,x,y,r,h,o={})=>{const g=k.group(f,x,y,Z),i=new T.Group;R=U(r);g.add(i);const n=o.n||12;
  const s=new T.Shape;for(let a=0;a<=n*8;a++){const t=a/(n*8)*PI*2,q=R*(1-.055*(.5-.5*Math.cos(t*n)));a?s.lineTo(Math.cos(t)*q,Math.sin(t)*q):s.moveTo(q,0)}
  const e=k.ext(s,U(h),KNOB,.03),p=e.geometry.attributes.position;for(let v=0;v<p.count;v++){const z=p.getZ(v)/U(h),c=1-.1*z;p.setXY(v,p.getX(v)*c,p.getY(v)*c)}e.geometry.computeVertexNormals();i.add(e);
  add(i,k.cyl(R*(o.tri?.68:.72),.01,M('#0c0d0e',.45)),0,0,U(h)-.003);
  if(o.tri)add(i,k.plate([[0,R*.52],[R*.3,-R*.34],[-R*.3,-R*.34]],.012,'#eef0ef',.002),0,0,U(h)+.004);
  if(o.line)add(i,k.box(U(.55),R*.62,.008,'#eef0ef'),0,R*.55,U(h)+.004);
  if(o.ring){const q=k.ring(R+U(1.15),R+U(.15),.014,'#d9dcdc');g.add(q);const A=new T.Shape;A.absarc(0,0,R+U(1.25),.75,-2.45,true);A.absarc(0,0,R+U(.1),-2.45,.75,false);A.closePath();add(g,k.ext(A,.016,k.mat(o.ring,{roughness:.5}),0),0,0,0)}
  if(id)P(id,g,{turn:1,zoom:o.zoom||6.5,at:[0,0,U(h)]});return g};let R;
 /* seven-segment numbers */
 const seg=(ctx,s,x,y,h,c)=>{const w=h*.5,t=h*.09,S={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgecd',7:'abc',8:'abcdefg',9:'abfgcd',b:'fegcd',C:'afed',L:'fed',S:'afgcd',' ':''};ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=t;ctx.lineCap='round';
  for(const ch of s){if(ch=='.'){ctx.beginPath();ctx.arc(x-h*.1,y+h/2,t*.75,0,7);ctx.fill();continue}for(const q of S[ch]||''){const e={a:[0,0,1,0],b:[1,0,1,.5],c:[1,.5,1,1],d:[0,1,1,1],e:[0,.5,0,1],f:[0,0,0,.5],g:[0,.5,1,.5]}[q],sk=v=>(1-v)*h*.1,m=.13*w,X0=x+e[0]*w+sk(e[1]),Y0=y-h/2+e[1]*h,X2=x+e[2]*w+sk(e[3]),Y2=y-h/2+e[3]*h,D=Math.hypot(X2-X0,Y2-Y0),ux=(X2-X0)/D*m,uy=(Y2-Y0)/D*m;ctx.beginPath();ctx.moveTo(X0+ux,Y0+uy);ctx.lineTo(X2-ux,Y2-uy);ctx.stroke()}x+=h*.78}};
 const win=(id,a,b,c,d,s,o={})=>{const FX=o.X||X,FY=o.Y||Y,w=FX(c)-FX(a),h=FY(b)-FY(d),g=k.group(f,(FX(a)+FX(c))/2,(FY(b)+FY(d))/2,Z);g.add(k.rbox(w,h,.014,U(.6),GLASS,.004));
  add(g,k.screen(w*.94,h*.92,o.px||256,(x,cw,ch,st)=>{x.fillStyle='#0b0f0d';x.fillRect(0,0,cw,ch);o.draw?o.draw(x,cw,ch,st):(()=>{const t=o.st?.(st)??s,H=ch*(o.k||.62),n=t.replace(/\./g,'').length,W0=(n-1)*H*.78+H*.6;seg(x,t,o.mid?(cw-W0)/2:cw-W0-ch*.16,ch/2,H,'#54e03f')})()}),0,0,.016);P(id,g,{zoom:6,at:[0,0,.016]});return g};
 /* arrow-shaped buttons */
 const arrow=(id,x,y,up,c='w')=>{const w=U(6.6),h=U(7.5),s=up?1:-1,t=U(1.6),sh=new T.Shape;const pts=[[-w/2,-h/2+.02],[-w/2+.03,-h/2],[w/2-.03,-h/2],[w/2,-h/2+.02],[t+.02,h/2-.05],[t-.02,h/2],[-t+.02,h/2],[-t-.02,h/2-.05]].map(([a,b])=>[a,b*s]);if(!up)pts.reverse();const g=k.group(f,x,y,Z),q=k.plate(pts,U(1.9),M(COL[c],.42,0),.02);g.add(q);P(id,g,{press:.03,zoom:6,at:[0,0,U(1.9)]})};

 /* --- camera and panel control --- */
 hole(X(280),Y(566),1.2);txt(OLD?'RCP-3500':'RCP-3501',X(464),Y(565),1.9,'right');
 const cx=[157,201,245,289,333,377,421].map(X);
 [['para','a',1,'PARA'],['master','a',1,'MASTER'],['subord','a',1,'SUB\nORDINATE'],['campw','g',1,'CAM PW'],['test','w',0,'TEST'],['bars','w',0,'BARS'],['close','w',0,'CLOSE']].forEach(([i,c,b,t],n)=>{btn(i,cx[n],Y(594),c,{bar:b});txt(t,cx[n],Y(t.includes('\n')?619:616),t.includes('\n')?1.6:1.75)});
 guard(cx[3],Y(594),8.7,4.9,4,cx[4]-cx[3]);
 [['standard','g',1,'STANDARD'],['character','w',0,'CHARA\nCTER'],['autosetup','w',0,'SKIN DTL\nAUTO HUE'],['autosetup','w',0,'LEVEL'],['autosetup','r',1,'START/\nBREAK'],['awb','r',1,'WHITE'],['abb','r',1,'BLACK']].forEach(([i,c,b,t],n)=>{btn(i,cx[n],Y(647),c,{bar:b});txt(t,cx[n],Y(t.includes('\n')?673:669),t.includes('\n')?1.6:1.75)});
 guard(cx[0],Y(647),8.7,4.9);guard(cx[5],Y(647),8.7,4.9,2,cx[6]-cx[5]);
 ln([[X(276),Y(630)],[X(223),Y(630)],[X(223),Y(682)],[X(446),Y(682)],[X(446),Y(630)],[X(347),Y(630)]]);txt('AUTO SETUP',X(311.5),Y(630),1.75);ln([[X(264),Y(647)],[X(270),Y(647)]]);ln([[X(308),Y(647)],[X(314),Y(647)]]);
 [['k5600','5600K'],['skin','SKIN\nDETAIL'],['gate','GATE'],['sat','SATURA\nTION'],['bgam','BLACK\nGAMMA'],['f12','F1'],['f12','F2']].forEach(([i,t],n)=>{btn(i,cx[n],Y(693),'w');txt(t,cx[n],Y(t.includes('\n')?713:709),t.includes('\n')?1.6:1.75)});

 /* --- menu block --- */
 {const g=k.group(f,(X(127)+X(409))/2,(Y(724.5)+Y(927))/2,Z),w=X(409)-X(127),h=Y(724.5)-Y(927),s=rrect(w,h,U(1.2)),dx=X(266)-X(268),dy=Y(825.5)-Y(825.7),iw=X(395)-X(137),ih=Y(732)-Y(919);
  s.holes.push(new T.Path([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>new T.Vector2(dx+a*iw/2,dy+b*ih/2))));g.add(k.ext(s,U(1.6),BLK,.012));
  const sw=X(372)-X(148),sh=Y(743)-Y(908),sx=(X(148)+X(372))/2-(X(127)+X(409))/2,sy=(Y(743)+Y(908))/2-(Y(724.5)+Y(927))/2,z1=U(1.5),z0=U(.35),
  o=[[dx-iw/2,dy-ih/2],[dx+iw/2,dy-ih/2],[dx+iw/2,dy+ih/2],[dx-iw/2,dy+ih/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];for(let a=0;a<4;a++){const b=(a+1)%4;v.push(...o[a],z1,...o[b],z1,...i[b],z0,...o[a],z1,...i[b],z0,...i[a],z0)}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.computeVertexNormals();g.add(k.mesh(q,M('#1a1b1d',.5)));
  add(g,k.screen(sw,sh,1280,(x,cw,ch,st)=>{x.save();x.scale(2,2);LCD(x,st.ui||null);x.restore()}),sx,sy,z0+.004);P('lcd',g,{zoom:7.5,at:[sx,sy,U(1.6)]})}
 knob('select',X(436),Y(776),5.4,12);dot('selectled',X(416),Y(811),'#f2c53d',.8);txt('SELECT',X(424),Y(811),1.75,'left');
 btn('menu',X(436),Y(833));txt('MENU',X(436),Y(849));box(411,856,461,980);
 btn('custom12',X(436),Y(872));txt('2',X(436),Y(887));btn('custom12',X(436),Y(906));txt('1',X(436),Y(922));btn('custompaint',X(436),Y(940));txt('PAINT',X(436),Y(955.5));txt('CUSTOM',X(436),Y(970));
 for(const x of[144,221,298.5,376])knob('adj',X(x),Y(957),5.6,11.8);

 /* --- function block --- */
 pill('sceneled',X(131),Y(993));txt('SCENE FILE',X(184),Y(988.5),1.9);
 [168,212,256,300,344].forEach((x,i)=>{btn('scene',X(x),Y(1006));txt(String(i+1),X(x),Y(1022.5))});ln([[X(275),Y(1006)],[X(281),Y(1006)]]);ln([[X(319),Y(1006)],[X(325),Y(1006)]]);
 btn('expand',X(388),Y(1006));txt('EXPAND',X(388),Y(1022.5),1.65);btn('store',X(432),Y(1006),'r',{g:1,bar:1});txt('STORE',X(432),Y(1027),1.65);
 box(199,1031,273.5,1104);box(277.5,1031,352,1104);box(355.5,1031,460.5,1104);
 arrow('nd',X(215.5),Y(1047),1,'p');arrow('nd',X(215.5),Y(1086.5),0,'p');win('ndwin',238,1051,263,1092.5,'1',{mid:1,px:128,k:.5});dot('ndcc-std',X(250.5),Y(1042),null,.8);txt('ND',X(250.5),Y(1099));
 arrow('cc',X(335.5),Y(1047),1,'p');arrow('cc',X(335.5),Y(1086.5),0,'p');win('ccwin',287.5,1051,313,1092.5,'b',{mid:1,px:128,k:.5});dot('ndcc-std',X(300),Y(1042),null,.8);txt('CC',X(300),Y(1099));
 arrow('gain',X(443.5),Y(1047),1);arrow('gain',X(443.5),Y(1086.5),0);win('gainwin',363,1051,415,1092.5,'0',{k:.5});dot('gain-std',X(389),Y(1042),null,.8);txt('MASTER GAIN',X(389),Y(1099));
 hole(X(150),Y(1065),.75);
 {const g=k.group(f,X(140.5),Y(1130),Z);g.add(k.rbox(X(156)-X(125),Y(1087)-Y(1173),U(1.1),U(4),RUB,.014));add(g,k.rbox(U(4),U(5.4),U(1.8),U(1),RUB,.014),-U(3.8),-U(6.2),0);const m='#6f7577',L=(a,b,c,d)=>{const q=k.box(Math.hypot(c-a,d-b),U(.45),.006,m);q.rotation.z=Math.atan2(d-b,c-a);add(g,q,(a+c)/2,(b+d)/2,U(1.1))};
  L(0,-U(2.6),0,U(5.4));L(0,-U(.6),-U(2.1),U(1.4));L(-U(2.1),U(1.4),-U(2.1),U(2.8));L(0,U(.6),U(2.1),U(2.4));L(U(2.1),U(2.4),U(2.1),U(3.8));add(g,k.cyl(U(.8),.006,m),0,-U(2.8),U(1.1));add(g,k.plate([[-U(.8),0],[U(.8),0],[0,U(1.5)]],.006,m,.001),0,U(5.2),U(1.1));add(g,k.cyl(U(.6),.006,m),-U(2.1),U(3.2),U(1.1));add(g,k.box(U(1.1),U(1.1),.006,m),U(2.1),U(4.2),U(1.1));P('usb',g,{zoom:6,at:[0,0,U(1.1)]})}
 btn('absolute',X(225),Y(1146),'w',{g:1});txt('ABSOLUTE',X(225),Y(1164.5),1.65);ln([[X(198),Y(1146)],[X(181.5),Y(1146)],[X(181.5),Y(1190)]]);
 box(260,1109,460.5,1188);lampT('deg',X(284),Y(1128.5),'DEG');[[330,'SLS'],[366.5,'SHT'],[403,'ECS']].forEach(([x,t])=>lampT('shutmode',X(x),Y(1116.5),t,t=='SHT'));
 btn('shuton',X(284),Y(1158));txt('ON',X(284),Y(1176));win('shutwin',314,1131,420,1172,'125',{k:.6});txt('SHUTTER',X(367),Y(1179));arrow('shut',X(443.5),Y(1131.5),1);arrow('shut',X(443.5),Y(1171),0);

 /* --- white and black balance --- */
 ln([[X(119),Y(1190)],[X(460),Y(1190)],[X(460),Y(1266)],[X(388.5),Y(1266)],[X(388.5),Y(1343)],[X(119),Y(1343)],[X(119),Y(1190)]]);
 const RGB=['#a80f1c','#0a6a54','#0a5fae'];[157,249,341].forEach((x,i)=>{knob('white',X(x),Y(1222),5.4,9.3,{tri:1,ring:RGB[i]});knob('black',X(x),Y(1295),4.7,8.9,{tri:1,ring:RGB[i]})});
 txt('WHITE',X(201),Y(1256.5),2.1);ln([[X(157.5),Y(1249)],[X(157.5),Y(1257)],[X(175),Y(1257)]]);ln([[X(226),Y(1257)],[X(340.5),Y(1257)],[X(340.5),Y(1249)]]);
 txt('BLACK/FLARE',X(226),Y(1330.5),2.1);ln([[X(157.5),Y(1322)],[X(157.5),Y(1330)],[X(175),Y(1330)]]);ln([[X(324),Y(1330)],[X(340.5),Y(1330)],[X(340.5),Y(1322)]]);
 btn('flare',X(299),Y(1326),'b',{g:1});knob('detail',X(427),Y(1222),4.7,6);txt('DETAIL',X(427),Y(1245));knob('assign',X(427),Y(1296),4.7,6);txt('ASSIGN\nABLE',X(427),Y(1326),1.6);dot('assignled',X(398),Y(1330),'#4fd06a',.8);
 /* SENS and COARSE are the same on both */
 knob('sens',X(427),Y(1361),3.5,4.6,{n:20,line:1});txt('SENS',X(427),Y(1383.5));knob('coarse',X(427),Y(1414),3.5,4.6,{n:20,line:1});
 {for(const s of[-1,1]){const A=new T.Shape,r=U(5.9);A.absarc(0,0,r,PI/2+s*.15,PI/2+s*2.25,s<0);A.absarc(0,0,r-U(.32),PI/2+s*2.25,PI/2+s*.15,s>0);A.closePath();add(f,k.ext(A,.006,LINE,0),X(427),Y(1414),Z);const a=PI/2+s*2.35,q=k.plate([[-U(.8),0],[U(.8),0],[0,U(1.7)]],.006,LINE,.001);q.rotation.z=a+(s>0?0:PI);add(f,q,X(427)+Math.cos(a)*U(5.75),Y(1414)+Math.sin(a)*U(5.75),Z)}
 txt('CLOSE',X(414),Y(1438.5),1.45);txt('OPEN',X(440),Y(1438.5),1.45);txt('COARSE',X(427),Y(1449))}

 /* --- iris, master black and panel control --- */
 const tally=(x,w,h)=>{x.fillStyle='#120b09';x.fillRect(0,0,w,h);const n=[8,11],G=['   #    ','  ##    ','   #    ','   #    ','   #    ','   #    ','  ###   '];for(let r=0;r<16;r++)for(let c=0;c<16;c++){const on=G[r-4]?.[c-5]=='#';x.fillStyle=on?'#ff5a1f':'#24140f';x.beginPath();x.arc((c+.5)*w/16,(r+.5)*h/16,w/16*(on?.4:.28),0,7);x.fill()}};
 const lcdI=[['D EXT'],['EXT'],['F DROP'],['']];
 if(OLD){
  win('tally',124,1355,201,1433,'',{draw:tally});btn('irisactive',X(231),Y(1370),'g',{g:1,bar:1});txt('IRIS/MB\nACTIVE',X(231),Y(1396),1.6);
  win('iriswin',124,1449,201,1490,'4.0');txt('IRIS',X(162),Y(1497.5));win('mbwin',124,1505,201,1545.5,'0.0');txt('MASTER BLACK',X(162),Y(1552.5));
  btn('irisrel',X(231),Y(1458),'p');txt('RELATIVE',X(231),Y(1476),1.65);btn('mbrel',X(231),Y(1513.5),'p');txt('RELATIVE',X(231),Y(1531.5),1.65);
  for(let i=0;i<16;i++)lampT('irisled',X(267),Y(1445+i*11.02),{1:'2.0',3:'2.8',5:'4',11:'11',13:'16',15:'CLS'}[i]||'').scale.x=.72;
  lcdI.forEach(([t],i)=>lampT('extind',X(427),Y(1490+i*14.8),t));
  btn('autoiris',X(427),Y(1581),'b',{g:1,az:.4});txt('AUTO\nIRIS',X(427),Y(1603.5),1.6);btn('call',X(427),Y(1630),'r',{bar:1,az:.4});txt('CALL',X(427),Y(1652));
  btn('f34',X(147),Y(1569));txt('F3',X(147),Y(1586));btn('f34',X(229),Y(1569));txt('F4',X(229),Y(1586));
  btn('panel',X(147),Y(1622),'g',{g:1,bar:1,w:8.4,h:8.4});txt('PANEL\nACTIVE',X(147),Y(1657),1.6);
  pill('network',X(188),Y(1593));txt('NETWORK',X(188),Y(1604),1.45);pill('alarm',X(188),Y(1615));txt('ALARM',X(188),Y(1626),1.45);pill('cable',X(188),Y(1637),'#35d17a');txt('CABLE',X(188),Y(1648),1.45);
  btn('preview',X(229),Y(1622),'w',{w:8.4,h:8.4});txt('PREVIEW',X(229),Y(1651),1.65);txt('IRIS',X(269),Y(1653));
  ln([[X(111),Y(1558.5)],[X(250),Y(1558.5)],[X(250),Y(1661)],[X(405),Y(1661)],[X(405),Y(1617)],[X(467),Y(1617)]]);
  /* curved plate with a slot, and the lever on a stem */
  const g=k.group(f,X(323),Y(1527.5),0),w=(378-280)/3.667,h=(1628-1427)/3.667,dome=y=>9*(1-Math.pow(Math.abs(y)/(h/2),2.2)),hw=y=>{const r=2.4,e=Math.abs(y)-(h/2-r);return w/2-(e>0?r-Math.sqrt(Math.max(0,r*r-e*e)):0)},sl=y=>{const r=7.4,L=24-r,e=Math.abs(y)-L;return e<=0?r:e<r?Math.sqrt(r*r-e*e):0};
  const pos=[],tri=(...a)=>a.forEach(p=>pos.push(U(p[0]),U(p[1]),U(p[2]))),qd=(a,b,c,d)=>tri(a,b,c,a,c,d),dx=X(323)/U(1)-X(329)/U(1),N=360;
  for(let i=0;i<N;i++){const y0=-h/2+h*i/N,y1=-h/2+h*(i+1)/N,z0=dome(y0)+.6,z1=dome(y1)+.6,L=[-dx-hw(y0),-dx-hw(y1)],Q=[-dx+hw(y0),-dx+hw(y1)],s0=sl(y0),s1=sl(y1);
   qd([L[0],y0,z0],[-s0,y0,z0],[-s1,y1,z1],[L[1],y1,z1]);qd([s0,y0,z0],[Q[0],y0,z0],[Q[1],y1,z1],[s1,y1,z1]);
   qd([L[0],y0,.2],[L[0],y0,z0],[L[1],y1,z1],[L[1],y1,.2]);qd([Q[0],y0,z0],[Q[0],y0,.2],[Q[1],y1,.2],[Q[1],y1,z1]);
   if(s0||s1){qd([-s0,y0,z0],[-s0,y0,z0-4],[-s1,y1,z1-4],[-s1,y1,z1]);qd([s0,y0,z0-4],[s0,y0,z0],[s1,y1,z1],[s1,y1,z1-4]);qd([-s0,y0,z0-4],[s0,y0,z0-4],[s1,y1,z1-4],[-s1,y1,z1-4])}}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.computeVertexNormals();const o=k.mesh(q,M('#0d0e0f',.6).clone());o.material.side=T.DoubleSide;g.add(o);
  const lv=k.group(g,0,0,0),lathe=(pr,m,seg=72)=>{const q=new T.LatheGeometry(pr.map(([r,z])=>new T.Vector2(U(r),U(z))),seg);q.rotateX(PI/2);const o=k.mesh(q,m.clone());o.material.side=T.DoubleSide;return o};
  lv.add(lathe([[3,5],[3,12.7],[7,12.7],[14.3,19.5],[14.3,23.2],[17.6,23.2]],BLK));lv.add(lathe([[17.4,30.8],[17.7,31.6],[17.7,54.5],[17.1,56.5],[15.2,57.5],[9,57.8],[4.2,57.8],[4.2,56.6],[.01,56.6]],M('#151617',.5)));lv.add(lathe([[16.6,30.4],[16.6,31.2]],DARK));
  const top=k.group(lv,0,0,U(57.8));add(top,k.cyl(U(3.4),U(.6),BLK),0,0,-U(1.2));add(top,k.box(U(.6),U(3),.01,'#eef0ef'),0,U(1.6),-U(.6));for(let i=0;i<7;i++){const a=PI/2+(i-3)*PI/4;add(top,k.cyl(U(i==3?.55:.45),.006,'#eef0ef'),Math.cos(a)*U(6.5),Math.sin(a)*U(6.5),0)}add(top,k.cyl(U(1.9),.004,DARK),0,-U(10.6),0);
  P('irislever',g,{zoom:9,at:[0,0,U(57.8)],n:[.25,-.2,1]});
  const mb=k.group(g,0,0,U(23.2)),rg=k.group(mb,0,0,0);rg.add(lathe([[14,0],[17.2,0],[17.2,7.4],[14,7.4]],BLK));for(let i=0;i<56;i++){const a=i/56*PI*2,b=k.box(U(.8),U(1),U(6.9),BLK);b.rotation.z=a;add(rg,b,Math.cos(a)*U(17.4),Math.sin(a)*U(17.4),U(3.7))}P('mbring',mb,{zoom:8,at:[U(17.6),0,U(3.7)],n:[1,-.2,.7]})}
 else{const W2=(id,a,b,c,d,s,o={})=>win(id,a,b,c,d,s,{X:X1,Y:Y1,...o});
  btn('irisactive',X1(305),Y1(1007),'g',{g:1,bar:1});txt('IRIS/MB\nACTIVE',X1(305),Y1(1027.5),1.6);btn('autoiris',X1(376),Y1(1007),'b',{g:1});txt('AUTO\nIRIS',X1(376),Y1(1028),1.6);btn('irisrel',X1(412),Y1(1007),'p');txt('RELATIVE',X1(412),Y1(1025),1.65);
  W2('mbwin',287,1038,349,1070,'0.0');W2('iriswin',362,1038,424.5,1070,'4.0');W2('tally',438.5,1010.5,500,1072.5,'',{draw:tally});
  knob('mbknob',X1(320),Y1(1100),5.7,13.6);txt('MASTER BLACK',X1(319),Y1(1122.5));lcdI.forEach(([t],i)=>lampT('extind',X1(377.5),Y1(1099+i*11.7),t));
  btn('call',X1(308),Y1(1160),'r',{bar:1});txt('CALL',X1(308),Y1(1177));btn('f34',X1(343),Y1(1160));txt('F3',X1(343),Y1(1177));btn('panel',X1(308),Y1(1197),'g',{g:1,bar:1,w:8.4,h:8.4});txt('PANEL\nACTIVE',X1(308),Y1(1223.5),1.6);btn('f34',X1(343),Y1(1197));txt('F4',X1(343),Y1(1220));
  pill('network',X1(377.5),Y1(1157));txt('NETWORK',X1(377.5),Y1(1166),1.45);pill('alarm',X1(377.5),Y1(1175.5));txt('ALARM',X1(377.5),Y1(1184.5),1.45);pill('cable',X1(377.5),Y1(1194),'#35d17a');txt('CABLE',X1(377.5),Y1(1203),1.45);
  ln([[X1(279),Y1(1146)],[X1(394),Y1(1146)],[X1(394),Y1(1228)],[X1(558),Y1(1228)]]);txt('IRIS',X1(542),Y1(1221.5));
  const c=[X1(475),Y1(1157)];for(const a of[PI/2,PI/2+2.19,PI/2-2.19]){const q=k.box(U(1.4),U(2.8),.006,'#8b9092');q.rotation.z=a-PI/2;add(f,q,c[0]+Math.cos(a)*U(25.4),c[1]+Math.sin(a)*U(25.4),Z)}
  const lathe=(pr,m)=>{const q=new T.LatheGeometry(pr.map(([r,z])=>new T.Vector2(U(r),U(z))),96);q.rotateX(PI/2);const o=k.mesh(q,m.clone());o.material.side=T.DoubleSide;return o};
  const g=k.group(f,c[0],c[1],0);g.add(lathe([[23,.3],[23,3.7],[22.4,4],[17.4,4],[17.4,.3]],BLK));for(let i=0;i<72;i++){const a=i/72*PI*2,b=k.box(U(.5),U(1.1),U(3.4),BLK);b.rotation.z=a;add(g,b,Math.cos(a)*U(22.9),Math.sin(a)*U(22.9),U(2))}add(g,k.box(U(.7),U(5.2),.008,'#eef0ef'),0,U(20),U(4));P('irisgauge',g,{turn:1,zoom:7.5,at:[-U(20),0,U(4)]});
  const h=k.group(f,c[0],c[1],0);h.add(lathe([[17.2,.6],[17.2,16.2],[16.6,17.3],[15.4,17.8],[14.2,17.8],[13.9,17.5],[.01,17.5]],M('#151617',.5)));for(let i=0;i<48;i++){const a=i/48*PI*2,b=k.box(U(.7),U(1.1),U(14.6),BLK);b.rotation.z=a;add(h,b,Math.cos(a)*U(17.2),Math.sin(a)*U(17.2),U(8.2))}add(h,k.plate([[0,U(2.2)],[U(1.6),-U(2.2)],[-U(1.6),-U(2.2)]],.01,'#eef0ef',.002),0,U(10.4),U(17.5));P('irisknob',h,{turn:1,zoom:7.5,at:[0,0,U(17.6)]})}

 /* ===== connector panel: slanted, set back in the case. a = across as you look at it, d = mm behind the front ===== */
 {const t=Math.atan2(22,121),g=new T.Group,c=Math.cos(t),s=Math.sin(t),BK=[0,-.65,.75];g.matrixAutoUpdate=true;g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,s,c),new T.Vector3(0,c,-s)));k.put(null||f.parent,g,0,Y(761),-U(50.9));
  const at=(a,d,z=0)=>[U(a),U((50.9-d)/c),z],J=(o,a,d,z)=>add(g,o,...at(a,d,z));
  const cov=rrect(U(100.6),U(33.8),U(.6)),ho=new T.Path([[-44.8,61],[44.8,61],[44.8,38.4],[42.9,34.9],[-42.9,34.9],[-44.8,38.4]].map(([a,d])=>new T.Vector2(U(a),U((50.9-d)/c))));cov.holes.push(ho);add(g,k.ext(cov,U(1.6),CASE2,0),0,0,0);
  add(g,k.box(U(90),U(27.5),.01,CASE),0,U(2.8),.004);const z=.01,tx=(q,a,d,h=2)=>J(k.text(q,{h:U(h),color:'#1b1e1f'}),a,d,z+.003);
  tx('REMOTE',-16.2,37,2.4);for(const a of[-33.1,.75])J(k.box(U(16.5),U(.45),.004,'#1b1e1f'),a,37,z);
  for(const[id,a,l]of[['ccu',-34.8,'CCU/CNU'],['aux',-17.7,'AUX']]){const q=k.group(g,...at(a,48.8,z));q.add(k.tube(U(5.6),U(5.4),U(4.1),U(6.5),NIC));q.add(k.cyl(U(4.1),U(5.2),M('#3a3f45',.6)));add(q,k.box(U(1.2),U(1),U(.9),NIC),0,U(3.6),U(5.2));for(let i=0;i<8;i++){const b=PI/2+(i+.0)/7*PI*2,o=i==7?[0,0]:[Math.cos(b)*U(2.5),Math.sin(b)*U(2.5)];add(q,k.cyl(U(.42),.008,DARK,{seg:12}),o[0],o[1],U(5.2))}for(const[x,y]of[[-5.6,6.4],[5.6,-6.4]])add(q,cross(U(2)),U(x),U(y),0);P(id,q,{zoom:5.5,at:[0,0,U(6.5)],n:BK});tx(l,a-.4,58.6)}
  {const q=k.group(g,...at(.9,45.4,z));q.add(k.frame(U(16),U(13.8),U(2),U(.9),U(.4),NIC));q.add(k.box(U(14.4),U(12.2),.02,NIC));add(q,k.box(U(12.9),U(7),.012,DARK),0,U(.4),.02);add(q,k.box(U(6.2),U(1.3),.012,DARK),0,-U(3.7),.02);add(q,k.box(U(3.8),U(1.2),.012,DARK),0,-U(4.9),.02);for(let i=0;i<8;i++)add(q,k.box(U(.5),U(2.4),.008,GOLD),U(-4.45+i*1.27),U(2.4),.028);P('lan',q,{zoom:5.5,at:[0,0,U(2)],n:BK});
   const n=k.group(g,...at(.9,58.2,z)),b=(x,y,w,h)=>add(n,k.box(U(w),U(h),.004,'#1b1e1f'),U(x),U(y),0);for(const[x,y]of[[0,1.8],[-1.9,-1.6],[1.9,-1.6]]){add(n,k.frame(U(1.7),U(1.4),.005,U(.3),U(.05),'#1b1e1f'),U(x),U(y),0)}b(0,.1,6,.35);b(0,.6,.35,1.1);b(-1.9,-.4,.35,1);b(1.9,-.4,.35,1)}
  {const q=k.group(g,...at(27.7,46.2,z)),D=(w,h,e)=>[[-w/2,h/2],[-w/2+e,-h/2],[w/2-e,-h/2],[w/2,h/2]].map(p=>p.map(U)).reverse();q.add(k.plate(D(20,11.4,1.6),U(.9),NIC,.01));add(q,k.plate(D(16.6,8.4,1.4),U(5),NIC,.012),0,0,0);add(q,k.plate(D(15,6.9,1.2),U(.4),M('#3a3f45',.6),.004),0,0,U(4.8));for(let i=0;i<9;i++){const u=i<5;add(q,k.cyl(U(.62),.008,DARK,{seg:12}),U((u?i-2:i-6.5)*2.76),u?U(1.45):-U(1.4),U(5.2))}for(const x of[-12.6,12.6]){add(q,k.cyl(U(2.9),U(4.4),NIC,{seg:6}),U(x),0,0);add(q,k.cyl(U(1.1),.006,DARK),U(x),0,U(4.4))}P('extio',q,{zoom:5.5,at:[0,0,U(5)],n:BK});tx('EXT I/O',27.7,58.6)}}
}
const url='https://www.adorama.com/col/productManuals/SORCP3500.pdf',img=n=>'https://www.adorama.com/images/Large/sorcp3500'+n+'.jpg';
Guide({title:'Sony RCP-3500',maker:'Sony',intro:'A control panel for studio cameras. The camera shader sets iris, gain, colour and shutter from here, while the operator only films. Click any part to see what it does.',example:'gain',
 models:[{id:'rcp3500',n:'RCP-3500',over:{title:'Sony RCP-3500'}},{id:'rcp3501',n:'RCP-3501',over:{title:'Sony RCP-3501',intro:'A control panel for studio cameras, with a knob for the iris where the RCP-3500 has a lever. The camera shader sets iris, gain, colour and shutter from here. Click any part to see what it does.'}}],
 manual:{name:'RCP-3500/RCP-3501 Operating Instructions (PDF)',url,offset:3,date:'Sony, document 5-017-036-12(1), © 2019',note:'The dealer Adorama hosts this copy of Sony\'s manual. The page numbers here are the printed ones. The PDF has three more pages at the front, so page 12 is page 15 of the PDF.'},
 groups:[{id:'cam',n:'Camera and panel buttons',zoom:11},{id:'menu',n:'Touch screen and menu',zoom:10},{id:'func',n:'Scene files, filters, gain, shutter',zoom:10},{id:'bal',n:'White, black and detail',zoom:9},{id:'iris',n:'Iris and master black',zoom:10},{id:'stat',n:'Panel control and status',zoom:9},{id:'conn',n:'Connectors and case',zoom:12}],
 views:{three:{n:'Overview',az:-24,el:10,d:19.5},front:{n:'Front',az:0,el:0,d:19},up:{n:'Upper half',az:0,el:0,d:9.5,t:[0,2.6,0]},low:{n:'Lower half',az:0,el:0,d:9.5,t:[0,-2.5,0]},side:{n:'Side',az:90,el:0,d:19},rear:{n:'Back',az:180,el:0,d:19},con:{n:'Connectors',az:180,el:38,d:8,t:[0,3.8,-1]}},
 center:[0,0,-.4],floor:-5.4,dist:19.5,controls,build,start:{n:'Pick a control',what:'Drag to turn the panel. Click a button, knob, lamp or connector to read what it does, or start with the buttons below the model. The touch screen further down works, and the screen on this model shows the same.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Check that PANEL ACTIVE or PARA is lit.','Press the upper MASTER GAIN button for more gain and a brighter picture.','Press the lower one for less gain and a darker picture. Hold it to keep going.','The window shows the gain in dB.'],c:['gain','gainwin','panel'],p:[12,15]},
 {n:'Open or close the iris',say:'aperture, exposure, brighter, darker, diafragma, f-stop',steps:['Check that IRIS/MB ACTIVE is lit and AUTO IRIS is off.','Move the IRIS lever. The window shows the F-number.','Use COARSE for a larger change when IRIS RELATIVE is lit.'],c:['irislever','iriswin','irisactive'],m:A,p:[14,15]},
 {n:'Open or close the iris',say:'aperture, exposure, brighter, darker, diafragma, f-stop',steps:['Check that IRIS/MB ACTIVE is lit and AUTO IRIS is off.','Turn the IRIS knob. The window shows the F-number.','Use COARSE for a larger change when IRIS RELATIVE is lit.'],c:['irisknob','iriswin','irisactive'],m:B,p:[14,15]},
 {n:'Set the limits of the iris control',say:'iris range, sens, coarse, iris too sensitive, bereik diafragma',steps:['Turn IRIS RELATIVE off.','Set the lower limit, on the closed side, with COARSE.','Then set the upper limit, on the open side, with SENS.'],c:['coarse','sens','irisrel'],p:15},
 {n:'Let the camera set the iris',say:'auto iris, automatic exposure, automatisch diafragma',steps:['Press AUTO IRIS so that it lights.','Make the picture a little brighter or darker with the iris control.','Which part of the picture counts most is in Paint > Auto Iris > Pattern.'],c:['autoiris'],go:F('Auto Iris'),p:[14,36]},
 {n:'Set the white balance by itself',say:'auto white balance, awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Point the camera at something white.','Press WHITE in the AUTO SETUP block. It lights while it works.','It goes out when it is done.'],c:['awb'],p:[11,31]},
 {n:'Correct the white balance by hand',say:'paint, too red, too blue, less red, less blue, match cameras, kleur bijregelen',steps:['Look if ABSOLUTE is lit. Turn it off to start from the value you have.','Turn the WHITE knobs: red on the left, green in the middle, blue on the right.','The status screen shows the values.'],c:['white','absolute'],go:'status',p:[13,28]},
 {n:'Correct the blacks by hand',say:'black balance, coloured shadows, black level, zwart',steps:['Check that FLARE is not lit.','Turn the BLACK/FLARE knobs: red, green and blue.','BLACK in the AUTO SETUP block does it by itself.'],c:['black','flare','abb'],p:[11,13]},
 {n:'Raise or lower the black level',say:'master black, pedestal, shadows, milky picture, zwartniveau',steps:['Check that IRIS/MB ACTIVE is lit.','Turn the ring around the iris lever.','Read the value in the MASTER BLACK window.'],c:['mbring','mbwin','irisactive'],m:A,p:14},
 {n:'Raise or lower the black level',say:'master black, pedestal, shadows, milky picture, zwartniveau',steps:['Check that IRIS/MB ACTIVE is lit.','Turn the MASTER BLACK knob.','Read the value in the MASTER BLACK window.'],c:['mbknob','mbwin','irisactive'],m:B,p:14},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Press one of the ND buttons. If they were off, this first press only gives you control.','Press up or down for another filter.','The window shows the number of the filter.'],c:['nd','ndwin'],p:12},
 {n:'Change the shutter speed',say:'shutter, motion blur, flicker, led wall, sluitertijd',steps:['Press ON next to the shutter window.','Press up for a faster shutter, down for a slower one.','For screens that flicker, choose ECS on the Shutter page of the Paint menu.'],c:['shuton','shut','shutwin'],go:F('Shutter'),p:[12,35]},
 {n:'Make the picture sharper or softer',say:'detail, sharpness, soft skin, scherpte',steps:['Turn the DETAIL knob.','For faces only, use SKIN DETAIL.'],c:['detail','skin'],go:F('Detail'),p:[10,13]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Press STORE. It flashes.','Press a SCENE FILE number from 1 to 5. STORE goes out.','Press that number later to use the look. For more than 5, press EXPAND.'],c:['store','scene','expand'],go:'act:store',p:12},
 {n:'Take control of the camera',say:'nothing works, buttons do nothing, panel locked, geen controle',steps:['Press PANEL ACTIVE. It turns on IRIS/MB ACTIVE too.','To work together with another panel, press PARA.','In MCS mode without a master device, hold PANEL ACTIVE for a while.'],c:['panel','para','irisactive'],p:[8,14,15]},
 {n:'Turn the camera on or off',say:'camera power, cam pw, start camera, camera aanzetten',steps:['Press CAM PW while it flashes slowly.','It flashes fast while the camera starts, and then stays on.'],c:['campw'],p:10},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Press BARS. It lights.','Press it again to go back to the picture.'],c:['bars','test'],p:10},
 {n:'Open the hidden Paint and Maintenance menus',say:'engineer mode, paint menu missing, maintenance, verborgen menu',steps:['Press MENU, Config, RCP and Security.','Press Engineer Mode so that it lights.','Press Exit until you see Category Select. File, Maintenance and Paint are there now.'],c:['menu','lcd'],go:'act:eng',p:18},
 {n:'Set the IP address',say:'network, lan, tcp ip, connect, netwerk',steps:['Turn on engineer mode.','Open Config > RCP > Network > TCP/IP.','Press a field, type the number, and press the arrow for the next field.','Press Set and then Exit.'],c:['lan'],go:'tcp',p:[18,20]},
 {n:'Control another camera with this panel',say:'rcp assign, switch camera, camera number, andere camera',steps:['The system must be in MCS mode.','Turn on engineer mode and open Config > RCP Assign.','Choose the camera with the left knob and press Set.'],c:['tally'],go:'assignrcp',p:53}],
 menus:{frame:'menu.html',title:'Touch screen',intro:'This is a working copy of the touch screen, with the SELECT knob, the MENU and CUSTOM buttons and the four knobs. The lists below hold every item of the menus.',tabs},
 modelNote:'Size and outline follow the dimension drawings on pages 59 and 60. The places of the parts follow those drawings and the ones on pages 9 to 16, and the colours follow Sony\'s product pictures of the RCP-3500. No maker logos are shown.',
 unsure:['The colours of the RCP-3501. We only found pictures of the RCP-3500.','How lamps and buttons look when they are off. The pictures show one state.','The two sunk holes on the back, and the notch and the circle at the lower end. Sony draws them but does not describe them.','The contacts inside the connectors.','The small hole at the top and the one near the USB cover. The manual does not say what they are for.'],
 gaps:['The numbers in the windows of the model, such as 125 and 4.0, are the ones in Sony\'s product picture. They do not change here.',
 'Some lamps of the iris scale are hidden behind the lever in the pictures, so their texts are left out.',
 {t:'The iris scale and the PREVIEW button are only on the RCP-3500.',m:B},
 'The manual prints the screens in black and white. Only the status screen is in a product picture, so the colours of the other screens follow that one.',
 'The manual draws about 45 screens. The other pages, such as most of Paint, File, Maintenance and Config, are in the copy as plain lists on a green page.',
 'Message screens, such as the one after Save, are not drawn in the manual. The copy shows a simple one of our own.',
 'The manual gives no range for most values, so those stay as they are drawn.',
 'The manual does not say what CUSTOM 1 and 2, F1 to F4 and the ASSIGNABLE knob do from the factory. It does not name the fifth page of Display/Sound either.',
 'On the Function page, ENC and SEQ turn R, G and B off in the copy. The manual does not say that.',
 'The manual gives no weight for the RCP-3501 by itself. The 1.7 kg is listed for both.'],
 sources:[['RCP-3500, front',''],['RCP-3500, second picture','_1'],['RCP-3500, third picture','_2']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}
