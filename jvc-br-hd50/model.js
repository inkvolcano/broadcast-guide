/* 3D model of the JVC BR-HD50. Scale: 1 unit = 20 mm.
   Measured in millimetres from the front, rear and dimension drawings of JVC's instructions LLT0088-001C (212 x 88 x 327 mm). Colours from product photos.
   x goes to the right as seen from the front, y up from the bottom of the case, z back from the front. */
const U=1/20;
const LOOK={slot:[0,.35,1],sidescrew:[1,.2,.4],vent:[-.3,.2,-1],top:[.25,1,.5],feet:[.2,-1,.3]};
/* seven segments, as slanted as on the drawing */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',A:'abcefg',b:'cdefg',C:'adef',c:'deg',d:'bcdeg',E:'adefg',F:'aefg','-':'g',' ':'',n:'ceg',o:'cdeg',H:'bcefg',V:'bcdef',P:'abefg',r:'eg',t:'defg',i:'c',L:'def',N:'abcef',I:'bc',S:'afgcd',T:'defg'};
for(const i of 'linein lineout comp ycin ycout ain1 ain2 aout1 aout2 hdmi ieee dc clamp gnd serial service remote fan rear'.split(' '))LOOK[i]=/hdmi|remote|fan|service/.test(i)?[.25,.2,-1]:i=='rear'?[0,.15,-1]:[-.2,.2,-1];
const seg7=(c,x,y,w,h,ch,dot,on,off)=>{const t=w*.17,sl=h*.13,X=(u,v)=>x+u*w+sl*(1-v),Y=v=>y+v*h,q=(p,o)=>{c.fillStyle=o?on:off;c.beginPath();p.forEach(([u,v],i)=>i?c.lineTo(X(u,v),Y(v)):c.moveTo(X(u,v),Y(v)));c.fill()},a=t/w,b=t/h,l=SEG[ch]??'',g=.03;
 q([[g*2,0],[1-g*2,0],[1-a-g,b],[a+g,b]],l.includes('a'));q([[g*2,1],[1-g*2,1],[1-a-g,1-b],[a+g,1-b]],l.includes('d'));q([[a*.6,.5],[a*1.1,.5-b/2],[1-a*1.1,.5-b/2],[1-a*.6,.5],[1-a*1.1,.5+b/2],[a*1.1,.5+b/2]],l.includes('g'));
 for(const [n,u,s,v0,v1] of [['f',0,1,.03,.48],['b',1,-1,.03,.48],['e',0,1,.52,.97],['c',1,-1,.52,.97]])q([[u,v0],[u+s*a,v0+b*1.1],[u+s*a,v1-b*.6],[u,v1]],l.includes(n));
 c.fillStyle=dot?on:off;c.beginPath();c.arc(x+w*1.16,y+h*.97,t*.6,0,7);c.fill()};
function buildBR50(k){
 const T=k.T,PI=Math.PI,root=k.group(null,-106*U,-44*U,163*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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


 const case_=DK('#101113',.6),pan=DK('#26282e',.6),pan2=DK('#1f2126',.62),cross_=DK('#4a505b',.62),btn=DK('#33363d',.5),glass=k.mat('#0a0b0d',{roughness:.2,metalness:0,envMapIntensity:.45}),slotM=DK('#08090a',.8),rearM=k.mat('#a3abb0',{roughness:.55,metalness:.05,envMapIntensity:.5}),rk='#17191b',cyan='#48b9d8',W='#eceff0',white=k.mat('#e6e9ea',{roughness:.6}),nick=k.mat('#c2c5c4',{metalness:.8,roughness:.32});
 const Q=(o,r,y,d=0)=>G(o,r-212,y,326.2+d),G0=()=>{const g=new T.Group;root.add(g);return g},on=st=>st.dk&&st.dk.pw,grp=()=>new T.Group;
 const pl=(p,z1,z2,m,b=.2)=>slab(rp(p),z1,z2,m,b);
 const screwN=(r=3.2)=>{const g=grp();g.add(cyl(r,1.1,nick,28));for(const [w,h] of [[r*1.1,r*.26],[r*.26,r*1.1]])put(g,box(w,h,.15,k.mat('#3a3d3f')),0,0,1.12);g.rotation.z=.2;return g};
 /* flat drawing in the plane of the front */
 const icon=(id,c)=>{const g=grp(),m=new T.MeshBasicMaterial({color:c,toneMapped:false}),f=(p)=>{const s=pts(p),o=new T.Mesh(new T.ShapeGeometry(s),m);o.userData.ink=1;g.add(o)},tri=(x,s,d)=>f(d=='h'?[[x-s,1.6],[x+s,0],[x-s,-1.6]]:[[x-1.8,-s*.8],[x+1.8,-s*.8],[x,s*.8]]);
  if(id=='rec'){const o=new T.Mesh(new T.CircleGeometry(1.75*U,28),m);o.userData.ink=1;g.add(o)}if(id=='play')tri(0,1.9,'h');if(id=='pause'){f([[-1.6,1.5],[-.4,1.5],[-.4,-1.5],[-1.6,-1.5]]);f([[.4,1.5],[1.6,1.5],[1.6,-1.5],[.4,-1.5]])}if(id=='stop')f([[-1.5,1.5],[1.5,1.5],[1.5,-1.5],[-1.5,-1.5]]);
  if(id=='rew'){tri(-1.55,-1.5,'h');tri(1.55,-1.5,'h')}if(id=='ff'){tri(-1.55,1.5,'h');tri(1.55,1.5,'h')}if(id=='eject'){f([[-1.7,-.1],[1.7,-.1],[0,1.9]]);f([[-1.6,-1.3],[1.6,-1.3],[1.6,-.7],[-1.6,-.7]])}if(id=='up')tri(0,1,'v');if(id=='down')tri(0,-1,'v');if(id=='left')tri(0,-1.7,'h');if(id=='right')tri(0,1.7,'h');return g};
 const led=(w,h,f)=>{const g=grp();put(g,rb(w,h,.5,.3,blk,.05),0,0,0);put(g,lamp(w-.5,h-.4,st=>on(st)||st.dk?f(st.dk||{}):'#1c1f1d'),0,0,.56);return g};
 const OFFG='#20291f',GR='#39e06a',RD='#ff3b35',blink=st=>st.bl!==false;

 /* ---------- case ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);A(plan([[0,20.5],[212,20.5],[212,325.6],[0,325.6]],1.2,86.6,case_,.3));A(F(rb(212,88,304.5,1.8,case_,.6),106,44,325.5));
  /* rim of the cover at the rear */
  for(const x of [2.1,209.9])A(Q(box(4.2,86.5,1.6,case_),x,44.3,0));A(Q(box(212,3.9,1.6,case_),106,85.7,0));P('top',g,{zoom:16})}
 for(const s of [1,-1]){for(const z of [70,289]){const g=G0(),X=s>0?212:0,q=grp();q.add(ring(9.8,6.8,.25,DK('#202225',.5)));put(q,cyl(6.8,.1,blk),0,0,0);put(q,cyl(4,.5,metD),0,0,.05);put(q,cross(3.2),0,0,.3);g.attach(sx(q,X,22,z,s));if(s>0&&z==70)P('sidescrew',g,{zoom:6});else k.part('sidescrew',g,{zoom:6})}}
 {const g=G0();for(const x of [28,184.5])for(const z of [52,291]){const f=grp();f.add(k.cyl(9.9*U,6*U,blk,{top:9.6*U,seg:44}));put(f,cyl(8.8,1.4,DK('#1d1e20',.9),40),0,0,6);root.updateMatrixWorld(true);g.attach(place(bot,f,x,.2,z))}P('feet',g,{zoom:12})}

 /* ---------- front ---------- */
 {const g=G0(),A=o=>(g.attach(o),o);
  A(pl([[.6,4,1],[.6,60.5,1],[211.4,60.5,1],[211.4,4,1],[152,4,3],[147,2.2,3],[143.6,.4],[68,.4],[64,2.6,3],[58,4,3]],0,21,pan,.5));A(F(box(210.4,60,18,pan2),106,30.4,11.5));A(F(box(210,3.5,19,slotM),106,61.8,12.5));
  P('panel',g,{zoom:15})}
 {const g=G0(),A=o=>(g.attach(o),o);for(const [a,b] of [[.8,43],[169,211.2]]){A(pl([[a,63,.8],[a,85,1.2],[b,85],[b,63]],0,21,pan,.5));A(prof([[.6,84.9],[4,87.9],[21,87.9],[21,84.9]],a+.2,b-.2,pan))}
  A(F(txt('JVC',7.6,{w:800,color:W}),20.7,79.6,-.05));A(F(txt('BR-HD50',2.2,{color:'#b9bec3'}),195.6,82.7,-.05));A(F(txt('OPERATE',2.2,{color:W}),32,68.8,-.05));
  const t=grp();put(t,box(4.6,2.6,.1,k.mat('#c9ced2')),0,0,0);put(t,box(4.2,2.2,.12,pan),0,0,0);for(const x of [-1,1])put(t,ring(.75,.45,.15,k.mat('#c9ced2')),x,0,.02);A(F(t,183.8,69,0));P('upper',g,{zoom:15})}
 /* cassette slot */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(box(125.6,25,.5,slotM),106.2,74.6,20.4));for(const x of [43.2,169])A(sx(box(20,25,.3,pan2),x,74.4,10.5,1));A(F(box(125.4,1.2,19,pan2),106.2,62.6,11));
  /* lip above the slot, further forward in the middle */
  A(plan([[43.4,10],[62,10,8],[79,3.4,6],[133.4,3.4,6],[150,10,8],[168.8,10],[168.8,21.5],[43.4,21.5]],85.3,87.9,pan,.3));A(plan([[78.5,4],[133.5,4],[133.5,20],[78.5,20]],81.6,85.6,pan2,.3));
  /* flap */
  A(pl([[44.4,65],[44.4,79.5,1],[53.6,79.5],[54.4,80.5,.6],[74,80.5],[75,79.5],[137,79.5],[138,80.5],[157.6,80.5,.6],[158.4,79.5],[167.6,79.5,1],[167.6,65],[154,65],[154,71,1.2],[138.4,71,1.2],[138.4,65],[73.6,65],[73.6,71,1.2],[58,71,1.2],[58,65]],10,11.6,k.mat('#1a1b1e',{roughness:.35}),.2));
  A(pl([[84.6,79.3],[127.4,79.3],[121,73.1],[91,73.1]],9.6,10.4,DK('#55575d',.5),.1));for(const x of [49.7,78.5,133.7,162.2])A(F(box(.55,11.6,.1,white),x,72.8,9.95));A(F(box(54.8,.5,.1,white),106.1,66.6,9.95));P('slot',g,{zoom:11})}
 {const g=G0(),A=o=>(g.attach(o),o);for(const x of [66,146]){A(F(rb(15,8.4,9,.8,k.mat('#101113',{roughness:.4}),.3),x,66.4,14.5));A(F(box(13,.8,7,key),x,62.9,14))}P('guides',g,{zoom:9})}
 /* power button */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(9.4,9.2,.4,1,blk,.05),15.3,68.8,.1));A(F(rb(7.8,7.8,1.7,.7,btn,.3),15.3,68.8,0));const r=new T.Mesh(new T.RingGeometry(1.35*U,1.65*U,32,1,PI*.68,PI*1.64),new T.MeshBasicMaterial({color:W,toneMapped:false}));r.userData.ink=1;A(F(r,15.3,68.6,-1.75));A(F(box(.3,1.8,.02,k.mat(W)),15.3,69.7,-1.74));P('operate',g,{zoom:5,press:.7*U})}
 {const g=G0();for(const x of [7.3,23.3])g.attach(F(rb(2.6,8,1.2,.6,pan2,.4),x,68.8,.2));P('ribs',g,{zoom:6})}
 {const g=G0();g.attach(F(led(4.2,1.3,d=>d.pw==null?OFFG:d.pw?GR:RD),28.3,71.9));P('opled',g,{zoom:4})}
 {const g=G0();g.attach(F(led(4.2,1.3,d=>!d.cas?OFFG:d.cas==2&&!d.bl?OFFG:GR),183.8,71.9));P('casled',g,{zoom:4})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(14.2,11,.5,1.6,pan2,.2),196.2,70.4,.2));A(F(rb(10.4,8.8,2.1,.8,btn,.4),196.3,70.4,-.2));A(F(icon('eject',cyan),196.3,70.2,-2.33));A(F(txt('EJECT',2.2,{color:W}),196.6,77.8,-.05));P('eject',g,{zoom:6,press:.8*U})}
 /* menu buttons on the cross-shaped field */
 {const g=G0();const p=[[36.2,46.6],[36.2,57.6,1],[43.2,58.8],[50.2,57.6,1],[50.2,46.6],[65.7,46.6,1],[67,40.6],[65.7,34.5,1],[50.2,34.5],[50.2,23.9,1],[43.2,22.7],[36.2,23.9,1],[36.2,34.5],[20.7,34.5,1],[19.4,40.6],[20.7,46.6,1]];const o=pl(p,-.12,.4,cross_,0);g.attach(o);P('cross',g,{zoom:9});o.material.polygonOffset=false}
 for(const [id,x,y,t,ic] of [['menu',27.3,52,'MENU'],['disp',43.2,52,'DISP','up'],['reset',59.2,52,'RESET'],['searchm',27.3,40.1,'SEARCH –','left'],['set',43.2,40.1,'SET'],['searchp',59.2,40.1,'SEARCH +','right'],['hold',27.3,28.1,'HOLD'],['blank',43.2,28.1,'BLANK','down'],['cueup',59.2,28.1,'CUE UP']]){const g=G0(),A=o=>(g.attach(o),o);A(F(rb(7.9,4.5,.4,.6,blk,.05),x,y,-.05));A(F(rb(7,3.6,1.5,.5,btn,.3),x,y,-.1));if(ic)A(F(icon(ic,cyan),x,y,-1.64));A(F(txt(t,2.15,{color:id=='menu'?cyan:W}),x,y+4.35,-.16));P(id,g,{zoom:5,press:.6*U})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(txt('HDV',3.2,{w:800,color:W}),11.7,56.2,-.05));A(F(txt('HDV 720p',1.5,{color:W}),11.7,52.2,-.05));A(F(txt('Mini DV',1.9,{color:W}),10,46.7,-.05));A(F(txt('DV',2.4,{w:700,color:W}),12,39.7,-.05));P('marks',g,{zoom:6})}
 /* headphones */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(ring(2.9,1.7,.8,k.mat('#17181a',{roughness:.35})),11.8,13.5,0));A(F(cyl(1.7,.05,k.mat('#000000')),11.8,13.5,-.02));A(F(box(.3,2.6,.04,white),11.7,19.1,0));A(F(box(9.4,.3,.04,white),16.3,20.4,0));P('phones',g,{zoom:4})}
 {const g=G0(),A=o=>(g.attach(o),o);const o=k.knob(3.5*U,5*U,{m:k.mat('#141517',{roughness:.55}),n:24,mark:0});put(o,box(.5,2,.1,white),0,2,5);A(F(o,27.2,13.5));for(let i=0;i<9;i++){const a=(-125+i*250/8)*PI/180;A(F(cyl(.24,.05,white,10),27.2+Math.sin(a)*4.8,13.5+Math.cos(a)*4.8,0))}A(F(txt('PHONES',2.15,{color:W}),27.4,20.4,-.05));P('phvol',g,{zoom:4.5,press:0})}
 /* display window */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(72.8,56.2,.7,3,key,.25),106,31,.1));A(F(rb(70.4,53.8,.4,2.2,glass,.1),106,31,-.55));const p=txt('ProHD',3.9,{w:800,color:'#9aa0a5'});A(F(p,106,50.4,-1));
  [['H',88.6],['M',104.6],['S',120.5],['F',136.4]].forEach(([c,x])=>A(F(txt(c,1.4,{color:'#aab0b4'}),x,23,-1)));P('window',g,{zoom:9})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(k.screen(64*U,12*U,1024,(c,w,h,st)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,w,h);const u=w/64,d=st.dk||{},t=d.pw?(d.ctr||[]):null;for(let i=0;i<8;i++){const X=[2.2,9.1,18.1,25.1,33.9,40.9,49.9,56.9][i],q=t&&t[i]||[' ',0];seg7(c,X*u,2.6*u,4.5*u,7.6*u,q[0],q[1],'#ff3a44','#1d0f11')}}),106,30.5,-.98));P('counter',g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(k.screen(60*U,4.4*U,1024,(c,w,h,st)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,w,h);const u=w/60,d=st.dk||{},L=d.pw?d.lamp||{}:{};c.textAlign='center';c.textBaseline='middle';for(const [n,q,x,z] of [['HDV','hdv',6.8,2.6],['DVCAM','cam',20.8,2.2],['60','f60',33,2.2],['50','f50',41,2.2],['REC INH.','inh',52.5,2.2]]){c.font=`600 ${z*u*1.25}px "Barlow Semi Condensed",Arial,sans-serif`;c.fillStyle=L[q]?'#f2f6f4':'#4b5054';c.fillText(n,x*u,h/2)}}),104.5,42.5,-.98));P('lamps',g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(k.screen(45*U,12*U,900,(c,w,h,st)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,w,h);const u=w/45,d=st.dk||{};c.strokeStyle='#9aa0a5';c.lineWidth=.35*u;const r=1.4*u,a=.5*u,W2=w-a,H2=h-a;c.beginPath();c.moveTo(a+r,a);c.arcTo(W2,a,W2,H2,r);c.arcTo(W2,H2,a,H2,r);c.arcTo(a,H2,a,a,r);c.arcTo(a,a,W2,a,r);c.stroke();c.fillStyle='#c4c9cd';c.textAlign='left';c.textBaseline='middle';c.font=`600 ${2.5*u}px "Barlow Semi Condensed",Arial,sans-serif`;c.fillText('CH-1/3',3*u,2.9*u);c.fillText('AUDIO',3*u,6.1*u);c.fillText('CH-2/4',3*u,9.4*u);
   c.beginPath();c.moveTo(12.7*u,6.1*u);c.lineTo(41.8*u,5*u);c.lineTo(41.8*u,7.2*u);c.fill();for(let j=0;j<2;j++)for(let i=0;i<5;i++){const L=d.pw&&d.lev?d.lev[j]:0;c.fillStyle=i<L?'#37e061':'#17301f';c.fillRect((12.8+i*6.45)*u,(j?8.5:2)*u,3.6*u,1.8*u)}}),106,14.3,-.98));P('level',g,{zoom:6})}
 /* tape buttons */
 for(const y of [47,28.5])root.add(F(rb(53,11.2,.35,1.6,pan2,.1),176.8,y,.1));
 for(const [id,x,y,t,c] of [['rec',157.4,47,'REC','#e2323b'],['play',176.9,47,'PLAY',W],['pause',196.3,47,'PAUSE',W],['rew',157.4,28.5,'REW',W],['stop',176.9,28.5,'STOP',cyan],['ff',196.3,28.5,'FF',W]]){const g=G0(),A=o=>(g.attach(o),o);A(F(rb(11,9.2,.3,1,blk,.05),x,y,-.2));A(F(rb(10.2,8.3,2.4,.7,btn,.4),x,y,-.2));A(F(icon(id,c),x,y,-2.65));A(F(txt(t,2.3,{color:W}),x+(id=='pause'?.3:0),y+9.9,-.05));A(F(led(4.2,1.2,d=>d.pw&&d.led&&d.led[id]?(id=='rec'?RD:GR):OFFG),x,y+7));P(id,g,{zoom:5,press:.9*U})}
 {const g=G0();g.attach(F(rb(2.7,9.6,1.6,.7,pan,.5),166.8,47,0));P('rib2',g,{zoom:4.5})}
 /* slide switches */
 const sw=(id,x,y0,n,labs,title,key_)=>{const g=G0(),A=o=>(g.attach(o),o),h=16.2-y0,cy=(16.2+y0)/2;A(F(rb(4.3,h,.25,.4,blk,.05),x,cy,0));const nub=grp();nub.add(rb(3.3,4,1.7,.4,k.mat('#26282b'),.2));for(let i=-2;i<3;i++)put(nub,box(2.9,.18,.12,key),0,i*.65,1.75);A(F(nub,x,cy,0));
  const base=nub.position.y,sp=(h-4.6)/2;k.screens.push(st=>{const i=st.dk&&st.dk.sw?st.dk.sw[key_]:1;nub.position.y=base+(n==2?(i?-1:1):1-i)*sp*U});labs.forEach(([t,xx,yy])=>A(F(txt(t,1.75,{color:W,align:'right'}),xx,yy,-.05)));title.forEach(([t,xx,yy])=>A(F(txt(t,2,{color:W}),xx,yy,-.05)));P(id,g,{zoom:5})};
 sw('sw1394',157.4,9.2,2,[['HDV',154.9,14.6],['DV',154.9,10.6]],[['IEEE',157.4,20.8],['1394',157.4,18.3]],'i');
 sw('counterSw',170.3,7,3,[['CTL',168,14.5],['TC',168,11.5],['UB',168,8.5]],[['COUNTER',170,18.3]],'c');
 sw('inputSw',183.3,7,3,[['HDV/DV',180.8,14.6],['LINE',180.8,11.5],['Y/C',180.8,8.4]],[['INPUT',183.6,20.8],['SELECT',183.4,18.3]],'n');
 sw('remoteSw',196.3,9.2,2,[],[['REMOTE',196.2,18.3],['LOCAL',196.4,6.8]],'r');

 /* ---------- rear ---------- */
 const rt=(s,h,x,y,c=rk,o={})=>Q(txt(s,h,{color:c,...o}),x,y,.06);
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(203.6,82.5,1.2,.4,rearM,.1),106,42.4,-1.2));A(Q(box(203.8,1.2,2.5,rearM),106,.7,-2));
  const fr=(a,b,c,d)=>A(Q(k.frame((b-a)*U,(d-c)*U,.12*U,.45*U,2*U,k.mat(rk)),(a+b)/2,(c+d)/2,0));fr(19.7,94.5,22.8,81.5);fr(95.3,123.8,41,81.5);for(const [a,b,t] of [[19.8,94.4,'VIDEO'],[95.4,123.7,'AUDIO']]){A(Q(rb(b-a,3.5,.14,1,k.mat(rk),0),(a+b)/2,79.7,0));A(Q(txt(t,2.3,{color:'#e8edef'}),(a+b)/2,79.7,.2))}
  A(Q(box(.35,45,.1,k.mat(rk)),43.3,47.5,.05));A(Q(box(.35,52,.1,k.mat(rk)),65,50.5,.05));
  for(const [s,h,x,y] of [['Y/C',2.3,28.4,76.1],['IN',2.2,24.5,73.9],['OUT',2.2,24.6,44.9],['LINE',2.3,53.4,76.1],['IN',2.2,59.7,73.9],['OUT',2.2,60.4,44.9],['COMPONENT OUT',2.3,79.6,76.1],['Y',2.2,71.3,66.8],['PB',2.2,70.2,48.8],['PR',2.2,70.2,30.9],['CH1/3',2,102.6,74.9],['IN',2,109.6,76.1],['CH2/4',2,116.6,74.9],['OUT',2.2,109.6,44.2],['DC12V',2.4,37,4.2],['IEEE1394',2.4,70.2,4.2],['SERIAL',2.2,96.3,7],['REMOTE',2.2,96.3,4.2],['REMOTE',2.4,170.6,19.1],['SIGNAL',2,17,6.4],['GND',2,18.5,3.9]])A(rt(s,h,x,y));
  A(Q(box(4.6,.3,.1,k.mat(rk)),44.6,4.8,.05));for(let i=0;i<3;i++)A(Q(box(1.2,.3,.1,k.mat(rk)),42.9+i*1.7,3.7,.05));
  /* sign of the plug: minus outside, plus inside */
  A(Q(ring(1.6,1.1,.08,k.mat(rk)),42,17.7,.04));A(Q(cyl(.5,.08,k.mat(rk),16),42,17.7,.04));for(const [x,l] of [[38.6,1],[45.3,1]])A(Q(box(2.6,.25,.08,k.mat(rk)),x,17.7,.04));for(const x of [37.3,46.7]){const o=k.frame(2.4*U,2.4*U,.08*U,.25*U,.05*U,k.mat(rk));o.rotation.z=PI/4;A(Q(o,x,17.7,.04));A(Q(box(1.1,.25,.08,k.mat(rk)),x,17.7,.04));if(x>40)A(Q(box(.25,1.1,.08,k.mat(rk)),x,17.7,.04))}
  A(Q(box(.3,2.2,.08,k.mat(rk)),16.1,11,.04));A(Q(box(3.4,.3,.08,k.mat(rk)),16.1,9.9,.04));for(const x of [14.9,16.2,17.5]){const o=box(.3,2,.08,k.mat(rk));o.rotation.z=-.3;A(Q(o,x-.3,9,.04))}
  for(const [x,y] of [[8.6,79],[42.3,74.8],[24.5,59],[42.5,46],[24.5,30],[74.6,58],[74.6,40],[109.5,59.8],[8.6,5.8],[51.3,7],[110.6,7],[151.8,77.8],[203.6,79],[203.6,5.8]])A(Q(screwN(),x,y));for(const y of [58,40])A(Q(ring(1.35,.85,.3,metD),85.7,y));P('rear',g,{zoom:15})}
 const bnc=(id,x,y)=>{const g=G0(),o=grp();o.add(ring(7,4.8,.9,nick));put(o,cyl(4.8,10.5,met),0,0,0);put(o,cyl(3.8,.2,blk),0,0,10.4);put(o,ring(2.2,1.6,.6,white),0,0,10.5);put(o,cyl(.6,.9,gold,12),0,0,10.5);const p=cyl(1,12,met,12);p.rotation.x=PI/2;put(o,p,0,6,7.4);g.attach(Q(o,x,y));if(id=='comp'){P(id,g,{zoom:7});return}P(id,g,{zoom:5})};
 bnc('linein',53.5,67);bnc('lineout',53.5,38);bnc('comp',79.7,67.1);bnc('comp',79.7,48.9);bnc('comp',79.7,31);
 const din=(id,x,y)=>{const g=G0(),o=grp();o.add(ring(8.3,6.2,2.4,k.mat('#141517',{roughness:.45})));put(o,cyl(6.3,1,blk),0,0,0);put(o,ring(6.1,5.2,1.8,met),0,0,0);put(o,cyl(5,1.3,k.mat('#26272a')),0,0,0);for(const [a,b] of [[-1.9,2.8],[1.1,3.3],[-1.9,-2.8],[1.1,-3.3]])put(o,box(1.3,1.3,.1,k.mat('#000000')),a,b,1.35);put(o,box(1.5,3,.1,k.mat('#000000')),3.4,0,1.35);g.attach(Q(o,x,y));P(id,g,{zoom:5})};din('ycin',33.3,66.9);din('ycout',33.3,38);
 const rca=(id,x,y)=>{const g=G0(),o=grp();o.add(cyl(6.1,.8,nick));put(o,cyl(4.2,7.4,met),0,0,0);put(o,cyl(3.4,.3,blk),0,0,7.3);put(o,cyl(1.7,.2,k.mat('#000000'),16),0,0,7.6);g.attach(Q(o,x,y));P(id,g,{zoom:5})};rca('ain1',102.6,66.8);rca('ain2',116.5,66.8);rca('aout1',102.6,52.8);rca('aout2',116.5,52.8);
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(22,13.7,.5,1.8,k.mat('#121416',{roughness:.5}),.1),151.9,66.8));A(Q(rb(17.8,6.4,1.6,.8,met,.15),151.9,68.4));const sh=rp([[-7.8,2.4,.3],[7.8,2.4,.3],[7.8,-.7,.5],[6.6,-1.5,.4],[5,-2.6,.3],[-5,-2.6,.3],[-6.6,-1.5,.4],[-7.8,-.7,.5]]);A(Q(k.ext(sh,.2*U,k.mat('#000000'),0),151.9,68.6,1.6));A(Q(box(12.4,.9,.5,key),151.9,68.7,1.7));A(Q(txt('HDMI  OUT',2.2,{color:'#e8edef'}),151.9,62.7,.56));P('hdmi',g,{zoom:5.5})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(rp([[-10,2.7,.3],[-7.9,2.7,.3],[-5,5.3,.3],[5.4,5.3,.3],[8,2.7,.3],[10,2.7,.3],[10,-2.4,.3],[8,-2.4,.3],[5.4,-5.2,.3],[-5,-5.2,.3],[-7.9,-2.4,.3],[-10,-2.4,.3]]),1*U,k.mat('#17191b',{roughness:.5}),.15*U),70.3,13));const o=[[-5.9,1.6,.4],[-3.8,3.6,.5],[5.4,3.6,.5],[5.4,-3.6,.5],[-3.8,-3.6,.5],[-5.9,-1.6,.4]],s=rp(o);s.holes.push(rp(o.map(([x,y])=>[x*.86,y*.82,.3]).reverse(),PT()));A(Q(k.ext(s,1.7*U,met,0),70.3,13));A(Q(k.ext(rp(o.map(([x,y,r])=>[x*.86,y*.82,.3])),1.1*U,k.mat('#000000'),0),70.3,13));A(Q(rb(6.6,2,1.7,.2,k.mat('#26272a'),0),70.3,13));P('ieee',g,{zoom:5})}
 {const g=G0(),o=grp();o.add(ring(4.6,3.1,1.6,k.mat('#16171a',{roughness:.45})));put(o,cyl(3.2,.3,k.mat('#000000')),0,0,0);put(o,cyl(.9,1.5,met,16),0,0,0);g.attach(Q(o,42,10.6));P('dc',g,{zoom:4.5})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(rp([[-4.4,-8.4,.4],[-4.4,7.2,.4],[-2.4,8.3,1],[2.4,8.3,1],[4.4,7.2,.4],[4.4,-8.4,.4]]),.8*U,nick,.1*U),27,11.8));A(Q(box(7.4,.3,.2,metD),27,11.4,.8));A(Q(screwN(3.1),27,15.5,.8));P('clamp',g,{zoom:5})}
 {const g=G0();g.attach(Q(screwN(3.2),16.1,15.6));P('gnd',g,{zoom:4})}
 {const g=G0(),o=grp();o.add(ring(2.9,1.7,1.4,k.mat('#17181a',{roughness:.4})));put(o,cyl(1.8,.1,k.mat('#000000')),0,0,0);g.attach(Q(o,96.6,14.6));P('serial',g,{zoom:4})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(33,17.8,.6,.6,k.mat('#959da2',{roughness:.5}),.1),131.5,12.9));for(const x of [121.6,141.3])A(Q(rb(4.6,3.4,.1,1.2,k.mat('#5d6467'),0),x,7.9,.6));A(Q(screwN(3.1),131.6,7.9,.6));P('service',g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(rp([[-9.6,-3.8,2],[-8.4,5.5,2],[8.4,5.5,2],[9.6,-3.8,2],[7.6,-5.4,1.6],[-7.6,-5.4,1.6]]),.8*U,nick,.1*U),173.2,10.8));A(Q(k.ext(rp([[-7.9,-2.9,1.2],[-7,3.9,1.2],[7,3.9,1.2],[7.9,-2.9,1.2],[6.9,-3.9,1],[-6.9,-3.9,1]]),5*U,met,.2*U),173.2,10.8));A(Q(k.ext(rp([[-7.2,-2.6,1],[-6.4,3.3,1],[6.4,3.3,1],[7.2,-2.6,1],[6.3,-3.3,.8],[-6.3,-3.3,.8]]),.1*U,k.mat('#101214'),0),173.2,10.8,5.02));for(let i=0;i<9;i++){const t=i<4;A(Q(cyl(.5,.05,k.mat('#8a7440'),12),173.2+(t?i*2.74-4.1:(i-4)*2.74-5.5),t?12.3:9.4,5.12))}for(const x of [160.9,185.8]){A(Q(k.cyl(3*U,1.2*U,nick,{seg:6}),x,10.8));A(Q(ring(1.9,1.1,4.6,met),x,10.8,.6));A(Q(cyl(1.1,.1,blk,18),x,10.8,.8))}P('remote',g,{zoom:5.5})}
 {const g=G0(),A=o=>(g.attach(o),o),cx=187.6,cy=64,arc=(a0,a1)=>{const L=[],n=18,e=.1;for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*PI/180;L.push([Math.cos(a)*12,Math.sin(a)*12])}for(let i=n;i>=0;i--){const a=(a0+e*60+(a1-a0-e*120)*i/n)*PI/180;L.push([Math.cos(a)*7.5,Math.sin(a)*7.5])}const o=k.ext(pts(L),.12*U,k.mat('#070809'),0);A(Q(o,cx,cy,0))};arc(76,178);arc(196,284);arc(-52,62);for(const [x,y] of [[177.8,74],[197.6,54]])A(Q(screwN(2.2),x,y));P('fan',g,{zoom:6})}
 {const g=G0();for(const x of [12.2,16.4])for(const y of [70.5,65.5,60.6,56.1,51.2])g.attach(Q(cyl(1.25,.1,k.mat('#0a0b0c'),20),x,y));P('vent',g,{zoom:5})}
}
