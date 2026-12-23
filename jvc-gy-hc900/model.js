/* 3D model of the JVC GY-HC900CHU and GY-HC900STU.
   Scale: 1 unit = 25 mm. Coordinates below are real millimetres: x from the front datum of the drawing (0) to the battery plate (359),
   the viewfinder reaches x = -137.5; y up from the base (0) to the shoe (276); z from the lens axis, positive on the operator's side.
   Outline and fittings are measured from the three views on page 250 of the manual, the control panel from the drawing on page 24,
   the rear from page 27, the viewfinder from page 28, the front from page 22 and product photos. */
const U=1/25,OX=113,OY=130,CY=102.4;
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


 /* pixel positions of the control panel drawing on page 24, turned into millimetres */
 const lx=p=>(p-35)*.243-10,ly=p=>(1235-p)*.2355,PL=(o,px,py,z=62)=>L(o,lx(px),ly(py),z),LB=(t,px,py,h=1.7,z=62.15)=>PL(txt(t,h),px,py,z);
 /* the rear drawing on page 27 */
 const rz=p=>64-(p-283)*.1697,ry=p=>3.5+(1392-p)*.17;
 /* ---------- body ---------- */
 const lerp=(T0,x)=>{for(let i=1;i<T0.length;i++)if(x<=T0[i][0]){const [a,b]=[T0[i-1],T0[i]],f=(x-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f}return T0.at(-1)[1]};
 const TOP=[[2,187],[60,188],[166,189],[176,190.5],[190,195.5],[202,199.6],[212,201],[341,201]],BOT=[[2,29],[16,9],[60,9],[89,62],[214,62],[267,4.5],[341,4.5]],RT=[[2,-60],[16,-62],[114,-62],[146,-63.5],[207,-72.6],[227,-76],[321,-93.6],[341,-93.6]];
 const xr=y=>y<67?341:y<71.5?330:330-(y-71)*.165,FX=(x,y,z)=>{let q=x;if(x>267){q=267+(x-267)*(xr(y)-267)/74;if(z<-48&&y>66)q-=(-z-48)*.42*Math.min(1,(y-66)/6)*(x-267)/74}return q};
 const RNG=(x,step)=>{const t=lerp(TOP,x),b=lerp(BOT,x),zr=lerp(RT,x),low=b<50,front=x<44||step==1,zn=front&&b<60&&step!=2?-37:x<=100?-71:zr,c=low?14:7,rear=x>276;
  const q=[[50,t],[55.5,t-3],[60.6,172.6],[62,171.4],[62,Math.max(72.5,b+7.4)],[62,Math.max(66.5,b+7.2)],[62,b+(rear?15:low?8:7)],[rear?46:low?52:55,b],[zn+(rear?24:c),b],[zn,b+(rear?20:c)],[zn,Math.max(66.5,b+15)],[zr,Math.max(72.5,b+19)],[zr,rear?162:152],[-59+(zr+62)*.5,171],[-55,t-3.6],[-50,t]];return fillet(q,3).map(([z,y])=>[FX(x,y,z),y,z])};
 const ST=[2,5,10,16,30,44];tag(flat([...ST.map(x=>RNG(x)),RNG(44,2),...[60,70,80,89,102,114,146,166,176,190,202,207,214].map(x=>RNG(x)),...[227,240,254,267,276,284,300,313,328,341].map(x=>RNG(x))],m1));
 /* raised cheek in front of the monitor, page 24 */
 {const P0=[[527,513],[905,513],[905,795],[720,795],[690,788],[668,766]].map(([a,b])=>[lx(a),ly(b)]),zc=[62,62,62,62,62,62],hi=[[545,520],[900,520],[885,770],[736,772],[716,766],[700,748]].map(([a,b])=>[lx(a),ly(b)]);
  const A=fillet(P0,4),B0=fillet(hi,5);tag(flat([A.map(([x,y])=>[x,y,61.6]),A.map(([x,y])=>[x,y,62.2]),B0.map(([x,y])=>[x,y,68.6]),B0.map(([x,y])=>[x,y,68.8])].map(r=>r),m1));
  const g=new T.Group;for(let i=0;i<10;i++){const o=rbox(2.7,4,.5,.9,slotM,0);L(o,lx(657+i*21.4),ly(528),63.6);o.rotation.x=0;g.add(o)}FL.add(g);g.position.z=1.1*U;P('speaker',g,{zoom:8,n:[0,0,1],at:[lx(753)*U,ly(528)*U,64*U]})}
 /* thin parting lines */
 L(box(lx(527)-6,.35,.2,slotM),(lx(527)+6)/2,171.6,62);L(box(320-lx(905),.35,.2,slotM),(lx(905)+320)/2,171.6,62);
 for(const [a,b,x,y,w] of [[172,505],[1347,457]])PL(ring(4.4,2.6,.6,m3),a,b,a==172?61.6:58.6);
 for(const [a,b] of [[172,505],[1347,457]])PL(k.screw(2.4*U),a,b,a==172?61.8:58.8);

 /* ---------- side control panel, page 24 ---------- */
 const pill=(w,h,m=slotM)=>rbox(w,h,.3,Math.min(w,h)/2,m,0);
 {PL(rbox(19,14.4,.8,3,m3),290,535,61.9);PL(pill(9.6,5),290,539,62.7);const g=new T.Group;g.add(rbox(3.6,3.2,2,1.5,met,.4));PL(g,284,539,62.8);P('light',g,{zoom:6});LB('LIGHT',290,494,2);LB('AUTO',273,522,1.3,62.8);LB('MANUAL',308,522,1.3,62.8)}
 PL(rbox(34,15,.8,4,m3),426,537,61.9);
 for(const [id,px,l] of [['user4',392,'USER 4'],['online',459,'ONLINE/5']]){PL(ring(6.4,5,1,mG),px,538,62.6);const g=new T.Group;g.add(cyl(4.7,2.4,btnM));put(g,ring(2.2,1.6,.2,sm),0,0,2.4);PL(g,px,538,62.6);P(id,g,{press:1,zoom:6});LB(l,px,494,1.7)}
 LB('ND FILTER',171,556,1.8);PL(rbox(22,14,.3,2.6,m3),173,596,62);['CLEAR','1/4','1/16','1/64'].forEach((t,i)=>{PL(rbox(2.4,2.2,.2,.3,W,0),145,579+i*11.4,62.3);const n=txt(String(i+1),1.3,{color:'#111'});PL(n,145,579+i*11.4,62.6);LB(t,180,579+i*11.4,1.35,62.45)});
 /* framed field with the user buttons and volume knobs */
 {const fr=[[125,660],[330,660],[385,672],[470,690],[470,850],[385,866],[330,880],[125,880]].map(([a,b])=>[lx(a),ly(b)]);const o=k.plate(fr.map(([x,y])=>[x*U,y*U]),.6*U,m3,.2*U);o.position.z=61.9*U;root.add(o)}
 for(const [id,py,l] of [['user1',715,'USER 1'],['user2',771,'USER 2'],['user3',828,'USER 3']]){PL(pill(17.6,9.6,mG),184,py,62.4);PL(pill(16,8.2),184,py,62.55);const g=new T.Group;if(id=='user2'){g.add(rbox(6,7,2,.6,btnM));put(g,box(1.4,6,.3,k.mat('#c5371f')),-1.3,0,2);put(g,box(.7,6,.3,W),1,0,2)}else{g.add(cyl(4.1,1.7,btnM));put(g,ring(2,1.4,.2,sm),0,0,1.7)}PL(g,id=='user2'?200:197,py,62.7);P(id,g,{press:1,zoom:6});LB(l,187,py-27,1.6)}
 {PL(pill(7.6,15.6),284,741,62.4);const g=new T.Group;g.add(rbox(6.2,6.6,2,.5,btnM));put(g,box(5.4,2.6,.3,k.mat('#c5371f')),0,-1,2);put(g,box(5.4,.7,.3,W),0,1.6,2);PL(g,284,741,62.6);P('moni',g,{zoom:6});LB('MONI SELECT',282,700,1.6);['CH1','BOTH','CH2'].forEach((t,i)=>LB(t,254,729+i*12.6,1.25));['CH3','BOTH','CH4'].forEach((t,i)=>LB(t,314,729+i*12.6,1.25))}
 {PL(pill(13.4,7.6),300,822,62.4);const g=new T.Group;g.add(rbox(6,6.2,2,.5,btnM));put(g,box(2.4,5.2,.3,k.mat('#c5371f')),1,0,2);put(g,box(.7,5.2,.3,W),-1.4,0,2);PL(g,300,822,62.6);P('chsel',g,{zoom:6});LB('CH SELECT',302,799,1.6);LB('CH1/2',281,845,1.3);LB('CH3/4',321,845,1.3)}
 for(const [id,px,py,l,tx0] of [['alarm',430,719,'ALARM',492],['monitor',461,818,'MONITOR',526]]){PL(ring(9.4,8.4,.8,mG),px,py,62.3);const g=new T.Group;g.add(cyl(8.2,4.6,btnM,{top:7.8}));put(g,rbox(.8,2.2,.2,.3,W,0),0,5.4,4.6);PL(g,px,py,62.4);P(id,g,{turn:1,zoom:6});LB(l,tx0,py,1.8)}
 {PL(ring(1.9,1.5,.12,W),327,899,62);PL(box(.35,5.2,.12,W),327,899,62)}
 /* sloping switch strip */
 {const pr=[[16.4,67.6],[88.8,67.6],[73.6,51.4],[16.4,51.4]],bk=[[16.4,71],[90,71],[70,44.6],[16.4,44.6]];
  tag(flat([[[16.4,69,61],[90.6,69,61],[69,44.6,61],[16.4,44.6,61]],[[16.4,69,63],[90.2,69,63],[75.6,51,72.6],[16.4,51,72.6]],[[16.4,68.6,63.4],[89.6,68.6,63.4],[75.2,51.4,72.6],[16.8,51.4,72.6]]].map(r=>fillet(r,2)),mG));
  const f=k.group(FL,0,60*U,68*U);f.rotation.x=-.51;const S=(o,x,y,z=0)=>put(f,o,x,y,z);
  const sp=[[21,30.6],[36,30.6],[54,30],[70,22]];S(k.plate([[18.8,8],[85.6,8],[73.4,-8.2],[18.8,-8.2]].map(([x,y])=>[x*U,y*U]),.5*U,k.mat('#25282b',{roughness:.5}),.2*U),0,0,-.1);
  const sw=(id,x,l,at,m)=>{S(pill(3.6,9),x,1,.5);const g=new T.Group;g.add(rbox(2.9,3.2,3.2,1.2,met,.6));S(g,x,1+at,.6);P(id,g,{zoom:5,n:[0,.5,1],at:[0,0,4.4*U]});S(txt(l,1.5),x+2,-6.4,.5)};
  sw('user0',26.4,'USER 0',0);S(txt('ON',1.2),30.6,-1.6,.5);sw('gain',41,'GAIN',-2.4);'H M L'.split(' ').forEach((t,i)=>S(txt(t,1.4),45,3.6-i*2.6,.5));sw('output',56.4,'OUTPUT',2.4);S(txt('CAM',1.1),52.2,3.4,.5);S(txt('BARS',1.1),52,-1.4,.5);S(txt('ON\nOFF',1.1),61,2,.5);sw('whtbal',72.6,'WHT.BAL',-2.4);['B','A','PRST'].forEach((t,i)=>S(txt(t,1.1),76.6-(i==2?-.4:0),3.6-i*2.6,.5));for(const x of [33.6,48.6,65])S(box(.4,13,.3,m3),x,1,.45)}
 /* lower front: MENU/THUMB and POWER */
 {PL(ring(8.4,6.8,1,m3),154,1106,62);const g=new T.Group;g.add(cyl(6.4,1.8,btnM));put(g,ring(3.2,2.4,.2,sm),0,0,1.8);PL(g,154,1106,62);P('menuf',g,{press:1,zoom:6});LB('MENU/THUMB',156,1064,1.7)}
 {PL(ring(9.6,8.4,.9,mG),261,1106,62);PL(cyl(8.4,.2,slotM),261,1106,62);PL(box(.8,16,.6,mG),258,1106,62);const g=new T.Group;g.add(rbox(6.4,4,3.4,1.6,met,.6));PL(g,257,1106,62.2);P('power',g,{zoom:6,at:[0,0,4*U]});LB('POWER',262,1064,1.8);LB('ON',220,1078,1.6);LB('OFF',306,1078,1.6);PL(rbox(2.6,8,.3,.4,mG),205,1105,62);PL(k.screw(2.6*U),207,1153,62)}
 /* monitor and the keys beside it */
 {const o=k.plate([[903,510],[1424,510],[1478,793],[903,793]].map(([a,b])=>[lx(a)*U,ly(b)*U]),.6*U,m2,.2*U);o.position.z=61.6*U;root.add(o)};PL(rbox(90,54.6,1.4,1.6,k.mat('#08090a',{roughness:.2})),1090,659,61.9);
 {const sc=k.screen(83*U,46.7*U,960,(g,w,h,st)=>{const c=st.cam||{};drawScreen(g,w,h,c);const a=[.45,0,0,.88][c.bl??1];if(a&&!c.off){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,w,h)}});PL(sc,1091,659.5,63.5);P('lcd',sc,{zoom:9})}
 for(const [id,px,py,l,ty,t2] of [['menu',1307,584,'MENU/THUMB',562],['cancel',1358,584,'CANCEL',562,'RESET'],['display',1307,753,'DISPLAY',731],['blight',1358,753,'B.LIGHT',731],['cammedia',1410,753,'CAM/MEDIA',731]]){PL(ring(4.1,3.5,.4,mG),px,py,62.3);const g=new T.Group;g.add(cyl(3.4,1.3,btnM));PL(g,px,py,62.3);P(id,g,{press:1,zoom:6});LB(l,id=='menu'?px-1:px,ty,id=='cammedia'||id=='menu'?1.15:1.3,62.5);if(t2)LB(t2,px,606,1.3,62.5)}
 LB('STATUS/\nSET',1301,618,1.3,62.5);LB('ACCESS',1408,562,1.15,62.5);{const g=new T.Group;g.add(rbox(6,2.4,.7,.9,k.mat('#33433a',{roughness:.3,emissive:'#0c2a16'})));PL(g,1413,576,62.3);P('access',g,{zoom:6})}
 {PL(ring(13.2,12,.6,mG),1358,668,62.3);const g=new T.Group;const d=cyl(11.8,1.6,m2);g.add(d);for(let i=0;i<4;i++){const a=i*PI/2,q=txt('▲',2);q.rotation.z=-a;put(g,q,Math.sin(a)*9.4,Math.cos(a)*9.4,1.75)}PL(g,1358,668,62.3);P('cross',g,{press:1,zoom:7});const c=new T.Group;c.add(cyl(5.8,2.6,btnM));PL(c,1358,668,62.4);P('set',c,{press:1,zoom:6})}
 /* audio and time code panel */
 {const X0=lx(1080),X1=lx(1478),Yt=ly(796),Yb=ly(1032),cx=(X0+X1)/2;L(rbox(X1-X0,Yt-Yb,.6,1.4,m2),cx,(Yt+Yb)/2,61.7);
  PL(rbox(61,17.6,.4,4,m3),1240,834,62.2);PL(rbox(61,14,.3,3,mG),1240,909,62.2);PL(rbox(61,14,.3,3,mG),1240,987,62.2);
  const C=[1142,1206,1274,1339];C.forEach((px,i)=>{const n=i+1;PL(ring(6.8,5.6,.6,mG),px,846,62.6);const g=new T.Group;g.add(cyl(5.4,4.4,btnM,{top:5}));put(g,box(.7,2.2,.2,W),0,3.6,4.4);PL(g,px,846,62.6);P('lev'+n,g,{turn:1,zoom:5});
   for(const [id,py,at] of [['auto'+n,912,-1.6],['src'+n,987,2.4]]){PL(rbox(6.2,8.4,.25,1.4,slotM,0),px,py+1,62.5);const s=new T.Group;s.add(rbox(5,3,1.7,.6,k.mat('#b5331d')));put(s,box(4,.8,.2,W),0,.5,1.7);PL(s,px,py-at/.2355,62.6);P(id,s,{x:'audio',zoom:5})}LB('CH'+n,px,948,1.6,62.45)});
  LB('AUDIO INPUT',1240,805,1.7,62.45);for(const x of [1174,1306]){LB('MANUAL\nAUTO',x,912,1.05,62.6);LB('FRONT\nREAR\nWIRELESS',x,987,.95,62.6)}
  PL(ring(6,4.8,.8,mG),1416,846,62.3);const g=new T.Group;g.add(cyl(4.6,2,btnM));put(g,ring(2.4,1.8,.2,sm),0,0,2);PL(g,1416,846,62.3);P('tcpreset',g,{press:1,zoom:5});LB('PRESET',1416,811,1.6,62.45);
  for(const [id,py,l,t,at] of [['tcgen',915,'GEN','F-RUN\nR-RUN\nREGEN',0],['tcdisp',992,'DISPLAY','TC\nUB',1.6]]){PL(rbox(6.2,8.4,.25,1.4,slotM,0),1416,py,62.4);const s=new T.Group;s.add(rbox(5,3,1.7,.6,btnM));put(s,box(4,.8,.2,W),0,.5,1.7);PL(s,1416,py-at/.2355,62.5);P(id,s,{x:'audio',zoom:5});LB(l,1416,py-23,1.5,62.45);LB(t,1448,py,1,62.45)}LB('TC',1418,1016,1.5,62.45);
  /* the hinged cover: holes for the four knobs and a window over the switches */
  const door=()=>{const g=new T.Group,W2=X1-X0,H2=Yt-Yb,sh=poly(fillet([[0,0],[W2,0],[W2,H2],[0,H2]],1.6));for(const px of C){const p=new T.Path;p.absarc((lx(px)-X0)*U,(ly(846)-Yb)*U,6.2*U,0,2*PI,true);sh.holes.push(p)}{const a=lx(1112)-X0,b=lx(1370)-X0,c=ly(1018)-Yb,d=ly(880)-Yb,p=new T.Path;p.moveTo(a*U,c*U);p.lineTo(a*U,d*U);p.lineTo(b*U,d*U);p.lineTo(b*U,c*U);p.closePath();sh.holes.push(p);const win=new T.Mesh(new T.PlaneGeometry((b-a)*U,(d-c)*U),new T.MeshStandardMaterial({color:'#7a868c',transparent:true,opacity:.22,roughness:.1}));put(g,win,(a+b)/2,(c+d)/2,1.6)}
   const e=new T.ExtrudeGeometry(sh,{depth:2*U,bevelEnabled:true,bevelThickness:.3*U,bevelSize:.3*U,bevelOffset:-.3*U,bevelSegments:2,curveSegments:24});g.add(k.mesh(e,m1));return g};
  const a=door();L(a,X0,Yb,64.6);k.extra('audio',a,true);P('adoor',a,{zoom:9,at:[(X1-X0)*U*.86,(Yt-Yb)*U*.4,2.4*U]});
  const hh=k.group(FL,X0*U,Yb*U,65*U),b=door();hh.add(b);hh.rotation.x=PI-.12;k.extra('audio',hh);P('adoor',b,{zoom:9,n:[0,0,-1],at:[(X1-X0)*U*.5,(Yt-Yb)*U*.1,0]});
  PL(rbox(82,4.4,3.6,1.6,mG),1276,1049,61.6);for(const x of [1130,1426])PL(rbox(15,5,4.2,1.4,m3),x,1049,61.6)}
 PL(k.screw(2.8*U),1260,1130,62);
 L(rbox(80,34,.5,3,m2),305,24,61.8);

 /* ---------- front, page 22 and the front view on page 250 ---------- */
 {const g=new T.Group;const a=ring(50.4,31,5.6,m2);a.rotation.y=-PI/2;g.add(a);put(root,g,2,CY,0);const r2=ring(47,45.6,.4,mG);r2.rotation.y=-PI/2;put(root,r2,-3.8,CY,0)}
 {const g=new T.Group;const r=ring(32.4,24,9,mG);r.rotation.y=-PI/2;g.add(r);const kn=around(64,-4.6,32.4,8,1.2,1.5,rub);g.add(kn);const lv=k.group(g);lv.rotation.x=2.1;const t=rbox(11,15,6,2,mG);t.rotation.y=-PI/2;put(lv,t,-1.6,38,0);put(root,g,-.4,CY,0);P('mountlever',g,{n:[-1,0,.35],zoom:8,at:[-9*U,-24*U,30*U]})}
 {const g=new T.Group;for(const [a,b,h,m,x] of [[24.4,20.6,8,met,-1],[21,17.4,5,m3,1]]){const r=ring(a,b,h,m);r.rotation.y=-PI/2;put(g,r,x,0,0)}const gl=new T.Mesh(new T.CircleGeometry(17.4*U,48),new T.MeshStandardMaterial({color:'#0a1018',metalness:.6,roughness:.08,envMapIntensity:.9}));gl.rotation.y=-PI/2;put(g,gl,2.4,0,0);for(let i=0;i<3;i++){const q=box(1.2,7,3,met),a=.5+i*2*PI/3;const h=k.group(g);h.rotation.x=a;put(h,q,-8.6,19.6,0)}put(root,g,-.4,CY,0);P('mount',g,{n:[-1,0,0],zoom:8,at:[-5*U,0,0]})}
 for(const a of [-1,1])for(const b of [-1,1])FN(k.screw(3*U),-3.8,CY+b*27,a*27);
 {const g=new T.Group;const r=cyl(11.2,7.6,btnM);g.add(r);put(g,ring(11.6,10.6,7,mG),0,0,0);put(g,txt('1',4),0,0,7.7);FN(g,1.6,151,32);P('nd',g,{turn:1,zoom:7,at:[0,-4*U,7.8*U],n:[.3,-.55,1]});}
 {const g=new T.Group;put(g,ring(13,11.4,3,mG),0,0,-1);g.add(cyl(11.2,3,m2));for(let i=0;i<4;i++){const a=i*PI/2,q=txt('▲',2);q.rotation.z=-a;put(g,q,Math.sin(a)*8.8,Math.cos(a)*8.8,3.15)}FN(g,0,53,35);P('fcross',g,{press:1,zoom:7});const c=new T.Group;c.add(cyl(5.4,4,btnM));FN(c,-.4,53,35);P('fset',c,{press:1,zoom:6})}
 {
  /* the lower front is set back below the mount: its face runs from x = 6 */
  const q=k.group(root,4*U,30*U,0);const pf=k.face(q,'front');const S=(o,z,y,d=0)=>put(pf,o,z,y-30,d);const pl=rbox(92,36,2,3,m2);S(pl,8,33,0);
  {S(ring(7.4,6,1,mG),-25.6,33,2);const g=new T.Group;g.add(cyl(5.8,2.6,btnM));put(g,cyl(1.6,.3,k.mat('#b80d18',{emissive:'#a00810'})),0,0,2.6);S(g,-25.6,33,2);P('rec',g,{press:1,zoom:6});S(txt('REC',1.7),-25.6,42.6,2.1)}
  {S(rbox(11,24,.5,1.2,slotM),-8.6,31,2);const g=new T.Group;g.add(cyl(2.8,1,mG));const t=cyl(1.4,6,met);put(g,t,0,0,.6);S(g,-8.6,32,2.2);P('shutter',g,{zoom:6});const c=new T.Group;const cm=new T.MeshStandardMaterial({color:'#cfe0ea',transparent:true,opacity:.24,roughness:.08});for(const [w,h,d,x,y,z] of [[13.4,26,.8,0,0,9],[.8,26,9,-6.7,0,0],[.8,26,9,6.7,0,0],[13.4,.8,9,0,13,0]]){const b=box(w,h,d,cm);b.traverse?.(o=>{if(o.isMesh)o.material=cm});put(c,b,x,y,z)}S(c,-8.6,31,2);S(txt('OFF\nON\nSEL',1.2),1,33,2.1);S(txt('SHUTTER',1.3),-8.6,46,2.1)}
  {S(rbox(8.6,19,.5,2,slotM),9.4,33,2);const g=new T.Group;g.add(cyl(2.6,1,mG));put(g,cyl(1.6,5.4,met),0,0,.6);S(g,9.4,33,2.2);P('awb',g,{zoom:6});S(txt('AWB',1.3),17.6,38,2.1);S(txt('USER8',1.3),18.4,29.6,2.1)}
  {const g=new T.Group;const w=cyl(9,4,rub);w.rotation.x=PI/2;g.add(w);S(rbox(18,9,.5,2,slotM),29,17,2);put(pf,g,29,17-30-1.4,-3.4);const lines=many(Array.from({length:26},(_,i)=>{const a=(i/26)*2*PI;return [.8,4,.8,new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeTranslation(0,-2*U,9*U))]}),rub);g.add(lines);P('miclevel',g,{turn:1,zoom:6,at:[0,0,9*U]});S(txt('MIC LEVEL',1.5),29,24,2.1)}
  for(const z of [-27,9.4])S(k.screw(2.2*U),z,17.4,2)}
 /* cable clamps */
 {const cl=(o)=>{o.add(rbox(12,12,1,1,mG));put(o,rbox(3.4,14,3,.8,m3),-4,0,.8);put(o,rbox(3.4,14,3,.8,m3),4,0,.8);put(o,k.screw(2*U),0,0,1);return o};const c=cl(new T.Group);R(c,130,175,-60);P('clamp',c,{zoom:8});const a=cl(new T.Group);FN(a,-1.4,168,-20);P('clamp',a,{zoom:8});const b=cl(new T.Group);b.rotation.z=PI/2;FN(b,-1.4,147,-45);P('clamp',b,{zoom:8});FN(k.screw(2.2*U),-1.9,170.6,-34);FN(k.screw(2.2*U),-1.9,170.6,34)}
 {tag(flat([[[1.6,186,-49],[1.6,186,49],[1.6,150,59],[1.6,60,59],[1.6,60,-58],[1.6,150,-58]],[[-1.6,184,-47],[-1.6,184,47],[-1.6,150,57],[-1.6,62,57],[-1.6,62,-56],[-1.6,150,-56]]].map(r=>fillet3(r)),m2));function fillet3(r){const x=r[0][0];return fillet(r.map(p=>[p[2],p[1]]),5).map(([z,y])=>[x,y,z])}}
 /* MIC IN and LENS look forward from the step on the right side */
 {const S=(o,z,y,x=43.6)=>FN(o,x,y,z);S(rbox(31,60,.6,3,m2),-54.6,42);const g=k.xlr(5,{r:11.4*U,a:PI*.7,m:m3});S(g,-51.4,52,43);P('micin',g,{zoom:7});const l=new T.Group;l.add(ring(8.4,6.6,4,mG));l.add(cyl(6.6,.4,slotM));for(let i=0;i<12;i++){const a=i/12*2*PI,r=i%2?4.6:2.8;put(l,cyl(.5,.5,gold),Math.cos(a)*r,Math.sin(a)*r,.4)}S(l,-51,27.6,43);P('lens',l,{zoom:7});for(const [z,y] of [[-62.4,43],[-60,34],[-41,65],[-41,20]])S(k.screw(1.7*U),z,y,43)}

 /* ---------- right side, page 26 and the side view on page 250 ---------- */
 {const g=new T.Group;g.add(k.frame(27*U,20*U,5*U,2.4*U,4*U,mG));g.add(rbox(20,11,1.4,3,slotM));for(const x of [-4,4])put(g,cyl(1.9,1,gold),x,-.4,1.6);R(g,41,161.5,-61.6);P('lightout',g,{zoom:7});R(txt('LIGHT',1.7),41,174.4,-60.2)}
 const zR=x=>lerp(RT,x);
 {/* card slots with their hinged cover */
  const a=Math.atan2(zR(200)-zR(250),50),f=k.group(FR,-218*U,119.6*U,-zR(218)*U);f.rotation.y=a*1;const S=(o,x,y,z=0)=>put(f,o,-(x-218),y-119.6,z);
  S(rbox(56,82,.5,3,m2),222,119.6,0);const slot=(id,y,l)=>{const g=new T.Group;g.add(rbox(3.6,28,1.4,.6,slotM));put(g,rbox(5.4,30,.6,1,mG),0,0,0);S(g,215,y,.6);P(id,g,{x:'card',zoom:7});const q=new T.Group;q.add(rbox(2,4,.7,.8,k.mat('#2fbf4a',{emissive:l=='A'?'#1c7a30':'#0b1a0f'})));S(q,223,y,.6);P('acc'+l,q,{x:'card',zoom:6});S(txt(l,2.4),229,y,.7)};slot('slota',136,'A');slot('slotb',103,'B');S(rbox(46,74,.3,2,m3),219,119.6,.4);
  const cov=()=>{const g=new T.Group;g.add(rbox(51,76,3.6,6,m1,1));put(g,rbox(23,59,.6,5,m2),1,0,3.6);put(g,rbox(18,54,.5,4,m3),1,0,4);return g};const c=cov();S(c,218,119.6,1);k.extra('card',c,true);P('sdcover',c,{zoom:9});
  const h=k.group(f,27*U,0,2*U),d=cov();d.position.x=-26*U;h.add(d);h.rotation.y=2.25;k.extra('card',h);P('sdcover',d,{zoom:9,n:[0,0,-1]});for(const y of [30,-30])put(f,cyl(1,.1,m3),0,y,0);S(rbox(3,60,3,1,mG),191,119.6,.6);
  S(rbox(15,29,.5,4,m3),251,119.6,.2);const kn=new T.Group;kn.add(rbox(8,24,2.6,2,btnM));for(let i=0;i<5;i++)for(let j=0;j<3;j++)put(kn,cyl(.5,.4,sm),-2+j*2,-8+i*4,2.6);S(kn,250,119.6,.6);P('sdknob',kn,{press:1,zoom:7});
  S(ring(5.8,4.8,.8,mG),259,92.6,-.4);const b=new T.Group;b.add(cyl(4.6,2,btnM));S(b,259,92.6,-.4);P('slotsel',b,{press:1,zoom:7});S(txt('SLOT SELECT',1.5),259,100.6,1);for(const [x,y] of [[270.8,154.8],[248.5,154.8],[278,83.6],[248.5,83.6]])S(k.screw(2.2*U),x,y,x>260?-1.4:0)}
 {const g=new T.Group;for(let i=0;i<14;i++){const o=rbox(50,3.2,3.4,.8,mG,.4);put(g,o,0,34-i*5.2,0)}g.add(rbox(52,74,.6,2,slotM));const x=158,f=k.group(FR,-x*U,117*U,66.5*U);f.rotation.y=.125;f.add(g);P('vent',g,{zoom:9})}
 {const g=new T.Group;{const Q=(i,z0,z1)=>fillet([[122-i,141-i],[73+i,141-i],[73+i,100+i],[122-i,100+i]],6).map(([x,y])=>[x,y,z0+(z1-z0)*(122-x)/49]);tag(flat([Q(0,-61,-61),Q(0,-65,-72),Q(1.2,-66.6,-73.8),Q(3,-67,-74.2)],m2))}R(k.screw(2.2*U),91,121,-71.2);
  const s=new T.Group;s.add(rbox(20,34,3,3,m2));put(s,rbox(13,24,1.6,1.6,mG),0,0,2.6);for(let i=0;i<13;i++)for(const y of [-1.6,1.6])put(s,box(.4,1.2,.4,gold),y*1.6,-7.2+i*1.2,4.2);R(s,61,121,-61.4);P('vfout',s,{zoom:7});R(txt('VF',2),61,141,-62.2);
  if(model=='chu'){const p=new T.Group;p.add(rbox(14,25,9,2,rub));put(p,txt('◀',3),2,0,9.1);R(p,62,121,-65);k.extra('vfcable',p);P('vfcable',p,{zoom:8});const c=k.cable([[54,121,-70],[36,121,-71],[8,122,-70],[-8,128,-66],[-14,146,-63],[-16,168,-64],[-24,186,-72],[-34,196,-80]].map(q=>q.map(v=>v*U)),3*U,rub);root.add(c);k.extra('vfcable',c)}}
 for(const [x,y] of [[25,90.8],[64,172]])R(k.screw(2.8*U),x,y,y>160?-61.6:-62.4);
 {/* BNC field */const f=k.group(FR,-277*U,38*U,85.6*U);f.rotation.y=.185;const S=(o,x,y,z=0)=>put(f,o,-(x-277),y-38,z);S(rbox(76,46,.5,8,m2),283,38,1);S(rbox(16,10,.5,5,m3),297.5,49,1.4);
  for(const [id,x,y,l] of [['tcout',275.7,49,'TC OUT'],['tcin',253.4,49,'TC IN'],['videoout',297.5,28,'VIDEO OUT'],['genlock',275.7,28,'GENLOCK']]){S(cyl(8.8,.6,m3),x,y,1.2);const g=new T.Group;g.add(k.bnc());S(g,x,y,1.6);P(id,g,{zoom:6});S(txt(l,1.6),x,y+10.4,1.6)}for(const [x,y] of [[237.8,54.6],[258,32]])S(k.screw(2*U),x,y,1.2)}

 /* ---------- rear, page 27 ---------- */
 const RB=(o,px,py,x=341.4)=>B(o,x,ry(py),rz(px)),RT0=(t,px,py,h=1.7)=>RB(txt(t,h),px,py,342);
 {const pr=k.plate(fillet([[-57,7],[-43,7],[66,7],[90,25],[90,62],[-57,62],[-57,20]],4).map(([z,y])=>[z*U,y*U]),.5*U,m2,.2*U),f=k.face(root,'rear',340.9*U,0,0);f.add(pr)}
 {const c=cyl(11.4,14,m1);B(c,328,ry(1032),rz(966))}
 {const J=(id,px,py,r,l,lp,o)=>{const g=new T.Group;g.add(ring(r+2.4,r,2.4,mG));g.add(cyl(r,.3,'#000000'));if(o)o(g);RB(g,px,py);P(id,g,{zoom:6});RT0(l,...lp)};
  J('phone',379,1088,3.6,'PHONE',[379,1036]);J('dcout',478,1088,4.4,'DC OUT',[478,1036],g=>{for(let i=0;i<4;i++){const a=PI/4+i*PI/2;put(g,cyl(.7,.8,gold),Math.cos(a)*2.2,Math.sin(a)*2.2,.3)}});
  J('remote',966,1032,7.4,'REMOTE',[1062,1032],g=>{for(let i=0;i<6;i++){const a=.52+i*PI/3;put(g,cyl(.6,.8,gold),Math.cos(a)*4,Math.sin(a)*4,.3)}put(g,box(3.6,2,1.6,m3),0,-5,.3)})}
 {RB(rbox(43,14,.4,3,m3),656,1062);for(const [id,px,l] of [['ain1',586,'INPUT1'],['ain2',714,'INPUT2']]){RB(rbox(10.6,5.4,.3,1.2,slotM),px,1080,341.9);const s=new T.Group;s.add(rbox(4.4,4.6,2,.6,btnM));put(s,box(.7,3.6,.2,W),0,0,2);RB(s,px-13,1080,342);P(id,s,{zoom:5});RB(txt('LINE  MIC  +48V',1.2),px+2,1050,342);RB(txt(l,1.4),px-30,1117,342)}RT0('AUDIO',600,1136,1.4)}
 {const g=new T.Group;g.add(rbox(13,6.8,1.6,2,k.mat('#5a1a1a',{roughness:.25,emissive:'#2a0505'})));RB(g,831,1083);P('reartally',g,{zoom:7})}
 {const g=new T.Group;g.add(rbox(22.4,20.4,1,1,k.mat('#a4abad',{metalness:.7,roughness:.4})));put(g,k.xlr(4,{r:10*U,a:PI*.95,male:true,m:met}),0,0,1);for(const [x,y] of [[9.2,8.4],[-9.2,-8.4]])put(g,k.screw(1.2*U),x,y,1);RB(g,369,1223);P('dcin',g,{zoom:7});RT0('DC INPUT',381,1141,1.6)}
 for(const [id,px] of [['audio1',525],['audio2',678]]){const g=new T.Group;g.add(k.xlr(3,{r:11.6*U,a:PI*1.5,m:m3}));put(g,rbox(9,4.6,2.6,1.6,met),0,14,.4);RB(g,px,1223);P(id,g,{zoom:7});for(const s of [-1,1])RB(k.screw(1.7*U),px+s*61,1223+s*60)}
 {const g=k.xlr(5,{r:11.6*U,a:PI*1.1,male:true,m:met});RB(g,830,1223);P('audioout',g,{zoom:7});RT0('AUDIO OUT',831,1136,1.6)}
 for(const [id,px,py] of [['sdi1',966,1162],['sdi2',966,1276],['sdiin',1108,1124]]){RB(cyl(8.7,.6,m3),px,py);const g=new T.Group;g.add(k.bnc());RB(g,px,py,341.8);P(id,g,{zoom:6});RB(k.screw(1.6*U),px+43,py+48)}
 RB(ring(8.6,7.6,.6,mG),1108,1238);RB(cyl(7.6,.4,m3),1108,1238);RT0('HD/SD SDI OUT',962,1098,1.35);RT0('1',914,1124,1.6);RT0('2',914,1238,1.6);RT0('HD/SD SDI IN',1106,1062,1.35);for(const px of [428,894])RB(k.screw(2.8*U),px,1346);
 /* slanted terminal panel on the rear right: HOST, LAN, HDMI, DC OUT */
 {const f=k.group(FB,70*U,118*U,313.4*U);f.rotation.set(-.165,.4,0,'YXZ');const S=(o,x,y,z=0)=>put(f,o,x,y,z);S(rbox(44,92,2.4,6,m2),1,0,0);const Y=py=>ry(py)-117.4;
  const g=new T.Group;g.add(rbox(16.6,23,1.2,2.6,mG));put(g,k.frame(6.4*U,14*U,2*U,.7*U,.5*U,met),0,0,1.2);put(g,rbox(5,12.6,.4,.4,slotM),0,0,1.2);put(g,box(1.8,11,1.6,'#e8eaea'),-.8,0,1.4);S(g,0,Y(510),2.2);P('host',g,{zoom:7});S(txt('HOST',1.7),13,Y(478),2.5);
  const l=k.rj45();l.rotation.z=-PI/2;l.scale.setScalar(.92);const lg=new T.Group;lg.add(l);S(lg,2,Y(686),2.3);P('lan',lg,{zoom:7});S(txt('LAN',1.7),14,Y(686),2.5);
  const h=new T.Group;h.add(k.frame(6.2*U,16*U,1.6*U,.8*U,1*U,met));h.add(rbox(4.6,14.4,.3,.6,slotM));put(h,box(1.2,11.6,1,m3),.4,0,.3);S(h,-1,Y(813),2.3);P('hdmi',h,{zoom:7});S(txt('◂ HDMI',1.7),12,Y(813),2.5);
  const d=new T.Group;d.add(ring(6.6,4.4,2.4,mG));d.add(cyl(4.4,.3,'#000000'));for(let i=0;i<4;i++){const a=PI/4+i*PI/2;put(d,cyl(.7,.8,gold),Math.cos(a)*2.2,Math.sin(a)*2.2,.3)}S(d,0,Y(927),2.3);P('dcoutlan',d,{zoom:7});S(txt('DC\nOUT',1.5),12.4,Y(927),2.5);for(const y of [414,597])S(k.screw(1.4*U),-1,Y(y),2.3)}
 /* battery holder for Gold Mount batteries (U models), pages 34 and 250 */
 {const h=new T.Group;put(root,h,345,70,2);h.rotation.z=.165;const f=k.face(h,'rear',0,0,0),S=(o,x,y,z=0)=>put(f,o,x,y,z);
  S(rbox(78,140,13,5,m1,1),0,70,-11);S(rbox(72,122,3,3,m2),0,76,2);S(rbox(20,122,2.4,2,mG),-26,76,4.6);
  const key=(x,y)=>{S(cyl(5,.3,slotM),x,y,x<-15?7:5);S(rbox(12,4,.3,1.8,slotM,0),x+7,y,x<-15?7:5)};key(-28,122);key(-28,34);key(17,82);
  for(let i=0;i<4;i++)S(rbox(5,3.4,1.6,.6,gold),-24,94-i*10,6.6);for(const [x,y] of [[32,132],[32,22],[-33,20]])S(k.screw(2*U),x,y,5);
  for(let i=0;i<12;i++)S(box(1.6,9,.6,slotM),-22+i*4,8,1.8);P('batt',h,{n:[1,.16,0],zoom:9,at:[4*U,76*U,0]});
  const lv=new T.Group;lv.add(rbox(7,17,8,2,btnM));for(let i=0;i<5;i++)put(lv,box(7.4,.8,8.4,m3),0,-5+i*2.6,0);S(lv,-39,122,-6);P('battlever',lv,{press:1,zoom:7,n:[-1,0,0]});const dt=new T.Group;dt.add(rbox(8,15,1.2,1.4,mG));for(const y of [-3,3])put(dt,cyl(1.5,.4,gold),0,y,1.2);const e=k.face(h,'right');put(e,dt,3,88,38.9);P('dtap',dt,{zoom:7});
  const b=new T.Group;b.add(rbox(84,150,42,9,k.mat('#3a3f44',{roughness:.55}),3));put(b,txt('BATTERY',6,{color:'#9aa3a8'}),0,20,42.2);S(b,0,76,7.6);k.extra('battery',b);P('battery',b,{zoom:14})}
 {const g=new T.Group;g.add(rbox(44,8,.8,1.4,mG));put(g,rbox(38,3,1,.8,slotM),0,0,.6);B(g,340.4,75,3);P('expterm',g,{zoom:8})}

 /* ---------- top ---------- */
 for(const [id,x] of [['expslot',289],['unislot',252]]){const g=new T.Group;g.add(rbox(35,82,6,4,m2,.8));put(g,rbox(30,76,4,6,m1,1),0,0,5.6);for(const a of [-1,1])for(const b of [-1,1])put(g,k.screw(2.2*U),a*13.6,b*36.4,6.2);TP(g,x,201,0);P(id,g,{zoom:9})}
 for(const x of [317])for(const z of [-18,18])TP(rbox(8,11,.6,1,m3),x,201.2,z);
 if(model=='chu')for(const z of [26.6,-26.6]){const g=new T.Group;g.add(cyl(8.6,1.8,mG));put(g,cyl(6.2,1.8,met),0,0,1.6);TP(g,289,210.2,z);P('antterm',g,{zoom:8,at:[7.4*U,0,2*U]});const a=new T.Group;for(const [r1,r2,y0,y1,m] of [[5.4,5.4,0,17,rub],[5.4,4.8,17,42,rub],[4.8,4.6,42,45,mG],[4.6,2.2,45,103,rub]]){const c=cyl(r1,y1-y0,m,{top:r2});put(a,c,0,0,y0)}for(const y of [27,31,35,39])put(a,ring(5.4,4.6,.6,mG),0,0,y);TP(a,289,213,z);k.extra('ant',a);P('antenna',a,{zoom:12,n:[0,.2,.4],at:[0,0,50*U]})}
 TP(rbox(36,8,.6,3.6,m3),92,189,-31.6);

 /* ---------- handle, drawings on pages 23, 24 and 250 ---------- */
 {const o=[[25,118],[25,160],[60,172],[113,192],[116,320],[122,428],[270,428],[800,436],[1062,386],[1056,374],[930,180],[906,134],[700,130],[345,144],[300,124],[140,104],[30,118]].map(([a,b])=>[lx(a),ly(b)]),i=[[180,262],[186,222],[210,196],[254,190],[292,208],[318,241],[520,234],[690,213],[798,209],[850,222],[888,272],[895,330],[872,384],[838,418],[800,434],[276,428],[252,425],[226,350],[190,306]].map(([a,b])=>[lx(a),ly(b)]);
  const sh=poly(fillet(o,4));sh.holes.push(poly(fillet(i,5)));const g=new T.ExtrudeGeometry(sh,{depth:27*U,bevelEnabled:true,bevelThickness:3*U,bevelSize:2.6*U,bevelOffset:-2.6*U,bevelSegments:4,curveSegments:8});g.translate(0,0,-13.5*U);{const p=g.attributes.position;for(let n=0;n<p.count;n++){const x=p.getX(n)/U,y=p.getY(n)/U;const f=1+.7*Math.max(0,Math.min(1,(x-200)/36))*Math.max(0,Math.min(1,(246-y)/40));p.setZ(n,p.getZ(n)*f)}g.computeVertexNormals()}root.add(k.mesh(g,m1));
  tag(flat([[[-9.6,246,-15],[24,246,-15],[24,246,15],[-9.6,246,15]],[[-10.4,249,-18.4],[26,249,-18.4],[26,249,18.4],[-10.4,249,18.4]],[[-10.4,259,-18.4],[26,257,-18.4],[26,257,18.4],[-10.4,259,18.4]],[[-9,262,-17],[25,260,-17],[25,260,17],[-9,262,17]]],m1));
  /* user buttons 6 and 7 under the slide cover */
  {const f=k.group(root,46*U,260.6*U,0);f.rotation.z=-.1;const t=k.face(f,'top'),S=(o,x,z,y=0)=>put(t,o,x-46,-z,y);S(rbox(36,33,1.6,10,m2,.5),45,0,-1);for(const [id,z,l] of [['user6',8.4,'USER6'],['user7',-8.4,'USER7']]){S(ring(6.4,5.2,.6,mG),39,z,.6);const g=new T.Group;g.add(cyl(5,2,btnM));S(g,39,z,.6);P(id,g,{press:1,zoom:6});const q=txt(l,1.6);q.rotation.z=-PI/2;S(q,48,z,.75)}
   const c=new T.Group;c.add(rbox(10,34,2.4,1.4,mG));for(let n=0;n<5;n++)put(c,box(.7,33,.6,m3),-3+n*1.5,0,2.4);S(c,27.6,0,.6);P('slidecover',c,{zoom:7})}
  {const s=new T.Group;s.add(rbox(27,23,4,1.2,mG));for(const q of [-1,1]){put(s,box(27,2.4,8,mG),0,q*10.2,4);put(s,box(27,4.4,2,mG),0,q*9.2,11)}put(s,rbox(20,13,.6,1,m3),0,0,4);for(const x of [-6,6])for(const y of [-3.6,3.6])put(s,k.screw(1.6*U),x,y,4.6);TP(s,4,262,0);P('shoe',s,{zoom:8})}
  {const s=new T.Group;s.add(rbox(45,19,2,3,m2));put(s,ring(5.4,3.2,.6,met),0,0,2);put(s,cyl(3.2,.4,slotM),0,0,2);for(const [x,y] of [[-19,0],[-12,4],[-12,-4],[12.6,4],[12.6,-4]])put(s,k.screw(1.7*U),x,y,2);TP(s,166.5,259.6,0);TP(k.screw(1.7*U),133,260,0);TP(k.screw(1.7*U),81,259.4,0);P('accholes',s,{zoom:8})}
  for(const [x,y,s] of [[191,246,1],[19,249,-1]]){const g=new T.Group;g.add(cyl(4.4,8,met));put(g,cyl(6.6,3,met),0,0,8);put(g,box(9,1,.3,slotM),0,0,11);(s>0?L:R)(g,x,y,s*16);P('belt',g,{zoom:7})}
  /* tally lamp and switch on the rear slope */
  {const f=k.group(root,lx(944)*U,ly(200)*U,0);f.rotation.z=-.94;const t=k.face(f,'top'),a=new T.Group;a.add(rbox(8,17,2,3,mG));put(a,rbox(5.6,13.4,1.2,2,k.mat('#5a1a1a',{roughness:.25,emissive:'#2a0505'})),0,0,1.6);put(t,a,1,0,-.2);P('handtally',a,{zoom:7});const s=new T.Group;put(t,rbox(9,4.6,.4,2,slotM),20,0,.4);s.add(cyl(1.7,2.6,met));put(t,s,18.4,0,.6);P('tallysw',s,{zoom:6});const q=txt('TALLY',1.6);q.rotation.z=-PI/2;put(t,q,27,0,.7)}
  /* bracket, rods and lock ring for the viewfinder */
  {TP(rbox(38,50,3,2,m2),36,188.6,0);const b=new T.Group;b.add(rbox(28,16,24,4,mG));for(const s of [-1,1]){const g=new T.Group;const h=cyl(8.2,37,mG);h.rotation.y=PI/2;put(g,h,-12,205,s*27);const r=cyl(4,62,met);r.rotation.y=PI/2;put(g,r,-14,205,s*27);const w=rbox(26,14,14,3,mG);put(g,w,4,205,s*19-7);root.add(g);const kg=new T.Group,kk=k.group(kg);kk.rotation.x=-s*-.7;const c=cyl(9.4,10,rub);c.rotation.x=-PI/2;kk.add(c);put(kk,(()=>{const q=cyl(8.4,1,mG);q.rotation.x=-PI/2;return q})(),0,10,0);kk.add(many(Array.from({length:32},(_,n)=>{const a=n/32*2*PI;return [1,9,1,new T.Matrix4().makeTranslation(Math.cos(a)*9.4*U,4.8*U,Math.sin(a)*9.4*U)]}),mG));put(root,kg,14,210,s*34);P('vflock',kg,{turn:1,zoom:7,n:[0,.6,s],at:[0,6*U,s*6*U]})}
   tag(flat([[[-4,186,-20],[-4,186,20],[-4,236,16],[-4,236,-16]],[[2,186,-20],[2,186,20],[2,236,16],[2,236,-16]]],mG));tag(flat([[[-12,193,-33],[-12,193,33],[-12,222,14],[-12,232,8],[-12,232,-8],[-12,222,-14]],[[-6,193,-33],[-6,193,33],[-6,222,14],[-6,232,8],[-6,232,-8],[-6,222,-14]]],m2));
   const g=new T.Group;const r=cyl(17.6,10.6,mG);r.rotation.y=-PI/2;g.add(r);g.add(around(56,-5.6,17.6,9.6,1.1,1.4,rub));put(root,g,-9,207,0);P('vfring',g,{turn:1,n:[.25,.8,.6],zoom:8,at:[-5*U,12*U,14*U]});
   const pl=new T.Group;pl.add(rbox(34,27,4,1.4,k.mat('#8d9496',{metalness:.7,roughness:.35})));for(const x of [-9,9]){put(pl,cyl(4,.4,m3),x,0,4);put(pl,cyl(1.8,1,met),x,0,4.2)}put(pl,txt('△',3,{color:'#222'}),0,1,4.2);FN(pl,-19.8,207,0)}}

 /* ---------- viewfinder of the GY-HC900CHU, page 28 ---------- */
 if(model=='chu'){const V=k.group(root);((root)=>{const FN=(o,x,y,z)=>put(k.face(root,'front',0,0,0),o,z,y,-x),TP=(o,x,y,z)=>put(k.face(root,'top',0,0,0),o,x,-z,y),tag=o=>{root.add(o);return o};
  const bx=(x,a,b,c,d,r=5)=>fillet([[a,c],[b,c],[b,d],[a,d]],r).map(([z,y])=>[x,y,z]);
  tag(flat([bx(-24,-76,13,170,224),bx(-26,-78,15,168,226),bx(-124,-78,15,170,226,8),bx(-128,-74,11,174,222,8)],m1));
  tag(flat([bx(-60,-66,4,224,234),bx(-62,-68,6,222,239),bx(-116,-68,6,222,239),bx(-122,-62,0,222,234)],m1));
  /* control panel */
  const pn=k.group(root,-128*U,199*U,-31.5*U),pf=k.face(pn,'front'),S=(o,x,y,z=0)=>put(pf,o,x,y,z);S(rbox(84,45,1.6,9,mG),0,-1,-.6);S(rbox(80,41,.6,8,m2),0,-1,.8);
  const X4=[-26.4,-9,8.4,25.6];['PEAKING','CHROMA','CONTRAST','BRIGHT'].forEach((l,i)=>{const id='vf'+l.toLowerCase();S(ring(4.6,3.8,.6,mG),X4[i],6,1.3);const g=new T.Group;g.add(cyl(3.6,5,btnM,{top:3.3}));put(g,box(.6,1.8,.2,W),0,2,5);S(g,X4[i],6,1.3);P(id,g,{turn:1,zoom:6});S(txt(l,1.6),X4[i],13.4,1.5)});
  [['vfmirror','MIRROR','L/R\nOFF\nB/T',0],['vfblight','B.LIGHT','H\nN\nL',0],['vfzebra','ZEBRA','ON\nOFF\nMOM.',0],['vftally','TALLY','HIGH\nOFF\nLOW',0]].forEach(([id,l,t],i)=>{S(rbox(3,5.4,.4,1.4,slotM,0),X4[i],-10.4,1.4);const g=new T.Group;put(g,cyl(1.1,4.4,met),0,0,0);S(g,X4[i],-10.4,1.6);P(id,g,{zoom:5});S(txt(l,1.5),X4[i],-4.2,1.5);S(txt(t,1.05),X4[i]-5,-10.4,1.5)});
  {const pts=[[-35,-9,1],[-35,-11,7],[-34,-18,10],[-28,-20,10],[0,-20.4,10],[28,-20,10],[34,-18,10],[35,-11,7],[35,-9,1]];const c=k.cable(pts.map(p=>p.map(v=>v*U)),1*U,met);pf.add(c)}
  {const a=new T.Group;a.add(rbox(11,15,3,1.6,k.mat('#dfe6ea',{roughness:.25,emissive:'#30383c'})));put(a,rbox(2,14,1.6,.5,k.mat('#aab4b9',{roughness:.3})),0,-9,2.6);S(a,-17.8,28,1);P('fronttally',a,{zoom:7})}
  /* buttons on top */
  {TP(rbox(43,50,1.6,5,m2,.6),-99,238.4,-34);for(const [id,z,l] of [['vfuser1',-13.4,'USER 1'],['vfuser2',-28.6,'USER 2']]){TP(ring(6,4.6,1,mG),-99,239.8,z);const g=new T.Group;g.add(cyl(4.4,2.2,btnM));TP(g,-99,239.8,z);P(id,g,{press:1,zoom:7});const q=txt(l,1.6);q.rotation.z=PI/2;TP(q,-108,240.2,z)}TP(rbox(22,14,1.4,2,mG),-108,239.6,-46)}
  {const g=new T.Group;g.add(cyl(3.6,3,met));put(g,cyl(2.8,5,mG),0,0,2);const o=k.face(root,'top');put(o,g,-23,67,214);P('slidestop',g,{press:1,zoom:7})}
  /* microphone holder */
  {const h=new T.Group;const r=ring(18.4,14,33,mG);r.rotation.y=PI/2;put(h,r,-104,236,-106);h.add(flat([bx(-100,-90,-70,214,226,3),bx(-74,-90,-70,214,226,3)],mG));h.add(flat([bx(-100,-92,-74,236,242,2),bx(-74,-92,-74,236,242,2)],mG));put(h,box(33.4,1.2,20,slotM),-87.4,234.4,-88);for(let i=0;i<4;i++)for(let j=0;j<6;j++){const a=.5+j*1.02,b=box(3,1.2,4,rub);b.position.set((-100+i*8)*U,(236+Math.sin(a)*13.5)*U,(-106+Math.cos(a)*13.5)*U);b.rotation.x=-a+PI/2;h.add(b)}root.add(h);P('micholder',h,{n:[-.3,.3,-1],zoom:10,at:[-88*U,240*U,-122*U]});
   const n=new T.Group;n.add(cyl(4.6,8,met));put(n,cyl(6,9,met),0,0,6);n.add(many(Array.from({length:30},(_,q)=>{const a=q/30*2*PI;return [.6,.6,8,new T.Matrix4().makeTranslation(Math.cos(a)*6*U,Math.sin(a)*6*U,10.6*U)]}),mG));TP(n,-87,242,-86);P('micknob',n,{turn:1,zoom:7})}
  /* mirror box and eyepiece */
  tag(flat([bx(-15,18,20,174,238),bx(-17,17,46,171,239,3),bx(-130,17,46,171,239,3),bx(-131,18,45,173,237,3)],m2));
  {const p=[[-15,46],[-15,137],[-42,137],[-126,57],[-126,46]];tag(stack(p,[[175,.97],[178,1],[231,1],[234,.97]],m1,-60,88));const f=k.group(root,-86*U,204.6*U,97.4*U);f.rotation.y=.81;const q=k.face(f,'front');const e=rbox(103,54,1.6,6,mG);put(q,e,0,0,.2);put(q,rbox(94,46,.8,5,m2),0,0,1.6);TP(rbox(38,20,1.8,3,mG),-98,238.4,46);TP(rbox(25,38,2,3,mG),-31,233.6,84);for(const [x,z,y] of [[-109,46,240.2],[-87,46,240.2],[-34,73,235.6],[-34,95,235.6]])TP(k.screw(1.8*U),x,y,z)}
  const ax=(pr,m)=>{const o=lathe(pr,m,205,88);root.add(o);return o};
  {const g=new T.Group;g.add(ax([[-16,30],[-13,31.5],[4,31.5],[12,31]],m1));P('evf',g,{zoom:9,n:[1,.1,.2],at:[40*U,205*U,88*U]});root.add(g)}
  {const g=new T.Group;g.add(ax([[12,31],[12.6,34.4],[33,34.4],[34,33.4]],mG));const o=around(80,23,34.4,18,1,1.5,rub);put(g,o,0,205,88);root.add(g);P('focusring',g,{turn:1,zoom:8,n:[.3,.4,1],at:[23*U,228*U,112*U]})}
  ax([[34,33.4],[34.4,29],[39,29],[39.4,31.4],[42,31.4],[42.4,29],[46,29],[46.4,32],[49,32],[49.4,29.4],[53,29.4],[53.4,33],[57,33],[57.4,30],[61,30]],rub);
  {const g=new T.Group,n=64,R0=(x0,x1,r,f)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),q=Math.max(0,c)**1.3;return [x0+(x1-x0)*q*f,205+Math.sin(t)*r*(1+.0*q),88-0+c*r]});g.add(skin([R0(61,61,31,1),R0(63,74,33.4,1),R0(64,84,34,1),R0(65,96,33.6,1),R0(64.4,95,32.2,1),R0(62,74,30,1),R0(58,58,27,1),R0(46,46,26,1)],rub));root.add(g);P('eyecup',g,{n:[.6,.2,1],zoom:9,at:[78*U,205*U,122*U]})}
  {const bk=k.face(root,'rear',0,0,0);put(bk,cyl(27,.5,m3),-88,205,30);const s=k.screen(42*U,23.6*U,640,(g,w,h,st)=>{const c={...(st.cam||{})};if(c.disp==2||c.vfoff!=null)c.disp=c.vfoff?0:1;drawScreen(g,w,h,c)});put(bk,s,-88,205,31.4);P('evf',s,{zoom:7});const gl=new T.Mesh(new T.CircleGeometry(26.6*U,48),new T.MeshStandardMaterial({color:'#9fc3d6',transparent:true,opacity:.09,roughness:.05}));put(bk,gl,-88,205,44)}
  })(V);k.extra('vf',V)}

 /* ---------- shoulder pad and base ---------- */
 {const S0=[[345,765],[414,662],[596,662],[672,765],[626,765],[590,738],[548,712],[506,703],[466,709],[426,731],[384,765]].map(([a,b])=>[(905-a)*.4454,(795-b)*.4449]);const g=new T.ExtrudeGeometry(poly(fillet(S0,7)),{depth:106*U,bevelEnabled:true,bevelThickness:4*U,bevelSize:3*U,bevelOffset:-3*U,bevelSegments:4,curveSegments:8});g.translate(0,0,-53*U);const o=k.mesh(g,rub);o.position.y=0;const h=new T.Group;h.add(o);root.add(h);P('pad',h,{n:[0,-.3,1],zoom:11,at:[176*U,40*U,57*U]});
  const l=new T.Group;l.add(rbox(16,26,2,4,m3));put(l,rbox(8,11,3.4,2,mG),0,0,1);UN(l,178,40.4,0);P('padlock',l,{zoom:9})}
 {UN(rbox(48,64,9,2,mG),40.6,9.4,0);const g=new T.Group;for(const z of [-20,20])put(g,cyl(3.4,.4,slotM),0,z,0);put(g,ring(7,4.6,.5,met),0,0,0);for(const z of [-24,24])put(g,rbox(34,2.4,1,.8,met),0,z,0);UN(g,40.6,.4,0);for(const [x,z] of [[304,-40],[304,34]])UN(cyl(5,2.6,rub),x,2.6,z)}
}
