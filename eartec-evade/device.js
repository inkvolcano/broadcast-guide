const U='https://eartec.com/wp-content/uploads/',ME=U+'2022/12/ET_EVADE-and-XTREME_SinCh2022.pdf',MC=U+'2023/09/ET_CMOD_INST_5-22-23.pdf',PG='https://eartec.com/evade-programming/',SP='https://eartec.com/evade-specifications/',PT='https://eartec.com/evade-parts/';
const WEB={prog:['Eartec, EVADE programming',PG],spec:['Eartec, EVADE specifications',SP],parts:['Eartec, EVADE parts list',PT]};
const M=(name,url,date)=>({name,url,date,page:p=>WEB[p]?WEB[p][1]:url+'#page='+p,label:p=>WEB[p]?WEB[p][0]:'p. '+p});
const EV=M('Eartec EVADE and EVADE XTreme instructions',ME,'2022'),CM=M('Eartec EVADE CMod instructions',MC,'22 May 2023');
const G=[{id:'cup',n:'Ear cup with buttons',zoom:13},{id:'other',n:'Battery side',zoom:12},{id:'wear',n:'Headband and microphone',zoom:18}];
const SPEC=[['Range','Up to 1/2 mile (800 m)'],['Radio','2407 to 2475 MHz, 80 mW, GFSK'],['Users','Up to nine: one MAIN and eight Remotes'],['Temperature','0 to 50 °C']];
const base=(P,xt)=>[
 {id:'power',n:'Power button and light',g:'cup',what:'Press to switch on. Hold 4 to 5 seconds to switch off, and let go when the light blinks red.',pos:[['Flashes green','On, searches for the other headsets'],['Solid green','Connected'],['Green and red','Programming'],...(xt?[['Red','Microphone off']]:[])],p:[P,'prog'],k:'on off aan uit led lampje green groen'},
 {id:'volup',n:'Volume up',g:'cup',what:`Each press is one step louder. There are ${xt?'four':'five'} steps. A tone tells you that it is at the loudest step.`,spec:[['When programming','Hold it, after three presses on Volume down']],p:[P,'prog'],k:'louder harder volume geluid'},
 {id:'voldn',n:'Volume down',g:'cup',what:'Each press is one step softer. A tone tells you that it is at the softest step.',spec:[['When programming','Press three times quickly, before you hold Volume up']],p:[P,'prog'],k:'softer zachter volume geluid'},
 {id:'cup',n:'Ear cup',g:'cup',what:'Holds the radio. There is no beltpack.',spec:SPEC,p:['spec'],k:'radio range bereik frequency specifications'},
 {id:'pads',n:'Ear pad',g:'cup',what:'Soft pad around the ear.',p:['parts'],k:'cushion oorkussen replace'},
 {id:'mic',n:'Microphone',g:'wear',what:'Put it one finger width from your mouth, with the side marked TALK to your mouth.',p:[P],k:'mic talk praten foam position'}];
const BAT={id:'battery',n:'Battery',g:'other',what:'Charge it outside the headset, in the charger. Take it out when you do not use the headset, or it runs down.',spec:[['Battery','Lithium polymer, 3.7 V, 1000 mAh'],['Works for','8 hours on a full battery'],['Almost empty','A beep every 20 seconds']],pos:[['Red light on the charger','Charging'],['Green light on the charger','Full']],k:'accu charge opladen lithium beep'};
const head=dbl=>[...base(2),
 {id:'label',n:'Eartec logo',g:'cup',what:'Logo of the maker.',p:[2]},
 {id:'evx',n:'EVx Full Duplex text',g:'cup',what:'Series name. Full duplex means that everybody can talk and listen at the same time, without a talk button.',p:['spec'],k:'full duplex praten tegelijk'},
 {...BAT,p:[2,'spec']},
 {id:'release',n:'Battery release button',g:'other',what:'Press it to take the battery out. It is at the top of the battery compartment.',p:[2],k:'open eject accu'},
 ...(dbl?[{id:'cup2',n:'Second ear cup',g:'other',what:'Ear cup for the other ear. It carries the battery.',p:['spec'],k:'double dual ear'}]:[{id:'cell',n:'Battery housing',g:'other',what:'Carries the battery on the outside.',p:[2]},{id:'offpad',n:'Side pad',g:'other',what:'Rests on your head. That ear stays free.',p:['parts'],k:'single ear one ear'},{id:'bracket',n:'Holder of the battery side',g:'wear',what:'Connects the battery side to the headband with two screws.',p:['parts']}]),
 {id:'boom',n:'Microphone arm',g:'wear',what:'Turn it up to mute the microphone, down to talk. It turns 270 degrees over the top, so you can wear it on the left or right.',pos:[['Up','Microphone off'],['Down','Microphone on']],p:[2],k:'mute automute dempen boom arm stil'},
 {id:'slider',n:'Size slide',g:'wear',what:'Pull it out to make the headband larger.',p:['spec'],k:'adjust fit maat passen'},
 {id:'fork',n:'Holder of the ear cup',g:'wear',what:'Connects the ear cup to the headband.',p:['spec']},
 {id:'band',n:'Headband',g:'wear',what:'Padded headband, adjustable.',p:['spec'],k:'hoofdband'}];
const xtr=[...base(4,true),
 {id:'micbtn',n:'MIC button',g:'cup',what:'Switches the microphone off and on. The power button is red while the microphone is off.',p:[4],k:'mute dempen stil microphone microfoon'},
 {id:'label',n:'EVx logo',g:'cup',what:'Series name.',p:[4]},
 {id:'cup2',n:'Second ear cup',g:'other',what:'Ear cup for the other ear.',p:[4],k:'double dual ear'},
 {...BAT,p:[4,'spec']},
 {id:'door',n:'Battery door',g:'other',what:'Press it and slide it down to open. Close it after you put the battery in, and latch it.',p:[4],k:'klepje cover open'},
 {id:'boom',n:'Microphone arm',g:'wear',what:'Flexible arm for the microphone. The arm does not mute this headset: use the MIC button.',p:[4],k:'arm gooseneck'},
 {id:'strap',n:'Strap over the head',g:'wear',what:'Fabric strap. It fits under a hard hat.',p:['spec'],k:'hoofdband helmet helm'},
 {id:'neck',n:'Band behind the head',g:'wear',what:'Holds the ear cups together behind your head.',p:[4],k:'nekband'}];
const HV={front:{n:'Front and side',az:-52,el:8,d:35},cup:{n:'Buttons',az:-90,el:0,d:10,t:[-5,-.3,0]},bat:{n:'Battery side',az:90,el:0,d:12,t:[5,-.3,0]},face:{n:'From the front',az:0,el:4},in:{n:'Ear pad',az:62,el:12,d:15,t:[-3,-.5,0]}};
const HX=[{id:'led',n:'Green light on',on:true},{id:'red',n:'Red light on'},{id:'up',n:'Microphone up (muted)'},{id:'batt',n:'Battery out'}];
const hd=(id,n,t,i)=>({id,n,over:{title:t,intro:i,manual:EV,views:HV,dist:35,center:[0,.6,3],floor:-7.7,groups:G,controls:head(id=='evd'),extras:HX,modelNote:'Shape and places come from the photos in the manual and Eartec\'s product photos. Eartec gives no size of the headset, so its size in the model is an estimate.',unsure:['The size of the headset. No manual or product page gives it.','What tells a MAIN headset from a Remote on the outside. The manual says that the MAIN headset is labeled, but shows no picture of the label.','The inside of the battery compartment.']}});
Guide({title:'Eartec EVADE, EVADE XTreme and CMod',maker:'Eartec',intro:'Wireless full duplex intercom with the radio in the headset.',example:'mute the microphone',
 manual:EV,views:HV,dist:35,groups:[],controls:[],build:buildEX,
 sources:[{n:'Eartec EVADE and EVADE XTreme instructions (PDF, 4 pages)',url:ME},{n:'Eartec EVADE CMod instructions (PDF, 2 pages)',url:MC},...Object.values(WEB).map(([n,url])=>({n,url})),{n:'All Eartec instructions',url:'https://eartec.com/instruction/'}],
 tasks:[
  {n:'Switch the headsets on',say:'start, turn on, aanzetten, connect, opstarten',steps:['Press the power button of the MAIN headset. Its light flashes green.','Press the power button of each Remote headset.','Wait until all lights are solid green. Then they are connected.'],c:['power'],p:[2],m:['evs','evd','xt']},
  {n:'Switch the headsets off',say:'turn off, uitzetten, shut down, battery drains',steps:['Hold the power button for 4 to 5 seconds. Let go when the light blinks red.','Take out the batteries if you store the headsets.'],c:['power','battery'],p:[2],m:['evs','evd','xt']},
  {n:'Mute the microphone',say:'mute, stil, dempen, microfoon uit',steps:['Turn the microphone arm up. The microphone switches off by itself.','Turn it down to talk again.'],c:['boom'],p:[2],m:['evs','evd']},
  {n:'Mute the microphone',say:'mute, stil, dempen, microfoon uit',steps:['Press the MIC button. The power button turns red: the microphone is off.','Press it again to talk.'],c:['micbtn','power'],p:[4],m:['xt']},
  {n:'Change the volume',say:'louder, softer, harder, zachter, geluid',steps:['Press Volume up or Volume down.','A tone means the softest or loudest step.'],c:['volup','voldn'],p:[2],m:['evs','evd','xt']},
  {n:'Replace the battery',say:'low battery, beep, accu wisselen, change battery, piept',steps:['Press the release button at the top of the battery compartment and take the battery out.','Snap the full battery into place.'],c:['release','battery'],p:[2],m:['evs','evd']},
  {n:'Replace the battery',say:'low battery, beep, accu wisselen, change battery, piept',steps:['Press the battery door and slide it down.','Put in the full battery.','Close the door and latch it.'],c:['door','battery'],p:[4],m:['xt']},
  {n:'Wear the microphone on the other side',say:'left ear, right ear, links, rechts, omdraaien',steps:['Turn the microphone arm over the top to the other side.','Put the headset on the other way round.'],c:['boom'],p:[2],m:['evs','evd']},
  {n:'Clear the MAIN headset before you program',say:'reset, erase, wissen, unpair, ontkoppelen, replaced headset',steps:['Switch all headsets off. Then switch only the MAIN headset on. Its light flashes green.','Press Volume down three times quickly. Then hold Volume up until the light flashes green and red.','Hold Volume down for 5 seconds, until the red light flashes fast. The headset is empty.'],c:['power','voldn','volup'],p:['prog'],m:['evs','evd','xt']},
  {n:'Add a Remote to the MAIN headset',say:'pair, link, koppelen, programming, new headset, will not connect',steps:['Switch the MAIN headset on. Press Volume down three times quickly, then hold Volume up until its light flashes green and red.','Switch the Remote on and do the same with its buttons.','Its light flashes green fast and then turns solid red: programmed.','Repeat this for each Remote. Then switch all headsets off.'],c:['power','voldn','volup'],p:['prog'],m:['evs','evd','xt']},
  {n:'Pair the CMod with a MAIN headset',say:'programming, koppelen, link, channel 1, channel 2, kanaal',steps:['Put the MAIN headset in programming mode: press Volume down three times quickly, then hold Volume up until its light flashes green and red.','Switch the CMod on. The channel lights behind the belt clip flash green.','Hold button 1 for channel 1 for 5 seconds. Its light turns red and then blinks green.','Switch the MAIN headset and the CMod off.','Do the same with button 2 and a second MAIN headset for channel 2.'],c:['clip','prog1','prog2'],p:['prog'],m:['cmod']},
  ...cmodTasks({all:16})],
 models:[
  hd('evs','EVADE, single ear','Eartec EVADE, single','Wireless intercom headset for one ear. The radio and battery are in the headset, so there is no beltpack.'),
  hd('evd','EVADE, double ear','Eartec EVADE, double','Wireless intercom headset for two ears. The radio and battery are in the headset, so there is no beltpack.'),
  {id:'xt',n:'EVADE XTreme',over:{title:'Eartec EVADE XTreme',intro:'Wireless intercom headset that you can wear under a hard hat, with a MIC button on the ear cup.',manual:EV,
   views:{front:{n:'Front and side',az:52,el:8,d:35},cup:{n:'Buttons',az:90,el:0,d:12,t:[5,0,0]},bat:{n:'Battery side',az:-90,el:0,d:13,t:[-5,0,0]},back:{n:'Back',az:150,el:14},face:{n:'From the front',az:0,el:4}},dist:35,center:[0,1.5,0],floor:-6.9,groups:G,controls:xtr,extras:[HX[0],{id:'red',n:'Microphone off (red light)'},HX[3]],
   modelNote:'Shape and places come from the photos in the manual and Eartec\'s product photos. Eartec gives no size of the headset, so its size in the model is an estimate.',
   unsure:['The size of the headset. No manual or product page gives it.','On which ear cup the battery compartment sits, and where. The manual shows it only close up.','Which volume button is on the left. The model follows the photo in the manual.','How the strap is fastened inside the ear cups.']}},
  {id:'cmod',n:'CMod',over:cmodOver({title:'Eartec CMod for EVADE',fam:'EVADE',manual:CM,hours:'6 to 8 hours',per:8,all:16,prog:'prog'})}]});
