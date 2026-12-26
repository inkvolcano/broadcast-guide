/* Eartec Lazer-Pro bone conduction headset. 1 unit = 10 mm.
   Side and front measured in the pictures of the manual (p. 1 and 2) and Eartec's product pictures. Eartec gives no size: the ear pieces are taken 27 mm high.
   Working space: x = to the front, y = up, z = outward on the wearer's right side. */
function buildLZ(k){
 const H=HL(k,1/10),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),C=H.frame(root,[0,14,28],[0,0,1],[0,1,0]),M=(c,r=.5)=>k.mat(c,{roughness:r}),gy=()=>M('#1f2226',.5),W='#e6eaea',glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
 const sign=(w,h,px,draw)=>{const s=k.screen(m(w),m(h),px,(c,a,b)=>{c.clearRect(0,0,a,b);draw(c,a,b)});s.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.material.depthWrite=false;o.castShadow=false}});return s};
 /* band behind the neck and the two ear hooks */
 const B=H.group(C),bc=H.curve([[-76,25,53.5],[-96,25,52],[-106,25,46],[-110,25,34],[-111,25,0],[-110,25,-34],[-106,25,-46],[-96,25,-52],[-76,25,-53.5]],90);B.add(H.sweep(bc.map(p=>[...p,2.3,1.5]),[0,1,0],gy(),14));k.part('neck',B,{zoom:20,n:[0,.6,1]});
 for(const s of [1,-1]){const A=H.group(C),P=H.curve([[-82,24.6,54.5],[-79,22.6,54.5],[-75,20.6,54.2],[-60,20.4,51],[-46,21,47],[-39,25.5,43.6],[-31,33,39],[-22,37.8,35],[-13,38.6,31],[-4,34.5,27],[2.5,26,23.6],[6,15.5,21],[7,8,19.6]],90),n=P.length-1;
  A.add(H.sweep(P.map((p,i)=>{const x=p[0],y=p[1],t=i/n,bar=x<-46?Math.min(1,(x+82)/6):Math.max(0,1-(x+46)/10),lat=3.6+(1-bar)*(t>.6?(t-.6)*6:0);return [p[0],p[1],s*p[2],x<-79?2+(x+82)*.5:lat,x<-46?2.4+bar*3.9:3+bar*3.3]}),[0,0,1],gy(),20));k.part('hook',A,{zoom:16,n:[0,0,s]})}
 /* ear pieces */
 const pod=[[-11.6,9.6],[-6,13],[5,13.2],[10.4,8],[12.8,-1],[12.6,-8],[8.6,-13],[-1.5,-13.2],[-9.6,-9],[-12.6,-.6]],PO=H.ccw(new T.CatmullRomCurve3(pod.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal').getSpacedPoints(84).slice(0,84).map(p=>[p.x,p.y]));
 const pods={};for(const s of [1,-1]){const F=H.frame(C,[0,0,s*19],[s,0,0],[0,1,0]),Q=s>0?PO:H.ccw(PO.map(([x,y])=>[-x,y]));F.rotateY(s*.12);const g=H.group(F);g.add(H.loft([[-7.5,H.inset(Q,1.4)],[-6.4,H.inset(Q,.3)],[-5,Q],[6,Q],[7.6,H.inset(Q,.5)],[8.6,H.inset(Q,1.6)]],gy())[0]);k.part(s>0?'right':'left',g,{zoom:9,n:[0,0,1]});
  const p=H.group(F);p.add(H.loft([[-10.4,H.inset(Q,4.6)],[-9.6,H.inset(Q,3.2)],[-7.4,H.inset(Q,2.2)]],M('#5b6063',.75))[0]);k.part('pad',p,{zoom:10,n:[0,0,-1]});pods[s]=F}
 const F=pods[1];
 {const g=H.group(F,-8,1.6,8.55);g.add(H.lathe([[0,.35],[1,.25],[1.4,0]].reverse(),M('#a9b0b4',.3),20));for(const [c,e] of [['#ff2a1f','red'],['#2b7bff','blue']]){const l=H.lathe([[0,.45],[1.05,.32],[1.46,0]].reverse(),glow(c),20);g.add(l);k.extra(e,l)}k.part('led',g,{zoom:4.6,n:[0,0,1]})}
 {const g=H.group(F,-3.6,-4.8,8.5);g.add(H.ring(4,3.5,.25,'#050607'));g.add(H.lathe([[0,1.7],[2.8,1.65],[3.3,1.3],[3.45,0]].reverse(),M('#1a1d20',.45),32));k.part('power',g,{press:.05,zoom:4.6,n:[0,0,1]})}
 H.put(F,H.cyl(.55,.12,'#000000'),3.4,-9.2,8.55);
 /* USB port under the left ear piece */
 {const L=pods[-1],g=H.frame(L,[-3.4,-13,0],[1,0,0],[0,0,1]);g.add(H.box(9.4,4.4,.5,1.6,'#050607',.1));H.put(g,H.plate(H.ccw([[-3.6,1.2],[3.6,1.2],[3.6,-.2],[2.6,-1.2],[-2.6,-1.2],[-3.6,-.2]]),.3,k.mat('#9aa1a4',{metalness:.8,roughness:.35}),.05),0,0,.45);H.put(g,H.box(5.6,1.3,.2,.2,'#000000',.03),0,.1,.72);k.part('usb',g,{zoom:4.6,n:[0,0,1]})}
 /* logo on the right hook */
 {const g=H.frame(C,[-62,20.9,55.9],[.965,0,-.262],[0,1,0]);H.put(g,sign(31,8,768,(c,a,h)=>{const R=(u,v,b,d,f)=>{c.fillStyle=f;c.fillRect(h*u,h*v,h*b,h*d)};R(0,0,1,1,'#0a0a0b');R(.26,.2,.5,.6,'#f0541c');R(.18,.17,.3,.08,'#ffe11a');R(.08,.3,.3,.08,'#ffe11a');R(.18,.43,.3,.08,'#ffe11a');R(.56,.5,.34,.1,'#ffe11a');R(.68,.5,.1,.34,'#ffe11a');c.textBaseline='middle';c.font=`italic 800 ${h*.68}px Arial,Helvetica,sans-serif`;c.fillStyle='#f3e413';c.fillText('EAR',h*1.12,h*.54);const u=c.measureText('EAR').width;c.fillStyle='#f0501c';c.fillText('TEC',h*1.12+u,h*.54)}),0,0,.05);k.part('label',g,{zoom:8,n:[0,0,1]})}
 /* microphone arm and capsule with the volume buttons */
 {const g=H.group(C),D=new T.Vector3(28,-21,-29).normalize(),d=[D.x,D.y,D.z],Mt=()=>M('#0b0c0e',.42);
  g.add(H.sweep([[9.4,-9.5,18,3,3],[12.6,-12.4,16.6,2.6,2.6],[17,-16.4,14,2.1,2.1]],[0,0,1],gy(),16));g.add(H.goose([[16,-15.6,14.6],[26,-24.6,5],[34,-30.6,-4],[42,-36,-13]],1.75,'#0b0c0e',M('#15181a',.5),46));k.part('boom',g,{zoom:12,n:[0,0,1]});
  /* capsule frame: y = along the arm to the tip, z = to the mouth */
  const Y=D.clone(),mouth=new T.Vector3(-.75,.1,-.65),Z=mouth.sub(Y.clone().multiplyScalar(mouth.dot(Y))).normalize(),X=Y.clone().cross(Z),K=H.frame(C,[42,-36,-13],[X.x,X.y,X.z],[Y.x,Y.y,Y.z]);
  const col=H.lathe([[0,-1],[2.8,-1],[3.1,-.4],[3.1,4],[0,4]],Mt(),24);col.rotation.x=-Pi/2;K.add(col);const S=H.loft([[0,H.rr(7.4,6.6,2.4)],[.8,H.rr(8.6,7.8,3)],[41,H.rr(8.6,7.8,3)],[42,H.rr(7.4,6.6,2.4)]],Mt())[0];S.rotation.x=-Pi/2;S.position.y=m(3.6);K.add(S);k.part('mic',K,{zoom:8,n:[0,0,1]});
  for(const [p,y,t] of [['volup',16,'+'],['voldn',27.5,'−']]){const b=H.group(K,0,y,3.75);b.add(H.box(4.4,8.6,.35,2.1,'#030404',.05));b.add(H.box(3.6,7.6,.95,1.75,M('#202427',.45),.3));const l=H.text(t,2.6,'#8d9599',{w:600});H.put(b,l,0,0,.98);k.part(p,b,{press:.03,zoom:4.6,n:[0,0,1]})}
  {const b=H.group(K,0,38,3.75);b.add(H.box(4.4,7.4,.3,2.1,M('#2c3337',.8),.05));for(let i=-2;i<=2;i++)for(let j=-3;j<=3;j++)if(Math.abs(i)+Math.abs(j)<5)H.put(b,H.cyl(.22,.05,'#050607'),i*.75,j*.95,.3);k.part('screen',b,{zoom:4.6,n:[0,0,1]})}}
 return root}
