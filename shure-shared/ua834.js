// Shure UA834 in-line antenna amplifier, 3D model and guide. No display. Pages: UA834 guide 3.2 (2025-G), 8 pages.
// Model, millimetres: 67 x 32 x 112, 108 high with the bracket (guide p. 7). Label: drawing p. 3 (0.075 mm per point). Shape: drawing p. 4 (0.348 mm per point) and Shure's photo of the back.
const build=k=>{
 const s=.05,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:5,...q}),INK='#e9ecec',OFF=P.ink('#4c5052');
 const root=k.group(null,0,0,0),cast=P.paint('#222426',.7),lab=P.paint('#141516',.55),plas=P.paint('#1a1c1e',.88),BY=37,hex=(w,a,h)=>[[w/2,-a/2],[w/2,a/2],[0,h/2],[-w/2,a/2],[-w/2,-a/2],[0,-h/2]];
 // tube with six sides
 const B=put(root,G(),0,BY,0);{const t=P.holed(hex(31.6,18,34),[hex(26.6,15.4,29.2)],112,cast,.4),g=G();g.add(t);g.rotation.y=Math.PI/2;put(B,g,-56,0,0);
  for(const q of [1,-1]){const w=G();w.rotation.y=q*Math.PI/2;w.add(pl(hex(27.4,16,30),1.6,P.dk('#1a1b1d',.6),.05));put(B,w,q*31,0,0)}
  // tongue under the tube
  const tg=pl([[-10.4,-50],[10.4,-50],[12,-46],[17.2,-14.5],[-17.2,-14.5],[-12,-46]],7,cast,.6);put(B,tg,0,0,-3.5);part('body',B,{zoom:8})}
 // connectors inside the ends
 for(const [id,q] of [['ant',-1],['rec',1]]){const g=G(),h=cy(7,2.2,NI,{seg:6});g.rotation.y=q*Math.PI/2;g.add(h);put(g,P.bnc(15),0,0,2);part(id,put(root,g,q*32.6,BY,0),{zoom:4})}
 // label with light and switch
 const F=k.face(root,'left',u(1),u(BY-.6),u(15.8)),m=.075,X=x=>(x-504.5)*m,Y=y=>(107-y)*m,tx=(t,x,y,h,o={})=>{const q=P.text(t,{h,color:INK,w:600,...o});if(o.rot)q.rotation.z=o.rot;return put(F,q,X(x),Y(y),.5)};
 put(F,rb(71.8,13.6,.3,2.8,lab,.06),0,0,0);
 tx('TO',61,107,1.25,{rot:Math.PI/2});tx('ANTENNA',87,107,1.25,{rot:Math.PI/2});tx('TO',922,107,1.25,{rot:Math.PI/2});tx('RECEIVER',948,107,1.25,{rot:Math.PI/2});
 ['ATTENTION:','use only 50 OHMS','low loss coaxial','cable.'].forEach((t,i)=>tx(t,186,69+i*27,1.2,{align:'left'}));
 tx('overload (red)',508,69,1.2);tx('dc power (green)',508,175,1.2);tx('+6 dB',680,68,1.2);tx('+12 dB',826,68,1.2);tx('gain',746,175,1.2);
 {const g=G();g.add(rg(2.3,1.9,.25,P.dk('#0c0d0e',.4)));const d=(c,e)=>cy(1.9,.7,k.mat(c,{emissive:new T.Color(e).convertSRGBToLinear(),roughness:.35}),{seg:30,top:1.5}),a=d('#127a2c','#0a5a20'),b=d('#a81a16','#80100d');put(g,a,0,0,0);put(g,b,0,0,0);k.extra('ov',a,true);k.extra('ov',b);part('led',put(F,g,X(508),Y(121),.3),{zoom:3})}
 {const g=G();g.add(rb(9.6,4.8,.2,.25,HOLE,.03));const n=x=>{const o=G();o.add(rb(5.1,4,1.6,.3,P.dk('#2a2c2e',.5),.15));for(let i=0;i<4;i++)put(o,bx(.35,3.7,.3,P.dk('#3b3e40',.5)),-1.7+i*1.13,0,1.55);return put(g,o,x,0,.1)},a=n(2),b=n(-2);k.extra('lo',a,true);k.extra('lo',b);part('gain',put(F,g,X(746),Y(125),.3),{zoom:3})}
 // type label at the back
 {const R=k.face(root,'right',0,u(BY),u(-15.8)),w=(t,y,h)=>put(R,P.text(t,{h,color:INK,w:500}),0,y,.42);put(R,rb(63,14,.3,1.6,lab,.06),0,0,0);w('SHURE INCORPORATED',4,1.9);w('MODEL UA834WB UHF ACTIVE REMOTE ANTENNA KIT',1.2,1.5);w('FREQUENCY RANGE: 470-900 MHz',-1.4,1.5);w('REMOTE DC: 12-14 VOLTS/75mA',-3.8,1.2)}
 // swivel adapter
 {const v=G(),side=()=>{const p=[[-13.4,-22],[-10.6,2]];for(let i=1;i<14;i++){const a=Math.PI-i/14*Math.PI;p.push([Math.cos(a)*10.4,2+Math.sin(a)*10])}p.push([10.6,2],[13.4,-22]);return pl(p.reverse(),7.6,plas,1.6)};
  put(v,side(),0,0,3.9);put(v,side(),0,0,-11.5);{const c=cy(14.2,14,plas,{seg:54,top:13.6});c.rotation.x=-Math.PI/2;put(v,c,0,-31,0);const t=put(v,rb(5,4.4,4,.6,plas,.4),9.4,-26.5,9.6);t.rotation.y=.6}
  put(v,rb(13.4,26,.6,6.4,P.paint('#191b1c',.7),.3),0,-7,11.3);put(v,cy(4.9,1.6,P.dk('#2b2d2f',.4),{seg:40,top:4.5}),0,-4,11.4);put(v,bx(1.1,8.4,.2,HOLE),0,-4,13);
  part('swivel',put(root,v,0,0,0),{zoom:5})}
 // bracket for walls and ceilings
 {const g=G(),q=G();q.rotation.x=-Math.PI/2;g.add(q);const c=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2;c.push([Math.cos(a)*42,Math.sin(a)*42])}const hs=[90,210,330].map(d=>{const o=[],r=d*Math.PI/180;for(let i=0;i<28;i++){const a=i/28*Math.PI*2;o.push([Math.cos(r)*29+Math.cos(a)*4.6,Math.sin(r)*29+Math.sin(a)*4.6])}return o});
  put(q,cy(44.5,4.4,plas,{seg:90,top:43.4}),0,0,0);put(q,P.holed(c,hs,3.4,plas,1),0,0,4.3);for(const h of hs)put(q,cy(4.7,.1,HOLE,{seg:28}),h[7][0],h[7][1]-4.6,4.42);
  put(q,cy(15.4,6,plas,{seg:54,top:13.6}),0,0,7.4);put(q,cy(7.9,13,P.dk('#1a1b1d',.45),{seg:44}),0,0,13);for(let i=0;i<5;i++)put(q,rg(8.4,7.6,.5,P.dk('#2c2e30',.4)),0,0,14+i*1.15);const n=cy(12,3.2,P.dk('#1b1d1f',.4),{seg:6});put(q,n,0,0,19.9);part('base',put(root,g,0,-54,0),{zoom:6})}
 P.backlight(root)};
function UA834_GUIDE(){const controls=[
{id:'ant',n:'Antenna connector',label:'TO ANTENNA',g:'con',what:'Connect the antenna here, directly or with a cable.',use:'Do not connect splitters, combiners or antennas that short the voltage on the cable to ground. Use a BNC DC block if you have to.',spec:[['Connector','BNC, 50 Ω'],['Strongest signal allowed','+5 dBm']],p:[4,7],k:'antenne ingang BNC'},
{id:'rec',n:'Receiver connector',label:'TO RECEIVER',g:'con',what:'Connect the cable to the receiver or antenna splitter here. The amplifier gets its power through this cable.',spec:[['Connector','BNC, 50 Ω'],['Power','10 to 15 V DC, 0.60 to 0.72 W']],p:[4,5,7],k:'ontvanger uitgang voeding bias BNC'},
{id:'led',n:'Power and overload light',label:'overload (red), dc power (green)',g:'ctl',what:'Green: the amplifier gets power from the receiver or splitter. Red: the signal from the antenna is too strong.',use:'When it is red, take the amplifier out or put it further along the cable, away from the antenna. A lower gain does not help.',spec:[['Turns red at','–5 dBm (±2 dB)']],p:[3,4,7],k:'led lamp rood groen overbelasting'},
{id:'gain',n:'Gain switch',label:'gain',g:'ctl',what:'Sets how much the amplifier adds: +6 dB for shorter cables, +12 dB for longer ones.',use:'Use it only to make up for the loss in the cable. Too much gain shortens the range and leaves fewer channels.',p:[3,6,7],k:'versterking schakelaar'},
{id:'body',n:'Housing',g:'mnt',what:'Cast aluminum, painted black, with the connectors inside the ends.',use:'Not for permanent use outside. Keep it dry.',spec:[['Size','67 x 32 x 112 mm'],['Weight','0.28 kg'],['UA834V','174 to 216 MHz'],['UA834WB','470 to 900 MHz'],['UA834XA','902 to 960 MHz'],['UA834Z16, Z17, Z18','1240 to 1260, 1492 to 1525, 1785 to 1805 MHz']],p:[5,7],k:'behuizing maat gewicht frequentie'},
{id:'swivel',n:'Swivel adapter',g:'mnt',what:'Screws onto a microphone stand or onto the bracket.',p:[3,5],k:'statief klem scharnier'},
{id:'base',n:'Wall and ceiling bracket',g:'mnt',what:'Comes with the amplifier. Fix it to a wall or ceiling and screw the adapter onto it.',spec:[['Height with bracket','108 mm'],['Weight with bracket','0.42 kg']],p:[3,5,7,8],k:'muur plafond beugel voet'}];
Guide({title:'UA834',maker:'Shure',intro:'Small amplifier that goes in the cable between an antenna and a wireless receiver. It makes up for the signal lost in a long cable. Turn the model and tap a part.',example:'gain, overload, long cable, mounting',
 manual:{name:'UA834 guide (PDF)',url:'https://pubs.shure.com/view/guide/UA834/en-US.pdf',date:'Version 3.2 (2025-G)'},sources:[{n:'Shure product page of the UA834: photo of the back',url:'https://www.shure.com/en-US/products/accessories/ua834'}],
 dist:11,center:[0,0,0],floor:-2.74,extras:[{id:'lo',n:'Gain at +6 dB',on:false},{id:'ov',n:'Signal too strong',on:false}],
 views:{front:{n:'Overview',az:-26,el:12,d:11.5},face:{n:'Label',az:0,el:3,d:6.5,t:[0,1.85,0]},back:{n:'Back',az:206,el:10,d:11.5},left:{n:'Antenna side',az:-72,el:6,d:9,t:[0,.6,0]},right:{n:'Receiver side',az:72,el:6,d:9,t:[0,.6,0]}},
 groups:[{id:'con',n:'Connectors'},{id:'ctl',n:'Light and switch'},{id:'mnt',n:'Housing and mounting'}],start:{n:'Tap any part',what:'Drag to turn the amplifier. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Connect the amplifier',say:'aansluiten, connect, antenne, lange kabel, long cable, inline',steps:['Connect the antenna to TO ANTENNA.','Connect the cable from the receiver or splitter to TO RECEIVER.','Turn on the receiver. The light turns green.'],c:['ant','rec','led'],p:[4,5]},
 {n:'Set the gain',say:'versterking, gain, dB, kabelverlies, cable loss',steps:['Look up how much your cable loses per 100 feet (30 m) at your frequency.','Work out the loss for your length. Example from the guide: 50 feet of a cable that loses 12 dB per 100 feet loses 6 dB.','Set the switch to the gain that makes up for it, +6 dB in the example.','Cable loss and gain together should stay within 5 dB of the signal at the antenna.'],c:['gain'],p:6},
 {n:'Solve a red light on the amplifier',say:'overload, rood, red light, te sterk, vervorming, storing',steps:['Put the amplifier further along the cable, about halfway between antenna and receiver.','Or take it out: you may not need it.','Leave the gain switch alone. It only changes the output.'],c:['led'],p:[3,4]},
 {n:'Solve overload on the receiver',say:'receiver overload, ontvanger overbelast, RF overload, te sterk signaal',steps:['Set the gain to +6 dB.','Or move the amplifier closer to the antenna, so there is more cable before the receiver.'],c:['gain'],p:4},
 {n:'Find out why the light is off',say:'geen stroom, no power, lamp uit, werkt niet, no light',steps:['Turn on the receiver or splitter.','Check that its antenna input gives 10 to 15 V DC.','Check that TO RECEIVER faces the receiver.'],c:['led','rec'],p:[3,4,7]},
 {n:'Bridge a very long cable',say:'twee versterkers, two amplifiers, heel lang, 100 feet, 30 meter',steps:['Use two amplifiers at most.','Put a cable of more than 50 feet (15 m) between the two, and another one after the second.'],c:['ant','rec'],p:5},
 {n:'Mount it',say:'ophangen, monteren, muur, plafond, statief, wall, ceiling, mic stand',steps:['Wall or ceiling: fix the bracket and screw the adapter onto it.','Microphone stand: take off the bracket and screw the adapter onto the stand.','Turn the amplifier in the adapter to the angle you need.'],c:['swivel','base'],p:5},
 {n:'Place the antennas',say:'plaatsen, afstand, placement, antennes opstellen',steps:['Keep two antennas at least 2 feet (60 cm) apart.','Keep a free line to the transmitter, also above the audience.','Stay away from metal objects.','Walk around with the transmitter and listen before the show.'],c:['ant'],p:6}],
 modelNote:'The 3D model follows Shure’s photo of the back and the drawings on pages 3 and 4, scaled to the size on page 7.',
 unsure:['The diameter of the bracket is measured from a drawing. The guide does not give it.','The connector on the antenna side is drawn the same as the one in the photo.'],
 gaps:['The label on the unit in Shure’s photo says 12 to 14 V, the guide says 10 to 15 V.','The drawing on page 4 shows a unit with +3 and +10 dB, probably an older one. This page follows page 3.','The shape inside the ends is only partly visible in the photo.','Shure’s logo is left off on purpose.']})}
