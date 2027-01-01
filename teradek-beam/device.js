/* Teradek Beam TX and RX. p = printed page of the Beam User Manual v1.1, October 2014 (page of the file = printed + 2). */
{
const U='https://www.manualsdir.com/manuals/594800/teradek-beam.html',X=['tx'],Y=['rx'],T=(n,say,steps,c,p,go,m)=>({n,say,steps,c,p,...(go&&{go}),...(m&&{m})}),I=(n,go,p,what,opts)=>({n,...(go&&{go}),p,what,...(opts&&{opts})});
Guide({
title:'Beam',maker:'Teradek',example:'bitrate',
intro:'A link that sends HD video up to 800 metres over its own WiFi at 5 GHz. The TX sits on the camera, the RX gives the picture back. Tap a part, or try the web pages below.',
manual:{name:'Beam User Manual v1.1 (ManualsDir)',url:U,date:'14 October 2014',page:n=>U+'?page='+(n+2),label:n=>'p. '+n},
sources:[{n:'Newsshooter: the Beam at IBC, September 2014',url:'https://www.newsshooter.com/2014/09/15/ibc-2014-video-teradek-show-new-beam-long-range-wireless-transmitterreceiver-with-low-latency/'}],
models:[{id:'tx',n:'Beam TX'},{id:'rx',n:'Beam RX'}],
dist:20,center:[0,0,0],floor:-1.3,views:{three:{n:'Overview',az:-26,el:26,d:25,t:[2.6,0,0]},front:{n:'Front',az:0,el:3,d:15},rear:{n:'Back',az:180,el:3,d:15},side:{n:'Antenna side',az:78,el:14,d:16},top:{n:'Top',az:0,el:88,d:20,t:[1.5,0,0]}},
extras:[{id:'ant',n:'Antennas',on:true},{id:'plates',n:'Battery plates',on:true}],
start:{n:'Pick a part',what:'Drag to turn the model. The two buttons above it choose the TX or the RX.'},
groups:[{id:'sys',n:'About the Beam',zoom:22},{id:'front',n:'Front',zoom:10},{id:'rear',n:'Back',zoom:10},{id:'case',n:'Housing and antennas',zoom:20}],
controls:[
{id:'s-sys',n:'What it can do',g:'sys',k:'range delay latency formats weight size h.264',what:'Sends one picture with stereo sound, and a talkback line in both directions.',spec:[['Range','Up to 800 m in sight, at 12 Mbps'],['Delay','70 to 80 ms'],['Video','480i to 1080p60 over SDI'],['Bit rate','Up to 30 Mbps over WiFi, 50 Mbps over a cable'],['Receivers','4 over WiFi. No limit on a cable with multicast'],['Size','323 x 30 x 118 mm, with antennas'],['Weight','520 g, or 695 g with battery plates']],p:[1,23,24]},
{id:'s-net',n:'WiFi channels',g:'sys',k:'ssid channel frequency 36 44 149 157 interference password',what:'You choose a channel by its network name, on the Beam itself.',spec:[['Channel 36','TeradekBeam_00, 04, 08'],['Channel 44','TeradekBeam_01, 05, 09'],['Channel 149','TeradekBeam_02, 06, 10'],['Channel 157','TeradekBeam_03, 07, 11']],use:'The TX and the RX must use the same name. The password follows from the name: see page 22.',p:[9,22]},
{id:'s-ip',n:'Addresses',g:'sys',k:'ip address web page browser rtsp url vlc',what:'You open the web pages in a browser.',spec:[['TX over WiFi','192.168.2.1'],['RX over WiFi','192.168.2.2'],['TX over a cable','192.168.0.161'],['RX over a cable','192.168.0.162'],['Stream','rtsp://(address of the TX):8554/stream']],warn:'The web pages have no login in the manual. Anyone on the network can open them. The second sentence is our conclusion.',p:[8,22,23,26],go:'tx:info'},

{id:'lpwr',n:'Power light',label:'Power symbol',g:'front',k:'led power',what:'Shows if the Beam has power.',p:[4,6]},
{id:'lvid',n:'Video light',label:'Camera symbol',g:'front',m:X,k:'led video input',what:'Lit: there is a picture at the input and the TX sends it.',p:[4]},
{id:'lvid',n:'Video light',label:'Camera symbol',g:'front',m:Y,k:'led video output',what:'Lit: the RX gives a picture. Blinking: no picture at the output.',p:[6]},
{id:'llnk',n:'Link light',label:'Cloud symbol',g:'front',m:X,k:'led connection link',what:'Lit: a receiver is connected.',p:[4]},
{id:'llnk',n:'Link light',label:'Cloud symbol',g:'front',m:Y,k:'led connection link',what:'Lit: the RX receives video from the TX.',p:[6]},
{id:'lflt',n:'Fault light',label:'Triangle with !',g:'front',k:'led error warning',what:'Lit while the Beam starts, or after an error.',p:[4,6]},
{id:'oled',n:'Display',g:'front',k:'oled screen status menu',what:'Shows the status and the menus.',use:'The start screen shows WiFi or cable, the mode, the picture format, and the bit rate (TX) or decoder number (RX).',p:[4,6,9]},
{id:'status',n:'Status joystick',label:'STATUS',g:'front',k:'red button joystick status screens',what:'Press it to leave the menu or to see the next status screen.',pos:[['Main','Connection, mode and picture'],['WiFi','Network name and address'],['Ethernet','Address on the cable'],['System','Serial number and firmware version']],p:[4,6,9]},
{id:'menu',n:'Menu joystick',label:'MENU',g:'front',k:'black button joystick settings',what:'Opens the menu and moves through it.',p:[4,6,9]},
{id:'rs422',n:'Serial port',label:'SERIAL',g:'front',k:'rs-422 remote control camera data',what:'Carries a remote control signal between the TX and the RX, both ways.',spec:[['Type','RS-422 on RJ-45'],['Pins 1 and 2','In, plus and minus'],['Pins 3 and 6','Out, plus and minus']],warn:'It looks like the network port next to it. Do not swap them.',p:[4,6,27],go:'tx:ser'},
{id:'lan',n:'Network port',label:'LAN',g:'front',k:'ethernet rj45 cable network',what:'For the web pages, or to send the video over a cable.',spec:[['Speed','10/100 Mbit/s']],use:'To send over the cable, open the WiFi menu and choose Ethernet LAN, on both units.',p:[4,6,7],go:'tx:net'},

{id:'dc',n:'Power input',label:'7-17VDC',g:'rear',k:'lemo power adapter battery voltage pins',what:'For the AC adapter or a battery cable.',spec:[['Connector','LEMO 0B, 2 pins'],['Voltage','7 to 17 V, 12 W'],['Pin 1, near the red dot','Minus'],['Pin 2','Plus']],warn:'The other way round damages the Beam. Test a home-made cable with nothing else connected.',p:[5,7,24,26]},
{id:'power',n:'Power switch',label:'I and O',g:'rear',k:'on off switch',what:'I is on, O is off. Starting takes about 45 seconds.',p:[5,7]},
{id:'usb',n:'USB port',g:'rear',k:'usb firmware update stick',what:'Only for new firmware.',p:[5,7]},
{id:'ifbo',n:'Talkback output',label:'IFB OUT',g:'rear',k:'intercom talkback headphone ifb',what:'The voice from the other side.',spec:[['Connector','Mini jack, stereo']],use:'Turn IFB on in the Audio menu of both units.',p:[5,7,10]},
{id:'ifbi',n:'Talkback input',label:'IFB IN',g:'rear',k:'intercom talkback microphone ifb',what:'Your voice, to the other side.',spec:[['Connector','Mini jack, stereo']],use:'Turn IFB on in the Audio menu of both units.',p:[5,7,10]},
{id:'sdiin',n:'Video input',label:'3G-SDI IN',g:'rear',m:X,k:'sdi bnc camera input',what:'For the camera, with sound in the signal.',p:[5,7]},
{id:'loop',n:'Looped video output',label:'3G-SDI LOOP',g:'rear',m:X,k:'sdi loop monitor output',what:'Gives the input signal again, for example for a monitor.',p:[5]},
{id:'aout',n:'Sound output',label:'AUDIO OUT',g:'rear',m:Y,k:'program audio headphone output',what:'The sound of the program.',spec:[['Connector','Mini jack, stereo']],p:[7,23]},
{id:'sdiout',n:'Video output',label:'3G-SDI OUT',g:'rear',m:Y,k:'sdi bnc monitor output',what:'The received picture and sound.',p:[7]},

{id:'ant',n:'Antennas',g:'case',x:'ant',k:'wifi antenna 5 ghz',what:'Three on the TX and three on the RX. Fit them before you turn the power on.',est:'The advice to do that before power on follows the order of the steps on page 7.',p:[3,7,24]},
{id:'sma',n:'Antenna connectors',g:'case',off:'ant',k:'sma antenna socket',what:'Three threaded connectors at one end of the housing.',est:'The manual does not name the type. The distance between them was estimated.',p:[3,24]},
{id:'case',n:'Housing',g:'case',k:'size metal',what:'You can hold it upright, with the antennas up, or flat.',p:[3,24]},
{id:'pcam',n:'Plate to the camera',g:'case',m:X,x:'plates',k:'gold mount anton bauer camera battery plate',what:'Fits on the battery plate of the camera, with three studs.',est:'The photos show an Anton/Bauer plate from the front and the back only. There is also a V-mount version.',p:[3,4,5,7]},
{id:'pbat',n:'Plate for the battery',g:'case',m:X,x:'plates',k:'gold mount battery plate power',what:'Holds the battery behind the Beam.',est:'Drawn after the photos of the front and the back. The rest of the plate was estimated.',p:[3,4,5,7]}
],
tasks:[
T('Set up the link','verbinden, connect, start',['Connect the camera to SDI IN of the TX and a monitor to SDI OUT of the RX.','Fit the antennas, connect power and turn both on.','Wait about 45 seconds until the link light is on.'],['llnk','power'],[7]),
T('Change the WiFi channel','kanaal, interference, storing, frequency',['Open the menu and choose WiFi.','Choose another network name. Do the same on the other unit.'],['menu'],[9]),
T('Change the bit rate','bitrate, quality, kwaliteit, breaking up',['On the TX open the menu, then Encoder, Bitrate.','Choose 5 to 30 Mbps. A lower value is steadier at a distance.'],['menu'],[9,13],'tx:enc',X),
T('Send to more than one receiver','multicast, meerdere ontvangers, four receivers',['On every unit open the Streamer menu and set Mode to Multicast.','Give each RX its own number in the Decoder menu.'],['menu'],[7,10],'tx:stream'),
T('Send over a network cable','ethernet, lan, kabel',['Connect LAN of both units to a network switch.','On both, open the WiFi menu and choose Ethernet LAN.'],['lan'],[7,9]),
T('Watch the stream on a computer','vlc, rtsp, laptop, meekijken',['On the TX open the Streamer menu. Turn RTSP Server on and set Encapsulation to RTP.','Open rtsp://192.168.2.1:8554/stream on a computer in the WiFi network of the Beam.'],['s-ip'],[8,10,23],'tx:stream'),
T('Talk to the camera operator','talkback, intercom, ifb, spreekverbinding',['On both units open the Audio menu and turn IFB on.','Use IFB IN to speak and IFB OUT to listen.'],['ifbi','ifbo'],[10]),
T('Open the web pages','browser, instellingen, ip address',['Join the WiFi network of the Beam with your computer. It needs 5 GHz.','Open 192.168.2.1 for the TX or 192.168.2.2 for the RX.'],['s-ip'],[8,22,23],'tx:info'),
T('Send a remote control signal','rs-422, remote, camera control',['Connect the controller and the camera to the SERIAL ports.','Set the same baud rate on both units.'],['rs422'],[15,27],'tx:ser'),
T('Reset everything','factory default, fabrieksinstellingen',['Open the menu and choose Factory Default.','Choose Reset All Settings. The Beam restarts.'],['menu'],[10])
],
menus:{title:'Menus and web pages',intro:'The web pages are copies of the pictures in the manual, with the values shown there. The manual describes the menus of the display only in words, so they are a list.',frame:'menu.html',tabs:[
{n:'Web pages of the TX',p:[11],what:'Open 192.168.2.1 over WiFi or 192.168.0.161 over a cable.',items:[I('System Info','tx:info',11,'Status of the picture and the link.'),I('Streaming Control','tx:stream',12,'One or more receivers, and the kind of stream.'),I('Encoder Control','tx:enc',13,'Quality and talkback.'),I('Network Configuration','tx:net',14,'Addresses.'),I('Serial Port Configuration','tx:ser',15,'For remote control.'),I('Firmware Upgrade','tx:fw',16,'New software.'),I('Reboot System','tx:rb',16,'Restart.')]},
{n:'Web pages of the RX',p:[17],what:'Open 192.168.2.2 over WiFi or 192.168.0.162 over a cable.',items:[I('System Info','rx:info',17,'Status of the link.'),I('Streaming Control','rx:stream',18,'Where the RX looks for the TX.'),I('Network Configuration','rx:net',19,'Addresses.'),I('Serial Port Configuration','rx:ser',20,'For remote control.')]},
{n:'Display of the TX',p:[9,10],what:'Open it with the menu joystick.',items:[I('Encoder','',9,'Quality of the stream.','Bitrate (5 to 30 Mbps), Frame rate (Same as input, 25, 30, 50, 60)'),I('WiFi','',9,'Network name with its channel, or the cable.','TeradekBeam_00 to TeradekBeam_11, Ethernet LAN'),I('Streamer','',10,'Kind of stream.','Mode (P2P, Multicast), Encapsulation (RTP, UDP TS), RTSP Server'),I('Audio','',10,'Sound and talkback.','Mode (Stereo, Mono, Disabled), IFB (Enabled)'),I('Factory Default','',10,'Resets all settings and restarts.','Reset All Settings')]},
{n:'Display of the RX',p:[10],what:'Open it with the menu joystick.',items:[I('Decoder','',10,'Number of this receiver. There are four.'),I('WiFi','',10,'The same choices as on the TX.'),I('Streamer','',10,'Kind of stream.','Mode (P2P, Multicast), RTSP Server'),I('Audio','',10,'Talkback.','IFB (Enabled)'),I('Factory Default','',10,'Resets all settings and restarts.','Reset All Settings')]}
]},
gaps:['The large flat sides of the housing, and the plates seen from above or below.','The look of the menus on the display.'],
unsure:['The manual gives 323 x 30 x 118 mm. We read 323 mm as the length with antennas, because the photos give a housing of 177 mm.','The plates of the TX were drawn from two photos. Their depth was estimated.','The shape of the antennas comes from a small photo and the faint drawing behind the text of the manual.'],
build:BeamModel
});
}
