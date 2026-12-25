/* MRMC Studiobot TX90 on pedestal (p) and on track (t). Sizes in mm, scaled by 1/110. y 0 = floor. Everything is built in the group P: its +z points to the
   connector side of the arm (page: rear, +x), its -x is the page's left-hand side.
   Arm: Staubli's size drawing of the TX90L (TX90 family data sheet, p. 2). Pedestal, wings, weights and riser: the drawings on PDF p. 14, 15 and 18, scaled with the 260 mm wide arm foot.
   Track base, connectors and camera: measured in the photos on PDF p. 1, 5, 20, 22, 24, 25, 51 and 64. Track profile: size drawing of the same maker's Studiobot XL. */
window.STX_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,tr=id=='t',mt=(c,r=.6,x)=>k.mat(c,{roughness:r,metalness:.18,...x}),A=mt('#1b1d1f',.5),B=mt('#25282b',.5),R=mt('#0a0b0c',.7),S=mt('#8f9597',.4),SI=mt('#c3c9cb',.3),Z=mt('#727d7e',.5),W=mt('#dfe3e3'),RD=mt('#c4161c',.45),YE=mt('#f0c419',.5),BL=mt('#2b45c8',.45);
 const root=k.group(null,0,-10.6,0);root.scale.setScalar(1/110);const U=root.userData,P=k.group(root,0,0,0);P.rotation.y=PI/2;
 const area=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y))),ccw=q=>area(q)>0?q:q.slice().reverse();
 const shape=(q,hs=[])=>{const s=new T.Shape(ccw(q).map(([x,y])=>new T.Vector2(x,y)));for(const h of hs)s.holes.push(new T.Path(ccw(h).slice().reverse().map(([x,y])=>new T.Vector2(x,y))));return s};
 const ZY=(p,q,x,d,m,b=2,hs)=>{const g=k.group(p,x,0,0);g.rotation.y=-PI/2;g.add(k.ext(shape(q,hs),d,m,b));return g}; /* points are [z,y]; the body runs from x to x-d */
 const XZ=(p,q,y,d,m,b=1,hs)=>{const f=k.face(p,'top',0,y,0);f.add(k.ext(shape(q.map(([x,z])=>[x,-z]),hs&&hs.map(h=>h.map(([x,z])=>[x,-z]))),d,m,b));return f};
 const bx=(p,x0,x1,y0,y1,z0,z1,m)=>{const o=k.box(x1-x0,y1-y0,z1-z0,m);p.add(o);o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return o};
 const circ=(x,y,r,n=48)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*PI*2)*r,y+Math.sin(i/n*PI*2)*r]);
 const hull=(x0,y0,r0,x1,y1,r1)=>{const d=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),b=Math.acos((r0-r1)/d),o=[];for(let i=0;i<=24;i++){const t=a-b+2*b*i/24;o.push([x1+Math.cos(t)*r1,y1+Math.sin(t)*r1])}for(let i=0;i<=30;i++){const t=a+b+(2*PI-2*b)*i/30;o.push([x0+Math.cos(t)*r0,y0+Math.sin(t)*r0])}return o};
 const bolt=(f,x,y,r=6)=>{k.put(f,k.cyl(r,3,S),x,y,0);k.put(f,k.cyl(r*.5,.5,R,{seg:6}),x,y,3)};
 const cx=(p,x0,x1,y,z,r,m,o)=>{const f=k.face(p,'rear',x0,y,z);f.add(k.cyl(r,x1-x0,m,o));return f}; /* cylinder along +x */
 const cy=(p,x,y0,y1,z,r,m,o)=>{const f=k.face(p,'top',x,y0,z);f.add(k.cyl(r,y1-y0,m,o));return f};
 const sc=(p,x,y,z,s=23)=>{const g=k.group(p,x,y,z);g.scale.setScalar(s);return g};
 const lab=(p,x,y,t,h=4,z=0)=>{k.put(p,k.rbox(t.length*h*.72+6,h*1.25+4,.6,1.5,R,.1),x,y,z);k.put(p,k.text(t,{h}),x,y,z+1)};
 /* skin through rings of points */
 const skin=(p,rows,m,cap)=>{const n=rows[0].length,v=[],ix=[];for(const r of rows){for(const q of r)v.push(...q);v.push(...r[0])}const w=n+1;for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;ix.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const nn=g.attributes.normal;for(let j=0;j<rows.length;j++){const a=j*w,b=a+n,q=new T.Vector3(nn.getX(a)+nn.getX(b),nn.getY(a)+nn.getY(b),nn.getZ(a)+nn.getZ(b)).normalize();nn.setXYZ(a,q.x,q.y,q.z);nn.setXYZ(b,q.x,q.y,q.z)}
  const mm=m.clone();mm.side=T.DoubleSide;const o=new T.Mesh(g,mm);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
 const out=(y,r,x0=-1e4,x1=1e4,z0=-1e4,z1=1e4,n=120)=>Array.from({length:n},(_,i)=>{const a=i/n*PI*2;return [cl(Math.cos(a)*r,x0,x1),y,cl(Math.sin(a)*r,z0,z1)]});
 const pipe=(r1,r2,c,m=22)=>Array.from({length:m+1},(_,j)=>{const t=j/m,u=1-t;return r1.map((q,i)=>q.map((v,a)=>u*u*v+2*u*t*c[i][a]+t*t*r2[i][a]))});
 let top;
 if(!tr){/* ================= pedestal ================= */
  top=610;const lift=k.group(P,0,0,0);U.lift=lift;
  const g=k.group(lift,0,0,0),rows=[];for(let j=0;j<=44;j++){const y=600-j/44*578;rows.push(out(y,172+(600-y)*.492,-332,332,-298,298,176))}skin(g,rows,A);
  for(const s of [1,-1]){for(const q of [1,-1]){const f=k.group(g,q*200,84,s*298.5);if(s<0)f.rotation.y=PI;f.add(k.rbox(206,112,1.4,3,R,.2));k.put(f,k.rbox(8,8,3,2,S,.3),0,78,0)}}
  k.part('base',g,{n:[0,0,1],at:[0,420,268],zoom:11});
  const rg=k.group(lift,0,0,0);XZ(rg,circ(0,0,175),600,10,B,1,[circ(0,0,96)]);for(let i=0;i<3;i++){const a=-PI/2+i*PI*2/3;cy(rg,Math.cos(a)*148,610,618,Math.sin(a)*148,13,S);cy(rg,Math.cos(a)*148,618,619,Math.sin(a)*148,7,R,{seg:6})}k.part('ring',rg,{n:[0,1,0],at:[160,612,60],zoom:9});
  /* wings with weights */
  const wg=k.group(P,0,0,0),wt=k.group(P,0,0,0),q=[[-286,-340],[-430,-390],[-430,-418],[-716,-418],[-716,418],[-430,418],[-430,390],[-286,340]];
  for(const s of [1,-1]){const slot=c=>[[-376,c-65],[-356,c-65],[-356,c+65],[-376,c+65]];XZ(wg,q.map(([x,z])=>[x*s,z]),0,20,B,1,[slot(220),slot(-220)].map(h=>h.map(([x,z])=>[x*s,z])));for(const z of [220,-220])cy(wg,s*366,20,34,z,15,S);
   for(const z of [-224,224]){const b=k.group(wt,s*560,0,z);bx(b,-157,157,39,45,-222,222,B);for(const e of [1,-1]){bx(b,-157,157,39,290,e*222-(e>0?6:0),e*222+(e>0?0:6),B);bx(b,e*157-(e>0?6:0),e*157+(e>0?0:6),39,290,-222,222,B)}bx(b,-150,150,22,39,-215,215,A);for(let i=0;i<7;i++){const x=-147+i*42.6;cx(b,x,x+36,248,0,190,Z,{seg:64});cx(b,x+36,x+38,248,0,176,S,{seg:64})}}}
  k.part('wing',wg,{n:[0,1,0],at:[-440,22,360],zoom:12});k.part('weights',wt,{n:[0,1,0],at:[-560,436,224],zoom:13});
  /* castor units: the arm slides into the base, the wheel stays on the floor when the jack screw lifts the base */
  const cs=k.group(lift,0,0,0),jk=k.group(lift,0,0,0),wh=k.group(P,0,0,0);U.cw=[cs,jk,wh];
  for(const s of [1,-1])for(const e of [1,-1]){bx(cs,s*110,s*277,60,150,e*290,e*400,B);bx(cs,s*110,s*330,60,160,e*400,e*436,A);bx(cs,s*198,s*320,168,244,e*436,e*448,SI);const f=k.group(cs,s*259,206,e*448);if(e<0)f.rotation.y=PI;for(const x of [-52,52])for(const y of [-28,28])bolt(f,x,y,7);
   bx(jk,s*234,s*284,170,334,e*448,e*498,SI);cy(jk,s*259,334,348,e*473,16,S,{seg:6});cy(wh,s*259,136,300,e*473,17,S);
   const w=k.group(wh,s*259,0,e*473);w.rotation.y=(s*e>0?1:-1)*.5+(e<0?PI:0);cy(w,0,122,136,0,42,SI);for(const x of [22,-28])ZY(w,hull(0,122,30,52,48,17),x+3,6,SI,1);cx(w,-18,18,48,52,48,RD);cx(w,-20,20,48,52,36,W);cx(w,-30,30,48,52,8,S);bx(w,-22,22,96,106,-60,-20,SI)}
  k.part('castor',wh,{n:[0,0,1],at:[259,60,520],zoom:9});k.part('jack',jk,{n:[0,0,1],at:[-259,300,498],zoom:8});
  /* risers, shown on request */
  U.ri=[150,300].map((h,i)=>{const r=k.group(lift,0,610,0);for(const y of [0,h-10])XZ(r,circ(0,0,165),y,10,B,1,[circ(0,0,96)]);const pp=k.face(r,'top',0,10,0);pp.add(k.ring(127,96,h-20,A));for(let j=0;j<3;j++){const a=-PI/2+j*PI*2/3;cy(r,Math.cos(a)*148,h,h+8,Math.sin(a)*148,13,S);cy(r,Math.cos(a)*148,10,20,Math.sin(a)*148,13,S)}r.visible=false;return r});
  U.up=lift;
  /* Staubli CS8 controller, separate from the pedestal */
  const C=k.group(P,1120,0,120);{const g=k.group(C,0,0,0);bx(g,-228,228,12,458,-400,0,Z);for(const x of [-1,1])bx(g,x*228,x*244,140,440,-6,0,SI);bx(g,-228,228,250,458,0,4,SI);bx(g,-232,232,142,256,0,34,A);bx(g,-225,225,12,142,0,3,Z);for(const x of [-200,200])bx(g,x-8,x+8,458,470,-120,-40,SI);bx(g,-160,160,458,462,-380,-10,R);k.part('cs8',g,{n:[0,0,1],at:[100,70,4],zoom:10});
   const f=k.group(C,0,0,4);k.put(f,k.rbox(88,198,3,4,S,.5),-114,352,0);k.put(f,k.rbox(76,196,2,4,SI,.5),-32,352,0);k.put(f,k.rbox(196,196,4,5,SI,1),122,352,0);k.put(f,k.rbox(152,120,1,2,Z,.2),126,356,4);for(let i=0;i<4;i++)k.put(f,k.rbox(22,104,2,1.5,SI,.3),66+i*25,360,5);
   for(const x of [-18,2])k.put(f,k.rbox(14,150,3,2,W,.5),x,356,2);
   const a=k.group(f,-192,342,0);a.add(k.rbox(62,120,12,4,Z,1));k.put(a,k.rbox(42,84,14,4,R,1),0,0,12);for(let i=0;i<3;i++)for(let j=0;j<8;j++)k.put(a,k.cyl(2,3,SI),-10+i*10,-28+j*8,26);for(const y of [-50,50])k.put(a,k.rbox(48,6,22,2,S,1),0,y,8);k.part('carm',a,{at:[0,0,28],zoom:6});
   const j=k.group(f,-28,437,2);j.add(k.cyl(13,8,SI));{const c=sc(j,0,0,8,20);c.add(k.round(.5,12))}k.part('j110',j,{at:[0,0,10],zoom:5});lab(f,-54,437,'J110',5.5,2.4);
   const d=k.group(f,-26,411,2);k.put(d,k.rbox(15,20,3,1.5,mt('#2a0606'),.3),8,0,0);U.dA=k.text('A',{h:14,color:'#ff4632'});U.dU=k.text('U',{h:14,color:'#ff4632'});k.put(d,U.dA,8,0,3.2);k.put(d,U.dU,8,0,3.2);k.put(d,k.cyl(5,4,R),-10,2,0);k.part('disp',d,{at:[8,0,4],zoom:5});
   const e=k.group(f,-30,391,2);e.add(k.rbox(26,13,6,1.5,R,.4));for(let i=0;i<5;i++)k.put(e,k.cyl(1.3,1,YE),-9+i*4.5,0,6);k.part('j113',e,{at:[0,0,7],zoom:5});lab(f,-58,391,'J113',5.5,2.4);
   k.put(f,k.rbox(12,24,5,2,SI,.5),-38,364,2);
   const h=k.group(f,-38,312,2);h.add(k.rbox(13,62,7,3,SI,.6));k.put(h,k.rbox(7,54,2,2.5,R,.3),0,0,7);k.part('j109',h,{at:[0,0,9],zoom:5});lab(f,-64,318,'J109',5.5,2.4);
   const c=k.group(f,188,340,5);c.add(k.rbox(20,112,3,1.5,W,.4));for(let i=0;i<4;i++)k.put(c,k.cyl(1.8,1,k.mat(i==3?'#123a18':'#5cff6a',i==3?{}:{emissive:'#38e04a',emissiveIntensity:.5})),-6,38-i*7,3);for(const y of [-12,-30]){k.put(c,k.rbox(15,14,8,1,SI,.4),2,y,2);const r=sc(c,2,y,9.4,15);r.add(k.rj45())}k.part('cifx',c,{at:[0,-12,12],zoom:5});
   for(const [x,y] of [[82,318],[116,306]])k.put(f,k.rbox(22,10,4,2,S,.5),x,y,5);for(const x of [108,126]){k.put(f,k.rbox(15,13,6,1,SI,.4),x,320,5);}for(const x of [76,96])for(const y of [296,304])k.put(f,k.rbox(17,6,5,1,R,.4),x,y,5);
   const s=k.group(C,114,200,34);s.add(k.rbox(74,74,4,5,R,1));k.put(s,k.ring(27.5,26,.6,W),0,0,4);const hd=k.group(s,0,0,4);hd.add(k.cyl(26,14,B));k.put(hd,k.rbox(48,7,8,3,W,1),2,0,14);k.put(hd,k.rbox(12,16,9,3,W,1),-20,0,14);U.sw=hd;k.put(s,k.text('I ON',{h:6}),0,32.5,4.4);k.put(s,k.text('0',{h:6}),-32.5,0,4.4);k.part('main',s,{at:[0,0,28],zoom:6});
   const ml=k.cable([[170,150,20],[172,60,60],[230,14,110],[330,12,190],[430,12,240]],11,R);C.add(ml);const pg=k.group(C,430,30,240);const pf=k.face(pg,'rear',0,0,0);pf.add(k.cyl(24,60,W));k.put(pf,k.cyl(30,46,W),0,0,60);k.put(pf,k.ring(33,30,8,RD),0,0,62);k.put(pf,k.cyl(26,1,R),0,0,106);for(const [x,y] of [[0,-15],[-13,8],[13,8]])k.put(pf,k.cyl(3.4,20,SI),x,y,106);k.part('mains',pg,{n:[1,0,0],at:[110,20,0],zoom:9})}
 }else{/* ================= track base ================= */
  top=735;const y0=365,y1=725,X0=380,X1=240,Z0=467,Z1=337,g=k.group(P,0,0,0);
  const rr=(y,x,z)=>{const o=[],n=20;const C=[[x,z],[-x,z],[-x,-z],[x,-z]];for(let i=0;i<4;i++)for(let j=0;j<n;j++){const t=j/n,a=C[i],b=C[(i+1)%4];o.push([a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t])}return o};
  const flat=(rows,m)=>{const o=skin(g,rows,m);o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o};
  flat([rr(y0,X0,Z0),rr(y1,X1,Z1)],A);flat([rr(248,X0,Z0),rr(y0,X0,Z0)],A);bx(g,-X0,X0,246,250,-Z0,Z0,R);bx(g,-X1-8,X1+8,y1,top,-Z1-8,Z1+8,B);
  for(const s of [1,-1])for(const q of [1,-1])g.add(k.cable([[s*X0,y0,q*Z0],[s*X1,y1,q*Z1]],5,B));
  const side=(s,y)=>{const u=(y-y0)/(y1-y0),h=y1-y0,q=s[1]=='-'?-1:1;if(s[0]=='x'){const e=k.group(g,q*(X0+(X1-X0)*u),y,0);e.rotation.y=q*PI/2;const i=k.group(e,0,0,1);i.rotation.x=-Math.atan2(X0-X1,h);return i}const e=k.group(g,0,y,q*(Z0+(Z1-Z0)*u));if(q<0)e.rotation.y=PI;const i=k.group(e,0,0,1);i.rotation.x=-Math.atan2(Z0-Z1,h);return i};
  k.part('base',g,{n:[1,0,0],at:[330,480,150],zoom:12});
  /* side with the CS8 cover and the arm cable */
  {const f=side('x+',545);for(const x of [-190,170])k.put(f,k.rbox(120,58,1.2,3,mt('#040505'),.1),x,152,0);const e=side('x+',545);e.add(k.ext(shape([[-20,130],[262,130],[336,-190],[-20,-190]]),4,B,.6));for(const [x,y] of [[-8,120],[80,120],[170,120],[250,120],[-8,10],[284,10],[-8,-90],[308,-90],[-8,-180],[100,-180],[210,-180],[322,-180]])bolt(e,x,y,5);k.put(e,k.cyl(17,6,S),20,88,4);k.part('hatch',e,{at:[150,-60,5],zoom:11})}
  /* far end: window */
  {const f=side('z-',470);k.put(f,k.rbox(126,108,1.4,3,mt('#050606'),.1),0,0,0);k.put(f,k.rbox(56,26,1,2,S,.1),-16,2,1.4)}
  /* connector console */
  {const c=k.group(P,0,0,0);ZY(c,[[430,408],[512,408],[512,615],[440,672],[352,672]],165,330,B,1.5);k.part('console',c,{n:[0,0,1],at:[0,430,512],zoom:8});
   const f=k.group(P,0,500,512.5),u=k.group(P,0,643.5,476.5);u.rotation.x=-Math.atan2(72,57);
   const xl=(p,x,y)=>{const q=k.group(p,x,y,0);q.add(k.rbox(26,31,2,2,R,.4));for(const s of [1,-1])k.put(q,k.cyl(2.2,.5,S),s*9.4,s*12.4,2);return q},bl=(p,x,y)=>{k.put(p,k.cyl(12,.8,R),x,y,0);for(const s of [1,-1])k.put(p,k.cyl(2,.8,S),x+s*10,y+s*12,0)};
   const ie=k.group(u,-102,0,0);ie.add(k.rbox(84,38,2,3,R,.5));for(const x of [-26,0,26]){k.put(ie,k.rbox(24,27,2,4,B,.5),x,0,2);for(const [a,b] of [[0,5],[-6,-4],[6,-4]])k.put(ie,k.rbox(a?2:2,6,1,.4,mt('#000'),.1),x+a,b,4)}k.part('iec',ie,{at:[0,0,4],zoom:6});for(const x of [-43,-4,34,73,111])bl(u,x,0);
   {const q=k.group(f,-88,0,0);q.add(k.rbox(28,28,3,2,SI,.5));const s=sc(q,0,0,3);s.add(k.round(.42,12));k.part('pend',q,{at:[0,0,6],zoom:5});lab(f,-88,24,'PENDANT')}
   bl(f,-44,0);bl(f,73,0);
   for(const [i,x,t] of [['ptrack',-5,'TRACK'],['robot',34,'ROBOT']]){const q=xl(f,x,0);const s=sc(q,0,-1,2,20);k.put(q,k.cyl(11,1.4,mt('#111')),0,-1,2);k.put(s,k.rj45(),0,0,.08);k.part(i,q,{at:[0,0,4],zoom:5});lab(f,x,24,t)}
   {const q=k.group(f,115,0,0);q.add(k.rbox(33,33,3,2,mt('#8c8250',.4),.5));const s=sc(q,0,0,3,26);s.add(k.round(.46,7));for(const a of [1,-1])for(const b of [1,-1])k.put(q,k.cyl(2.4,1,S),a*13,b*13,3);k.part('estop',q,{at:[0,0,6],zoom:5});lab(f,115,26,'E-STOP')}}
  /* power side */
  {const f=side('x-',485),e=k.group(f,222,166,0);e.add(k.rbox(118,56,5,3,mt('#cfd4d5',.4),.8));for(const a of [1,-1])for(const b of [1,-1])bolt(e,a*51,b*21,4);const es=k.group(e,20,0,5);es.add(k.cyl(21,3,YE));const bt=k.group(es,0,0,3);bt.add(k.cyl(10,14,RD));k.put(bt,k.cyl(16.5,11,RD,{top:14}),0,0,12);U.es=bt;k.part('ebase',es,{at:[0,0,24],zoom:7});const ky=k.group(e,-34,0,5);ky.add(k.ring(9,7,3,SI));ky.add(k.cyl(7.4,4,S));const kk=k.box(3,12,8,SI);ky.add(kk);kk.position.z=7;k.part('key',ky,{at:[0,0,10],zoom:7});
   k.put(f,k.rbox(210,150,3,14,B,.6),256,26,0);for(const [x,y] of [[164,90],[348,90],[164,-38],[348,-38]])bolt(f,x,y,5);
   const s=k.group(f,100,0,0);s.add(k.rbox(66,66,14,4,YE,1));k.put(s,k.cyl(30,8,RD),0,0,14);const h=k.group(s,0,0,22);h.add(k.rbox(16,54,14,4,RD,1.5));U.sw=h;k.part('main',s,{at:[0,0,32],zoom:7});
   const m=k.group(f,0,0,3);for(const x of [222,292]){const q=k.group(m,x,40,0);q.add(k.rbox(58,84,16,8,W,2));const o=k.group(q,0,-6,12);o.rotation.x=.75;o.add(k.cyl(27,34,W));k.put(o,k.ring(27,22,20,BL),0,0,32);k.put(o,k.cyl(22,1,BL),0,0,32);for(const [a,b] of [[0,-12],[-10,6],[10,6]])k.put(o,k.cyl(3,13,SI),a,b,33)}k.part('mains',m,{at:[257,30,44],zoom:7});
   const b=k.group(P,0,0,0);bx(b,-386,-X0,268,330,-40,160,B);const hf=k.face(b,'front',-386,304,60);hf.add(k.ring(26,20,12,S));const pts=[[-386,304,60],[-450,300,62],[-510,240,80],[-560,120,130],[-640,30,220],[-800,24,300]];b.add(k.cable(pts,18,R));const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));for(let i=2;i<60;i++){const t=new T.Mesh(new T.TorusGeometry(18.6,2,6,20),B),p=cv.getPointAt(i/60),d=cv.getTangentAt(i/60);t.position.copy(p);t.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(t)}k.part('hose',b,{n:[-1,0,0],at:[-470,290,66],zoom:9})}
  /* legs on the rails, end blocks, drive */
  {const l=k.group(P,0,0,0),b=k.group(P,0,0,0);for(const s of [1,-1])for(const q of [1,-1]){bx(l,s*310,s*384,196,365,q*455,q*478,A);bx(l,s*318,s*376,196,240,q*440,q*540,A);const t=k.face(l,'top',s*346,196,q*508);for(const [x,y] of [[-22,-22],[22,-22],[-22,22],[22,22]])k.put(t,k.cyl(5,46,S),x,y,0);bx(b,s*310,s*382,228,300,q*478,q*548,Z);const f=k.face(b,q>0?'left':'right',s*346,264,q*548);k.put(f,k.cyl(23,1.4,R),0,0,0);k.put(f,k.ring(24,21,2,S),0,0,0)}k.part('legs',l,{n:[1,0,0],at:[384,320,466],zoom:9});k.part('buffer',b,{n:[0,0,-1],at:[-346,264,-548],zoom:8});
   const m=k.group(P,0,0,0);bx(m,-52,46,168,246,-440,-310,Z);bx(m,46,74,176,240,-420,-330,S);const f=k.face(m,'right',-8,206,-440);f.add(k.cyl(22,2,R));cy(m,0,128,168,-380,26,R,{seg:24});bx(m,-90,90,240,250,-450,-300,A);k.part('motor',m,{n:[0,0,-1],at:[0,206,-442],zoom:8})}
  {const t=k.group(P,0,0,0),L=1500;for(const s of [1,-1]){bx(t,s*346-70,s*346+70,46,150,-L,L,A);bx(t,s*346-80,s*346+80,40,50,-L,L,B);bx(t,s*346-80,s*346+80,146,156,-L,L,B);const f=k.face(t,'left',s*346,168,-L);f.add(k.cyl(28,L*2,B));bx(t,s*346+s*56-6,s*346+s*56+6,156,157.5,-L,L,SI)}for(let z=-L+75;z<L;z+=712)bx(t,-276,276,68,115,z-24,z+24,A);for(let z=-L+200;z<L;z+=900)bx(t,-346,346,18,40,z-40,z+40,A);k.part('track',t,{n:[0,1,0],at:[346,196,1100],zoom:22});
   const r=k.group(P,0,0,0);bx(r,-11,11,115,128,-L,L,S);k.part('rack',r,{n:[0,1,0],at:[0,128,1000],zoom:16})}
 }
 /* ================= robot arm (Staubli TX90L): x right, y up, z forward ================= */
 const R0=k.group(tr?P:U.lift,0,top,0);R0.rotation.y=PI;U.r0=R0;U.top=top;
 {const g=k.group(R0,0,0,0),c=(y,r,w)=>out(y,r,-130,130,y<222?-85:-86-(y-222)*2,w||400);
  skin(g,[out(0,165,-130,130,-97,162),out(36,165,-130,130,-97,160),out(37,165,-130,130,-96,158),c(52,152),c(70,138),c(92,129),c(150,125),c(214,122.5),c(226,122),c(238,121.5),out(246,121)],A);XZ(g,out(0,165,-130,130,-97,162).map(p=>[p[0],p[2]]),0,3,A,.4);cy(g,0,246,252,0,118,R);
  k.part('col',g,{n:[1,0,0],at:[124,150,20],zoom:10});
  /* connector plate at the back of the foot */
  const f=k.face(g,'right',0,0,-86),pn=k.group(f,0,0,0);k.put(pn,k.rbox(165,213,4,3,B,.8),0,112,0);for(const x of [-74,74])for(const y of [14,110,206])bolt(pn,x,y,4.5);k.put(pn,k.rbox(140,68,.6,2,R,.1),-2,172,4);
  const sw=k.group(pn,-23,168,4);sw.add(k.cyl(13,9,W));const mk=k.rbox(2,9,1,.4,R,.1);k.put(sw,mk,0,-7,9);U.br=sw;k.part('brk',sw,{at:[0,0,10],zoom:5});for(let i=0;i<7;i++){const a=-PI/2-i*.42;k.put(pn,k.text(String(i),{h:5}),-23+Math.cos(a)*20,168+Math.sin(a)*20,4.8)}
  const bb=k.group(pn,18,168,4);bb.add(k.cyl(15,4,R));k.put(bb,k.cyl(12,7,mt('#151719',.35)),0,0,2);k.part('brb',bb,{at:[0,0,9],zoom:5});k.put(pn,k.rbox(14,14,1,1,YE,.1),56,190,4.4);
  const ar=k.group(pn,0,0,4);for(const [x,m,t] of [[-63,YE,'P1'],[-27,YE,'P2'],[12,S,'P3']]){k.put(ar,k.cyl(11.5,8,m,{seg:6}),x,110,0);k.put(ar,k.cyl(9,10,m),x,110,8);if(m==S)k.put(ar,k.cyl(4,.6,R),x,110,18);k.put(ar,k.text(t,{h:6}),x,129,.4)}k.part('air',ar,{at:[-27,110,18],zoom:5});
  const jr=k.group(pn,48,113,4);jr.add(k.cyl(17,16,SI));k.put(jr,k.cyl(15,6,S),0,0,16);k.put(pn,k.cyl(9,14,SI,{seg:6}),-46,88,4);k.part('jr',jr,{at:[0,0,22],zoom:5});
  const j=k.group(pn,-6,44,4);j.add(k.rbox(104,58,8,4,S,1));for(const x of [-58,58])k.put(j,k.rbox(14,60,12,2,SI,1),x,-4,0);k.put(j,k.rbox(84,50,58,6,Z,3),0,-4,8);const gl=k.face(j,'rear',42,-4,40);gl.add(k.cyl(17,20,SI,{seg:8}));k.put(pn,k.text('J1201',{h:6}),-4,80,4.4);k.part('j1201',j,{at:[0,0,66],zoom:6});
  /* the arm cable: into the side of the base on the track, down to the CS8 with the pedestal */
  if(tr)g.add(k.cable([[-68,40,-132],[-110,42,-140],[-190,20,-150],[-262,-40,-120],[-300,-110,-60],[-292,-120,-22],[-276,-128,-8]],15,R));else U.cb=[0,150,300].map(h=>{const c=k.cable([[-68,40,-132],[-100,40,-140],[-150,20,-190],[-172,-60-h*.3,-290],[-190,-300-h,-460],[-250,-560-h,-620],[-500,-594-h,-560],[-800,-594-h,-320],[-900,-470-h,-260],[-928,-300-h,-215],[-928,-268-h,-168]],15,R);g.add(c);return c})}
 if(!tr){const h=k.group(P,928,342,150);h.add(k.rbox(48,90,46,6,Z,2))}
 const J1=k.group(R0,0,0,0),N=96,ring=(fn)=>Array.from({length:N},(_,i)=>fn(Math.cos(i/N*PI*2),Math.sin(i/N*PI*2)));
 {const g=k.group(J1,0,0,0),r1=ring((c,s)=>[126*c,400,126*s]),r2=ring((c,s)=>[74,478-120*c,50+120*s]),ct=ring((c,s)=>{const w=(1-c)/2;return [-126*w+74*(1-w),600*w+396*(1-w),25+128*s]});
  skin(g,[out(252,120,-1e4,1e4,-1e4,1e4,N),r1],A);const rows=pipe(r1,r2,ct);skin(g,rows,A);cx(g,72,154,478,50,120,A);cx(g,154,160,478,50,116,R);
  const seam=[];for(let i=0;i<=N;i++){const c=i%N,L=p=>(p[1]-411)-(p[0]+118)*.98;for(let j=0;j<rows.length-1;j++){const a=rows[j][c],b=rows[j+1][c],u=L(a),v=L(b);if(u*v<=0&&u!=v&&a[1]>405){const t=u/(u-v);seam.push(a.map((q,n)=>q+(b[n]-q)*t));break}}}if(seam.length>8)g.add(k.cable(seam,2,R));
  k.part('shoulder',g,{n:[0,1,0],at:[20,590,50],zoom:11})}
 const J2=k.group(J1,0,478,50);
 {const g=k.group(J2,0,0,0);cx(g,160,272,0,0,120,A);cx(g,272,282,0,0,99,B,{top:96});cx(g,282,290,0,0,94,B,{top:60});ZY(g,hull(0,0,117,0,500,88).map(([x,y])=>[x,y]),268,92,A,14);
  cx(g,160,272,500,0,91,A);cx(g,272,282,500,0,70,B,{top:67});cx(g,282,289,500,0,66,B,{top:42});for(const y of [66,440]){const f=k.face(g,'rear',268,y,0);k.put(f,k.cyl(4,1,R),0,0,0)}k.part('upper',g,{n:[1,0,0],at:[270,260,0],zoom:13});
  const l=k.mat('#7a0f12',{emissive:'#ff2020',emissiveIntensity:0,roughness:.35}),h=k.group(J2,222,150,-104);h.rotation.x=-PI/2;h.rotation.set(0,PI,0);h.add(k.cyl(24,8,R));k.put(h,k.cyl(20,12,l),0,0,8);k.put(h,k.cyl(20,8,l,{top:9}),0,0,20);U.al=l;k.part('light',h,{at:[0,0,26],zoom:7})}
 const J3=k.group(J2,50,500,0);
 {const g=k.group(J3,0,0,0),r1=ring((c,s)=>[71*c,150,71*s]),r2=ring((c,s)=>[80,92*c,92*s]),ct=ring((c,s)=>{const w=(1-c)/2;return [-145*w+71*(1-w),-250*w+88*(1-w),108*s]});
  const rows=pipe(r1,r2.map((q,i)=>[80,-q[1]*-1*(1),q[2]]),ct);skin(g,rows,A);cx(g,78,104,0,0,92,A);cx(g,104,110,0,0,88,R);cy(g,0,150,156,0,68,R);
  const seam=[];for(let i=0;i<=N;i++){const c=i%N,L=p=>(p[1]-55)+(p[0]+96)*1.42;for(let j=0;j<rows.length-1;j++){const a=rows[j][c],b=rows[j+1][c],u=L(a),v=L(b);if(u*v<=0&&u!=v){const t=u/(u-v);seam.push(a.map((q,n)=>q+(b[n]-q)*t));break}}}if(seam.length>8)g.add(k.cable(seam,2,R));
  k.part('elbow',g,{n:[-1,0,0],at:[-46,-20,0],zoom:11})}
 const J4=k.group(J3,0,0,0);
 {const g=k.group(J4,0,0,0),se=(y,w,a,b,e)=>ring((c,s)=>{const f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);return [w*f(c),y,(a+b)/2+(b-a)/2*f(s)]});
  skin(g,[se(156,71,-71,71,1),se(205,71,-71,71,1),se(300,71,-65,64,.92),se(318,79,-64,63,.8),se(330,80,-63,62,.75),se(452,80,-57,54,.72),se(470,79,-57,52,.72)],A);XZ(g,se(470,79,-57,52,.72).map(p=>[p[0],p[2]]),466,4,A,.4);k.part('fore',g,{n:[0,0,1],at:[0,240,68],zoom:12});
  /* two black MRMC boxes with connectors below them, on the side of the wrist axis */
  const b=k.group(J4,0,0,0);for(const y of [300,382]){const f=k.face(b,'rear',80,y,0);f.add(k.rbox(158,76,46,4,B,2));for(const x of [-70,70])for(const v of [-30,30]){const q=k.group(f,x,v,46);bolt(q,0,0,4)}}bx(b,80,112,418,440,-74,74,A);const c=k.face(b,'top',98,440,0);for(const z of [-54,-27,0,27,54]){k.put(c,k.cyl(8,12,SI),0,z,0);k.put(c,k.cyl(5,1,R),0,z,12)}k.part('boxes',b,{n:[1,0,0],at:[128,340,0],zoom:8});
  const w=k.group(J4,0,0,0);for(const s of [1,-1]){const x=s>0?75:-31;ZY(w,hull(-3,455,57,0,550,59),x,44,SI,4);const f=k.face(w,s>0?'rear':'front',s*75,550,0);k.put(f,k.cyl(52,3,SI),0,0,0);k.put(f,k.ring(53,51,3.4,S),0,0,0);for(const y of [-46,46])k.put(f,k.cyl(3,.6,R),0,y,3)}bx(w,-74,74,440,482,-52,48,SI);k.part('wrist',w,{n:[1,0,0],at:[79,550,0],zoom:8})}
 const J5=k.group(J4,0,550,0);
 {const g=k.group(J5,0,0,0);cx(g,-31,31,0,0,46,SI);cy(g,0,20,58,0,31,SI);cy(g,0,58,94,0,39,SI);cy(g,0,94,100,0,31.5,S);k.part('flange',g,{n:[0,0,1],at:[0,78,39],zoom:7})}
 const J6=k.group(J5,0,0,0);
 {const g=k.group(J6,0,0,0);cy(g,0,100,112,0,46,A);bx(g,-46,46,112,126,-52,52,Z);bx(g,-58,58,126,142,-58,58,A);const rod=k.group(J6,0,0,0);bx(rod,-64,-52,150,300,-24,24,A);for(const z of [-16,16])cy(rod,-74,130,290,z,7.5,R);k.part('mount',g,{n:[0,0,1],at:[0,132,58],zoom:7});
  const c=k.group(J6,0,0,0);bx(c,-52,52,142,246,-60,60,A);const f=k.face(c,'left',0,194,60);f.add(k.rbox(104,104,4,5,SI,1));for(const x of [-44,44])for(const y of [-44,44])bolt(k.group(f,x,y,4),0,0,3.5);k.put(f,k.cyl(44,18,R),0,0,4);k.put(f,k.cyl(40,30,A),0,0,22);k.put(f,k.ring(40,32,16,B),0,0,52);k.put(f,k.cyl(32,2,k.mat('#1b2c3a',{roughness:.08,metalness:.5})),0,0,52);bx(c,52,66,150,250,-56,56,A);k.part('camera',c,{n:[0,0,1],at:[0,194,112],zoom:8})}
 /* pose: upper arm forwards, forearm down, camera to the side of the wrist looking forward, as in the photo on PDF p. 64 */
 k.screens.push(s=>{const x=(s&&s.x)||{},d=PI/180;J1.rotation.y=(x.j1||0)*d;J2.rotation.x=(30+(x.j2||0))*d;J3.rotation.x=(118+(x.j3||0))*d;J4.rotation.y=(90+(x.j4||0))*d;J5.rotation.x=(-90+(x.j5||0))*d;J6.rotation.y=(58+(x.j6||0))*d;U.al.emissiveIntensity=x.en?1.7:0;U.sw.rotation.z=x.on?(tr?0:PI/2):(tr?PI/2:0);if(U.es)U.es.position.z=x.eb?0:3;U.br.rotation.z=-(x.br||0)*.42;if(U.dA){U.dA.visible=!!x.on&&!x.u;U.dU.visible=!!x.on&&!!x.u}
  if(U.lift){U.lift.position.y=x.jk?36:0;const h=x.ri==1?150:x.ri==2?300:0;U.ri[0].visible=x.ri==1;U.ri[1].visible=x.ri==2;U.r0.position.y=U.top+h;U.cb.forEach((c,i)=>c.visible=i==(x.ri||0));for(const c of U.cw)c.visible=!x.nc}});k.screens.at(-1)({});
 return root;
};
