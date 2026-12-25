/* 3D model of the JVC KA-EN200G. Scale: 1 unit = 8 mm.
   Outer size from the specifications (88 x 39.8 x 8.4 mm). Everything on it measured from JVC's product photo.
   x goes to the right along the 88 mm, y up along the 39.8 mm, z back from the labelled face. */
const U=1/8;
const LOOK={grip:[-.6,.25,1],end:[-1,.12,.25],lip:[-.8,.4,1],tip:[.8,.3,1],label:[.1,.1,1],stripe:[-.3,.1,1]};
function buildEN2(k){
 const T=k.T,PI=Math.PI,root=k.group(null,0,0,0),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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


 const X=v=>v-44,Z=8.4,G0=()=>{const g=new T.Group;root.add(g);return g},ink2='#b3b5b6';
 const smooth=DK('#141517',.42),red=DK('#c1272d',.45);
 /* outline in x-y, extruded through the thickness */
 const pl=(p,z1,z2,m,b=.3)=>slab(rp(p),z1,z2,m,b);
 {const g=G0(),A=o=>g.attach(o),n=[[X(2.2),-18.9],[X(83.5),-18.9],[X(83.5),18.9],[X(2.2),18.9]];A(pl(n,0,Z,body,.35));P('body',g,{zoom:9})}
 /* octagonal outer end with a slope to the body */
 {const g=G0(),A=o=>g.attach(o);const oct=(x,h,e,f)=>[[x,h-e,0],[x,h,f],[x,h,Z-f],[x,h-e,Z],[x,-h+e,Z],[x,-h,Z-f],[x,-h,f],[x,-h+e,0]];
  A(solid([oct(X(.3),19.7,2.7,2.3),oct(X(1.6),19.9,2.7,2.3),oct(X(2.6),18.9,1.7,1.7)],body));A(solid([oct(X(0),19.4,2.7,2.3),oct(X(.3),19.7,2.7,2.3)],body));P('lip',g,{zoom:6})}
 {const g=G0(),t=txt('STREAMING',2.7,{color:ink2});t.rotation.z=-PI/2;const w=new T.Group;w.add(t);g.attach(sx(w,X(-.06),0,Z/2,-1));P('end',g,{zoom:6})}
 /* sunk area with a step at the outer end */
 {const g=G0(),A=o=>g.attach(o);A(F(rb(5.3,18,.3,.7,key,.1),X(3.95),-.1,.1));A(F(box(.25,17.4,.1,blk),X(1.7),-.1,-.32));P('grip',g,{zoom:5})}
 /* label */
 {const g=G0(),A=o=>g.attach(o);A(F(rb(72,33.4,.4,1.2,smooth,.1),X(45.8),0,-.02));A(F(txt('JVC',4.6,{w:800,color:ink2}),X(20.9),11.2,-.5));A(F(txt('STREAMING ADAPTER',3,{color:ink2}),X(58.3),11.3,-.5));A(F(txt('H.265/HEVC',5.8,{w:400,color:ink2}),X(58),-10.6,-.5));P('label',g,{zoom:9})}
 {const g=G0();g.attach(F(box(.9,33.2,.12,red),X(10.4),0,-.42));P('stripe',g,{zoom:7})}
 /* inner end: a separate piece behind a seam, corners cut */
 {const g=G0(),A=o=>g.attach(o);A(F(box(.5,37,7.6,blk),X(83.6),0,4.2));const q=(x,h,e)=>[[x,h-.4,e],[x,h,e+.4],[x,h,Z-e-.4],[x,h-.4,Z-e],[x,.4-h,Z-e],[x,-h,Z-e-.4],[x,-h,e+.4],[x,.4-h,e]];A(solid([q(X(83.85),18.9,0),q(X(87),18.9,0)],body));A(solid([q(X(87),18.9,0),q(X(88),17.9,.3)],body));P('tip',g,{zoom:6})}
}
