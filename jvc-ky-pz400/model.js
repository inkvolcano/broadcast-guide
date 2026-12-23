/* 3D model of the JVC KY-PZ400N, KY-PZ200N and KY-PZ200 with the infrared remote control.
   Scale: 1 unit = 24 mm. Millimetres: x to the right seen from the front, y up from the table, z towards the viewer, 0 at the pan axis.
   Outlines measured from the dimension drawings on page 48 (141.5 x 164.5 x 168.4 mm), connectors and lamps from page 16, underside from page 22, remote from page 18. */
const U=1/24,OX=-30,OY=80;
function buildCam(k,id){
 const T=k.T,PI=Math.PI,white=/w$/.test(id),big=/^400/.test(id),ndi=/^400|n/.test(id),root=k.group(null,OX*U,-OY*U,0);
 const M=(c,r=.5,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0});
 const body=white?M('#b4b4b0',.55):M('#141517',.5,.7),low=white?M('#94979a',.6):M('#2b2d30',.6),dark=M('#101113',.45,.7),bez=white?dark:M('#25282b',.45),line=white?M('#7e8385',.5):M('#565b60',.45),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),blk=M('#050606',.7,.2);
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 /* normals: smooth inside 32 degrees, sharp beyond */
 const geo=(pos,idx,m)=>{if(pos.some(v=>!(v==v)))console.log('NaN skin',pos.length,pos.slice(0,3).join());const n=idx.length/3,fn=[],near={};const key=i=>[0,1,2].map(d=>Math.round(pos[i*3+d]*50)).join();const A=new T.Vector3,B=new T.Vector3,C=new T.Vector3;
  for(let f=0;f<n;f++){const [a,b,c]=[idx[f*3],idx[f*3+1],idx[f*3+2]];A.fromArray(pos,a*3);B.fromArray(pos,b*3);C.fromArray(pos,c*3);const v=B.sub(A).cross(C.sub(A));fn.push(v.clone());for(const i of [a,b,c])(near[key(i)]??=[]).push(f)}
  const u=fn.map(v=>v.clone().normalize()),P2=[],N=[],cos=Math.cos(32*PI/180);
  for(let f=0;f<n;f++){if(fn[f].lengthSq()<1e-9)continue;for(let j=0;j<3;j++){const i=idx[f*3+j],s=new T.Vector3;for(const q of near[key(i)])if(u[q].dot(u[f])>cos)s.add(fn[q]);s.normalize();P2.push(pos[i*3]*U,pos[i*3+1]*U,pos[i*3+2]*U);N.push(s.x,s.y,s.z)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return k.mesh(g,m)};
 /* closed rings [x,y,z], all with the same number of points; caps 1 first, 2 last */
 const skin=(R,m,caps=3)=>{const pos=[],idx=[],n=R[0].length;R.forEach(r=>r.forEach(p=>pos.push(...p)));for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const q=(j+1)%n,a=i*n,b=a+n;idx.push(a+j,a+q,b+j,a+q,b+q,b+j)}
  const cap=(i,f)=>{const pl=R[i],ax=pl.every(p=>Math.abs(p[1]-pl[0][1])<.01)?[0,2]:[0,1];const c=pl.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));T.ShapeUtils.triangulateShape(c,[]).forEach(t=>{const q=t.map(v=>i*n+v);const [A,B,C]=q.map(v=>new T.Vector3().fromArray(pos,v*3));const N=B.clone().sub(A).cross(C.clone().sub(A)),d=ax[1]==2?N.y:N.z;idx.push(...((d>0)==f?q:[q[0],q[2],q[1]]))})};
  if(caps&1)cap(0,false);if(caps&2)cap(R.length-1,true);return geo(pos,idx,m)};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>k.text(s,{h:h*1.2*U,...o});
 const FF=k.face(root,'left',0,0,0),FR=k.face(root,'right',0,0,0),FU=k.face(root,'bottom',0,0,0);
 const F=(o,x,y,z)=>put(FF,o,x,y,z),R=(o,x,y,z)=>put(FR,o,x,y,z),UN=(o,x,y,z)=>put(FU,o,x,z,y);   /* R: x as seen from behind. UN: y = distance below 0 */


 /* ---------- base: round front, box at the rear ---------- */
 const arc=(r,y,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [r*Math.sin(t),y,r*Math.cos(t)]});
 const disc=(y,r)=>arc(r,y,0,2*PI,96).slice(0,-1);
 root.add(skin([[1.3,70],[1.8,70.7],[8,70.4],[20,69.9],[35.6,69.35],[36,69.1],[40.9,64],[41.4,63.4]].map(([y,r])=>disc(y,r)),body));
 {/* box: side walls run in a hollow curve from 64 mm at the round part to 59 mm at the rear */
  const wall=(y,z)=>59+5.2*Math.max(0,(z+80.4)/50.4)**2.1-(y-1.3)*.075,zs=[-80.4,-79.6,-76,-70,-64,-58,-52,-46,-40,-34,-30];
  const lowR=y=>{const o=[];zs.slice(1).forEach(z=>o.push([wall(y,z),y,z]));for(let i=1;i<20;i++)o.push([wall(y,-30)*(1-i/10),y,-30]);[...zs].slice(1).reverse().forEach(z=>o.push([-wall(y,z),y,z]));for(let i=0;i<=20;i++)o.push([(wall(y,-80)-.8)*(-1+i/10),y,-80.4]);return o};
  root.add(skin([1.3,10,20,30,36].map(y=>lowR(y).reverse()),body));
  const upR=(y,e)=>{const o=[],zf=-30-(y-36)*.12;zs.slice(1).forEach(z=>o.push([wall(y,z)-e,y,Math.min(zf,z)]));const a=Math.acos(-zf/63.9);for(let i=0;i<=24;i++){const t=PI-a+2*a*i/24;o.push([63.9*Math.sin(t),y,63.9*Math.cos(t)])}[...zs].slice(1).reverse().forEach(z=>o.push([-wall(y,z)+e,y,Math.min(zf,z)]));for(let i=0;i<=20;i++)o.push([(wall(y,-80)-.8-e)*(-1+i/10),y,-80.4+e*.7]);return o};
  root.add(skin([[36,0],[42,0],[47,0],[50.6,0],[51.1,.25],[51.3,.8]].map(([y,e])=>upR(y,e).reverse()),body));
  /* raised edge round the connector panel */
  const s=new T.Shape([[-58.2,1.4],[58.2,1.4],[55.6,50.6],[-55.6,50.6]].map(([x,y])=>new T.Vector2(x*U,y*U))),h=new T.Path([[-55.3,3],[-53,47.4],[53,47.4],[55.3,3]].map(([x,y])=>new T.Vector2(x*U,y*U)));s.holes.push(h);
  const g=new T.ExtrudeGeometry(s,{depth:.7*U,bevelEnabled:true,bevelSize:.25*U,bevelThickness:.25*U,bevelSegments:2});R(k.mesh(g,body),0,0,80.35)}

 /* front window, bent round the base */
 const rad=y=>70.75-(y-1.3)*.04;
 const bend=(half,off,m,t0,t1,yc)=>{const pos=[],idx=[],n=80,q=8;for(let i=0;i<=n;i++){const v=2*i/n-1,w=Math.abs(v),a=Math.sign(v)*(w<.4?w/.4*t0:t0+(t1-t0)*Math.sin((w-.4)/.6*PI/2)),e=Math.max(0,(Math.abs(a)-t0)/(t1-t0)),h=half*Math.sqrt(Math.max(0,1-e*e));for(let j=0;j<=q;j++){const y=yc-h+2*h*j/q,r=rad(y)+off;pos.push(r*Math.sin(a),y,r*Math.cos(a))}}
  for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j,b=a+q+1;idx.push(a,b,a+1,b,b+1,a+1)}return geo(pos,idx,m)};
 root.add(bend(9.55,.22,line,40*PI/180,51.2*PI/180,18.9));root.add(bend(9.3,.32,M('#050606',.2,.5),40*PI/180,50.9*PI/180,18.9));
 const onArc=(o,a,y,d=.4)=>{const r=rad(y)+d;o.rotation.y=a;put(root,o,r*Math.sin(a),y,r*Math.cos(a));return o};
 {const lamp=(c,x,i)=>{const g=new T.Group;g.add(cyl(1.55,.35,k.mat(c,{emissive:c,emissiveIntensity:.8})));g.add(ring(1.9,1.5,.4,M('#3a3e41')));onArc(g,Math.asin(x/70),18.9);P(i,g,{zoom:6})};lamp('#1d5b2c',-7.7,'standby');lamp('#5d86e8',7.5,'power');
  onArc(txt('STANDBY',1.75,{color:'#c9cecf'}),Math.asin(-7.7/70),14.2);onArc(txt('POWER',1.75,{color:'#c9cecf'}),Math.asin(7.5/70),14.2);
  const c=white?'#8b9090':'#b4b9ba';let a=big?60:64;if(big){onArc(txt('4K',3.3,{color:c}),a*PI/180,18.9,.2);a+=9}onArc(txt('SRT',3,{color:c}),a*PI/180,18.9,.2);if(ndi)onArc(txt('NDI|HX',2.6,{color:c}),(a+10.5)*PI/180,18.9,.2)}

 const wire=(p,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),false,'centripetal'),p.length*6,r,6),m);
 /* ---------- yoke: turns with pan ---------- */
 const pan=k.group(root,0,0,0),CY=129;
 {const g=new T.Group;pan.add(g);
  const tab=(p,y)=>{for(let i=0;i<p.length-1;i++)if(y<=p[i+1][0]){const t=Math.max(0,(y-p[i][0])/(p[i+1][0]-p[i][0]));return p[i][1]+(p[i+1][1]-p[i][1])*t}return p.at(-1)[1]};
  const ZP=[[41.4,60.9],[43,60.2],[47,55.8],[51,51.5],[55,47.2],[58.5,43.9],[62.8,40.7],[66,38.9],[70,37.2],[75,35.9],[82,35.3],[102,34.2],[122,33.4],[129,33.25]];
  const Zw=y=>y<CY?tab(ZP,y):Math.sqrt(Math.max(.04,33.25**2-(y-CY)**2)),X=()=>61.2;
  const inn=y=>y<79?22.9+Math.sqrt(Math.max(0,196-(79-y)**2)):36.9+1.3*(y-79)/83;
  /* cross-section: circle clipped at +-z, corners eased */
  const sect=(y)=>{const r=X(y),z=Math.min(Zw(y),r-.01),a=Math.asin(Math.min(1,z/r));return {r,z,a}};
  const k0=(i,b)=>Math.max(-b,Math.min(b,(i/22-1)*1.54));   /* fixed columns, cut off at the edge */
  const ez=(p,c,q)=>[1,2,3,4,5].map(i=>{const t=i/6,u=1-t;return [0,1,2].map(d=>u*u*p[d]+2*u*t*c[d]+t*t*q[d])});
  const full=y=>{const {r,z,a}=sect(y),o=[],f=Math.min(3.5,r*Math.cos(a)*.45),b=a-Math.min(3.5/r,a*.2),at=t=>[r*Math.cos(t),y,r*Math.sin(t)];
   for(const q of [0,1]){const w=q?-1:1,add=[];for(let i=0;i<=44;i++)add.push(at(k0(i,b)));add.push(...ez(at(b),at(a),[r*Math.cos(a)-f,y,z]));const x0=r*Math.cos(a)-f;for(let i=0;i<=8;i++)add.push([x0*(1-i/4),y,z]);add.pop();add.push(...ez([-x0,y,z],at(PI-a),at(PI-b)));o.push(...add.map(p=>[w*p[0],y,w*p[2]]))}return o.reverse()};
  const lv=[];for(let y=41.6;y<65;y+=1)lv.push(y);lv.push(65);g.add(skin(lv.map(full),body));
  const arm=(y,s)=>{const {r,z,a}=sect(y),q=inn(y),o=[],e=2.2,f=2.5,b=a-Math.min(2.5/r,a*.2),at=t=>[Math.max(r*Math.cos(t),q+e+f+.3),y,r*Math.sin(t)];for(let i=0;i<=44;i++)o.push(at(k0(i,b)));const c=at(a),m=[c[0]-f,y,z];o.push(...ez(at(b),c,m),m,[q+e,y,z],...ez([q+e,y,z],[q,y,z],[q,y,z-e]),[q,y,z-e],[q,y,-z+e],...ez([q,y,-z+e],[q,y,-z],[q+e,y,-z]),[q+e,y,-z],[m[0],y,-z],...ez([m[0],y,-z],[c[0],y,-z],at(-b)));return s>0?o.reverse():o.map(p=>[-p[0],p[1],p[2]])};
  const la=[65,65.6,66.6,68,70,73,76,79,84,90,100,112,122,129,135,141,146,150,153.5,156.5,159,160.7,161.7,162.2];for(const s of [-1,1])g.add(skin(la.map(y=>arm(y,s)),body));
  /* round end caps of the tilt axis and the seam between the trim and the arm */
  for(const s of [-1,1]){const e=new T.Group,q=k.mesh(new T.BufferGeometry,body);
   {const p=[[33.25,-15.6],[33.25,-.02],[33.25,0],[31.05,2.2],[31.05,2.2],[30.9,2.2],[30.9,2.2],[30.8,1.9],[30.8,1.9],[30.6,1.9],[30.6,1.9],[30.4,2.25],[30.4,2.25],[0,2.25]];const L=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*U,z*U)),96);L.rotateX(PI/2);q.geometry=L}q.material=q.material.clone();q.material.side=T.DoubleSide;e.add(q);e.rotation.y=s*PI/2;put(g,e,s*61.75,CY,0)}
  const sl=[[45.8,CY],[45.8,115],[45.8,100],[45.8,88],[45.7,78],[45,71],[43.4,64.5],[40.6,59.8],[36,56],[30,52.6],[22,49.6],[13,47.6],[0,46.8]],seam=[...sl.map(([x,y])=>[-x,y]),...sl.slice(0,-1).reverse()];
  for(const w of [1,-1])g.add(wire(seam.map(([x,y])=>[x*U,y*U,w*(Math.min(Zw(y),Math.sqrt(61.2**2-x*x))+.02)*U]),.22*U,line));
  for(const s of [-1,1])g.add(wire(Array.from({length:25},(_,i)=>{const t=i/24*PI;return [s*45.8*U,(CY+33.3*Math.sin(t))*U,33.3*Math.cos(t)*U]}),.22*U,line));
  P('yoke',g,{at:[0,54*U,48*U],n:[0,0,1],zoom:11})}

 /* ---------- head: turns with tilt ---------- */
 const tilt=k.group(pan,0,CY*U,0),H=new T.Group;tilt.add(H);
 const lathe=(p,m,ds)=>{const pos=[],idx=[],n=96;for(let i=0;i<p.length;i++)for(let j=0;j<n;j++){const t=j/n*2*PI;pos.push(p[i][0]*Math.cos(t),p[i][0]*Math.sin(t),p[i][1])}for(let i=0;i<p.length-1;i++)for(let j=0;j<n;j++){const q=(j+1)%n,a=i*n,b=a+n;idx.push(a+j,b+j,a+q,a+q,b+j,b+q)}const g=geo(pos,idx,m);if(ds){g.material=g.material.clone();g.material.side=T.DoubleSide}return g};
 const glass=(r,z,h)=>{const R0=(r*r+h*h)/(2*h),sp=new T.SphereGeometry(R0*U,64,24,0,2*PI,0,Math.asin(r/R0));sp.rotateX(PI/2);const g=new T.Group;put(g,k.mesh(sp,k.mat(big?'#1a1012':'#101a14',{roughness:.04,metalness:.35,envMapIntensity:1.5})),0,0,z-R0+h);return g};
 const face=M('#0b0c0d',.4,.7),hd=new T.Group,ln=new T.Group;H.add(hd,ln);
 if(big){
  hd.add(lathe([[35.35,61.1],[35.35,-5],[35.1,-22],[34.3,-38],[33,-52.4],[30.3,-54.1],[29.6,-54.1]],body));
  /* rear dome, outline from the side view on page 48. Its slots are left out: no official picture shows them from behind. */
  hd.add(lathe([...Array.from({length:13},(_,i)=>{const r=29.6*Math.cos(i/12*PI/2);return [r,-54.1-7*Math.sin(i/12*PI/2)]})],body));
  ln.add(lathe([[29.1,46],[29.3,54],[30.2,58.6],[32.6,60.6],[32.7,61.1],[35.05,61.1],[35.35,60.8]],white?face:M('#1b1d1f',.35,.8),1));put(ln,glass(29.1,45.5,9),0,0,0);put(ln,ring(15,14.3,.3,M('#3a2024',.3)),0,0,53);
  const t=new T.Group;t.add(rbox(5,1.3,.5,.6,k.mat('#b02a10',{roughness:.5,envMapIntensity:.3}),.1));put(ln,t,0,33.9,61);P('tally',t,{zoom:5})
 }else{
  hd.add(lathe([[32.3,49.3],[34.4,49.3],[34.5,48.9],[34.6,-40],[34.95,-40.05],[34.9,-49],[34.4,-49.6],[19.4,-58.2],[18.6,-58.4],[14.8,-58.4],[14.7,-58],[14.5,-58.4],[0,-58.4]],body));
  for(const s of [-1,1]){const r=rbox(48,30.8,1,2.5,M(white?'#8f9191':'#0b0c0d',.7,.3),.1);r.rotation.y=s*PI/2;put(hd,r,s*33.9,0,-16)}
  const pr=[[32.3,49.3],[32.3,47.6],[26.2,47],[26,45.6],[23.7,45.2],[23.5,43.6],[21.4,43.2],[21.2,41],[19.3,40.6],[19.1,38],[18.6,37.6],[18.4,34]];ln.add(lathe(pr,face,1));put(ln,glass(18.6,33.8,5.5),0,0,0);put(ln,ring(9,8.5,.3,M('#24402c',.3)),0,0,38.3);
  const hole=new T.CylinderGeometry(1*U,1*U,.3*U,12);const rows=[20.6,23.4,26.3,29.5],im=new T.InstancedMesh(hole,blk,144),d=new T.Object3D;let c=0;const nz=new T.Vector3;rows.forEach((r,i)=>{for(let j=0;j<36;j++){const a=(j+(i%2)/2)*PI/18,z=-58.2+(r-19.4)*8.6/15;d.position.set(r*Math.cos(a)*U,r*Math.sin(a)*U,z*U);nz.set(Math.cos(a)*.497,Math.sin(a)*.497,-.867);d.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),nz);d.updateMatrix();im.setMatrixAt(c++,d.matrix)}});hd.add(im)}
 for(const s of [-1,1]){const d=box(6,22,20,body);put(hd,d,s*34.2,0,0);const c=cyl(9,4,body);c.rotation.y=s*PI/2;put(hd,c,s*34,0,0)}
 P('head',hd,{at:[0,35*U,10*U],n:[0,.7,.4],zoom:10});P('lens',ln,{at:[0,-10*U,(big?60:48)*U],n:[0,0,1],zoom:9});
 k.screens.push(s=>{const q=s?.ptz;if(!q)return;pan.rotation.y=-q.pan*PI/180;tilt.rotation.x=-q.tilt*PI/180});

 /* ---------- connectors, seen from behind (page 16) ---------- */
 {const z=80.45,at=(i,g,x,y,o={})=>{R(g,x,y,z);P(i,g,{zoom:5.5,...o})},pc=white?'#5d6364':'#c3c8c9',lb=(s,x,y,h=1.9)=>R(txt(s,h,{color:pc}),x,y,z+.12);let g;
  const shell=(pts,d,m)=>k.plate(pts.map(([x,y])=>[x*U,y*U]),d*U,m,.1*U);
  const jk=()=>{const g=new T.Group;g.add(ring(3.1,2.1,.9,met));g.add(cyl(2.1,.2,blk));return g};
  at('linein',jk(),-47.8,34.3);at('lineout',jk(),-36.4,34.3);lb('LINE IN',-47.8,28);lb('LINE OUT',-36,28);
  g=new T.Group;g.add(rbox(9.3,9.3,1,.4,M('#16181a'),.1));put(g,cyl(2.6,.5,M('#e6e8e6')),0,0,1);put(g,k.plate([[-.35*U,1.7*U],[.35*U,1.7*U],[.35*U,-.5*U],[1.1*U,-.5*U],[0,-1.8*U],[-1.1*U,-.5*U],[-.35*U,-.5*U]],.15*U,blk,.01*U),0,0,1.5);at('system',g,-1,36.9);lb('SYSTEM',-1,30);lb('SELECT',-1,27.2);
  g=new T.Group;g.add(rbox(9.4,7.4,1.2,.3,M('#2c7a45'),.1));for(const s of [-1,1]){put(g,box(3.7,5.8,.3,blk),s*2.2,0,1.05);put(g,cyl(.8,.3,met),s*2.2,-.5,1.3)}at('rs485',g,10.3,35.6);lb('+',8.2,30.4,1.6);lb('-',12.4,30.4,1.6);lb('RS485',10.3,26.4);
  const din=()=>{const g=new T.Group;g.add(rbox(14.2,13.4,.7,.3,M('#17191b'),.1));put(g,ring(5.2,4.6,1.1,met),0,0,.7);put(g,cyl(4.6,.4,blk),0,0,.7);const pin=(x,y)=>put(g,cyl(.45,.4,gold,{seg:10}),x,y,1.1);for(const [x,y] of [[-2,1.9],[0,1.9],[2,1.9],[-2.6,-.1],[.2,-.1],[2.6,-.1],[-1,-2.2],[1,-2.2]])pin(x,y);put(g,box(1.5,1.3,.4,M('#2a2d30')),0,3.8,1.1);return g};
  at('rs232in',din(),24.5,38.2);at('rs232out',din(),41.4,38.2);lb('IN',24.5,28);lb('RS232',32.9,28);lb('OUT',41.4,28);
  g=new T.Group;g.add(ring(4.3,3.3,.9,M('#17191b')));g.add(cyl(3.3,.2,blk));g.add(cyl(1,.9,met));at('dc',g,-49.1,15.8);lb('DC 12V',-49.1,5.7);
  g=new T.Group;g.add(rbox(16.8,13.4,.8,.3,met,.1));put(g,box(14,8.6,.4,blk),0,-1.2,.75);put(g,box(6,2.4,.4,blk),0,4,.75);for(let i=0;i<8;i++)put(g,box(.5,3,.3,gold),-3.6+i*1.03,-3.8,1);for(const [x,c] of [[-5.2,'#4fae52'],[5.2,'#d9a53a']])put(g,box(3,2,.5,k.mat(c)),x,4.9,.8);at('lan',g,-34,15.8);lb('LAN',-34,5.7);
  g=new T.Group;g.add(shell(rr2(7.3,3.8,0).map(p=>[p[1],p[0]]),.9,met));put(g,shell([[-2.7,-6.4],[2.7,-6.4],[2.7,6.4],[-2.7,6.4]],.3,blk),0,0,.8);put(g,box(2,11.4,.7,M('#e8e8e4')),-1.2,0,1);for(const y of [-3.6,-1.2,1.2,3.6])put(g,box(.3,1.1,.7,gold),0,y,1.05);at('usb2',g,-18.5,16.4);lb('USB2.0',-18.5,5.7);
  g=new T.Group;g.add(rbox(12.2,13,.8,.3,met,.1));put(g,shell([[-4,-5],[4,-5],[4,2.2],[2.7,3.4],[2.7,5.2],[-2.7,5.2],[-2.7,3.4],[-4,2.2]],.3,blk),0,0,.75);put(g,box(5,2,.6,k.mat('#2f63b8')),0,-1.6,1);put(g,box(3,1.3,.6,k.mat('#2f63b8')),0,3.9,1);if(!big){at('usb3',g,-5,16.4);lb('USB3.0',-5,5.7)}
  g=new T.Group;g.add(cyl(6.8,.8,met,{seg:48}));put(g,cyl(5.4,5.2,met,{seg:48}),0,0,.8);put(g,cyl(4.75,12,met,{seg:40}),0,0,6);put(g,cyl(3.9,.4,blk),0,0,17.7);put(g,cyl(1.6,.6,k.mat('#ece9e0')),0,0,17.8);put(g,cyl(.6,.8,gold),0,0,17.9);for(const s of [-1,1]){const p=cyl(1,1.2,met);p.rotation.x=-s*PI/2;put(g,p,0,s*4.6,13.9)}at('sdi',g,13.7,16);lb('3G-SDI',13.7,5.7);
  g=new T.Group;{const o=[[-7.7,3.2],[7.7,3.2],[7.7,-.4],[5.4,-3.2],[-5.4,-3.2],[-7.7,-.4]];g.add(shell(o,.9,met));put(g,shell(o.map(([x,y])=>[x*.9,y*.8]),.3,blk),0,0,.85);put(g,box(10.6,1.3,.5,M('#26282a')),0,.3,1.1);for(let i=0;i<10;i++)put(g,box(.45,.3,.5,gold),-4.5+i,1.1,1.15)}at('hdmi',g,33.2,12.7);lb('HDMI',33.2,5.7);
  g=new T.Group;g.add(cyl(2.6,.6,met));put(g,ring(1.5,1.2,.1,blk),0,0,.6);put(g,box(2.4,.4,.1,blk),0,0,.6);R(g,33.2,20.7,z);
  g=new T.Group;g.add(cyl(1.2,.25,blk));g.add(ring(1.6,1.2,.25,line));at('restore',g,48.7,13.2);lb('RESTORE',47.5,5.7)}
 function rr2(a,b,z){const o=[];for(const [c,t0] of [[a-b,-PI/2],[-(a-b),PI/2]])for(let i=0;i<=10;i++){const t=t0+i/10*PI;o.push([c+b*Math.cos(t),b*Math.sin(t),z])}return o}

 /* ---------- underside: holes placed from the slanted drawing on page 22 ---------- */
 for(const s of [-1,1])for(const z of [35.8,-45.8]){const f=cyl(7.5,1.3,M('#0c0d0e',.9,.3));UN(f,s*47,-1.3,z);P('feet',f,{zoom:10})}
 for(const [x,z] of [[-43.5,-28.7],[43.5,-28.7],[0,42.4]]){const h=new T.Group;h.add(ring(2.6,1.5,.3,line));h.add(cyl(1.5,.15,blk));UN(h,x,-1.25,z);P('m3',h,{zoom:8})}
 {const t=new T.Group;t.add(ring(5.6,3.2,.35,met));t.add(cyl(3.2,.2,blk));UN(t,0,-1.25,-5.3);P('tripod',t,{zoom:8});for(const [x,z,r] of [[0,8.5,2],[-43,-65,1.2],[0,-65,1.2],[43,-65,1.2]])UN(cyl(r,.25,blk),x,-1.25,z)}

 /* ---------- infrared remote control, standing next to the camera ---------- */
 const rem=k.group(root,0,0,0);rem.position.set(118*U,0,20*U);k.extra('remote',rem);
 {const cs=M('#1b1d20',.5),kb=M('#d9dcdc',.6),ink='#15181a',W='#e9eceb',r2=(hw,hh,r,z)=>{const o=[];for(const [cx,cy,a0] of [[hw-r,hh-r,0],[-hw+r,hh-r,PI/2],[-hw+r,-hh+r,PI],[hw-r,-hh+r,3*PI/2]])for(let i=0;i<=6;i++){const t=a0+i/6*PI/2;o.push([cx+r*Math.cos(t),84.05+cy+r*Math.sin(t),z])}return o};
  const c=new T.Group;rem.add(c);c.add(skin([r2(20,81,2.5,-20.8),r2(22.6,83.6,3,-16),r2(23,84.05,3,-6),r2(23,84.05,3,-1.2),r2(22.2,83.2,2.6,0)],cs));P('remote',c,{at:[0,8*U,0],zoom:9});
  const px=p=>(p-424.5)/3.15,py=p=>84.05+(270.5-p)/3.15;    /* drawing on page 18, picture pixels to mm */
  const K=(i,s,x,y,w,h,o={})=>{const g=new T.Group;g.add(rbox(w,h,1.6,o.r??.9,o.m||kb,.25));if(s)put(g,txt(s,o.h||2.6,{color:o.c||ink}),0,0,1.95);put(rem,g,px(x),py(y),0);P(i,g,{press:1,zoom:5.5});return g},lab=(s,x,y,h=1.7)=>{const t=txt(s,h,{color:W});put(rem,t,px(x),py(y),.15);return t};
  {const g=K('r-standby','',385,34,10,4.6);put(g,ring(1.25,.95,.1,ink),0,-.1,1.9);put(g,box(.35,1.3,.12,ink),0,.95,1.95)}{const l=cyl(.9,.4,k.mat('#5a1512'));put(rem,l,px(467),py(34),0)}
  lab('CAMERA SELECT',424,51,1.5);[380,409,438,467].forEach((x,i)=>K('r-select',String(i+1),x,63,7,3.4,{h:2}));
  lab('STD',385,76,1.4);lab('REV',423,76,1.4);[[1,385,89],[2,423,89],[3,462,89],[4,385,112],[5,423,112],[6,462,112],[7,385,135],[8,423,135],[9,462,135],[0,423,160]].forEach(([n,x,y])=>K('r-number',String(n),x,y,10,5.2,{h:3.4}));
  K('r-star','*',385,160,10,5.2,{h:4.4});K('r-hash','#',462,160,10,5.2,{h:3.4});
  ['F1','F2','F3','F4'].forEach((s,i)=>K('r-f',s,380+i*29.3,184,7,4.4,{h:2.4}));{const g=new T.Group;put(g,k.plate([[-1*U,-.8*U],[-1*U,.8*U],[.3*U,0]],.1*U,W,.01*U),0,0,0);for(const x of [.7,1.4])put(g,box(.35,1.6,.1,W),x,0,0);put(rem,g,px(468),py(203),.1)}
  /* the cross and the four corner keys */
  {const poly=(i,p,s,x,y,h)=>{const g=new T.Group;g.add(k.plate(p.map(([a,b])=>[(px(a)-px(x))*U,(py(b)-py(y))*U]),1.6*U,kb,.2*U));if(s)put(g,txt(s,h,{color:ink}),0,0,1.95);put(rem,g,px(x),py(y),0);P(i,g,{press:1,zoom:5.5})};
   poly('r-pan',[[404,257],[444,257],[466,238],[448,219],[400,219],[382,238]],'▲',424,240,3);poly('r-pan',[[404,296],[444,296],[464,315],[448,332],[400,332],[384,315]],'▼',424,313,3);
   poly('r-pan',[[406,260],[406,293],[386,312],[367,293],[367,259],[381,240]],'◀',387,276,3);poly('r-pan',[[442,260],[442,293],[462,312],[481,293],[481,259],[467,240]],'▶',461,276,3);
   poly('r-home',[[411,263],[437,263],[437,290],[411,290]],'HOME',424,276,2);
   poly('r-preset',[[369,221],[397,221],[370,250]],'',378,230,2);poly('r-reset',[[479,221],[451,221],[478,250]],'',470,230,2);poly('r-return',[[369,331],[395,331],[370,305]],'',378,323,2);poly('r-menu',[[479,331],[453,331],[478,305]],'',470,323,2);
   const l=(s,x,y,h=1.6)=>put(rem,txt(s,h,{color:ink}),px(x),py(y),1.95);l('PRESET',384,226,1.3);l('RESET',465,226,1.3);l('↩',377,324,2.4);l('MENU',467,326,1.3)}
  lab('SLOW',383,360);lab('ZOOM',424,360);lab('FAST',464,360);for(const x of [385,462]){const g=K('r-zoom','',x,393,10,17);put(g,txt('+',4.4,{color:ink}),0,5.2,1.95);put(g,txt('−',4.4,{color:ink}),0,-5.4,1.95);put(g,ring(1.1,.75,.1,ink),.2,.3,1.9);const b=box(.4,1.4,.1,ink);b.rotation.z=-.8;put(g,b,-1,-1,1.95)}
  lab('L/R SET',380,432,1.6);lab('BACKLIGHT',424,432,1.6);lab('P/T RST',467,432,1.6);K('r-lr','',381,443,7,4.4);K('r-back','',424,443,16.4,4.4);K('r-ptrst','',467,443,7,4.4);
  ['AUTO','FAR','NEAR','MANUAL'].forEach((s,i)=>K('r-focus',s,380+i*29.3,465,7,4.4,{h:i==3?1.25:1.7}));lab('FOCUS',424,478,1.7)}
}
