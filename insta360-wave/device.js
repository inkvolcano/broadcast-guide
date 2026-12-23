/* Insta360 Wave: explanations. p: a number is a page of the user manual (PDF), a word is a support page in pages.js. */
(()=>{
const C=(g,id,n,what,p,o={})=>({g,id,n,what,p:[].concat(p),...o});
const controls=[
C('body','indicator-light','Indicator light','The light on the front shows what the Wave is doing.',[4,7],{pos:[['Green','On, Bluetooth paired, or off and fully charged'],['Orange, slowly on and off','Off and charging'],['Red','Microphone muted'],['Cyan','In a call, or recording'],['Cyan, pulsing','The body goes up or down'],['Blue, pulsing','Updating the firmware'],['Yellow, flashing','Fault, or pairing or update failed']],use:'A support page also names a flashing blue light: Bluetooth in use.',k:'led color status lamp'}),
C('body','microphones','Microphones','Eight small microphones: four in the rim on top and four around the body.',[4,29],{go:'mode',spec:[['Range','5 meters'],['Frequencies','20 Hz to 20 kHz'],['Sampling','48 kHz']],k:'mic pickup array'}),
C('body','speaker','Speaker','The sound comes out of openings on the sides and out of the underside of the body.',[4,8],{warn:'Do not press on these places. There is also a pressure sensor.',spec:[['Loudest','91 dB SPL at 0.5 m / 1 W']],go:'main.spk',k:'volume sound output loud'}),
C('body','rear-groove','Groove at the back','A thin groove around the back, near the top.',4,{est:'The manual shows this groove but does not say what it is for.'}),
C('base','column','Column','Carries the body. It comes out when the Wave switches on.',[4,8,9],{pos:[['Raised','248 mm high'],['Lowered','198 mm high']],use:'You can set the height in Settings.',warn:'Keep the space free while it goes up or down.',go:'set.height',k:'lift height raise lower'}),
C('top','top-cover','Top cover','Holds the dongle. Take it off to mount an Insta360 Link 2 webcam.',[4,21],{x:'cover',use:'Lift it along the edge with a finger or a thin tool. When you put it back, line up the arrow on its underside with the arrow next to the contacts.',k:'lid cap'}),
C('top','dongle','Dongle','A small wireless plug for a computer. It has a USB-A plug.',[4,5,11],{x:'cover',use:'It pairs by itself the first time. Put it back in the direction that is marked in the slot. For USB-C there is an adapter in the box.',go:'set.dongle',k:'usb wireless receiver stick'}),
C('top','contact-pins','Contacts for the Link 2','Under the top cover. The webcam clicks on here and gets its connection.',[21,24],{off:['cover'],use:'The serial number is next to the contacts.',k:'webcam camera pins serial number sn'}),
C('base','touchscreen','Touchscreen','Shows the time, volume, microphone and the recording button. The body covers it when the Wave is off.',[4,6,30],{spec:[['Size','1.82 inch']],try:[['Main screen','main'],['Recording','rec'],['More functions','more'],['Audio Mode','mode'],['Settings','set']],k:'display menu'}),
C('base','power-button','Power button','At the back of the base.',[4,9,10],{pos:[['Hold, when off','Switches on. The body goes up'],['Hold, when on','Switches off. The body goes down'],['Press, when on','Screen off or on'],['Press, when off','Shows the battery level with the light']],k:'on off power switch'}),
C('base','usb-c-port','USB-C port','For charging, and for the sound to and from a computer.',[4,10,11],{use:'The Wave switches on by itself when you connect power.',spec:[['Input','5 V / 3 A or 9 V / 2.2 A'],['Battery','9800 mAh, up to 12 hours of talking'],['Charging','5 hours']],go:'set.usb',k:'charge cable computer'}),
C('base','suction-cup','Suction cup','Holds the Wave on a flat, smooth and clean table. Press down lightly.',[4,8],{use:'To take it off, hold the top, tilt it to one side and lift.',k:'foot table stick'})];

const I=(n,what,p,o={})=>({n,what,p:[].concat(p),...o}),OO='On, Off';
const tabs=[
{n:'Main screen',p:[6],what:'The first screen after switching on.',items:[
 I('Status bar','Date, Wi-Fi, battery, Bluetooth and pickup pattern.',6,{go:'main.status'}),
 I('Speaker','Volume of the speaker, or speaker on and off.',[6,12],{go:'main.spk',k:'louder softer volume'}),
 I('Microphone','Switches the microphone on or off.',[6,12],{go:'main.mic',k:'mute silence'}),
 I('Record','Starts a recording. You see the time and live captions, and can pause and stop.',[6,13],{go:'main.rec',k:'recorder captions transcription'})]},
{n:'More functions',p:[6,7],what:'Swipe up or tap the arrow at the bottom of the main screen.',items:[
 I('Files','Play, summarize, mark or delete recordings.',[6,14],{go:'files',k:'recordings playback'}),
 I('Audio Mode','How it picks up sound.',[6,15,16],{go:'mode',opts:'Noise Reduction, Omnidirectional, Cardioid, Supercardioid, Figure-8, Stereo',use:'With a Link 2 on top, only Noise Reduction and Omnidirectional work while the camera follows by itself. Stereo works only through USB.',k:'polar pattern direction noise'}),
 I('Link 2, Camera Control','Shown when a Link 2 webcam is mounted.',[7,22],{go:'cam',opts:'Auto (Speaker Focus), Manual',k:'webcam tracking zoom'})]},
{n:'Settings',p:[6],what:'Open More functions and tap Settings.',items:[
 I('Wi-Fi','Connects to your network, for cloud and firmware.',17,{go:'wifi.on',opts:OO,k:'network internet wlan'}),
 I('Bluetooth','Connects a phone or computer.',12,{go:'set.bt',opts:OO,use:'Auto Reconnect connects to the last device by itself.',k:'pair phone'}),
 I('Mic Volume','Volume of the microphone.',12,{go:'set.micv',k:'gain level sensitivity'}),
 I('Lossless Audio','Saves WAV next to MP3.',13,{go:'set.loss',opts:OO,k:'wav quality format'}),
 I('Password','Six digits to protect the files.',14,{go:'set.pass',k:'lock privacy pin'}),
 I('USB Mode','File Transfer copies files to a computer.',[14,'usb'],{go:'set.usb',k:'drive copy export'}),
 I('Device height','Moves the body up or down.',[6,8],{go:'set.height',k:'raise lower'}),
 I('Language','Language of the screen.',6,{go:'set.lang'}),
 I('AI Features','Summaries, language of the text and cloud sync.',[19,20],{go:'ai',k:'transcription summary insight'}),
 I('Firmware Update','Under General.',26,{go:'gen.fw',k:'software version'}),
 I('Restore Factory','Under General.',['reset'],{go:'gen.reset',k:'reset default'}),
 I('About','Model, serial number and firmware version. Under General.',24,{go:'about',k:'serial number sn'})]}];

const tasks=[
{n:'Switch it on or off',say:'power, turn on, shut down, aanzetten, uitzetten',steps:['Keep the space above and under the body free.','Hold the power button at the back. The body goes up and the Wave is on.','Hold it again to switch off. The body goes down.'],c:['power-button','column'],p:[9]},
{n:'Make the speaker louder or softer',say:'volume, too loud, too quiet, harder, zachter, geluid',steps:['Tap the speaker symbol on the main screen.','Change the volume.'],c:['touchscreen','speaker'],go:'main.spk',p:[6,12]},
{n:'Lower the microphone gain',say:'mic volume, gain, too loud, level, gevoeligheid, microfoon zachter',steps:['Swipe up on the main screen and tap Settings.','Open Mic Volume and change it.'],c:['touchscreen','microphones'],go:'set.micv',p:[12]},
{n:'Mute the microphone',say:'silence, mute, stil, dempen',steps:['Tap the microphone symbol on the main screen. The light turns red.','Tap it again to switch the microphone on.'],c:['touchscreen','indicator-light'],go:'main.mic',p:[6,7]},
{n:'Connect to a computer with the cable',say:'usb, pc, mac, laptop, zoom, teams, aansluiten',steps:['Connect the USB-C cable to the Wave and the computer.','Choose Insta360 Wave as microphone and as speaker, in the system or in the meeting program.'],c:['usb-c-port'],p:[11,12]},
{n:'Connect to a computer without a cable',say:'dongle, wireless, draadloos',steps:['Take the dongle out of the top cover.','Put it in a USB-A port. For USB-C, use the adapter in the box.','The first time it pairs by itself. Choose Insta360 Wave as microphone and speaker.'],c:['dongle'],go:'set.dongle',p:[11,12]},
{n:'Connect a phone with Bluetooth',say:'pair, bluetooth, telefoon, koppelen, iphone, android',steps:['Swipe up on the main screen, tap Settings and Bluetooth, and switch it on.','Look for the name on the screen in the Bluetooth list of your phone and connect.'],c:['touchscreen'],go:'set.bt',p:[12]},
{n:'Record a conversation',say:'recording, voice recorder, opnemen, interview, meeting',steps:['Put the Wave within 5 meters of the people who speak.','Tap Record on the main screen.','Tap pause or stop. The file is saved on the device.'],c:['touchscreen'],go:'main.rec',p:[13,14]},
{n:'Record in better quality',say:'wav, lossless, mp3, kwaliteit',steps:['Open Settings.','Switch on Lossless Audio. A WAV file is then saved as well.'],go:'set.loss',p:[13]},
{n:'Copy recordings to a computer',say:'files, export, transfer, bestanden, overzetten',steps:['Connect the Wave to the computer with a USB-C cable.','Swipe up on the screen, open Settings, USB Mode and choose File Transfer.','Copy the files from the drive that the computer shows.'],c:['usb-c-port'],go:'set.usb',p:[14,'usb']},
{n:'Reduce background noise',say:'noise, ruis, lawaai, noise reduction',steps:['Swipe up on the main screen and tap Audio Mode.','Choose Noise Reduction.'],c:['touchscreen'],go:'mode.nr',p:[15]},
{n:'Choose from which side it picks up sound',say:'pickup pattern, cardioid, omni, figure 8, direction, richting, stereo',steps:['Swipe up on the main screen and tap Audio Mode.','One person in front: Cardioid or Supercardioid. A group: Omnidirectional. Two people opposite each other: Figure-8. Music through USB: Stereo.'],c:['microphones'],go:'mode.omni',p:[15,16]},
{n:'Protect the recordings with a password',say:'privacy, lock, pin, wachtwoord',steps:['Open Settings and tap Password.','Set six digits. They are asked when you open the files.'],go:'set.pass',p:[14]},
{n:'Get a text or summary of a recording',say:'transcription, ai, summary, samenvatting, notulen',steps:['Once: install Wave Controller on a computer, connect the Wave with the cable and bind your account.','On the Wave, open Files and choose the recording.','Tap the AI summary button and scan the QR code.'],c:['touchscreen'],go:'files.sum',p:[19,20]},
{n:'Mount a Link 2 webcam on top',say:'camera, webcam, link 2, video',steps:['Lift off the top cover along its edge.','Put the Link 2 on top with the contacts lined up.','Connect the Wave to the computer with the USB-C cable. The dongle does not work for this.','Choose the Link 2 as camera and the Wave as microphone and speaker.'],c:['top-cover','contact-pins'],go:'cam',p:[21,22]},
{n:'Charge it',say:'battery, laden, opladen, accu',steps:['Connect a charger with the USB-C cable. The Wave switches on by itself.','To charge while it is off, hold the power button. The light then flashes orange slowly, and is green when full.'],c:['usb-c-port','indicator-light'],p:[10]},
{n:'Check the battery',say:'battery level, accu, leeg',steps:['On: look at the battery symbol at the top of the main screen.','Off: press the power button once and look at the light.'],c:['power-button','indicator-light'],go:'main.status',p:[6,9]},
{n:'Take it off the table',say:'move, stuck, suction, verplaatsen, zuignap',steps:['Hold the top.','Tilt it to one side and lift. Do not pull hard.'],c:['suction-cup'],p:[8,28]},
{n:'Update the firmware',say:'software, update, bijwerken',steps:['Put the dongle in its place first.','With Wi-Fi: open Settings, General, Firmware Update.','Or use the program Wave Controller on a computer.','Do not use the Wave during the update.'],c:['dongle'],go:'gen.fw',p:[26]},
{n:'Reset to factory settings',say:'reset, problem, fabrieksinstellingen',steps:['Swipe up on the screen and tap Settings, General.','Tap Restore Factory.'],go:'gen.reset',p:['reset']}];

Guide({title:'Insta360 Wave',maker:'Insta360',intro:'A speaker and microphone for meetings. The body rises when you switch it on and shows a round touchscreen underneath. Tap a part to read what it does.',example:'mute the microphone',
 manual:{url:WVP.pdf,name:'Insta360 Wave User Manual',date:'V1.0, November 2025',offset:0,page:WVP.url,label:WVP.label,note:'A few steps come from the Insta360 support pages.'},
 sources:[{n:'Insta360 support page: specifications',url:WVP.url('specs')},{n:'Insta360 support page: which meeting programs work',url:WVP.url('apps')},{n:'Insta360 product page',url:'https://www.insta360.com/product/insta360-wave'}],
 dist:31,center:[0,5.7,0],floor:0,door:WV.door,
 extras:[{id:'cover',n:'Top cover',on:true},{id:'white',n:'Arctic White',on:false}],
 views:{all:{n:'Front',az:-22,el:20,d:31,t:[0,5.7,0],open:1},side:{n:'Side',az:-90,el:8,d:31,t:[0,5.7,0],open:1},back:{n:'Back',az:205,el:14,d:31,t:[0,5.7,0],open:1},top:{n:'Top',az:0,el:62,d:12,t:[0,12.2,0],open:1},screen:{n:'Screen',az:0,el:33,d:10,t:[0,1.4,.2],open:1},low:{n:'Lowered',az:-22,el:20,d:27,t:[0,4.4,0],open:0}},
 groups:[{id:'body',n:'Body',zoom:12},{id:'top',n:'Top',zoom:9},{id:'base',n:'Base',zoom:9,open:1}],
 controls,tasks,menus:{title:'Touchscreen',intro:'Work the round touchscreen. Only screens that Insta360 shows are drawn. The rest is written out.',frame:'menu.html',tabs},
 unsure:['The manual shows no straight front, side or top view of the whole device. The places are calculated from drawings at an angle, so they can be a millimeter or two off.','The depth of the space under the top cover and of the slot for the dongle is estimated.','Which way the arrow and the contacts under the cover point, to the front or the back, is not shown. We put the arrow at the back.','The opening of the speaker is drawn on one side. A product photo shows one on the other side too.','The shape of the column is calculated from two drawings.'],
 gaps:['Insta360 shows no pictures of Files, Settings, General and AI Features, so these are written out.','The recording screen is redrawn from a product photo taken at an angle.','The underside of the body and of the suction cup is not shown, so it is left plain.','Linking three Waves, and keeping the last 5 minutes before a recording, are announced for a later update (page 23).','The support page and the manual give a slightly different list of light signals.','The cable, the USB adapter, the bag and the Link 2 webcam are not in the 3D model.','Logos are left out or written in plain letters.'],
 modelNote:'64.3 mm across, 248 mm high when raised and 198 mm when lowered, 490 g. As published. In Graphite Black and Arctic White.',
 build:WV.build})})();
