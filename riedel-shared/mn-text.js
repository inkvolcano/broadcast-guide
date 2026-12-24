/* All texts of the MediorNet guides: MN_GUIDE('uhd' | 'micron' | 'metron' | 'compact'). From the MediorNet 7.0 manual, April 2024, Japanese edition, PDF page = printed page. Lights and display menu: mn-data.js. */
window.MN_GUIDE=dev=>{
const uhd=dev=='uhd',mi=dev=='micron',me=dev=='metron',co=dev=='compact',U='https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_MediorNet_7_0_manual_202404.pdf',IMG='https://www.riedel.net/wp-content/uploads/2026/07/';
const pick=(u,m,t,c)=>({uhd:u,micron:m,metron:t,compact:c})[dev],D=MN_DATA(dev),cap=t=>t[0].toUpperCase()+t.slice(1);
const NAME=pick('MediorNet MicroN UHD','MediorNet MicroN','MediorNet MetroN','MediorNet Compact PRO');
/* light meanings of one id as spec lines */
const L=(...ids)=>ids.flatMap(id=>{const l=D.LEDS.find(l=>l[0]==id);return l?l[4].map(([c,t])=>[l[1]+': '+c,t]):[]}),lp=id=>D.LEDS.find(l=>l[0]==id)?.[2],light=id=>{const l=D.LEDS.find(l=>l[0]==id);return l[4].filter(q=>q[0]!='off').slice(0,3).map(([c])=>[cap(c),'led:'+id+':'+c])};
const RJ=[['Pins 1 and 2','Pair A, + and -'],['Pins 3 and 6','Pair B, + and -'],['Pins 4 and 5','Pair C, + and -'],['Pins 7 and 8','Pair D, + and -'],['Speed','Up to 1 Gbit/s'],['Cable','Straight, CAT 6, up to 100 m']];
const C=(id,n,g,what,use,spec,p,x={})=>({id,n,g,what,...(use?{use}:{}),...(spec?{spec}:{}),p:[].concat(p),...x});
const oled=C('oled','Display and its two buttons','front','Shows the settings and the state of the device. The buttons sit left and right of the display.','Press the right button to open a line or go right, and the left button to go back or left. The display can be locked in the MediorWorks software; the settings then cannot be changed here.',null,[82,201],{go:'at:System'});
const knob=C('knob','Rotary knob','front','Moves through the display menu and changes values.','Turn it to go up or down or to change a value. Press it to confirm; this does the same as the right button.',null,82,{go:'at:System/IP config',try:[['Turn up','up'],['Turn down','down'],['Press','right']]});
const leds=C('leds','Status lights','front',pick('Three lights for the power supplies and the fans.','Lights for power, power supplies, fans, sync and the signals.','Lights for power, power supplies, fans, sync and ports. They are on both sides of the frame.','Lights for power, sync and fans.'),'Choose a color below the menu copy to read what it means and see it on the model. The brightness is a setting in MediorWorks. Identify Frame in MediorWorks makes the lights flash, so you can find the frame in the rack.',L('psu','pwr','ext','fan','sync'),pick([18,201,103],[25,201,103],[42,201,103],[37,201,103]),{go:'led:fan:green',try:light('fan')});
const reset=C('reset','Reset button','front','A small button behind a hole'+(co?'':', one on each side of the frame')+'. It restarts the frame or puts it back to the factory state.','Use a thin tool, such as a bent paper clip. Press shortly to restart. Hold it for 4 seconds or longer to go back to the factory settings.',[['Address after a factory reset','169.254.1.1']],85);
const cfg=(id,n)=>C(id,n,uhd||me||co?(co||me?'front':'rear'):'rear','Network port for a computer with the MediorWorks software.','Connect the computer here to set up the net. One computer at one frame is enough for all frames. MediorWorks needs a connection to a frame; it cannot prepare a setup offline.',[...L('config.l','config.r'),...RJ],pick([17,19,87,269],[22,26,87,269],[40,43,87,269],[27,39,87,269]),{go:'led:config.l:green'});
const eth=(n,num)=>C('eth',n,co||me?'front':'rear',num+' to carry normal network traffic through the MediorNet fibers.','Connect network devices. The traffic comes out at the Ethernet port of another frame that you choose in MediorWorks.',[...L('eth.l','eth.r'),...RJ],pick([17,19,269],[22,26,269],[40,43,269],[27,39,269]),{go:'led:eth.l:green'});
const fixed=C('body',pick('Case, 1 RU','Case, 1 RU','Case, 2 RU','Case, 3 RU'),'front','A frame for a 19 inch rack.',co?null:'The rack ears can be turned by 180 degrees, so that the frame can be fitted the other way round.',pick([['Size','483 x 44 x 330 mm'],['Weight','6.9 kg'],['Temperature','-5 to +40 °C'],['Power use','200 W at most']],[['Size','483 x 44 x 241 mm'],['Weight','5.1 kg'],['Temperature','-5 to +45 °C'],['Power use','50 W, typical']],[['Size','483 mm wide with ears, 445 mm without; 88 mm high; 425 mm deep, 320 mm for the case'],['Weight','12.5 kg'],['Power use','175 W, typical']],[['Size','483 x 133 x 241 mm'],['Weight','8.2 kg'],['Temperature','-5 to +40 °C'],['Power use','80 VA']]),co?[268]:[268,74]);
const power=C('power','Mains sockets',me?'front':'rear','Two sockets for two power supplies. If one fails, the other keeps the frame running.','Connect both, if you can to two separate mains circuits. The fans first run at full speed. The frame is ready after about 1 minute.',[['Voltage','100 to 240 V AC, 50/60 Hz'],...L('psu')],pick([17,87,268],[24,87,268],[41,87,268],0));
let controls,groups,views,shape,tasks,unsure,gaps,note,intro,src,example;
if(uhd){
 intro='A 1 RU frame that puts 12G, 3G, HD and SD video, MADI audio and network on fiber. Four QSFP28 ports connect it to other MediorNet frames.';
 controls=[oled,knob,leds,reset,
 C('fan','Fan unit with dust filter','front','Three fans in one unit that slides out at the front. Air goes from front to rear.','If the FAN light turns orange, check the dust filter.',L('fan'),[17,18,21],{go:'led:fan:orange'}),
 C('eject','Fan unit release, left and right','front','The two releases for the fan unit.','Use both to take the fan unit out.',null,[16,17]),fixed,
 C('qsfp','MediorNet ports 1 to 4','rear','Four QSFP28 ports for the fiber links to other MediorNet frames.','Use only modules that Riedel has approved.',[['Links per port','4, each 4.25G, 10G or 25G'],...L('link')],[17,18,271],{go:'led:link:purple',try:light('link')}),
 C('sfp','MADI ports 1 and 2','rear','Two SFP ports for MADI audio, 64 channels each way.','Fit an SFP module for MADI.',[...L('madi.l','madi.r')],[17,19],{go:'led:madi.l:green'}),
 C('inA','SDI IN, row A, 1 to 8','rear','Eight inputs that also take 12G.','A 12G signal on an input switches off input B with the same number. The ports C and D with that number then work only as outputs.',[['Connector','HD-BNC'],['Signals','12G, 3G, HD, SD'],...L('vin')],[17,19,20,271],{go:'led:vin:green',try:light('vin')}),
 C('inB','SDI IN, row B, 1 to 8','rear','Eight inputs for up to 3G.','An input does not work while the input A with the same number receives 12G.',[['Connector','HD-BNC'],['Signals','3G, HD, SD']],[17,20]),
 C('io','IN/OUT, rows C and D, 1 to 8','rear','Sixteen ports. You set each one as an input or an output in MediorWorks.','Press LED MODE to see which ones are inputs and which are outputs.',[['Connector','HD-BNC'],['Signals','3G, HD, SD'],...L('vio')],[17,19,20,203],{go:'led:vio:green',try:[['Inputs green','led:vio:green'],['Outputs red','led:vio:red']]}),
 C('outA','SDI OUT, row A, 1 to 8','rear','Eight outputs that also send 12G.','A 12G output switches off output B with the same number. The ports C and D with that number then work only as inputs. Outputs 1, 3, 5 and 7 can lock to the input that is routed to them.',[['Connector','HD-BNC'],['Signals','12G, 3G, HD, SD'],...L('vout')],[17,19,20],{go:'led:vout:green',try:light('vout')}),
 C('outB','SDI OUT, row B, 1 to 8','rear','Eight outputs for up to 3G.',0,[['Connector','HD-BNC'],['Signals','3G, HD, SD']],[17,20]),
 C('mode','LED MODE button','rear','Makes the lights of the video ports show the direction of each port for 10 seconds.','Press it. Green is an input, red is an output.',null,17,{go:'led:vio:red'}),
 C('ref1','REF 1','rear','Sync output, the upper connector.',0,[['Connector','HD-BNC'],...L('syncout')],[17,19],{go:'led:syncout:green'}),
 C('ref2','REF 2','rear','Sync port, the lower connector. It can be an input or an output.','Set the direction in MediorWorks.',[['Connector','HD-BNC'],...L('syncin')],[17,19,139],{go:'led:syncin:green',try:light('syncin')}),
 eth('ETH 1 to 3','Three ports'),cfg('mgmt','ETH 4/MGMT'),power];
 groups=[{id:'front',n:'Front',zoom:17,off:[0,0,0]},{id:'rear',n:'Rear',zoom:17,off:[0,0,0]}];
 unsure=['Riedel shows the rack ears only in drawings, not in the product photo. The model follows the drawings.','The lights of the MediorNet ports are small holes under each pair in the photo. Which hole belongs to which link is not shown.','Depth of the connectors and the fan releases, read from photos.'];
 src=['RID_1910065_MN_MicroN_UHD_01.webp','RID_1910065_MN_MicroN_UHD_02.webp'];
 tasks=[{n:'See which video ports are inputs and which are outputs',say:'port direction, in or out, LED mode',steps:['Press LED MODE on the rear.','Read the lights within 10 seconds: green is an input, red is an output.'],c:['mode','io'],go:'led:vio:red',p:17},
 {n:'Use a 12G signal',say:'UHD, 4K, 2160p, 12G SDI',steps:['Connect a 12G source to an input in row A, or a 12G receiver to an output in row A.','Leave port B with the same number free: it stops.','The ports C and D with that number still work, but only in the other direction. When input A and output A both carry 12G, B, C and D all stop.'],c:['inA','outA','inB','io'],p:20},
 {n:'Change the direction of a port in rows C and D',say:'make input an output, configure SDI port',steps:['Connect a computer with MediorWorks to ETH 4/MGMT.','Set the port as input or output in the settings of the frame.'],c:['io','mgmt'],p:203}];
}
if(mi){
 intro='A 1 RU frame with 12 video inputs, 12 video outputs, MADI and network on fiber. The software you load decides its job, for example router, multiviewer or IP gateway.';
 controls=[oled,knob,leds,reset,C('fan','Fans','front','Six fans in three pairs. Air goes from front to rear, through a dust filter.','If the FAN light turns orange, check the dust filter and the vents.',L('fan'),[24,25],{go:'led:fan:orange'}),fixed,
 C('link','LINK 1 to 8','rear','Eight SFP ports for the fiber links to other MediorNet frames.','Use only SFP modules that Riedel has approved. Each link works at 10G or 4.25G.',L('link.l','link.r'),[22,25],{go:'led:link.l:blue',try:light('link.l')}),
 C('madi','MADI 1 and 2','rear','Two SFP ports for MADI audio, 64 channels each way.','Fit an SFP module for MADI.',L('madi.l','madi.r'),[22,25],{go:'led:madi.l:green'}),
 C('sdiin','SDI IN 1 to 12','rear','Twelve video inputs.',0,[['Connector','BNC'],['Signals','3G, HD, SD'],...L('vin')],[22,26],{go:'led:vin:green',try:light('vin')}),
 C('sdiout','SDI OUT 1 to 12','rear','Twelve video outputs.',0,[['Connector','BNC'],['Signals','3G, HD, SD'],...L('vout')],[22,26],{go:'led:vout:green',try:light('vout')}),
 C('syncout','SYNC OUT','rear','Sync output, the upper connector.',0,[['Connector','BNC'],...L('syncout')],[22,26],{go:'led:syncout:green'}),
 C('syncin','SYNC IN/OUT','rear','Sync port, the lower connector. It can be an input or an output.','Set the direction in MediorWorks.',[['Connector','BNC'],...L('syncin')],[22,26,139],{go:'led:syncin:green',try:light('syncin')}),
 eth('ETH','One port'),cfg('config','CONFIG'),power];
 groups=[{id:'front',n:'Front',zoom:17,off:[0,0,0]},{id:'rear',n:'Rear',zoom:17,off:[0,0,0]}];
 unsure=['The pictures do not show where the lights of the link, MADI and video ports sit. They are not on the model; their colors are explained in the text.','Depth of the connectors, read from photos.'];
 src=['RID_1910060_MN_MicroN_Base_01.webp','RID_1910060_MN_MicroN_Base_02.webp'];
 tasks=[{n:'Choose the software for the job',say:'app, multiviewer, IP, point to point, processing',steps:['Standard: routing and signal transport in a MediorNet net.','P2P: a net of two frames.','MV: multiviewer with 18 inputs and 4 landscape or 2 portrait outputs.','IP: gateway for ST 2110 and AES67.','PR: signal processing.'],c:['body'],p:23}];
}
if(me){
 intro='A 2 RU router for the center of a MediorNet net. It has 64 fiber ports, no video ports, and two power supplies and fan units that take over from each other.';
 controls=[oled,knob,leds,reset,fixed,
 C('ports10','Ports 1 to 16, row A','front','Sixteen SFP ports for MediorNet links.','Use only SFP modules that Riedel has approved.',[['Speed','10G'],...L('link.l','link.r')],[40,42,202],{go:'led:link.l:blue',try:light('link.l')}),
 C('portsB','Ports 17 to 32, row B','front','Sixteen SFP ports for MediorNet links.','Set a port to 4G or 10G in MediorWorks. At 10G, the two ports below it switch off. Example: port 17 at 10G switches off 33 and 49.',[['Speed','4.25G or 10G']],[40,202]),
 C('ports4','Ports 33 to 64, rows C and D','front','Thirty-two SFP ports for MediorNet links.','Two of them switch off when the port above them in row B works at 10G.',[['Speed','4.25G']],[40,202]),
 eth('ETH 1 and 2','Two ports'),cfg('config','CONFIG'),
 C('syncin','SYNC IN','front','Input for an external sync signal.',0,[['Connector','BNC'],...L('syncin')],[40,42,140]),
 C('syncout','SYNC OUT 1 and 2','front','Two sync outputs.',0,[['Connector','BNC'],...L('syncout')],[40,42,141]),power,
 C('psu','Power supply units','rear','Two power supplies on the fan side.','One keeps the frame running when the other fails.',L('psu'),[40,41,42],{go:'led:psu:red'}),
 C('fan','Fan units','rear','Two fan units. Air goes from this side to the side with the ports.','There are 4 + 4 fans, so that the frame stays cool when some fail. If the FAN light turns orange, check the dust filter and the vents.',L('fan'),[40,41,42],{go:'led:fan:orange',try:light('fan')})];
 groups=[{id:'front',n:'Side with the ports',zoom:18,off:[0,0,0]},{id:'rear',n:'Side with the fans',zoom:18,off:[0,0,0]}];
 unsure=['The pictures do not show where the lights of the fiber and sync ports sit. They are not on the model; their colors are explained in the text.','Depth of the connectors and handles, read from photos.'];
 src=['RID_1910040_MN_MetroN_01-1.webp','RID_1910040_MN_MetroN_02-1.webp'];
 tasks=[{n:'Use a port in row B at 10G',say:'10 gigabit, port speed',steps:['Choose a port from 17 to 32.','Free the two ports below it, for example 33 and 49 for port 17.','Set the port to 10G in MediorWorks.'],c:['portsB','ports4'],p:202}];
}
if(co){
 intro='A 3 RU frame with video, audio, intercom, network, serial and GPI connectors on one front panel. It puts all of them on MediorNet fiber.';
 controls=[oled,knob,leds,reset,fixed,
 C('fiber','Fiber positions F1 to F8','front','Places for fiber connectors: F1 to F6 on the front, F7 and F8 on the rear. The model shows two fitted connectors, as in the picture in the manual.','Only Riedel exchanges the fiber connectors. Look at the LINK lights for the state of a link.',[['Links','12 at most, 4.25G each']],[30,31]),
 C('linkled','LINK lights 1 to 12','front','One light for each fiber link.',0,L('link'),37,{go:'led:link:green',try:light('link')}),
 C('option','Option card slot','front','Room for one extra card. The model shows the card with four video inputs and four outputs.','Disconnect all power before you change the card. Update the firmware afterwards.',[['SDI-8I','8 SDI inputs'],['SDI-8O','8 SDI outputs'],['SDI-4I4O','4 SDI inputs and 4 outputs'],['HDMI-4I','4 HDMI inputs'],['HDMI-4O','4 HDMI outputs'],['HDMI-2I2O','2 HDMI inputs and 2 outputs'],['ETH-4','4 Ethernet ports, for the Compact PRO only'],['HDMI limits','No HDCP and no computer formats']],[32,33,34,35,36]),
 C('sdiin','SDI IN 1 to 4','front','Four video inputs.',0,[['Connector','BNC'],...L('vin')],[27,39],{go:'led:vin:green',try:light('vin')}),
 C('sdiout','SDI OUT 1 to 4','front','Four video outputs.','DisplayPort 1 and 2 show the same picture as outputs 3 and 4.',[['Connector','BNC'],...L('vout')],[27,39,280],{go:'led:vout:green',try:light('vout')}),
 C('dp','DISPLAYPORT OUT 1 and 2','front','Two outputs for monitors.','They carry the same signals as SDI OUT 3 and 4.',L('dp'),[27,39,280],{go:'led:dp:green'}),
 C('ain','ANALOG IN 1 to 4','front','Four inputs for microphones or line signals.','Switch the 48 V for condenser microphones in MediorWorks. The 48V light is on while it is active.',[['Connector','XLR, female'],['Pin 1','Ground'],['Pin 2','Hot (+)'],['Pin 3','Cold (-)'],...L('ain','p48')],[27,38,282],{go:'led:p48:orange',try:[['Sound','led:ain:green'],['48 V on','led:p48:orange']]}),
 C('aout','ANALOG OUT 1 to 4','front','Four line outputs.',0,[['Connector','XLR, male'],['Pin 1','Ground'],['Pin 2','Hot (+)'],['Pin 3','Cold (-)'],...L('aout','mute')],[27,38,282],{go:'led:aout:green',try:[['Sound','led:aout:green'],['Test tone','led:aout:orange'],['Muted','led:mute:red']]}),
 C('aes','AES 1 to 4','front','Four digital audio ports, each with an input and an output. They also carry Artist intercom panels.','For an Artist panel, use a straight cable. For an Artist frame with a CAT5-108 G2 RC card, use a crossed cable.',[['Connector','RJ45'],['Pin 1','RxD +'],['Pin 2','RxD -'],['Pin 3','TxD +'],['Pin 6','TxD -'],['Cable','Up to 150 m'],...L('aes.l','aes.r')],[27,38,281],{go:'led:aes.l:green'}),
 C('madi','MADI 1 and 2','front','Two optical ports for MADI audio, 64 channels each way.',0,L('madi.l','madi.r'),[27,38],{go:'led:madi.r:green',try:light('madi.r')}),
 C('serial','SERIAL 1 and 2','front','Two ports for control signals.',0,[['Connector','D-sub, 9 pins, male'],['Types','RS-232, RS-422, RS-485'],...L('ser')],[27,38,282],{go:'led:ser:green'}),
 C('gpi','GPI','front','Ten contact inputs and outputs, for tally lamps, buttons or relays.',0,[['Connector','D-sub, 25 pins, female'],['Pins 12 and 24','+12 V, 0.14 A'],['Pins 11, 13 and 25','Ground'],['Input','5 to 30 V'],['Output','30 V, 100 mA at most']],[27,283]),
 C('rocknet','RockNet LINK IN and LINK OUT','front','Connects Riedel RockNet audio devices, up to 128 channels, in a ring of CAT5 cables.',0,L('rnl'),[29,38],{go:'led:rnl:green',try:light('rnl')}),
 C('rnled','RockNet lights','front','State of the RockNet connection.',0,L('rnm','rns','rnc','rn4','rn9'),37,{go:'led:rnc:green',try:light('rnc')}),
 C('usb','USB','front','USB port next to the RockNet connectors. Its light shows whether a computer is connected.',0,L('rnu'),[29,38],{go:'led:rnu:green'}),
 eth('ETH 1 to 3','Three ports'),cfg('config','CONFIG'),
 C('syncin','SYNC IN','front','Input for an external sync signal.',0,[['Connector','BNC'],...L('syncin')],[27,39,140],{go:'led:syncin:green',try:light('syncin')}),
 C('syncout','SYNC OUT','front','Three sync outputs.',0,[['Connector','BNC'],...L('syncout')],[27,39,141],{go:'led:syncout:green'}),
 C('powera','POWER A','front','Mains socket on the front.','Set POWER-SELECT on the rear to A.',[['Voltage','100 to 240 V AC']],28),
 C('handles','Handles','front','Two handles at the sides of the front.',0,null,27),
 C('vent','Air vents in the sides','front','Two fans move the air from left to right through the case, through a dust filter.','Keep both sides free. If a FAN light turns orange, check the dust filter and the vents.',null,29),
 C('ext','EXTERNAL POWER','rear','Socket for an external 12 V supply.','Together with one mains cable it gives you two independent supplies.',[['Connector','XLR, 4 pins'],['Voltage','12 V DC, plus or minus 10 %'],['Pins 1 and 2','Ground'],['Pins 3 and 4','+12 V']],[28,268]),
 C('fault','DC FAULT light','rear','Warns about the external 12 V supply.',0,L('fault'),37,{go:'led:fault:red'}),
 C('select','POWER-SELECT switch','rear','Chooses the mains socket that is used.','A is the socket on the front, B is the one on the rear.',null,28),
 C('powerb','POWER B','rear','Mains socket on the rear.','Set POWER-SELECT to B.',[['Voltage','100 to 240 V AC']],28)];
 groups=[{id:'front',n:'Front and sides',zoom:20,off:[0,0,0]},{id:'rear',n:'Rear',zoom:20,off:[0,0,0]}];
 unsure=['Small prints on the rear are hard to read in the photo; their size and place are approximate.','Shape of the holes in the sides, taken from the angled photo.','Depth of the connectors and handles, read from photos.'];
 src=['RID_1910024_MN_Compact_Pro_01-1.webp','RID_1910024_MN_Compact_Pro_02-1.webp'];
 tasks=[{n:'Power the frame from two sources',say:'redundant power, backup, 12 V battery',steps:['Connect mains to POWER A or POWER B and set POWER-SELECT to that socket.','Connect a 12 V supply to EXTERNAL POWER. If one source fails, the other one takes over.'],c:['powera','powerb','select','ext'],p:28},
 {n:'Give a microphone 48 V',say:'phantom power, condenser microphone, P48',steps:['Connect the microphone to ANALOG IN.','Switch on 48 V for this input in MediorWorks.','The orange 48V light next to the socket goes on.'],c:['ain'],go:'led:p48:orange',p:38},
 {n:'Change the option card',say:'add HDMI, extra SDI',steps:['Disconnect all power cables, also the 12 V supply.','Change the card.','Switch on and update the firmware.'],c:['option','powera','powerb','ext'],p:32},
 {n:'Connect an Artist intercom panel',say:'intercom over fiber, panel cable',steps:['Connect the panel to an AES port with a straight cable.','Connect the CAT5-108 G2 RC card of the Artist frame to an AES port with a crossed cable.'],c:['aes'],p:281}];
}
const conf=uhd?'mgmt':'config';
tasks=[...tasks,
 {n:'Set the network address on the display',say:'IP address, DHCP, static IP',steps:['Turn the knob to System and press it.','Open IP config, then IP mode.','Choose Automatic, DHCP or Static. For Static, fill in IP address, Netmask and Gateway.'],c:['oled','knob'],go:'at:System/IP config/IP mode',p:103},
 {n:'Put the frame in a net',say:'net, node ID, add frame',steps:['Open System, Net and choose the net.','Open System, Node ID and give the frame a number that no other frame in the net has. The frame restarts.'],c:['oled','knob'],go:'at:System/Node ID',p:[103]},
 {n:'Go back to the factory settings',say:'factory reset, forgot IP address',steps:['Hold the reset button for 4 seconds or longer, with a thin tool.','The address is then 169.254.1.1.'],c:['reset'],p:85},
 {n:'Find out why there is no fiber link',say:'link red, no connection, rx power, orange',steps:['Read the light of the port: orange means fiber connected but no link, red means that the received light is too strong or too weak.','Open Fibers, Rx power on the display to see the strength of the light.'],c:[uhd?'qsfp':me?'ports10':co?'linkled':'link','oled'],go:'at:Fibers/Rx power',p:pick(18,25,42,37)},
 {n:'Find this frame in the rack',say:'identify, blink lights',steps:['Choose the frame in MediorWorks and click Identify Frame. The lights on its front flash for a while.'],c:['leds'],p:103},
 {n:'Let the system find another route when a fiber breaks',say:'redundancy, automatic rerouting, production mode',steps:['Open System, System Mode.','Choose Production Mode. In Construction Mode, nothing is rerouted.'],c:['oled','knob'],go:'at:System/System Mode',p:172},
 ...(uhd||mi||me||co?[{n:'React to an orange fan light',say:'too hot, noisy, dust filter',steps:['Check that the air vents are free.',...(uhd?['Take out the fan unit and check the dust filter.']:['Check the dust filter and the air vents, as page '+pick(18,25,42,37)+' of the manual says.'])],c:uhd?['fan','eject','leds']:['leds'],go:'led:fan:orange',p:pick(18,25,42,37)}]:[])].map(t=>({...t,p:[].concat(t.p)}));
/* the display menu as text, next to the working copy */
const flat=(n,way)=>n[3].flatMap(q=>[{n:[...way,q[0]].join(' › '),what:q[1],p:q[2],go:'at:'+[...way,q[0]].join('/')},...(q[3]?flat(q,[...way,q[0]]):[])]);
const T=D.MENU[3].map(q=>({n:q[0],p:82,what:q[1],items:flat(q,[q[0]])}));
T.push({n:'Lights',p:pick(18,25,42,37),what:'What each color means. Tap a line to see it.',items:D.LEDS.map(l=>({n:l[1],p:l[2],what:l[4].map(([c,t])=>cap(c)+': '+t+'.').join(' '),go:'led:'+l[0]+':'+l[4][0][0]}))});
T.push({n:'MediorWorks: what you need',p:87,what:'The program that sets up the whole net.',items:[
 {n:'Computer',p:87,what:'A computer with Windows 7 or 10 (64 bit) or macOS, connected to the '+(uhd?'ETH 4/MGMT':'CONFIG')+' port of a frame. It does not work without a connected frame.'}]});
T.push(...MNWEB(dev).map(WEBUI.tab));
gaps=['The manual shows no picture of the lit display, so the working copy shows the menu as a list.','The copy of the MediorWorks program follows the pictures in the manual. Names and values are those of the pictures, from an example system. Windows without a picture are described in words only.',...(mi?['The manual does not explain the front lights LINKS, SDI and MADI.']:me?['The manual does not explain the front light PORTS.']:[]),...(me?['For the reset button and the lights of the MetroN, text and figures of the manual name the two sides the other way round. The model follows the figures.']:[]),];
return{title:NAME,maker:'Riedel',intro,manual:{url:U,name:'MediorNet 7.0 manual (Japanese)',date:'April 2024',page:p=>U+'#page='+p,note:'No English edition was found in public. This is the Japanese edition on the site of its distributor Hibino. The texts here are translated from it.'},
 sources:[...src.map((s,i)=>({n:'Riedel product photo '+(i+1)+', used for colors and shape',url:IMG+s})),...(uhd?[{n:'MediorNet family brochure 2026 (PDF), photo of the rear',url:'https://www.riedel.net/fileadmin/user_upload/202604_MediorNet_Family_Brochure_2026.pdf'}]:[])],
 dist:21,center:[0,0,pick(-4,-3,-4,-3)],floor:pick(-.56,-.56,-1.12,-1.7),
 views:{front:{n:me?'Port side':'Front',az:0,el:6,d:20.5},rear:{n:me?'Fan side':'Rear',az:180,el:6,d:20.5},angle:{n:'Angle',az:-32,el:24,d:21},...(co?{left:{n:'Left half',az:0,el:3,d:9.5,t:[-2.8,0,0]},right:{n:'Right half',az:0,el:3,d:9.5,t:[2.8,0,0]}}:{left:{n:me?'Ports, left':'Rear, left half',az:me?0:180,el:4,d:9,t:me?[-2.8,0,0]:[2.8,0,pick(-8.25,-6,0,0)]},right:{n:me?'Ports, right':'Rear, right half',az:me?0:180,el:4,d:9,t:me?[2.8,0,0]:[-2.8,0,pick(-8.25,-6,0,0)]}})},
 groups,controls,menus:{title:'Display menu and MediorWorks program',frame:'menu.html',intro:'Try it: move through the menu with the buttons, or pick a light and a color. The 3D model shows the light. The buttons at the top open a copy of the MediorWorks program.',tabs:T},tasks,unsure,gaps,
 modelNote:'Built in millimeters from the straight-on pictures in the manual, the sizes on page 268 and Riedel\'s product photos.',build(k,m){MN_MODEL(dev)(k,m)}}};
