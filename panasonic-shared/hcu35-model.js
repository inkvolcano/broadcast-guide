/* 3D model of the Panasonic AK-HCU355A and AK-HCU3550 (one housing, LEMO version). Millimetres, 1 unit = 30 mm.
   Measured in the maker's figures: front and rear (pages 7 and 9), inside of the front (page 47) and the size drawing (page 75 of the HCU355A manual, page 74 of the HCU3550 manual): 200 x 120 x 445 mm.
   Colours come from the photos in the AK-HC3500A brochure. x is right as seen from the front, y up from the lower edge, z = 0 is the front. Parts come from ccu-model.js. */
window.HCU35_BUILD=k=>{const c=CCU_TOOLS(k),{T,G,put,rect,plate,rb,holed,tx,dk,scr,PI,HOLE,BLK,WHT,CH,NI,INS,inst,tube,sq,mt,lz,rc}=c;
 const M=new T.Group;M.scale.setScalar(1/30);k.scene.add(M);const S=new T.Group;S.position.set(0,-60,222);M.add(S);
 const FR=c.rough('#151a1d','hcu35',{roughness:.6,metalness:.2,envMapIntensity:.5}),REAR=mt('#8f8d86',{metalness:.55,roughness:.42}),INK=dullc('#1b1c1d');function dullc(h){return mt(h,{roughness:.8})}FR.bumpScale=.0025;
 const part=(id,o,p={})=>k.part(id,o,{zoom:5,n:[0,0,1],...p}),X=o=>{o.rotation.y=PI/2;return o};
 /* ---- case ---- */
 S.add(G([rb(200,120,385,1,FR,.3),0,60,-445]));
 for(const s of [-1,1]){put(S,rb(1.6,118.6,45,.4,FR,.1),s*98.6,59.4,-60);put(S,k.box(.1,.4,419,HOLE),s*100.02,115.6,-235);const side=new T.Group;side.rotation.y=s*PI/2;put(S,side,s*100,0,0);
  for(const y of [25,95])put(side,G([k.ring(2,1.4,.12,FR)],[k.cyl(1.4,.1,HOLE)]),s*34,y,.02);
  if(s>0)for(const z of [62.5,393.5])for(const y of [15,100])put(side,G([k.cyl(5.35,4,BLK,{top:4.9})],[k.ring(3,2.2,.1,HOLE),0,0,4],[k.cyl(1.4,.1,HOLE),0,0,4]),z,y,0)}
 put(S,rb(200,1.6,35.4,.3,FR,.1),0,119.2,-60);put(S,rb(196,1.6,45,.3,FR,.1),0,.8,-60);
 for(const [x,z] of [[-88,64],[88,64],[-88,232],[88,232],[-88,400],[88,400],[-49,360]]){const g=G([k.ring(7,5.4,.12,FR)],[k.cyl(5.4,.06,HOLE)],[scr(2.7,.5)]);g.rotation.x=-PI/2;put(S,g,x,120.02,-z)}
 {const g=new T.Group;for(const x of [-75,75])for(const z of [62.5,393.5]){const q=k.cyl(5.35,4,BLK,{top:4.9});q.rotation.x=PI/2;put(g,q,x,0,-z)}S.add(g);part('feet',g,{zoom:7,at:[75,-2,-62.5],n:[.3,-.6,.7]})}
 /* carrying handle on the left side: two end blocks and a grip */
 {const g=new T.Group;g.rotation.y=-PI/2;const e=()=>{const s=k.shape(rc([[0,0],[0,2,1],[1.6,7.2,2],[5.5,8.5,1],[26,8.5],[26,0]],4)),o=k.ext(s,24,BLK,.4);o.rotation.x=PI/2;return o};const a=e();a.scale.x=-1;put(g,a,-145.5,57.8+12,0);put(g,e(),-319.5,57.8+12,0);put(g,rb(120.6,23.4,6.4,3,BLK,.8),-232.5,57.8,1.6);for(const x of [-163,-302])put(g,scr(3.8,.9),x,57.8,8.4);put(S,g,-100,0,0);part('handle',g,{zoom:10,at:[-232.5,57.8,8],n:[0,0,1]})}
 /* ---- behind the front panel: control block, boards (page 47) ---- */
 const Z=-13.5,fx=x=>(x-737)/4.41,fy=y=>(847-y)/4.41,f=(o,x,y,z=Z)=>put(S,o,fx(x),fy(y),z),w=(s,x,y,h=2.3,o)=>f(tx(s,h,o),x,y,Z+.06),ix=x=>(x-977.5)/8.805,iy=y=>(1103-y)/8.805,n=(o,x,y,z=Z)=>put(S,o,ix(x),iy(y),z),wi=(s,x,y,h=2.3)=>n(tx(s,h),x,y,Z+.06);
 put(S,rb(169,65.6,46,.6,FR,.2),0,iy(768),-59.6);for(const y of [498,864])n(rect(168,.2,.06,HOLE),977,y-13,Z-.02),n(rect(168,.2,.06,HOLE),977,y+13,Z-.02);
 for(const x of [263,1690])n(scr(3,1.4),x,932);for(const x of [263,1690]){const q=scr(3,2);q.rotation.x=-PI/2;n(q,x,478,-22)}
 for(const s of [-1,1])n(holed([[-6,-6,2],[6,-6,2],[6,6,2],[-6,6,2]],[Array.from({length:20},(_,i)=>[Math.cos(i*PI/10)*1.9,Math.sin(i*PI/10)*1.9])],1.6,NI),s<0?183:1770,681,-17);
 {const g=new T.Group,PCB=mt('#2f5a41',{roughness:.7}),EJ=dullc('#c9c9c2');for(const [t,no,y] of [['VIDEO','1',221],['CONTROL','2',402]]){put(g,k.box(150,1.6,30,PCB),0,iy(y),-45);put(g,rect(150,15.2,2,dullc('#c4bfae')),0,iy(y-26),-59.8);const l=[];for(let i=0;i<60;i++)for(const d of [-1,1])l.push([(i-29.5)*2.4,iy(y-26)+d*6.6,-57.7]);g.add(inst(rect(1.6,1.2,.2,HOLE).geometry,HOLE,l));
   for(const [a,b] of [[203,523],[1430,1752]])put(g,rb((b-a)/8.805,8,2.4,.5,EJ,.2),ix((a+b)/2),iy(y),-29);put(g,dk(t,2.6),ix(446),iy(y),-26.4);put(g,dk(no,2.6),ix(1625),iy(y),-26.4)}
  put(g,c.lan(),ix(972),iy(346),-32);put(g,rb(24.6,7,8,.4,INS,.1),ix(1252),iy(367),-38);put(g,rb(12,4.6,8,.4,dullc('#d8d5c8'),.1),ix(678),iy(372),-38);S.add(g);part('boards',g,{zoom:9,at:[0,iy(312),-26]})}
 wi('FUSE',816,908,2.1);wi('CAMERA',816,942,2.1);wi('250V 2A',939,1008,2);part('fuse',n(G([k.cyl(6.9,1,BLK,{seg:6})],[k.cyl(6,4.6,BLK,{top:5.7})],[k.cyl(4.6,5.6,BLK)],[rect(7.6,1.8,.1,HOLE),0,0,5.62],[k.cyl(1.3,.2,NI),0,0,5.65]),941,925),{turn:1});
 {const l=[];for(const x of [1048,1118,1188,1259])for(const y of [902,972])l.push([ix(x),iy(y),Z+.02]);S.add(inst(new T.CircleGeometry(3,28),HOLE,l));}
 wi('ON',1326,913,2.1);wi('OFF',1324,957,2.1);wi('MENU',1389,1003);wi('SEL/SET',1561,1003);n(rect(12.6,.4,.05,WHT),1478,936,Z+.03);
 part('menu',n(G([k.cyl(3.4,1.2,NI,{seg:6})],[k.cyl(2.4,2.6,NI),0,0,1],[(()=>{const a=k.cyl(1,6.4,CH,{top:1.5});a.rotation.x=.33;return a})(),0,0,3]),1391,936));
 part('sel',n(G([k.cyl(4.8,1,NI)],[k.cyl(4,9.4,CH,{top:3.8})]),1567,936),{turn:1});
 /* ---- controls in the recess ---- */
 const L=(x0,y0,x1,y1)=>f(rect(Math.max(.28,Math.abs(x1-x0)/4.41),Math.max(.28,Math.abs(y1-y0)/4.41),.04,WHT),(x0+x1)/2,(y0+y1)/2,Z+.03),br=(a,b,y,t,q,up=1)=>{L(a,y,(a+b)/2-q,y);L((a+b)/2+q,y,b,y);for(const x of [a,b])L(x,y,x,y+9*up);if(t)w(t,(a+b)/2,y,2.6)};
 br(426,563,569,'POWER',30);w('OFF',441,604);w('ON',549,604);L(562,604,592,604);part('lpower',f(G([k.cyl(1.7,1.6,dullc('#1d6a40'),{top:1.2})]),604.5,604.5));
 part('power',f(G([rb(31,17.2,1.4,.6,BLK,.2)],[rb(25,10.4,3.6,.4,INS,.2)],...[-1,1].map(s=>[rb(31,2,7.4,.6,BLK,.3),0,s*7.6,0]),[(()=>{const q=k.ext(k.shape([[-12,0],[12,0],[12,2.8],[1.4,1.2],[-12,3.6]]),9.6,mt('#17181a',{roughness:.4}),.2);q.rotation.x=PI/2;return G([q,0,4.8,0])})(),0,0,3.4],[k.ring(1.4,1.1,.05,WHT),-9.4,0,6.78],[rect(.4,2.6,.05,WHT),7.6,0,5.72]),494,671));
 br(629,739,569,'ALARM',30);for(const [id,x,t] of [['open',644,'OPEN'],['short',684,'SHORT'],['fanl',724,'FAN']]){w(t,t=='OPEN'?643:t=='SHORT'?681:724,589,2.1);part('l'+id,f(k.cyl(1.7,1.6,dullc('#6d1a1e'),{top:1.2}),x,604.5))}
 w('TALLY/CALL',644,642,2.3);part('tally',f(G([rb(13.2,9,1.6,.6,BLK,.3)],[rb(11,6.8,4.4,.6,dullc('#c9d0d2'),.6)]),644,671),{press:1});
 w('SYS',711,642,2.2);w('PRIV',741,642,2.2);L(713,651,713,658);L(735,651,735,658);part('sys',f(G([rb(7.6,4.2,.5,.3,INS,.1)],[rb(3,3.4,3.4,.3,BLK,.2),-1.7,0,0]),724,671));
 w('MIC',803,569,2.6);w('PGM',881,569,2.6);w('INCOM',932,569,2.6);for(const [id,x,l] of [['mic',803,['ON','OFF','PTT']],['pgm',882,['PGM1','OFF','PGM2']]]){l.forEach((t,i)=>{const y=[587,604,622][i];f(tx(t,2.1,{align:'right'}),x-25,y,Z+.06);f(k.cyl(.35,.05,WHT),x-20,y,Z+.02)});L(x,577,x,588);part(id,f(c.tog(0),x,604))}
 w('INCOM',804,642,2.5);w('PGM',882,642,2.5);br(785,900,702,'LEVEL',26,-1);for(const x of [785,900]);for(const [id,x] of [['lincom',803],['lpgm',882]]){for(const s of [-1,1]){const q=rect(.28,1.5,.04,WHT);q.rotation.z=s*.7;f(q,x+s*16,688,Z+.03)}part(id,f(G([k.cyl(3.6,7.6,BLK,{top:3.1})],[k.cyl(2.7,8.2,BLK)],[rect(.6,2,.1,WHT),0,1.7,8.22]),x,671),{turn:1})}
 {const g=G([rb(25,30,2,.9,NI,.3)],[k.ring(9.8,8,3.4,NI),0,0,1.4],[k.cyl(8.1,.3,INS),0,0,2.6],[k.ring(8,7.2,1.2,HOLE),0,0,2.6],[k.cyl(6.8,1.1,INS),0,0,2.7],[rb(5,3.4,4,.6,NI,.3),0,11,1],[rb(9.6,5.4,6,1,NI,.6),0,16,.4],[dk('PUSH',1.9),0,16,6.5],[scr(2.3,.9),-9,11.6,2],[scr(2.3,.9),9,-11.8,2]);for(const [x,y] of [[-4.1,2],[4.1,2],[-3.2,-3.2],[3.2,-3.2],[0,-4.6]])put(g,k.cyl(1.05,.06,HOLE),x,y,3.82);part('incom',f(g,1001.5,649),{zoom:5})}
 /* ---- front panel, comes off after two screws ---- */
 {const C=new T.Group;S.add(C);const sh=(p,w,x)=>{const o=k.ext(k.shape(p),w,FR,.25);const q=new T.Group;o.rotation.y=PI/2;q.add(o);put(C,q,x-w/2,0,0)},t=1.6;/* outline runs in (-z,y); after the turn x becomes -z */
  sh([[25,120],[0,120],[0,71.6],[13.5,67.2],[15.1,67.2],[15.1,68.9],[t,72.9],[t,120-t],[25,120-t]].map(([a,b])=>[a,b]),199.4,0);
  sh([[25,0],[25,t],[t,t],[t,23.2],[15.1,27.3],[15.1,29],[13.5,29],[0,24.6],[0,0]],199.4,0);
  for(const s of [-1,1]){sh([[25,0],[25,120],[0,120],[0,71.6],[13.5,67.2],[13.5,29],[0,24.6],[0,0]],t,s*99.1);put(C,rb(15,39,1.6,.3,FR,.1),s*92.3,48.1,Z-1.2);const q=G([k.ring(4.9,4.2,.5,BLK)],[scr(4.6,2)]);part(s<0?'fsl':'fsr',put(C,q,fx(s<0?341:1133),fy(635),Z+.4),{turn:1})}
  const l=[],hd=(y0,rows)=>{for(let i=0;i<25;i++)for(let j=0;j<rows;j++)l.push([fx(619.5+i*20.3),fy(y0+j*20.2),.24])};hd(361,8);hd(772,2);const a=G([inst(rb(2.6,2.6,.06,.2,HOLE,0).geometry,HOLE,l)]);C.add(a);part('air',a,{zoom:3,at:[29,95,0]});
  put(C,tx('Camera Control Unit  '+(window.HCU35_OLD?'AK-HCU3550':'AK-HCU355A'),3.6,{align:'right'}),fx(1115),fy(819),.3);
  k.extra('open',C,true)}

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;put(S,R,0,0,-445);const rx=x=>(x-725)/4.41,ry=y=>(866-y)/4.41,r=(o,x,y,z=0)=>put(R,o,rx(x),ry(y),z),wr=(s,x,y,h=2.4,o)=>r(dk(s,h,o),x,y,1.06),rp=(id,o,x,y,z=1,p={})=>part(id,r(o,x,y,z),p);
 const pl=(x0,y0,x1,y1,z=1)=>r(rb((x1-x0)/4.41,(y1-y0)/4.41,z,.6,REAR,.15),(x0+x1)/2,(y0+y1)/2);
 pl(285,338,953,537);pl(955,338,1165,570);pl(285,540,953,865);pl(955,573,1165,865);r(rect(131,1.2,.1,HOLE),621,537,1);r(rect(41.5,1.2,.1,HOLE),1050,571,1);
 for(const [x,y] of [[305,378],[305,517],[305,553],[936,378],[936,517],[936,553],[305,818],[936,840],[1132,603],[1132,804],[987,390],[1130,390],[987,531],[1130,531],[409,382],[550,382],[691,382],[833,382],[409,472],[550,472],[691,472],[833,472],[950,791],[1016,791]])r(scr(x>400&&x<900?2.3:2.9,1.3),x,y,1);
 const box=(x0,y0,x1,y1,g0,g1)=>{const q=(a,b,d,e)=>r(rect(Math.max(.25,(d-a)/4.41),Math.max(.25,(e-b)/4.41),.05,INK),(a+d)/2,(b+e)/2,1.02);q(x0,y0,g0,y0);q(g1,y0,x1,y0);q(x0,y1,x1,y1);q(x0,y0,x0,y1);q(x1,y0,x1,y1)};
 box(342,353,618,428,431,532);box(624,353,900,428,704,822);box(342,444,477,518,354,463);wr('HD/SD SDI IN',481,353,2.9);wr('HD/SD SDI OUT',763,353,2.9);wr('ANA COMPOSITE OUT',409,444,2.1);
 [['RET1',374],['RET2',445],['RET3',515],['RET4',586],['1',653],['2',725],['3',795],['4/PM',867]].forEach(([t,x])=>wr(t,x,368));for(const [t,x,y] of [['1',372,459],['2/PM',445,459],['WFM OUT',516,443],['PROMPT IN 1',588,443],['PROMPT IN 2',797,443],['REF2',797,458.5],['SYNC OUT',867,443]])wr(t,x,y,2.2);wr('REF1',692,443,2.9);r(rect(8,.25,.05,INK),692,490,1.02);
 const X8=[374,445,515.5,586,656.5,727,797.5,868],b=()=>c.sdi(false,13.8);X8.forEach((x,i)=>{rp(i<4?'ret'+(i+1):'sdi'+(i-3),b(),x,400);rp(['comp1','comp2','wfm','prompt1','refa','refb','prompt2','sync'][i],b(),x,490)});
 {const g=new T.Group;for(const x of [320,921])put(g,tube([[0,11.7,0],[0,11.7,15],[0,11,19],[0,8,20.4],[0,4,20.5],[0,-4,20.5],[0,-8,20.4],[0,-11,19],[0,-11.7,15],[0,-11.7,0]],1.9,CH,.2,70),rx(x),ry(447.5),1);R.add(g);part('pull',g,{zoom:4,at:[rx(921),ry(447.5),18]})}
 /* fan: dark openings around the solid middle */
 {const a=85/4.41,ch=27/4.41,g=G([k.ext(k.shape([[-a+ch,a],[a-ch,a],[a,a-ch],[a,-a],[-a,-a],[-a,a-ch]].map(([x,y])=>[x,y])),.06,HOLE,0)]);for(const s of [-1,1]){const q=k.ext(k.shape([[0,0],[9,0],[0,9]]),.1,REAR,0);q.rotation.z=s<0?0:PI/2;put(g,q,s*a,-a,.02)}for(const [t,w2] of [[PI/4,6.8],[3*PI/4,6.8],[-PI/2,7]]){const q=rect(17,w2,.12,REAR);const o=new T.Group;put(o,q,14.4,0,0);o.rotation.z=t;put(g,o,0,0,.04)}put(g,k.cyl(55/4.41,.2,REAR),0,0,.04);rp('fan',g,1060,460,1.02,{zoom:4})}
 /* camera connector */
 wr('CAMERA',403,551,2.7);wr('220V  ~',469,556,2);wr('50/60Hz 1.2A',480,566,2);{const g=c.lemo();g.children[0].rotation.z=PI/2;rp('camera',g,403,650,1,{zoom:4})}
 {const cap=G([lz([[12.5,6],[12.5,26],[11.8,26.4],[12.8,28],[11.8,29.4],[12.8,31],[12.6,32],[12.6,36.5],[9.5,39],[.01,39]],BLK,.5)]),cord=tube([[0,-12,33],[0,-17,31],[0,-20,20],[1,-28,13],[5,-36,11],[14,-40,9],[23,-38,8.5],[26.4,-31,8.5],[26.6,-20,8],[26.6,-10,4],[26.6,-4,2.6]],.9,BLK,.3,90);const g=G([cap],[cord]);rp('cap',g,403,650,1,{zoom:4});k.extra('cap',g)}
 r(scr(3.3,2),520,650,1);const ar=(x,y,a)=>{const q=k.ext(k.shape([[-.9,.2],[0,1.4],[.9,.2],[.35,.2],[.35,-1.4],[-.35,-1.4],[-.35,.2]]),.04,INK,0);q.rotation.z=a;r(q,x,y,1.01)};ar(327,553,PI/2);ar(914,553,-PI/2);ar(520,628,PI);ar(305,795,PI);ar(960,840,PI/2);ar(1137,627,0);ar(1137,826,0);
 /* sound outputs: male, key to the left */
 const xm=()=>{const g=G([k.ring(10.7,8.7,3,NI)],[k.cyl(8.8,.2,HOLE),0,0,.2],[rect(.6,4.6,.8,NI),-4,0,.3]);for(const [x,y] of [[7.9,7.9],[-7.9,-7.9]])put(g,k.cyl(3,1.2,NI),x*1.33,y,0),put(g,scr(2.3,.8),x*1.33,y,1.2);for(const [x,y] of [[0,4.1],[4.1,0],[0,-4.1]])put(g,lz([[1.2,0],[1.2,1.8],[.7,2.4],[.01,2.5]],NI),x,y,.3);return g};
 wr('MIC1',556,559);wr('MIC2',702,559);rp('mic1',xm(),604,606);rp('mic2',xm(),749.5,606);wr('ROP',566,678);wr('MSU',711,679);wr('12V  ⎓',651,717,1.9);wr('1.0A',645,727,1.9);const hr=()=>{const g=G([k.ring(7,5.6,4.2,CH)],[k.cyl(5.7,.2,INS),0,0,.4],[k.ring(5.5,4.9,3.4,CH),0,0,.4],[k.cyl(4.6,2.6,INS),0,0,.4]),l=[[-1.5,2.8],[0,2.8],[1.5,2.8],[-2.7,.0],[-.9,0],[.9,0],[2.7,0],[-1.5,-2.8],[0,-2.8],[1.5,-2.8]].map(([x,y])=>[x,y,3.03]);g.add(inst(new T.CircleGeometry(.55,14),mt('#8d7440',{metalness:.6}),l),inst(new T.CircleGeometry(.36,12),HOLE,l.map(([x,y,z])=>[x,y,z+.02])));return g};rp('rop',hr(),603,703);rp('msu',hr(),749,703);
 wr('PC',853,644.5);rp('pc',c.lan(),852.5,693);
 /* D-sub sockets: the contacts are holes */
 const ds=(a,rows,cw)=>{const q=(w,h,e)=>[[-w+1.3,-h,e],[w-1.3,-h,e],[w,h,e],[-w,h,e]],g=G([rb(cw/4.41,54/4.41,.2,.4,mt('#8f8d86',{metalness:.5,roughness:.5}),.05)],[plate(q(a,4.4,2),5,CH,.3)],[plate(q(a-.9,3.6,1.6),5.1,INS,.05)]),l=[];rows.forEach((n,j)=>{for(let i=0;i<n;i++)l.push([(i-(n-1)/2)*(a*2-5)/(rows[0]-1),j?-1.35:1.35,5.2])});g.add(inst(new T.CircleGeometry(.72,14),mt('#8d7440',{metalness:.6}),l),inst(new T.CircleGeometry(.46,12),HOLE,l.map(([x,y,z])=>[x,y,z+.02])));return g},nut=()=>G([k.cyl(2.9,4.6,CH,{seg:6})],[k.cyl(1.3,.05,HOLE),0,0,4.62]);
 wr('COMMUNICATION',454,750);wr('WFM CONT / AUX',674,750);wr('TRUNK',843,750);
 for(const [id,x,a,rows,cw,d] of [['com',449,18.6,[13,12],185,104],['wcont',671.5,12.2,[8,7],124,73.5],['trunk',841.5,8.2,[5,4],90,55.5]]){const g=G([ds(a,rows,cw)]);for(const s of [-1,1])put(g,nut(),s*d/4.41,0,0);rp(id,g,x,786)}
 /* power side */
 wr('12V  ⎓  IN',976,588,2.3);wr('~ IN',1088,588,2.3);
 r(rb(24.4,26.4,.4,1.2,mt('#96948d',{metalness:.5,roughness:.5}),.1),981,659,1);
 {const g=G([rb(21.4,23.6,1.8,1,NI,.3)],[k.ring(8.9,8.1,3,NI),0,.6,0],[k.cyl(8.2,.3,HOLE),0,.6,1.7],[rect(4,.6,.9,NI),0,6.4,1.9],[scr(2.4,.8),8,9.6,1.8],[scr(2.4,.8),-8.1,-8.3,1.8]);for(const [x,y] of [[-4.1,.4],[3.9,2.4],[2,-1.8],[-2,-3.6]])put(g,lz([[1,0],[1,2],[.6,2.6],[.01,2.7]],NI),x,y,1.9);rp('dc',g,981,659,1.2)}
 for(const [x,t] of [[917,'-'],[969,'+']]){r(k.ring(1.4,1.15,.04,INK),x,740,1.01);wr(t,x,740,2)}r(k.ring(3.6,3.3,.04,INK),943,740,1.01);r(rect(2,.25,.05,INK),928,740,1.01);r(rect(1.8,.25,.05,INK),959,740,1.01);for(const [x,y] of [[934,740],[952,740],[939,747],[948,747]])r(k.ring(.55,.32,.04,INK),x,y,1.01);r(rect(.25,17,.05,INK),981,748,1.01);wr('BREAKER',980,764.5,2.3);
 rp('breaker',G([k.ring(2.3,1.5,1.4,CH)],[k.cyl(1.5,3,dullc('#a9b52a'),{top:1.2})]),981,791);
 {const D=dullc('#0b0b0d'),g=G([plate([[-6,-25.4,2],[6,-25.4,2],[13.6,-15,2],[13.6,15,2],[6,25.4,2],[-6,25.4,2],[-13.6,15,2],[-13.6,-15,2]],2.2,D,.4)],[rb(21,28.6,4.6,2,D,.5)],[k.ext(k.shape(rc([[-8,-8,1.4],[-3.6,-12,1.4],[7.4,-12,1.6],[7.4,12,1.6],[-3.6,12,1.4],[-8,8,1.4]],4)),.2,HOLE,0),0,0,4.5]);for(const [x,y] of [[3.6,6],[-.6,0],[3.6,-6]])put(g,rect(4,1.8,1.4,CH),x,y,4.6);for(const s of [-1,1]){put(g,scr(2.7,1.2),0,s*20,2.2);put(g,rb(3,3.4,4,.6,CH,.2),0,s*16,2.2)}
  g.add(tube([[0,16,5],[0,15.4,22],[0,15,38],[0,13.6,40],[0,9,40.2],[1,7.7,39.8],[7,7.8,37.6],[14,7.6,34.8],[16,5.6,34.2],[16,0,34.1],[16,-5.6,34.2],[14,-7.6,34.8],[7,-7.8,37.6],[1,-7.7,39.8],[0,-9,40.2],[0,-13.6,40],[0,-15,38],[0,-15.4,22],[0,-16,5]],1.1,CH,.15,200));rp('ac',g,1086,712,1,{zoom:4,at:[0,0,20]})}
 wr('SIGNAL',1001,832,2.3);wr('GND',1001,845,2.3);{for(const x of [1031,1038.5,1046]){const q=rect(.25,2,.04,INK);q.rotation.z=-.4;r(q,x,853,1.01)}r(rect(5,.25,.04,INK),1040,848,1.01);r(rect(.25,1.6,.04,INK),1042,844,1.01)}rp('gnd',G([k.ring(4.6,3.4,.4,CH)],[scr(3.9,2.6)]),1042,822);
 /* ledge along the lower edge: 10 mm out, then up */
 {const g=new T.Group;put(g,rb(132,1.2,10,.4,REAR,.1),0,.8,0);put(g,holed([[-66,0,.4],[66,0,.4],[66,8,1.6],[-66,8,1.6]],[],1.2,REAR),0,0,8.8);for(const x of [407,835])put(g,rect(16,4,.1,mt('#d6d4cc',{metalness:.5,roughness:.35})),rx(x)-rx(621),1.9,10.1);put(g,G([k.ring(2.6,1.5,.5,NI)],[k.cyl(1.5,.1,HOLE)]),rx(725)-rx(621),5,10);r(g,621,866,0);part('ledge',g,{zoom:3,at:[0,4,10]})}
};
window.HCU35_VIEWS={hero:{n:'Overview',az:34,el:20,d:19,t:[0,0,0]},front:{n:'Front',az:0,el:2,d:9.6,t:[0,0,7.2]},ctl:{n:'Controls',az:0,el:4,d:5.4,t:[.6,-.4,7]},rear:{n:'Rear',az:180,el:3,d:10.4,t:[0,0,-7.4]},io:{n:'Camera and control',az:180,el:4,d:6.4,t:[1.2,-.9,-7.4]},vid:{n:'Video sockets',az:180,el:4,d:6,t:[.9,.9,-7.4]},left:{n:'Handle side',az:-90,el:8,d:19,t:[0,0,0]}};
