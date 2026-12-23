/* Insta360 GO Ultra with Action Pod, 3D model. Scale: 0.1 unit per mm.
   Official sizes: camera 46 x 45.7 x 22.4 mm, Action Pod 70.4 x 48.8 x 33.25 mm folded, 91.21 mm high with the screen up.
   Outlines measured from the maker's straight-on front, back, left, right and bottom drawings (online manual) and the square-on photo of the camera.
   Finish from the maker's product photo in Arctic White.
   Inside: x to the right seen from the front, y = height in mm from the bottom, z = depth in mm from the back of the screen. +z is the lens side. */
const GU={door:{open:'Take out the camera',close:'Put the camera back',set(){}}};
GU.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-24.4,-17);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const noise=canvas(64,64,(g,w)=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#777';g.fillRect(0,0,w,w);for(let i=0;i<700;i++){g.fillStyle=r()>.5?'#999':'#555';g.fillRect(r()*w,r()*w,1.6,1.6)}});
 const knurl=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(x-8,y-8,16,16)}});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const ext=(s,d,m,b)=>{const P=s.getPoints(40).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>1e-3);if(P[0].distanceTo(P[P.length-1])<1e-3)P.pop();const n=P.length,off=(e,z)=>P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],x=c.x-a.x,y=c.y-a.y,l=Math.hypot(x,y)||1;return [p.x-y/l*e,p.y+x/l*e,z]});const g=new T.Group,close=r=>[...r,r[0]];const R=[];for(let i=0;i<=6;i++){const t=i/6*PI/2;R.push(close(off(b*(1-Math.cos(t)),d-b+b*Math.sin(t))))}g.add(grid([close(off(0,0)),...R].reverse(),m));const c=k.mesh(new T.ShapeGeometry(new T.Shape(off(b,0).map(p=>new T.Vector2(p[0],p[1])))),m);c.position.z=d;g.add(c);return g};
 const rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);
 const soft=(p,r,d,m,b=.03,holes=[])=>{const f=(p,r)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],R=Array.isArray(r)?r[i]:r,u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*R/l,q[1]+(w[1]-q[1])*R/l]},e=u(b,a),g=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],g[0],g[1])}s.closePath();return s};const s=f(p,r);for(const h of holes)s.holes.push(new T.Path(f(h,r).getPoints(8)));return k.ext(s,d,m,b)};
 noise.repeat.set(.22,.22);
 const word=(s,w,h,c)=>{const t=k.text(s,{h,color:c});t.geometry.computeBoundingBox();const b=t.geometry.boundingBox;t.scale.x=w/(b.max.x-b.min.x);return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.02,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.5,...o});m.color.convertSRGBToLinear();return m};
 const WHITE=mk('#c5c8cc'),LEATHER=mk('#a9adb2',{bumpMap:noise,bumpScale:.05,roughness:.75}),BAY=mk('#b4b8bd'),PAD=mk('#8f949a',{roughness:.6}),RINGM=mk('#d3d6d9'),TABM=mk('#a9adb2',{roughness:.45}),MET=mk('#c9c6bd',{metalness:.7,roughness:.35}),GREY='#777c83',LINE='#7d8187',HOLE='#0b0c0d',GLASS=k.mat('#070809',{roughness:.12,metalness:.1,envMapIntensity:.5}),CYAN=k.mat('#0a86b4',{emissive:'#0a9bd0',emissiveIntensity:.12}),CLEAR=k.mat('#000000',{transparent:true,opacity:0,depthWrite:false});
 /* rounded rectangle as points with outward normals, counter-clockwise */
 const rr=(cx,cy,w,h,r,n=14,m=10)=>{const o=[],X=w/2-r,Y=h/2-r;for(const [sx,sy,a] of [[1,-1,-Q],[1,1,0],[-1,1,Q],[-1,-1,PI]]){for(let i=0;i<=n;i++){const t=a+Q*i/n,c=Math.cos(t),s=Math.sin(t);o.push([cx+sx*X+r*c,cy+sy*Y+r*s,c,s])}const e=o[o.length-1],L=a==-Q?[0,2*Y]:a==0?[-2*X,0]:a==Q?[0,-2*Y]:[2*X,0];for(let i=1;i<m;i++)o.push([e[0]+L[0]*i/m,e[1]+L[1]*i/m,e[2],e[3]])}return o};
 const close=r=>[...r,r[0]],sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
 const loop=(P,e,z)=>close(P.map(p=>[p[0]-p[2]*e,p[1]-p[3]*e,z]));
 const flat=(P,e,z,m,back)=>{const c=k.mesh(new T.ShapeGeometry(new T.Shape(P.map(p=>new T.Vector2(p[0]-p[2]*e,p[1]-p[3]*e)))),m);c.position.z=z;if(back){c.geometry.index.array.reverse();c.geometry.computeVertexNormals()}return c};
 const pill=(w,h,d,m)=>rb(w,h,d,Math.min(w,h)/2-.02,m,.05);

 /* ================= Action Pod body ================= */
 const L=35.2,H=48.8,SL=5.8,f=x=>33.1-9*sm(-13.4,2.3,x);                                     /* depth of the front: 33 mm at the grip, 24 mm at the camera */
 {const P=rr(0,H/2,70.4,H,7,16,60),B=rr(10,24.55,46,45.7,14.2,20,16),rows=[];
  const r=x=>2.3-1.6*sm(-20,-13,x);rows.push(P.map(p=>[p[0],p[1],SL]),P.map(p=>[p[0],p[1],12]));
  for(let i=0;i<=7;i++){const t=i/7*Q;rows.push(P.map(p=>{const q=r(p[0]),e=q*(1-Math.cos(t));return [p[0]-p[2]*e,p[1]-p[3]*e,f(p[0])-q+q*Math.sin(t)]}))}
  const I=rows[rows.length-1];all.add(grid(rows.map(close),WHITE));
  const fe=p=>.35+2.2*Math.max(0,-p[2])**2,hr=[];for(let i=0;i<=6;i++){const t=i/6*Q;hr.push(B.map(p=>{const q=fe(p),e=q*(1-Math.sin(t)),x=p[0]+p[2]*q;return [p[0]+p[2]*e,p[1]+p[3]*e,f(x)-q+q*Math.cos(t)]}))}
  hr.push(B.map(p=>[p[0],p[1],17.6]));const O=hr[0];all.add(grid(hr.slice(0,7).map(close),WHITE),grid(hr.slice(6).map(close),BAY));
  const at=(S,x,up)=>{let b=up?-1e9:1e9;for(let i=0;i<S.length;i++){const u=S[i],v=S[(i+1)%S.length];if((u[0]-x)*(v[0]-x)<=0&&u[0]!=v[0]){const y=u[1]+(v[1]-u[1])*(x-u[0])/(v[0]-u[0]);b=up?Math.max(b,y):Math.min(b,y)}}return b};
  const ex=S=>[Math.min(...S.map(p=>p[0])),Math.max(...S.map(p=>p[0]))],[a0,a1]=ex(I),[h0,h1]=ex(O),cs=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*(1-Math.cos(PI*i/n))/2);
  const cap=(xs,lo,hi,n)=>all.add(grid(xs.map(x=>{const y0=lo(x),y1=hi(x);return Array.from({length:n+1},(_,j)=>[x,y0+(y1-y0)*j/n,f(x)+.002])}).reverse(),WHITE));
  const E=1e-4;cap(cs(a0+E,h0+E,30),x=>at(I,x,0),x=>at(I,x,1),8);cap(cs(h1-E,a1-E,16),x=>at(I,x,0),x=>at(I,x,1),4);
  cap(cs(h0+E,h1-E,70),x=>at(O,x,1),x=>at(I,x,1),3);cap(cs(h0+E,h1-E,70),x=>at(I,x,0),x=>at(O,x,0),3);
  all.add(flat(P,0,SL,WHITE,1));all.add(line(P.map(p=>[p[0]*1.0004,p[1]+(p[1]-H/2)*.0004,7.9]),.07,LINE,1));
  /* bay floor: panel line, soft pad, ring and contacts */
  const c=k.group(all,10,24.55,17.6);c.add(flat(rr(0,0,46,45.7,14.2),0,0,BAY));c.add(line(rr(0,0,40,39.8,11).map(p=>[p[0],p[1],.02]),.09,LINE,1));
  const pd=rr(0,0,35,34.6,9.5);c.add(put(new T.Group,k.ext(new T.Shape(pd.map(p=>new T.Vector2(p[0],p[1]))),.35,PAD,.1),0,0,0));for(const q of [1,-1]){put(c,rb(5.2,8.2,.34,.6,PAD,.08),q*19.6,.6,0);put(c,rb(.35,16.5,1.5,.15,TABM,.1),q*22.95,.6,3.1)}
  put(c,k.ring(13.5,10.4,.3,RINGM),0,0,.35);
  const g=new T.Group,pin=6;const ac=[];for(let i=0;i<=24;i++){const a=-Q-.66+1.32*i/24;ac.push([Math.cos(a),Math.sin(a)])}g.add(k.plate([...ac.map(p=>[p[0]*13.6,p[1]*13.6]),...ac.slice().reverse().map(p=>[p[0]*10.3,p[1]*10.3])],.2,mk('#e6e8ea'),.05));g.children[0].position.z=.6;
  for(let i=0;i<pin;i++){const a=-Q+(i-2.5)*.205;put(g,k.cyl(.75,.35,MET),Math.cos(a)*11.95,Math.sin(a)*11.95,.8)}c.add(g);k.part('charging-point',g,{zoom:7,n:[0,0,1],at:[0,-12,1]})}
 /* back corners beside the hinge */
 {const y0=40.95;for(const q of [1,-1]){const o=[[13.8,y0],[28.2,y0]];for(let i=1;i<=10;i++){const t=Q-Q*i/10;o.push([28.2+6.8*Math.cos(t),34.15+6.8*Math.sin(t)])}o.push([L,34.15],[L,H-7]);for(let i=1;i<=10;i++){const t=Q*i/10;o.push([L-7+7*Math.cos(t),H-7+7*Math.sin(t)])}o.push([13.8,H]);let p=o.map(([x,y])=>[q*x,y]);if(q<0)p.reverse();const e=k.plate(p,SL,WHITE,.35);put(all,e,0,0,0);put(all,rb(.3,H-y0-.3,5.2,.1,LINE,.05),q*13.75,(H+y0)/2,.3)}}
 /* grip panel with the name */
 {const g=k.group(all,-25.05,24.55,33);put(g,rb(16.5,44.1,.14,3.3,LINE,.04),0,0,0);put(g,rb(16.1,43.7,.55,3.1,LEATHER,.4),0,0,.02);const t=word('Insta360 GO Ultra',19,1.9,GREY);t.rotation.z=Q;put(g,t,4.05,-9.25,.6)}

 /* ================= buttons ================= */
 {const F=k.face(all,'top',-21.1,H,16.5),g=new T.Group,la=(p,m)=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),64);l.rotateX(Q);return k.mesh(l,m)};F.add(k.ring(7.8,7.05,.05,LINE));g.add(la([[7,-.5],[7,.55],[6.75,1],[6.2,1.2],[5.2,1.12],[0,.85]],WHITE));F.add(g);k.part('shutter-button',g,{press:1,zoom:8,n:[0,.9,.4]})}
 {const F=k.face(all,'front',-L,0,0),x=16.9;put(F,rb(13.9,28.5,.12,4,LINE,.03),x,26.55,0);put(F,rb(13.5,28.1,.18,3.8,WHITE,.06),x,26.55,0);
  for(const [id,y] of [['power-button',34.5],['q-button',18.5]]){const g=new T.Group;put(g,rb(11.1,11,.12,2.8,LINE,.03),0,0,.14);put(g,rb(10.7,10.6,1.1,2.7,WHITE,.35),0,0,.15);
   if(y>30){const c=k.mesh(new T.TorusGeometry(1.45,.17,8,40,PI*1.62),k.mat(GREY));c.rotation.z=Q+PI*.19;put(g,c,0,-.15,1.24);put(g,rb(.36,1.7,.15,.15,GREY,.03),0,1.15,1.2)}
   else{const c=k.ring(1.75,1.4,.08,GREY);c.scale.y=1.1;put(g,c,0,.1,1.22);const d=rb(.36,1.3,.1,.15,GREY,.03);d.rotation.z=.75;put(g,d,1.15,-1.45,1.22)}put(F,g,x,y,0);k.part(id,g,{press:1,zoom:7})}
  /* lanyard opening: a slot in the side and one in the bottom edge, seen in the maker's side and bottom drawings */
  const g=new T.Group;put(g,pill(3.4,1.6,.06,HOLE),0,0,0);put(F,g,14.3,8.6,.01);put(F,g,14.3,7.35,.01);k.part('lanyard-port-pod',g,{zoom:7})}
 {const F=k.face(all,'bottom',0,0,0),g=new T.Group;put(g,pill(1.6,3.4,.06,HOLE),0,0,0);put(F,g,-32.9,14.5,.01);k.part('lanyard-port-pod',g,{zoom:7});
  const Z=k.group(F,0,0,0);for(const x of [-22.5,23.4]){const q=x>0?1:-1,t=new T.Group;put(t,rb(9.3,7.7,.06,1.1,LINE,.02),0,0,0);put(t,rb(9,7.4,.14,1,TABM,.04),0,0,0);put(t,rb(6.1,6.2,.05,.3,HOLE,.01),q*-.3,0,.12);put(t,rb(4.5,5.3,.1,.3,'#5b5f65',.03),q*.5,0,.15);const w=new T.Group;put(w,rb(.2,5.3,.04,.05,HOLE,.01),0,0,0);put(t,w,q*-1.75,0,.18);put(Z,t,x,12.7,0)}k.part('mounting-latches',Z,{zoom:11,n:[0,0,1],at:[0,12.7,.3]})}
 {const F=k.face(all,'rear',L,0,0),x=-10.6,sp=new T.Group;put(sp,rb(5,8.4,.02,1,CLEAR,0),0,0,0);for(const a of [-1.5,1.5])for(let i=0;i<4;i++)put(sp,k.cyl(.55,.05,HOLE),a,(i-1.5)*2,0);put(F,sp,x,35.6,.01);k.part('speaker-pod',sp,{zoom:7});
  const r=new T.Group;put(r,pill(4.3,8.7,.1,HOLE),0,0,0);put(r,pill(3.7,8.1,1.1,WHITE),0,0,.02);for(let j=0;j<11;j++)for(let i=0;i<4;i++)if(Math.hypot(Math.max(0,Math.abs((j-5)*.6)-2.2),(i-1.5)*.62)<1.5)put(r,k.cyl(.13,.05,LINE,{seg:8}),(i-1.5)*.62,(j-5)*.6,1.1);put(F,r,x,23.4,0);k.part('release-switch',r,{press:1,zoom:7});
  const lk=new T.Group;lk.add(rb(1.7,1.4,.05,.3,GREY,.01));const s=k.mesh(new T.TorusGeometry(.5,.11,6,24,PI*1.15),k.mat(GREY));put(lk,s,.75,1.05,.04);put(F,lk,x-4.6,23.1,.01);
  const u=new T.Group,q=k.usbc();q.scale.set(8.94/.36,3.26/.15,10);q.rotation.z=Q;u.add(q);put(F,u,x,12.4,.02);k.part('usb-port',u,{zoom:7})}

 /* ================= flip screen ================= */
 const AX=[45.55,SL],slab=up=>{const piv=k.group(all,0,AX[0],AX[1]),g=k.group(piv,0,-AX[0],-AX[1]);
  put(g,k.plate([[-13.5,39],[13.5,39],[13.5,H-.15],[-13.5,H-.15]],5.4,WHITE,.35),0,0,.1);
  const s=k.group(g,0,20.6,SL-.1);s.rotation.y=PI;const P=rr(0,0,69.3,40.6,6.6),R=[];R.push(loop(P,0,0));for(let i=0;i<=7;i++){const t=i/7*Q;R.push(loop(P,1.7*(1-Math.cos(t)),5.65-1.7+1.7*Math.sin(t)))}s.add(grid(R,WHITE),flat(P,1.69,5.65,WHITE),flat(P,0,0,WHITE,1));
  /* on the slab x runs the other way: seen by the user, right is +x here */
  const t=new T.Group;put(t,rb(66.3,38.1,.1,5.6,LINE,.03),0,0,5.62);put(t,rb(65.9,37.7,.18,5.5,GLASS,.05),0,0,5.62);const c=k.screen(54.9,33.55,1440,GUS.draw);if(up)c.rotation.z=PI;put(t,c,-1,0,5.82);s.add(t);k.part('touchscreen',t,{zoom:9,at:[-1,0,5.8],az:.1});
  const n=word('Insta360',8,1.9,'#c3c6ca');n.rotation.z=-Q;put(s,n,28.9,-10.3,5.83);
  const l=pill(1,3,.1,CYAN);put(s,l,-30.1,9.0,5.79);k.part('light-pod',l,{zoom:6,az:.2});
  for(const q of [1,-1]){const F=k.face(s,q>0?'rear':'front',q*34.6,0,0),b=rb(2.1,7.3,.12,.5,'#4d5157',.04);put(F,b,q>0?-1.1:1.1,-9.95,-.02)}
  piv.rotation.x=up?-PI:0;return piv};
 k.extra('flip',slab(false),true);k.extra('flip',slab(true));

 /* ================= camera ================= */
 const cam=k.group(all,10,24.55,17.7),D=17.6,CW=46,CH=45.7;
 {const P=rr(0,0,CW,CH,14,22,10),rows=[loop(P,1.9,0)];for(let i=1;i<=6;i++){const t=i/6*Q;rows.push(loop(P,1.9*(1-Math.sin(t)),1.9*(1-Math.cos(t))))}rows.push(loop(P,0,13));
  const pr=[[.12,14.2],[.45,15.3],[1,16.25],[1.7,16.9],[2.3,17.2]];for(const [e,z] of pr)rows.push(loop(P,e,z));const fr=[[2.36,17.2],[3.2,17.42],[4.5,17.55],[6,D]].map(([e,z])=>loop(P,e,z));cam.add(grid(rows,WHITE),grid(fr,WHITE),flat(P,6,D,WHITE),flat(P,1.9,0,WHITE,1));cam.add(line(P.map(p=>[p[0]-p[2]*2.33,p[1]-p[3]*2.33,17.2]),.07,LINE,1));
  /* top light, front light */
  const a=pill(4.6,1.4,.12,CYAN),b=pill(4.6,1.45,.14,CYAN);put(k.face(cam,'top',0,CH/2,9.2),a,0,0,-.02);put(cam,b,9.7,-14.5,D-.02);k.part('light-camera',b,{zoom:7});k.part('light-camera',a,{zoom:7});
  /* microphone and light sensor */
  const m=new T.Group;m.add(k.ring(3.15,2.95,.05,LINE));m.add(k.cyl(2.95,.08,RINGM));const pts=[];for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=(i+(j&1?.5:0))*.44,y=j*.39;if(Math.hypot(x,y)<2.45)pts.push([x,y])}const im=new T.InstancedMesh(new T.CircleGeometry(.14,8),k.mat('#3c4045'),pts.length),o=new T.Object3D;pts.forEach(([x,y],i)=>{o.position.set(x,y,.1);o.updateMatrix();im.setMatrixAt(i,o.matrix)});m.add(im);put(cam,m,-9.95,9.65,D-.01);k.part('microphone',m,{zoom:6});
  const s=new T.Group;s.add(k.ring(1.42,1.2,.06,LINE));s.add(k.cyl(1.2,.05,k.mat('#9da1a6',{roughness:.2})));put(cam,s,-9.95,2.95,D-.01);k.part('light-sensor',s,{zoom:6});
  /* camera button: a round, slightly hollow place in the front */
  const g=new T.Group,l=new T.LatheGeometry([[6.4,.0],[6.1,.05],[5.7,.06],[5,.03],[0,.02]].map(q=>new T.Vector2(...q)),64);l.rotateX(Q);g.add(k.mesh(l,mk('#d9dbde')));put(cam,g,-9.2,-10.1,D+.005);k.part('camera-button',g,{press:1,zoom:7});
  /* speaker slit in the seam of the front plate */
  const sp=new T.Group;const sl=rr(0,0,CW-4.66,CH-4.66,11.67,40,60).filter(p=>p[0]>12&&p[1]>-12.55&&p[1]<-1.05).sort((a,b)=>a[1]-b[1]).map(p=>[p[0],p[1],17.2]);sp.add(line(sl,.24,k.mat(HOLE)));cam.add(sp);k.part('speaker-camera',sp,{zoom:6,n:[.5,0,.85],at:[20.6,-6.8,17.3]});
  /* lanyard opening on the lower corner */
  {const A=-.72,h=new T.Group,q=new T.Group;put(q,pill(3.2,1.5,.08,HOLE),0,0,0);h.add(q);const F=k.face(cam,'rear',9+14*Math.cos(A),-8.85+14*Math.sin(A),9.4);const w=new T.Group;w.rotation.x=-A;F.add(w);w.add(h);h.position.z=.0;k.part('lanyard-port-camera',h,{zoom:6})}}
 /* lens and guard */
 {const g=k.group(cam,9.7,9.65,0);const la=(p,m)=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),96);l.rotateX(Q);return k.mesh(l,m)},BK=mk('#1a1b1d',{roughness:.4,metalness:.25}),kn=canvas(16,16,(c,w)=>{c.fillStyle='#000';c.fillRect(0,0,w,w);c.fillStyle='#fff';c.fillRect(0,0,w/2,w)});kn.repeat.set(150,1);
  g.add(la([[12.4,14.2],[12.4,20.7]],mk('#1a1b1d',{roughness:.5,metalness:.3,bumpMap:kn,bumpScale:.12})));g.add(la([[12.4,20.7],[12.25,21.3],[11.7,21.9],[11.2,22.05],[10.9,21.9],[10.75,21.4],[10.7,20.6]],BK));g.add(la([[10.75,20.7],[10.4,20.4],[8.4,19.7],[8.3,19.2]],mk('#2c2d30',{roughness:.45})));put(g,k.ring(12.35,10.2,.4,BK),0,0,20.2);
  const eye=canvas(512,512,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()},o=(r,v,q)=>{c.strokeStyle=v;c.lineWidth=q;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.stroke()};a(1.45,[[0,'#04080a'],[.4,'#111716'],[.62,'#232a28'],[1,'#0a0c0d']]);o(.84,'#4a524f',5);a(.64,[[0,'#050707'],[.7,'#151d1a'],[1,'#2a322f']]);o(.64,'#59605d',4);a(.4,[[0,'#040505'],[1,'#141a19']]);o(.4,'#5d6462',4);a(.27,[[0,'#000'],[1,'#1c2322']]);o(.27,'#6a7270',3);a(.13,[[0,'#04090c'],[1,'#1a3038']])});eye.encoding=T.sRGBEncoding;
  const rl=8.4,d=new T.SphereGeometry(rl*1.6,64,32,0,PI*2,0,Math.asin(1/1.6));d.rotateX(Q);d.translate(0,0,-rl*1.6*Math.sqrt(1-1/2.56));const p=d.attributes.position,V=d.attributes.uv;for(let i=0;i<p.count;i++)V.setXY(i,.5+p.getX(i)/rl/2,.5+p.getY(i)/rl/2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.08,metalness:.15,envMapIntensity:.8}));m.castShadow=false;m.scale.z=.5;put(g,m,0,0,19.3);
  const gl=k.cyl(10.75,.12,k.mat('#0a0b0c',{transparent:true,opacity:.1,roughness:.05,metalness:.1,envMapIntensity:.7}));gl.castShadow=false;put(g,gl,0,0,21.45);k.part('lens',g,{zoom:8,n:[0,0,1],at:[0,0,22],az:-.25})}
 /* back of the camera: panel, ring, contacts, marks and locking tabs. Local x is mirrored because it is seen from behind. */
 {const B=k.group(cam,0,0,0);B.rotation.y=PI;B.add(line(rr(0,0,34.6,34.4,8.5).map(p=>[p[0],p[1],.02]),.08,LINE,1));put(B,k.ring(13.5,10.4,.12,PAD),0,0,0);
  const g=new T.Group,ac=[];for(let i=0;i<=24;i++){const a=-Q-.62+1.24*i/24;ac.push([Math.cos(a),Math.sin(a)])}g.add(k.plate([...ac.map(p=>[p[0]*13.55,p[1]*13.55]),...ac.slice().reverse().map(p=>[p[0]*10.35,p[1]*10.35])],.1,mk('#e3e5e8'),.03));g.children[0].position.z=.1;for(let i=0;i<6;i++){const a=-Q+(i-2.5)*.205;put(g,k.cyl(.75,.06,MET),Math.cos(a)*11.95,Math.sin(a)*11.95,.2)}B.add(g);k.part('connection-contacts',g,{zoom:7,n:[0,0,1],at:[0,-12,.3]});
  for(const [x,y] of [[1,1],[-1,1],[1,-1],[-1,-1]]){const q=pill(3.9,1.8,.1,PAD);q.rotation.z=Math.atan2(y,x);put(B,q,x*12.1,y*12.4,-.02)}
  for(const q of [1,-1]){const t=new T.Group;const s=k.shape([[17.4,-.45],[21.4,-.45],[23.3,1.4],[23.3,2.1],[22.7,2.1],[22.6,1.9],[21,.4],[17.4,.4]].map(([x,z])=>[x*q,-z]));const e=k.ext(s,7.8,TABM,.1);e.rotation.x=Q;e.position.set(0,3.9,0);t.add(e);put(t,rb(2.6,4.6,.06,.7,'#5b5f65',.02),q*19.9,0,.44);B.add(t);k.part('locking-tabs',t,{zoom:8,n:[0,0,1],at:[q*20,0,.4]})}}
 /* card cover on the side: closed, or swung out with the card slot behind it */
 {const arc=e=>{const o=[[-23-e,-3.35],[-23-e,3]];for(let i=0;i<=16;i++){const t=PI-.99*i/16;o.push([-9+(14+e)*Math.cos(t),8.85+(14+e)*Math.sin(t)])}return o},Z=[2.4,12.9],out=arc(.05),inn=arc(-1.1);
  const cov=()=>{const g=new T.Group,p=[...inn,...out.slice().reverse()].reverse(),e=k.plate(p,Z[1]-Z[0],WHITE,.05);put(g,e,0,0,Z[0]);return g};
  const seam=(c,o)=>{for(const z of Z)c.add(line(o.map(p=>[p[0],p[1],z]),.07,LINE));for(const i of [0,o.length-1])c.add(line([[o[i][0],o[i][1],Z[0]],[o[i][0],o[i][1],(Z[0]+Z[1])/2],[o[i][0],o[i][1],Z[1]]],.07,LINE))};
  const shut=k.group(cam,0,0,0),c=cov();shut.add(c);k.part('card-cover',c,{zoom:9,n:[-1,0,0],at:[-23,7,7.6],el:.15});seam(shut,arc(.06));k.extra('card',shut,true);
  const op=k.group(cam,0,0,0);k.extra('card',op);const r=arc(.05);op.add(grid([r.map(p=>[p[0],p[1],Z[1]]),r.map(p=>[p[0],p[1],Z[0]])],mk('#6d7177')));seam(op,arc(.07));const w=k.group(op,-23,-3.35,0),d=cov();put(w,d,23,3.35,0);GU.cover=w;k.part('card-cover',d,{zoom:9,n:[-.8,.6,0],at:[-23,3,7.6],az:.75});
  const F=k.face(op,'front',-23.06,3.6,7.6),s=new T.Group;put(s,rb(1.9,12.2,.08,.3,'#3a3d42',.02),0,0,0);put(s,rb(.95,11.2,.05,.1,HOLE,.01),0,0,.07);put(F,s,0,0,.02);k.part('microsd-slot',s,{zoom:7,el:.35,az:.7})}

 GU.door.set=v=>{GU.cover.rotation.z=1.5*Math.max(0,(v-.6)/.4);const a=Math.min(1,v/.45),b=Math.max(0,(v-.35)/.65),s=t=>t*t*(3-2*t);cam.position.set(10+72*s(b),24.55,17.7+20*s(a)-18*s(b))};GU.door.set(0)};
