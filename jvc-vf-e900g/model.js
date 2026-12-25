/* 3D model of the JVC VF-E900G. Scale: 1 unit = 20 mm.
   Measured in millimetres from the three drawings in JVC's instructions B5A-3181-00 (page 10). Colours and the rear of the box from product photos.
   x goes to the right as seen from the front, from the microphone holder; y goes up from the bottom; z goes from the front of the handle to the rear. */
const U=1/20;
const LOOK={tube:[.9,.4,-.4],eyecup:[-.35,.25,-1],ring:[.35,.4,-1],lens:[-.05,.08,-1],rail:[-.35,.35,-1],stopper:[-.2,.8,-1],lock1:[.35,-1,.35],lock2:[.35,-1,-.4],hinge1:[.35,1,.6],hinge2:[.35,1,-.6],user1:[0,1,-.55],user2:[0,1,-.55],barrel:[.9,.35,.8],screen:[1,.12,.12],cable:[-.3,.5,-1],mic:[-.5,.3,1],micknob:[-.3,.7,1]};
function buildVf(k){
 const T=k.T,PI=Math.PI,root=k.group(null,-132*U,-46*U,112*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
 const body=DK('#191b20',.68),front=DK('#15171c',.6),dark=DK('#0c0d10',.75),blk=DK('#050506',.8),key=DK('#121418',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3}),metD=k.mat('#7f8487',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),wht=k.mat('#dfe3e2',{roughness:.6}),ink='#e4e7e6',LINE=k.mat('#c9cdcc');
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

 /* ---------- control box ---------- */
 {const g=new T.Group;root.add(g);const A=o=>(g.attach(o),o);
  A(slab(rp([[142,13.2],[63,13.2,6],[54.5,20,5],[50,34,8],[49.6,42,6],[53,60,9],[62,67.3,6],[142,67.3]]),17.6,110,body,1.5));A(slab(rp([[142,13.2],[63,13.2,6],[54.5,20,5],[50,34,8],[49.6,42,6],[52,54,8],[58,61.4,6],[142,61.4]]),14,19.5,body,.6));
  A(slab(rrect(135.2,40.1,13.5,59.8,1.5),33,110,body,.6));
  A(slab(rp([[142,64],[142,70],[128.6,70,2],[128.6,64]]),33,110,body));
  const fr=rp([[60,18.6,8],[53,30,6],[53,48,8],[56,60.6,9],[135,60.6,9],[140,50,8],[140,30,5],[137,18.6,8]]);fr.holes.push(rp([[62,20.8,6],[55.6,31,5],[55.7,47,7],[58,57.4,7],[133,57.4,7],[137.2,48,7],[137.2,30,4],[134.6,20.8,6]],PT()));A(slab(fr,11,14.6,body,.3));A(slab(rrect(96.4,39.2,82,38,6),13.6,14.4,front));
  A(sx(cyl(29.5,3.2,dark),141.8,40,50));
  P('case',g,{zoom:9})}
 /* hump with the lamp and the USER buttons */
 {const g=new T.Group;root.add(g);g.attach(prof([[16.4,60],[16.4,71.4,1.5],[18.5,73.2,1.5],[54,73.2,5],[59,67,2],[59,60]],67.2,128.8,body));g.attach(F(txt('JVC',7.4,{w:700}),107.2,66.8,16.2));P('hump',g,{zoom:5})}
 {const g=new T.Group;root.add(g);g.attach(prof([[16.1,61],[16.1,73.6,2.5],[18.8,75.2,2],[40.6,75.2,1.5],[40.6,72]],75,89.6,wht));const f=st=>st.on===false||!st.air||st.ty=='OFF'?'#e6eaea':st.ty=='LOW'?'#d8584c':'#ff2417';g.attach(F(lamp(13.6,10.6,f),82.3,67.4,15.95));g.attach(onT(lamp(13.6,19.6,f),82.3,75.3,29.8));P('tally',g,{zoom:3.4})}
 for(const [i,n,x] of [['user2','USER 2',99.8],['user1','USER 1',114.8]]){const o=new T.Group;o.add(ring(6.1,4.6,.3,dark));put(o,cyl(4.6,.15,blk),0,0,0);put(o,cyl(3.6,1.1,key),0,0,.1);put(o,cyl(1.4,.3,front),0,0,1.1);onT(o,x,73.2,36);P(i,o,{zoom:2.6,press:.4*U});const t=txt(n,1.9);t.rotation.z=PI;onT(t,x,73.55,28.1)}
 /* handle */
 {const g=new T.Group;root.add(g);const pt=[[62.2,26.5,14],[62.2,26.5,8],[62.4,22.6,3],[66,21,2],[72,21,2],[122,21,2],[129,21,2],[132.6,22.6,3],[132.8,26.5,8],[132.8,26.5,14]].map(([x,y,z])=>new T.Vector3(x*U,y*U,-z*U)),o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt,false,'centripetal'),90,2*U,14),k.mat('#08090a',{roughness:.3,metalness:.2}));o.castShadow=true;g.add(o);P('handle',g,{zoom:7})}
 /* knobs and switches */
 F(rb(2,14,3.4,.4,key,.1),79.6,52,14);
 const XS=[71.2,88.2,105.1,122.2],H=14-.55;
 [['peaking','PEAKING','p'],['chroma','CHROMA','c'],['contrast','CONTRAST','t'],['bright','BRIGHT','b']].forEach(([i,l],n)=>{const g=new T.Group;g.add(ring(5,4.2,.25,dark));const c=new T.Mesh(new T.CylinderGeometry(3.8*U,4.1*U,7.4*U,36),key);c.rotation.x=PI/2;put(g,c,0,0,3.7);for(let q=0;q<28;q++){const t=q/28*PI*2;put(g,box(.45,.45,6.6,rib),Math.cos(t)*3.95,Math.sin(t)*3.95,3.5)}put(g,rb(.7,1.9,.12,.3,wht,0),0,2.1,7.35);F(g,XS[n],45.3,H);P(i,g,{zoom:2.6});F(txt(l,2.1),XS[n],52.9,H-.1)});
 [['mirror','MIRROR',['L/R','OFF','B/T']],['blight','B.LIGHT',['H','N','L']],['zebra','ZEBRA',['ON','OFF']],['tsw','TALLY',['HIGH','OFF','LOW']]].forEach(([i,l,a],n)=>{const g=new T.Group;g.add(rb(3.2,5.4,.4,1.5,metD,.1));put(g,cyl(1.3,.7,dark),0,0,.4);const s=new T.Group,c=new T.Mesh(new T.CylinderGeometry(1.15*U,.75*U,6*U,16),met);c.rotation.x=PI/2;put(s,c,0,0,3);const e=new T.Mesh(new T.SphereGeometry(1.15*U,16,10),met);put(s,e,0,0,6);put(g,s,0,0,.4);F(g,XS[n],30,H);P(i,g,{zoom:2.6});
  F(txt(l,2.1),XS[n],35.4,H-.1);a.forEach((t,q)=>{const o=txt(t,1.7);F(o,XS[n]-3.6-t.length*.62,32.5-q*2.55,H-.1);F(box(.7,.25,.05,wht),XS[n]-2.3,32.3-q*2.4,H-.06)});if(i=='zebra')F(txt('MOMENT',1.7),XS[n]-1.5,24.9,H-.1)});

 /* ---------- rail, slide stopper ---------- */
 {const g=new T.Group;root.add(g);const A=o=>g.attach(o);A(slab(rrect(97.4,34,88.8,38,1),109.5,112,body));for(const y of [50,18]){A(slab(rrect(97.4,y,88.8,6,.6),111.5,117.7,body,.3));A(slab(rrect(97.4,y>30?46.4:21.6,88.8,2,.4),115,117.7,body))}P('rail',g,{zoom:6});
  const s=new T.Group;s.add(cyl(3.7,3.4,key));put(s,cyl(1.6,.15,metD),0,0,3.4);onT(s,62.6,53,113.6);P('stopper',s,{zoom:2.6});for(const x of [56.6,68.6])onT(cross(1.3),x,52.6,113.6)}

 /* ---------- microphone holder ---------- */
 {const g=new T.Group;root.add(g);const s=new T.Shape,c=[20.7,68.3],p=(x,y)=>[x*U,y*U];for(let i=0;i<=70;i++){const a=.72+(PI*2-.95-.72)*i/70;s[i?'lineTo':'moveTo'](...p(c[0]+18.4*Math.cos(a),c[1]+18.4*Math.sin(a)))}s.quadraticCurveTo(...p(38,60.6),...p(47,61.6));s.lineTo(...p(53,62.6));s.lineTo(...p(53,73.6));s.lineTo(...p(49,74.2));s.quadraticCurveTo(...p(40,75.5),...p(20.7+18.4*Math.cos(.72),68.3+18.4*Math.sin(.72)));
  const h=new T.Path;for(let i=0;i<4;i++){const a=i*PI/2;h[i?'lineTo':'moveTo'](...p(c[0]+Math.cos(a-.15)*14,c[1]+Math.sin(a-.15)*14));h.absarc(c[0]*U,c[1]*U,14*U,a-.15,a+.15,false);h.lineTo(...p(c[0]+Math.cos(a+.15)*12.2,c[1]+Math.sin(a+.15)*12.2));h.absarc(c[0]*U,c[1]*U,12.2*U,a+.15,a+.55,false);h.lineTo(...p(c[0]+Math.cos(a+.55)*14,c[1]+Math.sin(a+.55)*14));h.absarc(c[0]*U,c[1]*U,14*U,a+.55,a+1.02,false);h.lineTo(...p(c[0]+Math.cos(a+1.02)*12.2,c[1]+Math.sin(a+1.02)*12.2));h.absarc(c[0]*U,c[1]*U,12.2*U,a+1.02,a+PI/2-.15,false)}h.closePath();s.holes.push(h);
  g.attach(F(k.ext(s,32*U,body,.5*U),0,0,65.5));g.attach(F(box(18,.4,33.2,blk),45,68.2,49.5+16.6));g.attach(zcyl(2.7,32.4,66.4,key,3,68,20));g.attach(zcyl(1,32.2,32.6,metD,3,68,14));
  g.attach(slab(rp([[40.4,49],[42,60,2],[53,62],[56,62],[56,34],[50,34]]),36,63,body,.5));P('mic',g,{zoom:6});
  const n=new T.Group;put(n,cyl(5.9,7,body),0,0,0);put(n,cyl(5.6,1,dark),0,0,7);put(n,cyl(5.8,9.3,key),0,0,8);for(let i=0;i<36;i++){const t=i/36*PI*2;put(n,box(.6,.6,8.6,rib),Math.cos(t)*5.85,Math.sin(t)*5.85,12.6)}put(n,cyl(4.3,.1,dark),0,0,17.3);onT(n,41.6,73.8,49.6);P('micknob',n,{zoom:3})}

 /* ---------- display box ---------- */
 {const g=new T.Group;root.add(g);g.attach(plan([[144.9,13.5,2],[148.4,7.1,1],[165.9,7.1],[165.9,119.1],[148.4,119.1,1],[144.9,112.7,2]],5.4,75.2,body,.9));g.attach(sx(rb(104,62,.5,5,dark,.1),165.7,40.2,63.1));g.attach(sx(rb(82,48,.3,1,blk,0),166.2,40.2,63.1));P('box',g,{zoom:8});
  const s=k.screen(72.2*U,40.6*U,1024,(c,a,b,st)=>drawScreen(c,a,b,st.cam?{...st.cam,direct:true}:{off:true})),w=sx(s,166.6,40.2,63.1);P('screen',w,{zoom:6})}
 {const g=new T.Group;root.add(g);for(const z of [36.9,87.1])g.attach(sx((()=>{const q=k.ext(rp([[-7.3,-6.4],[-5.5,2.5,3],[-2,4.4,3],[2,4.4,3],[4.8,2.5,3],[4.8,-6.4]]),13.6*U,body,.3*U),r=new T.Group;q.rotation.y=-PI/2;q.position.set(6.8*U,0,0);r.add(q);return r})(),160.7,80,z));for(const z of [35.8,87.4])g.attach(onT(ring(2.5,1.7,.3,metD),160.7,84.7,z));P('hinge1',g,{zoom:4})}

 /* ---------- barrel with the mirror and the eyepiece, normal and flipped up ---------- */
 const barrel=flip=>{const B=new T.Group;root.add(B);const parts=[],mk=(i,q)=>{const g=new T.Group;root.add(g);parts.push([i,g,q]);return g};
  {const g=mk('barrel',{zoom:9}),A=o=>g.attach(o);A(plan([[166.3,7.1],[171,7.1,.6],[171.8,8.5],[171.8,117.6],[171,119.1,.6],[166.3,119.1]],5.4,75.2,body,.6));A(plan([[171.5,10],[179.6,10,2],[264,94.4,2],[264,109.4],[171.5,109.4]],7.2,73.2,body,2));A(plan([[172,109.2],[265,109.2],[265,118.9],[263.6,121.9,.8],[173.2,121.9,.8],[172,118.9]],5.4,75.2,body,.9));A(plan([[172,108.6],[264.6,108.6],[264.6,109.3],[172,109.3]],6,74.6,blk));
   A(sx(rb(100,58,.3,2,blk,0),166.2,40.2,63.1,-1));
   /* leaf of the hinge to the display box */
   A(prof([[44,77],[44,84.3,1],[82,84.3,1],[82,77]],154.8,166.6,body));{const o=k.ext(rp([[166.4,84.3],[182,74.6,.6],[181,73.2],[166.4,73.2]]),37.8*U,body,0);A(F(o,0,0,82))}
   for(const z of [52,74]){const r=new T.Group;r.add(ring(2.5,1.7,.3,metD));put(r,cyl(1.7,.1,blk),0,0,.1);const q=new T.Group;q.add(r);r.rotation.y=.55;A(onT(q,172,81,z))}}
  {const g=mk('mirrorbox',{zoom:8}),q=new T.Group;q.add(rb(116,63.4,1.8,8,front,.5));put(q,rb(111,55,.5,5,k.mat('#08090a',{roughness:.35,envMapIntensity:.4}),.1),0,0,1.8);q.rotation.y=PI/4;q.position.set(222*U,40.2*U,-52*U);root.add(q);g.attach(q)}
  {const g=mk('hinge2',{zoom:4}),A=o=>g.attach(o);for(const [a,b,c] of [[183,196.8,1],[236.2,247.7,-1]])A(slab(rp(c>0?[[a,73.6],[a+1.6,83.2,1],[b,83.2],[b,73.6]]:[[a,73.6],[a,83.2],[b-1.6,83.2,1],[b,73.6]]),106,120.6,body,.3));A(slab(rrect(216.5,79.3,38,8.2,.8),103,120.8,body,.3));A(plan([[197.4,95,3],[235.6,95,3],[235.6,108],[197.4,108]],73.4,76.4,body,.3));A(prof([[96,76.2],[108,83.3],[108,74],[96,74]],197.7,235.3,body));for(const [x,y,z] of [[190,83.4,113.4],[241.3,83.4,113.4]])A(onT(ring(2.5,1.7,.3,metD),x,y,z));for(const x of [205,226.5]){const r=new T.Group;r.add(ring(2.5,1.7,.3,metD));put(r,cyl(1.7,.1,blk),0,0,.1);r.rotation.x=-.52;const q=new T.Group;q.add(r);A(onT(q,x,79.9,102))}}
  const ax=216.5,ay=40.1;
  {const g=mk('tube',{zoom:6});g.attach(lathe([[22,121.5],[31.1,121.5],[31.1,143.5],[31.5,146],[32.5,148.3],[33.6,149.2],[33.6,150.8],[22,150.8]],body,ax,ay))}
  {const g=mk('ring',{zoom:6});g.attach(lathe([[24,150.7],[34.4,150.7],[35,151.4],[35,171],[34.2,171.8],[32.6,172],[32.6,174],[24,174]],key,ax,ay));const n=150,sh=new T.Shape;for(let i=0;i<n;i++)for(const [d,r] of [[.2,34.9],[.35,35.4],[.7,35.4],[.85,34.9]]){const t=(i+d)/n*PI*2,q=[Math.cos(t)*r*U,Math.sin(t)*r*U];sh.curves.length||sh.currentPoint.x?sh.lineTo(...q):sh.moveTo(...q)}const hp=PT();hp.absarc(0,0,30*U,0,PI*2,true);sh.holes.push(hp);g.attach(F(k.ext(sh,19*U,rib,0),ax,ay,170.8))}
  {const g=mk('eyecup',{zoom:7});g.attach(lathe([[25,174],[31.4,174],[32.1,175],[32.1,182],[31.4,182.9],[27,183],[32.2,185.2],[32.2,186.4],[27,188.4],[32.2,190.4],[32.2,191.8],[27,193.8],[25.4,193.6],[25,174]],rub,ax,ay));
   const L=[[216.5,197.3,32.2],[208,199.2,32.1],[200,202.4,31.8],[190,207.8,31],[183.2,213,29.4],[178,220,25.6],[174,226.6,19.6],[171,231.2,12],[169.6,233.2,5],[169,233.8,0]],LL=new T.CatmullRomCurve3(L.map(q=>new T.Vector3(...q)),false,'centripetal').getPoints(36).map(q=>[q.x,q.y,Math.max(0,q.z)]),R=[];for(let i=0;i<=18;i++){const t=i/18*PI/2;R.push([ax+32.2*Math.cos(t),197.3,32.2*Math.sin(t)])}const up=[...R,...LL.slice(1)],rim=[...up.map(([x,z,y])=>[x,ay+y,z]),...up.slice(0,-1).reverse().map(([x,z,y])=>[x,ay-y,z])],rows=[],N=10;
   const surf=(r0,z0,ins)=>{for(let j=0;j<=N;j++){const t=j/N,row=[];for(const [x,y,z] of rim){const a=Math.atan2(y-ay,x-ax),bx=ax+r0*Math.cos(a),by=ay+r0*Math.sin(a),X=x-ins*Math.cos(a),Y=y-ins*Math.sin(a),cx=X,cy=Y,cz=z0+(z-z0)*.45,q=(p,c,e)=>(1-t)**2*p+2*t*(1-t)*c+t*t*e;row.push([q(bx,cx,X),q(by,cy,Y),q(z0,cz,z)])}rows.push(row)}};
   surf(27,193.6,0);const inn=[...rows];rows.length=0;surf(24.5,193.6,1.6);const all=[...inn,...[...rows].reverse()],pos=[],idx=[],M=rim.length;for(const r of all)for(const [x,y,z] of r)pos.push(x*U,y*U,-z*U);for(let j=0;j<all.length-1;j++)for(let i=0;i<M-1;i++){const a=j*M+i,b=a+1,c=a+M,d=c+1;idx.push(a,b,c,b,d,c)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));ge.setIndex(idx);ge.computeVertexNormals();const o=new T.Mesh(ge,rub);o.castShadow=true;g.add(o)}
  {const g=mk('lens',{zoom:5});const w=blk.clone();w.side=T.DoubleSide;g.attach(lathe([[24.6,193],[24,172],[22.5,160],[22.5,150]],w,ax,ay));g.attach(G(cyl(24,.3,blk),-ax,ay,150));if(!flip)g.attach(G(k.screen(40*U,22.5*U,1024,(c,a,b,st)=>drawScreen(c,a,b,st.cam||{off:true})),-ax,ay,151))}
  {const g=mk('lock2',{zoom:4});g.attach(prof([[88.6,8],[90.6,.8,.8],[110,.8,.8],[112.6,8]],194,237.8,body));g.attach(slab(rrect(215.8,.8,10.5,1.6,.4),94,108.6,key))}
  {const g=mk('lock1',{zoom:4});g.attach(prof([[40.4,8],[42.4,.8,.8],[81.5,.8,.8],[85,8]],161.2,184.6,body));g.attach(slab(rrect(173,.8,16.6,1.6,.4),57,67.4,key))}
  for(const [,g] of parts)B.attach(g);
  if(flip){const W=new T.Group;root.add(W);W.add(B);B.position.set(-160.7*U,-80*U,0);W.position.set(160.7*U,80*U,0);W.rotation.z=PI;for(const [i,g,q] of parts)if(!['lock1','lock2','lens'].includes(i))P(i,g,q);k.extra('open',W)}else{for(const [i,g,q] of parts)P(i,g,q);k.extra('open',B,true)}};
 barrel(false);barrel(true);

 /* ---------- cable ---------- */
 {const g=new T.Group;root.add(g);g.attach(sx(cyl(4.6,9,key),45,24,99));const pt=[[50,24,99],[38,24,99],[30,18,106],[34,10,122],[54,5,140],[84,4,150],[112,5,152],[130,7,152]].map(([x,y,z])=>new T.Vector3(x*U,y*U,-z*U)),o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),90,2.7*U,14),rub);o.castShadow=true;g.add(o);
  const q=new T.Group;put(q,rb(9,6.6,8,2,key,.4),-3,0,-4);put(q,rb(26,10,16,2,key,.6),12,0,-8);put(q,box(5.4,7.6,19.6,metD),27,0,0);put(q,box(1.6,5.4,17,blk),29.4,0,0);for(let i=0;i<10;i++)for(const a of [-1,1])put(q,box(1.2,.35,.8,gold),30,a*1.4,(i-4.5)*1.55);q.position.set(130*U,7*U,-152*U);g.add(q);k.extra('cable',g);P('cable',g,{zoom:8})}
 return root;
}
