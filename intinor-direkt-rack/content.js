/* Explanations for the display menus and the web interface. Shared by the guide page (list) and menu.html (working copy).
   Page triples are [Direkt link, Direkt router, Direkt receiver]. null = not in that guide, so not shown for that unit. */
{
const QS='https://intinor.com/wp-content/uploads/2026/08/Direkt-series-start-up-guide_260331.pdf',W='https://intinor.com/wp-content/uploads/';
window.ID_DOC={
 link:{name:'Direkt link user guide (PDF)',date:'version 4.6.0, 51 pages',url:W+'2018/12/direkt_document_lank_eng.pdf',ds:W+'Direkt-link-rack.pdf',dsn:'Direkt link rack data sheet, revision 4.23, 2026',prod:'https://intinor.com/products/direkt-link/',unit:'Direkt link'},
 router:{name:'Direkt router user guide (PDF)',date:'version 4.8.1, 37 pages',url:W+'2023/08/direkt_document_router_eng.pdf',ds:W+'Direkt-router.pdf',dsn:'Direkt router data sheet, revision 4.23, 2026',prod:'https://intinor.com/products/direkt-router/',unit:'Direkt router'},
 receiver:{name:'Direkt receiver user guide (PDF)',date:'version 4.6.0, 31 pages',url:W+'2018/12/direkt_document_receiver_sdi_eng.pdf',ds:W+'Direkt-receiver.pdf',dsn:'Direkt receiver data sheet, revision 4.23, 2026',prod:'https://intinor.com/products/direkt-receiver/',unit:'Direkt receiver'}};
window.ID_IDM=W+'2026/04/Intinor-Direkt-ManagementIDM-Overview.pdf';
ID_DOC.compact={...ID_DOC.link,ds:W+'Direkt-link-compact.pdf',dsn:'Direkt link compact data sheet, revision 4.23, 2026',prod:'https://intinor.com/catalogue/direkt-link-mobile/direkt-link-compact-mobile/',unit:'Direkt link compact',base:'link'};
ID_DOC.mobile={...ID_DOC.link,ds:W+'Direkt-link-mobile.pdf',dsn:'Direkt link mobile and backpack data sheet, revision 4.23, December 2025',unit:'Direkt link mobile',base:'link'};
ID_DOC.cbackpack={...ID_DOC.compact,prod:'https://intinor.com/catalogue/direkt-link-backpack/direkt-link-compact-backpack/',unit:'Direkt link compact backpack'};
ID_DOC.mbackpack={...ID_DOC.mobile,prod:'https://intinor.com/catalogue/direkt-link-backpack/direkt-link-mobile-backpack/',unit:'Direkt link mobile backpack'};
ID_DOC.hrack={...ID_DOC.link,prod:'https://intinor.com/catalogue/accessories/heimdall-8x-5g/',unit:'Heimdall 5G',base:'link'};
ID_DOC.hlite={...ID_DOC.link,ds:W+'Direkt-link-compact.pdf',prod:'https://intinor.com/catalogue/accessories/heimdall-lite/',unit:'Heimdall lite 5G',base:'link'};
window.ID_PRES=W+'2020/04/Intinor_scalable-remote-productions_2020.pdf';
/* small units without a display. base = whose user guide and settings they share */
ID_DOC.linkbasic={...ID_DOC.link,prod:'https://intinor.com/catalogue/direkt-link-mobile/direkt-link-ndi-basic/',unit:'Direkt link NDI basic',base:'link'};
ID_DOC.routerbasic={...ID_DOC.router,prod:'https://intinor.com/catalogue/direkt-ndi/direkt-router-ndi-basic/',unit:'Direkt router NDI basic',base:'router'};
ID_DOC.dual={...ID_DOC.router,prod:'https://intinor.com/catalogue/options/hw-upgrade-1ru-dual-psu/',unit:'1RU, two power supplies'};
ID_DOC.lite={...ID_DOC.router,prod:'https://intinor.com/catalogue/direkt-router/direkt-router-lite/',unit:'Direkt router lite',base:'router'};
window.ID_QS=QS;
/* page 5 = user guide, "2 of the quick start", "1 of the data sheet" and "15 of the 2020 presentation" open those documents */
window.ID_PAGE=id=>p=>{const n=parseInt(p),s=String(p);if(/product/.test(s))return ID_DOC[id].prod;return (/quick/.test(s)?QS:/presentation/.test(s)?ID_PRES:/IDM/.test(s)?ID_IDM:/data/.test(s)?ID_DOC[id].ds:ID_DOC[id].url)+'#page='+n};
window.ID_MODES=[['SIF','Micro',.25],['SIF','Mini',.5],['Play','Lowest',.9],['PAL','Lower',1.5],['PAL','Standard',1.9],['PAL','Better',2.5],['PAL','Best',3.5],['720p','Lowest',4],['720p','Lower',7],['720p','Standard',10],['720p','Better',14],['720p','Best',20],['1080i','Lowest',4.5],['1080i','Lower',8],['1080i','Standard',11],['1080i','Better',16],['1080i','Best',23]];
window.ID_STEREO=['Stereo','Mono (left+right)','Mono (left)','Mono (right)','Stereo (L+L)','Stereo (R+R)','Stereo (split)'];
const ix={link:0,router:1,receiver:2};
window.ID_TABS=id=>{
 const m=ix[id],u=ID_DOC[id].unit,out=[];let cur;
 const tab=(n,p,what)=>{if(!p[m])return cur={items:[]};cur={n,p:p[m],what,items:[]};out.push(cur)};
 const it=(n,p,what,o={})=>{if(!p[m])return;cur.items.push({n,p:p[m],what:what.replace(/\bUNIT\b/g,u),...o})};
 const q='2 of the quick start',q3='3 of the quick start';
 /* ---------- display ---------- */
 tab('Display: Network',[31,20,17],'Main menu, Network. These settings are only for the port marked IP1. A star in front of a line means that option is in use.');
 it('Test Internet conn.',[[31,q],[20,q],[17,q]],'Checks that the UNIT can reach the Internet and Intinor\u2019s ISS server. A private network without Internet still carries video, but ISS and upgrades then do not work.',{go:'d:net.test'});
 it('Current IP',[[31,q],[20,q],[17,q]],'Shows the addresses the unit has now. You type the IP1 address into a browser to open the web interface.',{go:'d:net.cur'});
 it('Static IP',[[31,q],[20,q],[17,q]],'Gives the unit a fixed address, network mask, gateway and DNS. Nothing changes until you pick Activate static IP at the bottom.',{go:'d:net.static',warn:'Up and down change a digit, left and right move to the next one, and the green key confirms the line.'});
 it('Dynamic IP',[[31,q],[20,q],[17,q]],'Lets the network hand out the address (DHCP). This is how the unit is delivered. Look at Current IP afterwards to see that an address arrived.',{go:'d:net.dyn'});
 it('Modem',[[31,32],null,null],'Lists the connected 4G/LTE modems with the network type, operator and signal. You can also read the SIM number, enter a PIN or PUK code and force 4G.',{at:'only while a modem is connected'});
 it('Show network status',[31,20,17],'Tells whether the cable is connected, the port speed (10, 100 or 1000 Mbps) and full or half duplex.',{go:'d:net.stat'});
 it('Show MAC-address',[31,20,17],'The hardware address of the port. A network manager uses it to make DHCP always give this unit the same IP address.',{go:'d:net.mac'});
 it('Test bandwidth',[31,20,17],id=='link'?'Measures the available bandwidth by sending data to an Intinor server.':id=='router'?'Measures the available bandwidth by sending data to and fetching data from an Intinor server.':'Measures the available bandwidth by fetching data from an Intinor server.',{go:'d:net.bw'});
 tab('Display: Encoder:Streams',[32,null,null],'Main menu, Encoder:Streams. How the picture is compressed and where it is sent.');
 it('Encoding mode',[[32,18,19]],'Chooses the picture size and quality for every video stream. Your own modes are in the submenu custom.',{go:'d:enc.mode',opts:'SIF, Play, PAL, 720p and 1080i modes from 0.25 to 23 Mbit/s'});
 it('Adaptive bitrate',[[32,23]],'Lets the encoder lower and raise its bit rate to what the Internet connection can carry.',{go:'d:enc.adapt',warn:'Works for one stream only, and only with TCP or Bifrost.'});
 const strm=id=>{const e=id?'d:enc.':'d:in1.out.';
  it('List streams',id?[33]:[null,22],'Shows every stream the unit sends. A star means it is active. Press the green key once for details and once more to switch it on or off'+(id?', or to change method, address or port.':'.'),{go:e+'list'});
  it('New UDP stream',id?[[32,33,20]]:[null,[22,10]],'Adds a stream without error correction, to one receiver or to a multicast address. Fill in address and port, then pick Activate stream.',{go:e+'udp'});
  it('New TCP stream',id?[[32,33,21]]:[null,[22,10]],'Adds a stream that resends lost packets. The receiver buffers for a few seconds, so there is more delay.',{go:e+'tcp'});
  it('TCP on request',id?[[32,33,22]]:[null,[22,12]],'Waits for receivers to ask for the stream. Set the TCP port they must use. The unit needs a known address for this.',{go:e+'req'});
  it('New RTP stream',id?[[32,21]]:[null,[22,10]],'UDP with extra information that helps the receiver deal with some transmission errors.',{go:e+'rtp',warn:'Reserve 10 ports, starting with an even number, such as 6010 to 6019.'});
  it('New RTP+FEC stream',id?[[32,21]]:[null,[22,11]],'RTP with extra data, so small losses can be repaired with less delay than TCP. It needs more bandwidth.',{go:e+'fec'});
  it('New Bifrost stream',id?[[32,21]]:[null,[22,11]],'Intinor\u2019s own method and the one the guide advises for live work over the Internet. It can use several connections at once (bonding).',{go:e+'bif'});
  it('UDP smoothing buffer',id?[[32,33]]:[null,[22,23]],'Evens out the bit rate for UDP, RTP, RTP+FEC and Bifrost. Smaller gives less delay. On a network with plenty of capacity it can be 0.01.',{go:e+'buf'})};
 if(id=='link')strm(1);
 tab('Display: IP stream in',[null,21,18],id=='router'?'Main menu, IP stream in 1 to 6. How each input receives its stream.':'Main menu, IP stream in. Several methods can be on together; the first stream that arrives is shown.');
 const I=id=='router'?'d:in1.':'d:in.';
 it('UDP unicast',[null,21,18],'Sets the UDP port and switches unicast reception on.'+(id=='router'?' The same port is the start port for RTP, RTP+FEC and Bifrost.':''),{go:I+'uni'});
 it('UDP multicast',[null,21,18],'Sets the multicast address and port, and switches multicast reception on. The network must support it.',{go:I+'multi'});
 it('TCP (receive)',[null,21,18],'Sets the TCP port on which other units may send a TCP stream to this one.',{go:I+'tcp'});
 it('TCP (on request)',[null,21,18],'Fetches a stream from a Direkt link or Direkt router. Fill in its address and port. TCP on request must be active there.',{go:I+'req'});
 it('Output streams',[null,[21,22]],'Opens the list of destinations this input is sent on to.',{go:'d:in1.out'});
 it('TCP recv. buffer',[null,[21,10],[18,10]],'How long TCP streams are buffered. The guide advises 0.3 to 0.5 s for an interview with studio feedback, and 3 to 10 s for long transmissions without feedback.',{go:I+'buf'});
 if(id=='router'){tab('Display: Output streams',[null,22,null],'Main menu, IP stream in, Output streams. Where the received stream is sent on to.');strm(0)}
 tab('Display: Profiles',[33,23,null],'Main menu, Profiles. A profile is a saved set of settings, for example one for each location.');
 it('Select profile',[[34,28],[23,18]],'Copies a profile into the active settings and uses it at once. The settings that were active are replaced.',{go:'d:prof.sel'});
 it('Save new profile',[[33,28],[23,18]],'Saves the active settings as \u201cnew profile #1\u201d, \u201c#2\u201d and so on. Renaming and editing are only possible in the web interface.',{go:'d:prof.save'});
 tab(id=='link'?'Display: Audio, advanced, recording':id=='router'?'Display: Recording':'Display: Audio and test picture',[34,23,18],'The other lines of the main menu.');
 it('View audio levels',[34,null,[18,19]],'Three views of the audio level: bars, exact numbers with a clip counter, and all channels together. The green key switches views, left and right choose the audio track'+(id=='link'?', and up and down choose incoming or outgoing audio.':'.'),{go:'d:aud',warn:'To reset the clip counter, leave with the red cross and come back with the green key.'});
 it('Aspect ratio (SD)',[[34,35]],'Tells receivers whether an SD picture is 16:9 or 4:3. It does not change the picture and never adds black bars.',{opts:'auto, 16:9, 4:3',at:'Advanced, Video input'});
 it('Mono/Stereo',[35],'Chooses which audio channels are sent. Mono saves bandwidth. The left + left and right + right choices make stereo from one microphone.',{opts:'Stereo, mono (left + right), mono (left), mono (right), stereo (left + left), stereo (right + right), stereo (split and duplicated)',at:'Advanced, Built-in encoding modes'});
 it('Audio tracks',[35],'Switches audio tracks on or off. Turn off tracks you do not use to save bandwidth.',{at:'Advanced, Built-in encoding modes'});
 it('Start/Stop recording',[[35,26,27],[23,16,17]],'Records the stream on a connected USB drive or internal disk. A new file starts after every 1 GB. This works on all encoders and IP inputs together.',{go:'d:rec',at:'only while storage is connected'});
 it('Recording status',[[35,36],23],'Shows the free space. Pressing the up arrow here lets you format the storage unit.',{go:'d:recs',at:'only while storage is connected',opts:'File systems: FAT32 (files up to 4 GB), NTFS, ext3'});
 it('Activate test picture',[[36,27],null,[19,15]],id=='link'?'Sends colour bars with time and time code instead of the input, so you can test the whole chain without a camera.':'Plays out colour bars with time and time code, so you can test what is connected to the output.',{go:'d:test'});
 it('Upgrade from USB',[[30,26]],'Installs software from a USB stick.',{go:'d:upg',at:'only while a stick with Intinor firmware is connected'});
 /* ---------- web interface ---------- */
 const S={link:[37,38,39,40],router:[25,26,26,27],receiver:[20,21,21,22]}[id];
 tab('Web: log in and status',[36,24,19],'Open https:// and the address of the unit in a browser. From a laptop on IP2 you can use direkt.intinor.se.');
 it('Log in',[[37,q3],[24,q3],[20,q3]],'The unit is delivered with user admin and password 1234. The browser first warns about the certificate, which is normal here.',{warn:'Change the password under System, above all if the unit can be reached from the Internet.'});
 it('Status',[37,25,20],id=='link'?'Shows the state of the unit, its inputs and its destinations, with picture format and aspect ratio for each input. A destination that cannot be reached shows an error.':id=='router'?'Shows the state of the unit, its inputs and its destinations. A destination that cannot be reached shows an error.':'Shows the state of the unit, its inputs and outputs. The links below Input signal open the incoming picture and its details.');
 tab('Web: active settings',[37,25,20],'What the unit is using right now.'+(id=='receiver'?'':' Everything here can be saved in a profile.'));
 it('Networks',[[37,25],[25,14],[20,13]],'Settings for the network ports, including IP2, which cannot be set from the display.'+(id=='link'?' Status and settings of optional 4G/LTE modems are here too.':''),{warn:'If you change the address you are connected through, you lose the connection. Read the new one under Current IP on the display.'});
 it('IP2 as management',[25,15,14],'IP2 normally works like the LAN side of a home router: it gives a connected laptop an address, the Internet and the web interface. It can instead be an extra Internet connection.',{warn:'Do not connect IP2 to an office network while it is in management mode. It would hand out addresses there.'});
 it('Encoder: encoding mode',[[38,18,19]],'Choose a built-in encoding mode or one you made yourself.');
 it('Encoder: destinations',[[38,13,15]],'Add the streams to send: method, address and port of each receiver. A typical first port is 6010.');
 it('Output streams',[null,[23,22,14]],'Add or remove the destinations a received stream is sent on to. These are the same settings as Output streams on the display.');
 it('RTMP for web TV',[[22,15,43],[11,30]],'Sends to a streaming provider. Fill in the URL and stream name they gave you. This can only be set in the web interface.',{warn:'If a firewall blocks TCP port 1935, RTMPT sends the same through port 80. It needs more bandwidth.'});
 it('Advanced',[38],'Make your own encoding modes and save them in a profile. All advanced settings of one profile can be copied to another.');
 it('IP stream in',[null,25,[20,21]],'Settings for each input. Units that often send to this one are listed, so you can switch off those not in use.');
 it('Access control',[null,[25,16],[20,14,15]],'Decides who may send to this unit, by IP address or by the key of a Direkt link. Without it, the unit locks to the first sender that arrives.',{warn:'With keys, the clocks of sender and receiver may differ by less than 30 seconds.'});
 it('Video format',[null,null,21],'Automatic plays out the format that comes in. Choose a fixed format, such as SD PAL or 720p/50, to have the picture scaled to it.');
 it('TCP receive buffer',[null,[25,10],[21,10]],'The same buffer as in the display menu. Short for interviews, longer for safe one-way transmission.');
 tab('Web: profiles',[38,25,null],'Saved sets of settings.');
 it('Profiles',[[38,28],[25,18]],'Save the active settings as a new profile, and choose, rename, change or delete profiles. The keypad can only choose and save them.');
 tab('Web: system',[38,25,21],'These settings are not part of a profile.');
 it('Login and users',[38,25,21],'Change the admin password, and add users who may only view or control certain parts.');
 it(id=='link'?'Sender key':'Access key',[38,26,null],'The key of a Direkt link. Copy it into a receiver or router that uses access control, so that it accepts this unit.'+(id=='router'?' The guide says a Direkt router has no key of its own: use the key of the Direkt link that made the stream, or the IP address of the router.':''));
 it('Time and date',[38,26,null],'Used for the names of recorded files. A unit that is connected to ISS gets the time by itself.');
 it('Custom test picture',[39,null,21],'Use your own PNG as the background, with your own text, time and time code.',{opts:'1920x1080, 1280x720, 1024x576, 720x576, 720x480'});
 it('Managing settings',[39,26,21],'Saves a backup of all settings as an XML file. Intinor can use the same file to help find a fault.');
 it('Software upgrade',[[39,40],26,22],'Shows the available versions and installs one. Stable is for daily use, beta has newer functions, and testing is not for production.',{warn:'It takes about 30 seconds and ends with a restart. Do not switch the unit off while the display shows the upgrade.'});
 it('System restart',[40,27,22],'Three ways to restart, from a short interruption to the same effect as pulling the power cord.',{opts:'Restart all streams (about a second), full system reboot, power cycle system'});
 tab('Web: files',[40,27,null],'Only there while storage is connected or the unit has the video mixer option.');
 it('Recorded files',[40,27,null],'Lists what the unit recorded, with date and length. You can download files or delete them.');
 it('All files',[40,27,null],'Everything on the storage, so you can delete large files to make room.');
 /* ---------- reference ---------- */
 tab('Firewall ports',[43,30,23],'What a network manager must open. The quick start guide from 2026 has the newest list.');
 const q5='5 of the quick start';
 it('Remote management (ISS)',[[45,q5],[32,q5],[25,q5]],'Port 22017 out to iss.intinor.se, over TCP and UDP. The quick start also asks for TCP 443 out to the same server for bonding.');
 it('Software upgrades',[[45,q5],[32,q5],[25,q5]],'TCP port 9022 out to upgrade-direkt.intinor.se, and TCP 443 out to intinor.se for version information.');
 it('Video streams',[[44,46,q5],[31,33,q5],[24,26,q5]],'The ports you chose yourself. The guide suggests ten in a row, over both TCP and UDP, such as 6010 to 6019 for the first stream and 6020 to 6029 for the next.');
 it('RTMP',[[43,46],[30,33],null],'TCP port 1935 out.');
 it('Web interface',[45,32,25],'TCP port 443 in, plus port 80 for downloading files. This is not needed when you work through ISS.');
 it('Time server',[q5,q5,q5],'Port 123 out, only for an external NTP server.');
 return out};
/* IDM works with every unit. The Direkt link compact and mobile have no display, and they have modems and Wi-Fi that the rack does not. */
const base=window.ID_TABS,o=n=>n+' of the IDM overview',I=[
 ['Log in to IDM','4 of the quick start','Open idm.intinor.se and use the login you got from Intinor. The unit only needs an Internet connection. Intinor used to call this system ISS, and the user guides still do.'],
 ['Networks',o(5),'The start page lists your networks and the units in them, with their state. Pick a unit to open it.','i:nets'],
 ['Search',o(5),'Finds a unit or network by model, number, description, software version or network name. Press Enter to open the first one.','i:search'],
 ['Unit overview',o(6),'Shows one unit: connection, processor and memory load and network ports at the top, and below that every input, output and what uses it.','i:unit'],
 ['Menu on the left',o(8),'Lists the inputs, mixers, encoders and outputs of the unit, and its settings. Lines that are off or unavailable are grey.','i:menu'],
 ['Smart links',o(9),'Buttons that take you straight from an output to the input that feeds it, and the other way round.','i:link'],
 ['Router panel',[o(10)],'Shows how the picture runs through the unit. Connect a source to a destination in the X-Y view, or drag it there in Drag to connect.','i:router'],
 ['Filter in the router panel',o(10),'Hides inputs that are unavailable or have no content, so that you only see what you can use.','i:filter'],
 ['Smart alerts',o(11),'Sends an e-mail or SMS when a unit disconnects, a stream is missing, the temperature is abnormal or hardware fails. Intinor support can get the same message. The overview does not show the page where you set this up.'],
 ['Monitor network',o(13),'Shows all streams of all units in a network at once as coloured bars on one time line.','i:mon'],
 ['Details on the time line',o(14),'Point at a bar to read what went wrong at that moment. In this copy you tap it. All bars share one time line, so you can see where a fault started.','i:tip'],
 ['Report a problem',o(15),'Four steps: Report problem, confirm, mark the streams that have a fault and press Continue, then describe it. Logs go along by themselves.','i:report'],
 ['Your own names',o(18),'Give each unit and input a name you recognise. The name replaces the standard one in the menu.','i:name'],
 ['Light or dark theme',o(18),'The button at the top right changes the colours.','i:theme'],
 ['Users and two-step login',o(20),'Each user gets rights that fit their role. If two-factor login is required, users set it up the next time they log in.'],
 ['REST API',o(17),'IDM is built on an open programming interface, so other systems can work with it.']];
window.ID_TABS=id=>{const modem=id=='compact'||id=='mobile',c=ID_DOC[id].base,L=base(c||id);
 const T={n:'IDM: remote management',p:id=='lite'?['3 of the IDM overview',19]:c=='link'?['3 of the IDM overview',29]:['3 of the IDM overview'],what:c?'This unit has no display. Intinor points to IDM, its web page for all units, to check and control it from anywhere.':'Intinor\u2019s web page to check and control all units from anywhere.',items:I.map(([n,p,what,go])=>({n,p,what,...(go?{go}:{})}))};
 if(!c)return [...L,T];
 const W=L.filter(t=>!/^Display/.test(t.n));
 for(const t of W)t.items=t.items.filter(x=>x.n!='IP2 as management'||true).map(x=>({...x,what:x.what.replace(', including IP2, which cannot be set from the display',', IP1 and IP2').replace(' Status and settings of optional 4G/LTE modems are here too.',modem?' Status and settings of the 4G/LTE modems are here too.':'$&').replace(' These are the same settings as Output streams on the display.','').replace('The same buffer as in the display menu. ','').replace(' The keypad can only choose and save them.',''),warn:x.warn&&x.warn.replace('Read the new one under Current IP on the display.','IDM shows the new address.').replace('while the display shows the upgrade','during the upgrade')}));
 const sr=W.flatMap(t=>t.items).find(x=>x.n=='System restart');sr.what='Restart all streams, or restart the whole system.';sr.opts='Restart all streams (about a second), full system reboot. The guide has \u201cPower cycle system\u201d for rack units only.';
 if(modem){const a=W.find(t=>/active/.test(t.n));a.items.splice(2,0,
  {n:'4G modems and SIM cards',p:[31,32,37,25],what:'Shows each modem with its network, operator and signal. Enter the APN from your SIM provider here. You can also read the SIM number, enter a PIN or PUK code and force 4G.',warn:'A modem that is forced to 4G does not fall back to 3G.'},
  {n:'Wi-Fi',p:[37,29,'2 of the data sheet'],what:'The unit can join a Wi-Fi network or be a hotspot itself. The user guide says you can set up the unit from an app over its hotspot.'})}
 return [T,...W]};
/* jobs for the search. Steps only from the user guides and the quick start guide. */
window.ID_TASKS=id=>{const b=ID_DOC[id].base||id,rack=!ID_DOC[id].base,q=n=>n+' of the quick start',up={link:39,router:26,receiver:22}[b],rec={link:[26,27],router:[17]}[b],web='web interface';
 return [
 {n:'Start the unit for the first time',say:'switch on, turn on, begin, aanzetten, opstarten, no picture',c:['ip1','power'],...(rack?{steps:['Connect your Internet cable to IP1.','Switch the unit on.','On the display, open Network, choose Test Internet conn. and press the green key.'],p:[q(1),q(2)]}:{steps:['Connect your Internet cable to IP1.','Switch the unit on.','This unit has no display, so check the connection in IDM.'],p:[q(1)]})},
 ...(rack?[{n:'Give the unit a fixed IP address',say:'static IP, network address, vast adres, gateway, DNS',steps:['Press the green key and open Network, then Static IP.','Enter the IP address, network mask, gateway and DNS. Up and down change a digit, left and right move, and the green key confirms each line.','Go to Activate static IP and press the green key.'],c:['ip1'],go:'d:net.static',p:[q(2)]},
 {n:'Let the network give the address',say:'DHCP, dynamic IP, automatic address, automatisch adres',steps:['Press the green key and open Network, then Dynamic IP.','Press the green key to switch it on, and once more to confirm.'],c:['ip1'],go:'d:net.dyn',p:[q(2)]}]:[]),
 {n:'Open the settings with a laptop',say:'web interface, log in, login, password, configure, setup, inloggen, wachtwoord',steps:['Connect the laptop to IP2 with a network cable.','Open http://direkt.intinor.se in the browser.','Accept the security warning.','Log in with user name admin and password 1234.','Change that password under the System tab.'],c:['ip2'],p:[q(3)]},
 {n:'Check the unit from anywhere',say:'remote, IDM, ISS, monitor, supervise, op afstand',steps:['Go to idm.intinor.se.','Log in with the details you got from Intinor.'],go:'i:nets',p:[q(4)]},
 ...(id=='compact'||id=='mobile'?[{n:'Set up a SIM card',say:'mobile data, 4G, APN, simkaart',steps:['Get the APN from your SIM card provider.','Enter it in the web interface, on the network tab of the active settings.'],c:['sim'],p:[37]}]:[]),
 ...(rec?[{n:'Record to a USB stick or disk',say:'recording, opnemen, save video, storage, USB',steps:rack?['Connect a storage unit to USB.','Start the recording in the display menu or the web interface.','While it records, the menu line changes to stop recording.']:['Connect a storage unit to USB.','Start and stop the recording in the web interface.'],c:rack||id=='compact'||id=='mobile'?['usb']:['usbr'],p:rec}]:[]),
 ...(b=='link'?[{n:'Watch the outgoing stream on a computer',say:'VLC, preview, bekijken',steps:['Switch on TCP on request in the unit.','Open the stream in VLC over TCP.'],p:[26]}]:[]),
 {n:'Update the software',say:'upgrade, firmware, new version, bijwerken',steps:['Make sure the unit is connected to the Internet.','Open the upgrade page in the web interface and pick the newest stable software.','Do not switch the unit off during the upgrade. It restarts afterwards.'],p:[up]}]};
}
