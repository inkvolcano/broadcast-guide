/* FreeSpeak Edge transceiver FSE-TCVR-50-IP: housing 193 x 209.6 x 64 mm, 85.6 mm deep with the antennas. 1 unit = 20 mm.
   Bottom: Clear-Com's line drawing (0.2383 mm per px). Front and rear: Clear-Com's square-on photos. */
function buildEdge(k){
 const T=k.T,U=.05,m=v=>v*U,lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.6),envMapIntensity:o.metalness>.5?.9:.3,roughness:.6,metalness:.05,side:T.DoubleSide,...o});
 const body=mat('#1c1f25',{roughness:.6}),steel=()=>mat('#dcd8cd',{metalness:.85,roughness:.28}),brass=()=>mat('#d6a540',{metalness:.85,roughness:.3}),rub=()=>mat('#4d535a',{roughness:.9,envMapIntensity:.12}),blk=()=>mat('#0f1113',{roughness:.7,envMapIntensity:.1}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),W='#eef2f4';
 const D=64,SM=32,A=k.group(null,0,0,-m(D/2)),YT=104.8,YB=-104.8;
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),txt=(g,s,x,y,h,c,z,o={})=>at(g,k.text(s,{h:m(h),w:600,color:c,...o}),x,y,z),mm=P=>P.map(p=>p.map(m));
 const lathe=(p,mt,seg=40)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)},geo=(v,ix)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g};
 const part=(id,o,n=[0,0,1],z=5,x={})=>k.part(id,o,{n,zoom:z,az:0,...x});
 const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};

 /* ---- outline from the front, clockwise from the lower left; the left side runs in a little towards the bottom ---- */
 const crn=(x,y,rx,ry,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+rx*Math.cos(t),y+ry*Math.sin(t)]});
 const full=[...crn(-90.7,YB+3,3,3,270,180,4),...crn(-71.5,YT-25,25,25,180,90),...crn(71.5,YT-25,25,25,90,0),...crn(92.8,YB+3,3,3,0,-90,4)];
 const big=[[-94.5,-190],...crn(-71.5,YT-25,25,25,180,90),...crn(71.5,YT-25,25,25,90,0),[95.2,-190]];
 const sdf=P=>{const n=P.length,o=[0,0,0];return (x,y)=>{let d=1e9,cx=0,cy=0,ins=false;for(let i=0,j=n-1;i<n;j=i++){const [ax,ay]=P[j],[bx,by]=P[i],ex=bx-ax,ey=by-ay,t=Math.max(0,Math.min(1,((x-ax)*ex+(y-ay)*ey)/(ex*ex+ey*ey||1))),qx=ax+t*ex,qy=ay+t*ey,q=(x-qx)**2+(y-qy)**2;if(q<d){d=q;cx=qx;cy=qy}if((ay>y)!=(by>y)&&x<ex*(y-ay)/ey+ax)ins=!ins}o[0]=(ins?1:-1)*Math.sqrt(d);o[1]=cx;o[2]=cy;return o}};
 const sF=sdf(full),sB=sdf(big),q=(d,r)=>{d=Math.max(0,Math.min(d,r));return r-Math.sqrt(r*r-(r-d)**2)};
 /* rounded rectangle: distance inside is positive */
 const rr=(x,y,x0,x1,y0,y1,r)=>{const dx=Math.abs(x-(x0+x1)/2)-(x1-x0)/2+r,dy=Math.abs(y-(y0+y1)/2)-(y1-y0)/2+r;return r-Math.hypot(Math.max(dx,0),Math.max(dy,0))-Math.min(Math.max(dx,dy),0)};
 const LY=[5,94,6.7]; /* lanyard hole */
 /* front half: rounding, raised strip with 31 ribs, open top of the air channel, antenna corner */
 const zF=(x,y)=>{const b=sB(x,y)[0];let z=D-Math.max(q(b,11),q(y-YB,2.5));const s=Math.min(x+70.2,23.3-x);if(s>-.5){z+=2.6*ss(-.5,1.6,s);if(x>-64.2&&x<20.2&&rr(x,y,-62,16,-49.6,-29,3)<0){const u=Math.abs(((x+63.5+500*2.63)%2.63)-1.315);z-=.75*ss(.55,.25,u)}}
  const n=rr(x,y,66,160,19,200,9);if(n>-2.5)z=z+(40-z)*ss(-2.5,3,n);
  const o=rr(x,y,-60.2,15.5,86,160,4);if(o>-.3)z=z+(43-z)*ss(-.3,.35,o);
  return Math.max(z,SM+.4)};
 const RX=x=>-(x-709.5)*.1747,RY=y=>104.8-(y-105)*.1747,HO=[[972,146],[197,332],[1230,330],[196,745],[1224,745],[195,1150],[1217,1150]].map(([x,y])=>[RX(x),RY(y)]);
 const zR=(x,y)=>{const b=sB(x,y)[0];let z=Math.max(q(b,11),q(y-YB,2.5));const o=rr(x,y,-5.3,72.8,86.8,160,2);if(o>-.3)z=z+(23-z)*ss(-.3,.35,o);for(const [a,c] of HO){const d=Math.hypot(x-a,y-c);if(d<4.8)z=Math.max(z,9*ss(4.6,4.1,d))}return Math.min(z,SM-.4)};
 const half=(f,front)=>{const x0=-97,dx=.45,dy=.9,nx=Math.ceil(194/dx),ny=Math.ceil(210.6/dy),v=[],ix=[],ins=[],w=nx+1;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){let x=x0+i*dx,y=YB-.4+j*dy;const s=sF(x,y),I=s[0]>0;let a=I;if(!I&&s[0]>-2){x=s[1];y=s[2]}
   const h=Math.hypot(x-LY[0],y-LY[1]);if(h<LY[2]){a=false;if(h>LY[2]-1.3){x=LY[0]+(x-LY[0])*LY[2]/h;y=LY[1]+(y-LY[1])*LY[2]/h}}ins.push(a);if(!I&&s[0]<=-2)v.push(0,0,m(SM));else v.push(m(x),m(y),m(f(x,y)))}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;if(ins[a]||ins[b]||ins[c]||ins[d])front?ix.push(a,b,d,a,d,c):ix.push(a,d,b,a,c,d)}
  A.add(k.mesh(geo(v,ix),body))};
 half(zF,1);half(zR,0);
 {const t=k.cyl(m(LY[2]),m(20.6),body,{open:1});at(A,t,LY[0],LY[1],22.7);const g=new T.Group;at(A,g,LY[0],LY[1],43);g.add(k.ring(m(LY[2]+.9),m(LY[2]-.1),m(.4),body));part('hole',g,[0,0,1],9)}
 /* side walls along the outline, from the rear half to the front half, with the joint in the middle */
 {const P=[];full.forEach((a,i)=>{if(!i)return P.push(a);const b=full[i-1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.9));for(let j=1;j<=n;j++)P.push([b[0]+(a[0]-b[0])*j/n,b[1]+(a[1]-b[1])*j/n])});
  const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return [-y/l,x/l]});
  for(const [f,s] of [[zF,1],[zR,-1]]){const v=[],ix=[];P.forEach(([x,y],i)=>{const e=f(x,y),r=.55;for(const [z,o] of [[e,0],[SM+s*Math.min(3,Math.abs(e-SM)),0],[SM+s*.25,r],[SM,-.15]])v.push(m(x+N[i][0]*o),m(y+N[i][1]*o),m(z));if(i)for(let j=0;j<3;j++){const a=(i-1)*4+j,b=i*4+j;s>0?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}});A.add(k.mesh(geo(v,ix),body))}}

 /* ---- bottom. Local x = right, local y = towards the front ---- */
 const X=x=>(x-852)*.2383,Z=y=>(1533-y)*.2383,B=k.group(A,0,m(YB),0);B.rotation.x=Math.PI/2;const DEP=14,PLX=-65.8;
 const inn=(()=>{const p=[[PLX,3.6]];p.push(...crn(81.5,13.6,10.5,10,-90,0,8),...crn(81.5,50.2,10.5,10.3,0,90,8),[PLX,60.5]);return p})();
 const prof=[];for(let i=0;i<=120;i++){const u=i/120*2-1,x=Math.sign(u)*(1-(1-Math.abs(u))**1.5);prof.push(x<0?-x*-90.7:x*92.8)}
 {const s=k.shape(mm([...prof.map(x=>[x,zR(x,YB)]),...prof.slice().reverse().map(x=>[x,zF(x,YB)])])),h=new T.Path;inn.forEach(([x,y],i)=>i?h.lineTo(m(x),m(y)):h.moveTo(m(x),m(y)));h.closePath();s.holes.push(h);
  const thr=[[X(513),Z(1314),4.6],[X(517),Z(1385),7.2],[X(533),Z(1485),8.3]];for(const [x,y,r] of thr){const p=new T.Path;p.absarc(m(x),m(y),m(r),0,Math.PI*2);s.holes.push(p)}B.add(k.mesh(new T.ShapeGeometry(s),body));
  const v=[],ix=[];[...inn,inn[0]].forEach(([x,y],i)=>{v.push(m(x),m(y),0,m(x),m(y),-m(DEP));if(i){const a=i*2-2;ix.push(a,a+1,a+3,a,a+3,a+2)}});B.add(k.mesh(geo(v,ix),body));
  /* cover plate of the stand mounts, on the left */
  const e=k.box(m(.35),m(61),m(.3),dark());at(B,e,PLX-.7,32,.03);
  const st=new T.Group;B.add(st);const C=[-79,31];const sg=k.group(B,m(C[0]),m(C[1]),0);
  const th=(x,y,r0,r1)=>{const p=[[r0,.1],[r0,.7],[r1+.3,.7]];for(let z=.5;z>-24;z-=.9)p.push([r1+.3,z],[r1-.15,z-.45]);at(sg,lathe(p.slice(0,3),brass(),44),x-C[0],y-C[1]);at(sg,lathe(p.slice(2),mat('#6b5122',{metalness:.3,envMapIntensity:.1,roughness:.6}),44),x-C[0],y-C[1]);at(sg,k.cyl(m(r1+.2),m(.1),dark()),x-C[0],y-C[1],-23.5)};th(X(513),Z(1314),6,4.3);th(X(517),Z(1385),9.1,6.6);
  for(const [t,z] of [['3/8-16',56],['5/8-27',36]]){const l=k.group(sg,m(-67.6-C[0]),m(z-C[1]),0);l.add(k.rbox(m(3.4),m(10),m(.12),m(.4),blk(),0));const n=k.text(t,{h:m(2.5),color:'#9aa4ab',w:700});n.rotation.z=-Math.PI/2;at(l,n,0,0,.16)}part('stand',sg,[0,0,1],7);
  const g=k.group(B,m(X(533)),m(Z(1485)),0);g.add(lathe([[8.9,0],[8.7,.3],[8.3,.1],[8.2,-26]],blk(),44));const b=k.cyl(m(8.2),m(.1),dark());b.position.z=-m(26);g.add(b);part('spigot',g,[0,0,1],6);
  for(const [x,y] of [[467,1343],[556,1332],[562,1420],[477,1443]]){const c=k.group(B,m(X(x)),m(Z(y)),0);c.add(k.cyl(m(3.1),m(.06),blk()));c.add(lathe([[2.5,0],[2.3,.5],[1.5,.7],[0,.7]],steel(),24));for(let i=0;i<3;i++){const b=k.box(m(1.9),m(.45),m(.05),dark());b.rotation.z=i*Math.PI/3;at(c,b,0,0,.72)}}}
 /* connector panel with two air openings */
 const VF=[[X(595),59.3],[X(966),59.3],[X(966),Z(1290)],[X(924),Z(1290)],[X(921),Z(1342)],[X(912),Z(1349)],[X(606),Z(1349)],[X(597),Z(1340)]],VR=[[X(803),Z(1517)],[X(1188),Z(1517)],[X(1186),Z(1502)],[X(1161),Z(1500)],[X(1158),Z(1438)],[X(1148),Z(1429)],[X(846),Z(1429)],[X(834),Z(1440)],[X(830),Z(1500)],[X(806),Z(1503)]];
 const film=mat('#2a2d38',{roughness:.45,envMapIntensity:.4}),P=k.group(B,0,0,-m(DEP)),pos=(x,y)=>k.group(P,m(x),m(y),0),EX=X(654),EZ=Z(1437),PX=X(777),PZ=Z(1417);
 {const s=k.shape(mm(inn));for(const V of [VF,VR]){const h=new T.Path;V.forEach(([x,y],i)=>i?h.lineTo(m(x),m(y)):h.moveTo(m(x),m(y)));h.closePath();s.holes.push(h)}for(const [x,y,r] of [[EX,EZ,10.6],[PX,PZ,6]]){const h=new T.Path;h.absarc(m(x),m(y),m(r),0,Math.PI*2);s.holes.push(h)}P.add(k.mesh(new T.ShapeGeometry(s),film));
  for(const V of [VF,VR]){const v=[],ix=[];[...V,V[0]].forEach(([x,y],i)=>{v.push(m(x),m(y),0,m(x),m(y),-m(70));if(i){const a=i*2-2;ix.push(a,a+1,a+3,a,a+3,a+2)}});P.add(k.mesh(geo(v,ix),mat('#1a1c21')));const b=k.mesh(new T.ShapeGeometry(k.shape(mm(V))),dark());b.position.z=-m(69);P.add(b);
   const c=new T.CatmullRomCurve3(mm(V).map(([x,y])=>new T.Vector3(x,y,m(.2))),true,'catmullrom',.02);P.add(k.mesh(new T.TubeGeometry(c,220,m(.45),6,true),film))}
  const fg=new T.Group;P.add(fg);for(let i=0;i<12;i++)at(fg,k.box(m(1.3),m(12.6),m(62),mat('#33373e')),-44.8+i*4.94,52,-34);k.group(fg,0,0,0);
  const rg=new T.Group;P.add(rg);for(let i=0;i<12;i++)at(rg,k.box(m(1.3),m(i>1&&i<5?14.5:18),m(62),mat('#33373e')),X(858)+i*5.6,Z(1431)-(i>1&&i<5?7.4:9.2),-34);
  const mv=(g,x,y)=>{g.children.forEach(c=>{c.position.x-=m(x);c.position.y-=m(y)});g.position.set(m(x),m(y),0)};mv(fg,-20,55);mv(rg,34,14);part('air',fg,[0,0,1],7);part('air',rg,[0,0,1],7)}
 /* small pins on the panel */
 for(const [x,y] of [[549,520],[1320,612],[1415,603],[880,745]])at(P,lathe([[1.7,0],[1.6,.5],[1.1,.6],[0,.45]],film,20),(x-980)*.1072,(885-y)*.1072);
 const caps=new T.Group;P.add(caps);
 {const r=11.2,g=pos(EX,EZ);g.add(lathe([[r+1.4,0],[r+1.2,1.8],[r+.4,2],[r+.3,.8]],film,56));g.add(lathe([[r,0],[r,1.8],[r-.5,2.3],[r-1.2,2],[r-1.4,.6]],steel(),56));g.add(lathe([[r-1.3,1],[r-2.4,-1.5],[r-2.5,-8]],blk(),48));const b=k.cyl(m(r-2.4),m(.3),blk());b.position.z=-m(8);g.add(b);
  const s=k.shape(mm([[-5.8,-5],[5.8,-5],[5.8,1.6],[3.2,1.6],[3.2,3.4],[1.9,3.4],[1.9,4.7],[-1.9,4.7],[-1.9,3.4],[-3.2,3.4],[-3.2,1.6],[-5.8,1.6]])),o=new T.Shape;o.absarc(0,0,m(r-2.45),0,Math.PI*2);o.holes.push(new T.Path(s.getPoints()));const f=k.ext(o,m(1),mat('#25282d'),0);f.position.z=-m(2.6);g.add(f);
  for(let i=0;i<8;i++)at(g,k.box(m(.45),m(2.6),m(.2),brass()),(i-3.5)*1.02,-3.5,-6);for(const e of [-1,1])at(g,k.rbox(m(1.5),m(3.6),m(1.2),m(.4),steel(),m(.2)),e*6.6,-.4,-1.8);
  at(g,k.box(m(4.6),m(3),m(.7),steel()),0,-r-.6,1.2);at(g,k.rbox(m(10.6),m(5.8),m(1.3),m(2.2),steel(),m(.3)),0,Z(1494)-EZ,1.5);const p=k.text('PUSH',{h:m(1.9),color:'#5b5e60',w:600});p.rotation.z=Math.PI;at(g,p,0,Z(1494)-EZ,2.86);part('lan1',g);
  const K=([x,y])=>[(x-980)*.1072,(885-y)*.1072],c=[[448,590],[438,560],[452,540],[478,532],[505,543],[517,558],[545,552],[590,558],[630,580],[660,615],[672,655],[670,700],[695,728],[742,758],[742,815],[680,815],[655,800],[600,790],[580,778],[508,778],[490,792],[455,775],[430,735],[420,690],[422,645]].map(K);at(caps,k.plate(mm(c),m(3.4),rub(),m(.7)),0,0,2.2);
  const d=[[745,585],[775,563],[815,558],[822,530],[850,517],[882,525],[897,550],[893,595],[898,640],[885,680],[845,712],[848,815],[768,815],[768,712],[745,680],[735,640]].map(K);at(caps,k.plate(mm(d),m(3.4),rub(),m(.7)),0,0,1.6);
  const e=[[1370,440],[1392,425],[1400,395],[1435,380],[1468,395],[1480,425],[1520,442],[1540,470],[1535,560],[1538,638],[1478,638],[1470,590],[1435,583],[1370,580],[1355,565],[1355,460]].map(K);at(caps,k.plate(mm(e),m(3.4),rub(),m(.7)),0,0,1.2);
  const h=[[1562,480],[1575,460],[1600,452],[1625,460],[1637,482],[1642,505],[1650,530],[1637,560],[1637,638],[1568,638],[1565,575],[1548,545],[1550,505]].map(K);at(caps,k.plate(mm(h),m(3),rub(),m(.6)),0,0,1.2)}
 {const g=pos(PX,PZ);g.add(lathe([[7.6,0],[7.4,1.4],[6.6,1.5],[6.4,.4]],film,44));g.add(lathe([[6.4,.2],[6.3,1.4],[5.6,1.6],[5,1.2],[4.9,-5]],steel(),44));const f=k.cyl(m(4.9),m(3),mat('#25282d'));f.position.z=-m(4);g.add(f);for(const a of [-1,1])for(const b of [-1,1]){at(g,k.cyl(m(.8),m(.1),dark()),a*1.7,b*1.6+.2,-.98);at(g,k.cyl(m(.4),m(.3),steel()),a*1.7,b*1.6+.2,-.95)}at(g,k.box(m(1.9),m(1.3),m(.3),dark()),0,-4.2,-.95);part('dc',g)}
 const lampM=()=>mat('#3a3f47',{roughness:.35}),glow=(q,c)=>{q.color.copy(lin(c||'#3a3f47')).multiplyScalar(c?.5:.6);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.85:0},M=[];
 {const l=k.group(P,m(X(996)),m(42),0);for(const [i,y] of [[0,1346],[1,1368]]){const c=lathe([[2.2,0],[2.1,.9],[1.2,1.4],[0,1.5]],lampM(),28);at(l,c,0,Z(y)-42);M.push(c)}part('leds',l,[0,0,1],3.5);
  const p=k.group(P,m(X(935)),m(Z(1368)),0),c=lathe([[1.9,0],[1.8,.9],[1,1.3],[0,1.4]],lampM(),28);p.add(c);part('pwrled',p,[0,0,1],3.5);
  k.screens.push(s=>{glow(M[0].material,s.l1);glow(M[1].material,s.l2);glow(c.material,s.pw?'#a94dff':0);TL.forEach((q,i)=>glow(q.material,[s.l1,s.l2,s.pw&&'#a94dff'][i]))});
  const b=pos(X(966),Z(1362));b.add(lathe([[4,0],[3.9,.5],[2.9,.5],[2.8,-.8]],film,36));b.add(lathe([[2.6,-1],[2.6,1.2],[2.2,1.7],[0,1.8]],rub(),32));part('mode',b,[0,0,1],3.5,{press:1})}
 {const g=pos(X(1058),Z(1357));g.add(k.frame(m(22),m(16.2),m(1.6),m(1.2),m(2.4),film));g.add(k.frame(m(15.4),m(11),m(1.2),m(.5),m(.5),steel()));at(g,k.rbox(m(14.4),m(10),m(.1),m(.3),dark(),0),0,0,.1);at(g,k.box(m(9.6),m(.9),m(.6),mat('#4b5054')),0,2.2,.2);for(let i=0;i<8;i++)at(g,k.box(m(.5),m(2.4),m(.3),brass()),-1+(i-3.5)*1,-1.8,.2);at(g,k.plate(mm([[-2.2,-4.6],[2.2,-4.6],[0,-3]]),m(.4),steel(),0),0,0,.8);part('sfp',g)}
 {const g=pos(X(1133),Z(1371));g.add(k.frame(m(12),m(6),m(1.4),m(.9),m(2.6),film));g.add(k.rbox(m(9),m(3.2),m(.5),m(1.55),steel(),0));at(g,k.rbox(m(8.2),m(2.4),m(.1),m(1.15),dark(),0),0,0,.5);at(g,k.box(m(6),m(.7),m(.2),mat('#565c62')),0,0,.55);part('usb',g,[0,0,1],3.5)}
 k.extra('caps',caps);
 /* names on the inside of the rear wall, to be read from the front */
 {const F=k.group(A,0,m(YB),m(3.75));for(const [s,x] of [['LAN 1/PoE',-45.6],['POWER',-17],['Mode',27.7],['LAN 2',48.9],['USB-C',66.3]])txt(F,s,x,4.4,2.6,'#dfe6ea',0)}

 /* open ends of the air channels at the top */
 {const a=k.box(m(73.5),m(.2),m(18),dark());at(A,a,-22.3,86.35,54);const b=k.box(m(76),m(.2),m(18.5),dark());at(A,b,33.7,87.1,12.5)}

 /* ---- lights on top: LED 2, LED 1 and power shine through at the upper left ---- */
 const TL=[];{const g=k.group(A,m(-67),m(103.6),m(36.5));for(const x of [-3.3,3.3,9.5].map((v,i)=>[3.3,-3.3,9.5][i])){const c=k.rbox(m(3.6),m(2),m(.3),m(.8),lampM(),m(.1));c.rotation.x=-Math.PI/2;at(g,c,x,1.15,0);TL.push(c)}part('toplights',g,[0,1,.4],6)}

 /* ---- antennas: nut, coupling, neck, swivel and blade ---- */
 const ant=(y,hor)=>{const g=k.group(A,m(80.5),m(y),m(40));const n=k.cyl(m(8),m(2.4),mat('#b5b2a8',{metalness:.85,roughness:.35}),{seg:6});g.add(n);at(g,lathe([[7.3,0],[7.3,4],[7,4.5],[7,8.5],[7.3,9],[7.3,15],[6.6,15.4],[0,15.4]],mat('#b5b2a8',{metalness:.85,roughness:.35}),44),0,0,2);for(let i=0;i<30;i++){const a=i/30*Math.PI*2,r=k.box(m(.5),m(.3),m(5.4),steel());r.rotation.z=a;at(g,r,-7.35*Math.sin(a),7.35*Math.cos(a),14)}
  at(g,lathe([[6.4,0],[6.6,.5],[6.6,16.6],[6,17.4],[0,17.4]],blk(),40),0,0,17.2);const s=k.group(g,0,0,m(39.5));if(hor)s.rotation.z=-Math.PI/2+.02;const M0=mat('#1d2024',{roughness:.5});
  /* swivel block across the neck, then the flat blade: 23.4 mm wide, 8.7 mm thick */
  const bl=k.cyl(m(6.7),m(13.4),M0);bl.rotation.x=-Math.PI/2;at(s,bl,0,-6.7,0);for(const e of [-1,1]){const d=k.cyl(m(1),m(.2),dark());d.rotation.y=e*Math.PI/2;at(s,d,e*6.7,0,0)}
  const R=[[6.7,5.8,5.8],[8,5.6,6.5],[14,4.6,11.6],[60,4.4,11.7],[104,4.1,11.6],[109,3.9,10.6],[112.5,3.6,8.4],[115,3.1,5.4],[116.4,2,1.6]],v=[],ix=[],N=36;R.forEach(([y,a,b],j)=>{for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,c=Math.cos(t),z=Math.sin(t),e=j<2?1:.72;v.push(m(a*Math.sign(c)*Math.abs(c)**e),m(y),m(b*Math.sign(z)*Math.abs(z)**(j<2?1:.9)));if(j&&i){const p=(j-1)*(N+1)+i,r=j*(N+1)+i;ix.push(p-1,r-1,p,p,r-1,r)}}});s.add(k.mesh(geo(v,ix),M0));part('ant',g,[.35,.1,1],13)};
 ant(83,0);ant(41.5,1);
 {const w=k.box(m(.3),m(65),m(8.6),mat('#0b0d10',{roughness:.35,envMapIntensity:.15}));at(A,w,96,-14.5,48)}

 /* ---- front: badge and name ---- */
 {const g=k.group(A,m(-23),m(-39.3),m(D+2.6));g.add(k.frame(m(78.4),m(21),m(.22),m(.35),m(3.4),mat('#0d0f12')));txt(g,'Clear-Com',7,0,9.6,W,.12,{w:700})}
 txt(A,'FreeSpeak Edge™',54,-85.8,4.8,W,D+.08,{w:700});

 /* ---- rear ---- */
 const G=k.group(A,0,0,0);G.rotation.y=Math.PI;const r2=(x,y)=>[(x-709.5)*.1747,RY(y)],line=L=>{const c=new T.CatmullRomCurve3(L.map(p=>{const [x,y]=r2(...p);return new T.Vector3(m(x),m(y),0)}),false,'catmullrom',.02);G.add(k.mesh(new T.TubeGeometry(c,300,m(.28),6,false),mat('#07080a')))};
 line([[285,207],[258,208],[247,215],[243,228],[243,700],[243,1253],[500,1253],[778,1253],[779,1100],[781,1022],[790,1003],[810,996],[1000,996],[1135,995],[1152,988],[1159,970],[1163,600],[1168,230],[1164,214],[1150,207],[950,207],[754,207]]);
 const rect=(x0,y0,x1,y1,id,z)=>{const [a,b]=r2(x0,y0),[c,d]=r2(x1,y1),g=new T.Group;at(G,g,(a+c)/2,(b+d)/2);g.add(k.rbox(m(c-a),m(b-d),m(.12),m(.6),mat('#14171c',{roughness:.3,envMapIntensity:.25}),0));return g};
 rect(555,370,855,822);rect(386,535,537,668);rect(871,535,1023,668);rect(287,935,736,1232);
 for(const [x,y] of [[482,410],[932,408],[478,783],[926,783]]){const g=new T.Group,[a,b]=r2(x,y);at(G,g,a,b,.03);for(const s of [-1,1])at(g,k.rbox(m(3.9),m(27),m(.08),m(.5),dark(),0),s*5.95,0);at(g,k.rbox(m(20.6),m(4.5),m(.08),m(.5),dark(),0),0,0);part('slots',g,[0,0,1],11)}
 for(const [x,y,h] of [[269,392],[1021,392],[267,916],[1014,915],[706,1286],[460,146,1]]){const [a,b]=r2(x,y),g=k.group(G,m(a),m(b),h?-m(23):0);g.add(k.cyl(m(3.2),m(.06),dark()));g.add(lathe([[2.5,0],[2.3,.4],[1.4,.6],[0,.6]],steel(),24));for(let i=0;i<3;i++){const e=k.box(m(1.7),m(.4),m(.05),dark());e.rotation.z=i*Math.PI/3;at(g,e,0,0,.62)}}
 for(const [x,y] of HO)at(A,k.cyl(m(4.1),m(.1),dark()),x,y,8.7);

 /* ---- wall plate, shown apart behind the transceiver: size from the datasheet, shape from the picture on p. 30 of the user guide ---- */
 {const g=k.group(A,m(.2),m(18.9),-m(95)),pm=mat('#1b1e23',{roughness:.6}),s=k.shape(mm([...crn(46.1,49.3,8,8,0,90,6),...crn(-46.1,49.3,8,8,90,180,6),...crn(-46.1,-49.3,8,8,180,270,6),...crn(46.1,-49.3,8,8,270,360,6)])),sl=(x,y,w,h)=>{const p=new T.Path,r=Math.min(w,h)/2,a=w/2-r,b=h/2-r;[...crn(a,b,r,r,0,90,5),...crn(-a,b,r,r,90,180,5),...crn(-a,-b,r,r,180,270,5),...crn(a,-b,r,r,270,360,5)].forEach(([u,v],i)=>i?p.lineTo(m(x+u),m(y+v)):p.moveTo(m(x+u),m(y+v)));p.closePath();s.holes.push(p)};
  [[-46.5,31,3.4,9],[29.6,31,3.4,9],[-46.5,-33,3.4,9],[29.6,-32,3.4,9],[-38.1,0,9,4],[38.1,0,9,4],[0,-44.5,9,4],[0,44.5,9,4],[1,17,9,11],[1,-25,16,17],[-46,-3,3,30]].forEach(h=>sl(...h));g.add(k.ext(s,m(6),pm,m(.6)));
  for(const x of [-39.3,39.3])for(const y of [32.6,-32.6]){for(const e of [-5.95,5.95]){const h=k.plate(mm([[0,-9],[0,11],[-6,6],[-13,2],[-13,-3.4],[-9,-3.4]]),m(2.6),pm,m(.3));h.rotation.y=Math.PI/2;at(g,h,x+e-1.3,y,6)}const c=k.cyl(m(1.7),m(17),pm);c.rotation.y=Math.PI/2;at(g,c,x-8.5,y-1,17.4)}
  part('plate',g,[-1,.35,.55],13);k.extra('bracket',g)}
}
