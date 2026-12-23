// AJA 3GM: explanations from the manual v1.5. Facts are in data.js, the 3D model in build.js.
{
const cab=['Longest cable','3G 120 m, 1.5G 200 m, 270 Mb 350 m (1694 coax)'],bnc=['Connector','BNC'];
Guide({
 title:'3GM',intro:'A small converter between one 3G cable and two 1.5G cables (Dual Link). Turn the model, tap a part and set the switches.',maker:'AJA Video Systems',example:'dual link, level A, key',
 manual:{name:'3GM manual (PDF)',url:'https://www.aja.com/support/item-download/2550/AJA_3GM_manual_v1.5.pdf',date:'version 1.5',note:'Page links open the PDF on AJA’s site. AJA may first send you on to its download server; if the PDF then opens at the start, go to the page number shown.'},
 build:G3_BUILD,dist:13,center:[0,0,0],floor:-(61*.075/2)-.03,groups:[{id:'vid',n:'Video'},{id:'ctl',n:'Light, switches and power'},{id:'cas',n:'Case'}],
 views:{front:{n:'Front',az:-24,el:13,d:13},face:{n:'Straight on',az:0,el:0,d:11.5},left:{n:'Left end',az:-68,el:8,d:9,t:[-3.4,0,-.8]},right:{n:'Right end',az:68,el:8,d:9,t:[3.4,0,-.8]},back:{n:'DIP switches',az:180,el:0,d:6.5,t:[.1,0,-1.9]}},
 start:{n:'Tap any connector or the light',what:'Drag to turn the unit. Tap a part to read what it does. Below it you can set the switches and see what goes out.'},
 controls:[
  {id:'in1',n:'Input Link A',label:'HD-SDI IN LINK A',g:'vid',what:'Connect a 3G, HD or SD signal here, or the first cable of a Dual Link signal.',spec:[['Signals','SD, HD and 3G-SDI (Level A or B)'],cab,bnc],use:'One HD or SD signal here goes to all three outputs.',try:[['Connect 3G Level A','sig:a'],['Connect Dual Link','sig:d'],['Connect one HD cable','sig:hd']],p:[4,5,7],go:'dip/1'},
  {id:'in2',n:'Input Link B',label:'HD-SDI IN LINK B',g:'vid',what:'The second cable of a Dual Link signal.',spec:[['Signals','SD and HD-SDI'],cab,bnc],try:[['Connect Dual Link','sig:d']],p:[4,7],go:'dip/1'},
  {id:'out1',n:'Output Link A',label:'HD-SDI OUT LINK A',g:'vid',what:'Sends the 3G signal, or the first cable of a Dual Link signal.',spec:[['Signals','SD, HD and 3G-SDI (Level A or B)'],bnc],try:[['3G as Level A','dip:2:1'],['3G as Level B','dip:2:0']],p:[4,5,7],go:'dip/2'},
  {id:'out2',n:'Output Link B',label:'HD-SDI OUT LINK B',g:'vid',what:'Sends the second cable of a Dual Link signal.',spec:[['Signals','SD, HD and 3G-SDI'],bnc],p:[4,5,7],go:'dip/1'},
  {id:'mon',n:'Monitor output',label:'HD-SDI OUT MONITOR',g:'vid',what:'Sends the picture as normal HD over one cable, so that you can look at it on a simple HD monitor.',spec:[['Signals','SD and HD-SDI'],bnc],try:[['Show the key or Link B','dip:7:1'],['Show the picture or Link A','dip:7:0']],p:[4,5,6,8],go:'dip/7'},
  {id:'lock',n:'Lock light',g:'ctl',what:'Shows by its colour which kind of signal comes in.',pos:[['Off','No signal'],['Green','SD'],['Red','HD or Dual Link'],['Amber','3G']],try:[['Connect an SD signal','sig:sd'],['Connect Dual Link','sig:d'],['Connect 3G','sig:a']],p:4},
  {id:'dip',n:'DIP switches',g:'ctl',what:'Eight small switches behind a cut-out in the bottom of the unit. The label shows what left and right mean.',pos:G3_LAB.map(([l,n,r],i)=>[String(i+1),`${n}: left ${l}, right ${r}`]),try:[['MUX','dip:1:0'],['DA','dip:1:1'],['Manual input','dip:8:1'],['Automatic input','dip:8:0']],p:[5,6],go:'dip/1'},
  {id:'power',n:'Power input',label:'POWER 5VDC REGULATED',g:'ctl',what:'Connect the power supply that comes with the unit.',spec:[['Supply','AJA DWP-U-R1, included'],['Voltage','+5 V DC, regulated'],['Power','4 to 6 W']],p:[4,6,7]},
  {id:'case',n:'Case',g:'cas',what:'The case and the cables give off the heat, so the unit can feel warm. This is normal.',spec:[['Size in the manual','117 x 61 x 25 mm']],warn:'Do not put it close to other warm surfaces. AJA does not recommend it in the DRM rack frame.',p:[6,7]}],
 tasks:[
  {n:'Join two 1.5G cables into one 3G',say:'dual link to 3g, mux, multiplex, samenvoegen, smpte 372 425',steps:['Connect both cables: Link A and Link B.','Put switch 1 on the left (MUX).','Choose Level A or B with switch 2.'],c:['in1','in2','dip'],go:'dip/1',p:5},
  {n:'Split 3G into two 1.5G cables',say:'3g to dual link, demux, splitsen',steps:['Connect the 3G signal to Link A.','Put switch 1 on the left (MUX).'],c:['in1','out1','out2'],go:'dip/1',p:5},
  {n:'Change between 3G Level A and Level B',say:'3g-a, 3g-b, level, mapping',steps:['Put switch 1 on the right (DA).','Choose the level with switch 2: left is B, right is A.'],c:['dip','out1'],go:'dip/2',p:5},
  {n:'Copy one HD or SD signal',say:'splitter, distribution amplifier, da, verdelen, copy',steps:['Connect the signal to Link A only.','It goes to all three outputs by itself.'],c:['in1','mon'],go:'dip/1',p:5},
  {n:'See the key on a monitor',say:'alpha, key, fill, monitor, sleutel',steps:['Put switch 7 on the right (KEY/B).'],c:['mon','dip'],go:'dip/7',p:6},
  {n:'Fix wrong colours',say:'color space, rgb, ycbcr, payload id, groen beeld, verkeerde kleuren, log, range',steps:['Put switch 8 on the right (MAN).','Set switch 3 to the colour type and switch 4 to the bit depth of your signal.','For the monitor output, check switches 5 and 6 too.'],c:['dip'],go:'dip/8',p:[5,6]}],
 menus:{title:'Working copy of the DIP switches',intro:'Move the switches or connect another signal. The switches and the Lock light on the model follow.',frame:'menu.html',tabs:G3_MENUS},
 sources:[{n:'AJA photo of the 3GM',url:'https://d26ddnfpy9hzf8.cloudfront.net/aja-web/public/assets/products/img/43/3gm_3600px_v2.png'}],
 modelNote:'The 3D model follows AJA’s photo of the 3GM, linked under Sources, and the picture in the manual (p. 4). The case looks the same as that of the AJA HD5DA, so the model uses the same size. The 117 mm in the manual includes the connectors. The box itself is about 90 mm wide, measured from the photo and the 61 mm in the manual.',
 gaps:['The manual shows the switches and their label, but not where they sit in the bottom. On the model they are in the middle.','The manual does not give the factory position of the switches.','The manual does not say if output Link B carries a copy when a 3G signal goes out.','How high the connectors sit is measured from an angled photo, so it can be a little off.','The rest of the bottom has no picture, so it is plain. AJA’s logo is left off on purpose.'],
 unsure:['The place of the switches in the bottom.']
});
}
