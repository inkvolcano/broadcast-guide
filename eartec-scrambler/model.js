/* Eartec Scrambler SC-1000 Plus radio and desktop charger. 1 unit = 10 mm.
   Radio: 2.4 x 1.5 x 4 inch (manual p. 2); places measured in the drawing and photos of the manual and in Eartec's product photos.
   Charger: Eartec gives no size; measured against the radio in the photo on p. 2. Its depth is an estimate. */
function buildSCR(k,id){
 const H=HL(k,1/10),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),W='#e6eaea',bl='#030404',M=(c,r=.6)=>k.mat(c,{roughness:r}),skin=()=>M('#0d0f10',.62),glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
 const line=(p,P,w=.3,d=.2,mt,close=true)=>{const q=close?[...P,P[0]]:P;p.add(H.sweep(q.map(([x,y,z=0])=>[x,y,z,w,d]),[0,0,1],mt||M('#020303'),6))};
 const w=57,d=30,h=102;
 const radio=(R,inCharger)=>{
  /* in the charger the radio is one part, without its own lights and loose battery */
  const kp=(...a)=>{if(!inCharger)k.part(...a)},kx=(e,o,off)=>{if(!inCharger)k.extra(e,o,off);else if(!off)o.visible=false};
  const f=H.face(R,'top',0,0,0),O=H.rr(w,d,7,0,0,12),S=-d/2+13.2;/* seam between front half and battery */
  const cut=(p,a,b)=>{const o=[];p.forEach((q,i)=>{const n=p[(i+1)%p.length],s=y=>{if((q[1]-y)*(n[1]-y)<0){const t=(y-q[1])/(n[1]-q[1]);return [q[0]+(n[0]-q[0])*t,y]}};if(q[1]>=a&&q[1]<=b)o.push(q);const c=[s(a),s(b)].filter(Boolean);if(c.length==2&&n[1]<q[1])c.reverse();o.push(...c)});return o.filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.02)};
  const F0=cut(O,-99,S),B0=cut(O,S+.15,99),HB=79.6;
  const g=H.group(f);g.add(H.loft([[0,H.inset(F0,2.2)],[.7,H.inset(F0,.8)],[2.4,F0],[HB,F0]],skin(),{front:false})[0]);g.add(H.loft([[HB,O],[94.5,O],[98.6,H.inset(O,.9)],[101,H.inset(O,2.6)],[102,H.inset(O,5.2)]],skin())[0]);kp('case',g,{zoom:15,n:[0,0,1]});
  /* front: shield, speaker, text */
  const Z=H.face(R,'left',0,h,d/2+.02),y=v=>-v,cu=(P,n=120)=>H.curve([...P,P[0]].map(([a,b])=>[a,b,0]),n).slice(0,-1);
  const sh=cu([[0,y(5.4)],[12,y(5.8)],[20.5,y(8.2)],[23,y(14)],[23.2,y(26)],[22.2,y(40)],[19,y(48.6)],[11,y(54)],[0,y(55.6)],[-11,y(54)],[-19,y(48.6)],[-22.2,y(40)],[-23.2,y(26)],[-23,y(14)],[-20.5,y(8.2)],[-12,y(5.8)]]);line(Z,sh,.45,.3);
  const sp=H.group(Z);for(const s of [-1,1])sp.add((()=>{const c=H.curve([[s*14.6,y(10.6),0],[s*18.4,y(13.5),0],[s*19,y(20),0],[s*18.6,y(34),0],[s*16.4,y(43),0],[s*10.4,y(49.6),0]],40);return H.sweep(c.map(p=>[...p,.75,.55]),[0,0,1],M('#24282a',.4),8)})());
  [[20.3,15.4],[26.1,15],[31.8,14.4],[37.6,13.8],[43.5,13.1]].forEach(([v,a])=>{const c=H.capsule(-a,y(v),a,y(v),1.15,.5,M('#33393b',.35));sp.add(c);const e=H.capsule(-a+.3,y(v)-.35,a-.3,y(v)-.35,.6,.2,'#000000');e.position.z=m(.45);sp.add(e)});kp('speaker',sp,{zoom:8,n:[0,0,1]});
  {const g=H.group(Z,0,y(11.6),0);line(g,H.rr(23,5.6,2.4),.2,.15);H.put(g,H.text('Scrambler',3.3,W,{w:700}),0,0,.2);kp('label',g,{zoom:6,n:[0,0,1]});const q=H.group(Z,0,y(51),0);line(q,H.rr(11.6,3.2,1.4),.18,.15);H.put(q,H.text('PLUS',1.9,'#c9c6ee',{w:700}),0,0,.18)}
  {const g=H.group(Z,-13,y(55),0);g.add(H.cyl(.9,.35,'#000000'));H.put(g,H.text('MIC',1.6,'#4a4f51',{w:700}),-1.4,-3.4,.2);kp('mic',g,{zoom:5,n:[0,0,1]})}
  line(Z,H.curve([[-19.6,y(52),0],[-18.4,y(66),0],[-18,y(86),0],[-14,y(94),0],[0,y(96),0],[14,y(94),0],[18,y(86),0],[18.4,y(66),0],[19.6,y(52),0]],70),.3,.22,null,false);
  /* top: antenna, two knobs, light, loop */
  {const g=H.group(f,-14,0,h-1);g.add(H.lathe([[0,81],[3.4,80.8],[4.1,80],[4.2,72.6],[3.9,72.3],[3.9,71.6],[4.3,71.2],[4.3,45],[4.6,30],[5,18.6],[5.1,17.5],[6.1,16.8],[6.9,8],[6.9,6.7]],M('#101213',.55),36));g.add(H.ring(7,6,1,M('#e23a22',.5)));g.children[g.children.length-1].position.z=m(5.9);g.add(H.lathe([[6.9,6],[6.9,1.2],[7.4,.8],[7.4,0]],M('#101213',.55),36));for(let i=0;i<6;i++){const a=i/6*2*Pi+.3,b=H.box(.7,.4,3.4,.1,'#000000',.05);b.position.set(m(6.35*Math.cos(a)),m(6.35*Math.sin(a)),m(11.6));b.rotation.z=a+Pi/2;g.add(b)}kp('antenna',g,{zoom:16,n:[0,-1,.2]})}
  const knob=(pid,x,r,hh)=>{const g=H.group(f,x,0,h-.4),P=q=>{const o=[];for(let i=0;i<72;i++){const a=i/72*2*Pi,b=Math.max(0,Math.cos(a*9))**4*.55;o.push([(q-b)*Math.cos(a),(q-b)*Math.sin(a)])}return o};g.add(H.cyl(r+.5,1,skin()));g.add(H.loft([[1,P(r)],[2.4,P(r)],[hh-2.6,P(r-1.2)],[hh-.8,P(r-1.8)],[hh,P(r-2.9)]],M('#0a0b0c',.42))[0]);const a=-Pi/2-.45;const s=H.box(.9,.35,hh-3,.1,W,.05);s.position.set(m((r-.75)*Math.cos(a)),m((r-.75)*Math.sin(a)),m(1.9));s.rotation.set(-.11*Math.sin(a),.11*Math.cos(a),0);s.rotateZ(a+Pi/2);g.add(s);kp(pid,g,{zoom:6,n:[0,-1,.6]})};
  knob('channel',2.2,5.8,15.6);knob('power',17,5.8,13);
  {const g=H.group(f,9.8,-8,h-.05);g.add(H.box(3.4,2,.7,.8,M('#aab0a8',.3),.25));for(const [c,e] of [['#ff2a1f','tx'],['#2b7bff','rx']]){const l=H.box(3.5,2.1,.8,.8,glow(c),.25);g.add(l);kx(e,l)}kp('led',g,{zoom:5,n:[0,-.6,1]})}
  {const g=H.group(f,2.2,11.6,h-3.4);g.add(H.ring(4.6,1.7,2.6,skin()));g.children[0].scale.x=1.15}
  /* keys on the left side: PTT, scan, monitor; grip lines */
  {const L=H.face(R,'front',-w/2,h,0),X=1.6,rb=()=>M('#060708',.75);
   {const g=H.group(L,X,y(26.4),0);g.add(H.box(9,22,1,2.2,rb(),.4));H.put(g,H.box(6.2,14.4,1.1,1.6,M('#111314',.6),.5),0,2.4,.8);for(let i=0;i<4;i++)H.put(g,H.box(3.8,.9,.5,.4,rb(),.15),0,6-i*2.4,1.8);kp('ptt',g,{press:.05,zoom:7,n:[0,0,1]})}
   for(const [pid,v] of [['scan',42.4],['monitor',50.6]]){const g=H.group(L,X,y(v),0);g.add(H.box(8,7,1,1.8,rb(),.4));H.put(g,H.box(5,4.4,.9,1.4,M('#111314',.6),.4),0,0,.9);kp(pid,g,{press:.04,zoom:6,n:[0,0,1]})}
   for(const x of [-1.6,1.2,4])H.put(L,H.box(.8,32,.5,.4,M('#1c2022',.5),.2),x,y(75.5),0)}
  /* right side: place of the headset jack */
  {const L=H.face(R,'rear',w/2,h,0),g=H.group(L,-1.6,y(27),0);g.add(H.box(8,20,1.2,2.4,M('#070809',.7),.5));kp('jack',g,{zoom:8,n:[0,0,1]})}
  /* battery with clip and contacts */
  const batt=()=>{const g=new T.Group,q=H.group(g);q.add(H.loft([[0,H.inset(B0,2.2)],[.8,H.inset(B0,.8)],[2.6,B0],[HB-.6,B0],[HB-.2,H.inset(B0,.5)]],skin())[0]);kp('battery',q,{zoom:14,n:[0,0,-1]});
    const Q=H.frame(g,[0,d/2+.02,0],[-1,0,0],[0,0,1]);
    for(const [z,b] of [[62,3.6],[19,2.6]]){const c=H.curve([[-21.6,z+b,0],[-14,z+.4,0],[0,z,0],[14,z+.4,0],[21.6,z+b,0]],40);Q.add(H.sweep(c.map(p=>[...p,.9,.4]),[0,0,1],M('#2a2f31',.5),8))}
    const ct=H.group(Q);[[-17.5,'+'],[-5.3,'S'],[4.4,'−'],[17,'+']].forEach(([x,t])=>{H.put(ct,H.box(5.8,4.6,.35,.3,H.gold(),.08),x,11.2,0);H.put(ct,H.text(t,2.4,'#5a6063',{w:700}),x,15.4,.2)});kp('contacts',ct,{zoom:7,n:[0,0,1]});
    const c=H.group(Q,0,0,2.6),o=H.ccw([[-14.4,76],[14.4,76],[14.8,74],[14.8,62],[13.6,58],[10.8,54.6],[10.6,17.6],[9.4,16],[-9.4,16],[-10.6,17.6],[-10.8,54.6],[-13.6,58],[-14.8,62],[-14.8,74]]);H.put(Q,H.box(26,7,2.8,1,skin(),.3),0,70,0);H.put(Q,H.box(17,3,2.8,.6,skin(),.3),0,17.6,0);c.add(H.plate(o,2.6,M('#121415',.55),.7));line(c,H.inset(o,2.1).map(([x,y])=>[x,y,2.65]),.35,.25);line(c,H.rr(12.6,31,1.4,0,38).map(([x,y])=>[x,y,2.65]),.3,.2);line(c,[[-5.6,73.4,2.65],[5.6,73.4,2.65],[5.6,68,2.65],[2.8,63.6,2.65],[-2.8,63.6,2.65],[-5.6,68,2.65]],.5,.4);for(const z of [70.6,66.8]){const e=H.capsule(-2.4,z,2.4,z,.8,.6,M('#24292b',.5));e.position.z=m(2.5);c.add(e)}H.put(c,H.cyl(1.7,.12,'#000000'),0,20.4,2.58);kp('clip',c,{zoom:12,n:[0,0,1]});return g};
  {const a=H.group(f);a.add(batt());kx('batt',a,true)}
  {const a=H.group(f,0,0,0),b=batt();a.add(b);b.position.set(0,m(26),m(-14));const q=H.frame(a,[0,S+.05,HB],[-1,0,0],[0,0,1]);H.put(q,H.box(48,72,.3,2,M('#060707',.8),.05),0,-39,0);H.put(q,H.box(50,5,.5,.5,k.mat('#7e878c',{metalness:.6,roughness:.4}),.1),0,-3,0);H.put(q,H.box(8,5.2,.6,.4,bl,.1),0,-3,.05);for(const x of [-1.9,1.9])H.put(q,H.box(2,3.8,1.6,.8,H.gold(),.5),x,-3,.5);kx('batt',a)}
  /* latch in the bottom */
  {const U=H.face(R,'bottom',0,0,0),g=H.group(U,0,d/2-13.2+4.6,.1);g.add(H.box(23,8,.4,1.2,bl,.1));H.put(g,H.box(21.4,4.6,1.2,.8,M('#131617',.5),.4),0,-1.3,.1);line(g,H.curve([[-6.4,-3.6,1.35],[-5.6,-1,1.35],[0,-.4,1.35],[5.6,-1,1.35],[6.4,-3.6,1.35]],24),.3,.2,null,false);kp('latch',g,{zoom:6,n:[0,0,1]})}
 };

 if(id=='radio'){const R=H.group(root,0,-70,0);radio(R)}
 if(id=='charger'){
  const f=H.face(root,'top',0,-62,0),n=96,E=(rx,ry,cy,e)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Pi,c=Math.cos(t),s=Math.sin(t);return [Math.sign(c)*rx*Math.abs(c)**(2/e),cy+Math.sign(s)*ry*Math.abs(s)**(2/e)]}),mt=()=>M('#0c0e0f',.6);
  const g=H.group(f);g.add(H.loft([[3,E(47,34,2,2.3)],[4,E(49.5,36.5,2,2.3)],[11,E(51.3,38.3,2,2.3)],[11.6,E(51,38,2,2.3)],[12.4,E(51.4,38.4,2,2.3)],[17,E(51,38,2,2.3)],[24,E(48,35.6,2.5,2.4)],[31,E(43,31.6,3.4,2.5)],[36,E(39.6,28.4,4.4,2.6)],[37.4,E(38.6,27,4.8,2.7)],[43,E(35.6,22.6,5.4,3)],[46.4,E(34,20.4,5.8,3.4)],[47.4,E(32.4,18.8,6,4)],[47.4,E(30.6,17,6,6)],[46,E(30,16.4,6,6)],[24,E(29.4,15.8,6,6)]],mt(),{})[0]);
  for(const [x,y] of [[-26,-27],[26,-27],[-26,29],[26,29]])H.put(g,H.cyl(5,3.4,M('#050606',.8)),x,y,0);k.part('case',g,{zoom:15,n:[0,-.6,1]});
  /* label panel on the front slope */
  const P=H.frame(f,[0,-20.6,36.6],[1,0,0],[0,.676,.737]);
  {const q=H.ccw([[-25,8],[25,8],[24,-4],[17,-12],[7,-15.6],[-7,-15.6],[-17,-12],[-24,-4]]);P.add(H.plate(q,3.2,M('#08090a',.55),.9));H.put(P,H.text('Scrambler',5.4,W,{w:700}),0,2.4,3.35);k.part('label',P,{zoom:9,n:[0,0,1]});
   const L=H.group(P,1.2,-7.4,3.2);line(L,H.rr(25,6.6,1),.25,.2);[['CHARGE','#ff2a1f','red',1.5],['FULL','#24d548','green',-1.5]].forEach(([t,c,e,v])=>{H.put(L,H.cyl(1,.2,M('#3a3f40',.4)),-7,v,0);const o=H.cyl(1.05,.3,glow(c));H.put(L,o,-7,v,0);k.extra(e,o);const s=H.text(t,1.9,W,{w:700});H.put(L,s,t=='FULL'?.4:2,v,.1)});k.part('led',L,{zoom:6,n:[0,0,1]})}
  {const R=H.group(root,0,-62+25,-6);radio(R,true);k.part('radio',R,{zoom:20,n:[0,0,1]});k.extra('radio',R)}
 }
 return root}
