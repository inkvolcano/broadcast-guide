/* ASL Intercom beltpacks PS 19, PS 19A, PS 29, BS 17. 1 unit = 10 mm.
   Sizes from the quick guides; every place on the front, rear and side measured in the straight drawings and photos of those guides. Case colours: ASL's brochure (2010), p. 11. */
function buildASL(k,id){
 const H=HL(k,1/10),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),W='#eef1f1',bk='#040505';
 const glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false}),flat=s=>{s.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.castShadow=false}});return s};
 const logo=(w,h,col=W)=>flat(k.screen(m(w),m(h),256,(c,a,b)=>{c.clearRect(0,0,a,b);c.strokeStyle=c.fillStyle=col;const l=b*.07;c.lineWidth=l;const r=b/2-l;c.beginPath();c.arc(l+r,b/2,r,Pi/2,Pi*1.5);c.arc(a-l-r,b/2,r,-Pi/2,Pi/2);c.closePath();c.stroke();c.save();c.translate(a/2,b*.53);c.scale(1.12,1);c.font=`900 ${b*.74}px Arial,Helvetica,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('ASL',0,0);c.restore()}));
 const phil=(r=2)=>{const g=new T.Group;g.add(H.cyl(r,.7,k.mat('#2b2e30',{metalness:.7,roughness:.4})));for(const a of [0,Pi/2]){const b=k.box(m(r*1.3),m(r*.28),m(.12),'#000000');b.rotation.z=a;H.put(g,b,0,0,.7)}return g};
 /* parts on the front, all in mm from the middle of the front */
 const knob=(f,x,y,r,part,ang,line)=>{const g=H.group(f,x,y,0);if(line)H.put(g,H.ring(r+.4,r,.1,W),0,0,0);const q=[];for(let i=0;i<48;i++){const t=i/48*2*Pi,R=r-.5-(i%3==0?.22:0);q.push([R*Math.cos(t),R*Math.sin(t)])}g.add(H.plate(q,5,k.mat('#08090a',{roughness:.45}),.5));const d=r*.62;H.put(g,H.cyl(.8,.1,W),d*Math.cos(ang),d*Math.sin(ang),5);k.part(part,g,{zoom:4.4,n:[0,0,1]});return g};
 const push=(f,x,y,w,h,t,part,grey)=>{const g=H.group(f,x,y,0);if(!grey)g.add(H.plate(H.rr(w+.5,h+.5,.3),.12,W,.02,[H.rr(w,h,.2)]));const b=H.group(g);b.add(H.box(w-.3,h-.3,2,.4,k.mat(grey?'#34383b':'#0a0b0c',{roughness:.5}),.25));H.put(b,H.text(t,h*.46,grey?W:W,{w:600}),0,0,2.02);k.part(part,g,{press:.06,zoom:4.2,n:[0,0,1]});return g};
 const lamp=(f,x,y,w,h,part,on,ex)=>{const g=H.group(f,x,y,0),mk=c=>w==h?H.cyl(w/2,.5,c):H.box(w,h,.5,.25,c,.12);g.add(mk(k.mat(on=='g'?'#0a3a12':'#3a0806',{roughness:.35})));const l=mk(glow(on=='g'?'#27e04a':'#ff2a1c'));l.position.z=m(.06);g.add(l);k.extra(ex,l);k.part(part,g,{zoom:4,n:[0,0,1]});return g};
 const trim=(f,x,y,part,r=1.5)=>{const g=H.group(f,x,y,0);g.add(H.ring(r+.35,r,.12,'#1a1c1e'));g.add(H.cyl(r,.06,'#000000'));H.put(g,H.cyl(r*.75,.06,k.mat('#a9adae',{metalness:.7,roughness:.4})),0,0,.05);H.put(g,k.box(m(r*1.2),m(.3),m(.05),'#101112'),0,0,.14);k.part(part,g,{zoom:3.4,n:[0,0,1]});return g};
 const txt=(f,s,h,x,y,c=W,left)=>{const t=H.text(s,h,c,{w:500});f.add(t);let dx=0;if(left){t.updateMatrixWorld(true);const b=new T.Box3().setFromObject(t);dx=(b.max.x-b.min.x)/2/m(1)}t.position.set(m(x+dx),m(y),m(.03));return t};
 /* XLR sockets */
 const xlr=(f,x,y,part,n,male,ro=11.9,ring='#a7abad')=>{const g=H.group(f,x,y,0),sil=k.mat(ring,{metalness:.7,roughness:.35});g.add(H.ring(ro,ro-1.5,2.2,sil));g.add(H.ring(ro-1.5,ro-2.3,1.8,'#111314'));g.add(H.cyl(ro-2.2,.1,'#000000'));
  if(!male)g.add(H.cyl(ro-3.2,1.6,k.mat('#0f1112',{roughness:.6})));const R=ro*.36,P=n==3?[[-1,.35],[1,.35],[0,-.75]]:[[-1.15,-.25],[1.15,.35],[-.45,-1],[.55,-.95]];/* places as drawn */
  for(const [a,b] of P)if(male)H.put(g,H.cyl(.95,3.2,k.mat('#d8dcdd',{metalness:.9,roughness:.25})),a*R,b*R,.1);else{H.put(g,H.cyl(1.35,.08,'#000000'),a*R,b*R,1.6);H.put(g,H.ring(1.6,1.35,.12,k.mat('#c9a24a',{metalness:.8,roughness:.3})),a*R,b*R,1.58)}
  if(!male)H.put(g,H.box(ro*.82,4.4,2.6,1.4,sil,.4),0,ro+.6,0);k.part(part,g,{zoom:5,n:[0,0,1]});return g};
 const V=[0,0,1];
 if(id!='bs17'){
  const w=90,h=38,L=124,blue=()=>k.mat('#18406f',{roughness:.5}),o=H.rr(w,h,4.2,0,0,8),c=H.group(root);
  /* two half shells with a seam, bevelled frame at the front */
  const half=s=>{const p=H.ccw([...H.rr(w,h,4.2,0,0,8).filter(q=>s*q[1]>.2),...(s>0?[[-w/2,.15],[w/2,.15]]:[[w/2,-.15],[-w/2,-.15]])].sort((a,b)=>Math.atan2(a[1]-s*6,a[0]/2)-Math.atan2(b[1]-s*6,b[0]/2)));return p};
  for(const s of [1,-1]){const g=H.plate(half(s),L-6.5,blue(),.35);g.position.z=m(-L/2);c.add(g)}
  {const g=H.plate(H.rr(w-1,h-1,3.8),L-3,k.mat('#0a1c33'),.1);g.position.z=m(-L/2+1);c.add(g)}
  const inn=H.rr(w-11.5,h-8.5,3,0,0,8),fr=H.group(c,0,0,L/2-6);{const O=H.rr(w,h,4.2,0,0,8);fr.add(H.loft([[0,O],[4.4,O],[6,H.inset(O,1.1)],[6,H.inset(O,1.6)],[3.2,inn]],blue(),{front:false})[0]);H.put(fr,H.plate(inn,.4,k.mat('#122f55',{roughness:.6}),.05),0,0,3)}
  k.part('case',c,{zoom:15,n:[0,1,0]});
  const f=H.group(root,0,0,L/2-2.55);
  if(id!='ps29'){const pn=H.box(73.6,id=='ps19'?26.8:26.4,.55,1.6,k.mat('#050606',{roughness:.55}),.1);H.put(f,pn,0,0,0)}
  const F=H.group(f,0,0,.56);
  if(id=='ps19'){const X=x=>(x-664.5)*.206,Y=y=>(104.5-y)*.206;knob(F,X(545),Y(103),7.8,'vol',2.6,true);txt(F,'pro series',2.4,X(536),Y(55));H.put(F,logo(10.4,4.3),X(597),Y(56),.04);lamp(F,X(681),Y(56),14.8,2.5,'talkled','g','talk');lamp(F,X(793),Y(56),14.8,2.5,'callled','r','call');push(F,X(681),Y(99),14.8,7.8,'TALK','talk',1);push(F,X(793),Y(99),14.8,7.8,'CALL','call');trim(F,X(623),Y(129),'side');trim(F,X(735),Y(129),'buzz');txt(F,'side',2.4,X(645),Y(145),W,1);txt(F,'tone',2.4,X(645),Y(161),W,1);txt(F,'buzzer',2.4,X(757),Y(145),W,1);txt(F,'volume',2.4,X(757),Y(161),W,1);txt(F,'PS 19 beltpack',2.5,X(538),Y(157))}
  if(id=='ps19a'){const X=x=>(x-333.5)*.2148,Y=y=>(237.5-y)*.2148;knob(F,X(200),Y(234),6.5,'pgmvol',3.95,true);knob(F,X(276),Y(234),6.5,'vol',3.95,true);txt(F,'pgm',2.5,X(202),Y(188));txt(F,'volume',2.5,X(279),Y(188));lamp(F,X(361),Y(193),15,2.2,'talkled','g','talk');lamp(F,X(455),Y(193),15,2.2,'callled','r','call');push(F,X(361),Y(234),15.6,7.9,'TALK','talk',1);push(F,X(459),Y(234),15.4,7.7,'CALL','call');txt(F,'PS 19 A beltpack',2.4,X(228),Y(289));H.put(F,logo(11,4.4),X(329),Y(286),.04);txt(F,'pro series',2.4,X(409),Y(289))}
  if(id=='ps29'){const X=x=>(x-664)*.206,Y=y=>(771.5-y)*.206;f.add(H.plate(H.rr(73.7,26.6,1.8),.5,k.mat('#2f86dd',{roughness:.5,emissive:'#0c3a6b'}),.1));{const p=H.ccw([[X(693),13.3],[X(640),-13.3],...H.rr(73.7,26.6,1.8).filter(q=>q[0]<-30)].sort((a,b)=>Math.atan2(a[1],a[0]+16)-Math.atan2(b[1],b[0]+16)));H.put(f,H.plate(p,.12,k.mat('#050606',{roughness:.55}),.03),0,0,.5)}
   const G=H.group(F,0,0,.08);for(const [s,x,l,r] of [['a',540,508,552],['b',791,820,776]]){push(G,X(x),Y(736),16.4,8.2,'TALK','talk'+s,1);push(G,X(x),Y(807),16.4,8.2,'CALL','call'+s);lamp(G,X(l),Y(772),2.9,2.9,'talkled'+s,'g','talk');lamp(G,X(r),Y(772),9.9,1.9,'callled'+s,'r','call')}
   knob(G,X(622),Y(756),6.4,'vola',4.0);knob(G,X(708),Y(789),6.4,'volb',4.0);txt(G,'A',2.9,X(661),Y(724));txt(G,'B',2.9,X(663),Y(823));txt(G,'PS 29',3.2,X(718),Y(724));H.put(G,logo(11.4,4.5),X(612),Y(820),.04);
   const S=H.face(root,'front',-w/2,0,0);[['sidea',34.5],['sideb',51],['buzz',69]].forEach(([p,d])=>trim(S,(L/2-d),-9.8,p,1.3))}
  const B=H.face(root,'right',0,0,-L/2-.35);
  if(id=='ps19'){xlr(B,-28.9,.6,'lineout',3,1);xlr(B,0,.6,'linein',3,0);xlr(B,29.3,.6,'hs',4,1)}
  if(id=='ps19a'){xlr(B,-29,.5,'pgm',3,0);xlr(B,.4,.5,'line',3,0);xlr(B,29.3,.5,'hs',4,1)}
  if(id=='ps29'){xlr(B,-28.8,-.5,'linea',3,0);xlr(B,.2,-.5,'lineb',3,0);xlr(B,29.4,-.5,'hs',4,1);for(const x of [-28.8,.2])H.put(B,logo(7,3,'#5b6062'),x,12,2.65)}
  /* steel belt clip: side profile from the PS 29 guide */
  {const y0=-h/2,z=d=>L/2-d,p=[[y0,35],[y0-.3,27],[y0-3,21.5],[y0-7.5,20.6],[y0-11.4,24],[y0-12.2,29],[y0-9,46],[y0-4,64],[y0-1.2,77],[y0-1.7,85],[y0-3.6,93]],a=H.curve(p.map(([y,d])=>[0,y,z(d)]),60),v=[],t=.55,x=25;const nn=a.map((q,i)=>{const b=a[Math.max(0,i-1)],c=a[Math.min(a.length-1,i+1)],dy=c[1]-b[1],dz=c[2]-b[2],l=Math.hypot(dy,dz);return [q[1]-dz/l*t,q[2]+dy/l*t,q[1]+dz/l*t,q[2]-dy/l*t]});const Q=(A,B,C,D)=>v.push(...A,...B,...C,...A,...C,...D);for(let i=0;i<nn.length-1;i++){const [a1,b1,c1,d1]=nn[i],[a2,b2,c2,d2]=nn[i+1];Q([-x,a1,b1],[x,a1,b1],[x,a2,b2],[-x,a2,b2]);Q([-x,c1,d1],[-x,c2,d2],[x,c2,d2],[x,c1,d1]);for(const s of [-1,1])Q([s*x,a1,b1],[s*x,a2,b2],[s*x,c2,d2],[s*x,c1,d1])}const g=H.group(root);g.add(H.tris(v,k.mat('#0a0b0c',{metalness:.5,roughness:.45})));k.part('clip',g,{zoom:12,n:[0,-1,.2]})}
  const U=H.face(root,'bottom',0,-h/2,0);
 }else{
  const w=78,h=38,L=80,cs=()=>k.mat('#08090a',{roughness:.6}),c=H.group(root),o=H.rr(w,h,3.2,0,0,7),bev=o.map(([x,y])=>[x*(1-.012*(y<0?1:0)),y]);
  c.add(H.loft([[-L/2,H.inset(bev,.8)],[-L/2+1,bev],[L/2-9.2,bev]],cs())[0]);c.add(H.loft([[L/2-9.4,H.inset(bev,.5)],[L/2-8.8,H.inset(bev,.5)]],k.mat('#000000'))[0]);
  const inn=H.rr(w-4.6,h-4.6,2.4,0,0,7);c.add(H.loft([[L/2-9,bev],[L/2-1,bev],[L/2,H.inset(bev,.9)],[L/2,H.inset(bev,1.7)],[L/2-2.2,inn]],cs(),{front:false})[0]);k.part('case',c,{zoom:12,n:[0,1,0]});
  const f=H.group(root,0,0,L/2-2.4);f.add(H.plate(inn,.4,k.mat('#0a0b0c',{roughness:.7}),.05));const F=H.group(f,0,0,.41),X=x=>(x-179)*.224,Y=y=>(1432-y)*.224,gr='#b9bdbe';
  knob(F,X(72),Y(1427),5.9,'vol',3.95);txt(F,'Volume',2.7,X(70),Y(1374),gr);lamp(F,X(177),Y(1389),15.6,2.2,'talkled','g','talk');lamp(F,X(281),Y(1389),15.6,2.2,'callled','r','call');push(F,X(177),Y(1427),15.4,8,'TALK','talk',1);{const g=H.group(F,X(281),Y(1427),0),b=H.group(g);b.add(H.box(15.4,7.8,2,.5,k.mat('#0d0e0f',{roughness:.4}),.3));H.put(b,H.text('CALL',3.5,W,{w:500}),0,0,2.02);k.part('call',g,{press:.06,zoom:4.2,n:[0,0,1]})}txt(F,'BS 17 Basic Series Beltpack',2.7,X(123),Y(1489),gr);H.put(F,logo(16.6,7.2,gr),X(281),Y(1478),.04);
  H.put(H.face(root,'top',0,h/2,0),logo(34,15,'#2a2d2f'),0,-2,.03);
  const B=H.face(root,'right',0,0,-L/2);{const Bx=x=>(x-1068)*.223,By=y=>(1433-y)*.223;xlr(B,Bx(964),By(1431),'lineout',3,1,10.7,'#0d0f10');xlr(B,Bx(1066),By(1431),'linein',3,0,10.7,'#0d0f10');xlr(B,Bx(1171),By(1431),'hs',4,1,10.7,'#0d0f10');for(const [x,y] of [[914,1387],[1021,1387],[1127,1387],[1007,1477],[1111,1477],[1216,1477]])H.put(B,phil(2.5),Bx(x),By(y),.05)}
  /* underside: grey clip, three holes */
  const U=H.face(root,'bottom',0,-h/2,0),z=y=>L/2-(y-1357)*.285,X2=x=>(x-582)*.285;const gy=()=>k.mat('#3d434a',{roughness:.55});
  {const g=H.group(U);const s=(y,a,b,t0,t1)=>[z(y),a,b,t0,t1],R=[s(1392,499,663,0,5.6),s(1396,499,663,0,6.8),s(1418,500,662,0,7.6),s(1436,502,661,0,7.9),s(1448,504,660,2.4,7.7),s(1500,509,655,2.8,7.0),s(1555,516,648,2.4,6),s(1590,524,641,1.2,4.6),s(1600,532,634,.8,3.4)],v=[];const Q=(A,B2,C,D)=>v.push(...A,...B2,...C,...A,...C,...D);const pt=(r,i)=>{const [Z,a,b,t0,t1]=R[r],xa=X2(a),xb=X2(b),e=1.6;const l=[[xa,Z,t0],[xb,Z,t0],[xb,Z,t1-e],[xb-e,Z,t1],[xa+e,Z,t1],[xa,Z,t1-e]];return l[i%6]};for(let r=0;r<R.length-1;r++)for(let i=0;i<6;i++)Q(pt(r,i),pt(r,i+1),pt(r+1,i+1),pt(r+1,i));for(const r of [0,R.length-1])for(let i=1;i<5;i++)v.push(...pt(r,0),...pt(r,i),...pt(r,i+1));
   const Z=v.slice();for(let i=0;i<Z.length;i+=3){Z[i+1]=Z[i+1]}g.add(H.tris(Z,gy()));for(const x of [530,635]){H.put(g,H.cyl(3.6,.12,'#050606'),X2(x),z(1411),7.35);H.put(g,phil(2.4),X2(x),z(1411),7.4)}k.part('clip',g,{zoom:9,n:[0,0,1]})}
  {const g=H.box(10.5,25.6,.7,1,k.mat('#23272b',{roughness:.7}),.2);H.put(U,g,X2(477),z(1461),0)}
  [['buzz',1420],['side',1461],['mic',1501]].forEach(([p,y])=>trim(U,X2(677),z(y),p,1.3));
 }
 return root}
