/* 3D model of the JVC KA-AS790G. Scale: 1 unit = 12 mm.
   Measured in millimetres from the drawings in JVC's instructions LST1195-001A (pages 5 and 8). Colours and the power wire from a press photo.
   x goes to the right as seen from the camera side, y up from the bottom, z from the tip of the hook to the battery side. */
const U=1/12;
const LOOK={hook:[-.2,.8,.9],asi:[-1,.12,.4],link:[1,.12,.3],asiled:[1,.12,.3],power:[1,.12,.3],left:[-1,.2,.5],right:[1,.2,.5],wire:[.5,.25,1],store:[-.25,.1,-1],feet:[.4,.2,-1],top:[-.2,.9,-.4]};
function buildKa(k){
 const T=k.T,PI=Math.PI,root=k.group(null,-46*U,-62*U,28*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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

 const silver=k.mat('#b4b2ac',{metalness:.75,roughness:.38}),CX=49.2,cut=()=>rp([[12.4,2.2],[12.4,81],[29.6,81],[29.6,2.2]],PT());
 {const g=new T.Group;root.add(g);const A=o=>(g.attach(o),o);A(slab(rrect(CX,59.75,76.6,119.5,5),11.7,12.9,body,.3));A(slab(rrect(CX,59.75,76.2,119.1,5),12.8,13.2,blk));A(slab(rrect(CX,59.75,76.6,119.5,5),13.1,30,body));const h=rrect(CX,59.75,76.6,119.5,5);h.holes.push(cut());A(slab(h,29.2,53.6,body,.3));
  for(const [x,y] of [[37.1,7],[61,7],[19.1,105.4],[79.1,110.4]])A(F(cyl(1.2,.12,blk,16),x,y,11.7));A(F(rb(7.6,8.2,.15,1.4,dark,0),83.6,53.5,11.7));A(F(rb(2.4,6.4,.1,1,blk,0),81.2,54,11.55));P('case',g,{zoom:11})}
 {const g=new T.Group;root.add(g);g.attach(F(box(17,78.6,.3,blk),21,41.6,30.2));P('store',g,{zoom:7});
  const q=new T.Group;root.add(q);for(const [x,y] of [[16.8,113.9],[27.2,99.5],[71.1,99.5],[81.5,85.7],[71.1,34.4],[81.5,28.8],[27.2,34.4],[16.8,5.6]])q.attach(G(boss(2.8),-x,y,53.5));P('feet',q,{zoom:9})}
 /* top and hook */
 {const g=new T.Group;root.add(g);const A=o=>g.attach(o),X=(y,a)=>[18.1+a,80.1-a],sec=(z,y)=>{const p=[];const f=(yy)=>yy<=121.6?0:(yy-121.6)*.85;p.push([18.1,119.4,z],[18.1,121.6<y?121.6:y,z],[18.1+f(y),y,z],[80.1-f(y),y,z],[80.1,121.6<y?121.6:y,z],[80.1,119.4,z]);return p};
  A(solid([sec(11.8,126.4),sec(13.6,129.4),sec(32.5,129.4),sec(34.4,128.4),sec(36.4,125.6),sec(38,124.4),sec(39.6,124),sec(51.2,124),sec(53.4,121.7)],body));for(const x of [27.1,71.1]){const r=new T.Group;r.add(ring(2,1.1,.3,metD));put(r,cyl(1.1,.1,blk,6),0,0,.05);A(onT(r,x,124,45.5))}P('top',g,{zoom:7})}
 {const g=new T.Group;root.add(g);g.attach(prof([[12,119.8],[12,123.4],[2,123.4,1],[.7,119.8]],25.5,72.9,body));for(const [a,b] of [[25.5,36.2],[62.2,72.9]])g.attach(prof([[2,123.2,1],[0,117.2,.8],[3.6,115.9,.6],[5.4,119.9],[5.4,123.2]],a,b,body));P('hook',g,{zoom:6})}
 /* camera connector and pins */
 {const g=new T.Group;root.add(g);const o=new T.Group;o.add(rb(56.2,9.1,.4,.8,dark,.1));put(o,rb(53.2,7,1.2,.5,key,.15),0,0,.3);put(o,box(48.2,4.8,.2,blk),0,0,1.5);for(let i=0;i<34;i++)for(const a of [-1,1])put(o,box(.6,.6,.3,gold),(i-16.5)*1.36,a*1.3,1.6);g.attach(F(o,49.1,18.5,11.8));P('conn',g,{zoom:4.5});
  const q=new T.Group;root.add(q);for(const [x,s] of [[29.8,-1],[68.5,1]]){const c=new T.Group;c.add(cyl(2.1,3.9,met,20));put(c,new T.Mesh(new T.SphereGeometry(2.1*U,20,12),met),0,0,3.9);q.attach(F(c,x,7.9,11.7));const r=new T.Group;r.add(ring(3.7,1.9,.25,metD));put(r,cyl(1.9,.1,blk),0,0,.05);q.attach(F(r,x+s*4.8,7.9,11.7))}P('pins',q,{zoom:5})}
 {const g=new T.Group;root.add(g);for(const [c,q] of [['#a01c1c',0],['#0c0c0d',1.9]]){const pt=[[83.6,54+q,14],[84,54+q,8],[86,49+q,3],[87,41+q,-2],[85,34+q,-9]].map(([x,y,z])=>new T.Vector3(x*U,y*U,-z*U)),t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),40,.8*U,10),DK(c,.5));g.add(t)}const o=new T.Group;o.add(rb(8,20,7,.5,k.mat('#e4e6e2',{roughness:.6}),.3));put(o,rb(9,3,8,.4,k.mat('#e4e6e2',{roughness:.6}),.2),0,9,-.4);put(o,rb(5,.2,3.6,.2,blk,0),0,-10,2);o.rotation.x=-1.1;g.attach(F(o,85,30.5,-17));P('wire',g,{zoom:5})}
 /* left side: ASI OUT */
 {const g=new T.Group;root.add(g);const A=o=>g.attach(o),R=(x,y1,y2,z1,z2)=>[[x,y1,z1],[x,y2,z1],[x,y2,z2],[x,y1,z2]];
  for(const [a,b,c,d] of [[76.4,107.2,82.8,101.6],[12.3,43,18,36.6]])A(solid([R(11,a,b,13.4,52),R(10,a,b,13.4,52),R(7.6,c-(c>50?6:0)*0,d,15.2,50.2)],body));
  A(prof([[13.4,42.8],[13.4,76.6],[52,76.6],[52,42.8]],8.9,11,body));for(let i=0;i<9;i++)A(prof([[13.8,43.3+i*4.01],[13.8,45.7+i*4.01],[51.6,45.7+i*4.01],[51.6,43.3+i*4.01]],8.3,9,front));A(sx(txt('JVC',6.8,{w:700}),7.45,93,32.5,-1));P('left',g,{zoom:8})}
 {const o=new T.Group;o.add(ring(8.3,6.8,1.2,dark));put(o,cyl(6.8,.2,blk),0,0,.4);put(o,ring(4.8,3.6,8.4,silver),0,0,.2);put(o,cyl(3.6,5,wht),0,0,.2);put(o,cyl(1.1,6.6,gold,14),0,0,.2);for(const a of [-1,1])put(o,box(1.6,1.6,1.6,silver),0,a*5.2,5.4);const g=new T.Group;root.add(g);g.attach(sx(o,8.6,57.7,40.6,-1));P('asi',g,{zoom:3.6});sx(txt('ASI OUT',2.5),8.2,40.6,40.6,-1)}
 /* right side: lamps */
 {const g=new T.Group;root.add(g);const row=(y,x,c=0)=>[[87.4,y,12.1],[x-c,y,12.1],[x,y,13],[x,y,52.2],[x-c,y,53.1],[87.4,y,53.1]];g.attach(solid([row(80,90.9,.4),row(86.5,91.6,.5),row(98,91.2,.5),row(110.8,90.4,.5),row(113.3,87.8,.2)].reverse(),body));g.attach(solid([row(6.6,87.8,.2),row(9,90.4,.5),row(37,91.6,.5),row(43,90.9,.4)].reverse(),body));g.attach(prof([[12.1,42.8],[12.1,80.2],[53.1,80.2],[53.1,42.8]],87.4,90.2,body));for(let i=0;i<10;i++)g.attach(prof([[12.5,43.2+i*3.75],[12.5,45.5+i*3.75],[52.7,45.5+i*3.75],[52.7,43.2+i*3.75]],90,90.8,front));P('right',g,{zoom:8})}
 for(const [i,n,z,y] of [['link','LINK',23.6,101.4],['asiled','ASI OUT',41.6,101.4],['power','POWER',41.6,86.3]]){const xx=y>90?91.12:91.62,o=new T.Group;o.add(ring(2.2,1.6,.5,dark));put(o,k.screen(3.2*U,3.2*U,64,(c,a,b,s)=>{c.clearRect(0,0,a,b);c.fillStyle=s.led?.[i]?'#4be36c':'#4a524e';c.beginPath();c.arc(a/2,b/2,a*.48,0,7);c.fill()}),0,0,.35);o.children[1].material.transparent=true;const g=new T.Group;root.add(g);g.attach(sx(o,xx,y,z));P(i,g,{zoom:3});sx(txt(n,2.2),xx+(y>90?-.1:.0)+.12,y+5.5,z)}
 return root;
}
