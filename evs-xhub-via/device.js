/* EVS XHub-VIA v2. Facts: XHub-VIA v2 technical reference 1.5 (January 2025). Page numbers are the printed ones.
   The manual is on EVS's download area (free account needed), not copied here. Its factory login is not repeated here. */
{
const TR='https://download.evs.com/documentation/d7177738-a03c-f011-a5f1-000d3a43f535';
const c=(id,g,n,label,what,p,x={})=>({id,g,n,label,what,p,...x});
const it=(n,what,p,x={})=>({n,what,p,...x});
const CAB=['Modules and cables to EVS servers','ESSFP-I-10G-SR, or CAB-10GESS-1M, 3M or 5M'];
Guide({
 title:'EVS XHub-VIA switch',maker:'EVS',example:'vlan',
 intro:'A network switch from EVS (version 2). It connects XT-VIA and XS-VIA servers so that they can share clips, or it joins the video network ports of one server into a single 100 gigabit link. Turn the model, tap a part to read what it is for, and practice the command line.',
 manual:{url:TR,name:'XHub-VIA v2 Technical Reference Manual (EVS)',date:'version 1.5, January 2025',word:'Manual',note:'EVS shares its manuals only with people who have an account on its download area. The account is free. A page link opens the download page: sign in, open the manual and go to that page number.'},
 dist:22,center:[0,0,0],floor:-.7,
 views:{three:{n:'Angle',az:-28,el:22,d:25,t:[0,0,0]},front:{n:'Front',az:0,el:3,d:17,t:[0,0,4.8]},rear:{n:'Rear',az:180,el:3,d:17,t:[0,0,-4.8]},ports:{n:'Ports',az:180,el:3,d:8,t:[-2.6,0,-4.8]},psus:{n:'Power side',az:180,el:3,d:8,t:[4.2,0,-4.8]},top:{n:'Top',az:0,el:80,d:26,t:[0,0,0]}},
 groups:[{id:'lamps',n:'Front lamps and buttons',zoom:5},{id:'ports',n:'Data ports',zoom:7},{id:'mg',n:'Management',zoom:5},{id:'pw',n:'Power',zoom:7},{id:'case',n:'Case',zoom:14}],
 controls:[
 c('errled','lamps','Error lamp (red)','','Shows a hardware or software error.',4,{pos:[['Off','No error'],['Flashing fast, with the yellow lamp flashing fast','The software has started in Recovery Mode'],['Flashing fast, with the blue lamp flashing slowly','There is a hardware error']],k:'red led light fault problem alarm'}),
 c('statled','lamps','Software status lamp (yellow)','','Shows what the software is doing.',5,{pos:[['Off, with the red lamp off','The software is off'],['Flashing fast, with the red lamp off','The software is starting'],['Flashing fast, with the red lamp flashing fast','Recovery Mode'],['Flashing fast, with the blue lamp flashing slowly','The software did not start or stop properly'],['Short fast flash, then a long steady light, with the red lamp off','The software is running']],k:'yellow led light starting running boot'}),
 c('onled','lamps','System on/off lamp (blue)','','Shows whether the switch is on.',5,{pos:[['Steady','The switch is on'],['Flashing fast','It is starting or stopping'],['Flashing every second','A firmware update is running'],['Flashing every 4 seconds, other lamps off','The switch is off'],['Flashing every 4 seconds, with the yellow lamp flashing fast','The software did not start or stop properly'],['Flashing every 4 seconds, with the red lamp flashing fast','There is a hardware error']],k:'blue led light power on'}),
 c('reset','lamps','Recovery/Reset button','','Starts the switch in Recovery Mode, where you can set some things and upgrade the software.',6,{warn:'When you push it, the switch loads its default configuration file at startup: XNet-VIA or Live IP.',k:'factory reset default recovery button restore'}),
 c('power','lamps','Power switch','','Turns the switch on and off.',4,{k:'on off'}),
 c('sfpa','ports','Ports 1 to 8 (SFP28)','1 to 8','Fiber or cable slots for EVS servers.',[7,9,10,11,17,18],{use:'In an XNet-VIA network each server takes one of the 24 slots. As 100G Enabler, ports 1 to 6 and 8 go to connector C of modules 1 to 6 and 8 of the server.',spec:[['Speed','12.5 or 25 gigabit per second'],CAB],k:'sfp connect server xt-via fiber network xnet share clips 10g'}),
 c('sfpb','ports','Ports 9 to 16 (SFP28)','9 to 16','Fiber or cable slots for EVS servers.',[7,9,12,17,18],{use:'As 100G Enabler with a second, redundant path (ST 2022-7), ports 9 to 14 and 16 go to connector D of modules 1 to 6 and 8 of the server.',spec:[['Speed','12.5 or 25 gigabit per second'],CAB],k:'sfp connect server xt-via fiber network xnet redundant 2022-7'}),
 c('sfpc','ports','Ports 17 to 24 (SFP28)','17 to 24','Fiber or cable slots for EVS servers in an XNet-VIA network.',[12,17,18],{warn:'As 100G Enabler these ports are not active.',spec:[CAB],k:'sfp connect server fiber network xnet'}),
 c('qa','ports','Ports 25 to 28 (QSFP28)','25 to 28','100 gigabit slots to link XHub-VIA switches to each other in an XNet-VIA network.',[13,17,19],{use:'You may choose any of the 100 gigabit ports for these links.',warn:'As 100G Enabler these ports are not active.',spec:[['Speed','100 gigabit per second'],['Modules','QSFP-100G-SR4 or QSFP-100G-CWDM4']],k:'uplink 100g connect switches link'}),
 c('qb','ports','Ports 29 and 30 (QSFP28)','29, 30','100 gigabit slots. As 100G Enabler, port 29 goes to the video network, and port 30 is the redundant link.',[7,9,13,17,19],{use:'In an XNet-VIA network you can use them to link XHub-VIA switches to each other.',spec:[['Speed','100 gigabit per second'],['Modules','QSFP-100G-SR4 or QSFP-100G-CWDM4'],['Error correction','RS-FEC, as 100G Enabler']],k:'uplink 100g live ip st 2110 network fabric'}),
 c('csl','mg','Console connector','CSL','A console connection. The manual names it but does not say how to use it.',7,{k:'serial csl'}),
 c('mgmt','mg','Management port','MGMT','Network port to control the switch.',[7,8,10,31,33],{use:'As 100G Enabler, connect it to EVS LNK on the server, which then controls the switch. In an XNet-VIA network you reach the command line here with SSH.',pos:[['Left lamp green','1 gigabit per second'],['Left lamp orange','100 megabit per second'],['Right lamp steady yellow','The port is up'],['Right lamp flashing','Data goes in or out'],['Right lamp off','The port is down']],spec:[['Connector','RJ45, 1 gigabit'],['Factory address for XNet-VIA','192.168.1.1']],k:'ip address ssh login ethernet rj45 command line cli evs lnk',try:[['Address','go:mgmt'],['VLANs','go:vlan']]}),
 c('usb','mg','USB port','','For a USB key with new software, or to put log files on.',[7,31,65],{spec:[['Type','USB 2.0']],k:'stick key upgrade update logs',try:[['Upgrade','go:inst'],['Log files','go:logs']]}),
 c('psu','pw','Power supplies 1 and 2','','Two power supplies that share the load. If one fails, the other takes over.',7,{use:'You can change one while the switch is on.',spec:[['Power supplies','2 of 300 W, auto switching'],['Typical use','60 W at 25 \u00b0C with passive cables'],['Most use','250 W with optical modules']],k:'redundant backup hot swap replace mains watt'}),
 c('mains','pw','Mains inlets','','One power connection on each power supply.',7,{use:'Connect both, so that the load is shared and one can take over.',k:'electricity cable cord voltage'}),
 c('psuled','pw','Power supply lamps','','One green lamp on each power supply. The manual draws them but does not explain them.',7,{k:'led light green'}),
 c('psuhandle','pw','Power supply handles','','A handle on each power supply.',[2,7],{k:'pull out remove'}),
 c('psulatch','pw','Black tabs on the power supplies','','A black tab beside each power supply. The manual draws them but does not explain them.',7,{k:'latch release lock'}),
 c('vents','case','Front air holes','','Cooling air goes in here and leaves at the back.',3,{spec:[['Air flow','Front to back'],['Noise','70 dB']],k:'cooling fan hot airflow ventilation'}),
 c('ears','case','Rack ears','','Screw the switch to a 19-inch rack. They sit at the back, on the side of the ports.',2,{spec:[['Width over the ears','481.2 mm'],['Hole distance','465.3 mm across, 31.7 mm up']],k:'mount rack install'}),
 c('case','case','Case','','A flat metal case, 43.6 mm high.',[1,2,3],{spec:[['Size','446.8 mm wide without ears, 324 mm deep'],['Weight','6 kg'],['Working temperature','0 to 45 \u00b0C'],['Humidity','85%, no condensation']],k:'size dimensions depth weight temperature'})
 ],
 tasks:[
  {n:'Connect EVS servers so they can share clips',say:'xnet-via network, share clips, servers verbinden, clips delen',steps:['Connect the XNet-VIA slot of each server to one of the ports 1 to 24.','Up to 24 servers fit on one switch.','For more servers, link two switches with a 100 gigabit port.'],c:['sfpa','sfpb','sfpc','qa'],p:[18,19]},
  {n:'Join the video ports of one server into a 100G link',say:'100g enabler, aggregator, single uplink, st 2110',steps:['Connect the management port of the switch to EVS LNK on the server.','Connect connector C of modules 1 to 6 and 8 to the ports with the same number.','Connect port 29 to your 100 gigabit network switch.','For a second path (ST 2022-7), connect the D connectors to ports 9 to 14 and 16, and port 30 to the network.'],c:['mgmt','sfpa','sfpb','qb'],p:[10,11,12,13]},
  {n:'Log in to the switch',say:'ssh, command line, cli, inloggen',steps:['Connect your computer to the network of the management port.','Open an SSH program and connect as the user evs. The factory address for XNet-VIA is 192.168.1.1.','Type the password. The factory password is on page 33 of the manual.'],c:['mgmt'],go:'start',p:[33]},
  {n:'Change the IP address of the switch',say:'management address, ip adres wijzigen',steps:['Type configure to go to Configuration Mode.','Type management.','Type address and the new address.','Check it with show management.'],c:['mgmt'],go:'mgmt',p:[35,36]},
  {n:'Put a port in a VLAN',say:'assign vlan, poort in vlan zetten',steps:['Type configure.','Type configure interface ethernet and the port number.','Type add_to_vlan and the VLAN number.'],go:'assign',p:[45]},
  {n:'Link two switches with a backup link',say:'redundancy, failover, protection switching, reserveverbinding',steps:['Connect two 100 gigabit ports of one switch to two of the other.','Type configure interface protection_switching, a number, the main port and the backup port.','Type add-to-vlan and the VLAN number.','Do the same on the other switch.'],c:['qa','qb'],go:'prs',p:[24,25,51,52]},
  {n:'Join links between switches for more speed',say:'link aggregation, lag, bandwidth, meer bandbreedte',steps:['Connect 2 to 6 of the 100 gigabit ports.','Type configure interface link_aggregation, a number and the ports with a comma between them.','Type add-to-vlan and the VLAN number.','Do the same on the other switch.'],c:['qa','qb'],go:'lag',p:[26,27,54,55]},
  {n:'Save the settings',say:'save configuration, startup, instellingen opslaan',steps:['Type write. The switch uses these settings the next time it starts.','To keep a copy too, type save and a file name.'],go:'conf',p:[60,61]},
  {n:'Upgrade the software',say:'firmware update, bijwerken',steps:['Put the package in the top folder of a USB key and connect the key to the switch.','Connect your computer to the management port and log in with SSH.','Type install fromUSB and the name of the package. The switch restarts by itself.','Type unmountUSB before you take the key out.','As 100G Enabler you do not do this: the server upgrades the switch.'],c:['usb','mgmt'],go:'inst',p:[16,31]},
  {n:'Get the log files',say:'logs, support, storing melden',steps:['Connect a USB key.','Log in and type extractLogs toUSB.','The file is in the top folder of the key.'],c:['usb'],go:'logs',p:[65]},
  {n:'Go back to the default configuration',say:'factory reset, recovery, fabrieksinstellingen',steps:['Push the Recovery/Reset button on the front. The switch starts in Recovery Mode with its default configuration file.'],c:['reset'],p:[6]}
 ],
 menus:{title:'Practice the command line',frame:'menu.html',intro:'The switch has no screen. You control it by typing commands from a computer. Tap a command or type one yourself: the answers are the ones in the manual. Where the manual gives no answer, the practice copy says so.',tabs:[
  {n:'Basics',p:35,what:'First steps after you have logged in with SSH.',items:[
   it('Version','Shows which software the switch has.',35,{go:'start',at:'show version',k:'firmware'}),
   it('License agreement','Shows the software license agreement.',35,{go:'start',at:'show license'}),
   it('Configuration Mode','Most settings need this mode. The prompt then shows (config).',35,{go:'start',at:'configure',k:'enter config'}),
   it('Management address','Changes the IP address of the switch.',36,{go:'mgmt',at:'address',k:'ip network'}),
   it('Host name','Gives the switch its own name.',36,{go:'mgmt',at:'hostname',k:'rename'})]},
  {n:'VLANs and ports',p:37,what:'Which ports belong together, and how fast they run.',items:[
   it('VLAN list','Shows the VLANs with their ports. With -p it shows more details.',37,{go:'vlan',at:'show vlan',k:'view'}),
   it('Add a VLAN','Makes a new VLAN, or opens one that exists.',38,{go:'vlan',at:'config vlan',opts:'1 to 4094'}),
   it('Delete VLANs','Deletes one, several or all VLANs, after a question.',[39,40],{go:'vlan',at:'no vlan, clear vlan',k:'remove'}),
   it('Port status','Shows speed, mode, error correction and state of a port.',41,{go:'eth',at:'show interface ethernet',k:'link up down view'}),
   it('Port counters','Counts packets and errors on a port.',42,{go:'eth',at:'show interface ethernet -c',k:'errors crc statistics'}),
   it('Port speed','Sets how fast a port runs.',[43,44],{go:'port',at:'--speed',opts:'10G, 12,5G, 20G, 25G, 40G, 50G, 100G',warn:'To change a port that already has settings, delete it first.',k:'gigabit'}),
   it('Port mode','Sets how many lanes the port uses.',43,{go:'port',at:'--mode',opts:'KR (1 lane), KR2 (2 lanes), KR4 (4 lanes)',warn:'Set it together with the speed when the speed is above 12,5G.',k:'lanes'}),
   it('Error correction (FEC)','Sets the error correction of a port.',43,{go:'port',at:'--fec',opts:'Disabled, RS (Reed-Solomon), FC (Fire Code)',k:'forward error correction'}),
   it('Put a port in a VLAN, or take it out','Works on one port, a range or a list.',[45,46],{go:'assign',at:'add_to_vlan, remove_from_vlan',k:'assign'}),
   it('Delete port settings','Deletes the settings of ports. A deleted port also leaves its VLANs.',[47,48,49],{go:'port',at:'no interface ethernet',k:'remove clear'})]},
  {n:'Links between switches',p:51,what:'Two ways to use more than one cable between two XHub-VIA switches. A port cannot be in both.',items:[
   it('Protection switching','Two links: one works, the other takes over if it breaks, in about 10 ms. The speed stays 100 gigabit.',[24,51,52,53],{go:'prs',warn:'The switch needs the main link to start up. If only the backup link works, do not restart the switch.',k:'redundant failover prs uplink'}),
   it('Link aggregation','2 to 6 links work as one, for more speed. If one breaks, it takes about 3 seconds to change over.',[26,54,55,56],{go:'lag',opts:'At most 3 link aggregations, ports 25 to 30',k:'lag bandwidth uplink bundle'})]},
  {n:'Multicast routes',p:57,what:'Which video streams go to which ports.',items:[
   it('Route list','Shows sender, multicast address, VLAN and ports of each route.',57,{go:'route',at:'show route'}),
   it('Add a route','Sends the packets of a multicast address to the ports you choose.',57,{go:'route',at:'configure route',k:'stream igmp'}),
   it('Delete routes','Deletes one route, all routes that match a sender, address, VLAN or port, or all routes.',[57,58],{go:'route',at:'no route, clear route',k:'remove'})]},
  {n:'Files, software and logs',p:59,what:'Saved settings, new software and log files.',items:[
   it('Configuration files','Shows the saved files. The switch comes with two: LiveIP and XNet-VIA.',[59,60],{go:'conf',at:'show config'}),
   it('Save','Saves the settings in a file.',60,{go:'conf',at:'save',warn:'A file name that starts with "start" counts as the settings for the next start.',k:'backup'}),
   it('Save for the next start','The switch starts with these settings next time.',61,{go:'conf',at:'write',k:'startup-config'}),
   it('Load','Replaces the running settings with those from a file.',61,{go:'conf',at:'load',k:'restore'}),
   it('Rename, copy and delete files','Manages the saved files.',[62,63],{go:'conf',at:'rename, copy, delete',warn:'You cannot delete the file that is running.'}),
   it('Remove the startup configuration','Erases the settings for the next start, and saves the running ones in their place.',62,{go:'conf',at:'write erase'}),
   it('Software upgrade','Installs new software from a USB key, or from a file that you sent with SFTP.',[31,32],{go:'inst',at:'install',k:'firmware update'}),
   it('Log files','Puts the log files on a USB key or on the disk of the switch.',65,{go:'logs',at:'extractLogs',k:'support error'})]}
 ]},
 gaps:['The manual does not explain the console connector, the lamps on the power supplies or the black tabs beside them.',
  'It does not say how to leave Configuration Mode, and it does not print every answer of the switch. The practice copy marks those places.',
  'The factory password is not repeated here. It is on page 33 of the manual.',
  'The manual gives two weights that do not match, 6 kg and 2.20 lbs. This guide uses the 6 kg.'],
 unsure:['The depth of the ports, buttons and lamps. The drawings show them only from the front and the back.','The small signs above the front lamps. They are too small to read in the manual, so they are left out.'],
 modelNote:'Outside sizes follow the dimension drawings on page 2 of the manual. The front and the back were measured from the pictures on pages 4 and 13. EVS logos are left out.',
 build:k=>XHmodel(k)
});
}
