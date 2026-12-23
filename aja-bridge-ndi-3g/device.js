// AJA BRIDGE NDI 3G guide: content. Explanations are from the BRIDGE NDI 3G manual v1.10; the 3D model is in build.js, the settings in menus.js.
{
const JACK=[['Connector','DIN 1.0/2.3, with a cable to normal BNC in the box'],['Signal','3G-SDI or 1.5G-SDI, 10-bit'],['Audio','Up to 16 channels in the SDI signal, 48 kHz']],
 bank=(id,n,a,e,pr)=>({id,n:`SDI ${a} to ${a+3} (bank ${n})`,label:pr,g:'sdi',what:`Four SDI connectors for bank ${n}. They are inputs when engine ${e} goes from SDI to NDI, and outputs when it goes from NDI to SDI.`,spec:JACK,pos:[['HD','Four separate channels'],['V+K','Two pairs of picture and key'],['4K','One 4K or UltraHD picture over four cables. In the 2SI format at low frame rates, the first two are enough']],
 use:n>2?`The card on this side is upside down, so channel ${a} is on the right. The card prints ${pr}, but the web page counts on to 16.`:'Open the Cabling tab on the web page to see which connectors belong to a tile.',warn:'Two banks always change direction together: 1 with 2, and 3 with 4. Plan your cables before you change it.',try:[['Turn the direction around',n>2?'dir1':'dir0']],p:[7,10,13,70],go:'ca/map'});
const ref=(id,n,e,b)=>({id,n:`Reference input ${n}`,label:'R',g:'sdi',what:`The clock signal for engine ${e}, banks ${b}. It keeps the SDI outputs in step with the rest of the studio.`,spec:[['Connector','DIN 1.0/2.3'],['Signal','Analog Color Black or HD Tri-level sync']],use:'Set SDI Output to Reference on the Video Setup tab.',p:[10,13,52,80],go:'vs/ref'});
const C=[
{id:'power',n:'Power button',g:'run',what:'Turns the unit on and off. Off is standby: the power supplies stay on.',use:'The unit remembers its settings. After power returns, it goes on with the same conversions by itself.',try:[['Turn it on or off','power']],p:[9,21],go:'sy/shut'},
{id:'cover',n:'Front with air holes',g:'run',what:'Cool air goes in here. It leaves at the back and through the top.',warn:'Keep the holes and the top free.',p:[9,12]},
{id:'ears',n:'Rack ears',g:'run',what:'Hold the unit in a 19 inch rack. It takes one rack unit.',use:'The rails in the box click into racks with square holes. For round holes, first take the adapters off with a small Phillips screwdriver.',spec:[['Size','436.88 x 429.26 x 43.18 mm (w x d x h)'],['Weight','8.2 kg'],['In use','5 to 35 °C']],p:[13,80,81]},
{id:'ps',n:'Two power supplies',g:'run',what:'The unit works on one. The second takes over when the first one stops. You can change one while the unit runs.',spec:[['Mains','100 to 240 V AC, 50/60 Hz']],use:'Connect each one to a different mains group.',p:[9,12,81]},
{id:'psled',n:'Power supply light',g:'run',what:'Shows the state of this power supply.',pos:[['Green','On'],['Amber','Connected, but off. Or the system is off with a fault'],['Flashing amber','Too warm: 63 °C. At 70 °C the unit turns itself off. Below 60 °C it starts again']],p:10,go:'st/sys'},
...[bank('b1',1,1,'A','1 2 3 4'),bank('b2',2,5,'A','5 6 7 8'),ref('r1','left','A','1 and 2'),bank('b3',3,9,'B','1 2 3 4'),bank('b4',4,13,'B','5 6 7 8'),ref('r2','right','B','3 and 4')],
{id:'lan1',n:'Network 1 (Media)',g:'net',what:'All NDI signals come in and go out here.',spec:[['Connector','RJ-45, 10 Gb Ethernet'],['Address from the factory','DHCP'],['One HD signal','About 100 to 250 Mb per second']],use:'You can also open the web page through it. AJA prefers a separate network for that.',warn:'AJA advises a 10 Gb network. A 1 Gb network is quickly full.',try:[['Unplug or connect the cable','cab:m']],p:[8,14,79],go:'sy/net1'},
{id:'lan2',n:'Network 2 (Control)',g:'net',what:'Only for the web page, so you can operate the unit from another network.',spec:[['Connector','RJ-45, 10 Gb Ethernet'],['Address from the factory','DHCP']],warn:'It cannot carry video.',try:[['Unplug or connect the cable','cab:c']],p:[8,9,14],go:'sy/net2'},
{id:'usb',n:'Four USB ports',g:'net',what:'For a keyboard and mouse, the USB sound card from the box, or a USB drive with new software.',spec:[['Blue','2 x USB 3.0'],['Black','2 x USB 2.0']],use:'Tap the space bar during start-up for Safe boot and Factory Reset. That works only with a keyboard on these ports.',p:[9,11,18,19],go:'am/spk'},
{id:'vga',n:'Monitor output',g:'net',what:'Connect a VGA monitor to operate the unit without a network. You see almost the same pages.',use:'Press the space bar to leave the start picture. The manual calls this the Kiosk interface.',p:[9,11,22]},
{id:'ipmi',n:'Reserved network port',g:'none',what:'Reserved for IPMI, a way to manage servers. The manual gives no use for it.',p:9},
{id:'com',n:'Unused serial port',g:'none',what:'Not used.',p:9},
{id:'rs422',n:'RS-422 port',label:'RS-422',g:'none',what:'Not used.',p:9}];
const tasks=[
{n:'Turn SDI into NDI',say:'encode, camera to network, sdi naar ndi, convert',steps:['Connect the camera to an SDI connector.','Open the Video Setup tab.','Click the round button until the banks are blue.'],c:['b1','b2'],go:'vs/dir',p:[15,56,61]},
{n:'Turn NDI into SDI',say:'decode, ndi naar sdi, network to monitor',steps:['Open the Video Setup tab.','Click the round button until the banks are orange.','Click a tile and choose the NDI source.'],c:['b3','b4'],go:'io/src',p:[56,67,68]},
{n:'Find out why there is no SDI output',say:'no picture, black, geen beeld, no signal, frame rate, 25p 50p pal ntsc',steps:['Check that the tile has a source and shows a picture.','On the Video Setup tab, set SDI Output to the frame rate family of the source.','Check that Channel Enable is on and Blackout is off.'],go:'vs/rate',p:[51,52,56]},
{n:'Send or receive 4K',say:'uhd, quad link, four cables, 4k groep',steps:['Connect all four cables of one bank. For 2SI at low frame rates the first two are enough.','Open the Video Setup tab.','Choose 4K for that bank.'],go:'io/mode',p:[50,62]},
{n:'Send a picture with transparency',say:'key fill, video and key, alpha, graphics, lower third',steps:['Connect video and key to two connectors next to each other.','Open the Video Setup tab.','Choose V+K for that bank.'],go:'vs/mode',p:[64,65]},
{n:'Lower the delay',say:'latency, vertraging, too late, live interview',steps:['Open the Video Setup tab on the I/O screen.','Choose a smaller buffer for the bank.','Watch the Frame Drop counter. If it keeps growing, choose more.'],go:'io/buf',p:69},
{n:'Fix a stuttering camera or Teams call',say:'ndi hx, jitter, hapert, frame drops, audio out of sync',steps:['Open the channel from the left column.','Switch NDIFrameSync on.','Choose Minimum Buffer for that bank.'],go:'cd/fs',p:[58,69]},
{n:'Make the sound louder or softer',say:'gain, volume, audio level, geluid te hard, te zacht, reference level',steps:['Open the Audio Setup tab.','Change the level below the channel.'],go:'as/lvl',p:[52,53]},
{n:'Fix an NDI receiver without sound',say:'no audio, geen geluid, 16 channels',steps:['Check that the channel is not muted.','Open the Audio Setup tab.','Set Max Audio Channels to 2 or 8.'],go:'as/max',p:53},
{n:'Give a channel a name',say:'rename, label, naam, custom name',steps:['Open Source/Destination.','Type the name in the Custom Name column.'],go:'sd/custom',p:[32,38]},
{n:'Send a test picture',say:'colour bars, color bars, testbeeld, pattern',steps:['Open the channel from the left column.','Switch Test Pattern on.','Choose the pattern.'],go:'ce/tp',p:[58,60]},
{n:'Set all channels at once',say:'preset, everything decode, alles omzetten, quick setup',steps:['Open the Presets tab.','Click the combination you need.'],go:'pr/0',p:53},
{n:'Set a fixed network address',say:'static ip, ip adres, dhcp uitzetten',steps:['Open System Settings.','Click Edit below Network 1 or Network 2.','Choose Static, fill in the addresses and click Apply.'],c:['lan1','lan2'],go:'sy/net1',p:[42,43]},
{n:'Find the unit in the network',say:'web page, browser, ip address, webpagina openen, verbinden',steps:['In Windows, open Network and look for BRIDGE or the serial number.','Double-click it. The web page opens.','Or connect a monitor, keyboard and mouse.'],c:['lan2','vga'],p:[21,22]},
{n:'Go back to the factory settings',say:'factory reset, forgot password, wachtwoord vergeten, fabrieksinstellingen',steps:['Connect a VGA monitor and a USB keyboard.','Turn the unit off and on, and tap the space bar once or twice a second.','Choose Factory Reset, press Return and type Yes.','Sign in with the details on the printed Quick Start Guide.'],c:['usb','vga'],p:[17,18]},
{n:'Install new software',say:'firmware update, bijwerken, upgrade',steps:['Download the software from AJA and unzip it.','Open System Settings and click Browse. Choose the .ajas file.','Click Submit. Leave the power on.'],go:'sy/upd',p:[18,19]},
{n:'Clear problems without a restart',say:'refresh app, vastgelopen, frame drops, reset channels',steps:['Open System Settings.','Click Refresh App. The outputs stop for a few seconds.'],go:'sy/ref',p:[43,78]}];
Guide({
 title:'BRIDGE NDI 3G',intro:'A rack unit that turns 16 SDI signals into NDI network video, or back. Turn the model, tap a part and try the web page.',maker:'AJA Video Systems',example:'4K, buffer, no picture',
 manual:{name:'BRIDGE NDI 3G manual (PDF)',url:'https://www.aja.com/support/item-download/10409/AJA_BRIDGE-NDI-3G_Manual_v1.10.pdf',date:'version 1.10',note:'Page links open the PDF on AJA’s site. AJA may first send you on to its download server; if the PDF then opens at the start, go to the page number shown.'},
 dist:16.5,center:[0,0,0],floor:-.56,controls:C,tasks,build:BNDI_BUILD,
 views:{front:{n:'Front',az:-20,el:18,d:23.5},face:{n:'Front, straight on',az:0,el:0,d:16.5,t:[0,0,5.3]},power:{n:'Power button',az:-14,el:8,d:6,t:[4,0,5.3]},back:{n:'Back',az:158,el:18,d:23.5},backl:{n:'Power and network',az:180,el:3,d:9.5,t:[2.5,0,-5.3]},backr:{n:'SDI connectors',az:180,el:3,d:9.5,t:[-2.5,0,-5.3]}},
 groups:[{id:'run',n:'Power and case'},{id:'sdi',n:'SDI and reference'},{id:'net',n:'Network, screen and USB'},{id:'none',n:'Not used'}],
 start:{n:'Tap any connector',what:'Drag to turn the unit. Tap a part to read what it does. Below the model you can use its web page.'},
 menus:{title:'Working web page',intro:'The unit has no menu of its own on the front. You operate it with this page, in a browser or on a monitor at the back.',frame:'menu.html',tabs:BN_MENUS},
 modelNote:'The 3D model has the size from the manual (p. 80). The front and the back are measured in the photos of the manual (p. 9 and 10).',
 gaps:['The manual does not show the sides, the top or the underside, so those are plain. The top has air holes (p. 9), but no picture shows where. How far the parts stick out is an estimate. AJA’s logo is left off on purpose.',
 'The manual calls the SDI connectors both BNC and DIN 1.0/2.3. The photo shows the small DIN type.',
 'The name of the unit may have 44 characters on p. 16 and 40, but 22 a little further on p. 16. This copy stops at 22.',
 'The manual gives two maximum powers: 245 W and 600 W, depending on the power supply (p. 81).',
 'The manual gives the colour of the lights on the power supplies, but not of the ring around the power button. The ring is green as in the photo and does not change here.',
 'Page 14 names only NDI 4 and 5. The rest of the manual also has NDI 6, the default.',
 'The names, addresses, versions and health values on the web page are examples from the figures. Some figures are from older software, so the version number shown is older than this manual.',
 'Pictures in the tiles are drawn here. The real page shows your own video. Not every test pattern is shown in the manual, so most appear as a name.',
 'The manual describes these in words only: the sign-in window, the questions before a restart, and the steps after a file upload. They appear in our own words.',
 'The speaker and meter buttons of the Audio Monitor are symbols on the real page. Here they are words.',
 'The manual names a setting for 4K transport, Squares or 2SI (p. 58), but shows it in no figure. It is not in this copy.',
 'The manual gives no numbers for the delay of each buffer.'],
 unsure:['How far the connectors and handles stick out.','The top, the sides and the underside.']
});
}
