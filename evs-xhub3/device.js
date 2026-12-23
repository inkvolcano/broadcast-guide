/* EVS XHub3. Facts: XHub3 technical reference 4.01 (February 2019). Page numbers are the printed ones.
   The manual is on EVS's download area (free account needed), not copied here. */
{
const TR='https://download.evs.com/documentation/73d77e32-a03c-f011-a5f1-000d3a43f535';
const c=(id,g,n,label,what,p,x={})=>({id,g,n,label,what,p,...x});
const it=(n,what,p,x={})=>({n,what,p,...x});
const CABLE=[['Connector','BNC'],['Longest RG59 cable','45 m at 1485 Mbps, 30 m at 2970 Mbps'],['Longest RG6 cable','100 m at 1485 Mbps, 70 m at 2970 Mbps'],['Longest RG11 cable','120 m at 1485 Mbps, 85 m at 2970 Mbps']];
const L=(t,s)=>[[t,'go:'+s]];
Guide({
 title:'EVS XHub3 hub',maker:'EVS',example:'branch',
 intro:'A hub with 8 ports for XNet over coax cable, the network that lets EVS servers share clips. When something is wrong on one port, the hub cuts off that port, so the rest of the network keeps working. Turn the model, tap a part to read what it does, and learn to read the lamps.',
 manual:{url:TR,name:'XHub3 Technical Reference Manual (EVS)',date:'version 4.01, February 2019',word:'Manual',note:'EVS shares its manuals only with people who have an account on its download area. The account is free. A page link opens the download page: sign in, open the manual and go to that page number.'},
 dist:22,center:[0,0,0],floor:-.7,
 views:{three:{n:'Angle',az:-28,el:22,d:25,t:[0,0,0]},front:{n:'Front',az:0,el:3,d:19,t:[0,0,4.5]},lamps:{n:'Lamps',az:0,el:3,d:7,t:[-.6,0,4.5]},rear:{n:'Rear',az:180,el:3,d:17,t:[0,0,-4.5]},conn:{n:'Connectors',az:180,el:3,d:8.5,t:[-3.6,0,-4.5]},side:{n:'Left side',az:-90,el:5,d:18,t:[0,0,.9]}},
 groups:[{id:'lamps',n:'Lamps',zoom:5},{id:'sw',n:'Switches',zoom:5},{id:'net',n:'XNet connectors',zoom:6},{id:'svc',n:'Service',zoom:5},{id:'pw',n:'Power',zoom:6},{id:'case',n:'Case',zoom:13}],
 controls:[
 c('status','lamps','Status lamp','STATUS','Flashes green while the hub works.',[3,6],{use:'There is one on the front and one on the back. They show the same.',k:'led light on running',try:L('See it','speed:sd')}),
 c('speed','lamps','Speed lamp','SPEED','Shows how fast the network runs, when all the small CONFIG switches are up.',[4,6],{pos:[['Off','Not working'],['Slow flashing','540 Mbps'],['Fast flashing','1485 Mbps'],['Steady green','2970 Mbps'],['Red','No network']],warn:'From Multicam 10.05 on, XNet no longer uses 540 Mbps.',k:'led light mbps no network',try:L('Try the speeds','speed:hd')}),
 c('branch','lamps','Branch status lamps 1 to 8','BRANCH STATUS','One lamp for each port. It shows whether that port works.',[4,5,6],{pos:[['Flashing green','OK, with systems that talk on the network'],['Fast flashing green','OK, and the SDTI server is on this port'],['Steady green','OK, nothing is connected to the network on this port'],['Flashing red','Fault: a wrong signal, or the port is open'],['Steady red','Fault: no signal on the IN connector']],use:'Steady red can mean that the cables are swapped: the OUT of the server must go to the IN of the hub.',k:'led light red fault error cable swapped no signal port',try:L('Try the lamps','branch:ok')}),
 c('ms','sw','Master / Slave switch','MASTER, SLAVE','Up makes this hub the master. Down makes it a slave.',[5,7],{use:'You need this when you connect several XHubs. Exactly one of them must be the master.',k:'connect hubs more ports'}),
 c('ver','sw','Version switch','VER','Up shows the software version on the branch lamps. Down is normal use.',[5,9],{use:'The network keeps working while you do this.',k:'software version firmware',try:L('Try it','ver:up')}),
 c('dip','sw','CONFIG switches','CONFIG','Eight small switches. All of them must be up for normal use.',[4,6],{k:'dip switch configuration settings'}),
 c('in1','net','SDTI IN 1','IN 1','Takes the signal from the OUT connector of the device on port 1.',[7],{use:'On a slave hub, port 1 is the way up to the master hub.',spec:CABLE,k:'uplink bnc coax connect server xnet'}),
 c('out1','net','SDTI OUT 1','OUT 1','Sends the signal to the IN connector of the device on port 1.',[7],{use:'On a slave hub, port 1 is the way up to the master hub.',spec:CABLE,k:'uplink bnc coax connect server xnet'}),
 c('sin','net','SDTI IN 2 to 8','IN 2 to IN 8','Takes the signal from the OUT connector of the device on that port.',[1,5,7,8],{warn:'Connect one device per port. The IN connectors are in the top row. On the older XHub[2] it is the other way round.',spec:CABLE,k:'bnc coax connect server xnet cable length'}),
 c('sout','net','SDTI OUT 2 to 8','OUT 2 to OUT 8','Sends the signal to the IN connector of the device on that port.',[1,7,8],{warn:'Connect one device per port. The OUT connectors are in the bottom row. On the older XHub[2] it is the other way round.',spec:CABLE,k:'bnc coax connect server xnet cable length'}),
 c('usb','svc','USB port','','Connect a computer here to upgrade the software.',[3,10],{spec:[['Connector','USB type B']],k:'upgrade update firmware computer cable'}),
 c('link','svc','LINK connector','LINK','Only for EVS itself.',6,{k:'service'}),
 c('pw1','pw','Power switch 1','PSU 1','Switches power supply 1.',3,{k:'on off'}),
 c('pw2','pw','Power switch 2','PSU 2','Switches power supply 2.',3,{k:'on off'}),
 c('mains1','pw','Mains inlet 1','PSU 1','Power connection of power supply 1.',[2,6],{use:'The two power supplies are redundant. The voltage changes over by itself between 110 and 220 V.',spec:[['Connector','IEC'],['Printed on the back','85 to 264 V AC, 47 to 63 Hz, 0.5 to 0.15 A']],k:'electricity voltage cable backup'}),
 c('mains2','pw','Mains inlet 2','PSU 2','Power connection of power supply 2.',[2,6],{use:'The two power supplies are redundant. The voltage changes over by itself between 110 and 220 V.',spec:[['Connector','IEC'],['Printed on the back','85 to 264 V AC, 47 to 63 Hz, 0.5 to 0.15 A']],k:'electricity voltage cable backup'}),
 c('fan','case','Fan','','The round fan opening on the back. The manual draws it but says nothing about it.',6,{k:'cooling air noise'}),
 c('vents','case','Side air holes','','A block of air holes near the back of the left side.',3,{k:'cooling ventilation'}),
 c('ears','case','Rack ears','','Screw the hub to a 19-inch rack.',2,{spec:[['Width over the ears','482.6 mm'],['Hole distance','465 mm'],['Height','1U, 43.65 mm']],k:'mount install'}),
 c('handles','case','Handles','','Two flat handles that stick out at the front.',[2,3],{spec:[['Depth with handles','357.5 mm']],k:'grip pull'}),
 c('case','case','Case','','A flat metal case.',[2,3],{spec:[['Size','43.65 mm high, 300.5 mm deep without the handles'],['Weight','4.08 kg']],k:'size dimensions depth weight'})
 ],
 tasks:[
  {n:'Connect servers to the hub',say:'xnet, share clips, servers verbinden',steps:['Connect OUT of the server to an IN connector of the hub.','Connect IN of the server to the OUT connector with the same number.','Check the branch lamp of that port. Green is good.'],c:['sin','sout','branch'],p:[4,5,7]},
  {n:'Find out why a branch lamp is red',say:'red light, fault, no signal, rode lamp, storing',steps:['Steady red: the hub gets no signal on that IN connector. Check that the cable comes from the OUT of the server, not from its IN.','Flashing red: there is a wrong signal, or the port is open.'],c:['branch','sin'],go:'branch:nosig',p:[5]},
  {n:'Connect more than 8 devices',say:'expand, second hub, meer poorten, uitbreiden',steps:['Set one XHub to MASTER and all others to SLAVE.','Connect port 1 of each slave to a port of the master.','Do not connect a slave to another slave.','Up to 8 slaves fit on one master, and up to 29 devices on the whole network.'],c:['ms','in1','out1'],p:[1,7]},
  {n:'Check the software version',say:'firmware version, versie bekijken',steps:['Move the VER switch up.','Watch the branch lamps. The last pattern gives the version.','Move the switch down again.'],c:['ver','branch'],go:'ver:up',p:[9]},
  {n:'Upgrade the software',say:'firmware update, bijwerken',steps:['Connect the USB port of the hub to a Windows computer.','Start the XHub3 program from EVS and follow its steps.','Press U in the window that opens.','When it is done, press a key, then Q, and close the setup.','Turn the hub off and on again.'],c:['usb'],p:[10,11,12,13]},
  {n:'See how fast the network runs',say:'speed, mbps, snelheid',steps:['Look at the SPEED lamp. Fast flashing is 1485 Mbps, steady green is 2970 Mbps.','If it is red, there is no network.'],c:['speed'],go:'speed:hd',p:[4]}
 ],
 menus:{title:'Learn to read the lamps',frame:'menu.html',intro:'The hub has no screen, only lamps. Choose a situation and see what the lamps do. Move the VER switch to read the software version.',tabs:[
  {n:'Speed lamp',p:4,what:'What the network does.',items:[
   it('Off','The hub is not working.',4,{go:'speed:off'}),
   it('Slow flashing','540 Mbps. Newer systems no longer use this.',4,{go:'speed:sd'}),
   it('Fast flashing','1485 Mbps.',4,{go:'speed:hd'}),
   it('Steady green','2970 Mbps.',4,{go:'speed:3g'}),
   it('Red','There is no network.',4,{go:'speed:none',k:'fault'})]},
  {n:'Branch lamps',p:4,what:'What happens on one port.',items:[
   it('Flashing green','The port is OK, and systems on it talk on the network.',4,{go:'branch:ok'}),
   it('Fast flashing green','The port is OK, and the SDTI server of the network is on it.',4,{go:'branch:srv'}),
   it('Steady green','The port is OK, but nothing on it is connected to the network.',4,{go:'branch:empty'}),
   it('Flashing red','A fault: a wrong signal, or the port is open.',5,{go:'branch:bad',k:'error illegal'}),
   it('Steady red','A fault: no signal on the IN connector.',5,{go:'branch:nosig',k:'error swapped cable'})]},
  {n:'Software version',p:9,what:'With the VER switch up, the branch lamps show the version.',items:[
   it('The order','First all lamps green, then the build number, then all lamps red, then the version.',9,{go:'ver:up'}),
   it('How to read it','The red lamp is the point. Left of it, lamps 1 to 3 count in binary up to 7. Right of it, lamps 5 to 8 count up to 15.',9,{go:'ver:v401',k:'binary'}),
   it('Version 4.00','Lamp 1 green, lamp 4 red.',9,{go:'ver:v400'}),
   it('Version 4.01','Lamp 1 green, lamp 4 red, lamp 8 green.',9,{go:'ver:v401'})]}
 ]},
 gaps:['The manual does not say how to read the build number, so the practice copy only names that step.',
  'It does not explain the fan or the LINK connector, which is only for EVS.',
  'It gives two weights that do not match, 4.08 kg and 3.99 lbs. This guide uses the kilograms.'],
 unsure:['The shape of the mains inlets, power switches, USB port, slide switches and CONFIG switches. The drawings show only their openings, so their fronts follow the usual shape of that kind of part.','The depth of connectors and lamps.','The color of the metal case. The manual has only line drawings.','The right side. The manual draws only the left side.'],
 modelNote:'Outside sizes follow the dimension drawings on pages 2 and 3 of the manual. The front and the back were measured from the line drawings on pages 3 and 6. EVS and CE logos are left out.',
 build:k=>X3model(k)
});
}
