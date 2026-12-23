/* 3D model of the JVC GY-HC500 series.
   Scale: 1 unit = 36 mm. Coordinates below are real millimetres: x from the front edge of the hood (0) to the eyecup (437),
   y up from the base (0) to the top of the microphone holder (227), z from the lens axis, positive on the operator's side.
   Measured from the dimension drawing on page 244 of the manual (437 x 227 mm, hood 158 wide, 55 mm to the control side,
   109 mm to the strap loop) and from square-on product photos for the printed panels. */
const U=1/36,OX=218.5,OY=113,CY=62.4;
let lcdPivot=null;
function buildCam(k,model){
 const T=k.T,PI=Math.PI,root=k.group(null,-OX*U,-OY*U,0);
 const DK=(c,r,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0}),m1=DK('#0d0e10',.5),m2=DK('#0a0b0c',.6,.5),m3=DK('#090a0b',.7,.4),mG=DK('#1f2225',.45),rub=DK('#0f1011',.85,.5),btnM=DK('#17191c',.4,.7),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),W='#e9eceb';
 const sx=p=>(p-53)/3.844,sy=p=>(1138-p)/3.85;                         /* side drawing pixels to mm */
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

 /* ---------- lens ---------- */
 lathe([[53,40],[53,51],[60,51],[62,50],[63.2,50],[63.2,51.2],[92,51.2],[92,50],[100.5,50],[100.5,50.6],[115.3,50.6],[115.3,49.8],[124,49.8],[124,50.2],[130,50.2],[130,49.6],[138,49.6],[138,53],[145.5,53]],m3);
 lathe([[143.6,53.15],[145.2,53.15]],k.mat('#8f0a12',{roughness:.4,emissive:'#5a0508'}));
 {const g=new T.Group;root.add(g);const c=o=>{o.position.y=CY*U;g.add(o)};c(around(44,72.5,51.6,13.5,1.7,4.6,rub));c(around(120,86.3,51.3,9.5,1.1,1.2,rub));P('focusring',g,{n:[0,0,1],at:[78*U,CY*U,52*U],zoom:9})}
 {const g=new T.Group;root.add(g);const o=around(120,108,50.9,13,1.6,1.2,rub);o.position.y=CY*U;g.add(o);P('zoomring',g,{n:[0,0,1],at:[108*U,CY*U,52*U],zoom:9})}
 {const g=new T.Group;root.add(g);const o=around(130,127,50.4,5.6,1.8,1.3,rub);o.position.y=CY*U;g.add(o);P('irisring',g,{n:[0,0,1],at:[127*U,CY*U,52*U],zoom:9})}
 /* printed on the barrel between zoom and iris ring, reading upwards */
 {const s='ZOOM LENS  f=9.43 - 188.6mm  1:2.8 - 4.5',n=s.length;[...s].forEach((c,i)=>{if(c==' ')return;const a=(i-n/2)*.034,o=txt(c,2.1),h=new T.Group;h.rotation.x=-a;h.position.y=CY*U;o.position.set(119.7*U,0,49.95*U);o.rotation.z=PI/2;h.add(o);root.add(h)})}
 /* glass and filter thread */
 {const g=new T.Group;root.add(g);const a=lathe([[53,41],[53,44],[54,44],[54,41.6],[57,41.6],[57,41],[60,41]],m2);g.attach?.(a);for(let i=0;i<5;i++){const r=ring(42,40.8,.5,mG);put(g,r,53.4+i*.9,CY,0);r.rotation.y=PI/2}P('filter',g,{n:[-1,0,0],zoom:12})}
 {const glass=new T.Mesh(new T.SphereGeometry(70*U,48,24,0,2*PI,0,.62),new T.MeshStandardMaterial({color:'#04060a',metalness:.6,roughness:.06,envMapIntensity:.8}));glass.rotation.z=PI/2;put(root,glass,56+70,CY,0);
  const gl2=new T.Mesh(new T.SphereGeometry(40*U,40,20,0,2*PI,0,.6),new T.MeshStandardMaterial({color:'#5a2d14',metalness:.5,roughness:.1,envMapIntensity:.7,transparent:true,opacity:.35}));gl2.rotation.z=PI/2;put(root,gl2,55+40,CY,0)}
 /* hood: bulging rectangle whose front edge dips at the corners */
 {const g=new T.Group;root.add(g);const dip=(t,z,y)=>{const u=Math.min(Math.abs(y),Math.abs(z))**1.25;return 3.4*Math.sin(Math.PI*u)**2+1.2*u},n=96,O=(x,a,b,e,d)=>oval(x,a,b,CY,0,e,n,d);
  const out=skin([O(0,79,58.8,4.2,dip),O(12,78.6,58.4,4.2),O(31.6,77.6,57.5,4.2)],m2,0);const back=skin([O(32.4,76.4,56.6,4.2),O(42,75.4,55.8,4.2),O(46,73,54.8,4),O(50,62,53,3),O(54,52,51.8,2.2)],m2,0,[1]);const gap=skin([O(31.6,77.6,57.5,4.2),O(31.8,75.8,56,4.2),O(32.4,76.4,56.6,4.2)],m3);
  const inn=[O(0,79,58.8,4.2,dip),O(.6,77,56.8,4.2,dip),O(10,74,54,4.6),O(13,64,46,7)];for(let i=0;i<9;i++){const f=i/9;inn.push(O(14+f*20,62-f*15,44-f*14,9),O(14+f*20,62-(f+.075)*15,44-(f+.075)*14,9))}inn.push(O(36,46,28,14),O(38,45,26.5,18),O(50,45,26.5,18));
  g.add(out,back,gap,skin(inn,m3,0,inn.map((_,i)=>i).filter(i=>i>2)));
  const plate=skin([O(37.9,45,26.5,18),O(38,74,55,4.2)],m3);g.add(plate);
  const foot=side([[34.5,0],[35.5,7],[44,8],[43,.4]],20,m3);put(g,foot,0,0,-10);
  /* closed-lens switch on the operator's side */
  const f=k.face(g,'left',53*U,(CY)*U,57.6*U);f.rotation.y=.18;put(f,rbox(9.5,30,3,2,m3),0,0,-1.5);const s=new T.Group;s.add(rbox(6,9,3,1,mG));for(let i=0;i<6;i++)put(s,box(5.4,.5,.5,m3),0,-3+i*1.2,3.1);put(f,s,1,-3.2,1.4);put(f,txt('OPEN',1.7),0,11,1.6);put(f,txt('CLOSE',1.7),0,-11.5,1.6);P('lenscover',s,{zoom:7,press:1});
  /* hood release on the far side */
  const h=k.face(g,'right',55*U,96*U,-37*U);const hb=new T.Group;hb.add(rbox(7,18,5,1.5,m1));for(let i=0;i<4;i++)put(hb,box(5,.7,.6,m3),0,-3+i*2,5.1);h.rotation.x=.55;h.add(hb);P('hoodrel',hb,{zoom:8,press:1});
  k.extra('hood',g);P('hood',g,{n:[-.6,0,.8],zoom:16,at:[5*U,(CY+50)*U,60*U],el:.2})}

 /* ---------- lens housing, 145 to 215 mm ---------- */
 const hz=y=>52.5*(1-Math.min(.99,Math.abs(y-CY)/53)**3)**(1/3),tilt=y=>{const a=hz(y+.5),b=hz(y-.5);return Math.atan2(a-b,1)};
 tag(skin([145.5,150,200,216].map((x,i)=>oval(x,i?52.5:51.8,i?53:52.4,CY,0,3,72)),m1,1,[1]));
 const onH=(o,x,y,dz=0)=>{const g=new T.Group;put(root,g,x,y,hz(y)+dz);g.rotation.x=tilt(y);g.add(o);return o};
 onH(txt('20x',6.6,{align:'left'}),161,97,.3);onH(txt('OPTICAL ZOOM',2.4,{align:'left'}),181.5,96.4,.3);
 {/* ND filter: raised frame with a long slot */
  const x=sx(678),y=sy(885);L(rbox(15.6,46.8,4,2.5,m2),x,y,49);L(rbox(10.5,37,.6,2,m3),x,y,52.9);
  const n=new T.Group;n.add(rbox(6.8,13.5,2.4,1,mG));put(n,box(5,1,.4,W),0,0,2.4);for(const d of [-4,-2.5,2.5,4])put(n,box(5.2,.4,.4,m3),0,d,2.4);L(n,x,y-9.6,53);P('nd',n,{zoom:7});
  L(txt('ND FILTER',1.9),x,y+25.4,51.2);['1/64','1/16','1/4','OFF'].forEach((s,i)=>L(txt(s,1.9,{align:'right'}),x-8.6,y+11.8-i*5.9,52.6))}
 {const x=sx(772),y=sy(855);L(rbox(9.8,21,3.4,2,m2),x,y,49.6);L(rbox(6.4,17.5,.4,1.5,m3),x,y,52.9);const n=new T.Group;n.add(rbox(5.8,11,2.2,.8,mG));for(let i=0;i<7;i++)put(n,box(5,.5,.5,i==3?W:'#0c0d0e'),0,-4.2+i*1.4,2.2);L(n,x,y+2.6,53);P('focussw',n,{zoom:7});
  L(txt('FOCUS',1.9),x,y+13.4,51.6);L(txt('AUTO',1.8,{align:'left'}),x+7.6,y+4,52.6);L(txt('MANU',1.8,{align:'left'}),x+7.6,y-.4,52.6);L(box(.35,9,.1,W),x+9.6,y-6.6,52.6);L(box(1.6,.35,.1,W),x+8.8,y-11,52.6);
  const y2=sy(938);onH(txt('PUSH AUTO',1.7),x+1,y2+8,.5);onH(txt('PUSH LOCK',1.7),x+1,y2-7.8,.5);L(ring(5.7,4.7,1,m3),x,y2,51.6);const b=cyl(4.3,3,btnM);L(b,x,y2,50.8);P('pushauto',b,{press:1,zoom:7})}

 /* ---------- main body, 215 to 308 mm, one skin ---------- */
 const LEFT=[[25,.6],[42,2],[48.4,8],[49.8,25.4],[50.3,27],[50.3,97],[47.6,99.6],[36,103],[27,122],[24,126.5]],RIGHT=[[-26,126.5],[-30,124],[-39,104],[-51,100],[-57,94],[-58,88],[-58,9],[-53,2.4],[-40,.6]];
 tag(flat([sect(216,[...LEFT,...RIGHT]),sect(300,[...LEFT,...RIGHT])],m1));
 /* rear left pillar curves in towards the battery */
 {const q=(x,y,z)=>[x-8*Math.min(1,Math.abs(y-65)/62)**4*((x-300)/54),y,z],PIL=[...LEFT,[20,126.5],[20,.6]];tag(flat([[300,1],[330,1],[338,.98],[346,.85],[351,.68],[354,.5]].map(([x,f])=>sect(x,PIL.map(([z,y])=>[20+(z-20)*f,y]),q)),m1))}
 /* seams of the control panel */
 L(box(.5,84,.3,'#000000'),sx(1190),53,50.35);L(box(125,.5,.3,'#0a0b0c'),277,97,50.3);L(box(121,.6,.4,'#0a0b0c'),276,26.2,50.1);L(box(.6,70,.3,'#0a0b0c'),215.7,62,50.35);
 /* louvres and slogan on the sloping shoulder */
 {const f=k.group(root,0,112.5*U,31.6*U);f.rotation.x=-Math.atan2(9,19);const S=(o,x,y,z)=>put(f,o,x,y,z);S(k.plate([[-31,-6.4],[-28,5],[28,5],[31,-6.4]].map(p=>p.map(v=>v*U)),.4*U,m3,.1*U),sx(1035),-2.2,0);for(let i=0;i<17;i++)S(box(1.1,10,1.3,m1),sx(1035)-26+i*3.25,-2.8,.7);{const q=txt('CONNECTED CAM',4);q.scale.x=1.25;S(q,sx(1035)+1,6.9,.4)}}
 R(k.plate([[-26.5,-1.8],[-24,2],[24,2],[26.5,-1.8]].map(p=>p.map(v=>v*U)),2*U,m3,.1*U),251,101,-49.5);for(let i=0;i<14;i++)R(box(.9,3,2,m1),231+i*3.1,101,-50);
 for(let i=0;i<12;i++)R(rbox(1.6,9,.3,.8,'#060707'),248+i*3.4,10.5,-58);
 /* top deck and handle feet */
 tag((()=>{const o=side([[174,104],[175.5,121],[178,123.6],[216,123.6],[216,104]],60,m1);o.position.z=-30*U;return o})());
 tag((()=>{const o=side([[286,124],[289,130],[338,130],[344,127],[347,122],[338,120],[290,120]],38,m1);o.position.z=-19*U;return o})());
 for(const z of [-18,18])TP(k.screw(1.8*U),190,123.6,z);R(k.screw(1.6*U),283,98,-52.6);

 /* ---------- buttons on the control panel ---------- */
 const Z=50.3,rb=(id,x,y,r,lab,o={})=>{L(ring(r+1.2,r+.2,.5,m3),x,y,Z);const g=new T.Group;g.add(cyl(r,2.2,btnM));put(g,cyl(r*.86,.5,k.mat('#1c1f22')),0,0,2);if(o.dot)put(g,cyl(.45,.3,'#8f9698'),0,0,2.5);if(o.sq)put(g,k.frame(3*U,3*U,.3*U,.3*U,.1*U,'#8f9698'),0,0,2.5);L(g,x,y,Z);if(lab)L(txt(lab,1.9),x+(o.lx||0),y+r+3.4,Z+.15);P(id,g,{press:1,zoom:o.zoom||6.5})};
 for(const [id,p,lab,dot] of [['assist',926,'FOCUS ASSIST/1'],['ois',990,'OIS/2',1],['online',1053,'ONLINE/3']]){const x=sx(p),y=sy(802);L(rbox(14.2,8,.5,3.9,m3),x,y,Z);const g=new T.Group;g.add(rbox(12.6,6.4,2.2,3.1,btnM));if(dot)put(g,cyl(.45,.3,'#8f9698'),0,0,2.2);L(g,x,y,Z);L(txt(lab,1.75),x-(id=='assist'?1:0),y+5.6,Z+.15);P(id,g,{press:1,zoom:6.5})}
 for(const p of [958,1021])L(rbox(1.3,4.5,.8,.4,m3),sx(p),sy(802),Z);
 {const x=sx(926);L(rbox(14,2.8,.15,.2,'#aeb4b5'),x+.5,sy(845)+5.4,Z);L(txt('TIME CODE',1.9,{color:'#17191b'}),x+.5,sy(845)+5.4,Z+.3);L(box(.3,16,.1,W),x-7.4,sy(863)+5,Z+.1)}
 rb('menu',sx(926),sy(863)-1,3.9,'',{});L(txt('MENU/THUMB',1.75),sx(926),sy(863)+4.5,Z+.15);rb('cancel',sx(926),sy(917)-1,3.9,'CANCEL',{sq:1});rb('gain',sx(926),sy(981),3.9,'GAIN');rb('wb',sx(990),sy(981),3.9,'WHT BAL',{dot:1});rb('shutter',sx(1053),sy(981),3.9,'SHUTTER');
 rb('aelock',sx(1134),sy(826),4.6,'AE LOCK/4');rb('zebra',sx(1134),sy(890),4.6,'ZEBRA/5',{dot:1});rb('marker',sx(1134),sy(954),4.6,'MARKER/6');rb('mode',sx(1277),sy(981),3.9,'MODE');
 {const x=sx(1021),y=sy(890);L(ring(13.6,12.8,.8,mG),x,y,Z);const g=new T.Group;g.add(cyl(12.8,.8,m2));put(g,cyl(8.4,2.6,btnM),0,0,.4);put(g,ring(6.2,5.2,1,m3),0,0,2.6);const s=cyl(4.4,3.4,k.mat('#1c1f22'));put(g,s,0,0,1);for(let i=0;i<4;i++){const a=i*PI/2,t=k.plate([[-1.1,-.8],[1.1,-.8],[0,1.1]].map(p=>p.map(v=>v*U)),.2*U,W,.02);t.rotation.z=a-PI/2;put(g,t,Math.cos(a)*10.6,Math.sin(a)*10.6,.8)}L(g,x,y,Z);P('cross',g,{press:1,zoom:7});
  L(txt('◀▶ AE LEVEL',1.9),x,y+16.2,Z+.15);L(txt('▲\n●\n▼',1.6),x+17.4,y,Z+.15);L(box(.3,13,.1,W),x+17.4,y-13,Z+.1);L(box(4,.3,.1,W),x+15.6,y-19.6,Z+.1)}
 /* light bars */
 {const x=sx(1190);L(rbox(6.4,52,.8,.8,m3),x,sy(890),Z);const led=(id,y)=>{const g=new T.Group;g.add(rbox(3.4,22.6,1.8,.4,k.mat('#b80d18',{emissive:'#90101a',emissiveIntensity:.55,roughness:.35})));L(g,x,y,Z+.4);P(id,g,{zoom:7})};led('netled',sy(842));led('statled',sy(938));L(txt('NETWORK',1.75,{align:'left'}),x+4.2,sy(846)+4,Z+.15);L(txt('STATUS',1.75,{align:'left'}),x+4.2,sy(940)-3,Z+.15)}
 /* power */
 {const x=sx(1277),y=sy(904);L(txt('POWER/\nCHARGE',1.75),x,sy(826)+5.6,Z+.15);const l=cyl(1.1,.9,k.mat('#149a28',{emissive:'#2aa838',emissiveIntensity:1}));L(l,x,sy(826),Z);P('pwrled',l,{zoom:6});L(rbox(10.5,20.4,.6,5,m3),x,y,Z);const g=new T.Group;g.add(rbox(6.8,15,2.6,2.6,btnM));put(g,rbox(3.6,1.5,.7,.5,'#2f7fd6'),0,0,2.6);for(const d of [-5,-3.6,3.6,5])put(g,box(4.4,.5,.5,m3),0,d,2.6);L(g,x,y,Z);P('power',g,{zoom:6.5,press:1});L(txt('ON',1.9,{align:'left'}),x+6.4,y+4.6,Z+.15);L(txt('OFF',1.9,{align:'left'}),x+6.4,y-6.4,Z+.15)}
 {const g=new T.Group;g.add(box(4,1.6,.6,k.mat('#149a28',{emissive:'#25a833',emissiveIntensity:1})));L(g,sx(1357)-3,sy(981),Z+.1);P('extled',g,{zoom:6.5});L(txt('EXT.\nSLOT',1.7,{align:'right'}),sx(1335),sy(981)-.2,Z+.15)}
 /* lower strip */
 {const f=k.group(root,0,17*U,49.2*U);f.rotation.x=.075;const S=(o,x,y=0,z=0)=>put(f,o,x,y,z),y=sy(1068)-17;S(rbox(42.5,11,.5,2,m2),sx(990),y,-.1);
  const tog=(id,x)=>{S(rbox(5,8.4,.3,2.2,'#060707'),x,y,.5);const g=new T.Group,s=cyl(1.1,4.5,met,{top:1.6});s.rotation.x=id=='gainsw'?-.4:.35;g.add(s);S(g,x,y,.6);P(id,g,{zoom:6.5})};tog('gainsw',sx(926));tog('wbsw',sx(990));
  S(txt('L\nM\nH',1.6,{align:'left'}),sx(926)+3.6,y,.5);S(txt('B\nA\nPRESET',1.6,{align:'left'}),sx(990)+3.2,y,.5);
  S(ring(3.8,3.1,.8,m3),sx(1053),y,.2);const a=cyl(2.9,2,btnM);S(a,sx(1053),y,.3);P('awb',a,{press:1,zoom:6});
  /* white balance symbol */{const t=new T.Group;put(t,cyl(1,.15,W),0,.9,0);for(const s of [-1,1]){const p=k.plate([[0,-.9],[2,-.9],[2,.5]].map(p=>[p[0]*s*U,p[1]*U]),.12*U,W,.01);t.add(p)}S(t,sx(1053),y+6.9,.35)}
  for(const [id,p,l] of [['fullauto',1134,'FULL AUTO'],['keylock',1277,'KEYLOCK']]){const x=sx(p);S(rbox(16,7,.6,3.4,m2),x,y,0);S(rbox(12,4.4,.3,2,'#060707'),x,y,.6);const g=new T.Group;g.add(rbox(5.6,4,2,1,mG));put(g,box(.8,3,.3,W),0,0,2);S(g,x+1.6,y,.6);P(id,g,{zoom:6.5});S(txt(l,1.8),x,y+5.6,.3);S(txt('ON ••OFF',1.8),x,y-5.4,.3)}}
 /* user block with the front cross-shaped button */
 {const S=[[22,3],[44,6.5],[48.6,13],[50.2,27],[48.6,32.6],[22,32.6]];tag(flat([sect(166.5,S),sect(169,S.map(([z,y])=>[z+1.2*Math.sign(z-36),y])),sect(216,S.map(([z,y])=>[z+1.2*Math.sign(z-36),y]))],m1));const z=51,by=sy(1057);
  L(rbox(17.6,12.4,.4,1,m3),sx(744),by,z);for(const [id,p,l] of [['user7',726,'USER7'],['user8',761,'USER8']]){const g=new T.Group;g.add(rbox(6,10.6,2,.8,btnM));put(g,rbox(3.6,7.6,.4,.5,m3),0,0,2);L(g,sx(p),by,z+.2);P(id,g,{press:1,zoom:6});L(txt(l,1.7),sx(p),by+7.6,z+.5)}
  for(const [id,p,q,r,l] of [['iris',811,1044,4.1,'IRIS'],['irispush',853,1078,3.4,'PUSH AUTO']]){const x=sx(p),y=sy(q);L(ring(r+1,r+.2,.4,m3),x,y,z-.2);const g=new T.Group;g.add(cyl(r,2,btnM));if(id=='iris')put(g,cyl(.45,.3,'#8f9698'),0,0,2);L(g,x,y,z-.2);P(id,g,{press:1,zoom:6});L(txt(l,1.7,{align:id=='iris'?'left':'center'}),id=='iris'?x+5.4:x+1.4,id=='iris'?y+3.2:y+5.8,z+.5)}
  const g=new T.Group;g.add(cyl(8,1.6,m3));put(g,cyl(6.6,3.4,btnM),0,0,1);put(g,cyl(2.6,1.2,k.mat('#22262a')),0,0,4);for(let i=0;i<4;i++){const a=i*PI/2;const t=k.plate([[-.8,-.6],[.8,-.6],[0,.8]].map(p=>p.map(v=>v*U)),.2*U,'#8f9698',.01);t.rotation.z=a-PI/2;put(g,t,Math.cos(a)*4.7,Math.sin(a)*4.7,4.4)}FN(g,166.5,17,38);P('frontcross',g,{press:1,zoom:8})}

 /* ---------- hand grip ---------- */
 {const G=[[131,80,30,-70,3],[133,83,26,-75.5,3],[138,87,20,-79,3.2],[150,95,12,-83,3.4],[165,102,8,-85.5,3.6],[191,104,6,-86.5,3.8],[225,104,6,-84.5,3.8],[240,104,7,-80.5,3.8],[248,102,10,-74,3.6],[252,97,15,-66,3.4]];tag(skin(G.map(([x,t,b,z,e])=>oval(x,(-z-20)/2,(t-b)/2,(t+b)/2,(z-20)/2,e,64)),m1,3));
  const r=new T.Group;const s=side([[176,102.5],[176.5,113],[179,116.8],[184,116.6],[192,113.4],[202,112],[212,113.4],[220,116.6],[225,116.8],[227.5,113],[228,102.5]],14,btnM,1.4);r.add(s);for(const x of [180,182,184,220,222,224])put(r,box(.7,.8,13,m3),x,116.6,7);r.position.z=-72*U;root.add(r);P('gripzoom',r,{n:[0,1,0],zoom:9});
  TP(txt('T',3),190,114.8,-65);TP(txt('W',3),214,114.8,-65);
  const e=new T.Group;put(e,ring(5.2,4.2,1,m3),0,0,0);e.add(cyl(4,2.4,btnM));TP(e,237,103.6,-65.5);P('expfocus',e,{press:1,zoom:8});TP(txt('EXP.FOCUS/9',1.6),237,104.1,-58.6);
  const f=k.group(root,247.6*U,77*U,-72*U);f.rotation.y=PI/2+.42;const c=new T.Group;c.add(cyl(8,1.8,m3));put(c,cyl(6.4,3.2,btnM),0,0,.6);put(c,cyl(1.5,.5,k.mat('#b80d18',{emissive:'#a00810'})),0,0,3.7);f.add(c);P('rec',c,{press:1,zoom:8});put(f,txt('REC',1.9),0,11,1.2)}
 /* strap loop, pad and webbing */
 {const LG=[[-72,91],[-86,90],[-97,84],[-98.5,76],[-97,45],[-88,44],[-72,50]];tag(flat([sect(239,LG),sect(250.5,LG)],m1));const lp=skin(Array.from({length:33},(_,i)=>{const t=i/32*2*PI,c=Math.cos(t),n=Math.sin(t),e=v=>Math.sign(v)*Math.abs(v)**.6;return Array.from({length:8},(_,j)=>{const a=j/8*2*PI,r=1.3;return [252.4+Math.sin(a)*r,62+e(n)*(10+Math.cos(a)*r),-95.5+e(c)*(3.4+Math.cos(a)*r)-e(n)*1.6]})}),mG);tag(lp);
  const g=new T.Group;root.add(g);const pad=[[131,26,40,-86],[134,20,50,-88.5],[142,11,57,-93],[160,5,61,-99],[185,3.5,65,-103],[215,5,70,-105],[232,11,73,-105],[240,18,73,-104],[244,30,68,-103]];
  const mk=(f,h)=>pad.map(([x,b,t,z])=>oval(x,h,(t-b)/2-f,(t+b)/2,z,5,40));g.add(skin(mk(0,3.4),DK('#0b0c0d',.8),3));g.add(skin(mk(4.5,4.2).slice(1,8),DK('#141518',.42,.8),3));
  const st=[];for(const s of [0,1])for(let i=1;i<pad.length-1;i++)for(let j=0;j<6;j++){const f=j/6,a=pad[i],b=pad[i+1]||a,v=n=>a[n]+(b[n]-a[n])*f;st.push([1.6,.35,.4,new T.Matrix4().makeTranslation(v(0)*U,(s?v(2)-2.6:v(1)+2.6)*U,(v(3)-3.4)*U)])}g.add(many(st,k.mat('#5b5f62')));
  const web=(a,b,h)=>skin(a.map((p,i)=>oval(0,1,h/2,0,0,8,16).map(([_,y,z])=>[p[0]+z*.6*b[i][0],p[1]+y,p[2]+z*.9*b[i][1]])),k.mat('#232528',{roughness:1,envMapIntensity:.6,metalness:0}),3);g.add(web([[236,57,-103.4],[246,60,-103.2],[253,61.6,-101.5],[255.4,62,-97.5],[253,62,-94],[250,62,-93.6]],[[0,1],[0,1],[.7,.7],[1,0],[.5,.8],[0,1]],15),web([[136,30,-88],[128,27,-84],[124,25,-79],[127,25,-72]],[[0,1],[.6,.8],[1,.3],[.6,.8]],14));P('strap',g,{n:[0,0,-1],zoom:15})}

 /* ---------- handle ---------- */
 {const o=[[760,690],[757,642],[665,562],[650,540],[640,524],[643,505],[668,470],[765,434],[772,415],[1185,411],[1212,405],[1250,440],[1262,478],[1300,570],[1360,648],[1376,690],[1180,690],[1183,640],[1150,530],[1138,505],[1120,494],[1095,490],[940,503],[825,506],[800,511],[784,493],[752,479],[720,487],[703,512],[703,542],[722,566],[752,571],[778,582],[827,640],[842,654],[880,657],[880,690]].map(([a,b])=>[sx(a),sy(b)]);const h=side(fillet(o,9),30,m1,2.2);h.position.z=-15*U;root.add(h);
  L(k.screw(1.8*U),sx(792),sy(672),15);
  const sc=new T.Group;sc.add(ring(5.6,3.3,1,mG));sc.add(cyl(3.3,.4,'#050606'));put(sc,ring(4,3.1,.7,met),0,0,.3);TP(sc,261,189.2,0);P('acc',sc,{zoom:8});TP(k.screw(1.4*U),217,188.4,0);TP(k.screw(1.4*U),276,189,0);
  L(rbox(13.5,5.4,.6,1.6,m3),sx(851),sy(441),15);const n=new T.Group;n.add(rbox(4.6,3.6,2.4,.7,mG));for(const d of [-1,0,1])put(n,box(.4,2.6,.3,d?'#0c0d0e':W),d*1.2,0,2.4);L(n,sx(851),sy(441),15.4);P('zoomspd',n,{zoom:7});L(txt('FIX  VAR  OFF',1.9),sx(851),sy(441)-5.2,15.1);
  for(let i=0;i<4;i++)R(rbox(20-i*.4,2.4,.4,1.2,'#060707'),304+i*1.6,163-i*5.2,-15);
  /* shoulder belt mounts: under the control deck on the left, rear of the handle on the right */
  const loop=(x,y,z,s)=>{const c=k.cable([[x-10,y,z],[x-9.5,y,z+s*7],[x,y,z+s*9],[x+9.5,y,z+s*7],[x+10,y,z]].map(p=>p.map(v=>v*U)),1.5*U,mG);root.add(c);P('belt',c,{n:[0,0,s],zoom:9})};loop(171,185.5,20,1);loop(310,139,-14,-1)}
 /* control deck behind the LCD unit, sloping down to the rear */
 {tag(skin([[150,24,16,188],[156,24.5,14.5,187.5],[168,23.5,10,187],[179,19.5,6.6,186.6],[187,13,4,186.3],[191,5,2,186]].map(([x,a,b,y])=>oval(x,a,b,y,-1,x<160?7:4,56)),m1,3));
  const f=k.group(root,168*U,197.4*U,0);f.rotation.z=-.4;const t=k.face(f,'top'),S=(o,x,z,y=0)=>put(t,o,x,-z,y);
  const r=new T.Group;r.add(cyl(8.6,2.4,m2));put(r,cyl(5.6,3.6,btnM),0,0,0);put(r,cyl(1.5,.4,k.mat('#b80d18',{emissive:'#a00810'})),0,0,3.6);S(r,.5,-10);P('handlerec',r,{press:1,zoom:7});
  const h=new T.Group;for(let i=0;i<7;i++){const a=-.45+i*.15,b=box(1.1,2,3,mG);b.position.set(Math.sin(a)*8.8*U,Math.cos(a)*8.8*U,1.6*U);b.rotation.z=-a;h.add(b)}S(h,.5,-10);P('hold',h,{zoom:7,turn:1});S(txt('REC',1.7),-9.6,-14.6,1.4);S(txt('HOLD',1.7),10.4,-15.4,-1);
  const z=new T.Group;z.add(rbox(21,9.4,1,1,m3));const zz=new T.Group;put(zz,rbox(9.6,8,3.2,1,btnM),-4.9,0,.6);put(zz,rbox(9.6,8,3.2,1,btnM),4.9,0,.6);put(zz,txt('T',2.6),-4.9,0,4);put(zz,txt('W',2.6),4.9,0,4);z.add(zz);S(z,.5,5.6,-.4);P('handlezoom',z,{press:1,zoom:7});
  for(let i=0;i<7;i++)S(rbox(1.2,4.4,1.4,.5,m3),-6+i*2,14.6,-.6)}

 /* ---------- viewfinder ---------- */
 {for(const s of [1,-1]){const d=cyl(10,2.4,m2);put(k.face(root,s>0?'left':'right',sx(1220)*U,sy(444)*U,s*15*U),d,0,0,0)}
  tag(skin([[308,14.5,10,178,5],[313,15.5,14,176,4],[319,20,20,172.5,3],[326,24,24,170,2.2],[330,24.5,24.5,170,2]].map(([x,a,b,y,e])=>oval(x,a,b,y,0,e,64)),m2,1));
  const v=new T.Group;root.add(v);const a=lathe([[330,24.5],[349,24.5],[349,24.1],[349.5,24.1],[349.5,24.5],[369.4,24.5],[369.4,23.6],[380,23.6],[380,24.4],[386.4,24.4],[387.4,23]],m2,170);v.add(a);P('vf',v,{n:[0,0,1],zoom:10});
  const d=new T.Group;root.add(d);const q=around(110,374.7,24,9.6,1.1,.8,rub);q.position.y=170*U;d.add(q);const tb=rbox(9,5,3,1,mG);put(k.face(d,'left',(sx(1500))*U,sy(566)*U,17.5*U),tb,0,0,0);P('diopter',d,{n:[0,0,1],at:[374.7*U,170*U,24*U],zoom:8});
  const n=80,rim=t=>{const c=Math.cos(t),s=Math.sin(t),f=Math.min(1,(1-c)/1.86)**3;return [399+38*f,170+32*s*(1-.12*f),c>0?34*c:47*c]},E=[];for(const [f,x,r] of [[0,386.5,24.2],[0,389,25]])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI;return [x,170+r*Math.sin(t),r*Math.cos(t)]}));
  for(const f of [.25,.5,.75,1])E.push(Array.from({length:n},(_,i)=>{const t=i/n*2*PI,p=rim(t),b=[389,170+25*Math.sin(t),25*Math.cos(t)],g=f**.62;return [b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*g,b[2]+(p[2]-b[2])*g]}));
  const e=skin(E,rub,0);root.add(e);P('eyecup',e,{n:[.3,0,1],zoom:13,at:[410*U,170*U,30*U]});
  B(cyl(24,.4,m3),386,170,0);B(rbox(28.5,20,1.2,4,m3),386.3,170,0);const s=k.screen(19.5*U,14.6*U,512,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));B(s,387.8,170,0)}

 /* ---------- LCD unit: 28 to 153 mm ---------- */
 {const H=[[17.8,158.6],[17.8,222],[9,222.6],[-9,222.6],[-16,219],[-23.5,211],[-25,203],[-25,165],[-21,158.6]];tag(flat([sect(28,H),sect(148,H),sect(152.7,H.map(([z,y])=>[z*.96,190+(y-190)*.95]))],m1));
  tag(flat([sect(28,[[17.6,160],[28.4,162],[28.4,218.5],[25,221.6],[17.6,222]]),sect(45.4,[[17.6,160],[28.4,162],[28.4,218.5],[25,221.6],[17.6,222]])],m1));L(rbox(12.6,33,.6,.6,m3),sx(203),sy(406),28.2);L(rbox(11.4,31.6,1,.6,m1),sx(203),sy(406),28.4);
  tag(skin([[28.2,24.5,31.8,190],[22,24.2,31.4,190],[17,22.6,29.6,190],[14,21,27.6,190.5]].map(([x,a,b,y])=>oval(x,a,b,y,0,4.5,56)),m2,2,[1]));
  /* microphone grille with round holes, and the glossy window below it */
  const c=document.createElement('canvas');c.width=256;c.height=176;const g=c.getContext('2d');g.fillStyle='#212326';g.fillRect(0,0,256,176);g.fillStyle='#050505';for(let y=0;y<20;y++)for(let x=0;x<29;x++){g.beginPath();g.arc(6+x*9+(y%2)*4.5,6+y*8.8,2.9,0,7);g.fill()}const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const gm=new T.MeshStandardMaterial({map:tx,roughness:.7});
  const mg=new T.Group;mg.add(rbox(36,25,1,8,m2));const pl=new T.Mesh(new T.ShapeGeometry((()=>{const s=new T.Shape,a=16.6*U,b=11*U,r=6.5*U;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,PI/2,PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,PI,PI*1.5);return s})()),gm);const uv=pl.geometry.attributes.uv,ps=pl.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)/(33.2*U)+.5,ps.getY(i)/(22*U)+.5);put(mg,pl,0,0,1.05);FN(mg,14,201,0);P('intmic',mg,{zoom:9});
  FN(rbox(21,11,.8,1.6,k.mat('#0b0c10',{metalness:.5,roughness:.12})),14,171.5,0);
  const ta=new T.Group;ta.add(k.ext((()=>{const s=new T.Shape;[[-8.5,-2.7],[8.5,-2.7],[8.5,2.7],[-8.5,2.7]].forEach(([x,y],i)=>i?s.lineTo(x*U,y*U):s.moveTo(x*U,y*U));return s})(),2*U,k.mat('#b7cbdc',{roughness:.2,emissive:'#24323c'}),.6*U));TP(ta,54,222.4,0);P('tally',ta,{zoom:8});
  /* shoe */
  const sh=new T.Group;sh.add(rbox(33,27,1.4,1.5,m2));put(sh,box(26,18,.4,met),0,0,1.5);for(const s of [-1,1]){put(sh,box(28,2.6,3,mG),1,s*10.6,2.6);put(sh,box(28,4.2,.9,mG),1,s*9.4,4)}put(sh,k.screw(1.4*U),-10,0,1.6);TP(sh,116,222.4,0);P('shoe',sh,{zoom:9});
  for(let i=0;i<8;i++)TP(box(.7,12,.5,m3),136+i*1.4,222.8,0);
  /* underneath: speaker slots and pod */
  const sp=new T.Group;for(let i=0;i<4;i++)put(sp,rbox(16,1.6,.5,.8,'#050606'),0,-4+i*2.7,0);UN(sp,80,158.6,-2);P('speaker',sp,{zoom:9});
  const pod=rbox(56,32,8,5,m2);UN(pod,117,158.8,-8);
  /* panel under the LCD */
  const lx=p=>27.8+(p-185)*.1735,ly=p=>222.5-(p-138)*.171,z=17.9;
  L(k.plate([[-13,-24],[6,-24],[12,-14],[14,0],[12,14],[6,24],[-13,24]].map(p=>p.map(v=>v*U)),2.6*U,m2,.4*U),lx(385),ly(325),z);for(let i=0;i<4;i++){const pts=[-.9,-.45,0,.45,.9].map(a=>[(lx(385)-13+Math.cos(a)*(15+i*3))*U,(ly(325)+Math.sin(a)*(19+i*1.2))*U,(z+2.7)*U]);tag(k.cable(pts,.3*U,m3))}for(const y of [212,440])L(k.screw(1.5*U),lx(310),ly(y),z+2.4);
  L(rbox(82,43,.3,2,m2,0),lx(660),ly(326),z-.15);
  for(const [x,y,w,h] of [[578,325,.35,36],[722,325,.35,36],[720,323,48,.35]])L(box(w,h,.1,W),lx(x),ly(y),z+.25);
  const sw=(id,x,y,at)=>{const g=new T.Group;L(rbox(3.6,8.6,.3,1.7,'#050606'),lx(x),ly(y),z+.1);g.add(rbox(3,3.8,1.5,.9,mG));put(g,box(2.6,.6,.2,W),0,0,1.5);L(g,lx(x),ly(y)+at,z+.3);P(id,g,{zoom:6})};
  sw('ch1in',475,272,0);sw('ch2in',544,272,-2.2);sw('ch1auto',475,381,.6);sw('ch2auto',544,381,.6);sw('input1',617,273,0);sw('input2',686,273,0);sw('monitor',760,273,0);
  const t=(s,x,y,h=1.7,o)=>L(txt(s,h,o),lx(x),ly(y),z+.3);t('CH1',475,232);t('CH2',545,232);t('- INT -\n- INPUT1-\nINPUT2-',511,276,1.45);t('- AUTO -\n- MANUAL-',511,386,1.45);t('INPUT1',617,232);t('INPUT2',688,232);t('-LINE-\n-MIC-\n-MIC-\n+48V',652,280,1.45);t('MONITOR —',772,232);t('-CH1\n-BOTH\n-CH2',773,273,1.45,{align:'left'});t('LCD BRIGHT',618,334,1.6);t('PEAKING',688,334,1.6);t('DISPLAY',758,346);t('STATUS',828,346);
  for(const x of [475,544]){L(box(.3,6.5,.1,W),lx(x),ly(332),z+.25);L(box(.3,2.4,.1,W),lx(x),ly(419),z+.25)}
  const pm=(id,x,y)=>{const g=new T.Group;g.add(rbox(6.2,16,.4,2.6,m3));for(const s of [1,-1]){put(g,rbox(5,6.4,1.8,1.6,btnM),0,s*4.1,.3);put(g,txt(s>0?'+':'–',2),0,s*4.1,2.3)}L(g,lx(x),ly(y+7),z);P(id,g,{press:1,zoom:6})};pm('lcdbright',617,384);pm('peaking',686,384);pm('volume',829,273);
  for(const [id,x] of [['display',759],['status',827]]){const b=cyl(3.5,2,btnM);L(ring(4.4,3.7,.4,m3),lx(x),ly(385),z);L(b,lx(x),ly(385),z);P(id,b,{press:1,zoom:6})}
  for(const [id,x] of [['ch1knob',467],['ch2knob',553]]){L(txt(id=='ch1knob'?'CH1':'CH2',1.6),lx(x),ly(466),z+.2);const g=new T.Group,q=cyl(7,2.4,m2);g.add(q);const rr=Array.from({length:40},(_,i)=>{const a=i/40*2*PI;return [.5,.9,2.2,new T.Matrix4().makeRotationZ(a).multiply(new T.Matrix4().makeTranslation(0,7*U,1.2*U))]});g.add(many(rr,mG));for(let i=2;i<9;i++){const a=-PI/2+(i-5)*.42,o=txt(''+i,1.5);o.rotation.z=a+PI/2;put(g,o,Math.cos(a)*5.3,Math.sin(a)*5.3,2.45)}L(g,lx(x),163.2,z-1.4);P(id,g,{turn:1,zoom:6})}
  for(const y of [177,472])L(cyl(1.9,.4,k.mat('#4a4440')),lx(873),ly(y),z);
  /* hinged LCD panel */
  const pv=k.group(root,46*U,0,23*U);lcdPivot=pv;const lp=new T.Group;const sh2=side([[.6,159],[.6,222],[102,222],[106,220],[107.6,214],[109,190],[107.6,166],[106,161],[102,159]],10,m1,1.4);sh2.position.z=-4.6*U;lp.add(sh2);pv.add(lp);
  const ps2=k.face(pv,'left',0,0,5.4*U);{const q=txt('4K',11,{color:'#8d9396'});q.scale.x=1.7;put(ps2,q,88,184,.1)};
  const bk=k.face(pv,'right',0,0,-4.6*U);put(bk,rbox(98,57,.4,2,k.mat('#0a0b0c',{roughness:.2})),-55,190.5,0);const sc=k.screen(86.5*U,51.9*U,800,(g,w,h,st)=>drawScreen(g,w,h,st.cam||{}));put(bk,sc,-55,190.5,.55);P('lcd',sc,{zoom:9,n:[0,0,1],az:0,el:0});put(pv,box(1.4,10,1.6,m3),108.6,190,-3)}

 /* ---------- sound inputs on the far side of the handle ---------- */
 {tag(flat([sect(90,[[-24,150.6],[-24,182],[-46,182],[-48,180],[-48,152.6],[-46,150.6]]),sect(146,[[-24,150.6],[-24,182],[-46,182],[-48,180],[-48,152.6],[-46,150.6]])],m1));
  for(const [id,x,n] of [['xlr2',132.6,'INPUT 2'],['xlr1',106,'INPUT 1']]){const g=new T.Group;g.add(k.xlr(3,{r:11.5*U,a:PI/2+PI,m:m2}));put(g,rbox(8,4.4,2.2,1,met),0,10.8,.5);put(g,txt('PUSH',1.4,{color:'#33373a'}),0,10.8,2.8);R(g,x,167,-48);P(id,g,{zoom:8});R(txt(n,1.8),x,153.4,-48.1)}for(const [x,y] of [[144,179],[119.4,179],[125,155],[94,155]])R(k.screw(1.3*U),x,y,-48);
  /* holder: hinged ring with a thumbscrew */
  const h=new T.Group;root.add(h);const r=ring(18.7,14.2,33,m1);r.rotation.y=PI/2;put(h,r,100,204,-66.8);const br=flat([sect(100,[[-24,193],[-24,211],[-40,212],[-54,217],[-54,190]]),sect(133,[[-24,193],[-24,211],[-40,212],[-54,217],[-54,190]])],m1);h.add(br);for(let i=0;i<3;i++){const p=skin([0,1].map(e=>{const a=.9+i*2.1;return [[-.5,13],[.5,13],[.5,14.6],[-.5,14.6]].map(([w,q])=>[101+e*31,204+Math.sin(a+w*.7)*q,-66.8+Math.cos(a+w*.7)*q])}),rub,3);h.add(p)}
  const kn=new T.Group;kn.add(cyl(6,9.6,met));put(kn,cyl(2.5,10,mG),0,0,-8);for(let i=0;i<30;i++){const a=i/30*2*PI;const b=box(.6,.6,9,met);b.position.set(Math.cos(a)*6*U,Math.sin(a)*6*U,4.8*U);kn.add(b)}TP(kn,117,217.4,-45.7);h.attach?.(kn);const hg=cyl(2.4,33,mG);hg.rotation.y=PI/2;put(h,hg,100,204,-85.4);P('micholder',h,{n:[0,.4,-1],zoom:11});
  for(const [x,y,zz] of [[130,151,-20],[150,170,-40]]){const c=new T.Group;put(c,box(13,1.6,10,mG),0,6,0);put(c,box(13,14,1.6,mG),0,0,-5);put(c,box(13,1.6,8,mG),0,-7,-1);put(c,box(13,4,1.4,mG),0,-5.6,2.6);if(x==150){c.rotation.y=PI/2;c.scale.setScalar(.8)}put(root,c,x,y,zz);P('clamp',c,{n:[0,0,-1],zoom:9})}}
 /* external microphone (sold separately), with foam and cable */
 {const g=new T.Group;root.add(g);const ax=(pr,m)=>g.add(lathe(pr,m,204,-66.8));ax([[96,10],[96,13.6],[150,13.6],[152,10.5],[156,10.5]],m3);ax([[-14,.1],[-13,12],[-8,18.5],[0,21],[60,22.4],[92,22.4],[96,20],[97,13]],k.mat('#232323',{roughness:1,metalness:0}));ax([[150,7.6],[172,7.6],[174,5],[186,4]],rub);
  g.add(k.cable([[186,204,-66.8],[200,190,-66],[203,160,-60],[180,140,-52],[150,144,-46],[120,142,-44],[98,132,-56],[92,122,-70],[96,132,-84],[104,150,-82]].map(p=>p.map(v=>v*U)),2.6*U,rub));const pg=k.group(g,106*U,167*U,-48*U);pg.rotation.set(.0,PI,0);put(pg,cyl(9.2,20,met),0,0,.5);const bt=cyl(9,20,rub,{top:4});put(pg,bt,0,0,20);g.add(k.cable([[106,167,-86],[105,158,-90],[102,146,-86]].map(p=>p.map(v=>v*U)),2.8*U,rub));k.extra('mic',g);P('extmic',g,{n:[0,0,-1],zoom:15})}

 /* ---------- rear ---------- */
 {/* battery bay */
  tag((()=>{const o=side([[300,92],[353.6,92],[351,118],[346,126.5],[300,126.5]],48.5,m1,.6);o.position.z=-28*U;return o})());put(root,box(52,10,49,m1),326,5.4,-3.8);
  B(rbox(46.5,82,1,1,m2),300,51,-3.8);const bay=new T.Group;bay.add(rbox(40,78,.8,1,m3));for(const [y,s] of [[24,1],[17,1]]){const p=k.plate([[-16,-8+y],[0,y],[16,-8+y],[16,-9.4+y],[0,-1.4+y],[-16,-9.4+y]].map(p=>p.map(v=>v*U)),.4*U,mG,.05*U);put(bay,p,0,0,.8)}for(const [x,y] of [[14,30],[-14,24],[-17,1],[14,3],[-17,-28],[14,-28]])put(bay,k.screw(1.7*U),x,y,.8);for(let i=0;i<8;i++)put(bay,box(1.4,6,.6,gold),-9+i*2.6,-35,1);put(bay,txt('⊕            ⊖',2.6),0,-28,1);B(bay,301.1,51,-3.8);P('contacts',bay,{zoom:10});
  const bt=new T.Group;put(bt,rbox(45,78.5,46,2.5,k.mat('#202225',{roughness:.55})),0,0,0);put(bt,k.frame(3*U,3*U,.3*U,.35*U,.2*U,'#8f9698'),0,16,46);const v=k.plate([[-1.8,5],[1.8,5],[0,-5]].map(p=>p.map(v=>v*U)),.2*U,'#8f9698',.02);put(bt,v,0,-28,46);B(bt,303,51,-3.8);k.extra('battery',bt);P('battery',bt,{zoom:13});
  /* SD slots, lamps and cover */
  const f=k.group(root,352.6*U,105.5*U,0);f.rotation.set(0,PI/2,0,'YXZ');f.rotation.x=-.1;const S=(o,z,y,d=0)=>put(f,o,-z,y,d);S(rbox(37,25,.6,2,'#0a0b0c'),0,0,0);
  [['slota',5],['slotb',-2.4]].forEach(([id,y])=>{const g=new T.Group;g.add(rbox(26,4.4,1,1,mG));put(g,box(23.5,2,.4,'#000000'),0,0,1);put(g,box(23,1.5,1.4,k.mat('#24488c')),0,0,.8);S(g,0,y,.4);P(id,g,{zoom:7})});
  for(const [y,l] of [[4,'A'],[-3,'B']]){const g=new T.Group;g.add(rbox(4.6,1.8,.8,.8,k.mat(l=='A'?'#149a28':'#3a4a3c',l=='A'?{emissive:'#2aa838',emissiveIntensity:1}:{})));S(g,-23.4,y,.4);P('access',g,{zoom:6});S(txt(l,2),-23.4,y+3,.5)}
  const cc=new T.Group;put(cc,rbox(37,25,2.4,2,m1),0,0,0);put(cc,rbox(20,16,.4,1.4,k.mat('#6d7376',{metalness:.4,roughness:.15})),0,-1,2.4);S(cc,0,0,1.8);k.extra('open',cc,true);const co=new T.Group;put(co,rbox(37,25,2.4,2,m1),0,12.5,0);put(co,rbox(30,20,.4,1.4,m3),0,12.5,2.4);co.rotation.x=-.12;S(co,0,13,2);k.extra('open',co);P('sdcover',cc,{zoom:8});P('sdcover',co,{zoom:8});const pin=cyl(1.8,34,mG);pin.rotation.y=PI/2;S(pin,17,14,1.6);
  const ss=cyl(3.1,2.4,btnM);B(ring(4,3.3,.6,m3),348.2,104,26.2);B(ss,348,104,26.2);P('slotsel',ss,{press:1,zoom:7});B(txt('SLOT\nSEL',1.7),347.8,111.6,26);
  const br=rbox(11,11,3,2,btnM);B(br,351.6,88,28.4);P('battrel',br,{press:1,zoom:7});B(txt('BATT.\nRELEASE',1.6),351.6,97,28);
  /* EXT.SLOT */
  const xo=new T.Group;put(xo,rbox(15,64,.6,2,'#08090a'),0,0,0);put(xo,cyl(2.6,1.2,mG),1,24,.6);put(xo,k.usbc(),0,-18,.6);put(xo,rbox(4,14,1,1.4,mG),1,-18,.4);B(xo,354.1,53,28);k.extra('open',xo);P('extslot',xo,{zoom:9});
  const xc=new T.Group;xc.add(rbox(15.5,70,1.8,3,rub));put(xc,txt('EXT.\nSLOT',2.2,{color:'#6c7275'}),0,6,1.85);B(xc,354,53,28.4);k.extra('open',xc,true);P('extslot',xc,{zoom:9});
  const wr=rbox(15,78,1.6,4,rub);const wg=k.group(root,345.6*U,56*U,44.6*U);wg.rotation.y=.86;wg.add(wr);
  /* terminal columns */
  const c1=k.group(root,252*U,0,-43.8*U);c1.rotation.y=PI/2;put(c1,rbox(31.6,117.6,114,6,m1),0,59.4,0);
  const OB=[[-56,.6],[-80,9],[-88,22],[-88,72],[-79,95],[-61,107],[-56,107]],sc=(x,d)=>sect(x,OB.map(([z,y])=>[z<-60?z+d:z,y]));tag(flat([sc(293,9),sc(300,7),sc(356,0),sc(364,1.6)],m1));
  B(rbox(28,66,.5,2,m3),365.8,82,-43.6);
  const tm=(id,o,z,y,x=366.2,lab,lz,ly2)=>{B(o,x,y,z);P(id,o,{zoom:7});if(lab)B(txt(lab,1.9),x+.1,ly2??y-6,lz??z)};
  tm('aux',(()=>{const g=new T.Group;g.add(ring(4.6,3.4,1.4,mG));g.add(k.jack(3*U));return g})(),-44.2,97.4,366.2,'AUX',-50,90.5);
  tm('hdmi',(()=>{const g=new T.Group;g.add(rbox(7.6,21,.6,1.4,mG));const p=k.plate([[-2.9,-7.3],[1.1,-7.3],[2.8,-5.4],[2.8,5.4],[1.1,7.3],[-2.9,7.3]].map(p=>p.map(v=>v*U)),1.6*U,met,.1*U);p.position.z=.4*U;g.add(p);const q=k.plate([[-2.2,-6.5],[.8,-6.5],[2.1,-5],[2.1,5],[.8,6.5],[-2.2,6.5]].map(p=>p.map(v=>v*U)),.4*U,'#000000',.02*U);put(g,q,0,0,1.8);put(g,box(.9,10,.5,gold),-.2,0,2.2);return g})(),-43.2,77,366.2,'HDMI',-52.4,77);
  B(box(29,.5,.3,'#0a0b0c'),366,46.6,-43.6);B(box(29,.5,.3,'#0a0b0c'),366,27.4,-43.6);
  tm('remote',(()=>{const g=new T.Group;g.add(ring(5.2,3.6,1.2,mG));g.add(k.jack(2.9*U));return g})(),-44.4,38,366,'REMOTE',-44,30.6);
  tm('dc',(()=>{const g=new T.Group;g.add(ring(7,5.6,1.6,mG));g.add(cyl(5.6,.4,'#000000'));put(g,cyl(1,3,met),0,0,.4);return g})(),-41.8,16.4,366,'DC',-52,16.4);
  B(rbox(21,60,.5,2,m3),363.6,69,-72);
  tm('host',(()=>{const g=new T.Group;g.add(k.frame(6.8*U,15*U,3*U,.6*U,.4*U,met));put(g,box(5.4,13.4,.3,'#000000'),0,0,.3);put(g,box(1.8,12,1.6,'#e8eaea'),-1.2,0,1);for(let i=0;i<4;i++)put(g,box(.3,1.4,1,gold),-.2,-4+i*2.7,1.6);return g})(),-69.5,75,364,'HOST',-70,64.8);
  tm('lan',(()=>{const g=k.rj45();g.scale.setScalar(.78);g.rotation.z=PI/2;const h=new T.Group;h.add(g);return h})(),-72,52,364.2,'LAN',-70,41.4);
  tm('sdi',(()=>{const g=k.bnc();g.remove(g.children[0]);g.children[0].material=k.mat('#a9afb0',{metalness:.9,roughness:.32});g.scale.setScalar(.8);const h=new T.Group;h.add(ring(8.6,6.6,.8,mG));h.add(g);return h})(),-70,23,363.4,'SDI\nOUT',-81,33);
  for(const [z,y] of [[-37,111],[-79,75],[-79,38]])B(k.screw(1.6*U),z>-60?366.2:364.2,y,z);
  /* closed rubber covers */
  const cv=(w,h,z,y,x,labs,r=3)=>{const g=new T.Group;g.add(rbox(w,h,5.4,r,rub,1.2));labs.forEach(([t,ly])=>put(g,txt(t,2.3,{color:'#6c7275'}),0,ly,5.5));B(g,x,y,z);k.extra('open',g,true);return g};
  P('covers',cv(30.6,70,-43.8,82,366.4,[['AUX',18],['HDMI',-6]]),{zoom:10});P('covers',cv(30.6,18.6,-43.8,37,366.4,[['REMOTE',0]]),{zoom:10});P('covers',cv(30.6,26,-43.8,14,366.4,[['DC',0]]),{zoom:10});P('covers',cv(24,62,-71.6,70,363.4,[['HOST',8],['LAN',-18]]),{zoom:10});P('covers',cv(20,20,-70.5,23,363.4,[['SDI OUT',0]],9),{zoom:10});
  /* one cover hangs open beside the battery, as in the drawing on page 30 */
  const op=side([[367,48],[367,117],[390,117],[393,114],[393,51],[390,48]],4,rub,1);op.position.z=-31*U;root.add(op);k.extra('open',op);P('covers',op,{n:[0,0,1],zoom:10});
  /* headphone and time code on the far side */
  const rs=k.group(root,312*U,0,-82.4*U);rs.rotation.y=PI+.118;const Q=(o,x,y,z=0)=>put(rs,o,-(x-312),y,z);Q(rbox(22,64,.5,3,m3),312,49,0);
  const q1=(id,o,x,y,z)=>{Q(o,x,y,z);P(id,o,{zoom:7})};q1('phones',(()=>{const g=new T.Group;g.add(ring(4.8,3.3,1.2,mG));g.add(k.jack(3*U));return g})(),312,69,.4);
  q1('tcsw',(()=>{const g=new T.Group;g.add(rbox(4.4,9,.5,1,'#050606'));put(g,rbox(3.4,4.2,2,.6,mG),0,2,.4);return g})(),310,48.6,.4);Q(txt('IN\nOUT',1.7,{align:'left'}),315.6,48.6,.8);
  q1('tc',(()=>{const g=k.bnc();g.remove(g.children[0]);g.children[0].material=k.mat('#a9afb0',{metalness:.9,roughness:.32});g.scale.setScalar(.74);const h=new T.Group;h.add(ring(8,6.2,.6,mG));h.add(g);return h})(),312,31,.4);Q(txt('TC',2),319.4,40.4,.8);Q(box(21,.5,.3,'#0a0b0c'),312,56.4,.5);
  /* headphone symbol */{const a=new T.Mesh(new T.TorusGeometry(1.5*U,.25*U,6,16,PI),new T.MeshBasicMaterial({color:W}));Q(a,312,60,.8);for(const s of [-1,1])Q(rbox(.9,1.6,.2,.3,W,0),312+s*1.5,59.6,.8)}
  const rc=(h,y,t)=>{const g=new T.Group;g.add(rbox(22.4,h,2.6,3.4,rub,.8));if(t)put(g,txt(t,2,{color:'#6c7275'}),0,-h/5,2.7);Q(g,312,y,.6);k.extra('open',g,true);P('covers',g,{zoom:10})};rc(25,69,'');rc(38,36.4,'TC\nIN/OUT');
  const mount=new T.Group;for(const [x,y] of [[329,66],[355,52.5],[329,52],[329,25.6]]){const g=new T.Group;g.add(ring(2.1,1.4,.4,met));g.add(cyl(1.4,.1,'#000000'));Q(g,x,y,.1)}
 }
 /* wireless antennas, GY-HC550 only */
 if(model=='550'){for(const [x,z,y0] of [[305.5,-68,98],[347.6,-73,97]]){const g=new T.Group;put(g,cyl(9,4,mG),0,0,0);put(g,cyl(7.4,3,met),0,0,3.4);put(g,cyl(8.6,20,m2,{top:7.4}),0,0,6);put(g,cyl(4.9,20,m2,{top:4.4}),0,0,26);put(g,cyl(4.3,212-y0-46-4.3,rub),0,0,46);const t=new T.Mesh(new T.SphereGeometry(4.3*U,20,10),rub);put(g,t,0,0,212-y0-4.3);TP(g,x,y0,z);P('antenna',g,{n:[0,0,-1],zoom:13,at:[0,0,60*U]})}}
 /* ---------- underside ---------- */
 {UN(rbox(52,62,1.2,3,m3),211,1,0);const g=new T.Group;for(const [x,r] of [[-11,4.8],[11,3.2]]){put(g,ring(r+2.4,r,1,met),x,0,0);put(g,cyl(r,.3,'#000000'),x,0,0)}put(g,cyl(2.2,.4,'#000000'),0,0,0);UN(g,211,-.2,0);P('tripod',g,{zoom:11});for(let i=0;i<14;i++)UN(box(.8,58,.3,mG),190+i*3.2,-.2,0)}
}
