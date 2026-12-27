/* The three Riedel SimplyLive backend servers in millimeters, 1 unit = 40 mm (S).
   Every position was read from the front and rear drawings in Riedel's data sheets (SLPS-FLEX-SM2-8X4TB-3G2C2, SM2-5X4TB-2G2C, SL4-8X4TB-4G2C2) and scaled to the sizes in the same data sheets.
   Points are written in the pixels of those drawings; pt() turns them into millimeters. */
window.VB_MODEL=dev=>k=>{
 const R=RIEDEL(k),{T,S,b,put,blk,steel,gold,rb,cyl,ring,flat,lathe,ext,poly,rrs}=R,/* the scene lights matt paint strongly, so the colors read from the drawings go in darker */body=c=>R.body('#'+new T.Color(c).multiplyScalar(.64).getHexString()),big=dev=='sl4',W=big?440:437,H=big?173:89,D=big?610:648,HOLE=body('#08090a');
 const met=(c,r=.5,m=.35)=>k.mat('#'+new T.Color(c).multiplyScalar(.6).getHexString(),{metalness:m,roughness:r,envMapIntensity:.5}),nick=met('#b4b3ae',.34,.8),tef=body('#efece6'),TAN=body('#b9ab95'),TANL=body('#cfc4b1'),TAND=body('#9a8d79'),GR=body('#8f9194'),LG=body('#b5b4ae'),LGD=body('#96958f'),BK=body('#1c1d1f'),LEV=body('#5b4246'),BLU=body('#5d8cb8'),USB=body('#1f6fc4'),TEAL=body('#1c8480'),VB=body('#2a72c8'),LIME=body('#a4d40e');
 const ns=o=>{o.traverse(q=>{q.receiveShadow=false});return o},copy=f=>{let p;return()=>{p=p||f();return p.clone()}};
 const box=new T.Group;k.scene.add(box);k.put(box,k.rbox(W*S,H*S,(D-1)*S,1*S,big?body('#17181a'):body('#2a2b2e'),.4*S),0,0,-(D-.5)*S);
 k.part('body',box,{zoom:18,az:-.55,el:.45});
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S);
 const Fpx=big?{cx:386.5,cy:140,q:440/687,qy:.636}:{cx:1188.5,cy:221.5,q:437/2190,qy:89/437},Rpx={sm3:{cx:996,cy:466.5,q:437/1952,qy:89/387},sm2:{cx:989,cy:370.5,q:437/1942,qy:89/375},sl4:{cx:1192.5,cy:615,q:440/2101,qy:173/830}}[dev];
 const pt=(P,x,y)=>[(x-P.cx)*P.q,-(y-P.cy)*P.qy];
 const kit=(g,P)=>{const at=(x,y)=>pt(P,x,y),mm=v=>v*P.q;
  const api={at,mm,add:(o,x,y,z=0)=>put(g,ns(o),at(x,y),z),
   bx:(x0,x1,y0,y1,d,m,z=0,rr=.4)=>api.add(rb((x1-x0)*P.q,(y1-y0)*P.qy,d,Math.min(rr,(y1-y0)*P.qy/2-.05,(x1-x0)*P.q/2-.05),m,.15),(x0+x1)/2,(y0+y1)/2,z),
   holes:(pts,w,h,z,rr=.25,m=HOLE)=>{const ge=new T.ShapeGeometry(rrs(w,h,Math.min(rr,w/2-.02,h/2-.02)*1),3),o=b.merge(pts.map(p=>{const [x,y]=at(...p);return[ge,x*S,y*S,z*S]}),m);o.castShadow=o.receiveShadow=false;g.add(o);return o},
   grid:(x0,x1,nx,y0,y1,ny,w,h,z,rr,skip)=>{const l=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=nx>1?x0+(x1-x0)*i/(nx-1):x0,y=ny>1?y0+(y1-y0)*j/(ny-1):y0;if(!skip||!skip(x,y,i,j))l.push([x,y])}return api.holes(l,w,h,z,rr)},
   grp:(id,o)=>{const q=new T.Group;g.add(q);const a=kit(q,P);a.g=q;a.done=(x,y,z=0)=>k.part(id,q,{zoom:4.5,at:[at(x,y)[0]*S,at(x,y)[1]*S,z*S],...o});return a}};return api};
 /* small parts */
 const mb=au=>{const g=new T.Group,m=au?gold:nick;g.add(lathe([[3.5,0],[3.5,1.4],[2.9,1.8],[2.9,7.4],[2.6,7.8],[2.2,7.4],[2.2,2]],m,24));k.put(g,flat(cyl(2.2,.2,tef)),0,0,3.4*S);k.put(g,cyl(.55,2.6,gold,{seg:10}),0,0,3.4*S);for(const d of [-1,1]){const p=cyl(.45,.7,m,{seg:8});k.put(g,p,d*2.9*S,0,5.6*S).rotation.y=d*Math.PI/2}return g},mbN=copy(()=>mb(0)),mbG=copy(()=>mb(1));
 const bnc=()=>{const g=new T.Group;g.add(lathe([[6.4,0],[6.4,1.2],[5,1.6],[4.8,2],[4.8,12.4],[4.4,12.8],[4,12.4],[4,3]],nick,30));k.put(g,flat(cyl(4,.2,tef)),0,0,9*S);k.put(g,cyl(1,3.4,gold,{seg:12}),0,0,9*S);for(const a of [0,Math.PI]){k.put(g,cyl(.9,1.2,nick,{seg:10}),Math.cos(a)*4.8*S,0,8.6*S).rotation.y=Math.cos(a)*Math.PI/2}return g};
 const scr=q=>R.scw(q),thumb=()=>{const g=new T.Group;g.add(lathe([[4.6,0],[4.6,4.6],[4.2,5.2],[0,5.2]],BLU,30));for(const a of [0,1])k.put(g,k.box((a?1:4.6)*S,(a?4.6:1)*S,.2*S,'#d9e2ea'),0,0,5.25*S);return g};
 /* DisplayPort-shaped output on a video card */
 const dpP=copy(()=>{const g=new T.Group,s=q=>poly([[-7.3,-2.5],[7.3,-2.5],[7.3,.9],[5.6,2.6],[-7.3,2.6]].map(p=>p.map(v=>v*q)));g.add(ext(s(1.12),1.5,steel,.2));k.put(g,flat(ext(s(1),.1,blk,0)),0,0,1.5*S);k.put(g,k.box(11.4*S,1.2*S,.5*S,'#3b3e41'),-.4*S,-.3*S,1.6*S);const l=[];for(let i=0;i<10;i++)l.push([new T.BoxGeometry(.4*S,.25*S,.1*S),(-5+i*1.06)*S,.5*S,1.86*S]);g.add(b.merge(l,gold));return g});
 const usb3=(w=13.6,h=6.2)=>{const g=new T.Group;g.add(k.frame(w*S,h*S,.6*S,.4*S,2.2*S,steel));g.add(flat(k.rbox((w-.8)*S,(h-.8)*S,.2*S,.2*S,blk,0)));k.put(g,k.box((w-2.6)*S,2*S,1.6*S,USB),0,.7*S,.9*S);const l=[];for(let i=0;i<4;i++)l.push([new T.BoxGeometry(1.1*S,.1*S,1*S),(-3.75+i*2.5)*S,-.35*S,1.1*S]);g.add(b.merge(l,gold));return g};
 const hex=()=>{const g=new T.Group,h=new T.CylinderGeometry(2.7*S,2.7*S,4*S,6);h.rotateX(Math.PI/2);const o=k.mesh(h,nick);o.position.z=2*S;g.add(o);k.put(g,flat(cyl(1.4,.1,blk)),0,0,4*S);return g};
 /* D-sub socket of any size, lying down. rows: contacts per row */
 const dsub=(w,h,rows,insert,male)=>{const g=new T.Group,Dd=(q,dd,m,zz)=>{const c=w/2*q,e=h/2*q;k.put(g,ext(poly([[-c,e],[-c+h*.16,-e],[c-h*.16,-e],[c,e]]),dd,m,.25),0,0,zz*S)};Dd(1.06,.9,steel,0);Dd(1,5,nick,.9);Dd(.93,.15,insert,5.9);const l=[],n=rows.length;rows.forEach((c,j)=>{for(let i=0;i<c;i++){const q=new T.CylinderGeometry(.5*S,.5*S,(male?1.4:.12)*S,8);q.rotateX(Math.PI/2);l.push([q,(i-(c-1)/2)*(w*.86/Math.max(...rows))*S,((n-1)/2-j)*h*.3*S,(male?6.7:6.12)*S])}});g.add(b.merge(l,male?nick:HOLE));return g};
 const net=(up)=>R.rj(big?16:16.4,big?14.6:15.4,up,['#2fd36a','#2fd36a']);

 if(!big){
  /* ---------- front of the two 2RU servers ---------- */
  const F=kit(f,Fpx),EAR=met('#8f9092',.45,.3);
  for(const d of [0,1]){const x=v=>d?2377-v:v,e=F.grp(d?'handle':'handle',{zoom:7});e.bx(Math.min(x(3),x(92)),Math.max(x(3),x(92)),6,437,9,EAR,-7,1.6);e.bx(Math.min(x(18),x(77)),Math.max(x(18),x(77)),28,203,7,met('#b9babb',.28,.6),2,1.2);e.done(x(47),110,6);}
  {const q=F.grp('led');q.add(ns(cyl(2.8,1,body('#b03030'))),47,393,2);q.done(47,393,2)}
  F.bx(2297,2361,262,427,.5,body('#626466'),2,1);{const t=k.text('RIEDEL',{h:5*S,color:'#e8e9ea',w:700});t.rotation.z=-Math.PI/2;put(f,t,F.at(2329,345),2.65)}
  F.bx(95,2282,4,440,.8,body('#1d1c1e'),0,1);
  for(let r0=0;r0<3;r0++)for(let c=0;c<4;c++){const X=106+c*542.5,Y=18+r0*140.5,q=F.grp('drive',{zoom:6});q.bx(X,X+532,Y,Y+131,2,body('#3b3b3c'),.8,.6);q.bx(X+15,X+474,Y+16,Y+119,.5,body('#1f1e20'),2.8,.4);q.bx(X+21,X+468,Y+22,Y+113,1.3,body('#434344'),2.9,.4);
   const hx=[];for(const [a,e] of [[168,.24],[360,.24],[264,.5],[168,.77],[360,.77]]){const s=poly([[-10.8,0],[-5,-4.2],[5,-4.2],[10.8,0],[5,4.2],[-5,4.2]]);const [x,y]=F.at(X+a,Y+16+103*e);hx.push([new T.ShapeGeometry(s),x*S,y*S,4.25*S])}const m=b.merge(hx,body('#19181a'));m.castShadow=false;q.g.add(m);
   for(const y of [33,63])q.add(flat(cyl(2,.3,body('#1d1c1e'))),X+508,Y+y,2.8);q.done(X+266,Y+66,4)}
  /* ---------- rear ---------- */
  const three=dev=='sm3',G=kit(r,Rpx),dy=three?0:-1,Y=three?y=>y:y=>(y-273)*375/387+183;/* the frame is the same in both drawings */
  const BXY=(g,x0,x1,y0,y1,...a)=>g.bx(x0,x1,Y(y0),Y(y1),...a),X=three?x=>x:x=>x-8+(x<600?0:(x-600)*-.002);
  const bx=(g,x0,x1,y0,y1,...a)=>g.bx(X(x0),X(x1),Y(y0),Y(y1),...a),ad=(g,o,x,y,z)=>g.add(o,X(x),Y(y),z),gr=(g,x0,x1,nx,y0,y1,ny,...a)=>g.grid(X(x0),X(x1),nx,Y(y0),Y(y1),ny,...a);
  bx(G,20,1972,273,660,.6,TAND,0,.6);bx(G,20,1972,273,291,2.2,TANL,.2,.6);
  for(const [y0,y1,i0] of [[278,470,341],[472,660,530]]){const q=G.grp('psu',{zoom:6}),m=y0-278;bx(q,25,392,y0,y1,1.6,TAN,.6,.8);
   bx(q,40,98,y0+14,y0+44,7,LEV,2.2,.6);bx(q,40,60,y0+44,y0+56,4,LEV,2.2,.4);for(const x of [142,176])ad(q,flat(cyl(2.5,.1,blk)),x,y0+39,2.3);
   ad(q,R.iec(32.5,24.5),132,i0+54,2.2);
   /* fan behind its square grid */
   {const [cx,cy]=[298,y0+97],w=39,ho=new T.Group;ho.add(flat(k.rbox(w*S,40*S,.1*S,1*S,blk,0)));for(let i=0;i<9;i++){const a=i/9*Math.PI*2,bl=flat(k.box(12*S,4.2*S,.15*S,body('#26282b')));bl.rotation.z=a+.3;k.put(ho,bl,Math.cos(a)*13*S,Math.sin(a)*13*S,.08*S)}k.put(ho,flat(cyl(8,.35,body('#d9dadb'))),0,0,.1*S);for(const v of [-15.2,-9.1,-3,3,9.1,15.2]){const L1=Math.sqrt(19.5*19.5-v*v)*2;k.put(ho,k.box(1.3*S,L1*S,.6*S,TAN),v*S,0,.5*S);k.put(ho,k.box(L1*S,1.3*S,.6*S,TAN),0,v*S,.5*S)}ad(q,ho,cx,cy,2.2)}
   for(const [x,y] of [[222,24],[371,24],[222,170],[371,170]])ad(q,scr(2.1),x,y0+Math.min(y,y1-y0-20),2.4);
   /* handle: along the bottom and up the right side */
   {const p=[[30,y0-0+70],[22,y0+160],[34,y1-12],[350,y1-12],[380,y1-26],[382,y0+72]].map(a=>{const t=G.at(X(a[0]),Y(a[1]));return new T.Vector3(t[0]*S,t[1]*S,8*S)});p[0].z=p[5].z=2.4*S;const t=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'centripetal'),60,1.7*S,10),TANL);ns(t);q.g.add(t)}
   for(const x of [32,388])bx(q,x-9,x+9,y0+70,y0+122,3,TAND,1.6,.8);q.done(X(215),Y((y0+y1)/2),3)}
  bx(G,409,414,280,655,.4,HOLE,.5,.1);
  {const q=G.grp('gpio',{zoom:5});bx(G,416,569,280,656,1.2,TAN,.6,.6);
   gr(G,430,556,7,296,642,17,3.7,3.7,1.86,.5,(x,y)=>x>X(446)&&x<X(540)&&y>Y(290)&&y<Y(630)&&!(y<Y(300)||(y<Y(365)&&Math.abs(x-X(493))>34)));
   ad(G,flat(cyl(3.7,.1,blk)),493,328,1.82);bx(q,462,524,372,617,.6,TANL,1.8,.6);const o=dsub(38.5,9,[13,12],body('#1a1b1c'));o.rotation.z=-Math.PI/2;ad(q,o,490,494,2.4);ad(q,hex(),490,386,2.4);ad(q,hex(),490,602,2.4);q.done(X(490),Y(494),6)}
  /* left riser */
  bx(G,576,1042,280,565,.9,TAN,.6,.8);bx(G,640,1042,276,292,3,TANL,.6,.6);bx(G,586,1034,292,558,.2,TAND,1.4,.4);
  const card=(id,outs,y,hy,x0,x1,hx)=>{const q=G.grp(id,{zoom:6});bx(q,x0,x1,y-34<292?294:y-34,y+18<0?0:y+20,.8,GR,1.4,.3);for(const x of outs)ad(q,dpP(),x,y+3,2.2);if(hy)gr(q,hx[0],hx[1],hx[2],hy,hy,1,4,2.9,2.24,.9);q.done(X((x0+x1)/2),Y(y),3)};
  const rod=(x0,x1,y,n)=>{bx(G,x0,x1,y-7,y+7,.7,TANL,1.4,1.5);gr(G,x0+10,x1-10,n,y,y,1,2,1.7,2.14,.4)},blank=(x0,x1,y0,y1,n)=>{bx(G,x0,x1,y0,y1,.8,GR,1.4,.3);gr(G,x0+12,x1-12,n,y0+(y1-y0)*.31,y1-(y1-y0)*.31,2,4.1,3.4,2.24,1)};
  card('video',[632,736,839,941],327,302,587,1033,[602,948,16]);rod(592,1030,362,33);blank(587,1033,380,435,20);
  const slot=(q,x,y,h=9.6,w=2.4)=>q.holes([[X(x),Y(y)]],w,h,2.26,1);
  const sdi=(q,x,y,n)=>{const w=G.grp(n=='R'?'ref':'sdi',{zoom:2.6});ad(w,n=='R'?mbG():mbN(),x,y,2.2);w.done(X(x),Y(y),6)};
  if(three){rod(680,1030,451,26);bx(G,587,1033,466,527,.8,GR,1.4,.3);bx(G,586,1034,530,553,.7,TAN,1.4,.3);
   for(const x of [599,611,624,722,735,748,1016])slot(G,x,494,x>1000?7:9.6);{const o=ring(6.2,5,.2,HOLE);ad(G,o,670,499,2.2);ad(G,flat(cyl(1.1,.1,HOLE)),698,484,2.22);ad(G,flat(cyl(1.1,.1,HOLE)),698,514,2.22)}
   [[776,508],[828,508],[881,508],[933,508],[987,508,'R'],[801,481],[854,481],[907,481],[960,481]].forEach(a=>sdi(G,...a));bx(G,642,680,540,545,.1,HOLE,2.1,.3)}
  else{rod(680,1030,451,26);bx(G,590,620,449,454,.1,HOLE,1.65,.3);blank(587,1033,474,529,20);bx(G,642,680,540,545,.1,HOLE,2.1,.3);bx(G,586,1034,532,553,.7,TAN,1.4,.3)}
  /* network card under it */
  bx(G,577,925,572,656,.5,HOLE,.6,.3);bx(G,582,922,574,650,.7,LGD,1.1,.4);
  {const q=G.grp('net10',{zoom:3.6});for(const x of [658,760])ad(q,net(1),x,615,1.8);q.done(X(709),Y(615),6)}gr(G,815,850,3,592,638,4,2.1,2.1,1.86,.3);gr(G,884,914,3,583,583,1,2,2,1.86,.3);gr(G,884,914,3,652,652,1,2,1.4,1.86,.3);ad(G,ns(thumb()),895,622,1.8);
  /* middle */
  gr(G,1060,1078,2,305,545,13,3.6,3.7,.64,.6);gr(G,1300,1322,2,305,545,13,3.6,3.7,.64,.6);
  bx(G,1096,1284,286,570,.7,TAN,.6,.8);gr(G,1115,1260,8,322,545,12,3.6,3.7,1.36,.6,(x,y)=>x>X(1145)&&x<X(1238)&&y>Y(480));
  for(const [x,y] of [[957,592],[1414,595]]){bx(G,x-24,x+24,y-26,y+26,.6,TANL,.6,1.6);ad(G,scr(2.6),x,y,1.2)}
  {const q=G.grp('ipmi',{zoom:3.2});ad(q,R.rj(16,11.6,1,['#2fd36a','#2fd36a']),1188,520,1.6);q.done(X(1188),Y(520),6)}{const q=G.grp('usb',{zoom:3.2});for(const y of [567,604])ad(q,usb3(14.4,6.2),1188,y,1.4);q.done(X(1188),Y(585),4)}
  {const q=G.grp('vga',{zoom:3.4});bx(q,1003,1141,578,628,1,body('#c3c4c5'),.7,.8);bx(q,1028,1116,581,626,5,body('#b3b5b6'),1.7,1.6);bx(q,1048,1096,592,615,.4,body('#a4a6a7'),6.7,.8);for(const x of [1014,1130])ad(q,ns(cyl(2.3,1.4,nick)),x,603,1.7);q.done(X(1072),Y(603),4)}
  {const q=G.grp('serial',{zoom:3.4});bx(q,1240,1366,582,624,.6,steel,.7,1.2);ad(q,dsub(17,8.6,[5,4],body('#1a1b1c'),1),1303,603,1.3);for(const x of [1249,1357])ad(q,hex(),x,603,1.2);q.done(X(1303),Y(603),6)}
  bx(G,1450,1482,611,625,.2,HOLE,.7,1);
  /* right riser */
  bx(G,1340,1846,280,565,.9,TAN,.6,.8);bx(G,1348,1846,276,292,3,TANL,.6,.6);bx(G,1346,1842,295,560,.2,TAND,1.4,.4);
  const rc=(y)=>{card('video',[1480,1580,1684,1787],y+15,y+47,1348,1840,[1458,1824,17]);ad(G,scr(1.9),1435,y+49,2.2)};
  const sd=(y,ys,yl)=>{bx(G,1348,1840,y,y+61,.8,GR,1.4,.3);slot(G,1366,y+32,8);for(const x of [1662,1679,1696,1713,1793,1808,1824])slot(G,x,y+28,x>1700&&x<1720?4:9);[[1399,ys,'R'],[1455,ys],[1511,ys],[1567,ys],[1623,ys],[1427,yl],[1482,yl],[1539,yl],[1595,yl]].forEach(a=>sdi(G,...a));ad(G,scr(1.7),1711,y+43,2.2);const q=G.grp('ltc',{zoom:3});ad(q,bnc(),1752,y+31,2.2);q.done(X(1752),Y(y+31),8)};
  if(three){rc(321);rod(1352,1836,391,36);rc(409);rod(1352,1720,480,28);sd(495,512,538)}else{rc(321);rod(1352,1836,389,36);sd(407,425,451);rod(1352,1720,482,28);blank(1348,1840,498,556,22)}
  bx(G,1884,1962,290,565,.8,TANL,.6,.6);gr(G,1899,1948,3,330,540,11,3.6,3.7,1.46,.6,(x,y,i)=>i==2&&[405,549].some(v=>Math.abs(y-Y(v))<18));for(const y of [405,549])ad(G,flat(cyl(1.6,.1,HOLE)),1940,y,1.42);
  bx(G,1500,1962,572,656,.5,HOLE,.6,.3);bx(G,1530,1955,574,650,.8,TAN,1.1,.4);gr(G,1552,1874,17,600,630,3,3.7,3,1.96,.6);ad(G,ns(thumb()),1926,622,1.9);gr(G,1908,1946,3,583,583,1,2,2,1.96,.3);
 }else{
  /* ---------- front of the 4RU server ---------- */
  const F=kit(f,Fpx),PL=body('#0b0b0c'),GY=body('#5a5a59');
  F.bx(43,730,4,276,2,PL,0,2);
  for(const x of [22.5,749.5]){const q=F.grp('handle',{zoom:9});q.bx(x-19.5,x+19.5,4,276,3,PL,-1,2);q.bx(x-12,x+12,56,221,3,GY,14,2);for(const y of [62,215])q.bx(x-9,x+9,y-6,y+6,13,GY,2,1);for(const y of [33,246])q.add(R.scw(6),x,y,2);q.done(x,138,12)}
  {const q=F.grp('usbf',{zoom:4});for(const x of [518,546,598,626]){q.bx(x-13,x+13,33,47,.8,body('#6a6a69'),2,.4);q.bx(x-11.5,x+11.5,40,44.5,.6,body('#b4b4b3'),2.4,.2)}q.done(572,40,3)}
  {const q=F.grp('power',{zoom:4,press:1});q.add(ns(lathe([[9.6,0],[9.6,1],[8.8,2],[0,2]],body('#77777a'),40)),685,43,2);q.add(ns(ring(6.8,4.5,.4,body('#e8641b'))),685,43,4.15);q.add(ns(ring(2.7,1.6,.4,body('#e8641b'))),685,43,4.15);q.done(685,43,4)}
  {const q=F.grp('plate',{zoom:12});for(const [a,c] of [[85,262],[296,472],[507,683]])q.bx(a,c,76,144,1,GY,2,8);q.done(384,110,3)}
  for(const y of [185,229])for(const x of [51,220,388,557]){const q=F.grp('drive',{zoom:6});q.bx(x,x+161,y,y+40,1.4,body('#555554'),2,.4);const P=(a,c)=>{const t=F.at(x+a,y+c);return[t[0]*S,t[1]*S]},s=new T.Shape;s.moveTo(...P(2,5));s.quadraticCurveTo(...P(68,13),...P(135,5));s.lineTo(...P(135,36));s.quadraticCurveTo(...P(68,28),...P(2,36));s.closePath();const lv=k.ext(s,3.4*S,body('#737373'),.4*S);lv.position.z=3.4*S;ns(lv);q.g.add(lv);for(const a of [42,61,81,100])q.bx(x+a-1.7,x+a+1.7,y+12,y+29,.8,body('#141414'),6.9,.3);
   const t=new T.Shape,A=(a,c)=>{const v=F.at(x+a,y+c);return[v[0]*S,v[1]*S]};t.moveTo(...A(116,21));t.lineTo(...A(123,17));t.lineTo(...A(123,25));t.closePath();const tr=flat(k.ext(t,.4*S,body('#c4161f'),0));tr.position.z=7.2*S;q.g.add(tr);q.bx(x+129,x+137.5,y+10,y+32,5,body('#c4161f'),3.4,.4);q.done(x+80,y+20,5)}
  /* ---------- rear ---------- */
  const G=kit(r,Rpx);G.bx(142,2243,200,1030,.6,LG,0,1);G.bx(142,2243,200,250,3,body('#2a2a2b'),.2,.6);
  const round=(l,rr,z)=>{const ge=new T.CircleGeometry(rr*S,14),o=b.merge(l.map(p=>{const [x,y]=G.at(...p);return[ge,x*S,y*S,z*S]}),HOLE);o.castShadow=o.receiveShadow=false;r.add(o)};
  {const l=[];[[287,707],[319,724],[351,707]].forEach(([y,x0])=>{for(let i=0;i<43;i++)l.push([x0+i*33.2,y])});round(l,2.6,.66)}
  for(const [x,y] of [[775,399],[1414,399],[2110,399],[184,268],[298,373]])G.add(scr(3),x,y,.6);
  {const q=G.grp('ltc',{zoom:3.6});q.add(ns(lathe([[12,0],[12,1.4],[11.4,2.2],[10,2.2],[9.4,1.4],[9,.2]],body('#17181a'),40)),242,320,.6);q.add(flat(cyl(9.2,.2,body('#0c0d0e'))),242,320,.7);for(const [dx,dy] of [[-4,0],[4,0],[0,4.4]]){const c=ns(ring(1.7,1,.5,body('#3a3b3d')));const p=G.at(242,320);put(q.g,c,[p[0]+dx,p[1]+dy],.9);const h=flat(cyl(1,.1,blk));put(q.g,h,[p[0]+dx,p[1]+dy],.95)}q.bx(214,270,378,400,1.2,LGD,.6,2);q.done(242,320,3)}
  {const q=G.grp('gpio',{zoom:4.4});q.bx(330,652,292,352,.7,steel,.6,1);q.add(dsub(47,10.4,[13,12],body('#1a1b1c')),491,322,1.3);for(const x of [350,630])q.add(hex(),x,322,1.2);q.done(491,322,6)}
  /* power supplies: fan on the left, mains inlet with its latch on the right */
  for(const y of [677,905]){const q=G.grp('psu',{zoom:6.4});q.bx(195,580,y-107,y+107,1.4,LGD,.6,.6);q.bx(204,430,y-98,y+98,.8,LG,2,.8);
   const fan=new T.Group;fan.add(flat(cyl(18.6,.1,blk)));for(let i=0;i<9;i++){const a=i/9*Math.PI*2,bl=flat(k.box(12*S,4.6*S,.15*S,body('#26282b')));bl.rotation.z=a+.4;k.put(fan,bl,Math.cos(a)*12*S,Math.sin(a)*12*S,.1*S)}for(const q1 of [18.8,14.6,10.4])k.put(fan,ring(q1,q1-1,.7,met('#c9c9c6',.35,.5)),0,0,.4*S);k.put(fan,cyl(5.6,.9,body('#8f9092')),0,0,.4*S);for(const a of [0,1,2,3]){const o=k.box(27*S,1.2*S,.5*S,met('#c9c9c6',.35,.5));o.rotation.z=a*Math.PI/2+Math.PI/4;const c=k.put(fan,k.box(13*S,1.3*S,.5*S,met('#c9c9c6',.35,.5)),Math.cos(a*Math.PI/2+Math.PI/4)*12*S,Math.sin(a*Math.PI/2+Math.PI/4)*12*S,.5*S);c.rotation.z=a*Math.PI/2+Math.PI/4}q.add(fan,317,y,2.8);
   for(const [x,dy] of [[228,-82],[406,-82],[228,82],[406,82]])q.add(scr(2.4),x,y+dy,2.8);
   q.bx(423,512,y-102,y+76,9,BK,2,1.4);q.bx(440,470,y-70,y-52,1,body('#3a3b3d'),11,.4);for(let i=0;i<5;i++)q.bx(458,490,y-40+i*22,y-30+i*22,1,body('#33343a'),11,.4);q.bx(498,533,y-33,y+68,11,LIME,2,1.6);q.add(ns(cyl(2.4,.8,blk)),541,y+92,2);q.done(390,y,6)}
  for(const [x,y] of [[607,736],[607,846]])G.add(scr(2.6),x,y,.6);G.add(ns(cyl(3.3,1,blk)),607,790,.6);
  /* the recessed field with the main vent, the sockets and the cards */
  G.bx(645,2186,432,1018,.5,LGD,.6,1);G.bx(655,2178,440,1012,.3,LG,1.1,.6);
  {const l=[];for(let j=0;j<21;j++)for(let i=0;i<25-(j%2);i++)l.push([676+(j%2?16:0)+i*31.8,457+j*14.2]);round(l,1.75,1.46)}
  G.bx(672,1437,770,985,.6,met('#b9b9b5',.42,.3),1.4,.6);G.add(ns(lathe([[3.4,0],[3.4,.6],[1.6,.8],[1.6,.2],[0,.2]],nick,24)),734,941,2);
  {const q=G.grp('serial',{zoom:3.6});q.bx(850,1012,808,860,.6,steel,2,1.2);q.add(dsub(19,9,[5,4],TEAL,1),931,834,2.6);for(const x of [863,999])q.add(hex(),x,834,2.6);q.done(931,834,7)}
  {const q=G.grp('vga',{zoom:3.6});q.bx(850,1012,895,948,.6,steel,2,1.2);q.add(dsub(19,9.4,[5,5,5],VB),931,921,2.6);for(const x of [863,999])q.add(hex(),x,921,2.6);q.done(931,921,7)}
  {const q=G.grp('ipmi',{zoom:3.4});q.add(net(1),1082,838,2);q.done(1082,838,6)}{const q=G.grp('usb',{zoom:3.4});for(const y of [892,936])q.add(usb3(14,7.2),1082,y,2);q.done(1082,912,5)}
  {const q=G.grp('net10',{zoom:4});for(const x of [1184,1287])q.add(net(1),x,922,2);q.done(1235,922,6)}{const q=G.grp('usbc',{zoom:3});const o=R.usbC();q.bx(1348,1408,925,959,.4,steel,2,1.4);q.add(o,1378,942,2.4);q.done(1378,942,4)}
  /* seven upright cards */
  const up=(x0,x1,m)=>G.bx(x0,x1,440,960,.7,m,1.4,.3),slotH=(x0,x1,y,h=1.6)=>G.bx(x0,x1,y-4,y+4,.1,HOLE,2.1,.5);
  for(const [x0,x1,xo,xv] of [[1470,1535,1488,1523],[1572,1633,1590,1624],[1668,1735,1685,1723],[1768,1830,1784,1819]]){up(x0,x1,GR);const q=G.grp('video',{zoom:7});for(const y of [492,607,723,840]){const o=dpP();o.rotation.z=-Math.PI/2;q.add(o,xo+3,y,2.1)}q.done(xo,665,3);G.grid(xv,xv,1,455,900,16,2.6,3.6,2.16,.8);G.bx(x0+2,x1-2,990,1000,.1,HOLE,1.44,.4)}
  for(const [x0,x1,xa,xb,ys] of [[1853,1928,1876,1909,0],[2065,2140,2089,2122,1]]){up(x0,x1,GR);const m=(x0+x1)/2;for(const y of [446,460,474,580,594,608,945,958])slotH(m-26,m+26,y);G.add(ns(ring(6,4.8,.2,HOLE)),m-4,515,2.12);G.add(flat(cyl(1.2,.1,HOLE)),m+18,554,2.12);
   [647,711,776,841].forEach((y,i)=>{for(const [x,v] of [[xa,y],[xb,y+32]]){const q=G.grp('sdi',{zoom:2.8});q.add(mbN(),x,v,2.1);q.done(x,v,6)}});const q=G.grp('ref',{zoom:2.8});q.add(mbG(),xa,907,2.1);q.done(xa,907,6);G.bx(x0+2,x1-2,990,1000,.1,HOLE,1.44,.4)}
  {up(1953,2026,LG);const q=G.grp('longcon',{zoom:7});q.bx(1957,2020,470,955,1,LG,2.1,4);q.bx(1968,2009,480,945,3.4,nick,3,3);q.bx(1973,2004,486,939,.2,body('#1a1b1c'),6.4,2.4);const l=[];for(const x of [1981,1996])for(let i=0;i<25;i++)l.push([x+0,500+i*17.6+(x>1990?8:0)]);const ge=new T.CircleGeometry(.6*S,8),o=b.merge(l.map(p=>{const [x,y]=G.at(...p);return[ge,x*S,y*S,6.7*S]}),body('#c9c9c6'));o.castShadow=o.receiveShadow=false;q.g.add(o);q.done(1988,712,6);G.bx(1955,2024,990,1000,.1,HOLE,1.44,.4)}
 }
};
