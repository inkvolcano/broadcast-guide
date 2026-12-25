/* MRMC Studiobot XL on movable pedestal (p) and on track (t). Sizes in mm, scaled by 1/110. y 0 = floor; x and z 0 = centre of the base; the base connector panel faces -x (front).
   Measured from the size drawings in the manual, PDF p. 47 (pedestal, four sides) and p. 48 (track, two sides), checked against the sizes printed there
   (1105, 1102, 732, 674, 1224, 825, 917 mm; track 6586, 5982, 1639, 2430, 1220 mm). Connectors and colours: the photos on p. 5, 13 to 24, 28, 44 and 55.
   The arm is drawn in the pose of p. 47; on the track the arm base is turned half a turn, as on p. 48. The camera is an example. */
window.SBX_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,tr=id=='t',mt=(c,r=.6,x)=>k.mat(c,{roughness:r,metalness:.18,...x}),A=mt('#17191b'),B=mt('#212427',.55),R=mt('#0a0b0c',.7),S=mt('#8f9597',.4),SI=mt('#c3c9cb',.3),G=mt('#45423f',.5),W=mt('#dfe3e3'),RD=mt('#c4161c',.45),YE=mt('#f0c419',.5),GR=mt('#8d9396',.6);
 const root=k.group(null,0,-10.6,0);root.scale.setScalar(1/110);const U=root.userData;
 const area=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y))),ccw=q=>area(q)>0?q:q.slice().reverse();
 const shape=(q,hs=[])=>{const s=new T.Shape(ccw(q).map(([x,y])=>new T.Vector2(x,y)));for(const h of hs)s.holes.push(new T.Path(ccw(h).slice().reverse().map(([x,y])=>new T.Vector2(x,y))));return s};
 const XY=(p,q,z,d,m,b=2,hs)=>{const o=k.ext(shape(q,hs),d,m,b);p.add(o);o.position.z=z;return o};
 const ZY=(p,q,x,d,m,b=2,hs)=>{const g=k.group(p,x,0,0);g.rotation.y=-PI/2;g.add(k.ext(shape(q,hs),d,m,b));return g};
 const bx=(p,x0,x1,y0,y1,z0,z1,m)=>{const o=k.box(x1-x0,y1-y0,z1-z0,m);p.add(o);o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return o};
 const fr=(p,x0,z0,y0,x1,z1,y1,m)=>{const g=new T.BoxGeometry(1,1,1).toNonIndexed(),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getY(i)>0;a.setXYZ(i,a.getX(i)*2*(u?x1:x0),u?y1:y0,a.getZ(i)*2*(u?z1:z0))}g.computeVertexNormals();const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const rr=(x0,x1,y0,y1,r)=>{const c=(x,y,a)=>Array.from({length:7},(_,i)=>{const t=a+i/6*PI/2;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});return [...c(x1-r,y1-r,0),...c(x0+r,y1-r,PI/2),...c(x0+r,y0+r,PI),...c(x1-r,y0+r,PI*1.5)]};
 const circ=(x,y,r,n=40)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*PI*2)*r,y+Math.sin(i/n*PI*2)*r]);
 /* round the corners of a polygon */
 const rd=(q,r)=>{const o=[],n=q.length;for(let i=0;i<n;i++){const [x,y]=q[i],a=q[(i+n-1)%n],b=q[(i+1)%n],la=Math.hypot(a[0]-x,a[1]-y),lb=Math.hypot(b[0]-x,b[1]-y),t=Math.min(r,la/2.1,lb/2.1),p=[x+(a[0]-x)/la*t,y+(a[1]-y)/la*t],e=[x+(b[0]-x)/lb*t,y+(b[1]-y)/lb*t];for(let j=0;j<=6;j++){const u=j/6;o.push([(1-u)*(1-u)*p[0]+2*u*(1-u)*x+u*u*e[0],(1-u)*(1-u)*p[1]+2*u*(1-u)*y+u*u*e[1]])}}return o};
 /* outline round two circles */
 const hull=(x0,y0,r0,x1,y1,r1)=>{const d=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),b=Math.acos((r0-r1)/d),o=[];for(let i=0;i<=24;i++){const t=a-b+2*b*i/24;o.push([x1+Math.cos(t)*r1,y1+Math.sin(t)*r1])}for(let i=0;i<=30;i++){const t=a+b+(2*PI-2*b)*i/30;o.push([x0+Math.cos(t)*r0,y0+Math.sin(t)*r0])}return o};
 const bolt=(f,x,y,r=7)=>{k.put(f,k.cyl(r,3,S),x,y,0);k.put(f,k.cyl(r*.5,.5,R,{seg:6}),x,y,3)};
 const piv=(p,x,y,z=0)=>{const o=k.group(p,x,y,z),i=k.group(o,-x,-y,-z);i.userData.o=o;return i};
 const sc=(p,x,y,z,s=23)=>{const g=k.group(p,x,y,z);g.scale.setScalar(s);return g};
 const tag=(f,x,y,t,h=5,w)=>{const s=k.text(t,{h});k.put(f,s,x,y,1);return s};
 const rows=[];
 /* ---------- pedestal body, shared: top plate, sloping sides, panel, latches ---------- */
 const y0=tr?443:132,y1=tr?1000:674,X0=tr?415:494,X1=300,Z0=tr?480:494,Z1=220,top=tr?1053:723,base=k.group(root,0,0,0);
 {const g=k.group(base,0,0,0);fr(g,X0,Z0,y0,X1,Z1,y1,A);bx(g,-X1,X1,y1,top,-Z1-4,Z1+4,B);
  for(const s of [1,-1])for(const q of [1,-1]){const e=k.cable([[s*X0,y0,q*Z0],[s*X1,y1,q*Z1]],7,B);g.add(e);
   if(!tr){const b=k.group(g,s*240,top,q*195);b.add(k.box(40,14,34,B));const y=k.face(b,'top',0,6,0);y.add(k.cyl(8,22,S));const r=k.group(b,0,44,0);r.add(new T.Mesh(new T.TorusGeometry(18,6,10,24),S))}}
  if(!tr)for(const s of [1,-1]){g.add(k.cable([[-90,y1-6,s*(Z1+8)],[-90,y1+18,s*(Z1+86)],[-70,y1+20,s*(Z1+94)],[70,y1+20,s*(Z1+94)],[90,y1+18,s*(Z1+86)],[90,y1-6,s*(Z1+8)]],11,B));g.add(k.cable([[s*(X1+8),y1-6,-90],[s*(X1+80),y1+14,-90],[s*(X1+86),y1+16,-70],[s*(X1+86),y1+16,70],[s*(X1+80),y1+14,90],[s*(X1+8),y1-6,90]],11,B))}
  k.part('base',g,{n:[1,0,0],at:[(X0+X1)/2+4,(y0+y1)/2+90,-120],zoom:11})}
 /* a flat group on a sloping side: local x to the right as you face it, local y up the slope, origin at height y */
 const side=(s,y)=>{const u=(y-y0)/(y1-y0),h=y1-y0;if(s=='x-'||s=='x+'){const q=s=='x-'?-1:1,g=k.group(base,q*(X0+(X1-X0)*u),y,0);g.rotation.y=q>0?PI/2:-PI/2;const i=k.group(g,0,0,1);i.rotation.x=-Math.atan2(X0-X1,h);return i}const q=s=='z-'?-1:1,g=k.group(base,0,y,q*(Z0+(Z1-Z0)*u));if(q<0)g.rotation.y=PI;const i=k.group(g,0,0,1);i.rotation.x=-Math.atan2(Z0-Z1,h);return i};
 const latch=(f,x,y)=>{const g=k.group(f,x,y,0);g.add(k.rbox(76,40,5,4,B,1));k.put(g,k.rbox(58,22,8,4,R,1),0,2,4);return g};
 const xl=(f,x,y,t,o={})=>{const g=k.group(f,x,y,0);g.add(k.rbox(26,31,2,2,R,.4));for(const s of [1,-1])k.put(g,k.cyl(2.2,.5,S),s*9.4,s*12.4,2);const c=sc(g,0,-1,2,t=='bnc'||t=='rj'?20:23);if(t=='bnc'){k.put(g,k.cyl(10.4,1,mt('#000')),0,-1,2);c.add(k.bnc())}else if(t=='rj'){k.put(g,k.cyl(11,1.4,R),0,-1,2);k.put(c,k.rj45(),0,0,.08);if(o.lid)k.put(g,k.rbox(17,17,3,1,R,.4),0,0,3)}else c.add(k.xlr(+t.slice(1),{male:t[0]=='m',m:'#23272a'}));return g};
 /* ---------- connector side (front) ---------- */
 {const yc=tr?640:300,f=side('x-',yc),q=[[-237,tr?192:163],[234,tr?192:163],[tr?330:369,-172],[tr?-330:-366,-172]];const pl=k.group(f,0,0,0);pl.add(k.ext(shape(q),5,B,1));for(const [x,y] of [[-200,150],[-70,150],[80,150],[200,150],[-300,-60],[300,-60],[-260,40],[255,40],[-300,-160],[-100,-160],[100,-160],[300,-160]])bolt(pl,x,tr&&y>100?y+28:y,5);for(const x of [-88,150]){k.put(pl,k.rbox(56,26,10,3,B,1),x,-176,4)}
  /* console: sloping upper strip, lower face */
  const c=k.group(f,0,tr?-36:-52,5),cz=tr?7:0;c.position.x=cz;c.rotation.x=tr?.14:.2;const box=k.group(c,0,0,0);
  {const pr=[[0,82],[0,-86],[34,-80],[46,-68],[46,14],[18,74]],g=k.group(box,-164,0,0);g.rotation.y=PI/2;g.scale.x=-1;const m=B.clone();m.side=T.DoubleSide;const o=k.ext(shape(pr),328,m,1);g.add(o)}
  const lo=k.group(c,0,-24,47),up=k.group(c,0,45,33);up.rotation.x=-Math.atan2(28,60);
  const lab=(p,x,y,t,h=5)=>{const n=t.split('\n').length;k.put(p,k.rbox(Math.max(...t.split('\n').map(v=>v.length))*h*.72+6,h*1.25*n+4,.6,2,R,.1),x,y,0);tag(p,x,y,t,h)};
  k.put(up,k.rbox(78,40,1,4,mt('#030404'),.1),-100,0,0);{const s=k.cable([[-140,2,-6],[-118,2,16],[-90,0,8],[-70,-2,-10]],13,R);up.add(s)}
  const X=[-40,-1,38,77,116];
  for(const [i,x,t,l,o] of [['tally',X[0],'m3','TALLY LIGHT'],['cam',X[1],'rj','CAMERA',{lid:1}],['lens',X[2],'rj','LENS'],['svc',X[3],'rj','SERVICE'],['robot',X[4],'rj','ROBOT\nONLY']]){const g=xl(up,x,5,t,o);k.part(i,g,{at:[0,0,4],zoom:5});lab(up,x,-18,l,4)}lab(up,X[3],27,'192.168.37.165',3.4);
  {const g=k.group(lo,-88,-10,0);g.add(k.rbox(27,27,3,2,SI,.5));for(const a of [1,-1])for(const b of [1,-1])k.put(g,k.cyl(2.6,1,S),a*10,b*10,3);const s=sc(g,0,0,3);s.add(k.round(.42,12));k.part('pend',g,{at:[0,0,5],zoom:5});lab(lo,-88,11,'PENDANT',4)}
  for(const [i,x,l,c2] of [['v1',X[0],'VIDEO 1'],['v2',X[1],'VIDEO 2','#e8562a'],['v3',X[2],'VIDEO 3','#35ab67']]){if(c2){k.put(lo,k.rbox(28,44,1.6,2,mt(c2),.4),x,-4,0)}const g=xl(lo,x,-10,'bnc');k.part(i,g,{at:[0,0,6],zoom:5});lab(lo,x,c2?25:11,l,4)}
  {const g=xl(lo,X[3],-10,'f5');k.put(g,k.rbox(8,4,2.5,1.6,SI,.4),0,12,2);k.part('estop',g,{at:[0,0,4],zoom:5});lab(lo,X[3],11,'E-STOP',4)}
  k.put(lo,k.cyl(11,.8,mt('#050606')),X[4],-10,0);for(const a of [1,-1])for(const b of [1,-1])k.put(lo,k.cyl(2.4,1.4,S),X[4]+a*12,-10+b*12,0);
  latch(f,tr?0:0,tr?92:80);
  /* main switch and mains inlet: on the panel of the pedestal, or on the frame under it on the track */
  const m=tr?k.face(base,'front',-428,330,0):k.group(f,0,0,5),sx=tr?-90:103,sy=tr?0:88,ix=tr?10:204,iy=tr?4:88;
  if(tr)bx(base,-428,-420,250,410,-160,80,B);
  {const g=k.group(m,sx,sy,0);g.add(k.rbox(66,66,14,4,YE,1));k.put(g,k.cyl(27,8,RD),0,0,14);const h=k.group(g,0,0,22);h.add(k.rbox(16,50,16,4,RD,1.5));U.sw=h;tag(g,0,-29,'',4);k.part('main',g,{at:[0,0,30],zoom:7});tag(g,0,46,'415V AC',9)}
  {const g=k.group(m,ix,iy,0);g.add(k.rbox(72,96,16,5,W,2));const o=k.group(g,0,-6,14);o.rotation.x=.45;o.add(k.cyl(33,46,W));k.put(o,k.ring(33,28,16,RD),0,0,44);k.put(o,k.cyl(28,1,RD),0,0,44);for(let i=0;i<5;i++)k.put(o,k.cyl(i?3.2:4,14,SI),Math.cos(-PI/2+i*PI*.4)*17,Math.sin(-PI/2+i*PI*.4)*17,45);k.part('mains',g,{at:[0,0,60],zoom:7});tag(g,0,60,'415V AC',9)}
  if(!tr)for(let i=0;i<3;i++)k.put(f,k.cyl(4.5,4,mt(['#d9dcdc','#d9dcdc','#d9dcdc'][i])),56,68+i*20,5);
  /* E-stop and key plate */
  const e=side('x-',tr?890:548),g=k.group(e,tr?165:163,0,0);g.add(k.rbox(56,118,5,3,mt('#cfd4d5',.4),.8));for(const a of [1,-1])for(const b of [1,-1])bolt(g,a*21,b*51,4);const es=k.group(g,0,18,5);es.add(k.cyl(21,3,YE));const bt=k.group(es,0,0,3);bt.add(k.cyl(10,14,RD));k.put(bt,k.cyl(16.5,11,RD,{top:14}),0,0,12);U.es=bt;k.part('ebase',es,{at:[0,0,24],zoom:7});const ky=k.group(g,0,-38,5);ky.add(k.ring(9,7,3,SI));ky.add(k.cyl(7.4,4,S));const kk=k.box(3,12,8,SI);ky.add(kk);kk.position.z=7;kk.rotation.z=-.7;k.part('key',ky,{at:[0,0,10],zoom:7});for(const x of [-15,0,15])k.put(g,k.cyl(1.8,1,S),x,-20,5)}
 /* ---------- fan side (left-hand) ---------- */
 {const yc=tr?720:400,f=side('z+',yc),w0=tr?298:311,w1=tr?250:275;f.add(k.ext(shape([[-w1,tr?265:258],[w1,tr?265:258],[w0,-265],[-w0,-265]]),4,B,1));for(const x of [-1,0,1])for(const y of [-255,248])bolt(f,x*225,y,5);
  const g=k.group(f,0,0,4);for(const x of tr?[-122,122]:[-127,122]){const h=k.group(g,x,tr?190:12,0);h.add(k.rbox(119,119,5,6,A,1));k.put(h,k.cyl(52,1.4,R),0,0,5);for(const r of [50,40,30,20])k.put(h,k.ring(r,r-2.4,2.4,S),0,0,6);k.put(h,k.cyl(13,3,S),0,0,6);for(let i=0;i<4;i++){const b=k.box(3,38,2.4,S);k.put(h,b,Math.cos(i*PI/2+PI/4)*31,Math.sin(i*PI/2+PI/4)*31,7).rotation.z=i*PI/2-PI/4}for(const a of [1,-1])for(const b of [1,-1])bolt(h,a*50,b*50,4)}k.part('fans',g,{at:[tr?122:122,tr?190:12,10],zoom:9});latch(f,0,tr?-30:0);
  if(tr){k.put(f,k.rbox(74,64,3,3,A,1),0,170,4)}
  else{const w=k.group(f,102,138,4);w.add(k.rbox(202,68,4,3,A,1));k.put(w,k.rbox(182,50,1,3,mt('#31474f',.15,{metalness:.3}),.2),0,0,4);k.part('window',w,{at:[0,0,6],zoom:9});const gm=k.group(f,-232,-210,4);gm.add(k.rbox(108,96,8,20,B,2));k.put(gm,k.rbox(72,62,3,16,R,1),0,0,8);for(const x of [-1,0,1])for(const y of [0,1])k.put(f,k.rbox(14,14,1,2,R,.2),22+x*18,-196+y*22,4)}}
 /* ---------- rear and right-hand side: latch ---------- */
 for(const s of ['x+','z-'])latch(side(s,tr?700:400),0,0);
 if(tr){const f=side('x+',560);/* light and dark window next to the camera side, as in the photo on p. 5 */const g=k.group(f,0,0,0);g.add(k.rbox(170,110,4,4,A,1));k.put(g,k.rbox(150,90,1,3,mt('#31474f',.15,{metalness:.3}),.2),0,0,4);k.part('window',g,{at:[0,0,6],zoom:9});const l=k.mat('#7a3a10',{emissive:'#ff7a10',emissiveIntensity:0,roughness:.4});k.put(f,k.rbox(50,20,8,3,l,1),0,82,2);U.lamp=l}
 if(!tr){/* ---------- movable pedestal: skirt, foot frame, jacking feet, castors, forklift channels ---------- */
  const g=k.group(base,0,0,0);for(const s of [1,-1]){for(const [a,b] of [[-494,-291],[-97,97],[291,494]])bx(g,a,b,50,132,s*494-(s>0?12:0),s*494+(s>0?0:12),A);bx(g,s*494-(s>0?12:0),s*494+(s>0?0:12),50,132,-494,494,A)}bx(g,-494,494,122,132,-494,494,A);
  const fk=k.group(base,0,0,0);for(const s of [1,-1]){const q=[[s*97,27],[s*291,27],[s*291,122],[s*97,122]],i=[[s*103,33],[s*285,33],[s*285,116],[s*103,116]];XY(fk,q,-500,1000,B,1,[i])}k.part('fork',fk,{n:[0,0,1],at:[194,75,500],zoom:12});
  const ft=k.group(base,0,0,0);for(const s of [1,-1])for(const q of [1,-1]){const c=k.group(ft,s*484,0,q*484);bx(c,-68,68,27,40,-68,68,B);const t=k.face(c,'top',0,40,0);t.add(k.cyl(26,10,S));k.put(t,k.cyl(11,92,S),0,0,8);k.put(t,k.cyl(20,14,SI,{seg:6}),0,0,34);bx(c,-34,34,74,104,-34,34,A);k.put(t,k.cyl(14,16,S),0,0,84)}k.part('feet',ft,{n:[1,1,0],at:[500,110,484],zoom:9});
  const cs=k.group(base,0,0,0);for(const s of [1,-1])for(const q of [1,-1]){const c=k.group(cs,s*378,0,q*425);const w=k.face(c,'left',0,38,-14);w.add(k.cyl(38,28,R));k.put(w,k.cyl(16,30,S),0,0,-1);bx(c,-30,30,66,110,-20,20,B)}k.part('wheels',cs,{n:[0,0,1],at:[378,38,442],zoom:9});
  /* two parts that the drawing shows but the text does not name */
  bx(g,-104,104,140,250,-494,-486,B);bx(g,-118,118,168,226,-600,-486,B);{const f=k.face(g,'right',0,196,-600);k.put(f,k.rbox(236,44,10,4,A,1),0,0,0);for(const x of [-88,-50,50,88])k.put(f,k.cyl(9,3,S),x,0,10)}bx(g,-560,-494,48,124,180,300,B);{const f=k.face(g,'front',-560,86,240);k.put(f,k.cyl(24,1,R),0,0,0)}}
 else{/* ---------- track version: frame, outriggers, bumpers, scanners, track ---------- */
  const g=k.group(base,0,0,0);bx(g,-372,372,400,443,-400,400,A);for(const s of [1,-1]){bx(g,s*346-80,s*346+80,196,443,-300,300,A);for(const q of [1,-1]){const f=k.face(g,s>0?'rear':'front',s*427,300,q*210);k.put(f,k.cyl(44,10,B),0,0,0);bolt(f,0,0,14)}}
  const o=k.group(base,0,0,0);for(const s of [1,-1])for(const q of [1,-1]){XY(o,[[s*372,582],[s*372,470],[s*560,98],[s*608,98],[s*608,112],[s*402,582]],q*330-14,28,B,1);bx(o,s>0?494:-610,s>0?610:-494,74,98,q*330-46,q*330+46,A)}k.part('legs',o,{n:[0,0,1],at:[500,340,346],zoom:12});
  const bu=k.group(base,0,0,0);for(const s of [1,-1])for(const x of [-190,190]){const f=k.face(bu,s>0?'left':'right',x,318,s*300);f.add(k.cyl(16,460,S));k.put(f,k.cyl(30,60,R),0,0,459)}k.part('buffer',bu,{n:[0,1,0],at:[190,336,700],zoom:14});
  const sn=k.group(base,0,0,0);for(const [s,q] of [[1,-1],[-1,1]]){const h=k.group(sn,s*450,440,q*480);bx(h,-74,74,-8,0,-86,86,B);XY(h,[[-s*60,0],[-s*60,90],[-s*50,90],[s*50,6],[s*50,0]],-3,6,B,.5);const t=k.face(h,'top',s*22,0,q*30);t.add(k.cyl(46,34,YE));k.put(t,k.cyl(40,30,R),0,0,34);k.put(t,k.cyl(46,26,YE,{top:38}),0,0,62)}k.part('scan',sn,{n:[0,1,0],at:[472,528,-510],zoom:12});
  bx(g,-120,120,200,392,-200,120,G);{const f=k.face(g,'left',0,296,120);k.put(f,k.rbox(150,140,60,8,S,3),0,0,0)}
  const t=k.group(root,0,0,0);for(const s of [1,-1]){bx(t,s*346-70,s*346+70,46,150,-2991,2991,A);bx(t,s*346-80,s*346+80,40,50,-2991,2991,B);bx(t,s*346-80,s*346+80,146,156,-2991,2991,B);const f=k.face(t,'left',s*346,168,-2991);f.add(k.cyl(28,5982,B));for(let z=-2750;z<2800;z+=611)for(const a of [58]){const b=k.face(t,'top',s*(346+a),0,z);b.add(k.cyl(26,14,R));k.put(b,k.cyl(9,60,S),0,0,14)}for(const q of [1,-1]){const e=k.group(t,s*346,0,0);ZY(e,[[q*2991,20],[q*3293,20],[q*3293,60],[q*3040,330],[q*2991,330]],10,20,A,1)}bx(t,s*346-74,s*346+74,38,158,-10,10,S)}
  for(let z=-2850;z<2900;z+=712)bx(t,-276,276,68,115,z-24,z+24,A);for(const q of [1,-1])bx(t,-420,420,40,330,q*2996-8,q*2996+8,A);k.part('track',t,{n:[0,1,0],at:[346,196,1500],zoom:26});
  const ch=k.group(root,0,0,0);bx(ch,-256,-134,118,128,-2900,2900,B);for(let z=-2880;z<100;z+=60)k.put(ch,k.rbox(112,40,52,6,R,2),-195,150,z-26);for(let i=0;i<=9;i++){const a=-PI/2+i/9*PI,c=k.rbox(112,40,46,6,R,2),h=k.group(ch,-195,234+Math.sin(a)*84,120+Math.cos(a)*84);h.rotation.x=-a-PI/2;h.add(c);c.position.z=-23}k.part('chain',ch,{n:[0,1,0],at:[-195,172,-1500],zoom:18})}
 /* ---------- robot arm: drawn in the pose of p. 47, moved up on the track ---------- */
 const arm=k.group(root,0,tr?330:0,0);if(tr)arm.rotation.y=PI;
 {const g=k.group(arm,0,0,0),t=k.face(g,'top',0,0,0);bx(g,-168,168,723,760,-172,172,B);const c=k.group(g,0,0,0);const pr=circ(0,0,163,48).map(([x,y])=>[x,Math.max(y,tr?-200:-200)]);const tt=k.face(c,'top',0,0,0);k.put(tt,k.cyl(163,197,A),0,0,760);k.put(tt,k.cyl(165,38,B),0,0,957);k.put(tt,k.cyl(163,60,A),0,0,995);for(const s of [1,-1]){XY(g,[[s*160,723],[s*168,723],[s*168,760],[s*158,850]],-30,60,B,1)}k.part('col',c,{n:[-1,0,0],at:[-164,900,0],zoom:10});
  /* J panel: always on the fan side of the base */
  const s=tr?-1:1,h=k.group(g,0,846,0);bx(h,-84,84,-104,110,s>0?100:-150,s>0?150:-100,B);const f=k.face(h,s>0?'left':'right',0,0,s*150),pn=k.group(f,0,0,0);pn.add(k.rbox(150,206,4,4,A,1));for(const a of [1,-1])for(const b of [1,-1])bolt(pn,a*66,b*94,4);
  const cn=(i,x,y,r,l)=>{const q=k.group(pn,x,y,4);q.add(k.cyl(r,10,SI));k.put(q,k.cyl(r*.84,8,S,{seg:18}),0,0,10);if(i=='j1204'){k.put(q,k.cyl(r*.7,16,SI),0,0,18);k.put(q,k.cyl(r*.36,1,R),0,0,34)}if(i)k.part(i,q,{at:[0,0,i=='j1204'?34:18],zoom:6});if(l)k.put(pn,k.text(l,{h:9,color:'#d9c23a'}),x,y+r+9,4.4)};
  cn('j1204',-42,60,19,'J1204');cn(0,8,60,18,'J1202');k.put(pn,k.ring(9,8,.6,YE),48,64,4);k.put(pn,k.text('J1217',{h:9,color:'#d9c23a'}),48,86,4.4);
  const ar=k.group(pn,0,0,4);for(const [x,t2] of [[-48,'P1'],[-20,'P2'],[14,'P3']]){k.put(ar,k.cyl(9,8,SI,{seg:6}),x,8,0);k.put(ar,k.cyl(6,8,S),x,8,8);k.put(ar,k.text(t2,{h:8,color:'#d9c23a'}),x+6,26,.4)}k.put(ar,k.cyl(9,10,SI,{seg:6}),-36,-20,0);k.part('air',ar,{at:[-20,8,16],zoom:6});
  const j=k.group(pn,0,-64,4);j.add(k.rbox(112,60,8,4,S,1));k.put(j,k.rbox(76,54,46,6,GR,3),-14,-2,8);const gl=k.face(j,'rear',24,-4,32);gl.add(k.cyl(17,18,SI,{seg:8}));k.put(j,k.text('J1201',{h:9,color:'#d9c23a'}),0,40,.6);k.part('j1201',j,{at:[-14,0,56],zoom:6});
  /* cable from J1201 into the base */
  g.add(s>0?k.cable([[42,778,186],[90,778,190],[150,770,215],[200,740,250],[215,690,262],[200,640,255],[170,600,240]],14,R):k.cable([[-42,778,-186],[-110,776,-190],[-190,740,-240],[-250,640,-330],[-235,470,-392],[-60,330,-420],[60,262,-428],[110,240,-420]],14,GR))}
 const J1=k.group(arm,0,0,0),t1=k.face(J1,'top',0,0,0);
 {const g=k.group(J1,0,0,0);XY(g,rd([[158,1056],[158,1092],[52,1288],[-76,1388],[-168,1390],[-262,1342],[-316,1234],[-290,1130],[-206,1072],[-166,1056]],40),-178,300,B,16);XY(g,circ(-150,1224,150),128,50,A,2);for(const x of [120,-268])k.put(g,k.cyl(10,34,S),x,1120,-150);k.part('shoulder',g,{n:[0,0,-1],at:[-80,1220,-196],zoom:11});
  const l=k.mat('#cfd6d6',{emissive:'#fff3c8',emissiveIntensity:0,roughness:.3});const h=k.group(J1,60,1300,-80);h.rotation.z=.35;const f=k.face(h,'top',0,0,0);f.add(k.cyl(15,14,l));k.part('light',h,{n:[0,1,0],at:[0,14,0],zoom:8});U.al=l}
 const L=piv(J1,-150,1224);
 {const g=k.group(L,0,0,0);XY(g,hull(-150,1224,176,-45,2042,114),172,74,B,6);XY(g,hull(-150,1224,184,-45,2042,122),240,108,A,12);for(const [x,y,r] of [[-150,1224,168],[-45,2042,108]]){const o=k.ring(r,r-5,2,B);g.add(o);o.position.set(x,y,349)}k.part('upper',g,{n:[0,0,1],at:[-98,1633,350],zoom:14})}
 const F=piv(L,-45,2042);
 {const g=k.group(F,0,0,0);XY(g,rd([[129,2135],[79,1929],[10,1901],[-176,1985],[-199,1995],[-154,2187]],34),-140,268,B,14);XY(g,circ(-45,2042,106),124,52,A,2);k.part('elbow',g,{n:[0,1,0],at:[-10,2170,0],zoom:11});
  const e=k.group(F,0,0,0);XY(e,[[-160,2148],[-833,2291],[-1001,2106],[-896,2007],[-785,2132],[-190,2000]],-88,176,A,4);
  for(const s of [1,-1]){const f=k.group(e,-500,2145,s*92);f.rotation.y=s>0?0:PI;f.rotation.z=0;const r=k.group(f,0,0,0);r.rotation.z=s>0?-.21:.21;k.put(r,k.text('STUDIOBOT',{h:58,w:600}),0,18,1);k.put(r,k.text('BROADCAST CAMERA ROBOT',{h:19}),0,-28,1)}k.part('fore',e,{n:[0,1,0],at:[-500,2222,0],zoom:14});
  /* plate with the four cable connectors, and the wrist casting */
  const w=k.group(F,0,0,0);const n=k.group(w,-950,2058,0);n.rotation.z=-Math.atan2(119,133)+PI/2-PI/2;bx(n,-96,96,-12,2,-98,98,G);XY(w,[[-1008,2098],[-896,1998],[-900,1950],[-930,1890],[-1004,1890],[-1036,1950]],-64,22,G,3);XY(w,[[-1008,2098],[-896,1998],[-900,1950],[-930,1890],[-1004,1890],[-1036,1950]],42,22,G,3);for(const s of [1,-1]){XY(w,circ(-966,1947,68),s>0?62:-84,22,G,3);const f=k.face(w,s>0?'left':'right',-966,1947,s*86);k.put(f,k.ring(29,25,3,S),0,0,0);k.put(f,k.cyl(25,5,S),0,0,0);bolt(f,s*36,36,4);bolt(f,-s*38,-30,4)}k.part('wrist',w,{n:[0,0,1],at:[-966,1947,92],zoom:9});
  const cp=k.group(F,-862,2100,-94);cp.rotation.y=PI;cp.rotation.z=0;const cq=k.group(cp,0,0,0);cq.rotation.z=-.84;k.put(cq,k.rbox(92,70,6,3,SI,1),0,0,0);U.cc=[];for(const [x,y,c] of [[-24,16,'#35ab67'],[-24,-16,'#e8562a'],[24,16,'#1c1f21'],[24,-16,'#1c1f21']]){const f=k.group(cq,x,y,6);f.add(k.cyl(11,14,R));k.put(f,k.cyl(9,20,mt(c)),0,0,14);k.put(f,k.cyl(7,14,R),0,0,34)}k.part('acon',cp,{at:[0,0,40],zoom:7})}
 const V=piv(F,-966,1947);{const g=k.group(V,0,0,0);k.put(g,k.cyl(56,80,G),-966,1947,-40);const f=k.face(g,'bottom',-966,1947,0);f.add(k.cyl(33,92,G))}
 /* roll: everything below the wrist turns round the upright axis */
 const Q=k.group(V,-966,0,0),P=k.group(Q,966,0,0);
 {const g=k.group(P,0,0,0),cx=-966;/* yoke */
  for(const s of [1,-1]){const hs=[];for(const a of [1,-1]){hs.push(rr(cx+a*37-20,cx+a*37+20,1803,1838,14));hs.push(rr(cx+a*37-20,cx+a*37+20,1680,1752,18))}XY(g,[[cx-78,1615],[cx+68,1615],[cx+79,1858],[cx-79,1858]],s>0?150:-164,14,A,1.5,hs);const b=k.group(g,0,0,s*157);b.rotation.y=0;}
  ZY(g,[[-157,1770],[-157,1800],[-96,1858],[96,1858],[157,1800],[157,1770],[143,1770],[143,1794],[90,1844],[-90,1844],[-143,1794],[-143,1770]],cx+76,152,A,1.5);k.part('yoke',g,{n:[0,1,0],at:[cx+30,1859,60],zoom:10});
  /* tilt motor on the left-hand side, bearing on the right-hand side */
  const m=k.group(P,0,0,0),f=k.face(m,'left',cx-5,1636,164);f.add(k.cyl(60,26,B));for(let i=0;i<8;i++)bolt(f.add?f:f,Math.cos(i*PI/4)*50,Math.sin(i*PI/4)*50,4);k.put(f,k.rbox(84,84,48,6,B,2),0,0,26);k.put(f,k.rbox(66,66,120,5,A,2),0,0,74);k.put(f,k.rbox(70,70,24,5,B,2),0,0,190);k.part('tmot',m,{n:[0,0,1],at:[cx-5,1636,378],zoom:9});
  /* cables from the arm to the motor */
  for(const [d,o] of [[0,0],[14,22]])g.add(k.cable([[-900+d,2064,-126],[-960,1990-o,-150],[-1050-o,1900,-140],[-1070-o,1880,-40],[-1050-o,1900,90],[-1030,1880,150],[-1010+d,1780,176],[-1008+d,1700,196]],6,R))}
 const C=piv(P,-971,1636);
 {const cx=-971,cy=1636,g=k.group(C,0,0,0);
  /* camera frame: upright front plate and rear plates */
  const pq=(l)=>l.map(([x,y])=>[cx+x,cy+y]);for(const s of [1,-1]){XY(g,pq([[-78,-153],[-78,30],[-58,30],[-52,-20],[40,-22],[72,6],[84,6],[179,-141],[179,-153],[150,-153],[90,-60],[20,-60],[-8,-140],[-24,-140],[-4,-56],[-52,-56],[-54,-153]]),s>0?132:-140,8,A,1)}
  ZY(g,rr(-140,140,cy-153,cy+92,26),cx-60,14,A,1.5,[rr(-112,112,cy-118,cy+64,18)]);k.part('frame',g,{n:[-1,0,0],at:[cx-75,cy-140,90],zoom:10});
  const pl=k.group(C,0,0,0);bx(pl,cx-50,cx+300,cy-84,cy-74,-70,70,B);XY(pl,pq([[60,-84],[290,-84],[250,-104],[150,-150],[140,-140],[110,-110]]),-60,6,B,.6);XY(pl,pq([[60,-84],[290,-84],[250,-104],[150,-150],[140,-140],[110,-110]]),54,6,B,.6);k.part('cplate',pl,{n:[0,1,0],at:[cx+20,cy-73,50],zoom:9});
  const cam=k.group(C,0,0,0);{const b=k.group(cam,cx+230,cy-12,0);b.add(k.box(194,104,96,A));const f=k.face(cam,'front',cx+134,cy-10,0);f.add(k.cyl(44,18,R));k.put(f,k.cyl(38,60,B),0,0,18);k.put(f,k.cyl(42,70,A),0,0,78);k.put(f,k.cyl(44,34,B),0,0,148);k.put(f,k.cyl(38,2,k.mat('#1b2c3a',{roughness:.08,metalness:.5})),0,0,181)}k.part('camera',cam,{n:[0,1,0],at:[cx+230,cy+42,0],zoom:9});
  /* teleprompter: chassis, screen, glass and its strut */
  const tp=k.group(C,0,0,0),prof=pq([[-49,-94],[123,-94],[123,-170],[138,-170],[46,-302],[-397,-210],[-401,-182],[-105,-191],[-72,-178],[-54,-156]]),sl=[-26,8,64,96].map(x=>rr(cx+x-4,cx+x+4,cy-160,cy-108,4)),win=rr(cx-190,cx-128,cy-232,cy-212,3).map(([x,y])=>[x,y-(x-cx+160)*.2]);
  XY(tp,prof,-128,8,A,1,[...sl,win]);XY(tp,prof,120,8,A,1,[...sl,win,pq([[0,-280],[-54,-268],[-26,-196],[36,-196],[26,-234]])]);bx(tp,cx-395,cx+40,cy-226,cy-222,-120,120,A).rotation.z=0;ZY(tp,[[-120,cy-212],[120,cy-212],[120,cy-182],[-120,cy-182]],cx-393,6,A,1);
  for(const s of [1,-1]){const f=k.face(tp,s>0?'left':'right',0,0,s*128);for(const x of [-26,8,64,96])k.put(f,k.cyl(7,6,SI),s*(cx+x),cy-118,0)}
  k.part('tpc',tp,{n:[0,0,-1],at:[cx-280,cy-212,-128],zoom:11});
  const f=k.face(C,'right',0,0,-128),tc=(i,x,y,t)=>{const c=xl(f,-(cx+x),cy+y,t);k.part(i,c,{at:[0,0,4],zoom:6})};tc('t12o',62,-196,'f4');tc('tally2',30,-196,'m3');tc('t12i',46,-236,'m4');tc('tvid',28,-270,'bnc');
  const sc2=k.group(C,0,0,0);{const h=k.group(sc2,cx-314,cy-163,0);h.rotation.z=-.03;bx(h,-138,138,-8,10,-160,160,A);const t=k.face(h,'top',0,10,0);k.put(t,k.rbox(256,308,1.5,3,k.mat('#0b1016',{roughness:.12,metalness:.3}),.2),0,0,0);bx(h,-70,60,-24,-8,-60,60,B)}k.part('screen',sc2,{n:[0,1,0],at:[cx-314,cy-150,60],zoom:11});
  const ky=k.group(C,0,0,0);{const s=k.face(ky,'right',cx-250,cy-196,-129);s.add(k.rbox(0.1+70,12,3,2,B,.4));for(let i=0;i<7;i++)k.put(s,k.rbox(7,7,1.6,1,W,.2),-30+i*10,0,3)}k.part('keys',ky,{n:[0,0,-1],at:[cx-250,cy-196,-134],zoom:7});
  const gl=k.group(C,cx-95,cy-112,0),an=Math.atan2(278,-281);gl.rotation.z=an;/* local x runs up along the glass */
  const wd=(u)=>172+u*.17,out=[[-wd(0),0],[wd(0),0],[wd(395),395],[-wd(395),395]],inn=[[-wd(0)+34,30],[wd(0)-34,30],[wd(395)-32,365],[-wd(395)+32,365]];const h=k.group(gl,0,0,0);h.rotation.set(PI/2,0,-PI/2,'YXZ');h.rotation.set(0,0,0);const m=new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0));h.quaternion.setFromRotationMatrix(m);h.add(k.ext(shape(out,[rd(inn,20)]),24,A,1));{const g2=k.ext(shape(rd(inn.map(([a,b])=>[a*1.02,b]),20)),2,k.mat('#9fc3cc',{transparent:true,opacity:.28,roughness:.05,metalness:.4}),.1);h.add(g2);g2.position.z=6}k.part('glass',h,{n:[0,0,1],at:[190,250,26],zoom:12});
  const st=k.group(C,0,0,0);for(const s of [1,-1]){st.add(k.cable([[cx-78,cy+84,s*92],[cx-372,cy+203,s*92]],7,B));bx(st,cx-96,cx-60,cy+62,cy+92,s*92-22,s*92+22,A);const e=k.group(st,cx-372,cy+190,s*92);e.add(k.box(40,44,48,A))}k.part('strut',st,{n:[0,1,0],at:[cx-220,cy+150,92],zoom:10})}
 k.screens.push(s=>{const x=(s&&s.x)||{},d=PI/180,o=tr?{l:40.5,a:3.7,c:-44.2}:{l:0,a:0,c:0};J1.rotation.y=(x.j1||0)*d;L.userData.o.rotation.z=((x.j2||0)+o.l)*d;F.userData.o.rotation.z=((x.j3||0)+o.a)*d;V.userData.o.rotation.z=((x.j5||0)+o.c)*d;Q.rotation.y=(x.j6||0)*d;C.userData.o.rotation.z=(x.jt||0)*d;U.sw.rotation.z=x.on?0:PI/2;U.es.position.z=x.eb?0:3;U.al.emissiveIntensity=x.en?1.6:0;if(U.lamp)U.lamp.emissiveIntensity=x.on?1.8:0});k.screens.at(-1)({});
};
