/* The body of the LIT HERO and the HERO (2024): same housing, measured from GoPro's straight photos.
   o.light: the light with its button on the front, 1/4-20 thread and latch points below (LIT HERO). Without it: ribs over the full height and the two folding fingers with grooved ends (HERO).
   door.set(v): door 0 = closed, 1 = open. */
const BODY24=(k,door,o={})=>{
 /* scale: S units per mm. x to the right seen from the front, y up, z to the front. Origin: middle of the body of 53.2 x 41.5 x 23 mm */
 const S=.12,G=GP(k,S),{T,put,rb,grp,shell,slab,arc,band,strip,led}=G,BODY=k.mat('#2e2e30',{roughness:.7,envMapIntensity:.55}),BLK=k.mat('#050505',{roughness:1,envMapIntensity:.08}),GL=k.mat('#050506',{roughness:.22,envMapIntensity:.28}),RIB=k.mat('#333335',{roughness:.62,envMapIntensity:.6}),FM=k.mat('#1c1c1d',{roughness:.62,envMapIntensity:.6});
 const HW=26.6,HH=20.75,A=3.9,X=HW-A,Y=HH-A,cam=grp(null),E=i=>[2*HW-2*i,2*HH-2*i,Math.max(A-i*.6,.5)];
 const curve=(z0,z1,d)=>Array.from({length:9},(_,t)=>{const q=t/8*Math.PI/2;return [z0+(z1-z0)*Math.sin(q),...E(d*(1-Math.cos(q)))]});
 const PW=47,PH=35.1,pan=G.ringPts(PW,PH,[2,2]);
 cam.add(shell([[9.2,...E(0)],...curve(9.4,11.4,1.9)],BODY,{front:1,back:1,holes:[pan]}));
 cam.add(shell([...curve(-9.4,-11.6,2).reverse(),[-9.1,...E(0)]],BODY,{front:1,back:1}));
 slab(cam,G.ringPts(2*HW-.6,2*HH-.6,[A-.3,A-.3]),-9.2,-9,BLK);
 /* middle with the door opening from the lower line round the upper corner */
 const TH=1.5,YL=-10.8,aT=98;
 const mid=cut=>[...arc(X,-Y,A,-90,0,12),...arc(X,Y,A,0,90,12),...arc(-X,Y,A,90,aT,2),...arc(-X,Y,A-TH,aT,180,12),...(cut?[[-HW+TH,10.4],[-20,10.4],[-20,-9.2],[-HW+TH,-9.2]]:[]),[-HW+TH,YL],[-HW,YL],...arc(-X,-Y,A,180,270,12)];
 slab(cam,G.ringPts(2*HW,2*HH,[A,A]),-9.05,-7.45,BODY);slab(cam,mid(0),-7.5,-5.4,BODY);slab(cam,mid(1),-5.45,8.75,BODY);slab(cam,mid(0),8.7,9.25,BODY);
 /* front panel with 16 ribs */
 cam.add(shell([[10,PW,PH,[2,2]],[10.85,PW-.3,PH-.3,[1.9,1.9]]],BODY,{front:1}));cam.add(shell([[9.6,PW,PH,[2,2]],[11.35,PW,PH,[2,2]]],BLK));
 {const seg=(x,y1,y0)=>{const s=k.shape([[y0,10.5],[y0,11.1],[y0+.9,12.1],[y1-.9,12.1],[y1,11.1],[y1,10.5]].map(p=>[p[0]*S,p[1]*S])),e=k.mesh(new T.ExtrudeGeometry(s,{depth:.75*S,bevelEnabled:true,bevelSize:.06*S,bevelThickness:.06*S,bevelSegments:1}),RIB);e.applyMatrix4(new T.Matrix4().set(0,0,1,(x-.375)*S,1,0,0,0,0,1,0,0,0,0,0,1));cam.add(e)};
  for(let i=0;i<16;i++){const x=-20.6+2.75*i,l=o.light&&i>=1&&i<=6,b=i>=2&&i<=5;if(x>3){seg(x,-1.6,-15.9);continue}if(!l){seg(x,16,-15.9);continue}seg(x,16,13);if(b){seg(x,-1,-4.3);seg(x,-14,-15.9)}else seg(x,-1,-15.9)}}
 {const l=grp(cam,-11,17.45,10.9);l.add(rb(6,2.4,.45,1,BODY,.15));const m=grp(cam,-11,17.4,11.4);m.add(rb(4.1,1.1,.12,.5,k.mat('#6a1712',{roughness:.4}),.03));led(m,'fled',{az:-.1})}
 if(o.light){
 /* light: frame, window and four LEDs */
 {const g=grp(cam,-11.1,6.1,0);g.add(shell([[10.6,15.2,15,4.6],[13,15.2,15,4.6],[13.7,14.5,14.3,4.3],[13.8,13.6,13.4,3.9],[13,13.3,13.1,3.8],[11.8,12.4,12.2,3.4]],BODY,{front:1}));put(g,rb(12.6,12.4,.05,3.4,k.mat('#3b3b38',{roughness:.5})),0,0,11.8);
  const on=new T.Group;for(const x of [-2.35,2.35])for(const y of [-2.45,2.45]){put(g,rb(3.8,3.8,.2,.7,k.mat('#b9b49a',{roughness:.5}),.05),x,y-.2,11.85);const q=k.rbox(3.9*S,3.9*S,.02,.8*S,new T.MeshBasicMaterial({color:'#fffdf2'}),0);q.traverse(m=>m.userData.ink=1);put(on,q,x,y-.2,12.1)}
  const halo=new T.Mesh(new T.CircleGeometry(6*S,40),new T.MeshBasicMaterial({color:'#fff8df',transparent:true,opacity:.35,depthWrite:false}));halo.userData.ink=1;put(on,halo,0,-.2,12.2);
  put(g,rb(13,12.8,.06,3.5,k.mat('#ffffff',{transparent:true,opacity:.08,roughness:.1})),0,0,13);g.add(on);k.part('light',g,{az:-.12});k.extra('lit',on)}
 {const g=grp(cam,-11,-9.2,0);put(g,rb(13.4,10.4,.7,2.4,k.mat('#1a1a1b',{roughness:.85}),.1),0,0,10.7);const b=new T.Group;b.add(rb(11.8,8.8,3.1,1.8,RIB,.7));for(const [x,y,r] of [[0,1.1,0],[-2,.1,.8],[2,.1,-.8]]){const q=k.rbox(.4*S,2.6*S,.015,.2*S,'#101011',0);q.rotation.z=r;put(b,q,x,y,3.11)}put(b,k.rbox(3.6*S,.45*S,.015,.2*S,'#101011',0),0,-2.2,3.11);put(g,b,0,0,10.9);k.part('lbtn',g,{az:-.12})}
 }
 {const m=grp(cam,16.3,-10.8,10.86);m.add(k.cyl(.45*S,.02,'#000000'));put(m,k.ring(.8*S,.45*S,.02,'#3f4042'),0,0,0);k.part('fmic',m,{az:.1})}
 /* lens block */
 {const g=grp(cam,16.5,10.65,0),RR=[6.5,6.5],q=(z,i)=>[z,26.4-2*i,26.2-2*i,[6.5-i,6.5-i]];g.add(shell([q(10,2.4),q(13.6,1.9),q(14.6,.35),q(15.1,0),q(17.2,0),q(17.65,.2),q(17.8,.6)],BODY,{front:1,back:1,holes:[G.ringPts(23.4,23.2,[5,5])]}));
  g.add(shell([[17.8,23.4,23.2,[5,5]],[17.2,23.2,23,[4.9,4.9]],[15.6,19.6,19.5,[1.8,1.8]]],k.mat('#0c0c0d',{roughness:.45,envMapIntensity:.4})));put(g,rb(19.8,19.7,.1,1.8,k.mat('#1b1b1c',{roughness:.7})),0,0,15.45);put(g,k.cyl(8.8*S,.012,k.mat('#232325',{roughness:.6})),0,0,15.56);
  put(g,k.ring(5.85*S,5.45*S,.3*S,k.mat('#3a3a3c',{roughness:.4})),0,0,15.6);put(g,k.cyl(5.4*S,.4*S,k.mat('#19191a',{roughness:.5})),0,0,15.6);put(g,k.ring(5*S,3.2*S,.35*S,k.mat('#242426',{roughness:.45})),0,0,15.9);
  const eye=k.mesh(new T.SphereGeometry(3.15*S,40,20,0,Math.PI*2,0,Math.PI/2),k.mat('#0b0812',{roughness:.06,metalness:.4,envMapIntensity:.7}));eye.rotation.x=Math.PI/2;eye.scale.set(1,.3,1);put(g,eye,0,0,16);put(g,k.mesh(new T.TorusGeometry(1.7*S,.08*S,8,40),k.mat('#3a2f4a',{roughness:.2})),0,0,16.8);
  const gl=rb(23.2,23,.08,4.9,new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.06,roughness:.03,envMapIntensity:.9,depthWrite:false}));gl.traverse(m=>m.userData.ink=1);put(g,gl,0,0,17.4);k.part('lens',g,{az:.2})}
 /* touch screen */
 {const bg=grp(k.face(cam,'right',0,0,-11.6*S));bg.add(rb(47.4,35.6,.06,2.8,BLK));bg.add(rb(47,35.1,.22,2.6,GL,.08));put(bg,k.screen(35.7*S,27.45*S,960,(g,w,h,s)=>SCR.rear(g,w,h,s)),1.9,.25,.26);k.part('rscreen',bg,{az:.12});const l=grp(bg,-20.6,13.2,.24);l.add(k.cyl(.6*S,.02,'#3a0d0b'));led(l,'rled',{az:.1})}
 /* top */
 {const U=k.face(cam,'top',-10.7*S,HH*S,-.3*S),g=new T.Group;U.add(g);g.add(rb(14,12.2,.05,3.4,BLK));const b=shell([[0,13.5,11.8,3.2],[.5,13.3,11.6,3.2],[1.2,12,10.4,2.8],[1.35,11.4,9.8,2.6]],BODY,{front:1});g.add(b);k.part('shutter',g,{press:1,el:.1});const m=grp(U,16.2,-2.2,.01);m.add(k.rbox(1*S,.4*S,.02,.19*S,'#000000',0));k.part('tmic',m,{el:.1})}
 /* mode button side: x on this face goes to the back */
 {const M=k.face(cam,'rear',HW*S,0,0),g=grp(M,-.8,-9.1,0),INK='#0d0d0e';g.add(rb(11.4,11,.05,2.7,'#0c0c0d'));const b=new T.Group;b.add(rb(10.7,10.3,.55,2.5,RIB,.2));put(b,k.frame(6.2*S,6.2*S,.55*S,.1*S,1.6*S,INK),.9,.7,.56);put(b,k.rbox(.6*S,2*S,.02,.1*S,INK,0),.9,.3,.6);put(b,k.cyl(.38*S,.02,INK),.9,2.2,.6);
  put(b,rb(3.4,4.2,.05,.5,RIB),-2.4,-2.4,.63);const c=[[-.9,-.9],[.9,.8],[0,1.7],[0,-1.7],[.9,-.8],[-.9,.9]];for(let i=0;i<5;i++){const [x1,y1]=c[i],[x2,y2]=c[i+1],q=k.box(.36*S,(Math.hypot(x2-x1,y2-y1)+.3)*S,.02,INK);q.rotation.z=-Math.atan2(x2-x1,y2-y1);put(b,q,-2.4+(x1+x2)/2,-2.4+(y1+y2)/2,.72)}
  g.add(b);k.part('mode',g,{press:1})}
 /* door: the flap above the latch, hinge near the upper edge */
 const px=-24.5,py=18.65,hinge=grp(cam,px,py,0),dr=new T.Group;dr.position.set(-px*S,-py*S,0);hinge.add(dr);const Z0=-7.35,Z1=9.1,t=TH-.12;
 dr.add(strip(band([...arc(-X,Y,A,aT+1,180,14),[-HW,YL+.15]],[...arc(-X,Y,A-t,aT+1,180,14),[-HW+t,YL+.15]]),Z0,Z1,BODY,.008));{const f=k.face(dr,'rear',(-HW+t)*S,.6*S,-1.7*S);f.add(k.frame(13.2*S,18.6*S,.9*S,.9*S,2.4*S,'#55595c'))}
 k.part('door',dr,{n:[-1,0,0],az:.5});door.set=v=>{hinge.rotation.z=-v*Math.PI/2};
 put(cam,k.box(.6*S,.6*S,15.4*S,k.mat('#6d7072',{metalness:.7,roughness:.5})),-24.1,17.6,.9);
 {const f=k.face(cam,'front',-HW*S,-14.5*S,.8*S),la=new T.Group;f.add(la);la.add(rb(7.8,5.1,.04,1,'#121213'));la.add(k.frame(8*S,5.3*S,.35*S,.06*S,1.1*S,'#3a3a3c'));put(la,rb(6.5,2.5,.45,.6,RIB,.2),0,-.7,0);k.part('latch',la,{n:[-1,0,0],az:.35});
  const F=k.face(cam,'front',-HW*S,0,0);for(const z of [-7.42,9.17])put(F,k.box(.12*S,6*S,.02,'#0a0a0b'),z,-14.2,0);put(F,k.box(16.6*S,.12*S,.02,'#0a0a0b'),.87,-17.9,0)}
 /* behind the door */
 {const w=k.box(.3*S,19.6*S,14.2*S,k.mat('#1a1b1c',{roughness:.8}));put(cam,w,-22.6,.6,1.65);const f=k.face(cam,'front',(-HW+TH-.02)*S,.6*S,1.65*S);put(f,k.frame(15*S,20.4*S,.5*S,.4*S,2.4*S,'#111213'),0,0,0)}
 {const f=k.face(cam,'front',-22.4*S,.6*S,3.4*S),u=G.usb();u.rotation.z=Math.PI/2;f.add(rb(5.6,12,.03,2.6,BLK));f.add(u);k.part('usb',f,{n:[-1,0,0],az:.35})}
 {const f=k.face(cam,'front',-22.4*S,0,7.4*S);f.add(G.sdslot());k.part('sd',f,{n:[-1,0,0],az:-.4})}
 /* mount below the body: two end lips, folding fingers, thread */
 if(o.light){const Q=k.face(cam,'bottom',0,-HH*S,.4*S),R=6,HX=11.5;put(Q,rb(41,13.4,.1,6.6,BLK),0,0,-.02);
  for(const s of [1,-1]){const o=arc(14.6,0,6.9,-72,72,24),i=arc(11.6,0,6.35,-66,66,24),m=k.mesh(new T.ExtrudeGeometry(band(o,i),{depth:3.3*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:8}),BODY),g=new T.Group;g.add(m);if(s<0)g.rotation.z=Math.PI;put(Q,g,0,0,.02);k.part('mag',g,{el:.1})}
  const sp=new T.Group,sm=k.mesh(new T.ExtrudeGeometry(band(arc(14.6,0,6.98,-72,72,24),arc(14.6,0,6.8,-72,72,24)),{depth:3.3*S,bevelEnabled:false,curveSegments:8}),BODY);sm.rotation.z=Math.PI;put(sp,sm,0,0,.05);Q.add(sp);k.part('speaker',sp,{el:.45});
  const fin=()=>{const s=new T.Shape;s.moveTo(2.1*S,R*S);s.lineTo(HX*S,R*S);s.absarc(HX*S,0,R*S,Math.PI/2,-Math.PI/2,true);s.lineTo(2.1*S,-R*S);s.lineTo(2.1*S,-3.8*S);s.lineTo(5.6*S,-3.8*S);s.lineTo(5.6*S,3.8*S);s.lineTo(2.1*S,3.8*S);const h=new T.Path;h.absarc(HX*S,0,2.2*S,0,Math.PI*2);s.holes.push(h);const g=new T.Group;g.add(k.mesh(new T.ExtrudeGeometry(s,{depth:2.7*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:24}),FM));return g};
  for(const d of [0,1]){const a=new T.Group;for(const sd of [1,-1]){const w=new T.Group,f=fin();w.add(f);if(!d){if(sd<0)w.rotation.z=Math.PI;put(a,w,0,0,.85)}else{f.rotation.y=-Math.PI/2;put(a,w,sd*3.1+1.35,0,-1.3)}}Q.add(a);k.part('fingers',a,{el:d?.5:.1});k.extra('fingers',a,!d)}
  const hub=new T.Group;hub.add(rb(3.6,12,3.3,.5,FM,.15));hub.add(rb(10.6,7,3.35,.5,FM,.15));Q.add(hub);const t=new T.Group;put(t,k.ring(3.7*S,3.15*S,.12*S,'#2f3235'),0,0,3.35);for(let i=0;i<4;i++)put(t,k.mesh(new T.TorusGeometry(3.05*S,.12*S,6,40),G.SIL),0,0,3.38+.02*i);put(t,k.cyl(3*S,.01,'#000000'),0,0,3.36);Q.add(t);k.part('thread',t,{})}
 /* HERO: two folding fingers with a groove in the round ends, on an oval floor with the speaker holes at the door side */
 else{const Q=k.face(cam,'bottom',0,-HH*S,.3*S),R=7.05,HX=13.3;put(Q,rb(41.4,14.8,.06,7.3,BLK),0,0,-.02);
  const fp=(r,g)=>{const s=new T.Shape;s.moveTo(2*S,r*S);s.lineTo(HX*S,r*S);if(g){const a=Math.asin(4.6/R);s.absarc(HX*S,0,R*S,Math.PI/2,a,true);s.lineTo((HX+R*Math.cos(a)-1.5)*S,4.6*S);s.absarc(HX*S,0,Math.hypot(R*Math.cos(a)-1.5,4.6)*S,Math.atan2(4.6,R*Math.cos(a)-1.5),-Math.atan2(4.6,R*Math.cos(a)-1.5),true);s.lineTo((HX+R*Math.cos(a))*S,-4.6*S);s.absarc(HX*S,0,R*S,-a,-Math.PI/2,true)}else s.absarc(HX*S,0,R*S,Math.PI/2,-Math.PI/2,true);
   for(const p of [[2,-r],[2,-3.6],[5.8,-3.6],[5.8,3.6],[2,3.6]])s.lineTo(p[0]*S,p[1]*S);const h=new T.Path;h.absarc(HX*S,0,2.45*S,0,Math.PI*2);s.holes.push(h);return s};
  const fin=()=>{const g=new T.Group;for(const [z,d,c] of [[0,.95],[.9,1.2,1],[2.05,.95]]){const q=k.mesh(new T.ExtrudeGeometry(fp(R,c),{depth:d*S,bevelEnabled:false,curveSegments:28}),FM);q.position.z=z*S;g.add(q)}for(const s of [-1,1]){const p=k.cyl(.55*S,.02,'#0a0a0b');p.rotation.x=s>0?-Math.PI/2:Math.PI/2;put(g,p,3.7,s*(R+.02),1.6)}return g};
  for(const d of [0,1]){const a=new T.Group;for(const sd of [1,-1]){const w=new T.Group,f=fin();w.add(f);if(!d){if(sd<0)w.rotation.z=Math.PI;put(a,w,0,0,.1)}else{f.rotation.y=-Math.PI/2;put(a,w,sd*3.1+1.5,0,-3.6)}}if(d)for(const s of [-1,1])put(a,rb(2.4,13.6,2,.5,FM,.15),s*4.4,0,0);Q.add(a);k.part('fingers',a,{el:d?.5:.1});k.extra('fingers',a,!d)}
  Q.add(rb(3.7,14.05,3.05,.4,FM,.12));Q.add(rb(11.3,6.9,3.05,.4,FM,.12));
  const sp=new T.Group;for(const [y,n] of [[-1.6,3],[0,4],[1.6,3]])for(let i=0;i<n;i++)put(sp,k.cyl(.32*S,.02,'#000000'),-HX+(i-(n-1)/2)*1.6,y,.06);put(sp,rb(9,9,.012,4.4,k.mat('#1d1d1f',{roughness:.8})),-HX,0,.03);Q.add(sp);k.part('speaker',sp,{el:.45})}
};
