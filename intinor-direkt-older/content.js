/* Texts for the older Intinor Direkt units, shared by the guide page and menu.html. Everything comes from Intinor's Swedish user guides of
   software 2.12.0, told in our own words. Page lists are [400SDI rack, 400HDSDI, 400SDI mobil, router 2000IP, receiver SDI]; null = not in that guide. */
{
const W='https://intinor.com/wp-content/uploads/2015/09/direkt_dokument_',D=(f,unit,n,pages)=>({url:W+f+'.pdf',unit,name:n+' user guide, in Swedish (PDF)',date:'version 2.12.0, '+pages+' pages'});
window.IO_DOC={o400:D('400sdi','Direkt link 400SDI','Direkt-l\u00e4nk 400SDI',41),ohd:D('400hdsdi','Direkt link 400HDSDI','Direkt-l\u00e4nk 400HDSDI',41),omob:D('400sdi-mobil','Direkt link 400SDI mobile','Direkt-l\u00e4nk 400SDI mobil',45),orouter:D('2000ip','Direkt router 2000IP','Direkt-router 2000IP',33),orx:D('mottagare_sdi','Direkt receiver SDI','Direkt-mottagare SDI',29)};
window.IO_FILE=f=>W+f+'.pdf';
/* data sheets: link 400SDI and receiver in English, 400HDSDI and router in Swedish */
const U='https://intinor.com/wp-content/uploads/',sh=(i,f,n)=>{IO_DOC[i].ds=U+f;IO_DOC[i].sn=n};
sh('o400','2015/08/Lank400SDI-ENG.pdf','Direkt link 400SDI data sheet, 2015');sh('omob','2015/08/Lank400SDI-ENG.pdf','Direkt link 400SDI data sheet, 2015');sh('ohd','2013/05/Lank400SDI-SWE.pdf','Direkt link 400SDI and 400HDSDI data sheet, 2013, in Swedish');
sh('orouter','2015/03/Direkt-router.pdf','Direkt router 2000IP data sheet, 2015, in Swedish');sh('orx','2015/08/Direkt-receiver.pdf','Direkt receiver data sheet, 2015');
window.IO_IX={o400:0,ohd:1,omob:2,orouter:3,orx:4};
window.IO_PAGE=id=>p=>(/data/.test(p)?IO_DOC[id].ds:IO_DOC[id].url)+'#page='+parseInt(p);
/* ---------- the display: 4 lines of 20 characters, only as pictured ---------- */
const pad=(t,n=20)=>{t=String(t).slice(0,n);const p=Math.floor((n-t.length)/2);return(' '.repeat(p)+t).padEnd(n)},head=t=>{const n=20-t.length,a=Math.floor(n/2);return '_'.repeat(a)+t+'_'.repeat(n-a)};
window.IO_PAD=pad;window.IO_HEAD=head;
const link=[head('Status'),pad('Coop Arena'),pad('Str\u00f6mmar 2 av 2'),pad('3.5 Mbps ut')];
window.IO_START={o400:link,ohd:link,omob:link,orouter:[head('Status'),pad('Manuell inst.'),pad('Str\u00f6mmar 1 av 1'),'in:6.5 ut:6.5 Mbit/s'],orx:[head('Status'),pad(''),pad('Tar emot str\u00f6m'),pad('6.5 Mbps in')]};
/* ---------- setting lists ---------- */
window.IO_TABS=id=>{
 const m=IO_IX[id],out=[];let cur;const lk=m<3,rt=m==3,rx=m==4;
 const tab=(n,p,what)=>{if(p[m]==null)return cur={items:[]};cur={n,p:p[m],what,items:[]};out.push(cur)};
 const it=(n,p,what,o={})=>{if(p[m]!=null)cur.items.push({n,p:p[m],what,...o})};
 tab('Main menu',[22,21,22,16,15],'Press the green key on the status screen. The guide lists these lines but does not picture this screen. A star in front of a line means it is in use.');
 it('N\u00e4tverk (network)',[22,22,23,17,16],'Checks and changes the network connection. It only covers the port marked IP1.',{go:'d:net'});
 it('IP-str\u00f6m in (incoming stream)',[null,null,null,19,17],'Chooses how the unit receives its stream.',{go:'d:in'});
 it('Str\u00f6mmar (streams)',[23,23,24,18,null],lk?'Picture quality and the streams the unit sends.':'The streams the unit sends on.',{go:'d:str'});
 it('Profiler (profiles)',[25,25,26,19,null],'Choose or save a set of settings, for example one for each location.',{go:'d:prof'});
 it('Visa ljudniv\u00e5er (show audio levels)',[24,24,25,null,17],'Three views with more detail than the four lights.',{go:'d:aud'});
 it('Avancerat (advanced)',[26,25,26,null,null],'Aspect ratio of the input and changes to the built-in encoding modes.',{go:'d:adv'});
 it('Starta/Stoppa inspelning (start or stop recording)',[26,26,27,19,null],'Records the '+(rt?'stream':'stream that is sent')+' to a storage unit on USB as MPEG-TS files. A new file starts after every gigabyte.',{go:'d:rec',at:'only while a storage unit is connected',warn:'Only the first USB unit it finds is used. The unit must be formatted as FAT32, NTFS or ext3.'});
 it('Inspelningsstatus (recording status)',[27,26,27,20,null],'Shows how much room is left on the storage unit.',{go:'d:recs',at:'only while a storage unit is connected'});
 it('Aktivera/avaktivera testbild (test picture on or off)',[[19,27],[18,26],[19,27],[13,20],[14,17]],lk?'Sends colour bars with information, time and time code, so you can test without a camera.':rt?'Plays a stored test picture. This router cannot make or change one itself.':'Plays colour bars with information, time and time code.',{go:'d:test',...(rx?{warn:'It also starts by itself after five seconds without an input signal. In a shorter gap the picture freezes.'}:{})});
 it('Uppgradering via USB (upgrade from USB)',[22,21,22,null,null],'Installs new Direkt software from a USB unit.',{go:'d:upg',at:'only while a USB unit with Direkt software is connected'});
 tab('N\u00e4tverk',[22,22,23,17,16],'Network settings of the port marked IP1.');
 it('Testa Internet-ansl. (test Internet connection)',[[22,23],22,23,17,16],'Tries to reach a name server on the Internet at 8.8.8.8. Video over a private network works without Internet, but remote monitoring (ISS) and upgrades do not.',{go:'d:net.test'});
 it('Nuvarande IP (current IP)',[22,22,23,17,16],'Shows the address the unit has now. Type it into a browser to open the web interface.',{go:'d:net.cur'});
 it('Statiskt IP (static IP)',[[22,23],22,23,17,16],'Gives the unit a fixed address, network mask and gateway. Nothing changes until you pick Aktivera stat. IP.',{go:'d:net.stat'});
 it('Dynamiskt IP (dynamic IP)',[[22,23],22,23,17,16],'Lets the network hand out the address (DHCP). It is saved right away. Look at Nuvarande IP afterwards to see that an address arrived.',{go:'d:net.dyn'});
 it('Visa n\u00e4tverksstatus (show network status)',[22,22,23,17,16],'Tells whether the network is connected, the port speed (10, 100 or 1000 Mbps) and full or half duplex.',{go:'d:net.link'});
 it('Visa MAC-adress (show MAC address)',[22,22,23,17,16],'A network manager uses it to make DHCP always give this unit the same address.',{go:'d:net.mac'});
 it('Testa bandbredd (test bandwidth)',[22,22,23,17,16],'Measures the available bandwidth with an Intinor server, by '+(lk?'sending':rt?'sending and fetching':'fetching')+' data.',{go:'d:net.bw'});
 tab('IP-str\u00f6m in',[null,null,null,19,17],rx?'Several methods can be on together. The first stream that arrives is shown.':'How the router receives a stream. It can wait for UDP unicast and TCP at the same time.');
 it('UDP unicast',[null,null,null,19,17],'Choose the UDP port and switch it on.',{go:'d:in.uni'});
 it('UDP multicast',[null,null,null,19,17],'Choose the multicast address and port and switch it on.',{go:'d:in.multi'});
 it('TCP (ta emot) (receive)',[null,null,null,19,17],'Choose the TCP port, so that '+(rt?'a sender':'Direkt links')+' can send TCP to this unit.',{go:'d:in.tcp'});
 it('TCP (h\u00e4mta) (fetch)',[null,null,null,19,17],'Enter the address and port of the unit to fetch a TCP stream from.',{go:'d:in.get'});
 it('TCP mott.buffer (receive buffer)',[null,null,null,null,[17,10]],'How many seconds of data are kept before playing. More makes the link safer but adds delay.',{go:'d:in.buf',opts:'0.3 to 0.5 for an interview with return to the studio, 10 to 30 for a long programme'});
 tab('Str\u00f6mmar',[23,23,24,18,null],'The streams this unit sends.');
 it('Kodningsl\u00e4ge (encoding mode)',[[18,24],[17,23],[18,24],null,null],m==1?'Picture size and quality for all streams. The list has an MPEG-2 part and an H.264 part. Your own modes are under \u201ceget\u201d.':'Picture size and quality for all streams. Your own modes are under \u201ceget\u201d.',{go:'d:str.mode',opts:m==1?'H.264 from 0.25 to 3.5 Mbit/s, MPEG-2 from 3.5 to 12.5 Mbit/s':'H.264 from 0.25 to 3.5 Mbit/s'});
 it('Lista str\u00f6mmar (list streams)',[[23,24],23,24,18,null],'Shows the streams. A star means active. Press the green key once for details, and again to switch the stream off'+(lk?' or change it.':'.'),{go:'d:str.list'});
 it('Ny UDP-str\u00f6m (new UDP stream)',[[23,24],23,24,18,null],'Adds a stream without error correction. Enter the address and port, then pick Aktivera str\u00f6m and confirm.',{go:'d:str.udp'});
 it('Ny TCP-str\u00f6m (new TCP stream)',[[23,24],23,24,18,null],'Adds a stream that sends lost packets again. Enter the receiver\u2019s address and port.',{go:'d:str.tcp',warn:'The receiver must be set to TCP (ta emot).'});
 it('TCP f\u00f6r h\u00e4mtning (TCP on request)',[[23,24],23,24,18,null],'Waits until a receiver asks for the stream. You choose the TCP port. The address of this unit must be known.',{go:'d:str.req'});
 it('UDP utj\u00e4mningsbuffer (smoothing buffer)',[[23,24],23,24,null,null],'Evens out the bit rate for UDP, so fewer packets get lost. Smaller gives less delay. On a network with plenty of capacity it can be 0.',{go:'d:str.buf'});
 tab('Visa ljudniv\u00e5er',[[24,25],24,25,null,17],'The green key switches between three views. The red cross leaves.');
 it('Bars for left and right',[25,24,25,null,17],'Level of the left and right channel, more precise than the four lights. Left and right choose one of eight tracks'+(lk?', up and down switch between incoming and outgoing audio.':'.'),{go:'d:aud'});
 it('Numbers and clip counter',[25,24,25,null,17],'Level in dBFS and the number of clips since you opened this screen. Go back with the red cross and open it again to start from zero.');
 it('All 16 channels',[25,24,25,null,17],'Small overview of all channels. \u201cxx\u201d means the track is not active, and one x marks a mono track.');
 tab('Profiler',[[19,20,25],[18,19,25],[19,20,26],[14,19],null],'A profile holds '+(rt?'network, incoming and outgoing stream settings.':'network, stream and encoding settings.')+' Test picture and recording are not part of it.');
 it('V\u00e4lj profil (choose profile)',[25,25,26,19,null],'Copies a profile into the active settings. The settings you had are lost.',{go:'d:prof.sel',warn:'It can also change the network settings, so you may lose contact through the web interface.'});
 it('Spara ny profil (save new profile)',[[20,25],[19,25],[20,26],[14,19],null],'Saves the active settings as a new profile called \u201cny profil #1\u201d, \u201c#2\u201d and so on. You can only rename and change profiles in the web interface.',{go:'d:prof.save'});
 tab('Avancerat',[26,[25,26],26,null,null],'Settings for the input and the built-in encoding modes.');
 it('Video in / Bildf\u00f6rh\u00e5llande (SD) (aspect ratio)',[26,25,26,null,null],'Tells the receiver whether a standard definition picture is 16:9 or 4:3. It never adds black bars.',{go:'d:adv.asp',opts:'auto, 16:9, 4:3'});
 it('croma 4:2:0 or 4:2:2',[null,26,null,null,null],'4:2:2 keeps more colour, but the picture gets worse at the same bit rate. The guide advises it only above 10 Mbit/s.',{at:'only with MPEG-2',warn:'Not every receiver can show 4:2:2.'});
 it('stereo/mono',[26,26,26,null,null],'Stereo sends both channels. Mono sends left and right together, only left or only right, and needs less bandwidth.');
 it('ljudsp\u00e5r (audio tracks)',[26,26,26,null,null],'Switch off tracks you do not use to save bandwidth.',{warn:'Save, otherwise the change does not take effect.'});
 tab('Web interface: start',[[27,28],[27,28],[28,29],[20,21],[18,19]],'Open https:// followed by the address of the unit. The guide does not picture the pages large enough to copy, so this is a list.');
 it('Log in',[28,27,28,21,18],'User name admin, password 1234 when delivered. The browser warns about the certificate, which the guide calls normal.',{warn:'Change this password, above all if the unit can be reached from the Internet.'});
 it('Status',[28,28,29,21,19],rx?'State of the unit, its input and its output. The link under Insignal opens a page with the incoming video.':'State of the unit, its input and its destinations, with an error message for a destination that cannot be reached.');
 tab('Web interface: settings',[[28,29],[28,29],29,[21,22],19],'Aktiva inst\u00e4llningar: the settings the unit works with now.');
 it('N\u00e4tverk',[28,28,29,21,19],'The network connection of the unit itself.',{warn:'After a change you can lose contact. Read the new address under Nuvarande IP on the display.'});
 it('DHCP server',[null,[19,28],null,[14,15,21],null],'The unit can hand out addresses to other devices on a private network.',{warn:'Do not use it on the Internet or on an office network that already has a DHCP server.'});
 it('HDSDI in',[29,28,null,null,null],'Encoding mode and destinations of the stream.');
 it('DV/HDSDI in',[null,null,29,null,null],'Encoding mode and destinations of the stream.');
 it('IP-str\u00f6m in and access control',[null,null,null,[13,22],[13,14,19]],'Decide which Direkt links may send to this unit, by IP address or by key. Without it, the unit locks on to the first sender.',{warn:'With keys, the clocks of sender and receiver may differ by less than 30 seconds.'});
 it('Video format of the output',[null,null,null,null,19],'\u201cautomatic\u201d plays the format that comes in. Pick another format to rescale the picture.',{opts:'automatic, or a fixed format such as SD PAL or 720p/50'});
 it('Avancerat',[29,29,29,null,null],'Make your own encoding modes and keep them in a profile.');
 tab('Web interface: system',[[29,30,31],[29,30,31],[29,30,31],[22,23],[19,20,21]],'These settings are not part of a profile.');
 it('Users',[29,29,29,22,19],'Change the admin password and add users who may see or control parts of the system.');
 it('Sender key',[29,29,30,null,null],'Key of this unit. Paste it into the receiver or router that only accepts chosen senders.');
 it('Time and date',[29,29,30,22,null],'Used for the names of recorded files. With ISS the time comes from there.');
 it('Your own test picture',[30,29,30,null,20],'Upload a background and place your own text, time and time code.',{opts:'PNG, 720 x 576 pixels, at most 200 kB'});
 it('Backup of the settings',[30,30,30,23,20],'Saves all settings'+(rx?'':' and profiles')+' in one XML file.');
 it('Software upgrade',[[30,31],[30,31],[31],23,[20,21]],'Fetches new software from Intinor\u2019s server. Pick the newest stable version. It takes about 30 seconds, then the unit restarts.',{warn:'Do not interrupt the unit during the upgrade.'});
 it('Restart',[31,31,31,23,21],'Restart all streams, which takes a second, or restart the whole system, which is like pulling the power cord.');
 tab('Web interface: files',[31,31,31,23,null],'Only there while a storage unit is connected.');
 it('Inspelade filer and Alla filer (recorded files, all files)',[31,31,31,23,null],'Download or delete recordings. The second tab shows every file on the storage unit.',{warn:'Files cannot be fetched when you control the unit through ISS.'});
 tab('Firewall ports',[[34,35,36],[34,35,36],[35,36,37],[27,28,29],[22,23,24]],'What a network manager must open.');
 it('Remote monitoring (ISS)',[[35,37],[35,37],[36,38],[28,30],[23,25]],'TCP port 22017 out to iss.intinor.se. If that is blocked, the unit tries HTTP on port 80.');
 it('Software upgrades',[35,35,36,28,23],'TCP port 9022 out to upgrade-direkt.intinor.se.');
 it('Video streams',[[34,36],[34,36],[35,37],[27,29],[22,24]],'A port you choose yourself, over both TCP and UDP. The guide uses 4001 as its example.');
 it('Web interface',[36,36,37,29,24],'TCP port 443 in, and port 80 to download files. Not needed when you work through ISS.');
 return out};
/* ---------- search by task ---------- */
window.IO_TASKS=id=>{const m=IO_IX[id],P=(...a)=>a[m],lk=m<3,rt=m==3,rx=m==4,back='rear',vid=m==2?['sdi','dv']:[back];return[
 ...(lk?[{n:'Start sending to a receiver',say:'go live, stream, transmit, sending, uitzenden, sända',steps:['Connect IP1 to a network that lets outgoing traffic through.','Press the green key and open Str\u00f6mmar, then Ny TCP-str\u00f6m.','Enter the IP address of the receiver and its port (normally 4001).','Pick Aktivera str\u00f6m and confirm.','The status screen now shows the active streams and more than 0 megabit per second out.'],c:['ok',back],go:'d:str.tcp',p:P([12],[12],[12])},
  {n:'Test without a camera',say:'test picture, colour bars, testbeeld, testbild',steps:['Press the green key.','Go down to the line for the test picture and press the green key.','Press the green key again to confirm.'],c:['ok','down'],go:'d:test',p:P([27],[26],[45])},
  {n:'Change the picture quality',say:'bitrate, encoding, resolution, bandwidth, kwaliteit, lower bitrate',steps:['Press the green key and open Str\u00f6mmar.','Open Kodningsl\u00e4ge and choose a mode. It counts for every stream.'],c:['ok','lcd'],go:'d:str.mode',p:P([18,24],[17,23],[18,24])}]:[]),
 ...(rx||rt?[{n:'Receive a stream',say:'input, incoming, ontvangen, no signal',steps:['Press the green key and open IP-str\u00f6m in.','Choose UDP unicast or TCP (ta emot) and set the port the sender uses.','Switch it on. The unit works out by itself which of the two arrives.'],c:['ok',back],go:'d:in',p:P(0,0,0,[10,19],[10,17])}]:[]),
 ...(rt?[{n:'Send a stream on to another place',say:'forward, output, distribute, doorsturen',steps:['Press the green key and open Str\u00f6mmar.','Choose Ny UDP-str\u00f6m or Ny TCP-str\u00f6m.','Enter address and port, pick Aktivera str\u00f6m and confirm.'],c:['ok'],go:'d:str.udp',p:[18]}]:[]),
 {n:'Let the network give the address',say:'DHCP, dynamic IP, automatic address, automatisch adres',steps:['Press the green key and open N\u00e4tverk, then Dynamiskt IP.','Press the green key on Aktivera dyn. IP.','Open Nuvarande IP to see whether an address arrived.'],c:['ok'],go:'d:net.dyn',p:P([23],[22],[23],[17],[16])},
 {n:'Give the unit a fixed IP address',say:'static IP, network address, vast adres, gateway',steps:['Press the green key and open N\u00e4tverk, then Statiskt IP.','Enter the address, network mask and gateway.','Pick Aktivera stat. IP. Nothing changes before that.'],c:['ok'],go:'d:net.stat',p:P([23],[22],[23],[17],[16])},
 {n:'Open the settings with a laptop',say:'web interface, log in, login, password, configure, inloggen, wachtwoord',steps:['Read the address under N\u00e4tverk, Nuvarande IP on the display.','Open https:// and that address in a browser and accept the certificate.','Log in with user name admin and password 1234.','Change that password under System.'],c:['lcd',back],go:'d:net.cur',p:P([27,28],[27],[28],[20,21],[18])},
 ...(rx?[]:[{n:'Record to a USB stick or disk',say:'recording, opnemen, save video, storage',steps:['Connect one storage unit with FAT32, NTFS or ext3 to USB.','Press the green key and choose Starta inspelning.','Choose Stoppa inspelning to stop.'],c:m==2?['usb','ok']:[back,'ok'],go:'d:rec',p:P([26],[26],[27],[19,20])},
 {n:'Load the settings for a location',say:'profile, preset, profiel, venue',steps:['Press the green key and open Profiler, then V\u00e4lj profil.','Go down to the right profile and press the green key.','Press the green key again to confirm.'],c:['ok','down'],go:'d:prof.sel',p:P([25],[25],[45],[19])}]),
 {n:'Check the audio level',say:'sound, volume, PPM, clipping, too loud, geluid, gain',steps:['Look at the four lights: at the calibration level of -18 dBFS two are green.','Normal programme should light no more than three, and the top light should never turn orange.',...(rt?[]:['For exact numbers, press the green key and open Visa ljudniv\u00e5er.'])],c:['ppm'],...(rt?{}:{go:'d:aud'}),p:P([20,25],[20,24],[21,25],[15],[15,17])},
 {n:'Find out why nothing arrives',say:'troubleshooting, no picture, no connection, storing, geen beeld',steps:['Open N\u00e4tverk, Visa n\u00e4tverksstatus. IP1 should show a speed such as 100 Mbps, full.','Check that Nuvarande IP shows an address.','Run Testa Internet-ansl. if the unit is on the Internet.',lk?'Open Str\u00f6mmar, Lista str\u00f6mmar and check the address and port.':'Check that the sender uses the address and port of this unit.','If all that is right, a firewall probably blocks the stream.'],c:['lcd'],go:'d:net.link',p:P([37,38],[37,38],[38,39],[30,31],[25,26])},
 {n:'Update the software',say:'upgrade, firmware, new version, bijwerken',steps:['Connect the unit to the Internet.','Open System in the web interface and follow the upgrade link.','Pick the newest stable software and leave the unit alone until it has restarted.'],c:[back],p:P([30,31],[30,31],[31],[23],[20,21])}]};
}
