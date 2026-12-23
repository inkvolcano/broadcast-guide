/* Insta360 GPS Action Remote, 3D model. Published size 41 x 61.5 x 20 mm.
   Front, back and both sides are measured in Insta360's own product photos. All numbers are millimetres.
   0,0,0 is the middle of the housing, y is up, +z is the front. The housing is 17 mm deep, the bar on the back brings it to 20 mm. */
const AR={};
AR.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,3.4,0);root.scale.setScalar(.1);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#1d1e20',{roughness:.5,metalness:.2}),PLATE=mk('#151618',{roughness:.5,metalness:.15}),GLASS=mk('#050506',{roughness:.12,metalness:.2}),SEAM=mk('#0a0a0b',{roughness:.8}),MARK=mk('#3a3c3f',{roughness:.6}),RED=mk('#b3050c',{roughness:.4}),PIT=mk('#030304',{roughness:1});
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
 const W=41,H=61.5,E=2.25,D=8.4,ring=(ix,iy,z)=>{const w=W-2*ix,h=H-2*iy,p=rr(w,h,Math.max(6.6-ix*.62,2.6),E);return [...p,p[0]].map(q=>[...q,z])};
 const wall=(p,z0,z1,m)=>grid([z0,z1].map(z=>[...p,p[0]].map(q=>[q[0],q[1],z])),m),plate=(p,z0,z1,i,m)=>{const q=a=>{const c=p(a);return [...c,c[0]]};return grid([[0,z0],[0,z1-i],[i*.3,z1-i*.3],[i,z1]].map(([a,z])=>q(a).map(v=>[...v,z])),m)};
 /* housing: a straight band in the middle, then rounded to the front and the back (sides 5.6 mm, ends 7.6 mm) */
 {const rows=[];for(let i=0;i<=14;i++){const t=PI/2*(1-i/14);rows.push(ring(5.6*(1-Math.cos(t)),7.6*(1-Math.cos(t)),-2.6-(D-2.6)*Math.sin(t)))}for(let i=0;i<=14;i++){const t=PI/2*i/14;rows.push(ring(5.6*(1-Math.cos(t)),7.6*(1-Math.cos(t)),2.6+(D-2.6)*Math.sin(t)))}
  root.add(grid(rows,BODY),flat(rr(W-11.2,H-15.2,3.13,E),BODY,D),flat(rr(W-11.2,H-15.2,3.13,E),BODY,-D));
  for(const z of [-4.2,4.1]){const a=(Math.abs(z)-2.6)/(D-2.6),c=1-Math.sqrt(1-a*a);root.add(line(ring(5.6*c-.02,7.6*c-.02,z).slice(0,-1),.045,SEAM))}}
 /* window with the light and the screen */
 {const g=put(root,new T.Group,-.15,7.3,D),p=i=>rr(29.3-2*i,30.6-2*i,3-i);g.add(plate(p,-1.6,.22,.3,GLASS),flat(p(.3),GLASS,.22),line(p(-.06).map(q=>[...q,.02]),.07,SEAM));
  const d=k.screen(24.6,22.5,1000,(c,w,h)=>{c.fillStyle='#a5cffb';c.fillRect(0,0,w,h);c.fillStyle='#1d2840';c.font=`700 ${w*.17}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('Insta360',w/2,h/2)});put(g,d,.05,-1.55,.28);k.part('screen',g,{n:[.05,.05,1],at:[0,-1.5,.3],zoom:5})}
 {const g=put(root,new T.Group,-.1,20.7,D+.28);g.add(flat(rr(6.4,1.9,.94),mk('#129a2c',{emissive:'#0f8a26',emissiveIntensity:.35}),0));k.part('indicator-light',g,{n:[.05,.05,1],at:[0,0,0],zoom:2.5})}
 /* Shutter Button */
 {const g=put(root,new T.Group,-.15,-18.1,D),p=i=>rr(29.3-2*i,17.1-2*i,2.6-i);g.add(plate(p,-3.4,.32,.55,PLATE),flat(p(.55),PLATE,.32),line(p(-.08).map(q=>[...q,.02]),.08,SEAM),flat(circ(5.42),RED,.37,[circ(4.8).reverse()]));k.part('shutter-button',g,{press:1,n:[.05,.1,1],at:[0,0,.3],zoom:4})}
 /* two buttons on the left side, seen from the front */
 const side=(id,y,mark)=>{const f=put(root,new T.Group,-W/2,y,0),g=new T.Group;f.rotation.y=-PI/2;f.add(g);const p=i=>rr(7-2*i,12.7-2*i,3.48-i);g.add(plate(p,-1.2,.5,.35,BODY),flat(p(.35),BODY,.5),line(p(-.06).map(q=>[...q,.02]),.07,SEAM),mark);k.part(id,g,{press:1,n:[-.25,.1,1],at:[0,0,.5],zoom:3})};
 {const m=new T.Group,o=(x,y)=>flat(rr(1.8,2.9,.5).map(q=>[q[0]+x,q[1]+y]),MARK,.55,[rr(1.5,2.6,.36).map(q=>[q[0]+x,q[1]+y]).reverse()]);m.add(o(-.45,.4),flat(rr(1.8,2.9,.5).map(q=>[q[0]+.35,q[1]-.35]),BODY,.56),o(.35,-.35).translateZ(.02));side('mode-button',13.6,m)}
 {const m=new T.Group,a=[],b=[];for(let i=0;i<=40;i++){const t=PI/2+.62+i/40*(2*PI-1.24);a.push([1.3*Math.cos(t),1.3*Math.sin(t)]);b.unshift([1.1*Math.cos(t),1.1*Math.sin(t)])}m.add(flat(a.concat(b),MARK,.55),flat([[-.1,.35],[.1,.35],[.1,1.6],[-.1,1.6]],MARK,.55));side('power-button',-13.7,m)}
 /* right side: one tiny hole */
 {const f=put(root,new T.Group,W/2,-19.7,0),g=new T.Group;f.rotation.y=PI/2;f.add(g);g.add(flat(circ(.5,24),PIT,.04));k.part('side-hole',g,{n:[.25,.1,1],at:[0,0,0],zoom:3})}
 /* bottom: cover of the port. Its right end, seen from the front, has a notch */
 {const f=put(root,new T.Group,-1.2,-H/2,0),g=new T.Group;f.rotation.x=PI/2;f.add(g);const p=rr(21,5,2.4);g.add(flat(rr(21.3,5.3,2.55),SEAM,.02),wall(p,-.4,.12,BODY),flat(p,BODY,.12),flat(rr(2.4,2.6,.8).map(q=>[q[0]+10.9,q[1]]),PIT,.14));k.part('usb-port',g,{n:[.15,.55,1],at:[0,0,.1],zoom:4})}
 /* back: round hollow with a bar for the strap */
 {const b=new T.Group;b.rotation.y=PI;root.add(b);const g=put(b,new T.Group,0,0,D),R=16,A=14.6;
  g.add(line(circ(R).map(q=>[...q,.02]),.14,SEAM),flat(circ(R),BODY,.03));
  /* hollows left and right, drawn as a shaded bowl */
  const bowl=[];for(let i=0;i<=16;i++){const t=i/16;bowl.push([15.2*(1-t),.05+.35*Math.pow(1-t,6)])}g.add(lathe(bowl,mk('#0f1011',{roughness:.7})));
  const M=36,X=20,wd=y=>{const a=Math.abs(y)/A;return a<.78?4.7+.7*Math.pow(a/.78,2):5.4+(Math.sqrt(Math.max(0,R*R-y*y))-5.4)*Math.pow((a-.78)/.22,1.6)},zz=y=>.12+2.95*(1-Math.pow(Math.abs(y)/(A+.6),2.1)),top=[],bot=[];
  for(let j=0;j<=M;j++){const y=-A+2*A*j/M,w=wd(y),r=[],s=[];for(let i=0;i<=X;i++){const x=-1+2*i/X;r.push([x*w,y,zz(y)-.22*Math.pow(Math.abs(x),5)]);s.push([x*w,y,Math.max(.06,zz(y)-1.05)])}top.push(r);bot.push(s)}
  g.add(grid(top,PLATE),grid(bot,PLATE));for(const i of [0,X])g.add(grid(top.map((r,j)=>[r[i],bot[j][i]]),PLATE));
  g.add(put(new T.Group,k.box(1,.5,2,PLATE),0,0,1.05));
  const lift=(m,o)=>{m.traverse(q=>{const p=q.geometry?.attributes.position;if(p){for(let i=0;i<p.count;i++)p.setZ(i,zz(p.getY(i))+o);q.geometry.computeVertexNormals()}});return m};
  /* raised tag on the bar with the maker's name */
  {const n=40,rows=[];for(let j=0;j<=n;j++){const y=-10.7+21.4*j/n,c=Math.max(0,Math.abs(y)-7.45),w=c>0?Math.sqrt(Math.max(0,3.25*3.25-c*c)):3.25;rows.push([-1,-.5,0,.5,1].map(x=>[x*w,y,zz(y)+.12]))}g.add(grid(rows,BODY),lift(line(rr(6.6,21.5,3.28).map(q=>[...q,0]),.06,SEAM),.1))}
  const t=k.text('Insta360',{h:2.9,color:'#55585c'}),tg=new T.Group;t.rotation.z=PI/2;tg.add(t);put(g,tg,0,0,3.24);
  k.part('strap-bar',g,{n:[.35,.15,1],at:[0,0,3],zoom:5})}
};
