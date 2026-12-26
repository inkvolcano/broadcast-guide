/* Eartec ComSTAR XT: the headsets come from eartec-shared/ea.js, the Com-Center and the charger are drawn here. 1 unit = 14 mm.
   Com-Center: places on the top and the back computed from Eartec's photos (corners of the box as reference). Eartec gives no size: the box is taken 165 x 150 x 48 mm.
   Charger: places from Eartec's photo, size an estimate too. */
function buildCS(k,id){
 if(id=='css'||id=='csd')return buildEX(k,id);
 const H=HL(k,1/14),T=k.T,m=H.m,Pi=Math.PI,root=H.group(null),W='#e4e8e8',M=(c,r=.55)=>k.mat(c,{roughness:r}),lam=c=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()}),glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false}),bl='#040505';
 const sign=(w,h,px,draw)=>{const s=k.screen(m(w),m(h),px,(c,a,b)=>{c.clearRect(0,0,a,b);draw(c,a,b)});s.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.material.depthWrite=false;o.castShadow=false;o.receiveShadow=false}});return s};
 const word=(c,x,y,h,fill,mid)=>{/* ComSTAR in capitals of three sizes; returns the width */let X=x;for(const [t,z] of [['C',1],['OM',.78],['S',1.12],['TAR',.86]]){c.font=`900 ${h*z}px "Arial Black",Arial,Helvetica,sans-serif`;c.fillStyle=fill;if(!mid)c.fillText(t,X,y-(t=='TAR'?h*.08:0));X+=c.measureText(t).width}return X-x};
 const led=(p,pid,x,y,z,list)=>{const g=H.group(p,x,y,z);g.add(H.lathe([[0,.9],[1.3,.7],[1.9,0]].reverse(),M('#3a3c3a',.35),20));for(const [c,ex,off] of list){const l=H.lathe([[0,1],[1.35,.78],[1.98,0]].reverse(),glow(c),20);g.add(l);k.extra(ex,l,off)}k.part(pid,g,{zoom:4.6,n:[0,0,1]});return g};

 if(id=='cc'){
  const L=165,D=150,HH=48,SP=16,f=H.face(root,'top',0,-24,0),top=x=>HH-3.4*(x/(L/2))**2,dark=()=>M('#101213',.8),low=()=>M('#353b3c',.75);
  /* left and right edge with two half-round pockets and the ribs below them */
  const ny=[40.5,-46],px=y=>{let d=0;for(const c of ny){const a=Math.abs(y-c);if(a<7)d=Math.max(d,Math.sqrt(49-a*a)*1.12)}return L/2-d},rx=y=>{for(const c of ny)if(Math.abs(y-c)<8)return L/2+3;return L/2-1.5};
  const ys=[];for(let y=-D/2;y<=D/2+.01;y+=1)ys.push(y);const tri=(R,mt)=>{const v=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<R[i].length-1;j++){const a=R[i][j],b=R[i][j+1],c=R[i+1][j],d=R[i+1][j+1];v.push(...a,...b,...d,...a,...d,...c)}return H.tris(v,mt)};
  const g=H.group(f),r=2.2,dr=d=>d>=r?0:r-Math.sqrt(Math.max(0,r*r-(r-Math.max(0,d))**2));
  g.add(tri(ys.map(y=>{const w=px(y),o=[];for(const e of [0,.25,.7,1.4,2.2])o.push([-w+e,y,top(-w)-Math.max(dr(e),dr(D/2-Math.abs(y)))]);for(let j=1;j<48;j++){const x=(-w+2.2)+(2*w-4.4)*j/48;o.push([x,y,top(x)-dr(D/2-Math.abs(y))])}for(const e of [2.2,1.4,.7,.25,0])o.push([w-e,y,top(w)-Math.max(dr(e),dr(D/2-Math.abs(y)))]);return o}),dark()));
  const ring=(fn,z)=>[...ys.map(y=>[fn(y),y,z(fn(y))]),...ys.slice().reverse().map(y=>[-fn(y),y,z(-fn(y))])],fr=(zf)=>{const o=[];for(let i=0;i<=40;i++){const x=-L/2+L*i/40;o.push([x,zf(x)])}return o};
  /* walls: upper band with the pockets, then the ribs, dark above and grey below the seam */
  g.add(H.loft([[0,ring(px,()=>HH-13)],[0,ring(px,x=>top(x)-r)]],dark(),{front:false,back:false})[0]);
  g.add(H.loft([[0,ring(rx,()=>SP+.3)],[0,ring(rx,()=>HH-13)]],dark())[0]);
  k.part('case',g,{zoom:16,n:[0,0,1]});
  const b=H.group(f);b.add(H.loft([[0,ring(y=>rx(y)-1.5,()=>0)],[0,ring(rx,()=>1.4)],[0,ring(rx,()=>SP-.3)]],low())[0]);k.part('base',b,{zoom:16,n:[0,-1,.2]});
  /* front and back wall between the ribs up to the top */
  for(const s of [-1,1]){const F=H.frame(f,[0,s*(D/2-.6),0],[-s,0,0],[0,0,1]);const o=[];for(let i=0;i<=40;i++){const x=L/2-L*i/40;o.push([x,top(x)-r])}g.add((()=>{const q=H.plate(H.ccw([[-L/2,SP+.3],[L/2,SP+.3],...o]),.6,dark(),.02);F.add(q);return new T.Group})())}
  /* front text plate */
  {const F=H.frame(f,[0,-D/2,0],[1,0,0],[0,0,1]),q=H.group(F,0,22.6,0);q.add(H.box(159,40,.9,2,dark(),.3));H.put(q,H.text('Full Duplex Wireless Intercom',6.2,W,{w:900}),0,1,1.1);k.part('front',q,{zoom:11,n:[0,0,1]})}
  /* logo panel */
  {const q=H.group(f,0,50,top(20));q.add(H.sweep([...H.rr(103,44,9),H.rr(103,44,9)[0]].map(([x,y])=>[x,y,top(x)-top(20)+.02,.35,.25]),[0,0,1],M(bl),6));
   H.put(q,sign(90,30,1024,(c,a,h)=>{const gr=c.createLinearGradient(0,0,a,0);gr.addColorStop(0,'#f4e21a');gr.addColorStop(.14,'#f3b01a');gr.addColorStop(.3,'#e8501a');gr.addColorStop(.55,'#dd1f12');gr.addColorStop(1,'rgba(200,20,10,.15)');c.save();c.translate(a*.48,h*.52);c.rotate(-.04);c.fillStyle=gr;c.beginPath();c.ellipse(0,0,a*.47,h*.42,0,0,7);c.ellipse(a*.034,-h*.05,a*.435,h*.365,0,0,7,true);c.fill('evenodd');c.restore();const w=word(c,0,0,h*.42,'#fff',true),g2=c.createLinearGradient(0,h*.25,0,h*.75);g2.addColorStop(0,'#fff');g2.addColorStop(.6,'#cfe6d6');g2.addColorStop(1,'#8fb89c');word(c,a*.54-w/2,h*.68,h*.42,g2)}),0,1,.5);k.part('label',q,{zoom:9,n:[0,0,1]})}
  H.put(f,H.text('PRO Series',5,W,{w:900}),0,14,top(0)+.4);
  /* button panel */
  {const p=H.curve([[0,4.5,0],[9,3,0],[17,-5,0],[36,-28,0],[37.5,-34,0],[31,-37.5,0],[0,-38,0],[-31,-37.5,0],[-37.5,-34,0],[-36,-28,0],[-17,-5,0],[-9,3,0],[0,4.5,0]],110);f.add(H.sweep(p.map(([x,y])=>[x,y,top(x)+.02,.35,.25]),[0,0,1],M(bl),6))}
  {const q=H.group(f,0,-13.6,top(0));q.add(H.ring(7.1,6.6,.35,bl));q.add(H.lathe([[0,1.5],[5,1.4],[6.2,.9],[6.6,0]].reverse(),lam('#f39a10'),40));k.part('confbtn',q,{press:.04,zoom:5.5,n:[0,0,1]})}
  led(f,'ch1',-17.3,-24.9,top(17),[['#27d84c','two'],['#ff9d1c','conf']]);led(f,'ch2',17.3,-24.9,top(17),[['#ff2a1f','two'],['#ff9d1c','conf']]);
  for(const [t,x] of [['CH1',-17],['CH2',17.3]])H.put(f,H.text(t,3.9,W,{w:700}),x,-19.2,top(17)+.4);H.put(f,H.text('Orange LEDs = Conference Mode',3.7,W,{w:500}),0,-33.6,top(0)+.35);
  /* back */
  const B=H.face(root,'right',0,-24,-(D/2+.05)),bg=x=>H.group(B,x,0,0);
  {const q=H.group(B,-2.4,20.7,0);q.add(H.box(48.5,14.2,.3,1,bl,.05));q.add(k.frame(m(50.4),m(16),m(1),m(.8),m(1.4),dark()));H.put(q,H.box(44,9,.2,.5,M('#0f1011',.9),.03),0,.6,.3);k.part('slot',q,{zoom:7,n:[0,0,1]})}
  {const q=H.group(B,-2.6,31.8,0);q.add(H.sweep([...H.rr(24,7,1.4),H.rr(24,7,1.4)[0]].map(([x,y])=>[x,y,.05,.3,.2]),[0,0,1],M(bl),6));q.add(H.box(8.5,4.6,2,2,M('#25282a',.5),.6));k.part('eject',q,{press:.04,zoom:5,n:[0,0,1]});H.put(B,H.text('Battery Eject',4,W,{w:900}),-3.6,39.3,.3)}
  {const q=H.group(B,-38.4,10.6,0);q.add(H.box(19.4,13,1.6,1.4,bl,.3));q.add(H.box(16.4,10.2,2,.8,'#0a0b0c',.2));const r=H.group(q,0,0,2);const w=H.box(15,9.2,2.4,.6,M('#17191a',.4),.4);r.rotation.y=-.12;r.add(w);H.put(r,H.ring(1.7,1.35,.06,W),-3.6,0,2.42);H.put(r,k.box(m(.5),m(3.2),m(.06),W),3.6,0,2.45);k.part('power',q,{zoom:5.5,n:[0,0,1]});H.put(B,H.text('OFF/ON',4,W,{w:900}),-38.4,1.9,.3)}
  led(B,'batled',-23.4,9.4,0,[['#27d84c','batt']]);
  {const q=H.group(B);[['RECHARGEABLE BATTERY INDICATOR',10.4],['GREEN: FULLY CHARGED',7.6],['RED: CHARGING',4.8],['RED FLASH: LOW BATTERY',2]].forEach(([t,y])=>{const s=H.text(t,1.9,W,{w:500});const w=t.length*1.23;H.put(q,s,-19.6+w/2,y,.3)})}
  {const q=H.group(B,30.2,11.3,0);q.add(H.ring(4,3.1,.5,M('#0c0d0e')));q.add(H.cyl(3.1,.12,bl));H.put(q,H.cyl(.95,1.6,k.mat('#a9afb0',{metalness:.8,roughness:.35})),0,0,.05);k.part('dc',q,{zoom:4.8,n:[0,0,1]});H.put(B,H.text('DC: 9V 1A',3,W,{w:900}),30.4,4.8,.3);const s=sign(15,3.2,384,(c,a,h)=>{c.strokeStyle=c.fillStyle=W;c.lineWidth=h*.09;const y=h/2;for(const x of [.1,.5,.9]){c.beginPath();c.arc(a*x,y,h*.38,0,7);c.stroke()}c.beginPath();c.arc(a*.5,y,h*.16,0,7);c.fill();c.beginPath();c.moveTo(a*.18,y);c.lineTo(a*.42,y);c.moveTo(a*.58,y);c.lineTo(a*.82,y);c.moveTo(a*.065,y);c.lineTo(a*.135,y);c.moveTo(a*.1,y-h*.18);c.lineTo(a*.1,y+h*.18);c.moveTo(a*.865,y);c.lineTo(a*.935,y);c.stroke()});H.put(B,s,30.4,1.6,.3)}
  {const q=H.group(B,57.1,30.6,0);q.add(H.ring(11,9.2,1.4,k.mat('#c3c7c2',{metalness:.75,roughness:.3})));q.add(H.cyl(9.3,.3,bl));q.add(H.ring(8.8,7.6,1,M('#101213')));H.put(q,H.box(11.8,8.4,.5,.4,'#000000',.05),0,0,.35);H.put(q,H.box(5,2.4,.5,.3,'#000000',.05),0,-4.9,.35);for(let i=0;i<8;i++)H.put(q,k.box(m(.42),m(3),m(.2),H.gold()),(i-3.5)*1.1,2.3,.9);k.part('link',q,{zoom:6,n:[0,0,1]})}
 }

 if(id=='chg'){
  const L=226,D=86,HH=40,f=H.face(root,'top',0,-20,0),bk=()=>M('#0b0c0d',.42),O=H.rr(L,D,24,0,0,14);
  const den=(p,n)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=Math.max(1,Math.ceil(l/n));for(let j=0;j<q;j++)o.push([a[0]+(b[0]-a[0])*j/q,a[1]+(b[1]-a[1])*j/q])});return o.filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.05)},P=den(O,6);
  const sl=[...[-87,-63].map(x=>({x,big:1})),...Array.from({length:8},(_,i)=>({x:-37+i*18.4}))],cy=9,sw=47,hole=s=>H.rr(14.2,sw,1.6,s.x,cy).slice().reverse();
  const g=H.group(f);g.add(H.loft([[0,H.inset(P,3)],[2,H.inset(P,.8)],[5,P],[20,P],[31,H.inset(P,2)],[36,H.inset(P,4.6)],[39,H.inset(P,8.6)]],bk(),{front:false})[0]);const cap=H.plate(H.inset(P,8.55),1,bk(),0,sl.map(hole));g.add(cap);cap.position.z=m(HH-2);g.add(H.sweep([...P,P[0]].map(([x,y])=>[x,y,14,.25,.35]),[0,0,1],M('#020303'),6));k.part('case',g,{zoom:20,n:[0,-.4,1]});
  const Z=HH-1;/* lip around the eight small slots */
  g.add(H.sweep(H.curve([[-46,-22,Z],[-49,-14,Z],[-49.5,10,Z],[-48,29,Z],[-40,34,Z],[20,34.2,Z],[92,34,Z],[101,28,Z],[103,8,Z],[101,-15,Z],[93,-23,Z],[40,-24,Z],[-38,-24,Z],[-46,-22,Z]],140).map(p=>[...p,.9,.5]),[0,0,1],bk(),8));
  sl.forEach((s,i)=>{const q=H.group(f,s.x,cy,0);H.put(q,H.box(14.4,sw+.2,.4,1.4,'#000000',.05),0,0,HH-17);for(const [a,b] of [[14.2,1],[1,sw]])for(const t of [-1,1])H.put(q,k.box(m(a==14.2?14.6:.4),m(a==14.2?.4:sw),m(16),M('#050606',.7)),a==14.2?0:t*7.2,a==14.2?t*(sw/2+.1):0,HH-9.6);for(const y of [-4.5,-.5]){const c=H.box(1.6,1.1,6,.3,H.gold(),.2);H.put(q,c,0,y,HH-16.6)}k.part(s.big?'slotbig':'slotsm',q,{zoom:9,n:[0,0,1]});
   const on=i==0||(i>1&&i<6),G=H.group(f,s.x,-18.6,Z);
   {const l=H.lathe([[0,1.9],[1,1.6],[1.6,.7],[1.7,0]].reverse(),M('#3c3f40',.3),18);G.add(l);if(on){const e=H.lathe([[0,2],[1.05,1.7],[1.66,.75],[1.78,0]].reverse(),glow(i==0?'#2bea3c':'#ff2a1f'),18);G.add(e);k.extra('batt',e)}}k.part('leds',G,{zoom:7,n:[0,0,1]});
   if(on){const u=H.group(f,s.x,cy,0),gy=()=>M('#414849',.65);if(s.big){H.put(u,H.box(12.6,45,104,1.4,gy(),.7),0,0,HH-15);const F=H.frame(u,[-6.32,0,HH+28],[0,-1,0],[0,0,1]);H.put(F,H.text('Rechargeable Battery',2.4,'#c9cfd1',{w:500}),0,4,.05)}
    else{H.put(u,H.box(11.6,42,46,1.2,gy(),.6),0,0,HH-15);H.put(u,H.box(3.4,15,.2,.4,'#1c2021',.04),0,0,HH+31);H.put(u,H.box(2.6,14,.3,.3,M('#5d6566'),.05),.4,0,HH+30.95)}
    k.part(s.big?'batbig':'batsm',u,{zoom:12,n:[-.5,-1,.4]});k.extra('batt',u)}});
  {const q=H.frame(f,[-68,-33.2,39.6],[1,0,0],[0,.93,.37]);H.put(q,sign(46,11,768,(c,a,h)=>{const w=word(c,0,0,h*.72,'#fff',true);word(c,(a-w)/2,h*.8,h*.72,'#f3f5f5')}),0,0,.9);k.part('label',q,{zoom:8,n:[0,0,1]})}
  {const q=H.group(f,38,-29.6,Z+.4);H.put(q,sign(42,8.6,768,(c,a,h)=>{c.fillStyle='#d5dadb';c.textBaseline='alphabetic';const t=(s,x,y,z)=>{c.font=`500 ${z}px Arial,Helvetica,sans-serif`;c.fillText(s,x,y)};t('LED Indications',a*.3,h*.17,h*.15);t('RED:',a*.02,h*.42,h*.23);t('Charging',a*.45,h*.42,h*.23);t('GREEN:',a*.02,h*.67,h*.23);t('Full Charge',a*.45,h*.67,h*.23);t('FLASHING:  Battery Fault',a*.02,h*.93,h*.23)}),0,0,.6);k.part('text',q,{zoom:7,n:[0,0,1]})}
  {const q=H.frame(f,[-L/2+.4,-8,14],[0,-1,0],[0,0,1]);q.add(H.ring(5,3.2,.6,M('#050606')));const c=H.lathe([[4.6,0],[4.6,18],[3.6,19],[3.6,22],[4,22.5],[4,26],[3.2,26.5],[3.2,30],[2.4,31],[0,31]],M('#0a0b0c',.5),28);q.add(c);q.add(H.sweep(H.curve([[0,0,30],[0,-1.5,44],[2,-6,58],[5,-11.6,72]],30).map(p=>[...p,1.8,1.8]),[1,0,0],M('#0a0b0c',.5),12));k.part('dc',q,{zoom:10,n:[0,0,1]})}
 }
 return root}
