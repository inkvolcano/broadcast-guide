/* Panasonic AK-HCU200, 3D model. ver 'taj' (AK-HCU200P/E, Tajimi camera connector) or 'lemo' (PS/ES). Millimetres, 1 unit = 36 mm.
   Measured in the maker's figures: front (Basics page 15), rear, top and side with sizes (Basics page 21): 424 x 88 x 400 mm, 482 mm with the rack brackets. Colours come from the photos in the AK-HC3800 brochure.
   x is right as seen from the front, y up from the lower edge, z = 0 is the front plate. Parts come from ccu-model.js. */
window.HCU200_BUILD=(k,ver)=>{const c=CCU_TOOLS(k),{T,G,put,rect,plate,rb,holed,rc,tx,dk,scr,name,line,PI,HOLE,BLK,WHT,CH,NI,INS,GOLD,mt,rough,tube,sq,lz}=c;
 const M=new T.Group;M.scale.setScalar(1/36);k.scene.add(M);const S=new T.Group;S.position.set(0,-44,200);M.add(S);
 const LID=mt('#8d9294',{metalness:.45,roughness:.5,envMapIntensity:.6}),FR=rough('#141719','hcu200',{roughness:.62,metalness:.15,envMapIntensity:.45}),dull=h=>mt(h,{roughness:.7});FR.bumpScale=.0022;
 const part=(id,o,p={})=>k.part(id,o,{zoom:6,n:[0,0,1],...p});
 /* ---- case with folded lid ---- */
 S.add(G([rb(423.4,80,396.4,.8,LID,.3),0,40.4,-400],[rb(424,5.6,397,.8,LID,.3),0,85,-400.4]));put(S,k.box(424.1,.35,390,HOLE),0,82,-203);
 for(const [x,z] of [[-150,-20],[0,-20],[150,-20],[-150,-388],[0,-388],[150,-388],[-200,-130],[-200,-270],[200,-130],[200,-270],[-18.2,-199.8]]){const g=G([k.ring(6.9,6.2,.1,dull('#7d8284'))],[k.ring(3.9,3.4,.1,dull('#7d8284'))],[scr(3.2,.5)]);g.rotation.x=-PI/2;put(S,g,x,87.85,z)}
 {const g=new T.Group;for(const x of [-95,95])for(const z of [-53,-353]){const q=k.cyl(6.6,2.6,LID,{top:4.4});q.rotation.x=PI/2;put(g,q,x,.4,z)}S.add(g);part('feet',g,{zoom:8,at:[95,-2,-53],n:[.3,-.6,.7]})}
 /* ---- front plate and rack brackets ---- */
 put(S,rb(424,88,3.4,.5,FR,.2),0,44,-3.4);
 for(const s of [-1,1]){const g=new T.Group,sl=(x,y)=>[[x-4.8,y-3.7,3.65],[x+4.8,y-3.7,3.65],[x+4.8,y+3.7,3.65],[x-4.8,y+3.7,3.65]],q=[[s*212.6,0],[s*241,0,2],[s*241,88,2],[s*212.6,88]];
  g.add(put(new T.Group,holed(s>0?q:q.reverse(),[sl(s*232.2,6.2),sl(s*232.2,81.8)],2.2,FR),0,0,-2.4));
  const w=k.ext(k.shape(rc([[-40,3.5,1.5],[-30,3.5,2],[-26,.4,1],[0,.4],[0,87.6],[-40,87.6,1.5]],4)),2,FR,.1);w.rotation.y=-PI/2;put(g,w,s>0?214.4:-212.4,0,0);
  const sd=new T.Group;sd.rotation.y=s*PI/2;put(g,sd,s*214.4,0,0);for(const [z,y] of [[-32,43.9],[-9.4,75],[-9.4,12.7]])put(sd,scr(4,1.7),-s*z,y,0);
  S.add(g);part(s<0?'earl':'earr',g,{zoom:9,at:[s*228,44,0]})}
 const P=new T.Group;S.add(P);const fx=x=>(x-987.5)/3.035,fy=y=>(492-y)/3.035,f=(o,x,y,z=0)=>put(P,o,fx(x),fy(y),z),w=(s,x,y,h=2.2,o)=>f(tx(s,h,o),x,y,.05),ln=(x0,y0,x1,y1)=>line(P,fx(x0),fy(y0),fx(x1),fy(y1));
 part('lpower',f(G([k.cyl(1.7,.8,dull('#1b5a3c'))],[k.cyl(1.6,1.4,dull('#1f7a4e'),{top:.9}),0,0,.4]),456,335));w('POWER',456,356);w('OFF',398,402);w('ON',524,402);
 {const g=c.power();g.rotation.z=-PI/2;g.scale.set(.94,.95,1);const q=G([g],[k.ring(1.5,1.15,.06,WHT),-5.4,0,5.5],[rect(.45,3.2,.06,WHT),2.5,0,6.55]);q.children[1].rotation.y=q.children[2].rotation.y=-.14;part('power',f(q,455,403),{zoom:5})}
 /* menu and tally */
 const btn=m=>G([k.ext(sq(10,10,.6),1.4,BLK,.3)],[k.ext(sq(8,8,.3),2.2,INS,.1)],[k.ext(sq(7.2,7.2,.4),3.6,m,.4)]);
 w('MENU',1149,332);w('TALLY/CALL',1213,332);part('menu',f(btn(dull('#c3c8ca')),1147,359),{press:1});part('tally',f(btn(dull('#7e1215')),1211,359),{press:1});
 ln(1148,376,1148,385);w('SELECT',1148,392);part('sel',f(G([k.cyl(5.9,2.6,BLK)],[c.dial(6,5.6,10.4,{n:36}),0,0,2.5]),1148,413),{turn:1});
 w('SYS',1200,396,2);w('PRIV',1227,396,2);ln(1209,400,1209,404);ln(1215,400,1215,404);part('sys',f(G([rect(5.4,3.6,.08,HOLE)],[rb(2.4,3.2,2.4,.3,BLK,.2),-1.35,0,0]),1212,414));
 /* lamps, intercom switches, knobs */
 w('ALARM',1308,273);ln(1270,273,1289,273);ln(1327,273,1347,273);w('OPEN',1276,288,2);w('SHORT',1341,288,2);
 for(const [id,x] of [['lopen',1276],['lshort',1341]])part(id,f(G([k.cyl(1.6,.8,dull('#5d1013'))],[k.cyl(1.5,1.4,dull('#7e1518'),{top:.9}),0,0,.4]),x,304));
 w('MIC',1276,332);w('PGM',1341,332);const tg=()=>{const g=c.tog(0);g.scale.setScalar(.82);return g};
 for(const [t,y] of [['ON',350],['OFF',359],['PTT',368]]){f(tx(t,1.9,{align:'right'}),1262,y,.05);ln(1264,y,1267,y)}for(const [t,y] of [['ON',350],['OFF',368]]){f(tx(t,1.9,{align:'right'}),1326,y,.05);ln(1328,y,1331,y)}
 part('mic',f(tg(),1276,359));{const g=c.tog(-1);g.scale.setScalar(.82);part('pgm',f(g,1341,359))}
 w('LEVEL',1308,386);ln(1262,386,1292,386);ln(1324,386,1351,386);w('INCOM',1276,395,2);w('PGM',1341,395,2);
 for(const [id,x] of [['lincom',1275],['lpgm',1340]]){for(const [a,b] of [[-10,13],[10,13]])f(k.cyl(.28,.05,WHT),x+a,414+b,.02);part(id,f(G([k.cyl(3.5,1.4,BLK)],[k.cyl(3,7.4,BLK,{top:2.7})],[rect(.5,2.2,.1,WHT),0,1.5,7.42]),x,414),{turn:1})}
 /* memory card slot: triangle and card sign to the right */
 part('slot',f(c.slot(),1468,293));{const X=fx(1541),Y=fy(293);put(P,k.ext(k.shape([[-.8,-.8],[.8,-.8],[0,.9]]),.05,WHT,0),X,Y,.02);put(P,k.ext(Object.assign(k.shape([[-1.3,-1.6],[1.3,-1.6],[1.3,1.6],[-.5,1.6],[-1.3,.9]]),{holes:[k.shape([[-1,-1.3],[-1,.75],[-.4,1.3],[1,1.3],[1,-1.3]])]}),.05,WHT,0),X+3.2,Y,.02)}w('SDHC',1484,266,2);
 /* intercom socket */
 w('INCOM',1484,326);{const g=G([k.ring(10.1,8,3.4,NI)],[k.cyl(8.1,.3,INS),0,0,1.6],[k.ring(8,7.3,1.2,HOLE),0,0,1.8],[k.cyl(6.9,1.1,INS),0,0,1.8],[rb(5,4,3.2,.6,NI,.3),0,10.6,0],[rb(9,6.4,5,1.8,NI,.6),0,14.2,0],[dk('PUSH',1.8),0,14.2,5.1]);for(const [x,y] of [[-10.6,12],[10.6,-11]]){put(g,k.cyl(3.1,.8,BLK),x,y,0);put(g,c.screw(2.3,BLK,.9),x,y,.8)}for(const [x,y] of c.PIN5)put(g,k.cyl(1.05,.06,HOLE),x,y,2.92);part('incom',f(g,1484,392),{zoom:5})}
 w('CAMERA CONTROL UNIT   AK-HCU200',1497,466,2.4);

 /* ================= rear: x to the right as seen from behind ================= */
 const R=new T.Group;R.rotation.y=PI;put(S,R,0,0,-400.4);const ax=x=>(x-1008)/4.03,ry=y=>(375-y)/4.03,a=(o,x,y,z=.6)=>put(R,o,ax(x),ry(y),z),wb=(s,x,y,h=2.4,o)=>a(tx(s,h,o),x,y,.66),vl=(x,y0,y1)=>line(R,ax(x),ry(y0),ax(x),ry(y1),.62,.26),nm=(s,x0,x1,y,h=3.5,o={})=>{const g=new T.Group;put(R,g,0,0,.6);name(g,s,ax(x0),ax(x1),ry(y),h,{h:2.5,...o})};
 put(R,plate([[ax(194),ry(358),1],[ax(1662),ry(358),1],[ax(1662),ry(324),2.4],[ax(1688),ry(309),3],[ax(1822),ry(309),1],[ax(1822),ry(44),2],[ax(194),ry(44),2]],.6,mt('#0a0b0c',{roughness:.62,metalness:.1}),.05),0,0,0);
 for(const x of [484,1530]){put(R,plate([[-5.3,0],[-3.4,-4.6,.8],[3.4,-4.6,.8],[5.3,0]],.9,LID,.1),ax(x),82.6,0)}put(R,k.box(423,.3,.2,HOLE),0,82.3,.05);
 for(const x of [176,1838])for(const y of [112,239])a(scr(2.7,1.4),x,y,0);
 nm('COMMUNICATION',276,525,135);nm('INCOM',527,620,135);nm('TALLY',622,687,135);nm('LAN',276,360,215);nm('RETURN IN',362,555,215);nm('PROMPT/VBS',557,685,215);nm('HD/SD SDI OUT',687,942,215);nm('REF',940,1046,85);nm('MIC OUT 1',1048,1148,85);nm('MIC OUT 2',1150,1248,85);nm('CAMERA',1250,1436,85);nm('ROP',1048,1148,215);nm('MSU',1150,1248,215);
 for(const [x,y0,y1] of [[277,142,200],[526,142,200],[621,142,200],[686,142,200],[277,222,313],[361,222,313],[556,222,262],[686,222,313],[941,92,313],[1047,92,200],[1149,92,130],[1249,92,313],[1435,92,313],[1047,222,313],[1149,222,313]])vl(x,y0,y1);
 wb('HD/SD SDI',425,239);for(const [t,x] of [['1',395],['2',460],['VBS',523],['IN',588],['OUT/PM',650],['1',717],['2',782],['3/PM',843],['4/PM',908]])wb(t,x,255);
 for(const [x,y] of [[318,236],[490,236],[811,236]]){a(k.cyl(2.9,.4,CH),x,y);a(scr(2.4,1),x,y,1)}
 for(const [x0,x1] of [[395,460],[523,653],[717,782],[846,911]]){a(rb((x1-x0)/4.03,7.6,1.4,.4,NI,.2),(x0+x1)/2,293);for(let x=x0+32.5;x<x1;x+=65){a(k.cyl(2.7,1.4,NI),x,277);a(scr(2.3,.8),x,277,2)}}
 const p1=(id,o,x,y,p={})=>part(id,a(o,x,y),p);
 for(const [id,x] of [['ret1',395],['ret2',460],['retv',523],['prompt',588],['vbs',653],['sdi1',717],['sdi2',782],['sdi3',846],['sdi4',911]])p1(id,c.sdi(false,14),x,293);
 {const lan=c.lan();p1('lan',lan,318,285)}
 p1('com',c.dsf(19.6,[13,12],23.6,54),403,180,{zoom:4.5});
 /* intercom and tally switches */
 wb('1',546,162);wb('2',558,162);for(const x of [546,558])a(rect(.4,.8,.05,WHT),x,169,.62);p1('inc',G([rb(7,5.4,.6,.3,CH,.1)],[rect(6,4.4,.1,HOLE),0,0,.6],[rb(2.8,4,2,.2,BLK,.2),-1.5,0,.5]),551,184);
 const os=()=>G([k.ext(sq(4.4,7,2.19),1,CH,.2)],[k.ext(sq(3,5.4,1.49),.2,HOLE,0),0,0,1.1],[(()=>{const q=k.cyl(1.1,4,BLK,{top:.9});q.rotation.x=-.3;return q})(),0,.4,1]);
 f2('4W',591,182);f2('RTS',591,198);function f2(t,x,y){a(tx(t,2,{align:'right'}),x,y,.66);a(rect(1,.26,.05,WHT),x+4,y,.62)}
 p1('fw',os(),605,190);for(const [t,y] of [['MAKE',182],['V',198]]){a(tx(t,2,{align:'left'}),653,y,.66);a(rect(1,.26,.05,WHT),649,y,.62)}p1('tsw',os(),637,190);
 /* reference */
 {const g=G([rb(8.6,10,1.2,2,NI,.3),7.4,0,0],[scr(3.1,1.4),7.4,0,1.2]);a(g,975,245)}p1('ref1',c.iso(),975,211);p1('ref2',c.iso(),975,279);a(k.cyl(1.1,.1,HOLE),951,244,.62);a(k.ext(k.shape([[-.4,2.8],[.4,2.8],[.4,-1.4],[1.1,-1.4],[0,-3.2],[-1.1,-1.4],[-.4,-1.4]].reverse()),.05,WHT,0),1028,244,.62);
 p1('mic1',c.xlrM(c.PIN3),1100,150);p1('mic2',c.xlrM(c.PIN3),1197,150);p1('rop',c.hr10(),1099,274);p1('msu',c.hr10(),1196,274);
 p1('camera',ver=='lemo'?c.lemo():c.taj(),1342,193,{zoom:4});a(k.cyl(3.2,1,CH),1342,299);a(scr(2.7,1.2),1342,299,1.6);
 /* mains, ground */
 wb('AC IN',1744,85,2.6);{const q=tube([[-2,0,0],[-1,.8,0],[0,0,0],[1,-.8,0],[2,0,0]],.22,WHT,.5);a(q,1784,85,.66)}
 {const g=c.mains(),cl=g.children[g.children.length-1];cl.rotation.z=PI;p1('ac',g,1767,192,{zoom:4})}
 a(tx('SIGNAL GND',2.6,{align:'right'}),1640,333,.66);{const g=new T.Group;put(g,rect(4,.3,.05,WHT),0,-.4,0);put(g,rect(.3,2.2,.05,WHT),0,.8,0);for(const x of [-1.7,0,1.7]){const q=rect(.3,1.8,.05,WHT);q.rotation.z=-.4;put(g,q,x-.3,-1.2,0)}a(g,1652,333,.66)}
 {const g=G([k.cyl(4.4,1.2,CH)],[scr(4,2.4),0,0,1.2]);part('gnd',a(g,1698,333,0))}
};
window.HCU200_VIEWS={hero:{n:'Overview',az:28,el:20,d:20,t:[0,0,0]},front:{n:'Front',az:0,el:2,d:16,t:[0,0,5.5]},ctl:{n:'Controls',az:0,el:4,d:6.6,t:[3.4,.05,5.5]},rear:{n:'Rear',az:180,el:3,d:16,t:[0,0,-5.6]},io:{n:'Video and network',az:180,el:4,d:7,t:[3,-.1,-5.6]},cam:{n:'Camera, sound, panels',az:180,el:4,d:7,t:[-1.8,.1,-5.6]}};
