/* The body of the HERO8 Black, in millimeters. Front measured from GoPro's straight photos, the rest from photos at an angle and the drawings
   in the manual. Size 66.3 x 48.6 x 28.4 mm. */
const BODY8=(k,door)=>{const o={n:'8',c:'#b9bcbe'};
 /* scale: S units per mm. x to the right seen from the front, y up, z to the front. Origin: middle of the body without the lens. */
 const S=.13,T=k.T,BODY=k.mat('#202224',{roughness:.62,envMapIntensity:.65}),DARK=k.mat('#1f2123',{roughness:.65,envMapIntensity:.65}),REC=k.mat('#0c0d0e',{roughness:.9,envMapIntensity:.3}),BLK=k.mat('#010101',{roughness:1,envMapIntensity:.08}),GL=k.mat('#030304',{roughness:.22,metalness:0,envMapIntensity:.28}),SIL=k.mat('#b9bdbf',{metalness:.85,roughness:.3}),HW=33.15,TOP=24.3,BOT=-24.3,R=9.5,CY=(TOP+BOT)/2;
 const put=(p,o,x,y,z)=>k.put(p,o,x*S,y*S,z*S),rb=(w,h,d,r,m,b=0)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),grp=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S);
 /* smooth shell through rounded rectangles: rings [z, w, h, r], caps on both ends when asked */
 const shell=(rings,m,o={})=>{const n=16,P=[],I=[],N=n*4+4;for(const [z,w,h,r,dx=0,dy=0] of rings)for(let c=0;c<4;c++)for(let i=0;i<=n;i++){const a=(c+i/n)*Math.PI/2,sx=c==0||c==3?1:-1,sy=c<2?1:-1;P.push((dx+sx*(w/2-r)+Math.cos(a)*r)*S,(dy+sy*(h/2-r)+Math.sin(a)*r)*S,z*S)}
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=a+N,d=b+N;I.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const q=new T.Group,mm=typeof m=='string'?k.mat(m):m,ms=mm.clone();ms.side=T.DoubleSide;ms.shadowSide=T.BackSide;q.add(k.mesh(g,ms));
  for(const [on,j,f] of [[o.back,0,-1],[o.front,rings.length-1,1]])if(on){const [z,w,h,r]=rings[j],s=new T.Shape,p=[];for(let i=0;i<N;i++)p.push(new T.Vector2(P[(j*N+i)*3],P[(j*N+i)*3+1]));s.setFromPoints(p);if(o.hole&&f==1)s.holes.push(new T.Path(o.hole));const e=k.mesh(new T.ShapeGeometry(s),ms);e.position.z=z*S;q.add(e)}return q};
 const E=(i,r=R)=>[HW*2-2*i,TOP-BOT-2*i,Math.max(.5,r-i)];
 const cam=grp(null);
 const curve=(z0,z1,d)=>{const a=[];for(let t=0;t<=8;t++){const q=t/8*Math.PI/2;a.push([z0+(z1-z0)*Math.sin(q),...E(d*(1-Math.cos(q)))])}return a};
 put(cam,shell([[6.95,...E(0)],...curve(8.1,11.5,3.2)],BODY,{front:1,back:1}),0,CY,0);
 /* thin seam of the front plate, close to the front as in GoPro's photos */
 put(cam,shell([[9.28,...E(.19)],[9.48,...E(.24)]],BLK),0,CY,0);
 put(cam,shell([...curve(-9.4,-11.5,2.6).reverse(),[-9.2,...E(0)]],BODY,{front:1,back:1}),0,CY,0);
 /* middle: slabs, with the battery opening on the left, the recess for the fingers below and the drain microphone on the right */
 const arc=(cx,cy,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]}),X=HW-R,YT=TOP-R,YB=BOT+R;
 const slab=(pts,z0,z1,m)=>{const g=new T.ExtrudeGeometry(k.shape(pts.map(p=>[p[0]*S,p[1]*S])),{depth:(z1-z0)*S,bevelEnabled:false}),o=k.mesh(g,m);o.position.z=z0*S;cam.add(o);return o};
 const full=i=>[...arc(X,YT,R-i,0,90),...arc(-X,YT,R-i,90,180),...arc(-X,YB,R-i,180,270),...arc(X,YB,R-i,270,360)];
 slab(full(.35),-9.3,-9,BLK);slab(full(0),-9.05,-8.8,DARK);
 const D0=125,TH=1.9,FW=22.7;
 const mid=(cut)=>[...arc(X,YB,R,-90,0,20),...arc(X,YT,R,0,90),...arc(-X,YT,R,90,D0,8),...arc(-X,YT,R-TH,D0,180,10),...(cut?[[-31.25,18.8],[10,18.8],[10,-12.4],[-31.25,-12.4]]:[]),...arc(-X,YB,R-TH,180,270,14),[-23.5,BOT+TH],[-23.4,BOT],...(cut?[[-FW,BOT],[-FW,BOT+3.4],[FW,BOT+3.4],[FW,BOT]]:[])];
 slab(mid(1),-8.85,7.15,BODY);
 /* bands that follow the outline: door, latch, drain microphone cover */
 const band=(o,i)=>k.shape([...o,...i.reverse()].map(p=>[p[0]*S,p[1]*S]));
 const strip=(s,z0,z1,m,b=.02)=>{const g=new T.ExtrudeGeometry(s,{depth:(z1-z0)*S-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2});g.translate(0,0,z0*S+b);return k.mesh(g,m)};
 const DM=BODY,hx=-30.2,hy=21.8,hinge=grp(cam,hx,hy,0),dr=new T.Group,la=new T.Group;for(const q of [dr,la]){q.position.set(-hx*S,-hy*S,0);hinge.add(q)}
 const Y1=-13.6;
 dr.add(strip(band([...arc(-X,YT,R,D0,180,14),[-HW,Y1]],[...arc(-X,YT,R-TH+.15,D0,180,14),[-HW+TH-.15,Y1]]),-8.7,6.8,DM));
 {const t=TH-.15,GD=k.mat('#0b0c0d',{roughness:.32,envMapIntensity:.7});la.add(strip(band([[-HW,Y1-.2],...arc(-X,YB,R,180,270,18),[-23.55,BOT]],[[-HW+t,Y1-.2],...arc(-X,YB,R-t,180,270,18),[-23.55,BOT+t]]),-8.7,6.8,GD))}
 /* seal on the inside of the door */
 {const f=k.face(dr,'rear',(-HW+TH-.1)*S,3.2*S,-.95*S);const s=k.frame(13.6*S,31.6*S,1.1*S,1*S,2.6*S,'#55595c');f.add(s)}
 k.part('door',dr,{n:[-1,0,0],az:.5});k.part('latch',la,{n:[-1,0,0],az:.35,el:-.35});
 door.set=v=>{hinge.rotation.z=-v*Math.PI/2};
 /* behind the door */
 const L=k.face(cam,'front',-31.2*S,0,0); // x on this face = z of the camera
 put(L,k.frame(15.2*S,33*S,.5*S,.9*S,2.3*S,'#1c1d1f'),-.95,3.2,0);
 put(cam,k.put(new T.Group,k.box(1.1*S,.8*S,14.6*S,SIL)),-29.2,20.1,-.95);
 const bt=new T.Group;put(bt,(()=>{const o=k.box(38*S,29.6*S,10.7*S,'#111213');return o})(),-10.2,3.2,-1.95);cam.add(bt);
 {const f=k.face(bt,'front',-29.25*S,3.2*S,-1.95*S);const tab=rb(8.4,12,.35,1.3,k.mat('#2f3134',{roughness:.5}));put(f,tab,-.2,-7.2,.1);tab.rotation.x=.12}
 k.part('batt',bt,{n:[-1,0,0],az:.45});k.extra('batt',bt);
 /* the card slot sits in the front wall of the battery opening */
 const sdg=k.face(cam,'front',-31.1*S,-3*S,4.6*S);sdg.add(k.rbox(1.2*S,12.5*S,.3*S,.5*S,'#8d9294',0));put(sdg,k.box(.6*S,11.2*S,.02,'#000000'),0,0,.3);k.part('sd',sdg,{n:[-1,0,0],az:-.5});
 const us=k.face(cam,'front',-31.3*S,-15.6*S,-.95*S);{const g=new T.Group;g.add(k.frame(9.8*S,4*S,.5*S,.5*S,1.9*S,SIL));g.add(k.rbox(9*S,3.2*S,.02,1.6*S,'#000000',0));put(g,k.box(6.6*S,.7*S,.4*S,'#4b4f52'),0,0,.02);us.add(g);k.part('usb',g,{az:.35})}
 /* front */
 const F=k.face(cam,'left',0,0,11.5*S);
 const glass=grp(F,-16.7,3.5,0);glass.add(rb(19,19,.05,1.7,BLK));glass.add(rb(18.3,18.3,.1,1.5,k.mat('#33373a',{roughness:.6,envMapIntensity:.3})));
 const fs=k.screen(17.4*S,17.4*S,440,(g,w,h,s)=>{SCR.front(g,w,h,s)});put(glass,fs,0,0,.13);k.part('fscreen',glass,{az:-.12});
 const rec=[],led=(p,o,id,op)=>{k.part(id,o,op);rec.push(o)};
 {const g=grp(F,-24.7,15.6,0);g.add(k.cyl(.85*S,.02,BLK,{seg:32}));g.add(put(new T.Group,k.cyl(.65*S,.04,k.mat('#3a100d',{roughness:.4}),{seg:32}),0,0,.05));led(F,g,'fled',{az:-.1,el:.1})}
 /* nine microphone holes under the lens */
 {const g=grp(F,18,-14.8,0);for(let i=0;i<9;i++){put(g,k.cyl(.5*S,.03,BLK,{seg:20}),(i%3-1)*2,((i/3|0)-1)*2,.012)}k.part('fmic',g,{el:-.1})}
 /* lens */
 {const g=grp(F,16.8,8.7,0),q=(i,r=6.5)=>[32.6-2*i,32.6-2*i,r-i],B2=BODY;
  /* the housing runs out softly into the front at the left and below */
  const fl=(z,e)=>[z,32.6+e-.7,32.6+e-.7,6.5+e*.6,-e/2,-e/2];
  g.add(shell([fl(-.5,4.8),fl(-.05,4.4),fl(.25,3),fl(.7,1.9),fl(1.3,1),fl(2.1,.45),[3,...q(.1)],[4.4,...q(0)],[5,...q(.25)],[5.35,...q(.9)],[5.4,...q(2.05)],[5.05,...q(2.15)]],B2));g.add(shell([[-3.4,...q(.12)],[4,...q(.06)]],B2));
  g.add(shell([[5,28.5,28.5,4.5],[4.95,23.4,23.4,2.6]],GL));g.add(shell([[4.96,23.4,23.4,2.6],[4.9,22.8,22.8,2.4]],'#17181a'));g.add(shell([[1.2,20.4,20.4,1.6],[3,21.6,21.6,1.9],[4.9,22.8,22.8,2.4]],k.mat('#030303',{roughness:.9,envMapIntensity:.15}),{back:1}));
  for(const [r,z,h,c] of [[10,1.1,.4,'#050505'],[9.2,1.3,.9,'#0a0a0b'],[7.6,1.8,1.1,'#0b0b0c'],[6.6,2.4,.8,'#08080a']]){const c1=k.cyl(r*S,h*S,k.mat(c,{roughness:.6,envMapIntensity:.2}),{seg:64});put(g,c1,0,0,z)}
  const e=k.mesh(new T.SphereGeometry(6.2*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#0c0716',{roughness:.05,metalness:.5,envMapIntensity:.8}));e.rotation.x=Math.PI/2;e.scale.set(1,.27,1);put(g,e,0,0,3);
  const m=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.07,roughness:.02,metalness:0,depthWrite:false}),gl=new T.Mesh(new T.PlaneGeometry(23.2*S,23.2*S),m);put(g,gl,0,0,4.97);k.part('lens',g,{az:.25})}
 /* back */
 const B=k.face(cam,'right',0,0,-11.5*S),bg=grp(B,0,0,0);bg.add(rb(57.9,39.8,.05,4.9,BLK));bg.add(rb(57.3,39.2,.12,4.6,GL,.05));const rs=k.screen(45.9*S,30.6*S,960,(g,w,h,s)=>SCR.rear(g,w,h,s));put(bg,rs,2.4,0,.15);k.part('rscreen',bg,{az:.12});
 {const g=grp(bg,-25.4,15.5,.13);g.add(k.cyl(.62*S,.02,'#1c0b0a'));led(bg,g,'rled',{az:.1})}
 k.screens.push(s=>{const on=!!s.rec;for(const o of rec)o.traverse(m=>{if(m.isMesh){m.userData.off??=m.material;m.userData.on??=new T.MeshBasicMaterial({color:'#ff1a12'});m.material=on?m.userData.on:m.userData.off}})});
 /* top */
 const U=k.face(cam,'top',0,TOP*S,0);
 {const g=grp(U,-15.5,.6,-.1);const sq=(w,h,d,m,b)=>rb(w,h,d,4.4,m,b);g.add(sq(13.2,10.6,.12,BLK));const c=new T.Group;c.add(sq(12.5,9.9,.9,k.mat('#262524',{roughness:.6,envMapIntensity:.6}),.25));g.add(c);k.part('shutter',g,{press:1,el:.1})}
 /* mode button side */
 const M=k.face(cam,'rear',HW*S,0,0);
 {const g=grp(M,-2.3,-3.7,0);g.add(rb(10.7,10.7,.05,2.6,'#1a1b1d'));const b=new T.Group;b.add(rb(10,10,.3,2.3,k.mat('#232221',{roughness:.68,envMapIntensity:.6}),.2));const ink=k.mat('#000000',{roughness:1,envMapIntensity:0});const a=k.mesh(new T.TorusGeometry(1.75*S,.27*S,8,40,Math.PI*1.62),ink);a.rotation.z=Math.PI*.69;a.scale.z=.2;put(b,a,0,1.3,.32);put(b,k.box(.5*S,2*S,.012,ink),0,2.65,.35);put(b,k.text('mode',{h:1.7*S,color:'#050505',w:500}),0,-2.4,.4);g.add(b);k.part('mode',g,{press:1})}
 {const a=k.text(o.n,{h:6.7*S,color:o.c}),b=k.text('BLACK',{h:1.35*S,color:o.c});a.scale.x=1.3;b.scale.x=1.35;put(M,a,-2.3,12.9,.08);put(M,b,-2.3,7.9,.08)};
 {const g=grp(M,-6.5,-15.2,0);g.add(k.cyl(.5*S,.008,BLK,{seg:20}));k.part('smic',g,{el:-.05})}
 /* bottom. On this face x is right and y is to the front */
 const Q=k.face(cam,'bottom',0,BOT*S,-.95*S);
 {const s=k.shape([[-22.7,-7.85],[22.7,-7.85],[22.7,7.85],[-22.7,7.85]].map(p=>[p[0]*S,p[1]*S])),h=new T.Path,r=7.8*S,a=14.85*S;h.absarc(a,0,r,-Math.PI/2,Math.PI/2);h.absarc(-a,0,r,Math.PI/2,Math.PI*1.5);s.holes.push(h);put(Q,k.mesh(new T.ExtrudeGeometry(s,{depth:3.4*S,bevelEnabled:false,curveSegments:32}),DARK),0,0,-3.4);
  /* one finger, lying to the right: x = away from the middle. The end is half a circle around the hole */
  const FM=k.mat('#2b2d30',{roughness:.6,envMapIntensity:.75}),HX=13.5,FR=7.7,fin=()=>{const s=new T.Shape,p=(x,y)=>s.lineTo(x*S,y*S);s.moveTo(1.95*S,FR*S);p(HX,FR);s.absarc(HX*S,0,FR*S,Math.PI/2,-Math.PI/2,true);p(1.95,-FR);p(1.95,-3.15);p(6,-3.15);p(6,3.15);p(1.95,3.15);const h=new T.Path;h.absarc(HX*S,0,2.65*S,0,Math.PI*2);s.holes.push(h);const g=new T.Group;g.add(k.mesh(new T.ExtrudeGeometry(s,{depth:3*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:32}),FM));return g};
  for(const d of [0,1]){const a=new T.Group;for(const sd of [1,-1]){const w=new T.Group,f=fin();w.add(f);if(!d){if(sd<0)w.rotation.z=Math.PI;put(a,w,0,0,-3.05)}else{f.rotation.y=-Math.PI/2;put(a,w,sd*3+.4,0,-4.7)}}Q.add(a);k.part('fingers',a,{el:d?.5:.1});k.extra('fingers',a,!d)}
  put(Q,k.box(45.4*S,15.7*S,.02,REC),0,0,-3.42);
  const t=new T.Group;t.add(rb(3.5,15.2,2.7,.3,FM,.15));t.add(rb(10,6,2.7,.4,FM,.15));put(Q,t,0,0,-3.3);t.traverse(m=>{m.castShadow=false});
  /* openings in the floor of the recess, visible through the holes of the folded fingers */
  const sp=new T.Group;for(const [x,y] of [[0,1.5],[0,0],[0,-1.5],[1.8,1.5],[1.8,0],[1.8,-1.5]])put(sp,k.cyl(.42*S,.02,'#000000'),15+x,y,-3.37);put(sp,k.rbox(9*S,9*S,.012,2*S,'#17181a',0),16.4,0,-3.4);Q.add(sp);k.part('speaker',sp,{n:[0,0,1]})}
};
