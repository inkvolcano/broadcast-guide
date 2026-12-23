/* The body of the HERO10 Black and HERO9 Black, which have the same shape: HEROBODY(k,door,{n:'10',c:color,ring,bat}). Measured from GoPro's five straight
   photos of the HERO10 Black (front, back, both sides, bottom), which give 71.8 x 50.8 x 33.6 mm. */
const HEROBODY=(k,door,o)=>{
 /* scale: S units per mm. x to the right seen from the front, y up, z to the front. Origin: middle of the 50.8 mm height. */
 const S=.13,T=k.T,BODY=k.mat('#202224',{roughness:.62,envMapIntensity:.65}),DARK=k.mat('#1f2123',{roughness:.65,envMapIntensity:.65}),REC=k.mat('#0c0d0e',{roughness:.9,envMapIntensity:.3}),BLK=k.mat('#010101',{roughness:1,envMapIntensity:.08}),GL=k.mat('#030304',{roughness:.22,metalness:0,envMapIntensity:.28}),SIL=k.mat('#b9bdbf',{metalness:.85,roughness:.3}),HW=35.5,TOP=24.6,BOT=-25.4,R=9,CY=(TOP+BOT)/2;
 const put=(p,o,x,y,z)=>k.put(p,o,x*S,y*S,z*S),rb=(w,h,d,r,m,b=0)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),grp=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S);
 /* smooth shell through rounded rectangles: rings [z, w, h, r], caps on both ends when asked */
 const shell=(rings,m,o={})=>{const n=16,P=[],I=[],N=n*4+4;for(const [z,w,h,r] of rings)for(let c=0;c<4;c++)for(let i=0;i<=n;i++){const a=(c+i/n)*Math.PI/2,sx=c==0||c==3?1:-1,sy=c<2?1:-1;P.push((sx*(w/2-r)+Math.cos(a)*r)*S,(sy*(h/2-r)+Math.sin(a)*r)*S,z*S)}
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=a+N,d=b+N;I.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const q=new T.Group,mm=typeof m=='string'?k.mat(m):m,ms=mm.clone();ms.side=T.DoubleSide;ms.shadowSide=T.BackSide;q.add(k.mesh(g,ms));
  for(const [on,j,f] of [[o.back,0,-1],[o.front,rings.length-1,1]])if(on){const [z,w,h,r]=rings[j],s=new T.Shape,p=[];for(let i=0;i<N;i++)p.push(new T.Vector2(P[(j*N+i)*3],P[(j*N+i)*3+1]));s.setFromPoints(p);if(o.hole&&f==1)s.holes.push(new T.Path(o.hole));const e=k.mesh(new T.ShapeGeometry(s),ms);e.position.z=z*S;q.add(e)}return q};
 const E=(i,r=R)=>[HW*2-2*i,TOP-BOT-2*i,Math.max(.5,r-i)];
 const cam=grp(null);
 const curve=(z0,z1,d)=>{const a=[];for(let t=0;t<=8;t++){const q=t/8*Math.PI/2;a.push([z0+(z1-z0)*Math.sin(q),...E(d*(1-Math.cos(q)))])}return a};
 put(cam,shell([[6.5,...E(0)],...curve(7.2,11,3)],BODY,{front:1,back:1}),0,CY,0);
 put(cam,shell([...curve(-14.2,-16.8,2.8).reverse(),[-13.9,...E(0)]],BODY,{front:1,back:1}),0,CY,0);
 /* middle: slabs, with the battery opening on the left, the recess for the fingers below and the drain microphone on the right */
 const arc=(cx,cy,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]}),X=HW-R,YT=TOP-R,YB=BOT+R;
 const slab=(pts,z0,z1,m)=>{const g=new T.ExtrudeGeometry(k.shape(pts.map(p=>[p[0]*S,p[1]*S])),{depth:(z1-z0)*S,bevelEnabled:false}),o=k.mesh(g,m);o.position.z=z0*S;cam.add(o);return o};
 const full=i=>[...arc(X,YT,R-i,0,90),...arc(-X,YT,R-i,90,180),...arc(-X,YB,R-i,180,270),...arc(X,YB,R-i,270,360)];
 slab(full(.55),5.9,6.6,BLK);slab(full(.55),-14,-13.3,BLK);slab(full(0),5.45,5.95,DARK);slab(full(0),-13.35,-12.6,DARK);
 const D0=125,TH=1.9,FW=22.95;
 const mid=(cut)=>[...arc(X,YB,R,-90,-49,8),...arc(X,YB,R-1.4,-48,0,10),[HW-1.4,-11.5],[HW,-11.4],...arc(X,YT,R,0,90),...arc(-X,YT,R,90,D0,8),...arc(-X,YT,R-TH,D0,180,10),...(cut?[[-33.6,19.5],[9,19.5],[9,-13],[-33.6,-13]]:[]),...arc(-X,YB,R-TH,180,270,14),[-25.8,BOT+TH],[-25.7,BOT],...(cut?[[-FW,BOT],[-FW,BOT+3.4],[FW,BOT+3.4],[FW,BOT]]:[])];
 slab(mid(0),4.4,5.6,DARK);slab(mid(1),-11.2,4.7,DARK);slab(mid(0),-12.7,-10.9,DARK);
 /* bands that follow the outline: door, latch, drain microphone cover */
 const band=(o,i)=>k.shape([...o,...i.reverse()].map(p=>[p[0]*S,p[1]*S]));
 const strip=(s,z0,z1,m,b=.02)=>{const g=new T.ExtrudeGeometry(s,{depth:(z1-z0)*S-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2});g.translate(0,0,z0*S+b);return k.mesh(g,m)};
 const DM=BODY,hx=-32.6,hy=22.2,hinge=grp(cam,hx,hy,0),dr=new T.Group,la=new T.Group;for(const q of [dr,la]){q.position.set(-hx*S,-hy*S,0);hinge.add(q)}
 const Y1=-14.5,Y2=-18.9,Y3=-21.2;
 dr.add(strip(band([...arc(-X,YT,R,D0,180,14),[-HW,Y1]],[...arc(-X,YT,R-TH+.15,D0,180,14),[-HW+TH-.15,Y1]]),-12.4,5.3,DM));
 {const ang=y=>180+Math.asin((YB-y)/R)*180/Math.PI,a2=ang(Y2),a3=ang(Y3),t=TH-.15;
  la.add(strip(band([[-HW+.5,Y1-.15],...arc(-X,YB,R-.5,180,a2,8)],[[-HW+t,Y1-.15],...arc(-X,YB,R-t,180,a2,8)]),-12.4,5.3,k.mat('#0f1011',{roughness:.9,envMapIntensity:.6})));
  la.add(strip(band(arc(-X,YB,R+.55,a2,a3,8),arc(-X,YB,R-t,a2,a3,8)),-12.4,5.3,DM));
  la.add(strip(band([...arc(-X,YB,R,a3+.5,270,14),[-25.85,BOT]],[...arc(-X,YB,R-t,a3+.5,270,14),[-25.85,BOT+t]]),-12.4,5.3,DM))}
 /* seal on the inside of the door */
 {const f=k.face(dr,'rear',(-HW+TH-.1)*S,3.4*S,-3.4*S);const s=k.frame(16*S,34*S,1.2*S,1.1*S,3*S,'#55595c');f.add(s)}
 k.part('door',dr,{n:[-1,0,0],az:.5});k.part('latch',la,{n:[-1,0,0],az:.35,el:-.35});
 door.set=v=>{hinge.rotation.z=-v*Math.PI/2};
 /* behind the door */
 const L=k.face(cam,'front',-33.55*S,0,0); // x on this face = z of the camera
 put(L,k.frame(18*S-.02,35.5*S,.5*S,1*S,2.6*S,'#1c1d1f'),-3.4,3.2,0);
 put(cam,k.put(new T.Group,k.box(1.2*S,.9*S,17*S,SIL)),-31.45,20.55,-3.5);
 const bt=new T.Group;put(bt,(()=>{const o=k.box(35*S,31.6*S,12.4*S,'#111213');return o})(),-14,3.3,-4.6);cam.add(bt);
 {const f=k.face(bt,'front',-31.6*S,3.3*S,-4.6*S);if(o.bat)f.add(k.box(12.3*S,31.5*S,.04,k.mat(o.batc||'#2f6f9c',{roughness:.55})));const tab=rb(9.5,13,.35,1.4,k.mat(o.batc||(o.bat?'#3b86b8':'#2f3134'),{roughness:.5}));put(f,tab,-.6,-7.6,.1);tab.rotation.x=.12}
 k.part('batt',bt,{n:[-1,0,0],az:.45});k.extra('batt',bt);
 /* the card slot sits in the front wall of the battery opening */
 const sdg=k.face(cam,'front',-33.5*S,-3*S,3.35*S);sdg.add(k.rbox(1.3*S,12.5*S,.3*S,.5*S,'#8d9294',0));put(sdg,k.box(.6*S,11.2*S,.02,'#000000'),0,0,.3);k.part('sd',sdg,{n:[-1,0,0],az:-.5});
 const us=k.face(cam,'front',-33.6*S,-15.8*S,-3.4*S);{const g=new T.Group;g.add(k.frame(9.8*S,4*S,.5*S,.5*S,1.9*S,SIL));g.add(k.rbox(9*S,3.2*S,.02,1.6*S,'#000000',0));put(g,k.box(6.6*S,.7*S,.4*S,'#4b4f52'),0,0,.02);us.add(g);k.part('usb',g,{az:.35})}
 /* front */
 const F=k.face(cam,'left',0,0,11*S);
 const glass=grp(F,-14,3.8,0);glass.add(rb(31.6,31.4,.12,4.4,BLK));glass.add(rb(31,30.8,.35,4.1,GL,.1));
 const fs=k.screen(26.8*S,26.8*S,440,(g,w,h,s)=>{SCR.front(g,w,h,s)});put(glass,fs,0,0,.38);k.part('fscreen',glass,{az:-.12});
 const rec=[],led=(p,o,id,op)=>{k.part(id,o,op);rec.push(o)};
 {const g=grp(F,-14.05,20.25,0);g.add(rb(4.5,1.5,.05,.7,BLK));g.add(rb(4.1,1.1,.12,.5,k.mat('#1c0b0a',{roughness:.4})));led(F,g,'fled',{az:-.1,el:.1})}
 /* nine microphone holes under the lens */
 {const g=grp(F,19.35,-13.9,0);for(let i=0;i<9;i++){put(g,k.cyl(.5*S,.03,BLK,{seg:20}),(i%3-1)*2,((i/3|0)-1)*2,.012)}k.part('fmic',g,{el:-.1})}
 /* lens */
 {const g=grp(F,19.5,8.4,0),q=(i,r)=>[31.8-2*i,31.8-2*i,r-i],B2=k.mat('#201f1e',{roughness:.62,envMapIntensity:.6});
  g.add(shell([[-.6,...q(1.5,7.4)],[.4,...q(1.5,7.4)],[1.5,...q(0,7.4)],[4.9,...q(.05,7.4)],[5.5,...q(.3,7.4)],[5.8,...q(.9,7.4)],[5.8,...q(2.4,7.4)],[5.4,...q(2.5,7.4)]],B2));
  g.add(shell([[5.35,28.2,28.2,4.9],[5.3,23.2,23.2,2.4]],GL));g.add(shell([[5.36,23.2,23.2,2.4],[5.3,22.6,22.6,2.2]],'#3c4042'));g.add(shell([[1.4,20.6,20.6,1.6],[3.2,21.6,21.6,1.9],[5.3,22.6,22.6,2.2]],k.mat('#030303',{roughness:.9,envMapIntensity:.15}),{back:1}));
  for(const [r,z,h,c] of [[9.9,1.4,.5,'#050505'],[8.1,1.6,1.1,'#0a0a0b'],[7.2,2.2,1.1,'#0b0b0c'],[5.8,2.8,.9,'#08080a']]){const c1=k.cyl(r*S,h*S,k.mat(c,{roughness:.6,envMapIntensity:.2}),{seg:64});put(g,c1,0,0,z)}
  const e=k.mesh(new T.SphereGeometry(5.1*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#0c0716',{roughness:.05,metalness:.5,envMapIntensity:.8}));e.rotation.x=Math.PI/2;e.scale.set(1,.3,1);put(g,e,0,0,3.6);const e2=k.mesh(new T.TorusGeometry(3*S,.12*S,8,48),k.mat('#241a3a',{roughness:.2,envMapIntensity:.6}));put(g,e2,0,0,4.85);
  const m=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.07,roughness:.02,metalness:0,depthWrite:false}),gl=new T.Mesh(new T.PlaneGeometry(23*S,23*S),m);put(g,gl,0,0,5.34);k.part('lens',g,{az:.25})}
 /* back */
 const B=k.face(cam,'right',0,0,-16.8*S),bg=grp(B,0,-.4,0);bg.add(rb(63.7,42.7,.1,5.6,BLK));bg.add(rb(62.7,41.7,.34,5.2,GL,.1));const rs=k.screen(48*S,32*S,960,(g,w,h,s)=>SCR.rear(g,w,h,s));put(bg,rs,2.1,0,.37);k.part('rscreen',bg,{az:.12});
 {const g=grp(bg,-28.4,16.6,.34);g.add(k.cyl(.62*S,.02,'#1c0b0a'));led(bg,g,'rled',{az:.1})}
 k.screens.push(s=>{const on=!!s.rec;for(const o of rec)o.traverse(m=>{if(m.isMesh){m.userData.off??=m.material;m.userData.on??=new T.MeshBasicMaterial({color:'#ff1a12'});m.material=on?m.userData.on:m.userData.off}})});
 /* top */
 const U=k.face(cam,'top',0,TOP*S,0);
 {const g=grp(U,-13.2,3.6,-.1);const sq=(w,h,d,m,b)=>rb(w,h,d,4.6,m,b);g.add(sq(13.8,10.8,.12,BLK));const c=new T.Group;c.add(sq(12.9,9.9,.95,k.mat('#262524',{roughness:.6,envMapIntensity:.6}),.25));if(o.ring)put(c,k.mesh(new T.TorusGeometry(2.75*S,.12*S,8,48),k.mat('#6e1a14',{roughness:.6})),0,0,.95);g.add(c);k.part('shutter',g,{press:1,el:.1})}
 {const g=grp(U,-1.6,-2.6,.12);g.add(k.cyl(.55*S,.03,BLK,{seg:20}));k.part('tmic',g,{el:.1})}
 /* mode button side */
 const M=k.face(cam,'rear',HW*S,0,0);
 {const g=grp(M,3.7,-1.95,0);g.add(rb(12.9,12.9,.08,2.9,'#1a1b1d'));const b=new T.Group;b.add(rb(11.8,11.8,.45,2.4,k.mat('#232221',{roughness:.68,envMapIntensity:.6}),.2));const ink=k.mat('#000000',{roughness:1,envMapIntensity:0});const a=k.mesh(new T.TorusGeometry(1.75*S,.27*S,8,40,Math.PI*1.62),ink);a.rotation.z=Math.PI*.69;a.scale.z=.2;put(b,a,0,1.55,.47);put(b,k.box(.5*S,2*S,.012,ink),0,2.9,.5);put(b,k.text('mode',{h:1.7*S,color:'#050505',w:500}),0,-2.5,.55);g.add(b);k.part('mode',g,{press:1})}
 {const a=k.text(o.n,{h:(o.h||6.4)*S,color:o.c}),b=k.text('BLACK',{h:1.35*S,color:o.c});a.scale.x=o.sx||1.45;b.scale.x=1.6;put(M,a,3.3,13.8,.08);put(M,b,2.9,o.by||8.7,.08)};
 {const g=new T.Group,v=(r0,r1,a0,a1)=>band(arc(X,YB,r0,a0,a1,12),arc(X,YB,r1,a0,a1,12));
  const s=k.shape([[HW-.15,-12.4],...arc(X,YB,R-.15,0,-32,10),...arc(X,YB,R-1.35,-32,0,10),[HW-1.35,-12.4]].map(p=>[p[0]*S,p[1]*S]));g.add(strip(band([[HW-1.3,-11.55],...arc(X,YB,R-1.3,0,-47,12)],[[HW-1.5,-11.55],...arc(X,YB,R-1.5,0,-47,12)]),-12.55,5.45,BLK,.005));g.add(strip(s,-12.3,5.2,DM));cam.add(g);k.part('drain',g,{n:[1,0,0],el:-.1})}
 /* bottom. On this face x is right and y is to the front */
 const Q=k.face(cam,'bottom',0,BOT*S,-3.2*S);
 {const s=k.shape([[-22.95,-7.95],[22.95,-7.95],[22.95,7.95],[-22.95,7.95]].map(p=>[p[0]*S,p[1]*S])),h=new T.Path,r=7.9*S,a=15.1*S;h.absarc(a,0,r,-Math.PI/2,Math.PI/2);h.absarc(-a,0,r,Math.PI/2,Math.PI*1.5);s.holes.push(h);put(Q,k.mesh(new T.ExtrudeGeometry(s,{depth:3.4*S,bevelEnabled:false,curveSegments:32}),DARK),0,0,-3.4);
  /* one finger, lying to the right: x = away from the middle. The end is half a circle around the hole */
  const FM=k.mat('#2b2d30',{roughness:.6,envMapIntensity:.75}),HX=13.5,FR=7.7,fin=()=>{const s=new T.Shape,p=(x,y)=>s.lineTo(x*S,y*S);s.moveTo(1.95*S,FR*S);p(HX,FR);s.absarc(HX*S,0,FR*S,Math.PI/2,-Math.PI/2,true);p(1.95,-FR);p(1.95,-3.15);p(6,-3.15);p(6,3.15);p(1.95,3.15);const h=new T.Path;h.absarc(HX*S,0,2.65*S,0,Math.PI*2);s.holes.push(h);const g=new T.Group;g.add(k.mesh(new T.ExtrudeGeometry(s,{depth:3*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:32}),FM));return g};
  for(const d of [0,1]){const a=new T.Group;for(const sd of [1,-1]){const w=new T.Group,f=fin();w.add(f);if(!d){if(sd<0)w.rotation.z=Math.PI;put(a,w,0,0,-3.05)}else{f.rotation.y=-Math.PI/2;put(a,w,sd*3.25+1.2,0,-4.7)}}Q.add(a);k.part('fingers',a,{el:d?.5:.1});k.extra('fingers',a,!d)}
  put(Q,k.box(46*S,16*S,.02,REC),0,0,-3.42);
  const t=new T.Group;t.add(rb(3.5,15.2,2.7,.3,FM,.15));t.add(rb(10,6,2.7,.4,FM,.15));put(Q,t,0,0,-3.3);
  /* openings in the floor of the recess, visible through the holes of the folded fingers */
  const sp=new T.Group;for(const [x,y] of [[0,0],[1.1,1.75],[1.1,-1.75],[2.2,0],[3.3,1.75],[3.3,-1.75],[4.4,0]])put(sp,k.cyl(.42*S,.02,'#000000'),14.4+x,y,-3.37);put(sp,k.rbox(9*S,9*S,.012,2*S,'#17181a',0),16.4,0,-3.4);Q.add(sp);k.part('speaker',sp,{n:[0,0,1]})}
};
