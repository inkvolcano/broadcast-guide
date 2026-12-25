/* 3D model of the JVC GY-HM70.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front edge of the hood (0) to the batteries (476),
   y up from the base (0) to the knob of the microphone holder (232), z from the lens axis, positive on the LCD side.
   Measured from the three views of the dimension drawing on page 127 of the Detailed User Guide. The rear, the grip side and colours follow the
   drawings on pages 111 and 112 and the maker's product photos. */
const U=1/25,OX=238,OY=108,CY=71.8;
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


 const ringX=(x,r,m,n,w,h,d)=>around(n,x,r,w,h,d,m);
 const cyx=(x,y,z,r,l,m,o)=>{const c=cyl(r,l,m,o);c.rotation.y=PI/2;return put(root,c,x,y,z)};
 const lampOf=(o,c)=>o;
 const wrap=(g,id,x)=>{k.extra(id,g,x);return g};
 /* ---------- hood and lens cover ---------- */
 {const g=new T.Group;root.add(g);const n=96,O=(x,a,b,e=3.4)=>oval(x,a,b,CY,0,e,n);
  g.add(skin([O(0,70,53),O(30.4,68,50.6),O(31.4,66.6,49.6),O(42,65,48.6,3.2),O(50,52,47,2.5),O(57,45.4,45.4,2)],m2,0,[1,2]));
  const inn=[O(0,70,53),O(1,67.6,50.8),O(8,63,47.5)];g.add(skin(inn,m3,0));
  /* sides and steps down to the window */
  const pl=(x,w,h,w2,h2)=>{const sh=new T.Shape;O(x,w,h).forEach((p,i)=>i?sh.lineTo(p[2]*U,(p[1]-CY)*U):sh.moveTo(p[2]*U,(p[1]-CY)*U));const q=new T.Path;q.moveTo(-w2*U,-h2*U);q.lineTo(-w2*U,h2*U);q.lineTo(w2*U,h2*U);q.lineTo(w2*U,-h2*U);q.lineTo(-w2*U,-h2*U);sh.holes.push(q);FN(k.mesh(new T.ExtrudeGeometry(sh,{depth:.8*U,bevelEnabled:false}),m2),x,CY,0)};
  pl(8,63.2,47.7,50,29.6);
  for(let i=0;i<8;i++){const w=50-i*1.45,h=29.6-i*.55,x=8+i*3;for(const [a,b,c,d] of [[w*2,1,0,h],[w*2,1,0,-h],[1,h*2,w,0],[1,h*2,-w,0]])FN(box(a,b,3.6,i%2?m3:m2),x+1.8,CY+d,c);
   if(i<7)for(const [a,b,c,d] of [[w*2,.6,0,h-.5],[w*2,.6,0,.5-h],[1.4,h*2,w-.8,0],[1.4,h*2,.8-w,0]])FN(box(a,b,.4,m2),x+3.6,CY+d,c)}
  for(const s of [1,-1])for(const y of [-1,1])FN(box(11,.6,.4,m3),7.2,CY+30*y,s*57);
  g.children.push?0:0;UN(rbox(9,14,5,1.4,m2),37,22,0);
  k.extra('hood',g);P('hood',g,{n:[-.6,0,.8],zoom:17,at:[15*U,CY*U,69*U],el:.1});
  /* release button on the grip side of the hood's rear */
  const f=k.group(root,52*U,(CY+33)*U,-36*U);f.rotation.set(-.85,PI,0,'YXZ');f.rotation.order='YXZ';f.add(rbox(10,18,3,2,m2));const b=cyl(4.6,1.6,mG);put(f,b,0,0,3);for(let i=-2;i<3;i++)put(b,box(6,.5,.5,m3),0,i*1.4,1.6);k.extra('hood',f);P('hoodrel',b,{n:[-.5,0,1],press:1,zoom:9});
  /* lens cover switch on the LCD side */
  const c=k.group(root,51*U,75*U,52*U);c.add(rbox(12,29,5,2,m2));put(c,box(8,23,.4,m3),0,0,5);const l=rbox(8,8.4,3.2,1,mG);for(let i=-2;i<3;i++)put(l,box(7.4,.5,.5,m3),0,i*1.5,3.2);put(c,l,0,2.4,4.8);k.extra('hood',c);P('coversw',l,{zoom:7});
  /* cover: two plates behind the window */
  const cv=new T.Group;root.add(cv);for(const s of [1,-1]){const q=box(79,25.2,1,m3);const p=new T.Group;p.add(q);k.put(root,p,0,0,0);root.remove(p);cv.add(p);p.rotation.y=-PI/2;p.position.set(33*U,(CY+s*12.8)*U,0)}k.extra('cover',cv);P('cover',cv,{n:[-1,0,0],zoom:12});
  /* lens */
  lathe([[36,40],[36,30],[40,27],[40,24.6],[44,23],[44,20],[48,19]],m3);lathe([[36,40],[57,40]],m3);
  const gl=new T.Mesh(new T.SphereGeometry(30*U,48,24,0,2*PI,0,.72),new T.MeshStandardMaterial({color:'#05060a',metalness:.6,roughness:.06,envMapIntensity:.9}));gl.rotation.z=PI/2;put(root,gl,46+30,CY,0);
  const g2=new T.Mesh(new T.SphereGeometry(16*U,40,20,0,2*PI,0,.8),new T.MeshStandardMaterial({color:'#2d6a4a',metalness:.5,roughness:.1,transparent:true,opacity:.4}));g2.rotation.z=PI/2;put(root,g2,45.4+16,CY,0);P('lens',gl,{n:[-1,0,0],zoom:11,at:[46*U,CY*U,0]})}
 /* ---------- barrel ---------- */
 lathe([[56,40],[56,44],[63.4,42]],m2);put(root,around(96,60,43.6,6,2.2,1.5,mG),0,CY,0);
 lathe([[63.4,42],[63.6,40],[71,36],[71.4,34],[73,34]],m2);
 {const g=new T.Group;root.add(g);const o=lathe([[72.6,30],[72.6,34.6],[83.4,34.6],[83.4,30]],m3);root.remove(o);g.add(o);put(g,around(44,78,35,10.4,1.6,3.8,rub),0,CY,0);P('focusring',g,{turn:1,n:[0,0,1],zoom:10,at:[78*U,CY*U,36*U]})}
 lathe([[83.4,33],[84,35.4],[95.4,35.4],[95.8,34.6],[96.4,36.8],[119,36.8],[119.4,42]],m2);lathe([[105,36.95],[106,36.95]],sil);
 /* front block round the lens */
 lathe([[119,30],[119,45.4],[121,47],[148,47],[152,46]],m1,71.4);lathe([[123.4,47.1],[124.6,47.1]],met,71.4);
 {const Z=46.6;L(rbox(9.4,22.6,1.2,3.4,m3),134.6,71.2,Z);const s=rbox(6.4,14.6,2.6,1,mG);for(let i=-4;i<5;i++)put(s,box(6,.6,.5,m3),0,i*1.5,2.6);L(s,134.6,73.2,Z+.6);P('afmf',s,{zoom:7});L(txt('AF',2),143.4,76.4,Z-.2);L(txt('MF',2),143.4,68.6,Z-.2)}
 /* lower bulge with the dial and two buttons */
 {root.add(skin([oval(106.6,9.6,9.6,34,34,2.4),oval(108,11,11,34,34,2.6),oval(119,11.6,11.6,34.4,33.6,3),oval(150,12.6,12,35,34,4),oval(156,12.6,12,35,34,4)],m1,1));root.add(flat([[106.6],[108]].map(([x])=>sect(x,[[24,24],[44,24],[44,44],[24,44]].map(([z,y])=>[34+(z-34)*.5,34+(y-34)*.5]))),m1));
  const Z=46;for(const [id,x,t] of [['set',132,'SET'],['whtbal',144.2,'WHT BAL']]){const g=new T.Group;g.add(ring(4.4,3.5,.6,m3));put(g,cyl(3.4,1.8,btnM),0,0,0);if(id=='whtbal')put(g,k.mesh(new T.SphereGeometry(.7*U,10,8),btnM),0,0,1.8);L(g,x,32.6,Z+.3);P(id,g,{press:1,zoom:5.5});L(txt(t,1.6),x,39,Z+.8)}
  L(rbox(7,14,.6,1,m3),118.6,34,Z-.6);const w=new T.Group,c=cyl(6,5,rub);c.rotation.y=PI/2;put(w,c,-2.5,0,0);for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(5,.7,.8,mG);b.position.set(0,Math.sin(a)*6*U,Math.cos(a)*6*U);b.rotation.x=-a;w.add(b)}L(w,118.6,34,Z-4);P('adj',w,{zoom:5.5,at:[0,0,4*U],n:[0,0,1]});L(txt('ADJ.',1.6),112.6,43,Z-3.4)}

 /* ---------- main body: sections across x ---------- */
 {const S=(x,yb,yt,tp,tn,ym,sp,sn,zp,zn,yl,bp,bn)=>sect(x,fillet([[tp,yt],[sp,ym],[zp,ym-10],[zp,yl],[bp,yb],[bn,yb],[zn,yl],[zn,ym-10],[sn,ym],[tn,yt]],5));
  root.add(flat([S(151,24,116,20,-20,100,38,-38,46,-46,46,30,-30),S(153,8,117.6,24,-24,104,42,-42,48.4,-48,30,34,-40),S(160,2,118,26,-26,106,44,-44,49.4,-49,26,34,-42),S(187,2,126,26,-28,110,45,-46,49.4,-50,26,36,-42),S(191,2,134,24,-27,112,44,-45,47,-50,26,36,-42),S(195,2,136.8,22,-26,112,43,-44,45.8,-50,26,36,-42),S(262,2,136.8,22,-26,112,43,-45,45.8,-52,26,36,-42),S(268,8,136.8,22,-26,112,43,-45,45.8,-52,30,36,-42),S(276,25,136.8,22,-26,112,43,-45,45.8,-53,42,38,-42),S(284,29,137,22,-26,112,43,-46,45.8,-54,44,38,-42),S(298,32,141.4,22,-26,116,43,-46,46,-55,48,38,-43),S(308,34,149,23,-27,122,43,-46,46,-56,50,38,-43),S(315,35,157.6,24,-28,130,43,-46,46,-56,51,38,-43),S(338,38,159,30,-32,144,44,-47,46.4,-57,54,38,-44)],m1));
  root.add(flat([S(338,38,159,32,-32,148,46,-48,46.6,-57,54,38,-44),S(352,39,159.6,33,-33,150,48,-49,52.6,-58.6,56,40,-46),S(380,40,159.6,33,-33,150,48,-52,53,-62,60,40,-47),S(404,41,159,33,-34,149,48,-54,52.6,-64,62,40,-48),S(432,42,157.4,32,-33,146,46,-53,52,-64,64,40,-48),S(446,42,154,31,-33,142,42,-49,44,-60,66,38,-46),S(462,47,150,29,-34,136,38,-45,42,-45,70,36,-42),S(468,54,146,28,-34,132,36,-43,38,-44,74,35,-42),S(471.4,58,140,27,-33,128,35,-42,37,-43,78,34,-41)],m1))}
 /* dark step under the shoulder part */
 {const g=new T.Group;root.add(g);const pr=[[270,3],[283.4,26],[290,28],[345,39],[372,42],[405,42.6],[455,42],[458.4,38],[467,16],[467,10],[464,5],[459,2],[418,2],[400,7],[378,11],[356,12.4],[334,11],[312,7],[292,2],[273,2]],X=[-50,-47,-42,42,47,50],q=[.93,.985,1,1,.985,.93],cx=370,cy=22;
  g.add(mesh(...(()=>{const pos=[],idx=[],n=pr.length;X.forEach((z,i)=>pr.forEach(([x,y])=>pos.push(cx+(x-cx)*(.985+.015*q[i]),cy+(y-cy)*q[i],z)));for(let i=0;i<X.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}return [pos,idx]})(),m1));
  for(const z of [-50,50]){const s=side(pr.map(([x,y])=>[370+(x-370)*.984,22+(y-22)*.93]),.6,m1,.2);put(root,s,0,0,z>0?49.8:-50.4);root.remove(s);g.add(s)}
  const pad=[];for(let i=0;i<12;i++){const x=300+i*9.4,y=12.4-((x-356)/44)**2*5.2;pad.push([1.2,1,70,new T.Matrix4().makeTranslation(x*U,(y-.3)*U,0)])}g.add(many(pad,rub));
  B(flat([sect(0,[[-26,38],[26,38],[14,18],[-14,18]].map(([z,y])=>[z,y])),sect(.4,[[-26,38],[26,38],[14,18],[-14,18]])],m2),0,0,0).visible=false;
  P('pad',g,{n:[0,-.2,1],zoom:14,at:[380*U,24*U,50*U]})}

 /* ---------- buttons on the LCD side ---------- */
 {const Z=49.4;L(rbox(32,54,.5,2,m2),170,75.6,Z-.3);const lb=(t,x,y)=>L(txt(t,1.5),x,y,Z+.3);
  for(const [y,ids] of [[89.6,[['mode','MODE'],['cammedia','CAM/\nMEDIA']]],[72.3,[['iauto','i.AUTO'],['ae','AE ±']]],[55,[['shutter','SHUTTER'],['iris','IRIS']]]]){L(rbox(23,7.2,.7,3.4,m3),170,y,Z+.1);L(box(1.6,4.4,1,mG),170,y,Z+.5);ids.forEach(([id,t],i)=>{const x=i?175.8:164.2,g=new T.Group;if(y==72.3)g.add(cyl(3.3,2,btnM));else g.add(rbox(8,5,2,2.4,btnM));if(/cammedia|shutter/.test(id))put(g,k.mesh(new T.SphereGeometry(.6*U,10,8),btnM),0,0,2);L(g,x,y,Z+.5);P(id,g,{press:1,zoom:5.5});lb(t,x,y+(id=='cammedia'?6.9:5.8))})}
  /* card door */
  L(rbox(11.4,7.4,.8,1.8,m3),178.6,23.6,46.4);const s=rbox(6,4.6,2,.8,mG);for(let i=-1;i<2;i++)put(s,box(.6,4,.4,m3),i*1.6,0,2);L(s,179.6,23.6,47);P('doorlock',s,{zoom:6});L(txt('DOOR LOCK',1.3),177,29,46.6);
  const F=k.group(root,222.6*U,18*U,43.2*U);F.rotation.x=.16;F.add(rbox(69,24,3,2.6,m2,.4));put(F,rbox(63,18.6,.4,1.6,slotM),0,.4,3);const sl=new T.Group;put(F,sl,0,0,0);for(const [x,t] of [[-15,'A'],[15,'B']]){put(sl,rbox(27,4,.8,.8,m3),x,4.6,3.2);put(sl,box(24.4,2.2,.3,k.mat('#2b4d8c',{roughness:.5})),x,4.6,4);put(sl,txt(t,2.6),x,-1.4,3.5)}put(sl,txt('SD',2),0,-1.4,3.5);P('slots',sl,{zoom:8});
  const d=rbox(67,23,2,2.2,m1,.4);put(F,d,0,0,3);put(d,rbox(23,4,1.4,1.8,m2),0,10.6,1.6);k.extra('door',d,true);P('slotdoor',d,{zoom:9});const d2=k.group(F,0,-11.4*U,3*U);d2.rotation.x=1.9;put(d2,rbox(67,23,2,2.2,m1,.4),0,11.4,0);k.extra('door',d2)}
 /* ---------- LCD ---------- */
 {const g=new T.Group;L(rbox(124,60,.6,5,m2),250,72,45.4);L(rbox(110,48,.4,3,m3),252,72,46);const n=new T.Shape;n.absarc(0,0,12*U,-PI/2,PI/2);const nb=k.mesh(new T.ExtrudeGeometry(n,{depth:.7*U,bevelEnabled:false}),m3);L(nb,311.6,72,45.4);
  const pv=k.group(root,191*U,0,46.4*U);lcdPivot=pv;const pn=side(fillet([[0,44.4],[117,44.4],[119.6,50],[120.4,72],[119.6,94],[116,100],[0,100]],4),5.4,m1,.8);k.put(pv,pn,0,0,0);P('lcdcover',pn,{zoom:12,n:[0,0,1]});for(const [w,h,x] of [[13,32,24.6]])k.put(pv,rbox(w,h,.7,.6,m1),x*U,72*U,5.2*U);k.put(pv,box(.5,55,.3,m3),31.2*U,72*U,5.5*U);
  const bk=k.face(pv,'right',0,0,-.1*U);put(bk,rbox(84,51,.6,3,k.mat('#08090a',{roughness:.2})),-73,72,0);const sc=k.screen(66.4*U,37.35*U,960,(g,w,h,st)=>drawScreen(g,w,h,st.cam));put(bk,sc,-73,72,.7);P('lcd',sc,{zoom:9,n:[0,0,1]})}
 /* ---------- side panel and speaker ---------- */
 {const o=[[343,156.6],[418,156.6],[432,150],[438,140],[443,120],[445,96],[442,82],[434,74],[424,70],[351,54.6],[354,70],[355,100],[352,128],[347,146]];const s=side(fillet(o,5),1.8,m2,.8);put(root,s,0,0,52.2);const i=side(fillet([[352,140],[420,140],[424,120],[426.6,95],[423,89],[357.6,75],[357,110]],4),.7,m1,.4);put(root,i,0,0,54);
  const g=new T.Group;g.add(cyl(7,.5,m3));for(let a=0;a<6;a++)for(let b=0;b<6;b++)put(g,cyl(.6,.2,k.mat('#3a3d40',{roughness:.6})),(a-2.5)*1.5,(b-2.5)*1.5,.5);L(g,372,135.6,54.1);P('speaker',g,{zoom:7});L(k.screw(3*U),418,135.6,54);L(k.screw(3*U),335.6,135.6,45.4)}

 /* ---------- handle ---------- */
 {/* front head */
  const H=(x,s,y0,y1)=>sect(x,[[-23,1],[23,1],[29,.88],[28,.16],[21,0],[-21,0],[-28,.16],[-29,.88]].map(([z,y])=>[z*s,y0+(y1-y0)*y]));
  root.add(flat([H(93,.84,166,201),H(94.6,.95,161,207),H(99,1,157.6,210),H(110,1,153.8,214),H(145,1,152.4,215),H(152,.92,153,217),H(170,.76,166,216),H(182,.6,188,214.4),H(200,.56,197,213)],m1));
  const f=new T.Group;f.add(rbox(47,36,1.2,6,m2));const dots=[];for(let j=0;j<14;j++)for(let i=0;i<27;i++){const x=(i-13)*1.62+(j%2?.8:0),y=(j-6.5)*2.3;if(Math.abs(x)>21-Math.abs(y)*.12||(Math.abs(x)<10.5&&y>7)||(Math.abs(x)<10.5&&y<-12))continue;dots.push([1,1.2,.3,new T.Matrix4().makeTranslation(x*U,y*U,1.35*U)])}f.add(many(dots,k.mat('#4a4e51',{roughness:.7})));FN(f,93.4,183,0);P('intmic',f,{zoom:8});
  const t=lampOf(flat([[[-9,167],[9,167],[6,171.4],[-6,171.4]].map(([z,y])=>[0,y,z]),[[-9,167],[9,167],[6,171.4],[-6,171.4]].map(([z,y])=>[-1.6,y,z])],k.mat('#d8dcde',{roughness:.4})),'#ff3b30');k.put(root,t,92.2*U,0,0);P('tally',t,{n:[-1,0,0],zoom:7,at:[92*U,169*U,0]});
  /* front post */
  root.add(flat([[153,143,174],[140,147,181],[128,151.6,188],[116,153,188]].map(([y,a,b],i)=>[[a,y,-22],[a,y,22],[a+4,y,26],[b,y,26],[b,y,-26],[a+4,y,-26]]),m1));for(const z of [-15,15])FN(box(1,30,.4,m3),152.6,134,z).rotation.x=0;
  /* bar and rear loop */
  const bar=[[176,213.6],[343.6,213.4],[350,206],[350,158],[314.6,157.4],[317,164],[321,175],[320.6,182],[317,188],[311,191],[303,192],[290,195.4],[200,196],[186,190],[172,196]];const b=side(fillet(bar,2),31,m1,3);put(root,b,0,0,-15.5);
  P('handle',b,{n:[0,1,.2],zoom:14,at:[260*U,213*U,0]});
  /* rear spine */
  const R=(x,yt,a,c,yb=154)=>sect(x,[[-a,yt],[a,yt],[a+2,yt-3],[c,yb],[-c,yb],[-a-2,yt-3]]);root.add(flat([R(322,196,13,18,157),R(343,213,13,24,157),R(346,210.4,13.4,25),R(361,187.6,16,28),R(368,182.4,18,29.6),R(376,179.4,19.6,31),R(400,175,22,32),R(446,166.8,25,33),R(454,163,25.4,33),R(459,157,25.4,33),R(461.4,150,25,32,146)],m1));
  const tt=(o,x,z,up=0)=>{const y=175-(x-400)*.178;const q=k.group(root,x*U,(y+up)*U,z*U);q.rotation.z=-.176;const r=k.group(q,0,0,0);r.rotation.x=-PI/2;r.add(o);return r};
  const lp=rbox(29,40,.8,4,m2);tt(lp,415,0,-.2);for(const [z,id,t] of [[8,'lamp1','1'],[-8,'lamp2','2']]){const l=lampOf(rbox(2.2,3,.6,.4,k.mat('#59605f',{roughness:.4})),'#ffb648');tt(l,417.4,z,.7);P(id,l,{n:[0,0,1],zoom:6});const q=txt(t,3);q.rotation.z=-PI/2;tt(q,410.6,z,.75)}{const q=txt('BATT.',2);q.rotation.z=-PI/2;tt(q,423,0,.75)}
  for(let i=0;i<7;i++)tt(box(24,1.6,.8,m3),447,-12.6+i*4.5,-.1);
  /* shoe, REC, zoom, screws */
  const sh=new T.Group;sh.add(rbox(33,41,2,2,m2));put(sh,box(31,21,.3,slotM),0,0,2);for(const s of [1,-1]){put(sh,box(30,3.6,4.6,mG),0,s*12.4,1.6);put(sh,box(30,6.4,1.2,mG),0,s*10.8,5.6)}for(const y of [3,-3])put(sh,k.screw(1.6*U),-10,y,2.2);TP(sh,121,214,0);P('shoe',sh,{zoom:8});
  const r=new T.Group;r.add(ring(7,5.8,1.4,m3));put(r,cyl(5.6,2.2,btnM),0,0,.6);TP(r,163.6,215.6,-9.6);r.rotation.y=.05;P('rec2',r,{press:1,zoom:6});const rt=txt('REC',1.6);rt.rotation.z=-PI/2;TP(rt,153,217.4,-9.6);
  const z=new T.Group;z.add(rbox(27,13,1,2.6,m3));for(const s of [1,-1]){const q=rbox(12,9.4,2.6,1.4,btnM);q.rotation.y=-s*.16;put(z,q,s*6,0,.8)}put(z,box(1.2,6,.4,mG),0,0,3.3);TP(z,163.4,215.8,6);z.rotation.y=.05;P('zoom2',z,{zoom:6.5});for(const [x,t] of [[148.6,'T'],[178.4,'W']]){const q=txt(t,1.8);q.rotation.z=-PI/2;TP(q,x,x<150?218:215.6,6)}
  for(const x of [204.6,264.6,325])TP(k.screw(2*U),x,213.4,0);const hl=new T.Group;hl.add(ring(4,3,.5,met));put(hl,cyl(3,.2,slotM),0,0,.1);TP(hl,304.6,213.4,0);
  /* strap rings */
  root.add(tube([[172,208,16],[176,209,24],[188,206,22],[190,205,16]],1.3,mG));R0([390,162,-32]);function R0([x,y,z]){for(const d of [-9,9])root.add(tube([[x+d,y-4,z],[x+d,y+2,z-4]],1.2,mG));root.add(tube([[x-9,y+2,z-4],[x+9,y+2,z-4]],1.2,mG))}}

 /* ---------- viewfinder ---------- */
 {const Y=183,X=144.6,V=new T.Group;root.add(V);const zc=(r,z0,l,m,o)=>{const c=cyl(r,l,m,o);return put(V,c,X,Y,z0)};
  zc(28.4,27,14,m1);zc(29.6,40,2,m3);const rg=new T.Group;V.add(rg);put(rg,cyl(29.4,14,rub),X,Y,41.6);const kn=[];for(let i=0;i<48;i++){const a=i/48*2*PI;kn.push([1.7,2.6,13,new T.Matrix4().makeRotationZ(a).multiply(new T.Matrix4().makeTranslation(30*U,0,0))])}put(rg,many(kn,mG),X,Y,48.4);zc(28.4,56,2,m3);zc(28.8,57.4,13,m1);
  /* elbow and tube, lofted from the ring to the eyepiece */
  const bx=(x,z0,z1,h,e)=>oval(x,(z1-z0)/2,h,Y,(z0+z1)/2,e,56);V.add(skin([bx(117.4,72,92,20,3),bx(119,71,99,23.5,3),bx(124,70,109,25.6,3.2),bx(132,70,116,26.4,3.4),bx(143,70,121,26.6,3.6),bx(156,70,123,26.7,4),bx(170,70.6,123,26.7,4.4),bx(194,70.6,123,26.7,4.6),bx(194.4,71.6,122,25.8,4.6),bx(195.8,71.6,122,25.8,4.6),bx(196.2,70.6,123,26.7,4.6),bx(213,70.6,123,26.7,4.6),bx(215.4,72,121,24.6,3),bx(224,72.6,120.6,24.4,2.2)],m1,3,[6,7,8,9,10,11]));
  put(V,rbox(28,20,1,6,m2),136,Y,122.6);V.add(tube([[150,183,121.6],[213,183,123.2]],.3,m3));
  const cx=(x,r,l,m,g)=>{const c=cyl(r,l,m);c.rotation.y=PI/2;return put(g||V,c,x,Y,96.6)};const fr=new T.Group;root.add(fr);cx(226,23.8,11.4,rub,fr);const kk=[];for(let i=0;i<64;i++){const a=i/64*2*PI;kk.push([10.6,1.2,1.4,new T.Matrix4().makeRotationX(a).multiply(new T.Matrix4().makeTranslation(0,24.2*U,0))])}put(fr,many(kk,mG),231.6,Y,96.6);cx(224,23,2.4,m3);cx(237.4,24.2,9.4,m1);
  P('diopter',fr,{turn:1,n:[0,-.3,1],zoom:8,at:[231.6*U,160*U,110*U]});
  /* eyecup: long on the side of the camera, short on the outside */
  const E=(x0,w,h,d)=>Array.from({length:56},(_,i)=>{const t=i/56*2*PI,c=Math.cos(t),s=Math.sin(t),q=(1-c)/2;return [x0+d*q**1.5,Y+h*s*(1-.12*q*d/44),96.6+(c>0?w[0]:w[1])*c-(d>10?1:0)]});
  const ec=skin([E(246,[24.4,24.4],24.4,0),E(248,[26,25.6],27,1),E(252,[33,32],31.4,4),E(254.6,[34.4,47.6],32.4,38.4),E(253.4,[32.8,46],31,38.4),E(251,[29,29],27,6),E(249,[17,17],17,0),E(249,[12,12],12,0)],rub,0,[3,4]);root.add(ec);P('eyecup',ec,{n:[.7,0,.6],zoom:9,at:[256*U,Y*U,120*U]});
  P('vf',V,{n:[0,.1,1],zoom:14,at:[175*U,Y*U,123*U]});const s=k.screen(17*U,9.6*U,512,(g,w,h,st)=>drawScreen(g,w,h,st.cam));B(cyl(17,.4,m3),247,Y,96.6);B(ring(12,10.6,1,m2),249,Y,96.6);B(s,249.4,Y,96.6);
  
  /* cable to the camera, course as in the maker's photos */
  put(root,rbox(12,14,5,2,m2),117,170,88).rotation.y=-PI/2;root.add(tube([[116,166,88],[108,158,88],[103,143,84],[105,127,77],[114,116,68],[126,112,58],[136,117,46],[137.6,121,41],[137.6,117,36]],3,rub));const pl=k.group(root,137.6*U,111*U,30*U);pl.rotation.x=-PI/4;put(pl,cyl(6.4,3,m2),0,0,3);put(pl,cyl(5,9,rub,{top:3.6}),0,0,6)}

 /* ---------- microphone holder ---------- */
 {const YM=209.6,ZM=-75,h=new T.Group;root.add(h);h.add(flat([116,117.4,145.6,147].map((x,i)=>sect(x,[[-26,204],[-55,202.4],[-57,192],[-57,164],[-53,162],[-26,163]].map(([z,y])=>i%3?[z,y]:[z+(z<-40?.8:0),y]))),m1));
  const C=Array.from({length:40},(_,i)=>{const a=i/40*2*PI;return [ZM+18.6*Math.cos(a),YM+18.6*Math.sin(a)]});const sh=new T.Shape(C.map(([z,y])=>new T.Vector2(z*U,y*U))),ho=new T.Path;ho.absarc(ZM*U,YM*U,13.4*U,0,2*PI);sh.holes.push(ho);const rg=k.mesh(new T.ExtrudeGeometry(sh,{depth:33*U,bevelEnabled:false,curveSegments:40}),m2);rg.rotation.y=PI/2;rg.rotation.y=-PI/2;rg.scale.z=1;const w=k.group(h,148*U,0,0);w.add(rg);
  h.add(flat([115.4,116.4,147,148].map(x=>sect(x,[[-60,221],[-48,215.4],[-42,215],[-42,203],[-56,201],[-60,199]])),m2));h.add(k.put(root,box(33.4,.5,16,slotM),131.6*U,YM*U,-50*U));for(const a of [.8,2.35,3.9,5.5]){const q=box(30,8,1.6,m3);q.position.set(131.6*U,(YM+12.8*Math.sin(a))*U,(ZM+12.8*Math.cos(a))*U);q.rotation.x=-a+PI/2+PI/2*0;q.rotation.x=PI/2-a;h.add(q)}
  P('micholder',h,{n:[0,.4,-1],zoom:10,at:[131*U,YM*U,-94*U]});const n=new T.Group;n.add(cyl(6.6,2,mG));put(n,cyl(6,9.6,met),0,0,1.4);for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.5,.5,8,k.mat('#70767a',{metalness:.8,roughness:.4}));b.position.set(Math.cos(a)*6*U,Math.sin(a)*6*U,6*U);n.add(b)}TP(n,131.4,221,-54);P('micknob',n,{turn:1,zoom:7});
  /* optional microphone: only an example, as on the cover of the manual */
  const mi=new T.Group;root.add(mi);const lt=(p,m)=>{const o=lathe(p,m,YM,ZM);root.remove(o);mi.add(o)};const foam=k.mat('#0f0f10',{roughness:1,envMapIntensity:.25,metalness:0});lt([[-14,0],[-13.6,17],[-11,20],[92,22],[96,20],[98,10.6]],foam);lt([[96,10.4],[164,10.4],[165,8],[174,5],[174,0]],m2);mi.add(tube([[172,YM,ZM],[190,206,-74],[204,190,-70],[214,160,-62],[230,120,-56],[262,102,-57],[310,104,-60],[340,116,-61],[350,132,-60],[354,141,-54]],1.7,rub));k.extra('mic',mi);P('mic',mi,{n:[0,.2,-1],zoom:16,at:[60*U,YM*U,-95*U]})}

 /* ---------- grip ---------- */
 {const G=(x,zc,a,yc,b,e=2.8)=>oval(x,a,b,yc,zc,e,56,(t,z,y)=>0);
  const g=skin([G(48.6,-62,11,52,24),G(50,-62,16,52,30),G(56,-62,20.6,53,34),G(70,-62,22.4,56,38),G(95,-63,25,60,41),G(118,-64,27,64,43),G(140,-64,27.4,65,43.6),G(156,-62,27,64,43.6),G(166,-59,25,63,43),G(172,-56,21,62,41),G(177,-52,15,60,37),G(179,-48,8,58,31)],m1,3);root.add(g);P('grip',g,{n:[0,.2,-1],zoom:14,at:[110*U,80*U,-90*U]});
  root.add(flat([sect(60,[[-54,86],[-36,86],[-30,26],[-54,24]]),sect(119,[[-60,100],[-36,104],[-34,26],[-60,24]]),sect(152,[[-60,104],[-36,108],[-36,20],[-60,22]]),sect(196,[[-50,92],[-44,96],[-44,30],[-50,30]])],m1));
  /* zoom lever and snapshot on top */
  const pt=k.group(root,128*U,106.6*U,-69*U);pt.rotation.set(0,0,.03);const tp=k.group(pt,0,0,0);tp.rotation.x=-PI/2-.12;tp.add(rbox(54,18,2.6,7,m2));const z=new T.Group;for(const s of [1,-1]){const q=rbox(19,12.6,4,2,btnM);q.rotation.y=s*.2;put(z,q,s*9.4,0,1.6)}for(const [x,t] of [[-14,'T'],[14,'W']]){const q=txt(t,2.4);q.rotation.z=-PI/2;put(z,q,x,0,8)}put(tp,z,-7,0,1.4);P('zoom',z,{n:[0,.6,1],zoom:8});
  const s=new T.Group;s.add(ring(6.4,5.4,.8,m3));put(s,cyl(5.2,1.8,met),0,0,.4);put(tp,s,20.4,0,2.4);P('snapshot',s,{press:1,n:[0,.6,1],zoom:7});const st=txt('SNAP\nSHOT',1.3);put(tp,st,20.4,-10.6,.6);
  /* power dial, REC, lamps */
  const dl=k.group(root,159*U,85.4*U,-83*U);dl.rotation.set(.32,PI-.18,0,'YXZ');dl.add(cyl(7.8,1.6,m3));const d=cyl(6.4,6.4,k.mat('#c3c8ca',{metalness:.75,roughness:.32}));put(dl,d,0,0,1.4);put(d,box(1,5,.4,m3),0,3,6.4);d.rotation.z=.6;P('power',d,{turn:1,n:[0,.1,1],zoom:7});
  const lb=k.group(root,141.6*U,86*U,-90.2*U);lb.rotation.set(-.22,PI,0,'YXZ');for(const [t,y] of [['CAM / MEDIA',4.4],['• STANDBY / ON',0],['• OFF (CHARGE)',-4.4]])put(lb,txt(t,1.5),0,y,.6);
  const rc=k.group(root,177*U,72*U,-67.6*U);rc.rotation.set(0,PI-.95,0,'YXZ');rc.add(rbox(8.4,16.4,1.2,4,m3));const rb=rbox(5.8,13,2.4,2.8,k.mat('#26292c',{roughness:.4}));put(rc,rb,0,0,.8);put(rb,rbox(1.6,8,.4,.7,k.mat('#d8352c',{roughness:.5})),0,0,2.4);P('rec',rb,{press:1,n:[0,.1,1],zoom:8});
  for(const [id,x,y,z0,t] of [['access',166,105.2,-64,'ACCESS'],['camled',170,102.2,-66,'CAM'],['medled',173.6,96.8,-68,'MEDIA']]){const f=k.group(root,x*U,y*U,z0*U);f.rotation.set(id=='access'?-1.35:id=='camled'?-1.1:-.85,PI-.6,0,'YXZ');const l=lampOf(cyl(1.5,.9,k.mat('#4b2020',{roughness:.4})),'#ff3b30');f.add(l);P(id,l,{n:[0,-.7,1],zoom:6});put(f,txt(t,1.1),0,-2.8,.4)}
  const dt=[];for(let i=0;i<5;i++)for(let j=0;j<8;j++)dt.push([1.5,1.5,.5,new T.Matrix4().makeTranslation((i-2)*3.4*U,(j-4)*4*U,0)]);
  /* grip belt */
  const gb=new T.Group;root.add(gb);const le=k.mat('#16171a',{roughness:.9,envMapIntensity:.4,metalness:0}),Bq=(x,yc,b,zc,a)=>oval(x,a,b,yc,zc,3,40);gb.add(skin([Bq(62,30,6,-85,1.4),Bq(66,30,12,-87,2.6),Bq(80,33,17,-90,3.4),Bq(105,38,20.6,-92.4,3.8),Bq(130,43,22,-93,3.8),Bq(150,47,20.6,-91.6,3.4),Bq(160,50,15,-89,2.4),Bq(163,51,9,-87,1.4)],le,3));
  gb.add(strapb([[163,54,-88],[168,58,-88],[172,60,-80],[174,60,-68]],13));gb.add(strapb([[64,29,-86],[58,27,-86],[54,27,-79],[53,28,-70]],15));function strapb(p,h){const o=[],hf=h/2;const r=p.map(([x,y,z],i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz),nx=-dz/l*.9,nz=dx/l*.9;return [[x+nx,y-hf,z+nz],[x+nx,y+hf,z+nz],[x-nx,y+hf,z-nz],[x-nx,y-hf,z-nz]]});return skin(r,le,3)}
  const lp=rbox(5.6,14.4,8,1.4,mG);k.put(root,lp,166*U,64*U,-98*U);root.remove(lp);gb.add(lp);P('strap',gb,{n:[0,0,-1],zoom:12,at:[115*U,40*U,-96*U]});
  const lk=skin([[-86],[-84]].map(()=>oval(0,1,1,0,0,2,8)),m2);lk.visible=false}

 /* ---------- grip side: USB and HDMI, vents ---------- */
 {const Z=-52.4,f=k.group(root,0,0,0);R(rbox(50,56,1,3,m2),245,64,Z+1.2);const T2=new T.Group;R(T2,245,64,Z+1.2);T2.add(box(40,46,.4,slotM));const us=new T.Group;us.add(rbox(6.4,12,.5,1,m3));put(us,k.port(4.4*U,8.4*U,met),0,0,.1);put(T2,us,-4,12,.1);P('usb',us,{zoom:6});const hd=new T.Group;hd.add(rbox(8.4,19,.5,1,m3));put(hd,k.port(5.4*U,15*U,met),0,0,.1);put(T2,hd,-4,-9.6,.1);P('hdmi',hd,{zoom:6});{const a=txt('USB',2.4),b=txt('HDMI',3);b.rotation.z=a.rotation.z=-PI/2;put(T2,a,9,12,.6);put(T2,b,9,-9.6,.6)}
  const d=rbox(47,53,1.6,3,m1,.5);put(d,txt('USB',2.6,{color:'#aab0b2'}),0,8,1.7);put(d,txt('HDMI',2.6,{color:'#aab0b2'}),0,-8,1.7);put(d,rbox(1.6,19,1,.7,m3),21,0,1.4);R(d,245,64,Z-.4);k.extra('open',d,true);P('doorside',d,{zoom:9});
  const v=[];for(let i=0;i<6;i++){const a=.2,M=new T.Matrix4().makeRotationZ(-a*.9+.02*i);M.setPosition(323*U,(96-i*8.4)*U,0);v.push([62,1.5,1,M])}const vg=many(v,m3);put(root,vg,0,0,-55);vg.rotation.y=.035;vg.position.x+=0;vg.position.z-=.0*U;
  /* rear side cover and MIC jack */
  R(side(fillet([[-450,68],[-376,66],[-376,134],[-450,134]],5),1,m2,.5),0,0,-62.8);
  const mj=new T.Group;put(mj,rbox(12,15,2,2,m2),0,0,-1);mj.add(k.jack(3*U));const mf=k.group(root,350*U,142*U,-52*U);mf.rotation.y=-PI/2;put(mf,mj,0,0,0);root.add(flat([sect(350.4,[[-45,150],[-59,150],[-60,133],[-45,133]]),sect(364,[[-45,151],[-60,151],[-62.6,130],[-45,130]])],m1));P('micjack',mj,{n:[-.9,.4,1],zoom:8});const ml=txt('MIC',1.8);R(ml,357,141,-61.6)}

 /* ---------- rear: batteries ---------- */
 {const X=471.4;B(rbox(76,86,.6,6,m2),X-.2,103,-3);B(rbox(70.6,82,.4,4,slotM),X+.1,102.6,0);for(const [id,rid,lid,z,n] of [['batt1','rel1','lamp1',17.6,1],['batt2','rel2','lamp2',-17.6,2]]){B(txt('BATT.'+n,2.2),X+.4,144.6,z+6);const r=rbox(13.6,8.6,3.4,1.6,mG);put(r,rbox(9,1.2,.5,.4,m3),0,0,3.4);B(r,X,137.6,z+7);P(rid,r,{press:1,zoom:7});
   const b=rbox(32.6,56,4.6,4,blu,1.6);put(b,rbox(3.6,46,.3,.6,k.mat('#3c4249',{roughness:.6})),5,2,4.6);const t=txt('BN-VF823U',2.6,{color:'#23282d'});t.rotation.z=PI/2;put(b,t,0,5,4.7);const a=new T.Shape([new T.Vector2(-2.4*U,3*U),new T.Vector2(2.4*U,3*U),new T.Vector2(0,-3*U)]);put(b,k.mesh(new T.ExtrudeGeometry(a,{depth:.2*U,bevelEnabled:false}),k.mat('#23282d',{roughness:.6})),0,-20,4.6);B(b,X,92,z);k.extra('battery',b);P(id,b,{zoom:10});
   const c=new T.Group;c.add(rbox(31,54,.5,2,m3));for(let i=0;i<4;i++)put(c,box(1.4,7,.8,gold),-6+i*4,-6,.4);B(c,X+.2,92,z);k.extra('battery',c,true);P('bay'+n,c,{zoom:9})}
  B(rbox(38,14,.6,2,slotM),466,50.6,0)}
 /* ---------- rear terminals and their covers ---------- */
 {const X=453,c=(id,o,y,z,zm=6)=>{B(o,X,y,z);P(id,o,{zoom:zm})};root.add(flat([446,453].map(x=>sect(x,fillet([[-38,150],[-50,150],[-60,138],[-62.6,122],[-62.6,74],[-58,60],[-52,48],[-38,48]],3))),m2));
  const j=()=>k.jack(3*U);c('phones',j(),142,-48);c('remote',j(),124,-48);B(txt('REMOTE',1.6),X+.2,130,-49);B(txt('Phones',1.6),X+.2,147,-47.4);const av=new T.Group;for(const [y,cc] of [[16,'#e8c21c'],[0,'#e9ebeb'],[-16,'#c42a2a']]){put(av,cyl(4.8,1.4,k.mat(cc,{roughness:.5})),0,y,0);put(av,ring(3.6,2.8,5,met),0,y,1);put(av,cyl(1.4,1,slotM),0,y,1.2)}B(av,X,94,-51);P('av',av,{zoom:8});B(txt('AV',1.8),X+.2,117.6,-51);const dc=new T.Group;dc.add(rbox(12,8.4,1.2,1,m3));put(dc,box(7.4,4.4,.3,slotM),0,0,1.2);put(dc,box(4,1,.4,gold),0,0,1.3);c('dc',dc,59,-48.6);B(txt('DC',1.8),X+.2,65.6,-49);
  const cv=new T.Group;root.add(cv);const cap=(p,x0,x1)=>cv.add(flat([x0,x1-1.4,x1].map((x,i)=>sect(x,fillet(p.map(([z,y])=>i<2?[z,y]:[z+(z<-50?1.4:0),y]),4))),m1));cap([[-38,151],[-51,151],[-61.6,139],[-63.4,133],[-38,133]],452,462);cap([[-38,131.6],[-64,131.6],[-66,118],[-66,80],[-62,68],[-38,68]],452,463);cap([[-38,66.6],[-61,66.6],[-53,47],[-38,47]],452,462);
  cv.add(flat([412,415,447,452].map((x,i)=>sect(x,fillet([[-60,127],[-70+(i==0?6:0),124],[-72+(i==0?8:0),116],[-72+(i==0?8:0),78],[-70+(i==0?6:0),70],[-60,67]],3))),m1));k.extra('open',cv,true);P('covers',cv,{n:[.7,0,-.7],zoom:10,at:[455*U,98*U,-66*U]})}

 /* ---------- underside ---------- */
 {UN(rbox(94,64,.6,3,m2),212,2.4,-3);const g=new T.Group;g.add(rbox(50,44,1,2,mG));for(const [x,r] of [[-8,3.2],[8,3.2]]){put(g,ring(r+1.6,r,.6,met),x,0,1);put(g,cyl(r,.2,slotM),x,0,1.1)}for(const [x,y] of [[-20,17],[20,17],[-20,-17],[20,-17]])put(g,k.screw(2*U),x,y,1);UN(g,206,2,0);P('tripod',g,{zoom:9});for(const [x,z] of [[161,34],[161,-38],[161,-12],[256,30],[256,-36]])UN(rbox(9,4,1.4,1,rub),x,1.4,z);}
}
