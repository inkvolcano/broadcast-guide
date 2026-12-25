/* NewTek TriCaster Mini HD-4i and HD-4sdi, the first Mini. p = printed page of the TriCaster User Guide (PDF page = p + 16). */
{
const MAN='https://a2gov.org/media/cv5f55wp/tcxd.pdf',QS='https://downloads.newtek.com/LiveProductionSystems/TCStandard/TriCaster-Family-QSG.pdf',PV='https://www.provideocoalition.com/tricaster-mini-from-newtek-a-first-but-intense-look/';
const q=(n,p)=>({t:'TriCaster family Quick Start Guide',n,s:'page '+p+' of the PDF',u:QS+'#page='+p});
const H=['hdmi'],S=['sdi'],ALL=[...H,...S],c=(id,n,g,m,what,p,o={})=>({id,n,g,m,what,p,...o});
const controls=[
/* front */
c('power','Power button','front',ALL,'Switches the TriCaster on. The ring lights up blue.',22,{use:'To switch off, end the session and choose Shutdown on the Startup screen.',k:'start boot on off',go:'home|shutdown'}),
c('vin','HDMI inputs','front',H,'Four HDMI connectors for cameras and other video sources.',28,{label:'VIDEO IN 1 to 4',warn:'Sources with HDCP copy protection, such as many disc players, do not work.',use:'Put the cable bracket over the cables so that they cannot slip out.',k:'camera input hdcp',go:'icfg|conn'}),
c('vin','SDI inputs','front',S,'Four BNC connectors for cameras and other video sources. SDI also brings the sound that is inside the signal.',28,{label:'VIDEO IN 1 to 4',spec:[['Cable','Up to 100 m for HD, twice that for SD']],k:'camera input bnc',go:'icfg|conn'}),
c('vout','HDMI outputs','front',H,'Two HDMI connectors for a screen, projector or recorder.',[32,144],{label:'VIDEO OUT 1 and 2',spec:[['Output 1','Always in the format of the session'],['Output 2','You choose the format']],k:'program output monitor recorder',go:'ocfg|video'}),
c('vout','SDI outputs','front',S,'Two BNC connectors for recorders, screens and other equipment.',[32,144],{label:'VIDEO OUT 1 and 2',spec:[['Output 1','Always in the format of the session'],['Output 2','You choose the format']],k:'program output monitor recorder',go:'ocfg|video'}),
c('mic','Microphone input','front',ALL,'1/4-inch jack (6.35 mm) for a microphone.',[44,254],{label:'AUDIO IN, microphone sign',warn:'The Mini has no phantom power. A condenser microphone needs its own supply.',ref:q('HD-4i, step 9',16),k:'mic phantom 48 volt',go:'acfg|conn'}),
c('lin','Line inputs L and R','front',ALL,'Two 1/4-inch jacks (6.35 mm) for a sound mixer or another player.',[44,254,262],{label:'AUDIO IN L, R',use:'Choose Line as Connection in the Audio Configuration panel.',ref:q('HD-4i, step 9',16),k:'audio mixer sound',go:'acfg|conn'}),
c('phones','Headphones','front',ALL,'1/4-inch jack (6.35 mm). It has the sound of Master 1, or of the channels on Solo.',252,{label:'AUDIO OUT, headphones sign',use:'The volume is at the far left of the Audio Mixer.',k:'headset listen volume',go:'mix|phones'}),
c('lout','Sound outputs L and R','front',ALL,'Two 1/4-inch jacks (6.35 mm) with the Master sound, for speakers or a sound system.',[262,263],{label:'AUDIO OUT L, R',spec:[['Channels','Stereo only']],k:'speakers master program',go:'ocfg|audio'}),
c('bracket','Cable bracket','front',H,'Comes with the TriCaster. It goes over the cables between the VIDEO and AUDIO connectors and holds them, with two screws that you turn by hand.',[9,489],{x:'bracket',ref:q('HD-4i, step 6',16),est:'How far it stands from the case is our estimate.',k:'strain relief handle hdmi cable loose'}),
/* back */
c('carddvi','DVI port of the card','rear',ALL,'The quick start guide connects the main monitor here. The Live Desktop appears on it.',[21,27],{label:'INTERFACE / MULTIVIEW',spec:[['Resolution','At least 1600 x 1050']],use:'You can also use the HDMI port above it. On some units the print beside it says VIDEO 1.',ref:q('HD-4i, step 3',16),k:'main screen monitor user interface'}),
c('cardhdmi','HDMI port of the card','rear',ALL,'The quick start guide connects a second monitor for the Multiview here.',[21,27],{label:'INTERFACE / MULTIVIEW',use:'Choose the layout in the Workspaces menu. On some units the print beside it says VIDEO 2.',ref:q('HD-4i, step 4',16),k:'second screen multiview monitor',go:'live|workspaces'}),
c('dvi','DISPLAY port (DVI)','rear',ALL,'One of the ports for a projector or another large screen. It has no sound.',[27,150],{label:'DISPLAY',use:'On some units the print beside it says VIDEO 3.',k:'projector imag second screen',go:'ocfg|display'}),
c('hdmi','DISPLAY port (HDMI)','rear',ALL,'One of the ports for a projector or another large screen. It has no sound.',[27,150],{label:'DISPLAY',k:'projector imag second screen',go:'ocfg|display'}),
c('dp','DISPLAY port (DisplayPort)','rear',ALL,'One of the ports for a projector or another large screen. It has no sound.',[27,150],{label:'DISPLAY',k:'projector imag second screen',go:'ocfg|display'}),
c('usb2','USB 2.0 ports','rear',ALL,'For the mouse, the keyboard or a control panel.',[21,27],{label:'USB 2.0',k:'keyboard mouse control surface'}),
c('usb3','USB 3.0 ports','rear',ALL,'Four ports for the mouse, the keyboard, a control panel or drives.',[21,27],{label:'USB 3.0',use:'Use the cable that came with the control panel. A longer one can cause trouble.',p:[21,27,353],k:'keyboard mouse control surface drive'}),
c('net','Network','rear',ALL,'For streaming, sources from the network and registration.',[24,27,29,48],{k:'lan internet ethernet stream ndi',go:'admin|settings'}),
c('dc','Power input','rear',ALL,'For the power supply that comes with the TriCaster. It is a separate box, not built in.',[21,22,27],{label:'DC IN',k:'power adapter supply'}),
c('ps2','Round PS/2 port','rear',ALL,'An old port for a mouse or keyboard. The manual does not mention it.',27),
c('hdmiin','HDMI IN of the computer','rear',ALL,'Part of the computer inside. The manual does not use it.',27,{label:'HDMI IN',warn:'Cameras go to VIDEO IN on the front, not here.'}),
c('clr','CLR CMOS','rear',ALL,'Small button of the computer inside. The manual does not mention it.',[],{ref:{t:'TriCaster Mini review, ProVideo Coalition',n:'photo of the back',s:'photo',u:PV},warn:'On computer boards this name normally means: erase the BIOS settings. Leave it alone.'}),
c('spdif','Optical sound output','rear',ALL,'Part of the computer inside. The manual does not use it.',27,{label:'S/PDIF'}),
c('mbaudio','Small sound jacks','rear',ALL,'Sound connectors of the computer inside. The manual does not use them.',27,{use:'Use AUDIO IN and AUDIO OUT on the front.'}),
c('lock','Security slot','rear',ALL,'A small slot in the case, in the place where a computer normally takes a cable lock.',27,{est:'The manual shows it but does not name it.',k:'kensington theft'}),
c('vents','Air holes','rear',ALL,'Keep them free. In pictures of the maker blue light shines through them.',[25,27],{k:'cooling ventilation fan'}),
/* housing */
c('display','Case display','body',ALL,'A screen in the side of the case. Not every Mini has one.',150,{use:'Models that have it get an extra part, CASE DISPLAY, in the panel Output Configuration. There you choose what it shows.',ref:q('HD-4i, step 25: "Case display not available on all TriCaster Mini models"',18),k:'side lcd screen monitor',go:'ocfg|case'}),
c('glass','Side with the name','body',ALL,'Black panel with four screws. Air goes in and out along its edge, so keep it free.',489,{ref:{t:'TriCaster Mini review, ProVideo Coalition',n:'photo of the side',s:'photo',u:PV},k:'side panel vents'}),
c('glass2','Other side','body',ALL,'The same kind of panel. Air goes along its edge, so keep it free.',489,{est:'We found no photo of this side. The manual has only a line drawing.',k:'side panel vents'}),
c('case','Housing','body',ALL,'Metal case for on a table.',[8,489],{spec:[['Height','9.08 in (23 cm)'],['Depth','7.89 in (20 cm)'],['Width','4.23 in (10.7 cm), and 0.18 in (0.5 cm) more on both sides'],['Weight','9 lb (4.1 kg)']],k:'size weight dimensions'}),
];
const t=(n,say,cc,p,steps,m=ALL,o={})=>({n,say,m,c:cc,p,steps,...o});
const tasks=[
t('Turn it on','power on, start, boot, aanzetten, opstarten',['power','dc'],22,['Connect the power supply to DC IN.','Connect the monitor, mouse and keyboard.','Press the power button on the front.']),
t('Turn it off','shut down, power off, afsluiten, uitzetten',['power'],115,['Close the session.','On the Home page, turn the ring to Shutdown.','Choose Shutdown TriCaster.'],ALL,{go:'home|shutdown'}),
t('Connect a monitor','no picture, screen, multiview, scherm, geen beeld',['carddvi','cardhdmi'],21,['Connect the main monitor to the DVI port of INTERFACE / MULTIVIEW, at the right of the back.','Connect a second monitor to the HDMI port above it.','Use at least 1600 x 1050.']),
t('Connect a camera','video input, hdmi, camera aansluiten',['vin','bracket'],[28,42],['Connect the camera to a VIDEO IN connector on the front.','Double-click the picture of that camera on the Live Desktop.','Check the format at Connection.','Fasten the cable bracket over the cables.'],H,{go:'icfg|conn'}),
t('Connect a camera','video input, sdi, camera aansluiten',['vin'],[28,42],['Connect the camera to a VIDEO IN connector on the front.','Double-click the picture of that camera on the Live Desktop.','Choose the right format at Connection.'],S,{go:'icfg|conn'}),
t('A player or disc player gives no picture','hdcp, copy protection, geen beeld, black',['vin'],28,['HDMI sources with HDCP copy protection do not work on the Mini.','Use a source without copy protection, or play the file in a DDR of the TriCaster.'],H,{go:'live|ddr'}),
t('Send the program to another device','output, recorder, uitgang',['vout'],[32,144],['Connect the device to VIDEO OUT on the front.','Click the gear in the PROGRAM picture.','Choose the picture, the sound and the format for each output.'],ALL,{go:'ocfg|video'}),
t('Connect a projector or large screen','imag, beamer, display, projection',['dvi','hdmi','dp','vout'],150,['Connect it to a DISPLAY port on the back.','Open Output Configuration with the gear in the PROGRAM picture.','Switch on DISPLAY and choose the picture and resolution.'],ALL,{go:'ocfg|display'}),
t('Choose what the screen on the side shows','case display, lcd, zijscherm',['display'],150,['Click the gear in the PROGRAM picture.','Go to CASE DISPLAY and choose the picture.','No CASE DISPLAY there? Then your Mini has no screen in its side.'],ALL,{go:'ocfg|case'}),
t('Connect a microphone','mic, phantom power, 48 volt, geluid',['mic'],[44,254],['Connect it to the jack with the microphone sign.','Open the Audio Mixer and click the gear beside the name of the input.','Choose Mic. There is no phantom power, so a condenser microphone needs its own supply.','Set Gain, then push the fader up slowly.'],ALL,{go:'acfg|conn'}),
t('Stop cables from slipping out','loose hdmi, strain relief, bracket, kabel los',['bracket'],[9,489],['Put the bracket over the cables, between VIDEO and AUDIO.','Turn its two screws tight by hand.'],H),
...TCAE.tasks
];
const V={angle:{n:'Angled',az:-38,el:14,d:20,t:[0,0,0]},front:{n:'Front',az:0,el:3,d:17,t:[0,0,0]},fc:{n:'Front, connectors',az:0,el:3,d:10,t:[0,-1.2,3.6]},rear:{n:'Back',az:180,el:3,d:17,t:[0,0,0]},rl:{n:'Back, computer',az:180,el:3,d:9.5,t:[.9,-.4,-3.6]},rr:{n:'Back, monitors and power',az:180,el:3,d:9.5,t:[-1.1,-.4,-3.6]},side:{n:'Side with the name',az:-90,el:4,d:18,t:[0,0,0]},side2:{n:'Other side',az:90,el:4,d:18,t:[0,0,0]}};
const over={hdmi:{title:'TriCaster Mini HD-4i',intro:'A small live production system with four HDMI inputs. Tap a part to read what it does.',extras:[{id:'bracket',n:'Cable bracket'}]},
 sdi:{title:'TriCaster Mini HD-4sdi',intro:'A small live production system with four SDI inputs. Tap a part to read what it does.'}};
for(const id in over)over[id].menus=TCAE.menus(id);
Guide({
 title:'NewTek TriCaster Mini HD-4i and HD-4sdi',maker:'Vizrt',example:'hdcp, microphone, streaming, record',intro:over.hdmi.intro,
 manual:{url:MAN,name:'TriCaster User Guide (PDF)',date:'NewTek, Advanced Edition, May 2018. This copy is on the site of the city of Ann Arbor',size:'522 pages',offset:16},
 sources:[{n:'TriCaster family Quick Start Guide: HD-4i on pages 16 to 19, HD-4sdi on pages 20 to 23, with photos of the connectors (PDF)',url:QS},{n:'TriCaster Mini review with photos of the sides and back (ProVideo Coalition)',url:PV},{n:'TriCaster Mini HD-4i: photo (Markertek)',url:'https://www.markertek.com/productImage/hi-res/TRI-TCMINIHD4I.JPG'},{n:'TriCaster Mini HD-4sdi: photo (Markertek)',url:'https://www.markertek.com/productImage/hi-res/TRI-TCMINISDI.JPG'}],
 modelNote:'Front and back were measured in the picture of the manual (page 27), the size on page 489. The SDI connectors, the cable bracket and the colored frames around the ports were measured in the photos of the quick start guide.',
 unsure:['The side without a name. We found only a line drawing of it.','The prints on the back. The manual shows DISPLAY and INTERFACE / MULTIVIEW, photos in the quick start guide show VIDEO 1, 2 and 3.','How far the connectors and the cable bracket stick out.','The underside.'],
 controls,tasks,
 gaps:['This was a NewTek product. NewTek is now Vizrt.','The later TriCaster Mini Go, Mini X and Mini 4K have their own guide on this site.','The Mini has no genlock, no timecode input, no tally connector, no video pass-through and no animation buffers (manual pages 9 to 13 and 35).','The panel for the case display is mentioned in the manual but not pictured, so it is not drawn here.','The test pictures in the working screens are ours. In the manual these show cameras and clips.','The manual is for the Advanced Edition software. With older software the screens look a little different.'],
 groups:[{id:'front',n:'Front',zoom:10},{id:'rear',n:'Back',zoom:6},{id:'body',n:'Housing',zoom:18}],views:V,dist:20,center:[0,0,0],floor:-4.16,
 models:[{id:'hdmi',n:'Mini HD-4i, HDMI',over:over.hdmi},{id:'sdi',n:'Mini HD-4sdi, SDI',over:over.sdi}],
 build:mhBuild});
}
