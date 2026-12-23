/* The body of the HERO11 Black Mini in millimeters. Front, back, door side and top are measured from GoPro's straight photos (size bars 52.4 x 51.2 x 38 mm).
   x to the right seen from the front, y up, z to the front. Lens cover z = 22, front face 15.85, back -16. door.set(v): 0 = closed, 1 = open. */
const BODYM=(k,door)=>{const S=.11,G=GP(k,S),{T,put,rb,grp,shell,slab,arc,band,strip,led,ringPts,SIL}=G,
 BODY=k.mat('#29292b',{roughness:.68,envMapIntensity:.55}),MID=k.mat('#242426',{roughness:.75,envMapIntensity:.5}),HS=k.mat('#2c2c2e',{roughness:.55,envMapIntensity:.6}),DK=k.mat('#0d0d0e',{roughness:.9,envMapIntensity:.25}),BLK=k.mat('#050505',{roughness:1,envMapIntensity:.08}),FM=k.mat('#232325',{roughness:.6,envMapIntensity:.55}),FM2=k.mat('#1b1b1d',{roughness:.7,envMapIntensity:.45}),INK=k.mat('#101011',{roughness:.9,envMapIntensity:.2});
 const HW=26,HH=25.3,A=7.2,X=HW-A,Y=HH-A,cam=grp(null),E=i=>[2*HW-2*i,2*HH-2*i,Math.max(A-i*.6,.5)],curve=(z0,z1,d)=>Array.from({length:11},(_,t)=>{const q=t/10*Math.PI/2;return [z0+(z1-z0)*Math.sin(q),...E(d*(1-Math.cos(q)))]});
 /* front shell, dark seams, middle with the door opening */
 cam.add(shell([[11.45,...E(0)],...curve(11.7,15.85,3.9)],BODY,{front:1,back:1}));
 for(const z of [11.25,-12.15])slab(cam,ringPts(2*HW-.6,2*HH-.6,[A-.3,A-.3]),z,z+.25,BLK);
 const TH=1.5,YL=-3.4,aT=114,zB=-6.65,zF=11.1;
 const mid=cut=>[...arc(X,-Y,A,-90,0,14),...arc(X,Y,A,0,90,14),...arc(-X,Y,A,90,aT,5),...arc(-X,Y,A-TH,aT,180,14),...(cut?[[-HW+TH,17.6],[-19.6,17.6],[-19.6,-1.6],[-HW+TH,-1.6]]:[]),[-HW+TH,YL],[-HW,YL],...arc(-X,-Y,A,180,270,14)];
 slab(cam,ringPts(2*HW,2*HH,[A,A]),-11.9,zB,MID);slab(cam,mid(1),zB-.05,zF-.4,MID);slab(cam,mid(0),zF-.45,11.25,MID);
 /* front: microphone and Status/Pair button */
 {const m=grp(cam,-15,18.3,15.86);m.add(k.cyl(.55*S,.02,'#000000'));put(m,k.ring(.85*S,.55*S,.02,'#3a3a3c'),0,0,0);k.part('fmic',m,{az:-.1})}
 {const g=grp(cam,-15,.3,15.86);g.add(rb(11.5,11.6,.04,2.9,'#0a0a0b'));const b=new T.Group;b.add(rb(10.7,10.8,.75,2.7,BODY,.25));put(b,k.frame(5.5*S,5.7*S,.5*S,.1*S,1.6*S,INK),0,.1,.76);put(b,k.rbox(.55*S,1.7*S,.02,.1*S,INK,0),0,-.35,.8);put(b,k.cyl(.36*S,.02,INK),0,1.15,.8);
  put(b,rb(2.6,3.3,.05,.4,BODY),-2.5,-2.1,.84);const c=[[-.8,-.8],[.8,.7],[0,1.45],[0,-1.45],[.8,-.7],[-.8,.8]];for(let i=0;i<5;i++){const [x1,y1]=c[i],[x2,y2]=c[i+1],q=k.box(.32*S,(Math.hypot(x2-x1,y2-y1)+.25)*S,.02,INK);q.rotation.z=-Math.atan2(x2-x1,y2-y1);put(b,q,-2.45+(x1+x2)/2,-2.1+(y1+y2)/2,.93)}
  g.add(b);k.part('pair',g,{press:1,az:-.1})}
 /* neck under the lens, and the removable lens cover */
 {const n=[[11.7,0],[14.6,0],[15.6,.5],[15.95,1.7]],r=(z,g)=>[z,31.6+g,32+g,[6.6,6.6],10.4-g/2,9.15-g/2];cam.add(shell([r(11.7,0),r(15.2,2.2),r(15.75,2.1),r(16.05,1.2),r(16.3,.3),r(16.45,0)],BODY,{front:1,back:1}))}
 {const g=grp(cam,10.4,9.15,0),q=(z,i)=>[z,31.6-2*i,32.1-2*i,[6.7-i*.6,6.7-i*.6]];slab(g,ringPts(31,31.5,[6.4,6.4]),16.4,16.75,BLK);
  g.add(shell([q(16.7,.1),q(16.85,0),q(21.1,.15),q(21.6,.35),q(21.9,.8),q(22,1.4)],BODY,{front:1,back:1,holes:[ringPts(28.2,28.6,[5.3,5.3])]}));
  g.add(shell([[22,28.2,28.6,[5.3,5.3]],[21.6,27.9,28.3,[5.2,5.2]],[19.4,23.6,23.9,[2.6,2.6]]],k.mat('#0b0b0c',{roughness:.42,envMapIntensity:.4})));
  put(g,rb(23.8,24.1,.1,2.6,k.mat('#161617',{roughness:.6})),0,0,19.3);for(const [w,h,r] of [[23.4,23.7,2.6],[20.8,21,1.7]])put(g,k.frame(w*S,h*S,.12*S,.05*S,r*S,'#4c4c50'),0,0,19.42);
  put(g,k.cyl(10.1*S,.012,k.mat('#19191b',{roughness:.6})),0,0,19.45);put(g,k.ring(8.2*S,7.2*S,.25*S,k.mat('#070708',{roughness:.4})),0,0,19.45);put(g,k.ring(7.25*S,6.4*S,.45*S,k.mat('#232326',{roughness:.45})),0,0,19.45);put(g,k.cyl(6.5*S,.2*S,k.mat('#09090a',{roughness:.5})),0,0,19.45);
  const eye=k.mesh(new T.SphereGeometry(6.35*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#0a0a0d',{roughness:.05,metalness:.45,envMapIntensity:.75}));eye.rotation.x=Math.PI/2;eye.scale.set(1,.28,1);put(g,eye,0,0,19.6);for(const [r,c] of [[2.75,'#29292d'],[1.75,'#3a2f4a']]){const zz=19.6+1.78*Math.sqrt(1-(r/6.35)**2)+.02;put(g,k.mesh(new T.TorusGeometry(r*S,.09*S,8,48),k.mat(c,{roughness:.2})),0,0,zz)}
  const gl=rb(28,28.4,.06,5.2,new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.06,roughness:.03,envMapIntensity:.9,depthWrite:false}));gl.traverse(m=>m.userData.ink=1);put(g,gl,0,0,21.7);k.part('cover',g,{az:.2})}
 /* top. Rows of the photo: light and small hole, status screen, Shutter button */
 {const U=grp(k.face(cam,'top',0,HH*S,0));/* x right, y to the back */
  const l=grp(U,10.5,-6.15,.01);l.add(rb(4.6,1.3,.03,.5,BLK));put(l,rb(4.1,.85,.1,.4,k.mat('#6a1712',{roughness:.4}),.03),0,0,.1);led(l,'led',{n:[0,.45,.89],az:0,el:.1});
  put(U,k.cyl(.5*S,.02,'#000000'),2.6,-6.15,.02);
  const s=grp(U,10.5,1.45,.01);s.rotation.z=Math.PI;s.add(rb(15.8,9.8,.03,2.1,'#0b0b0c'));s.add(k.frame(15.6*S,9.5*S,.15*S,.08*S,2*S,'#4a4a4d'));s.add(rb(15.3,9.2,.06,1.9,k.mat('#050506',{roughness:.2,envMapIntensity:.3}),.03));put(s,k.screen(12*S,6*S,640,(g,w,h,q)=>SCR.top(g,w,h,q)),0,.1,.09);k.part('screen',s,{n:[0,.45,.89],az:0,el:.1});
  const g=grp(U,-9.4,.5,0);g.add(rb(16.2,16.3,.04,4.2,BLK));const b=new T.Group;b.add(shell([[-.4,15.6,15.7,3.9],[.05,15.5,15.6,3.9],[.25,15.1,15.2,3.8],[.62,12.9,13,3.1],[.68,12.5,12.6,3]],BODY,{front:1}));put(b,k.ring(4.25*S,3.95*S,.012,k.mat('#8c1f1a',{roughness:.6})),0,0,.7);g.add(b);k.part('shutter',g,{press:1,n:[0,.45,.89],az:0,el:.1})}
 /* door with its hinge gap on top */
 {const h=grp(cam,-20.35,24.72,2.2);h.rotation.z=Math.atan2(1.6,7);h.add(k.box(1.7*S,.7*S,18*S,BLK));put(h,k.box(.35*S,.72*S,17.6*S,SIL),-.45,-.05,0)}
 const px=-21.6,py=24.1,hinge=grp(cam,px,py,0),dr=new T.Group;dr.position.set(-px*S,-py*S,0);hinge.add(dr);const t=TH-.12,z0=zB+.12,z1=zF-.55;
 dr.add(strip(band([...arc(-X,Y,A,aT+1,180,18),[-HW,YL+.15]],[...arc(-X,Y,A-t,aT+1,180,18),[-HW+t,YL+.15]]),z0,z1,MID,.008));put(k.face(dr,'rear',(-HW+t)*S,8*S,(-(zB+zF)/2)*S),k.frame(13.4*S,18.4*S,.9*S,.9*S,2.4*S,'#55595c'),0,0,0);
 k.part('door',dr,{n:[-1,0,0],az:.5});door.set=v=>{hinge.rotation.z=-v*Math.PI/2};
 {const f=k.face(cam,'front',-HW*S,-7.9*S,2.35*S),la=new T.Group;f.add(la);la.add(rb(7.9,5.7,.04,1.2,'#0e0e0f'));la.add(k.frame(8*S,5.8*S,.3*S,.06*S,1.3*S,'#3a3a3c'));put(la,rb(6.6,2,.55,.95,BODY,.2),0,-.1,0);k.part('latch',la,{n:[-1,0,0],az:.35});
  const F=k.face(cam,'front',-HW*S,0,0);put(F,k.box(.14*S,8.9*S,.02,'#0a0a0b'),zB,-7.85,0);put(F,k.box((zF-zB)*S,.14*S,.02,'#0a0a0b'),(zF+zB)/2,-12.3,0);put(F,k.box((zF-zB)*S,.14*S,.02,'#0a0a0b'),(zF+zB)/2,YL-.05,0)}
 /* behind the door: places read from the drawing on sheet 4 */
 put(cam,k.box(.3*S,19.3*S,17*S,k.mat('#1a1b1c',{roughness:.8})),-21.4,8,2.2);
 {const f=k.face(cam,'front',(-HW+TH-.02)*S,8*S,2.2*S);put(f,k.frame(15.4*S,20*S,.5*S,.4*S,2.4*S,'#111213'),0,0,0)}
 {const f=k.face(cam,'front',-21.2*S,8.2*S,2.6*S),u=G.usb();u.rotation.z=Math.PI/2;f.add(rb(5.6,12,.03,2.6,BLK));f.add(u);k.part('usb',f,{n:[-1,0,0],az:.35})}
 {const f=k.face(cam,'front',-21.2*S,7.6*S,8*S);f.add(G.sdslot());k.part('sd',f,{n:[-1,0,0],az:-.4})}
 /* back: heat sink with open slots above and ribs all over, and the oval recess for the rear fingers */
 {const h=new T.Group,yo=2.4,oval=ringPts(44.2,16.1,[8.04,8.04],0,yo,24),sl=[...arc(19.6,19.1,2.6,0,90,8),...arc(-19.6,19.1,2.6,90,180,8),[-22.2,7.4],[-19.5,10.1],[-16.5,11.6],[-14,11.9],[14,11.9],[16.5,11.6],[19.5,10.1],[22.2,7.4]];cam.add(h);
  const B=curve(-12.15,-14.9,2.3).reverse();h.add(shell(B,HS,{back:1,backHoles:[sl,oval]}));slab(h,ringPts(2*HW-.4,2*HH-.4,[A-.2,A-.2]),-12.12,-12,DK);put(h,rb(44,4.6,1.3,1.6,k.mat('#1e1e20',{roughness:.6}),.4),0,19.4,-13.3);
  slab(h,ringPts(45.5,17.4,[8.7,8.7],0,yo,24),-16,-12.1,HS,[oval]);
  const rib=(x,pts)=>{const s=k.shape(pts.map(p=>[p[0]*S,p[1]*S])),e=k.mesh(new T.ExtrudeGeometry(s,{depth:.66*S,bevelEnabled:true,bevelSize:.05*S,bevelThickness:.05*S,bevelSegments:1}),HS);e.applyMatrix4(new T.Matrix4().set(0,0,1,(x-.33)*S,1,0,0,0,0,1,0,0,0,0,0,1));h.add(e)};
  for(let i=-8;i<=8;i++){const x=2.92*i,ax=Math.abs(x),yt=(ax>X?Y+Math.sqrt(A*A-(ax-X)**2):HH)-.05,o=ax<=14.05?8.65:ax<22.7?Math.sqrt(8.65**2-(ax-14.05)**2):-1,out=s=>[[s*yt,-12.25],[s*(yt-.35),-13.7],[s*(yt-1.5),-15.2],[s*(yt-3.4),-16]],inn=s=>[[s*(yt-3),-14.6],[s*(yt-1.1),-13.3],[s*(yt-.7),-12.25]];
   if(o<0){rib(x,[...out(1),...out(-1).reverse(),...inn(-1).reverse(),...inn(1)]);continue}
   rib(x,[...out(1),[yo+o,-16],[yo+o,-14.6],...inn(1)]);const e=Math.abs(i)<2?-13.6:yo-o;rib(x,[...out(-1),[e,-16],[e,-14.6],...inn(-1)])}
  /* hot surface sign */
  const Q=k.face(cam,'right',0,-10.6*S,-14.92*S),W=k.mat('#8b8d8f',{roughness:.7}),ln=(x1,y1,x2,y2)=>{const b=k.box(.2*S,(Math.hypot(x2-x1,y2-y1)+.15)*S,.012,W);b.rotation.z=-Math.atan2(x2-x1,y2-y1);put(Q,b,(x1+x2)/2,(y1+y2)/2,.02)};ln(-2.8,-2.4,2.8,-2.4);ln(-2.8,-2.4,0,2.6);ln(2.8,-2.4,0,2.6);ln(-1.4,-1.75,1.4,-1.75);
  for(const [x,d] of [[-.85,-.25],[0,.3],[.85,-.25]]){const p=Array.from({length:9},(_,i)=>new T.Vector3((x+Math.sin(i/8*Math.PI*2)*.22)*S,(-1.3+d*.5+i*.22)*S,.02));put(Q,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),16,.09*S,5),W))}
  k.part('heat',h,{n:[0,0,-1],az:.35})}
 /* two sets of folding fingers. R half width, HX hole, r hole radius. The outer side has an oval pad */
 const fin=(R,HX,r,d,gr)=>{const fp=c=>{const s=new T.Shape,a=Math.asin(4.6/R),L=R*Math.cos(a)-1.4;s.moveTo(2.3*S,R*S);s.lineTo(HX*S,R*S);if(c){s.absarc(HX*S,0,R*S,Math.PI/2,a,true);s.lineTo((HX+L)*S,4.6*S);s.lineTo((HX+L+.6)*S,0);s.lineTo((HX+L)*S,-4.6*S);s.absarc(HX*S,0,R*S,-a,-Math.PI/2,true)}else s.absarc(HX*S,0,R*S,Math.PI/2,-Math.PI/2,true);for(const p of [[2.3,-R],[2.3,-3.1],[5.8,-3.1],[5.8,3.1],[2.3,3.1]])s.lineTo(p[0]*S,p[1]*S);const h=new T.Path;h.absarc(HX*S,0,r*S,0,Math.PI*2);s.holes.push(h);return s};
  const g=new T.Group,q=(z,h,c)=>{const m=k.mesh(new T.ExtrudeGeometry(fp(c),{depth:h*S,bevelEnabled:false,curveSegments:28}),FM);m.position.z=z*S;g.add(m)};if(gr){q(0,d*.32);q(d*.31,d*.38,1);q(d*.68,d*.32)}else q(0,d);
  const o=k.face(g,'right',0,0,0);const pad=grp(o,-7.1,0,0);pad.add(k.frame(2.3*S,5.3*S,.18*S,.012,1.1*S,'#0b0b0c'));for(const s of [-1,1]){const p=k.cyl(.6*S,.02,INK);p.rotation.x=s>0?-Math.PI/2:Math.PI/2;put(g,p,3.15,s*(R+.02),d/2)}return g};
 const set=(Q,id,R,HX,r,d,z0,sh,gr,op)=>{for(const out of [0,1]){const a=new T.Group;for(const s of [1,-1]){const w=new T.Group,f=fin(R,HX,r,d,gr);w.add(f);w.rotation.z=s<0?Math.PI:0;if(!out)put(a,w,0,0,z0);else{f.rotation.y=-Math.PI/2;put(a,w,s*(1.75+d),0,sh)}}Q.add(a);k.part(id,a,op(out));k.extra(id,a,!out)}};
 {const Q=k.face(cam,'bottom',0,-HH*S,0),pl=grp(Q,0,0,-.02);pl.add(rb(18,11.6,.04,.6,FM2));put(pl,k.frame(18.2*S,11.8*S,.15*S,.02,.6*S,'#0a0a0b'),0,0,0);
  set(Q,'fbot',7,12.3,2.4,2.5,.08,-2.6,1,o=>({el:o?.5:.1}));put(Q,rb(3.4,13.9,2.6,.3,FM2,.1),0,0,0);put(Q,rb(9.6,5.9,2.6,.3,FM2,.1),0,0,0)}
 {const Q=k.face(cam,'right',0,2.4*S,-16*S);put(Q,rb(44,16,.05,8,DK),0,0,-3.75);
  const sp=new T.Group;for(const x of [-14.3,-16.1,-17.9])for(const y of [-1.8,0,1.8])put(sp,k.cyl(.45*S,.02,'#000000'),x,y,.05);put(sp,rb(7,7,.012,2,k.mat('#19191b',{roughness:.8})),-16.1,0,.02);put(Q,sp,0,0,-3.7);k.part('speaker',sp,{az:.3});
  set(Q,'frear',7.75,13.1,2.5,2.7,-2.75,-8,0,o=>({az:o?.6:.25}));put(Q,rb(3.5,15.6,3.6,.3,FM,.12),0,0,-3.65);put(Q,rb(9.7,6.2,3.6,.3,FM,.12),0,0,-3.65)}
};
