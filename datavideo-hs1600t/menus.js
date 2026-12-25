/* HS-1600T: every line of the on-screen menus and every button. Shared by device.js (setting list) and sim.js (working copy).
   Rows, choices and factory values follow the tables in chapters 3 and 4 of the manual, edition E11 (pages 24 to 37).
   cell: l = label, k = num | list | act | info, d = factory value (or a start value of this copy when own is set), u = unit, r = range, cam = one value per camera */
const SM=(()=>{
const SRC=['Black','Input 1','Input 2','Input 3','Input 4','Background','Color Bar'],COL=['White','Yellow','Cyan','Green','Magenta','Red','Blue','Black'],SIZE=['OFF','Small','Middle','Large'],USERS=[1,2,3,4,5,6].map(i=>'User '+i),MV=['1080p/60','1080p/59.94','1080p/50','1080p/30','1080p/25','1080i/60','1080i/59.94','1080i/50','720p/60','720p/59.94','720p/50'],CAMS=['PTC-150T-01','PTC-150T-02','PTC-150T-03'];
const row=(n,c)=>[n,[{...c,n}]],num=(n,id,d,r,u,what,p,x={})=>row(n,{l:'',id,k:'num',d,r,u,what,p,...x}),list=(n,id,d,v,what,p,x={})=>row(n,{l:'',id,k:'list',d,v,what,p,...x}),act=(n,l,id,what,p,x={})=>[n,[{l,id,k:'act',what,p,n,...x}]],info=(n,l,id,what,p,x={})=>[n,[{l,id,k:'info',what,p,n,...x}]];
const O={own:1},C={cam:1,own:1},hdmi=' Input 4 is the HDMI input.';
const M=[
{id:'start',n:'Start',p:24,rows:[
 list('Transition Type','tr','MIX',['MIX','WIPE'],'The kind of transition. The same as the MIX and WIPE buttons.',24,{k2:'dissolve overgang'}),
 num('Transition Speed','me',60,[1,200],' frames','How long the AUTO button takes. 60 frames is 1 second with a progressive picture and 2 seconds with an interlaced one.',[24,25],{k2:'transition time duration auto overgang tijd sneller langzamer'}),
 list('WIPE Effect','wn','1. Horizontal',['1. Horizontal','2. Vertical','3. Center'],'The shape of the wipe. The first two also have a button. Center can only be chosen here.',[14,24,25],{k2:'pattern overgang'}),
 list('WIPE Border Size','ww','Small',SIZE,'How thick the border along the wipe is. OFF turns it off.',[24,25],{k2:'edge rand'}),
 list('WIPE Border Color','wc','Red',COL,'The colour of the border along the wipe.',[24,25]),
 list('BKG Color','bc','White',COL,'The plain colour behind the BKG button.',[16,24,25],{k2:'background matte achtergrond'})]},
{id:'pip',n:'PIP/Split',p:[25,26],rows:[
 list('PIP Source','p.src','Input 2',SRC,'The source of the small picture.'+hdmi+' There is a quick way with the buttons too: page 15 says to hold PIP PVW and press a button on the PREVIEW row, page 26 says PIP PGM and the PROGRAM row.',[15,25,26],{k2:'picture in picture klein beeld'}),
 num('PIP Size','p.z',30,[1,100],'%','How large the small picture is. 50% is half the size, 100% covers the whole picture.',26,{k2:'bigger smaller groter kleiner'}),
 num('Position X','p.x',20,[-50,50],'%','Moves the small picture to the left or the right.',[26,27],{k2:'move picture in picture'}),
 num('Position Y','p.y',10,[-50,50],'%','Moves the small picture up or down.',[26,27],{k2:'move picture in picture'}),
 list('Split Source','s.src','Input 2',SRC,'The picture on the left when the screen is split in two. The manual calls it the program view. On the right is the source of the small picture.'+hdmi,[16,26,27],{k2:'side by side two pictures naast elkaar'}),
 list('Border Size','pw','Small',SIZE,'How thick the border of the small picture is. OFF turns it off.',[26,27],{k2:'frame rand'}),
 list('Border Color','pc','Red',COL,'The colour of the border of the small picture.',[26,27])]},
{id:'crop',n:'PIP Crop',p:[27,28],rows:[
 num('Size','pc.a',0,[0,100],'%','Crops all four sides of the small picture at the same time.',[27,28],{k2:'cut edges afsnijden'}),
 num('Left','pc.l',0,[0,100],'%','Moves the left side of the small picture.',[27,28]),num('Right','pc.r',0,[0,100],'%','Moves the right side.',[27,28]),num('Top','pc.t',0,[0,100],'%','Moves the top.',[27,28]),num('Bottom','pc.b',0,[0,100],'%','Moves the bottom.',28)]},
{id:'key',n:'Lumakey',p:28,rows:[
 list('Lumakey Source','k.src','Input 2',SRC,'The source of the logo or title.'+hdmi+' You can also hold LUMA KEY PVW and press a button on the PREVIEW row.',[15,28],{k2:'logo title titel beeldmerk'}),
 list('Mode','k.m','Black',['Black','White'],'Black: the background of the logo is black. White: the background is white.',28,{k2:'logo background'}),
 num('Cleanup Level','k.c',20,[0,100],'','Fine-tunes the key. For a logo on pure black the manual advises 10.',[28,38],{k2:'clip gain edges'}),
 num('Transparency','k.t',64,[0,64],'','How solid the logo is. 64 is solid, a lower number makes it partly see-through.',[28,29,38],{k2:'opacity see through doorzichtig'})]},
{id:'audio',n:'Audio',p:29,rows:[
 list('Mute','am','OFF',['OFF','ON'],'Turns the sound inside the HDMI input on or off. From the factory Mute is off, so you hear it.',29,{k2:'no sound geen geluid dempen'}),
 list('HDMI Input','ar','Follow',['Input 1','Input 2','Input 3','Input 4','Follow'],'Choose one input, or Follow: then you hear the sound of the picture that is on air.',29,{k2:'audio follow video geluid volgt beeld embedded'}),
 list('HDMI Group','ag','Channel 1/2',['Channel 1/2','Channel 3/4','Channel 5/6','Channel 7/8'],'Which pair of sound channels is taken from the input.',29),
 list('Level','al','Auto',['Auto','SMPTE','EBU'],'The sound level standard. Auto takes EBU with 50 Hz video, and SMPTE with 59.94 or 60 Hz.',29,{k2:'reference level'}),
 list('Tally Mode','ty','Normal',['Normal','Audio Mixer'],'Normal: red for every source in the program picture, also small pictures and keys, and for the next source during a transition. Audio Mixer: red only for the source on the PROGRAM row; the light changes after the transition.',[29,30],{k2:'camera light red lamp'})]},
{id:'mem',n:'User Mems',p:30,rows:[
 list('Load Memory','m1','User 1',USERS,'The memory that you want to bring back. USER 1 to 3 have a button; with SHIFT these buttons are 4 to 6.',30,{...O,k2:'recall preset scene'}),act('','Load','mload','Brings back the settings from the chosen memory.',30,{n:'Load',k2:'recall preset laden'}),
 list('Save Memory','m2','User 1',USERS,'The memory to save in.',30,{...O,k2:'store preset'}),act('','Save','msave','Stores the present settings in the chosen memory, also those of the small picture and the key.',[14,30],{n:'Save',k2:'store preset opslaan bewaren'}),
 act('Factory Default','Reset','fd','Puts everything back to the factory settings. It starts 2 to 3 seconds after you select it.',30,{k2:'factory reset fabrieksinstellingen'})]},
{id:'setup',n:'Setup',p:[30,31],rows:[
 list('PGM Out Res.','ro','1080p/60',[...MV,'576i','480i'],'The format of the program output. Use the same format as the inputs. Choose Save Setup after it.',[30,31],{...O,k2:'format resolution frame rate resolutie'}),
 list('MV Out Res.','rm','1080p/60',MV,'The format of the multiview. It works at once. When the monitor cannot show it, turn the switcher off and on: it goes back to the format of the last Save Setup.',[31,32],{...O,k2:'black screen monitor no menu zwart beeld'}),
 list('Output Format','rf','RGB',['RGB','YUV444','YUV422'],'The way the colours of the video output are coded.',[31,32],{...O,k2:'color encoding kleur'}),
 act('Save Setup','Save','ss','Keeps the present setup.',[31,32],{k2:'store resolution'}),
 list('Language','la','English',['English','Simplified Chinese','Traditional Chinese'],'The language of the menu.',[31,32],{...O,k2:'taal'}),
 info('MB Software','Version','sv','Shows the version number of the main board (MB).',[31,32,83]),
 info('KBD Software','Version','sk','Shows the version number of the keyboard (KBD).',[31,32,83])]},
{id:'camera',n:'Camera',p:[32,33],rows:[
 list('Camera CH. Setup','cs','Yes',['Yes','No'],'Turns the setup of the cameras on or off.',[32,33],O),
 list('Camera','cam','PTC-150T-01',CAMS,'The camera that the lines below are for. On the switcher these are three separate lines in the menu.',[32,33],{...O,k2:'ptz camera choose'}),
 info('Camera Info','Vendor ID, versions','ci','Shows the Vendor ID and the versions of the camera: MB, FPGA, Motor and DVIP. The manual gives no example.',[32,33]),
 list('Video Format','c.f','1080i/60',['1080i/60','1080i/50','1080p/29.97','1080p/25','720p/59.94','720p/50','1080p/59.94','1080p/50'],'The format of the picture that this camera sends.',[32,33],{...C,k2:'camera resolution frame rate'}),
 list('Mirror Mode','c.m','Off',['Off','V','H','H+V'],'Mirrors the picture of this camera. V: upside down. H: left and right. H+V: both.',33,{...C,k2:'flip upside down ceiling mirror spiegelen ondersteboven'}),
 list('Joystick Pan','c.p','Normal',['Normal','Reverse'],'Reverse: the camera turns the other way when you move the joystick left or right.',33,{...C,k2:'reverse wrong direction omgekeerd'}),
 list('Joystick Tilt','c.t','Normal',['Normal','Reverse'],'Reverse: the camera tilts the other way when you move the joystick up or down.',33,{...C,k2:'reverse wrong direction omgekeerd'}),
 num('Memory Speed','c.s',9,[1,18],'','The pan and tilt speed, says page 33.',33,{...C,k2:'preset speed slow fast snelheid'}),
 list('Power','c.o','On',['On','Standby'],'On starts the camera. Standby puts it to sleep.',[33,34],{...C,k2:'camera on off aan uit'}),
 num('R-Gain','c.r',128,[0,255],'','More or less red in the picture of this camera.',[33,34],{...C,k2:'red white balance color rood kleur'}),
 num('B-Gain','c.b',128,[0,255],'','More or less blue in the picture of this camera.',[33,34],{...C,k2:'blue white balance color blauw kleur'}),
 list('Tally LED','c.l','Off',['Off','Red','Green'],'Turns the light on the camera off, red or green.',[33,34],{...C,k2:'camera light lamp'})]},
{id:'mon',n:'Monitor menu',p:[35,36],mon:1,rows:[
 ...['BRIGHTNESS','CONTRAST','SHARPNESS','SATURATION','TINT','BACKLIGHT'].map((t,i)=>num(t,'za'+i,50,[0,100],'',['How bright the built-in monitor is.','The contrast of the built-in monitor.','How sharp the built-in monitor looks.','The colour strength of the built-in monitor.','The colour balance of the built-in monitor.','The strength of the light behind the screen.'][i]+' In MAIN ADJUST.',[35,36],{...O,k2:i?undefined:'screen too dark helderheid scherm'})),
 list('NR','za6','OFF',['HIGH','MID','LOW','OFF'],'Noise reduction. In MAIN ADJUST.',35,O),list('DLC','za7','DISABLE',['ENABLE','DISABLE'],'In MAIN ADJUST. The manual does not explain it.',35,O),num('VOLUME','za8',50,[0,100],'','The volume of the monitor. In MAIN ADJUST.',35,{...O,k2:'speaker luidspreker'}),
 list('COLOR','zb0','6500',['6500','9300','7500','USER COLOR'],'The colour of white on the screen: 6500 is warmer, 9300 is bluer. USER COLOR uses the next three lines.',[35,36],{...O,k2:'color temperature kleurtemperatuur'}),
 ...['RED','GREEN','BLUE'].map((t,i)=>num(t,'zb'+(i+1),50,[0,100],'','Works with USER COLOR.',35,O)),
 list('SCAN SETTING','zc0','UNDER SCAN',['UNDER SCAN','OVER SCAN'],'Under scan shows the whole picture, over scan cuts off the edges.',35,O),
 info('INFORMATION','1920X1080I, 33.7KHZ, 60.0HZ, VER. 0.11','zd0','Shows the line frequency, the frame frequency, the resolution and the version. The values are the ones in the manual.',[35,36]),
 list('LANGUAGE','ze0','English',['English','Francis','Deutsch','Español','Italiano','Dutch','Português','Russian'],'The language of the monitor menu. English is the factory setting.',35,{k2:'taal'}),
 num('OSD TIMEOUT','zf0',5,[5,120],' SEC','How long the monitor menu stays on the screen. In SPECIAL FUNCTION.',[36,37],O),
 list('FRAME RATIO','zf1','OFF',['90','80','OFF'],'A frame mark at 80 or 90 percent of the picture. In SPECIAL FUNCTION.',[36,37],{...O,k2:'safe area'}),
 list('4:3 MARK LINE','zf2','OFF',['ON','OFF'],'Lines that show the 4:3 part of the picture. In SPECIAL FUNCTION.',[36,37],O),
 list('CENTRAL MARK','zf3','OFF',['ON','OFF'],'A mark in the middle of the picture. In SPECIAL FUNCTION.',[36,37],O),
 list('CINEMA ZONE MARK','zf4','OFF',['ON','OFF'],'Marks for the cinema shape. In SPECIAL FUNCTION.',[36,37],O),
 list('AUDIO CHANNEL L','zf5','1',['1','2','3','4'],'The sound channel for the left side. In SPECIAL FUNCTION. A note says that channels 3 and 4 work only with program.',[36,37],O),
 list('AUDIO CHANNEL R','zf6','2',['1','2','3','4'],'The sound channel for the right side. In SPECIAL FUNCTION. A note says that channels 3 and 4 work only with program.',[36,37],O),
 act('FACTORY RESET','Reset','mreset','Brings the monitor back to its factory settings after a few seconds.',37)]}
];
/* buttons: [name, text, pages] */
const B={menu:['MENU','Opens the menu on the built-in monitor. Press it again to leave the menu.',14],arrows:['Arrow buttons','Move through the menu and change numbers. Hold one to change a number faster.',[14,25,27]],enter:['ENTER','Selects an option.',14],
reset:['RESET','In the left column of the menu it resets all items of that menu to the factory values. On a line it resets only that line.',14],
user:['USER 1 to USER 3','Load a memory with one press, also the settings of the small picture and the key. With SHIFT they are memory 4 to 6.',[14,30]],
shift:['SHIFT','Makes USER 1 to 3 work as USER 4 to 6.',[14,30]],
w1:['Horizontal wipe','Chooses the horizontal wipe. White is the picture on air, black the one that comes in.',14],w2:['Vertical wipe','Chooses the vertical wipe. White is the picture on air, black the one that comes in.',14],rev:['REV','Runs the wipe in the other direction.',14],
mix:['MIX','One picture blends into the other. It turns WIPE off.',15],wipe:['WIPE','Uses the chosen wipe for the next transition.',15],
split:['SPLIT','Splits the program picture in two: the split source on the left, the source of the small picture on the right. Turn the small picture on first.',16],
ppg:['PIP PGM','Shows the small picture on the program output after a transition.',15],ppv:['PIP PVW','The small picture comes in with the next transition. Hold it, then press a button on the PREVIEW row to choose its source; that button flashes.',15],
kpg:['LUMA KEY PGM','Shows the logo or title on the program output.',15],kpv:['LUMA KEY PVW','The logo or title comes in with the next transition. Hold it, then press a button on the PREVIEW row to choose its source; that button flashes.',15],
p:['PROGRAM row','Chooses the picture that is on air. BLK is black, BKG is the plain colour.',[16,17]],q:['PREVIEW row','Chooses the picture that comes next. BLK is black, BKG is the plain colour.',17],
cut:['CUT','Changes preview and program places at once.',16],auto:['AUTO','Makes the transition by itself, with the chosen effect and speed.',16],tbar:['T-bar','Makes the transition by hand, at your own speed. The buttons do not work while the T-bar is halfway.',16],
ch:['CH A, CH B and CH C','Choose the camera that you control. The button of that camera lights up.',18],pre:['Camera presets 1 to 4','Each camera has four buttons. A button brings the camera back to a stored position. The button lights up.',18],sto:['STR','Turns store mode on. Then press a preset button to store the present position of the camera there. Press STR again to leave store mode.',18],
cm:['MENU (camera)','Opens the menu of the connected camera on the screen. Move through it with the joystick and choose with ENTER. Pressing MENU again does not close it: choose ESCAPE.',21],ce:['ENTER (camera)','Chooses a line in the menu of the camera.',21],
mf:['MANUAL (focus)','Lit: you focus with the FOCUS knob. Off: the camera focuses by itself.',19],fo:['FOCUS','Focuses the chosen camera. Press MANUAL above it first.',19],mi:['MANUAL (iris)','Lit: you set the brightness with the IRIS knob. Off: the camera does it by itself.',19],ir:['IRIS','Sets how much light the chosen camera takes in. Press MANUAL above it first.',19],
pa:['PUSH AUTO','Sets the white balance once. Zoom in on white paper first, and then press it. Wait 5 to 6 seconds after it with a PTC-140T. The setting is lost when the power goes off.',[19,20,88]],mwb:['MWB','Turns on manual white balance.',20],atw:['ATW','Turns on automatic white balance.',20],
sp:['SPEED: FAST, MIDDLE and SLOW','Choose how fast the camera moves.',20],joy:['Joystick','Turns the chosen camera: left and right to pan, up and down to tilt. It does not work while LOCK is lit.',20],zo:['Zoom knob','Turn it to the right to zoom in, or to the left to zoom out. It does not work while LOCK is lit.',20],lock:['LOCK','Locks the joystick and the zoom knob, so nobody moves a camera by accident. Press it again to unlock.',20],
rec:['RECORD','Hold it for about 2 seconds to start or stop recording on the SD card. White: ready. Flashing red: busy. Red: recording.',[73,74,76]],str:['STREAM','Hold it for about 2 seconds to start or stop streaming. White: ready. Flashing red: busy. Red: streaming.',[73,74,76]],rs:['RECORD+STREAM','Hold it for about 2 seconds to start or stop recording and streaming together. White: ready. Flashing red: busy. Red: both are running.',77],br:['BITRATE','Changes the data rate of the stream: H, M or L. Hold RECORD, STREAM or RECORD+STREAM until it flashes red. Keep holding it and press BITRATE. The factory setting is M.',[23,77]],
rsm:['RECORD and STREAM together','Hold both for 3 to 10 seconds to go to the next mode: record and stream, stream only, record only. More than 10 seconds brings back the factory settings of the streaming part.',[75,78,79]],
mtest:['BLUE and PTN (monitor)','BLUE shows only the blue part of the picture. PTN shows colour bars; press it again to go back.',21],mview:['ZOOM and ASPECT (monitor)','ZOOM enlarges the picture 1, 2, 4 or 8 times. ASPECT switches between 16:9 and 4:3.',22],mnav:['MENU, UP, DOWN and ENTER (monitor)','Open the menu of the monitor and move through it. This is a different menu than that of the switcher.',[22,36]],mvol:['MUTE, VOL- and VOL+ (monitor)','Set the volume of the loudspeakers or headphones, or mute them.',22],mpwr:['PWR (monitor)','Turns the built-in monitor on or off.',21]};
const own=i=>B[i]?i:/^[pq]\d$/.test(i)?i[0]:/^u\d$/.test(i)?'user':/^(up|dn|lt|rt)$/.test(i)?'arrows':/^ch[abc]$/.test(i)?'ch':/^[abc][1-4]$/.test(i)?'pre':/^s[fms]$/.test(i)?'sp':/^j[udlr]$/.test(i)?'joy':/^z[io]$/.test(i)?'zo':/^m(blue|ptn)$/.test(i)?'mtest':/^m(zoom|aspect)$/.test(i)?'mview':/^m(up|down|menu|enter)$/.test(i)?'mnav':/^m(vd|vu|mute)$/.test(i)?'mvol':null;
return {M,B,own,SRC,COL,SIZE,CAMS,halfPage:16,baud:38400,unity:.603,tone:-8,rec:1,wait:' Wait 5 to 6 seconds before you press something else, if it is a PTC-140T.',pdf:'http://resource.datavideo.com/Instruction_Manuals/HS-1600T_E11_A4_EN.pdf'};
})();
