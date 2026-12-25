/* 3D model of the JVC BR-DV6000. Scale: 1 unit = 20 mm.
   Measured in millimetres from the front, rear and dimension drawings of JVC's instructions LLT0033-001C-H (212 x 88 x 327 mm). Colours of the front and case from a product photo; the rear colour is not known.
   x goes to the right as seen from the front, y up from the bottom of the case, z back from the front. */
const U=1/20;
const LOOK={slot:[0,.35,1],sidescrew:[1,.2,.4],top:[.25,1,.5],feet:[.2,-1,.3]};
for(const i of 'linein lineout monout compin compout syncin tcin tcout ycin ycout ain aout amon ieee dc clamp gnd serin serout timer remote1 remote2 fan slotcover rear'.split(' '))LOOK[i]=/remote1|fan|slotcover|timer|amon/.test(i)?[.25,.2,-1]:i=='rear'?[0,.15,-1]:[-.2,.2,-1];
function buildDV6000(k){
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


 const case_=DK('#101113',.88),pan=DK('#242728',.6),pan2=DK('#1d2021',.62),cross_=DK('#5d5e68',.6),btn=DK('#1f242b',.45),mbtn=DK('#646b74',.5),glass=k.mat('#0a0b0d',{roughness:.2,metalness:0,envMapIntensity:.45}),slotM=DK('#08090a',.8),rearM=k.mat('#a3abb0',{roughness:.55,metalness:.05,envMapIntensity:.5}),rk='#17191b',cyan='#45d0ee',blue='#2f7fd6',W='#eceff0',white=k.mat('#e6e9ea',{roughness:.6}),nick=k.mat('#c2c5c4',{metalness:.8,roughness:.32});
 const Q=(o,r,y,d=0)=>G(o,r-212,y,326.2+d),G0=()=>{const g=new T.Group;root.add(g);return g},on=st=>st.dk&&st.dk.pw,grp=()=>new T.Group;
 const pl=(p,z1,z2,m,b=.2)=>slab(rp(p),z1,z2,m,b);
 const screwN=(r=3.2)=>{const g=grp();g.add(cyl(r,1.1,nick,28));for(const [w,h] of [[r*1.1,r*.26],[r*.26,r*1.1]])put(g,box(w,h,.15,k.mat('#3a3d3f')),0,0,1.12);g.rotation.z=.2;return g};
 /* flat drawing in the plane of the front */
 const icon=(id,c)=>{const g=grp(),m=new T.MeshBasicMaterial({color:c,toneMapped:false}),f=(p)=>{const s=pts(p),o=new T.Mesh(new T.ShapeGeometry(s),m);o.userData.ink=1;g.add(o)},tri=(x,s,d)=>f(d=='h'?[[x-s,1.6],[x+s,0],[x-s,-1.6]]:[[x-1.8,-s*.8],[x+1.8,-s*.8],[x,s*.8]]);
  if(id=='rec'){const o=new T.Mesh(new T.CircleGeometry(1.75*U,28),m);o.userData.ink=1;g.add(o)}if(id=='adub'){for(const s of [1,-1]){const o=new T.Mesh(new T.CircleGeometry(1.75*U,24,s>0?.12:PI+.12,PI-.24),m);o.userData.ink=1;g.add(o)}}if(id=='play')tri(0,1.9,'h');if(id=='pause'){f([[-1.6,1.5],[-.4,1.5],[-.4,-1.5],[-1.6,-1.5]]);f([[.4,1.5],[1.6,1.5],[1.6,-1.5],[.4,-1.5]])}if(id=='stop')f([[-1.5,1.5],[1.5,1.5],[1.5,-1.5],[-1.5,-1.5]]);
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
  A(F(txt('JVC',5.8,{w:800,color:W}),22.4,75.4,-.05));A(F(txt('OPERATE',2.2,{color:W}),183.6,68.7,-.05));
  const t=grp();put(t,box(4.6,2.6,.1,k.mat('#c9ced2')),0,0,0);put(t,box(4.2,2.2,.12,pan),0,0,0);for(const x of [-1,1])put(t,ring(.75,.45,.15,k.mat('#c9ced2')),x,0,.02);A(F(t,181.9,76.7,0));P('upper',g,{zoom:15})}
 /* cassette slot */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(box(125.6,25,.5,slotM),106.2,74.6,20.4));for(const x of [43.2,169])A(sx(box(20,25,.3,pan2),x,74.4,10.5,1));A(F(box(125.4,1.2,19,pan2),106.2,62.6,11));
  /* lip above the slot, further forward in the middle */
  A(plan([[43.4,10],[62,10,8],[79,3.4,6],[133.4,3.4,6],[150,10,8],[168.8,10],[168.8,21.5],[43.4,21.5]],85.3,87.9,pan,.3));A(plan([[78.5,4],[133.5,4],[133.5,20],[78.5,20]],81.6,85.6,pan2,.3));
  /* flap */
  A(pl([[44.4,65],[44.4,79.5,1],[53.6,79.5],[54.4,80.5,.6],[74,80.5],[75,79.5],[137,79.5],[138,80.5],[157.6,80.5,.6],[158.4,79.5],[167.6,79.5,1],[167.6,65],[154,65],[154,71,1.2],[138.4,71,1.2],[138.4,65],[73.6,65],[73.6,71,1.2],[58,71,1.2],[58,65]],10,11.6,k.mat('#1a1b1e',{roughness:.35}),.2));
  A(pl([[84.6,79.3],[127.4,79.3],[121,73.1],[91,73.1]],9.6,10.4,DK('#55575d',.5),.1));for(const x of [49.7,78.5,133.7,162.2])A(F(box(.55,11.6,.1,blk),x,72.8,9.95));A(F(box(54.8,.5,.1,blk),106.1,66.6,9.95));P('slot',g,{zoom:11})}
 {const g=G0(),A=o=>(g.attach(o),o);for(const x of [66,146]){A(F(rb(15,8.4,9,.8,k.mat('#101113',{roughness:.4}),.3),x,66.4,14.5));A(F(box(13,.8,7,key),x,62.9,14))}P('guides',g,{zoom:9})}
 /* power button */
 {const g=G0(),A=o=>(g.attach(o),o);A(F(rb(14.1,11.2,.5,1.7,pan2,.2),197.8,73.1,.2));A(F(rb(11.4,9.4,.4,1,blk,.05),197.8,73.1,-.1));A(F(rb(10,8.2,2.1,.8,btn,.4),197.8,73.1,-.2));const r=new T.Mesh(new T.RingGeometry(1.45*U,1.8*U,32,1,PI*.68,PI*1.64),new T.MeshBasicMaterial({color:W,toneMapped:false}));r.userData.ink=1;A(F(r,197.8,72.9,-2.33));A(F(box(.35,2,.02,k.mat(W)),197.8,74.2,-2.33));P('operate',g,{zoom:5,press:.8*U})}
 {const g=G0();g.attach(F(led(4.2,1.3,d=>d.pw==null?OFFG:d.pw?GR:RD),197.8,80.2));P('opled',g,{zoom:4})}
 {const g=G0();g.attach(F(led(4.2,1.3,d=>!d.cas?OFFG:d.cas==2&&!d.bl?OFFG:GR),181.9,80.2));P('casled',g,{zoom:4})}
 /* menu buttons on the cross-shaped field */
 {const g=G0();const p=[[38.2,46.6],[38.2,57.6,1],[45.2,58.8],[52.2,57.6,1],[52.2,46.6],[67.7,46.6,1],[67,40.6],[67.7,34.5,1],[52.2,34.5],[52.2,23.9,1],[45.2,22.7],[38.2,23.9,1],[38.2,34.5],[22.7,34.5,1],[21.4,40.6],[22.7,46.6,1]];const o=pl(p,-.12,.4,cross_,0);g.attach(o);P('cross',g,{zoom:9});o.material.polygonOffset=false}
 for(const [id,x,y,t,ic] of [['menu',29.3,51.9,'MENU'],['disp',45.2,51.9,'DISP','up'],['reset',61.2,51.9,'RESET'],['searchm',29.3,40,'SEARCH –','left'],['set',45.2,40,'SET'],['searchp',61.2,40,'SEARCH +','right'],['hold',29.3,28,'HOLD'],['blank',45.2,28,'BLANK','down'],['cueup',61.2,28,'CUE UP']]){const g=G0(),A=o=>(g.attach(o),o);A(F(rb(7.9,4.5,.4,.6,blk,.05),x,y,-.05));A(F(rb(7,3.6,1.5,.5,mbtn,.3),x,y,-.1));if(ic)A(F(icon(ic,'#1fb6d6'),x,y,-1.64));A(F(txt(t,2.15,{color:id=='menu'?cyan:W}),x,y+4.35,-.16));P(id,g,{zoom:5,press:.6*U})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(txt('Mini',1.6,{color:W}),7.4,56,-.05));A(F(txt('DV',3,{w:700,color:W}),12.4,54.8,-.05));A(F(txt('DV',3,{w:700,color:W}),12.4,47.9,-.05));P('marks',g,{zoom:6})}
 /* headphones */
 for(const [id,y] of [['mic',28.5],['phones',13.6]]){const g=G0(),A=o=>(g.attach(o),o);A(F(ring(2.8,1.7,.8,k.mat('#17181a',{roughness:.35})),11.8,y,0));A(F(cyl(1.7,.05,k.mat('#000000')),11.8,y,-.02));if(id=='mic')A(F(txt('MIC',2.15,{color:W}),11.8,33.7,-.05));else{A(F(box(.35,3,.04,white),11.8,19.1,0));A(F(box(11.4,.35,.04,white),17.3,20.5,0))}P(id,g,{zoom:4})}
 const knob=(id,x,ink_,ch)=>{const g=G0(),A=o=>(g.attach(o),o),o=k.knob(3.4*U,5.4*U,{m:k.mat('#141517',{roughness:.55}),n:24,mark:0});put(o,box(.6,2,.1,white),0,2,5.4);A(F(o,x,13.6));for(let i=0;i<11;i++){const a=(-150+i*30)*PI/180;A(F(cyl(.28,.05,white,10),x+Math.sin(a)*4.75,13.6+Math.cos(a)*4.75,0))}for(const [t,xx,yy] of ink_)A(F(txt(t,2.15,{color:W}),xx,yy,-.05));if(ch!=null)k.screens.push(st=>{const l=st.dk&&st.dk.lev?st.dk.lev[ch]:0;o.rotation.z=-l*.45});P(id,g,{zoom:4.5,press:0})};
 knob('phvol',29.3,[['PHONES',29.7,20.5]]);knob('lev1',45.2,[['CH-1/3',45,7.5],['REC  LEVEL',53.2,20.5]],0);knob('lev2',61.2,[['CH-2/4',61.1,7.5]],1);
 /* LCD */
 {const g=G0(),A=o=>(g.attach(o),o),fr=(w,h,r0,w2,h2,r2,z1,z2,m,b)=>{const q=(x,y,a,c,rr)=>[[x-a/2,y-c/2,rr],[x-a/2,y+c/2,rr],[x+a/2,y+c/2,rr],[x+a/2,y-c/2,rr]],s=rp(q(106.05,31.35,w,h,r0));s.holes.push(rp(q(106.05,31.3,w2,h2,r2).reverse(),PT()));return A(slab(s,z1,z2,m,b))};
  A(F(rb(68.9,56,.3,3.6,blk,.05),106.05,31.35,.05));fr(67.6,54.7,3,55.6,40.7,1.6,-2.1,.4,k.mat('#3a3f40',{roughness:.45,metalness:.1,envMapIntensity:.6}),.5);fr(55.3,40.4,1.5,51.2,38.3,.6,-1.2,0,k.mat('#9ca1a2',{roughness:.4,metalness:.35,envMapIntensity:.6}),.35);
  A(F(txt('PROFESSIONAL',1.75,{color:W}),101,53.7,-2.15));A(F(txt('DV',4,{w:800,color:W}),113.4,54.7,-2.15));A(F(txt('BR-DV6000',2.6,{w:600,color:W}),106,8.1,-2.15));P('window',g,{zoom:9})}
 {const g=G0(),A=o=>(g.attach(o),o);A(F(k.screen(50.6*U,37.7*U,960,(c,w,h,st)=>{const d=st.dk;drawLcd(c,w,h,!d?LCD0:d.pw&&d.lcd?d.lcd:{off:1})}),106.05,31.3,-.4));P('lcd',g,{zoom:7})}
 /* tape buttons */
 for(const [y,l] of [[46.95,[157.8,173.8]],[28.5,[157.8]]]){root.add(F(rb(61.8,10.9,.35,1.6,DK('#0c0d0f',.8),.1),173.9,y,.1));const g=G0();for(const x of l)g.attach(F(rb(2.6,9.4,1.8,.8,DK('#3a3f42',.5),.6),x,y,0));if(y>40)P('ribs',g,{zoom:6});else k.part('ribs',g,{zoom:6})}
 for(const [id,x,y,t,c] of [['adub',149.9,46.95,'A.DUB','#e8412f'],['rec',165.8,46.95,'REC','#e8412f'],['play',181.7,46.95,'PLAY',W],['pause',197.6,46.95,'PAUSE',W],['eject',149.9,28.5,'EJECT',blue],['rew',165.8,28.5,'REW',W],['stop',181.7,28.5,'STOP',blue],['ff',197.6,28.5,'FF',W]]){const g=G0(),A=o=>(g.attach(o),o);A(F(rb(10.3,8.3,2.6,.7,btn,.45),x,y,-.2));A(F(icon(id,c),x,y,-2.85));A(F(txt(t,2.3,{color:W}),x,y+(y>40?9.65:9.95),-.05));A(F(led(4.1,1.2,d=>d.pw&&d.led&&d.led[id]?(/rec|adub/.test(id)?RD:GR):OFFG),x,y+6.95));P(id,g,{zoom:5,press:.9*U})}
 /* slide switches */
 const sw=(id,x,y0,n,labs,title,key_)=>{const g=G0(),A=o=>(g.attach(o),o),h=16.2-y0,cy=(16.2+y0)/2;A(F(rb(4.1,h,.25,.4,blk,.05),x,cy,0));const nub=grp();nub.add(rb(3.3,4,1.7,.4,k.mat('#3a3e42'),.2));for(let i=-2;i<3;i++)put(nub,box(2.9,.18,.12,key),0,i*.65,1.75);A(F(nub,x,cy,0));
  const base=nub.position.y,sp=(h-4.6)/2;k.screens.push(st=>{const i=st.dk&&st.dk.sw?st.dk.sw[key_]:1;nub.position.y=base+(n==2?(i?-1:1):1-i)*sp*U});labs.forEach(([t,xx,yy])=>A(F(txt(t,1.75,{color:W,align:'right'}),xx,yy,-.05)));title.forEach(([t,xx,yy])=>A(F(txt(t,2,{color:W}),xx,yy,-.05)));P(id,g,{zoom:5})};
 sw('counterSw',149.4,7.1,3,[['CTL',146.9,14.8],['TC',146.9,11.8],['UB',146.9,8.6]],[['COUNTER',149.8,18.4]],'c');
 sw('monSw',162.4,7.1,3,[['L',159.9,14.8],['MIX',159.9,11.6],['R',159.9,8.6]],[['MONITOR',162.8,18.4]],'m');
 sw('outSw',175.3,7.1,3,[['CH-1/2',172.8,14.8],['MIX',172.8,11.6],['CH-3/4',172.8,8.6]],[['OUTPUT',175.8,18.4],['AUDIO',169.3,20.8]],'o');
 for(const s of [-1,1]){root.add(F(box(2.8,.3,.04,white),169.3+s*5.4,20.9,0));root.add(F(box(.3,1.2,.04,white),169.3+s*6.65,20.4,0))}
 sw('inputSw',188.2,7.1,3,[['DV',185.6,14.8],['LINE',185.6,11.6],['Y/C',185.6,8.6],['(CPN)',185.6,6.3]],[['INPUT',188.4,20.8],['SELECT',188.4,18.4]],'n');
 sw('remoteSw',201.2,9.2,2,[],[['REMOTE',201.8,18.4],['LOCAL',201.9,6.9]],'r');

 /* ---------- rear ---------- */
 const rt=(s,h,x,y,c=rk,o={})=>Q(txt(s,h,{color:c,...o}),x,y,.06);
 const RK=k.mat(rk);
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(203.6,82.5,1.2,.4,rearM,.1),106,42.4,-1.2));A(Q(box(203.8,1.2,2.5,rearM),106,.7,-2));
  const ln=(...p)=>{for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],l=Math.hypot(c-a,d-b),o=box(l+.35,.35,.08,RK);o.rotation.z=Math.atan2(d-b,c-a);A(Q(o,(a+c)/2,(b+d)/2,.05))}};
  ln([28.6,76.5],[16,76.5],[16,27]);ln([39,76.5],[59.3,76.5]);ln([43.4,76.5],[43.4,49.3]);ln([81.2,76.5],[99.3,76.5],[99.3,70.5]);A(Q(k.frame(21.8*U,3.4*U,.08*U,.3*U,1*U,RK),70.3,76.7,.02));
  for(const y of [67.2,49.2])ln([52.2,y],[y>60?99.3:98.8,y],[y>60?99.3:98.8,y>60?64.5:51.5]);for(const x of [33.7,52.2,70.5,88.9])ln([x,60.5],[x,56]);ln([64.8,61.2],[70.5,58.4]);ln([83.2,61.2],[88.9,58.4]);ln([50.4,58.2],[52.2,58.2]);
  ln([33.7,67.2],[25.4,67.2],[25.4,64.6]);ln([25.4,61.3],[25.4,58.8],[20,58.8]);ln([33.7,49.2],[25.4,49.2],[25.4,44.8]);ln([25.4,41.4],[25.4,34.8],[20,34.8]);ln([33.7,31.2],[25.4,31.2],[25.4,27.4]);
  ln([46,22.6],[43.4,22.6],[43.4,40.4],[60.4,40.4],[60.4,22.6],[58,22.6]);ln([72.2,22.6],[60.8,22.6],[60.8,40.4],[98.9,40.4],[98.9,22.6],[88,22.6]);
  ln([110.8,53.5],[101.5,53.5],[101.5,21.5],[116.6,21.5],[116.6,6.5],[127.4,6.5]);ln([122,53.5],[132.2,53.5],[132.2,49.2]);ln([108.6,43.2],[132.4,43.2],[132.4,42.4]);ln([108.6,29.3],[132.4,29.3],[132.4,30]);ln([124.4,15.3],[132,15.3],[132,11]);
  ln([73.6,14.8],[73.6,6.6],[74.6,6.4]);ln([86.6,14.8],[86.6,6.6],[85.6,6.4]);ln([15.8,15.8],[15.8,10]);ln([14.2,10],[17.6,10]);for(const x of [14.2,15.8,17.4])ln([x,10],[x-.7,8.2]);
  for(const [s,h,x,y] of [['VIDEO',2.4,33.7,76.5],['LINE',2.2,26,74],['Y/C',2.2,12,70.3],['IN',2.2,25.6,63],['OUT',2.2,25.6,43.2],['MONITOR',2.2,22.4,25.9],['OUT',2.2,25.6,23.1],['COMPONENT',2.5,70.3,76.7],['Y',2.2,48.8,58.2],['R-Y',2.2,62.4,61.7],['B-Y',2.2,80.7,61.7],['IN',2.2,99.2,62.5],['OUT',2.2,98.2,53.4],['SYNC IN',2.3,52,22.6],['TIME CODE',2.3,80,22.6],['IN',2.1,63.4,24.6],['OUT',2.1,95.6,24.6],['DV',2.1,60.8,8.9],['IN/OUT',2.1,60.8,6.3],['IN',2,71.2,19.2],['OUT',2,90.7,19.2],['SERIAL',2.1,80.2,7.2],['REMOTE',2.1,80.2,4.6],['OFF',2.1,101.7,17],['REC',2.1,94.2,12.4],['PLAY',2.1,109.4,12.4],['TIMER',2.1,101.7,7.1],['REMOTE2',2.3,114.5,76.4],['AUDIO',2.4,116.3,54],['CH1/3',2.2,108.6,51],['CH2/4',2.2,124.5,51],['IN',2.1,132.6,40.9],['OUT',2.1,133.8,31.5],['MONITOR',2.1,132,8.5],['OUT',2.1,132,5.7],['REMOTE1',2.1,155.6,4.7],['SIGNAL',2,16.6,6.6],['GND',2,18.3,4.1],['DC12V',2.1,38,4.4]])A(rt(s,h,x,y));
  ln([42.1,4.8],[46.4,4.8]);for(let i=0;i<3;i++)A(Q(box(1.1,.3,.08,RK),42.6+i*1.65,3.8,.05));
  /* sign of the plug: minus outside, plus inside */
  A(Q(ring(1.6,1.1,.08,RK),41.7,17.9,.04));A(Q(cyl(.5,.08,RK,16),41.7,17.9,.04));for(const x of [39.5,43.9])A(Q(box(1.6,.25,.08,RK),x,17.9,.04));for(const x of [37,46.5]){const o=k.frame(2.5*U,2.5*U,.08*U,.25*U,.05*U,RK);o.rotation.z=PI/4;A(Q(o,x,17.9,.04));A(Q(box(1.1,.25,.08,RK),x,17.9,.04));if(x>40)A(Q(box(.25,1.1,.08,RK),x,17.9,.04))}
  /* small marks above the round connectors, and the arrows at the screws */
  const mark=(x,y,s=.7)=>{const o=k.ext(pts([[-s,s*.8],[s,s*.8],[0,-s*.8]]),.05*U,RK,0);A(Q(o,x,y,.04))};mark(8.9,67);mark(8.9,43);mark(60.8,18.6);mark(114.5,73.5);const arr=(x,y,a)=>{const o=k.ext(pts([[-.6,1.8],[.6,1.8],[.6,0],[1.3,0],[0,-1.8],[-1.3,0],[-.6,0]]),.05*U,RK,0);o.rotation.z=a;A(Q(o,x,y,.04))};arr(8.3,12,0);arr(203.7,12,0);arr(203.7,74,PI);
  for(const [x,y] of [[8.3,79.7],[8.3,6.4],[203.7,79.7],[203.7,6.4]]){A(Q(ring(3.5,3.1,1.3,nick),x,y));A(Q(screwN(3.1),x,y))}
  for(const [x,y] of [[20,71],[11.8,49.4],[20,47],[11.8,25.4],[101.5,36.2],[131.4,36.2],[131.4,22.2],[51.3,6.8],[110.7,6.8],...[38.8,57.2,75.5,94].flatMap(x=>[[x,58.2],[x,40.2]])])A(Q(screwN(3.1),x,y));for(const x of [27.8,46.2,64.6,83])for(const y of [58.2,40.2])A(Q(ring(1.35,.85,.3,metD),x,y));for(const [x,y] of [[121.5,71.2],[107.4,57.1]])A(Q(screwN(2.2),x,y));P('rear',g,{zoom:15})}
 const bnc=(id,x,y)=>{const g=G0(),o=grp();o.add(ring(6.9,4.7,.9,nick));put(o,cyl(4.7,10.5,met),0,0,0);put(o,cyl(3.7,.2,blk),0,0,10.4);put(o,ring(2.2,1.6,.6,white),0,0,10.5);put(o,cyl(.6,.9,gold,12),0,0,10.5);const p=cyl(1,11.6,met,12);p.rotation.x=PI/2;put(o,p,0,5.8,7.4);g.attach(Q(o,x,y));P(id,g,{zoom:/comp/.test(id)?8:5})};
 bnc('linein',33.7,67.2);bnc('lineout',33.7,49.2);bnc('monout',33.7,31.2);for(const x of [52.2,70.5,88.9]){bnc('compin',x,67.2);bnc('compout',x,49.2)}bnc('syncin',52.2,31.2);bnc('tcin',70.5,31.2);bnc('tcout',88.9,31.2);
 const din=(id,x,y)=>{const g=G0(),o=grp();o.add(ring(8.2,6.1,2.4,k.mat('#141517',{roughness:.45})));put(o,cyl(6.2,1,blk),0,0,0);put(o,ring(6,5.1,1.8,met),0,0,0);put(o,cyl(5,1.3,k.mat('#26272a')),0,0,0);const pin=(w,h,x,y,a)=>{const q=box(w,h,.1,k.mat('#000000'));q.rotation.z=a;put(o,q,x,y,1.35)};for(const [a,b] of [[1.6,3.1],[3.3,.8],[-3.1,-1.5],[-.5,-3]])pin(1.3,1.3,a,b,PI/4);pin(3,1.4,-2.4,2.7,PI/4);g.attach(Q(o,x,y));P(id,g,{zoom:5})};din('ycin',15.8,60.1);din('ycout',15.8,36.2);
 const rca=(id,x,y)=>{const g=G0(),o=grp();o.add(cyl(5.9,.8,nick));put(o,cyl(4.1,7.4,met),0,0,0);put(o,cyl(3.3,.3,blk),0,0,7.3);put(o,cyl(1.7,.2,k.mat('#000000'),16),0,0,7.6);g.attach(Q(o,x,y));P(id,g,{zoom:id=='amon'?5:6.5})};rca('ain',108.6,43.2);rca('ain',124.4,43.2);rca('aout',108.6,29.3);rca('aout',124.4,29.3);rca('amon',124.4,15.3);
 {const g=G0(),A=o=>(g.attach(o),o),n=[[-3.7,2.7,.4],[-1.1,2.7,.2],[-.8,2,.2],[.8,2,.2],[1.1,2.7,.2],[3.7,2.7,.4],[3.7,-2.7,.4],[-3.7,-2.7,.4]],s=rp(n);s.holes.push(rp(n.map(([x,y])=>[x*.82,y*.78,.2]).reverse(),PT()));A(Q(k.ext(s,1.2*U,met,0),60.8,14.4));A(Q(rb(6.6,4.6,.15,.3,k.mat('#000000'),0),60.8,14.4,.05));A(Q(rb(3.6,1.2,.9,.1,k.mat('#26272a'),0),60.8,14.2));P('ieee',g,{zoom:5})}
 {const g=G0(),o=grp();o.add(ring(3.2,2.4,1.4,k.mat('#16171a',{roughness:.45})));put(o,cyl(2.5,.3,k.mat('#000000')),0,0,0);put(o,ring(1.5,.6,1.2,met),0,0,0);g.attach(Q(o,41.7,10.9));P('dc',g,{zoom:4.5})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(k.ext(rp([[-4.5,-8.3,.3],[-4.5,7.1,.4],[-2.4,8.4,1],[2.4,8.4,1],[4.5,7.1,.4],[4.5,-8.3,.3]]),.8*U,nick,.1*U),26.7,12.1));A(Q(screwN(3.1),26.8,15.8,.8));P('clamp',g,{zoom:5})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(ring(3.5,3.1,1.3,nick),15.8,15.8));A(Q(screwN(3.1),15.8,15.8));P('gnd',g,{zoom:4})}
 for(const [id,x] of [['serin',73.6],['serout',86.6]]){const g=G0(),o=grp();o.add(ring(2.8,1.7,1.4,k.mat('#17181a',{roughness:.4})));put(o,cyl(1.8,.1,k.mat('#000000')),0,0,0);g.attach(Q(o,x,14.8));P(id,g,{zoom:4})}
 {const g=G0(),A=o=>(g.attach(o),o);A(Q(rb(8.4,4.6,.35,.3,blk,.05),101.4,12.35));const n=A(Q(rb(2.4,3.2,2,.25,white,.2),101.4,12.35)),b=n.position.clone(),e=Q(new T.Group,104.2,12.35),v=e.position.clone().sub(new T.Vector3().copy(Q(new T.Group,101.4,12.35).position));v.applyQuaternion(RE.quaternion);k.screens.push(st=>{const i=st.dk&&st.dk.sw?st.dk.sw.t:1;n.position.copy(b).addScaledVector(v,i-1)});P('timer',g,{zoom:4.5})}
 /* 12-pin JVC bus */
 {const g=G0(),A=o=>(g.attach(o),o),o=grp();o.add(ring(7.9,6.2,3,k.mat('#8d9193',{metalness:.6,roughness:.4})));put(o,cyl(6.3,1,blk),0,0,0);const L=[];for(let i=0;i<48;i++){const a=i/48*PI*2,q=Math.abs(((i+3)%8)-3.5)<1.5?4.35:4.95;L.push([Math.cos(a)*q,Math.sin(a)*q])}put(o,k.ext(pts(L),1.6*U,k.mat('#2a2c2f'),0),0,0,0);for(const [x,y] of [[-1,3],[1,3],[-3,1],[-1,1],[1,1],[3,1],[-3,-1],[-1,-1],[1,-1],[3,-1],[-1,-3],[1,-3]])put(o,cyl(.75,.1,k.mat('#b99a55'),14),x,y,1.62);put(o,box(3,1.4,1.7,blk),0,-5.2,0);put(o,box(.9,3,1.7,blk),5.7,0,0);g.attach(Q(o,114.5,64.1));P('remote2',g,{zoom:5})}
 /* 9-pin connector, upright, on its own plate */
 {const g=G0(),A=o=>(g.attach(o),o),X=145.8;A(Q(k.ext(rp([[-7.9,-19.3,1],[-4,-19.3,1],[-2.9,-22,1.6],[2.9,-22,1.6],[4,-19.3,1],[11,-19.3,1],[11,19.3,1],[4,19.3,1],[2.9,22,1.6],[-2.9,22,1.6],[-4,19.3,1],[-7.9,19.3,1]]),.6*U,k.mat('#959da2',{roughness:.5}),.1*U),X,28.3));for(const y of [47.7,8.8]){A(Q(ring(3.3,2.8,1.2,nick),X,y,.6));A(Q(screwN(2.8),X,y,.6))}
  const d=grp();put(d,k.ext(rp([[-9.7,-4.4,2],[-8.6,6.2,2],[8.6,6.2,2],[9.7,-4.4,2]].map(([x,y,q])=>[x,-y,q])),.8*U,nick,.1*U),0,.2,0);const w=(a,c)=>rp([[-8.1*a,-3.9*c,1.2],[-7.2*a,3.7*c,1.2],[7.2*a,3.7*c,1.2],[8.1*a,-3.9*c,1.2]]);put(d,k.ext(w(1,1),5*U,met,.2*U),0,.1,0);put(d,k.ext(w(.93,.87),.1*U,k.mat('#101214'),0),0,.1,5.02);for(let i=0;i<9;i++){const t=i<4;put(d,cyl(.5,.05,k.mat('#8a7440'),12),t?i*2.74-4.1:(i-4)*2.74-5.5,t?1.5:-1.4,5.12)}d.rotation.z=-PI/2;A(Q(d,X,28.4,.6));
  for(const y of [40.7,15.8]){A(Q(k.cyl(3*U,1.2*U,nick,{seg:6}),X,y,.6));A(Q(ring(1.9,1.1,4.6,met),X,y,1));A(Q(cyl(1.1,.1,blk,18),X,y,1.4))}P('remote1',g,{zoom:7})}
 {const g=G0(),A=o=>(g.attach(o),o),cx=143.9,cy=67.9,arc=(a0,a1)=>{const L=[],n=18;for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*PI/180;L.push([Math.cos(a)*12,Math.sin(a)*12])}for(let i=n;i>=0;i--){const a=(a0+6+(a1-a0-12)*i/n)*PI/180;L.push([Math.cos(a)*7.5,Math.sin(a)*7.5])}A(Q(k.ext(pts(L),.12*U,k.mat('#070809'),0),cx,cy,0))};arc(78,182);arc(198,286);arc(-50,62);for(const [x,y] of [[133.9,77.6],[153.8,57.7]])A(Q(screwN(2.2),x,y));P('fan',g,{zoom:6})}
 {const g=G0(),A=o=>(g.attach(o),o),S=k.mat('#98a0a5',{roughness:.5,metalness:.05,envMapIntensity:.5});A(Q(rb(38.4,66.2,.5,.4,S,.1),180.5,42.9));A(Q(rb(35.9,81.2,1,2,S,.15),180.5,42.9));for(const y of [79.6,5.9]){A(Q(screwN(3.1),180.4,y,1));const o=k.ext(pts([[-.6,1.8],[.6,1.8],[.6,0],[1.3,0],[0,-1.8],[-1.3,0],[-.6,0]]),.05*U,RK,0);o.rotation.z=-PI/2;A(Q(o,186,y,1.02))}P('slotcover',g,{zoom:9})}
}
