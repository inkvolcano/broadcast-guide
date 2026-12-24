/* HelixNet interface modules HLI-2W2, HLI-4W2, HLI-ET2 and HLI-FBS, 3D model. Sizes in mm, 1 unit = 16 mm. 57 x 187 mm, tray 39 mm high (datasheets).
   Front and rear are measured from Clear-Com's straight photos, the sides, the top and how far parts stand out from the photo of the HLI-2W2 at an angle (camera fit, about 1 mm).
   x, y = middle of the front plate, z = 0 is the face of the plate. */
function buildHLI(k,id){
 const T=k.T,S=.0625,m=v=>v*S,b=BM(k,S),D=187,Z0=88;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.3,roughness:.6,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#c9c8c2')=>mat(c,{metalness:.8,roughness:.46,envMapIntensity:.5,color:lin(c).multiplyScalar(.5)}),shiny=()=>mat('#dfddd6',{metalness:.95,roughness:.3,envMapIntensity:.62,color:lin('#d6d2c8').multiplyScalar(.5)}),blk=()=>mat('#07080a'),dark=(c='#0c0e10')=>new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}),INK='#17191b';
 const F=k.group(null,0,0,m(Z0)),turn=(p,mt,n=48)=>k.mesh(b.lathe(p,n),mt),at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),G=(x,y,z=0)=>k.group(F,m(x),m(y),m(z));
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,sm=p=>ccw(p).map(q=>q.map(m));
 const poly=(p,d,mt,bv=0)=>k.plate(sm(p),m(d),mt,m(bv)),hole=p=>{const h=new T.Path;ccw(p).slice().reverse().forEach((q,i)=>i?h.lineTo(m(q[0]),m(q[1])):h.moveTo(m(q[0]),m(q[1])));h.closePath();return h};
 const shp=(p,hs=[])=>{const s=k.shape(sm(p));hs.forEach(h=>s.holes.push(hole(h)));return s},mv=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),circ=(r,n=36)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*6.28318),r*Math.sin(i/n*6.28318)]);
 /* rounded box, each corner its own radius: top right, top left, bottom left, bottom right */
 const rr=(w,h,a,c=a,d=a,e=a)=>{const o=[],q=(x,y,R,t0)=>{for(let i=0;i<=8;i++){const t=t0+i/8*Math.PI/2;o.push([x+R*Math.cos(t),y+R*Math.sin(t)])}};q(w/2-a,h/2-a,a,0);q(-w/2+c,h/2-c,c,Math.PI/2);q(-w/2+d,-h/2+d,d,Math.PI);q(w/2-e,-h/2+e,e,Math.PI*1.5);return o};
 const txt=(t,x,y,h,o={})=>at(F,k.text(t,{h:m(h),color:INK,w:500,...o}),x,y,.06);
 const xlr=[[-11.4,-1.5],[11.9,-1.5]],W2=id=='2w2',W4=id=='4w2',ET=id=='et2',FB=id=='fbs';

 /* ==== tray: bottom, two side walls with slots, perforated top sheet, rear plate ==== */
 const TOP=19.3,BOT=-19.2,t=.95,LEN=D-1.5;
 {const slots=[];for(let i=0;i<29;i++){const z=-26-i*5.18,short=(i>3&&i<7)||i>24,hi=short?.7:6;slots.push([z,(hi-14)/2,hi+14])}
  /* wall drawn in the plane (z, y), seen from the side */
  for(const s of [-1,1]){const g=k.group(F,m(s*28.5),0,0),mid=-1.5-LEN/2,sh=shp(mv(rr(LEN,TOP-BOT,.4,1.6,2.2,.4),mid,(TOP+BOT)/2),slots.map(([z,y,h])=>mv(rr(1.9,h,.95),z,y)));
   const w=k.ext(sh,m(t),steel('#b9b8b2'),0);w.rotation.y=-Math.PI/2;w.position.x=s>0?0:m(t);g.add(w);
   /* dark just under the surface, so the slots read as openings at every angle */
   g.add(b.merge(slots.map(([z,y,h])=>[b.bx(.2,h-.5,1.75),-s*m(.42),m(y),m(z-.875)]),dark()));
   k.part('vents',g,{n:[s,0,0],zoom:11,az:s*1.22,el:.2});
   const c=k.group(F,m(s*28.5),0,0);for(const [z,y] of [[-48.7,5.8],[-161.8,5.9],[-180.2,-7.1]]){const q=k.group(c,0,m(y),m(z));q.rotation.y=s*Math.PI/2;q.add(turn([[3,0],[3,.12],[2.6,.22],[0,.22]],shiny(),32));for(const a of [0,Math.PI/2]){const r=k.box(m(2.9),m(.7),m(.1),mat('#3c4043'));r.rotation.z=a;r.position.z=m(.2);q.add(r)}q.add(k.put(q,k.ring(m(3.25),m(3),m(.06),mat('#5b5e60')),0,0,m(.02)))}k.part('case',c,{n:[s,0,0],zoom:11,az:s*1.22,el:.2})}
  const g=k.group(F,0,0,0);
  const fl=k.rbox(m(55.4),m(LEN),m(t),m(1),steel('#b0afa9'),0);fl.rotation.x=-Math.PI/2;fl.position.set(0,m(BOT),m(-1.5-LEN/2));g.add(fl);
  /* rounded edge between the bottom and the walls */
  for(const s of [-1,1]){const p=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([s*(28.5-1.6+1.6*Math.sin(a)),BOT+1.6-1.6*Math.cos(a)])}for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;p.push([s*(28.5-1.6+.7*Math.sin(a)),BOT+1.6-.7*Math.cos(a)])}const e=poly(p,LEN-3,steel('#b0afa9'));e.position.z=m(-1.5-LEN+1.5);g.add(e)}
  /* perforated sheet: 24 rows of 6 holes, 6.1 mm apart */
  const hs=[];for(let r=0;r<24;r++)for(let c=0;c<6;c++)hs.push(mv(circ(1.75,18),-15.7+c*6.06,-39-r*6.1));
  const ps=k.ext(shp(mv(rr(54.6,LEN-1.5,.6),0,-1.5-LEN/2),hs),m(1),mat('#c4c7c4',{metalness:.5,roughness:.6,envMapIntensity:.3,color:lin('#c4c7c4').multiplyScalar(.42)}),0);ps.rotation.x=Math.PI/2;ps.position.set(0,m(13.7),0);g.add(ps);
  {const d=[];for(let r=0;r<24;r++)for(let c=0;c<6;c++){const q=new T.CylinderGeometry(m(1.72),m(1.72),m(.1),18);d.push([q,m(-15.7+c*6.06),m(13.4),m(-39-r*6.1)])}g.add(b.merge(d,dark()))}
  /* white label on the sheet */
  const la=k.rbox(m(30),m(9.4),m(.12),m(1.2),mat('#d9dee0'),0);la.rotation.x=-Math.PI/2;la.rotation.z=Math.PI/2;la.position.set(-m(21.8),m(13.72),-m(50));g.add(la);
  {const bars=[];let z=0;for(let i=0;i<26;i++){const w=[.4,.8,.4,1,.6][i%5];bars.push([b.bx(5,.05,w),-m(22.6),m(13.86),-m(61-z)]);z+=w+.35}g.add(b.merge(bars,mat('#22262a')))}
  k.put(g,k.box(m(54),m(30),m(LEN-24),dark()),0,-m(3),m(-5.5-LEN/2));k.part('case',g,{n:[0,1,0],zoom:12,az:.44,el:.6})}
 /* rear plate with the round hole and the opening of the connector */
 {const B=k.group(null,0,0,m(Z0-D));B.rotation.y=Math.PI;
  const face=[[-28,-13.4],[-26.4,-13.4],[-26.4,-18.4],[26.4,-18.4],[26.4,-13.4],[28,-13.4],[28,4.4],[26.8,4.4],[26.8,5.4],[28,5.4],[28,11.6],[27.4,13],[26,13.7],[-26,13.7],[-27.4,13],[-28,11.6],[-28,5.4],[-26.8,5.4],[-26.8,4.4],[-28,4.4]];
  const trap=(w,h,c,r=1.4)=>{const v=[[w/2,h/2],[-w/2,h/2],[-w/2+c,-h/2],[w/2-c,-h/2]],o=[];for(let i=0;i<4;i++){const a=v[(i+3)%4],q=v[i],d=v[(i+1)%4],u=(p)=>{const l=Math.hypot(p[0]-q[0],p[1]-q[1]);return [q[0]+(p[0]-q[0])/l*r,q[1]+(p[1]-q[1])/l*r]},s=u(a),e=u(d);for(let j=0;j<=6;j++){const t=j/6;o.push([(1-t)**2*s[0]+2*t*(1-t)*q[0]+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*q[1]+t*t*e[1]])}}return o};
  const p=k.group(B,0,0,0),pl=k.ext(shp(face,[mv(circ(3.3),0,.5),mv(trap(40.8,8,1.9),0,-9.05)]),m(1),steel('#bdbcb6'),0);k.put(p,pl,0,0,-m(1.6));const dk=k.box(m(55),m(31),m(.5),dark());k.put(p,dk,0,-m(2.4),-m(6));k.part('rearhole',p,{n:[0,0,1],zoom:8});
  const g=k.group(B,0,m(-9.05),0),PL=()=>mat('#23282c',{roughness:.45});
  const sh=k.ext(shp(trap(40,7.6,1.8),[trap(36.8,5.6,1.4,1)]),m(5),PL(),m(.25));k.put(g,sh,0,0,-m(5.4));k.put(g,poly(trap(37.4,6,1.4,1),.5,mat('#14171a')),0,0,-m(5));
  k.put(g,k.rbox(m(32.4),m(1.45),m(4.2),m(.2),mat('#3a4046',{roughness:.4}),m(.15)),0,m(.3),-m(4.9));
  const c=[];for(let i=0;i<25;i++){const x=m((i-12)*1.27);c.push([b.bx(.42,1.1,.6),x,m(1.75),-m(4.5)],[b.bx(.42,.8,.6),x,-m(.9),-m(4.5)])}k.put(g,b.merge(c,mat('#b99655',{metalness:.75,roughness:.35})),0,0,0);
  k.part('blade',g,{n:[0,0,1],zoom:7})}

 /* ==== front plate ==== */
 const leds=ET?[[-18.8,12.7],[-4.1,12.7],[4.8,12.7],[19.7,12.7]]:FB?[[-20.7,-9.3],[21.2,-9.3]]:[],cfg=[-12.5,-8.4,-4.4,10,14.1,18].map(x=>[x,-15.7]);
 {const hs=FB?[...leds.map(p=>mv(circ(1.6,24),...p)),mv(rr(15.6,10.2,.3),-9.3,-9.4),mv(rr(15.6,10.2,.3),9.8,-9.4)]:[...xlr.map(p=>mv(circ(10.6,56),...p)),...(W2?cfg:leds).map(p=>mv(circ(W2?1.15:1.35,24),...p))];
  const g=k.group(F,0,0,0),pl=k.ext(shp(rr(57,43.2,2.3),hs),m(1.5),steel('#cfcec8'),m(.12));k.put(g,pl,0,0,-m(1.5));
  for(const x of [-22.4,22.8])k.put(g,k.mesh((()=>{const c=new T.CylinderGeometry(m(2.8),m(2.8),m(2.2),6);c.rotateX(Math.PI/2);return c})(),steel()),m(x),m(16.8),-m(2.6));
  k.part('plate',g,{zoom:9})}
 txt({ '2w2':'2-Wire','4w2':'4-Wire',et2:'Ethernet',fbs:'Fiber'}[id],-17.6,16,2.25,{align:'left'});txt('HLI-'+id.toUpperCase(),13.2,18.6,2.2);
 if(W2){txt('A',-4.4,11.7,2.1);txt('B',19.4,11.7,2.1);txt('RTS - 2 - 3  CC',-11.9,-18.6,1.75);txt('RTS - 2 - 3  CC',11.9,-18.6,1.75)}else if(FB){txt('A',-9.4,-17.4,2.1);txt('B',9.4,-17.4,2.1)}else{txt('A',-11.8,-15.5,2.1);txt('B',11.4,-15.5,2.1)}
 /* ---- captive screw with its spring ---- */
 {const g=G(.4,16.2);g.add(turn([[4.1,0],[4.1,1],[3.7,1.4],[3.7,2],[2.4,2]],steel('#d3cec2')));for(let i=0;i<3;i++){const q=k.mesh(new T.TorusGeometry(m(3.1),m(.5),10,40),steel('#d8d4c8'));q.position.z=m(2.5+i*1.15);g.add(q)}
  g.add(turn([[2.4,1],[2.4,6]],steel()));g.add(turn([[2.6,5.6],[3.55,5.6],[3.6,6],[3.6,8.7],[3.3,9.1],[0,9.1]],shiny()));for(const [w,h] of [[6.6,.85],[.85,3.4],[3.4,1]]){const r=k.box(m(w),m(h),m(.12),mat('#55534d'));r.rotation.z=.28;r.position.z=m(9.1);g.add(r)}
  for(const a of [.9,2.4,4.1,5.5]){const d=k.cyl(m(.22),m(.05),mat('#6b6861'));d.position.set(m(2.45*Math.cos(a)),m(2.45*Math.sin(a)),m(9.12));g.add(d)}k.part('screw',g,{zoom:6,az:.35,el:.25})}
 /* ---- handle: steel rod held by two six-sided posts ---- */
 {const g=k.group(F,0,0,0),L=-22.4,R=22.8,hy=16.8,z=3.6,pts=[],V=(x,y)=>pts.push(new T.Vector3(m(x),m(y),m(z))),arc=(x,y,r,a,c)=>{for(let i=0;i<=8;i++){const t=(a+(c-a)*i/8)*Math.PI/180;V(x+r*Math.cos(t),y+r*Math.sin(t))}};
  V(L+3.8,hy);V(L,hy);arc(-24.2,13.6,3.2,92,180);V(-27.4,4);arc(-22.4,-14.9,5,180,270);V(0,-19.9);arc(22.8,-14.9,5,270,360);V(27.8,4);arc(24.6,13.6,3.2,0,88);V(R,hy);V(R-3.8,hy);
  const path=new T.CurvePath;for(let i=1;i<pts.length;i++)path.add(new T.LineCurve3(pts[i-1],pts[i]));
  /* even points along the path keep the rod round in the bends */
  const cv=new T.CatmullRomCurve3(path.getSpacedPoints(150));g.add(k.mesh(new T.TubeGeometry(cv,300,m(.95),14,false),steel('#cdccc6')));for(const x of [L+3.8,R-3.8]){const e=k.cyl(m(.95),m(.1),steel());e.rotation.y=Math.PI/2;e.position.set(m(x),m(hy),m(z));g.add(e)}
  for(const x of [L,R]){const q=k.mesh((()=>{const c=new T.CylinderGeometry(m(3.25),m(3.25),m(5.6),6);c.rotateX(Math.PI/2);return c})(),shiny());q.material.flatShading=true;q.position.set(m(x),m(hy),m(2.8));g.add(q);
   const d=turn([[2.8,5.9],[2.55,6.5],[2,7.2],[1.1,7.7],[0,7.9]],shiny(),40);d.position.set(m(x),m(hy),0);g.add(d);const c=k.mesh(new T.CylinderGeometry(m(2.75),m(3.25),m(.8),6),shiny());c.rotation.x=Math.PI/2;c.material.flatShading=true;c.position.set(m(x),m(hy),m(5.9));g.add(c)}
  k.part('handle',g,{zoom:9,az:.44,el:.28})}

 /* ==== round connectors ==== */
 const black=(x,y)=>{const g=G(x,y);g.add(turn([[2.75,0],[2.75,.6],[2.3,1.35],[1.2,1.75],[0,1.8]],mat('#15171a',{roughness:.35}),32));for(const a of [.2,.2+Math.PI/2]){const r=k.box(m(2.7),m(.7),m(.12),blk());r.rotation.z=a;r.position.z=m(1.75);g.add(r)}k.part('plate',g,{zoom:9})};
 const latch=g=>{const t=k.rbox(m(10.2),m(5.4),m(1),m(2.5),shiny(),m(.3));k.put(g,t,0,m(13.5),m(3.7));const n=k.box(m(5.4),m(3),m(.8),shiny());n.rotation.x=.75;k.put(g,n,0,m(10.6),m(2.8));k.put(g,k.text('PUSH',{h:m(1.75),color:'#77746c',w:500}),0,m(12.9),m(4.76))};
 const shell=g=>{g.add(turn([[10.9,0],[10.9,1.5],[10.5,2.1],[9.9,2.1],[9.7,1.4],[9.7,1]],shiny(),72));g.add(turn([[9.7,1.1],[9.45,.4],[9.45,-9],[0,-9]],mat('#0a0b0d'),56));for(const x of [-4.6,4.6]){const c=k.box(m(.5),m(1.5),m(.2),blk());c.rotation.z=x>0?-.45:.45;k.put(g,c,m(x),m(9.4),m(2.05))}};
 const conn=(cid,i)=>{const g=G(...xlr[i]);shell(g);
  if(W2){const PL=mat('#2b2f33',{roughness:.5}),ins=[];for(let j=0;j<=60;j++){const a=Math.PI/2+.27+j/60*(6.28318-.54);ins.push([8*Math.cos(a),8*Math.sin(a)])}ins.push([2.1,6.5],[-2.1,6.5]);const pins=[[4,-.5],[-4.1,-.5],[0,-4.5]];
   k.put(g,k.ext(shp(ins,pins.map(p=>mv(circ(1.35,24),...p))),m(8.4),PL,m(.25)),0,0,-m(9));k.put(g,k.cyl(m(7.6),m(.2),dark()),0,0,-m(5));for(const p of pins){const c=k.box(m(.35),m(1.6),m(1.6),mat('#d9a441',{metalness:.8,roughness:.3}));k.put(g,c,m(p[0]),m(p[1]+.2),-m(3.4))}
   ['1','2','3'].forEach((n,j)=>k.put(g,k.text(n,{h:m(1.3),color:'#4d5358'}),m([5.6,-5.8,-2.3][j]),m([-2.6,-2.6,-5.6][j]),-m(.28)))}
  else{const PL=mat('#4a5056',{roughness:.55}),jack=[[-6,3.2],[6,3.2],[6,-2],[4,-2],[4,-3.9],[2.2,-3.9],[2.2,-5],[-2.2,-5],[-2.2,-3.9],[-4,-3.9],[-4,-2],[-6,-2]],ins=[];for(let j=0;j<=60;j++){const a=Math.PI/2+.25+j/60*(6.28318-.5);ins.push([8.3*Math.cos(a),8.3*Math.sin(a)])}ins.push([2,6.9],[-2,6.9]);
   k.put(g,k.ext(shp(ins,[jack]),m(6),PL,m(.2)),0,0,-m(8));k.put(g,k.box(m(13),m(9),m(.2),dark()),0,-m(1),-m(8.6));k.put(g,k.rbox(m(9.6),m(1.7),m(.1),m(.1),mat('#5b6268'),0),0,m(5),-m(1.75));
   for(const s of [-1,1])for(const y of [1.35,-1])k.put(g,k.box(m(1.5),m(1.7),m(2),shiny()),m(s*6.5),m(y),-m(1.9));
   k.put(g,b.merge([...Array(8)].map((_,i)=>[b.bx(.4,.35,5),m((i-3.5)*1.02),m(2.2),-m(8)]),mat('#c9a955',{metalness:.8,roughness:.3})),0,0,0)}
  latch(g);k.part(cid,g,{zoom:7})};
 if(!FB){conn('porta',0);conn('portb',1);black(-21.9,8.4);black(-1.4,-11.8);black(1.6,8.4);black(21.7,-11.8)}
 if(W2)[0,3].forEach((o,i)=>{const g=k.group(F,0,0,0);for(let j=0;j<3;j++)at(g,k.cyl(m(1.15),m(.1),dark()),cfg[o+j][0],cfg[o+j][1],-1.2);const hit=k.box(m(12),m(4),m(.05),steel('#cfcec8'));hit.visible=false;at(g,hit,cfg[o+1][0],-15.7,.02);k.part('cfg'+'ab'[i],g,{zoom:6})});
 const lens=(g,x,y,c)=>{const q=turn([[1.35,-1],[1.35,.05],[1,.4],[0,.55]],mat(c,{roughness:.25}),28);q.position.set(m(x),m(y),0);g.add(q)};
 if(ET){const L=(pid,l)=>{const g=k.group(F,0,0,0);l.forEach(i=>{const q=k.cyl(m(1.3),m(.3),mat('#b9beba',{roughness:.3}));at(g,q,leds[i][0],leds[i][1],-.5)});k.part(pid,g,{zoom:6})};L('ledr',[1,3]);L('ledl',[0,2])}
 if(FB){const g=k.group(F,0,0,0);for(const p of leds)lens(g,...p,'#3f7d55');k.part('fled',g,{zoom:7});
  const cage=(cid,x)=>{const g=G(x,-9.4),w=14.6,h=9.6,M=steel('#c3bfb4');k.put(g,k.ext(shp(rr(w,h,.3),[rr(w-.8,h-.8,.2)]),m(13),M,0),0,0,-m(12));k.put(g,k.box(m(w-.6),m(h-.6),m(.3),dark()),0,0,-m(11));
   const rib=[];for(const s of [-1,1]){for(const xx of [-4.2,0,4.2])rib.push([b.bx(1.6,.5,1.6),m(xx),m(s*(h/2+.1)),-m(.4)]);for(const y of [-2.2,1.6])rib.push([b.bx(.5,1.5,1.6),m(s*(w/2+.1)),m(y),-m(.4)])}k.put(g,b.merge(rib,shiny()),0,0,0);
   k.put(g,k.rbox(m(5.2),m(.8),m(2.4),m(.2),shiny(),0),0,-m(h/2-.5),-m(1.6));for(const s of [-1,1])k.put(g,k.box(m(1.6),m(.5),m(1.4),shiny()),m(s*4.6),-m(h/2-.7),-m(1));
   k.put(g,k.rbox(m(10.4),m(1.1),m(4),m(.2),mat('#101214'),0),0,m(.8),-m(10.6));k.put(g,b.merge([...Array(10)].map((_,i)=>[b.bx(.32,3,.3),m((i-4.5)*.8),m(.2),-m(6.7)]),mat('#d6d2c6',{metalness:.7,roughness:.3})),0,0,0);k.part(cid,g,{zoom:7})};
  cage('porta',-9.3);cage('portb',9.8);
  /* SFP transceiver in port A, with a black dust plug */
  const q=G(-9.3,-9.4),M=steel('#bab6aa');k.put(q,k.rbox(m(13.4),m(8.4),m(20),m(.3),M,m(.15)),0,-m(.1),-m(11));k.put(q,k.rbox(m(12.9),m(8.2),m(6.6),m(.5),mat('#15171a',{roughness:.55}),m(.3)),-m(.1),-m(.5),m(9));k.put(q,k.box(m(2.8),m(.9),m(2.2),shiny()),0,m(4),m(8.6));k.put(q,k.rbox(m(6),m(.9),m(7),m(.2),shiny(),0),0,-m(4.8),m(3));
  /* wire bail: two arms and the blue sleeve on top */
  for(const s of [-1,1]){const c=new T.CatmullRomCurve3([[s*7.1,-4.2,11.5],[s*7.1,-3.4,12.4],[s*7.1,2,12],[s*6.9,4,11.2],[s*6,4.9,10.8],[s*5,5,10.8]].map(p=>new T.Vector3(...p.map(m))));q.add(k.mesh(new T.TubeGeometry(c,40,m(.45),10,false),shiny()))}
  const bl=k.mesh((()=>{const c=new T.CylinderGeometry(m(.95),m(.95),m(10.8),24);c.rotateZ(Math.PI/2);return c})(),mat('#1f7fe0',{roughness:.4}));k.put(q,bl,0,m(5),m(10.8));k.extra('sfp',q);k.part('sfp',q,{zoom:7,az:-.5,el:.35})}
}
