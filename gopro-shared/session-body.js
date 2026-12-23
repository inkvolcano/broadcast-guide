/* The body of the HERO5 Session and HERO Session in millimeters, 38 x 38 x 36.4. The places of all parts are measured from the
   line drawings in the manuals (parallel projection, set back to straight views). Colors and surface from GoPro's photos.
   o: body, ring, door, glass, ink are colors; usb: 'c' or 'micro'; print(k,face,put,S) draws the marks on the left side. */
const BODYS=(k,door,o={})=>{const S=.2,g=GP(k,S),{T,put,rb,grp,shell,slab,arc,strip,band,led,SIL}=g,
 BODY=k.mat(o.body,{roughness:.72,envMapIntensity:.45}),DOOR=k.mat(o.door||o.body,{roughness:.7,envMapIntensity:.45}),RING=k.mat(o.ring,{roughness:.6,envMapIntensity:.5}),BLK=k.mat('#010101',{roughness:1,envMapIntensity:.08}),DARK=k.mat('#0c0d0e',{roughness:.85,envMapIntensity:.3}),RED=k.mat('#7a140e',{roughness:.4});
 const cam=grp(null),HW=19,R=10,C=HW-R,ZR=-18.2,ZF=14.2,D0=-10.5,D1=12.8,YT=9.1,YB=-10.5;
 /* body: rear edge, front edge, and between them a cross-section that is open at the side door */
 const E=i=>[38-2*i,38-2*i,R-i];
 cam.add(shell([[ZR,...E(1.5)],[ZR+.25,...E(.75)],[ZR+.8,...E(.2)],[ZR+1.6,...E(0)],[D0,...E(0)]],BODY,{back:1,front:1}));
 cam.add(shell([[D1,...E(0)],[ZF-.9,...E(0)],[ZF-.3,...E(.3)],[ZF,...E(1)]],BODY,{back:1,front:1}));
 const BAY=6;slab(cam,[...arc(C,C,R,0,90),...arc(-C,C,R,90,180),...arc(-C,-C,R,180,270),...arc(C,-C,R,270,351.5),[HW-BAY,YB],[HW-BAY,YT],[HW,YT]],D0,D1,BODY);
 /* lines of the smooth band on both sides, and the fine ribs above and below it */
 for(const s of [-1,1])for(const y of [YT,YB])put(cam,k.box(.05*S,.16*S,(ZF-ZR-2.6)*S,BLK),s*HW-s*.01,y,(ZF+ZR)/2);
 {const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);x.strokeStyle='#000';x.lineWidth=15;for(let i=-1;i<4;i++){x.beginPath();x.moveTo(i*32-8,72);x.lineTo(i*32+40,-8);x.stroke()}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;const m=BODY.clone();m.bumpMap=t;m.bumpScale=.05;m.color.multiplyScalar(.86);m.side=T.DoubleSide;
  const rib=(sx,sy)=>{const n=24,P=[],U=[],I=[],z0=ZR+1.7,z1=ZF-1,r=R+.04;for(let i=0;i<=n;i++){const a=i/n*76*Math.PI/180+(sy<0?.16:.02);for(const [z,u] of [[z0,0],[z1,1]]){P.push(sx*(C+Math.cos(a)*r)*S,sy*(C+Math.sin(a)*r)*S,z*S);U.push(u*19,i/n*8)}}for(let i=0;i<n;i++){const a=2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}
   const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(sx*sy>0?I:I.reverse());G.computeVertexNormals();cam.add(k.mesh(G,m))};for(const a of [-1,1])for(const b of [-1,1])rib(a,b)}
 /* front: groove, lip and the ring with eight screws */
 cam.add(shell([[ZF-.3,34.4,34.4,8.4],[ZF+.7,34.4,34.4,8.4]],BLK));
 cam.add(shell([[ZF+.5,37,37,9.5],[ZF+.8,37.5,37.5,9.75],[ZF+1.9,37.5,37.5,9.75],[ZF+3.2,36.2,36.2,9.1],[ZF+3.7,35.4,35.4,8.7]],RING,{back:1,front:1,holes:[ [...arc(10.2,10.2,5.1,0,90),[-10,15.3],[-15.3,10],...arc(-10.2,-10.2,5.1,180,270),...arc(10.2,-10.2,5.1,270,360)] ]}));
 const ZP=ZF+3.7,F=k.face(cam,'left',0,0,ZP*S);
 for(const [x,y] of [[-8.05,16.8],[8.05,16.8],[-8.05,-16.8],[8.05,-16.8],[-16.6,8],[16.6,8],[-16.6,-8],[16.6,-8]]){const a=grp(F,x,y,0),hz=Math.abs(x)>12;const s=rb(hz?3.2:2.7,hz?2.7:3.2,.05,1.2,DARK);put(a,s,hz?Math.sign(x)*.25:0,hz?0:Math.sign(y)*.25,0);put(a,k.cyl(1.1*S,.14*S,k.mat('#151617',{roughness:.45,metalness:.4}),{seg:28}),0,0,.05);for(let i=0;i<3;i++){const q=k.box(1.1*S,.24*S,.004,BLK);q.rotation.z=i*Math.PI/3;put(a,q,0,0,.2)}}
 /* microphone holes, next to the cut corner of the window */
 {const m=grp(F,-13.75,13.75,0);[[-1.1,3],[0,4],[1.1,3]].forEach(([d,n])=>{for(let i=0;i<n;i++){const t=(i-(n-1)/2)*1.35,c=Math.SQRT1_2;put(m,k.cyl(.36*S,.01,BLK,{seg:14}),(t-d)*c,(t+d)*c,.03)}});k.part('mic',m,{az:-.2,el:.15})}
 {const l=grp(F);l.add(strip(band(arc(9.75,9.75,8.75,24,70),arc(9.75,9.75,7,24,70)),.02,.16,RED,.004));led(l,'fled',{az:.15,el:.15,at:[14.5*S,15*S,0]})}
 /* window and lens */
 {const l=grp(cam,0,0,ZF+1.9),GL=k.mat(o.glass,{roughness:.2,metalness:0,envMapIntensity:.35}),win=(q,r=5)=>[...arc(q-r,q-r,r,0,90),[-q+5.3,q],[-q,q-5.3],...arc(-q+r,-q+r,r,180,270),...arc(q-r,-q+r,r,270,360)];
  slab(l,win(15.4,5.1),-.6,1.25,BLK,[arc(0,0,13.4,0,360,64)]);slab(l,win(15.25),1.25,1.6,GL,[arc(0,0,13.4,0,360,64)]);
  put(l,k.cyl(13.5*S,.3*S,k.mat('#08090a',{roughness:.6,envMapIntensity:.25}),{seg:72}),0,0,.1);for(const [r,z,h,c] of [[13.2,.4,.45,'#0d0e0f'],[11.4,.8,.35,'#0a0b0c'],[8.6,1,.4,'#060607']])put(l,k.cyl(r*S,h*S,k.mat(c,{roughness:.55,envMapIntensity:.25}),{seg:72}),0,0,z);
  const e=k.mesh(new T.SphereGeometry(6.8*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#35101f',{roughness:.05,metalness:.5,envMapIntensity:.8}));e.rotation.x=Math.PI/2;e.scale.set(1,.12,1);put(l,e,0,0,1.35);
  put(l,new T.Mesh(new T.PlaneGeometry(26*S,26*S),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.03,roughness:.02,metalness:0,depthWrite:false})),0,0,1.62);k.part('lens',l,{az:.2})}
 /* top. On this face y points to the back */
 const U=k.face(cam,'top',0,HW*S,0);
 {const a=grp(U,0,.4,0);a.add(k.cyl(6.2*S,.03*S,BLK,{seg:56}));const b=new T.Group;b.add(k.cyl(5.55*S,.45*S,DOOR,{seg:56,top:5.4*S}));put(a,b,0,0,.02);k.part('shutter',a,{press:1,el:.1})}
 {const a=grp(U,0,11,0);a.add(rb(20.6,6.5,.05,.7,BLK));const s=k.screen(20*S,5.9*S,800,(c,w,h,s)=>SCR.lcd(c,w,h,s));s.rotation.z=Math.PI;put(a,s,0,0,.09);k.part('lcd',a,{n:[0,.6,.8]})}
 /* back. On this face x is to the right seen from behind */
 const B=k.face(cam,'right',0,0,ZR*S);
 {const p=new T.Group;p.add(k.frame(34.4*S,34.4*S,.012,.14*S,8.2*S,BLK));B.add(p);slab(B,[...arc(9,9,8.1,0,90),...arc(-9,9,8.1,90,180),...arc(-9,-9,8.1,180,270),...arc(9,-9,8.1,270,360)],0,.03,k.mat(o.back||o.body,{roughness:.62,envMapIntensity:.5}))}
 {const a=grp(B,.1,-15.7,.03);a.add(rb(9.7,4.5,.04,1.3,BLK));const b=new T.Group;b.add(rb(9.1,o.usb=='c'?3.9:3,.5,1.1,DOOR,.15));put(a,b,0,o.usb=='c'?0:-.2,0);k.part('menu',a,{press:1})}
 {const a=grp(B,-9.85,-15.4,.04);for(let i=0;i<9;i++)put(a,k.cyl(.3*S,.01,BLK,{seg:12}),(i%3-1)*.95,((i/3|0)-1)*.9,0);k.part('rmic',a,{})}
 {const a=grp(B);a.add(strip(band(arc(9,-9,8.45,-62,-27),arc(9,-9,7,-62,-27)),.04,.16,RED,.004));led(a,'rled',{at:[14.5*S,-14.5*S,0]})}
 /* latch strip behind the side door */
 const DS=k.face(cam,'rear',HW*S,0,0); // x on this face runs to the back
 put(DS,k.box(.16*S,(YT-YB)*S,.012,BLK),10.55,(YT+YB)/2,0);
 {const a=grp(DS,13.75,-.75,0);a.add(k.frame(5.5*S,7.9*S,.014,.18*S,1*S,BLK));a.add(rb(5.1,7.5,.012,.9,k.mat(o.ring2||'#101112',{roughness:.8})));put(a,rb(2.4,7,.45,.9,DOOR,.12),-.25,0,.05);k.part('latch',a,{n:[1,0,0]})}
 /* door: hinge at the front edge, opens outward to 90 degrees */
 const hx=HW-.7,hz=D1-.35,sh=grp(cam,hx,0,hz),sd=grp(sh,-hx,0,-hz),yc=(YT+YB)/2,DH=YT-YB-.3;
 {const a=k.face(sd,'rear',(HW-1.3)*S,yc*S,0),L=D1-D0-.35;put(a,k.rbox(L*S,DH*S,1.3*S,.25*S,DOOR,.05*S),-(D1+D0)/2,0,0);
  for(const [y,h] of [[8.1,2.2],[-8.6,2]]){put(a,k.frame(2.8*S,h*S,.012,.16*S,.3*S,BLK),-(D1-1.6),y,1.3)}
  const seal=(q,r)=>[...arc(q[0]-r,q[1]-r,r,0,90),[-q[0]+3.2,q[1]],[-q[0],q[1]-7],...arc(-q[0]+r,-q[1]+r,r,180,270),...arc(q[0]-r,-q[1]+r,r,270,360)];
  const b=grp(a,-1.4,.1,0);slab(b,seal([7.7,8.2],3),-1.3,0,k.mat('#17191a',{roughness:.8}));slab(b,seal([7.1,7.6],2.6),-1.5,-1.3,k.mat('#d6dadb',{roughness:.45,metalness:.2}))}
 k.part('door',sd,{n:[1,0,0],az:-.3});
 door.set=v=>{sh.rotation.y=-v*Math.PI*.52};
 /* bay with the two ports. Center of the drawing's opening: 2.4 mm to the back, y .4 */
 {const w=k.face(cam,'rear',(HW-BAY)*S,0,0),q=[8.1,8.6],r=3,pts=[...arc(q[0]-r,q[1]-r,r,0,90),[-q[0]+3.2,q[1]],[-q[0],q[1]-7],...arc(-q[0]+r,-q[1]+r,r,180,270),...arc(q[0]-r,-q[1]+r,r,270,360)],b=grp(w,1.5,.2,0);
  slab(b,[[-10.4,-10.4],[10.2,-10.4],[10.2,8.6],[-10.4,8.6]],0,3,DARK,[pts]);slab(b,pts.map(p=>[p[0]*1.05,p[1]*1.05]),2.99,3.3,k.mat('#2b2e30',{roughness:.6}),[pts]);b.add(rb(20,19,.1,.5,k.mat('#141516',{roughness:.9})));
  if(o.usb=='c'){const u=grp(b,-2.4,3.7,.1);u.add(k.frame(3.8*S,9.2*S,1.6*S,.45*S,1.85*S,SIL));u.add(k.rbox(3*S,8.4*S,.02,1.45*S,'#000000',0));put(u,k.box(.7*S,6*S,1*S,'#4b4f52'),0,0,.05);k.part('usb',u,{az:-.25,el:.1})}
  else{const u=grp(b,-1.6,4.2,.1),P=(x,y)=>[[-x+1.1,-y],[x-1.1,-y],[x,y*-.1],[x,y],[-x,y],[-x,y*-.1]].map(([a,c])=>[a,-c]);slab(u,P(4.1,1.6),0,1.6,SIL,[P(3.6,1.15)]);slab(u,P(3.6,1.15),0,.1,BLK);put(u,k.box(5*S,.5*S,1.1*S,'#4b4f52'),0,.1,.05);k.part('usb',u,{az:-.25,el:.1})}
  const c=grp(b,.7,-4.5,.1);c.add(rb(12.2,2.4,1.2,.5,k.mat('#8d9294',{metalness:.6,roughness:.4})));put(c,k.box(11*S,1*S,.02,'#000000'),0,0,1.2);{const s=new T.Shape;s.absarc(0,-3.4*S,6*S,.62,Math.PI-.62);put(c,k.mesh(new T.ExtrudeGeometry(s,{depth:.7*S,bevelEnabled:false,curveSegments:24}),BLK),-.2,1.1,.05)}k.part('sd',c,{az:-.25,el:.1})}
 o.print?.(k,k.face(cam,'front',-HW*S,0,0),put,S);
};
