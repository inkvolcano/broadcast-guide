/* 3D model of the JVC GY-HM150.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front edge of the hood (0) to the eyecup (272), the microphone
   reaches forward to -93.6, y up from the base (0) to the knob of the microphone holder (181), z from the lens axis, positive on the LCD side.
   Measured from the three views of the dimension drawing on page 99 of the manual. Small parts follow the drawings on pages 10 to 13,
   colours the maker's product photos. */
const U=1/25,OX=92,OY=86,CY=47.4;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),m1=DK('#13161c',.5),m2=DK('#0a0b0c',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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
  for(const r of [rings[0],rings.at(-1)]){const sh=T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[2],p[1])),[]);sh.forEach(t=>q(r[t[0]],r[t[1]],r[t[2]]))}return mesh(pos,null,m)};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.5)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,top:o.top!=null?o.top*U:undefined}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>{const t=k.text(s,{h:h*(h<3?1.22:1)*U,...o});t.material.map.minFilter=T.LinearFilter;t.material.map.generateMipmaps=false;return t};
 const side=(pts,d,m,b=1)=>k.plate(pts.map(([x,y])=>[x*U,y*U]),d*U,m,b*U);  /* outline in side view, extruded along z */
 const FL=k.face(root,'left',0,0,0),FR=k.face(root,'right',0,0,0),FB=k.face(root,'rear',0,0,0),FF=k.face(root,'front',0,0,0),FT=k.face(root,'top',0,0,0),FU=k.face(root,'bottom',0,0,0);
 const L=(o,x,y,z)=>put(FL,o,x,y,z),R=(o,x,y,z)=>put(FR,o,-x,y,-z),B=(o,x,y,z)=>put(FB,o,-z,y,x),FN=(o,x,y,z)=>put(FF,o,z,y,-x),TP=(o,x,y,z)=>put(FT,o,x,-z,y),UN=(o,x,y,z)=>put(FU,o,x,z,-y);
 const P=(id,o,x={})=>k.part(id,o,x);
 /* rounded corners for an outline: each corner is cut back r mm, or half the shorter edge */
 const fillet=(p,r)=>p.flatMap((c,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],la=Math.hypot(a[0]-c[0],a[1]-c[1]),lb=Math.hypot(b[0]-c[0],b[1]-c[1]),d=Math.min(r,la/2,lb/2),A=c.map((v,j)=>v+(a[j]-v)*d/la),B=c.map((v,j)=>v+(b[j]-v)*d/lb);return [0,.2,.4,.6,.8,1].map(t=>c.map((v,j)=>(1-t)*(1-t)*A[j]+2*t*(1-t)*v+t*t*B[j]))});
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

const sil=DK('#5d6266',.42,.75),blu=DK('#2b3140',.55,.6);
 const lab=(s,h,o)=>txt(s,h,o);
 const strap=(a,b,h,m)=>skin(a.map((p,i)=>oval(0,.9,h/2,0,0,8,16).map(([_,y,z])=>[p[0]+z*.6*b[i][0],p[1]+y,p[2]+z*.9*b[i][1]])),m||k.mat('#17181a',{roughness:1,envMapIntensity:.5,metalness:0}),3);
 const tube=(pts,r,m)=>k.cable(pts.map(p=>p.map(v=>v*U)),r*U,m);

 /* ---------- lens and hood ---------- */
 {const g=new T.Group;root.add(g);const e=3.1,n=96,O=(x,a,b,e2,cy=CY)=>oval(x,a,b,cy,0,e2||e,n);
  g.add(skin([O(0,51.3,41.1),O(24,49.7,38.8),O(28.6,45,38),O(31.8,36.4,36.8,2.3)],m2,0));
  const inn=[O(0,51.3,41.1),O(.7,49.8,39.7),O(9,48.6,38.4)];for(let i=0;i<9;i++){const f=i/9,q=(i+.8)/9;inn.push(O(9.4+f*13,48.4-f*11.6,38.2-f*1.6,e-f*1),O(9.4+f*13,48.4-q*11.6,38.2-q*1.6,e-f*1))}inn.push(O(22.6,36.6,36.4,2));
  g.add(skin(inn,m3,0,inn.map((_,i)=>i).filter(i=>i>2)));
  /* front plate with the window */
  const sh=new T.Shape;sh.absarc(0,0,36.6*U,0,2*PI);const h=new T.Path,w=24.4,hh=13.9;h.moveTo(-w*U,-hh*U);h.lineTo(-w*U,hh*U);h.lineTo(w*U,hh*U);h.lineTo(w*U,-hh*U);h.lineTo(-w*U,-hh*U);sh.holes.push(h);const pg=new T.ExtrudeGeometry(sh,{depth:1.4*U,bevelEnabled:false,curveSegments:48});const pl=k.mesh(pg,m2);FN(pl,22.6,CY,0);
  FN(k.frame(59*U,37*U,1*U,2.6*U,3*U,m3),21.8,CY,0);
  for(const [a,b,c,d] of [[52,1,0,14.4],[52,1,0,-14.4],[1,28,25,0],[1,28,-25,0]])FN(box(a,b,18,m3),40.6,CY+d,c);
  FN(txt('f=3.7mm-37mm 1:1.8',2.2),21,CY-23.4,0);
  k.extra('hood',g);P('hood',g,{n:[-.6,0,.8],zoom:14,at:[14*U,(CY+30)*U,51*U],el:.2});
  /* the bare lens under the hood, only its outline */
  lathe([[24,21],[24,24.6],[31,25],[31,36]],m3);
  const gl=new T.Mesh(new T.SphereGeometry(26*U,48,24,0,2*PI,0,.86),new T.MeshStandardMaterial({color:'#05060a',metalness:.6,roughness:.06,envMapIntensity:.9}));gl.rotation.z=PI/2;put(root,gl,29+26,CY,0);
  const g2=new T.Mesh(new T.SphereGeometry(16*U,40,20,0,2*PI,0,.7),new T.MeshStandardMaterial({color:'#7c1f1a',metalness:.5,roughness:.1,transparent:true,opacity:.35}));g2.rotation.z=PI/2;put(root,g2,28.6+16,CY,0);
  const cap=new T.Group;for(const s of [-1,1])put(cap,box(48.6,13.8,.8,m2),0,s*6.95,0);FN(cap,25,CY,0);k.extra('cover',cap);P('cover',cap,{n:[.2,0,1],zoom:11});
  /* cover switch on the back of the hood */
  const s=new T.Group,f=k.group(root,29.6*U,CY*U,42.6*U);f.rotation.y=1.02;f.add(rbox(6.6,21,.8,1.2,m3));s.add(rbox(4.6,12,1.8,1,mG));for(const d of [-3,-1.5,0,1.5,3])put(s,box(3.8,.4,.4,m3),0,d,1.8);put(f,s,0,3.2,.6);P('coversw',s,{zoom:8});
  put(f,txt('OPEN',1.5),0,12.4,.4);put(f,txt('CLOSE',1.5),0,-12.4,.4)}
 lathe([[31,34],[32,35.4],[47,35.4],[47.4,34.4],[49.6,34.4],[50,35.6]],m2);
 {const g=new T.Group;root.add(g);const o=around(40,39.6,35.9,12.6,1.5,2.7,rub);o.position.y=CY*U;g.add(o);for(const x of [33,46.2]){const r=ring(36.7,34.6,.7,rub);r.rotation.y=PI/2;put(g,r,x-.3,CY,0)}P('manring',g,{n:[0,0,1],at:[39.6*U,CY*U,37*U],zoom:9})}

 /* ---------- barrel with the switches, 50 to 101 mm ---------- */
 const bar=(x,f=1)=>oval(x,36*f,35.4*f,CY,0,2.35,72);
 tag(skin([bar(49.4,.96),bar(50.4),bar(63.6)],m2,1));tag(skin([bar(63.6,1.012),bar(65.2,1.012)],met,3));
 tag(skin([bar(65.2,1.004),bar(95,1.004)],m2,0));tag(skin([bar(95,1),bar(108,1.0)],m1,0));
 const hz=(y,f=1.004)=>{const t=Math.min(1,Math.abs(y-CY)/(35.4*f));return 36*f*(1-t**2.35)**(1/2.35)},tilt=y=>Math.atan2(hz(y+1)-hz(y-1),2);
 const onH=(o,x,y,dz=0)=>{const g=new T.Group;put(root,g,x,y,hz(y)+dz);g.rotation.x=tilt(y);g.add(o);return g};
 /* bright band on the LCD side */
 {const ys=[];for(let i=0;i<=14;i++)ys.push(35.4+i*1.76);const r=(x,d)=>[...ys.map(y=>[x,y,hz(y)+d]),...ys.slice().reverse().map(y=>[x,y,hz(y)-1])];tag(skin([r(66,.05),r(66.4,.35),r(94,.35),r(94.4,.05)],sil,3))}
 onH(txt('3CCD',3),82,72.6,.4);
 onH(rbox(27,6.4,.5,2.4,m3),82,65.2,-.1);
 for(const [id,x,l] of [['user1',75.8,'USER1'],['user2',88,'USER2']]){const g=new T.Group;g.add(rbox(8.6,4,1.8,1.9,btnM));onH(g,x,65.2,.2);P(id,g,{press:1,zoom:6});onH(txt(l,1.4),x,69.1,.6)}
 onH(box(1.2,3.2,1.2,mG),81.9,65.2,.1);
 {onH(rbox(7,17,.5,1.6,m3),75.8,48.6,.2);const g=new T.Group;g.add(rbox(5.6,13,1.8,1,mG));for(let i=-3;i<4;i++)put(g,box(5,.35,.4,m3),0,i*1.7,1.8);onH(g,75.8,47.4,.5);P('ringsw',g,{zoom:6});
  onH(txt('FOCUS',1.75,{color:'#101214'}),88,52.8,.5);onH(txt('ZOOM',1.75,{color:'#101214'}),88,44.4,.5);onH(box(8,.25,.1,k.mat('#24282b')),88,48.6,.45)}
 for(const [id,x,l] of [['afmf',75.8,'AF/MF'],['fullauto',88,'FULL AUTO']]){onH(ring(4.6,3.9,.5,m3),x,27.4,-.1);const g=new T.Group;g.add(cyl(3.7,1.8,btnM));put(g,cyl(2.9,.3,sm),0,0,1.8);onH(g,x,27.4,.1);P(id,g,{press:1,zoom:6});onH(txt(l,1.3),x,33,.5)}
 {onH(rbox(6.4,18.6,.6,1.6,m3),58.6,47.6,0);const g=new T.Group;g.add(rbox(5,16.4,1.4,1,mG));for(const d of [-1.2,1.2])put(g,rbox(3,.8,.3,.35,W,0),0,d,1.4);onH(g,58.6,47.6,.5);P('nd',g,{zoom:6.5});onH(txt('ND\nFILTER',1.35),58.2,64.6,.2);onH(txt('ON',1.4),58.6,58.8,.2);onH(txt('OFF',1.4),58.6,36.6,.2)}
 /* microphone in the top of the barrel */
 {const c=document.createElement('canvas');c.width=192;c.height=256;const g=c.getContext('2d');g.fillStyle='#191b1d';g.fillRect(0,0,192,256);g.fillStyle='#030303';for(let y=0;y<24;y++)for(let x=0;x<17;x++){g.beginPath();g.arc(6+x*11+(y%2)*5.5,6+y*10.6,3.4,0,7);g.fill()}const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const f=new T.Group;f.add(rbox(18.6,26,1.6,3,m2));put(f,rbox(15.6,22,.3,2,m3),0,0,1.6);const pl=new T.Mesh(new T.PlaneGeometry(14*U,20*U),new T.MeshStandardMaterial({map:tx,roughness:.7}));put(f,pl,0,0,1.95);TP(f,69.4,82.4,0);P('intmic',f,{zoom:9,n:[-.3,-1.2,.7]})}

 /* ---------- lower block: AWB, iris dial, GAIN, WHT.BAL, IRIS ---------- */
 {const S=fillet([[-24,.6],[31,.6],[35.4,4],[37,9],[37,18.6],[33.6,23.6],[20,25],[-24,14]],3);
  tag(flat([sect(65.6,S),sect(103,S)],m1));tag(flat([sect(47.6,fillet([[-27,1.4],[-27,10.8],[17.6,10.8],[17.6,1.4]],3)),sect(66,fillet([[-27,.6],[-27,13],[24,13],[24,.6]],3))],m2));
  /* pod with the AWB button */
  tag(skin([oval(47.4,11.6,9.4,17.4,25.4,2.4,32),oval(48.6,13,10.6,17.4,25.4,2.4,32),oval(66,13,11.4,14.4,24.6,2.6,32),oval(67.6,12,10.4,14.4,24.6,2.6,32)],m2,3));
  const b=new T.Group;b.add(ring(5.6,4.8,.5,mG));b.add(cyl(4.5,1.5,btnM));put(b,txt('AWB',1.7),0,0,1.55);FN(b,47.4,17,24.6);P('awb',b,{press:1,zoom:7,n:[1,-.5,.9]});
  const g=new T.Group;root.add(g);L(rbox(7,14,.6,1.4,m3),61,13.4,37.2);const o=around(44,61,8.2,4.6,.7,.9,rub);o.position.set(0,13.4*U,30.6*U);g.add(o);const c=cyl(8.2,4.6,mG);c.rotation.y=PI/2;put(g,c,58.7,13.4,30.6);P('irisdial',g,{turn:1,n:[0,0,1],at:[61*U,13.4*U,39*U],zoom:6.5});
  const Z=37;L(rbox(23.6,11,.4,3.4,m3),79.8,13.6,Z-.1);
  const tog=(id,x,d)=>{L(rbox(3.4,8,.3,1.6,slotM),x,13.6,Z+.25);const q=new T.Group,s=cyl(1.4,3,met,{top:1.7});s.rotation.x=-d;q.add(s);L(q,x,13.6,Z+.3);P(id,q,{zoom:5.5})};tog('gain',75.4,.4);tog('wb',85.6,.4);
  L(txt('L\nM\nH',1.25,{align:'right'}),72.4,13.6,Z+.35);L(txt('B\nA\nPRST',1.15,{align:'right'}),82.8,13.6,Z+.35);L(txt('GAIN',1.35),75.4,20.4,Z-.2);L(txt('WHT.BAL',1.35),85.6,20.4,Z-.2);L(txt('IRIS A/M',1.35),97.6,20.4,Z-.2);
  L(rbox(8.4,14,.4,3.6,m3),97,11.6,Z-.1);const i=new T.Group;i.add(rbox(4.2,9.6,1.8,2,btnM));put(i,rbox(.8,6.6,.3,.35,W,0),0,0,1.8);L(i,97,11.6,Z+.1);P('iris',i,{press:1,zoom:6});
  /* front under the lens: remote sensor window and lamp */
  const w=new T.Group;w.add(rbox(42,7.4,.6,2.8,k.mat('#1a0508',{roughness:.12,envMapIntensity:1})));FN(w,47.8,6.4,-5);P('sensor',w,{zoom:8,n:[.2,-.7,1]});const l=new T.Group;l.add(ring(2.5,2,.5,mG));l.add(cyl(2,.4,k.mat('#5a1512',{roughness:.2})));FN(l,47.1,6.8,-18);P('tallybody',l,{zoom:7,n:[-.2,-.7,1]})}

 /* ---------- body ---------- */
 const rr=y=>y>37?198+(83-Math.min(83,y))/46*14:212-((37-y)/37)**2*21;
 {const LS=[[16.6,87.6],[25,83],[33.6,70.6],[33.6,16.4],[35.6,14.6],[35.6,3.6],[32,.4]],RS=[[-30,.4],[-34,40],[-30,87]],top=(x,y,z)=>y>80?y-Math.max(0,121-x)*.2-Math.max(0,x-160)*.1:y;
  tag(flat([sect(102,[...LS,...RS],(x,y,z)=>[x,top(x,y,z),z]),sect(121,[...LS,...RS]),sect(160,[...LS,...RS]),sect(184,[...LS,...RS],(x,y,z)=>[y>50?x:x,top(x,y,z),z])],m1));
  /* rear cheek on the LCD side */
  const CK=[[25.4,82],[33.6,70.6],[33.6,60],[33.6,48],[33.6,37],[33.6,27],[33.6,16.4],[33.6,8],[25.4,4]];tag(flat([sect(183,CK),sect(0,CK,(x,y,z)=>[rr(y)-1.6,y,z]),sect(0,CK,(x,y,z)=>[rr(y),1*y,z-(z>30?2.4:0)])],m1));
  tag(flat([sect(184,LS.slice(3).concat([[-20,.4],[-20,16.4]])),sect(192,LS.slice(3).concat([[-20,.4],[-20,16.4]]),(x,y,z)=>[190+y*.3,y,z])],m1));
  /* centre at the rear */
  tag(flat([sect(183,[[25.6,2],[25.6,84],[-36,84],[-36,2]]),sect(0,[[25.6,2],[25.6,84],[-36,84],[-36,2]],(x,y,z)=>[y>50?196:202.6,y,z])],m2));
  /* fold above the LCD */
  tag(side([[108,70.4],[112,74.6],[146,75.4],[160,78],[190,79],[197,72],[197,70.4]],1.2,m2,.6)).position.z=30.6*U;
  /* rail on the top and the foot of the handle */
  tag(stack([[96,-17],[96,17],[150,17],[156,12],[156,-12],[150,-17]],[[80,1],[86.4,1],[88,.96]],m2,126));
  for(const x of [100,147])for(const z of [-12,12])TP(k.screw(1.5*U),x,88,z)}
 /* strip with the card slots */
 {const Z=35.6;L(rbox(78,9.6,.5,3.6,m2),146.4,7.6,Z-.1);const d=new T.Group;d.add(rbox(57,6.4,1.4,2.6,m1));for(const x of [-15.6,16.8])put(d,rbox(21.6,3.4,.3,.5,m3,0),x,-.2,1.5);put(d,rbox(7,1.4,.4,.5,mG,0),.4,-.2,1.5);L(d,145.4,7.2,Z);k.extra('door',d,true);P('slotdoor',d,{zoom:8});
  const w=new T.Group;w.add(rbox(60,6,.2,2.4,slotM));for(const x of [-15.6,16.8]){put(w,k.frame(25.4*U,3.6*U,.8*U,.5*U,.5*U,mG),x,-.2,.2);put(w,box(24,2.1,1.2,k.mat('#24488c')),x,-.2,.2)}L(w,145.4,7.2,Z);P('slots',w,{zoom:7});
  const f=k.group(FL,145.4*U,3.4*U,(Z+.4)*U),e=new T.Group;f.rotation.x=1.9;e.add(rbox(62,6.6,1.4,2.6,m1));e.position.y=3.6*U;f.add(e);k.extra('door',f);P('slotdoor',e,{zoom:8});
  for(const [id,x,l,on] of [['lampA',115.6,'A',1],['lampB',175.4,'B',0]]){const g=new T.Group;g.add(rbox(3.4,1.6,.6,.5,k.mat(on?'#149a28':'#26302a',on?{emissive:'#2aa838',emissiveIntensity:1}:{})));L(g,x,13,Z-.2);P('slotlamp',g,{zoom:6});L(txt(l,1.7),x-(on?2:-2),7.2,Z+.5)}L(txt('SDXC',1.6),184.6,7.2,Z+.45)}

 /* panel behind the LCD monitor */
 {const Z=33.6;L(k.plate(fillet([[-41,-25.6],[42,-25.6],[46,-8],[46,8],[42,25.6],[-41,25.6]],7).map(p=>p.map(v=>v*U)),.6*U,m2,.2*U),152,43,Z-.2);
  for(let i=0;i<4;i++)tag(k.cable([-1.05,-.5,0,.5,1.05].map(a=>[(111+Math.cos(a)*(10+i*2.6))*U,(43+Math.sin(a)*(23+i*1))*U,(Z+.7)*U]),.3*U,m3));
  const key=(id,x,y,l)=>{L(rbox(11,6,.4,1.2,m3),x,y,Z+.4);const g=rbox(9.2,4.5,1.7,.8,btnM);L(g,x,y,Z+.5);P(id,g,{press:1,zoom:5.5});L(txt(l,1.35),x,y+4.4,Z+.6)};key('display',137,35.4,'DISPLAY');key('lolux',151.8,45.2,'LOLUX/3');key('creview',151.8,35.4,'C.REVIEW/4');key('zebra',166.2,35.4,'ZEBRA/5');
  {const D=r=>{const p=[];for(let i=0;i<=16;i++){const a=i/16*PI;p.push([Math.cos(a)*r*U,Math.sin(a)*r*1.02*U])}p.push([-r*U,-2.6*r/4.6*U],[r*U,-2.6*r/4.6*U]);return p};L(k.plate(D(5.5),.4*U,m3,.02*U),166.2,45,Z+.4);const g=new T.Group;g.add(k.plate(D(4.6),1.5*U,btnM,.15*U));L(g,166.2,45.2,Z+.5);P('slotsel',g,{press:1,zoom:5.5});L(txt('SLOT SEL',1.35),166.2,51.6,Z+.6)}
  const sp=new T.Group;for(let i=0;i<4;i++)for(let j=0;j<4;j++)put(sp,cyl(.65,.12,slotM),-3.3+i*2.2,-3.3+j*2.2,0);L(sp,163.8,63.6,Z+.5);P('speaker',sp,{zoom:6.5});
  L(rbox(4.4,10.6,.5,2.1,m3),179,42,Z+.3);L(rbox(3,9,.4,1.4,slotM),179,42,Z+.6);for(const y of [63.4,23])L(k.screw(1.9*U),186.6,y,Z+.3);
  L(rbox(23.4,9.4,.5,1.6,m3),151.4,22.2,Z+.3);
  const c=new T.Group;c.add(k.frame(8*U,4*U,1.2*U,.5*U,.5*U,met));put(c,box(7,3,.2,slotM),0,0,.2);put(c,box(5.6,.9,.7,m3),0,0,.3);L(c,145.6,22.2,Z+.7);P('component',c,{zoom:6});const v=new T.Group;v.add(ring(3.1,1.8,.8,gold));v.add(cyl(1.8,.1,slotM));L(v,158.6,22.2,Z+.7);P('avout',v,{zoom:6});
  L(txt('COMPONENT\nOUT',1.3,{align:'right'}),138.4,23.4,Z+.6);L(txt('A/V OUT',1.3,{align:'left'}),164.4,24.8,Z+.6);
  const rc=rbox(11.6,9.2,1.6,1.4,rub);L(rc,145.4,22.2,Z+.8);k.extra('open',rc,true);P('covers',rc,{zoom:7})}

 /* ---------- LCD monitor on its hinge ---------- */
 {const hb=side([[106.4,27.4],[106.4,59.6],[118,59.6],[118,27.4]],3.4,m1,.5);hb.position.z=34*U;tag(hb);
  const HX=106,pv=k.group(root,HX*U,0,34.6*U);lcdPivot=pv;const PL=fillet([[1,27],[11.6,27],[11.6,16.4],[92,16.4],[95,30],[95,56],[92,69.8],[11.6,69.8],[11.6,60],[1,60]],4.4);
  const b=side(PL,3,m1,.7);b.position.z=.3*U;pv.add(b);const f=side(fillet([[13,17.4],[91.4,17.4],[94,30],[94,56],[91.4,68.8],[13,68.8]],6),.6,m1,.5);f.position.z=3.6*U;pv.add(f);
  const bk=k.face(pv,'right',0,0,-.2*U);put(bk,rbox(67,38,.4,1.4,k.mat('#08090a',{roughness:.2})),-43.4,45,0);const sc=k.screen(59.8*U,33.6*U,960,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));put(bk,sc,-43.4,45,.5);P('lcd',sc,{zoom:9,n:[0,0,1]});
  const wh=k.mat('#e9ecec',{roughness:.35}),key=(id,x,y,g)=>{put(bk,ring(3.3,2.75,.35,m3),-x,y,0);put(bk,g,-x,y,0);P(id,g,{press:1,zoom:5.5,n:[0,0,1]})};key('menu',84.4,56.2,(()=>{const g=new T.Group;g.add(cyl(2.6,1.3,wh));return g})());key('recl',84.4,30.4,(()=>{const g=new T.Group;g.add(cyl(2.6,1.3,wh));put(g,cyl(1.4,.2,k.mat('#c3142a')),0,0,1.3);return g})());key('lever',85.4,43.3,(()=>{const g=new T.Group;g.add(cyl(2.9,1,wh));put(g,cyl(2,1.6,wh,{top:1.6}),0,0,1);return g})());
  put(bk,txt('MENU/\nTHUMB',1.25),-84.4,62.2,.1);put(bk,txt('T',1.6),-85,49.4,.1);put(bk,txt('W',1.6),-85,37.4,.1);put(bk,txt('REC',1.4),-84.4,25.8,.1);
  [...'PROGRAM AE'].forEach((c,i)=>{if(c==' ')return;const a=.95-i*.21,t=txt(c,1.1);t.rotation.z=a-PI/2;put(bk,t,-85.4+Math.cos(a)*5.6,43.3+Math.sin(a)*5.6,.1)});
  for(const y of [66,21])put(bk,k.screw(1*U),-89.6,y>50?64.6:21.4,0)}

 /* ---------- grip side ---------- */
 {const G=[[-20,87],[-38,86.6],[-50,83.6],[-57.6,74],[-61,58],[-61.4,30],[-60,14],[-54.6,4.4],[-46,.6],[-20,.3]],rd=(s,x)=>fillet(G.map(([z,y])=>{const Z=z<-20?-20+(z+20)*s:z,Y=43+(y-43)*(z<-20?1-(1-s)*.35:1);return [Z,Y]}),7).map(([z,y])=>[typeof x=='function'?x(y,z):x,y,z]);
  tag(skin([rd(.755,85.4),rd(.775,86.4),rd(.885,108),rd(.965,128),rd(1,146),rd(1.0,166),rd(.98,(y,z)=>Math.min(190,rr(y)-14)),rd(.9,(y,z)=>rr(y)-7+(z+20)*.12),rd(.8,(y,z)=>rr(y)-3+(z+20)*.12),rd(.66,(y,z)=>rr(y)-1+(z+20)*.12)],m1,3));
  /* front end with the connector covers */
  const BL=fillet([[-30,80],[-42,80],[-48,74],[-50.6,60],[-51,20],[-49,6],[-44,1],[-30,.8]],4);tag(skin([[65.4,.93],[66.6,.985],[90,1.0]].map(([x,s])=>BL.map(([z,y])=>[x,40+(y-40)*s,-30+(z+30)*s])),m2,3));
  const Z=50.8;R(ring(4.4,3.8,.1,m3),79,63,-Z);
  const jk=(id,y,l)=>{const g=new T.Group;g.add(ring(3.4,1.9,.8,l=='REMOTE'?mG:gold));g.add(cyl(1.9,.1,slotM));R(g,79,y,-Z);P(id,g,{zoom:6})};R(rbox(15,14,.3,2,m3),79,41,-Z+.1);R(rbox(15,12,.3,2,m3),79,26.4,-Z+.1);jk('remote',41,'REMOTE');jk('phones',26.4,'P');
  const c1=new T.Group;c1.add(rbox(17,13.6,1.7,1.4,rub,.6));put(c1,txt('REMOTE',2,{color:'#8b9093'}),0,0,1.8);R(c1,79,41,-Z);k.extra('open',c1,true);P('covers',c1,{zoom:7});const c2=new T.Group;c2.add(rbox(17,12,1.7,1.4,rub,.6));put(c2,txt('∩',3,{color:'#8b9093'}),1.4,0,1.8);put(c2,rbox(2.6,6,.5,1.2,m3),-6,0,1.7);R(c2,79,26.4,-Z);k.extra('open',c2,true);P('covers',c2,{zoom:7});
  /* zoom lever and REC/6 */
  const t=k.group(root,145*U,86.2*U,-39.6*U);t.rotation.z=-.045;const tf=k.face(t,'top'),Q=(o,x,z,y=0)=>put(tf,o,x-145,-(z+39.6),y);Q(rbox(54,15,1.4,3,m2),146,-39.6,-.3);
  const zl=new T.Group;zl.add(rbox(33,12.6,1.2,2.6,m3));const rk=stack([[-14.4,-5],[-14.4,5],[14.4,5],[14.4,-5]],[[x=>1,1],[x=>2.4+Math.abs(x)*.17,1],[x=>3+Math.abs(x)*.17,.92]],btnM,0);rk.rotation.x=PI/2;zl.add(rk);put(zl,txt('T',2.6),-7,0,4.3);put(zl,txt('W',2.6),7,0,4.3);Q(zl,138.6,-39.6,.9);P('zoom',zl,{zoom:7});
  Q(ring(6.6,5.6,.5,m3),165.4,-39.6,.8);const r6=new T.Group;r6.add(cyl(3.9,3,btnM));put(r6,cyl(3,.3,sm),0,0,3);Q(r6,165.4,-39.6,.8);P('rec6',r6,{press:1,zoom:6.5});{const q=txt('REC/6',1.7);q.rotation.z=PI/2;Q(q,176.4,-39.6,.4)}
  /* power dial */
  R(cyl(9.6,1.4,m2),181.6,61.4,-58.2);const d=new T.Group;d.add(cyl(8.2,5.2,k.mat('#8f959a',{metalness:.7,roughness:.38}),{top:7.7}));for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.7,.5,4.4,met);b.position.set(Math.cos(a)*8*U,Math.sin(a)*8*U,2.4*U);b.rotation.z=a;d.add(b)}{const q=rbox(4,.9,.4,.3,slotM,0);q.rotation.z=.35;put(d,q,4.6,1.4,5.2)}put(d,rbox(2.4,2.4,3,.6,k.mat('#2f7fd6')),-8.6,4.6,0);R(d,181.6,61.4,-59.4);P('power',d,{turn:1,zoom:7});
  const tl=(s,x,y)=>R(txt(s,1.7,{align:'left'}),x,y,-61.5);tl('CAM/MEDIA',169.4,70);tl('• STANDBY/ON',168.4,64.6);tl('• OFF',169,59.4);
  /* belt with pad */
  const g=new T.Group;root.add(g);const pad=[[90,18,36,-60.6],[93,12.6,39.4,-62.6],[104,8,42.4,-65.4],[126,5.6,45.4,-67.4],[148,6.6,47.6,-68],[163,13,49,-67.4],[172,24,50,-66],[178,34,50,-64.4],[180,39,47.6,-63]],mk=(f,h)=>pad.map(([x,b,q,z])=>oval(x,h,(q-b)/2-f,(q+b)/2,z,4,40));g.add(skin(mk(0,2.4),DK('#0b0c0d',.8),3));g.add(skin(mk(3,3).slice(1,8),DK('#121317',.4,.8),3));
  const st=[];for(const s of [0,1])for(let i=1;i<pad.length-2;i++)for(let j=0;j<6;j++){const f=j/6,a=pad[i],b=pad[i+1],v=n=>a[n]+(b[n]-a[n])*f;st.push([1.3,.3,.4,new T.Matrix4().makeTranslation(v(0)*U,(s?v(2)-1.7:v(1)+1.7)*U,(v(3)-2.5)*U)])}g.add(many(st,k.mat('#5b5f62')));
  g.add(strap([[176,42,-65],[184,39.4,-65],[190.6,37.6,-61],[190,37.4,-55]],[[.1,1],[.3,1],[.9,.5],[1,.1]],15));g.add(strap([[95,15,-62],[86,12.6,-61],[76.4,10.6,-57.6]],[[-.1,1],[-.2,1],[-.3,1]],12.6));
  const bk=new T.Group,fr=k.frame(9*U,19*U,2.2*U,1.8*U,2.4*U,mG);bk.add(fr);put(root,bk,72.4,11,-52.4);bk.rotation.y=PI/2+.5;P('strap',g,{n:[0,0,-1],zoom:12,at:[134*U,26*U,-68*U]});P('beltmount',bk,{zoom:8,n:[-.6,0,-1]});
  /* plug of the audio unit in the AUDIO IN terminal */
  {const q=new T.Group;root.add(q);const jack=new T.Group;jack.add(ring(3.4,1.9,.8,gold));jack.add(cyl(1.9,.1,slotM));R(jack,79,63,-Z);const pl=skin([oval(0,5.4,3,0,0,2.4,28),oval(0,6.4,4.4,0,0,2.4,28),oval(0,7.2,5.6,0,0,2.4,28),oval(0,6,5,0,0,2.4,28),oval(0,4.8,4.4,0,0,2.2,28),oval(0,4,4,0,0,2,28)].map((r,i)=>r.map(([_,a,b])=>[79+b,[48.6,49.6,55,64,71,72][i],-55.4+a])),rub,3);q.add(pl);for(let i=0;i<4;i++){const r=cyl(4.4-i*.25,1.8,rub);r.rotation.x=-PI/2;put(q,r,79,72+i*2.4,-55.4)}
   q.add(tube([[79,80,-55.4],[79,95,-55.4],[79,106,-56],[79,118,-58.6],[79,128,-56],[79,134,-46],[79,135,-34],[79,135,-29]],2.1,rub));k.extra('handle',q);P('audioin',q,{n:[-.5,0,-1],zoom:9,at:[79*U,60*U,-58*U]})}}

 /* ---------- rear ---------- */
 {const S=(id,y,l,o)=>{const x=rr(y);const f=k.group(root,x*U,y*U,29.4*U);f.rotation.y=PI/2;f.add(rbox(7,6,.4,1.4,m3));const g=new T.Group;g.add(rbox(5.4,4.2,1.7,1.2,btnM));put(f,g,0,0,.2);P(id,g,{press:1,zoom:6});put(f,txt(l,1.35),0,5,.5)};S('ois',62,'OIS');S('shutter',52,'SHUTTER');S('ae',42.4,'AE±');
  {const f=k.group(root,rr(29.5)*U,29.6*U,28.6*U);f.rotation.y=PI/2;f.add(rbox(4.6,13,.4,1.4,slotM));const g=new T.Group,w=cyl(5.6,3,rub);w.rotation.y=PI/2;put(g,w,-1.5,0,-2.6);const o=around(30,0,5.7,3,.6,.7,mG);put(g,o,0,0,-2.6);put(f,g,0,0,0);P('adj',g,{turn:1,zoom:6});const t=txt('ADJ./VOL.',1.3);t.rotation.z=PI/2;put(f,t,-3.6,0,.5);const u=txt('◂ PUSH ▸',1.1);u.rotation.z=PI/2;put(f,u,3.4,0,.5)}
  /* battery bay */
  B(rbox(57,33,.6,1.4,m3),202.6,30.4,-5);const bay=new T.Group;bay.add(rbox(54,30.6,.5,1,'#0b0c0e'));for(const q of [-9,9])put(bay,box(3,1,1,mG),-24,q,.4);put(bay,rbox(4,11,1,.5,mG),-23,-2,.4);for(let i=0;i<3;i++)put(bay,box(.8,5,.9,gold),-22.8,-5.2+i*3.2,.8);B(bay,203,30.4,-5);P('batterm',bay,{zoom:9});
  const b=new T.Group;b.add(rbox(53.2,30.6,25,4,blu,1.4));put(b,rbox(40,9,.2,1,DK('#464e60',.55),0),4,-3,25);{const a=k.plate([[-2,-1.6],[-2,1.6],[1.6,0]].map(p=>p.map(v=>v*U)),.15*U,'#22262f',.01);a.rotation.z=PI;put(b,a,-20,-2,25.1)}B(b,203.8,30.4,-5);k.extra('battery',b);P('battery',b,{zoom:10});
  B(rbox(9,7,.4,1.8,m3),196.2,53.6,-28.6);const r=rbox(6.8,5,2.2,1.4,btnM);B(r,196.6,53.6,-28.6);P('battrel',r,{press:1,zoom:7,n:[.9,-.45,1]});
  B(rbox(20,42,1.4,5,m1),196,66,-29.4);{const f=(id,y,z,l,on)=>{const g=cyl(.95,.5,k.mat(on?'#e02418':'#3a1614',on?{emissive:'#d01a10',emissiveIntensity:1}:{}));B(g,197.5,y,z);P(id,g,{zoom:6,n:[1,.1,.75]});B(txt(l,1.3,{align:'right'}),197.6,y,z+2)};B(rbox(18,15,.2,3,m2),197.3,73,-31.6);f('access',77.4,-36.6,'ACCESS');f('camled',72.8,-34.6,'CAM',1);f('medialed',68,-32.4,'MEDIA')}
  /* record button at the thumb */
  {const x=rr(57)-1.3-3.7,f=k.group(root,(x+.6)*U,57*U,-49.6*U);f.rotation.set(0,PI/2+.28,0);const g=new T.Group;f.add(rbox(9.6,16,1.6,4.6,m3));g.add(rbox(6.4,12.4,3.6,3,btnM));put(g,rbox(1,6,.3,.45,k.mat('#b80d18',{emissive:'#a00810'}),0),0,0,3.6);put(f,g,0,0,.4);P('rec',g,{press:1,zoom:7,n:[.4,0,1]});put(f,txt('REC',1.7),0,-10.6,1.4)
   ;for(let i=0;i<7;i++)for(let j=0;j<2+(i%2);j++){const y=13+i*4.6,z=-46-j*4+(i%2)*2,o=new T.Mesh(new T.SphereGeometry(1*U,10,8),m2);put(root,o,rr(y)-1+(z+20)*.12-.7,y,z)}}
  /* HDMI, USB and DC with covers */
  B(rbox(60,11,.4,1.4,m3),201.8,8.4,-6.6);{const g=new T.Group;g.add(k.plate([[-7.3,1.9],[-7.3,-1.1],[-5.4,-2.6],[5.4,-2.6],[7.3,-1.1],[7.3,1.9]].map(p=>p.map(v=>v*U)),1*U,met,.1*U));put(g,k.plate([[-6.5,1.3],[-6.5,-.8],[-5,-2],[5,-2],[6.5,-.8],[6.5,1.3]].map(p=>p.map(v=>v*U)),.2*U,slotM,.02*U),0,0,1);put(g,box(10,.8,.4,gold),0,.1,1.2);B(g,202.2,8.4,8);P('hdmi',g,{zoom:6.5})}
  {const g=new T.Group;g.add(k.plate([[-3.6,1.6],[-3.6,-.4],[-2.6,-1.6],[2.6,-1.6],[3.6,-.4],[3.6,1.6]].map(p=>p.map(v=>v*U)),1*U,met,.1*U));put(g,box(5.4,1.6,.2,slotM),0,.1,1);put(g,box(4,.6,.4,m3),0,.3,1.1);B(g,202.2,8.4,-13);P('usb',g,{zoom:6})}
  {const g=new T.Group;g.add(ring(4,2.8,.8,mG));g.add(cyl(2.8,.2,'#000000'));put(g,cyl(.7,1.4,met),0,0,.2);B(g,202.2,8.4,-28);P('dc',g,{zoom:6})}
  for(const [z,w,t] of [[.6,43,'HDMI            ⋔'],[-28.2,13.4,'DC']]){const c=new T.Group;c.add(rbox(w,10,1.6,1.4,rub,.6));if(t=='DC')put(c,txt('DC',2,{color:'#8b9093'}),0,0,1.7);else{put(c,txt('HDMI',2,{color:'#8b9093'}),-7,0,1.7);put(c,txt('USB',2,{color:'#8b9093'}),13.6,0,1.7)}B(c,202.4,8.4,z);k.extra('open',c,true);P('covers',c,{zoom:7})}}

 /* ---------- viewfinder ---------- */
 {const V=71.6,v=new T.Group;root.add(v);const at=o=>{o.parent.remove(o);v.add(o);return o};
  v.add(skin([oval(150,14,6,85,-1,4,64),oval(168,16,8.4,83.4,-1,4,64),oval(178,18.6,11.6,81.4,-1,3.4,64),oval(188,21,18.4,76,-.6,3,64),oval(203,23,22.8,V,0,2.4,64),oval(214.4,23.2,23,V,0,2,64),oval(216.2,23.2,23,V,0,2,64)],m1,3));
  at(lathe([[216,22],[216.4,24],[227.6,24],[228,23.4],[234.2,23.4],[234.6,22.6]],m2,V));const o=around(80,222,24.1,10.8,.9,.8,mG);o.position.y=V*U;v.add(o);const bel=[];for(let i=0;i<4;i++)bel.push([234.6+i*1.9,21.4],[235.5+i*1.9,23]);at(lathe([...bel,[242,21.4],[242,19]],rub,V));P('vf',v,{n:[0,0,1],zoom:10,at:[206*U,V*U,23*U]});
  const lv=new T.Group;lv.add(rbox(8,7,2,1.4,mG));for(const q of [-2,0,2])put(lv,box(.5,6,.4,m3),q,0,2);UN(lv,222,V-24.2,0);P('diopter',lv,{zoom:7,n:[.2,1,1]});
  const n=96,R0=t=>{const c=Math.cos(t),s=Math.sin(t),z=c>0?30.4*c:41*c,x=z>10?248.8+(z-10)*.09:248.8+((10-z)/51)**1.9*22.4;return [x,V+31*Math.sign(s)*Math.abs(s)**.96,z]},b0=t=>[241.6,V+22.4*Math.sin(t),22.4*Math.cos(t)],E=[];
  for(const f of [0,.2,.45,.7,.9,1])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=R0(t),b=b0(t),w=f**.8;return [b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*w,b[2]+(p[2]-b[2])*w]}));
  for(const f of [.97,.6,.2,0])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=R0(t),c=[243,V+19*Math.sin(t),19*Math.cos(t)];return [c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f**.85,c[2]+(p[2]-c[2])*f**.85]}));
  const e=skin(E,rub,0);root.add(e);P('eyecup',e,{n:[.4,0,1],zoom:12,at:[246*U,V*U,28*U]});
  B(cyl(20,.4,m3),242,V,0);B(ring(12.6,11,1,m2),242.3,V,0);const s=k.screen(15*U,8.44*U,512,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));B(s,242.9,V,0)}

 /* ---------- handle and audio unit ---------- */
 {const H=k.group(root);((root)=>{const fc=n=>k.face(root,n,0,0,0),FL=fc('left'),FT=fc('top'),FF=fc('front'),L=(o,x,y,z)=>put(FL,o,x,y,z),TP=(o,x,y,z)=>put(FT,o,x,-z,y),FN=(o,x,y,z)=>put(FF,o,z,y,-x),tag=o=>{root.add(o);return o};
  const out=[[60,152.4],[100,152.6],[172,152.6],[186,150.8],[194.6,146.4],[199,140.6],[196.6,137.6],[188,138.4],[176,136.4],[163,133.6],[156,136.2],[144,136.2],[139,131],[139.4,125],[145,104],[149,97],[154,94],[156.4,89],[100,87.6],[92,88.4],[85,92.6],[77,104],[70,114],[60,117]],
   hole=[[90,137.4],[86.6,134],[86.4,121],[98,100.4],[102,97.6],[130.6,97.6],[134.4,101.6],[133.8,107],[127.6,129],[122,135.6],[114,137]];
  const sh=poly(fillet(out,3));sh.holes.push(poly(fillet(hole,3)));const g=new T.ExtrudeGeometry(sh,{depth:22*U,bevelEnabled:true,bevelThickness:2.2*U,bevelSize:1.6*U,bevelOffset:-1.6*U,bevelSegments:4,curveSegments:8});g.translate(0,0,-11*U);
  {const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/U,y=p.getY(i)/U;let f=1-.12*Math.max(0,Math.min(1,(x-150)/45));if(y<134&&y>98)f*=1-.24*Math.min(1,Math.min(134-y,y-98)/8);if(y<97)f*=1+.2*Math.min(1,(97-y)/6);p.setZ(i,p.getZ(i)*f)}g.computeVertexNormals()}
  tag(k.mesh(g,m1));
  {const s=new T.Group;s.add(cyl(9.8,6,met,{top:9.8}));for(let i=0;i<54;i++){const a=i/54*2*PI,b=box(.5,.6,5.4,k.mat('#6d7376',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*9.8*U,Math.sin(a)*9.8*U,3*U);b.rotation.z=a;s.add(b)}put(s,box(16,1.6,.3,slotM),0,0,5.85);TP(s,109.6,98,0);P('hscrew',s,{turn:1,zoom:7,n:[0,.5,1]})}
  {const s=new T.Group;s.add(ring(6,4,.7,mG));s.add(cyl(4,.2,slotM));put(s,ring(4.4,3.4,.4,met),0,0,.4);TP(s,88.9,152.4,0);P('acc',s,{zoom:7});for(const x of [111.7,190]){const q=k.screw(2*U);TP(q,x,x>150?149.2:152.5,0);if(x>150)q.rotation.y=.3}}
  /* shoe */
  tag(stack([[14,-13],[14,13],[52,13],[56,10],[56,-10],[52,-13]],[[150,1],[152.8,.98]],m1,34));{const s=new T.Group;s.add(rbox(32,21,.5,.8,m3));for(const q of [-1,1]){put(s,box(30,1.2,2.2,mG),1,q*10,.5);put(s,box(30,3.6,.8,mG),1,q*8.9,2.2)}for(const q of [-3.4,3.4])put(s,k.screw(1.9*U),-10.6,q,.5);put(s,rbox(1.4,20,1,.4,mG),16.6,0,.5);for(let i=0;i<9;i++)put(s,box(5,.5,.5,m1),-17.6,-4.8+i*1.2,.2);TP(s,34,152.7,0);P('shoe',s,{zoom:8})}
  /* audio unit */
  const fr=(z)=>5.6+(z*z)/170,AU=fillet([[-19.8,148],[-19.8,115.4],[-12,112.2],[12,112.2],[18.4,115],[22.6,121],[22.6,142.6],[18,148.4],[8,150.6],[-10,150.6]],3);
  tag(flat([AU.map(([z,y])=>[fr(z)+1.4,131+(y-131)*.94,z*.96]),AU.map(([z,y])=>[fr(z)+3.4,y,z]),sect(70,AU),sect(84,AU,(x,y,z)=>[84,131+(y-131)*.98,z])],m1));
  {const l=new T.Group;l.add(rbox(10,3.6,.8,1.8,m3));put(l,rbox(8.4,2.2,.6,1.1,k.mat('#c4cbce',{roughness:.3}),0),0,0,.6);FN(l,6.6,122.4,0);P('tally',l,{zoom:7})}
  const Z=22.7;L(rbox(76,36,.5,7,m2),44.4,131.6,Z-.3);L(rbox(39,26,.4,4,m3),31.6,131.4,Z+.2);L(rbox(35.4,22.4,.2,3,m2),31.6,131.4,Z+.55);
  const sw=(id,x,y,n,at,h)=>{L(h?rbox(8.4,4.4,.25,2.1,slotM,0):rbox(3.6,9,.25,1.7,slotM,0),x,y,Z+.7);const g=new T.Group;g.add(cyl(1.6,1.6,mG));put(g,h?box(.35,2.4,.15,W):box(2.4,.35,.15,W),0,0,1.6);L(g,h?x+at:x,h?y:y+at,Z+.8);P(id,g,{zoom:5})};
  sw('ch2in',19.6,130.4,2,2.4);sw('input1',31,130.4,3,2.6);sw('input2',42.6,130.4,3,2.6);sw('ch1auto',60,139.8,0,1.8,1);sw('ch2auto',60,124,0,1.8,1);
  const tx=(s,x,y,h=1.3,o)=>L(txt(s,h,o),x,y,Z+.85);tx('CH-2 INPUT',20.6,138.4,1.35);tx('AUDIO INPUT',37,138.4,1.35);tx('INPUT1',25.4,132.8,1.05);tx('INPUT2',25.4,127.6,1.05);tx('LINE\nMIC\nMIC+48V',36.9,130.4,1);tx('INPUT1',31,123.4,1.25);tx('INPUT2',42.6,123.4,1.25);tx('AUTO MANUAL',60,144.8,1.25);tx('AUDIO\nSELECT',60,131.9,1.25);tx('AUTO MANUAL',60,118.8,1.25);
  for(const [id,y,l] of [['ch1knob',140,'CH-1'],['ch2knob',123.6,'CH-2']]){const g=new T.Group;L(ring(7.4,6.4,.5,m3),75.8,y,Z+.1);g.add(cyl(6.2,2.6,rub));for(let i=0;i<34;i++){const a=i/34*2*PI,b=box(.5,.6,2.6,mG);b.position.set(Math.cos(a)*6.2*U,Math.sin(a)*6.2*U,1.3*U);b.rotation.z=a;g.add(b)}put(g,cyl(4.4,3.1,btnM),0,0,0);put(g,txt(l,1.6),0,0,3.2);L(g,75.8,y,Z-.4);P(id,g,{turn:1,zoom:5.5})}
  /* inputs, tilted down on the grip side */
  tag(flat([sect(14,[[-10,146],[-21,146],[-44,131.6],[-30,105.4],[-19,110],[-10,114]]),sect(15.4,[[-10,147],[-21,147],[-45,132],[-30.4,104.4],[-19,109],[-10,113]]),sect(68,[[-10,147],[-21,147],[-45,132],[-30.4,104.4],[-19,109],[-10,113]]),sect(69.4,[[-10,146],[-21,146],[-44,131.6],[-30,105.4],[-19,110],[-10,114]])],m1));
  {const q=k.group(root,42*U,118.2*U,-37.8*U);q.rotation.set(Math.atan2(14.6,27.6),PI,0,'YXZ');const X=(o,x,y,z=0)=>put(q,o,-(x-42),y,z);X(rbox(50,27,.4,3,m2),42,0,-.2);
   for(const [id,x,n] of [['xlr1',31,'INPUT1'],['xlr2',56,'INPUT2']]){const g=new T.Group;g.add(k.xlr(3,{r:11*U,a:PI*1.5,m:m2}));put(g,rbox(7,4,2,1,met),0,10,.5);X(g,x,1,.2);P(id,g,{zoom:7});X(txt(n,1.6),x,-12,.4)}
   /* cable plug of the microphone in INPUT2 */
   const pg=new T.Group;put(pg,cyl(9.2,26,DK('#1b1d20',.35,.9),{top:8.4}),0,0,1);put(pg,cyl(8.4,24,rub,{top:5.4}),0,0,27);put(pg,cyl(4.6,16,rub,{top:4}),0,0,51);X(pg,56,1,.4);k.extra('mic',pg);P('mic',pg,{zoom:9})}
  /* clamp for the cable */
  {const h=new T.Group;root.add(h);const o=skin([[-20,136],[-25,136],[-27.4,133],[-26.6,129.4],[-24,128.6]].map(([z,y])=>[[86.6,y,z],[92,y,z],[92,y-1,z-.4],[86.6,y-1,z-.4]]),mG,3);h.add(o);const a=box(9,2,6,mG);put(h,a,87,136,-18);P('clamp',h,{n:[.4,0,-1],zoom:7,at:[89*U,132*U,-26*U]})}
  /* end of the plug: 67 mm along its axis */
  const PA=Math.atan2(14.6,27.6),PE=[56,118.2+Math.cos(PA)*1-Math.sin(PA)*66,-37.8-Math.sin(PA)*1-Math.cos(PA)*66];
  /* microphone holder */
  {const Y=157,ZM=-62,h=new T.Group;root.add(h);const S=[[-82,166],[-73,176.6],[-50,176.6],[-46,168.4],[-30,166],[-29.6,154],[-46,151],[-50,138.6],[-73,138.6],[-82,148]];h.add(flat([sect(27.6,S,(x,y,z)=>[x,Y+(y-Y)*.96,z]),sect(28.8,S),sect(59.4,S),sect(60.6,S,(x,y,z)=>[x,Y+(y-Y)*.96,z])],m1));h.add(flat([sect(31,[[-30,157],[-44,153],[-44,132],[-19,146],[-19,152]]),sect(57,[[-30,157],[-44,153],[-44,132],[-19,146],[-19,152]])],m1));
   put(h,box(31,.5,17,slotM),44,158.6,-38);for(const x of [27,60.8]){const r=ring(15.6,11,.6,m3);r.rotation.y=PI/2;put(h,r,x-.3,Y,ZM)}P('micholder',h,{n:[0,.3,-1],zoom:10,at:[44*U,Y*U,-82*U]});
   const n=new T.Group;n.add(cyl(6,4,mG));put(n,cyl(6.4,10,met),0,0,3.6);for(let i=0;i<34;i++){const a=i/34*2*PI,b=box(.5,.5,8.6,k.mat('#70767a',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*6.4*U,Math.sin(a)*6.4*U,8.6*U);n.add(b)}TP(n,44,167.2,-41.2);P('micknob',n,{turn:1,zoom:7});
   /* microphone with windscreen */
   const m=new T.Group;root.add(m);const lt=(pr,mt)=>{const o=lathe(pr,mt,Y,ZM);o.parent.remove(o);m.add(o);return o},foam=k.mat('#0c0c0d',{roughness:1,envMapIntensity:.25,metalness:0});lt([[-93.6,0],[-93.6,14.6],[-92.6,17.6],[-90,19.4],[17,24],[21,22.6],[23,19],[23.2,11]],foam);lt([[20,10.6],[72,10.6],[72.4,12.6],[78,12.6],[78.4,10.4],[90,6.6],[90,0]],m2);for(let i=0;i<4;i++)lt([[91+i*2.4,3],[91+i*2.4,5.2-i*.4],[92.4+i*2.4,5.2-i*.4],[92.4+i*2.4,3]],rub);
   k.extra('mic',m);P('mic',m,{n:[0,.2,1],zoom:14,at:[-40*U,Y*U,-40*U]});
   const c=new T.Group;root.add(c);c.add(tube([[92,157,-62],[100,155,-61],[105.6,148,-55],[104,132,-43],[98,116,-32],[88,105,-24],[74,101,-21],[56,100.4,-22],[38,101,-26],[26,97,-38],[21.6,86,-60],[21,74,-84],[21.6,62,-104],[25,56.6,-114],[33,60,-122],[43,71,-126.4],[51,80,-124],[55.4,PE[1]-3.2,PE[2]-7],[56,PE[1],PE[2]]],2.7,rub));k.extra('mic',c);P('miccable',c,{n:[0,0,-1],zoom:15,at:[60*U,100*U,-60*U]})}
  })(H);k.extra('handle',H)}

 /* ---------- underside ---------- */
 {UN(rbox(100,50,.4,3,m2),128,.6,3);const g=new T.Group;g.add(rbox(28,17,.8,1.4,m3));for(let i=0;i<14;i++)put(g,box(26,.4,.3,mG),0,-7.4+i*1.14,.75);for(const [x,r] of [[-7,5],[6,6]]){put(g,cyl(r,.7,m2),x,0,.8);put(g,ring(3.6,2.7,.5,met),x,0,1.4);put(g,cyl(2.7,.2,slotM),x,0,1.4)}UN(g,96,1,0);P('tripod',g,{zoom:9});for(const [x,z] of [[80,22],[80,8],[112,8],[112,-22],[88,-22]])UN(k.screw(1.3*U),x,.6,z)}
}
