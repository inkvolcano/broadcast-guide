/* Panasonic AK-UCU600, 3D model. ver 'taj' (AK-UCU600PJ/EJ, Tajimi camera connector) or 'lemo' (PSJ/ESJ).
   Front and rear: pixels of an 838 dpi print of the maker's drawing (7.985 pixels to the millimetre). Two prints for each side:
   fx/ax for the left half, gx/bx for the right half; the same height on all four (734 = bottom edge). */
window.UCU600_BUILD=(k,ver)=>{const c=CCU_TOOLS(k),{T,G,put,rect,plate,rb,rc,tx,dk,name,line,scr,HOLE,BLK,WHT,MILK,CH,CASE,IO,PNL,INS}=c,q=7.985;
 const vents=s=>(s<0?[-150.5,-120.7,-90.6]:[-306,-276,-246,-135,-104.5,-74]).flatMap(z=>[59.2,52.3,45.2,38.3].map(y=>[z,y]));
 const {P,R,F,E,S}=c.chassis({vents});
 const fx=x=>(x-1710.5)/q,gx=x=>(x-10.5)/q,Y=y=>((y>860?1594:734)-y)/q,f=(o,x,y,z=0)=>put(P,o,fx(x),Y(y),z),g=(o,x,y,z=0)=>put(P,o,gx(x),Y(y),z),w=(s,x,y,h=2.5,o)=>g(tx(s,h,o),x,y,.05),ln=(x0,y0,x1,y1)=>line(P,gx(x0),Y(y0),gx(x1),Y(y1)),part=(id,o,p={})=>k.part(id,o,{zoom:6,n:[0,0,1],...p});
 put(S,dk('CAMERA CONTROL UNIT   AK-UCU600',2.62),gx(1357),4.1,.18);
 /* air inlet with 200 square holes */
 {const hs=[];for(let i=0;i<20;i++)for(let j=0;j<10;j++){const x=fx(627+i*40),y=Y(233+j*39.9);hs.push([[x-1.5,y-1.5,.4],[x+1.5,y-1.5,.4],[x+1.5,y+1.5,.4],[x-1.5,y+1.5,.4]])}
  const s=k.shape([[fx(589),9.8],[fx(1427),9.8],[fx(1427),70.6],[fx(589),70.6]]);for(const h of hs)s.holes.push(new T.Path(rc(h,2).map(p=>new T.Vector2(...p))));const o=G([k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),PNL),0,0,.1],[rect(103,59,.05,HOLE),fx(1008),40.2,.05]);part('air',put(P,o),{at:[fx(1008),40.2,1],zoom:3})}
 /* power */
 part('power',f(c.power(),303,495));f(tx('POWER',2.5),303,351,.05);f(rect(.45,3.5,.06,WHT),171,431);f(k.ring(1.8,1.25,.06,WHT),171,557);part('plamp',f(k.cyl(1.55,.5,MILK),171,350));
 {const o=G([rb(13.5,11.2,2,.8,BLK,.3)],[rb(8.3,9,4,.5,MILK,.4)]);for(const s of [-1,1])put(o,rb(2.7,11.2,4.6,.8,BLK,.4),s*5.35,0,0);part('campow',f(o,303,265),{press:1});f(tx('CAMERA POWER',2.5),305,205,.05)}
 /* intercom socket, tally, camera number, optical level */
 part('intercom',f(c.xlrF(c.PIN5),1680.5,502));f(tx('INTERCOM',2.5),1680,316,.05);
 w('TALLY',178,1071);part('tally',put(P,G([c.lamp(10,7.5),gx(178.5),Y(1126)],[c.lamp(10,3.6),gx(178.5),Y(1202)],[c.lamp(10,3.6),gx(178.5),Y(1258)])));
 w('CAMERA No.',339,1071);part('camno',g(G([k.frame(17.5,13.4,.7,.6,.8,BLK)],[rb(16.4,12.3,.3,.4,INS,.1)]),339,1138.5));
 w('OPTICAL LEVEL',272,1371);ln(143,1371,172,1371);ln(370,1371,399,1371);w('CAM',171,1398);w('CCU',176,1443);
 {const o=new T.Group;P.add(o);[223,263,303,343,383].forEach((x,i)=>{for(const y of [1398,1443])put(o,c.lamp(),gx(x),Y(y),0);w(i+1+'',x,1421,2.1)});part('opt',o)}
 /* status and cable lamps */
 w('STATUS',628,1080);ln(477,1080,572,1080);ln(685,1080,787,1080);w('CABLE',957,1080);ln(799,1080,909,1080);ln(1006,1080,1103,1080);
 {const a=new T.Group,b=new T.Group;P.add(a,b);[['G/L ON',518],['FAN',628],['ALARM',738],['NORMAL',847],['OPEN',957],['SHORT',1066]].forEach(([s,x],i)=>{put(i<3?a:b,c.lamp(),gx(x),Y(1106),0);w(s,x,1133)});part('status',a);part('cable',b)}
 /* intercom switches */
 w('INTERCOM',747,1186);ln(477,1186,672,1186);ln(821,1186,1017,1186);for(const x of [467,723,875,1026,1379])g(c.guard(),x,1254);
 w('PRIV',518,1201);ln(518,1216,518,1236);w('SYSTEM',524,1291);ln(578,1291,637,1291);ln(613,1276,613,1291);part('priv',g(c.tog(-1),518,1254));part('privl',g(c.lamp(),574,1200));
 w('PROD',671,1212);w('BOTH',614,1254);w('ENG',671,1291);ln(613,1212,628,1212);ln(613,1212,613,1233);part('prod',g(c.tog(0),671,1254));
 w('MIC',823,1212);w('ON',768,1231);w('OFF',766,1254);w('PTT',764,1277);for(const y of [1238,1254])g(rect(1,.5,.06,WHT),792,y);ln(792,1256,792,1272);g(k.ext(k.shape([[-.7,.8],[.7,.8],[0,-1]].reverse()),.05,WHT,0),792,1277,.02);part('mic',g(c.tog(0),823,1254));
 w('PGM',975,1212);w('PGM1',918,1231,2.3);w('OFF',929,1254);w('PGM2',918,1277,2.3);for(const y of [1238,1254,1270])g(rect(1,.5,.06,WHT),1004,y);part('pgm',g(c.tog(0),974,1254));
 for(const [id,x] of [['inlevel',823],['pgmlevel',974]]){part(id,g(c.level(10.5),x,1422),{turn:1});w('LEVEL',x,1360);for(const d of [-26,26])g(k.ring(.5,.28,.05,WHT),x+d,1452)}
 part('call',g(c.sqb(),595,1422),{press:1});w('CALL',595,1360);
 /* menu and USER buttons */
 part('menu',g(c.sqb(),1127,1254),{press:1});w('MENU',1127,1192);ln(1127,1301,1127,1339);part('select',g(c.select(9.5),1127,1422),{turn:1});w('SELECT',1127,1360);
 part('user1',g(c.sqb(),1279,1254),{press:1});w('USER 1',1279,1192);w('(CHARA)',1279,1317);part('user2',g(c.sqb(),1279,1422),{press:1});w('USER 2',1279,1360);w('(LOCK)',1279,1486);
 w('ROP',1430,1192);w('FRONT',1430,1217);w('REAR',1430,1291);ln(1430,1312,1430,1354);part('ropsw',g(c.tog(1),1430,1254));part('ropf',g(G([k.cyl(8.3,.8,CH)],[c.rop(),0,0,.4]),1430,1422));
 part('slot',g(c.slot(),1326.5,1112));c.card(P,gx(1509),Y(1112));

 /* ================= rear ================= */
 const ax=x=>(x-1776)/q,bx=x=>(x-26)/q,a=(o,x,y,z=.7)=>put(R,o,ax(x),Y(y),z),b=(o,x,y,z=.7)=>put(R,o,bx(x),Y(y),z),wa=(s,x,y,h=2.5,o)=>a(tx(s,h,o),x,y,.76),wb=(s,x,y,h=2.5,o)=>b(tx(s,h,o),x,y,.76);
 const L=new T.Group;put(R,L,0,0,.7);const vl=(X,y0,y1,o=L)=>line(o,X,Y(y0),X,Y(y1)),nm=(s,x0,x1,y,h,o,to=L)=>name(to,s,x0,x1,Y(y),h,o);
 /* upper sheet (with tabs for its screws) and the rest */
 const tab=x=>[[ax(x)-5.6,Y(462),.5],[ax(x)-4,Y(485),1],[ax(x)+4,Y(485),1],[ax(x)+5.6,Y(462),.5]];
 put(R,plate([[ax(92),Y(462),.6],...[428,803,1116,1604].flatMap(tab),[bx(236),Y(1323),.6],[bx(236),Y(933),.6],[ax(92),Y(73),.6]],.6,IO,.05),0,0,.05);
 for(const y of [132,252,372]){a(rect(4,7.4,.7,CASE),108,y,.04);a(k.cyl(3.7,.75,CASE),126,y,.05);a(scr(2.7,1.4),126,y)}
 put(R,plate([[ax(92),Y(708),.8],[bx(1557),Y(1568),1],[bx(1557),Y(1508),6],[bx(1605),Y(1461),1],[bx(1710),Y(1461),1],[bx(1710),Y(933),.8],[bx(240),Y(933),.8],[bx(240),Y(1329),.8],[ax(92),Y(468),.8]],.5,PNL,.05),0,0,.03);
 for(const x of [428,803,1116,1604]){a(k.cyl(4,.75,CASE),x,450,.05);a(scr(2.8,1.4),x,450,.8)}for(const y of [993,1233]){b(k.cyl(4,.75,CASE),186,y,.05);b(scr(2.8,1.4),186,y,.8)}
 for(const y of [1074,1328]){b(rect(7.6,7,.6,CASE),1690,y,.03);b(scr(2.6,1.2),1676,y,.6)}
 for(const x of [1564,1708]){a(k.cyl(4,.3,CASE),x,277,.6);a(scr(3.1,1.6),x,277,.8)}
 /* sockets. o = group for the option */
 const conn=(id,l,o={},to=R)=>{const s=new T.Group;to.add(s);for(const [n,X,y] of l)put(s,n,X,Y(y),.7);const m=l.reduce((t,i)=>t+i[1],0)/l.length,n=l.reduce((t,i)=>t+Y(i[2]),0)/l.length;part(id,s,{at:[m,n,6],zoom:l.length>2?4.2:6,...o})};
 const arrow=(x,y,to)=>{const s=put(to,new T.Group,ax(x),Y(y),.76);s.add(rect(5.6,.22,.05,WHT));put(s,k.ext(k.shape([[-1,-1.1],[1.2,0],[-1,1.1]]),.06,IO,0),0,0,.02);for(const [p,e] of [[[-1,-1.1],[1.2,0]],[[1.2,0],[-1,1.1]],[[-1,1.1],[-1,-1.1]]]){const r=rect(Math.hypot(e[0]-p[0],e[1]-p[1]),.22,.09,WHT);r.rotation.z=Math.atan2(e[1]-p[1],e[0]-p[0]);put(s,r,(p[0]+e[0])/2,(p[1]+e[1])/2,0)}};
 const top=(names,labels,lines,screws)=>{const o=new T.Group,n=new T.Group;R.add(o);put(o,n,0,0,.7);for(const [s,x0,x1,h,at] of names)nm(s,ax(x0),ax(x1),94,3.8,{h:h||2.4,...(at?{at:ax(at)}:{})},n);for(const [s,x] of labels)put(o,tx(s,s.length>5?2.35:2.5),ax(x),Y(128),.76);for(const [x,y0,y1] of lines)vl(ax(x),y0,y1,n);for(const x of screws)put(o,scr(2,1.6),ax(x),Y(154),.7);return o};
 /* upper row as delivered */
 const std=top([['VBS',221,661,0,473],['HD SDI PROMPT',667,880],['HD TRUNK/TICO',886,1044,2],['UHD/HS/HD SDI OUT',1051,1561]],[['OUT',345],['PM OUT',474],['RET IN',594],['IN',728],['OUT',847],['OUT',984],['1',1112],['2',1240],['3',1368],['4',1496]],[[222,110,237],[663,180,237],[920,181,237],[1048,110,237]],[408,656,792,920,1168,1295,1432]);
 arrow(792,233,std);const B=(x,d)=>[c.sdi(d),ax(x),186],D={off:1};
 conn('vbs',[B(344),B(472)],{},std);conn('vbsret',[B(600)],{},std);conn('prompt',[B(728),B(856)],{},std);conn('trunkout',[B(984)],{},std);conn('uhd',[B(1112,1),B(1240,1),B(1368),B(1496)],{},std);k.extra('np',std,true);
 /* upper row with the AK-NP600 board: places from the figure on manual page 26 */
 {const mx=x=>(x-1097)/4.449*q+1776;const np=top([['HD SDI PROMPT',mx(231),mx(318),1.95],['HD TRUNK/TICO',mx(323),mx(404),1.75],['UHD/HS/HD SDI OUT',mx(410),mx(690)],['SFP+',mx(693),mx(874)],['LAN2',mx(878),mx(977)]],[['IN',mx(299)],['OUT',mx(370)],['1',mx(442)],['2',mx(513)],['3',mx(584)],['4',mx(656)]],[[mx(231),110,237],[mx(335),181,237],[mx(406),110,237],[mx(691),110,237],[mx(876),110,237]],[335,473,549,620].map(mx));
  const N=(x,d)=>[c.sdi(d),ax(mx(x)),186],cage=()=>{const m=CH,s=G([k.frame(14.4,11.2,2,.7,.4,m)],[rect(13,9.8,.3,HOLE)],[rect(12.8,1,1.4,m),0,-3.9,.2],[rect(4.4,.7,1.6,m),0,-5.2,.4]);for(const x of [-1,1])put(s,rect(3,1.9,.5,m),x*4.8,4,.3);return s};
  conn('npprompt',[N(299)],{},np);conn('nptrunk',[N(370)],{},np);conn('npuhd',[N(442),N(513),N(584),N(656)],{},np);conn('sfp1',[[cage(),ax(mx(743)),182]],{},np);conn('sfp2',[[cage(),ax(mx(834)),182]],{},np);conn('lan2',[[c.lan(),ax(mx(925)),172]],{},np);k.extra('np',np)}
 /* second row */
 nm('LAN TRUNK',ax(221),ax(404),264);nm('',ax(411),ax(1046),264);for(const [s,x] of [['RET1',536],['RET2',728],['RET3',856],['RET4',984]])put(L,dk(s,2.4),ax(x),Y(264),.16);nm('HD SDI OUT',ax(1051),ax(1528),264,3.8,{at:ax(1305)});
 for(const [s,x] of [['IN',472],['OUT',600],['IN',728],['IN',856],['IN',984],['5',1112],['6',1240],['7',1368],['8/PM',1493]])wa(s,x,301);for(const x of [536,792,920,1175,1432])a(scr(2,1.6),x,327);arrow(536,407,R);
 for(const [x,y0,y1] of [[222,279,427],[407,279,414],[1048,279,427],[1564,138,240],[1564,314,427],[1708,138,240],[1708,314,427]])vl(ax(x),y0,y1);vl(bx(150),970,1286);
 const C=x=>[c.sdi(),ax(x),359];conn('lantrunk',[[c.lan(),ax(320),343]]);conn('ret',[472,600,728,856,984].map(C));conn('sdi',[1112,1240,1368].map(C));conn('pm',[C(1496)]);
 nm('',ax(1567),ax(1705),108,7.3);put(L,dk('ANALOG',2.4),ax(1636),Y(95),.16);put(L,dk('PROMPT',2.4),ax(1636),Y(122),.16);nm('REF',ax(1711),bx(151),94,3.8,{at:bx(29)});
 wa('1',1586,155);wa('IN',1690,155);wa('2',1585,397);wa('IN/',1667,416);wa('OUT',1675,441);conn('aprompt',[[c.iso(),ax(1636),209],[c.iso(),ax(1636),345]]);conn('ref',[[c.iso(),bx(30),209],[c.iso(),bx(30),345]]);
 wb('75Ω',99,1115);wb('AUTO',91,1142);line(R,bx(134),Y(1101),bx(134),Y(1150),.76,.3);b(k.ext(k.shape([[-1.1,1],[1.1,1],[0,-1.4]].reverse()),.05,WHT,0),134,1149,.76);
 /* lower row */
 nm('LAN',ax(221),ax(424),651);nm('AUX',ax(429),ax(800),651);nm('TRUNK',ax(806),ax(1114),651);nm('COMMUNICATION',ax(1120),ax(1587),651);nm('ROP',ax(1592),ax(1792),651,3.8,{at:ax(1699)});nm('MSU',bx(48),bx(257),651,3.8,{at:bx(141)});for(const x of [222,426,803,1116,1590,1795])vl(ax(x),493,636);
 conn('lan',[[c.lan(),ax(328),554]]);conn('aux',[[c.dsub(15),ax(615),559]]);conn('trunk',[[c.dsub(9),ax(960),559]]);conn('comm',[[c.dsub(25),ax(1360),559]]);conn('rop',[[c.rop(),ax(1699),559]]);conn('msu',[[c.rop(),bx(141),559]]);
 nm('MIC 1',bx(258),bx(476),1024,3.8,{at:bx(295)});nm('MIC 2',bx(258),bx(481),1283,3.8,{at:bx(295)});nm('CAMERA',bx(483),bx(839),1024);for(const [x,y0,y1] of [[259,1040,1257],[479,1040,1257],[259,1298,1526],[479,1298,1496],[838,1040,1496]])vl(bx(x),y0,y1);
 conn('mic1',[[c.xlrM(c.PIN3),bx(372),1155]]);conn('mic2',[[c.xlrM(c.PIN3),bx(372),1419]]);conn('camera',[[ver=='lemo'?c.lemo():c.taj(),bx(661),1234]]);b(k.ring(3.4,1.2,.4,CASE),661,1446,.6);b(scr(2.6,1.2),661,1446,.6);
 conn('fan',[[c.fan(),bx(1101),1234]]);nm('AC IN ~',bx(1363),bx(1583),986);conn('ac',[[c.mains(),bx(1473),1195]]);b(scr(2.9,1.6),1473,1475);
 wb('SIGNAL GND',1609,1395);line(R,bx(1609),Y(1413),bx(1609),Y(1436),.76,.3);line(R,bx(1594),Y(1436),bx(1626),Y(1436),.76,.3);for(const x of [1589,1604,1619]){const r=rect(.28,2.4,.06,WHT);r.rotation.z=-.42;b(r,x,1445,.76)}
 part('gnd',b(G([scr(3.6,2.4)],[k.ring(4.2,3.2,.5,CH)]),1609,1510,.1));
 part('feet',F,{at:[160,-4,-40],n:[0,0,1],zoom:8});k.extra('rack',F,true);part('rack',E,{at:[226,44,0],n:[0,0,1],zoom:9});k.extra('rack',E)};
window.UCU600_VIEWS={hero:{n:'Overview',az:-26,el:18,d:21,t:[0,-.1,0]},front:{n:'Front',az:0,el:2,d:19,t:[0,0,5.5]},left:{n:'Power and air',az:0,el:3,d:8.5,t:[-3.3,0,5.5]},ctl:{n:'Controls',az:0,el:4,d:7.6,t:[3.1,0,5.5]},rear:{n:'Rear',az:180,el:3,d:19,t:[0,0,-5.5]},io:{n:'Video sockets',az:180,el:4,d:8,t:[3.4,.1,-5.5]},pwr:{n:'Camera, sound, mains',az:180,el:4,d:8,t:[-3.2,0,-5.5]},top:{n:'From above',az:0,el:65,d:19,t:[0,0,0]}};
