/* Panasonic AK-HCU250, 3D model. ver 'taj' (AK-HCU250PJ/EJ, Tajimi camera connector) or 'lemo' (PSJ/ESJ).
   Front: pixels of a 220 dpi print of the maker's 1:1 drawing (fx, fy). Rear: the same, ax/bx for the left and right half. */
window.HCU250_BUILD=(k,ver)=>{const c=CCU_TOOLS(k),{T,G,put,rect,plate,rb,holed,rc,tx,dk,name,line,scr,PI,HOLE,BLK,WHT,MILK,CH,CASE,IO,PNL}=c;
 /* air slots: left side from the drawing; right side from the drawing of the AK-UCU600, whose pattern the photo of the AK-HCU250 shows too */
 const vents=s=>(s<0?[-150.5,-120.7,-90.6]:[-306,-276,-246,-135,-104.5,-74]).flatMap(z=>[59.2,52.3,45.2,38.3].map(y=>[z,y]));
 const {P,R,F,E,S}=c.chassis({vents});
 const fx=x=>(x-177)/8.661,gx=x=>(x-2113)/8.661,fy=y=>(788-y)/8.661,f=(o,x,y,z=0)=>put(P,o,fx(x),fy(y),z),w=(s,x,y,h=2.5,o)=>f(tx(s,h,o),x,y,.05),ln=(x0,y0,x1,y1)=>line(P,fx(x0),fy(y0),fx(x1),fy(y1)),part=(id,o,p={})=>k.part(id,o,{zoom:6,n:[0,0,1],...p});
 /* print on the bottom edge */
 put(S,dk('CAMERA CONTROL UNIT   AK-HCU250',2.62),fx(1635),4.1,.18);
 /* air inlet with 200 square holes */
 {const hs=[];for(let i=0;i<20;i++)for(let j=0;j<10;j++){const x=gx(940+i*43.32),y=fy(245+j*43.25);hs.push([[x-1.5,y-1.5,.4],[x+1.5,y-1.5,.4],[x+1.5,y+1.5,.4],[x-1.5,y+1.5,.4]])}
  const s=k.shape([[gx(899),9.8],[gx(1808),9.8],[gx(1808),70.6],[gx(899),70.6]]);for(const h of hs)s.holes.push(new T.Path(rc(h,2).map(p=>new T.Vector2(...p))));const g=G([k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),PNL),0,0,.1],[rect(103,59,.05,HOLE),gx(1353.5),40.2,.05]);part('air',put(P,g),{at:[gx(1353.5),40.2,1],zoom:3})}
 /* power */
 part('power',put(P,c.power(),gx(589),fy(528),0));put(P,tx('POWER',2.5),gx(588),fy(359),.05);put(P,rect(.45,3.5,.06,WHT),gx(446),fy(460),0);put(P,k.ring(1.8,1.25,.06,WHT),gx(446),fy(597),0);
 /* intercom socket, lamps */
 part('intercom',f(c.xlrF(c.PIN5),144.5,533),{zoom:6});w('INTERCOM',144,337);
 part('tally',f(c.lamp(10,7.5),359,281.5));w('TALLY',359,232);
 w('ALARM',727,232);part('alarm',f(c.lamp(),727,260));
 w('CABLE',1143,232);ln(1045,231,1090,231);ln(1196,231,1241,231);part('cable',put(P,G([c.lamp(),fx(1083),fy(260)],[c.lamp(),fx(1202),fy(260)])));w('OPEN',1083,290);w('SHORT',1202,290);
 w('OPTICAL',407,513);w('LEVEL',407,540);w('CAM',351,577);w('CCU',356,625.5);part('opt',put(P,G([c.lamp(),fx(407),fy(576)],[c.lamp(),fx(407),fy(625)])));
 /* intercom switches */
 w('INTERCOM',974,337);ln(683,336,894,336);ln(1056,336,1266,336);
 for(const x of [671,948,1113,1277,1658])f(c.guard(),x,420);
 w('PRIV',727,364);w('SYSTEM',733,462);ln(727,381,727,395);part('priv',f(c.tog(-1),727,420));
 w('PROD',892,376);w('ENG',892,462);ln(831,376,845,376);ln(831,376,831,461);ln(791,461,856,461);part('prod',f(c.tog(-1),892,420));
 w('MIC',1058,376);w('ON-',1003,397);w('OFF-',1001,421);w('PTT',996,446);part('mic',f(c.tog(0),1056,420));
 w('PGM',1221,376);w('ON-',1168,405);w('OFF-',1165,437);part('pgm',f(c.tog(-1),1221,420));
 for(const [id,x] of [['inlevel',1056],['pgmlevel',1221]]){part(id,f(c.level(10.5),x,602),{turn:1});w('LEVEL',x+1,536);for(const d of [-28,28])f(k.ring(.5,.28,.05,WHT),x+d,635.5)}
 part('call',f(c.sqb(),810,602),{press:1});w('CALL',810,536);
 part('menu',f(c.sqb(),1385,419),{press:1});w('MENU',1385,354);ln(1385,470,1385,511);
 part('select',f(c.select(9.5),1385,602),{turn:1});w('SELECT',1385,536);
 part('user1',f(c.sqb(),1550,419),{press:1});w('USER 1',1551,354);w('(CHARA)',1550,487);
 part('user2',f(c.sqb(),1550,602),{press:1});w('USER 2',1551,536);w('(LOCK)',1550,670);
 part('slot',f(c.slot(),1602,267));c.card(P,fx(1800),fy(267));

 /* ================= rear ================= */
 const ax=x=>(x-2019)/8.117,bx=x=>(x-19)/8.117,ry=y=>(736-y)/8.117,a=(o,x,y,z=.7)=>put(R,o,ax(x),ry(y),z),b=(o,x,y,z=.7)=>put(R,o,bx(x),ry(y),z),wa=(s,x,y,h=2.5,o)=>a(tx(s,h,o),x,y,.76),wb=(s,x,y,h=2.5,o)=>b(tx(s,h,o),x,y,.76);
 const L=new T.Group;put(R,L,0,0,.7);const nm=(s,x0,x1,y,h,o)=>name(L,s,x0,x1,ry(y),h,o),vl=(x,y0,y1)=>line(L,x,ry(y0),x,ry(y1));
 /* sheets: upper left (sockets), and the rest */
 put(R,plate([[ax(311),ry(455),1],[ax(618),ry(455),.5],[ax(632),ry(478),1],[ax(670),ry(478),1],[ax(684),ry(455),.5],[ax(999),ry(455),.5],[ax(1013),ry(478),1],[ax(1051),ry(478),1],[ax(1065),ry(455),.5],[ax(1315),ry(455),.5],[ax(1329),ry(478),1],[ax(1367),ry(478),1],[ax(1381),ry(455),.5],[ax(1810),ry(455),.5],[ax(1824),ry(478),1],[ax(1862),ry(478),1],[ax(1876),ry(455),.5],[bx(231),ry(455),.6],[bx(231),ry(66),.6],[ax(311),ry(66),.6]],.6,IO,.05),0,0,.05);
 for(const y of [125,247,369]){a(k.cyl(3.6,.7,CASE),344,y,.05);a(scr(2.7,1.4),344,y)}a(rect(4.2,6.6,.7,CASE),326,125,.05);a(rect(4.2,6.6,.7,CASE),326,369,.05);
 const LB=[[ax(655),ry(709),.6],[bx(1575),ry(709),1],[bx(1575),ry(640),4.5],[bx(1612),ry(598),1],[bx(1728),ry(598),1],[bx(1728),ry(66),.8],[bx(235),ry(66),.8],[bx(235),ry(461),.6],[ax(690),ry(461),1],[ax(655),ry(486),2]];put(R,plate(LB,.5,PNL,.05),0,0,.03);
 for(const x of [650,1032,1348,1843]){a(k.cyl(4,.75,CASE),x,446,.05);a(scr(2.8,1.4),x,446,.8)}for(const y of [125,369]){b(k.cyl(3.9,.7,CASE),181,y,.05);b(scr(2.8,1.4),181,y)}
 for(const y of [208,464]){b(rect(7.4,7,.6,CASE),1701,y,.03);b(scr(2.6,1.2),1690,y,.6)}
 put(R,plate([[ax(452),ry(709),1],[ax(647),ry(709),1],[ax(647),ry(512),1],[ax(618),ry(512)],[ax(618),ry(495),1],[ax(480),ry(495),1],[ax(480),ry(512)],[ax(452),ry(512),1]],.9,CASE,.1),0,0,.02);a(scr(2.9,1.3),549,660,.9);
 /* names */
 nm('LAN',ax(451),ax(627),257.5);nm('HD SDI PROMPT',ax(633),ax(887),257.5);nm('HD TRUNK',ax(893),ax(1017),257.5,3.8,{h:2.1});nm('',ax(1023),ax(1277),257.5);put(L,dk('RET1',2.4),ax(1084),ry(257.5),.16);put(L,dk('RET2',2.4),ax(1214),ry(257.5),.16);nm('HD SDI OUT',ax(1283),ax(1766),257.5);
 nm('',ax(1801),ax(1945),100,7.4);put(L,dk('ANALOG',2.4),ax(1873),ry(87),.16);put(L,dk('PROMPT',2.4),ax(1873),ry(114.5),.16);nm('REF',ax(1952),bx(145),85,3.8,{at:bx(22)});
 for(const [x,y0,y1] of [[452,273,422],[630,273,411],[890,273,294],[890,348,422],[1019,273,411],[1279,273,422],[1802,130,236],[1802,307,422],[1949,130,236],[1949,307,422],[1349,491,636],[1843,491,636]])vl(ax(x),y0,y1);vl(bx(144),100,422);vl(bx(40),491,636);
 for(const [s,x] of [['IN',695],['OUT',825],['OUT',955],['IN',1085],['IN',1214],['1',1343],['2',1474],['3',1604],['PM',1734]])wa(s,x,296);
 {const g=new T.Group;a(g,759,403,.76);g.add(rect(5.6,.22,.05,WHT));put(g,k.ext(k.shape([[-1,-1.1],[1.2,0],[-1,1.1]]),.06,IO,0),0,0,.02);for(const [p,q] of [[[-1,-1.1],[1.2,0]],[[1.2,0],[-1,1.1]],[[-1,1.1],[-1,-1.1]]]){const d=Math.hypot(q[0]-p[0],q[1]-p[1]),r=rect(d,.22,.09,WHT);r.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);put(g,r,(p[0]+q[0])/2,(p[1]+q[1])/2,0)}}
 for(const x of [760,890,1150,1409,1668])a(scr(2,1.6),x,322);
 /* sockets */
 const conn=(id,...l)=>{const g=new T.Group;R.add(g);for(const [o,x,y] of l)put(g,o,x,ry(y),.7);const m=l.reduce((s,q)=>s+q[1],0)/l.length,n=l.reduce((s,q)=>s+ry(q[2]),0)/l.length;part(id,g,{at:[m,n,6],zoom:l.length>2?4.2:6})};
 conn('lan',[c.lan(),ax(541),338]);conn('prompt',[c.sdi(),ax(695),354],[c.sdi(),ax(825),354]);conn('trunk',[c.sdi(),ax(955),354]);conn('ret',[c.sdi(),ax(1085),354],[c.sdi(),ax(1214),354]);conn('sdi',...[1344,1474,1604].map(x=>[c.sdi(),ax(x),354]));conn('pm',[c.sdi(),ax(1733),354]);
 conn('aprompt',[c.iso(),ax(1876),202],[c.iso(),ax(1876),340]);conn('ref',[c.iso(),bx(23),202],[c.iso(),bx(23),340]);
 a(scr(3.1,1.6),1803,271);a(scr(3.1,1.6),1949,271);wa('75Ω AUTO',1873,271,1.7);line(R,ax(1911),ry(254),ax(1911),ry(289),.76,.2);wb('75Ω',93,250);wb('AUTO',84,277);line(R,bx(128),ry(235),bx(128),ry(288),.76,.3);b(k.ext(k.shape([[-1.1,1],[1.1,1],[0,-1.4]].reverse()),.05,WHT,0),128,282,.76);
 /* lower row */
 nm('COMMUNICATION',ax(1348),ax(1840),651.5);nm('ROP',ax(1846),bx(41),651.5,3.8,{at:ax(1941)});conn('comm',[c.dsub(25),ax(1595),557]);conn('rop',[c.rop(),ax(1941),557]);
 nm('MIC 1',bx(252),bx(476),155.5,3.8,{at:bx(293)});nm('MIC 2',bx(252),bx(480),423.5,3.8,{at:bx(293)});nm('CAMERA',bx(482),bx(851),155.5);for(const [x,y0,y1] of [[254,171,398],[478,171,398],[254,439,666],[478,439,666],[849,171,666]])vl(bx(x),y0,y1);
 conn('mic1',[c.xlrM(c.PIN3),bx(370),290]);conn('mic2',[c.xlrM(c.PIN3),bx(370),558]);
 conn('camera',[ver=='lemo'?c.lemo():c.taj(),bx(664),369]);b(k.ring(3.4,1.2,.4,CASE),664,585,.6);b(scr(2.6,1.2),664,585,.6);
 conn('fan',[c.fan(),bx(1110),370]);
 nm('AC IN ~',bx(1376),bx(1600),118.5);conn('ac',[c.mains(),bx(1487),330]);b(scr(2.9,1.6),1487,614);
 wb('SIGNAL GND',1625,533);line(R,bx(1625),ry(552),bx(1625),ry(574),.76,.3);line(R,bx(1609),ry(574),bx(1643),ry(574),.76,.3);for(const x of [1604,1620,1636]){const q=rect(.28,2.4,.06,WHT);q.rotation.z=-.42;b(q,x,583,.76)}
 {const g=G([scr(3.6,2.4)],[k.ring(4.2,3.2,.5,CH)]);part('gnd',b(g,1625,650,.1))}
 /* optional 4K kit: four more sockets, places from the maker's photo of the rear */
 {const g=new T.Group;R.add(g);const X=[1344,1474,1604,1733].map(ax),y=ry(176);X.forEach((x,i)=>{put(g,c.sdi(i<2),x,y,.7);put(g,tx(i+1+'',2.5),x,y+7.2,.76)});for(const x of [1409,1668])put(g,scr(2,1.6),ax(x),y+4,.7);name(g,'UHD/HD SDI OUT',ax(1283),ax(1766),y+12,3.8);g.children.at(-2).position.z+=.7;g.children.at(-1).position.z+=.7;for(const o of [ax(1279)])line(g,o,y+10,o,y-8,.72);part('uhd',g,{at:[ax(1539),y,6],zoom:4.2});k.extra('kit',g)}
 /* feet and brackets */
 part('feet',F,{at:[160,-4,-40],n:[0,0,1],zoom:8});k.extra('rack',F,true);part('rack',E,{at:[226,44,0],n:[0,0,1],zoom:9});k.extra('rack',E)};
window.HCU250_VIEWS={hero:{n:'Overview',az:-26,el:18,d:21,t:[0,-.1,0]},front:{n:'Front',az:0,el:2,d:19,t:[0,0,5.5]},left:{n:'Power and air',az:0,el:3,d:8.5,t:[-3.3,0,5.5]},ctl:{n:'Controls',az:0,el:4,d:7.6,t:[3.1,0,5.5]},rear:{n:'Rear',az:180,el:3,d:19,t:[0,0,-5.5]},io:{n:'Video sockets',az:180,el:4,d:8,t:[2.6,.1,-5.5]},pwr:{n:'Camera, sound, mains',az:180,el:4,d:8,t:[-3.2,0,-5.5]},top:{n:'From above',az:0,el:65,d:19,t:[0,0,0]}};
