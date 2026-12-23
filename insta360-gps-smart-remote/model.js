/* Insta360 GPS Smart Remote, 3D model. Insta360 publishes no size. Length and depth (81.3 and 17.8 mm) are from the shop Adorama,
   everything on the front is measured in Insta360's front photo (0.0422 mm per pixel) and agrees with the drawing in the online manual.
   All numbers are millimetres. 0,0,0 is the middle, y is up, +z is the front. */
const SR={};
SR.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,4.4,0);root.scale.setScalar(.1);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#1c1d1f',{roughness:.45,metalness:.25}),PLATE=mk('#1b1c1e',{roughness:.5,metalness:.2}),GLASS=mk('#08090a',{roughness:.15,metalness:.2}),SEAM=mk('#0b0b0d',{roughness:.8}),MARK=mk('#44474a',{roughness:.6});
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
 const at=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]);
 const W=34.4,H=81.3,R=5.7,E=2.2,F=8.9,ring=(i,z)=>{const p=rr(W-2*i,H-2*i,Math.max(R-i*.75,1.2),E);return [...p,p[0]].map(q=>[...q,z])};
 const win=[26.2,26.1,2.4],pad=[26.2,42.4,2.4],WY=23.95,PY=-15.7,cut=(s,y,o=0)=>at(rr(s[0]+o,s[1]+o,s[2]+o/2),0,y);
 root.add(grid([[2.3,-8.9],[1.2,-8.6],[.45,-7.9],[.1,-7],[0,-6],[0,4.6],[.12,5.6],[.55,6.8],[1.3,7.8],[2.3,8.5],[3.3,8.83],[3.9,8.9]].map(q=>ring(...q)),BODY));
 {const o=ring(2.3,0).slice(0,-1).map(q=>[q[0],q[1]]);root.add(flat(o,BODY,-8.9))}
 {const o=ring(3.9,0).slice(0,-1).map(q=>[q[0],q[1]]);const f=flat(rr(W-7.8,H-7.8,2.8,E),BODY,F,[cut(win,WY,.24).reverse(),cut(pad,PY,.24).reverse()]);root.add(f)}
 root.add(flat(cut(win,WY,.6),SEAM,F-.12),flat(rr(26.8,21.8,2.7).map(q=>[q[0],q[1]-26.4]),SEAM,F-.12));
 /* status screen */
 {const g=put(root,new T.Group,0,WY,F);g.add(flat(rr(...win),GLASS,.02));put(g,k.screen(19.6,19.6,1000,SRS.draw),-.1,0,.07);k.part('status-screen',g,{n:[.05,.05,1],at:[0,0,.1],zoom:5})}
 /* the plate below is two buttons: top edge 5.5, split -15.8, bottom -36.9 */
 const half=(top)=>{const p=rr(...pad),y0=-.1;return top?p.filter(q=>q[1]>y0).concat([[-13.1,y0+.08],[13.1,y0+.08]]):[[13.1,y0-.08],[-13.1,y0-.08]].concat(p.filter(q=>q[1]<y0))};
 const wall=(p,z0,z1,m)=>grid([z0,z1].map(z=>[...p,p[0]].map(q=>[q[0],q[1],z])),m);
 {const g=put(root,new T.Group,0,PY,F),p=half(1),DY=10.6;g.add(flat(p,PLATE,.03,[at(circ(6.46),0,DY).reverse()]),wall(p,-.12,.03,SEAM));
  const d=put(g,new T.Group,0,DY,0);d.add(lathe([[6.46,.03],[6.25,-.1],[4.35,-.95],[4.1,-1],[0,-1]],PLATE),flat(circ(3.97),MARK,-.96,[circ(3.28).reverse()]));k.part('shutter-button',g,{press:1,n:[.1,.1,1],at:[0,DY,0],zoom:4})}
 {const g=put(root,new T.Group,0,PY,F),p=half(0);g.add(flat(p,PLATE,.03),wall(p,-.12,.03,SEAM),put(new T.Group,flat(rr(6.8,6.8,.5),MARK,.07,[rr(5.35,5.35,.2).reverse()]),0,-9.8,0));k.part('power-button',g,{press:1,n:[.1,.1,1],at:[0,-9.8,0],zoom:4})}
 {const g=put(root,new T.Group,-9.9,1,F+.03);g.add(flat(circ(.75,24),SEAM,.03),flat(circ(.52,24),mk('#0a8a45',{emissive:'#067a38',emissiveIntensity:.35}),.06));k.part('status-indicator',g,{n:[.1,.1,1],at:[0,0,0],zoom:2.5})}
 /* cover of the charging port, on the bottom */
 {const f=put(root,new T.Group,0,-H/2,.4),g=new T.Group;f.rotation.x=PI/2;f.add(g);g.add(flat(rr(19.2,9,3),SEAM,.03),flat(rr(18.9,8.7,2.85),BODY,.06));k.part('usb-port',g,{n:[.1,-.5,1],at:[0,0,.1],zoom:4})}
};
