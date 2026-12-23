/* Writes ikegami-hchd300/menus.js and device.js. The HC-HD300 manual (1412) has the page order and nearly all wording of the HDK-73 manual,
   so the HDK-73 guide is the base and every difference in the HC-HD300 manual is applied here. Change facts here, not in the output.
   p = printed page numbers; PDF page = printed page + 16. Run: node ikegami-shared/build-hchd300.js */
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8'),URL='https://www.ikegami.com/dl/_en/7ac61e7f342e8226914776cf0de308f9';
const S={window:{}};S.window=S;vm.createContext(S);S.Guide=g=>S.G=g;vm.runInContext(rd('ikegami-hdk73/menus.js')+'\n'+rd('ikegami-hdk73/device.js'),S);
const M=JSON.parse(JSON.stringify(S.CAM_MENUS)),G=JSON.parse(JSON.stringify(S.G)),OO='ON|OFF',H='-100..+100',MP='OFF|SMPTE|EBU|ITU-709|USER1|USER2';
const g=n=>{for(const P of M)for(const x of P.groups)if(x.n==n)return x;throw n},it=(a,n)=>{const x=g(a).items.find(x=>x[0].trim()==n);if(!x)throw a+'/'+n;return x},set=(a,n,o)=>{const x=it(a,n);Object.entries(o).forEach(([i,v])=>x[i]=v)},del=(a,...n)=>n.forEach(m=>{it(a,m);g(a).items=g(a).items.filter(x=>x[0].trim()!=m)}),ins=(a,after,...x)=>{const l=g(a).items,i=l.indexOf(it(a,after));l.splice(i+1,0,...x)};
/* MENU (1/4), pages 81 to 83 */
set('VF DISPLAY','MARKER/CHAR LVL',{2:'0..100'});set('VF DISPLAY','SIDE MASK',{2:'OFF|ON-4:3|ON-13:9|ON-16:9'});
set('FOCUS ASSIST','AREA ON/OFF SW',{2:'VTR SW|EXT SW|NONE'});set('FOCUS ASSIST','AREA DISP TIME',{2:'0.5..5.0S/0.5'});
set('FOCUS ASSIST','AREA SIZE',{2:'0..100',3:'Size of the area. 100 is the whole screen.'});set('FOCUS ASSIST','AREA LEVEL',{3:'Picture level in the area.'});set('FOCUS ASSIST','AREA COLOR',{3:'Black and white, colour or negative.'});set('FOCUS ASSIST','EDGE BOOST LEVEL',{2:'0..100'});set('FOCUS ASSIST','EDGE COLOR',{3:'Colour of the edges.'});
set('VF MODE','VF VIDEO SELECT',{2:'Y|R|G|B|R+G+B|(R/G/B)'});
/* MENU (2/4), page 84 */
set('VIDEO OUTPUT MODE','MON SDI OUT',{2:'VF|MAIN|RETURN'});set('FAN CONTROL','VF CONT',{3:'Shows the speed of the viewfinder fan.'});
/* MENU (3/4), pages 86 to 88 */
ins('LENS SELECT','AUTO x0.8 CONV',['X0.8 CONV CONT','OFF',OO,'Turn it on to control the 0.8x converter inside the lens. Leave it off when you do not use one.']);
g('AWB/ABB MODE').items.find(x=>x[0]=='REFERENCE SET')[3]='Makes the reference values. From the menu this needs switch 2 of S3 inside the camera on, changed with the power off. From the control panel it does not.';
del('PROCESS MODE','GAMMA TYPE','NR MODE');set('PROCESS MODE','HI-LIGHT DTL',{1:'ON'});set('PROCESS MODE','SMOOTH KNEE',{1:'TYPE-1'});M[2].groups=M[2].groups.filter(x=>x.n!='CUSTOM GAMMA DATA');
/* MENU (4/4), page 89 */
del('INCOM SETUP','FRONT MIC ON SEL');
/* ENGINEER, pages 90 to 93 */
const E1=M[4].groups;
E1.unshift({n:'AUTO DPC',p:90,what:'Hides defective pixels of the sensors.',items:[['DPC','ON',OO,'Turns all pixel corrections on.'],['DETECT MODE','WHT+BLK','WHT+BLK|WHITE|BLACK','Which defective pixels are corrected: white, black or both.'],['SAMPLE AREA SET','---','','Places the window in which pixels are corrected.'],['AUTO DPC','---','','Finds and corrects defective pixels by itself.'],['DPC EFFECT CHK','OK','OK|CANCEL','Checks the correction in all setting ranges.'],['DPC CLEAR','OK','OK|CANCEL','Deletes all correction data.'],['SAMPLE GUIDE LINE','ALL ON','ALL ON|H ON|V ON|ALL OFF','Help lines on the window of SAMPLE AREA SET.'],['AREA SELECT SPEED','FAST','FAST|NORMAL','How fast that window moves.']]});
g('FIBER SINGLE MODE CONT').what='Runs the camera from power on the adapter while it is on a base station. The fiber cable then gives no power.';
del('CAMERA ID SETUP','DIMMER');g('MATRIX PRESET DATA').items=[1,2,3].map(n=>[`MATRIX ${n}`,'---',MP,`Matrix behind number ${n}. The factory setting depends on the country.${n==1?' USER1 and USER2 need DATA SET MODE on.':''}`]);
[1,2].forEach(n=>set('INCOM SETUP (ENG)',`INCOM${n} GAIN`,{3:`Microphone gain of headset ${n}.`}));
const io=[['INCOM1 -> INCOM2','OFF',OO,'Connects the talk line of headset 1 to headset 2.'],['INCOM1 <- INCOM2','OFF',OO,'Connects the talk line of headset 2 to headset 1.']];
E1.push({n:'INCOM SETUP (ENG), part 2',p:92,what:'How the intercom lines are connected.',items:[['INCOM MODE','NORMAL','NORMAL|CROSS|1LINE ENG|USA|USER1|USER2','Ready-made connection of the intercom lines.'],['INCOM MODE SETUP: DATA LOAD','READY','READY|NORMAL|CROSS|1LINE ENG|USA|USER1|USER2|CANCEL','Loads a ready-made connection to start from.'],
 ...[['INCOM1 MIX','ENG',1],['INCOM2 MIX','PRD',2]].map(([a,b,n])=>[' '+a,b,'ENG|PRD|BOTH|SW LINK|OFF',`Line that headset ${n} talks on. With SW LINK the switch on the rear chooses, for talking and listening.`]),...io.map(x=>[' '+x[0],...x.slice(1)]),...io.map(x=>[' AFTER VR MIX: '+x[0],...x.slice(1)]),[' DATA SAVE','READY','READY|USER1|USER2|CANCEL','Saves the connection as USER1 or USER2.'],
 ['PGM FRONT VR','PGM1','PGM1|PGM2','Programme sound controlled by the PGM knob on the side.'],['PGM SETUP: PGM LEVEL','LOW','NORMAL|LOW','Level of programme sound. LOW is 10 dB lower.'],...[['PGM2','ON'],['PGM3','OFF'],['MIC1','OFF'],['MIC2','OFF']].map(([s,d])=>[`PGM SETUP: PGM2 OUT ${s}`,d,OO,`Puts ${s} on programme line 2.`]),...[1,2].map(n=>[`BELT PACK: INCOM${n} B.P`,'OFF',OO,`Turn it on when a belt pack (option) is connected to INCOM-${n}.`])]},
 {n:'ENGINEER SET FILE RENEW',p:92,what:'Stores the present state of the camera as your own settings.',items:[['DATA RENEW MODE','---','','Saves levels and menu settings. PRESET FILE LOAD brings them back as ENGINEER.']]});
const CFG={n:4,page:78,pages:{m3:95,lens:95,card:101,load:103,pre:109},x08:1,top:M[0].groups.map(x=>x.n),top3:[...M[2].groups.map(x=>x.n),'MENU MODE']};
fs.writeFileSync(path.join(R,'ikegami-hchd300/menus.js'),`/* Ikegami HC-HD300. Written by ikegami-shared/build-hchd300.js: change it there. p = printed page numbers; PDF page = printed page + 16. */\nwindow.CAM_MENU_URL=${JSON.stringify(URL)};\nwindow.CAM_CFG=${JSON.stringify(CFG)};\nwindow.CAM_MENUS=[\n${M.map(P=>`{n:${JSON.stringify(P.n)},${P.eng?'eng:1,':''}groups:[\n${P.groups.map(x=>' '+JSON.stringify(x)).join(',\n')}]}`).join(',\n')}];\n`);

/* controls */
const c=id=>{const x=G.controls.find(x=>x.id==id);if(!x)throw id;return x},go=(a,n)=>{for(let i=0;i<M.length;i++)for(let j=0;j<M[i].groups.length;j++)if(M[i].groups[j].n==a){const l=n?M[i].groups[j].items.findIndex(x=>x[0].trim()==n):0;if(l<0)throw n;return `${i}-${j}-${l}`}throw a},t=n=>{const x=G.tasks.find(x=>x.n==n);if(!x)throw n;return x};
G.controls=G.controls.filter(x=>x.id!='exp').map(x=>({...x,n:x.n.replace('INTERCOM TALK SELECT','INCOM TALK SELECT').replace('INTERCOM FRONT VR SELECT','INCOM FRONT VR SELECT').replace('INTERCOM','INCOM')}));
for(const x of G.controls)for(const f of ['use','what','warn'])if(x[f])x[f]=x[f].replace('INTERCOM FRONT VR SELECT','INCOM FRONT VR SELECT').replace('Q-TV works only with a base station.','Q-TV works only with a base station.');
c('shutt').spec=[['Preset speeds','1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000'],['Variable, 59.94 Hz','1/60.2 to 1/2040'],['Variable, 50 Hz','1/50.2 to 1/2000']];
c('filthead').p=[15,66];c('ccf').p=c('ndf').p=[15,30];
for(const i of ['shutt','awb','awbsel'])c(i).p=c(i).p.map(p=>p==16?15:p);c('filtled').p=15;
Object.assign(c('mount'),{what:'Takes 1/3-inch broadcast HD lenses.',spec:[['Mount','1/3-inch bayonet']],p:[20,43,119]});c('lenslock').p=[20,43];c('lensconn').p=[20,43,125,126];c('fclamp').p=[20,43];
Object.assign(c('camconn'),{p:[18,53,54,128],what:'Connects the camera to the BSF-300 base station with a fiber camera cable.',use:'Fix the cable in the CAMERA CABLE clamp. To unplug, pull the unlocking ring on the plug towards you.',spec:[['Type','Neutrik opticalCON DUO'],['Contacts','2 optical, 2 control, 2 power'],['Longest cable','350 m with the VFL200HD viewfinder']],warn:'Turn the power off before you unplug the cable. Hold the plug, not the cable.',est:'how far the elbow sticks out from the body.'});
c('breaker').p=[18,114];c('hook').p=[14,18,48];c('vfconn').p=[18,45,127];c('vflock').p=[18,45];c('sdi').p=[22,52];c('sdi').use='SDI OUT in MENU (2/4) turns it on and off.';c('qtv').p=[23,52];c('qtvsw').p=23;c('monsdi').p=[24,52];c('dcout').p=[23,134];c('io').p=[22,134];c('remote').p=[22,133];c('dcin').p=[23,49,132];c('aux').p=23;
for(const n of [1,2]){Object.assign(c('mic'+n),{p:[23,47,132]});c(`mic${n}p`).p=[23,58];Object.assign(c('ic'+n),{p:[n==1?23:22,48,129,130,131],spec:[['Versions','5-pin (shown here), 7-pin, 4-pin or 3-pin XLR, or a 114B jack']]})}
c('ic1').use='Plug in the headset, set the MIC switch to ON and turn the volume up from low.';c('ic1mic').p=24;c('talk').p=23;for(const i of ['ic1vol','ic1p1','ic1p2'])c(i).p=[23,71];
c('ear').go=go('INCOM SETUP (ENG)','EARPHONE: INCOM1');c('gain').go=go('MID/HIGH GAIN MODE');c('card').go=go('MEMORY CARD');c('mich').p=[26,47];
c('vfb').use='The model is the VFL200HD, a 2-inch colour viewfinder. Lights inside show tally, low battery, a non-standard setting (!) and the lens extender (EXT). A 7-inch LCD viewfinder is an option.';
c('fkeys').p=[26,27,59];c('contr').label='CONTRAST';
/* tasks */
const PG={'Go back to the factory settings':[109,110],'Save the settings on a memory card':[101],'Load settings from a memory card':[103]};for(const n in PG)t(n).p=PG[n];
t('Go back to the factory settings').go=go('PRESET FILE LOAD');t('Change the gain').go=go('MID/HIGH GAIN MODE');t('Set the shutter speed').p=[72,73];
G.tasks.push(
 {n:'Fit a lens',say:'mount lens, attach lens, objectief plaatsen',steps:['Put the camera on a tripod or a flat surface. Push the LENS LOCK lever up and take off the cap.','Line up the pin of the lens with the notch in the mount and slide the lens in level.','Hold the lens and push the lever down. Check that there is no play.','Plug the lens cable into LENS and put it in the clamps.'],c:['lenslock','mount','lensconn','fclamp'],p:[43]},
 {n:'Fit the viewfinder',say:'mount viewfinder, attach vf, zoeker plaatsen',steps:['Set POWER to OFF.','Tilt the eyepiece up 90 degrees.','Slide the rail of the viewfinder into the guide on the camera, from the left, until it clicks. Then lock it.','Plug the cable into the VF connector until the lock button clicks.'],c:['power','vfconn','vflock'],p:[45]},
 {n:'Put the camera on a tripod',say:'mount tripod, statief',steps:['Lock the tilt and pan of the tripod.','Put the rear wedge of the camera in the groove of the mount plate and move it back a little.','Put the front wedge in and tighten the lock lever until it clicks.','Check that the camera does not wobble.'],p:[41,42]},
 {n:'Connect the camera to the base station',say:'fiber cable, bsf-300, camerakabel',steps:['Connect CAMERA on the BSF-300 to CAMERA on the camera with a fiber cable.','Put the cable in the CAMERA CABLE clamp.','Set POWER on the camera to BS.','Turn on the base station.'],c:['camconn','camclamp','power'],p:[53,60]},
 {n:'Use the camera without a base station',say:'stand alone, ac adapter, self contained',steps:['Connect an AC adapter to DC IN.','Turn the adapter on.','Set POWER on the camera to EXT. The indicator turns green.'],c:['dcin','power','powerled'],p:[49,60]},
 {n:'Connect a headset',say:'intercom, talk to the control room, koptelefoon',steps:['Turn the volume knobs down.','Plug the headset into INCOM-1.','Set the INCOM-1 MIC switch to ON.','Turn the volume up slowly to a comfortable level.'],c:['ic1','ic1mic','ic1vol'],p:[48,71]},
 {n:'Call the control room',say:'call button, attention, oproep',steps:['Press CALL on the rear. The red tally lamps on the base station and control panel light and a buzzer sounds.'],c:['call'],p:[22]},
 {n:'Connect a microphone',say:'mic, phantom power, 48v, microfoon',steps:['Set the MIC POWER switch to +12V, OFF or +48V, whichever the microphone needs.','Plug the microphone into MIC-1 or MIC-2.','Set the level in MENU (1/4), MIC GAIN CONTROL.'],c:['mic1p','mic2p','mic1','mic2'],go:go('MIC GAIN CONTROL'),p:[47,58,82]},
 {n:'Show colour bars',say:'bars, test picture, kleurenbalk, testbeeld',steps:['Set OUTPUT to BARS. Set it to CAM to go back to the picture.'],c:['output'],p:[16]},
 {n:'Make the camera quiet',say:'fan noise, silent, ventilator, stil',steps:['Choose FAN CONTROL in MENU (2/4).','Set FAN CONT MODE to SLOW, QUIET or STOP. SLOW goes back to AUTO after 5 minutes.'],go:go('FAN CONTROL'),p:[84]},
 {n:'Look at the return picture',say:'programme picture, return video, retour',steps:['Turn the RET-1 SELECT switch on the rear to the return input you want, 1 to 4.','Hold RET-1 on the handle or on the far side.'],c:['ret1s','ret1'],p:[14,24]},
 {n:'Reduce the light with the ND filter',say:'too bright, overexposed, grijsfilter, neutral density',steps:['If the filter light is off, press FILTER HEAD so that the camera controls the filters.','Turn ND FILTER to 2 (25%), 3 (6.2%) or 4 (1.6%).'],c:['filthead','ndf'],p:[15]},
 {n:'Get power back after an overload',say:'no power, dead camera, breaker, geen stroom',steps:['Set POWER to OFF.','Push in the breaker on the far side of the camera.'],c:['power','breaker'],p:[114]},
 {n:'Remove defective pixels',say:'dead pixel, hot pixel, white dot, dode pixel',steps:['Run the automatic black balance. The camera corrects small pixel errors each time.','If one stays, turn on ENGINEER MENU in MENU (4/4) and run AUTO DPC.'],c:['awb'],go:go('AUTO DPC','AUTO DPC'),p:[115,90]},
 {n:'The viewfinder shows TEMP!! or FAN!!',say:'overheating, too hot, temperature warning, oververhit',steps:['TEMP!!: put a sunshade over the camera, or move it away from the heat.','FAN!!: a fan has stopped. See which one under FAN CONTROL in MENU (2/4) and have it checked.'],go:go('FAN CONTROL','FAN CONDITION'),p:[108]});
const D={title:'Ikegami HC-HD300',maker:'Ikegami',intro:'Compact system camera with three 1/3-inch CMOS sensors and the FA-300 fiber adapter. No longer made. Turn it, pick a control, read what it does.',example:'intercom',
 manual:{url:URL,name:'HC-HD300 (FA-300) Operation Manual (PDF)',date:'edition 1412, version 1 (U)',size:(fs.existsSync('/tmp/ike/pdf/'+URL.split('/').pop()+'.pdf')?(fs.statSync('/tmp/ike/pdf/'+URL.split('/').pop()+'.pdf').size/1e6).toFixed(1):'')+' MB',offset:16,note:'The product page was used only for the colour of the model.'},
 sources:[{n:'Ikegami HC-HD300 product page (discontinued model), used for the colours',url:'https://www.ikegami.com/product/detail/1033/'}],
 dist:G.dist,center:G.center,floor:G.floor,views:G.views,groups:G.groups,controls:G.controls,
 tasks:G.tasks,
 unsure:['Depth of the viewfinder mount and of the turning elbow on the camera connector.','Height of the rear tally lamp on the viewfinder.','Depth and metal parts of the lens mount. The manual shows it from the front and as an outline from the side.','The underside. It is left plain and marked on the model.'],
 gaps:['The manual calls the operator side the "right view" and the other side the "left view", because it looks at the camera from the front.','The manual drawing and its labels disagree on which rear RET knob is 1 and which is 2. This page follows the numbers printed on the camera.','The menu copy draws only screens the manual pictures: the simple menu, MENU (1/4), MENU (3/4), VF DISPLAY, LENS SELECT, MEMORY CARD, SAVE FILE, LOAD FILE and PRESET FILE LOAD. Everything else is a list, and the place of the ENGINEER pages in the menu is not documented. Very long tables are split into parts here for reading.','The manual pictures MENU (3/4) twice: on page 95 with AWB/ABB MODE and MENU MODE, on page 109 with AUTO SETUP MODE. This page follows page 95, which fits the tables better, although they list MENU MODE under MENU (4/4).','The manual gives sensitivity as F10 at 59.94 Hz and F11 at 50 Hz, the second one calculated.','The camera body has the same outlines as the HDK-73, so both guides share one model. It was laid over the drawings on pages 121 to 124 of this manual to check it.','The intercom sockets are drawn as the 5-pin version.','The base station BSF-300 and the control panels have their own manuals.','Maker logos are left off the model on purpose, and the camera number 3 is only the example from the manual drawing.']};
const js=o=>JSON.stringify(o),list=a=>'[\n'+a.map(js).join(',\n')+']';
fs.writeFileSync(path.join(R,'ikegami-hchd300/device.js'),`/* Ikegami HC-HD300 (FA-300). Written by ikegami-shared/build-hchd300.js: change it there. p = printed page numbers; PDF page = printed page + 16.
   The manual names the sides as seen from in front of the lens: its "right view" is the operator's left (+z here). */
{let DOOR=()=>{};
Guide({
${['title','maker','intro','example','manual','sources','dist','center','floor','views','groups'].map(k=>k+':'+js(D[k])).join(',\n')},
door:{open:'Open switch cover',close:'Close switch cover',set:t=>DOOR(t)},
controls:${list(D.controls)},
menus:{title:'Menus',frame:'menu.html',intro:'The manual pictures some of the menu screens, and those work here. It lists all other settings in tables without showing their screens, so those are plain lists here.',
 tabs:CAM_MENUS.map((P,i)=>({n:P.n,p:[78,79,80],what:P.eng?'Hidden until you turn on ENGINEER MENU in MENU (4/4).':i?'':'The simple menu has this page only.',items:P.groups.flatMap((G,j)=>G.items.map((x,l)=>({n:x[0].trim(),at:G.n,what:x[3],opts:(x[2]||'').replace(/(\\d)\\.\\.([+-]?\\d)/g,'$1 to $2').replace(/\\/(0\\.\\d)$/,' in steps of $1').replaceAll('|',', ')+(x[1]!='---'&&x[2]?\`. Initial setting: \${x[1]}\`:''),p:x[4]||G.p,go:\`\${i}-\${j}-\${l}\`})))}))},
tasks:${list(D.tasks)},
unsure:${list(D.unsure)},
gaps:${list(D.gaps)},
/* The body is shared: ikegami-shared/unicam-body.js */
build(k){DOOR=UnicamBody(k,'HD300')}
});}
`);
console.log(D.controls.length,'controls',D.tasks.length,'tasks',M.map(P=>P.groups.reduce((s,x)=>s+x.items.length,0)));
