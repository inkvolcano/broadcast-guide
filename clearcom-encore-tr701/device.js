const XU='https://www.clearcom.com/DownloadCenter/',XM=XU+'manuals/Encore/TR-701_QuickStartGuide-0030922B.pdf',XD=XU+'datasheets/Encore/TR-701_Beltpack_Datasheet.pdf';
/* a plain number is a page of the quick start guide */
const D1='1 (datasheet)',D2='2 (datasheet)',OPEN=['Loosen the slotted screw inside the keyhole of the belt clip.','Turn the clip and slide it up or down until you see the switches.'];
Guide({
 title:'Clear-Com Encore TR-701',maker:'Clear-Com',intro:'A small beltpack for people who only need to listen, such as presenters. Turn it around and tap any part.',example:'only one ear works',
 manual:{name:'Manual: TR-701 quick start guide (PDF)',date:'May 2025',url:XM,page:p=>(/datasheet/.test(p)?XD:XM)+'#page='+parseInt(p)},
 sources:[{n:'TR-701 quick start guide (PDF)',url:XM},{n:'TR-701 datasheet (PDF)',url:XD},{n:'TR-701 product page (photos)',url:'https://www.clearcom.com/product/tr-701/'}],
 views:{front:{n:'Front',az:-22,el:20},top:{n:'Top (as worn)',az:180,el:66,d:19},bottom:{n:'Connectors',az:0,el:-64,d:19},rear:{n:'Back',az:160,el:12},side:{n:'Side',az:72,el:16,d:19}},dist:20,floor:-3.6,center:[0,-.1,0],
 extras:[{id:'clip',n:'Belt clip',on:true}],
 groups:[{id:'top',n:'Top: lights',zoom:7},{id:'side',n:'Corner: volume',zoom:7},{id:'bottom',n:'Bottom: connectors',zoom:7},{id:'back',n:'Back: clip and settings',zoom:9}],
 controls:[
  {id:'callled',n:'Call light',label:'CALL',g:'top',what:'Lights orange when someone on the line sends a call.',use:'Switch 4 behind the belt clip turns all lights off.',p:[1,D1],k:'led amber orange signal cue',try:[['Receive a call','call']],go:'sw'},
  {id:'power',n:'Power light',label:'Power',g:'top',what:'Lights green while the beltpack has power.',p:[1,D1],k:'led green on',try:[['Power on or off','power']],go:'sw'},
  {id:'vol',n:'Volume wheel',label:'VOL',g:'side',what:'Sets how loudly you hear the line. Clockwise is louder.',spec:[['Travel','270 degrees, with end stops']],use:'Switch 3 decides if the lowest position is silent.',p:[1,D1],k:'level loud listen thumbwheel rotary',try:[['Lowest','v0'],['Highest','v2']],go:'sw'},
  {id:'in',n:'Intercom connector, female',label:'INTERCOM',g:'bottom',what:'Brings in the intercom line, which carries both sound and power.',spec:[['Connector','3-pin XLR, female'],['Pin 1','Common'],['Pin 2','Power (+)'],['Pin 3','Audio'],['Cable','Standard microphone cable, up to 500 feet (about 150 m)'],['Current','12 mA at most']],p:[1,D2],k:'xlr line in pinout partyline power cable',go:'con'},
  {id:'thru',n:'Intercom connector, male',label:'INTERCOM',g:'bottom',what:'Passes the intercom line on, for example to the next beltpack.',spec:[['Connector','3-pin XLR, male'],['Pins','Same as the female connector']],p:[1,D2],k:'xlr line out loop through daisy chain',go:'con'},
  {id:'headset',n:'Headset connector',label:'HEADSET',g:'bottom',what:'Connects your earphone or headphones. There is no microphone input.',spec:[['Connector','3.5 mm (1/8 inch) stereo mini jack'],['Earphones','30 ohm or more'],['Highest output','+20 dBm']],warn:'With stereo earphones only one ear works, because the ring contact is not connected.',p:[1,2,D1],k:'mini jack 3.5 mm earpiece earphone iem mono stereo',go:'con'},
  {id:'clip',n:'Belt clip',g:'back',what:'Holds the beltpack on your belt. The switches are behind it.',use:'Loosen the slotted screw in the keyhole, then turn the clip and slide it up or down.',p:[2,D1],k:'mount screw'},
  {id:'dip',n:'DIP switches',g:'back',off:'clip',what:'Six small switches that set how the beltpack works. Up is ON.',spec:[['2, headset level','ON is high, OFF is low (factory)'],['3, lowest volume','ON is silent (factory), OFF is not silent'],['4, lights','ON is normal (factory), OFF keeps them dark'],['1, 5 and 6','Not used']],p:[2,D2],k:'settings configuration options',try:[['High level on or off','d2'],['Lights on or off','d4']],go:'sw'}],
 menus:{title:'Working copy',intro:'The TR-701 has no menu. Its settings are switches behind the belt clip. Try here what they do.',frame:'menu.html',tabs:[{n:'TR-701',p:2,items:[
  {n:'Lights and switches',at:'Top and back',what:'Receive a call, turn the volume and set the switches.',p:[1,2,D2],go:'sw'},
  {n:'Connect it',at:'Bottom',what:'The intercom cable and your earphones.',p:1,go:'con'},
  {n:'Checks',at:'',what:'What to look at when something seems wrong.',p:[1,2],go:'fault'}]}]},
 tasks:[
  {n:'Connect the beltpack',say:'set up, aansluiten, start, install, cable, xlr',c:['in','headset','vol'],go:'con',steps:['Connect the intercom line to the 3-pin XLR connector with a standard microphone cable of 500 feet (about 150 m) at most.','Connect your earphones to HEADSET.','Set the level with the volume wheel.'],p:1},
  {n:'Make the sound louder',say:'volume, harder, too quiet, te zacht, output level, headset level',c:['vol','dip'],go:'sw',steps:['Turn the volume wheel clockwise.','Still too soft? '+OPEN[0],OPEN[1],'Put switch 2 ON for the high headset level.'],p:[1,2]},
  {n:'Only one ear works',say:'stereo, mono, one side silent, een oor, earphones, oortje',c:['headset'],go:'fault',steps:['This is normal with stereo earphones. The sound is mono, and the ring contact of the jack is not connected.'],p:1},
  {n:'Make the lowest volume silent',say:'mute, minimum volume, stil, dempen',c:['dip','vol'],go:'sw',steps:[...OPEN,'Put switch 3 ON. With OFF you still hear the line at the lowest volume.'],p:2},
  {n:'Turn all lights off',say:'dark, blackout, leds, lampjes uit, donker, on camera',c:['dip'],go:'sw',steps:[...OPEN,'Put switch 4 OFF. All lights stay dark, also the power light.'],p:2},
  {n:'Reach the switches',say:'dip switch, settings, instellingen, belt clip, where',c:['clip','dip'],go:'sw',steps:OPEN,p:2},
  {n:'Put it on a table or a pole',say:'bp-mount, stand, desk, beltpack mount, statief, tafel',c:['clip'],steps:['Use the Beltpack Mount (BP-MOUNT) that comes with the TR-701. It stands on a work surface, or you can tie it to a pole.'],p:2}],
 unsure:['How deep the switch opening is, and how deep the headset jack sits in its collar.','The part of the clip behind the outer plate. It is not pictured, so it is left out.'],
 gaps:['The datasheet mentions buttons for Call and Talk and a Talk light. The TR-701 has none of these: the photos show no buttons, and both documents call it listen-only.','The photo of the switches shows part of a printed list with "Call on Talk" and "Latch". Those are not functions of the TR-701, where switches 5 and 6 are not used. Only part of that list is visible, so it is left out here.','Switches 1, 5 and 6 stand here as in that photo: 1 and 5 OFF, 6 ON.','The datasheet names the case sizes 43 x 86 x 114 mm as width, height and depth. As worn it is 114 mm wide and 43 mm deep.','The Beltpack Mount is described but not modelled.'],
 modelNote:"The case is the same as that of the Encore RS-701 and is measured from Clear-Com's line drawings of it. The top, the connectors, the label and the switch opening are measured from photos of the TR-701. The maker's logos, the serial number and the approval marks are left out. The clip comes off here to show the switches.",
 build:buildTR
});
