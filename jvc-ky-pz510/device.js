/* JVC KY-PZ510 guide. Every explanation comes from the instructions B5A-4262-00 (IM 1.01; printed page = PDF page)
   or the firmware 3.0.12 notes B5A-4617-01. */
{
const D='https://manuals.jvckenwood.com/download/files/',PDF=D+'B5A-4262-00.pdf',NOTE=D+'B5A-4617-01.pdf',PH='https://www.adorama.com/images/Large/';
const rs=[['Connector','8-pin mini DIN'],['Speed','2400, 4800, 9600 or 38400 bps, half duplex'],['Data','8 bits, 1 stop bit, no check digit']];
const seq='Press the buttons one after the other.';
const controls=[
{id:'tally',n:'Tally lamp',g:'front',what:'Lights or goes out when an external device controls it, so people can see that the camera is in use. It also follows the menu setting, and blinks for some camera states.',p:[17,47],k:'red light on air',go:'Setup>Tally Mode'},
{id:'lens',n:'Lens',g:'front',what:'12x zoom lens. It zooms, focuses and opens or closes by remote control only.',spec:[['Focal length','3.4 to 41.6 mm'],['Widest opening','F1.8 to F3.7'],['Horizontal view','80.0° to 8.0°'],['Sensor','1/2.8-inch CMOS, 8.4 megapixels'],['Digital zoom','16x']],warn:'Do not point it at the sun or another strong light.',p:[8,13,15,54],k:'zoom iris aperture focus wide',go:'Exposure>Iris'},
{id:'head',n:'Camera head',g:'front',what:'Holds the lens and tilts up and down.',spec:[['Tilt range','30° down to 90° up'],['Tilt speed','1.5° to 49° per second']],warn:'Do not carry the camera by the head.',p:[24,54],k:'tilt up down move',try:[['Tilt up','close','up'],['Tilt down','close','down'],['Face the front','close','home']]},
{id:'yoke',n:'Turning base',g:'front',what:'Turns the head left and right. When the camera is switched on, it moves to its limits and back to the front to find its position.',spec:[['Pan range','162.5° to each side'],['Pan speed','1.8° to 80.5° per second']],p:[15,21,54],k:'pan left right rotate move',try:[['Pan left','close','left'],['Pan right','close','right'],['Face the front','close','home']]},
{id:'mic',n:'Built-in microphone',g:'front',what:'Picks up sound for the picture outputs and the stream. Choose MIC as Input Type on the web page to use it.',warn:'It can pick up noise when the camera moves or zooms.',p:[15,17,34],k:'audio sound'},
{id:'standby',n:'STANDBY lamp',g:'front',what:'Lights green in standby. You can operate the camera once it goes out.',p:[17,21],k:'off sleep light'},
{id:'lcd',n:'Information display',g:'front',what:'Shows information about the camera settings, such as the output mode and the IP address.',p:[13,17,47],k:'lcd ip address screen',go:'Setup>LCD Info.'},
{id:'power',n:'POWER lamp',g:'front',what:'Lights blue when the power is on.',p:17,k:'light on'},
{id:'vents',n:'Air vents',g:'front',what:'Let heat out of the camera. Keep them free.',use:'Leave at least 10 cm of space at the sides, the top and the rear.',p:[7,14],k:'cooling heat'},
{id:'restore',n:'RESTORE switch',g:'rear',what:'Hold it down to reset the camera.',use:'Do this after a firmware update too. If you forgot the password, this brings back the defaults: address 192.168.0.10, user jvc, password 0000.',warn:'It does not reset the Style setting.',p:[17,27,46,53],k:'reset factory forgot password'},
{id:'hdmi',n:'HDMI terminal',g:'rear',what:'Sends picture and sound to a monitor or switcher, up to 3840x2160/60p.',spec:[['Connector','HDMI type A']],use:'Choose HDMI in Video Setup, Output.',p:[17,48,54],k:'monitor output 4k',go:'Video Setup>Output'},
{id:'sdi',n:'3G-SDI terminal',g:'rear',what:'Sends picture and sound over a coaxial cable, up to 1920x1080/60p.',spec:[['Connector','BNC'],['Standards','SMPTE ST 424 (3G), ST 292 (HD)'],['Sound','Embedded']],use:'Choose SDI in Video Setup, Output.',p:[17,48,54],k:'bnc output',go:'Video Setup>Output'},
{id:'linein',n:'LINE IN terminal',g:'rear',what:'Takes line-level sound from a mixer or another source.',spec:[['Connector','3.5 mm jack']],use:'Set Input Type to LINE IN on the web page. That is the factory setting.',p:[17,24,34,54],k:'audio input sound mixer'},
{id:'rs485',n:'RS485 terminal',g:'rear',what:'Wired remote control over a two-wire line.',spec:[['Connector','2-pin Phoenix port'],['Protocols','Standard, Pelco-D, Pelco-P'],['Speed','2400, 4800, 9600 or 38400 bps, half duplex']],p:[17,54],k:'serial controller',go:'Communication Setup>Protocol'},
{id:'usb',n:'USB 2.0 terminal',g:'rear',what:'Makes the camera a USB camera for a computer.',spec:[['Connector','USB Type-C'],['Picture','Up to 4K 30p']],warn:'While USB is connected the camera does not stream. Disconnect it and restart the camera to stream again.',p:[13,17,21,54],k:'webcam computer pc'},
{id:'rs232out',n:'RS232 OUT terminal',g:'rear',what:'Passes serial control on to the next camera. Standard protocol network only.',spec:rs,p:[17,54],k:'serial daisy chain'},
{id:'rs232in',n:'RS232 IN terminal',g:'rear',what:'Serial remote control from a controller or computer.',spec:[...rs,['Protocols','Standard, Pelco-D, Pelco-P'],['Pins 1 to 8','DTR, DSR, TXD, GND, RXD, GND, IR OUT, not used']],p:[17,18,54],k:'serial controller pinout',go:'Communication Setup>Baudrate'},
{id:'lan',n:'LAN (PoE+) terminal',g:'rear',what:'Network connection for the web page, streaming and remote control. It can also power the camera.',spec:[['Connector','RJ-45, 10/100/1000BASE-T'],['Power','PoE+ (IEEE 802.3at)']],warn:'Do not use PoE+ and the AC adapter at the same time.',p:[18,24,54],k:'ethernet network ip poe stream',m:['wu','bu']},
{id:'lan',n:'LAN (PoE+) terminal',g:'rear',what:'Network connection for the web page, streaming, NDI|HX and remote control. It can also power the camera.',spec:[['Connector','RJ-45, 10/100/1000BASE-T'],['Power','PoE+ (IEEE 802.3at)']],warn:'Do not use PoE+ and the AC adapter at the same time.',p:[13,18,24,54],k:'ethernet network ip poe stream ndi',m:['nwu','nbu']},
{id:'dc',n:'DC 12V terminal',g:'rear',what:'Power from the supplied AC adapter.',warn:'Do not use PoE+ and the AC adapter at the same time, and do not use the adapter for other devices.',p:[10,18,24,54],k:'power supply'},
{id:'switch',n:'Power switch',g:'rear',what:'Turns the camera on and off. After switching on, the camera moves to its limits and back to the front. If preset 1 is stored, it then goes there.',p:[18,21,24],k:'on off start'},
{id:'feet',n:'Feet',g:'base',what:'Two strips the camera stands on. Take them off before you fit the ceiling bracket.',p:23,k:'rubber',est:'the exact place. It follows a slanted drawing on page 23.'},
{id:'m3',n:'Bracket screw holes',g:'base',what:'Four holes for the supplied M3 screws. They hold the camera side of the ceiling bracket.',p:[22,23],k:'ceiling mount',est:'the exact place. It follows a slanted drawing on page 23.'},
{id:'tripod',n:'Tripod screw hole',g:'base',what:'Takes a tripod screw.',spec:[['Thread','1/4-20 UNC'],['Screw length','4.5 to 7 mm']],p:24,k:'stand mount',est:'the exact place. It follows a slanted drawing on page 23.'},
{id:'remote',n:'Infrared remote control',g:'remote',x:'remote',what:'Works the camera and its menu from up to 8 m, measured from the front.',spec:[['Batteries','2 x AAA'],['Battery life','About 1 year'],['Size','46 x 168.1 x 20.8 mm']],p:[19,20,55],k:'handset'},
{id:'r-standby',n:'STANDBY button',g:'remote',x:'remote',what:'Switches between standby and normal use.',p:19,k:'on off power'},
{id:'r-select',n:'CAMERA SELECT buttons',label:'1 to 4',g:'remote',x:'remote',what:'Pick the camera you want to control.',use:'Give each camera its number first: *, # and then F1 to F4 for address 1 to 4.',p:20,k:'address several cameras'},
{id:'r-number',n:'NUMBER buttons',label:'0 to 9',g:'remote',x:'remote',what:'Call a stored camera position, or store one together with PRESET.',p:19,k:'preset position call recall',pos:[['*, #, 1','Menu in English'],['*, #, 3','Menu in Chinese'],['*, #, 4','Shows the IP address'],['*, #, 6','Resets all menu settings'],['*, #, 8','Shows the camera version'],['*, #, 9','Flips the picture']],try:[['Call preset 1','close','n1']]},
{id:'r-star',n:'* button',g:'remote',x:'remote',what:'Used together with other buttons, as the first of three.',use:seq,pos:[['*, #, 4','Shows the IP address'],['*, #, MANUAL','Resets the IP address'],['*, #, RESET','Erases all presets']],p:[19,20],k:'shortcut ip address star'},
{id:'r-hash',n:'# button',g:'remote',x:'remote',what:'Used together with other buttons, as the second of three.',use:seq,p:20,k:'shortcut hash'},
{id:'r-f',n:'F1 to F4 buttons',g:'remote',x:'remote',what:'F3 starts auto-tracking and F4 stops it. After * and #, the four buttons set the camera address 1 to 4.',use:'With several people in the picture, a green frame appears after F3. Move it with left and right and press HOME to follow that person.',warn:'Pan, tilt, zoom, presets, manual focus and the menu do not work during tracking.',p:[20,50],k:'auto tracking follow person',go:'Tracking Config>Tracking',try:[['Start tracking','f3'],['Stop tracking','f4']]},
{id:'r-preset',n:'PRESET button',g:'remote',x:'remote',what:'Stores the camera position. Press it and then a number from 1 to 9.',p:19,k:'save position memory',try:[['Store as 1','close','preset','n1']]},
{id:'r-reset',n:'RESET button',g:'remote',x:'remote',what:'Erases a stored position. Press it and then the number.',use:'*, # and RESET erases all positions.',p:19,k:'delete preset clear',try:[['Erase 1','close','reset','n1']]},
{id:'r-pan',n:'Pan and tilt arrows',g:'remote',x:'remote',what:'Pan and tilt the camera. In the menu they move the cursor and change values.',p:[19,43],k:'move left right up down cursor',try:[['Left','left'],['Right','right'],['Up','up'],['Down','down']]},
{id:'r-home',n:'HOME button',g:'remote',x:'remote',what:'Makes the camera face the front. In the menu it confirms.',p:19,k:'ok enter centre',try:[['Press','home']]},
{id:'r-return',n:'RETURN button',g:'remote',x:'remote',what:'Cancels in the menu.',p:19,k:'back cancel',try:[['Press','return']]},
{id:'r-menu',n:'MENU button',g:'remote',x:'remote',what:'Opens and closes the menu on the HDMI, SDI and streaming picture.',p:[19,43],k:'settings osd',try:[['Press','menu']]},
{id:'r-zoom',n:'ZOOM buttons',label:'SLOW, FAST',g:'remote',x:'remote',what:'Zoom in with + and out with -. The left pair is slow, the right pair fast.',p:19,k:'closer wider tele'},
{id:'r-lr',n:'L/R SET button',g:'remote',x:'remote',what:'Swaps left and right, for a camera that hangs from the ceiling.',pos:[['With 1 (STD)','Left is left'],['With 2 (REV)','Left and right are swapped']],use:'Hold it together with the number.',p:19,k:'reverse direction ceiling upside',go:'P/T/Z>L/R Set'},
{id:'r-back',n:'BACKLIGHT button',g:'remote',x:'remote',what:'Turns backlight compensation on and off. Use it when light behind the subject makes the subject look dark.',warn:'Works only when exposure is on Auto.',p:19,k:'too dark window silhouette',go:'Exposure>Backlight'},
{id:'r-ptrst',n:'P/T RST button',g:'remote',x:'remote',what:'Resets the pan and tilt position.',p:19,k:'recalibrate reset pan tilt',try:[['Press','close','ptrst']]},
{id:'r-focus',n:'FOCUS buttons',g:'remote',x:'remote',what:'Choose auto or manual focus, and focus by hand.',pos:[['AUTO','Auto focus'],['FAR','Focus further away, in manual focus'],['NEAR','Focus closer, in manual focus'],['MANUAL','Manual focus'],['*, #, MANUAL','Resets the IP address']],p:[19,20],k:'sharp blurry autofocus',go:'P/T/Z>AF-Zone'}
];
const model=(id,n,intro)=>({id,n,over:{title:'JVC '+n,intro}});
const A='4K remote camera that pans, tilts and zooms, with auto-tracking.',ND=' This version also has NDI|HX.';
Guide({
 title:'JVC KY-PZ510',maker:'JVC',intro:A+ND,example:'store a preset',
 manual:{url:PDF,name:'JVC KY-PZ510 instructions (PDF)',date:'B5A-4262-00, IM 1.01, 60 pages',page:p=>typeof p=='number'?PDF+'#page='+p:NOTE+'#page='+parseInt(p),note:'The PDF comes from JVC. Settings that were added in firmware 3.0.12 link to JVC\'s update notes instead.'},
 sources:[{n:'JVC firmware 3.0.12 notes (PDF): tracking modes, Color Matrix, more preset data',url:NOTE},{n:'JVC installation and IP address guide (PDF)',url:D+'B5A-4258-10.pdf'},{n:'Product photo, front (colours and shape only)',url:PH+'jvkypz510nbu.jpg'},{n:'Product photo, side (shape only)',url:PH+'jvkypz510nbu_5.jpg'},{n:'Product photo, white version (colours only)',url:PH+'jvkypz510nwu.jpg'}],
 modelNote:'The model is built from the dimension drawing on page 56 of the manual (223 x 166.4 x 163 mm). The remote control follows the drawing on page 19.',
 dist:17,center:[0,0,0],floor:-2.79,
 views:{
  start:{n:'Three-quarter',az:-24,el:14,d:16.5,t:[.1,0,0]},front:{n:'Front',az:0,el:0,d:16,t:[.1,0,0]},side:{n:'Side',az:-90,el:0,d:13,t:[-1.2,0,0]},rear:{n:'Rear',az:180,el:0,d:13,t:[-1.2,0,0]},ports:{n:'Connectors',az:180,el:7,d:7.2,t:[-1.2,-2.1,0]},top:{n:'Top',az:0,el:88,d:16,t:[0,0,0]},bottom:{n:'Underside',az:0,el:-88,d:14,t:[-1.2,0,0]},remote:{n:'Remote control',az:0,el:0,d:9.6,t:[4.6,.1,0]}},
 extras:[{id:'remote',n:'Remote control',on:true}],
 groups:[{id:'front',n:'Camera, front and sides',zoom:9},{id:'rear',n:'Connectors',zoom:6},{id:'base',n:'Underside',zoom:9},{id:'remote',n:'Infrared remote control',zoom:6}],
 controls,
 menus:{frame:'menu.html',title:'Menus',intro:'The first tabs are the on-screen menu, with a copy you can click through. The tabs that start with "Web" explain the camera\'s web page. The switch above the menu copy shows that page.',tabs:menuTabs()},
 models:[model('nbu','KY-PZ510NBU (NDI, black)',A+ND),model('nwu','KY-PZ510NWU (NDI, white)',A+ND),model('bu','KY-PZ510BU (black)',A),model('wu','KY-PZ510WU (white)',A)],
 tasks:[
  {n:'Store a camera position',say:'save preset, store preset, preset opslaan, positie opslaan',steps:['Press PRESET on the remote control.','Then press a number from 1 to 9.'],c:['r-preset'],p:[19]},
  {n:'Delete a stored position',say:'erase preset, remove preset, preset wissen',steps:['Press RESET on the remote control.','Then press the number of the preset.'],c:['r-reset'],p:[19]},
  {n:'Let the camera follow a person',say:'auto tracking, follow, volgen, start tracking, stop tracking',steps:['Press F3 on the remote control.','With more people in the picture, pick one with the left and right arrows and press HOME.','Press F4 to stop.'],c:['r-f','r-pan','r-home'],p:[20,50]},
  {n:'Show the IP address',say:'find ip address, ip adres, what is the ip',steps:['Press *, then #, then 4 on the remote control. The address shows on the picture.'],c:['r-star','r-hash','r-number'],p:[20]},
  {n:'Open the web page of the camera',say:'log in, browser, web interface, password, inloggen',steps:['Type the IP address of the camera in a web browser. The factory address is 192.168.0.10.','Log in as jvc. The first password is 0000.','Choose a new password when the camera asks for it.'],c:['lan'],go:'web|live|pt',p:[26]},
  {n:'Set the gain by hand',say:'lower gain, raise gain, less gain, more gain, gain verlagen',steps:['Press MENU and open Exposure.','Set Mode to Manual.','Set Gain.'],go:'Exposure>Gain',p:[43,44]},
  {n:'Set the iris by hand',say:'open iris, close iris, aperture, diafragma',steps:['Press MENU and open Exposure.','Set Mode to Manual or AAE.','Set Iris.'],go:'Exposure>Iris',p:[43,44]},
  {n:'Set the white balance from the light in the room',say:'awb, one push, witbalans, wrong colour',steps:['Press MENU and open Color.','Set WB Mode to OnePush.','Press HOME.'],go:'Color>WB Mode',p:[45]},
  {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:['Press MENU and open Restore Default.','Set Restore? to Yes.','Press HOME.'],go:'Restore Default>Restore?',p:[49]},
  {n:"Store a camera position from the web page",say:"save preset, preset in browser, more presets, preset opslaan",steps:["Open the web page of the camera and turn the camera to the position you want.", "Type a number from 1 to 255 in Preset.", "Press Set. Call goes back to that position."],go:"web|live|pset",p:[28]}],
 start:{n:'Pick a part',what:'Drag to turn the camera. Tap a part of the camera or a button on the remote control to read what it does.'},
 unsure:['Names printed beside the connectors. The rear drawings show none and we found no clear photo of that side, so the model has none.','Exact places of the holes and feet on the underside. They follow a slanted drawing on page 23. The small second hole is not explained there.','The rounded outline of the base seen from above. It follows the photos.','The parts inside the connectors and the lens.'],
 gaps:[
  'JVC shows only two pages of the on-screen menu: the main menu and Setup. Those two are drawn like the pictures. The other pages are shown as a plain list, with the names, order and values from the manual.',
  'The manual pictures only the first page of the web page, so only that page is drawn. The others are explained in the list.',
  'How far the camera moves with one press is not in the manual. In the working menu each press turns the 3D model by a fixed step of our own.',
  'The manual gives the range for Saturation, but not the size of a step.',
  'The manual describes the RS485 terminal as a 2-pin port, but its drawing shows three openings. The model follows the drawing.',
  'The information display on the model shows a piece of text from JVC\'s product photos.',
  'The green and red shown by the tally lamp in product photos are not explained in the manual. The model shows it red.',
  'Only the U (American) versions are listed. The E versions differ in the factory settings for video format, flicker and time zone.'],
 build:(k,id)=>buildCam(k,id)
});
}
