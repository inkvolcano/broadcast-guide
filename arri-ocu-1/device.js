/* ARRI OCU-1 guide: content. Everything comes from ARRI's user manual of 17 December 2018 (SUP 2.0); p = page in that PDF. The 3D model is in model.js, the display in lcd.js, the screens in menus.js and menu.html. */
{
const MAN='https://www.arri.com/resource/blob/77688/e0c8d05da36659dae1a640166a202675/ocu-1-manual-data.pdf',REL='https://www.arri.com/resource/blob/77722/ea62b15f91c924a7ae40ed14937ad2c9/ocu-1-release-notes-data.pdf';
const C=[
{id:'lcd',n:'Touch display',g:'ctrl',what:'Round color display for all settings. The ring around it shows the motor position, your limits and the camera status.',pos:[['Swipe left or right','Next main screen'],['Hold 1 second','Open the settings of that screen'],['Tap','Choose'],['Swipe right in a menu','One step back']],p:[19,21,22,23],go:'motor',k:'screen touchscreen lcd'},
{id:'wheel',n:'Control wheel',g:'ctrl',what:'Drives focus, iris or zoom. With an ARRI SRH-3 remote head it can also drive the roll axis.',p:[12,19,26],go:'speed',try:[['Turn left','w:-1'],['Turn right','w:1']],k:'focus wheel knob ring'},
{id:'b1',n:'Button 1',label:'1',g:'ctrl',what:'You choose what it does. ARRI’s example puts camera user button 1 on it. Its outline lights up blue while you have taken control from the WCU-4.',p:[20,25,28,31],go:'btn',try:[['Press it','b1']],k:'user button soft button assign'},
{id:'b2',n:'Button 2',label:'2',g:'ctrl',what:'You choose what it does. ARRI’s example uses it to switch between focus, iris and zoom.',p:[20,25,28,31],go:'fiz',try:[['Press it','b2']],k:'user button soft button assign fiz'},
{id:'b3',n:'Button 3',label:'3',g:'ctrl',what:'You choose what it does. ARRI’s example puts the override on it.',p:[20,25,28,31],go:'ovr',try:[['Press it','b3']],k:'user button soft button assign override'},
{id:'lbus',n:'LBUS sockets',g:'conn',what:'Two sockets for the camera, lens motors, motor controller or power. LBUS links all devices with one cable from device to device.',warn:'Only use original ARRI or cmotion LBUS cables for external power. They protect against back currents that can cause fire.',spec:[['Voltage','10.5 to 34 V'],['Use','55 mA at 24 V'],['Pin 1','Ground'],['Pin 2','CAN-L'],['Pin 3','Power in or out'],['Pin 4','CAN-H'],['Cable, 0.8 m','K2.0006752'],['Cable to camera EXT, 0.8 m','K2.0009643'],['Cable to D-Tap, 0.8 m','K2.0006758']],p:[18,19,38,39,42,46],k:'power cable connector motor daisy chain'},
{id:'dove',n:'Dovetail mounting interface',g:'mount',what:'Back plate with a dovetail groove, for a clamp on 15 or 19 mm rods. You can turn it to another angle or swap it for the rosette bracket.',spec:[['Tool','2.5 mm Allen key'],['Order number','K2.0022269'],['Clamp console','K2.0006176']],p:[11,19,37],off:'rosette',k:'rod clamp back plate'},
{id:'mscr',n:'Mounting screws',g:'mount',what:'Two screws hold the back plate. Loosen them to turn the plate, take them out to change it.',spec:[['Tool','2.5 mm Allen key']],p:19,off:'rosette',k:'allen key'},
{id:'m38',n:'3/8" mounting point',g:'mount',what:'Thread on the left side for an arm or bracket, with two small holes beside it.',p:[12,19],k:'screw thread magic arm'},
{id:'rbr',n:'Rosette bracket',g:'mount',x:'rosette',what:'Optional plate that fits in place of the dovetail interface. It puts the unit on an ARRI rosette.',spec:[['Order number','K2.0020003'],['Size','78 x 44 x 33.5 mm'],['Weight','47.3 g']],p:[11,19,37,47],k:'arm handgrip extension'},
{id:'ros',n:'Rosette',g:'mount',x:'rosette',what:'Toothed ring that locks into the rosette of an arm or handgrip extension.',p:[19,40,47],k:'teeth'},
{id:'rknob',n:'Rosette screw knob',g:'mount',x:'rosette',what:'Turn it to tighten the bracket on the rosette.',p:[19,47],k:'tighten'},
{id:'bezel',n:'Front ring',g:'body',what:'Rough black ring around the display.',p:19,k:'edge grip'},
{id:'screw',n:'Housing screws',g:'body',what:'They hold the housing together. Never open it: repairs are for an ARRI service center.',p:[8,47],k:'repair open'},
{id:'label',n:'Type label',g:'body',what:'Shows the name, the two LBUS connections and the voltage.',p:[19,47],k:'serial number'}
];
const T=[
{n:'Take over focus from the WCU-4',say:'override, ovr, no control, overnemen, scherpte overnemen, geen controle, take control',steps:['Put OVR on one of the buttons.','Choose the axis, for example with a button that has FIZ.','Press the OVR button. The buttons light up blue and you have control.','Press it again to give control back.'],go:'ovr',c:'b3',p:[31,32]},
{n:'Choose focus, iris or zoom',say:'axis, change control, diafragma, scherpte, as kiezen, scherpstellen',steps:['Hold the motor screen for one second.','Open Axis and choose focus, iris or zoom.','Or use a button with FIZ, F/I or SET TO.'],go:'axis',c:'wheel',p:[27,29]},
{n:'Give a button another function',say:'assign user button, program, knop instellen, functie toewijzen',steps:['Swipe left to the button screen.','Hold the field of that button for one second.','Swipe up or down to the function and tap it.'],go:'btn',c:'b1',p:28},
{n:'Make the wheel faster or slower',say:'speed, ratio, sensitivity, sneller, langzamer, gevoeligheid',steps:['Hold the motor screen for one second and open Speed.','Choose a ratio. 4:1 is the fastest, 1:4 the slowest.','Or put SPD+ and SPD- on buttons.'],go:'speed',c:'wheel',p:[26,29]},
{n:'Turn the wheel the other way around',say:'reverse, wrong direction, omkeren, verkeerde kant op',steps:['Hold the motor screen for one second.','Change Direction.'],go:'dir',p:27},
{n:'Calibrate a motor',say:'calibrate, swipe up, new motor, kalibreren, motor',steps:['When the display shows Calibrate!, swipe up.','If you can skip it, swipe down.'],go:'cal',c:'lcd',p:26},
{n:'Set the motor torque',say:'force, stiff lens, motorkracht, zware lens',steps:['Hold the motor screen for one second and open Motor Torque.','Choose 1 to 4. A stiff lens needs a higher level.'],go:'torque',p:27},
{n:'Limit the range of the motor',say:'limits, end stop, begrenzen, bereik, stoppunt',steps:['Put LIM on a button.','Turn to the first place and press the button.','Turn to the second place and press it again.','Press it once more to remove the limits.'],go:'lim',p:29},
{n:'Start recording',say:'record, rec, roll, opnemen, opname starten',steps:['Put REC on a button.','Press that button to start and stop.'],go:'recb',p:29},
{n:'Use a user button of the camera',say:'false color, camera user button, ub1, gebruikersknop camera',steps:['Choose in the camera what its user button does.','Put UB1 to UB12 on a button of the OCU-1.','Tap the button screen to see which function it has.'],go:'ub',p:[28,30,43]},
{n:'Read the color of the ring',say:'gauge, green, red, blue, orange, kleur, tally, status',steps:['Green is standby and red is recording. Orange is pre-recording.','Grey means that the camera is not ready, for example without a card. Blue means no camera.'],go:'gauge',c:'lcd',p:24},
{n:'Lock the wheel or the touch screen',say:'lock, accidental touch, vergrendelen, blokkeren, slot',steps:['Put CTRL LCK or TCH LCK on a button.','Press it to lock, press it again to unlock.'],go:'clck',p:30},
{n:'The wheel does nothing',say:'control is locked, no control, not working, werkt niet, reageert niet, geblokkeerd',steps:['No control: the WCU-4 has this axis. Take it over with OVR.','Control is Locked: press the button with CTRL LCK.','Calibrate!: swipe up to calibrate the motor.'],go:'clck',c:'wheel',p:[26,30,31]},
{n:'Turn the picture upside down',say:'flip, rotate display, mounted upside down, beeld omdraaien, ondersteboven',steps:['Hold the SYSTEM screen for one second.','Tap Flip Display.'],go:'flip',p:33},
{n:'Make the display or buttons brighter',say:'brightness, dim, helderheid, dimmen, licht',steps:['Hold the SYSTEM screen for one second.','Open Display or Button and choose 1 to 5.'],go:'disp',p:33},
{n:'Keep the display on',say:'timeout, sleep, goes dark, scherm gaat uit, aan laten',steps:['Hold the SYSTEM screen for one second.','Open Disp. Timeout and choose NEVER.'],go:'tout',p:34},
{n:'Change the language',say:'language, taal, sprache, english, german',steps:['Hold the SYSTEM screen for one second.','Open Language and choose English, Spanish, Chinese or German.'],go:'lang',p:33},
{n:'Save or load settings',say:'presets, profile, instellingen bewaren, laden',steps:['Hold the SYSTEM screen for one second and open Presets.','Choose Save or Load. There are five places.'],go:'pre',p:34},
{n:'Reset to factory settings',say:'factory reset, default, fabrieksinstellingen, resetten',steps:['Hold the SYSTEM screen for one second and open Presets.','Choose Load, then Reset.'],go:'pre',p:34},
{n:'Mount it on rods',say:'rod clamp, 15mm, 19mm, bevestigen, stang, dovetail',steps:['Slide a clamp console into the dovetail groove on the back.','To change the angle, loosen the two screws with a 2.5 mm Allen key and turn the plate.'],c:'dove',p:[11,19]},
{n:'Mount it on a rosette',say:'rosette, handgrip, pan bar, rozet, handgreep',steps:['Take out the two screws with a 2.5 mm Allen key and remove the dovetail interface.','Fit the rosette bracket with the screws.','Tighten the bracket on the rosette with its knob.'],c:'rbr',p:[19,40]},
{n:'Update the software',say:'firmware, sup, update, bijwerken',steps:['Download the update from ARRI and read the release notes.','Connect the OCU-1 straight to a WCU-4, UMC-4 or AMC-1. A chain of devices can give an error.','Start the update there and keep the power on.'],c:'lbus',p:35},
{n:'Check which cameras work with it',say:'compatibility, compatible, red, sony, alexa mini, geschikt, welke camera',steps:['Lens motors work on ALEXA Plus, EV, LF, Mini and AMIRA. RED and Sony F5/F55 need a cforce mini RF for the override.','Look up your camera and its software version in the tables.'],c:'lbus',p:[43,44]},
{n:'Take the power off safely',say:'disconnect, unplug, stroom, loskoppelen',steps:['Pull both plugs out of the LBUS sockets.'],c:'lbus',p:36}
];
Guide({
 title:'OCU-1',maker:'ARRI',example:'override, button function, speed',
 intro:'ARRI Operator Control Unit, a small wheel with a round touch display. The camera operator uses it to take over focus, iris or zoom. Turn the model, tap a control and use the working touch screen.',
 manual:{name:'OCU-1 user manual (PDF)',url:MAN,date:'SUP 2.0, 17 December 2018',size:'50 pages',note:'Page links open the manual on ARRI’s own website.'},
 sources:[{n:'ARRI: OCU-1 release notes SUP 2.0, with known issues',url:REL},{n:'ARRI: OCU-1 product page, for the colors and label',url:'https://www.arri.com/en/cine-systems/electronic-control-system/ocu-1'}],
 dist:23,center:[0,-.2,0],floor:-6,extras:[{id:'rosette',n:'Rosette bracket'}],
 start:{n:'Tap any control',what:'Drag to turn the model. Tap a button or socket to read what it does. The touch screen below works like the one on the unit, and the display on the model follows it.'},
 groups:[{id:'ctrl',n:'Display, wheel and buttons',zoom:5},{id:'conn',n:'Sockets'},{id:'mount',n:'Mounting'},{id:'body',n:'Housing'}],
 controls:C,tasks:T,menus:{...OCUMENU},build:k=>OCU1.build(k),
 modelNote:'Built from the size drawing on page 47 and the pictures on pages 19, 25 and 32. 65.3 mm long, 44 mm across (47 mm at the wheel), 165.5 g. The colors follow ARRI’s product photos.',
 views:{main:{n:'Display and buttons',az:-28,el:30,d:23},front:{n:'Display',az:0,el:0,d:23},top:{n:'Top',az:0,el:88,d:23},left:{n:'Left side',az:-90,el:0,d:23},right:{n:'Right side',az:90,el:0,d:23},back:{n:'Back',az:205,el:14,d:23},bottom:{n:'Underside',az:0,el:-80,d:23}},
 unsure:['The size drawing gives the length and width. The size of small parts is measured in the pictures and can be some tenths of a millimeter off.','The small print and symbols on the label are left out. Gray lines show where they are.','The manual shows the rosette bracket apart from the unit. That its screw points away from the unit, and which way it hangs, is read from the shape of its screw slots.','The depth of the 3/8" thread and the inside of the sockets is simplified.'],
 gaps:[
  'The choices for Direction, Motor Side and REC Indicator are not named in the manual, and the Status and preset screens are not pictured. The practice display says so when you get there.',
  'The order of the button functions between the four on ARRI’s picture is taken from the table on pages 29 and 30.',
  'The manual does not say how to go through the menus with the buttons when Menu Control is on MULTI.',
  'The manual names the red lock and the texts Control is Locked and Touch Lock, but does not picture them. Their place on the display is ours.',
  'The lens values on the practice display are the ones on ARRI’s pictures. They do not change when you turn the wheel.',
  'ARRI’s pictures show a small gray square below the display. The manual does not say what it is.'
 ]
});
}
