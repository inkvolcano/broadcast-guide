/* 3D model of the JVC VF-HP900G. Scale: 1 unit = 20 mm.
   Measured in millimetres from the drawings in JVC's instructions B5A-3500-20 (pages 10 to 13 and 21). Colours from JVC's own product photo.
   x counts from the middle (to the right as seen from the front on the front, as seen from the rear on the rear), y from the bottom, z from the tips of the knobs to the rear. */
const U=1/20;
const LOOK={large:[-.3,.25,-1],small:[-.25,.05,1],screw:[.15,-1,.3],vents:[.2,1,.5],side:[1,.15,.25]};
function buildVf(k){
 const T=k.T,PI=Math.PI,root=k.group(null,0,-80*U,30*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
 const body=DK('#1b1d1e',.7),front=DK('#17191a',.62),dark=DK('#0d0e0f',.75),blk=DK('#050606',.8),glass=k.mat('#050607',{roughness:.12,metalness:.05,envMapIntensity:.45}),key=DK('#141617',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3}),metD=k.mat('#7f8487',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),wht=k.mat('#dfe3e2',{roughness:.6}),ink='#e4e7e6',LINE=k.mat('#c9cdcc');
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.3)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||28}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,(z||0)*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o});
 const P=(i,o,q)=>{const w=LOOK[i];if(w){root.updateMatrixWorld(true);q={...q,n:new T.Vector3(...w).normalize().applyQuaternion(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).toArray(),az:0,el:.1}}return k.part(i,o,q)};
 const F=(o,x,y,z=0)=>put(FR,o,x,y,-z),G=(o,x,y,z)=>put(RE,o,x,y,z);
 const cross=(r,m=metD)=>{const g=new T.Group;g.add(cyl(r,1.2,m,18));for(const [w,h] of [[r*1.15,r*.28],[r*.28,r*1.15]])put(g,box(w,h,.12,blk),0,0,1.2);return g};
 const pts=(L,S=new T.Shape)=>{L.forEach(([x,y],i)=>i?S.lineTo(x*U,y*U):S.moveTo(x*U,y*U));S.closePath&&S.closePath();return S},rect=(x,y,w,h)=>pts([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]],new T.Path),hole=(x,y,r)=>{const p=new T.Path;p.absarc(x*U,y*U,r*U,0,PI*2,true);return p};
 const prof=(p,w,m,x=0)=>{const o=k.ext(pts(p),w*U,m,0),g=new T.Group;o.rotation.y=PI/2;o.position.set((x-w/2)*U,0,0);g.add(o);root.add(g);return g};
 const zb=y=>y>102?55.4-9.6*((y-102)/56.6)**1.7:y<44?55.4-9.6*((44-y)/44)**1.25:55.4,tilt=y=>Math.atan2(zb(y-1)-zb(y+1),2);
 /* the pocket behind the rear cover, as seen from behind */
 const K={x:-57,y:72,w:46,h:50,d:20};

 /* ---------- case ---------- */
 const cs=new T.Group;root.add(cs);
 F(rb(195,158.6,8.6,5.4,body,.6),0,79.3,22.6);
 F(rb(193.6,157.4,1.4,5,blk,0),0,79.3,23.4);
 {const V=[],I=[],N=10,R=5.4,secs=[[23,97.4,158.6,0],[45.8,95.9,158.4,.2]];for(let i=1;i<=14;i++){const q=1-i/14,z=55.4-9.6*q**1.5,t=(55.4-z)/9.6;secs.push([z,95.9-i*.05,102+56.4*t**(1/1.7),44*(1-t**.8)])}
  for(const [z,w,a,b] of secs)for(const [sx,sy,s0] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=N;i++){const t=(s0+i/N)*PI/2;V.push((sx*(w-R)+Math.cos(t)*R)*U,((sy>0?a-R:b+R)+Math.sin(t)*R)*U,-z*U)}
  const M=4*(N+1);for(let j=0;j<secs.length-1;j++)for(let i=0;i<M;i++){const a=j*M+i,b=j*M+(i+1)%M,c=a+M,d=b+M;I.push(a,b,c,b,d,c)}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(V,3));ge.setIndex(I);ge.computeVertexNormals();const bm=body.clone();bm.side=T.DoubleSide;const me=new T.Mesh(ge,bm);me.castShadow=me.receiveShadow=true;cs.add(me);
  const c=pts([[-95.1,43.8],[95.1,43.8],[95.1,102.2],[-95.1,102.2]]);c.holes.push(rect(K.x,K.y,K.w,K.h));G(k.ext(c,.3*U,body,0),0,0,55.1)}
 /* raised field around the rear cover and the connector panel */
 {const s=new T.Shape,p=(x,y)=>[x*U,y*U],r=14;s.moveTo(...p(-91.7,20));s.lineTo(...p(-91.7,117-r-4));s.quadraticCurveTo(...p(-91.7,117),...p(-91.7+r,117));s.lineTo(...p(91.7-r,117));s.quadraticCurveTo(...p(91.7,117),...p(91.7,117-r-4));s.lineTo(...p(91.7,20));s.lineTo(...p(84,14));s.lineTo(...p(83.4,38.2));s.lineTo(...p(-83.4,38.2));s.lineTo(...p(-84,14));s.closePath();s.holes.push(rect(K.x,K.y,K.w,K.h));s.holes.push(rect(-87,72.5,8.4,13));G(k.ext(s,4*U,body,.2*U),0,0,52)}
 /* pocket */
 {const g=new T.Group;put(RE,g,K.x,K.y,56-K.d);g.add(box(K.w+3,K.h+3,.8,dark));for(const a of [-1,1]){put(g,box(1,K.h+2,K.d-1.5,dark),a*(K.w/2+.6),0,.6);put(g,box(K.w+2,1,K.d-1.5,dark),0,a*(K.h/2+.6),.6)}
  for(const x of [-1,1])for(const y of [-1,1]){const b=ring(2.8,1.4,K.d-1.2,body);put(g,b,x*(K.w/2-3.4),y*(K.h/2-3.4),.6)}put(g,box(9,13,12,blk),-27,.5,3);cs.attach(g)}
 /* air slots on top, holes at the sides, screws */
 {const vt=new T.Group;root.add(vt);const top=k.face(vt,'top',0,0,0);root.updateMatrixWorld(true);for(const a of [-1,1])for(let i=0;i<12;i++){const o=rb(1.7,11,.35,.8,blk,0);top.add(o);const w=root.localToWorld(new T.Vector3(a*(48.6+i*2.9)*U,158.5*U,-35.5*U));top.worldToLocal(w);o.position.copy(w)}P('vents',vt,{zoom:6})}
 {const g=new T.Group;root.add(g);for(const a of [-1,1])for(const [y,r] of [[136.8,2.2],[78.4,3.1],[49.6,2.2]]){const q=new T.Group;q.add(ring(r,r*.72,.5,metD));put(q,cyl(r*.72,.2,blk,18),0,0,.1);q.rotation.y=a*PI/2;q.position.set(a*96.8*U,y*U,-30.5*U);g.add(q)}P('side',g,{zoom:8})}
 for(const x of [-91,91])for(const [y,z] of [[153,46.6],[5.7,46.8]]){const g=new T.Group;g.add(cyl(3.4,.5,blk,20));put(g,cross(2.4),0,0,.2);G(g,x*.985,y,z+.1);g.rotation.x=y>80?-.35:.3;cs.attach(g)}
 {const L=[];for(let i=0;i<19;i++){const o=rb(3,5,.4,1.2,blk,0);G(o,(553+i*35-868)/8.76,39.6,56.05);cs.attach(o)}}
 /* front panels */
 {const g=new T.Group;put(FR,g,0,0,-14);put(g,rb(190.8,129.3,5.8,2,front,.5),0,90.3,0);put(g,rb(190.8,22.6,4.5,2,front,.4),0,13.4,0);put(g,txt('JVC',4.6,{w:700}),0,31.5,6.4);cs.attach(g)}
 P('case',cs,{zoom:14});

 /* ---------- screen, tally ---------- */
 {const g=new T.Group;put(FR,g,0,0,-7.7);put(g,rb(184.2,105.1,.3,2,k.mat('#0b0c0d',{roughness:.3}),.05),0,89.95,0);put(g,box(163.3,97.2,.1,glass),.9,90.4,.32);const s=k.screen(151*U,94.4*U,1536,(c,a,b,st)=>drawScreen(c,a,b,st.cam||{off:true}));put(g,s,.9,90.4,.5);P('screen',g,{zoom:10});
  const h=new T.Group;put(FR,h,0,0,-7.7);for(const x of [-87.7,87.7])for(const y of [138.2,41.7]){put(h,ring(1.1,.65,.3,metD),x,y,.3);put(h,cyl(.65,.1,blk,14),x,y,.35)}P('cover',h,{zoom:9})}
 const lamp=(w,h,f)=>k.screen(w*U,h*U,64,(c,a,b,st)=>{const q=f(st);c.fillStyle=q;c.fillRect(0,0,a,b)}),mix=(t,a,b)=>'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*t))+')';
 {const g=new T.Group;g.add(rb(35.1,3,.5,1.4,DK('#2a2c2d',.35),.1));put(g,lamp(32.6,2,st=>mix(st.ts||0,[52,56,58],[255,34,24])),0,0,.62);F(g,0,149.5,7.6);P('small',g,{zoom:4})}
 {const g=new T.Group,c=n=>{const L=[];for(let i=0;i<=10;i++){const y=159.6-i*5.2;L.push([48-n+12.5*Math.sin(i/10*PI/2),y])}return L};root.add(g);
  g.add(prof([[38,159.4],...c(1.8),[57,103.2],[38,103.2]],66,body));g.add(prof([[37,160.4],...c(0),[56.5,105.6],[40,105.6]],60,body));
  const w=k.face(g,'right',0,0,0),L=c(-.15),N=10;for(let i=0;i<N;i++){const [z1,y1]=L[i],[z2,y2]=L[i+1];let a=y1,b=y2,za=z1,zz=z2;if(a>156.8){za+=(z2-z1)*(a-156.8)/(a-b);a=156.8}if(b<112.2){if(a<=112.2)break;zz=za+(z2-za)*(a-112.2)/(a-b);b=112.2}const h=Math.hypot(a-b,zz-za),q=new T.Group,s=lamp(47.8,h+.1,st=>mix(st.tl||0,[226,230,229],[255,30,20]));q.add(s);put(w,q,0,(a+b)/2,(za+zz)/2);q.rotation.x=-Math.atan2(zz-za,a-b)}
  for(const a of [-1,1])put(w,box(.6,5.4,.5,blk),a*23.6,134.4,56.2);P('large',g,{zoom:6})}
 /* speaker holes */
 {const g=new T.Group,y0=(1420-242)/8.76;put(RE,g,(312-868)/8.76,y0,zb(y0)+.15);g.rotation.x=-tilt(y0);for(let r=0;r<5;r++)for(let i=0;i<(r%2?9:10);i++)put(g,cyl(.95,.15,blk,12),(r%2?1.6:0)+(i-4.5)*3.16,(2-r)*2.2,0);P('speaker',g,{zoom:4})}

 /* ---------- controls on the front ---------- */
 const Z=9.05,X=p=>(p-864)/8.744,Y=p=>(1432-p)/8.744,B=(id,px,py,led)=>{const g=new T.Group;g.add(rb(10.1,4.9,.5,1,blk,.1));put(g,rb(9,3.9,1.6,.7,key,.25),0,0,.2);if(led)put(g,led,0,0,2.2);F(g,X(px),Y(py),Z);P(id,g,{zoom:2.6,press:.6*U});return g},led=(f,on)=>lamp(3.6,1,st=>f(st)?on:'#3a3e40'),L=(s,px,py,h=2.2,o)=>{const t=txt(s,h,o);F(t,X(px),Y(py),Z-.08);return t};
 {const g=new T.Group;g.add(ring(3.6,2.5,.6,metD));put(g,ring(2.5,1.75,.9,gold),0,0,0);put(g,cyl(1.75,.1,blk),0,0,.3);F(g,X(151),Y(1318),Z);P('phone',g,{zoom:2.6})}
 {const o=k.screen(2.4*U,2.4*U,64,(c,a,b,st)=>{c.clearRect(0,0,a,b);c.fillStyle=st.pw===false?'#33373a':st.on===false?'#ff9a2a':'#3fdc5a';c.beginPath();c.arc(a/2,b/2,a*.46,0,7);c.fill()});o.material.transparent=true;B('power',276,1318,o)}
 B('input',405,1318);B('f1',636,1276,led(s=>s.led?.[0],'#f2f5f4'));B('f2',523,1318,led(s=>s.led?.[1],'#f2f5f4'));B('f3',636,1364,led(s=>s.led?.[2],'#f2f5f4'));B('f4',750,1318,led(s=>s.led?.[3],'#f2f5f4'));B('cammenu',864,1276,led(()=>0,''));B('exit',864,1363);
 /* line around F1 to F4 */
 {const q=o=>[[477-o,1292-o],[590-o,1292-o],[590-o,1248-o],[682+o,1248-o],[682+o,1292-o],[795+o,1292-o],[795+o,1345+o],[682+o,1345+o],[682+o,1388+o],[590-o,1388+o],[590-o,1345+o],[477-o,1345+o]].map(([x,y])=>[X(x),Y(y)]),s=pts(q(1.6));s.holes.push(pts(q(-1.6),new T.Path));F(k.ext(s,.06*U,LINE,0),0,0,Z)}
 for(const [x,y,s] of [[636,1307,'▲'],[636,1332,'▼'],[575,1319,'◀'],[699,1319,'▶']])L(s,x,y,1.7);
 for(const [id,x,l] of [['vol',1034,'VOL./MENU/SET'],['bright',1213,'BRIGHT/F5'],['contrast',1392,'CONTRAST/F6'],['peaking',1572,'PEAKING/F7']]){const g=new T.Group;g.add(ring(7.2,5.6,.35,dark));const c=new T.Mesh(new T.CylinderGeometry(4.5*U,5.1*U,8.8*U,40),key);c.rotation.x=PI/2;put(g,c,0,0,4.7);const kn=new T.InstancedMesh(new T.BoxGeometry(.35*U,.35*U,8*U),dark,40),m=new T.Matrix4,e=new T.Euler;for(let i=0;i<40;i++){const t=i/40*PI*2;m.makeRotationFromEuler(e.set(0,0,t));m.setPosition(Math.cos(t)*4.82*U,Math.sin(t)*4.82*U,4.6*U);kn.setMatrixAt(i,m)}g.add(kn);put(g,cyl(4,.1,front),0,0,9);F(g,X(x),Y(1319),Z);P(id,g,{zoom:3,press:.6*U});L(l,x,1237,1.85)}
 for(const [s,x,y] of [['PHONE',151,1277],['⏻/I',276,1277],['INPUT',405,1277],['F2',523,1277],['F4',750,1277],['F1',636,1235],['F3',636,1403],['EXIT',864,1327]])L(s,x,y);
 F(rb(13.6,2.8,.05,.2,LINE,0),0,Y(1237),Z);{const t=txt('CAMERA MENU',1.35,{color:'#101213',w:600});F(t,0,Y(1237),Z-.16)}

 /* ---------- rear: cover, VF cable ---------- */
 {const g=new T.Group;put(RE,g,0,71.8,56.05);g.add(rb(166.3,58,1.1,3,body,.25));for(const x of [-65,65])for(const y of [-23,23.3])put(g,cyl(1.7,.1,blk,16),x,y,1.1);for(const x of [-78,78])for(const y of [-23.1,23.7])put(g,cross(2.8),x,y,1.1);put(g,txt('JVC',10,{w:700}),0,3,1.15);k.extra('rcover',g);P('rcover',g,{zoom:8})}
 {const g=new T.Group;put(RE,g,K.x,K.y,42);put(g,rb(9,18,8,1,dark,.3),14,4,0);put(g,box(1.4,13.5,4.4,metD),9.2,4,1.8);for(let i=0;i<13;i++)put(g,box(.5,.5,3.4,gold),8.4,4+(i-6)*.95,2.3);for(const y of [-7.6,15.6]){put(g,cyl(2.4,5,metD,20),14,y,0);put(g,cross(2),14,y,5)}P('vf',g,{zoom:3})}
 {const g=new T.Group;put(RE,g,K.x-15,K.y,46);g.add(rb(8,32,7,2.4,dark,.4));for(const y of [-11.5,11.5]){put(g,cyl(2.7,.1,blk,20),0,y,7);put(g,cross(2.1),0,y,6.4)}P('clamp',g,{zoom:3})}

 /* ---------- rear connectors ---------- */
 {const g=new T.Group,W=p=>(p-868)/8.76,H=p=>(1420-p)/8.76;put(RE,g,0,0,0);const s=pts([[-80.9,2.1],[80.9,2.1],[80.9,36.2],[-80.9,36.2]]);
  for(const x of [522,706])s.holes.push(hole(W(x),H(1263),8.9));s.holes.push(rect(W(1026.5),H(1261),44,16.6));put(g,k.ext(s,11*U,body,.3*U),0,0,43.4);put(g,box(161,33,.6,dark),0,19,43);
  const Q=54.4,lb=(t,x,y,h=1.85)=>put(g,txt(t,h),W(x),H(y),Q+.33);
  lb('CAMERA',218,1160);lb('OFF',299,1160);lb('DC IN',373,1160);lb('IN',522,1160);lb('— SDI —',612,1160);lb('OUT',706,1160);lb('⭠ USB',925,1158);lb('HDMI',1113,1158);lb('DC IN',1396,1154);for(const x of [230,299,370])put(g,box(.25,1.2,.05,LINE),W(x),H(1181),Q+.33);
  {const o=new T.Group;o.add(rb(23.6,17.7,1.6,1.4,dark,.3));put(o,rb(19.6,14,.3,.8,blk,0),0,0,1.6);const r=new T.Group;r.add(rb(16,10,2.4,.8,key,.3));put(r,txt('II',4.4),-5,0,3.3);put(r,txt('○',3.6),0,0,3.3);put(r,txt('I',4.4),5,0,3.3);put(o,r,0,0,1.6);put(g,o,W(299),H(1264),Q);P('switch',o,{zoom:3.6})}
  for(const [id,x] of [['sdiin',522],['sdiout',706]]){const o=new T.Group;o.add(ring(8.7,6.4,9.9,dark));put(o,ring(5,3.6,10,met),0,0,0);put(o,cyl(3.6,6,wht),0,0,0);put(o,cyl(1.3,8,gold,16),0,0,0);for(const a of [-1,1])put(o,box(2,1.4,1.6,met),a*5.4,0,7);put(g,o,W(x),H(1263),44.2);P(id,o,{zoom:3.4})}
  put(g,rb(43.8,16.4,9.4,1.6,dark,.2),W(1026.5),H(1261),43.8);
  {const o=new T.Group;o.add(k.frame(15.9*U,8.6*U,2*U,1.2*U,.8*U,metD));put(o,box(13.4,6.4,.2,blk),0,0,.2);put(o,box(11.4,2,.8,wht),0,1.1,.3);for(let i=0;i<4;i++)put(o,box(1,.4,.6,gold),(i-1.5)*2.6,-.3,.4);put(g,o,W(929),H(1262),53.2);P('usb',o,{zoom:3})}
  {const o=new T.Group,q=[[-7.4,3],[7.4,3],[7.4,-.8],[5.4,-3],[-5.4,-3],[-7.4,-.8]];o.add(k.ext(pts(q.map(([a,b])=>[a*1.1,b*1.12])),1.4*U,metD,0));put(o,k.ext(pts(q.map(([a,b])=>[a*.96,b*.86])),.2*U,blk,0),0,0,1.35);put(o,box(10.4,1.3,.5,wht),0,.2,1.5);put(g,o,W(1113),H(1262),53.2);P('hdmi',o,{zoom:3})}
  {const o=new T.Group;o.add(rb(35.5,22,.8,.3,metD,.1));for(const x of [-13.3,13.3])put(o,cross(2.9),x,0,.8);put(o,ring(8.6,7.6,.9,met),0,0,.6);put(o,cyl(7.6,.2,blk),0,0,.7);for(const [x,y] of [[-.5,5],[2.5,2.5],[3.5,-2.5],[0,-5]])put(o,cyl(.95,1.4,gold,12),x,y,.8);put(o,box(.6,4.2,.3,metD),-3.8,0,.9);put(g,o,W(1396),H(1263),Q);P('dcin',o,{zoom:3.4})}
 }
 {const f=k.face(root,'bottom',0,0,0),g=new T.Group;f.add(g);g.add(ring(5,3.1,.6,metD));put(g,cyl(3.1,.2,blk),0,0,.1);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(0,0,-30*U));f.worldToLocal(w);g.position.copy(w);P('screw',g,{zoom:5})}
 return root;
}
