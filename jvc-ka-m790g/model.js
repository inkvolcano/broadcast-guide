/* 3D model of the JVC KA-M790G. Scale: 1 unit = 12 mm.
   Measured in millimetres from the drawings in JVC's instructions LST1109-001A (pages 6, 7 and 16). Colours from JVC's own product photo.
   x goes to the right as seen from the battery side, y up from the bottom, z from the tips of the battery-side feet to the camera. */
const U=1/12;
const LOOK={pins:[-.1,.3,-1],side:[1,.1,.3],rm:[.45,-.9,.75],conn:[-.1,.1,-1],breaker:[0,-1,.5],tally:[-.15,.8,.75],hook:[-.2,.8,-.9],wire:[-.7,.25,-1],mic:[-.8,.12,.8],level:[-.8,.12,.8],call:[-.8,.12,.8],psel:[-.8,.12,.8],prompter:[1,.12,.35],intercom:[1,.12,.35],store:[.25,.1,1],cover:[1,.35,.6],wing:[-1,.2,.6]};
function buildKa(k){
 const T=k.T,PI=Math.PI,root=k.group(null,-67*U,-62*U,33*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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

 const silver=k.mat('#b4b2ac',{metalness:.75,roughness:.38}),pins=(g,L,r,h,z,m=gold)=>L.forEach(([x,y])=>put(g,cyl(r,h,m,12),x,y,z)),white=k.mat('#e4e6e2',{roughness:.6});
 /* ---------- box ---------- */
 {const g=new T.Group;root.add(g);const A=o=>(g.attach(o),o),sh=rrect(58.75,59.75,76.5,119.5,5);sh.holes.push(rp([[78.4,2.2],[78.4,81],[95.6,81],[95.6,5,3],[92.8,2.2]],PT()));A(slab(sh,3.2,5,body,.3));
  const ho=rrect(58.75,59.75,76.5,119.5,5);ho.holes.push(rp([[78.4,2.2],[78.4,81],[95.6,81],[95.6,5,3],[92.8,2.2]],PT()));A(slab(ho,5,30,body));A(slab(rrect(58.75,59.75,76.5,119.5,5),29.2,56,body,.3));A(slab(rrect(58.75,59.75,77.1,120,5),53,53.5,blk));
  for(const [x,y] of [[91.2,113.6],[36.9,99.4],[80.8,99.4],[26.5,85.7],[36.9,34.4],[26.5,28.8],[80.8,34.4]])A(F(boss(),x,y,3.2));A(F(boss(2.8),91.2,5.8,3.2));
  for(const [x,y] of [[40.1,111],[77.5,111],[34.8,8],[82.9,8]]){A(F(rb(8.6,8.6,.5,1,dark,.1),x,y,3.4));A(F(ring(1.6,1,.3,metD),x,y,2.8))}
  for(const [x,y] of [[28.9,110.4],[88.8,105.4],[28.6,39],[73.1,8]])A(F(screw(1.8,metD),x,y,3.3));
  for(const [x,y] of [[26,100],[91,100],[91,82],[50,102],[30,102]])A(G(screw(1.5,metD),-x,y,56));P('case',g,{zoom:11})}
 /* storage with the wires for the battery adapter */
 {const g=new T.Group;root.add(g);const A=o=>g.attach(o);A(F(box(17,78.6,.4,blk),87,41.6,29));const o=new T.Group;o.add(rb(6.4,30,7,.5,white,.3));put(o,rb(7.4,2.4,8,.4,white,.2),-.2,14,-.4);put(o,rb(7.4,9,8,.4,white,.2),.2,-14,-.4);o.rotation.z=.09;A(F(o,86.4,40.6,18));
  for(const [c,q] of [['#a01c1c',0],['#0c0c0d',1.8]]){const pt=[[84+q,57,16],[83.4+q,66,15],[87+q,74,18],[89+q,80,24]].map(([x,y,z])=>new T.Vector3(x*U,y*U,-z*U)),t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),30,.8*U,10),DK(c,.5));root.add(t);A(t)}P('store',g,{zoom:6})}
 /* ---------- top with the tally lamp and the hook ---------- */
 {const g=new T.Group;root.add(g);const A=o=>g.attach(o),R=(x1,x2,z1,z2,y,c)=>[[x1,y,z1+c],[x1+c,y,z1],[x2-c,y,z1],[x2,y,z1+c],[x2,y,z2],[x1,y,z2]];A(solid([R(31.8,85.9,4.5,53,119.4,6),R(31.8,85.9,4.5,53,121.4,6),R(38.8,79.8,12.5,50,126.5,4)],front));
  A(prof([[4.8,119.6],[4.8,122.6,1],[11.2,127.9,1],[27.6,127.9,1],[30.6,126,.5],[30.6,119.6]],42.4,75.4,body));const t=txt('JVC',8.6,{w:700});A(onT(t,59.3,126.65,39.8));P('top',g,{zoom:7})}
 {const g=new T.Group;root.add(g);const st=[[5.6,122.6],[6,124],[11.2,129],[22.5,129],[25.4,127.6]],f=s=>s.ty=='PVW'?'#2fe06a':s.ty=='PGM'||(s.ty=='CALL'&&s.ph!==false)?'#ff2a1c':'#e9ebe4';g.attach(prof([[5.6,121],[5.6,123.4,1],[11,128.8,1.2],[22.8,128.8,1],[25.6,127.4,.5],[25.6,121]],44.9,73.1,white));const L=k.screen(26.4*U,10.8*U,64,(c,a,b,s)=>{c.fillStyle=f(s);c.fillRect(0,0,a,b)});g.attach(onT(L,59,128.95,17));const q=new T.Group,h=k.screen(26.4*U,6.4*U,64,(c,a,b,s)=>{c.fillStyle=f(s);c.fillRect(0,0,a,b)});q.add(h);h.rotation.x=-PI/4;F(q,59,126.1,8.1);g.attach(q);P('tally',g,{zoom:4.5})}
 {const g=new T.Group;root.add(g);g.attach(prof([[50.6,119.6],[50.6,125.4],[53,125.2],[58,123.3,1],[62.2,123.3,1],[64.9,117.4,.8],[61.4,115.9,.5],[58.9,119.6]],35.5,82.9,body));g.attach(onT(rb(34,6.4,.2,2,blk,0),59.2,124.6,54.4));P('hook',g,{zoom:5})}

 /* ---------- control side ---------- */
 const FA=new T.Group;FA.position.set(8.65*U,59.8*U,-15.4*U);FA.rotation.y=-PI/4;root.add(FA);
 {const g=new T.Group;root.add(g);const rows=[],row=(y,xm)=>[[20.9,y,6.3],[17.3,y,6.8],[xm,y,6.8+(17.3-xm)*(17.2/17.3)],[Math.min(xm+.001,14.8),y,25.9+Math.min(xm,14.8)*(14.6/14.8)],[14.8,y,40.5],[16.5,y,42],[16.5,y,51.4],[20.9,y,51.7]];
  const E=(d)=>10.5*(1-Math.sqrt(Math.max(0,1-d*d)));for(let i=0;i<=12;i++)rows.push(row(11.7+13.7*(1-Math.cos(i/12*PI/2)),E(1-(1-Math.cos(i/12*PI/2)))));for(let i=12;i>=0;i--)rows.push(row(108-11.4*(1-Math.cos(i/12*PI/2)),E(1-(1-Math.cos(i/12*PI/2)))));
  g.attach(solid(rows,body));g.attach(prof([[6.3,9,3],[6.3,110.6,3],[51.7,110.6,3],[51.7,9,3]],17,20.9,body));P('wing',g,{zoom:8})}
 const L=(s,h,x,y)=>put(FA,txt(s,h),x,y,.12),D=y=>y-59.8;
 {const g=new T.Group;put(FA,g,0,D(90.7),0);g.add(rb(10.4,14.6,.5,1.6,front,.15));put(g,rb(5.6,10,.3,.8,blk,0),0,0,.5);const s=new T.Group;s.add(rb(4.4,4.6,2.4,.5,key,.3));put(s,box(4,.35,.3,metD),0,0,2.6);put(g,s,0,2.3,.6);const s2=new T.Group;P('mic',g,{zoom:3.2})}
 {const g=new T.Group;put(FA,g,0,D(69.8),0);g.add(ring(6.5,5.9,.3,dark));const c=new T.Mesh(new T.CylinderGeometry(5.2*U,5.5*U,4*U,40),key);c.rotation.x=PI/2;put(g,c,0,0,2);for(let i=0;i<40;i++){const t=i/40*PI*2;put(g,box(.4,.4,3.4,rib),Math.cos(t)*5.4,Math.sin(t)*5.4,1.9)}const a=new T.Shape;a.moveTo(-3.6*U,0);a.lineTo(-1*U,.8*U);a.lineTo(-1*U,-.8*U);a.closePath();put(g,k.ext(a,.06*U,wht,0),0,0,4.02);for(let i=0;i<7;i++){const t=PI*(-.22+i*.24);put(g,cyl(.4,.06,wht,10),Math.cos(t)*7.8,Math.sin(t)*7.8,.1)}P('level',g,{zoom:3.2})}
 {const g=new T.Group;put(FA,g,0,D(50.4),0);g.add(rb(14,14,.5,2.4,front,.15));put(g,rb(11,11,.4,1.4,blk,.1),0,0,.5);put(g,rb(9,8.4,2,.8,DK('#c9cdc8',.45),.35),0,0,.8);put(g,k.screen(7.6*U,7*U,64,(c,a,b,s)=>{c.fillStyle=s.call=='press'?'#ff3a26':s.call=='on'?'#35d566':'#c3c9c4';c.fillRect(0,0,a,b)}),0,0,2.86);P('call',g,{zoom:3.2,press:.5*U})}
 {const g=new T.Group;put(FA,g,0,D(28.4),0);g.add(rb(14.6,6.6,.5,1,front,.15));put(g,rb(11.6,9.2,.4,1,front,.1),0,0,0);put(g,rb(9,3.2,.2,1.4,blk,0),0,0,.5);const c=new T.Mesh(new T.CylinderGeometry(1.3*U,.9*U,6*U,16),met);c.rotation.x=PI/2;c.rotation.z=.45;put(g,c,-1.3,0,3);P('psel',g,{zoom:3.2})}
 L('INCOM',1.9,0,D(103.1));L('MIC',1.9,0,D(100.6));L('ON',1.7,7.5,D(93.6));L('OFF',1.7,7.7,D(87.8));L('LEVEL',1.8,0,D(79.9));L('CALL',1.8,0,D(59.2));L('POWER',1.8,0,D(39.8));L('SELECT',1.8,0,D(37.3));L('BATT.',1.7,-5,D(21));L('RM',1.7,5.4,D(21));

 /* ---------- connector side ---------- */
 {const g=new T.Group;root.add(g);const o=k.ext(rp([[4.3,1.5,9],[4.3,117.9,9],[52,117.9,9],[52,1.5,9]]),3*U,body,.2*U);g.attach(sx(o,97,0,0));for(const [z,y] of [[8.8,91.9],[47.5,77.7],[8.8,9],[47.5,9]])g.attach(sx(screw(3.2),100.1,y,z));g.attach(sx(screw(2.1,metD),100.1,23.2,9.6));P('side',g,{zoom:9})}
 const pl=(x,z)=>98+.142*(x-99.8)-.363*(z-4.3);
 {const g=new T.Group;root.add(g);const row=(x,yt,z1,z2,c)=>{const b=(z)=>[x,pl(x,z),z],o=[];o.push(b(z1),[x,yt-c,z1]);for(let i=1;i<=4;i++){const t=i/4*PI/2;o.push([x,yt-c+Math.sin(t)*c,z1+c-Math.cos(t)*c])}for(let i=0;i<=4;i++){const t=i/4*PI/2;o.push([x,yt-c+Math.cos(t)*c,z2-c+Math.sin(t)*c])}o.push(b(z2));return o};
  g.attach(solid([row(99.8,117.9,4.5,52,7),row(127.5,114,10.3,48.2,6),row(131.2,112.9,11.4,47.2,6),row(133.4,110.6,13.2,45.2,6),row(134.2,107.6,15.6,42.6,6)],body));const t=new T.Group;t.add(txt('RM',3.1));g.attach(sx(t,134.35,102.6,27.6));P('cover',g,{zoom:7})}
 {const g=new T.Group,C=[116.4,pl(116.4,29.6),29.6];root.add(g);g.position.set(C[0]*U,C[1]*U,-C[2]*U);const n=new T.Vector3(.142,-1,.363).normalize();/* z depth is -z in the scene */const zx=n,ux=new T.Vector3(1,.142,0).normalize(),uy=new T.Vector3().crossVectors(zx,ux).normalize(),ux2=new T.Vector3().crossVectors(uy,zx);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(ux2,uy,zx));
  g.add(rb(32,32,2,1.6,silver,.2));for(const x of [-13,13])for(const y of [-13,13])put(g,screw(1.8,metD),x,y,2);put(g,ring(12.9,11.4,16,silver),0,0,2);put(g,cyl(11.4,4,DK('#2b2d2e',.7)),0,0,2);const L=[];for(let i=0;i<14;i++)L.push([Math.cos(i/14*PI*2)*9.2,Math.sin(i/14*PI*2)*9.2]);for(let i=0;i<9;i++)L.push([Math.cos(i/9*PI*2+.2)*5.8,Math.sin(i/9*PI*2+.2)*5.8]);for(let i=0;i<3;i++)L.push([Math.cos(i/3*PI*2)*2.3,Math.sin(i/3*PI*2)*2.3]);pins(g,L,.6,7,6);
  for(const a of [.6,.6+PI*2/3,.6+PI*4/3]){const q=new T.Group;q.add(cyl(1.2,1.8,silver,14));q.position.set(Math.cos(a)*12.7*U,Math.sin(a)*12.7*U,13*U);q.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0));g.add(q)}put(g,box(1.6,2.4,12,silver),0,10.6,11);P('rm',g,{zoom:4.6})}
 {const o=new T.Group;o.add(ring(8.3,6.6,.35,dark));put(o,cyl(6.6,.1,blk),0,0,.1);put(o,ring(4.8,3.6,5,silver),0,0,.1);put(o,cyl(3.6,2,wht),0,0,.1);put(o,cyl(1.1,3,gold,14),0,0,.1);for(const a of [-1,1])put(o,box(1.6,1.6,1.6,silver),0,a*5.2,3);const g=new T.Group;root.add(g);g.attach(sx(o,100,50.6,39.6));P('prompter',g,{zoom:3.4})}
 {const o=new T.Group;o.add(rb(25.9,30.8,.8,1.2,silver,.2));put(o,ring(9.5,7.6,1.2,dark),0,0,.7);put(o,cyl(7.4,1.4,DK('#5d6163',.6)),0,0,.7);for(const [x,y] of [[-4.6,1.6],[4.5,1.6],[-3.7,-2.8],[3.7,-2.8],[0,-4.6]])put(o,cyl(1.15,.12,blk,14),x,y,2.1);put(o,rb(5,8,.8,.4,silver,.2),0,10.5,.8);put(o,rb(9,7,3.2,1.2,silver,.4),0,14,.8);put(o,txt('PUSH',2.3,{color:'#5c5b57'}),0,14,4.1);for(const [x,y] of [[-9,11.6],[9,-11.4]])put(o,screw(2,metD),x,y,.8);const g=new T.Group;root.add(g);g.attach(sx(o,100,24.9,29.7));P('intercom',g,{zoom:4})}
 for(const [s,z,y] of [['PROMPTER',40.1,64],['OUTPUT',39.8,60.8],['INTERCOM',24.2,46]])sx(txt(s,2.5),100.15,y,z);

 /* ---------- camera side ---------- */
 {const g=new T.Group;root.add(g);const A=o=>g.attach(G(o,-59.9,18.5,55.8));const o=new T.Group;o.add(rb(46,9,.6,.8,dark,.1));put(o,rb(40.6,5.2,3.2,.6,key,.2),0,0,.5);put(o,box(36,1.6,.2,blk),0,0,3.7);for(let i=0;i<34;i++)for(const a of [-1,1])put(o,box(.45,.5,.3,gold),(i-16.5)*1.05,a*.85,3.75);A(o);P('conn',g,{zoom:4});
  const q=new T.Group;root.add(q);for(const x of [41.3,77.4]){const c=new T.Group;c.add(cyl(2.1,2.2,met,20));const e=new T.Mesh(new T.SphereGeometry(2.1*U,20,12),met);put(c,e,0,0,2.2);q.attach(G(c,-x,8,56))}P('pins',q,{zoom:5})}
 {const g=new T.Group;root.add(g);g.attach(G(rb(3.6,9,.2,.6,blk,0),-25.4,50,56));for(const [c,q] of [['#a01c1c',0],['#0c0c0d',1.9]]){const pt=[[25.4,50+q,54],[25,49+q,61],[22,44+q,66],[21,50+q,69],[21,56+q,69]].map(([x,y,z])=>new T.Vector3(x*U,y*U,-z*U)),t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),40,.8*U,10),DK(c,.5));g.add(t)}const o=new T.Group;o.add(rb(8,20,7,.5,white,.3));put(o,rb(9,3,8,.4,white,.2),0,-9,-.4);put(o,rb(5,.2,3.6,.2,blk,0),0,10,2);g.attach(G(o,-21,66,66));P('wire',g,{zoom:5})}
 {const f=k.face(root,'bottom',0,0,0),g=new T.Group;g.add(ring(8.2,5.6,1.2,dark));put(g,cyl(5.4,2.6,blk),0,0,.2);f.add(g);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(59*U,-.05*U,-15.4*U));f.worldToLocal(w);g.position.copy(w);const t=txt('BREAKER',2.6);put(g,t,0,-12.6,.2);const fr=k.frame(22*U,5.6*U,.6*U,.35*U,.1*U,wht);put(g,fr,0,-12.6,.1);P('breaker',g,{zoom:4})}
 return root;
}
