/* Insta360 Link, 3D model. Scale: 0.1 unit per mm.
   Official size: 63 x 35 x 45 mm (H x W x D). Outlines measured from the front, back, bottom and side drawings
   in the Quickstart Guide (pages 3 and 4); finish from the picture on the product page.
   Inside: x to the right seen from the front, y = height in mm above the bottom, z towards the viewer; middle of the base at x=z=0. */
const LK={door:{open:'Open the clip',close:'Close the clip',set(){}}};
LK.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-28,0);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}return surf(rows.flat(),idx,m)};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.2,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.6,...o});m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear();return m};
 const SHELL=mk('#34353a'),EDGE=mk('#2c2d31'),MOUNT=mk('#313237',{roughness:.5,metalness:.3}),RUB=mk('#1d1e20',{roughness:.85,metalness:0}),DARK=mk('#17181a'),HOLE='#050506',LINE='#17181a',GREEN=mk('#3fe35f',{emissive:'#3fe35f',emissiveIntensity:.8}),OFF=mk('#3a3b3f'),PIN=mk('#d9b45a',{metalness:.8,roughness:.3}),GLASS=k.mat('#070a10',{roughness:.08,metalness:.2,envMapIntensity:.9});
 const arc=(cx,cy,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 /* rounded rectangle, e = how far inside the outline */
 const rr=(a,b,r,e=0)=>{r=Math.max(.6,r-e);a-=e;b-=e;return [...arc(a-r,b-r,r,0,Q),...arc(r-a,b-r,r,Q,PI),...arc(r-a,r-b,r,PI,PI+Q),...arc(a-r,r-b,r,PI+Q,2*PI)]};
 const lathe=(p,m,n=64)=>{const g=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);g.rotateX(Q);const o=k.mesh(g,m);return o};
 const usb=(p,x,y,z)=>{const f=k.face(p,'right',x,y,z),g=new T.Group;f.add(g);g.add(k.rbox(9.4,3.6,.25,1.8,DARK,.1));put(g,k.frame(9,3.2,.45,.35,1.6,mk('#9a9da1',{metalness:.8,roughness:.3})),0,0,.05);put(g,k.rbox(8.3,2.5,.1,1.2,HOLE,0),0,0,.22);put(g,k.box(6.6,.7,.25,'#3a3c3f'),0,0,.25);return g};

 /* stack of outlines [[x,z]...] at heights y, with a cap at the start and at the end */
 const stack=(rows,m,cap=[1,1])=>{const g=new T.Group,area=p=>p.reduce((s,q,i)=>{const n=p[(i+1)%p.length];return s+q[0]*n[1]-n[0]*q[1]},0);rows=rows.map(([p,y])=>[area(p)>0?[...p].reverse():p,y]);const cl=([p,y])=>[...p,p[0]].map(([x,z])=>[x,y,z]);g.add(grid(rows.map(cl),m));cap.forEach((c,i)=>{if(!c)return;const [p,y]=rows[i?rows.length-1:0],s=k.mesh(new T.ShapeGeometry(k.shape(p.map(([x,z])=>[x,z]))),m);s.rotation.x=Q;s.position.y=y;g.add(s)});return g};
 const W=17.5,D=22.5,R=5.6,up=(n,a)=>Array.from({length:n+1},(_,i)=>a(i/n));
 /* bottom edge: rounded, about 4 mm */
 const rnd=(top,r=4)=>[...up(8,t=>[r*(1-Math.sin(t*Q)),r*(1-Math.cos(t*Q))]),[0,top]];

 /* ================= base ================= */
 const base=k.group(all,0,0,0),o=e=>rr(W,D,R,e);
 {const rows=[[0,8.3],[0,17],...up(6,t=>[.5*t*t,17+4.7*t])].map(([e,y])=>[o(e),y]);base.add(stack(rows,SHELL,[1,0]));
  const dome=[[1.7,23.15],...up(8,t=>[2+7*t,23.3+1.6*Math.sin(t*Q)])].map(([e,y])=>[o(e),y]);base.add(stack(dome,SHELL,[0,1]));
  const ring=m=>stack(up(5,t=>[o(.45+1.25*t*t),21.65+1.5*t]),m,[0,0]);const on=new T.Group,off=new T.Group;on.add(ring(GREEN));off.add(ring(OFF));base.add(on,off);k.extra('privacy',on,true);k.extra('privacy',off);k.part('indicator-light',on,{zoom:11,n:[.4,.5,1],at:[9,22.6,21.6]});k.part('indicator-light',off);
  /* lip in front */
  const F=16.6,lip=e=>[[e-W,F],...arc(R-W,D-R,R-e,PI,Q,8),...arc(W-R,D-R,R-e,Q,0,8),[W-e,F]];base.add(stack(rnd(8.4).map(([e,y])=>[lip(e),y]),SHELL));
  /* hinge block at the back */
  const kn=(e)=>[[-7.95,-13.6],[-7.95,e-D],[7.95,e-D],[7.95,-13.6]];base.add(stack([[kn(1.6),3.05],[kn(.4),4.4],[kn(0),5.6],[kn(0),8.4]],SHELL));
  const cav=k.face(base,'bottom',0,8.28,-1);cav.add(k.rbox(17,25,.03,1.5,DARK,0));
  /* touch key: we leave out the brand name that is printed on it */
  const f=k.face(base,'left',0,0,D),t=new T.Group;put(f,t,.05,12,0);t.add(k.rbox(13,2.5,.05,.6,EDGE,0));k.part('touch-key',t,{zoom:8,n:[0,0,1],at:[0,0,0]});
  const mc=new T.Group;f.add(mc);for(const s of [-1,1]){put(mc,k.ring(.75,.5,.05,LINE),s*9.65,11.55,0);put(mc,k.cyl(.5,.05,HOLE),s*9.65,11.55,0)}k.part('microphone',mc,{zoom:8,n:[0,0,1],at:[-9.65,11.55,0]});
  k.part('usb-c',usb(base,0,15.9,-D-.02),{zoom:7,n:[0,0,-1],at:[0,0,.3]})}

 /* ================= clip: turns around its hinge ================= */
 const PY=4.5,PZ=-17.46,hinge=k.group(all,0,PY,PZ);
 {const g=put(hinge,new T.Group,0,-PY,-PZ),E=15.95,leg=e=>[[W-e,E],...arc(W-R,R-D,R-e,0,-Q,8),[8.15,e-D],[8.15,-13.3],[-8.15,-13.3],[-8.15,e-D],...arc(R-W,R-D,R-e,-Q,-PI,8),[e-W,E]];
  g.add(stack(rnd(8).map(([e,y])=>[leg(e),y]),SHELL));
  put(g,k.box(26,6.2,.62,DARK),0,4.9,16.2);g.add(stack([[leg(.5),7.9],[leg(.5),8.27]],DARK));
  g.add(stack([[[[-8,-12],[8,-12],[8,14.4],[-8,14.4]],7.9],[[[-8,-12],[8,-12],[8,9.7],[-8,9.7]],11]],RUB));
  k.part('clip',g,{zoom:11,n:[-1,-.1,.4],at:[-17.5,4,2]});
  const b=k.face(g,'bottom',0,0,-.45),h=new T.Group;b.add(h);h.add(k.rbox(24,23.9,.65,5,RUB,.15));const m=mk('#8f9296',{metalness:.7,roughness:.35});put(h,k.ring(3.8,3.1,.1,m),0,0,.65);put(h,k.cyl(3.1,.04,HOLE),0,0,.65);for(let i=0;i<3;i++)put(h,k.ring(3.1,2.9,.02,'#5d6165'),0,0,.68+i*.03);
  k.part('screw-hole',h,{zoom:9,n:[0,-1,.1],at:[0,0,.7]})}

 /* ================= gimbal ================= */
 const Y=51.4,crisp=(p,m)=>{const g=new T.Group;for(let i=0;i<p.length-1;i++)g.add(lathe([p[i],p[i+1]],m));return g};
 {const a=new T.Group;all.add(a);const tb=crisp([[.001,24.6],[10.45,24.6],[10.45,31.9],[8.6,33.6],[.001,33.6]],SHELL);tb.rotation.x=-Q;a.add(tb);
  /* arm: round head at the back, slanting neck down to the turning part */
  put(a,crisp([[.001,-18.2],[8.7,-18.2]],EDGE),0,Y,0);put(a,crisp([[8.7,-18.25],[9.25,-18.2]],LINE),0,Y,0);put(a,crisp([[9.25,-18.2],[10.35,-16.9],[10.35,-9.6],[.001,-9.6]],SHELL),0,Y,0);
  const side=(pts,w,m)=>{const x=k.ext(k.shape(pts),2*w,m,.25),g=new T.Group;g.add(x);x.rotation.y=-Q;x.position.x=w;return g};
  /* measured on the side drawing: [z, y] */
  const nk=[[-10.3,25],[-17.5,41.9],[-18,46],[-9.6,46],[-9.5,41],...arc(-3.9,39.4,5.8,PI,1.5*PI,8),[6,33.55],[6,25]];a.add(side(nk.map(([z,y])=>[z,y]).reverse(),6,SHELL));
  const fr=[[6,41.5],[6.1,43],[6.6,44.6],[7.6,46.1],[9.1,47.4]],fl=[...fr,...fr.map(([x,y])=>[-x,y]).reverse()];const pl=k.ext(k.shape(fl),7.4,SHELL,.2);put(a,pl,0,0,-17.2);
  k.part('gimbal',a,{zoom:11,n:[.4,.1,-1],at:[0,42,-14]})}

 /* ================= camera with its two upper motors ================= */
 const outline=[[1878,103],[1845,78],[1800,55],[1755,43],[1708,40],[1665,43],[1615,55],[1580,75],[1555,100],[1538,130],[1531,180],[1531,235],[1540,275],[1560,320],[1590,350],[1640,370],[1690,377],[1750,375],[1800,360],[1845,335],[1878,307]].map(([a,b])=>[((a-1173)/1.547-260.3)*.0955-8,(675-b/1.547)*.0955-Y]);
 const body=()=>{const g=new T.Group,C=new T.CatmullRomCurve3(outline.map(([z,y])=>new T.Vector3(0,y,z))),P=C.getPoints(72).map(p=>[p.z,p.y]),zc=.2,yc=.1;
  const inner=([z,y])=>{const a=Math.abs(z-zc),b=Math.abs(y-yc),n=4,s=1/((a/7.4)**n+(b/5.9)**n)**(1/n);return [zc+(z-zc)*s,yc+(y-yc)*s]};
  const row=t=>{const x=-14.15+3.2*(1-Math.sqrt(1-t*t));return P.map(p=>{const q=inner(p);return [x,q[1]+(p[1]-q[1])*t,q[0]+(p[0]-q[0])*t]})};const cl=r=>[...r,r[0]],rows=up(12,t=>cl(row(Math.sin(t*Q))));rows.push(cl(P.map(([z,y])=>[8.05,y,z])));g.add(grid(rows.reverse(),SHELL));
  const cap=(f,x,m)=>{const s=k.mesh(new T.ShapeGeometry(k.shape(P.map(f))),m);s.rotation.y=Q;s.position.x=x;return s};g.add(cap(p=>{const q=inner(p);return [-q[0],q[1]]},-14.14,SHELL),cap(([z,y])=>[-z,y],8.04,DARK));
  /* window with the lens */
  const w=new T.Group,zf=10.72;put(g,w,-3.42,.05,zf);w.add(k.frame(18.65,12.3,.55,.5,3,mk('#55575c',{metalness:.3})));put(w,k.rbox(17.6,11.2,.12,2.5,DARK,0),0,0,.02);
  {const tx=canvas(640,400,(c,a,b)=>{c.fillStyle='#17181a';c.fillRect(0,0,a,b);for(let i=0;i<9;i++){c.strokeStyle=i%2?'#0c0d0e':'#303237';c.lineWidth=7;c.beginPath();c.arc(a/2,b/2,180+i*15,0,7);c.stroke()}});tx.encoding=T.sRGBEncoding;put(w,k.mesh(new T.PlaneGeometry(16.4,10.25),new T.MeshStandardMaterial({map:tx,roughness:.6})),0,0,.15)}
  put(w,k.ring(4.55,3.55,.35,mk('#232427',{metalness:.4,roughness:.35})),0,0,.13);put(w,lathe([[3.55,.45],[3.2,.1],[2.5,-.05],[2.4,-.05]],DARK),0,0,.13);put(w,lathe(up(12,t=>[2.5*(1-t)+.001,.12+.5*Math.sin(t*Q)]),GLASS),0,0,.1);k.part('lens',w,{zoom:8,n:[0,0,1],at:[0,0,.4]});
  /* two grooves on the back */
  for(const x of [-8.4,-10.6]){const q=P.filter(([z,y])=>z<-3&&Math.abs(y)<7.9).map(([z,y])=>{const r=Math.hypot(z,y);return [z*(1+.05/r),y*(1+.05/r)]});g.add(grid([-1,1].map(s=>q.map(([z,y])=>[x+s*.97,y,z])),EDGE))}return g};
 const head=(pitch,roll)=>{const h=new T.Group;put(all,h,0,Y,0);const r=new T.Group;h.add(r);r.rotation.z=roll;
  const m=new T.Group;r.add(m);m.add(crisp([[.001,-9.45],[10.1,-9.45],[10.3,-9.2],[10.3,-4.3],[9.3,-3.3],[.001,-3.3]],SHELL));
  /* link from the motor behind the camera to the one beside it */
  put(m,k.rbox(9.5,10.6,6,1.2,SHELL,.5),8.3,0,-9.2);put(m,k.rbox(5,10.6,9,.6,SHELL,.3),10.8,0,-7);
  const c=crisp([[.001,8.3],[9.85,8.3],[9.85,12.2],[8.75,13.35],[8.2,13.35]],SHELL);c.rotation.y=Q;put(m,c,0,0,8);const d=crisp([[8.2,13.3],[8.05,13.2],[.001,13.2]],EDGE);d.rotation.y=Q;put(m,d,0,0,8);k.part('gimbal',m);
  const b=body();b.rotation.x=pitch;put(r,b,0,0,8);return h};
 {const a=head(0,0),A=new T.Group;all.add(A);A.add(a);k.extra('privacy',A,true);k.extra('portrait',a,true);
  const p=head(0,Q),B=new T.Group;all.add(B);B.add(p);k.extra('privacy',B,true);k.extra('portrait',p);k.extra('privacy',head(Q,0))}
 LK.door.set=v=>{hinge.rotation.x=1.08*v}};
