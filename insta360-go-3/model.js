/* Insta360 GO 3 with Action Pod, 3D model. Scale: 0.1 unit per mm.
   Official sizes: camera 25.6 x 54.4 x 23.2 mm, Action Pod 63.5 x 47.6 x 29.5 mm folded and 63.5 x 86.6 x 29.9 mm unfolded.
   Outlines measured from the maker's straight-on drawings (online manual): screen side, port side and camera front.
   Button side, camera back and the bay come from the maker's angled drawings (manual page 4), so depths there are less exact.
   Inside: x to the right seen from the front, y = height in mm from the bottom, z = depth in mm from the back of the screen. +z is the lens side. */
const G3={door:{open:'Take out the camera',close:'Put the camera back',set(){}}};
G3.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-23.8,-15);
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
 const L=30.2,H=46.4,D=29.5,SL=6.2,FL=14.2,CX=-.6,CY=30.3,RC=7,FI=3.8;
 const la=(p,m)=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),80);l.rotateX(Q);return k.mesh(l,m)};
 {const dist=(x,y)=>{const u=Math.abs(x)-(L-RC),v=Math.abs(y-H/2)-(H/2-RC);return RC-(Math.hypot(Math.max(u,0),Math.max(v,0))+Math.min(Math.max(u,v),0))};   /* distance to the outline */
  const zf=(x,y)=>{const d=dist(x,y);return d>=FI?D:D-FI+Math.sqrt(Math.max(0,FI*FI-(FI-Math.max(0,d))**2))};
  const N=220,ray=f=>Array.from({length:N},(_,i)=>{const a=2*PI*i/N,c=Math.cos(a),s=Math.sin(a);let lo=0,hi=70;for(let j=0;j<36;j++){const m=(lo+hi)/2;f(CX+c*m,CY+s*m)?lo=m:hi=m}return [CX+c*lo,CY+s*lo,lo,c,s]});
  const pil=(hw,r)=>(x,y)=>Math.hypot(Math.max(0,Math.abs(x-CX)-hw),y-CY)<r;
  const out=ray((x,y)=>dist(x,y)>0),B=ray(pil(14.4,13.9)),I=ray(pil(14.4,13)),F0=ray(pil(13.6,9.2)),rows=[];
  rows.push(out.map(p=>[p[0],p[1],SL]));rows.push(out.map(p=>[p[0],p[1],D-FI-4]));
  const ts=[];for(let i=0;i<=26;i++)ts.push(1-Math.pow(1-i/26,2.2));
  for(let i=0;i<=26;i++){const t=1-Math.pow(1-i/26,1),w=Math.pow(t,2.1);rows.push(out.map((p,n)=>{const r=p[2]+(B[n][2]-p[2])*w,x=CX+p[3]*r,y=CY+p[4]*r;return [x,y,i?zf(x,y):D-FI]}))}
  all.add(grid(rows.map(close),WHITE));
  const lip=[];for(let i=0;i<=5;i++){const t=i/5*Q;lip.push(B.map((p,n)=>{const e=Math.sin(t),q=I[n];return [p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e,zf(p[0],p[1])-.9*(1-Math.cos(t))]}))}
  all.add(grid(lip.map(close),WHITE));
  const bay=[I.map((p,n)=>[p[0],p[1],zf(B[n][0],B[n][1])-.9]),I.map(p=>[p[0],p[1],18.4])];for(let i=1;i<=6;i++){const t=i/6*Q;bay.push(I.map((p,n)=>{const q=F0[n],e=1-Math.cos(t),g=Math.sin(t);return [p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e,18.4+(FL-18.4)*g]}))}
  all.add(grid(bay.map(close),BAY));
  const sh=new T.Shape(F0.map(p=>new T.Vector2(p[0],p[1]))),fl=k.mesh(new T.ShapeGeometry(sh),BAY);fl.position.z=FL;all.add(fl);all.add(line(F0.map(p=>[p[0],p[1],FL+.02]),.07,LINE,1));
  const bk=new T.Shape(out.map(p=>new T.Vector2(p[0],p[1]))),bm=k.mesh(new T.ShapeGeometry(bk),WHITE);bm.position.z=SL;all.add(bm);all.add(line(out.map(p=>[p[0]*1.0006,p[1]+(p[1]-H/2)*.0006,SL+.05]),.07,LINE,1));
  const t=word('Insta360 GO 3',19.6,2.3,GREY);put(all,t,14.5,6.4,D+.02)}
 /* pattern in the bay and on the back of the camera: long and short ribs, two dots, round contact field. u = across, v = towards the lens */
 const RIB=[[[-6.7,1.6],[1.2,8.5]],[[-6.8,-3.9],[6.8,9.3]],[[-6.8,-9.3],[6.8,3.9]],[[-6.8,-14.7],[6.8,-1.6]],[[-1.2,-14.1],[6.8,-7]]],DOT=[[-6.1,7.2],[6.1,-12.7]],VC=14;
 const pat=(par,map,m,h)=>{for(const [a,b] of RIB){const A=map(...a),C=map(...b),r=rb(Math.hypot(C[0]-A[0],C[1]-A[1])+1.6,1.6,h,.78,m,.05);r.rotation.z=Math.atan2(C[1]-A[1],C[0]-A[0]);put(par,r,(A[0]+C[0])/2,(A[1]+C[1])/2,0)}for(const d of DOT){const p=map(...d);put(par,k.cyl(.95,h,m),p[0],p[1],0)}};
 const field=(par,map,pin)=>{const g=new T.Group;g.add(k.cyl(4.3,.12,PAD));for(let i=0;i<6;i++){const a=PI/6+i*PI/3;put(g,k.cyl(pin?.72:.8,pin?.5:.06,MET),2.45*Math.cos(a),2.45*Math.sin(a),.1)}g.add(k.ring(4.35,4.2,.14,LINE));const p=map(0,VC);put(par,g,p[0],p[1],0);return g};
 {const F=k.group(all,CX,CY,FL),m=(u,v)=>[v,u];pat(F,m,PAD,.25);const g=field(F,m,true);k.part('charging-point-pod',g,{zoom:6,n:[0,0,1],at:[0,0,.6]});put(F,k.ring(1.7,1.5,.06,LINE),-17.9,0,0);put(F,k.cyl(1.5,.04,BAY),-17.9,0,0)}
 /* back corners beside the hinge: their back face slopes away beside the screen */
 {const y0=39.5;for(const q of [1,-1]){const hx=q>0?14.3:14.9,o=[[hx,y0],[L-7.2,y0]];for(let i=1;i<=14;i++){const t=Q-Q*i/14;o.push([L-7.2+7*Math.cos(t),32.4+7.1*Math.sin(t)])}o.push([L,32.5],[L,H-RC]);for(let i=1;i<=12;i++){const t=Q*i/12;o.push([L-RC+RC*Math.cos(t),H-RC+RC*Math.sin(t)])}o.push([hx,H]);let p=o.map(([x,y])=>[q*x,y]);if(q<0)p.reverse();const e=k.plate(p,SL,WHITE,.3);e.traverse(c=>{if(c.geometry){const a=c.geometry.attributes.position;c.updateMatrix();for(let i=0;i<a.count;i++){const z=a.getZ(i),y=a.getY(i),n=Math.min(1,Math.max(0,(37.7-y)/4.6)),lo=SL*n*.97;a.setZ(i,lo+(z)*(SL-lo)/SL)}a.needsUpdate=true;c.geometry.computeVertexNormals()}});put(all,e,0,0,0);put(all,rb(.28,H-y0-.4,5.4,.1,LINE,.05),q*(hx-.05),(H+y0)/2,.3)}}

 /* ================= buttons and side parts ================= */
 {const F=k.face(all,'top',-13,H,16.5),g=new T.Group;F.add(la([[7.7,-.15],[7.6,.02],[7.1,.12],[6.7,.5],[6.55,.5]],WHITE));F.add(k.ring(6.55,6.38,.5,LINE));g.add(la([[6.35,-.3],[6.35,.95],[6.15,1.18],[5.6,1.22],[4.6,1.16],[0,.95]],WHITE));F.add(g);k.part('shutter-button',g,{press:.6,zoom:7,n:[0,.9,.4]})}
 {const F=k.face(all,'front',-L,0,0),x=15.4;put(F,rb(12.9,28.7,.1,3.4,LINE,.03),x,27.4,-.02);put(F,rb(12.5,28.3,.3,3.2,WHITE,.1),x,27.4,-.02);
  for(const [id,y] of [['power-button',35.5],['quick-button',19.4]]){const g=new T.Group;put(g,rb(10.2,10.6,.12,2.6,LINE,.03),0,0,.22);put(g,rb(9.8,10.2,.9,2.5,WHITE,.35),0,0,.24);
   if(y>30){const c=k.mesh(new T.TorusGeometry(1.4,.17,8,40,PI*1.62),k.mat(GREY));c.rotation.z=Q+PI*.19;put(g,c,0,-.15,1.13);put(g,rb(.36,1.7,.15,.15,GREY,.03),0,1.05,1.1)}
   else{const c=k.ring(1.6,1.26,.08,GREY);c.scale.y=1.2;put(g,c,0,.1,1.12);const d=rb(.36,1.3,.1,.15,GREY,.03);d.rotation.z=.75;put(g,d,1.05,-1.5,1.12)}put(F,g,x,y,0);k.part(id,g,{press:.5,zoom:7})}}
 {const F=k.face(all,'rear',L,0,0),x=-10.4,r=new T.Group;put(r,pill(3.4,7.9,.1,HOLE),0,0,-.02);put(r,pill(3,7.5,1.75,WHITE),0,0,0);for(let j=0;j<9;j++)for(let i=0;i<3;i++)if(Math.hypot(Math.max(0,Math.abs((j-4)*.66)-2),(i-1)*.62)<1.2)put(r,k.cyl(.13,.05,LINE,{seg:8}),(i-1)*.62,(j-4)*.66,1.75);put(F,r,x,31.7,0);k.part('release-switch',r,{press:.7,zoom:7});
  const u=new T.Group,q=k.usbc();q.scale.set(7/.36,1.6/.15,10);q.rotation.z=Q;put(u,pill(3.1,9,.08,'#9b9fa4'),0,0,-.02);u.add(q);put(F,u,x,20.4,.02);k.part('usb-port',u,{zoom:7});
  const m=new T.Group;m.add(k.ring(1.9,1.76,.05,LINE));m.add(k.cyl(1.76,.04,BAY));put(F,m,-24.3,30.4,0);k.part('side-mark',m,{zoom:6})}
 /* openings for the mounting latches, low on both sides */
 {const Z=k.group(all,0,0,0),A=-.95;for(const q of [1,-1]){const w=new T.Group,F=k.face(w,q>0?'rear':'front',0,0,0),t=new T.Group;w.position.set(q*(L-RC+(RC-.35)*Math.cos(A)),RC+(RC-.35)*Math.sin(A),17);w.rotation.z=q*A;Z.add(w);put(t,rb(6.7,4.9,.42,.4,'#55595e',.04),0,0,0);put(t,rb(6.1,2.1,.2,.25,TABM,.05),0,-1.1,.4);put(F,t,0,0,0)}k.part('mounting-latches',Z,{zoom:10,n:[.6,-.7,.3],at:[27.6,1.6,17]})}

 /* ================= flip screen ================= */
 const AX=[43.3,2.9],slab=up=>{const piv=k.group(all,0,AX[0],AX[1]),g=k.group(piv,0,-AX[0],-AX[1]);
  put(g,k.plate([[-14.75,38.5],[14.15,38.5],[14.15,H-.05],[-14.75,H-.05]],5.6,WHITE,.35),0,0,.05);
  const s=k.group(g,0,19.5,SL-.1);s.rotation.y=PI;const P=rr(0,0,60.4,39,7),R=[];R.push(loop(P,0,0));for(let i=0;i<=7;i++){const t=i/7*Q;R.push(loop(P,.9*(1-Math.cos(t)),6.05-.9+.9*Math.sin(t)))}s.add(grid(R,WHITE),flat(P,.89,6.05,WHITE),flat(P,0,0,WHITE,1));
  /* on the slab x runs the other way: seen by the user, right is +x here */
  const t=new T.Group;put(t,rb(58.8,37.4,.08,6.3,LINE,.03),0,0,6);put(t,rb(58.5,37.1,.14,6.2,GLASS,.05),0,0,6);const c=k.screen(53.5,26.75,1280,G3S.draw);if(up)c.rotation.z=PI;put(t,c,.2,-1.9,6.17);s.add(t);k.part('touchscreen',t,{zoom:9,at:[0,0,6.1],az:.1});
  const n=word('Insta360',10.4,1.9,'#c3c6ca');put(s,n,-17.7,15.1,6.16);
  const l=pill(3.5,1,.08,CYAN);put(s,l,20.9,15.1,6.12);k.part('light-pod',l,{zoom:6,az:.2});
  for(const q of [1,-1]){const F=k.face(s,q>0?'rear':'front',q*30.2,0,0),b=rb(1.9,7.2,.1,.5,'#6a6e73',.03);put(F,b,q>0?-.95:.95,-7.6,-.04)}
  piv.rotation.x=up?-PI:0;return piv};
 k.extra('flip',slab(false),true);k.extra('flip',slab(true));

 /* ================= camera, upright: lens at the top ================= */
 const cam=k.group(all,CX,CY,FL+.3),CW=25.6,CH=54.4,ZF=20.1;
 {const P=rr(0,0,CW,CH,12.79,26,24),rows=[];for(let i=0;i<=8;i++){const t=i/8*Q;rows.push(loop(P,3.9*(1-Math.sin(t)),3.8*(1-Math.cos(t))))}
  for(const [e,z] of [[0,9],[0,14.8],[.08,15.8],[.3,16.8],[.7,17.6],[1.2,18.1]])rows.push(loop(P,e,z));const fr=[[1.24,18.1],[1.5,18.6],[2,19.1],[2.9,19.6],[4.2,19.95],[6,ZF]].map(([e,z])=>loop(P,e,z));
  cam.add(grid(rows,WHITE),grid(fr,WHITE),flat(P,5.99,ZF,WHITE),flat(P,3.9,0,WHITE,1));cam.add(line(P.map(p=>[p[0]-p[2]*1.2,p[1]-p[3]*1.2,18.12]),.07,LINE,1));
  /* microphones: under the lens and in the upper end */
  const m=new T.Group;m.add(k.ring(.95,.68,.05,LINE));m.add(k.cyl(.7,.03,HOLE));put(cam,m,0,2,ZF);k.part('microphone',m,{zoom:5});
  const m2=new T.Group;put(m2,pill(1.7,.8,.05,HOLE),0,0,0);put(k.face(cam,'top',0,CH/2,10.5),m2,0,0,.01);k.part('microphone',m2,{zoom:5});
  const sp=new T.Group;put(sp,pill(1.9,.7,.05,HOLE),0,0,0);put(k.face(cam,'bottom',0,-CH/2,7),sp,0,0,.01);k.part('speaker',sp,{zoom:5});
  /* camera button: only a round mark on the front */
  const g=new T.Group;g.add(k.cyl(5.2,.02,CLEAR));g.add(k.ring(2.4,2,.04,'#b0b4b9'));put(g,k.cyl(1.1,.04,'#b0b4b9'),0,0,0);put(cam,g,0,-16.6,ZF+.01);k.part('camera-button',g,{press:.25,zoom:6});
  /* light: a bent strip. The front falls away here */
  const pts=[];for(let i=0;i<=12;i++){const x=-1.8+3.6*i/12;pts.push([x,-22.75+.055*x*x,19.93])}const l=line(pts,.5,CYAN);l.scale.z=1;cam.add(l);for(const q of [0,12])put(cam,k.mesh(new T.SphereGeometry(.5,16,12),CYAN),...pts[q]);const lh=new T.Group;lh.add(rb(5,1.6,.02,.5,CLEAR,0));put(cam,lh,0,-22.6,20.45);k.part('light-camera',l,{zoom:5,n:[0,0,1],at:[0,-22.6,20.4]})}
 /* lens and lens guard */
 {const o=k.group(cam,0,14.6,0),g=k.group(o,0,0,19.6),BK=mk('#1a1b1d',{roughness:.42,metalness:.25});
  g.add(la([[7.6,19.6],[7.6,20.5],[7.9,20.7],[8.9,21.2],[9.8,22.1],[10.35,23.2],[10.5,24.1],[10.45,24.5],[10.2,24.75],[9.4,24.8],[9.05,24.7],[8.95,24.3],[8.9,23.4]],BK));put(g,k.cyl(8.95,.2,mk('#141517',{roughness:.4})),0,0,23);g.add(la([[8.95,23.6],[8.2,23.5],[6.3,23.25]],mk('#242628',{roughness:.45})));for(const r of [8.3,7.4])put(g,k.ring(r,r-.12,.03,'#3b3d40'),0,0,23.52-(8.3-r)*.13);
  const eye=canvas(512,512,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()},o=(r,v,q)=>{c.strokeStyle=v;c.lineWidth=q;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.stroke()};a(1.45,[[0,'#04080a'],[.4,'#111716'],[.62,'#232a28'],[1,'#0a0c0d']]);o(.84,'#4a524f',5);a(.64,[[0,'#050707'],[.7,'#151d1a'],[1,'#2a322f']]);o(.64,'#59605d',4);a(.4,[[0,'#040505'],[1,'#141a19']]);o(.4,'#5d6462',4);a(.21,[[0,'#000'],[1,'#1c2322']]);o(.21,'#6a7270',3);a(.1,[[0,'#04090c'],[1,'#1a3038']])});eye.encoding=T.sRGBEncoding;
  const rl=6.3,d=new T.SphereGeometry(rl*1.6,64,32,0,PI*2,0,Math.asin(1/1.6));d.rotateX(Q);d.translate(0,0,-rl*1.6*Math.sqrt(1-1/2.56));const p=d.attributes.position,V=d.attributes.uv;for(let i=0;i<p.count;i++)V.setXY(i,.5+p.getX(i)/rl/2,.5+p.getY(i)/rl/2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.08,metalness:.15,envMapIntensity:.8}));m.castShadow=false;m.scale.z=.3;put(g,m,0,0,23.22);
  const gl=k.cyl(9,.1,k.mat('#0a0b0c',{transparent:true,opacity:.1,roughness:.05,metalness:.1,envMapIntensity:.7}));gl.castShadow=false;put(g,gl,0,0,24.55);for(const c of g.children)c.position.z-=19.6;g.scale.set(.848,.848,.692);k.part('lens',g,{zoom:7,n:[0,0,1],at:[0,0,23.2],az:-.25})}   /* smaller ring than the GO 3S: 17.8 mm across, measured in the maker's front picture; 23.2 mm deep in all */
 /* back of the camera: ribs, contacts and the grooves at both ends. Seen from behind, so x is mirrored. */
 {const B=k.group(cam,0,0,0);B.rotation.y=PI;pat(B,(u,v)=>[u,v],PAD,.1);B.add(line(rr(0,0,17.4,46.2,8.69).map(p=>[p[0],p[1],.03]),.07,LINE,1));const g=field(B,(u,v)=>[u,v],false);k.part('charging-point-camera',g,{zoom:6,n:[0,0,1],at:[0,0,.2]});
  for(const q of [1,-1]){const t=new T.Group;t.position.set(0,q*24.9,-1.6);t.rotation.x=-q*.85;put(t,rb(7.6,3.3,.1,.5,'#8f949a',.03),0,0,.35);put(t,rb(6.9,2.3,.06,.35,'#6d7177',.02),0,0,.45);B.add(t)}}

 G3.door.set=v=>{const a=Math.min(1,v/.4),b=Math.max(0,(v-.3)/.7),s=t=>t*t*(3-2*t);cam.rotation.z=-Q*(1-s(b));cam.position.set(CX+54*s(b),CY-3*s(b),FL+.3+22*s(a)-26*s(b))};G3.door.set(0)};
