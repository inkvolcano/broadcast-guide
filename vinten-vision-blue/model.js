/* Vinten Vision blue pan and tilt head (V4092-0001). Sizes in mm, scaled by 1/14. x = rear, y = up, z = left-hand side; y 0 = top of the platform, x and z 0 = pan axis.
   Size from the technical specification (p. 7). Places solved from Fig. 1 and Fig. 2 (p. 9 and 10) as parallel projections; the 121 mm to the mounting face fits the height down to the ball. */
window.VBL_BUILD=k=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,star,sm,arc}=Q,{A,B,R,G,W,S}=Q,BL='#2f9fd0';
 const root=k.group(null,0,6.6,0);root.scale.setScalar(1/14);
 const AY=-55,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0);
 /* ---- platform with the slot for the slide plate ---- */
 const X0=-52,X1=68,HW=50,top=k.face(V,'top',0,0,0),pf=k.group(top,0,0,0);
 pf.add(k.put(pf,k.rbox(X1-X0,HW*2,8,7,m(A),1.5),(X0+X1)/2,0,-15));
 for(const s of [1,-1]){const o=k.rbox(X1-X0,HW-25,8.5,6,m(A),1.6);k.put(pf,o,(X0+X1)/2,s*(25+(HW-25)/2),-8.6)}
 for(const x of [X0+11,X1-11])for(const s of [1,-1]){const g=k.group(pf,x,s*40,0);g.add(k.ring(4.4,2.6,.3,m(G)));g.add(k.cyl(2.6,.2,m(R),{seg:6}))}
 k.part('platform',pf,{n:[0,0,1],at:[40,38,0],zoom:10});
 /* slide plate, loaded from the rear */
 const sp=k.group(top,8,0,0);{sp.add(k.put(sp,k.rbox(118,46,9.4,2.5,m('#2a2d30'),1.6),0,0,-8.4));k.put(sp,k.rbox(88,8.6,.5,4.2,m(R),0),0,0,1.02);k.put(sp,k.cyl(6,.55,m(R)),41,0,1.02);for(const x of [-30,30])for(const s of [1,-1])k.put(sp,k.rbox(47,8,1,3.9,m('#121314',.9),.3),x,s*14.5,1);for(const x of [-1,1])for(const z of [9,-9])k.put(sp,k.box(3,9,3,m(R)),x*58,z,-4.5);k.put(sp,k.plate([[-2.4,0],[2.4,0],[0,4]],.5,m(W),.1),0,-22.6,.6);k.part('plate',sp,{n:[0,0,1],at:[-48,16,1],zoom:9})}
 {const g=k.group(sp,22,0,1);g.add(k.plate(sm([[-11,-3],[-11,3],[-6,6],[8,6],[13,2],[13,-2],[8,-6],[-6,-6]]),1.6,m(S,.4),.3));k.put(g,k.cyl(3.2,7.4,m('#a4abad',.3)),7,0,1.4);k.put(g,k.cyl(3.6,5,m(S,.4)),-6,0,1.4);k.put(g,k.cyl(2.6,8,m('#a4abad',.3)),-6,0,1.4);k.part('pin',g,{n:[0,0,1],at:[0,0,6],zoom:5})}
 /* ---- body: barrel round the tilt axis ---- */
 const bd=k.group(V,0,AY,0);
 {const p=[...arc(0,0,44,-Math.PI*.75,Math.PI*.12,30),[44,30],[36,41],[-36,41],[-43.5,30],...arc(0,0,44,Math.PI*.88,Math.PI*1.25,16)];k.put(bd,k.plate(p,80,m(A),3),0,0,-38)}
 /* front label */
 {const f=k.face(bd,'front',-43.6,3,0);f.add(k.rbox(41,17,1.2,2.5,m(S,.45),.3));k.put(f,k.rbox(39.4,15.4,.6,2,m(B,.4),.1),0,0,1)}
 /* left-hand cover, joined to the platform */
 {const p=[...arc(0,-2,36.5,-Math.PI,0,36),[37,14],[43,28],[56,41],[-48,41],[-46,30],[-38,18]];k.put(bd,k.plate(p,9,m(A),2.6),0,0,43);
  const b=k.group(bd,4,-14,52);k.put(b,k.text('Vision',{h:5}),-2,5.5,.15);b.add(k.ring(7.4,6.8,.12,m(BL)));k.put(b,k.box(17,5.4,.2,m(A)),0,0,0);k.put(b,k.text('blue',{h:5,color:'#58b8e2'}),0,0,.3);k.part('badge',b,{zoom:6})}
 /* right-hand cover over the tilt drag wheel */
 {const p=[...arc(0,-2,35.5,0,Math.PI,36).map(([x,y])=>[x,-y-4]),[-37,14],[-46,30],[-44,41],[56,41],[43,28],[37,12]];k.put(bd,k.plate(p.reverse(),7.5,m(A),2.2),0,0,-57.5)}
 const td=k.group(bd,0,-2,-49.5);td.add(star(43,5.5,14,8.5,m(G,.5)));td.add(k.cyl(33,11,m(R)));k.part('tiltdrag',td,{n:[-1,0,0],at:[-42,-4,4],zoom:7,az:-.5});
 /* mounts for the pan bar */
 const xr=51,yr=-29,rr=17.6;
 for(const s of [1,-1]){const f=k.group(V,xr,yr,s*34);f.rotation.y=s>0?0:Math.PI;const a=k.plate((q=>s<0?q.reverse():q)(sm([[-20,16],[-4,16.8],[11,12],[16.4,0],[11,-12],[0,-16.4],[-12,-12],[-22,0]].map(([x,y])=>[s*x,y]))),18,m(A),2);f.add(a);const ro=Q.rosette(rr);k.put(f,ro,0,0,18);k.part('barmount',ro,{zoom:6,az:s>0?.35:-.35})}
 {const g=k.group(V,xr,yr,-58);const w=Q.vintenBar(g,rr);k.part('barclamp',w,{zoom:7});const b=Q.bar([[24,7,-17],[56,7,-17],[78,9,-17],[100,17,-17],[122,28,-17],[142,35,-17],[163,38,-17],[300,48,-17]],10.4,120,15);g.add(b);const c=k.cyl(12.4,20,m(B));c.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(137,10,0).normalize());k.put(b,c,168,38.4,-17);k.part('bar',b,{n:[0,0,-1],at:[130,31,-22],zoom:16})}
 /* release button on the left, clamp on the right */
 {const g=k.group(V,30,-11,49);g.add(k.cyl(5.6,9,m(B)));k.part('release',g,{zoom:5});root.userData.rl=g}
 {const g=k.group(V,8,-11,-49);g.rotation.y=Math.PI;const i=new T.Group;i.add(k.cyl(7,9,m(B)));k.put(i,k.plate(sm([[-6,2],[0,5.5],[6,2],[5,-13],[3,-20],[0,-21],[-3,-20],[-5,-13]],48),8,m(B),2),0,0,4);i.rotation.z=1.25;g.add(i);k.part('clamp',g,{zoom:6});root.userData.cl=i}
 /* ---- rear: Perfect Balance, light button, battery ---- */
 {const f=k.face(V,'rear',41.5,-59,15.5);f.add(k.cyl(23.5,3.4,m(A)));k.put(f,k.ring(23.5,21.4,.7,m(G)),0,0,3.4);const kn=k.group(f,0,0,3.6);kn.add(k.cyl(20.6,1.6,m(R)));kn.add(k.cyl(13.2,14,m(B),{top:11.8}));for(const s of [1,-1]){const w=k.plate(sm([[-9,6],[-8,14],[-4,24.5],[0,26.5],[4,24.5],[8,14],[9,6],[0,3]],50),8.5,m(B),2.4);w.rotation.z=s>0?0:Math.PI;kn.add(w)}k.part('balance',kn,{at:[0,0,13],zoom:7});
  const s='Perfect balance';[...s].forEach((c,i)=>{if(c==' ')return;const a=(62-i*124/14)*Math.PI/180+Math.PI/2-.0,t=k.text(c,{h:3.6});t.rotation.z=a-Math.PI/2;k.put(f,t,Math.cos(a)*28.5,Math.sin(a)*28.5,2.8)})}
 {const f=k.face(V,'rear',43.4,-80,-10);f.rotation.x=0;const g=k.group(f,0,0,-6);g.add(k.cyl(5.2,6.2,m(G)));k.put(g,k.cyl(2.7,1.6,m(S,.4)),0,0,6.2);k.part('light',g,{n:[0,0,1],zoom:5})}
 {const f=k.face(V,'rear',39.5,-18.6,6);f.rotation.order='YXZ';f.rotation.x=-.75;f.add(k.rbox(42,10,1.6,5,m(G,.5),.5));k.put(f,k.box(6,1,.4,m(R)),0,-3.4,1.5);k.part('battery',f,{n:[0,0,1],zoom:7})}
 /* brakes: tapered knob with a slanted grip and a set screw */
 const knob=()=>{const g=new T.Group,i=new T.Group;g.add(k.cyl(11,3,m(A)));i.add(k.put(i,k.cyl(9.8,9,m(B),{top:9.2}),0,0,2));const w=k.plate(sm([[-6.6,-6],[0,-8.6],[6.6,-6],[6.4,8],[4.6,14.6],[0,16.4],[-4.6,14.6],[-6.4,8]],50),13,m(B),3);k.put(i,w,0,0,10);k.put(i,k.cyl(1.7,.5,m(S,.4)),0,-9.6,7).rotation.x=Math.PI/2;g.add(i);g.userData.i=i;return g};
 const tb=knob();k.put(V,tb,-19,-38,51.6);k.part('tiltbrake',tb,{zoom:6});
 /* ---- base ---- */
 const RG=[[-119,47,46,3.2],[-117.6,48.4,47.4,3.2],[-108.6,48.4,47.4,3.2],[-108,46.6,45.6,3.2],[-92,44,43.4,3.2],[-90,42,41.4,3.2]];
 head.add(Q.stack(RG,m(A)));
 /* corner that is cut away for the level bubble */
 {const g=k.group(head,34,-101,36),c=k.rbox(23,22,14,4,m(A),.6);c.rotation.x=-Math.PI/2;k.put(g,c,2,-7,2);const p=k.rbox(20,19,1,3,m(R),.2);p.rotation.x=-Math.PI/2;k.put(g,p,2,7,2);
  const f=k.face(g,'top',2,8.1,-2);f.add(k.ring(7,5.7,.9,m(S,.35)));const l=k.cyl(5.7,.6,k.mat('#8ed0ee',{roughness:.15,emissive:'#1d5f80'}));f.add(l);k.put(f,k.ring(3.1,2.7,.1,m('#0c0d0e')),0,0,.6);k.put(f,k.cyl(1.9,.1,m('#e6f6fd',.1)),.4,.2,.62);root.userData.l=l;k.part('bubble',g,{n:[0,1,0],at:[2,8,2],zoom:5})}
 {head.add(Q.patch(RG,-.13,26,26,-108.5,-93.4,.25,m('#030404',.95),48));const f=k.face(head,'rear',46,0,-7);const h=k.group(head,22,-107.5,-7),s=star(29,3.6,11,7.4,m(G,.5),2.2);s.rotation.x=-Math.PI/2;h.add(s);k.put(h,k.group(null,0,0,0),0,0,0);const z=k.group(h,0,0,0);[1,2,3].forEach((n,i)=>{const a=(i-1)*.47,t=k.text(n,{h:5}),q=k.group(z,Math.cos(a)*25.6,11.2,Math.sin(a)*-25.6*-1*-1);q.rotation.y=Math.PI/2+a;q.add(t)});const dk=lathe([[0,14.6],[25.2,14.6],[25.2,7],[0,7]],m(B));h.add(dk);root.userData.z=z;k.part('pandrag',h,{n:[1,0,0],at:[29,4,0],zoom:7});k.put(f,k.box(1.2,2.4,.5,W),0,-91.8,-1.2)}
 const pb=knob();k.put(head,pb,-7,-112,45);k.part('panbrake',pb,{zoom:6});
 /* ---- ball and clamp ---- */
 {const g=k.group(root,0,0,0),q=[];for(let i=0;i<=14;i++){const y=-119-29.5*i/14;q.push([Math.sqrt(Math.max(1,37.5**2-(y+119)**2)),y])}g.add(lathe([[0,-117],[37.5,-117],...q,[0,-148.5]],m(A)));k.part('ball',g,{at:[0,-128,36],zoom:9});const c=Q.bowlClamp(-148.5);root.add(c);k.part('bowl',c,{at:[0,-200,14],zoom:11})}
 k.screens.push(s=>{const x=(s&&s.x)||{};up.rotation.z=(x.ang||0)*Math.PI/180;head.rotation.y=-(x.pan||0)*Math.PI/180;tb.userData.i.rotation.z=.5-(x.tb||0)*1.2;pb.userData.i.rotation.z=.5-(x.pb||0)*1.2;td.rotation.z=(x.td||0)*.4;k.parts.pandrag[0].obj.rotation.y=((x.pd??2)-2)*.235;k.parts.balance[0].obj.rotation.z=-(x.bal||0)*.03;root.userData.l.material.emissiveIntensity=x.lit?2.6:.5;root.userData.cl.rotation.z=1.25-(x.cl||0)*1.4;sp.position.x=8-(x.sl||0)*16});k.screens.at(-1)({});
};
