/* EVS XR-NEO, the server of the Xeebra. Facts: XR-NEO installation and configuration manual 1.9 (EVS, May 2026). Page numbers are the printed ones; the PDF page is 8 higher. */
{
const D='https://download.evs.com/documentation',S=['s68','s69'],I=['i68','i69'],A=['s68','i68','s69','i69'],Q=['s68','i68'],N=['s69','i69'];
const c=(id,g,n,m,what,p,x={})=>({id,g,n,label:x.label||'',m,what,p,...x}),L=(t,s)=>[[t,'go:'+s]];
const NO='The drawing in the manual shows it without a text.';
Guide({
 title:'EVS XR-NEO',maker:'EVS',example:'genlock',
 intro:'The server of the Xeebra video review system. It records cameras over SDI, IP, SRT or NDI and plays them back. The software runs on an EVS PMX server of 2 rack units. There are two servers, the PMX2-6801S and the PMX2-6991S, each with an SDI or an IP back panel. Choose one, turn it, and tap a part to read what it is for.',
 manual:{url:D,name:'XR-NEO 1.9 Installation and Configuration Manual (EVS), in the EVS Download Center',date:'version 1.9, May 2026',word:'Manual',page:()=>D,note:'The manual is in the EVS Download Center. You need a free EVS account to open it. Page numbers are the ones printed in the manual.'},
 models:[{id:'s68',n:'PMX2-6801S, SDI'},{id:'i68',n:'PMX2-6801S, IP'},{id:'s69',n:'PMX2-6991S, SDI'},{id:'i69',n:'PMX2-6991S, IP'}],
 dist:22,center:[0,0,0],floor:-1.5,
 views:{back:{n:'Back',az:180,el:6,d:21,t:[0,0,0]},three:{n:'Angle',az:-28,el:22,d:30,t:[0,0,0]},front:{n:'Front',az:0,el:6,d:19,t:[0,0,0]},sdi:{n:'Video side',az:180,el:4,d:12.5,t:[-4.2,0,0]},net:{n:'Network side',az:180,el:4,d:12.5,t:[1,0,0]}},
 groups:[{id:'vid',n:'Video and timing',zoom:7},{id:'net',n:'Network',zoom:7},{id:'mon',n:'Monitors and other ports',zoom:7},{id:'pow',n:'Power',zoom:9},{id:'fr',n:'Front',zoom:10}],
 controls:[
 c('sin','vid','SDI inputs',S,'I1 to I8. Connect the cameras here. I1 is Ingest 1, I2 is Ingest 2, and so on.',[5,6],{label:'I1 to I8',use:'Only SDI level A works, not level B. A camera for super slow motion needs 2, 3 or 4 inputs, one for each of its outputs.',warn:'Let the cables rest on a support. Their weight can pull a connector loose, or move the video card in the server.',k:'camera input record ingest bnc'}),
 c('sout','vid','SDI outputs',S,'O1 to O4. The outputs for playout to a monitor or the stadium.',[5,6],{label:'O1 to O4',use:'On the PMX2-6801S, Playout 1 is O4 and Playout 2 is O3. Xeebra uses only two outputs at this time.',k:'playout output monitor bnc'}),
 c('ref','vid','Genlock input',S,'Connect the sync signal of the studio here. The panel says REF.',[5,6,9],{label:'REF',use:'The PMX2-6991S has two boards, each with a genlock input. Use the one of board 1. It shares the signal with board 2.',k:'sync reference lock blackburst timing'}),
 c('rled','vid','Lamp next to REF',S,'On the PMX2-6991S this lamp shows which board it is: green is board 1, red is board 2.',5,{label:'Board lamp',gaps:'The manual does not say what it shows on the PMX2-6801S.',k:'led master board'}),
 c('sled','vid','Lamps and marks S1, S2',S,'Small lamps on the SDI board.',[2,3],{label:'S1, S2',gaps:NO,k:'led status'}),
 c('live','vid','Live IP ports',I,'Two ports for the video, sound and data over IP, in place of SDI cables.',[9,10,22],{label:'Live IP',use:'PMX2-6801S: SFP28, 10 or 25 Gigabit. PMX2-6991S: QSFP28, 100 Gigabit. The network must have a PTP clock.',k:'st2110 network fiber ptp'}),
 c('ltc','vid','LTC input',A,'For the timecode from an LTC generator.',9,{label:'LTC',unsure:'The manual names the LTC connector only for the PMX2-6991S with an SDI panel, and its drawing has no labels. We take it to be this round connector.',k:'timecode time code'}),
 c('lan1','net','1 Gigabit network ports',A,'eno1 and eno2, for control and management. Connect one of them to a switch, best eno1.',[5,8,9],{label:'eno1, eno2',use:'The XClient computer and other XR-NEO servers also connect through a 1 Gigabit port.',gaps:'The drawing does not say which of the two is eno1.',k:'ethernet rj45 lan ip address control'}),
 c('sfp','net','Media network ports',A,'enp2s0f0 and enp2s0f1, for moving files. Connect one of them to a switch.',[8,9],{label:'Media network',use:'PMX2-6801S: SFP+, 10 Gigabit. PMX2-6991S: SFP28, 10 or 25 Gigabit. More than 100 m away from the server you need fiber.',k:'fiber sfp data files xtaccess'}),
 c('ipmi','net','Third network port',A,'One more network port, above the USB ports.',[2,3],{label:'Network port',gaps:NO,k:'rj45 management'}),
 c('dp','mon','DisplayPort',A,'For one or two monitors.',[10,11],{label:'DisplayPort',use:'Use port 1 and 2, counted from right to left. 4K monitors do not work.',warn:'Use a cable in which pin 20 is not connected. Other cables can stop the disks of the server from starting.',k:'monitor screen display'}),
 c('dpx','mon','DisplayPort 3 and 4',N,'Not for the monitors of the XR-NEO. Those go on port 1 and 2.',10,{label:'DP 3, 4',k:'monitor'}),
 c('usbc','mon','USB-C port',Q,'A small port on the graphics card.',2,{gaps:NO,k:'usb'}),
 c('vga','mon','VGA',A,'Only for a monitor during the first installation or an upgrade.',[10,14,16],{k:'install monitor'}),
 c('usb','mon','USB',A,'Four USB ports. You put the USB key with the software here for an installation or upgrade.',[14,65],{k:'install keyboard stick'}),
 c('com','mon','Serial port',A,'A 9-pin connector.',[2,3],{gaps:NO,k:'rs232 com'}),
 c('aud','mon','Two round sockets',A,'One with a green and one with a blue ring.',[2,3],{label:'Green, blue',gaps:NO,k:'jack audio'}),
 c('mains','pow','Mains connectors',A,'One for each power supply.',[2,3],{label:'Mains',k:'power 230v cable'}),
 c('psu','pow','Power supplies',A,'Two power supplies, next to each other, each with a handle.',[2,3],{gaps:'The manual does not say if you can take one out while the server runs. See the hardware manual of the PMX.',k:'redundant power'}),
 c('psuled','pow','Lamp of the power supply',A,'A lamp on each power supply. It is drawn green in the manual.',[2,3],{label:'Power lamp',gaps:'The manual does not explain its colors.',k:'led'}),
 c('drive','fr','Drives',A,'Eight drives that hold the recordings. They work together as a RAID.',[2,39],{use:'If the check Data RAID status is not good, one drive is probably damaged. Replace it soon: if a second one fails, you lose all recordings.',k:'disk ssd storage raid',try:L('See the Health page','hea')}),
 c('grille','fr','Air inlets',A,'Two grilles in the middle of the front.',[2,3],{label:'Grilles',k:'fan cooling air'}),
 c('fled','fr','Four lamps',A,'Lamps on the front.',[2,3],{gaps:NO,k:'led status'}),
 c('fred','fr','Two red buttons or lamps',A,'Two small round parts next to the lamps.',[2,3],{label:'Red, two',gaps:NO,k:'power reset'}),
 c('usbf','fr','USB port on the front',A,'A USB port.',[2,3],{label:'USB, front',k:'stick'}),
 c('plate','fr','Name plate',A,'Shows the kind of server.',[2,3],{k:'model name'}),
 c('chassis','fr','Housing',A,'A housing of 2 rack units for a 19 inch rack.',[2,3,7],{use:'EVS has a bracket for the cables. It goes on the side of the server with two screws.',k:'rack 2u mounting bracket'})
 ],
 tasks:[
  {n:'Connect the cameras',say:'sdi input, camera aansluiten, kabels',steps:['Connect the cameras to I1 to I8. Use SDI level A.','A super slow motion camera of 2x needs 2 inputs, 3x needs 3 and 4x needs 4.','Let the cables rest on a bar or bracket, so that they do not pull on the connectors.','Look at Metrics, SDIEngine to see if the signals are there.'],c:['sin'],go:'sdi',p:[5,6,7,41]},
  {n:'Connect the sync signal',say:'genlock, reference, blackburst, sync',steps:['Connect the signal to REF. On the PMX2-6991S use board 1. Its lamp is green.','Open Metrics, SDIEngine. FrequencyAndPhase means locked.'],c:['ref','rled'],go:'sdi',p:[5,9,41]},
  {n:'Find out why a camera has no picture',say:'no signal, black, geen beeld, bad signal',steps:['Open Metrics, SDIEngine and look at the port.','No Signal: check the cable and the camera.','Bad Signal: the camera sends another format than was set.','Check that the camera sends SDI level A.'],c:['sin'],go:'sdi',p:[5,42]},
  {n:'Give the server a fixed IP address',say:'network, manual ip, dhcp, ip-adres instellen',steps:['On the desktop of the server, open the Network Manager applet.','Choose the port and open the tab IPv4 Settings. Do not change its name.','Change Automatic to Manual, and tap Add.','Type the address, netmask and gateway, and tap Save.','Start the server again.'],c:['lan1','sfp'],p:[20,21]},
  {n:'Connect the operator computer',say:'xclient, workstation, werkstation aansluiten',steps:['Connect the XClient to the server through a 1 Gigabit network port.','More than 100 m away: use fiber on an SFP port, or extenders.'],c:['lan1','sfp'],p:[5,12]},
  {n:'Connect a monitor',say:'screen, display, beeldscherm',steps:['Use DisplayPort 1 and 2, counted from the right.','Use a cable without a connection on pin 20.','Do not use a 4K monitor. Two monitors must have the same resolution.'],c:['dp'],p:[10,11,13]},
  {n:'Switch between SDI, IP and streams',say:'srt, ndi, st2110, input mode, ingang kiezen',steps:['Open the Maintenance page and tap Switch I/O.','Choose SDI, Stream or both, or IP alone.','Tap Switch I/O. Only turn Stream on if you use SRT or NDI, because it takes much of the processor.'],c:['live','sin'],go:'swi',p:[69,70]},
  {n:'Check if the server is healthy',say:'status, error, problem, storing, controle',steps:['Open https:// with the address of the server and /platform-console behind it.','Look at the Dashboard. Green is good, orange is a warning, red is critical.','Open Health for the checks of the disks and services.','Just after an installation, the checks stay orange for a while.'],go:'das',p:[37,38,39,40]},
  {n:'Check how much you can still record',say:'storage, disk space, hours, opslag, schijfruimte',steps:['Open Metrics, Sx Storage.','Look at the projected loop capacity. It shows how many hours fit.'],c:['drive'],go:'sto',p:[49]},
  {n:'Get log files for EVS support',say:'logs, debug, logbestanden',steps:['Open Docker and tap Download All Dockers Logs.','Open Services and tap Download All Services Logs.','For one service, point at its row and tap Download Logs.'],go:'doc',p:[57,59]},
  {n:'Restart a service',say:'hangs, not working, herstarten',steps:['Open Docker or Services.','Point at the row of the service and tap Restart.'],go:'ser',p:[58,59]},
  {n:'Set the time and time zone',say:'ntp, clock, tijd instellen, tijdzone',steps:['Open the Maintenance page and tap Change system settings.','Choose the time zone.','Choose which server is the NTP leader, and type its address on the others.','Tap Apply System Settings.'],go:'mai',p:[25,26]},
  {n:'Clear the server for another program',say:'reset, erase, wissen, clean',steps:['First export all recordings that you want to keep.','Open the Maintenance page and tap Reset.','Tap Reset again. Everything on the server is lost. It takes about 5 minutes.'],go:'rst',p:[68,69]},
  {n:'Upgrade the software',say:'update, new version, usb key, bijwerken',steps:['Write the ISO file from EVS to a USB key of 16 GB or more, in DD Image mode.','Plug the key into the server and run the upgrade script. Its exact commands are in the manual.','Do not start the script twice.','Take the key out, start again, and look at the Dashboard. The upgrade takes about 1 hour and 10 minutes.'],c:['usb'],go:'das',p:[63,64,65,66]}
 ],
 menus:{title:'Try the server pages',frame:'menu.html',intro:'A click-through copy of the web pages of the server: the Services Management Tool, that shows if all works, and the Maintenance page. Nothing here changes a real server.',tabs:CEF.tabs()},
 gaps:['The depth and weight of the servers, the lamps on the front and the round sockets on the back. They are in the hardware manuals of the PMX2-6801S and PMX2-6991S.','The IPEngine, Temperature, IP Config and Versions pages are told in words, not drawn.','The page with the recorders and playouts. This manual names it, but has no picture of it.','The factory passwords. EVS support gives them.'],
 unsure:['The depth of the housing. We used 600 mm.','Which round connector is the LTC input.','How far the connectors and handles stick out. The manual shows them only from the front and the back.'],
 modelNote:'All parts are in the places of the drawings in the manual, for a rack width of 482.6 mm. The manual draws the front with the name of another PMX model on the plate, so that name is left out here, and so is the EVS logo.',
 build:(k,m)=>XRNEO(k,m)});
}
