/* 3D model of the JVC SR-VD400 and SR-VDA300. Scale: 1 unit = 20 mm.
   Measured from the front and rear drawings of the instructions (LPT0789-001B, pages 84 and 85, and LPT0788-001C, pages 70 and 71), scaled to the sizes in the specifications (435 x 94 x 383 mm and 435 x 146 x 376 mm). Colours of the SR-VD400 front from a product photo.
   x goes to the right as seen from the front, y up from the bottom of the feet, z back from the front. */
const U=1/20;
const LOOK={top:[.25,1,.5],feet:[.2,-1,.3]};
for(const i of 'ac acin fan jlip cable rpause comp out in1 in2 ant tvout ilink optical fuse gnd asi sync rear'.split(' '))LOOK[i]=i=='rear'?[0,.15,-1]:/^(ac|acin|fan|fuse|gnd|cable|jlip|rpause)$/.test(i)?[.25,.2,-1]:[-.2,.2,-1];
function buildVD(k,M){const A3=M=='300',HT=A3?146:94;
 const T=k.T,PI=Math.PI,root=k.group(null,-217.5*U,-HT/2*U,190*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
 const body=DK('#0f1011',.62),front=DK('#17191b',.7),dark=DK('#0a0b0c',.75),blk=DK('#050506',.8),key=DK('#131416',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3}),metD=k.mat('#7f8487',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),wht=k.mat('#dfe3e2',{roughness:.6}),ink='#e4e7e6',LINE=k.mat('#c9cdcc');
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.3)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||28}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,(z||0)*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o});
 const P=(i,o,q)=>{const w=LOOK[i];if(w){root.updateMatrixWorld(true);q={...q,n:new T.Vector3(...w).normalize().applyQuaternion(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).toArray(),az:0,el:.1}}return k.part(i,o,q)};
 const F=(o,x,y,z=0)=>put(FR,o,x,y,-z),G=(o,x,y,z)=>put(RE,o,x,y,z);
 const cross=(r,m=metD)=>{const g=new T.Group;g.add(cyl(r,1.2,m,18));for(const [w,h] of [[r*1.15,r*.28],[r*.28,r*1.15]])put(g,box(w,h,.12,blk),0,0,1.2);return g};
 const pts=(L,S=new T.Shape)=>{L.forEach(([x,y],i)=>i?S.lineTo(x*U,y*U):S.moveTo(x*U,y*U));S.closePath&&S.closePath();return S},rect=(x,y,w,h)=>pts([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]],new T.Path),hole=(x,y,r)=>{const p=new T.Path;p.absarc(x*U,y*U,r*U,0,PI*2,true);return p};

 /* polygon with a rounded corner at each point [x,y,r] */
 const rp=(L,S=new T.Shape)=>{const n=L.length;L.forEach(([x,y,r=0],i)=>{const [ax,ay]=L[(i+n-1)%n],[bx,by]=L[(i+1)%n],da=Math.hypot(ax-x,ay-y),db=Math.hypot(bx-x,by-y),q=Math.min(r,da/2,db/2),p1=[(x+(ax-x)/da*q)*U,(y+(ay-y)/da*q)*U],p2=[(x+(bx-x)/db*q)*U,(y+(by-y)/db*q)*U];i?S.lineTo(...p1):S.moveTo(...p1);if(q)S.quadraticCurveTo(x*U,y*U,...p2)});S.closePath();return S},PT=()=>new T.Path;
 const rrect=(x,y,w,h,r,S)=>rp([[x-w/2,y-h/2,r],[x-w/2,y+h/2,r],[x+w/2,y+h/2,r],[x+w/2,y-h/2,r]],S);
 /* extruded outline, front face at depth z1, rear at z2 (seen from the front) */
 const slab=(sh,z1,z2,m,b=0)=>{const o=k.ext(sh,(z2-z1-2*b)*U,m,b*U);return F(o,0,0,z2-b)};
 /* side profile [z,y] extruded over x */
 const prof=(p,x1,x2,m,g=root)=>{const o=k.ext(rp(p.map(([z,y,r])=>[-z,y,r])),(x2-x1)*U,m,0),q=new T.Group;o.rotation.y=PI/2;/* local x -> -z */o.scale.x=-1;o.position.x=x1*U;q.add(o);g.add(q);return q};
 /* surface through rows of points, flat shaded */
 const loft=(rows,m,ends)=>{const V=[],t=(...p)=>p.forEach(([x,y,z])=>V.push(x*U,y*U,-z*U));for(let j=0;j<rows.length-1;j++)for(let i=0;i<rows[j].length-1;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i],d=rows[j+1][i+1];t(a,b,c,b,d,c)}if(ends)for(const r of [rows[0],rows[rows.length-1]])for(let i=1;i<r.length-1;i++)t(r[0],r[i],r[i+1]);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const q=m.clone();q.side=T.DoubleSide;const o=new T.Mesh(g,q);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 const scr=k.mat('#3a3d42',{metalness:.6,roughness:.45});
 const zcyl=(r,z1,z2,m,x,y,s)=>F(cyl(r,z2-z1,m,s),x,y,z2);
 const lamp=(w,h,f)=>k.screen(w*U,h*U,64,(c,a,b,st)=>{c.fillStyle=f(st);c.fillRect(0,0,a,b)});

 const plan=(p,y1,y2,m,bv=0)=>{const o=k.ext(rp(p),(y2-y1-2*bv)*U,m,bv*U),q=new T.Group;o.rotation.x=-PI/2;o.position.y=(y1+bv)*U;q.add(o);root.add(q);return q};
 const top=k.face(root,'top',0,0,0),place=(f,o,x,y,z)=>{f.add(o);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(x*U,y*U,-z*U));f.worldToLocal(w);o.position.copy(w);return o},onT=(o,x,y,z)=>place(top,o,x,y,z),bot=k.face(root,'bottom',0,0,0);
 const sx=(o,x,y,z,s=1)=>{const g=new T.Group;g.add(o);g.rotation.y=s*PI/2;g.position.set(x*U,y*U,-z*U);root.add(g);return g};


 /* closed solid through loops of points [x,y,z] */
 const solid=(rows,m)=>loft(rows.map(r=>[...r,r[0]]),m,true);
 const screw=(r,m)=>{const g=new T.Group;g.add(cyl(r,.7,m||DK('#1b1c1e',.45),22));for(const [w,h] of [[r*1.2,r*.24],[r*.24,r*1.2]])put(g,box(w,h,.1,blk),0,0,.72);return g},boss=(r=3.5,h=3.2)=>{const g=new T.Group;g.add(ring(r,1.5,h,rub));put(g,cyl(1.5,.3,dark),0,0,h-1.6);return g};


 const case_=DK('#0f1014',.88),pan=DK('#0a0b0f',.7),panD=DK('#050609',.75),door=DK('#0f1016',.62),glass=k.mat('#020203',{roughness:.3,metalness:0,envMapIntensity:.18}),steel=DK('#2b303d',.5,{metalness:.25}),steelD=DK('#1b1f28',.6),btn=DK('#0d0e13',.5),rearM=DK('#0b0c0f',.8),grey=DK('#aeb5b9',.6),greyD=DK('#2e3338',.7),nick=k.mat('#c6c8c5',{metalness:.8,roughness:.32}),white=k.mat('#e8eae6',{roughness:.5}),red=k.mat('#a3262c',{roughness:.45}),W='#e3e6ea',GR='#59f07a',RD='#ff4038',BL='#5b8fe8';
 const ZR=A3?370:376,G0=()=>{const g=new T.Group;root.add(g);return g},grp=()=>new T.Group,Q=(o,r,y,d=0)=>G(o,r-435,y,ZR-1+d),dk=st=>st.dk||{},on=st=>st.dk?st.dk.on:true,led=st=>dk(st).led||{hdd:1};
 const screwN=(r=3)=>{const g=grp();g.add(cyl(r,1.2,nick,28));for(const [w,h] of [[r*1.1,r*.26],[r*.26,r*1.1]])put(g,box(w,h,.15,k.mat('#3a3d3f')),0,0,1.22);g.rotation.z=.3;return g};
 const flat=(p,c,ox=0)=>{const o=new T.Mesh(new T.ShapeGeometry(pts(p.map(([x,y])=>[x+ox,y]))),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;return o},tri=(x,s,c)=>flat([[x-s,1.25],[x+s,0],[x-s,-1.25]],c);
 const icon=(id,c)=>{const g=grp(),r=(x,y,w,h)=>g.add(flat([[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]],c));if(id=='stop')r(0,0,2.7,2.7);if(id=='pause'){r(-.9,0,1,2.8);r(.9,0,1,2.8)}if(id=='play')g.add(tri(0,1.6,c));if(id=='rev'){g.add(tri(-1.3,-1.25,c));g.add(tri(1.3,-1.25,c))}if(id=='fwd'){g.add(tri(-1.3,1.25,c));g.add(tri(1.3,1.25,c))}if(id=='eject'){g.add(flat([[-1.3,.1],[1.3,.1],[0,1.5]],c));r(0,-.6,2.6,.6)}
  if(id=='rec'){const o=new T.Mesh(new T.CircleGeometry(1.35*U,28),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;g.add(o)}return g};
 const tx=(g,s,h,x,y,o={},z=4.32)=>g.attach(F(txt(s,h,{color:W,...o}),x,y,z));

 const fx=A3?p=>(p-57)*.2316:p=>(p-55)*.232,fy=A3?p=>(671-p)*.2288:p=>(451-p)*.227,rx=p=>(p-50)*.2305,ry=A3?p=>(1386-p)*.2288:p=>(935-p)*.227;
 const caseM=DK('#2c2d2f',.85),faceM=DK('#343537',.65,{metalness:.2}),inner=DK('#2e3032',.7),low=DK('#232426',.65,{metalness:.2}),keyM=DK('#8f9294',.5,{metalness:.3}),keyD=DK('#2a2c2f',.5),IK='#0c0e10',silver=DK('#6a6b69',.5,{metalness:.35}),flap=DK('#0d0e10',.6);
 const fr=(a,b,c,d,r,S)=>rrect((fx(a)+fx(b))/2,(fy(c)+fy(d))/2,fx(b)-fx(a),fy(c)-fy(d),r,S);
 const T0=(g,s,h,px,py,o={},z=.9)=>g.attach(F(txt(s,h,{color:'#f0f2f3',w:600,...o}),fx(px),fy(py),z)),open=st=>!(st.dk&&st.dk.door===0);
 const yB=A3?fy(408):fy(432);
 /* ---------- case and feet ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);A(prof([[20,yB],[20,HT-.1,.6],[ZR-1,HT-.1,.8],[ZR-1,yB]],.2,434.8,caseM));if(A3){A(prof([[24,fy(432)],[24,yB],[ZR-20,yB],[ZR-20,fy(432)]],11.5,423,panD));A(prof([[6,fy(613)],[6,fy(432),.8],[ZR-4,fy(432),.8],[ZR-4,fy(613)]],11.5,422.4,low))}P('top',g,{zoom:30})}
 {const g=G0(),pl=(o,x,y,z)=>g.attach(place(bot,o,x,y,z)),fm=DK('#1b1c1e',.8);if(A3)for(const x of [fx(279),fx(1707)])for(const z of [40,330]){const f=grp();f.add(k.cyl(29.5*U,10.6*U,fm,{seg:56}));pl(f,x,10.9,z);const n=grp();n.add(k.cyl(12.5*U,2.6*U,fm,{seg:40}));pl(n,x,13.4,z)}
  else for(const x of [fx(273),fx(1688)])for(const z of [35,330]){const f=grp();f.add(k.cyl(10.6*U,3*U,fm,{seg:44}));pl(f,x,4.4,z);const n=grp();n.add(k.cyl(8.6*U,4.2*U,fm,{seg:44}));pl(n,x,4.3,z)}P('feet',g,{zoom:24})}

 /* ---------- parts for both fronts ---------- */
 const fsv=(g,px,py)=>{const A=o=>(g.attach(o),o),x=fx(px),y=fy(py);A(F(ring(7.4,5,1.2,blk),x,y,1));A(F(cyl(5.1,.5,DK('#1a1b1e',.6),40),x,y,1));A(F(ring(5,4.4,1.1,nick),x,y,.9));for(const [a,b] of [[-1.7,1.8],[1.7,1.8],[-2.5,-.6],[2.5,-.6]])A(F(cyl(.55,.2,DK('#000',.9),12),x+a,y+b,.5));A(F(box(3,1.2,.2,DK('#000',.9)),x,y-2.6,.45))},
 frca=(g,px,py,m)=>{const A=o=>(g.attach(o),o),x=fx(px),y=fy(py);A(F(ring(7.2,4.1,1.6,m),x,y,1));A(F(ring(4.1,3.2,2.1,nick),x,y,.6));A(F(cyl(3.2,1.4,blk,28),x,y,.6));A(F(cyl(1.1,.1,DK('#000',.95),14),x,y,-.82))},
 yel=k.mat('#d8b22c',{roughness:.45}),slot=(a,b,c,d,l,r)=>{const g=G0(),A=o=>(g.attach(o),o);const s=fr(a-17,b+17,c+6,d-6,1.5);s.holes.push(fr(a,b,c,d,.6,PT()));A(slab(s,.4,3,keyD,.3));A(slab(fr(a+1,b-1,c-1,d+1,.4),3.4,12,flap,.3));for(const p of [l,r])A(F(box(.5,fy(d)-fy(c)-3,.2,blk),fx(p),(fy(c)+fy(d))/2,3.45));P('slot',g,{zoom:13})},
 kbtn=(id,px,py,rad,o={})=>{const g=G0(),A=q=>(g.attach(q),q);for(const [x,y,ic,c] of o.l||[[px,py,o.ic,o.c]]){if(o.w){A(F(rb(o.w+1,o.h+1,.6,Math.min(o.r+.3,(o.h+1)/2-.05),blk,.1),fx(x),fy(y),o.z??1));A(F(rb(o.w,o.h,2.4,o.r,o.m||keyM,.3),fx(x),fy(y),o.z??1));if(ic)A(F(icon(ic,c||IK),fx(x),fy(y),(o.z??1)-2.46))}else{A(F(ring(rad+.7,rad,.7,blk),fx(x),fy(y),o.z??1));A(F(cyl(rad,2,o.m||keyM,32),fx(x),fy(y),o.z??1));if(ic)A(F(icon(ic,c||IK),fx(x),fy(y),(o.z??1)-2.06))}}for(const [t,x,y,h] of o.t||[])T0(g,t,h||1.7,x,y,{},o.tz??.9);o.ex&&o.ex(g,A);P(id,g,{zoom:o.zoom||6,press:o.w||rad>2?.5:.4})},
 hinge=(parts)=>{/* doors that fold down: every part turns about its hinge */const g=G0(),L=[];for(const [a,b,yh,yt,draw] of parts){const q=grp(),w=fx(b)-fx(a),h=fy(yt)-fy(yh);q.position.set((fx(a)+fx(b))/2*U,fy(yh)*U,.6*U);draw(q,w,h);g.add(q);L.push(q)}const S=st=>{const o=open(st);for(const q of L)q.rotation.x=o?PI/2:0};S({});k.screens.push(S);P('door',g,{zoom:20})};

 if(!A3){/* ---------- front of the SR-VD400 ---------- */
  {const g=G0(),A=o=>(g.attach(o),o);A(prof([[20,yB],[20,HT-.1],[1.6,HT-.1,1],[1.6,fy(265)],[-1.6,fy(272),1],[-1.6,yB+1,1],[0,yB]],0,434.9,low));A(slab(fr(57,1928,60,40,.8),.2,3,faceM,.4));
   const s=fr(73,1908,264,66,.6);s.holes.push(fr(588,1393,204,95,.4,PT()));A(slab(s,1,2.4,inner,0));A(slab(fr(1448,1866,257,70,.4),.95,2,DK('#37393b',.65),0));A(slab(fr(76,535,190,68,.4),.95,2,DK('#37393b',.65),0));A(slab(fr(76,462,257,186,.4),.95,2,DK('#37393b',.65),0));
   for(const [a,b] of [[88,113],[1872,1897]])A(slab(fr(a,b,134,87,.4),.4,1.2,flap,0));T0(g,'PRO HD',3,980,374,{color:'#d8dbdd',w:700},-1.7);P('panel',g,{zoom:22})}
  slot(588,1393,204,95,612,1370);
  {const g=G0();fsv(g,177,124);T0(g,'S-VIDEO ▼',1.7,149,81);frca(g,252,126,yel);T0(g,'VIDEO',1.7,257,82);frca(g,174,215,white);frca(g,250,215,red);T0(g,'(MONO) L–AUDIO–R',1.7,196,174);T0(g,'MENU',1.7,213,159);g.attach(slab(fr(302,343,135,119,.3),.8,1,blk,0));T0(g,'IN F-1',2,322,127,{color:'#fff'},.72);P('fin',g,{zoom:9})}
  kbtn('timer',436,128,3.6,{m:keyD,ex:(g,A)=>{A(F(ring(5.2,4.6,.4,blk),fx(436),fy(128),.9));A(F(txt('•••',2,{color:'#fff'}),fx(436),fy(128),-1.1))}});
  kbtn('power',498,128,2.9,{t:[['POWER',500,87]]});
  {const g=G0();g.attach(slab(fr(1464,1563,137,83,.4),.5,1,DK('#1a0b10',.2),.1));P('sensor',g,{zoom:6})}
  {const g=G0();g.attach(slab(fr(1563,1862,137,83,.4),.5,1,blk,.1));g.attach(F(k.screen((fx(1860)-fx(1565))*U,(fy(85)-fy(135))*U,1180,(c,w,h,st)=>drawDisp(c,w,h,dk(st).vfd||DISP0['400'],'400')),fx(1712.5),fy(110),.42));P('window',g,{zoom:7})}
  kbtn('stop',1676,161,0,{w:16.6,h:6.6,r:3.2,t:[['STOP/',1619,155,1.6],['EJECT',1617,168,1.6]],ex:(g,A)=>{A(F(icon('stop',IK),fx(1667),fy(161),-1.46));A(F(icon('eject',IK),fx(1685),fy(161),-1.46))}});
  kbtn('play',1788,161,0,{w:16.6,h:6.6,r:3.2,ic:'play',t:[['PLAY',1734,161]]});
  kbtn('ch',0,0,2.7,{l:[[1509,209],[1557,209]],t:[['– CHANNEL +',1536,188]],ex:(g,A)=>{A(F(txt('–',3,{color:IK}),fx(1509),fy(209),-1.1));A(F(txt('+',3,{color:IK}),fx(1557),fy(209),-1.1))}});
  for(const [id,x,l,ic,c] of [['rec',1623,'REC','rec','#e0483c'],['pause',1674,'PAUSE','pause'],['rew',1726,'REW','rev'],['ff',1779,'FF','fwd'],['dvhs',1831,'D-VHS']])kbtn(id,x,209,2.7,{t:[[l,x,188]],ex:(g,A)=>{if(ic)A(F(icon(ic,c||'#f0f2f3'),fx(x),fy(233),.9))}});
  hinge([[75,1906,262,67,(q,w,h)=>{const A=(o,x,y,z)=>k.put(q,o,x*U,y*U,z*U);A(rb(w,h,2.6,1,silver,.4),0,h/2,0);const T1=(s,z,x,y,c,wt)=>A(txt(s,z,{color:c,w:wt||700}),x,y,2.68),X=p=>(p-902)/1756*w;A(rb(X(1254)-X(547),4.8,.4,.2,DK('#15171a',.5),.05),0,h-6.6,2.35);A(txt('D-VHS DIGITAL HDTV RECORDER',2.2,{color:'#e8eaec',w:700}),0,h-6.6,2.84);T1('JVC',6.4,X(98),h-8.8,'#eef0f1',800);A(rb(24,9.4,.5,.6,k.mat('#d8dde2',{metalness:.3,roughness:.4}),.1),0,h*.3,2.35);A(txt('D-VHS',4.6,{color:'#6f9cc4',w:800}),0,h*.3,2.95);A(rb(X(1725)-X(1345),13,.25,.5,DK('#6f7274',.25),.05),X(1535),h-8.4,2.45)}]]);
 }else{/* ---------- front of the SR-VDA300 ---------- */
  {const g=G0(),A=o=>(g.attach(o),o);const s=fr(57,1935,406,33,1.6);s.holes.push(fr(594,1399,200,93,.4,PT()));s.holes.push(fr(76,532,403,241,.4,PT()));s.holes.push(fr(551,1441,379,250,.4,PT()));A(slab(s,0,20,faceM,.5));A(slab(fr(57,1935,56,33,1),-.4,2,faceM,.3));A(F(box(434,.4,.2,blk),217.5,fy(238),0));A(slab(fr(76,532,403,241,.4),3,8,inner,0));A(slab(fr(551,1441,379,250,.4),1,8,inner,0));
   for(const x of [555,1435])A(slab(fr(x-12,x+12,225,181,.5),-.3,1,keyD,.1));A(slab(fr(96,113,303,259,.3),2.6,4,flap,0));A(slab(fr(134,180,353,318,.5),2.6,4,keyD,.1));
   A(slab(fr(109,1879,612,434,1.4),4,12,low,.4));T0(g,'JVC',7.6,228,105,{w:800,color:'#eef0f1'},-.05);P('panel',g,{zoom:26})}
  slot(594,1399,200,93,617,1377);
  {const Z={z:0,tz:-.1};kbtn('power',224,190,0,{w:23,h:6.6,r:.8,...Z,ex:(g,A)=>A(F(txt('POWER',2.2,{color:IK,w:700}),fx(224),fy(190),-2.46))});{const g=G0();g.attach(slab(fr(276,313,205,176,.6),-.6,1,DK('#1a0b10',.2),.1));P('sensor',g,{zoom:6})}
   kbtn('timer',387,190,0,{w:7,h:6.8,r:.8,...Z,t:[['TIMER',387,165]],ex:(g,A)=>{A(F(ring(1.9,1.6,.05,blk),fx(387),fy(190),-2.44));A(F(box(.3,1.6,.05,blk),fx(387),fy(190)+.6,-2.44));A(F(box(1.2,.3,.05,blk),fx(387)-.5,fy(190),-2.44))}});kbtn('reclink',473,190,0,{w:7,h:6.8,r:.8,...Z,t:[['REC LINC',473,165]]});
   kbtn('stop',1519,190,0,{w:7,h:6.8,r:.8,...Z,t:[['STOP/EJECT',1518,165]],ex:(g,A)=>{for(const [i,d] of [['stop',-1.7],['eject',1.7]]){const o=icon(i,IK);o.scale.setScalar(.8);A(F(o,fx(1519)+d,fy(190),-2.46))}}});kbtn('play',1605,190,0,{w:15.4,h:6.8,r:.8,ic:'play',...Z,t:[['PLAY',1604,165]]})}
  {const g=G0(),Z=2.9;fsv(g,230,335);T0(g,'S-VIDEO ▼',1.7,232,294,{},Z);frca(g,306,335,yel);frca(g,383,335,white);frca(g,461,335,red);T0(g,'VIDEO',1.7,305,294,{},Z);T0(g,'(MONO) L–AUDIO–R',1.7,398,294,{},Z);T0(g,'MENU',1.7,268,379,{},Z);T0(g,'IN F-1',1.7,349,378,{},Z);P('fin',g,{zoom:9})}
  const lampB=(id,y,a,b)=>kbtn(id,687,y,2.6,{ex:(g,A)=>{A(slab(fr(611,700,y+14,y-14,3),.7,1,DK('#8f9294',.5),.1));T0(g,a,1.7,655,y-22);T0(g,b,2.7,646,y,{color:IK},.6);const q=lamp(1.6,1.6,st=>dk(st)[id]?'#ff8a2a':'#3a2414'),c=grp();c.add(q);A(F(c,fx(687),fy(y),-1.1))}});
  lampB('dnr',285,'DIGITAL 3-D NR','3DNR');lampB('set',343,'S-VHS ET','S-ET');
  kbtn('ch',0,0,2.6,{l:[[748,285],[748,343]],t:[['CH',748,314],['+',748,269,2.4],['–',748,361,2.4]]});
  {const g=G0();g.attach(slab(fr(786,1204,354,270,.6),.4,1,blk,.1));g.attach(F(k.screen((fx(1200)-fx(790))*U,(fy(273)-fy(351))*U,1500,(c,w,h,st)=>drawDisp(c,w,h,dk(st).vfd||DISP0['300'],'300')),fx(995),fy(312),.32));P('window',g,{zoom:9})}
  for(const [id,x,y,a,ay,b,by,ic,c] of [['speed',1243,285,'HS/STD/LS3',265,'SP/EP',303],['rec',1304,285,'REC',265,'',0,'rec','#e0483c'],['pause',1366,285,'PAUSE',265,'',0,'pause'],['prohd',1243,343,'PRO HD',324],['rew',1304,343,'REW',324,'',0,'rev'],['ff',1366,343,'FF',324,'',0,'fwd']])kbtn(id,x,y,2.6,{t:[[a,x,ay],...(b?[[b,x,by]]:[])],ex:(g,A)=>{if(ic){const o=icon(ic,c||'#f0f2f3');o.scale.setScalar(.75);A(F(o,fx(x),fy(y+19),.9))}}});
  for(const [id,x,l] of [['asiin',422,'ASI-IN'],['asirec',603,'ASI-REC']]){const g=G0();g.attach(F(ring(3.2,2.6,.5,blk),fx(x),fy(542),4));const q=lamp(4.4,4.4,st=>{const v=dk(st)[id];return v=='o'?'#ff8a2a':v?'#4fe07a':'#2b2f31'}),c=grp();c.add(q);g.attach(F(c,fx(x),fy(542),3.85));T0(g,l,3.8,x,506,{color:'#e4e7e6',w:600},3.95);P(id,g,{zoom:7})}
  {const g=G0();T0(g,'POWER',3.8,1683,471,{color:'#e4e7e6',w:600},3.95);g.attach(slab(fr(1647,1719,594,492,.6),3,5,blk,.2));const o=grp();o.add(rb(fx(1709)-fx(1657),fy(504)-fy(583),4,.6,DK('#1c1d20',.4),.4));o.rotation.x=.1;g.attach(F(o,fx(1683),fy(543),4.6));P('asipow',g,{zoom:8})}
  const plain=(tx1,big)=>(q,w,h)=>{const A=(o,x,y,z)=>k.put(q,o,x*U,y*U,z*U);A(rb(w,h,2.4,.8,faceM,.3),0,h/2,0);if(tx1)A(txt(tx1,2.2,{color:'#eef0f1',w:600}),-w*.3,h*.8,2.48);if(big)A(rb(97,20,.25,.5,DK('#101215',.25),.05),0,h*.55,2.25)};
  hinge([[78,530,400,243,plain('PULL-OPEN')],[553,1439,376,252,plain('',1)]]);
 }

 /* ---------- rear ---------- */
 const rt=(g,s,h,x,y,o={},d=.1)=>g.attach(Q(txt(s,h,{color:W,w:600,...o}),x,y,d)),rearD=DK('#191a1c',.85),plate=DK('#212326',.8),D3=DK('#202226',.7),bar=DK('#d9dcdc',.7),dkT={color:'#15181a'};
 const R=(a,b,c,d,r,S)=>rrect((rx(a)+rx(b))/2,(ry(c)+ry(d))/2,rx(b)-rx(a),ry(c)-ry(d),r,S),fill=(g,a,b,c,d,m,z,r=1)=>g.attach(Q(k.ext(R(a,b,c,d,r),.15*U,m,0),0,0,z)),frame=(g,a,b,c,d,z=.3,r=1)=>{r=1.1;const s=R(a,b,c,d,r);s.holes.push(rrect((rx(a)+rx(b))/2,(ry(c)+ry(d))/2,rx(b)-rx(a)-.8,ry(c)-ry(d)-.8,Math.max(.1,r-.4),PT()));g.attach(Q(k.ext(s,.08*U,bar,0),0,0,z))};
 const rca=(g,x,y,m)=>{const A=o=>(g.attach(o),o);A(Q(cyl(4.2,.8,m,32),rx(x),ry(y),.3));A(Q(ring(3.7,3.1,6,nick),rx(x),ry(y),1));A(Q(cyl(3.1,5,blk,28),rx(x),ry(y),1));A(Q(cyl(1.1,.1,DK('#000',.95),14),rx(x),ry(y),6.02))},jack=(g,x,y)=>{const A=o=>(g.attach(o),o);A(Q(ring(4.3,1.9,1.3,D3),rx(x),ry(y),.3));A(Q(ring(2.6,1.8,.4,nick),rx(x),ry(y),1.6));A(Q(cyl(1.8,.1,DK('#000',.95),20),rx(x),ry(y),.5))},
 sv=(g,x,y)=>{const A=(o,a=0,b=0,z)=>g.attach(Q(o,rx(x)+a,ry(y)+b,z));A(cyl(6.9,.8,D3,40),0,0,.3);A(ring(5.6,4.9,1.6,nick),0,0,.8);A(cyl(4.9,.4,blk,40),0,0,.9);for(const [a,b] of [[-1.7,1.8],[1.7,1.8],[-2.6,-.5],[2.6,-.5]])A(cyl(.55,.1,DK('#55595e',.6),12),a,b,1.31);A(box(3.2,1.3,.1,DK('#55595e',.6)),0,-2.7,1.31)},
 coax=(g,x,y)=>{const A=(o,z)=>g.attach(Q(o,rx(x),ry(y),z));A(cyl(6.2,1,nick,6),.3);A(cyl(4.6,9,nick,36),1);for(let i=0;i<5;i++)A(ring(4.85,4.5,.6,nick),3+i*1.4);A(cyl(3.7,.1,white,28),10);A(cyl(.6,.1,blk,12),10.1)},
 fan=(cx,cy,a,b,c,d,rr)=>{const g=G0(),A=o=>(g.attach(o),o),x=rx(cx),y=ry(cy),s=R(a,b,c,d,7);s.holes.push(hole(x,y,rr+.6));A(Q(cyl(rr+.4,.2,blk,60),x,y,.1));A(Q(k.ext(s,2.4*U,plate,.4*U),0,0,.2));const f=grp();f.add(cyl(7.6,2,D3,36));for(let i=0;i<7;i++){const q=grp(),l=k.box(15*U,8*U,.4*U,D3);l.position.set(16*U,0,0);l.rotation.x=.55;q.add(l);q.rotation.z=i*PI*2/7;f.add(q)}A(Q(f,x,y,.4));k.screens.push(st=>{if(on(st)&&st.dk)f.rotation.z+=.35});
  for(const r of [rr,rr*.83,rr*.68,rr*.53])A(Q(ring(r,r-1.7,1,plate),x,y,2.6));A(Q(cyl(rr*.34,1.1,plate,8),x,y,2.6));for(let i=0;i<8;i++){const q=grp(),l=box(rr*.72,2,1,plate);l.position.set(rr*.64*U,0,0);q.add(l);q.rotation.z=i*PI/4+.4;A(Q(q,x,y,2.65))}P('fan',g,{zoom:11})};
 const top0=A3?748:520,dy=y=>y+(A3?228:0);
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(R(52,1935,A3?1117:912,top0+3,1),.8*U,rearD,0),0,0,-.5));fill(g,A3?112:112,1875,A3?1142:913,dy(536),D3,.31,1);
  fill(g,132,584,dy(885),dy(608),plate,.47,1);for(const [a,b] of [[118,230],[316,582],[592,698],[806,864],[873,1310],[1316,1501],[1682,1866]])fill(g,a,b,dy(590),dy(564),rearD,.47,.4);for(const x of [1624,1666,1696,1726,1756,1786,1816,1846])fill(g,x-4,x+4,dy(647),dy(605),blk,.47,.3);
  A(Q(cyl(5.6,.4,blk,36),rx(1099),ry(dy(555)),.4));P('rear',g,{zoom:A3?32:26})}
 {/* power cord of the deck */const g=G0(),A=o=>(g.attach(o),o),x=rx(274),y=ry(dy(570));A(Q(rb(12,10,2.4,2,D3),x,y,.5));A(Q(rb(8,8,9,3,blk),x,y,2));const dn=-y+3.2,c=new T.CatmullRomCurve3([[0,0,9],[0,-.6,20],[-4,-9,32],[-12,dn*.5,40],[-24,dn,46],[-60,dn,52]].map(p=>new T.Vector3(...p.map(v=>v*U)))),t=new T.Mesh(new T.TubeGeometry(c,50,3*U,14),DK('#0d0e10',.8)),h=grp();t.castShadow=true;h.add(t);A(Q(h,x,y,0));P('ac',g,{zoom:12})}
 if(!A3){
  fan(436,754,283,588,908,602,28);
  {const g=G0();fill(g,598,825,873,596,plate,.47,2.4);fill(g,862,1591,873,596,plate,.47,2.4);fill(g,1612,1868,886,664,plate,.47,1);frame(g,900,1176,716,693,.65,.6);frame(g,1184,1458,716,693,.65,.6);frame(g,900,1176,866,718,.65,1.5);frame(g,1187,1452,871,718,.65,1.5);g.attach(Q(box(rx(1452)-rx(1187),.4,.1,bar),rx(1320),ry(797),.68));rt(g,'OUT',4,rx(1038),ry(705),{},.7);rt(g,'IN',4,rx(1322),ry(705),{},.7);P('rear',g,{zoom:26})}
  {const g=G0();jack(g,782,638);rt(g,'JLIP',3.6,rx(782),ry(677),{w:800},.7);P('jlip',g,{zoom:7})}
  {const g=G0();jack(g,672,843);rt(g,'CABLE BOX',2.8,rx(663),ry(763),{},.7);P('cable',g,{zoom:7})}
  {const g=G0();jack(g,756,843);rt(g,'REMOTE PAUSE/',2.6,rx(750),ry(788),{},.7);rt(g,'AV COMPULINK',2.6,rx(750),ry(802),{},.7);P('rpause',g,{zoom:7})}
  {const g=G0();[[1122,'Y',k.mat('#1f8a5b',{roughness:.45})],[1186,'PB/CB',k.mat('#2b57b8',{roughness:.45})],[1250,'PR/CR',red]].forEach(([x,t,m])=>{rca(g,x,636,m);rt(g,t,2.2,rx(x),ry(666),{},.7)});frame(g,1284,1383,654,618,.65,.8);rt(g,'COMPONENT',2.5,rx(1333),ry(629),{},.75);rt(g,'VIDEO OUT',2.5,rx(1333),ry(643),{},.75);P('comp',g,{zoom:8})}
  {const g=G0();for(const y of [759,825]){rca(g,927,y,red);rca(g,989,y,white);rca(g,1051,y,yel);sv(g,1124,y===759?766:832)}rt(g,'R–AUDIO–L',2.5,rx(958),ry(790),{},.7);rt(g,'VIDEO',2.5,rx(1053),ry(790),{},.7);rt(g,'S VIDEO',2.3,rx(1124),ry(727),{},.7);P('out',g,{zoom:9})}
  for(const [id,y,l,ly] of [['in1',759,'IN(L-1)',729],['in2',825,'IN(L-2)',851]]){const g=G0();rca(g,1212,y,red);rca(g,1274,y,white);rca(g,1336,y,yel);sv(g,1412,y+7);rt(g,l,2.6,rx(1275),ry(ly),{},.7);P(id,g,{zoom:8})}
  {const g=G0();coax(g,1537,699);rt(g,'VHF/UHF',2.8,rx(1530),ry(618),{},.7);rt(g,'ANTENNA',2.6,rx(1536),ry(637),{},.7);rt(g,'IN',2.8,rx(1534),ry(656),{},.7);P('ant',g,{zoom:8})}
  {const g=G0();coax(g,1537,816);rt(g,'ANTENNA',2.6,rx(1536),ry(758),{},.7);rt(g,'OUT',2.8,rx(1537),ry(776),{},.7);P('tvout',g,{zoom:8})}
  {const g=G0(),A=o=>(g.attach(o),o);for(const y of [698,758]){A(Q(rb(10.6,10,1.6,.8,D3,.2),rx(1797),ry(y),.4));A(Q(rb(6.4,6,.6,.6,nick,.1),rx(1797),ry(y),1.8));A(Q(rb(5,4.6,.3,.5,blk,.05),rx(1797),ry(y),2.2));A(Q(box(2.8,.9,.4,D3),rx(1797),ry(y),2.4))}frame(g,1632,1766,745,684,.65,.8);rt(g,'i.LINK IN/OUT',2.9,rx(1698),ry(696),{},.72);rt(g,'DV IN',2.9,rx(1672),ry(710),{},.72);rt(g,'S400',2.8,rx(1680),ry(733),{},.72);P('ilink',g,{zoom:8})}
  {const g=G0(),A=o=>(g.attach(o),o),x=rx(1782),y=ry(820),s=rrect(x,y,10,10.4,.6);s.holes.push(rrect(x,y,6.8,7,.4,PT()));A(Q(k.ext(s,1.6*U,D3,.15*U),0,0,.4));A(Q(box(6.8,7,.3,DK('#4a4d52',.4)),x,y,.6));frame(g,1628,1747,800,753,.65,.8);['DIGITAL OUT','OPTICAL','PCM/DOLBY DIGITAL'].forEach((t,i)=>rt(g,t,2.1,rx(1688),ry(762+i*14),{},.72));P('optical',g,{zoom:8})}
  {const g=G0();frame(g,1637,1727,853,815,.65,.8);rt(g,'D-THEATER',2.4,rx(1682),ry(828),{},.72);rt(g,'REGION 1',2.4,rx(1682),ry(843),{},.72);P('rear',g,{zoom:26})}
 }else{
  fan(436,984,283,588,1136,831,28.5);
  {const g=G0(),A=o=>(g.attach(o),o);fill(g,594,809,1095,831,plate,.47,2.4);fill(g,872,1590,1100,828,plate,.47,2.4);fill(g,1623,1868,1110,893,plate,.47,1);frame(g,616,786,1072,1050,.65,.6);rt(g,'OUT',3.2,rx(700),ry(1061),{},.7);frame(g,609,801,906,838,.65,1.2);frame(g,609,964,1052,913,.65,1.2);frame(g,978,1238,975,908,.65,1.2);frame(g,978,1238,1053,985,.65,1.2);frame(g,989,1223,1085,1063,.65,.6);rt(g,'IN',3.2,rx(1106),ry(1074),{},.7);frame(g,899,945,1085,1063,.65,.8);rt(g,'OUT',3,rx(922),ry(1074),{},.7);
   A(Q(k.ext(R(112,1875,1328,1152,1.4),.6*U,DK('#1d1f21',.75),.1*U),0,0,-3.9+.2));P('rear',g,{zoom:32})}
  {const g=G0();[[642,'Y',k.mat('#1f8a5b',{roughness:.45})],[700,'PB/CB',k.mat('#2b57b8',{roughness:.45})],[757,'PR/CR',red]].forEach(([x,t,m])=>{rca(g,x,876,m);rt(g,t,2,rx(x),ry(900),{},.7)});P('comp',g,{zoom:8})}
  {const g=G0();for(const y of [947,1005]){rca(g,642,y,red);rca(g,699,y,white);rca(g,757,y,yel);sv(g,921,y===947?944:1009)}rt(g,'R–AUDIO–L',2.3,rx(669),ry(977),{},.7);rt(g,'VIDEO',2.3,rx(760),ry(977),{},.7);rt(g,'S VIDEO',2.2,rx(921),ry(1046),{},.7);P('out',g,{zoom:10})}
  for(const [id,y,l,ly] of [['in1',942,'IN(L-1)',917],['in2',1006,'IN(L-2)',1035]]){const g=G0();rca(g,1005,y,red);rca(g,1067,y,white);rca(g,1129,y,yel);sv(g,1194,y+1);rt(g,l,2.4,rx(1070),ry(ly),{},.7);P(id,g,{zoom:8})}
  for(const [id,y,l,h] of [['cable',874,['CABLE BOX'],2.8],['jlip',941,['JLIP'],3.6],['rpause',1005,['REMOTE PAUSE/','AV COMPULINK'],2.6]]){const g=G0();jack(g,1429,y);l.forEach((t,i)=>rt(g,t,h,rx(id=='rpause'?1330:1350),ry(y+(l.length>1?(i-.5)*13:0)),{},.7));P(id,g,{zoom:8})}
  {const g=G0();coax(g,1537,925);frame(g,1484,1573,892,870,.65,.8);rt(g,'VHF/UHF',2.8,rx(1528),ry(881),{},.72);rt(g,'ANTENNA',2.4,rx(1470),ry(904),{},.7);rt(g,'IN',2.8,rx(1480),ry(926),{},.7);P('ant',g,{zoom:8})}
  {const g=G0();coax(g,1537,1048);rt(g,'TV',2.6,rx(1480),ry(1026),{},.7);rt(g,'OUT',2.8,rx(1480),ry(1048),{},.7);P('tvout',g,{zoom:8})}
  {const g=G0(),A=o=>(g.attach(o),o),x=rx(1785),y=ry(1046),s=rrect(x,y,10,11,.6);s.holes.push(rrect(x,y,7.4,8.4,.4,PT()));A(Q(k.ext(s,1.6*U,D3,.15*U),0,0,.4));A(Q(box(7.4,8.4,.3,DK('#4a4d52',.4)),x,y,.6));P('optical',g,{zoom:8})}
  const L=-2.9;
  {const g=G0(),A=o=>(g.attach(o),o),x=rx(316),y=ry(1246),s=rp([[x-27,y],[x-14,y+12.4,2],[x+14,y+12.4,2],[x+27,y],[x+14,y-12.4,2],[x-14,y-12.4,2]]);A(Q(k.ext(s,1.6*U,D3,.3*U),0,0,L));const q=rp([[x-13,y-9.6,1],[x-13,y+6],[x-9.6,y+9.6],[x+9.6,y+9.6],[x+13,y+6],[x+13,y-9.6,1]]);A(Q(k.ext(q,.2*U,blk,0),0,0,L+1.75));for(const [a,b] of [[0,3],[-9.6,-3.2],[9.2,-3.2]])A(Q(box(2.4,5,3,nick),x+a,y+b,L+1.9));for(const a of [-22.6,22.6])A(Q(screwN(2.4),x+a,y,L+1.6));rt(g,'AC120V',4,rx(313),ry(1177),{},L);P('acin',g,{zoom:9})}
  {const g=G0(),A=o=>(g.attach(o),o);A(Q(cyl(6,1,nick,6),rx(527),ry(1241),L));A(Q(cyl(4.4,6,blk,32),rx(527),ry(1241),L+.8));A(Q(box(5.6,.9,.2,D3),rx(527),ry(1241),L+6.8));rt(g,'1A',4,rx(527),ry(1177),{},L);P('fuse',g,{zoom:7})}
  {const g=G0(),A=o=>(g.attach(o),o);A(Q(cyl(4.6,1,nick,6),rx(698),ry(1241),L));A(Q(cyl(3.6,6,nick,28),rx(698),ry(1241),L+.8));rt(g,'G',4,rx(695),ry(1177),{},L);P('gnd',g,{zoom:7})}
  {const g=G0(),A=o=>(g.attach(o),o),x=rx(1567),y=ry(1241);A(Q(cyl(6,1.2,nick,6),x,y,L));A(Q(cyl(5.2,2,nick,40),x,y,L+1.2));A(Q(ring(4.75,3.9,8,nick),x,y,L+3));A(Q(cyl(3.95,3,white,32),x,y,L+3.4));A(Q(cyl(.55,3,gold,14),x,y,L+6.4));for(const s of [1,-1])A(Q(cyl(.75,1.2,nick,12),x+s*4.75,y,L+7.7));rt(g,'DVB-ASI',4,rx(1568),ry(1181),{},L);rt(g,'IN',4,rx(1568),ry(1202),{},L);P('asi',g,{zoom:7})}
  {const g=G0(),A=o=>(g.attach(o),o),x=rx(1707),y=ry(1242);A(Q(rb(2.6,6,.3,1.2,blk,.05),x,y,L));A(Q(rb(1.8,2.2,1.4,.7,white,.1),x,y-1.6,L+.2));rt(g,'SYNC',4,rx(1707),ry(1181),{},L);rt(g,'POL',4,rx(1707),ry(1202),{},L);rt(g,'–',3,rx(1722),ry(1233),{},L);rt(g,'+',3,rx(1722),ry(1249),{},L);P('sync',g,{zoom:6})}
 }
 k.views={front:[0,.12,30]};
 return root}
