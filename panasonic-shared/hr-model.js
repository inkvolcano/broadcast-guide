/* Panasonic AW-UR100 and AW-HR140 outdoor cameras, 3D model.
   Scale: 1 unit = 40 mm; everything is built in millimetres inside one group.
   Shape measured on the maker's drawing of the AW-UR100 (AW-UR100_cad.pdf). The AW-HR140 has the same upper part, 10 mm lower (installation instructions, page 17):
   dy moves everything above the pedestal. x to the right as seen from the front, y up from the floor, z towards the lens; pan axis x = 0, z = 0.
   HR_BUILD('hr' | 'ur') returns the build function. */
window.HR_BUILD=dev=>(k)=>{
 const UR=dev=='ur',{T,rough,mt,PANEL,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,skin,fan,lathe,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,rj,lz}=PAN_TOOLS(k,true);
 const BODY=rough('#838d93','body',{metalness:.5,roughness:.44}),FOOT=rough('#a3abb0','foot',{metalness:.6,roughness:.4}),SEAM=mt('#4d5458'),GAP=mt('#141619',{roughness:.8}),INK='#22262a';
 const PI=Math.PI,cos=Math.cos,sin=Math.sin,dy=UR?0:-10,S=1/40,M=new T.Group;M.scale.setScalar(S);M.position.set(0,-4.6,1.6);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),range=(a,b,n)=>Array.from({length:n+1},(_,i)=>mix(a,b,i/n));

 /* round holes through a surface: the picture leaves out what lies inside them. holes: [a, b, r, side] seen along axis x (z,y), y (x,z) or z (x,y) */
 const drill=(o,ax,holes)=>{const u=holes.map(h=>new T.Vector4(h[0],h[1],h[2],h[3]||0)),q=ax=='x'?'vL.zy':ax=='y'?'vL.xz':'vL.xy',s=ax=='x'?'vL.x':ax=='y'?'vL.y':'vL.z';
  const on=m=>{m.onBeforeCompile=sh=>{sh.uniforms.uH={value:u};sh.vertexShader='varying vec3 vL;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');
    sh.fragmentShader='varying vec3 vL;uniform vec4 uH['+u.length+'];\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','for(int i=0;i<'+u.length+';i++){if(distance('+q+',uH[i].xy)<uH[i].z&&(uH[i].w==0.||uH[i].w*'+s+'>0.))discard;}\n#include <clipping_planes_fragment>')};
   m.customProgramCacheKey=()=>'drill'+ax+u.length;m.clone=function(){return on(new T.MeshStandardMaterial().copy(this))};return m};
  o.traverse(m=>{if(m.isMesh)m.material=on(m.material.clone())});return o};
 /* a screw at the bottom of a round hole. f(angle) gives the edge point on the surface, b the depth direction */
 const hex=(r=3.3)=>G([k.cyl(r,3,SIL,{top:r*.94})],[k.cyl(r*.52,.12,'#0c0d0e',{seg:6}),0,0,3]);
 const well=(g,c,e1,e2,n,r,edge,deep=7,sr=3.3)=>{const V=(a,t)=>{const p=[0,1,2].map(i=>c[i]+(e1[i]*cos(a)+e2[i]*sin(a))*r),h=edge(p);return p.map((v,i)=>v+n[i]*(h-(1-t)*0)-(1-t)*n[i]*(h+deep))};
  const N=40,rows=range(0,2*PI,N).map(a=>[V(a,0),V(a,1)]);g.add(skin(rows,BODY,{lim:.5}));
  const w=new T.Group;w.position.set(...c.map((v,i)=>v-n[i]*deep));w.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...n));k.put(w,k.cyl(r+.2,.3,'#5b6367'));k.put(w,hex(sr),0,0,.3);g.add(w)};

 /* ================= pedestal ================= */
 /* outline of the wall from the middle of the front to the rear, right half: parameter t 0..1 round the front, 1..2 straight to the rear */
 const ZR=-119.5,wall=UR?{prof:[[1,104],[20,103],[97,96.3],[109,87.6]],top:109}:{prof:[[1,101.6],[98.7,88]],top:98.7},Rw=y=>lerp(y,wall.prof);
 const low=UR?t=>t<=1?lerp(t*90,[[0,13],[24.5,13],[34,1],[68.5,1],[80.5,20],[90,20]]):lerp((t-1)*-ZR,[[0,20],[52,20],[73,1.2],[200,1.2]]):t=>t<=1?lerp(t*90,[[0,5.7],[24.5,5.7],[32,2],[60,2],[71,5.7],[90,5.7]]):lerp((t-1)*-ZR,[[0,5.7],[59,5.7],[65,2],[200,2]]);
 const pt=(t,y)=>{const r=Rw(y);if(t<=1){const a=t*PI/2;return [sin(a)*r,y,cos(a)*r]}return [r,y,(t-1)*ZR]};
 {const ts=[...new Set([...range(0,1,60),24.5/90,34/90,32/90,68.5/90,71/90,80.5/90,...range(1,2,26),1+52/119.5,1+59/119.5,1+65/119.5,1+73/119.5])].sort((a,b)=>a-b),ys=UR?[0,.25,.5,.75]:[0,.25,.5,.75,1];
  const base=new T.Group;for(const s of [1,-1]){const f=p=>[s*p[0],p[1],p[2]];
   base.add(skin(ts.map(t=>{const l=low(t),hi=UR?97:98.7,r=(UR?[0,.2,.5,.8,1]:ys).map(q=>pt(t,mix(l,hi,q)));if(UR)r.push(pt(t,109));return r.map(f)}),BODY,{lim:.86,flip:s<0}));
   base.add(skin(ts.map(t=>{const p=pt(t,low(t)),i=[p[0]*.955,p[1],p[2]*(t>1?1:.955)],u=[i[0],p[1]+10,i[2]];return [p,i,u].map(f)}),BODY,{flip:s>0}))}
  /* top face with a round opening for the turning part */
  const ytop=wall.top,rt=Rw(ytop);base.add(skin([...range(0,2,80)].map(t=>[pt(t,ytop),[sin(t*PI/2)*77,ytop+(UR?.4:.3),cos(t*PI/2)*77]]),BODY),skin([...range(0,2,80)].map(t=>{const p=pt(t,ytop);return [[-p[0],p[1],p[2]],[-sin(t*PI/2)*77,ytop+(UR?.4:.3),cos(t*PI/2)*77]]}),BODY));
  put(base);k.part('pedestal',base,{at:[70,60,70],zoom:12});
  put(lathe([[78,ytop-2],[78,112+dy+1]],GAP));put(lathe([[78,ytop+.2],[70,ytop+.2]],GAP));
  /* small clips in the gap */
  for(const a of [20,45,90,135,200,250,315]){const g=G([k.box(9,2.2,2,GAP)]);g.rotation.y=a*PI/180;put(g,sin(a*PI/180)*79,110.5+dy,cos(a*PI/180)*79)}
  if(UR){/* ring of ventilation slots on the sloping edge */
   const g=new T.Group,one=(t,s)=>{const a=pt(t,99.6),b=pt(t,108),d=new T.Vector3(...b).sub(new T.Vector3(...a)),q=new T.Group,tan=t<=1?new T.Vector3(cos(t*PI/2),0,-sin(t*PI/2)):new T.Vector3(0,0,-1),up=d.clone().normalize(),n=tan.clone().cross(up).normalize();if(n.dot(new T.Vector3(...a))<0)n.negate();
     const m=new T.Matrix4().makeBasis(up.clone().cross(n),up,n);q.quaternion.setFromRotationMatrix(m);q.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);k.put(q,rb(3.6,9.2,.25,1.75,SEAM,0),0,0,-.05);k.put(q,rb(3,8.6,.3,1.45,DEEP,0),0,0,-.02);if(s<0){const w=new T.Group;w.scale.x=-1;w.add(q);g.add(w)}else g.add(q)};
   for(let i=0;i<=24;i++){one(i/24.0,1);if(i)one(i/24.0,-1)}for(let i=1;i<=18;i++){one(1+i*6/119.5,1);one(1+i*6/119.5,-1)}
   put(g);k.part('vents',g,{at:[0,104,93],zoom:9,n:[0,.5,1]})}
  else{/* notches in the top edge that give access to four screws */
   for(const [x,z] of [[62,62],[-62,62],[79,-73],[-79,-73]]){const a=z>0?Math.atan2(x,z):x>0?PI/2:-PI/2,g=G([k.box(9.5,9,7,SEAM),0,-.6,-3.3],[k.box(8,8.4,7.4,GAP),0,0,-3.3],[k.box(9.5,.8,7.2,SEAM),0,-5,-3.2]);g.rotation.y=a;const r=z>0?Rw(94.5)+.3:0;put(g,z>0?sin(a)*r:x>0?Rw(94.5)+.3:-Rw(94.5)-.3,94.6,z>0?cos(a)*r:z);const h=hex(3.4);h.rotation.x=-PI/2;put(h,z>0?sin(a)*84:x*1.05,89,z>0?cos(a)*84:z)}}
  if(UR)for(const s of [1,-1]){const h=G([k.cyl(4.2,.3,'#5b6367')],[hex(3.4)]);h.rotation.x=-PI/2;put(h,s*75,109.2,-73)}
  /* model name on the front */
  if(!UR){const t=tx('AW-HR140',3.4,{color:INK}),r=Rw(73);put(t,0,73,r+.4);t.rotation.x=-.12}
 }
 /* feet: outline in plan [x, z], hole and, at the front, the small hole for the drop-prevention wire */
 {const foot=(l,h,s)=>{const p=l.map(([x,z,r])=>[s*x,z,r||0]);if(s<0)p.reverse();const sh=k.shape(rc(p,8));for(const [x,z,r] of h){const q=new T.Path;q.absarc(s*x,z,r,0,2*PI);sh.holes.push(q)}const o=k.mesh(new T.ExtrudeGeometry(sh,{depth:9.6,bevelEnabled:true,bevelThickness:.8,bevelSize:.8,bevelSegments:3,curveSegments:24}),FOOT);o.rotation.x=PI/2;o.position.y=10.2;const g=new T.Group;g.add(o);for(const [x,z,r] of h)if(r>3){const w=k.ring(r+1.3,r,.2,'#8d9599');w.rotation.x=-PI/2;k.put(g,w,s*x,11,z)}return g};
  const R0=UR?4.5:4.25;for(const s of [1,-1]){
   const fr=foot([[60,82],[81,89,13],[106.5,80,22],[107,56,11],[101,50.5,7],[85,50]],[[88,76,R0],[100,57.5,1.8]],s),re=foot([[90,-82],[101,-84,2],[121,-90.5,4],[134,-104,24],[121,-117,4],[101,-123.5,2],[90,-122]],[[115,-103.6,R0]],s);
   put(fr);put(re);k.part('foot',fr,{at:[s*88,11,76],zoom:7,n:[0,1,.5]});k.part('foot',re,{at:[s*115,11,-103.6],zoom:7,n:[0,1,-.5]});
   const w=k.ring(2.8,1.8,.15,'#8d9599');w.rotation.x=-PI/2;k.part('wirehole',put(w,s*100,11,57.5),{zoom:5,n:[0,1,.5]})}}
 /* underside plate */
 {const D=[];for(const a of range(0,PI,60))D.push([cos(a)*92,sin(a)*92]);D.push([-92,-115],[-90,-118],[90,-118],[92,-115]);const u=k.face(M,'bottom',0,UR?15:5.2,0),l=(x,z)=>[x,z];k.put(u,k.ext(k.shape(D.map(([x,z])=>[x,z])),1.4,BODY,.3),0,0,-1.4);
  for(const s of [1,-1])for(const [z,x] of [[0,85],[-60,85],[-114,85],[60,60],[-114,36]])k.put(u,hex(3),s*x,z,0);k.put(u,hex(3),0,85,0);
  if(UR){/* cooling ribs along the edge */for(const s of [1,-1])for(const z of [-7,-16,-27,-37,-57,-67])k.put(u,k.box(9,1.6,5,BODY),s*96,z,-1);for(const s of [1,-1])for(const a of [82,74,67,20,28,36]){const b=k.box(9,1.6,5,BODY);b.rotation.z=(90-a)*PI/180;k.put(u,b,s*sin(a*PI/180)*97,cos(a*PI/180)*97,-1)}}}

 /* ================= rear panel ================= */
 {const g=new T.Group,y0=UR?12:3,ys=[y0,21,24,40,60,80,97].map(y=>y+dy*(y>30?1:y>20?1:0)),hw=y=>Rw(Math.max(y,1)),topA=x=>102.5+dy-7*(x/88)**2;
  /* closing face behind the frame: outer wall to the arch */
  const F=[];for(const y of [UR?1.5:2.2,30,60,88+dy,96+dy])F.push([hw(y)-.6,y]);for(const x of range(86,-86,28))F.push([x,topA(x)]);for(const y of [96+dy,88+dy,60,30,UR?1.5:2.2])F.push([-hw(y)+.6,y]);
  const f=k.face(M,'right',0,0,ZR),at=(o,x,y,z=0)=>k.put(f,o,x,y,z);
  at(k.ext(k.shape(F.map(([x,y])=>[-x,y])),1.6,BODY,0),0,0,-1.6);
  for(const s of [1,-1])g.add(skin(range(0,1,20).map(i=>{const x=s*mix(0,87,i);return [[x,topA(x),ZR],[x,(UR?109:98.7),ZR]]}),BODY,{flip:s<0}));put(g);
  /* ledge under the frame, and the two hooks beside it */
  at(k.ext(k.shape(rc([[-99,y0],[99,y0],[98,22+dy,1],[70,22+dy,2],[67,27+dy,4],[30,27+dy,6],[27,19+dy,4],[-27,19+dy,4],[-30,27+dy,6],[-67,27+dy,4],[-70,22+dy,2],[-98,22+dy,1]])),4.4,BODY,.3),0,0);
  for(const s of [1,-1])at(k.ext(k.shape(rc([[s*90,22+dy],[s*98,22+dy],[s*96,32+dy,2],[s*90,32+dy,1]])),3.4,BODY,.3),0,0);
  const out=(e,b=0)=>rc([[-77+e,86-e,13],[77-e,86-e,13],[77-e,28+e,11],[34-e*.3,28+e,8],[26-e*.6,19+e,5],[-26+e*.6,19+e,5],[-34+e*.3,28+e,8],[-77+e,28+e,11]],10).map(([x,y])=>[x,y+dy]);
  const ringS=(a,b,d,m)=>{const s=k.shape(a);s.holes.push(new T.Path(b.map(p=>new T.Vector2(...p))));return k.mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m)};
  at(ringS(out(0),out(4.6),4.6,BODY),0,0);at(ringS(out(4.8),out(6.6),5.2,mt('#26292c',{roughness:.9})),0,0);at(ringS(out(6.8),out(8.8),4.8,BODY),0,0);
  at(k.ext(k.shape(out(8.6)),1.5,BODY,0),0,0);
  /* ears with the four holes for the cable cover */
  for(const s of [1,-1])for(const y of [86.8,25.8]){const up=y>50,o=G([k.ext(k.shape(rc([[-5,up?-2.5:2.5],[5,up?-2.5:2.5],[5,up?5:-5,5],[-5,up?5:-5,5]],8)),4.6,BODY,.2)],[k.ring(2.6,1.7,.3,SIL),0,0,4.8],[k.cyl(1.7,.12,DEEP),0,0,4.85]);k.part('coverhole',at(o,s*48,y+dy),{zoom:5})}
  /* cross-shaped guides at the top and the holes under them */
  for(const s of [1,-1]){at(G([k.box(14,3.6,3,BODY),0,0,1.5],[k.box(3.6,13,3,BODY),0,0,1.5],[k.cyl(4,5,BODY)],[k.ring(3,1.9,.4,SIL),0,0,5],[k.cyl(1.9,.1,DEEP),0,0,5.05]),s*63,93+dy);at(G([k.ring(2,1.5,.3,SEAM)],[k.cyl(1.5,.1,DEEP)]),s*63,21+dy,4.5)}
  const pz=1.55,lab=(s,x,y,h=2.1,o={})=>at(tx(s,h,{color:INK,...o}),x,y+dy,pz+.15),c=(o,x,y,z=0)=>at(o,x,y+dy,pz+z);
  for(const s of [1,-1])for(const y of [73.5,39])c(screw(2.7,SIL,1.2),s*64.5,y);for(const y of [73.5,30.8])c(screw(2.7,SIL,1.2),UR?0:0,y);
  const xlr=()=>{const g=G([rb(22,24.5,1.2,1.2,NI,.2)],[k.ring(9.4,8.4,3.4,BLK),0,0,1.2],[k.cyl(8.4,.4,DEEP),0,0,1.2]);for(const [x,y] of [[-4.3,0],[4.3,.9],[-2,-3.8],[2.2,-3]])k.put(g,k.cyl(1.05,2.6,GOLD),x,y,1.5);k.put(g,rect(3,1.2,2,BLK),0,7.6,1.4);k.put(g,screw(1.8,SIL,.9),8.1,9.2,1.2);k.put(g,screw(1.8,SIL,.9),-8.1,-9.2,1.2);return g};
  const dc=(x,y)=>{const g=G([rect(2.6,.24,.05,INK),0,.45]);for(const d of [-.95,0,.95])k.put(g,rect(.65,.24,.05,INK),d,-.35);c(g,x,y,.15)};
  const earth=(x,y)=>{const g=G([rect(.26,2.6,.05,INK),0,1.3],[rect(4,.26,.05,INK)]);for(const d of [-1.8,0,1.8]){const b=rect(.26,2.2,.05,INK);b.rotation.z=-.5;k.put(g,b,d-.5,-1)}c(g,x,y,.15)};
  const mode=(n,y=-1.1)=>{const g=G([rb(5.4,5.2,.6,.3,BLK,.1)]);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(n==2?2.5:1.2);k.put(g,rect(n==2?1.8:.8,4,.1,'#2b2e31'),x,0,.6);k.put(g,rect(n==2?1.5:.7,1.4,.7,'#d9dcda'),x,y,.6)}return g};
  if(UR){
   k.part('sfp',c(G([k.frame(16.4,11.6,7,.6,.5,SIL)],[rect(15.2,10.4,.4,DEEP)],[rb(13,8.6,5.4,.6,'#1c1e21',.2),0,-.6,.4],[k.cyl(2.2,.3,DEEP),-3,.4,5.8],[k.cyl(2.2,.3,DEEP),3,.4,5.8],[k.ring(2.5,2.2,.4,'#6d757a'),-3,.4,5.8],[k.ring(2.5,2.2,.4,'#6d757a'),3,.4,5.8],[rect(1,3.4,.8,'#6d757a'),0,-3,5.7]),-55,61));lab('SFP+',-55,70.6);
   const x3=-34.8,x12=-17.5,xg=1.6;k.part('sdi3',c(bnc(false,8.6),x3,62.2));k.part('sdi12',c(bnc(false,8.6),x12,62.2));k.part('gl',c(bnc(false,8.6),xg,62.2));lab('3G SDI OUT',x3,70.6);lab('12G SDI OUT',x12,70.6);lab('G/L IN',xg,69);
   for(const x of [-41.8,-5.4])c(screw(2,SIL,1),x,58.2);c(G([k.ring(1.7,1.2,.2,SEAM)],[k.cyl(1.2,.1,DEEP)]),-10.8,58.6);
   lab('POWER/',15.8,73.2);lab('STANDBY',15.8,70.6);k.part('lamp',c(G([k.ring(1.4,1,.3,'#50585c')],[k.cyl(1,.3,mt('#2fbf5a',{emissive:'#000000'}))]),15.7,66.3),{zoom:5});
   k.part('rs422',c(rj(16,13),30.7,60.6));lab('RS-422',30.8,70.6);k.part('lan',c(rj(18.6,15,1),52.8,59.6));lab('LAN',52.8,73.2);lab('ACT',47.6,70.6);lab('LINK',57.8,70.6);
   k.part('mode',c(mode(2,1.1),-47.3,46),{zoom:5});lab('MODE',-47.3,51);
   {const g=G([k.ext(k.shape(rc([[-10.2,6,4],[10.2,6,4],[8.6,-6,4],[-8.6,-6,4]].map(([x,y,r])=>[x,y,r]))),.8,NI,.2)],[k.ext(k.shape(rc([[-8,4,2.4],[8,4,2.4],[6.9,-4,2.4],[-6.9,-4,2.4]])),4.6,NI,.3)],[k.ext(k.shape(rc([[-7.2,3.3,2],[7.2,3.3,2],[6.2,-3.3,2],[-6.2,-3.3,2]])),.4,BLK,0),0,0,4.8]);for(let i=0;i<5;i++)k.put(g,k.cyl(.8,.15,'#4a4e52'),(i-2)*2.75,1.4,5.2);for(let i=0;i<4;i++)k.put(g,k.cyl(.8,.15,'#4a4e52'),(i-1.5)*2.75,-1.4,5.2);for(const s of [1,-1])k.put(g,G([k.cyl(2.7,4.4,SIL,{seg:6})],[k.cyl(1.3,.1,DEEP),0,0,4.4]),s*12.5,0,.6);
    g.rotation.z=PI;k.part('dsub',c(g,-17,44))}lab('AUDIO/EXT',-17,53.4);
   k.part('dcin',c(xlr(),15,41));{lab('12 V',10,56);dc(15,56);lab('IN',19.3,56)}
   c(rb(24.6,6.6,.12,1,'#f3f4f2',0),39.2,47.5);c(rb(24,6,.16,.8,BODY,0),39.2,47.5);lab('Do not connect PoE',39.2,48.8,1.9);
   k.part('gnd',c(G([k.cyl(4.3,.6,SIL)],[screw(4,SIL,1.8),0,0,.6]),55.6,41.6),{zoom:5});lab('SIGNAL GND',44,37.3);earth(62.4,46);
  }else{/* positions on the picture of the rear panel, page 14 of the operating instructions */
   const q=(u,v)=>[(u-443.5)/3.25,(341-v)/3.25+10],P=(id,o,u,v,opt)=>k.part(id,c(o,...q(u,v)),opt),L=(s,u,v,h=2.1)=>lab(s,...q(u,v),h);
   P('rs422',rj(14.6,12),271,175);L('RS-422',273,147);P('lan',rj(17.4,14.4,1),332.5,179);L('10BASE-T/',333,135);L('100BASE-TX',333,146);L('ACT',315,210);L('LINK',353,210);
   L('POWER/',407,128);L('STANDBY',407,138.5);P('lamp',G([k.ring(1.4,1,.3,'#50585c')],[k.cyl(1,.3,mt('#2fbf5a',{emissive:'#000000'}))]),410.5,150,{zoom:5});
   P('dcin',xlr(),411,219);L('12V',398,173.5);dc(...q(411,173.5));L('IN',423,173.5);
   for(const [id,u] of [['gl',489],['sdi1',541],['sdi2',593]])P(id,bnc(false,9),u,172);L('G/L IN',490,146);L('1/PM',541,146);L('2',594,146);L('SDI OUT',567,135);{const [xa,ya]=q(534,135),[xb]=q(600,135);c(rect(6.5,.25,.05,INK),q(533,135)[0]-0,ya,.15);c(rect(6.5,.25,.05,INK),xb,ya,.15)}
   for(const u of [466,567])c(screw(2,SIL,1),...q(u,185));P('mode',mode(2),638,170,{zoom:5});L('MODE',638,154);
   {const g=G([k.cyl(9.6,2.4,NI,{seg:6})],[k.cyl(7.6,5,NI),0,0,2.4],[k.ring(7,5,6,NI),0,0,2.6],[k.cyl(5,.4,DEEP),0,0,7.5],[k.cyl(4.3,.5,BLK),0,0,7.6],[rb(5.4,4,3.4,.8,NI,.2),0,-7.4,2.4]);for(let i=0;i<5;i++){const a=PI/2+i*2*PI/5;k.put(g,k.cyl(.55,.7,GOLD),cos(a)*2.7,sin(a)*2.7,8)}k.put(g,k.cyl(.55,.7,GOLD),0,0,8);k.put(g,tx('PUSH',1.3,{color:INK}),0,-7.4,6);P('audio',g,488.5,236)}L('AUDIO IN(1/2)',500,275);
   P('gnd',G([k.cyl(4.3,.6,SIL)],[screw(4,SIL,1.8),0,0,.6]),550.5,220,{zoom:5});L('SIGNAL GND',567,252);earth(...q(567,238));
   {const g=G([k.cyl(5.6,1,NI)],[k.ring(5.4,4.2,3.4,NI),0,0,1],[k.cyl(4.2,1.4,BLK),0,0,1]);for(const [x,y] of [[-1.5,1.5],[1.5,1.5],[-1.5,-1.5],[1.5,-1.5]])k.put(g,k.cyl(.55,.15,GOLD),x,y,2.4);P('ext',g,616,227.5)}L('EXT',629.5,201);
  }}

 /* ================= turning part ================= */
 const turn=new T.Group,TY=285.6;put(turn,0,dy,0);const tp=(o,x=0,y=0,z=0)=>k.put(turn,o,x,y,z);
 /* height of the top surface along the depth (u to the rear), and the outline in plan */
 const topY=u=>lerp(u,[[-90,131],[-86.5,135],[-80,143.5],[-70,153.3],[-60,161],[-50,167.4],[-40,172.6],[-30,176.8],[-20,179.7],[-10,181.4],[0,182],[10,182],[20,181.5],[30,180.6],[45,178],[60,173.2],[75,167.6],[90,160.7],[100,154.5],[110,145],[118,134.5],[123,127]]);
 const pad=(x,u)=>{if(x<-48||x>51)return 0;const st=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)},f=-58+Math.abs(x)*.09;return 3*st(f,f+10,u)*st(-48,-36,x)*(1-st(20,60,u))+4.8*st(-6,46,x)*Math.exp(-(((u-14)/24)**2))};
 const plan=[];{const a0=Math.asin(50/87.5);for(const a of range(PI-0,0,1))0;
  /* [x, u] from the arm side round the front to the other side and the rear */
  for(const a of range(a0,-PI/2,70))plan.push([sin(a)*87.5,-cos(a)*87.5]);
  const c=new T.CatmullRomCurve3([[-87.5,0],[-87,20],[-84.5,42],[-80,62],[-74,79],[-64,93],[-52,105],[-40,113.5],[-27,120],[-14,123.6],[0,124.6],[14,123.6],[26,119.5],[36,114],[44,107],[48.5,100],[50,92]].map(([x,u])=>new T.Vector3(x,u,0)),false,'centripetal');for(const v of c.getSpacedPoints(90).slice(1))plan.push([v.x,v.y]);
  for(const u of range(92,-71.8,60).slice(1))plan.push([50,u])}
 {const g=new T.Group,N=64,tap=y=>1-(y-112)*.00065,top=([x,u])=>topY(u)+pad(x,u);
  const w=skin(plan.map(p=>{const h=top(p);return range(0,1,6).map(t=>{const y=mix(112,h,t),s=p[0]>49.9&&p[1]>-70?1:tap(y);return [p[0]*s,y,-p[1]*s]})}),BODY,{lim:.86,flip:true});
  const r=skin(plan.map(p=>range(1,0,N).map(t=>{const y=top([p[0]*t,p[1]*t+(1-t)*0]),s=p[0]>49.9?1:mix(1,tap(top(p)),t);return [p[0]*t*s,y,-p[1]*t*s]})),BODY,{lim:.9,flip:true});
  drill(w,'z',[[-32,156.2,6,1],[32,156.2,6,1]]);drill(r,'z',[[-32,156.2,6,1],[32,156.2,6,1]]);
  g.add(w,r);k.part('pan',g,{at:[-60,150,60],zoom:14,n:[-.7,.3,1]});
  /* lower ring and shelf under the arm */
  const a0=Math.asin(50/87.5),R=[];for(const a of range(a0-.02,PI-a0+.02,50))R.push([sin(a),cos(a)]);g.add(skin(R.map(([s,c])=>[[87.5*s,112,87.5*c],[86.9*s,122.6,86.9*c],[85.6*s,124,85.6*c]]),BODY,{lim:.8,flip:true}),skin(R.map(([s,c])=>[[85.6*s,124,85.6*c],[50,124,85.6*c]]),BODY,{flip:true}));
  const u=k.face(g,'bottom',0,112,0);k.put(u,k.ext(k.shape(plan.map(([x,u])=>[x,-u])),.6,GAP,0),0,0,-.7);
  for(const s of [-1,1])well(g,[s*32,156.2,60],[1,0,0],[0,1,0],[0,0,1],6,p=>{let lo=0,hi=30;for(let i=0;i<24;i++){const m=(lo+hi)/2,z=60+m,ins=p[1]<topY(-z)+pad(p[0],-z)&&Math.hypot(p[0],z)<87.5*tap(p[1]);ins?lo=m:hi=m}return lo},4);
  /* engraved lines and the seams of the reinforcement arm cover with its screw */
  {const l=(x,y)=>tube(range(-x,x,12).map(v=>[v,y,Math.sqrt((87.5*tap(y))**2-v*v)+.02]),.22,SEAM,.1,30);g.add(l(28.5,116.3),l(8.5,121.3))}
  {const X=(y,z)=>{const u=-z;let b=-87.5;if(u<0)b=-Math.sqrt(Math.max(0,87.5**2-u*u));else b=lerp(u,[[0,-87.5],[20,-87],[42,-84.5]]);return b*tap(y)},E=[];for(const y of range(178.5,132,12))E.push([mix(-25,-23.4,(178.5-y)/46),y]);E.push([-22.6,128.6],[-19.6,127]);for(const z of range(-16,30,12))E.push([z,127]);E.push([33.4,128.6],[34.2,132]);for(const y of range(136,170.4,10))E.push([mix(34.2,35.8,(y-132)/40),y]);
   g.add(tube(E.map(([z,y])=>[X(y,z)-.05,y,z]),.35,SEAM,.1,160));const D=[[-23.6,135.4+0]];
   const s=G([k.cyl(5.4,.3,'#5b6367')],[k.ring(5.6,5,.5,SEAM)],[hex(3.4),0,0,.2]);s.rotation.y=-PI/2;k.part('armcover',k.put(g,s,X(135,-3.4)-.15,135.2,-3.4),{zoom:7});
   const T0=[[-80.6,178.2],[-74,178.6],[-62,180.2],[-54.5,181.6]];g.add(tube(T0.map(([x])=>[x,topY(-36)+.1+.0,36*1]).map(([x,y,z])=>[x*.985,y,z]),.3,SEAM,.1,30));g.add(tube(T0.map(([x])=>[x*.985,topY(25)+.1,-25]),.3,SEAM,.1,30))}
  /* two screws on the slope at the rear */
  for(const s of [-1,1]){const h=G([k.cyl(5.6,.3,'#5b6367')],[k.ring(5.9,5.2,.5,SEAM)],[hex(3.4),0,0,.2]);const p=new T.Vector3(s*23,topY(110),-110),n=new T.Vector3(0,.68,-.73);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);k.put(g,h,p.x,p.y+.2,p.z-.2)}
  tp(g)}

 /* ================= the arm with the tilt motor ================= */
 {const g=new T.Group,XM=y=>lerp(y,[[127,87],[131,88.3],[142,92.2],[165,100],[180,104.2],[195,107.6],[210,110.7],[225,113.4],[245,116.3],[262,117.7],[285,118],[292,117.3],[300,114.9],[310,110.3],[320,103.6],[327,97.4],[335,88.8],[343,78.5],[350,67.2],[355,58],[358,52.6],[359.4,50.2]]);
  const Zf=(y,s)=>{if(y<157){const t=(y-127)/30;return 62*Math.sqrt(Math.max(0,1-(1-t)**2))**1.02}const f=s>0?[[157,62.2],[182,66.5],[215,70.2],[250,73],[285,74]]:[[157,62.5],[172,64.7],[215,70.4],[250,73],[285,74]];if(y<=285)return lerp(y,f);const t=(y-285.6)/74;return 74*Math.sqrt(Math.max(0,1-t*t))};
  const ys=[...range(127.02,157,14),...range(160,285,22),...range(289,350,18),352,354.5,356.5,358,359,359.5],W=40,X=(y,z)=>{const h=Zf(y,Math.sign(z)||1);return 50+(XM(y)-50)*Math.sqrt(Math.max(0,1-(z/Math.max(h,.01))**2))};
  const out=skin(ys.map(y=>range(-1,1,W).map(t=>{const a=t*PI/2,s=sin(a),h=Zf(y,s);return [50+(XM(y)-50)*cos(a),y,s*h]})),BODY,{lim:.86});
  /* bottom: the round edge runs straight out along the tilt axis */
  const bl=[];for(const y of ys.filter(y=>y<157.5))bl.push(y);
  const inn=skin(ys.map(y=>[[50,y,-Zf(y,-1)],[50,y,0],[50,y,Zf(y,1)]]),BODY,{flip:true});
  const H=[[0,347],[59.8,306.5],[-59.8,306.5],[61.5,235.5],[-61.5,235.5],[56.5,182.6],[-37.5,152.6]];
  drill(out,'x',H.map(h=>[h[0],h[1],6]));g.add(out,inn);
  for(const [z,y] of H){const e=p=>X(p[1],p[2])-50,d0=Math.min(...range(0,2*PI,16).map(a=>e([0,y+6*sin(a),z+6*cos(a)])));well(g,[50,y,z],[0,0,1],[0,1,0],[1,0,0],6,p=>e(p)-.0,-Math.max(1,d0-5))}
  /* oval cover plate with two screws */
  g.add(tube(range(0,2*PI,60).map(a=>{const z=15+32*cos(a),y=160.3+28.6*sin(a);return [X(y,z)+.05,y,z]}),.35,SEAM,.1,180));
  for(const [z,y] of [[16,180.4],[10,140.5]]){const h=G([k.cyl(4.9,.3,GAP)],[hex(3.5),0,0,.1]);const a=X(y,z),dyy=(X(y+2,z)-X(y-2,z))/4,dz=(X(y,z+2)-X(y,z-2))/4;h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(1,-dyy,-dz).normalize());k.put(g,h,a-.1,y,z)}
  tp(g);k.part('arm',g,{at:[112,250,20],zoom:14,n:[1,.15,.4]})}
 /* reinforcement arm on the other side, and its disc on the tilt axis */
 {const g=new T.Group,b=k.shape(rc([[-21,178],[-1,178],[-1,252],[-8,262],[-14,262],[-21,252]].map(([x,y])=>[x,y]))),o=k.mesh(new T.ExtrudeGeometry(b,{depth:5,bevelEnabled:false}),BLK);o.rotation.y=-PI/2;o.position.set(-49,0,0);g.add(o);const d=k.cyl(50,3.4,BLK,{seg:72});d.rotation.y=PI/2;k.put(g,d,-53,TY,0);tp(g);k.part('strut',g,{at:[-51.5,205,-10],zoom:9,n:[-1,.1,1]})}

 /* ================= camera head ================= */
 const tiltG=new T.Group;tp(tiltG,0,TY,0);
 {const g=new T.Group,H=295.5-TY,FZ=75.4;
  /* outline of the middle at x = 0, seen from the side: [z, y] from the lower front edge, under, behind and over to the tip of the visor */
  const O=[[75.2,-45.6],[74.4,-51],[70.5,-56.4],[64,-61.5],[52,-70],[41,-78.6],[36,-79.6],[24,-80.7],[12,-81.4],[0,-81.7],[-14,-80.6],[-28,-77.4],[-42,-71.4],[-55,-63],[-67,-52.5],[-77,-40.6],[-85,-27],[-90.4,-13.6],[-93,0],[-92.4,14],[-89,28],[-83,42],[-74,54.8],[-62.6,65.6],[-49,73.6],[-36,78],[-28,79.4],[-14,81.2],[0,81.6],[20,80.6],[40,77.4],[60,73.2],[80,68.4],[100,63.4],[116,58.8],[123,57.4]];
  const TIP=[130.4,54.6],crown=x=>{const t=(x/47)**2;return {up:1-.103*t,dn:1-.118*t,re:1-.19*t,fr:1-.05*t}};
  const secC=x=>{const c=crown(x);return [...O,TIP].map(([z,y])=>{const f=z<0?c.re+(1-c.re)*0:z>75.5?mix(1,c.fr,Math.min(1,(z-75.5)/50)):1,v=y>=0?mix(1,c.up,Math.min(1,y/50)):mix(1,c.dn,Math.min(1,-y/60));return [z*f,y*(z>105?mix(v,.985,.25):v)]})};
  const xs=range(-47,47,24),tipR=x=>{const s=secC(x);return s.at(-1)};
  const top=skin(xs.map(x=>secC(x).map(([z,y])=>[x,y,z])),BODY,{lim:.82});g.add(top);
  const under=x=>{const [z,y]=tipR(x);return [[x,y,z],[x,y-2.4,z-3.4],[x,51,z-14],[x,50,96],[x,49.4,FZ]]};
  g.add(skin(xs.map(under),BODY,{lim:.8,flip:false}));
  /* closed side towards the arm */
  {const s=secC(47),t47=tipR(47),low=[[t47[0]-2,t47[1]-1.6],[107,41.4],[86.2,29.4],[80.5,25.4],[77.4,20.6],[75.6,15]],sh=k.shape([...s,...low].map(([z,y])=>[-z,y])),c=k.mesh(new T.ShapeGeometry(sh,2),BODY);c.rotation.y=PI/2;c.position.x=47;c.material=c.material.clone();c.material.side=T.DoubleSide;g.add(c);const ck=k.ext(k.shape([[t47[0]-.4,t47[1]-.2],...low,[75,15],[75,50],[100,52]].map(([z,y])=>[-z,y])),3.6,BODY,.2);ck.rotation.y=PI/2;k.put(g,ck,43.2,0,0);const d=k.cyl(42,3.4,BLK,{seg:72});d.rotation.y=PI/2;k.put(g,d,46.8,0,0)}
  g.add(tube(xs.map(x=>{const c=crown(x);return [x,78.9*c.up+.45,-28.6*c.re]}),.35,SEAM,.1,60));
  /* side part: half an ellipse behind, straight to the front, blended into the visor */
  const ax=x=>-x,YT=x=>lerp(ax(x),[[47,73],[55,68.5],[62,64.6],[70,59.4],[78,52],[85,44.4],[91,35.2],[95,26.8],[98.6,17.6],[101,9.4],[102.2,3],[102.6,0]]),YB=x=>lerp(ax(x),[[47,71],[55,68.4],[62,65.6],[70,61],[80,53],[86,47],[92,40],[96.5,30.6],[99.4,22],[101.6,11],[102.4,4],[102.6,0]]),ZB=x=>lerp(ax(x),[[47,78],[55,78],[59,74.6],[64,70],[72,62],[78,55.6],[83,50],[89,42.6],[94,35],[99,20],[101.4,9],[102.6,.6]]);
  const VZ=x=>lerp(ax(x),[[47,123.9],[52,121.6],[60,115.6],[68,108.4],[76,100],[82,93.6],[88,87],[92,81],[95,77],[98,75.4],[103,75.4]]),VY=x=>lerp(ax(x),[[47,53.4],[55,51.6],[64,48.6],[72,44.6],[80,38.6],[86,33],[91,27],[95,20.8],[98.6,14],[101,8],[102.6,0]]);
  const secP=(x,from=0)=>{const yb=YB(x),yt=YT(x),zb=ZB(x),r=[];const cz=Math.min(75.2,75.2);
   const f=Math.max(-yb,-45.6);r.push([75.2,f]);r.push([Math.min(74.4,75.2),Math.max(-yb,-51)]);r.push([70.5,Math.max(-yb,-56.4)]);for(const z of [62,48,32,16])r.push([z,-mix(yb,Math.min(yb,62),z>40?(z-40)/22:0)]);for(const a of range(-PI/2,PI/2,22))r.push([-zb*cos(a),a<0?yb*sin(a):yt*sin(a)]);const ze=VZ(x),ye=VY(x);for(const t of range(0,1,9).slice(1)){const z=ze*t,y=mix(yt,ye,t)+4*t*(1-t)*Math.max(0,(yt-ye)*.36);r.push([z,Math.max(ye,Math.min(yt,y))])}return r};
  const xp=[55,57,60,63,66,70,74,78,82,85,88,91,93,95,97,98.6,100,101,101.8,102.3,102.6].map(v=>-v),pod=skin(xp.slice().reverse().map(x=>secP(x).map(([z,y])=>[x,y,z])),BODY,{lim:.8});
  const HP=[[62.4,40,6],[62.4,-45.4,6],[-27,.0,6.4]];drill(pod,'x',HP);g.add(pod);
  const XS=(z,y)=>{let lo=47,hi=102.6;for(let i=0;i<30;i++){const m=(lo+hi)/2,yb=YB(-m),yt=YT(-m),zb=ZB(-m);const h=y>0?yt:yb,ok=Math.abs(y)<h&&(z>=0||z>-zb*Math.sqrt(1-(y/h)**2));ok?lo=m:hi=m}return lo};
  for(const [z,y,r] of HP){const e=p=>XS(p[2],p[1])-50,d0=Math.min(...range(0,2*PI,16).map(a=>e([0,y+r*sin(a),z+r*cos(a)])));well(g,[-50,y,z],[0,0,1],[0,1,0],[-1,0,0],r,e,-Math.max(1,d0-5))}
  /* inner wall of the side part, groove, and the bridge over it at the front */
  {const cap=(s,x,u)=>{const sh=k.shape([...s,...u].map(([z,y])=>[-z,y])),c=k.mesh(new T.ShapeGeometry(sh,2),BODY);c.rotation.y=PI/2;c.position.x=x;c.material=c.material.clone();c.material.side=T.DoubleSide;g.add(c)};
   cap(secP(-55),-55.02,[[FZ,49.6]]);cap(secC(-47),-46.98,under(-47).slice(1).map(p=>[p[2],p[1]]));const core=k.cyl(56,8.4,GAP,{seg:72});core.rotation.y=PI/2;k.put(g,core,-55.2,0,0);
   const fr=(s,z0)=>{const l=s.filter(p=>p[1]>0&&p[0]>=z0);return l};const A=secC(-47),B=secP(-55),lineAt=(s,z)=>{let y=0;for(let i=1;i<s.length;i++){const [a,b]=[s[i-1],s[i]];if(b[1]>0&&a[1]>0&&a[0]<=z&&b[0]>=z)y=mix(a[1],b[1],(z-a[0])/(b[0]-a[0]||1))}return y},zz=range(0,1,14),za=A.at(-1),zb=B.at(-1);
   g.add(skin([[-55,B,zb],[-47,A,za]].map(([x,s,e])=>zz.map(t=>{const z=mix(66,e[0]-.05,t);return [x,t==1?e[1]:lineAt(s,z),z]})),BODY,{lim:.7}));g.add(skin([[-55,lineAt(B,66)],[-47,lineAt(A,66)]].map(([x,y])=>[[x,y,66],[x,30,66]]),BODY));
   /* chin across the groove */
   g.add(skin([[-55,B],[-47,A]].map(([x,s])=>s.slice(0,3).map(([z,y])=>[x,y,z]).concat([[x,-50,60]])),BODY,{lim:.7}))}
  /* underside of the visor over the side part */
  const xv=[47,52,58,64,70,76,82,87,91,94,97].map(v=>-v),pY=x=>lerp(ax(x),[[47,49],[60,48.4],[66,46.8],[73,42.6],[80,37.2],[86,31.4],[91,24],[95,14],[97,2]]);
  g.add(skin(xv.slice().reverse().map(x=>{const z=VZ(x),y=VY(x);const m=Math.min(1,Math.max(0,(z-FZ)/48));return [[x,y,z],[x,y-2.6*m-.4,z-5*m-.2],[x,mix(y,pY(x),.6),mix(z,FZ,.6)],[x,Math.min(pY(x),y),FZ]]}),BODY,{lim:.75}));
  /* front of the side part: a narrow rim round a dark panel */
  const pan=[[47,-45.4],[66,-45.2],[72,-44.3],[78,-40.4],[84,-34.4],[90,-26],[94.6,-15.6],[96.8,-3.6],[97,4],[96,14],[93.4,20.6],[89,28],[84,33.6],[78,38.8],[72,43.2],[66,46.6],[60,48],[52,48.8],[47,49]],rim=pan.map(([x,y])=>{const n=x<50?0:1,l=Math.hypot(x-60,y)||1;return [-x-(x>66?n*4.6*(x-55)/42:0),y+(y<-30&&x>60?-2.5:0)]});
  {const s=k.shape(rim.map(([x,y])=>[x,y])),o=k.mesh(new T.ShapeGeometry(s,2),BODY);o.material=o.material.clone();o.material.side=T.DoubleSide;o.position.z=FZ-.2;g.add(o)}
  k.put(g,k.ext(k.shape(pan.map(([x,y])=>[-x,y])),.9,mt('#1b1d21',{roughness:.28,metalness:.2}),.1),0,0,FZ-.3);
  tiltG.add(g);k.part('head',g,{at:[-40,70,40],zoom:13,n:[-.3,.4,1]});

  /* front plate of the middle, with the round window */
  const f=new T.Group,sh=k.shape(rc([[-47,-45.6],[42.6,-45.6],[43,49.4,1],[36,51,2],[0,52.4],[-36,51,2],[-47,49]])),h=new T.Path;h.absarc(0,H,30.8,0,2*PI);sh.holes.push(h);
  const pl=k.mesh(new T.ExtrudeGeometry(sh,{depth:4.6,bevelEnabled:false,curveSegments:64}),mt('#141518',{roughness:.42,metalness:.2}));pl.position.z=FZ-1;f.add(pl);const side=k.box(4.4,92,4,BODY);k.put(f,side,45,2,FZ-.6);
  const ring=k.ring(31.4,30.4,.5,'#2d3034');k.put(f,ring,0,H,FZ+3.6);
  for(const x of [-30,30])for(const y of [322.5,272])k.put(f,G([k.ring(4.9,3.9,.4,'#2b2e32')],[k.cyl(3.6,1.6,'#24272b',{top:3.3})],[k.cyl(1.9,.1,DEEP,{seg:6}),0,0,1.6]),x,y-TY,FZ+3.6);
  /* lens behind the window */
  const L=new T.Group;L.add(lz([[30.8,74.5],[30.8,52]],mt('#0b0c0e',{roughness:.5})),lz([[30.8,52],[23,52],[22.6,63],[21.2,64.6],[19.6,64.6]],mt('#4a4a4a',{metalness:.6,roughness:.35})),lz([[19.6,64.6],[18.6,60],[17.6,58.8],[16.8,54],[15.4,53]],mt('#17191c',{roughness:.35})));
  const cap=(r,a,m,z)=>{const q=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,a),m);q.geometry.rotateX(PI/2);return k.put(L,q,0,0,z)};cap(30,.54,mt('#1b3f3a',{roughness:.05,metalness:.75}),29.6);k.put(L,k.ring(15.6,14.4,.6,'#6b5a2c'),0,0,54);
  k.put(L,k.cyl(30.6,.2,mt('#0f1a1e',{roughness:.02,metalness:.5,transparent:true,opacity:.35})),0,0,73.6);L.position.y=H;f.add(L);
  tiltG.add(f);k.part('lens',f,{at:[0,H,FZ+4],zoom:9});

  /* wiper: two parallel arms, drawn at rest */
  const w=new T.Group,wy=y=>y-TY,al=mt('#3b3f44',{metalness:.5,roughness:.4});
  k.put(w,k.ext(k.shape(rc([[-43.5,249.5,4],[-1,249.5,4],[3,243,4],[.5,219,7],[-41.5,219,7],[-42.6,240,4]].map(([x,y,r])=>[x,wy(y),r]))),2,BODY,.6),0,0,FZ-.6);k.put(w,k.ext(k.shape(rc([[-40.6,240.4,3],[-1.4,240.4,3],[-1.4,221,5],[-40.6,221,5]].map(([x,y,r])=>[x,wy(y),r]))),.3,SEAM,0),0,0,FZ+2);
  for(const x of [-38.4,-7.6])k.put(w,hex(2.7),x,wy(237.4),FZ+2.2);
  const lk=(x0,y0,x1,y1,wd,z,m)=>{const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0),o=rb(l+wd,wd,1.6,wd/2-.1,m,.2);o.rotation.z=a;k.put(w,o,(x0+x1)/2,wy((y0+y1)/2),z)};
  lk(-31,230,24,268.4,7.4,FZ+10.4,al);lk(-15,230,39.6,268.4,7.4,FZ+10.4,al);
  for(const [x,y] of [[-31,230],[-15,230]])k.put(w,G([k.cyl(4.7,6.4,SIL,{seg:6})],[k.cyl(3,11.6,SIL)],[k.cyl(3.6,1.6,SIL,{seg:6}),0,0,11.6]),x,wy(y),FZ+2);
  lk(22,268.4,40,268.4,7.2,FZ+12.2,al);for(const x of [24,39.6])k.put(w,G([k.cyl(3.6,2.8,SIL,{top:3.2})],[k.cyl(3.3,2,al),0,0,-5]),x,wy(268.4),FZ+13.6);
  {const p=[],n=15,a=[-10,235.6],b=[7,247.4];for(let i=0;i<=n*12;i++){const t=i/(n*12),q=t*n*2*PI,ux=(b[0]-a[0])/20.7,uy=(b[1]-a[1])/20.7;p.push([mix(a[0],b[0],t)-uy*cos(q)*1.5,wy(mix(a[1],b[1],t)+ux*cos(q)*1.5),FZ+14.2+sin(q)*1.5])}w.add(tube(p,.28,SIL,.1,500))}
  k.put(w,rb(9.6,64,3.6,1,'#191b1e',.4),37.2,wy(275.4),FZ+7.6);k.put(w,k.box(1.2,63,3.4,'#0c0d0e'),37.2,wy(275.4),FZ+6);k.put(w,rb(4.6,60,1.4,.6,al,.2),37.2,wy(275.4),FZ+11);
  tiltG.add(w);k.part('wiper',w,{at:[0,wy(248),FZ+15],zoom:8})}

 /* ================= cable cover, supplied accessory ================= */
 {const g=new T.Group,C=(a,n)=>{const c=new T.CatmullRomCurve3(a.map(([u,v])=>new T.Vector3(u,v,0)),false,'centripetal').getPoints(200);return u=>{let i=1;while(i<200&&c[i].x<u)i++;return mix(c[i-1].y,c[i].y,Math.max(0,Math.min(1,(u-c[i-1].x)/(c[i].x-c[i-1].x||1))))}};
  const hwC=C([[124,101],[140,97.6],[158,91.4],[180,74],[195,55],[203,41],[210,26.4]]),yt=C([[120,107.6],[127,107.3],[134,105.8],[150,99.6],[170,91.6],[190,82.6],[206,75.4],[210,74]]),yc=C([[118,97.4],[140,90.4],[170,82],[206,75],[210,72]]),yb=u=>lerp(u,[[124,12],[157,13],[166,20.2],[178,30],[203,31],[210,22]]);
  const us=[...range(124.4,150,9),...range(154,200,16),202,204,206,208,209.8],row=u=>{const w=hwC(u),t=yt(u),c=Math.min(yc(u),t-.8),b=yb(u),n=w*mix(.89,.97,(u-124)/86),h=[[0,b],[w*.5,b],[w*.985,b],[w,b+1.6],[mix(w,n,.5),mix(b,c,.55)],[n,c]];for(const a of range(0,PI/2,9).slice(1))h.push([n*cos(a),c+(t-c)*Math.pow(sin(a),.8)]);return h};
  const body=new T.Group;for(const s of [1,-1]){const o=skin(us.map(u=>row(u).map(([x,y])=>[s*x,y,-u])),BODY,{lim:.86,flip:s<0});drill(o,'y',[[63.4,-140,6.6,1],[-63.4,-140,6.6,1],[62,-153,5.6,1],[-62,-153,5.6,1],[62.8,-146.5,6.7,1],[-62.8,-146.5,6.7,1]]);body.add(o);
   /* rim where it meets the camera */
   const r=row(124.4);body.add(skin([r.map(([x,y])=>[s*x,y,-124.4]),r.map(([x,y])=>[s*x*.95,mix(47,y,.95),-124.4])],BODY,{flip:s<0}))}
  for(const s of [1,-1]){const o=G([k.cyl(8.4,.4,GAP)],[hex(3.4),0,0,.3]);o.rotation.x=-PI/2;k.put(body,o,s*63,74,-145);const p=k.tube(9,9,8.2,18,GAP);p.rotation.x=-PI/2;p.scale.set(.8,1.65,1);k.put(body,p,s*62.6,74,-146.5)}
  const sp=new T.Group;sp.add(lz([[25.5,0],[25.5,36.3],[22.6,51.2],[20.6,51.2],[20.6,2]],BODY));k.put(sp,k.cyl(20.6,.2,DEEP),0,0,3);k.put(sp,rb(55,54,5,20,BODY,.2),0,0,-4.4);sp.rotation.y=PI;k.put(body,sp,0,47.5,-209.7);
  g.add(body);put(g,0,dy,0);k.extra('cover',g);k.part('cover',g,{at:[0,80,-190],zoom:14,n:[0,.5,-1],az:.3})}

 /* the simulator turns the head and lights the lamp */
 {const o=k.parts.lamp[0].obj;let m;o.traverse(q=>{if(q.isMesh)m=q});m.material=m.material.clone();
 k.screens.push(s=>{if(s.pan!=null){turn.rotation.y=-s.pan*PI/180;tiltG.rotation.x=-s.tilt*PI/180}m.material.color.set({orange:'#ff8a1c',green:'#23d45c',red:'#ff2222',off:'#20262a'}[s.lamp]||'#23d45c').convertSRGBToLinear()})}
};
