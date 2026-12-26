/* 3D model of the JVC GY-HMZ1.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front edge of the hood (0) to the rear (186),
   y up from the feet (0) to the shoe (66), z from the middle, positive on the monitor side. The audio unit reaches from x -48 to 154 high.
   Overall sizes from page 132 of the manual (102 x 66 x 186 mm, with audio unit 134 x 154 x 234 mm). The LCD side is measured from a photo,
   the other sides follow the small drawings on pages 7, 121 and 122. */
const U=1/25,OX=93,OY=40,CY=33;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),m1=DK('#101113',.55),m2=DK('#0a0b0c',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#17191b',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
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


 const fil=fillet,V3=(x,y,z)=>new T.Vector3(x*U,y*U,z*U);
 const tint=(id,o,x)=>P(id,o,x);
 /* section of the front part, seen from the front: [z,y] */
 const HS=fil([[-31,60],[31,60],[51,46],[51,21],[33,3.6],[-33,3.6],[-51,21],[-51,46]],5),sc=(p,a,b,cy=32)=>p.map(([z,y])=>[z*a,cy+(y-cy)*b]);
 /* ---------- hood ---------- */
 {const g=new T.Group;root.add(g);const add=o=>{g.add(o);return o};
  const slant=(d)=>(x,y,z)=>[x+d*Math.max(0,1-Math.abs(y-32)/30)*-1,y,z];
  const open=fil([[-37,51],[37,51],[43.4,44],[43.4,20],[37,13],[-37,13],[-43.4,20],[-43.4,44]],9);
  /* outer shell and front rim with an oblong opening */
  const wall=(rings,m)=>{const pos=[],n=rings[0].length,q=(...a)=>a.forEach(p=>pos.push(...p));for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const a=rings[i][j],b=rings[i][(j+1)%n],c=rings[i+1][j],d=rings[i+1][(j+1)%n];q(a,c,b,b,c,d)}return mesh(pos,null,m)};
  add(wall([sect(1.2,HS),sect(26,sc(HS,.985,.985)),sect(30,sc(HS,.93,.95))],m1));
  add(wall([sect(1.2,HS),sect(.2,sc(HS,.985,.98)),sect(0,open)],m1));
  add(wall([sect(0,open),sect(9,sc(open,.965,.95))],m3));
  for(const s of [-1,1])for(let i=0;i<4;i++){const o=rbox(2,27,.5,1,slotM,.1);put(s>0?FL:FR,o,s>0?6+i*4.1:-(6+i*4.1),33.5,50.9-i*.05)}
  /* glass front with two windows */
  const pl=poly(sc(open,.98,.965).map(([z,y])=>[-z,y]));for(const s of [-1,1]){const w=fil([[-13,45],[7,45],[13,39],[13,20],[-13,20]].map(([a,y])=>[s*17+a,y]),1.6);pl.holes.push(poly(w))}
  const fp=k.mesh(new T.ExtrudeGeometry(pl,{depth:1*U,bevelEnabled:false,curveSegments:12}),DK('#0c0d10',.18,.9));FN(fp,9.6,0,0);
  for(const s of [-1,1]){const w=fil([[-13,45],[7,45],[13,39],[13,20],[-13,20]].map(([a,y])=>[(s*17+a)*U,y*U]),1.6*U);FN(k.cable([...w,w[0]].map(([a,y])=>[a,y,0]),.45*U,mG),8.8,0,0);
   FN(box(27,26,.4,m3),26,32.5,-s*17);}
  for(const s of [-1,1]){const z=s*17;const gl=new T.Mesh(new T.SphereGeometry(13*U,40,20,0,2*PI,0,.92),new T.MeshStandardMaterial({color:'#06070c',metalness:.6,roughness:.06,envMapIntensity:1}));gl.rotation.z=PI/2;put(root,gl,15+13,33,z);const r=lathe([[17,10.2],[16.4,11.6],[24,12.4]],m2,33,z);P('lens',gl,{n:[-1,0,0],zoom:9,at:[12*U,33*U,0]})}
  for(const s of [-1,1]){const c=new T.Group;c.add(rbox(25.4,24.6,.8,1.6,m2));for(const y of [-6,0,6])put(c,box(24,.25,.2,m3),0,y,.8);FN(c,14.2,32.5,s*17);k.extra('cover',c);P('cover',c,{n:[.1,.1,1],zoom:10})}
  FN(txt('3D TWIN HD LENS GT',2,{color:'#c4c9ca'}),8.45,48.2,0);FN(txt('SYNCHRONIZED 5x / 10x OPTICAL ZOOM',1.5,{color:'#c4c9ca'}),8.45,16.2,8);
  k.part('lens',fp,{n:[-1,0,.3],zoom:12});
  /* stereo microphones left and right, remote sensor low in the middle */
  for(const s of [-1,1]){const mp=k.plate(fil([[44.6,43],[47.6,42],[48.4,30],[47.6,21],[44.6,20]],1.4).map(([z,y])=>[s*z*U,y*U]),.7*U,DK('#1c1e20',.8),.15*U);const c=new T.Group;c.add(mp);for(let i=0;i<9;i++)for(const q of [45.8,47.2])put(c,cyl(.42,.15,slotM),s*q,22.6+i*2.3,.75);FN(c,.6,0,0);P('mic',c,{n:[.2,.1,1],zoom:10})}
  const rs=rbox(9,2.4,.5,1.1,k.mat('#1c0f12',{roughness:.15}));FN(rs,.5,8.6,-0);P('sensorf',rs,{zoom:9});
  P('hood',g,{n:[-1,.2,.5],zoom:13})}

 /* ---------- part behind the hood ---------- */
 {const S1=fil([[-30,58.6],[30,58.6],[43.6,48],[43.6,14],[34,6],[-34,6],[-47,16],[-47,46]],5);
  tag(flat([sect(29.4,sc(S1,.97,.98)),sect(31,S1),sect(63.6,S1),sect(64.6,sc(S1,.985,.985)),sect(65.6,S1),sect(88,S1)],m1));
  /* F1.2 plate */
  const pl=side(fil([[31.4,48.7],[49.6,48.7],[51.6,44.6],[49.8,30],[51.4,13.6],[49.8,11.7],[31.4,11.7]],1.4),4.4,m2,.8);pl.position.z=41.6*U;tag(pl);L(txt('F1.2',4.4,{color:'#d8b36a'}),39.4,31.4,46.9);L(txt('SUPER\nBRIGHT LENS',1.25,{color:'#d8b36a'}),39.4,26.4,46.9);
  /* hinge */
  const hg=side(fil([[74.6,45.4],[86.4,45.4],[86.4,12.8],[74.6,12.8]],1.2),4,m2,.5);hg.position.z=41.8*U;tag(hg);
  /* same plate on the grip side with the switch of the lens cover */
  const pr=side(fil([[31.4,49],[52,49],[57,40],[57,20],[52,11],[31.4,11]],2),3,m2,.8);pr.position.z=-49.4*U;tag(pr);
  R(rbox(9,17,.5,3.6,m3),46,31,-49.5);const s=new T.Group;s.add(rbox(7.6,9.4,2.4,2.2,mG));for(const y of [-2.4,-.8,.8,2.4])put(s,box(6,.5,.5,m3),0,y,2.4);R(s,46,33.6,-49.9);P('coversw',s,{zoom:8});
  /* cover of the microphone terminal */
  const jk=new T.Group;jk.add(ring(3.4,1.8,.8,mG));jk.add(cyl(1.8,.1,slotM));R(rbox(11,11,.2,1.6,m3),70,15.6,-46.7);R(jk,70,15.6,-46.9);P('micin',jk,{zoom:6});const c=new T.Group;c.add(rbox(13,13,1.2,2,m2));put(c,txt('MIC',2),0,1,1.3);R(c,70,15.6,-46.9);k.extra('open',c,true);P('micin',c,{zoom:7})}

 /* ---------- main body: rear half ---------- */
 const G0=[[-20,59],[-34,56.6],[-44,49],[-48,38],[-48,22],[-44,10],[-34,4.6],[-10,3.8],[-10,59]],grip=(x,a,b)=>sect(x,fil(G0,7).map(([z,y])=>[z<-10?-10+(z+10)*a:z,30+(y-30)*b]));
 const CZ=5,CR=28,arch=(x,r,yb=4.4)=>{const p=[];for(let i=0;i<=30;i++){const a=i/30*PI;p.push([x,33+Math.sin(a)*r,CZ+Math.cos(a)*r])}p.push([x,yb,CZ-r],[x,yb,CZ+r]);return p};
 {tag(skin([grip(86,.94,.95),grip(90,1,1),grip(150,1,1),grip(170,.97,.98),grip(178,.9,.94),grip(182,.8,.88),grip(183.4,.6,.8)],m1,3));
  tag(flat([arch(86,CR),arch(180.6,CR),arch(182.6,CR-1.6),arch(183,CR-3.2)],m2));
  /* fine lengthwise grooves on the monitor half of the top */
  const l=[];for(let i=0;i<17;i++){const a=.28+i*.085;l.push([92,.5,.9,new T.Matrix4().makeTranslation(133*U,(33+Math.sin(a)*(CR+.15))*U,(CZ+Math.cos(a)*(CR+.15))*U).multiply(new T.Matrix4().makeRotationX(-a+PI/2))])}tag(many(l,m1));
  /* silver-black step beside the grooves */
  tag(k.cable([[88,60.6,-1],[120,61.4,-2],[140,60.4,-9],[160,60.6,-13],[178,58,-16]].map(p=>p.map(v=>v*U)),1*U,m1));
  tag(stack(fil([[76,-16],[76,20],[93,20],[93,-16]],2),[[57,1],[61.6,1],[62.4,.97]],m2,84,2));
  const s=new T.Group;s.add(rbox(17,20,.5,.8,m3));for(const q of [-1,1]){put(s,box(16,1.3,2.8,mG),0,q*9.6,.4);put(s,box(16,3.4,.9,mG),0,q*8.4,2.7)}for(const q of [-3.4,3.4])put(s,cyl(1.1,.3,met),-4,q,.5);TP(s,84.5,62.2,2);P('shoe',s,{zoom:8,n:[-.3,-1,.7]})}

 /* ---------- grip side ---------- */
 {/* battery cover */
  const bay=new T.Group;bay.add(rbox(64,34,.3,2,'#0b0c0e'));R(bay,126,32,-47.9);const bt=new T.Group;bt.add(rbox(58,29,1.2,2.4,DK('#2c3033',.6)));put(bt,txt('BN-VF823',3.4),0,3,1.3);put(bt,txt('7.2 V',2.6),0,-4,1.3);R(bt,126,32,-48.1);P('battery',bt,{zoom:9});
  const bc=new T.Group;const cv=side(fil([[92,50],[99,52.6],[154,52.6],[160,47],[160,15],[155,11],[92,11]],4),2.4,m1,.8);cv.position.z=-50.4*U;bc.add(cv);root.add(bc);const bl=k.face(bc,'right',0,0,0);put(bl,rbox(3.2,33,.8,.8,m2),-94.6,31,50.4);put(bl,txt('▼BATT.',2.2),-146,49.6,50.5);put(bl,box(60,.3,.12,m3),-126,43,50.45);k.extra('open',bc,true);P('battcover',bc,{n:[0,.1,-1],zoom:11,at:[126*U,32*U,-50*U]});
  /* zoom lever and SNAPSHOT */
  const tf=at3(152,58.8,-24);tf.rotation.x=-.2;const f=k.face(tf,'top',0,0,0);put(f,rbox(17,14,.6,2.4,m3),0,0,0);const z=new T.Group;z.add(rbox(12,11,1.8,1.8,btnM));for(let i=0;i<5;i++)put(z,box(.7,9,.7,mG),-4+i*2,0,1.8);put(z,txt('W',1.8),4.8,7.2,-.9);put(z,txt('T',1.8),-4.8,7.2,-.9);put(f,z,0,0,.5);P('zoom',z,{zoom:7});
  const sf=at3(167.6,56.9,-25);sf.rotation.set(-.24,0,-.1);const h=k.face(sf,'top',0,0,0);put(h,cyl(6.8,.8,m3),0,0,0);const sb=cyl(5.6,2.4,mG);put(h,sb,0,0,.6);put(h,txt('SNAPSHOT',1.3),0,-8.4,.7);P('snapshot',sb,{press:1,zoom:7});
  /* headphone socket and cover at the rear corner */
  const hf=at3(181.6,49.4,-31.4,PI/2+.34,-.3);{const j=new T.Group;j.add(ring(3.2,1.8,.7,mG));j.add(cyl(1.8,.1,slotM));put(hf,rbox(12,12,.2,2,m3),0,0,.6);put(hf,j,0,0,.8);P('phones',j,{zoom:6});const c=new T.Group;c.add(rbox(13.4,13.4,1.6,3,m2));put(c,txt('∩',4),0,.4,1.7);put(hf,c,0,0,.9);k.extra('open',c,true);P('phones',c,{zoom:7})}
  /* START/STOP with ridged grip on a raised corner */
  const rf=at3(183.4,33,-37.6,PI/2+.5);rf.add(rbox(20,16,2.4,3,m2));for(let i=0;i<5;i++)for(const q of [-7.6,-5.4])put(rf,cyl(.55,.5,mG),q,-5+i*2.5,2.4);const rb=rbox(8,12.4,2.4,2.4,mG);put(rf,rb,3.6,0,2.2);put(rb,rbox(2.6,7.4,.4,1.2,m3),0,0,2.4);put(rf,txt('START\n/STOP',1.4),3.6,-10.6,.2);P('rec',rb,{press:1,zoom:7});
  /* belt with pad */
  const g=new T.Group;root.add(g);const pad=[[84,28,46,-51],[90,24,47,-55],[102,17,46,-61],[118,12,45,-64.6],[136,10,44,-65],[152,11,42,-62.4],[164,15,40,-57]],mk=(f,h,o)=>pad.map(([x,b,q,z])=>oval(x,h,(q-b)/2-f,(q+b)/2,z-o,4,40));g.add(skin(mk(0,1.8,1),DK('#0b0c0d',.85),3));g.add(skin(mk(3,1.8,2.2).slice(1,6),DK('#151619',.7,.6),3));
  g.add(strap([[162,27,-58.4],[170,26,-54],[175,24,-47.6]],[[.2,1],[.5,1],[1,.3]],13));g.add(strap([[86,37,-51],[82,37,-48.6],[79,37,-46]],[[-.2,1],[-.5,1],[-.6,1]],13));
  P('strap',g,{n:[0,0,-1],zoom:12,at:[125*U,28*U,-66*U]})}

 /* ---------- rear panel ---------- */
 {const RX=183;const on=(o,z,y,d=0)=>B(o,RX+d,y,z);
  const dc=(r)=>{};on(ring(CR-2.4,CR-3.4,.3,m3),CZ,33);
  /* 3D button in the middle, others around it; angles as in the drawings on pages 121 and 122 */
  on(ring(9.4,7.8,.6,m3),CZ,32);const b3=new T.Group;b3.add(cyl(7.6,1.8,mG));put(b3,txt('3D',4.6),0,0,1.9);on(b3,CZ,32,.1);P('btn3d',b3,{press:1,zoom:6.5});
  const cir=(id,deg,l,z)=>{const a=deg*PI/180,g=new T.Group;g.add(cyl(3.9,1.6,btnM));put(g,typeof l=='string'?txt(l,l.length>3?1.5:2.1):l,0,0,1.7);const x=CZ-Math.cos(a)*17.6,y=33+Math.sin(a)*17.6;on(ring(5,4.1,.5,m3),x,y);on(g,x,y,.1);P(id,g,{press:1,zoom:5.5})};
  const ic=new T.Group;{const w=k.mat(W);put(ic,box(2.2,1.5,.12,w),-1.4,0,0);put(ic,cyl(.6,.12,w),-1.9,1.1,0);put(ic,cyl(.6,.12,w),-.8,1.1,0);const s=box(.22,2.6,.12,w);s.rotation.z=-.4;put(ic,s,.35,0,0);put(ic,rbox(1.9,1.4,.12,.3,w,0),1.8,0,0);put(ic,cyl(.4,.2,m3),1.8,0,0)}
  cir('adj',203,'ADJ');cir('info',161,'INFO');cir('user',119,'USER');cir('vs',77,ic);cir('iauto',30,'M/A');
  const sr=cyl(2.3,.7,k.mat('#1c0f12',{roughness:.15}));on(ring(3,2.3,.6,m3),CZ-17.4,29.6);on(sr,CZ-17.4,29.6);P('sensorr',sr,{zoom:6});
  /* lamps on the rim at the top */
  for(const [id,z,y,c] of [['access',CZ+5,59.4,'#3a1614'],['charge',CZ-3.4,59.7,'#174a24']]){const o=cyl(.95,.4,k.mat(c,id=='charge'?{emissive:'#0d5a22',emissiveIntensity:.6}:{}));on(o,z,y,-.2);P(id,o,{zoom:6,n:[0,.5,1]})}
  /* control dial, lying across */
  on(rbox(15,11,.3,1.6,m3),CZ+18.4,11.4,.05);const d=new T.Group;root.add(d);{const c=k.cyl(4.6*U,9*U,rub);c.rotation.y=0;d.add(c);for(let i=0;i<26;i++){const a=i/26*2*PI,b=box(.55,.7,8.6,mG);b.position.set(Math.cos(a)*4.6*U,Math.sin(a)*4.6*U,4.5*U);b.rotation.z=a;d.add(b)}}put(root,d,181.6,11.4,CZ+14);P('dial',d,{n:[1,0,.4],zoom:6,at:[184*U,11.4*U,(CZ+18)*U]});
  /* HDMI and DC under a cover */
  on(rbox(33,15,.2,1.6,m3),-7.4,11.6);{const h=new T.Group;h.add(k.plate([[-5.4,1.4],[-5.4,-.6],[-4.2,-1.8],[4.2,-1.8],[5.4,-.6],[5.4,1.4]].map(p=>p.map(v=>v*U)),.8*U,met,.1*U));put(h,box(8.4,1.6,.2,slotM),0,0,.8);on(h,0,11.6,.2);P('hdmi',h,{zoom:6});const c=new T.Group;c.add(ring(3.6,2.5,.8,mG));c.add(cyl(2.5,.2,slotM));put(c,cyl(.6,1.2,met),0,0,.2);on(c,-16.4,11.6,.2);P('dc',c,{zoom:6})}
  {const c=new T.Group;c.add(rbox(34,16,1.5,2,m2));put(c,txt('HDMI',2),-6.6,0,1.6);put(c,txt('DC',2),9.2,0,1.6);put(c,rbox(8,1.4,.5,.6,m3),0,-7.4,1);on(c,-7.4,11.6,.2);k.extra('open',c,true);P('rcover',c,{zoom:7.5})}}

 /* ---------- bay behind the monitor ---------- */
 {const Z=36.4;tag(side(fil([[87,55],[176,55],[181,49],[181,6],[176,4],[87,4]],4),4,m2,.5)).position.z=32.2*U;
  const sp=new T.Group;for(let i=0;i<4;i++)for(let j=0;j<5;j++)put(sp,cyl(.7,.12,slotM),-3.3+i*2.2,-4.4+j*2.2,0);L(sp,113,44,Z);P('speaker',sp,{zoom:7});
  for(let i=0;i<4;i++)tag(k.cable([-1,-.5,0,.5,1].map(a=>[(86+i*2+Math.cos(a)*10)*U,(30+Math.sin(a)*24)*U,(Z+.1)*U]),.3*U,m3));
  L(ring(5.6,4.7,.5,m3),163,41,Z);const pw=new T.Group;pw.add(cyl(4.4,1.3,btnM));put(pw,k.mesh(new T.TorusGeometry(1.7*U,.25*U,8,24,PI*1.6),k.mat(W)),0,0,1.3);pw.children[1].rotation.z=PI*.7;put(pw,box(.5,1.9,.2,W),0,1.7,1.3);L(pw,163,41,Z);P('power',pw,{press:1,zoom:6});
  L(rbox(3,10,.6,1.4,m3),170,26,Z);
  /* card slot */
  L(rbox(32,9.4,.2,1,m3),124,12,Z);const sl=new T.Group;sl.add(k.frame(26*U,4*U,1*U,.6*U,.5*U,mG));put(sl,box(24,2.1,1.6,k.mat('#24488c')),0,0,.1);L(sl,124,12,Z+.1);P('sdslot',sl,{zoom:6.5});
  {const c=new T.Group;c.add(rbox(33,10.4,1.4,1.2,m2));put(c,txt('SD',2.4),0,0,1.5);L(c,124,12,Z+.1);k.extra('open',c,true);P('sdcover',c,{zoom:7})}
  /* USB and AV */
  L(rbox(22,9.4,.2,1,m3),160,11.4,Z);{const u=new T.Group;u.add(k.plate([[-3.6,1.5],[-3.6,-.4],[-2.8,-1.5],[2.8,-1.5],[3.6,-.4],[3.6,1.5]].map(p=>p.map(v=>v*U)),.9*U,met,.1*U));put(u,box(5.2,1.6,.2,slotM),0,0,.9);L(u,154,11.4,Z+.1);P('usb',u,{zoom:6});const a=new T.Group;a.add(ring(3,1.8,.8,k.mat('#c9b63a',{roughness:.5})));a.add(cyl(1.8,.1,slotM));L(a,165,11.4,Z+.1);P('av',a,{zoom:6})}
  {const c=new T.Group;c.add(rbox(23,10.4,1.4,1.2,m2));put(c,txt('USB',2),-5.6,0,1.5);put(c,txt('AV',2),5.4,0,1.5);L(c,160,11.4,Z+.1);k.extra('open',c,true);P('avcover',c,{zoom:7})}
  /* monitor */
  const pv=k.group(root,87.4*U,0,46.4*U);lcdPivot=pv;const PL=fil([[0,4.4],[92,4.4],[96.6,9],[98.6,20],[98.6,40],[97.6,51],[94,55.3],[0,55.3]],1.6),pn=side(PL,8.4,m1,1);pn.position.z=-8.4*U;{const p=pn.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)/U>52&&p.getZ(i)/U>5)p.setZ(i,(p.getZ(i)/U-1.8)*U);pn.geometry.computeVertexNormals()}pv.add(pn);P('lcdcover',pn,{zoom:12,n:[0,0,1],at:[49*U,30*U,0]});
  const f=k.face(pv,'left',0,0,0),X=(o,x,y,z=.15)=>put(f,o,x,y,z);X(txt('3D',7,{color:'#28a5e8'}),16.4,29.4);X(txt('FULL HD',3.9),43,29.2);X(txt('ProHD',3.4,{color:'#7b8285'}),18,12.6);X(txt('3D LCD MONITOR',2.1,{color:'#5d6366'}),56,12.2);
  const bk=k.face(pv,'right',0,0,-8.5*U);put(bk,rbox(92,46,.4,2.6,k.mat('#08090a',{roughness:.2})),-49,30,0);const sr2=k.screen(76*U,42.75*U,960,(g,w,h,st)=>drawScreen(g,w,h,st.cam));put(bk,sr2,-51,30,.5);P('lcd',sr2,{zoom:9,n:[0,0,1]})}

 /* ---------- underside ---------- */
 {tag(stack(fil([[45,-32],[45,30],[181,30],[181,-32]],4),[[1,.985],[4.6,1]],m2,113,-1));for(const [x,z] of [[52,-24],[52,24],[118,-26],[118,24],[156,-24],[170,24]])UN(cyl(2.2,1.2,rub),x,1.2,z);
  const g=new T.Group;g.add(rbox(25,16,.5,1.4,m3));put(g,ring(4.4,2.9,.7,met),-5,0,.5);put(g,cyl(2.9,.2,slotM),-5,0,.5);put(g,ring(3.6,2.2,.7,met),6,0,.5);put(g,cyl(2.2,.2,slotM),6,0,.5);UN(g,66,1,0);P('tripod',g,{zoom:8});for(let i=0;i<3;i++)UN(box(30,.5,.2,m3),160,1,-8+i*8)}

 /* ---------- audio unit ---------- */
 {const H=k.group(root,0,0,0);((root)=>{const fc=n=>k.face(root,n,0,0,0),FL=fc('left'),FR=fc('right'),FT=fc('top'),FF=fc('front'),FB=fc('rear'),L=(o,x,y,z)=>put(FL,o,x,y,z),R=(o,x,y,z)=>put(FR,o,-x,y,-z),TP=(o,x,y,z)=>put(FT,o,x,-z,y),FN=(o,x,y,z)=>put(FF,o,z,y,-x),B=(o,x,y,z)=>put(FB,o,-z,y,x),tag=o=>{root.add(o);return o};
  /* handle: outline measured from the photo of the monitor side */
  const out=[[26,126.4],[122,126],[131,123.4],[139,118],[142.6,113.6],[138,110.6],[126,110.4],[106,107],[97,109.8],[88,109],[83,104],[84.6,79],[88,74],[94.7,68.4],[94.7,64.6],[72,63.4],[40,63.6],[33,69],[21,86],[20,92]],
   hole=[[31.4,106],[35.4,110.4],[56,110.4],[62.6,107],[76,80.4],[73,73.4],[47,73.4],[41,77],[31,96]];
  const sh=poly(fil(out,4));sh.holes.push(poly(fil(hole,4)));const g=new T.ExtrudeGeometry(sh,{depth:20*U,bevelEnabled:true,bevelThickness:2.2*U,bevelSize:1.6*U,bevelOffset:-1.6*U,bevelSegments:4,curveSegments:8});g.translate(0,0,-8*U);
  {const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/U,x=p.getX(i)/U;let f=1;if(y<108&&y>74&&x>40)f=1-.25*Math.min(1,Math.min(108-y,y-74)/8);if(x>100)f*=1-.14*Math.min(1,(x-100)/40);p.setZ(i,2*U+(p.getZ(i)-2*U)*f)}g.computeVertexNormals()}
  const hb=tag(k.mesh(g,m1));P('handlebar',hb,{n:[0,.2,1],zoom:11,at:[90*U,118*U,12*U]});TP(cyl(2.6,.3,m3),70,126.2,2);TP(cyl(1.3,.3,m3),82,126.1,2);
  {const s=new T.Group;s.add(cyl(9.5,4.6,met));for(let i=0;i<54;i++){const a=i/54*2*PI,b=box(.5,.6,4,k.mat('#6d7376',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*9.5*U,Math.sin(a)*9.5*U,2.3*U);b.rotation.z=a;s.add(b)}put(s,box(15,1.5,.3,slotM),0,0,4.5);TP(s,54.6,73.6,2);P('hscrew',s,{turn:1,zoom:7,n:[0,.5,1]})}
  /* box */
  const AU=[[-20,121],[-20,92],[-14,86.6],[14,86.6],[22,90],[23,96],[23,116],[19,123.6],[-15,124]],a2=fil(AU,4),shr=(p,s)=>p.map(([z,y])=>[1+(z-1)*s,105+(y-105)*s]);
  tag(flat([sect(-46.4,shr(a2,.92)),sect(-44,shr(a2,.985)),sect(-41,a2),sect(28,a2),sect(30.6,shr(a2,.95))],m1));
  tag(side(fil([[-34,88],[18,88],[18,79.6],[-30,79.6],[-34,83]],2),24,m2,.8)).position.z=-10*U;
  L(rbox(37,30,.4,3.6,m2),-24.6,105.4,22.8);L(rbox(33,27,.4,3,m1),13,105.4,22.7);
  {L(txt('CH-2 INPUT',1.9),6.4,110.8,23.4);L(txt('INPUT2',1.4),-2.8,105.2,23.4);L(txt('INPUT1',1.4),15.6,105.2,23.4);L(rbox(7.4,3.6,.25,1.7,slotM,0),6.4,105.2,23.2);const s=new T.Group;s.add(cyl(1.5,1.6,mG));put(s,box(.35,2.2,.15,W),0,0,1.6);L(s,7.8,105.2,23.3);P('ch2in',s,{zoom:5.5})}
  /* shoe on top */
  {const s=new T.Group;s.add(rbox(20,19,.5,.8,m3));for(const q of [-1,1]){put(s,box(18,1.2,2.4,mG),0,q*9.2,.4);put(s,box(18,3.2,.8,mG),0,q*8.2,2.3)}TP(s,18,126,2);P('ashoe',s,{zoom:8})}
  /* clamp for the microphone cable */
  {const c=skin([[-14,92],[-20,91],[-23.6,87],[-23,80],[-19,76],[-14,75]].map(([z,y])=>[[-3,y,z],[11,y,z],[11,y-1.4,z+.6],[-3,y-1.4,z+.6]]),mG,3);root.add(c);P('clamp',c,{n:[.2,-.1,-1],zoom:7,at:[4*U,84*U,-22*U]})}
  /* XLR inputs, tilted down on the grip side */
  for(const [n,x] of [[1,-26],[2,6]]){const f=at3(x,97,-21,PI,.42);root.add(f);f.add(cyl(13,3,m1,{top:12.4}));const x1=new T.Group;x1.add(cyl(11.4,.3,m3));put(x1,ring(11.4,10,.8,mG),0,0,.2);put(x1,cyl(9.8,.2,slotM),0,0,.3);for(const a of [PI*.5,PI*1.17,PI*1.83])put(x1,cyl(1.35,.5,k.mat('#c9ccca',{metalness:.8,roughness:.3})),Math.cos(a)*4.4,Math.sin(a)*4.4,.4);put(x1,rbox(4.4,2.6,1.2,.6,mG),0,9.6,.8);put(f,x1,0,0,3);P('in'+n,x1,{zoom:6.5});put(f,txt('INPUT'+n,1.8),0,-14.6,.4)}
  /* microphone holder: ring in two halves, arm to the box, metal knob */
  {const h=new T.Group;root.add(h);const Y=130.6,ZM=-56,cir=r=>Array.from({length:64},(_,i)=>{const a=i/64*2*PI;return [-ZM+Math.cos(a)*r,Y+Math.sin(a)*r]}),ex=(o,i,x0,x1,mt)=>{const q=poly(o);if(i)q.holes.push(poly(i));const g=new T.ExtrudeGeometry(q,{depth:(x1-x0-1.2)*U,bevelEnabled:true,bevelThickness:.6*U,bevelSize:.6*U,bevelOffset:-.6*U,bevelSegments:2,curveSegments:8});g.rotateY(PI/2);g.translate((x0+.6)*U,0,0);h.add(k.mesh(g,mt))};
   ex(cir(20.6),cir(16.6),-24,8,m1);ex(cir(16.8),cir(13.4),-22,6,rub);ex(fil([[60,150.6],[44,150.6],[34,143],[18,141.6],[18,124],[34,124],[38,128]],3),null,-24,8,m1);ex([[75.4,133.4],[80.6,133.4],[80.6,127.6],[75.4,127.6]],null,-24,8,m1);put(h,box(32.4,.7,6,slotM),-8,Y,-77.4);P('micholder',h,{n:[-.5,.2,-1],zoom:10,at:[-8*U,Y*U,-76*U]});
   const n=new T.Group;n.add(cyl(5,2,mG));put(n,cyl(6,9.4,met),0,0,1.6);for(let i=0;i<34;i++){const a=i/34*2*PI,b=box(.5,.5,8,k.mat('#70767a',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*6*U,Math.sin(a)*6*U,6.2*U);n.add(b)}TP(n,-8,143,-28);P('micknob',n,{turn:1,zoom:7})}
  /* cable to the MIC terminal */
  {const c=new T.Group;root.add(c);c.add(tube([[-12,92,-20],[-14,84,-27],[-8,72,-42],[8,58,-60],[34,40,-70],[58,24,-72],[70,15.6,-66]],2,rub));R(cyl(3.4,16,rub,{top:2.4}),70,15.6,-48);R(cyl(4,8,m2),70,15.6,-48.4);P('acable',c,{n:[0,0,-1],zoom:13,at:[30*U,45*U,-70*U]})}
 })(H);k.extra('handle',H)}
}
