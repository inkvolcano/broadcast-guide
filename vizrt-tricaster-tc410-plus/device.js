/* Vizrt (NewTek) TriCaster TC410 Plus guide. p = printed page of the TriCaster family manual (PDF page = p + 16). */
{
const MAN='https://www.fullcompass.com/common/files/46959-TricasterFamilyUserManual.pdf',AD='https://www.adorama.com/ne002671r001.html',BK='https://www.adorama.com/images/Large/VZFG3308R001_3.jpg',
 PH={t:'Photo of the back on the site of Adorama (shop)',n:'TC410 Plus',s:'photo',u:BK},SP={t:'Product page of Adorama (shop)',n:'specifications',s:'product page',u:AD},M=['unit'];
const c=(id,n,g,what,p,o={})=>({id,n,g,m:M,what,p,...o});
const NO='The manual says that the video ports of the motherboard are not used.';
const controls=[
c('u-door','Front door','front','A door that folds down. The power switch is behind it.',17,{use:'Press the power switch to start. The blue power light comes on.',p:[17],est:'The space behind the door is not shown in the manual or in the photos, so the switch is not on the model.',k:'power switch on off start boot'}),
c('u-ears','Rack ears and handles','front','To mount the system in a 19-inch rack. Mounting rails are sold separately.',19,{use:'Leave 1.5 to 2 inches of space on all sides.',k:'rack mount 19 inch rails'}),
c('u-sdiin','SDI inputs 1 to 4','rear','Four BNC connectors for local cameras and other video sources. Sound that is inside the SDI signal comes with it.',20,{label:'VIDEO IN 1 to 4',spec:[['Signal','HD/SD-SDI (Adorama)'],['Inputs in all','8 external, SDI and NDI together (Adorama)']],ref:SP,k:'camera input bnc video'}),
c('u-sdiout','SDI outputs 1 to 4','rear','Four BNC connectors for video outputs. You choose the mix and the video format in the Output Configuration panel.',[20,22],{label:'VIDEO OUT 1 to 4',est:'Adorama says that this model has two video outputs that you can configure. The photo and the manual show four connectors. The manual does not say what the other two do on this model.',ref:SP,k:'program output bnc video'}),
c('u-gen','Genlock input','rear','For the house sync or reference signal of your studio, often black burst. It keeps the TriCaster in step with the other equipment.',21,{label:'GENLOCK',k:'reference sync black burst'}),
c('u-tally','Tally connector','rear','HD15 connector for tally lights. These show which video input is on Program.',[23,24],{label:'TALLY',warn:'Always connect the ground pins to ground, or parts inside can break.',spec:[['Pins 1 to 4','LED 1 to 4, high when lit'],['Pins 9 and 10','Ground'],['Pin 14','3.3 V, limited by 20 ohms'],['Pins 11, 12, 7, 8','GPI 1 to 4, not used by the software'],['Pins 5, 6','Reserved'],['Pins 13, 15','Not connected']],k:'hd15 gpi on air lamp red light pinout'}),
c('u-xin','Audio input 1 (XLR)','rear','Two XLR sockets for the first stereo pair of analog sound.',19,{label:'AUDIO IN 1',k:'microphone mixer line sound'}),
c('u-jin','Audio inputs 2 to 4','rear','Three pairs of 1/4-inch jacks for analog sound.',19,{label:'AUDIO IN 2, 3, 4',k:'jack mixer line sound 6.35'}),
c('u-xout','Audio output 1 (XLR)','rear','Two XLR plugs with the sound of the Master mix.',[19,22],{label:'AUDIO OUT 1',spec:[['Signal','Balanced, line level']],k:'program sound speakers master'}),
c('u-jout','Audio output 2','rear','Two 1/4-inch jacks with the sound of the mix that you give to the AUX 1 bus.',[19,22],{label:'AUDIO OUT 2',k:'aux sound jack'}),
c('u-phones','Headphones','rear','1/4-inch jack for headphones.',19,{label:'PHONES',k:'headset listen monitor'}),
c('u-gfx','Two monitor ports above the SDI inputs','rear','Connect your monitors here. The manual says that the ports for extra monitors are just above the SDI inputs.',[17,23],{spec:[['Main monitor','At least 1920 x 1080'],['Extra displays','Two']],use:'Choose the main display in Windows: Administrator Mode, then Display under Settings.',p:[17,22,23],est:'In the photo these two ports are very dark, so their type cannot be seen. Adorama names DVI, HDMI and DisplayPort for the Multiview.',ref:PH,k:'monitor screen multiview projector hdmi displayport'}),
c('u-net','Two network ports','comp','For NDI sources, NDI outputs, streaming and the registration.',22,{spec:[['Speed','2 x 1 Gigabit (Adorama)']],p:[18,22],k:'ethernet lan rj45 ndi internet stream',ref:SP}),
c('u-usb3','USB ports (blue)','comp','Four blue USB ports for the mouse, the keyboard, a control panel and drives.',17,{spec:[['Recording','To USB 3.0 drives (Adorama)']],p:[17,242],k:'drive keyboard mouse control panel usb recording',ref:SP}),
c('u-usb31','USB port (red)','comp','A red USB port with a text that looks like USB 3.1.',17,{est:'The photo is too small to read the text with certainty.',k:'drive usb fast',ref:PH}),
c('u-usbc','USB Type-C','comp','A small port below the red one.',[],{est:'The shape in the photo looks like USB Type-C. The photo is too small to be sure.',ref:PH,k:'usb-c'}),
c('u-usb2','USB ports (black)','comp','Two black USB ports, for example for the mouse and keyboard.',17,{label:'USB',k:'keyboard mouse usb',ref:PH}),
c('u-ps2','Round PS/2 port','comp','An old type of port for a mouse or keyboard. The manual does not use it.',[],{ref:PH}),
c('u-vga','VGA (motherboard)','comp','A monitor port of the computer inside. Do not use it.',17,{warn:NO,use:'Use the ports above the SDI inputs.',k:'monitor screen no picture',ref:PH}),
c('u-dvi','DVI (motherboard)','comp','A monitor port of the computer inside. Do not use it.',17,{label:'DVI',warn:NO,use:'Use the ports above the SDI inputs.',k:'monitor screen no picture',ref:PH}),
c('u-dp','DisplayPort (motherboard)','comp','A monitor port of the computer inside. Do not use it.',17,{label:'DisplayPort',warn:NO,use:'Use the ports above the SDI inputs.',k:'monitor screen no picture',ref:PH}),
c('u-hdmi','HDMI (motherboard)','comp','A monitor port of the computer inside. Do not use it.',17,{label:'HDMI',warn:NO+' It is not a video input either.',use:'Use the ports above the SDI inputs.',k:'monitor screen no picture',ref:PH}),
c('u-mbaudio','Three small audio jacks','comp','Blue, green and pink 3.5 mm jacks of the computer inside. The manual does not explain them.',[],{use:'For sound, use the connectors in the part AUDIO IN and AUDIO OUT.',k:'minijack',ref:PH}),
c('u-ac','Mains input','power','Connect the supplied power cord here.',17,{warn:'The manual strongly advises a UPS (a battery that takes over when the power fails), with a pure sine wave.',k:'power ac iec cord ups'}),
c('u-psu','Power supply vent','power','Air holes of the power supply. Keep them free.',19,{k:'fan cooling'}),
c('u-vents','Air holes on the back','body','Good air flow at the front and the back is important.',19,{use:'In a road case, take off both the front and the back cover.',k:'cooling fan ventilation heat'}),
c('u-topvent','Air holes on the top','body','A strip of small holes along the back edge.',19,{est:'The number and size of the holes are an estimate from a photo.',k:'cooling ventilation heat'}),
c('u-sidevent','Air slots on both sides','body','Two columns of slots near the back, on the left and the right side.',19,{use:'Leave 1.5 to 2 inches of space.',k:'cooling ventilation'}),
c('u-case','Housing','body','The live production system in a case for a 19-inch rack.',19,{spec:[['Size','19 x 3.5 x 19.57 inches with rack ears (Adorama)'],['Height','2 rack units']],ref:SP,k:'dimensions size rack chassis'}),
];
const t=(n,say,cc,p,steps)=>({n,say,m:M,c:cc,p,steps});
const tasks=[
t('Turn the TriCaster on','power on, start, boot, aanzetten',['u-door','u-ac','u-gfx'],17,['Connect the monitor, the mouse and keyboard, and the power cord.','Switch the monitor on.','Fold down the front door and press the power switch. The blue light comes on.']),
t('Connect a monitor','no picture, second screen, multiview, projector, scherm, geen beeld',['u-gfx','u-dvi','u-hdmi','u-dp','u-vga'],[17,22,23],['Use the ports just above the SDI inputs, not the ones between the USB ports.','Use a monitor with at least 1920 x 1080.','You can add two extra displays next to the main monitor.','Choose what each screen shows in the Live Desktop.']),
t('Connect a camera','sdi input, ndi, bnc, camera aansluiten',['u-sdiin','u-net'],[20,22],['Connect an SDI camera to VIDEO IN 1 to 4.','Connect an NDI camera to the same network as the TriCaster.']),
t('Send the program to another device','output, sdi out, recorder, uitgang, ndi',['u-sdiout','u-net'],22,['Connect the device to VIDEO OUT.','Choose the mix and the video format in the Output Configuration panel on the Live Desktop.','All outputs are also on the network as NDI sources.']),
t('Connect sound','audio, microphone, mixer, geluid, xlr, jack',['u-xin','u-jin','u-xout','u-jout','u-phones'],[19,22],['Connect analog sources to AUDIO IN 1 (XLR) or 2 to 4 (jack).','AUDIO OUT 1 has the Master mix. AUDIO OUT 2 has the mix of the AUX 1 bus.','Sound inside SDI and NDI needs no extra cable.']),
t('Keep all equipment in step (genlock)','reference, sync, black burst',['u-gen'],21,['Connect the reference signal of your studio to GENLOCK.','If you can, genlock the cameras too.']),
t('Connect tally lights','on air lamp, gpi, hd15, tally aansluiten',['u-tally'],[23,24],['Connect the light of input 1 to 4 to pin 1 to 4 of the TALLY connector.','Connect the other side to ground, pin 9 or 10.']),
t('Mount it in a rack','19 inch, rails, cooling, inbouwen',['u-ears','u-vents','u-sidevent'],19,['Use the rack ears. Mounting rails are sold separately.','Leave 1.5 to 2 inches of space on all sides for air.','In a road case, take off the front and back cover while you use it.']),
];
const over={title:'TriCaster TC410 Plus',intro:'A live production system of 2 rack units, with four SDI inputs and room for eight external sources in all. Tap a part to read what it does.',dist:13,center:[0,0,0],floor:-.46,
 groups:[{id:'front',n:'Front',zoom:9},{id:'rear',n:'Back: video, audio, monitors',zoom:5},{id:'comp',n:'Back: computer ports',zoom:5},{id:'power',n:'Back: power',zoom:5},{id:'body',n:'Housing',zoom:14}],
 views:{front:{n:'Front',az:0,el:4,d:8.8,t:[0,0,0]},angle:{n:'Angled',az:32,el:20,d:10,t:[0,0,0]},rear:{n:'Back',az:180,el:4,d:8.4,t:[0,0,0]},rl:{n:'Back, computer',az:180,el:4,d:4.1,t:[1.15,0,-2.3]},rm:{n:'Back, video',az:180,el:4,d:3.6,t:[-.1,0,-2.3]},rr:{n:'Back, audio and power',az:180,el:4,d:3.8,t:[-1.35,0,-2.3]}}};
Guide({
 title:'Vizrt TriCaster TC410 Plus',maker:'Vizrt',example:'monitor, tally, genlock, audio',intro:over.intro,
 manual:{url:MAN,name:'TriCaster family User Manual (PDF)',date:'NewTek, October 2019. This copy is on the site of Full Compass, a shop',size:'350 pages, 14 MB',offset:16},
 sources:[{n:'TriCaster TC410 Plus: size, ports and photos of the front (Adorama)',url:AD},{n:'TriCaster TC410 Plus: photo of the back (Adorama)',url:BK}],
 modelNote:'The connectors were measured in product photos. The part with video, audio and power is the same as on the TC1: the manual has one drawing for both (page 19), and there we had a sharper photo.',
 unsure:['The type of the two monitor ports above the SDI inputs. They are too dark in the photo.','Two small ports of the computer inside: the text of the red USB port, and the port below it.','The underside and the space behind the front door.','How far the connectors stick out. This was estimated from photos.'],
 controls,tasks,
 gaps:['The TC410 Plus was a NewTek product. NewTek is now Vizrt, so the manual and the front have the name NewTek.','The manual covers several TriCasters. It has no list of the ports of the TC410 Plus alone, so numbers and speeds come from a shop.','The older TriCaster 410 (TCXD410) is another device. This guide does not cover it.','The software screens look like those in our guide of the TriCaster Mini, which has working copies of them.','The control panels TC1SP and TC1LP are in our guide of the TriCaster TC1.','The logo is replaced by plain letters.'],
 models:[{id:'unit',n:'TC410 Plus',over}],
 build:tcBuild});
}
