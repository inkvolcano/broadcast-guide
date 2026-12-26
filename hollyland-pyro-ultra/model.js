/* Hollyland Pyro Ultra transmitter and receiver, 124.5 x 80 x 34.9 mm (manual, PDF p. 18). Measured from the drawings on PDF p. 7 (0.1791 mm per pixel) and p. 8, colors from product photos. 1 unit = 12 mm. */
function pyroUScreen(tx){return (c,W,H)=>{const q=W/180,ink='#f2f2f2';c.fillStyle='#000';c.fillRect(0,0,W,H);
 const R=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();const a=x*q,b=y*q,w1=w*q,h1=h*q,z=r*q;c.moveTo(a+z,b);c.arcTo(a+w1,b,a+w1,b+h1,z);c.arcTo(a+w1,b+h1,a,b+h1,z);c.arcTo(a,b+h1,a,b,z);c.arcTo(a,b,a+w1,b,z);c.fill()},F=(t,x,y,s,f=ink,b='600',al='center')=>{c.fillStyle=f;c.font=b+' '+s*q+'px Arial,Helvetica,sans-serif';c.textAlign=al;c.textBaseline='alphabetic';c.fillText(t,x*q,y*q)},A=(x,y,r,a,b,w,f)=>{c.strokeStyle=f;c.lineWidth=w*q;c.beginPath();c.arc(x*q,y*q,r*q,a,b);c.stroke()};
 if(!tx){for(const [x,y,w,h] of [[0,0,62,6],[118,0,62,6],[0,354,62,6],[118,354,62,6],[0,0,6,72],[174,0,6,72],[0,288,6,72],[174,288,6,72]])R(x,y,w,h,0,'#c0161c')}
 if(tx){R(14,14,36,36,6,ink);F('4',32,42,28,'#000','700')}else{F('2',18,28,19);[8,16,25,32].forEach((h,i)=>R(16+i*10,46-h*.95,4,h*.95,1,ink))}
 R(68,20,33,24,3,ink);R(103,26,8,12,1,ink);R(74,28,3,9,1,'#000');R(126,16,40,31,5,ink);R(129,19,34,25,3,'#19d15d');R(167,26,3,11,1,ink);
 F('1080P59.94',93,96,28,ink,'400');R(9,112,162,65,8,'#b3121a');F('A',41,160,45,'#fff','800');R(62,143,18,16,2,'#fff');A(71,143,5.5,Math.PI,0,3,'#fff');F('Group',128,160,24,'#fff','500');
 R(9,187,162,71,8,'#fff');F('13',50,239,52,'#000','800');F('AUTO',127,218,22,'#000','400');F('CH',111,239,22,'#000','800');c.fillStyle='#d8151d';c.beginPath();c.arc(161*q,195*q,7*q,0,7);c.fill();F('DFS',89,283,26,ink,'500');
 A(30,326,14,2.4,7.02,3,ink);A(30,326,7.5,2.2,7.2,3,ink);c.fillStyle=ink;c.beginPath();c.moveTo(30*q,324*q);c.lineTo(37*q,345*q);c.lineTo(23*q,345*q);c.fill();
 const h=tx?72:134;R(h,310,36,36,5,ink);F('HD',h+18,337,23,'#000','700');if(!tx){for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){R(Math.min(90+a*21,90+a*10),328+b*20-1.5,11,3,0,ink);R(90+a*20-1.5,Math.min(328+b*21,328+b*10),3,11,0,ink)}c.fillStyle='#e0141c';c.beginPath();c.arc(90*q,322*q,8*q,0,7);c.fill();R(77,331,26,11,4,'#e0141c')}}}
function buildPyroU(k,id){
 const H=HL(k,1/12),T=k.T,m=H.m,S=.1791,tx=id=='tx',root=H.group(null),Pi=Math.PI,X=x=>(x-572.5)*S,Y=y=>(708.5-y)*S,P=a=>H.ccw(a.map(([x,y])=>[X(x),Y(y)]));
 const bd=()=>k.mat('#1f2626',{roughness:.7}),fr=()=>k.mat('#232c2b',{roughness:.75}),dk=()=>k.mat('#141718',{roughness:.75}),lt=()=>k.mat('#333b3c',{roughness:.6}),ink='#9aa3a4',col=new T.MeshLambertMaterial({color:new T.Color(tx?'#b81f2a':'#1c8fe0').convertSRGBToLinear()});
 const O=[[408,361],[739,361],[796,418],[796,513],[774,540],[774,878],[796,903],[796,1000],[739,1056],[408,1056],[349,1000],[349,903],[371,878],[371,540],[349,513],[349,418]],o=P(O),
  IN=P([[462,423],[683,423],[742,487],[742,513],[690,560],[690,855],[742,905],[742,930],[683,992],[462,992],[403,930],[403,905],[455,855],[455,560],[403,513],[403,487]]);
 root.add(H.loft([[-10,H.inset(o,1.2)],[-9,o],[8.8,o],[10,H.inset(o,1.2)]],bd())[0]);root.add(H.loft([[9.6,H.inset(o,1.4)],[10.8,H.inset(o,1.8)],[15.2,IN]],fr())[0]);
 /* ---- front */
 {const f=H.group(root,0,0,15);const c=P([[486,424],[659,424],[655,560],[655,860],[659,991],[486,991],[490,860],[490,560]]);H.put(f,H.plate(c,1.1,fr(),.5),0,0,0);
  for(const [a,b] of [[453,607],[812,938]])H.put(f,H.box(2.3,(b-a)*S,.1,1.1,'#050606',.02),0,Y((a+b)/2),1.08);H.put(f,H.ring(14.5,13,.5,dk()),0,Y(708.5),1);H.put(f,H.cyl(13,.15,'#0b0d0d'),0,Y(708.5),1);for(let i=0;i<3;i++){const w=Pi/2+i*2*Pi/3,b=H.box(2.4,1.6,.4,.2,dk(),.05);b.position.set(m(12.4*Math.cos(w)),m(12.4*Math.sin(w)),m(1.1));b.rotation.z=w+Pi/2;f.add(b)}
  for(const [x,y] of [[410,422],[734,422],[410,994],[734,994]]){const g=H.group(root,X(x),Y(y),12.3);g.rotation.y=x<572?-.32:.32;g.rotation.x=y<700?-.32:.32;g.add(H.ring(3.1,2.4,.7,dk()));g.add(H.cyl(2.4,.35,lt()))}
  const b=H.group(root,0,0,11.2),t=P([[476,370],[670,370],[642,408],[504,408]]);b.add(H.plate(t,2.2,col,.3));H.put(b,H.text('4K',4,'#f3f3f3',{w:700}),X(546),Y(388.5),2.25);H.put(b,H.box(10.5,4.4,.06,.3,'#f0f0f0',.01),X(596),Y(388.5),2.2);H.put(b,H.text('UHD',3.6,tx?'#a81c26':'#1a7fc8',{w:700}),X(596),Y(388.5),2.3);k.part('badge',b,{zoom:7,n:[0,0,1]});
  H.put(f,H.plate(P([[487,991],[515,962],[630,962],[658,991]]),.8,lt(),.2),0,0,.9)}
 /* ---- left side: display, joystick, power, DC */
 {const f=H.face(root,'front',X(371)-.02,0,0),x=p=>(p-1028)*S,s=H.group(f,x(1026.5),Y(618));s.add(H.box(14.2,25,.35,1.4,'#050606',.1));H.put(s,k.screen(m(11.6),m(23.2),360,pyroUScreen(tx)),0,0,.4);k.part('lcd',s,{zoom:6,n:[0,0,1]});
  const j=H.group(f,x(1026.5),Y(756.5));j.add(H.box(12,12,.3,2,dk(),.1));const kn=H.group(j,0,0,.2);kn.add(H.box(6.4,6.4,2.2,1.6,lt(),.6));for(let i=0;i<5;i++)H.put(kn,H.box(5.2,.45,.3,.1,'#0a0c0c',.05),0,(i-2)*1.05,2.15);k.part('joy',j,{press:.03,zoom:5,n:[0,0,1]});
  const p=H.group(f,x(1027),Y(838.5));p.add(H.box(11.8,7.7,.25,1,'#080a0a',.06));const pb=H.group(p,0,0,.2);pb.add(H.box(10,5.9,1.1,.7,lt(),.3));H.put(pb,H.ring(1.25,.95,.05,'#e8eaea'),0,-.15,1.1);H.put(pb,H.box(.8,1.1,.06,.05,lt(),.01),0,.95,1.1);H.put(pb,H.box(.32,1.6,.06,.05,'#e8eaea',.01),0,.8,1.13);k.part('power',p,{press:.03,zoom:5,n:[0,0,1]});
  H.put(f,H.text(tx?'TX':'RX',5,'#a9b2b3'),x(1028),Y(520),.05);
  const e=H.face(root,'front',X(349)+.9,0,0);e.position.x=m(X(349)-.05);const d=H.group(e,x(1026),Y(950));d.add(H.box(14.4,25,.1,1.6,dk(),.02));d.add(H.ring(8.2,5.8,.5,bd()));d.add(H.cyl(5.8,.12,'#050606'));d.add(H.dcl(4.3,4.6));k.part('dcin',d,{zoom:6,n:[0,0,1]})}
 /* ---- right side: USB-C, HDMI, SDI */
 {const f=H.face(root,'rear',X(774)+.02,0,0),x=p=>(p-119)*S,port=(id,y,t,g,xx=112)=>{const u=H.group(f,x(xx),Y(y));u.add(g);if(t){const l=H.text(t,1.7,ink);l.rotation.z=-Pi/2;H.put(u,l,6.1,0,.05)}k.part(id,u,{zoom:6,n:[0,0,1]})},hd=()=>{const g=new T.Group;g.add(H.box(7.8,17.2,.15,1.4,dk(),.04));const h=H.hdmi(15,5.6);h.rotation.z=Pi/2;H.put(g,h,0,0,.1);return g},u=H.usbc(9.2,3.4);u.rotation.z=Pi/2;
  port('usbc',585,'USB',u,101);if(tx){port('hdmiin',688,'HDMI IN',hd());port('hdmiloop',810,'HDMI LOOP',hd())}else port('hdmiout',810,'HDMI OUT',hd());
  const e=H.face(root,'rear',X(796)+.05,0,0),d=H.group(e,x(120),Y(950));d.add(H.box(14.4,25,.1,1.6,dk(),.02));d.add(H.ring(8.2,6.2,.5,bd()));d.add(H.cyl(6.2,.12,'#050606'));d.add(H.bncG(4.7,6));H.put(d,H.text(tx?'SDI IN':'SDI OUT',1.9,ink),0,-10.6,.15);k.part('sdi',d,{zoom:6,n:[0,0,1]})}
 /* ---- antennas */
 {const s=H.group(root),a=H.group(root),t=H.face(s,'top',0,Y(361),0);for(const x of [497,648]){H.put(t,H.ring(6.4,4.2,.4,dk()),X(x),0,0);H.put(t,H.sma(3.1,5.4),X(x),0,0);const b=H.blade(45,13.5,dk(),lt());H.put(a,b,X(x),Y(361)+.8,0)}
  for(const q of [-1,1]){const e=H.face(s,q<0?'front':'rear',q*(X(796)+.03),Y(408),0);e.add(H.box(14.4,11.4,.12,1.6,dk(),.03));const g=H.group(s,q*(X(796)-2.6),Y(414),0);g.rotation.z=-q*Pi/4;const u=H.group(g);u.rotation.x=-Pi/2;u.add(H.sma(3.1,7.2));const b=H.group(a,q*(X(796)-2.6),Y(414),0);b.rotation.z=-q*Pi/4;H.put(b,H.blade(45,13.5,dk(),lt()),0,2.2,0)}
  k.part('sma',s,{zoom:10,n:[0,1,.4]});k.extra('ant',a);k.part('antenna',a,{zoom:14,n:[0,0,1]})}
 /* ---- bottom */
 {const f=H.face(root,'bottom',0,Y(1056),0),t=H.thread();for(const s of [-1,1]){const v=H.group(f,s*18.4,0);v.add(H.box(17.6,12.8,.2,1.2,dk(),.06));for(let i=0;i<4;i++)H.put(v,H.box(2.6,10.6,.06,.5,'#000000',.01),(i-1.5)*4.1,0,.2);k.part('vent',v,{zoom:9,n:[0,0,1]});H.put(f,H.cyl(1.8,.06,'#080a0a'),s*7.3,0,0)}H.put(f,t,0,0,0);k.part('t1',t,{zoom:6,n:[0,0,1]})}
 /* ---- back */
 const B=H.group(root,0,0,-10);B.rotation.y=Pi;
 const screw=(p,x,y,z,r=2.4)=>{const g=H.group(p,x,y,z);g.add(H.ring(r*1.4,r,.35,dk()));g.add(H.cyl(r,.5,k.mat('#4a4f50',{metalness:.6,roughness:.4})));H.put(g,H.cyl(r*.5,.05,'#000000',{seg:6}),0,0,.5)};
 {const mir=o.map(([x,y])=>[x,y]),pl=H.ccw([[1576,423],[1800,423],[1858,480],[1858,520],[1838,550],[1838,860],[1858,900],[1858,940],[1810,992],[1568,992],[1520,940],[1520,900],[1540,860],[1540,550],[1520,520],[1520,480]].map(([x,y])=>[(x-1689)*S,Y(y)]));B.add(H.loft([[-.4,H.inset(mir,1.4)],[.6,H.inset(mir,1.8)],[tx?3.8:4.6,pl]],bd())[0])}
 if(tx){const A=x=>(x-1689)*S,g=H.group(B,0,0,3.6),b=(x0,x1,y0,y1,z,d,mt,r=.6)=>H.put(g,H.box((x1-x0)*S,(y1-y0)*S,d,r,mt,.2),A((x0+x1)/2),Y((y0+y1)/2),z);
  for(const [x,y] of [[1563,396],[1814,396],[1543,1009],[1833,1009]])screw(B,A(x),Y(y),1.4,2.2);
  b(1578,1798,440,905,0,1,dk());for(let i=0;i<9;i++){const x=1580+i*26,mid=i>2&&i<6;b(x,x+13,446,mid?595:848,.8,4,lt(),.6)}b(1641,1737,602,848,.8,3.2,'#17191a',2);for(const x of [1622,1753]){H.put(g,H.ring(3.4,1.6,4.4,lt()),A(x),Y(695),.7);H.put(g,H.cyl(1.6,.1,'#000000'),A(x),Y(695),3.6)}
  for(const s of [0,1]){const w=H.ccw((s?[[1798,503],[1822,508],[1826,560],[1826,880],[1812,945],[1798,945]]:[[1580,503],[1556,508],[1552,560],[1552,880],[1566,945],[1580,945]]).map(([x,y])=>[A(x),Y(y)]));H.put(g,H.plate(w,7.8,bd(),.5),0,0,0);for(const [y0,y1] of [[535,568],[742,772]])b(s?1784:1580,s?1798:1594,y0,y1,6.4,1.3,bd(),.4);b(s?1770:1588,s?1792:1608,864,905,.8,.8,'#0a0c0c',.5);b(s?1777:1595,s?1784:1602,866,903,1.4,2.6,H.gold(),.5)}
  b(1580,1798,908,945,0,6.4,bd());for(let i=0;i<10;i++)b(1570+i*24.6,1587+i*24.6,947,994,0,5.6,lt(),.8);
  const l=H.ccw([[1590,640],[1556,640],[1520,675],[1520,720],[1556,755],[1590,755]].map(([x,y])=>[A(x),Y(y)]));H.put(g,H.plate(l,8.4,bd(),.6),0,0,.2);H.put(g,H.cyl(3.6,3.4,lt()),A(1551),Y(695),8.4);H.put(g,H.box(1.6,10,1.4,.4,'#0a0c0c',.2),A(1586),Y(695),8.2);k.part('batt',g,{zoom:11,n:[0,0,1]})}
 else{const q=.3705,A=x=>(x-970)*q,E=y=>(1382-y)*q,g=H.group(B,0,0,4.2),b=(x0,x1,y0,y1,z,d,mt,r=.6)=>H.put(g,H.box((x1-x0)*q,(y1-y0)*q,d,r,mt,.2),A((x0+x1)/2),E((y0+y1)/2),z),Q=a=>H.ccw(a.map(([x,y])=>[A(x),E(y)]));
  for(const [x,y] of [[909,1231],[1030,1231],[900,1527],[1040,1527]])screw(B,A(x),E(y),1.4,2.2);
  for(let i=0;i<9;i++)b(918+i*12,926+i*12,1245,1270,0,2.6,lt(),.8);b(915,1024,1272,1365,0,6.8,dk());
  for(const p of [[[915,1272],[938,1272],[952,1330],[952,1365],[915,1365]],[[1024,1272],[1001,1272],[987,1330],[987,1365],[1024,1365]]])H.put(g,H.plate(Q(p),5.6,k.mat('#1a1d1e',{roughness:.7}),.5),0,0,6.6);for(const [x,y,z] of [[970,1280,6.8],[927,1356,12.2],[1013,1356,12.2]]){const c=H.group(g,A(x),E(y),z);c.add(H.cyl(2,.5,k.mat('#4a4f50',{metalness:.6,roughness:.4})));for(const w of [0,Pi/2]){const z=H.box(2.6,.6,.05,.1,'#000000',.01);z.rotation.z=w;H.put(c,z,0,0,.5)}}
  {const c=H.plate(Q([[980,1316],[994,1307],[994,1327],[990,1327]]),1.4,'#b9c0c1',.2);H.put(g,c,0,0,6.8)}
  b(936,1004,1362,1484,0,4.4,bd(),1.4);b(946,993,1375,1471,4.4,.3,'#17191a',2);for(const x of [925,1014])screw(g,A(x),E(1476),2.4,1.9);
  b(913,1027,1484,1533,0,16.4,bd(),1);b(917,1023,1487,1506,16.2,.4,dk(),.6);for(const x of [927,1013])H.put(g,H.ring(1.4,1,.1,'#8b9495'),A(x),E(1496),16.6);for(let i=0;i<8;i++)b(917+i*14,926+i*14,1530,1548,0,14,lt(),.8);
  {const l=H.group(B);const p=(x0,x1,y0,y1,z,d,mt)=>H.put(l,H.box((x1-x0)*q,(y1-y0)*q,d,1,mt,.3),A((x0+x1)/2),E((y0+y1)/2),z);p(878,907,1306,1332,2,7,bd());p(844,882,1312,1325,3.2,4.6,lt());p(832,846,1300,1337,2,7.4,dk());k.part('release',l,{zoom:7,n:[1,0,-.6]})}
  {const f=H.face(g,'bottom',0,E(1550),0),t=H.thread();H.put(f,t,0,8.6,.1);k.part('t2',t,{zoom:6,n:[0,0,1]})}k.part('batt',g,{zoom:12,n:[0,0,1]})}
 return root}
