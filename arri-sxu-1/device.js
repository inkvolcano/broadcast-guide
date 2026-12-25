/* ARRI SXU-1 guide: content. Everything comes from ARRI's instruction manual of 5 February 2014; p = page in that PDF. The 3D model is in model.js, the display in lcd.js, the screens in menus.js and menu.html. */
{
const MAN='https://www.arri.com/resource/blob/42848/486c18c74de380bace4c673a53ceb6c3/sxu-1-sup-1-0-user-manual-data.pdf';
const C=[
{id:'lcd',n:'Display',g:'front',what:'Shows the radio link, channel, lens axis and battery. The words in the four corners say what the keys above and below do.',p:10,go:'chn',k:'screen lcd'},
{id:'nup',n:'Upper keys',g:'front',what:'Two keys. Each one does what the word below it on the display says.',use:'On HOME: CAL and MENU. No word means that the key does nothing on that screen.',p:10,go:'cal',k:'navigation soft keys buttons'},
{id:'ndn',n:'Lower keys',g:'front',what:'Two keys. Each one does what the word above it on the display says.',use:'On HOME: LIMIT and K-LIM.',p:10,go:'limit',k:'navigation soft keys buttons'},
{id:'rec',n:'REC button',label:'REC',g:'front',what:'Starts and stops recording on the camera.',p:[10,27],try:[['Press it','rec']],k:'record roll start stop'},
{id:'led',n:'Status light',g:'front',what:'Shows what the camera is doing.',pos:[['Green','Ready to roll'],['Flashes red','Pre-recording'],['Red','Recording'],['Flashes green and red','Error'],['Off','No link to the camera']],p:[10,27],try:[['Ready','c:ready'],['Pre-recording','c:pre'],['Recording','c:rec'],['Error','c:err'],['Disconnected','c:none']],k:'led tally'},
{id:'power',n:'Power button',label:'⏻',g:'front',what:'Turns the unit on and off.',pos:[['Press','On. The connected lens motors calibrate by themselves'],['Hold for at least 3 seconds','Off. The display counts down. Let go earlier and it stays on']],p:[17,28],go:'offp',k:'switch off on'},
{id:'sensor',n:'Light sensor',g:'front',what:'Measures the light around you. In AUTO it sets the brightness of the display.',p:[10,24],go:'light',k:'brightness backlight'},
{id:'knob',n:'Control knob',g:'ctrl',what:'Drives one lens motor: focus, iris or zoom. You choose which one in MENU > Lens Axis.',use:'LIMIT makes the control finer, K-LIM makes it faster.',p:[8,9,20],go:'axis',try:[['Turn it','f:1'],['Turn it back','f:-1']],k:'focus wheel follow focus'},
{id:'ring',n:'Marking ring',g:'ctrl',what:'Plain white ring for your own marks. Write on it with a board marker.',use:'Pull it off to change it. Line up the notch with the nut on the unit and push the new ring on until you hear it snap.',spec:[['White ring','K2.72117.0'],['Calibrating ring','K2.0000848']],p:[8,29,35],k:'white ring focus marks scale'},
{id:'check',n:'Check mark',g:'ctrl',what:'The line that you read the marks on the ring against.',p:[8,9],k:'index witness mark pointer'},
{id:'nut',n:'Ring alignment nut',g:'ctrl',what:'Small nut on the edge of the ring mount. The notch in the marking ring fits around it, so a ring always goes back in the same place.',p:[8,29],k:'screw notch'},
{id:'ant',n:'Antenna',g:'conn',what:'Built-in antenna for ARRI’s white radio link to the camera or motor controller.',use:'You can use up to three SXU-1 units with one camera.',spec:[['Channels','0 to 7'],['Frequencies','2.410 to 2.475 GHz']],p:[8,11,37],go:'radio',k:'wireless range signal'},
{id:'lcs',n:'LCS socket',label:'LCS',g:'conn',what:'For a cable to the camera or motor controller. The cable also powers the unit. The mains adapter goes in here too.',use:'With a camera cable the radio switches off by itself. With the mains adapter the radio stays on.',warn:'A battery in the unit is not charged through this socket.',spec:[['Longest cable','75 m'],['Voltage','10.4 to 34 V DC'],['Pin 1','Ground'],['Pin 2','Not connected'],['Pins 3 and 4','CAN-L and CAN-H'],['Pin 5','Power'],['Cable, 3.5 m','K-LC-Z1-S'],['Mains adapter','HPS-1, K2.0000425']],p:[12,14,15,35,36],go:'conn',k:'wired hardwire cable connector power input'},
{id:'white',n:'White radio mark',g:'conn',what:'White dot next to the antenna. It shows that this unit uses ARRI’s white radio system.',p:8,k:'white coded'},
{id:'batt',n:'Battery compartment',g:'conn',what:'In the bottom of the unit. Push the battery in until the latch snaps.',spec:[['Battery','Sony NP-FM500H'],['Charger','Sony BC-VM10'],['Use','220 mA at 7.6 V']],p:[8,13,35,36],k:'power accu np-fm500h'},
{id:'latch',n:'Battery latch',g:'conn',what:'Unlatch it to take the battery out.',p:13,k:'release eject battery'},
{id:'grip',n:'Wooden grip',g:'mech',what:'Handle for your left hand. Two screws hold it, and they cannot fall out. The memory card for firmware sits behind it.',spec:[['Tool','3 mm Allen key'],['Rigger grip, optional','K2.0000849']],p:[8,30,31],go:'fw',k:'handle sd card rigger'},
{id:'rest',n:'Finger rest',g:'mech',what:'Groove in the back for your fingers.',p:8,k:'grip back'},
{id:'eye',n:'Strap eyelet',g:'mech',what:'Metal bar in the bottom opening of the grip. Click the snap hook of the shoulder strap on it.',spec:[['Shoulder strap','K4.0000711']],p:[8,29,35],k:'neck strap lanyard'},
{id:'labels',n:'Product labels',g:'mech',what:'Type labels with the serial number and approvals.',p:[8,9],k:'serial number id ce fcc'}
];
const T=[
{n:'Turn the unit on or off',say:'power, start, aanzetten, uitzetten',steps:['Prepare the camera and lens motors first.','Press the power button to turn it on. The motors calibrate by themselves.','Hold it for three seconds to turn it off. Keep it pressed until the countdown ends.'],c:'power',go:'offp',p:[16,17,28]},
{n:'Connect to the camera by radio',say:'pair, link, wireless, no signal, rdy, verbinden, geen verbinding, kanaal, draadloos',steps:['Press MENU and open Radio Channel.','Pick the channel that the camera or motor controller uses and press SET.','Go back with HOME. Bars mean that the link works, rdy means that there is no link yet.'],go:'radio',c:'ant',p:[17,18,19]},
{n:'Work with a cable instead of radio',say:'wired, hardwire, interference, kabel, bedraad, storing',steps:['Connect the LCS socket to the camera with an LCS cable of 75 m at most.','The radio switches off and the camera powers the unit.'],c:'lcs',go:'conn',p:[12,15]},
{n:'Switch the radio off or on',say:'radio silence, flight mode, zender uit, radio uitzetten',steps:['Press MENU and open Radio Channel.','Press UP until you see OFF, then press SET.','To switch it on again, press ON and then SET.'],go:'radio',p:19},
{n:'Choose focus, iris or zoom',say:'lens axis, change control, diafragma, scherpte, scherpstellen, as kiezen',steps:['Press MENU and open Lens Axis.','Choose Focus, Iris or Zoom and press SET.','The other axes are off now.'],go:'axis',c:'knob',p:20},
{n:'Lock the lens so nothing moves',say:'freeze, lock, disable knob, vergrendelen, blokkeren, lens vastzetten',steps:['Press MENU and open Lens Axis.','Choose off and press SET.'],go:'axis',p:20},
{n:'Calibrate after a lens change',say:'motor calibration, new lens, calibrate motor now, kalibreren, lens wisselen',steps:['On HOME, hold CAL for three seconds.','Wait until CALIBRATING stops blinking.','If needed, change the motor direction and calibrate again.'],go:'cal',c:'nup',p:[16,21]},
{n:'A motor turns the wrong way',say:'reverse, direction, motor draait verkeerd om, omkeren',steps:['Press MENU and open Motor Direction.','Choose the motor with UP and DOWN.','Press CHANGE, then go back with HOME.','Calibrate the motor again.'],go:'dir',p:[16,23]},
{n:'Set the motor torque',say:'force, stiff lens, motor strength, motorkracht, zware lens',steps:['Press MENU and open Motor Torque.','Choose the motor and press CHANGE.','Start low and go up in small steps. 4 is the highest.'],go:'torque',p:22},
{n:'Limit the lens range for finer control',say:'limit, near far, end stop, focusbereik beperken, begrenzen, fijner',steps:['Turn to the first place and press LIMIT.','Turn to the second place and press LIMIT again.','An icon shows that the limits are set. Press LIMIT again to remove them.'],go:'limit',c:'ndn',p:[25,26]},
{n:'Get from one end to the other with less turning',say:'faster focus, knob range, k-lim, sneller, minder draaien',steps:['Turn to the first place and press K-LIM.','Turn to the second place and press K-LIM again.','Press K-LIM once more to remove the limits.'],go:'klim',c:'knob',p:[26,27]},
{n:'Start recording from the hand unit',say:'record, roll, rec, opnemen, opname starten',steps:['Check that the light is green.','Press REC. Press it again to stop.'],c:'rec',p:27},
{n:'Read the status light',say:'led, tally, red green flashing, lampje, knippert, error, foutmelding',steps:['Green is ready, red is recording, flashing red is pre-recording.','Flashing green and red is an error. Off means that there is no link.'],c:'led',p:27},
{n:'Make the display brighter or darker',say:'backlight, dim, night, helderheid scherm, dimmen, donker',steps:['Press MENU and open Backlight.','MODE changes between AUTO and FIX.','Set how bright with UP and DOWN, then press HOME.'],go:'light',c:'sensor',p:[24,25]},
{n:'Change or mark the white ring',say:'focus marks, marking ring, scherpstelring, markeren, ring wisselen, stift',steps:['Pull the old ring off.','Line up the notch of the new ring with the nut and push until it snaps.','Write on it with a board marker.'],c:'ring',p:29},
{n:'Change the battery',say:'battery empty, low battery, accu wisselen, batterij leeg, opladen, charge',steps:['Unlatch the battery and take it out.','Push a full one in until the latch snaps.','Charge the empty one in its own charger. The unit cannot charge it.'],c:'latch',p:[13,14]},
{n:'Run on mains power',say:'ac adapter, power supply, netvoeding, stopcontact',steps:['Click the right plug on the HPS-1 mains adapter.','Connect it to the LCS socket and the wall socket.'],c:'lcs',p:14},
{n:'Swap the grip',say:'rigger grip, remove handle, handgreep wisselen, handvat',steps:['Loosen the two screws with a 3 mm Allen key.','Take the wooden grip off and fit the rigger grip.'],c:'grip',p:30},
{n:'Attach the shoulder strap',say:'neck strap, schouderband, draagriem',steps:['Click the snap hook on the metal bar in the bottom of the grip.'],c:'eye',p:29},
{n:'Update the firmware',say:'software, sup, update, bijwerken',steps:['Fully charge the battery. Copy SXU-1.upd to ARRI/SXU1/Firmware/ on an SD card (FAT).','Switch the unit off, take the grip off and put the card in.','Switch it on and open MENU > Firmware.','Press both UPDATE keys at the same time and wait until the light stops flashing and the unit has restarted.','Switch it off, take the card out and put the grip back.'],go:'fw',c:'grip',p:[31,32,33]},
{n:'Find the version or MAC address',say:'version, system info, versie, serienummer',steps:['Press MENU and open System Info.'],go:'info',p:[33,34]},
{n:'The lens does not react',say:'not working, no control, problem, werkt niet, reageert niet, storing',steps:['Check that the camera and the unit use the same radio channel.','Check that the right lens axis is chosen and not set to off.','Check that the light is on. Off means that there is no link.','Calibrate again.'],go:'conn',p:[16,17,20,27]}
];
Guide({
 title:'SXU-1',maker:'ARRI',example:'lens axis, radio channel, calibrate',
 intro:'ARRI Single Axis Unit, a hand unit that controls focus, iris or zoom, one at a time. Turn the model, tap a control and use the working screens.',
 manual:{name:'SXU-1 instruction manual (PDF)',url:MAN,date:'SUP 1.0, 5 February 2014',size:'1.5 MB',note:'Page links open the manual on ARRI’s own website.'},
 sources:[{n:'ARRI: SXU-1 product page, for the colors',url:'https://www.arri.com/en/camera-systems/electronic-control-system/legacy/sxu-1'}],
 dist:24,center:[-1.5,.9,0],floor:-6,
 start:{n:'Tap any control',what:'Drag to turn the model. Tap a button or socket to read what it does. The screens below work like the ones on the unit, and the display on the model follows them.'},
 groups:[{id:'front',n:'Display and buttons',zoom:6},{id:'ctrl',n:'Knob and ring'},{id:'conn',n:'Radio, socket and battery'},{id:'mech',n:'Grip, strap and labels'}],
 controls:C,tasks:T,menus:{...SXUMENU},build:k=>SXU1.build(k),
 modelNote:'Built from the size drawing on page 36 and the pictures on pages 8, 10, 13 and 29. 148 mm wide, 139 mm high, 89 mm deep, 592 g without strap and battery. Colors follow ARRI’s product photos. Shown with a battery in it. The shoulder strap is left out.',
 views:{main:{n:'Front and knob',az:38,el:14,d:24},front:{n:'Front',az:0,el:0,d:24},knob:{n:'Knob side',az:90,el:0,d:24},back:{n:'Back',az:215,el:12,d:24},top:{n:'Top',az:0,el:88,d:24},bottom:{n:'Underside',az:225,el:-32,d:24}},
 unsure:['The size drawing shows the front only. Depths, the slope of the back and the places of the parts on the top, bottom and back come from measuring ARRI’s perspective pictures, so they can be a few millimeters off.','The text on the two labels is not readable in the manual, so the model shows gray lines and no real barcode.','The inside of the LCS socket and the battery bay is simplified. The wood pattern is different on every unit.'],
 gaps:[
  'The place of the memory card under the grip is only pictured from outside, so the model does not show the slot.',
  'The lens change question “Calibrate motor now?” is named on page 16, but not pictured.',
  'HOME is not pictured with the lens axis or the radio switched off. The practice display leaves the axis or the signal bars empty then.',
  'The manual does not print the highest backlight level. The practice display goes from 0 to 7, the level on ARRI’s pictures.',
  'Page 22 says that you pick the torque with UP and DOWN after CHANGE, page 23 says that you confirm the direction with SET, but the pictures show neither. In the practice display CHANGE goes to the next value.',
  'The manual does not say how long the battery lasts or how far the radio reaches.'
 ]
});
}
