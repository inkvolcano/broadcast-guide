// Detailed hardware for the HyperDeck models. Everything is measured in millimetres; s = scene units per millimetre.
function HDParts(k,s){
 const T=k.T,u=v=>v*s,P={u,lit:[]};
 const C=P.C=c=>new T.Color(c).convertSRGBToLinear();
 const NI=k.mat('#cfcdc8',{metalness:.95,roughness:.27}),NI2=k.mat('#9d9c98',{metalness:.95,roughness:.34}),CHR=k.mat('#e4e6e8',{metalness:.95,roughness:.16}),GOLD=k.mat('#d8a63c',{metalness:.95,roughness:.28}),BLK=k.mat('#0a0b0c',{roughness:.7,metalness:0}),PLB=k.mat('#1a1b1d',{roughness:.55,metalness:.05}),WHT=k.mat('#e8e8e4',{roughness:.5,metalness:0}),HOLE=k.mat('#020202',{roughness:1,metalness:0});
 Object.assign(P,{NI,CHR,GOLD,BLK,PLB,WHT,HOLE});
 const put=P.put=(g,o,x=0,y=0,z=0)=>k.put(g,o,u(x),u(y),u(z));
 const rb=P.rb=(w,h,d,r,m,b=0)=>k.rbox(u(w),u(h),u(d),u(r),m,u(b)),cy=P.cy=(r,h,m,o={})=>k.cyl(u(r),u(h),m,{seg:40,...o,...(o.top!=null?{top:u(o.top)}:{})}),bx=P.bx=(w,h,d,m)=>k.box(u(w),u(h),u(d),m),rg=P.rg=(a,b,h,m)=>k.ring(u(a),u(b),u(h),m),fr=P.fr=(w,h,d,t,r,m)=>k.frame(u(w),u(h),u(d),u(t),u(r),m),pl=P.pl=(pts,d,m,b=0)=>k.plate(pts.map(p=>p.map(u)),u(d),m,u(b));
 const ink=P.ink=c=>new T.MeshBasicMaterial({color:c});
 const flat=P.flat=o=>{o.userData.ink=1;o.castShadow=false;return o};
 P.glow=(w,h,d,r,c)=>flat(rb(w,h,d,r,ink(c)));
 // plate from an outline with holes: outer(shape), holes = list of point lists
 P.holed=(shape,holes,d,m,b)=>{holes.forEach(h=>shape.holes.push(new T.Path(h.map(p=>new T.Vector2(u(p[0]),u(p[1]))))));return k.ext(shape,u(d),m,u(b))};
 // black painted or anodised case: a low reflectivity, so it stays black under bright light
 P.dark=(c,roughness=.6,o={})=>new T.MeshPhysicalMaterial({color:c,roughness,metalness:0,reflectivity:.22,...o});
 P.rr=(w,h,r,cx=0,cy=0,n=8)=>{const a=w/2,b=h/2,o=[];r=Math.min(r,a,b);[[a-r,b-r,0],[-a+r,b-r,1],[-a+r,-b+r,2],[a-r,-b+r,3]].forEach(([x,y,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*Math.PI/2;o.push([cx+x+Math.cos(t)*r,cy+y+Math.sin(t)*r])}});return o};
 P.shape=pts=>k.shape(pts.map(p=>p.map(u)));
 P.text=(t,h,o={})=>k.text(t,{h:u(h),...o});
 P.torx=(r=2.3)=>{const g=new T.Group;g.add(cy(r,1.1,k.mat('#17181a',{metalness:.6,roughness:.35}),{top:r*.86}));const st=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,q=r*(.42+.1*Math.cos(a*6));st.push([Math.cos(a)*q,Math.sin(a)*q])}put(g,pl(st,.05,HOLE),0,0,1.1);return g};
 P.cross=(r=2.6)=>{const g=new T.Group;g.add(cy(r,.5,k.mat('#141517',{metalness:.5,roughness:.4}),{top:r*.8}));put(g,bx(r*1.1,r*.26,.1,HOLE),0,0,.5);put(g,bx(r*.26,r*1.1,.1,HOLE),0,0,.5);return g};
 // BNC jack: hex nut, washer, threaded base, barrel with two bayonet pins, dielectric, gold centre contact
 P.bnc=(len=12)=>{const g=new T.Group,hx=cy(8,2,NI,{seg:6});hx.rotation.z=.26;g.add(hx);put(g,cy(7.2,.9,NI2),0,0,1.9);for(let i=0;i<4;i++)put(g,rg(6.4,5.6,.45,NI2),0,0,2.8+i*.7);
  const L=len;put(g,rg(5.6,4.75,L-2.6,NI),0,0,2.6);put(g,rg(5.85,4.75,.7,NI),0,0,L-1);put(g,cy(4.75,.3,k.mat('#5a5a58',{metalness:.6,roughness:.5})),0,0,3);put(g,rg(4.5,3.3,L-4.2,NI2),0,0,3.2);
  put(g,cy(3.2,L-4.6,WHT),0,0,3.2);put(g,rg(1.25,.55,1.4,GOLD),0,0,L-1.8);put(g,cy(.55,.2,HOLE),0,0,L-1.35);
  for(const a of [Math.PI/2,-Math.PI/2]){const p=cy(1,1.9,NI,{seg:16});p.rotation.x=0;const h=new T.Group;h.add(p);h.rotation.set(0,0,0);p.rotation.set(-a,0,0);put(g,h,0,Math.sin(a)*5.4,L-4.2)}
  return g};
 // XLR panel connector. kind: 'm4' male 4 pin, 'm3' male 3 pin, 'f3' female 3 pin with push latch
 P.xlr=kind=>{const g=new T.Group,male=kind[0]=='m',n=+kind[1];g.add(rg(11,8.6,2.2,PLB));put(g,rg(10.3,8.8,.5,k.mat('#2b2d30',{roughness:.4})),0,0,2.2);g.add(cy(8.6,.3,HOLE));
  for(const q of [[-9.9,9.7],[9.9,-9.9]])put(g,P.torx(2.5),q[0],q[1],0);
  const pos=n==4?[[-4.1,-.2],[-1.9,-3.6],[2,-3.1],[4.1,.9]]:[[-4,.2],[4,.2],[0,-3.8]];
  if(male){put(g,bx(6,.7,1.8,CHR),0,8.1,.4);for(const p of pos)put(g,cy(1.2,1.8,GOLD,{top:.85}),p[0],p[1],.3)}
  else{put(g,cy(7.6,1.9,k.mat('#101113',{roughness:.45})),0,0,.2);put(g,bx(1.6,1.8,.3,HOLE),0,6.6,2);for(const p of pos){put(g,cy(1.45,.15,HOLE),p[0],p[1],2.1);put(g,rg(1.15,.75,.2,GOLD),p[0],p[1],2.1)}
   put(g,pl([[-5.2,8.3],[5.2,8.3],[4.4,11],[5,12.2],[5,16.6],[4,17.4],[-4,17.4],[-5,16.6],[-5,12.2],[-4.4,11]],2.6,k.mat('#c9ccce',{metalness:.85,roughness:.35}),.4),0,0,.6);put(g,P.text('PUSH',2.4,{color:'#6b7074'}),0,14.4,3.25)}
  return g};
 const dsub=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 // DE-9 socket with chrome shell and two jack posts
 P.de9=()=>{const g=new T.Group;const sh=P.shape(dsub(20,11.6,2,2.6));const o=P.holed(sh,[dsub(17,8.7,1.7,1.8).reverse()],3.6,CHR,.35);g.add(o);g.add(pl(dsub(17.2,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));
  for(let i=0;i<9;i++){const x=i<5?-5.5+i*2.75:-4.12+(i-5)*2.75,y=i<5?1.5:-1.4;put(g,rg(.95,.5,.25,GOLD),x,y,3);put(g,cy(.5,.1,HOLE),x,y,3)}
  for(const a of [-1,1]){const h=cy(2.9,2.6,NI2,{seg:6});put(g,h,a*12.45,0,0);put(g,rg(2.3,1.35,1.5,CHR),a*12.45,0,2.6);put(g,cy(1.35,.2,HOLE),a*12.45,0,3.2)}return g};
 // RJ45 jack; up = contacts at the top (4K Pro)
 P.rj45=up=>{const g=new T.Group,i=new T.Group;g.add(rb(18.6,12,.2,.4,HOLE));const sh=P.shape(P.rr(18,11.4,.5));const op=[[-6.2,-4.6],[6.2,-4.6],[6.2,2.6],[3.2,2.6],[3.2,4],[1.7,4],[1.7,5],[-1.7,5],[-1.7,4],[-3.2,4],[-3.2,2.6],[-6.2,2.6]];i.add(P.holed(sh,[op.slice().reverse()],1,k.mat('#a9acae',{metalness:.9,roughness:.35}),.1));
  put(i,rb(13,9.9,.3,.2,HOLE),0,0,.05);for(let n=0;n<8;n++)put(i,bx(.55,3,.5,GOLD),-3.57+n*1.02,-2.9,.35);if(up)i.rotation.z=Math.PI;g.add(i);
  const t=up?4.3:4.1;put(g,rb(2.2,2,.25,.2,k.mat(up?'#8a7a1e':'#26402e',{roughness:.4})),-7.6,t,1);put(g,rb(2.2,2,.25,.2,k.mat(up?'#2f8a3a':'#5a4d22',{roughness:.4})),7.6,t,1);return g};
 const hd=(w,h,c)=>{const a=w/2,b=h/2;return [[-a,b],[a,b],[a,-b+c+1],[a-c*1.1,-b+1],[a-c*1.4,-b],[-a+c*1.4,-b],[-a+c*1.1,-b+1],[-a,-b+c+1]]};
 P.hdmi=()=>{const g=new T.Group;g.add(rb(16,6.8,.15,.5,HOLE));g.add(P.holed(P.shape(hd(15.2,5.9,1.3)),[hd(14.2,4.9,1.2).reverse()],1.2,CHR,.12));g.add(pl(hd(14.4,5.1,1.2),.2,HOLE));put(g,bx(10.4,1.2,1,k.mat('#1b1c1e')),0,-.2,.2);for(let i=0;i<10;i++)put(g,bx(.45,.25,1.05,GOLD),-4.5+i,-.75,.2);for(const x of [-2.6,2.6])put(g,bx(1.6,.5,.9,NI2),x,2.2,.2);return g};
 P.usbc=()=>{const g=new T.Group;g.add(rb(9.6,3.9,.15,1.9,HOLE));put(g,fr(9,3.3,1.1,.35,1.6,k.mat('#c3c6c8',{metalness:.85,roughness:.3})),0,0,.1);put(g,rb(8.2,2.5,.15,1.2,HOLE),0,0,.15);put(g,rb(6.6,.75,.8,.3,k.mat('#17181a')),0,0,.3);for(let i=0;i<8;i++)put(g,bx(.3,.1,.7,GOLD),-2.4+i*.69,.42,.35);return g};
 // IEC C14 mains inlet standing on its side
 P.iec=()=>{const g=new T.Group;g.add(rb(23.8,31,1.4,.8,PLB,.3));const o=[[-8.2,-11.4],[-7.4,-12.2],[4.2,-12.2],[8.2,-8.2],[8.2,8.2],[4.2,12.2],[-7.4,12.2],[-8.2,11.4]];put(g,pl(o,.12,HOLE),0,0,1.4);put(g,P.holed(P.shape(o.map(p=>p.map(v=>v*1.05))),[o.slice().reverse()],.5,k.mat('#232528',{roughness:.5}),.1),0,0,1.35);
  for(const [x,y] of [[-1.8,6.9],[2.2,0],[-1.8,-6.9]])put(g,bx(4,1.9,1.8,NI),x,y,1.5);return g};
 // locking 12V barrel socket
 P.barrel=()=>{const g=new T.Group;g.add(rg(5.2,3.7,2.6,CHR));put(g,cy(3.7,.2,HOLE));for(const a of [.6,-2.5]){const b=bx(1.6,.7,.4,HOLE);b.rotation.z=a;put(g,b,Math.cos(a)*4.4,Math.sin(a)*4.4,2.45)}put(g,rg(3,1.9,2,NI2),0,0,.2);put(g,cy(.9,2.2,NI),0,0,.2);return g};
 P.phones=()=>{const g=new T.Group;g.add(rg(4.9,3.5,1.1,CHR));put(g,rg(5.4,4.8,.3,BLK),0,0,0);g.add(cy(3.5,.15,HOLE));return g};
 // honeycomb vent, w x h area; drawn as one instanced mesh
 P.vent=(w,h,p=3.75)=>{const geo=new T.CylinderGeometry(u(p*.5),u(p*.5),u(.12),6);geo.rotateX(Math.PI/2);const dy=p*.86,nx=Math.floor(w/p),ny=Math.floor(h/dy)+1,m=new T.InstancedMesh(geo,k.mat('#040405',{roughness:1,metalness:0}),nx*ny),q=new T.Matrix4;let i=0;for(let r=0;r<ny;r++)for(let c=0;c<nx;c++){q.makeTranslation(u((c-(nx-1)/2)*p+(r%2?p/4:-p/4)),u((r-(ny-1)/2)*dy),0);m.setMatrixAt(i++,q)}return m};
 // shapes for the symbols on the buttons
 P.sym=(kind,c,z,f=1)=>{const g=new T.Group,q=pts=>{const o=k.mesh(new T.ShapeGeometry(P.shape(pts.map(p=>p.map(v=>v*f)))),ink(c));flat(o);o.material.side=T.DoubleSide;g.add(o)},tri=(x,d,r=1.55)=>q([[x,-r],[x+d*r*1.55,0],[x,r]]),bar=x=>q([[x,-1.55],[x+.45,-1.55],[x+.45,1.55],[x,1.55]]);
  if(kind=='play')tri(-1.1,1,1.6);if(kind=='rew'){tri(0,-1,1.4);tri(2.4,-1,1.4)}if(kind=='ffwd'){tri(0,1,1.4);tri(-2.4,1,1.4)}if(kind=='next'){tri(-1.5,1);bar(1.1)}if(kind=='prev'){tri(1.5,-1);bar(-1.55)}if(kind=='stop')q([[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]]);
  if(kind=='rec'){const o=k.mesh(new T.CircleGeometry(u(1.45*f),28),ink(c));flat(o);g.add(o)}
  if(kind=='eject'){q([[-1.7,-.5],[1.7,-.5],[0,1.7]]);q([[-1.7,-1.6],[1.7,-1.6],[1.7,-1.05],[-1.7,-1.05]])}
  if(kind=='spk')q([[-1.5,-.7],[-.7,-.7],[.8,-1.8],[.8,1.8],[-.7,.7],[-1.5,.7]]);
  g.position.z=u(z);return g};
 const tint=(o,c)=>o.traverse(m=>m.material&&m.material.color.copy(C(c)));
 // square backlit deck button: metal frame, soft-edged cap
 P.big=(kind,o)=>{const g=new T.Group;g.add(rb(12.1,12.1,1.4,1.6,k.mat('#85888b',{metalness:.7,roughness:.4}),.3));g.add(rb(11.7,11.7,1.5,1.5,BLK));const cap=rb(11,11,3.9,1.5,k.mat(o.off,{roughness:.45,metalness:0}),.7);g.add(cap);const face=P.glow(9.7,9.7,3.98,1.1,o.off);g.add(face);const sg=kind&&P.sym(kind,o.ic,4.05);if(sg)g.add(sg);if(o.text)put(g,P.text(o.text,2,{color:'#1f2225'}),0,0,4.05);
  if(o.lamp)P.lit.push(L=>{const v=!!L[o.lamp];face.material.color.copy(C(v?o.on:o.off));if(cap.material.emissiveIntensity<.5||1)cap.material.color.copy(C(v?o.on:o.off));if(sg)tint(sg,v?o.icOn:o.ic)});return g};
 // small black button with white printing
 P.small=(w,h,t,o={})=>{const g=new T.Group;g.add(rb(w+.9,h+.9,.35,1.3,HOLE));g.add(rb(w,h,2,1.1,k.mat('#1d1f21',{roughness:.5,metalness:0}),.45));const f=P.glow(w-1.3,h-1.3,2.04,.7,'#1d1f21');g.add(f);if(o.sym)g.add(P.sym(o.sym,o.c||'#eceeee',2.1,o.f||1));else put(g,P.text(t,o.h||1.9),0,0,2.1);if(o.lamp)P.lit.push(L=>f.material.color.copy(C(L[o.lamp]?(o.on||'#2f6fd0'):'#1d1f21')));return g};
 // turned dial: knurled skirt, bevel, dished face
 P.dial=(r,H,o={})=>{const g=new T.Group,h=H-1.7,al=k.mat(o.c||'#1c1e20',{metalness:.55,roughness:.38});g.add(cy(r,h*.72,al,{seg:72}));const n=o.n||90,geo=new T.BoxGeometry(u(r*.028),u(r*.035),u(h*.6));const im=new T.InstancedMesh(geo,al,n),q=new T.Matrix4,e=new T.Euler;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;q.makeRotationZ(a);q.setPosition(u(Math.cos(a)*r),u(Math.sin(a)*r),u(h*.36));im.setMatrixAt(i,q)}g.add(im);
  put(g,cy(r,h*.28,al,{seg:72,top:r*(o.t||.78)}),0,0,h*.72);const f=r*(o.t||.78);put(g,rg(f,f*.92,1.7,al),0,0,h);
  const pts=[];for(let i=0;i<=10;i++)pts.push(new T.Vector2(u(f*.92*i/10),u(-1.6*(1-(i/10)**2))));const d=new T.Mesh(new T.LatheGeometry(pts,56),k.mat('#45484c',{metalness:.25,roughness:.4,side:T.DoubleSide}));d.rotation.x=Math.PI/2;put(g,d,0,0,h+1.65);
  if(o.dimple)put(g,cy(o.dimple,.25,k.mat('#0e0f10')),0,f*.55,h-.9);return g};
 // rubber foot, seen from the side it tapers
 P.foot=(r=10,h=3.4)=>{const g=new T.Group;const c=cy(r*.82,h,k.mat('#0d0e0f',{roughness:.9,metalness:0}),{top:r});c.rotation.x=0;g.add(c);return g};
 // SD card slot with status light. round: HD Mini style light
 P.sd=(key,o={})=>{const g=new T.Group;g.add(fr(3.6,25.8,.25,.18,.5,BLK));g.add(rb(3.3,25.4,.12,.4,HOLE));for(const y of [-3.9,3.9])put(g,bx(2.6,.25,.2,k.mat('#33363a')),0,y,.1);
  const c=new T.Group;put(c,rb(2.1,24,1.9,.3,k.mat('#24527e',{roughness:.5,metalness:0})),0,0,0);put(c,bx(1.7,23,.05,k.mat('#3f77a8')),0,0,1.9);g.add(c);P.lit.push((L,S)=>c.visible=S.slots[key].on);return g};
 P.led=(key,round)=>{const o=round?flat(cy(1.05,.35,ink('#3c4043'),{seg:24})):P.glow(3,1.5,.35,.75,'#3c4043');const g=new T.Group;g.add(round?cy(1.3,.12,HOLE):rb(3.4,1.9,.12,.95,HOLE));g.add(o);P.lit.push(L=>o.material.color.copy(C(['#3c4043','#27e06a','#ff1e14'][L.slot[key]?.c||0])));return g};
 // 2.5 inch bay: light frame, recessed door with finger cut-outs, SATA connector, SSD seen edge-on
 P.ssd=key=>{const g=new T.Group,W=88.4,H=29.4;
  const cut=[[-37,-6.9],[-18.5,-6.9],[-15.5,-10.4],[15.5,-10.4],[18.5,-6.9],[37,-6.9],[37,6.9],[18.5,6.9],[15.5,10.4],[-15.5,10.4],[-18.5,6.9],[-37,6.9]];
  g.add(P.holed(P.shape(P.rr(W-4.4,H-4.4,3.2)),[cut.slice().reverse()],1.6,k.mat('#17181a',{roughness:.45,metalness:.2}),.4));g.add(pl(cut,.1,HOLE));
  const c=new T.Group;put(c,rb(40,7,.6,.5,k.mat('#0c0d0e')),2,-1,0);put(c,bx(31,2.2,1.3,k.mat('#1c1e20')),2.5,-.4,.3);put(c,bx(9,.8,1.4,GOLD),-6,-.4,.3);put(c,bx(16,.8,1.4,GOLD),8,-.4,.3);g.add(c);
  const d=new T.Group;d.add(rb(70,8.7,2.6,1,k.mat('#c9cccd',{metalness:.6,roughness:.35}),.4));for(let i=0;i<3;i++)put(d,bx(66,.25,.06,k.mat('#8d9193')),0,-2.2+i*2.2,2.6);g.add(d);
  // bezel light, 84 pieces following the rounded frame
  const path=P.rr(W-2.4,H-2.4,4.2,0,0,10),pts=path.map(p=>new T.Vector2(p[0],p[1])).reverse();pts.push(pts[0].clone());let tot=0;const ln=[0];for(let i=1;i<pts.length;i++){tot+=pts[i].distanceTo(pts[i-1]);ln.push(tot)}
  const at=q=>{q=(q%tot+tot)%tot;let i=1;while(ln[i]<q)i++;const t=(q-ln[i-1])/((ln[i]-ln[i-1])||1);return pts[i-1].clone().lerp(pts[i],t)};
  const n=84,seg=[],st=tot/n;for(let i=0;i<n;i++){const a=at(i*st),b=at((i+1)*st),m=a.clone().add(b).multiplyScalar(.5),o=P.glow(a.distanceTo(b)+.5,2.3,1.9,.1,'#101113');o.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);put(g,o,m.x,m.y,0);seg.push(o)}
  P.lit.push((L,S)=>{const on=S.slots[key].on;d.visible=on;c.visible=!on;const q=L.slot[key]||{c:0},base=C(['#101113','#22dd66','#ff2a22'][q.c]),dim=C('#0c2214');seg.forEach((o,i)=>{o.material.color.copy(base);if(q.spin){const f=((i/n-S.t*.5*Math.sign(q.spin)*Math.min(3,Math.abs(q.spin)))%1+1)%1;o.material.color.lerp(dim,q.spin>0?1-f:f)}})});return g};
 // soft lights behind the device so the back and sides read as clearly as the front
 P.backlight=root=>{for(const [x,y,z,i] of [[-9,.6,-16,.4],[9,.6,-16,.4],[16,.5,-2,.45],[-16,.5,-2,.45]]){const l=new T.PointLight('#ffffff',i,0,0);l.position.set(x,y,z);root.add(l)}};
 // convert screen colours to linear once, keep lights and displays free of tone mapping
 P.finish=root=>{const done=new Set;root.traverse(o=>{const m=o.material;if(!m||done.has(m))return;done.add(m);if(m.map){m.map.encoding=T.sRGBEncoding;m.toneMapped=false}else m.color.convertSRGBToLinear();if(o.userData.ink)m.toneMapped=false});k.screens.forEach(f=>f({}))};
 // closed body through a stack of outlines; each level is a list of [x,y,z] in mm, same count, counter-clockwise seen from the last level
 P.skin=(L,m)=>{const v=[],n=L[0].length,q=(a,b,c)=>v.push(...a.map(u),...b.map(u),...c.map(u));for(let l=0;l<L.length-1;l++)for(let i=0;i<n;i++){const j=(i+1)%n,a=L[l][i],b=L[l][j],c=L[l+1][i],d=L[l+1][j];q(a,b,c);q(b,d,c)}
  const cap=(R,f)=>{const c=[0,1,2].map(k=>R.reduce((s,p)=>s+p[k],0)/n);for(let i=0;i<n;i++)f?q(c,R[i],R[(i+1)%n]):q(c,R[(i+1)%n],R[i])};cap(L[0],0);cap(L[L.length-1],1);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material.side=T.DoubleSide;return o};
 // big search dial: neck, skirt with slanted grip lines, bevel, ring, flat face with a finger dimple. r = skirt radius
 P.jogdial=(r=30.2,h=18)=>{const g=new T.Group,al=P.dark('#0f1012',.38),f=P.dark('#0b0c0e',.45);g.add(cy(16.5,3,BLK));put(g,cy(r-.4,h-5,al,{seg:96}),0,0,1.8);const n=100,geo=new T.BoxGeometry(u(.55),u(.9),u(h-5.6)),im=new T.InstancedMesh(geo,al,n),q=new T.Matrix4,e=new T.Matrix4;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;q.makeRotationZ(a);e.makeRotationX(.42);q.multiply(e);q.setPosition(u(Math.cos(a)*(r-.35)),u(Math.sin(a)*(r-.35)),u(1.8+(h-5)/2));im.setMatrixAt(i,q)}g.add(im);
  put(g,cy(r,1,al,{seg:96}),0,0,h-3.6);put(g,cy(r,2.4,al,{seg:96,top:27.2}),0,0,h-2.6);put(g,rg(27.2,26.5,.5,k.mat('#53565a',{metalness:.7,roughness:.35})),0,0,h-.4);
  const dx=-11.8,dy=11.2,dr=7.7,pts=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2;pts.push([Math.cos(a)*26.5,Math.sin(a)*26.5])}const hole=[];for(let i=0;i<40;i++){const a=-i/40*Math.PI*2;hole.push([dx+Math.cos(a)*dr,dy+Math.sin(a)*dr])}
  put(g,P.holed(P.shape(pts),[hole],.4,f,0),0,0,h-.3);const lp=[];for(let i=0;i<=12;i++){const x=i/12;lp.push(new T.Vector2(u(dr*x),u(-2.6*(1-x*x))))}const d=new T.Mesh(new T.LatheGeometry(lp,48),k.mat('#2e3135',{metalness:.35,roughness:.34,side:T.DoubleSide}));d.rotation.x=Math.PI/2;put(g,d,dx,dy,h+.1);return g};
 // SD slot lying flat, with card
 P.sdflat=key=>{const g=new T.Group;g.add(rb(27.2,5.5,1.4,1.4,k.mat('#0e0f11',{roughness:.5}),.3));put(g,rb(25.4,3.3,.1,.5,HOLE),0,0,1.41);for(const x of [-12,12])put(g,bx(.5,2.4,.2,NI2),x,-.2,1.45);const c=new T.Group;put(c,rb(24,2.1,1.7,.3,k.mat('#24527e',{roughness:.5,metalness:0})),0,-.2,1.4);put(c,bx(23,1.5,.05,k.mat('#3f77a8')),0,-.2,3.1);g.add(c);P.lit.push((L,S)=>c.visible=S.slots[key].on);return g};
 // 6.35 mm headphone jack with hex nut
 P.jack=()=>{const g=new T.Group;const h=cy(7.9,2.2,NI,{seg:6});g.add(h);put(g,rg(6.3,3.4,4.2,CHR));put(g,rg(6.6,5.9,.5,NI2),0,0,2.2);put(g,cy(3.4,.2,HOLE),0,0,2.3);return g};
 // side opening with slanted bars. c = four corners [x,y] in mm: top left, top right, bottom right, bottom left
 P.slats=(c,n=13)=>{const g=new T.Group,at=(f,b)=>{const [a,d]=b?[c[3],c[2]]:[c[0],c[1]];return [a[0]+(d[0]-a[0])*f,a[1]+(d[1]-a[1])*f]},cc=c.reduce((s,p)=>[s[0]+p[0]/4,s[1]+p[1]/4],[0,0]);g.add(pl([c[3],c[2],c[1],c[0]].map(p=>p[0]!=null&&p),.12,HOLE));
  for(let i=0;i<n;i++){const a=(i+.62)/n,b=(i+1)/n-.02;if(b>1)break;const q=[at(a,1),at(b,1),at(b,0),at(a,0)];g.add(pl(q,.3,k.mat('#24262a',{roughness:.6})))}
  return g};
 return P}
