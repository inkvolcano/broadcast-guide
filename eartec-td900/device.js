const U='https://eartec.com/wp-content/uploads/',MT=U+'2024/09/ET_TD_SinCh2024.pdf',MP=U+'2026/10/ClassicTDprogramming.pdf';
const WEB={prog:['Eartec, TD900 headset programming',MP]};
const TM={name:'Eartec TD900 Wireless instruction manual',url:MT,date:'2024',page:p=>WEB[p]?WEB[p][1]:MT+'#page='+p,label:p=>WEB[p]?WEB[p][0]:'p. '+p};
const G=[{id:'cup',n:'Ear cup with buttons',zoom:13},{id:'other',n:'Battery side',zoom:12},{id:'wear',n:'Headband and microphone',zoom:18}];
const BT=[['Battery','Lithium polymer'],['Works for','6 hours on a full battery (a picture in the manual says 10 hours)'],['Almost empty','A beep that repeats']];
const head=dbl=>[
 {id:'power',n:'Power button and light',g:'cup',what:'Press to switch on. To switch off, hold it for 2 to 3 seconds and let go when the light turns red.',pos:[['Flashes','On, not linked yet'],['Solid','Headsets are linked'],['Flashes green and red','Programming mode']],p:[2,'prog'],k:'on off aan uit led lampje green groen red rood'},
 {id:'volup',n:'Volume up',g:'cup',what:'Louder, five steps. You hear a tone for each step and a double tone at the loudest one.',spec:[['When programming','Hold it, after three quick presses on Volume down']],p:[2,'prog'],k:'louder harder volume geluid'},
 {id:'voldn',n:'Volume down',g:'cup',what:'Softer, five steps. A double tone means the softest step.',spec:[['When programming','Press it three times quickly, before you hold Volume up']],p:[2,'prog'],k:'softer zachter volume geluid'},
 {id:'label',n:'TD 900 text',g:'cup',what:'Name of the headset.',p:[1]},
 {id:'cup',n:'Ear cup',g:'cup',what:'Holds the radio. There is no beltpack.',p:[1],k:'radio'},
 {id:'pads',n:'Ear pad',g:'cup',what:'Soft pad around the ear.',p:[1],k:'cushion oorkussen'},
 ...(dbl?[{id:'cup2',n:'Second ear cup',g:'other',what:'Ear cup for the other ear. The manual does not show where the battery sits on the double headset.',spec:BT,p:[1,2],k:'double dual ear battery accu'}]:[
 {id:'battery',n:'Battery',g:'other',what:'Snap it into place. Take it out when you do not use the headset. Charge it in the multi-charger.',spec:BT,pos:[['Red light on the charger','Charging'],['Green light on the charger','Full']],p:[2],k:'accu charge opladen lithium beep'},
 {id:'release',n:'Battery release button',g:'other',what:'Press it to take the battery out. It is at the top of the battery compartment.',p:[2],k:'open eject accu'},
 {id:'cell',n:'Battery housing',g:'other',what:'Carries the battery on the outside.',p:[2]},
 {id:'offpad',n:'Side pad',g:'other',what:'Rests on your head. That ear stays free.',p:[1],k:'single ear one ear'},
 {id:'bracket',n:'Holder of the battery side',g:'wear',what:'Connects the battery side to the headband.',p:[1]}]),
 {id:'mic',n:'Microphone',g:'wear',what:'Put it one finger width from your mouth and speak into the side marked TALK.',p:[2],k:'mic talk praten foam position'},
 {id:'boom',n:'Microphone arm',g:'wear',what:'Turn it up to mute the microphone. It turns 270 degrees over the top, so you can wear it on the left or right.',pos:[['Up','Microphone off'],['Down','Microphone on']],p:[2],k:'mute automute dempen boom arm stil'},
 {id:'slider',n:'Size slide',g:'wear',what:'Part of the headband above the ear cup.',p:[1],k:'adjust fit maat'},
 {id:'fork',n:'Holder of the ear cup',g:'wear',what:'Connects the ear cup to the headband.',p:[1]},
 {id:'band',n:'Headband',g:'wear',what:'Padded headband.',p:[1],k:'hoofdband'}];
const HV={front:{n:'Front and side',az:-52,el:8,d:35},cup:{n:'Buttons',az:-90,el:0,d:10,t:[-5,-.3,0]},bat:{n:'Other side',az:90,el:0,d:12,t:[5,-.3,0]},face:{n:'From the front',az:0,el:4},in:{n:'Ear pad',az:62,el:12,d:15,t:[-3,-.5,0]}};
const HX=dbl=>[{id:'led',n:'Green light on',on:true},{id:'red',n:'Red light on'},{id:'up',n:'Microphone up (muted)'},...(dbl?[]:[{id:'batt',n:'Battery out'}])];
const ALL=['td9s','td9d'];
const hd=(id,n,t,i)=>({id,n,over:{title:t,intro:i,controls:head(id=='td9d'),extras:HX(id=='td9d'),modelNote:'Shape and places come from the photos in the manual and Eartec\'s product photos. Eartec gives no size of the headset, so its size in the model is an estimate.',unsure:['The size of the headset. No manual or product page gives it.','What tells a MAIN headset from a Remote on the outside. The manual says that the MAIN headset is labeled, but shows no picture of the label.',id=='td9d'?'Where the battery sits on the double headset. The manual shows only the single headset from that side.':'The inside of the battery compartment and the print on the battery.','Which volume button is on the left. The drawing in the manual has Volume up on the left, all photos have it on the right. The model follows the photos.']}});
Guide({title:'Eartec TD900',maker:'Eartec',intro:'Wireless full duplex intercom with the radio in the headset.',example:'mute the microphone',
 manual:TM,views:HV,dist:35,center:[0,.6,3],floor:-7.7,groups:G,controls:head(false),extras:HX(false),build:buildEX,
 sources:[{n:'Eartec TD900 Wireless instruction manual, single and double (PDF, 2 pages)',url:MT},{n:'Eartec TD900 HD headset programming (PDF, 1 page)',url:MP},{n:'All Eartec instructions',url:'https://eartec.com/instruction/'}],
 tasks:[
  {n:'Switch the headsets on',say:'start, turn on, aanzetten, connect, opstarten',steps:['Press the power button of the headset labeled MAIN. Its light flashes. This headset must be on, or the others cannot link.','Press the power button of each Remote headset.','Wait until all lights are solid. Then they are linked.'],c:['power'],p:[2],m:ALL},
  {n:'Switch the headsets off',say:'turn off, uitzetten, shut down, battery drains',steps:['Hold the power button for 2 to 3 seconds. Let go when the light turns red.','Take out the battery if you do not use the system.'],c:['power','battery'],p:[2],m:ALL},
  {n:'Mute the microphone',say:'mute, stil, dempen, microfoon uit',steps:['Turn the microphone arm up. The microphone mutes by itself.','Turn it down to talk again.'],c:['boom'],p:[2],m:ALL},
  {n:'Change the volume',say:'louder, softer, harder, zachter, geluid',steps:['Press Volume up or Volume down. There are five steps.','A double tone means the softest or loudest step.'],c:['volup','voldn'],p:[2],m:ALL},
  {n:'Replace the battery',say:'low battery, beep, accu wisselen, change battery, piept',steps:['Press the release button at the top of the battery compartment and take the battery out.','Snap the full battery into place.'],c:['release','battery','cup2'],p:[2],m:ALL},
  {n:'Charge the batteries',say:'opladen, accu, charging, red light, green light',steps:['Put the battery in the multi-charger, with the contacts lined up.','Red means charging, green means full. Each slot has its own light.'],c:['battery','cup2'],p:[2],m:ALL},
  {n:'Wear the microphone on the other side',say:'left ear, right ear, links, rechts, omdraaien',steps:['Turn the microphone arm over the top to the other side.','Put the headset on the other way round.'],c:['boom'],p:[2],m:ALL},
  {n:'Clear the MAIN headset before you program',say:'reset, erase, wissen, unpair, ontkoppelen, replaced headset',steps:['Switch everything off. Then switch only the MAIN headset on. Its light flashes green.','Press Volume down three times quickly. Then hold Volume up. The light flashes green and red.','Hold Volume down for 3 seconds, until the red light flashes fast. The MAIN headset is empty.'],c:['power','voldn','volup'],p:['prog'],m:ALL},
  {n:'Add a Remote to the MAIN headset',say:'pair, link, koppelen, programming, new headset, will not connect',steps:['Switch the MAIN headset on. Press Volume down three times quickly, then hold Volume up. The light flashes green and red.','Switch the Remote on and do the same with its buttons.','Its light flashes green and red, then fast green, and then turns solid red: programmed.','Repeat this for each Remote. Do listen-only headsets last.','Switch all headsets off to finish.'],c:['power','voldn','volup'],p:['prog'],m:ALL}].flatMap(t=>t.c.includes('cup2')?[{...t,c:t.c.filter(c=>c!='cup2'),m:['td9s']},{...t,c:t.c.filter(c=>c!='battery'&&c!='release'),m:['td9d']}]:[t.m.includes('td9d')&&t.c.includes('battery')?{...t,c:t.c.filter(c=>c!='battery')}:t]),
 models:[
  hd('td9s','TD900, single ear','Eartec TD900, single','Wireless intercom headset for one ear. The radio and battery are in the headset, so there is no beltpack.'),
  hd('td9d','TD900, double ear','Eartec TD900, double','Wireless intercom headset for two ears. The radio is in the headset, so there is no beltpack.')]});
