/* 3D model of the JVC GY-DV300.
   Scale: 1 unit = 16 mm. Coordinates below are real millimetres: x from the front of the lens hood (0) to the rear (302);
   y up from the underside (0) to the top of the handle (159); z from the lens axis, positive on the side with the LCD monitor.
   Outline and controls are measured from the dimension drawing (manual page 109) and the part drawings on pages 12 to 21,
   colours from photographs. */
const U=1/16,OX=175,OY=72,CY=44.5;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),S1=k.mat('#4c4b49',{metalness:.55,roughness:.42,envMapIntensity:.85}),S2=k.mat('#363737',{metalness:.5,roughness:.48,envMapIntensity:.75}),PN=k.mat('#30383f',{metalness:.25,roughness:.5,envMapIntensity:.7}),BT=k.mat('#232625',{metalness:.05,roughness:.6}),VG=k.mat('#43474a',{metalness:.45,roughness:.42,envMapIntensity:.8}),m1=DK('#141619',.55),m2=DK('#101214',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.map(v=>v*U),3));if(idx)g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 /* smooth skin over closed rings of [x,y,z]; caps: 1 first, 2 last, 3 both. hard: ring numbers with a sharp edge */
 const skin=(rings,m,caps=0,hard=[])=>{const pos=[],idx=[],n=rings[0].length,rows=[];rings.forEach((r,i)=>{const add=()=>{rows.push(pos.length/3);r.forEach(p=>pos.push(...p))};add();if(hard.includes(i)){rows.push(-1);add()}});
  for(let i=0;i<rows.length-1;i++){const a=rows[i],b=rows[i+1];if(a<0||b<0)continue;for(let j=0;j<n;j++){const q=(j+1)%n;idx.push(a+j,b+j,a+q,a+q,b+j,b+q)}}
  const cap=r=>{const s=pos.length/3,c=[0,1,2].map(d=>r.reduce((t,p)=>t+p[d],0)/n);pos.push(...c);r.forEach(p=>pos.push(...p));for(let j=0;j<n;j++)idx.push(s,s+1+j,s+1+(j+1)%n)};if(caps&1)cap(rings[0]);if(caps&2)cap(rings.at(-1));return mesh(pos,idx,m)};
 /* superellipse ring: half width a (z), half height b (y), centre cy, cz, exponent e */
 const oval=(x,a,b,cy,cz,e,n=56,dx)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),s=Math.sin(t),z=Math.sign(c)*Math.abs(c)**(2/e),y=Math.sign(s)*Math.abs(s)**(2/e);return [x+(dx?dx(t,z,y):0),cy+b*y,cz+a*z]});
 const sect=(x,pts,f)=>pts.map(([z,y])=>f?f(x,y,z):[x,y,z]);
 const flat=(rings,m)=>{const pos=[],n=rings[0].length,q=(a,b,c)=>pos.push(...a,...b,...c);for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const [a,b,c,d]=[rings[i][j],rings[i][(j+1)%n],rings[i+1][j],rings[i+1][(j+1)%n]];q(a,c,b);q(b,c,d)}
  for(const r of [rings[0],rings.at(-1)]){const sp=d=>Math.max(...r.map(p=>p[d]))-Math.min(...r.map(p=>p[d])),fl=[0,1,2].sort((a,b)=>sp(a)-sp(b))[0],[c0,c1]=fl==1?[0,2]:[fl?0:2,1],sh=T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[c0],p[c1])),[]);sh.forEach(t=>q(r[t[0]],r[t[1]],r[t[2]]))}return crease(pos,m)};
 /* shared corners get a smooth normal unless the faces meet at more than 34 degrees */
 const crease=(pos,m)=>{const o=mesh(pos,null,m),g=o.geometry,N=g.attributes.normal,H={},key=i=>[0,1,2].map(d=>Math.round(pos[i*3+d]*20)).join(),F=[];for(let i=0;i<pos.length/3;i+=3){const v=[0,1,2].map(j=>new T.Vector3(...pos.slice((i+j)*3,(i+j)*3+3))),n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])),A=n.length();F.push(n);if(A>1e-6)for(let j=0;j<3;j++)(H[key(i+j)]??=[]).push(n)}
  for(let i=0;i<pos.length/3;i++){const f=F[Math.floor(i/3)];if(f.length()<1e-6)continue;const u=f.clone().normalize(),t=new T.Vector3;for(const n of H[key(i)]||[])if(n.clone().normalize().dot(u)>.83)t.add(n);t.normalize();N.setXYZ(i,t.x,t.y,t.z)}return o};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.5)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,top:o.top!=null?o.top*U:undefined}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>{const t=k.text(s,{h:h*(h<3?1.22:1)*U,...o});t.material.map.minFilter=T.LinearFilter;t.material.map.generateMipmaps=false;return t};
 const side=(pts,d,m,b=1)=>k.plate(pts.map(([x,y])=>[x*U,y*U]),d*U,m,b*U);  /* outline in side view, extruded along z */
 const FL=k.face(root,'left',0,0,0),FR=k.face(root,'right',0,0,0),FB=k.face(root,'rear',0,0,0),FF=k.face(root,'front',0,0,0),FT=k.face(root,'top',0,0,0),FU=k.face(root,'bottom',0,0,0);
 const L=(o,x,y,z)=>put(FL,o,x,y,z),R=(o,x,y,z)=>put(FR,o,-x,y,-z),B=(o,x,y,z)=>put(FB,o,-z,y,x),FN=(o,x,y,z)=>put(FF,o,z,y,-x),TP=(o,x,y,z)=>put(FT,o,x,-z,y),UN=(o,x,y,z)=>put(FU,o,x,z,-y);
 const P=(id,o,x={})=>k.part(id,o,x);
 /* rounded corners for an outline: each corner is cut back r mm, or half the shorter edge */
 const fillet=(p,r)=>p.flatMap((c,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],la=Math.hypot(a[0]-c[0],a[1]-c[1]),lb=Math.hypot(b[0]-c[0],b[1]-c[1]),d=Math.min(r,la/2.2,lb/2.2),A=c.map((v,j)=>v+(a[j]-v)*d/la),B=c.map((v,j)=>v+(b[j]-v)*d/lb);return [0,.2,.4,.6,.8,1].map(t=>c.map((v,j)=>(1-t)*(1-t)*A[j]+2*t*(1-t)*v+t*t*B[j]))});
 /* many small blocks in one mesh: [w,h,d,Matrix4] */
 const many=(l,m)=>{const pos=[],nor=[];for(const [w,h,d,M] of l){const g=new T.BoxGeometry(w*U,h*U,d*U).toNonIndexed();g.applyMatrix4(M);pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return k.mesh(g,m)};
 const around=(n,x,r,w,h,d,m,off=0)=>many(Array.from({length:n},(_,i)=>{const a=(i+off)/n*2*PI;return [w,h,d,new T.Matrix4().makeRotationX(a).multiply(new T.Matrix4().makeTranslation(x*U,r*U,0))]}),m);
 const lathe=(pr,m,cy=CY,cz=0)=>{const g=new T.LatheGeometry(pr.map(([x,r])=>new T.Vector2(r*U,x*U)),96);g.rotateZ(-PI/2);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return k.put(root,o,0,cy*U,cz*U)};
 const tag=(o)=>{root.add(o);return o};
 /* ring of an outline seen from above, stacked upwards: rows of [y or f(x), scale] */
 const stack=(plan,rows,m,cx,cz=0)=>{const n=plan.length,pos=[],q=(a,b,c)=>pos.push(...a,...b,...c),R0=rows.map(([y,s])=>plan.map(([x,z])=>{const X=cx+(x-cx)*s,Z=cz+(z-cz)*s;return [X,typeof y=='function'?y(X):y,Z]}));
  for(let i=0;i<R0.length-1;i++)for(let j=0;j<n;j++){const [a,b,c,d]=[R0[i][j],R0[i][(j+1)%n],R0[i+1][j],R0[i+1][(j+1)%n]];q(a,c,b);q(b,c,d)}
  for(const r of [R0[0],R0.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[2])),[]).forEach(t=>q(r[t[0]],r[t[1]],r[t[2]]));return mesh(pos,null,m)};
 const poly=(p)=>{const h=new T.Shape;p.forEach(([x,y],i)=>i?h.lineTo(x*U,y*U):h.moveTo(x*U,y*U));return h};
 const sm=k.mat('#1a1c1f',{roughness:.62,envMapIntensity:.5,metalness:0});
 const slotM='#050606',grey='#8f9698';


 const roundBtn=(r,h,m=btnM,dish)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r*.94}));if(dish)put(g,cyl(r*.55,.2,m3),0,0,h);return g};
 const lerp=(T0,x)=>{if(x<=T0[0][0])return T0[0][1];for(let i=1;i<T0.length;i++)if(x<=T0[i][0]){const [a,b]=[T0[i-1],T0[i]],f=(x-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f}return T0.at(-1)[1]};
 const tilt=(face,x,y,z,a)=>{const g=new T.Group;put(face,g,x,y,z);g.rotation.x=a;return g};
 const C=(r,y)=>Math.sqrt(Math.max(0,r*r-(y-CY)*(y-CY))),FACE=(x,y,z,yaw)=>{const g=k.group(root,x*U,y*U,z*U);g.rotation.y=yaw;return g};
 const wt='#d8dcdb',ln=(o,x1,y1,x2,y2,w=.3,c=W)=>{const d=Math.hypot(x2-x1,y2-y1),b=box(d,w,.08,c);b.rotation.z=Math.atan2(y2-y1,x2-x1);put(o,b,(x1+x2)/2,(y1+y2)/2,0)};
 const oB=(w,h,d,m)=>rbox(w,h,d,Math.min(w,h)/2,m,.4);

 /* ---------- body: two drums around the lens axis under a narrow deck (pages 12, 14 and 109) ---------- */
 {const g=new T.Group;
  const dr=(x,r,lo=0,e=0)=>{const n=72;return Array.from({length:n},(_,i)=>{const t=i/n*2*PI,y=CY+Math.sin(t)*(r-e);return [x,Math.max(lo+e,y),Math.cos(t)*(r-e)]})};
  g.add(skin([dr(105.8,38.4,5,.8),dr(106.6,38.4,5),dr(176,38.4,5),dr(178,38.4,5),dr(185,48.6),dr(287.4,48.6),dr(288,48.6,0,.6)],S1,3,[2,3,4]));
  /* flat skirt under the front drum */
  g.add(flat([[105.8,5.4],[124,0],[178,0],[185,0]].map(([x,y])=>[[-20,y],[20.5,y],[22,y+1.6],[22,13],[-20,13]].map(([z,q])=>[x,q,z])),S2));
  root.add(g);P('body',g,{zoom:14,n:[-.3,.3,1],at:[195*U,60*U,40*U]});
  /* deck */
  const HI=[[105.8,86.5],[125,87],[131,88.6],[150,100.4],[158,103.6],[164,104.2],[288,102.4]],sec=(x,e=0)=>{const h=lerp(HI,x)-e,b=74,w=x<178?20.4:lerp([[178,20.4],[185,21.4],[288,21.4]],x);return [[-18.9+e,h],[18.9-e,h],[20-e,h-1.4],[w-e,b],[-w+e,b],[-20+e,h-1.4]].map(([z,y])=>[x,y,z])};
  const d=flat([sec(105.8),...[125,128,131,137,143,150,154,158,164,200,250,287].map(x=>sec(x)),sec(288,.6)],S2);root.add(d);P('body',d,{zoom:14})}
 L(k.screw(2.2*U),281.4,96.6,20.2);
 for(const s of [-1,1])for(const x of [113.6])TP(k.screw(2*U),x,87,s*16);

 /* ---------- rear plate, bulged as in the side view ---------- */
 const RX=y=>lerp([[0,294],[4,297.4],[10,300.4],[21,302],[40,302],[52,301.2],[64,299.8],[73,298.3],[84,295.6],[94,292],[104,288]],y);
 {const w=y=>y>92?21.2-(y-92)*.12:y>86?lerp([[86,25.3],[88,22.2],[92,21.2]],y):Math.min(35.4,C(48.2,y)),ys=[0,2,5,9,14,20,27,34,41,48,55,62,69,74,79,83,86,88,90,92,95,98,102.4],pos=[],idx=[],n=13;
  ys.forEach((y,i)=>{for(let j=0;j<n;j++){const t=j/(n-1)*2-1,e=Math.abs(t)>.99||i==0||i==ys.length-1?.9:0;pos.push(RX(y)-e,y,w(y)*t)}});for(let i=0;i<ys.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}
  const g=new T.Group;g.add(mesh(pos,idx,S1));const e=[...ys.map(y=>[RX(y)-.9,y,-w(y)]),...ys.slice().reverse().map(y=>[RX(y)-.9,y,w(y)])],q=[];for(let i=0;i<e.length;i++){const a=e[i],b=e[(i+1)%e.length],a2=[284,a[1],a[2]],b2=[284,b[1],b[2]];q.push(...a,...a2,...b,...b,...a2,...b2)}g.add(mesh(q,null,S1));root.add(g);P('body',g,{zoom:14});
  /* slanted strip with the tape keys */
  const kz=y=>C(48.4,y),p=[],id=[];const yy=[12,16,20,26,32,38,44.5,51,57,63,69,73,77];yy.forEach(y=>p.push(288,y,kz(y),293,y,35.4));for(let i=0;i<yy.length-1;i++){const a=i*2;id.push(a,a+1,a+2,a+2,a+1,a+3)}tag(mesh(p,id,S1));
  const K=(id0,y,s,l)=>{const zc=(kz(y)+35.4)/2+.8,x=288+(kz(y)-zc)/(kz(y)-35.4)*5,yaw=Math.atan2(kz(44.5)-35.4,5),f=FACE(x,y,zc,yaw),g=new T.Group;f.add(g);g.add(rbox(8,6,.3,.5,slotM));const b=new T.Group,sl=y>CY?1:-1;b.add(k.plate([[-3.4+(y>CY?1.6:0),2.5],[3.4,2.5],[3.4,-2.5],[-3.4+(y<CY?1.4:0),-2.5]].map(q=>q.map(v=>v*U)),1.3*U,k.mat('#c9cbc6',{metalness:.35,roughness:.4}),.25*U));put(b,txt(s,2.4,{color:'#2a2d2e'}),.2,0,1.35);g.add(b);P(id0,b,{press:1,zoom:5.5});put(f,txt(l,1.6),y>60||y<30?-1.2:0,-4.7,.6)};
  K('bar',63,'▷/❚❚','BAR');K('aw',50.7,'■','AW');K('fwd',38.4,'▷▷','FWD');K('rev',26.4,'◁◁','REV')}
 const BB=(o,z,y,d=0)=>{const a=Math.atan2(RX(y+2)-RX(y-2),4),g=new T.Group;put(FB,g,-z,y,RX(y)+d);g.rotation.x=a;g.add(o);return g};
 {for(const z of [13,-12])BB(k.screw(2*U),z,98.6,-.2);
  {const g=new T.Group;g.add(oB(16.4,10.2,.5,m3));const n=new T.Group;n.add(oB(7,5,1.6,btnM));put(n,box(.9,4,.3,wt),0,0,1.6);put(g,n,-2.6,0,.3);BB(g,0,90.8);P('power',g,{zoom:6,n:[-.75,-.25,1]});BB(txt('POWER',2.1),0,97.4,.2);BB(txt('OFF',1.9),11.6,90.6,.2);BB(txt('ON',1.9),-11.2,90.6,.2)}
  const sl=(id,z,y,at)=>{const g=new T.Group;g.add(oB(10,5,.4,slotM));const n=new T.Group;n.add(cyl(2.1,1.4,btnM));put(n,box(.7,3.2,.3,wt),0,0,1.4);put(g,n,at*2.4,0,.3);BB(g,z,y);P(id,g,{zoom:5.5})};
  sl('mode',20.8,73.4,-1);{const o=BB;const g=new T.Group;g.add(oB(10,5,.4,slotM));const n=new T.Group;n.add(cyl(2.1,1.4,btnM));put(n,box(.7,3.2,.3,wt),0,0,1.4);put(g,n,0,0,.3);put(FB,g,-20.8,16.4,RX(23)+.2);P('monitor',g,{zoom:5.5})}
  BB(txt('MODE',1.9),20.8,81.4,.2);BB(txt('CAM-B',1.7),20.8,78,.2);BB(txt('CAM-A',1.7),30.4,73.6,.2);BB(txt('VTR',1.7),12.8,73.6,.2);
  const ob=(id,z,l)=>{const g=new T.Group;g.add(oB(8.4,7,.5,m3));const c=oB(6.6,5.2,1.6,btnM);put(g,c,0,0,.3);BB(g,z,63.2);P(id,c,{press:1,zoom:5.5});BB(txt(l,1.8),z,68.4,.2)};ob('gain',27.2,'GAIN');ob('shutter',15.2,'SHUTTER');
  {const f=BB(new T.Group,21.2,57,.15);ln(f,-6,2.6,-6,-.4);ln(f,6,2.6,6,-2.6);ln(f,-6,-.4,6,-.4)}
  {const g=new T.Group;g.add(ring(4.6,3.8,.7,m3));const c=roundBtn(3.7,1.7,btnM,1);g.add(c);BB(g,27.2,45.8);P('menu',c,{press:1,zoom:5.5});BB(txt('MENU',1.8),27.2,52.4,.2)}
  {const g=new T.Group;g.add(k.frame(9.8*U,15*U,.6*U,.8*U,4*U,S2));g.add(rbox(8.4,13.6,.2,3.4,slotM));const w=k.wheel(6.4*U,3.6*U,{m:btnM});put(g,w,0,0,-3.6);BB(g,15,45.8);P('select',g,{zoom:5.5})}
  {const f=BB(k.plate(fillet([[-11.8,13.2],[11.8,13.2],[11.8,-13],[-7,-13],[-11.8,-8]],2).map(p=>p.map(v=>v*U)),.35*U,m1,.1*U),20.8,23,0)}
  const BP=(o,z,y,d=0)=>{const g=new T.Group;put(FB,g,-z,y,RX(23)+.35+d-.2);g.add(o);return g};
  {const b=rbox(23.6,26.2,3,1,m1);put(FB,b,-20.8,23.1,RX(23)-3)}
  for(const [z,n] of [[27.2,1],[15.2,2]]){const g=new T.Group;g.add(oB(5,7.8,.4,slotM));const c=new T.Group;c.add(cyl(2,1.4,btnM));put(c,box(3.2,.7,.3,wt),0,0,1.4);put(g,c,0,1.4,.3);BP(g,z,28,.35);P('audiosel',g,{zoom:5.5});BP(txt('CH-'+n,1.5),z+(n==1?2.2:-2.2),33.7,.45)}
  BP(txt('AUDIO',1.6),21,33.8,.45);BP(txt('MIC1',1.5),21.2,29.6,.45);BP(txt('MIC2',1.5),21.2,26.8,.45);BP(txt('MONITOR',1.7),20.8,20.8,.45);BP(txt('CH-1',1.6),28.8,16.4,.45);BP(txt('CH-2',1.6),12.6,16.4,.45);BP(txt('MIX',1.6),20.8,12.3,.45);
  /* battery holder */
  {const h=new T.Group;root.add(h);h.add(flat([297.8,302.6].map(x=>fillet([[6.2,13.4],[-33,13.4],[-33,77.8],[6.2,77.8]],1.6).map(([z,y])=>[x,y,z])),m2));const q=k.group(h,302.6*U,0,0);q.rotation.y=PI/2;put(q,box(.7,42,.4,mG),-2.8,48,0);put(q,box(.7,42,.4,mG),28,48,0);for(const y of [21,60.6])for(const z of [-4.6,31.2])put(q,rbox(2.6,8,1,.5,mG),z,y,0);
   put(q,rbox(32,9.6,.8,1,mG),12.8,19,0);P('battholder',h,{zoom:7,n:[1,.05,.1],at:[303*U,48*U,-13*U]});
   const d=new T.Group;d.add(ring(2.6,1.7,1,met));d.add(cyl(1.7,.2,slotM));put(d,cyl(.5,1,met),0,0,.1);put(q,d,12.9,19,.8);P('dcin',d,{zoom:5});
   put(q,k.frame(15*U,6*U,.7*U,.4*U,.6*U,mG),12,68,0);put(q,box(12,3.6,.2,slotM),12,68,0);for(let i=0;i<4;i++)put(q,box(.8,3,.8,gold),7.5+i*3,68,.1)}
  {const b=k.plate(fillet([[-8,6.6],[-3,7.4],[2,7.4],[8.4,1.4],[8.4,-6.6],[-8,-6.6]],1).map(p=>p.map(v=>v*U)),2.6*U,btnM,.4*U),g=new T.Group;g.add(b);put(g,txt('PUSH',2.2),-.8,.6,2.65);put(root,g,298.6,77.4,-22);g.rotation.y=PI/2;P('battpush',g,{press:1,zoom:6,n:[1,.05,-.55]})}
  /* flap below the switches */
  BB(k.frame(18.4*U,6.6*U,.3*U,.35*U,.8*U,m3),0,3.6,-.1)}
 /* battery BN-V428: outline of the holder, depth from photographs */
 {const g=new T.Group;root.add(g);const s=(x,e=0)=>fillet([[5.2-e,11+e],[-32-e*-1,11+e],[-32+e,73.6-e],[5.2-e,73.6-e]],2.4).map(([z,y])=>[x,y,z]);g.add(flat([s(303.4),s(340,0),s(341.4,1.2)],k.mat('#2c2f33',{roughness:.55,metalness:.1})));const q=k.group(g,341.4*U,0,0);q.rotation.y=PI/2;put(q,box(.5,60,.15,m3),21,42.4,0);put(q,txt('▼',2.6,{color:'#8b9095'}),4,16,.1);P('battery',g,{zoom:9,n:[1,.2,.5]});k.extra('battery',g)}

 /* ---------- side with the LCD monitor ---------- */
 const LD=(o,x,y,d=0)=>{const g=new T.Group;put(FL,g,x,y,C(38.4,y)+d);g.rotation.x=-Math.asin((y-CY)/38.4);g.add(o);return g};
 {const kn=(id,x,n)=>{const g=new T.Group;const c=k.knob(4.6*U,2.6*U,{m:mG,n:24,mark:0});g.add(c);put(g,cyl(2,.8,S2),0,0,2.6);put(g,box(.7,2.4,.3,W),0,3,2.65);L(g,x,84.6,20.1);P(id,g,{turn:1,zoom:5.5});for(let i=0;i<9;i++){const a=(i*33.75-135)*PI/180;L(cyl(.42,.15,W,{seg:10}),x+Math.sin(a)*6.4,84.6+Math.cos(a)*6.4,20.15)}L(txt('CH-'+n,1.7),x+4.6,92.9,20.2)};kn('level1',150.8,1);kn('level2',168.4,2);L(txt('AUDIO\nLEVEL',1.8),137.6,82.4,20.4)}
 {/* raised plate with the ND filter switch */
  const g=new T.Group;g.add(flat([[30,0],[41.6,0],[42.8,.8]].map(([z,e])=>fillet([[81.4+e,24+e],[124.4-e,24+e],[124.4-e,64.7-e],[81.4+e,64.7-e]],3).map(([x,y])=>[x,y,z])),S1));root.add(g);P('body',g,{zoom:9});
  const q=(o,x,y,d=0)=>L(o,x,y,42.8+d);q(rbox(14.6,15,.3,.6,k.mat('#0b0d12',{roughness:.2})),93,45);q(txt('3-CCD',3),93,48.4,.35);q(txt('14x',3.4),93,42,.35);
  const s=new T.Group;s.add(rbox(8.4,21.4,.4,.8,slotM));const n=new T.Group;n.add(rbox(7.4,10.8,2.6,.5,k.mat('#c4c6c2',{metalness:.4,roughness:.4})));for(let i=-2;i<3;i++)put(n,box(7.2,.5,.4,S2),0,i*1.7,2.6);put(s,n,0,-4.9,.3);q(s,112.2,44.4);P('nd',s,{zoom:6});q(txt('ND FILTER',1.9),112,58.2,.1);q(txt('ON',1.7),104.6,48.6,.1);q(txt('OFF',1.7),104.4,40.4,.1)}
 {const s=new T.Group;s.add(ring(8.4,7.9,.2,S2));put(s,rbox(9.6,20.8,.4,.8,slotM),0,0,-.1);const w=k.wheel(9.4*U,7*U,{m:mG});put(s,w,0,0,-6.4);LD(s,137,44.5);P('iris',s,{zoom:6});LD(txt('IRIS',1.9),137,58,.15);LD(txt('+',2.8),129.4,51.4,.15);LD(txt('–',2.8),129.4,37.4,.15)}
 {const s=new T.Group;s.add(rbox(9.6,20.8,.4,.8,slotM));const n=new T.Group;n.add(rbox(8,11.6,2.4,.5,k.mat('#c4c6c2',{metalness:.4,roughness:.4})));for(let i=-2;i<3;i++)put(n,box(7.8,.5,.4,S2),0,i*1.6,2.4);put(s,n,0,4.2,.3);LD(s,161.2,44.5);P('focus',s,{zoom:6});LD(txt('FOCUS',1.9),161,58,.15);LD(txt('AUTO',1.7),151.4,46.2,.15);LD(txt('MANU',1.7),151.4,41.6,.15);
  const pb=(id,x)=>{const g=new T.Group;put(g,k.plate(fillet([[-6.6,-.4],[-6.4,2.6],[-3.4,4.6],[3.4,4.6],[6.4,2.6],[6.6,-.4]],1.4).map(p=>p.map(v=>v*U)),1*U,S2,.2*U),0,0,-.4);const b=oB(9.6,5.6,1.8,k.mat('#c4c6c2',{metalness:.4,roughness:.4}));put(g,b,0,0,-.2);LD(g,x,24.4);P(id,b,{press:1,zoom:5.5})};pb('irispush',137);pb('focuspush',161.2);LD(txt('PUSH\nAUTO',1.7),149.2,24.4,.2);
  LD(box(.3,3.4,.1,W),137,31.6,.1);LD(box(.3,5,.1,W),151.4,36.6,.1);LD(box(10,.3,.1,W),156.4,33.8,.1);LD(box(.3,2.6,.1,W),161.2,32.5,.1)}
 /* LCD door: a piece of the drum that swings out; behind it the storage compartment with the loudspeaker */
 {const Y0=10.2,Y1=78,ys=Array.from({length:19},(_,i)=>Y0+(Y1-Y0)*i/18),arc=(R0,e=0)=>ys.map(y=>[y,C(R0,y)-e]);
  /* dark compartment laid on the drum, seen when the door is open */
  const cp=new T.Group;root.add(cp);{const a=arc(48.9),p=[],id=[];a.forEach(([y,z])=>p.push(189.5,y,z,287,y,z));for(let i=0;i<a.length-1;i++){const b=i*2;id.push(b,b+1,b+2,b+2,b+1,b+3)}}
  const out=(x0,x1,y0,y1,d,m,R0=48.6)=>{const n=16,yy=Array.from({length:n+1},(_,i)=>y0+(y1-y0)*i/n),r=x=>[...yy.map(y=>[x,y,C(R0,y)+d]),...yy.slice().reverse().map(y=>[x,y,C(R0,y)-1.4])];return flat([r(x0),r(x1)],m)};
  cp.add(out(204.4,277.6,Y0,Y1,.15,m3));
  const sp=new T.Group;for(let i=0;i<7;i++)for(let j=0;j<6;j++){const y=18+j*2.4,f=new T.Group;put(FL,f,232+i*2.4,y,C(48.6,y)+.2);f.rotation.x=-Math.asin((y-CY)/48.6);f.add(cyl(.75,.12,'#5d6365',{seg:10}));sp.add(f)}FL.add(sp);P('speaker',sp,{zoom:6,n:[0,-.2,1],at:[239*U,24*U,42*U]});
  root.add(out(189.4,204,31,57.4,.2,S2));
  const pv=k.group(root,190*U,0,47.6*U);lcdPivot=pv;
  const D=new T.Group;pv.add(D);const X=x=>x-190,Z=z=>z-47.6;const ring0=(x,e)=>[...arc(49.6,e).map(([y,z],i)=>[X(x),y+(i==0?e:i==18?-e:0),Z(z)]),[X(x),Y1-e,Z(35.4)],[X(x),Y0+e,Z(35.4)]];D.add(flat([ring0(204.4,.7),ring0(205.2,0),ring0(276.8,0),ring0(277.6,.7)],S1));
  const ay=[31.6,36,40,44.5,49,53,57];D.add(flat([190.4,205].map(x=>[...ay.map(y=>[X(x),y,Z(C(49.6,y))]),[X(x),57,Z(43)],[X(x),31.6,Z(43)]]),S1));
  {const hy=cyl(2,25,met);hy.rotation.x=-PI/2;put(pv,hy,X(203),32,Z(42))}
  P('lcddoor',D,{zoom:9,n:[.4,.2,1],at:[50*U,46*U,-2*U]});
  const f=k.face(pv,'left',0,0,0);const cf=(o,x,y)=>{const g=new T.Group;put(f,g,X(x),y,Z(C(49.6,y))+.1);g.rotation.x=-Math.asin((y-CY)/49.6);g.add(o)};cf(txt('DV CAMCORDER GY-DV300',1.8,{color:'#c9ccca'}),229,37);cf(txt('JVC',4.4,{color:'#c9ccca'}),264,65);cf(txt('OPEN ▷',1.7,{color:'#c9ccca'}),271.6,44.5);
  const r=k.face(pv,'right',0,0,Z(35.3)*U);put(r,rbox(62,47,.3,1.2,k.mat('#08090a',{roughness:.25})),-X(243),44.4,0);const s=k.screen(51*U,38.25*U,720,(g,w,h,st)=>{drawScreen(g,w,h,{...(st.cam||{}),lcd:1})});put(r,s,-X(243),44.4,.45);P('lcd',s,{zoom:7,n:[0,0,1]});for(const [a,b] of [[208,14],[208,74],[274,14],[274,74]])put(r,k.screw(1.1*U),-X(a),b,-.2);
  {const g=new T.Group;put(FL,g,281.6,44.5,48.4);g.add(rbox(9,16,.6,1,m2));for(let i=0;i<6;i++)put(g,cyl(.45,.3,wt,{seg:8}),-2.6,-6+i*2.4,.6);put(g,rbox(2.6,14.4,1.4,.6,k.mat('#c4c6c2',{metalness:.4,roughness:.4})),2.2,0,.4);P('lcdopen',g,{zoom:5.5})}}

 /* ---------- lens: hood, barrel, focus ring ---------- */
 {const n=96,O=(x,r,h,cap=0)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,y=Math.max(-h,Math.min(h,Math.sin(t)*r));return [x-(cap?cap*(1-Math.abs(Math.cos(t))**2*.0):0),CY+y,Math.cos(t)*r]});
  const hd=new T.Group,cur=(x,z)=>x+3.2*(z/53)**2,F=(x,r,h)=>O(x,r,h).map(([a,y,z])=>[cur(a,z),y,z]);
  hd.add(skin([F(1.6,37.6,36.6),F(1.2,39.4,39.4),F(.6,50.6,42.6),F(0,52.2,43.6),F(.5,53,44.5),O(15.2,53,44.5),O(18,52.2,44.4),O(24,49,44.2),O(30,45.6,44),O(36,43.4,43.4),O(37.2,42.4,42.4),O(37.4,40,40)],S1,0,[1,5]));
  hd.add(skin([O(3.4,39.4,39.4),O(4.4,39.4,39.4),O(20,33,33),O(33,30.4,30.4)],m3));root.add(hd);P('hood',hd,{zoom:11,n:[-.6,.3,1],at:[18*U,CY*U+10*U,45*U]});
  for(const [z,y] of [[-34.6,72.4],[33,74],[-33,16],[35.6,18.6]])FN(k.screw(1.7*U),1+3.2*(z/53)**2,y,z*1.06);
  const lz=new T.Group;for(const [pr,m] of [[[[33,30.4],[30,29.4],[28,28.6],[28,26],[31,25]],m2],[[[31,25],[33,24.6],[33,24]],mG]])lz.add(lathe(pr,m));lz.add(lathe([[29.4,0],[29.9,8],[31.2,16],[33.4,24.2]],k.mat('#10202a',{roughness:.05,metalness:.45,envMapIntensity:1.5})));root.add(lz);P('lens',lz,{zoom:9,n:[-1,0,0],at:[30*U,CY*U,0]});
  {const t='1:1.6-2.8  f=5.6-78.4 mm';[...t].forEach((c,i)=>{const a=(-90+(i-t.length/2)*4.6)*PI/180,q=txt(c,1.6);q.rotation.z=a+PI/2;FN(q,27.8,CY+Math.sin(a)*27.3,Math.cos(a)*27.3)})}
  tag(lathe([[37.4,40],[38,41.7],[55,41.7],[55.3,41]],S2));
  {const g=new T.Group;g.add(lathe([[55.3,41.4],[55.6,43.2],[57.6,43.6],[58.6,42.7],[76.4,42.7],[77.6,43.6],[79.4,43.2],[79.8,41]],rub));const r=[];for(let i=0;i<64;i++)r.push([18,2.7,1.5,new T.Matrix4().makeRotationX(i/64*2*PI).multiply(new T.Matrix4().makeTranslation(67.5*U,0,42.9*U))]);const m=many(r,rub);m.position.y=CY*U;g.add(m);root.add(g);P('focusring',g,{turn:1,zoom:9,n:[-.1,.5,1],at:[67*U,CY*U+18*U,38*U]})}
  tag(lathe([[79.8,41],[81.4,41.1],[89.7,41.1],[97.4,37.7],[106,37.7]],S1))}

 /* ---------- grip side: cassette housing ---------- */
 const G0=[[-10,100],[-19,102.4],[-24.4,101.6],[-41.4,97.6],[-46,93.6],[-52,85],[-58.4,74.6],[-63.4,62],[-65.6,54],[-65.2,45],[-64,37.4],[-61.4,33.4],[-59.8,24],[-56.6,6],[-54.4,2],[-49.4,0],[-12,0],[-10,30]];
 const gs=(x,s,f)=>G0.map(([z,y])=>{const a=z<-24?-24+(z+24)*s:z;return [f?f(a):x,y,a]});
 {const g=new T.Group;g.add(flat([gs(151.6,.70),gs(155,.74),gs(160.2,.77)],S1));g.add(flat([gs(254.6,.94),gs(258.6,1),gs(262,1.03),gs(0,1.03,z=>274-Math.max(0,-z-49)/2.9)],S1));
  /* floor and tape transport between them */
  g.add(flat([160.2,254.6].map(x=>[[-10,100],[-19,102.4],[-24.4,101.6],[-41.4,97.6],[-40.6,94],[-28,93],[-28,3],[-48,3],[-48,0],[-12,0]].map(([z,y])=>[x,y,z])),S2));root.add(g);P('body',g,{zoom:14,n:[.2,.3,-1]});
  const h=new T.Group;root.add(h);h.add(flat([165,250].map(x=>[[-28,7],[-46,7],[-46,30],[-44,84],[-28,84]].map(([z,y])=>[x,y,z])),mG));h.add(flat([170,245].map(x=>[[-46,26],[-46.8,26],[-45.4,76],[-44,76]].map(([z,y])=>[x,y,z])),met));const f=k.face(h,'right');put(f,txt('PUSH HERE',3),-207.5,66,46.4);
   const c=new T.Group;h.add(c);c.add(flat([176,241].map(x=>[[-31,40],[-42.6,40],[-42.6,88],[-31,88]].map(([z,y])=>[x,y,z])),k.mat('#26292c',{roughness:.35})));P('tapeslot',h,{zoom:9,n:[0,.6,-1],at:[208*U,60*U,-44*U]});k.extra('tape',h);
  /* cover: closed, and swung down with the hand strap */
  const cv=()=>{const g=new T.Group,V=[[-41.8,97.4],[-46,93.6],[-52,85],[-58.4,74.6],[-63.4,62],[-65.6,54],[-65.2,45],[-64,37.4],[-61.4,33.4],[-59.8,24],[-56.6,6],[-54.4,2],[-49.4,0]],r=x=>{const s=lerp([[160.6,.78],[175,.84],[195,.89],[230,.935],[254.2,.935]],x),o=V.map(([z,y])=>[x,y,-24+(z+24)*s]);return [...o,...o.slice().reverse().map(([a,y,z],i)=>[a,Math.min(95.6,Math.max(1.8,y)),z+2.2])]};g.add(flat([160.6,168,176,186,196,212,230,242,254.2].map(r),S1));
   const q=k.face(g,'right'),t=txt('Mini DV',4.4,{color:'#dfe2e0'});put(q,t,-184,76,49.4);t.rotation.x=-.52;
   P('tapecover',g,{zoom:11,n:[0,.3,-1],at:[208*U,60*U,-58*U]});
   /* strap: from the front ring over the pad to the rear */
   const pth=[[160,25,-53.6],[166,23,-60],[178,18,-68],[196,17,-74],[214,18,-75.6],[232,21,-74],[246,27,-70],[256,38,-66],[261,49,-65.4]],cr=new T.CatmullRomCurve3(pth.map(p=>new T.Vector3(...p))),m=60,rs=Array.from({length:m+1},(_,i)=>{const t=i/m,p=cr.getPoint(t),d=cr.getTangent(t),nn=new T.Vector3(-d.z,0,d.x).normalize(),e=Math.exp(-(((t-.47)/.30)**6)),w=6.4+11.6*e,h=.8+1.9*e;return [[h,w-1.4],[h,-w+1.4],[0,-w],[-h,-w+1.4],[-h,w-1.4],[0,w]].map(([a,b])=>[p.x+nn.x*a,p.y+b,p.z+nn.z*a])}),st=new T.Group;st.add(skin(rs,rub,3));{const l=k.frame(5*U,14*U,1.4*U,1.2*U,1*U,mG);l.rotation.y=PI/2;put(st,l,160.4,25,-53)}g.add(st);P('strap',st,{zoom:10,n:[.1,.1,-1],at:[212*U,18*U,-75*U]});return g};
  const a=cv();root.add(a);k.extra('tape',a,true);const hg=k.group(root,0,1*U,-50*U),b=cv();b.position.set(0,-1*U,50*U);hg.add(b);hg.rotation.x=-.95;k.extra('tape',hg)}
 /* REC button on the slanted rear face */
 {const f=FACE(271.8,66.6,-55.2,PI/2+Math.atan2(1,2.9)),g=new T.Group;g.rotation.x=0;f.add(g);g.add(ring(8.8,5.8,1,m2));const c=roundBtn(5.5,2.2,k.mat('#a5151d',{roughness:.4}));g.add(c);P('rec',c,{press:1,zoom:5.5})}
 {const g=new T.Group;g.add(ring(3.4,1.8,1,met));g.add(cyl(1.8,.3,slotM));R(g,281,96.6,-20);R(rbox(14,1.6,.5,.6,m3),278.5,91,-22.6)}
 /* zoom lever and EJECT on top */
 {const a=Math.atan2(4,17),TT=(o,x,z,d=0)=>{const g=new T.Group;put(FT,g,x,-z,101.6-(-24.4-z)*4/17);g.rotation.x=-a;const h=new T.Group;put(g,h,0,0,d);h.add(o);return g};
  TT(rbox(61,17.6,.5,1.6,S2),221.8,-33.4,0);const g=new T.Group;g.add(oB(42,9.4,.5,m3));const l=side([[-19.4,0],[19.4,0],[19.4,3],[17,3.8],[11,2],[0,1.5],[-11,2],[-17,3.8],[-19.4,3]],7.4,btnM,.8);l.rotation.x=PI/2;put(g,l,0,3.7,.4);TT(g,220,-34,.4);P('zoom',g,{zoom:7,n:[0,.7,1]});
  const tx=(s,x,z,h=2)=>{const t=txt(s,h);t.rotation.z=PI;TT(t,x,z,.6)};tx('W',248.6,-28.4,2.6);tx('T',195,-28.4,2.6);tx('VOLUME',220,-27.4,1.8);tx('–',233,-27.4,2.4);tx('+',207.6,-27.4,2.4);
  TT(rbox(27,8.4,2,2.4,S1),176,-37.6,-.4);const e=new T.Group;e.add(oB(21,8,.4,m3));const n=new T.Group;n.add(oB(13.6,6,1.4,k.mat('#4a6f8c',{roughness:.45})));for(let i=0;i<4;i++)put(n,box(.5,5,.4,m3),-4+i*1.3,0,1.4);put(n,txt('▷',2.6),3.4,0,1.5);put(e,n,-2.6,0,.3);TT(e,175.6,-28.6,.1);P('eject',e,{zoom:6,n:[0,.7,1]});tx('EJECT',176,-23.4,1.5)}

 /* ---------- grip side: MIC 2 and the connectors ---------- */
 const xlr=()=>{const g=new T.Group;g.add(ring(10.4,8,1.4,met));put(g,cyl(8,.6,m2),0,0,0);for(const [a,b] of [[0,4.2],[3.6,0],[0,-4.2]])put(g,cyl(1.3,.2,slotM,{seg:14}),a,b,.6);return g},latch=()=>{const g=new T.Group;g.add(rbox(5,10,4.6,1.4,k.mat('#c4c6c2',{metalness:.4,roughness:.4})));return g};
 {const g=new T.Group;root.add(g);g.add(flat([[121.2,1],[122,0],[145,0],[151.6,5]].map(([x,e])=>fillet([[-18,86-e],[-52,86-e],[-61+e,78],[-61+e,58],[-55,55.4],[-18,55.4]],3).map(([z,y])=>[x,y,z])),S2));P('body',g,{zoom:14});
  const q=xlr();FN(q,121.2,71.4,-46.4);P('mic2',q,{zoom:6,n:[-.3,0,1]});const l=latch();FN(l,121.2,71.4,-60.6);P('mic2',l,{zoom:6,n:[-.3,0,1]});for(const [z,y] of [[-35.6,83],[-56,60.4]])FN(k.screw(1.7*U),121,y,z);R(txt('MIC 2 IN',2.6),131,71.4,-61.1);
  const p=new T.Group;root.add(p);p.add(flat([[107.6,1.4],[109,0],[151.6,0]].map(([x,e])=>fillet([[-15,57],[-51.4+e,57],[-51.4+e,10.6],[-49+e,.6],[-15,.6]],1.6).map(([z,y])=>[x,y,z])),S2));P('body',p,{zoom:14});
  const r=(o,x,y,d=0)=>R(o,x,y,-51.4-d);r(k.frame(18.4*U,28*U,.35*U,.4*U,1*U,mG),139.4,41.6);r(k.frame(18.4*U,14.4*U,.35*U,.4*U,1*U,mG),139.4,18.6);r(k.frame(17*U,45*U,.35*U,.4*U,1*U,mG),120.4,34);
  {const g=new T.Group;g.add(ring(6.2,4.8,1.2,met));g.add(cyl(4.8,.4,m3));for(const [x,y] of [[-1.8,1.4],[1.8,1.4],[-2.4,-1.2],[2.4,-1.2]])put(g,cyl(.55,.3,slotM,{seg:10}),x,y,.4);put(g,box(1.8,1,.5,mG),0,-3.2,.4);r(g,139.2,44.4,.2);P('ycout',g,{zoom:5.5})}
  {const g=new T.Group;g.add(k.frame(12.6*U,8*U,1*U,1.2*U,1*U,m2));g.add(rbox(8,5,.2,.5,slotM));put(g,box(4.6,1.4,.9,mG),0,-.3,.2);r(g,139.2,32);P('dv',g,{zoom:5.5})}
  {const g=new T.Group;g.add(ring(4.8,3,1.2,met));g.add(cyl(3,.2,slotM));put(g,ring(2.3,1.7,.9,met),0,0,.2);r(g,139.2,18.4,.2);P('earphone',g,{zoom:5.5})}
  for(const [id,y,c] of [['videoout',46.6,'#d9b23a'],['lineout',33,'#e8e8e4'],['lineout',18.6,'#b02a24']]){const g=new T.Group;g.add(ring(4.8,3.8,.8,met));g.add(cyl(3.8,.5,k.mat(c,{roughness:.5})));put(g,ring(2.7,1.9,3.6,met),0,0,.3);put(g,cyl(1.1,.4,slotM),0,0,.5);r(g,121.8,y,.2);P(id,g,{zoom:5.5})}
  const up=(s,x,y,h=1.7)=>{const t=txt(s,h);t.rotation.z=PI/2;r(t,x,y,.45)};up('Y/C OUT',131.6,44.4);up('DV',131.6,32);up('EARPHONE',131.6,18.4,1.5);up('VIDEO OUT',115.2,46.6,1.5);up('CH-1',115,33);up('CH-2',115,18.6);up('LINE OUT',112.9,26,1.4)}

 /* ---------- handle ---------- */
 {const e=5,sec=(A,B1,w)=>{const cx=(A[0]+B1[0])/2,cy=(A[1]+B1[1])/2,h=Math.hypot(A[0]-B1[0],A[1]-B1[1])/2,a=Math.atan2(-(A[0]-B1[0]),A[1]-B1[1]);return Array.from({length:44},(_,i)=>{const t=i/44*2*PI,c=Math.cos(t),s=Math.sin(t),z=Math.sign(c)*Math.abs(c)**(2/e),v=Math.sign(s)*Math.abs(s)**(2/e);return [cx-Math.sin(a)*v*h,cy+Math.cos(a)*v*h,z*w]})};
  const J=[[[288,103.6],[255,103.6],18.9],[[283.4,113.6],[251.4,114],17.8],[[276.4,123.6],[246.4,121.6],17.2],[[268.6,133],[240.6,127.6],16.8],[[260,140.7],[232.6,133.8],16.4],[[249,148],[224,138.4],16],[[237,153.6],[215.4,141.4],15.8],[[221.4,157.6],[208,143],15.4],[[205,159],[199.6,143.6],15.2],[[190,158.6],[187.6,143.6],15],[[174,156.7],[172.6,143],14.6],[[158,154.2],[157,142.2],14.3],[[143,151.7],[143,140.8],14],[[130,149.6],[130,139.2],13.7],[[118,147.8],[118,137.2],13.4],[[107,146],[107,134],13.2],[[96,143.8],[96,133],13]];
  const g=new T.Group;g.add(skin(J.map(j=>sec(...j)),S2,3));
  /* cover strip on top */
  const T2=(x)=>{for(let i=0;i<J.length-1;i++)if(J[i][0][0]>=x&&J[i+1][0][0]<=x){const t=(J[i][0][0]-x)/(J[i][0][0]-J[i+1][0][0]);return [J[i][0][1]+(J[i+1][0][1]-J[i][0][1])*t,J[i][2]+(J[i+1][2]-J[i][2])*t]}return [146,13]},rows=[];for(let i=0;i<=40;i++){const x=259.6-i/40*159,[y,w]=T2(x);rows.push(x>205?[x,y,w]:[x,y,w])}
  const nrm=i=>{const a=rows[Math.max(0,i-1)],b=rows[Math.min(40,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/d,-(b[0]-a[0])/d]};g.add(flat(rows.map(([x,y,w],i)=>{const [a,b]=nrm(i),q=(h,z)=>[x+a*h,y+b*h,z];return [q(-4.6,-w-.5),q(-1.6,-w-.5),q(.7,-w+2.4),q(.7,w-2.4),q(-1.6,w+.5),q(-4.6,w+.5)]}),S1));
  /* front post */
  {const p=side(fillet([[95,143],[112,145],[112,136],[107.4,134.2],[106,131],[106,104],[117,89.6],[117,85],[105,85],[104.6,89.6],[100,96.4],[92.6,103],[84.6,108.6],[80.6,111],[80.6,134],[95,134]],2),25,S2,1.4);p.position.z=-12.5*U;g.add(p)}
  g.add(flat([227.6,257].map((x,i)=>[[-16,102.6],[16,102.6],[14.6,i?107:105],[-14.6,i?107:105]].map(([z,y])=>[x,y,z])),S2));
  /* grooves on the rear leg */
  for(const s of [-1,1])for(let i=0;i<7;i++){const t=i*4.4,b=box(22,.7,.5,m3);b.rotation.z=-.14-i*.04;put(g,b,270-t*.62,107.6+t,s*(18.6-t*.085))}
  root.add(g);P('handle',g,{zoom:11,at:[190*U,150*U,14*U],n:[0,.5,1]});
  for(const x of [146,205])TP(k.screw(2.2*U),x,T2(x)[0]+.5,0);
  const pl=k.group(root,121.6*U,149.1*U,0);pl.rotation.z=.155;const q=k.face(pl,'top');q.add(rbox(32,22.6,1.8,1.2,S1));
  {const z=new T.Group;z.add(rbox(28,12.4,.4,1,m3));const l=side([[-12.6,0],[12.6,0],[12.6,2],[9,5.6],[3,3],[-3,2.2],[-12.6,1.8]],10.6,btnM,.8);l.rotation.x=PI/2;put(z,l,0,5.3,.3);const a=txt('T',2.6),b=txt('W',2.6);a.rotation.z=b.rotation.z=PI/2;put(z,a,-7.6,0,2.9);put(z,b,6,0,4.6);b.rotation.y=-.5;put(q,z,.4,-5.6,1.7);P('hzoom',z,{zoom:5.5,n:[0,.3,1]})}
  {const z=new T.Group;z.add(ring(4.9,4,.7,m3));const c=roundBtn(3.9,1.6,k.mat('#a5151d',{roughness:.4}));z.add(c);put(q,z,-.4,5.8,1.8);P('hrec',c,{press:1,zoom:5.5});const t=txt('START/\nSTOP',1.6);t.rotation.z=PI/2;put(q,t,-9.4,6,1.9)}}
 /* accessory shoe */
 {const s=k.group(root,78*U,140.6*U,0),q=k.face(s,'top');q.add(rbox(34,23,3,1,S2));put(q,rbox(33,17,.3,.5,met),0,0,3);for(const y of [-1,1]){put(q,rbox(33,1.6,2.6,.3,met),0,y*10.4,3);put(q,rbox(33,4.4,.9,.3,met),0,y*9,5)}put(q,k.screw(1.8*U),13,0,3.2);const h=new T.Group;h.add(rbox(15,5.4,3.6,1,met));put(k.face(s,'left'),h,2,-1.4,12.4);P('shoe',s,{zoom:6.5,n:[0,1,.6]})}
 /* microphone, its holder and MIC 1 */
 {const Y=122.4,g=new T.Group;root.add(g);g.add(flat([[70.8,1],[72,0],[94,0],[95.6,1.4]].map(([x,e])=>fillet([[18-e,134-e],[-40,137-e],[-47.8+e,128],[-47.8+e,112],[-44,108.8+e],[8,108.8+e],[18-e,112]],3).map(([z,y])=>[x,y,z])),S2));P('body',g,{zoom:14});
  const q=xlr();FN(q,70.9,122.6,-32.4);P('mic1',q,{zoom:6,n:[-.3,0,1]});const l=latch();FN(l,70.9,122.6,-46.6);P('mic1',l,{zoom:6,n:[-.3,0,1]});for(const [z,y] of [[-22.4,132.6],[-42.4,112.4]])FN(k.screw(1.7*U),70.8,y,z);
  {const b=new T.Group;for(const x of [88.2,75.4]){const h=new T.Group;h.add(ring(2.2,1.2,.5,met));h.add(cyl(1.2,.2,slotM));put(b,h,-x,119.8,0)}put(b,k.screw(1.8*U),-81.8,119.8,0);put(FR,b,0,0,47.8);P('micbase',b,{zoom:6,n:[0,0,1],at:[-81.8*U,119.8*U,0]});R(txt('MIC 1 IN',2.4),82,129.4,-46)}
  const m=new T.Group,ax=(p,mt)=>{const o=lathe(p,mt,Y,0);m.add(o)};ax([[69.6,15.4],[61,15.6],[60.4,16.4]],m2);ax([[60.8,17.6],[60,18.2],[52,18.1],[14,16.7],[7.4,16.1],[5.8,13.6],[5.4,0]],k.mat('#141414',{roughness:1,envMapIntensity:.1}));for(const y of [5,-5])put(m,box(3,7,.6,m3),65,Y+y,15.2);root.add(m);P('mic',m,{zoom:9,n:[-.4,.3,1],at:[36*U,Y*U,12*U]})}
 /* tally lamp: page 12 points at the front of the shoe, just above the microphone */
 {const g=new T.Group;g.add(rbox(17,3.6,.6,.8,m3));put(g,rbox(14.6,2.2,.7,1,k.mat('#7c1216',{roughness:.25,emissive:'#3a0505'})),0,0,.4);FN(g,60.9,141.2,0);P('tally',g,{zoom:6,n:[.5,.7,1]})}

 /* ---------- viewfinder: normal position, and turned about 75 degrees up ---------- */
 const mkVF=()=>{const V=new T.Group;V.position.set(-274*U,-120.6*U,0);const Y=120.6,s=(x,a,b,e=5)=>oval(x,a,b,Y,0,e,48);const g=new T.Group;V.add(g);g.add(skin([s(262,12,9),s(272,13.6,10.6),s(273,16,13),s(275,16.4,13.6),s(294,16.4,13.6)],S2,3));g.add(skin([s(294,16,13.2),s(301.4,16,13.2)],m2));g.add(skin([s(301.4,16.4,13.6),s(323,16.4,13.6)],S1));g.add(skin([s(323,16.1,13.3),s(330.8,16.1,13.3)],m2,2));P('vf',g,{zoom:8,n:[.2,.4,1],at:[300*U,Y*U,10*U]});
  const n=72,E=(x,az,by,f)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),v=Math.sin(t),q=Math.max(0,-c)**1.4*(1-.25*v*v);return [x+f*19*q,Y+v*by,-c*0+c*az-(q*f*1.6)]});const c=new T.Group;c.add(skin([E(330.6,15,12.6,0),E(332.4,17.4,16,.05),E(335,20.4,21,.3),E(338,23.2,23.3,1),E(339,23.2,23.4,1.02),E(338.4,21.8,22,.98),E(335,18,18,.3),E(332.4,13.6,12,0)],rub));V.add(c);P('eyecup',c,{n:[1,.2,.2],zoom:7,at:[338*U,Y*U,0]});
  const bk=k.face(V,'rear');put(bk,oB(26,23,.4,m3),0,Y,331);const sc=k.screen(17*U,12.75*U,640,(g,w,h,st)=>{drawScreen(g,w,h,{...(st.cam||{}),evf:1})});put(bk,sc,0,Y,331.6);P('evf',sc,{zoom:4.5});
  const u=k.face(V,'bottom'),d=new T.Group;d.add(rbox(3.2,13,.4,.6,slotM));put(d,rbox(2.4,3.6,1.8,.5,btnM),0,1.6,.3);put(u,d,326.8,0,-Y+13.3);P('diopter',d,{zoom:5,n:[0,-.2,1]});return V};
 {const a=k.group(root,274*U,120.6*U,0);a.add(mkVF());k.extra('vfup',a,true);const b=k.group(root,274*U,120.6*U,0);b.add(mkVF());b.rotation.z=75*PI/180;k.extra('vfup',b)}

 /* ---------- underneath: read from one photograph ---------- */
 {const g=new T.Group;root.add(g);const t=new T.Group;t.add(ring(5.2,3.2,.5,met));t.add(cyl(3.2,.1,slotM));UN(t,149,.0,-8);P('tripod',t,{zoom:6});const p=new T.Group;p.add(ring(3.2,2.4,.4,m2));p.add(cyl(2.4,.1,slotM));UN(p,134,0,-8);P('tripod',p,{zoom:6});
  const c=new T.Group;c.add(k.frame(46*U,10*U,.4*U,.5*U,.6*U,m2));c.add(rbox(30,5,.15,.8,slotM));put(c,rbox(27,3,.8,.8,met),0,0,.1);put(c,rbox(24,1.4,.9,.4,m3),0,0,.2);put(c,txt('SLIDE OPEN',2.2),0,8.4,.1);UN(c,165,0,9);P('netport',c,{zoom:6})}
}
