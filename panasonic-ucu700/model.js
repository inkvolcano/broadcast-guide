/* Panasonic AK-UCU700 and AK-UCU710, 3D model. ver 'taj' (P/E models, Tajimi camera connector) or 'lemo' (PS/ES models); ip = AK-UCU710 (SFP and Dante sockets).
   Front and rear: positions in 1/8 mm, measured in a 203.2 dpi print of the maker's 1:1 drawings. x runs over the whole width (1702.5 = middle), 716 = bottom edge. */
window.UCU700_BUILD=(k,ver,ip)=>{const c=CCU_TOOLS(k),{T,G,put,rect,plate,rb,rc,tx,dk,name,line,scr,tube,inst,HOLE,BLK,WHT,MILK,CH,CASE,NI,IO,PNL,INS}=c,PI=Math.PI;
 const vents=s=>{const l=[];if(s>0)for(let i=0;i<22;i++)for(let j=0;j<9;j++)l.push([-381+i*4.5,39+j*4.5],[-264.1+i*4.5,39+j*4.5]);return l};
 const {P,R,F,E,S,V}=c.chassis({vents:()=>[],square:vents,strip:4.7});
 const X=x=>(x-1702.5)/8,Y=y=>(716-y)/8,f=(o,x,y,z=0)=>put(P,o,X(x),Y(y),z),w=(s,x,y,h=2.5,o)=>f(tx(s,h,o),x,y,.05),ln=(x0,y0,x1,y1)=>line(P,X(x0),Y(y0),X(x1),Y(y1)),part=(id,o,p={})=>k.part(id,o,{zoom:6,n:[0,0,1],...p});
 const D=1700;/* offset of the right half in the prints */
 put(S,dk('CAMERA CONTROL UNIT',2.62),X(1437+D),4.7,.18);
 /* the left side: air holes there are in no official picture */
 {const g=new T.Group;put(S,g,-211.75,58,-326);g.rotation.y=-PI/2;g.add(dk('Not confirmed: no official picture\nshows the air holes on this side',5))}
 /* front: seams of the three panels */
 for(const x of [153+D,890+D])f(rect(.45,60.6,.06,HOLE),x,393,.02);
 part('power',f(c.power(),294.5,477));w('POWER',294,320);f(rect(.45,3.5,.06,WHT),161,413);f(k.ring(1.8,1.25,.06,WHT),161,540);
 part('intercom',f(c.xlrF(c.PIN5,26.6,31.6),1671,481));w('INTERCOM',1671,299);
 /* touch panel; the picture follows the CAMERA page on manual page 40 */
 {const scrn=k.screen(77,43.6,1212,(g,W)=>{const u=W/303;g.save();g.scale(u,u);const r=(x,y,w,h,c,s)=>{g.fillStyle=c;g.fillRect(x,y,w,h);if(s){g.strokeStyle=s;g.lineWidth=1;g.strokeRect(x,y,w,h)}},t=(s,x,y,h,b)=>{g.fillStyle='#fff';g.font=(b?'600 ':'')+h+'px Barlow, Arial, sans-serif';g.textAlign='center';g.fillText(s,x,y)},l=(a,b,y)=>r(a,y,b-a,.8,'#8b8f95'),L='#a9adb3',B='#5c6068';
   r(0,0,303,175,'#0c0c0e');r(3,4,45,31,'#1a1a1c',L);r(254,4,45,31,'#1a1a1c',L);g.strokeStyle='#fff';g.lineWidth=1.8;g.beginPath();g.moveTo(29,12);g.lineTo(21.5,19.5);g.lineTo(29,27);g.moveTo(273,12);g.lineTo(280.5,19.5);g.lineTo(273,27);g.stroke();t('AK-UC4000',152,26,17.5);
   r(3,43,53,78,'#ee2a35','#b9b9b9');t('1',29.5,93,36,1);l(67,112,46);t('OPTICAL LEVEL',151,49.5,8.2);l(190,236,46);['CAM','CCU'].forEach((n,j)=>{t(n,78,63+j*13,8);for(let i=0;i<5;i++)r(93+i*29.7,57+j*13,25,5,'#42b872')});
   l(67,100,89);t('STATUS',121,92,8.2);l(142,182,89);l(188,196,89);t('CABLE',212.5,92,8.2);l(230,236,89);for(const [x,n,o] of [[82,'G/L',1],[120.5,'PTP'],[159.5,'ALARM'],[212,'NORMAL',1]]){g.fillStyle=o?'#42b872':'#5d6066';g.beginPath();g.arc(x,102.5,4.8,0,7);g.fill();t(n,x,118.5,8)}
   r(247,43,53,35,B,L);t('BARS',273.5,65,12);r(247,86,53,35,B,L);t('CHARA',273.5,108,12);r(3,128,53,35,'#3fae49',L);t('CAM POWER',29.5,160,7.8);r(104,128,94,35,B,L);t('CALL',151,150.5,14);r(206,128,94,35,B,L);t('PM',253,150.5,14);
   for(const x of [137,146,156,165]){g.fillStyle=x==137?'#fff':'#6d7076';g.beginPath();g.arc(x,169.5,1.7,0,7);g.fill()}g.restore()});
  const gl=c.mt('#0b0b0d',{roughness:.25,metalness:.1,envMapIntensity:.5}),o=G([rb(91.4,60.8,.35,.5,c.INS,.1),X(522.5+D),Y(393),0],[k.frame(89,53.6,1.6,1.1,1.6,BLK),X(523+D),Y(393.5),.3],[rb(87.2,51.8,.9,1.2,gl,.1),X(523+D),Y(393.5),.3],[scrn,X(503+D),Y(393),1.42]);
  part('lcd',put(P,o),{at:[X(523+D),Y(393),1],zoom:4.6})}
 /* small plate with two round marks: not described in the manual */
 {const o=G([rb(21.9,8.7,.8,.9,INS,.2)]);for(const x of [-7.6,7.4])put(o,k.cyl(1.7,.06,HOLE),x,1,.84);part('plate',f(o,1082.5+D,236.5))}
 part('slot',f(c.slot(),1358.5+D,237));c.card(P,X(1546+D),Y(237));
 w('ALARM/',1083+D,296);w('MENU',1083+D,320);part('menu',f(c.sqb(),1082.5+D,381),{press:1});ln(1082+D,427,1082+D,465);w('SELECT',1082+D,486);part('select',f(c.select(9.5),1082.5+D,549),{turn:1});
 for(const [id,s,y] of [['pgmlevel','PGM LEVEL',380.500],['inlevel','INCOM LEVEL',548.500]]){part(id,f(c.level(10.5),1282.5+D,y),{turn:1});w(s,1282.5+D,y-61);for(const d of [-27,27])f(k.ring(.5,.28,.05,WHT),1282.5+D+d,y+32.500)}

 /* ================= rear: x to the right as seen from behind ================= */
 const a=(o,x,y,z=.7)=>put(R,o,X(x),Y(y),z),wa=(s,x,y,h=2.5,o)=>a(tx(s,h,o),x,y,.76);
 const L=new T.Group;put(R,L,0,0,.7);const vl=(x,y0,y1,o=L)=>line(o,X(x),Y(y0),X(x),Y(y1)),nm=(s,x0,x1,y,at,h=3.8,o=L,q={})=>name(o,s,X(x0),X(x1),Y(y),h,{...(at?{at:X(at)}:{}),...q});
 put(R,plate([[17,56],[3387,56],[3387,692],[1762,692],[1747,682],[1662,682],[1640,692],[100,692],[92,686],[17,686]].map(([x,y])=>[X(x),Y(y),.3]),.55,IO,.05),0,0,.03);
 /* metal of the case that comes over the black sheet */
 for(const x of [22,3383])a(rect(1.7,12,.7,CASE),x,372,.05);
 for(const [x,h] of [[501,9],[1702,15],[2902,15]])a(rect(5.500,h/8+1,.7,CASE),x,45+h/2,.05);for(const x of [662,2742])a(plate([[-4.2,1.6],[-4.2,-.6,.4],[-3.2,-1.4,.4],[3.2,-1.4,.4],[4.2,-.6,.4],[4.2,1.6]],.7,CASE,.05),x,56,.05);
 /* air holes */
 {const v=[85,121,157,193,253],l=[...[85,121,157,193,229,333,369,405,441].map(y=>[110,y]),...[1550,1606].flatMap(x=>v.map(y=>[x,y])),...(ip?[714,1216].flatMap(x=>[85,121,193,253].map(y=>[x,y])):[])];
  for(const [x,y] of l){a(k.frame(3.5,3.5,.25,.25,.3,dull('#2a2b2d')),x,y,.58);a(rect(3,3,.1,HOLE),x,y,.62)}}
 function dull(h){return c.mt(h,{roughness:.7})}
 for(const [x,y] of [[54,93],[54,661],[374,305],[414,493],[794,661],[1510,305],[1510,493],[1650,316],[1862,100],[1862,437],[1806,661],[2610,661],[3350,93],[3350,661],[3150,597],[2337,568]]){a(k.cyl(3.4,.4,CH),x,y,.8);a(scr(2.7,1.2),x,y,1.1)}
 for(const [x,y] of [[624,370],[752,370],[998,366],[1254,366],[1510,366],[998,553],[1254,553],[1510,553],[1638,553]]){a(k.cyl(2.9,.35,CH),x,y,.65);a(scr(2.2,1),x,y,1)}
 const conn=(id,l,o={},to=R)=>{const s=new T.Group;to.add(s);for(const [n,x,y] of l)put(s,n,X(x),Y(y),.7);const m=l.reduce((t,i)=>t+X(i[1]),0)/l.length,n=l.reduce((t,i)=>t+Y(i[2]),0)/l.length;part(id,s,{at:[m,n,6],zoom:l.length>2?4.2:6,...o})};
 const cover=(x0,x1,to)=>{const o=G([rb((x1-x0)/8-.3,27.1,.7,.4,PNL,.1)]);for(const x of [x0+24,x1-28]){put(o,k.cyl(1.15,.1,NI),X(x)-X((x0+x1)/2),0,.72);put(o,k.cyl(.7,.06,HOLE),X(x)-X((x0+x1)/2),0,.82)}return put(to,o,X((x0+x1)/2),Y(162.500),.6)},bolt=(x,to=R)=>{put(to,k.ring(1.6,1.1,.3,CH),X(x),Y(162),.6);put(to,k.cyl(1.1,.5,CH),X(x),Y(162),.6);put(to,k.cyl(.55,.06,HOLE,{seg:6}),X(x),Y(162),1.1)};
 const tl=new T.Group;put(R,tl,0,0,.7);
 if(ip){/* SFP and Dante sockets of the AK-UCU710 */
  const cage=()=>{const m=CH,s=G([k.frame(15.6,10.7,2,.7,.4,m)],[rect(14.2,9.3,.3,HOLE)],[rect(10.4,1.5,1.4,c.mt('#a8925a',{metalness:.7,roughness:.4})),0,-1.8,.2],[rect(11.6,.8,1.6,m),0,-3.8,.3],[rect(5,.6,1.6,m),0,-4.9,.5]);for(const x of [-1,1])put(s,rect(2.7,3.4,.5,m),x*5.7,2.9,.3);return s};
  nm('SFP+/SFP28',154,690,86,421,3.8,tl);vl(155,101,267,tl);vl(688,101,267,tl);conn('sfp1',[[cage(),265,174]]);conn('sfp2',[[cage(),577,174]]);wa('1',355,175,2.6);wa('2',486,175,2.6);for(const x of [173,669,720,1216])bolt(x);
  nm('Dante',742,1181,79,969,5.2,tl,{h:3});vl(743,101,267,tl);vl(1180,101,267,tl);conn('dante1',[[c.lan(),861,162]]);conn('dante2',[[c.lan(),1061,162]]);wa('PRIMARY',861,242);wa('SECONDARY',1061,242);a(rect(5,1.7,.1,HOLE),933,265,.6);
 }else part('covers',(()=>{const g=new T.Group;R.add(g);cover(150,694,g);cover(698,1242,g);return g})(),{at:[X(696),Y(162),1],zoom:4});
 /* third place: cover, or the STREAM board (places from the maker's photo of the rear) */
 const cv=new T.Group,st=new T.Group,sl=new T.Group;R.add(cv,st);put(st,sl,0,0,.7);cover(1246,1518,cv);k.extra('np',cv,true);
 nm('STREAM',1250,1508,85,1380,3.8,sl);vl(1251,101,267,sl);vl(1507,101,267,sl);conn('stream',[[c.lan(),1380,163]],{},st);for(const x of [1270,1485])bolt(x,st);k.extra('np',st);
 /* second row */
 nm('',154,587,305);for(const [s,x] of [['LAN TRUNK',264],['LAN',482]])put(L,dk(s,2.4),X(x),Y(305),.16);nm('UHD/HS/HD SDI OUT',593,1123,305,869);nm('HD SDI OUT',1129,1632,305,1383);
 for(const x of [156,374,590,1126])vl(x,322,452);for(const [s,x] of [['1',677],['2',805],['3',933],['4',1060],['5',1189],['6',1317],['7',1446],['8/PM',1574]])wa(s,x,339);
 conn('lantrunk',[[c.lan(),266,382]]);conn('lan',[[c.lan(),482,382]]);const B=(x,y,d)=>[c.sdi(d),x,y];conn('uhd',[B(678,398,1),B(806,398,1),B(934,398),B(1062,398)]);conn('sdi',[B(1190,398),B(1318,398),B(1446,398)]);conn('pm',[B(1574,398)]);
 nm('REF',1637,1830,116,1722);vl(1638,132,452);vl(1828,132,452);conn('ref',[[c.iso(),1721,248],[c.iso(),1721,384]]);wa('75Ω',1785,298);wa('AUTO',1776,322);line(R,X(1815),Y(285),X(1815),Y(322),.76,.3);a(k.ext(k.shape([[-1.1,1],[1.1,1],[0,-1.2]].reverse()),.05,WHT,0),1815,323,.76);
 /* lower row */
 nm('MSU',76,243,489,161);nm('',248,860,489);for(const [s,x] of [['ROP',329],['COMMUNICATION',636]])put(L,dk(s,2.4),X(x),Y(489),.16);nm('PROMPTER',865,995,489,930,3.8,L,{h:2.15});nm('HD TRUNK',1001,1123,489,1062,3.8,L,{h:2.15});nm('',1129,1635,489);for(const [s,x] of [['RET1',1190],['RET2',1318],['RET3',1444],['RET4',1575]])put(L,dk(s,2.4),X(x),Y(489),.16);nm('AUX',1641,1763,489,1702);nm('TALLY OUT',1769,1936,489,1853);
 for(const x of [78,246,414,862,998,1126,1638,1766,1937])vl(x,506,640);for(const [s,x] of [['IN',933],['OUT',1061],['IN',1189],['IN',1317],['IN',1446],['IN',1574],['OUT',1702]])wa(s,x,526);
 conn('msu',[[c.rop(),162,586]]);conn('rop',[[c.rop(),330,586]]);conn('comm',[[c.dsub(25),638,573]]);conn('prompt',[B(934,586)]);conn('trunkout',[B(1062,586)]);conn('ret',[1190,1318,1446,1574].map(x=>B(x,586)));conn('aux',[B(1702,586)]);
 {const o=G([k.cyl(5.5,1.2,CH)],[k.ring(4.6,3.7,4,CH),0,0,1],[k.cyl(3.7,.4,HOLE),0,0,1.2],[k.ring(3.4,2.9,3,NI),0,0,1.4],[k.cyl(2.8,2.6,INS),0,0,1.4]);for(let i=0;i<4;i++)put(o,k.cyl(.4,.1,c.mt('#c9a94f',{metalness:.7,roughness:.4})),Math.cos((i+.5)*PI/2)*1.35,Math.sin((i+.5)*PI/2)*1.35,4);conn('tallyout',[[o,1846,586]])}
 nm('MIC 1',1936,2157,117,1973);nm('MIC 2',1936,2161,381,1973);nm('CAMERA',2163,2518,117,2337);for(const [x,y0,y1] of [[1937,133,350],[2160,133,350],[1937,398,640],[2159,398,640],[2516,133,640]])vl(x,y0,y1);
 conn('mic1',[[c.xlrM(c.PIN3),2048,254]]);conn('mic2',[[c.xlrM(c.PIN3),2048,518]]);conn('camera',[[ver=='lemo'?c.lemo():c.taj(),2337,356]]);
 /* fan: dark housing, motor, struts, wire guard */
 {const o=new T.Group,DK=c.mt('#141517',{roughness:.55}),q=[[-30,-10.8],[-11.3,-30],[11.3,-30],[30,-10.8],[30,10.8],[11.3,30],[-11.3,30],[-30,10.8]].map(p=>[...p,1]);put(o,plate(q,.5,DK,.05),0,0,0);put(o,k.cyl(28.6,.06,HOLE),0,0,.6);
  for(let i=0;i<7;i++){const b=k.ext(k.shape([[16,-3],[27.6,-7],[28.2,2],[16.5,5]]),.05,c.mt('#0d0e10',{roughness:.45}),0),g=new T.Group;g.add(b);g.rotation.z=i*2*PI/7;put(o,g,0,0,.66)}
  for(const [x0,y0,x1,y1] of [[-25,14.8,-11.5,13],[11.2,28,7.6,15.6],[25.6,-14.8,10,-13.4],[-11.6,-27.8,-7.600,-15.400]]){const s=rect(Math.hypot(x1-x0,y1-y0),1.7,.4,DK);s.rotation.z=Math.atan2(y1-y0,x1-x0);put(o,s,(x0+x1)/2,(y0+y1)/2,.72)}
  put(o,k.cyl(17.6,.6,DK),0,0,.72);put(o,k.cyl(16.6,.1,c.mt('#a9adb0',{roughness:.5})),0,0,1.34);
  for(const r of [27.400,21.700,16.500])put(o,k.mesh(new T.TorusGeometry(r,.8,10,72),CH),0,0,2.6);
  for(let i=0;i<4;i++){const g=new T.Group;for(const [y,e] of [[3.200,1],[-3.200,4.800]]){const w1=tube([[e,y,4],[31,y,4],[34.2,y*.92,3]],.62,CH,.1,30);g.add(w1)}g.rotation.z=PI/4+i*PI/2;put(o,g,0,0,0);const u=g.rotation.z;put(o,k.cyl(4.150,1.4,CH),Math.cos(u)*35.355,Math.sin(u)*35.355,2.4);put(o,scr(3.6,1.8),Math.cos(u)*35.355,Math.sin(u)*35.355,3.4)}
  conn('fan',[[o,2778,369]])}
 nm('AC IN ~',3040,3260,112,3150);conn('ac',[[c.mains(1.1),3150,317]]);
 wa('SIGNAL',3320,452);wa('GND',3338,481);line(R,X(3338),Y(499),X(3338),Y(521),.76,.3);for(const [x,y,l] of [[3338,522,5.200],[3338,529,3.400],[3338,536,1.600]])a(rect(l,.3,.06,WHT),x,y,.76);{const r=k.mesh(new T.RingGeometry(3.200,3.550,24,1,.12,PI-.24),WHT);a(r,3338,537,.8)}
 part('gnd',a(G([scr(3.7,2.4)],[k.ring(4.6,3.4,.5,CH)]),3338,580,.4));
 part('feet',F,{at:[160,-4,-40],n:[0,0,1],zoom:8});k.extra('rack',F,true);part('rack',E,{at:[226,44,0],n:[0,0,1],zoom:9});k.extra('rack',E);
 k.part('vents',V[1],{az:78,el:8,zoom:3})};
window.UCU700_VIEWS={hero:{n:'Overview',az:26,el:18,d:21,t:[0,-.1,0]},front:{n:'Front',az:0,el:2,d:19,t:[0,0,5.5]},left:{n:'Power and intercom',az:0,el:3,d:9,t:[-2.6,-.2,5.5]},ctl:{n:'Touch panel and controls',az:0,el:4,d:7.6,t:[3.1,0,5.5]},rear:{n:'Rear',az:180,el:3,d:19,t:[0,0,-5.5]},io:{n:'Video and network',az:180,el:4,d:8,t:[3.5,.1,-5.5]},pwr:{n:'Camera, sound, mains',az:180,el:4,d:8,t:[-3.2,0,-5.5]},side:{n:'Air holes',az:90,el:6,d:13,t:[5.5,0,-1.5]},top:{n:'From above',az:0,el:65,d:19,t:[0,0,0]}};
