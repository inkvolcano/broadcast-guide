/* Teradek Cube 155. p 1 and 2 = Cube quick start guide v1, July 2012. p 101 and up = page 1 and up of the Cube Reference Guide v2, December 2011 (web pages, stream types, faults). */
{
const Q='https://d1xl95ab8ijfds.cloudfront.net/Public/Cube/Docs/Teradek_Cube_quick_start_guide_v1_0712.pdf',R='https://cdn.teradek.com/Public/Cube/Docs/Teradek_Cube_Reference_Guide_v2_1211.pdf',BH='https://www.bhphotovideo.com/c/product/859077-REG/Teradek_CUBE_155_Cube_155_HD_SDI_Encoder.html';
const T=(n,say,steps,c,p,go)=>({n,say,steps,c,p,...(go&&{go})}),I=(n,go,p,what)=>({n,go,p,what});
Guide({
title:'Cube 155',maker:'Teradek',example:'go live',
intro:'A small encoder from 2012 that sits on a camera and sends the picture over WiFi, a network or the internet. Tap a part, or try the display and the web pages below.',
manual:{name:'Cube quick start guide v1 (PDF)',url:Q,date:'July 2012',page:n=>n>100?R+'#page='+(n-100):Q+'#page='+n,label:n=>n>100?'reference guide p. '+(n-100):'p. '+n,note:'The web pages, stream types and faults come from the Cube Reference Guide v2 of December 2011. It is older than this model and shows the first Cubes, without a display.'},
sources:[{n:'Cube Reference Guide v2, December 2011 (PDF)',url:R},{n:'B&H: size, battery, card and USB of the Cube 155',url:BH},{n:'Newsshooter: launch of the Cube x55, April 2012',url:'https://www.newsshooter.com/2012/04/11/teradek-launches-new-cube-x55-camera-top-wireless-hd-video-encoder/'}],
dist:14,center:[0,1.2,0],floor:-.88,views:{three:{n:'Overview',az:34,el:24,d:21,t:[-.6,2,0]},front:{n:'Front',az:0,el:3,d:11.5,t:[0,0,0]},right:{n:'Right side',az:90,el:3,d:10,t:[0,0,0]},top:{n:'Top',az:0,el:88,d:14,t:[0,0,0]},left:{n:'Left side',az:-90,el:6,d:12,t:[0,.6,0]}},
extras:[{id:'ant',n:'WiFi antennas',on:true}],
start:{n:'Pick a part',what:'Drag to turn the model. Tap a part to read what it does.'},
groups:[{id:'sys',n:'About the Cube 155',zoom:12},{id:'front',n:'Front',zoom:8},{id:'right',n:'Right side',zoom:7},{id:'top',n:'Top and left side',zoom:11}],
controls:[
{id:'s-sys',n:'What it can do',g:'sys',k:'formats h.264 resolution weight size specs',what:'Turns the video of a camera into an H.264 stream.',spec:[['Video in','SD and HD over SDI. The Cube 255 has HDMI'],['Picture','480i to 1080p30, also 1080i and 720p60'],['Bit rate','250 kb/s to 10 Mb/s'],['Size','89 x 63.5 x 23 mm'],['Weight','226 g']],est:'The values come from the B&H product page. The quick start guide has no table.',p:[1]},
{id:'s-pwr',n:'Battery, USB and memory card',g:'sys',k:'battery micro usb microsd record proxy charge',what:'It has a battery inside for up to two hours, a micro USB port to charge it and set it up, and a slot for a microSD card up to 32 GB. A network cable fits too.',est:'From the B&H product page. The manual does not show where these ports are, so the model leaves them out.',p:[]},
{id:'s-types',n:'Kinds of streams',g:'sys',k:'rtp rtsp rtmp http live quickview livestream protocol',what:'You choose the kind of stream on the Stream Settings page.',spec:[['RTP/RTSP','For computers and Cube decoders nearby'],['RTMP','For internet services'],['Livestream','For an account there'],['HTTP Live','For the browser of an iPhone or iPad'],['Quickview','A second, small stream for iPhone and iPad, without sound']],p:[2,115,116,117,130],go:'rtp'},
{id:'s-web',n:'Web pages',g:'sys',k:'login password admin teracentral browser ip address',what:'You set up the Cube in a browser, or with the app TeraCentral.',use:'The quick start guide prints the first user name and password. Change the password after you log in.',spec:[['On its own WiFi network','172.16.1.1']],p:[1,110,128,140],go:'rtp'},

{id:'oled',n:'Display',label:'No label',g:'front',k:'screen oled menu status',what:'Shows the battery, the connection, the stream and the menus.',p:[1],go:'main'},
{id:'stream',n:'Stream joystick',label:'STREAM',g:'front',k:'red button start stop broadcast record go live',what:'Press it to start or stop a broadcast or a recording. In a menu it brings back the start screen.',pos:[['Left, right','Choose an answer when the Cube asks something'],['Press','Start, stop, or back to the start screen']],p:[1],try:[['Press','live']]},
{id:'menu',n:'Menu joystick',label:'MENU',g:'front',k:'black button joystick navigate',what:'Moves through the menus.',pos:[['Up, down','Choose a line or a character, or show another status screen'],['Left','Back'],['Right, or press','Open or confirm']],p:[1],try:[['Press','menu']]},
{id:'lvid',n:'Video input light',label:'Camera symbol',g:'front',k:'led video signal',what:'The light for the video input.',est:'The guide only names it. It does not explain colors or blinking.',p:[1]},
{id:'lcod',n:'Status light',label:'H.264',g:'front',k:'led encoder status',what:'The light for the status of the encoder.',est:'The guide only names it. It is blue in the photo.',p:[1]},
{id:'lnet',n:'Broadcast light',label:'Cloud symbol',g:'front',k:'led live recording',what:'The light for a broadcast or a recording.',est:'The guide only names it.',p:[1]},
{id:'lerr',n:'Fault light',label:'Triangle with !',g:'front',k:'led error warning',what:'The light for a fault.',est:'The guide only names it.',p:[1]},

{id:'sdi',n:'Video input',label:'SD/HD-SDI',g:'right',k:'sdi bnc camera input hdmi',what:'Takes the picture and sound of the camera.',spec:[['Connector','BNC']],warn:'Some cameras only give a picture after you turn on their video output.',p:[1,139]},
{id:'mic',n:'Sound input',label:'Symbol of a jack',g:'right',k:'audio line microphone 3.5 mm',what:'For a microphone or a line signal.',use:'Choose between this and the sound in the video on the Device Settings page.',spec:[['Connector','3.5 mm stereo jack']],p:[1,106,124]},
{id:'phones',n:'Headphone output',label:'Headphone symbol',g:'right',k:'headset listen audio',what:'To listen to the sound.',spec:[['Connector','3.5 mm stereo jack']],p:[1]},
{id:'dc',n:'Power input',label:'Symbol for direct current',g:'right',k:'lemo 2 pin battery adapter cubit voltage',what:'For the AC adapter, or for a battery plate such as the Cubit.',spec:[['Connector','LEMO, 2 pins'],['Voltage','6 to 28 V']],est:'The voltage comes from the B&H product page.',p:[1]},
{id:'power',n:'Power switch',label:'Power symbol, O and I',g:'right',k:'on off switch',what:'Turns the Cube on and off.',p:[1]},
{id:'lpwr',n:'External power lights',label:'EXT PWR: DC, USB',g:'right',k:'led power usb dc',what:'Two lights, one for the power input and one for USB power.',est:'The guide shows them but does not explain them.',p:[1]},
{id:'lbat',n:'Battery lights',label:'BATTERY: CHG, FLT',g:'right',k:'led charge fault',what:'Two lights for the battery: charging and fault.',est:'The guide shows them but does not explain them. We read the letters as charge and fault.',p:[1]},

{id:'mount',n:'Shoe mount and screw',label:'No label',g:'top',k:'hot shoe 1/4 screw camera mount',what:'Holds the Cube on a camera or a tripod.',spec:[['Screw','1/4 inch']],p:[1]},
{id:'ant',n:'Antennas',label:'No label',g:'top',x:'ant',k:'wifi antenna wireless',what:'Two antennas for WiFi at 2.4 and 5 GHz. They screw on.',p:[1]},
{id:'sma',n:'Antenna connectors',label:'No label',g:'top',off:'ant',k:'rp-sma wifi',what:'Two threaded connectors for the antennas.',spec:[['Type','RP-SMA']],p:[1]},
{id:'case',n:'Housing',g:'top',k:'case aluminum size',what:'The metal housing.',p:[1]},
{id:'hidden',n:'Back and other ports',g:'top',k:'ethernet usb microsd back',what:'The manual has no picture of the back or of the whole left side. So we did not draw the other ports.',p:[]}
],
tasks:[
T('Go live on the internet','uitzenden, stream, youtube, rtmp',['Open Video Setup, Stream Settings on the web page.','Choose RTMP. Enter the server URL and the stream name from your service.','Click Apply. Press the stream joystick to start.'],['stream'],[2,130],'rtmp'),
T('Start and stop a broadcast','go live, starten, stoppen',['On the start screen, press the stream joystick.','Press it again to stop.'],['stream','lnet'],[1,2],'live'),
T('Connect the Cube to a WiFi network','wifi, draadloos, netwerk, wireless',['Press the menu joystick. Open Network Setup, then Configure.','Set Mode to Infrastructure. Then choose Scan and your network.','Enter the password and choose Yes.'],['menu','oled'],[1],'wifi'),
T('Connect a phone or laptop directly to the Cube','ad hoc, master mode, rechtstreeks',['A new Cube makes its own network. Look for its name in the WiFi list of your device.','To get this back, set WiFi Mode to Master.'],['ant'],[1],'mode'),
T('Find the IP address','ip adres, address, network status',['Press the menu joystick and open Network Setup.','Choose Status.'],['oled'],[1],'stat'),
T('Watch the picture on an iPad','monitoring, ipad, iphone, meekijken',['Install the app TeraCentral and join the network of the Cube.','Open the app and tap Play next to your Cube.'],['ant'],[2,111]),
T('Stream to Livestream','livestream account',['On Stream Settings choose Livestream.','Enter your account and the short name of your channel. Click Verify Login.','Click Apply and press the stream joystick.'],['stream'],[2,113],'livestream'),
T('Change the picture quality','bitrate, resolution, kwaliteit, bandwidth',['Open Video Setup, Encoder Settings.','Change the bitrate or the resolution and click Apply.'],['s-web'],[118,119],'enc'),
T('Make a decoder show a Cube','decoder, ontvanger, cube 355, monitor',['On the decoder, press the menu joystick and open Decoder Setup.','Choose Automatic, then the Cube, and confirm.'],['menu'],[2],'dec'),
T('Change the output format of a decoder','output resolution, uitgang',['Open the menu and choose Output Setup.','Set Resolution, Audio or Stereo Mode.'],['menu'],[2],'out'),
T('Fix a stream that breaks up or freezes','hapert, freezing, stottert, drops',['Lower the bitrate or the resolution. The network cannot keep up.'],['s-types'],[139,140],'enc'),
T('Fix a stream without sound','geen geluid, no audio',['Check the sound input on the Device Settings page.','Quickview has no sound. Use the main stream.'],['mic'],[139]),
T('Fix a long delay on an iPad','latency, vertraging, delay',['HTTP Live has a delay of 10 seconds or more. Use Quickview with the app.'],['s-types'],[111,117,139],'http')
],
menus:{title:'Display and web pages',intro:'Copies of the pictures in the two guides. Network names, addresses and values are the examples from those pictures.',frame:'menu.html',tabs:[
{n:'Display',p:[1,2],what:'Use the two joysticks.',items:[I('Start screen','main',1,'Battery, connection and stream.'),I('Main Menu','menu',1,'A/V Setup, Network Setup and System.'),I('Network Select','net',1,'Status or Configure.'),I('WiFi Configuration','wifi',1,'Mode, Scan or Manual.'),I('Select WiFi Network','scan',1,'The networks nearby.'),I('Network Password','pass',1,'Choose character by character.'),I('WiFi Status','stat',1,'Network name and address.'),I('Decoder Setup','strm',2,'For a Cube decoder: choose a stream.'),I('Output Setup','out',2,'For a Cube decoder.')]},
{n:'Web pages',p:[2,115,118,121],what:'Open them in a browser on the same network.',items:[I('Stream Settings, RTP/RTSP','rtp',115,'For your own network.'),I('Stream Settings, RTMP','rtmp',[2,130],'For internet services.'),I('Stream Settings, Livestream','livestream',[2,118],'For a Livestream account.'),I('Stream Settings, HTTP Live','http',117,'For the browser of an iPhone or iPad.'),I('Encoder Settings','enc',[118,119],'Bitrate, resolution and delay.'),I('Network, Wireless','wnet',[121,122],'WiFi settings.')]}
]},
gaps:['The back, and the ports for the network cable, micro USB and microSD.','The pages A/V Setup and System of the display.','The meaning of the lights.'],
unsure:['The size comes from a shop page. The places on the right side, the top and the antennas were worked out from one photo taken at an angle.','The web pages come from the guide of December 2011. A Cube 155 with newer software can look different.'],
build:Cube155
});
}
