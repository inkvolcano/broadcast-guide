/* 3D model of the JVC VF-HP790G and VF-HP840U. Scale: 1 unit = 24 mm.
   Measured in millimetres from the drawings in JVC's instructions LST1110-001C (pages 3, 4, 6 and 15) and LST0662-001B (pages 7, 8 and 19). Colours from product photos of the VF-HP790G.
   x counts from the middle of the mount (to the right as seen from the front on the front, as seen from the rear on the rear), y from the bottom, z from the lock handle to the rear. */
const U=1/24;
const LOOK={tally:[-.25,.3,-1],dip:[-.15,-1,-.45],lever:[1,.15,.3],tilt:[.35,.15,1],release:[-.25,.8,-1],base:[-.6,.2,.8],grip:[.55,.15,-1],hood:[-.5,.25,1],vents:[-.2,.5,-1]};
function buildVf(k,id){
 const T=k.T,PI=Math.PI,root=k.group(null,0,-130*U,45*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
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
 const OUT=n=>[[-115.2,86,6.5],[-115.2,256.8,6.5],[145.8,256.8,22],[145.8,217,2],[138.6,209,3],...(n?[[138.6,208,0],[133.3,204,3],[133.3,178.8],[138.6,178.8,1.5],[138.6,172,1.5],[133.3,172],[133.3,149],[138.6,149,1.5],[138.6,142,1.5],[133.3,142],[133.3,121,3],[138.6,115,3]]:[]),[138.6,83.5,3],[119,77.5,6],[66,77.5,5],[49,86,3]];

 /* ---------- case ---------- */
 const cs=new T.Group;root.add(cs);const C=o=>(cs.attach(o),o);
 C(slab(rp(OUT(1)),25.4,33.6,body,.4));C(slab(rp(OUT()),33.4,40.1,body));C(slab(rp(OUT().map(([x,y,r])=>[x*.997,170+(y-170)*.997,r])),40,40.8,blk));C(slab(rp(OUT()),40.7,57.3,body,1));
 /* screen frame in two steps */
 {const o=rrect(0,171,227,167.5,4);o.holes.push(rrect(0,173,205.6,146,.5,PT()));C(slab(o,12.1,25.6,front,.4));const i=rrect(0,173,206,146.4,.5);i.holes.push(rrect(0,172.35,189.2,138.5,1,PT()));C(slab(i,12.9,25.6,front));
  C(slab(rp([[-34.5,246.2],[-32,242.6],[32,242.6],[34.5,246.2]]),12.1,14,front));C(slab(rp([[-18,100.1],[-12,92],[12,92],[18,100.1]]),12.1,14,front));C(F(txt('JVC',8.4,{w:700}),0,96.6,12));
  const w=[[-94.6,241.6,13],[94.6,241.6,13],[94.6,103.1,13],[-94.6,103.1,13],[-94.6,241.6,13]],v=[[-84.6,236.6,18],[84.6,236.6,18],[84.6,108.2,18],[-84.6,108.2,18],[-84.6,236.6,18]];C(loft([w,v],dark));
  for(const x of [-108.4,108.4]){C(F(box(.35,60,.1,blk),x*.99,224,12));C(F(box(.35,50,.1,blk),x*.99,112,12));C(F(rb(1.8,3,.3,.3,blk,0),x*.985,170,12))}}
 /* rear bulge with the connector panel */
 {const r=(y,a,z,b=100)=>[[-b,y,57],[-a,y,z],[a,y,z],[b,y,57]];C(loft([[[-100,246.4,57],[-97,246.4,57],[97,246.4,57],[100,246.4,57]],r(246.4,97,60),r(228,92.5,67.4),r(200,88.7,75),r(133,88.7,75),r(129.6,94.5,72.4),r(86.4,94.5,72.4),[[-100,86.4,57],[-94.5,86.4,57],[94.5,86.4,57],[100,86.4,57]]].map(q=>q),body));
  const s=rrect(0,107.9,188,43,2);s.holes.push((()=>{const p=PT();p.absarc(44.9*U,107.3*U,8.5*U,0,PI*2,true);return p})());s.holes.push((()=>{const p=PT(),e=.579;p.absarc(-46*U,109.3*U,8.5*U,e,PI*2-e,false);p.absarc(-16.6*U,109.3*U,4.65*U,-PI/2,PI/2,false);p.closePath();return p})());
  const o=k.ext(s,1.2*U,body,.2*U);C(F(o,0,0,73.6));C(F(txt(' ',1),0,0,60))}
 {const o=G(txt('JVC',29.5,{w:700}),0,170,75.15);C(o)}
 C(G(rb(70,9,.4,.8,dark,.1),0,125.6,73.9));
 for(const w of [-88,-72,-48,48,72,88.5])C(G(rb(13.5,3.3,.3,.4,blk,0),w,249.6,57.2));
 for(const [w,y] of [[-60,251],[60,251],[110,221.7],[110,115.9]]){const o=new T.Group;o.add(cyl(3.2,.5,blk,20));put(o,cross(2.5),0,0,0);C(G(o,w,y,57.2))}
 P('case',cs,{zoom:15});
 {const g=new T.Group;root.add(g);for(let i=0;i<17;i++){const o=G(rb(2,6.9,.3,1,blk,0),(i-8)*4.05,126.3,74.35);g.attach(o)}P('vents',g,{zoom:4})}
 /* grip and its plate */
 {const g=new T.Group;root.add(g);const x=126.3,r=(y,b,c,z)=>[[x-b,y,57],[x-b,y,57+(z-57)*.55],[x-c,y,z],[x+c,y,z],[x+b,y,57+(z-57)*.55],[x+b,y,57]];g.attach(loft([r(244,11.5,9,58.5),r(236,11.5,9.5,63),r(222,11.5,9.4,66.2),r(212,11.5,7.5,67.2),r(207,11.5,5.3,67.2),r(94,11.5,5.3,67.2),r(91,11.5,9,66.6),r(89,11.5,9,65.5)],body,true));for(let i=0;i<9;i++)for(const w of [-130,-126.3,-122.5])g.attach(G(cyl(1,.25,blk,14),w,197.5-i*12,67.15));
  g.attach(G(rb(12.6,155,.6,5,dark,.2),-108.6,166.5,57.2));for(const y of [237,95.3]){const o=new T.Group;o.add(cyl(3.2,.4,blk,20));put(o,cross(2.5),0,0,0);g.attach(G(o,-110,y,57.8))}P('grip',g,{zoom:9})}

 /* ---------- front ---------- */
 {const g=new T.Group;root.add(g);g.attach(F(k.screen(169.2*U,128.4*U,1280,(c,a,b,st)=>drawScreen(c,a,b,st.cam||{off:true})),0,172.4,17.9));P('screen',g,{zoom:10})}
 {const g=new T.Group,f=st=>st.ty=='PGM'||(st.ty=='CALL'&&st.ph!==false)?'#ff2a1c':st.ty=='PVW'?'#2fe06a':'#e3e8ea';root.add(g);for(const [x,y,z] of [[-18.5,246,12],[18.5,246,12],[80,81.8,25.4]]){const o=new T.Group;o.add(rb(15,3.6,.3,.5,DK('#2a2d30',.4),0));put(o,lamp(14,2.7,f),0,0,.36);g.attach(F(o,x,y,z))}P('lamps',g,{zoom:9})}
 const lab=(s,x,y,h,z=25.3)=>F(txt(s,h),x,y,z);
 {const g=new T.Group;g.add(ring(14,9.8,2.6,front));put(g,cyl(9.8,1.2,dark),0,0,0);put(g,rb(18.4,8.6,.4,4.2,blk,.1),0,0,1.1);const w=new T.Mesh(new T.CylinderGeometry(6.5*U,6.5*U,4*U,36),key);w.rotation.z=PI/2;put(g,w,0,0,-1.2);for(let i=0;i<30;i++){const t=i/30*PI*2,o=box(4.05,.55,.35,metD);o.rotation.x=-t;put(g,o,0,Math.sin(t)*6.5,-1.2+Math.cos(t)*6.5)}F(g,128.2,239.2,25.4);P('menu',g,{zoom:3,press:.6*U})}
 {const g=new T.Group;g.add(rb(15.6,13.4,1.1,4,front,.3));put(g,rb(12,9.9,.3,2.6,dark,.1),0,0,1.3);put(g,rb(8.3,6.2,1.5,1.5,key,.4),0,0,1.4);F(g,126.7,215.7,25.4);P('status',g,{zoom:3,press:.5*U});lab('STATUS',126.7,205.9,2.2,25.2);lab('MENU',138.4,224.2,2,25.2);F(ring(1.5,1.1,.06,wht),138.3,220.1,25.35);F(cyl(1,.06,wht,16),138.3,220.1,25.35);F(box(.25,4,.05,wht),138.3,217,25.35);F(box(2.6,.25,.05,wht),137,215.1,25.35)}
 for(const [i,l,y] of [['bright','BRIGHT',190.5],['contrast','CONTRAST',160.5],['peaking','PEAKING',130.5]]){const g=new T.Group;root.add(g);
  g.attach(slab(rp([[133.2,y-11.7],[119,y-10.6,6],[113.9,y-9,7],[113.9,y+9,7],[119,y+10.6,6],[133.2,y+11.7]]),24.2,25.6,dark,.2));g.attach(slab(rp([[133.2,y-9],[121,y-8.2,5],[116.6,y-7.6,5],[116.6,y+7.6,5],[121,y+8.2,5],[133.2,y+9]]),21.9,24.4,front,.4));g.attach(F(txt(l,2.05),125,y,21.75));
  g.attach(zcyl(8,24.8,33,key,128,y,40));for(let q=0;q<32;q++){const t=q/32*PI*2,o=box(.8,.9,8.2,key);o.rotation.z=t;g.attach(F(o,128+Math.cos(t)*8.2,y+Math.sin(t)*8.2,33))}
  if(i!='bright')for(const [s,a] of [['4',-.45],['5',0],['6',.45]]){const o=txt(s,1.5);o.rotation.z=a+PI/2;g.attach(F(o,128+Math.cos(a)*6.9,y+Math.sin(a)*6.9,24.7))}P(i,g,{zoom:3.4})}
 for(const [i,y,L] of [['one',109.5,[['1:1',103.5]]],['focus',94.5,[['FOCUS',88.7],['ASSIST',85.6]]]]){const g=new T.Group;g.add(rb(8.6,6.4,.5,1.4,blk,.1));put(g,rb(7.6,5.4,1.2,1.1,key,.3),0,0,.3);F(g,126,y,25.4);P(i,g,{zoom:3,press:.4*U});for(const [t,q] of L)lab(t,126,q,2,25.2)}

 /* ---------- rear ---------- */
 {const g=new T.Group;root.add(g);const T1=[[35.3,257],[39,260.3,2],[70.6,260.3,1],[79.8,250,1],[79.8,210.6,1],[74.4,205.4]];g.attach(prof(T1,-35.4,-33.6,wht));g.attach(prof(T1,33.6,35.4,wht));
  const f=st=>st.ty=='PGM'&&st.sw!='OFF'?'#ff2a1c':'#e6eaea',L=T1.map(p=>[p[0],p[1]]);for(let i=0;i<5;i++){const [z1,y1]=L[i],[z2,y2]=L[i+1],h=Math.hypot(z2-z1,y2-y1),q=new T.Group;q.add(lamp(67.2,h+.15,f));RE.add(q);q.position.set(0,(y1+y2)/2*U,(z1+z2)/2*U);q.rotation.x=-Math.atan2(z2-z1,y1-y2)*1;g.attach(q)}
  P('tally',g,{zoom:7});
  const t=new T.Group;root.add(t);t.attach(prof([[35.3,256],[35.3,261.6,1],[61.5,261.6,1],[61.5,256]],-15,15,body));const top=k.face(root,'top',0,0,0),r=new T.Group;r.add(ring(3.8,2.4,.4,metD));put(r,cyl(2.4,.1,blk),0,0,.1);top.add(r);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(0,261.5*U,-50.8*U));top.worldToLocal(w);r.position.copy(w);t.attach(r);P('tab',t,{zoom:4})}
 const Q=74.6,lb=(s,w,y,h=2.6)=>G(txt(s,h),w,y,Q+.15);
 lb('DC INPUT',-69.4,123.7);lb(id=='840'?'RETURN':'SDI INPUT',-45.6,123.7);lb('VF CABLE',47.1,123.7);lb('TALLY',75.7,123.7);lb('ON',63,113.7);lb('OFF',62.5,107.7);
 {const g=new T.Group;g.add(rb(23.2,25,.9,.8,metD,.2));for(const [x,y] of [[8.1,9.6],[-8.1,-9]])put(g,cross(1.7,met),x,y,.7);put(g,ring(8.8,7.9,1.2,met),0,0,.6);put(g,cyl(7.9,.2,blk),0,0,1);for(const [x,y] of [[-4.3,0],[-1.6,-3.5],[1.9,-2.6],[4.1,.7]])put(g,cyl(.75,1.4,gold,12),x,y,1.1);put(g,box(2,1.4,.6,blk),5.6,5.7,1.3);G(g,-69.8,107.3,Q-.1);P('dc',g,{zoom:3.6})}
 {const g=new T.Group;put(g,cyl(8.4,.3,dark),0,0,0);put(g,ring(4.8,3.5,10.5,met),0,0,.2);put(g,cyl(3.5,5,wht),0,0,.2);put(g,cyl(1.1,7.5,gold,14),0,0,.2);for(const a of [-1,1])put(g,box(1.8,1.6,1.6,met),a*5.3,0,6.6);G(g,-44.9,107.3,72.5);P('bnc',g,{zoom:3})}
 {const g=new T.Group;put(g,rb(43,17,.2,8.4,blk,0),-17,0,0);const c=new T.Group;c.add(cyl(8.2,.8,dark));put(c,ring(8.2,7.2,1.7,metD),0,0,0);put(c,rb(10.8,9.4,.7,2.2,key,.2),0,-.6,.8);for(let i=0;i<20;i++)put(c,cyl(.42,.35,gold,10),((i%5)-2)*1.95,2.6-(i/5|0)*2.1,1.75);put(c,box(4.4,1,.5,metD),0,6,1);put(g,c,0,0,.1);G(g,46,109.3,72.5);P('vf',g,{zoom:3.6})}
 {const g=new T.Group;put(g,k.ext(rp([[-2.7,114.4,1],[-10,113.6,3],[-17,110,3],[-22,103.5,3],[-23.8,98.4,.5],[-14,92.5,1],[-2.7,92.5,3]]),4.6*U,DK('#24272d',.6),.4*U),0,0,.6);put(g,cyl(4.8,5.4,metD),-7.3,97,5);for(let i=0;i<24;i++){const t=i/24*PI*2;put(g,box(.5,.5,5,met),-7.3+Math.cos(t)*4.75,97+Math.sin(t)*4.75,5.2)}G(g,0,0,Q);P('holder',g,{zoom:3})}
 {const g=new T.Group;g.add(rb(15,19.3,.8,1.2,blk,.2));put(g,rb(12.6,15.4,.4,.8,dark,.1),0,0,.8);put(g,rb(5,6,3,.6,key,.3),0,0,1);G(g,76.1,110.2,Q);P('tsw',g,{zoom:3})}
 const bot=k.face(root,'bottom',0,0,0),onB=(o,x,y,z)=>{bot.add(o);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(x*U,y*U,-z*U));bot.worldToLocal(w);o.position.copy(w);return o};
 {const g=new T.Group;g.add(rb(50,11.4,.5,1.5,front,.15));put(g,cross(1.7),21.5,-1.5,.4);put(g,rb(3.4,2.4,.15,.6,blk,0),-21.5,1.5,.65);onB(g,-79,86,47.4);P('dip',g,{zoom:5})}

 /* ---------- mount ---------- */
 {const g=new T.Group;root.add(g);const s=rp([[-46,86.2],[46,86.2],[38,81.4,1],[38,72.7,.6],[-38,72.7,.6],[-38,81.4,1]]);g.attach(slab(s,16,72.4,body,.3));g.attach(slab(rp([[-24,88],[-17,81.5],[17,81.5],[24,88]]),12.6,16.4,body));
  for(const a of [-1,1])g.attach(prof([[19.9,72.8],[69.9,72.8],[69.9,50,3],[66,43,4],[58,35.5,6],[50,32.2,5],[45,31.7,3],[40,32.2,5],[32,35.5,6],[24,43,4],[19.9,50,3]],a<0?-24.9:22.9,a<0?-22.9:24.9,body));
  g.attach(slab(rrect(0,71.2,46,3,.2),20.2,69.6,body));g.attach(slab(rrect(0,51.5,34,1.4,.2),26,64,body));g.attach(slab(rrect(0,61,10,20,.5),38,52,dark));g.attach(slab(rrect(0,39,26,24,2),29.6,63,body,.4));g.attach(slab(rrect(0,35.6,42,17,2),32,62.6,body,.4));
  {const o=cyl(5.6,46,body,30),q=new T.Group;o.rotation.y=PI/2;q.add(o);g.attach(F(q,-23,48,45))}
  for(const a of [-1,1]){const q=new T.Group;q.add(ring(3.4,1.7,.7,scr));put(q,cyl(1.7,.2,blk,6),0,0,.2);q.rotation.y=a*PI/2;q.position.set(a*24.9*U,54.8*U,-44.9*U);root.add(q);g.attach(q)}
  g.attach(F(ring(6.2,2.6,3,scr),-14.7,34.4,29.6));g.attach(F(cyl(2.6,2,blk,6),-14.7,34.4,29.6));for(const w of [-14.7,14.7])g.attach(G(ring(3.5,2.4,1,scr),w,34.4,63));P('bracket',g,{zoom:7})}
 {const g=new T.Group,s=new T.Shape,N=96;for(let i=0;i<=N;i++){const t=i/N*PI*2,r=17.5-2.6*(.5+.5*Math.cos(t*6))**2.2,p=[Math.cos(t)*r*U,Math.sin(t)*r*U];i?s.lineTo(...p):s.moveTo(...p)}put(g,k.ext(s,8*U,key,.7*U),0,0,-9.3);put(g,cyl(9,.8,key),0,0,-.7);put(g,cyl(7.5,.1,dark),0,0,.1);put(g,cyl(4,.2,scr,6),0,0,.1);put(g,cyl(6.4,10.5,key),0,0,-20.5);put(g,cyl(4,9.5,scr),0,0,-29.8);F(g,14.8,34.4,.2);P('tilt',g,{zoom:4.6})}
 {const g=new T.Group;root.add(g);const B=[[24.6,27,.8],[67.6,26.6,2],[88.8,12,1],[90,10.4],[90,8.2],[24.6,8.2]];g.attach(prof(B,-20,20,body));
  for(const a of [-1,1]){g.attach(slab(rp([[a*20,8.6],[a*20,0,7],[a*10.6,0,.5],[a*10.6,2.4],[a*16,8.6]]),24.6,90,body));}
  P('base',g,{zoom:6});
  const r=new T.Group;r.add(rb(15,7.4,.6,.6,dark,.1));put(r,rb(10.4,6,2.4,.8,key,.5),0,0,.5);const q=new T.Group;q.add(r);r.rotation.x=-Math.atan2(21.2,14.6);G(q,0,17.4,81.4);P('release',q,{zoom:3})}
 {const g=new T.Group;g.add(cyl(7.4,6.2,body));put(g,cyl(9.2,3.6,key),0,0,4.6);for(let i=0;i<28;i++){const t=i/28*PI*2;put(g,box(.8,.8,3.4,key),Math.cos(t)*9.1,Math.sin(t)*9.1,4.7)}put(g,box(11,2.2,.5,scr),0,0,8);put(g,rb(17,4.6,2,2.2,key,.4),15,.2,.2);g.rotation.y=PI/2;g.position.set(20*U,13.6*U,-54.8*U);g.scale.x=-1;root.add(g);P('lever',g,{zoom:4})}

 /* ---------- hood ---------- */
 {const g=new T.Group;root.add(g);const HM=DK('#14161a',.8);HM.side=T.DoubleSide;const s=rrect(0,171,229.4,169.6,4.6);s.holes.push(rrect(0,171,227.2,167.6,4,PT()));g.attach(slab(s,-1,25,HM));const f=rrect(0,171,228.6,168.8,4);f.holes.push(rp([[-107,96],[-107,248],[107,248],[107,96]],PT()));g.attach(slab(f,-1,10.5,HM));
  const S=[[-1,253.6],[-104.5,253.6],[-104.5,193,6],[-10.7,95.5,6],[-1,95.5]];for(const a of [-1,1]){g.attach(prof(S,a<0?-112.8:111.4,a<0?-111.4:112.8,HM));g.attach(prof([[-91,254.2],[-104.5,254.2],[-104.5,193,6],[-10.7,95.2,6],[-1,95.2],[-1,107],[-6,109],[-91,196,1]],a<0?-113.6:112.7,a<0?-112.7:113.6,HM))}
  g.attach(prof([[-1,253.8],[-104.5,253.8],[-104.5,252.2],[-1,252.2]],-112.8,112.8,HM));g.attach(prof([[-91,254.4],[-104.5,254.4],[-104.5,253.6],[-91,253.6]],-113.6,113.6,HM));
  g.attach(slab(rp([[-40,87.5],[40,87.5],[32,81,1],[32,73,1],[-32,73,1],[-32,81,1]]),3,12.4,HM));g.attach(zcyl(6.4,-8,3.2,key,0,78.5));for(let i=0;i<30;i++){const t=i/30*PI*2;g.attach(F(box(.7,.7,9.6,metD),Math.cos(t)*6.3,78.5+Math.sin(t)*6.3,2.4))}
  k.extra('hood',g);P('hood',g,{zoom:15})}
 {const o=new T.Group;o.add(ring(6,3.2,3.2,metD));put(o,cyl(3.2,.4,blk),0,0,.2);F(o,0,78.5,16);P('hoodhole',o,{zoom:4})}
 return root;
}
