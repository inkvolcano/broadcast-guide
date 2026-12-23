/* Insta360 Ace Pro 2, 3D model. Scale: 0.1 unit per mm.
   Official size: 71.9 x 52.2 x 38 mm (W x H x D). Outlines measured from the maker's square-on front and back drawings and the bottom drawing
   (manual page 4 and online manual). Finish from the maker's product photos.
   Inside: x to the right seen from the front, y = height in mm from the bottom, z = depth in mm from the back of the screen. +z is the lens side. */
const A2={door:{open:'Open the covers',close:'Close the covers',set(){}}};
A2.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-26.1,-19);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const noise=canvas(64,64,(g,w)=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#777';g.fillRect(0,0,w,w);for(let i=0;i<700;i++){g.fillStyle=r()>.5?'#999':'#555';g.fillRect(r()*w,r()*w,1.6,1.6)}});
 const knurl=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(x-8,y-8,16,16)}});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const ext=(s,d,m,b)=>{const P=s.getPoints(40).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>1e-3);if(P[0].distanceTo(P[P.length-1])<1e-3)P.pop();const n=P.length,off=(e,z)=>P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],x=c.x-a.x,y=c.y-a.y,l=Math.hypot(x,y)||1;return [p.x-y/l*e,p.y+x/l*e,z]});const g=new T.Group,close=r=>[...r,r[0]];const R=[];for(let i=0;i<=6;i++){const t=i/6*PI/2;R.push(close(off(b*(1-Math.cos(t)),d-b+b*Math.sin(t))))}g.add(grid([close(off(0,0)),...R].reverse(),m));const c=k.mesh(new T.ShapeGeometry(new T.Shape(off(b,0).map(p=>new T.Vector2(p[0],p[1])))),m);c.position.z=d;g.add(c);return g};
 const rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);
 const soft=(p,r,d,m,b=.03,holes=[])=>{const f=(p,r)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],R=Array.isArray(r)?r[i]:r,u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*R/l,q[1]+(w[1]-q[1])*R/l]},e=u(b,a),g=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],g[0],g[1])}s.closePath();return s};const s=f(p,r);for(const h of holes)s.holes.push(new T.Path(f(h,r).getPoints(8)));return k.ext(s,d,m,b)};
 noise.repeat.set(.2,.2);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.66,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.55,...o});m.color.convertSRGBToLinear();return m};
 const SHELL=mk('#303133',{bumpMap:noise,bumpScale:.035}),SMOOTH=mk('#2b2c2e'),SLAB=mk('#36373a',{roughness:.5,metalness:.25}),DARK=mk('#17181a'),STRIP=mk('#3b3d40',{roughness:.45,metalness:.3}),KNURL=mk('#232426',{bumpMap:knurl,bumpScale:.05}),HOLE='#050506',LINE='#121314',RED=k.mat('#b3161b',{roughness:.5,emissive:'#b3161b',emissiveIntensity:.05}),GLASS=k.mat('#070809',{roughness:.12,metalness:.1,envMapIntensity:.5});
 const W=35.95,H=52.2,R=9.5,arc=(cx,cy,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 const poly=(p,r,n=8)=>{const o=[],m=p.length;for(let i=0;i<m;i++){const a=p[(i+m-1)%m],b=p[i],c=p[(i+1)%m],q=Array.isArray(r)?r[i]:r,u=w=>{const l=Math.hypot(w[0]-b[0],w[1]-b[1]);return [b[0]+(w[0]-b[0])*q/l,b[1]+(w[1]-b[1])*q/l]},e=u(a),f=u(c);for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*e[0]+2*s*t*b[0]+t*t*f[0],s*s*e[1]+2*s*t*b[1]+t*t*f[1]])}}return o};
 const word=(s,w,h,c)=>{const t=k.text(s,{h,color:c});t.geometry.computeBoundingBox();const b=t.geometry.boundingBox;t.scale.x=w/(b.max.x-b.min.x);return t};
 const Q=PI/2,body=[...arc(W-R,R,R,-Q,0),...arc(W-R,H-R,R,0,Q),...arc(R-W,H-R,R,Q,PI),...arc(R-W,R,R,PI,PI+Q)],shape=p=>k.shape(p);
 const Z0=9.3,Z1=24.9,UT=21.5,BT=44;

 /* ================= body ================= */
 {const b=k.plate(body,Z0-6.2,SHELL,0);put(all,b,0,0,6.2);
  const f=ext(shape(body),30.8-Z1,SHELL,3.4);put(all,f,0,0,Z1);
  const y0=R-Math.sqrt(R*R-(29.1-W+R)**2),a0=-Math.acos((29.1-W+R)/R),aT=Math.asin((BT-H+R)/R),xT=W-R+R*Math.cos(aT);
  const mid=[[29.1,y0],[29.1,2.2],[33.2,4],[33.9,5],[33.9,UT],[W,UT],...arc(W-R,H-R,R,0,Q),...arc(R-W,H-R,R,Q,PI-aT),[-xT+1.3,BT],[-xT+1.3,43.5],[7,43.5],[7,3],[-33,3],[-29.1,2],[-29.1,y0]];
  put(all,k.plate(mid,Z1-Z0,SHELL,0),0,0,Z0);
  /* line between the back part and the body, seen on the sides and the bottom */
  all.add(line([...body,body[0]].map(([x,y])=>[x*1.0005,H/2+(y-H/2)*1.0005,6.6]),.13,LINE));
  /* corners at the back, above the screen */
  const s=6.2,yb=45.35;for(const q of [1,-1]){const p=[[19.35,yb],[W-s,yb],...arc(W-s,yb-s,s,Q,.42,10),[W,yb-s+s*Math.sin(.42)],...arc(W-R,H-R,R,0,Q).filter(p=>p[1]>yb-s+3),[19.35,H]].map(([x,y])=>[x*q,y]);if(q<0)p.reverse();const e=k.plate(p,6.1,SHELL,.5);put(all,e,0,0,.3);put(all,rb(.9,3.2,1.6,.4,LINE,.1),q*19.2,48.3,.1)}}
 /* cover strips that follow the side and go round the lower corner */
 const cover=(s,top,id,deg,deco)=>{const a1=-Math.acos((29.1-W+R)/R),aT=top>H-R?Math.asin((top-H+R)/R):null,out=[...(aT?arc(W-R,H-R,R,aT,0,8):[[W,top]]),...arc(W-R,R,R,0,a1,18)].map(([x,y])=>[x+.03,y]),inn=out.map(([x,y])=>{const cy=Math.min(H-R,Math.max(R,y)),dx=x-(W-R),dy=y-cy,l=y>=R&&y<=H-R?0:Math.hypot(dx,dy);return l?[x-dx/l*1.15,y-dy/l*1.15]:[x-1.15,y]}).reverse();
  let p=[...out,...inn].map(([x,y])=>[s*x,y]);if(s>0)p=p.reverse();const piv=k.group(all,s*W,top,0),g=new T.Group;put(piv,g,-s*W,-top,0);put(g,k.plate(p,Z1-Z0-.3,SHELL,.05),0,0,Z0+.15);deco(g);k.part(id,g,{zoom:9,n:[s,0,0],at:[s*W,s>0?11:20,17]});
  for(const z of [Z0,Z1])all.add(line(out.map(([x,y])=>[s*(x+.02),y,z]),.1,LINE));all.add(line([[s*(out[0][0]+.02),top,Z0],[s*(out[0][0]+.02),top,Z1]],.1,LINE));
  return v=>piv.rotation.z=s*v*deg*PI/180};
 const tri=(w,m)=>k.plate([[-w/2,w*.35],[0,-w*.4],[w/2,w*.35]],.06,m,0);
 const openUsb=cover(1,UT,'usb-cover',86,g=>{const a=-.36,x=W-R+R*Math.cos(a),y=R+R*Math.sin(a),f=k.face(g,'rear',x,y,17.2);f.rotation.set(0,Q,0);const t=new T.Group;t.rotation.x=.36;t.add(rb(8.6,2.5,.75,.6,KNURL,.25));for(let i=0;i<9;i++)put(t,rb(.35,2.1,.25,.1,LINE,.03),(i-4)*.9,0,.62);f.add(t);const m=k.face(g,'rear',W+.03,11,17.2);m.add(tri(1.7,'#1c1d1f'))});
 const openBat=cover(-1,BT,'battery-cover',84,g=>{const f=k.face(g,'front',-W-.03,15.2,17.1),o=new T.Group;const el=(rx,ry,d,m)=>{const c=k.cyl(1,d,m);c.scale.set(rx,ry,1);return c};o.add(el(7,4.8,.12,LINE));o.add(el(6.7,4.5,.9,SMOOTH));o.add(el(5.2,3.3,1.0,DARK));put(o,tri(3.4,'#4a4c50'),0,0,1.02);f.add(o)});
 /* USB-C and card slot behind the right cover */
 {const f=k.face(all,'rear',33.9,0,0);put(f,rb(14.6,16.6,.12,.8,DARK,.03),-17.1,13,0);
  const c=new T.Group;c.add(rb(1.5,11.9,.1,.3,'#3a3c3f',.02));put(c,rb(.95,11.2,.1,.1,HOLE,.01),0,0,.03);put(f,c,-21.6,12,.12);k.part('microsd-slot',c,{zoom:6,el:-.42,az:-.25});
  const u=new T.Group,q=k.usbc();q.scale.set(8.94/.36,3.26/.15,10);q.rotation.z=Q;u.add(q);put(f,u,-16.6,12,.1);k.part('usb-port',u,{zoom:6,el:-.42,az:-.25})}
 /* battery */
 const bat=k.group(all,0,0,0);{const m=mk('#1d1e20',{roughness:.55}),e=k.plate([[-33.2,4.6],[2.6,4.6],[2.6,27],[6.4,27],[6.4,4.6],[6.4,4.6]].slice(0,1).concat([[6.4,4.6],[6.4,27],[2.6,27],[2.6,43.1],[-33.2,43.1]]),14.2,m,.4);put(bat,e,0,0,10);const t=k.plate([[-33.3,24],[-35,24.6],[-35.1,14],[-34.4,12.6],[-33.3,12.6]],6,'#3a3c3f',.05);put(bat,t,0,0,14.1);
  const L=k.face(bat,'left',-15,24,24.2);put(L,k.text('Insta360',{h:2.6,color:'#c9ccd0'}),-9,14,.04);k.part('battery',bat,{zoom:10,n:[-1,0,.2],at:[-34,22,17]})}

 /* ================= shutter button and microphone holes ================= */
 {const f=k.face(all,'top',-19.05,H,19),g=new T.Group;put(all,k.group(null,0,0,0));g.add(k.mesh((()=>{const l=new T.LatheGeometry([[7.1,-.6],[6.9,.35],[6.4,.75],[5.4,.95],[5.2,.8],[0,.7]].map(p=>new T.Vector2(...p)),64);l.rotateX(PI/2);return l})(),SMOOTH));put(g,k.ring(5.1,4.5,.06,RED),0,0,.78);f.add(k.ring(7.6,7.1,.05,LINE));f.add(g);k.part('shutter-button',g,{press:1,zoom:7,n:[0,.9,.4]})}
 const micHole=(p)=>{const g=new T.Group;g.add(k.cyl(.95,.02,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})));g.add(k.cyl(.62,.04,HOLE));p.add(g);k.part('microphones',g,{zoom:7})};
 micHole(k.face(all,'top',-7.4,H,19));micHole(k.face(all,'rear',W,29,19.3));

 /* ================= power button ================= */
 {const f=k.face(all,'rear',W,40,19.2),g=new T.Group;f.add(rb(11.4,13.2,.1,3,LINE,.03));g.add(rb(9.6,11.4,1,2.6,SMOOTH,.35));const c=k.mesh(new T.TorusGeometry(1.9,.24,8,40,PI*1.62),k.mat('#111213'));c.rotation.z=Q+PI*.19;put(g,c,0,-.2,1);put(g,rb(.55,2.2,.32,.2,'#111213',.05),0,1.5,.95);f.add(g);k.part('power-button',g,{press:1,zoom:7})}

 /* ================= front ================= */
 const F=30.8;
 {const g=k.group(all,0,0,F),p=[[-30.6,47.9],[-30.6,20.9],[-27.6,18.8],[-25.2,20.6],[-12.9,20.6],[-10.5,18.8],[-7.5,20.9],[-7.5,47.9]],r=[3,1.4,1,1.2,1.2,1,1.4,3];g.add(soft(p.map(([x,y])=>[-19.05+(x+19.05)*1.02,33.4+(y-33.4)*1.02]),r,.15,LINE,.03));const t=new T.Group;t.add(soft(p,r,.42,GLASS,.12));put(t,k.screen(13.5,18,480,A2S.front),-19.4,35.6,.44);g.add(t);k.part('front-screen',t,{zoom:8,at:[-19,35,.5]});
  const l=rb(12.2,1.35,.45,.6,RED,.12);put(g,l,-19.05,19.4,.02);k.part('front-light',l,{zoom:6})}
 /* housing round the lens */
 const GP=[[.4,45.2],[.4,23.8],[6.9,16.8],[29.2,16.8],[35.7,23.8],[35.7,45.2],[29,52.15],[7.1,52.15]].reverse(),gp=poly(GP,3.6,8),C=[18.05,34.5];
 const inside=([x,y])=>{x=Math.min(x,W-.02);y=Math.min(y,H-.02);const cx=W-R,cy=H-R;if(x>cx&&y>cy){const l=Math.hypot(x-cx,y-cy);if(l>R-.03)return [cx+(x-cx)*(R-.03)/l,cy+(y-cy)*(R-.03)/l]}return [x,y]};
 const grow=e=>gp.map((p,i)=>{const a=gp[(i+gp.length-1)%gp.length],c=gp[(i+1)%gp.length],x=c[0]-a[0],y=c[1]-a[1],l=Math.hypot(x,y)||1;let nx=y/l,ny=-x/l;if(nx*(p[0]-C[0])+ny*(p[1]-C[1])<0){nx=-nx;ny=-ny}return inside([p[0]+nx*e,p[1]+ny*e])});
 {const rows=[[26,3],[30.7,3],[31.3,2],[32.1,.9],[32.9,.25],[33.2,0]].map(([z,e])=>{const r=grow(e).map(p=>[...p,z]);return [...r,r[0]]});all.add(grid(rows,SHELL));all.add(put(new T.Group,soft(GP.map(([x,y])=>[C[0]+(x-C[0])*.99,C[1]+(y-C[1])*.99]),3.5,.3,LINE,.05),0,0,33.05))}
 {const f=k.face(all,'rear',W+.02,34.5,29.2),t=k.text('F2.6  1/1.3"  157°',{h:1.5,color:'#55585c'});t.rotation.z=Q;put(f,t,0,0,.02)}
 /* lens guard: metal rim, red ring, glass */
 {const g=k.group(all,0,0,33.3),sc=q=>GP.map(([x,y])=>{const w=35.3/2,h=35.35/2;return [C[0]+(x-C[0])*(w-q)/w,C[1]+(y-C[1])*(h-q)/h]});
  g.add(soft(GP,3.6,4.5,mk('#1f2022',{roughness:.5,metalness:.3}),.8,[sc(2.9).slice().reverse()]));
  put(g,soft(sc(.9),3.3,.25,k.mat('#8f9296',{metalness:.6,roughness:.35}),.05,[sc(1.35).slice().reverse()]),0,0,4.4);
  put(g,soft(sc(1.35),3.2,.3,RED,.06,[sc(2.45).slice().reverse()]),0,0,4.42);put(g,soft(sc(2.45),3.1,.2,LINE,.03,[sc(3).slice().reverse()]),0,0,4.35);
  const gl=soft(sc(2.6),3,.1,k.mat('#0a0b0c',{transparent:true,opacity:.12,roughness:.05,metalness:.1,envMapIntensity:.7}),.02);gl.castShadow=false;put(g,gl,0,0,3.9);k.part('lens-guard',g,{zoom:9,at:[C[0],C[1],4.6],az:-.25})}
 {const g=k.group(all,C[0],C[1],33.2),ring=(ro,ri,h,z,m)=>put(g,k.ring(ro,ri,h,m),0,0,z);put(g,soft(GP.map(([x,y])=>[(x-C[0])*.9,(y-C[1])*.9]),3,.3,mk('#232426',{roughness:.5}),.02),0,0,.2);
  ring(14.4,14.1,.12,.5,'#3b3d40');const tx=canvas(1024,1024,(c,w)=>{c.clearRect(0,0,w,w);c.fillStyle='#a9acb0';c.textAlign='center';c.textBaseline='middle';const ar=(s,r,a0,st,px,up)=>{c.font='500 '+px+'px Barlow,Arial,sans-serif';[...s].forEach((h,i)=>{const a=a0+st*(i-(s.length-1)/2);c.save();c.translate(w/2+r*Math.sin(a),w/2-r*Math.cos(a));c.rotate(up?a:a+PI);c.fillText(h,0,0);c.restore()})};ar('LEICA',440,0,.092,58,1);ar('SUPER-SUMMARIT-A 1:2.6/13 ASPH.',440,PI,-.075,44,0)});tx.encoding=T.sRGBEncoding;
  const tp=k.mesh(new T.PlaneGeometry(28.6,28.6),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false,depthWrite:false}));tp.castShadow=false;put(g,tp,0,0,.56);
  ring(11,10.3,.5,.45,'#17181a');ring(10.3,9.7,.7,.45,'#2d2f32');ring(9.7,8.7,1.3,.45,'#121315');
  const eye=canvas(256,256,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()};a(1.45,[[0,'#04080a'],[.45,'#10201d'],[.7,'#1c2b29'],[1,'#07090a']]);a(.5,[[0,'#020303'],[.7,'#0d1815'],[1,'#22352f']]);a(.2,[[0,'#000'],[1,'#0a100e']])});eye.encoding=T.sRGBEncoding;const rl=8.8,d=new T.SphereGeometry(rl*1.5,48,24,0,PI*2,0,Math.asin(1/1.5));d.rotateX(PI/2);d.translate(0,0,-rl*1.5*Math.sqrt(1-1/2.25));const P=d.attributes.position,V=d.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,.5+P.getX(i)/rl/2,.5+P.getY(i)/rl/2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.07,metalness:.2,envMapIntensity:.8}));m.castShadow=false;m.scale.z=.65;put(g,m,0,0,1.1)}
 /* name plate */
 {const p=[[-34.4,14],[-34.4,7],[-28,2.2],[9.2,2.2],[-2.4,14]].reverse(),r=[1.6,3.4,5,1.8,4].reverse(),g=new T.Group;put(all,soft(p.map(([x,y])=>[x*1.008,8+(y-8)*1.03]),r,3.8,LINE,.2),0,0,27.2);put(all,soft(p,r,4.4,STRIP,1),0,0,27.3);
  g.add(rb(21.8,4.7,.16,1.3,LINE,.03));g.add(rb(21.4,4.3,.22,1.2,'#4a4c50',.04));put(g,word('Insta360',9.8,2.7,'#e4e6e8'),-5.3,0,.25);put(g,rb(3.8,2.1,.06,.4,RED,.01),2.2,0,.22);put(g,word('Ace',3.1,2,'#ffffff'),2.2,0,.3);put(g,word('Pro',3,2,'#e4e6e8'),5.8,0,.25);put(g,word('2',1.5,2.7,'#e4e6e8'),8.8,0,.25);put(all,g,-19.2,8.15,31.7)}
 /* recess behind the wind guard */
 const X=(x,y)=>[(x-889.5)/21.85,14.1-(y-138)/21.85],RO=[[940,146],[1645,146],[1640,300],[1560,404],[1190,410],[1100,360]].map(p=>X(...p)).reverse(),RR=[.7,1,3.5,2,2.4,1.2];
 {const g=k.group(all,0,0,30.6);g.add(soft(RO,RR,.35,DARK,.05));const s=(p,m,z,r=.05)=>put(g,soft(p.map(q=>X(...q)).reverse(),r,.06,m,.01),0,0,z);s([[990,224],[1028,224],[1138,350],[1100,350]],RED,.36);s([[1036,224],[1041,224],[1151,350],[1146,350]],RED,.36);
  s([[963,195],[987,177],[987,186],[1030,186],[1030,204],[987,204],[987,213]],'#8b8e92',.36);s([[1074,178],[1160,178],[1172,193],[1595,193],[1608,215],[1600,320],[1550,359],[1340,359],[1330,376],[1262,376],[1216,350],[1078,203]],'#26282a',.34,.2);s([[1080,203],[1550,203],[1578,235],[1560,310],[1480,350],[1215,350]],'#0f1011',.4,.2);
  const h=(x,y,r,mic)=>{const [a,b]=X(x,y),q=new T.Group;q.add(k.ring(r+.15,r,.08,'#4a4c50'));q.add(k.cyl(r,.05,HOLE));put(g,q,a,b,.44);if(mic)k.part('microphones',q,{zoom:7})};h(1222,268,.75,1);h(1222,317,.62);h(1530,257,.62)}
 /* wind guard and microphone cap */
 const GO=[[490,494],[842,494],[836,590],[800,622],[600,626],[570,606],[492,516]].map(([x,y])=>[(x-468.5)/10.67,(642-y)/10.67]).reverse(),GR=[1,1.2,3,2,1.5,1.6,.8].reverse();
 const dome=(gr,amp,m)=>{const q=poly(GO.map(([x,y])=>[x,y]),GR,6),ys=[12.9,12.4,11.4,10.2,9,7.8,6.6,5.4,4.2,3.2,2.7],sp=y=>{let a=1e9,b=-1e9;for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length];if((u[1]-y)*(v[1]-y)<=0&&u[1]!=v[1]){const x=u[0]+(v[0]-u[0])*(y-u[1])/(v[1]-u[1]);a=Math.min(a,x);b=Math.max(b,x)}}return [a+1,b-1]},z=(x,y)=>{const [a,b]=sp(y),u=Math.max(0,Math.min(1,(x-a)/(b-a))),v=Math.max(0,Math.min(1,(13.2-y)/10.8));return 31.25+amp*Math.pow(Math.max(0,Math.sin(PI*u)*Math.sin(PI*v)),.45)};
  gr.add(grid(ys.map(y=>{const [a,b]=sp(y);return Array.from({length:33},(_,i)=>{const x=a+(b-a)*i/32;return [x,y,z(x,y)]})}).reverse(),m));return {sp,z}};
 const rim=(g,m)=>put(g,soft(GO,GR,.9,m,.25),0,0,30.75);
 {const g=new T.Group;rim(g,SMOOTH);const m=mk('#1d1e20',{roughness:.7}),{sp,z}=dome(g,2,m),D=[];for(let j=0;j<11;j++)for(let i=0;i<40;i++){const y=12.35-j*.92,x=2.4+i*1.02+(j%2?.51:0),[a,b]=sp(y);if(x>a+.6&&x<b-.6)D.push([x,y])}
  const im=new T.InstancedMesh(new T.CircleGeometry(.4,6),k.mat('#050506'),D.length),o=new T.Object3D;D.forEach(([x,y],i)=>{const c=z(x,y),dx=(z(x+.1,y)-z(x-.1,y))/.2,dy=(z(x,y+.1)-z(x,y-.1))/.2,n=new T.Vector3(-dx,-dy,1).normalize();o.position.set(x+n.x*.05,y+n.y*.05,c+n.z*.05);o.lookAt(o.position.x+n.x,o.position.y+n.y,o.position.z+n.z);o.updateMatrix();im.setMatrixAt(i,o.matrix)});g.add(im);all.add(g);k.part('wind-guard',g,{zoom:8,n:[0,0,1],at:[19,8,33],az:-.2});k.extra('guard',g)}
 {const g=new T.Group,m=mk('#2b2c2e',{roughness:.6,flatShading:true});rim(g,m);const o=GO.map(([x,y])=>[x,y,31.6]).reverse(),a=[31.7,7.7,33.3],v=[...o,a,[4,13.2,31.8]],tr=[];const n=o.length;for(let i=0;i<n;i++)tr.push([v[i],v[(i+1)%n],a]);g.add(surf(tr.flat(),tr.flatMap((_,i)=>[i*3,i*3+2,i*3+1]),m));
  for(const [x,w] of [[13.6,4.4],[17.1,4.4],[20.8,2.8]]){const q=rb(1.5,w,.3,.7,'#17181a',.08);q.rotation.z=.5;put(g,q,x,8.3,32.35-.02)}all.add(g);k.part('mic-cap',g,{zoom:8,n:[0,0,1],at:[19,8,33],az:-.2});k.extra('cap',g)}

 /* ================= flip screen ================= */
 const AX=[48.3,4.1],slab=up=>{const piv=k.group(all,0,AX[0],AX[1]),g=k.group(piv,0,-AX[0],-AX[1]);
  const bar=k.mesh(new T.CylinderGeometry(3.85,3.85,38,40,1,false,0,PI*2).rotateZ(Q),SMOOTH);put(g,bar,0,AX[0],AX[1]);put(g,k.box(38,6,1.7,SMOOTH),0,45.5,1.1);
  /* back is z = 0; the slab is drawn facing the user */
  const s=k.group(g,0,0,6);s.rotation.y=PI;const o=[[-W,.3],[W,.3],[W,45],[-W,45]];s.add(soft(o,[9,9,6.2,6.2],6,SLAB,1.7));
  const gl=[[-33.8,2.6],[33.8,2.6],[33.8,44],[-33.8,44]],t=new T.Group;put(t,soft(gl.map(([x,y])=>[x*1.008,23.3+(y-23.3)*1.012]),5.6,.1,LINE,.02),0,0,5.95);put(t,soft(gl,5.5,.16,GLASS,.04),0,0,5.95);
  const c=k.screen(53.5,33.8,1392,A2S.draw);if(up)c.rotation.z=PI;put(t,c,2.15,23.6,6.13);s.add(t);k.part('touchscreen',t,{zoom:9,at:[2,23.6,6.2],az:.1});
  const n=word('Insta360',11.3,2.7,'#c3c6ca');n.rotation.z=Q;put(s,n,-29.4,14,6.14);
  const l=rb(1,3,.12,.48,k.mat('#b8181c',{emissive:'#d01a1e',emissiveIntensity:.25}),.03);put(s,l,-31.2,37.6,6.08);k.part('rear-light',l,{zoom:6,az:.2});
  for(const q of [1,-1]){const f=k.face(s,q>0?'rear':'front',q*(W-.05),12.85,2.5),b=new T.Group;f.add(rb(4.4,9.4,.1,1.6,LINE,.02));b.add(rb(3.3,7.5,1.4,1.3,KNURL,.35));f.add(b);k.part('release-switch',b,{zoom:7})}
  piv.rotation.x=up?-PI:0;return piv};
 k.extra('flip',slab(false),true);k.extra('flip',slab(true));

 /* ================= bottom ================= */
 {const B=k.face(all,'bottom',0,0,0),bx=x=>(400-x)/10.2,bz=y=>(y-168)/10.45;                 /* on this face: local x = x, local y = z */
  put(B,rb(39.3,14.4,.12,1.4,LINE,.03),.1,17,0);put(B,rb(38.9,14,.3,1.3,SMOOTH,.08),.1,17,0);
  const add=(o,x,y,z=.28)=>put(B,o,bx(x),bz(y),z);
  const L=new T.Group;B.add(L);for(const [x,y,q] of [[284,305,1],[284,386,1],[513,305,-1],[513,386,-1]]){const g=new T.Group;put(g,rb(5.3,4.4,.08,.5,HOLE,.01),q*.6,0,0);put(g,rb(3.9,4.1,.1,.5,'#3a3c3f',.02),0,0,.06);put(L,g,bx(x),bz(y),.28)}
  for(const x of [279,518])put(L,rb(4.9,2.3,.08,1.1,HOLE,.01),bx(x),bz(345),.28);k.part('mounting-latches',L,{zoom:10,n:[0,0,1],at:[0,17,.4]});
  for(const [x,y] of [[221,301],[221,390],[398,301],[398,390],[576,301],[576,390]]){const g=new T.Group;g.add(k.cyl(1.5,.08,'#1b1c1e'));put(g,k.cyl(.75,.03,HOLE,{seg:6}),0,0,.07);add(g,x,y)}
  const v=new T.Group;v.add(k.cyl(1.3,.02,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})));v.add(k.cyl(.72,.05,HOLE));add(v,158,348,.02);k.part('vent-hole',v,{zoom:7});
  const sp=new T.Group;put(sp,rb(4.6,8.6,.02,1,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false}),0),0,0,0);for(const x of [-1.05,1.05])for(let i=0;i<5;i++)put(sp,k.cyl(.66,.05,HOLE),x,(i-2)*1.68,0);add(sp,645.5,350,.02);k.part('speaker',sp,{zoom:7})}

 A2.door.set=v=>{openUsb(Math.min(1,v*1.4));openBat(Math.min(1,v*1.6));bat.position.x=-24*Math.max(0,v-.45)/.55};A2.door.set(0)};
