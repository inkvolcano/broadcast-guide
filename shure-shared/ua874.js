// Shure UA874 active directional antenna, large (UA874US, E, WB) and small (UA874X, XA, Z): 3D model and guide. No display. Pages: UA874Z guide of 2017/11/02, 4 pages.
// Model, millimetres. Outlines measured from Shure's photos: large 0.4 mm and small 0.261 mm per point. Sizes: guide p. 3. Front (+z) = side with the amplifier box, antenna points to the right.
const build=k=>{
 const s=.028,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q}),INK='#eef0f0';
 const root=k.group(null,0,0,0),blk=P.paint('#202224',.75),box=P.paint('#1b1d1e',.8),rub=P.dk('#141516',.6),W=P.ink('#d5d8d8');
 // corners [x, y, radius] to a smooth outline
 const round=C=>{const o=[];C.forEach(([x,y,r],i)=>{const a=C[(i+C.length-1)%C.length],b=C[(i+1)%C.length],v=(p)=>{const d=Math.hypot(p[0]-x,p[1]-y);return [(p[0]-x)/d,(p[1]-y)/d,d]},A=v(a),B=v(b);if(!r)return o.push([x,y]);const h=Math.acos(Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1])))/2,t=Math.min(r/Math.tan(h),A[2]*.49,B[2]*.49),p=[x+A[0]*t,y+A[1]*t],q=[x+B[0]*t,y+B[1]*t];for(let j=0;j<=10;j++){const e=j/10;o.push([(1-e)*(1-e)*p[0]+2*e*(1-e)*x+e*e*q[0],(1-e)*(1-e)*p[1]+2*e*(1-e)*y+e*e*q[1]])}});return o};
 const make=(c)=>{const g=G(),m=c.m,X=x=>(x-c.cx)*m,Y=y=>(c.cy-y)*m;root.add(g);
  let pts=round(c.out).map(p=>[X(p[0]),Y(p[1])]);let ar=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];ar+=p[0]*q[1]-q[0]*p[1]});if(ar<0)pts=pts.reverse();
  const pg=G();put(pg,pl(pts,3,blk,.6),0,0,-1.5);
  for(const [x,y0,y1,w] of c.strips){const y=(y0+y1)/2;for(const q of [1,-1]){const t=bx(w*m,Math.abs(y1-y0)*m,.3,P.paint('#222426',.75));put(pg,t,X(x),Y(y),q*1.55)}}
  part('plate',put(g,pg,0,0,0),{zoom:8});
  // coax feed along the middle with clear sleeves
  {const f=G(),yy=Y(c.fy),n=k.mat('#c9cccb',{metalness:.7,roughness:.4}),t=(a,b,r,mt)=>{const o=cy(r,(b-a)*m,mt,{seg:20});const q=G();q.add(o);q.rotation.y=Math.PI/2;put(f,q,X(a),yy,2.6)};t(c.f0,c.f1,.95,n);for(const x of c.sl)t(x-21,x+21,1.35,k.mat('#e4e6e5',{roughness:.35,metalness:.1,transparent:true,opacity:.55}));for(let i=0;i<6;i++)for(const q of [-1,1])put(f,cy(.45,.2,P.GOLD,{seg:10}),X(c.f0)-2.2-i*1.5,yy+q*1.7,1.5);part('feed',put(g,f,0,0,0),{zoom:6})}
  // amplifier box. bp: photo points inside the box
  const B=put(g,G(),X(c.bx),Y(c.by),1.4),bm=.0922,b=(x,y)=>[(x-1392)*bm,(345-y)*bm],D=23,tx=(t,x,y,h,o={})=>{const q=b(x,y);return put(B,P.text(t,{h,color:INK,w:500,...o}),q[0],q[1],D+.16)};
  {const h=G();put(h,rb(65,52,D,2.6,box,.6),0,0,0);for(const p of [[1078,108],[1703,108],[1083,580],[1700,580]]){const q=b(...p);put(h,cy(3.6,.2,HOLE,{seg:28}),q[0],q[1],D);put(h,P.screw(3.2,1.3,'#3b3d3f'),q[0],q[1],D-.1)}part('amp',put(B,h,0,0,0),{zoom:4})}
  tx('DIRECTIONAL ANTENNA',1392,126,2.1);tx(c.t,1394,162,2);tx('RF OVERLOAD',1620,217,1.7,{w:700});tx('GAIN SWITCH BELOW',1392,578,1.9,{w:700});
  {const L=G();['+12dB','+6dB','0dB','–6dB'].forEach((t,i)=>{const y=260+i*70,q=b(1124,y),off=P.ink('#4c5052'),on=P.ink('#b6ee3c'),d=(mt)=>P.flat(cy(1.25,.14,mt,{seg:22}));put(L,cy(1.5,.08,HOLE,{seg:22}),q[0],q[1],D+.02);if(i==0||i==2){const a=put(L,d(i==2?on:off),q[0],q[1],D+.04),e=put(L,d(i==0?on:off),q[0],q[1],D+.04);k.extra('hi',a,true);k.extra('hi',e)}else put(L,d(off),q[0],q[1],D+.04);tx(t,1190,y,1.9,{w:700})});part('gled',put(B,L,0,0,0),{zoom:3})}
  {const q=b(1620,260),o=G();o.add(cy(1.5,.08,HOLE,{seg:22}));o.add(P.flat(cy(1.25,.14,P.ink('#4c5052'),{seg:22})));part('oled',put(B,o,q[0],q[1],D+.02),{zoom:3})}
  // printed signal diagram
  {const z=D+.14,l=(x0,y0,x1,y1)=>{const a=b(x0,y0),e=b(x1,y1),n=Math.hypot(e[0]-a[0],e[1]-a[1]),o=P.flat(bx(n,.2,.03,W));o.rotation.z=Math.atan2(e[1]-a[1],e[0]-a[0]);put(B,o,(a[0]+e[0])/2,(a[1]+e[1])/2,z)},R=(x0,y0,x1,y1)=>{l(x0,y0,x1,y0);l(x1,y0,x1,y1);l(x1,y1,x0,y1);l(x0,y1,x0,y0)};
   R(1243,303,1658,534);l(1294,330,1294,467);l(1270,330,1294,358);l(1318,330,1294,358);l(1294,399,1326,399);l(1326,367,1326,431);l(1326,367,1392,399);l(1326,431,1392,399);l(1392,399,1574,399);l(1411,399,1411,346);l(1411,346,1462,346);l(1442,399,1442,433);l(1442,433,1478,433);R(1478,418,1538,447);l(1538,433,1574,433);l(1294,467,1574,467);l(1442,467,1442,501);l(1442,501,1478,501);R(1478,487,1538,516);l(1538,501,1574,501);
   const o=b(1470,346);put(B,P.flat(rg(.75,.55,.03,W)),o[0],o[1],z);tx('AMP',1351,400,1.4,{w:400});tx('RF OL LED',1543,346,1.6,{w:400});tx('PAD',1508,433,1.4,{w:400});tx('PAD',1508,501,1.4,{w:400});[['+12dB',399],['+6dB',433],['0dB',467],['–6dB',501]].forEach(([t,y])=>tx(t,1608,y,1.4,{w:400}))}
  // underside of the box: antenna connector and gain switch
  {const U=put(B,G(),0,-26,D/2);U.rotation.x=Math.PI/2;const q=P.bnc(14.4);part('bnc',put(U,q,(1226-1392)*bm,0,.1),{zoom:4});
   const w=G();w.add(rb(11,4.4,.3,.4,HOLE,.05));const h=x=>{const e=rb(3,3.6,3.2,.4,P.dk('#26282a',.5),.3);return put(w,e,x,0,0)},a=h(-1.1),e=h(3.4);k.extra('hi',a,true);k.extra('hi',e);part('gain',put(U,w,(1530-1392)*bm,0,.1),{zoom:3});
   const lt=(t,x)=>{const o=P.text(t,{h:1.7,color:INK,w:600,align:'right'});o.rotation.z=Math.PI/2;put(g,o,X(c.bx)+(x-1392)*bm,Y(c.by)-27.4,1.75)};['–6dB','0dB','+6dB','+12dB'].forEach((t,i)=>lt(t,1493+i*24.4))}
  // swivel clip with thread, on a piece of microphone stand
  {const v=G(),x=X(c.px),y=Y(c.py);const sh=(q)=>{const pr=[[-11,-30],[-9.6,2]];for(let i=1;i<12;i++){const a=Math.PI-i/12*Math.PI;pr.push([Math.cos(a)*11.2,2+Math.sin(a)*9.4])}pr.push([9.6,2],[11,-30]);return pl(pr.reverse(),7,rub,1)};put(v,sh(),0,0,2);const bk=put(v,sh(),0,0,-9);put(v,cy(12.6,11,rub,{seg:44,top:12.6}),0,0,0);v.children[v.children.length-1].rotation.x=Math.PI/2;v.children[v.children.length-1].position.y=u(-30);
   put(v,cy(5.4,1.2,P.dk('#1f2123',.5),{seg:36}),0,1.5,9);put(v,bx(8.6,1.1,.3,HOLE),0,1.5,10.1);put(v,rb(13,19,.5,5,P.dk('#191a1b',.8),.2),0,-14,8.9);
   const st=cy(7.9,34,k.mat('#c5c8c9',{metalness:.9,roughness:.2}),{seg:40});st.rotation.x=Math.PI/2;put(v,st,0,-41,0);part('clip',put(g,v,x,y,0),{zoom:5})}
  return g};
 const big=make({m:.4,cx:447,cy:528,t:'UA874US (470-698 MHz)',bx:81,by:532,fy:527,f0:190,f1:882,sl:[215,415,636,860],px:368,py:885,
  out:[[178,113,62],[893,394,62],[893,660,62],[452,835,60],[398,935,0],[340,935,0],[326,882,26],[181,944,58],[160,662,34],[3,625,40],[3,437,36],[158,403,44]],
  strips:[[320,195,520,20],[498,265,520,18],[655,322,520,16],[762,372,520,14],[217,535,900,22],[412,535,822,18],[582,535,762,14],[702,535,712,12]]});
 const sm=make({m:.261,cx:1355,cy:366,t:'UA874XA (902-960 MHz)',bx:1040,by:372,fy:366,f0:1210,f1:1793,sl:[1228,1497,1765],px:1156,py:768,
  out:[[908,250,16],[1183,-16,150],[1802,164,30],[1802,553,30],[1262,727,60],[1190,812,0],[1118,812,0],[1062,732,50],[970,712,30],[908,440,30]],
  strips:[[1378,52,355,20],[1605,125,355,16],[1778,178,355,12],[1238,380,722,22],[1498,376,640,16],[1695,372,575,12]]});
 k.extra('sm',big,true);k.extra('sm',sm);P.backlight(root)};
function UA874_GUIDE(){const url='https://pubs.shure.com/view/guide/UA874/en-US.pdf';
const controls=[
{id:'gain',n:'Gain switch',g:'box',what:'Four positions to make up for the signal that the cable loses.',use:'Use it only for the cable loss. More gain does not give better reception, it shortens the range. The signal may drop out for a moment when you change it.',spec:[['–6 dB, 0 dB','Passive, without amplifier'],['+6 dB, +12 dB','Active, with amplifier']],p:[1,3],k:'versterking schakelaar'},
{id:'gled',n:'Gain lights',g:'box',what:'Show the position of the gain switch.',p:2,k:'led lamp versterking'},
{id:'oled',n:'RF OVERLOAD light',label:'RF OVERLOAD',g:'box',what:'Warns that a radio signal is too strong for the amplifier. You can get distortion or bad reception.',use:'Move the transmitter further from the antenna, or choose a lower gain. The light does not work at 0 and –6 dB.',p:[2,3],k:'led lamp overbelasting te sterk'},
{id:'bnc',n:'Antenna connector',g:'box',what:'Connect it to a receiver or antenna splitter that sends 10 to 15 V DC up the cable. The antenna does not work without that voltage, also not at 0 or –6 dB.',spec:[['Connector','BNC, 50 Ω'],['Power','10 to 15 V DC, 75 mA'],['Cable','50 Ω with low loss, such as RG-8U']],p:[1,2,3],k:'BNC kabel coax bias'},
{id:'amp',n:'Amplifier box',g:'box',what:'Holds the amplifier, the lights and the switch. The drawing on it shows that only +6 and +12 dB use the amplifier.',p:[1,3],k:'versterker'},
{id:'plate',n:'Antenna plate',g:'ant',what:'Picks up signals best from the side it points at, with the narrow end forward.',use:'Not for sending, so not for in-ear transmitters. Not for permanent use outside.',spec:[['Beam width','70 degrees (3 dB)'],['Antenna gain','7.5 dBi'],['UA874US','470 to 698 MHz'],['UA874E','470 to 790 MHz'],['UA874WB','470 to 900 MHz'],['UA874X, UA874XA','925 to 952 MHz, 902 to 960 MHz'],['UA874Z16, Z17, Z18','1240 to 1260, 1492 to 1525, 1785 to 1805 MHz'],['Size, large','316 x 359 x 36 mm, 317 g'],['Size, small','224 x 234 x 36 mm, 213 g']],p:[1,2,3],k:'richting frequentie band maat gewicht'},
{id:'feed',n:'Feed cable',g:'ant',what:'You see it in Shure’s photos, running from the box to the narrow end. The guide does not describe it.',p:1},
{id:'clip',n:'Swivel mount',g:'ant',what:'Screws onto a microphone stand. You can also hang the antenna from a ceiling or fix it to a wall.',p:1,k:'statief standaard klem ophangen muur plafond'}];
Guide({title:'UA874',maker:'Shure',intro:'Directional antenna with a built-in amplifier, for Shure wireless receivers. There are large and small versions, for different frequencies. Turn the model and tap a part.',example:'gain, overload, placement, cable',
 manual:{name:'UA874 guide (PDF)',url,date:'2017/11/02'},sources:[{n:'Shure product page of the UA874: photos of the UA874US and UA874XA, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/ua874'}],
 dist:17,center:[0,-.4,0],floor:-7.4,extras:[{id:'hi',n:'Gain at +12 dB',on:false},{id:'sm',n:'Small version',on:false}],
 views:{front:{n:'Overview',az:-24,el:10,d:17.5},face:{n:'Straight on',az:0,el:0,d:17},box:{n:'Amplifier box',az:0,el:2,d:6.5,t:[-4,0,.6]},sw:{n:'Switch and connector',az:-8,el:-42,d:7.5,t:[-4,-.6,.4]},back:{n:'Back',az:180,el:6,d:19}},
 groups:[{id:'box',n:'Amplifier box'},{id:'ant',n:'Antenna and mount'}],start:{n:'Tap any part',what:'Drag to turn the antenna. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Set the right gain',say:'versterking, gain, dB, lange kabel, cable loss, verlies',steps:['Look up how much signal your cable loses per 100 feet (30 m) at your frequency.','Work out the loss for your length. Example from the guide: 50 feet of a cable that loses 12 dB per 100 feet loses 6 dB.','Choose the gain that makes up for it, +6 dB in the example.','Use the lowest gain that gives good reception.'],c:['gain','gled'],p:3},
 {n:'Use it with a short cable',say:'korte kabel, short run, -6 dB, dichtbij',steps:['Is the cable 25 feet (about 8 m) or shorter, and the transmitter closer than 100 feet (about 30 m)?','Try –6 dB.'],c:['gain'],p:3},
 {n:'Solve the overload light',say:'overload, rood, vervorming, distortion, te sterk, storing',steps:['Move the transmitter further away from the antenna.','Or choose a lower gain.'],c:['oled','gain'],p:[2,3]},
 {n:'Place the antennas',say:'plaatsen, opstellen, ophangen, afstand, placement, richten, position',steps:['Point the antenna at the area you want to cover.','Keep two antennas at least 2 feet (60 cm) apart.','Keep a free line to the transmitter, also above the audience.','Stay away from metal objects.','Walk around with the transmitter and listen before the show.'],c:['plate','clip'],p:2},
 {n:'Find out why there is no reception',say:'geen ontvangst, werkt niet, no signal, dropout, storing, bias',steps:['Check that the receiver or splitter gives 10 to 15 V DC on the antenna connector.','Check that the antenna and the receiver are for the same band.','Check the cable for sharp bends and kinks.','Check that nothing stands between the antenna and the transmitter.'],c:['bnc','plate'],p:[1,2]},
 {n:'Choose a cable',say:'coax, kabel, RG-8U, 50 ohm, BNC, welke kabel',steps:['Use 50 Ω coax with low loss, such as RG-8U.','Above 1000 MHz, take Shure’s low-loss cables with a Z in the name.'],c:['bnc'],p:1},
 {n:'Mount it on a microphone stand',say:'statief, microfoonstandaard, monteren, stand, mount',steps:['Screw the mount onto the stand.','Turn the antenna to the area you want to cover.'],c:['clip'],p:1}],
 modelNote:'The 3D model follows Shure’s photos, scaled to the size in the guide, and the drawing on page 1.',
 unsure:['The depth of the box and the mount is estimated. The guide gives 36 mm for everything together.','The back is not in any picture, so it is plain apart from the raised lines.'],
 gaps:['The guide does not say which color the overload light has, so it stays off on the model.','The UA874V for 174 to 216 MHz is much bigger and has its own guide. It is not on this page.','Shure’s logo is left off on purpose.']})}
