// Intinor Heimdall 5G modem units. Facts come from Intinor's product pages, data sheets and the Direkt link user guide.
{
const pp='1 of the product page',ds=n=>n+' of the data sheet',NO='Intinor does not explain it.',PH='https://intinor.com/wp-content/uploads/';
const tasks=lite=>[
 {n:'Set up a SIM card',say:'mobile data, 5G, 4G, APN, simkaart',steps:['Get the APN from your SIM card provider.','Enter it in the web interface of the Direkt unit, on the network tab of the active settings.'],c:lite?['sim']:['sim1'],p:[37]},
 {n:'Enter a PIN or PUK code',say:'pin code, puk, locked SIM, pincode',steps:['On the display of the Direkt unit, open Network, then Modem.','Pick the modem and enter the code. The unit remembers the codes of several cards.'],c:lite?['sim']:['sim1'],p:[32]},
 {n:'Check the signal of a modem',say:'signal strength, reception, operator, bereik',steps:['On the display of the Direkt unit, open Network, then Modem.','Read the network type, operator and signal strength.'],p:[32]}];
const common={manual:{url:ID_DOC.link.url,name:ID_DOC.link.name,date:ID_DOC.link.date,note:'Heimdall has no manual of its own on Intinor\u2019s site. The Direkt link guide explains how the modems are used. Page links open Intinor\u2019s site.'},menus:null};
const rack={...common,title:'Intinor Heimdall 5G rack',intro:'A 1RU box with four or eight 5G modems for a Direkt rack unit. Tap a slot or connector to read what it is for.',example:'SIM card',
 manual:{...common.manual,page:ID_PAGE('hrack')},modelNote:'The model has the standard 19 inch width. Positions are measured in Intinor\u2019s own photos of the version with four modems.',tasks:tasks(0),
 sources:[{n:'Heimdall 8x 5G product page',url:ID_DOC.hrack.prod},{n:'Heimdall 4x 5G product page',url:'https://intinor.com/catalogue/accessories/heimdall-4x-5g/'},{n:'Direkt link rack data sheet',url:ID_DOC.link.ds},{n:'Photo of the front (for the shape only)',url:PH+'2026/09/Heimdall-5G-front.png'},{n:'Photo of the rear (for the shape only)',url:PH+'2026/09/Heimdall-5G-back.png'}],
 views:{angle:{n:'Angle',az:-24,el:22,d:25,t:[0,0,0]},front:{n:'Front',az:0,el:3,d:19,t:[0,0,4]},sims:{n:'SIM slots',az:0,el:4,d:11,t:[2.2,0,4]},rear:{n:'Rear',az:180,el:3,d:19,t:[0,0,-4]},conn:{n:'Rear connectors',az:180,el:6,d:11,t:[-2.6,0,-4]},ant:{n:'Antenna connectors',az:180,el:6,d:11,t:[2,0,-4]}},
 groups:[{id:'front',n:'Front',zoom:7},{id:'rear',n:'Rear',zoom:7}],
 controls:[
 {id:'sim1',n:'SIM slots 1 to 4',label:'1, 2, 3, 4',g:'front',what:'One slot for each modem. The printed card shows which way round the SIM goes in.',use:'The APN of your SIM provider goes into the web interface of the Direkt unit.',k:'card mobile data APN',p:[pp,37]},
 {id:'sim2',n:'SIM slots 5 to 8',label:'5, 6, 7, 8',g:'front',what:'Slots for modems 5 to 8. In Intinor\u2019s photo they are black without contacts, and antenna places 5 to 8 on the rear are closed with screws.',spec:[['Versions','4 or 8 modems']],k:'card mobile data',p:pp},
 {id:'lights',n:'Green, blue and red light',g:'front',what:'Three small lights in the front. '+NO,p:pp},
 {id:'ears',n:'Front plate with rack holes',g:'front',what:'Front plate for a 19 inch rack, with two holes on each side. The unit takes one rack unit (1U).',k:'mounting ears',p:pp},
 {id:'ant1',n:'Antenna connectors 1 to 4',label:'A 1 M to A 4 M',g:'rear',what:'Two gold connectors for each modem, marked A and M. Intinor does not say what the letters stand for.',spec:[['Connector','SMA, per Intinor\u2019s antenna page']],k:'aerial signal SMA',p:pp},
 {id:'ant2',n:'Antenna places 5 to 8',label:'A 5 M to A 8 M',g:'rear',what:'Places for the antennas of modems 5 to 8. In the photo they are closed with black screws.',k:'aerial SMA',p:pp},
 {id:'usb1',n:'USB1 socket',label:'USB1',g:'rear',what:'USB type B socket in a round panel mount. Intinor lists Heimdall and external USB modems as the way to get mobile data on a rack unit, but does not describe the cabling.',k:'cable connect',p:[pp,ds(2)]},
 {id:'usb2',n:'USB2 place',label:'USB2',g:'rear',what:'Marked USB2. In the photo this place is closed with a round black cover.',k:'cable connect',p:pp},
 {id:'mains',n:'Mains inlet',g:'rear',what:'Three-pin mains socket. Intinor gives no voltage or power use for this unit.',k:'power IEC C14 230V',p:pp},
 {id:'vent',n:'Rear openings',g:'rear',what:'Metal plate with six-sided holes next to the mains inlet. '+NO,k:'air cooling',p:pp},
 {id:'housing',n:'Housing',g:'rear',what:'Black metal housing. It gives a Direkt unit extra 5G connections, for more reserve and a higher bit rate when it bonds networks with Bifrost. Not confirmed: the depth, which is worked out from an angled photo, and the underside.',spec:[['Height','1U'],['Works with','Direkt link rack 1x, 2x, 4x and rack+, Direkt receiver SDI, Direkt router rack']],k:'size compatible bonding',p:pp}],
 gaps:['Intinor publishes no manual or data sheet for Heimdall, so voltage, power use, size and weight are not known.','The model shows the version in Intinor\u2019s photos, with four of the eight places filled.','The depth of about 350 mm is worked out from an angled photo and can be some centimetres off.','The maker\u2019s name in large letters on the front is left out on purpose.','The user guide was written for the 3G and 4G modems of 2018. The steps for a 5G modem can differ.']};
const lite={...common,title:'Intinor Heimdall lite 5G',intro:'External 5G modem on a USB cable for any Direkt unit. Tap a part to read what it is for.',example:'SIM card',
 manual:{...common.manual,page:ID_PAGE('hlite')},modelNote:'Intinor does not publish the size of this unit. The model has the proportions of Intinor\u2019s own photo.',tasks:tasks(1),
 sources:[{n:'Heimdall lite product page',url:ID_DOC.hlite.prod},{n:ID_DOC.compact.dsn,url:ID_DOC.compact.ds},{n:'Photo of the unit (for the shape only)',url:PH+'2026/01/Heimdall-Lite5G-scaled.png'},{n:'Photo of the older Heimdall lite (for the USB plug only)',url:PH+'2023/08/Heimdall-lite-1.png'}],
 views:{angle:{n:'Angle',az:18,el:28,d:19,t:[0,0,0]},front:{n:'Front',az:0,el:5,d:14,t:[0,0,1.7]},sim:{n:'SIM cover',az:0,el:8,d:7,t:[-2.2,0,1.7]},top:{n:'Top',az:0,el:75,d:18,t:[0,0,0]}},
 groups:[{id:'unit',n:'Unit',zoom:6}],
 controls:[
 {id:'sim',n:'SIM cover',label:'SIM',g:'unit',what:'Cover plate over the SIM card, held by one screw. The printed card with an arrow next to it shows the direction of the card.',use:'The APN of your SIM provider goes into the web interface of the Direkt unit.',k:'card mobile data APN',p:[pp,37]},
 {id:'ant',n:'Antenna connectors',g:'unit',what:'Two gold screw connectors for the antennas, one at each end. Intinor\u2019s photo of the older lite shows an antenna on both.',spec:[['Connector','SMA, per Intinor\u2019s antenna page']],k:'aerial signal SMA',p:pp},
 {id:'cable',n:'USB cable',g:'unit',what:'Cable that connects the modem to a USB socket of the Direkt unit. Not confirmed: the plug, which is hard to see in the photo. It is drawn like the plug of the older lite.',k:'connect plug',p:pp},
 {id:'marks',n:'Green, blue and red squares',g:'unit',what:'Three small coloured squares on the front. Intinor does not say if they light up.',k:'lights LED status',p:pp},
 {id:'fins',n:'Cooling fins',g:'unit',what:'Thin fins on the top. '+NO,k:'heat temperature',p:pp},
 {id:'housing',n:'Housing',g:'unit',what:'Industrial USB modem with the same parts as the modems built into the mobile units and Heimdall. It can be the main Internet connection, work together with others in network bonding, or be the reserve. Not confirmed: the back and underside, which no photo shows.',warn:'Order the modem from Intinor. Others do not get full functionality with the Direkt series.',spec:[['Works with','Direkt link, router and receiver units']],k:'size compatible bonding backup',p:[pp,ds(2)]}],
 gaps:['Intinor publishes no manual, size, weight or power use for Heimdall lite.','The proportions come from one angled photo and can be a few percent off. No photo shows the back or underside.','The maker\u2019s name on the front is left out on purpose.','The path of the cable is only an example.','The user guide was written for the 3G and 4G modems of 2018. The steps for a 5G modem can differ.']};
Guide({title:'Intinor Heimdall 5G',maker:'Intinor',intro:'',example:'SIM card',manual:{url:ID_DOC.link.url},dist:24,floor:-.72,center:[0,0,0],
 groups:rack.groups,views:rack.views,controls:[],models:[{id:'rack',n:'Heimdall 4x/8x 5G rack',over:rack},{id:'lite',n:'Heimdall lite 5G',over:lite}],
 build(k,m){m=='lite'?IH_LITE(k):IH_RACK(k)}});
}
