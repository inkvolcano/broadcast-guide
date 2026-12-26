/* 3D model of the JVC SR-DVM700 and SR-DVM600. Scale: 1 unit = 20 mm.
   Measured from the front and rear drawings on pages 12 and 13 of the instructions (LPT1135-001A, LPT1138-001A), scaled to the size in the specifications (435 x 96 x 372 mm). Colours and labels from product photos of the SR-DVM600.
   x goes to the right as seen from the front, y up from the bottom of the feet, z back from the front. */
const U=1/20;
const LOOK={top:[.25,1,.5],feet:[.2,-1,.3]};
for(const i of 'ac fan comp serial digital vout hddout linein mainout remote rear'.split(' '))LOOK[i]=i=='rear'?[0,.15,-1]:/^(ac|fan)$/.test(i)?[.25,.2,-1]:[-.2,.2,-1];
function buildDVM(k,M){const V={};
 const T=k.T,PI=Math.PI,root=k.group(null,-217.5*U,-48*U,186*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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
 const ZR=368,G0=()=>{const g=new T.Group;root.add(g);return g},grp=()=>new T.Group,Q=(o,r,y,d=0)=>G(o,r-435,y,ZR-1+d),dk=st=>st.dk||{},on=st=>st.dk?st.dk.on:true,led=st=>dk(st).led||{hdd:1};
 const screwN=(r=3)=>{const g=grp();g.add(cyl(r,1.2,nick,28));for(const [w,h] of [[r*1.1,r*.26],[r*.26,r*1.1]])put(g,box(w,h,.15,k.mat('#3a3d3f')),0,0,1.22);g.rotation.z=.3;return g};
 const flat=(p,c,ox=0)=>{const o=new T.Mesh(new T.ShapeGeometry(pts(p.map(([x,y])=>[x+ox,y]))),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;return o},tri=(x,s,c)=>flat([[x-s,1.25],[x+s,0],[x-s,-1.25]],c);
 const icon=(id,c)=>{const g=grp(),r=(x,y,w,h)=>g.add(flat([[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]],c));if(id=='stop')r(0,0,2.7,2.7);if(id=='pause'){r(-.9,0,1,2.8);r(.9,0,1,2.8)}if(id=='play')g.add(tri(0,1.6,c));if(id=='rev'){g.add(tri(-1.3,-1.25,c));g.add(tri(1.3,-1.25,c))}if(id=='fwd'){g.add(tri(-1.3,1.25,c));g.add(tri(1.3,1.25,c))}if(id=='eject'){g.add(flat([[-1.3,.1],[1.3,.1],[0,1.5]],c));r(0,-.6,2.6,.6)}
  if(id=='rec'){const o=new T.Mesh(new T.CircleGeometry(1.35*U,28),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;g.add(o)}return g};
 const tx=(g,s,h,x,y,o={},z=4.32)=>g.attach(F(txt(s,h,{color:W,...o}),x,y,z));

 const fx=p=>(p-264)*.2953,fy=p=>(523-p)*.2953+3.55,rx=p=>(p-168)*.2694,ry=p=>(1292-p)*.2588+3.55;
 const face=DK('#1d2329',.65),faceL=DK('#262d35',.6),faceD=DK('#14181c',.7),caseM=DK('#1d2226',.88),blue=DK('#164f98',.45),redB=DK('#6e2228',.5),keyB=DK('#24292f',.5),keyG=DK('#434a52',.5);
 const fr=(a,b,c,d,r,S)=>rrect((fx(a)+fx(b))/2,(fy(c)+fy(d))/2,fx(b)-fx(a),fy(c)-fy(d),r,S);
 const T0=(g,s,h,px,py,o={},z=-1)=>g.attach(F(txt(s,h,{color:W,w:600,...o}),fx(px),fy(py),z));

 /* ---------- case and feet ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);A(prof([[14,3.6],[14,95.9,.6],[ZR-1,95.9,.8],[ZR-1,3.6]],.2,434.8,caseM));P('top',g,{zoom:28})}
 {const g=G0();for(const [x,r] of [[fx(459),22.4],[fx(1502),20.7]])for(const z of [22,318])g.attach(F(rb(2*r,3.6,26,1,DK('#121416',.9)),x,1.8,z));P('feet',g,{zoom:20})}
 /* ---------- front ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);const s=fr(264,1737,523,210,2);s.holes.push(fr(425,757,318,254,1,PT()));A(slab(s,1,16,face,.4));
  A(slab(fr(264,1737,235,212,1.2),.2,2,face,.3));
  const l=fr(285,1716,503,341,4);A(slab(l,-.4,2,faceL,.4));A(slab(fr(293,1708,384,350,1.5),-.75,0,faceL,.2));
  const u=rp([[fx(383),fy(340)],[fx(383),fy(241),1.5],[fx(1037),fy(241),1.5],[fx(1037),fy(340)]]);u.holes.push(fr(425,757,318,254,1,PT()));A(slab(u,.4,1.6,faceD,.2));
  A(slab(fr(305,618,455,415,2),-.6,0,faceL,.1));
  T0(g,'JVC',6.6,335,257,{w:800},.8);
  {const c=[[1312,1605]];A(slab(fr(1305,1607,455,418,1),-.9,0,faceD,.1));A(slab(fr(1553,1561,451,423,.6),-1.3,0,faceL,.1))}
  T0(g,'IN F-1',1.7,412,437,{},-.7);
  P('panel',g,{zoom:20})}
 {const g=G0(),o=txt('Professional',5,{color:W,w:800});g.attach(F(o,fx(1090),fy(289),.8));T0(g,'series',1.8,1132,303,{w:600},.8);
  T0(g,'SR-DVM'+M,3.1,350,490,{w:600},-.7);T0(g,'DV/HDD/DVD RECORDER',1.7,452,491,{w:500},-.7);T0(g,'Bit Rate Optimizer',2.6,640,490,{w:700},-.7);T0(g,'Motion Active Progressive Scan',2.6,1450,490,{w:700},-.7);P('series',g,{zoom:20})}
 /* DV cassette slot: sloped cheeks at both sides and the door */
 {const g=G0(),A=o=>(g.attach(o),o),x=[425,479,708,757].map(fx),y=[318,311,262,254].map(fy);
  const q=(p,m)=>{const o=loft(p,m);g.attach(o)};q([[[x[0],y[0],.6],[x[1],y[1],7]],[[x[0],y[3],.6],[x[1],y[2],7]]],keyG);q([[[x[2],y[1],7],[x[3],y[0],.6]],[[x[2],y[2],7],[x[3],y[3],.6]]],keyG);q([[[x[0],y[3],.6],[x[3],y[3],.6]],[[x[1],y[2],7],[x[2],y[2],7]]],faceD);q([[[x[1],y[1],7],[x[2],y[1],7]],[[x[0],y[0],.6],[x[3],y[0],.6]]],faceL);
  A(slab(fr(479,708,311,262,.6),6.4,12,blk,.1));A(slab(fr(483,704,307,266,.6),5.2,9,door,.3));for(const p of [487,700])A(F(box(1.2,11,.2,blk),fx(p),fy(286),5.15));T0(g,'DV',5,620,287,{w:800},5);T0(g,'PROFESSIONAL',1.7,564,290,{w:700},5);P('dvslot',g,{zoom:10})}
 {const g=G0();g.attach(slab(fr(796,1031,331,249,.8),-.1,1,glass,.2));T0(g,'HDD',5.6,914,284,{w:800},-.2);P('hddwin',g,{zoom:9})}
 {const g=G0(),A=o=>(g.attach(o),o);const s=fr(1172,1718,328,240,2);s.holes.push(fr(1177,1713,323,246,1,PT()));A(slab(s,.2,1.6,blk,.2));A(slab(fr(1179,1711,321,248,.8),.1,8,faceD,.3));A(F(box(154,.5,.3,face),fx(1445),fy(252),0));T0(g,'DVD',5,1445,280,{w:800},0);P('tray',g,{zoom:13})}
 const B=(id,px,py,w,h,m,ic,c,label,ly,o={})=>{const g=G0(),A=q=>(g.attach(q),q);A(F(rb(w+1.1,h+1.1,.9,1,blk,.1),fx(px),fy(py),(o.z??-.75)+.35));A(F(rb(w,h,2.4,.9,m,.3),fx(px),fy(py),(o.z??-.75)+.2));if(ic)A(F(icon(ic,c||W),fx(px),fy(py),(o.z??-.75)-2.25));[label].flat().filter(Boolean).forEach((t,i)=>T0(g,t,1.6,px,ly+i*12,{},(o.z??-.75)-.15));o.ex&&o.ex(g);P(id,g,{zoom:o.zoom||7,press:.5})};
 B('power',335,311,8.4,8.4,keyB,'','','STANDBY/ON',283,{z:1,ex:g=>{g.attach(F(txt('⏻/I',2.6,{color:W}),fx(335),fy(311),-1.25))}});
 const sm=[['display',335,'DISPLAY',keyG],['dveject',437,'EJECT',blue,'eject'],['dvdeject',1225,'EJECT',blue,'eject'],['deck',1327,'DV/HDD/DVD',keyG],['recmode',1411,'REC MODE',keyG],['replay',1496,'INSTANT REPLAY',keyG],['adub',1581,'AUDIO DUB.',redB],['insert',1665,'INSERT',redB]];
 for(const [id,x,l,m,ic] of sm)B(id,x,369,12.6,4.4,m,ic,W,l,355);
 for(const [id,x,x2,l] of [['ldv',814,848,'DV'],['lhdd',960,994,'HDD'],['ldvd',1105,1139,'DVD']]){const g=G0();[[x,0],[x2,1]].forEach(([p,r])=>{g.attach(F(ring(1.7,1.1,.4,blk),fx(p),fy(369),-.7));const q=lamp(2,2,st=>{const d=dk(st),o=r?d.rec==id.slice(1):(d.deck||'hdd')==id.slice(1)&&on(st);return o?(r?'#ff3c30':'#58e06a'):r?'#4a1512':'#16331b'}),c=grp();c.add(q);g.attach(F(ring(1.35,.95,.3,faceD),fx(p),fy(369),-.95));g.attach(F(c,fx(p),fy(369),-.9))});T0(g,l,1.6,x,356,{},-.95);T0(g,'REC',1.6,x2,356,{},-.95);const r=F(box(4.4,.25,.05,LINE),fx((x+x2)/2+2),fy(356),-.9);g.attach(r);P(id,g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o),x=fx(368),y=fy(437);A(F(ring(8,5.4,1.4,blk),x,y,-.4));A(F(cyl(5.5,.5,DK('#15171a',.6),40),x,y,-.4));A(F(ring(5.4,4.8,1.2,nick),x,y,-.5));for(const [a,b] of [[-1.7,1.9],[1.7,1.9],[-2.6,-.6],[2.6,-.6]])A(F(cyl(.55,.2,blk,12),x+a,y+b,-.9));A(F(box(3.2,1.3,.2,blk),x,y-2.8,-.95));T0(g,'S-VIDEO',1.7,368,396,{},-.7);T0(g,'▼',1.7,368,406,{},-.7);P('fsv',g,{zoom:7})}
 {const g=G0(),A=o=>(g.attach(o),o);A(slab(fr(432,586,463,411,7.6),-.7,0,blk,.2));[458,508,559].forEach(p=>{const x=fx(p),y=fy(437);A(F(ring(4,3.1,4.6,gold),x,y,-.7));A(F(cyl(3.1,3.8,blk,28),x,y,-.7));A(F(cyl(1.1,.1,DK('#000',.9),14),x,y,-4.5));});T0(g,'VIDEO',1.7,461,400,{},-.7);T0(g,'(MONO)L - AUDIO - R',1.7,531,400,{},-.7);P('fav',g,{zoom:8})}
 B('input',635,436,7.4,7.4,keyG,'','',['INPUT','SELECT'],400);B('output',673,436,7.4,7.4,keyG,'','',['OUTPUT','SELECT'],400);
 {const g=G0(),A=o=>(g.attach(o),o);A(slab(fr(728,1273,479,386,1),-1.3,0,blk,.3));A(slab(fr(797,1156,462,388,.6),-1.6,-1,glass,.1));const q=k.screen(338*.2953*U,57*.2953*U,1352,(c,w,h,st)=>drawVfd(c,w,h,dk(st).vfd||VFD0));A(F(q,fx(977),fy(418.5),-1.68));P('window',g,{zoom:12})}
 {const g=G0();g.attach(F(ring(6.4,5.5,.7,DK('#101215',.5)),fx(1224),fy(430),-1.3));g.attach(F(cyl(5.5,.4,DK('#1a0b10',.2),40),fx(1224),fy(430),-1.3));P('sensor',g,{zoom:6})}
 for(const [id,x,l,ic,c,m] of [['stop',1328,'STOP','stop','#6db0ff',blue],['rew',1379,'REW','rev'],['play',1430,'PLAY','play'],['ff',1481,'FF','fwd'],['pause',1532,'PAUSE','pause'],['rec',1582,'REC','rec','#ff5148']])B(id,x,437,8,8,m||keyB,ic,c&&!m?c:W,l,407,{z:-.9});
 {const g=G0(),A=o=>(g.attach(o),o),x=fx(1670),y=fy(436),s=rrect(x,y,10.6,8.2,.6);s.holes.push(rp([[x-3.4,y-2.4],[x-3.4,y+1.4],[x-2.2,y+2.4],[x+2.2,y+2.4],[x+3.4,y+1.4],[x+3.4,y-2.4]],PT()));A(slab(s,-1.1,0,blk,.15));A(slab(rrect(x,y,8,6,.4),-.55,0,DK('#2b2e33',.6),0));A(F(box(3.6,1,.5,blk),x,y+.4,-.75));T0(g,'DV IN/OUT',1.7,1670,412,{},-.7);P('dvio',g,{zoom:6})}

 /* ---------- rear ---------- */
 const rt=(g,s,h,x,y,o={},d=.1)=>g.attach(Q(txt(s,h,{color:W,w:600,...o}),x,y,d)),grn=k.mat('#1f8a5b',{roughness:.45}),blu=k.mat('#2b57b8',{roughness:.45}),yel=k.mat('#d8b22c',{roughness:.45}),org=k.mat('#d0742a',{roughness:.45}),greyP=DK('#4b5156',.75),bar=DK('#d9dcdc',.7),dkT={color:'#15181a'};
 const rca=(g,x,y,m,s=.9)=>{const A=o=>(g.attach(o),o);A(Q(cyl(4.9*s,1,nick,32),x,y,.3));A(Q(ring(4*s,3.3*s,6,nick),x,y,1.2));A(Q(cyl(3.3*s,5,m,28),x,y,1.2));A(Q(cyl(1.2,.1,blk),x,y,6.22))},
 sv=(g,x,y)=>{const A=o=>(g.attach(o),o);A(Q(cyl(6.2,1,blk,40),x,y,.2));A(Q(ring(5.6,4.8,1.6,nick),x,y,.6));A(Q(cyl(4.8,.4,DK('#1c1e21',.6),40),x,y,.9));for(const [a,b] of [[-1.7,1.8],[1.7,1.8],[-2.6,-.5],[2.6,-.5]])A(Q(cyl(.55,.1,DK('#000',.9),12),x+a,y+b,1.31));A(Q(box(3.2,1.3,.1,DK('#000',.9)),x,y-2.6,1.31))},
 bnc=(g,x,y)=>{const A=o=>(g.attach(o),o);A(Q(cyl(6,1.4,nick,6),x,y,.3));A(Q(cyl(5.4,2,nick,40),x,y,1.7));A(Q(ring(4.75,3.9,8,nick),x,y,3.6));A(Q(cyl(3.95,3,white,32),x,y,4));A(Q(cyl(.55,3,gold,14),x,y,7));for(const s of [1,-1])A(Q(cyl(.75,1.2,nick,12),x+s*4.75,y,8.3))},
 fill=(g,a,b,c,d,m,z,r=.6)=>g.attach(Q(k.ext(rrect((rx(a)+rx(b))/2,(ry(c)+ry(d))/2,rx(b)-rx(a),ry(c)-ry(d),r),.1*U,m,0),0,0,z)),
 frame=(g,a,b,c,d,z)=>{const x=(rx(a)+rx(b))/2,y=(ry(c)+ry(d))/2,w=rx(b)-rx(a),h=ry(c)-ry(d),s=rrect(x,y,w,h,1.5);s.holes.push(rrect(x,y,w-.7,h-.7,1.2,PT()));g.attach(Q(k.ext(s,.1*U,bar,0),0,0,z))};
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(box(434,92,.8,rearM),217.4,49.7,-.6));for(const [x,y] of [[rx(500),ry(952)],[rx(1484),ry(952)],[rx(188),ry(1255)],[rx(1760),ry(1255)],[rx(990),ry(1277)]])A(Q(screwN(2.4),x,y,.1));
  /* warning and type labels: the photo shows where they are, but their small text can't be read */
  fill(g,190,455,1128,1026,bar,.05);for(const [a,b] of [[196,318],[326,450]])fill(g,a,b,1066,1046,blk,.2,.3);rt(g,'CAUTION',2.6,rx(257),ry(1037),dkT,.3);rt(g,'AVIS',2.6,rx(388),ry(1037),dkT,.3);for(const p of [380,430])A(Q(flat([[-5.4,0],[5.4,0],[0,9.6]],'#15181a'),rx(p),ry(1124),.25));
  rt(g,'JVC',5,rx(270),ry(1147),{w:800});fill(g,248,418,1268,1160,bar,.05);fill(g,340,412,1254,1192,blk,.2,.3);
  fill(g,775,1000,1097,980,bar,.05);
  fill(g,1010,1150,1147,1145,bar,.05,.05);
  fill(g,1182,1676,1008,983,bar,.05,1);for(const [a,b] of [[1287,1358],[1364,1446],[1450,1549]])fill(g,a,b,1006,985,blk,.2,.6);rt(g,'HDD/DVD',2.7,rx(1233),ry(996),dkT,.3);rt(g,'OUTPUT',2.6,rx(1322),ry(996),{},.4);rt(g,'INPUT L-1',2.6,rx(1405),ry(996),{},.4);rt(g,'OUTPUT',2.6,rx(1499),ry(996),{},.4);rt(g,'DV/HDD/DVD',2.7,rx(1612),ry(996),dkT,.3);
  for(const [a,b] of [[1287,1358],[1364,1446],[1450,1549]]){fill(g,a,b,1150,1010,greyP,.05,1);frame(g,a,b>1500?1536:b,1280,1010,.2)}
  P('rear',g,{zoom:28})}
 {const g=G0(),A=o=>(g.attach(o),o),x=rx(347),y=ry(990);A(Q(rb(13,14,3,2.4,DK('#141518',.7)),x,y,.6));A(Q(rb(8.6,9,9,3,DK('#101113',.8)),x,y,3));const c=new T.CatmullRomCurve3([[0,0,9],[0,-.6,22],[-4,-8,34],[-14,-30,40],[-30,-y+3.4,44],[-60,-y+3.4,52]].map(p=>new T.Vector3(...p.map(v=>v*U)))),t=new T.Mesh(new T.TubeGeometry(c,50,3.1*U,14),DK('#0d0e10',.8));t.castShadow=true;const h=grp();h.add(t);A(Q(h,x,y,0));P('ac',g,{zoom:12})}
 {const g=G0(),A=o=>(g.attach(o),o),cx=rx(646),cy=ry(1087),s=rrect(cx,cy,65,58,3);s.holes.push(hole(cx,cy,28));A(Q(cyl(27.6,.3,blk,60),cx,cy,.2));A(Q(k.ext(s,2.4*U,greyP,.3*U),0,0,.3));
  const f=grp();f.add(cyl(10.5,2,DK('#1f6e63',.6),36));for(let i=0;i<7;i++){const b=k.box(15*U,9*U,.4*U,DK('#1f6e63',.6)),q=grp();b.position.set(18*U,0,0);b.rotation.x=.55;q.add(b);q.rotation.z=i*PI*2/7;f.add(q)}A(Q(f,cx,cy,.5));k.screens.push(st=>{if(on(st)&&st.dk)f.rotation.z+=.35});
  for(const r of [26.6,21.6,16.6])A(Q(ring(r,r-1.6,1,greyP),cx,cy,2.7));A(Q(cyl(10.4,1.2,greyP,40),cx,cy,2.7));for(let i=0;i<8;i++){const q=grp(),b=box(18.5,1.7,1,greyP);b.position.set(18.5*U,-4*U,0);q.add(b);q.rotation.z=i*PI/4+.2;A(Q(q,cx,cy,2.75))}for(const [a,b] of [[741,997],[550,1176]])A(Q(screwN(2.8),rx(a),ry(b),2.8));for(const [a,b] of [[522,1163],[769,1163],[646,975]])A(Q(screwN(2.4),rx(a),ry(b),.4));P('fan',g,{zoom:12})}
 {const g=G0();fill(g,909,1000,1280,1112,greyP,.05,1);frame(g,909,1000,1282,1080,.2);rt(g,'COMPONENT',2.2,rx(955),ry(1090));rt(g,'VIDEO OUT',2.2,rx(955),ry(1102));[['Y',1142,grn],['PB',1197,blu],['PR',1252,red]].forEach(([t,y,m])=>{rt(g,t,2.6,rx(931),ry(y),{},.3);rca(g,rx(971),ry(y),m)});P('comp',g,{zoom:9})}
 if(M=='700'){const g=G0(),A=o=>(g.attach(o),o),x0=rx(1130),y0=ry(1107),q=(a,b,h)=>rp([[x0-a,y0+h,1.4],[x0+a,y0+h,1.4],[x0+b,y0-h,1.4],[x0-b,y0-h,1.4]]);A(Q(k.ext(rrect(x0,ry(1098),32.6,18.6,1),.6*U,DK('#33363b',.5),.1*U),0,0,.05));const s=q(9.8,8.6,4.8);s.holes.push(rp([[x0-8.6,y0+3.8,1],[x0+8.6,y0+3.8,1],[x0+7.6,y0-3.8,1],[x0-7.6,y0-3.8,1]],PT()));A(Q(k.ext(s,4.6*U,nick,.1*U),0,0,.4));A(Q(k.ext(q(9,8,4.2),.8*U,blk,0),0,0,.6));for(let i=0;i<9;i++)A(Q(cyl(.45,2.6,nick,10),i<5?x0-5.5+i*2.75:x0-4.1+(i-5)*2.75,i<5?y0+1.5:y0-1.5,1.4));for(const p of [1084,1173]){A(Q(cyl(2.1,4.4,nick,6),rx(p),y0,.4));A(Q(cyl(.9,.1,blk,14),rx(p),y0,4.82))}rt(g,'SERIAL COM.',2.2,x0,ry(1077),{},.75);P('serial',g,{zoom:8})}
 {const g=G0(),A=o=>(g.attach(o),o);frame(g,1004,1152,1282,1144,.2);fill(g,1006,1150,1162,1146,bar,.1,.4);rt(g,'HDD/DVD',2.3,rx(1078),ry(1154),dkT,.3);rt(g,'DIGITAL AUDIO OUT',2.3,rx(1078),ry(1174));rt(g,'PCM/STREAM',2,rx(1078),ry(1193));rt(g,'COAXIAL',2,rx(1042),ry(1219));rt(g,'OPTICAL',2,rx(1114),ry(1219));rca(g,rx(1040),ry(1251),org);
  const x=rx(1113),y=ry(1251),s=rrect(x,y,9.6,10,.5);s.holes.push(rrect(x,y,6,6,.4,PT()));A(Q(k.ext(s,1.6*U,DK('#141519',.45),.15*U),0,0,.1));A(Q(box(6,6,.3,DK('#26282e',.4)),x,y,.5));P('digital',g,{zoom:8})}
 {const g=G0();frame(g,1160,1278,1282,1144,.2);fill(g,1162,1276,1162,1146,bar,.1,.4);fill(g,1164,1274,1278,1206,greyP,.05,1);rt(g,'DV/HDD/DVD',2.3,rx(1219),ry(1154),dkT,.3);rt(g,'OUTPUT',2.3,rx(1219),ry(1174));rt(g,'VIDEO',2.2,rx(1249),ry(1216),{},.3);bnc(g,rx(1249),ry(1249));P('vout',g,{zoom:7})}
 for(const [id,x,ys] of [['hddout',1321,[1063,1125,1179,1233]],['linein',1397,[1058,1127,1181,1236]],['mainout',1477,[1038,1127,1181,1236]]]){const g=G0();sv(g,rx(x),ry(ys[0]));rca(g,rx(x),ry(ys[1]),yel);rca(g,rx(x),ry(ys[2]),white);rca(g,rx(x),ry(ys[3]),red);const m=id=='mainout',lx=m?1512:id=='linein'?1428:1297;rt(g,'S-VIDEO',1.8,rx(m?1524:x),ry(m?1060:1023),{},.3);rt(g,'VIDEO',1.8,rx(x+(m?16:0)),ry(1100),{},.3);rt(g,'L',1.9,rx(lx),ry(ys[2]-(m?0:16)),{},.3);rt(g,'R',1.9,rx(lx),ry(ys[3]-(m?0:16)),{},.3);rt(g,'AUDIO',1.7,rx(m?1507:lx-1),ry(1208),{},.3);P(id,g,{zoom:8})}
 {const g=G0(),A=o=>(g.attach(o),o),x=rx(1560),y=ry(1233);A(Q(cyl(4.4,.6,DK('#202226',.5),32),x,y,.1));A(Q(ring(3.4,1.9,1.4,DK('#2a2c31',.5)),x,y,.5));A(Q(cyl(1.9,.1,blk,20),x,y,.8));rt(g,'– REMOTE IN',2.3,rx(1613),ry(1232));P('remote',g,{zoom:6})}
 k.views={front:[0,.12,30]};
 return root}
