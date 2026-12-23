/* Insta360 TITAN, 3D model. Scale: 0.0282 unit per mm.
   Official size: sphere of 228 mm. The outline and all parts are measured from the maker's straight-on drawings of the front, top and bottom (manual, page 8);
   the loose lid and the battery come from its angled drawing (page 16), the cooling slots and hollows from official photos.
   Inside: mm from the middle of the sphere, x to the right seen from the front, y up, +z is the side with the display. */
const TI={door:{open:'Lift the lid and battery',close:'Close the lid',set(){}}};
TI.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,R=114,root=k.group(null,0,1,0);root.scale.setScalar(.0282);const all=k.group(root,0,0,0);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.25,side:T.DoubleSide,shadowSide:T.DoubleSide,envMapIntensity:.6,...o});m.color.convertSRGBToLinear();return m};
 const SHELL=mk('#343539'),BAND=mk('#232427',{roughness:.4}),FLOOR=mk('#1f2023',{roughness:.85,metalness:.05,envMapIntensity:.4}),SMOOTH=mk('#26272a',{roughness:.42}),METAL=mk('#8d9094',{roughness:.35,metalness:.85}),GOLD=mk('#b08a45',{roughness:.35,metalness:.8}),GLASS=mk('#08090a',{roughness:.45,metalness:0,envMapIntensity:.15}),LINE='#0d0d0f',HOLE='#050506',INK='#b9bcc0';
 const rb=(w,h,d,r,m,b=.15)=>k.rbox(w,h,d,r,m,b),lathe=(p,m,n=72)=>k.mesh((()=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);l.rotateX(PI/2);return l})(),m);
 const line=(pts,r=.12,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(24,pts.length*2),r,5,!!closed),m);

 /* ---------- cutting: keep the part of a triangle list where f > 0; the edge is searched exactly ---------- */
 const clip=(tri,f)=>{const o=[],cut=(a,b)=>{let p=a,q=b;for(let i=0;i<14;i++){const m=p.map((v,j)=>(v+q[j])/2);f(m)>0?p=m:q=m}return p};
  for(const t of tri){const s=t.map(p=>f(p)>0),n=s.filter(Boolean).length;if(n==3)o.push(t);else if(n){const i=n==1?s.indexOf(true):s.indexOf(false),a=t[i],b=t[(i+1)%3],c=t[(i+2)%3],u=n==1?cut(a,b):cut(b,a),v=n==1?cut(a,c):cut(c,a);n==1?o.push([a,u,v]):o.push([u,b,c],[u,c,v])}}return o};
 const tris=g=>{const P=g.attributes.position,I=g.index.array,o=[],v=i=>[P.getX(i),P.getY(i),P.getZ(i)];for(let i=0;i<I.length;i+=3)o.push([v(I[i]),v(I[i+1]),v(I[i+2])]);return o};
 const solid=(tri,m,nor)=>{const g=new T.BufferGeometry,P=tri.flat();g.setAttribute('position',new T.Float32BufferAttribute(P.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(P.length*2).fill(0),2));if(nor)g.setAttribute('normal',new T.Float32BufferAttribute(P.flatMap(p=>{const n=nor(p),l=Math.hypot(...n)||1;return n.map(v=>v/l)}),3));else g.computeVertexNormals();return k.mesh(g,m)};
 const len=p=>Math.hypot(...p),lerp=(a,b,t)=>a+(b-a)*t;
 const tab=(L)=>y=>{if(y<=L[0][1])return L[0][0];for(let i=1;i<L.length;i++)if(y<=L[i][1])return lerp(L[i-1][0],L[i][0],(y-L[i-1][1])/(L[i][1]-L[i-1][1]));return L[L.length-1][0]};
 const rrsd=(x,y,cx,cy,w,h,r)=>{const a=Math.abs(x-cx)-w/2+r,b=Math.abs(y-cy)-h/2+r;return -(Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r)};

 /* a piece that follows the sphere: f > 0 inside, box [x0,x1,y0,y1], height h above the sphere, skirt down to d */
 const onBall=(f,b,h,m,o={})=>{const n=o.n||28,s=o.s||1,q=[],P=(x,y)=>{const z=Math.sqrt(Math.max(0,R*R-x*x-y*y)),e=(R+h)/R;return [x*e,y*e,s*z*e]};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x0=lerp(b[0],b[1],i/n),x1=lerp(b[0],b[1],(i+1)/n),y0=lerp(b[2],b[3],j/n),y1=lerp(b[2],b[3],(j+1)/n);q.push([[x0,y0],[x1,y0],[x1,y1]],[[x0,y0],[x1,y1],[x0,y1]])}
  return solid(clip(q,p=>f(p[0],p[1])).map(t=>t.map(p=>P(p[0],p[1]))),m,p=>p)};
 const rim=(cx,cy,w,h,r)=>{const o=[];for(const [x,y,a] of [[cx+w/2-r,cy-h/2+r,-PI/2],[cx+w/2-r,cy+h/2-r,0],[cx-w/2+r,cy+h/2-r,PI/2],[cx-w/2+r,cy-h/2+r,PI]]){for(let i=0;i<=8;i++)o.push([x+r*Math.cos(a+i*PI/16),y+r*Math.sin(a+i*PI/16)])}return o.flatMap((p,i)=>{const q=o[(i+1)%o.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/2));return Array.from({length:n},(_,j)=>[lerp(p[0],q[0],j/n),lerp(p[1],q[1],j/n)])})};
 const wall=(O,h0,h1,m,s=1,sh=.35)=>{const q=[],P=(p,h)=>{const e=(R+h)/R;return [p[0]*e,p[1]*e,s*Math.sqrt(R*R-p[0]**2-p[1]**2)*e]};O.forEach((a,i)=>{const b=O[(i+1)%O.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)return;q.push([P(a,h0),P(b,h0),P(a,h1)],[P(b,h0),P(b,h1),P(a,h1)])});return solid(q,m)};
 const key=(cx,cy,w,h,r,H,m=SMOOTH)=>{const g=new T.Group,b=[cx-w/2,cx+w/2,cy-h/2,cy+h/2];g.add(onBall((x,y)=>rrsd(x,y,cx,cy,w,h,r),b,H,m));g.add(wall(rim(cx,cy,w,h,r),-.4,H,m));return g};
 const seam=(cx,cy,w,h,r,s=1,H=.03)=>line(rim(cx,cy,w,h,r).map(p=>{const e=(R+H)/R;return [p[0]*e,p[1]*e,s*e*Math.sqrt(R*R-p[0]**2-p[1]**2)]}),.14,LINE,1);

 const jack=(g,r=3.2)=>{g.add(k.ring(r,1.75,.35,METAL));g.add(k.cyl(1.75,.08,HOLE));return g};

 /* ---------- outline, measured ---------- */
 const YT=50.4,YB=-46.3;                         /* the two seams around the sphere */
 const wt=tab([[56,50.4],[52.5,52],[48,55.3],[44.5,58.6],[41.8,62.6],[40,66.3],[38.9,68.5],[31.6,109.3],[31.6,115]]);      /* half width of the handle at each height */
 const wb=tab([[60,46],[57.5,48.5],[52,52],[47,54.5],[43,58],[40.4,61.5],[39,65],[31.6,106],[31,115]]);                   /* the same for the lower band */
 const shelf=r=>r>97?56.7-(r-97)*1.18:56.7+Math.max(0,97-Math.max(r,44))*.117;
 const L8=[0,45,90,135,180,225,270,315].map(a=>a*PI/180),axis=a=>[Math.sin(a),0,Math.cos(a)];
 const seat=p=>Math.min(...L8.map(a=>{const n=axis(a),q=p[0]*n[0]+p[2]*n[2];return q<0?99:Math.sqrt(Math.max(0,p[0]**2+p[1]**2+p[2]**2-q*q))-37.9}));
 const ball=tris(new T.SphereGeometry(R,300,200)),part=(...f)=>f.reduce((t,g)=>clip(t,g),ball),turn=(p,m,n=160)=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);return k.mesh(l,m)};
 const quad=(A,B)=>{const q=[];for(let i=0;i<A.length-1;i++)q.push([A[i],B[i],A[i+1]],[B[i],B[i+1],A[i+1]]);return q};
 const onS=(x,y,s=1,h=0)=>{const e=(R+h)/R;return [x*e,y*e,s*Math.sqrt(Math.max(0,R*R-x*x-y*y))*e]};

 /* ---------- middle with the eight lenses ---------- */
 all.add(solid(part(p=>YT-p[1],p=>p[1]-YB,seat),SHELL,p=>p));
 {const r=Math.sqrt(R*R-YB*YB),c=[];for(let i=0;i<160;i++)c.push([r*Math.sin(i*PI/80),YB,r*Math.cos(i*PI/80)]);all.add(line(c,.22,LINE,1))}
 const eye=canvas(256,256,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()};a(1.45,[[0,'#05080a'],[.4,'#0a1214'],[.62,'#101b1f'],[.68,'#060708'],[1,'#0b0c0d']]);a(.5,[[0,'#020303'],[.7,'#0c1518'],[1,'#1c2a30']]);a(.22,[[0,'#000'],[1,'#0a0f12']])});
 L8.forEach(a=>{const g=k.group(all,0,0,0);g.rotation.y=a;
  g.add(lathe([[38,105.4],[38,107.2],[37.4,107.6],[28.7,111.9],[28.5,111.5],[28.2,111.5],[28,111.8],[25.7,111.8],[25.4,110.8]],SMOOTH));g.add(lathe([[38.25,106.9],[38.2,107.35],[37.9,107.5]],LINE));
  const d=new T.SphereGeometry(46.4,56,20,0,PI*2,0,Math.asin(25.4/46.4));d.rotateX(PI/2);const Q=d.attributes.position,V=d.attributes.uv;for(let i=0;i<Q.count;i++)V.setXY(i,.5+Q.getX(i)/50.8,.5+Q.getY(i)/50.8);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.05,metalness:.2,envMapIntensity:1}));put(g,m,0,0,118.5-46.4);k.part('lenses',g,{zoom:9,n:[0,0,1],at:[0,0,117]})});
 for(const a of [22.5,112.5,202.5,292.5]){const g=k.group(all,0,0,0);g.rotation.y=a*PI/180;const m=new T.Group;m.add(k.ring(1.9,1.2,.1,SMOOTH));m.add(k.cyl(1.2,.05,k.mat('#dfe6ea',{emissive:'#d5e2e8',emissiveIntensity:.5})));put(g,m,0,0,R-.02);k.part('microphones',m,{zoom:6})}

 /* ---------- inside: seen when the lid is off ---------- */
 const lid=k.group(all,0,0,0),oct=(()=>{const o=[],a=59,b=26;for(const [x,z] of [[a,b],[b,a],[-b,a],[-a,b],[-a,-b],[-b,-a],[b,-a],[a,-b]])o.push([x,z]);return o})();
 {const W0=k.group(all,0,0,0);W0.add(turn([[102.1,YT],[99.4,YT],[98.8,YT-1.2],[98.4,42],[67,41.9]],FLOOR));
  const q=[],O=oct.map(p=>p.map(v=>v*1.035)),D=-39;O.forEach((a,i)=>{const b=O[(i+1)%8];q.push([[a[0],42,a[1]],[b[0],42,b[1]],[a[0],D,a[1]]],[[b[0],42,b[1]],[b[0],D,b[1]],[a[0],D,a[1]]],[[a[0],D,a[1]],[b[0],D,b[1]],[0,D,0]]);const n=8,A=Math.atan2(a[0],a[1]),B0=Math.atan2(b[0],b[1]);let B=B0;while(B-A>PI)B-=2*PI;while(B-A<-PI)B+=2*PI;for(let j=0;j<n;j++){const c=t=>[68*Math.sin(lerp(A,B,t)),41.95,68*Math.cos(lerp(A,B,t))],e=t=>[lerp(a[0],b[0],t),41.95,lerp(a[1],b[1],t)];q.push([c(j/n),c((j+1)/n),e(j/n)],[c((j+1)/n),e((j+1)/n),e(j/n)])}});W0.add(solid(q,FLOOR));
  for(const s of [1,-1]){const g=new T.Group;g.add(k.box(17,7,2.6,SMOOTH));put(g,k.box(14.5,1.2,.8,METAL),0,1.6,2.6);const w=k.group(W0,s*60.2,38.6,0);w.rotation.y=-s*PI/2;w.add(g);k.part('buckles',g,{zoom:12,n:[0,1.1,1]})}}
 const bat=k.group(all,0,0,0);{const g=new T.Group,H=78,A=oct.slice().map(p=>p.map(v=>v*.985)),pack=mk('#3a3c40',{roughness:.6});const q=[],ed=(h0,h1,s0,s1)=>A.forEach((a,i)=>{const b=A[(i+1)%8],P=(p,h,s)=>[p[0]*s,h,p[1]*s];q.push([P(a,h0,s0),P(b,h0,s0),P(a,h1,s1)],[P(b,h0,s0),P(b,h1,s1),P(a,h1,s1)])});ed(-H,-2,1,1);ed(-2,0,1,.97);A.forEach((a,i)=>{const b=A[(i+1)%8];q.push([[a[0]*.97,0,a[1]*.97],[b[0]*.97,0,b[1]*.97],[0,0,0]])});g.add(solid(q,pack));
  A.forEach((a,i)=>g.add(line([[a[0],-H,a[1]],[a[0],-2,a[1]],[a[0]*.97,0,a[1]*.97]],.2)));{const c=[];A.forEach((a,i)=>{const b=A[(i+1)%8];for(let j=0;j<8;j++)c.push([lerp(a[0],b[0],j/8)*1.001,-H+9,lerp(a[1],b[1],j/8)*1.001])});g.add(line(c,.2,LINE,1))}
  const f=k.group(g,0,0,oct[1][1]*.985+.02);const dots=canvas(256,420,c=>{c.fillStyle='#2b2d30';c.fillRect(0,0,256,420);c.fillStyle='#0c0d0e';for(let y=0;y<30;y++)for(let x=0;x<19;x++){c.beginPath();c.arc(9+x*14+(y%2)*7-3,9+y*14,4.6,0,7);c.fill()}});put(f,k.mesh(new T.PlaneGeometry(34,54),mk('#ffffff',{map:dots,roughness:.8})),0,-36,.05);
  const h=k.face(g,'top',0,0,0),st=new T.Shape;st.moveTo(-19,0);st.lineTo(-17,6);st.quadraticCurveTo(-16,8.5,-13,8.5);st.lineTo(13,8.5);st.quadraticCurveTo(16,8.5,17,6);st.lineTo(19,0);const hd=k.mesh(new T.ExtrudeGeometry(st,{depth:3,bevelEnabled:true,bevelSize:.5,bevelThickness:.5,bevelSegments:2}),SMOOTH);put(g,hd,0,0,47);
  bat.add(g);bat.position.y=40;k.part('battery',g,{zoom:15,n:[.2,.4,1],at:[0,4,56]})}

 /* ---------- lid with the handle ---------- */
 const X1=y=>32.4-(y-62.7)*.118,rec=p=>p[2]<0?-9:Math.min(X1(p[1])-Math.abs(p[0]),p[1]-62.7,91.4-p[0]*p[0]*.0045-p[1]);
 {const g=new T.Group;
  g.add(solid(clip(part(p=>p[1]-YT-.12,p=>wt(p[1])-Math.abs(p[0]),p=>-rec(p)),p=>3.6-Math.hypot(p[0],p[2]+5.2)>0&&p[1]>0?-1:1),SHELL,p=>p));
  g.add(turn([[102.2,YT+.12],[101.9,YT+.5],[97.6,56.2],[97,56.75],[44,shelf(44)],[0,shelf(0)]],SHELL));
  /* legs: from the edge of the handle to the shelf and to the edge of the grip hole */
  const FR=[[57.2,81.3],[56.4,64],[53.2,45],[49.4,34],[44.5,24.5],[38.2,11.8],[34.4,7.4],[31.9,5.2]],RE=[[56.4,-82.9],[55.6,-76.6],[51.5,-71.6],[46.1,-68.7],[41,-66.4],[35.8,-64.7]];
  const HF=[[5.2,63],[11,68],[15.6,75],[16.6,82],[14.2,89.5],[8.5,95.6],[0,99.6],[-9,101.6],[-18,101.8]],HR=[[-64.7,62.9],[-63,67],[-57.5,76.5],[-51,84.5],[-43,91.5],[-34.5,97],[-26,100.5],[-18,101.8]];
  const sm=(p,n)=>new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),false,'catmullrom',.5).getSpacedPoints(n).map(v=>[v.x,v.y,v.z]);
  const hx=y=>y<66?32.5:Math.min(33.4,wt(Math.sqrt(y*y))-1);
  for(const s of [1,-1])for(const [F,H,zs] of [[FR,HF,1],[RE,HR,-1]]){
   const lo=F.map(([x,z])=>[x,shelf(Math.hypot(x,z)),z]),up=H.map(([z,y])=>[31.9,y,z]),B=[...sm(lo,26),...sm(up,44)].map(p=>[p[0]*s,p[1],p[2]]);
   /* the edge on the sphere: from the seam up to the top of the grip hole */
   const E=[];for(let y=YT+.15;y<109.3;y+=.7){const x=wt(y),z=R*R-x*x-y*y;if(z>0)E.push([x,y,zs*Math.sqrt(z)])}const zt=E[E.length-1][2];for(let i=1;i<=24;i++){const z=lerp(zt,-18,i/24);E.push([31.6,Math.sqrt(R*R-31.6**2-z*z),z])}
   const A=sm(E.filter((_,i)=>i%2==0||i==E.length-1),B.length-1).map(p=>{const n=len(p);return [s*p[0]*R/n,p[1]*R/n,p[2]*R/n]}),N=12,rows=[];
   for(let j=0;j<=N;j++){const t=j/N;rows.push(A.map((a,i)=>{const b=B[i],dd=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),c=[s*Math.min(Math.abs(a[0]),Math.abs(b[0])),lerp(a[1],b[1],.5+.32*((x=>x*x*(3-2*x))(1-Math.min(1,i/A.length/.75)))),lerp(a[2],b[2],.5)],o=a.map((v,m)=>(1-t)*(1-t)*v+2*t*(1-t)*c[m]+t*t*b[m]);const lim=o[1]>62.6?wt(o[1]):99;{const X=Math.abs(o[0]),w=1.5;if(X>lim-w)o[0]=s*(X>lim+w?lim:X-(X-lim+w)**2/(4*w))}return o}))}
   const pos=rows.flat(),n=B.length,idx=[];for(let j=0;j<N;j++)for(let i=0;i<n-1;i++){const u=j*n+i;idx.push(u,u+1,u+n,u+1,u+n+1,u+n)}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));G.setAttribute('uv',new T.Float32BufferAttribute(new Array(pos.length*2).fill(0),2));G.setIndex(idx);G.computeVertexNormals();g.add(k.mesh(G,SHELL));
   g.add(line(A.filter((_,i)=>i%2==0||i==A.length-1).map(p=>p.map(v=>v*1.0005)),.16));
   if(s>0){const pts=sm(up,44),q=[];for(let i=0;i<pts.length-1;i++)for(let j=0;j<6;j++){const x0=lerp(-31.9,31.9,j/6),x1=lerp(-31.9,31.9,(j+1)/6),a=pts[i],b=pts[i+1];q.push([[x0,a[1],a[2]],[x1,a[1],a[2]],[x0,b[1],b[2]]],[[x1,a[1],a[2]],[x1,b[1],b[2]],[x0,b[1],b[2]]])}
    const nr=p=>{let m=0,v=1e9;pts.forEach((c,i)=>{const e=(c[1]-p[1])**2+(c[2]-p[2])**2;if(e<v){v=e;m=i}});const a=pts[Math.max(0,m-1)],b=pts[Math.min(pts.length-1,m+1)];return [0,-(b[2]-a[2])*-zs,-(b[1]-a[1])*zs]};g.add(solid(q,FLOOR,p=>{const n=nr(p);return n}))}
   /* small seam where the shelf ends against the leg */
   g.add(line([[s*56.4,YT+.4,zs*85.4],[s*56.9,53.6,zs*83.4],[s*57,56.6,zs*81.8]],.16))}
  {const r=Math.sqrt(R*R-YT*YT),c=[];for(let i=0;i<160;i++)c.push([r*Math.sin(i*PI/80),YT,r*Math.cos(i*PI/80)]);g.add(line(c,.2,LINE,1))}
  /* recess for the antennas */
  {const q=[],zb=66,n=24,side=s=>{const a=[],b=[];for(let i=0;i<=n;i++){const y=lerp(62.7,91.4-X1(91)**2*.0045,i/n),x=X1(y);a.push([s*x,y,Math.max(zb,Math.sqrt(R*R-x*x-y*y))]);b.push([s*28.4,y,zb])}return quad(a,b)};q.push(...side(1),...side(-1));
   const a=[],b=[],c=[],d=[];for(let i=0;i<=n;i++){const t=-1+2*i/n,x=t*28.7,y=91.4-x*x*.0045;a.push([x,y,Math.max(zb,Math.sqrt(R*R-x*x-y*y))]);b.push([t*28.4,y,zb]);d.push([t*28.4,62.7,zb]);const X=t*32.4;c.push([X,62.7,Math.sqrt(R*R-X*X-62.7**2)])}q.push(...quad(a,b),...quad(b,d),...quad(d,c));g.add(solid(q,FLOOR));
   g.add(line([...c.map(p=>p.map(v=>v*1.0004))],.16));
   const f=k.face(g,'top',0,62.75,0),F=(id,o,x,z,v={})=>{put(f,o,x,-z,0);k.part(id,o,{zoom:6,...v});return o};
   for(const [s,id,w] of [[-1,'gps-antenna','GPS'],[1,'wifi-antenna','AP']]){const o=new T.Group;const base=new T.Group;base.add(k.ring(6,4,.35,SMOOTH));put(f,base,s*23.3,-77.6,0);o.add(k.cyl(3.4,6.4,GOLD));for(let i=1;i<8;i++)put(o,k.ring(3.52,3.2,.25,GOLD),0,0,.6+i*.7);F(id,o,s*23.3,77.6,{n:[0,-.4,1]});
    const u=new T.Group;u.add(lathe([[5,0],[5.1,.4],[5,13],[4.7,13.6],[4,14.4],[3.6,70],[4.6,71],[4.9,74],[4.4,77.4],[2.6,79.2],[0,79.6]],mk('#1b1c1e',{roughness:.6})));put(f,u,s*23.3,-77.6,1.2);k.part(id,u,{zoom:13,n:[.1,-1,.2],at:[0,0,45]});k.extra('antennas',u);const t=k.text(w,{h:2.1,color:INK});put(f,t,s*23.6,-86.7,.1)}
   {const o=new T.Group;o.add(rb(28.4,13.2,.3,1.4,HOLE,.03));put(f,o,0,-78.4,0);
    const u=new T.Group;u.add(rb(14.6,7.2,.4,.7,METAL,.05));put(u,rb(13.4,6,.1,.4,HOLE,.01),0,0,.4);put(u,rb(11.6,2,.12,.2,k.mat('#e9e9ea'),.02),0,1.2,.42);put(u,k.cyl(.01,.01,HOLE),0,0,0);F('usb2',u,-4.9,78);u.position.z=.3;
    const m=jack(new T.Group,3.1);F('audio-in',m,8,78.3);m.position.z=.3}
  }
  /* mounting point on the handle, and the name */
  {const f=k.face(g,'top',0,Math.sqrt(R*R-5.2**2)-.35,-5.2),o=new T.Group;o.add(k.ring(3.7,2.7,.3,SMOOTH));o.add(k.cyl(2.7,.08,HOLE));f.add(o);k.part('mount',o,{zoom:7})}
  {const c=canvas(1024,216,x=>{x.fillStyle='#8f9296';x.font='600 176px Barlow,Arial,sans-serif';x.textBaseline='middle';const w='TITAN',L=[...w].map(q=>x.measureText(q).width),gap=(1000-L.reduce((a,b)=>a+b))/4;let X=12;[...w].forEach((q,i)=>{x.fillText(q,X,112);X+=L[i]+gap})}),G=new T.PlaneGeometry(47.5,10,24,4),Q=G.attributes.position;for(let i=0;i<Q.count;i++){const x=Q.getX(i),z=28-Q.getY(i);Q.setXYZ(i,x*1.001,Math.sqrt(R*R-x*x-z*z)+.12,z)}G.computeVertexNormals();const m=k.mesh(G,new T.MeshBasicMaterial({map:c,transparent:true,depthWrite:false}));m.castShadow=false;g.add(m)}
  lid.add(g);k.part('lid',g,{zoom:16,n:[.3,.8,.8],at:[20,104,0]})}

 /* ---------- lower half: ledge with card slots, cooling slots, flat bottom ---------- */
 const BY=-82.6,G0=[96.3,-53.6],G1=[75.8,-80.2],gr=y=>y>-66.9?lerp(96.3,87.6,(y+53.6)/-13.3):lerp(87.6,75.8,(y+66.9)/-13.3);
 {const g=k.group(all,0,0,0),mid=[];for(let y=-53.6;y>-80.2;y-=1.9)mid.push([gr(y),y]);
  const pan=p=>{const r=Math.hypot(p[0],p[2]);return Math.min(r-59.2,29-Math.abs(p[2]),p[1]+99)*(Math.abs(p[0])>40?1:-1)},body=turn([[104,YB],[102.6,YB-.1],[102.2,YB-.6],[99.6,-52.4],[99,-52.7],[96.6,-52.9],...mid,[75.8,-80.2],[72.6,BY],[59,BY],[52.6,BY]],SHELL),low=p=>p[1]<-77.9?-pan(p):1;
  const bt=tris(body.geometry),keep=bt.filter(t=>t.every(p=>p[1]>-74)),cutt=bt.filter(t=>!t.every(p=>p[1]>-74));const sub=t=>{let o=[t];for(let i=0;i<4;i++)o=o.flatMap(([a,b,c])=>{const m=(p,q)=>p.map((v,j)=>(v+q[j])/2),l=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),x=l(a,b),y=l(b,c),z=l(c,a);return x>=y&&x>=z?[[a,m(a,b),c],[m(a,b),b,c]]:y>=z?[[a,b,m(b,c)],[a,m(b,c),c]]:[[a,b,m(a,c)],[m(a,c),b,c]]});return o};
  g.add(solid(clip([...keep,...clip(cutt.flatMap(sub),low)],p=>p[2]>0?Math.max(Math.abs(p[0])-29,-81.5-p[1],p[1]+53.2):1),SHELL));
  /* cooling slots */
  {const q=[];for(let i=0;i<136;i++){const a=i*2*PI/136,w=.95;if(Math.abs(Math.sin(a))<.33)continue;const P=(y,s)=>{const r=gr(y)+.09;return [r*Math.sin(a)+s*w*Math.cos(a),y,r*Math.cos(a)-s*w*Math.sin(a)]};for(let j=0;j<10;j++){const y0=lerp(-55.6,-78.4,j/10),y1=lerp(-55.6,-78.4,(j+1)/10);q.push([P(y0,-1),P(y1,-1),P(y0,1)],[P(y1,-1),P(y1,1),P(y0,1)])}}const m=solid(q,k.mat(HOLE));m.castShadow=false;g.add(m)}
  /* crescent hollows in the flat bottom, and the middle */
  const f=k.face(g,'bottom',0,BY,0);{const s=new T.Shape;s.absarc(0,0,52.7,0,PI*2);const h=[];for(const q of [1,-1]){const p=[];const a0=Math.asin(34.4/52.6),a1=Math.asin(21/42.2);for(let i=0;i<=30;i++){const a=lerp(-a0,a0,i/30);p.push([q*52.5*Math.cos(a),52.5*Math.sin(a)])}p.push([q*38.2,35],[q*37,34.2],[q*36.7,33],[q*36.7,21]);for(let i=0;i<=20;i++){const a=lerp(a1,-a1,i/20);p.push([q*42.2*Math.cos(a),42.2*Math.sin(a)])}p.push([q*36.7,-21],[q*36.7,-33],[q*37,-34.2],[q*38.2,-35]);h.push(p);const H=new T.Path(p.map(v=>new T.Vector2(...v)));s.holes.push(H);const w=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];w.push([[...a,0],[...b,0],[...a,-4]],[[...b,0],[...b,-4],[...a,-4]])});f.add(solid(w,FLOOR))}f.add(k.mesh(new T.ShapeGeometry(s,60),SHELL));put(f,k.mesh(new T.CircleGeometry(53,80),FLOOR),0,0,-4)}
  /* two hollows with the ports */
  const PZ=4.6,Fy=-BY-PZ;for(const s of [1,-1]){const O=[],I=[],n=20;for(let i=0;i<=n;i++){const z=lerp(-29,29,i/n);O.push([s*Math.sqrt(77.7**2-z*z),z]);I.push([s*Math.sqrt(59.2**2-z*z),z])}const q=[...quad(O.map(p=>[p[0],-Fy,p[1]]),I.map(p=>[p[0],-Fy,p[1]])),...quad(I.map(p=>[p[0],-Fy,p[1]]),I.map(p=>[p[0],BY,p[1]]))];for(const i of [0,n]){const m=8,a=[],b=[];for(let j=0;j<=m;j++){const x=lerp(I[i][0],O[i][0],j/m),r=Math.hypot(x,I[i][1]);a.push([x,-Fy,I[i][1]]);b.push([x,r<72.6?BY:Math.min(-Fy,lerp(BY,-80.2,(r-72.6)/3.2)+(r>75.8?(r-75.8)*1.1:0)),I[i][1]])}q.push(...quad(a,b))}g.add(solid(q,FLOOR))}
  const h=k.face(g,'bottom',0,-Fy,0),P=(id,o,x,z,v={})=>{put(h,o,x,z,.02);k.part(id,o,{zoom:6,...v});return o};
  {const o=new T.Group;o.add(k.ring(1.4,.8,.06,SMOOTH));o.add(k.cyl(.8,.05,HOLE));P('reset',o,-68,21.6,{zoom:5})}
  {const o=new T.Group;for(let i=0;i<5;i++){const a=PI/2+i*PI*.4;put(o,k.cyl(.85,.05,HOLE),2.1*Math.cos(a),2.1*Math.sin(a),0)}o.add(k.cyl(.6,.05,HOLE));P('speaker',o,-61,22.6)}
  {const o=new T.Group,u=k.usbc();u.scale.set(8.94/.36,3.26/.15,10);u.rotation.z=PI/2;o.add(u);P('usb-c',o,-67.3,11.1)}
  {const o=new T.Group;o.add(rb(7.4,14.8,.3,.7,METAL,.05));put(o,rb(6.2,13.6,.1,.4,HOLE,.01),0,0,.27);put(o,rb(2,11.8,.12,.2,'#2f6fd0',.02),-1.2,0,.3);P('usb3',o,-65.3,-5.1)}
  P('audio-in',jack(new T.Group,3.1),-66.6,-20);
  {const o=new T.Group;o.add(k.plate([[-1.8,-3.1],[-.6,-3.6],[1.8,-3.6],[1.8,3.6],[-.6,3.6],[-1.8,3.1]],.25,METAL,.05));put(o,k.plate([[-1.2,-2.6],[-.4,-3],[1.2,-3],[1.2,3],[-.4,3],[-1.2,2.6]],.1,HOLE,0),0,0,.24);put(o,k.box(.5,4.4,.08,METAL),.1,0,.36);P('hdmi',o,67.2,16.8)}
  {const o=new T.Group;o.add(k.plate([[-5.6,-7.2],[3.4,-7.2],[3.4,-3.6],[5,-3.6],[5,3.6],[3.4,3.6],[3.4,7.2],[-5.6,7.2]],.25,METAL,.05));put(o,k.plate([[-4.8,-6.3],[2.6,-6.3],[2.6,-2.9],[4.2,-2.9],[4.2,2.9],[2.6,2.9],[2.6,6.3],[-4.8,6.3]],.1,HOLE,0),0,0,.24);for(let i=0;i<8;i++)put(o,k.box(1.8,.45,.08,GOLD),-3.6,-3.6+i*1.03,.36);P('lan',o,66.1,0)}
  {const o=new T.Group;o.add(k.ring(3.7,2.8,.3,METAL));o.add(k.cyl(2.8,.06,HOLE));put(o,k.cyl(.9,.25,METAL),0,0,.04);P('dc-in',o,65,-16.9)}
  for(const [w,x,z,a] of [['HDMI',56.2,17.3,-1.27],['LAN',56.4,0,-1.57]]){const t=k.text(w,{h:2.1,color:INK});t.rotation.z=a;put(f,t,x,z,.1)}
  /* card slots on the ledge */
  const slot=()=>{const o=new T.Group;o.add(rb(26.8,4.4,.25,.5,HOLE,.03));put(o,rb(23.6,1.9,.5,.3,'#23262b',.05),0,-.1,.05);return o};
  for(const a of [45,90,135,225,270,315]){const w=k.group(g,0,0,0);w.rotation.y=a*PI/180;const o=slot(),b=k.group(w,0,-49.4,100.9);b.rotation.x=Math.atan2(3,5.8);b.add(o);k.part('sd-slots',o,{zoom:8})}
  for(const [s,y] of [[1,-49.6],[-1,-49.6],[-1,-60.6]]){const w=k.group(all,0,0,0);w.rotation.y=s>0?0:PI;const o=slot(),t=Math.asin(-y/R),b=k.group(w,0,y,R*Math.cos(t)+.02);b.rotation.x=t;b.add(o);put(o,k.plate((()=>{const p=[[-9,-2]];for(let i=0;i<=16;i++){const x=9-18*i/16;p.push([x,-2.2-3*(1-(x/9)**2)])}p.push([-9,-2]);return p.reverse()})(),.06,'#17181a',0),0,0,.05);k.part('sd-slots',o,{zoom:8})}}

 /* ---------- lower band with the display ---------- */
 const D={d:109.8,n:[0,-.743,.67],v:[0,.67,.743]},uv=p=>[p[0],p[1]*D.v[1]+p[2]*D.v[2]],BOT=-110.2,rcs=p=>{if(p[2]<0||p[1]>-40)return -9;const [u,v]=uv(p);return rrsd(u,v,0,3.4,49.6,56.4-u*u*.004,5)};
 {const g=k.group(all,0,0,0);const lo=part(p=>YB-p[1],p=>wb(-p[1])-Math.abs(p[0]),p=>p[1]-BOT,p=>-rcs(p));g.add(solid(lo,SHELL,p=>p));
  const RI=105.6;g.add(solid(clip(clip(tris(new T.SphereGeometry(RI,260,180)),p=>YB-p[1]),p=>Math.min(wb(-p[1])-2-Math.abs(p[0]),-rcs(p.map(v=>v*R/RI)))).filter(t=>Math.abs(t[0][2])<72),FLOOR,p=>p.map(v=>-v)));
  for(const s of [1,-1]){const A=[],B=[],C=[],pt=(y,z)=>{const x=wb(y);return [s*x,-y,z]};for(const z of [1,-1]){const L=[];for(let y=46.4;y<109;y+=.6){const x=wb(y),q=R*R-x*x-y*y;if(q>0)L.push(pt(y,z*Math.sqrt(q)))}const zE=Math.sqrt(R*R-wb(109)**2-109**2);if(z<0)L.reverse();A.push(...L);if(z>0&&zE)for(let i=1;i<8;i++){const Z=lerp(zE,-zE,i/8);A.push([s*wb(109.5),-Math.sqrt(Math.max(0,R*R-wb(109.5)**2-Z*Z)),Z])}}
   for(const p of A){const e=1-2.2/R;B.push([p[0]-s*1.6,p[1]*e,p[2]*e]);const y=-p[1],i=RI/R;C.push([p[0]-s*2.4,p[1]*i,p[2]*i])}g.add(solid([...quad(A,B),...quad(B,C)],SHELL));g.add(line(A.map(p=>p.map(v=>v*1.0004)),.17))}
  /* flat round foot with the 3/8 inch thread */
  const f=k.face(g,'bottom',0,BOT,0),m=new T.Group;put(f,k.cyl(30.2,.05,SHELL),0,0,-.05);m.add(lathe([[29.7,0],[29.7,.4],[29.2,.6],[22.2,.6],[21.7,.1],[4.9,.1]],mk('#1d1e20',{roughness:.85})));m.add(k.ring(5.4,4.4,.35,METAL));m.add(k.cyl(4.4,.08,HOLE));f.add(m);k.part('mount-bottom',m,{zoom:11,el:0});
  /* recess, display block and keys: a flat face that sits as a chord in the sphere */
  const d=k.group(all,D.n[0]*D.d,D.n[1]*D.d,D.n[2]*D.d);d.rotation.x=Math.atan2(.743,.67);
  {const O=rim(0,3.4,49.6,56.4,5),q=[],top=(u,v)=>Math.sqrt(Math.max(0,R*R-u*u-v*v))-D.d;O.forEach((a,i)=>{const b=O[(i+1)%O.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)return;const h=p=>v=>[p[0],p[1]+(v?0:0),v],A=h(a),B=h(b);q.push([A(top(...a)),B(top(...b)),A(-9)],[B(top(...b)),B(-9),A(-9)])});d.add(solid(q,FLOOR));put(d,rb(49.4,56.2,.2,5,FLOOR,.02),0,3.4,-9.2)}
  put(d,rb(45.4,47.4,8.6,4,SHELL,.8),0,0,-8.8);
  put(d,rb(42.6,23.4,.2,2.2,GLASS,.05),0,11.5,-.15);
  {const s=k.screen(31.1,15.5,1024,(c,w,h,st)=>TIS.draw(c,w,h,st||{screen:'home'})),o=new T.Group;o.add(s);put(d,o,0,12.2,.12);k.part('oled',o,{zoom:6.5})}
  {const o=new T.Group;o.add(rb(29.6,1.9,.12,.9,'#2a2c2f',.03));put(d,o,0,1.8,.08);for(const s of [1,-1]){const l=new T.Group;l.add(rb(4.4,1.1,.12,.5,k.mat('#f2f4f6',{emissive:'#e8eef2',emissiveIntensity:.9}),.02));put(d,l,s*11.6,1.8,.16);k.part('power-indicator',l,{zoom:5})}}
  /* key field: two keys at the left, the up and down key at the right, a round key in the middle */
  put(d,rb(38.4,17.6,.1,2.4,LINE,.02),0,-11.2,0);
  const kp=(x0,x1,y0,y1)=>{const p=[],r=2.2,cut=6.1,s=Math.sign(x0+x1),X=s>0?[x0,x1]:[-x1,-x0],pts=[];const U=y1>0&&y0<0;const arc=(a,b)=>{for(let i=0;i<=10;i++){const t=lerp(a,b,i/10);pts.push([cut*Math.cos(t),cut*Math.sin(t)])}};const a=Math.acos(X[0]/cut);if(U){arc(a,-a)}else if(y0>=0){arc(a,Math.asin(y0/cut));}else arc(Math.asin(y1/cut),-a);const c=(cx,cy,a0)=>{for(let i=0;i<=5;i++){const t=a0+i*PI/10;pts.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}};pts.push([X[0],y0]);if(y0<-1)c(X[1]-r,y0+r,-PI/2);else pts.push([X[1],y0]);if(y1>1)c(X[1]-r,y1-r,0);else pts.push([X[1],y1]);pts.push([X[0],y1]);return s>0?pts:pts.map(p=>[-p[0],p[1]]).reverse()};
  const ic=(f,w=5.2)=>{const t=canvas(128,128,c=>{c.strokeStyle=c.fillStyle='#c4c7cb';c.lineWidth=9;c.lineCap=c.lineJoin='round';f(c)});const m=k.mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));m.castShadow=false;return m};
  const K=(id,b,icons)=>{const o=new T.Group;o.add(k.plate(kp(...b),.6,SMOOTH,.12));for(const [i,x,y] of icons)put(o,ic(i),x,y,.86);put(d,o,0,-11.2,.05);k.part(id,o,{press:.4,zoom:5,at:[(b[0]+b[1])/2*1.1,(b[2]+b[3])/2,.6]})};
  const X0=.35,X9=18.9,Y9=8.5;
  K('return-button',[-X9,-X0,.3,Y9],[[c=>{c.beginPath();c.arc(66,64,34,-PI*.8,PI*.55);c.stroke();c.beginPath();c.moveTo(24,30);c.lineTo(36,52);c.lineTo(60,42);c.stroke()},-12.4,4.1]]);
  K('setting-button',[-X9,-X0,-Y9,-.3],[[c=>{c.beginPath();c.arc(64,64,27,0,7);c.lineWidth=16;c.stroke();for(let i=0;i<8;i++){const a=i*PI/4;c.beginPath();c.moveTo(64+34*Math.cos(a),64+34*Math.sin(a));c.lineTo(64+46*Math.cos(a),64+46*Math.sin(a));c.stroke()}},-12.4,-4.3]]);
  K('switch-button',[X0,X9,-Y9,Y9],[[c=>{c.beginPath();c.moveTo(28,82);c.lineTo(64,46);c.lineTo(100,82);c.stroke()},12.4,4.2],[c=>{c.beginPath();c.moveTo(28,46);c.lineTo(64,82);c.lineTo(100,46);c.stroke()},12.4,-4.2]]);
  put(d,k.box(18.4,.3,.05,LINE),9.6+0,-11.2,.8);
  {const o=new T.Group;o.add(k.cyl(5.5,.75,SMOOTH));put(o,ic(c=>{c.beginPath();c.arc(64,64,42,0,7);c.stroke()},7),0,0,.8);put(d,o,0,-11.2,.05);k.part('power-button',o,{press:.4,zoom:5,at:[0,0,.8]})}}

 TI.door.set=v=>{const a=Math.min(1,v*1.7),b=Math.max(0,v-.45)/.55;lid.position.y=150*a;bat.position.y=40+82*b};TI.door.set(0)};
