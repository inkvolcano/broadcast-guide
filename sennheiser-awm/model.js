/* AWM. Sizes in mm from Sennheiser's size drawing (product specification v1.0, p. 3). */
function awmRR(x0,y0,x1,y1,r,n=10){const p=[];for(const [cx,cy,t] of [[x1-r,y0+r,270],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]])for(let i=0;i<=n;i++){const u=(t+i/n*90)*Math.PI/180;p.push([cx+r*Math.cos(u),cy+r*Math.sin(u)])}return p}
function buildAWM(k){
 const U=.05,N=SN(k,U),T=k.T,r=N.root(),W=k.mat('#b9bcb8',{roughness:.8,metalness:0,envMapIntensity:.3}),W2=k.mat('#9fa3a1',{roughness:.85,metalness:0,envMapIntensity:.3}),G=k.mat('#6d7274',{roughness:.8,metalness:0,envMapIntensity:.3}),ink='#3a3f42';
 const V=pts=>{const s=new T.Shape;pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return s},hole=(s,pts)=>{const p=new T.Path;pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));s.holes.push(p);return s};
 /* skin over rounded squares: [half size, z] */
 const loft=(R,m,cap)=>{const g=new T.Group;for(let i=1;i<R.length;i++){const A=awmRR(-R[i-1][0],-R[i-1][0],R[i-1][0],R[i-1][0],18-(90-R[i-1][0])),B=awmRR(-R[i][0],-R[i][0],R[i][0],R[i][0],18-(90-R[i][0])),n=A.length,v=[],q=[];A.forEach((p,j)=>{v.push(p[0],p[1],R[i-1][1],B[j][0],B[j][1],R[i][1])});for(let j=0;j<n;j++){const a=2*j,b=2*((j+1)%n);q.push(a,b,a+1,b,b+1,a+1)}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(q);e.computeVertexNormals();const h=new T.Mesh(e,m);h.castShadow=h.receiveShadow=true;g.add(h)}if(cap){const L=R[R.length-1],h=new T.Mesh(new T.ShapeGeometry(V(awmRR(-L[0],-L[0],L[0],L[0],18-(90-L[0])))),m);h.position.z=L[1];h.receiveShadow=true;g.add(h)}return g};
 const lid=loft([[89.4,29.5],[89.9,29.9],[88.2,51.4],[87.4,52.6],[86,53]],W,1);r.add(lid);r.add(loft([[90,10.4],[90,29.3],[89.4,29.6]],W));k.part('cover',lid,{zoom:22,n:[0,0,1]});
 /* back, seen from behind: X from the left, Y from the top */
 const B=new T.Group;B.rotation.y=Math.PI;r.add(B);const P=a=>a.map(([x,y])=>[x-90,90-y]),cav=[[28.2,40],[105.5,40],[105.5,21],[150.8,21],[150.8,52],[140.8,64],[115,64],[82.4,112],[75.5,116],[38,116],[28.2,105]];
 k.put(B,k.ext(hole(V(awmRR(-89.9,-89.9,89.9,89.9,18)),P(cav)),12,W,.1),0,0,-22.5);{const f=new T.Mesh(new T.PlaneGeometry(130,102),W2);f.position.set(0,20,-22.4);f.receiveShadow=true;B.add(f)}{const f=new T.Mesh(new T.ShapeGeometry(V(awmRR(-89,-89,89,89,18))),W2);f.position.z=-24;B.add(f)}
 {const arc=(a,b)=>awmRR(0,0,180,180,18).filter(([x,y])=>y>=a&&y<=b),top=arc(0,10.4).map(([x,y])=>[x,y]),L=top.filter(p=>p[0]<90).sort((a,b)=>b[1]-a[1]),R=top.filter(p=>p[0]>90).sort((a,b)=>a[1]-b[1]);
  k.put(B,k.ext(V(P([[1.7,10.4],...L,[55,0],[55,10.4]])),10.4,W,.9),0,0,-10.5);k.put(B,k.ext(V(P([[62.5,10.4],[62.5,0],...R,[178.3,10.4]])),10.4,W,.9),0,0,-10.5);
  const bot=arc(161,180),bl=bot.filter(p=>p[0]<90).sort((a,b)=>b[1]-a[1]),br=bot.filter(p=>p[0]>90).sort((a,b)=>a[1]-b[1]);const back=k.ext(V(P([[0,18.6],[28.2,18.6],[28.2,105],[38,116],[75.5,116],[82.4,112],[115,64],[140.8,64],[150.8,52],[150.8,18.6],[180,18.6],...br,...bl])),10.4,W,.9);k.put(B,back,0,0,-10.5);
  /* wiring duct: curved guides to the middle, small cable catches */
  const d=new T.Group,q=(cx,cy,R0,a,b)=>{const p=[];for(let i=0;i<=8;i++){const t=(a+(b-a)*i/8)*Math.PI/180;p.push([cx+R0*Math.cos(t),cy-R0*Math.sin(t)])}return p};
  const wl=[[28.4,18.8],...q(29,46,27.2,88,14),[55,39],[28.4,39]],wr=[[105.2,18.8],[93,18.8],...q(91,46,27.2,92,166),[63.5,39],[105.2,39]];for(const w of [wl,wr]){const s=V(P(w)),cx=w.reduce((a,p)=>a+p[0],0)/w.length,cy=w.reduce((a,p)=>a+p[1],0)/w.length;hole(s,P(w.map(([x,y])=>[cx+(x-cx)*.86,cy+(y-cy)*.8])));k.put(d,k.ext(s,10,W,.2),0,0,-10.6)}
  for(const x of [25,43,90,117,140]){k.put(d,k.box(5.5,2.6,2,W),x-90,90-17.6,-1.6)}{const fl=new T.Mesh(new T.PlaneGeometry(174,9),W2);fl.position.set(0,90-14.6,-10.3);d.add(fl)}B.add(d);k.part('duct',d,{zoom:12,n:[0,.25,1]})}
 /* sockets in the recess */
 {const g=new T.Group;g.add(k.rbox(23,8,13,1.6,W,.5));const b=N.bnc({hex:6});b.rotation.x=-Math.PI/2;k.put(g,b,0,4,6.4);k.put(B,g,58.6-90,90-119,-14);k.part('rf',g,{zoom:7,n:[0,.45,1]})}
 {const g=new T.Group;g.add(k.rbox(15,7,12,1,W,.4));const b=N.dc({r:4.4});b.rotation.x=-Math.PI/2;b.scale.setScalar(.85);k.put(g,b,0,3.4,6);k.put(B,g,129-90,90-64.6,-17);k.part('dc',g,{zoom:7,n:[0,.45,1]})}
 const t=(s,x,y,h)=>N.t(B,s,x-90,90-y,-22.2,h,{color:ink});t('DC in',125.6,46,3.4);t('12 V ⎓ / max. 0.1 A',125.6,56,2.9);t('RF out',60.2,82.6,3.4);t('DC in: 12 V ⎓ / max. 0.1 A',62,89.6,2.9);
 k.put(B,k.rbox(72,42,.3,1.4,W2,.05),111-90+0,90-141.2,-.1);
 for(const [x,y] of [[15.8,15.8],[163.9,15.8],[15.8,163.9],[163.9,163.9]])k.put(B,N.screw(3.4,'#8d9294'),x-90,90-y,-.6);
 {const g=new T.Group;for(const x of [19,160.7]){k.put(g,k.rbox(12,138,3.3,5.8,G,.6),x-90,90-90,-.2);for(const y of [51.9,141.9])k.put(g,k.rbox(11.6,21.6,6.4,4,G,1.4),x-90,90-y,2.8)}B.add(g);k.part('hooks',g,{zoom:20,n:[0,0,1]})}
 /* gain switch and light on the lower edge: X from the left in front, depth from the front */
 const E=k.face(null,'bottom',0,-90.05,0),K=(o,x,d,z=0)=>k.put(E,o,x-90,-(d),z);E.position.z=0;r.add(E);/* face 'bottom': y runs to the front */
 const Y=d=>53-d;const put=(o,x,d,z=0)=>k.put(E,o,x-90,Y(d)*EY,z);var EY;{const v=new T.Vector3(0,1,0).applyQuaternion(E.quaternion);EY=v.z>0?1:-1}
 const sw=i=>{const g=new T.Group;g.add(k.rbox(26.6,8,1.8,1,W,.3));for(let j=0;j<7;j++)for(const s of [-1,1])k.put(g,k.box(.5,7,.5,W2),s*(5.4+j*1.1),0,1.8);const a=k.mesh(new T.ShapeGeometry(V([[-2.2,-2.4],[2.2,-2.4],[0,2.6]])),ink);k.put(g,a,0,0,1.95);return g};
 const well=k.rbox(34.7,9.3,.4,1.2,'#33383a',.05);put(well,132,32,0);
 const S=new T.Group;S.position.set(0,0,0);E.add(S);const at=(g,i)=>k.put(g,sw(),128.1-90+2.45*i,Y(32)*EY,.2);const s0=new T.Group;at(s0,0);S.add(s0);k.extra('g0',s0,true);
 const L=new T.Group;const lamp=c=>{const m=k.cyl(1.4,.5,c);m.material=new T.MeshBasicMaterial({color:c});return m};k.put(L,k.cyl(1.45,.45,'#24292b'),116.8-90,Y(23.5)*EY,.3);E.add(L);
 [['gm6','#ff8a1a',0],['g00','#27d84a',1],['gp6','#2f7dff',2],['gp12','#ffffff',3]].forEach(([id,c,i])=>{const a=new T.Group,b=new T.Group;at(a,i);S.add(a);k.put(b,lamp(c),116.8-90,Y(23.5)*EY,.4);L.add(b);k.extra(id,a);k.extra(id,b);k.extra(id,s0,true)});
 k.part('gain',S,{zoom:7,n:[0,0,1]});k.part('led',L,{zoom:5,n:[0,0,1]});
 {const tt=(s,x,d,h,o={})=>{const m=k.text(s,{h,w:600,color:ink,...o});if(o.r)m.rotation.z=o.r;put(m,x,d,.12);return m};tt('GAIN (dB)',115.2,9.2,2.9);const ln=(x0,d0,x1,d1)=>{const dx=x1-x0,dy=(d0-d1)*EY,l=Math.hypot(dx,dy),b=k.box(l,.4,.06,ink);put(b,(x0+x1)/2,(d0+d1)/2,.1);b.rotation.z=Math.atan2(dy,dx)};ln(124,9.2,136.6,9.2);[['-6',127.4,128.1],['0',130.5,130.6],['+6',133.6,133],['+12',136.6,135.4]].forEach(([s,x,b])=>{ln(x,9.2,x,11.8);tt(s,x,14.8,2.1,{r:Math.PI/2});ln(x,17.8,b,21.5);ln(b,21.5,b,26.8)});ln(116.8,11.6,116.8,21.8)}
 /* mounting frame */
 {const g=new T.Group,s=V(awmRR(-83,-83,83,83,6)),c=(x,y,q)=>{const p=[];for(let i=0;i<24;i++){const a=i/24*2*Math.PI;p.push([x+q*Math.cos(a),y+q*Math.sin(a)])}return p};for(const [x,y] of [[-50,50],[50,50],[-50,-50],[50,-50]])hole(s,c(x,y,2.75));hole(s,c(0,0,4.6));hole(s,awmRR(-36,14,30,56,6));hole(s,awmRR(-24,-32,24,-18,6));k.put(g,k.ext(s,3.4,W,.6),0,0,6.2);for(const x of [-1,1]){const e=k.ext(hole(V(awmRR(-83,-83,83,83,6)),awmRR(-80,-80,80,80,4)),6,W,.4);if(x>0)k.put(g,e,0,0,.4)}k.put(g,k.ring(7,4.7,6,G,{seg:6}),0,0,3);N.t(g,'VESA 100',0,-60,9.7,4,{color:ink});N.t(g,'VESA 100',0,64,9.7,4,{color:ink});B.add(g);k.extra('frame',g);k.part('frame',g,{zoom:22,n:[0,0,1]})}
 return r}
