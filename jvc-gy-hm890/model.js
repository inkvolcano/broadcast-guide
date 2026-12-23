/* 3D model of the JVC GY-HM890 and GY-HM850.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the lens mount datum of the drawing (0), positive to the battery plate (311);
   y up from the base (0) to the microphone knob (242); z from the lens axis, positive on the operator's side.
   Outline and fittings are measured from the three views on page 212 of the manual, the control panel from the drawing on page 22,
   the terminals from page 24, the rear from pages 25 and 31, the lens from page 26, and product photos. */
const U=1/25,OX=70,OY=115,CY=82.3;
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


 /* the side view on page 212: pixels to millimetres; ry for the rear slab, which leans 15.8 degrees */
 const X=p=>(1171-p)*.272,Y=p=>(915-p)*.272,DR=(o,px,py,z)=>R(o,X(px),Y(py),z);
 /* on the front: across, up, depth */
 const FA=(o,z,y,x)=>FN(o,x,y,z);
 /* the control panel on page 22 */
 const lx=p=>(p-106)*.1009,ly=p=>(1473-p)*.1009,PL=(o,px,py,z=42.4)=>L(o,lx(px),ly(py),z),LB=(t,px,py,h=1.5,z=42.55)=>PL(txt(t,h),px,py,z);
 const is890=model!='850',plate=new T.Group;root.add(plate);
 const roundBtn=(r,h,m=btnM,dish)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r*.94}));if(dish)put(g,cyl(r*.42,.2,m3),0,0,h);return g};
 /* spotlight ring round a socket or button */
 const collar=(r,m=mG)=>ring(r,r*.82,.8,m);

 /* ---------- body: rings of [x,y,z] along the camera ---------- */
 const lerp=(T0,x)=>{for(let i=1;i<T0.length;i++)if(x<=T0[i][0]){const [a,b]=[T0[i-1],T0[i]],f=(x-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f}return T0.at(-1)[1]};
 const TOP=[[5,122],[13,143.4],[76,143.4],[95,128.6],[188,128.6],[204,133],[240,133]],BOT=[[5,38],[9.8,24],[17,13.6],[64,13.6],[82,39],[215,39.6],[228,27],[237,18],[264,18]];
 const ZL=[[5,38],[9,42.4],[260,42.4]],ZR=[[5,-36],[9,-41],[260,-41]];
 /* section, left side first: shoulder strip slopes 45 degrees on both sides */
 const RNG=(x)=>{const t=lerp(TOP,x),b=lerp(BOT,x),l=lerp(ZL,x),r=lerp(ZR,x),c=b<30?6:3,hi=t>129;
  const q=[[hi?14:22,t],[hi?18.5:25,Math.max(t-9,119)<t?t-(hi?9:7):t],[24.5,Math.min(121,t-1.5)],[l-9,113.4],[l-2,111.6],[l,107],[l,b+c],[l-c,b],[r+c,b],[r,b+c],[r,108],[r+3,113],[-29,115.6],[-25,120],[-23,Math.min(126.5,t-1)],[-20,t]];return fillet(q,2.2).map(([z,y])=>[x,y,z])};
 tag(flat([5,7,9.8,13,17,30,50,64,70,76,82,88,95,120,160,188,196,204,212].map(RNG),m1));
 /* rear part of the body: its back edge leans with the slab */
 {const xb=y=>264-(y-18)*.283;const f=(x,q)=>RNG(x).map(([a,y,z])=>[a+(xb(y)-240)*q,y,z]);tag(flat([RNG(212),RNG(218),RNG(228),f(236,.55),f(240,1)],m1))}
 /* front plate and lens mount */
 {const o=[];FA(rbox(66,62,2,12,m1),0,46,4.6);
  FA(ring(42.4,33,3,m2),0,CY,5);FA(ring(40.8,30,3.4,m1),0,CY,3);FA(cyl(30,.6,'#050606'),0,CY,2.4);FA(ring(29.4,24,.8,met),0,CY,1.2);FA(ring(24,19,1.4,m3),0,CY,1.8);
  for(const a of [-.75,.75,2.4,3.9]){const s=k.screw(2.6*U);FA(s,Math.cos(a)*38,CY+Math.sin(a)*38,-.4)}
  for(const z of [-20,20])FA(k.screw(2.3*U),z,19.6,2.4)}
 /* mount ring with its lock lever */
 {const g=new T.Group;const r=ring(40.6,31,5,mG);r.rotation.y=-PI/2;put(g,r,0,0,0);g.add(around(72,-2.5,40.7,4.4,.9,1.2,m1));
  const a=-.62,lv=new T.Group;const c=cyl(3.2,14,met);lv.add(c);put(lv,cyl(3.7,8.6,mG),0,0,5.6);lv.rotation.y=PI/2;lv.position.set(-2.4*U,Math.sin(a)*37*U,Math.cos(a)*37*U);const w=new T.Group;w.add(lv);lv.rotation.set(-a,0,0);g.add(w);root.add(g);g.position.y=CY*U;P('locklever',g,{turn:1,el:'x',zoom:7,n:[-.5,-.2,1],at:[-2.4*U,-22*U,38*U]})}

 /* ---------- controls on the left, page 22 ---------- */
 {/* sloping strip with the four round controls */
  const S=(o,px,y,z,t=1.13)=>{const g=new T.Group;put(FL,g,lx(px),y,z);g.rotation.x=-(PI/2-t);g.add(o);return g};
  const nx=[317,485,654,822],nm=['F.ASSIST/4','VF PEAKING','VF BRIGHT','MONITOR'];
  nm.forEach((l,i)=>S(txt(l,1.35),nx[i],141.6,15.6));
  const c0=collar(7.2);S(c0,nx[0],132.6,17.9);const f=roundBtn(5.4,2.6,btnM,1);S(f,nx[0],132.6,17.9);P('user4',f,{press:1,zoom:6,n:[0,-.43,.9]});
  [['vfpeak',1],['vfbright',2]].forEach(([id,i])=>{const g=new T.Group;g.add(cyl(5.6,2,mG));put(g,cyl(5,8,btnM,{top:3}),0,0,1.6);put(g,cyl(1.6,.2,m3),0,0,9.6);put(g,box(.5,3.2,.3,W),0,3.6,3.6);S(g,nx[i],132.6,17.9);P(id,g,{turn:1,zoom:6,n:[0,-.43,.9]})});
  {const g=new T.Group;g.add(cyl(6.2,2,mG));const w=k.knob(5*U,3.4*U,{n:18,m:btnM});put(g,w,0,0,1.4);S(g,nx[3],132.6,17.9);P('monitor',g,{turn:1,zoom:6,n:[0,-.43,.9]})}
  for(const i of [1,2,3])for(let q=0;q<7;q++){const a=-PI/4+q*PI/4*1,o=cyl(.32,.15,W,{seg:8});const g=new T.Group;put(g,o,Math.cos(a)*7.3,Math.sin(a)*7.3,.2);S(g,nx[i],132.6,18)}
  /* user buttons 1 to 3 in their oval recess */
  const T2=(o,px,y,z)=>{const g=new T.Group;put(FL,g,lx(px),y,z);g.rotation.x=-.92;g.add(o);return g};
  T2(rbox(49,6.6,.6,3.2,m3),491,117.6,30.2);
  [['user1','OIS/1',322],['user2','MARKER/2',491],['user3','LOAD FILE/3',660]].forEach(([id,l,x],i)=>{const g=new T.Group;g.add(rbox(12.4,4.4,2.6,2.1,btnM));if(i==1)put(g,rbox(1.4,.6,.2,.3,W),0,1,2.6);T2(g,x,117.6,30.3);P(id,g,{press:1,zoom:5,n:[0,-.8,.6]});T2(txt(l,1.3),x,121.6,26.6);if(i<2)T2(box(.9,3.6,.8,mG),(x+[491,660][i])/2,117.6,30.4)});
  [['HOLD',322],['RESET',491]].forEach(([l,x])=>{T2(rbox(l=='HOLD'?8:9,1.7,.1,.2,W),x,114.4,34.3);const t=txt(l,1.25,{color:'#101214'});T2(t,x,114.4,34.5)});
 }
 {/* panel with ND filter, cross and menu buttons */
  PL(rbox(66,50.4,1,7,m2),510,598,41.9);
  LB('TC',297,400,1.7,43);PL(box(.25,5.2,.1,W),325,405,43);LB('MENU/THUMB',423,394,1.5,43);
  const b=roundBtn(3.7,2.2,btnM);put(b,cyl(.6,.2,W),0,0,2.2);PL(collar(4.4),428,446,42.9);PL(b,428,446,42.8);P('menu',b,{press:1,zoom:5});
  /* ND filter */
  PL(k.frame(16*U,33.4*U,1.2*U,.9*U,2*U,mG),286,626,42.8);LB('ND FILTER',290,496,1.35,43);
  [['1/64',557],['1/16',609],['1/4',662],['OFF',712]].forEach(([l,y])=>LB(l,250,y,1.4,43));
  PL(rbox(6.4,23.6,.4,.8,slotM),311,628,42.8);const nd=new T.Group;nd.add(rbox(5.2,10.4,2.6,.6,btnM));for(const y of [2.8,-1.2,-3,-4.2])put(nd,box(5.2,.5,.6,mG),0,y,2.6);PL(nd,311,565,43);P('nd',nd,{zoom:5});
  /* cross-shaped button */
  LB('\u25C4 \u25BA AE LEVEL',612,381,1.6,43);{const v=txt('SHUTTER',1.6);v.rotation.z=PI/2;PL(v,795,505,43);LB('\u25B2',795,590,1.4,43);LB('\u25CF',795,615,1.4,43);LB('\u25BC',795,642,1.4,43)}
  PL(ring(14,12.4,1.6,m3),609,549,42.8);
  const cr=new T.Group;const g0=cyl(12,2.6,btnM,{top:11.4});cr.add(g0);for(let i=0;i<4;i++){const a=PI/4+i*PI/2,w=rbox(7,5.6,.4,2.4,m3);w.rotation.z=a;put(cr,w,Math.cos(a)*8.2,Math.sin(a)*8.2,2.5)}put(cr,ring(5.2,4.4,.5,m3),0,0,2.6);PL(cr,609,540,43);P('cross',cr,{press:1,zoom:6});
  const st=roundBtn(4.2,3.8,btnM);{const l=box(5.6,.3,.2,mG);l.rotation.z=.75;put(st,l,0,0,3.8)}PL(st,609,540,43);P('set',st,{press:1,zoom:5});
  LB('DISPLAY',472,704,1.6,43);LB('CANCEL',689,704,1.6,43);
  PL(collar(5.3),473,777,42.9);const d=roundBtn(3.9,2.4,btnM,1);PL(d,473,777,42.8);P('display',d,{press:1,zoom:5});
  PL(collar(4.6),690,775,42.9);const c=roundBtn(3.6,2.2,btnM);put(c,k.frame(2.4*U,2.4*U,.2*U,.3*U,.1*U,W),0,0,2.2);PL(c,690,775,42.8);P('cancel',c,{press:1,zoom:5})}
 {/* gain, white balance, audio level */
  PL(rbox(61,22,1,3,m2),520,990,41.8);
  LB('GAIN',291,917,1.7,42.95);LB('WHT.BAL',398,917,1.7,42.95);
  [['gain',290,'LMH',301],['whtbal',400,'BAP',410]].forEach(([id,x,t,k0])=>{PL(rbox(7,10.8,.5,3.2,slotM),x,1010,42.6);const g=new T.Group;g.add(rbox(3.4,5,1.4,1.6,mG));put(g,cyl(1.7,4.4,met),0,1,0);PL(g,k0,1010,42.9);P(id,g,{zoom:5});[...t].forEach((c,i)=>LB(c,x+46,980+i*26,1.35,42.95))});LB('PRESET',478,1031,1.25,42.95);
  PL(k.frame(33.6*U,23*U,.3*U,.5*U,1.5*U,mG),641,1006,42.8);
  LB('AUDIO',634,973,1.6,42.95);LB('LEVEL',634,1001,1.6,42.95);
  [['CH-1',554,548],['CH-2',714,720]].forEach(([l,x,kx],i)=>{const n=i+1;const m=rbox(1.8,2.4,.4,.2,k.mat('#3c4a3a',{roughness:.3,emissive:'#0c140c'}));PL(m,x,915,42.8);P('autolamp',m,{zoom:5});LB('AUTO',x,956,1.4,42.95);LB(l,x,1018,1.5,42.95);
   const w=new T.Group;const kn=cyl(7.4,3,btnM);w.add(kn);const m0=[];for(let q=0;q<40;q++){const a=q/40*2*PI;m0.push([.5,.7,2.8,new T.Matrix4().makeTranslation(Math.cos(a)*7.5*U,Math.sin(a)*7.5*U,1.5*U)])}w.add(many(m0,rub));PL(w,kx,1066,37.2);P(n==1?'level1':'level2',w,{turn:1,zoom:6,n:[0,-.4,1],at:[0,-4*U,3*U]})});
  PL(k.plate([[-2.1*U,-1.2*U],[2.1*U,-1.2*U],[0,1.4*U]],.2*U,m3),634,1092,42.8)}
 {/* power and record */
  LB('ON',285,1137,1.8);LB('OFF',478,1137,1.8);LB('POWER',260,1234,1.7);LB('REC/10',512,1234,1.7);
  const l=cyl(1.2,.6,k.mat('#1f8a3a',{emissive:'#0d5a20',roughness:.3}));PL(l,235,1137,42.2);P('powerlamp',l,{zoom:5});
  PL(rbox(16.6,14.4,1,7,m3),380,1192,41.8);PL(rbox(8.8,4.6,.3,2.2,slotM),380,1200,42.8);const g=new T.Group;g.add(rbox(4.6,3.8,1.6,1.8,mG));put(g,cyl(1.6,4,met),.9,0,0);PL(g,384,1200,43);P('power',g,{zoom:6});
  PL(collar(8,m3),630,1200,42.2);PL(collar(6),630,1200,42.4);const r=roundBtn(4.6,2.8,btnM,1);PL(r,630,1200,42.4);P('user10',r,{press:1,zoom:6})}

 /* ---------- front: AWB button and small cross ---------- */
 {FA(rbox(13,10,.6,2,m3),-6,27.6,2.8);const s=new T.Group;s.add(rbox(6.4,6.4,.8,1,mG));put(s,rbox(4.2,4.2,3.4,.9,btnM),0,0,0);const o=k.group(FF,-6*U,27.6*U,-2.2*U);o.add(s);P('frontcross',s,{press:1,zoom:7,n:[.8,-.1,.6]});
  FA(ring(8.6,6.2,1,mG),20,29,2.8);const a=roundBtn(4.8,3.2,btnM,1);FA(a,20,29,2.8);P('user9',a,{press:1,zoom:7,n:[.8,-.1,.6]});
  const lb=(t,z,y,h=1.35)=>FA(txt(t,h),z,y,2.2);lb('AWB/9',20,39.2);lb('5/\u25B2',-6,35,1.2);lb('6/\u25BC',-6,20.4,1.2);lb('ZEBRA/7',-19,27.6,1.1);lb('8/SPOT',6.6,28.6,1.1);lb('METER',6.6,26.4,1.1)}

 /* ---------- strip above the monitor: AUTO FOCUS/11, STATUS, CAM/MEDIA, FULL AUTO ---------- */
 {const T2=(o,x,y,z)=>{const g=new T.Group;put(FL,g,x,y,z);g.rotation.x=-.92;g.add(o);return g},y=117.6,z=30;
  T2(rbox(65,5,.5,1.4,m3),134,y,z);
  [['user11',109,'AUTO FOCUS/11',1],['status',125,'STATUS',0],['mode',142,'CAM/MEDIA',0],['fullauto',159,'FULL AUTO',1]].forEach(([id,x,l,sw])=>{const g=new T.Group;if(sw){T2(k.frame(11.4*U,3.8*U,.8*U,.5*U,.5*U,mG),x,y,z+.3);g.add(rbox(6,2.6,1.6,.4,btnM));for(let i=0;i<4;i++)put(g,box(.5,2.6,.5,mG),-2+i*1.2,0,1.6);T2(g,x-2,y,z+.4);T2(txt('ON',1.05),x-3,121.4,26.4);T2(txt('OFF',1.05),x+4,121.4,26.4)}else{g.add(rbox(5.2,3.6,2.2,.6,btnM));T2(g,x,y,z+.3)}P(id,g,{press:!sw,zoom:5});T2(txt(l,1.1),x,113.9,36)})}

 /* ---------- LCD monitor ---------- */
 {const bay=new T.Group;root.add(bay);const F=k.face(bay,'left',0,0,0),B0=(o,x,y,z=42.6)=>put(F,o,x,y,z);
  /* sill behind the door, with the keys in the order of the drawing on page 24 */
  const fr=(x,y,w,h,l)=>{B0(k.frame(w*U,h*U,.2*U,.3*U,.6*U,W),x,y);const t=txt(l,1.6);B0(box(l.length*1.05+1.4,1.8,.25,m1),x,y+h/2,42.6);B0(t,x,y+h/2,42.95)};
  fr(156,86,33,14,'LCD BRIGHT');fr(192,86,33,14,'LCD PEAKING');fr(156,66,33,16,'AUDIO SELECT');fr(192,66,33,16,'TC');
  [['lcdbright',149,'\u2212'],['lcdbright',163,'+'],['lcdpeak',185,'\u2212'],['lcdpeak',199,'+']].forEach(([id,x,l])=>{const g=new T.Group;g.add(rbox(8,5,1.6,1.8,btnM));B0(k.frame(9.6*U,6.6*U,.8*U,.6*U,2.2*U,mG),x,84.2);B0(g,x,84.2);P(id,g,{press:1,zoom:5});B0(txt(l,1.8),x,89.6,42.9)});
  const sw=(id,x,y,n,up)=>{B0(rbox(3.4,n==3?8:5.6,.3,.5,slotM),x,y);const g=new T.Group;g.add(rbox(2.8,2.4,1.7,.3,met));put(g,box(2.8,.3,.4,m3),0,0,1.6);B0(g,x,y+up,42.8);P(id,g,{zoom:4})};
  sw('asel1',147,63,2,-1.4);sw('asel2',165,63,2,-1.4);sw('tcdisp',184,63,2,1.4);sw('tcgen',198,62,3,2.7);
  [['CH-1',147,69.4],['CH-2',165,69.4],['DISPLAY',184,69.4],['GENE.',198,69.4],['AUTO',156,64.6],['MANUAL',156,61.8]].forEach(([l,x,y])=>B0(txt(l,1.35),x,y,42.85));
  [['TC',188.4,64.4],['UB',188.4,61.8],['FREE',203.6,64.8],['REC',203.6,62],['REGEN',203.6,59.2]].forEach(([l,x,y])=>B0(txt(l,1.2),x,y,42.85));
  B0(rbox(2.6,4,.4,1.2,m3),186,99);
  k.extra('lcd',bay);
  /* hinge post */
  L(rbox(10,58,3.4,2,m2),82,76,41.6);{const h=cyl(3.6,40,mG);h.rotation.x=PI/2;const g=new T.Group;put(g,h,0,20,0);put(root,g,85,76,46.4)}
  /* door, built closed: origin at the hinge, screen on the inner face */
  const door=(closed)=>{const g=new T.Group,W0=122,H=67,o=k.face(g,'left',0,0,0);
   const P0=fillet([[4,-H/2],[W0-4,-H/2],[W0,-H/2+8],[W0,H/2-12],[W0-10,H/2],[4,H/2]],5);
   const pl=(s,z)=>P0.map(([x,y])=>[W0/2+(x-W0/2)*s,y*s,z]);g.add(flat([pl(.985,-2.4),pl(1,-1.4),pl(1,2),pl(.985,4),pl(.93,5.6)],m1));
   put(o,box(.3,H-6,.2,slotM),14,0,4.2);
   const i=k.face(g,'right',0,0,0);
   if(!closed){put(i,rbox(104,60,.5,1.6,'#0a0b0c'),-61,0,2.3);const s=k.screen(94.2*U,53*U,960,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{}));put(i,s,-61,0,2.95);P('lcd',s,{zoom:10});
    for(const y of [-26,26])put(i,cyl(1.3,.6,mG),-116.5,y,2.4);put(i,rbox(3,7,.8,.8,mG),-117,0,2.4)}
   return g};
  const cl=door(true);put(root,cl,87,76,45);k.extra('lcd',cl,true);P('lcd',cl,{zoom:11,at:[60*U,0,5*U]});
  const op=new T.Group,d=door(false);op.add(d);op.rotation.y=-1.92;put(root,op,85,76,50);k.extra('lcd',op);
  /* release knob behind the door's rear edge */
  const r=new T.Group;r.add(rbox(4.6,12.6,1,.8,m3));const kn=new T.Group;kn.add(rbox(3.8,6,2.2,.6,btnM));for(let i=0;i<5;i++)put(kn,box(3.8,.4,.5,mG),0,-2+i,2.2);r.add(kn);L(r,215,76,42.2);P('lcdlock',kn,{zoom:6})}

 /* ---------- right side, pages 24, 25 and 212 ---------- */
 /* BNC: outer collar, shell, pin */
 const bncS=()=>{const g=new T.Group;g.add(ring(8.6,6.9,1.6,mG));put(g,cyl(6.8,.5,m3),0,0,0);put(g,ring(4.8,3.9,7.6,met),0,0,.4);put(g,cyl(3.9,1,'#e4e2da'),0,0,1);put(g,ring(1.7,.7,4.6,'#e4e2da'),0,0,1);put(g,cyl(.65,4.4,gold),0,0,1);for(const y of [-1,1])put(g,box(1.6,1.8,1.6,met),0,y*5.1,5);return g};
 const plugCap=(r)=>{const g=new T.Group;g.add(cyl(r,2,rub));return g};
 /* recess line round the lower half, and the raised card part */
 {const o=[[865,493],[540,493],[540,590],[865,590]].map(([a,b])=>[X(a),Y(b)]);
  /* indicator strip on the slope */
  const T2=(o,x,y,z)=>{const g=new T.Group;put(FR,g,-x,y,-z);g.rotation.x=-.78;g.add(o);return g},y=Y(477),z=-26.6;
  T2(rbox(80,3.6,.8,1.6,m3),X(704),y,z);
  [['lampA',563],['lampB',845]].forEach(([id,p])=>{const l=rbox(4.6,2.8,.9,.8,k.mat(id=='lampA'?'#1f8a3a':'#3a4a3c',{emissive:id=='lampA'?'#0d5a20':'#0a120b',roughness:.3}));T2(l,X(p),y,z+-.4);P(id,l,{zoom:5})});
  [['openA',636],['openB',781]].forEach(([id,p])=>{const g=new T.Group;g.add(rbox(5.8,4,2.4,.5,btnM));for(let i=-1;i<2;i++)put(g,box(.4,4,.4,mG),i*1.4,0,2.4);T2(g,X(p),y,z-.4);P(id,g,{zoom:5})});
  {const g=rbox(10.4,3,1.5,.4,btnM);T2(g,X(705),y,z-.4);P('slot',g,{press:1,zoom:5})}
  T2(txt('OPEN \u2192',1.3),X(628),y+3,z+1.4);T2(txt('OPEN \u2192',1.3),X(775),y+3,z+1.4);T2(txt('SLOT SELECT',1.3),X(705),y+3,z+1.4);T2(txt('A',2.2),X(546),y,z-.6);T2(txt('B',2.2),X(863),y,z-.6);
  /* two card covers, page 43 */
  const w=(866-540)*.272/2-.4;
  [['cardA',622],['cardB',785]].forEach(([id,p],i)=>{const g=new T.Group;const c=k.face(g,'right',0,0,0);const y0=Y(592),h=(592-493)*.272;put(c,rbox(w,h,4,2,m2),0,h/2,0);put(c,rbox(w-10,8,.4,2,m3),i?-4:4,h-10,3.95);put(root,g,X(p),y0,-41);k.extra('cards',g,true);P(id,g,{zoom:8,n:[0,0,-1],at:[0,h/2*U,-4.8*U]});
   const h1=new T.Group,c1=k.face(h1,'right',0,0,0);
   put(c1,rbox(w,h,.5,1.4,m3),0,h/2,0);const s=rbox(30,3.2,.6,.5,'#050606');put(c1,s,0,h/2+3,.4);put(c1,k.frame(32*U,5.2*U,.5*U,.6*U,.6*U,mG),0,h/2+3,.4);P(id=='cardA'?'slotA':'slotB',s,{zoom:7});
   const d=new T.Group;put(d,rbox(w,h,3.4,2,m2),0,h/2,0);put(c1,d,0,0,1.6);d.rotation.x=1.95;P(id,d,{zoom:9});put(root,h1,X(p),y0,-41);k.extra('cards',h1)});
  R(box((866-540)*.272,1.4,1.4,m3),X(703),Y(578)-3.9,-41.2)}
 /* audio outputs under a rubber cover */
 {const cx=X(456),g=new T.Group,c=k.face(g,'right',0,0,0);put(c,rbox(15.4,28.4,1.8,7,rub),0,0,0);put(c,rbox(4,2,1,.8,rub),0,-13,1.6);put(root,g,cx,Y(622),-41);k.extra('caps',g,true);P('aout',g,{zoom:7});
  const h=new T.Group;put(root,h,0,0,0);const f=k.face(h,'right',0,0,0),Q=(o,x,y,z)=>put(f,o,-x,y,-z);Q(rbox(15.4,28.4,.5,7,m3),cx,Y(622),-41);
  for(const [p,l] of [[597,'CH-1/3'],[648,'CH-2/4']]){const j=new T.Group;j.add(ring(4.6,3.6,1.4,'#e6e4dc'));put(j,ring(3.4,2.4,6,met),0,0,0);put(j,cyl(2.4,1.2,'#e6e4dc'),0,0,0);put(j,cyl(1.3,.2,slotM),0,0,1.2);Q(j,cx,Y(p),-41.4);P('aout',j,{zoom:7});Q(txt(l,1.5),cx-13,Y(p),-41.2)}Q(txt('AUDIO',1.5),cx-14,Y(619),-41.2);Q(txt('OUTPUT',1.5),cx-14,Y(626),-41.2);k.extra('caps',h)}
 /* AUX, REMOTE2, HDMI, DEVICE */
 {const cv=(a,b,id)=>{const g=new T.Group,c=k.face(g,'right',0,0,0),w=(b-a)*.272;put(c,rbox(w,14,1.5,2,rub),0,0,0);put(c,rbox(w-5,1.2,.4,.5,m3),0,-5,1.4);put(root,g,X((a+b)/2),Y(726),-41);k.extra('caps',g,true);return g};
  const g1=cv(541,643,'aux'),g2=cv(660,811,'hdmi');P('aux',g1,{zoom:6,at:[0,0,-2.4*U]});P('hdmi',g2,{zoom:6,at:[0,0,-2.4*U]});
  const h=new T.Group;root.add(h);const f=k.face(h,'right',0,0,0),Q=(o,x,y,z=-41.3)=>put(f,o,-x,y,-z);
  Q(rbox(27.7,14,.5,2,m3),X(592),Y(726),-41);Q(rbox(41,14,.5,2,m3),X(735),Y(726),-41);
  [['aux','AUX',567,1.75],['remote2','REMOTE2',616,1.25]].forEach(([id,l,p,r])=>{const j=new T.Group;j.add(ring(3.4,r,1,met));put(j,cyl(r,.2,slotM),0,0,.2);Q(j,X(p),Y(726)-1.4);P(id,j,{zoom:5});Q(txt(l,1.4),X(p),Y(726)+4.4,-41.6)});
  {const j=new T.Group;const q=[[-7,2.4],[7,2.4],[7,-.6],[5.4,-2.4],[-5.4,-2.4],[-7,-.6]].map(p=>p.map(v=>v*U));j.add(k.plate(q,.9*U,met,.1*U));put(j,k.plate(q.map(([x,y])=>[x*.9,y*.8]),.1*U,slotM),0,0,.9);put(j,box(9.6,.8,.5,mG),0,.3,.9);Q(j,X(703),Y(726)+1);P('hdmi',j,{zoom:5});Q(txt('HDMI',1.6),X(703),Y(726)-4.6,-41.6)}
  {const j=new T.Group;const q=[[-3.8,1.9],[3.8,1.9],[3.8,.2],[2.9,-1.9],[-2.9,-1.9],[-3.8,.2]].map(p=>p.map(v=>v*U));j.add(k.plate(q,.9*U,met,.1*U));put(j,k.plate(q.map(([x,y])=>[x*.8,y*.74]),.1*U,slotM),0,0,.9);put(j,box(3.8,.6,.4,mG),0,.4,.9);Q(j,X(773),Y(726)+.6);P('device',j,{zoom:5});Q(txt('DEVICE',1.4),X(773),Y(726)-4.6,-41.6)}
  k.extra('caps',h)}
 /* rear terminal panel, six-sided */
 {const P0=fillet([[215,735],[204,712],[250,520],[275,503],[318,503],[395,548],[414,575],[414,703],[380,735],[380,740],[215,740]].map(([a,b])=>[-X(a),Y(b)]),2);const f=k.group(FR,0,0,40.6*U),g=k.plate(P0.map(p=>p.map(v=>v*U)),8*U,m2,1.6*U);f.add(g);
  const Q=(o,a,b,z=48.8)=>put(FR,o,-X(a),Y(b),z),q=(t,a,b,h=1.45)=>Q(txt(t,h),a,b,48.75);
  if(is890){const b=bncS();Q(b,296,555);P('sdiin',b,{zoom:6});q('IN',251,549)}else{Q(plugCap(7.6),296,555,47.6)}
  {const b=bncS();Q(b,278,619);P('sdiout',b,{zoom:6});q('OUT',237,608,1.2)}{const b=bncS();Q(b,260,684);P('videoout',b,{zoom:6});q('VIDEO',226,650,1.2);q('OUT',222,657,1.2)}q('HD/SD SDI',338,592);q('REMOTE1',350,628);
  {const g=new T.Group;g.add(ring(10.6,9,2,mG));put(g,ring(8.8,6,1.2,m3),0,0,0);const c=k.round(6*U,6);put(g,c,0,0,.4);Q(g,346,679);P('remote1',g,{zoom:6})}
  for(const [a,b] of [[300,718],[390,718]])Q(k.screw(2.6*U),a,b,48.6)}
 /* DC INPUT, XLR 4 pin */
 {const g=k.group(root,0,0,0);R(rbox(80*.272,87*.272,7,2.4,m2),X(238),Y(796.5),-41);const x=k.xlr(4,{r:8.2*U,a:PI/4+PI/2,male:1});R(x,X(236),Y(797),-48.1);P('dcin',x,{zoom:6});for(const [a,b] of [[258,763],[207,829]])R(k.screw(2.2*U),X(a),Y(b),-47.8);R(txt('DC INPUT',1.7),X(312),Y(790),-41.3);
  const w=[[205,745],[285,745],[372,742],[290,845],[205,845]].map(([a,b])=>[-X(a),Y(b)]);const f=k.group(FR,0,0,38*U);f.add(k.plate(w.map(p=>p.map(v=>v*U)),3.2*U,m1,.6*U))}
 /* accessory cable clamp and viewfinder connector on the upper slope */
 {const z=-26;for(const p of [416,454]){const g=new T.Group;g.add(ring(3.2,1.7,5,m3));put(g,cyl(1.7,.4,met),0,0,0);R(g,X(934),Y(p),z)}const g=new T.Group;g.add(rbox(10,18.5,3,1.4,mG));put(g,rbox(10,2.8,6,.6,mG),0,0,2);R(g,X(934),Y(436),z+1);P('cableclamp',g,{zoom:6});}
 {R(rbox(25,21,5,5,m2),X(1066),Y(440),-19.6);const j=new T.Group;j.add(ring(8.2,7,1,mG));put(j,cyl(7,.2,slotM),0,0,.4);put(j,rbox(8,2.6,1.4,.4,m3),0,0,.4);for(let i=0;i<20;i++)put(j,box(.35,.5,.3,gold),(i%10-4.5)*.72,i<10?.65:-.65,1.7);R(j,X(1060),Y(446),-24.8);P('vfconn',j,{zoom:6})}
 /* audio block with two XLR sockets */
 {const y1=109,y2=74,y3=46,xa=9,xb=65,rg=x=>fillet([[-38,y1+1],[-43,y1],[-61.6,y2+1],[-62.5,y2-1],[-61,y3+1],[-58,y3],[-38,y3]],1).map(([z,y])=>[x,y,z]);tag(flat([rg(xa),rg(xb)],m1));
  const s=new T.Group;put(FR,s,-(xa+xb)/2,(y1+y2)/2,52.4);s.rotation.x=-Math.atan2(18.6,34);
  const cov=new T.Group;cov.add(rbox(51,33,1.6,1.6,m2));put(cov,rbox(47,28,.8,2,k.mat('#1b2023',{roughness:.25})),0,-1,1.4);put(cov,rbox(32,3.6,2,.6,mG),0,15.4,.6);s.add(cov);k.extra('acover',cov,true);P('audiocover',cov,{zoom:7});
  const op=new T.Group;s.add(op);op.add(rbox(51,33,.7,1.6,m3));const c2=new T.Group;put(c2,rbox(51,33,1.6,1.6,m2),0,16.5,0);put(op,c2,0,17,1.4);c2.rotation.x=.5;P('audiocover',c2,{zoom:8});
  [['src4','CH-4',-19],['src3','CH-3',-6.4],['src2','CH-2',6.4],['src1','CH-1',19]].forEach(([id,l,x])=>{{const o=l=='CH-1'||l=='CH-3';put(op,rbox(3.6,o?5.8:8.4,.3,1.7,slotM),x,o?7.3:6,.7)}const g=new T.Group;g.add(rbox(2.8,3,1.8,1.3,mG));put(g,cyl(1.1,3,met),0,0,.6);put(op,g,x,l=='CH-1'||l=='CH-3'?6:3.4,.8);P(id,g,{zoom:4});put(op,txt(l,1.4),x,12.4,.85)});
  for(const x of [-12.7,12.7])['AUX','INPUT1','INPUT2'].forEach((l,i)=>put(op,txt(l,1.15),x,8.6-i*2.6,.85));put(op,txt('AUDIO SELECT',1.3),0,-1,.85);put(op,box(47,.25,.1,W),0,-2.6,.7);put(op,txt('AUDIO INPUT',1.3),0,-4.3,.85);
  [['in2','INPUT2',-12.7],['in1','INPUT1',12.7]].forEach(([id,l,x])=>{put(op,rbox(8.4,3.6,.3,1.7,slotM),x,-8.4,.7);const g=new T.Group;g.add(rbox(3,2.8,1.8,1.3,mG));put(g,cyl(1.1,3,met),0,0,.6);put(op,g,x,-8.4,.8);P(id,g,{zoom:4});put(op,txt('LINE',1.1),x-5.2,-12,.85);put(op,txt('MIC',1.1),x,-12,.85);put(op,txt('MIC+48V',1.1),x+6.4,-12,.85)});k.extra('acover',op);
  [['input2','INPUT2',985],['input1','INPUT1',1080]].forEach(([id,l,p])=>{const x=k.xlr(3,{r:10.4*U,a:PI/2+PI/3});const h=new T.Group;h.add(x);put(h,rbox(3,2.4,1.6,.5,mG),0,9.4,1);h.rotation.x=.05;R(h,X(p),Y(692),-62.2);P(id,h,{zoom:6});for(const [a,b] of [[-37,-34],[37,30]])R(k.screw(1.6*U),X(p+a),Y(692+b),-62.2);R(txt(l,1.6),X(p),y3+2.6,-62.2)})}
 /* LENS connector: faces forward below the XLR block; page 28 */
 {const g=new T.Group,yc=Y(801),z0=-47.4;const b=cyl(12,19,m2);b.rotation.y=-PI/2;put(root,rbox(24,24,14,4,m1),X(960),yc,-47.5);
  const c=k.face(g,'front',0,0,0);put(c,ring(12,9,16,m2),0,0,0);put(c,cyl(9,.6,slotM),0,0,0);put(c,ring(8.6,7.6,20,met),0,0,.6);put(c,cyl(7.6,6,m3),0,0,.6);for(let i=0;i<12;i++){const a=i/9*2*PI,r=i<9?5.4:2;put(c,cyl(.55,.8,gold,{seg:8}),Math.cos(i<9?a:(i-9)/3*2*PI)*r,Math.sin(i<9?a:(i-9)/3*2*PI)*r,6.6)}put(root,g,X(950),yc,z0);P('lensconn',g,{zoom:7,n:[-1,-.1,-.6],at:[-16*U,0,-8*U]});
  R(txt('LENS',1.6),X(905),yc+11,-41.2)}
 /* lens cable clamp at the front edge */
 {const g=new T.Group;for(const y of [-3.6,3.6]){const r=ring(3.6,2.4,4,rub);put(g,r,0,y,-2)}put(g,rbox(4,14,4,1,m2),4,0,-2);put(root,g,X(1160),Y(638),-46);P('lensclamp',g,{zoom:6,n:[-.4,0,-1]})}

 /* ---------- rear slab with the battery holder: leans 15.8 degrees ---------- */
 const SG=new T.Group,TH=.2757;put(root,SG,311.7,36.7,0);SG.rotation.z=TH;
 const loc=(a,b)=>{const dx=X(a)-311.7,dy=Y(b)-36.7;return [dx*Math.cos(TH)+dy*Math.sin(TH),-dx*Math.sin(TH)+dy*Math.cos(TH)]};
 const sR=k.face(SG,'right',0,0,0),sL=k.face(SG,'left',0,0,0),sB=k.face(SG,'rear',0,0,0),sT=k.face(SG,'top',0,0,0);
 {const bx=(x0,x1,y0,y1,z0,z1,m,c=2)=>{const r=x=>fillet([[z1,y0],[z1,y1],[z0,y1],[z0,y0]],c).map(([z,y])=>[x,y,z]);const o=flat([r(x0),r(x1)],m);SG.add(o);return o};
  bx(-60,-13.4,2,117,-38.2,38.2,m1,3);
  /* fins on the operator's side and along the top */
  for(let i=0;i<13;i++)put(sL,rbox(24,3.6,1.6,.7,m2),-33,16+i*7.2,37.6);for(let i=0;i<9;i++)put(sT,rbox(22,2.2,1.2,.6,m2),-30,-28+i*7,116.4);
  /* right face with the connectors */
  put(sR,rbox(24,104,1.4,3,m2),32,57,37.8);
  const Q=(o,a,b,z=39.4)=>{const [x,y]=loc(a,b);put(sR,o,-x,y,z)},q=(t,a,b)=>{const o=txt(t,1.4);Q(o,a,b,39.5)};
  [['genlock','GENLOCK',205,505],['tcin','TC IN',187,570],['tcout','TC OUT',170,634]].forEach(([id,l,a,b])=>{const o=bncS();Q(o,a,b);P(id,o,{zoom:6});q(l,a-17,b-41)});
  if(is890){const g=new T.Group;g.add(ring(9,7.6,1.6,mG));put(g,k.round(6.8*U,8),0,0,0);Q(g,150,710);P('studio',g,{zoom:6});q('STUDIO',152,672)}
  Q(k.screw(2.2*U),184,677,39.2)}
 /* battery holder of the U model, page 31 */
 {const g=new T.Group;SG.add(g);const r=x=>fillet([[38.6,1],[38.6,118.4],[-38.6,118.4],[-38.6,1]],2.4).map(([z,y])=>[x,y,z]);g.add(flat([r(-13.2),r(-2.4),fillet([[37.6,2],[37.6,117.4],[-37.6,117.4],[-37.6,2]],2.4).map(([z,y])=>[0,y,z])],m2));
  const f=k.face(g,'rear',0,0,0),Q=(o,z,y,x=0)=>put(f,o,-z,y,x);
  for(const [z,y] of [[24,97],[24,21],[-22,59]]){const h=new T.Group;h.add(cyl(5.6,.25,met));put(h,cyl(5,.2,slotM),0,0,.15);put(h,rbox(11,4.6,.25,2.2,met),6,0,0);put(h,rbox(10.4,3.8,.2,1.8,slotM),6,0,.15);Q(h,z,y)}
  for(const y of [72,46]){const c=new T.Group;c.add(cyl(1.7,5,met));put(c,cyl(3,.8,m3),0,0,0);Q(c,24,y)}
  Q(rbox(20,42,.3,1,m3),24,59);for(const [z,y] of [[24,84],[24,34],[-32,110],[-32,9]])Q(k.screw(2*U),z,y);
  Q(txt('+',2.4),17,72,.4);Q(txt('\u2212',2.4),17,46,.4);
  const lv=new T.Group;lv.add(rbox(9,5,7,1.4,mG));put(lv,rbox(6,3.4,4,1,k.mat('#8c1f22',{roughness:.5})),0,1,6);const t=k.face(g,'left',0,0,0);put(t,lv,-7,108,38);P('battlever',lv,{zoom:7});
  P('battery',g,{zoom:10,n:[1,.2,0],at:[0,60*U,0]});k.extra('battery',g);
  const h=new T.Group;SG.add(h);const e=k.face(h,'rear',0,0,0),E=(o,z,y,x=-13.3)=>put(e,o,-z,y,x);E(rbox(70,108,.4,3,m3),0,59);
  for(const [z,y] of [[-30,108],[30,108],[-30,10],[30,10]])E(cyl(3,.6,met),z,y);
  if(is890){const c=new T.Group;c.add(rbox(46,9,3,1.6,mG));put(c,rbox(41,4.8,2.4,1,m3),0,0,2);const b=[];for(let i=0;i<34;i++)for(const y of [-1.2,1.2])b.push([.45,1,.5,new T.Matrix4().makeTranslation((i-16.5)*1.1*U,y*U,4.6*U)]);put(c,many(b,gold),0,0,0);E(c,0,20);P('accterm',c,{zoom:7})}k.extra('battery',h,true)}
 /* carrying hump with the belt hook, page 25 */
 {const t0=[[240,370],[262,368],[340,380],[400,398],[424,418]].map(([a,b])=>[X(a),Y(b)]);const w=[22,24,24,20,13];const rings=t0.map(([x,y],i)=>fillet([[w[i],y-3],[w[i]-5,y],[-w[i]+5,y],[-w[i],y-3],[-w[i]-1,Math.min(y-4,131)],[w[i]+1,Math.min(y-4,131)]],2).map(([z,yy])=>[x,yy,z]));tag(flat(rings,m2));
  const g=new T.Group;put(g,rbox(18,16,1.2,1,m3),0,0,0);put(g,box(1.6,16,3.4,met),0,0,.8);for(const y of [-7,7])put(g,box(3,1.6,3,met),0,y,.8);const h=new T.Group;put(FT,h,223,0,146.2);h.rotation.y=.17;h.add(g);P('belt',g,{zoom:7});
  const rb=[];for(let i=0;i<7;i++)rb.push([1.3,1.6,7,new T.Matrix4().makeTranslation(209*U,(139.6)*U,(-9+i*3)*U).multiply(new T.Matrix4().makeRotationZ(PI/2-.4))]);root.add(many(Array.from({length:7},(_,i)=>[8,1.2,1.4,new T.Matrix4().makeTranslation(210*U,140.8*U,(-9+i*3)*U).multiply(new T.Matrix4().makeRotationZ(-.42))]),m3))}

 /* ---------- underside ---------- */
 {/* tripod foot and rear foot: two rails with a wedge between them */
  const ft=new T.Group;put(ft,box(46,4,66,mG),0,10.4,0);for(const z of [-30.5,30.5])put(ft,box(50.3,12,5,mG),0,6,z);put(ft,rbox(1,1,1,.2,mG),0,9,0);
  const wd=skin([[24,1],[24,-1]].map(([x,s])=>[[x*s,8.6,-25],[x*s,8.6,25],[x*s,1.2,18],[x*s,1.2,-18]]),met,3);ft.add(wd);put(root,ft,40.3,0,0);P('foot',ft,{zoom:9,n:[0,-1,.1],at:[0,0,0]});
  const rf=fillet([[242,16.4],[269,16.4],[269,4],[266,1.4],[242,1.4]],1.6);const g=side(rf,56,mG,1);g.position.z=-28*U;const h=new T.Group;h.add(g);root.add(h);P('rearfoot',h,{zoom:9,n:[.2,-1,0],at:[255*U,2*U,0]});for(const z of [-16,16])UN(cyl(2.4,.5,met),255,1.3,z)}
 {const S0=[[400,850],[495,771],[870,771],[928,868],[920,883],[800,882],[742,877],[555,877],[495,883],[410,883],[400,873]].map(([a,b])=>[X(a),Y(b)]);const g=new T.ExtrudeGeometry(poly(fillet(S0,7)),{depth:52*U,bevelEnabled:true,bevelThickness:9*U,bevelSize:4*U,bevelOffset:-4*U,bevelSegments:5,curveSegments:8});g.translate(0,0,-26*U);const h=new T.Group;h.add(k.mesh(g,rub));root.add(h);P('pad',h,{n:[0,-.4,1],zoom:10,at:[140*U,24*U,35*U]});
  for(const p of [460,855])UN(rbox(20,40,1,3,m3),X(p),8.6,0);
  const b=new T.Group;b.add(rbox(16,12.8,2,.8,mG));for(let i=0;i<3;i++)put(b,box(16,.6,.6,m3),0,4-i*3,2);DR(b,754,793,-37);P('padslide',b,{press:1,zoom:7})}

 /* ---------- handle ---------- */
 {/* sweep of rounded sections along the centre line: [x, y, half height, half width right, half width left, direction angle] */
  const sec=(x,y,h,zr,zl,a,e=3.2)=>Array.from({length:40},(_,i)=>{const t=i/40*2*PI,c=Math.cos(t),s=Math.sin(t),z=Math.sign(c)*Math.abs(c)**(2/e),v=Math.sign(s)*Math.abs(s)**(2/e);return [x-Math.sin(a)*v*h,y+Math.cos(a)*v*h,z>0?z*zl:z*zr]});
  /* outer and inner points of the side view give centre, thickness and angle */
  const J=[[[478,440],[640,446],17,17],[[498,405],[622,412],17,17],[[530,345],[625,378],16,15],[[555,298],[645,325],15,14],[[590,243],[672,285],14.5,13.5],[[632,210],[700,265],14,13.5],[[690,199],[730,262],14,13.5],[[770,189],[770,261],14,14],[[840,181],[840,261],14,14],[[935,175],[935,261],14.5,14],[[1005,169],[1005,261],16,16],[[1040,166],[1040,260],19,19],[[1085,164],[1085,259],23,22],[[1130,162],[1125,250],25,24],[[1175,161],[1165,250],24,22],[[1222,160],[1215,262],20,17]];
  const rs=J.map(([a,b,zr,zl])=>{const A=[X(a[0]),Y(a[1])],B1=[X(b[0]),Y(b[1])],dx=A[0]-B1[0],dy=A[1]-B1[1];return sec((A[0]+B1[0])/2,(A[1]+B1[1])/2,Math.hypot(dx,dy)/2,zr,zl,-Math.atan2(dx,dy))});
  const g=new T.Group;g.add(skin(rs,m1,3));root.add(g);P('handle',g,{zoom:13,at:[80*U,200*U,14*U],n:[0,.4,1]});
  /* front leg */
  const F=[[[1244,300],[1165,262],12.5,12.5],[[1240,322],[1190,292],12.5,12.5],[[1225,355],[1180,322],12.5,12.5],[[1195,390],[1150,357],13,13],[[1170,420],[1122,386],14,14],[[1150,470],[1095,392],15,15]];
  tag(skin(F.map(([a,b,zr,zl])=>{const A=[X(a[0]),Y(a[1])],B1=[X(b[0]),Y(b[1])],dx=A[0]-B1[0],dy=A[1]-B1[1];return sec((A[0]+B1[0])/2,(A[1]+B1[1])/2,Math.hypot(dx,dy)/2,zr,zl,Math.atan2(dx,-dy))}),m1,3));
  /* rear leg: rubber sides, slanted back with PHONES, HOST and back tally */
  for(const s of [1,-1]){const p=fillet([[603,250],[632,285],[630,310],[570,428],[512,432],[508,420]].map(([a,b])=>[X(a),Y(b)]),3);const o=k.plate(p.map(([x,y])=>[(s>0?x:-x)*U,y*U]),1.6*U,m2,.5*U);(s>0?FL:FR).add(o);o.position.z=(s>0?13.4:14.6)*U}
  const bk=k.group(root,X(518)*U,Y(365)*U,0),tb=Math.atan2(X(498)-X(555),Y(298)-Y(405));/* lean of the back edge */
  bk.rotation.z=Math.atan2(X(498)-X(555),Y(298)-Y(405));const f=k.face(bk,'rear',0,0,0),Q=(o,z,y,x=0)=>put(f,o,-z,y,x);
  Q(rbox(17,44,1.4,2,m2),0,-2,2);
  {const u=new T.Group;u.add(k.frame(7*U,15.4*U,1*U,.8*U,.6*U,met));put(u,rbox(5.4,13.8,.3,.3,slotM),0,0,0);put(u,box(2,12.4,.9,k.mat('#e4e2da')),-1,0,.2);for(let i=0;i<4;i++)put(u,box(.3,1.6,.2,gold),.3,-4.6+i*3,1);Q(u,.6,-13,3.2);P('host',u,{zoom:6});{const t=txt('HOST',1.3);t.rotation.z=PI/2;Q(t,6.6,-13,3.6)}}
  {const j=new T.Group;j.add(ring(4,1.8,1.6,met));put(j,cyl(1.8,.2,slotM),0,0,.2);Q(j,-2.6,.4,3.2);P('phones',j,{zoom:6,n:[.7,.3,1]});Q(txt('PHONES',1.1),4.6,.4,3.6);
   /* fixed plug of the speaker cable */const q=new T.Group;q.add(cyl(4.6,3,rub));put(q,cyl(3.8,22,rub,{top:2}),0,0,2);for(let i=0;i<4;i++)put(q,cyl(3.6-i*.4,1.6,m3),0,0,7+i*4);Q(q,-.6,10.4,3)}
  {const t=new T.Group;t.add(rbox(6,4.4,1.4,2,k.mat('#7c1a1c',{emissive:'#300608',roughness:.25})));const h=k.group(root,X(596)*U,Y(232)*U,0);h.rotation.z=tb+.35;const q=k.face(h,'rear',0,0,0);put(q,t,0,0,.6);P('backtally',t,{zoom:7})}
  /* MONITOR SELECT, two switches on the left of the rear leg */
  {const h=k.group(FL,154*U,139*U,16.4*U);h.rotation.x=-.18;put(h,rbox(20,17,1.6,1.6,m1),0,0,-1);[['monsel1',4.6-9.2,0],['monsel2',4.6,2.2]].forEach(([id,x,up],i)=>{put(h,rbox(3.4,7.6,.3,1.6,slotM),x,1,.8);const g=new T.Group;g.add(rbox(2.7,3,1.8,1.3,mG));put(g,cyl(1,2.8,met),0,0,.6);put(h,g,x,1+up,.9);P(id,g,{zoom:4,n:[0,-.3,1]})});['CH-1','BOTH','CH-2'].forEach((l,i)=>put(h,txt(l,.95),-8.4,3.6-i*2.6,.85));['CH-3','BOTH','CH-4'].forEach((l,i)=>put(h,txt(l,.95),-.1,3.6-i*2.6,.85));put(h,txt('CH-1/2',.95),7,6.4,.85);put(h,txt('CH-3/4',.95),7,-4.4,.85);put(h,txt('MONITOR SELECT',1.1),0,-6.6,.85)}
  /* cheek pad with the speaker: axis across the camera */
  {const g=new T.Group;put(root,g,142,170,0);const q=k.face(g,'left',0,0,0);const sh=(r,z0,z1,m)=>{const e=(rr,z)=>Array.from({length:56},(_,i)=>{const t=i/56*2*PI,c=Math.cos(t),s=Math.sin(t);return [Math.sign(c)*Math.abs(c)**.7*rr*1.02,Math.sign(s)*Math.abs(s)**.75*rr*.8,z]});const o=skin([e(r-2,z0),e(r,z0+2),e(r,z1-2),e(r-2,z1)],m,3);g.add(o)};
   sh(29,13,20,m1);sh(26,20,24,m3);sh(31,24,34,m1);
   const e=(rr,z)=>Array.from({length:56},(_,i)=>{const t=i/56*2*PI,c=Math.cos(t),s=Math.sin(t);return [Math.sign(c)*Math.abs(c)**.7*rr*1.02,Math.sign(s)*Math.abs(s)**.75*rr*.8,z]});g.add(skin([e(31,33),e(31.5,38),e(30,43),e(26,45.6),e(21,45),e(17,42),e(15,37),e(15,34.4)],rub));put(q,cyl(12.6,.6,m3),0,0,34.2);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(Math.hypot(i-2,j-2)<2.5)put(q,cyl(.9,.2,slotM,{seg:10}),(i-2)*4,(j-2)*4,34.8);
   P('cheek',g,{zoom:10,n:[.2,0,1],at:[0,0,45*U]});
   const c=k.cable([[150,152,24],[164,146,30],[186,150,26],[206,162,14],[208,166,5],[202,165,1]].map(p=>p.map(v=>v*U)),1.4*U,rub);root.add(c)}
  /* top: screw holes, oval with zoom lever and REC, zoom speed switch */
  const at=(x)=>lerp([[-14,205.6],[10,205],[40,203.6],[80,200.6],[110,198.6],[140,196],[155,191]],x),TS=(o,x,z,d=0)=>TP(o,x,at(x)+d,z);
  {const h=new T.Group;h.add(ring(9.4,5,1.4,mG));put(h,ring(5,3,1,met),0,0,0);put(h,cyl(3,.2,slotM),0,0,.1);const g=new T.Group;put(FT,g,105.4,0,199);g.rotation.y=.04;g.add(h);P('screwhole',h,{zoom:8});for(const x of [90.7,46.7])TS(cyl(1.8,.5,m3),x,0,.1)}
  {const e=fillet([[27,0],[24,14],[12,23],[-6,25],[-14,25],[-14,-25],[-6,-25],[12,-23],[24,-14]],6);const o=stack(e,[[x=>at(x)-6,1],[x=>at(x)+2.2,1],[x=>at(x)+3.4,.95]],m2,4);root.add(o);
   for(let i=0;i<6;i++)TP(rbox(1,5.4,1.2,.4,m3),-4+i*2.1,208.2,16.6);
   TP(rbox(24,11,.6,1.6,m3),0,208,6.4);const l=new T.Group;for(const [x0,s] of [[-6.6,1],[6.6,-1]]){const b=rbox(8.4,8,3,1,btnM);put(l,b,x0*1,0,0);b.rotation.y=-s*.16}put(l,box(1.4,5,.3,W),0,0,2.6);TP(l,0,208.4,6.4);P('hzoom',l,{zoom:6});const t=txt('T',2);t.rotation.z=PI/2;TP(t,-6.6,212.4,6.4);const w=txt('W',2);w.rotation.z=PI/2;TP(w,6.6,212.4,6.4);
   const r=new T.Group;r.add(ring(8.8,6,2.2,mG));const hk=rbox(4.6,7,2.2,1,mG);put(r,hk,0,-9.6,0);for(let i=0;i<3;i++)put(r,box(4.4,.5,.6,m3),0,-8-i*1.7,2.2);TP(r,3.2,208,-9.8);P('hold',r,{turn:1,zoom:7,at:[0,-9*U,2*U]});const b=roundBtn(5.4,2.6,k.mat('#5a1518',{roughness:.45}),1);TP(b,3.2,208,-9.8);P('recb',b,{press:1,zoom:7});
   const a=txt('REC',1.5);a.rotation.z=PI/2;TP(a,-9,208.7,-9.8);const c=txt('HOLD',1.4);c.rotation.z=PI/2;TP(c,13.6,208.4,-12)}
  {put(FL,rbox(13,5,.5,1.6,m3),6,196.6,23);const s=new T.Group;s.add(rbox(4,3.6,1.6,.8,btnM));for(let i=-1;i<2;i++)put(s,box(.4,3.6,.5,mG),i*1.1,0,1.6);put(FL,s,6,196.6,23.4);P('zspeed',s,{zoom:6,n:[0,-1,.8]});put(FL,txt('FIX  VAR  OFF',1.4),6,192.4,23.8)}
 }
 /* front block with shoe */
 {const pr=fillet([[-9,160],[-9,206],[-14,210],[-47,210],[-47,166]],2);const g=side(pr,50,m1,1.4);g.position.z=-32*U;root.add(g);
  const s=new T.Group;s.add(rbox(31,25,2,1,m3));for(const y of [-9.6,9.6]){put(s,rbox(28,3,5,.6,met),0,y,0);put(s,rbox(28,5.4,1.6,.5,met),0,y*.86,5)}put(s,rbox(5,5,1.4,.5,mG),0,0,1.6);for(const [x,y] of [[-9,8],[10,0]])put(s,k.screw(1.5*U),x,0,1.8);TP(s,-29.5,210,1);P('shoe',s,{zoom:7});
  const h=new T.Group;h.add(rbox(17,14,1,2,mG));put(h,ring(6.4,3.6,1.6,met),0,0,.6);put(h,cyl(3.6,.2,slotM),0,0,.8);TP(h,-29.5,210,-17.6);P('screwhole',h,{zoom:7});
  /* slide lock ring of the viewfinder: thumb wheel behind the tube, pages 28 and 212 */
  const q=new T.Group;const a=ring(20.2,12,8,mG);a.rotation.y=-PI/2;q.add(a);q.add(around(48,-4,20.3,7.4,.9,1.1,m1));put(root,q,-40,194.8,39.8);P('vfslide',q,{turn:1,el:'x',zoom:9,n:[.8,.2,1],at:[-4*U,16*U,12*U]});const b=cyl(18,12,m1);b.rotation.y=PI/2;put(root,b,-40,194.8,37.6);
  const cl=new T.Group;for(const x of [-31,-41]){const r=ring(4.2,2.6,8,rub);put(cl,r,x,166,-4)}put(cl,box(20,1.8,10,m2),-36,170.6,0);root.add(cl);P('vfclamp',cl,{zoom:7,n:[-.4,-.7,.4],at:[-36*U,164*U,4*U]})}

 /* ---------- viewfinder ---------- */
 const V=new T.Group;root.add(V);((root)=>{
  const f2=(z,s=0,x0=-94.5,x1=-49.5,y0=171.6,y1=216.4,c=5)=>fillet([[x1-s,y0+s],[x1-s,y1-s],[x0+s,y1-s],[x0+s,y0+s]],c).map(([x,y])=>[x,y,z]);
  const body=new T.Group;root.add(body);
  body.add(flat([f2(-34,6,-94.5,-49.5),f2(-32,2.4),f2(-27,0),f2(29.5,0)],m1));body.add(flat([f2(29.5,.4),f2(49,.4)],m1));
  body.add(flat([f2(49,0),f2(51,-1.8),f2(66,-1.8),f2(68,0)],m2));body.add(flat([f2(68,1.6),f2(69.8,1.6)],m3));
  /* front cover panel */
  put(k.face(body,'front',0,0,0),k.frame(54*U,26.6*U,.5*U,.5*U,1.6*U,m2),0,194.8,94.4);
  P('vf',body,{zoom:13,n:[-1,.2,.5],at:[-94*U,195*U,0]});
  /* tally window over the edge of the lock part */
  {const g=new T.Group,m=k.mat('#dfe6ea',{roughness:.25,emissive:'#3a4246'});g.add(flat([[58.6-6,0],[58.6+6,0]].map(([z])=>[[-97,199],[-97,214.6],[-92.6,218.9],[-73,218.9],[-73,217.6],[-92,217.6],[-95.8,213.8],[-95.8,199]].map(([x,y])=>[x,y,z])),m));g.position.x=0;root.add(g);P('fronttally',g,{zoom:8,n:[-1,.6,.3],at:[-95*U,216*U,59*U]})}
  /* elbow and eyepiece tube: axis along the camera at y 194.8, z 100.5 */
  const yc=194.8,zc=100.5;
  {const n=64,ring0=(x,r,e=2)=>oval(x,r,r,yc,zc,e,n);
   /* elbow: from the flat tube into the round eyepiece tube */
   const g=new T.Group;const el=Array.from({length:9},(_,i)=>{const t=i/8,z=69.8+t*(zc+27-69.8);return z});
   const pl=fillet([[-94.5,69.8],[-94.5,100],[-84,122],[-66,126.6],[-49,126.6],[-49,69.8]],9);
   g.add(stack(pl,[[172.4,.9],[175,.97],[180,1],[209.6,1],[214.6,.97],[217.2,.9]],m1,-68,96));
   g.add(skin([ring0(-60,25),ring0(-52,27),ring0(-26,27),ring0(-20,29.4),ring0(-8.4,29.4)],m1,1));root.add(g);P('vf',g,{zoom:13})}
  const ax=(pr,m)=>{const o=lathe(pr,m,yc,zc);root.add(o);return o};
  ax([[-8.4,29.4],[-8,27],[56,27]],m3);
  {const g=new T.Group;g.add(ax([[-8,28],[-7.6,31],[6.8,31],[7.4,28]],mG));const o=around(84,-.4,31,13.6,1,1.3,rub);put(g,o,0,yc,zc);root.add(g);P('vflock',g,{turn:1,zoom:8,n:[.3,.4,1],at:[0,yc*U+22*U,zc*U+22*U]})}
  ax([[8,27],[8.4,30.4],[19,30.4],[19.4,27]],m1);
  {const g=new T.Group;g.add(ax([[20,28],[20.4,32.6],[29,32.6],[29.4,28]],mG));const o=around(40,24.6,32.6,8,2.4,1.2,rub);put(g,o,0,yc,zc);root.add(g);P('vffocus',g,{turn:1,zoom:8,n:[.4,.4,1],at:[24*U,yc*U+22*U,zc*U+24*U]})}
  ax([[30,28],[30.4,32.4],[37.6,32.4],[38,30.6],[40.6,30.6],[42.4,32.6],[44.2,30],[46,32.6],[47.8,30],[49.6,32.6],[51.4,30],[53,32.6],[54,32.6]],rub);
  {const g=new T.Group,n=72,E=(x,r,f)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),q=Math.max(0,-c)**1.2;return [x+(89.6-54)*q*f,yc+Math.sin(t)*r,zc+c*r-(q*f>0?q*f*13:0)]});g.add(skin([E(53,32.6,0),E(54,33,.98),E(54.4,32.6,1),E(54,31.6,.97),E(50,29,.4),E(46,26,0),E(26,24,0)],rub));root.add(g);P('eyecup',g,{n:[1,.2,.2],zoom:10,at:[80*U,yc*U,62*U]})}
  {const bk=k.face(root,'rear',0,0,0);put(bk,cyl(24,.5,m3),-zc,yc,18);const s=k.screen(34*U,19.2*U,640,(g,w,h,st)=>{const c={...(st.cam||{})};if(c.disp==2||c.vfoff!=null)c.disp=c.vfoff?0:1;drawScreen(g,w,h,c)});put(bk,s,-zc,yc,19);P('evf',s,{zoom:7});const gl=new T.Mesh(new T.CircleGeometry(24*U,48),new T.MeshStandardMaterial({color:'#9fc3d6',transparent:true,opacity:.08,roughness:.05}));put(bk,gl,-zc,yc,30)}
 })(V);k.extra('vf',V);

 /* ---------- microphone and its holder ---------- */
 {const h=new T.Group,my=220.5,mz=-75.7;
  /* arm from the front block, then the clamp */
  h.add(flat([-14,-47].map(x=>fillet([[-30,200],[-34,207],[-41,211.6],[-52,211.6],[-55,206],[-55.6,199],[-34,188.6],[-30,188.6]],1.6).map(([z,y])=>[x,y,z])),m1));
  const r=ring(24.4,20,33,mG);r.rotation.y=-PI/2;put(h,r,-14,my,mz);h.add(flat([-14.4,-46.6].map(x=>fillet([[-42.4,214],[-42.4,226],[-53,228],[-53,212]],1.6).map(([z,y])=>[x,y,z])),mG));put(h,box(32.6,.8,14,slotM),-30.5,220.5,-48.4);root.add(h);P('micholder',h,{zoom:10,n:[.3,.4,-1],at:[-30*U,232*U,-96*U]});
  const n=new T.Group;n.add(cyl(4.4,9,met));put(n,cyl(6.2,8.4,met),0,0,6.6);n.add(many(Array.from({length:32},(_,q)=>{const a=q/32*2*PI;return [.5,.7,7.6,new T.Matrix4().makeTranslation(Math.cos(a)*6.2*U,Math.sin(a)*6.2*U,10.8*U)]}),mG));TP(n,-30,227.4,-54);P('micknob',n,{turn:1,zoom:7});
  const m=new T.Group,ax=(pr,mm)=>{const o=lathe(pr,mm,my,mz);m.add(o)};const foam=k.mat('#0e0f10',{roughness:1,envMapIntensity:.15});
  ax([[-170.5,0],[-170.5,13],[-167.6,17.4],[-163,19.4],[-58,22.4],[-53.4,20.6],[-51,16],[-51,0]],foam);ax([[-51,9],[-13.6,9],[-13.6,19],[-48,19],[-48,9]],m3);ax([[-13,0],[-13,11],[-7,9.6],[-6.6,8],[-2,8],[-1.6,6.6],[3,6.6],[3.4,5],[8,5],[8.4,3],[12,3],[12,0]],rub);root.add(m);P('mic',m,{zoom:12,n:[-.4,.2,-1],at:[-110*U,my*U,(mz-21)*U]});k.extra('mic',m)}

 /* ---------- cables ---------- */
 {const g=new T.Group;root.add(g);const cb=(p,r,m)=>{const c=k.cable(p.map(q=>q.map(v=>v*U)),r*U,m||rub);g.add(c);return c};
  cb([[10,220.5,-75.7],[24,219,-75.7],[40,206,-74],[48,180,-62],[56,150,-42],[61,131,-34],[66,116,-41],[62,102,-66],[45,84,-86],[28,68,-97],[24.7,62,-92]],2.6);
  const x=k.face(g,'right',0,0,0);const pg=new T.Group;pg.add(cyl(10,22,m2,{top:9}));put(pg,cyl(9,10,rub,{top:3.4}),0,0,22);put(x,pg,-X(1080),Y(692),62.6);P('miccable',pg,{zoom:9});k.extra('miccable',g)}
 {const g=new T.Group;root.add(g);const c=k.cable([[-62,171.6,30],[-54,164,14],[-41,166,3],[-31,166,-4],[-26,158,-18],[-40,142,-40],[-56,131,-40],[-40,125,-36],[-16,127.5,-29],[2,127.5,-28]].map(q=>q.map(v=>v*U)),2.4*U,rub);g.add(c);const p=new T.Group;const a=cyl(8.4,8,m2);a.rotation.y=PI;put(p,a,0,0,0);const b=cyl(6.6,20,m2,{top:5});b.rotation.y=-PI/2;put(p,b,-4,0,-4);put(g,p,X(1060),Y(446),-26);P('vfcable',p,{zoom:8,n:[-.3,0,-1]});k.extra('vfcable',g)}

 /* ---------- supplied lens, pages 26 and 212 ---------- */
 {const N=new T.Group;root.add(N);((root)=>{
  const FT=k.face(root,'top',0,0,0),FU=k.face(root,'bottom',0,0,0),UN=(o,x,y,z)=>put(FU,o,x,z,-y);
  const ax=(pr,m)=>{const o=lathe(pr,m);root.add(o);return o},gp=(id,l,o)=>{const g=new T.Group;l.forEach(x=>g.add(x));root.add(g);P(id,g,o);return g};
  ax([[2,0],[2,24],[0,24],[0,29.4],[-8,29.4],[-8.6,37.6],[-10,38.6],[-50,38.6],[-50.6,37.4],[-52,37.4]],m1);
  const am=(n,x,r,w,h,d,m)=>{const o=around(n,x,r,w,h,d,m);o.position.y=CY*U;return o};
  gp('irisring',[ax([[-52,38.8],[-52.4,40],[-58,40],[-58.4,38.8]],mG),am(110,-55.2,40.1,5,.8,1,rub)],{turn:1,el:'x',zoom:8,n:[0,.5,1],at:[-55*U,CY*U+28*U,28*U]});
  ax([[-58.4,38.8],[-67,38.8]],m1);
  const pin=new T.Group;{const c=cyl(3,9,met);put(pin,c,0,0,0);put(pin,cyl(3.6,6.4,mG,{top:3.4}),0,0,7)}const pw=new T.Group;pw.add(pin);pin.rotation.x=.62;pin.position.set(0,-Math.sin(.62)*40*U,Math.cos(.62)*40*U);put(root,pw,-71,CY,0);
  gp('zoomring',[ax([[-67,38.8],[-67.4,41.4],[-84,41.4],[-84.4,39]],mG),am(56,-76,41.4,15.4,1,2.4,rub),pw],{turn:1,el:'x',zoom:9,n:[0,.5,1],at:[-76*U,CY*U+28*U,30*U]});
  ax([[-84.4,39],[-95,39],[-96,40]],m1);
  {const w=[];for(const [x,l] of [[-1,'82'],[0,'60'],[1,'40'],[2,'20'],[3,'10'],[4,'7']]){const a=-.72+(x+1)*.2,o=new T.Group,t=txt(l,2.4);t.rotation.z=-PI/2;put(o,t,0,0,39.3);o.rotation.x=a+.1;put(root,o,-62.6,CY,0)}{const o=new T.Group;put(o,txt('20x',4.4),0,1,39.4);put(o,txt('OPTICAL ZOOM',1.7),0,-3,39.2);o.rotation.x=-.1;put(root,o,-89.8,CY,0)}}
  const slots=[];for(let i=0;i<34;i++){const a=i/34*2*PI;for(const s of [-1,1])slots.push([12,1,1.1,new T.Matrix4().makeRotationX(a).multiply(new T.Matrix4().makeTranslation(-115*U,45*U,s*1.6*U))]);slots.push([1,1,4.2,new T.Matrix4().makeRotationX(a).multiply(new T.Matrix4().makeTranslation(-(i%2?109.4:120.6)*U,45*U,0))])}const sl=many(slots,rub);sl.position.y=CY*U;
  gp('focusring',[ax([[-96,40.4],[-97,42],[-108,42.6],[-109,44.8],[-121.4,44.8],[-122,43]],mG),am(84,-102,42.2,10,1,1.4,rub),sl],{turn:1,el:'x',zoom:10,n:[0,.5,1],at:[-112*U,CY*U+31*U,32*U]});
  ax([[-122,43],[-124,44],[-128,45.4],[-132,46],[-134,44]],m1);
  /* hood: round neck to a wide rectangle */
  const hood=new T.Group;root.add(hood);const n=72,O=(x,a,b,e)=>oval(x,a,b,CY,0,e,n);
  hood.add(skin([O(-128,45.4,45.4,2),O(-134,46,46,2),O(-138,47.4,46.8,2.1),O(-141,52,47.4,2.3),O(-146,65,48.6,2.8),O(-150,67.4,49,2.9),O(-156,68,50,2.9),O(-157,68.6,51.6,2.9),O(-186,71,53,2.9),O(-187,70.4,52.4,2.9),O(-187,68.4,50.4,2.9),O(-186,67.6,49.6,2.9),O(-162,64,46,2.9)],m1));
  P('hood',hood,{zoom:15,n:[-.6,.3,1],at:[-170*U,CY*U+20*U,68*U]});
  /* filter thread and glass */
  ax([[-156,47],[-152,36.6],[-128,36.4],[-128,34],[-126,34]],m3);{const g=new T.Group;const o=lathe([[-152,38.6],[-153,38],[-153,36],[-128,36]],mG);g.add(o);root.add(g);P('filter',g,{zoom:12,n:[-1,0,0],at:[-153*U,CY*U+36*U,0]})}
  {const g=lathe([[-133,0],[-132.4,12],[-130,24],[-126,34]],k.mat('#0c1a16',{roughness:.06,metalness:.5,envMapIntensity:1.4}));root.add(g)}
  /* mask and lens cover, open or shut */
  const fr=k.face(root,'front',0,0,0);
  {const sh=(w,h,iw,ih)=>{const s=new T.Shape(oval(0,w,h,0,0,2.9,64).map(([,y,z])=>new T.Vector2(z*U,y*U)));s.holes.push(new T.Path([[-iw,-ih],[iw,-ih],[iw,ih],[-iw,ih]].map(p=>new T.Vector2(p[0]*U,p[1]*U))));return s};
   const a=k.mesh(new T.ExtrudeGeometry(sh(66,48,52,31),{depth:1.4*U,bevelEnabled:false}),m2);put(fr,a,0,CY,164);for(let i=0;i<5;i++){const w=50-i*3,h=29.6-i*1.1;const q=k.frame(2*w*U,2*h*U,1.4*U,3.4*U,.8*U,i%2?m2:m3);put(fr,q,0,CY,162.6-i*1.6)}}
  {const d=new T.Group;for(const s of [1,-1])put(d,rbox(103,30.6,1.2,1,m2),0,s*15.4,0);put(fr,d,0,CY,163.8);k.extra('cover',d);P('hood',d,{zoom:15})}
  {const g=new T.Group;g.add(rbox(12,24,2,2,mG));const s=new T.Group;s.add(rbox(6,9,3,1,btnM));for(let i=-2;i<3;i++)put(s,box(6,.5,.6,mG),0,i*1.6,3);put(g,s,0,-3,2);const o=k.group(root,-148.4*U,CY*U,64.6*U);const q=k.face(o,'left',0,0,0);q.add(g);q.rotation.y=-.35;P('coversw',s,{zoom:8})}
  {const b=new T.Group;b.add(cyl(5,5,mG));for(let i=-1;i<2;i++)put(b,box(7,.6,.5,m3),0,i*1.8,5);const o=k.group(root,-141*U,(CY+20)*U,-55*U);const q=k.face(o,'right',0,0,0);put(q,b,0,0,-2);P('hoodrel',b,{press:1,zoom:8})}
  UN(rbox(10,14,9,1.6,m1),-149,35.6,-4);

  /* grip: sections along the lens, inner side follows the barrel */
  {const D0=[[-34,102,35,.80],[-40,111,30,.92],[-49,118,26,.97],[-60,118.4,22,1],[-80,115,15,1.02],[-100,111,12.4,1],[-120,107,13,.97],[-134,101,15.6,.95],[-140,98,20,.92],[-146,88,30,.86],[-151,76,36,.8]];
   const rg=([x,t,b,s])=>{const o=-96*s;return fillet([[-36,Math.min(t-4,112)],[-44,t],[-70*s-4,t+2],[-88*s,t-5],[o,t-20],[o,Math.min(t-36,82)],[-84*s,Math.max(b+24,44)],[-58*s,b+4],[-46*s,b],[-32,b+2],[-34,(t+b)/2-10]],6).map(([z,y])=>[x,y,z])};
   const g=new T.Group;g.add(skin(D0.map(rg),m1,3));root.add(g);P('grip',g,{zoom:14,n:[-.1,.5,-1],at:[-90*U,103*U,-92*U]});
   /* thumb end with REC */
   const r=new T.Group;const q=k.face(root,'rear',0,0,0);put(q,rbox(38,40,3,10,m2),66,70,-35);r.add(ring(9.4,7,1.6,mG));const b=roundBtn(6.4,3.4,btnM,1);r.add(b);put(q,r,68,76,-31.6);P('lrec',b,{press:1,zoom:7,n:[.7,.9,.7]});put(q,txt('REC',1.8),68,88,-31.4);
   /* top: RET, zoom lever, IRIS A/M, IRIS button */
   const S=(o,x,y,z)=>{const h=new T.Group;put(FT,h,x,-z,y);h.rotation.x=0;h.rotation.y=-.14;h.add(o);return h};
   const lab=(t,x,y,z,h=1.6)=>S(txt(t,h),x,y,z);
   {const b=new T.Group;b.add(rbox(8,5.4,2.6,1.6,btnM));S(b,-55,119.6,-70);P('lret',b,{press:1,zoom:6});const t=txt('RET',1.5);t.rotation.z=PI/2;S(t,-55,122.6,-70)}
   {const l=new T.Group;l.add(side([[-28,0],[28,0],[27,3],[21,8.4],[17,9],[9,5.4],[0,4.6],[-9,5.4],[-17,9],[-21,8.4],[-27,3]],13,btnM,1));l.position.set(-86*U,118*U,-77*U);l.rotation.z=.06;root.add(l);for(const s of [-1,1])for(let i=0;i<3;i++){const b=box(1,.8,11,mG);b.position.set((s*18+i*1.7-1.7)*U,(9.4-Math.abs(i-1)*.2)*U,6.5*U);l.add(b)}P('lzoom',l,{zoom:8,n:[0,1,-.2],at:[0,9*U,6*U]});lab('W',-71,124.6,-71,2.6);lab('T',-98,123.4,-71,2.6)}
   {S(rbox(5.4,13,.6,1.4,m3),-122.5,110,-70);const s=new T.Group;s.add(rbox(4,5,3,.8,btnM));for(let i=-1;i<2;i++)put(s,box(4,.5,.5,mG),0,i*1.3,3);S(s,-122.5,110.2,-67);P('irisam',s,{zoom:5});lab('A',-127,110.6,-66,1.7);lab('M',-127,110.6,-73.4,1.7)}
   {const b=roundBtn(4.2,2.8,btnM);S(b,-133,106.6,-69);P('irisbtn',b,{press:1,zoom:5});lab('IRIS',-133,107,-62.4,1.5)}
   /* underside: servo switch, F.f, zoom servo connector */
   {const y=15.4,u=new T.Group;const z=-26;UN(rbox(76,30,4,4,m1),-86,40,-34);const sw=new T.Group;sw.add(k.frame(15*U,7.4*U,1*U,1*U,2.6*U,mG));const kb=rbox(6,4.4,2,.8,btnM);put(sw,kb,-1.4,0,0);UN(sw,-108,36,-27);P('servo',sw,{zoom:6});const w=txt('SERVO \u25C4  \u25BA MANUAL',1.3);UN(w,-108,35.9,-33.4);
    const f=roundBtn(3.4,2.4,btnM,1);UN(f,-92,36,-27);P('backfocus',f,{press:1,zoom:6});UN(txt('F.f',1.8),-92,35.9,-21.6);UN(cyl(1,.4,k.mat('#7c1a1c',{emissive:'#240406'})),-88,36,-22);
    const c=new T.Group;c.add(cyl(6.4,5,rub));put(c,rbox(3,5,1,.6,mG),0,0,5);UN(c,-62,36,-27);P('servoconn',c,{zoom:6})}
   /* strap round the hand */
   const pth=[[-30,52,-52],[-26,58,-84],[-30,66,-104],[-44,72,-111],[-60,72,-112],[-90,64,-106],[-122,50,-92],[-142,44,-74],[-148,46,-60]],cr=new T.CatmullRomCurve3(pth.map(p=>new T.Vector3(...p))),m=60;
   const rs=Array.from({length:m+1},(_,i)=>{const t=i/m,p=cr.getPoint(t),d=cr.getTangent(t),nn=new T.Vector3(-d.z,0,d.x).normalize(),w=10+13*Math.exp(-(((t-.4)/.24)**4)),q=.9+1.1*Math.exp(-(((t-.4)/.24)**4));return [[q,w-1],[q,-w+1],[0,-w],[-q,-w+1],[-q,w-1],[0,w]].map(([a,b])=>[p.x+nn.x*a,p.y+b,p.z+nn.z*a])});
   const st=new T.Group;st.add(skin(rs,rub,3));root.add(st);P('strap',st,{zoom:13,n:[.2,.1,-1],at:[-60*U,72*U,-112*U]})}
  /* lens cable to the LENS connector */
  {const c=k.cable([[-36,40,-50],[-20,28,-49],[-8,40,-51],[2,62,-51.6],[4,76,-51.6],[10,72,-54],[6,40,-52],[14,31,-49],[24,31,-47.4]].map(q=>q.map(v=>v*U)),2.6*U,rub);root.add(c);const p=new T.Group;const a=cyl(10.4,16,m2);a.rotation.y=-PI/2;p.add(a);const b=cyl(10,8,rub,{top:4});b.rotation.y=-PI/2;put(p,b,-16,0,0);put(root,p,42,31,-47.4);P('lenscable',p,{zoom:9,n:[-.6,-.2,-1]})}
 })(N);
 /* everything of the lens hangs in one group so that it can be taken off */
 k.extra('lens',N)}
}
