/* Shared 3D parts for camera supports (Vinten, Sachtler). Sizes in mm, inside a scaled root. Used by the other support guides as ../vinten-vision-as/support.js */
window.SUP=k=>{const T=k.T,q={};
 const m=q.m=(c,r=.62,x)=>k.mat(c,{roughness:r,metalness:.12,...x});
 q.A='#1b1d1f';q.B='#24272a';q.R='#0d0e0f';q.G='#3a3e41';q.W='#d9dcdc';q.S='#8a9092';
 /* turned part round the y axis: [radius, height] from the bottom up or the top down */
 q.lathe=(pts,mt,n=56,a=0,l=Math.PI*2)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n,a,l),o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 /* smooth closed outline */
 q.sm=(p,n=60)=>{const c=new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal');return c.getPoints(n).slice(0,-1).map(v=>[v.x,v.y])};
 /* wheel with n rounded grips: radius, depth of the grips */
 q.star=(r,d,n,h,mt,e=2.2,b=1)=>{const p=[];for(let i=0;i<n*14;i++){const a=i/(n*14)*Math.PI*2,u=r-d*Math.pow(.5-.5*Math.cos(a*n),e);p.push([Math.cos(a)*u,Math.sin(a)*u])}return k.plate(p,h,mt,b)};
 q.arc=(cx,cy,r,a,b,n=24)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
 /* toothed mount for a pan bar, facing +z */
 q.rosette=(r=19.4,hub=1)=>{const ro=new T.Group;ro.add(k.cyl(r,1.6,m(q.B)));const n=48;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,w=k.box(r*.53,1.25*r/19.4,1.9,m('#4a4f52',.45));w.position.set(Math.cos(a)*r*.72,Math.sin(a)*r*.72,2);w.rotation.z=a;ro.add(w)}if(hub){ro.add(k.cyl(8.4,6.2,m(q.B)));k.put(ro,k.cyl(7.2,1.4,m(q.B),{top:5.6}),0,0,6.2);k.put(ro,k.cyl(4.2,.5,m(q.R)),0,0,7.4)}return ro};
 /* closed solid between rings [height, half length x, half width z, squareness, centre x, centre z] */
 q.sq=(c,s,a,b,n)=>Math.pow(Math.pow(Math.abs(c)/a,n)+Math.pow(Math.abs(s)/b,n),-1/n);
 q.stack=(rings,mt,N=160)=>{const g=new T.Group;g.rotation.z=Math.PI/2;g.add(k.loft(rings.map(([y,a,b,n=2,cx=0,cz=0])=>({x:y,pts:Array.from({length:N},(_,i)=>{const t=i/N*Math.PI*2,c=Math.cos(t),s=Math.sin(t),r=q.sq(c,s,a,b,n);return [-(c*r+cx),s*r+cz]}).reverse()})),mt));const o=new T.Group;o.add(g);return o};
 /* a patch on the wall of such a solid */
 q.patch=(rings,mid,w0,w1,y0,y1,off,mt,R=50)=>{const g=new T.BufferGeometry,v=[],ix=[],N=28,M=6;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const y=y0+(y1-y0)*j/M,w=w0+(w1-w0)*j/M,t=mid+(-w+2*w*i/N)/R,c=Math.cos(t),s=Math.sin(t);let u=0;while(u<rings.length-2&&rings[u+1][0]<y)u++;const A0=rings[u],A1=rings[u+1],f=Math.max(0,Math.min(1,(y-A0[0])/(A1[0]-A0[0]))),z=[0,1,2,3].map(e=>(A0[e]??2)+((A1[e]??2)-(A0[e]??2))*f),r=q.sq(c,s,z[1],z[2],z[3])+off;v.push(c*r+(A0[4]||0),y,s*r+(A0[5]||0))}
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 /* bent tube bar with a foam grip. P = path; grip starts where the path ends and follows the last direction */
 q.bar=(P,r,grip,gr)=>{const b=new T.Group;b.add(k.cable(P,r,m('#17191a',.35)));const a=new T.Vector3(...P.at(-2)),e=new T.Vector3(...P.at(-1)),d=e.clone().sub(a).normalize(),h=k.cyl(gr,grip,m('#2d3032',.95));h.position.copy(e).addScaledVector(d,-12);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(h);return b};
 /* clamp under the tripod bowl: y = underside of the ball. Vinten 3330-30 */
 q.bowlClamp=(y,mt)=>{const g=new T.Group,e=y+160;g.position.y=e;g.add(q.lathe([[4.8,-158],[4.8,-184],[0,-184]],m('#a4abad',.3)));g.add(q.lathe([[0,-184],[22,-181],[25,-177.5],[28.7,-177.5],[28.7,-184],[27,-187],[16,-194],[14.6,-196],[14.6,-207],[0,-207]],m(q.A)));g.add(q.lathe([[0,-206],[10.2,-206],[10.6,-236],[13.5,-238],[0,-238]],m(q.B)));const p=[];for(let i=0;i<96;i++){const a=i/96*Math.PI*2,r=21.5+6*Math.cos(3*a);p.push([Math.cos(a)*r,Math.sin(a)*r])}const n=k.plate(p,12.5,m(q.B),3.5);n.rotation.x=-Math.PI/2;k.put(g,n,0,-249.5,0);return g};
 /* Vinten pan bar with its clamp, on a right-hand mount. Returns [bar, clamp lever]; adds the body to g. g sits at the mount, z = 0 is the face */
 q.vintenBar=(g,r=19.4)=>{const f=k.group(g,0,0,0);f.rotation.y=Math.PI;f.add(k.cyl(r,6,m(q.A)));k.put(f,k.cyl(r*.82,8,m(q.A),{top:13}),0,0,6);
  const so=k.group(g,-13,7,-17);so.rotation.y=Math.PI/2;so.add(k.cyl(13.2,42,m(q.A)));k.put(so,k.cyl(8,1.4,m(q.G,.4)),0,0,-1.2);k.put(so,k.box(5,1,.6,m(q.R)),0,0,-1.4);k.put(so,k.box(1,5,.6,m(q.R)),0,0,-1.4);
  const w=k.group(f,0,0,24);w.add(k.cyl(10.5,15,m(q.B),{top:12}));k.put(w,k.plate(q.sm([[-11.5,3],[0,10],[11.5,3],[9.5,-20],[7,-35],[0,-39],[-7,-35],[-9.5,-20]],60),11,m(q.B),2.5),0,0,9);return w};
 return q};
