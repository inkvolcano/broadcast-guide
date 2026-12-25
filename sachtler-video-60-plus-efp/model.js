/* Sachtler Video 60 Plus EFP. Sizes in mm, scaled by 1/17. x = rear, y = up, z = left-hand side; y 0 = top of the balance plate, x and z 0 = pan axis.
   Side view: the size drawing on PDF p. 15 (200, 76.5, 220 and 124 mm; 6.683 px per mm at 600 dpi). Widths: the rear view on PDF p. 8 (8.37 px per mm at 600 dpi, same heights). */
window.V60_BUILD=k=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,RED='#b3141d',PI=Math.PI,SI=m('#aab0b2',.3),r12=PI/15;
 const root=k.group(null,0,9,0),U=root.userData;root.scale.setScalar(1/17);
 const AY=-76.5,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0);
 const ccw=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y)))>0?q:q.slice().reverse();
 /* profile in the z-y plane, drawn out along x from x0 to x1 */
 const alongX=(p,mt,prof,x0,x1,b=0)=>{const g=k.group(p,x0,0,0);g.rotation.y=PI/2;g.add(k.plate(ccw(prof.map(([z,y])=>[-z,y])),x1-x0,mt,b));return g};
 /* ---- balance plate, 200 x 170 mm ---- */
 const pl=k.group(V,0,0,0),top=k.face(pl,'top',0,0,0);
 {const b=k.group(pl,0,0,0),cor=[];for(let i=0;i<=7;i++){const a=i/7*PI/2*.98;cor.push([70+15*Math.sin(a),-7.3+7.3*Math.cos(a)])}
  const R1=[[40,0],...cor,[85,-18],[44,-18],[42,-14],[0,-14],[0,-7.6],[42.5,-7.6],[42.5,-4.6],[40,-4.6]];
  for(const s of [1,-1])alongX(b,m(A),R1.map(([z,y])=>[z*s,y]),-70.6,129.4,0);
  for(const s of [1,-1])k.put(b,k.box(1.2,2.8,2.6,m(R)),129.2,-6.1,s*41.2);k.put(b,k.box(199,.6,79,m(B)),29.4,-7.3,0);
  k.part('platform',b,{n:[0,1,0],at:[-30,0,62],zoom:13});
  /* spindle knob at the rear, right-hand side */
  const h=k.face(pl,'rear',129.4,-11.3,-65);k.put(h,k.cyl(12.6,1.2,m(R)),0,0,-.6);const i=k.group(h,0,0,0);i.add(Q.star(11.9,.9,26,9,m(B),1,.5));k.put(i,k.cyl(7.8,1.4,m(A)),0,0,9);k.put(i,k.cyl(3.2,.5,SI),0,0,10.4);k.part('spindle',i,{at:[0,0,10],zoom:7});U.sp=i}
 const cp=k.group(top,62,0,0);{k.put(cp,k.rbox(80,79,7,1.5,m('#202326',.7),.3),0,0,-6.8);for(const s of [1,-1])k.put(cp,k.rbox(64,9.2,.9,4.5,m('#101112',.95),.3),0,s*29,.1);for(const x of [-16,14])k.put(cp,k.rbox(17,7.6,.3,3.7,m(R),.05),x,0,.12);k.part('plate',cp,{n:[0,0,1],at:[0,18,1],zoom:9});
  const g=k.group(cp,0,0,.2);for(const [x,r,h] of [[-20,3.2,6],[18,4.8,8]]){k.put(g,k.cyl(r,h,SI,{top:r-.4}),x,0,0);for(let i=1;i<h-1;i+=1.2)k.put(g,k.ring(r+.12,r-.3,.4,m('#6d7476',.4)),x,0,i)}k.part('screws',g,{n:[0,0,1],at:[18,0,7],zoom:6})}
 for(const s of [1,-1]){const u=s,f=k.face(pl,s>0?'left':'right',0,-12.6,s*85.05);for(let i=0;i<=24;i++){const x=(67.4-i*5)*u;k.put(f,k.box(i%2?.45:.8,i%2?1.3:2,.12,m(W)),x,-4.4,.05);if(!(i%2))k.put(f,k.text(i/2,{h:4.2}),x,-1.8,.08)}k.part('scale',f,{at:[-10*u,0,1],zoom:13})}
 /* ---- frame and covers: they tilt ---- */
 {const h=k.group(V,0,0,0);k.put(h,k.box(120,7.1,170,m(A)),21.9,-21.75,0);for(const s of [1,-1]){const f=k.face(h,s>0?'left':'right',32,-21.6,s*85.05);k.put(f,k.box(.7,5.6,.12,m(W)),0,0,0)}k.part('head',h,{at:[-20,-21,85],n:[0,0,1],zoom:13})}
 for(const s of [1,-1]){const u=s,c=k.group(V,0,0,s*74);c.rotation.y=s>0?0:PI;
  const body=(r,x0)=>[...arc(0,AY,r,-PI*1.08,0,56),[r,-25.3],[x0,-25.3],[x0,-32]];c.add(k.plate(ccw(body(50,-38.4).map(([x,y])=>[x*u,y])),11.2,m(A),.6));k.put(c,k.plate(ccw([[40,-19.4],[82,-19.4],[82,-44.5],[78,-56],[66,-68.5],[50,-72.5],[40,-60]].map(([x,y])=>[x*u,y])),11.2,m(A),.6),0,0,0);
  k.put(c,k.plate(ccw(body(47.8,-38).map(([x,y])=>[x*u,y])),9.4,m(A),1.6),0,0,11);
  const d=k.group(c,0,AY,20.4);d.add(k.cyl(31,.3,m('#0b0c0d',.25)));d.add(k.ring(31,29.6,.6,m(W,.4)));k.put(d,k.text('VIDEO 60 Plus',{h:5}),0,0,.4);for(const y of [7,-7])k.put(d,k.box(58,.9,.15,m(W)),0,y,.3);if(s>0)k.part('badge',d,{zoom:10});
  const h=k.group(c,57*u,-44.3,0);h.add(k.cyl(25,14,m(A)));k.put(h,k.cyl(25,8.2,m(A),{top:24.6}),0,0,14);const r=k.group(h,0,0,21.4);{const ro=Q.rosette(20,0);r.add(ro);for(let i=0;i<4;i++){const a=i*PI/2;k.put(r,k.cyl(5,3.2,m(A)),Math.cos(a)*14,Math.sin(a)*14,0);k.put(r,k.cyl(2.7,.3,m(R),{seg:6}),Math.cos(a)*14,Math.sin(a)*14,3.1)}for(const q of [1,-1])k.put(r,k.cyl(2.1,3.3,SI),q*14.1*(u),q*14.1,0);r.add(k.cyl(8.8,3.4,m(B)));r.add(k.ring(4.6,3.6,3.6,m(S,.4)));k.put(r,k.cyl(3.7,.3,m(R)),0,0,3.3)}k.part('mount',r,{zoom:8,az:s>0?.4:-.4});
  /* clamp with telescopic pan bar */
  {const g=k.group(h,0,0,26);g.add(k.cyl(20,5,m(A)));k.put(g,k.rbox(34,29,20,5,m(A),2),0,-11.5,3);k.put(g,k.cyl(14,20,m(A)),0,0,3);const e=k.cyl(9.6,3,m(B));e.rotation.y=-u*PI/2;k.put(g,e,-17*u,-15.2,13);
   const w=k.group(g,0,0,22.6);w.add(k.plate(sm([[-7,7],[0,9.6],[7,7],[9,-2],[7,-20],[4.4,-41],[0,-44],[-4.4,-41],[-7,-20],[-9,-2]],70),9,m(B),2));k.put(w,k.cyl(3.4,.5,m(S,.4)),0,0,9);w.rotation.z=.9*u;k.part('barclamp',w,{zoom:7});
   const b=k.group(g,0,-15.2,13),X=x=>x*u;b.add(k.cable([[X(12),0,0],[X(34),0,0],[X(54),-1,0],[X(76),-10,0],[X(98),-26,0],[X(196),-103,0]],9.1,m('#101213',.7)));const dr=new T.Vector3(98*u,-77,0).normalize(),n=(r,l,o,mt)=>{const y=k.cyl(r,l,mt);y.position.set(X(196),-103,0).addScaledVector(dr,o);y.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),dr);b.add(y)};n(11.4,18,-10,m(B));n(7.6,170,-40,m('#4a4f52',.5));n(16,115,40,m('#232628',.95));k.part('bar',b,{n:[0,0,1],at:[X(150),-60,10],zoom:20})}}
 /* ---- red levers under the plate ---- */
 {const l=k.group(pl,0,0,0),D=m(RED,.5),g=k.group(l,83.5,0,0),pr=[[0,-14],[35.8,-14],[35.8,-24],[31,-28],[26,-33.8],[10,-33.8],[5,-29],[0,-24]];
  k.put(g,k.plate(ccw(pr.map(([x,y])=>[x,y])),36,D,1.4),0,0,-19);k.put(g,k.rbox(28,19,11.4,3,D,1.4),39.5,-24.3,-5.7);for(let i=0;i<9;i++)k.put(g,k.box(.6,17,1,m('#8b1017',.55)),53.4,-24.3,-4.2+i*1.05);
  k.part('tglever',g,{n:[1,0,0],at:[53,-24,0],zoom:8});const b=k.group(l,121.4,-33.8,0),c=k.cyl(4.6,1.4,D,{top:8});c.rotation.x=PI/2;b.add(c);const e=k.cyl(8,2.2,D);e.rotation.x=PI/2;k.put(b,e,0,-1.4,0);k.part('safety',b,{n:[0,-1,0],at:[0,-3,0],zoom:7,el:-.2});U.tg=g;U.sb=b}
 {const i=k.group(V,-38,-18.4,0),D=m(RED,.5);k.put(i,k.box(16,6.6,30,D),-6,-3.4,0);const t=k.group(i,-13.6,-21.6,0);k.put(t,k.rbox(12.2,29.6,40,2.4,D,1),0,0,-20);for(let j=0;j<13;j++)k.put(t,k.box(.5,1.1,36,m('#8b1017',.55)),-6.3,12-j*2,0);k.part('clamp',i,{n:[0,0,1],at:[-13,-20,20],zoom:8});U.cl=i}
 /* tilt safety lock, right-hand side */
 {const g=k.group(V,-20,-40.4,-94);g.rotation.y=PI;g.add(k.cyl(9.5,1,m(R)));const i=k.group(g,0,0,0);i.add(k.cyl(8.7,5,m(RED,.5)));k.put(i,k.cyl(8.7,2.4,m(RED,.5),{top:12}),0,0,3.4);k.put(i,k.cyl(12,4.8,m(RED,.5),{top:11.4}),0,0,5.8);k.put(i,k.box(16,1.6,.4,m('#8b1017')),0,0,10.6);k.part('tiltlock',i,{at:[0,0,10],zoom:7});U.sf=i}
 /* tilt brake: the drawing shows it below the badge */
 const tb=k.group(V,0,0,0);{const p=k.group(tb,19.5,-110.5,94);p.add(k.cyl(8.6,2,m(R)));const i=k.group(p,0,0,1.6);i.add(k.plate(ccw([...arc(0,0,10,-.12,PI+.12,20),...arc(0,-41.5,3.5,PI+.12,PI*2-.12,10)]),18.4,m(B),1.6));k.put(i,k.ring(6.2,4.4,.5,m(S,.4)),0,0,18.4);k.put(i,k.cyl(4.4,.3,m(R),{seg:6}),0,0,18.4);for(let j=0;j<20;j++)for(const q of [1,-1])k.put(i,k.box(.7,.9,15,m(G)),q*(9.7-j*.31),-2-j*2,9.2);k.part('tiltbrake',i,{at:[0,-20,19],zoom:8});U.tb=i}
 /* ---- middle: does not tilt ---- */
 const md=k.group(head,0,0,0);
 {k.put(md,k.plate(ccw([...arc(0,AY,49.8,-PI*.2,PI*1.2,60),[-30,-128],[30,-128]]),128,m(A),.6),0,0,-73)}
 const td=k.group(md,0,AY,55);{td.add(k.cyl(50.4,5,m(A)));k.put(td,k.cyl(47.6,13,m(R)),0,0,5);for(let i=0;i<30;i++){const p=k.group(td,0,0,11.5);p.rotation.z=(i+.5)*r12;k.put(p,k.rbox(4,4.2,12.6,.8,m(B),.3),48.6,0,-6.3);for(let j=0;j<4;j++)k.put(p,k.box(.5,.5,12.6,m(G)),50.7,-1.5+j,0)}
  for(const e of [0,PI])for(let n=0;n<10;n++){const o=k.group(td,0,0,2.4);o.rotation.z=e-n*r12;const f=k.group(o,50.45,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:4.4}),0,0,.05)}k.part('tiltdrag',td,{n:[1,0,0],at:[49,-6,11],zoom:8,az:.5})}
 for(const s of [1,-1])k.put(k.face(md,s>0?'rear':'front',s*49.85,AY,52),k.cyl(1,.2,m(W)),0,0,0);
 /* slanted wedge at the rear with the counterbalance knob */
 {const v=[],ix=[],N=40;for(let i=0;i<=N;i++){const z=44-117*i/N,x=Math.min(66.5,-21+Math.sqrt(Math.max(0,87.5**2-(z+15)**2)));for(const [a,b] of [[30,-104.7],[41,-104.7],[x,-104.7-(x-41)],[x,-131],[30,-131]])v.push(a,b,z)}for(let i=0;i<N;i++)for(let j=0;j<4;j++){const a=i*5+j;ix.push(a,a+1,a+5,a+1,a+6,a+5)}for(const o of [0,N*5])for(let j=1;j<4;j++)o?ix.push(o,o+j,o+j+1):ix.push(o,o+j+1,o+j);
  const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(ix);const nn=e.toNonIndexed();nn.computeVertexNormals();const o=k.mesh(nn,m(A));o.material=o.material.clone();o.material.side=T.DoubleSide;md.add(o);
  const g=k.group(md,55.5,-118.6,-14.3);g.rotation.z=PI/4;const f=k.group(g,0,0,0);f.rotation.y=PI/2;f.add(k.cyl(16.4,1.2,m(R)));const kn=k.group(f,0,0,1);kn.add(k.cyl(16,2.6,m(B)));k.put(kn,k.cyl(12,.4,m(G,.7)),0,0,2.6);for(let n=1;n<=9;n++){const a=PI/2+(n-1)*PI*2/9,q=k.text(n,{h:3});q.rotation.z=a-PI/2;k.put(kn,q,Math.cos(a)*14,Math.sin(a)*14,2.65)}k.put(kn,k.rbox(8,25.6,13,2,m(B),1.4),0,0,2.6);for(let i=0;i<16;i++)for(const q of [1,-1])k.put(kn,k.box(.4,.7,10,m(G)),q*4.05,-11.4+i*1.52,9);k.part('balance',kn,{at:[0,0,15],zoom:8});U.kn=kn}
 /* lever for half a spring */
 {const g=k.group(md,0,0,-57.5);k.put(g,k.plate(ccw([[40,-89.7],[48.3,-89.7],[57.5,-93.8],[61.2,-97.2],[58.5,-104],[52,-108],[40,-108]]),31,m(A),.6),0,0,-15.5);const i=k.group(g,59,-102.8,0);k.put(i,k.plate(ccw([[-4.8,-1.6],[-1.8,9],[0,12.6],[2.4,13.9],[4.8,12.3],[5.6,8],[7,-7.4],[5,-8.6],[1,-6],[-3.4,-4]]),11.6,m(B),.8),0,0,-5.8);k.part('half',i,{at:[5,3,0],n:[1,.2,0],zoom:7});U.hf=i}
 /* ---- base: turns with the pan ---- */
 {const b=lathe([[0,-124.4],[45,-124.4],[60,-125.6],[69.6,-130.8],[70,-131.6],[74,-156],[0,-156]],m(A),90);head.add(b);k.part('base',b,{at:[-55,-145,45],zoom:13});
  const g=k.group(head,0,-146,66);k.put(g,k.rbox(40,20,18,1.6,m(A),.8),0,0,0);k.put(g,k.rbox(38,18,.4,1,m(R),.1),0,0,17.9);k.put(g,k.rbox(37.4,17.4,.4,1,m(A),.1),0,0,18);for(const x of [-12,12]){k.put(g,k.cyl(5,.4,m(G)),x,0,18.3);k.put(g,k.cyl(2.7,.4,m('#040505')),x,0,18.6)}k.put(g,k.cyl(5,5.6,m(B)),0,0,18.2);k.put(g,k.cyl(1.6,.3,m('#040505')),0,0,23.8);k.part('vfflange',g,{at:[0,0,20],zoom:7,az:-.4})}
 {const g=k.group(head,0,0,0);g.rotation.y=0;const p=k.plate(ccw([[34.4,-130.4],[49.8,-130.4],[49.8,-156],[29.2,-156]]),26,m(A),.8);k.put(g,p,0,0,37);const f=k.face(g,'top',42,-130.3,55);f.add(k.ring(7,5.6,.8,m(R)));const l=k.cyl(5.6,.7,k.mat('#a6cf3f',{roughness:.15,emissive:'#3c5a08'}));f.add(l);k.put(f,k.ring(3,2.6,.12,m('#0c0d0e')),0,0,.7);k.put(f,k.cyl(1.8,.12,m('#eefad2',.1)),.3,.2,.72);U.l=l;k.part('bubble',f,{at:[0,0,2],zoom:6})}
 {const g=k.group(head,0,0,0);g.rotation.y=PI;const w=k.mesh(new T.CylinderGeometry(72.4,74.6,12,30,1,true,-.24,.48),m(B));w.material=w.material.clone();w.material.side=T.DoubleSide;k.put(g,w,0,-150,0);const w2=k.mesh(new T.CylinderGeometry(70.8,72.4,10,30,1,true,-.24,.48),m(R));k.put(g,w2,0,-139,0);k.part('battery',g,{n:[0,0,1],at:[0,-148,74],zoom:8})}
 /* pan drag ring */
 const pd=k.group(head,0,-163.4,0);{pd.add(lathe([[0,6.4],[74,6.4],[74,-6.4],[75,-6.6],[75,-11.6],[0,-11.6]],m(R),90));for(let i=0;i<30;i++){const g=k.group(pd,0,0,0);g.rotation.y=i*r12;const f=k.group(g,73.4,0,0);f.rotation.y=PI/2;k.put(f,k.rbox(8.6,12.2,1.3,1.4,m(B),.4),0,0,0);for(let j=0;j<7;j++)k.put(f,k.box(.55,12.8,1.4,m(G)),5+j*.92,0,.9)}
  for(const e of [0,PI])for(let n=0;n<10;n++){const g=k.group(pd,0,0,0);g.rotation.y=-n*r12+e;const f=k.group(g,75.05,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:4.4}),0,-9.2,.05)}k.part('pandrag',pd,{at:[50,-3,56],zoom:9})}
 /* pan brake at the front */
 {const g=k.group(head,-50,-117.4,0),D=m(B);k.put(g,(o=>(o.rotation.x=-PI/2,o))(k.cyl(5,12,m(R))),4,-12,0);const i=k.group(g,0,0,0);const a=k.plate(sm([[-24,-6],[-24,6],[-12,8.4],[1,8],[2,0],[1,-8],[-12,-8.4]],60),16.4,D,2);a.rotation.x=-PI/2;k.put(i,a,0,-8,0);const c=k.plate(sm([[-2,-7.4],[-2,7.4],[9,8.6],[16,4],[17,0],[16,-4],[9,-8.6]],50),13,D,2);c.rotation.x=-PI/2;k.put(i,c,0,-8.8,0);for(let j=0;j<13;j++)for(const s of [1,-1])k.put(i,k.box(.7,12,1,m(G)),-22+j*1.7,.2,s*(6.5+Math.min(1.6,j*.2)));k.part('panbrake',i,{at:[-12,8,8],n:[0,0,1],zoom:8});U.pb=i}
 /* ---- ball and clamping screw ---- */
 {const g=k.group(root,0,0,0),q=[[0,-176],[75,-176],[75,-181]];for(let i=1;i<=16;i++){const y=-181-39*i/16;q.push([62+13*Math.sqrt(Math.max(0,1-Math.pow((-181-y)/39,1.62)))*1,y])}q[q.length-1][0]=62.2;q.push([35,-220],[7.6,-230],[0,-230]);
  for(let i=3;i<=18;i++){const y=q[i][1];q[i][0]=75-12.8*Math.pow((-181-y)/39,1.75)}
  g.add(lathe(q,m(A),90));for(let i=0;i<4;i++){const v=k.group(g,0,0,0);v.rotation.y=i*PI/2+PI/4;const pts=[];for(let j=0;j<=12;j++){const y=-179.6-40*j/12;pts.push([(y>-181?75:75-12.8*Math.pow((-181-y)/39,1.75))+.15,y])}const w=lathe(pts,m('#0a0b0c',.9),24,PI/2-.42,.84);v.add(w)}k.part('ball',g,{at:[0,-195,73],zoom:12});
  const n=k.cyl(7.6,4.6,m('#8f9698',.35),{seg:6});n.rotation.x=-PI/2;const s=k.group(root,0,0,0);k.put(s,n,0,-235,0);s.add(lathe([[4.6,-234],[4.6,-246],[5,-246],[5,-251],[0,-251]],m('#a4abad',.3)));
  const c=k.group(root,0,0,0);c.add(lathe([[0,-250.2],[40,-250.2],[38.8,-265],[36.6,-267],[13,-267.2],[13,-279],[15,-283.4],[20.6,-287.4],[0,-287.4]],m(B)));const L=[];for(let i=0;i<4;i++){const a=i*PI/2,cs=Math.cos(a),sn=Math.sin(a);for(const [x,y] of [[13,-13],[18,-7.4],[35.4,-5.4],[37.4,-3.6],[37.4,3.6],[35.4,5.4],[18,7.4]])L.push([x*cs-y*sn,x*sn+y*cs])}const w=k.plate(L,15.5,m(B),2.4);w.rotation.x=-PI/2;k.put(c,w,0,-302.6,0);c.add(lathe([[0,-302],[27,-302],[21,-305],[12,-307.4],[0,-307.4]],m(B)));k.part('clampscrew',c,{at:[0,-268,30],zoom:12})}
 k.screens.push(s=>{const x=(s&&s.x)||{};up.rotation.z=(x.ang||0)*PI/180;head.rotation.y=-(x.pan||0)*PI/180;U.tb.rotation.z=x.tb===0?.9:0;U.pb.rotation.y=x.pb===0?.6:0;td.rotation.z=(x.td||0)*r12;pd.rotation.y=-PI/4+(x.pd||0)*r12;U.kn.rotation.z=((x.bal||1)-1)*-PI*2/9;U.l.material.emissiveIntensity=x.lit?3:.5;U.cl.position.x=-38+(x.cl||0)*5;pl.position.x=(x.sl||0)*25;U.tg.rotation.y=(x.tg||0)*.5;U.sf.rotation.z=x.sf?PI/2:0;U.sf.position.z=0});k.screens.at(-1)({});
};
