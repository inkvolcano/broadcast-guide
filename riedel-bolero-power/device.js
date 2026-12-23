/* Riedel Bolero power supplies EPS-1001 and EPS-1005. Every text from the Bolero 3.1 user manual (PDF page = printed page). Model: model.js */
{
const U='https://saleswl.com/wp-content/uploads/2020/01/Riedel_Bolero-6-key-Beltpack_User-Guide.pdf',A=['1005'],B=['1001'];
Guide({
 title:'Riedel Bolero power supplies',maker:'Riedel',intro:'External power supplies for Bolero antennas. The EPS-1005 can power up to five antennas, the EPS-1001 only one.',example:'pinout',
 manual:{url:U,name:'Bolero 3.1 user manual (PDF)',date:'version 3.1, English, copy on the site of dealer SWL',page:p=>U+'#page='+p,note:'Riedel does not offer this manual publicly on its own site, so the page links open the copy of a dealer. A newer edition, 3.3, exists in Japanese.'},
 sources:[{n:'Bolero 3.3 user manual (PDF, Japanese edition)',url:'https://hibino-saleshub.com/media/files/_u/manual/file/RIEDEL_Bolero_3_3_manual_202502.pdf'}],
 dist:14,center:[0,0,.8],floor:-2.95,
 views:{front:{n:'Front',az:-26,el:16,d:10.5},end:{n:'Connectors',az:-14,el:-50,d:8.5,t:[0,-1.6,.8]},rear:{n:'Rear',az:205,el:10,d:10.5},side:{n:'Side',az:90,el:4,d:10.5}},
 groups:[{id:'conn',n:'Connectors',zoom:6},{id:'house',n:'Housing',zoom:10}],
 controls:[
  {id:'led',n:'Power light',g:'house',m:A,what:'Shows if the antennas get power.',pos:[['Off','No mains power'],['Green','Powers the antenna and up to four others'],['Orange','Gives power, but the antenna is not connected or has not agreed yet to power others'],['Red','Gives no power, although mains is there']],use:'On red: check the cables for a short circuit, then switch the power off and on.',p:[191],k:'led status red orange fault'},
  {id:'xlr',n:'Output',g:'conn',m:A,what:'Power for the antenna. The antenna passes it on over its LINK sockets to up to four others.',spec:[['Connector','XLR 4, female'],['Pin 1','Ground'],['Pin 2','Data -'],['Pin 3','Data +'],['Pin 4','+57 V DC, at most 2.6 A'],['Power','85 W at 40 °C, 150 W at 25 °C']],use:'Only use the original cable of 2.5 m, and do not make it longer.',p:[189,190,193],k:'xlr dc pinout'},
  {id:'mains',n:'Mains inlet',g:'conn',m:A,what:'Mains power.',spec:[['Connector','IEC'],['Voltage','100 to 240 V AC, 50 or 60 Hz'],['Current','2 A at 100 V, 0.8 A at 230 V']],p:[193],k:'power stroom'},
  {id:'body',n:'Housing',g:'house',m:A,what:'Weatherproof housing for indoor and outdoor use.',spec:[['Size','106 x 230 x 63 mm'],['Weight','1030 g'],['Protection','IP53 with the plugs down, IP51 with the plugs to the side, plugs in'],['Temperature','-10 to +40 °C']],p:[189,192,193],k:'size weight rain water outdoor'},
  {id:'fins',n:'Ribs on the back',g:'house',m:A,what:'Pattern of ribs on the back of the housing.',p:[192],k:'rear'},
  {id:'thread',n:'Center mount',g:'house',m:A,what:'For a stand with 5/8 inch thread. The holes at both ends are 11 mm wide.',p:[189,192,193],k:'mic stand pole statief'},
  {id:'mount',n:'Keyholes (2)',g:'house',m:A,what:'Hang the housing on two screws, 56 mm apart. There are also four slots of 4.5 mm in the corners.',use:'It can also go on a pole with a clamp, which is not included.',p:[192,193],k:'wall mount screw hang pole'},
  {id:'psu',n:'Adapter',g:'house',m:B,what:'Power supply for one antenna, for indoor use only.',spec:[['Size','43 x 40.5 x 81 mm'],['Weight','150 g'],['Input','100 to 240 V AC, 50 or 60 Hz'],['Output','12 V DC, 1.5 A, 18 W'],['Temperature','-10 to +50 °C']],use:'Keep it away from water and damp.',p:[187,188],k:'size weight voltage'},
  {id:'seat',n:'Seat for the mains plug',g:'house',m:B,what:'One of the four plugs goes here.',p:[187],k:'plug change'},
  {id:'eu',n:'Plug for Europe',g:'house',m:B,what:'Included.',p:[187],k:'mains plug stekker'},
  {id:'us',n:'Plug for the US',g:'house',m:B,what:'Included.',p:[187],k:'mains plug'},
  {id:'uk',n:'Plug for the UK',g:'house',m:B,what:'Included.',p:[187],k:'mains plug'},
  {id:'au',n:'Plug for Australia',g:'house',m:B,what:'Included.',p:[187],k:'mains plug'},
  {id:'cable',n:'Cable',g:'conn',m:B,what:'Fixed cable to the antenna, 2.5 m long.',p:[187],k:'length'},
  {id:'plug',n:'Output plug',g:'conn',m:B,what:'Goes into the power input of the antenna. It powers only that antenna.',spec:[['Connector','XLR 4, female'],['Pin 1','Minus'],['Pins 2 and 3','Not used'],['Pin 4','+12 V DC, 1.5 A']],p:[187],k:'xlr dc pinout'}
 ],
 tasks:[
  {n:'Power five antennas from one supply',say:'remote power, daisy chain, more antennas',steps:['Use the EPS-1005 and connect it to the middle antenna.','Connect two antennas after each other to LINK 1, and two to LINK 2.','Use Cat-5e cable, at most 300 m each, with less than 17 ohm between two antennas.'],c:['xlr'],p:[189,190],m:A},
  {n:'Find out why the light is red',say:'no power, short circuit, geen stroom',steps:['Check the cables for a short circuit.','Switch the power off and on again.'],c:['led'],p:[191],m:A},
  {n:'Power one antenna',say:'connect, aansluiten',steps:['Put the right mains plug on the adapter.','Connect the XLR plug to the power input of the antenna.'],c:['seat','plug'],p:[187],m:B}
 ],
 unsure:[{t:'EPS-1005: thickness of the base, and size and place of the two sockets. The manual shows them at an angle only.',m:A},{t:'EPS-1001: only its outer size is given. The shape of the parts, plugs and XLR comes from one photo in the manual.',m:B}],
 gaps:['The guide for the antenna shows its own lights and sockets.',{t:'The small print on the adapter is left out, because it is not readable in the manual.',m:B},{t:'The cable is drawn shorter than it is.',m:B}],
 modelNote:'The EPS-1005 is built from the measured drawing on page 192, the EPS-1001 from the photo on page 187.',
 models:[{id:'1005',n:'EPS-1005',over:{}},{id:'1001',n:'EPS-1001',over:{dist:14,center:[0,.4,.8],floor:-.2,views:{front:{n:'All parts',az:8,el:44,d:16,t:[-.2,.2,2]},adapter:{n:'Adapter',az:40,el:34,d:8,t:[-1.6,.6,-.8]},plugs:{n:'Mains plugs',az:0,el:50,d:11,t:[-.4,0,5]}}}}],
 build(k,m){BOLEPS(k,m)}
});
}
