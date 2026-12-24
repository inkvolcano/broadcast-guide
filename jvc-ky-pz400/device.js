/* JVC KY-PZ400N, KY-PZ200N and KY-PZ200 guide. Every explanation comes from the instructions B5A-4107-10 (IM 2.10; printed page = PDF page). */
{
const D='https://manuals.jvckenwood.com/download/files/',PDF=D+'B5A-4107-10.pdf',PH='https://www.adorama.com/images/Large/';
const X4=['400b','400w'],X2=['200nb','200nw','200b','200w'],ND=['400b','400w','200nb','200nw'],NN=['200b','200w'];
const rs=[['Connector','8-pin mini DIN'],['Speed','2400, 4800, 9600 or 38400 bps, half duplex'],['Data','8 bits, 1 stop bit, no check digit']];
const seq='Press the buttons one after the other.',est='the exact place. It follows a slanted drawing on page 22.';
const f=(a,b)=>['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'].map((d,i)=>[d,(a[i]||b[i])]);
const F2=['1080/60p','1080/50p','1080/60i','1080/50i','1080/30p','720/60p','1080/29.97p','1080/59.94i','1080/59.94p','720/59.94p','1080/60p','1080/60p','1080/60p','1080/60p','1080/25p','720/50p'];
const F4={10:'HDMI 2160/29.97p, SDI 1080/29.97p',12:'HDMI 2160/25p, SDI 1080/25p',13:'HDMI 2160/30p, SDI 1080/30p'};
const sys=(m,t)=>({id:'system',n:'SYSTEM SELECT switch',label:'SYSTEM SELECT',g:'rear',what:'A small dial that sets the picture format of the HDMI or SDI output.',use:'The list is for Video Format on Dial Priority, the factory setting. Restart the camera after you turn the dial.',pos:t,warn:'Set it before you hang the camera from a ceiling.',p:[17,22,34],k:'resolution format frame rate dial 1080p output',m});
const lens=(m,s)=>({id:'lens',n:'Lens',g:'front',what:'It zooms, focuses and opens or closes by remote control only.',spec:s,warn:'Do not point it at the sun or another strong light.',p:[7,13,15,46,47],k:'zoom iris aperture focus wide',go:'Exposure>Iris',m});
const lan=(m,w)=>({id:'lan',n:'LAN terminal',label:'LAN',g:'rear',what:`Network connection for the web page, streaming${w} and remote control. It can also power the camera.`,spec:[['Connector','RJ-45, 10BASE-T, 100BASE-TX or 1000BASE-T'],['Power','PoE (IEEE 802.3af)']],warn:'Do not connect the AC adapter when the camera gets its power over the LAN cable.',p:[10,23,46],k:'ethernet network ip poe stream'+(w?' ndi':''),m});
const controls=[
{id:'tally',n:'Tally lamp',g:'front',what:'Lights or goes out when an external device controls it, so people can see that the camera is in use. It also follows the menu setting, and blinks for some camera states.',p:[16,43],k:'red light on air',go:'Setup>Tally Mode',m:X4},
lens(X4,[['Zoom','12x'],['Focal length','4.4 to 52.8 mm'],['Widest opening','F1.8 to F2.6'],['Horizontal view','71° to 8.2°'],['Sensor','1/2.5-inch CMOS, 8.51 megapixels'],['Digital zoom','16x']]),
lens(X2,[['Zoom','20x'],['Focal length','4.42 to 88.5 mm'],['Widest opening','F1.8 to F2.8'],['Horizontal view','60.7° to 3.36°'],['Sensor','1/2.8-inch CMOS, 2.07 megapixels'],['Digital zoom','16x']]),
{id:'head',n:'Camera head',g:'front',what:'Holds the lens and tilts up and down.',spec:[['Tilt range','30° down to 90° up'],['Tilt speed','1.7° to 69.9° per second']],warn:'Do not carry the camera by the head.',p:[23,47],k:'tilt up down move',try:[['Tilt up','close','up'],['Tilt down','close','down'],['Face the front','close','home']]},
{id:'yoke',n:'Turning base',g:'front',what:'Turns the head left and right. When the camera is switched on, it moves to its limits and back to the front.',spec:[['Pan range','170° to each side'],['Pan speed','1.7° to 100° per second']],p:[15,20,47],k:'pan left right rotate move',try:[['Pan left','close','left'],['Pan right','close','right'],['Face the front','close','home']]},
{id:'standby',n:'STANDBY lamp',label:'STANDBY',g:'front',what:'Lights green in standby. You can operate the camera once it goes out.',p:[16,20],k:'off sleep light'},
{id:'power',n:'POWER lamp',label:'POWER',g:'front',what:'Lights blue when the power is on.',p:16,k:'light on'},
{id:'linein',n:'LINE IN terminal',label:'LINE IN',g:'rear',what:'Takes line-level sound from a mixer or another source.',spec:[['Connector','3.5 mm jack']],p:[16,23,29,46],k:'audio input sound mixer'},
{id:'lineout',n:'LINE OUT terminal',label:'LINE OUT',g:'rear',what:'Sends line-level sound out.',spec:[['Connector','3.5 mm jack']],p:[16,23,46],k:'audio output sound speaker'},
sys(X4,f(F4,F2)),sys(X2,f({},F2)),
{id:'rs485',n:'RS485 terminal',label:'RS485',g:'rear',what:'Wired remote control over a two-wire line.',spec:[['Connector','2-pin Phoenix port'],['Protocols','Standard, Pelco-D, Pelco-P'],['Speed','2400, 4800, 9600 or 38400 bps, half duplex']],p:[17,46],k:'serial controller',go:'Communication Setup>Protocol'},
{id:'rs232in',n:'RS232 IN terminal',label:'RS232 IN',g:'rear',what:'Serial remote control from a controller or computer.',spec:[...rs,['Protocols','Standard, Pelco-D, Pelco-P'],['Pins 1 to 8','DTR, DSR, TXD, GND, RXD, GND, IR OUT, not used']],p:[16,17,46],k:'serial controller pinout',go:'Communication Setup>Baudrate'},
{id:'rs232out',n:'RS232 OUT terminal',label:'RS232 OUT',g:'rear',what:'Serial output. It works only with the Standard protocol network.',spec:[...rs,['Pins 1 to 8','DTR, DSR, TXD, GND, RXD, GND, not used, not used']],p:[16,17,46],k:'serial daisy chain pinout'},
{id:'dc',n:'DC 12V terminal',label:'DC 12V',g:'rear',what:'Power from the supplied AC adapter.',warn:'Leave the AC adapter off when the camera gets its power over the LAN cable, and do not use the adapter for other devices.',p:[10,20,23],k:'power supply'},
lan(ND,', NDI|HX'),lan(NN,''),
{id:'usb2',n:'USB 2.0 terminal',label:'USB2.0',g:'rear',what:'USB type A connector. The manual lists it but does not say what it is for.',spec:[['Connector','USB type A']],p:[16,46],k:'usb'},
{id:'usb3',n:'USB 3.0 terminal',label:'USB3.0',g:'rear',what:'Makes the camera a USB camera for a computer.',spec:[['Connector','USB type B']],warn:'While USB is connected the camera does not stream. Disconnect it and restart the camera to stream again.',p:[13,20,46],k:'webcam computer pc uvc',m:X2},
{id:'sdi',n:'3G-SDI terminal',label:'3G-SDI',g:'rear',what:'Sends picture and sound over a coaxial cable, up to 1920x1080/60p.',spec:[['Connector','BNC'],['Standards','SMPTE ST 424 (3G), ST 292 (HD)'],['Sound','Embedded']],use:'Choose SDI in Setup, Video Output.',p:[17,43,46],k:'bnc output',go:'Setup>Video Output'},
{id:'hdmi',n:'HDMI terminal',label:'HDMI',g:'rear',what:'Sends picture and sound to a monitor or switcher, up to 3840x2160/30p.',spec:[['Connector','HDMI type A']],use:'Choose HDMI in Setup, Video Output. That is the factory setting.',p:[17,43,46],k:'monitor output 4k',go:'Setup>Video Output',m:X4},
{id:'hdmi',n:'HDMI terminal',label:'HDMI',g:'rear',what:'Sends picture and sound to a monitor or switcher, up to 1920x1080/60p.',spec:[['Connector','HDMI type A']],use:'Choose HDMI in Setup, Video Output. That is the factory setting.',p:[17,43,46],k:'monitor output',go:'Setup>Video Output',m:X2},
{id:'restore',n:'RESTORE switch',label:'RESTORE',g:'rear',what:'Hold it down to reset the camera.',use:'If you forgot the password, this brings back the defaults: address 192.168.0.10, user jvc, password 0000.',warn:'It does not reset the Style setting.',p:[16,42,45],k:'reset factory forgot password'},
{id:'feet',n:'Feet',g:'base',what:'Four feet the camera stands on. Take them off before you fit the ceiling bracket.',p:22,k:'rubber'},
{id:'m3',n:'Bracket screw holes',g:'base',what:'Three holes for the supplied M3 screws. With the 1/4-inch screw they hold the camera side of the ceiling bracket.',p:22,k:'ceiling mount',est},
{id:'tripod',n:'Tripod screw hole',g:'base',what:'Takes a tripod screw, or the 1/4-inch screw of the ceiling bracket.',p:[22,23],k:'stand mount ceiling',est},
{id:'remote',n:'Infrared remote control',g:'remote',x:'remote',what:'Works the camera and its menu from up to 8 m, measured from the front.',spec:[['Batteries','2 x AAA'],['Battery life','About 1 year'],['Weight','About 90 g'],['Size','46 x 168.1 x 20.8 mm']],p:[18,19,47],k:'handset'},
{id:'r-standby',n:'STANDBY button',g:'remote',x:'remote',what:'Switches between standby and normal use. Standby takes about half the power.',p:18,k:'on off power'},
{id:'r-select',n:'CAMERA SELECT buttons',label:'1 to 4',g:'remote',x:'remote',what:'Pick the camera you want to control.',use:'Give each camera its number first: *, # and then F1 to F4 for address 1 to 4.',p:19,k:'address several cameras'},
{id:'r-number',n:'NUMBER buttons',label:'0 to 9',g:'remote',x:'remote',what:'Call a stored camera position, or store one together with PRESET.',p:18,k:'preset position call recall',pos:[['*, #, 1','Menu in English'],['*, #, 3','Menu in Chinese'],['*, #, 4','Shows the IP address'],['*, #, 6','Resets all menu settings'],['*, #, 8','Shows the camera version'],['*, #, 9','Flips the picture']],try:[['Call preset 1','close','n1']]},
{id:'r-star',n:'* button',g:'remote',x:'remote',what:'Used together with other buttons, as the first of three.',use:seq,pos:[['*, #, 4','Shows the IP address'],['*, #, MANUAL','Resets the IP address'],['*, #, RESET','Erases all presets']],p:[18,19],k:'shortcut ip address star'},
{id:'r-hash',n:'# button',g:'remote',x:'remote',what:'Used together with other buttons, as the second of three.',use:seq,p:19,k:'shortcut hash'},
{id:'r-f',n:'F1 to F4 buttons',g:'remote',x:'remote',what:'F4 freezes the picture and lets it go again. After * and #, the four buttons set the camera address 1 to 4.',use:'The word freeze or unfreeze shows at the top left of the picture for about 5 seconds.',p:18,k:'freeze still picture camera address',try:[['Freeze or go on','f4']]},
{id:'r-preset',n:'PRESET button',g:'remote',x:'remote',what:'Stores the camera position. Press it and then a number from 1 to 9.',p:18,k:'save position memory',try:[['Store as 1','close','preset','n1']]},
{id:'r-reset',n:'RESET button',g:'remote',x:'remote',what:'Erases a stored position. Press it and then the number.',use:'*, # and RESET erases all positions.',p:18,k:'delete preset clear',try:[['Erase 1','close','reset','n1']]},
{id:'r-pan',n:'Pan and tilt arrows',g:'remote',x:'remote',what:'Pan and tilt the camera. In the menu they move the cursor and change values.',p:[18,39],k:'move left right up down cursor',try:[['Left','left'],['Right','right'],['Up','up'],['Down','down']]},
{id:'r-home',n:'HOME button',g:'remote',x:'remote',what:'Makes the camera face the front. In the menu it confirms.',p:18,k:'ok enter centre',try:[['Press','home']]},
{id:'r-return',n:'RETURN button',g:'remote',x:'remote',what:'Cancels in the menu.',p:18,k:'back cancel',try:[['Press','return']]},
{id:'r-menu',n:'MENU button',g:'remote',x:'remote',what:'Opens and closes the menu on the HDMI, SDI and streaming picture.',p:[18,39],k:'settings osd',try:[['Press','menu']]},
{id:'r-zoom',n:'ZOOM buttons',label:'SLOW, FAST',g:'remote',x:'remote',what:'Zoom in with + and out with -. The left pair is slow, the right pair fast.',p:18,k:'closer wider tele'},
{id:'r-lr',n:'L/R SET button',g:'remote',x:'remote',what:'Swaps left and right, for a camera that hangs from the ceiling.',pos:[['With 1 (STD)','Left is left'],['With 2 (REV)','Left and right are swapped']],use:'Hold it together with the number.',p:18,k:'reverse direction ceiling upside',go:'P/T/Z>L/R Set'},
{id:'r-back',n:'BACKLIGHT button',g:'remote',x:'remote',what:'Turns backlight compensation on and off. Use it when light behind the subject makes the subject look dark.',warn:'Works only when exposure is on Auto.',p:18,k:'too dark window silhouette',go:'Exposure>Backlight'},
{id:'r-ptrst',n:'P/T RST button',g:'remote',x:'remote',what:'Resets the pan and tilt position.',p:18,k:'recalibrate reset pan tilt',try:[['Press','close','ptrst']]},
{id:'r-focus',n:'FOCUS buttons',g:'remote',x:'remote',what:'Choose auto or manual focus, and focus by hand.',pos:[['AUTO','Auto focus'],['FAR','Focus further away, in manual focus'],['NEAR','Focus closer, in manual focus'],['MANUAL','Manual focus'],['*, #, MANUAL','Resets the IP address']],p:[18,19],k:'sharp blurry autofocus',go:'P/T/Z>AF-Zone'}
];
const A4='4K remote camera that pans, tilts and zooms, with a 12x lens and NDI|HX.',A2='HD remote camera that pans, tilts and zooms, with a 20x lens';
const menus=v=>({frame:'menu.html?'+v,title:'Menus',intro:'The first tabs are the on-screen menu, with a copy you can click through. The tabs that start with "Web" explain the camera\'s web page. The switch above the menu copy shows that page.',tabs:menuTabs(v)});
const model=(id,n,intro)=>({id,n,over:{title:'JVC '+n.split(' (')[0],intro,menus:menus(id.slice(0,3))}});
Guide({
 title:'JVC KY-PZ400N and PZ200',maker:'JVC',intro:A4,example:'store a preset',
 manual:{url:PDF,name:'JVC KY-PZ400N and PZ200 instructions (PDF)',date:'B5A-4107-10, IM 2.10, 52 pages',page:p=>PDF+'#page='+p,note:'The PDF comes from JVC. One manual covers all these cameras.'},
 sources:[{n:'Firmware notes V1.2.46 and V1.1.53: what a preset stores, Restore Default on the web page, NDI 5 (B5A-4559-00)',url:D+'B5A-4559-00.pdf'},{n:'Product photo, PZ400N (colours and shape only)',url:PH+'jvkypz400nbu.jpg'},{n:'Product photo, PZ200N black (colours and shape only)',url:PH+'jvkypz200nbu.jpg'},{n:'Product photo, PZ200N white (colours only)',url:PH+'jvkypz200nwu.jpg'},{n:'Product photo, PZ200 (front print only)',url:PH+'jvkypz200bu.jpg'}],
 modelNote:'The model is built from the dimension drawings on page 48 of the manual (141.5 x 164.5 x 168.4 mm). The rear panel follows the drawing on page 16 and the remote control the one on page 18.',
 dist:17,center:[0,0,0],floor:-3.34,
 views:{
  start:{n:'Three-quarter',az:-28,el:13,d:18,t:[.6,-.4,0]},front:{n:'Front',az:0,el:0,d:18,t:[.6,-.4,0]},side:{n:'Side',az:-90,el:0,d:15.5,t:[-1.2,-.4,0]},rear:{n:'Rear',az:180,el:3,d:16,t:[-1.2,-.5,0]},ports:{n:'Connectors',az:180,el:4,d:9,t:[-1.25,-2.5,-3]},top:{n:'Top',az:0,el:88,d:15,t:[0,0,0]},bottom:{n:'Underside',az:0,el:-88,d:16,t:[-1.2,0,-1]},remote:{n:'Remote control',az:0,el:0,d:11,t:[3.7,.15,0]}},
 extras:[{id:'remote',n:'Remote control',on:true}],
 groups:[{id:'front',n:'Camera, front and sides',zoom:9},{id:'rear',n:'Connectors',zoom:6},{id:'base',n:'Underside',zoom:9},{id:'remote',n:'Infrared remote control',zoom:6}],
 controls,menus:menus('400'),
 models:[model('400b','KY-PZ400N (black)',A4),model('400w','KY-PZ400N (white)',A4),model('200nb','KY-PZ200N (black)',A2+' and NDI|HX.'),model('200nw','KY-PZ200N (white)',A2+' and NDI|HX.'),model('200b','KY-PZ200 (black)',A2+'.'),model('200w','KY-PZ200 (white)',A2+'.')],
 tasks:[
  {n:'Store a camera position',say:'save preset, store preset, preset opslaan, positie opslaan',steps:['Press PRESET on the remote control.','Then press a number from 1 to 9.'],c:['r-preset'],p:[18]},
  {n:'Delete a stored position',say:'erase preset, remove preset, preset wissen',steps:['Press RESET on the remote control.','Then press the number of the preset.'],c:['r-reset'],p:[18]},
  {n:'Show the IP address',say:'find ip address, ip adres, what is the ip',c:['r-star','r-hash','r-number'],steps:['Press *, then #, then 4 on the remote control. The address shows on the HDMI or SDI picture.'],p:[19,24]},
  {n:'Open the web page of the camera',say:'log in, browser, web interface, password, inloggen',steps:['Type the IP address of the camera in a web browser. The factory address is 192.168.0.10.','Log in as jvc. The first password is 0000.','Choose a new password when the camera asks for it.'],c:['lan'],go:'web|live|live',p:[25]},
  {n:'Set the gain by hand',say:'lower gain, raise gain, less gain, more gain, gain verlagen',steps:['Press MENU and open Exposure.','Set Mode to Manual.','Set Gain.'],go:'Exposure>Gain',p:[39,40]},
  {n:'Set the iris by hand',say:'open iris, close iris, aperture, diafragma',steps:['Press MENU and open Exposure.','Set Mode to Manual or AAE.','Set Iris.'],go:'Exposure>Iris',p:[39,40]},
  {n:'Set the white balance from the light in the room',say:'awb, one push, witbalans, wrong colour',steps:['Press MENU and open Color.','Set WB Mode to OnePush.','Press HOME.'],go:'Color>WB Mode',p:[41]},
  {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:['Press MENU and open Restore Default.','Set Restore? to Yes.','Press HOME.'],go:'Restore Default>Restore?',p:[44]},
  {n:"Store a camera position from the web page",say:"save preset, preset in browser, more presets, preset opslaan",steps:["Open the web page of the camera and turn the camera to the position you want.", "Type a number from 1 to 255 in Preset.", "Press Set. Call goes back to that position."],go:"web|live|pset",p:[27]}],
 start:{n:'Pick a part',what:'Drag to turn the camera. Tap a part of the camera or a button on the remote control to read what it does.'},
 unsure:['The rear of the PZ400N head has slots. JVC shows them from the side only, so they are left out and the model is plain there.','Whether the PZ400N rear panel has a cover or a gap where the PZ200 has its USB 3.0 connector. It is left plain.','Exact places of the screw holes and small holes on the underside.','The curve of the side walls behind the round part. It follows the slanted drawing on page 22.','The exact place of the small print beside the front window. It follows the photos.','The parts inside the connectors and the lens.'],
 gaps:[
  'JVC shows only one page of the on-screen menu, the main menu. It is drawn like the picture. The other pages are a plain list, with the names, order and values from the manual.',
  'The manual pictures only the first page of the web page, so only that page is drawn. The others are explained in the list.',
  'How far the camera moves with one press is not in the manual. In the working menu each press turns the 3D model by a fixed step of our own.',
  'The manual gives the range for Saturation, but not the size of a step.',
  'The manual does not say what the USB 2.0 connector is for.',
  'The maker\'s logo on the camera is left out.',
  'The U (American) and E (European) versions share this manual.'],
 build:(k,id)=>buildCam(k,id)
});
}
