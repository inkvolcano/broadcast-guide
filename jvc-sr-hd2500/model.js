/* 3D model of the JVC SR-HD disc recorders. Scale: 1 unit = 20 mm.
   Measured in millimetres from the front and rear drawings of the instructions (B5A-3019-00, printed pages 16 and 17) and from the dimension drawing in JVC's brochure (435 x 70 x 351 mm). The rear of the SR-HD2500 is measured from its own instructions (LST1302-001C, page 14). Colours and the small labels from the photos in the brochures of both models.
   x goes to the right as seen from the front, y up from the bottom of the feet, z back from the front of the display window. */
const U=1/20;
const LOOK={top:[.25,1,.5],feet:[.2,-1,.3]};
for(const i of 'ac fan lan sdiin sdithru sdiout hdmiin hdmiout aout ain svout svin vout vin comp serial remote rear pdm optical service'.split(' '))LOOK[i]=i=='rear'?[0,.15,-1]:/^(ac|fan|lan|service)$/.test(i)?[.25,.2,-1]:[-.2,.2,-1];
function buildSRHD(k,V){
 const T=k.T,PI=Math.PI,root=k.group(null,-217.5*U,-35*U,175*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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
 const ZR=339.3,G0=()=>{const g=new T.Group;root.add(g);return g},grp=()=>new T.Group,Q=(o,r,y,d=0)=>G(o,r-435,y,ZR-1+d),dk=st=>st.dk||{},on=st=>st.dk?st.dk.on:true,led=st=>dk(st).led||{hdd:1};
 const screwN=(r=3)=>{const g=grp();g.add(cyl(r,1.2,nick,28));for(const [w,h] of [[r*1.1,r*.26],[r*.26,r*1.1]])put(g,box(w,h,.15,k.mat('#3a3d3f')),0,0,1.22);g.rotation.z=.3;return g};
 const flat=(p,c,ox=0)=>{const o=new T.Mesh(new T.ShapeGeometry(pts(p.map(([x,y])=>[x+ox,y]))),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;return o},tri=(x,s,c)=>flat([[x-s,1.25],[x+s,0],[x-s,-1.25]],c);
 const icon=(id,c)=>{const g=grp(),r=(x,y,w,h)=>g.add(flat([[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]],c));if(id=='stop')r(0,0,2.7,2.7);if(id=='pause'){r(-.9,0,1,2.8);r(.9,0,1,2.8)}if(id=='play')g.add(tri(0,1.6,c));if(id=='rev'){g.add(tri(-1.3,-1.25,c));g.add(tri(1.3,-1.25,c))}if(id=='fwd'){g.add(tri(-1.3,1.25,c));g.add(tri(1.3,1.25,c))}if(id=='eject'){g.add(flat([[-1.3,.1],[1.3,.1],[0,1.5]],c));r(0,-.6,2.6,.6)}
  if(id=='rec'){const o=new T.Mesh(new T.CircleGeometry(1.35*U,28),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;g.add(o)}return g};
 const tx=(g,s,h,x,y,o={},z=4.32)=>g.attach(F(txt(s,h,{color:W,...o}),x,y,z));

 /* ---------- case ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);A(prof([[34.5,3.5],[34.5,70,.8],[ZR-1,70,.6],[ZR-1,3.5]],.4,434.6,case_));
  for(const [a,b,c] of [[0,71.4,62.3],[71.4,129,67],[129,435,62.3]])A(Q(box(b-a,70-c,1,case_),(a+b)/2,(70+c)/2,1));for(const x of [7.5,427.5])A(Q(box(15,59,1,case_),x,33,1));A(F(box(424,1.8,300,panD),217.5,2.6,186));P('top',g,{zoom:26})}
 {const g=G0();for(const x of [67.45,367.65])for(const z of [62,295]){const f=grp();f.add(k.cyl(7.6*U,1.9*U,DK('#17181b',.9),{top:7.2*U,seg:44}));root.updateMatrixWorld(true);g.attach(place(bot,f,x,1.9,z))}P('feet',g,{zoom:20})}

 /* ---------- front moulding ---------- */
 const up=[[34.4,38],[34.4,69.9],[7,69.9,1.4],[4.4,67.7,1]],low=[[4.4,38.3],[7,31.7],[7,8.7,.6],[9,3.7,1],[34.4,3.7]];
 {const g=G0(),A=o=>(g.attach(o),o),full=(a,b)=>A(prof([...up,...low],a-.06,b+.06,pan));
  full(.9,32.2);full(193,212.4);full(329.9,434.1);for(const a of [0,434.1])A(prof([[34.4,69.5],[8,69.5,1.4],[5.4,67.4,1],[5.4,38.3],[8,31.7],[8,8.7,.6],[10,4.1,1],[34.4,4.1]],a,a+.9,pan));
  A(prof([[34.4,63.4],[34.4,69.9],[7,69.9,1.4],[4.4,67.7,1],[4.4,63.4]],32.2,193,pan));A(prof([[34.4,35.4],[5.55,35.4],[7,31.7],[7,8.7,.6],[9,3.7,1],[34.4,3.7]],32.2,193,pan));A(prof([[34.4,3.7],[34.4,69.9],[12,69.9],[9,3.7]],212.4,329.9,panD));
  A(prof([[33,3.7],[9.2,3.7],[7.2,8],[33,8]],212.4,329.9,pan));
  tx(g,'JVC',5.9,19.9,59.2,{w:800});P('panel',g,{zoom:20})}
 {const g=G0();tx(g,V.series,2,63.5,17.3,{w:500},6.9);const o=txt('Professional',4,{color:W,w:800});o.scale.x*=.95;g.attach(F(o,176,17,6.9));tx(g,'series',1.6,188.5,14.2,{w:600},6.9);P('series',g,{zoom:12})}
 /* power */
 const sq=(id,x,y,s,ic,c,z,frame,h=2.2,ex)=>{const g=G0(),A=o=>(g.attach(o),o);if(frame)A(F(rb(frame[0],frame[1],1.2,1.4,panD,.2),x,frame[2]??y,z+1.1));A(F(rb(s+.9,s+.9,h+.4,1.5,blk,.1),x,y,z+h-.4));A(F(rb(s,s,h+.6,1.2,btn,.35),x,y,z+h-.6-.4));if(ic)A(F(icon(ic,c),x,y,z-1.66));ex&&ex(g);P(id,g,{zoom:7,press:.7})};
 sq('power',21.5,42.2,8.2,'','',4.6,[14,11],2.2,g=>{const c=new T.Mesh(new T.RingGeometry(.95*U,1.25*U,28,1,PI/2+.5,PI*2-1),new T.MeshBasicMaterial({color:W,toneMapped:false}));c.userData.ink=1;g.attach(F(c,19.9,42.1,2.94));for(const q of [[[-.14,1.7],[.14,1.7],[.14,.3],[-.14,.3]].map(([a,b])=>[a-1.6,b-.1]),[[.1,-1.5],[.4,-1.5],[1.1,1.4],[.8,1.4]],[[2,-1.3],[2.35,-1.3],[2.35,1.3],[2,1.3]]])g.attach(F(flat(q,W),21.5,42.1,2.94));tx(g,'STANDBY/ON',1.55,21.5,50.6,{w:600})});
 /* disc tray */
 {const g=G0(),A=o=>(g.attach(o),o);const s=rrect(112.6,49.45,160.8,28.1,1.6);s.holes.push(rrect(112.85,48.9,157.7,26,1,PT()));A(slab(s,4.1,14,panD,.2));A(slab(rrect(112.85,48.9,156.7,25,.8),5.6,16,door,.3));A(F(box(156.2,2.6,.3,DK('#1b1d26',.55)),112.85,59.9,5.5));A(F(box(156.2,.35,.2,blk),112.85,58.4,5.5));
  tx(g,'Blu-ray Disc',3,112.7,47.5,{w:700,color:'#c9ccd2'},5.45);P('tray',g,{zoom:13})}
 sq('eject',202.9,47.8,8.2,'eject',BL,4.6,[14,10.8],2.2,g=>{tx(g,'OPEN/',1.45,202.9,58.7,{w:600});tx(g,'CLOSE',1.45,202.9,56.6,{w:600})});
 /* display window */
 {const g=G0(),A=o=>(g.attach(o),o);A(slab(rrect(271.1,50.35,114.2,35.7,.5),0,11,glass,.3));A(F(k.screen(85*U,20.5*U,1020,(c,w,h,st)=>drawVfd(c,w,h,st.dk?st.dk.lcd:{t:'HD-SDI',rem:1,hdmi:1})),265.5,48.2,-.06));P('display',g,{zoom:9})}
 {const g=G0();const o=F(cyl(7.4,.12,k.mat('#070506',{roughness:.3,envMapIntensity:.25})),318.3,47.5,-.02);g.attach(o);P('sensor',g,{zoom:7})}
 for(const x of [213.2,329.05])root.attach(F(box(1.4,35.6,20,blk),x,50.3,26));
 /* centre panel with the playback buttons */
 {const g=G0(),A=o=>(g.attach(o),o);A(prof([[12,32],[1.6,32,.5],[1.6,15.4,1],[4,12.1,1],[7.6,8],[12,8]],214,328.3,steel));A(F(rb(75,11.4,.7,1.6,steelD,.15),258.2,24.4,1.7));A(F(rb(74,10.6,.4,1.4,DK('#0e1016',.65),.1),258.2,24.4,1.45));A(F(rb(21.8,11.2,.7,1.4,steelD,.15),310.6,24.5,1.7));A(F(rb(20.8,10.4,.4,1.2,DK('#0e1016',.65),.1),310.6,24.5,1.45));for(const x of [304,317.1])A(F(rb(2.1,8.2,.6,.6,steelD,.15),x,24.5,1.1));P('centre',g,{zoom:12})}
 for(const [id,x,ic,c,l] of [['stop',228.1,'stop',BL,'STOP'],['rev',243,'rev',W,'REV'],['play',258.2,'play',W,'PLAY'],['fwd',273.1,'fwd',W,'FWD'],['pause',287.9,'pause',W,'PAUSE'],['rec',310.7,'rec','#d43a48','REC']])sq(id,x,24.5,8,ic,c,1.6,null,2,g=>{tx(g,l,1.6,x+(id=='rev'?1.8:id=='fwd'?-1.6:0),35,{w:600},-.05);if(id=='rev'||id=='fwd'){const q=x+(id=='rev'?-2.7:2.6),b=grp();for(const s of [-1,1])b.add(tri(s*.55,(id=='rev'?-1:1)*.5,'#0b0c0f'));b.scale.set(1,.5,1);const p=flat([[-1.3,.9],[1.3,.9],[1.3,-.9],[-1.3,-.9]],W);g.attach(F(p,q,35,-.05));g.attach(F(b,q,35,-.07))}});
 /* right side */
 {const g=G0();g.attach(F(cyl(1,.3,DK('#000000',.95),20),338.4,41.6,4.45));tx(g,'RESET',1.35,338.4,46.8,{w:600});P('reset',g,{zoom:6})}
 const lamp1=(id,x,l,c,f)=>{const g=G0();const m=k.screen(1.7*U,1.7*U,32,(q,w,h,st)=>{q.fillStyle='#15161c';q.fillRect(0,0,w,h);q.fillStyle=f(st)?c:'#2a2c33';q.beginPath();q.arc(w/2,h/2,w*.46,0,7);q.fill()});g.attach(F(ring(1.15,.8,.25,panD),x,59.7,4.4));g.attach(F(m,x,59.7,4.28));if(l)tx(g,l,1.55,x,62.9,{w:600});P(id,g,{zoom:5})};
 lamp1('lhdd',349.3,'HDD',GR,st=>on(st)&&led(st).hdd);lamp1('lrec1',363.3,'REC',RD,st=>on(st)&&led(st).r1);lamp1('lbd',377.3,'BD',GR,st=>on(st)&&led(st).bd);lamp1('lrec2',391.3,'REC',RD,st=>on(st)&&led(st).r2);lamp1('ldm',409.5,'',V.last=='dm'?GR:RD,st=>on(st)&&(led(st).dm));
 {const g=G0();for(const [x,w] of [[356.5,9],[384.5,9]])g.attach(F(box(w,.3,.05,LINE),x,59.7,4.36));g.attach(F(box(.3,5,.05,LINE),409.5,54.6,4.36));tx(g,'MEDIA SELECT',1.5,384.3,50.4,{w:600});root.attach(g);P('lines',g,{zoom:10})}
 const small=(id,x,L)=>{const g=G0(),A=o=>(g.attach(o),o);A(F(rb(9.4,9.9,1.4,1.4,panD,.2),x,40.7,5.6));A(F(rb(7,7.8,2.4,.9,blk,.1),x,40.8,5.9));A(F(rb(6.3,7,2.6,.8,btn,.35),x,41,5.7));A(F(box(5.6,.3,.1,blk),x,38.7,3.08));L.forEach((t,i)=>tx(g,t,1.45,x,(L.length>1?50.4:48.3)-i*2.1,{w:600}));P(id,g,{zoom:6,press:.6})};
 small('recmode',349.4,['REC','MODE']);small('input',363.4,['INPUT','SELECT']);small('mhdd',377.3,['HDD']);small('mbd',391.3,['BD/SD']);small('dm',409.5,V.last=='dm'?['DIRECT/','MONITOR']:['ONE TOUCH','DUBBING']);
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(80.8,17.1,.3,1.2,DK('#08090c',.75),.08),374.6,19.15,7.05));P('door',g,{zoom:12})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(15,8.5,.3,1,DK('#0f1015',.6),.08),348,17,6.85));A(F(rb(25.6,3,.3,.8,blk,.05),347.9,17.2,6.7));A(F(box(24,.9,.12,DK('#2a2b30',.6)),347.9,17.6,6.45));tx(g,'SD',2.7,348,24.6,{w:800},6.7);P('sd',g,{zoom:8})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(7.9,6,.3,.6,DK('#0f1015',.6),.05),377.3,18.2,6.85));const s=rrect(377.4,18.15,6.4,4.3,.3);s.holes.push(rp([[374.8,16.6],[374.8,19.8],[380,19.8],[380,16.6],[378.7,16.6],[378.7,17.2],[376.1,17.2],[376.1,16.6]],PT()));A(slab(s,6.4,6.8,metD,.02));A(F(box(5,3.2,.1,blk),377.4,18.2,6.6));A(F(box(3,.9,.2,DK('#33353a',.6)),377.4,18.5,6.5));tx(g,'HDV/DV IN',1.55,377.6,24.3,{w:600},6.7);P('ilink',g,{zoom:7})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(13.8,6.7,.3,.6,DK('#0f1015',.6),.05),399.3,17.95,6.85));const s=rrect(399.35,17.9,11.9,4.5,.3);s.holes.push(rrect(399.35,17.9,11.1,3.7,.2,PT()));A(slab(s,6.3,6.8,metD,.02));A(F(box(11.1,3.7,.1,blk),399.35,17.9,6.6));A(F(box(10,1.4,.2,white),399.35,18.7,6.5));const u=grp();u.add(flat([[-3,.14],[2.2,.14],[2.2,-.14],[-3,-.14]],W));u.add(flat([[2.1,.6],[3.2,0],[2.1,-.6]],W));u.add(flat([[-1.3,0],[-.2,1.1],[1,1.1],[1,.85],[-.05,.85],[-.95,0]],W));u.add(flat([[-.7,0],[.3,-1.1],[1.3,-1.1],[1.3,-.85],[.4,-.85],[-.35,0]],W));u.add(flat([[.9,1.4],[1.6,1.4],[1.6,.6],[.9,.6]],W));const c=new T.Mesh(new T.CircleGeometry(.6*U,18),new T.MeshBasicMaterial({color:W,toneMapped:false}));c.userData.ink=1;c.position.x=-3*U;u.add(c);g.attach(F(u,399.3,24.2,6.68));P('usb',g,{zoom:7})}

 /* ---------- rear ---------- */
 const rt=(g,s,h,x,y,o={},d=.1)=>g.attach(Q(txt(s,h,{color:W,w:600,...o}),x,y,d>.2?d+.12:d)),dkT={color:'#15181a'};
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(box(406,58.5,.5,rearM),217.5,33.5,-.5));A(Q(box(57.6,5,.5,rearM),100.2,64.6,-.5));V.screws.forEach(([x,y,r])=>A(Q(screwN(r),x,y,0)));for(const [x,y] of [[8.5,25],[426,25],[246.3,64.5]]){A(Q(cyl(2.6,.7,blk),x,y,1));A(Q(cross(1.7),x,y,1.3))}
  A(Q(box(7.2,10.5,.1,white),58.5,28,.02));
  /* warning labels: only their outlines, the photo is too small to read the small text */
  for(const x of [23.7,70]){const p=flat([[-5.8,0],[5.8,0],[0,10.4]],'#d9dcdc');A(Q(p,x,7.2,.05))}A(Q(box(29,10.4,.1,DK('#d9dcdc',.7)),48,12.4,.02));A(Q(box(28,3.6,.1,blk),48,15.4,.06));rt(g,'CAUTION',2.2,48,15.4,{},.2);P('rear',g,{zoom:20})}
 {const g=G0(),A=o=>(g.attach(o),o),X=x=>x-435;const e=pts([[18.6,49.1],[20.6,45.2],[28.6,39.2],[56.5,39.2],[64.5,45.2],[66.6,49.1],[64.5,53],[56.5,59],[28.6,59],[20.6,53]]);A(Q(k.ext(e,2*U,DK('#1a1b1f',.55),.3*U),0,0,.2));const b=grp();const s=rrect(42.55,49.1,28.5,21.8,3);s.holes.push(rp([[31.2,40.6,1],[31.2,54,1],[34.6,57.6],[50.5,57.6],[53.9,54,1],[53.9,40.6,1]],PT()));b.add(k.ext(s,2.6*U,DK('#141519',.5),.3*U));A(Q(b,0,0,1.2));A(Q(box(24,18,.2,blk),42.55,49.1,.9));for(const [x,y] of [[42.5,54],[35.1,45.6],[49.8,45.6]])A(Q(box(1.8,5.4,2.6,nick),x,y,1));for(const x of [23.2,62])A(Q(screwN(2.7),x,49.1,2.4));rt(g,'AC IN ~',2.2,43,36,{color:'#c9cccf'});P('ac',g,{zoom:10})}
 {const g=G0(),A=o=>(g.attach(o),o),cx=99.8,cy=38.1;A(Q(cyl(28.6,.3,blk,64),cx,cy,.05));
  /* fan behind the grille */
  const f=grp();f.add(cyl(11.5,2,DK('#111216',.55),36));for(let i=0;i<7;i++){const b=k.box(14*U,9*U,.4*U,DK('#22242b',.5)),q=grp();b.position.set(18*U,0,0);b.rotation.x=.55;q.add(b);q.rotation.z=i*PI*2/7;f.add(q)}A(Q(f,cx,cy,.4));k.screens.push(st=>{if(on(st)&&st.dk)f.rotation.z+=.35});
  const gm=rearM;for(const [a,b] of [[24.2,21.4],[18.2,15.1],[12,0]]){A(Q(b?ring(a,b,1.2,gm):cyl(a,1.2,gm,48),cx,cy,2.6))}A(Q(ring(30.6,27.5,3.6,gm),cx,cy,.1));for(let i=0;i<8;i++){const a=i*PI/4,q=grp(),b=box(19.5,4.2,1.1,gm);b.position.set(17.6*U,-7.9*U,0);q.add(b);q.rotation.z=a;A(Q(q,cx,cy,2.65))}for(const [x,y,r] of [[75.5,63.4,3.6],[125.2,62.8,2.1],[75.8,12.8,2.1],[125,12.8,3.6]])A(Q(screwN(r),x,y,.2));P('fan',g,{zoom:12})}
 if(V.lan){const g=G0(),A=o=>(g.attach(o),o),s=rrect(157.35,19.75,16.5,14.3,.6);s.holes.push(rp([[151.6,16.6],[151.6,24],[163.1,24],[163.1,16.6],[161,16.6],[161,15.3],[159.7,15.3],[159.7,14.2],[155,14.2],[155,15.3],[153.7,15.3],[153.7,16.6]],PT()));A(Q(k.ext(s,1*U,nick,.15*U),0,0,.1));A(Q(box(12,10.4,.2,blk),157.35,19.2,.1));for(let i=0;i<8;i++)A(Q(box(.5,2.6,.2,gold),153.8+i*1.02,22.6,.3));rt(g,'LAN',2.3,142.6,19.7,{color:'#c9cccf'});P('lan',g,{zoom:7})}
 /* connectors */
 const bnc=(g,x,y,gd)=>{const A=o=>(g.attach(o),o);A(Q(cyl(5.5,1.4,nick,6),x,y,.3));A(Q(cyl(5.1,2,nick,40),x,y,1.7));A(Q(ring(4.75,3.9,8,nick),x,y,3.6));A(Q(cyl(3.95,3,white,32),x,y,4));A(Q(cyl(3.9,.1,DK('#4b463c',.6)),x,y,7.1));A(Q(cyl(.55,3,gold,14),x,y,7));for(const s of [1,-1])A(Q(cyl(.75,1.2,nick,12),x+s*4.75,y,8.3))},
 rca=(g,x,y,m)=>{const A=o=>(g.attach(o),o);A(Q(ring(4.9,2.4,2.4,m),x,y,.3));A(Q(cyl(3.9,1,nick,32),x,y,1.8));A(Q(ring(3.7,3,5.4,nick),x,y,2.2));A(Q(cyl(3,4.6,m,28),x,y,2.2));A(Q(cyl(1.3,.1,blk),x,y,6.82))},
 sv=(g,x,y)=>{const A=o=>(g.attach(o),o);A(Q(cyl(5.2,1,blk,40),x,y,.2));A(Q(ring(5,4.4,1.8,DK('#1d1e22',.5)),x,y,.6));A(Q(cyl(4.4,.4,DK('#2a2c31',.6),40),x,y,.9));for(const [a,b] of [[-1.6,1.7],[1.6,1.7],[-2.4,-.5],[2.4,-.5]])A(Q(cyl(.5,.1,blk,12),x+a,y+b,1.31));A(Q(box(3,1.2,.1,blk),x,y-2.4,1.31));A(Q(box(1.6,1,.1,blk),x,y+3.7,1.31))};
 const panel=(sh,holes,m)=>{const g=G0();g.attach(Q(k.ext(sh,.3*U,m,0),0,0,.02));return g},fill=(g,sh,m,d=.34)=>g.attach(Q(k.ext(sh,.08*U,m,0),0,0,d)),bar=(g,x,y,w,h)=>g.attach(Q(box(w,h,.1,grey),x,y,.38));
 const BOX=(x,y,w,h,s=.55)=>{const o=rrect(x,y,w,h,1.2);o.holes.push(rrect(x,y,w-2*s,h-2*s,.8,PT()));return o};
 V.rear({G0,Q,rrect,rp,rt,dkT,fill,bar,BOX,grey,greyD,rearM,bnc,rca,sv,P,red,white,box,cyl,ring,blk,nick,gold,metD,DK,k,U,screwN,slab,PT,DS:DK('#8f979c',.6)});
 k.views={front:[0,.12,30]};
 return root}
/* ---------- parts of the rear, and the rear of each model ---------- */
const HDMI=(R,id,x,l)=>{const {G0,Q,rp,PT,k,U,nick,blk,box,gold,rt,P,screwN,rrect}=R,g=G0(),A=o=>(g.attach(o),o),s=rrect(x,26.75,13.1,5.3,.4);s.holes.push(rp([[x-5.6,25.8],[x-5.6,28.3],[x+5.6,28.3],[x+5.6,25.8],[x+4.4,24.6],[x-4.4,24.6]],PT()));A(Q(k.ext(s,.5*U,nick,.05*U),0,0,.1));A(Q(box(12,4.4,.1,blk),x,26.7,.1));A(Q(box(8.6,1.1,.3,blk),x,26.7,.3));A(Q(screwN(2),x,33.6,.1));rt(g,l,2.5,x,21);P(id,g,{zoom:7})};
const AVREAR=(R)=>{const {G0,Q,rrect,rp,rt,dkT,fill,bar,BOX,grey,greyD,bnc,rca,sv,P,red,white,box,cyl,ring,blk,nick,k,U,screwN,DK,DS}=R;
 /* audio */
 {const g=G0();fill(g,rp([[298.2,13.5],[298.2,59.8,1],[322.3,59.8,1],[322.3,13.5]]),greyD,.05);fill(g,rp([[298.2,56.6],[298.2,59.8,1],[322.3,59.8,1],[322.3,56.6]]),grey,.2);fill(g,rp([[290.4,13.5,1],[290.4,56.4,1],[298.2,56.4],[298.2,13.5]]),grey,.2);rt(g,'AUDIO',2.1,310.4,58.2,dkT,.4);rt(g,'R',2,304.1,54.3,{},.4);rt(g,'L',2,317.6,54.3,{},.4);rt(g,'OUT',2.3,294.4,39.4,dkT,.4);bar(g,306.4,26.7,32,.4);rt(g,'IN',2.3,294.4,20,dkT,.4);P('rear',g,{zoom:20});const h=G0();for(const y of [47,33.4]){rca(h,304.1,y,red);rca(h,317.6,y,white)}g.attach(Q(screwN(1.9),310.9,40.2,.2));P('aout',h,{zoom:9})}
 {const g=G0();rca(g,304.1,19.9,red);rca(g,317.6,19.9,white);P('ain',g,{zoom:7})}
 /* S-video */
 {const g=G0();fill(g,rp([[324.4,12.3],[324.4,44.6,1],[347.4,44.6,1],[347.4,12.3]]),greyD,.05);fill(g,rp([[324.6,40.6],[324.6,44.4,1],[347.2,44.4,1],[347.2,40.6]]),grey,.2);rt(g,'S-VIDEO',2,335.8,42.5,dkT,.4);fill(g,rrect(342.4,34.4,5,9,.3),grey,.2);g.attach(Q(cyl(2,.1,blk,24),342.4,32.6,.3));rt(g,'▼',1.8,342.4,36.8,dkT,.45);bar(g,335.8,26.7,22.8,.35);g.attach(Q(screwN(1.8),342.6,26.7,.4));P('rear',g,{zoom:20});const h=G0();sv(h,331.9,33.4);P('svout',h,{zoom:7})}
 {const g=G0();sv(g,331.9,19.9);P('svin',g,{zoom:6})}
 /* video */
 {const g=G0(),o=[[330.5,46.8,1.5],[330.5,61,1.5],[382.6,61,1.5],[382.6,43.9,1.5],[349,43.9,1],[348,46.8,.6]];fill(g,rp(o),grey,.05);fill(g,rp([[341,47.3],[341,60.5],[382,60.5,1],[382,44.4,1],[349.4,44.4,1],[348.4,47.3,.5]]),greyD,.2);rt(g,'VIDEO',2,335.8,53.4,dkT,.4);g.attach(Q(screwN(1.9),363.6,57,.3));P('rear',g,{zoom:20});const h=G0();rt(h,'OUT',2.2,345.2,57.3,{},.4);bnc(h,355,51.7);P('vout',h,{zoom:7})}
 {const g=G0();rt(g,'IN',2.2,380,57.3,{},.4);bnc(g,372.3,51.7);P('vin',g,{zoom:6})}
 /* component */
 {const g=G0();fill(g,rp([[347.6,12.3],[347.6,39.3],[397.2,39.3,1.5],[397.2,12.3,1.5]]),grey,.05);fill(g,rp([[348.1,12.8],[348.1,34.4],[396.7,34.4],[396.7,12.8,1.2]]),greyD,.2);rt(g,'COMPONENT VIDEO OUT',2.4,372.4,36.9,dkT,.4);['Y','PB','PR'].forEach((t,i)=>{const x=[355,372.3,389.6][i];rt(g,t,2,x,31.2,{},.4);bnc(g,x,21.3)});for(const x of [363.6,381])g.attach(Q(screwN(1.8),x,24.4,.3));P('comp',g,{zoom:9})}
 if(R.serial!==0){const g=G0(),A=o=>(g.attach(o),o);const q=(a,b,h)=>rp([[398.3-a,50+h,1.4],[398.3+a,50+h,1.4],[398.3+b,50-h,1.4],[398.3-b,50-h,1.4]]);A(Q(k.ext(rrect(398.3,49.95,25,9,1),.4*U,DK('#33363b',.5),.1*U),0,0,.05));const s=q(8.6,7.6,4.2);s.holes.push(rp([[390.4,53.5,1],[406.2,53.5,1],[405.2,46.5,1],[391.4,46.5,1]],R.PT()));A(Q(k.ext(s,4.6*U,nick,.1*U),0,0,.2));A(Q(k.ext(q(8,7,3.6),.8*U,blk,0),0,0,.4));for(let i=0;i<9;i++)A(Q(cyl(.45,2.6,nick,10),i<5?392.8+i*2.75:394.2+(i-5)*2.75,i<5?51.4:48.6,1.2));for(const x of [387.6,409]){A(Q(cyl(1.9,4.4,nick,6),x,50,.2));A(Q(cyl(.9,.1,blk,14),x,50,4.62))}rt(g,'SERIAL COM.',2.1,398.3,57.6);P('serial',g,{zoom:8})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(cyl(3.6,.6,DK('#202226',.5),32),405.1,19.9,.1));A(Q(ring(3,1.8,1,DK('#2a2c31',.5)),405.1,19.9,.5));A(Q(cyl(1.8,.1,blk,20),405.1,19.9,.75));rt(g,'REMOTE',1.9,405.1,30.3);rt(g,'IN',1.9,405.1,26);P('remote',g,{zoom:6})}};
const HD2500={series:'SR-HD2500   BLU-RAY DISC & HDD RECORDER',last:'dm',lan:0,screws:[[217.6,10.2,2.6],[286.5,54,2.2]],rear(R){const {G0,Q,rp,PT,rt,dkT,fill,grey,greyD,bnc,P,rrect,DS,k,U,nick,blk,gold,box,cyl,ring,white,screwN,DK}=R;
 {const g=G0();fill(g,rrect(216.25,35.3,52.9,28.8,1.6),grey,.05);for(const [a,b] of [[190.3,206.6],[207.2,225],[225.6,242.2]])fill(g,rp([[a,21.4],[a,44.8],[b,44.8],[b,21.4]]),greyD,.2);rt(g,'SDI',2.8,216.2,47.3,dkT,.4);for(const x of [207.2,225.2])g.attach(Q(screwN(1.9),x,35.2,.3));
  /* type label and region label: only the words that can be read in the photo */
  const L=rp([[132.2,8.5],[132.2,56.1],[185.1,56.1],[185.1,34],[162.9,34],[162.9,8.5]]);fill(g,L,white,.02);const t=(s,h,x,y,w)=>rt(g,s,h,x,y,{color:'#15181a',w:w||600},.25);t('JVC',4,139.6,52.4,800);t('BLU-RAY DISC RECORDER',1.6,164.5,53.6);t('MODEL NO. SR-HD2500US',1.8,149.5,47);t('AC 120 V ~ 60 Hz   42 W',1.7,149.5,43);
  fill(g,rrect(276.5,20.4,21.6,18.2,.5),white,.02);t('DVD',2,271.3,26.8);t('BD',2,281.7,26.8);t('1',4,271.3,19.4,700);t('A',3.2,281.7,19.4,700);g.attach(Q(k.ext((()=>{const o=rrect(271.3,19.4,7.4,7.4,1.2);o.holes.push(rrect(271.3,19.4,6.6,6.6,.9,PT()));return o})(),.05*U,blk,0),0,0,.12));{const h=(r,S)=>rp([0,1,2,3,4,5].map(i=>[281.7+r*Math.sin(i*Math.PI/3),19.4+r*Math.cos(i*Math.PI/3)]),S),o=h(4.4);o.holes.push(h(3.9,PT()));g.attach(Q(k.ext(o,.05*U,blk,0),0,0,.12))}
  P('rear',g,{zoom:20});const h=G0();rt(h,'IN',2.1,198.3,42.4,{},.4);bnc(h,198.3,29.7);P('sdiin',h,{zoom:7})}
 {const g=G0();rt(g,'OUT',2.1,216.2,42.4,{},.4);fill(g,rrect(216.25,31.2,14.1,16.2,1.4),grey,.3);rt(g,'THROUGH',1.7,216.2,37.3,dkT,.5);bnc(g,216.2,29.7);P('sdithru',g,{zoom:7})}
 {const g=G0();rt(g,'OUT',2.1,233.4,42.4,{},.4);bnc(g,233.4,29.7);P('sdiout',g,{zoom:7})}
 /* service jack, x 168.9 to 185.5 */
 {const g=G0(),A=o=>(g.attach(o),o),c=177.1,s=rrect(c,19.75,16.6,14.3,.6);s.holes.push(rp([[c-5.75,16.6],[c-5.75,24],[c+5.75,24],[c+5.75,16.6],[c+3.65,16.6],[c+3.65,15.3],[c+2.35,15.3],[c+2.35,14.2],[c-2.35,14.2],[c-2.35,15.3],[c-3.65,15.3],[c-3.65,16.6]],PT()));A(Q(k.ext(s,1*U,nick,.15*U),0,0,.1));A(Q(box(12,10.4,.2,blk),c,19.2,.1));for(let i=0;i<8;i++)A(Q(box(.5,2.6,.2,gold),c-3.55+i*1.02,22.6,.3));rt(g,'FOR SERVICE',2.2,c,29.6,{color:'#c9cccf'});P('service',g,{zoom:7})}
 /* optical output with its shutter; its label is below it, as in the photo */
 {const g=G0(),A=o=>(g.attach(o),o),m=DK('#141519',.45),s=rrect(275.9,53.7,7.6,8.2,.5);s.holes.push(rrect(275.9,53.7,5.4,5.6,.4,PT()));A(Q(k.ext(s,1.4*U,m,.15*U),0,0,.1));A(Q(box(5.4,5.6,.3,DK('#22242a',.4)),275.9,53.7,.35));A(Q(box(3.4,3.4,.12,blk),275.9,53.7,.68));rt(g,'DIGITAL AUDIO OUT',1.75,275.7,47);rt(g,'OPTICAL',1.75,275.7,44);P('optical',g,{zoom:7})}
 /* HDMI output below a large fixing screw */
 {const g=G0(),A=o=>(g.attach(o),o),x=253.5,y=16,s=rrect(x,y,13.1,5.2,.4);s.holes.push(rp([[x-5.6,y-.9],[x-5.6,y+1.6],[x+5.6,y+1.6],[x+5.6,y-.9],[x+4.4,y-2.1],[x-4.4,y-2.1]],PT()));A(Q(k.ext(s,.5*U,DK('#2a2c31',.4,{metalness:.5}),.05*U),0,0,.1));A(Q(box(12,4.4,.1,blk),x,y,.1));A(Q(box(8.6,1.1,.3,blk),x,y,.3));{const f=G0(),B=o=>f.attach(o);B(Q(cyl(6.2,1,nick,44),x,25.2,.1));B(Q(ring(5.9,4.3,.7,nick),x,25.2,1.1));B(Q(cyl(4.3,.9,nick,40),x,25.2,1.1));B(Q(screwN(1.75),x,25.2,2));P('rear',f,{zoom:20})}rt(g,'HDMI OUT',2.4,x,10.4);P('hdmiout',g,{zoom:7})}
 AVREAR(R)}};
