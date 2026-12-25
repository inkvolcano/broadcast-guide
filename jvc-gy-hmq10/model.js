/* 3D model of the JVC GY-HMQ10.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front edge of the hood (0) to the eyecup (271), the microphone
   reaches further forward, y up from the base (0) to the knob of the microphone holder (198), z from the lens axis, positive on the LCD side.
   Measured from the views on page 71 of the manual. Small parts follow the drawings on pages 13 to 17, 22 and 29,
   colours the maker's press photos. */
const U=1/25,OX=115,OY=88,CY=67;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),m1=DK('#1d1f22',.55),m2=DK('#0a0b0c',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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

const sil=DK('#5d6266',.42,.75),blu=DK('#4a5058',.5,.6);
 const lab=(s,h,o)=>txt(s,h,o);
 const strap=(a,b,h,m)=>skin(a.map((p,i)=>oval(0,.9,h/2,0,0,8,16).map(([_,y,z])=>[p[0]+z*.6*b[i][0],p[1]+y,p[2]+z*.9*b[i][1]])),m||k.mat('#17181a',{roughness:1,envMapIntensity:.5,metalness:0}),3);
 const tube=(pts,r,m)=>k.cable(pts.map(p=>p.map(v=>v*U)),r*U,m);


 const wire=(w,h,t,m)=>k.frame(w*U,h*U,t*U,.8*U,t*U,m);
 const at3=(x,y,z,ry=0,rx=0)=>{const g=k.group(root,x*U,y*U,z*U);g.rotation.set(rx,ry,0,'YXZ');return g};

 /* ---------- hood, lens cover, lens ---------- */
 {const g=new T.Group;root.add(g);const n=96,O=(x,a,b,e=3.1)=>oval(x,a,b,CY,0,e,n);
  g.add(skin([O(0,51.2,39.6),O(1,51.2,39.6),O(23,49.6,38.3),O(26,47.4,38),O(30.4,38,37.4),O(31.4,36.4,36.6,2.3)],m2,0,[1]));
  const inn=[O(0,51.2,39.6),O(.7,49,38),O(6,48,37)];for(let i=0;i<11;i++){const f=i/11,q=(i+.8)/11,e=3.1-f*1.1;inn.push(O(6.4+f*17,47.8-f*11.4,36.8-f*1.2,e),O(6.4+f*17,47.8-q*11.4,36.8-q*1.2,e))}inn.push(O(24,36.2,35.4,2));
  g.add(skin(inn,m3,0,inn.map((_,i)=>i).filter(i=>i>2)));
  const sh=new T.Shape;sh.absarc(0,0,36.2*U,0,2*PI);const h=new T.Path,w=24.4,hh=14.4;h.moveTo(-w*U,-hh*U);h.lineTo(-w*U,hh*U);h.lineTo(w*U,hh*U);h.lineTo(w*U,-hh*U);h.lineTo(-w*U,-hh*U);sh.holes.push(h);FN(k.mesh(new T.ExtrudeGeometry(sh,{depth:1*U,bevelEnabled:false,curveSegments:48}),m2),23.6,CY,0);
  FN(k.frame(57*U,36*U,1.2*U,4.4*U,3*U,m3),22.8,CY,0);for(const r of [35,33.4])FN(ring(r+.4,r,.3,m3),22.5,CY,0);
  for(const [a,b,c,d] of [[52,1,0,14.9],[52,1,0,-14.9],[1,29,25,0],[1,29,-25,0]])FN(box(a,b,17,m3),41,CY+d,c);
  FN(txt('f=6.7mm–67mm 1:2.8',2.5),22.1,CY-23.6,0);
  k.extra('hood',g);P('hood',g,{n:[-.6,0,.8],zoom:14,at:[14*U,(CY+30)*U,51*U],el:.2});
  lathe([[25,20.6],[25,24.6],[32,25],[32,36]],m3);
  const gl=new T.Mesh(new T.SphereGeometry(26*U,48,24,0,2*PI,0,.86),new T.MeshStandardMaterial({color:'#05060a',metalness:.6,roughness:.06,envMapIntensity:.9}));gl.rotation.z=PI/2;put(root,gl,30+26,CY,0);P('lens',gl,{n:[-1,0,0],zoom:11,at:[30*U,CY*U,0]});
  const cap=new T.Group;for(const s of [-1,1])put(cap,box(48.6,14.3,.8,m2),0,s*7.2,0);FN(cap,26,CY,0);k.extra('cover',cap);P('cover',cap,{n:[0,0,1],zoom:11});
  const s=new T.Group,f=at3(29.6,66.8,42.4,1.0);f.add(rbox(6.4,20.6,.8,1.4,m3));s.add(rbox(4.6,12,1.9,1,mG));for(const d of [-3,-1.5,0,1.5,3])put(s,box(3.8,.4,.4,m3),0,d,1.9);put(f,s,0,0,.6);P('coversw',s,{zoom:8})}
 lathe([[31,34],[31.6,36],[34.4,36],[34.8,34.6],[45,34.6],[45.4,35.6],[46.4,34]],m2);
 {const g=new T.Group;root.add(g);const o=around(40,40,35.3,7.8,1.5,1.2,rub);o.position.y=CY*U;g.add(o);for(const x of [35,45]){const r=ring(35.9,34,.6,rub);r.rotation.y=PI/2;put(g,r,x-.3,CY,0)}P('manring',g,{n:[0,0,1],at:[40*U,CY*U,36*U],zoom:9})}

 /* ---------- barrel ---------- */
 lathe([[46,33],[46.4,34],[62,34.2]],m2);
 {const S=fillet([[-20,18],[34,18],[37.6,22],[37.6,92.6],[31,97.4],[17,100.6],[-17,100.6],[-31,96],[-37,84],[-37,30]],3.4);tag(flat([sect(61.4,S,(x,y,z)=>[x,CY+(y-CY)*.985,z*.985]),sect(62.4,S),sect(105,S)],m1));
  tag(side([[62,93.4],[62,97.6],[92,98.6],[92,93.4]],3,m2,.6)).position.z=30.6*U}
 /* built-in microphone on top of the barrel */
 {const c=document.createElement('canvas');c.width=192;c.height=256;const g=c.getContext('2d');g.fillStyle='#191b1d';g.fillRect(0,0,192,256);g.fillStyle='#030303';for(let y=0;y<24;y++)for(let x=0;x<17;x++){g.beginPath();g.arc(6+x*11+(y%2)*5.5,6+y*10.6,3.4,0,7);g.fill()}const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const f=new T.Group;f.add(rbox(18.6,26,3,3,m2));put(f,rbox(15.6,22,.3,2,m3),0,0,3);const pl=new T.Mesh(new T.PlaneGeometry(14*U,20*U),new T.MeshStandardMaterial({map:tx,roughness:.7}));put(f,pl,0,0,3.4);TP(f,66.6,99.8,0);P('intmic',f,{zoom:10,n:[-.5,-1,1]})}
 /* switches on the LCD side */
 {const Z=37.6;
  for(const [id,x,t] of [['fullauto',73.6,'FULL AUTO'],['ae',85,'AE±']]){L(rbox(10.2,5.6,.4,2.7,m3),x,83.6,Z-.1);const g=new T.Group;g.add(rbox(8,3.8,1.6,1.8,btnM));if(id=='ae')put(g,k.mesh(new T.SphereGeometry(.6*U,10,8),btnM),0,0,1.6);L(g,x,83.6,Z);P(id,g,{press:1,zoom:5.5});L(txt(t,1.6),x,87.9,Z+.1)}
  tag(side(fillet([[62,54.4],[95,54.4],[95,80],[62,80]],4),1,m2,.3)).position.z=(Z-.1)*U;tag(flat([sect(50.6,[[33,55],[31,79.4],[24,79.4],[24,55]].map(p=>p)),sect(51.6,[[33.6,54.4],[33.6,80.2],[24,80.2],[24,54.4]]),sect(62.4,[[38.7,54.4],[38.7,80],[24,80],[24,54.4]])],m2));
  {const t=txt('10x',4),q=at3(57,68.6,36.8,-.43);q.add(t);put(q,txt('OPTICAL ZOOM',1),0,-3.6,0)}
  L(rbox(8.2,19.4,.4,2,m3),85,67.4,Z+.9);L(rbox(6.8,16.4,.2,1.4,slotM),85,67.4,Z+1.3);const s=rbox(5.6,12,2,1,mG);for(let i=-3;i<4;i++)put(s,box(5,.4,.4,m3),0,i*1.6,2);L(s,85,68.8,Z+1.4);P('afmf',s,{zoom:6});L(txt('AF –',1.9),77.4,69.6,Z+1);L(txt('MF –',1.9),77.4,65.4,Z+1);
  for(const [id,x,t] of [['set',73.3,'SET'],['shutter',85.2,'SHUTTER']]){L(k.mesh(new T.CylinderGeometry(4.8*U,4.8*U,.4*U,40),m3).rotateX(PI/2),x,45.4,Z+.1);const g=new T.Group;g.add(cyl(3.8,1.9,btnM));if(id=='shutter')put(g,k.mesh(new T.SphereGeometry(.6*U,10,8),btnM),0,0,1.9);L(g,x,46.8,Z);P(id,g,{press:1,zoom:5.5});L(txt(t,1.6),x,52.4,Z+.1)}
  tag(side(fillet([[67.4,28],[69,26],[84,26],[86,28],[88,37],[86.6,38.6],[69,38.6],[67.6,37]],2),.8,m2,.2)).position.z=(Z-.2)*U;
  L(k.frame(10*U,8*U,.5*U,1*U,.3*U,mG),80.6,32.4,Z+.6);
  const tog=(id,x)=>{L(rbox(3.6,7.6,.3,1.7,slotM),x,32.2,Z+.7);const g=new T.Group;g.add(cyl(1.4,3.4,met,{top:1.2}));put(g,k.mesh(new T.SphereGeometry(1.2*U,14,10),met),0,0,3.4);L(g,x,32.2,Z+.7);P(id,g,{zoom:5})};tog('gain',72.2);tog('wb',82.4);
  L(txt('L-\nM-\nH-',1.35,{align:'right'}),66,32.4,Z+.2);L(txt('B-\nA-\nPRST',1.15,{align:'right'}),79.8,32.4,Z+.8);L(txt('GAIN',1.6),72.2,40,Z+.1);L(txt('WHT. BAL',1.6),82.7,40,Z+.1);L(txt('IRIS',1.6),93.8,40,Z+.1);
  L(rbox(8.4,13.2,.4,4,m3),93.6,29,Z-.1);const i=new T.Group;i.add(rbox(4.2,9.4,1.9,2.1,btnM));put(i,rbox(.9,5.8,.3,.4,mG,0),0,0,1.9);L(i,93.6,30.2,Z);P('iris',i,{press:1,zoom:5.5})}
 /* pod with the AWB button and the ADJ. knob */
 {tag(skin([oval(47.2,9.4,9.4,36,23,2.2,40),oval(48.4,10.6,10.6,36,23,2.2,40),oval(56,12.4,11.2,34.6,23.6,2.6,40),oval(63,13.6,11.4,33.4,24.2,3.2,40),oval(66,13.6,11.4,33,24,3.4,40)],m2,3));
  const b=new T.Group;b.add(ring(5.4,4.6,.5,mG));b.add(cyl(4.2,1.6,btnM));put(b,txt('AWB',1.8),0,0,1.65);FN(b,46.9,34.2,24.4);P('awb',b,{press:1,zoom:7,n:[1.3,-.5,.7]});
  L(rbox(8,13.6,.8,1.2,m3),58.6,33.6,36.4);const w=new T.Group,c=cyl(5.4,4.2,rub);c.rotation.y=PI/2;put(w,c,-2.1,0,0);put(w,around(30,0,5.5,4.2,.6,.7,mG),0,0,0);L(w,58.8,34,33.8);P('adj',w,{turn:1,zoom:5.5,at:[0,0,5*U],n:[0,0,1]});L(txt('ADJ.',1.6),58.6,42.4,36.9);
  /* front under the lens: lamp, vent */
  tag(skin([oval(47.6,20,5.6,28,-6,5,40),oval(48.6,21,6.6,28,-6,5,40),oval(66,21,7,27,-6,5,40)],m1,1));const l=new T.Group;l.add(ring(2.6,2.1,.5,mG));l.add(cyl(2,.5,k.mat('#5a1512',{roughness:.25})));FN(l,47.4,27.6,-18);P('tallybody',l,{zoom:6,n:[-.5,-1,.7]})}
 {const X=y=>87-y*.41,S=[[-28,1],[-33,9],[-35.6,20],[-35.6,30],[35,30],[35.6,8],[34.6,1]];tag(flat([S.map(([z,y])=>[X(y),y,z]),S.map(([z,y])=>[110,y,z])],m1));
  tag(flat([[[90,0,-27],[90,0,34],[90,1.4,34.6],[90,1.4,-28]],[[217,0,-27],[217,0,34],[218,1.4,34.6],[218,1.4,-28]]],m1));
  const g=new T.Group;root.add(g);for(const [y,z] of [[19.6,-17.6],[16.6,-28],[13.2,-27],[9.9,-26],[6.6,-25]]){const w=12.2-z,q=new T.Group;q.rotation.set(-.385*0,-PI/2,0);const e=rbox(w,1.7,.5,.8,slotM,0);q.add(e);put(g,q,X(y)-.2,y,(12.2+z)/2)}P('vent',g,{zoom:9,n:[-1,-.2,.2],at:[82*U,12*U,-6*U]})}

 /* ---------- body ---------- */
 {const TOP=[[43,91],[39,92.6],[29,96.4],[15,97.8],[-20,97.8],[-36,97.8]],LOW=[[-36,20],[-33,8],[-29,1],[34,1],[36,6],[42,7],[45,11],[45,36],[43,37.4]];
  const S=(x,f)=>sect(x,[...LOW,...TOP].map(p=>p),f);
  tag(flat([S(101.6,(x,y,z)=>[x+(z>40?3.4:0),y,z>40?z-1.4:z]),S(106),S(204)],m1));
  /* rear: lower block, battery bay, cheek beside the LCD */
  const RX=y=>222+Math.min(y,20)*.12;
  const low=[[-29,1],[-33,8],[-36,20.2],[35.4,20.2],[35.4,1]];tag(flat([low.map(([z,y])=>[204,y,z]),low.map(([z,y])=>[RX(y)-2.4,y,z]),low.map(([z,y])=>[RX(y),2+(y-2)*.95,z*.97])],m1));
  const ck=[[35.4,7],[42,8],[45,12],[45,36],[43.6,37.4],[39.8,65.6],[39.8,20.2],[35.4,20.2]];tag(flat([ck.map(([z,y])=>[203,y,z]),ck.map(([z,y])=>[219+Math.min(y,36)*.17-1.6,y,z]),ck.map(([z,y])=>[219+Math.min(y,36)*.17,22+(y-22)*.96,35+(z-35)*.8])],m1));
  tag(flat([sect(203,[[43,37],[43,91],[38,92],[23,94],[23,65.6],[40,65.6],[40,37]]),sect(226.4,[[43,37],[43,90],[38,91],[23,92.4],[23,65.6],[40,65.6],[40,37]]),sect(228.6,[[41.4,38],[41.4,88],[37,89.4],[24,90.6],[24,67],[39,67],[39,38]])],m1));
  tag(flat([sect(203,[[24,65],[24,96],[-36,97],[-36,65]]),sect(208.6,[[24,65],[24,92],[-34,92],[-36,65]])],m2));
  /* rail for the audio unit and screws */
  tag(stack([[95,-15.4],[95,15.4],[147,15.4],[151,11],[151,-11],[147,-15.4]],[[96,1],[103.6,1],[105,.96]],m2,124));tag(stack([[93,-22],[93,22],[148,22],[154,12],[154,-12],[148,-22]],[[95,1],[100,1],[101,.98]],m1,124));
  /* release button */
  const f=at3(228.7,75.4,33,PI/2);f.add(rbox(9,13,.4,2.6,m3));f.add(rbox(6,9.6,.7,2,m2));const g=rbox(4.2,7.8,2.6,1.8,btnM);put(f,g,0,0,.4);P('battrel',g,{press:1,zoom:7,n:[0,0,1]});const bt=at3(228.7,86,33.4,PI/2);bt.add(txt('BATT',1.8))
  /* battery bay and battery */
  ;B(rbox(74,44,.6,2,m3),204.2,42.5,2);const bay=new T.Group;bay.add(rbox(72,42,.4,1,'#0b0c0e'));B(bay,204.8,42.5,2);P('batterm',bay,{zoom:10});
  const b=new T.Group,bo=side(fillet([[205,20.8],[239,20.8],[239,64.2],[205,64.2]],8),73,m2,1.2);bo.position.z=-34.6*U;b.add(bo);const bf=k.face(b,'rear',0,0,0);for(const y of [60,26.4])put(bf,box(70,.3,.1,m3),-2,y,239.02);{const a=k.plate([[-3,-2],[-3,2],[3,0]].map(p=>p.map(v=>v*U)),.1*U,'#3b4044',.01);put(bf,a,25,43,239)}root.add(b);k.extra('battery',b);P('battery',b,{n:[1,0,.2],zoom:11,at:[239*U,42*U,2*U]})
  /* USB, DC, vent */
  ;const Q=(o,z,y,d=0)=>{const g=k.group(root,(RX(y)+d)*U,y*U,z*U);g.rotation.set(0,PI/2,0);g.add(o);return g};
  Q(rbox(25,16,.3,1.6,m3),22,10.6,-.05);{const g=new T.Group;g.add(ring(3.9,2.8,.8,mG));g.add(cyl(2.8,.2,slotM));put(g,cyl(.7,1.4,met),0,0,.2);Q(g,15,11,.3);P('dc',g,{zoom:6})}{const g=new T.Group;g.add(k.plate([[-3.8,1.7],[-3.8,-.4],[-2.8,-1.7],[2.8,-1.7],[3.8,-.4],[3.8,1.7]].map(p=>p.map(v=>v*U)),1*U,met,.1*U));put(g,box(5.6,1.8,.2,slotM),0,.1,1);put(g,box(4,.6,.4,m3),0,.3,1.1);Q(g,28.4,11,.3);P('usb',g,{zoom:6})}
  {const c=rbox(25.6,17.4,1.4,1.4,rub,.6);put(c,txt('DC',3,{color:'#9a9f9f'}),6,.6,1.5);const u=new T.Group,uw=k.mat('#9a9f9f');u.add(box(8.6,.4,.1,uw));put(u,cyl(1,.12,uw),4.4,0,0);put(u,box(1.1,1.1,.1,uw),-2.4,1.6,0);put(u,cyl(.6,.12,uw),-.4,-1.8,0);{const q=box(3,.35,.1,uw);q.rotation.z=.9;put(u,q,.4,-.9,0);const r=box(3,.35,.1,uw);r.rotation.z=-.9;put(u,r,-1,.9,0)}put(c,u,-6,.6,1.5);Q(c,22,10.6,.2);k.extra('open',c,true);P('covers',c,{zoom:7})}
  const v=new T.Group;root.add(v);for(const [y,z] of [[16,-30.6],[12.6,-29.4],[9.2,-28.4],[5.8,-27.2]]){const g=k.group(v,(RX(y)-.1)*U,y*U,(6.4+z)/2*U);g.rotation.y=PI/2;g.add(rbox(6.4-z,1.7,.5,.8,slotM,0))}P('vent',v,{zoom:9,n:[1,-.2,0],at:[222*U,11*U,-11*U]})}

 /* ---------- door with card slots and HDMI ---------- */
 {const Z=45,w=new T.Group;L(rbox(68.6,30,.4,1.6,slotM),144.2,20.6,Z-.2);const S=new T.Group;for(const [x,y,t,s] of [[128.6,31.6,'A',-1],[128.6,24.7,'C',-1],[158.4,31.6,'B',1],[158.4,24.7,'D',1]]){put(S,k.frame(25.6*U,3.6*U,.8*U,.6*U,.4*U,mG),x-144,y-28,.2);put(S,box(24,2.1,1.4,k.mat('#24488c')),x-144,y-28,.2);put(S,txt(t,2.6),x+s*16.6-144+(s<0?1:-1),y-28,.4)}put(S,txt('SD',1.6),33.2,.6,.4);L(S,144,28,Z);P('slots',S,{zoom:8});
  const hp=[[-6,1.2],[-6,-.9],[-4.8,-2],[4.8,-2],[6,-.9],[6,1.2],[5.2,2],[-5.2,2]];for(const [n,x] of [[1,120.9],[2,136.6],[3,152.4],[4,168]]){const g=new T.Group;g.add(k.plate(hp.map(p=>p.map(v=>v*U)),1*U,met,.1*U));put(g,k.plate(hp.map(p=>p.map(v=>v*.86*U)),.2*U,slotM,.02*U),0,0,1);put(g,box(8,.8,.4,gold),0,.1,1.2);L(g,x,12.8,Z+.1);P('hdmi'+n,g,{zoom:6});L(txt(''+n,2.6),x-7.8,13,Z+.3)}
  const pl=fillet([[107.4,6],[186,6],[183.4,16],[179,18],[179,36],[107.4,36]],2),d=side(pl,2,m1,.4),dg=k.group(root,0,0,(Z-.1)*U);dg.add(d);{const f=k.face(dg,'left',0,0,0);put(f,txt('HDMI',1.7),146,11.6,2.05);put(f,txt('SD\nXC',2),130,28,2.05)}k.extra('door',dg,true);P('slotdoor',dg,{zoom:10,at:[146*U,21*U,2*U],n:[0,0,1]});
  /* open: hanging down and out on its lower edge */
  const op=k.group(root,0,6*U,Z*U);op.rotation.x=1.95;const d2=side(pl.map(([x,y])=>[x,y-6]),2,m1,.4);op.add(d2);k.extra('door',op);P('slotdoor',op,{zoom:10,at:[146*U,15*U,0],n:[0,0,-1]});
  L(rbox(10.8,7,.5,2,m3),188.4,28.6,Z-.1);L(rbox(9,5,.2,1.2,slotM),188.4,28.6,Z+.4);const s=rbox(5,4.4,2,.8,mG);for(let i=-1;i<2;i++)put(s,box(.5,3.8,.4,m3),i*1.4,0,2);L(s,186.8,28.6,Z+.4);P('doorlock',s,{zoom:6});L(txt('◢ DOOR LOCK',1.7),188.4,23.6,Z+.1)}

 /* ---------- LCD monitor ---------- */
 {const hb=[[105.4,41],[110,37.8],[131.4,37.8],[131.4,49.6],[118.8,49.6],[118.8,82],[131.4,82],[131.4,94.8],[109.4,94.8],[105.4,90.4]];
  const f=side(fillet(hb,2),10,m1,1.2);f.position.z=44*U;{const p=f.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/U,z=p.getZ(i)/U;if(z>4&&x<110)p.setX(i,(105.6+(z-4)*.55+(x-105.4)*.4)*U)}f.geometry.computeVertexNormals()}tag(f);
  const hg=side(fillet([[119,50],[133,50],[133,81.6],[119,81.6]],2),10.4,m2,.8);hg.position.z=44.4*U;tag(hg);
  /* side of the camera behind the monitor */
  const zz=43.2;L(k.plate(fillet([[132,39.6],[222,39.6],[226.4,46],[226.4,87],[222,92],[132,92]],5).map(p=>p.map(v=>v*U)),1*U,m2,.2*U),0,0,zz);const Z=zz+1;
  L(rbox(90,5.4,.2,1,m3),179,88.4,Z);for(let i=0;i<4;i++)tag(k.cable([-1,-.5,0,.5,1].map(a=>[(131+i*3.2+Math.cos(a)*14)*U,(64+Math.sin(a)*23)*U,(Z+.1)*U]),.35*U,m3));
  L(k.frame(41*U,20.4*U,.3*U,2*U,.2*U,mG),175.6,75.4,Z);
  const key=(id,x,y,l,g)=>{L(rbox(11,6.2,.3,2.4,m3),x,y,Z);L(g,x,y,Z+.1);P(id,g,{press:1,zoom:5.5});L(txt(l,1.5),x,y+4.4,Z+.1)},kb=()=>rbox(9.2,4.6,1.7,1.7,btnM);
  key('user1',162,80.2,'USER1',kb());key('user2',175.8,80.2,'USER2',kb());key('user3',189.4,80.2,'USER3',kb());const inf=kb();for(const x of [-1.8,0,1.8])put(inf,k.mesh(new T.SphereGeometry(.45*U,8,6),btnM),x,0,1.7);key('info',175.8,70.6,'INFO',inf);
  {const D=(r,q)=>{const p=[];for(let i=0;i<=16;i++){const a=i/16*PI;p.push([-Math.cos(a)*r*U,-Math.sin(a)*r*.95*U+q*U])}p.push([r*U,(q+r*.32)*U],[-r*U,(q+r*.32)*U]);return p};L(k.plate(D(5.2,1.2),.3*U,m3,.02*U),162,70.4,Z);const g=new T.Group;g.add(k.plate(D(4.5,1.2),1.6*U,btnM,.15*U));L(g,162,70.4,Z+.1);P('cammedia',g,{press:1,zoom:5.5});L(txt('CAM/MEDIA',1.5),162,75.2,Z+.1)}
  const sp=new T.Group;for(let i=0;i<5;i++)for(let j=0;j<5;j++)put(sp,cyl(.65,.12,slotM),-4+i*2,-4+j*2,0);L(sp,169.4,51.4,Z);P('speaker',sp,{zoom:6.5});L(rbox(2.6,40,.5,1.2,m3),223,64,Z);
  /* cover on its hinge */
  const pv=k.group(root,132*U,0,55.8*U);lcdPivot=pv;const PL=fillet([[0,37.6],[92,37.6],[96.4,42],[97.4,66],[96.4,90],[92,94.6],[4,94.6],[0,91]],3);const pn=side(PL,10.8,m1,1);pn.position.z=-10.8*U;pv.add(pn);const pf=side(fillet([[3,43],[93.6,43],[94.6,66],[93.6,89.6],[3,89.6]],3),.5,m1,.4);pv.add(pf);P('lcdcover',pn,{zoom:12,n:[0,0,1],at:[48*U,66*U,2*U]});
  const bk=k.face(pv,'right',0,0,-11*U);put(bk,rbox(84,51,.5,3,k.mat('#08090a',{roughness:.2})),-47,66.2,0);const sc=k.screen(77.5*U,43.6*U,960,(g,w,h,st)=>drawScreen(g,w,h,st.cam));put(bk,sc,-47,66.2,.6);P('lcd',sc,{zoom:9,n:[0,0,1]})}

 /* ---------- grip side ---------- */
 const rx=y=>{const t=[[18,130],[22,150],[26,161],[30,173],[38,183],[46,190],[56,193],[68,192],[78,190],[90,186.4],[97,183],[100,181]];for(let i=1;i<t.length;i++)if(y<=t[i][0]){const [a,b]=[t[i-1],t[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return 181};
 {const G=[[-34,19.6],[-42,20.6],[-52,25.6],[-59.4,37],[-61.4,52],[-61,68],[-59,82],[-54.4,93],[-47,98.4],[-34,99]],rd=(x,s,d=0)=>fillet(G,8).map(([z,y])=>{const X=typeof x=='function'?x(y,z):x;return [X,CY-7+(y-60)*(z<-36?s**.4:1),z<-34?-34+(z+34)*s:z]});
  tag(skin([rd(84.4,.7),rd(85.6,.78),rd(100,.86),rd(118,.95),rd(138,1),rd(155,1),rd(y=>Math.max(156,Math.min(170,rx(y)-12)),1),rd((y,z)=>Math.max(157,rx(y)-6),.95),rd((y,z)=>Math.max(158,rx(y)-2),.82),rd((y,z)=>Math.max(158.6,rx(y)),.62),rd((y,z)=>Math.max(159,rx(y)+.6),.3)],m1,3));
  /* front section with the terminals */
  const F=fillet([[-34,18.6],[-44,19],[-49,25],[-51.4,42],[-51.4,68],[-49,88],[-42,95],[-34,97]],5);tag(skin([[62,.92],[63.6,.98],[86,1]].map(([x,s])=>F.map(([z,y])=>[x,60+(y-60)*s,-34+(z+34)*s])),m2,3));
  const Z=51.4,jk=(id,y,m,x=76)=>{const g=new T.Group;g.add(ring(3.6,1.9,.8,m));g.add(cyl(1.9,.1,slotM));R(g,x,y,-Z);P(id,g,{zoom:6})};R(rbox(14,38,.3,3,m3),77,55,-Z+.1);jk('audioin',79,mG);jk('remote',60,mG);jk('phones',46,gold);
  R(txt('REMOTE',1.4),76,65,-Z-.5);R(txt('∩',2.4),82.4,46.4,-Z-.5);
  const c1=new T.Group;c1.add(rbox(15.6,37,1.7,3,rub,.6));put(c1,txt('∩',3,{color:'#8b9093'}),-3.4,-9.4,1.8);put(c1,rbox(3.6,9,.5,1.6,m3),2.6,-9,1.7);R(c1,76.6,54.6,-Z);k.extra('open',c1,true);P('covers',c1,{zoom:8});
  /* zoom lever and REC on top */
  const tf=at3(145,99.4,-39.4);tf.rotation.z=.05;const FT2=k.face(tf,'top'),Q=(o,x,z,y=0)=>put(FT2,o,x-145,-(z+39.4),y);Q(rbox(52,15,2,3.4,m2),145,-39.4,-.6);
  const zl=new T.Group;zl.add(rbox(31.4,10.6,1.2,2.4,m3));const rk=stack([[-13.4,-4.6],[-13.4,4.6],[13.4,4.6],[13.4,-4.6]],[[x=>1,1],[x=>2+Math.abs(x)*.17,1],[x=>2.6+Math.abs(x)*.17,.92]],btnM,0);rk.rotation.x=PI/2;zl.add(rk);put(zl,box(4,9,.4,m3),0,0,2.4);put(zl,txt('T',2.6),-7,0,4);put(zl,txt('W',2.6),7,0,4);Q(zl,137.6,-39.4,1.2);P('zoom',zl,{zoom:7});
  Q(ring(5.6,4.4,.5,m3),163.4,-39.4,1.2);const r=new T.Group;r.add(cyl(3.6,2,btnM));put(r,cyl(2.4,.2,sm),0,0,2);Q(r,164,-39.4,1.4);P('rec2',r,{press:1,zoom:6.5});{const q=txt('REC',1.9);q.rotation.z=PI/2;Q(q,173.4,-39.4,.6)}
  /* power switch */
  const pb=at3(177.6,78,-59.4,PI-.1,.06);pb.add(cyl(8,1.8,m3));const d=new T.Group;d.add(cyl(6.6,5.4,mG,{top:6.2}));for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.6,.5,4.6,m1);b.position.set(Math.cos(a)*6.4*U,Math.sin(a)*6.4*U,2.6*U);b.rotation.z=a;d.add(b)}{const q=rbox(3.6,.9,.3,.3,W,0);q.rotation.z=-.5;put(d,q,3,-1.2,5.4)}put(pb,d,0,0,1.6);P('power',d,{turn:1,zoom:7,n:[0,0,1]});
  /* rear REC button, dots, lamps */
  {const f=at3(rx(75)+.2,75.2,-48.6,PI/2+.3);f.add(rbox(7.6,12.4,1.2,3.6,m3));const g=rbox(4.6,10,3,2.2,btnM);put(f,g,0,0,.6);put(g,rbox(1.1,4,.3,.5,k.mat('#8b9093'),0),0,0,3);P('rec',g,{press:1,zoom:7,n:[0,.1,1]});put(f,txt('REC',1.8),0,-9,1.4);
   for(const y of [62.6,57,51.4,46,41,36.6,32.8])for(const z of [-46,-52]){if(y>60&&z<-50)continue;const o=new T.Mesh(new T.SphereGeometry(.9*U,10,8),m2);put(root,o,rx(y)-(z<-50?1.4:-.1),y,z)}}
  const LX=187;tag(flat([sect(178,[[-33,70],[-44,70],[-44,97],[-40,98.6],[-24,99],[-18,96],[-18,86],[-24,78]]),sect(LX-1.4,[[-33,70],[-44,71],[-44,96],[-40,97.8],[-24,98],[-19,95],[-19,86],[-24,79]]),sect(LX,[[-33,71],[-43,72],[-43,95],[-39.6,96.6],[-24.4,97],[-20,94],[-20,87],[-25,80]])],m1));
  for(const [id,y,z,l,on] of [['access',93,-41.6,'ACCESS'],['camled',89,-37.2,'CAM',1],['medled',83.8,-35,'MEDIA']]){const g=cyl(1.1,.5,k.mat(on?'#e02418':'#3a1614',on?{emissive:'#d01a10',emissiveIntensity:1}:{}));B(g,LX,y,z);P(id,g,{zoom:6,n:[.5,.3,1]});B(txt(l,1.6,{align:'right'}),LX+.2,y,z+2)}
  /* belt with pad */
  const g=new T.Group;root.add(g);const pad=[[86.6,44,54.6,-56],[89,37.6,57,-57.6],[95,31.4,58,-59.6],[108,27.2,60,-61.4],[126,25.4,62.6,-62.8],[142,26,65,-63],[156,28.6,67,-63],[166,33.6,68,-62.6],[172,42,67.6,-62],[174.8,53,64,-61.4]],mk=(f,h,o)=>pad.map(([x,b,q,z])=>oval(x,h,(q-b)/2-f,(q+b)/2,z-o,4,40));g.add(skin(mk(0,1.8,1),DK('#0b0c0d',.85),3));g.add(skin(mk(3,1.8,2.2).slice(1,9),DK('#141518',.6,.7),3));
  const st=[];for(const s of [0,1])for(let i=1;i<pad.length-2;i++)for(let j=0;j<6;j++){const f=j/6,a=pad[i],b=pad[i+1],v=n=>a[n]+(b[n]-a[n])*f;st.push([1.3,.3,.4,new T.Matrix4().makeTranslation(v(0)*U,(s?v(2)-1.7:v(1)+1.7)*U,(v(3)-2.8)*U)])}g.add(many(st,k.mat('#4b4f52')));
  g.add(strap([[173,56,-62.6],[180,55,-61.4],[186,54,-56]],[[.1,1],[.4,1],[1,.5]],13));g.add(strap([[92,33,-60],[84,30.6,-58.6],[76,28,-54]],[[-.1,1],[-.2,1],[-.4,1]],13));
  P('strap',g,{n:[0,0,-1],zoom:12,at:[130*U,45*U,-66*U]});const lp=k.group(root,75*U,31*U,-53*U);lp.rotation.y=PI/2+.5;lp.add(k.frame(7*U,17*U,2*U,1.6*U,2.4*U,mG));
  const l2=k.group(root,186*U,54*U,-56*U);l2.rotation.y=PI-1;l2.add(k.frame(3.6*U,15*U,1.4*U,1*U,1.6*U,mG));
  /* plug of the audio unit in the AUDIO IN terminal */
  {const q=new T.Group;root.add(q);q.add(skin([[66,5.6,3],[67.6,7,4.6],[74,7.2,5.4],[82,6.2,5.2],[87,5.2,4.6],[88,4.4,4.2]].map(([y,a,b])=>Array.from({length:28},(_,i)=>{const t=i/28*2*PI;return [76+Math.sin(t)*a,y,-56.6+Math.cos(t)*b]})),rub,3));for(let i=0;i<4;i++){const r=cyl(4.4-i*.25,1.7,rub);r.rotation.x=-PI/2;put(q,r,76,88+i*2.2,-56.6)}
   const sr=new T.Group;for(let i=0;i<4;i++)R(cyl(4.4-i*.5,1.4,rub),76,151,-20-i*1.9);q.add(tube([[76,96,-56.6],[76,108,-56.4],[76,116,-57.4],[76,126,-59.6],[76,138,-59.4],[76,147,-54],[76,151,-45],[76,151,-26]],2.1,rub));k.extra('handle',q);P('plug',q,{n:[0,0,-1],zoom:9,at:[76*U,78*U,-62*U]})}}

 /* ---------- viewfinder ---------- */
 {const V=90,v=new T.Group;root.add(v);const at=o=>{o.parent.remove(o);v.add(o);return o};
  v.add(skin([oval(151,13,4,98,-1,4,64),oval(160,14.6,5.6,97.6,-1,4,64),oval(167,17,9.6,98,-1,3.6,64),oval(181,18,14,94.4,-1,3.2,64),oval(186,19,20.6,92.2,-.6,2.9,64),oval(200,22,22.8,V,0,2.5,64),oval(213,23.2,23,V,0,2,64),oval(215.4,23.2,23,V,0,2,64)],m1,3));
  at(lathe([[215,22],[215.4,24],[225.6,24],[226,23.4],[234.2,23.4],[234.6,22.6]],m2,V));const o=around(80,220.4,24.1,9.8,.9,.8,mG);o.position.y=V*U;v.add(o);const bel=[];for(let i=0;i<4;i++)bel.push([234.6+i*1.9,21.4],[235.5+i*1.9,23]);at(lathe([...bel,[242,21.4],[242,19]],rub,V));P('vf',v,{n:[0,0,1],zoom:10,at:[206*U,V*U,23*U]});
  const lv=new T.Group;lv.add(rbox(8,7,2,1.4,mG));for(const q of [-2,0,2])put(lv,box(.5,6,.4,m3),q,0,2);UN(lv,222,V-24.2,0);P('diopter',lv,{zoom:7,n:[.2,1,1]});
  const n=96,R0=t=>{const c=Math.cos(t),s=Math.sin(t),z=c>0?30.4*c:41*c,x=z>10?248.8+(z-10)*.09:248.8+((10-z)/51)**1.9*22.4;return [x,V+31*Math.sign(s)*Math.abs(s)**.96,z]},b0=t=>[241.6,V+22.4*Math.sin(t),22.4*Math.cos(t)],E=[];
  for(const f of [0,.2,.45,.7,.9,1])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=R0(t),b=b0(t),w=f**.8;return [b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*w,b[2]+(p[2]-b[2])*w]}));
  for(const f of [.97,.6,.2,0])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=R0(t),c=[243,V+19*Math.sin(t),19*Math.cos(t)];return [c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f**.85,c[2]+(p[2]-c[2])*f**.85]}));
  const e=skin(E,rub,0);root.add(e);P('eyecup',e,{n:[.4,0,1],zoom:12,at:[246*U,V*U,28*U]});
  B(cyl(20,.4,m3),242,V,0);B(ring(12.6,11,1,m2),242.3,V,0);const s=k.screen(15*U,8.44*U,512,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));B(s,242.9,V,0)}

 /* ---------- handle and audio unit ---------- */
 {const H=k.group(root,-1*U,17.3*U,0);((root)=>{const fc=n=>k.face(root,n,0,0,0),FL=fc('left'),FT=fc('top'),FF=fc('front'),L=(o,x,y,z)=>put(FL,o,x,y,z),TP=(o,x,y,z)=>put(FT,o,x,-z,y),FN=(o,x,y,z)=>put(FF,o,z,y,-x),tag=o=>{root.add(o);return o};
  const out=[[60,152.4],[100,152.6],[172,152.6],[186,150.8],[194.6,146.4],[199,140.6],[196.6,137.6],[188,138.4],[176,136.4],[163,133.6],[154,136.2],[140,136.2],[134.4,131],[134.6,125],[140,104],[144.6,99],[149.4,96],[151.4,90],[151.4,87.6],[100,87.6],[92,88.4],[85,92.6],[77,104],[70,114],[60,117]],
   hole=[[90,137.4],[86.6,134],[86.4,121],[93.6,100.4],[97.6,97.6],[126,97.6],[130.2,101.6],[129.6,107],[123.6,129],[118,135.6],[110,137]];
  const sh=poly(fillet(out,3));sh.holes.push(poly(fillet(hole,3)));const g=new T.ExtrudeGeometry(sh,{depth:22*U,bevelEnabled:true,bevelThickness:2.2*U,bevelSize:1.6*U,bevelOffset:-1.6*U,bevelSegments:4,curveSegments:8});g.translate(0,0,-11*U);
  {const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/U,y=p.getY(i)/U;let f=1-.12*Math.max(0,Math.min(1,(x-150)/45));if(y<134&&y>98)f*=1-.24*Math.min(1,Math.min(134-y,y-98)/8);if(y<97)f*=1+.2*Math.min(1,(97-y)/6);p.setZ(i,p.getZ(i)*f)}g.computeVertexNormals()}
  tag(k.mesh(g,m1));
  {const s=new T.Group;s.add(cyl(9.8,6,met,{top:9.8}));for(let i=0;i<54;i++){const a=i/54*2*PI,b=box(.5,.6,5.4,k.mat('#6d7376',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*9.8*U,Math.sin(a)*9.8*U,3*U);b.rotation.z=a;s.add(b)}put(s,box(16,1.6,.3,slotM),0,0,5.85);TP(s,109.6,98,0);P('hscrew',s,{turn:1,zoom:7,n:[0,.5,1]})}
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
  {const Y=157,ZM=-62,h=new T.Group;root.add(h);const S=[[-82,166],[-73,176.6],[-50,176.6],[-46,168.4],[-30,166],[-29.6,154],[-46,151],[-50,138.6],[-73,138.6],[-82,148]];/* round clamp, as on the press photos: ring, two bolts at the split, arm to the audio unit */
   const cir=(r)=>{const q=[];for(let i=0;i<64;i++){const a=i/64*2*PI;q.push([-ZM+Math.cos(a)*r,Y+Math.sin(a)*r])}return q},ex=(o,i,x0,x1,mt)=>{const q=poly(o);if(i)q.holes.push(poly(i));const g=new T.ExtrudeGeometry(q,{depth:(x1-x0-1.2)*U,bevelEnabled:true,bevelThickness:.6*U,bevelSize:.6*U,bevelOffset:-.6*U,bevelSegments:2,curveSegments:8});g.rotateY(PI/2);g.translate((x0+.6)*U,0,0);const m=k.mesh(g,mt);h.add(m);return m};
   ex(cir(19.4),cir(15.4),28,60,m1);ex(cir(15.6),cir(11.2),30,58,rub);
   ex([[46,168],[42,171],[30,166.4],[29.6,154],[44,150],[45,157]],null,28,60,m1);
   ex([[80,159.6],[84.6,159.6],[84.6,154.4],[80,154.4]],null,28,60,m1);put(h,box(33,.7,6,slotM),44,157,-82.4);
   put(h,box(31,.5,17,slotM),44,158.6,-38);P('micholder',h,{n:[0,.3,-1],zoom:10,at:[44*U,Y*U,-82*U]});
   const n=new T.Group;n.add(cyl(6,4,mG));put(n,cyl(6.4,10,met),0,0,3.6);for(let i=0;i<34;i++){const a=i/34*2*PI,b=box(.5,.5,8.6,k.mat('#70767a',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*6.4*U,Math.sin(a)*6.4*U,8.6*U);n.add(b)}TP(n,44,167.2,-41.2);P('micknob',n,{turn:1,zoom:7});
   /* microphone with windscreen */
   const m=new T.Group;root.add(m);const lt=(pr,mt)=>{const o=lathe(pr,mt,Y,ZM);o.parent.remove(o);m.add(o);return o},foam=k.mat('#0c0c0d',{roughness:1,envMapIntensity:.25,metalness:0});lt([[-93.6,0],[-93.6,14.6],[-92.6,17.6],[-90,19.4],[17,24],[21,22.6],[23,19],[23.2,11]],foam);lt([[20,10.6],[72,10.6],[72.4,12.6],[78,12.6],[78.4,10.4],[90,6.6],[90,0]],m2);for(let i=0;i<4;i++)lt([[91+i*2.4,3],[91+i*2.4,5.2-i*.4],[92.4+i*2.4,5.2-i*.4],[92.4+i*2.4,3]],rub);
   k.extra('mic',m);P('mic',m,{n:[0,.2,1],zoom:14,at:[-40*U,Y*U,-40*U]});
   const c=new T.Group;root.add(c);c.add(tube([[92,157,-62],[100,155,-61],[105.6,148,-55],[104,132,-43],[98,116,-32],[88,105,-24],[74,101,-21],[56,100.4,-22],[38,101,-26],[26,97,-38],[21.6,86,-60],[21,74,-84],[21.6,62,-104],[25,56.6,-114],[33,60,-122],[43,71,-126.4],[51,80,-124],[55.4,PE[1]-3.2,PE[2]-7],[56,PE[1],PE[2]]],2.7,rub));k.extra('mic',c);P('miccable',c,{n:[0,0,-1],zoom:15,at:[60*U,100*U,-60*U]})}
  })(H);k.extra('handle',H)}

 /* ---------- underside ---------- */
 {const g=new T.Group;g.add(rbox(31,23,.8,1.4,m3));for(let i=0;i<18;i++)put(g,box(29,.4,.3,mG),0,-10+i*1.18,.75);for(const [x,r] of [[-8,5.6],[6,7.2]]){put(g,cyl(r,.7,m2),x,0,.8);put(g,ring(3.6,2.7,.5,met),x,0,1.4);put(g,cyl(2.7,.2,slotM),x,0,1.4)}UN(g,130,.2,0);P('tripod',g,{zoom:9});for(const x of [93,215])for(const z of [-25.6,31])UN(rbox(5,4,1.6,1.4,rub),x,0,z)}
}
