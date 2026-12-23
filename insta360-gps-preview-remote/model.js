/* Insta360 GPS Preview Remote, 3D model. Published size 41.8 x 48.5 x 15 mm.
   The front is measured in Insta360's own front photo (0.0492 mm per pixel), the other sides in the drawings on page 5 of the PDF booklet.
   All numbers are millimetres. 0,0,0 is the middle, y is up (the side with the buttons), +z is the screen. */
const GR={};
GR.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,3,0);root.scale.setScalar(.1);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#191a1c',{roughness:.55,metalness:.15}),RIM=mk('#232427',{roughness:.4,metalness:.3}),BACK=mk('#191a1c',{roughness:.7}),GLASS=mk('#060607',{roughness:.12,metalness:.2}),SEAM=mk('#0c0c0e',{roughness:.8}),PIT=mk('#030304',{roughness:1}),BTN=mk('#202124',{roughness:.4,metalness:.35}),GOLD=mk('#c9a45a',{metalness:.8,roughness:.3}),PLATE=mk('#0f1011',{roughness:.5});
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setIndex(idx);g.computeVertexNormals();
  const n=g.attributes.normal,c=[0,1,2].map(i=>pos.reduce((a,p)=>a+p[i],0)/pos.length);let d=0;pos.forEach((p,i)=>d+=(p[0]-c[0])*n.getX(i)+(p[1]-c[1])*n.getY(i)+(p[2]-c[2])*n.getZ(i));if(d<0){for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];g.setIndex(idx);g.computeVertexNormals()}return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}const o=surf(rows.flat(),idx,m),v=o.geometry.attributes.normal;
  /* closed loops: same normal at the first and last point, so no line shows where they meet */
  rows.forEach((r,j)=>{const p=j*n,q=p+n-1;if(Math.hypot(...r[0].map((x,i)=>x-r[n-1][i]))<1e-6){const u=new T.Vector3(v.getX(p)+v.getX(q),v.getY(p)+v.getY(q),v.getZ(p)+v.getZ(q)).normalize();v.setXYZ(p,u.x,u.y,u.z);v.setXYZ(q,u.x,u.y,u.z)}});return o};
 const line=(p,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),true,'catmullrom',.02),p.length*2,r,5,true),m);
 /* rounded rectangle, e = 2 is a round corner, a little more is squarer */
 const rr=(w,h,r,e=2,n=14)=>{const o=[],P=(c)=>Math.sign(c)*Math.pow(Math.abs(c),2/e);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([a*(w/2-r)+r*P(Math.cos(t)),b*(h/2-r)+r*P(Math.sin(t))])}return o};
 const circ=(r,n=72)=>[...Array(n)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0)=>{const g=new T.ShapeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q))),24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,z);g.computeVertexNormals();return k.mesh(g,m)};
 const lathe=(p,m,n=72)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 const W=41.8,H=48.5,R=12,E=2.25,ring=(i,z)=>{const p=rr(W-2*i,H-2*i,Math.max(R-i,1),E);return [...p,p[0]].map(q=>[...q,z])};
 /* housing: [inset, z] */
 root.add(grid([[1.35,-7.5],[.75,-7.36],[.25,-6.95],[.04,-6.3],[0,-5.6],[0,3.1]].map(q=>ring(...q)),BODY),flat(rr(W-2.7,H-2.7,R-1.35,E),BACK,-7.5));
 root.add(grid([[0,3.1],[.1,3.7],[.5,4.5],[1.2,5.15],[1.9,5.5],[2.3,5.55],[2.35,5.2]].map(q=>ring(...q)),RIM),line(ring(1.4,-7.51).slice(0,-1),.05,SEAM),line(ring(2.42,5.45).slice(0,-1),.13,SEAM));
 /* glass with the display under it */
 {const g=new T.Group;root.add(g);g.add(grid([[2.5,5.2],[2.55,5.9],[2.8,6.55],[3.3,7.08],[4,7.4],[4.8,7.5]].map(q=>ring(...q)),GLASS),flat(rr(W-9.6,H-9.6,R-4.8,E),GLASS,7.5));
  const d=k.screen(30.25,33.85,1230,GRS.draw);d.traverse(o=>{if(o.geometry?.type==='PlaneGeometry'){const q=new T.ShapeGeometry(new T.Shape(rr(30.25,33.85,5.8).map(p=>new T.Vector2(...p))),24),p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/30.25+.5,p.getY(i)/33.85+.5);o.geometry=q}});put(g,d,0,1.6,7.56);
  put(g,k.text('Insta360',{h:2.6,color:'#8d929b'}),0,-18.35,7.55);
  k.part('touch-screen',g,{n:[.05,.05,1],at:[0,1.6,7.6],zoom:7})}
 /* top side: Shutter Button on the right, Power Button on the left */
 {const f=put(root,new T.Group,7.2,H/2,-1),g=new T.Group;f.rotation.x=-PI/2;f.add(g);g.add(lathe([[4.65,-.3],[4.65,.1],[4.45,.25],[4.05,.25],[3.95,.1]],RIM),lathe([[3.88,.05],[3.88,.72],[3.7,.88],[3.4,.93],[0,.86]],BTN));k.part('shutter-button',g,{press:1,n:[.1,-.45,1],at:[0,0,.9],zoom:3})}
 {const f=put(root,new T.Group,-7.25,H/2,-1),g=new T.Group;f.rotation.x=-PI/2;f.add(g);const p=(i,z)=>{const q=rr(8.6-2*i,3.3-2*i,1.64-i);return [...q,q[0]].map(a=>[...a,z])};g.add(flat(rr(9,3.7,1.84),SEAM,.03),grid([p(0,-.2),p(0,.62),p(.12,.76),p(.3,.8)],BTN),flat(rr(8,2.7,1.34),BTN,.8));k.part('power-button',g,{press:1,n:[-.1,-.45,1],at:[0,0,.8],zoom:3})}
 /* left side: speaker */
 {const f=put(root,new T.Group,-W/2,-5,0),g=new T.Group;f.rotation.y=-PI/2;f.add(g);g.rotation.z=0;const i=new T.Group;i.rotation.z=PI/2;g.add(i);i.add(flat(rr(13.2,4.5,2.24),SEAM,.02),flat(rr(12.8,4.1,2.04),PLATE,.05));for(let j=0;j<4;j++)i.add(put(new T.Group,flat(circ(.62,24),PIT,.09),(j-1.5)*2.7,0,0));k.part('speaker',g,{n:[.35,.1,1],at:[0,0,.1],zoom:3})}
 /* back: four contacts at the bottom, two small holes at the top */
 {const b=new T.Group;b.rotation.y=PI;root.add(b);
  const g=put(b,new T.Group,0,-18.2,7.5);g.add(flat(rr(12.3,4.4,2.19),SEAM,.03),flat(rr(11.8,3.9,1.94),PLATE,.06));for(let j=0;j<4;j++)g.add(put(new T.Group,new T.Group().add(flat(circ(1.1,36),PIT,.09),lathe([[.86,.08],[.8,.2],[.6,.26],[0,.26]],GOLD,36)),(j-1.5)*2.7,0,0));k.part('charging-points',g,{n:[.05,.15,1],at:[0,0,.2],zoom:3});
  const h=put(b,new T.Group,0,19.2,7.5);for(const x of [-3,3])h.add(put(new T.Group,flat(circ(.42,24),PIT,.05),x,0,0));k.part('back-holes',h,{n:[.05,-.1,1],at:[0,0,.1],zoom:3})}
};
