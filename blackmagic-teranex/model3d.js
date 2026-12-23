/* 3D models of Teranex AV, Express, 2D and 3D.
   2D and 3D: front and rear measured in the vector drawings on page 119 of the manual, colours and side from Blackmagic's pictures at a dealer.
   Scale: 11 units = 482.6 mm. Positions are pixels of Blackmagic's size drawings (1324 px = 482.6 mm). */
const TX_COL={b:'#1a78e0',w:'#f4f8fa',r:'#ff3a30',n:'#1fa548'};
window.TX_BUILD=id=>k=>{
 const s=11/1324,b=BM(k,s),av=id=='av',old=/d$/.test(id),d3=id=='3d',W=1324,H=121,P=b.map(0,0,W,H),T=k.T,root=k.group(null,0,0,0),keys={},grey='#40474a',cs='#3d4244',
 DP=av?251:id=='2d'?399:d3?537:257,zF=DP/2*s;/* depth of the case; the front plate, dome and knob stand in front of it */
 const F=k.group(k.face(root,'left',0,0,0),0,0,zF+12*s),R=k.group(k.face(root,'right',0,0,0),0,0,zF);
 const at=(f,o,x,y,i,z,p={})=>{b.put(f,o,P(x,y),z||0);if(i)k.part(i,o,{zoom:4.4,...p})};
 k.put(root,k.box((d3?1245:old?1192:1168)*s,(H-3)*s,DP*s,b.body(old?'#34393b':cs)),0,0,0);b.rack(F,P,W,H,[17,105],'#384043',{d:11,z:-11});{const q=k.group(F,0,0,8*s);b.dome(q,P,69,1255,H-.5,7,10,grey)}const f=k.group(F,0,0,8*s);
 /* front keys */
 const kh=t=>/\n/.test(t)?7:t.length>5?6.4:7.4,lab=t=>t.replace('PRE ','').replace('VIDEO ','').replace(/ /g,'\n');
 for(const [t,x,y,i] of TX_KEYS(id)){const g=b.tile(35.6,26,t=='POWER'?' ':lab(t),{c:'#5a6467',h:kh(lab(t)),d:5});if(t=='POWER'){const r=new T.RingGeometry(4.6*s,6*s,28,1,Math.PI*.68,Math.PI*1.64),m=new T.MeshBasicMaterial({color:'#15181a'}),q=k.mesh(r,m);k.put(g,q,0,-.5*s,6.8*s);k.put(g,k.mesh(new T.PlaneGeometry(1.5*s,7*s),m),0,4*s,6.8*s)}keys[t]=g;at(f,g,x,y,i,-1,{press:1})}
 for(const [x,y] of old?[[302,94]]:av?[]:[[164,94],[212,61],[212,94]])at(f,b.tile(35.6,26,' ',{c:'#5a6467',d:5}),x,y,null,-1);
 k.screens.push(st=>{const l=st?.lit||{};for(const t in keys)keys[t].userData.lit(TX_COL[l[t]])});
 const cap=(t,x,a,e)=>{b.text(f,t,P(x,8.6),6.2,{w:500});if(a){const w=t.length*3.6/2+5;b.line(f,P,[[a,13],[a,9],[x-w,9]],'#aab1b2',.9);b.line(f,P,[[x+w,9],[e,9],[e,13]],'#aab1b2',.9)}};
 cap('VIDEO',164);cap('AUDIO',212);cap('FORMAT',281,243,319);cap('FRAME',351);cap('RATE',420,382,458);cap('ASPECT',511.5,473,550);cap('MENU',873);cap('VIDEO',943,905,981);cap('PRESETS',1034,996,1072);cap('AUDIO STATUS',1132);b.text(f,'SYSTEM STATUS',P(1132,79.6),6.2,{w:500});
 if(!old)b.text(f,'12G SDI',P(35,61),10.5,{w:700,c:'#e0a030',z:-1});
 [['L',577],['R',775]].forEach(([q,x])=>[24,48.5,73,97.5].forEach((y,i)=>{const g=k.group(null,0,0,0);k.scene.remove(g);g.add(k.rbox(28.6*s,11.6*s,1.4*s,5.7*s,b.body('#14181a'),.2*s));k.put(g,k.rbox(26*s,9*s,5*s,4.4*s,k.mat('#6a7477',{roughness:.4,envMapIntensity:.35}),1.2*s),0,0,.6*s);at(f,g,x,y,'soft',-1,{press:1})}));
 at(f,b.display(129.5,98.5,(c,a,z,st)=>TX_LCD(c,a,z,st?.lcd||{kind:'home',title:'Output 1080i59.94',tc:old?'':'01:24:30:13',meters:av})),676,61,'lcd',-1);
 {const g=new T.Group,tr=new T.Group;g.add(k.mesh(b.lathe([[24.5,0],[24.5,2],[23.6,2.6],[21,2.6]],56),b.body('#0a0b0c')));tr.add(k.mesh(b.lathe([[21.4,.6],[21.4,17],[21,18.6],[20,19],[18.6,18.6],[17,18],[0,17.4]],64),b.body('#202425',{roughness:.55})));g.add(tr);at(f,g,821,61,'knob',av?-8:-1,{turn:1})}
 /* lightning sign of Thunderbolt */const bolt=(h,c)=>k.mesh(new T.ShapeGeometry(k.shape([[.12,.5],[.32,.5],[.12,.14],[.3,.14],[-.24,-.42],[-.2,-.2],[-.32,-.5],[-.02,-.42],[-.14,-.36],[-.04,.02],[-.24,.02]].map(p=>p.map(v=>v*h*s)))),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));
 const led=(x,y,t,on,i)=>{const g=k.group(null,0,0,0);k.scene.remove(g);g.add(k.rbox(17*s,8*s,.8*s,1.6*s,on?new T.MeshBasicMaterial({color:'#f6f8f8'}):b.body('#2c3234'),.2*s));if(t=='TB')k.put(g,bolt(6.5,'#141718'),0,0,1.1*s);else if(t)k.put(g,k.text(t,{h:5.4*s,color:on?'#15181a':'#141718',w:700}),0,0,1.1*s);at(f,g,x,y,i,-.2,{zoom:3.4})};
 for(let i=0;i<16;i++)led([1099,1121,1143,1165][i%4],[19,33,47,60.6][i/4|0],''+(i+1),i<(old?2:8),'ledsa');(old?[['VID',1],['REF',1],['PS1',1],['PS2',0],['TC',0],['CC',1],['<-->',0],['TB',0]]:[['VID',1],['REF',1],['PS',1],['',0],['TC',0],['CC',1],['<-->',0],['',0]]).forEach(([t,on],i)=>led([1099,1121,1143,1165][i%4],i<4?89:102.5,t,on,'ledss'));
 /* rear, seen from behind */
 k.put(R,k.box((d3?1245:old?1192:1168)*s,(H-4)*s,1.6*s,b.body(old?'#454c4c':'#4a4f51')),0,0,0);const r=k.group(R,0,0,1*s),C=b.io(1324/482.6),t=(a,x,y,h=5.6)=>b.text(r,a,P(x,y),h),one=(i,l,z)=>{const g=b.bncs(l.map(a=>P(...a)));r.add(g);k.part(i,g,{zoom:z||4})},tb='#c9cdcd';
 b.line(r,P,old?[[d3?42:68,3],[d3?1283:1259,3]]:[[80,3],[1244,3]],'#141617',2);
 if(!old)at(r,b.iecf(84,94),132.5,60,'power',0,{zoom:3.8});
 const usbs=(x,y)=>{const g=P(x,y),m=new T.MeshBasicMaterial({color:'#e4e8e8'}),L=(...p)=>b.line(r,(X,Y)=>[g[0]+X*s,g[1]+Y*s],p,'#e4e8e8',1);L([-8,0],[9,0]);L([-4,0],[-1,3.6],[4,3.6]);L([-1,0],[2,-3.6],[6,-3.6]);const d=k.mesh(new T.CircleGeometry(2*s,16),m);k.put(r,d,g[0]-8*s,g[1],.5*s);const e=d.clone();e.scale.setScalar(.75);r.add(e);e.position.x=g[0]+5*s;e.position.y=g[1]+3.6*s};
 const bncp=(i,l)=>{const g=b.bncp(l.map(a=>P(...a)));r.add(g);k.part(i,g,{zoom:4})},tbp=(x,y)=>{at(r,b.tbolt(),x,y,'tb',0,{zoom:3});at(r,bolt(12,'#e4e8e8'),x,y+21,null,.6)};
 if(id=='2d'){
  at(r,b.iecf(86,96),125,64.5,'power',0,{zoom:3.8});at(r,b.dsub(80,'p3',47.5),225,81,'aux',0,{zoom:3.6});t('AUX POWER',225,59);t('GND',204,108.5);t('+12V',225,108.5);t('GND',245.5,108.5);
  at(r,C.rca('#e9ecec'),304.5,43.7,'rca',0,{zoom:3.2});at(r,C.rca('#c01f26'),304.5,83.5,'rca',0,{zoom:3.2});t('L',327,46);t('R',327,86);t('STEREO IN',305,108.5);
  at(r,b.dsub(112,'f25',68,28),415,30.5,'aana',0,{zoom:4});at(r,b.dsub(112,'f25',68,28),415,84,'aaes',0,{zoom:4});t('ANALOG AUDIO IN/OUT',415,55);t('AES/EBU DIGITAL AUDIO IN/OUT',415,108.5);
  bncp('refin',[[575.5,34.5]]);t('REF IN',576,16);bncp('avin',[[640,34.5],[690,34.5],[740,34.5]]);bncp('avout',[[841,34.5],[891,34.5],[941.5,34.5]]);[['Y/NTSC/PAL IN',640],['B-Y IN',689],['R-Y IN',739],['Y/NTSC/PAL OUT',839],['B-Y OUT',888],['R-Y OUT',938.5]].forEach(([a,x])=>t(a,x,16));
  at(r,C.hdmi(),583,91,'hdmiin',0,{zoom:3});t('HDMI IN',583,108.5);at(r,C.hdmi(),945,91,'hdmiout',0,{zoom:3});t('HDMI OUT',945,108.5);
  one('sdiin',[[640,84.5]],3.4);one('loop',[[690,84.5]],3.4);one('sdiout',[[841,84.5],[891,84.5]]);[['IN',640],['LOOP',690],['OUT',838.5],['OUT',888.5]].forEach(([a,x])=>t(a,x,59));b.bracket(r,P,617.5,710.5,114.5,'SD/HD/3G-SDI',{h:5.6});b.bracket(r,P,816,909,114.5,'SD/HD/3G-SDI',{h:5.6});
  tbp(1016.5,85.5);at(r,b.dsub(52,'f9',35.5),1107,83.5,'remote',0,{zoom:3.4});t('REMOTE IN/OUT',1105,108.5);at(r,b.rj45(50,32),1185,86,'eth',0,{zoom:3.4});t('<--->',1185,111.5,7);at(r,C.usbm(),1231.5,95,'usb',0,{zoom:3});usbs(1231.5,111.5);
 }else if(d3){
  for(const x of [100,197.5])at(r,b.iecf(88,98),x,65.5,'power',0,{zoom:3.8});
  at(r,b.dsub(54,'f9',37),297.5,38.5,'dolby',0,{zoom:3.4});t('DOLBY METADATA',296.5,10);at(r,b.dsub(54,'f9',37),402.5,38.5,'remote',0,{zoom:3.4});t('REMOTE IN/OUT',402.5,10);
  at(r,C.usbm(),263.5,97,'usb',0,{zoom:3});usbs(262.5,112);at(r,b.rj45(53,34),310,85.5,'eth',0,{zoom:3.4});t('<--->',309.5,112,7);tbp(357.5,85);
  at(r,C.hdmi(),409.5,92.5,'hdmiin',0,{zoom:3});at(r,C.hdmi(),472.5,92.5,'hdmiout',0,{zoom:3});t('IN',409,75);t('OUT',472,75);b.bracket(r,P,384.5,495.5,116,'HDMI',{h:5.6});
  bncp('refin',[[476.5,33.3]]);const X=[528.5,580.5,632.5,684.5,736.5,789];bncp('avin',X.slice(0,3).map(x=>[x,33.3]));bncp('avout',X.slice(3).map(x=>[x,33.3]));[['REF IN',476],['Y/NTSC/PAL IN',528.5],['B-Y IN',581],['R-Y IN',633],['Y/NTSC/PAL OUT',684.5],['B-Y OUT',736],['R-Y OUT',787.5]].forEach(([a,x])=>t(a,x,10,5));
  one('sdiin',[X[0],X[1]].map(x=>[x,86]));one('loop',[X[2],X[3]].map(x=>[x,86]));one('sdiout',[X[4],X[5]].map(x=>[x,86]));['IN A','IN B','LOOP A','LOOP B','OUT A','OUT B'].forEach((a,i)=>t(a,X[i],56));b.bracket(r,P,507,810,116,'SD/HD/3G-SDI',{h:5.6});
  at(r,C.rca('#e9ecec'),836,42.5,'rca',0,{zoom:3.2});at(r,C.rca('#c01f26'),836,83.5,'rca',0,{zoom:3.2});t('L',857,42.5);t('R',857,84);t('STEREO IN',836,10);
  [['xlrf',903.5,'ltc','TIMECODE IN'],['xlrm',970.5,'ltc','TIMECODE OUT'],['xlrf',1038,'xin','AUDIO IN 1'],['xlrf',1105,'xin','AUDIO IN 2'],['xlrm',1172.5,'xout','AUDIO OUT 1'],['xlrm',1239.5,'xout','AUDIO OUT 2']].forEach(([c,x,i,a])=>{at(r,C[c](),x,65.5,i,0,{zoom:4});t(a,x,10)});
 }else if(av){
  t('USB',206,30);at(r,C.usbc(),206,40.5,'usb',0,{zoom:3});at(r,b.rj45(50,32),206,82,'eth',0,{zoom:3.4});t('ETHERNET',206,110.5);t('REF OUT',262,9.4);one('refout',[[262,33.5]],3.4);one('refin',[[262,85.5]],3.4);t('REF IN',262,111);
  for(const [x,n] of [[323,'CH 1'],[386.5,'CH 2']]){at(r,C.xlrf(),x,64,'xlr',0,{zoom:4});t(n,x,103.5)}b.bracket(r,P,293.5,417,112.5,'AUDIO IN',{h:5.6});
  at(r,C.rca('#e9ecec'),445.5,42.5,'rca',0,{zoom:3.2});at(r,C.rca('#c01f26'),445.5,80.5,'rca',0,{zoom:3.2});t('L',467,42.5);t('R',467,80.5);t('STEREO IN',446,103.5);
  for(const [x,n,i] of [[500.5,'HDMI IN','hdmiin'],[598,'HDMI LOOP','hdmiloop'],[751,'HDMI OUT','hdmiout']]){at(r,C.hdmi(),x,34.5,i,0,{zoom:3});t(n,x,20.5)}
  const y=86.5;one('sdiin',[[500,y],[549,y]]);one('loop',[[597.5,y],[646.5,y]]);one('sdiout',[[751.5,y],[802.5,y]]);one('quad',[[851,33.5],[901,33.5],[851,y],[901,y]]);
  [['IN A',500],['IN B',549],['LOOP A',597.5],['LOOP B',646.5],['OUT A',753],['OUT B',802.5],['CH C',837],['CH D',886]].forEach(([a,x])=>t(a,x,62.5));t('CH A',837,9.4);t('CH B',886,9.4);t('OPTICAL',699,55.6);t('OUT/IN',699,62.5);at(r,C.sfp(),699,83.5,'sfp',0,{zoom:3});
  b.bracket(r,P,479,825,112,'SD/HD/3G/6G/12G-SDI',{h:5.6,at:646.5});b.bracket(r,P,829.5,923,112,'QUAD 3G-SDI OUT',{h:5.6});
 }else{
  at(r,C.usbm(),206.5,93.5,'usb',0,{zoom:3});at(r,b.rj45(51,32),261,83.5,'eth',0,{zoom:3.4});t('<--->',261,107.5,7);
  /* USB sign */{const g=P(206,108),q=(x1,y1,x2,y2)=>b.line(r,(x,y)=>[g[0]+x*s,g[1]+y*s],[[x1,y1],[x2,y2]],'#e4e8e8',1);q(-8,0,9,0);for(let i=0;i<4;i++){const q1=k.mesh(new T.PlaneGeometry(1.5*s,1.1*s),new T.MeshBasicMaterial({color:'#e4e8e8'}));k.put(r,q1,g[0]+(-4+i*1.2)*s,g[1]+(i)*1*s,.5*s);const q2=q1.clone();r.add(q2);q2.position.x=g[0]+(-1+i*1.2)*s;q2.position.y=g[1]-i*s}q(0,3.6,4,3.6);q(2.6,-3.6,6,-3.6);const d=k.mesh(new T.CircleGeometry(2*s,16),new T.MeshBasicMaterial({color:'#e4e8e8'}));k.put(r,d,g[0]-8*s,g[1],.5*s);const d2=d.clone();d2.scale.setScalar(.75);r.add(d2);d2.position.x=g[0]+5*s;d2.position.y=g[1]+3.6*s}
  const y=81.5;[['refin',329,'REF IN'],['ina',378,'IN A','12G-SDI'],['inb',427,'IN B','6G-SDI'],['loopa',475.5,'LOOP A','12G-SDI'],['loopb',524.5,'LOOP B','6G-SDI'],['outa',573.5,'OUT A','12G-SDI'],['outb',622.5,'OUT B','6G-SDI']].forEach(([i,x,a,c])=>{one(i,[[x,y]],3.4);t(c||a,x,56);if(c)t(a,x,49)});
  t('OUT/IN',686,62);at(r,C.sfp(),686,84,'sfp',0,{zoom:3});t('OPTICAL',686,108.5)}
 /* sides */
 const round=(g,pts,q)=>{const m=b.merge(pts.map(([x,y])=>[new T.CircleGeometry(q*s,12),x,y,0]),b.black());m.castShadow=false;m.position.z=.4*s;g.add(m)};
 for(const side of ['front','rear']){const q=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,(d3?622.5:old?596:584)*s),x0=av?27:39,X=x=>(DP/2+x0-x)*s*q,Y=y=>(H/2-y)*s,A=(o,x,y,z)=>b.put(g,o,[X(x),Y(y)],z),pts=[];
  if(av){for(let j=0;j<11;j++)for(let i=0;i<10-j%2;i++)pts.push([X(87.5+j%2*5.35+i*10.7),Y(12.7+j*9.27)]);round(g,pts,4.1);A(b.screw(8.5,1),46,94.5,.4);
   const e=q>0?1:1,sh=new T.Shape,o=[[190,3],[330,3],[338,5],[343,13],[343,107],[338,115],[330,117],[190,117]].map(([x,y])=>[X(x),Y(y)]);if(q>0)o.reverse();o.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));
   for(const [a,c] of [[21.7,53.6],[66.5,99]]){const h=new T.Path;[[315,a],[323,a],[323,c],[315,c]].forEach(([x,y],i)=>i?h.lineTo(X(x),Y(y)):h.moveTo(X(x),Y(y)));h.closePath();sh.holes.push(h)}
   k.put(g,k.ext(sh,6*s,b.body('#384143'),.8*s),0,0,8*s);k.put(g,k.box(89*s,113*s,8*s,b.body('#2b3234')),X(234),0,4*s);const m=k.part('brk',k.group(g,0,0,0),{zoom:5});for(const y of [30,90])A(b.screw(11.5,0,'#2e2a2a'),218,y,14.8);b.line(g,(x,y)=>[X(x),Y(y)],[[312.5,14],[333,14],[333,105],[312.5,105],[312.5,14]],'#262b2d',1.6);g.children[g.children.length-1].position.z=14.6*s}
  else if(old){for(let j=0;j<5;j++)for(let i=0;i<25-j%2;i++)pts.push([X(x0+10+j%2*4.1+i*8.2),Y(28+j*7.1)]);round(g,pts,2.9);A(b.screw(8.5,1),x0+DP-54,95,.4)}
  else{for(let j=0;j<11;j++)for(let i=0;i<20-j%2;i++)pts.push([X(92+j%2*4.1+i*8.2),Y(24.2+j*7.08)]);round(g,pts,2.7);A(b.screw(8.5,1),59,94.4,.4);A(b.screw(8.5,1),270,94.4,.4)}}
 return b};
