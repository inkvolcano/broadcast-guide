/* Roland HT-TX01 / HT-RX01 guide. The manual is one sheet: page 1 = use and specifications, page 2 = safety. */
{
const {TX,me,ot}=HT,G=n=>(HT.by(n),n),c0=(i,n,label,g,what,o={})=>({id:i,n,label,g,what,p:[1],...o});
const controls=[
c0('hdmi',TX?'HDMI input':'HDMI output',TX?'HDMI INPUT':'HDMI OUTPUT','front',TX?'Connect the source here: a camera, switcher, computer or player.':'Connect the screen or projector here.',{spec:[['Socket','HDMI type A'],['Support','HDMI 1.4, HDCP 2.0, 3D video, up to 1080/59.94p'],['Sound','Up to PCM 8 channels, Dolby Digital, True HD, DTS-HD Master Audio']],try:TX?[['Pull or plug the cable','in:src']]:[],go:G('fmt'),k:'video source screen projector monitor'}),
c0('link','LINK light','LINK','light',`Lit when this unit and the other one are connected correctly.`,{pos:[['Lit','Connection is right'],['Off','No correct connection']],try:[['Pull or plug the LAN cable','in:lan']],go:G('link'),k:'led indicator connection green'}),
c0('pw','Power light','power symbol','light','Lit when the unit gets power. There is no power switch.',{try:[['Pull or plug the adaptor','in:pw']],go:G('pw'),k:'led indicator on off yellow'}),
c0('unused','Two small sockets','no label','front','The manual says: these connectors are not used.',{k:'jack infrared ir unused'}),
c0('lan',TX?'HDBaseT output (TX)':'HDBaseT input (RX)',TX?'HDBaseT TX':'HDBaseT RX','rear',TX?'One LAN cable from here to the receiver carries the picture, the sound and RS-232.':'The LAN cable from the transmitter comes in here. It can also come from a Roland switcher of the XS series.',{spec:[['Socket','RJ45'],['Cable','Shielded, Cat5e or higher'],['Length','Up to 100 m. The real distance depends on the quality of the cable']],try:[['Pull or plug the LAN cable','in:lan']],go:G('link'),k:'network ethernet cat5e cat6 long distance'}),
c0('rs','RS-232 socket','RS-232','rear','For control data. Use the cable from the box: it goes from this small socket to a 9-pin plug.',{spec:[['Socket','3.5 mm mini jack'],['9-pin side','Female. Pin 2 RXD, pin 3 TXD, pin 5 GND'],['Mini plug','Tip TXD, ring RXD, sleeve GND'],['Speed','9600, 19200, 38400 or 115200 bps'],['Data','8 bits, no parity, 1 stop bit, no flow control, ASCII']],use:'To make the cable longer, use a straight cable.',k:'serial remote control projector 9600 baud pinout wiring'}),
c0('dc','Power input','DC 5V','rear','For the AC adaptor from the box.',{spec:[['Power','5 V, 2 A. The unit uses 10 W']],warn:'Use only the adaptor from the box. Another one can have the wrong polarity or voltage.',p:[1,2],try:[['Pull or plug the adaptor','in:pw']],go:G('pw'),k:'adapter supply voltage'}),
c0('feet','Mounting feet','no label','case','On both sides, with two open slots each, to screw the unit down.',{spec:[['Slots','73.4 mm apart in width, 60 mm in depth'],['Over the feet','81 mm']],k:'screw mount wall rack holes'})];
const T=(n,say,steps,c,go,p=[1])=>({n,say,steps,c,...(go?{go:G(go)}:{}),p});
Guide({title:'Roland '+me,maker:'Roland',intro:`An HDBaseT ${TX?'transmitter':'receiver'}. With the ${ot} it brings HDMI and RS-232 over one LAN cable, up to 100 metres. Turn the model and tap any part.`,example:'hdmi 100 metres',
 manual:{name:'HT-TX01 / HT-RX01 Owner’s Manual',url:HT.U,date:'',size:'',offset:0,page:HT.url,label:HT.label},
 sources:[{n:`${me} product page (photos, used for places, colours and printing)`,url:`https://proav.roland.com/global/products/ht-${HTN.toLowerCase()}01/`}],
 tasks:[
 T('Send HDMI over a long distance','hdmi extender, hdbt, long cable, lange kabel',['Connect the source to HDMI INPUT of the HT-TX01.','Run a shielded LAN cable (Cat5e or higher) from TX on the HT-TX01 to RX on the HT-RX01.','Connect the screen to HDMI OUTPUT of the HT-RX01.','Connect the AC adaptors. LINK lights up when the connection is right.'],['hdmi','lan','dc','link'],'link'),
 T(TX?'Control a projector at the other end':'Control the projector on this end','rs-232, serial, remote control',['Connect the computer to RS-232 on one unit, with the cable from the box.','Connect the projector to RS-232 on the other unit.','Use 9600, 19200, 38400 or 115200 bps, 8 bits, no parity, 1 stop bit.'],['rs']),
 T('Connect it to a Roland XS switcher','xs-84h, hdbaset output, matrix',['The XS switcher sends HDBaseT itself, so you need only the HT-RX01.','Run the LAN cable from HDBaseT OUTPUT of the switcher to RX.','Set up RS-232 the same way if you want to control the screen.'],['lan','rs']),
 T('Make an RS-232 cable','pinout, wiring, db9, de-9, kabel maken',['Mini plug: tip is TXD, ring is RXD, sleeve is GND.','9-pin plug on the cable from the box: 2 is RXD, 3 is TXD, 5 is GND.','To a computer or projector the lines cross: 2 to 3 and 3 to 2. 5 goes to 5.'],['rs']),
 T('Check if my signal fits','resolution, format, 1080p, 4k',['Video: 480, 576, 720 and 1080 lines, up to 1080/59.94p.','Computer: 640 x 480 to 1920 x 1200. Up to 75 Hz, but 1600 x 1200 and 1920 x 1200 only 60 Hz.','4K is not in the list.'],['hdmi'],'fmt'),
 T('Put on the ferrite cores','noise clamp, interference, storing',['Open a core by spreading the two tabs.','Lay the HDMI, LAN or RS-232 cable in it, close to the plug on the side of the unit.','Press each tab until it clicks.'],['hdmi','lan','rs']),
 T('Screw the unit down','mount, wall, install, monteren',['Use the four open slots in the feet: 73.4 mm apart in width and 60 mm in depth.','Keep the unit and the adaptor in a place with enough air.'],['feet'],null,[1,2]),
 T('Fix: the LINK light stays off','no link, no picture, geen beeld',['Check that both units have power.','TX has to go to RX, with a shielded cable of Cat5e or higher.','Try a shorter or better cable: the distance depends on its quality.'],['link','lan','dc'],'link'),
 T('Fix: no picture right after power on','delay, slow start',['Wait a few seconds. A protection circuit holds the unit back after it gets power.'],['pw','dc'],'pw',[2])],
 modelNote:'Built to the size in the manual’s dimension drawing: 69 x 24 x 93 mm, 81 mm over the feet. Sockets, lights and printing were measured in Roland’s straight photos of the front and the rear, the ridges in the angled photos.',
 unsure:['Underside: no photo found, so it is plain.','Depth of the ridges and of the holes in the sockets: estimated.','The approval sign next to RS-232 is left out.'],
 dist:16,center:[0,0,0],floor:-1.08,
 views:{hero:{n:'Overview',az:28,el:24,d:17.5,t:[0,-.2,0]},front:{n:'Front',az:0,el:3,d:9.5,t:[0,0,3.8]},rear:{n:'Rear',az:180,el:3,d:9.5,t:[0,0,-3.8]},feet:{n:'Side and feet',az:62,el:28,d:12,t:[1.5,0,0]},top:{n:'Top',az:0,el:80,d:17,t:[0,1,0]}},
 groups:[{id:'front',n:'Front',zoom:3},{id:'light',n:'Lights',zoom:2.6},{id:'rear',n:'Rear',zoom:3},{id:'case',n:'Case',zoom:4}],
 controls,
 menus:{frame:'menu.html',title:'Practice panel',intro:`The ${me} has no menu and no buttons. Connect the parts here, watch the two lights, and check if a signal format fits.`,tabs:[{n:'Lights and signals',items:HT.items.map(o=>({n:o.n,at:o.id=='fmt'?'HDMI':'front',what:o.what,opts:o.o.join(' / '),p:o.p,go:o.id}))}]},
 gaps:['The manual does not give the colours of the lights. Green for LINK and yellow for power come from Roland’s photos.',
 'The two small sockets on the front are not explained: the manual only says that they are not used.',
 'The power label: the manual’s drawing shows “DC 5V/2A”, Roland’s photo shows “DC 5V”. The model follows the photo.',
 'Whether one unit can get its power over the LAN cable is not in the manual, so the guide tells you to power both.',
 'The Roland logo is left off the model on purpose.'],
 build(k){buildHT(k)}});
}
