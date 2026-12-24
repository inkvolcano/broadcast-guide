const XU='https://www.clearcom.com/DownloadCenter/',XM=XU+'manuals/Encore/Clear-Com_FL-7_Manual.pdf',XD=XU+'datasheets/Encore/FL-7_Flasher_Datasheet.pdf';
/* a plain number is a PDF page of the manual (printed 1-x = 6 + x, 2-1 = 11) */
const DS='1 (datasheet)';
Guide({
 title:'Clear-Com Encore FL-7',maker:'Clear-Com',intro:'A red light and a ringing tone that tell people someone is calling them on the intercom. Tap any part.',example:'turn off the ringing',
 manual:{name:'Manual: FL-7 call signal flasher (PDF)',date:'Vitec Group edition',url:XM,page:p=>(/datasheet/.test(p)?XD:XM)+'#page='+parseInt(p)},
 sources:[{n:'FL-7 instruction manual (PDF)',url:XM},{n:'FL-7 datasheet, 2017 (PDF)',url:XD},{n:'FL-7 product page (photos and line drawing)',url:'https://www.clearcom.com/Product/fl-7-6?id=19780'}],
 views:{angle:{n:'At an angle',az:-32,el:26,d:15},front:{n:'Front',az:0,el:8,d:11},rear:{n:'Back',az:180,el:8,d:11},side:{n:'Side',az:90,el:6,d:15},top:{n:'Top',az:0,el:80,d:15},under:{n:'Underside',az:0,el:-75,d:14}},dist:15,floor:-1.16,center:[0,.3,-3.2],
 groups:[{id:'sig',n:'Light and sound',zoom:6},{id:'conn',n:'Connectors',zoom:6},{id:'box',n:'Case',zoom:10}],
 controls:[
  {id:'lens',n:'Flasher lens',g:'sig',what:'Flashes bright red, twice a second, when a call comes in.',use:'It keeps flashing for a few seconds after the call ends, so it is not missed.',spec:[['Lens','2.5 inch across, red'],['Flash rate','2 times a second']],p:[7,11],k:'strobe light lamp led red call light',try:[['Start or stop a call','call']],go:'call'},
  {id:'mode',n:'Flash, Tone or Both switch',label:'Flash / Both / Tone',g:'sig',what:'Chooses how a call shows.',pos:[['Flash','Only the light'],['Both','Light and ringing'],['Tone','Only the ringing']],p:7,k:'selector mute silent quiet mode ring only',try:[['Flash','m0'],['Both','m1'],['Tone','m2']],go:'call'},
  {id:'bright',n:'Brightness control',label:'Brightness',g:'sig',what:'Sets how bright the flash is. Match it to the light in the room.',p:7,k:'dim dimmer knob light level',try:[['Dim','b0'],['Bright','b2']],go:'call'},
  {id:'tone',n:'Tone level control',label:'Tone Level',g:'sig',what:'Sets how loud the ringing is.',p:7,k:'volume loud ring knob',try:[['Soft','t0'],['Loud','t2']],go:'call'},
  {id:'spk',n:'Speaker',g:'sig',what:'The ringing comes out here. It sounds like a telephone.',use:'The ringing follows the call exactly, so you can agree on codes, such as two rings for one person and three for another.',p:[7,'1 (datasheet)'],k:'sound buzzer ring slots',go:'call'},
  {id:'in',n:'Line socket, female',g:'conn',what:'Connects to the intercom line with a normal microphone cable. The line also powers the FL-7.',spec:[['Connector','3-pin XLR, female'],['Pin 1','Ground and shield'],['Pin 2','Power'],['Pin 3','Sound and call signal']],p:[8,11],k:'xlr input partyline daisy chain loop pinout',go:'pins'},
  {id:'out',n:'Line plug, male',g:'conn',what:'Carries the same line on to the next station or beltpack.',spec:[['Connector','3-pin XLR, male'],['Pin 1','Ground and shield'],['Pin 2','Power'],['Pin 3','Sound and call signal']],p:[8,11],k:'xlr output loop through daisy chain pinout',go:'pins'},
  {id:'wall',n:'Wall holes',g:'box',what:'Two keyhole slots in the bottom, to hang the FL-7 on a wall.',spec:[['Screws','#6, with wall plugs that suit the wall'],['Between the screws','2 3/4 inch (70 mm)'],['From the side of the case','1/2 inch (13 mm)'],['From the tips of the controls','1 3/4 inch (44 mm)']],p:8,k:'mount keyhole screw hang wall mounting',go:'mount',unsure:'No photo or drawing shows the underside. The manual names two keyhole slots and gives their places; the exact shape and size in this model are not confirmed.'},
  {id:'case',n:'Case',g:'box',what:'A metal box on four rubber feet. Put it on a table, a shelf or other equipment.',spec:[['Size in the manual','63 x 101 x 127 mm (height x width x depth)'],['Weight','0.415 kg'],['Supply','20 to 30 V DC, from the intercom line'],['Current','10 mA at most at rest, 90 mA at most in use']],p:[8,11],k:'dimensions weight power consumption current',go:'pins'}],
 menus:{title:'Working copy',intro:'The FL-7 has no menu. Make a call here and see what the light and the tone do.',frame:'menu.html',tabs:[{n:'FL-7',p:7,items:[
  {n:'Call',at:'Front',what:'The light, the tone and the three controls.',p:7,go:'call'},
  {n:'Connection',at:'Back',what:'The pins, and what it takes from the line.',p:[8,11],go:'pins'},
  {n:'Wall mounting',at:'Underside',what:'Where to drill.',p:8,go:'mount'},
  {n:'Example',at:'',what:'Who gets a flasher at a concert, and on which channel.',p:[8,9,10],go:'show'}]}]},
 tasks:[
  {n:'Turn off the ringing',say:'mute, silent, only light, stil, geluid uit, quiet, no sound, tone off',c:['mode'],go:'call',steps:['Set the switch to Flash.','Now only the light shows a call.'],p:7},
  {n:'Turn off the flashing light',say:'only sound, ring only, lamp uit, licht uit, dark stage, tone only',c:['mode'],go:'call',steps:['Set the switch to Tone.','Now only the ringing shows a call.'],p:7},
  {n:'Make the flash less bright',say:'dim, too bright, dimmen, feller, brighter',c:['bright','lens'],go:'call',steps:['Turn Brightness until the flash suits the light in the room.'],p:7},
  {n:'Change how loud it rings',say:'volume, louder, softer, harder, zachter, tone level',c:['tone','spk'],go:'call',steps:['Set the switch to Tone or Both.','Turn Tone Level until the ringing is as loud as you want.'],p:7},
  {n:'Connect it to the intercom',say:'install, wire, aansluiten, xlr, daisy chain, loop, mic cable',c:['in','out'],go:'pins',steps:['Take a normal 3-pin microphone cable.','Connect the FL-7 anywhere on the channel that it must watch.','Run the line on through the other connector if more stations follow.'],p:[8,'1 (datasheet)']},
  {n:'Hang it on a wall',say:'mount, screws, ophangen, muur, drill, boren, keyhole',c:['wall'],go:'mount',steps:['Drill two holes, 2 3/4 inch (70 mm) apart.','Put in #6 screws, with wall plugs if needed.','Hang the FL-7 on them by the two slots in its bottom.'],p:8},
  {n:'Tell people apart by the number of rings',say:'code, coded, signals, two rings, afspraak, who is called',c:['spk','mode'],go:'call',steps:['Set the switch to Tone or Both.','Agree on a code, such as two rings for one person and three for another.','Press the call button on a station that many times. The ringing follows it.'],p:7},
  {n:'Check if the line can power it',say:'current, stroom, milliamp, how many, power supply, voeding',c:['case','in'],go:'pins',steps:['Count 90 mA at most for each FL-7.','The manual compares it with three beltpacks or one speaker station.'],p:[8,11]}],
 unsure:['The underside: no photo shows it. The place of the wall holes comes from the drilling picture in the manual, and their shape is a guess.','Which way to turn Brightness and Tone Level for more: the manual does not say.','How far the switch lever leans at Flash and Tone: the photos only show it at Both.'],
 gaps:['The manual gives 63 mm for the height. The line drawing gives about 59 mm, feet and lens included, and 99 mm for the width.','Current in use: 90 mA at most in the specifications, 80 mA in the text of the datasheet.','The labels follow the photos. The manual and the line drawing show "Call Signal Flasher" where the photos show "Clear-Com Encore".','The logo is left out, and so is the badge of the lens maker.'],
 modelNote:"The model is measured from Clear-Com's own line drawing and photos. The maker's logo is left out.",
 build:buildFL
});
