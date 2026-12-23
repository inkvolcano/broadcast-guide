/* 3D model of the JVC GY-LS300.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x runs to the rear, with the front of the handle unit at 40.4 and the
   eyepiece at 307, y up from the base (0) to the knob of the microphone holder (191), z from the lens axis, positive on the operator's side.
   Measured from the four views of the dimension drawing on page 182 of the manual. The rear and the terminals follow the drawings on
   page 22, the panel behind the LCD page 23, the audio panel page 24, and the finish JVC's product photos. */
const U=1/25,OX=142,OY=95,CY=52.5;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),m1=DK('#0d0e10',.5),m2=DK('#0a0b0c',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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

 /* ---------- lens mount and front housing ---------- */
 const silver=k.mat('#c3c7c9',{metalness:.75,roughness:.34}),trim=k.mat('#8b8d8c',{metalness:.7,roughness:.4});
 tag(lathe([[90,24],[67,24],[67,45],[67.6,45.3],[75.5,45.3],[75.6,45.05],[75.9,45.05],[76,45.3],[96.8,45.3]],m1));tag(lathe([[96.8,45.3],[97.2,44.9],[101.4,44.2],[102.4,43]],trim));tag(lathe([[102.4,43],[104,40]],m3));
 /* the housing reaches out to the grip side and hides the terminals from the front */
 {const PL=[[4,96.9],[-15,96.8],[-37.6,95.8],[-42.3,94],[-48.3,90],[-54.9,82.8],[-61.6,70.8],[-65.2,60],[-66.2,52.5],[-66.7,42],[-65.4,31],[-62.4,18],[-58,9],[-52,7.8],[-14,7.8],[4,9]],F=[...fillet(PL,6).slice(6,-6),...Array.from({length:40},(_,i)=>{const t=-1.52+i/39*3.04;return [-44*Math.cos(t),52.5+44*Math.sin(t)]})],r=(x,f)=>F.map(([z,y])=>[x,52.5+(y-52.5)*(1-(1-f)*.45),z<0?z*f:z]);
  tag(skin([r(67,.985),r(67.8,1),r(97,1),r(100,.97),r(109,.8)],m1,0));tag(flat([r(66.95,.985),r(67.1,.985)],m1));tag(flat([r(108.9,.8),r(109,.8)],m1))}
 tag(lathe([[67,42.4],[65.2,42.4],[64.8,42],[64.8,37],[64.5,36.7],[64.5,32.9]],m2));
 FN(cyl(3.9,.25,'#0a0b0d'),67,79.8,-45.9);for(const s of [-1,1])for(const t of [-1,1])FN(k.screw(2*U),64.6,CY+t*33,s*16.1);
 {const g=new T.Group;root.add(g);const z=lathe([[65,32.7],[64.3,32.7],[64.1,32.3],[64.1,28.9],[63.7,28.7],[63.7,21],[64.4,21],[64.4,20.4]],silver);g.add(z);g.add(lathe([[64,21],[66.4,21],[66.4,19.4],[70,19.4],[70,18.2],[73,18.2],[73,17],[76,17],[76,16],[79,16],[79,15.4],[82.4,15.4]],m3));
  /* notch around the release button */
  for(const [y,q] of [[17,17],[17,-17],[-19.6,13.6],[-19.6,-13.6]]){const w=k.screw(2.3*U);put(FF,w,q,CY+y,-63.65);const m=silver;g.attach?g.attach(w):0}
  const dot=cyl(1.3,.12,k.mat('#c0202a'));put(FF,dot,-23,CY+8.3,-63.65);g.attach(dot);const pin=cyl(1,.5,met);put(FF,pin,23.7,CY,-63.65);g.attach(pin);
  /* three lugs of the bayonet */
  for(const a of [.02,2.1,4.2]){const l=new T.Mesh(new T.RingGeometry(18.6*U,21*U,24,1,a+PI/2-.42,.84),silver.clone());l.material.side=T.DoubleSide;put(FF,l,0,CY,-65);g.attach(l)}
  /* contacts along the lower edge */
  for(let i=0;i<11;i++){const a=-PI/2+(i-5)*.115,c=cyl(.8,.5,gold);put(FF,c,Math.cos(a)*17.3,CY+Math.sin(a)*17.3,-69.2);g.attach(c)}
  P('mount4',g,{n:[-1,0,.25],zoom:12,at:[64*U,CY*U,0]})}
 {const s=new T.Mesh(new T.PlaneGeometry(25.6*U,17.7*U),new T.MeshStandardMaterial({color:'#1d5f78',metalness:.55,roughness:.16,envMapIntensity:1.1}));put(FF,s,0,CY,-81.6);put(FF,box(31,31,.4,m3),0,CY,-82.4);P('sensor',s,{n:[0,0,1],zoom:9})}
 {FN(ring(5,4.35,.5,m3),64.4,CY,34.8);const g=cyl(4.2,2.2,k.mat('#c9ccce',{metalness:.6,roughness:.4}));FN(g,64.4,CY,34.8);P('release',g,{press:1,zoom:7})}
 /* ND filter knob and the block behind it */
 {const Q=[[21,10],[34,9],[37.6,13],[37.8,24],[34.6,29.4],[26,28]];tag(flat([sect(68.5,Q),sect(78,Q),sect(91,Q.map(([z,y])=>[z-3,y]))],m1));tag(skin([oval(64,5,5,17.3,28.8,2,24),oval(69,5,5,17.3,28.8,2,24)],m3));
  const g=new T.Group;const c=cyl(8.4,5.6,mG);g.add(c);put(g,cyl(7.9,.3,k.mat('#6f7273',{metalness:.85,roughness:.3})),0,0,5.6);for(let i=0;i<48;i++){const a=i/48*2*PI;if(i%12<2||i%12>10)continue;const b=box(.6,.7,5.2,m3);b.position.set(Math.cos(a)*8.5*U,Math.sin(a)*8.5*U,2.8*U);b.rotation.z=a;g.add(b)}
  ['OFF','1/4','1/16','1/64'].forEach((t,i)=>{const h=new T.Group;h.rotation.z=i*PI/2;const w=rbox(5.2,4.8,.3,.6,m2);w.rotation.y=PI/2;w.rotation.order='ZYX';const f=new T.Group;f.rotation.set(PI/2,0,0);f.rotation.set(0,PI/2,0);f.position.set(8.4*U,0,2.8*U);const r=new T.Group;r.rotation.z=0;r.add(rbox(5,3.6,.3,.5,m2,0));const x=txt(t,1.9);x.position.z=.35*U;r.add(x);f.add(r);h.add(f);g.add(h)});
  FN(g,64,17.3,28.8);P('nd',g,{turn:1,zoom:8,n:[-.55,0,1]});L(txt('◂ ND FILTER',1.7),80,20,37.95)}

 /* ---------- housing between the zoom ring and the LCD ---------- */
 const HS=[[0,93.6],[17,93.6],[20,92.6],[32.5,82],[38.5,72.5],[41.6,62],[42.4,52.5],[41.6,43],[38.5,32.5],[34,24.6],[30,20],[30,1.2],[28.6,0]],HR=[[-30,0],[-44,4],[-50,18],[-52,40],[-50,62],[-42,72],[-32.5,82],[-20,92.6],[-17,93.6]];
 tag(flat([sect(101.6,[...HS,...HR].map(([z,y])=>[z*.98,y])),sect(103,[...HS,...HR]),sect(151,[...HS,...HR])],m1));
 const hz=y=>{for(let i=1;i<HS.length;i++){const [a,b]=[HS[i-1],HS[i]];if(y<=a[1]&&y>=b[1]&&a[1]!=b[1])return a[0]+(b[0]-a[0])*(a[1]-y)/(a[1]-b[1])}return 42},tilt=y=>-Math.atan2(hz(y+2)-hz(y-2),4)*-1;
 const onH=(o,x,y,dz=0)=>{const g=new T.Group;put(root,g,x,y,hz(y)+dz);g.rotation.x=tilt(y);g.add(o);return o};
 for(const [a,b,ids,y] of [[109.6,119.6,['fassist','tc2'],71.2],[109.6,119.6,['afmf','lock'],33.4]]){onH(rbox(18,7,.7,2,m3),114.6,y,-.1);[a,b].forEach((x,i)=>{const g=new T.Group;g.add(rbox(6.8,5,2.1,1,btnM));onH(g,x,y,.3);P(ids[i],g,{press:1,zoom:6.5})});onH(box(2,2.6,1.4,mG),114.6,y,.2)}
 onH(txt('F.ASSIST/1',1.55),109.2,77,.35);onH(txt('TC/2',1.55),119.6,77,.35);onH(txt('AF/MF',1.55),109.6,27.4,.35);onH(txt('LOCK/10',1.55),119.8,27.4,.35);
 {L(txt('AUTO MODE',1.6),114.6,65.6,42.3);L(rbox(17,21,.8,1.8,m2),114.8,CY,42);L(rbox(6.2,18,.4,1,slotM),118.5,52.4,42.7);const n=new T.Group;n.add(rbox(5.4,9.4,1.8,.7,mG));for(const d of [-3,-1,1,3])put(n,rbox(4,1,.4,.5,m3,0),0,d,1.8);L(n,118.5,56.2,42.9);P('automode',n,{zoom:6.5});['FULL','PRESET','OFF'].forEach((t,i)=>L(txt(t,1.45,{align:'right'}),114.2,58.4-i*6,43))}
 /* built-in microphones on both shoulders */
 {const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.fillStyle='#24272a';g.fillRect(0,0,256,96);g.fillStyle='#040404';for(let y=0;y<9;y++)for(let x=0;x<24;x++){g.beginPath();g.arc(6+x*10.8+(y%2)*5.4,6+y*10.6,3.3,0,7);g.fill()}const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const gm=new T.MeshStandardMaterial({map:tx,roughness:.7});
  for(const s of [1,-1]){const f=k.group(root,121.6*U,87*U,s*26.6*U);f.rotation.y=s>0?0:PI;const h=k.group(f);h.rotation.x=-Math.atan2(12.5,10.6);h.add(rbox(25,10.6,.8,3.6,m2));put(h,rbox(22.6,8.6,.2,3,m3),0,0,.7);const pl=new T.Mesh(new T.PlaneGeometry(20.6*U,7.4*U),gm);put(h,pl,0,.1,1);P('intmic',f,{n:[0,.7,s],zoom:9})}}
 for(let i=0;i<7;i++)TP(box(34,.5,.4,m3),122,93.5,-9+i*3);

 /* iris dial with the AWB button in its centre, and the block behind it */
 {tag(skin([[116,31,11,26,6],[118.5,34,13.4,29,5]].map(([x,z,y])=>oval(x,2,2,y,z,2,24)),m3,3));
  const g=new T.Group;root.add(g);const o=around(46,122,8,10,.62,.9,rub);o.position.set(0,12.6*U,31.6*U);g.add(o);const c=cyl(7.8,10,m2);c.rotation.y=PI/2;put(g,c,117,12.6,31.6);P('irisdial',g,{n:[0,0,1],at:[122*U,12.6*U,40*U],zoom:7});
  const b=new T.Group;b.add(cyl(4.6,1.6,btnM));put(b,cyl(3.7,.4,sm),0,0,1.5);put(b,txt('AWB/9',1.5),0,0,2);FN(b,117,12.6,31.6);P('awb',b,{press:1,zoom:7,n:[1,-.35,.42]});
  const S=[[24,1.4],[37.6,1.6],[40.4,5],[40.6,20],[38,24.4],[30,25],[24,25]];tag(flat([sect(127.4,S.map(([z,y])=>[z*.96,y])),sect(128.6,S),sect(152,S)],m1));
  L(ring(5.2,4.6,.1,m3),146,14,40.5);L(rbox(8.6,14,.5,4.2,m3),146,14,40.4);const i=new T.Group;i.add(rbox(6.2,12,2,3,btnM));put(i,rbox(1,6,.3,.4,W,0),0,0,2);L(i,146,14,40.6);P('iris',i,{press:1,zoom:6.5});L(txt('IRIS\nA/M',1.7),137,14,40.75)}

 /* ---------- main body, 150 to 257 mm ---------- */
 const LEFT=[[20.5,92.4],[33.8,81.4],[31.4,80.6],[31.4,22.6],[40.4,21.8],[40.4,5],[37,.8]],RIGHT=[[-50,.4],[-56.6,6],[-56.6,62],[-50.8,74.5],[-33,84],[-20,92.4]],
  rr=(x,y,z)=>[z>10?x-Math.max(0,y-73)*.63-Math.max(0,26-y)*.24:x-Math.max(0,y-73)*.2,y,z];
 tag(flat([sect(146,[...LEFT,...RIGHT],(x,y,z)=>[z>25&&y>22?150+Math.max(0,y-73)*.5:x,y,z]),sect(256.4,[...LEFT,...RIGHT],rr),sect(257.6,[...LEFT,...RIGHT].map(([z,y])=>[z*.985,1+(y-1)*.985]),rr)],m1));
 /* shoulder with the power switch */
 {const f=k.group(root,0,87*U,27.2*U);f.rotation.x=-Math.atan2(13.3,11);const S=(o,x,y=0,z=0)=>put(f,o,x,y,z);
  const l=cyl(.9,.7,k.mat('#149a28',{emissive:'#2aa838',emissiveIntensity:1}));S(l,192,0,.1);P('pwrled',l,{zoom:6});S(txt('POWER\n/CHARGE',1.5),192,4.4,.15);
  S(rbox(17.6,7.4,.7,3.6,m3),212.6,0,0);const g=new T.Group;g.add(rbox(12.4,5,2.2,1.6,btnM));put(g,rbox(2,3.2,.7,.5,'#2f7fd6'),0,0,2.2);for(const d of [-5,-4,-3,3,4,5])put(g,box(.45,4,.4,m3),d,0,2.2);S(g,211,0,.5);P('power',g,{zoom:6.5,press:1});S(txt('ON',1.6),206.6,-5.6,.15);S(txt('OFF',1.6),218.6,-5.6,.15);
  S(ring(6,4.8,.7,m3),232.4,0,0);const b=new T.Group;b.add(cyl(4.5,1.8,btnM));put(b,cyl(3.4,.3,sm),0,0,1.8);S(b,232.4,0,0);P('mode',b,{press:1,zoom:6.5});S(txt('MODE',1.6),242.6,-1.5,.15)}
 /* strip under the LCD */
 {const Z=40.4;L(rbox(18.6,10.4,.4,2.2,m2),170.8,13,Z-.1);const tog=(id,x,d)=>{L(rbox(4,7,.3,1.9,slotM),x,12.8,Z+.25);const g=new T.Group,s=cyl(1.1,3.6,met,{top:1.5});s.rotation.x=-d;g.add(s);L(g,x,12.8,Z+.4);P(id,g,{zoom:6})};tog('gain',165.6,.45);tog('wb',175.6,-.45);
  L(txt('L\nM\nH',1.35,{align:'right'}),161.2,12.6,Z+.2);L(txt('B\nA\nPRST',1.2,{align:'right'}),173.2,12.6,Z+.4);L(txt('GAIN',1.45),165.6,20,Z+.2);L(txt('WHT BAL',1.45),175.8,20,Z+.2);
  const bt=(id,x,w,l,dot)=>{L(rbox(w+1.8,9,.5,2.2,m3),x,10.4,Z-.1);const g=new T.Group;g.add(rbox(w,6.8,2,1.6,btnM));if(dot)put(g,cyl(.4,.3,grey),0,0,2);L(g,x,10.8,Z+.1);P(id,g,{press:1,zoom:6.5});L(txt(l,1.45),x,16.8,Z+.2)};bt('marker',197.4,9.6,'MARKER/6');bt('aelevel',211.6,9.4,'AE LEVEL',1);bt('shutter',225.6,9.4,'SHUTTER');L(box(4,1.8,1,mG),218.6,11.4,Z-.1);
  const v=new T.Group;L(rbox(6.8,14.6,.5,3.2,m3),240.4,13.2,Z-.1);for(const s of [1,-1]){const q=rbox(5,6,1.9,2.2,btnM);put(v,q,0,s*3.6,0);const t=k.plate([[-1,-.7],[1,-.7],[0,.9]].map(p=>p.map(n=>n*U)),.15*U,W,.01);if(s<0)t.rotation.z=PI;put(v,t,0,s*3.8,1.95)}put(v,box(4.6,1,1,mG),0,0,0);L(v,240.4,13.2,Z+.1);P('volume',v,{press:1,zoom:6.5});
  const bar=new T.Group;bar.add(rbox(24,5.4,1.6,1.2,m2));put(bar,txt('SD',1.8),0,-.2,1.7);for(const s of [-1,1]){const w=new T.Group;w.add(rbox(4.4,2.6,.5,.5,k.mat(s<0?'#149a28':'#3a4a3c',s<0?{emissive:'#2aa838',emissiveIntensity:1}:{})));put(bar,w,s*5,-.2,1.5);put(bar,txt(s<0?'A':'B',1.8),s*10,-.2,1.7)}L(bar,193.4,21.2,Z-1);P('slotlamp',bar,{zoom:6.5})}

 /* panel behind the LCD monitor */
 {const Z=31.4;L(k.plate([[-20,-27],[14,-27],[15,-16],[15.4,0],[15,16],[14,27],[-20,27]].map(p=>p.map(v=>v*U)),.7*U,m2,.2*U),171.5,51.5,Z);for(let i=0;i<4;i++)tag(k.cable([-.95,-.5,0,.5,.95].map(a=>[(160+Math.cos(a)*(12+i*2.6))*U,(51.5+Math.sin(a)*(20+i*1.5))*U,(Z+.9)*U]),.28*U,m3));
  const rb=(id,x,y,r,l)=>{L(ring(r+1,r+.2,.5,m3),x,y,Z);const g=new T.Group;g.add(cyl(r,1.7,btnM));put(g,cyl(r*.8,.3,sm),0,0,1.7);L(g,x,y,Z);P(id,g,{press:1,zoom:6});L(txt(l,1.35),x,y+r+2.6,Z+.15)};rb('lolux',215,68,3,'LOLUX/3');rb('creview',225.2,68,3,'C.REVIEW/4');rb('zebra',235.6,68,3,'ZEBRA/5');
  for(const [id,y,l] of [['display',57,'DISPLAY'],['status',45.6,'STATUS']]){L(rbox(9.2,6.6,.4,1.4,m3),235.6,y,Z);const g=rbox(7.8,5.2,1.8,1,btnM);L(g,235.6,y,Z+.1);P(id,g,{press:1,zoom:6});L(txt(l,1.35),235.6,y+4.7,Z+.15)}
  {L(rbox(11.4,6.2,.4,3,m3),199,68,Z);const g=rbox(10,4.8,1.8,2.3,btnM);L(g,199,68,Z+.1);P('slotsel',g,{press:1,zoom:6});L(txt('SLOT SEL',1.35),199,73,Z+.15)}
  const sp=new T.Group;for(let i=0;i<4;i++)for(let j=0;j<4;j++)put(sp,cyl(.55,.15,slotM),-3+i*2,-3+j*2,0);L(sp,235.6,33,Z+.05);P('speaker',sp,{zoom:7});
  L(rbox(1.6,12,.3,.7,slotM),214.6,52,Z);for(const y of [68,29])L(k.screw(1.4*U),247,y,Z);
  /* card slots, one beside the other */
  const w=new T.Group;w.add(rbox(23,35,.7,1.2,m3));for(const [x,l] of [[-5,'A'],[5,'B']]){put(w,rbox(7.6,27,.6,.6,mG),x,-1.6,.5);put(w,rbox(2.8,24.8,.3,.4,slotM),x,-1.6,1.1);put(w,box(2,23.6,1,k.mat('#24488c')),x,-1.6,1.15);put(w,txt(l,1.8),x,14.4,.9)}L(w,199,42.5,Z);P('slots',w,{zoom:7})}

 /* ---------- LCD monitor on its hinge ---------- */
 {tag((()=>{const o=side([[134.6,36.4],[134.6,69],[148,69],[148,36.4]],8.6,m2,.8);o.position.z=33*U;return o})());L(rbox(9.4,30,.5,.4,m1),141.4,52.8,42.2);
  const pv=k.group(root,146.6*U,0,37.4*U);lcdPivot=pv;const PL=[[149,31.4],[153.8,23.6],[252.4,23.6],[257.4,31.4],[257.4,71.8],[252.4,80.8],[153.8,80.8],[149,71.8]].map(([x,y])=>[x-146.6,y]);
  const b=side(PL,5,m1,.6);b.position.z=-5.2*U;pv.add(b);const o=side(PL.map(([x,y])=>[56.6+(x-56.6)*.985,52.2+(y-52.2)*.985]),4.6,m1,1.6);o.position.z=.4*U;pv.add(o);
  const F2=k.face(pv,'left',0,0,5*U);
  const bk=k.face(pv,'right',0,0,-5.2*U);put(bk,rbox(84,51,.4,1.4,k.mat('#08090a',{roughness:.2})),-47.6,52.2,0);const sc=k.screen(77.4*U,43.6*U,960,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));put(bk,sc,-47.6,52.2,.5);P('lcd',sc,{zoom:9,n:[0,0,1]});
  const kx=-100.5,key=(id,y,l)=>{put(bk,ring(3.4,2.7,.4,m3),kx,y,0);const g=cyl(2.5,1.5,btnM);put(bk,g,kx,y,0);P(id,g,{press:1,zoom:6,n:[0,0,1]});put(bk,txt(l,1.3),kx,y+4.8,.15)};key('menu',64,'MENU/THUMB');key('cancel',40.6,'CANCEL/STOP');
  put(bk,cyl(4.4,.5,m3),kx,52.4,0);const c=new T.Group;c.add(cyl(2.7,2.4,btnM));put(c,cyl(1.6,.6,sm),0,0,2.4);put(bk,c,kx,52.4,0);P('cross',c,{press:1,zoom:6});for(let i=0;i<4;i++){const a=i*PI/2,t=cyl(.4,.1,W);put(bk,t,kx+Math.cos(a)*5.6,52.4+Math.sin(a)*5.6,.1)}for(const y of [74.6,29.6])put(bk,k.screw(1.2*U),kx,y,0)}

 /* ---------- top deck, handle mount and the raised box at the rear ---------- */
 tag(stack([[139,-17],[139,17],[166,17],[171,14.4],[204,14.4],[207.6,17.6],[207.6,-17.6],[204,-14.4],[171,-14.4],[166,-17]],[[92,1.02],[94.4,1],[98.4,.96]],m1,173));
 tag(stack([[206.6,-18],[206.6,18],[231.6,18],[231.6,-18]],[[90,1.04],[96.6,1],[98.6,.94]],m1,219));
 {const m=new T.Group;put(m,box(40,.8,19,m3),182,98.6,0);for(const s of [-1,1])put(m,box(40,1.6,2,met),182,99.2,s*8.6);root.add(m);P('mount',m,{n:[0,1,0],zoom:9})}
 tag(stack([[203,-19],[257.4,-19],[257.4,-46.6],[230,-47],[204,-45],[203,-38]],[[70,1],[82,1],[97.6,.86]],m1,230,-28));
 for(let i=0;i<4;i++){const o=rbox(10-i*.6,1.4,.4,.6,slotM);B(o,257.2-i*.9,79+i*4,-32)}

 /* ---------- viewfinder ---------- */
 {const v=new T.Group;root.add(v);v.add(stack([[232,-18],[232,18],[266,18.4],[266,-18.4]],[[66,.98],[68.4,1],[95.4,1],[99.4,.93]],m2,249));
  v.add(skin([oval(265.6,18.6,17.6,82,0,5,56),oval(271,19.8,18,82,0,5,56),oval(272,20,18.6,82,0,5,56),oval(274,19.6,18.6,82,0,4.4,56)],m2,3));P('vf',v,{n:[0,0,1],zoom:10,at:[260*U,82*U,18*U]});
  const d=new T.Group;d.add(rbox(2.2,9,.8,.6,m3));const lv=new T.Group;lv.add(rbox(2,4,1.8,.5,mG));for(const y of [-1.2,0,1.2])put(lv,box(1.8,.4,.3,m3),0,y,1.8);d.add(lv);L(d,268.4,82,19);P('visibility',d,{zoom:7});
  const n=96,rim=t=>{const c=Math.cos(t),s=Math.sin(t);return [284+(c>0?3.4*c*c:22.4*Math.abs(c)**1.7),82+29.5*Math.sign(s)*Math.abs(s)**.94,c>0?33*c:41*c]},base=t=>{const c=Math.cos(t),s=Math.sin(t);return [274,82+18.4*Math.sign(s)*Math.abs(s)**.7,19*Math.sign(c)*Math.abs(c)**.7]},E=[];
  for(const f of [0,.2,.45,.7,.9,1])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=rim(t),b=base(t),w=f**.72;return [b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*w,b[2]+(p[2]-b[2])*w]}));
  for(const f of [.96,.6,.2])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=rim(t),c=[275.4,82+18*Math.sin(t),18.4*Math.cos(t)];return [c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f**.8,c[2]+(p[2]-c[2])*f**.8]}));
  const e=skin(E,rub,0);root.add(e);P('eyecup',e,{n:[.4,0,1],zoom:12,at:[284*U,82*U,30*U]});
  B(rbox(38,36,.6,8,m3),274,82,0);B(rbox(25,16,.8,2,slotM),274.5,82,0);const s=k.screen(20*U,11.25*U,512,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));B(s,275.5,82,0)}

 /* ---------- grip side ---------- */
 {const G=[[-20,88],[-46,88.6],[-58,86.8],[-67,82],[-74,72],[-78,59],[-80,45],[-79,30],[-75,17],[-67,6],[-54,.8],[-20,.4]],n=8,rnd=(pts,s,cy,dz)=>fillet(pts.map(([z,y])=>[z<-20?-20+(z+20)*s+dz:z,cy+(y-cy)*(z<-20?1-(1-s)*.5:1)]),n);
  tag(skin([[115.8,.93,-2],[116.6,.945,-1],[140,.98,0],[165,1,0],[195,.985,0],[216,.95,0],[226,.92,0],[227.4,.9,0]].map(([x,s,d])=>rnd(G,s,45,d).map(([z,y])=>[x,y,z])),m1,3));
  /* wing that carries the strap */
  const W1=[[-60,68],[-76,69.6],[-89.6,65],[-83,28.6],[-76,27.4],[-60,34]];tag(flat([sect(208.6,W1.map(([z,y])=>[z<-70?z+9:z,y])),sect(212.6,W1),sect(226,W1),sect(228,W1.map(([z,y])=>[z+1.4,y]))],m1));L(box(.01,.01,.01,m1),0,0,0);R(rbox(4.6,17,.4,2.2,slotM),220,48,-86.8);
  /* front block with the covers */
  const BL=fillet([[-40,60],[-60,61],[-70,56],[-73,45],[-71,28],[-65,10],[-58,2],[-40,.6]],7);tag(skin([[97.6,.93],[99,.985],[117,1.03]].map(([x,s])=>BL.map(([z,y])=>[x,30+(y-30)*s,-40+(z+40)*s])),m1,3));
  for(let i=0;i<4;i++){const c=skin([[99.6-i*2.6,62-i*2],[98.6-i*2.6,50],[98.8-i*2.6,38],[100-i*2.4,27+i*1.4]].map(([x,y])=>oval(x,.3,.8,y,-66.6-(i*.05),2,10).map(([_,Y,Z])=>[x+(Z+66.6)*2.4,y,-66.5+(Y-y)*.5])),slotM,3);root.add(c)}
  const ta=new T.Group;ta.add(rbox(4.4,5.6,1.2,.8,k.mat('#c9d3d8',{roughness:.25,emissive:'#24323c'})));FN(ta,97.6,3.6,-46);P('tallyfront',ta,{zoom:8,at:[0,-1.5,1.4]});
  /* terminals and their covers */
  const f=k.group(root,107.6*U,0,-72.6*U);f.rotation.y=PI+.2;const S=(o,x,y,z=0)=>put(f,o,-(x-107.6),y,z);S(rbox(15,40,.6,2,m3),107.6,43,-1.4);
  const tm=(id,o,x,y,z,l,ly)=>{S(o,x,y,z);P(id,o,{zoom:7});if(l)S(txt(l,1.6),x,ly,z+.5)};
  tm('device',(()=>{const g=new T.Group;g.add(k.plate([[-1.6,-3.4],[1.6,-3.4],[1.6,-1.6],[2.2,-1],[2.2,1],[1.6,1.6],[1.6,3.4],[-1.6,3.4],[-1.6,1.6],[-2.2,1],[-2.2,-1],[-1.6,-1.6]].map(p=>p.map(v=>v*U)),1*U,met,.1*U));put(g,rbox(2.2,5.4,.3,.4,slotM),0,0,1);put(g,box(.7,4,.3,gold),0,0,1.2);return g})(),107.6,55,-.8,'DEVICE',49.6);
  tm('hdmi',(()=>{const g=new T.Group;g.add(k.plate([[-1.9,-7.3],[1.1,-7.3],[2.6,-5.4],[2.6,5.4],[1.1,7.3],[-1.9,7.3]].map(p=>p.map(v=>v*U)),1.2*U,met,.1*U));put(g,k.plate([[-1.3,-6.5],[.8,-6.5],[2,-5],[2,5],[.8,6.5],[-1.3,6.5]].map(p=>p.map(v=>v*U)),.3*U,slotM,.02*U),0,0,1.2);put(g,box(.8,10,.4,gold),.2,0,1.5);return g})(),107.6,35,-.8,'HDMI',45.2);
  const c1=new T.Group;c1.add(rbox(17,44,3,3,rub,.8));put(c1,txt('DEVICE',2.1,{color:'#6c7275'}),0,2.6,3.1);put(c1,txt('HDMI',2.1,{color:'#6c7275'}),0,-9,3.1);S(c1,107.6,42.4,-.6);k.extra('open',c1,true);P('covers',c1,{zoom:9});
  if(1){
  const f2=k.group(root,109*U,18*U,-68.4*U);f2.rotation.set(.3,PI+.16,0,'YXZ');f2.add(rbox(17,17,.7,6,m3));const sd=(()=>{const g=k.bnc();g.remove(g.children[0]);g.children[0].material=k.mat('#a9afb0',{metalness:.9,roughness:.32});g.scale.setScalar(1/36/U*.8);const h=new T.Group;h.add(ring(8,6.4,.6,mG));h.add(g);return h})();put(f2,sd,0,0,.6);P('sdi',sd,{zoom:7});put(f2,txt('SDI OUT',1.6),0,-9.6,.8);
  const c2=new T.Group;c2.add(cyl(8.6,3.4,rub));put(c2,ring(7,6.4,.3,mG),0,0,3.3);put(c2,txt('SDI\nOUT',2.1,{color:'#6c7275'}),0,0,3.5);put(f2,c2,0,0,.4);k.extra('open',c2,true);P('covers',c2,{zoom:9});}
  /* top of the grip: two buttons and the zoom lever */
  const t=k.group(root,0,87*U,-59.4*U);t.rotation.x=-.13;const tf=k.face(t,'top'),Q=(o,x,z,y=0)=>put(tf,o,x,z,y);
  const gb=(id,x,l,lx,lz)=>{Q(ring(4.8,3.9,.9,m3),x,0,-.4);const g=new T.Group;g.add(cyl(3.7,1.9,btnM));put(g,cyl(2.6,.3,sm),0,0,1.9);Q(g,x,0,-.6);P(id,g,{press:1,zoom:7});Q(txt(l,1.4),lx,lz,.4)};gb('expfocus',144.5,'EXPANDED\nFOCUS/8',144.5,8);gb('rec7',209.4,'REC/7',209.4,-7);
  const zl=new T.Group;zl.add(stack([[163,-8],[163,8],[202,8],[202,-8]].map(([x,z])=>[x-181,z]),[[-2,1],[.6,1],[1.8,.95]],m2,0));const rk=stack([[-14.6,-5.4],[-14.6,5.4],[15,5.4],[15,-5.4]],[[x=>1.6,1],[x=>3+Math.abs(x)*.17,1],[x=>3.7+Math.abs(x)*.17,.92]],btnM,0);zl.add(rk);for(const s of [-1,1])for(let i=0;i<4;i++)put(zl,box(.7,.5,8,m3),s*(7+i*1.6),4.9+i*.27,0);t.add(zl);zl.position.x=181*U;P('gripzoom',zl,{n:[0,1,0],zoom:8});Q(txt('T',2.4),174.6,-1,4.9);Q(txt('W',2.4),187.6,-1,4.9);
  /* record button at the thumb */
  const c=new T.Group;c.add(ring(9.6,7.6,1.4,mG));c.add(cyl(7.6,.6,m3));const bb=cyl(6.4,3.2,btnM);c.add(bb);put(c,cyl(1.6,.4,k.mat('#b80d18',{emissive:'#a00810'})),0,0,3.2);B(c,227.4,53.4,-69.5);P('rec',c,{press:1,zoom:8});B(txt('REC',1.9),227.7,66,-66);
  /* strap */
  const g=new T.Group;root.add(g);const pad=[[123,17,29,-79.6],[126,9,31,-81.6],[135,4,33.6,-84.4],[155,2,38.6,-88],[178,3,44.4,-90.6],[196,8,49,-92],[208,15,52,-92.4],[214,22,53,-91.8],[217,31,50,-90.6]],mk=(f,h)=>pad.map(([x,b,q,z])=>oval(x,h,(q-b)/2-f,(q+b)/2,z,4.4,40));g.add(skin(mk(0,2.8),DK('#0b0c0d',.8),3));g.add(skin(mk(3.6,3.5).slice(1,8),DK('#141518',.42,.8),3));
  const st=[];for(const s of [0,1])for(let i=1;i<pad.length-1;i++)for(let j=0;j<6;j++){const f=j/6,a=pad[i],b=pad[i+1],v=n=>a[n]+(b[n]-a[n])*f;st.push([1.3,.3,.4,new T.Matrix4().makeTranslation(v(0)*U,(s?v(2)-2.1:v(1)+2.1)*U,(v(3)-2.9)*U)])}g.add(many(st,k.mat('#5b5f62')));
  const web=(a,b,h)=>skin(a.map((p,i)=>oval(0,.9,h/2,0,0,8,16).map(([_,y,z])=>[p[0]+z*.6*b[i][0],p[1]+y,p[2]+z*.9*b[i][1]])),k.mat('#232528',{roughness:1,envMapIntensity:.6,metalness:0}),3);g.add(web([[212,44,-91],[219,48,-91.4],[222.6,49,-88.6],[221,48.6,-85]],[[0,1],[.4,.9],[1,.2],[.7,.7]],13),web([[128,21,-82],[121,19,-79],[118.6,18,-74.4],[121,18,-69]],[[0,1],[.7,.7],[1,.2],[.7,.7]],12));P('strap',g,{n:[0,0,-1],zoom:13,at:[170*U,24*U,-92*U]})}

 /* ---------- rear ---------- */
 {const big=true,bw=big?74:57,bz=18.4-bw/2;
  B(rbox(bw+2,46.6,.6,1.4,m3),257.6,40,bz);const bay=new T.Group;bay.add(rbox(bw,44.6,.5,1,'#0b0c0e'));put(bay,rbox(4,11.4,1,.5,mG),-bw/2+2.4,-2,.4);for(const y of [11,-11])put(bay,box(3,1,1,mG),-bw/2+2,y,.4);for(const f of [.02,.37,.71])put(bay,box(7,2,1,mG),-bw/2+4+f*bw,-21.4,.4);B(bay,258,40,bz);P('batterm',bay,{zoom:10});
  const b=new T.Group;b.add(rbox(bw-1.6,43.6,7.4,2.4,k.mat('#26282b',{roughness:.5}),1));B(b,258.4,40,bz);k.extra('battery',b);P('battery',b,{zoom:11});
  if(big){B(ring(.1,.05,.01,m3),257.6,67,-42);B(rbox(15.6,7.6,.5,2.4,m3),256.4,67.6,-41.6);const r=rbox(12.4,5,3.4,1.4,btnM);B(r,256.8,67.6,-41.6);P('battrel',r,{press:1,zoom:9,n:[.95,-.45,1]})}
  else{B(rbox(14,23.6,.6,4,m3),257.5,43.6,-47.4);const r=new T.Group;r.add(rbox(11,20,2,2.6,btnM));put(r,box(10.4,.5,.4,m3),0,-3.6,1.9);B(r,257.9,43.6,-47.4);P('battrel',r,{press:1,zoom:8});B(txt('BATT.\nRELEASE',1.7),257.8,59.4,-47.4)}
  const J=(id,z,y,r,l,lz,ly,o)=>{const g=new T.Group;g.add(ring(r+1,r,.8,mG));if(id=='dc'){g.add(cyl(r,.3,'#000000'));put(g,cyl(.9,2,met),0,0,.3)}else g.add(k.jack((r-.4)*U));B(g,257,y,z);P(id,g,{zoom:7});if(l)B(txt(l,1.7),257.9,ly,lz)};B(rbox(74,16.4,.4,2,m2),256.8,9.4,-19);
  J('av',7.2,11,3,'AV',7.2,15.7);J('phones',-5.7,7,3.4);J('aux',-18.3,7,3.4,'AUX',-18.3,15.7);J('remote',-30.8,11.3,2.6,'REMOTE',-30.8,15.7);J('dc',-43.9,8.4,4.4,'DC',-43.9,15.7);
  {const a=new T.Mesh(new T.TorusGeometry(1.3*U,.22*U,6,16,PI),new T.MeshBasicMaterial({color:W}));B(a,257.6,14.6,-5.7);for(const s of [-1,1])B(rbox(.8,1.4,.2,.3,W,0),257.5,14.2,-5.7+s*1.3)}
  for(const [z,w,t] of [[.6,24,'AV        ∩'],[-24.4,24,'AUX   REMOTE'],[-46,17,'DC']]){const c=new T.Group;c.add(rbox(w,15,2,2,rub,.7));if(!/∩/.test(t))put(c,txt(t,1.8,{color:'#6c7275'}),0,2,2.1);else put(c,txt('AV',1.8,{color:'#6c7275'}),-7,2,2.1);B(c,257.4,9.4,z);k.extra('open',c,true);P('covers',c,{zoom:9})}
  if(big){const f=k.group(root,238*U,80*U,-45.6*U);f.rotation.set(-.2,PI,0,'YXZ');put(f,rbox(22,12,.4,1.6,m3),0,2,-.4);const g=new T.Group;g.add(k.frame(14.6*U,6.8*U,2.4*U,.6*U,.4*U,met));put(g,box(13,5.4,.3,slotM),0,0,.2);put(g,box(11.6,1.8,1.4,'#e8eaea'),0,1,.8);for(let i=0;i<4;i++)put(g,box(1.4,.3,.9,gold),-4+i*2.7,.1,1.2);put(f,g,0,3,.1);P('host',g,{zoom:8});
   const cv=new T.Group;cv.add(rbox(23,13,1.6,1.6,m1));put(cv,txt('HOST',2.2,{color:'#6c7275'}),2,0,1.7);put(f,cv,0,2,.2);k.extra('open',cv,true);P('host',cv,{zoom:8})}}

 /* ---------- handle unit ---------- */
 {const H=k.group(root);((root)=>{const fc=n=>k.face(root,n,0,0,0),FL=fc('left'),FT=fc('top'),L=(o,x,y,z)=>put(FL,o,x,y,z),TP=(o,x,y,z)=>put(FT,o,x,-z,y),tag=o=>{root.add(o);return o};
  const out=[[113,160],[152,160],[205,160],[226,158.4],[237,152.6],[244.4,143],[247,132],[244.4,122],[239,115.6],[230,111.4],[204,104],[203,103.2],[172,103.2],[170,100],[168,98.6],[142,98.6],[133,99.6],[127,106.6],[115.6,125.4],[112,128]],hole=[[143,104.6],[171,104.6],[227,119.4],[234.6,124],[236.6,132.6],[233,142.4],[224,147],[214,146],[196,141.6],[176,139.9],[156.6,139.8],[153,143],[148.6,146.2],[142,147],[134,144],[129.6,136.4],[130,130],[134,122],[139,110]];
  const sh=poly(fillet(out,3.4));sh.holes.push(poly(fillet(hole,4)));const g=new T.ExtrudeGeometry(sh,{depth:22*U,bevelEnabled:true,bevelThickness:2.4*U,bevelSize:2*U,bevelOffset:-2*U,bevelSegments:4,curveSegments:8});g.translate(0,0,-11*U);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/U,y=p.getY(i)/U;let f=1-.27*Math.max(0,Math.min(1,(x-206)/26));if(x<150&&y<126)f*=1-.24*Math.max(0,Math.min(1,(124-y)/16));p.setZ(i,p.getZ(i)*f)}g.computeVertexNormals()}
  const bar=k.mesh(g,m1);root.add(bar);
  tag(stack([[171,-13],[171,13],[204,14],[206,10],[206,-10],[204,-14]],[[99.2,1.02],[100.4,1],[103,.92]],m1,188));tag(stack([[176,-8],[176,8],[200,8],[200,-8]],[[98.6,1],[100,1]],mG,188));
  {const s=new T.Group;s.add(cyl(9.4,5.4,mG));s.add(k.group(s));for(let i=0;i<52;i++){const a=i/52*2*PI,b=box(.55,.9,5,mG);b.position.set(Math.cos(a)*9.5*U,Math.sin(a)*9.5*U,2.7*U);b.rotation.z=a;s.add(b)}const c=box(15,1.4,.3,slotM);put(s,c,0,0,5.35);TP(s,156.8,104.8,0);P('hscrew',s,{turn:1,zoom:8,n:[0,-1,.35]})}
  {const s=new T.Group;s.add(ring(5,3.2,.8,mG));s.add(cyl(3.2,.3,slotM));put(s,ring(3.8,2.9,.5,met),0,0,.3);TP(s,195,159.8,0);P('acc',s,{zoom:8});for(const x of [157.4,217])TP(cyl(2.4,.5,m3),x,159.6,0)}
  /* front box */
  const PLN=[[40.4,-12],[42,-15.6],[50,-22.6],[53,-23.7],[111,-23.7],[116.4,-19],[116.4,19],[111,23.7],[53,23.7],[50,22.6],[42,15.6],[40.4,12]];tag(stack(PLN,[[125.6,.86],[130,1],[160,1],[164,.9]],m1,78));for(const y of [132.8,157.2])tag(stack(PLN,[[y-.2,1.004],[y+.2,1.004]],m3,78));
  for(let i=0;i<9;i++)TP(box(17,.7,.6,m3),57,163.9,-6.4+i*1.6);
  tag(stack([[66,-15],[66,15],[104,15.4],[111,18],[111,-18],[104,-15.4]],[[163,1],[165.8,.97]],m1,88));
  {const s=new T.Group;s.add(rbox(28,20.6,.6,.8,m2));put(s,box(24,14,.3,met),0,0,.6);for(const q of [-1,1]){put(s,box(28,1.5,2.4,mG),0,q*9.6,1.6);put(s,box(28,4,.8,mG),0,q*8.4,2.8)}for(const x of [-10.4,9.6])for(const z of [-3,3])put(s,k.screw(1.7*U),x,z,.75);TP(s,80,165.6,0);P('shoe',s,{zoom:9})}
  /* control deck, sloping down to the rear */
  const DP=[[93,-14.6],[100,-12],[112,-13.6],[124,-15],[134,-16.6],[143,-13.4],[149,-9],[152.4,-4],[153,0],[152.4,4],[149,8.6],[143,12],[134,14.6],[124,15],[112,14],[100,12],[93,14.6]],top=x=>x<99?164+(x-93)*.95:169.9-(x-99)*.142;tag(stack(DP,[[158.6,1.01],[x=>top(x)-1.6,1],[top,.95]],m1,124));
  const f=k.group(root,99*U,169.9*U,0);f.rotation.z=-Math.atan(.142);const t=k.face(f,'top'),S=(o,x,z,y=0)=>put(t,o,(x-99)*1.01,-z,y);
  {const a=new T.Group;a.add(rbox(6.6,12,1.4,1.6,k.mat('#c9d3d8',{roughness:.25,emissive:'#24323c'})));S(a,102.6,.4,-.3);P('handletally',a,{zoom:8})}
  {S(rbox(4.6,22,.3,2.2,m3),116,0);const a=new T.Group;a.add(rbox(3,5,1.4,1.2,mG));for(const d of [-.7,.7])put(a,box(2.4,.3,.2,W),0,d,1.4);S(a,116,-7,.2);P('hzoomspd',a,{zoom:7});['L','M','H'].forEach((c,i)=>S(txt(c,1.5),120,-7.4+i*6.6,.12));S(txt('ZOOM',1.3),110.4,2.4,.12)}
  {const r=new T.Group;r.add(cyl(8,1.6,m2));put(r,cyl(5.2,3,btnM),0,0,0);put(r,cyl(1.5,.3,k.mat('#b80d18',{emissive:'#a00810'})),0,0,3);S(r,132.6,-9);P('handlerec',r,{press:1,zoom:7});const h=new T.Group;for(let i=0;i<8;i++){const a=-.5+i*.17,b=box(.9,2.6,3,mG);b.position.set(Math.sin(a)*9*U,Math.cos(a)*9*U,0);b.rotation.z=-a;h.add(b)}S(h,132.6,-9);P('hold',h,{zoom:7,turn:1});S(txt('REC',1.4),122,-12.6,.1);S(txt('HOLD',1.4),144,-9,.1)}
  {const z=new T.Group;z.add(rbox(20.6,7.4,.5,1,m3));const q=stack([[-8.4,-3],[-8.4,3],[8.4,3],[8.4,-3]],[[x=>.4,1],[x=>1.6+Math.abs(x)*.14,1],[x=>2.2+Math.abs(x)*.14,.92]],btnM,0);q.rotation.x=PI/2;z.add(q);put(z,txt('T',2.2),-4.6,0,3.1);put(z,txt('W',2.2),4.6,0,3.1);S(z,132.2,7);P('handlezoom',z,{press:1,zoom:7})}
  /* audio panel under the hinged cover */
  const Z=23.8;L(rbox(52.4,23.4,.3,.6,m2,0),79.4,144.8,Z-.05);
  const sw=(id,x,y,n,at,h)=>{L(h?rbox(6.8,3,.25,1.4,slotM,0):rbox(3,n*2.4+.8,.25,1.4,slotM,0),x,y,Z+.25);const g=new T.Group;g.add(cyl(1.3,1.6,mG));put(g,h?box(.3,1.8,.15,W):box(1.8,.3,.15,W),0,0,1.6);L(g,h?x+at:x,h?y:y+at,Z+.3);P(id,g,{zoom:5})};
  sw('ch1in',56.8,145.4,3,2.2);sw('ch2in',66.6,145.4,3,-2.2);sw('input1',76.2,145.4,3,0);sw('input2',86,145.4,3,2.2);sw('ch1auto',99.4,150.6,0,-1.6,1);sw('ch2auto',99.4,140.4,0,1.6,1);
  const tx=(s,x,y,h=1.35)=>L(txt(s,h),x,y,Z+.35);tx('CH-1',56.8,152.2);tx('CH-2',66.6,152.2);tx('INT\nINPUT1\nINPUT2',61.7,145.4,1);tx('AUDIO INPUT',81.2,152.2);tx('LINE\nMIC\nMIC+48V',81.1,145.4,.95);tx('INPUT1',76.2,138.8);tx('INPUT2',86,138.8);tx('AUTO  MANU',99.4,153.8,1.15);tx('AUDIO\nSELECT',99.4,145.6,1.15);tx('AUTO  MANU',99.4,136.8,1.15);
  for(const [id,y,l] of [['ch1knob',151.4,'CH-1 ▸'],['ch2knob',138.4,'CH-2 ▸']]){const g=new T.Group;const w=cyl(6.8,3,rub);g.add(w);for(let i=0;i<34;i++){const a=i/34*2*PI,b=box(.5,.7,3,mG);b.position.set(Math.cos(a)*6.8*U,Math.sin(a)*6.8*U,1.5*U);b.rotation.z=a;g.add(b)}put(g,cyl(4.6,3.6,btnM),0,0,0);put(g,txt(l,1.35),0,0,3.7);L(g,112.4,y,Z-2.4);P(id,g,{turn:1,zoom:5.5})}
  for(const x of [64.4,97.6])L(rbox(11,4,1.6,1.2,mG),x,159.6,Z-.6);
  const lidM=new T.MeshStandardMaterial({color:'#2a2017',transparent:true,opacity:.34,roughness:.12,metalness:.2});const lid=()=>{const g=new T.Group,q=rbox(52.6,24,1,1,mG,0);q.traverse(o=>{if(o.isMesh)o.material=lidM});g.add(q);put(g,rbox(20,3.4,1.4,.8,mG),0,-13.4,0);return g};
  {const a=lid();L(a,79.4,144.8,Z+2);k.extra('lid',a,true);P('lid',a,{zoom:8});const h=k.group(FL,79.4*U,159.6*U,(Z+1)*U);const b=lid();b.position.y=-13.4*U;h.rotation.x=-2.75;h.add(b);k.extra('lid',h);P('lid',b,{zoom:8})}
  /* microphone inputs */
  {const XB=[[-20,157.6],[-28,156.4],[-44.6,146.6],[-29.6,115.4],[-14,121],[-9,126],[-20,130]];tag(flat([sect(53,XB.map(([z,y])=>[z+1,y])),sect(54.4,XB),sect(107.6,XB),sect(109,XB.map(([z,y])=>[z+1,y]))],m1));
   const q=k.group(root,81*U,131*U,-37.2*U);q.rotation.set(Math.atan2(15,31.2),PI,0,'YXZ');const X=(o,x,y,z=0)=>put(q,o,-(x-81),y,z);X(rbox(54,33,.4,4,m2),81,0,-.2);
   for(const [id,x,n] of [['xlr1',69.6,'INPUT 1'],['xlr2',93.4,'INPUT 2']]){const g=new T.Group;g.add(k.xlr(3,{r:10.6*U,a:PI*1.5,m:m2}));put(g,rbox(7,4,2,1,met),0,10,.5);X(g,x,1.4,.2);P(id,g,{zoom:8});X(txt(n,1.7),x,-12.6,.3)}for(const [x,y] of [[81.6,12.6],[106,-11],[82,-11.6],[57.4,12.6]])X(k.screw(1.2*U),x,y,.2);
   for(const [a,b] of [[79,92]]){const c=side([[a,121],[b,121],[b,110],[a,110]],1.2,mG,.2);c.position.z=-20*U;root.add(c)}
   const c=new T.Group;root.add(c);const h=skin([[-34,146],[-38,146.4],[-41,144],[-41.6,139.6],[-39.6,136.4],[-36.6,136]].map(([z,y])=>[[110,y,z],[116,y,z],[116,y-.9,z-.5],[110,y-.9,z-.5]]),mG,3);c.add(h);P('clamp',c,{n:[.2,0,-1],zoom:8,at:[113*U,141*U,-41*U]})}
  /* microphone holder */
  {const h=new T.Group;root.add(h);const r=ring(18.6,14.4,33,m1);r.rotation.y=PI/2;put(h,r,64.4,167.4,-62.6);h.add(flat([sect(64.4,[[-46,176.6],[-40,174],[-30.6,172.4],[-30,163.4],[-40,162],[-46,158.6],[-49,167]]),sect(97.4,[[-46,176.6],[-40,174],[-30.6,172.4],[-30,163.4],[-40,162],[-46,158.6],[-49,167]])],m1));h.add(flat([sect(67,[[-23,159.4],[-38,159.4],[-40.4,156],[-40.4,148],[-34,150],[-23,156]]),sect(95,[[-23,159.4],[-38,159.4],[-40.4,156],[-40.4,148],[-34,150],[-23,156]])],m1));h.add(flat([sect(67,[[-31,158],[-31,164],[-38,164],[-38,158]]),sect(95,[[-31,158],[-31,164],[-38,164],[-38,158]])],m1));
   put(h,box(33.2,.5,17,slotM),80.9,167.4,-39);for(let i=0;i<4;i++)for(let j=0;j<6;j++){const a=.5+j*1.02+(j>2?.2:0),b=box(3,1.2,4,rub);b.position.set((69+i*8)*U,(167.4+Math.sin(a)*13.9)*U,(-62.6+Math.cos(a)*13.9)*U);b.rotation.x=-a+PI/2;h.add(b)}const hg=cyl(2.6,33,mG);hg.rotation.y=PI/2;put(h,hg,64.4,167.4,-80.4);P('micholder',h,{n:[0,.3,-1],zoom:10,at:[81*U,167*U,-80*U]});
   const n=new T.Group;n.add(cyl(5.4,10,mG));put(n,cyl(6,8.4,met),0,0,8.2);for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.6,.6,8,met);b.position.set(Math.cos(a)*6*U,Math.sin(a)*6*U,12.4*U);n.add(b)}TP(n,81,173.6,-41.6);P('micknob',n,{turn:1,zoom:7})}
  /* supplied microphone in its windshield, with the cable to INPUT 1 */
  {const g=new T.Group;root.add(g);const foam=DK('#0c0c0d',.98,.3),Y=167.2,Z=-63.2;
   g.add(lathe([[-51.1,0],[-51.1,13],[-50.4,16.6],[-48,18.6],[-45,19.3],[52,22.2],[59,22.3],[62.4,20.6],[64,17],[64,0]],foam,Y,Z));
   g.add(lathe([[60,10.4],[101,10.4],[101,9.4],[103,9.4],[103,0]],m2,Y,Z));for(let i=0;i<5;i++)g.add(lathe([[102+i*4.2,0],[102+i*4.2,9.2-i*1.1],[105+i*4.2,8.9-i*1.1],[105.4+i*4.2,7.8-i*1.1],[106.2+i*4.2,7.7-i*1.1],[106.2+i*4.2,0]],rub,Y,Z));
   const pt=(l)=>[69.6,132.26-.434*l,-37.81-.901*l],dir=(l,r,m,t)=>{const o=k.cyl(r*U,l*U,m,t!=null?{top:t*U}:{});return o};
   const q=k.group(g,69.6*U,132.26*U,-37.81*U);q.rotation.set(Math.atan2(15,31.2),PI,0,'YXZ');put(q,dir(22,8.6,silver),0,0,2);put(q,dir(2,9.2,m2),0,0,20);put(q,dir(16,8.8,m2,6.4),0,0,22);for(let i=0;i<4;i++)put(q,dir(2.6,5.8-i*.5,rub,5.3-i*.5),0,0,38+i*3);
   const e=pt(50);g.add(k.cable([[121,Y,Z],[129,165,-63],[134,158,-59],[128,147,-50],[116,141,-43.4],[108,135,-44],[112,118,-52],[100,104.5,-66],[82,100,-82],[70,102.5,-91],[69.6,106.6,-92],[e[0],e[1],e[2]-.4]].map(p=>p.map(v=>v*U)),2*U,DK('#0a0a0b',.6)));
   k.extra('mic',g);P('mic',g,{n:[-.5,0,-1],zoom:14,at:[10*U,Y*U,(Z-20)*U]})}
  })(H);k.extra('handle',H)}
 /* ---------- underside ---------- */
 /* plate with two screw holes and the rotation prevention hole between them, as sketched on pages 20 and 29 */
 {const g=new T.Group;g.add(rbox(50,24,.8,2,m3));for(let i=0;i<13;i++)put(g,box(.7,22,.3,mG),-22+i*3.6,0,.75);for(const x of [-15,15]){put(g,cyl(8.4,.6,m2),x,0,.8);put(g,ring(6.6,4.2,.5,met),x,0,1.3);put(g,cyl(4.2,.2,slotM),x,0,1.3)}put(g,cyl(2.4,.25,slotM),0,0,1);UN(g,194,.6,0);P('tripod',g,{zoom:11})}
}
