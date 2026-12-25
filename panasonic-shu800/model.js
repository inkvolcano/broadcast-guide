/* 3D model of the Panasonic AK-SHU800, version PS (two round optical connectors). Millimetres, 1 unit = 36 mm.
   Positions are measured in the front and rear figures of the operating guide (DVQP2086VA, pages 19 and 20) and scaled to the size on page 91: 424 x 130 x 401 mm.
   Colours come from the photos in the maker's 8K ROI brochures. x is right as seen from the front, y up from the lower edge, z = 0 is the front. Parts come from ccu-model.js. */
window.SHU_BUILD=k=>{const c=CCU_TOOLS(k),{T,G,put,rect,plate,rb,holed,tx,dk,scr,PI,HOLE,BLK,WHT,MILK,CH,CASE,FR,PNL,NI,INS,name,inst,tube,sq,mt,lz}=c;
 const M=new T.Group;M.scale.setScalar(1/36);k.scene.add(M);const S=new T.Group;S.position.set(0,-65,200);M.add(S);
 const SID=mt('#a7adaf',{metalness:.55,roughness:.45}),REAR=mt('#80878b',{metalness:.45,roughness:.5});
 S.add(G([rb(424,130,378,.6,SID,.3),0,65,-400]));put(S,rb(424,378,.6,.6,BLK,.1),0,0,0).children;
 {const o=S.children.pop();o.rotation.x=-PI/2;o.position.set(0,129.8,-211);S.add(o)}
 put(S,rb(424,130,1,.6,REAR,.2),0,65,-401);
 const P=S,fx=x=>(x-956)/3.009,fy=y=>(541-y)/3.009,Z=-1.6,f=(o,x,y,z=Z)=>put(P,o,fx(x),fy(y),z),w=(s,x,y,h=2.6,o)=>f(tx(s,h,o),x,y,Z+.06),part=(id,o,p={})=>k.part(id,o,{zoom:6,n:[0,0,1],...p});
 /* front: strip, control panel, ledge, lower grille */
 put(S,rb(424,17,22,.8,FR,.4),0,fy(174.5),-22);put(S,rb(422,61.5,20,.4,PNL,.1),0,fy(292.5),-22+.3);put(S,rb(424,9.6,24.4,1,FR,.8),0,fy(400),-22);
 {const g=G([rb(424,41.5,21.4,.8,FR,.4),0,fy(478.5),-22]),l=[],r=[];for(let i=0;i<91;i++)for(let j=0;j<7;j++)l.push([fx(345+i*13.56),fy(434+j*13.65),-.18]);g.add(inst(rb(3.4,3.4,.08,.3,HOLE,0).geometry,HOLE,l));S.add(g);part('air2',g,{zoom:3,at:[0,fy(478),0]})}
 {const g=G([rb(105,60,1.2,.6,PNL,.2),fx(691),fy(293),Z]),l=[];for(let i=0;i<20;i++)for(let j=0;j<10;j++)l.push([fx(547+i*15.08),fy(225+j*15.1),Z+1.42]);g.add(inst(rb(3.4,3.4,.08,.6,HOLE,0).geometry,HOLE,l));S.add(g);part('air',g,{zoom:4,at:[fx(691),fy(293),0]})}
 part('power',f(c.power(),425,323));w('POWER',424,270.5);f(rect(.5,3,.05,WHT),375.5,289,Z+.02);f(k.ring(1.6,1.1,.05,WHT),375.5,356,Z+.02);
 w('TALLY',1000,218.5);part('tally',put(P,G([c.lamp(9.7,7),fx(1000),fy(239),Z],[c.lamp(9.7,3.2),fx(1000),fy(267),Z])));
 w('CAMERA No.',1057,218.5);part('camno',f(G([k.ext(sq(16,12.4,.5),.4,mt('#e2e6e6',{roughness:.3}),.06)]),1057.5,243.5));
 const box=(x0,y0,x1,y1)=>{for(const [a,b,d,e] of [[x0,y0,x1,y0],[x0,y1,x1,y1],[x0,y0,x0,y1],[x1,y0,x1,y1]])f(rect(Math.max(.28,(d-a)/3.009),Math.max(.28,(e-b)/3.009),.04,WHT),(a+d)/2,(b+e)/2,Z+.02)},ln=(a,b,y)=>f(rect((b-a)/3.009,.5,.04,WHT),(a+b)/2,y,Z+.02);
 w('STATUS',1162,222);ln(1107,1143,222);ln(1181,1220,222);w('G/L ON',1122.5,242);w('FAN',1162,242);w('ALARM',1202,242);part('status',put(P,G(...[1122,1162,1202].map(x=>[c.lamp(3.2,2.7),fx(x),fy(232),Z]))));
 ln(987,997,328);ln(1070,1080,328);w('OPTICAL LEVEL',1034,328);w('CAM',997,338);w('IPU',1000,354);{const g=new T.Group;for(let i=0;i<5;i++){const x=1016+i*14.6;w(String(i+1),x,346,2);for(const y of [338,354])put(g,c.lamp(3,2.5),fx(x),fy(y),Z)}P.add(g);part('level',g)}
 part('slot',f(c.slot(),1451.5,233));
 w('MENU',1376,263);part('menu',f(c.sqb(),1376,286),{press:1});w('USER 1',1433.5,263);part('user1',f(c.sqb(),1433.5,286),{press:1});w('SELECT',1376,324.5);part('select',f(c.select(9.5),1376,349.5),{turn:1});w('USER 2',1433.5,324.5);part('user2',f(c.sqb(),1433.5,349.5),{press:1});
 f(c.guard(),1471,286);w('ROP',1492,262);w('FRONT',1492,272.5);w('REAR',1491,301.5);part('ropsw',f(c.tog(-1),1490.5,286));part('ropf',f(c.rop(),1490.5,350));
 /* rack brackets, feet */
 {const g=new T.Group;for(const s of [-1,1]){const h=(y)=>[[-5.2,-3.7],[5.2,-3.7],[5.2,3.7],[-5.2,3.7]].map(([a,b])=>[a+s*(956-256)/3.009,b+y,3.65]),q=[[-14.8,0,2.5],[14.8,0,2.5],[14.8,130.6,2.5],[-14.8,130.6,2.5]].map(([a,b,r])=>[a+s*(956-273)/3.009,b,r]);put(g,holed(q,[h(fy(262)),h(fy(433))],3.2,FR),0,0,-3.6);const v=rb(48,126,2.6,2,FR,.2);v.rotation.y=PI/2;put(g,v,s>0?212.2:-214.8,65,-26.5);for(const y of [20,48,82,112])put(g,(()=>{const q=scr(3.4,1.4);q.rotation.y=s*PI/2;return q})(),s*214.9,y,-38)}S.add(g);part('rack',g,{zoom:12,at:[226,65,0]});k.extra('rack',g)}
 {const g=new T.Group;for(const x of [-160,160])for(const z of [-45,-355]){const q=G([k.cyl(10.4,12,BLK,{top:9.6})],[k.cyl(8,14.6,BLK)]);q.rotation.x=PI/2;put(g,q,x,.2,z)}S.add(g);part('feet',g,{zoom:10,at:[160,-6,-45]});k.extra('rack',g,true)}

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;put(S,R,0,0,-401);
 const rx=x=>(x-1102.5)/3.021,ry=y=>(503-y)/3.021,r=(o,x,y,z=0)=>put(R,o,rx(x),ry(y),z),U=y=>y<405,R2=new T.Group,nm=(s,x0,x1,y,h=3.8,o)=>name(U(y)&&x0<1280?R2:R,s,rx(x0),rx(x1),ry(y),h,o),wr=(s,x,y,h=2.3,z=.05)=>r(dk(s,h),x,y,U(y)&&x<1280&&z<.5?z+.6:z);R2.position.z=.6;R.add(R2);
 r(plate([[rx(466),ry(405),2],[rx(1277),ry(405),3],[rx(1277),ry(124),.5],[rx(466),ry(124),.5]],.6,REAR,.1),1102.5,503,.02);
 for(const [x,y] of [[477,160],[477,250],[477,313],[477,377],[583,402],[774,402],[940,402],[1262,402],[1262,313],[1262,160],[823,147],[823,322],[1237,147],[1237,322],[1292,160],[1292,478],[1582,160],[1582,478],[1726,250],[1726,377]])r(scr(2.6,1.2),x,y,.6);
 for(const [x,y] of [[1237,235],[1292,185],[1292,454],[1649,332]])r(k.cyl(1.5,.05,HOLE),x,y,.65);
 {const g=new T.Group,l=[];for(let i=0;i<28;i++)for(let j=0;j<13;j++)l.push([rx(847+i*13.6),ry(153+j*13.6),.68]);for(let i=0;i<18;i++)for(let j=0;j<18;j++)l.push([rx(1322+i*13.6),ry(175+j*13.6),.06]);g.add(inst(rb(3.6,3.6,.06,.2,HOLE,0).geometry,HOLE,l));R.add(g);part('fan',g,{zoom:5,at:[rx(1030),ry(235),0]})}
 const rp=(id,o,x,y,z=.6,p={})=>part(id,r(o,x,y,z),{zoom:5,n:[0,0,1],...p});
 nm('OPT',541,627,139,3.4);wr('OUT',563,151,2.3,.7);wr('IN',605,151,2.3,.7);
 for(const [i,x] of [['optout',560],['optin',607.5]])rp(i,G([rb(12,27.4,1.4,1.4,NI,.2)],[scr(2.4,.8),0,11.3,1.4],[scr(2.4,.8),0,-11.3,1.4],[k.cyl(5,2,NI),0,0,1.4],[k.ring(4.4,3.5,7,NI),0,0,3],[k.cyl(3.5,.1,HOLE),0,0,3.6],[k.cyl(1.25,6,WHT),0,0,3]),x,202);
 r(scr(2.6,1.2),523,243,.6);
 nm('HD SDI OUT',537,632,264.5,3.4);nm('HD SDI PROMPT',634,728,264.5,3.4);nm('',537,632,276,3.4);nm('',634,728,276,3.4);for(const [s,x] of [['1',560],['2',608],['IN',657],['OUT',705]])wr(s,x,276,2.3,.17);r(rect(3.4,.35,.05,INS),677,276,.77);r(k.ext(k.shape([[-.8,-.9],[.9,0],[-.8,.9]]),.05,INS,0),683,276,.77);
 r(rect(30.4,11.8,.4,INS),585,303,.6);r(rect(30.4,11.8,.4,INS),681.5,303,.6);for(const [i,x] of [['hd1',560],['hd2',608.5],['prin',657],['prout',705.5]])rp(i,c.sdi(true),x,303,1);for(const x of [584,680.5])r(scr(1.9,.8),x,291,1);
 for(const x of [581,678])r(scr(2.4,1.2),x,336,.6);nm('SDI OUT',594,667,339,4);r(rect(65.6,13,.4,INS),637.5,367,.6);[560,608.5,657,705.5].forEach((x,i)=>{rp('sdi'+(i+1),c.sdi(false),x,367.5,1);r(scr(1.9,.8),x+21,355.5,1)});nm('',541,722,392.5,3.4);[560,608,657,706].forEach((x,i)=>wr(String(i+1),x,392.5,2.3,.17));
 nm('REF',793,835,218,4);r(rect(14,28,.05,WHT),815,265,.62);wr('IN',802,247.5,2.3,.68);wr('75Ω',811,267,2.3,.68);wr('OUT',807,297,2.3,.68);r(rect(.35,5,.04,INS),800,270,.68);r(k.ext(k.shape([[-1,.9],[0,-1],[1,.9]]),.04,INS,0),800,280,.68);
 r(rect(15.2,33,.5,INS),768.5,272,.6);rp('refin',c.iso(),768.5,245.5,1.1);rp('refout',c.iso(),768.5,297.5,1.1);r(scr(2.4,1.2),741,271,.6);
 for(const [s,a,b] of [['RESERVE',524,589],['ROP',591,661],['AUX',663,806],['TRUNK',808,924],['COMMUNICATION',926,1107],['LAN',1109,1177]])nm(s,a,b,478.5,4.4);
 rp('reserve',c.rop(),556,443,.05);rp('rop',c.rop(),623.5,443,.05);
 /* sockets, not plugs: the pins of these connectors are holes */
 rp('aux',c.dsub(15),735,442.5,.05);
 {const q=(a,b,e)=>[[-a+1.4,-b,e],[a-1.4,-b,e],[a,b,e],[-a,b,e]],g=G([plate(q(10.4,6,2),1,CH,.2)],[plate(q(9.4,5.2,2),5.6,CH,.3)],[plate(q(8.2,4,1.4),5.7,INS,.05)]),l=[];for(const [y,d] of [[2.2,.6],[0,-.65],[-2.2,.6]])for(let i=0;i<5;i++)l.push([(i-2)*2.4+d,y,5.78]);g.add(inst(new T.CircleGeometry(.7,14),mt('#a88a4a',{metalness:.6}),l),inst(new T.CircleGeometry(.45,12),HOLE,l.map(([x,y,z])=>[x,y,z+.02])));for(const s of [-1,1])put(g,G([k.cyl(3,5.4,CH,{seg:6})],[k.cyl(1.3,.05,HOLE),0,0,5.42]),s*12.6,0,0);rp('trunk',g,865.5,442.5,.05)}
 rp('com',c.dsub(25),1017,442.5,.05);rp('lan',c.lan(),1149,440,.05);
 nm('AC IN  ~',1612,1687,145,4.6);rp('ac',c.mains(),1649.5,226,.05,{zoom:5});
 nm('',1664,1735,438,10.6);wr('SIGNAL GND',1699.5,431,2.3,.17);r(rect(.35,1.4,.05,INS),1698,440,.17);r(rect(5.6,.35,.05,INS),1698,443,.17);for(const x of [1691,1698,1705]){const o=rect(.3,2,.05,INS);o.rotation.z=-.42;r(o,x,447,.17)}
 rp('gnd',G([scr(4,2.6)],[k.ring(4.6,3.6,.5,CH)]),1700.5,477,.05)};
window.SHU_VIEWS={hero:{n:'Overview',az:-26,el:16,d:23,t:[0,0,0]},front:{n:'Front',az:0,el:2,d:20,t:[0,0,5.5]},ctl:{n:'Controls',az:0,el:4,d:8.6,t:[2.9,.5,5.5]},pwr:{n:'Power and air',az:0,el:4,d:10,t:[-3,0,5.5]},rear:{n:'Rear',az:180,el:3,d:20,t:[0,0,-5.5]},io:{n:'Connectors',az:180,el:4,d:9.5,t:[2.6,0,-5.5]},mains:{n:'Mains and fan',az:180,el:4,d:9,t:[-3.6,0,-5.5]}};
