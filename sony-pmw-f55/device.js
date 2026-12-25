/* Sony PMW-F55 and PMW-F5. Source: PMW-F5/F55 Operation Manual 4-588-305-13 (2), software version 9.0, Sony. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AB='Assignable Button',FF='Press it to turn the function on or off. You choose the function in the menu.',CO='Use a 75 ohm coaxial cable.',DP='Screws may go in 9 mm at most.',PA={x:'audio'},HX={x:'handle'},AD={x:'adaptor'},PX={x:'pl'};
const controls=[
/* operator side */
{id:'sub',n:'Sub display',g:'op',what:'Shows the state of the camcorder and the values that you change most.',use:'Press a function button to choose a screen, and an item button to change the value next to it.',p:[14,17,53],k:'screen lcd side panel',go:'act:home',try:[['Show it','home']]},
{id:'fn',n:'CAMERA, FILE, AU/TC and VIEW buttons',g:'op',what:'Choose what the sub display shows.',pos:[['CAMERA','Frame rate, shutter, colour temperature, sensitivity and look'],['FILE','Settings files'],['AU/TC','Sound and timecode'],['VIEW','Playback and thumbnails']],use:'Press the same button again for its next screen.',p:[14,17,18],k:'function buttons audio timecode',go:'act:home',try:[['CAMERA','CAMERA'],['FILE','FILE'],['AU/TC','AU/TC'],['VIEW','VIEW']]},
{id:'item',n:'Item buttons',g:'op',what:'Six buttons, above and below the sub display. Each one opens the setting next to it.',use:'Then turn the SEL/SET dial and press it.',p:[14,53],k:'soft keys',go:'act:home',try:[['Open FPS','item1']]},
{id:'dial',n:'SEL/SET dial (MENU dial)',label:'SEL/SET',g:'op',what:'Turn it to choose an item or a value. Press it to confirm.',use:'With Menu Dial Assign it can also change the frame rate while you shoot in slow and quick motion.',p:[11,53,58,67],k:'wheel knob jog',go:G('Menu Dial Assign','Setting')},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'op',what:'Goes back one step without changing the setting.',p:[11,53,58,67],k:'exit return escape'},
{id:'nd',n:'ND FILTER select switch',label:'ND FILTER',g:'op',what:'Puts a grey filter in front of the image sensor, so you can keep the iris where you want it in bright light.',pos:[['Clear','No filter'],['0.9','Lets 1/8 of the light through'],['1.8','Lets 1/64 of the light through']],use:'Pull the switch out, then turn it.',p:[11,141],k:'neutral density filter bright sun',go:'act:nd',try:[['Turn it','nd']]},
{id:'rec',n:'REC button and lamp',label:'REC',g:'op',what:'Starts and stops recording. The lamp is lit while the camcorder records.',use:'The lamp flashes when recording cannot start at once, and with a warning.',p:[11,41,127],k:'record start stop tally',go:'act:rec',try:[['Press it','rec']]},
{id:'lock',n:'LOCK switch',label:'LOCK',g:'op',what:'Locks the buttons on this side.',p:11,k:'hold buttons do nothing'},
{id:'asg1',n:'ASSIGN button 1',label:'1',g:'op',what:'A button that you give a function yourself.',use:FF,p:[11,44,108],k:'user button custom shortcut',go:G(AB,'<1>'),try:[['Show the functions of the buttons','assign']]},
{id:'asg2',n:'ASSIGN button 2',label:'2',g:'op',what:'A button that you give a function yourself.',use:FF,p:[11,44,108],k:'user button custom shortcut',go:G(AB,'<2>'),try:[['Show the functions of the buttons','assign']]},
{id:'asg3',n:'ASSIGN button 3',label:'3',g:'op',what:'A button that you give a function yourself.',use:FF,p:[11,44,108],k:'user button custom shortcut',go:G(AB,'<3>'),try:[['Show the functions of the buttons','assign']]},
{id:'power',n:'Power switch',label:'I / ⏻',g:'op',what:'Turns the camcorder on (I) and off (⏻).',use:'Turn it off before you take off the battery or the DC cable. Off, it still uses a little power, so remove the battery when you store the camcorder.',p:12,k:'on off start shutdown'},
{id:'bright',n:'BRIGHTNESS button',label:'BRIGHTNESS',g:'op',what:'Changes the brightness of the sub display in four steps.',p:12,k:'backlight dim screen'},
{id:'status',n:'STATUS button',label:'STATUS',g:'op',what:'Shows the status screens in the viewfinder or on a monitor.',use:'Turn the dial for the next status screen.',p:[12,13],k:'info information check settings',go:'act:status',try:[['Press it','status']]},
{id:'option',n:'OPTION button',label:'OPTION',g:'op',what:'Opens the quick menu on the sub display.',use:'On the thumbnail screen it opens the thumbnail menu instead.',p:[13,50,58],k:'quick menu project monitoring',go:'act:project',try:[['Press it','option']]},
{id:'menu',n:'MENU button',label:'MENU',g:'op',what:'Opens and closes the setup menu.',use:'You see this menu in the viewfinder, not on the sub display.',p:[13,67],k:'settings setup',go:'act:open',try:[['Press it','menu']]},
{id:'speaker',n:'Built-in speaker',g:'op',what:'Plays the sound of your clips, and a beep with a warning.',use:'It goes quiet when you connect headphones.',p:[12,41,127],k:'buzzer beep audio',go:G('Audio Output','Monitor Level')},
{id:'phones',n:'Headphones connector',label:'∩',g:'op',what:'For headphones.',spec:[['Connector','Stereo mini jack']],p:[14,41],k:'audio monitor earphones',go:'act:mon'},
/* cards */
{id:'cover',n:'SxS card cover',g:'cards',what:'Covers the SxS cards and their buttons.',p:[14,30],k:'door lid'},
{id:'slot',n:'SLOT SELECT button',label:'SLOT SELECT',g:'cards',open:1,what:'Changes between SxS cards A and B.',use:'It does not work while you record or play. When a card is full, recording goes on to the other card by itself.',p:[14,30],k:'switch card a b'},
{id:'access',n:'ACCESS lamps A and B',label:'ACCESS',g:'cards',open:1,what:'Show the state of each SxS card.',pos:[['Red','The card is being read or written. Do not remove it or turn the power off'],['Green','Ready to record or play with this card'],['Off','No card, a card that cannot be used, or the other card is chosen']],p:[14,30],k:'led light busy'},
{id:'sxs',n:'SxS card slots A and B',label:'A / B',g:'cards',open:1,what:'For the SxS cards that you record on.',use:'The label faces right. SxS PRO+ cards work with every recording format. An XQD card needs the adaptor QDA-EX1.',p:[14,29,30],k:'memory card media insert',go:'act:qformat'},
{id:'eject',n:'EJECT buttons A and B',label:'EJECT',g:'cards',open:1,what:'Take out an SxS card.',use:'Press the button and pull it out. Press it again to push the card out.',p:[14,30],k:'remove card'},
{id:'usbcover',n:'USB cover',g:'cards',what:'Covers the two USB connectors.',p:14,k:'door lid'},
{id:'usba',n:'USB connector A',g:'cards',open:1,what:'A USB connector. The manual names it but gives no use for it.',spec:[['Type','USB A']],p:14,k:'usb'},
{id:'usbb',n:'USB connector Mini B',g:'cards',open:1,what:'Connects the camcorder to a computer, so you can copy your clips.',use:'Supply power to the camcorder and turn it on. Then choose Execute in the viewfinder. Each SxS card shows up as a disk.',spec:[['Type','USB Mini B']],p:[14,113],k:'copy files pc mac transfer'},
{id:'sdcover',n:'SD card cover',g:'cards',what:'Covers the SD card.',p:14,k:'door lid'},
{id:'sdacc',n:'SD card ACCESS lamp',g:'cards',open:1,what:'Red while the SD card is read or written. Do not remove the card then.',p:[14,32],k:'led light busy'},
{id:'sd',n:'SD card slot',g:'cards',open:1,what:'For an SD card with settings files.',use:'Use an SDHC card up to 32 GB or an SD card up to 2 GB, and format it in this camcorder.',p:[14,32,102],k:'memory card save settings',go:G('All File','Save SD card')},
/* lens */
{id:'plring',n:'PL mount lever',g:'lens',...PX,what:'Holds a PL lens. Counterclockwise opens it, clockwise locks it.',use:'Hold the lens while you turn the lever. Turn the camcorder off first.',p:[25,26],k:'lens lock ring remove'},
{id:'pl',n:'PL mount adaptor',g:'lens',...PX,what:'The supplied adaptor for PL lenses. The notch in the lens fits the pin at the upper right.',use:'Take it off for an FZ lens. A B4 lens needs the optional adaptor LA-FZB1 or LA-FZB2.',p:[25,26,142],k:'arri cinema lens mount',go:G('Lens Interface','Setting')},
{id:'plcontacts',n:'Lens contacts in the PL mount',g:'lens',...PX,what:'Two sets of contacts. They read iris, focus and zoom from a lens that sends them.',use:'There is a set for Cooke/i lenses and one for ARRI LDS lenses. Choose the type under Lens Interface.',p:[25,26],k:'hot shoe lds cooke data',go:G('Lens Interface','Setting')},
{id:'ring',n:'Lens mount lever of the camcorder',g:'lens',off:'pl',what:'Holds the PL adaptor, or an FZ lens. Turn it counterclockwise to take the adaptor off.',p:[25,26,145],k:'release lock ring'},
{id:'mount',n:'FZ lens mount',g:'lens',off:'pl',what:'The lens mount of the camcorder itself, behind the PL adaptor.',use:'Do not leave the lens facing the sun.',p:[11,25,142],k:'sony f3 lens'},
{id:'contacts',n:'Lens contacts in the FZ mount',g:'lens',off:'pl',what:'Carry data between the camcorder and an FZ lens or an adaptor.',p:[25,26],k:'electronic lens pins'},
{id:'sensor',n:'Image sensor',g:'lens',off:'pl',what:'A Super 35 mm CMOS sensor with one chip.',spec:[['Pixels','11.6 million, 8.9 million used'],['Readout','PMW-F55: the whole frame at once (frame image scan)']],p:[28,141],k:'chip super 35 global shutter apr',go:G('Base Setting','Imager Scan Mode')},
{id:'flange',n:'Flange focal length screw',g:'lens',what:'Moves the lens mount a little forward or back, so that a zoom lens stays sharp from wide to tele.',use:'Use a 7/64 inch hex key and turn slowly. Left makes the distance longer, right shorter. Stop when it no longer changes, after about 7 turns.',p:[11,26],k:'back focus adjust blurry zoom'},
/* assistant side */
{id:'vf',n:'VF connector',label:'VF',g:'conn',what:'For the cable of the viewfinder.',use:'Fits the DVF-L350, DVF-L700 and DVF-EL100. Turn the camcorder off first.',p:[14,26,27],k:'evf viewfinder cable black',go:'act:view'},
{id:'asg4',n:'ASSIGN button 4',label:'4',g:'conn',what:'A button that you give a function yourself.',use:FF,p:[14,44,108],k:'user button custom shortcut',go:G(AB,'<4>'),try:[['Show the functions of the buttons','assign']]},
{id:'wlan',n:'Wi-Fi module compartment',g:'conn',what:'Holds the supplied USB Wi-Fi module IFU-WLM3.',use:'With it you can control the camcorder from a phone, tablet or computer.',p:[13,36],k:'wireless lan network remote app',go:G('Wi-Fi','Wi-Fi')},
{id:'inlet',n:'Air inlet',g:'conn',what:'The camcorder takes in cool air here.',use:'Keep it clear, also when you mount something.',p:13,k:'fan ventilation heat',go:G('Fan Control','Setting')},
{id:'tcsw',n:'TC IN/OUT switch',label:'TC IN / OUT',g:'conn',what:'Chooses whether the TC connector takes in timecode or sends it out.',p:[16,115],k:'timecode direction',go:'act:tc'},
{id:'tc',n:'TC connector',label:'TC',g:'conn',what:'For timecode in or out. The switch above it chooses which.',use:'To follow another device, choose IN and connect a reference signal to GENLOCK IN too.',spec:[['Connector','BNC']],p:[16,115],k:'timecode sync',go:'act:tc'},
{id:'genlock',n:'GENLOCK IN connector',label:'GENLOCK IN',g:'conn',what:'Takes in a reference signal, so that several cameras run in step.',spec:[['Connector','BNC'],['Signals','1080i, or 486i and 576i. Page 114 lists which one fits each frequency']],p:[16,114],k:'sync reference tri-level black burst',go:G('Genlock','Reference')},
{id:'test',n:'TEST OUT connector',label:'TEST OUT',g:'conn',what:'Sends an analogue picture to a monitor.',use:'The menu shows which signal it sends. That depends on the SDI settings.',spec:[['Connector','BNC']],p:[16,112,142],k:'analog composite hd y monitor',go:G('Output Format','Test')},
{id:'shut',n:'SHUTTER connector',label:'SHUTTER',g:'conn',what:'Sony does not use this connector in this version.',spec:[['Connector','BNC']],p:16,k:'unused'},
{id:'sdi',n:'SDI OUT 1 to 4',label:'SDI OUT',g:'conn',what:'Send the picture to monitors and recorders.',pos:[['HD','1 and 2 carry the main signal. 3 and 4 carry the monitor signal (Sub)'],['4K or QFHD','All four carry the main signal together']],use:CO,spec:[['Connector','BNC'],['Signals','3G, HD and SD SDI']],p:[13,112,142],k:'monitor recorder bnc video out',go:G('Output Format','SDI (Main)')},
{id:'hdmi',n:'HDMI OUT connector',label:'HDMI OUT',g:'conn',what:'Sends the picture to a monitor or TV.',spec:[['Connector','HDMI type A']],p:[13,112],k:'tv monitor video out',go:G('Output Format','HDMI')},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'For a remote control unit, or the CBK-DCB01 with the lens SCL-Z18X140.',spec:[['Connector','8-pin']],p:[13,26],k:'rcp rmb paint control lens zoom',go:G('Camera Config','RM Common Memory')},
/* audio */
{id:'audiosw',n:'AUDIO IN CH1 and CH2 switches',label:'LINE / AES/EBU / MIC',g:'audio',...PA,what:'Tell the camcorder what is connected to each input.',pos:[['LINE','A mixer or other audio device'],['AES/EBU','A digital audio signal'],['MIC','A microphone']],use:'With AES/EBU the camcorder sets no level: it records the digital signal as it comes in.',p:[15,44],k:'line level mic level digital',go:'act:audio'},
{id:'audioin',n:'AUDIO IN connectors',label:'CH-1 / CH-2',g:'audio',...PA,what:'For microphones or other audio devices.',use:'With an AES/EBU signal, one connector carries two channels.',spec:[['Connector','XLR, 3-pin, female']],p:[15,142],k:'xlr microphone sound input',go:'act:audio'},
{id:'p48',n:'MIC +48V switches',label:'+48V / OFF',g:'audio',...PA,what:'Give 48 V to a microphone that needs it.',use:'This works with the input switch at MIC. Leave it at OFF for other devices.',p:15,k:'phantom power condenser'},
/* rear */
{id:'eject2',n:'Release button and eject lever',g:'rear',...AD,what:'Lock the battery adaptor to the camcorder.',use:'Press the button and the lever comes out. Lift it before you put the adaptor on or take it off. Push it down when all four hooks are in place.',p:[16,23],k:'remove battery plate'},
{id:'vmount',n:'Battery mount',g:'rear',...AD,what:'For a battery on the back. Put it in and slide it down until it locks.',spec:[['Batteries','BP-FL75, BP-FLX75'],['Time with a BP-FL75','PMW-F55 about 150 minutes, PMW-F5 about 160 minutes']],p:[16,23,139],k:'v-lock power accu',go:G('Battery Alarm','Near End:Info Battery')},
{id:'batrel',n:'Battery release lever',g:'rear',...AD,what:'Press it and slide the battery up to take it off.',p:[16,23],k:'remove battery eject'},
{id:'dcin',n:'DC IN connector on the adaptor',label:'DC IN',g:'rear',...AD,what:'For power from the mains, with an AC adaptor.',use:'Sony names the AC-DN2B or AC-DN10 with the cable CCDD-X2.',spec:[['Connector','XLR, 4-pin, male'],['Voltage','DC 11 to 17 V'],['Power','PMW-F55 about 25 W, PMW-F5 about 24 W']],p:[16,24,139,142],k:'power supply mains 12v',go:G('DC Voltage Alarm','DC Low Voltage1')},
{id:'dcout',n:'DC OUT 1 and 2',label:'DC OUT',g:'rear',...AD,what:'Give power to accessories while the camcorder is on.',use:'They also send a record light signal and take in a record start signal.',spec:[['Connector','4-pin, female'],['Power','DC 11 to 17 V, at most 1.8 A each'],['Pin 1','Ground'],['Pin 2','REC TALLY out: low while recording'],['Pin 3','REC TRIGGER in: ground is active'],['Pin 4','+12 V out']],p:[16,112],k:'hirose accessory power trigger'},
{id:'dclamp',n:'DC OUT overcurrent lamps',g:'rear',...AD,what:'Light when a device takes too much current from DC OUT.',use:'Disconnect that device, then turn the camcorder off and on.',p:16,k:'red light overload'},
{id:'dcbody',n:'DC IN connector on the camcorder',g:'rear',off:'adaptor',what:'Takes the power from the battery adaptor, or from an AXS recorder on the back.',p:[13,24,33],k:'power body'},
{id:'ext',n:'Terminal for an expansion unit',g:'rear',off:'adaptor',what:'Connects the battery adaptor, or the RAW recorder AXS-R5 or AXS-R7.',p:[13,23,33],k:'raw recorder interface axs'},
{id:'hooks',n:'Slots for the hooks',g:'rear',off:'adaptor',what:'The four hooks of the battery adaptor or the recorder go in here.',use:'Check that all four are in before you push the lever down.',p:[23,33],k:'attach plate'},
/* top */
{id:'handle',n:'Handle',g:'top',...HX,what:'For carrying the camcorder.',p:11,k:'grip carry top'},
{id:'holes',n:'Screw holes in the handle',g:'top',...HX,what:'For accessories such as a light or a monitor.',use:DP,spec:[['Threads','4 of 1/4-20 and 5 of 3/8-16']],p:11,k:'mount accessory cheese'},
{id:'vfshoe',n:'Viewfinder shoe',g:'top',...HX,what:'Holds the viewfinder.',use:'Loosen the fixing ring, slide the viewfinder in from the side and tighten the ring.',p:[11,26,27],k:'mount evf'},
{id:'topholes',n:'Screw holes in the top',g:'top',what:'For accessories, right on the camcorder.',use:DP+' Do not cover the air inlet or outlet.',spec:[['Threads','4 of 1/4-20']],p:13,k:'mount accessory'},
{id:'outlet',n:'Air outlet',g:'top',what:'Warm air leaves the camcorder here.',use:'Keep it clear.',p:13,k:'fan ventilation heat',go:G('Fan Control','Setting')},
{id:'hook',n:'Tape measure hook',g:'top',what:'Holds the end of a tape measure level with the image sensor.',use:'You can fit it on either side of the camcorder.',p:[11,13],k:'focus distance measure'},
{id:'hookmark',n:'Image sensor mark (φ)',label:'φ',g:'top',what:'Sits level with the image sensor. Measure the distance to your subject from here.',p:[11,13],k:'focus distance film plane'},
{id:'tripod',n:'Screw holes in the underside',g:'base',what:'For a tripod plate or a shoulder pad.',use:DP,spec:[['Threads','3 of 1/4-20 and 3 of 3/8-16']],p:16,k:'tripod plate mount'}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=128)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Set the clock','The first time you turn the camcorder on, it asks for the time zone, date and time. Later, use Clock Set in the System menu.',[24,110],{go:G('Clock Set','Date')}),
 how('Choose how you work','Custom mode gives you the look you see. Cine EI mode records a flat Log picture that you grade later.',[27,43,105],{go:G('Base Setting','Shooting Mode')}),
 how('Choose the frame rate of the project','Set Frequency under System Setting. The camcorder may start again.',[27,105],{go:G('System Setting','Frequency')}),
 how('Choose the recording format','Choose the frequency and Main Operation first. The list of formats depends on them.',[28,106],{go:G('Rec Format','SxS Format')}),
 how('Record 4K on a PMW-F5','The PMW-F5 needs the licence CBKZ-55FX for 4K and QFHD on the SxS card.',[28,106]),
 how('Record RAW','Fit the recorder AXS-R5 or AXS-R7 on the back and set Main Operation to AXS(R7/R5). This works in Cine EI mode.',[27,33,105],{go:G('Base Setting','Main Operation')}),
 how('Record a small copy at the same time','Turn MPEG2 Proxy on. It works with XAVC 4K and QFHD, and on the PMW-F55 also with SStP SR-SQ at 29.97.',[46,47,97],{go:G('MPEG2 Proxy','Setting')}),
 how('Record a time-lapse','Turn Interval Rec on and choose the time between shots. There is no sound.',[45,46,95],{go:G('Interval Rec','Setting')}),
 how('Keep the seconds before you press REC','Turn Picture Cache Rec on. The camcorder then keeps up to 30 seconds.',[46,95,96],{go:G('Picture Cache Rec','Setting')}),
 how('Watch the last clip','Give Rec Review to an ASSIGN button. A press plays the last 2 seconds.',[44,47],{go:G(AB,'<1>')}),
 how('Play a clip','Press VIEW for the VIEW-1 screen and then Play/Pause.',41,{go:'act:playb'}),
 how('Find a clip by its picture','Press VIEW twice, then Thumbnail. Choose a clip with the dial and press it.',[49,50],{go:'act:thumb'}),
 how('Delete a clip','On the thumbnail screen, press OPTION and choose Delete Clip.',[50,52],{go:'act:thumb'}),
 how('Name your clips','Choose Cam ID + Reel# or Title under Clip Naming in the Media menu.',[42,100],{go:G('Clip Naming','Mode')}),
 how('Enlarge the picture to focus','Press FOCUS MAG on the viewfinder. The recording does not change.',47),
 how('Check the exposure with false colour','Press SPARE on a DVF-EL100 or DVF-L700.',47),
 how('Get smoother motion in the viewfinder','Turn Double Speed Drive on. It works at 24 to 29.97 frames, and the shutter then stays at 180 degrees or less.',[47,48,91],{go:G('VF Setting','Double Speed Drive')}),
 how('Give a button a function','Use Assignable Button in the System menu. The STATUS button shows what each button does.',[44,108],{go:G(AB,'<1>')}),
 how('Control the camcorder over Wi-Fi','Put the module IFU-WLM3 in its compartment and set Wi-Fi to Enable.',[36,37],{go:G('Wi-Fi','Wi-Fi')}),
 how('Save all settings','Put an SD card in and choose Save SD Card under All File.',[32,102],{go:G('All File','Save SD card')}),
 how('Repair bad pixels','Run APR. The camcorder asks for it when it has not been done for some time.',[104,127,129],{go:G('APR','APR')})]},
{n:'Recorders and options',items:[
 W('AXS-R7','RAW and X-OCN recorder for the back. With a PMW-F55 it reaches 120 frames in 4K.',[33,45]),W('AXS-R5','RAW recorder for the back.',33),W('CBKZ-55FX','Licence for the PMW-F5: XAVC 4K and QFHD, and MPEG2 Proxy.',[28,50]),W('CBK-55PD','Codec board for ProRes and DNxHD.',[28,140]),W('CBK-55BK','Build-up kit with more buttons and a slot for a wireless receiver. It is not on this model.',12),W('CBK-55F2K','Optical filter against moiré in 2K Full Scan.',45)]},
{n:'Warnings',what:'Messages in the viewfinder. The REC lamp and a beep can warn you too.',p:[127,128,129],items:[
 W('E and a code','The camcorder stops.',127),W('Battery Error, Please Change Battery','The battery has a fault. Use another one.'),W('Backup Battery End','The backup battery is nearly empty and must be replaced.'),W('Unknown Media(A), Please Change','The card has partitions or too many clips. Use another card.'),W('Cannot Use Media(A), Unsupported File System','Format the card in this camcorder, or use another one.'),W('Media(A) Needs to be Restored','The card has an error. Restore it.'),W('Cannot Record to Media(A)','The card is broken for recording. Copy your clips and replace it.'),W('Recording Halted','The card gave an error. If it happens often, replace the card.'),W('Input AES/EBU is not Pro Use','Connect a professional AES/EBU signal.'),W('Fan Stopped','The fan does not work. Keep the camcorder out of the heat, turn it off and ask Sony service.'),W('Unsupported FPS','The AXS card is too slow for this format. Change the format or the card.'),W('Abnormal Lens Communication','Check Lens Interface in the Camera menu.'),W('Please Execute APR','Press the dial to repair the bad pixels.',129)]}];
/* ---------- model. Scale: 1 unit = 30 mm. Sizes come from the dimension drawings on p. 145. The connector side and the rear come from the drawing on p. 13,
   measured after fitting its projection to the sizes on p. 145 (gen/ax.py).
   x = mm behind the front plate, h = mm above the lens axis, z = mm out from the lens axis to the operator side (negative: connector side). ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-85)/30,H=m=>m/30-.6,Z=m=>m/30,LC=0;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#1e2022',.82,.06),HAN=M('#0f1012',.55,.12),DARK=M('#101112',.75),SAT=M('#1b1d1f',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#2b2d30',.48,.2),SIL=M('#a3a5a4',.3,.9),DSIL=M('#7a7d7e',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0a02a',dim='#e2e5e6';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline [x mm, h mm, corner mm] from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(x),H(y),(r||0)/30]),s=rs(f(pts));if(hole)(Array.isArray(hole[0][0])?hole:[hole]).forEach(q=>s.holes.push(rs(f(q),0,T.Path)));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 /* loft: solid between rings of [x,h,z] mm with flat faces and closed ends */
 const loft=(R,m,ends=3,par=sc)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(X(p[0]),H(p[1]),Z(p[2]))),n=R[0].length;for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(R[r][i],R[r][j],R[r+1][i]);q(R[r][j],R[r+1][j],R[r+1][i])}
  [R[0],R.at(-1)].forEach((r,e)=>{if(!(ends>>e&1))return;const sx=Math.max(...r.map(p=>p[0]))-Math.min(...r.map(p=>p[0])),sz=Math.max(...r.map(p=>p[2]))-Math.min(...r.map(p=>p[2])),u=sx>sz?0:2;T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[u],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])))});return add(par,mesh(v,[...Array(v.length/3).keys()],m))};
 const RG=k.face(null,'rear',0,0,0),FF=k.face(null,'front',0,0,0),LF=k.face(null,'left',0,0,0),RS=k.face(null,'right',0,0,0);
 /* fr, barm: outline [out from the lens axis, height, corner] in mm, seen from the front or the rear, carried from x0 to x1 */
 const fr=(pts,x0,x1,m,b=.05,par=FF,hole)=>{const f=a=>a.map(([z,h,r])=>[Z(z),H(h),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,-X(x1))};
 /* pr: solid from rings [z mm, [[x,h],...]] with flat faces */
 const pr=(R,m)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(...p)),P=R.map(([z,p])=>p.map(([x,h])=>[X(x),H(h),Z(z)])),n=P[0].length;for(let r=0;r<P.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(P[r][i],P[r][j],P[r+1][i]);q(P[r][j],P[r+1][j],P[r+1][i])}for(const r of[P[0],P.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])));return add(sc,mesh(v,[...Array(v.length/3).keys()],m))};
 /* open: wall between rings, without end caps */
 const open=(R,m)=>{const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=q(R[r],i),b=q(R[r],i+1),c=q(R[r+1],i),d=q(R[r+1],i+1);v.push(...a,...c,...b,...b,...c,...d)}return mesh(v,[...Array(v.length/3).keys()],m)};
 /* vext: outline seen from the top [x mm, z mm, corner mm], from height h0 to h1 */
 const vext=(pts,h0,h1,m,b=.04,par=sc,hole)=>{const g=plane([0,0,0],[1,0,0],[0,1,0],par),f=a=>a.map(([x,z,r])=>[X(x),-Z(z),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(g,k.ext(s,mm(h1-h0),m,b),0,0,H(h0))};
 /* skin: smooth surface through sections [x mm, [[z,h],...]] */
 const skin=(S,m,nr=72,nx=48)=>{const C=S.map(([x,p])=>new T.CatmullRomCurve3(p.map(([z,h])=>new T.Vector3(x,h,z)),true,'catmullrom',.45).getPoints(nr).slice(0,-1)),pos=[],idx=[],L=[];
  for(let j=0;j<nr;j++)L.push(new T.CatmullRomCurve3(C.map(c=>c[j]),false,'catmullrom',.4).getPoints(nx));
  for(let i=0;i<=nx;i++)for(let j=0;j<nr;j++){const p=L[j][i];pos.push(X(p.x),H(p.y),Z(p.z))}
  for(let i=0;i<nx;i++)for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr;idx.push(a,b,a+nr,b,b+nr,a+nr)}
  for(const [i,f] of[[0,0],[nx,1]]){const c=pos.length/3,s=i*nr;let q=[0,0,0];for(let j=0;j<nr;j++)for(let v=0;v<3;v++)q[v]+=pos[(s+j)*3+v]/nr;pos.push(...q);for(let j=0;j<nr;j++){const a=s+j,b=s+(j+1)%nr;f?idx.push(c,a,b):idx.push(c,b,a)}}
  return add(sc,mesh(pos,idx,m))};
 /* put something on a surface: shoot a ray from o (x mm, h mm, z mm) */
 const RC=new T.Raycaster;
 const hit=(objs,o,d)=>{objs=[objs].flat();sc.updateMatrixWorld(true);RC.set(new T.Vector3(X(o[0]),H(o[1]),Z(o[2])),new T.Vector3(...d).normalize());const h=RC.intersectObjects(objs,true)[0];if(!h)throw Error('no surface at '+o);const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(RC.ray.direction)>0)n.negate();return{p:h.point,n}};
 const on=(objs,o,d,ax,obj,up=0,n)=>{const h=hit(objs,o,d),g=plane(h.p.toArray(),ax,n||h.n.toArray());add(g,obj,0,0,up);return g};
 const lathe=(pr,m,seg=96)=>{const g=new T.LatheGeometry(pr.map(([x,r])=>new T.Vector2(mm(r),X(x))),seg);g.rotateZ(-A/2);const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return add(sc,o,0,H(LC),0)};
 /* small parts */
 const pb=(r,o={})=>{const g=new T.Group,m=o.m||SAT;g.add(k.ring(r*1.22,r,.03,o.e||BLK));g.add(k.cyl(r*.96,.05,m,{top:r*.88}));if(o.s)add(g,k.text(o.s,{h:o.h||r*.8}),0,0,.054);if(o.dot)add(g,k.cyl(r*.18,.01,WHT),0,0,.05);return g};
 const oval=(w,h,s,o={})=>{const g=new T.Group;g.add(k.frame(w+.05,h+.05,.03,.03,(h+.05)/2,BLK));g.add(k.rbox(w,h,.055,h/2,SAT,.012));if(s)add(g,k.text(s,{h:o.h||.055}),0,0,.058);return g};
 const pill=(w,h,at=0,hor=1,m=LEV)=>{const g=new T.Group,L=hor?w:h,S=hor?h:w,r=S/2,q=(L-S*.95)/2*at;g.add(k.rbox(w,h,.02,r,HOLE,0));g.add(k.frame(w+.045,h+.045,.035,.026,r+.022,SAT));const n=new T.Group;n.add(hor?k.rbox(S*.95,h*.82,.09,.04,m,.015):k.rbox(w*.82,S*.95,.09,.04,m,.015));add(n,hor?k.box(.014,h*.55,.006,WHT):k.box(w*.55,.014,.006,WHT),0,0,.09);add(g,n,hor?q:0,hor?0:q,.012);if(!hor){g.userData.nub=n;g.userData.h=(L-S*.95)/2*.9}return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.02,m,{seg:20}));add(g,k.cyl(r*.5,.006,HOLE,{seg:6}),0,0,.017);return g};
 const thread=(r,d=.02)=>{const g=new T.Group;g.add(k.cyl(r*.98,.01,HOLE));g.add(k.ring(r*1.3,r,d,DSIL));add(g,k.ring(r*.98,r*.82,.008,DSIL),0,0,.008);return g};
 const stick=(r)=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.04,BLK));g.add(k.cyl(r*.92,.05,SAT,{top:r*.86}));add(g,k.cyl(r*.5,.05,RUB,{top:r*.56}),0,0,.05);add(g,k.ring(r*.56,r*.4,.012,SAT),0,0,.1);return g};
 const rec=(r)=>{const g=new T.Group;g.add(k.ring(r*1.55,r*1.05,.05,SAT));const l=new T.Group;add(l,k.rbox(r*.7,r*.55,.07,.03,LEV,.015),r*1.55,0,0);for(let i=-1;i<2;i++)add(l,k.box(.012,r*.4,.01,BLK),r*1.55+i*r*.16,0,.07);g.add(l);g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);return g};
 const doors=[];
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h)),L=(x,h,z,o)=>add(LF,o,X(x),H(h),Z(z)),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(z)),RP=(z,h,x,o)=>add(RG,o,-Z(z),H(h),X(x)),F=(z,h,x,o)=>add(FF,o,Z(z),H(h),-X(x));
 const LS=(x,h,R,obj,s=1)=>{const a=Math.asin((h-LC)/R);return add(plane([X(x),H(LC)+Math.sin(a)*mm(R),s*Math.cos(a)*mm(R)],[s,0,0],[0,Math.sin(a),s*Math.cos(a)]),obj)};
 const ribs=(g,x,w,r,n,d,m,f=.6)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*f),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 /* small silver-centred button, as on the camcorder */
 const bt=(r=.085)=>{const g=new T.Group;g.add(k.ring(r*1.35,r*1.02,.03,BLK));g.add(k.cyl(r,.05,DSIL,{top:r*.9}));return g},dk=(r=.11)=>{const g=new T.Group;g.add(k.ring(r*1.2,r,.02,BLK));g.add(k.cyl(r*.97,.04,SAT,{top:r*.9}));return g};
 const S=(px,py)=>[(px-354)/5.59,(803-py)/5.59],bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),Math.max(.02,b*1.3),m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 const wrap=(id,fn,off)=>{const FC=[sc,TG,LF,RS,FF,RG],had=FC.map(f=>new Set(f.children));fn();FC.forEach((f,i)=>{const n=f.children.filter(c=>!had[i].has(c)),g=k.group();n.forEach(c=>g.add(c));f.add(g);k.extra(id,g,off)})};
 const OP=55.4,tl=(x,h,t,s=.075,c=dim,z=OP)=>L(x,h,z+.05,k.text(t,{h:s,color:c}));
 const led=(r,c='#33251a')=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.012,BLK));g.add(k.cyl(r,.016,M(c,.35,.05),{seg:24}));return g};
 /* spun metal button of the display block, and small black button with a raised rim */
 const metal=(r,m=SIL)=>{const g=new T.Group;g.add(k.ring(r*1.34,r*1.06,.05,SAT));g.add(k.cyl(r*1.05,.01,HOLE));g.add(k.cyl(r,.075,m,{top:r*.94}));return g},small=(r)=>{const g=new T.Group;g.add(k.ring(r*1.4,r*1.08,.04,DARK));g.add(k.cyl(r*1.05,.01,HOLE));g.add(k.cyl(r,.05,SAT,{top:r*.9}));return g};
 const phi=()=>{const g=new T.Group;g.add(k.ring(mm(1.75),mm(1.3),.006,WHT));g.add(k.box(mm(.45),mm(6),.006,WHT));return g};
 const ribbon=(pts,r=.012,m=DARK,z=OP+.05)=>LF.add(tube(pts.map(([x,h])=>[X(x),H(h),Z(z)]),r,m));
 const screwH=(r=4.6)=>{const g=new T.Group;g.add(k.ring(mm(r),mm(r*.78),.03,DARK));g.add(k.cyl(mm(r*.78),.012,DSIL));for(const a of[0,A/2]){const b=k.box(mm(r*.8),mm(r*.2),.006,HOLE);b.rotation.z=a;add(g,b,0,0,.012)}return g};

 /* ===== body. Outline seen from the front ===== */
 const main=[[55.4,-22.6,1],[55.4,36,4],[46.4,51,6],[41,52,3],[-41,52,3],[-46.4,51,6],[-55.4,40,8],[-55.4,-58,14],[-41,-73,14],[41,-73,16],[55.4,-58,16]];
 const face=[[54.6,-22,2],[57.8,-15,1],[57.8,14,1],[54.6,21,2],[54.6,41,8],[45,52,9],[-45,52,9],[-55.3,41,8],[-55.3,21,2],[-58.4,14,1],[-58.4,-15,1],[-55.3,-22,2],[-55.3,-58,14],[-41,-73,14],[38,-73,14],[54.6,-57,16]];
 fr(face,-2.3,4.9,BODY,.05,FF,Array.from({length:48},(_,i)=>[Math.cos(i*A/24)*37.7,Math.sin(i*A/24)*37.7]));
 fr(main.map(([z,h,r])=>[z*.985,h>0?h-.6:h+.6,r]),4.7,5.6,DARK,0);
 /* the card compartment is an opening in the operator side */
 fr(main,5.4,130.6,BODY,.01);fr(main,161.4,168.4,BODY,.01);
 fr([[34,-53.6],[34,1],[55.4,1],[55.4,36,4],[46.4,51,6],[41,52,3],[-41,52,3],[-46.4,51,6],[-55.4,40,8],[-55.4,-58,14],[-41,-73,14],[41,-73,16],[55.4,-58,8],[55.4,-53.6]],130.4,161.6,BODY,.008);
 fr(main.map(([z,h,r])=>[z*.985,h>0?h-.6:h+.6,r]),168.2,168.8,DARK,0);fr(main,168.6,169.9,BODY,.02);
 /* raised bands: around the REC button, and around the air inlet */
 pr([[55,[[5,21.5],[30.6,21.5],[30.6,-22],[5,-22]]],[57.9,[[5,14.5],[29.4,14.5],[29.4,-14.5],[5,-14.5]]]],BODY);
 pr([[-55,[[5,21.5],[77.6,26],[77.6,-20],[5,-22]]],[-58.4,[[5,14],[77.4,25.4],[77.4,-19.4],[5,-15]]]],BODY);
 /* operator side: lines and scoops of the drawing */
 ribbon([[5,22.8],[56,22.8],[56.4,22.8]],.008);ribbon([S(382,929),S(450,929),S(541,929)],.008);
 {const c=[[39.6,51.4],[41,48],[45,41],[49.5,35.8],[53.6,33.9]].map(([x,h])=>[X(x),H(h),Z(h>36?55.4-(h-36)*.6:55.4)+.004]);LF.add(tube(c,.014,DARK));ribbon([[53.6,33.9],[90,33.9],[167,33.9]],.01)}
 for(const[x,h,r]of[[...S(415,552),3.6],[...S(1227,647),3.5],[...S(417,1050),3.5]])L(x,h,OP-(h>40?3.6:0),k.cyl(mm(r),.02,RUB));

 /* ===== operator side: controls ===== */
 {const n=[0,.52,.854];[[701,'1'],[801,'2'],[902,'3']].forEach(([px,s],i)=>{const x=S(px,0)[0],o=plane([X(x),H(42.7),Z(51.5)],[1,0,0],n);P('asg'+(i+1),add(o,small(mm(2.9)),0,0,.02),{press:1,zoom:6});add(o,k.text(s,{h:.1,color:dim}),-mm(7),0,.03)});const o=plane([X(107.5),H(42.7),Z(51.5)],[1,0,0],n);add(o,k.text('ASSIGN',{h:.07,color:dim}),0,0,.03);
  const sp=new T.Group;for(let i=0;i<4;i++)add(sp,k.rbox(mm(.9),mm(4.6),.012,mm(.4),HOLE,0),mm(-3+i*2),0,0);P('speaker',add(plane([X(121),H(38.6),Z(54)],[1,0,0],n),sp,0,0,.02),{zoom:6})}
 {const[x,h]=S(544,631),g=new T.Group;g.add(k.ring(mm(6.4),mm(4.9),.03,SAT));g.add(k.rbox(mm(9),mm(4.8),.01,mm(2.3),HOLE,0));const n=new T.Group;n.add(k.cyl(mm(2.3),.08,LEV,{top:mm(2)}));add(g,k.rbox(mm(3.6),mm(4),.006,mm(1.8),M('#e07a28',.5,.05),0),-mm(1.6),0,.012);add(g,n,mm(1.7),0,.01);P('lock',L(x,h,OP,g),{zoom:6});tl(x-12.5,h,'LOCK',.08)}
 {const g=new T.Group;add(g,phi(),0,0,0);L(15.6,40.4,52.8,g).rotation.x=-.52;P('hookmark',g,{zoom:5})}
 {const g=new T.Group;g.add(k.ring(mm(2.2),mm(1.6),.02,SAT));g.add(k.cyl(mm(1.6),.008,HOLE,{seg:6}));P('flange',L(...S(398,631),OP,g),{zoom:5})}
 /* REC */
 {const[x,h]=S(457,803),g=new T.Group;g.add(k.ring(mm(8.8),mm(7),.05,SAT));const l=k.ring(mm(6.9),mm(5.6),.055,M('#5a1d1b',.4,.1));g.add(l);g.add(k.cyl(mm(5.4),.1,SIL,{top:mm(5)}));P('rec',L(x,h,57.9,g),{press:1,zoom:7});L(x-3,h+13,57.95,k.text('REC',{h:.09,color:'#d0473c'}))}
 /* sub display block */
 {const[cx,ch]=S(823.5,802.5);L(cx-3.6,ch,OP,k.rbox(mm(85.4),mm(45.2),.03,mm(1),DARK,.01));const d=new T.Group;d.add(k.rbox(mm(68),mm(39.6),.02,.03,GLOSS,0));add(d,k.screen(mm(67),mm(38.4),960,(x,w,h,s)=>build.scr(x,w,h,s)),0,0,.024);P('sub',L(cx,ch,OP+.9,d),{zoom:9});
  [['CAMERA',719],['FILE',774.5],['AU/TC',829.5],['VIEW',885]].forEach(([t,py])=>{const g=new T.Group;g.add(k.rbox(mm(12.6),mm(5.9),.05,mm(.6),BLK,.012));add(g,k.text(t,{h:.078,color:'#e8eaea'}),0,0,.055);P('fn',L(...S(584,py),OP+.9,g),{press:.03,zoom:7})});
  LF.add(tube([S(541,676),S(526,712),S(523,800),S(526,893),S(541,929)].map(([x,h])=>[X(x),H(h),Z(OP+.9)]),.02,DSIL));L(...S(626,803),OP+.9,k.box(mm(.7),mm(40),.03,DSIL));
  for(const px of[701,823,945])for(const[py,a]of[[652,1],[953,-1]]){const[x,h]=S(px,py),q=new T.Group;q.add(k.rbox(mm(10.4),mm(11),.035,mm(4.2),SAT,.015));P('item',L(x,h,OP+.4,(()=>{const g=metal(mm(3.2));add(g,q,0,-a*mm(.4),-.03);return g})()),{press:.03,zoom:7})}}
 /* SEL/SET dial with the CANCEL/BACK button */
 {const[x,h]=S(520,1048),g=new T.Group;g.add(k.ring(mm(14.3),mm(10.8),.02,DARK));g.add(k.cyl(mm(10.8),.01,HOLE));const w=new T.Group;w.add(k.cyl(mm(9.6),mm(5.6),SAT,{top:mm(9.4)}));for(let i=0;i<44;i++){const a=i*A/22,b=k.box(mm(.7),mm(.8),mm(5.2),LEV);b.position.set(Math.cos(a)*mm(9.7),Math.sin(a)*mm(9.7),mm(2.8));b.rotation.z=a;w.add(b)}add(w,k.cyl(mm(7),.03,SIL,{top:mm(6.4)}),0,0,mm(5.6));add(w,k.cyl(mm(5),.02,DSIL,{top:mm(4.8)}),0,0,mm(5.6)+.03);g.add(w);P('dial',L(x,h,OP+.1,g),{turn:1,zoom:7});tl(x-7.6,h+15.6,'SEL/SET',.072);
  const[a,b]=S(596,975);P('cancel',L(a,b,OP,(()=>{const q=small(mm(3.1));q.add(k.cyl(mm(4.3),.015,DARK));return q})()),{press:1,zoom:6});tl(a-1.6,b+6.2,'CANCEL/BACK',.066)}
 [['menu','MENU',693],['option','OPTION',781],['status','STATUS',869],['bright','BRIGHTNESS',957]].forEach(([id,t,px])=>{const[x,h]=S(px,1054);P(id,L(x,h,OP,small(mm(3.1))),{press:1,zoom:6});tl(x,h+6.4,t,.066)});
 /* power switch, card selection */
 {const[x,h]=S(1114,656),g=new T.Group;g.add(k.frame(mm(22.4),mm(15.8),.03,mm(1),mm(2.4),SAT));g.add(k.rbox(mm(20.4),mm(13.8),.012,mm(1.6),DARK,0));add(g,k.frame(mm(18),mm(11.2),.045,mm(2.2),mm(5.5),SAT),0,mm(.4),0);add(g,k.rbox(mm(11),mm(5.2),.014,mm(2.5),HOLE,0),0,mm(.4),.006);const n=k.rbox(mm(5),mm(3.8),.1,mm(1.7),LEV,.02);for(let i=-1;i<2;i++)add(n,k.box(.012,mm(2.6),.008,BLK),i*.045,0,.1);add(g,n,-mm(1.9),mm(.4),.014);add(g,k.text('I  •   •  ⏻',{h:.06,color:dim}),0,-mm(6),.02);P('power',L(x,h,OP,g),{zoom:6})}
 {const[x,h]=S(1114,754);P('slot',L(x,h,OP,small(mm(3))),{press:1,zoom:6});tl(x+10,h,'SLOT\nSELECT',.062);tl(x+.8,h-7,'A',.066);tl(x+10,h-7,'B',.066)}

 /* ===== card compartment, p. 14 ===== */
 {bx(130.8,161.2,34,35.4,-53,.6,HOLE,0);const z=44;bx(133,156,35.4,z,-51,-1,SAT,.01);
  const A0=139.6,B0=149.4;for(const[x,t]of[[A0,'a'],[B0,'b']]){P('access',L(x,-5.2,z,k.rbox(mm(4),mm(1.8),.02,.01,M('#2d3a2c',.4,.05),.004)),{zoom:6});const s=new T.Group;s.add(k.rbox(mm(6),mm(31),.012,mm(.6),HOLE,0));s.add(k.frame(mm(6.8),mm(31.8),.03,mm(.5),mm(.7),SAT));add(s,k.box(mm(3.4),mm(29),.01,M('#17191b',.8)),-mm(.6),0,.012);P('sxs',L(x,-24.4,z,s),{zoom:7});const e=new T.Group;e.add(k.frame(mm(7.6),mm(7.6),.02,mm(.7),mm(1),SAT));e.add(k.rbox(mm(5.4),mm(5.4),.07,mm(.8),DARK,.015));P('eject',L(x,-44.8,z,e),{press:.04,zoom:6})}
  /* cover: hinged at its front edge */
  const g=add(LF,new T.Group,X(130.2),H(-26.2),Z(OP-1.4)),q=new T.Group;add(q,k.rbox(mm(31.4),mm(53.6),mm(1.6),mm(1),SAT,.02),mm(15.8),0,0);add(q,k.rbox(mm(17),mm(41),.02,.02,GLOSS,0),mm(12.7),mm(5.6),mm(1.6));const h=add(q,k.rbox(mm(9),mm(40.4),mm(2.6),mm(1),SAT,.03),mm(26.2),mm(5.4),mm(1.4));h.rotation.y=-.1;g.add(q);P('cover',q,{zoom:8,n:[.7,.1,-.7]});doors.push(f=>g.rotation.y=-f*2.2);
  ribbon([S(1042,808),S(1042,900),S(1042,1093)],.012)}
 /* bottom edge: headphones, USB and SD covers */
 {LF.add(tube([[...S(571,1200),53.2],[...S(600,1150),OP],[...S(625,1112),OP],[...S(662,1088),OP],[...S(760,1087),OP]].map(([x,h,z])=>[X(x),H(h),Z(z)+.004]),.014,DARK));
  const[x,h]=S(669,1160),n=[0,-.12,.99],g=new T.Group;g.add(k.ring(mm(5.9),mm(4.4),.03,DARK));g.add(k.ring(mm(4.3),mm(2.4),.05,DSIL));g.add(k.cyl(mm(2.4),.01,HOLE));P('phones',add(plane([X(x),H(h),Z(OP-1.6)],[1,0,0],n),g,0,0,0),{zoom:6});tl(x+10.4,h+4.4,'∩',.1);
  const low=(id,p0,p1,py,fill)=>{const[a,t]=S(p0,py),[b,u]=S(p1,1203),w=b-a,hh=t-u;L((a+b)/2,(t+u)/2,OP-3.6,k.rbox(mm(w-.6),mm(hh-.6),mm(3.72),.02,HOLE,0));const c=new T.Group;fill(c);L((a+b)/2,(t+u)/2,OP+.2,c);const g=add(LF,new T.Group,X((a+b)/2),H(u),Z(OP+.3)),q=new T.Group;add(q,k.rbox(mm(w-.8),mm(hh-.6),mm(1.8),mm(1),DARK,.03),0,mm(hh/2),0);add(q,k.box(mm(w-3),.012,.01,HOLE),0,mm(hh-6.6),mm(1.8));if(id=='sdcover')add(q,k.text('SD',{h:.07,color:'#8f9496'}),0,mm(hh*.42),mm(1.8)+.006);g.add(q);P(id,q,{zoom:7});doors.push(f=>g.rotation.x=f*1.75)};
  low('usbcover',761,1010,1091,c=>{const a=k.port(mm(14.6),mm(7.4),DSIL);add(a,k.box(mm(11.4),mm(2),.03,WHT),0,mm(1.2),.02);P('usba',add(c,a,-mm(9.6),mm(1),0),{zoom:5});P('usbb',add(c,k.port(mm(7.4),mm(4.8),DSIL),mm(9.6),mm(1),0),{zoom:5})});
  low('sdcover',1014,1258,1100,c=>{const s=new T.Group;s.add(k.rbox(mm(27),mm(11),.02,mm(1),SAT,0));add(s,k.rbox(mm(24.4),mm(2.6),.012,.02,HOLE,0),0,mm(.6),.02);P('sd',add(c,s,mm(3),0,0),{zoom:5});P('sdacc',add(c,led(mm(1),'#2d3a2c'),-mm(14.6),mm(1.4),.01),{zoom:5})})}

 /* ===== connector side ===== */
 {const CS=-55.4;
  /* USB wireless LAN cover, wraps from the top onto the side */
  {const pts=[[-41.6,52.5],[-46.6,51.4],[-55.8,40],[-55.8,26.4],[-54.6,26.4],[-54.6,39.6],[-46,50.6],[-41.6,51.6]],g=new T.Group;const o=fr(pts,38,60.6,SAT,.01);FF.remove(o);g.add(o);const n=[0,.63,-.777],t=plane([X(49.3),H(46.4),Z(-51.2)],[-1,0,0],n);for(let i=0;i<8;i++)add(t,k.box(mm(15),mm(.55),.014,BLK),0,mm(3.4-i*1),mm(.1));add(t,k.text('△',{h:.07,color:dim}),0,mm(-6),mm(.2));g.add(t);FF.add(g);t.rotation.order='XYZ';g.attach(t);P('wlan',g,{zoom:7,at:[Z(-55.8),H(33),-X(49.3)],n:[-1,.2,0]})}
  /* VF connector in its upright recess */
  {const g=new T.Group;g.add(k.rbox(mm(14),mm(35),.03,mm(1.6),DARK,.01));g.add(k.frame(mm(14),mm(35),.05,mm(1),mm(1.6),SAT));add(g,k.rbox(mm(10.6),mm(29),.012,mm(.8),HOLE,0),0,0,.03);add(g,k.rbox(mm(4),mm(23),.03,mm(.8),DSIL,0),0,0,.03);add(g,k.box(mm(1.6),mm(21),.04,BLK),0,0,.034);P('vf',Q(31.4,32.4,-CS-.6,g),{zoom:6})}
  {const g=phi();P('hookmark',Q(19,41,-CS-.5,g),{zoom:5})}
  Q(17.2,48.4,49.4,k.cyl(mm(3.6),.02,RUB)).rotation.x=-.8;
  {const g=small(mm(2.6));g.add(k.ring(mm(5.6),mm(3.6),.03,DARK));add(g,k.cyl(mm(1),.01,DSIL),0,0,.05);P('asg4',Q(85.2,33,-CS,g),{press:1,zoom:6});Q(85.2,41.4,51.9+.6,k.text('ASSIGN 4',{h:.072,color:dim})).rotation.x=-.6}
  /* air inlet */
  {const o=plane([X(59.8),H(1.6),Z(-58.45)],[-1,0,0],[0,0,-1]),g=new T.Group,q=[[17.4,24],[-17.4,13.4],[-17.4,-9.6],[17.4,-18.4]].map(([a,b])=>[-mm(a),mm(b-1.6)]);g.add(k.plate(q,.012,HOLE,0));for(let i=0;i<11;i++){const t=(i+.5)/11,l=24-42.4*t,r=13.4-23*t,s=k.plate([[-mm(17.4),mm(l-.2)],[-mm(3),mm(l-.9-1.6*(.5-t))],[mm(17.4),mm(r+.4)],[mm(17.4),mm(r-.6)],[-mm(3),mm(l-2.6-1.6*(.5-t))],[-mm(17.4),mm(l-1.9)]].map(([a,b])=>[a,b-mm(1.6)]),.045,SAT,.004);g.add(s)}P('inlet',add(o,g,0,0,.004),{zoom:8})}
  Q(21.6,-.2,58.42,k.frame(mm(20.4),mm(16),.012,mm(.5),mm(1),SAT));
  /* TC, genlock, test, shutter block. Its face looks back and out at 48 degrees */
  vext([[91.6,-54],[92.6,-66.8,3],[107.5,-81.7,1.5],[122.3,-65,2],[125,-50]],-61.4,34,BODY,.05);
  {const r=(h,f)=>[[91.6,h,-54],[92.6,h,-54-12.8*f],[107.5,h,-54-27.7*f],[122.3,h,-54-11*f],[125,h,-50]];loft([r(33.6,.985),r(37.4,.9),r(39.7,.62),r(40.4,.2)],BODY,2)}
  const bncG=()=>{const g=new T.Group;g.add(k.cyl(mm(6.6),.03,DSIL));g.add(k.ring(mm(6.1),mm(4.8),.05,SIL));g.add(k.tube(mm(4.7),mm(4.7),mm(4),mm(12.4),SIL));g.add(k.cyl(mm(4),.05,WHT));add(g,k.cyl(mm(1),mm(6),GOLD),0,0,0);for(const s of[-1,1]){const p=k.cyl(mm(.9),mm(1.6),SIL);p.rotation.x=-s*A/2;add(g,p,0,s*mm(4.6),mm(8.6))}return g};
  {const n=[.749,0,-.664],o=h=>plane([X(114.9),H(h),Z(-73.35)],[-.664,0,-.749],n),put=(id,h,g,q)=>P(id,add(o(h),g,0,0,.05),q);
   const g=new T.Group;g.add(k.rbox(mm(11.4),mm(5.6),.012,mm(2.7),HOLE,0));g.add(k.frame(mm(12.4),mm(6.6),.03,.02,mm(3.2),SAT));add(g,k.cyl(mm(2.3),.07,LEV,{top:mm(2)}),-mm(2.6),0,.01);put('tcsw',25.5,g,{zoom:5});add(o(25.5),k.text('TC\nIN     OUT',{h:.085,color:dim}),0,mm(5.4),.055);
   [['tc','TC',12.5],['genlock','GENLOCK IN',-5.4],['test','TEST OUT',-23.3],['shut','SHUTTER',-41.4]].forEach(([id,t,h])=>{put(id,h,bncG(),{zoom:6});if(t!='TC')add(o(h+8.8),k.text(t,{h:.072,color:dim}),0,0,.055)});
   const v=plane([X(100.05),H(-47),Z(-74.25)],[-.707,0,-.707],[-.707,0,-.707].map((q,i)=>[-.707,0,-.707][i]));v.parent.remove(v)}
  {const o=plane([X(100.05),H(-46),Z(-74.25)],[.705,0,-.709],[-.709,0,-.705]);for(let i=0;i<6;i++)add(o,k.rbox(mm(9),mm(1),.012,mm(.5),HOLE,0),0,mm(6-i*2.6),.045)}
  /* SDI, HDMI and REMOTE block */
  vext([[121,-50],[122.3,-65,1],[142.4,-67.1,2],[144.9,-50.2]],-61,42,BODY,.04);
  {const r=(h,f)=>[[121,h,-50],[122.3,h,-50-15*f],[142.4,h,-50-17.1*f],[144.9,h,-50.2]];loft([r(41.6,.99),r(46,.86),r(49.4,.55),r(51.4,.1)],BODY,2)}
  loft([[-70.5,.45],[-68,.8],[-61,1],[-49,1],[-47.4,.94]].map(([h,f])=>[[121,h,-48],[123,h,-50-16*f],[150.4,h,-50-17.6*f],[156,h,-50-6*f],[158,h,-48]]),BODY);
  {const n=[.989,0,-.146],o=h=>plane([X(143.75),H(h),Z(-58.2)],[-.146,0,-.989],n);const g=k.port(mm(7.2),mm(15.6),DSIL);add(g,k.box(mm(1.8),mm(11.4),.03,BLK),0,0,.015);P('hdmi',add(o(38.1),g,0,0,.05),{zoom:6});
   [15.7,-2.3,-20.3,-38.3].forEach((h,i)=>{P('sdi',add(o(h),bncG(),0,0,.05),{zoom:8});Q(131.6,h,67.1,k.text('SDI OUT '+(i+1),{h:.062,color:dim})).rotation.y=-.1});Q(131.6,37,66.6,k.text('HDMI OUT',{h:.062,color:dim})).rotation.y=-.1;
   const r=new T.Group;r.add(k.ring(mm(7),mm(5.6),mm(4),DSIL));r.add(k.cyl(mm(5.6),.02,HOLE));r.add(k.cyl(mm(4.4),mm(2.4),BLK));for(let i=0;i<7;i++){const a=i*A/3.5+.4;add(r,k.cyl(mm(.45),.012,GOLD,{seg:10}),Math.cos(a)*mm(2.9),Math.sin(a)*mm(2.9),mm(2.4))}add(r,k.cyl(mm(.45),.012,GOLD,{seg:10}),0,0,mm(2.4));P('remote',add(plane([X(153),H(-58),Z(-60.6)],[-.6,0,-.8],[.8,0,-.6]),r,0,0,-.02),{zoom:6,n:[.7,.1,1]});Q(136,-55.4,67.9,k.text('REMOTE',{h:.072,color:dim}))}
  for(const h of[45,-47.3])Q(166.6,h,h>0?51.6:55.4,k.cyl(mm(3.6),.02,RUB)).rotation.x=h>0?-.6:0;
 }
 /* audio connector panel, detachable */
 wrap('audio',()=>{
  const W=(x0,x1,z,h0,h1)=>[[x0,h1,z],[x1,h1,z],[x1,h0,z],[x0,h0,z]];
  loft([W(22,91,-55.2,-73,-33.8),W(21.8,91.2,-79,-72.8,-34.4),W(21.9,91,-86,-66.6,-35),W(22.6,90.4,-88.4,-65.6,-36.4),W(23.6,89.4,-89,-64.6,-37.6)],BODY);
  for(const x of[28.8,85.4]){const p=[[x-6.8,-36],[x-6.8,-24],[x-4,-20,2],[x+4,-20,2],[x+6.8,-24],[x+6.8,-36]].map(([a,h])=>[X(a),H(h)]);const v=[-55.2,-58,-66].map((z,i)=>p.map(([a,h],j)=>[a,h-(j>0&&j<5?[0,0,mm(14)][i]*(j==2||j==3?1:.8):0),Z(z)]));const pos=[];const q=(...a)=>a.forEach(b=>pos.push(...b));for(let r=0;r<2;r++)for(let i=0;i<6;i++){const j=(i+1)%6;q(v[r][i],v[r][j],v[r+1][i]);q(v[r][j],v[r+1][j],v[r+1][i])}T.ShapeUtils.triangulateShape(p.map(a=>new T.Vector2(...a)),[]).forEach(t=>{q(...t.map(i=>v[1][i]))});add(sc,mesh(pos,[...Array(pos.length/3).keys()],BODY));add(plane([X(x),H(-28.4),Z(-62.2)],[-1,0,0],[0,.5,-.86]),screwH(4),0,0,.03)}
  const xl=()=>{const g=new T.Group;g.add(k.cyl(mm(13),.012,DARK));g.add(k.ring(mm(12.6),mm(10.4),.03,SAT));g.add(k.cyl(mm(10.2),.02,BLK));add(g,k.ring(mm(9.4),mm(8.4),.035,DSIL));for(let i=0;i<3;i++){const a=[A*.75,A*.25,-A/2][i];add(g,k.cyl(mm(1.3),.012,HOLE,{seg:18}),Math.cos(a)*mm(4.2),Math.sin(a)*mm(4.2)-mm(.6),.022);add(g,k.ring(mm(1.6),mm(1.2),.006,GOLD),Math.cos(a)*mm(4.2),Math.sin(a)*mm(4.2)-mm(.6),.022)}add(g,k.rbox(mm(10),mm(6.2),.09,mm(3),SIL,.02),0,mm(10.4),.02);return g};
  for(const x of[47.8,72.4])P('audioin',Q(x,-49.2,89.02,xl()),{zoom:7});
  for(const x of[44.8,69.4]){const g=new T.Group;g.add(k.rbox(mm(10.6),mm(5.6),.02,mm(1.4),SAT,.006));add(g,k.rbox(mm(8),mm(3.6),.008,mm(1.7),HOLE,0),0,0,.02);add(g,k.cyl(mm(1.7),mm(2.4),LEV),-mm(1.4),0,.02);const o=plane([X(x),H(-34.5),Z(-63.4)],[-1,0,0],[0,1,-.03]);P('audiosw',add(o,g,0,0,.03),{zoom:6,n:[0,-.8,.6]})}
  {const o=plane([X(21.75),H(-49.4),Z(-73.4)],[0,0,1],[-1,0,0]);add(o,k.frame(mm(29.6),mm(20.4),.02,.02,mm(1.6),SAT),mm(2),0,0);for(const z of[-77.5,-69.6]){const g=new T.Group;g.add(k.rbox(mm(5),mm(8.4),.02,mm(2.4),HOLE,0));g.add(k.frame(mm(5.8),mm(9.2),.04,.02,mm(2.8),SAT));add(g,k.cyl(mm(1.9),mm(2.2),LEV),0,mm(z<-70?.6:-.7),.02);P('p48',add(o,g,mm(z+73.4),0,.02),{zoom:5})}}
  Q(27,-36.6,89.5,k.box(mm(3),mm(1),.05,LEV));
 });

 /* ===== rear of the body, p. 13 ===== */
 {const R=(z,h,o,up=0)=>RP(z,h,169.95+up,o);
  for(const z of[42,-40.4])for(const h of[43,-64])R(z,h,screwH(4.8));
  for(const[z,h]of[[47.1,19.2],[47.1,-40.4],[-35.2,19.2],[-35.2,-40.4]]){const g=new T.Group;g.add(k.rbox(mm(6.8),mm(23),.012,.02,HOLE,0));g.add(k.frame(mm(7.6),mm(23.8),.02,.02,.03,SAT));add(g,k.box(mm(2.2),mm(22),.02,DARK),mm(1.4),0,.01);P('hooks',R(z,h,g),{zoom:7})}
  {const g=new T.Group;g.add(k.rbox(mm(22.8),mm(24.2),.012,mm(1),DARK,0));g.add(k.frame(mm(23.4),mm(24.8),.02,.02,mm(1.2),SAT));add(g,k.xlr(4,{r:mm(9),m:DSIL,male:1}),mm(1),0,.01);P('dcbody',R(31.7,18,g),{zoom:6})}
  {const g=new T.Group;g.add(k.rbox(mm(58.6),mm(14.4),.012,mm(.8),DARK,0));add(g,k.frame(mm(55),mm(7.6),.06,.035,.03,SAT),0,mm(1.8),0);add(g,k.rbox(mm(53),mm(5.8),.02,.01,HOLE,0),0,mm(1.8),.01);add(g,k.box(mm(47),mm(1.5),.05,LEV),0,mm(1.8),.01);P('ext',R(6.2,-52.2,g),{zoom:7})}}

 /* ===== top: air outlet, threads, hook ===== */
 {const g=new T.Group;g.add(k.rbox(mm(46),mm(49),.016,mm(2),HOLE,0));g.add(k.frame(mm(47),mm(50),.03,.03,mm(2.4),SAT));for(let i=0;i<8;i++){const b=k.box(mm(44.6),mm(3.6),.03,SAT);b.rotation.x=.45;add(g,b,0,mm(21-i*6),.03)}P('outlet',D(145,0,52.02,g),{zoom:8});
  const s=(x,z)=>D(x,z,52.02,screwH(4.4));for(const x of[12,156.7])for(const z of[-33,33])s(x,z);s(110.5,33);
  const t=new T.Group;for(const x of[44.4,119.4])for(const z of[-28.5,28.5])add(t,thread(mm(3)),-mm(z),-X(x),0);P('topholes',add(TG,t,0,0,H(52.02)),{zoom:10,at:[-mm(-28.5),-X(119.4),0]});
  /* the tape measure hook screws into a hole on either side */
  const h=new T.Group,c=(r0,r1,a,b,m=DSIL)=>add(h,k.cyl(mm(r0),mm(b-a),m,{top:mm(r1),seg:32}),0,0,mm(a));c(3.4,3.4,0,5.4,SAT);c(2.7,2.7,5.4,10.4);c(1.6,1.6,10.4,12.6);c(2.7,2.2,12.6,14.6);P('hook',D(16.6,-43.4,50.6,h),{zoom:6,n:[.9,.35,.3],at:[0,0,mm(10)]});D(16.6,43.4,51.4,thread(mm(2)))}

 /* ===== handle ===== */
 wrap('handle',()=>{
  const G=(...a)=>a.map(([x,y,r])=>[...S(x,y),r]),out=G([300,92,3],[1139,92,6],[1139,270,4],[1112,352,6],[1036,446,10],[966,480,2],[420,480,2],[366,452,10],[314,366,6],[300,316,4]),inn=G([356,214,1],[1066,214,1],[1066,266,4],[1052,306,4],[985,392,8],[922,425,8],[424,425,2],[404,410,4],[362,340,5],[356,316,3]);
  const o=slab(out,-13.2,13.2,HAN,.05,inn);for(const s of[1,-1]){const g=s>0?LF:RS,q=(x,h,a)=>s>0?L(x,h,13.25,a):Q(x,h,13.25,a);const[x,h]=S(791,136);q(x,h,k.rbox(mm(115.6),mm(8.4),.006,.03,DARK,0));const[a,b]=S(370,136);q(a,b,k.rbox(mm(17),mm(8),.006,.03,DARK,0))}
  P('handle',o,{zoom:10,at:[X(100),H(122),mm(26.4)]});
  const g=new T.Group;for(const x of[15.9,40.9,65.9,90.9,115.9])add(g,thread(mm(4.6)),0,-X(x),0);for(const x of[28.4,53.4,78.4,103.4])add(g,thread(mm(3)),0,-X(x),0);D(15.9,0,127.3,k.box(mm(22),mm(1),.01,HOLE));P('holes',add(TG,g,0,0,H(127.28)),{zoom:9,at:[0,-X(65.9),0]});
  vext([[12.7,-28,3],[24,-28,4],[32,-17.5,3],[92,-17.5,3],[97,-28,4],[108.8,-28,3],[108.8,28,3],[97,28,4],[92,17.5,3],[32,17.5,3],[24,28,4],[12.7,28,3]],52.1,56,HAN,.03);bx(12.4,109,-13.2,13.2,55,60.4,HAN,.02);for(const x of[19,102])for(const z of[-23.4,23.4])D(x,z,56.05,scr(mm(3.2),DARK));
  /* viewfinder shoe */
  {const g=new T.Group,c=S(0,170)[1];const q=add(LF,k.cyl(mm(12.2),mm(8),HAN),X(-9.4),H(112),0);q.rotation.y=-A/2;add(LF,(()=>{const r=k.cyl(mm(18.2),mm(17.8),HAN,{seg:64});r.rotation.y=-A/2;return r})(),X(-16.5),H(112),0);
   for(let i=0;i<4;i++){const a=i*A/2;F(Math.cos(a)*16.6,112+Math.sin(a)*16.6,-34.35,k.box(mm(i%2?8:2.4),mm(i%2?2.4:8),.02,DARK))}
   const p=new T.Group;p.add(k.rbox(mm(27.4),mm(24),mm(3),mm(.8),SAT,.02));for(const s of[-1,1]){add(p,k.rbox(mm(10.6),mm(18.6),.02,.02,HOLE,0),s*mm(7),0,mm(3));add(p,k.cyl(mm(3.4),mm(3),DSIL),s*mm(7),0,mm(3));add(p,k.box(mm(1.6),mm(24),mm(3.4),SAT),s*mm(13),0,mm(3))}add(p,k.box(mm(2),mm(24),mm(3.4),SAT),0,0,mm(3));P('vfshoe',F(0,113.3,-34.2,p),{zoom:7})}
 });

 /* ===== front ===== */
 for(const[z,h]of[[-40.2,-67.4],[24.6,-68.4]])F(z,h,-2.3,screwH(3.6));
 FF.add(tube([[-30,-73],[-18.6,-60.4],[-14,-57.9],[14,-57.9],[18.6,-60.4],[30,-72.6]].map(([z,h])=>[Z(z),H(h),-X(-2.3)]),.012,DARK));
 {const g=new T.Group;g.add(k.cyl(mm(14.4),mm(2.4),DARK));const w=new T.Group;w.add(k.cyl(mm(12.7),mm(10.4),SAT,{seg:60}));for(let i=0;i<48;i++){const a=i*A/24,b=k.box(mm(1),mm(1),mm(9.6),LEV);b.position.set(Math.cos(a)*mm(12.9),Math.sin(a)*mm(12.9),mm(5.2));b.rotation.z=a;w.add(b)}add(w,k.cyl(mm(11.6),mm(1),DSIL,{top:mm(10.6)}),0,0,mm(10.4));add(w,k.cyl(mm(8.4),.014,SIL),0,0,mm(11.4));add(g,w,0,0,mm(1.8));P('nd',F(39.6,-57.8,-2.2,g),{turn:1,zoom:7});tl(6.6,-58.6,'— ND FILTER',.066,dim,OP)}
 /* lens mount: fixed ring, turning lock ring with its lugs */
 /* The lever ring has three lobes that lean forward. p. 145 draws it in both positions: locked at 0, 90 and 180 degrees, open 45 degrees further, as on Sony's photo without the adaptor */
 const lobe=(a,sec,m)=>{const c=Math.cos(a),q=Math.sin(a),o=loft(sec.map(([r,x0,x1,w])=>[[x0,-w],[x0,w],[x1,w],[x1,-w]].map(([x,t])=>[x,r*q+t*c,r*c-t*q])),m,2);o.parent&&o.parent.remove(o);return o};
 {lathe([[-2.2,49],[-3.4,49],[-3.4,37.9],[-2.2,37.9]],DARK);
  const mk=t=>{const g=new T.Group,ring=lathe([[-3.2,38],[-3.2,46.6],[-3.8,47.4],[-12.4,47.4],[-13,46],[-13.4,43.6],[-19.8,43.2],[-20.6,42.4],[-20.6,38],[-3.2,38]],DSIL);sc.remove(ring);g.add(ring);const rb=new T.Group;ribs(rb,-8,8.4,47.6,120,.02,DSIL,.55);g.add(rb);for(const a of[0,90,180])g.add(lobe((a+t)*A/180,[[43,-13.6,-3.6,8],[47,-15.4,-4,7],[52,-19.2,-7,5],[57.6,-20.4,-11.6,3.6],[59,-20,-12.4,3]],DSIL));for(let i=0;i<4;i++){const a=(i*90+22+t)*A/180;const s=scr(mm(1.6),DSIL);s.position.set(X(-20.62),H(0)+Math.sin(a)*mm(40.3),Math.cos(a)*mm(40.3));s.rotation.y=-A/2;g.add(s)}sc.add(g);P('ring',g,{zoom:9,n:[-1,0,.35],at:[X(-12),H(33),Z(33)]})};
  wrap('pl',()=>mk(0));wrap('pl',()=>mk(45),true);
  const disc=(r,n=48)=>Array.from({length:n},(_,i)=>[Math.cos(i*A/24)*r,Math.sin(i*A/24)*r]),win=(a,b,c,d)=>[[-a,b,3],[a,b,3],[c,d,8],[c,-d,8],[a,-b,3],[-a,-b,3],[-c,-d,8],[-c,d,8]];
  fr(disc(37.7),3.6,4.5,M('#8c8f8e',.4,.75),0,FF);
  /* black plate around the sensor; it runs to the ring on the side of the contacts */
  fr([[-34,14],[-30,22.4],[-22,30],[-16,33.4],[-14,24.6,2],[18,24.6,6],[27.6,14,5],[27.6,-14,5],[18,-22.4,5],[8,-22.4],[4,-18.4,2],[-7,-18.4,2],[-10,-22.4],[-22,-29.6],[-30,-22.4],[-34,-14]],2,3.6,DARK,0,FF,win(15.6,13.6,21.4,5));
  P('sensor',fr(win(15,13,20.6,5),2.9,3.6,M('#27407c',.12,.5),.01),{zoom:6});
  for(const[z,h]of[[0,20.4],[20.4,14],[-19,-22.6],[13.6,-18.6],[-24,24.4]])F(z,h,1.98,scr(mm(2),DSIL));
  for(const h of[9,-9]){const c=new T.Group;c.add(k.rbox(mm(6),mm(13),.02,mm(1.4),BLK,0));for(let i=0;i<4;i++)for(const s of[-1,1])add(c,k.cyl(mm(.8),.02,GOLD,{seg:12}),s*mm(1.2),mm(-4+i*2.7),.02);P('contacts',F(-31.4,h,1.95,c),{zoom:6,n:[.35,0,1]})}
  {const g=new T.Group;sc.add(g);g.attach(lathe([[-12.4,37.9],[-13.6,37.4],[-13.6,36.6],[-12.4,36],[-1.4,36]],SIL));P('mount',g,{zoom:9,n:[-1,.1,.25],at:[X(-13.2),H(-26.2),Z(26.2)]})}}
 /* PL mount adaptor */
 wrap('pl',()=>{const PL=M('#3a3d40',.38,.5),g=new T.Group,b=lathe([[-13.8,31],[-21.2,31],[-21.2,42],[-28.6,42],[-29.4,40.6],[-31,40.6],[-31.6,42.4],[-39,42.4],[-43.4,42.2],[-43.4,37.4],[-41.6,36.6],[-41.6,33],[-40,32.6],[-24,27],[-13.8,27]],PL);sc.remove(b);g.add(b);
  sc.add(g);P('pl',g,{zoom:9,n:[-1,.15,.3],at:[X(-34),H(30),Z(30)]});
  const r=new T.Group,q=lathe([[-43.6,42.3],[-46,42],[-46,37.4],[-43.6,37.4]],DSIL);sc.remove(q);r.add(q);for(const a of[90,162,-18]){r.add(lobe(a*A/180,[[40,-45.6,-36.6,6.4],[43,-46,-37,5.6],[49,-50,-38.4,4],[53.6,-50,-42,2.8],[55,-49.4,-43.4,2.4]],PL))}sc.add(r);P('plring',r,{zoom:9,n:[-1,.15,.3],at:[X(-46),H(48),0]});
  for(const a of[90,0]){const t=a*A/180,c=new T.Group;c.add(k.rbox(mm(17),mm(4.6),.02,mm(1),BLK,0));for(let i=0;i<4;i++)add(c,k.cyl(mm(.8),.02,GOLD,{seg:12}),mm(-3.6+i*2.4),0,.02);c.rotation.z=t-A/2;P('plcontacts',F(Math.cos(t)*30,Math.sin(t)*30,-37,c),{zoom:6})}
  for(let i=0;i<6;i++){const t=(37+i*60-(i%2?8:0))*A/180;F(Math.cos(t)*39.6,Math.sin(t)*39.6,-46.02,scr(mm(1.8),DSIL))}});

 /* ===== battery adaptor, p. 16, 23, 145 ===== */
 wrap('adaptor',()=>{
  const o=[[55.2,-16],[55.2,40,8],[45,52.4,8],[-41,52.4,8],[-49,44,8],[-49,-62,10],[-41,-72,10],[42,-72,10],[55.2,-58,10]];fr(o,172.6,189.2,BODY,.06);fr(o.map(([z,h,r])=>[z*.96,h*.97,r]),169.9,172.8,DARK,0);
  fr([[44,40,6],[-38,40,6],[-38,-52,4],[44,-60,6]],189,191.6,BODY,.03);
  /* wing with the DC OUT connectors */
  vext([[172.4,54],[172.4,67.6,2],[178.4,68.6,2],[190.6,58],[189,52]],-50.6,-17,BODY,.05);
  {const n=[.68,0,.733],d=h=>plane([X(184.4),H(h),Z(63.5)],[.733,0,-.68],n);for(const h of[-26.5,-41.2]){const g=new T.Group;g.add(k.ring(mm(6),mm(4.6),mm(3),SAT));g.add(k.cyl(mm(4.6),.02,HOLE));g.add(k.cyl(mm(3.6),mm(2),BLK));for(let i=0;i<4;i++){const a=i*A/2+A/4;add(g,k.cyl(mm(.5),.012,GOLD,{seg:10}),Math.cos(a)*mm(1.9),Math.sin(a)*mm(1.9),mm(2))}P('dcout',add(d(h),g,0,0,.02),{zoom:6})}
   for(const h of[-20,-35])P('dclamp',RP(51.8,h,191.62,k.rbox(mm(2),mm(1.6),.03,.01,M('#4a1f1c',.4,.05),.004)),{zoom:5})}
  /* DC IN arm */
  vext([[172.6,-46],[172.6,-66,14],[184,-79.6,6],[204.8,-79.6,2],[204.8,-53.4,4],[190.4,-52,3],[189,-44]],-71.6,-47.4,BODY,.06);
  {const g=new T.Group;g.add(k.rbox(mm(24),mm(22),.02,mm(1.4),SAT,.004));add(g,k.xlr(4,{r:mm(9.2),m:DSIL,male:1}),0,0,.02);for(const s of[-1,1])add(g,scr(mm(1.7),DSIL),s*mm(9.8),-s*mm(8.6),.02);P('dcin',RP(-66.4,-59.5,204.85,g),{zoom:6})}
  /* eject lever */
  {const g=new T.Group;g.add(k.rbox(mm(24),mm(16),mm(2.4),mm(1.6),SAT,.03));for(let i=0;i<4;i++)add(g,k.box(mm(20),.012,.012,BLK),0,mm(-1-i*1.7),mm(2.4));add(g,k.text('△',{h:.07,color:dim}),0,mm(3),mm(2.4)+.006);P('eject2',D(178.4,8.4,52.4,g),{zoom:7})}
  /* V-shaped battery mount, its release lever and contacts */
  {const g=new T.Group,V=(a,b,d,m)=>k.plate([[-mm(a),mm(18.6)],[mm(a),mm(18.6)],[mm(b),-mm(18.6)],[-mm(b),-mm(18.6)]],mm(d),m,.02);for(const s of[-1,1])g.add(k.plate([[s*mm(21),mm(18.6)],[s*mm(9.4),mm(18.6)],[s*mm(6.6),-mm(18.6)],[s*mm(12),-mm(18.6)],[s*mm(21),-mm(8)]],mm(9.4),SAT,.03));g.add(V(20.4,12,4,DARK));P('vmount',RP(-2.6,9.4,191.6,g),{zoom:7});
   const l=new T.Group;l.add(k.rbox(mm(9),mm(13.6),mm(10),mm(2),SAT,.04));for(let i=0;i<3;i++)add(l,k.box(mm(6.6),.014,.012,BLK),0,mm(-3+i*3),mm(10));add(l,k.box(mm(24),mm(4),mm(2),DARK),mm(14),mm(1),mm(1));P('batrel',RP(51.6,21.4,188.4,l),{zoom:6});
   const c=new T.Group;c.add(k.rbox(mm(39),mm(13),mm(9.4),mm(1),SAT,.03));for(let i=0;i<5;i++)add(c,k.box(mm(1.2),mm(7),.02,GOLD),mm(-8+i*4),0,mm(9.4));add(RG,c,-Z(-1),H(-46),X(191.4));for(const z of[36,-31.6])RP(z,-9,191.6,k.rbox(mm(3.6),mm(15.6),mm(4.4),mm(1.6),SAT,.03))}});
 {const pq=k.group(sc);k.extra('adaptor',pq,true)}

 /* ===== underside, p. 145 ===== */
 {const G=plane([0,H(-73.03),0],[1,0,0],[0,-1,0]),U=(x,z,o,up=0)=>add(G,o,X(x),Z(z),up);
  for(const[x,z]of[[154.4,32.6],[154.4,-32.6],[16.3,0]])U(x,z,k.cyl(mm(5.4),mm(1.4),RUB));for(const z of[-33.7,33.7])U(11,z,scr(mm(2.5),DARK));
  const t=new T.Group;for(const x of[38.9,63.9,88.9]){add(t,thread(mm(4.7)),mm(x-63.9),0,0);add(t,k.ring(mm(7.4),mm(6.4),.02,DSIL),mm(x-63.9),0,0)}for(const x of[51.4,76.4,101.4])add(t,thread(mm(3)),mm(x-63.9),0,0);P('tripod',U(63.9,0,t),{zoom:9});
  for(const z of[22.6,-22.6])U(67.5,z,k.rbox(mm(44),mm(14.6),.012,.03,DARK,0));U(124.2,0,k.rbox(mm(34.4),mm(59.2),.01,.03,DARK,0));for(const z of[34.9,-34.9]){const g=k.rbox(mm(13.8),mm(6.2),.012,mm(1),HOLE,0);U(61.8,z,g);U(61.8,z,k.box(mm(13),mm(1.6),.02,SAT))}}
 build.set=f=>doors.forEach(d=>d(f));
}
build.on=(i,s)=>i=='rec'?!!s.rec:false;
/* sub display, as pictured on p. 17 */
build.scr=(x,w,h,s)=>{const r=!!(s&&s.rec),it=(s&&s.sub)||[['FPS','24FPS'],['Shutter','⊿180.0'],['Color Temp','3200K'],['Sensitivity','ISO  800'],['Gamma','S-Log2'],['MLUT','709(800%)']],u=1,BG='#1c1e20',R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a*u,b*u,c*u,d*u)},t=(q,a,b,z,c='#eceeee',al='left',b2=400,m)=>{x.fillStyle=c;x.font=b2+' '+z*u+'px Barlow, Arial, sans-serif';x.textAlign=al;x.textBaseline='middle';x.fillText(q,a*u,b*u,m?m*u:undefined)};
 x.save();x.scale(w/470,h/302);R(0,0,470,302,'#6e7275');for(let i=0;i<3;i++)for(const y of[1,228])R(1+i*156.4,y,155,73,BG);R(1,77,468,148,BG);
 it.forEach(([n,v],i)=>{const a=78+(i%3)*156.4,y=i<3?0:227;t(n,a,y+22,21,'#d5d8d9','center');t(v,a,y+53,31,'#f0962e','center',600,146)});
 x.fillStyle=r?'#e2343a':'#6b7072';x.beginPath();x.arc(20*u,104*u,8*u,0,7);x.fill();t(r?'Rec':'Stby',33,106,21);R(126,97,38,16,'#eceeee');for(let i=0;i<4;i++)R(130+i*8.4,100,6,10,'#1c1e20');t('320min',177,106,19);t('4096x2160',264,107,20);t('TCG',9,139,21);t('00:00:00:00',58,136,37,'#eceeee','left',400,192);t('23.98P',264,140,20);t('Reel: A001',16,170,19);t('Shot: C001',139,170,19);t('XAVC',264,171,20);
 [['AXS',12],['SxSA',137],['SxSB',262]].forEach(([n,a])=>{R(a,194,37,17,'#eceeee');t(n,a+20,203,12.5,'#111','center',600);t('60 min',a+48,203,18)});
 [[382,.7],[400,1],[432,.72],[450,.44]].forEach(([a,l],i)=>{for(let j=0;j<20;j++)R(a,90+j*5.4,11,3.6,1-j/20<=l?'#eceeee':'#565a5d');t(String(i+1),a+5.5,209,12,'#d5d8d9','center')});['0','10','20','30','40','∞'].forEach((q,i)=>t(q,421,96+i*20.6,12,'#d5d8d9','center'));x.restore()};
const url='https://www.adorama.com/col/productManuals/SOF52F55UPGK.pdf';
Guide({title:'Sony PMW-F55 and PMW-F5',maker:'Sony',intro:'Two Super 35 mm cinema camcorders in the same body. The PMW-F55 records 4K on its own card. The PMW-F5 needs a licence for that. Click any part to see what it does.',example:'timecode',
 manual:{name:'PMW-F5/F55 Operation Manual (PDF)',url,date:'Sony, document 4-588-305-13 (2), software 9.0',note:'Hosted by the dealer Adorama. One manual covers both models.'},
 door:{open:'Open the card and USB covers',close:'Close the covers',set:f=>build.set?.(f)},
 extras:[{id:'pl',n:'PL adaptor',on:true},{id:'handle',n:'Handle',on:true},{id:'audio',n:'Audio panel',on:true},{id:'adaptor',n:'Battery adaptor',on:true}],
 groups:[{id:'op',n:'Operator side',zoom:10},{id:'cards',n:'Cards and USB',zoom:8,open:1},{id:'lens',n:'Lens mount',zoom:9},{id:'conn',n:'Connector side',zoom:9},{id:'audio',n:'Audio panel',zoom:8},{id:'rear',n:'Battery and power',zoom:9},{id:'top',n:'Top and handle',zoom:10},{id:'base',n:'Underside',zoom:9}],
 views:{three:{n:'Overview',az:-38,el:18,d:15.5,t:[0,.05,0]},side:{n:'Operator side',az:0,el:4,d:14,t:[0,.3,0]},right:{n:'Connector side',az:180,el:4,d:14,t:[0,.3,0]},front:{n:'Front',az:-90,el:3,d:13,t:[-2,.3,0]},rear:{n:'Rear',az:135,el:12,d:14,t:[1,.3,0]},top:{n:'Top',az:0,el:80,d:14,t:[0,1,0]},under:{n:'Underside',az:0,el:-70,d:14,t:[0,-1,0]}},
 center:[0,0,0],floor:-3.2,dist:14,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with ISO, gain or EI',say:'raise gain, lower gain, less gain, more gain, iso, exposure index, too dark, noisy, versterking, sensitivity',steps:['Press CAMERA on the side.','Press item button 4 (Sensitivity, Gain or Exposure Index).','Turn the dial to a value and press it.','In Cine EI mode, EI does not change the recording. It changes only a picture with a monitor look.'],c:['fn','item','dial'],go:'act:gain',p:[43,54,72]},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht, nd filter',steps:['Pull the ND FILTER switch out.','Turn it. 0.9 lets 1/8 of the light through and 1.8 lets 1/64 through.'],c:['nd'],go:'act:nd',p:11},
 {n:'Change the shutter speed or angle',say:'motion blur, flicker, banding, shutter angle, sluitertijd',steps:['Press CAMERA.','Press item button 2 (Shutter).','Turn the dial to a value and press it.','Mode under Shutter in the Camera menu chooses between speed and angle.'],c:['fn','item','dial'],go:'act:shutter',p:[43,54,75]},
 {n:'Record in slow motion',say:'slow motion, high frame rate, 120 frames, 180 frames, fps, vertraagd, quick motion',steps:['Press CAMERA.','Press item button 1 (FPS).','Choose 4K 1-60FPS or 2K Over60, then the frame rate.','No sound is recorded. More than 60 frames uses the 2K modes of the sensor.'],c:['fn','item','dial'],go:'act:fps',p:[45,54,76]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans, white paper, tint',steps:['Set Shooting Mode to Custom.','Press CAMERA, item button 3 (Color Temp), and choose Memory A or Memory B.','Fill the picture with a white card in the light of your scene.','Press CAMERA again and item button 2 (Auto White), then Execute.'],c:['fn','item','dial'],go:'act:autow',p:[43,55,70,71]},
 {n:'Set the white balance by number',say:'kelvin, 3200, 5600, 5500, daylight, tungsten, kleurtemperatuur',steps:['Press CAMERA.','Press item button 3 (Color Temp).','Choose 3200K, 4300K or 5500K.','For another value, use Memory A or B and Color Temp. in the Camera menu.'],c:['fn','item','dial'],go:'act:wb',p:[43,54,70]},
 {n:'Change the look on the monitor',say:'lut, mlut, 709, log, flat picture, grey picture, kleuren',steps:['Set Shooting Mode to Cine EI.','Press CAMERA and then item button 6 (MLUT). Choose a look.','Press CAMERA again. Item buttons 4 and 5 turn the look on or off for Sub&HDMI and the viewfinder.'],c:['fn','item','dial'],go:'act:qmlut',p:[17,54,55,89]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid, agc',steps:['Press AU/TC.','Press item button 2 (CH1 Input) and choose Manual.','Turn the dial to the level you want and press it.','Item button 5 does the same for channel 2.'],c:['fn','item','dial'],go:'act:audio',p:[44,56,86]},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Check that the microphone needs 48 V.','Plug it into AUDIO IN.','Set the AUDIO IN switch to MIC.','Set the MIC switch to +48V.'],c:['audioin','audiosw','p48'],p:15},
 {n:'Hear the sound in headphones',say:'no sound, headphone volume, monitor level, speaker, koptelefoon',steps:['Connect the headphones. The speaker goes quiet.','Press AU/TC twice.','Item button 3 chooses the channels and item button 5 the level.'],c:['phones','fn','item'],go:'act:mon',p:[41,56,86]},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT or HDMI OUT.','Press OPTION, then item button 2 (Monitoring).','Choose a format for that output.','OSD in the same category turns the text on that output on or off.'],c:['sdi','hdmi','option'],go:'act:monitoring',p:[60,112,119]},
 {n:'Start an external recorder together with the camcorder',say:'rec trigger, record trigger, atomos, sync recording',steps:['Connect the recorder to SDI OUT.','Set SDI Rec Control in the Recording menu to HD SDI Remote I/F or Parallel Rec.','Parallel Rec works only with SDI OUT 1 and 2.'],c:['sdi'],go:G('SDI Rec Control','Setting'),p:[98,112]},
 {n:'Give several cameras the same timecode',say:'timecode in, sync, multicam, jam sync, genlock',steps:['Set Mode under Timecode to Preset and Run to Free Run.','Set the TC IN/OUT switch to IN.','Connect the reference signal to GENLOCK IN and the timecode to TC.','Wait about 10 seconds. Ext-Lk is on the screen.'],c:['tcsw','tc','genlock'],go:'act:tc',p:115},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Press OPTION, then item button 4 (Media).','Choose Format SxS(A) or Format SxS(B).','Choose Execute. This erases everything on the card.'],c:['option','item','sxs'],go:'act:qformat',p:[30,62]},
 {n:'Attach a PL lens',say:'change lens, mount lens, lens wisselen, remove lens',steps:['Turn the camcorder off.','Turn the PL mount lever counterclockwise and take off the cover.','Fit the notch in the lens on the pin at the upper right.','Hold the lens and turn the lever clockwise. Do not turn the lens.','Check Lens Interface in the Camera menu.'],c:['plring','pl'],go:G('Lens Interface','Setting'),p:[25,78]},
 {n:'Fix a zoom lens that loses focus when you zoom',say:'back focus, flange, blurry wide, soft, onscherp',steps:['Use a 7/64 inch hex key on the flange focal length screw.','Turn slowly. Left makes the distance longer, right makes it shorter.','Stop after about 7 turns, or when it no longer changes.'],c:['flange'],p:26}],
 menus:{frame:'menu.html',title:'Displays and menus',intro:'A working copy of the sub display, the quick menu and the setup menu, so you can practise before you touch a real one. Choose the PMW-F55 or the PMW-F5 first. It has all the setup menus with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'Drawn from Sony\'s dimension drawing on page 145 and the parts drawings on pages 11 to 16. The colours come from product photos. No maker logos are shown. Both models have the same body.',
 unsure:['The surface inside the card compartment and behind the battery.','How deep the card slots and connectors are, and the contacts inside them.','The inside of the FZ mount. The manual has no size drawing of it.','The colours of the lamps while they are off.','The colours and surface of the underside.'],
 gaps:['The viewfinder, a lens, a battery, the build-up kit CBK-55BK and the AXS recorders are options and not on the model.','The hinges of the covers are simplified. The manual shows the covers open, but not how the hinges work.','The manual does not draw the setup menu or the status screens. The simulator shows those as plain lists.','The manual draws only the FPS list on the sub display and two of the six quick menu categories. The others use the same layout.','For ISO, the manual gives only the lowest and highest value. The steps between follow its list of exposure index values.','This is the manual for software 9.0. Functions that came later are not in this guide.']});
}
