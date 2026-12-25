/* 3D model of the JVC GY-DV5100.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front face of the camera (0), positive to the battery side;
   y up from the front base mount (0) to the handle (252); z from the lens axis, positive on the operator's side.
   Outline and controls are measured from the external dimension drawing (manual page 102) and the part drawings on pages 10 to 20,
   colours from photographs. Lens and viewfinder are optional and have no dimensions in the manual: see modelNote in device.js. */
const U=1/25,OX=140,OY=125,CY=91.5;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),S1=k.mat('#252b2e',{metalness:.12,roughness:.52,envMapIntensity:.65}),S2=k.mat('#1d2326',{metalness:.12,roughness:.55,envMapIntensity:.6}),PN=k.mat('#22282b',{metalness:.12,roughness:.55,envMapIntensity:.6}),BT=k.mat('#232625',{metalness:.05,roughness:.6}),VG=k.mat('#24292c',{metalness:.15,roughness:.5,envMapIntensity:.65}),m1=DK('#141619',.55),m2=DK('#101214',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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

 /* ---------- body: columns of constant x between the under and the upper outline of page 102 ---------- */
 const HI=[[0,157],[1,160],[3,161.4],[50,174],[86,187],[107,196.6],[115,199.5],[281.4,199.5],[281.5,54],[318.5,54]];
 const LO=[[0,38],[1.6,24],[3,15],[7,10.5],[50,10.5],[56,15],[69,36],[81,54],[84,58],[123,58],[140,57],[160,53.5],[180,47],[200,37],[215,26],[226,17],[240,10.4],[255,7],[318.5,7]];
 const RF=[[10.5,41],[13,46],[17,50],[35,56],[47,59.3],[49.4,59.2],[61,44.4],[66,47.7],[80,50],[130,50.5],[182,48],[199,46]],RM=[[7,46],[10,51],[16,54.4],[28,57],[40,55.4],[50,52.6],[62,50.8],[80,50.4],[130,50.5],[182,48],[199,46]];
 const LF=[[10.5,45],[14,52],[30,59.4],[47,61.3],[57,61.3],[62,57],[67,51],[90,54],[110,56],[130,55.6],[165,54],[180,51],[199,47]],LI=[[60,31.9],[68,31.9],[70,45],[90,49],[110,50.6],[165,49.6],[199,44]],LM=[[7,45],[10,50],[16,55],[28,57.5],[45,55.4],[60,52],[70,52],[90,54],[110,56],[130,55.6],[165,54],[180,51],[199,47]];
 const mix=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t)),zR=(x,y)=>mix(lerp(RF,y),lerp(RM,y),(x-70)/12),zL=(x,y)=>x<37?lerp(LI,y):mix(lerp(LF,y),lerp(LM,y),(x-150)/70);
 {const Y=[7,8.5,10,10.5,13,16,20,28,35,41,47,49.4,55,61,63.5,66,70,75,80,90,100,110,120,130,145,160,170,182,190,196,199.5],
   col=(x,o={})=>{const lo=lerp(LO,x),hi=o.hi??lerp(HI,x),rt=o.r??9,rb=3,e=o.e??0,ys=Y.map(y=>Math.max(lo+rb,Math.min(hi-rt,y))),b=[],t=[];for(let i=0;i<=4;i++){const a=i/4*PI/2;b.push([lo+rb*(1-Math.sin(a)),rb*(1-Math.cos(a))])}for(let i=0;i<=6;i++){const a=i/6*PI/2;t.push([hi-rt*(1-Math.sin(a)),rt*(1-Math.cos(a))])}
    const c=[...b,...ys.map(y=>[y,0]),...t];return [...c.map(([y,d])=>[x,y,zR(o.x??x,y)-d-e]),...c.map(([y,d])=>[x,y,-(zL(o.x??x,y)-d-e)]).reverse()]};
  const xs=[4.5,10,20,30,36.8],x2=[37.2,44,50,56,62,69,72,75,78,82,84,95,107,115,123,140,150,160,170,180,190,200,208,215,220,226,233,240,255,270];
  const g=new T.Group;g.add(skin([col(0,{e:3.4}),col(.6,{e:1.8}),col(1.8,{e:.6}),...xs.map(x=>col(x)),...x2.map(x=>col(x))],S1,1,[2+xs.length]));
  g.add(skin([col(270),col(277),col(280.4,{e:1.6}),col(281.4,{e:4})],S1,2));
  g.add(skin([col(281,{hi:54,r:5}),col(303.2,{hi:54,r:5}),col(303.5,{hi:54,r:5,e:.7}),col(303.8,{hi:54,r:5}),col(317.6,{hi:54,r:5}),col(318.5,{hi:53.2,r:5,e:.9})],S1,3));root.add(g);P('body',g,{zoom:18,n:[-.4,.3,1]});
  /* front face, a little darker, between the two side walls */
  tag(flat([-.5,.3].map(x=>fillet([[-31.5,11],[39.6,11],[39.6,158],[-40.6,158],[-40.6,70],[-31.5,64]],3).map(([z,y])=>[x,y,z])),S2));
  /* shoulder pad under the arch */
  const pcol=x=>{const lo=x<62?10+(62-x)*.4:x>214?10+(x-214)*.35:10,hi=Math.max(lo+3,lerp(LO,x)+2),a=lerp([[56,48],[90,49],[200,50],[227,48]],x),q=6,ys=[0,1,2,3,4,5].map(i=>{const t=i/5*PI/2;return [lo+Math.min(q,(hi-lo)*.8)*(1-Math.sin(t)),q*(1-Math.cos(t))]});ys.push([hi,0]);return [...ys.map(([y,d])=>[x,y,a-d]),...ys.map(([y,d])=>[x,y,-a+d]).reverse()]};
  const p=skin([54,58,64,76,84,100,123,140,160,180,200,210,216,222,227].map(pcol),rub,3);root.add(p);P('pad',p,{zoom:14,n:[0,-.6,1]})}

 /* dark panel on the operator's side */
 const PH=[[51,160],[52.4,164],[56,166.6],[100,176.4],[150,181.6],[195,183.4],[262,183.4],[268,180],[271.6,172],[273.4,150],[273.4,88]],PO=[[51,160],[60,130],[68,108],[71,101],[75,96.6],[80,94.6],[103,94],[130,90.4],[160,83.4],[180,74],[190,68.6],[199,65.4],[262,65.4],[269,70],[273.4,88]];
 const smo=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},zP=(x,y)=>{const b=zR(x,y)+.4,s=smo((x-50)/70)*smo((lerp(PH,x)-y)/14)*smo((y-lerp(PO,x))/12)*smo((273.4-x)/9);return b+(57.4-b)*s};
 {const xs=[51,52.4,56,60,68,75,80,90,103,116,130,145,160,175,190,199,215,230,245,256,262,265,268,271,273.4],n=26,rows=xs.map(x=>{const lo=lerp(PO,x),hi=Math.max(lo+.1,lerp(PH,x));return Array.from({length:n},(_,i)=>{const t=i/(n-1),e=t<.5?2*t*t:1-2*(1-t)*(1-t),y=lo+(hi-lo)*(.35*t+.65*e);return [x,y,zP(x,y)+.5]})}),pos=[],idx=[];rows.forEach(r=>r.forEach(p=>pos.push(...p)));for(let i=0;i<xs.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}tag(mesh(pos,idx,PN));
  /* edge down to the body */
  const e=[...xs.map((x,i)=>rows[i][0]),...xs.map((x,i)=>rows[i][n-1]).reverse()],q=[];for(let i=0;i<e.length;i++){const a=e[i],b=e[(i+1)%e.length],a2=[a[0],a[1],a[2]-3],b2=[b[0],b[1],b[2]-3];q.push(...a,...a2,...b,...b,...a2,...b2)}tag(mesh(q,null,PN))}
 const LP=(o,x,y,d=0)=>L(o,x,y,zP(x,y)+.5+d),LS=(o,x,y,d=0)=>L(o,x,y,zR(x,y)+d);

 /* ---------- control side: front area ---------- */
 LS(k.screw(3.6*U),17,157,-.4);LS(k.screw(2.4*U),29+0,0-0+17.5,0);
 {const g=new T.Group;g.add(k.frame(21*U,17.6*U,.3*U,.35*U,1*U,W));put(g,txt('FILTER',1.7),0,6.9,.1);put(g,box(20.6,.3,.2,W),0,5.4,.1);[['1','3200K'],['2','5600K+1/8 ND'],['3','5600K'],['4','5600K+1/64 ND']].forEach(([n,t],i)=>{const y=3.6-i*3.3;put(g,k.frame(2.2*U,2.4*U,.2*U,.25*U,.2*U,W),-8.6,y,.1);put(g,txt(n,1.5),-8.6,y,.2);put(g,txt(t,1.5,{align:'left'}),-7,y,.2)});LS(g,15.6,138.2,.1);P('filterlabel',g,{zoom:8})}
 {const b=(id,x,y,r=4.3,o={})=>{const g=new T.Group;g.add(ring(r+1.5,r+.3,1,m3));const c=roundBtn(r,2,btnM,1);g.add(c);LS(g,x,y,.2);P(id,c,{press:1,zoom:7,...o});return g};
  LS(k.plate([[-7,3.6],[-7,-1],[-6,-5]].concat([]).length?fillet([[-6.6,8],[6,9],[12.4,-9],[11.6,-24],[-.4,-24],[-6.8,-4]],6).map(p=>p.map(v=>v*U)):[],.4*U,S2,.1*U),41,143.5,0);
  b('editsearch',41,143.5);b('editsearch',47,126.2);LS(txt('EDITSEARCH',2),39,153.6,.2);LS(txt('+',4),32.6,138.6,.2);LS(txt('–',4),37.4,124,.2);
  b('status',28,114.5,4.8);LS(txt('STATUS',2),27.6,123,.2);LS(txt('SHUTTER',2),11.6,121,.2);
  {const m=new T.Group;m.add(k.frame(10*U,3.6*U,.2*U,.25*U,.4*U,W));put(m,txt('MENU',2),0,0,.1);LS(m,14.6,110.6,.1);const a=new T.Group;a.add(ring(1.2,.7,.2,W));put(a,box(7,.35,.2,W),4.6,0,0);LS(a,9.6,115.2,.1)}
  /* shutter dial in its notch on the front edge */
  const w=k.wheel(7.4*U,5.6*U,{m:btnM}),g=new T.Group;w.rotation.y=0;w.rotation.x=PI/2;g.add(w);put(root,g,3.2,114.4,43.4);P('shutter',g,{turn:1,zoom:7,n:[-.5,0,1]});
  put(root,box(9,17,1,slotM),2.4,114.4,46.6);
  /* row of switches */
  LS(rbox(20,11,.4,1,S2),14,86.5,0);LS(rbox(26,11,.4,1,S2),41,86.5,0);LS(rbox(17,11,.4,5,S2),67,86.5,0);
  const slide=(id,x,y,at,col)=>{const g=new T.Group;g.add(rbox(4.2,9.6,.5,.4,slotM));if(col)put(g,rbox(3.4,4,.2,.2,k.mat(col)),0,-at*2.4,.5);const n=new T.Group;n.add(rbox(3.5,3.6,1.8,.4,btnM));for(let i=-1;i<2;i++)put(n,box(3.3,.3,.3,mG),0,i*.9,1.8);put(g,n,0,at*2.4,.4);LS(g,x,y,.4);P(id,g,{zoom:6})};
  slide('autoiris',11.4,86.5,0,'#c8642a');slide('black',45.3,86.5,0,'#c8642a');
  const tri=(a,x,y)=>a.forEach((t,i)=>LS(txt(t,1.25,{align:'left'}),x,y+2.9-i*2.9,.5));tri(['BACK L','NORMAL','SPOT L'],14.6,86.5);tri(['STRETCH','NORMAL','COMPRESS'],48.4,86.5);
  for(const [t,x] of [['AUTO IRIS',11.6],['FULL AUTO',34],['BLACK',46.4],['LOLUX',66]])LS(txt(t,1.35),x,94.2,.2);
  b('fullauto',34,86.5,4);{const l=cyl(1.5,1,k.mat('#264a2c',{roughness:.3}));LS(l,26.6,80.6,.3);P('fullauto',l,{zoom:6})}b('lolux',66,86.5,4.4);
  LS(txt('MODE',1.5),84,92.4,.2);for(const [t,y,c] of [['VTR',88,'#3b1613'],['CAM',82.6,'#33d04a']]){const l=rbox(8,2.6,.6,1.2,k.mat(c,c=='#33d04a'?{emissive:'#1fae36',emissiveIntensity:.9}:{}));LS(l,84.4,y,.2);P('modelamp',l,{zoom:6});LS(txt(t,1.6,{align:'left'}),89.6,y,.2)}}
 /* strip with GAIN, OUTPUT, WHT.BAL, MODE: lies on the sloping top of the front block */
 {const a=-Math.atan2(15,11.6),S=(o,x,v=0,h=0)=>{const g=tilt(FL,x,55.2+v*Math.cos(-a)*1,51.8-v*Math.sin(-a),a);put(g,o,0,0,h);return g};
  S(k.plate([[-34,-8],[-34,8],[30,8],[36,5.6],[38,0],[34,-6],[28,-8]].map(p=>p.map(v=>v*U)),1*U,PN,.3*U),36.6,0,-.3);
  const tg=(id,x,at,n)=>{const g=new T.Group;g.add(rbox(3.2,8,.3,1.4,slotM));const s=new T.Group;s.add(cyl(1,4.4,met,{top:1.5,seg:16}));s.rotation.x=n?(-at)*.38:0;put(g,s,0,at*1.6,.2);S(g,x,.6,.8);P(id,g,{zoom:6.5,n:[0,0,1]})};
  tg('gain',7.5,1,1);tg('output',23.5,0,1);tg('whtbal',39.5,-1,1);tg('mode',56,0,1);
  /* labels read upwards, as on page 13 */
  const up=(t,x,v,sz)=>{const q=txt(t,sz);q.rotation.z=PI/2;S(q,x,v,.8)};
  up('GAIN',4,0,1.9);up('H',11,-2.9,1.7);up('M',11,.1,1.7);up('L',11,3,1.7);
  up('OUTPUT',17.2,0,1.8);up('BARS',19.6,-3.4,1.3);up('CAM',19.6,3.1,1.3);up('OFF',27.8,-1.7,1.3);up('ON',27.8,3.2,1.3);up('AUTOKNEE',30.2,0,1.75);
  for(const [x,l,one] of [[21,[0,3.1],-3.1],[26.2,[-3.1,0],3.1]]){for(const v of [...l,one])S(ring(.45,.28,.1,W),x,v,.7);S(box(.22,2.4,.1,W),x,(l[0]+l[1])/2,.7)}
  up('WHT.BAL',36,0,1.7);up('PRST',43.4,-3.9,1.5);up('A',43.4,.4,1.5);up('B',43.4,3.2,1.5);S(rbox(1,9,.3,.3,m3),47.6,0,.6);
  up('MODE',52.4,0,1.9);
  for(const s of [1,-1]){const c=new T.Group;for(let i=0;i<12;i++){const a=PI*(i+.5)/12;put(c,box(.24,.62,.1,W),Math.cos(a)*1.7*s,Math.sin(a)*1.7*s,0);c.children[c.children.length-1].rotation.z=a}put(c,box(.24,1.5,.1,W),1.7*s,-.75*s,0);const h=txt('▼',1.3);if(s<0)h.rotation.z=PI;put(c,h,1.7*s,-1.7*s,0);S(c,61.2,s*1.9,.8)}
  const z=y=>zR(26,y);
  {const g=new T.Group;g.add(ring(8,6.8,.8,m3));put(g,cyl(6.8,.3,m2),0,0,0);const s=new T.Group;s.add(k.lever());s.children[0].scale.setScalar(1.3);s.children[0].rotation.z=PI/2;g.add(s);const w=new T.Group;w.add(g);put(FL,w,26,27.5,z(27.5)+1.1);w.rotation.x=.18;P('power',w,{zoom:8});}
  {const w=new T.Group;w.add(ring(9.4,7.8,1,m3));const c=roundBtn(7.6,2.4,btnM,1);w.add(c);put(FL,w,47,27.5,z(27.5)+1.1);w.rotation.x=.18;P('vtr',w,{press:1,zoom:8})}
  const tx=(t,x,y,h=2.2)=>{const q=txt(t,h);put(FL,q,x,y,z(y)+.35);q.rotation.x=.2};tx('POWER',26,40.4);tx('ON',16.6,35.4,1.8);tx('OFF',35.6,35.4,1.8);tx('VTR',47,40.4)}

 /* ---------- control side: dark panel ---------- */
 {const g=new T.Group,q=new T.Group;put(FL,g,74.5,137.5,zP(74.5,137.5)+.4);g.rotation.y=-.1;g.add(ring(10,9,.6,m3));const kn=k.knob(7.4*U,5*U,{m:mG,n:40});q.add(kn);put(q,cyl(4.4,.4,k.mat('#8d9190',{metalness:.7,roughness:.35})),0,0,5);put(q,box(.8,4,.5,W),0,2,5.1);g.add(q);P('monitor',q,{turn:1,zoom:8,n:[0,0,1]});LP(txt('MONITOR',2.4),74.5,151,1.6);
  for(let i=0;i<7;i++){const a=(-60+i*50)*PI/180;if(i<7){const an=(i/6*270-135)*PI/180;LP(cyl(.5,.2,W,{seg:10}),74.5+Math.sin(an)*12,137.5+Math.cos(an)*12,.2)}}
  const sp=new T.Group;for(let i=0;i<4;i++)for(let j=0;j<4;j++)put(sp,cyl(1.1,.3,slotM,{seg:14}),-7.5+i*5,-7.5+j*5,0);LP(sp,121.5,157.5,.2);P('speaker',sp,{zoom:8})}
 /* monitor: well, hinge, door and release knob */
 {const Z=57.9;L(k.plate(fillet([[154,176.6],[154,119.4],[246,119.4],[253,126],[253,170],[246,176.6]],4).map(p=>p.map(v=>v*U)),.5*U,m3,.1*U),0,0,Z-.3);
  L(rbox(14,24,.7,1.5,PN),168,148,Z);L(rbox(5,57,.8,1,PN),157,148,Z);L(rbox(8,16,.8,1,PN),168,170,Z-.1);L(rbox(8,16,.8,1,PN),168,127,Z-.1);
  const hx=176.6,pv=k.group(root,hx*U,0,(Z+.2)*U);lcdPivot=pv;const D=fillet([[0,176],[0,120],[70,120],[76,126],[76,170],[70,176]],4);const b=side(D,9,PN,.6);b.position.z=-7.6*U;pv.add(b);const q=k.face(pv,'left',0,0,1.4*U);for(let i=0;i<6;i++)for(let j=0;j<4;j++)put(q,cyl(.6,.12,m3,{seg:10}),7+i*11,131.5+j*11.2,0);put(q,box(.35,55,.12,m3),3,148,0);P('lcddoor',b,{zoom:12,n:[.5,.25,-1]});
  const r=k.face(pv,'right',0,0,-7.7*U);put(r,rbox(66,50,.4,2,m3),-38,148,0);const s=k.screen(54*U,40.5*U,720,(g,w,h,st)=>{const c={...(st.cam||{})};c.lcd=1;drawScreen(g,w,h,c)});put(r,s,-38,148,.6);P('lcd',s,{zoom:9,n:[0,0,1]});
  {const g=new T.Group;g.add(rbox(14,20,.5,1.4,m3));const n=new T.Group;n.add(rbox(8,18,1,1,mG));for(let i=0;i<3;i++)for(let j=0;j<8;j++)put(n,cyl(.45,.4,S2,{seg:8}),-2.4+i*2.4,-7+j*2,1);put(g,n,-2.4,0,.4);L(g,260.6,148,Z-.1);P('lcdopen',g,{zoom:7});L(txt('OPEN ▷',2),260.6,162,Z+.4)}}
 {const Z=57.6;
  /* audio controls behind the cover */
  const kn=(id,x,t)=>{L(ring(9.4,8.6,.5,m3),x,104,Z);const g=new T.Group;g.add(k.knob(7.2*U,6*U,{m:mG,n:12,mark:0}));put(g,cyl(4.8,.5,m2),0,0,6);put(g,k.plate([[-1,0],[1,0],[0,5.6]].map(p=>p.map(v=>v*U)),.3*U,k.mat(W),.05*U),0,-.6,6.5);L(g,x,104,Z);P(id,g,{turn:1,zoom:7});for(let i=0;i<11;i++){const a=(i*27-135)*PI/180;L(cyl(.4,.2,W,{seg:8}),x+Math.sin(a)*10.4,104+Math.cos(a)*10.4,Z+1.9)}};kn('level1',166);kn('level2',188.5);
  const sw=(ids,x,y,at,n)=>{const g=new T.Group;g.add(rbox(4.4,n==3?6:4.8,.5,.6,slotM));const c=n==3?[1.6,0,-1.6][at]:[1.1,-1.1][at];put(g,rbox(3.6,1.6,.9,.4,k.mat('#cfd2d2')),0,c,.4);L(g,x,y,Z);P(ids,g,{zoom:6});return g};
  sw('audioinput',220.5,99.6,0);sw('audioinput',236,99.6,0);sw('audioselect',220.5,82.8,0);sw('audioselect',236,82.8,0);
  const t=(s,x,y,h=1.5,o)=>L(txt(s,h,o),x,y,Z+.3);t('FRONT',228.2,100.8);t('REAR',228.2,98.2);t('CH-1',220.5,94.2);t('CH-2',236,94.2);t('AUDIO IN',228.2,91.6);t('AUDIO SELECT',228.2,88.6);t('CH-1',220.5,86.2);t('CH-2',236,86.2);t('AUTO',228.2,84);t('MANUAL',228.2,81.4);
  L(k.frame(25*U,26*U,.3*U,.4*U,1.6*U,W),228.2,91.4,Z+.1);
  sw('monselect',209,99.4,1,3);t('MONITOR\nSELECT',206.6,106.6,1.35);['CH-1','MIX','CH-2'].forEach((q,i)=>t(q,204.4,101.2-i*1.8,1.1));
  L(k.frame(10.4*U,9.6*U,.2*U,.4*U,1*U,W),207.2,99.4,Z+.1);
  sw('inputtype',198,81.4,0,3);sw('inputtype',209.1,81.4,0,3);L(k.frame(17.2*U,10.6*U,.2*U,.4*U,1*U,W),203.6,82.5,Z+.1);t('REAR\nAUDIO IN',203.6,90.3,1.3);t('CH-1',198,85.8,1.1);t('CH-2',209.1,85.8,1.1);['LINE','MIC','+48V'].forEach((q,i)=>t(q,203.6,83.2-i*1.8,1.1));
  {const g=new T.Group;g.add(rbox(6.2,5.4,.5,.6,slotM));const n=rbox(3.6,4.4,.9,.4,k.mat('#cfd2d2'));put(g,n,-1.2,0,.4);put(g,box(.3,2.4,.1,m3),-1.2,0,1.3);L(g,180.5,81.1,Z);P('mic48',g,{zoom:6});t('FRONT MIC +48V',179,86.8,1.8);t('ON',174,81);t('OFF',187.6,81)}
  t('AUDIO\nLEVEL',177.3,91.2,1.6);
  sw('counter',251.5,98.4,0);t('COUNTER',251.5,103.2,1.6);t('TC',247.4,99.6,1.1);t('UB',247.4,97.2,1.1);sw('tcgene',251.5,81,0,3);t('TC GENE.',251.5,86.6,1.6);t('PRST',246.4,82.2,1.05);t('FREE',256.4,83,1.05);t('REC',256,81.2,1.05);t('REGEN',246.4,78.8,1.05);
  /* the cover, with openings for the knobs and the window */
  const mk=()=>{const s=poly(fillet([[155,110],[158,116.6],[210,116.6],[210,108],[258,108],[261,104],[261,65],[205,65],[196,68],[178,77],[162,84.4],[155,87]],2.4));for(const [x,y,r] of [[166,104,9],[188.5,104,9]]){const p=new T.Path;p.absarc(x*U,y*U,r*U,0,2*PI,true);s.holes.push(p)}const w=fillet([[214,76.4],[214,105.4],[242.6,105.4],[242.6,76.4]],2.4),p=new T.Path;w.forEach(([x,y],i)=>i?p.lineTo(x*U,y*U):p.moveTo(x*U,y*U));s.holes.push(p);const g=new T.Group;const e=k.ext(s,1.5*U,PN,.25*U);g.add(e);const f=k.face(g,'left',0,0,1.55*U);put(f,txt('AUDIO\nLEVEL',1.9),204.8,103,0);for(const [q,x] of [['CH-1',176.6],['CH-2',199]])put(f,txt(q,1.8),x,94.6,0);put(f,txt('PULL\nOPEN ▷',1.8),251,102,0);put(f,box(56,.3,.1,m3),0+233,71.5,0);return g};
  const c=mk();put(root,c,0,0,Z+.3);k.extra('audio',c,true);P('audiocover',c,{zoom:10,n:[0,0,1],at:[215*U,90*U,3*U]});
  const h=k.group(root,0,64*U,(Z+.6)*U),o=mk();o.position.y=-64*U;h.add(o);h.rotation.x=2.0;k.extra('audio',h);P('audiocover',o,{zoom:10,n:[0,-.2,-1],at:[215*U,90*U,0]});
  {const g=cyl(2.6,61,mG);g.rotation.y=PI/2;put(root,g,201.4,63.2,55.4)}
  /* monitor buttons above the cover */
  L(rbox(47,9,.8,1.6,PN),234,112.4,Z-.1);const mb=(id,x)=>{const g=new T.Group;g.add(rbox(10.6,4.2,1.8,.7,btnM));L(g,x,111,Z+.6);P(id,g,{press:1,zoom:6});return g};mb('lcdbright',221.5);mb('lcdbright',235);const d=mb('display',251.5);put(d,k.frame(5*U,1.4*U,.2*U,.2*U,.5*U,W),0,0,1.8);L(txt('– LCD BRIGHT +',1.7),228.4,115.2,Z+.8);L(txt('DISPLAY',1.7),251.5,115.2,Z+.8)}
 LS(k.screw(3.6*U),267,192,-.2);LS(k.screw(3.6*U),292.6,29.6,-.2);{const h=new T.Group;h.add(rbox(7,4.6,.4,2.2,slotM));LS(h,246.6,40.2,0)}

 /* ---------- front: lens mount, front panel, filter, connectors ---------- */
 {const f=(o,z,y,x=-.5)=>FN(o,x,y,z);
  const br=k.mat('#8c8f90',{metalness:.75,roughness:.35});
  {const g=new T.Group;put(root,g,-.4,CY,-.5);const q=k.face(g,'front');q.add(ring(35,26,3.4,S2));put(q,ring(33.4,26,1.4,br),0,0,3.4);for(const s of [-1,1])for(const y of [-31.5,31.5]){put(q,rbox(9.4,12,3.4,4.4,S2),s*23.4,y,0);put(q,k.screw(3*U),s*23.4,y,3)}
   put(q,k.screw(2*U),0,-29.6,4);P('lensmount',g,{zoom:12,n:[-1,0,0]});
   const r=new T.Group;put(root,r,-5.2,CY,-.5);const p=k.face(r,'front');p.add(ring(27.6,24,5,mG));p.add(ring(25,20.6,6.6,br));const lv=k.plate(fillet([[20,17],[25,7],[40.6,17],[41,20],[36,27],[33,27]],2).map(a=>a.map(v=>v*U)),3*U,mG,.5*U);put(p,lv,0,0,3);for(const [z,y] of [[23.4,18.2],[27.4,11.2]])put(p,k.screw(2.6*U),z,y,6);P('mountring',r,{turn:1,zoom:11,n:[-.3,.3,1]});
   const pl=new T.Group;pl.add(rbox(17,7,2.4,2,mG));for(const s of [-1,1])put(pl,k.screw(1.7*U),s*5,0,2);put(q,pl,0,24,8);
   const hole=cyl(20.6,.3,m3);put(q,hole,0,0,1);{const s=poly(Array.from({length:60},(_,i)=>{const a=i/60*2*PI;return [Math.cos(a)*15,Math.max(-13.2,Math.min(13.2,Math.sin(a)*15))]}));const w=k.ext(s,.6*U,k.mat('#1c2c3a',{roughness:.05,metalness:.4,envMapIntensity:1.3}),.05*U);put(q,w,0,0,1.4)}}
  /* FILTER */
  f(cyl(12,3.6,S2),29.5,142);f(k.screw(2.6*U),22.6,123,-3.4+3);{const g=new T.Group;g.add(k.knob(8*U,7.6*U,{m:btnM,n:34,mark:0}));put(g,cyl(4.6,.3,m2),0,0,7.6);put(g,txt('1',2.4),0,5.6,7.9);f(g,29.5,142,-4);P('filter',g,{turn:1,zoom:8,n:[0,0,1]})}
  /* panel with ZEBRA, VTR, AUTO WHITE and the level wheel */
  f(k.plate(fillet([[-28.4,55],[4,55],[8.6,51],[38,51],[38,21],[31,20],[31,15.6],[21,15.6],[14,20],[7,15.6],[-20,15.6],[-20,20],[-28.4,21]],2).map(p=>p.map(v=>v*U)),1.4*U,PN,.4*U),0,0,-.4);
  for(const [z,y] of [[-25.6,17.6],[35,17.6]])f(k.screw(3*U),z,y,-.6);
  const lev=(id,z,y,w,h,rot,lim)=>{const g=new T.Group;g.add(k.frame(w*U,h*U,1.6*U,.9*U,2*U,m2));put(g,rbox(7,5.6,.2,.4,slotM),0,0,.6);const l=new T.Group;l.add(cyl(1.3,5,met,{top:1.8,seg:18}));l.rotation.set(rot[0],rot[1],0);put(g,l,0,0,.4);f(g,z,y,-1.8);P(id,g,{zoom:7,n:[0,0,1]})};
  lev('zebra',-11.5,42.5,16,11,[0,-.5]);lev('awb',14,38.4,12.8,15.4,[.0,0]);
  {const g=new T.Group;g.add(ring(8,6.8,1.6,m3));const c=roundBtn(6.6,2.4,btnM,1);g.add(c);f(g,-11.5,27,-1.8);P('frontvtr',c,{press:1,zoom:7})}
  {const g=new T.Group;put(root,g,3.4,17,14);const w=cyl(8,5,btnM);w.position.y=2.5*U;w.rotation.x=PI/2;g.add(w);for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.6,4.6,.5,mG);b.position.set(Math.cos(a)*8*U,0,Math.sin(a)*8*U);b.rotation.y=-a;g.add(b)}const n=txt('5',2);n.position.set(-8.3*U,0,0);n.rotation.y=-PI/2;g.add(n);P('frontlevel',g,{turn:1,zoom:7,n:[-1,0,0]})}
  const t=(s,z,y,h=2.2,o)=>f(txt(s,h,o),z,y,-1.95);t('OFF',-12.6,50);t('ZEBRA',-2,50);t('ON',-22.6,42.4,1.9);t('SKIN\nAREA',.6,42.4,1.9);t('VTR',.6,27,1.9);t('AUTO\nWHITE',26,42.6,1.9);t('ACCU\nFOCUS',26,34.4,1.9);t('AUDIO',13.6,26.4,1.9);t('LEVEL CH-1',13.6,23,1.9);
  /* cable clamp and vent block */
  {const g=new T.Group;g.add(k.frame(20*U,11*U,1.6*U,1*U,1*U,m2));for(let i=0;i<3;i++)put(g,rbox(5,9,1.8,1,mG),-6+i*6,0,0);f(g,-28.6,144.6);P('cableclamp',g,{zoom:8,n:[0,0,1]});const c=new T.Group;c.add(rbox(9,14,2,1,mG));put(c,k.screw(2.2*U),2,0,2);put(c,box(1.6,14,5,mG),-4,0,0);f(c,-37,118);P('cableclamp',c,{zoom:8,n:[0,0,1]})}
  /* bracket and plug for the viewfinder */
  tag(flat([0.4,45].map((x,i)=>fillet([[-20,i?172:158],[25,i?172:158],[25,i?175:180],[-20,i?175:180]],3).map(([z,y])=>[x,y,z])),S1));
  {const g=new T.Group;g.add(ring(10,7.6,2.6,met));g.add(cyl(7.6,.6,m3));for(let i=0;i<6;i++){const a=i/6*2*PI;put(g,cyl(.8,1.4,gold,{seg:10}),Math.cos(a)*4.6,Math.sin(a)*4.6,.6)}put(g,rbox(1.6,2,2,.4,met),0,7,.6);f(g,2.6,168.5,.3);P('vfconn',g,{zoom:8});for(const [z,y] of [[-6,177.6],[11,161]]){f(cyl(3,1.4,S2),z,y,.3)}f(txt('VF',2.4),2.6,155.4,-.7)}
  /* FRONT MIC IN and LENS, 37 mm back on the grip side */
  const w=(o,z,y,x=36.9)=>FN(o,x,y,z);
  {const g=new T.Group;g.add(ring(11.5,9.4,2.6,met));put(g,cyl(9.4,1,m2),0,0,0);for(const [a,b] of [[0,4.2],[3.6,0],[0,-4.2]])put(g,cyl(1.3,.3,slotM,{seg:14}),a,b,1);put(g,rbox(5,9,4,1.4,met),-12.6,0,0);w(g,-45.5,47.5);P('frontaudio',g,{zoom:8,n:[-1,0,.5]});for(const [z,y] of [[-35.4,57.6],[-55.4,37.6],[-50.4,32.2],[-35.4,17]])w(k.screw(2*U),z,y)}
  {const g=new T.Group;g.add(ring(8,5.8,3,met));put(g,cyl(5.8,.8,m3),0,0,0);for(let i=0;i<12;i++){const q=i<8?[4,i/8]:[1.8,(i-8)/4],a=q[1]*2*PI;put(g,cyl(.5,.5,gold,{seg:8}),Math.cos(a)*q[0],Math.sin(a)*q[0],.8)}w(g,-43,24.5);P('lensconn',g,{zoom:8,n:[-1,0,.5]})}
 }
 {const l=(t,x,y,a='right')=>{const q=txt(t,2.1,{align:a});R(q,x,y,-(zL(x,y)+.3))};R(txt('FRONT',2.1),47,51,-61.8);R(txt('MIC IN ▷',2.1),47,47.6,-61.7);{const q=txt('LENS',2.1);put(FR,q,-47,26,57.9);q.rotation.x=.3}}
 /* viewfinder mount: block on two rods, main sliding ring, round plate with four holes for the other eye */
 {const g=new T.Group;root.add(g);g.add(flat([-14,-2.6].map(x=>fillet([[-24.4,186],[29.6,186],[43,188],[58.4,197],[58.4,212],[50,219],[30,219],[17,219],[-12,219],[-24.4,206]],4).map(([z,y])=>[x,y,z])),S1));g.add(flat([-2.6,12.4].map(x=>fillet([[-24.4,186],[29.6,186],[29.6,200],[18,217],[-12,217],[-24.4,200]],4).map(([z,y])=>[x,y,z])),S1));P('vfmount',g,{zoom:11,n:[-.6,.2,1],at:[-6*U,204*U,30*U]});
  const rd=new T.Group;root.add(rd);for(const z of [-17.5,23]){const c=cyl(5,24,met);c.rotation.y=PI/2;put(rd,c,12,193.6,z);const e=cyl(6,1.6,mG);e.rotation.y=PI/2;put(rd,e,34.6,193.6,z)}
  const s=new T.Group;put(root,s,0,204,2.6);const q=k.face(s,'front');put(q,cyl(16,4,m2),0,0,14);put(q,cyl(17.2,16,btnM),0,0,17);put(q,many(Array.from({length:44},(_,i)=>{const a=i/44*2*PI;return [1.4,1.2,15,new T.Matrix4().makeRotationZ(a).multiply(new T.Matrix4().makeTranslation(17.4*U,0,0))]}),btnM),0,0,25);put(q,cyl(14.6,3,m2),0,0,33);put(q,rbox(27,20,3.4,2,mG),0,0,35.6);P('vfring',s,{turn:1,zoom:9,n:[-.2,.4,1],at:[-25*U,14*U,10*U]});
  const e=new T.Group;put(root,e,-14,204,43);const u=k.face(e,'front');u.add(cyl(15.5,3.4,S2));put(u,cyl(13,.4,m2),0,0,3.4);for(const [a,b] of [[0,6.4],[-6.2,0],[6.2,0],[0,-6.4]]){put(u,ring(2.7,1.7,.6,met),a,b,3.7);put(u,cyl(1.7,.2,slotM),a,b,3.7)}P('vfplate',e,{zoom:8,n:[-1,.1,.2]});
  const n=new T.Group;put(root,n,6.4,202,29);const sh=new T.Group;sh.add(cyl(3,8,met));put(sh,k.knob(9*U,8*U,{m:btnM,n:22,mark:0}),0,0,8);n.rotation.x=-.95;n.add(sh);P('vfknob',n,{turn:1,zoom:8,n:[0,0,1]})}

 /* ---------- handle ---------- */
 {const HZ=2.6,sec=(x,y,h,w,a,e=4)=>Array.from({length:44},(_,i)=>{const t=i/44*2*PI,c=Math.cos(t),s=Math.sin(t),z=Math.sign(c)*Math.abs(c)**(2/e),v=Math.sign(s)*Math.abs(s)**(2/e);return [x-Math.sin(a)*v*h,y+Math.cos(a)*v*h,HZ+z*w]});
  const sw=(J,m)=>skin(J.map(([A,B1,w])=>{const dx=A[0]-B1[0],dy=A[1]-B1[1];return sec((A[0]+B1[0])/2,(A[1]+B1[1])/2,Math.hypot(dx,dy)/2,w,Math.atan2(-dx,dy))}),m,3),J=[[[1,160],[50,172],16],[[1,176],[42,176],15],[[1,190],[34.6,189],13.4],[[1,204],[28,203],13.2],[[1,220],[23.8,219],13.2],[[1.6,232],[24.6,226],13.2],[[4,239],[27,228],13.2],[[11,242.2],[34,228.6],13.2],[[30,245],[46,230],13.2]];
  for(let x=54;x<196;x+=4)J.push([[x,lerp([[50,247.4],[70,250.4],[100,252.4],[125,253],[196,253]],x)],[x,lerp([[54,231.6],[100,234.6],[130,235.6],[196,235]],x)+Math.sin((x-54)/19*2*PI)*.8],13.2]);
  J.push([[203,252],[199,234],13.2],[[215,248],[205,232],13.2],[[228,239.6],[211,226],13.2],[[240,229],[217,218],13.2],[[253,216],[222,210.6],13.6],[[262,206],[223.4,204.6],14],[[268,199],[222,199],15]);
  const g=new T.Group;g.add(sw(J,S1));g.add(stack(fillet([[216,-14],[216,19],[262,19],[271,12],[271,-7],[262,-14]],6),[[197,1],[201.4,1],[202.6,.97]],S1,243,2.6));root.add(g);P('handle',g,{zoom:14,at:[130*U,244*U,14*U],n:[0,.4,1]});
  /* accessory shoe */
  const s=new T.Group;s.add(rbox(50,27,5,1.4,S2));put(s,rbox(46,18,.4,.6,m2),0,0,5);for(const y of [-1,1])put(s,rbox(46,3.4,2.2,.4,met),0,y*11,5);put(s,txt('▷',5),4,0,5.5);TP(s,26.4,244.4,HZ);P('shoe',s,{zoom:8});
  for(const x of [57,152]){const h=new T.Group;h.add(ring(x<100?4.6:6,2.6,1,met));h.add(cyl(2.6,.3,slotM));TP(h,x,x<100?249.4:252.6,HZ);P('screwhole',h,{zoom:7})}
  const ey=(x,y,z)=>{const h=new T.Group;h.add(ring(4.6,2.2,1.2,met));h.add(cyl(2.2,.4,slotM));(z>0?L:R)(h,x,y,z);P('beltring',h,{zoom:7})};ey(209,241.5,15.4);ey(21,240,-10.4)}

 /* ---------- top: microphone screw holes, cassette cover, tape buttons ---------- */
 {const s=k.group(root,72.5*U,184.6*U,-24.5*U);s.rotation.z=.33;const q=k.face(s,'top');q.add(rbox(30,14,3,1.6,S1));for(const x of [-7.6,7.6]){put(q,ring(3.4,1.7,.4,m2),x,0,3);put(q,cyl(1.7,.3,slotM),x,0,3)}put(q,box(.8,9,.2,m2),0,0,3);P('micholes',s,{zoom:8,n:[0,1,-.2]})}
 {const CP=[[-51.4,169],[-55.4,170],[-55,178],[-52.6,187],[-47.6,195.6],[-41,201.6],[-33,204.8],[-24,205.4],[-13.6,205.4],[-13.6,199]],cv=()=>{const g=new T.Group;g.add(flat([114,115.4,250.6,252].map((x,i)=>CP.map(([z,y])=>i==0||i==3?[x,y-(y>190?1:0),z+(z<-40?1:0)]:[x,y,z])),S1));const q=k.face(g,'top');for(let i=0;i<3;i++)for(const [a,b] of [[126,148],[178,240]])put(q,box(b-a,.5,.2,S2),(a+b)/2,31-6-i*4.4,205.5);const w=new T.Group;w.add(rbox(28,7,.5,1.6,m3));const n=new T.Group;n.add(rbox(17,5.4,1.6,1,mG));for(let i=0;i<6;i++)put(n,box(.6,5,.4,m3),-6+i*1.4,0,1.6);put(w,n,-3,0,.3);put(q,w,162,29,205.2);const d=new T.Group;for(let i=0;i<7;i++)for(let j=0;j<3;j++)put(d,cyl(.6,.2,S2,{seg:8}),-9+i*3+(j%2)*1.5,-3+j*3,0);put(q,d,162,19.4,205.5);
    const pl=k.group(g,184*U,193.4*U,-49.4*U);pl.rotation.x=-1.05;return [g,w]};
  const [a,wa]=cv();root.add(a);P('tapecover',a,{zoom:12,n:[0,1,-.7],at:[183*U,203*U,-34*U]});P('tapeopen',wa,{zoom:8,n:[0,0,1]});k.extra('tape',a,true);
  const h=k.group(root,0,169*U,-55.4*U),[b,wb]=cv();b.position.set(0,-169*U,55.4*U);h.add(b);h.rotation.x=-1.75;P('tapecover',b,{zoom:12,n:[0,1,-.7],at:[183*U,203*U,-34*U]});P('tapeopen',wb,{zoom:8,n:[0,0,1]});k.extra('tape',h);
  /* opening under the cover, with a MiniDV cassette in it */
  const o=new T.Group;root.add(o);const bz=flat([116,250].map(x=>[[-50,172],[-54.6,172],[-53.8,180],[-51,188],[-46,196],[-39,201],[-31,203.6],[-15,203.6],[-15,198]].map(([z,y])=>[x,y,z])),S2);o.add(bz);const q=k.face(o,'top');put(q,rbox(126,27,.3,2,slotM),183,29.6,203.5);put(q,rbox(118,5,.8,1,mG),183,19.4,203.7);for(const x of [140,226])put(q,rbox(6,18,1.6,1,mG),x,32,203.7);
  const c=new T.Group;c.add(rbox(66,12.2,2.4,1,k.mat('#26292c',{roughness:.35})));put(c,rbox(44,8,.2,.6,k.mat('#dfe2e0')),-6,0,2.4);put(c,rbox(6,3,.3,.5,k.mat('#c8302a')),26,0,2.4);put(q,c,183,32,203.7);P('tapeslot',o,{zoom:12,n:[0,1,-.5],at:[183*U,204*U,-32*U]});k.extra('tape',o)}
 {/* name plate on the cassette side */const Zp=54.4,g=new T.Group,O=(d)=>fillet([[-228.3-d,154.7+d],[-137.8+d,154.7+d],[-145.7+d,131-d],[-226-d,131-d]],3).map(p=>p.map(v=>v*U));g.add(k.plate(O(2.4),1.4*U,S2,.5*U));put(g,k.plate(O(0),.5*U,k.mat('#1c2529',{roughness:.3}),.1*U),0,0,1.3);put(g,rbox(37.6,15.4,.3,1.4,k.mat('#27343a',{roughness:.2})),-164.2,144,1.7);put(g,txt('GY-DV5100',2.6),-213.5,149,1.9);put(g,txt('PROFESSIONAL DV',2.6),-207,138,1.9);put(FR,g,0,0,Zp-1)}
 {const mk=(up)=>{const g=new T.Group;g.add(stack(fillet([[114,15.6],[114,31],[213,31],[213,15.6]],4),[[199,1],[204.4,1],[205.6,.985]],S1,163.5,23));put(g,rbox(9,5,3,2,S1),0,0,0).visible=false;return g};
  const a=mk();root.add(a);P('opcover',a,{zoom:10,n:[0,1,.6],at:[163*U,205*U,28*U]});k.extra('keys',a,true);
  const h=k.group(root,0,203*U,16*U),b=mk();b.position.set(0,-203*U,-16*U);h.add(b);h.rotation.x=-1.75;P('opcover',b,{zoom:10,n:[0,-1,-.4],at:[163*U,200*U,28*U]});k.extra('keys',h);
  const g=new T.Group;root.add(g);const q=k.face(g,'top');put(q,rbox(96,14.6,1.6,2,m2),163.5,-23.4,199);const K=(id,x,l,sym)=>{const c=new T.Group;c.add(rbox(11.4,6.6,2,.8,mG));if(sym)put(c,txt(sym,3.2),0,0,2.1);put(q,c,x,-25,200.4);P(id,c,{press:1,zoom:6});put(q,txt(l,1.6),x,-19.6,200.8)};K('blank',125.6,'BLANK SEARCH');K('rew',141,'REW','◁◁');K('tstop',156,'STOP','□');K('ff',171,'FF','▷▷');K('play',186,'PLAY','▷');K('still',201,'STILL','❚❚');k.extra('keys',g)}

 /* ---------- rear ---------- */
 const X8=318.7;
 {/* plate on the rear of the body and the Anton-Bauer battery holder: pages 19, 20, 36 and 102 */
  const bk=new T.Group;root.add(bk);bk.add(flat([276,288.6].map((x,i)=>fillet([[-39.4,80],[-39.4,204.6],[40.6,204.6],[40.6,80]],2).map(([z,y])=>[x,y,z])),S1));bk.add(flat([281,286].map(x=>[[-41,53],[-41,81],[41,81],[41,53]].map(([z,y])=>[x,y,z])),S1));
  for(const z of [-21,20.4])put(root,rbox(10,13,3,1,S2),281.4,203.2,z-1.5).rotation.x=-PI/2;
  const bq=k.face(bk,'rear');for(const z of [36.5,-35.2])put(bq,k.screw(4.4*U),-z,57.4,286);for(const [z,y,r] of [[20.7,61.7,3.2],[-20.7,61.7,3.2],[0,63.6,2.8]]){put(bq,cyl(r,2.4,met),-z,y,286);put(bq,cyl(r*.45,.2,slotM),-z,y,288.4)}put(bq,rbox(29,4.6,2.4,.6,m2),0,58,286);
  {const H=new T.Group,q=k.face(H,'rear'),c0=(x,y,r,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
   const base=k.plate(fillet([[-38.9,80.5],[-38.9,205],[39.3,205],[39.3,80.5]],3).map(p=>p.map(v=>v*U)),2.7*U,m2,.3*U);put(q,base,0,0,291.3);put(q,rbox(74,120,3,2,m2),0,142.7,288.4);
   /* front part, with the cut-out for the contacts and the three guide holes */
   const slot=y=>[[-38.9,y+3.5],...c0(-26,y,6,2.52,.62).map(p=>p),[-17,y+2.6],...c0(-17,y,2.6,PI/2,-PI/2,8),...c0(-26,y,6,-.62,-2.52),[-38.9,y-3.5]].reverse();
   const cut=[[-38.9,115.6],[-19.4,115.6],[-18.4,116.6],[-18.4,164],[-19.4,165],[-38.9,165]],o=[...c0(36.3,83.5,3,-PI/2,0,5),...c0(36.3,202,3,0,PI/2,5),...c0(-35.9,202,3,PI/2,PI,5),...slot(185).reverse(),...cut.slice().reverse(),...slot(94.6).reverse(),...c0(-35.9,83.5,3,PI,1.5*PI,5)],sh=poly(o);
   {const p=new T.Path;[...c0(14,140,5.6,.55,2*PI-.55,20),...c0(25,140,2.8,-PI/2,PI/2,8)].forEach(([x,y],i)=>i?p.lineTo(x*U,y*U):p.moveTo(x*U,y*U));sh.holes.push(p)}
   put(q,k.ext(sh,8*U,BT,.3*U),0,0,294);put(q,box(.35,122,.1,m3),-8.6,142.7,302.35);
   for(const [x,y] of [[33.7,199],[-33.3,170],[-33.3,111],[33.7,87]]){put(q,ring(4,2.4,.3,m2),x,y,302.2);put(q,k.screw(2*U),x,y,302)}
   P('holder',H,{zoom:13,n:[.7,.15,1],at:[300*U,142*U,0]});root.add(H);
   {const g=new T.Group;for(const [x,y,r,l] of [[-22,153,2.1,9],[-22,124,2.1,9],[-26,131,1.2,7]]){put(g,cyl(r*1.5,1,m2),x,y,294);put(g,cyl(r,l,gold,{top:r*.8}),x,y,294)}k.face(H,'rear').add(g);P('holdpins',g,{zoom:8,n:[-.5,.2,1],at:[-23*U,139*U,298*U]})}
   {const g=new T.Group;put(g,rbox(7,29,6,1.6,m2),0,0,0);for(let i=0;i<9;i++)put(g,box(6.6,.8,.7,mG),0,-11.2+i*2.8,6);L(g,294.8,188.5,37.6);P('release',g,{press:1,zoom:8,n:[.6,.1,1]})}
   k.extra('np1',H,true);}
  }
 {/* battery case SCV2978-002 */const g=new T.Group;root.add(g);const c=(x,y0,y1,d)=>fillet([[-39.6+d,y0+d],[39.6-d,y0+d],[39.6-d,y1-d],[-39.6+d,y1-d]],2).map(([z,y])=>[x,y,z]);
  g.add(flat([c(290,54,223,.8),c(290.8,54,223,0),c(316,54,223,0),c(316.8,54,223,.8)],BT));
  const cap=new T.Group;cap.add(flat([290,316.4,317.4].map((x,i)=>fillet([[-39.6,240],[39.2,223.6],[39.4,256],[30,257.6],[0,258.8],[-30,257.6],[-39.6,256]],1.6).map(([z,y])=>[x,y-(i==2?(y>250?1:0):0),z])),BT));{const q=k.face(cap,'rear');put(q,ring(8.6,4.2,.8,m2),-29.8,237.4,317.3);put(q,cyl(4.2,.5,m3),-29.8,237.4,317.3)}root.add(cap);P('battcase',cap,{zoom:11,n:[1,.4,0]});
  g.add(flat([290.6,316].map(x=>[[-39.4,222],[39.4,222],[-39.4,239.4]].map(([z,y])=>[x,y,z])),BT));
  const q=k.face(g,'rear',0,0,0),gr=[];for(let i=0;i<5;i++)gr.push([78.8,1.6,.5,new T.Matrix4().makeTranslation(0,(209+i*3.6)*U,317*U)]);const M=(w,h,x,y,d)=>gr.push([w,h,d,new T.Matrix4().makeTranslation(x*U,y*U,316.9*U)]);
  for(let i=0;i<16;i++){const y=68.8+i*7.6,e=30.4-(i*.62);M(e*2,4.6,0,y,2.6);const w=39.4-e-5;for(const s of [-1,1])M(w,4.6,s*(39.4-w/2),y,2.6)}q.add(many(gr,BT));
  for(const [z,y,r] of [[23.2,176,5],[-1,176,5],[3,121,6],[-25.5,121,6]]){const s=new T.Group;s.add(cyl(r,5,m2));put(s,k.screw(4*U),0,0,5);put(q,s,-z,y,317.4)}for(const z of [-36,36])put(q,k.screw(2.6*U),z,57.6,317);
  P('battcase',g,{zoom:15,n:[1,.1,.5],at:[318*U,140*U,0]});
  const pk=new T.Group;pk.add(rbox(17,28,2,2,m2));put(pk,rbox(14,10,2.4,1.4,mG),0,1.4,1.6);put(pk,txt('PUSH',2.4),0,1.4,4.1);R(pk,303.6,242,-39.4);P('battpush',pk,{press:1,zoom:8});
  k.extra('np1',g);k.extra('np1',cap);k.extra('np1',pk)}
 {const f=(o,z,y,d=0)=>B(o,X8+d,y,z);{const rr=e=>fillet([[-45+e,7+e],[-50+e,9.4+e],[-55+e,16],[-57.3+e,28],[-55.4+e,44],[-48+e,53-e],[45-e,53-e],[53.5-e,44],[56.8-e,28],[54.2-e,16],[50.6-e,9.6+e],[45-e,7+e]],3);tag(flat([316,318.6].map(x=>rr(.9).map(([z,y])=>[x,y,z])),S1))}f(txt('PHONES',2.5),11.2,49.2);f(txt('DV',2.5),32,43.8);f(txt('INT',2.5),22.9,43.8);f(txt('TALLY',2.5),-31.5,49.4);f(txt('▽ DC IN',2.5),13.4,34.5);f(txt('DC OUT',2.5),41,29.5);f(txt('△',2.4),39.7,33.8);f(txt('CH-1',2.3),-10.2,14.3);f(txt('CH-2',2.3),-38.8,14.3);f(txt('REAR AUDIO IN',2.3),-24.8,10.6);
  {const ln=(z,y,w,h)=>f(box(w,h,.1,W),z,y,.1);ln(33.6,42,12,.3);ln(39.5,41.4,.3,1.4);ln(27.5,41.4,.3,1.4);ln(23,41.6,.3,1.6);for(const s1 of [1,-1]){ln(-24.8+s1*13.4,11.6,.3,2);ln(-24.8+s1*12.7,10.6,1.6,.3)}}
  {const g=new T.Group;g.add(ring(4.5,3.2,1.4,m2));const l=k.mesh(new T.SphereGeometry(3.1*U,24,12,0,2*PI,0,PI/2),k.mat('#5a1216',{roughness:.25}));l.rotation.x=PI/2;put(g,l,0,0,.4);f(g,-21.4,45.9);P('tally',g,{zoom:7})}
  for(const z of [-10.2,-38.2]){const g=new T.Group;g.add(ring(11.2,9,2,m2));g.add(cyl(9,.6,m3));put(g,cyl(7.6,1.2,mG),0,0,0);for(const [x,y] of [[-4.2,0],[4.2,0],[0,-3.6]])put(g,cyl(1.3,.2,slotM,{seg:14}),x,y,1.2);put(g,rbox(9.6,5.8,3,2,met),0,13,0);put(g,txt('PUSH',1.8,{color:'#444'}),0,13,3.1);for(const [x,y] of [[-10,10],[10,-10]]){put(g,cyl(3.4,1.4,m2),x,y,0);put(g,k.screw(2*U),x,y,1.2)}f(g,z,28.6);P('rearaudio',g,{zoom:8})}
  {const g=new T.Group;g.add(k.frame(7.4*U,5*U,1.4*U,.6*U,.6*U,met));put(g,box(5.6,3.6,.2,slotM),0,0,.1);put(g,box(3,1,1,mG),0,-.4,.2);f(g,39.7,38.1);P('dv',g,{zoom:7})}
  {const g=new T.Group;g.add(rbox(7.6,4.6,.4,.5,slotM));put(g,rbox(3,3.6,1.6,.4,mG),-1.8,0,.3);put(g,box(.3,3.2,.2,W),-1.8,0,1.9);f(g,25.7,38.1);P('dvint',g,{zoom:7})}
  {const g=new T.Group;g.add(rbox(23,23,1.4,1,met));put(g,ring(9.6,8.2,1.2,met),0,0,1.4);put(g,cyl(8.2,.2,m3),0,0,1.4);for(const [x,y] of [[-4.4,0],[-1.6,-3.4],[2,-2.6],[4.2,.8]])put(g,cyl(1,2.4,met,{seg:12}),x,y,1.4);for(const [x,y] of [[8.4,9],[-8.4,-9]])put(g,k.screw(1.7*U),x,y,1.2);f(g,15.6,20);P('dcin',g,{zoom:8})}
  {const g=new T.Group;g.add(ring(5,3,1.6,met));put(g,cyl(3,.2,slotM),0,0,.2);put(g,ring(2.2,1.6,.6,m2),0,0,.4);f(g,11.2,41.8);P('phones',g,{zoom:7})}
  {const g=new T.Group;g.add(ring(6.6,4.6,2.4,met));put(g,cyl(4.6,.6,m3),0,0,0);for(const [x,y] of [[-1.6,1.6],[1.6,1.6],[-1.6,-1.6],[1.6,-1.6]])put(g,box(.9,.9,.6,gold),x,y,.6);f(g,41,20.2);P('dcout',g,{zoom:7})}}
 /* ---------- cassette side: outputs ---------- */
 {const z=(x,y)=>zL(x,y),r=(o,x,y,d=0)=>R(o,x,y,-(z(x,y)+d));
  for(const [y,n] of [[33.7,1],[19.7,2]]){const g=new T.Group;g.add(ring(6,4.4,1,met));g.add(cyl(4.4,.4,k.mat(n==1?'#e8e8e4':'#b02a24')));put(g,ring(3.4,2.4,4.4,met),0,0,0);put(g,cyl(1.4,.5,slotM),0,0,.4);r(g,290.7,y);P('lineout',g,{zoom:7});r(txt('CH-'+n,1.7),281,y+4,.3)}r(txt('LINE OUT',2.1),290,42.6,.4);
  {const g=new T.Group;g.add(ring(7.2,5.4,1.6,m2));g.add(cyl(5.4,.4,m3));for(const [x,y] of [[-2,1.6],[2,1.6],[-2.6,-1.4],[2.6,-1.4]])put(g,cyl(.6,.3,slotM,{seg:10}),x,y,.4);put(g,box(2,1,.5,mG),0,-3.4,.4);r(g,269.5,23.7);P('ycout',g,{zoom:7});r(txt('Y/C OUT',2.1),268.6,34,.4)}
  {const g=new T.Group;g.add(ring(7,4.4,.8,met));const b=k.bnc();b.scale.setScalar(.95);g.add(b);r(g,249.5,23.7);P('monitorout',g,{zoom:7});r(txt('MONITOR OUT',2.1),248,34,.4)}
  for(const [x,y] of [[15,152],[275,191],[281+3,47]])r(k.screw(3.4*U),x,y,-.4)}
 /* ---------- underneath ---------- */
 {const g=new T.Group;root.add(g);g.add(flat([8,52].map(x=>[[-32.6,10.6],[-32.6,1],[-31.4,0],[-29.4,0],[-28.2,1],[-28.2,6.4],[27.6,6.4],[27.6,1],[28.8,0],[31.2,0],[32.4,1],[32.4,10.6]].map(([z,y])=>[x,y,z])),mG));const q=k.face(g,'bottom');for(const s of [-1,1])put(q,box(30,9,6,met),30,s*13,-6.8);P('frontbase',g,{zoom:11,n:[-.3,-1,.4],at:[30*U,2*U,0]});
  const r=new T.Group;root.add(r);r.add(flat([243,246,287,290].map((x,i)=>[[-38+(i%3?6:0),7.4],[-38+6,1.4],[32,1.4],[38,7.4]].map(([z,y])=>[x,i%3?y:Math.max(y,5),z])),mG));const u=k.face(r,'bottom');put(u,rbox(10,24,1,1,met),252,0,-1.6);put(u,rbox(8,9,.4,1,slotM),252,0,-.6);P('rearbase',r,{zoom:11,n:[0,-1,.4],at:[262*U,1*U,0]});
  const b=new T.Group;b.add(ring(6.4,5,1,m2));b.add(cyl(4.8,1.6,k.mat('#c9ccca')));put(u,b,272,0,-1.2);P('breaker',b,{press:1,zoom:7})}

 /* ---------- viewfinder VF-P115B: shape from page 30, proportions read from photographs ---------- */
 const V=new T.Group;root.add(V);((root)=>{
  const yc=192,zc=79,bx=(s,x)=>fillet([[-61,168],[21,168],[21,216],[-61,216]],7).map(([z,y])=>[x,yc+(y-yc)*s,-20+(z+20)*s]);
  const g=new T.Group;g.add(skin([bx(.86,-125),bx(.94,-123.4),bx(1,-119),bx(1,-60)],VG,1));g.add(skin([bx(.995,-60),bx(.995,-37),bx(.96,-36)],DK('#1b1d1f',.5),2));
  /* dome and arm to the eyepiece */
  const ar=(z,r,x=-97)=>Array.from({length:40},(_,i)=>{const t=i/40*2*PI;return [x+Math.cos(t)*r*1.02,yc+Math.sin(t)*r*.86,z]});g.add(skin([ar(-24,2),ar(-22,12),ar(-14,21),ar(-2,27),ar(12,28.2),ar(40,28.4),ar(40.6,27.8),ar(41.2,28.4),ar(52,28.4)],VG,3));
  const el=(y,s)=>fillet([[-125.4,50],[-68.6,50],[-68.6,108],[-100,108],[-125.4,84]],6).map(([x,z])=>[-97+(x+97)*s,y,76+(z-76)*s]);g.add(flat([el(yc-25.6,.93),el(yc-22,1),el(yc+22,1),el(yc+25.6,.93)].map(r=>r.map(([x,y,z])=>[x,y,z])),VG));
  root.add(g);P('vf',g,{zoom:15,n:[-.5,.4,1],at:[-90*U,yc*U,30*U]});
  const pad=rbox(24,28,2,2,VG);put(k.face(root,'top'),pad,-84,-78,yc+25);
  /* front: tally light and name plate */
  {const f=k.face(root,'front');put(f,rbox(46,12,1,3,m2),-22,yc,124.4);const t=new T.Group;t.add(ring(3.4,2.4,1,mG));const l=k.mesh(new T.SphereGeometry(2.4*U,20,10,0,2*PI,0,PI/2),k.mat('#7a1a1c',{roughness:.25}));l.rotation.x=PI/2;t.add(l);put(f,t,-36,yc,125.2);P('vftallylight',t,{zoom:7});put(f,txt('JVC',4),-13,yc,125.6);put(f,k.screw(2*U),12,yc-2,124.6)}
  /* rear: mounting guide, stopper screw */
  {const f=k.face(root,'rear'),r=new T.Group;for(const y of [-15,15]){put(r,rbox(72,3,5,.6,m2),0,y,0);put(r,rbox(72,5.4,1.6,.4,m2),0,y*.92,4)}put(f,r,18,yc+4,-36.4);P('vfguide',r,{zoom:9,n:[.2,.2,1]});const s=new T.Group;s.add(cyl(2.8,10,met));put(k.face(root,'top'),s,-44,52,yc+23.6);P('vfstopper',s,{turn:1,zoom:7})}
  /* CONT, BRIGHT and TALLY on the corner beside the arm */
  {const f=k.face(root,'left'),kn=(id,x)=>{const c=new T.Group;c.add(cyl(4.6,3,m2));put(c,cyl(4,6,mG,{top:2.8}),0,0,3);put(f,c,x,yc-12,20.8);P(id,c,{turn:1,zoom:8,n:[0,1,.1]})};kn('vfcont',-58);kn('vfbright',-46);const s=new T.Group;s.add(ring(2.4,1.4,1,met));const l=cyl(1,6,met,{top:1.4,seg:14});l.rotation.y=.35;s.add(l);put(f,s,-50,yc+4,20.8);P('vftally',s,{zoom:8,n:[0,1,.1]})}
  /* eyepiece */
  const ax=(pr,m)=>{const o=lathe(pr,m,yc,zc);root.add(o);return o};ax([[-68.8,27],[-60,28.6],[-52,28.6]],VG);
  {const g=new T.Group;g.add(ax([[-52,28],[-51.6,31.4],[-36.4,31.4],[-36,28]],VG));const o=around(40,-44,31.4,14,1.4,2.4,VG);put(g,o,0,yc,zc);root.add(g);P('vffocus',g,{turn:1,zoom:8,n:[.3,.4,1],at:[-44*U,yc*U+22*U,zc*U+22*U]})}
  ax([[-36,28],[-30,28],[-29.6,31]],m2);ax([[-30,29],[-29,32.4],[-24,33],[-21,30],[-18,33.4],[-13,33.6],[-10,30.4],[-7,33.6],[-2,33.8],[0,31]],rub);
  {const g=new T.Group,n=72,E=(x,r,f)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),q=Math.max(0,c)**1.3;return [x+30*q*f,yc+Math.sin(t)*r,zc+c*r+(q*f>0?q*f*8:0)]});g.add(skin([E(-1,31,0),E(4,34.4,.98),E(4.8,34.2,1),E(4.2,33,.97),E(0,29,.4),E(-8,26,0),E(-34,24,0)],rub));root.add(g);P('eyecup',g,{n:[1,.2,.2],zoom:10,at:[18*U,yc*U,70*U]})}
  {const bk=k.face(root,'rear',0,0,0);put(bk,cyl(24,.5,m3),-zc,yc,-40);const s=k.screen(30*U,22.5*U,640,(g,w,h,st)=>{const c={...(st.cam||{})};c.evf=1;drawScreen(g,w,h,c)});put(bk,s,-zc,yc,-39);P('evf',s,{zoom:7});const gl=new T.Mesh(new T.CircleGeometry(24*U,48),new T.MeshStandardMaterial({color:'#9fc3d6',transparent:true,opacity:.08,roughness:.05}));put(bk,gl,-zc,yc,-28)}
  const g2=new T.Group;root.add(g2);g2.add(k.cable([[-56,170,-20],[-56,156,-18],[-50,146,-12],[-38,146,-4],[-28,158,2],[-22,167,2.6]].map(q=>q.map(v=>v*U)),2.4*U,rub));{const c=cyl(8.4,14,m2);c.rotation.y=PI/2;put(g2,c,-16,168.5,2.6);const e=cyl(7,10,m2);e.rotation.x=PI/2;put(g2,e,-20,170,2.6)}P('vfcable',g2,{zoom:9,n:[-.6,-.8,1],at:[-30*U,155*U,0]});
 })(V);k.extra('vf',V);

 /* ---------- provided microphone on the viewfinder guide ---------- */
 {const M=new T.Group;root.add(M);const my=200,mz=-96,ax=(pr,m)=>{const o=lathe(pr,m,my,mz);M.add(o)};
  const hd=new T.Group;hd.add(flat([-60,-30].map(x=>fillet([[-60.6,176],[-60.6,216],[-80,216],[-96,222],[-112,212],[-112,190],[-98,178],[-80,176]],5).map(([z,y])=>[x,y,z])),m1));{const s=new T.Group;s.add(cyl(3.4,7,met));put(k.face(hd,'top'),s,-44,70,216)}M.add(hd);P('micholder',hd,{zoom:9,n:[.4,.5,-1],at:[-45*U,200*U,-90*U]});
  const m=new T.Group;const foam=k.mat('#2a1f1c',{roughness:1,envMapIntensity:.12});const a2=(pr,mm)=>{const o=lathe(pr,mm,my,mz);m.add(o)};a2([[-160,0],[-160,14],[-157,17.6],[-150,19.4],[-112,21],[-70,21.4],[-62,19],[-60,14],[-60,0]],foam);a2([[-60,11],[-8,11],[-4,9],[0,6.4],[18,4.6],[19,2],[19,0]],m2);M.add(m);P('mic',m,{zoom:13,n:[-.4,.4,-1],at:[-110*U,my*U,(mz-20)*U]});
  const c=new T.Group;c.add(k.cable([[17,200,-96],[32,198,-94],[42,186,-88],[38,166,-80],[22,146,-70],[8,130,-58],[-2,112,-50],[-6,92,-49],[-8,70,-48],[-4,54,-46.4],[4,48,-45.6]].map(q=>q.map(v=>v*U)),2.6*U,rub));const q=k.face(c,'front');const p=new T.Group;p.add(cyl(9.2,21,met));put(p,cyl(8.4,12,rub,{top:3.4}),0,0,21);put(q,p,-45.5,47.5,-35);M.add(c);P('miccable',c,{zoom:9,n:[-.5,0,-1],at:[10*U,60*U,-54*U]});k.extra('mic',M)}

 /* ---------- lens S14x7.3B12U: the two drawings on page 29, scaled on the mount ---------- */
 {const N=new T.Group;root.add(N);((root)=>{
  const ax=(pr,m)=>{const o=lathe(pr,m);root.add(o);return o},gp0=(id,l,o)=>{const g=new T.Group;l.forEach(x=>g.add(x));root.add(g);P(id,g,o);return g},O0=-6;
  const am=(n,x,r,w,h,d,m,a0=0,span=2*PI)=>{const o=many(Array.from({length:n},(_,i)=>[w,h,d,new T.Matrix4().makeRotationX(a0+i/n*span).multiply(new T.Matrix4().makeTranslation(x*U,r*U,0))]),m);o.position.y=CY*U;return o};
  const radial=(o,x,r,a)=>{const w=new T.Group;put(w,o,0,0,r);w.rotation.x=-a;put(root,w,x,CY,0);return w};
  const br=k.mat('#585d60',{metalness:.55,roughness:.6});ax([[O0+5,0],[O0+5,18],[O0,18],[O0,24],[O0-3,24],[O0-3,20]],br);ax([[O0-3,20],[O0-9,20],[O0-9.4,22]],br);
  {const tab=side([[-21,-3],[-13,-3.4],[-12,3.4],[-20,3.6]],7,mG,1);const w=radial(tab,0,20.6,.5);gp0('macro',[ax([[O0-9.4,21],[O0-9.8,22.4],[O0-22,22.4],[O0-22.4,21.6]],m1),am(40,O0-15.8,22.4,11,1,1.3,rub,.9,5.3),w],{turn:1,zoom:8,n:[0,.5,1],at:[-20*U,CY*U+13*U,20*U]});const t=txt('MACRO',1.7);t.rotation.z=PI/2;radial(t,-24.4,22.6,.42)}
  {const s=new T.Group;s.add(cyl(2.8,7,met));put(s,cyl(3,5,mG),0,0,4);const w=radial(s,-31,22,-.72);gp0('backfocus',[ax([[-28.4,22.2],[-28.8,22.8],[-39,22.8],[-40,23.4]],m1),w],{turn:1,zoom:8,n:[0,-.2,1],at:[-31*U,CY*U-15*U,22*U]})}
  gp0('irisring',[ax([[-40,23.4],[-42,25.4],[-42.4,26.2],[-47,26.2],[-47.4,25.4]],mG),am(90,-44.6,26.2,4.4,.7,1,rub)],{turn:1,zoom:8,n:[0,.5,1],at:[-44.6*U,CY*U+18*U,20*U]});
  ax([[-47.4,25],[-60.6,25]],m1);
  {const pin=new T.Group;pin.add(cyl(3,4,m1));put(pin,cyl(3.4,8,met),0,0,3);const b=[];for(let i=0;i<18;i++){const a=i/18*2*PI;b.push([.5,.5,6.4,new T.Matrix4().makeTranslation(Math.cos(a)*3.5*U,Math.sin(a)*3.5*U,7.4*U)])}pin.add(many(b,mG));const pw=radial(pin,-65.6,25.6,.5);gp0('zoomring',[ax([[-60.6,25],[-61,26],[-70.6,26],[-71,25]],mG),am(56,-65.8,26,8.4,1,1.5,rub),pw],{turn:1,zoom:9,n:[0,.5,1],at:[-65.6*U,CY*U+15*U,30*U]})}
  ax([[-71,25],[-79,25],[-80,25.6],[-94.6,25.6]],m1);{const h=ring(2.8,1.8,.6,met);radial(h,-83,25.6,0)}
  {const l=[];for(let i=0;i<30;i++)for(let j=0;j<3;j++)l.push([5.2,1.3,3.8,new T.Matrix4().makeRotationX(i/30*2*PI).multiply(new T.Matrix4().makeTranslation((-98.4-j*6.2)*U,27.2*U,0))]);const sl=many(l,rub);sl.position.y=CY*U;gp0('focusring',[ax([[-94.6,25.4],[-95,27.2],[-114.4,27.2],[-114.8,26]],mG),sl],{turn:1,zoom:10,n:[0,.5,1],at:[-104*U,CY*U+18*U,20*U]})}
  /* hood */
  const hd=new T.Group;root.add(hd);const n=96,OO=(x,r,f,s=1)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t)),w=44.7*s,h=44.7*s,R=Math.min(w/Math.max(c,1e-6),h/Math.max(q,1e-6),(w+h-11*s)/(c+q)),v=r+(R-r)*f;return [x,CY+Math.sin(t)*v,Math.cos(t)*v]});
  hd.add(skin([OO(-114.8,28,0),OO(-116,31,0),OO(-120,31.6,0),OO(-130,34,.12),OO(-144,37.6,.6),OO(-158,42.4,1),OO(-167,43,1),OO(-168,43,1,.985),OO(-168,43,1,.95),OO(-167,42,1,.94),OO(-150,36,.6,.94),OO(-134,31,.1,.94)],m1));P('hood',hd,{zoom:14,n:[-.6,.3,1],at:[-150*U,CY*U+18*U,42*U]});
  for(const a0 of [0,.62,-.62,PI,PI+.62,PI-.62])for(let i=0;i<5;i++){const a=a0+(i-2)*.1,o=rbox(10,1,.5,.4,slotM),w=radial(o,-131,36.4+Math.max(0,Math.cos(2*a0))*.0,a)}
  {const g=new T.Group;g.add(lathe([[-134,31],[-128,29.6],[-126,29],[-119,29]],mG));for(let i=0;i<4;i++)g.add(lathe([[-125.6+i*1.7,29.6],[-125+i*1.7,29]],m3));root.add(g);P('filterthread',g,{zoom:11,n:[-1,0,0],at:[-126*U,CY*U+29*U,0]})}
  ax([[-119,29],[-117,26],[-113,25]],m2);root.add(lathe([[-116,0],[-115.4,10],[-113.4,20],[-110.6,26]],k.mat('#0c1a16',{roughness:.06,metalness:.5,envMapIntensity:1.4})));
  /* grip: same layout as on the later lenses of this maker, sizes set to the drawing on page 29 */
  {const GG=k.group(root,-31*U,CY*U,0);GG.scale.set(.89,.88,.88);const GI=k.group(GG,33*U,-82.3*U,0);((root,CY0)=>{const tx0=p=>-(p-382)/4.66-33;
  /* grip: top and bottom from the side view, depth from the drawing seen from above */
  const ty=(x,z)=>121-(-x-48)*.085-(-z-32)*.29,D0=[[-33,104,52,.93],[-34.4,112,48,.97],[-38,118.6,45.6,1],[-48,121,43,1],[-70,119,37,1],[-95,117,31,1],[-115,115.4,30,1],[-130,114,31.4,1],[-138,111,34,.985],[-142,102,42,.95]];
  {const rg=([x,t,b,s])=>{const top=z=>Math.min(t,ty(x,z)),o=-84*s;return fillet([[-25,CY0-10],[-25,top(-30)-2],[-29,top(-30)],[-54,top(-54)],[-72*s,top(-72)],[-77*s,top(-76)-5],[o+1.4,92],[o,78],[-80.4*s,60],[-70*s,Math.max(b+9,42)],[-58,b],[-36,b],[-27,b+7]],6).map(([z,y])=>[x,y,z])};
   const g=new T.Group;g.add(skin(D0.map(rg),m1,3));root.add(g);P('grip',g,{zoom:14,n:[-.1,.5,-1],at:[-90*U,88*U,-83*U]});
   /* the two ears that hold it to the lens */
   for(const p of [470,601]){const x=tx0(p)+2;const e=flat([x-5,x+5].map(q=>fillet([[-20,118],[2,116.4],[6,113.6],[-8,113.6],[-30,109],[-44,119]],2).map(([z,y])=>[q,y,z])),m1);root.add(e);put(k.face(root,'top'),k.screw(3*U),x,10,117.6)}}
  /* a small frame lying on the control surface */
  const S=(o,p,q)=>{const x=tx0(p),z=-(q-201)/4.6;const h=new T.Group;put(root,h,x,ty(x,z),z);const f=new T.Group;h.add(f);f.rotation.set(-PI/2-.282,0,0);h.rotation.z=.085;f.add(o);return h};
  S(txt('RET',2),480,448);S(k.frame(11*U,5.4*U,.2*U,.3*U,1*U,W),480,448);
  {const b=new T.Group;b.add(ring(5.4,4.4,.8,mG));const c=roundBtn(4.3,2.2,btnM,1);b.add(c);S(b,480,499);P('lret',c,{press:1,zoom:7,n:[0,.85,.5]})}
  {const g=new T.Group;g.add(rbox(53,13,1.6,1.6,m2));const l=side([[-26,0],[26,0],[24.6,4],[21,9.4],[14,9.6],[11,6.4],[5,4.2],[0,3.8],[-5,4.2],[-11,6.4],[-14,9.6],[-21,9.4],[-24.6,4]],15,btnM,1);l.rotation.x=PI/2;put(g,l,0,0,1.2);for(const s of [-1,1])for(let i=0;i<4;i++)put(g,rbox(.7,14.6,.8,.3,m3),s*(15+i*1.8),0,10.4);const t1=txt('W',3),t2=txt('T',3);put(g,t1,-11.6,0,8.4);put(g,t2,11.6,0,8.4);t1.rotation.y=.5;t2.rotation.y=-.5;const h=S(g,634,482);P('lzoom',g,{zoom:8,n:[0,.85,.5],at:[0,0,10*U]})}
  {S(rbox(10,21,.8,1.4,m3),791,484);const s=new T.Group;s.add(rbox(8.4,12,2.4,1,btnM));for(let i=-4;i<5;i++)put(s,box(8.4,.5,.6,mG),0,i*1.2,2.4);S(s,791,488);P('irisam',s,{zoom:7,n:[0,.85,.5]});S(txt('M',2),829,449);S(txt('A',2),829,468);
   const b=new T.Group;b.add(ring(5.2,4.2,.8,mG));const c=roundBtn(4.1,2.2,btnM,1);b.add(c);S(b,849,499);P('irisbtn',c,{press:1,zoom:7,n:[0,.85,.5]})}
  /* iris speed control on the front end, VTR button on the rear end */
  {const f=k.face(root,'front',0,0,0),g=new T.Group;g.add(ring(3.4,2,.9,mG));put(g,cyl(1.9,.6,met),0,0,.2);put(g,box(2.6,.5,.3,m3),0,0,.8);put(f,g,-66,88,141.4);P('irisgain',g,{turn:1,zoom:7,n:[-1,.5,.6]});const t=txt('S',1.8);put(f,t,-66,93.4,141.6)}
  {const f=k.face(root,'rear',0,0,0),g=new T.Group;g.add(ring(7.4,5.4,1.2,mG));const b=roundBtn(5,2.6,btnM,1);g.add(b);put(f,g,61,68,-32.6);P('lrec',b,{press:1,zoom:8,n:[.8,.5,.8]});put(f,txt('VTR',2),61,78.4,-32.8)}
  /* belt round the hand */
  {const pth=[[-37,60,-62],[-30,62,-84],[-31,68,-100],[-42,73,-108],[-60,74,-109],[-95,70,-105],[-130,66,-94],[-150,66,-80],[-148,70,-66],[-138,74,-62]],cr=new T.CatmullRomCurve3(pth.map(p=>new T.Vector3(...p))),m=64;
   const rs=Array.from({length:m+1},(_,i)=>{const t=i/m,p=cr.getPoint(t),d=cr.getTangent(t),nn=new T.Vector3(-d.z,0,d.x).normalize(),e=Math.exp(-(((t-.42)/.24)**4)),w=10+13*e,q=.9+1.1*e;return [[q,w-1],[q,-w+1],[0,-w],[-q,-w+1],[-q,w-1],[0,w]].map(([a,b])=>[p.x+nn.x*a,p.y+b,p.z+nn.z*a])});const st=new T.Group;st.add(skin(rs,rub,3));root.add(st);P('strap',st,{zoom:13,n:[.2,.1,-1],at:[-62*U,74*U,-110*U]})}

  })(GI,82.3)}
  {const fu=k.face(root,'bottom',0,0,0),UU=(o,x,y,z)=>put(fu,o,x,z,-y);{const b=side([[-104,70],[-104,62],[-50,62],[-46,70]],32,m1,1);b.position.z=-16*U;root.add(b)}
   const c=new T.Group;c.add(cyl(8,10,m2));for(let i=0;i<34;i++){const a=i/34*2*PI,o=box(.7,.7,8,rub);put(c,o,Math.cos(a)*8,Math.sin(a)*8,5)}put(c,cyl(6.4,.4,m3),0,0,10);UU(c,-84.4,62.4,2);P('servoconn',c,{zoom:6,n:[-.1,-1,.5]});
   const s=new T.Group;s.add(cyl(6,2.4,mG));put(s,rbox(14,5,5,1.6,btnM),0,0,2);put(s,box(1.2,3.4,.3,W),-5.4,0,7);UU(s,-61.4,62.4,2);P('servo',s,{zoom:6,n:[.1,-1,.6]});for(const [t,x] of [['S',-10],['M',10]])UU(txt(t,2),-61.4+x,61.8,2)}
 })(N);
 {const g=new T.Group;root.add(g);g.add(k.cable([[-31,74,-46],[-22,68,-46],[-10,64,-50],[-2,54,-54],[-2,38,-52],[4,27,-46],[14,24.5,-43]].map(q=>q.map(v=>v*U)),2.6*U,rub));const p=new T.Group;const a=cyl(7.4,14,met);a.rotation.y=-PI/2;p.add(a);const b=cyl(7,8,rub,{top:4});b.rotation.y=-PI/2;put(p,b,-14,0,0);put(g,p,35,24.5,-43);P('lenscable',p,{zoom:9,n:[-.6,-.2,-1]});k.extra('lens',g)}
 k.extra('lens',N)}
}
