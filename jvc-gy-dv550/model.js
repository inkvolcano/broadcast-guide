/* 3D model of the JVC GY-DV550.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front face of the camera (0), positive to the battery side;
   y up from the rear base mount (0); z from the lens axis, positive on the operator's side.
   Outline and controls are measured from the external dimension drawing (manual page 104) and the part drawings on pages 10 to 22,
   colours from a photograph. Lens and viewfinder are optional and have no dimensions in the manual: see modelNote in device.js. */
const U=1/25,OX=150,OY=120,CY=87.4;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),S1=k.mat('#343837',{metalness:.42,roughness:.5,envMapIntensity:.62}),BK=k.mat('#1b1d1e',{metalness:.15,roughness:.55,envMapIntensity:.6}),S2=k.mat('#2b2f2e',{metalness:.38,roughness:.52,envMapIntensity:.6}),PN=k.mat('#202425',{metalness:.25,roughness:.5,envMapIntensity:.7}),BT=k.mat('#1c1e1f',{metalness:.05,roughness:.6}),VG=k.mat('#323636',{metalness:.45,roughness:.42,envMapIntensity:.8}),m1=DK('#141619',.55),m2=DK('#101214',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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

 /* ---------- body: columns of constant x between the under and the upper outline of page 104 ---------- */
 const mix=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t)),smo=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const HI=[[0,157],[1.6,158.4],[4,159.4],[35,167.2],[57,173],[80,179],[90,184],[97,188],[104,189.6],[258,189.6],[262,188],[262.4,54],[278,54]];
 const LO=[[0,40],[1,28],[2.6,17],[5,11],[8,9],[47,9],[52,12.6],[60,21.6],[72,33.6],[84,42],[98,48],[112,50.2],[142,50.2],[156,47.8],[170,42.6],[184,34.6],[198,25.6],[211,16.4],[222,7.6],[228,6],[278,6]];
 /* half widths: operator's side (R) and cassette side (L) */
 const RF=[[9,39],[12,43.6],[18,47.6],[27,49.6],[51,49.8],[60,45],[190,42.6]],RM=[[6,45],[10,49],[16,53.4],[27,57],[36,58.4],[52,58.2],[60,46],[186,45],[190,42.6]];
 const LM=[[6,45],[8,48],[14,54],[20,57],[30,57.6],[52,57.4],[63,54.4],[68,53.4],[78,56],[90,58.2],[125,57.4],[166,56.6],[177,55.4],[183,51],[187,45],[190,41]],LI=[[9,31],[62,31],[65,42],[67,52.4],[78,55],[90,58.2],[125,57.4],[150,56.8],[166,54],[177,51],[190,41]];
 const zR=(x,y)=>mix(lerp(RF,y),lerp(RM,y),(x-26)/60),zL=(x,y)=>(x<37.4?lerp(LI,y):lerp(LM,y))-(y>64?4.4*(1-smo(x/80)):0);
 {const Y=[7,9,10.5,13,16,20,27,31,36,44,51,54,57,60,62,63,65,67,68,72,78,84,90,100,112,125,138,150,160,166,172,177,180,183,186,189.6],
   col=(x,o={})=>{const lo=lerp(LO,x),hi=o.hi??lerp(HI,x),rt=o.r??5,rb=3,e=o.e??0,ys=Y.map(y=>Math.max(lo+rb,Math.min(hi-rt,y))),b=[],t=[];for(let i=0;i<=4;i++){const a=i/4*PI/2;b.push([lo+rb*(1-Math.sin(a)),rb*(1-Math.cos(a))])}for(let i=0;i<=6;i++){const a=i/6*PI/2;t.push([hi-rt*(1-Math.sin(a)),rt*(1-Math.cos(a))])}
    const c=[...b,...ys.map(y=>[y,0]),...t];return [...c.map(([y,d])=>[x,y,zR(o.x??x,y)-d-e]),...c.map(([y,d])=>[x,y,-(zL(o.x??x,y)-d-e)]).reverse()]};
  const xs=[4.5,8,14,20,30,37.2],x2=[37.6,44,47,50,53,57,62,67,72,78,84,90,97,104,112,125,142,150,156,163,170,177,184,191,198,205,211,217,222,228,240,250];
  const g=new T.Group;g.add(skin([col(0,{e:3.4}),col(.6,{e:1.8}),col(1.8,{e:.6}),...xs.map(x=>col(x)),...x2.map(x=>col(x))],S1,1,[2+xs.length]));
  g.add(skin([col(250),col(258),col(261,{e:1.4}),col(262,{e:3.6})],S1,2));
  g.add(skin([col(261.6,{hi:54,r:3}),col(267.6,{hi:54,r:3}),col(268,{hi:54,r:3,e:.7}),col(268.6,{hi:54,r:3}),col(276.6,{hi:54,r:3}),col(278,{hi:53,r:3,e:1.4})],S1,3));root.add(g);P('body',g,{zoom:18,n:[-.4,.3,1]});
  /* front face between the two side walls */
  tag(flat([-.6,.4].map(x=>fillet([[-31,9],[40,9],[40,156],[-40,156],[-40,66],[-31,62]],2).map(([z,y])=>[x,y,z])),S2));
  tag(flat([.4,30].map(x=>[[-40,155],[40,155],[40,x<9?160:166],[-40,x<9?160:166]].map(([z,y])=>[x,y,z])),S2));
  /* shoulder pad under the arch, in two layers */
  const pad=(LL,HH,a0,m,x0,x1,xs)=>{const pc=x=>{const lo=lerp(LL,x),hi=Math.max(lo+2,lerp(HH,x)+1.6),a=a0,q=4,ys=[0,1,2,3,4].map(i=>{const t=i/4*PI/2;return [lo+Math.min(q,(hi-lo)*.8)*(1-Math.sin(t)),q*(1-Math.cos(t))]});ys.push([hi,0]);return [...ys.map(([y,d])=>[x,y,a-d]),...ys.map(([y,d])=>[x,y,-a+d]).reverse()]};return skin(xs.map(pc),m,3)};
  const PX=[53.8,55,57,64,72,82,88,95,104,115,130,145,155,163,175,187,196,204,208,210,211.4],PL=[[53.8,15],[55,11.6],[57,9.6],[82,9.6],[95,18.6],[115,24.4],[145,24.4],[155,23.4],[163,21.4],[175,16.4],[187,10],[191,9.6],[208,9.6],[210,11.4],[211.4,14]];
  const p=pad(PL,LO,52,rub,0,0,PX);root.add(p);P('pad',p,{zoom:14,n:[0,-.6,1]})}
 /* operator's side: curved shell with the display */
 const SB=[[33.4,164],[60.6,90],[118,89.6],[128,88],[136,84.6],[146,78],[155,72.6],[165,70.6],[228,70.6],[242,72],[252,75.2]],ST=[[33.4,166.6],[60,173.6],[84,180],[108,183],[130,184.4],[236,184.4],[243,182.6],[248,178.4],[251,172],[253.4,155],[255,130]];
 const zS=(x,y)=>{const w=[[34,55],[45,58],[70,60.2],[100,61.4],[130,61.8],[240,61.8],[250,60],[256,57]],z=lerp([[70,56],[74,56.8],[82,57.6],[100,58.4],[119,59.2],[128,61],[135,61.4],[160,60],[172,58],[180,54.6],[185,49]],y);return Math.max(46,z-(61.8-lerp(w,x)))};
 {const xe=y=>lerp([[75,252],[95,253.4],[130,255.2],[155,253.6],[172,250.6],[184.4,238]],y),X=[33.4,36,40,46,53,60.6,68,78,90,104,118,128,136,146,155,165,180,195,210,228,236,241,245,248,250,251,252],n=22,rows=X.map(x=>{const lo=lerp(SB,x),hi=lerp(ST,x);return Array.from({length:n},(_,i)=>{const t=i/(n-1),y=lo+(hi-lo)*(.4*t+.6*smo(t));return [x,y,zS(x,y)]})}),pos=[],idx=[];
  rows.push(rows.at(-1).map(([x,y])=>{const X=Math.max(x,xe(y));return [X,y,zS(255,y)-1.6]}));rows.forEach(r=>r.forEach(p=>pos.push(...p)));for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}
  const g=new T.Group;g.add(mesh(pos,idx,S1));const e=[...rows.map(r=>r[0]),...rows.at(-1).slice(1,-1),...rows.map(r=>r[n-1]).reverse(),...rows[0].slice(1,-1).reverse()],q=[];for(let i=0;i<e.length;i++){const a=e[i],b=e[(i+1)%e.length],a2=[a[0],a[1],43],b2=[b[0],b[1],43];q.push(...a,...a2,...b,...b,...a2,...b2)}g.add(mesh(q,null,S1));root.add(g);P('body',g,{zoom:18,n:[-.4,.3,1]})}
 const LP=(o,x,y,d=0)=>L(o,x,y,zS(x,y)+d),LS=(o,x,y,d=0)=>L(o,x,y,zR(x,y)+d),
  /* text that lies along the curved side */ TX=(o,x,y,f,a,b)=>{const z0=f(x+a,y),z1=f(x+b,y),q=new T.Group;q.add(o);q.rotation.y=-Math.atan2(z1-z0,b-a);q.rotation.x=-Math.atan2(f(x,y+1.5)-f(x,y-1.5),3)*-1;L(q,x,y,Math.max(f(x,y),(z0*b-z1*a)/(b-a))+.7)},Z1=50.4,Z2=48.6;
 /* front panel with FILTER list, STATUS and SHUTTER; row of switches below it */
 tag(side(fillet([[1.6,94],[1.6,154],[4,157],[32,164],[59.4,90.6],[30,91.4]],2.4),9,S1,.8)).position.z=(Z1-9)*U;
 tag(side(fillet([[1.8,63.6],[1.8,93],[30,91],[72,89.6],[72,70.4],[69.6,68]],1),8,S1,.6)).position.z=(Z2-8)*U;
 const LA=(o,x,y,d=0)=>L(o,x,y,Z1+d),LB=(o,x,y,d=0)=>L(o,x,y,Z2+d);
 LA(k.screw(3.6*U),26.5,151,-.4);LS(k.screw(3.6*U),12.6,19.4,-.4);
 {const g=new T.Group;g.add(k.frame(20*U,15*U,.3*U,.35*U,1*U,W));put(g,txt('FILTER',2),0,5.5,.1);put(g,k.frame(18.6*U,10.4*U,.2*U,.22*U,.2*U,W),0,-1.8,.1);[['1','3200K'],['2','5600K+1/8ND'],['3','5600K+1/64ND']].forEach(([n,t],i)=>{const y=1.5-i*3.2;put(g,k.frame(2.2*U,2.4*U,.2*U,.22*U,.2*U,W),-7.6,y,.1);put(g,txt(n,1.6),-7.6,y,.2);put(g,txt(t,1.4,{align:'left'}),-5.8,y,.2)});LA(g,16,136.4,.1);P('filterlabel',g,{zoom:8})}
 {const b=(LL,id,x,y,r,o={})=>{const g=new T.Group;g.add(ring(r+1.5,r+.3,1,m3));const c=roundBtn(r,2,btnM,1);g.add(c);LL(g,x,y,.2);P(id,c,{press:1,zoom:7,...o})};
  LA(ring(7.8,7.4,.2,W),27,111.6,.1);b(LA,'status',27,111.6,5);LA(txt('SHUTTER STATUS',2.4),18.8,121.6,.2);
  {const m=new T.Group;m.add(k.frame(10*U,3.4*U,.2*U,.25*U,.6*U,W));put(m,txt('MENU',2.2),0,0,.1);LA(m,13.6,108,.1);const a=new T.Group;a.add(ring(1.2,.5,.2,W));put(a,box(6,.35,.2,W),4.4,0,0);LA(a,8.6,112,.1)}
  {const w=k.wheel(8.6*U,5.4*U,{m:btnM}),g=new T.Group;w.rotation.x=PI/2;g.add(w);put(root,g,4.4,110.6,45.8);P('shutter',g,{turn:1,zoom:7,n:[-.5,0,1]});L(k.plate(fillet([[1.4,101.6],[1.4,119.6],[4,117.4],[6.2,114],[6.2,107],[4,103.6]],1.4).map(p=>p.map(v=>v*U)),.3*U,slotM,.05*U),0,0,Z1)}
  LB(txt('AUTO IRIS',1.7),10.6,88.2,.2);LB(txt('FULL AUTO',1.7),30.6,88.2,.2);LB(txt('BLACK',1.7),43.2,88.2,.2);LB(txt('LOLUX',1.7),64.6,88.2,.2);LB(k.frame(66*U,3*U,.2*U,.2*U,.8*U,W),38.4,88.2,.05);
  const slide=(id,x,y,at)=>{const g=new T.Group;g.add(rbox(6.6,13,.6,.6,slotM));const n=new T.Group;n.add(rbox(5,4.6,2.2,.5,btnM));for(let i=-1;i<2;i++)put(n,box(4.8,.35,.3,mG),0,i*1.1,2.2);put(g,n,0,at*3.6,.5);LB(g,x,y,.1);P(id,g,{zoom:6})};
  slide('autoiris',9.8,79.4,0);for(const s of [-1,1])LB(rbox(1.2,14,1.8,.4,S2),9.8+s*4.2,79.4,0);slide('black',43,79.4,0);
  const tri=(a,x)=>a.forEach((t,i)=>LB(txt(t,1.3,{align:'left'}),x,82.8-i*3.1,.2));tri(['BACK L','NORMAL','SPOT L'],15);tri(['STRETCH','NORMAL','COMPRESS'],48.2);
  b(LB,'fullauto',30.6,78.8,4.6);{const l=cyl(1.4,1,k.mat('#264a2c',{roughness:.3}));LB(l,25,70.8,.1);P('fullauto',l,{zoom:6})}b(LB,'lolux',64.8,79.6,4.8)}
 /* strip with VTR, GAIN, OUTPUT and WHT.BAL on the sloping edge */
 {const fr=new T.Group;put(root,fr,36.6,60.2,49.4);fr.rotation.z=.083;const q=new T.Group;q.rotation.x=-.52;fr.add(q);const S=(o,x,v=0,h=0)=>put(q,o,x-36.6,v,h);
  S(k.plate(fillet([[-36,1.4],[-32.6,5],[33,5],[33,-5.4],[-33,-5.4]],1).map(p=>p.map(v=>v*U)),3*U,S2,.4*U),36.6,0,-2.6);for(const x of [20.6,35.6,52])S(box(.5,9.4,.3,m3),x,0,.4);
  const tg=(id,x,at)=>{const g=new T.Group;g.add(rbox(3.4,6.4,.3,1.5,slotM));const s=new T.Group;s.add(cyl(1,5,met,{top:1.5,seg:16}));s.rotation.x=(-at)*.36;put(g,s,0,0,.2);S(g,x,0,.4);P(id,g,{zoom:6.5,n:[0,.3,1]})};tg('vtrsw',11,1);tg('gain',27.8,1);tg('output',43.6,0);tg('whtbal',59.4,0);
  const tx=(t,x,y)=>{const o=txt(t,2.5);o.rotation.z=.083;TX(o,x,y,zR,-8,8)};tx('VTR',11.6,49.2);tx('GAIN',28.2,50);tx('OUTPUT',44.4,51.2);tx('WHT.BAL',60.4,52.4)}
 {const w=new T.Group;w.add(ring(8.2,5.8,.8,m2));const c=roundBtn(5.4,1.8,btnM,1);w.add(c);LS(w,23.8,31.4,.1);P('ng',c,{press:1,zoom:8});TX(txt('NG',2.6),23.8,42.4,zR,-4,4);
  const g=new T.Group;g.add(ring(8.2,7,.8,m2));put(g,cyl(7,.3,m3),0,0,0);const h=cyl(4.8,1.6,met,{seg:6});put(g,h,0,0,.3);const s=new T.Group;s.add(k.lever());s.children[0].scale.setScalar(1.1);s.children[0].rotation.z=PI/2;put(g,s,0,0,1);LS(g,48.4,31.4,.1);P('operate',g,{zoom:8});TX(txt('OPERATE',3),48.4,42.8,zR,-9,9);TX(txt('ON',2.2),37.8,37,zR,-3,3);TX(txt('OFF',2.2),59.6,37,zR,-3,3)}
 /* ALARM and MONITOR on a slanted plate, loudspeaker */
 {const pl=k.plate(fillet([[42,138.6],[55,143.6],[63,140.4],[72,117.4],[69.4,107.4],[56.4,102]],4).map(p=>p.map(v=>v*U)),1.2*U,PN,.3*U),Zq=60;L(pl,0,0,Zq-.8);
  const kn=(id,x,y,t,tx,ty)=>{const g=new T.Group,q=new T.Group;g.add(ring(7.9,7.2,.5,m3));q.add(k.knob(7*U,5*U,{m:mG,n:32,mark:0}));put(q,cyl(4,.4,k.mat('#7d8180',{metalness:.6,roughness:.4})),0,0,5);put(q,box(.8,4,.5,W),0,3.4,5);g.add(q);L(g,x,y,Zq+.5);P(id,q,{turn:1,zoom:7,n:[0,0,1]});TX(txt(t,2.6),tx+(t=='ALARM'?6:8),ty,zS,-8,8)};kn('alarm',54.6,133.2,'ALARM',67,139.4);kn('monitor',61.9,115.4,'MONITOR',74.2,121.8);
  const sp=new T.Group;for(let i=0;i<4;i++)for(let j=0;j<4;j++)put(sp,cyl(1.4,.3,slotM,{seg:16}),-7.4+i*4.9,-7.4+j*4.9,0);LP(sp,115.8,154.8,.3);P('speaker',sp,{zoom:8})}
 /* display */
 {const Z=61.4;L(k.plate(fillet([[128.4,122],[128.4,174.6],[238,174.6],[238,122]],11).map(p=>p.map(v=>v*U)),1.4*U,PN,.6*U),0,0,Z-.4);L(k.plate(fillet([[133,126],[133,171],[234.4,171],[234.4,126]],8).map(p=>p.map(v=>v*U)),.6*U,m2,.2*U),0,0,Z+1);const z=Z+1.7;
  L(k.frame(67*U,39*U,1*U,2*U,2*U,m3),183.4,148.4,z-.4);const s=k.screen(61.6*U,32*U,720,(g,w,h,st)=>drawCounter(g,w,h,st.cam||{}));L(s,183.4,148.4,z+.1);P('display',s,{zoom:8,n:[0,0,1]});
  const t=(q,x,y,h=2,o)=>L(txt(q,h,o),x,y,z+.1);t('OPERATE/WARNING',163,169,2);L(box(6,.3,.1,W),146,169,z);L(box(.3,2.4,.1,W),142.4,167.8,z);
  {const l=rbox(8,3.6,.9,1.7,k.mat('#2fd04a',{emissive:'#1fae36',emissiveIntensity:.8}));L(l,142.4,164,z);P('opwarn',l,{zoom:6})}t('RESET',142,159.6);{const g=new T.Group;g.add(ring(3.6,2.5,.6,m3));const c=roundBtn(2.4,1,btnM);g.add(c);L(g,142,154,z);P('reset',c,{press:1,zoom:6})}
  const sl=(id,x,y,n,at)=>{const g=new T.Group;g.add(rbox(4.6,n==3?8.2:6,.4,.9,slotM));put(g,rbox(3.8,2.8,1.2,.5,k.mat('#8d9392')),0,(n==3?[2.5,0,-2.5]:[1.5,-1.5])[at],.3);L(g,x,y,z-.1);P(id,g,{zoom:6})};
  t('MONITOR\nSELECT',142,147,1.9);sl('monselect',142.4,139.6,3,1);['CH-1','MIX','CH-2'].forEach((q,i)=>t(q,139,142.6-i*3,1.6,{align:'right'}));
  t('LIGHT',226.4,164,2.4);sl('light',226.6,158.2,2,0);t('ON',222.8,159.8,1.8,{align:'right'});t('OFF',222.8,156.8,1.8,{align:'right'});t('COUNTER',226.4,145.2,2.2);sl('counter',226.6,138.8,3,1);['CTL','TC','UB'].forEach((q,i)=>t(q,222.8,142-i*3,1.8,{align:'right'}))}
 /* sound and time code panel behind the cover */
 {const Z=59.4;L(k.plate(fillet([[132,86.6],[132,119.4],[238,119.4],[238,71.6],[166,71.6],[156,73.6],[146,79.4],[138,85]],5).map(p=>p.map(v=>v*U)),2.6*U,m2,.4*U),0,0,Z-2);const z=Z+.8,t=(s,x,y,h=1.7,o)=>L(txt(s,h,o),x,y,z);
  const kn=(id,x,n)=>{L(ring(9.4,8.6,.4,m3),x,106.6,z-.2);const g=new T.Group;g.add(k.knob(7.4*U,4*U,{m:mG,n:12,mark:0}));put(g,cyl(5.6,.4,k.mat('#7d8180',{metalness:.6,roughness:.4})),0,0,4);for(let i=0;i<8;i++){const b=box(.6,3.6,.4,m3),a=i*PI/4;b.rotation.z=-a;put(g,b,Math.sin(a)*4,Math.cos(a)*4,4.3)}put(g,cyl(2.2,.7,mG),0,0,4.2);put(g,box(.9,4.4,.5,W),0,3.6,4.6);L(g,x,106.6,z);P(id,g,{turn:1,zoom:7});for(let i=0;i<11;i++){const a=(i*24-120)*PI/180;L(cyl(.45,.2,W,{seg:8}),x+Math.sin(a)*9.9,106.6+Math.cos(a)*9.9,z)}t(n,x+(x<150?-7.4:7.6),116.6)};kn('level1',143.6,'CH-1');kn('level2',165.4,'CH-2');t('AUDIO\nLEVEL',154.4,116.6,1.7);
  const sw=(id,x,y,n,at,h)=>{const g=new T.Group;g.add(rbox(h?6:5.4,h?5.4:n==3?7.6:6,.4,.7,slotM));const c=n==3?[2.2,0,-2.2][at]:[1.4,-1.4][at];put(g,h?rbox(2.2,4.4,1,.4,k.mat('#a4aaa8')):rbox(4.6,2.2,1,.4,k.mat('#a4aaa8')),h?[-1.4,1.4][at]:0,h?0:c,.3);L(g,x,y,z-.1);P(id,g,{zoom:6})};
  sw('audioselect',185.6,109,2,0);sw('audioselect',201,109,2,0);sw('audioinput',215.8,109,2,0);sw('audioinput',231,109,2,0);t('CH-1',185.6,113.6);t('CH-2',201,113.6);t('CH-1',215.8,113.6);t('CH-2',231,113.6);t('AUTO',193.3,110.2);t('MANUAL',193.3,107.6);t('FRONT',223.4,110.2);t('REAR',223.4,107.6);t('AUDIO SELECT',193.3,103.8,1.9);t('AUDIO INPUT',223.4,103.8,1.9);
  sw('vtrselect',185.6,92.9,3,0);t('VTR SELECT',185.6,99);['INT','PARA','EXT'].forEach((q,i)=>t(q,181.8,95.2-i*2.2,1.6,{align:'right'}));sw('tcgene',201,92.9,3,0);t('TC GENE.',201,99);t('REC',205,95.2,1.6,{align:'left'});t('FREE',205,93,1.6,{align:'left'});t('PRST',196.8,94.1,1.6,{align:'right'});t('REGEN',197,90.8,1.6,{align:'right'});
  sw('vtrinput',181.4,77.8,2,0,1);t('CAM  AUX',182.6,84);t('VTR INPUT',184.8,72.9);
  const b=(id,x,y)=>{const c=roundBtn(3,1.4,btnM);L(ring(3.5,3.1,.5,m3),x,y,z-.1);L(c,x,y,z);P(id,c,{press:1,zoom:6})};b('continue',215.8,92.4);b('menubtn',231,92.4);b('hold',194,77.8);b('shift',206.6,77.8);b('advance',219,77.8);b('preset',231,77.8);
  t('CONTINUE',215.6,97.2,1.7);t('MENU',231,97.2,1.7);L(k.frame(9.4*U,10.4*U,.2*U,.3*U,1*U,W),231,93.4,z-.1);for(const [q,s,x,w] of [['GROUP','HOLD',194,9],['ITEM','SHIFT',206.4,7],['SELECT','ADVANCE',219,9.4],['DATA SET','PRESET',231.4,11]]){t(q,x,85.8,1.6);L(k.frame(w*U,3*U,.2*U,.25*U,.6*U,W),x,85.8,z-.1);t(s,x,82.6,1.7)}
  {const g=new T.Group;g.add(k.plate(fillet([[143,83],[143,96],[172,96],[172,72.4],[165,72.6],[154,76.2]],1.6).map(p=>p.map(v=>v*U)),1*U,S2,.3*U));L(g,0,0,z-.4);P('lithium',g,{zoom:7,n:[0,0,1],at:[158*U,86*U,z*U]});L(txt('LITHIUM BATT.',1.9),156,86.4,z+1.3);const o=txt('SEE\nINSTR-\nUCTION\nMANUAL',1.3);L(o,136.8,94,z);L(rbox(3.4,8,1.6,.7,mG),171.4,87,z)}
  /* cover with openings for the two knobs and a window */
  const mk=()=>{const s=poly(fillet([[132,86.4],[132,119],[238.4,119],[238.4,71.4],[166,71.4],[156,73.4],[146,79.2],[138,85]],5));for(const x of [143.6,165.4]){const p=new T.Path;p.absarc(x*U,106.6*U,9.3*U,0,2*PI,true);s.holes.push(p)}const w=fillet([[182.4,99.4],[182.4,115.6],[235,115.6],[235,99.4]],1.6),p=new T.Path;w.forEach(([x,y],i)=>i?p.lineTo(x*U,y*U):p.moveTo(x*U,y*U));s.holes.push(p);const g=new T.Group;g.add(k.ext(s,1.6*U,S1,.3*U));const f=k.face(g,'left',0,0,1.7*U);put(f,k.frame(56*U,19*U,.5*U,1.4*U,2*U,m3),208.7,107.5,-.1);for(const [q,x,y] of [['CH-1',143.6,95],['CH-2',165.4,95],['AUDIO',154.6,95.6],['LEVEL',154.6,92.4]])put(f,txt(q,2.4),x,y,.1);
   const gl=new T.Mesh(new T.PlaneGeometry(52.6*U,16.2*U),new T.MeshStandardMaterial({color:'#aebfc2',transparent:true,opacity:.1,roughness:.08}));put(f,gl,208.7,107.5,-.6);const hp=[];for(let i=0;i<=16;i++){const a=(i/16-.5)*PI;hp.push([Math.cos(a)*8.4*U,Math.sin(a)*8.4*U])}put(f,k.plate(hp,1.4*U,S1,.2*U),238.2,105.4,-1.9);return g};
  const c=mk();put(root,c,0,0,Z+1.6);k.extra('audio',c,true);P('audiocover',c,{zoom:10,n:[0,0,1],at:[205*U,88*U,3*U]});
  const h=k.group(root,0,69*U,(Z+2)*U),o=mk();o.position.y=-69*U;h.add(o);h.rotation.x=2;k.extra('audio',h);P('audiocover',o,{zoom:10,n:[0,-.2,-1],at:[205*U,90*U,0]});
  {const g=new T.Group;g.add(rbox(46,9,4,1.2,S1));for(const s of [-1,1]){const e=cyl(2.3,8,mG);e.rotation.y=PI/2;put(g,e,s*25-4,-2,2.2)}L(g,199,70.4,57.4)}}
 {const h=new T.Group;h.add(k.frame(7*U,5*U,.6*U,1*U,2.4*U,m2));h.add(rbox(5,3,.3,1.4,slotM));LS(h,222.4,49.6,.1)}
 {const tb=(x,y)=>L(k.screw(3.8*U),x,y,46);L(rbox(8,20,1,1,S1),257,177,45.2);tb(255.8,176);LS(k.screw(3.8*U),260.2,29.4,-.2)}
 /* ---------- rear unit with the remote and intercom controls ---------- */
 {const g=new T.Group;root.add(g);const pr=(x,z0,z1)=>fillet([[z0,55],[z1,55],[z1,186],[z1-7,x<290?200.6:198.4],[z0+7,x<290?200.6:198.4],[z0,186]],3).map(([z,y])=>[x,y,z]);g.add(flat([pr(262,-40,40),pr(266,-41,42),pr(311,-41,42)],BK));g.add(flat([254,266].map(x=>fillet([[-38,188],[38,188],[38,x<260?199:201.4],[-38,x<260?199:201.4]],3).map(([z,y])=>[x,y,z])),BK));P('body',g,{zoom:18,n:[-.4,.3,1]});
  for(const s of [1,-1]){const q=side(fillet([[267.4,55],[267.4,189.6],[310.4,189.6],[310.4,55]],2.4),5,BK,1);q.position.z=(s>0?41:-46)*U;root.add(q);
   const f=s>0?L:R,z=s>0?46.6:-46.6;const g2=new T.Group;g2.add(rbox(16,15.6,1.4,1,m3));g2.add(rbox(13,12.4,2.4,1,k.mat('#5b1417',{roughness:.3})));put(g2,rbox(7,6.8,1,1.6,k.mat('#7c1b1f',{roughness:.2})),0,0,2.4);f(g2,288.6,181.6,z-(s>0?.6:-.6));P('tally',g2,{zoom:7});
   for(const [x,y] of [[273.2,175.6],[304.2,175.6],...(s>0?[[304.2,61.8]]:[[304.2,61.8]])])f(k.screw(3.6*U),x,y,z)}
  const Z=46.4,t=(s,x,y,h=2,o)=>L(txt(s,h,o),x,y,Z+1);L(k.plate(fillet([[270.8,84],[270.8,169.4],[307.2,169.4],[307.2,84]],5).map(p=>p.map(v=>v*U)),.9*U,PN,.2*U),0,0,Z-.2);L(k.frame(27*U,34.6*U,1*U,1*U,2*U,m2),289,147.6,Z+.7);
  const sl=(id,x,y,at)=>{const g=new T.Group;g.add(rbox(5.4,7.6,.4,.7,slotM));put(g,rbox(4.6,3.6,1.2,.5,k.mat('#8d9392')),0,at?-1.7:1.7,.3);L(g,x,y,Z+.8);P(id,g,{zoom:6})};
  sl('mode',290,157,1);t('MODE',290,162.6);t('RM',286.4,158.6,1.8,{align:'right'});t('VTR',286.4,156,1.8,{align:'right'});sl('incomtype',290,139.4,1);t('INCOM\nMIC',290,146.4,1.9);t('CARBON',286.8,140.8,1.6,{align:'right'});t('DYNAMIC',286.8,138,1.6,{align:'right'});
  t('INCOM\nMIC\nON',279.6,124,1.9);{const g=new T.Group;g.add(rbox(10,17.4,1,.8,m2));put(g,rbox(6.6,11,.4,.6,slotM),0,0,.9);put(g,rbox(5,4.6,2,.5,mG),0,-2.4,1);L(g,279.6,110.6,Z+.6);P('incommic',g,{zoom:6.5})}t('OFF',279.6,100.2,1.9);
  t('LEVEL',294.6,122.4,2);L(box(9,.3,.1,W),289.6,125.8,Z+.9);{const q=new T.Group;L(ring(8.8,8,.6,m3),294.6,110.6,Z+.6);q.add(k.knob(7.6*U,5.4*U,{m:mG,n:36,mark:0}));put(q,cyl(4.2,.4,k.mat('#7d8180',{metalness:.6,roughness:.4})),0,0,5.4);put(q,box(.8,4.2,.5,W),0,3.6,5.4);L(q,294.6,110.6,Z+.7);P('incomlevel',q,{turn:1,zoom:7,n:[0,0,1]})}
  t('CALL',281.4,92.4);{const g=new T.Group;g.add(ring(6.2,4.4,.8,m3));const c=roundBtn(4,1.8,btnM,1);g.add(c);L(g,294.6,92.4,Z+.7);P('call',c,{press:1,zoom:7})}
  t('RM',281,81.2);t('OFF',289,81.2);t('DC IN\n/BATT.',298.6,80,1.9);{const g=new T.Group;g.add(ring(8,6.8,.8,m2));put(g,cyl(6.8,.3,m3),0,0,0);put(g,ring(3.4,2,1.4,met),0,0,.3);const s=new T.Group;s.add(cyl(1.4,9,met,{top:2,seg:18}));s.rotation.y=.36;put(g,s,0,0,.6);L(g,289,71.4,Z+.1);P('power',g,{zoom:8,n:[0,0,1]})}t('POWER',289,60,2.2)}
 /* other side of the rear unit: multi-pin connector and prompter output */
 {const r=(o,x,y,z=-46.2)=>R(o,x,y,z);const g=new T.Group;root.add(g);g.add(skin([[-46,1],[-60,.95],[-75.6,.8],[-77.6,.74]].map(([z,s])=>fillet([[-19,z<-70?164:166],[19,z<-70?164:166],[19,142-(z+46)*-.0],[-19,134]],5).map(([a,y])=>[288.6-a*s,(y-150)*s+150,z])),BK,2));P('vtrrm',g,{zoom:9,n:[0,-.3,-1],at:[288*U,142*U,-66*U]});
  const w=new T.Group;put(root,w,288.4,141,-60.4);const b=k.face(w,'bottom');w.rotation.z=.24;w.rotation.x=.16;b.add(rbox(34,28,2.4,2,m2));put(b,cyl(13.4,13,rub,{top:13}),0,0,2);put(b,cyl(12,.4,m3),0,0,15);P('vtrrm',w,{zoom:9,n:[0,-.3,-1]});
  r(txt('VTR/RM',2.4),288.6,156,-70.6);r(k.plate([[-21,-3],[21,-3],[21,17],[-21,17]].map(p=>p.map(v=>v*U)),.4*U,S2,.1*U),289,102.6,-46);
  {const q=new T.Group;q.add(ring(8.4,5.6,1,m2));const c=k.bnc();q.add(c);r(q,280.4,68.8);P('prompter',q,{zoom:7});r(txt('PROMPTER\nOUTPUT',2.2),280.4,81.2,-46.4)}}
 /* ---------- front: lens mount, front panel, filter, connectors ---------- */
 {const f=(o,z,y,x=-.6)=>FN(o,x,y,z);
  const br=k.mat('#8c8f90',{metalness:.75,roughness:.35});
  {const g=new T.Group;put(root,g,-.5,CY,0);const q=k.face(g,'front');q.add(ring(35,26,3.4,S2));put(q,ring(33.4,26,1.4,br),0,0,3.4);for(const s of [-1,1])for(const y of [-31,31]){put(q,rbox(9,10,3.4,4.4,S2),s*23.6,y,0);put(q,k.screw(3.2*U),s*23.6,y,3)}
   put(q,k.screw(2*U),0,-29.6,4);P('lensmount',g,{zoom:12,n:[-1,0,0]});
   const r=new T.Group;put(root,r,-4.6,CY,0);const p=k.face(r,'front');p.add(ring(28,24,4.6,mG));p.add(ring(25,20.6,5.4,br));const lv=k.plate(fillet([[18,20],[26,6],[39,17],[41,20],[36,27.4],[33,27]],2).map(a=>a.map(v=>v*U)),3*U,mG,.5*U);put(p,lv,0,0,3);for(const [z,y] of [[23.4,18.6],[27.4,12.2]])put(p,k.screw(2.6*U),z,y,6);P('mountring',r,{turn:1,zoom:11,n:[-.3,.3,1]});
   const pl=new T.Group;pl.add(rbox(17,7,2.4,2,mG));for(const s of [-1,1])put(pl,k.screw(1.7*U),s*5,0,2);put(q,pl,0,24,7);
   put(q,cyl(20.6,.3,m3),0,0,1);{const s=poly(Array.from({length:60},(_,i)=>{const a=i/60*2*PI;return [Math.cos(a)*14.8,Math.max(-13,Math.min(13,Math.sin(a)*14.8))]}));const w=k.ext(s,.6*U,k.mat('#1c2c3a',{roughness:.05,metalness:.4,envMapIntensity:1.3}),.05*U);put(q,w,0,0,1.4)}}
  /* FILTER knob over its numbered disc */
  {const d=new T.Group;d.add(cyl(12.4,5.4,S2));for(let i=0;i<3;i++){const a=[-.42,0,.42][i],t=txt(['2','1','3'][i],2);const w=new T.Group;w.rotation.x=-a;put(w,t,0,0,12.6);t.rotation.x=0;const h=k.group(root,-3.6*U,138*U,29.6*U);h.add(w)}f(d,29.6,138,-1);const g=new T.Group;g.add(k.knob(8.6*U,8*U,{m:btnM,n:36,mark:0}));put(g,cyl(6.4,.4,m2),0,0,8);f(g,29.6,138,-6.6);P('filter',g,{turn:1,zoom:8,n:[0,0,1]})}
  for(const z of [-32.6,32.6]){f(rbox(7,8,2.6,2.4,S2),z,155,0);f(k.screw(3.6*U),z,154,-2.6)}
  /* panel with ZEBRA, VTR, AUTO WHITE and the level wheel */
  f(k.plate(fillet([[-28,51.4],[4.4,51.4],[8,48],[38,48],[38,20],[34,14],[29.4,12.6],[21,12.6],[16.4,17.4],[8.6,17.4],[4,12.6],[-17,12.6],[-20.6,19.4],[-28,21]],1.6).map(p=>p.map(v=>v*U)),1.2*U,PN,.4*U),0,0,-.4);
  for(const [z,y] of [[-24.8,15.2],[35,15.2]])f(k.screw(3.2*U),z,y,-.6);
  const lev=(id,z,y,w,h,rot)=>{const g=new T.Group;g.add(k.frame(w*U,h*U,1.6*U,.9*U,2*U,m2));put(g,rbox(7,5.6,.2,.4,slotM),0,0,.6);const l=new T.Group;l.add(cyl(1.3,5,met,{top:1.8,seg:18}));l.rotation.set(rot[0],rot[1],0);put(g,l,0,0,.4);f(g,z,y,-1.6);P(id,g,{zoom:7,n:[0,0,1]})};
  lev('zebra',-10.9,39,16,10.4,[0,0]);lev('awb',12.2,35.4,13,15,[0,0]);
  {const g=new T.Group;g.add(ring(8.2,6.6,1.6,m3));const c=roundBtn(6.2,2.4,btnM,1);g.add(c);f(g,-10.6,23.8,-1.6);P('frontvtr',c,{press:1,zoom:7})}
  {const g=new T.Group;put(root,g,4,20.4,12.6);const w=cyl(8.2,5,btnM);w.position.y=2.5*U;w.rotation.x=PI/2;g.position.y=15*U;g.add(w);for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.6,4.6,.5,mG);b.position.set(Math.cos(a)*8.2*U,0,Math.sin(a)*8.2*U);b.rotation.y=-a;g.add(b)}const n=txt('5',2);n.position.set(-8.6*U,0,0);n.rotation.y=-PI/2;g.add(n);P('frontlevel',g,{turn:1,zoom:7,n:[-1,0,0]})}
  /* TAKE on the corner */
  {const h=new T.Group;h.add(flat([-3,30].map((x,i)=>fillet([[30.6,30],[36,40.8],[47,41],[51,36],[51,26],[47,22.4],[37,22],[31.6,26]],3).map(([z,y])=>[x,y,z])),S1));root.add(h);const g=new T.Group;g.add(ring(6.6,5.2,.8,m3));const c=roundBtn(4.8,2,btnM,1);g.add(c);f(g,40.4,31.8,-3);P('take',c,{press:1,zoom:7})}
  const t=(s,z,y,h=2.2,o)=>f(txt(s,h,o),z,y,-1.85);t('OFF',-12.6,45.2,2);t('ZEBRA',-.6,47.2,2.4);t('ON',-22,39,2);t('SKIN\nAREA',1,39.6,2);t('VTR',2.2,23.6,2.4);t('AUTO\nWHITE',23,39.6,2);t('ACCU\nFOCUS',23.4,31,2);t('AUDIO',12.4,23,1.8);t('LEVEL CH-1',12.4,19.9,1.8);t('TAKE',27.6,22.4,2);
  /* cable clamp */
  {const g=new T.Group;g.add(rbox(18.4,10,1.4,1.4,m2));for(const z of [-5.4,0,5.4])put(g,rbox(2.8,9.4,5.4,1.2,mG),z,0,1);f(g,-27.4,141.4);P('cableclamp',g,{zoom:8,n:[0,0,1]})}
  /* post under the viewfinder mount, with its plug */
  tag(flat([-1,37].map((x,i)=>fillet([[-13.4,i?168:153],[13.4,i?168:153],[13.4,i?172:190],[-13.4,i?172:190]],1).map(([z,y])=>[x,y,z])),S1));
  {const g=new T.Group;g.add(ring(10,7.4,2.6,met));g.add(cyl(7.4,.6,m3));for(let i=0;i<6;i++){const a=(i+.5)/6*2*PI;put(g,cyl(.8,1.4,gold,{seg:10}),Math.cos(a)*3,Math.sin(a)*3,.6)}put(g,rbox(1.6,1.6,2,.4,met),0,6.4,.6);f(g,0,164.4,-1);P('vfconn',g,{zoom:8});for(const [z,y] of [[-8.2,171.6],[8.2,156.8]]){f(cyl(2.8,1.4,S2),z,y,-1);f(k.screw(2*U),z,y,-2.2)}f(txt('VF',4),0,148.8,-.7);for(let i=0;i<3;i++)f(rbox(18,1.6,.4,.3,m3),0,178.4+i*2.6,-1)}
  /* AUDIO IN FRONT and LENS, 38 mm back on the cassette side */
  root.add(flat([37.7,66].map((x,i)=>fillet([[-31,9],[-31,63],[-52,63],[i?-56:-61.6,53],[i?-56:-61.6,30],[-57.6,27],[-56.6,18],[-50,10]],2).map(([z,y])=>[x,y,z])),S1));
  const w=(o,z,y,x=37.6)=>FN(o,x,y,z);
  {const g=new T.Group;g.add(ring(11.5,9.4,2.6,met));put(g,cyl(9.4,1,m2),0,0,0);for(const [a,b] of [[0,4.2],[4.2,0],[0,-4.2]])put(g,cyl(1.3,.3,slotM,{seg:14}),a,b,1);put(g,rbox(5,9,4,1.4,met),-13.4,0,0);put(g,txt('PUSH',1.6),-13.4,0,4.1).rotation.z=PI/2;w(g,-44.6,44.7);P('frontaudio',g,{zoom:8,n:[-1,0,.5]});for(const [z,y] of [[-33.4,53.2],[-56.4,37],[-51.8,29],[-36.2,14.2]])w(k.screw(2.2*U),z,y)}
  {const g=new T.Group;g.add(ring(8,5.8,3,met));put(g,cyl(5.8,.8,m3),0,0,0);for(let i=0;i<12;i++){const q=i<8?[4,i/8]:[1.8,(i-8)/4],a=q[1]*2*PI;put(g,cyl(.5,.5,gold,{seg:8}),Math.cos(a)*q[0],Math.sin(a)*q[0],.8)}w(g,-44,21.6);P('lensconn',g,{zoom:8,n:[-1,0,.5]})}
  R(txt('AUDIO IN ▷',2),48,45.4,-61.4);R(txt('FRONT',2),50,42,-61.4);{const o=txt('LENS ▷',2);R(o,48,33.6,-61.4)}}
 /* viewfinder mount: plate with two screws, sliding securing ring */
 {const s=new T.Group;put(root,s,0,201,0);const q=k.face(s,'front');put(q,cyl(16,4,m2),0,0,-1);put(q,cyl(17,15,btnM),0,0,1.6);put(q,many(Array.from({length:48},(_,i)=>{const a=i/48*2*PI;return [1.3,1,14,new T.Matrix4().makeRotationZ(a).multiply(new T.Matrix4().makeTranslation(17.2*U,0,0))]}),btnM),0,0,9.2);P('vfring',s,{turn:1,zoom:9,n:[-.2,.4,1],at:[-9*U,14*U,10*U]});
  const e=new T.Group;put(root,e,-16.8,201,0);const u=k.face(e,'front');u.add(rbox(30.6,28,2.4,.6,met));put(u,rbox(30.6,17.4,3,.4,met),0,-.6,2.2);put(u,rbox(30.6,28,1.4,.4,met),0,0,5.6);for(const z of [-6.4,6.4]){put(u,ring(4.2,2.4,1,m2),z,0,7);put(u,cyl(2.4,.2,slotM,{seg:6}),z,0,7)}put(u,ring(2,1.2,.3,m2),0,5.8,7);P('vfmount',e,{zoom:9,n:[-1,.2,.3]})}

 /* ---------- handle ---------- */
 {const sec=(x,y,h,w,a,e=4)=>Array.from({length:44},(_,i)=>{const t=i/44*2*PI,c=Math.cos(t),s=Math.sin(t),z=Math.sign(c)*Math.abs(c)**(2/e),v=Math.sign(s)*Math.abs(s)**(2/e);return [x-Math.sin(a)*v*h,y+Math.cos(a)*v*h,z*w]});
  const sw=(J,m)=>skin(J.map(([A,B1,w])=>{const dx=A[0]-B1[0],dy=A[1]-B1[1];return sec((A[0]+B1[0])/2,(A[1]+B1[1])/2,Math.hypot(dx,dy)/2,w,Math.atan2(-dx,dy))}),m,3),J=[[[0,154],[36,166],13.4],[[0,168],[39,168.6],13.2],[[0,176],[36,174],12.4],[[0,190],[27.6,191],12],[[0,203],[22.8,204],12],[[0,214],[22.8,212],12],[[2.6,223.6],[25,216.8],12],[[8,229.6],[29,219.6],12],[[15,233],[34,221],12],[[30,235.4],[44,222],12]],tp=[[30,235.4],[60,238.4],[100,241],[130,242.2],[160,242]],bt=[[44,222],[70,224],[110,225.8],[150,226]];
  for(let x=52;x<158;x+=5)J.push([[x,lerp(tp,x)],[x,lerp(bt,x)],12]);J.push([[164,241.6],[161,225.6],12],[[176,239.4],[169,223.6],12],[[188,234.6],[177,219.8],12],[[200,227],[184,214.4],12],[[209,217.4],[188.4,209.6],12],[[215,207],[190.4,204.4],12.6],[[216.6,192.6],[190.4,192.6],13]);
  const g=new T.Group;g.add(sw(J,S1));g.add(stack(fillet([[186,-14],[186,14],[214,14],[219.6,9],[219.6,-9],[214,-14]],5),[[189,1],[193,1],[194,.98]],S1,203,0));root.add(g);P('handle',g,{zoom:14,at:[110*U,236*U,12*U],n:[0,.4,1]});
  /* accessory shoe */
  const s=new T.Group;s.add(flat([0,46].map((x,i)=>fillet([[-12,i?229:226],[12,i?229:226],[12,240.6],[-12,240.6]],1.6).map(([z,y])=>[x+(i?0:.6),y,z])),S1));const q=k.face(s,'top');put(q,rbox(38,16.6,.3,.6,m2),26,0,240.5);for(const y of [-1,1])put(q,rbox(44,3.6,1.6,.4,met),23,y*10.2,240.4);const ar=txt('⇨',7);put(q,ar,27,0,240.95);put(q,rbox(4,5,.8,.4,met),42.6,0,240.4);put(q,k.screw(1.7*U),42.6,0,241.1);root.add(s);P('shoe',s,{zoom:8,n:[0,0,1],at:[24*U,241*U,0]});
  for(const [x,y,r] of [[57,238.6,4],[149.6,242.4,7.6]]){const h=new T.Group;h.add(ring(r,2.6,1,x<100?met:m2));h.add(cyl(2.6,.3,slotM));TP(h,x,y,0);P('screwhole',h,{zoom:7})}
  const ey=(x,y,z,r=5.6)=>{const h=new T.Group;h.add(ring(r,2.6,1.2,m2));h.add(ring(2.8,1.6,1.4,met));h.add(cyl(1.6,.4,slotM));(z>0?L:R)(h,x,y,z);P('beltring',h,{zoom:7})};ey(184.6,231,11.8);ey(21.4,230.6,-11.8);{const h=new T.Group;h.add(k.frame(9.6*U,8*U,.8*U,1.2*U,2*U,m2));h.add(rbox(7,5.4,.2,1,S2));L(h,15,188.4,11.6)}
  {const b=new T.Group;b.add(flat([7.4,30.6].map(x=>fillet([[-32,156],[-10,156],[-10,181],[-32,181]],3).map(([z,y])=>[x,y,z])),S1));b.add(flat([7.4,38].map(x=>fillet([[-25,156],[-10,156],[-10,178],[-25,178]],1).map(([z,y])=>[x,y,z])),S1));root.add(b)}}

 /* ---------- top: microphone screw holes, cassette cover, tape buttons ---------- */
 {const s=k.group(root,71.4*U,177.6*U,-32.6*U);s.rotation.z=.26;const q=k.face(s,'top');q.add(rbox(24.4,9.4,3.6,4,S1));for(const x of [-7.6,7.6]){put(q,ring(2.8,1.4,.4,m2),x,0,3.6);put(q,cyl(1.4,.3,slotM),x,0,3.6)}put(q,box(1.4,9,.2,m2),0,0,3.6);P('micholes',s,{zoom:8,n:[0,1,-.2]})}
 {const CP=[[-55,141.4],[-58.6,142.6],[-59.8,145.4],[-59.8,163.6],[-58.6,176.6],[-57,180.4],[-57,190.2],[-54,192.2],[13.4,192.2],[13.4,188]],cv=()=>{const g=new T.Group;g.add(flat([110.6,111.8,213.2,214.4].map((x,i)=>CP.map(([z,y])=>i==0||i==3?[x,y-(y>190?.8:0),z+(z<-40?.8:0)]:[x,y,z])),S1));const q=k.face(g,'top');for(let i=0;i<4;i++){for(const [a,b] of [[114,142.4],[174,211.6]])put(q,rbox(b-a,2,.2,1,slotM),(a+b)/2,25+i*4,192.2);for(let j=0;j<6;j++)put(q,cyl(1.1,.2,slotM,{seg:12}),146+j*4.8,25+i*4,192.2)}
    for(const x of [114.6,209.8])put(q,rbox(7.6,5,.5,.5,m2),x,54,192.1);const f=k.face(g,'right');put(f,box(102,.4,.2,m3),-162.5,180,57.1);put(f,box(102,.4,.2,m3),-162.5,164.6,59.9);const lb=new T.Group;lb.add(rbox(99,16.4,.4,1.6,PN));put(lb,txt('MiniDV',4.4),-27,0,.5);put(lb,txt('DV  CAMCORDER',2.4),16,3,.5);put(lb,txt('GY-DV550',3),16,-2.4,.5);put(f,lb,-162.5,154,59.8);return g};
  const a=cv();root.add(a);P('tapecover',a,{zoom:12,n:[0,1,-.7],at:[162*U,191*U,-36*U]});k.extra('tape',a,true);
  const h=k.group(root,0,143*U,-57*U),b=cv();b.position.set(0,-143*U,57*U);h.add(b);h.rotation.x=-.62;P('tapecover',b,{zoom:12,n:[0,1,-.7],at:[162*U,191*U,-36*U]});k.extra('tape',h);
  /* opening under the cover, with a MiniDV cassette in it */
  const o=new T.Group;root.add(o);o.add(flat([112.6,212.6].map(x=>[[-48,143],[-52,143],[-52,188.6],[12,188.6],[12,184]].map(([z,y])=>[x,y,z])),S2));const q=k.face(o,'top');put(q,rbox(82,26,.3,2,slotM),162.5,34,188.6);
  const c=new T.Group;c.add(rbox(66,12.2,6,1,k.mat('#26292c',{roughness:.35})));put(c,rbox(44,8,.2,.6,k.mat('#dfe2e0')),-6,0,6);put(c,rbox(6,3,.3,.5,k.mat('#c8302a')),26,0,6);put(q,c,162.5,34,188.7);P('tapeslot',o,{zoom:10,n:[-.12,1,.14],at:[162*U,189*U,-32*U]});k.extra('tape',o)}
 {/* deck on the operator's side with EJECT and the tape buttons */
  root.add(flat([[86,0],[101,1],[221,1]].map(([x,b])=>fillet([[14.6,177],[45.4,177],[45.4,b?190.4:182],[14.6,b?190.4:182]],1.4).map(([z,y])=>[x,y,z])),S1));
  {const g=new T.Group;g.add(k.frame(27*U,13*U,.8*U,1*U,1.4*U,m2));g.add(rbox(25,11,.2,.8,m3));const n=new T.Group;n.add(rbox(17,9.6,1.8,1,mG));for(let i=0;i<4;i++)put(n,box(.7,7,.5,m3),3+i*1.5,0,1.8);put(n,txt('⏏',3.4),-4.4,1,1.9);put(n,txt('EJECT',1.5),-4.4,-2.8,1.9);put(g,n,-3,0,.3);TP(g,121,190.5,19.4);P('eject',g,{zoom:8,n:[0,0,1]})}
  const mk=()=>{const g=new T.Group;g.add(flat([123.6,217.8].map(x=>[[26.2,190.6],[26.2,192.4],[45.6,192.4],[47,191],[47,184.6],[45.8,184.6],[45.8,190.6]].map(([z,y])=>[x,y,z])),S1));const q=k.face(g,'top');put(q,cyl(3,1.6,S1),123.4,-35.4,190.8);put(q,txt('▶ PUSH OPEN',1.6),133,-35.4,192.6);for(const x of [126.6,214.8])put(q,rbox(6,4.6,.4,.4,m2),x,-28.8,192.3);return g};
  const a=mk();root.add(a);P('opcover',a,{zoom:10,n:[0,1,.6],at:[170*U,192*U,36*U]});k.extra('keys',a,true);
  const h=k.group(root,0,192*U,26*U),b=mk();b.position.set(0,-192*U,-26*U);h.add(b);h.rotation.x=-1.9;P('opcover',b,{zoom:10,n:[0,-1,-.4],at:[170*U,190*U,36*U]});k.extra('keys',h);
  const g=new T.Group;root.add(g);const q=k.face(g,'top');put(q,rbox(94,18.6,.6,1,m2),170.7,-36,190.4);put(q,rbox(79,3.4,.3,.6,PN),170.8,-33.6,191);const K=(id,x,l,sym,led)=>{const c=new T.Group;c.add(rbox(9.6,6,1.8,.6,mG));put(c,txt(sym,3),0,0,1.9);put(q,c,x,-40,191);P(id,c,{press:1,zoom:6});put(q,txt(l,1.7),x+(led?1.2:0),-33.6,191.4);if(led)put(q,cyl(.9,.4,k.mat('#27402c',{roughness:.3})),x-4.6,-33.6,191.2)};K('log',139.8,'LOG','○',1);K('rew',153.4,'REW','◁◁',1);K('tstop',165.6,'STOP','□');K('ff',177.8,'FF','▷▷',1);K('play',190,'PLAY','▷',1);K('still',202.2,'STILL','❚❚',1);for(const x of [133.4,146.4])put(q,rbox(1.4,6.4,1.8,.5,S2),x,-40,191);k.extra('keys',g)}
 {const q=k.face(root,'top',0,0,0);for(let i=0;i<8;i++)put(q,rbox(29,2,2.4,.8,mG),236,-14+i*4,189.8);put(q,rbox(29,34,1.2,1.6,m2),236,0,189.4);for(const [x,z] of [[226.4,33],[226.4,-33]])put(q,k.screw(3.6*U),x,-z,189.6);for(const z of [24,-24])put(q,k.screw(2.6*U),251.4,-z,189.6);for(const z of [24.4,-24.4])put(q,rbox(8,6,.8,2.8,m2),262,-z,200.8)}

 /* ---------- rear ---------- */
 {/* battery case */const g=new T.Group;root.add(g);const c=(x,y0,y1,d)=>fillet([[-39.4+d,y0+d],[39.4-d,y0+d],[39.4-d,y1-d],[-39.4+d,y1-d]],2).map(([z,y])=>[x,y,z]);
  g.add(flat([c(310.6,56,198,2),c(314.4,56,198,2)],BK));g.add(flat([c(314,53,222,.8),c(314.8,53,222,0),c(344.6,53,222,0),c(345.4,53,222,.8)],BT));
  const cap=new T.Group;cap.add(flat([314,344.6,345.6].map((x,i)=>fillet([[-39.4,236.4],[39.4,220],[39.4,252],[30,253.6],[0,254.8],[-30,253.6],[-39.4,252]],1.6).map(([z,y])=>[x,y-(i==2?(y>250?1:0):0),z])),BT));{const q=k.face(cap,'rear');put(q,ring(8.8,4,.8,m2),-29.8,234,345.5);put(q,cyl(4,.5,m3),-29.8,234,345.5)}root.add(cap);P('battcase',cap,{zoom:11,n:[1,.4,0]});
  g.add(flat([314.6,344].map(x=>[[-39.2,219],[39.2,219],[-39.2,236]].map(([z,y])=>[x,y,z])),BT));
  const q=k.face(g,'rear',0,0,0),gr=[];for(let i=0;i<5;i++)gr.push([78.6,1.6,.5,new T.Matrix4().makeTranslation(0,(205.6+i*3.6)*U,345.4*U)]);const M=(w,h,x,y,d)=>gr.push([w,h,d,new T.Matrix4().makeTranslation(x*U,y*U,345.3*U)]);
  for(let i=0;i<16;i++){const y=67.6+i*7.5,e=30-(i*.62);M(e*2,4.6,0,y,2.4);const w=39.2-e-5;for(const s of [-1,1])M(w,4.6,s*(39.2-w/2),y,2.4)}q.add(many(gr,BT));
  for(const [z,y,r] of [[23,173,5],[-1.4,173,5],[2.8,119,6],[-24.4,119,6]]){const s=new T.Group;s.add(cyl(r,5,m2));put(s,k.screw(4*U),0,0,5);put(q,s,-z,y,345.6)}for(const z of [-36,36])put(q,k.screw(2.8*U),z,56,345.4);
  P('battcase',g,{zoom:15,n:[1,.1,.5],at:[346*U,140*U,0]});
  const pk=new T.Group;pk.add(rbox(21,27,2,2,m2));put(pk,rbox(18,24,2.4,1.4,mG),0,.6,1.6);for(const y of [9,6.4])put(pk,box(13,1.2,.5,m3),0,y,4);put(pk,txt('PUSH',2.6),0,2.6,4.1);R(pk,329.6,240,-39.2);P('battpush',pk,{press:1,zoom:8})}
 {const X8=278.2,f=(o,z,y,d=0)=>B(o,X8+d,y,z);const t=(s,z,y,h=2.2)=>f(txt(s,h),z,y,.15);
  t('DV',37.4,46);t('EARPHONE',37.4,35.2);t('DC\nOUTPUT',47,25);t('LINE',29.6,46);t('MIC',16,46);t('+48V\nON',15,41.4,1.9);t('LINE',2.6,46);t('MIC',-11,46);t('+48V\nON',-12,41.4,1.9);t('FRONT',-4.4,36.6,1.9);t('AUDIO IN',-4.4,31,2.8);t('REAR',-4.4,25.4,1.9);
  {const g=new T.Group;g.add(k.frame(6.6*U,4.6*U,1.2*U,.6*U,.5*U,m2));put(g,box(5.4,3.4,.2,slotM),0,0,.1);put(g,box(3,1,1,mG),0,-.2,.2);f(g,37.4,41);P('dv',g,{zoom:7})}
  {const g=new T.Group;g.add(ring(5.2,3.2,1.6,m2));put(g,cyl(3.2,.2,slotM),0,0,.2);put(g,ring(2.2,1.6,.6,met),0,0,.4);f(g,37.4,28.2);P('phones',g,{zoom:7})}
  {const g=new T.Group;g.add(ring(6.6,4.8,2,met));put(g,cyl(4.8,.6,m3),0,0,0);for(const [x,y] of [[-1.6,1.2],[1.6,1.2],[-1.6,-1.6],[1.6,-1.6]])put(g,box(1.2,1.2,.6,gold),x,y,.6);f(g,40.8,14);P('dcout',g,{zoom:7})}
  const sl=(z)=>{const g=new T.Group;g.add(rbox(7.6,4.6,.4,.5,slotM));put(g,rbox(2.4,3.6,1.2,.4,k.mat('#8d9392')),0,0,.3);f(g,z,41.6);P('linemic',g,{zoom:6})};sl(22.4);sl(-4.4);
  {const g=new T.Group;g.add(ring(11.4,9,2,met));g.add(cyl(9,.6,m3));put(g,cyl(7.6,1.2,mG),0,0,0);for(const [x,y] of [[-4,0],[4,0],[0,-3.8]])put(g,cyl(1.3,.2,slotM,{seg:14}),x,y,1.2);put(g,rbox(9.6,5,3,1.4,met),0,13.4,0);for(const [x,y] of [[8.4,-11.4],[-8.4,11.4]])put(g,k.screw(2*U),x,y,.2);f(g,16.2,20.4);P('rearaudio',g,{zoom:8})}
  /* block with INTERCOM and DC INPUT, reaching back under the battery */
  const b=new T.Group;b.add(flat([[262,0],[278,0],[303.6,1],[324.8,1]].map(([x,d])=>fillet([[-20,d?10.6:16],[-20,52],[-46,52],[-71,40.6],[-71,d?10.6:16]],2.4).map(([z,y])=>[x,y,z])),S1));root.add(b);const F2=(o,z,y,d=0)=>B(o,325+d,y,z);
  {const g=new T.Group;g.add(rbox(25,30,1.6,1.4,met));put(g,ring(10.4,8.6,1.2,met),0,0,1.6);put(g,cyl(8.6,.3,m3),0,0,1.6);for(let i=0;i<5;i++){const a=PI*(.85+i*.325);put(g,cyl(1.1,.5,slotM,{seg:12}),Math.cos(a)*4.6,Math.sin(a)*4.6+(i==9?0:1),1.8)}put(g,rbox(9.6,5,3,1.4,met),0,14.6,.6);for(const [x,y] of [[9,-12.4],[-9,11.8]])put(g,k.screw(2.6*U),x,y,1.4);F2(g,-33.8,25.6);P('intercom',g,{zoom:8});F2(txt('INTERCOM',2.4),-33.8,46.6,.1)}
  {const g=new T.Group;g.add(rbox(23,25,1.4,1,met));put(g,ring(9.6,8.2,1.2,met),0,0,1.4);put(g,cyl(8.2,.2,m3),0,0,1.4);for(const [x,y] of [[-4.4,0],[-1.6,-3.4],[2,-2.6],[4.2,.8]])put(g,cyl(1,2.4,gold,{seg:12}),x,y,1.4);for(const [x,y] of [[8.4,9.4],[-8.4,-9.4]])put(g,k.screw(2.2*U),x,y,1.2);F2(g,-58.7,22);P('dcin',g,{zoom:8});F2(txt('DC INPUT',2.2),-57,36.4,.1)}
  {const u=k.face(root,'bottom',0,0,0),g=new T.Group;g.add(ring(6,4.8,1,m2));g.add(cyl(4.6,1.6,k.mat('#c9ccca')));put(u,g,312,-46,-10.6);P('breaker',g,{press:1,zoom:7})}}
 /* ---------- cassette side: connectors ---------- */
 {const r=(o,x,y,d=0)=>R(o,x,y,-(zL(x,y)+d)),t=(s,x,y,h=2.2)=>r(txt(s,h),x,y,.4);
  const bn=(id,x,y)=>{const g=new T.Group;g.add(ring(8,5.4,.8,m2));const b=k.bnc();g.add(b);r(g,x,y);P(id,g,{zoom:7})};bn('monitorout',220.7,53);bn('tcin',234.2,34.2);bn('tcout',213.9,34.2);bn('genlock',106.4,53.4);bn('videoout',86.2,53.4);
  {const g=new T.Group;g.add(ring(8.2,6,1.6,m2));g.add(cyl(6,.4,m3));for(const [x,y] of [[-2,2],[2,2],[-3,-1.4],[3,-1.4]])put(g,cyl(.6,.4,gold,{seg:10}),x,y,.4);put(g,box(2.4,1.2,.6,mG),0,-3.8,.4);r(g,240.6,53);P('ycout',g,{zoom:7})}
  {const g=new T.Group;g.add(ring(8.2,5.6,1.6,m2));g.add(cyl(5.6,.4,m3));for(const [x,y] of [[-1.4,2.6],[1.4,2.6],[-3,0],[3,0],[-1.8,-2.4],[1.8,-2.4]])put(g,cyl(.55,.4,gold,{seg:10}),x,y,.4);r(g,126,53.4);P('remote',g,{zoom:7})}
  r(k.plate(fillet([[-13.6,-6.6],[13.6,-6.6],[13.6,6.6],[-13.6,6.6]],6).map(p=>p.map(v=>v*U)),.5*U,m2,.1*U),194.4,53);for(const [x,n] of [[201.2,1],[187.7,2]]){const g=new T.Group;g.add(ring(4.9,3.6,1.2,met));g.add(cyl(3.6,.5,k.mat(n==1?'#e8e8e4':'#b02a24')));put(g,ring(2.6,1.9,4.2,met),0,0,.2);put(g,cyl(1.1,.6,slotM),0,0,.4);r(g,x,53,.5);P('lineout',g,{zoom:7});t('CH-'+n,x,62.4,1.7)}
  t('Y/C OUT',241.4,64.6);t('MONITOR OUT',221,64.6);t('LINE OUT',194.4,65.6);t('TC IN',247.6,37.4,1.9);t('TC OUT',200.4,37.4,1.9);t('REMOTE',140,49.6,1.9);t('GENLOCK/AUX IN',94,72.2,1.9);t('VIDEO OUT',74.6,63.6,1.9);
  R(txt('JVC',9),63.6,141,-(zL(63.6,141)+.4));for(const [x,y] of [[16.6,149.4],[255.7,175.6],[260,29.4],[72.3,44.6]])r(k.screw(3.8*U),x,y,-.3)}
 /* ---------- underneath ---------- */
 {const g=new T.Group;root.add(g);g.add(flat([5,49].map(x=>[[-31.6,8.6],[-31.6,-1],[-30.4,-2],[-28.4,-2],[-27.2,-1],[-27.2,4.4],[29.4,4.4],[29.4,-1],[30.6,-2],[32.4,-2],[33.6,-1],[33.6,8.6]].map(([z,y])=>[x,y,z])),mG));const q=k.face(g,'bottom');for(const s of [-1,1])put(q,box(30,9,6,met),27,s*13,-4.8);put(q,rbox(8,40,3,1,mG),52,0,-7);P('frontbase',g,{zoom:11,n:[-.3,-1,.4],at:[27*U,0,0]});
  const r=new T.Group;root.add(r);r.add(flat([222,229.4,266,270].map((x,i)=>[[-34,6.6],[-30,i%3?.2:5.4],[30,i%3?.2:5.4],[34,6.6]].map(([z,y])=>[x,y,z])),mG));const u=k.face(r,'bottom');put(u,rbox(10,24,1,1,met),246,0,-.4);put(u,rbox(8,9,.4,1,slotM),246,0,.6);P('rearbase',r,{zoom:11,n:[0,-1,.4],at:[250*U,0,0]})}

 /* ---------- viewfinder VF-P115B: shape from page 26, proportions read from photographs ---------- */
 const VO=k.group(root,12.4*U,-3*U,-2.6*U),V=new T.Group;VO.add(V);((root)=>{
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
  const g2=new T.Group;root.add(g2);g2.add(k.cable([[-52,170,-20],[-50,158,-18],[-44,148,-10],[-40,148,-2],[-37.6,155,2],[-37,160,2.6]].map(q=>q.map(v=>v*U)),2.4*U,rub));{const c=cyl(8.4,15,m2);c.rotation.y=PI/2;put(g2,c,-31,167.4,2.6);const e=cyl(6,9,m2);e.rotation.x=PI/2;put(g2,e,-37,167,2.6)}P('vfcable',g2,{zoom:9,n:[-.6,-.8,1],at:[-38*U,156*U,0]});
 })(V);k.extra('vf',V);

 /* ---------- provided microphone on the viewfinder guide ---------- */
 {const MO=k.group(root,12.4*U,-3*U,-2.6*U),M=new T.Group;MO.add(M);const my=200,mz=-96,ax=(pr,m)=>{const o=lathe(pr,m,my,mz);M.add(o)};
  const hd=new T.Group;hd.add(flat([-60,-30].map(x=>fillet([[-60.6,176],[-60.6,216],[-80,216],[-96,222],[-112,212],[-112,190],[-98,178],[-80,176]],5).map(([z,y])=>[x,y,z])),m1));{const s=new T.Group;s.add(cyl(3.4,7,met));put(k.face(hd,'top'),s,-44,70,216)}M.add(hd);P('micholder',hd,{zoom:9,n:[.4,.5,-1],at:[-45*U,200*U,-90*U]});
  const m=new T.Group;const foam=k.mat('#2a1f1c',{roughness:1,envMapIntensity:.12});const a2=(pr,mm)=>{const o=lathe(pr,mm,my,mz);m.add(o)};a2([[-160,0],[-160,14],[-157,17.6],[-150,19.4],[-112,21],[-70,21.4],[-62,19],[-60,14],[-60,0]],foam);a2([[-60,11],[-8,11],[-4,9],[0,6.4],[18,4.6],[19,2],[19,0]],m2);M.add(m);P('mic',m,{zoom:13,n:[-.4,.4,-1],at:[-110*U,my*U,(mz-20)*U]});
  const c=new T.Group;c.add(k.cable([[17,200,-96],[30,197,-94],[36,184,-88],[30,164,-78],[14,146,-66],[-2,128,-56],[-13,108,-49],[-17,90,-46],[-18,70,-43.6],[-15,55,-42.4],[-8,49,-42]].map(q=>q.map(v=>v*U)),2.6*U,rub));const q=k.face(c,'front');const p=new T.Group;p.add(cyl(9.2,21,met));put(p,cyl(8.4,12,rub,{top:3.4}),0,0,21);put(q,p,-42,47.7,-23.6);M.add(c);P('miccable',c,{zoom:9,n:[-.5,0,-1],at:[10*U,60*U,-54*U]});k.extra('mic',M)}

 /* ---------- lens S14x7.3B12: the two drawings on page 25, scaled on the mount ---------- */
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
  /* grip: same layout as on the later lenses of this maker, sizes set to the drawing on page 27 */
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
   const c=new T.Group;c.add(cyl(8,10,m2));for(let i=0;i<34;i++){const a=i/34*2*PI,o=box(.7,.7,8,rub);put(c,o,Math.cos(a)*8,Math.sin(a)*8,5)}put(c,cyl(6.4,.4,m3),0,0,10);UU(c,-84.4,62.4,2);P('servoconn',c,{zoom:8,n:[-.3,-.7,1]});
   const s=new T.Group;s.add(cyl(6,2.4,mG));put(s,rbox(14,5,5,1.6,btnM),0,0,2);put(s,box(1.2,3.4,.3,W),-5.4,0,7);UU(s,-61.4,62.4,2);P('servo',s,{zoom:6,n:[.1,-1,.6]});for(const [t,x] of [['S',-10],['M',10]])UU(txt(t,2),-61.4+x,61.8,2)}
 })(N);
 {const g=new T.Group;root.add(g);g.add(k.cable([[-31,70,-46],[-22,64,-46],[-10,60,-50],[-2,50,-54],[-2,34,-52],[4,24,-47],[14,21.6,-44]].map(q=>q.map(v=>v*U)),2.6*U,rub));const p=new T.Group;const a=cyl(7.4,14,met);a.rotation.y=-PI/2;p.add(a);const b=cyl(7,8,rub,{top:4});b.rotation.y=-PI/2;put(p,b,-14,0,0);put(g,p,36,21.6,-44);P('lenscable',p,{zoom:9,n:[-.6,-.2,-1]});k.extra('lens',g)}
 k.extra('lens',N)}
}
