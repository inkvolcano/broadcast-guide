/* The body of the HERO (2014), HERO+ and HERO+ LCD in millimeters: a camera that is fixed in its housing. Width 65.5, height 49.5,
   depth 36.6 with the backdoor. Proportions are measured from the line drawings (front, back and side view) in the three manuals and from
   the straight front photo. Z: hood front 18.3, front plate 10.1, back edge of the housing -14.5, backdoor to -18.3.
   V: 'H' HERO, 'P' HERO+, 'L' HERO+ LCD. o: print (name on the front). */
const BODYH=(k,door,o={})=>{const S=.16,g=GP(k,S),{T,put,rb,grp,skin,ringPts,shell,slab,arc,strip,band,led,SIL}=g,
 BODY=k.mat('#353e43',{roughness:.36,metalness:.05,envMapIntensity:.55}),IN=k.mat('#30393e',{roughness:.6,envMapIntensity:.5}),BLK=k.mat('#050607',{roughness:.8,envMapIntensity:.2}),HOOD=k.mat('#060708',{roughness:.45,envMapIntensity:.45}),LAT=k.mat('#060707',{roughness:.6,envMapIntensity:.45}),RED=k.mat('#7a1a12',{roughness:.4}),STEEL=k.mat('#b9bcbe',{metalness:.95,roughness:.28,envMapIntensity:.75}),
 CLEAR=(c,op,r=.12)=>{const m=new T.MeshStandardMaterial({color:c,transparent:true,opacity:op,roughness:r,metalness:.1,depthWrite:false,side:T.DoubleSide});return m},
 ZH=18.3,ZP=10.1,ZB=-14.5,W=65.5,H=49.5,cam=grp(null,0,1,0),X0=-W/2,Y0=-H/2;
 const E=(i,r=6)=>[W-2*i,H-2*i,Math.max(.5,r-i)];
 /* housing: open at the back, with a step where the two parts meet */
 cam.add(shell([[ZB+3,...E(3.2)],[ZB+.3,...E(1.6)],[ZB,...E(1.1)],[ZB+.05,...E(.7)],[ZB+.6,...E(.2)],[ZB+1.6,...E(0)],[-7.4,...E(0)],[-6.9,...E(.15)],[-5.6,...E(.65)],[-4.9,...E(.8)],[ZP-4.4,...E(.8)],[ZP-3,...E(1.15)],[ZP-1.5,...E(2.1)],[ZP-.5,...E(3.3)],[ZP-.08,...E(4.3)],[ZP,...E(5)]],BODY,{front:1}));
 /* thicker part around the lens, running into the front plate */
 {const fl=(z,e)=>{const x0=-5.15-e,x1=31.8,y0=-10.85-e,y1=24;return [z,x1-x0,y1-y0,6+e*.6,(x0+x1)/2,(y0+y1)/2]};
  cam.add(shell([fl(ZP-4,3.2),fl(ZP,3),fl(ZP+.15,2),fl(ZP+.5,1.1),fl(ZP+1,.5),fl(ZP+1.6,.2),[11.75,37.4,35.1,5.8,13.6,6.75]],BODY));
  const h=(z,i)=>[z,37.05-2*i,34.65-2*i,5.6-i*.7,14.22,7.42];
  cam.add(shell([h(11.55,.5),h(11.6,0),h(ZH-1.7,0),h(ZH-.6,.35),h(ZH-.12,.95),h(ZH,1.6)],HOOD,{back:1,front:1,holes:[ringPts(32.1,29.5,[3.6,3.6],14.15,7.15)]}))}
 /* lens behind the window */
 {const l=grp(cam,14.15,7.15,0);slab(l,ringPts(33,30.4,[4,4]),ZH-4.6,ZH-.05,HOOD,[ringPts(32,29.4,[3.6,3.6])]);
  put(l,rb(32.4,29.8,.3,3.6,k.mat('#050506',{roughness:.75,envMapIntensity:.35})),0,0,ZH-4.6);
  put(l,k.frame(22.9*S,20.2*S,.3*S,.22*S,.6*S,k.mat('#141618',{roughness:.5})),.1,.1,ZH-4.4);put(l,k.ring(9.7*S,9.45*S,.32*S,k.mat('#141618',{roughness:.5})),.1,.15,ZH-4.4);
  put(l,k.cyl(9.45*S,.36*S,k.mat('#040405',{roughness:.7,envMapIntensity:.3}),{seg:64}),.1,.15,ZH-4.5);put(l,k.ring(6.85*S,6.1*S,1.1*S,k.mat('#090a0b',{roughness:.35})),.1,.15,ZH-4.3);
  const e=k.mesh(new T.SphereGeometry(6.2*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#3a1026',{roughness:.06,metalness:.5,envMapIntensity:.9}));e.rotation.x=Math.PI/2;e.scale.set(1,.32,1);put(l,e,.1,.15,ZH-4.2);put(l,k.cyl(1.1*S,.06*S,k.mat('#170511',{roughness:.2})),.1,.15,ZH-2.3);
  const w=k.rbox(32*S,29.4*S,.25*S,3.5*S,CLEAR('#8fa0b0',.07,.05),0);w.castShadow=false;put(l,w,0,0,ZH-.5);k.part('lens',l,{at:[0,0,ZH*S],az:.15})}
 /* front plate */
 const F=k.face(cam,'left',0,0,ZP*S);
 {const a=grp(F,-17.35,7);a.add(rb(13.6,16.8,.02,.7,k.mat('#171b1d',{roughness:.5})));const s=k.screen(13.1*S,16.35*S,480,(c,w,h,s)=>SCR.lcd(c,w,h,s));put(a,s,0,0,.17);k.part('lcd',a,{})}
 const btn=(p,x,y,id,R,h,op)=>{const a=grp(p,x,y);a.add(k.cyl((R+1.45)*S,.12*S,IN,{seg:56}));put(a,k.ring((R+1.4)*S,(R+.95)*S,.5*S,BODY),0,0,0);const ringM=k.mat('#4a5156',{metalness:.55,roughness:.28,envMapIntensity:.8});put(a,k.tube((R+.85)*S,(R+.7)*S,(R+.1)*S,(h-.5)*S,ringM));
  for(const t of [.6,.6+Math.PI*2/3,.6+Math.PI*4/3]){const q=k.box(1.5*S,.9*S,(h-1)*S,BLK);q.rotation.z=t;put(a,q,Math.cos(t)*(R+.75),Math.sin(t)*(R+.75),(h-1)/2)}
  const b=new T.Group;b.add(k.cyl(R*S,(h-.4)*S,STEEL,{seg:64}));const d=k.mesh(new T.SphereGeometry(R*S,48,12,0,Math.PI*2,0,Math.PI/2),STEEL);d.rotation.x=Math.PI/2;d.scale.set(1,.16,1);put(b,d,0,0,h-.4);a.add(b);k.part(id,a,{press:1,...op});return a};
 btn(F,-17.4,-10.4,'mode',5.45,2.9,{});
 {const a=grp(F,-6.8,-13.8);a.add(k.cyl(2.45*S,.1*S,BLK,{seg:40}));put(a,k.cyl(2.25*S,.35*S,RED,{seg:40,top:2*S}),0,0,.05);led(a,'fled',{at:[0,0,.05]})}
 if(V!='H'){const a=grp(F,-6.8,-6.6);a.add(k.cyl(2.4*S,.06*S,k.mat('#101315',{roughness:.6}),{seg:40}));put(a,k.cyl(2.15*S,.2*S,k.mat('#2b3337',{roughness:.3}),{seg:40,top:2*S}),0,0,.03);k.part('wled',a,{at:[0,0,.05]})}
 put(F,k.text(o.print,{h:3.7*S,color:'#51626f',w:500}),16.3,-16.6,.06);
 /* shutter button on top */
 const U=k.face(cam,'top',0,H/2*S-.8*S,0);btn(U,-17,2.3,'shutter',5,4.4,{el:.1});
 if(V!='H'){const D=k.face(cam,'front',(X0+.7)*S,0,0);btn(D,-2,-10,'tag',4.7,4.4,{az:.1})}
 /* spring catch under the latch */
 {const m=k.mat('#2a2d30',{roughness:.6});for(const x of [-2,10]){put(U,rb(2.6,5.6,2.6,.6,m),x,3,0)}const p=k.cyl(1.15*S,9*S,STEEL,{seg:28});p.rotation.y=Math.PI/2;put(U,p,-.5,4.4,1.9);const q=rb(13,2.2,1.9,.5,m);put(U,q,5.5,7.4,0);const w=k.mesh(new T.TorusGeometry(2.6*S,.3*S,8,40),STEEL);w.scale.set(2.9,1,1);put(U,w,6,4.2,2.2)}
 /* latch: pivots at the front edge, hooks over the backdoor. Profile and outline from the side and front drawings */
 const LX=2.5,LY=24.95,lat=grp(cam,0,LY,LX),li=grp(lat,0,-LY,-LX);
 {const top=z=>29.35-4.1*Math.pow(Math.max(0,(z+20)/24.2),2.3),th=z=>1.1+1.7*Math.min(1,Math.max(0,(4.2-z)/14)),row=(x,zf,b=0)=>{const n=14,a=[],zr=-20.2+b*.4;for(let i=0;i<=n;i++){const z=zf-b*.4+(zr-zf+b*.4)*i/n;a.push([x,top(z)-b*.45,z])}for(let i=n;i>=0;i--){const z=zf-b*.4+(zr-zf+b*.4)*i/n;a.push([x,top(z)-th(z)*(1-b*.3)+b*.2,z])}return a},R=[],cx=-17,cz=-2.3,r=9.2;
  R.push(row(-27.3,-10.6,1),row(-26.9,-11.2));for(let x=-25;x<cx;x+=2)R.push(row(x,cz-r));for(let i=0;i<=22;i++){const a=i/22*Math.PI/2;R.push(row(cx+Math.sin(a)*r,cz-Math.cos(a)*r))}for(let i=1;i<=6;i++){const a=i/6;R.push(row(cx+r+a*2.2,cz+(4.2-cz)*(1-Math.pow(1-a,2.6))))}for(let x=-4;x<26;x+=5)R.push(row(x,4.2));R.push(row(26.5,4.2),row(26.9,3.8,1));
  li.add(skin(R.reverse(),LAT));for(const [q,f] of [[R[0],1],[R.at(-1),0]]){const s=k.shape(q.map(p=>[-p[2]*S,p[1]*S])),m=LAT.clone();m.side=T.DoubleSide;const e=k.mesh(new T.ShapeGeometry(s),m);e.rotation.y=Math.PI/2;e.position.x=q[0][0]*S;li.add(e)}
  /* hook along the back edge */
  const h=k.shape([[20.2,28.9],[21.2,28],[21.4,25.4],[20.9,24.3],[19.7,24.1],[19.2,24.9],[19.9,25.5],[19.8,26.6],[18.6,27.1],[17.6,27.2],[17.6,28.6]].map(p=>[p[0]*S,p[1]*S])),e=k.mesh(new T.ExtrudeGeometry(h,{depth:53.4*S,bevelEnabled:false}),LAT);e.rotation.y=Math.PI/2;put(li,e,-26.9,0,0);
  for(let i=0;i<7;i++)put(li,k.box(.5*S,.9*S,6*S,k.mat('#0c0d0e',{roughness:.8})),-2+i*3.6,25.6,-13);k.part('latch',li,{n:[0,.7,-.7],at:[2*S,29*S,-15*S],el:.1})}
 /* camera behind the backdoor. On this face x is to the right seen from behind */
 const B=k.face(cam,'right',0,0,(ZB+3)*S);
 B.add(rb(62,46.4,.02,4,k.mat('#0c0f10',{roughness:.8})));put(B,rb(59,42,.8,1.2,IN,.2),0,0,0);
 const P=grp(B,0,0,.8),usbB=(m)=>{const a=new T.Group;a.add(rb(m?3.6:4.8,m?8.6:9.2,.03,.8,BLK));const pts=m?[[-1.35,3.6],[.7,3.6],[1.35,2.9],[1.35,-2.9],[.7,-3.6],[-1.35,-3.6]]:[[-1.9,1.9],[-1.9,3.4],[1.9,3.4],[1.9,-3.4],[-1.9,-3.4],[-1.9,-1.9],[-1.2,-1.6],[-1.2,1.6]],i=pts.map(p=>[p[0]*.78,p[1]*.88]);slab(a,pts,.05,.5,SIL,[i]);slab(a,i,.05,.1,k.mat('#000000',{roughness:1,envMapIntensity:0}));put(a,k.box(.55*S,4.6*S,.3*S,'#4b4f52'),m?.2:.6,0,.25);return a},
 sd=h=>{const a=new T.Group;a.add(rb(2.9,h,.03,.5,k.mat('#5a6367',{metalness:.5,roughness:.4})));put(a,k.box(1.5*S,(h-1.4)*S,.02,'#000000'),0,0,.1);return a};
 if(V=='H'){const l=grp(P,26.6,15);l.add(k.cyl(1.35*S,.12*S,RED,{seg:28}));led(l,'rled',{});const s=sd(13.2);put(P,s,24.2,0);k.part('sd',s,{});const u=usbB(0);put(P,u,24,-14.6);k.part('usb',u,{})}
 else{const l=grp(P,-25,13.4);l.add(k.cyl(1.35*S,.12*S,RED,{seg:28}));led(l,'rled',{});const u=usbB(1);u.rotation.z=Math.PI;put(P,u,-25,5.4);k.part('usb',u,{});const s=sd(13.6);put(P,s,-25,-8.7);k.part('sd',s,{})}
 if(V=='L'){const a=grp(P,1,0);a.add(rb(46.6,36,.1,1.4,k.mat('#08090a',{roughness:.22,envMapIntensity:.5})));const s=k.screen(36*S,27*S,960,(c,w,h,s)=>SCR.touch(c,w,h,s));put(a,s,-1.6,.5,.16);k.part('touch',a,{});for(let i=0;i<8;i++)put(P,k.box(.8*S,1.3*S,.02,BLK),-24+i*1.75,-19.6,0)}
 /* two mounting fingers and the hinge */
 {const m=k.face(cam,'rear',0,0,0),f=grp(cam);for(const x of [-3.2,2.85]){const s=new T.Shape,p=(a,b)=>s.lineTo(a*S,b*S);s.moveTo(-8.6*S,-24*S);p(-7.6,-27);p(-5.6,-31);s.absarc(3.6*S,-33.2*S,7.8*S,Math.PI*.97,Math.PI*2,false);p(11.4,-26);p(12,-24);const h=new T.Path;h.absarc(3.6*S,-33.2*S,3.2*S,0,Math.PI*2,true);s.holes.push(h);const e=k.mesh(new T.ExtrudeGeometry(s,{depth:2.8*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:28}),IN);e.rotation.y=Math.PI/2;put(f,e,x-1.4,0,0)}k.part('mount',f,{n:[0,-.2,1],at:[0,-32*S,4*S]});
  const HX=(x,l,r,mt)=>{const c=k.cyl(r*S,l*S,mt,{seg:28});c.rotation.y=Math.PI/2;put(cam,c,x,-27.55,-13)};HX(-9,18,1.95,IN);put(cam,rb(18,3.4,2.2,.4,IN),0,-26,-14.1);HX(-27.6,55.2,.75,STEEL)}
 /* backdoor. dg turns around the hinge; inside dp all sizes are as with the door closed */
 const dg=grp(cam,0,-27.55,-13),dp=grp(dg,0,27.55,13),ZO=-18.3,D=k.face(dp,'right',0,0,ZB*S-.004);
 const mk=(id,hs=[])=>{const a=new T.Group,CL=CLEAR('#9fabb2',.12,.1),RIM=CLEAR('#aab4ba',.3,.15);
  /* outer shell 3.8 mm thick, insert 3.4 mm that goes into the housing */
  const outer=(i,r)=>ringPts(64.3-2*i,48.4-2*i,[r,r],0,-.1);
  const wall=(z0,z1,o1,o2,m,rn)=>{const s=k.shape(o1.map(p=>[p[0]*S,p[1]*S]));s.holes.push(new T.Path(o2.map(p=>new T.Vector2(p[0]*S,p[1]*S))));const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:(z1-z0)*S,bevelEnabled:false}),m);e.position.z=z0*S;e.renderOrder=rn;a.add(e);return e};
  wall(0,2.6,outer(0,6),outer(1.7,4.6),RIM,3);wall(2.6,3.4,outer(.5,5.6),outer(3.4,3.4),RIM,3);
  {const s=k.shape(outer(1.3,5).map(p=>[p[0]*S,p[1]*S]));for(const q of hs)s.holes.push(new T.Path(q.map(p=>new T.Vector2(p[0]*S,p[1]*S))));const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.9*S,bevelEnabled:false}),CL);e.position.z=2.9*S;e.renderOrder=4;a.add(e)}
  for(const i of hs){const s=k.shape(i.map(p=>[p[0]*S,p[1]*S])),c=[i.reduce((t,p)=>t+p[0],0)/i.length,i.reduce((t,p)=>t+p[1],0)/i.length];s.holes.push(new T.Path(i.map(p=>new T.Vector2((c[0]+(p[0]-c[0])*.965)*S,(c[1]+(p[1]-c[1])*.955)*S))));const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:2.4*S,bevelEnabled:false}),RIM);e.position.z=1.4*S;e.renderOrder=3;a.add(e);if(id=='touchd'){const m=new T.Mesh(new T.ShapeGeometry(k.shape(i.map(p=>[p[0]*S,p[1]*S]))),CLEAR('#aebac2',.1,.1));m.position.z=1.6*S;m.renderOrder=4;a.add(m)}}
  /* seal */
  const sl=ringPts(60.4,45,[4,4],0,.1),s2=ringPts(58,42.6,[3.2,3.2],0,.1);slab(a,sl,-2.2,-.1,k.mat(id=='skel'?'#3b4144':'#d9dddf',{roughness:.5}),[s2]);slab(a,ringPts(59.4,44,[3.8,3.8],0,.1),-3,-2.2,k.mat(id=='skel'?'#3b4144':'#1a1c1e',{roughness:.8}),[s2]);
  /* pads on the inside of the standard door */
  if(id=='std')for(const [y,h,w] of V=='H'?[[.5,12,42]]:[[14.5,3.2,44],[-15.5,3.2,44]])put(a,rb(w,h,.5,1,k.mat('#141516',{roughness:.95}),.05),0,y,2.35);
  /* lip for the latch */
  put(a,k.box(53*S,1.3*S,5.6*S,RIM),0,24.55,3.1);
  /* hinge arms */
  for(const s of [-1,1]){const c=k.cyl(2*S,17*S,RIM,{seg:28});c.rotation.y=Math.PI/2;put(a,c,s<0?-27:10,-27.55,-1.5);put(a,k.box(17*S,3.6*S,2.6*S,RIM),s*18.5,-25.2,1.5)}
  a.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false});D.add(a);k.part(id,a,{at:[0,-8*S,3.8*S],zoom:20});k.extra(id,a)};
 const rq=(x0,y0,x1,y1,r)=>ringPts(x1-x0,y1-y0,[r,r],(x0+x1)/2,(y0+y1)/2,6);
 mk('std');
 if(V=='L')mk('touchd',[rq(-21,-15.5,22.2,15,2.6)]);
 if(V=='H')mk('skel',[rq(-20.8,8.6,19.1,19.6,2.6),rq(-20.8,-18.7,25.5,-4.5,2.6)]);
 else mk('skel',[[[-23.5,15.8],[1.5,15.8],[4.2,19.4],[5.6,20.1],[20.6,20.1],[22.2,18.5],[22.2,-13.4],[20.2,-15.4],[-19.6,-15.4],[-21,-14],[-21,-1.6],[-22,-.9],[-26,-.9],[-26,13.3],[-25.3,15.1]]]);
 door.set=v=>{const a=Math.min(1,v*2),b=Math.max(0,v*1.6-.6);lat.rotation.x=a*Math.PI*.53;dg.rotation.x=-b*Math.PI*.58};
};
