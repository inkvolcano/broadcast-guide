/* 3D model of the JVC GY-HM650 and GY-HM600.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front of the hood side (0) to the end of the eyecup (415),
   y up from the base (0), z from the lens axis, positive on the operator's side.
   Outer size: 177.5 x 197 x 415.5 mm, from page 184 of the GY-HM660 instructions, because these two manuals give no size and JVC's drawings show the same body. Side view: square-on product photo. Control panel: drawing on page 22.
   Rear: page 23. Keys behind the monitor: page 24. Lens: page 25. Right side: page 21 and 28. */
const U=1/25,OX=205,OY=96,CY=55.9;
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
  for(const r of [rings[0],rings.at(-1)]){const sh=T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[2],p[1])),[]);sh.forEach(t=>q(r[t[0]],r[t[1]],r[t[2]]))}return crease(pos,m)};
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


const roundBtn=(r,h,m=btnM,dish)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r*.94}));if(dish)put(g,cyl(r*.42,.2,m3),0,0,h);return g};
 const collar=(r,m=mG)=>ring(r,r*.82,.8,m);
 const host=model!='600';
 /* control panel on page 22: pixels to millimetres */
 const lx=p=>177.2+(p-252)*.12,ly=p=>58.5-(p-494)*.117,BR=41;
 /* on the round barrel: r = radius at the surface */
 const C=(o,px,py,dz=0,r=BR)=>{const y=ly(py)-CY,a=Math.asin(y/r),g=new T.Group;put(FL,g,lx(px),CY+y,Math.cos(a)*r);g.rotation.x=-a;put(g,o,0,0,dz);return g};
 /* panel that follows the barrel: px range, py range, corner radius in mm */
 const wrap=(x0,x1,y0,y1,rc,dz,m,r=BR)=>{const nx=24,ny=40,pos=[],idx=[],X0=lx(x0),X1=lx(x1),a0=Math.asin((ly(y0)-CY)/r),a1=Math.asin((ly(y1)-CY)/r),L0=(a0-a1)*r;for(let j=0;j<=ny;j++){const s=j/ny*L0,d=Math.min(s,L0-s),cut=d<rc?rc-Math.sqrt(rc*rc-(rc-d)**2):0,a=a1+s/r;for(let i=0;i<=nx;i++){const x=X0+cut+(X1-X0-2*cut)*i/nx;pos.push([x,CY+Math.sin(a)*(r+dz),Math.cos(a)*(r+dz)])}}
  const f=[];pos.forEach(p=>f.push(...p));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;idx.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}return tag(mesh(f,idx,m))};
 const CT=(t,px,py,h=1.35,dz=.5)=>C(txt(t,h),px,py,dz);
 /* housing behind the barrel: its side leans inward to the rear */
 const HZ=x=>40-(x-278)*.25,HA=Math.atan(.25);
 const H=(o,px,py,dz=0)=>{const g=new T.Group,x=lx(px);put(FL,g,x,ly(py),HZ(x));g.rotation.y=HA;put(g,o,0,0,dz);return g};
 /* shelf with the lower row of controls */
 const SZ=x=>x<268?37:37-(x-268)*.13,S=(o,px,py,dz=0)=>{const x=lx(px);return L(o,x,ly(py),SZ(x)+dz)};
 const flatZ=(rings,m)=>{const pos=[],n=rings[0].length,q=(a,b,c)=>pos.push(...a,...b,...c);for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const [a,b,c,d]=[rings[i][j],rings[i][(j+1)%n],rings[i+1][j],rings[i+1][(j+1)%n]];q(a,b,c);q(b,d,c)}
  for(const r of [rings[0],rings.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]).forEach(t=>q(r[t[0]],r[t[1]],r[t[2]]));return tag(crease(pos,m))};
 const inset=(p,k0)=>{const cx=p.reduce((s,a)=>s+a[0],0)/p.length,cy=p.reduce((s,a)=>s+a[1],0)/p.length;return p.map(([x,y])=>{const d=Math.hypot(x-cx,y-cy);return [x+(cx-x)*k0/d,y+(cy-y)*k0/d]})};
 const lampM=(c,e)=>k.mat(c,{roughness:.3,emissive:e});

 /* ---------- lens, page 25 ---------- */
 const dark=DK('#121417',.5,.6);
 lathe([[60,0],[60,33],[66,36],[70,38],[70,46.6],[78,46.6],[78,44.6],[84,44.6],[84,43]],dark);
 {const g=lathe([[78.8,44.9],[83.4,44.9]],m3)}
 for(const [a,b] of [[111,126],[140.5,151.4],[156.7,163]])lathe([[a,36],[a,39.3],[b,39.3],[b,36]],dark);
 lathe([[163,36],[163,40.2],[177,40.2],[177,36]],m1);
 {const g=new T.Group;root.add(g);g.position.y=CY*U;const o=lathe([[84,42],[84,45.4],[96.5,45.4],[104,40.8],[111.6,40.8],[111.6,38]],rub);o.position.y=0;g.add(o);g.add(around(48,90.6,45.7,11.4,1.1,4.1,mG));g.add(around(96,107.6,40.9,7.4,.6,1.1,mG));P('focusring',g,{turn:1,el:'x',zoom:10,n:[0,.2,1],at:[92*U,20*U,42*U]})}
 {const g=new T.Group;root.add(g);g.position.y=CY*U;const o=lathe([[126,38],[126,39.9],[140.4,39.9],[140.4,38]],rub);o.position.y=0;g.add(o);g.add(around(72,128,39.9,3.4,.6,1.9,mG));g.add(around(60,135.4,40.1,8.6,.8,2.4,mG));
  const a=-.62,lv=new T.Group;lv.add(cyl(2.3,11,mG));put(lv,cyl(3,5,mG),0,0,9.4);lv.position.set(135.5*U,Math.sin(a)*39*U,Math.cos(a)*39*U);lv.rotation.x=-a;g.add(lv);P('zoomring',g,{turn:1,el:'x',zoom:9,n:[0,-.1,1],at:[135*U,-24*U,42*U]})}
 {const g=new T.Group;root.add(g);g.position.y=CY*U;const o=lathe([[151.4,38],[151.4,39.9],[156.7,39.9],[156.7,38]],rub);o.position.y=0;g.add(o);g.add(around(90,154,40,4.6,.6,1.4,mG));P('irisring',g,{turn:1,el:'x',zoom:9,n:[0,.1,1],at:[154*U,14*U,38*U]})}
 /* front glass */
 {const gl=k.mat('#16302a',{roughness:.05,metalness:.3,envMapIntensity:1.6}),o=lathe([[56,0],[57,10],[60,22],[63,30]],gl);
  lathe([[56,31],[56,36.5],[70,40],[70,37],[63,30]],m3);const t=new T.Group;for(let i=0;i<3;i++){const r=ring(36.6,36,.5,mG);r.rotation.y=-PI/2;put(t,r,(57+i*1.4),0,0)}put(root,t,0,CY,0);P('filter',t,{xray:1,zoom:10,n:[-1,.1,.2],at:[57*U,20*U,28*U]})}
 /* hood with its shutter lens cover */
 {const g=new T.Group;root.add(g);const O=(x,a,b,e)=>oval(x,a,b,CY,0,e,88);
  g.add(skin([O(70,47,47,2),O(66,51,48.6,2.4),O(61,62,49.8,3.2),O(51,66,50.6,3.9),O(50.6,67.4,52,4.2),O(19,69.6,53.4,4.6),O(18,69,52.8,4.6),O(18,66.6,50.4,4.6),O(19,66,49.8,4.6),O(44,57,40,7),O(44.4,51,34,9),O(60,46,33,9)],m1,0,[4,7]));
  for(const [w,h,x] of [[104,3,46],[104,3,50]])for(const s of [-1,1]){}
  put(g,rbox(11,5,11,1.2,m2),56,CY-52.4,-5.5);
  P('hood',g,{zoom:15,n:[-.4,.35,1],at:[34*U,(CY+30)*U,69*U]});k.extra('hood',g);
  /* open/close switch on the operator's side */
  L(rbox(10,24,1.2,1.4,m3),70,CY+3,46.4);const s=new T.Group;s.add(rbox(6.4,6.6,3,.6,mG));for(let i=0;i<5;i++)put(s,box(6.4,.4,.5,m3),0,-2.2+i*1.1,3);L(s,70.6,CY+7,47.2);P('lenscover',s,{zoom:7});L(txt('OPEN',1.5),62.6,CY+15.4,52.4);L(txt('CLOSE',1.5),62.6,CY-9.6,52.4);
  /* the shutter blades themselves */
  const c=new T.Group;for(const s of [1,-1])put(c,rbox(1.2,33,101,.5,m2),45.4,CY+s*16.7,-50.5);root.add(c);k.extra('cover',c);
  const b=new T.Group;b.add(rbox(6,10,3.4,2.8,btnM));const w=new T.Group;w.position.set(73*U,(CY+22)*U,-41.4*U);w.rotation.x=.48;const q=k.face(w,'right',0,0,0);q.add(collar(6.4,mG));q.add(b);root.add(w);P('hoodrel',b,{press:1,zoom:8})}

 /* ---------- body ---------- */
 lathe([[176,36],[176,41],[204.5,41],[204.5,36]],m1);
 lathe([[204.5,36],[204.5,41.6],[209.6,41.6],[209.6,36]],mG);
 lathe([[209.6,36],[209.6,41],[266,41],[267,40],[267,36],[272,36],[272,38.4],[282,38.4]],m1);
 /* housing: outline in side view, operator's face leans in */
 {const o=fillet([[272,26],[272,88],[281,98],[337,98],[342,92],[348.6,50],[345,33],[338,24]],5),w=(p,d)=>p.map(([x,y])=>[x,y,HZ(x)-d]);
  flatZ([w(o,60).map(([x,y])=>[x,y,4]),w(o,4),w(inset(o,1.2),1.2),w(inset(o,4),0)],m1);
  /* bright front edge of the housing */
  H(rbox(3.2,46,.8,1.4,mG),1106,520,-.4)}
 tag(put(root,rbox(48,94,66,6,m1,2),296,51,-64));
 /* floor and roof of the battery bay */
 tag(put(root,rbox(34,8,46,2,m2,1),328,6,-41.5));tag(put(root,rbox(60,26,20,3,m1,1.4),304,14.5,2));tag(put(root,rbox(36,17,46,4,m1,1.6),325,88.6,-41.5));
 tag(put(root,box(2,70,42,m3),318,45,-19));
 /* top deck between the handle feet */
 {const g=lathe([[176,30],[176,41.3],[267,41.3],[267,30]],m1)}
 /* base plate */
 {const o=fillet([[126,14],[141,5.4],[142,0],[334,0],[334,9],[128,22]],2);flatZ([o.map(([x,y])=>[x,y,-34]),o.map(([x,y])=>[x,y,21])],m2);
  for(let i=0;i<3;i++)L(rbox(13,1.6,.5,.7,m3),167,3.2+i*3.3,21);
  UN(rbox(54,23,.8,2,rub),252,0,-6);for(let i=0;i<24;i++)UN(box(.5,21,.4,m3),227+i*2.2,.9,-6);
  const t=new T.Group;for(const [x,r] of [[-15,4.8],[15,3.2]]){const c=new T.Group;c.add(ring(r+2.8,r,1.2,met));put(c,cyl(r,.2,slotM),0,0,.2);put(t,c,x,0,0)}UN(t,252,.9,-6);P('tripod',t,{zoom:9});UN(cyl(2.4,.4,slotM),252,1.3,-6)}
 /* shelf */
 {const o=fillet([[176,24],[181,28],[331,28],[334,21],[314,1.4],[190,.6],[183,7]],4),w=(p,d)=>p.map(([x,y])=>[x,y,SZ(x)-d]);flatZ([o.map(([x,y])=>[x,y,0]),w(o,4),w(inset(o,1.4),1),w(inset(o,3.6),0)],m1);
  /* REC on its slanted front end */
  const g=new T.Group;put(root,g,181.4,15,25);g.rotation.set(0,-PI/2+.35,0);const q=new T.Group;g.add(q);q.rotation.x=.3;q.add(collar(6.6,mG));const b=roundBtn(5.2,3,k.mat('#5a1a1c',{roughness:.45}),1);q.add(b);P('frontrec',b,{press:1,zoom:7});put(q,txt('REC',1.5),0,8.4,.4)}
 /* ZOOM SERVO/MANUAL in the front of the base, under the lens */
 {const g=new T.Group;put(root,g,133.6,9.4,-6);const f=k.face(g,'front',0,0,0);const q=new T.Group;f.add(q);q.rotation.x=.52;q.add(rbox(26,14,1,2,m2));put(q,rbox(16,5.6,.4,.8,slotM),0,-.4,.9);put(q,k.frame(17.6*U,7*U,.6*U,.6*U,1.2*U,mG),0,-.4,.9);const s=new T.Group;s.add(rbox(9,4.2,2,.6,btnM));put(s,box(.9,4.2,.5,W),0,0,1.8);put(q,s,-2.6,-.4,1);P('servo',s,{zoom:7});put(q,txt('ZOOM',1.5),0,5,1.1);put(q,txt('SERVO',1.3),-7,-5.4,1.1);put(q,txt('MANUAL',1.3),7,-5.4,1.1)}

 /* ---------- controls on the barrel, page 22 ---------- */
 wrap(150,338,305,700,3,.5,m2);CT('ND FILTER',238,330,1.4,.9);
 [['1/64',182,407],['1/16',182,470],['1/4',186,528],['OFF',184,588]].forEach(([l,x,y])=>CT(l,x,y,1.4,.9));
 wrap(218,286,352,656,1,.8,slotM);
 {const nd=new T.Group;nd.add(rbox(6.4,7,2.8,.7,btnM));put(nd,rbox(4,.9,.3,.4,W),0,.6,2.8);C(nd,252,604,.6);P('nd',nd,{zoom:5})}
 CT('FOCUS',414,331,1.4);wrap(372,452,347,520,1.4,.4,mG);wrap(384,440,358,508,1,.6,slotM);
 {const f=new T.Group;f.add(rbox(6,12,2.6,.7,btnM));put(f,rbox(3.6,.9,.3,.4,W),0,.6,2.6);C(f,412,412,.4);P('focussw',f,{zoom:5})}
 [['AUTO',376],['MANU',434],['\u221E',500]].forEach(([l,y])=>CT(l,486,y,l=='\u221E'?2.4:1.3));CT('\u25BC',474,474,1);
 CT('PUSH AUTO',414,577,1.3);C(collar(6.2,mG),414,648,0);{const b=roundBtn(4.4,2.4,btnM,1);C(b,414,648,.2);P('focuspush',b,{press:1,zoom:5})}
 CT('IRIS',416,720,1.4);
 /* three user buttons at the top */
 [['user1','FOCUS ASSIST/1',633],['user2','OIS/2',765],['user3','LOLUX/3',896]].forEach(([id,l,x],i)=>{wrap(x-60,x+60,258,304,2,.3,m3);const b=rbox(12,4,2.2,1.9,btnM);C(b,x,280,.2);P(id,b,{press:1,zoom:5});CT(l,x,243,1.3);if(i<2)C(box(1,3,.6,mG),[698,830][i],280,.2)});
 {const t=rbox(13,2,.15,.3,W);C(t,636,311,.3);C(txt('TIME CODE',1.35,{color:'#101214'}),636,311,.6)}
 /* control panel, dark on both models */
 const pM=DK('#2a2d32',.45,.8),pB=DK('#33373c',.4,.9),pc=W;
 wrap(562,938,346,660,4,.5,pM);
 const PT=(t,x,y,h=1.35)=>C(txt(t,h,{color:pc}),x,y,.95);
 PT('MENU/THUMB',624,360,1.2);PT('\u25C4 \u25BA AE LEVEL',760,373,1.3);PT('CANCEL',614,644,1.3);['\u25B2','\u25CF','\u25BC'].forEach((l,i)=>PT(l,908,475+i*24,1.5));
 {const m=roundBtn(3.7,1.6,pB);C(m,614,402,.4);P('menu',m,{press:1,zoom:5});const c=roundBtn(3.7,1.6,pB);put(c,box(2.4,2.4,.2,pc),0,0,1.6);C(c,614,601,.4);P('cancel',c,{press:1,zoom:5});
  C(ring(14.2,13.2,1.2,m3),765,498,.2);const cr=new T.Group;cr.add(cyl(13,2.4,pB,{top:12.4}));for(let i=0;i<4;i++){const a=PI/4+i*PI/2,w=rbox(6.4,.3,.3,.1,m3);w.rotation.z=a+PI/2;put(cr,w,Math.cos(a)*8.6,Math.sin(a)*8.6,2.3)}[['\u23EE\uFE0E',0,1],['\u23ED\uFE0E',0,-1]].forEach(()=>{});
  const tri=(d,x,y,rot)=>{const g=new T.Group;for(const s of [-1,1]){const p=k.plate([[-1*U,-1.1*U],[-1*U,1.1*U],[.9*U,0]],.15*U,m3);put(g,p,s*.95*d+0,0,0);p.rotation.z=d<0?PI:0}if(rot)put(g,box(.4,2.2,.15,m3),d*2.4,0,0);put(cr,g,x,y,2.45)};
  tri(-1,0,9.2,1);tri(1,0,-9.2,1);tri(-1,-9.2,0);tri(1,9.2,0);
  C(cr,765,498,.4);P('cross',cr,{press:1,zoom:6});const st=roundBtn(4.4,3.2,pB);put(st,k.plate([[-1*U,-1.3*U],[-1*U,1.3*U],[1.2*U,0]],.15*U,m3),-1.1,0,3.2);for(const x of [1.1,2.1])put(st,box(.6,2.4,.15,m3),x,0,3.2);C(st,765,498,.5);P('set',st,{press:1,zoom:5})}
 /* gain, white balance and shutter buttons, on the lower slope of the barrel */
 S(rbox(40.6,11.4,9,2.6,m2,.8),755,750,-8.8);[['gainbtn','GAIN',638],['wbbtn','WHT BAL',755],['shutter','SHUTTER',871]].forEach(([id,l,x])=>{CT(l,x,685,1.4);const b=roundBtn(3.5,2.2,btnM,1);S(b,x,750,.2);P(id,b,{press:1,zoom:5})});

 /* ---------- shelf controls ---------- */
 {S(k.frame(14.6*U,6*U,.6*U,.7*U,2.4*U,mG),415,775);const b=rbox(12.6,4,2,1.6,btnM);S(b,415,773,.2);P('iris',b,{press:1,zoom:5});S(txt('PUSH AUTO',1.35),458,824,.1);S(collar(5.8,mG),458,888);const c=roundBtn(4.2,2.4,btnM,1);S(c,458,888,.2);P('irispush',c,{press:1,zoom:5});
  S(k.frame(40.6*U,13*U,.5*U,.5*U,1.4*U,mG),757,884);S(box(.4,12,.4,mG),712,884);
  const tog=(id,x,y,lab,y0)=>{S(rbox(4.6,7,.3,2.2,slotM),x,884,.1);const g=new T.Group;g.add(cyl(1.9,1.4,mG));const t=cyl(1.35,5,met);put(g,t,0,.5,1);t.rotation.x=-.3;S(g,x,y,.3);P(id,g,{zoom:4});lab.forEach((l,i)=>S(txt(l,1.35),x+(l.length>1?48:33),858+i*24,.2))};
  tog('gain',638,872,['L','M','H']);tog('whtbal',755,872,['B','A','PRESET']);for(const x of [638,755])S(box(.8,2.4,.1,W),x,814,.1);
  {const w=roundBtn(3.4,2.2,btnM,1);S(w,871,882,.2);P('awb',w,{press:1,zoom:5});S(cyl(.9,.1,W),871,808,.1);for(const s of [-1,1])S(k.plate([[-1.4*U,-.8*U],[1.4*U,-.8*U],[-s*1.4*U,.8*U]],.1*U,W),871+s*11,820,.1)}
  S(txt('FULL AUTO',1.35),988,789,.2);S(rbox(6.4,15.4,.4,3,mG),988,866);S(rbox(4.8,13.6,.3,2.2,slotM),988,866,.4);const f=new T.Group;f.add(rbox(4.6,7.6,2.4,1,btnM));put(f,rbox(3,.9,.3,.4,W),0,0,2.4);S(f,988,884,.5);P('fullauto',f,{zoom:5});S(txt('ON',1.35),1034,823,.2);S(txt('OFF',1.35),1038,905,.2);
  [['user4','AE LOCK/4',1162],['user5','ZEBRA/5',1284],['user6','MARKER/6',1409]].forEach(([id,l,x])=>{S(rbox(12.6,7,.5,3.2,m3),x,838);const b=rbox(10.6,5,2.6,2.4,btnM);S(b,x,834,.3);P(id,b,{press:1,zoom:5});S(txt(l,1.35),x,789,.2)})}
 /* ---------- power, mode, slot select on the housing ---------- */
 {H(txt('POWER',1.5),1170,404,.2);H(rbox(9,19.6,.5,4.2,m3),1168,502);const g=new T.Group;g.add(rbox(6.4,14.6,2.2,3,btnM));for(const s of [-1,1])for(let i=0;i<5;i++)put(g,box(5,.35,.4,mG),0,s*(3.4+i*.75),2.2);put(g,rbox(3.6,2.6,1.2,.9,k.mat('#1f5fb4',{roughness:.35})),0,0,2);H(g,1168,496,.4);P('power',g,{zoom:6});H(txt('ON',1.4),1232,465,.2);H(txt('OFF',1.4),1236,546,.2);H(txt('(CHG)',1.4),1242,567,.2);
  H(txt('MODE',1.5),1170,612,.2);H(collar(4,mG),1170,658);const m=roundBtn(3.1,1.8,btnM,1);H(m,1170,658,.2);P('mode',m,{press:1,zoom:5});
  const sx=252+(338.6-177.2)/.12;H(collar(4,mG),sx-14,724);const s=roundBtn(3.1,1.8,btnM,1);H(s,sx-14,724,.2);P('slot',s,{press:1,zoom:5});H(txt('SLOT',1.3),sx-74,704,.2);H(txt('A/B',1.3),sx-74,722,.2)}

 /* ---------- card side of the rear: leans with the housing ---------- */
 {const g=k.group(root,0,0,0);put(root,g,344.4,66,12.4);g.rotation.z=.14;const f=k.face(g,'rear',0,0,0);
  const c=new T.Group;f.add(c);put(c,rbox(15.4,62,5,3,m2),0,0,0);for(const y of [20,-20]){put(c,rbox(8,13.4,1,1.6,k.mat('#4a5055',{roughness:.2,envMapIntensity:1.2})),0,y,4.6)}for(const [l,y] of [['A',29],['B',-29]])put(c,txt(l,1.8),0,y,5.1);put(c,rbox(2.6,30,.8,.6,mG),6.4,0,4.6);P('sdcover',c,{zoom:7});k.extra('sd',c,true);
  const o=new T.Group;f.add(o);put(o,rbox(15.4,62,1,3,m3),0,0,0);
  [['A',15],['B',-13]].forEach(([l,y])=>{const s=new T.Group;s.add(rbox(2.6,23,.5,.5,slotM));put(s,rbox(6,9,.5,1,slotM),2.6,-6,0);put(o,s,-4,y,1);P('slot'+l,s,{zoom:6});put(o,txt(l,2),4.4,y+1.4,1.1);const e=rbox(2.8,1.5,.7,.7,l=='A'?lampM('#1f8a3a','#0d5a20'):lampM('#3a4a3c','#0a120b'));put(o,e,2.6,y+6.6,1);P('lamp'+l,e,{zoom:5})});
  const d=new T.Group;put(d,rbox(15.4,62,4,3,m2),-8,0,0);for(const y of [20,-20])put(d,rbox(8,13.4,.6,1.6,k.mat('#8d9499',{roughness:.2})),-8,y,3.8);put(o,d,-8.2,0,1.4);d.rotation.y=-1.75;P('sdcover',d,{zoom:8});k.extra('sd',o)}
 /* battery and its release */
 {const g=new T.Group;put(g,rbox(30,69,42,3,m2,1.4),331,44,-38.6);const f=k.group(FB,17.6*U,0,346*U);put(f,rbox(4,33,.4,1.6,m3),0,36,0);put(f,k.plate([[-2*U,1.6*U],[2*U,1.6*U],[0,-1.6*U]],.3*U,'#8f9698'),0,14,0);const h=new T.Group;h.add(g);root.add(h);h.attach(f);P('battery',h,{zoom:10,n:[1,.15,0],at:[346*U,44*U,-17.6*U]});k.extra('battery',h);
  const b=new T.Group;b.add(rbox(12.6,7.6,3,1.4,btnM));B(k.frame(14.4*U,9.4*U,.8*U,.8*U,1.8*U,mG),343,88,-4.8);B(b,343,88,-4.8);P('battrel',b,{press:1,zoom:6});B(txt('BATT.RELEASE',1.4),343.2,94.7,-5)}
 /* POWER/CHG lamp on the hump, headphone and AUX sockets beside it */
 {tag(put(root,rbox(38,8,30,3,m1,1.4),322,99.4,-43.5));const l=rbox(3.8,1.6,.6,.4,lampM('#1f8a3a','#0d5a20'));B(l,341.2,99.4,-21.2);P('chglamp',l,{zoom:5,n:[.9,.45,1]});B(txt('POWER',1.3),341.3,101,-32);B(txt('/CHG',1.3),341.3,98.8,-31);
  const w=new T.Group;put(root,w,324,101,-48.4);w.rotation.y=PI/2+.62;w.rotation.order='YXZ';w.rotation.x=-.28;w.add(rbox(20,11.4,4,3,m2));
  [['aux','AUX',5],['phones','\u{1F3A7}\uFE0E',-5]].forEach(([id,l,x])=>{const j=new T.Group;j.add(ring(3.4,1.8,1.2,mG));put(j,cyl(1.8,.2,slotM),0,0,.2);put(w,j,x,-.8,3.8);P(id,j,{zoom:5});if(id=='aux')put(w,txt(l,1.4),x,4,4.1);else{const h=new T.Group,a=new T.Mesh(new T.TorusGeometry(1*U,.18*U,8,20,PI),k.mat(W));h.add(a);for(const s of [-1,1])put(h,rbox(.6,1.1,.2,.2,W),s,-.4,-.1);put(w,h,x,3.8,4.2)}})}

 /* ---------- terminal strip and the block with SDI and HOST, page 23 ---------- */
 {const zc=-53.6,yy=p=>90-(p-490)*.133;tag(put(root,rbox(40,88,26,6,m1,2),332,46,-66.6));tag(put(root,rbox(50,69,21,5,m1,2),320,41,-87));
  const g=new T.Group;root.add(g);const seg=(y0,y1,r)=>{const f=k.group(FB,53.6*U,0,351.8*U);put(f,rbox(24.8,y0-y1-.4,3.4,r,rub),0,(y0+y1)/2,0);g.attach(f);return f};
  const s1=seg(89.6,34.6,3),s2=seg(34.6,21.8,1),s3=seg(21.8,2.4,3);[['DEVICE',71.2],['AV',58],['HDMI',44.7]].forEach(([l,y])=>put(s1,txt(l,2),0,y,3.6));put(s2,txt('REMOTE',2),0,28.2,3.6);put(s3,txt('DC',2),0,16.8,3.6);
  const parts=[['device',s1,71.2],['av',s1,58],['hdmi',s1,44.7]];
  k.extra('caps',g,true);
  /* one invisible target for each cover text keeps every socket selectable */
  const o=new T.Group;root.add(o);const f=k.group(FB,53.6*U,0,351.8*U);o.attach(f);put(f,rbox(24.8,87,.6,5,m3),0,46,0);
  const J=(id,ob,p,l,lx0,ly0)=>{put(f,ob,-3,yy(p),.6);P(id,ob,{zoom:5});if(l)put(f,txt(l,1.6),lx0,ly0,.75)};
  {const j=new T.Group;const q=[[-1.7,3.7],[1.7,3.7],[1.7,-3.7],[-1.7,-3.7],[-1.7,-2.6],[-2.3,-2],[-2.3,2],[-1.7,2.6]].map(p=>p.map(v=>v*U));j.add(k.plate(q,.9*U,met,.1*U));put(j,k.plate(q.map(([x,y])=>[x*.72,y*.8]),.1*U,slotM),0,0,.9);put(j,box(.6,4,.4,mG),.2,0,.9);J('device',j,545,'DEVICE',-1,yy(594))}
  {const j=new T.Group;j.add(ring(3.2,1.8,1.2,gold));put(j,cyl(1.8,.2,slotM),0,0,.2);J('av',j,663,'AV',5,yy(663))}
  {const j=new T.Group;const q=[[-2.4,7],[.6,7],[2.4,5.4],[2.4,-5.4],[.6,-7],[-2.4,-7]].map(p=>p.map(v=>v*U));j.add(k.plate(q,.9*U,met,.1*U));put(j,k.plate(q.map(([x,y])=>[x*.8,y*.9]),.1*U,slotM),0,0,.9);put(j,box(.8,9.6,.5,mG),-.3,0,.9);put(f,j,-1.4,yy(808),.6);P('hdmi',j,{zoom:5});put(f,txt('HDMI',1.7),-1,yy(732),.75)}
  {const j=new T.Group;j.add(ring(2.8,1.3,1.2,met));put(j,cyl(1.3,.2,slotM),0,0,.2);J('remote',j,940,'REMOTE',-1.4,yy(974))}
  {const j=new T.Group;j.add(ring(4.8,3.2,1.6,mG));put(j,cyl(3.2,.2,slotM),0,0,.2);put(j,cyl(.9,2.6,met),0,0,.2);put(f,j,-.4,yy(1068),.6);P('dcin',j,{zoom:5});put(f,txt('DC',1.6),-7,yy(1042),.75)}
  for(const y of [yy(903),yy(1000)])put(f,box(16,.5,.4,mG),-1.4,y,.6);
  /* covers folded to the side */
  for(const [a,b] of [[89.6,34.6],[34.6,21.8],[21.8,2.4]]){const c=new T.Group;put(c,rbox(24.8,a-b-.6,2.4,1.6,rub),-12.6,0,0);put(f,c,-12.2,(a+b)/2,1.4);c.rotation.y=-1.72}
  k.extra('caps',o);
  /* covers: click areas */
  [['device',71.2,14],['av',58,10],['hdmi',44.7,12]].forEach(([id,y,h])=>{const t=rbox(16,h*.62,.5,1,rub);put(s1,t,0,y-.2,3);P(id,t,{zoom:7})});P('remote',s2,{zoom:7,n:[1,0,0],at:[0,28*U,3*U]});P('dcin',s3,{zoom:7,n:[1,0,0],at:[0,12*U,3*U]});
  /* SDI */
  const zs=-76.8,cs=new T.Group;root.add(cs);const fs=k.group(FB,-zs*U,61.4*U,345*U);cs.attach(fs);fs.add(cyl(9.8,3,rub));put(fs,txt('HD/SD',1.9),0,1.8,3.1);put(fs,txt('SDI',1.9),0,-1.8,3.1);const st=rbox(9,1.8,1.6,.8,rub);put(fs,st,-1,-12.4,0);put(fs,cyl(2.6,1.8,rub),-6,-12.6,0);P('sdi',fs,{zoom:7});k.extra('caps',cs,true);
  const os=new T.Group;root.add(os);const fo=k.group(FB,-zs*U,61.4*U,345*U);os.attach(fo);fo.add(ring(9.6,7,1.4,mG));{const b=new T.Group;put(b,cyl(6.8,.5,m3),0,0,0);put(b,ring(4.8,3.9,7.6,met),0,0,.4);put(b,cyl(3.9,1,'#e4e2da'),0,0,1);put(b,ring(1.7,.7,4.6,'#e4e2da'),0,0,1);put(b,cyl(.65,4.4,gold),0,0,1);for(const y of [-1,1])put(b,box(1.6,1.8,1.6,met),0,y*5.1,5);fo.add(b);P('sdi',b,{zoom:6})}put(fo,txt('HD/SD SDI',1.5),0,-11,.3);k.extra('caps',os);
  /* HOST: on the GY-HM650. The rear drawing of the GY-HM600 (its page 21) shows a plain panel here */
  const hc=new T.Group;root.add(hc);const fh=k.group(FB,-zs*U,24*U,345*U);hc.attach(fh);if(!host)fh.add(rbox(17,33,1.2,1.6,m2));else{fh.add(rbox(17,33,2,1.6,rub));put(fh,k.frame(11.6*U,20*U,.5*U,.5*U,1.2*U,m3),0,-.6,2);put(fh,txt('HOST',1.9),0,-4,2.2);P('host',fh,{zoom:7,n:[1,0,-.2]});k.extra('caps',hc,true);
   const ho=new T.Group;root.add(ho);const fq=k.group(FB,-zs*U,24*U,345*U);ho.attach(fq);fq.add(rbox(17,33,.6,1.6,m3));const u=new T.Group;u.add(rbox(7.2,14.6,1.4,.6,met));put(u,rbox(5,12.4,.3,.3,slotM),0,0,1.3);put(u,box(1.6,10.6,.5,'#e9e9e4'),-.8,0,1.4);put(fq,u,-1.6,-2,.4);P('host',u,{zoom:6});put(fq,txt('HOST',1.6),-1.4,9,.8);const c=new T.Group;put(c,rbox(17,33,2,1.6,rub),8.6,0,0);put(fq,c,8.6,0,1);c.rotation.y=1.7;k.extra('caps',ho)}}

 /* ---------- grip ---------- */
 {const G=[[160,9,14,47,-54],[163,17,27,47,-56],[172,22,37,48,-58],[190,25,42,51,-59.5],[215,26,44,53,-60],[245,26.6,44,53,-60.6],[272,26.4,42,52,-61.6],[290,24,38,51,-62.6],[302,18,31,50,-64],[308,9,16,50,-64]];
  tag(skin(G.map(([x,a,b,cy,cz])=>oval(x,a,b,cy,cz,2.6,64)),m1,3));
  /* zoom rocker, clip review, REC */
  const z=new T.Group;put(root,z,205,95.6,-63);{const o=[[-14,0],[-13,8.6],[-10.4,9.6],[-4,5.6],[4,5.6],[10.4,9.6],[13,8.6],[14,0]].map(p=>p.map(v=>v*U));const s=k.plate(o,11*U,btnM,1.6*U);put(z,s,0,-1,-5.5);put(z,rbox(34,2,17,1,m2),0,-1,-8.5)}P('gripzoom',z,{zoom:8,n:[0,1,-.2],at:[0,8*U,0]});
  {const g=new T.Group;put(root,g,238,96,-62);const f=k.face(g,'top',0,0,0);f.add(collar(5.6,mG));const b=rbox(8,5.6,2.6,2.6,btnM);f.add(b);P('user7',b,{press:1,zoom:6});put(f,txt('C.REVIEW/7',1.5),0,-7.6,.9)}
  {const g=new T.Group;put(root,g,299,64,-83);g.rotation.order='YXZ';g.rotation.y=PI/2+.66;g.rotation.x=-.1;put(g,cyl(10,8,m1,{top:9}),0,0,-6.4);put(g,collar(8.4,mG),0,0,1.4);const b=roundBtn(6.6,3,k.mat('#6a1b1e',{roughness:.45}),1);put(g,b,0,0,1.6);P('griprec',b,{press:1,zoom:7});put(g,txt('REC',2),0,11,.6)}
  /* belt */
  const bn=[[172,-79],[180,-92],[200,-102],[230,-105],[258,-103],[279,-94],[290,-83]],pos=[],h=17,cy=48,n=bn.length,out=(i)=>{const a=bn[Math.max(0,i-1)],b=bn[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]};
  const R1=bn.map(([x,z0],i)=>{const [nx,nz]=out(i),hh=h*(i==0||i==n-1?.72:1);return [[0,hh-1],[1.4,hh],[3,hh-1],[3,1-hh],[1.4,-hh],[0,1-hh]].map(([d,y])=>[x+nx*d,cy+y-(x-232)*.12,z0+nz*d])});const b=new T.Group;b.add(skin(R1,k.mat('#17191b',{roughness:.95}),3));for(const [i,r] of [[0,.3],[n-1,-.3]]){const f=k.frame(7*U,28*U,2.4*U,1.4*U,2.4*U,mG);put(b,f,bn[i][0]+(i?3:-3),cy-(bn[i][0]-232)*.12,bn[i][1]+2);f.rotation.y=PI/2+(i?.9:-.9)}root.add(b);P('gripbelt',b,{zoom:9,n:[0,.1,-1],at:[232*U,52*U,-110*U]});
  /* time code socket in the front end of the grip, page 21 */
  {const g=new T.Group;put(root,g,162.6,52,-58);const f=k.face(g,'front',0,0,0);f.add(rbox(22,38,2,4,m2));const t=new T.Group;t.add(ring(7.4,5.6,1.4,mG));put(t,ring(4.8,3.9,6.6,met),0,0,.2);put(t,cyl(3.9,.8,'#e4e2da'),0,0,.2);put(t,cyl(.7,4,gold),0,0,.4);for(const x of [-1,1])put(t,box(1.8,1.6,1.4,met),x*5.1,0,4.4);put(f,t,0,-7,2);P('tc',t,{zoom:6});put(f,txt('TC',1.8),-5,4.6,2.2);put(f,txt('IN OUT',1.6),0,14.6,2.2);put(f,rbox(6,4.6,.4,.6,slotM),0,9.6,2);const s=rbox(2.8,3.6,1.8,.4,met);put(f,s,-1,9.6,2.2);P('tcsw',s,{zoom:4})}}

 /* ---------- handle ---------- */
 {const o=fillet([[174,92],[143,131],[141,150],[146,172],[158,172],[180,157.4],[286,157.4],[298,161],[309,152],[334,97],[334,94],[288,94],[286,108],[277,131],[270,137.6],[250,138],[190,134.4],[185,135],[178,140.4],[168,142.4],[158.6,138],[154.6,128],[158,120],[194,93]],7).map(p=>p.map(v=>v*U));const h=k.plate(o,28*U,m1,3.4*U);put(root,h,0,0,-14);
  tag(put(root,rbox(24,4,40,2,m1,1),185,96.6,-20));
  /* pivot disc of the viewfinder, both sides */
  for(const s of [1,-1]){const d=cyl(9.4,3.4,mG,{top:8.6});if(s>0)L(d,298,151,13.6);else R(d,298,151,-13.6)}
  /* zoom speed switch */
  L(rbox(12,4.6,.4,.6,slotM),197,150,14);const v=rbox(3.8,3.6,2,.4,met);L(v,197,150,14.2);P('zspeed',v,{zoom:5});['FIX','VAR','OFF'].forEach((l,i)=>L(txt(l,1.35),191.4+i*5.6,145.4,14.2));
  /* accessory screw holes */
  const a=new T.Group;for(const x of [207,252]){const c=new T.Group;c.add(ring(4,2.7,.7,met));put(c,cyl(2.7,.2,slotM),0,0,.1);put(a,c,x-252,0,0)}TP(a,252,157.4,0);P('accscrew',a,{zoom:7});
  /* slots in the right side of the rear post */
  for(let i=0;i<7;i++){const s=rbox(13,2,.6,.9,slotM);R(s,300+i*3,133-i*4.6,-14);s.rotation.z=.12}
  /* two belt mounts */
  const e1=new T.Group;put(e1,k.frame(12*U,7*U,2.2*U,2*U,3*U,mG),0,0,0);const w=k.face(root,'top',163*U,158*U,19*U);w.add(e1);P('beltmount',e1,{zoom:7});const w2=k.face(root,'top',318*U,107*U,-19*U);w2.add(k.frame(12*U,7*U,2.2*U,2*U,3*U,mG));
  /* pod with the handle zoom and REC/HOLD */
  tag(flat([[142,24,163,176],[150,24,163,175],[166,21,160,168.6],[180,16,157,161.4],[184,12,156,158]].map(([x,z0,y0,y1])=>fillet([[z0-1,y0-6],[z0,y1-3],[z0-3,y1],[3-z0,y1],[-z0,y1-3],[1-z0,y0-6]],2.4).map(([z,y])=>[x,y,z])),m1));
  const pod=new T.Group;put(root,pod,160,171.6,0);pod.rotation.z=-.4;const f=k.face(pod,'top',0,0,0);
  {put(f,rbox(17,8.4,.8,1,slotM),0,-1,0);const z=new T.Group;const s=k.plate([[-8,0],[-7.4,5],[-5.6,5.6],[0,3],[5.6,5.6],[7.4,5],[8,0]].map(p=>p.map(v=>v*U)),6.6*U,btnM,.8*U);s.rotation.x=PI/2;s.position.set(0,3.3*U,.4*U);z.add(s);put(f,z,0,-1,.2);P('hzoom',z,{zoom:6});put(f,txt('T',1.7),-10.4,-1,.6);put(f,txt('W',1.7),10.4,-1,.6)}
  {const g=new T.Group;put(f,g,1,12,0);const c=new T.Group;c.add(ring(8,5.4,3,btnM));const tb=rbox(5,6,2.8,1,btnM);put(c,tb,3.4,8,0);for(let i=0;i<3;i++)put(c,box(.5,5,.4,mG),2+i*1.4,8.4,2.8);g.add(c);P('hold',c,{zoom:6,at:[3.4*U,8*U,3*U]});const b=roundBtn(5,2.8,k.mat('#6a1b1e',{roughness:.45}),1);g.add(b);P('handlerec',b,{press:1,zoom:6});put(f,txt('REC',1.5),-9.6,12,.4);put(f,txt('HOLD',1.4),11.8,17,.4)}
  for(let i=0;i<4;i++)put(f,rbox(8,.9,.3,.4,slotM),0,-10.4-i*1.8,0)}

 /* ---------- monitor block ---------- */
 {const r=(x,q=0)=>fillet([[16.6-q,128+q],[16.6-q,190-q],[11-q,194-q],[-12+q,194-q],[-20+q,187-q],[-26+q,172],[-26+q,150],[-17+q,128+q]],3).map(([z,y])=>[x,y,z]);tag(flat([r(12,5),r(14,2),r(18),r(60),r(100),r(140),r(146,2),r(148,5)],m1));
  /* front part of the operator's side, with the hinge */
  tag(put(root,rbox(21,61,15,4,m1,2),21.6,160.6,11));L(rbox(11,38,1,1,m2),25,161,25.4);
  /* built-in microphones: round front cap with a band */
  const c=new T.Group;put(root,c,10.6,161,-1);const f=k.face(c,'front',0,0,0);f.add(cyl(30.4,3.4,m2,{top:29}));f.add(ring(31.4,29.8,2.6,mG));put(f,rbox(60,16,3.2,1.6,mG),0,0,2.2);for(const x of [-25,25])put(f,rbox(9,10.4,.5,1.4,m2),x,0,5.4);P('micbuilt',c,{zoom:8,n:[-1,.1,.2],at:[-5*U,16*U,0]});
  /* vent on the right */
  R(rbox(38,28,1,2,m2),36,163,-25.8);for(let i=0;i<7;i++)R(rbox(1.8,22,.6,.8,slotM),22+i*4.7,163,-26.8);
  /* tally lamp */
  {const g=new T.Group;put(g,rbox(22,2.6,9,1,m1),0,1.2,-4.5);const l=rbox(9,1.8,6,.7,lampM('#8a2320','#3a0a08'));put(g,l,-7.6,1.6,-3);put(root,g,40,194,0);P('tally',l,{zoom:7,n:[-.4,1,.2]})}
  /* shoe */
  {const s=new T.Group;s.add(rbox(33,25,2,1,m3));for(const y of [-9.6,9.6]){put(s,rbox(20,2.4,4,.5,met),0,y,1);put(s,rbox(20,5,1.2,.4,met),0,y*.84,4.8)}put(s,rbox(5,5,1.4,.5,mG),0,0,1.6);TP(s,104.6,193.6,-.4);P('shoe',s,{zoom:7})}
  /* speaker, controls below */
  tag(put(root,rbox(53,6,30,3,m1,1.4),104,126.6,-18));{const g=new T.Group;for(let i=0;i<4;i++)put(g,rbox(11,1.6,.5,.7,slotM),0,-4.4+i*2.9,0);UN(g,96,123.6,-12);P('speaker',g,{zoom:7,n:[0,1.1,1]})}
  /* cable clamp */
  {const g=new T.Group;put(g,rbox(14,11,4,1,m2),0,0,-2);put(g,rbox(10,3,8,.8,mG),0,-4.6,-6);const c2=ring(4,2.8,5,rub);put(g,c2,0,1,-8);put(root,g,117,121.4,-20);P('cableclamp',g,{zoom:7,n:[.2,-.2,-1]})}
  /* two XLR sockets on a panel that leans */
  {const w=new T.Group;put(root,w,86,143.6,-24.6);w.rotation.x=-.36;const q=k.face(w,'right',0,0,0);put(q,rbox(56,29,6,3,m2),0,0,-3);[['input1','INPUT1',12],['input2','INPUT2',-12]].forEach(([id,l,x])=>{const j=k.xlr(3,{r:10*U,a:PI/2+PI/3}),h=new T.Group;h.add(j);put(h,rbox(4.4,2.6,1.8,.5,mG),0,10.4,.6);put(q,h,x,-1,3);P(id,h,{zoom:6});put(q,txt(l,1.5),x,-12.8,3.1)})}
  /* microphone holder */
  {const g=new T.Group;put(root,g,72,173.7,-65.8);const f2=k.face(g,'front',0,0,0);put(f2,ring(18.6,14.6,24,m1),0,0,-12);for(let i=0;i<4;i++){const a=i*PI/2+PI/4,b=rbox(9,3.4,20,1,rub);put(f2,b,Math.cos(a)*14,Math.sin(a)*14,-10);b.rotation.z=a+PI/2}const h=cyl(2.6,24,mG);put(f2,h,-19.4,0,-12);
   put(g,rbox(24,17,22,3,m1,1.4),0,2.6,16);P('micholder',g,{zoom:9,n:[-.6,.3,-1],at:[0,0,-18*U]});
   const kn=new T.Group;kn.add(cyl(5,2,mG));const kk=k.knob(6.2*U,11*U,{n:30,m:met});put(kn,kk,0,0,2);TP(kn,72,184.8,-45);P('micknob',kn,{turn:1,zoom:7})}
  /* ---------- keys behind the monitor, page 24 ---------- */
  const bay=new T.Group;root.add(bay);const F=k.face(bay,'left',0,0,0),kx=p=>64+(p-680)*.135,ky=p=>128+(940-p)*.135,Bp=(o,p,q,z=16.8)=>put(F,o,kx(p),ky(q),z),bt=(t,p,q,h=1.4)=>Bp(txt(t,h),p,q,17.1);
  Bp(rbox(82,42,.4,1.4,m2),882,696,16.6);
  const sw3=(id,p,q,n)=>{Bp(rbox(3.8,n==3?9.6:7.4,.3,1.8,slotM),p,q,17);const g=new T.Group;g.add(rbox(3,3.4,1.8,1.4,mG));put(g,rbox(2,.6,.2,.2,W),0,0,1.8);Bp(g,p,q-(n==3?20:10),17.2);P(id,g,{zoom:4})};
  bt('CH1',680,585);bt('CH2',768,585);sw3('ch1sel',680,636,3);sw3('ch2sel',768,636,3);bt('INT',724,618);bt('INPUT1',724,638,1.1);bt('INPUT2',724,655,1.1);
  bt('INPUT1',860,585,1.3);bt('INPUT2',948,585,1.3);sw3('in1',860,636,3);sw3('in2',948,636,3);bt('LINE',906,618);bt('MIC',906,637);bt('MIC',906,655);bt('+48V',906,672,1.2);
  bt('MONITOR',1048,585,1.4);sw3('monsel',1042,636,3);bt('CH1',1084,618,1.2);bt('BOTH',1086,637,1.2);bt('CH2',1084,655,1.2);
  const rock=(id,p,q,h)=>{Bp(rbox(5.8,h,.5,2.6,m3),p,q,17);const g=new T.Group;g.add(rbox(4.8,h-1.4,2,2.2,btnM));put(g,txt('+',2.4),0,h*.27,2.1);put(g,txt('\u2212',2.4),0,-h*.27,2.1);put(g,box(4.8,.3,.3,m3),0,0,1.9);Bp(g,p,q,17.2);P(id,g,{press:1,zoom:5})};
  rock('volume',1132,637,14.6);rock('lcdbright',860,779,14.6);rock('peaking',948,779,14.6);bt('LCD BRIGHT',858,712,1.2);bt('PEAKING',950,712,1.2);
  sw3('auto1',680,779,2);sw3('auto2',768,779,2);bt('AUTO',724,767,1.2);bt('MANUAL',724,788,1.1);
  [['display','DISPLAY',1042],['status','STATUS',1132]].forEach(([id,l,p])=>{bt(l,p,730,1.4);Bp(collar(4.2,mG),p,779,16.8);const b=roundBtn(3.3,2,btnM,1);Bp(b,p,779,17);P(id,b,{press:1,zoom:5})});
  for(const [p,a,b] of [[808,570,718],[994,700,838]])Bp(box(.25,(b-a)*.135,.1,W),p,(a+b)/2,17);
  k.extra('lcd',bay);
  /* recording level wheels stick out below */
  [['level1','CH1',667],['level2','CH2',778]].forEach(([id,l,p])=>{bt(l,p,882);Bp(cyl(.4,.1,W),p,898,17);const w=new T.Group,c3=new T.Group;put(root,w,kx(p),129.4,10);const q=k.face(w,'top',0,0,0);const n0=k.knob(6.6*U,4*U,{n:26,m:btnM});put(q,n0,0,0,-3);P(id,w,{turn:1,el:'y',zoom:6,n:[0,-.5,1]})});
  /* monitor door: origin at the hinge */
  const door=closed=>{const g=new T.Group,W0=113,H0=59,o=k.face(g,'left',0,0,0),P0=fillet([[2,-H0/2],[W0,-H0/2],[W0,H0/2],[2,H0/2]],3),pl=(s,z)=>P0.map(([x,y])=>[W0/2+(x-W0/2)*s,y*s,z]);g.add(flatZ([pl(.98,0),pl(1,1),pl(1,8.6),pl(.985,9.8),pl(.965,10.4)],m1));
   for(const x of [84,93,102])put(o,rbox(3.4,54,.4,.6,mG),x,0,10.3);
   if(!closed){const i=k.face(g,'right',0,0,0);put(i,rbox(108,55,.4,2,'#0b0c0d'),-56.5,0,0);const s=k.screen(77.5*U,43.6*U,960,(c4,w,h,st)=>drawScreen(c4,w,h,st.cam||{}));put(i,s,-43,0,.6);P('lcd',s,{zoom:9});
    for(let q=0;q<26;q++)for(const x of [-85.6,-88.2])put(i,cyl(.4,.1,slotM,{seg:6}),x+(q%2)*.0,-18+q*1.44,.45);put(i,k.frame(7*U,42*U,.3*U,.4*U,1*U,mG),-87,0,.4);
    [['lcdmenu',13],['lcdcross',0],['lcdcancel',-13]].forEach(([id,y])=>{put(i,collar(4.4,mG),-100,y,.3);const b=id=='lcdcross'?roundBtn(3.2,3.6,btnM):roundBtn(3.3,1.8,btnM,1);put(i,b,-100,y,.4);P(id,b,{press:1,zoom:5})});put(i,txt('MENU/THUMB',1.4),-100,19,.5);put(i,txt('CANCEL',1.4),-100,-18.6,.5);for(const [x,y,r] of [[0,5.6,0],[0,-5.6,PI],[-5.6,0,PI/2],[5.6,0,-PI/2]]){const t=k.plate([[-.8*U,-.5*U],[.8*U,-.5*U],[0,.8*U]],.1*U,W);put(i,t,-100+x,y,.4);t.rotation.z=r}}
   return g};
  const cl=door(true);put(root,cl,32,160.6,17.4);k.extra('lcd',cl,true);P('lcd',cl,{zoom:10,at:[60*U,0,10*U]});
  const op=new T.Group;op.add(door(false));op.rotation.y=-1.95;put(root,op,31,160.6,27);k.extra('lcd',op)}

 /* ---------- viewfinder ---------- */
 {const g=new T.Group;put(root,g,298,151,-5.5);const O=(x,a,b,y,e=2.3)=>oval(x-298,a,b,y-151,0,e,64);
  g.add(skin([O(303,14,12,150),O(312,19,18,146),O(322,22.6,22,142.6),O(344,23.6,22.8,141.8),O(345,25.4,25.2,141.4),O(346,26,26,141.2),O(376,26,26,141.2),O(377,24.6,24.6,141.2)],m1,3,[3]));
  for(const x of [350,366]){const r=ring(26.3,25.6,.8,m3);r.rotation.y=PI/2;put(g,r,x-298,-9.8,0)}
  {const w=new T.Group;put(g,w,358-298,-9.8,0);w.rotation.x=.5;const q=k.face(w,'bottom',0,0,0);put(q,rbox(18,5,1,1.6,slotM),0,0,25);const l=rbox(5,4,4.6,1,btnM);put(q,l,-3,0,25.4);P('diopter',l,{zoom:6})}
  P('vf',g,{zoom:10,n:[.3,.4,.9],at:[(340-298)*U,0,23*U]});
  const e=new T.Group;put(root,e,298,151,-5.5);const E=(x,a,b,q=2.2)=>oval(x-298,a,b,-9.8,0,q,72);e.add(skin([E(376,26.4,26.4),E(382,28.4,28),E(397,41.8,36.4),E(400,42,36.6),E(414,35,30.6),E(415.5,33.6,29.4),E(415,32.6,28.6),E(400,30,27),E(384,25.4,25.4),E(383,19.6,19.6)],rub));P('eyecup',e,{zoom:10,n:[.6,.3,.8],at:[(400-298)*U,20*U,34*U]});k.extra('eyecup',e);
  {const q=k.face(e,'rear',0,0,0);put(q,ring(25,17.6,3,m3),0,-9.8,383-298);const s=k.screen(31.6*U,21*U,512,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{}));put(q,s,0,-9.8,384-298)}}
}
