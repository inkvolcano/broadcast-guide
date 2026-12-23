/* Insta360 ONE RS, 3D model. Scale: 0.1 unit per mm. Measured from the straight-on drawings on the official page Product Introduction and from Insta360's own pictures.
   Official sizes: Core 37 x 35 x 27.4 mm, Battery Base 72.1 x 27.4 x 14 mm, 4K Boost Lens 35 x 35 x 32.6 mm, 360 Lens 35 x 35 x 43 mm, 1-Inch lens 35 x 38 x 43 mm.
   x to the right seen from the front, +z is the lens side. */
const ONE={RS:true,door:{open:'Open the lock cover',close:'Close the lock cover',set(){}}};
ONE.build=k=>{
 const RS=ONE.RS,NS=-1,T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const noise=canvas(64,64,(g,w)=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#777';g.fillRect(0,0,w,w);for(let i=0;i<700;i++){g.fillStyle=r()>.5?'#999':'#555';g.fillRect(r()*w,r()*w,1.6,1.6)}});noise.repeat.set(.2,.2);
 /* ONE RS: slanted ribs, 1.77 mm apart. ONE R: a fine grid of dots. The uv of the front is in mm. */
 const grain=RS?canvas(64,82,(g,w,h)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const t=(((x/w-y/h)%1)+1)%1,v=Math.round(255*(.5+.5*Math.cos(t*2*PI)));g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1)}}):canvas(32,32,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.fillStyle='#000';for(const [x,y] of [[8,8],[24,24]]){g.beginPath();g.arc(x,y,6,0,7);g.fill()}});
 RS?grain.repeat.set(1/1.77,1/2.27):grain.repeat.set(1/.9,1/.9);
 const tint=RS?canvas(64,82,(g,w,h)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const t=(((x/w-y/h)%1)+1)%1,v=Math.round(165+90*Math.pow(.5+.5*Math.cos(t*2*PI),.8));g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,1,1)}}):canvas(32,32,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.fillStyle='#7d7d7d';for(const [x,y] of [[8,8],[24,24]]){g.beginPath();g.arc(x,y,6,0,7);g.fill()}});tint.repeat.copy(grain.repeat);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.66,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.5,...o});m.color.convertSRGBToLinear();return m};
 const SHELL=mk(RS?'#262729':'#35373a',{bumpMap:noise,bumpScale:.012}),FACE=mk(RS?'#303133':'#2b2c2e',{map:tint,bumpMap:grain,bumpScale:RS?.035:.012,roughness:.62}),DARK=mk('#18191b'),SLAB=mk('#2c2d30',{roughness:.45,metalness:.3}),FRAME=mk('#1d1e20',{roughness:.35,metalness:.4}),PANEL=mk('#3b3c40',{roughness:.6}),RED=mk('#b3141b',{roughness:.5,metalness:.1}),BLACK=mk('#141516',{roughness:.6}),METAL=mk('#8d9194',{roughness:.35,metalness:.8}),GOLD=mk('#b08a3c',{roughness:.35,metalness:.8}),HOLE='#040405',LINE='#0b0c0d';
 const GLASS=k.mat('#060708',{roughness:.08,metalness:.1,envMapIntensity:.7}),LAMP=k.mat('#d3222b',{roughness:.4,emissive:'#d3222b',emissiveIntensity:.35});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||pos.flatMap(p=>[p[0],p[1]]),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,wrap,flip)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;flip?idx.push(a,a+n,a+1,a+1,a+n,a+n+1):idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}let uv;if(wrap){let l=0;const U=rows[0].map((p,i)=>l+=i?Math.hypot(p[0]-rows[0][i-1][0],p[1]-rows[0][i-1][1]):0);uv=rows.flatMap(r=>r.flatMap((p,i)=>[U[i],p[2]]))}return surf(rows.flat(),idx,m,uv)};
 const line=(pts,r=.09,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*3),r,5,!!closed),m);
 const arc=(cx,cy,r,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 const rr=(x0,y0,x1,y1,r)=>{const [a,b,c,d]=Array.isArray(r)?r:[r,r,r,r];return [...arc(x1-a,y1-a,a,0,Q),...arc(x0+b,y1-b,b,Q,PI),...arc(x0+c,y0+c,c,PI,PI+Q),...arc(x1-d,y0+d,d,PI+Q,2*PI)]};
 const rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b),lathe=(p,m,n=72)=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);l.rotateX(Q);return k.mesh(l,m)};
 const word=(s,w,h,c)=>{const t=k.text(s,{h,color:c});t.geometry.computeBoundingBox();const b=t.geometry.boundingBox;t.scale.x=w/(b.max.x-b.min.x);return t};
 /* rings of points at different heights: outlines [points, z], joined; the last one is filled */
 const loft=(o,m,fill=m)=>{const g=new T.Group,R=o.map(([p,z])=>[...p,p[0]].map(q=>[q[0],q[1],z]));g.add(grid(R,m,m==SHELL));if(fill){const [p,z]=o[o.length-1],c=k.mesh(new T.ShapeGeometry(k.shape(p)),fill);c.position.z=z;g.add(c)}return g};
 const on=(id,a,b)=>{const o=new T.Object3D;o.addEventListener('added',a);o.addEventListener('removed',b);k.extra(id,put(root,o))};

 const H0=RS?14:13,YB=-(H0+35)/2,YC=YB+H0+17.5; /* bottom of the battery, middle of the Core */
 const D=27.4,Z=D/2,CR=5.6;
 const core=k.group(root,-17.5,YC,0),base=k.group(root,0,YB,0),lens=k.group(root,1,YC,0);
 let flip=0,apart=0;const place=()=>{const g=apart?18:0,c=apart?8:0;core.position.x=flip?17.5+c:-17.5-c;core.rotation.y=flip?PI:0;lens.position.x=flip?-1-g:1+g;lens.rotation.z=flip?PI:0;base.position.y=YB-(apart?11:0)};
 on('apart',()=>{apart=1;place()},()=>{apart=0;place()});on('selfie',()=>{flip=1;place()},()=>{flip=0;place()});

 /* ================= Core: 37 x 35 x 27.4 mm ================= */
 {const X=18.5,Y=17.5,out=(e=0)=>[[X,-Y+e],...arc(-X+CR,-Y+CR,CR-e,-Q,-PI,16),...arc(-X+CR,Y-CR,CR-e,PI,Q,16),[X,Y-e]];
  /* walls run round the left; the right end is flat, the lens sits there */
  const wall=(rows,m)=>core.add(grid(rows.map(([e,z])=>out(e).map(p=>[...p,z])),m,1,1));
  wall([[0,-Z+4.2],[0,-Z+22.8]],SHELL);const F=[];for(let i=0;i<=8;i++){const t=i/8*Q;F.push([4*(1-Math.cos(t)),Z-4+4*Math.sin(t)])}{const rows=[[0,-Z+22.8],...F].map(([e,z])=>out(e).map(p=>[...p,z])),o=grid(rows,FACE,0,1),n=o.geometry.attributes.normal,P=out(0),w=P.length;for(let j=0;j<rows.length;j++){const t=Math.max(0,j-1)/8*Q;for(let i=0;i<w;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(w-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),s=1;n.setXYZ(j*w+i,s*dy/l*Math.cos(t)*NS,s*-dx/l*Math.cos(t)*NS,Math.sin(t))}}core.add(o)}
  const cap=k.mesh(new T.ShapeGeometry(k.shape(out(4))),FACE);put(core,cap,0,0,Z);{const u=cap.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,cap.geometry.attributes.position.getX(i),cap.geometry.attributes.position.getY(i))}
  for(const z of [4.2,6,21.3,22.8])core.add(line(out(-.02).map(p=>[...p,-Z+z]),.09));
  if(!RS)for(let i=0;i<6;i++){put(core,k.box(2.6,.5,1.3,HOLE),-10.5+i*5,Y-.6,Z-2.3)}
  /* right end */
  {const s=[[-Z+4.2,-Y],[Z-4,-Y],...arc(Z-4,-Y+4,4,-Q,0,8),...arc(Z-4,Y-4,4,0,Q,8),[-Z+4.2,Y]].map(([z,y])=>[-z,y]),f=k.face(core,'rear',X,0,0);f.add(k.mesh(new T.ShapeGeometry(k.shape(s)),DARK));
   const g=new T.Group;for(const z of [2.4,25])for(const y of [11.8,-11.8]){put(g,rb(2.5,4.7,3.2,.5,SLAB,.2),-(z-Z),y,0);put(g,k.cyl(.8,.1,HOLE),-(z-Z),y,3.2)}
   put(g,rb(12,19,.12,3,'#050506',.02),0,0,.02);for(let i=0;i<8;i++)put(g,rb(2.4,.7,.08,.2,GOLD,.02),0,-5.6+i*1.6,.12);f.add(g);k.part('lens-joint',g,{zoom:10,n:[-1,0,.75],az:0})}
  /* touchscreen: a flat slab with a black glass */
  {const b=k.face(core,'right',0,0,-Z),slab=loft([[rr(-18.5,-17.5,18.3,17.5,5.6),-4.2],[rr(-18.2,-17.2,18,17.2,5.5),-.5],[rr(-17.7,-16.7,17.5,16.7,5.1),0]],SLAB);b.add(slab);
   b.add(put(b,k.plate(rr(-17.3,-16.3,17.1,16.3,4.8),.12,GLASS,.02),0,0,0));
   const s=k.screen(25,25,480,ONES.draw);put(b,s,-2.6,0,.16);const p=new T.Group;b.add(p);p.add(s);p.add(put(p,rb(25.6,25.6,.03,.6,'#020203',.005),-2.6,0,.11));k.part('touchscreen',p,{zoom:8,n:[0,0,1],at:[-2.6,0,.2]});
   const l=rb(2.6,.8,.1,.4,LAMP,.02);put(b,l,7,14.4,.12);k.part('indicator-back',l,{zoom:7,n:[0,0,1]});
   if(RS){const tri=y=>k.plate([[-.45,-.8],[.5,0],[-.45,.8]],.05,LAMP,0),q=new T.Group;put(q,tri(),0,0,0);put(q,word('Q',2.1,2.3,'#d6d8da'),2.1,0,.06);put(b,q,11.2,6.3,.12);k.part('quick-mark',q,{zoom:7,n:[0,0,1]});
    const z=new T.Group;put(z,tri(),0,0,0);const W='#d6d8da';put(z,k.ring(1.05,.72,.04,W),2,.2,0);for(const a of [0,Q]){const h=k.box(1.1,.26,.04,W);h.rotation.z=a;put(z,h,2,.2,.02)}const h=k.box(1.1,.42,.04,W);h.rotation.z=-PI/4;put(z,h,3.1,-.9,.02);put(b,z,11.2,-6.5,.12);k.part('zoom-mark',z,{zoom:7,n:[0,0,1]})}}
  /* front */
  {const f=k.group(core,-X,Y,Z),at=(o,x,y,z=0)=>put(f,o,x,-y,z);
   const l=new T.Group;l.add(k.cyl(1.25,.1,LINE));l.add(k.cyl(1.05,.16,LAMP));at(l,RS?6.8:6.4,RS?6.8:7.2);k.part('indicator-front',l,{zoom:7});
   if(RS){at(rb(12.7,3.6,.16,.9,'#3f4246',.03),15.95,6.8);at(rb(4.6,3.5,.05,.8,'#141416',.01),20,6.8,.15);at(word('ONE',6.6,2.5,'#e6e7e8'),13.7,6.8,.22);at(word('RS',3.4,2.2,'#e6e7e8'),20,6.8,.22);
    at(rb(25.8,2.05,.14,1,'#1b1c1e',.02),18.85,27.9);const m=new T.Group;m.add(k.cyl(.65,.05,HOLE));at(m,7,27.9,.14);k.part('microphones',m,{zoom:7});
    const s=new T.Group;for(const x of [-2,0,2])put(s,k.cyl(.62,.05,HOLE),x,0,0);at(s,28.7,27.9,.14);k.part('speaker',s,{zoom:7})}
   else{at(word('ONE',6.6,2.6,'#a9acb0'),12.5,7.2,.06);at(rb(3.6,3.2,.08,.7,RED,.02),18.2,7.2);at(word('R',2,2.2,'#e9eaeb'),18.2,7.2,.12);
    const s=new T.Group,bar=(x0,y0,x1,y1)=>{const b=rb(Math.hypot(x1-x0,y1-y0)+.7,.7,.08,.34,HOLE,.01);b.rotation.z=Math.atan2(y1-y0,x1-x0);put(s,b,(x0+x1)/2,(y0+y1)/2,0)};bar(-2,-2,2.1,2.1);bar(-.2,-2,2.1,.5);put(s,k.cyl(.4,.08,HOLE),1.9,-1.8,0);at(s,31.1,27.5,.02);k.part('speaker',s,{zoom:7})}}
  /* top: shutter, microphone, power */
  {const t=k.face(core,'top',-X,Y,0),at=(o,x,z,h=0)=>put(t,o,x,Z-z,h);
   const s=new T.Group;s.add(rb(11.8,11.8,.7,3,SHELL,.3));put(s,k.cyl(3.25,.06,SLAB),0,0,.68);put(s,k.ring(3.35,2.95,.1,LAMP),0,0,.68);at(s,12.7,13.7);k.part('shutter-button',s,{press:1,zoom:7,n:[0,0,1]});
   const p=new T.Group,c='#0d0e0f';p.add(rb(7.3,9.3,.4,1.5,SHELL,.15));{const r=new T.RingGeometry(1.3,1.7,32,1,-Q+.6,2*PI-1.2),o=k.mesh(r,c);put(p,o,0,-.5,.44);put(p,k.box(.4,1.5,.04,c),0,-1.9,.42);if(!RS)put(p,k.box(4,.35,.04,c),0,2.7,.42)}at(p,28.9,13.7);k.part('power-button',p,{press:1,zoom:7,n:[0,0,1]});
   const m=k.cyl(.5,.05,HOLE);at(m,21.8,9.1,.01);k.part('microphones',m,{zoom:7,n:[0,0,1]})}
  /* left end: panels, microphone, lock cover with USB-C and card slot behind it. On this face x runs from the screen to the front. */
  {const f=k.face(core,'front',-X,0,0),at=(o,z,y,h=0)=>put(f,o,z-Z,y,h);
   for(const [a,b] of [[-17.2,-7],[9.7,17.2]])for(const y of [a<0?b:a])f.add(line([[6-Z,y,.02],[21.3-Z,y,.02]],.09));
   const m=k.cyl(.55,.05,HOLE);at(m,10.7,-10.2,.01);k.part('microphones',m,{zoom:7,n:[0,0,1]});
   at(rb(13.3,15.4,.06,1.5,'#0a0a0b',.01),12.3,1.4,0);at(rb(12.6,14.7,.05,1.3,'#1c1d1f',.01),12.3,1.4,.03);
   const u=new T.Group;u.add(rb(10.8,3.3,.3,1.6,METAL,.05));put(u,rb(9.4,2.1,.05,1,HOLE,.01),0,0,.28);put(u,rb(7,.6,.2,.2,'#3a3d40',.02),0,0,.26);u.rotation.z=Q;at(u,9.3,1.4,.06);k.part('usb-port',u,{zoom:6,n:[0,0,1]});
   const c=new T.Group;c.add(rb(13.2,1.7,.1,.2,METAL,.02));put(c,rb(12.4,.9,.04,.1,HOLE,.01),0,0,.09);c.rotation.z=Q;at(c,13.4,1.4,.06);{const i=k.plate([[-1.2,-1.6],[1.2,-1.6],[1.2,.8],[.4,1.6],[-1.2,1.6]],.04,'#6f7376',0);i.rotation.z=Q;at(i,16.5,-3.4,.1)}k.part('microsd-slot',c,{zoom:6,n:[0,0,1]});
   if(RS)at(k.cyl(.45,.05,'#c9cbcd'),20.2,1.4,.02);else at(k.plate([[.6,-.75],[-.6,0],[.6,.75]],.05,'#c9cbcd',0),20.2,1.4,.02);
   /* the cover: hangs on a strap at the front edge */
   const piv=new T.Group,g=new T.Group;at(piv,18.7,1.4,.2);put(piv,g,-6.4,0,0);g.add(rb(13,15.1,.6,1.4,SHELL,.12));
   if(RS)put(g,k.cyl(.45,.05,'#c9cbcd'),4.9,0,.6);else put(g,k.plate([[-.6,-.75],[.6,0],[-.6,.75]],.05,'#c9cbcd',0),4.9,0,.6);
   put(g,rb(4.9,7.8,.08,.8,LINE,.02),-1.8,0,.58);put(g,rb(1.5,5,.05,.3,'#c9a21a',.01),-3.4,0,.67);const n=new T.Group;n.add(rb(2.5,6.9,.5,.4,SLAB,.12));for(let i=0;i<5;i++)put(n,k.box(1.6,.3,.08,LINE),0,-2.4+i*1.2,.48);put(g,n,-2.9,0,.62);put(g,k.plate([[-.5,-1],[.6,0],[-.5,1]],.05,'#c9cbcd',0),-.2,0,.66);
   k.part('lock-buckle',n,{zoom:6,n:[0,0,1]});k.part('lock-cover',g,{zoom:7,n:[0,0,1],at:[2,5,.6]});
   const strap=k.group(f,5.2,1.4,.3);strap.add(rb(9,1.3,.5,.4,DARK,.1));strap.visible=false;
   ONE.door.set=v=>{const a=Math.min(1,v*2),b=Math.max(0,v*2-1);n.position.x=-2.9+2*Math.min(1,v*4);piv.position.set(18.7-Z+b*7.5,1.4-b*2,.2+a*3);piv.rotation.y=b*1.15;g.rotation.z=-b*.25;strap.visible=v>.05;strap.position.set(18.7-Z+b*2,1.4-b,.6+a*1.4);strap.rotation.y=-.35*a}}
  /* bottom: contact recess and hook openings that match the battery */
  {const b=k.face(core,'bottom',0,-Y,0);put(b,rb(12.2,15.6,.06,4,'#0a0a0b',.01),-10,0,.01);put(b,rb(4,8,.1,.6,'#1f2123',.02),-10,0,.05);for(let i=0;i<4;i++)put(b,rb(2.4,.7,.06,.2,GOLD,.01),-10,-3+i*2,.14)}
 }

 /* ================= battery base: 72.1 x 27.4 mm ================= */
 {const X=36.05,c=CR,yT=H0,yE=yT+(RS?2.8:2.5),dx=Math.sqrt(c*c-(c-(yE-yT))**2),a=Math.atan2(-(c-(yE-yT)),-dx);
  const top=(d,r=c)=>[...arc(-X+c,yT+c-d,r,a,-Q,10),...arc(X-c,yT+c-d,r,-Q,-PI-a,10)],R=RS?7:6.4;
  const low=(d)=>[...arc(-X+c+.6,yT+c-d+.6,c+1.4,a+.12,-Q,10),...arc(X-c-.6,yT+c-d+.6,c+1.4,-Q,-PI-a-.12,10)];
  const lo=low(2.4).filter(([x])=>Math.abs(x)<X),ye=lo[0][1]+.5,seam=[[-X,ye],...lo,[X,ye]];
  const red=[...seam,...arc(X-R,R,R,0,-Q,10),...arc(-X+R,R,R,-Q,-PI,10)],blk=[...seam,[X,yE-.4],...top(0).reverse(),[-X,yE-.4]];
  const g=new T.Group;g.add(put(g,k.plate(red,D,RED,.9),0,0,-Z));g.add(put(g,k.plate(blk,D,BLACK,.35),0,0,-Z));base.add(g);k.part('battery-base',g,{zoom:12,at:[-20,6,Z]});
  /* top, seen when the battery is off */
  const t=k.face(base,'top',-X,yT,0),at=(o,x,y,h=0)=>put(t,o,x,y,h);
  const p=new T.Group;p.add(rb(12.2,17.2,.6,4.5,DARK,.2));put(p,rb(8.6,12.6,1.2,2.4,BLACK,.3),0,0,.4);put(p,rb(4,8,.1,.3,'#2a2c2e',.02),0,0,1.58);for(let i=0;i<4;i++)put(p,rb(2.4,.6,.1,.2,GOLD,.02),0,-2.9+i*1.95,1.66);if(!RS)for(const s of [1,-1]){put(p,k.box(1.5,.3,.05,'#c4c6c8'),0,s*5.2,1.6);if(s>0)put(p,k.box(.3,1.5,.05,'#c4c6c8'),0,s*5.2,1.6)}at(p,8.4,0,-.5);k.part('charging-point',p,{zoom:8,n:[0,-1,.5]});
  at(rb(46,20,.06,1.8,'#26282a',.02),38,0,.0);at(rb(44.4,17.2,.06,1.2,DARK,.02),38,0,.05);
  const hook=(x,y,w,dir)=>{const h=new T.Group;h.add(rb(1.6,w,2.6,.2,SLAB,.1));put(h,rb(3.2,w,.9,.2,SLAB,.1),dir*.9,0,2.2);at(h,x,y,.05)};hook(18,.6,6.6,-1);for(const y of [6,-5])hook(54.5,y,4.2,-1);
  for(const y of [6.6,-5.4])at(rb(4.6,2,.08,1,HOLE,.02),21.6,y,.08);for(const y of [6,-4.4])at(rb(2.8,5.6,.08,1.4,HOLE,.02),64.8,y,.02);
  /* buckle at the front edge */
  const u=new T.Group;u.add(rb(12.4,2.4,.3,1,'#090a0a',.05));const n=rb(10.4,2.2,1,.9,SLAB,.25);put(u,n,-1,0,.2);for(let i=0;i<8;i++){const q=k.box(.35,2.6,.16,LINE);q.rotation.z=-.7;put(u,q,-5+i*1.15,0,1.14)}put(base,u,31.2-X,yT-1.1,Z);k.part('battery-buckle',u,{zoom:7})}

 /* ================= lenses. x = 0 is the side of the Core ================= */
 const plug=(p)=>{const f=k.face(p,'front',0,0,0);put(f,rb(12,19,1.6,3,DARK,.3),0,0,-.2);put(f,rb(6,12.6,.1,1,'#2a2c2e',.02),0,0,1.4);for(let i=0;i<8;i++)put(f,rb(2.4,.7,.08,.2,GOLD,.02),0,-5.6+i*1.6,1.48);for(const z of [-11.3,11.3])for(const y of [11.8,-11.8])put(f,rb(2.9,5.1,.06,.6,HOLE,.01),z,y,.03)};
 const body=(p,z0,z1)=>{const o=(e=0)=>rr(0,-17.5+e,35-e,17.5-e,[CR-e,.2,.2,CR-e]);p.add(put(p,loft([[o(1.2),z0],[o(.35),z0+.4],[o(0),z0+1.2],[o(0),z1]],SHELL),0,0,0));const b=k.mesh(new T.ShapeGeometry(k.shape(o(1.2))),SHELL);put(p,b,0,0,z0);
  /* openings for the hooks, on top and at the bottom */
  for(const s of ['top','bottom']){const f=k.face(p,s,0,s=='top'?17.5:-17.5,0),y=s=='top'?1:-1;for(const v of [6,-5]){put(f,rb(4,4.2,.06,.2,HOLE,.01),17.5,v*y,.01)}for(const v of [6,-4.4])put(f,rb(2,4.4,.06,1,HOLE,.01),28.6,v*y,.01)}};
 const eye=(r,n=4)=>{const g=new T.Group;g.add(k.mesh((()=>{const s=new T.SphereGeometry(r*1.9,40,20,0,2*PI,0,Math.asin(1/1.9));s.rotateX(Q);s.translate(0,0,-r*1.9*Math.cos(Math.asin(1/1.9)));return s})(),k.mat('#0b0c12',{roughness:.05,metalness:.2,envMapIntensity:1,transparent:true,opacity:.5})));for(let i=0;i<n;i++)put(g,k.ring(r*(1-i*.2),r*(1-i*.2)-r*.09,.05,i%2?'#17181b':'#26282c'),0,0,-.1-i*.05);put(g,k.cyl(r,.05,'#050506'),0,0,-.35);put(g,k.cyl(r*.3,.04,k.mat('#1c1830',{roughness:.1,metalness:.3})),0,0,-.05);return g};
 const LX=lens;
 {/* 4K */const p=new T.Group,zF=RS?18.9:18.7,z0=-Z+(RS?0:.8);LX.add(p);plug(p);body(p,z0,13);const x0=RS?-2.1:.05,q=(i,l=i)=>rr(x0+l,-17.5+i,35-i,17.5-i,Math.max(1,(RS?8:6.6)-i*.8));
  p.add(loft([[q(0),13],[q(0),RS?13.9:15.6],[q(.5,RS?2.2:.5),zF-1.2],[q(1,RS?2.9:1),zF],[q(1.5,RS?3.4:1.5),zF],[q(1.9,RS?3.9:1.9),zF-.6]],FRAME,GLASS));
  const c=k.group(p,RS?17.4:17.5,0,zF-.55);const sq=rr(-14.3,-14.4,14.3,14.4,2.2);{const s=k.shape(sq),h=new T.Path;h.absarc(0,0,14.05,0,2*PI);s.holes.push(h);c.add(k.mesh(new T.ShapeGeometry(s,40),mk(RS?'#33353a':'#121316',{roughness:.4})))}
  put(c,lathe(RS?[[14.05,.04],[10.6,-.05],[10.5,.05],[9.2,.05],[9.1,-.1]]:[[14.05,.02],[12.5,.02],[12.4,.08],[9.8,.04],[9.7,.1],[7.1,-.02]],mk(RS?'#1f2124':'#0e0f11',{roughness:.45})),0,0,.02);put(c,eye(RS?9.1:7.1,5),0,0,.3);
  if(RS){const w=k.group(p,-1,0,16.2);w.rotation.y=-Math.atan2(4,2.2);const s=rb(2,22,.16,.9,RED,.03);put(w,s,0,0,.02);const t=word('48 Megapixels | Active HDR',18.6,1.1,'#f2dede');t.rotation.z=-Q;put(w,t,0,0,.2)}
  k.part('lens-4k',p,{zoom:11,at:[17.5,0,zF]});k.extra('l4k',p)}
 {/* 360: the same on both sides */const p=new T.Group;LX.add(p);plug(p);body(p,-Z+.2,Z-.2);
  for(const s of [0,PI]){const m=new T.Group;p.add(m);const f=k.group(m,0,0,0);if(s){f.scale.z=-1}const q=i=>rr(-3.2+i,-15.7+i,31.8-i,15.7-i,5.2-i*.6);
   f.add(loft([[q(0),Z+.1],[q(.2),Z+2.2],[q(.7),Z+3],[q(1.1),Z+3.1]],FRAME,PANEL));f.add(put(f,loft([[rr(30,-12.7,34.9,12.7,3),Z-.3],[rr(30.1,-12.6,34.4,12.6,3),Z+2.6],[rr(30.6,-12,33.6,12,2.6),Z+3]],SHELL),0,0,0));
   const c=k.group(f,15,0,Z+3.1);c.add(k.ring(12.25,11.9,.12,'#4a4c50'));c.add(lathe([[11.9,.05],[10.8,.5],[10.6,.4]],BLACK));const d=k.mesh((()=>{const g=new T.SphereGeometry(13.4,56,24,0,2*PI,0,Math.asin(10.6/13.4));g.rotateX(Q);g.translate(0,0,.4-13.4*Math.cos(Math.asin(10.6/13.4)));return g})(),k.mat('#08090b',{roughness:.05,metalness:.25,envMapIntensity:.9,transparent:true,opacity:.62}));c.add(d);put(c,eye(6,5),0,0,1.6);put(c,k.cyl(10.4,.05,'#0a0b0c'),0,0,.3)}
  const f=k.face(p,'rear',35,0,0);const t=(s,w,h,x)=>{const o=word(s,w,h,'#8f9296');o.rotation.z=Q;put(f,o,x,0,.06)};t('DUAL-LENS 360',11,1,-2);t('F2.0  7.2mm equiv.',11.6,.95,0);
  k.part('lens-360',p,{zoom:12,at:[15,0,21]});k.extra('l360',p)}
 {/* 1-Inch */const p=new T.Group,zF=RS?43.8-Z:47-Z;LX.add(p);plug(p);body(p,-Z+.8,Z-.2);const c=k.group(p,18.4,0,0);
  c.add(lathe([[16,Z-.4],[17,Z-.1],[18.5,Z+.6],[22,Z+1.4],[22.6,Z+1.8]],DARK));const n=100,o=[];for(let i=0;i<n;i++){const a=i/n*2*PI,w=PI/n;for(const [t,r] of [[-.62,22.7],[-.4,23.3],[.4,23.3],[.62,22.7]])o.push([r*Math.cos(a+t*w),r*Math.sin(a+t*w)])}
  c.add(loft([[o,Z+1.8],[o,zF-2.6]],mk('#222325',{roughness:.5,metalness:.3}),null));const I=mk('#121315',{roughness:.5});
  c.add(lathe([[22.7,zF-2.6],[22.4,zF-.5],[21.9,zF],[21.4,zF],[19.9,zF-.8],[19.8,zF-1.1],[18.6,zF-1.1],[18.5,zF-1.4],[17.7,zF-1.4],[14,zF-2.6],[13.9,zF-2.9],[13.2,zF-2.9],[11.5,zF-3.6]],I,96));for(const r of [22,19.9,18.5,17.7])put(c,k.ring(r+.06,r-.06,.03,'#2e3033'),0,0,r>21?zF:zF-(r>19?.75:1.38));
  put(c,k.mesh((()=>{const g=new T.SphereGeometry(16,56,24,0,2*PI,0,Math.asin(11.5/16));g.rotateX(Q);g.translate(0,0,-16*Math.cos(Math.asin(11.5/16)));return g})(),k.mat('#090a0f',{roughness:.05,metalness:.25,envMapIntensity:.9,transparent:true,opacity:.6})),0,0,zF-3.7);put(c,eye(8,5),0,0,zF-2.2);put(c,k.cyl(11.4,.05,'#08090a'),0,0,zF-3.8);
  const round=(s,mid,dir,r,h)=>{const st=.075;[...s].forEach((ch,i)=>{if(ch==' ')return;const a=mid+dir*(i-(s.length-1)/2)*st,t=k.text(ch,{h,color:'#8b8e92'});t.rotation.z=a-Q+(dir>0?PI:0);t.rotation.order='ZXY';put(c,t,r*Math.cos(a),r*Math.sin(a),zF-1.5)})};
  round('LEICA',Q,-1,15.9,1.35);round('SUPER-ELMAR-A 1:3.2/14 ASPH.',-Q,-1,15.9,1.35);
  k.part('lens-1inch',p,{zoom:13,at:[18.4,0,zF]});k.extra('l1in',p)}

 /* ================= ONE RS Mounting Bracket, about 84 x 62 mm ================= */
 {const B=new T.Group,yt=YB+49+3.8,yb=YB-8.8,x0=-42.3,x1=41.9,ZB=15.2,M=mk('#202123',{bumpMap:noise,bumpScale:.012});root.add(B);
  const frame=(o,i,z0,z1,m=M,b=.6)=>{const s=k.shape(o);if(i)s.holes.push(new T.Path(i.map(p=>new T.Vector2(...p))));put(B,k.ext(s,z1-z0,m,b),0,0,z0)};
  /* left shell, top bar, right arm, bottom rail as one frame */
  const o=[...arc(x1-9,yt-9,9,0,Q,12),...arc(x0+8,yt-8,8,Q,PI,12),...arc(x0+8,yb+3.1+8,8,PI,PI+Q,12),[-9,yb+3.1],[-6,yb],[25,yb],...arc(x1-9,yb+9,9,-Q,0,12)];
  const i=[...arc(36.8-5,YB+49.6-5,5,0,Q,8),...arc(-36.8+5.4,YB+49.6-5.4,5.4,Q,PI,8),...arc(-36.8+6.6,YB-.6+6.6,6.6,PI,PI+Q,8),...arc(36.8-6.6,YB-.6+6.6,6.6,-Q,0,8)];frame(o,i,-ZB+.6,ZB-1);
  /* front plate over the Core, with the ribbed panel */
  const fp=[[-3.6,yt-.4],...arc(x0+8,yt-8.4,7.6,Q,PI,12).map(([x,y])=>[x+.4,y]),...arc(x0+8,yb+3.5+8,7.6,PI,PI+Q,12).map(([x,y])=>[x+.4,y]),[-3.6,yb+3.5]];
  {const s=k.shape(fp);for(const [x,y,r] of [[-29.2,YC+17.5-6.8,1.5],[-29,YC+17.5-27.9,1]]){const h=new T.Path;h.absarc(x,y,r,0,2*PI);s.holes.push(h)}put(B,k.ext(s,2.2,M,.9),0,0,ZB-1)}
  const pn=k.plate(rr(-26.5,yb+4.2,-4,yt-1.1,1),.7,FACE,.25);put(B,pn,0,0,ZB+1);{const u=pn.geometry.attributes.uv,q=pn.geometry.attributes.position;for(let j=0;j<u.count;j++)u.setXY(j,q.getX(j),q.getY(j))}
  put(B,rb(12.7,3.6,.16,.9,'#3f4246',.03),-19.4,YC+10.7,ZB+1.7);put(B,rb(4.6,3.5,.05,.8,'#141416',.01),-15.4,YC+10.7,ZB+1.86);put(B,word('ONE',6.6,2.5,'#e6e7e8'),-21.7,YC+10.7,ZB+1.95);put(B,word('RS',3.4,2.2,'#e6e7e8'),-15.4,YC+10.7,ZB+1.95);
  /* top: own buttons, windscreen opening, holes for the shoe, hinge */
  const t=k.face(B,'top',0,yt,0);put(t,rb(31,14,1,5,DARK,.3),-20.5,0,-.3);const w=new T.Group;put(w,k.cyl(4.9,.7,M),0,0,.6);put(w,k.ring(3.6,3.15,.08,LAMP),0,0,1.3);put(t,w,-26,0,0);const pb=new T.Group;pb.add(put(pb,rb(9,8,.6,2,M,.2),0,0,.6));{const r=k.mesh(new T.RingGeometry(1.4,1.85,32,1,-Q+.6,2*PI-1.2),'#8b8e92');put(pb,r,0,0,1.24);put(pb,k.box(.4,1.6,.04,'#8b8e92'),0,-1.4,1.22)}put(t,pb,-11,0,0);put(t,k.cyl(.9,.05,HOLE),-18.5,2,.72);
  for(const y of [5,-5]){put(t,rb(4,4,.06,.2,HOLE,.01),8.5,y,.01);put(t,rb(4.6,1.8,.06,.9,HOLE,.01),16.5,y,.01)}t.add(line([[24,-14,.02],[24,-7,.02],[28,-7,.02],[28,7,.02],[24,7,.02],[24,14,.02]],.12));for(const s of [0,PI]){const h=k.group(B,0,0,0);h.rotation.y=s;put(h,k.cyl(.9,.1,HOLE),s?-28:28,yt-2,ZB-.95)}
  /* side window at the lock cover */
  put(k.face(B,'front',x0,0,0),rb(16,24,.08,3,'#070708',.02),-2,YC,.01);
  /* bottom rail joint and mount with two prongs */
  for(const z of [ZB-.98,-ZB+.58])B.add(line([[27.5,YB-.6,z],[27.5,yb,z]],.12));
  for(const x of [-4.8,1.8]){const g=k.face(B,'rear',x-1.6,yb,0),s=new T.Shape;s.moveTo(-10,1.5);s.lineTo(-6.8,-9);s.absarc(0,-9.4,6.8,PI,2*PI);s.lineTo(10,1.5);s.closePath();const h=new T.Path;h.absarc(0,-9.4,2.5,0,2*PI);s.holes.push(h);g.add(k.ext(s,3.2,M,.35))}
  k.part('mounting-bracket',B,{zoom:19,at:[-15,-12,ZB+1]});
  for(const s of [1,-1]){const g=new T.Group,n=rb(8.6,3,1,1.4,RED,.3);g.add(n);for(let j=0;j<5;j++){const q=k.box(.35,2.2,.1,'#7c0d12');q.rotation.z=-.5;put(g,q,-2.4+j*1.2,0,1)}if(s<0)g.rotation.y=PI;put(B,g,22,yb+4,s>0?ZB-1.1:-ZB+.7);k.part('bracket-release',g,{zoom:8,n:[0,0,1]})}
  k.extra('bracket',B)}

 place();
};
