/* NewTek TriCaster 40. p = printed page of the user guide (PDF page = p + 2). */
{
const MAN='https://www.camcor.com/pdf/Doc_677.pdf',QS='https://downloads.newtek.com/LiveProductionSystems/TCStandard/TriCaster-Family-QSG.pdf',DV='http://www.dvsdirect.com/xd40.htm',VM='https://www.videomaker.com/article/15861-tricaster-40-review',PH='https://www.markertek.com/productImage/alternate-3/hi-res/TRI-TC40.JPG';
const q=p=>({t:'TriCaster family Quick Start Guide',n:'TriCaster 40',s:'page '+p+' of the PDF',u:QS+'#page='+p}),c=(id,n,g,what,p,o={})=>({id,n,g,what,p,...o}),
 cn=[['HD','Component only: Y, Pb and Pr'],['SD','Composite, Y/C or component']];
const controls=[
c('power','Power button','front','Switches the TriCaster on. The LED lights up and the drive light flickers.',9,{use:'To switch off, choose Shutdown on the Startup screen.',k:'start boot on off led',go:'home|shutdown'}),
c('vin','Video inputs 1 to 4','front','BNC connectors for four cameras or other analog sources. Each column is one input.',9,{label:'VIDEO IN 1 to 4',spec:cn,use:'You can mix HD and SD cameras. RCA to BNC adapters come with the TriCaster.',warn:'There is no SDI or HDMI input. Such a camera needs a converter to component.',k:'camera input bnc composite yuv s-video',go:'icfg|conn',ref:q(14)}),
c('out1','Video output 1, Program','front','BNC connectors with the Program picture, for a recorder, screen or transmitter.',[9,19],{label:'VIDEO OUT 1',spec:cn.concat([['Format','Always that of the session']]),k:'program output pgm',go:'ocfg|sdana'}),
c('out2','Video output 2, Aux','front','BNC connectors for a second picture. You choose the picture and the format.',[9,19,20],{label:'VIDEO OUT 2',spec:cn.concat([['Format','Your choice, also SD while the session is HD']]),k:'aux output second',go:'ocfg|auxsrc'}),
c('lin','Line inputs L and R','front','Two RCA connectors for a sound mixer or a music player.',9,{label:'AUDIO IN L, R',k:'audio mixer sound mp3 cinch',go:'mix|gain'}),
c('mic','Microphone input','front','1/4-inch jack (6.35 mm), mono, for a microphone.',9,{label:'AUDIO IN, microphone sign',use:'Set its level with Trim in the Audio Mixer.',k:'mic trs',go:'mix|trim'}),
c('lout','Sound outputs L and R','front','Two RCA connectors with the Master sound.',[9,44],{label:'AUDIO OUT L, R',spec:[['Level','+4 dBu nominal, +24 dBu maximum']],k:'speakers master program cinch',go:'mix|gain'}),
c('phones','Headphones','front','1/4-inch jack (6.35 mm) for stereo headphones.',[9,17,21],{label:'AUDIO OUT, headphones sign',use:'With Solo on in the Audio Mixer you hear only that source.',k:'headset listen monitor',go:'mix|phones'}),
c('usb','USB ports','front','Four ports for the mouse, the keyboard, a control panel or a drive.',[],{k:'keyboard mouse control surface stick',ref:q(14)}),
c('rocker','Mains switch','rear','Set it to ON (I) before you use the power button on the front.',[],{k:'does not start no power',ref:q(14)}),
c('iec','Power input','rear','For the power cable.',7,{use:'Connect it through a UPS and surge protection, so that a power failure does not stop the show.',warn:'The manual advises against a cheap "modified sine wave" UPS.',k:'mains power cable ups'}),
c('fan','Fan','rear','Cools the power supply. Keep it free.',7,{k:'cooling air'}),
c('mon','Monitor ports','rear','VGA, HDMI and DVI. One is for the screen with the Live Desktop, another for the Multiview.',[7,8],{spec:[['Main screen','DVI or HDMI, at least 1680 x 1050 or 1600 x 1200'],['Second screen','Multiview or a projector']],warn:'Only two of these ports work at the same time.',k:'screen user interface multiview projector no picture',go:'ocfg|layout'}),
c('capped','Covered ports','rear','Ports of the computer inside. They have a metal cover because they are not used.',7,{use:'Use the monitor ports at the right.',est:'The manual shows the covers but does not explain them. On an earlier product photo the ports are open.',ref:{t:'Photo of the back (Markertek)',n:'without covers',s:'photo',u:PH}}),
c('net','Network','rear','For iVGA, AirPlay, LiveText, streaming and registration.',[8,9,10],{spec:[['Speed','Gigabit, for the network sources Net 1 and Net 2']],k:'lan internet ethernet stream',go:'live|netmenu',ref:{t:'TriCaster 40 review, Videomaker',n:'specifications',s:'review',u:VM}}),
c('mbusb','USB ports','rear','For the mouse, the keyboard or a control panel.',[],{k:'keyboard mouse control surface',ref:q(14)}),
c('esata','eSATA ports','rear','Two ports for fast external drives.',7,{k:'external hard drive disk storage',warn:'The manual advises against an external drive as session drive (page 13).',ref:{t:'TriCaster 40 review, Videomaker',n:'"two eSATA ports for external storage"',s:'review',u:VM}}),
c('ps2','Round PS/2 port','rear','An old port for a mouse or keyboard. The manual does not mention it.',7),
c('mbaudio','Small sound jacks','rear','Sound connectors of the computer inside. The manual does not use them.',7,{use:'Use AUDIO IN and AUDIO OUT on the front.'}),
c('vents','Air holes','rear','Keep them free.',7,{k:'cooling ventilation'}),
c('case','Housing','body','Metal case for on a table.',7,{spec:[['Size','10.4 x 8.5 x 17.5 in (26.4 x 21.6 x 44.5 cm)'],['Weight','19 lb (8.6 kg)']],k:'size weight dimensions',ref:{t:'TriCaster 40 at DVS Direct',n:'specifications',s:'shop page',u:DV}}),
c('frame','Front frame','body','Black frame with the front panel. All cameras and sound go to this side.',8),
c('holes','Air holes in the side','body','Cool the inside. Keep them free.',[],{k:'cooling ventilation',ref:{t:'Photo of the front and side (Markertek)',n:'air holes',s:'photo',u:'https://www.markertek.com/productImage/hi-res/TRI-TC40.JPG'}}),
c('feet','Feet','body','Four round feet.',7,{est:'The photos show the front two and parts of the back two.'}),
];
const t=(n,say,cc,p,steps,o={})=>({n,say,c:cc,p,steps,...o});
const tasks=[
t('Turn it on','power on, start, boot, aanzetten, opstarten',['rocker','power','iec'],[7,9],['Connect the power cable and set the switch on the back to ON.','Connect the mouse, keyboard and monitor.','Press the power button on the front.']),
t('Turn it off','shut down, power off, afsluiten, uitzetten',['power'],[45,46],['Close the Live Desktop with the x at the top right.','Go back to the Home page and choose Shutdown.','Click Shutdown TriCaster.'],{go:'home|shutdown'}),
t('Connect a monitor','no picture, screen, multiview, scherm, geen beeld',['mon'],[7,8],['Connect the main monitor to the DVI or HDMI port at the right of the back.','Connect a second monitor to one of the other two ports for the Multiview.','Only two of the three ports work together. The main monitor needs at least 1680 x 1050 or 1600 x 1200.']),
t('Connect an HD camera','video input, component, camera aansluiten',['vin'],[9,14],['Connect Y, Pb and Pr of the camera to the three connectors of one column.','Click the gear above the picture of that camera.','Choose the format with Component at Connection Type.'],{go:'icfg|conn'}),
t('Connect an SD camera','composite, s-video, y/c, video input',['vin'],[9,14],['Composite uses one connector. Y/C uses the two that are marked Y/C.','Click the gear above the picture of that camera.','Choose the kind of connection at Connection Type.'],{go:'icfg|conn'}),
t('Send the program to another device','output, recorder, uitgang',['out1','out2'],[9,19],['Connect the device to VIDEO OUT 1 for Program.','Click the gear above Program.','For a second device use VIDEO OUT 2 and choose its picture and format at Aux.'],{go:'ocfg|auxsrc'}),
t('Connect a microphone','mic, geluid, microfoon',['mic'],[9,17],['Connect it to the jack with the microphone sign.','Open the Audio Mixer.','Turn up Trim of Mic, then move the slider.'],{go:'mix|trim'}),
...TC40.tasks];
const V={angle:{n:'Angled',az:-34,el:14,d:16,t:[0,0,0]},front:{n:'Front',az:0,el:2,d:12,t:[0,.1,0]},fv:{n:'Video connectors',az:0,el:3,d:7.4,t:[-.55,1,3.3]},fa:{n:'Sound connectors',az:0,el:3,d:6.4,t:[1.4,1,3.3]},rear:{n:'Back',az:180,el:2,d:12,t:[0,.1,0]},rl:{n:'Back, computer',az:180,el:3,d:7.2,t:[.8,-.8,-3.3]},rr:{n:'Back, monitors',az:180,el:3,d:7.2,t:[-1.3,0,-3.3]},side:{n:'Side',az:-90,el:4,d:15,t:[0,0,0]}};
Guide({
 title:'NewTek TriCaster 40',maker:'Vizrt',example:'component camera, record, airplay, stream',intro:'A small live production system with four analog video inputs. Tap a part to read what it does.',
 manual:{url:MAN,name:'TriCaster 40 User Guide (PDF)',date:'NewTek, December 2013. This copy is on the site of Camcor',size:'81 pages',offset:2},
 sources:[{n:'TriCaster family Quick Start Guide, pages 14 and 15 (PDF)',url:QS},{n:'TriCaster 40: size, weight and specifications (DVS Direct)',url:DV},{n:'TriCaster 40 review (Videomaker)',url:VM},{n:'TriCaster 40: photo of the front and side (Markertek)',url:'https://www.markertek.com/productImage/hi-res/TRI-TC40.JPG'},{n:'TriCaster 40: photo of the back (Markertek)',url:PH}],
 modelNote:'Front and back were measured in the photos of the manual (pages 7 and 8) and in the product photos. The size comes from DVS Direct.',
 unsure:['The right side, seen from the front. We found no photo of it.','How far the connectors stick out, and the exact rows of the air holes in the side.','The place of the back feet.'],
 controls,tasks,
 gaps:['This was a NewTek product. NewTek is now Vizrt.','Some parts of the screens came with Version 2 of the software: the scopes, white balance, media export, the progressive session formats and some layouts for Multiview and Aux (manual page 5).','The TriCaster 40 has no SDI, no HDMI input, no genlock and no tally connector on its panels.','The test pictures and file names in the screens are ours.'],
 groups:[{id:'front',n:'Front',zoom:8},{id:'rear',n:'Back',zoom:6},{id:'body',n:'Housing',zoom:14}],views:V,dist:16,center:[0,0,0],floor:-1.66,
 menus:TC40.menus,build:t4Build});
}
