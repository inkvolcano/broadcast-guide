/* JVC GY-HMZ1 guide. Every explanation comes from JVC's instructions LYT2384-002A (138 PDF pages, PDF page = printed page). */
{
const PDF='https://archive.org/download/manualsbase-id-29355/29355.pdf';
const V='VIDEO>',S='IMAGE>',C='COMMON>',O={x:'open'};
const controls=[
/* ---------- front ---------- */
{id:'lens',n:'Two lenses',g:'front',off:'cover',what:'One lens for each eye. In 2D the camera makes a normal picture.',spec:[['3D','F1.2 to 2.28, f = 3.76 to 18.8 mm, 5x zoom'],['2D','F1.2 to 2.8, f = 3.76 to 37.6 mm, 10x zoom'],['Sensors','Two of 1/4.1 inch, 3.32 million pixels']],warn:'Never point the lenses at the sun.',p:[28,132],k:'twin lens stereo optics'},
{id:'cover',n:'Lens cover',g:'front',x:'cover',what:'Protects the lenses. Open it before you record.',p:[26,121],k:'cap black picture shutter'},
{id:'coversw',n:'Lens cover switch',g:'grip',what:'Opens and closes the lens cover.',use:'Slide it up to open the cover. Close it when you do not use the camera.',p:[26,121],k:'black picture no image lens cap'},
{id:'hood',n:'Front of the camera',g:'front',what:'The wide front holds both lenses, the two microphones and a sensor for the remote control.',p:121,k:'hood housing'},
{id:'mic',n:'Stereo microphone',g:'front',what:'Records the sound in stereo.',use:'WIND CUT makes wind noise softer. MIC LEVEL shows the level on the screen.',p:[91,96,121],go:V+'WIND CUT',k:'sound audio wind noise built-in'},
{id:'sensorf',n:'Remote sensor, front',g:'front',what:'Receives the supplied remote control RM-V760U.',spec:[['Range','Within 5 m']],p:[18,121],go:C+'REMOTE',k:'infrared ir remote control'},
/* ---------- top ---------- */
{id:'snapshot',n:'SNAPSHOT button',label:'SNAPSHOT',g:'top',what:'Takes a still image.',use:'Press it halfway to focus until the focus mark turns green, then press it fully.',p:[29,121],try:[['Take a picture','vs','snap']],k:'photo still picture shutter foto'},
{id:'zoom',n:'Zoom and volume lever',label:'W/T',g:'top',what:'Zooms while you record. While a video plays it changes the volume.',use:'W shows more of the scene, T brings the subject closer.',spec:[['3D','Up to 5x'],['2D','Up to 10x optical, up to 200x digital']],p:[28,59,121],try:[['Zoom in','close','tele'],['Zoom out','close','wide']],k:'zoom tele wide louder volume'},
{id:'shoe',n:'Shoe',g:'top',off:'handle',what:'Holds the audio unit with the handle.',use:'Slide the audio unit all the way in, then tighten its screw.',p:[7,121],k:'cold shoe accessory mount'},
/* ---------- grip side ---------- */
{id:'battcover',n:'Battery cover',g:'grip',off:'open',what:'The battery sits behind it.',p:[8,121],k:'accu door'},
{id:'battery',n:'Battery pack',g:'grip',x:'open',what:'Powers the camera. It is not charged when you buy it.',use:'Line up the top with the mark on the camera and slide it in until it clicks. Press the battery release lever to take it out.',spec:[['Supplied','BN-VF823U or BN-VF823E'],['Charging','3 h 40 min in the camera, 2 h 30 min in the charger']],warn:'Use JVC batteries only.',p:[8,9,132],k:'accu charge bn-vf823 power'},
{id:'strap',n:'Grip belt',g:'grip',what:'Holds the camera to your hand.',use:'Open the pad, pull the belt back, set its length and close it again.',warn:'Make sure the belt is fastened well, or the camera can fall.',p:[9,121],k:'hand strap'},
{id:'micin',n:'Microphone connector',label:'MIC',g:'grip',x:'open',what:'Input for an external microphone. The cable of the audio unit goes in here too.',spec:[['Plug','Stereo mini-jack']],p:[7,121],k:'external mic 3.5 mm input'},
/* ---------- rear ---------- */
{id:'phones',n:'Headphones connector',g:'rear',x:'open',what:'Lets you listen while you record and play.',use:'Open the cover first. Set the volume with HEADPHONE VOL. ADJ. in the menu.',p:[17,97,121],go:V+'HEADPHONE VOL. ADJ.',k:'monitor audio listen'},
{id:'rec',n:'START/STOP button',label:'START/STOP',g:'rear',what:'Starts and stops recording video.',use:'Recording stops by itself after 12 hours.',p:[26,28,121],try:[['Start or stop','rec']],k:'record red button opnemen film'},
{id:'access',n:'ACCESS lamp',g:'rear',what:'Lights or blinks while the camera reads or writes files.',warn:'Do not take out the battery, the adapter or the card while it is on.',p:[28,121],k:'busy light led'},
{id:'charge',n:'POWER/CHARGE lamp',g:'rear',what:'Lit: the camera is on. Blinking: the battery charges. Off: charging has finished.',p:[8,121],k:'charging light led green'},
{id:'rcover',n:'Cover of HDMI and DC',g:'rear',off:'open',what:'Open it for the HDMI connector and the DC connector.',p:[121],k:'door'},
{id:'hdmi',n:'HDMI connector',label:'HDMI',g:'rear',x:'open',what:'Shows your recordings on a TV, also in 3D.',use:'Pick the 3D signal with HDMI OUTPUT.',spec:[['Type','HDMI mini']],p:[65,116,121],go:C+'HDMI OUTPUT',k:'tv output monitor 3d tv'},
{id:'dc',n:'DC connector',label:'DC',g:'rear',x:'open',what:'For the AC adapter, to charge the battery or to run the camera from the mains.',use:'The battery charges while the monitor is closed.',spec:[['Input','DC 11 V']],p:[8,9,121,132],k:'power supply adapter charge'},
/* ---------- buttons round the 3D button ---------- */
{id:'btn3d',n:'3D button',label:'3D',g:'buttons',what:'Switches between 3D and 2D, for recording and for playback.',use:'Hold it until its light comes on (3D) or goes out (2D). 3D and 2D files stand in separate lists.',p:[57,122],try:[['Switch 3D or 2D','close','d3']],k:'stereo depth 2d'},
{id:'user',n:'USER button',label:'USER',g:'buttons',what:'Runs the function that you give it in the menu.',use:'Ten functions can go on it. In video DIS is one of them, for still images SELF-TIMER takes that place.',p:[44,122],go:V+'USER BUTTON SETTING',k:'assign custom button'},
{id:'vs',n:'Video/still button',g:'buttons',what:'Switches between video and still images.',p:[26,29,122],try:[['Press it','close','vs']],k:'photo mode movie'},
{id:'iauto',n:'i.AUTO button',label:'M/A',g:'buttons',what:'Switches between Intelligent Auto and Manual.',use:'In Manual the menu also has focus, brightness, shutter speed, aperture and white balance.',p:[33,122],try:[['Press it','close','iauto']],k:'manual auto mode handmatig'},
{id:'info',n:'INFO button',label:'INFO',g:'buttons',what:'Shows the recording time left and the battery. In playback, with the video paused, it shows the date and length of the file.',p:[54,59,122],try:[['Press it','close','info']],k:'remaining time battery'},
{id:'adj',n:'ADJ button',label:'ADJ',g:'buttons',what:'Gives a setting to the control dial, and switches that setting on or back to automatic.',use:'Hold it about 3 seconds, choose the setting with the dial and press ADJ.',spec:[['For','Brightness, focus, shutter speed, aperture, white balance, parallax']],p:[45,122],k:'adjust dial function'},
{id:'dial',n:'Control dial',g:'buttons',what:'Changes the setting that you chose with ADJ.',p:[45,122],k:'wheel knob focus iris'},
{id:'sensorr',n:'Remote sensor, rear',g:'buttons',what:'Receives the remote control when you stand behind the camera.',spec:[['Range','Within 5 m']],p:[18,122],k:'infrared ir'},
/* ---------- monitor side ---------- */
{id:'lcdcover',n:'LCD monitor',g:'side',what:'Open it to switch the camera on, close it to switch the camera off. Turn it round to film yourself.',use:'With QUICK RESTART on, the camera starts at once when you open it again within 5 minutes.',p:[14,113,122],go:C+'QUICK RESTART',k:'screen display selfie flip'},
{id:'lcd',n:'3D touch screen',g:'side',what:'Shows the picture, in 3D without glasses, and works the menu by touch.',use:'Tap lightly. If it reacts next to your finger, use TOUCH SCREEN ADJUST.',p:[9,114,122],go:'VIDEO',k:'menu display touchscreen'},
{id:'power',n:'Power button',g:'side',what:'Switches the camera on or off while the monitor is open. Hold it.',p:[10,122],try:[['Press it','power']],k:'on off aan uit'},
{id:'speaker',n:'Speaker',g:'side',what:'Plays the sound of your videos.',use:'Change the volume with the zoom lever.',p:[59,122],k:'loudspeaker sound volume'},
{id:'sdcover',n:'SD card cover',g:'side',off:'open',what:'The card slot is behind it.',p:[10,122],k:'door memory'},
{id:'sdslot',n:'SD card slot',label:'SD',g:'side',x:'open',what:'Takes one SD, SDHC or SDXC card.',use:'Switch the camera off first. Put the card in with its label up. To take it out, push it in once and pull it straight out.',spec:[['For THR','Class 10 advised, Class 6 or higher needed'],['For UXP','Class 6 advised'],['For other video','Class 4 or higher'],['Largest','64 GB']],p:[10,11,122],go:C+'REC MEDIA FOR VIDEO',k:'memory card sdhc sdxc kaart'},
{id:'avcover',n:'Cover of USB and AV',g:'side',off:'open',what:'Open it for the USB and AV connectors.',p:122,k:'door'},
{id:'usb',n:'USB connector',label:'USB',g:'side',x:'open',what:'Connects to a computer, a Blu-ray recorder, a USB hard disk or a DVD writer for copies.',p:[75,122],k:'copy backup computer pc'},
{id:'av',n:'AV connector',label:'AV',g:'side',x:'open',what:'Sends normal video and sound to a TV or a recorder.',p:[65,122],go:C+'VIDEO OUTPUT',k:'composite analog tv output'},
/* ---------- audio unit ---------- */
{id:'handlebar',n:'Audio unit with handle',g:'handle',x:'handle',what:'Gives the camera a handle and two XLR inputs. It is not on the camera when you buy it.',spec:[['Camera with it','134 x 154 x 234 mm, 850 g without battery']],p:[7,132],k:'grip xlr adapter'},
{id:'hscrew',n:'Screw of the audio unit',g:'handle',x:'handle',what:'Fixes the audio unit to the shoe of the camera.',use:'Turn it clockwise. A coin helps to make it really tight.',warn:'When it is loose, the audio unit can fall off.',p:7,k:'tighten mount loose'},
{id:'ch2in',n:'CH-2 INPUT switch',g:'handle',x:'handle',what:'Chooses which input goes to channel 2.',use:'INPUT1 always goes to channel 1 as well.',spec:[['INPUT1','Input 1 on both channels'],['INPUT2','Input 2 on channel 2']],p:7,k:'audio channel routing one microphone both channels'},
{id:'in1',n:'INPUT1 connector',label:'INPUT1',g:'handle',x:'handle',what:'Input for a microphone. It goes to channel 1.',spec:[['Type','XLR']],p:7,k:'xlr mic audio in'},
{id:'in2',n:'INPUT2 connector',label:'INPUT2',g:'handle',x:'handle',what:'Input for a second microphone. The CH-2 INPUT switch puts it on channel 2.',spec:[['Type','XLR']],p:7,k:'xlr mic audio in'},
{id:'micholder',n:'Microphone holder',g:'handle',x:'handle',what:'Holds a microphone. The microphone itself is not supplied.',p:7,k:'clamp shotgun'},
{id:'micknob',n:'Knob of the microphone holder',g:'handle',x:'handle',what:'Opens the holder when you turn it anti-clockwise and fixes the microphone when you turn it clockwise.',p:7,k:'tighten'},
{id:'clamp',n:'Cable clamp',g:'handle',x:'handle',what:'Keeps the microphone cable in place.',warn:'It is not for the cable of the audio unit itself.',p:7,k:'cable holder'},
{id:'acable',n:'Cable of the audio unit',g:'handle',x:'handle',what:'Carries the sound to the microphone connector of the camera.',use:'Open the MIC cover and plug it in, or the inputs do not work.',p:7,k:'plug no sound'},
{id:'ashoe',n:'Shoe on the audio unit',g:'handle',x:'handle',what:'A shoe on top of the audio unit. It shows in the photos. The manual does not describe it.',p:7,k:'accessory light mount'},
/* ---------- underside ---------- */
{id:'tripod',n:'Tripod socket',g:'base',what:'For a tripod or monopod. The second hole is for the positioning pin.',use:'Set DIS to OFF on a tripod.',p:[17,46],go:V+'DIS',k:'mount screw plate statief'}
];
const EX=[{id:'handle',n:'Audio unit',on:true},{id:'cover',n:'Lens cover',on:false},{id:'open',n:'Open covers',on:false}];
Guide({
 title:'JVC GY-HMZ1',maker:'JVC',intro:'Handheld 3D camcorder from 2011 with two lenses, a sensor for each eye and a screen that shows 3D without glasses. Pick a part to see what it does.',example:'parallax',
 manual:{url:PDF,name:'JVC GY-HMZ1U/E instructions (PDF)',date:'138 pages',offset:0,note:'JVC\'s own manual LYT2384-002A, as kept by the Internet Archive.'},
 sources:[{n:'Photo of the monitor side (shape and colours of the model only)',url:'https://www.adorama.com/images/Large/jvgyhmz1u_2.jpg'},{n:'Photo from the front',url:'https://www.adorama.com/images/Large/jvgyhmz1u_1.jpg'}],
 modelNote:'The model has the sizes from page 132 of the manual. The monitor side is measured from a photo, the other sides follow the part drawings on pages 7, 121 and 122.',
 dist:18,center:[-.9,1.4,0],floor:-1.68,
 views:{
  start:{n:'Three-quarter',az:-36,el:14,d:18,t:[-.9,1.4,0],open:0},left:{n:'Monitor side',az:0,el:0,d:18,t:[-.9,1.4,0],open:0},lcd:{n:'LCD open',az:36,el:14,d:13,t:[1.6,-.4,1.4],open:1},right:{n:'Grip side',az:180,el:0,d:18,t:[-.9,1.4,0],open:0},
  front:{n:'Front',az:-90,el:0,d:15,t:[0,1.2,-.4],open:0},rear:{n:'Rear',az:90,el:0,d:15,t:[0,1.2,-.4],open:0},btns:{n:'Rear buttons',az:80,el:10,d:7,t:[3.6,-.3,0],open:0},grip:{n:'Grip and switch',az:145,el:22,d:13,t:[0,.2,-1.6],open:0},top:{n:'Top',az:0,el:89,d:18,t:[-.9,0,0],open:0},bottom:{n:'Bottom',az:0,el:-89,d:15,open:0}},
 door:{open:'Open the LCD',close:'Close the LCD',set:f=>{if(lcdPivot)lcdPivot.rotation.y=-f*88*Math.PI/180}},
 extras:EX,
 groups:[{id:'front',n:'Front and lenses',zoom:9},{id:'top',n:'Top',zoom:8},{id:'grip',n:'Grip side',zoom:9},{id:'rear',n:'Rear',zoom:8},{id:'buttons',n:'Buttons round the 3D button',zoom:7,open:1},{id:'side',n:'Monitor and its bay',zoom:9,open:1},{id:'handle',n:'Audio unit',zoom:11},{id:'base',n:'Underside',zoom:10}],
 controls,
 menus:{frame:'menu.html',title:'Menus',intro:'This is a working copy of the camera\'s touch screen. Tap it as you would on the camera, use the buttons under it, or pick a setting from the list to jump to it. The screen on the model follows along.',tabs:menuTabs()},
 tasks:[
  {n:'Record a video',say:'start recording, film, opnemen, record',steps:['Slide the lens cover switch up.','Open the monitor and choose video with the video/still button.','Check that i.A. shows, for Intelligent Auto.','Press START/STOP. Press it again to stop.'],c:['coversw','lcdcover','vs','rec'],p:[26]},
  {n:'Switch between 3D and 2D',say:'stereo, normal video, turn off 3d, 3d uit',steps:['Hold the 3D button until its light goes out for 2D, or comes on for 3D.'],c:['btn3d'],p:[122]},
  {n:'Correct a 3D picture that looks double',say:'parallax, double image, ghosting, dubbel beeld, 3d depth',steps:['Tap the parallax button at the top left of the screen.','Tap MANUAL.','Tap + or - until the left and right pictures match, then tap SET.','If it stays double, show 2D on the monitor.'],c:['lcd'],p:[32]},
  {n:'Pick the 3D format',say:'mvc, avchd, side by side, edit 3d, blu-ray',steps:['Tap MENU and 3D VIDEO REC FORMAT.','MP4(MVC) has the best quality but plays only on this camera. AVCHD suits discs and other equipment.'],c:['lcd'],go:V+'3D VIDEO REC FORMAT',p:[24,92]},
  {n:'Film close to the subject',say:'close up, macro, minimum distance, dichtbij',steps:['In 3D keep at least 80 cm at the wide end.','For closer shots go to 2D and Manual, tap MENU and set TELE MACRO to ON.'],c:['btn3d','iauto','lcd'],go:V+'TELE MACRO',p:[5,43]},
  {n:'Take a still image',say:'photo, foto, picture',steps:['Choose still images with the video/still button.','Press SNAPSHOT halfway to focus, then fully.'],c:['vs','snapshot'],p:[29]},
  {n:'Set the brightness by hand',say:'exposure, too dark, too bright, belichting, te donker',steps:['Press i.AUTO until M shows.','Tap MENU, BRIGHTNESS ADJUST and MANUAL.','Tap the arrows and then SET.'],c:['iauto','lcd'],go:V+'BRIGHTNESS ADJUST',p:[38]},
  {n:'Lower the gain or noise in the dark',say:'gain, noise, grainy picture, ruis, lower gain',steps:['Tap MENU and GAIN UP.','OFF leaves dark scenes dark. ON and AUTO SLOW-SHUTTER make them brighter by themselves.'],c:['lcd'],go:V+'GAIN UP',p:[90]},
  {n:'Set the iris',say:'aperture, iris, depth of field, blurry background, diafragma',steps:['Press i.AUTO until M shows.','Tap MENU, APERTURE PRIORITY and MANUAL.','Tap the arrows and then SET.'],c:['iauto','lcd'],go:V+'APERTURE PRIORITY',p:[40]},
  {n:'Set the shutter speed',say:'shutter, flicker, motion blur, sluitertijd',steps:['Press i.AUTO until M shows.','Tap MENU, SHUTTER SPEED and MANUAL.','Tap the arrows and then SET.'],c:['iauto','lcd'],go:V+'SHUTTER SPEED',p:[39]},
  {n:'Focus by hand',say:'out of focus, manual focus, scherpstellen, onscherp',steps:['Press i.AUTO until M shows.','Tap MENU, FOCUS and MANUAL.','FOCUS ASSIST colours the outlines that are sharp.'],c:['iauto','lcd'],go:V+'FOCUS',p:[36,37]},
  {n:'Correct the colours',say:'white balance, witbalans, orange, blue, wrong colour',steps:['Press i.AUTO until M shows.','Tap MENU and WHITE BALANCE and pick the light.','For MWB, fill the picture with white paper and hold MWB until its mark stops blinking.'],c:['iauto','lcd'],go:V+'WHITE BALANCE',p:[41]},
  {n:'Put a setting on the control dial',say:'dial, wheel, quick focus, quick iris',steps:['Hold ADJ for about 3 seconds.','Choose the setting with the dial and press ADJ.','Turn the dial to change it. Press ADJ to go back to automatic.'],c:['adj','dial'],p:[45]},
  {n:'Connect an XLR microphone',say:'external mic, xlr, geluid, microfoon aansluiten',steps:['Slide the audio unit into the shoe and tighten its screw.','Plug its cable in the MIC connector.','Put the microphone in the holder and turn the knob.','Plug it in INPUT1. With CH-2 INPUT at INPUT1 it goes to both channels.'],c:['shoe','hscrew','micin','micholder','in1','ch2in'],p:[7]},
  {n:'Fix sound that is too loud or too soft',say:'audio level, distortion, mic level, geluid te hard',steps:['Set MIC LEVEL to ON, so that you see the level.','Change MIC LEVEL SETTING until the level no longer turns red.'],c:['lcd'],go:V+'MIC LEVEL SETTING',p:[96]},
  {n:'Record on the SD card',say:'memory card, sd card, internal memory full, geheugen vol',steps:['Hold the power button to switch the camera off, then put the card in with its label up.','Tap MENU, the gear and REC MEDIA FOR VIDEO, and pick SD CARD.'],c:['power','sdslot','lcd'],go:C+'REC MEDIA FOR VIDEO',p:[10,111]},
  {n:'Format an SD card',say:'format, erase card, wissen, formatteren',steps:['Tap MENU, the gear and FORMAT SD CARD. All files on the card are lost.'],c:['lcd'],go:C+'FORMAT SD CARD',p:[120]},
  {n:'See the time and battery left',say:'remaining time, battery left, hoe lang nog, accu',steps:['Press INFO for the recording time.','Tap the battery on the screen, or press INFO again, for the battery.'],c:['info'],p:[54]},
  {n:'Charge the battery',say:'charge, opladen, accu leeg, power',steps:['Slide the battery in until it clicks.','Connect the AC adapter to DC and close the monitor.','The POWER/CHARGE lamp blinks while it charges and goes out when it is full.'],c:['battery','dc','charge'],p:[8]},
  {n:'Show 3D on a TV',say:'3d tv, hdmi, no 3d on tv, television',steps:['Connect HDMI to the TV.','Leave HDMI OUTPUT at AUTO. If the TV shows no 3D, try SIDE-BY-SIDE OUTPUT or CERTAIN TV TYPES.'],c:['hdmi'],go:C+'HDMI OUTPUT',p:[65,116]},
  {n:'Film at 24p',say:'24p, film look, frame rate, cinema',steps:['Use 3D with 3D VIDEO REC FORMAT at MP4(MVC).','Tap MENU, SYSTEM SELECT and 24p.'],c:['lcd'],go:V+'SYSTEM SELECT',p:[92]},
  {n:'Make a time lapse',say:'timelapse, interval, slow change',steps:['Tap MENU and TIME-LAPSE RECORDING and pick 1, 10 or 80 seconds.','Press START/STOP to start.'],c:['lcd','rec'],go:V+'TIME-LAPSE RECORDING',p:[50,51]},
  {n:'Set the clock',say:'date, time, klok, datum instellen, set date/time',steps:['Tap MENU, the gear and CLOCK ADJUST.','Set the date and time and tap SET.','Pick your region and tap SAVE.'],c:['lcd'],go:C+'CLOCK ADJUST',p:[14]},
  {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:['Tap MENU, the gear and FACTORY PRESET.'],c:['lcd'],go:C+'FACTORY PRESET',p:[118]}],
 start:{n:'Pick a part',what:'Drag to turn the camera. Tap a button or connector to read what it does. "Open the LCD" shows the screen and the parts behind it, "Open covers" shows the connectors and the battery.'},
 unsure:['The grip side, the rear, the underside and the parts behind the monitor. No photo of them was found, so shapes and places follow small drawings in the manual, and the colours are a guess.','The distance between the two lenses, and the glass inside the windows. The manual gives no number.','The shape of the lens cover.','Where USB and AV sit behind their cover, and HDMI and DC behind theirs. The order is not certain.','The shape of the battery and its place behind the cover.','The battery release lever. The manual names it, but its place is not clear in the drawing, so it is not on the model.','The shape of the XLR inputs and of the cable. They follow the drawings on page 7.'],
 gaps:['JVC\'s manual names only two factory settings: MP4(MVC) as the 3D format and AUTO for parallax. The other settings start empty in the practice menu.','The manual blurs most texts in its pictures of the menus. The settings here stand in the order of its own list.','Of the shutter speeds and apertures the manual gives only the limits and one example. The practice screen stops only at those.','Marks for scene, white balance and other settings appear as short words. The manual shows them as small icons.','The clock, times and file numbers are the examples in the manual, not live values.','Not copied: the screens after LANGUAGE, COPY, MOVE, PROTECT, SEARCH DATE and formatting, and the list that the ADJ button opens.'],
 build:(k,id)=>buildCam(k,id)
});
}
