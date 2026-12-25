/* SE-500MU: every line of the menu window and every button of the two control programs. Shared by device.js (setting list) and sim.js (working copy).
   Names and order follow the pictures in the manual, choices and factory values its tables (printed pages 20 to 37).
   k = sel | num | btn | info | ip, d = factory value; own: the manual gives no factory value, the start value is the one in its picture. m = only in the program with camera control */
const SM=(()=>{
const SRC=['Black','Input 1','Input 2','Input 3','Input 4','Background','Color Bar'],COL=['White','Yellow','Cyan','Green','Magenta','Red','Blue','Black'],SIZE=['Off','Small','Middle','Large'],USERS=[1,2,3,4,5,6].map(i=>'User '+i),RES=['1080p/60','1080p/59.94','1080p/50','1080i/60','1080i/59.94','1080i/50','720p/60','720p/59.94','720p/50'];
const sel=(l,id,d,v,what,p,x={})=>({l,id,k:'sel',d,v,what,p,...x}),num=(l,id,d,r,u,what,p,x={})=>({l,id,k:'num',d,r,u,what,p,...x}),btn=(l,t,id,what,p,x={})=>({l,t,id,k:'btn',what,p,...x}),info=(l,id,d,what,p)=>({l,id,k:'info',d,what,p}),ip=(l,id,d,what,p)=>({l,id,k:'ip',d,what,p,own:1});
const M=[
{id:'start',n:'Start',p:20,reset:1,c:[
 sel('Transition Type','tr','Mix',['Mix','Wipe'],'The kind of transition. The same as the MIX and WIPE buttons.',[20,21],{k2:'dissolve overgang'}),
 num('Transition Speed','me',60,[1,200],'frames','How long the AUTO button takes, in frames. How many seconds that is depends on the format of the program output.',[20,21],{k2:'transition time duration auto overgang tijd sneller langzamer'}),
 sel('Wipe Effect','wn','Left Right',['Left Right','Top Bottom','Center'],'The shape of the wipe. Center can only be chosen here.',[12,20,21],{k2:'pattern overgang'}),
 sel('Wipe Transition','rev','Normal',['Normal','Reverse'],'The direction of the wipe. The same as the REV button.',[20,21],{k2:'other direction omdraaien'}),
 sel('Wipe Border Size','ww','Small',SIZE,'How thick the border along the wipe is. Off turns it off.',[20,21],{k2:'edge rand'}),
 sel('Wipe Border Color','wc','Red',COL,'The colour of the border along the wipe.',[21,22]),
 sel('BKG Color','bc','White',COL,'The plain colour behind the BKG button.',[21,22],{k2:'background matte achtergrond'})]},
{id:'pip',n:'PIP Split',p:22,reset:1,c:[
 sel('PIP Source','p.src','Input 2',SRC,'The source of the small picture. The SOURCE button does the same.',[13,23],{k2:'picture in picture klein beeld'}),
 num('PIP SIZE','p.z',30,[1,100],'%','How large the small picture is. 50% is half the size, 100% covers the whole picture.',23,{k2:'bigger smaller groter kleiner'}),
 num('Position X','p.x',20,[-50,50],'%','Moves the small picture to the left or the right.',[23,24],{k2:'move picture in picture'}),
 num('Position Y','p.y',10,[-50,50],'%','Moves the small picture up or down.',[23,24],{k2:'move picture in picture'}),
 sel('Split Source','s.src','Input 2',SRC,'The picture on the left when the screen is split in two. The source of the small picture is on the right.',[13,23,24],{k2:'side by side two pictures naast elkaar'}),
 sel('Border Size','pw','Small',SIZE,'How thick the border of the small picture is. Off turns it off.',[23,24],{k2:'frame rand'}),
 sel('Border Color','pc','Red',COL,'The colour of the border of the small picture.',[23,24])]},
{id:'crop',n:'PIP Crop',p:25,reset:1,c:[num('Size','pc.a',0,[0,100],'%','Crops all four sides of the small picture at the same time.',25,{k2:'cut edges afsnijden'}),num('Left','pc.l',0,[0,100],'%','Moves the left side of the small picture.',25),num('Right','pc.r',0,[0,100],'%','Moves the right side.',25),num('Top','pc.t',0,[0,100],'%','Moves the top.',25),num('Bottom','pc.b',0,[0,100],'%','Moves the bottom.',25)]},
{id:'key',n:'LumaKey',p:26,reset:1,c:[
 sel('Lumakey Source','k.src','Input 2',SRC,'The source of the logo or title. The SOURCE button does the same.',[13,26],{k2:'logo title titel beeldmerk'}),
 sel('Model','k.m','Black',['Black','White'],'Black: the background of the logo is black. White: the background is white. The window prints Model; the text of the manual calls it Mode.',[26,27],{k2:'mode logo background'}),
 num('Cleanup Level','k.c',20,[0,100],'','Fine-tunes the key. For a logo on pure black the manual advises 10.',[26,27,38],{k2:'clip gain edges'}),
 num('Transparentcy','k.t',64,[0,64],'','How solid the logo is. 64 is solid, a lower number makes it partly see-through.',[26,27,38],{k2:'transparency opacity see through doorzichtig'})]},
{id:'audio',n:'Audio',p:27,reset:1,c:[
 sel('Mute','am','Off',['Off','On'],'Turns the sound inside the HDMI inputs on or off. From the factory Mute is off, so you hear it.',27,{k2:'no sound geen geluid dempen'}),
 sel('HDMI Input','ar','Follow',['Input 1','Input 2','Input 3','Input 4','Follow'],'Choose one input, or Follow: then you hear the sound of the picture that is on air.',[27,28],{k2:'audio follow video geluid volgt beeld embedded'}),
 sel('HDMI Group','ag','1&2',['1&2','3&4','5&6','7&8'],'Which pair of sound channels is taken from the HDMI input.',[27,28]),
 sel('Level','al','Auto',['Auto','SMPTE','EBU'],'The sound level standard. Auto takes EBU with 50 Hz video, and SMPTE with 59.94 or 60 Hz.',[27,28],{k2:'reference level'}),
 sel('Tally mode','ty','Normal',['Normal','Audio Mixer'],'Normal: red for every source in the program picture, also small pictures and keys, and for the next source during a transition. Audio Mixer: red only for the source on the PROGRAM row; the light changes after the transition.',[27,28],{k2:'camera light red lamp'})]},
{id:'mem',n:'User Mems',p:29,c:[
 sel('Load memory','m1','User 1',USERS,'Brings back a memory. Choose it and click apply. USER 1 to 3 have a button; with SHIFT these buttons are 4 to 6.',29,{own:1,ap:'mload',k2:'recall preset scene laden'}),
 sel('Save memory','m2','User 1',USERS,'Stores the present settings, also those of the small picture and the key. Choose a memory and click apply.',[11,29],{own:1,ap:'msave',k2:'store preset opslaan bewaren'})]},
{id:'setup',n:'Setup',p:30,c:[
 sel('PGM OUT RES','ro','1080p/50',[...RES,'576i','480i'],'The format of the PROGRAM output. Use the same format as the cameras. Click Save Setup after it.',[30,31],{own:1,k2:'format resolution frame rate resolutie'}),
 sel('MV OUT RES','rm','1080p/50',RES,'The format of the MULTIVIEW output. Click Save Setup after it.',[30,31],{own:1,k2:'monitor format'}),
 btn('Save Setup','Save Setup','ss','Keeps the present setup.',[31,32],{k2:'store resolution'}),btn('Factory Default','Factory Default','fd','Puts everything back to the factory settings, after 2 to 3 seconds.',[31,32],{k2:'factory reset fabrieksinstellingen'}),
 sel('Language','la','English',['English','Simplified Chinese','Traditional Chinese'],'The language. Start the program again after a change.',[31,32],{own:1,k2:'taal'}),
 info('MB Software','mb','20.10102488','The version of the main board in the switcher. This is the number in the picture in the manual.',[30,32]),info('Software Version','sv','1.14','The version of the program on the computer. This is the number in the picture in the manual.',[30,32]),
 btn('Firmware Upgrade','Firmware Upgrade','up','Loads new firmware into the switcher. This works only over RS-232.',[31,41,42],{k2:'firmware update'}),
 sel('ReSelect App Type','rs','none',['none','Reselect once'],'Reselect once: at the next start the program asks again if you want it with or without camera control.',[5,31,32],{k2:'window select ptc control camera'})]},
{id:'cam',n:'Camera',p:33,m:1,c:[
 btn('Scan','Scan','scan','Searches for all connected cameras.',[33,34],{k2:'find camera zoeken'}),sel('Camera','c.n','',['','A','B','C','D'],'Choose the camera that you want to set. The letters are the same as on the buttons CAM A to CAM D.',[33,34],{own:1}),info('IP','c.ip','','The address of the chosen camera.',[33,34]),
 sel('Input','c.in','Input 1',['Input 1','Input 2','Input 3','Input 4'],'In which window of the multiview this camera appears.',[33,34]),info('Camera Info','c.i','MCU v00.00 FPGA v000 MCTL v00.00','The version numbers of the camera.',[33,34]),
 sel('Video Format','c.v','1080p59.94',['1080i59.94','1080i50','1080p29.97','1080p25','720p59.94','720p50','1080p59.94','1080p50','2160p29.94','2160p25'],'The format of the camera.',[34,35],{own:1,k2:'resolution frame rate'}),
 sel('Mirror Mode','c.m','Off',['Off','V','H','H+V'],'Turns the picture over. V: along the vertical axis. H: along the horizontal axis.',[34,35],{own:1,k2:'flip upside down ceiling spiegelen omkeren'}),
 sel('Joystick Pan','c.jp','Normal',['Normal','Reverse'],'Turns the left and right direction of the joystick around.',[34,35],{own:1}),sel('Joystick Tilt','c.jt','Normal',['Normal','Reverse'],'Turns the up and down direction of the joystick around.',[34,35],{own:1}),
 num('R-Gain','c.r',128,[0,255],'','Red, for the manual white balance. Raise it, or lower B-Gain, when the picture is too blue.',[17,34,35],{own:1,k2:'white balance colour too blue witbalans'}),num('B-Gain','c.b',128,[0,255],'','Blue, for the manual white balance. Raise it when the picture is too red.',[17,34,35],{own:1,k2:'white balance colour too red witbalans'}),
 sel('Tally LED','c.t','OFF',['OFF','RED','GREEN'],'The tally light on the camera: off, red or green.',[34,35],{own:1,k2:'camera light'})]},
{id:'con',n:'Connect',p:36,c:[
 sel('Connection','co','Connect',['Connect','Disconnect'],'Starts or ends the connection with the switcher. Choose it and click apply.',[9,37],{own:1,ap:'conn',k2:'not connected no connection verbinden'}),
 sel('Interface','if','DVIP',['DVIP','RS-232'],'The cable between the computer and the switcher: network (DVIP) or RS-232.',[8,37],{own:1,k2:'network cable'}),sel('ComPort','cp','COM3',['COM3'],'The port of the computer, for RS-232.',[10,37],{own:1}),
 sel('EtherNetCard','ec','[192.168.1.84] Ethernet',['[192.168.1.84] Ethernet'],'The network card of the computer that is connected to the switcher.',[8,37],{own:1}),btn('Scan','Scan','nscan','Searches the network for DVIP devices.',[8,37],{k2:'find switcher zoeken'}),
 sel('IP Select','is','',['','192.168.100.101'],'Choose the switcher that Scan found.',[8,37],{own:1}),info('Host Name','hn','','The name of the chosen switcher.',37),info('Model Name','mn','','Must be SE-500MU.',[8,37]),info('Mac Address','ma','','The hardware address of the chosen switcher.',37),
 sel('Address Mode','ad','DHCP',['Fixed IP','DHCP'],'Fixed IP: you type the address. DHCP: the router gives it.',[8,37],{own:1,k2:'network ip dhcp'}),ip('IP Address','ia','192.168.100.101','The address of the switcher. This one is the factory address.',[7,8,37]),ip('Network Mask','nm','255.255.255.0','The network mask.',[9,37]),ip('Gateway','gw','192.168.100.1','The gateway.',[9,37]),
 btn('IP Save','IP Save','ips','Stores the address, the network mask and the gateway in the switcher.',[8,37])]}
];
/* buttons: [name, text, pages, m] m = 1 only with camera control, 0 only without */
const B={menu:['Menu','Opens the menu in a window of its own.',11],mix:['MIX','One picture blends into the other. It turns WIPE off.',12],wipe:['WIPE','Uses the chosen wipe for the next transition.',12],
w1:['Wipe from left to right','Chooses the first wipe. White is the picture on air, black the one that comes in.',12,0],w2:['Wipe from top to bottom','Chooses the second wipe.',12,0],rev:['REV','Turns the direction of the wipe around.',12,0],
user:['USER 1 to USER 3','Load a memory with one click, also the settings of the small picture and the key. With SHIFT they are memory 4 to 6.',[11,12,29]],shift:['SHIFT','Makes USER 1 to 3 work as USER 4 to 6.',12],
ppg:['PIP PGM','Shows the small picture on the program output.',13],ppv:['PIP PVW','The small picture comes in with the next transition.',13],psrc:['PIP SOURCE','Click it, then click a button on the PREVIEW row to choose the source of the small picture.',13,0],
kpg:['LUMAKEY PGM','Shows the logo or title on the program output.',13],kpv:['LUMAKEY PVW','The logo or title comes in with the next transition.',13],ksrc:['LUMAKEY SOURCE','Click it, then click a button on the PREVIEW row to choose the source of the logo.',13,0],
split:['SPLIT','Splits the program picture in two: the split source on the left, the source of the small picture on the right. Turn the small picture on first.',13],
p:['PROGRAM row','Chooses the picture that is on air. BLK is black, BKG is the plain colour or the colour bars.',14],q:['PREVIEW row','Chooses the picture that comes next. BLK is black, BKG is the plain colour or the colour bars.',15],
cut:['CUT','Changes preview and program places at once.',14],auto:['AUTO','Makes the transition by itself, with the chosen effect and speed.',14],tbar:['T-bar','Makes the transition by hand, at your own speed. The buttons do not work while it is halfway.',14,0],
wb:['WHITE BALANCE','Auto: the camera does it. Manual: you set R-Gain and B-Gain in the menu Camera. One Push: point the camera at something white, click once to measure and once more to use the result.',17,1],
focus:['FOCUS','Auto: the camera focuses by itself. Manual: use - and +.',17,1],iris:['IRIS','Auto: the camera sets the light by itself. Manual: use - and +.',18,1],
zoom:['ZOOM In and ZOOM Out','Make the picture larger or smaller. The slider next to it sets the speed; at the bottom the speed is zero.',18,1],joy:['Joystick','Turns the chosen camera left, right, up and down.',18,1],
cam:['CAM A to CAM D','Choose the camera that you work with. The button lights up.',18,1],pos:['POSITION 1 to 4 and store','Each camera has four stored positions. To save: click store, the numbers flash, click one, then click store again. To go back to a position, click its number.',19,1]};
const own=i=>B[i]?i:/^[pq]\d$/.test(i)?i[0]:/^u\d$/.test(i)?'user':/^(wb|fo|ir)/.test(i)?{wb:'wb',fo:'focus',ir:'iris'}[i.slice(0,2)]:/^z/.test(i)?'zoom':/^cam/.test(i)?'cam':/^(po\d|store)$/.test(i)?'pos':null;
return {M,B,own,COL,SIZE};
})();
