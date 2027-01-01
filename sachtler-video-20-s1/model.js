/* Sachtler Video 20 S1 fluid head. Sizes in mm, scaled by 1/14. x = rear, y = up, z = left-hand side; y 0 = top of the platform, x and z 0 = pan axis.
   Both drawings in the manual (PDF p. 7 and 8) are parallel projections. Scaled with the printed 0 to 12 cm scale on the platform (120 mm sliding range, p. 15);
   the ball then comes out at 98 mm for the 100 mm in the specification. */
window.V20_BUILD=k=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,RED='#b3141d',PI=Math.PI;
 const root=k.group(null,0,8,0);root.scale.setScalar(1/14);
 const AY=-72,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0);
 /* ---- platform: slides on the block below it. At 0 on its scale it is fully forward ---- */
 const pl=k.group(V,0,0,0),top=k.face(pl,'top',0,0,0);
 const outline=(x0,x1,w,r)=>[...arc(x1-r,w-r,r,0,PI/2,8),...arc(x0+r,w-r,r,PI/2,PI,8),...arc(x0+r,-w+r,r,PI,PI*1.5,8),...arc(x1-r,-w+r,r,PI*1.5,PI*2,8)];
 {const b=k.group(top,0,0,0);b.add(k.put(b,k.plate(outline(-129,89,49,10),13,m(A),3.2),0,0,-17));k.put(b,k.box(217,65,4,m(B)),-20.4,0,-2);
  for(const s of [1,-1]){k.put(b,k.rbox(212,9.4,4,1.5,m(A),1),-20,s*38.4,-3.9);k.put(b,k.box(212,.9,.3,m(R)),-20,s*33.2,.05);k.put(b,k.box(2.4,3,5,m(R)),89.2,s*33.6,-6)}
  k.part('platform',b,{n:[0,0,1],at:[-75,0,1],zoom:12})}
 /* recesses round the camera plate */
 k.put(top,k.box(76.5,65,.3,m(R)),11.4,0,.06);
 const cp=k.group(top,0,0,0);{k.put(cp,k.rbox(74.6,62.4,2,2,m('#202326',.7),.3),11.4,0,-1.3);for(const s of [1,-1]){k.put(cp,k.rbox(62,9.2,.9,4.5,m('#101112',.95),.3),11,s*25,.6)}
  for(const [x,l] of [[-5.5,14],[25.5,17]])k.put(cp,k.rbox(l,7.6,.3,3.7,m(R),.05),x,0,.62);k.put(cp,k.ring(4.8,3.7,.4,m(S,.4)),10,0,.6);k.put(cp,k.cyl(3.7,.2,m(R)),10,0,.62);k.part('plate',cp,{n:[0,0,1],at:[11,18,1],zoom:9})}
 {const g=k.group(cp,0,0,.7);k.put(g,k.cyl(3.2,6,m('#aab0b2',.3),{top:2.8}),-9,0,0);k.put(g,k.cyl(4.8,7,m('#aab0b2',.3),{top:4.3}),29.5,0,0);k.part('screws',g,{n:[0,0,1],at:[29.5,0,7],zoom:6})}
 /* parked screws: pin, 1/4", 3/8" */
 {const g=k.group(top,-116,0,0);[17.6,0,-17.6].forEach((y,i)=>{k.put(g,k.cyl(8,.35,m(R)),0,y,.05);k.put(g,k.cyl(6.4,.5,m('#5c6265',.4)),0,y,.2);const s=k.box(12.6,1.6,.3,m(R));k.put(g,s,0,y,.72)});for(const y of [8.8,-8.8])k.put(g,k.box(7,6,.35,m(R)),0,y,.05);k.part('spare',g,{n:[0,0,1],at:[0,0,1],zoom:7});
  const f=k.face(pl,'front',-129,-10.6,0);['PIN','1/4"','3/8"'].forEach((t,i)=>k.put(f,k.text(t,{h:4}),(i-1)*17.6*(i==1?1:1),0,.15))}
 /* scale: 0 to 12, and the mark on the block */
 for(const s of [1,-1]){const f=k.face(pl,s>0?'left':'right',0,-13.2,s*49.05),u=s>0?1:-1;for(let i=0;i<=24;i++){const x=(12.15-i*5)*u;k.put(f,k.box(i%2?.45:.8,i%2?1.7:2.4,.12,m(W)),x,-2.3,.05);if(!(i%2))k.put(f,k.text(i/2,{h:4}),x,1.8,.08)}k.part('scale',f,{at:[-48*u,0,1],zoom:11})}
 /* ---- block, covers and mounts: they tilt ---- */
 {const b=k.group(V,0,0,0);k.put(b,k.box(100,6,97.6,m(A)),20,-20.2,0);k.put(b,k.box(92,4,70,m(B)),20,-25,0);
  for(const s of [1,-1]){const f=k.face(V,s>0?'left':'right',12.15,-20,s*49);k.put(f,k.box(.8,5.6,.15,m(W)),0,0,0);
   const c=k.group(V,0,0,s*37);c.rotation.y=s>0?0:PI;const u=s;
   let p=[...arc(0,AY,45.6,-PI*1.04,PI*.13,48),[62,-46],[66,-24],[-31,-24],[-40.5,-50]].map(([x,y])=>[x*u,y]);if(s<0)p.reverse();
   c.add(k.plate(p,9,m(A),2));
   let q=[...arc(0,AY,41,-PI,PI*.98,70)].map(([x,y])=>[x*u,y]);if(s<0)q.reverse();k.put(c,k.plate(q,8,m(A),4),0,0,8.5);
   /* round badge */
   const d=k.group(c,0,AY,16.2);d.add(k.cyl(25,1.8,m(R)));d.add(k.ring(24,22.9,2.3,m(W,.4)));k.put(d,k.cyl(22.8,.3,m('#0b0c0d',.25)),0,0,1.8);k.put(d,k.text(window.V20_NAME||'VIDEO 20 S1',{h:5}),0,0,2.2);for(const y of [6,-6])k.put(d,k.box(40,.7,.12,m(W)),0,y,2.1);
   if(s>0)k.part('badge',d,{zoom:8});
   /* mount for the pan bar */
   const h=k.group(c,51.4*u,-36.5,0);h.add(k.cyl(21.4,21,m(A)));k.put(h,k.rbox(20,17,14,3,m(A),1.5),-9*u,11,0);const r=Q.rosette(19.6,0);r.add(k.ring(8,3.4,4.6,m(B)));r.add(k.cyl(3.6,1.8,m(R)));k.put(h,r,0,0,20.6);for(const [a,o] of [[-1,-1],[1,1]])k.put(r,k.cyl(3.7,3.4,m(G)),a*10*u,o*-10*(-1),0);for(const [a,o] of [[-1,-1],[1,1]])k.put(r,k.cyl(1.6,.3,m(R),{seg:6}),a*10*u,o*10,3.35);k.part('mount',r,{zoom:7,az:s>0?.3:-.3})}
  k.part('head',b,{at:[60,-20,49],n:[0,0,1],zoom:12})}
 /* red lever for the camera plate, under the rear edge, with its safety button */
 {const g=k.group(pl,80,-18,0),l=k.group(g,0,0,0);const hb=k.cyl(15,5.5,m(RED,.5));hb.rotation.x=PI/2;k.put(l,hb,-4,0,6);const a=k.rbox(12,34,5.5,4,m(RED,.5),1);a.rotation.x=PI/2;k.put(l,a,2,0,20);
  const t=k.group(l,6,-5.5,33);t.add(k.rbox(8,18,1,2,m(RED,.5),.2));for(let i=0;i<13;i++){const c=k.box(1.6,10,.8,m('#8b1017',.6));k.put(t,k.box(10,10.4,.7,m(i%2?RED:'#8b1017',.55)),0,0,-9+i*1.4)}k.part('tglever',l,{n:[1,0,0],at:[12,-4,32],zoom:7});
  const bt=k.group(l,4,-11,33),c=k.cyl(8,2.6,m(RED,.5),{top:7.2});c.rotation.x=PI/2;bt.add(c);const st=k.cyl(3,5,m(R));st.rotation.x=PI/2;k.put(bt,st,0,4,0);k.part('safety',bt,{n:[0,-1,0],at:[0,-3,0],zoom:6,el:-.2});root.userData.tg=l;root.userData.sb=bt}
 /* clamp lever of the balance plate, right-hand side at the front */
 {const g=k.group(V,-42,-24,-34),i=k.group(g,0,0,0),a=k.box(16,6,18,m(RED,.5));k.put(i,a,-4,0,-6);const t=k.group(i,-11,-4,-17);t.rotation.z=-.22;t.rotation.y=.12;for(let j=0;j<12;j++)k.put(t,k.box(16-j*.45,1.05,5.4,m(j%2?RED:'#8b1017',.55)),0,6-j*1.45,0);k.put(t,k.rbox(15.4,19,4.4,2.5,m(RED,.5),1),0,-2,-2);k.part('clamp',i,{n:[0,0,-1],at:[-11,-5,-20],zoom:7});root.userData.cl=i}
 /* tilt brake on the left cover */
 const brake=(l,w,t)=>{const g=new T.Group,i=new T.Group,p=[...arc(0,0,8.6,-.1,PI+.1,20),[-5,-l+3],[-3,-l],[3,-l],[5,-l+3]];g.add(k.cyl(9.4,3,m(R)));i.add(k.put(i,k.plate(p,w,m(B),1.6),0,0,2.6));k.put(i,k.cyl(4.6,.7,m(S,.4)),0,0,w+2.4);k.put(i,k.cyl(2.2,.2,m(R),{seg:6}),0,0,w+3.1);
  /* dotted grip on the side */
  const f=k.group(i,6.3,-l*.6,w/2+2.6);f.rotation.y=PI/2;f.rotation.order='YXZ';f.add(k.rbox(w-4,l*.62,.8,1.6,m(G),.2));for(let a=0;a<3;a++)for(let b=0;b<8;b++)k.put(f,k.cyl(.75,.3,m(R),{seg:10}),(a-1)*(w/5),(b-3.5)*l*.07,.8);g.add(i);g.userData.i=i;return g};
 const tb=brake(39,16);k.put(V,tb,-33,-54,52);k.part('tiltbrake',tb,{at:[0,-16,18],zoom:7});
 /* pan bar on the right: the drawings leave it out */
 {const g=k.group(V,51.4,-36.5,-60);g.rotation.y=0;const c=k.group(g,0,0,0);c.rotation.y=PI;c.add(k.cyl(20.5,8,m(A)));k.put(c,k.cyl(15,12,m(A),{top:12}),0,0,8);const w=k.group(c,0,0,20);w.add(k.cyl(9,8,m(B)));k.put(w,k.plate(sm([[-8,4],[0,9],[8,4],[6.5,-20],[4,-34],[0,-37],[-4,-34],[-6.5,-20]]),8,m(B),2),0,0,6);k.part('barclamp',w,{zoom:7});
  const b=k.group(g,0,0,0);b.add(k.cable([[4,0,-14],[34,2,-14],[60,-2,-14],[86,-16,-14],[112,-36,-14],[230,-128,-14]],11,m('#101213',.7)));const d=new T.Vector3(118,-92,0).normalize(),n=(r,l,o,mt)=>{const h=k.cyl(r,l,mt);h.position.set(230,-128,-14).addScaledVector(d,o);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(h);return h};n(13,18,-10,m(B));const inn=[n(9,190,-60,m('#4a4f52',.5)),n(15,115,44,m('#232628',.95))];root.userData.inn=inn.map(h=>[h,h.position.clone(),d]);k.part('bar',b,{n:[0,0,-1],at:[150,-65,-24],zoom:18})}
 /* ---- middle: does not tilt ---- */
 const md=k.group(head,0,0,0);
 {const f=k.group(md,0,0,-32);const p=[...arc(0,AY,46.5,PI*.0,PI,48),[-46.5,-112],[46,-112]];f.add(k.plate(p,50,m(A),1.5))}
 /* tilt drag ring, z 19 to 37 */
 const tick=(ring,r,n,w,a0,st,h)=>{};
 const td=k.group(md,0,AY,18);{td.add(k.cyl(46.4,5,m(B)));k.put(td,k.cyl(43.6,15,m(R)),0,0,4.6);for(let i=0;i<50;i++){const a=i/50*PI*2,q=((a*180/PI/15)%1+1)%1;}
  for(let i=0;i<24;i++){const a=i*15*PI/180;const p=k.group(td,0,0,12);p.rotation.z=a;k.put(p,k.rbox(2.2,6.6,12,1,m(B),.3),44,0,-6);for(let j=0;j<4;j++)k.put(p,k.box(2.6,.8,12,m(G)),44.1,4+j*1.25-.0,0)}
  for(const e of [0,PI])for(let n=0;n<8;n++){const a=e-n*15*PI/180,c=Math.cos(a),s=Math.sin(a),o=k.group(td,c*45.4,s*45.4,0);o.rotation.order='ZYX';o.rotation.z=a;const f=k.group(o,0,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:5}),-12,0,0);k.put(f,k.plate([[-1.6,1.9],[-1.6,-1.9],[1.5,0]],.3,m(W),0),-2.6,0,1)}
  k.part('tiltdrag',td,{n:[1,0,0],at:[45,-6,10],zoom:7,az:.5})}
 for(const s of [1,-1]){const f=k.face(md,s>0?'rear':'front',s*46.7,AY,14.6);k.put(f,k.cyl(1.2,.2,m(W)),0,0,0)}
 /* counterbalance knob, 1 to 16 */
 {const f=k.face(md,'rear',46.5,-102.6,-7),kn=k.group(f,0,0,.4);kn.add(k.cyl(27.7,6,m(B)));kn.add(k.ring(25.4,24.6,6.2,m(R)));for(let n=1;n<=16;n++){const a=PI/2-(n-1)*PI/8,t=k.text(n,{h:4.2});t.rotation.z=a-PI/2;k.put(kn,t,Math.cos(a)*23.2,Math.sin(a)*23.2,6.15)}
  const p=sm([[-9,0],[-10.5,9],[-16,18],[-14,20.6],[-7,23.8],[0,24.8],[7,23.8],[14,20.6],[16,18],[10.5,9],[9,0],[10.5,-9],[16,-18],[14,-20.6],[7,-23.8],[0,-24.8],[-7,-23.8],[-14,-20.6],[-16,-18],[-10.5,-9]],90);k.put(kn,k.cyl(20.2,3,m(B),{top:17}),0,0,6);k.put(kn,k.plate(p.map(([x,y])=>[x*.84,y*.84]),15,m(B),4),0,0,7);for(const y of [14,-14])k.put(kn,k.cyl(2.5,.4,m('#050606')),0,y,21.8);
  k.part('balance',kn,{at:[0,0,20],zoom:8});k.put(f,k.cyl(1.2,.2,m(W)),0,31.4,.1)}
 /* boost button on the front */
 {const f=k.face(md,'front',-46.6,-75,-8);f.add(k.rbox(35,42,1,15,m(A),.4));k.put(f,k.text('LO',{h:4.4}),0,-15.8*1,1.1);const h=k.group(f,-13.2,-3,1.1);const t=k.text('HI',{h:4.4});h.add(t);k.put(f,k.text('PAYLOAD',{h:3}),0,16.6,1.1);
  const kn=k.group(f,1,0,1);kn.add(k.cyl(11.4,13,m(B),{top:9.6}));k.put(kn,k.cyl(8.6,1,m('#121415')),0,0,12.8);const w=k.box(13,1.4,.4,m(S));k.put(kn,w,0,0,13.7);w.rotation.z=PI/2;const d=k.cyl(1.3,.4,m(W));d.rotation.x=PI/2-.13;k.put(kn,d,0,-10.7,5);k.part('boost',kn,{at:[0,0,13],zoom:6});root.userData.bo=kn}
 /* ---- base with pan drag ring ---- */
 {const p=(o)=>{const r=55+o,e=57+o,w=46+o,c=9;return [...arc(0,0,r,PI*.5+.55,PI*1.5-.55,40),[-8,-r],[14,-r+.6],...arc(e-c,-w+c,c,-PI/2+.2,0,8),[e,-39],[47.5,-37],[47.5,22],[e,24],...arc(e-c,w-c,c,0,PI/2-.2,8),[14,r-.6],[-8,r]]};
  const b=k.group(head,0,0,0);const g=k.plate(p(0),19,m(A),2);g.rotation.x=-PI/2;k.put(b,g,0,-133,0);const pf=k.plate(p(-7),4,m(A),1.6);k.part('base',b,{at:[-20,-124,50],zoom:12});
  /* screws in the side of the base */
  for(const s of [1,-1])for(const a of [2.02,2.42]){const o=k.group(head,Math.cos(a)*55.2,-122.5,s*Math.sin(a)*55.2);o.rotation.y=Math.atan2(Math.cos(a),s*Math.sin(a));o.add(k.cyl(1.7,.4,m(R)));k.put(o,k.cyl(.9,.5,m(S),{seg:6}),0,0,.05)}}
 {const f=k.face(head,'top',48.4,-113.6,36.5);f.add(k.ring(8,6.4,.9,m(R)));const l=k.cyl(6.4,.7,k.mat('#a6cf3f',{roughness:.15,emissive:'#3c5a08'}));f.add(l);k.put(f,k.ring(3.4,2.9,.12,m('#0c0d0e')),0,0,.7);k.put(f,k.cyl(2,.12,m('#eefad2',.1)),.3,.2,.72);root.userData.l=l;k.part('bubble',f,{at:[0,0,1],zoom:5})}
 {const a=Math.atan2(-.67,-.74),g=k.group(head,0,-124.2,0);g.rotation.y=a;const w=k.mesh(new T.CylinderGeometry(55.7,55.7,8.6,30,1,true,-.36,.75),m(B));w.material=w.material.clone();w.material.side=T.DoubleSide;g.add(w);const v=k.mesh(new T.CylinderGeometry(56,56,6.4,30,1,true,-.31,.65),m(G,.5));v.material=v.material.clone();v.material.side=T.DoubleSide;g.add(v);k.part('battery',g,{n:[0,0,1],at:[0,0,56],zoom:7})}
 const pd=k.group(head,0,-145.4,0);{pd.add(lathe([[0,13.2],[54.4,13.2],[54.4,2],[56,1.4],[56,-3.2],[54.6,-5],[0,-5]],m(R)));
  for(let i=0;i<24;i++){const g=k.group(pd,0,7.6,0);g.rotation.y=i*15*PI/180;const f=k.group(g,54.4,0,0);f.rotation.y=PI/2;f.add(k.rbox(8,11,1.7,2,m(B),.4));for(let j=0;j<4;j++)k.put(f,k.box(.85,11,1.9,m(G)),5+j*1.25,0,.9)}
  const v0=Math.atan2(-.7171,.6969);for(const e of [0,PI])for(let n=0;n<8;n++){const g=k.group(pd,0,0,0);g.rotation.y=(16-(5-n)*15)*0+e;const q=k.group(g,0,0,0);q.rotation.y=-(n)*15*PI/180;const f=k.group(q,56.1,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:5}),0,6,.1);k.put(f,k.plate([[-1.9,1.5],[0,-1.9],[1.9,1.5]],.3,m(W),0),0,-1.2,.02)}
  k.part('pandrag',pd,{at:[38,4,41],zoom:8})}
 {const d=k.group(head,0,-152,0);for(const e of [0,PI]){const g=k.group(d,0,0,0);g.rotation.y=PI/4*.0-.98+e;const f=k.group(g,55.3,0,0);f.rotation.y=PI/2;f.add(k.cyl(1.2,.3,m(W)))}head.add(lathe([[0,-150.6],[55.2,-150.6],[55.2,-154.6],[52,-156.5],[0,-156.5]],m(A)))}
 /* pan brake, at the front */
 {const g=k.group(head,-47,-117,-1);g.rotation.x=-PI/2;g.add(k.cyl(9,3.4,m(R)));const i=k.group(g,0,0,3);const p=[...arc(0,0,8.8,0,PI,18),[-7.4,-20],[-5,-33],[-3,-34.5],[4,-34.5],[6,-33],[8.4,-18]];i.add(k.plate(p,17,m(B),2));k.put(i,k.cyl(4.6,.6,m(S,.4)),0,0,17);k.put(i,k.cyl(2.2,.2,m(R),{seg:6}),0,0,17.6);
  for(let a=0;a<6;a++)for(let b=0;b<4;b++){const d=k.cyl(.8,.4,m('#070808'),{seg:10});d.rotation.y=-PI/2;k.put(i,d,-7.75+a*.33+.25,-12-a*3.3,4+b*3.2)}k.part('panbrake',i,{n:[0,0,1],at:[0,-16,17],zoom:7});root.userData.pbk=i}
 /* ---- ball and tie down ---- */
 {const g=k.group(root,0,0,0),q=[];for(let i=0;i<=14;i++){const y=-156-36.2*i/14;q.push([Math.sqrt(2500-(y+156)**2),y])}g.add(lathe([...q,[0,-192.2]],m(A)));k.part('ball',g,{at:[0,-172,46],zoom:10});
  const c=k.group(root,0,0,0);c.add(lathe([[4.5,-190],[4.5,-197],[5,-197],[5,-216],[0,-216]],m('#a4abad',.3)));c.add(lathe([[0,-219],[10,-219],[10.4,-216.2],[29.8,-216.2],[29.8,-223],[17,-226.6],[16,-228],[13,-228.5],[13,-262],[0,-262]],m(B)));
  const L=[];for(let i=0;i<4;i++){const a=i*PI/2+PI/4*0,cs=Math.cos(a),sn=Math.sin(a);for(const [x,y] of [[14,-14],[20,-9],[36,-6.4],[37.6,-5],[37.6,5],[36,6.4],[20,9]])L.push([x*cs-y*sn,x*sn+y*cs])}const n=k.plate(L,13,m(B),2.4);n.rotation.x=-PI/2;k.put(c,n,0,-263.5,0);c.rotation.y=-.8;k.part('tiedown',c,{at:[0,-245,14],zoom:11})}
 const r14=15*PI/180;
 k.screens.push(s=>{const x=(s&&s.x)||{};up.rotation.z=(x.ang||0)*PI/180;head.rotation.y=-(x.pan||0)*PI/180;tb.userData.i.rotation.z=x.tb===0?-.35:.29;root.userData.pbk.rotation.z=x.pb===0?.6:0;td.rotation.z=(x.td||0)*r14+.07;pd.rotation.y=-.98+(x.pd||0)*r14;k.parts.balance[0].obj.rotation.z=((x.bal||1)-1)*PI/8;root.userData.bo.rotation.z=x.hi?-PI/2:0;root.userData.l.material.emissiveIntensity=x.lit?3:.5;root.userData.cl.rotation.y=(x.cl||0)*.6;pl.position.x=30+(x.sl||0)*25;root.userData.tg.rotation.y=(x.tg||0)*.7;root.userData.sb.position.y=-11-(x.tg||0)*2});k.screens.at(-1)({});
};
