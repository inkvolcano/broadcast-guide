const U='https://eartec.com/wp-content/uploads/',MS=U+'2020/01/ScramblerPLUS.pdf',SP='https://eartec.com/eartec-scrambler-features-specifications/',SS=U+'2020/02/Scrambler_SPECS.pdf';
const WEB={spec:['Eartec, Scrambler features and specifications',SP],sheet:['Eartec, Scrambler specification sheet',SS]};
const SM={name:'Eartec Scrambler UHF, model SC 1000 Plus, manual',url:MS,date:'2020',page:p=>WEB[p]?WEB[p][1]:MS+'#page='+p,label:p=>WEB[p]?WEB[p][0]:'p. '+p};
const RAD=[
 {id:'power',n:'Power switch and volume knob',g:'top',what:'Turn it clockwise to switch the radio on. Turn further for louder, back for softer.',p:[1,2],k:'on off aan uit volume louder harder zachter geluid'},
 {id:'channel',n:'Channel selector',g:'top',what:'Turn it to the channel that you want. A voice tells you which channel you have.',spec:[['Channels','14 UHF channels'],['Privacy tones','38 CTCSS tones']],p:[1,2],k:'kanaal channel frequency knob'},
 {id:'led',n:'Light',g:'top',what:'Shows if the radio sends or receives.',pos:[['Flashes red','You are transmitting'],['Flashes blue','A message comes in']],p:[1,2],k:'led lampje red blue rood blauw'},
 {id:'antenna',n:'Antenna',g:'top',what:'Fixed antenna. Do not hold it while you transmit, and do not use the radio if the antenna is damaged.',p:[1,'sheet'],k:'antenne'},
 {id:'ptt',n:'PTT button',g:'side',what:'Push to talk. Hold it and speak, then let go to listen.',warn:'Do not transmit more than 50% of the time. Keep the radio at least 1 inch (2.5 cm) from your face.',p:[1,2],k:'talk praten zenden transmit call spreken'},
 {id:'scan',n:'Scan button',g:'side',what:'Named in the drawing of the manual. The manual does not explain it.',p:[1],k:'zoeken scan channels'},
 {id:'monitor',n:'Monitor button',g:'side',what:'Hold it to hear if somebody already uses the channel, before you make a call.',p:[1,2],k:'listen luisteren busy channel in use'},
 {id:'jack',n:'Headset jack',g:'side',what:'For a headset or speaker microphone. Eartec headsets have a molded plug with two pins.',p:[1,2],k:'headset plug connector koptelefoon oortje'},
 {id:'speaker',n:'Speaker',g:'front',what:'Plays incoming messages.',spec:[['Audio power','More than 500 mW']],p:[1,2],k:'luidspreker'},
 {id:'mic',n:'Microphone',g:'front',what:'Speak straight into it with a normal voice.',p:[1,2],k:'microfoon'},
 {id:'label',n:'Name plate',g:'front',what:'Name of the radio.',p:[2]},
 {id:'case',n:'Radio',g:'front',what:'Handheld two-way radio. One person talks at a time. The voice is scrambled, so others cannot listen in.',spec:[['Frequency','UHF, 462 to 467.7125 MHz'],['Transmit power','0.38 W in the manual, 0.5 W on the specification sheet'],['Mode','Simplex, FM (F3E)'],['Size','2.4 x 1.5 x 4 inch (61 x 38 x 102 mm)'],['Weight','5 oz (142 g)'],['Temperature','-30 to 60 °C'],['Licence','None required, according to the manual']],p:[1,2,'sheet'],k:'specifications scramble encrypt private'},
 {id:'battery',n:'Battery pack',g:'back',what:'Rechargeable lithium battery at the back of the radio.',spec:[['Voltage','7.2 V'],['Works for','8 to 10 hours'],['Charging','Up to 3 hours from empty']],p:[2,'sheet'],k:'accu lithium charge opladen'},
 {id:'contacts',n:'Charge contacts',g:'back',what:'Four gold contacts. They must touch the contacts in the charger. Press here when you slide the battery on.',p:[2],k:'gold contact'},
 {id:'latch',n:'Battery latch',g:'back',what:'In the bottom. Slide and hold it to take the battery off.',p:[2],k:'release open accu'},
 {id:'clip',n:'Belt clip',g:'back',what:'Wear the radio on your belt only with this clip.',p:[1],k:'riemclip belt'}];
const EXN='The front half and the back come from the drawing and photos in the manual and Eartec\'s product photos.';
Guide({title:'Eartec Scrambler SC-1000 Plus',maker:'Eartec',intro:'Handheld two-way radio for use with Eartec headsets.',example:'change the channel',
 manual:SM,views:{front:{n:'Front',az:-24,el:12,d:31},side:{n:'Side buttons',az:-78,el:8,d:15,t:[0,-.4,0]},top:{n:'Knobs',az:-18,el:48,d:13,t:[0,4,0]},back:{n:'Back',az:160,el:10,d:24,t:[0,-1,0]},under:{n:'Bottom',az:180,el:-48,d:15,t:[0,-6,0]},right:{n:'Right side',az:78,el:8,d:17,t:[0,-1,0]}},dist:31,center:[0,.6,0],floor:-9.2,
 groups:[],controls:[],build:buildSCR,
 sources:[{n:'Eartec Scrambler UHF, model SC 1000 Plus, manual (PDF, 2 pages)',url:MS},...Object.values(WEB).map(([n,url])=>({n,url})),{n:'All Eartec instructions',url:'https://eartec.com/instruction/'}],
 tasks:[
  {n:'Switch the radio on',say:'turn on, aanzetten, start, power',steps:['Turn the power and volume knob clockwise.'],c:['power'],p:[2],m:['radio']},
  {n:'Change the channel',say:'channel, kanaal, frequency, other group',steps:['Turn the channel selector. The number is printed on the radio, and a voice tells you the channel.','All radios in the group must be on the same channel.'],c:['channel'],p:[2],m:['radio']},
  {n:'Make a call',say:'talk, praten, transmit, zenden, push to talk',steps:['Hold the monitor button to hear if the channel is free.','Hold the PTT button and speak into the microphone. The light flashes red.','Let go of the PTT button to listen.'],c:['monitor','ptt','mic','led'],p:[2],m:['radio']},
  {n:'Change the volume',say:'louder, softer, harder, zachter, geluid',steps:['Turn the volume knob clockwise for louder, counterclockwise for softer.'],c:['power'],p:[2],m:['radio']},
  {n:'Connect a headset',say:'koptelefoon, oortje, headset, plug in',steps:['Put the plug of the headset in the headset jack on the side.','Turn the microphone arm so that the microphone is 1 to 2 inches (2.5 to 5 cm) in front of your mouth, with TALK to your mouth.'],c:['jack'],p:[2],m:['radio']},
  {n:'Take the battery off',say:'remove battery, accu eruit, replace battery',steps:['Slide and hold the latch at the bottom.','Slide the battery backward, to the latch, and take it off.'],c:['latch','battery'],p:[2],m:['radio']},
  {n:'Put the battery on',say:'insert battery, accu erin, install',steps:['Put the front edge of the battery at the top of the compartment.','Press on the four gold contacts and slide the battery forward until it clicks.'],c:['battery','contacts'],p:[2],m:['radio']},
  {n:'Charge the radio',say:'opladen, charging, red light, green light, accu',steps:['Put the plug of the AC adapter in the jack at the back of the charger, and the adapter in the wall outlet.','Slide the radio with its battery into the charger. The contacts must touch.','Red means charging, green means full. It takes up to 3 hours.','You can leave the radio in the charger overnight.'],c:['led','case'],p:[2],m:['charger']}],
 models:[
  {id:'radio',n:'Radio',over:{title:'Eartec Scrambler SC-1000 Plus',groups:[{id:'top',n:'Top',zoom:13},{id:'side',n:'Sides',zoom:14},{id:'front',n:'Front',zoom:14},{id:'back',n:'Back and bottom',zoom:14}],controls:RAD,extras:[{id:'tx',n:'Transmitting (red)'},{id:'rx',n:'Receiving (blue)'},{id:'batt',n:'Battery off'}],
   modelNote:EXN+' The size is the one in the manual.',unsure:['The shape of the headset jack. The manual shows only where it is, and no photo shows that side. The model has a plain cover there.','The channel numbers on the top. The manual says that they are printed on the radio, but no photo shows them.','Some photos show the text UHF on the front in place of PLUS.','The length of the antenna. It is measured in a photo.']}},
  {id:'charger',n:'Desktop charger',over:{title:'Eartec Scrambler desktop charger',intro:'Charger for one radio.',views:{front:{n:'Front',az:-22,el:18,d:33},near:{n:'Lights',az:0,el:30,d:14,t:[0,-3,2]},side:{n:'Side',az:-80,el:12,d:27},above:{n:'From above',az:-10,el:58,d:24,t:[0,-3,0]}},dist:33,center:[0,1.2,0],floor:-6.25,
   groups:[{id:'c',n:'Charger',zoom:14}],controls:[
    {id:'led',n:'CHARGE and FULL lights',g:'c',what:'Show the state of the battery.',pos:[['Red, CHARGE','Charging'],['Green, FULL','Full. A small charge keeps it full']],p:[2],k:'led lampje red green rood groen'},
    {id:'case',n:'Charger',g:'c',what:'Slide the radio into the opening. The jack for the AC adapter is at the back.',spec:[['Charging','Up to 3 hours from empty'],['Radio','Works 8 to 10 hours on a full battery']],p:[2],k:'jack adapter power opladen'},
    {id:'label',n:'Name on the charger',g:'c',what:'Name of the radio.',p:[2]},
    {id:'radio',n:'Radio',g:'c',what:'SC-1000 Plus radio with its battery. See the other model for its buttons.',p:[2]}],
   extras:[{id:'radio',n:'Radio in the charger',on:true},{id:'red',n:'Red light on',on:true},{id:'green',n:'Green light on'}],
   modelNote:'The front comes from the photo in the manual. Eartec gives no size: the width and height are measured against the radio, the depth is an estimate.',
   unsure:['The size of the charger, most of all its depth.','Where the jack sits on the back. The manual says only that it is at the back.','The bottom and the inside of the opening.']}}]});
