/* Insta360 EVO, 3D model. Published size: 98.4 x 49 x 26.27 mm open, 50.3 x 49 x 52.54 mm folded.
   Places are measured in Insta360's product photos of all sides and in the drawings of the online manual.
   All numbers are millimetres. Each half is built in its own space: u = 0 at the outer end, 48.7 at the hinge; y up; z = 0 the flat back, + is the lens side. */
const EV={door:{open:'Open it (180° 3D)',close:'Fold it (360°)',set(){}}};
EV.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.62,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#17181a',{shadowSide:T.DoubleSide}),PLATE=mk('#1d1e20',{roughness:.42,metalness:.45}),EDGE=mk('#0f1011'),PIT=mk('#030303',{roughness:1}),SEAM=mk('#050506',{roughness:1}),KEY=mk('#1b1c1e',{roughness:.5}),METAL=mk('#7d8186',{metalness:.85,roughness:.3}),INK='#7f8489',LINE=mk('#6d7277'),RUB=mk('#111213',{roughness:.9});
 const W=48.7,H=49,ZB=18.5,ZF=22.4,A=2.73,ZC=2.13,G=.5;
 const surf=(pos,idx,m,fl)=>{let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setIndex(idx);if(fl)g=g.toNonIndexed();g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,fl)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,fl)};
 const line=(p,r=.08,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),!!closed,'catmullrom',.02),Math.max(24,p.length*3),r,5,!!closed),m);
 const rr=(w,h,r,x=0,y=0,n=8)=>{const o=[];r=Math.max(r,.01);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const circ=(r,x=0,y=0,n=72)=>[...Array(n)].map((_,i)=>[x+r*Math.cos(i*2*PI/n),y+r*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ShapeGeometry(s,24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,z);g.computeVertexNormals();return k.mesh(g,m)};
 const wall=(p,z0,z1,m)=>grid([z0,z1].map(z=>[...p,p[0]].map(q=>[q[0],q[1],z])),m);
 const pill=(w,h,r,z0,z1,m)=>{const o=new T.Group;o.add(wall(rr(w,h,r),z0,z1-.15,m),grid([[z1-.15,0],[z1,.15]].map(([z,i])=>{const p=rr(w-2*i,h-2*i,r-i);return [...p,p[0]].map(q=>[...q,z])}),m),flat(rr(w-.3,h-.3,r-.15),m,z1));return o};
 const lathe=(p,m,n=96)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 const text=(t,h,c=INK)=>k.text(t,{h,color:c});
 /* fine diagonal pattern on the back */
 const wv=document.createElement('canvas');wv.width=wv.height=64;{const c=wv.getContext('2d');c.fillStyle='#0b0c0d';c.fillRect(0,0,64,64);c.strokeStyle='#26282b';c.lineWidth=5;for(let i=-64;i<128;i+=16){c.beginPath();c.moveTo(i-8,-8);c.lineTo(i+72,72);c.stroke()}c.strokeStyle='#0b0c0d';c.lineWidth=2;for(let i=0;i<64;i+=8){c.beginPath();c.moveTo(0,i);c.lineTo(64,i);c.stroke()}}
 const wt=new T.CanvasTexture(wv);wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.encoding=T.sRGBEncoding;wt.anisotropy=16;const MESH=new T.MeshStandardMaterial({map:wt,roughness:.8,side:T.DoubleSide});
 /* icons, drawn as lines: size about 2 mm */
 const icon=(ps)=>{const g=new T.Group;for(const p of ps)g.add(line(p.map(q=>[...q,0]),.07,LINE,p.closed));return g},cl=p=>{p.closed=1;return p};

 /* s = -1: half with the buttons (left from the front). s = 1: the other half */
 const half=s=>{
  const h=new T.Group,X=u=>s*(G+W-u),Q=p=>p.map(([u,y])=>[X(u),y]),notchY=[7.5,41.6],nx=X(W-6.3),ix=X(W),nz=6.6;
  const base=i=>rr(W-2*i,H-2*i,1.2-Math.min(i,1),s*(G+W/2),H/2),inner=q=>Math.abs(q[0]-ix)<1.35&&q[1]>notchY[0]&&q[1]<notchY[1];
  /* side walls without the hinge side */
  const segs=(p,z0,z1,i0,i1,m)=>{const a=base(i0),b=base(i1),n=a.length,o=new T.Group;let run=[];const flush=()=>{if(run.length>1)o.add(grid([run.map(i=>[...a[i],z0]),run.map(i=>[...b[i],z1])],m));run=[]};for(let i=0;i<=n;i++){const c=i%n,e=(i+n-1)%n,isIn=run.length&&Math.abs(a[c][0]-ix)<.02+i0&&Math.abs(a[e][0]-ix)<.02+i0&&Math.abs(a[c][1]-a[e][1])>5;if(isIn)flush();run.push(c)}flush();return o};
  h.add(segs(0,1.35,ZB,0,0,BODY),segs(0,0,1.35,1.3,0,EDGE));
  /* hinge side: face and back edge with the opening for the hinge */
  {const y0=1.2,y1=H-1.2,[a,b]=notchY,p=[[1.35,y0],[ZB,y0],[ZB,y1],[1.35,y1],[1.35,b],[nz,b],[nz,a],[1.35,a]],g=flat(p,BODY,0);g.rotation.y=-PI/2;put(h,g,ix,0,0);
   for(const [c,d] of [[y0+.1,a],[b,y1-.1]])h.add(grid([[[ix,c,1.35],[ix,d,1.35]],[[ix+s*1.3,c,0],[ix+s*1.3,d,0]]],EDGE));
   /* walls of the opening */
   h.add(grid([[[nx,a,0],[nx,b,0]],[[nx,a,nz],[nx,b,nz]],[[ix,a,nz],[ix,b,nz]]],PIT,1));for(const y of [a,b])h.add(grid([[[nx,y,0],[ix,y,0]],[[nx,y,nz],[ix,y,nz]]],PIT))}
  /* back */
  {const bx=ix+s*1.3;
   const x0=X(1.3),y0=1.3,y1=H-1.3;h.add(flat([[x0,y0],[bx,y0],[bx,notchY[0]],[nx,notchY[0]],[nx,notchY[1]],[bx,notchY[1]],[bx,y1],[x0,y1]],EDGE,0));
   const mx=X(2.9),mi=ix+s*2.9,mn=X(W-7.4);const m=flat([[mx,2.9],[mi,2.9],[mi,6.3],[mn,6.3],[mn,42.8],[mi,42.8],[mi,H-2.9],[mx,H-2.9]],MESH,-.05),a=m.geometry.attributes;for(let i=0;i<a.position.count;i++)a.uv.setXY(i,a.position.getX(i)/2.4,a.position.getY(i)/2.4);h.add(m);
   for(const [u,y] of [[3.9,45],[3.9,4],[40.4,40.2],[40.4,9]]){const g=new T.Group;g.rotation.y=PI;put(h,g,X(u),y,-.06);g.add(flat(circ(1),EDGE,.02),flat(circ(.62),PIT,.05))}
   h.add(flat(rr(1,10.7,.2,X(1.25),37.2),PIT,-.1))}
  h.add(line(base(-.02).map(p=>[...p,2.9]),.06,SEAM,1));
  /* front: four sloping faces around a flat top */
  const u0=2.6,u1=31.2,v0=17.8,v1=47.1,B=base(0),top=B.map(([x,y],i)=>{const u=W-(s*x-G);return [X(u>W/2?u1:u0),y>H/2?v1:v0]});
  h.add(grid([B.map(p=>[...p,ZB]),top.map(p=>[...p,ZF])].map(r=>[...r,r[0]]),BODY,1),flat(Q([[u0,v0],[u1,v0],[u1,v1],[u0,v1]]),BODY,ZF));
  /* lens plate with fine rings */
  const P=[16.65,32.25],plate=rr(28,28.2,.9,X(16.6),32.25);h.add(flat(plate,PLATE,ZF+.05),line(plate.map(p=>[...p,ZF+.05]),.09,SEAM,1));
  for(let r=10.4;r<14;r+=.62)h.add(line(circ(r,X(P[0]),P[1],60).map(p=>[...p,ZF+.05]),.025,mk('#2a2c2f'),1));
  {const o=new T.Group;put(h,o,X(P[0]),P[1],ZF);o.add(lathe([[9.6,0],[9.6,.9],[9.35,1.15],[8.2,1.15]],mk('#0c0d0e',{roughness:.35})),lathe([[8.1,1.1],[6.4,.1],[4.9,-.6]],mk('#141518',{roughness:.35,metalness:.4})),lathe([[4.9,-.6],[4.6,-1.4],[2.9,-1.9]],mk('#141518',{roughness:.3})),lathe([[2.9,-1.9],[2,-1.3],[0,-1]],mk('#0a0d16',{roughness:.05,metalness:.4})));
   const D=[];for(let i=0;i<=16;i++){const r=8.15*(1-i/16);D.push([r,1.1+2.5*(1-(r/8.15)**2)*1.0])}o.add(lathe(D,mk('#5f7390',{transparent:true,opacity:.1,roughness:.03,metalness:.2,depthWrite:false})));k.part('lens',o,{n:[s*-.1,.1,1],at:[0,0,2],zoom:3.2})}
  /* status light at the corner of the plate */
  {const o=new T.Group;put(h,o,X(31.4),17.25,ZF-.02);const g=pill(3,.95,.45,-.3,.16,mk('#cfd3d4',{roughness:.35,emissive:'#3f4344',emissiveIntensity:.35}));g.rotation.z=s*PI/4;o.add(g);o.rotation.set(.12,-s*.12,0);k.part('status-light',o,{n:[-s*.1,-.1,1],at:[0,0,0],zoom:2.2})}
  /* microphone */
  {const o=new T.Group,yy=15.5,z=ZB+(ZF-ZB)*(yy/v0);o.rotation.x=Math.atan2(ZF-ZB,v0);put(h,o,X(4),yy,z);o.add(flat(circ(.95),mk('#17181a'),.03),flat(circ(.5),PIT,.06));k.part('microphone',o,{n:[-s*.1,-.1,1],at:[0,0,0],zoom:2.2})}
  /* printed name */
  {const t=text(s<0?'Insta360 EVO':'3D VR',s<0?2.5:2.1),yy=4.2,g=new T.Group;g.rotation.x=Math.atan2(ZF-ZB,v0);put(h,g,X(s<0?12.8:6.4),yy,ZB+(ZF-ZB)*(yy/v0)+.08);g.add(t)}
  /* pads and slot on the hinge side */
  {const g=new T.Group;g.rotation.y=-s*PI/2;put(h,g,ix,0,0);for(const y of [44.2,4.8]){g.add(flat(rr(11.8,4.4,.7,s*9.9,y),RUB,.05));for(let i=0;i<8;i++)g.add(line([[s*(4.6+i*1.2),y+1.9,.06],[s*(7.2+i*1.2),y-1.9,.06]],.05,SEAM))}g.add(flat(rr(11.2,.9,.1,s*11.3,47.4),PIT,.05));if(s<0){const t=text('FCC ID: 2AFSH-CINEVOXA',.9);t.rotation.z=PI/2;put(g,t,-9.2,17,.06)}}
  return h};
 /* a place on the top, the bottom or the outer end */
 const onTop=(h,s,u,z,o)=>{const f=new T.Group;f.rotation.x=-PI/2;put(h,f,s*(G+W-u),H,z);f.add(o);return f},onEnd=(h,s,z,y,o)=>{const f=new T.Group;f.rotation.y=s*PI/2;put(h,f,s*(G+W),y,z);f.add(o);return f};

 const L=half(-1),R=half(1),pl=new T.Group,pr=new T.Group;root.add(pl,pr);pl.position.set(-A,0,ZC);pr.position.set(A,0,ZC);L.position.set(A,0,-ZC);R.position.set(-A,0,-ZC);pl.add(L);pr.add(R);

 /* ---------------- top of the half with the buttons ---------------- */
 {const o=new T.Group;o.add(flat(circ(4.75),PIT,.03),(()=>{const g=new T.Group;g.add(wall(circ(4.4),-.2,.55,KEY),grid([[4.4,.55],[4.2,.7]].map(([r,z])=>{const c=circ(r);return [...c,c[0]].map(p=>[...p,z])}),KEY),flat(circ(4.2),KEY,.7));return g})());onTop(L,-1,14,9.9,o);k.part('round-button',o,{press:1,n:[.1,-.6,1],at:[0,0,.7],zoom:3})}
 {const o=new T.Group;o.add(flat(rr(12.6,5.5,2.74),PIT,.03),pill(12,4.9,2.44,-.2,.55,KEY));onTop(L,-1,32.5,9.9,o);k.part('mode-button',o,{press:1,n:[.1,-.6,1],at:[0,0,.5],zoom:3})}
 const lamp=()=>flat(circ(.42),mk('#c8cccd',{emissive:'#3f4344',emissiveIntensity:.4}),.05);
 {const o=new T.Group;o.add(lamp());const c=icon([cl(rr(1.7,1.3,.25,0,0,3)),circ(.38,0,0,16)]);c.rotation.z=PI;c.position.set(0,2.2,.05);o.add(c);onTop(L,-1,23,8.4,o);k.part('photo-light',o,{n:[.1,-.6,1],at:[0,0,0],zoom:1.9})}
 {const o=new T.Group;o.add(lamp());const c=icon([cl(rr(1.4,1.1,.15,-.2,-.1,3)),cl([[.55,-.1],[1,.25],[1,-.45]]),cl(circ(.27,-.5,.7,12)),cl(circ(.27,.1,.7,12))]);c.rotation.z=PI;c.position.set(0,-2.1,.05);o.add(c);onTop(L,-1,23,11.5,o);k.part('video-light',o,{n:[.1,-.6,1],at:[0,0,0],zoom:1.9})}
 const rel=()=>{const o=new T.Group;o.add(flat(rr(2.7,5.6,1.34),PIT,.03),pill(2.3,5.2,1.13,-.2,.5,KEY));return o};
 {const o=rel();onTop(L,-1,42.4,9.9,o);k.part('release',o,{press:1,n:[.1,-.6,1],at:[0,0,.4],zoom:2.6})}
 {const o=rel();onEnd(R,1,6.8,37.9,o);k.part('release',o,{press:1,n:[.2,.15,1],at:[0,0,.4],zoom:2.6})}
 /* latch: slides in a shallow recess */
 const latch=(dir)=>{const o=new T.Group;o.add(flat(rr(7.8,6,.7),PIT,.03),flat(rr(7.5,5.7,.6),EDGE,.06));const r=pill(1.6,5.6,.7,-.1,1.15,KEY);r.position.x=-dir*3;o.add(r);const g=new T.Group;g.position.set(0,4.4,.05);g.add(flat([[-dir*2.9,-.5],[dir*2.9,-.5],[dir*1.2,.35],[dir*1.2,0],[-dir*2.9,0]],mk('#6d7277'),0));const t=text('LOCK',1.1);t.position.set(-dir*.9,.95,0);g.add(t);o.add(g);return o};
 {const o=latch(-1);onEnd(L,-1,7.4,38.1,o);/* arrow points to the back */k.part('latch',o,{n:[-.2,.2,1],at:[0,0,.6],zoom:3})}
 {const o=new T.Group,q=latch(1);q.rotation.z=PI;o.add(q);onTop(R,1,39.7,9.9,o);k.part('latch',o,{n:[.1,-.6,1],at:[0,0,.6],zoom:3})}
 /* ports on the outer end */
 {const o=new T.Group;o.add(flat([[-1.45,3.85],[.6,3.85],[1.45,2.9],[1.45,-2.9],[.6,-3.85],[-1.45,-3.85]],METAL,.04,[[[-1,3.4],[.45,3.4],[1,2.7],[1,-2.7],[.45,-3.4],[-1,-3.4]].reverse()]),flat([[-1,3.4],[.45,3.4],[1,2.7],[1,-2.7],[.45,-3.4],[-1,-3.4]],PIT,.02),flat(rr(.45,4.6,.1,-.15,0),mk('#2c2e31'),.05));onEnd(L,-1,4.5,14.9,o);k.part('usb-port',o,{n:[-.15,.1,1],at:[0,0,0],zoom:2.6})}
 {const o=new T.Group;o.add(flat(rr(1.9,11.5,.2),PIT,.05),flat([...Array(17)].map((_,i)=>{const a=-PI/2+i/16*PI;return [.9+2.4*Math.cos(a),4.6*Math.sin(a)]}),mk('#0d0e0f'),.04),flat(rr(.95,10.2,.1,-.1,0),mk('#25272a'),.09));const c=icon([cl([[-1,.8],[.5,.8],[1,.35],[1,-.8],[-1,-.8]]),[[-.6,.7],[-.6,.3]],[[-.2,.7],[-.2,.3]]]);c.rotation.z=PI/2;c.position.set(5.1,.3,.05);o.add(c);onEnd(L,-1,8.3,14.75,o);k.part('microsd-slot',o,{n:[-.15,.1,1],at:[0,0,0],zoom:3})}
 /* ---------------- underside ---------------- */
 for(const [h,s] of [[L,-1],[R,1]]){const f=new T.Group;f.rotation.x=PI/2;put(h,f,0,0,0);const X=u=>s*(G+W-u);for(let r=0;r<7;r++)for(let c=0;c<16;c++){const u=3.6+c*2.84,z=4.5+r*2;if(s<0&&(Math.hypot(u-26.3,z-10.4)<4||r==1&&(c==1||c==2)||r==2&&c==1))continue;f.add(flat(rr(1.95,.85,.42,X(u),z,3),PIT,.03))}
  if(s<0){const o=new T.Group;put(f,o,X(26.3),10.4,0);o.add(k.ring(3.45,2.95,.12,METAL),flat(circ(2.95),PIT,.05));for(let i=0;i<4;i++)o.add(k.ring(2.95-i*.12,2.8-i*.12,.04,METAL));k.part('tripod-mount',o,{n:[.1,-.2,1],at:[0,0,0],zoom:3});
   const r=new T.Group;put(f,r,X(6.44),8.5,0);r.add(flat(circ(1.1),mk('#1b1c1e'),.02),flat(circ(.42),PIT,.05));const t=text('RESET',.95);t.position.set(1.5,-2,.05);r.add(t);k.part('reset-hole',r,{n:[.1,-.2,1],at:[0,0,0],zoom:2})}}
 /* ---------------- hinge ---------------- */
 {const o=new T.Group,bar=[...Array(13)].map((_,i)=>{const a=PI/2+i/12*PI;return [-A+3.05*Math.cos(a),ZC+.45+3.05*Math.sin(a)]}).concat([...Array(13)].map((_,i)=>{const a=-PI/2+i/12*PI;return [A+3.05*Math.cos(a),ZC+.45+3.05*Math.sin(a)]})),g=new T.Group;g.rotation.x=PI/2;g.position.y=40;g.add(wall(bar,0,31.6,KEY),flat(bar,KEY,0),flat(bar,KEY,31.6));o.add(g);o.add(line([[-2.2,9.2,-.42],[-2.2,39.2,-.42]],.06),line([[2.2,9.2,-.42],[2.2,39.2,-.42]],.06));for(const x of [-A,A])for(const y of [7.4,40]){const c=k.cyl(1.3,1.7,METAL);c.rotation.x=-PI/2;put(o,c,x,y,ZC+.4)}root.add(o);k.part('hinge',o,{n:[.15,.1,-1],at:[0,24,-.5],zoom:4})}
 EV.door.set=q=>{pl.rotation.y=-PI/2*(1-q);pr.rotation.y=PI/2*(1-q)};EV.door.set(1);
};
