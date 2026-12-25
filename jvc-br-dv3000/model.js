/* 3D model of the JVC BR-DV3000. Scale: 1 unit = 20 mm.
   Measured in millimetres from the front, rear and dimension drawings of JVC's instructions LLT0024-001F (174 x 68 x 260 mm). Colours from product photos.
   x goes to the right as seen from the front, y up from the bottom of the case, z back from the front. */
const U=1/20;
const LOOK={slot:[0,.35,1],sidescrew:[1,.2,.4],top:[.25,1,.5],feet:[.2,-1,.3],rear:[0,.15,-1]};
for(const i of 'linein lineout ycin ycout ain aout ieee dc clamp serial remote fan syssw'.split(' '))LOOK[i]=/remote|fan|clamp|syssw|dc|serial/.test(i)?[.2,.2,-1]:[-.2,.2,-1];
function buildDV3000(k){
 const T=k.T,PI=Math.PI,root=k.group(null,-87*U,-34*U,130*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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
 const lathe=(p,m,x,y)=>{const o=new T.Mesh(new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*U,z*U)),64),m);o.rotation.x=-PI/2;o.position.set(x*U,y*U,0);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 const rub=DK('#0e0f11',.85);rub.side=T.DoubleSide;const rib=DK('#101114',.6);
 const top=k.face(root,'top',0,0,0),place=(f,o,x,y,z)=>{f.add(o);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(x*U,y*U,-z*U));f.worldToLocal(w);o.position.copy(w);return o},onT=(o,x,y,z)=>place(top,o,x,y,z),bot=k.face(root,'bottom',0,0,0);
 const sx=(o,x,y,z,s=1)=>{const g=new T.Group;g.add(o);g.rotation.y=s*PI/2;g.position.set(x*U,y*U,-z*U);root.add(g);return g};


 /* closed solid through loops of points [x,y,z] */
 const solid=(rows,m)=>loft(rows.map(r=>[...r,r[0]]),m,true);
 const screw=(r,m)=>{const g=new T.Group;g.add(cyl(r,.7,m||DK('#1b1c1e',.45),22));for(const [w,h] of [[r*1.2,r*.24],[r*.24,r*1.2]])put(g,box(w,h,.1,blk),0,0,.72);return g},boss=(r=3.5,h=3.2)=>{const g=new T.Group;g.add(ring(r,1.5,h,rub));put(g,cyl(1.5,.3,dark),0,0,h-1.6);return g};


 const case_=DK('#101113',.6),pan=DK('#17191d',.55),pan2=DK('#121417',.62),btn=DK('#202329',.5),glass=k.mat('#08090b',{roughness:.2,metalness:0,envMapIntensity:.45}),slotM=DK('#08090a',.8),rearM=DK('#141619',.6),rim=DK('#2c2f34',.5),W='#eceff0',cyan='#48b9d8',white=k.mat('#e6e9ea',{roughness:.6}),nick=k.mat('#c2c5c4',{metalness:.8,roughness:.32}),brass=k.mat('#b9a06a',{metalness:.75,roughness:.35});
 const Q=(o,r,y,d=0)=>G(o,r-174,y,257.4+d),G0=()=>{const g=new T.Group;root.add(g);return g},on=st=>st.dk&&st.dk.pw,grp=()=>new T.Group;
 const pl=(p,z1,z2,m,b=.2)=>slab(rp(p),z1,z2,m,b);
 const screwN=(r=3.2,m=brass)=>{const g=grp();g.add(cyl(r,1.1,m,28));for(const [w,h] of [[r*1.1,r*.26],[r*.26,r*1.1]])put(g,box(w,h,.15,k.mat('#3a3d3f')),0,0,1.12);g.rotation.z=.2;return g};
 /* flat drawing in the plane of the front */
 const icon=(id,c)=>{const g=grp(),m=new T.MeshBasicMaterial({color:c,toneMapped:false}),f=(p)=>{const s=pts(p),o=new T.Mesh(new T.ShapeGeometry(s),m);o.userData.ink=1;g.add(o)},tri=(x,s,d)=>f(d=='h'?[[x-s,1.6],[x+s,0],[x-s,-1.6]]:[[x-1.8,-s*.8],[x+1.8,-s*.8],[x,s*.8]]);
  if(id=='rec'){const o=new T.Mesh(new T.CircleGeometry(1.75*U,28),m);o.userData.ink=1;g.add(o)}if(id=='play')tri(0,1.9,'h');if(id=='pause'){f([[-1.6,1.5],[-.4,1.5],[-.4,-1.5],[-1.6,-1.5]]);f([[.4,1.5],[1.6,1.5],[1.6,-1.5],[.4,-1.5]])}if(id=='stop')f([[-1.5,1.5],[1.5,1.5],[1.5,-1.5],[-1.5,-1.5]]);
  if(id=='rew'){tri(-1.55,-1.5,'h');tri(1.55,-1.5,'h')}if(id=='ff'){tri(-1.55,1.5,'h');tri(1.55,1.5,'h')}if(id=='eject'){f([[-1.7,-.1],[1.7,-.1],[0,1.9]]);f([[-1.6,-1.3],[1.6,-1.3],[1.6,-.7],[-1.6,-.7]])}if(id=='up')tri(0,1,'v');if(id=='down')tri(0,-1,'v');if(id=='left')tri(0,-1.7,'h');if(id=='right')tri(0,1.7,'h');return g};
 const led=(w,h,f)=>{const g=grp();put(g,rb(w,h,.4,.25,blk,.05),0,0,0);put(g,lamp(w-.45,h-.4,st=>st.dk?f(st.dk):'#1c1f1d'),0,0,.46);return g};
 const OFFG='#2b3130',GR='#a6e84a',RD='#ff3b35';

 /* ---------- case ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);A(plan([[0,19.4],[174,19.4],[174,257.3],[0,257.3]],.4,67.9,case_,.4));for(const s of [1,-1])A(sx(box(240,.35,.06,k.mat('#000000')),s>0?174:0,32.8,139.6,s));P('top',g,{zoom:14})}
 for(const s of [1,-1])for(const z of [54,234])for(const y of [48.6,18.2]){const g=G0(),q=grp();q.add(ring(7.6,4.8,.2,DK('#1c1e21',.5)));put(q,cyl(4.8,.08,blk),0,0,0);put(q,cyl(3,.4,metD),0,0,.05);put(q,cross(2.4),0,0,.25);g.attach(sx(q,s>0?174:0,y,z,s));if(s>0&&z==54&&y>40)P('sidescrew',g,{zoom:6});else k.part('sidescrew',g,{zoom:6})}
 {const g=G0();for(const x of [19.2,155])for(const z of [41,230]){const f=grp();f.add(k.cyl(8*U,4*U,blk,{top:7.8*U,seg:40}));put(f,cyl(7.1,.7,DK('#1d1e20',.9),36),0,0,4);root.updateMatrixWorld(true);g.attach(place(bot,f,x,.4,z))}P('feet',g,{zoom:11})}

 /* ---------- front ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);
  A(plan([[0,20],[0,0,6],[24.4,0,.4],[24.4,20]],41.4,67.7,pan,0));A(plan([[0,20],[0,0,6],[61.6,0,.5],[61.6,20]],.3,41.4,pan,0));
  A(plan([[174,20],[174,0,6],[149.6,0,.4],[149.6,20]],41.4,67.7,pan,0));A(plan([[174,20],[174,0,6],[112.4,0,.5],[112.4,20]],.3,41.4,pan,0));A(F(box(170,.5,18,pan2),87,.6,11));P('panel',g,{zoom:13})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(box(50.8,41,18,slotM),87,20.8,11.5));A(plan([[62.6,3,.1],[62.6,1.5,1],[111.4,1.5,1],[111.4,3,.1]],.8,41,DK('#26282c',.4),.2));A(F(rb(47,38.6,.3,.6,glass,.1),87,20.9,1.4));
  A(F(txt('JVC',5.6,{w:800,color:W}),88,36.2,1.05));A(F(txt('BR-DV3000',2,{color:'#c4c9cd'}),87,7.4,1.05));
  A(F(k.frame(43.6*U,13.4*U,.06*U,.3*U,1.2*U,k.mat('#a9aeb2')),87.2,19,1.05));for(const [t,y] of [['CH-1/3',22.5],['CH-2/4',16]])A(F(txt(t,2,{color:W}),70.9,y,1.05));
  A(F(k.ext(rp([[-10.6,-.1],[-10.6,.1],[10.6,1],[10.6,-1]]),.05*U,k.mat('#c4c9cd'),0),88.4,19.3,1.05));for(const x of [82,85.3,88.6,91.6,94,96.3])A(F(box(.25,2.2,.02,glass),x,19.3,.98));P('window',g,{zoom:8})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(k.frame(8.4*U,6.2*U,.1*U,.25*U,.9*U,k.mat('#2b2d31')),103,19.2,1.05));A(F(rb(7.8,5.6,.08,.8,k.mat('#140b0d',{roughness:.12}),0),103,19.2,1.08));P('sensor',g,{zoom:4.5})}
 {const g=G0(),A=o=>(g.attach(o),o);for(const [x,t,f] of [[69.2,'',d=>!d.cas||d.cas==2&&!d.bl?OFFG:GR],[77.7,'DVCAM',d=>d.lamp&&d.lamp.cam?GR:OFFG],[86.1,'NTSC',d=>d.lamp&&d.lamp.ntsc?GR:OFFG],[94.6,'PAL',d=>d.lamp&&d.lamp.pal?GR:OFFG],[103.1,'REC INH.',d=>d.lamp&&d.lamp.inh?RD:OFFG]]){A(F(led(3.7,1.7,f),x,28.4,1.1));if(t)A(F(txt(t,1.75,{color:W}),x,30.9,1.05))}
  const t=grp();put(t,rb(5.2,2.7,.08,.3,white,0),0,0,0);for(const x of [-1.2,1.2])put(t,ring(.85,.4,.1,k.mat('#101113')),x,0,.03);A(F(t,69.2,31.5,1.08));P('lamps',g,{zoom:6})}
 {const g=G0();for(let j=0;j<2;j++)for(let i=0;i<3;i++)g.attach(F(led(3.7,1.6,d=>d.pw&&d.lev&&d.lev[j]>i?GR:OFFG),[79.7,86.1,92.6][i],j?16:22.5,1.1));P('level',g,{zoom:5.5})}
 /* cassette slot */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(box(125.4,21,.5,slotM),87,51.5,19.2));for(const x of [24.3,149.4])A(sx(box(19,26,.3,pan2),x,54.5,10,1));
  A(F(box(125,1,17,pan2),87,41.6,11));for(const [a,b,c] of [[24.6,34,55],[149.4,140,119]])A(F(k.ext(rp(a<b?[[a,41.4],[a,44.4],[29,43.8],[c-16,41.4]]:[[a,41.4],[c+16,41.4],[145,43.8],[a,44.4]]),10*U,pan2,0),0,0,14));
  A(solid([[[55.6,41.2,1.4],[118.4,41.2,1.4],[118.4,41.2,14],[55.6,41.2,14]],[[56.6,43.9,4],[117.4,43.9,4],[117.4,43.9,14],[56.6,43.9,14]]],DK('#33363a',.4)));
  /* edge above the slot, hollow in the middle */
  A(plan([[24.2,9.3],[58,9.3,8],[70,15.8,10],[87,17.2,30],[104,15.8,10],[116,9.3,8],[149.8,9.3],[149.8,21],[24.2,21]],65.1,67.8,pan,.3));for(const [a,b] of [[24.2,59.6],[114.4,149.8]])A(F(box(b-a,4,11,pan),(a+b)/2,63.4,15));
  /* flap with its grip */
  A(pl([[24.9,44.9],[24.9,59.6],[31,59.6,3],[39,62.8,4],[54.2,62.8,1],[55.8,59.6,.6],[118.2,59.6,.6],[119.8,62.8,1],[135,62.8,4],[143,59.6,3],[149.1,59.6],[149.1,44.9],[140.4,44.9],[140.4,51],[119.8,51],[119.8,44.9],[55.4,44.9],[55.4,51],[34.8,51],[34.8,44.9]],10.6,12,k.mat('#17181b',{roughness:.35}),.2));
  A(pl([[57,61.2],[117,61.2],[109.4,59.5],[102.4,52],[71.6,52],[64.6,59.5]],4,11,pan2,.3));A(F(rb(29.4,6,.3,.3,k.mat('#54575b',{roughness:.5,metalness:.3}),.05),87.2,55.3,3.9));
  for(const x of [31.1,59.7,114.4,143])A(F(rb(1.6,13.6,.5,.2,DK('#33363b',.4),.05),x,52.6,10.5));P('slot',g,{zoom:10})}
 {const g=G0(),A=o=>(g.attach(o),o);for(const s of [1,-1]){const X=x=>s>0?x:174-x;A(F(rb(13.6,8,11,.6,k.mat('#0e0f11',{roughness:.4}),.3),X(47),46.2,14));A(F(rb(4.8,2.6,5,.4,k.mat('#0e0f11',{roughness:.4}),.2),X(37.7),48.7,12))}P('guides',g,{zoom:8})}
 /* buttons */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(10.2,10.2,.35,1,blk,.05),13.2,49.8,.05));A(F(rb(7.8,7.8,1.6,.7,btn,.3),13.2,49.8,0));const r=new T.Mesh(new T.RingGeometry(1.25*U,1.55*U,32,1,PI*.68,PI*1.64),new T.MeshBasicMaterial({color:W,toneMapped:false}));r.userData.ink=1;A(F(r,13.2,49.6,-1.65));A(F(box(.3,1.8,.02,k.mat(W)),13.2,50.7,-1.64));A(F(txt('OPERATE',2.1,{color:W}),13.1,60,-.05));P('operate',g,{zoom:5,press:.7*U})}
 {const g=G0();g.attach(F(led(3.1,1.4,d=>d.pw==null?OFFG:d.pw?GR:RD),13.2,57.3));P('opled',g,{zoom:4})}
 const boxed=(t,ic,x,y,w)=>{const o=grp();put(o,k.frame(w*U,2.3*U,.05*U,.22*U,.4*U,white),0,0,0);if(t)put(o,txt(t,1.75,{color:W}),0,0,.03);if(ic){const i=icon(ic,W);i.scale.setScalar(.72);put(o,i,0,0,.03)}return F(o,x,y,-.03)};
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(10.2,10.2,.35,1,blk,.05),161,49.8,.05));A(F(rb(7.8,7.8,1.6,.7,btn,.3),161,49.8,0));A(F(icon('eject',cyan),161,49.6,-1.75));A(F(txt('EJECT',2.1,{color:W}),161,57.6,-.05));A(boxed('MENU','',161,43,7.8));P('eject',g,{zoom:5.5,press:.7*U})}
 for(const [id,x,y,t,c,l,b] of [['adub',45.2,27.5,'A.DUB','#e2323b',RD],['rec',129,27.5,'REC','#e2323b',RD],['play',145.2,27.5,'PLAY',W,GR,'up'],['pause',161,27.5,'PAUSE',W,GR,'SET'],['rew',129,10,'REW',W,GR,'left'],['stop',145.2,10,'STOP',cyan,0,'down'],['ff',161,10,'FF',W,GR,'right']]){const g=G0(),A=o=>(g.attach(o),o);A(F(rb(8.3,8.3,.3,.8,blk,.05),x,y,-.05));A(F(rb(7.4,7.4,1.7,.6,btn,.3),x,y,0));
  if(id=='adub'){const o=grp(),m=new T.MeshBasicMaterial({color:c,toneMapped:false});for(const a of [.16,PI+.16]){const q=new T.Mesh(new T.CircleGeometry(1.5*U,24,a,PI-.32),m);q.userData.ink=1;o.add(q)}A(F(o,x,y,-1.76))}else A(F(icon(id,c),x,y,-1.76));
  A(F(txt(t,2.1,{color:W}),x,y+(y>20?8.7:8.7),-.05));if(l)A(F(led(3.1,1.4,d=>d.pw&&d.led&&d.led[id]?l:OFFG),x,y+6));if(b)A(b=='SET'?boxed('SET','',x,y-5.8,5.4):boxed('',b,x,y-5.8,3));P(id,g,{zoom:5,press:.9*U})}
 {const g=G0();for(const x of [37.2,53.2,121,137])g.attach(F(rb(2.5,8,3,.7,pan,.5),x,27.5,0));P('ribs',g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(txt('DV',3.2,{w:800,color:W}),9.7,35,-.05));A(F(txt('Mini',1.3,{color:W}),15.8,36.2,-.05));A(F(txt('DV',3.2,{w:800,color:W}),21.3,35,-.05));A(F(txt('PROFESSIONAL',1.6,{color:W,style:'italic'}),14.6,24.9,-.05));A(F(txt('DV',4,{w:800,color:W}),27.4,26,-.05));P('marks',g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(ring(2.8,1.8,.6,k.mat('#17181a',{roughness:.35})),11.2,12,0));A(F(cyl(1.8,.05,k.mat('#000000')),11.2,12,-.02));A(F(txt('MIC',2.1,{color:W}),11.2,18.7,-.05));P('mic',g,{zoom:4})}
 const sw=(id,x,labs,title,key_)=>{const g=G0(),A=o=>(g.attach(o),o);A(F(rb(9.3,4.2,.2,.4,blk,.05),x,12,0));const nub=grp();nub.add(rb(4,3.3,1.5,.3,k.mat('#2b2d31'),.2));for(let i=-2;i<3;i++)put(nub,box(.18,2.9,.12,key),i*.7,0,1.55);A(F(nub,x,12,0));const base=nub.position.x;k.screens.push(st=>{const i=st.dk&&st.dk.sw?st.dk.sw[key_]:1;nub.position.x=base+(i-1)*2.4*U});labs.forEach(([t,xx,yy])=>A(F(txt(t,1.7,{color:W}),xx,yy,-.05)));A(F(txt(title,2,{color:W}),x+(id=='remoteSel'?.2:-.2),18.7,-.05));P(id,g,{zoom:5})};
 sw('remoteSel',27.1,[['9PIN',22.4,8.5],['SERIAL',27.1,15.6],['WIRELESS',32.2,8.5]],'REMOTE SEL.','r');
 sw('inputSel',47.1,[['DV',43.6,8.5],['LINE',47,15.6],['Y/C',50.4,8.5]],'INPUT SEL.','n');

 /* ---------- rear ---------- */
 const rt=(s,h,x,y,o={})=>Q(txt(s,h,{color:W,...o}),x,y,.06),ln=(w,h,x,y)=>Q(box(w,h,.06,white),x,y,.03);
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(168,62,1,.3,rearM,.05),87,32.4,-1));
  /* sloping rim around the panel */
  const L=(a,b,c,d,m)=>A(solid([[[...a,257.2],[...b,257.2],[...b,260.2],[...a,260.2]],[[...d,257.2],[...c,257.2],[...c,257.6],[...d,257.6]]],m));
  L([0,0],[174,0],[170,3],[4,3],rim);L([174,68],[0,68],[4,63],[170,63],rim);L([0,68],[0,0],[4,3],[4,63],rim);L([174,0],[174,68],[170,63],[170,3],rim);
  const fr=(a,b,c,d,t=.3)=>A(Q(k.frame((b-a)*U,(d-c)*U,.06*U,t*U,.8*U,white),(a+b)/2,(c+d)/2,0));fr(15.2,42.2,4,38.6);fr(43,76,4,38.6);fr(75.8,79.6,4.9,37);A(ln(26.4,.3,28.7,20.8));A(ln(20,.3,53.4,20.8));A(ln(7,.3,72.4,20.8));A(ln(3.6,.3,77.7,20.8));
  for(const [t,h,x,y,r] of [['DV IN/OUT',2.4,16.6,45.2],['AUDIO',2.3,27.7,36.9],['VIDEO',2.3,58.5,36.9],['CH 1/3',1.9,19.6,34.2],['CH 2/4',1.9,37,34.2],['LINE',2.1,49.6,35.1],['Y/C',2,72.5,35.2],['IN',2.1,77.7,28.8,1],['OUT',2.1,77.7,13.2,1],['REMOTE',2.1,105.9,22.1],['9PIN',2.1,95.2,5],['SERIAL',2.1,120.9,5],['NTSC/PAL',2.1,137.6,16.6],['NTSC',2.1,132.8,5],['PAL',2.1,143,5],['DC12V',2.1,151,20.3]]){const o=rt(t,h,x,y);if(r)o.rotateZ(PI/2);A(o)}
  A(ln(4.5,.25,97.6,21.9));A(ln(.25,2.8,95.4,20.6));A(ln(8.7,.25,116.6,21.9));A(ln(.25,9,120.9,17.5));A(ln(5.6,.3,158.8,20.9));for(const x of [156.8,158.8,160.8])A(ln(1.3,.3,x,19.6));
  A(ln(4,.25,134.2,8.8));A(ln(.25,2,132.3,7.9));A(ln(4,.25,140.7,8.8));A(ln(.25,2,142.6,7.9));A(ln(.25,1.5,136.1,9.5));A(ln(.25,1.5,138.8,9.5));
  A(Q(ring(1.7,1.2,.08,white),154,24.1,.02));A(Q(cyl(.55,.08,white,16),154,24.1,.02));for(const x of [149.3,158.7]){const o=k.frame(2.6*U,2.6*U,.06*U,.25*U,.05*U,white);o.rotation.z=PI/4;A(Q(o,x,24.1,0));A(ln(1.2,.25,x,24.1));if(x>150)A(ln(.25,1.2,x,24.1));A(ln(1.4,.25,x<150?151.7:156.3,24.1))}
  for(const x of [9,165.5]){A(Q(k.ext(rp([[-.8,2],[.8,2],[.8,0],[1.6,0],[0,-2],[-1.6,0],[-.8,0]]),.06*U,white,0),x,59.4,.02));A(Q(screwN(3),x,53.3))}
  for(const [x,y] of [[28.7,20.8],[56.7,20.8]])A(Q(screwN(3.1),x,y));for(const [x,y] of [[19.2,41.4],[9,16.3],[165.5,16.3]])A(Q(cyl(1.55,.08,k.mat('#c9cdd0'),24),x,y,.02));A(Q(rb(3.5,2.9,.08,1.2,k.mat('#c9cdd0'),0),40.2,41.4,.02));
  for(const x of [10.1,164.6])for(const y of [8.4,4.6])A(Q(rb(7,2,.12,.1,k.mat('#000000'),0),x,y));P('rear',g,{zoom:13})}
 const rca=(id,l)=>{const g=G0();for(const [x,y] of l){const o=grp();o.add(cyl(5.2,.8,nick));put(o,cyl(4.1,7.3,met),0,0,0);put(o,cyl(3.3,.3,blk),0,0,7.2);put(o,ring(1.8,1,.4,white),0,0,7.3);put(o,cyl(1,.2,k.mat('#000000'),16),0,0,7.45);g.attach(Q(o,x,y))}P(id,g,{zoom:5})};rca('ain',[[21.6,27.8],[35.7,27.8]]);rca('aout',[[21.6,13.8],[35.7,13.8]]);rca('linein',[[49.7,27.8]]);rca('lineout',[[49.7,13.8]]);
 const din=(id,x,y)=>{const g=G0(),o=grp();o.add(ring(6.6,5.2,2,k.mat('#0f1012',{roughness:.45})));put(o,cyl(5.3,.6,blk),0,0,0);put(o,ring(5.2,4.7,1.6,met),0,0,0);put(o,cyl(4.6,1,k.mat('#1f2023')),0,0,0);for(const [a,b] of [[-2.8,1.9],[2.8,1.9],[-3.3,-1.1],[3.3,-1.1]])put(o,box(1.2,1.2,.1,k.mat('#000000')),a,b,1.05);put(o,box(3,1.4,.1,k.mat('#000000')),0,-3.4,1.05);g.attach(Q(o,x,y));P(id,g,{zoom:5})};din('ycin',67.7,27.8);din('ycout',67.7,13.8);
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(7,5,.6,.6,met,.1),29.6,44.4));A(Q(rb(5.9,3.9,.1,.4,k.mat('#000000'),0),29.6,44.4,.62));A(Q(rb(4.2,1.1,.2,.2,k.mat('#26272a'),0),29.6,44.2,.65));P('ieee',g,{zoom:4})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(rp([[-9.6,3.2,2.4],[-7.6,5.5,2],[7.6,5.5,2],[9.6,3.2,2.4],[7.8,-4.4,1.8],[5.5,-5.6,1.5],[-5.5,-5.6,1.5],[-7.8,-4.4,1.8]]),.8*U,nick,.1*U),95.3,13.5));A(Q(k.ext(rp([[-8.1,3.4,1.4],[8.1,3.4,1.4],[6.9,-4.2,1.4],[-6.9,-4.2,1.4]]),4.8*U,met,.2*U),95.3,14));A(Q(k.ext(rp([[-7.3,2.8,1.1],[7.3,2.8,1.1],[6.2,-3.6,1.1],[-6.2,-3.6,1.1]]),.1*U,k.mat('#9a9c98'),0),95.3,14,4.82));for(let i=0;i<9;i++){const t=i<5;A(Q(cyl(.55,.06,k.mat('#101214'),12),95.3+(t?i*2.74-5.5:(i-5)*2.74-4.1),t?15:12.2,4.92))}for(const x of [82.8,107.9]){A(Q(k.cyl(2.9*U,1.2*U,nick,{seg:6}),x,13.5));A(Q(ring(1.8,1,4.2,met),x,13.5,.6));A(Q(cyl(1.1,.1,blk,18),x,13.5,.8))}P('remote',g,{zoom:5.5})}
 {const g=G0(),o=grp();o.add(ring(3.1,1.9,1.2,k.mat('#0f1012',{roughness:.35})));put(o,ring(2,1.7,1.3,met),0,0,0);put(o,cyl(1.9,.1,k.mat('#000000')),0,0,0);g.attach(Q(o,120.9,9.8));P('serial',g,{zoom:4})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(7.1,4,.2,.2,k.mat('#000000'),0),137.5,12.3));const nub=grp();nub.add(rb(2.4,3.1,1.4,.2,k.mat('#33363b'),.15));for(const x of [-.6,0,.6])put(nub,box(.16,2.7,.1,key),x,0,1.42);A(Q(nub,137.5,12.3));const b=nub.position.x;k.screens.push(st=>{const p=st.dk&&st.dk.sw&&st.dk.sw.s;nub.position.x=b-(p?1:-1)*1.6*U});P('syssw',g,{zoom:4.5})}
 {const g=G0(),o=grp();o.add(ring(4.6,3.2,1.4,k.mat('#0c0d0f',{roughness:.4})));put(o,cyl(3.3,.2,k.mat('#000000')),0,0,0);put(o,ring(1.7,1.1,.9,k.mat('#26272a')),0,0,0);put(o,cyl(.7,1.3,met,16),0,0,0);g.attach(Q(o,154,13.8));P('dc',g,{zoom:4.5})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(rp([[-8.2,-4.5,.3],[-8.2,4.5,.3],[7.3,4.5,.8],[9,1.8,2],[9,-1.8,2],[7.3,-4.5,.8]]),.8*U,nick,.1*U),158.2,41.6));A(Q(screwN(3.1),162,41.6,.8));P('clamp',g,{zoom:5})}
 {const g=G0(),A=o=>(g.attach(o),o),arcs=[[[142.6,54.2],[140.2,55.3],[136.5,54.8],[133.5,53.4],[130.6,51],[128.8,47.4],[127.9,43.6],[131.6,41.2],[132.5,43.6],[133.4,46.4],[135.6,49.2],[138.6,51],[142.6,53]],[[142.5,51.6],[143,50],[145.6,48.4],[147.2,46],[147.5,43],[147.5,35.8],[148.6,35.2],[150.6,37.2],[151.9,41],[151.6,46.6],[150,50.4],[146.6,53.5]],[[128.7,39.2],[129.8,40.4],[134.8,37.2],[137.4,36],[140,35.7],[142.6,36.1],[143.5,35.4],[143.5,32],[140,31.2],[136.4,31.8],[132.8,34],[130.2,36.8]]];for(const L of arcs)A(Q(k.ext(pts(L),.1*U,k.mat('#000000'),0),0,0,0));for(const [x,y] of [[130,53.3],[150,33.2]])A(Q(screwN(2.8),x,y));P('fan',g,{zoom:6})}
}
