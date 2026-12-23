/* Grass Valley LDK 4426 3G camera triax to 3G fiber converter. p = page of the user's guide v2.0 (2011); the copy on ManualsDir counts the same. */
{
const URL='https://www.manualsdir.com/manuals/796429/grass-valley-ldk-4426.html';
const T=(n,say,steps,c,p)=>({n,say,steps,c,p}),TX=[['0','Fisher','01','02'],['5','ARD','06','07'],['10','Lemo-4E','11','12'],['15','Lemo-3T','16','17'],['40','BBC Lemo','41','42'],['50','Trilock','51','52']].map(([a,n,s,t])=>[n,'/'+a.padStart(2,'0')+' hybrid fiber, /'+s+' 2 x SC, /'+t+' 2 x ST']);
Guide({
title:'Grass Valley LDK 4426 triax to fiber converter',maker:'Grass Valley',example:'fiber',
intro:'A box between a camera on 3G triax and a fiber base station. Tap a lamp or connector to see what it does.',
manual:{name:'LDK 4426 3G Camera Triax to 3G Fiber Converter User\'s Guide',url:URL,date:'v2.0, 2011, read from the copy on ManualsDir',page:p=>URL+'?page='+parseInt(p),note:'Page links open that page in the ManualsDir copy.'},
dist:24,center:[0,0,0],floor:-3.23,
views:{three:{n:'Overview',az:-32,el:20},front:{n:'Connector side',az:0,el:4,d:21},panel:{n:'Lamps',az:0,el:3,d:7,t:[-1.9,-.6,5.5]},conn:{n:'Connectors',az:-14,el:8,d:11,t:[.8,-.5,5.5]},side:{n:'Side',az:90,el:3},top:{n:'From above',az:-20,el:70,d:28}},
start:{n:'Pick a control',what:'Drag to turn the converter. Tap a lamp or connector to read what it does.'},
groups:[{id:'use',n:'What it connects',zoom:20},{id:'led',n:'Indicator panel',zoom:8},{id:'con',n:'Connectors',zoom:7}],
controls:[
{id:'m-chain',n:'Where it goes',g:'use',k:'setup ccu base station camera chain',what:'Joins a camera with the LDK 5418 3G Triax adapter to a fiber base station.',spec:[['Dark fiber','Two single fibers to the LDK 4420 3G Twin Base Station. The converter then needs mains power'],['Hybrid fiber, LDK 4420','Through the LDK 4429 3G Twin Power Converter'],['Hybrid fiber, LDK 4410','Straight to the 3G Fiber Base Station. The transmission diagnostics do not fully work']],p:[13,14,15]},
{id:'m-ver',n:'Versions',g:'use',k:'product number connector type',what:'The number after LDK 4426 tells which triax and fiber connectors are on it.',spec:TX,p:[14,15]},
{id:'l-tq',n:'Triax cable quality bar',g:'led',what:'Six green lights for the triax cable to the camera. More lights mean better quality.',pos:[['All six','Best: less than 100% of the nominal cable length in use'],['None','Poor: more than 135%']],p:[19,20]},
{id:'l-ts',n:'Triax signal status lamp',label:'STATUS',g:'led',what:'The signal from the camera to the converter.',pos:[['Green','Works'],['Yellow','Critical: check the cabling'],['Red','Error: check the cabling'],['Red, flashing','No signal: no camera connected, or its power is off']],p:[19,20]},
{id:'l-fq',n:'Fiber cable quality bar',g:'led',what:'Six green lights for the fiber to the base station. More lights mean better quality.',pos:[['All six','Best: more than 6 dBm of optical margin left'],['None','Poor: less than 0 dBm']],p:[19,21]},
{id:'l-fs',n:'Fiber signal status lamp',label:'STATUS',g:'led',what:'The signal from the base station to the converter, on fiber B.',pos:[['Green','Works'],['Yellow','Critical: check the cabling'],['Red','Error: check the cabling'],['Red, flashing','No signal: fiber not connected, or the base station is off']],p:[19,21]},
{id:'l-loc',n:'Local power lamp',label:'LOC PWR',g:'led',what:'Green when the converter uses its own mains power.',p:[19,22]},
{id:'l-tst',n:'Camera test lamp',label:'CAM TST',g:'led',what:'Shows a fault in the power or the cable to the camera.',pos:[['Red','Short circuit in the cable, or wrong power system'],['Red, flashing','The cable is open'],['Yellow','The camera power is switched off from a panel or menu'],['Orange','Self tests are running']],p:[19,22]},
{id:'l-con',n:'Camera connected lamp',label:'CAM CON',g:'led',what:'Shows if the camera is connected and has power.',pos:[['Green, flashing','The cable is connected to the camera'],['Green','The cable is connected and the camera has power']],p:[19,22]},
{id:'l-bs',n:'Base station power lamp',label:'BS PWR',g:'led',what:'Green when the camera gets its power from the base station.',p:[19,23]},
{id:'c-trx',n:'Triax connector',g:'con',what:'The cable from the camera. It carries the signal and the power.',spec:[['Type','Depends on the version: Fisher, ARD, Lemo-4E, Lemo-3T, BBC Lemo or Trilock'],['Cable','Triax, 1,200 m with 14 mm cable'],['Pin 1','Inner pin: signal and power'],['Pin 2','Inner shield: return'],['Pin 3','Outer shield: housing']],p:[14,17,25,27]},
{id:'c-fib',n:'Fiber connector',g:'con',what:'The cable to the base station: two single (dark) fibers, or one hybrid cable with fiber and power.',use:'The model shows the version with two fibers. The guide has no picture of the hybrid connector on the converter.',warn:'Clean both connectors each time before you join them, but never while the fiber carries light. Put the dust caps on when you do not use them.',spec:[['Dark fiber','2 x SC or 2 x ST: A is fiber A, B is fiber B'],['Hybrid fiber','Lemo, SMPTE 304M'],['Pin 1','Fiber A'],['Pin 2','Power, return'],['Pin 3','Fiber B'],['Pin 4','Power']],p:[8,9,10,14,15,17,27]},
{id:'c-ac',n:'Mains connector',g:'con',what:'Mains power for the converter and the camera, with two fuses above it.',use:'The converter picks the first power it finds when it starts, mains or base station, and keeps that until the next start.',spec:[['Type','IEC, 3-pin male'],['Voltage','100 to 240 V AC, 47 to 63 Hz'],['Power','420 W at most'],['Fuses','2 x 8 AT / 250 V AC'],['Pins','1 neutral, 2 line, 3 earth']],p:[16,17,25,26]},
{id:'c-earth',n:'Earth pin',g:'con',k:'ground',what:'Screw for a separate earth cable (M5).',warn:'The converter must always have earth, through the mains cable or through this pin.',p:[11,17]},
{id:'c-hinge',n:'Mains cable hinge',g:'con',k:'strain relief',what:'Guide the mains cable through this hinge on the frame.',p:[16]}
],
gaps:['The guide has no picture of the version with a hybrid fiber connector, so the model shows the one with two single fibers.','Page 16 shows the hinge on the frame in perspective. The outlines on page 26 leave it out, so its size and height are read from that picture.','Page 25 gives 250 x 194 x 480 mm. That is the size over the tube frame.','The headings on pages 14 and 15 stand below the tables of versions they belong to. This page follows the connector names in the tables.'],
unsure:['Colours: the guide only has line drawings.','The depth of the connectors, and the side without connectors.','Which of the two fiber connectors is A: the model takes the left one, as on page 27.'],
tasks:[
T('Connect a triax camera to a fiber base station','converter, long distance, triax to fiber, glasvezel',['Connect the triax cable from the camera with the LDK 5418 adapter.','Connect the fiber to the base station.','With two single fibers, connect mains power as well.'],['c-trx','c-fib','c-ac'],[13,14,15]),
T('Make it use its own mains power','local power, force, netstroom, 230 v',['Take off the hybrid fiber connector.','Connect the mains. The converter starts on local power.','Connect the hybrid fiber again.'],['c-fib','c-ac','l-loc'],[16]),
T('Find out why there is no signal','no picture, fault, storing, geen beeld',['Look at the two STATUS lamps. Left is triax, right is fiber.','Red flashing means no signal from that side. Red or yellow means: check the cabling.','Look at CAM TST for a short or open cable.'],['l-ts','l-fs','l-tst'],[20,21,22]),
T('Check the quality of the cable','cable length, margin, signal strength, kabel',['Count the lights of the left bar for triax and the right bar for fiber.','Six lights is best.'],['l-tq','l-fq'],[20,21]),
T('Use it outside in the rain','rain, water, ip54, regen, buiten',['Keep it flat, in its normal position.','Do not put a rain cover on it: it needs air.','Put the caps on connectors you do not use. Pull the mains plug out of the wall before you take off a wet plug.'],['c-ac'],[7,8])
],
build:LDK4426Model});
}
