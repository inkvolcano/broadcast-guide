/* 3D model of the JVC GY-HD250 and GY-HD200.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the lens mount datum of the drawing (0), positive to the battery side;
   y up from the base (0) to the microphone knob (242.3); z from the lens axis, positive on the operator's side.
   Outline and fittings are measured from the external dimension drawings (GY-HD250 manual page 113, GY-HD200 page 109),
   the controls from pages 11 to 18, the opened covers from pages 34 and 40, and product photos. */
const U=1/25,OX=95,OY=115,CY=82.3;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),m1=DK('#141619',.55),m2=DK('#101214',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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
  for(const r of [rings[0],rings.at(-1)]){const c0=Math.max(...r.map(p=>p[2]))-Math.min(...r.map(p=>p[2]))<1e-6?0:2,sh=T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[c0],p[1])),[]);sh.forEach(t=>q(r[t[0]],r[t[1]],r[t[2]]))}return crease(pos,m)};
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


 const is250=model!='200';
 /* pictures of the manual turned into millimetres: operator's side (page 14), space behind the monitor (page 13), rear (page 12), front (page 11) */
 const lx=p=>(p-340)/3.28+6,ly=p=>(775-p)/3.28+12.5,PL=(o,px,py,z=42.5)=>L(o,lx(px),ly(py),z);
 const FA=(o,z,y,x)=>FN(o,x,y,z),fz=p=>(p-493)/3.07,fy=p=>CY-(p-1060)/3.07;
 const roundBtn=(r,h,m=btnM,dish)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r*.94}));if(dish)put(g,cyl(r*.42,.2,m3),0,0,h);return g};
 const collar=(r,m=mG)=>ring(r,r*.82,.8,m);
 const lerp=(T0,x)=>{if(x<=T0[0][0])return T0[0][1];for(let i=1;i<T0.length;i++)if(x<=T0[i][0]){const [a,b]=[T0[i-1],T0[i]],f=(x-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f}return T0.at(-1)[1]};
 const tilt=(face,x,y,z,a)=>{const g=new T.Group;put(face,g,x,y,z);g.rotation.x=a;return g};

 /* ---------- camera head: round on the operator's side, straight with the audio panel on the right ---------- */
 const RH=42,arc=[];for(let a=66;a>=-34;a-=5)arc.push([RH*Math.cos(a*PI/180),CY+RH*Math.sin(a*PI/180)]);
 {const S0=[[-22,122],[16,122],...arc,[35.4,55.6],[42.5,36.5],[42.5,16],[41,13.4],[38,12.5],[-26,12.5],[-29,15],[-29,40.5],[-43,40.5],[-44,42],[-44,73],[-36,115],[-33,119]];
  const rg=(x,s)=>{const b=lerp([[6,23],[9,18],[13,14.6],[18,12.5]],x);return S0.map(([z,y])=>[x,Math.max(b,70+(y-70)*s),z*s])};
  tag(flat([rg(6,.965),rg(7.6,1),rg(9,1),rg(13,1),rg(18,1),rg(64.6,1),rg(66,.98)],m1));
  /* frame at both ends of the audio panel */
  const C0=fillet([[-26,121.5],[-41,121],[-45,113],[-51,76],[-57,71],[-57,43.5],[-53.5,40.6],[-29,40.6],[-29,70]],2);
  for(const [a,b] of [[9.6,14.6],[59.4,64]])tag(flat([[a,.985],[a+.8,1],[b-.8,1],[b,.985]].map(([x,s])=>C0.map(([z,y])=>[x,80+(y-80)*s,z*s])),m1));
  /* parting lines on the operator's side */
  for(const [y,z,h] of [[55.4,35.3,.5],[34.4,42.5,.5]])L(box(58,h,.3,slotM),36.4,y,z);
  /* neck between head and recorder */
  const nk=(x,s)=>fillet([[-39,49],[-39,112],[-32,119],[32,119],[39.4,112],[39.4,49]],3).map(([z,y])=>[x,80+(y-80)*s,z*s]);tag(flat([nk(64,1),nk(70,1),nk(70.4,.97),nk(78,.97)],m2))}
 /* block on top of the head: carries the handle and the four round controls */
 {const p=fillet([[8,120],[10,139],[13.5,143.2],[77,143.2],[91,127],[100,125.4],[100,120]],3);const g=side(p,34,m1,1);g.position.z=-17*U;root.add(g)}

 /* ---------- front, page 11 ---------- */
 {const f=k.face(root,'front',0,0,0);
  FA(ring(43,29,1.6,m1),0,CY,6);FA(ring(38.6,29,1,m2),0,CY,4.6);
  FA(cyl(30,.6,'#050606'),0,CY,5);
  for(const s of [-1,1])for(const t of [-1,1]){FA(cyl(4.2,1.4,m1),s*19.4,CY+t*27.4,5);FA(k.screw(2.7*U),s*19.4,CY+t*27.4,3.6)}
  for(const s of [-1,1])FA(k.screw(2*U),s*10.8,CY+35.4,4.4);
  /* lens mount: slotted ring, screws, locating hole on top, light opening */
  FA(ring(26,15.4,1.4,met),0,CY,3.2);for(let i=0;i<8;i++){const a=PI/2+(i+(i<4?.5:.5))*PI/4*1,o=rbox(9.4,4.6,.3,1.8,'#0a0b0c');o.rotation.z=a+PI/2;if(Math.abs(Math.cos(a))<.4&&Math.sin(a)>0)continue;FA(o,-Math.cos(a)*20.6,CY+Math.sin(a)*20.6,1.7)}
  {const g=new T.Group;g.add(rbox(16.6,8,1.8,1.6,met));for(const s of [-1,1])put(g,k.screw(1.5*U),s*5.4,1.6,1.8);put(g,cyl(1.5,.2,slotM),0,1.4,1.8);FA(g,0,CY+17.6,1.8);P('mount',g,{zoom:7,at:[0,0,0]})}
  FA(ring(15.4,8.6,1,m2),0,CY,3);for(const a of [.5,2.64,4.71])FA(k.screw(1.5*U),Math.cos(a)*13,CY+Math.sin(a)*13,2);
  FA(rbox(15.6,15.6,.3,2,k.mat('#101820',{roughness:.1,metalness:.4})),0,CY,3.4);
  /* lower part with the zebra switch and the white balance button */
  const bp=[[-27,46],[-27,24],[-24,20.4],[14,20.4],[36,27],[42,36],[42,47],[36,52.5],[30,50],[22,43],[8,38.6],[-8,38.6],[-20,43]].map(([z,y])=>[z*U,y*U]);
  const g=k.plate(bp,2.4*U,m1,.6*U);FA(g,0,0,6.4);
  FA(ring(6.8,5,1.4,mG),fz(584),fy(1181),4);const a=roundBtn(4.8,3,btnM,1);FA(a,fz(584),fy(1181),4);P('awb',a,{press:1,zoom:7,n:[-1,-.1,.4]});FA(txt('AWB',1.5),fz(546),fy(1187),3.8);
  FA(k.plate([[-8.4,4.6],[8.4,4.6],[9.6,-4.4],[-9.6,-4.4]].map(p=>p.map(v=>v*U)),.4*U,m3,.2*U),0,fy(1217),4.2);FA(rbox(7,3.4,.3,1.7,slotM),0,fy(1217),3.6);
  const s=new T.Group;s.add(rbox(4,3,2.2,1.4,btnM));for(let i=-1;i<2;i++)put(s,box(.4,3,.5,mG),i*1.1,0,2.2);FA(s,1.2,fy(1217),3.5);P('zebra',s,{zoom:7,n:[-1,-.1,.3]});
  FA(txt('ZEBRA',1.3),fz(446),fy(1206),3.8);FA(txt('ON \u2013 OFF',1.2),fz(484),fy(1194),3.8);FA(txt('SKIN',1.2),fz(536),fy(1206),3.8);FA(txt('AREA',1.2),fz(536),fy(1215),3.8);
  for(const z of [-21,21])FA(k.screw(2.4*U),z,25.6-(z>0?2:0),4)}
 /* mount ring with its lever */
 {const g=new T.Group;const r=ring(30,26.4,6,mG);r.rotation.y=-PI/2;put(g,r,3.2,0,0);g.add(around(60,.2,30,5,.8,1,m1));
  const lv=skin([0,.35,.7,1].map((t,i)=>fillet([[-4.6+t*.6,-4],[-4.6+t*.6,4],[2.4,4.4],[2.4,-4.4]],1.4).map(([x,y])=>[x,y+4.4+t*2,28+t*13.6])),m1,3);g.add(lv);g.position.y=CY*U;root.add(g);P('locklever',g,{turn:1,el:'x',zoom:8,n:[-.6,.2,1],at:[-1*U,6*U,36*U]})}

 /* ---------- controls on the operator's side, page 14 ---------- */
 {const S=(o,px,y,z)=>L(o,lx(px),y,z),yk=ly(381);
  L(rbox(68,16.6,1.2,4,m2),45.6,132.4,16.8);
  const f0=ring(6.2,4.8,1.2,mG);S(f0,387,yk,17.8);const f=roundBtn(4.4,2.4,btnM,1);S(f,387,yk,17.8);P('fassist',f,{press:1,zoom:6});
  [['peaking',443],['vfbright',499]].forEach(([id,p])=>{const g=new T.Group;g.add(cyl(6,1.4,mG));put(g,cyl(5.8,7.6,btnM,{top:2.6}),0,0,1);const b=[];for(let i=0;i<30;i++){const a=i/30*2*PI;b.push([.4,3.8,.5,new T.Matrix4().makeRotationZ(a).multiply(new T.Matrix4().makeTranslation(0,4.1*U,5.2*U)).multiply(new T.Matrix4().makeRotationX(1.17))])}g.add(many(b,m3));put(g,box(.5,2,.2,W),0,1.4,8.6);S(g,p,yk,17.8);P(id,g,{turn:1,zoom:6})});
  {const g=new T.Group;g.add(cyl(6,1.2,mG));const w=k.knob(4.8*U,4.4*U,{n:14,m:btnM});put(g,w,0,0,1);S(g,555,yk,17.8);P('monitor',g,{turn:1,zoom:6})}
  for(const p of [443,499,555])for(let q=0;q<9;q++){const a=-PI/4+q*PI/2/8*3*1;S(cyl(.28,.15,W,{seg:8}),p+Math.cos(a)*7.3*3.28,yk+Math.sin(a)*7.3,18)}
  [['FOCUS ASSIST',389],['PEAKING',442],['VF BRIGHT',498],['MONITOR',553]].forEach(([l,p])=>S(txt(l,1.35),p,ly(411),18.1));
  /* a small frame turned to the round surface at the height of a picture row */
  const RD=(px,py,d=0)=>{const a=Math.asin((ly(py)-CY)/RH);const g=new T.Group;put(FL,g,lx(px),CY+Math.sin(a)*(RH+d),Math.cos(a)*(RH+d));g.rotation.x=-a;return g};
  /* user buttons in their long recess */
  {const g=RD(453,448,-.6);put(g,rbox(47,15,1.2,4,m2),0,-1.2,-.5);put(g,rbox(43,7.4,.4,3.6,m3),0,1,.6);
   [['user1',406],['user2',453],['user3',501]].forEach(([id,p],i)=>{const o=new T.Group;o.add(rbox(10.4,4.6,2.4,2.2,btnM));if(i==1)put(o,rbox(1.4,.6,.2,.3,W),0,1,2.4);put(g,o,(p-453)/3.28,1.4,.8);P(id,o,{press:1,zoom:5,n:[0,.6,.8]});put(g,txt('USER '+(i+1),1.4),(p-453)/3.28,-3.8,1.5);
    const w=[7,8,9][i];put(g,rbox(w,1.7,.1,.3,W),(p-453)/3.28,-6.2,.75);put(g,txt(['HOLD','RESET','PRESET'][i],1.2,{color:'#101214'}),(p-453)/3.28,-6.2,.95)})}
  /* ND FILTER */
  {const x=lx(376),y=ly(545);L(rbox(18.8,27.6,2.6,2,m2),x,y,40.6);const X0=(p)=>lx(p),z=43.3;L(txt('ND FILTER',1.45),x,ly(509),z);[['2',370,530],['1',370,546],['OFF',364,561]].forEach(([t,p,q])=>L(txt(t,1.5),X0(p),ly(q),z));
   L(k.frame(7*U,18.4*U,.8*U,.6*U,1*U,mG),lx(387),y,43.2);L(rbox(5.4,16.8,.3,.8,slotM),lx(387),y,43.1);const n=new T.Group;n.add(rbox(4.8,6.6,2,.5,btnM));for(const q of [-1.8,0,1.8])put(n,box(4.8,.5,.5,mG),0,q,2);L(n,lx(387),y,43.3);P('nd',n,{zoom:5})}
  /* SHUTTER dial, MENU / STATUS button */
  {const g=RD(443,517);put(g,rbox(8.6,14.6,.8,1.2,m2),0,0,0);put(g,rbox(4.6,12.4,.3,.6,slotM),0,0,.8);const w=new T.Group;const c=cyl(6.4,3,mG);c.rotation.y=PI/2;put(w,c,-1.5,0,0);const b=[];for(let i=0;i<32;i++)b.push([2.8,.6,.6,new T.Matrix4().makeRotationX(i/32*2*PI).multiply(new T.Matrix4().makeTranslation(0,6.5*U,0))]);w.add(many(b,btnM));put(g,w,0,0,-3.6);P('shutter',w,{turn:1,el:'x',zoom:6,n:[0,.2,1],at:[0,0,6*U]});
   const l=RD(443,486,.3);l.add(txt('SHUTTER',1.4));const q=RD(462,554,.3);put(q,txt('MENU',1.4),1.4,0,.3);const d=RD(443,547,.3);d.add(cyl(.8,.2,W));
   const s=RD(443,581);s.add(collar(5.9));put(s,ring(4.9,4.1,1.2,m3),0,0,.2);const u=roundBtn(4,2.2,btnM,1);put(s,u,0,0,.3);P('status',u,{press:1,zoom:5});const t=RD(444,609,.3);t.add(txt('STATUS',1.4))}
  /* format plate with the HDV and DV lamps */
  {const g=RD(520,560,.1);put(g,rbox(21.4,17,.8,1.8,m2),0,0,-.2);const lm=(id,t,y)=>{const o=new T.Group;const m=rbox(14.6,6.2,.7,.8,t=='HDV'?k.mat('#2a5f80',{roughness:.25,emissive:'#1d5a80'}):k.mat('#15191c',{roughness:.3}));o.add(m);put(o,txt(t,2.6),0,0,.95);put(g,o,0,y,.5);P(id,o,{zoom:6,at:[0,0,0]})};lm('hdvlamp','HDV',3.7);lm('hdvlamp','DV',-3.7);
   const h=RD(515,515);put(h,rbox(18.6,10.6,.6,1,m2),0,0,-.2);put(h,txt('3-CCD',2.8),0,0,.55)}
  /* gain, white balance and audio level on the sloping strip */
  {const y0=45.8,g=tilt(FL,36,y0,39.05,-.355);const G=(o,p,q,z=.1)=>put(g,o,lx(p)-36,(ly(q)-y0)*1.05,z);
   G(txt('GAIN',1.5),371,649);G(txt('WHT.BAL',1.5),411,648);
   [['gain',372,[['L',659],['M',668],['H',680]],381],['whtbal',405,[['B',661],['A',671],['PRST',680]],417]].forEach(([id,p,t,q])=>{G(rbox(3.6,8.4,.3,1.7,slotM),p,670,0);const o=new T.Group;o.add(rbox(3,3.2,1.2,1.4,mG));put(o,cyl(1.3,3.8,met),0,0,.6);G(o,p,670,.2);P(id,o,{zoom:5,n:[0,-.3,1]});t.forEach(([c,y])=>G(txt(c,1.25),q+(c=='PRST'?3:0),y))});
   [459,512].forEach((p,i)=>{const m=rbox(1.4,2.4,.6,.5,k.mat('#3a4a34',{roughness:.3,emissive:'#0c140a'}));G(m,p,643,0);P('autolamp',m,{zoom:5});G(txt('AUTO',1.35),p,653);G(txt('CH-'+(i+1),1.4),p,671)});G(txt('AUDIO',1.45),486,659);G(txt('LEVEL',1.45),486,667);
   G(rbox(35,5.6,.4,2.2,m3),486,694,-.1);
   [459,512].forEach((p,i)=>{const w=new T.Group;w.add(cyl(6.6,2.6,btnM));const b=[];for(let q=0;q<30;q++){const a=q/30*2*PI;b.push([.6,.8,2.4,new T.Matrix4().makeTranslation(Math.cos(a)*6.7*U,Math.sin(a)*6.7*U,1.3*U)])}w.add(many(b,rub));L(w,lx(p),34.4,40.8);P('level'+(i+1),w,{turn:1,zoom:6,n:[0,.3,1],at:[0,4*U,3*U]})})}
  /* power and record, on a raised plate that hides the lower half of the level knobs */
  L(side([[7,14],[8,12.8],[64,12.8],[65.4,14],[65.4,33.6],[64,34.4],[8,34.4],[7,33.6]],1.8,m1,.5),0,0,42.2);
  PL(txt('ON',1.6),375,717,44.2);PL(txt('OFF',1.6),428,717,44.2);PL(txt('POWER',1.6),402,762,44.2);PL(txt('REC',1.6),484,763,44.2);
  PL(rbox(14.6,11,.8,5.4,m3),401,733,43.7);PL(k.frame(14.6*U,11*U,1*U,.9*U,5.4*U,mG),401,733,43.9);PL(rbox(8.4,3.8,.3,1.8,slotM),401,733,44.4);{const g=new T.Group;g.add(rbox(4.2,3.4,1.6,1.6,mG));put(g,cyl(1.3,3.6,met),0,0,.6);PL(g,398,733,44.5);P('power',g,{zoom:6})}
  PL(collar(7.2,m3),484,733,43.9);PL(collar(5.6),484,733,44.1);const r=roundBtn(4.4,2.6,btnM,1);PL(r,484,733,44.1);P('rec',r,{press:1,zoom:6})}

 /* ---------- recorder part ---------- */
 {const S=(s,b=0)=>fillet([[-30,125],[-39,121.6],[-43,114],[-43,48],[-39,43],[39,43],[43,48],[43,114],[39,121.6],[30,125]],3).map(([z,y])=>[y,z]);
  const rg=(x,s,q=0)=>S().map(([y,z])=>[x+q*Math.sqrt(Math.max(0,1-((y-83)/44)**2)),83+(y-83)*s,z*s]);
  tag(flat([rg(76,.965),rg(78,1),rg(120,1),rg(196,1),rg(200,.985,3),rg(203,.95,3)],m1))}

 /* ---------- monitor and the keys behind it, page 13 ---------- */
 {const bay=new T.Group;root.add(bay);const F=k.face(bay,'left',0,0,0),dx=p=>95+(p-240)/5.84,dy=p=>120.6-(p-238)/5.84,B0=(o,p,q,z=43.3)=>put(F,o,dx(p),dy(q),z);
  B0(rbox(87,74,.5,4,m2),494,465,42.8);B0(rbox(20,72,.5,3,m1),815,465,42.9);B0(box(.8,76,.4,slotM),750,465,43.2);
  const fr=(a,b,c,d,l,lxp)=>{B0(k.frame((c-a)/5.84*U,(d-b)/5.84*U,.2*U,.35*U,.5*U,W),(a+c)/2,(b+d)/2);B0(box(l.length*1.42+1.4,1.8,.6,m2),lxp,b,43.6);B0(txt(l,1.75),lxp,b,44.1)};
  fr(333,402,510,483,'LCD BRIGHT',425);fr(333,500,510,618,'AUDIO SELECT',421);fr(522,500,734,618,'TC',622);
  const key=(id,p,q)=>{const g=new T.Group;g.add(rbox(7.4,4.9,1.8,1.4,btnM));B0(k.frame(8.2*U,5.7*U,.9*U,.6*U,1.6*U,mG),p,q);B0(g,p,q);P(id,g,{press:1,zoom:5})};
  key('lcdbright',378,453);key('lcdbright',470,453);B0(txt('\u2212',2.2),378,426);B0(txt('+',2.2),470,424);key('camvtr',654,453);B0(k.frame(19.4*U,5*U,.2*U,.3*U,.2*U,W),653,415);B0(txt('CAM/VTR',2),653,415);
  B0(k.frame(28.4*U,11.4*U,.5*U,.5*U,2*U,mG),618,321);B0(k.screw(1*U),687,321);
  const sw=(id,p,q,n,up)=>{B0(k.frame(6.4*U,(n==3?10:7.8)*U,.6*U,.5*U,1*U,mG),p,q);B0(rbox(5.6,n==3?9.2:7,.3,.6,slotM),p,q);const g=new T.Group;g.add(rbox(5,3,1.7,.4,met));put(g,box(5,.35,.4,m3),0,0,1.6);B0(g,p,dy(0)&&q-up*5.84,43.5);P(id,g,{zoom:4})};
  sw('asel1',378,567,2,1.6);sw('asel2',470,567,2,1.6);sw('tcdisp',562,567,2,1.6);sw('tcgen',654,573,3,2.7);
  [['CH-1',380,533],['CH-2',470,533],['AUTO',421,556],['MANU',422,577],['DISPLAY',573,533],['GENE.',657,532],['TC',595,554],['UB',597,577],['FREE',693,553],['REC',690,573],['REGEN',699,592]].forEach(([l,p,q])=>B0(txt(l,1.6),p,q));
  for(const q of [282,650])B0(k.screw(2.6*U),802,q,43.3);
  B0(ring(6.7,5,.8,mG),807,465);{const c=cyl(3.4,.6,m3);B0(c,807,465)}
  k.extra('lcd',bay);
  /* hinge and the door: origin at the hinge */
  const door=(closed)=>{const g=new T.Group,W0=97,H=71,o=k.face(g,'left',0,0,0);
   const P0=fillet([[2,-H/2],[W0-10,-H/2],[W0-3,-H/2+8],[W0,-H/2+24],[W0,H/2-24],[W0-3,H/2-8],[W0-10,H/2],[2,H/2]],4);const pl=(s,z)=>P0.map(([x,y])=>[W0/2+(x-W0/2)*s,y*s,z]);g.add(flat([pl(.985,-2.2),pl(1,-1.4),pl(1,2.4),pl(.985,4.4),pl(.95,5.6)],m1));
   put(o,k.frame(82*U,48*U,.3*U,.3*U,5*U,m3),44,3,5.5);put(o,rbox(31,8,.4,.6,k.mat('#c9ccca',{roughness:.4,metalness:.3})),63,-16.6,5.4);put(o,txt(is250?'GY-HD250':'GY-HD200',2.6,{color:'#17191b'}),63,-16.6,5.95);
   if(!closed){const i=k.face(g,'right',0,0,0);put(i,rbox(79,59,.5,1.6,'#0a0b0c'),-47,0,2.1);const s=k.screen(71*U,53.2*U,800,(c,w,h,st)=>{const v=st.cam||{};drawScreen(c,w,h,{...v,dark:!!v.lcdoff})});put(i,s,-47,0,2.75);P('lcd',s,{zoom:10})}
   const c=new T.Group;c.add(rbox(6,14,1.4,.8,m2));for(let j=0;j<3;j++)put(c,box(.5,12,.5,mG),-1.4+j*1.4,0,1.4);put(o,c,W0-2.4,0,4.2);P('lcdlock',c,{zoom:6});
   return g};
  L(rbox(18,27,3.6,2.4,m2),88.6,ly(545),43.4);{const h=cyl(3,24,mG);h.rotation.x=PI/2;put(root,h,97.4,94.6,46.6)}
  const cl=door(true);put(root,cl,98,81,45);k.extra('lcd',cl,true);P('lcd',cl,{zoom:11,at:[46*U,0,5*U]});
  const op=new T.Group;op.add(door(false));op.rotation.y=-1.92;put(root,op,97.4,81,50);k.extra('lcd',op)}

 /* ---------- strip above the monitor, page 18 ---------- */
 {const g=k.group(root,0,125*U,0),f=k.face(g,'top',0,0,0),z0=26.6,Q=(o,x,z,h=0)=>put(f,o,x,-z,h),px=p=>(p-411)/3.2;
  Q(rbox(78,9.4,.9,4.6,m2),147,z0,-.2);
  for(const [id,p,l] of [['monsel',816,1],['display',869,0],['vtrlamp',911,2],['fullauto',960,1]]){const x=px(p);let o;if(l==1){Q(rbox(12.6,4.8,.3,.6,slotM),x,z0,.6);o=new T.Group;o.add(rbox(6,4.2,1.8,.4,btnM));for(let i=-2;i<3;i++)put(o,box(.4,4.2,.5,mG),i*1.1,0,1.8);Q(o,x+(id=='monsel'?0:-2.4),z0,.8)}else if(l==0){o=rbox(5.4,4.6,2.2,.7,btnM);Q(o,x,z0,.6)}else{o=rbox(2,4,.7,.4,k.mat('#6a2020',{emissive:'#2a0505',roughness:.3}));Q(o,x,z0,.6)}P(id,o,{press:l==0,zoom:5,n:[0,1,.4]})}
  const t=(s,x,z=32.4,h=1.25)=>Q(txt(s,h),x,z,.15);t('MONITOR SELECT',px(816),34);t('DISPLAY',px(869));t('VTR',px(911));t('FULL AUTO',px(960),34)}
 /* operation cover with the four tape buttons beneath it */
 {const f=k.face(root,'top',0,0,0),T1=(o,x,z,y)=>put(f,o,x,-z,y);T1(rbox(60,17.4,2.6,2,m2),155.5,5,124.6);
  const c=new T.Group;put(root,c,155.5,127.2,5);const cf=k.face(c,'top',0,0,0);put(cf,rbox(57,14.6,2,1.8,m1),0,0,0);put(cf,rbox(46,9.4,.4,1,m3),0,-1.4,1.9);put(cf,rbox(38,3.2,1.2,.6,mG),0,-5,1.9);k.extra('keys',c,true);P('opcover',c,{zoom:8,n:[0,1,.3]});
  const o=new T.Group;root.add(o);const of=k.face(o,'top',0,0,0);put(of,rbox(56,13.4,.4,2,m3),155.5,-5,127.1);
  [['stop','\u25A1','STOP',1104],['rew','\u25C1\u25C1','REW',1163],['play','\u25B7 \u2759\u2759','PLAY/STILL',1222],['ff','\u25B7\u25B7','FF',1281]].forEach(([id,s,l,p])=>{const x=155.5+(p-1192)/4.45,b=new T.Group;b.add(rbox(9.4,6,2,1.6,btnM));const g=txt(s,2);g.rotation.z=-PI/2;put(b,g,0,0,2.2);put(of,b,x,-6,127.5);P(id,b,{press:1,zoom:5,n:[0,1,.2]});const t=txt(l,1.15);put(of,t,x,-10.6,127.8)});
  const q=new T.Group;put(o,q,155.5,127.4,-10.6);const qf=k.face(q,'top',0,0,0);put(qf,rbox(57,14.6,2,1.8,m1),0,0,0);put(qf,rbox(46,9.4,.4,1,m3),0,-1.4,1.9);P('opcover',q,{zoom:8,n:[0,1,-.3]});k.extra('keys',o);
  for(const z of [-10,10]){const g=new T.Group;g.add(ring(4.4,2.4,1.2,mG));put(g,k.screw(2*U),0,0,.2);T1(g,193,z,125)}
  {const g=k.group(root,0,0,0);g.add(flat([-15,-29.5].map(z=>fillet([[124,124],[129,130.6],[174,130.6],[180,124]],1).map(([x,y])=>[x,y,z])),m2))}
  T1(rbox(44,8,.5,3,m3),152,-22,130.5);T1(rbox(14,4.4,.3,1.6,slotM),140,-22,131);const e=new T.Group;e.add(rbox(8,4,2,.6,btnM));for(let i=-2;i<3;i++)put(e,box(.4,4,.5,mG),i*1.3,0,2);T1(e,142,-22,131.1);P('eject',e,{zoom:6,n:[0,1,-.3]});{const l=rbox(4,1.8,.5,.4,k.mat('#6a3a10',{emissive:'#2a1204',roughness:.3}));T1(l,155.4,-22,131);P('ejectlamp',l,{zoom:5,n:[0,1,-.3]});const t=txt('EJECT',1.6);t.rotation.z=PI;T1(t,166,-22,131.2)}}

 /* ---------- right side of the recorder: cassette cover, video, audio and IEEE1394 ---------- */
 {const cw=101,ch=79,cx=127.6,cy=83;
  const face=(f,z)=>{put(f,rbox(cw,ch,4.4,4,m1),0,ch/2,z);put(f,k.frame(72*U,57*U,.4*U,.4*U,4*U,m2),0,ch/2-2.6,z+4.3);
   {const p=[];for(let i=0;i<9;i++)for(let j=0;j<2;j++)put(f,cyl(.95,.2,slotM,{seg:10}),(i-4)*2.5,ch/2+29.6+j*1.6,z+4.35)}
   for(const s of [-1,1]){put(f,ring(2.9,1.6,.4,m2),s*36,ch/2+23,z+4.3);put(f,cyl(1.6,.2,slotM),s*36,ch/2+23,z+4.3)}
   put(f,rbox(69,18,.5,1.6,m2),0,ch/2+4.8,z+4.2);put(f,rbox(65,11,.5,1,k.mat('#aab0b2',{roughness:.35,metalness:.5})),0,ch/2+6.6,z+4.5);put(f,txt('HDV 720P',2.6,{color:'#17191b'}),-20,ch/2+6.6,z+5.15);put(f,txt(is250?'GY-HD250':'GY-HD200',2.6,{color:'#17191b'}),18,ch/2+6.6,z+5.15)};
  const g=new T.Group;put(root,g,cx,cy-ch/2,-43);face(k.face(g,'right',0,0,0),0);k.extra('tape',g,true);P('cassette',g,{zoom:12,n:[0,0,-1],at:[0,ch/2*U,-5*U]});
  /* opened: the cover leans out with the cassette holder */
  const o=new T.Group;root.add(o);const f=k.face(o,'right',0,0,0);put(f,rbox(cw-4,ch-4,.4,3,'#070808'),-cx,cy,43);
  const d=new T.Group;put(o,d,cx,cy-ch/2,-45);d.rotation.x=-.42;const df=k.face(d,'right',0,0,0);face(df,6);
  put(df,rbox(82,46,1.4,1,met),0,ch/2-8,-10);put(df,rbox(82,3,12,.8,met),0,ch/2-32,-9);for(const s of [-1,1])put(df,rbox(2,40,12,.6,met),s*41,ch/2-10,-9);
  {const c=new T.Group;put(c,rbox(66,48,12.2,1.6,k.mat('#26292c',{roughness:.5})),0,0,0);put(c,rbox(52,18,.4,1,k.mat('#5b6468',{roughness:.12,metalness:.2})),0,5,12.1);put(c,rbox(58,8,.3,.6,k.mat('#d8dad4',{roughness:.8})),0,-13,12.1);put(c,rbox(7,1.4,4,.4,k.mat('#c9cbc7')),-26,24.2,4);put(df,c,0,ch/2+8,-8.4);P('tape',c,{zoom:9,n:[0,.6,-1],at:[0,6*U,-12*U]})}
  P('cassette',d,{zoom:12,n:[0,0,-1],at:[0,ch/2*U,-11*U]});k.extra('tape',o)}
 {const x=192;R(rbox(22.4,73,1.6,4,m2),x,82,-42.6);R(box(20,.6,.4,slotM),x,73.4,-44.1);const z=-44.1;
  for(const [id,y] of [['videoout',111],['aout',97],['aout',82.6]]){const j=new T.Group;j.add(ring(4.9,3.8,1.6,met));put(j,ring(3.7,2.6,5.4,met),0,0,0);put(j,cyl(2.6,1,'#e6e4dc'),0,0,0);put(j,cyl(1.2,.3,slotM),0,0,1);R(j,x+2,y,z);P(id,j,{zoom:6})}
  R(cyl(1.2,.3,slotM),x+6,104.6,z);R(k.screw(1.4*U),x-6,51,z);
  const v=(s,y)=>{const t=txt(s,1.7);t.rotation.z=PI/2;R(t,x-7.4,y,z-.15)};v('VIDEO',111);v('CH2\u2013AUDIO OUT\u2013CH1',90);v('IEEE1394',60);
  {const j=new T.Group;j.add(k.plate([[-3.4,9.6],[3.4,9.6],[3.4,6.4],[5.4,4],[5.4,-5],[3.4,-7.4],[3.4,-9.6],[-3.4,-9.6],[-3.4,-7.4],[-5.4,-5],[-5.4,4],[-3.4,6.4]].map(p=>p.map(v=>v*U)),1.2*U,mG,.2*U));const o=[[-2.6,4.6],[-1.6,5.6],[1.6,5.6],[2.6,4.6],[2.6,-5.6],[-2.6,-5.6]];put(j,k.plate(o.map(([a,b])=>[a*U*1.35,b*U*1.15]),1*U,met,.1*U),0,0,1.2);put(j,k.plate(o.map(p=>p.map(v=>v*U)),.1*U,slotM),0,0,2.2);put(j,box(1.2,8,.6,mG),0,-.2,2.2);R(j,x+2,59.6,z);P('ieee',j,{zoom:6})}}

 /* ---------- right side of the head, page 16 ---------- */
 /* viewfinder connector and cable clip on the handle block */
 {const g=new T.Group;put(g,cyl(10.6,11,m1),0,0,0);put(g,ring(9.4,7.6,1.6,mG),0,0,10.6);put(g,cyl(7.6,.3,slotM),0,0,10.6);
  if(is250){for(let i=0;i<6;i++){const a=i/6*2*PI+.5;put(g,cyl(.8,.8,gold,{seg:10}),Math.cos(a)*4,Math.sin(a)*4,10.9)}}else{put(g,rbox(9,3,1.4,.4,m3),0,0,10.8);for(let i=0;i<20;i++)put(g,box(.4,.6,.3,gold),(i%10-4.5)*.8,i<10?.7:-.7,12.2)}
  R(g,41,130,-17);P('vfconn',g,{zoom:7,at:[0,0,12*U]});R(rbox(22,14,12,2,m1),41,123,-17);
  R(rbox(10.4,18.6,2.4,1,m2),66.5,130.6,-17);const c=new T.Group;for(const y of [-6.2,0,6.2])put(c,rbox(10,2.2,6,.8,mG),0,y,0);R(c,66.5,130.6,-19.2)}
 /* recessed audio panel between the frames: leans outwards towards the bottom */
 {const g=k.group(FR,-37*U,94*U,40*U);g.rotation.x=-.187;const Q=(o,x,y,z=0)=>put(g,o,37-x,y-94,z);
  Q(rbox(44,43,.6,1.4,m2),37,94,-.2);
  /* memory card cover, closed and open (page 34) */
  const a=rbox(43,10.4,1.8,1.2,m1),A=new T.Group;A.add(a);put(A,txt('SD',3),0,0,1.95);Q(A,37,110.4,.3);P('sdcover',A,{zoom:7});k.extra('sd',A,true);
  const o=new T.Group;put(g,o,0,0,0);const q=(m,x,y,z)=>put(o,m,37-x,y-94,z);q(rbox(42,9.8,.3,1,slotM),37,110.4,.4);q(rbox(27,2.8,.4,.4,m3),40,111.6,.6);{const c=new T.Group;c.add(box(24,2.1,14,k.mat('#23476f',{roughness:.5})));put(c,box(16,.1,9,'#e6e8e2'),0,1.1,1);q(c,40,111.6,7);P('sdcard',c,{zoom:6,n:[0,.8,-1]})}
  {const d=new T.Group;put(d,rbox(43,10.4,1.8,1.2,m1),0,-5.2,-.9);q(d,37,105.2,1.4);d.rotation.x=.35;P('sdcover',d,{zoom:7})}k.extra('sd',o);
  Q(txt('CH-2 INPUT',1.6),39,103.4,.5);Q(txt('INPUT2',1.3),49.4,99.4,.5);Q(txt('INPUT1',1.3),28.6,99.4,.5);
  Q(rbox(8,4.2,.3,2,slotM),39,99.4,.4);const s=new T.Group;s.add(rbox(3.6,3.4,1.2,1.6,mG));put(s,cyl(1.3,3.2,met),0,0,.5);Q(s,37.2,99.4,.6);P('ch2in',s,{zoom:5});
  Q(k.frame(35*U,16.4*U,.2*U,.3*U,2*U,W),39.2,86.6,.5);Q(box(16,2,.7,m2),39.2,94.8,.45);Q(txt('AUDIO INPUT',1.5),39.2,94.8,1.25);
  [['LINE',91],['MIC',88.2],['MIC+48V',85.4]].forEach(([t,y])=>Q(txt(t,1.3),39.2,y,.5));
  for(const [id,x,l] of [['asrc2',50.2,'INPUT2'],['asrc1',28.2,'INPUT1']]){Q(rbox(4.2,9.4,.3,2,slotM),x,88.2,.4);const s=new T.Group;s.add(rbox(3.4,3.4,1.2,1.6,mG));put(s,cyl(1.3,3.2,met),0,0,.5);Q(s,x,88.2,.6);P(id,s,{zoom:5});Q(txt(l,1.4),x,80.4,.5);Q(box(.25,2.4,.1,W),x,77.8,.5)}}
 /* audio block with two XLR sockets */
 {tag(flat([9.6,64].map(x=>fillet([[-40,72.6],[-55.4,72.6],[-57,71],[-57,42.4],[-55.4,40.6],[-40,40.6]],1).map(([z,y])=>[x,y,z])),m1));R(rbox(51,26,.5,1,m2),37,56.4,-57);
  [['input2','INPUT2',48.9],['input1','INPUT1',24.4]].forEach(([id,l,p])=>{const x=k.xlr(3,{r:10.4*U,a:PI/2+PI/3});const h=new T.Group;h.add(x);put(h,rbox(8,3.4,3,1.2,mG),0,11,.2);R(h,p,55.8,-57.3);P(id,h,{zoom:6})});for(const [x,y] of [[59.3,66],[33.8,66],[39.6,46.4],[14,46.4]])R(k.screw(1.9*U),x,y,-57.3)}
 /* LENS connector: faces forward below the audio block */
 {const yc=25.4,zc=-41.6;const s=side(fillet([[45.4,12.8],[45.4,38.6],[58,38.6],[64,34],[66.6,25],[64,17],[58,12.8]],4),23.4,m1,1.4);s.position.z=(zc-11.6)*U;root.add(s);
  const g=new T.Group,c=k.face(g,'front',0,0,0);put(c,ring(9.6,8.2,6.6,met),0,0,0);put(c,cyl(8.2,3,m3),0,0,0);for(let i=0;i<12;i++){const n=i<9,a=n?i/9*2*PI:(i-9)/3*2*PI,r=n?5.6:2.1;put(c,cyl(.6,1,gold,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,3)}put(c,box(2,1.2,3,met),0,7.4,3);put(root,g,45.4,yc,zc);P('lensconn',g,{zoom:7,n:[-1,-.1,-.6],at:[-5*U,0,-6*U]});R(txt('LENS',2),55,yc,-53.4);
  R(rbox(26,5.4,12,1,m2),32,37.6,-41);
  const h=new T.Group;put(h,box(1,8,5,met),0,0,-1);put(h,box(5,1,5,met),-2,-4,-1);put(h,box(1,3.4,5,met),-4.4,-2.8,-1);put(root,h,7,70,-60);put(root,rbox(5,8,3,1,m2),9,70,-56);P('lensclamp',h,{zoom:6,n:[-.5,0,-1]})}

 /* ---------- rear part with the terminals, pages 17 and 113 ---------- */
 {const q=fillet([[205,46],[203,121],[205.6,130],[210,132.4],[246,146.6],[251,146.6],[256.4,144],[274.6,41.4],[213,41.4]],3),f=(y,t)=>y<133.5?y:133.5+(y-133.5)*t;
  const rg=(z,t,s=1)=>q.map(([x,y])=>[238+(x-238)*s,f(y,t),z]);tag(flat([rg(-42,.3,.99),rg(-41,.42),rg(-33,1),rg(33,1),rg(41,.42),rg(43,.3,.99)],m1));
  /* cooling ribs on top */
  {const g=k.group(root,205*U,132.6*U,0);g.rotation.z=.378;const t=k.face(g,'top',0,0,0);put(t,rbox(42,31,1,1,m2),17,0,-.6);for(let i=0;i<7;i++)put(t,rbox(37,2.2,2.2,.8,m1),15,-12.9+i*4.3,0)}
  const Q=(o,x,y,z=-46.2)=>R(o,x,y,z),tx=(s,x,y,h=1.45,z=-46.45)=>Q(txt(s,h),x,y,z);
  const low=fillet([[260,113.4],[211,113.4],[215.6,72],[216.4,44],[267,44],[267.6,60],[265,84]].map(([x,y])=>[-x,y]),3).map(p=>p.map(v=>v*U));{const g=k.plate(low,5*U,m1,1*U);const h=k.group(FR,0,0,41.4*U);h.add(g)}
  const bncG=()=>{const g=new T.Group;g.add(ring(8.8,7,1.4,mG));put(g,cyl(6.9,.5,m3),0,0,0);put(g,ring(4.8,3.9,7.6,met),0,0,.4);put(g,cyl(3.9,1,'#e4e2da'),0,0,1);put(g,ring(1.7,.7,4.6,'#e4e2da'),0,0,1);put(g,cyl(.7,4.6,gold),0,0,1);for(const y of [-1,1])put(g,box(1.6,1.8,1.6,met),0,y*5.1,5);return g};
  const bn=(id,x,y)=>{const o=bncG();Q(o,x,y);P(id,o,{zoom:6})};
  const slide=(id,x,y,z,s0)=>{Q(rbox(7.4,5.6,.3,.6,slotM),x,y,z);const s=new T.Group;s.add(rbox(4,4.8,1.6,.4,btnM));for(let i=-1;i<2;i++)put(s,box(.4,4.8,.5,mG),i*1.2,0,1.6);Q(s,x+s0,y,z-.2);P(id,s,{zoom:5})};
  if(is250){Q(rbox(45,11.4,1.6,2.4,m2),232,122.4,-41);Q(k.frame(45*U,11.4*U,.7*U,.8*U,2.4*U,mG),232,122.4,-42.4);
   [['gensel',247.4,'GENLOCK','AUX IN'],['tcsel',231.8,'PB PR','TC'],['ieeesel',216.2,'HDV','DV']].forEach(([id,x,a,b],i)=>{slide(id,x,122.4,-42.7,1.6);tx(a,x+(i?3.4:3.6),129.6,i?1.35:1.15,-42.4);tx(b,x-(i?3.4:4),129.6,i?1.35:1.15,-42.4)});tx('IEEE1394',216,131.7,1.2,-42.4);
   bn('genlock',248.4,101.4);bn('sdi',250,79.6);bn('ty',226,99);bn('tpb',227.6,80.6);bn('tpr',229.2,62.2);
   tx('GENLOCK/AUX IN',243,111.4,1.4);tx('Y',217.6,107,1.6);tx('HD/SD',257,90.4,1.3);tx('SDI',257,88,1.3);tx('PB / TC IN',233,90,1.3);tx('PR / TC OUT',235.6,71.4,1.3);tx('REMOTE',254,69.4,1.35)}
  else{slide('ieeesel',217.5,122,-41.9,1.6);tx('HDV    DV',217.5,127.4,1.35,-42.4);tx('IEEE1394',229,122,1.35,-42.4);
   for(let i=0;i<10;i++)Q(rbox(14,1.6,.3,.7,slotM),248+i*.45,105.6-i*3.6,-46.3);
   bn('ty',228.6,96);bn('tpb',230.4,78.6);bn('tpr',232.4,61.4);tx('Y',218.4,101,1.6);tx('PB',220,83.6,1.6);tx('PR',222,66.4,1.6);tx('REMOTE',255,68.8,1.35)}
  {const g=new T.Group;g.add(ring(10.6,8.8,1.8,mG));put(g,ring(8.6,6.4,1.4,m3),0,0,0);const c=k.round(6.4*U,6);put(g,c,0,0,.4);Q(g,251.6,57);P('remote',g,{zoom:6})}
  /* DC INPUT on its slanted face */
  {const pr=[[268,-38],[268,-46.4],[248,-56.6],[226,-45],[226,-38]],pos=[],Y0=16,Y1=41.4;tag(flat([Y0,Y1].map(y=>pr.map(([x,z])=>[x,y,z])),m2));
   const w=[[247,41.4],[212,41.4],[241,16.2],[247,16.2]].map(([x,y])=>[-x*U,y*U]);const h=k.group(FR,0,0,40*U);h.add(k.plate(w,3*U,m1,.5*U));
   const g=k.group(root,258*U,28.6*U,-51.5*U);g.rotation.y=PI-.471;put(g,rbox(20.6,24,.8,1,m2),0,0,-.2);const x=k.xlr(4,{r:8.3*U,a:PI/4+PI/2,male:1});put(g,x,0,0,.8);P('dcin',x,{zoom:6});for(const s of [-1,1])put(g,k.screw(2*U),s*7.6,s*9.4,.6);
   const l=k.group(root,238*U,28.6*U,-51.3*U);l.rotation.y=PI+.486;put(l,txt('DC INPUT',1.7),1.4,6,.3);if(is250)put(l,txt('STUDIO',1.6),1.4,-5,.3)}
  /* foot of the rear part */
  tag(flat([[243,1],[243.4,1],[267.6,1],[268,1]].map(([x])=>fillet([[-50.6,16.6],[-50.6,3],[-48,1],[-29,1],[-29,16.6]],2).map(([z,y])=>[x,y,z])),m2));tag(flat([243,268].map(x=>fillet([[14,42],[14,1.4],[-29.4,1.4],[-29.4,42]],1.6).map(([z,y])=>[x,y,z])),m1));tag(flat([222,268].map(x=>fillet([[36,42],[36,30],[14,27],[14,42]],1.6).map(([z,y])=>[x,y,z])),m1));
  R(k.screw(1.6*U),265.2,4.2,-50.7);{const g=rbox(24,40,1,2,m3);UN(g,255.4,1.5,-8);P('rearfoot',g,{zoom:9,n:[.2,-1,0]});UN(cyl(3.2,.6,slotM),255.4,1,-8)}
  if(is250){const g=new T.Group;const c=k.face(g,'front',0,0,0);put(c,ring(9.6,7.8,3,met),0,0,0);put(c,k.round(7.4*U,10),0,0,.6);put(root,g,243,12.4,-39.6);P('studio',g,{zoom:6,n:[-1,-.1,-.5]});put(root,rbox(1,1,1,.2,m2),243,12,-39)}}
 /* battery adapter plate: leans 10 degrees */
 {const SG=new T.Group,TH=.176;put(root,SG,277,28,0);SG.rotation.z=TH;const pl=(x0,x1,y0,y1,z0,z1,m,c=4)=>{const r=(x,q)=>fillet([[z1-q,y0+q],[z1-q,y1-q],[z0+q,y1-q],[z0+q,y0+q]],c).map(([z,y])=>[x,y,z]);const o=flat([r(x0,.8),r(x0+.8,0),r(x1-.8,0),r(x1,.8)],m);SG.add(o)};
  pl(-2,3.6,1,119,-37,39,m2);pl(3.6,7.4,0,120,-39,41,m1);pl(7.4,8.6,1.4,118.6,-37.8,39.8,m3);pl(8.6,20,-1,121,-39,41,m1);
  const f=k.face(SG,'rear',0,0,0),Q=(o,z,y,x=20)=>put(f,o,-z,y,x);const g=new T.Group;SG.add(g);const h=k.face(g,'rear',0,0,0);put(h,k.frame(73*U,114*U,.5*U,.4*U,4*U,m2),-1,60,20);
  for(const [z,y] of [[25,107],[-27,64],[25,21]]){const o=new T.Group;o.add(ring(5.2,4,.9,met));put(o,cyl(4.1,.2,slotM),0,0,.1);put(o,rbox(3.6,7,.3,1.5,slotM),0,-6,.1);put(h,o,-z,y,20)}
  P('battery',g,{zoom:12,n:[1,.2,0],at:[20*U,60*U,0]})}

 /* ---------- underside ---------- */
 {const ft=new T.Group;put(ft,box(48,3.6,60,mG),0,10.6,0);for(const z of [-28.6,29.6])put(ft,box(44,9,5,mG),0,4.5,z);{const w=flat([18,-21].map(x=>[[-23,9],[23,9],[17,1],[-17,1]].map(([z,y])=>[x,y,z])),k.mat('#5d6265',{metalness:.7,roughness:.5}));ft.add(w)}
  put(ft,flat([[-47,1],[-42.4,.0],[-38,0]].map(([x])=>[[-23,9],[-23,17.4],[23,17.4],[23,9]].map(([z,y])=>[x,y,z])),mG),0,0,0);for(const z of [-19,19]){const s=k.screw(2.4*U);const q=k.face(ft,'front',0,0,0);put(q,s,z,13,47)}
  put(root,ft,40.3,0,0);P('foot',ft,{zoom:9,n:[0,-1,.1]})}
 {const S0=[[70,14.4],[73,12.5],[101,12.5],[112,14],[165,14],[180,12.5],[207,12.5],[211,15],[211,20.6],[189.6,42.4],[86,42.4],[82,38]];const g=new T.ExtrudeGeometry(poly(fillet(S0,5)),{depth:52*U,bevelEnabled:true,bevelThickness:9*U,bevelSize:4*U,bevelOffset:-4*U,bevelSegments:5,curveSegments:8});g.translate(0,0,-26*U);const h=new T.Group;h.add(k.mesh(g,rub));root.add(h);P('pad',h,{n:[0,-.4,1],zoom:10,at:[140*U,26*U,35*U]});
  for(const x of [86,196])UN(rbox(25,40,2,3,m3),x,12.6,0);
  const b=new T.Group;b.add(rbox(16.6,11.6,2.4,.8,mG));for(let i=0;i<3;i++)put(b,box(15,.5,.6,m3),0,3.6-i*3.6,2.4);R(b,114,36,-35.4);P('padslide',b,{press:1,zoom:7})}

 /* ---------- handle: outline from the side view on page 113 ---------- */
 {const sec=(x,y,h,zr,zl,a,e=3.2)=>Array.from({length:40},(_,i)=>{const t=i/40*2*PI,c=Math.cos(t),s=Math.sin(t),z=Math.sign(c)*Math.abs(c)**(2/e),v=Math.sign(s)*Math.abs(s)**(2/e);return [x-Math.sin(a)*v*h,y+Math.cos(a)*v*h,z>0?z*zl:z*zr]});
  const sw=(J,m)=>skin(J.map(([A,B1,zr,zl])=>{const dx=A[0]-B1[0],dy=A[1]-B1[1];return sec((A[0]+B1[0])/2,(A[1]+B1[1])/2,Math.hypot(dx,dy)/2,zr,zl??zr,Math.atan2(-dx,dy))}),m,3);
  const g=new T.Group;g.add(sw([[[88,128],[92,143],14],[[104,130],[100,144],14],[[114,134],[102,146],14],[[122,141],[102.4,149],13.6],[[126,152],[102.4,154],13.4],[[126,168],[102.4,168],13.4],[[124,179],[101,173],13.4],[[117,189.6],[97.6,177],13.4],[[106,195.6],[92,178.3],13.2],[[92,197.4],[84,177.8],13.2],[[60,198.2],[60,176.4],13],[[20,198.4],[20,175.6],13],[[0,198.6],[0,175.8],13.2],[[-14,199.2],[-12,177],14.6],[[-24,200.4],[-22,180.4],16],[[-36,202.4],[-32,179],16],[[-54,206],[-54,177],16]],m1));root.add(g);P('handle',g,{zoom:13,at:[60*U,190*U,13*U],n:[0,.4,1]});
  /* front leg and lower rail */
  tag(sw([[[-50,176],[-35,178],12.6],[[-48,165],[-35.4,165],12.6],[[-44,153],[-31,157],12.6],[[-36,141],[-24,149],12.6],[[-26,132.4],[-18,143.4],12.6],[[-14,129],[-11,142.2],12.6],[[0,128.8],[0,142],12.6],[[16,128.8],[16,142],12.6]],m1));
  /* rear face of the post: back tally lamp and the two headphone sockets, page 12 */
  const f=k.face(root,'rear',0,0,0);
  {const o=k.group(root,119.4*U,188.4*U,0);o.rotation.z=.62;const q=k.face(o,'rear',0,0,0);put(q,ring(4.2,2.9,1.8,mG),0,0,.4);const t=k.mesh(new T.SphereGeometry(2.8*U,24,12,0,2*PI,0,PI/2),k.mat('#7c1a1c',{emissive:'#300608',roughness:.25}));t.rotation.x=PI/2;put(q,t,0,0,1);P('backtally',t,{zoom:7})}
  put(f,rbox(13,33,1.8,6.4,m2),0,157,125.4);for(const y of [164.4,150]){const j=new T.Group;j.add(ring(3.2,1.8,1.4,met));put(j,cyl(1.8,.2,slotM),0,0,.2);put(f,j,0,y,127.1);P('phones',j,{zoom:6})}
  /* hooks for the shoulder belt */
  const hook=(x,y,z)=>{const g=new T.Group;put(g,rbox(15.6,3.4,5.4,.8,m2),0,-3,0);put(g,rbox(12,1.4,1.4,.5,met),0,4.4,z>0?1.6:-1.6);for(const s of [-1,1])put(g,rbox(1.4,8,1.4,.5,met),s*5.4,.6,z>0?1.6:-1.6);put(root,g,x,y,z);P('belt',g,{zoom:7,n:[0,.6,Math.sign(z)]})};hook(100,136,-16.8);hook(-75,212.6,17.4);
  /* cheek pad with the speaker, held by two set screws */
  {const g=new T.Group;put(root,g,152,165.4,0);const q=k.face(g,'left',0,0,0),E=(s,z)=>fillet([[-25,-24*s],[14,-24.4*s],[24*s,-15*s],[26.4*s,0],[24*s,15*s],[14,24.4*s],[-25*s,24*s]],11).map(([x,y])=>[x,y,z]);
   g.add(flat([E(.95,20),E(1,21.4),E(1,27),E(.96,28)],m1));
   const R2=(s,z)=>Array.from({length:60},(_,i)=>{const t=i/60*2*PI,c=Math.cos(t),v=Math.sin(t);return [Math.sign(c)*Math.abs(c)**.8*25.6*s,Math.sign(v)*Math.abs(v)**.85*22*s,z]});g.add(skin([R2(1,27),R2(1.02,31),R2(1,36),R2(.9,39.4),R2(.74,40),R2(.56,38),R2(.44,34),R2(.42,29)],rub));put(q,cyl(10.6,.6,m3),0,0,29);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(Math.hypot(i-2,j-2)<2.5)put(q,cyl(.9,.2,slotM,{seg:10}),(i-2)*3.6,(j-2)*3.6,29.6);
   P('cheek',g,{zoom:10,n:[.2,0,1],at:[0,0,38*U]});for(const [x,y] of [[-20.6,11.4],[11.6,11.4],[-20.6,-10.6],[11.6,-10.6]])put(k.face(g,'right',0,0,0),k.screw(2.4*U),-x,y,-20);
   const br=side(fillet([[103,150],[103,197],[112,197],[116,186],[134,186],[134,145],[116,145],[112,150]],4),7,m2,1);br.position.z=13.6*U;root.add(br);for(const y of [191,156.6]){const s=new T.Group;s.add(cyl(3.6,2,mG));put(s,k.screw(3*U),0,0,1.4);L(s,108,y,21.4);P('setscrew',s,{zoom:6})}}
  /* top of the handle, page 18 */
  const TS=(o,x,z,d=0)=>TP(o,x,(x<0?198.6-x*.12:198.4-Math.max(0,x-60)*.03)+d,z);
  {TS(ring(6.6,4.9,1.4,mG),-39,0,0);const b=roundBtn(4.3,2.4,btnM,1);TS(b,-39,0,0);P('hfassist',b,{press:1,zoom:7});TS(ring(8.4,6.2,1.2,m3),-17.6,0,0);TS(ring(6,4.8,1.6,mG),-17.6,0,0);const r=roundBtn(4.4,2.4,k.mat('#5a1518',{roughness:.45}),1);TS(r,-17.6,0,0);P('hrec',r,{press:1,zoom:7});
   for(const [t,x] of [['FOCUS ASSIST',-30.6],['REC',-7.4]]){const l=txt(t,1.35);l.rotation.z=-PI/2;TS(l,x,0,.35)}
   const h=new T.Group;h.add(ring(4.6,2.7,.8,met));put(h,cyl(2.7,.2,slotM),0,0,.1);TS(h,9.4,0,0);P('screwhole',h,{zoom:8});for(const x of [18,98])TS(cyl(1.6,.4,m3),x,0,0)}
  {L(rbox(10,6,.5,1.4,m3),-34,190,15.2);const s=new T.Group;s.add(rbox(4.8,4.4,1.6,.6,btnM));for(let i=-1;i<2;i++)put(s,box(.4,4.4,.5,mG),i*1.3,0,1.6);L(s,-32.4,190,15.6);P('hlock',s,{zoom:6,n:[0,0,1]});L(txt('REC LOCK',1.35),-34,195,15.4);L(k.plate([[-2.6*U,0],[1*U,1*U],[1*U,-1*U]],.15*U,W),-34,185.4,15.2)}}
 /* front block with the shoe and the front tally window */
 {const pr=[[-53,171.6],[-53,213],[-95,213],[-98,211],[-103.4,194],[-101,177],[-96,171.6]];const g=side(fillet(pr,2),34,m1,1.4);g.position.z=-17*U;root.add(g);
  {const w=k.mat('#dfe6ea',{roughness:.25,emissive:'#3a4246'}),f=k.face(root,'front',0,0,0),c=k.group(f,0,184.4*U,101.9*U);c.rotation.x=.14;put(c,k.frame(23*U,18*U,.8*U,.8*U,2.4*U,m2),0,0,.2);const t=rbox(20.6,15.6,1.6,2,w);put(c,t,0,0,-.2);P('fronttally',t,{zoom:8})}
  const s=new T.Group;s.add(rbox(31,25,2,1,m3));for(const y of [-9.6,9.6]){put(s,rbox(26,3,5,.6,met),0,y,0);put(s,rbox(26,5.4,1.4,.5,met),0,y*.86,4.6)}put(s,rbox(5,5,1.2,.5,mG),0,0,1.6);for(const x of [-9,10])put(s,k.screw(1.5*U),x,0,1.8);TP(s,-75,212.6,0);P('shoe',s,{zoom:7});
  for(const x of [-61,-89])R(k.screw(1.8*U),x,175.4,-18.4);
  const cl=new T.Group;for(const x of [-58.6,-67.6]){const r=ring(4.4,2.8,9,rub);put(cl,r,x,167.4,-4.5)}put(cl,box(19,1.8,10,m2),-63,171.4,0);root.add(cl);P('vfclamp',cl,{zoom:7,n:[-.4,-.7,.4],at:[-63*U,166*U,5*U]})}

 /* ---------- viewfinder ---------- */
 const V=new T.Group;root.add(V);((root)=>{
  const yc=192.5,zc=97,rr=(x0,x1,y0,y1,c)=>fillet([[x1,y0],[x1,y1],[x0,y1],[x0,y0]],c);
  /* arm from the front block, with the slide mounting ring in it */
  const body=new T.Group;root.add(body);const A=(z,s)=>rr(-87+s,-73.6-s,172.6+s,212.4-s,3).map(([x,y])=>[x,y,z]);body.add(flat([A(18.6,.6),A(19.4,0),A(59.4,0)],m1));
  {const a=cyl(18.4,10,m1);a.rotation.y=PI/2;put(body,a,-64,yc,34)}
  const q=new T.Group;const a=ring(19.8,11,10,mG);a.rotation.y=-PI/2;q.add(a);q.add(around(56,-5,19.9,9.4,.9,1.1,m1));put(root,q,-62.8,yc,38.6);P('vfslide',q,{turn:1,el:'x',zoom:9,n:[.8,.3,1],at:[-5*U,14*U,14*U]});
  body.add(flat([[59.4,.8],[60.4,0],[69,0],[69.8,.8]].map(([z,s])=>rr(-87+s,-34-s,170.8+s,214-s,4).map(([x,y])=>[x,y,z])),m2));
  P('vf',body,{zoom:13,n:[-1,.2,.5],at:[-87*U,yc*U,30*U]});
  /* elbow: seen from above with one corner cut off */
  const g=new T.Group;const pl=fillet([[-31.4,69.8],[-86.6,69.8],[-86.6,101],[-65,122.4],[-31.4,122.4]],2);
  g.add(stack(pl,[[170.6,.93],[173.6,.99],[176,1],[209,1],[211.4,.99],[214.4,.93]],m1,-55,96));
  const O=(x,r,e=2)=>oval(x,r,r,yc,zc,e,64);g.add(skin([oval(-32.6,26.4,21.4,yc,zc,3.6,64),O(-23.6,30.6),O(-8.6,30.6)],m1));root.add(g);P('vf',g,{zoom:13});
  const ax=(pr,m)=>{const o=lathe(pr,m,yc,zc);root.add(o);return o};
  ax([[-8.6,30.6],[-8,27],[56,27]],m3);
  {const g=new T.Group;g.add(ax([[-7.8,28],[-7.4,30.6],[6.4,30.6],[7,28]],mG));const o=around(84,-.4,30.6,13,1,1.3,rub);put(g,o,0,yc,zc);root.add(g);P('vffocus',g,{turn:1,zoom:8,n:[.3,.4,1],at:[0,yc*U+22*U,zc*U+22*U]})}
  ax([[8,27],[8.4,30.2],[18.6,30.2],[19,27]],m1);
  {const g=new T.Group;g.add(ax([[20,28],[20.4,31.4],[28,31.4],[28.4,28]],mG));const s=[];for(const a0 of [.4,2.6,4.6])for(let i=0;i<16;i++){const a=a0+i*.075;s.push([7,1.2,1.3,new T.Matrix4().makeRotationX(a).multiply(new T.Matrix4().makeTranslation(0,31.4*U,0))])}const o=many(s,rub);put(g,o,24.2,yc,zc);root.add(g);P('vflock',g,{turn:1,zoom:8,n:[.4,.4,1],at:[24*U,yc*U+22*U,zc*U+24*U]})}
  ax([[29.4,28],[29.8,32],[37,32],[38,29.4],[40,32],[42.6,29.4],[45,32],[48,29.4]],rub);
  {const g=new T.Group,n=72,E=(x,r,f)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),q=Math.max(0,-c)**1.2;return [x+(88-52)*q*f,yc+Math.sin(t)*r,zc+c*r-(q*f>0?q*f*13:0)]});g.add(skin([E(48,29.6,0),E(51.4,32,.98),E(52,31.8,1),E(51.6,30.8,.97),E(48,28,.4),E(44,26,0),E(26,24,0)],rub));root.add(g);P('eyecup',g,{n:[1,.2,.2],zoom:10,at:[78*U,yc*U,60*U]})}
  {const bk=k.face(root,'rear',0,0,0);put(bk,cyl(24,.5,m3),-zc,yc,18);const s=k.screen(27*U,20.2*U,640,(g,w,h,st)=>{const c={...(st.cam||{})};c.dark=!!c.vfoff;drawScreen(g,w,h,c)});put(bk,s,-zc,yc,19);P('evf',s,{zoom:7});const gl=new T.Mesh(new T.CircleGeometry(24*U,48),new T.MeshStandardMaterial({color:'#9fc3d6',transparent:true,opacity:.08,roughness:.05}));put(bk,gl,-zc,yc,30)}
 })(V);k.extra('vf',V);

 /* ---------- microphone and its holder ---------- */
 {const h=new T.Group,my=219.5,mz=-72;
  h.add(flat([-59.6,-91.4].map(x=>fillet([[-16,175.6],[-16,210.6],[-51,210.6],[-54.6,200],[-54.6,188],[-52,175.6]],1.6).map(([z,y])=>[x,y,z])),m1));
  h.add(flat([-60,-91].map(x=>fillet([[-49,206],[-44,212.6],[-55,212.6],[-62,203]],1).map(([z,y])=>[x,y,z])),m1));
  const r=ring(23.4,19.4,32.4,mG);r.rotation.y=-PI/2;put(h,r,-59.2,my,mz);h.add(flat([-59.6,-91.4].map(x=>fillet([[-42.6,214],[-42.6,225],[-54,227],[-54,212]],1.6).map(([z,y])=>[x,y,z])),mG));put(h,box(32,.8,12,slotM),-75.5,219.5,-48);root.add(h);P('micholder',h,{zoom:10,n:[.3,.4,-1],at:[-75*U,232*U,-90*U]});
  const n=new T.Group;n.add(cyl(4.6,8,met));put(n,cyl(6,8.6,met),0,0,7);n.add(many(Array.from({length:32},(_,q)=>{const a=q/32*2*PI;return [.5,.7,7.8,new T.Matrix4().makeTranslation(Math.cos(a)*6*U,Math.sin(a)*6*U,11.2*U)]}),mG));TP(n,-75.4,226.6,-54);P('micknob',n,{turn:1,zoom:7});
  {const c=new T.Group;const w=cyl(1.1,11,met,{seg:12});put(c,w,0,0,-5.5);put(c,cyl(1.1,7,met,{seg:12}),-4,0,0);put(root,c,-55.6,181,-33);put(root,box(6,3,9,m2),-58,181,-33);P('micclamp',c,{zoom:6,n:[1,.2,-.3]})}
  const m=new T.Group,ax=(pr,mm)=>{const o=lathe(pr,mm,my,mz);m.add(o)};const foam=k.mat('#0e0f10',{roughness:1,envMapIntensity:.15});
  ax([[-212,0],[-212,11],[-210,14.4],[-206,16],[-166,21.4],[-115,21.6],[-112,18],[-112,0]],foam);ax([[-112,11.5],[-59,11.5],[-32,11.5],[-32,11],[-26.6,11],[-26.6,11.5],[-16.8,11.5],[-16.8,0]],m3);ax([[-91,19.3],[-59.4,19.3]],m2);ax([[-90.8,19.3],[-90.8,11.5]],rub);ax([[-59.6,19.3],[-59.6,11.5]],rub);ax([[-17,4.9],[15,4],[16,3],[16,0]],rub);root.add(m);P('mic',m,{zoom:12,n:[-.4,.2,-1],at:[-150*U,my*U,(mz-21)*U]});k.extra('mic',m)}

 /* ---------- cables ---------- */
 {const g=new T.Group;root.add(g);const cb=(p,r,m)=>{const c=k.cable(p.map(q=>q.map(v=>v*U)),r*U,m||rub);g.add(c)};
  cb([[15,219.5,-72],[24,218,-72],[30,208,-70],[24,196,-60],[-10,186,-40],[-40,181,-32],[-55,181,-33],[-50,170,-38],[-20,140,-60],[2,110,-80],[16,80,-94],[24.4,57,-92],[24.4,55.8,-88]],2.6);
  const x=k.face(g,'right',0,0,0);const pg=new T.Group;pg.add(cyl(9.4,22,m2,{top:8.6}));put(pg,cyl(8.6,10,rub,{top:3.4}),0,0,22);put(x,pg,-24.4,55.8,57.6);P('miccable',pg,{zoom:9});k.extra('miccable',g)}
 {const g=new T.Group;root.add(g);const c=k.cable([[-57,171,30],[-56,150,28],[-54,140,18],[-60,150,8],[-67.6,160,1],[-67.6,167.4,0],[-60,172,-6],[-48,164,-16],[-34,146,-24],[-8,131,-30],[12,130,-32]].map(q=>q.map(v=>v*U)),2.5*U,rub);g.add(c);const p=new T.Group;const a=cyl(9,12,m2);a.rotation.y=PI;put(p,a,0,0,0);const b=cyl(5.4,20,m2,{top:4});b.rotation.y=-PI/2;put(p,b,-7,0,-6);put(g,p,41,130,-27.6);P('vfcable',p,{zoom:8,n:[-.3,0,-1]});k.extra('vfcable',g)}

 /* ---------- supplied lens Th16x5.5BRMU: the two drawings on page 10, sizes from the views on page 113 ---------- */
 {const N=new T.Group;root.add(N);((root)=>{
  const ax=(pr,m)=>{const o=lathe(pr,m);root.add(o);return o},gp0=(id,l,o)=>{const g=new T.Group;l.forEach(x=>g.add(x));root.add(g);P(id,g,o);return g};
  const tx0=p=>-(p-382)/4.66-33,lxb=p=>-203.5+(p-212)/4.19;
  /* slots cut in a ring: outlines of long rounded ribs */
  const am=(n,x,r,w,h,d,m,a0=0,span=2*PI)=>{const o=many(Array.from({length:n},(_,i)=>[w,h,d,new T.Matrix4().makeRotationX(a0+i/n*span).multiply(new T.Matrix4().makeTranslation(x*U,r*U,0))]),m);o.position.y=CY*U;return o};
  const radial=(o,x,r,a)=>{const w=new T.Group;put(w,o,0,0,r);w.rotation.x=-a;put(root,w,x,CY,0);return w};
  ax([[3,0],[3,25],[-1,25],[-1,30],[-5,30],[-5,24],[-14,24],[-14.4,27]],k.mat('#585d60',{metalness:.55,roughness:.6}));ax([[-14.4,27],[-14.8,28],[-26,28],[-26.4,27.4]],m1);
  /* macro ring with its tab */
  {const tab=side([[-31,-4],[-21,-4.6],[-20,4],[-30,4.6]],6,mG,1);const w=radial(tab,0,26,.56);gp0('macro',[am(44,-20.5,28.2,10,1.1,1.6,rub,.9,5.4),w],{turn:1,el:'x',zoom:8,n:[0,.5,1],at:[-25*U,CY*U+16*U,28*U]});const t=txt('MACRO',1.7);t.rotation.z=PI/2;radial(t,-17.6,28.4,.42)}
  /* back focus ring with its fixing screw */
  {const s=new T.Group;s.add(cyl(3.2,7,met));put(s,cyl(3.4,5,mG),0,0,4);const w=radial(s,-33.6,27,-.6);gp0('backfocus',[ax([[-26.4,27.6],[-26.8,28.4],[-40,28.4],[-41,29]],m1),w],{turn:1,el:'x',zoom:8,n:[0,-.2,1],at:[-33.6*U,CY*U-18*U,30*U]})}
  ax([[-41,29],[-46,32.6],[-49,32.6]],m1);
  gp0('irisring',[ax([[-49,31.6],[-49.2,33],[-54.4,33],[-54.6,31.6]],mG),am(110,-51.8,33,4.6,.8,1,rub)],{turn:1,el:'x',zoom:8,n:[0,.5,1],at:[-51.8*U,CY*U+22*U,25*U]});
  ax([[-54.6,31],[-69,31]],m1);
  {const pin=new T.Group;pin.add(cyl(3.4,5,m1));put(pin,cyl(3.6,9,met),0,0,4);const b=[];for(let i=0;i<18;i++){const a=i/18*2*PI;b.push([.5,.5,7,new T.Matrix4().makeTranslation(Math.cos(a)*3.7*U,Math.sin(a)*3.7*U,9*U)])}pin.add(many(b,mG));const pw=radial(pin,-76,32,.5);gp0('zoomring',[ax([[-69,31],[-69.4,33.6],[-86,33.6],[-86.4,31]],mG),am(72,-75,33.6,9.4,1,1.6,rub),pw],{turn:1,el:'x',zoom:9,n:[0,.5,1],at:[-76*U,CY*U+19*U,36*U]})}
  ax([[-86.4,31],[-96,31],[-97,33.4],[-112.6,33.4],[-113,32]],m1);{const h=ring(2.8,1.8,.6,met);radial(h,-91,31,0)}
  /* focus ring: three rows of rounded blocks */
  {const l=[];for(let i=0;i<34;i++)for(let j=0;j<3;j++)l.push([6.4,1.4,4.4,new T.Matrix4().makeRotationX(i/34*2*PI).multiply(new T.Matrix4().makeTranslation((-117.4-j*7.1)*U,35.6*U,0))]);const sl=many(l,rub);sl.position.y=CY*U;gp0('focusring',[ax([[-113,33],[-113.4,35.6],[-135.6,35.6],[-136,34]],mG),sl],{turn:1,el:'x',zoom:10,n:[0,.5,1],at:[-124*U,CY*U+24*U,26*U]})}
  ax([[-136,34.4],[-144,38],[-144.4,40]],m1);ax([[-144.4,40],[-145,43.6],[-150.4,44],[-150.8,45.4]],m2);
  /* hood: round at the back, a rectangle with cut corners at the front */
  const hd=new T.Group;root.add(hd);const n=96,O=(x,r,f,s=1)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t)),w=61.5*s,h=50.6*s,R=Math.min(w/Math.max(c,1e-6),h/Math.max(q,1e-6),(16*w+12*(h-16*s))/(16*c+12*q)),v=r+(R-r)*f;return [x,CY+Math.sin(t)*v,Math.cos(t)*v]});
  hd.add(skin([O(-150.8,45,0),O(-158,48.4,0),O(-162.4,48.6,.02),O(-170,49.6,.35),O(-182,51,.86),O(-202.6,52,1),O(-203.5,52,1,.985),O(-203.5,52,1,.95),O(-202.6,51,1,.94),O(-182,48,.86,.94),O(-166,45,.1,.94)],m1));
  P('hood',hd,{zoom:15,n:[-.6,.3,1],at:[-188*U,CY*U+18*U,58*U]});
  for(const a0 of [0,.62,-.62,PI,PI+.62,PI-.62])for(let i=0;i<5;i++){const a=a0+(i-2)*.09,o=rbox(6.4,1.1,.5,.4,slotM),w=radial(o,-154.6,47,a)}
  ax([[-172,46.6],[-166,44],[-158,42],[-156,41]],m3);{const g=new T.Group;g.add(lathe([[-157,42.4],[-157.6,41.6],[-157.6,40.4],[-150,40.4]],mG));for(let i=0;i<4;i++)g.add(lathe([[-156.6+i*1.7,41.2],[-156+i*1.7,40.6]],m3));root.add(g);P('filter',g,{zoom:12,n:[-1,0,0],at:[-157*U,CY*U+41*U,0]})}
  ax([[-150,40.4],[-149,36.4],[-146,34],[-143,33]],m2);root.add(lathe([[-149,0],[-148.4,12],[-146,24],[-142.6,33.4]],k.mat('#0c1a16',{roughness:.06,metalness:.5,envMapIntensity:1.4})));

  /* grip: top and bottom from the side view, depth from the drawing seen from above */
  const ty=(x,z)=>121-(-x-48)*.085-(-z-32)*.29,D0=[[-33,104,52,.93],[-34.4,112,48,.97],[-38,118.6,45.6,1],[-48,121,43,1],[-70,119,37,1],[-95,117,31,1],[-115,115.4,30,1],[-130,114,31.4,1],[-138,111,34,.985],[-142,102,42,.95]];
  {const rg=([x,t,b,s])=>{const top=z=>Math.min(t,ty(x,z)),o=-84*s;return fillet([[-25,CY-10],[-25,top(-30)-2],[-29,top(-30)],[-54,top(-54)],[-72*s,top(-72)],[-77*s,top(-76)-5],[o+1.4,92],[o,78],[-80.4*s,60],[-70*s,Math.max(b+9,42)],[-58,b],[-36,b],[-27,b+7]],6).map(([z,y])=>[x,y,z])};
   const g=new T.Group;g.add(skin(D0.map(rg),m1,3));root.add(g);P('grip',g,{zoom:14,n:[-.1,.5,-1],at:[-90*U,88*U,-83*U]});
   /* the two ears that hold it to the lens */
   for(const p of [470,601]){const x=tx0(p)+2;const e=flat([x-5,x+5].map(q=>fillet([[-20,118],[2,116.4],[6,113.6],[-8,113.6],[-30,109],[-44,119]],2).map(([z,y])=>[q,y,z])),m1);root.add(e);TP(k.screw(3*U),x,117.6,-10)}}
  /* a small frame lying on the control surface */
  const S=(o,p,q)=>{const x=tx0(p),z=-(q-201)/4.6;const h=new T.Group;put(root,h,x,ty(x,z),z);const f=new T.Group;h.add(f);f.rotation.set(-PI/2-.282,0,0);h.rotation.z=.085;f.add(o);return h};
  S(txt('RET',2),480,448);S(k.frame(11*U,5.4*U,.2*U,.3*U,1*U,W),480,448);
  {const b=new T.Group;b.add(ring(5.4,4.4,.8,mG));const c=roundBtn(4.3,2.2,btnM,1);b.add(c);S(b,480,499);P('lret',c,{press:1,zoom:6})}
  {const g=new T.Group;g.add(rbox(53,13,1.6,1.6,m2));const l=side([[-26,0],[26,0],[24.6,4],[21,9.4],[14,9.6],[11,6.4],[5,4.2],[0,3.8],[-5,4.2],[-11,6.4],[-14,9.6],[-21,9.4],[-24.6,4]],15,btnM,1);l.rotation.x=PI/2;put(g,l,0,0,1.2);for(const s of [-1,1])for(let i=0;i<4;i++)put(g,rbox(.7,14.6,.8,.3,m3),s*(15+i*1.8),0,10.4);const t1=txt('W',3),t2=txt('T',3);put(g,t1,-11.6,0,8.4);put(g,t2,11.6,0,8.4);t1.rotation.y=.5;t2.rotation.y=-.5;const h=S(g,634,482);P('lzoom',g,{zoom:8,n:[0,1,-.3],at:[0,0,10*U]})}
  {S(rbox(10,21,.8,1.4,m3),791,484);const s=new T.Group;s.add(rbox(8.4,12,2.4,1,btnM));for(let i=-4;i<5;i++)put(s,box(8.4,.5,.6,mG),0,i*1.2,2.4);S(s,791,488);P('irisam',s,{zoom:5,n:[0,1,-.3]});S(txt('M',2),829,449);S(txt('A',2),829,468);
   const b=new T.Group;b.add(ring(5.2,4.2,.8,mG));const c=roundBtn(4.1,2.2,btnM,1);b.add(c);S(b,849,499);P('irisbtn',c,{press:1,zoom:5})}
  /* iris speed control on the front end, VTR button on the rear end */
  {const f=k.face(root,'front',0,0,0),g=new T.Group;g.add(ring(3.4,2,.9,mG));put(g,cyl(1.9,.6,met),0,0,.2);put(g,box(2.6,.5,.3,m3),0,0,.8);put(f,g,-66,88,141.4);P('irisgain',g,{turn:1,zoom:6,n:[-1,.2,-.4]});const t=txt('S',1.8);put(f,t,-66,93.4,141.6)}
  {const f=k.face(root,'rear',0,0,0),g=new T.Group;g.add(ring(7.4,5.4,1.2,mG));const b=roundBtn(5,2.6,btnM,1);g.add(b);put(f,g,61,68,-32.6);P('lrec',b,{press:1,zoom:7,n:[1,.2,-.6]});put(f,txt('VTR',2),61,78.4,-32.8)}
  /* zoom servo connector and zoom knob under the barrel */
  {const fu=k.face(root,'bottom',0,0,0),UU=(o,x,y,z)=>put(fu,o,x,z,-y);{const b=side([[-120,54],[-120,44],[-60,44],[-54,54]],38,m1,1);b.position.z=-19*U;root.add(b)}
   const c=new T.Group;c.add(cyl(9.2,13,m2));for(let i=0;i<34;i++){const a=i/34*2*PI,o=box(.7,.7,11,rub);put(c,o,Math.cos(a)*9.2,Math.sin(a)*9.2,6.6)}put(c,cyl(7.6,.4,m3),0,0,13);UU(c,lxb(627),44.4,2);P('servoconn',c,{zoom:6,n:[-.1,-1,.5]});
   const s=new T.Group;s.add(cyl(7,3,mG));put(s,rbox(18,6,6,2,btnM),0,0,2.4);put(s,box(1.2,4,.3,W),-7,0,8.4);UU(s,lxb(753),44.4,2);P('servo',s,{zoom:6,n:[.1,-1,.6]});for(const [t,x] of [['S',-12],['M',12]])UU(txt(t,2),lxb(753)+x,43.6,2)}
  /* belt round the hand */
  {const pth=[[-37,60,-62],[-30,62,-84],[-31,68,-100],[-42,73,-108],[-60,74,-109],[-95,70,-105],[-130,66,-94],[-150,66,-80],[-148,70,-66],[-138,74,-62]],cr=new T.CatmullRomCurve3(pth.map(p=>new T.Vector3(...p))),m=64;
   const rs=Array.from({length:m+1},(_,i)=>{const t=i/m,p=cr.getPoint(t),d=cr.getTangent(t),nn=new T.Vector3(-d.z,0,d.x).normalize(),e=Math.exp(-(((t-.42)/.24)**4)),w=10+13*e,q=.9+1.1*e;return [[q,w-1],[q,-w+1],[0,-w],[-q,-w+1],[-q,w-1],[0,w]].map(([a,b])=>[p.x+nn.x*a,p.y+b,p.z+nn.z*a])});const st=new T.Group;st.add(skin(rs,rub,3));root.add(st);P('strap',st,{zoom:13,n:[.2,.1,-1],at:[-62*U,74*U,-110*U]})}
 })(N);
 {const g=new T.Group;root.add(g);const c=k.cable([[-34,60,-44],[-24,56,-45],[-12,56,-52],[2,64,-61],[8,70,-63],[9,60,-65],[3,44,-61],[4,31,-50],[13,26,-43],[24,25.4,-41.6]].map(q=>q.map(v=>v*U)),2.6*U,rub);g.add(c);const p=new T.Group;const a=cyl(9.4,14,m2);a.rotation.y=-PI/2;p.add(a);const b=cyl(9,8,rub,{top:4});b.rotation.y=-PI/2;put(p,b,-14,0,0);put(g,p,43,25.4,-41.6);P('lenscable',p,{zoom:9,n:[-.6,-.2,-1]});k.extra('lens',g)}
 /* everything of the lens hangs in one group so that it can be taken off */
 k.extra('lens',N)}
}
