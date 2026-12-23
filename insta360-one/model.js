/* Insta360 ONE (2017), 3D model. Scale: 0.1 unit per mm. Size as published: 96 x 36.5 x 25 mm (without the lenses).
   Positions are measured in the drawings of all sides on page 4 of the Quickstart Guide, the connector also on page 5 and the back on page 8.
   All numbers are millimetres. +z is the side with the indicator light, y=0 is the end with the tripod thread. */
const IO={door:{open:'Fold out the Lightning connector',close:'Fold in the Lightning connector',set(){}}};
IO.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.15,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const noise=canvas(256,256,(g,w,h)=>{const d=g.createImageData(w,h);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=110+s%70;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});
 const BODY=mk('#0d0e10',{roughness:.42,metalness:.1}),FACE=mk('#0a0b0d',{roughness:.3,metalness:.1}),INNER=mk('#0b0c0d',{roughness:.85}),RUB=mk('#121315',{roughness:.8,metalness:0}),SEAM='#050506',PIN=k.mat('#c9b27a',{metalness:.9,roughness:.3}),STEEL=mk('#8f9296',{metalness:.85,roughness:.35}),INK='#6d7075';
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(24,pts.length*2,Math.min(700,Math.round(pts.reduce((s,p,i)=>i?s+Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1],p[2]-pts[i-1][2]):0,0)/.5))),r,5,!!closed),m);
 const rr=(w,h,r,x=0,y=0,n=10)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const shape=(p,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));return s};
 /* solid between z=z1 (front) and z=z0 (back) with a small rounded edge */
 const ext=(p,z0,z1,b,m,holes,seg=3)=>{const g=new T.ExtrudeGeometry(shape(p,holes),{depth:z1-z0-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:24});g.translate(0,0,z0+b);return k.mesh(g,m)};
 const flat=(p,m,z=0,holes)=>{const g=k.mesh(new T.ShapeGeometry(shape(p,holes),24),m);g.position.z=z;return g};
 const side=(g,rx,ry,x,y,z)=>{const f=new T.Group;f.position.set(x,y,z);f.rotation.set(rx,ry,0);g.add(f);return f};
 const lathe=(p,m,n=96)=>{const e=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);e.rotateX(PI/2);return k.mesh(e,m)};
 const ring=(p,z,m,r=.09)=>line(p.filter((q,i,a)=>!i||Math.hypot(q[0]-a[i-1][0],q[1]-a[i-1][1])>.02).map(q=>[q[0],q[1],z]),r,m,1);

 const R=18.25,YB=17.6,YT=77.75,ZF=12.5,rz=z=>Math.sqrt(R*R-z*z),pit=k.mat('#030304',{roughness:1,metalness:0,envMapIntensity:0}),cam=new T.Group;root.add(cam);
 /* the band around the camera: a rounded outline, cut flat in front, at the back and below. a runs from the bottom, up the right side, over the top and down the left side */
 const NS=180,NC=72,path=z=>{const r=rz(z),o=[];for(let i=0;i<=NC;i++){const a=-PI/2+i*PI/2/NC;o.push([r*Math.cos(a),YB+r*Math.sin(a)])}for(let i=1;i<NS;i++)o.push([r,YB+(YT-YB)*i/NS]);for(let i=0;i<=2*NC;i++){const a=i*PI/2/NC;o.push([r*Math.cos(a),YT+r*Math.sin(a)])}for(let i=1;i<NS;i++)o.push([-r,YT-(YT-YB)*i/NS]);for(let i=0;i<=NC;i++){const a=PI+i*PI/2/NC;o.push([r*Math.cos(a),YB+r*Math.sin(a)])}return o.map(p=>[p[0],Math.max(0,p[1]),z])};
 const cs=(u,t,r0,r1)=>Math.abs(u)<r0&&t;                                  /* helper for the openings */
 const slot=(y,z)=>Math.abs(z)<4&&y>22.2&&(y<59.3||Math.hypot(y-59.3,z)<4),press=(y,z)=>Math.abs(z)<5.1&&y>22.2&&(y<28.2||Math.hypot(y-28.2,z)<5.1);
 {const NZ=100,rows=[...Array(NZ+1)].map((_,i)=>path(-ZF+2*ZF*i/NZ)),n=rows[0].length,idx=[];for(let i=0;i<NZ;i++)for(let j=0;j<n-1;j++){const p=rows[i][j],q=rows[i+1][j+1],x=(p[0]+q[0])/2,y=(p[1]+q[1])/2,z=(p[2]+q[2])/2;if(x<-12&&slot(y,z)||x>12&&press(y,z)||y<1&&Math.hypot(x,z)<4.1)continue;const a=i*n+j;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}
  cam.add(surf(rows.flat(),idx,BODY))}
 /* flat faces */
 const cap=(r,y0,y1,n=40)=>{const o=[];for(let i=0;i<=n;i++){const a=i*PI/n;o.push([r*Math.cos(a),y1+r*Math.sin(a)])}for(let i=0;i<=n;i++){const a=PI+i*PI/n;o.push([r*Math.cos(a),y0+r*Math.sin(a)])}return o};
 const F=new T.Group,B=new T.Group;F.position.z=ZF;B.position.z=-ZF;B.rotation.y=PI;cam.add(F,B);
 for(const g of [F,B]){g.add(flat(cap(rz(ZF)+.01,YB,YT),BODY),flat(cap(12.6,20.2,YT),FACE,.05),ring(cap(12.6,20.2,YT),.06,SEAM,.08));
  const pl=ext(cap(12.55,66,YT),0,1.05,.35,FACE);g.add(pl)}
 const lens=(g,y,id)=>{const l=new T.Group;l.add(lathe([[9.5,0],[9.5,1.1],[9.25,1.65],[8.9,2],[8.3,2.1],[7.75,2.05]],mk('#17181a',{roughness:.35,metalness:.5}),96),lathe([[8.3,2.12],[8.05,2.16],[7.85,2.08]],mk('#3a3c40',{metalness:.8,roughness:.3}),96));
  const Rg=(7.75*7.75+2.25*2.25)/(2*2.25),dome=(r0,h,m)=>{const q=(r0*r0+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const r=r0*i/24;p.push([r,h-q+Math.sqrt(q*q-r*r)])}return lathe(p.reverse(),m,96)};
  const gl=dome(7.75,2.25,new T.MeshPhysicalMaterial({color:'#04060c',roughness:.04,metalness:0,transparent:true,opacity:.2,clearcoat:1,envMapIntensity:.7,side:T.DoubleSide,depthWrite:false}));gl.position.z=2.08;gl.renderOrder=3;gl.castShadow=false;
  l.add(k.mesh(new T.CircleGeometry(7.8,64),mk('#050608',{roughness:.5})).translateZ(.6));[[7.4,1.75,'#050506'],[6.1,1.95,'#040405'],[4.7,2.3,'#060709'],[3.4,2.7,'#030304']].forEach(([r,z,c])=>{l.add(lathe([[r,.6],[r,z],[r-.55,z-.25],[r-.9,.7]],mk(c,{roughness:.55,metalness:0,envMapIntensity:.5}),72))});const inn=dome(2.7,1,mk('#1b2140',{roughness:.08,metalness:.3,envMapIntensity:1}));inn.position.z=1.9;l.add(inn,gl);put(g,l,0,y,1.05);k.part(id,l,{zoom:7,at:[0,0,3]})};
 lens(F,78.9,'lens-front');lens(B,65.5,'lens-back');
 {const l=new T.Group;put(l,k.mesh(new T.CylinderGeometry(.42,.42,.12,20).rotateX(PI/2),k.mat('#1f9d45',{emissive:'#0f7a30',emissiveIntensity:.5})),0,0,.03);put(l,k.ring(.62,.45,.05,SEAM),0,0,.03);put(F,l,0,57.2,1.06);k.part('indicator-light',l,{zoom:4.5})}
 {const s=k.text('Insta360',{h:2.6,color:'#8d9095'});put(F,s,0,19.6,.12);const t=k.text('Insta360 ONE',{h:3,color:'#8d9095'});t.rotation.z=PI/2;put(B,t,0,31,.12)}
 /* seams across the band */
 for(const y of [22,76.4])for(const q of [-1,1])cam.add(line([...Array(41)].map((_,i)=>{const z=-ZF+ZF*i/20;return [q*(rz(z)+.02),y,z]}),.07));
 /* side frames: +x points out of the camera, seen from outside x runs to the right */
 const L=new T.Group,Q=new T.Group;L.rotation.y=-PI/2;Q.rotation.y=PI/2;cam.add(L,Q);const zs=(x,e=0)=>rz(x)+e; /* in L: x=z of the camera, in Q: x=-z */
 const wall=(g,c,depth,m,rim=.45)=>{const o=c.map(([x,y])=>{return [x,y]}),mx=o.reduce((s,p)=>s+p[0],0)/o.length,my=o.reduce((s,p)=>s+p[1],0)/o.length,out=(p,i,e)=>{const a=o[(i+o.length-1)%o.length],b=o[(i+1)%o.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;return [p[0]+dy/d*e,p[1]-dx/d*e]};const R0=o.map((p,i)=>{const q=out(p,i,rim);return [...q,zs(q[0],.06)]}),R1=o.map(p=>[...p,zs(p[0],.06)]),R2=o.map(p=>[...p,depth]);g.add(grid([R0,R1,R2].map(r=>[...r,r[0]]),m));g.add(flat(o,m,depth))};
 /* slot with the connector and the switch */
 const SL=[];for(let i=0;i<=24;i++){const a=i*PI/24;SL.push([3.75*Math.cos(a),59.3+3.75*Math.sin(a)])}for(let y=57;y>24;y-=3)SL.push([-3.75,y]);SL.push([-3.75,22.45]);for(let x=-2.5;x<3.7;x+=1.25)SL.push([x,22.45]);SL.push([3.75,22.45]);for(let y=25;y<59;y+=3)SL.push([3.75,y]);
 wall(L,SL,12.6,INNER);
 {const arm=[];for(let i=0;i<=16;i++){const a=i*PI/16;arm.push([2.4*Math.cos(a),59.3+2.4*Math.sin(a)])}arm.push([-2.4,54],[2.4,54]);L.add(ext(arm,12.6,16.9,.3,RUB))}
 const lc=new T.Group,lt=new T.Group;put(L,lt,0,52,14.6);lt.add(lc);
 {const b=k.mesh(new T.CylinderGeometry(2.3,2.3,4.7,32),RUB);b.rotation.z=PI/2;lc.add(b);lc.add(put(new T.Group,ext(rr(5.2,10.3,1.2),2.6,5.2,.35,RUB),0,-2.8,0).parent||lc);
  const pl=new T.Group;pl.add(ext(rr(1.5,6.65,.7),0,6.7,.3,STEEL));for(const q of [-1,1]){const pd=side(pl,0,q*PI/2,q*.755,0,4.35);pd.add(flat(rr(3.1,5.6,.4),mk('#1a1b1d'),.005));for(let i=0;i<8;i++)put(pd,k.box(2.4,.38,.02,PIN),0,(i-3.5)*.62,.02)}put(lc,pl,0,-2.8,5.2);k.part('lightning-connector',lc,{zoom:6,at:[0,-2.8,8],n:[.6,.2,1]})}
 IO.door.set=v=>{const a=v;lt.rotation.x=(1-a)*PI/2;lt.position.z=14.6-(1-a)*.2;lt.position.y=52+(1-a)*.6};IO.door.set(0);
 {const s=new T.Group;s.add(ext([[-3.6,24.9],[3.6,24.9],[3.6,37.7],[2.75,37.7],[2.15,35],[-2.15,35],[-2.75,37.7],[-3.6,37.7]],13.5,17.3,.25,RUB));for(let i=0;i<5;i++)put(s,k.box(5,.4,.5,'#0a0a0b'),0,28+i*1.15,17.35);L.add(s);k.part('slide-switch',s,{zoom:5,at:[0,30,17.5]})}
 {const u=new T.Group,O=[[-3.9,20.75],[3.9,20.75],[3.9,19.3],[2.9,18.05],[-2.9,18.05],[-3.9,19.3]].reverse();u.add(flat(O,pit,zs(3.9)+.36),ring(O.flatMap((p,i)=>{const q=O[(i+1)%6];return [0,.25,.5,.75].map(t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}),zs(3.9)+.36,STEEL,.13));put(u,k.box(4.6,.45,.05,PIN),0,19.7,zs(3.9)+.38);const wl=O.map(p=>[p[0]*1.05,19.4+(p[1]-19.4)*1.1]);u.add(grid([[...wl,wl[0]].map(p=>[...p,zs(p[0])-.2]),[...wl,wl[0]].map(p=>[...p,zs(3.9)+.35])],BODY));L.add(u);k.part('micro-usb',u,{zoom:4.5,at:[0,19.4,zs(0)]})}
 const hole=(g,y,id)=>{const o=new T.Group,z=y<YB?Math.sqrt(R*R-(YB-y)**2):y>YT?Math.sqrt(R*R-(y-YT)**2):R;o.add(k.mesh(new T.CircleGeometry(.62,24),pit),ring([...Array(28)].map((_,i)=>[.68*Math.cos(i*PI/14),.68*Math.sin(i*PI/14)]),.01,mk('#26282b'),.07));put(g,o,0,y,z+.05);k.part(id,o,{zoom:4})};
 hole(L,16.6,'reset');hole(Q,78.2,'microphone');hole(Q,19.6,'burning-hole');
 /* power button in its hollow */
 {const P=[];for(let i=0;i<=28;i++){const a=i*PI/28;P.push([4.85*Math.cos(a),28.2+4.85*Math.sin(a)])}P.push([-4.85,25.2],[-4.85,22.45]);for(let x=-3;x<4;x+=1.5)P.push([x,22.45]);P.push([4.85,22.45],[4.85,25.2]);wall(Q,P,16.4,mk('#0b0c0d',{roughness:.6}));
  const b=new T.Group;b.add(lathe([[4.55,-1],[4.55,.55],[4.3,.75],[3.2,.55],[1.6,.42],[0,.38]],mk('#1d1f22',{roughness:.35,metalness:.35}),64));put(Q,b,0,28.2,16.75);k.part('power-button',b,{zoom:5,press:1})}
 /* speaker on the top end */
 {const s=new T.Group;for(const z of [-1,1]){const g=flat(rr(4.4,1.1,.54,0,0,8),pit);g.rotation.x=-PI/2;put(s,g,0,0,z);const r=ring(rr(4.4,1.1,.54,0,0,8),0,mk('#26282b'),.06);r.rotation.x=-PI/2;put(s,r,0,.01,z)}put(cam,s,0,96.02,0);k.part('speaker',s,{zoom:5,n:[.2,1,.5],at:[0,0,0]})}
 /* bottom end: tripod thread and card slot */
 {const D=new T.Group;D.rotation.x=PI/2;cam.add(D); /* +z of D points down, +y of D is the front */
  const t=new T.Group;t.add(k.ring(5,3.55,.03,STEEL).translateZ(.03));for(let i=0;i<7;i++)t.add(lathe([[3.6,-i*.8-.02],[3.18,-i*.8-.3],[3.6,-i*.8-.58]],STEEL,48),lathe([[3.6,-i*.8-.58],[3.6,-i*.8-.82]],STEEL,48));t.add(k.mesh(new T.CircleGeometry(3.6,40),INNER).translateZ(-5.5),k.mesh(new T.CylinderGeometry(1.5,1.5,.6,24).rotateX(PI/2),STEEL).translateZ(-5.3));const x=k.mesh(new T.CircleGeometry(.8,6),pit);x.position.z=-4.97;t.add(x);D.add(t);k.part('tripod-thread',t,{zoom:5,at:[0,0,0]});
  const c=new T.Group,zb=y=>-Math.max(0,YB-0-Math.sqrt(R*R-y*y));const con=(ys,xw,e,m)=>c.add(grid(ys.map(y=>[...Array(25)].map((_,i)=>{const x=(i/12-1)*xw(y);return [x,y,-Math.max(0,YB-Math.sqrt(R*R-x*x-y*y))+e]})),m)),lin=(a,b,n=12)=>[...Array(n+1)].map((_,i)=>a+(b-a)*i/n),cr=(o,e,m,r)=>c.add(line(o.map(([x,y])=>[x,y,-Math.max(0,YB-Math.sqrt(R*R-x*x-y*y))+e]),r,m,1));
  con(lin(-8.4,-5.9),y=>5*Math.sqrt(Math.max(0,1-((y+5.9)/2.5)**2)),.05,mk('#050506'));con(lin(-4.15,-6.05),y=>5.3+.5*Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(y+5.1)-.45)/.5)**2)),.08,pit);cr(rr(11.6,1.9,.5,0,-5.1,8).flatMap((p,i,A)=>{const q=A[(i+1)%A.length],n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])));return [...Array(n)].map((_,j)=>[p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n])}),.09,mk('#2b2d30'),.09);D.add(c);k.part('card-slot',c,{zoom:4.5,at:[0,-5.1,.1]});
  const ic=[[-.75,-.9],[.75,-.9],[.75,.9],[-.35,.9],[-.75,.45]];cr(ic.flatMap((p,i)=>{const q=ic[(i+1)%5];return [0,.33,.66].map(t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t-10])}),.06,INK,.09);
  /* microSD card, half way in */
  const sd=new T.Group,O=[[-5.5,-5],[-5.5,10],[2.2,10],[2.2,8.5],[3.1,7.6],[4.2,7.6],[4.2,8.8],[5.5,8.8],[5.5,-5]].reverse(),cd=ext(O,-.5,.5,.12,mk('#24262a',{roughness:.5}));const pg=side(sd,0,0,0,0,.52);for(let i=0;i<8;i++)put(pg,k.box(.75,2.9,.02,PIN),-4.6+i*1.1,(i>5?6:7.6)-.2,0);sd.add(cd);const h=new T.Group;h.rotation.x=PI/2;h.add(sd);put(D,h,0,-5.1,0);sd.rotation.x=PI;sd.rotation.y=0;sd.position.z=-1;k.part('memory-card',h,{zoom:6,at:[0,0,-4],n:[0,0,1]});k.extra('memory-card',h)}
 /* protective case. Two places: over the lenses, or below the camera as a handle */
 const sleeve=()=>{const g=new T.Group,W=[[0,42.4,38],[17.5,42.4,38],[22,44.9,40],[72.5,44.9,40],[76.5,43.8,39],[88.4,43.8,39],[89,43,38.2]],sup=(w,d,y)=>{const o=[];for(let i=0;i<=96;i++){const a=i*PI/48,c=Math.cos(a),s=Math.sin(a),q=2/2.6;o.push([w/2*Math.sign(c)*Math.abs(c)**q,y,d/2*Math.sign(s)*Math.abs(s)**q])}return o};const m=mk('#08090a',{roughness:.85,metalness:0});g.add(grid([sup(.01,.01,0),...W.map(q=>sup(q[1],q[2],q[0])),sup(40.6,36.4,89),sup(40.6,36.4,3),sup(.01,.01,3)],m));return g};
 {const a=sleeve();a.rotation.z=PI;put(root,a,0,119.8,0);k.part('case-over',a,{zoom:16,at:[0,45,20]});k.extra('case-over',a);
  const b=sleeve(),n=k.text('Insta360',{h:4,color:'#c9cbd0'});put(b,n,0,62,20.1);put(root,b,0,-70,0);k.part('case-handle',b,{zoom:18,at:[0,45,20]});k.extra('case-handle',b)}
};
