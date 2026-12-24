// AJA RovoCam, 3D model. s = scene units per millimetre. x = to the right seen from the front, y = up from the bottom, z = forward; the front is z = 74.95.
// Sizes from the drawings on p. 10 of the manual; the rear from the photo on p. 9 and AJA's product photo.
const build=k=>{
 const s=.052,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,part=(id,g,q={})=>k.part(id,g,{zoom:4.2,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),body=M('#1d1c1b',.62,.25),gap=M('#0b0b0b',.7,0),blk=M('#0e0e0f',.5,.1),met=M('#1d1d1e',.4,.4),INK='#e9ebea';
 const root=k.group(null,0,0,0),O=k.group(root,0,u(-38),0),HL=74.95;
 // camera body turns over around its own middle; the tripod plate stays below
 const S=k.group(O,0,u(39.5),0),C=k.group(S,0,u(-39.5),0);
 const arc=(x,y,r,a0,a1,n=7)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [x+Math.cos(a)*r,y+Math.sin(a)*r]}),circ=(x,y,r,n=72)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return [x+Math.cos(a)*r,y+Math.sin(a)*r]});
 // outline seen from the front: flat top and bottom, sloping to round corners. d = smaller by d
 const outl=(d=0,groove=0)=>{const q=[[19,79],[23,78.75],[26,78.2],[29.5,77.25],...arc(31.3,72.3,4.2,70,0,8)].map(([x,y])=>[x,y-39.5]),half=[...q];if(groove)half.push([35.5,.35],[34.4,.35],[34.4,-.75],[35.5,-.75]);half.push(...q.slice().reverse().map(([x,y])=>[x,-y]));
  const all=[...half,...half.slice().reverse().map(([x,y])=>[-x,y])],f=[1-d/35.5,1-d/39.5];return all.map(([x,y])=>[x*f[0],39.5+y*f[1]]).reverse()};
 // ---- case between the two end plates
 {const g=new T.Group;put(g,P.holed(outl(.05,1),[outl(3.4)],140.3,body,.15),0,0,-70.15);put(g,P.holed(outl(.9),[outl(3.2)],146,gap,0),0,0,-73);put(g,bx(64,72,1,HOLE),0,39.5,20);C.add(g);part('case',g,{zoom:9,n:[-1,.35,.5],at:[u(-35),u(45),0]})}
 const face=(z,back)=>{const F=k.group(C,0,0,u(z));if(back)F.rotation.y=Math.PI;return F};
 const torx=()=>{const g=new T.Group;g.add(rg(3.45,2.9,.12,gap));put(g,cy(2.85,.35,M('#3a3b3c',.32,.6),{top:2.5}));put(g,cy(1.2,.05,HOLE,{seg:6}),0,0,.36);put(g,rg(1.4,1.2,.08,M('#55575a',.3,.7)),0,0,.34);return g};
 // ---- front
 const F=face(HL),LY=40.5;
 {const g=new T.Group;put(g,P.holed(outl(),[circ(0,LY,31.2)],3.7,body,.35),0,0,-3.9);for(const x of [-31.2,31.2])for(const y of [6.6,72.5])put(g,torx(),x,y,.12);F.add(g);part('fplate',g,{zoom:6,at:[u(31),u(72),0]})}
 {const g=new T.Group,la=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(u(p[0]),u(p[1]))),96),m);o.rotation.x=Math.PI/2;g.add(o);m.side=T.DoubleSide;return o};
  la([[31.4,-.1],[29.6,-1.9],[29.6,-2.6]],M('#38342f',.45,.35));la([[29.6,-2.4],[28.6,-2.4],[28.6,-1.9],[27.3,-1.9],[27.3,-4],[26.2,-4.2],[26.2,-6],[25,-6.2],[25,-8],[23.8,-8.2],[23.8,-10],[22.4,-10.3],[22.4,-12],[20.4,-12.4],[20.4,-14]],P.dk('#0c0c0d',.5));
  // glass: coatings in green and blue as in the product photo
  const cv=document.createElement('canvas');cv.width=cv.height=512;const q=cv.getContext('2d'),R=(r,c)=>{q.fillStyle=c;q.beginPath();q.arc(256,256,r*256/20.6,0,7);q.fill()};R(20.6,'#030807');const lg=q.createLinearGradient(0,40,0,480);lg.addColorStop(0,'#1d2e29');lg.addColorStop(.42,'#0b120f');lg.addColorStop(.58,'#0f251b');lg.addColorStop(1,'#091d25');R(19.3,lg);R(15.4,'#050a09');const l2=q.createLinearGradient(0,90,0,420);l2.addColorStop(0,'#2e4840');l2.addColorStop(.45,'#0e1a15');l2.addColorStop(.6,'#173d29');l2.addColorStop(1,'#0e2d24');R(14.6,l2);R(9.4,'#050908');const l3=q.createLinearGradient(0,150,0,360);l3.addColorStop(0,'#162521');l3.addColorStop(1,'#0d251a');R(8.7,l3);R(6,'#060807');R(5.2,'#0d1211');R(3.4,'#020303');R(2,'#090d16');
  const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const d=k.mesh(new T.CircleGeometry(u(20.6),72),new T.MeshStandardMaterial({map:tx,roughness:.35,metalness:.1}));put(g,d,0,0,-13.6);
  const dome=k.mesh(new T.SphereGeometry(u(34),64,24,0,Math.PI*2,0,.647),new T.MeshPhysicalMaterial({color:'#9fd8c6',transparent:true,opacity:.13,roughness:.04,metalness:0,clearcoat:1,reflectivity:.9,depthWrite:false}));dome.rotation.x=Math.PI/2;dome.castShadow=false;put(g,dome,0,0,-13.6-34*Math.cos(.647));put(F,g,0,LY,0);part('lens',g,{zoom:7.5})}
 // ---- rear: x is mirrored
 const R=face(-HL,1),lab=(t,x,y,h=2.5,o={})=>put(R,P.text(t,h,{color:INK,w:500,...o}),x,y,.12);
 const logo=(par,cx,cY,w,z=.12)=>{const c=document.createElement('canvas');c.width=960;c.height=230;const q=c.getContext('2d');q.fillStyle=INK;R_LOGO(q,480,101,950);const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(u(w),u(w*230/960)),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false}));P.flat(m);put(par,m,cx,cY,z)};
 {const g=new T.Group,OPEN=P.rr(15.2,28.8,2,-18.3,36.2),RJ=P.rr(16.4,17,.8,.2,30.5);put(g,P.holed(outl(),[OPEN,RJ,circ(18.3,35.9,3.7,32),circ(18.3,25.3,3.7,32),circ(-18.1,14,.85,20),circ(0,14,.85,20)],3.7,body,.35),0,0,-3.9);for(const x of [-31.2,31.2])for(const y of [6.3,72.5])put(g,torx(),x,y,.12);R.add(g);part('rplate',g,{zoom:6,at:[0,u(61),0]});
  put(R,bx(60,60,.2,HOLE),0,40,-15)}
 logo(R,0,71,28.4);lab('RovoCam',0,61.4,4.7,{w:600});lab('+',-22.4,53.1,3);lab('-',-13.8,53.1,3.4);lab('12 VDC',-18.1,17.9);lab('HDBaseT',0,17.9);lab('MIC',27.1,35.9,2.4);lab('RS-232',28.3,25.3,2.2);
 // power: pin header low in the opening
 const GR=P.dk('#0b7320',.6),GR2=P.dk('#085217',.65),plug=new T.Group;
 {const g=new T.Group;put(g,P.holed(P.rr(12.4,8.8,.5),[P.rr(10.8,7,.4)],7,GR,.12),0,0,-9);put(g,bx(12,8.4,.3,GR2),0,0,-9);for(const x of [-2.54,2.54]){put(g,cy(.5,5,NI),x,-.2,-7.6);put(g,bx(1.6,.7,5.4,GR2),x,3.4,-5)}put(R,g,-18,27.8,0);part('dc',g,{zoom:4})}
 {const g=plug;put(g,rb(12.6,15.5,13,.5,GR,.25),0,0,-6.6);for(const x of [-2.6,2.6]){put(g,P.holed(P.rr(4.2,5,.3),[P.rr(3.2,4,.2)],.3,GR2,.05),x,-3.4,6.4);put(g,bx(3.1,3.9,.06,HOLE),x,-3.4,6.45);const t=new T.Group;t.rotation.x=-Math.PI/2;t.add(cy(1.9,.1,HOLE));t.add(cy(1.6,.16,NI2));put(t,bx(2.6,.45,.05,HOLE),0,0,.17);put(g,t,x,7.75,1.6)}put(g,bx(.35,15,.1,GR2),0,0,6.45);put(R,g,-18.1,30.2,0);part('plug',g,{zoom:4})}
 {const g=new T.Group;g.add(P.rj45(16,16.6,'#4d5053','#4d5053'));for(const x of [-5.1,5.1])put(g,bx(1.7,1.7,.1,HOLE),x,-6.4,1.62);put(R,g,.2,30.5,-1.5);part('hdb',g,{zoom:4})}
 for(const [id,y] of [['mic',35.9],['rs',25.3]]){const g=new T.Group;g.add(rg(4.15,3.65,.15,gap));put(g,rg(3.6,1.9,.5,P.dk('#232426',.55)),0,0,-.1);put(g,cy(1.95,.1,HOLE),0,0,-.4);put(g,rg(2.1,1.8,.1,NI2),0,0,.36);put(R,g,18.3,y,.1);part(id,g,{zoom:3.4})}
 for(const [id,x] of [['pled',-18.1],['lled',0]]){const g=new T.Group;g.add(rg(1.05,.8,.06,gap));put(g,cy(.8,.05,HOLE),0,0,-1);put(R,g,x,14,.12);part(id,g,{zoom:3})}
 // ---- AJA on both sides
 for(const q of [-1,1]){const g=k.group(C,u(q*35.5),0,0);g.rotation.y=q*Math.PI/2;logo(g,0,65.7,28.6,.1)}
 // ---- holes in the top and bottom, and the cold shoe
 const mate=(y,up)=>{const g=k.group(C,0,u(y),0);g.rotation.x=up?-Math.PI/2:Math.PI/2;return g},py=(d,up)=>(up?-1:1)*(HL-d);
 for(const up of [1,0]){const g=mate(up?79:0,up),h=new T.Group,f=(x,d,r,th)=>{const y=py(d,up);if(th)put(h,rg(r+.55,r,.08,gap),x,y,.05);put(h,cy(r,.06,HOLE),x,y,.02);if(th)put(h,rg(r,r*.8,.05,NI2),x,y,.06)};for(const x of [-12.5,12.5])for(const d of [58.95,87.95])f(x,d,1.42,1);f(0,74.95,3.57);f(0,96.92,5.16);if(up){f(-4.85,139.8,1.09,1);f(4.85,130.1,1.09,1)}g.add(h);part('holes',h,{zoom:5.5,at:[0,u(py(78,up)),0]})}
 {const g=new T.Group,th=.75,W=10.4,H=4.4,L=19,prof=[...arc(-W+1.6,1.6,1.6,270,180,6),...arc(-W+1.6,H-1.6,1.6,180,90,6),[-6.5,H]],inn=prof.map(([x,y])=>[x,y]);
  const off=(p,d)=>p.map((a,i)=>{const b=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],x=c[0]-b[0],y=c[1]-b[1],l=Math.hypot(x,y)||1;return [a[0]+y/l*d,a[1]-x/l*d]});
  const rail=[...prof,...off(inn,th).reverse()],full=pts=>pl(pts,L,P.dk('#111112',.3),.08);const mk=m=>{const p=m?rail.map(([x,y])=>[-x,y]).reverse():rail;let A=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1]});return full(A<0?p.slice().reverse():p)};
  put(g,mk(0),0,0,0);put(g,mk(1),0,0,0);put(g,bx(17.8,th,L,P.dk('#111112',.3)),0,th/2,L/2);for(const [x,z] of [[-4.85,14.85-4.85],[4.85,14.85+4.85]]){const t=new T.Group;t.rotation.x=-Math.PI/2;t.add(P.screw(1.9,.6));put(g,t,x,th,z-5.35)}
  put(C,g,0,79,-HL+5.35);part('shoe',g,{zoom:4.4,at:[0,u(3),u(9)],n:[-.5,.75,-1]})}
 // ---- tripod plate: 37.67 x 53.67 x 8 mm, sides at 80 degrees. The smaller face is down
 {const g=new T.Group,CZ=HL-(52.6+53.67/2),L=[],rr=(w,h,r,y)=>[...arc(w/2-r,h/2-r,r,0,90,6),...arc(-w/2+r,h/2-r,r,90,180,6),...arc(-w/2+r,-h/2+r,r,180,270,6),...arc(w/2-r,-h/2+r,r,270,360,6)].map(([x,z])=>[x,z,y]);
  L.push(rr(37.67-2.6,53.67-2.6,6,-8),rr(37.67-2.2,53.67-2.2,6.2,-7.5),rr(37.67-.3,53.67-.3,7,-.6),rr(37.67,53.67,7,0));
  const h=new T.Group;h.rotation.x=Math.PI/2;const L2=L.map(r=>r.map(([x,z,y])=>[x,z,-y])).reverse();const b=P.skin(L2,M('#1b1b1c',.5,.3));h.add(b);
  const f=(id,x,d,r,th)=>{const q=new T.Group;if(th)q.add(rg(r+.5,r-.35,.1,NI2));q.add(cy(r,.06,HOLE));put(h,q,x,(HL-d)-CZ,8.02);return q};
  const pts={t38:f(0,0,96.92,4.3,1),t14:f(0,0,74.95,2.8,1),pin:f(0,0,82.7,2.61)};f(0,0,60.7,2.61);
  for(const x of [-12.5,12.5])for(const d of [58.95,87.95]){const q=f(0,x,d,2.78);put(q,cy(2.55,.1,met),0,0,.02);put(q,rg(2.5,1.2,.06,NI2),0,0,.1);put(q,cy(1.15,.06,HOLE,{seg:6}),0,0,.13)}
  g.add(h);put(O,g,0,0,CZ);part('tplate',g,{zoom:5,at:[0,u(-8),0],n:[-.5,-.75,.6]});part('t38',pts.t38,{zoom:3.4,n:[-.25,-1,.35]});part('t14',pts.t14,{zoom:3.4,n:[-.25,-1,.35]})}
 let last='';const upd=st=>{const w=st?.plate?1:0,p=st&&'pow' in st?st.pow:1,key=w+'|'+p;if(key==last)return;last=key;S.rotation.z=w?Math.PI:0;plug.visible=!!p};upd({pow:1});
 k.screens.push(upd);
 P.backlight&&P.backlight(root)};
function R_LOGO(q,x,y,w){const h=w*.205,z=pts=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])}
