/* EK 6042 with its adapters. Sizes in mm from the drawings on PDF pages 4 to 11 of the manual, scaled to the sizes in the specifications (90 x 26 mm; 107 mm high alone, 135 mm with the GA 6042 BP, 44 mm deep with the batteries).
   x to the right, y up from the lower edge of the head, z from the back (-13) to the front (13). */
function buildEK(k){
 const U=.045,N=SN(k,U),T=k.T,r=k.group(null,0,0,0);r.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.66,metalness:.12,envMapIntensity:.32,side:2,...o}),body=M('#0e0f10'),dk=M('#060707',{envMapIntensity:.15}),top=M('#5b5d5e',{roughness:.5,metalness:.35,envMapIntensity:.4}),key=M('#141516'),gloss=M('#050506',{roughness:.16,envMapIntensity:.55}),steel=k.mat('#7c7e7f',{roughness:.4,metalness:.6,envMapIntensity:.5}),fin=M('#131415',{roughness:.55}),W='#e4e6e5';
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t),h=x=>20.5+3.5*ss((31.8-Math.abs(x))/10.4);
 /* HEAD: outline with rounded corners and an open notch at each end */
 {const R=3.5,zc=x=>{const a=Math.abs(x);return a>45-R?13-R+Math.sqrt(Math.max(0,R*R-(a-45+R)**2)):13},zn=x=>{const a=Math.abs(x);return a<38.2?-1:a>41.6?3.4:Math.sqrt(Math.max(0,3.4**2-(41.6-a)**2))};
  const X=[];for(let i=0;i<=16;i++)X.push(45-R*(1-Math.cos(i/16*Math.PI/2)));for(let x=41.3;x>38.2;x-=.3)X.push(x);X.push(38.2);for(let x=37.5;x>0;x-=.75)X.push(x);X.push(0);X.sort((a,b)=>a-b);const XX=X.slice(1).map(x=>-x).reverse().concat(X);
  const mk=(quads,mat)=>{const v=[],ix=[];for(const q of quads){const n=v.length/3;for(const p of q)v.push(...p);ix.push(n,n+1,n+2,n,n+2,n+3)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mat)};
  const tq=[],ch=[],wq=[],f=3;
  for(let i=1;i<XX.length;i++){const a=XX[i-1],b=XX[i];for(const e of [1,-1]){const za=e*zc(a),zb=e*zc(b),ia=e*(zc(a)-.6),ib=e*(zc(b)-.6),na=zn(a)<0?0:e*zn(a),nb=zn(b)<0?0:e*zn(b);
    tq.push([[a,h(a),na],[b,h(b),nb],[b,h(b),ib],[a,h(a),ia]]);ch.push([[a,h(a),ia],[b,h(b),ib],[b,h(b)-.7,zb],[a,h(a)-.7,za]]);wq.push([[a,h(a)-.7,za],[b,h(b)-.7,zb],[b,0,zb],[a,0,za]]);
    if(zn(a)>=0||zn(b)>=0)wq.push([[a,h(a),na],[b,h(b),nb],[b,f,nb],[a,f,na]]);wq.push([[a,0,0],[b,0,0],[b,0,zb],[a,0,za]])}}
  for(const e of [1,-1]){for(const s of [1,-1])wq.push([[e*45,0,s*3.4],[e*45,0,s*9.5],[e*45,h(45)-.7,s*9.5],[e*45,h(45)-.7,s*3.4]],[[e*45,h(45)-.7,s*3.4],[e*45,h(45)-.7,s*9.5],[e*45,h(45),s*9.5],[e*45,h(45),s*3.4]]);wq.push([[e*45,0,-3.4],[e*45,0,3.4],[e*45,f,3.4],[e*45,f,-3.4]],[[e*38.2,f,-3.4],[e*45,f,-3.4],[e*45,f,3.4],[e*38.2,f,3.4]])}
  r.add(mk(tq,top));r.add(mk(ch,top));r.add(mk(wq,body));
  const g=new T.Group;for(const e of [1,-1]){const s=k.group(g,e*41.9,f,0);s.rotation.x=-Math.PI/2;k.put(s,k.cyl(2.6,1.7,steel),0,0,0);k.put(s,k.cyl(.75,.05,dk),0,0,1.7);k.put(s,k.box(4.2,.5,.1,dk),0,0,1.75)}r.add(g);k.part('fix',g,{zoom:5,n:[.3,1,.4]})}
 const F=k.group(r,0,0,13),K=k.group(r,0,0,-13);K.rotation.y=Math.PI;
 const torx=(p,x,y)=>{const g=k.group(p,x,y,0);k.put(g,k.ring(2.5,2.1,.12,M('#2a2c2d')),0,0,0);k.put(g,k.cyl(2.1,.1,M('#1d1f20')),0,0,0);k.put(g,k.cyl(1.15,.06,dk,{seg:6}),0,0,.1);return g};
 for(const p of [F,K])for(const e of [1,-1])torx(p,e*33.4,5.5);
 {const w=new T.Group;w.add(k.rbox(15.7,14.7,.35,1,M('#1b1c1d'),.1));const g=k.rbox(15,14,.1,.8,'#0c0a0b',.03);g.material=new T.MeshBasicMaterial({color:new T.Color('#0a0708').convertSRGBToLinear()});k.screens.push(s=>g.material.color.set(s.led&&s.led.ir?'#2f6bff':'#0a0708').convertSRGBToLinear());k.put(w,g,0,0,.33);k.put(F,w,-13.9,12.05,0);k.part('ir',w,{zoom:4.5,n:[0,0,1]});
  const u=new T.Group;u.add(k.rbox(11.1,14.7,.45,1,M('#1b1c1d'),.12));k.put(u,k.rbox(10.5,14.1,.1,.8,M('#101112'),.03),0,0,.42);k.put(u,k.text('USB',{h:2.1,w:700,color:'#b9bcbc'}),0,1.35,.56);k.put(F,u,.2,12.05,0);k.part('usb',u,{zoom:4.5,n:[0,0,1]});
  N.t(F,'IR',-23.6,6.3,.06,1.9,{color:W});N.t(F,'CH1',-32.3,16.8,.06,1.9,{color:W});N.t(F,'CH2',33.4,16.8,.06,1.9,{color:W})}
 /* the two lights run over the front edge */
 for(const [id,e] of [['led1',-1],['led2',1]]){const g=new T.Group,m=new T.MeshBasicMaterial({color:'#35d04f'}),y=h(27.8);const a=k.mesh(new T.BoxGeometry(2.3,.5,6),m),b=k.mesh(new T.BoxGeometry(2.3,5.4,.5),m);k.put(g,a,0,y-.05,10.3);k.put(g,b,0,y-2.5,13);const c=k.mesh(new T.CylinderGeometry(1.15,1.15,.5,18),m);k.put(g,c,0,y-.05,7.3);const mm=g.children;k.screens.push(s=>{const v=s.led?s.led[id=='led1'?'ch1':'ch2']:'green';mm.forEach(q=>q.material.color.set({green:'#35d04f',yellow:'#ffd02e',red:'#ff3b30'}[v]||'#3b3d3c').convertSRGBToLinear())});k.put(r,g,e*27.8,0,0);k.part(id,g,{zoom:4,n:[0,.8,1]})}
 /* TOP. local x right, local y to the back */
 const P=k.face(null,'top',0,0,0);r.add(P);const at=(o,x,z,y)=>k.put(P,o,x,-z,y);
 const btn=(id,x,z,dr)=>{const g=new T.Group;g.add(k.rbox(6.5,5.4,.9,1,key,.25));dr(g);at(g,x,z,h(x)-.1);k.part(id,g,{zoom:3.2,n:[0,.3,1],press:.35})},ln=(g,x1,y1,x2,y2)=>{const L=Math.hypot(x2-x1,y2-y1),b=k.box(L+.5,.55,.06,W);b.rotation.z=Math.atan2(y2-y1,x2-x1);k.put(g,b,(x1+x2)/2,(y1+y2)/2,.92)};
 btn('up',-39.2,-7.5,g=>{ln(g,-1.1,-.8,0,.8);ln(g,0,.8,1.1,-.8)});btn('down',-39.2,7.6,g=>{ln(g,-1.1,.8,0,-.8);ln(g,0,-.8,1.1,.8)});btn('esc',39.2,-7.5,g=>{ln(g,-.9,-.9,.9,.9);ln(g,-.9,.9,.9,-.9)});btn('set',39.2,7.6,g=>{ln(g,-1.2,-.1,-.4,-.9);ln(g,-.4,-.9,1.2,.9)});
 const pr=(s,x,z)=>at(k.text(s,{h:1.75,w:700,color:W}),x,z,h(x)+.06);pr('SYNC',-33.1,-9.2);pr('AUTO',-33.1,8.4);pr('SCENE',33,8.4);{const g=new T.Group;N.power(g,0,0,1.15,0,W);at(g,33.8,-8.4,h(33.8)+.06)}
 {const g=new T.Group;g.add(k.rbox(27.1,15.8,.6,1.2,M('#17181a'),.2));k.put(g,k.rbox(25.9,14.6,.1,.8,gloss,.03),0,0,.56);k.put(g,k.screen(23.2,11.6,1024,(c,w,H,s)=>ekDraw(c,w,H,s.ch&&!['menu','sub','opt'].includes(s.k)?s:s.ch?{...s,k:'std'}:null)),0,0,.7);at(g,-7.6,2.2,23.95);k.part('display',g,{zoom:3.2,n:[0,.25,1]})}
 /* AUX socket under its cover */
 const mini=(o=1)=>{const g=new T.Group;g.add(k.ring(6.6,5.6,.7,M('#2b2d2e')));k.put(g,k.ring(5.5,4.6,3.2*o,steel),0,0,.05);k.put(g,k.cyl(4.6,.1,dk),0,0,.05);k.put(g,k.box(2.4,1,2.6*o,M('#26282a')),0,-4.3,1.3*o);for(const [x,y] of [[-2.2,.6],[2.2,.6],[-1.5,-1.9],[1.5,-1.9],[0,0]])k.put(g,k.cyl(.45,2.2*o,'#c9b06a'),x,y,.1);return g};
 at(k.rbox(14.4,15.7,.12,.6,dk,.03),13.9,2.2,23.98);{const s=mini(.27);at(s,13.9,2.6,24.05);k.part('aux',s,{zoom:3.2,n:[0,.3,1]})}
 {const c=new T.Group;at(c,13.9,2.2,24.05);c.add(k.rbox(14.4,15.7,1.2,.9,M('#121314'),.3));k.put(c,k.text('AUX',{h:2,w:700,color:'#3f4243'}),0,.4,1.26);k.put(c,k.frame(12.4,13.6,.05,.2,.6,'#25282a'),0,0,1.22);{ln2(c)}k.put(c,k.rbox(4.4,3.2,1.2,.5,M('#121314'),.3),0,-9.2,0);const t=k.rbox(4.4,4.6,1.2,.5,M('#121314'),.2);const tg=k.group(c,0,-10.8,.3);tg.rotation.x=Math.PI/2;k.put(tg,t,0,-2.2,-.6);k.part('cover',c,{zoom:3.4,n:[0,.3,1]});k.extra('cov',c,true)}
 function ln2(c){for(const [a,b] of [[-1,-1],[1,1]]){const q=k.box(1.7,.25,.05,'#3f4243');q.rotation.z=a*.85;k.put(c,q,a*.55,6,1.26)}const q=k.box(2.4,.25,.05,'#3f4243');k.put(c,q,0,6.65,1.26)}
 /* antennas */
 for(const [id,e] of [['ant1',-1],['ant2',1]]){const g=new T.Group;g.add(k.ring(5,4.3,.35,steel));for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,q=k.box(1.2,.9,.5,steel);q.rotation.z=a;k.put(g,q,Math.cos(a)*4.7,Math.sin(a)*4.7,.3)}k.put(g,k.cyl(4.1,2.2,steel),0,0,.2);const kn=M('#121314');k.put(g,k.cyl(4.7,10,kn),0,0,2.2);for(let i=0;i<36;i++){const a=i/36*6.2832,q=k.box(.4,.4,9.4,kn);q.position.set(Math.cos(a)*4.72,Math.sin(a)*4.72,7.2);q.rotation.z=a;g.add(q)}
  k.put(g,k.cyl(4.3,16.5,kn),0,0,12.2);k.put(g,k.cyl(4.3,13.5,kn,{top:1.9}),0,0,28.7);for(let i=0;i<6;i++){const t=i/6;k.put(g,k.ring(4.35-2.3*t,3.2-1.9*t,.7,kn),0,0,28.7+i*2.15)}k.put(g,k.cyl(1.45,79,kn,{top:1.15}),0,0,42);const m=k.mesh(new T.CylinderGeometry(2.3,1.3,9,20),kn);m.rotation.x=Math.PI/2;k.put(g,m,0,0,122.5);const s=k.mesh(new T.SphereGeometry(2.3,20,12),kn);s.scale.z=.7;k.put(g,s,0,0,127);at(g,e*29.3,.4,h(29.3)-.1);k.part('ant',g,{zoom:15,n:[0,-1,.2]});k.extra('noant',g,true);const q=new T.Group;q.add(k.ring(5,4.2,.3,steel));k.put(q,k.ring(3.3,2.2,5,M('#b79a55',{metalness:.6,roughness:.35})),0,0,0);k.put(q,k.cyl(2.2,4.2,'#d9d8d0'),0,0,0);k.put(q,k.cyl(.65,4.4,'#6b5a2c'),0,0,0);at(q,e*29.3,.4,h(29.3)+.35);k.part('sma',q,{zoom:4,n:[0,-.5,1]});k.extra('noant',q)}
 /* the lower part of the receiver */
 {const g=new T.Group;k.put(g,k.rbox(70.2,83,16.9,2.4,M('#15171a',{roughness:.5,metalness:.35}),.8),0,-41.5,-8.45);const f=k.group(g,0,0,8.45);for(const [x,y] of [[-31,-26],[31,-26],[0,-3],[0,-34.5],[-23,-69],[23,-69]])torx(f,x,y);r.add(g);k.part('case',g,{zoom:12,n:[0,0,1]});k.extra('bp',g,true);k.extra('ba',g,true)}
 {const B=k.face(null,'bottom',0,-83,0);r.add(B);const g=new T.Group;g.add(k.frame(68.6,15.4,.3,1.2,1.6,M('#1a1c1e')));k.put(g,k.box(66,14.2,.06,dk),0,0,.03);const c=k.group(g,0,.4,0);c.add(k.rbox(30,6.9,2.2,.7,M('#0a0a0b'),.2));k.put(c,k.box(23.4,3.6,.1,M('#1f2122')),0,0,2.2);for(let i=0;i<30;i++)for(const y of [-1,1])k.put(c,k.box(.34,1.3,.12,'#b89f5e'),-11.3+i*.78,y,2.26);for(const e of [1,-1])k.put(c,k.box(1.6,2.6,.5,M('#26282a')),e*12.9,0,2.2);B.add(g);k.part('multi',c,{zoom:5,n:[0,0,1]});k.extra('bp',B,true);k.extra('ba',B,true)}
 /* GA 6042 BP backpanel adapter, and the same with the battery adapter behind it */
 const back=(ba)=>{const G=new T.Group;r.add(G);
  const s=k.put(G,k.rbox(90,101,25.7,3.2,body,.5),0,-51,-12.85);void s;k.put(G,k.box(89.4,.5,25.2,dk),0,-7.8,0);
  k.put(G,k.rbox(89.6,10,25.3,3.4,M('#121314'),.7),0,-106,-12.65);k.put(G,k.box(89.8,.3,25.6,dk),0,-101,0);
  const f=k.group(G,0,0,12.85);k.put(f,k.box(65.4,92,.1,dk),0,-54.5,0);for(let i=0;i<21;i++)k.put(f,k.box(2,92,.9,fin),-32+i*3.2,-54.5,.1);
  const b=k.group(G,0,0,-12.85);b.rotation.y=Math.PI;for(const e of [1,-1])k.put(b,k.box(1.8,101,.1,dk),e*38,-51,0);k.put(b,k.box(73,93,.1,dk),0,-47,0);for(let i=0;i<23;i++)k.put(b,k.box(2,93,.9,fin),-35.2+i*3.2,-47,.1);k.put(b,k.rbox(73.5,15,.8,.5,M('#121314'),.2),0,-103,0);
  k.part('bpcase',G,{zoom:15,n:[0,0,1]});
  /* belt clip */
  const c=new T.Group;for(const e of [1,-1]){const p=[[45.2*e,-38.5,0],[46.2*e,-38.5,0],[46.2*e,-14,0],[46.2*e,-10.6,4.5],[46.2*e,-10.6,15],[18.6*e,-10.6,15],[36*e,-83,15],[0,-83,15]].map(q=>new T.Vector3(...q)),Q=[p[0]];
    for(let i=1;i<p.length-1;i++){const R=[.8,2.4,2.4,3,3,5.5][i-1],a=p[i].clone().add(p[i-1].clone().sub(p[i]).setLength(Math.min(R,p[i-1].distanceTo(p[i])*.49))),d=p[i].clone().add(p[i+1].clone().sub(p[i]).setLength(Math.min(R,p[i+1].distanceTo(p[i])*.49)));for(let j=0;j<=7;j++){const t=j/7;Q.push(a.clone().multiplyScalar((1-t)**2).add(p[i].clone().multiplyScalar(2*t*(1-t))).add(d.clone().multiplyScalar(t*t)))}}Q.push(p.at(-1));
    for(let i=1;i<Q.length;i++){const d=Q[i].clone().sub(Q[i-1]),L=d.length();if(L<.01)continue;const m=k.mesh(new T.CylinderGeometry(.95,.95,L,14),steel);m.position.copy(Q[i-1]).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());c.add(m);const q=k.mesh(new T.SphereGeometry(.95,14,8),steel);q.position.copy(Q[i]);c.add(q)}}G.add(c);k.part('clip',c,{zoom:12,n:[0,0,1]});
  /* sockets underneath: local x to the left of the front, local y to the back */
  const D=k.group(G,0,-111,0);D.rotation.set(Math.PI/2,0,Math.PI);const inner=D,sc=(o,x,y,z=0)=>k.put(inner,o,x,y,z);
  for(const e of [1,-1])sc(k.box(9,4.4,.06,dk),e*38.2,9.6,.02);
  for(const e of [1,-1])k.put(torx(inner,e*38.4,0),k.ring(4.1,2.5,.35,M('#222426')),0,0,0);
  const m1=mini(),m2=mini();sc(m1,-20.8,0,.05);sc(m2,-5.6,0,.05);k.part('main',m1,{zoom:4,n:[0,0,1]});k.part('aux2',m2,{zoom:4,n:[0,0,1]});
  {const g=new T.Group;g.add(k.rbox(12.3,8.2,1,1.4,M('#1e2021'),.3));k.put(g,k.box(7.2,3.6,.1,dk),0,0,1);k.put(g,k.box(2.6,.8,.1,dk),-2,1.9,1);for(let i=0;i<5;i++)for(const y of [-.75,.65])k.put(g,k.box(.95,1,.3,'#8f8053'),-2.7+i*1.35,y,1.05);sc(g,9.2,6.4);k.part('batsock',g,{zoom:4,n:[0,0,1]})}
  {const g=new T.Group;g.add(k.ring(3.75,2.9,1,M('#2b2d2f')));k.put(g,k.ring(2.9,1.75,1.4,steel),0,0,0);k.put(g,k.cyl(1.75,.06,dk),0,0,.02);sc(g,8,-5.8);k.part('phones',g,{zoom:4,n:[0,0,1]})}
  {const g=new T.Group;g.add(k.ring(6.4,5.4,.8,M('#2b2d2f')));k.put(g,k.ring(5.3,4.2,4,steel),0,0,.05);k.put(g,k.cyl(3.4,3,M('#17181a')),0,0,.05);k.put(g,k.cyl(4.2,.1,dk),0,0,.05);for(const x of [-1.2,1.2])for(const y of [-1.2,1.2])k.put(g,k.cyl(.5,.5,'#c9b06a'),x,y,3);sc(g,21.5,-2.9);k.part('dc',g,{zoom:4,n:[0,0,1]})}
  const q=(s,x,y,hh=1.9)=>sc(k.text(s,{h:hh,w:700,color:W}),x,y,.08);q('AES3',-20.8,8.8);q('MAIN 1/2',-20.8,-8.5);q('AUX 1/2',-5.5,-8.5);q('DC-IN',30,2.5);q('7-18V',30.3,-8.5);
  {const g=new T.Group,m=new T.Mesh(new T.RingGeometry(1,1.25,24,1,0,Math.PI),new T.MeshBasicMaterial({color:W}));m.userData.ink=1;g.add(m);for(const e of [1,-1])k.put(g,k.box(.6,1.1,.05,W),e*1,-.5,0);sc(g,13.4,-8,.08)}
  if(ba){const A=new T.Group;G.add(A);const a=k.group(A,0,0,-13.7);a.rotation.y=Math.PI;
   k.put(a,k.rbox(86,107,6.4,2,body,.6),0,-56.5,0);for(const e of [1,-1]){k.put(a,k.box(.5,103,.2,dk),e*37.6,-56.5,6.4);const l=k.group(a,e*41.2,-56.5,5.6);k.put(l,k.rbox(6.8,9,2.2,3,M('#17191a'),.3),0,0,0);torx(l,0,0).position.z=2.2}
   k.put(a,k.rbox(62,16,10.6,1.6,body,.6),0,-56.5,6.3);
   k.part('ba',A,{zoom:15,n:[0,0,-1]});
   for(const y of [-26.3,-86.7]){const g=new T.Group;g.add(k.rbox(60,43.6,11.1,4.4,M('#101112',{roughness:.72}),1.7));k.put(a,g,0,y,6.4);k.part('batt',g,{zoom:9,n:[0,0,1]})}}
  k.extra(ba?'ba':'bp',G)};
 back(false);back(true);
}
