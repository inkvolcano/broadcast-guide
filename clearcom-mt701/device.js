const XU='https://www.clearcom.com/DownloadCenter/',XM=XU+'manuals/Encore/MT-701_QuickStartGuide_399G129A.pdf',XD=XU+'datasheets/Encore/MT-701_IsolationBox_Datasheet.pdf';
/* a plain number is a page of the quick start guide */
const DS='1 (datasheet)';
Guide({
 title:'Clear-Com MT-701',maker:'Clear-Com',intro:'A small box that takes hum out of a Clear-Com partyline, or links two partylines. Tap any part.',example:'get rid of hum',
 manual:{name:'Manual: MT-701 quick start guide (PDF)',date:'October 2014',url:XM,page:p=>(/datasheet/.test(p)?XD:XM)+'#page='+parseInt(p)},
 sources:[{n:'MT-701 quick start guide (PDF)',url:XM},{n:'MT-701 datasheet (PDF)',url:XD},{n:'MT-701 product page (photos and line drawing)',url:'https://www.clearcom.com/product/mt-701/'}],
 views:{angle:{n:'At an angle',az:-32,el:22,d:14.5},front:{n:'Front',az:0,el:4,d:11.5},lft:{n:'Side A',az:-90,el:4,d:14},rgt:{n:'Side B',az:90,el:4,d:14},back:{n:'Back',az:180,el:6,d:12},top:{n:'Top',az:0,el:78,d:12}},dist:14.5,floor:-2.06,center:[0,0,-1.15],
 groups:[{id:'lamp',n:'Lights',zoom:4},{id:'conn',n:'Connectors',zoom:6},{id:'box',n:'Case',zoom:11}],
 controls:[
  {id:'power',n:'Power lights',label:'Power Light',g:'lamp',what:'One on each end. Green when the partyline on that end brings power.',pos:[['Green (GRN: PIN 1 REF)','Power on that side'],['Red (RED: PIN 2 REF)','Reserved, says the quick start guide']],use:'Sound passes without power. A call only passes with power on both ends.',p:[1,2,DS],k:'led green red pin 1 pin 2 reference',try:[['Power A on or off','pa'],['Power B on or off','pb']],go:'try'},
  {id:'call',n:'Call lights',label:'Call Light',g:'lamp',what:'One on each end. Both come on during a call, and they show where the call comes from.',pos:[['Dim (CALL RX)','The call starts on this side'],['Bright (CALL TX)','The call goes out on this side']],p:[2,DS],k:'led orange amber call signal dim bright rx tx',try:[['Call from A','ca'],['Call from B','cb']],go:'try'},
  {id:'ina',n:'Side A connector',g:'conn',what:'Connects partyline A with a standard microphone cable.',spec:[['Connector','3-pin XLR, female']],p:[1,DS],k:'xlr female socket input partyline system a',go:'con'},
  {id:'inb',n:'Side B connector',g:'conn',what:'Connects partyline B with a standard microphone cable.',spec:[['Connector','3-pin XLR, male']],p:[1,DS],k:'xlr male plug output partyline system b',go:'con'},
  {id:'case',n:'Case',g:'box',what:'A small dark case. The front shows what the lights on the ends mean.',spec:[['Size','46 x 81 x 126 mm (height x width x depth in the datasheet)'],['Weight','0.27 kg'],['Current','Less than 5 mA'],['Highest level','+2 dBu']],p:DS,k:'dimensions weight current power consumption isolation barrier',go:'con'}],
 menus:{title:'Working copy',intro:'The MT-701 has no menu and no buttons. Try here what the lights show, and see how to connect it.',frame:'menu.html',tabs:[{n:'MT-701',p:1,items:[
  {n:'Lights and calls',at:'Ends',what:'Switch the power and start a call on either side.',p:[1,2],go:'try'},
  {n:'Connect it',at:'Ends',what:'In one partyline, or between two.',p:1,go:'con'},
  {n:'Checks',at:'',what:'What to look at when something does not work.',p:[1,2],go:'fault'}]}]},
 tasks:[
  {n:'Get rid of hum on the intercom',say:'buzz, ground loop, brom, aardlus, noise, multiple grounds',c:['ina','inb'],go:'con',steps:['Unplug one end of the partyline cable from your Clear-Com equipment. Plug that end into one side of the MT-701.','Plug a new cable into the other side of the MT-701.','Plug the other end of the new cable in where the old cable was.'],p:1},
  {n:'Link two partyline systems',say:'bridge, combine, koppelen, connect two systems, main stations',c:['ina','inb'],go:'con',steps:['Connect one partyline to side A and the other to side B.','Leave just one termination on in the two systems together.','For calls, check that both Power lights are green.'],p:[1,DS]},
  {n:'Calls do not pass',say:'call light, call signal, oproep, geen call, no call',c:['power','call'],go:'fault',steps:['Look at the Power light on both ends. Both must be green.','No light on one end? That partyline brings no power. Sound still passes, but calls do not.'],p:[1,2]},
  {n:'See which side is calling',say:'call light dim, bright, who calls, wie belt, rx tx',c:['call'],go:'try',steps:['Look at the Call lights on both ends.','The dim light is on the side where the call starts. The bright light is on the side that receives it.'],p:[2,DS]},
  {n:'Use it with HelixNet',say:'digital, helixnet, compatible, werkt niet',c:['case'],go:'fault',steps:['That is not possible. The MT-701 only works on analog Clear-Com partylines.'],p:2}],
 unsure:['The two ends are only shown in photos at an angle and in a line drawing. The places of the lights and screws there are accurate to about 1 mm.'],
 gaps:['CALL RX and CALL TX on the front are written from the box: it receives the call on the side where someone calls (dim) and sends it out on the other side (bright). The quick start guide says the same in other words.','The red power light: the front calls it "PIN 2 REF", the quick start guide says red is reserved.','What the Call lights do when only one side has power is not in the documents.','The line drawing shows the ends narrower than the photos do. The model follows the datasheet and the photos.','The logo is left out, and so are the serial number and the approval marks on the back.'],
 modelNote:"The model is measured from Clear-Com's own photos and line drawing. The maker's logo is left out.",
 build:buildMT
});
