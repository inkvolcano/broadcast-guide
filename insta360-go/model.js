/* First Insta360 GO (2019), 3D model. Published size: camera 49.4 x 21.4 x 14.85 mm, Charge Case 59.76 x 50.46 x 25.5 mm.
   The shape of the camera is measured in the 3D file that Insta360 offers on its support page (only sizes were taken, not the file itself).
   The Charge Case follows the drawings in the online manual and Insta360's own pictures. All numbers are millimetres. */
const GO={door:{open:'Take off the lid',close:'Put on the lid',set(){}}};
GO.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.05,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const WHITE=mk('#c3c6c9',{roughness:.22}),BAND=mk('#70757b',{roughness:.35,metalness:.45}),SILVER=mk('#80858b',{roughness:.4,metalness:.4}),PLATE=mk('#9a9ea3',{roughness:.5,metalness:.2}),BLACK=mk('#131416',{roughness:.45}),RING=mk('#1a1b1d',{roughness:.35,metalness:.3}),PIT=mk('#040405',{roughness:1}),SEAM=mk('#7d8186',{roughness:.8}),GOLD=mk('#c9a45a',{metalness:.8,roughness:.3}),RUB=mk('#6b717c',{roughness:.85}),INNER=mk('#878c92',{roughness:.6}),METAL=mk('#8d9196',{metalness:.85,roughness:.3});
 const OUT=new Set([WHITE,BAND,SILVER,PLATE,RUB]);
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setIndex(idx);g.computeVertexNormals();
  /* faces of the outer skin must point outward, or they fall in their own shadow */
  if(OUT.has(m)){const n=g.attributes.normal,c=[0,1,2].map(i=>pos.reduce((a,p)=>a+p[i],0)/pos.length);let d=0;pos.forEach((p,i)=>d+=(p[0]-c[0])*n.getX(i)+(p[1]-c[1])*n.getY(i)+(p[2]-c[2])*n.getZ(i));if(d<0){for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];g.setIndex(idx);g.computeVertexNormals()}}return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m)};
 const line=(p,r=.06,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),!!closed,'catmullrom',.02),Math.max(24,p.length*3),r,5,!!closed),m);
 const rr=(w,h,r,x=0,y=0,n=8)=>{const o=[];r=Math.max(r,.01);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const circ=(r,x=0,y=0,n=72)=>[...Array(n)].map((_,i)=>[x+r*Math.cos(i*2*PI/n),y+r*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ShapeGeometry(s,24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,z);g.computeVertexNormals();return k.mesh(g,m)};
 const wall=(p,z0,z1,m)=>grid([z0,z1].map(z=>[...p,p[0]].map(q=>[q[0],q[1],z])),m);
 const pill=(w,h,r,z0,z1,m)=>{const o=new T.Group;o.add(wall(rr(w,h,r),z0,z1-.15,m),grid([[z1-.15,0],[z1,.15]].map(([z,i])=>{const p=rr(w-2*i,h-2*i,r-i);return [...p,p[0]].map(q=>[...q,z])}),m),flat(rr(w-.3,h-.3,r-.15),m,z1));return o};
 const lathe=(p,m,n=96)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 const text=(t,h,c)=>k.text(t,{h,color:c});
 /* the long round shape: straight half length s, round ends with radius r. dir 'y' = upright, 'x' = lying */
 const N=40,sta=(s,r,x)=>{const o=[];for(let e=0;e<2;e++)for(let i=0;i<=N;i++){const a=e*PI+i/N*PI,p=[r*Math.cos(a),r*Math.sin(a)+(e?-s:s)];o.push(x?[p[1],-p[0]]:p)}return o};

 /* ---------------- camera, in its own space: 0,0 is the middle, z 0 is 3.75 mm in front of the back ---------------- */
 const camera=P=>{const o=new T.Group,part=(id,g,v)=>P&&k.part(id,g,v),S=14,ring=(r,z)=>{const p=sta(S,Math.max(r,.01));return [...p,p[0]].map(q=>[...q,z])};
  /* back, side band, white front: [radius, z] */
  o.add(grid([[5.25,-3.75],[5.8,-3.61],[7.05,-3.31],[8,-3.12]].map(q=>ring(...q)),PLATE),flat(sta(S,5.25),PLATE,-3.75));
  o.add(grid([[8,-3.12],[8.37,-2.89],[9.21,-2.24],[9.85,-1.74],[10.19,-1.5],[10.34,-1.23],[10.47,-.95],[10.64,-.32]].map(q=>ring(...q)),SILVER));
  o.add(grid([[10.64,-.32],[10.7,.3],[10.62,2],[10.54,3.4],[10.46,4.9],[10.38,6.5]].map(q=>ring(...q)),BAND));
  o.add(grid([[10.38,6.55],[10.35,6.85],[10.25,7.39],[10.11,7.79],[9.92,8.18],[9.62,8.61],[9.24,9.01],[8.79,9.37],[8.08,9.79],[7.27,10.14],[6.24,10.46],[5.17,10.7],[3.95,10.89],[2.73,11.01],[1.25,11.08]].map(q=>ring(...q)),WHITE),flat(sta(S,1.25),WHITE,11.08));
  o.add(line(sta(S,10.4).map(p=>[...p,6.52]),.05,SEAM,1),line(sta(S,10.72).map(p=>[...p,.3]),.035,SEAM,1),line(sta(S,8.02).map(p=>[...p,-3.12]),.05,SEAM,1));
  /* lens: 14.7 mm above the middle */
  {const g=put(o,new T.Group,0,14.7,0);g.add(lathe([[6.49,8.4],[6.49,10.95],[6.4,11.2],[6.15,11.42],[5.8,11.5],[4.35,11.5]],RING),lathe([[4.35,11.5],[4.1,11.42],[3.3,11.2]],mk('#26282b',{roughness:.4})),lathe([[3.3,11.2],[2.5,11.16]],mk('#0c0d0f')),lathe([[2.5,11.16],[1.6,11.36],[0,11.5]],mk('#0a0c14',{roughness:.06,metalness:.4})));
   const D=[];for(let i=0;i<=14;i++){const r=4.12*(1-i/14);D.push([r,12.48-(5.13-Math.sqrt(Math.max(0,5.13**2-r*r)))*.43])}g.add(lathe(D,mk('#26324a',{transparent:true,opacity:.12,roughness:.03,metalness:.3,depthWrite:false,shadowSide:T.BackSide})));part('lens',g,{n:[.05,-.05,1],at:[0,0,12],zoom:3})}
  {const g=put(o,new T.Group,0,5.4,11.1);g.add(flat(circ(.34,0,0,24),mk('#2a2c2f'),.04));part('status-light',g,{n:[.05,-.1,1],at:[0,0,.05],zoom:2})}
  {const f=put(o,new T.Group,0,24.62,4),g=new T.Group;f.rotation.x=-PI/2;f.add(g);g.add(flat(circ(.5,0,0,24),BAND,.04),flat(circ(.34,0,0,24),PIT,.07));part('microphone',g,{n:[.05,-.4,1],at:[0,0,.05],zoom:2})}
  /* back */
  {const b=new T.Group;b.rotation.y=PI;o.add(b);
   const c=put(b,new T.Group,0,14.7,3.75);c.add(flat(circ(4.44),BLACK,.03),line(circ(4.46).map(p=>[...p,.03]),.05,SEAM,1));for(let i=-2;i<3;i++)c.add(flat(circ(.47,i*1.5,0,24),GOLD,.06));part('charging-points',c,{n:[-.05,.1,1],at:[0,0,0],zoom:3});
   const a=put(b,new T.Group,0,-14.76,3.75);a.add(flat(circ(4.6),PIT,.02),lathe([[4.44,-.3],[4.44,.1],[4.3,.22],[0,.22]],BLACK));part('action-button',a,{press:1,n:[-.05,-.1,1],at:[0,0,.2],zoom:3});
   const t=text('Insta360 GO',1.75,'#5e6266');t.rotation.z=PI/2;put(b,t,-.7,0,3.8);const u=text('Designed by Insta360',.95,'#7b7f83');u.rotation.z=PI/2;put(b,u,1.5,0,3.8)}
  return o};
 const cam=camera(true),box=new T.Group;put(root,cam,-27,24.7,0);k.extra('placed',cam,true);

 /* ---------------- Charge Case: h = height above its bottom ---------------- */
 const CX=17,CY=7.6,H=50.46,SPL=32.96,C=new T.Group;put(root,C,CX,CY,0);
 const lin=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const [a,b]=[t[i-1],t[i]];return b[0]==a[0]?b[1]:a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return t[t.length-1][1]};
 /* half width and half depth by height, read from the front and the side drawing; sm = smooth corner */
 const bot=[],top=[];for(let i=0;i<=22;i++){const a=i/22*PI/2;bot.push([11.5-11.5*Math.cos(a),29.2-12.5+12.5*Math.pow(Math.sin(a),.92),12.4-8.8+8.8*Math.pow(Math.sin(a),.8)])}bot.push([20,29.6,12.62],[27,29.82,12.72],[SPL,29.88,12.75]);
 for(let i=0;i<=22;i++){const a=i/22*PI/2;top.push([H-10.5+10.5*Math.sin(a),29.7-10.5+10.5*Math.pow(Math.cos(a),.92),12.5-9+9*Math.pow(Math.cos(a),.75)])}top.unshift([SPL,29.88,12.75],[SPL+3,29.84,12.72]);
 const lvl=([h,w,d],i=0)=>{const q=sta(Math.max(w-d,0),Math.max(d-i,.05),1);return [...q,q[0]].map(p=>[p[0],h,p[1]])};
 const cap=(l,m,i=0)=>{const q=sta(l[1]-l[2],l[2]-i,1),g=flat(q.map(p=>[p[0],-p[1]]),m,0);g.rotation.x=-PI/2;g.position.y=l[0];return g};
 C.add(grid(bot.map(l=>lvl(l)),WHITE),cap(bot[0],WHITE));
 /* rim that the lid sits on, and the bed for the camera */
 const Y=SPL,mid=[Y,29.88,12.75],BED=30.05;
 C.add(grid([lvl(mid),lvl(mid,.75),lvl([Y+1.9,29.88,12.75],.75),lvl([Y+1.9,29.88,12.75],1.5),lvl([Y+1.2,29.88,12.75],1.7)],WHITE));
 {const s0=29.88-12.75,open=(h,s,r)=>{const q=sta(s,r,1);return [...q,q[0]].map(p=>[p[0],h,p[1]])};C.add(grid([open(Y+1.2,s0,11.05),open(Y+1,14.2,10.98),open(BED+3.6,14.05,10.9),open(BED+2,14,10.4),open(BED+.7,14,8.3),open(BED+.62,14,5.7),open(BED,14,5.4)],INNER));const f=flat(sta(14,5.4,1).map(p=>[p[0],-p[1]]),INNER,0);f.rotation.x=-PI/2;f.position.y=BED-.02;C.add(f);
  const pad=line(rr(14.5,6.2,3.1).map(p=>[p[0]+.6,BED+.02,p[1]]),.07,SEAM,1);C.add(pad);
  const pf=put(C,new T.Group,-14.7,BED,0),p=new T.Group;pf.rotation.x=-PI/2;pf.add(p);for(let i=-2;i<3;i++)p.add(flat(circ(.62,0,i*1.5,24),PIT,.02),put(new T.Group,k.cyl(.42,.35,GOLD),0,i*1.5,.18));k.part('case-pins',p,{n:[0,-.35,1],at:[0,0,.2],zoom:3})}
 C.add(line(lvl(mid).slice(0,-1),.05,SEAM,1));
 /* a second camera, only shown when it is in the case: lens on the left, back down */
 {const c=camera(false),g=put(C,new T.Group,0,BED+3.78,0);c.rotation.set(0,0,PI/2);const h=new T.Group;h.rotation.x=-PI/2;h.add(c);g.add(h);k.extra('placed',g)}
 /* lid */
 {const m=mk('#dfe8ee',{transparent:true,opacity:.2,roughness:.05,metalness:.1,depthWrite:false,shadowSide:T.BackSide}),L=new T.Group;C.add(L);L.add(grid(top.map(l=>lvl(l)),m),cap(top[top.length-1],m),line(lvl([SPL+.25,29.88,12.75]).slice(0,-1),.16,mk('#c2ccd2',{roughness:.2}),1));const inn=top.slice(1).map(([h,w,d])=>[h-(h>45?1.3:0),w-1.3,d-1.3]);L.add(grid(inn.map(l=>lvl(l)),m));k.part('case-lid',L,{n:[.1,.3,1],at:[0,H-3,10],zoom:7});GO.door.set=q=>{L.position.y=q*24}}
 /* depth of the case at a height, for parts on the front */
 const F=lin(bot.map(l=>[l[0],l[2]]),26.1);
 {const g=put(C,new T.Group,0,26.1,F);g.add(flat(rr(10.7,5.5,2.74),SEAM,.03),pill(10.4,5.2,2.59,-.2,.22,WHITE));k.part('case-button',g,{press:1,n:[.1,.1,1],at:[0,0,.2],zoom:3})}
 {const g=put(C,new T.Group,-7.4,26.1,F);g.add(flat(circ(.62,0,0,24),SEAM,.03),flat(circ(.5,0,0,24),mk('#1c9a35',{emissive:'#0c7a22',emissiveIntensity:.4}),.06));k.part('case-light',g,{n:[.1,.1,1],at:[0,0,0],zoom:2})}
 {const t=text('Insta360 GO',3.1,'#5e6266');t.rotation.y=PI;put(C,t,0,21,-12.72)}
 /* Micro-USB port on the right end */
 {const x=lin(bot.map(l=>[l[0],l[1]]),18.5),f=put(C,new T.Group,x+.12,18.5,0),g=new T.Group;f.add(g);f.rotation.order='YXZ';f.rotation.y=PI/2;f.rotation.x=Math.atan((lin(bot.map(l=>[l[0],l[1]]),22.6)-lin(bot.map(l=>[l[0],l[1]]),14.4))/8.2);const s=[[-1.5,3.5],[-.9,4.1],[.3,4.1],[1.5,3.1],[1.5,-3.1],[.3,-4.1],[-.9,-4.1],[-1.5,-3.5]];g.add(flat(s,METAL,.05),flat(s.map(p=>[p[0]*.78,p[1]*.9]),PIT,.08),flat(rr(.6,4.6,.1,-.1,0),mk('#2c2e31'),.11));k.part('usb-port',g,{n:[.1,.05,1],at:[0,0,0],zoom:2.6})}
 /* Lightning adapter and the gray cover under the case */
 {const g=put(C,new T.Group,0,0,0),b=pill(6.7,1.5,.74,0,6.7,METAL);b.rotation.x=PI/2;g.add(b);for(const z of [.77,-.77])for(let i=-3.5;i<4;i++){const c=flat(rr(.42,2.4,.12,i*.62,-4.9),GOLD,0);c.position.z=z;g.add(c)}k.part('lightning-adapter',g,{n:[.1,-.1,1],at:[0,-4,.7],zoom:3})}
 {const g=put(C,new T.Group,0,0,0),q=[];for(let i=0;i<=14;i++){const a=i/14*PI/2;q.push([-7.3+5*(1-Math.cos(a)),17.9+4.05*Math.sin(a),4+4*Math.sin(a)])}q.push([0,21.95,8]);g.add(grid(q.map(l=>lvl(l)),RUB),cap(q[0],RUB),cap(q[q.length-1],RUB));k.part('bottom-cover',g,{n:[.1,-.05,1],at:[8,-3.5,7.8],zoom:4});k.extra('cover',g)}
 GO.door.set(0);
};
