/* Half-rack case of the ew G4 receivers. Sizes in mm from the dimension drawings in Sennheiser's product specifications.
   y = 0 is the underside of the case without the feet, x = 0 the middle, z the depth. */
function G4case(k,o={}){
 const N=SN(k),T=k.T,W=o.W||212.1,H=41,D=168,zf=D/2,g=N.root();g.position.y=-H/2*N.U;const dk=N.paint('#2a2a29'),L=k.mat(o.front||'#b9aea2',{roughness:.6,metalness:.15,envMapIntensity:.5}),blk='#1b1b1a';
 k.put(g,k.rbox(W,H,D-7.6,2.8,dk,.4),0,H/2,-zf);k.put(g,k.rbox(W,H,8,2.8,L,1.1),0,H/2,zf-8);
 for(const z of [zf-38.4,zf-155.9])for(const s of [1,-1]){const c=N.screw(4.1,'#3a3b3b');c.rotation.y=s*Math.PI/2;c.position.set(s*(W/2-.2),19.3,z);g.add(c)}
 for(const x of [-85,85])for(const z of [zf-39,-zf+25]){const c=k.cyl(6.6,2.2,'#171717',{top:7.9});c.rotation.x=-Math.PI/2;c.position.set(x,-2.2,z);g.add(c)}
 const f=k.face(null,'left',0,0,zf),r=k.face(null,'right',0,0,-zf);g.add(f,r);
 k.put(r,k.rbox(W-8.2,H-5.6,.6,.5,N.paint(blk),.1),0,(H-4.2)/2+.3,-.25);{const c=new T.Group;c.add(k.cyl(3.4,.8,dk));k.put(c,N.screw(2.9,'#9b9ea0'),0,0,.6);k.put(r,c,0,36,.2)}
 const z=.42,INK='#2b2a29',F={g,f,r,N,z,zf,
  P:(id,ob,x,y,q={})=>k.part(id,k.put(f,ob,x,y,q.z??-.05),{zoom:6,n:[0,0,1],...q}),B:(id,ob,x,y,q={})=>k.part(id,k.put(r,ob,x,y,z),{zoom:6,n:[0,0,1],...q}),
  t:(s,x,y,h=2,q={})=>N.t(f,s,x,y,q.z??.1,h,{color:INK,...q}),bt:(s,x,y,h=1.9)=>N.t(r,s,x,y,z+.12,h),
  bl:(x0,x1,y,h=.25)=>k.put(r,k.box(Math.abs(x1-x0),h,.05,'#e9eceb'),(x0+x1)/2,y,z),bv:(x,y0,y1)=>k.put(r,k.box(.25,Math.abs(y1-y0),.05,'#e9eceb'),x,(y0+y1)/2,z),
  ds:(x,y,w=3.4)=>{const q=k.group(r,x,y,z);k.put(q,k.box(w,.2,.05,'#e9eceb'),0,.35,0);for(const i of [-1,0,1])k.put(q,k.box(w*.27,.2,.05,'#e9eceb'),i*w*.365,-.3,0)},
  pol:(x,y)=>{const q=k.group(r,x,y,z);k.put(q,k.ring(1.1,.85,.05,'#e9eceb'),0,0,0);k.put(q,k.cyl(.45,.05,'#e9eceb'),0,0,0);k.put(q,k.box(2.2,.2,.05,'#e9eceb'),2.1,0,0);k.put(q,k.box(1.8,.2,.05,'#e9eceb'),-1.9,0,0);N.t(q,'+',-4,0,.06,1.8);N.t(q,'-',4,0,.06,1.8)},
  dc:(x,y)=>{const j=new T.Group;j.add(k.ring(3.6,2.2,.6,'#0a0a0a'));j.add(k.cyl(2.3,.05,'#060606'));j.add(k.ring(2.1,1.35,1.4,N.met('#c2c6c8')));j.add(k.cyl(1.35,.6,'#0b0b0b'));j.add(k.cyl(.5,1.4,N.met('#d3d6d7',.85,.25)));F.B('dc',j,x,y,{zoom:5})},
  relief:(x,y,m1=1)=>{const q=new T.Group,m=k.mat('#161616',{roughness:.8,envMapIntensity:.3});k.put(q,k.rbox(5.2,14,20.3,.8,m,.3),-1.6*m1,0,0);k.put(q,k.rbox(3.4,12,12,.6,m,.3),2.5*m1,0,0);k.put(q,k.rbox(10.8,5,2.4,.6,'#1e1e1e',.2),-9.6*m1,0,8);k.put(q,k.rbox(1.6,5,5,.5,'#1e1e1e',.2),-14.2*m1,0,4.4);k.put(r,q,x,y,.35);k.part('relief',q,{zoom:7,n:[0,0,1],az:-.35*m1})},
  arc:(x,y,R)=>{const q=k.group(f,x,y,.1),ln=(a,b)=>{const m=new T.Mesh(new T.RingGeometry(R,R+.35,24,1,a,b-a),new T.MeshBasicMaterial({color:INK}));m.userData.ink=1;q.add(m)};ln(Math.PI*.82,Math.PI*.96);ln(Math.PI*1.04,Math.PI*1.18);k.put(q,k.cyl(.75,.05,INK),-R-.2,0,0);for(const s of [1,-1]){const a=Math.PI-s*Math.PI*.2,m=new T.Mesh(new T.ShapeGeometry(k.shape([[-1,-s*.9],[1,-s*.9],[.35,s*1.1]])),new T.MeshBasicMaterial({color:INK,side:2}));m.userData.ink=1;m.rotation.z=-s*.55;k.put(q,m,Math.cos(a)*(R+.2),Math.sin(a)*(R+.2),0)}},
  phonesIcon:(x,y)=>{const q=k.group(f,x,y,.1),m=new T.Mesh(new T.RingGeometry(1.7,2.15,24,1,0,Math.PI),new T.MeshBasicMaterial({color:INK}));m.userData.ink=1;k.put(q,m,0,.3,0);for(const s of [-1,1])k.put(q,k.box(1,1.9,.05,INK),s*1.6,-.9,0)},
  esc:(id,x,y,s)=>F.P(id,N.key(4.1,2,s,{h:s=='SYNC'?1.9:2.1}),x,y,{press:1}),
  standby:(x,y)=>{const b=N.key(4.1,2);N.power(b,0,-.2,2.06,1.7,'#d3222b');F.P('standby',b,x,y,{press:1})}};
 return F}
