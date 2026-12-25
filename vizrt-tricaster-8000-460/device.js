/* NewTek TriCaster 8000, 860, 460 and 410. p = printed page of the TriCaster User Guide (PDF page = p + 16). */
var TCDOOR=null;
{
const MAN='https://a2gov.org/media/cv5f55wp/tcxd.pdf',QS='https://downloads.newtek.com/LiveProductionSystems/TCStandard/TriCaster-Family-QSG.pdf';
const q=(n,p)=>({t:'TriCaster family Quick Start Guide',n,s:'page '+p+' of the PDF',u:QS+'#page='+p}),PH=(t,u)=>({t:'Photo of the front on the site of '+t+' (shop)',n:'front',s:'photo',u});
const A=['m8000','m860'],B=['m460','m410'],ALL=[...A,...B],c=(id,n,g,m,what,p,o={})=>({id,n,g,m,what,p,...o});
const F8=PH('Markertek','https://www.markertek.com/productImage/hi-res/TRI-TC8000.JPG'),F6=PH('Markertek','https://www.markertek.com/productImage/hi-res/TRI-TC860.JPG'),F4=PH('Markertek','https://www.markertek.com/productImage/hi-res/TRI-TC460.JPG');
const TAL='Always connect pins 9 and 10 to ground only, or parts inside can break.';
const controls=[
/* front */
c('u-door','Front door','front',ALL,'The power switch is behind it, on the TriCaster 8000 and 860 also the drives.',[22,429],{use:'Tap Open the front, beside the model, to look inside.',est:'On the 460 and 410 only the right-hand side is pictured open, so the left side stays shut here.',p:[22,429],k:'open lid key'}),
c('u-bar','Blue light','front',['m8000'],'A light strip across the door.',[],{ref:F8,est:'The manual does not say what it means. It was measured in a photo taken at an angle.'}),
c('u-mesh','Blue air grille','front',['m860'],'Air goes in here.',[25],{ref:F6,k:'ventilation cooling fan'}),
c('u-lock','Lock and light signs','front',['m460','m410'],'The key opens the front. The signs above it are a lamp, a drive, a fan, a triangle in a circle, S1 and S2.',21,{use:'The keys are in the box.',ref:q('TriCaster 460, step 10',8),est:'The manual does not explain the signs one by one.',k:'key drive light'}),
c('u-lock','Lock','front',['m860'],'The key opens the front door. The keys are in the box.',21,{k:'key'}),
c('u-leds','PSU1, PSU2, HDD, PWR lights','front',['m860'],'Lights for power supply 1 and 2, the drive and the power. When you switch on, the blue power light comes on and the drive light flickers.',22,{ref:F6,k:'power light hard drive led'}),
c('u-model','Model name','front',B,'Tells which TriCaster you have: TCXD460 or TCXD410.',[],{ref:F4}),
c('u-ears','Rack ears with handles','front',ALL,'To mount it in a 19-inch rack. Rails are sold separately.',[25,490,491],{warn:'It is heavy, so use a shelf or a support at the back too.',k:'rack mount rails 19 inch'}),
/* inside */
c('u-power','Power switch','inside',ALL,'Switches the TriCaster on. Switch on the power supplies at the back first (8000 and 860).',22,{use:'The blue power light comes on and the drive light flickers.',ref:q('TriCaster 8000, step 14',4),k:'start boot on off'}),
c('u-bays','Removable drive bays','inside',A,'Drives for your media. Open the small door of a bay, slide the drive in with its connectors first and close the door.',[429,430],{warn:'Eject the drive in the software before you take it out while the TriCaster runs.',spec:[['Drive','SATA, 7200 rpm or better'],['Cache','32 MB or more advised']],ref:q('TriCaster 8000, step 13',4),est:'The number of four bays was measured in two photos that each show a part. A hand covers the rest.',k:'hard disk storage hdd'}),
c('u-inled','Lights inside','inside',A,'Four lights below the power button. The names are on the door of the 860: PSU1, PSU2, HDD and PWR.',22,{ref:q('TriCaster 8000, step 14',4),est:'That they have the same order as on the door of the 860 is our reading.'}),
c('u-fan','Fan','inside',A,'Cools the inside.',25,{ref:q('TriCaster 8000, step 14',4)}),
c('u-intake','Air holes','inside',A,'Below the drive bays.',25,{ref:q('TriCaster 8000, step 14',4)}),
c('u-reset','RESET','inside',B,'Restarts the computer inside.',[],{ref:q('TriCaster 460, step 10',8),warn:'The manual does not describe this button. A reset stops your show at once.',k:'restart reboot'}),
c('u-fusb','Two USB ports','inside',B,'USB ports behind the right-hand door.',[],{ref:q('TriCaster 460, step 10',8),k:'usb keyboard drive'}),
c('u-cage','Metal cover with slots','inside',B,'The space for drives is behind it.',[490],{ref:q('TriCaster 460, step 10',8),est:'The manual says that the 460 has removable drive bays and the 410 has not. No photo shows how you open them.',k:'hard disk storage hdd bay'}),
c('u-label','Sticker with the serial number','inside',B,'You need this number to register. There is room to write down the registration code.',[23,24],{ref:q('TriCaster 460, step 11',8),k:'serial number product key registration'}),
c('u-frontvent','Air holes','inside',B,'Beside the lock.',25,{ref:q('TriCaster 460, step 10',8)}),
/* video */
c('u-sdiin','SDI inputs','video',ALL,'BNC connectors for cameras and other video sources. SDI also brings the sound that is inside the signal.',28,{label:'VIDEO IN, SDI',spec:[['8000, 860','8 inputs'],['460, 410','4 inputs'],['Cable','Up to 100 m for HD, twice that for SD']],k:'camera input bnc',tasks:1}),
c('u-anin','Analog video inputs','video',['m8000','m860','m460'],'Three BNC connectors for each input. Use one, two or all three, depending on your source.',[28,29],{label:'VIDEO IN, Y Pb Pr',spec:[['Component','Y, Pb and Pr'],['Y/C (S-Video)','Y on Pb, C on Pr'],['Composite','Y']],warn:'All sources must have the same standard, such as NTSC or PAL.',k:'component composite s-video analogue camera'}),
c('u-sdiout','SDI outputs','video',ALL,'BNC connectors for recorders, screens and other equipment.',[32,33,144],{label:'VIDEO OUT, SDI',spec:[['Output 1','Always in the format of the session'],['Output 2','You choose the format'],['Output 3 (8000, 860)','A copy of 1 or 2, or one source']],use:'On the 860 the third one is called AUX.',k:'program output recorder'}),
c('u-anout','Analog video outputs','video',['m8000','m860','m460'],'Three BNC connectors for each output.',[33,41],{label:'VIDEO OUT, Y Pb Pr',spec:[['Component','Y, Pb and Pr'],['Y/C (S-Video)','Y on Pb, C on Pr, SD only'],['Composite','Y, SD only']],use:'You can use SDI and analog at the same time.',k:'component composite s-video monitor'}),
c('u-hdmi','HDMI output','video',ALL,'One more video output. You choose what it shows.',[34,144],{label:'HDMI',spec:[['On the 8000','Has number 4']],k:'projector monitor tv'}),
c('u-gen','Genlock input','video',['m8000','m860','m460'],'For the reference signal of your studio, often black burst. It keeps all equipment in step.',[30,31,46],{label:'GENLOCK',use:'Set the type in Output Configuration: SD (Bi-Level) or HD (Tri-Level).',k:'reference sync black burst tri-level'}),
c('u-genthru','Genlock THRU','video',['m460'],'Passes the reference signal on to the next device.',[],{label:'THRU',ref:q('photo of the back',6),est:'The manual names only the input. This is what the word THRU normally means.',k:'reference loop'}),
c('u-tally','Tally connector','video',ALL,'15-pin connector for tally lights. They show which input is on air.',35,{label:'TALLY',warn:TAL,spec:[['Pins 1 to 4','Light 1 to 4'],['Pins 5 to 8','Light 5 to 8 (8000, 860)'],['Pins 9, 10','Ground'],['Pins 11, 12','GPI 1 and 2, not in use'],['Pin 14','3.3 V, 20 ohms'],['Pins 13, 15','Not connected']],use:'A pin gives power while its light must be on.',k:'on air lamp gpi hd15 db15'}),
/* sound */
c('u-xin','Audio inputs (XLR)','audio',ALL,'For microphones and line signals. Every input has a connector a and b.',[29,44],{label:'AUDIO IN',spec:[['8000, 860','Input 1 to 8'],['460, 410','Input 1'],['Level','Nominal +4 dBu, highest +24 dBu'],['Phantom power','Can be switched on in the software']],use:'Input 7 of the 8000 and 860 also takes LTC timecode.',p:[29,31,44,45],k:'microphone mic line phantom timecode ltc'}),
c('u-jin','Audio inputs (jack)','audio',B,'Balanced 1/4-inch jacks (6.35 mm).',[27,29],{label:'AUDIO IN',spec:[['460','Input 2, 3 and 4'],['410','Input 2']],use:'Input 3 of the 460 also takes LTC timecode.',p:[27,29,31],k:'trs line sound timecode ltc'}),
c('u-aesin','AES/EBU inputs','audio',A,'BNC connectors for digital sound, one for each input.',[44,253],{label:'AES 1 to 8',k:'aes3 digital audio'}),
c('u-xout1','Audio output 1','audio',A,'Four XLR connectors with the sound of output 1. That is Master, unless you change it.',33,{label:'AUDIO OUT 1a to 1d',k:'program speakers master pgm'}),
c('u-xout2','Audio output 2','audio',A,'Four XLR connectors with the sound of output 2. That is Aux, unless you change it.',33,{label:'AUDIO OUT 2a to 2d',k:'aux speakers'}),
c('u-xout','Audio output 1 (XLR)','audio',B,'The sound of output 1. That is Master, unless you change it.',33,{label:'AUDIO OUT 1a, 1b',k:'program speakers master'}),
c('u-jout','Audio output 2 (jack)','audio',B,'The sound of output 2. That is Aux, unless you change it.',33,{label:'AUDIO OUT 2a, 2b',k:'aux speakers'}),
c('u-aesout','AES/EBU outputs','audio',A,'Digital sound of output 1, channels a to d.',33,{label:'AES 1ab, 1cd',k:'aes3 digital audio'}),
c('u-phones','Headphones','audio',ALL,'Stereo jack, 1/4 inch (6.35 mm). It has the sound of Master 1, or of the channels on Solo.',[8,252],{label:'PHONES',use:'The volume is at the far left of the Audio Mixer.',k:'headset listen volume'}),
/* monitors and computer */
c('u-ui','INTERFACE monitor','comp',ALL,'Connect the main monitor here. The Live Desktop appears on it.',[21,131],{label:'INTERFACE',spec:[['Resolution','At least 1600 x 1050']],use:'On the 460 and 410 this is the vertical DVI port nearest to VIDEO IN.',k:'main screen dvi display'}),
c('u-mv','MULTIVIEW monitor','comp',ALL,'A second screen with all sources. The TriCaster finds it by itself.',[34,187],{label:'MULTIVIEW',spec:[['8000, 860','DVI'],['460, 410','HDMI']],use:'Choose the layout in the Workspaces menu.',k:'second screen dvi hdmi'}),
c('u-disp5','DISPLAY port 5 (HDMI)','comp',['m8000'],'An extra output for a projector or large screen.',[34,144],{label:'(5) DISPLAY',spec:[['Signal','The photo in the manual says: VGA via HDMI']],p:[26,34,144],k:'projector imag'}),
c('u-disp6','DISPLAY port 6 (VGA)','comp',['m8000'],'An extra output for a projector or large screen.',[34,144],{label:'(6) DISPLAY',p:[26,34,144],k:'projector imag'}),
...[['u-dvga','DISPLAY port (VGA)'],['u-ddvi','DISPLAY port (DVI)'],['u-dhdmi','DISPLAY port (HDMI)']].map(([i,n])=>c(i,n,'comp',['m460'],'An extra output for a projector or large screen. The manual points at three of these ports. The panel Output Configuration has two Displays.',[27,34],{k:'projector imag second screen'})),
c('u-cover','Cover plate','comp',['m410'],'Covers the place where the 460 has its Display ports.',27),
c('u-net','Network','comp',ALL,'For streaming, NDI and iVGA sources, a video router and registration.',[24,29,48],{label:'ETHERNET',spec:[['Speed','Gigabit']],p:[24,26,27,29,48],k:'lan internet stream ndi router'}),
c('u-usb','USB ports','comp',A,'For the mouse, the keyboard, a control panel and drives.',[21,430],{label:'USB',use:'Use the cable that came with the control panel. A longer one can cause trouble.',p:[21,353,430],k:'keyboard mouse control surface drive'}),
c('u-usb3','USB ports (blue)','comp',B,'For the mouse, the keyboard, a control panel and drives.',[21,430],{use:'Use the cable that came with the control panel. A longer one can cause trouble.',p:[21,353,430],est:'On other photos two of these ports are red, so your unit can look different.',k:'keyboard mouse control surface drive'}),
c('u-usb2','USB ports (black)','comp',B,'For the mouse, the keyboard or a control panel.',21,{k:'keyboard mouse'}),
c('u-esata','eSATA','comp',A,'Port for an outside drive.',26,{label:'eSATA',est:'The manual shows this port and its name, but does not explain it.',k:'hard disk storage'}),
c('u-ps2','Round PS/2 port','comp',B,'An old port for a mouse or keyboard. The manual does not mention it.',27),
c('u-mbaudio','Small sound jacks','comp',B,'Sound connectors of the computer inside. The manual does not use them.',27,{use:'Use AUDIO IN, AUDIO OUT and PHONES at the right.'}),
c('u-spdif','Optical sound output','comp',B,'Part of the computer inside. The manual does not use it.',27),
/* power, housing */
c('u-psu','Two power supplies','power',A,'One can fail or be taken out while the other keeps the TriCaster running. Each has its own switch.',[8,464,465],{spec:[['Power','550 W']],use:'You hear a beep if one is off or broken. The green button on the back stops the beep.',est:'The manual does not point out the green button in its photo.',p:[8,26,464],k:'redundant beep alarm switch replace'}),
c('u-ac','Mains connector','power',ALL,'For the power cord. The 8000 and 860 have two. Connect both.',22,{use:'NewTek strongly advises a UPS, best one with a pure sine wave.',spec:[['460, 410','430 W']],p:[22,26,27],k:'power cable ac ups'}),
c('u-case','Housing','body',ALL,'Metal case for a 19-inch rack.',[490,491],{spec:[['8000, 860','4 rack units, 17.31 x 7.00 x 21.5 inches, over 18 kg'],['460, 410','2 rack units, 16.81 x 3.5 x 21.5 inches, over 11 kg']],use:'Keep 1.5 to 2 inches free on all sides.',p:[25,490,491],k:'size weight dimensions'}),
c('u-strips','Raised strips on the sides','body',A,'They run along both sides.',491,{spec:[['Height','2.55 inches']]}),
c('u-topvent','Air holes in the top','body',B,'Hot air goes out here. Leave at least one rack unit free above it.',[25,490],{k:'cooling ventilation'}),
c('u-slots','Air slots in the back','body',ALL,'Do not block them.',25,{k:'cooling ventilation'}),
];
const t=(n,say,cc,p,steps,m=ALL,o={})=>({n,say,m,c:cc,p,steps,...o});
const tasks=[
t('Turn it on','power on, start, boot, aanzetten, opstarten',['u-power','u-door','u-psu','u-ac'],22,['Connect the monitor, mouse, keyboard and power.','On the 8000 and 860, switch on both power supplies at the back.','Open the front and press the power switch.','The blue power light comes on.']),
t('Turn it off','shut down, power off, afsluiten, uitzetten',['u-power'],115,['Close the session.','On the Home page, turn the ring to Shutdown.','Choose Shutdown TriCaster.'],ALL,{go:'home|shutdown'}),
t('Connect a monitor','no picture, screen, multiview, scherm, geen beeld',['u-ui','u-mv'],[21,34],['Connect the main monitor to INTERFACE. On the 460 and 410 that is the vertical DVI port.','Connect a second monitor to MULTIVIEW.','Use at least 1600 x 1050.']),
t('Connect a camera','video input, sdi, component, composite, camera aansluiten',['u-sdiin','u-anin'],[28,42,43],['Connect the camera to a VIDEO IN connector.','Double-click the picture of that camera on the Live Desktop.','Choose the right signal at Connection, such as 1080i (SDI).'],ALL,{go:'icfg|conn'}),
t('Send the program to another device','output, recorder, sdi out, uitgang',['u-sdiout','u-anout','u-hdmi'],[32,40],['Connect the device to VIDEO OUT.','Click the gear in the PROGRAM picture.','Choose the picture, the sound and the format for each output.'],ALL,{go:'ocfg|video'}),
t('Connect a projector or large screen','imag, beamer, display, projection',['u-disp5','u-disp6','u-dvga','u-ddvi','u-dhdmi','u-hdmi'],[34,144],['Connect it to a DISPLAY port.','Open Output Configuration with the gear in the PROGRAM picture.','Tick DISPLAY and choose the picture and resolution.'],['m8000','m460'],{go:'ocfg|display'}),
t('Connect a microphone','mic, phantom power, 48 volt, geluid',['u-xin'],[29,44,45],['Connect it to an XLR AUDIO IN.','Open the Audio Mixer and click the gear beside the name of the input.','Choose Mic. Choose a Phantom option for a condenser microphone.','Set Gain, then push the fader up slowly.'],ALL,{go:'acfg|conn'}),
t('Use timecode from outside','ltc, tijdcode',['u-xin','u-jin'],[31,170],['Connect the timecode to audio input 7 (8000, 860) or 3 (460).','Click the gear beside the clock.','Switch LTC on and choose the input.'],['m8000','m860','m460'],{go:'tc|ltc'}),
t('Keep all equipment in step (genlock)','reference, sync, black burst',['u-gen'],[30,46],['Connect the reference signal to GENLOCK.','Open Output Configuration, tab Genlock & Failsafe.','Tick Genlock and choose SD (Bi-Level) or HD (Tri-Level).','If you can, genlock the cameras too.'],['m8000','m860','m460'],{go:'ocfg2|genlock'}),
t('Keep a picture on air if the software stops','failsafe, passthrough, backup, storing',['u-sdiout'],[9,153],['Connect your most important source to input 8 (460 and 410: input 4).','Open Output Configuration, tab Genlock & Failsafe.','Tick A/V Passthrough. That input then goes straight to output 1 if the software fails.'],ALL,{go:'ocfg2|failsafe'}),
t('Connect tally lights','on air lamp, tally aansluiten',['u-tally'],35,['Connect the light of input 1 to pin 1, input 2 to pin 2, and so on.','Connect the other side to pin 9 or 10 (ground).']),
t('Stop the beep of the power supply','alarm, noise, psu, piep',['u-psu'],464,['Check that both power supplies are plugged in and switched on.','Press the green button on the back to stop the beep.','Replace the supply if it is broken.'],A),
t('Change a drive','hard disk, storage, full, schijf vervangen',['u-bays','u-door'],[429,430],['Eject the drive first: File menu, Eject.','Open the front and the small door of the bay.','Pull the drive out and slide the new one in, connectors first.','Close both doors.'],A,{go:'live|file'}),
t('Use a video router','kumo, videohub, more inputs, matrix',['u-net','u-sdiin'],[29,30,43],['Connect the router to the network.','Connect output 3 of the router to input 3 of the TriCaster, and so on.','Leave the TriCaster software for Windows and add the router to router_setup.xml in C:\\TriCaster\\Configuration.','Right-click a switcher button to choose what the router sends.'],['m8000']),
t('Mount it in a rack','19 inch, rails, cooling, inbouwen',['u-ears','u-topvent','u-case'],[25,490,491],['Use rails, a shelf or a support at the back.','Keep 1.5 to 2 inches free on all sides.','Keep one rack unit free above a 460 or 410.','In a road case, take off the front and back cover while you use it.']),
...TCAE.tasks
];
const G=(b)=>[{id:'front',n:'Front',zoom:12,open:0},{id:'inside',n:'Behind the front door',zoom:8,open:1},{id:'video',n:'Back: video',zoom:6},{id:'audio',n:'Back: sound',zoom:6},{id:'comp',n:'Back: monitors and computer',zoom:5},{id:'power',n:'Back: power',zoom:7},{id:'body',n:'Housing',zoom:18}];
const V4={front:{n:'Front',az:0,el:3,d:9.6,t:[0,0,0],open:0},angle:{n:'Angled',az:32,el:20,d:11.5,t:[0,0,0],open:0},open:{n:'Front open',az:8,el:12,d:10,t:[0,-.2,1.6],open:1},rear:{n:'Back',az:180,el:3,d:8.6,t:[0,0,0]},rl:{n:'Back, power and computer',az:180,el:3,d:4.9,t:[1.15,0,-2.7]},rr:{n:'Back, inputs and outputs',az:180,el:3,d:5.4,t:[-.75,0,-2.7]}},
 V2={front:{n:'Front',az:0,el:4,d:9,t:[0,0,0],open:0},angle:{n:'Angled',az:32,el:20,d:10.5,t:[0,0,0],open:0},open:{n:'Front open',az:-8,el:9,d:5.6,t:[.7,0,2.3],open:1},rear:{n:'Back',az:180,el:4,d:8,t:[0,0,0]},rl:{n:'Back, power and computer',az:180,el:4,d:3.9,t:[1.2,0,-2.7]},rr:{n:'Back, video and sound',az:180,el:4,d:4.3,t:[-1,0,-2.7]}};
const over={
 m8000:{title:'TriCaster 8000',intro:'A live production system of 4 rack units with eight inputs. Tap a part to read what it does.',views:V4,floor:-.9,dist:14},
 m860:{title:'TriCaster 860',intro:'A live production system of 4 rack units with eight inputs. Tap a part to read what it does.',views:V4,floor:-.9,dist:14},
 m460:{title:'TriCaster 460',intro:'A live production system of 2 rack units with four inputs, SDI or analog. Tap a part to read what it does.',views:V2,floor:-.47,dist:13},
 m410:{title:'TriCaster 410',intro:'A live production system of 2 rack units with four SDI inputs. Tap a part to read what it does.',views:V2,floor:-.47,dist:13}};
for(const id in over)over[id].menus=TCAE.menus(id);
Guide({
 title:'NewTek TriCaster 8000, 860, 460 and 410',maker:'Vizrt',example:'genlock, tally, streaming, record',intro:over.m8000.intro,
 manual:{url:MAN,name:'TriCaster User Guide (PDF)',date:'NewTek, Advanced Edition, May 2018. This copy is on the site of the city of Ann Arbor',size:'522 pages',offset:16},
 sources:[{n:'TriCaster family Quick Start Guide: photos of the back and behind the front door (PDF)',url:QS},{n:'TriCaster 8000: front (Markertek)',url:F8.u},{n:'TriCaster 860: front (Markertek)',url:F6.u},{n:'TriCaster 460: front (Markertek)',url:F4.u},{n:'TriCaster 410: front (Adorama)',url:'https://www.adorama.com/images/Large/netc410.jpg'}],
 modelNote:'The back was measured in the labelled photos of the manual (pages 26 and 27), the size on pages 490 and 491. The space behind the door was measured in the photos of the quick start guide.',
 unsure:['The left part behind the door of the 8000 and 860, and the left part behind the front of the 460 and 410. No photo shows them.','That the 860 looks like the 8000 behind its door. The manual says that the housings are similar, but only the 8000 is pictured open.','The front of the 8000 and 860 was measured in photos taken at an angle.','How far the connectors stick out.','The underside.'],
 controls,tasks,door:{open:'Open the front',close:'Close the front',set:v=>TCDOOR?.set(v)},
 gaps:['These were NewTek products. NewTek is now Vizrt.','The control panels 8000 CS and 860 CS have their own guide on this site.','The test pictures in the working screens are ours. In the manual these show cameras and clips.','The manual is for the Advanced Edition software. With older software the screens look a little different.','Creating virtual sets, LiveText, SpeedEDIT, iVGA and network commands are in the manual, but not as working screens here.','The TriCaster 40 and the TriCaster Mini are in the same manual, but have another housing.'],
 groups:G(),views:V4,dist:14,center:[0,0,0],floor:-.9,
 models:[{id:'m8000',n:'TriCaster 8000',over:over.m8000},{id:'m860',n:'TriCaster 860',over:over.m860},{id:'m460',n:'TriCaster 460',over:over.m460},{id:'m410',n:'TriCaster 410',over:over.m410}],
 build:(k,id)=>{TCDOOR=tcOld(k,id.slice(1)).door}});
}
