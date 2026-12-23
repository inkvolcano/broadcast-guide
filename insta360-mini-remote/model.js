/* Insta360 Mini Remote, 3D model. Published size 19 x 36 x 9.5 mm.
   The front is measured in Insta360's front photo (0.0857 mm per pixel), the groove, the back half and the port in two product photos at an angle.
   All numbers are millimetres. 0,0,0 is the middle, y is up, +z is the front. */
const MR={};
MR.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,3.2,0);root.scale.setScalar(.16);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#1d1e1f',{roughness:.55,metalness:.15}),BTN=mk('#1a1b1c',{roughness:.5,metalness:.15}),SEAM=mk('#070708',{roughness:.8}),GROOVE=mk('#0e0f10',{roughness:.8}),RED=mk('#a30a0f',{roughness:.5}),PIT=mk('#030304',{roughness:1}),STEEL=mk('#8d9094',{metalness:.85,roughness:.3});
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
 const W=19,H=36,S=(H-W)/2;
 /* long round outline, i = how far inside the edge; cut = flat bottom at this y */
 const sta=(i,cut)=>{const r=W/2-i,o=[],n=40;for(let e=0;e<2;e++)for(let j=0;j<=n;j++){const a=(e+j/n)*PI;o.push([r*Math.cos(a),r*Math.sin(a)+(e?-S:S)])}return cut==null?o:o.map(q=>[q[0],Math.max(q[1],cut)])},ring=(i,z,c)=>{const p=sta(i,c);return [...p,p[0]].map(q=>[...q,z])};
 /* front half */
 {const rows=[ring(1.4,-1.05),ring(.35,-1),ring(.06,-.75),ring(0,-.3),ring(0,.9)];for(let i=1;i<=12;i++){const t=PI/2*i/12;rows.push(ring(4.2*(1-Math.cos(t)),.9+3.85*Math.sin(t)))}
  const sk=grid(rows,BODY),N=sk.geometry.attributes.normal;for(let i=N.count-ring(0,0).length;i<N.count;i++)N.setXYZ(i,0,0,1);root.add(sk,flat(sta(4.2),BODY,4.75))}
 /* groove and back half with the flat bottom */
 const C=-15.1;root.add(grid([ring(1.4,-.9,C+.7),ring(1.4,-1.75,C+.7)],GROOVE));
 root.add(grid([ring(1.4,-1.7,C+.5),ring(.55,-1.72,C),ring(.3,-2,C),ring(.3,-3.7,C),ring(.55,-4.35,C+.2),ring(1.1,-4.7,C+.6),ring(1.7,-4.75,C+1.1)],BODY),flat(sta(1.7,C+1.1),BODY,-4.75));
 /* the button: slightly hollow, with a red dot. The front is curved, so it sits in a raised round edge */
 {const g=put(root,new T.Group,0,8.9,4.75);g.add(lathe([[5.88,-2.2],[5.88,.16],[5.7,.2],[5,.14],[2.5,.07],[0,.05]],BTN),flat(circ(1.42),RED,.09),line(circ(5.95).map(q=>[...q,.05]),.08,SEAM));k.part('button',g,{press:1,n:[.1,.1,1],at:[0,0,0],zoom:3.6})}
 {const g=put(root,new T.Group,0,-8.8,4.75);g.add(flat(rr(1.15,7.7,.57),SEAM,.03),flat(rr(.85,7.4,.42),mk('#2b2d2e',{roughness:.4}),.06));k.part('indicator-light',g,{n:[.1,-.1,1],at:[0,0,0],zoom:3.2})}
 /* Type-C port in the flat bottom of the back half */
 {const f=put(root,new T.Group,0,C,-3.05),g=new T.Group;f.rotation.x=PI/2;f.add(g);const q=rr(8.7,2.9,1.44);g.add(flat(q,STEEL,.03,[rr(8.1,2.3,1.14).reverse()]),flat(rr(8.1,2.3,1.14),PIT,.02),flat(rr(6.3,.6,.1),mk('#1a1b1d'),.035));k.part('usb-port',g,{n:[.15,-.7,1],at:[0,0,0],zoom:3.6})}
};
