/* Insta360 4K (4K beta), 3D model. Insta360 publishes no size. All numbers are millimetres, read from the photos on its support page "How to Use the Insta360 4K Camera".
   Scale: the 1/4 inch tripod thread, the micro USB port and the microSD slot in the photo of the bottom have standard sizes and give a width of about 70 mm.
   Height from the photo of the front (2.1 times the width), depth from the photo of the bottom. Together about 147 x 70 x 31 mm, plus or minus a few mm.
   0,0,0 is the middle. y is up, +z is the side with the lights. */
const FK={};
FK.build=(k)=>{
 const T=k.T,put=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p&&p.add(o);return o},PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.045);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const WHITE=mk('#a9acaf',{roughness:.55}),DARK=mk('#131417',{roughness:.55}),BASE=mk('#121212',{roughness:.6}),SEAM=mk('#060607',{roughness:.9}),GLASS=mk('#131416',{roughness:.12,metalness:.3}),RUB=mk('#0d0d0e',{roughness:.95}),PIT=mk('#020203',{roughness:1}),RING=mk('#101113',{roughness:.35,metalness:.4}),GLOSS=mk('#08080a',{roughness:.12,metalness:.3}),STEEL=mk('#8f9296',{metalness:.8,roughness:.3}),GOLD=mk('#a8740b',{metalness:.7,roughness:.35}),PAPER=mk('#b4b6b8',{roughness:.7}),LEDG=mk('#2c2d2f',{roughness:.3}),DOME=mk('#20304a',{transparent:true,opacity:.32,roughness:.03,metalness:.35,depthWrite:false}),tb='#6c6c6c';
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
 /* polygon with rounded corners: [x, y, radius] */
 const poly=(p,n=6)=>{const o=[];p.forEach(([x,y,r=0],i)=>{if(!r)return o.push([x,y]);const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],u=[a[0]-x,a[1]-y],v=[b[0]-x,b[1]-y],lu=Math.hypot(...u),lv=Math.hypot(...v),an=Math.acos((u[0]*v[0]+u[1]*v[1])/lu/lv),d=Math.min(r/Math.tan(an/2),lu*.48,lv*.48),A=[x+u[0]/lu*d,y+u[1]/lu*d],B=[x+v[0]/lv*d,y+v[1]/lv*d];for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*A[0]+2*s*t*x+t*t*B[0],s*s*A[1]+2*s*t*y+t*t*B[1]])}});return o};
 /* plate from an outline, from z0 to z1 with a soft edge b */
 const plate=(p,z0,z1,m,b=.2,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ExtrudeGeometry(s,{depth:Math.max(.01,z1-z0-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:1});g.translate(0,0,z0+b);return k.mesh(g,m)};
 const at=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),loop=(w,h,r,e)=>(i,z)=>{const p=rr(w-2*i,h-2*i,Math.max(r-i,.6),e);return [...p,p[0]].map(q=>[...q,z])};
 const turn=(p,rx=0,ry=0,rz=0)=>{const g=new T.Group;g.rotation.set(rx,ry,rz);p.add(g);return g};
 const W=70,D=31,RC=4.2,B0=-73.5,LX=-8.5,LY=47;
 const slab=(y0,y1,m,b=.25,i=0,p=root)=>{const g=turn(p,-PI/2);g.add(plate(rr(W-2*i,D-2*i,RC-i),y0,y1,m,b));return g};
 /* body: base, white part, dark head, lid */
 slab(B0,-72,BASE);slab(-72,24.2,WHITE,.12);slab(24.2,71,DARK,.12);slab(70.8,71.4,SEAM,0,.3);
 {const g=turn(root,-PI/2);g.add(plate(rr(W,D,RC),71.2,73.2,BASE,.5,[rr(W-4,D-4,RC-1.6)]),flat(rr(W-3.6,D-3.6,RC-1.5),GLASS,72.75))}
 /* cooling holes: 13 rows of 20 + 8 and 12 rows of 19 + 7 on each half, 1352 in all. iF Design gives 1,350. They get bigger towards the bottom */
 {const pos=[],idx=[],a0=W/2-RC,b0=D/2-RC,wrap=(s)=>{const q=Math.abs(s),g=Math.sign(s);if(q<=a0)return [s,D/2,0];const t=(q-a0)/RC;return [g*(a0+RC*Math.sin(t)),b0+RC*Math.cos(t),g*t]};
  const dot=(x,z,an,y,r)=>{const c=pos.length/3,n=[Math.sin(an),Math.cos(an)],u=[Math.cos(an),-Math.sin(an)];pos.push(x+n[0]*.06,y,z+n[1]*.06);for(let i=0;i<10;i++){const t=i*PI/5,p=r*Math.cos(t);pos.push(x+n[0]*.06+u[0]*p,y+r*Math.sin(t),z+n[1]*.06+u[1]*p);idx.push(c,c+1+i,c+1+(i+1)%10)}};
  for(let j=0;j<25;j++){const y=-8.8-j*2.558,r=.36+.42*j/24,o=j%2,nf=20-o,ns=8-o;for(let i=0;i<nf;i++){const [x,z,a]=wrap((i-(nf-1)/2)*3.42);dot(x,z,a,y,r);dot(-x,-z,a+PI,y,r)}for(let i=0;i<ns;i++){const z=(i-(ns-1)/2)*3.42;dot(W/2,z,PI/2,y,r);dot(-W/2,z,-PI/2,y,r)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const h=put(root,new T.Group);h.add(k.mesh(g,PIT));k.part('cooling-holes',h,{n:[.15,0,1],at:[0,-40,16],zoom:11})}
 const F=put(root,new T.Group,0,0,D/2),R=turn(root,0,PI);R.position.z=-D/2;
 {const t=k.text('Insta360',{h:3.4,color:'#4c4e52'});put(F,t,0,3.4,.05)}
 /* lenses: on both sides left of the middle when you look at them */
 for(const [id,p] of [['lens-front',F],['lens-back',R]]){const g=put(p,new T.Group,LX,LY,0);g.add(lathe([[16,-.3],[16,1.1],[15.7,1.5],[14.6,1.9],[14.2,1.8]],RING,96),lathe([[14.2,1.8],[13.8,.9],[11.6,.4],[11.2,.7],[10.8,.7],[10.4,.1],[8.4,-.2]],GLOSS,96),lathe([[8.4,-.2],[7.8,.3],[7.4,.3],[6.8,-.5],[4.6,-.8]],mk('#232933',{metalness:.5,roughness:.25}),96),lathe([[4.6,-.8],[3.2,-.2],[1.7,.2],[0,.3]],mk('#24153a',{roughness:.08,metalness:.4}),64));
  const q=[],RR=16.2;for(let i=0;i<=20;i++){const a=14.2*(1-i/20);q.push([a,1.75+Math.sqrt(RR**2-a*a)-Math.sqrt(RR**2-14.2**2)])}g.add(lathe(q,DOME,96));k.part(id,g,{n:[.25,.1,1],at:[0,-9,5],zoom:8})
  const s=put(p,new T.Group,LX,LY,0);s.add(plate(circ(21,96),0,.25,PAPER,.05,[circ(16.3,96)]));if(p==F)k.part('calibration-sticker',s,{n:[.2,.1,1],at:[14,12,.3],zoom:9});k.extra('sticker',s)}
 /* lights on the front edge of the lid, with their signs under them */
 {const Lx={'wifi-light':19.6,'power-light':27},lamp=(m)=>{const g=new T.Group;g.add(put(null,k.box(2.1,2.05,.5,m),0,0,.05),put(null,k.box(2.1,.5,1.9,m),0,.85,-.75));return g};
  for(const id in Lx){const g=put(F,new T.Group,Lx[id],72.25,0);g.add(lamp(LEDG));const c=id=='power-light'?'#25e06a':'#2f62ff',l=put(F,new T.Group,Lx[id],72.25,.06);l.scale.setScalar(1.03);l.add(lamp(new T.MeshBasicMaterial({color:c,toneMapped:false})));k.part(id,g,{n:[.1,.35,1],at:[0,0,.5],zoom:4.4});k.extra('wifi',l);if(id=='power-light'){const l2=put(F,new T.Group,Lx[id],72.25,.06);l2.scale.setScalar(1.03);l2.add(lamp(new T.MeshBasicMaterial({color:c,toneMapped:false})));k.extra('ready',l2)}}
  const ic=mk('#09090a'),s=put(F,new T.Group,19.6,67.6,.04);
  const arcs=(r0,r1)=>{const p=[];for(let i=0;i<=10;i++){const a=PI*(.26+.48*i/10);p.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=10;i>=0;i--){const a=PI*(.26+.48*i/10);p.push([r0*Math.cos(a),r0*Math.sin(a)])}return p};
  for(const [a,b] of [[0,.35],[.65,.95],[1.25,1.55]])s.add(put(null,flat(arcs(a||.01,b),ic),-2,-.75,0));s.add(flat([[-.35,-.9],[-.1,-.9],[.45,.9],[.2,.9]],ic),put(null,flat([[-1.1,-.8],[1.1,-.8],[1.1,.45],[.5,.45],[.3,.8],[-.3,.8],[-.5,.45],[-1.1,.45]],ic,0,[circ(.42,20)]),2,0,0));
  const b=put(F,new T.Group,27,67.6,.04);b.add(flat(rr(2.8,1.5,.2),ic,0,[rr(2.4,1.1,.1)]),put(null,flat(rr(.25,.7,.05),ic),1.55,0,0),put(null,flat(rr(1.2,.8,.05),ic),-.45,0,0))}
 /* key on the right side: only its edge can be seen in the photo of the front */
 {const g=turn(put(root,new T.Group,W/2,48.5,0),0,PI/2);const q=put(g,new T.Group);q.add(flat(rr(4.5,18.5,1.4),SEAM,.03),plate(rr(4,18,1.2),-.2,.6,DARK,.2));k.part('side-key',q,{n:[-.3,.1,1],at:[0,0,.6],zoom:7})}
 /* top: small screen, button, two dots */
 {const U=turn(root,-PI/2);U.position.y=72.78;
  const s=put(U,new T.Group,-15.5,0,0);s.add(flat(rr(21.4,10.8,.4),mk('#1b1c1e',{roughness:.2}),.03));k.part('top-screen',s,{n:[0,-.55,1],at:[0,0,.1],zoom:6});
  for(const [x,p] of [['ready','cam-video'],['wifi','cam-wifi']]){const d=k.screen(20.6,10.3,824,(c,w,h)=>FKS.draw(c,p,w,h));put(U,d,-15.5,0,.08);k.extra(x,d)}
  const b=put(U,new T.Group,19.5,0,0);b.add(lathe([[8,.02],[7.9,.12],[7.2,-.25],[6.9,-.3]],mk('#232426',{roughness:.3})),lathe([[6.9,-.3],[6.8,.35],[6.4,.6],[0,.7]],GLASS),lathe([[2.25,.66],[2.25,.76],[1.95,.76],[1.95,.66]],GOLD,48));k.part('power-button',b,{press:1,n:[0,-.55,1],at:[0,0,.7],zoom:6});
  U.add(put(null,flat(circ(.75,30),LEDG,.04),4.2,0,0),put(null,flat(circ(.75,30),LEDG,.04),27,-8.2,0))}
 /* bottom, laid out like the photo: right is -x, up is the back */
 {const U=turn(turn(root,PI/2),0,0,PI);U.position.y=0;U.parent.position.y=B0-.02;
  const P=(id,x,y,o,...m)=>{const g=put(U,new T.Group,x,y,0);g.add(...m);k.part(id,g,{n:[.03,.5,1],at:[0,0,.2],zoom:4.2,...o})};
  const box=(x0,x1,y0,y1)=>{const w=x1-x0,h=y1-y0;U.add(put(null,flat(rr(w,h,.5),mk('#4a4a4a'),.02,[rr(w-.26,h-.26,.4)]),(x0+x1)/2,(y0+y1)/2,0))};
  /* text set to the width w that the photo shows */
  const t=(s,w,x,y)=>{const o=k.text(s,{h:1.6,color:tb});o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,q=w/(b.max.x-b.min.x);o.scale.set(o.scale.x*q,o.scale.y*Math.min(q,1.05),1);put(U,o,x,y,.05)};
  box(-23.9,-14.6,8.2,12.7);box(-13,-5.6,8.2,12.6);box(-4.2,4,8.1,12.5);box(5,19.4,7.8,12.4);box(20.6,25,7.8,12.1);
  t('DC 5V',5.1,-9.3,11);t('RESET',6,-.2,10.9);t('Micro SD',7.7,10.8,10.6);
  {const m=mk('#4a4a4a'),z=.03;U.add(put(null,flat(rr(4.6,.22,.1),m),-18.4,11.2,z),put(null,flat(circ(.45,20),m),-20.7,11.2,z),put(null,flat([[0,.45],[.9,0],[0,-.45]],m),-16.2,11.2,z),put(null,flat(rr(1.6,.2,.1),m),-18.2,11.9,z),put(null,flat(circ(.3,16),m),-17.4,11.9,z),put(null,flat(rr(1.6,.2,.1),m),-17.8,10.5,z),put(null,flat(rr(.55,.55,.05),m),-17,10.5,z));
   U.add(put(null,flat([[-.8,1],[.5,1],[.8,.7],[.8,-1],[-.8,-1]],m,0,[[[-.35,.3],[.35,.3],[0,-.3]]]),16.4,10.6,z),put(null,flat(rr(.8,1.5,.4),m),22.4,10.7,z),put(null,flat(rr(1.4,.2,.1),m),22.4,9.1,z),put(null,flat(rr(.2,.7,.05),m),22.4,9.4,z))}
  P('usb-port',-22.1,8.4,{},flat(rr(8.6,3.4,1),SEAM,.03),flat(poly([[-3.7,-.2],[-2.9,-1.25],[2.9,-1.25],[3.7,-.2],[3.7,1.1,.4],[-3.7,1.1,.4]]),STEEL,.05),flat(poly([[-3.4,-.15],[-2.75,-.98],[2.75,-.98],[3.4,-.15],[3.4,.85,.3],[-3.4,.85,.3]]),PIT,.07),put(null,flat(rr(4.6,.55,.05),mk('#2c2c2e'),.09),0,.35,0));
  P('dc-in',-8.6,8.2,{},flat(circ(1.65,40),SEAM,.03),flat(circ(1.4,40),PIT,.05),flat(circ(.4,20),STEEL,.07));
  P('reset-hole',.5,8.3,{zoom:3.4},flat(circ(.85,30),SEAM,.03),flat(circ(.65,30),PIT,.05));
  P('sd-slot',12.8,7.3,{zoom:4.6},flat(poly([[-5.9,1.1,.2],[5.9,1.1,.2],[5.6,-.5,.3],[3,-1.4,1],[-3,-1.4,1],[-5.6,-.5,.3]]),PIT,.03),put(null,plate(rr(11,.75,.15),0,.35,mk('#141415',{roughness:.4}),.08),0,.5,0));
  P('mic-jack',25.3,6.5,{},lathe([[2.6,.02],[2.6,.3],[2.3,.4],[1.8,.35],[1.75,-.3]],mk('#1b1d21',{roughness:.4}),48),flat(circ(1.76,40),PIT,.04),flat(circ(1.1,30,),mk('#1a1a1a'),.06));
  P('tripod-thread',0,.1,{zoom:4.6},flat([...Array(48)].map((_,i)=>{const r=i%2?3.95:3.7,a=i*PI/24;return [r*Math.cos(a),r*Math.sin(a)]}),SEAM,.02),lathe([[3.3,.05],[3.2,.12],[2.9,.1],[2.55,-.2]],GOLD,48),flat(circ(2.6,48),mk('#4c3406',{metalness:.5}),.05),flat(circ(2,48),PIT,.07));
  {const m=mk('#4a4a4a'),z=.03,fr=x=>U.add(put(null,flat(rr(5.6,5.5,.6),m,.02,[rr(5.3,5.2,.5)]),x,1.6,0));[-21.6,-14.9,-8].forEach(fr);for(const s of [-1.1,1.1])U.add(put(null,flat([[-.2,-1.2],[.2,-1.2],[.2,.6],[.8,.6],[0,1.7],[-.8,.6],[-.2,.6]],m),-21.6+s,1.7,z));U.add(put(null,flat(rr(4,.3,.1),m),-21.6,-.2,z));
   const um=[];for(let i=0;i<=16;i++)um.push([2*Math.cos(i*PI/16),1.5*Math.sin(i*PI/16)]);U.add(put(null,flat(um,m),-14.9,1.3,z),put(null,flat(rr(.22,2,.1),m),-14.9,.5,z));for(const [a,b] of [[-1.4,3],[-.4,3.3],[.6,3.2],[1.5,2.7]])U.add(put(null,flat(rr(.2,.5,.1),m),-14.9+a,b,z));U.add(put(null,flat([[-1,1.8],[1,1.8],[.9,-.1],[.2,-.5],[.15,-1.7],[.8,-1.7],[.8,-2],[-.8,-2],[-.8,-1.7],[-.15,-1.7],[-.2,-.5],[-.9,-.1]],m,0,[[[-.1,1.6],[.35,.9],[0,.7],[.3,.1],[-.25,.75],[.1,.95]]]),-8,1.7,z))}
  /* left edge 24.6 mm from the middle */
  for(const [q,w,y] of [['POWER: DC IN 5V 3A',14.8,-4.3],['www.insta360.com',14.8,-6.2],['Insta360 4K beta 全景相机',18.6,-8.2],['Shenzhen Arashi Vision Company Limited',30.6,-12.1]])t(q,w,-24.6+w/2,y);
  /* QR code: only its square and three corner marks */
  {const q=put(U,new T.Group,17.4,-5.3,.02),m=mk('#4a4a4a');q.add(flat(rr(16.2,16.2,.05),m));for(const [x,y] of [[-5.6,5.6],[5.6,5.6],[-5.6,-5.6]])q.add(put(null,flat(rr(3.6,3.6,.02),BASE,.02,[rr(2.6,2.6,.02)]),x,y,0),put(null,flat(rr(1.6,1.6,.02),BASE,.02),x,y,0))}
  {const g=put(U,new T.Group);for(const x of [-31,31])g.add(put(null,flat(rr(7,28.6,3.45),SEAM,.02),x,0,0),put(null,plate(rr(6.4,28,3.15),0,.8,RUB,.25),x,0,0));k.part('rubber-strips',g,{n:[.03,.5,1],at:[31,0,.8],zoom:9})}}
 return root};
