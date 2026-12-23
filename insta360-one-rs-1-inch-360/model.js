/* Insta360 ONE RS 1-Inch 360 Edition, 3D model. Scale: 0.1 unit per mm. Measured from the drawings on the official page Product Introduction - 1-Inch 360 Edition and from Insta360's product photos.
   Official sizes: complete 53.2 x 129.3 x 49.5 mm, lens 52.4 x 48.6 x 49.4 mm, Core 37 x 35 x 27.4 mm.
   x to the right seen from the front (the side without the screen), +z is the front. */
const ONE={RS:true,door:{open:'Open the flap',close:'Close the flap',set(){}}};
ONE.build=k=>{
 const RS=true,NS=-1,T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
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

 /* Upright: battery 3.7 to 43.7 mm, Core to 80.7 mm, lens to 129.3 mm */
 const D=27.4,Z=D/2,CR=5.6,Y0=-64.65,up=k.group(root,0,Y0,0),core=k.group(up,0,62.2,0),bat=k.group(up,0,0,0),head=k.group(up,0,0,0),brk=k.group(up,0,0,0);core.rotation.z=Q;
 const place=v=>{core.position.y=62.2+(v?15:0);head.position.y=v?30:0;brk.position.y=v?-12:0};
 {const o=new T.Object3D;o.addEventListener('added',()=>place(1));o.addEventListener('removed',()=>place(0));k.extra('apart',put(root,o))}
 /* parts of the Core that the bracket covers get their label on the bracket */
 const part=(id,...r)=>{if(!['indicator-front','microphones','speaker','shutter-button','power-button'].includes(id))k.part(id,...r)};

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
   put(g,rb(12,19,.12,3,'#050506',.02),0,0,.02);for(let i=0;i<8;i++)put(g,rb(2.4,.7,.08,.2,GOLD,.02),0,-5.6+i*1.6,.12);f.add(g);part('lens-joint',g,{zoom:10,n:[-1,0,.75],az:0})}
  /* touchscreen: a flat slab with a black glass */
  {const b=k.face(core,'right',0,0,-Z),slab=loft([[rr(-18.5,-17.5,18.3,17.5,5.6),-4.2],[rr(-18.2,-17.2,18,17.2,5.5),-.5],[rr(-17.7,-16.7,17.5,16.7,5.1),0]],SLAB);b.add(slab);
   b.add(put(b,k.plate(rr(-17.3,-16.3,17.1,16.3,4.8),.12,GLASS,.02),0,0,0));
   const s=k.screen(25,25,480,ONES.draw);s.rotation.z=Q;put(b,s,-2.6,0,.16);const p=new T.Group;b.add(p);p.add(s);p.add(put(p,rb(25.6,25.6,.03,.6,'#020203',.005),-2.6,0,.11));part('touchscreen',p,{zoom:8,n:[0,0,1],at:[-2.6,0,.2]});
   const l=rb(2.6,.8,.1,.4,LAMP,.02);put(b,l,7,14.4,.12);part('indicator-back',l,{zoom:7,n:[0,0,1]});
   if(RS){const tri=y=>k.plate([[-.45,-.8],[.5,0],[-.45,.8]],.05,LAMP,0),q=new T.Group;put(q,tri(),0,0,0);{const w=word('Q',2.1,2.3,'#d6d8da');w.rotation.z=Q;put(q,w,2.1,0,.06)};put(b,q,11.2,6.3,.12);part('quick-mark',q,{zoom:7,n:[0,0,1]});
    const z=new T.Group;put(z,tri(),0,0,0);const W='#d6d8da';put(z,k.ring(1.05,.72,.04,W),2,.2,0);for(const a of [0,Q]){const h=k.box(1.1,.26,.04,W);h.rotation.z=a;put(z,h,2,.2,.02)}const h=k.box(1.1,.42,.04,W);h.rotation.z=PI/4;put(z,h,3.1,1.3,.02);put(b,z,11.2,-6.5,.12);part('zoom-mark',z,{zoom:7,n:[0,0,1]})}}
  /* front */
  {const f=k.group(core,-X,Y,Z),at=(o,x,y,z=0)=>put(f,o,x,-y,z);
   const l=new T.Group;l.add(k.cyl(1.25,.1,LINE));l.add(k.cyl(1.05,.16,LAMP));at(l,RS?6.8:6.4,RS?6.8:7.2);part('indicator-front',l,{zoom:7});
   if(RS){at(rb(12.7,3.6,.16,.9,'#3f4246',.03),15.95,6.8);at(rb(4.6,3.5,.05,.8,'#141416',.01),20,6.8,.15);at(word('ONE',6.6,2.5,'#e6e7e8'),13.7,6.8,.22);at(word('RS',3.4,2.2,'#e6e7e8'),20,6.8,.22);
    at(rb(25.8,2.05,.14,1,'#1b1c1e',.02),18.85,27.9);const m=new T.Group;m.add(k.cyl(.65,.05,HOLE));at(m,7,27.9,.14);part('microphones',m,{zoom:7});
    const s=new T.Group;for(const x of [-2,0,2])put(s,k.cyl(.62,.05,HOLE),x,0,0);at(s,28.7,27.9,.14);part('speaker',s,{zoom:7})}
   else{at(word('ONE',6.6,2.6,'#a9acb0'),12.5,7.2,.06);at(rb(3.6,3.2,.08,.7,RED,.02),18.2,7.2);at(word('R',2,2.2,'#e9eaeb'),18.2,7.2,.12);
    const s=new T.Group,bar=(x0,y0,x1,y1)=>{const b=rb(Math.hypot(x1-x0,y1-y0)+.7,.7,.08,.34,HOLE,.01);b.rotation.z=Math.atan2(y1-y0,x1-x0);put(s,b,(x0+x1)/2,(y0+y1)/2,0)};bar(-2,-2,2.1,2.1);bar(-.2,-2,2.1,.5);put(s,k.cyl(.4,.08,HOLE),1.9,-1.8,0);at(s,31.1,27.5,.02);part('speaker',s,{zoom:7})}}
  /* top: shutter, microphone, power */
  {const t=k.face(core,'top',-X,Y,0),at=(o,x,z,h=0)=>put(t,o,x,Z-z,h);
   const s=new T.Group;s.add(rb(11.8,11.8,.7,3,SHELL,.3));put(s,k.cyl(3.25,.06,SLAB),0,0,.68);put(s,k.ring(3.35,2.95,.1,LAMP),0,0,.68);at(s,12.7,13.7);part('shutter-button',s,{press:1,zoom:7,n:[0,0,1]});
   const p=new T.Group,c='#0d0e0f';p.add(rb(7.3,9.3,.4,1.5,SHELL,.15));{const r=new T.RingGeometry(1.3,1.7,32,1,-Q+.6,2*PI-1.2),o=k.mesh(r,c);put(p,o,0,-.5,.44);put(p,k.box(.4,1.5,.04,c),0,-1.9,.42);if(!RS)put(p,k.box(4,.35,.04,c),0,2.7,.42)}at(p,28.9,13.7);part('power-button',p,{press:1,zoom:7,n:[0,0,1]});
   const m=k.cyl(.5,.05,HOLE);at(m,21.8,9.1,.01);part('microphones',m,{zoom:7,n:[0,0,1]})}
  /* left end: panels, microphone, lock cover with USB-C and card slot behind it. On this face x runs from the screen to the front. */
  {const f=k.face(core,'front',-X,0,0),at=(o,z,y,h=0)=>put(f,o,z-Z,y,h);
   for(const [a,b] of [[-17.2,-7],[9.7,17.2]])for(const y of [a<0?b:a])f.add(line([[6-Z,y,.02],[21.3-Z,y,.02]],.09));
   const m=k.cyl(.55,.05,HOLE);at(m,10.7,-10.2,.01);part('microphones',m,{zoom:7,n:[0,0,1]});
   at(rb(13.3,15.4,.06,1.5,'#0a0a0b',.01),12.3,1.4,0);at(rb(12.6,14.7,.05,1.3,'#1c1d1f',.01),12.3,1.4,.03);
   const u=new T.Group;u.add(rb(10.8,3.3,.3,1.6,METAL,.05));put(u,rb(9.4,2.1,.05,1,HOLE,.01),0,0,.28);put(u,rb(7,.6,.2,.2,'#3a3d40',.02),0,0,.26);u.rotation.z=Q;at(u,9.3,1.4,.06);part('usb-port',u,{zoom:9,n:[-1,0,.35],el:-.2,az:.1});
   const c=new T.Group;c.add(rb(13.2,1.7,.1,.2,METAL,.02));put(c,rb(12.4,.9,.04,.1,HOLE,.01),0,0,.09);c.rotation.z=Q;at(c,13.4,1.4,.06);{const i=k.plate([[-1.2,-1.6],[1.2,-1.6],[1.2,.8],[.4,1.6],[-1.2,1.6]],.04,'#6f7376',0);i.rotation.z=Q;at(i,16.5,-3.4,.1)}part('microsd-slot',c,{zoom:9,n:[-1,0,.35],el:-.2,az:.1});
   if(RS)at(k.cyl(.45,.05,'#c9cbcd'),20.2,1.4,.02);else at(k.plate([[.6,-.75],[-.6,0],[.6,.75]],.05,'#c9cbcd',0),20.2,1.4,.02);}
  /* bottom: contact recess and hook openings that match the battery */
  {const b=k.face(core,'bottom',0,-Y,0);put(b,rb(12.2,15.6,.06,4,'#0a0a0b',.01),-10,0,.01);put(b,rb(4,8,.1,.6,'#1f2123',.02),-10,0,.05);for(let i=0;i<4;i++)put(b,rb(2.4,.7,.06,.2,GOLD,.01),-10,-3+i*2,.14)}
 }

 const eye=(r,n=4)=>{const g=new T.Group;g.add(k.mesh((()=>{const s=new T.SphereGeometry(r*1.9,40,20,0,2*PI,0,Math.asin(1/1.9));s.rotateX(Q);s.translate(0,0,-r*1.9*Math.cos(Math.asin(1/1.9)));return s})(),k.mat('#0b0c12',{roughness:.05,metalness:.2,envMapIntensity:1,transparent:true,opacity:.5})));for(let i=0;i<n;i++)put(g,k.ring(r*(1-i*.2),r*(1-i*.2)-r*.09,.05,i%2?'#17181b':'#26282c'),0,0,-.1-i*.05);put(g,k.cyl(r,.05,'#050506'),0,0,-.35);put(g,k.cyl(r*.3,.04,k.mat('#1c1830',{roughness:.1,metalness:.3})),0,0,-.05);return g};

 /* ================= Vertical Battery Base ================= */
 {const W=17.3,yT=43.5,yE=47,c=CR,dx=Math.sqrt(c*c-(c-(yE-yT))**2),a=Math.atan2(-(c-(yE-yT)),-dx),p=[...arc(-W+c,yT+c,c,a,-Q,10),...arc(W-c,yT+c,c,-Q,-PI-a,10),[W,yE-.3],...arc(W-5,3.7+5,5,0,-Q,10),...arc(-W+5,3.7+5,5,-Q,-PI,10),[-W,yE-.3]];
  const g=new T.Group,M=mk('#232427',{bumpMap:noise,bumpScale:.008});g.add(put(g,k.plate(p,D,M,1.4),0,0,-Z));g.add(line([[-W-.02,40.2,-Z+1.2],[-W-.02,40.2,Z-1.2]],.1));g.add(line([[-W+1.5,40.2,-Z-.02],[W-1.5,40.2,-Z-.02]],.1));bat.add(g);k.part('battery-base',g,{zoom:15,n:[0,0,-1],at:[0,20,-Z]});
  const t=k.face(bat,'top',0,yT,0),u=new T.Group;u.add(rb(19.8,12,.8,2.6,DARK,.2));put(u,rb(14.5,7,1.6,2,BLACK,.3),0,0,.5);put(u,rb(8.3,2.5,5.6,1.2,METAL,.15),0,0,2);t.add(u);k.part('battery-plug',u,{zoom:9,n:[0,1,.6],el:.1})}

 /* ================= 1-Inch 360 Lens: 52.4 x 48.6 x 49.4 mm ================= */
 {const g=new T.Group,yc=80.7+24.3;head.add(g);const S=mk('#2c2e31',{bumpMap:noise,bumpScale:.008}),q=e=>rr(-24.3+e,-24.1+e,24.3-e,24.3-e,13-e*.7);
  put(g,k.plate(rr(-24.3,80.7,24.3,95,[.5,.5,1,1]),24,S,1),0,0,-12);
  for(const s of [1,-1]){const f=k.group(g,0,yc,0);if(s<0)f.rotation.y=PI;
   f.add(loft([[q(0),-.05],[q(0),14.6],[q(.5),16],[q(1.6),17]],S));
   f.add(lathe([[22.4,16.9],[22.4,17.3],[21.6,17.7],[18.2,18.3],[17.6,18.4],[17.5,18.9],[17.1,19.2],[14.9,19.3],[14.5,19]],mk('#303236',{roughness:.45,metalness:.3}),96));for(const r of [22.45,17.5])put(f,k.ring(r+.12,r-.12,.04,LINE),0,0,r>20?17.02:18.42);
   f.add(k.mesh((()=>{const R=20.7,g=new T.SphereGeometry(R,64,28,0,2*PI,0,Math.asin(14.5/R));g.rotateX(Q);g.translate(0,0,19-R*Math.cos(Math.asin(14.5/R)));return g})(),k.mat('#08090c',{roughness:.04,metalness:.25,envMapIntensity:1,transparent:true,opacity:.6})));
   put(f,k.cyl(14.4,.05,'#060708'),0,0,18.6);put(f,eye(8.6,5),0,0,20.6);
   const round=(s,mid,dir,r,h,st)=>[...s].forEach((ch,i)=>{if(ch==' ')return;const a=mid+dir*(i-(s.length-1)/2)*st,t=k.text(ch,{h,color:'#aeb1b5'});t.rotation.z=a-Q+(dir>0?PI:0);put(f,t,r*Math.cos(a),r*Math.sin(a),18.35)});round('LEICA',Q,-1,19.6,1.7,.085);round('SUPER-SUMMICRON-A 1:2.2/6 ASPH.',-Q,1,19.8,1.5,.066)}
  for(const s of ['rear','front']){const f=k.face(g,s,s=='rear'?24.2:-24.2,yc-.2,0),r=(x,y)=>rr(-x,-y,x,y,3);f.add(loft([[r(12,14),0],[r(10,12.4),1.6],[r(9.4,11.8),2]],S));put(f,rb(16,21,.1,2,'#1a1b1d',.02),0,0,1.98);put(f,word('FlowState',9,1.7,'#9a9da1'),0,1,2.12);put(f,word('STABILIZATION',9,.9,'#9a9da1'),0,-1.4,2.12)}
  const b=k.face(g,'bottom',0,80.7,0);put(b,rb(29.7,17,1.5,2,DARK,.2),0,0,-.1);put(b,rb(18.4,11,5.2,2.4,BLACK,.4),0,0,0);
  k.part('lens-360',g,{zoom:16,at:[0,yc,19]})}

 /* ================= Mounting Bracket: 40 mm wide, about 80 mm high ================= */
 {const g=new T.Group,M=mk('#232427',{bumpMap:noise,bumpScale:.01}),r=6,ZF=17.2,ZR=-13.2,w=y=>y<r?20-(r-Math.sqrt(r*r-(r-y)**2)):y>57.8?20+4.5*((y-57.8)/22.7)**2:20;
  /* outlines are [x, -z] so that the loft can stand up */
  const out=y=>{const W=w(y);return [...arc(-W+2,-ZR-2,2,Q,PI,5),...arc(-W+6,-ZF+6,6,PI,PI+Q,10),...arc(W-6,-ZF+6,6,-Q,0,10),...arc(W-2,-ZR-2,2,0,Q,5)]};
  const shell=k.group(g,0,0,0);shell.rotation.x=-Q;const ys=[3.4,4.5,6];for(let i=0;i<=12;i++)ys.push(58+i*1.875);
  const U=y=>[...out(y),[17.6,-ZR],[17.6,-14.2],[-17.6,-14.2],[-17.6,-ZR]];shell.add(loft(ys.map(y=>[U(y),y]),M));
  const bot=k.group(shell,0,0,0);const lo=[3.4,2.2,1.1,.4,.1].map(y=>[out(y).map(([x,z])=>[x*(1-(3.4-y)*.004),z*(1-(3.4-y)*.012)]),-y]);const bb=k.group(g,0,0,0);bb.rotation.x=Q;bb.scale.y=-1;bb.add(loft(lo,M));const cap=k.mesh(new T.ShapeGeometry(k.shape(out(3.4))),DARK);put(shell,cap,0,0,3.4);
  /* ribbed front */
  const t2=(t)=>{const c=t.clone();c.repeat.set(1/3.6,1/2);c.needsUpdate=true;return c},RIB=mk('#2c2d30',{map:t2(tint),bumpMap:t2(grain),bumpScale:.035,roughness:.6});
  const fp=k.plate(rr(-13.6,2.2,17.6,80.1,[.4,.4,1,3]),.5,RIB,.2);put(g,fp,0,0,ZF-.2);{const u=fp.geometry.attributes.uv,q=fp.geometry.attributes.position;for(let j=0;j<u.count;j++)u.setXY(j,q.getX(j),q.getY(j))}
  const F=ZF+.32;put(g,rb(3.9,34,.12,1.6,'#0e0f10',.03),10.4,61,F);put(g,rb(3.9,33,.1,.8,'#37393c',.03),10.4,26,F);const lab=word('1-INCH 360 EDITION',28,2.2,'#a6a9ad');lab.rotation.z=-Q;put(g,lab,10.4,26.4,F+.14);
  k.part('mounting-bracket',g,{zoom:20,at:[0,24,ZF]});
  const P=(o,id,x,y,z,opt)=>{put(brk,o,x,y,z);k.part(id,o,opt)};
  {const i=new T.Group;i.add(k.cyl(1.6,.1,HOLE));i.add(k.cyl(1,.16,LAMP));P(i,'indicator-front',-10.7,50.5,F-.05,{zoom:9});const m=new T.Group;m.add(k.cyl(.8,.06,'#000'));m.add(k.ring(1.2,.9,.08,'#2a2c2e'));P(m,'microphones',10.4,50.7,F+.12,{zoom:9});const s=new T.Group;for(const y of [-2,0,2]){put(s,k.cyl(.75,.06,'#000'),0,y,0);put(s,k.ring(1,.8,.08,'#2a2c2e'),0,y,0)}P(s,'speaker',10.4,72.4,F+.12,{zoom:9})}
  /* grip with the two buttons, on the left seen from the front */
  {const f=k.face(brk,'front',-20,0,0),grip=rb(20,48,.25,6,mk('#1d1e20',{bumpMap:noise,bumpScale:.03}),.1);put(g,k.face(g,'front',-20,0,0).add(put(new T.Group,grip,0,32,0))||new T.Group,-20,0,0);
   const s=new T.Group;s.add(rb(10,13.5,1.2,3.5,M,.35));const rg=new T.Group;rg.add(k.ring(4,3.4,.1,LAMP));rg.scale.y=1.35;put(s,rg,0,0,1.18);put(f,s,0,54,.1);k.part('shutter-button',s,{press:1,zoom:10,n:[0,0,1]});
   const p=new T.Group,y=71.5,sl=9*((y-57.8)/22.7)/22.7;p.add(rb(8,8,1.2,3.2,M,.35));{const c='#8b8e92';put(p,k.mesh(new T.RingGeometry(1.3,1.7,32,1,-Q+.6,2*PI-1.2),c),0,0,1.24);put(p,k.box(.35,1.5,.04,c),0,-1.4,1.22)}p.rotation.x=Math.atan(sl);put(f,p,0,y,w(y)-20+.05);k.part('power-button',p,{press:1,zoom:10,n:[0,0,1]})}
  for(const s of [1,-1])put(g,rb(1.6,3,6,.5,DARK,.2),s*24.6,78.6,-3);
  /* flap low on the other side; its hinge is at the top */
  {const pv=k.group(brk,20.05,26.5,0),fl=new T.Group;put(pv,fl,0,0,0);const f=k.face(fl,'rear',0,-10,0);f.add(rb(15,20,1.1,3,M,.3));put(f,rb(8,1.2,.2,.5,LINE,.03),0,-7.4,1.08);put(g,k.face(g,'rear',20,16.5,0),20,16.5,0).add(rb(14.4,19.4,.06,2.8,'#070708',.01));k.part('bracket-flap',fl,{zoom:11,n:[1,0,.4],at:[1.2,-10,0]});ONE.door.set=v=>{pv.rotation.z=v*1.15}}
  brk.add(g)}
 place(0);
};
