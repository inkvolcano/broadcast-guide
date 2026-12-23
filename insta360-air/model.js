/* Insta360 Air, 3D model. Published size: 37.6 mm wide, 26.5 g.
   Front and top are measured in Insta360's line drawing (11 pixels per mm), the side in its product photo. The case comes from one product photo.
   All numbers are millimetres. 0,0,0 is the middle of the ball, y is up, +z is the first lens. */
const IA={};
IA.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.17);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#0d0e0f',{roughness:.6}),TOP=mk('#050607',{roughness:.3}),BAND=mk('#191a1c',{roughness:.5}),CAP=mk('#101112',{roughness:.5}),SEAM=mk('#050506',{roughness:.9}),RIM=mk('#0a0a0b',{roughness:.35}),EDGE=mk('#55585b',{metalness:.7,roughness:.35}),GLASS=mk('#05060a',{roughness:.06,metalness:.35}),RING=mk('#24262a',{roughness:.4}),STEEL=mk('#8d9094',{metalness:.85,roughness:.3}),PIT=mk('#030304',{roughness:1}),TONGUE=mk('#1a1b1d'),LED=mk('#045a2a',{roughness:.4}),CASE=mk('#0c0d0e',{roughness:.9,metalness:0}),CASEIN=mk('#08090a',{roughness:.95,metalness:0});
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setIndex(idx);g.computeVertexNormals();
  const n=g.attributes.normal,c=[0,1,2].map(i=>pos.reduce((a,p)=>a+p[i],0)/pos.length);let d=0;pos.forEach((p,i)=>d+=(p[0]-c[0])*n.getX(i)+(p[1]-c[1])*n.getY(i)+(p[2]-c[2])*n.getZ(i));if(d<0){for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];g.setIndex(idx);g.computeVertexNormals()}return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}const o=surf(rows.flat(),idx,m),v=o.geometry.attributes.normal;
  /* closed loops: same normal at the first and last point, so no line shows where they meet */
  rows.forEach((r,j)=>{const p=j*n,q=p+n-1;if(Math.hypot(...r[0].map((x,i)=>x-r[n-1][i]))<1e-6){const u=new T.Vector3(v.getX(p)+v.getX(q),v.getY(p)+v.getY(q),v.getZ(p)+v.getZ(q)).normalize();v.setXYZ(p,u.x,u.y,u.z);v.setXYZ(q,u.x,u.y,u.z)}});return o};
 const line=(p,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),true,'catmullrom',.02),p.length*2,r,5,true),m);
 /* rounded rectangle, e = 2 is a round corner, a little more is squarer */
 const rr=(w,h,r,e=2,n=14)=>{const o=[],P=(c)=>Math.sign(c)*Math.pow(Math.abs(c),2/e);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([a*(w/2-r)+r*P(Math.cos(t)),b*(h/2-r)+r*P(Math.sin(t))])}return o};
 const circ=(r,n=72)=>[...Array(n)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ShapeGeometry(s,24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,z);g.computeVertexNormals();return k.mesh(g,m)};
 const lathe=(p,m,n=72)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 const R=17.85,B=-16.9,P=14.9,cam=k.group(root);
 /* lays a flat name on a curved surface */
 const bend=(n,f)=>n.traverse(o=>{const b=o.geometry?.parameters;if(!b)return;const q=new T.PlaneGeometry(b.width,b.height,24,6),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...f(p.getX(i),p.getY(i)));q.computeVertexNormals();o.geometry=q});
 /* ball, cut flat at both lenses and at the bottom */
 {const rows=[],n=160,m=60,t0=Math.acos(P/R);for(let j=0;j<=m;j++){const t=t0+(PI-2*t0)*j/m,r=R*Math.sin(t),z=R*Math.cos(t);rows.push([...Array(n+1)].map((_,i)=>{const a=-PI/2+i*2*PI/n;return [r*Math.cos(a),Math.max(B,r*Math.sin(a)),z]}))}cam.add(grid(rows,BODY));
  const f=put(cam,new T.Group,0,B-.02,0);f.rotation.x=PI/2;f.add(flat(circ(5.9),BODY))}
 /* strip and dark top, with the small light in the middle */
 const zone=(y0,y1,r,m,c)=>{const p=[],q=16;for(let i=0;i<=q;i++){const y=y0+(y1-y0)*i/q;p.push([Math.sqrt(Math.max(0,r*r-y*y)),y])}const g=k.mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),120),m);(c||cam).add(g);return g};
 zone(12.4,14.7,R+.04,BAND);
 {const g=k.group(cam);zone(14.7,R+.06,R+.06,TOP);const f=turnUp(g,R+.07);f.add(flat(circ(.52),SEAM,.01),flat(circ(.4),LED,.03));k.part('led-indicator',g,{n:[0,.95,.32],at:[0,R+.1,0],zoom:3.6})}
 function turnUp(p,y){const f=put(p,new T.Group,0,y,0);f.rotation.x=-PI/2;return f}
 for(const y of [12.4,14.7]){const r=Math.sqrt(R*R-y*y)+.05;cam.add(line(circ(r,120).map(q=>[q[0],y,q[1]]),.05,SEAM))}
 /* round covers left and right, each with a bridge to the top */
 for(const a of [1,-1]){const s=put(cam,new T.Group,0,0,0);s.rotation.y=a>0?0:PI;const q=new T.Group;q.rotation.y=PI/2;s.add(q);
  const dome=[];for(let i=0;i<=14;i++){const r=8.1*(1-i/14);dome.push([r,17.05+1.75*(1-(r/8.1)**2)])}
  q.add(lathe([[9.75,14.6],[9.8,15.2],[9.8,16.1],[9.62,16.5],[9.2,16.75],[8.3,17.12]],CAP,120),lathe([[8.3,17.12],[8.28,16.8],[8.12,16.8],[8.1,17.05]],SEAM,120),lathe(dome,CAP,120));
  {const n=k.text('Insta360 Air',{h:1.75,color:'#c9ccd0'});bend(n,(x,y)=>[x,y,17.12+1.75*(1-(x*x+y*y)/65.6)]);q.add(n)}
  const rows=[],w=3.85,t0=.42,t1=Math.asin(14.7/(R+.3)),fil=t=>w+1.9*Math.pow(Math.max(0,1-(t-t0)/.16),2);for(let j=0;j<=26;j++){const t=t0+(t1-t0)*j/26,h=fil(t),row=[],pt=(z,o)=>{const r=Math.sqrt((R+o)**2-z*z);return [r*Math.cos(t),r*Math.sin(t),z]};row.push(pt(-h,-.15));for(let i=0;i<=12;i++)row.push(pt(-h+2*h*i/12,.3));row.push(pt(h,-.15));rows.push(row)}s.add(grid(rows,CAP));
  for(const b of [-1,1])s.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([...Array(20)].map((_,j)=>{const t=t0+(t1-t0)*j/19,z=b*(fil(t)+.05),r=Math.sqrt((R+.03)**2-z*z);return new T.Vector3(r*Math.cos(t),r*Math.sin(t),z)})),40,.07,5,false),SEAM));
  /* seam from the cover to the bottom */
  s.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([...Array(16)].map((_,j)=>{const t=-.6-.63*j/15;return new T.Vector3((R+.01)*Math.cos(t),(R+.01)*Math.sin(t),0)})),30,.045,5,false),SEAM))}
 /* lenses */
 for(const a of [1,-1]){const g=put(cam,new T.Group,0,0,0),q=new T.Group;q.rotation.y=a>0?0:PI;g.add(q);
  q.add(lathe([[9.9,P-.12],[9.84,P+.03],[9.6,P+.06],[7.75,P+.14]],BODY,120),line(circ(9.72,120).map(p=>[...p,P+.05]),.05,SEAM),lathe([[7.75,P-.2],[7.75,P+.8],[7.6,P+1.05],[7.35,P+1.1],[7.2,P+.95]],RIM,120),lathe([[7.2,P+.95],[6.9,P+1.25],[5.75,P+1.45],[5.6,P+1.35]],RIM,120),line(circ(7.72,120).map(p=>[...p,P+.85]),.05,EDGE));
  const d=[];for(let i=0;i<=18;i++){const t=i/18*PI/2;d.push([5.6*Math.cos(t),P+1.3+2.3*Math.sin(t)])}q.add(lathe(d,GLASS,96));for(const [r,m] of [[4.6,RING],[3.3,RING],[1.9,RING]]){const z=P+1.3+2.3*Math.sqrt(1-(r/5.6)**2);q.add(line(circ(r,90).map(p=>[...p,z+.01]),.05,m))}
  k.part(a>0?'lens-1':'lens-2',g,{n:[.12,.1,a],at:[0,0,a*18.4],zoom:10})}
 /* small hole for the firmware update, low on the first lens side */
 {const y=-15.75,z=Math.sqrt(R*R-y*y),f=put(cam,new T.Group,0,y,z);f.rotation.x=Math.asin(-y/R);const g=new T.Group;f.add(g);const e=(a,b)=>circ(1,40).map(q=>[q[0]*a,q[1]*b]);g.add(flat(e(.85,.62),EDGE,.05),flat(e(.7,.48),PIT,.08));k.part('update-pinhole',g,{n:[.1,-.05,1],at:[0,0,.1],zoom:3.2})}
 /* USB plug */
 {const g=put(cam,new T.Group,0,B,0),q=(i,y)=>{const p=rr(8.1-2*i,2.4-2*i,1.19-i);return [...p,p[0]].map(a=>[a[0],y,a[1]])};g.add(grid([q(0,0),q(0,-6.1),q(.12,-6.3),q(.32,-6.3),q(.36,-1.5)],STEEL));const f=put(g,new T.Group,0,-1.5,0);f.rotation.x=PI/2;f.add(flat(rr(7.4,1.7,.8),PIT));const t=put(g,k.box(6,4,.65,TONGUE),0,-3.6,0);k.part('usb-connector',g,{n:[.1,-.25,1],at:[0,-3.6,1.2],zoom:4})}
 /* silicone case, open on one side. The camera stands in its rim */
 {const G=put(root,new T.Group,0,-53.9,0),Hc=41.7,hw=y=>{const d=y-31;return y<17?0:d<0?Math.sqrt(Math.max(0,196-d*d)):14-3.6*(d/10.7)**2},rad=y=>{const u=(y-20)/ (y>20?21.7:20);return 22.85-(y>20?7.45:7.85)*Math.pow(Math.abs(u),2.15)};
  const ys=[];for(let i=0;i<=20;i++)ys.push(17*i/20);for(let i=1;i<=50;i++)ys.push(17+(Hc-17)*Math.pow(i/50,1.5));
  const row=(y,o)=>{const r=Math.max(1,rad(y)-o),w=Math.asin(Math.min(.95,hw(y)/rad(y)));return [...Array(121)].map((_,i)=>{const a=w+(2*PI-2*w)*i/120;return [r*Math.cos(a),y+(o?.0:0),-r*Math.sin(a)]})};
  const out=ys.map(y=>row(y,0)),inn=ys.filter(y=>y>=3).map(y=>row(y,2.6)),n=120;G.add(grid(out,CASE),grid(inn,CASEIN));
  const up=ys.map((y,i)=>[y,i]).filter(q=>q[0]>=17).map(q=>q[1]),off=ys.length-inn.length;for(const e of [0,n])G.add(grid(up.map(j=>[out[j][e],inn[j-off][e]]),CASE));
  G.add(grid([out[out.length-1],inn[inn.length-1]],CASE));const f=put(G,new T.Group,0,.01,0);f.rotation.x=PI/2;f.add(flat(circ(rad(0)),CASE));const f2=put(G,new T.Group,0,3,0);f2.rotation.x=-PI/2;f2.add(flat(circ(rad(3)-2.6),CASEIN));
  /* the name follows the round case, as on the photo */
  {const n=k.text('Insta360',{h:3.6,color:'#5c6065'});bend(n,(x,y)=>{const r=rad(y+15.5)+.06;return [r*Math.sin(x/r),y+15.5,r*Math.cos(x/r)]});G.add(n)}
  k.part('silicone-case',G,{n:[.5,.1,1],at:[0,24,22],zoom:22});k.extra('case',G)}
};
