/* ARRI OCU-1 3D model. mm; z = 32 is the display side, y up through button 2, x to the right of the user. Sizes: manual p. 47; angles and small parts measured in the pictures on p. 19, 25 and 32. A(a) = a mm behind the front edge. */
const OCU1=(()=>{
const WH='#eceeed',GOLD='#c9a95a';
function tools(k,s){const T=k.T,root=k.group(null,0,0,0);root.scale.setScalar(s);
 const metal=k.mat('#b9bfc1',{metalness:.8,roughness:.32}),dark=k.mat('#3a3f42',{metalness:.6,roughness:.4}),gold=k.mat('#9a9fa1',{metalness:.5,roughness:.45}),brass=k.mat(GOLD,{metalness:.8,roughness:.3})/* sockets inside: plain gray where no color photo shows them */;
 const at=(p,o,x=0,y=0,z=0)=>k.put(p,o,x,y,z),grp=(p,x=0,y=0,z=0)=>k.group(p,x,y,z);
 /* smooth body from cross-sections along x: rings[i]=[[x,y,z],...], all of the same length. Normals are averaged only where faces bend less than 35 degrees. */
 const skin=(R,m)=>{const v=[],n=R[0].length,tri=(a,b,c)=>v.push(a,b,c);for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[r][i],b=R[r][j],c=R[r+1][i],d=R[r+1][j];tri(a,c,b);tri(b,c,d)}
  for(const [r,f] of [[R[0],1],[R.at(-1),0]]){const q=r.map(p=>new T.Vector2(p[2],p[1])),t=T.ShapeUtils.triangulateShape(q,[]);for(const [a,b,c] of t)f?tri(r[a],r[b],r[c]):tri(r[a],r[c],r[b])}
  const V=v.map(p=>new T.Vector3(...p)),FN=[],key=p=>p.map(q=>q.toFixed(2)).join(),M=new Map;for(let i=0;i<v.length;i+=3){const f=V[i+1].clone().sub(V[i]).cross(V[i+2].clone().sub(V[i]));FN.push(f);for(let j=0;j<3;j++){const K=key(v[i+j]);(M.get(K)||M.set(K,[]).get(K)).push(f)}}
  const N=[];v.forEach((p,i)=>{const f=FN[i/3|0],L=f.length()||1,o=new T.Vector3;for(const g of M.get(key(p)))if(g.lengthSq()>1e-9&&g.dot(f)/(g.length()*L)>.82)o.add(g);o.normalize();N.push(o.x,o.y,o.z)});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 const shape=(pts,holes=[])=>{const q=k.shape(pts);for(const h of holes){const c=new T.Path;h.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();q.holes.push(c)}return q};
 const rr=(w,h,r,cx=0,cy=0,n=6)=>{const o=[];for(const [sx,sy,a] of [[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]])for(let i=0;i<=n;i++){const t=(a+i*90/n)*Math.PI/180;o.push([cx+sx*(w/2-r)+Math.cos(t)*r,cy+sy*(h/2-r)+Math.sin(t)*r])}return o};
 const plate=(pts,d,m,holes,b=.25)=>k.ext(shape(pts,holes),d,m,b),line=(pts,w,m='#0a0b0c')=>{const g=grp(null);k.scene.remove(g);pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.01)return;const b=k.box(L+w,w,.12,m);b.castShadow=false;b.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,.04);b.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);g.add(b)});return g};
 const torx=(r=1.9)=>{const g=new T.Group;g.add(k.cyl(r,.7,metal));at(g,k.cyl(r*.5,.75,'#0c0d0e',{seg:6}));return g};
 /* round multi-pin sockets: r = outer radius, pins = [[x,y],...] as fractions, seen by the user */
 const lemo=(r,pins,o={})=>{const g=new T.Group;g.add(k.cyl(r,o.f||1.2,dark));g.add(k.tube(r*.86,r*.82,r*.62,o.h||3.4,metal));at(g,k.cyl(r*.62,o.in||1.6,o.ins||'#4c4f51'));if(o.key!==0)at(g,k.box(r*.2,r*.12,o.h||3.4,metal),Math.cos(o.key??2.3)*r*.58,Math.sin(o.key??2.3)*r*.58,(o.h||3.4)/2).rotation.z=o.key??2.3;for(const [x,y] of pins)at(g,k.cyl(r*(o.pr||.065),.5,o.pin||gold,{seg:12}),x*r*.5,y*r*.5,o.in||1.6);return g};
 const sma=(h=9.4)=>{const g=new T.Group;g.add(k.cyl(4.5,1.6,metal,{seg:6}));at(g,k.tube(2.9,2.9,1.9,h-1.6,k.mat('#c9a95a',{metalness:.8,roughness:.35})),0,0,1.6);at(g,k.cyl(1.9,h-3,'#17191b'),0,0,1);at(g,k.cyl(.5,.4,gold),0,0,h-2);return g};
 const bnc=(L=12.5)=>{const g=new T.Group;g.add(k.cyl(7,1.3,dark));g.add(k.tube(5,5,3.9,L,metal));at(g,k.cyl(3.9,L-3.5,'#7c8082'));at(g,k.cyl(.9,L-1.5,gold));for(const y of [-1,1])at(g,k.box(1.6,1.6,1.6,metal),y*5.4,0,L-2.9);return g};
 const btn=(w,h,s,o={})=>{const g=new T.Group;at(g,plate(rr(w+1.6,h+1.6,(h+1.6)/2.6),.35,'#0b0c0d',[],.05));at(g,plate(rr(w,h,h/2.6),1,'#2d3133',[],.3),0,0,.2);if(o.led!=null)at(g,k.cyl(.75,.2,'#dfe5e6'),o.led,0,1.15);at(g,k.text(s,{h:o.h||4,color:WH}),o.tx||0,0,1.3);return g};
 const wifi=(h=4,c=WH)=>{const g=new T.Group,m=()=>new T.MeshBasicMaterial({color:c});at(g,new T.Mesh(new T.CircleGeometry(h*.12,16),m()));for(const r of [.38,.66,.94])at(g,new T.Mesh(new T.RingGeometry(h*(r-.08),h*(r+.05),24,1,Math.PI*.25,Math.PI*.5),m()));g.traverse(q=>q.userData.ink=1);return g};
 return {T,root,metal,dark,gold,brass,at,grp,skin,shape,rr,plate,line,torx,lemo,sma,bnc,btn,wifi}}
const ringPins=(n,a0=2.2,r=1,dir=1)=>Array.from({length:n},(_,i)=>{const a=a0+dir*i/n*Math.PI*2;return [Math.cos(a)*r,Math.sin(a)*r]});
function build(k){
 const Q=tools(k,1/6),{T,root,metal,at,grp,rr,plate,skin,lemo,shape}=Q,blk=k.mat('#0a0b0c',{metalness:.3,roughness:.5}),whl=k.mat('#0c0d0e',{metalness:.2,roughness:.55}),slot=k.mat('#030404',{roughness:.9}),chr=k.mat('#c6cacb',{metalness:.75,roughness:.3}),red=k.mat('#a01a14',{roughness:.5}),part=k.part,ink=c=>new T.MeshBasicMaterial({color:c});
 const A=a=>32-a,F=a=>k.face(root,'left',0,0,A(a)),bk=(x,y,a)=>k.face(root,'right',x,y,A(a));
 /* place something on the round side: t = degrees from the top, clockwise for the user. local x runs round the body, local y to the back */
 const side=(t,a,r)=>{const g=grp(root);g.rotation.z=-t*Math.PI/180;return k.face(g,'top',0,r,A(a))},bend=(o,R)=>{o.updateMatrixWorld?.();o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+m.position.x,y=p.getY(i)+m.position.y,q=R+p.getZ(i)+m.position.z;p.setXYZ(i,Math.sin(x/R)*q,y,Math.cos(x/R)*q-R)}m.position.set(0,0,0);m.geometry.computeVertexNormals()});return o};
 const lathe=(pr,m,n=96)=>{/* split at sharp corners, so edges stay crisp */const G=new T.Group;let run=[pr[0]];for(let i=1;i<pr.length;i++){run.push(pr[i]);const a=pr[i-1],b=pr[i],c=pr[i+1];if(!c||Math.abs(Math.atan2((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]),(b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1])))>.62){G.add(turn(run,m,n));run=[pr[i]]}}return G},turn=(pr,m,n)=>{const g=new T.LatheGeometry(pr.map(([r,a])=>new T.Vector2(r,-a)),n);g.rotateX(Math.PI/2);g.translate(0,0,32);const o=k.mesh(g,m);o.material=m.clone();o.material.side=T.DoubleSide;return o};
 /* ---- rubber front ring: rough surface ---- */
 {const c=document.createElement('canvas');c.width=512;c.height=256;const q=c.getContext('2d');q.fillStyle='#808080';q.fillRect(0,0,512,256);let s=5;const rnd=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){const v=rnd()*255|0;q.fillStyle=`rgba(${v},${v},${v},.55)`;q.beginPath();q.ellipse(rnd()*512,rnd()*256,.8+rnd()*3,.6+rnd()*2,rnd()*3,0,7);q.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,1);
  const m=new T.MeshStandardMaterial({color:'#17191a',roughness:.7,metalness:.1,bumpMap:t,bumpScale:.05});m.color.convertSRGBToLinear?.();const g=grp(root);g.add(lathe([[16.9,1.7],[17.2,.9],[17.8,.25],[18.6,0],[19.4,.12],[21,1],[21.8,1.7],[22,2.4],[22,11.3],[21.6,11.9],[20,11.9]],m));part('bezel',g,{zoom:3.4})}
 root.add(lathe([[20,11.7],[20,12.9]],slot));
 {const g=new T.Group,m=k.screen(33.8,33.8,720,(c,w,h,s)=>OCLCD.draw(c,w,h,s?.lcd||OCLCD.home));m.geometry.dispose();m.geometry=new T.CircleGeometry(16.9,72);g.add(k.cyl(17.2,.6,slot));at(g,m,0,0,.65);at(g,new T.Mesh(new T.PlaneGeometry(2,2),ink('#101213')),0,-15.2,.7);part('lcd',at(F(2.4),g),{zoom:3.4,az:-.12,el:.1})}
 /* ---- wheel: 48 grooves ---- */
 {const N=48*10,v=[],ix=[],Z=[[12.8,1.1,0],[13.7,0,.3],[14.6,0,1],[26.6,0,1],[27.5,0,.3],[28.4,1.1,0]];Z.forEach(([a,c,d],j)=>{for(let i=0;i<=N;i++){const t=i/N*2*Math.PI,u=Math.abs(((t*48/(2*Math.PI))%1)-.5)*2,r=23.5-c-d*.75*Math.max(0,1-(u/.72)**2);v.push(Math.sin(t)*r,Math.cos(t)*r,A(a));if(i<N&&j<Z.length-1){const p=j*(N+1)+i;ix.push(p,p+N+1,p+1,p+1,p+N+1,p+N+2)}}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,whl);o.material=whl.clone();o.material.side=T.DoubleSide;const G=grp(root);G.add(o);G.add(lathe([[19,12.8],[22.4,12.8]],whl));G.add(lathe([[22.4,28.4],[19,28.4]],whl));part('wheel',G,{zoom:4})}
 root.add(lathe([[21,28.3],[21,29]],slot));root.add(lathe([[20,28.9],[21.7,28.9],[22,29.2],[22,31],[21.7,31.3],[20,31.3]],blk));root.add(lathe([[21.4,31.2],[21.4,32]],slot));
 /* ---- body, with a flat place on the left ---- */
 {const G=grp(root);G.rotation.y=-Math.PI/2;const cut=a=>a<34.3||a>58.2?22.1:a<36.3?22.1-(a-34.3)*.55:a>56.3?21+(a-56.3)*.58:21,as=[31.9,32.1,34.3,35.3,36.3,36.31,46,56.29,56.3,57.2,58.2,58.6,58.8];
  G.add(skin(as.map(a=>{const e=a==31.9||a==58.8?.25:0,c=cut(a),o=[];for(let i=0;i<144;i++){const t=i/144*2*Math.PI,X=Math.max(-c,Math.sin(t)*(22-e)),Y=Math.cos(t)*(22-e);o.push([A(a),Y,-X])}return o}).reverse(),blk));
  root.add(lathe([[21.4,58.7],[21.4,59.4]],slot))}
 for(const t of [-60,60,180])part('screw',(()=>{const g=new T.Group;g.add(k.cyl(2,.15,slot));at(g,k.cyl(1.75,.35,chr),0,0,.02);at(g,k.cyl(.8,.4,'#0c0d0e',{seg:6}),0,0,.02);return at(side(t,34.4,21.95),g)})(),{zoom:2.2});
 /* ---- three buttons with light outline ---- */
 {const D=(w,h,s)=>{const o=[],r=h/2-.1,n=16;if(!s)return rr(w,h,1,0,0,5);const x0=-w/2,x1=w/2-r;/* round end at +x for button 3 */o.push([x0+.7,-h/2],[0,-h/2]);for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI;o.push([x1+Math.cos(a)*r,Math.sin(a)*h/2])}o.push([0,h/2],[x0+.7,h/2],[x0+.1,h/2-.6],[x0,h/2-.9],[x0,-h/2+.9],[x0+.1,-h/2+.6]);return s<0?o.map(([x,y])=>[-x,y]).reverse():o};
  const col=(c,w,h,s)=>{c.fillStyle=s?.led?'#1f6bff':'#f2f4f3';c.fillRect(0,0,w,h)};
  [[-30,-1,9.4],[0,0,8.2],[30,1,9.4]].forEach(([t,s,w],i)=>{const h=8.2,f=side(t,42.4,22),g=new T.Group,fine=p=>{const o=[];p.forEach((a,j)=>{const b=p[(j+1)%p.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.2));for(let q=0;q<n;q++)o.push([a[0]+(b[0]-a[0])*q/n,a[1]+(b[1]-a[1])*q/n])});return o};
   g.add(bend(plate(fine(D(w+1.1,h+1.1,s)),.08,slot,[],.02),22));g.add(bend(plate(fine(D(w,h,s)),1.15,blk,[],.3),22));/* k.ext bevels */
   const l=k.screen(1,1,8,col);l.geometry.dispose();const sh=shape(fine(D(w-1.3,h-1.3,s)),[fine(D(w-2.1,h-2.1,s))]);l.geometry=new T.ShapeGeometry(sh);l.position.z=1.5;g.add(bend(l,22));
   part('b'+(i+1),at(f,g),{press:.4,zoom:2.8});const n=k.text(String(i+1),{h:4.6,color:WH,w:400});at(side(t,51,22.1),n)})}
 /* ---- type label, right side: runs round the body, top of the letters to the display ---- */
 {const f=side(88,47.2,22),g=new T.Group;{const b=k.box(30,17.6,.1,'#141617');b.geometry=new T.BoxGeometry(30,17.6,.1,40,1,1);b.position.z=.06;g.add(bend(b,22))}
  const ln=(s,h,x,y,c=WH)=>{const m=k.text(s,{h,color:c,w:500}),W=m.geometry.parameters.width,H=m.geometry.parameters.height;m.geometry.dispose();m.geometry=new T.PlaneGeometry(W,H,20,1);const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,-p.getX(i)+x-(W/2-W/2),-p.getY(i)+y,.16);bend(m,22);g.add(m)};
  ln('OCU-1 Operator Control Unit',1.75,0,-7);ln('2xLBUS   10.5-34V',1.9,-3,2.4);ln('max. 6A-2A',1.7,-3,4.6);ln('Made in Austria',1.7,-5,7);
  for(const [x,y,w] of [[1.5,-4.8,24],[1.5,-3.4,24],[1.5,-2,24],[1.5,-.6,19]]){const b=k.box(w,.45,.05,'#8a8f91');b.geometry=new T.BoxGeometry(w,.45,.05,16,1,1);b.position.set(x,y,.12);g.add(bend(b,22))}part('label',at(f,g),{zoom:3.4,turn:0})}
 /* ---- 3/8 inch mounting point, left side ---- */
 {const f=side(-90,46.3,21),g=new T.Group;g.add(k.ring(5.6,4.76,.3,blk));g.add(k.cyl(4.76,.12,slot));for(let i=1;i<4;i++)at(g,k.ring(4.76,4.35,.04,'#1a1c1d'),0,0,.02*i);for(const s of [-1,1])at(g,k.cyl(1.5,.14,slot),0,s*7.4);part('m38',at(f,g),{zoom:3})}
 /* ---- two LBUS sockets, underside ---- */
 {const pad=new T.Group,o=[];for(let i=0;i<=48;i++){const t=i/48*2*Math.PI;o.push([Math.cos(t)*7.9+(Math.cos(t)>0?6.6:-6.6),Math.sin(t)*7.1])}at(side(180,46.2,22),bend(plate(o,.7,blk,[],.2),22));
  for(const s of [-1,1]){const g=new T.Group;g.add(k.ring(5.4,4.1,2.2,red));for(let i=0;i<4;i++){const a=(i+.5)*Math.PI/2,b=k.box(2.2,2.6,2.3,blk);at(g,b,Math.cos(a)*5.3,Math.sin(a)*5.3,1.2).rotation.z=a}at(g,lemo(4.1,[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],{h:2.9,in:1.4,pr:.12,f:1,pin:k.mat('#c9a95a',{metalness:.8,roughness:.3}),ins:'#b9b6a6'}));part('lbus',at(side(180+s*20.5,46.3,20.6),g),{zoom:3.4})}}
 /* ---- back: dovetail mounting interface ---- */
 const back=grp(root);
 {const G=back,m=blk,h=4.0,pr=[[-22,0],[-5.15,0],[-6.25,2.4],[6.25,2.4],[5.15,0],[22,0]];
  /* two half moons and a floor leave the dovetail groove open */
  G.add(lathe([[19,59.3],[21.7,59.3],[22,59.6],[22,62.8],[0,62.8]],blk));
  for(const s of [-1,1]){const seg=(x,r)=>{const o=[],a0=Math.asin(x/r);for(let i=0;i<=40;i++){const a=a0+(Math.PI-2*a0)*i/40;o.push([s*r*Math.sin(a),r*Math.cos(a)])}return s>0?o.reverse():o};
   const v=[],ix=[],L=[[62.7,6.3,22],[65,5.2,22],[65.3,5.15,21.7]].map(([a,x,r])=>seg(x,r).map(([X,Y])=>[X,Y,A(a)]));for(const r of L)v.push(...r.flat());const n=L[0].length;for(let j=0;j<2;j++)for(let i=0;i<n;i++){const q=(i+1)%n,a=j*n+i,b=j*n+q;ix.push(a,a+n,b,b,a+n,b+n)}const base=v.length/3;v.push(...L[2].flat());const c=v.length/3;v.push(s*13,0,A(65.3));for(let i=0;i<n;i++)ix.push(base+i,c,base+(i+1)%n);
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);const g2=g.toNonIndexed();g2.computeVertexNormals();const o=k.mesh(g2,m);o.material=m.clone();o.material.side=T.DoubleSide;G.add(o);
   const p=new T.Mesh(new T.RingGeometry(16.6,16.9,48,1,s>0?-1:Math.PI-1,2),ink('#1d2022'));p.userData.ink=1;p.rotation.y=Math.PI;p.position.z=A(65.33);G.add(p)}
  part('dove',G,{zoom:3.6,az:Math.PI-.35,el:.2});
  for(const [x,y] of [[-12.3,12.2],[12.3,-12.2]])part('mscr',at(k.face(G,'right',x,y,A(64.6)),(()=>{const g=new T.Group;g.add(k.cyl(3.3,.1,slot));g.add(k.cyl(3.1,.95,chr));at(g,k.cyl(1.45,1,'#17191a',{seg:6}));return g})()),{zoom:2.6});
  for(const [x,y] of [[12.3,12.2],[-12.3,-12.2]])at(k.face(G,'right',x,y,A(65.35)),k.cyl(2.1,.05,slot))}
 k.extra('rosette',back,true);
 /* ---- optional rosette bracket: 78 x 44 x 6 mm ---- */
 {const G=grp(root),cy=-40,O=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI;O.push([22*Math.cos(a),22*Math.sin(a)])}for(let i=0;i<=40;i++){const a=Math.PI+i/40*Math.PI;O.push([16.4*Math.cos(a),cy+.4+16.4*Math.sin(a)])}
  const kid=(a0)=>{const o=[];for(let i=0;i<=20;i++){const a=(a0+i*5.2)*Math.PI/180;o.push([19.2*Math.cos(a),19.2*Math.sin(a)])}for(let i=20;i>=0;i--){const a=(a0+i*5.2)*Math.PI/180;o.push([15.4*Math.cos(a),15.4*Math.sin(a)])}return o},cen=[];for(let i=0;i<64;i++){const a=i/64*2*Math.PI,c=Math.abs(Math.sin(a));cen.push([(c>.62?10.6:17.4-4.4*c)*Math.cos(a)*(c>.62?1:1),(c>.62?11.4:10.4)*Math.sin(a)])}
  const tri=s=>[[s*4.4,-25.4],[s*12.6,-20.6],[s*15.6,-25],[s*13.6,-29.6]].slice(0,4);
  const f=k.face(G,'right',0,0,A(58.9)),mir=p=>p.map(([x,y])=>[-x,y]).reverse();at(f,plate(mir(O),6,blk,[mir(kid(38)),mir(kid(218)),mir(cen),mir(tri(1)),mir(tri(-1))],.3));
  for(const [x,y] of [[-12.3,12.2],[12.3,-12.2]]){at(k.face(G,'right',x,y,A(62.4)),k.cyl(3.1,1.2,chr));at(k.face(G,'right',x,y,A(62.4)),k.cyl(1.45,1.25,'#17191a',{seg:6}))}
  const r=new T.Group;r.add(k.ring(16,6.6,2.6,chr));for(let i=0;i<72;i++){const b=k.box(8.2,.7,.9,chr);b.position.set(Math.cos(i/36*Math.PI)*11.8,Math.sin(i/36*Math.PI)*11.8,2.75);b.rotation.set(0,0,i/36*Math.PI);r.add(b)}for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;at(r,k.cyl(1.7,3.5,chr),Math.cos(a)*11.6,Math.sin(a)*11.6);at(r,k.cyl(.8,3.55,slot,{seg:6}),Math.cos(a)*11.6,Math.sin(a)*11.6)}at(r,k.cyl(3,8.3,chr));for(let i=0;i<5;i++)at(r,k.ring(3.12,2.8,.3,metal),0,0,3.8+i);at(r,k.cyl(3,1.2,chr,{top:2.2}),0,0,8.3);part('ros',at(k.face(G,'right',0,cy,A(64.9)),r),{zoom:3.6});
  const n=new T.Group;n.add(k.cyl(5.7,2.9,metal,{seg:6}));const kp=[];for(let i=0;i<72;i++){const a=i/72*2*Math.PI;const R=12.2-(i%2?.35:0);kp.push([R*Math.cos(a),Math.max(-9.6,Math.min(9.6,R*Math.sin(a)))])}at(n,plate(kp,14.4,blk,[],.8),0,0,2.9);part('rknob',at(k.face(G,'left',0,cy,A(58.9)),n),{zoom:4});part('rbr',G,{zoom:6,az:Math.PI-.5,el:.2});k.extra('rosette',G)}
}
return {build}})();
