/* The body of the HERO7 Black, HERO6 Black and HERO5 Black, and with sw:1 of the HERO7 Silver and HERO7 White, in millimeters. The front is measured from GoPro's straight photo, the other sides
   from its photos at an angle and the drawings in the manuals. Size 62.3 x 44.9 x 33 mm (Silver and White: 28.3 mm deep, one
   door, no front screen and no battery door).
   o: print(k,face,put,S) draws the marks on the door side; body, door, trim and hole are colors. */
const BODY7=(k,door,o={})=>{
 /* scale: S units per mm. x to the right seen from the front, y up, z to the front. Origin: middle of the body without the lens. */
 const S=.13,T=k.T,BODY=k.mat(o.body||'#1d1e20',{roughness:.64,envMapIntensity:.5}),DOOR=k.mat(o.door||'#1b1c1e',{roughness:.68,envMapIntensity:.5}),DARK=k.mat('#161719',{roughness:.7,envMapIntensity:.45}),REC=k.mat('#0c0d0e',{roughness:.9,envMapIntensity:.3}),BLK=k.mat('#010101',{roughness:1,envMapIntensity:.08}),GL=k.mat('#030304',{roughness:.22,metalness:0,envMapIntensity:.28}),SIL=k.mat('#b9bdbf',{metalness:.85,roughness:.3});
 const HW=30.3,TOP=21.85,BOT=-21.85,R=5.6,W7=o.sw,[ZF,ZB,Z1,Z2,ZG]=W7?[10.2,-10.2,8.1,-6.3,8.4]:[11.75,-11.75,7.7,-7.8,9.7],X=HW-R,YT=TOP-R,YB=BOT+R;
 const put=(p,q,x,y,z)=>k.put(p,q,x*S,y*S,z*S),rb=(w,h,d,r,m,b=0)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),grp=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S);
 /* smooth shell through rounded rectangles: rings [z, w, h, r, dx, dy], caps on both ends when asked */
 const shell=(rings,m,o={})=>{const n=16,P=[],I=[],N=n*4+4;for(const [z,w,h,r,dx=0,dy=0] of rings)for(let c=0;c<4;c++)for(let i=0;i<=n;i++){const a=(c+i/n)*Math.PI/2,sx=c==0||c==3?1:-1,sy=c<2?1:-1;P.push((dx+sx*(w/2-r)+Math.cos(a)*r)*S,(dy+sy*(h/2-r)+Math.sin(a)*r)*S,z*S)}
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=a+N,d=b+N;I.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const q=new T.Group,mm=typeof m=='string'?k.mat(m):m,ms=mm.clone();ms.side=T.DoubleSide;ms.shadowSide=T.BackSide;q.add(k.mesh(g,ms));
  for(const [on,j] of [[o.back,0],[o.front,rings.length-1]])if(on){const s=new T.Shape,p=[];for(let i=0;i<N;i++)p.push(new T.Vector2(P[(j*N+i)*3],P[(j*N+i)*3+1]));s.setFromPoints(p);const e=k.mesh(new T.ShapeGeometry(s),ms);e.position.z=rings[j][0]*S;q.add(e)}return q};
 const E=i=>[HW*2-2*i,TOP-BOT-2*i,Math.max(.5,R-i)],curve=(z0,z1,d)=>Array.from({length:9},(_,t)=>{const q=t/8*Math.PI/2;return [z0+(z1-z0)*Math.sin(q),...E(d*(1-Math.cos(q)))]});
 const cam=grp(null),pt=p=>[p[0]*S,p[1]*S],arc=(cx,cy,r,a,b,n=18)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
 const ext=(s,z0,z1,m,b=0)=>{const g=new T.ExtrudeGeometry(s,b?{depth:(z1-z0)*S-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2}:{depth:(z1-z0)*S,bevelEnabled:false});g.translate(0,0,z0*S+b);return k.mesh(g,m)};
 /* front and back shells */
 cam.add(shell(curve(ZG,ZF,1.9),BODY,{front:1,back:1}));
 cam.add(shell(curve(Z2,ZB,1.9).reverse(),BODY,{front:1,back:1}));
 /* middle. bat: opening for the battery door (1 shallow, 2 with the bay), sd: opening for the side door */
 const DT=1.9,SD=2.7,XH=6,YS=W7?3:2.3,YM=-15,BX0=-24.4,BX1=3.6,BY=12.5;
 const outline=(bat,sd,i=0)=>[...(bat?[[-HW+i,YM],[-HW+DT,YM],...arc(-X,YB,R-DT,180,270,12),...(bat>1?[[BX0,BOT+DT],[BX0,BY],[BX1,BY],[BX1,BOT+DT]]:[]),[XH,BOT+DT],[XH,BOT+i]]:arc(-X,YB,R-i,180,270)),...(sd?[[X,BOT+i],[X,BOT+SD],...arc(X,YB,R-SD,-90,0,12),[HW-SD,YS],[HW-i,YS]]:arc(X,YB,R-i,-90,0)),...arc(X,YT,R-i,0,90),...arc(-X,YT,R-i,90,180)];
 const slab=(a,b,z0,z1,m=BODY,i=0)=>cam.add(ext(k.shape(outline(a,b,i).map(pt)),z0,z1,m));
 if(W7){slab(0,0,Z1+.12,ZG+.02);slab(0,1,Z2+.12,Z1)}else{slab(0,1,Z1+.12,ZG+.02);slab(1,1,3.7,Z1);slab(2,1,-6.7,3.7);slab(1,1,Z2+.12,-6.7)}
 /* thin seams of the front and back plates */
 slab(W7?0:1,1,Z1-.1,Z1+.2,BLK,.12);slab(W7?0:1,1,Z2-.05,Z2+.2,BLK,.12);
 /* piece of the front plate beside the side door: the edge of the door bends to the front below the lens */
 const EDGE=Array.from({length:13},(_,i)=>{const t=i/12,s=t*t*(3-2*t);return [W7?Z1-.15:Z1+.1+(ZG-.2-Z1-.1)*s,.6-5.6*t]});
 const side=(pts,x,t,m,b)=>{const g=ext(k.shape(pts.map(([z,y])=>[-z*S,y*S])),0,t,m,b);g.rotation.y=Math.PI/2;g.position.x=(x-t)*S;return g};
 if(!W7)cam.add(side([[Z1+.12,YS],[Z1+.22,.6],...EDGE.map(([z,y])=>[z+.12,y]),[ZG+.02,-5],[ZG+.02,YS]],HW,SD,BODY));
 /* side door: flat part with the bent front edge, and the lip around the corner */
 const ZD=W7?Z1-.15:ZG-.2,sH=[HW-1.2,YS-.6],sh=grp(cam,...sH,0),sd=grp(sh,-sH[0],-sH[1],0);
 sd.add(side([[Z2+.25,YS-.2],[Z1,YS-.2],[Z1,.6],...EDGE,[ZD,YB],[Z2+.25,YB]],HW,DT,DOOR,.02));
 sd.add(ext(k.shape([...arc(X,YB,R,0,-90),...arc(X,YB,R-DT,-90,0)].map(pt)),Z2+.25,ZD,DOOR));
 {const g=grp(sd,HW-DT-.05,-8.6,.8);const f=k.face(g,'front',0,0,0);f.add(k.frame(14*S,18.6*S,1*S,1*S,2.4*S,'#4b4f52'))}
 const DS=k.face(sd,'rear',HW*S,0,0);k.part('door',sd,{n:[1,0,0],az:-.35});
 const latch=(p,w,h)=>{const g=new T.Group;g.add(rb(w+.7,h+.7,.03,1.6,BLK));g.add(rb(w,h,.28,1.35,k.mat(o.door||'#17181a',{roughness:.6,envMapIntensity:.55}),.14));p.add(g);return g};
 {const g=latch(DS,6,7.6);g.position.set((W7?-1.8:-2.6)*S,-14.9*S,.004);k.part('latch',g,{n:[1,0,0],az:-.35})}
 o.print?.(k,k.face(cam,'rear',HW*S,0,0),put,S);
 /* battery door: slides to the Mode button side, then swings down */
 let swing=()=>{};if(!W7){const bH=[XH-.8,BOT+1],bh=grp(cam,...bH,0),bd=grp(bh,-bH[0],-bH[1],0);
 bd.add(ext(k.shape([[XH-.25,BOT],[XH-.25,BOT+DT-.1],...arc(-X,YB,R-DT+.1,270,180,14),[-HW+DT-.1,YM-.2],[-HW,YM-.2],...arc(-X,YB,R,180,270,14)].map(pt)),Z2+.3,Z1-.2,DOOR,.02));
 {const f=k.face(bd,'top',-10.4*S,(BOT+DT)*S,1.5*S);f.add(k.frame(29*S,11.8*S,.8*S,.9*S,1.6*S,'#4b4f52'))}
 k.part('bdoor',bd,{n:[0,-1,0],el:.1});
 {const f=k.face(bd,'bottom',-4.6*S,BOT*S-.004,0),g=latch(f,7.4,6);k.part('latch',g,{n:[0,-1,0]})}
 swing=(a,b)=>{bh.position.x=(bH[0]-3*a)*S;bh.rotation.z=b*1.08}}
 door.set=v=>{const a=Math.min(1,v/.3),b=Math.max(0,(v-.3)/.7)*Math.PI/2;sh.position.y=(sH[1]-2.2*a)*S;sh.rotation.z=b*.9;swing(a,b)};
 /* behind the side door: rounded seat, silver bar and the two ports standing upright */
 const W=k.face(cam,'rear',(HW-SD)*S,0,0); // x on this face runs to the back
 put(W,k.frame((W7?13:15)*S,19.6*S,.35*S,.6*S,2.8*S,'#1c1d1f'),W7?-1:-.8,-8.6,0);
 put(cam,k.box(.6*S,.5*S,(W7?12:14)*S,SIL),HW-1.5,YS-.9,0);
 const port=(id,z,w,h,r,tongue)=>{const g=new T.Group;g.add(k.frame(w*S,h*S,.5*S,.45*S,r*S,SIL));g.add(k.rbox((w-.7)*S,(h-.7)*S,.02,(r-.35)*S,'#000000',0));put(g,k.box(.7*S,tongue*S,.4*S,'#4b4f52'),0,0,.02);put(W,g,-z,-10.6,0);k.part(id,g,{az:-.25,el:-.5})};
 if(W7){port('usb',4.6,3.6,9.4,1.75,6.6);const g=new T.Group;g.add(k.frame(2.6*S,12.8*S,.4*S,.45*S,1.1*S,'#4b4f52'));g.add(k.rbox(1.8*S,12*S,.02,.7*S,'#000000',0));put(W,g,.9,-9.6,0);k.part('sd',g,{az:-.25,el:-.5})}
 else{port('usb',.9,3.6,9.4,1.75,6.6);port('hdmi',6,3,7.2,.9,4.6)}
 /* battery bay */
 if(!W7){const g=new T.Group,H=33,w=27;put(g,k.box(w*S,H*S,10*S,'#111213'),-10.4,BOT+DT+.2+H/2,-1.5);cam.add(g);const f=k.face(g,'bottom',-10.4*S,(BOT+DT+.2)*S,-1.5*S),t=rb(9,7.4,.35,.9,k.mat('#2f3134',{roughness:.5}));put(f,t,-6.2,0,.1);t.rotation.y=.12;k.part('batt',g,{n:[-.5,-.82,.28],az:0,el:.05});k.extra('batt',g)}
 if(!W7){const g=k.face(cam,'bottom',-9*S,(BOT+DT)*S,5.4*S);g.add(k.rbox(13*S,1.3*S,.3*S,.5*S,'#8d9294',0));put(g,k.box(11.4*S,.6*S,.02,'#000000'),0,0,.3);k.part('sd',g,{n:[-.5,-.82,.28],az:0,el:.05})}
 /* front */
 const F=k.face(cam,'left',0,0,ZF*S);
 if(!W7){const g=grp(F,-14.35,4.05,0);g.add(rb(17.5,17.2,.05,1.2,BLK));g.add(rb(17.1,16.8,.1,1.05,k.mat('#3a3d40',{roughness:.6,envMapIntensity:.3})));put(g,k.screen(16.5*S,16.2*S,440,(c,w,h,s)=>SCR.front(c,w,h,s)),0,0,.13);k.part('fscreen',g,{az:-.12})}
 const rec=[],led=(p,q,id,op)=>{k.part(id,q,op);rec.push(q)},RED=k.mat('#5a0f0b',{roughness:.4});
 if(W7){const g=grp(F,-23.2,14.4,0);g.add(k.cyl(.95*S,.012,BLK,{seg:24}));put(g,k.cyl(.75*S,.014,k.mat('#c0170f',{roughness:.35}),{seg:24}),0,0,.05);led(F,g,'fled',{az:-.15,el:.1})}
 else{const g=grp(F,-24.4,15.9,0),a=k.mesh(new T.TorusGeometry(3.5*S,.26*S,8,24,Math.PI*.42),RED);a.rotation.z=Math.PI*.54;a.scale.z=.25;put(g,a,0,0,.02);led(F,g,'fled',{az:-.15,el:.1,at:[-2.5*S,2.5*S,0]})}
 /* microphone at the front edge, beside the side door */
 {const f=k.face(cam,'rear',HW*S,0,0),g=new T.Group;g.add(rb(1.1,2.4,.02,.2,BLK));put(f,g,...(W7?[-9.1,-9.8,.02]:[-10.35,-8.4,.02]));k.part('fmic',g,{az:-.5})}
 /* lens */
 {const g=grp(F,16.2,8.05,0),LZ=W7?.83:1,LW=30.6,LH=28.2,q=(i,r=5.6)=>[LW-2*i,LH-2*i,r-i],fl=(z,e,e2)=>[z,LW+e-.6,LH+e2-.6,5.6+e*.5,-e/2,-e2/2];
  g.add(shell([fl(-.5,3.6,3),fl(-.05,3.2,2.6),fl(.25,2.2,1.8),fl(.7,1.4,1.1),fl(1.4,.7,.6),[2.4,...q(.12)],[7.6,...q(0)],[8.4,...q(.12)],[9.1,...q(.45)],[9.45,...q(.95)],[9.5,...q(1.15)]],BODY));
  g.add(shell([[-4,...q(1.05),-1.05,-.25],[-1.4,...q(.5),-.5,-.1],[.6,...q(.12)],[3,...q(.05)]],BODY));
  if(o.trim)g.add(shell([[9.46,25.6,23.6,3.4],[9.5,25.4,23.4,3.35],[9.5,25,23,3.2],[9.46,24.8,22.8,3.1]],k.mat(o.trim,{roughness:.5,envMapIntensity:.6})));
  g.add(shell([[9.42,28.4,26,4.5],[9.38,22.6,22.4,2.6]],GL));g.add(shell([[1.6,19.4,19.4,1.6],[6.4,21,21,1.9],[9.38,22.6,22.4,2.6]],k.mat('#000000',{roughness:1,envMapIntensity:.05}),{back:1}));
  for(const [r,z,h,c] of [[10.6,1.6,.5,'#060607'],[9.4,2,1.6,'#0b0b0c'],[8.6,3,1.1,'#08080a'],[7.4,3.7,.8,'#0a0a0b']])put(g,k.cyl(r*S,h*S,k.mat(c,{roughness:.6,envMapIntensity:.2}),{seg:64}),0,0,z);
  const e=k.mesh(new T.SphereGeometry(6.9*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#35101f',{roughness:.05,metalness:.5,envMapIntensity:.8}));e.rotation.x=Math.PI/2;e.scale.set(1,.27,1);put(g,e,0,0,4.4);
  const gl=new T.Mesh(new T.PlaneGeometry(22.4*S,22.2*S),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.04,roughness:.02,metalness:0,depthWrite:false}));put(g,gl,0,0,9.4);g.scale.z=LZ;k.part('lens',g,{az:.25})}
 /* back */
 const B=k.face(cam,'right',0,0,ZB*S),bg=grp(B);bg.add(rb(55,39.6,.05,4.4,BLK));bg.add(rb(54.4,39,.12,4.1,GL,.05));put(bg,k.screen((W7?40.6:43)*S,(W7?30.5:28.7)*S,960,(c,w,h,s)=>SCR.rear(c,w,h,s)),W7?-2.3:-1.5,W7?0:.2,.15);k.part('rscreen',bg,{az:.12});
 {const g=grp(bg,-25,12.5,.13);g.add(rb(1,3.7,.02,.45,RED));led(bg,g,'rled',{az:.1})}
 k.screens.push(s=>{const on=!!s.rec;for(const q of rec)q.traverse(m=>{if(m.isMesh){m.userData.off??=m.material;m.userData.on??=new T.MeshBasicMaterial({color:'#ff1a12'});m.material=on?m.userData.on:m.userData.off}})});
 /* top. On this face y points to the back */
 const U=k.face(cam,'top',0,TOP*S,0);
 {const g=grp(U,-15.6,1.2,-.35);g.add(rb(12.6,13,1,3.4,BODY,.5));const c=new T.Group;c.add(k.cyl(4.05*S,.03,BLK,{seg:48}));c.add(k.put(new T.Group,k.cyl(3.8*S,.24*S,k.mat(o.door||'#1a1b1d',{roughness:.55,envMapIntensity:.6}),{seg:48}),0,0,.01));put(g,c,0,0,1);k.part('shutter',g,{press:1,el:.1})}
 if(!W7){const g=grp(U,-3,-5.6,0);g.add(k.cyl(.5*S,.012,BLK,{seg:20}));k.part('tmic',g,{el:-.1})}
 /* Mode button side. On this face x points to the front */
 const M=k.face(cam,'front',-HW*S,0,0);
 {const g=grp(M,0,-8.9,0);g.add(rb(10,8,.05,2.3,BLK));const b=new T.Group;b.add(rb(9.4,7.4,.75,2,k.mat(o.door||'#191a1c',{roughness:.66,envMapIntensity:.55}),.25));const ink=k.mat('#050506',{roughness:1,envMapIntensity:0}),a=k.mesh(new T.TorusGeometry(1.2*S,.17*S,8,40,Math.PI*1.62),ink);a.rotation.z=Math.PI*.69;a.scale.z=.2;put(b,a,0,1,.77);put(b,k.box(.32*S,1.4*S,.012,ink),0,1.95,.79);put(b,k.text('mode',{h:1.35*S,color:'#050506',w:500}),0,-1.9,.82);g.add(b);k.part('mode',g,{press:1})}
 {const g=grp(M,5,15.6,0);g.add(k.cyl(.5*S,.012,BLK,{seg:20}));k.part('smic',g,{el:.1})}
 /* bottom. On this face x is right and y is to the front */
 const Q=k.face(cam,'bottom',0,BOT*S,0);
 if(W7){const g=grp(Q,22.3,4,0);g.add(rb(6.4,3.8,.004,.3,o.body));for(let i=0;i<15;i++)put(g,k.cyl(.32*S,.01,BLK,{seg:12}),(i%5-2)*1.25,((i/5|0)-1)*1.25,.03);k.part('speaker',g)}
 else{const g=grp(Q,14.6,0,0);for(let i=0;i<6;i++)put(g,rb(5.4,.75,.02,.3,BLK),0,-4+i*1.6,.01);k.part('speaker',g)}
 if(!W7){const g=grp(Q,21.6,3.4,0);g.add(rb(2.4,1,.03,.3,o.hole?k.mat(o.hole,{roughness:.8,envMapIntensity:.2}):RED));led(Q,g,'bled')}
};
