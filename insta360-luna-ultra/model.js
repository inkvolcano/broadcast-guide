/* Insta360 Luna Ultra, 3D model. Scale: 0.1 unit per mm.
   Official size: 52.4 x 169.9 x 38.5 mm. The screen is 52.4 mm wide. 169.9 mm is the height with the head folded upright; with the head level, as here, it is 154 mm.
   Front measured from the square-on product photo (5.72 px per mm), depth from the back drawing on page 4 and the maker's pictures.
   y = height in mm from the bottom. d = depth in mm from the back of the body to the front. +z is the touchscreen side. */
const LU={door:{open:'Take off the remote',close:'Put the remote back',set(){}}};
LU.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-77,-12.5);                                  /* inside: x, y from the bottom, z = d */
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const noise=canvas(64,64,(g,w)=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#777';g.fillRect(0,0,w,w);for(let i=0;i<700;i++){g.fillStyle=r()>.5?'#999':'#555';g.fillRect(r()*w,r()*w,1.6,1.6)}});
 const knurl=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(x-8,y-8,16,16)}});
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.62,metalness:.15,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.6,...o});m.color.convertSRGBToLinear();return m};
 const SHELL=mk('#18191a',{bumpMap:noise,bumpScale:.02}),FOOT=mk('#161718'),GREY=mk('#2a2b2d',{bumpMap:noise,bumpScale:.015}),PANEL=mk('#2e2f31',{bumpMap:noise,bumpScale:.02}),SLAB=mk('#1f2022',{roughness:.45,metalness:.3}),HEAD=mk('#191a1c',{roughness:.5,metalness:.3}),DRUM=mk('#151618',{roughness:.45,metalness:.3}),ARM=mk('#141517',{roughness:.5,metalness:.25}),KNURL=mk('#1b1c1e',{bumpMap:knurl,bumpScale:.05}),HOLE='#050506',RED=k.mat('#a81c1f',{roughness:.45,emissive:'#a81c1f',emissiveIntensity:.05}),LINE='#0c0d0e';
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 /* one level of a body: outline in x and d, clockwise seen from above, starting in the middle of the back */
 const ring=({y,w,a,b,ra,rb=ra})=>{const o=[],arc=(cx,cd,r,t0)=>{for(let i=0;i<=9;i++){const t=t0+i/9*PI/2;o.push([cx+r*Math.cos(t),y,cd+r*Math.sin(t)])}};
  o.push([0,y,a],[w-ra,y,a]);arc(w-ra,a+ra,ra,-PI/2);arc(w-rb,b-rb,rb,0);arc(-w+rb,b-rb,rb,PI/2);arc(-w+ra,a+ra,ra,PI);o.push([0,y,a]);return o};
 const stack=(R,m,caps=3)=>{const g=new T.Group,q=R.map(ring);g.add(grid([...q].reverse(),m,[...q].reverse().map(r=>{let s=0;return r.map((p,i)=>{if(i)s+=Math.hypot(p[0]-r[i-1][0],p[2]-r[i-1][2]);return [s/6,p[1]/6]})})));
  for(const [r,f] of [[q[0],1],[q.at(-1),2]])if(caps&f){const n=r.length,c=r.reduce((s,p)=>[s[0]+p[0]/n,p[1],s[2]+p[2]/n],[0,0,0]),idx=[];for(let i=0;i<n-1;i++)f==1?idx.push(0,i+1,i+2):idx.push(0,i+2,i+1);g.add(surf([c,...r],idx,m))}return g};
 /* extrusion with fine curves and smooth sides */
 const ext=(s,d,m,b)=>{const P=s.getPoints(40).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>1e-3);if(P[0].distanceTo(P[P.length-1])<1e-3)P.pop();const n=P.length,off=(e,z)=>P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],x=c.x-a.x,y=c.y-a.y,l=Math.hypot(x,y)||1;return [p.x-y/l*e,p.y+x/l*e,z]});const g=new T.Group,close=r=>[...r,r[0]];const R=[];for(let i=0;i<=6;i++){const t=i/6*PI/2;R.push(close(off(b*(1-Math.cos(t)),d-b+b*Math.sin(t))))}g.add(grid([close(off(0,0)),...R].reverse(),m));const c=k.mesh(new T.ShapeGeometry(new T.Shape(off(b,0).map(p=>new T.Vector2(p[0],p[1])))),m);c.position.z=d;g.add(c);return g};
 const front=(p,x,y,d)=>k.group(p,x,y,d);
 const rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);
 /* a side profile [d,y] pulled out in x, w wide, middle at x=0 */
 const side=(pts,w,m,b=.5)=>{const e=k.plate(pts.map(([d,y])=>[d,y]),w,m,b);e.rotation.y=-PI/2;e.position.x=w/2;const g=new T.Group;g.add(e);return g};
 const soft=(p,r,d,m,b=.03,holes=[])=>{const f=(p,r)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],R=Array.isArray(r)?r[i]:r,u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*R/l,q[1]+(w[1]-q[1])*R/l]},e=u(b,a),g=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],g[0],g[1])}s.closePath();return s};const s=f(p,r);for(const h of holes)s.holes.push(new T.Path(f(h,r).getPoints(8)));return k.ext(s,d,m,b)};

 /* ================= body ================= */
 all.add(stack([{y:4.6,w:15,a:0,b:20,ra:5.6,rb:.3},{y:6.5,w:15.1,a:0,b:20,ra:5.7,rb:.3},{y:9.5,w:15.6,a:0,b:20,ra:5.9,rb:.3},{y:12.5,w:15.9,a:0,b:20,ra:6,rb:.3},{y:94.6,w:15.9,a:0,b:20,ra:6,rb:.3}],SHELL));
 all.add(stack([{y:94.6,w:15.9,a:0,b:22,ra:6,rb:2},{y:95.6,w:15.7,a:0,b:23.4,ra:6.4,rb:5},{y:97.6,w:14.9,a:.1,b:24.4,ra:8.5,rb:8.5},{y:100.2,w:13.5,a:.1,b:24.9,ra:11.8,rb:11.8},{y:102,w:12.45,a:.05,b:24.95,ra:12.4,rb:12.4}],FOOT));
 all.add(stack([{y:0,w:13.7,a:1.1,b:28.9,ra:4.8,rb:3},{y:.5,w:14,a:.6,b:29.5,ra:5.2,rb:3.4},{y:3,w:14.7,a:.1,b:30.5,ra:5.5,rb:3.6},{y:6.7,w:15.1,a:0,b:31,ra:5.7,rb:3.8}],FOOT));
 all.add(side([[8,5],[20,15.2],[27.6,7.6],[28.5,5.5]],30.4,FOOT,.3));
 for(const s of [1,-1]){all.add(line([[s*15.12,5.2,7],[s*15.2,6,8.6],[s*15.6,10,13.5],[s*15.95,14.9,19.6]],.09));all.add(line([[s*15.95,14.9,20.05],[s*15.95,94,20.05]],.08));}
 {const q=ring({y:4.6,w:15.03,a:0,b:20,ra:5.6,rb:.3}).filter(p=>p[2]<7.2);all.add(line([...q.filter(p=>p[0]<0),...q.filter(p=>p[0]>=0)].sort((a,b)=>a[0]-b[0]||a[2]-b[2]),.08))}
 all.add(put(new T.Group,rb(30.4,78,.3,1.2,'#0f1011',.05),0,54.5,20));    /* dark face behind the remote */
 {const f=k.face(all,'right',0,53,0),t=k.text('Insta360',{h:4.6,color:'#101113'});t.rotation.z=-PI/2;put(f,t,0,-2,.03)}
 /* contacts for the remote */
 {const g=new T.Group,go=k.mat('#c9a45a',{metalness:.8,roughness:.3});g.add(rb(6.4,4.6,.5,.6,'#17181a',.08));for(let i=0;i<6;i++){put(g,k.cyl(.62,.05,HOLE),(i%3-1)*1.75,i<3?.95:-.95,.5);put(g,k.cyl(.4,.45,go),(i%3-1)*1.75,i<3?.95:-.95,.5)}put(all,g,0,25,20.3)}
 for(const s of [1,-1]){const f=k.face(all,s>0?'rear':'front',s*15.9,83.5,18.2);f.add(k.cyl(.55,.03,HOLE))}
 /* card cover, right side */
 {const f=k.face(all,'rear',15.9,0,0),p=[[-16.6,16.2],[-16.6,26],[-8.3,33.6],[-7.3,33.2],[-7.3,23.4],[-15.8,15.8]],g=new T.Group;g.add(soft(p,1,.05,LINE,.01));const h=p.map(([x,y])=>[-12.2+(x+12.2)*.94,24.8+(y-24.8)*.97]);g.add(soft(h,1,.16,'#222326',.05));put(g,rb(.7,5,.12,.3,'#101113',.03),-15.6,20.6,.12);f.add(g);k.part('microsd-slot',g,{zoom:7,at:[-12,25,.3],az:.35})}
 /* latches in the foot */
 for(const s of [1,-1]){const f=k.face(all,s>0?'rear':'front',s*14.75,3.7,13.2),g=new T.Group;g.rotation.x=.1;g.add(rb(13.6,2.5,.12,.9,'#2a2b2e',.03));put(g,rb(12.8,1.8,.13,.7,HOLE,.02),0,0,.03);f.add(g);k.part('mounting-latch',g,{zoom:7,el:.05})}
 /* speaker slit, USB-C, lanyard hole */
 {const f=front(all,0,3.05,30.5),g=new T.Group;g.rotation.x=.15;g.add(rb(9.7,.95,.1,.47,'#2a2b2d',.02));put(g,rb(9.3,.65,.11,.32,HOLE,.01),0,0,.02);f.add(g);k.part('speaker',g,{zoom:6,el:-.05})}
 {const f=k.face(all,'bottom',0,0,17.5),g=new T.Group;g.add(rb(10.6,4.6,.08,2.2,'#101113',.02));const u=k.usbc();u.scale.set(8.94/.36,3.26/.15,10);put(g,u,0,0,.05);f.add(g);k.part('usb-port',g,{zoom:7})}
 {const f=k.face(all,'right',0,1.7,.3),g=new T.Group;g.add(soft([[-2.3,-1.6],[2.3,-1.6],[1.6,1.1],[-1.6,1.1]],.4,.25,'#2a2b2e',.05));put(g,soft([[-1.7,-1.6],[1.7,-1.6],[1.1,.6],[-1.1,.6]],.3,.1,HOLE,.02),0,0,.2);f.add(g);k.part('lanyard-hole',g,{zoom:6})}

 /* ================= wind guard ================= */
 {const g=new T.Group,L=[[74.4,15.95,-1.2],[75,16.35,-2.3],[76.5,16.45,-2.9],[85,16.5,-3.1],[94,16.45,-2.9],[95.6,16.35,-2.3],[96.3,15.95,-1.2]],E=14.8,out=(y,w,a)=>{const R=7.2,o=[];for(let i=0;i<=4;i++)o.push([-w,y,E-(E-(a+R))*i/4]);for(let i=1;i<=10;i++){const t=PI+i/10*PI/2;o.push([-w+R+R*Math.cos(t),y,a+R+R*Math.sin(t)])}for(let i=1;i<8;i++)o.push([(-w+R)*(1-i/4),y,a]);return [...o,...o.slice(0,14).map(p=>[-p[0],p[1],p[2]]).reverse()]};
  const m=mk('#202123',{roughness:.7});g.add(grid(L.map(l=>out(...l)),m));for(const l of [L[0],L.at(-1)]){const a=out(...l),b=a.map(p=>{const q=1-.12;return [Math.sign(p[0])*Math.min(Math.abs(p[0]),15.7),p[1],Math.max(p[2],-.05+Math.max(0,Math.abs(p[0])-10)*.25)]});g.add(grid(l==L[0]?[b,a]:[a,b],m))}
  for(const s of [1,-1])g.add(grid([L.map(l=>[s*l[1],l[0],E]),L.map(l=>[s*15.7,l[0],E])],m));
  const at=(x,y,off)=>{const ax=Math.abs(x),X=9.3,R=7.2,l=Math.max(0,ax-X)/R;return ax<X?{p:[x,y,-3.05-off],n:[0,-1]}:{p:[Math.sign(x)*(X+(R+off)*Math.sin(l)),y,-3.05+R-(R+off)*Math.cos(l)],n:[Math.sin(l)*Math.sign(x),-Math.cos(l)]}};
  const W=12.6,H=8.4,r=4.6,rows=[];for(let i=0;i<=24;i++){const y=-H+2*H*i/24,c=Math.max(0,Math.abs(y)-(H-r)),e=W-r+Math.sqrt(Math.max(0,r*r-c*c)),q=[];for(let j=0;j<=24;j++)q.push(at(-e+2*e*j/24,85.6+y,.06).p);rows.push(q)}g.add(grid(rows,mk('#2b2c2e',{roughness:.8})));
  const edge=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=6;i++){const t=(q+i/6)*PI/2;edge.push(at(a*(W-r)+r*Math.cos(t),85.6+b*(H-r)+r*Math.sin(t),.06).p)}g.add(line(edge,.1,'#141517',1));
  const D=[];for(let j=0;j<15;j++)for(let i=0;i<24;i++){const x=(i-11.5)*1.02+(j%2?.5:0),y=(j-7)*1.05,cx=Math.max(0,Math.abs(x)-(W-r)),cy=Math.max(0,Math.abs(y)-(H-r));if(Math.hypot(cx,cy)<r-.7&&Math.abs(x)<W-.6)D.push([x,y])}
  const im=new T.InstancedMesh(new T.CircleGeometry(.24,8),k.mat('#0b0c0d'),D.length),o=new T.Object3D;D.forEach(([x,y],i)=>{const q=at(x,85.6+y,.09);o.position.set(...q.p);o.lookAt(q.p[0]+q.n[0],q.p[1],q.p[2]+q.n[1]);o.updateMatrix();im.setMatrixAt(i,o.matrix)});g.add(im);all.add(g);k.part('wind-guard',g,{zoom:9,n:[0,0,-1],at:[0,85.6,-3.4],az:.4});k.extra('guard',g)}

 /* ================= gimbal ================= */
 const base=new T.Group;put(all,base,0,102.2,12.5);{const g=new T.Mesh();const c=k.cyl(12.2,.5,LINE);c.rotation.x=-PI/2;base.add(c);const l=k.mesh(new T.LatheGeometry([[0,.4],[12.45,.4],[12.6,.7],[12.6,6.4],[12.3,6.9],[10,8.5],[9.5,8.6],[0,8.6]].map(p=>new T.Vector2(...p)),72),DRUM);base.add(l)}
 k.part('pan-motor',base,{zoom:9,at:[0,4,12.6],az:-.2});
 const arm=new T.Group;all.add(arm);
 arm.add(side([[-.2,102.7],[-1.4,104.6],[-11.4,128],[-12.4,134],[-4.6,134],[-6.3,126.6],[1.2,112],[3,110.6],[9,110.6],[9,102.7]],14.7,ARM,.7));
 const AY=141.3,tear=(r,h,hw)=>{const s=new T.Shape,a=Math.PI*.16;s.absarc(0,0,r,-a,PI+a,false);s.lineTo(-hw,-h+1);s.quadraticCurveTo(-hw+.4,-h,-hw+1.6,-h);s.lineTo(hw-1.6,-h);s.quadraticCurveTo(hw-.4,-h,hw,-h+1);s.closePath();return s};
 const roll=new T.Group;put(all,roll,0,AY,-12);roll.add(ext(tear(12.6,16.5,7.3),8.2,ARM,.9));{const b=k.group(roll,0,0,.05);b.rotation.y=PI;b.add(ext(tear(11.2,15,4.7),1.1,DRUM,.45));const t=soft([[-6.2,-8.6],[6.2,-8.6],[4,-14.3],[-4,-14.3]],1,.5,mk('#191a1c',{roughness:.5}),.35);put(b,t,0,0,.75);b.add(line(tear(11.35,15.15,4.85).getPoints(12).map(p=>[p.x,p.y,.02]),.09,LINE,1))}
 k.part('roll-motor',roll,{zoom:9,n:[0,0,-1],at:[0,0,-1.3]});
 const head=k.group(all,0,AY,19);
 {const r=k.cyl(11.2,4.6,DRUM);put(head,r,0,0,-23);put(head,k.cyl(11.5,.3,LINE),0,0,-22.9);
  /* yoke behind the head */
  const y=soft([[-26.9,-7],[-26.9,-15.6],[-23,-19.6],[23,-19.6],[26.9,-15.6],[26.9,-7],[23.4,-7],[23.4,-13.6],[21.6,-15.6],[-21.6,-15.6],[-23.4,-13.6],[-23.4,-7]],1.2,14.7,ARM,.6);y.rotation.x=PI/2;y.position.y=7.35;y.scale.y=1;const h=new T.Group;h.add(y);head.add(h)}
 /* camera housing */
 const sec=[[12.2,-11],[8.6,-12.45],[-4,-12.6],[-9.4,-11.4],[-11.4,-8.4],[-11.4,8.4],[-9.4,11.4],[-4,12.6],[8.6,12.45],[12.2,11]];
 const cam=new T.Group;head.add(cam);{const s=k.shape(sec),e=k.ext(s,45.2,HEAD,.7);e.rotation.y=-PI/2;e.position.x=22.6;cam.add(e)}
 /* cooling ribs, across the back, over the top and under the bottom */
 {const g=new T.Group,o=sec.slice(2,8).map(([d,y])=>[d-.0,y]),out=[[2.5,-12.85],[-4.2,-12.85],[-10,-11.9],[-12.4,-8.8],[-12.4,8.8],[-10,11.9],[-4.2,12.85],[2.5,12.85]],inn=[[-3,11],[-8.5,10],[-10.4,7.8],[-10.4,-7.8],[-8.5,-10],[-3,-11]];
  for(let i=0;i<13;i++){const e=k.plate([...out,...inn],.95,'#17181a',.2);e.rotation.y=-PI/2;const q=new T.Group;q.add(e);put(g,q,(i-6)*2.1+.5,0,0)}const f=k.plate([[3.2,-12.52],[-4.1,-12.66],[-9.55,-11.5],[-11.6,-8.45],[-11.6,8.45],[-9.55,11.5],[-4.1,12.66],[3.2,12.52],[-3,11],[-10.4,7.8],[-10.4,-7.8],[-3,-11]],27.4,'#0b0c0d',.1);f.rotation.y=-PI/2;const q=new T.Group;q.add(f);put(g,q,13.7,0,0);head.add(g);k.part('ventilation',g,{zoom:8,n:[0,.8,-.6],at:[0,12.6,-6],el:.35,az:.35})}
 /* tilt motors at both ends */
 {const g=new T.Group;for(const s of [1,-1]){const f=k.face(g,s>0?'rear':'front',s*22.9,0,0);put(f,k.cyl(11.9,.5,LINE),0,0,-.3);f.add(k.mesh((()=>{const l=new T.LatheGeometry([[0,.1],[11.9,.1],[12.25,.5],[12.1,3.6],[11.2,4.6],[0,4.7]].map(p=>new T.Vector2(...p)),72);l.rotateX(PI/2);return l})(),DRUM));const c=k.cyl(10.6,.12,'#1b1c1e');put(f,c,0,0,4.62);f.add(put(new T.Group,k.ring(10.85,10.6,.03,LINE),0,0,4.68));
   const t=soft([[3,-7.3],[12.5,-7.3],[15.8,-6.2],[15.8,6.2],[12.5,7.3],[3,7.3]].map(([a,b])=>[a*s,b]),1,3.6,ARM,.4);put(f,t,0,0,.4)}head.add(g);k.part('tilt-motor',g,{zoom:9,n:[1,0,0],at:[27.7,0,0]})}
 /* front glass and lenses */
 {const g=k.group(head,.25,-.35,12.15);g.add(rb(43.4,23,.35,6.6,'#0b0c0d',.05));put(g,k.frame(43,22.6,.42,.28,6.4,k.mat('#8d9195',{metalness:.7,roughness:.3})),0,0,.05);put(g,rb(42.3,21.9,.4,6.1,k.mat('#070809',{roughness:.1,metalness:.3,envMapIntensity:.5}),.05),0,0,.05);
  const lens=(id,x,ro,g1,g0,rl)=>{const q=k.group(g,x,.65,.42);q.add(k.ring(ro,ro-1,.06,k.mat('#2b323a',{roughness:.35})));q.add(k.ring(ro-1,g1,.05,'#0d0f11'));q.add(k.mesh(new T.RingGeometry(g0,g1,64),k.mat('#4d5155',{roughness:.45,metalness:.35})));q.children.at(-1).position.z=.07;q.add(k.ring(g0,rl+.5,.09,'#0b0c0d'));q.add(k.ring(rl+.55,rl+.15,.14,k.mat('#25282b',{metalness:.5,roughness:.3})));
   const eye=canvas(256,256,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()};a(1.45,[[0,'#04100c'],[.45,'#0b2019'],[.7,'#15221f'],[1,'#07090a']]);a(.55,[[0,'#010202'],[.7,'#0a1512'],[1,'#1c3029']])});eye.encoding=T.sRGBEncoding;const d=new T.SphereGeometry(rl*1.6,40,20,0,PI*2,0,Math.asin(1/1.6));d.rotateX(PI/2);d.translate(0,0,-rl*1.6*Math.sqrt(1-1/2.56));const P=d.attributes.position,V=d.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,.5+P.getX(i)/rl/2,.5+P.getY(i)/rl/2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.08,metalness:.2,envMapIntensity:.7}));m.castShadow=false;put(q,m,0,0,.06);const h=k.cyl(ro,.02,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false}));h.castShadow=h.receiveShadow=false;put(q,h,0,0,1);k.part(id,q,{zoom:7,az:-.25})};
  lens('lens-main',-9,8.1,7,4.7,3.5);lens('lens-tele',10.3,8.05,6.8,4.4,3.3);
  const w=rb(4,2.4,.05,1.1,k.mat('#24384f',{roughness:.2}),.01);put(g,w,.95,7,.42);put(g,k.text('LEICA',{h:1.35,color:'#8b9096'}),.85,-7.55,.47)}

 /* ================= detachable touchscreen remote ================= */
 const pivot=k.group(all,0,0,0),rem=k.group(pivot,0,0,0);
 const lo=y=>y<15.2?27.6-(y-7.6)*7.4/7.6:20.35;
 const house=stack([{y:6.95,w:15.1,a:28,b:31.1,ra:.3,rb:1.5},{y:8,w:15.35,a:lo(8),b:31.35,ra:.3,rb:2.2},{y:11.4,w:15.6,a:lo(11.4),b:31.5,ra:.3,rb:2.4},{y:15.2,w:15.75,a:20.35,b:31.5,ra:.3,rb:2.4},{y:38.5,w:15.75,a:20.35,b:31.3,ra:.3,rb:2.4},{y:41,w:15.75,a:20.35,b:30.7,ra:.3,rb:2.2},{y:44,w:15.75,a:20.35,b:29.8,ra:.3,rb:2},{y:62,w:15.75,a:20.35,b:29.6,ra:.3,rb:2},{y:94.4,w:15.4,a:20.35,b:27.2,ra:.3,rb:1}],GREY);rem.add(house);k.part('remote',house,{zoom:17,n:[0,0,1],at:[0,47,30],az:-.3});
 /* dotted field with the name plate */
 {const g=front(rem,0,51.8,29.7);g.rotation.x=-.012;g.add(soft([[-14.3,9],[-14.3,-8.4],[14.3,-8.4],[14.3,9]],[.2,4,4,.2],.16,mk('#262729',{roughness:.7}),.06));const D=[];for(let j=0;j<11;j++)for(let i=0;i<19;i++){const x=(i-9)*1.45,y=-7+j*1.36;if(Math.abs(x)<8.3&&Math.abs(y-.25)<2.7)continue;if(Math.hypot(Math.max(0,Math.abs(x)-10.3),Math.max(0,-4.4-y))>3.4)continue;D.push([x,y])}const im=new T.InstancedMesh(new T.CircleGeometry(.24,10),k.mat('#1b1c1e'),D.length),M=new T.Matrix4;D.forEach((d,i)=>{M.setPosition(d[0],d[1],.18);im.setMatrixAt(i,M)});g.add(im);put(g,rb(15.6,4.5,.14,1,'#232427',.03),0,.25,.12);put(g,rb(15.2,4.1,.15,.9,'#2a2b2d',.03),0,.25,.13);put(g,k.text('Insta360',{h:2,color:'#8b8d91'}),0,.25,.3)}
 /* control panel */
 {const g=front(rem,.15,23.95,31.3);g.add(rb(29.6,29.2,.35,6.2,LINE,.03));g.add(rb(29.1,28.7,.62,6,PANEL,.2));
  const J=new T.Group;J.add(k.ring(6,5.4,.12,'#17181a'));{const r=k.mesh(new T.TorusGeometry(5.05,.42,14,72),RED);put(J,r,0,0,.12)}J.add(k.cyl(4.75,.4,HOLE));{const l=new T.LatheGeometry([[0,3.1],[1.6,3.14],[3,3.3],[3.7,3.42],[4.25,3.3],[4.5,2.9],[4.35,1.6],[3.6,.3]].map(p=>new T.Vector2(...p)),64);l.rotateX(PI/2);const P=l.attributes.position,V=l.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,P.getX(i)/.62,P.getY(i)/.62);J.add(k.mesh(l,KNURL))}put(g,J,-8.1,8.35,.6);k.part('joystick',J,{zoom:6,az:-.25,el:.1});
  const S=new T.Group;S.add(k.ring(4.35,4,.08,LINE));{const l=new T.LatheGeometry([[0,.75],[2,.8],[3.3,.95],[3.75,.9],[3.95,.6],[3.95,0]].map(p=>new T.Vector2(...p)),64);l.rotateX(PI/2);S.add(k.mesh(l,mk('#26272a',{roughness:.5})))}put(S,k.cyl(.92,.08,RED),0,0,.75);put(g,S,-8.1,-5,.6);k.part('shutter-button',S,{press:1,zoom:6});
  const Z=k.group(g,6.25,.9,.6);Z.add(rb(12.3,19.9,.5,3.7,'#2a2b2e',.2));put(Z,rb(11.7,19.3,.1,3.4,'#38393c',.02),0,0,.46);put(Z,rb(10.9,18.5,.12,3.1,'#121315',.02),0,0,.46);
  const R=new T.Group;R.add(rb(10.1,14.2,.7,2.7,'#1e1f21',.3));const pad=(y,h,t)=>{const l=new T.Group,p=rb(9.9,h,1.1,2.4,KNURL,.45);const q=p.geometry.attributes,u=q.uv;for(let i=0;i<u.count;i++)u.setXY(i,q.position.getX(i)/.62,q.position.getY(i)/.62);l.rotation.x=t;l.add(p);put(R,l,0,y,.55)};pad(3.2,5.6,-.22);pad(-3.2,5.8,.22);put(Z,R,0,-.5,.5);k.part('zoom-slider',R,{zoom:6,az:-.25,el:.08});
  const L=rb(3.4,.75,.14,.3,k.mat('#0b8f45',{emissive:'#10b457',emissiveIntensity:.45}),.03);put(Z,L,.1,8.85,.55);k.part('indicator-light',L,{zoom:5})}
 /* red release buttons */
 {const g=new T.Group;for(const s of [1,-1]){const f=k.face(g,s>0?'rear':'front',s*15.7,18.8,22.6);f.add(rb(3.1,7.8,.1,1.2,LINE,.02));f.add(rb(2.6,7,1.9,1.1,RED,.6))}rem.add(g);k.part('release-button',g,{zoom:7,n:[1,0,0],at:[17.6,18.8,22.6]})}
 /* the screen; it can turn a quarter */
 const slab=(up)=>{const g=k.group(rem,0,77.6,27),out=[[-26.2,18.1],[-26.2,-11.6],[-16.3,-17.5],[16.3,-17.5],[26.2,-11.6],[26.2,18.1]],rd=[3.4,2.4,2.4,2.4,2.4,3.4];if(up)g.rotation.z=PI/2;
  const b=soft(out.map(([x,y])=>[x*.96,y*.965]),rd,2.6,SLAB,.8);put(g,b,0,0,.2);put(g,soft(out,rd,3.1,SLAB,.55),0,0,2.2);
  const gl=[[-25,16.9],[-25,-9.6],[-19.6,-13.7],[-14.9,-13.8],[-12.5,-12.2],[12.6,-12.2],[15,-13.8],[19.6,-13.7],[25,-9.6],[25,16.9]],gr=[2.6,1.8,1.2,1,1,1,1,1.2,1.8,2.6],t=new T.Group;put(t,soft(gl.map(([x,y])=>[x*1.012,y+(y>0?.25:-.25)]),gr,.1,k.mat('#5b5f63',{metalness:.6,roughness:.35}),.02),0,0,5.22);put(t,soft(gl,gr,.14,k.mat('#070809',{roughness:.14,metalness:.1,envMapIntensity:.45}),.02),0,0,5.25);
  const s=k.screen(44.27,24.96,1128,up?(c,w,h)=>{c.fillStyle='#050506';c.fillRect(0,0,w,h)}:LUS.draw);put(t,s,1.2,2.1,5.41);g.add(t);k.part('touchscreen',t,{zoom:9,az:-.12,el:.05});
  put(g,rb(26.4,4.4,.1,2.1,LINE,.02),-.05,-15.1,5.24);put(g,rb(25.8,3.9,.1,1.9,'#1a1b1d',.02),-.05,-15.1,5.26);for(const [id,x] of [['custom-left',-6.65],['custom-right',6.4]]){const q=rb(10.8,2.8,.75,1.2,mk('#343538',{roughness:.6}),.3);put(g,q,x,-15.15,5.2);k.part(id,q,{press:1,zoom:6,az:-.12})}
  return g};
 k.extra('up',slab(false),true);k.extra('up',slab(true));
 /* top of the remote with its microphone */
 {const g=front(rem,0,0,0);const p=soft([[-14.6,0],[14.6,0],[11.4,6.6],[-11.4,6.6]],1,4.6,GREY,.3);put(g,p,0,88.9,22);const f=k.face(rem,'top',0,95.5,24.3),q=new T.Group;q.add(rb(12,2.2,.1,1,'#4a4b4f',.02));put(q,rb(10.8,1.3,.11,.6,HOLE,.02),0,0,.02);f.add(q);k.part('remote-mic',q,{zoom:7,n:[0,.8,.6]})}
 {const f=k.face(rem,'right',0,50,20.35);f.add(rb(28.5,72,.12,2,'#1c1d1f',.03))}
 LU.door.set=v=>{rem.position.set(-34*v,-6*v,34*v);rem.rotation.y=.12*v};LU.door.set(0)};
