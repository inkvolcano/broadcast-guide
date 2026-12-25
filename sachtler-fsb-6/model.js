/* Sachtler FSB 4, FSB 6, FSB 6 T, FSB 10 and FSB 10 T fluid heads. Sizes in mm, scaled by 1/14. x = rear, y = up, z = left-hand side; y 0 = top of the sideload camera plate, x and z 0 = pan axis.
   Built from the model of the FSB 8 (../sachtler-fsb-8/model.js, sizes from its data sheet): the side drawings of the FSB 4 (PDF p. 7), FSB 6 (p. 7) and FSB 8 lie on top of each other within 1 mm, apart from the parts below.
   FSB 4: smaller counterbalance knob with 5 steps, no battery. FSB 4 and 6: drag 0 to 3. FSB 10: 100 mm ball, measured in the drawings on PDF p. 8 and 9 (flange 50 mm radius, 178 mm high in the data). */
window.FSB6_BUILD=(k,id)=>{
 const F4=id=='f4',F10=/^f10/.test(id),DR=F10?5:3,NB=F4?5:10;
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,RED='#b3141d',PI=Math.PI,SI=m('#aab0b2',.3),tg=/t$/.test(id);
 const root=k.group(null,0,7.4,0);root.scale.setScalar(1/14);
 const AY=-61,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0),U=root.userData,r15=15*PI/180;
 const ccw=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y)))>0?q:q.slice().reverse();
 const hex=(p,r,x,y,z)=>{k.put(p,k.cyl(r,.4,m('#5c6265',.4)),x,y,z);k.put(p,k.cyl(r*.55,.3,m(R),{seg:6}),x,y,z+.35)};
 const slot=(p,r,h,x,y,z,a=0)=>{k.put(p,k.cyl(r,h,m('#8f9698',.35),{top:r-.6}),x,y,z);const s=k.box(r*2.1,1.5,.5,m(R));k.put(p,s,x,y,z+h);s.rotation.z=a};
 const pad=(p,x,y,l,w)=>k.put(p,k.rbox(l,w,1.1,Math.min(w/2-.1,4.6),m('#33383b',.9),.4),x,y,-.4);
 const scr=(p,x,y,r,h,plain)=>{k.put(p,k.cyl(r,h,SI,{top:r-.4}),x,y,0);if(!plain)for(let i=1;i<h-.8;i+=1.1)k.put(p,k.ring(r+.12,r-.3,.35,m('#6d7476',.4)),x,y,i)};
 /* brake lever: hub at 0, long end down, notches along both edges */
 const grip=(w)=>{const g=new T.Group,i=new T.Group,L=24.6,hw=y=>y>0?7.8*Math.sqrt(Math.max(0,1-(y/13.6)**2)):7.8-(7.8-3.6)*Math.min(1,-y/20);g.add(k.cyl(6.6,7,m(R)));
  const P=[...arc(0,6,6.7,0,PI,16),[-7.9,0],...arc(0,-21.6,3.6,PI+.1,PI*2-.1,10),[7.9,0]];k.put(i,k.plate(ccw(P),w,m(B),2.2),0,0,6);
  for(const s of [1,-1])for(let n=0;n<8;n++){const y=3-n*3.2,c=k.box(1.1,1.5,w-3,m('#070808'));k.put(i,c,s*(hw(y)-.12),y,6+w/2);c.rotation.z=s*-.2}
  k.put(i,k.cyl(3.9,.5,m(S,.4)),0,0,6+w);k.put(i,k.cyl(2,.2,m(R),{seg:6}),0,0,6.5+w);g.add(i);g.userData.i=i;return g};
 /* ---- camera top ---- */
 const pl=k.group(V,0,tg?3.2:0,0),top=k.face(pl,'top',0,0,0);
 if(!tg){
  /* top plate of the head */
  const c=k.group(V,0,0,0);
  for(const s of [1,-1]){const u=s,g=k.group(c,0,0,s*23.6);g.rotation.y=s>0?0:PI;const p=[[-54.3,-4.8],[-54.3,-15.6],[-53,-16.8],[-28.6,-16.8],[-26.4,-19.9],[69.6,-19.9],[69.6,-4.8],[39,-4.8],[20,-3.4],[-6,-3.4],[-21,-4.8]].map(([x,y])=>[x*u,y]);g.add(k.plate(ccw(p),18.4,m(A),1.6));
   const t=k.face(c,'top',0,-4.7,0);for(const x of [-34,44])hex(t,3.6,x,-s*35,0);if(s>0)for(const [x,r] of [[-48,2.4],[-43,3.4]])k.put(t,k.cyl(r,.2,m(R)),x,-(27+(-43-x)*2),.02);
   k.put(g,k.plate(ccw([[17,-19.9],[22,-15.6],[30,-11.6],[40,-10.7],[40,-19.9]].map(([x,y])=>[x*u,y])),.4,m('#141618',.8),.1),0,0,18.3)}
  k.put(c,k.box(122,4.6,48,m(B)),7.6,-16.8,0);k.part('head',c,{n:[0,0,1],at:[-38,-12,42],zoom:12});
  /* plate 139 x 41 */
  const b=k.group(pl,0,0,0),h=k.group(b,-59.6,0,0);h.rotation.y=PI/2;h.add(k.plate(ccw([[-20.5,0],[20.5,0],[23.4,-7.6],[23.4,-9.4],[20,-11],[-20,-11],[-23.4,-9.4],[-23.4,-7.6]]),136.6,m('#1f2225',.7),1));
  const t=k.group(top,0,0,.4);for(const [x,l] of [[-24.5,56],[44,54]]){k.put(t,k.box(l-8,8,.4,m(R)),x,0,-.2);for(const e of [1,-1])k.put(t,k.cyl(4,.4,m(R)),x+e*(l/2-4),0,-.2)}
  for(const s of [1,-1]){pad(t,-24.5,s*13,59,8);pad(t,44.2,s*13,59,8)}
  for(const s of [1,-1]){const u=s,f=k.face(b,s>0?'left':'right',0,-3.9,s*22);f.rotation.order='YXZ';f.rotation.x=-.36;for(let i=0;i<=24;i++){const x=(69.2-i*4.96)*u;k.put(f,k.box(.45,i%2?1.6:2.1,.12,m(W)),x,-2.6,.3);if(!(i%2))k.put(f,k.text(i*5,{h:3}),x,.9,.3)}if(s>0){const a=k.group(f,-57.6,-1,.3);a.add(k.plate([[-1.8,0],[.6,1.5],[.6,-1.5]],.2,m(W),0));k.put(a,k.box(2.4,.5,.2,m(W)),1.6,0,0);k.part('scale',f,{n:[0,0,1],at:[-30,0,1],zoom:10})}}
  k.part('plate',b,{n:[0,1,0],at:[56,0,-13],zoom:12});
  const g=k.group(top,-4.5,0,.5);k.put(g,k.rbox(27,9.2,.8,4.4,SI,.2),0,0,0);scr(g,-7,0,2.3,4.4,1);scr(g,6.9,0,3.2,5.2);k.part('screws',g,{n:[0,0,1],at:[7,0,5],zoom:7});
  /* parked screws under the front */
  const sp=k.group(V,0,-17,34);sp.rotation.x=PI/2;for(const x of [-47.8,-34.8])slot(sp,6.6,3.2,x,0,.3,.4);k.part('spare',sp,{n:[0,0,1],at:[-41,0,4],zoom:7,el:-.3});
  /* red wing screw and red safety lock */
  const w=k.group(V,9.9,-10.7,41),i=k.group(w,0,0,0);w.add(k.cyl(5,3,m(R)));k.put(i,k.cyl(8.3,7,m(RED,.5),{top:7.4}),0,0,2);k.put(i,k.rbox(21.6,7.2,13,3.4,m(RED,.5),1.4),0,0,5);for(let j=0;j<5;j++)for(const s of [1,-1])k.put(i,k.box(1,.8,10,m('#7d0e15')),(j-2)*3.4,s*3.5,12);k.part('clamp',i,{at:[0,0,18],zoom:7});U.cl=i;
  const l=k.group(V,55.6,-15.4,30);l.add(k.put(l,k.rbox(27.6,8.8,13.6,1.4,m(RED,.5),1),0,0,0));for(let j=0;j<4;j++)k.put(l,k.rbox(3,7,.8,1,m('#8b1017',.55),.2),-2.2+j*4.3,-.4,13.3);const f=k.face(l,'rear',13.8,-.4,6.8);for(let j=0;j<2;j++)k.put(f,k.box(2.4,6.6,.5,m('#8b1017',.55)),(j-.5)*5,0,0);k.part('safety',l,{n:[0,0,1],at:[3,0,14],zoom:7});U.sf=l}
 else{
  const x0=-71.2,L=148.8,x1=x0+L,H=28.5,px=4,pL=65,pw=41,b=k.group(top,0,0,0),mA=m(A);
  /* waisted sides, rolled out to the ends */
  k.put(b,k.plate(ccw([...arc(x1-3,H-3,3,0,PI/2,5),...arc(x0+4,H-4,4,PI/2,PI,6),...arc(x0+4,-H+4,4,PI,PI*1.5,6),...arc(x1-3,-H+3,3,PI*1.5,PI*2,5)]),12,mA,1.4),0,0,-17.4);
  const fl=px-pL/2-x0,rx=px+pL/2;k.put(b,k.rbox(fl,H*2,5.6,3,mA,1),x0+fl/2,0,-5.6);for(const s of [1,-1])k.put(b,k.rbox(L-fl,(H*2-pw)/2,5.6,1.2,mA,1),x0+fl+(L-fl)/2,s*(H+pw/2)/2,-5.6);
  k.put(b,k.box(x1-rx-1,pw-1,2.2,m(B)),(rx+x1)/2,0,-2.6);k.part('platform',b,{n:[0,0,1],at:[(rx+x1)/2,0,0],zoom:12});
  const cp=k.group(top,px,0,0);k.put(cp,k.rbox(pL-.8,pw-.8,2.4,1.6,m('#202326',.7),.3),0,0,-1.6);for(const s of [1,-1])pad(cp,0,s*14,pL-11,8);for(const [x,l] of [[-15,11],[13,14]])k.put(cp,k.rbox(l,7.4,.3,3.6,m(R),.05),x,0,.72);k.part('plate',cp,{n:[0,0,1],at:[4,14,1],zoom:9});
  const g=k.group(top,px,0,.8);scr(g,-26,0,2.3,3.6,1);scr(g,-15,0,3.1,6);scr(g,14,0,4.7,6.2);k.part('screws',g,{n:[0,0,1],at:[14,0,6],zoom:6});
  const q=k.group(top,x0+29.6,8.7,0);for(const x of [-5.8,5.8])slot(q,5.4,.8,x,0,0,.9);k.part('spare',q,{n:[0,0,1],at:[0,0,1],zoom:7});
  for(const s of [1,-1]){const u=s,f=k.face(pl,s>0?'left':'right',0,-13.6,s*(H+.06));for(let i=0;i<=6;i++){const x=(8.1-i*9.93)*u;k.put(f,k.text(i,{h:3.8}),x,.9,.08);k.put(f,k.box(.5,1.6,.12,m(W)),x,-2.3,.05);if(i<6)k.put(f,k.box(.4,1.5,.12,m(W)),x-4.96*u,-2.3,.05)}if(s>0)k.part('scale',f,{at:[-20,0,1],zoom:10})}
  /* neck under the balance plate, with its mark */
  const c=k.group(V,0,0,0);k.put(c,k.box(77,5.6,84,m(A)),12.9,-17.2,0);for(const s of [1,-1]){const f=k.face(c,s>0?'left':'right',8.1,-17,s*42.06);k.put(f,k.box(.5,6,.12,m(W)),0,0,0)}k.part('head',c,{n:[0,0,1],at:[30,-17,42],zoom:12});
  /* lock lever and safety button at the rear */
  const l=k.group(pl,62,-22.9,-2);{const a=k.rbox(56,23,18.6,5,m(RED,.5),2);a.rotation.x=-PI/2;k.put(l,k.box(20,18.6,22,m(RED,.5)),0,0,-6);k.put(l,k.rbox(16,18.6,30,3,m(RED,.5),1.4),19,0,-14);for(let i=0;i<14;i++){const f=k.box(.7,17.6,.7,m('#7d0e15'));k.put(l,f,12.2+i*1.05,0,16)}const r=k.face(l,'rear',27.2,0,1);for(let i=0;i<14;i++)k.put(r,k.box(.8,17.4,.5,m('#7d0e15')),-13+i*2,0,0)}
  k.part('tglever',l,{n:[.7,0,.7],at:[27,0,8],zoom:7});const s=k.group(pl,73.7,-33.6,-1),d=k.cyl(8,2.4,m(RED,.5));d.rotation.x=PI/2;s.add(d);const e=k.cyl(7.6,3,m(RED,.5),{top:3});e.rotation.x=-PI/2;s.add(e);k.part('safety',s,{n:[0,-1,0],at:[0,-2,0],zoom:6,el:-.2});U.sf=s;U.tg=l;
  /* clamp screw of the balance plate: the manual puts it on the other side */
  const w=k.group(V,F10?6:9.9,F10?-31:-17,F10?-46:-42);w.rotation.y=PI;const i=k.group(w,0,0,0);k.put(i,k.cyl(8.3,7,m(RED,.5),{top:7.4}),0,0,1);k.put(i,k.rbox(21.6,7.2,13,3.4,m(RED,.5),1.4),0,0,4);k.part('clamp',i,{at:[0,0,16],zoom:7});U.cl=i}
 /* ---- covers and pan bar mounts ---- */
 for(const s of [1,-1]){const u=s,c=k.group(V,0,0,s*32);c.rotation.y=s>0?0:PI;const yT=tg?-20:-19.9;
  c.add(k.plate(ccw([...arc(0,AY,38.6,-PI*1.1,-.02,50),[38.6,-51],[51.6,-46],[51.6,yT],[-25.8,yT],[-32,-38]].map(([x,y])=>[x*u,y])),13,m(A),2.4));
  const d=k.group(c,0,AY,13);d.add(k.cyl(24.2,1.4,m(B)));d.add(k.ring(23.6,22.6,1.7,m(W,.4)));k.put(d,k.cyl(22.6,.6,m('#0b0c0d',.25)),0,0,1);k.put(d,k.text('FSB '+(F4?4:F10?10:6),{h:5.4}),0,0,1.8);if(s>0)k.part('badge',d,{at:[0,-8,2],zoom:8});
  const h=k.group(c,36.7*u,-37.2,0);h.add(k.cyl(15.2,18,m(A)));const r=Q.rosette(14.3,0);r.add(k.ring(8.6,4.6,3,m(B)));r.add(k.ring(4.9,3.6,3.2,m(S,.4)));r.add(k.cyl(3.7,1.4,m(R)));k.put(h,r,0,0,17.4);k.part('mount',r,{zoom:7,az:s>0?.3:-.3})}
 const tb=grip(14);k.put(V,tb,-18.8,-34.2,44);tb.rotation.z=-.44;k.part('tiltbrake',tb,{at:[0,-14,21],zoom:7});
 /* pan bar on the right */
 {const g=k.group(V,36.7,-37.2,-52),c=k.group(g,0,0,0);c.rotation.y=PI;c.add(k.cyl(14.2,6,m(A)));k.put(c,k.rbox(26,24,20,6,m(A),2),0,4,5);const w=k.group(c,0,-3,25);w.add(k.cyl(7,7,m(B)));k.put(w,k.rbox(30,9,11,4,m(B),2),2,0,6);k.part('barclamp',w,{n:[0,0,1],at:[1,0,17],zoom:7});
  const b=k.group(g,0,0,0),z=-15;b.add(k.cable([[8,10,z],[30,13,z],[50,8,z],[66,-6,z],[150,-92,z]],8,m('#1a1c1e',.55)));const d=new T.Vector3(84,-86,0).normalize(),o=new T.Vector3(150,-92,z);const rod=(r,l,at,mt)=>{const h=k.cyl(r,l,mt);h.position.copy(o).addScaledVector(d,at);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(h)};rod(8,104,-2,m('#1a1c1e',.55));rod(12.5,16,98,m(B));rod(14,112,112,m('#3a3f42',.95));rod(12,4,223,m(B));k.part('bar',b,{n:[0,0,-1],at:[190,-133,z-8],zoom:18})}
 /* ---- middle: stays level ---- */
 const md=k.group(head,0,0,0);
 {const f=k.group(md,0,0,-32);f.add(k.plate(ccw([...arc(0,AY,39,0,PI,48),[-39,-72],[-34.8,-78],[-34.8,-100],[39,-100]]),50,m(A),1.4))}
 const td=k.group(md,0,AY,18.4);{td.add(k.cyl(40.7,5.6,m(B)));k.put(td,k.cyl(38,12,m(R)),0,0,5);for(let i=0;i<24;i++){const p=k.group(td,0,0,11);p.rotation.z=(i+.5)*r15;k.put(p,k.rbox(3,3.4,11.6,1.2,m(B),.4),39.2,0,-5.8)}
  for(const e of [0,PI])for(let n=0;n<=DR;n++){const a=e-n*r15,o=k.group(td,Math.cos(a)*40.75,Math.sin(a)*40.75,2.8);o.rotation.z=a;const f=k.group(o,0,0,0);f.rotation.y=PI/2;const q=k.text(n,{h:4});k.put(f,q,-.9,0,0);k.put(f,k.plate([[1.2,1.1],[1.2,-1.1],[2.8,0]],.25,m(W),0),0,0,0)}
  k.part('tiltdrag',td,{n:[1,0,0],at:[40,-8,9],zoom:7,az:.5})}
 for(const s of [1,-1]){const f=k.face(md,s>0?'rear':'front',s*39.1,AY,14);k.put(f,k.cyl(1.1,.2,m(W)),0,0,0)}
 /* counterbalance knob, 1 to 10; on the FSB 4 smaller, 1 to 5 */
 if(F4){const f=k.face(md,'rear',39.2,-87.6,-5),kn=k.group(f,0,0,0);kn.add(k.cyl(12.6,6,m(B),{top:12}));for(let n=1;n<=5;n++){const o=k.group(kn,0,0,3);o.rotation.z=PI/2+(1-n)*PI*.4;const t=k.group(o,12.42,0,0);t.rotation.y=PI/2;const x=k.text(n,{h:3.4});x.rotation.z=PI/2;k.put(t,x,0,0,.04)}
  k.put(kn,k.cyl(12,3,m(B),{top:10}),0,0,5.9);k.put(kn,k.plate(ccw(sm([[-4.6,0],[-5.4,6],[-7,9.6],[0,11.6],[7,9.6],[5.4,6],[4.6,0],[5.4,-6],[7,-9.6],[0,-11.6],[-7,-9.6],[-5.4,-6]],60)),10.6,m(B),2.4),0,0,5.8);
  k.part('balance',kn,{at:[0,5,16],zoom:7});k.put(f,k.cyl(1.1,.2,m(W)),0,16.6,.05);U.kn=kn}
 else{const f=k.face(md,'rear',39.2,-88,-5),kn=k.group(f,0,0,0);kn.add(k.cyl(18.9,5,m(B)));for(let n=1;n<=10;n++){const o=k.group(kn,0,0,2.5);o.rotation.z=PI/2+(1-n)*-PI/5*-1;const t=k.group(o,18.98,0,0);t.rotation.y=PI/2;const x=k.text(n,{h:3.6});x.rotation.z=PI/2;k.put(t,x,0,0,.04)}
  k.put(kn,k.cyl(18,3.4,m(B),{top:15.4}),0,0,4.8);k.put(kn,k.plate(ccw(sm([[-5.4,0],[-6.6,9],[-10.6,14.6],[-6,17.2],[0,18],[6,17.2],[10.6,14.6],[6.6,9],[5.4,0],[6.6,-9],[10.6,-14.6],[6,-17.2],[0,-18],[-6,-17.2],[-10.6,-14.6],[-6.6,-9]],80)),8.6,m(B),3),0,0,5.6);
  k.part('balance',kn,{at:[0,8,14],zoom:8});k.put(f,k.cyl(1.1,.2,m(W)),0,22.4,.05);U.kn=kn}
 /* ---- base: turns with the pan ---- */
 {const b=k.group(head,0,0,0);b.add(lathe([[0,-122.6],[42.6,-122.6],[41.2,-108],[40.2,-94.4],[34.8,-88],[33,-84],[0,-84]],m(A)));
  const p=ccw(sm([[2,-8],[34,-34],[46,-30],[53.4,-18],[53.4,12],[48,26],[34,36],[14,40],[0,38]].map(([x,z])=>[x,-z]),70));const o=k.plate(p,16.6,m(A),2.2);o.rotation.x=-PI/2;k.put(b,o,0,-118.6,0);const o2=k.plate(p.map(([x,y])=>[x*.86,y*.86]),6,m(A),2);o2.rotation.x=-PI/2;k.put(b,o2,0,-122.6,0);b.add(lathe([[0,-124.2],[30,-124.2],[30,-122.5],[0,-122.5]],m(R)));k.part('base',b,{n:[-.5,0,.8],at:[-26,-104,31],zoom:12});
  if(!F4){const w=k.group(head,-41.6,-109.6,0);const f=k.face(w,'front',0,0,0);f.rotation.x=0;f.add(k.rbox(22,8.2,1.4,1.4,m(G,.5),.3));k.put(f,k.box(5,1,.4,m(R)),0,0,1.4);k.part('battery',f,{at:[0,0,2],zoom:7})}
  if(F10){const h=k.group(head,0,-111,0);for(const a of [.12,.68]){const q=k.group(h,0,0,0);q.rotation.y=PI/2-a+PI*0;const e=k.group(q,42,0,0);e.rotation.y=PI/2;k.put(e,k.cyl(2.2,1.6,m(S,.4)),0,0,-.9);k.put(e,k.cyl(1.5,.3,m(R)),0,0,.6)}k.part('acc',h,{n:[.3,0,-1],at:[14,0,-40],zoom:8})}}
 {const f=k.face(head,'top',35,-101.9,20);f.add(k.ring(7.4,5.8,.8,m(R)));const l=k.cyl(5.8,.6,k.mat('#a6cf3f',{roughness:.15,emissive:'#3c5a08'}));f.add(l);k.put(f,k.ring(3.1,2.6,.12,m('#0c0d0e')),0,0,.6);k.put(f,k.cyl(1.8,.12,m('#eefad2',.1)),.3,.2,.62);U.l=l;U.dim=F4;k.part('bubble',f,{at:[0,0,1],zoom:5})}
 {const g=k.group(head,0,-118.6,41);const b=grip(13);g.add(b);U.pbk=b.userData.i;k.part('panbrake',b,{at:[0,-14,20],zoom:7})}
 /* ---- pan drag ring: stays with the ball while the head pans ---- */
 const pd=k.group(root,0,-124,0);{pd.add(lathe([[0,0],[42,0],[42,-10.6],[44.7,-11.4],[44.7,-15.9],[0,-15.9]],m(B)));for(let i=0;i<24;i++){const g=k.group(pd,0,-5.4,0);g.rotation.y=(i+.5)*r15;const f=k.group(g,41.4,0,0);f.rotation.y=PI/2;k.put(f,k.plate([[-1.6,-5.4],[1.6,-5.4],[1.9,5.3],[-1.9,5.3]],3.2,m(B),.7),0,0,0);const w=k.group(pd,0,-5.2,0);w.rotation.y=i*r15;const h=k.group(w,41.5,0,0);h.rotation.y=PI/2;k.put(h,k.rbox(8,9.4,.5,1.6,m(R),.1),0,0,.3)}
  for(const e of [0,PI])for(let n=0;n<=DR;n++){const g=k.group(pd,0,0,0);g.rotation.y=e-n*r15;const f=k.group(g,44.75,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:3.4}),0,-12.9+.4,.02);k.put(f,k.plate([[-1.2,-14],[0,-15.7],[1.2,-14]].reverse(),.25,m(W),0),0,0,.02)}
  k.part('pandrag',pd,{n:[-.5,0,.8],at:[-24,-8,38],zoom:8})}
 /* ---- ball, nut and threaded pin ---- */
 if(!F10){const g=k.group(root,0,0,0),q=[];for(let i=0;i<=14;i++){const y=-147.8-23.8*i/14;q.push([Math.sqrt(Math.max(0,37.5**2-(y+147.8)**2))*(i<3?.955+.015*i:1),y])}
  g.add(lathe([[0,-139.8],[41.6,-139.8],[41.6,-140.9],[44.7,-140.9],[44.7,-145.4],[42,-147.6],...q,[0,-171.6]],m(A)));
  for(let i=0;i<6;i++){const v=k.group(g,0,-147.8,0);v.rotation.y=i*PI/3;const w=k.mesh(new T.SphereGeometry(37.7,22,14,-.25,.5,PI/2+.04,.56),m('#060708',.9));w.material=w.material.clone();w.material.side=T.DoubleSide;v.add(w);w.rotation.y=PI;const n=k.group(g,0,-147.7,0);n.rotation.y=i*PI/3;const c=k.cyl(4,1.4,m('#8f9698',.35));c.rotation.x=PI/2;k.put(n,c,37,-.6,0)}
  for(const e of [0,PI]){const v=k.group(g,0,-143,0);v.rotation.y=e;const f=k.group(v,44.75,0,0);f.rotation.y=PI/2;f.add(k.cyl(1.1,.25,m(W)))}
  k.part('ball',g,{n:[-.5,0,.8],at:[-14,-166,28],zoom:10});
  const s=k.group(root,0,0,0);const nut=k.cyl(7.4,4,m(S,.4),{seg:6});nut.rotation.x=-PI/2;k.put(s,nut,0,-175.6,0);const th=[[0,-175],[4.5,-175],[4.5,-184.6],[5,-184.6]];for(let y=-185;y>-205;y-=1){th.push([5,y],[4.6,y-.5])}s.add(lathe([...th,[3.9,-205.2],[3.9,-208],[3.4,-208.3],[0,-208.3]],m('#a4abad',.3)));k.part('pin',s,{n:[0,0,1],at:[0,-194,5],zoom:7})}
 /* 100 mm ball of the FSB 10: wide flange, six ribs with cut-outs between them */
 else{const g=k.group(root,0,0,0),q=[],C=-149;for(let i=0;i<=14;i++){const y=C-26*i/14;q.push([Math.sqrt(2500-(y-C)**2),y])}
  g.add(lathe([[0,-139.8],[44.4,-139.8],[44.4,-141.2],[48.8,-141.2],[50,-142.4],[50,-149],...q,[0,-175]],m(A)));
  for(let i=0;i<6;i++){const v=k.group(g,0,C,0);v.rotation.y=i*PI/3;const w=k.mesh(new T.SphereGeometry(50.2,24,14,-.3,.6,PI/2+.17,.375),m('#060708',.9));w.material=w.material.clone();w.material.side=T.DoubleSide;v.add(w);w.rotation.y=PI}
  for(const e of [0,PI]){const v=k.group(g,0,-140.3,0);v.rotation.y=e;const f=k.face(v,'top',46.6,-.8,0);f.add(k.cyl(1.1,.25,m(W)))}
  k.part('ball',g,{n:[-.5,0,.8],at:[-18,-164,42],zoom:10});
  const s=k.group(root,0,0,0);s.add(lathe([[0,-174],[5.2,-174],[5.2,-219],[4.4,-220.4],[4.4,-223.4],[3.6,-224],[0,-224]],m('#a4abad',.3)));k.part('pin',s,{n:[0,0,1],at:[0,-200,5],zoom:7})}
 k.screens.push(s=>{const x=(s&&s.x)||{};up.rotation.z=(x.ang||0)*PI/180;head.rotation.y=-(x.pan||0)*PI/180;tb.userData.i.rotation.z=x.tb===0?-.6:0;U.pbk.rotation.z=x.pb===0?.7:0;td.rotation.z=(x.td||0)*r15;pd.rotation.y=(x.pd||0)*r15;U.kn.rotation.z=((x.bal||1)-1)*PI*2/NB;U.l.material.emissive.set(x.lit?'#7fd61a':'#3c5a08');U.l.material.emissiveIntensity=x.lit?1.6:F4?.12:.4;U.cl.rotation.z=(x.cl||0)*1.2;pl.position.x=(x.sl||0)*25;if(U.tg)U.tg.rotation.y=(x.tg||0)*.6});k.screens.at(-1)({});
};
