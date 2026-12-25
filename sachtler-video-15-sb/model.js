/* Sachtler Video 15 SB, 18 SB and 20 SB fluid heads. Sizes in mm, scaled by 1/14. x = rear, y = up, z = left-hand side; y 0 = top of the platform, x and z 0 = pan axis.
   Side views measured in the two manuals (15 SB: PDF p. 8, 3.943 px per mm at 200 dpi; 18 SB: PDF p. 5, 1.419 px per mm at 100 dpi), scaled with the printed centimetre scales on the balance plate.
   Checks: the ball of the 18 SB and the plate match the Video 20 S1 of ../sachtler-video-20-s1 within 1 mm. Widths come from that head and the cover photos. Built from that guide's model. */
window.VSB_BUILD=(k,id)=>{
 const F5=id=='v15',O=F5?{x0:-96.4,x1:78,w:46,sc:7,zero:-8.6,ay:-65,cr:38,by:-107,bx:41.5,ky:-103,kn:12,bb:[36.5,36],r0:50.5}:{x0:-129,x1:89,w:49,sc:12,zero:12.15,ay:-72,cr:45.6,by:-114,bx:45.4,ky:-111,kn:id=='v20'?12:10,bb:[45,22],r0:55};
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,RED='#b3141d',PI=Math.PI;
 const root=k.group(null,0,8,0);root.scale.setScalar(1/14);
 const AY=O.ay,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0);
 /* ---- platform: slides on the block below it. At 0 on its scale it is fully forward ---- */
 const pl=k.group(V,0,0,0),top=k.face(pl,'top',0,0,0);
 const outline=(x0,x1,w,r)=>[...arc(x1-r,w-r,r,0,PI/2,8),...arc(x0+r,w-r,r,PI/2,PI,8),...arc(x0+r,-w+r,r,PI,PI*1.5,8),...arc(x1-r,-w+r,r,PI*1.5,PI*2,8)];
 {const b=k.group(top,0,0,0);b.add(k.put(b,k.plate(outline(O.x0,O.x1,O.w,8),13,m(A),3.2),0,0,-17));k.put(b,k.box(O.x1-O.x0-1,O.w*2-33,4,m(B)),(O.x0+O.x1)/2-.4,0,-2);
  for(const s of [1,-1]){k.put(b,k.rbox(O.x1-O.x0-6,9.4,4,1.5,m(A),1),(O.x0+O.x1)/2,s*(O.w-10.6),-3.9);k.put(b,k.box(O.x1-O.x0-6,.9,.3,m(R)),(O.x0+O.x1)/2,s*33.2,.05);k.put(b,k.box(2.4,3,5,m(R)),O.x1+.2,s*33.6,-6)}
  k.part('platform',b,{n:[0,0,1],at:[F5?-60:-75,F5?28:0,1],zoom:12})}
 /* recesses round the camera plate */
 k.put(top,k.box(76.5,65,.3,m(R)),11.4,0,.06);
 const cp=k.group(top,0,0,0);{k.put(cp,k.rbox(74.6,62.4,2,2,m('#202326',.7),.3),11.4,0,-1.3);for(const s of [1,-1]){k.put(cp,k.rbox(62,9.2,.9,4.5,m('#101112',.95),.3),11,s*25,.6)}
  for(const [x,l] of [[-5.5,14],[25.5,17]])k.put(cp,k.rbox(l,7.6,.3,3.7,m(R),.05),x,0,.62);k.put(cp,k.ring(4.8,3.7,.4,m(S,.4)),10,0,.6);k.put(cp,k.cyl(3.7,.2,m(R)),10,0,.62);k.part('plate',cp,{n:[0,0,1],at:[11,18,1],zoom:9})}
 {const g=k.group(cp,0,0,.7);k.put(g,k.cyl(3.2,6,m('#aab0b2',.3),{top:2.8}),-9,0,0);k.put(g,k.cyl(4.8,7,m('#aab0b2',.3),{top:4.3}),29.5,0,0);k.part('screws',g,{n:[0,0,1],at:[29.5,0,7],zoom:6})}
 /* parked screws: only the manual of the 15 SB shows them. A slot across the front, three heads */
 if(F5){const g=k.group(top,-77,0,0);k.put(g,k.box(15,58,.35,m(R)),0,0,.05);[19,0,-19].forEach(y=>{k.put(g,k.cyl(7.6,.6,m('#5c6265',.4)),0,y,.2);k.put(g,k.box(12.6,1.6,.3,m(R)),0,y,.9)});k.part('spare',g,{n:[0,0,1],at:[0,0,1],zoom:7})}
 /* scale: 0 to 12, and the mark on the block */
 for(const s of [1,-1]){const f=k.face(pl,s>0?'left':'right',0,-13.2,s*(O.w+.05)),u=s>0?1:-1;for(let i=0;i<=O.sc*2;i++){const x=(O.zero-i*5)*u;k.put(f,k.box(i%2?.45:.8,i%2?1.7:2.4,.12,m(W)),x,-2.3,.05);if(!(i%2))k.put(f,k.text(i/2,{h:4}),x,1.8,.08)}k.part('scale',f,{at:[-48*u,0,1],zoom:11})}
 /* ---- block, covers and mounts: they tilt ---- */
 {const b=k.group(V,0,0,0);k.put(b,k.box(F5?78:100,6,O.w*2-3,m(A)),F5?13:20,-20.2,0);k.put(b,k.box(F5?74:92,4,68,m(B)),F5?13:20,-25,0);
  for(const s of [1,-1]){const f=k.face(V,s>0?'left':'right',O.zero,-20.4,s*(O.w-1.4));k.put(f,k.box(.8,5,.15,m(W)),0,0,0);
   const c=k.group(V,0,0,s*(O.w-12));c.rotation.y=s>0?0:PI;const u=s;
   let p=[...[],...(F5?[...arc(0,AY,O.cr,-PI*1.04,PI*.06,48),[50,-58],[52,-50],[52,-23],[-26,-23],[-33,-44]]:[...arc(0,AY,45.6,-PI*1.04,PI*.06,48),[48,-60],[62,-46],[66,-24],[-31,-24],[-40.5,-50]])].map(([x,y])=>[x*u,y]);if(s<0)p.reverse();
   c.add(k.plate(p,9,m(A),2));
   let q=[...arc(0,AY,O.cr-4.6,-PI,PI*.98,70)].map(([x,y])=>[x*u,y]);if(s<0)q.reverse();k.put(c,k.plate(q,8,m(A),4),0,0,8.5);
   /* round badge */
   const d=k.group(c,0,AY,16.2);d.add(k.cyl(25,1.8,m(R)));d.add(k.ring(24,22.9,2.3,m(W,.4)));k.put(d,k.cyl(22.8,.3,m('#0b0c0d',.25)),0,0,1.8);k.put(d,k.text('VIDEO '+id.slice(1)+' SB',{h:5}),0,0,2.2);for(const y of [6,-6])k.put(d,k.box(40,.7,.12,m(W)),0,y,2.1);
   if(s>0)k.part('badge',d,{zoom:8});
   /* mount for the pan bar */
   const h=k.group(c,(F5?37:49.8)*u,F5?-40.8:-37.8,0);if(F5)h.scale.set(.75,.75,.88);h.add(k.cyl(21.4,21,m(A)));k.put(h,k.rbox(20,17,14,3,m(A),1.5),-9*u,11,0);const r=Q.rosette(19.6,0);r.add(k.ring(8,3.4,4.6,m(B)));r.add(k.cyl(3.6,1.8,m(R)));k.put(h,r,0,0,20.6);for(const [a,o] of [[-1,-1],[1,1]])k.put(r,k.cyl(3.7,3.4,m(G)),a*10*u,o*-10*(-1),0);for(const [a,o] of [[-1,-1],[1,1]])k.put(r,k.cyl(1.6,.3,m(R),{seg:6}),a*10*u,o*10,3.35);k.part('mount',r,{zoom:7,az:s>0?.3:-.3})}
  k.part('head',b,{at:[F5?45:60,-20,O.w],n:[0,0,1],zoom:12})}
 /* red lever for the camera plate, under the rear edge, with its safety button */
 {const g=k.group(pl,O.x1-9,-18,0),l=k.group(g,0,0,0);const hb=k.cyl(15,5.5,m(RED,.5));hb.rotation.x=PI/2;k.put(l,hb,-4,0,6);const a=k.rbox(12,34,5.5,4,m(RED,.5),1);a.rotation.x=PI/2;k.put(l,a,2,0,20);
  const t=k.group(l,6,-5.5,33);t.add(k.rbox(8,18,1,2,m(RED,.5),.2));for(let i=0;i<13;i++){const c=k.box(1.6,10,.8,m('#8b1017',.6));k.put(t,k.box(10,10.4,.7,m(i%2?RED:'#8b1017',.55)),0,0,-9+i*1.4)}k.part('tglever',l,{n:[1,0,0],at:[12,-4,32],zoom:7});
  const bt=k.group(l,4,-11,33),c=k.cyl(8,2.6,m(RED,.5),{top:7.2});c.rotation.x=PI/2;bt.add(c);const st=k.cyl(3,5,m(R));st.rotation.x=PI/2;k.put(bt,st,0,4,0);k.part('safety',bt,{n:[0,-1,0],at:[0,-3,0],zoom:6,el:-.2});root.userData.tg=l;root.userData.sb=bt}
 /* clamp lever of the balance plate, right-hand side at the front */
 if(!F5){const g=k.group(V,-42,-24,-34),i=k.group(g,0,0,0),a=k.box(16,6,18,m(RED,.5));k.put(i,a,-4,0,-6);const t=k.group(i,-11,-4,-17);t.rotation.z=-.22;t.rotation.y=.12;for(let j=0;j<12;j++)k.put(t,k.box(16-j*.45,1.05,5.4,m(j%2?RED:'#8b1017',.55)),0,6-j*1.45,0);k.put(t,k.rbox(15.4,19,4.4,2.5,m(RED,.5),1),0,-2,-2);k.part('clamp',i,{n:[0,0,-1],at:[-11,-5,-20],zoom:7});root.userData.cl=i}
 else{const g=k.group(V,-4,-21,-O.w+2),i=k.group(g,0,0,0);i.rotation.y=PI;i.add(k.cyl(5,9,m(S,.4)));k.put(i,k.cyl(7,8,m(RED,.5),{top:6}),0,0,7);for(const s of [1,-1])k.put(i,k.plate(sm([[2,-4],[2,4],[13,7],[17,3],[16,-4],[11,-6]].map(([x,y])=>[x*s,y]).sort((a,b)=>0),30),5,m(RED,.5),1.4),0,0,8.5);k.part('clamp',i,{at:[0,0,15],zoom:7});root.userData.cl=i;root.userData.wing=1}
 /* tilt brake on the left cover */
 const brake=(l,w,t)=>{const g=new T.Group,i=new T.Group,p=[...arc(0,0,8.6,-.1,PI+.1,20),[-5,-l+3],[-3,-l],[3,-l],[5,-l+3]];g.add(k.cyl(9.4,3,m(R)));i.add(k.put(i,k.plate(p,w,m(B),1.6),0,0,2.6));k.put(i,k.cyl(4.6,.7,m(S,.4)),0,0,w+2.4);k.put(i,k.cyl(2.2,.2,m(R),{seg:6}),0,0,w+3.1);
  /* dotted grip on the side */
  const f=k.group(i,6.3,-l*.6,w/2+2.6);f.rotation.y=PI/2;f.rotation.order='YXZ';f.add(k.rbox(w-4,l*.62,.8,1.6,m(G),.2));for(let a=0;a<3;a++)for(let b=0;b<8;b++)k.put(f,k.cyl(.75,.3,m(R),{seg:10}),(a-1)*(w/5),(b-3.5)*l*.07,.8);g.add(i);g.userData.i=i;return g};
 const tb=brake(F5?30:30.6,13);k.put(V,tb,F5?-18.8:-25.4,F5?-37.5:-49.8,O.w+(F5?1:3));if(F5)V.add((()=>{const c=k.cyl(9,6,m(S,.4));c.position.set(-18.8,-37.5,O.w-4);return c})());k.part('tiltbrake',tb,{at:[0,-16,18],zoom:7});
 /* pan bar on the right: the drawings leave it out */
 {const g=k.group(V,F5?37:49.8,F5?-40.8:-37.8,F5?-55:-60);g.rotation.y=0;const c=k.group(g,0,0,0);c.rotation.y=PI;c.add(k.cyl(20.5,8,m(A)));k.put(c,k.cyl(15,12,m(A),{top:12}),0,0,8);const w=k.group(c,0,0,20);w.add(k.cyl(9,8,m(B)));k.put(w,k.plate(sm([[-8,4],[0,9],[8,4],[6.5,-20],[4,-34],[0,-37],[-4,-34],[-6.5,-20]]),8,m(B),2),0,0,6);k.part('barclamp',w,{zoom:7});
  const b=k.group(g,0,0,0);b.add(k.cable([[4,0,-14],[34,2,-14],[60,-2,-14],[86,-16,-14],[112,-36,-14],[230,-128,-14]],11,m('#101213',.7)));const d=new T.Vector3(118,-92,0).normalize(),n=(r,l,o,mt)=>{const h=k.cyl(r,l,mt);h.position.set(230,-128,-14).addScaledVector(d,o);h.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(h);return h};n(13,18,-10,m(B));const inn=[n(9,190,-60,m('#4a4f52',.5)),n(15,115,44,m('#232628',.95))];root.userData.inn=inn.map(h=>[h,h.position.clone(),d]);k.part('bar',b,{n:[0,0,-1],at:[150,-65,-24],zoom:18})}
 /* ---- middle: does not tilt ---- */
 const md=k.group(head,0,0,0);
 {const f=k.group(md,0,0,-32);const p=[...arc(0,AY,O.cr+.9,0,PI,48),[-O.cr*.9,O.by+4],[-O.cr*.6,O.by-1],[O.cr*.9,O.by-1],[O.cr+.4,AY-24]];f.add(k.plate(p,50,m(A),1.5));if(F5){const q=k.group(md,Math.cos(.25)*(O.cr+1.1),AY+Math.sin(.25)*(O.cr+1.1),-8);q.rotation.order='ZYX';q.rotation.z=.25;const w=k.group(q,0,0,0);w.rotation.y=PI/2;k.put(w,k.text('SPEEDBALANCE',{h:4.6}),0,0,.2)}}
 /* tilt drag ring, z 19 to 37 */
 const tick=(ring,r,n,w,a0,st,h)=>{};
 const td=k.group(md,0,AY,18);if(F5)td.scale.set(.875,.875,1);{td.add(k.cyl(46.4,5,m(B)));k.put(td,k.cyl(43.6,15,m(R)),0,0,4.6);for(let i=0;i<50;i++){const a=i/50*PI*2,q=((a*180/PI/15)%1+1)%1;}
  for(let i=0;i<24;i++){const a=i*15*PI/180;const p=k.group(td,0,0,12);p.rotation.z=a;k.put(p,k.rbox(2.2,6.6,12,1,m(B),.3),44,0,-6);for(let j=0;j<4;j++)k.put(p,k.box(2.6,.8,12,m(G)),44.1,4+j*1.25-.0,0)}
  for(const e of [0,PI])for(let n=0;n<8;n++){const a=e-n*15*PI/180,c=Math.cos(a),s=Math.sin(a),o=k.group(td,c*45.4,s*45.4,0);o.rotation.order='ZYX';o.rotation.z=a;const f=k.group(o,0,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:5}),-12,0,0);k.put(f,k.plate([[-1.6,1.9],[-1.6,-1.9],[1.5,0]],.3,m(W),0),-2.6,0,1)}
  k.part('tiltdrag',td,{n:[1,0,0],at:[45,-6,10],zoom:7,az:.5})}
 for(const s of [1,-1]){const f=k.face(md,s>0?'rear':'front',s*(O.cr+1.1),AY,14.6);k.put(f,k.cyl(1.2,.2,m(W)),0,0,0)}
 /* counterbalance knob: a slanting disc with a bar grip, on a wedge of the body */
 {const w=k.group(md,0,0,-7),yy=O.ky,xx=O.bx,q=[[xx-32,yy+16],[xx-6,yy+15],[xx+13,yy-15],[xx+6,yy-22],[xx-32,yy-20]].reverse();k.put(w,k.plate(q,34,m(A),2),0,0,-17);
  const f=k.group(md,xx+3,yy,-7);f.rotation.order='ZYX';f.rotation.z=.735;const h=k.group(f,0,0,0);h.rotation.y=PI/2;h.rotation.order='YXZ';const kn=k.group(h,0,0,0);kn.add(k.cyl(17.4,4.6,m(B)));kn.add(k.ring(17.4,16.6,4.8,m(R)));const N=O.kn,sg=N==12?PI/6:PI/6;for(let n=1;n<=N;n++){const a=PI/2+(n-1)*sg,t=k.text(n,{h:3.4});t.rotation.z=a-PI/2;k.put(kn,t,Math.cos(a)*14.4,Math.sin(a)*14.4,4.75)}
  k.put(kn,k.rbox(11,30,12,3,m(B),2),0,0,4);for(let i=0;i<11;i++)for(const s of [1,-1])k.put(kn,k.box(.5,1,9,m(G)),s*5.6,-10+i*2,10);k.part('balance',kn,{at:[0,0,16],zoom:7});root.userData.kn=[kn,sg];const d=k.cyl(1.1,.3,m(W));k.put(h,d,0,19.6,1.2)}
 /* ---- base with pan drag ring ---- */
 {const p=(o)=>{const r=O.r0+o,e=57+o,w=46+o,c=9;if(1)return arc(0,0,r,0,PI*2,80);return [...arc(0,0,r,PI*.5+.55,PI*1.5-.55,40),[-8,-r],[14,-r+.6],...arc(e-c,-w+c,c,-PI/2+.2,0,8),[e,-39],[47.5,-37],[47.5,22],[e,24],...arc(e-c,w-c,c,0,PI/2-.2,8),[14,r-.6],[-8,r]]};
  const b=k.group(head,0,0,0);b.add(lathe(F5?[[O.r0,-127.4],[O.r0,-124],[47,-108.5],[45,-107],[0,-107]]:[[55,-132.6],[55,-121.6],[53.4,-120],[36,-112],[0,-112]],m(A),90));if(F5){const s=k.group(b,O.bb[0],-128,O.bb[1]);s.add(lathe([[13.5,0],[12.6,22],[11,24],[0,24]],m(A),50))}else for(const s of [0]){}k.part('base',b,{at:[-20,-124,50],zoom:12});
  /* screws in the side of the base */
  for(const s of [1,-1])for(const a of [PI/2-.24,PI/2+.24]){const o=k.group(head,Math.cos(a)*(O.r0-(F5?1.5:0)),F5?-117:-127,s*Math.sin(a)*(O.r0-(F5?1.5:0)));o.rotation.y=Math.atan2(Math.cos(a),s*Math.sin(a));o.add(k.cyl(1.7,.4,m(R)));k.put(o,k.cyl(.9,.5,m(S),{seg:6}),0,0,.05)}}
 {const f=k.face(head,'top',O.bb[0],F5?-104.2:-119.4,O.bb[1]);if(!F5)k.put(f,k.cyl(9,6,m(A)),0,0,-5.6);f.add(k.ring(8,6.4,.9,m(R)));const l=k.cyl(6.4,.7,k.mat('#a6cf3f',{roughness:.15,emissive:'#3c5a08'}));f.add(l);k.put(f,k.ring(3.4,2.9,.12,m('#0c0d0e')),0,0,.7);k.put(f,k.cyl(2,.12,m('#eefad2',.1)),.3,.2,.72);root.userData.l=l;k.part('bubble',f,{at:[0,0,1],zoom:5})}
 {const a=Math.atan2(-.3,-.95),g=k.group(head,0,F5?-117.6:-126.6,0);g.scale.set(O.r0/55,1,O.r0/55);g.rotation.y=a;const w=k.mesh(new T.CylinderGeometry(55.7,55.7,8.6,30,1,true,-.36,.75),m(B));w.material=w.material.clone();w.material.side=T.DoubleSide;g.add(w);const v=k.mesh(new T.CylinderGeometry(56,56,6.4,30,1,true,-.31,.65),m(G,.5));v.material=v.material.clone();v.material.side=T.DoubleSide;g.add(v);k.part('battery',g,{n:[0,0,1],at:[0,0,56],zoom:7})}
 const pd=k.group(head,0,F5?-139.6:-146,0);if(F5)pd.scale.set(.9,.9,.9);{pd.add(lathe([[0,13.2],[54.4,13.2],[54.4,2],[56,1.4],[56,-3.2],[54.6,-5],[0,-5]],m(R)));
  for(let i=0;i<24;i++){const g=k.group(pd,0,7.6,0);g.rotation.y=i*15*PI/180;const f=k.group(g,54.4,0,0);f.rotation.y=PI/2;f.add(k.rbox(8,11,1.7,2,m(B),.4));for(let j=0;j<4;j++)k.put(f,k.box(.85,11,1.9,m(G)),5+j*1.25,0,.9)}
  const v0=Math.atan2(-.7171,.6969);for(const e of [0,PI])for(let n=0;n<8;n++){const g=k.group(pd,0,0,0);g.rotation.y=(16-(5-n)*15)*0+e;const q=k.group(g,0,0,0);q.rotation.y=-(n)*15*PI/180;const f=k.group(q,56.1,0,0);f.rotation.y=PI/2;k.put(f,k.text(n,{h:5}),0,6,.1);k.put(f,k.plate([[-1.9,1.5],[0,-1.9],[1.9,1.5]],.3,m(W),0),0,-1.2,.02)}
  k.part('pandrag',pd,{at:[38,4,41],zoom:8})}
 {const d=k.group(head,0,-152,0);for(const e of [0,PI]){const g=k.group(d,0,F5?5.4:0,0);g.rotation.y=-.98+e;const f=k.group(g,F5?50.3:55.3,0,0);f.rotation.y=PI/2;f.add(k.cyl(1.2,.3,m(W)))}head.add(lathe(F5?[[0,-144.6],[50.2,-144.6],[50.2,-148.5],[49.5,-149],[0,-149]]:[[0,-150.6],[55.2,-150.6],[55.2,-154.6],[52,-156.5],[0,-156.5]],m(A)))}
 /* pan brake, at the front */
 {const g=k.group(head,F5?-33:-40,F5?-104:-116,-1);g.rotation.x=-PI/2;g.add(k.cyl(9,3.4,m(R)));k.put(g,k.cyl(8,12,m(A)),0,0,-10);const i=k.group(g,0,0,1);i.rotation.z=PI/2;const p=[...arc(0,0,8.8,0,PI,18),[-7.4,-20],[-5,-33],[-3,-34.5],[4,-34.5],[6,-33],[8.4,-18]];i.add(k.plate(p,17,m(B),2));k.put(i,k.cyl(4.6,.6,m(S,.4)),0,0,17);k.put(i,k.cyl(2.2,.2,m(R),{seg:6}),0,0,17.6);
  for(let a=0;a<6;a++)for(let b=0;b<4;b++){const d=k.cyl(.8,.4,m('#070808'),{seg:10});d.rotation.y=-PI/2;k.put(i,d,-7.75+a*.33+.25,-12-a*3.3,4+b*3.2)}k.part('panbrake',i,{n:[0,0,1],at:[0,-16,17],zoom:7});root.userData.pbk=i;root.userData.pb0=-PI/2}
 /* ---- ball and tie down ---- */
 {const g=k.group(root,0,0,0),q=[];for(let i=0;i<=14;i++){const y0=F5?-150:-156,hh=F5?27:36.2,y=y0-hh*i/14;q.push([Math.sqrt(2500-(y-y0)**2)*(F5?.95:1),y])}g.add(lathe([...q,...(F5?[[0,-177]]:[[10,-201.5],[0,-201.5]])],m(A)));for(let i=0;i<(F5?6:4);i++){const h=k.group(g,0,0,0);h.rotation.y=i*PI/(F5?3:2)+.3;const s=F5?1:.8;for(let j=0;j<6;j++){const y=(F5?-153:-161)-j*(F5?4:4.6),q=Math.sqrt(2500-(y-2-(F5?-150:-156))**2)*(F5?.95:1);const b=k.box(1,F5?4.05:4.7,(F5?24:26)*s*(1-j*j*.018),m(R));b.position.set(q-.35,y-2,0);b.rotation.z=-Math.asin(Math.min(.9,(-(y-2)+(F5?-150:-156))/50));h.add(b)}};k.part('ball',g,{at:[0,-172,46],zoom:10});
  const c=k.group(root,0,0,0);c.add(lathe(F5?[[6.6,-176],[6.6,-182.4],[4.7,-182.4],[4.7,-198],[0,-198]]:[[6.6,-201],[6.6,-204],[5,-204],[5,-212],[0,-212]],m('#a4abad',.3)));c.add(lathe(F5?[[0,-196.8],[30,-196.8],[30,-203],[17.6,-211],[13.4,-212],[13.4,-233],[0,-233]]:[[0,-211],[29,-211],[30,-212],[30,-223.6],[29,-224.6],[17.3,-224.6],[17.3,-228],[13,-228.4],[13,-250],[0,-250]],m(B)));const L=[];for(let i=0;i<4;i++){const a=i*PI/2+PI/4*0,cs=Math.cos(a),sn=Math.sin(a);for(const [x,y] of [[14,-14],[20,-9],[36,-6.4],[37.6,-5],[37.6,5],[36,6.4],[20,9]])L.push([x*cs-y*sn,x*sn+y*cs])}const n=k.plate(L,13,m(B),2.4);n.rotation.x=-PI/2;n.scale.set(.77,.77,F5?1.5:1.55);k.put(c,n,0,F5?-251:-268.4,0);c.rotation.y=-.8;k.part('tiedown',c,{at:[0,F5?-222:-240,14],zoom:11})}
 const r14=15*PI/180;
 k.screens.push(s=>{const x=(s&&s.x)||{},U=root.userData;up.rotation.z=(x.ang||0)*PI/180;head.rotation.y=-(x.pan||0)*PI/180;tb.userData.i.rotation.z=x.tb===0?-.5:(F5?.02:.0);U.pbk.rotation.z=(x.pb===0?.6:0)-PI/2;td.rotation.z=(x.td||0)*r14+.07;pd.rotation.y=-.98+(x.pd||0)*r14;U.kn[0].rotation.z=-((x.bal||1)-1)*U.kn[1];U.l.material.emissiveIntensity=x.lit?3:.5;if(U.wing)U.cl.rotation.z=(x.cl||0)*1.2;else U.cl.rotation.y=(x.cl||0)*.6;pl.position.x=(x.sl||0)*(F5?20:25)+(F5?15:30);U.tg.rotation.y=(x.tg||0)*.7;U.sb.position.y=-11-(x.tg||0)*2});k.screens.at(-1)({});
};
