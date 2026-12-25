/* Vinten Vector 75 (V4095-0001) and Vector 750 (V4034-0001) pan and tilt heads. Sizes in mm, scaled by 1/20. x = rear, y = up, z = left-hand side; y 0 = mounting face, x and z 0 = pan axis.
   Places solved from Fig 2, 7 and 9 of the Vector 75 guide (PDF p. 138 to 140) as parallel projections, scaled to the length of 355 mm. Check: overall height 246 to 255 mm, width over the knobs 350 mm.
   The two heads share one body in the drawings; the wedge adaptor and the marks on the drag knobs differ. */
window.VEC_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,G,W,S}=Q,big=id=='b',ST='#a4abad',D='#33383b';
 const root=k.group(null,0,0,0);root.scale.setScalar(1/20);
 const PX=-62,PY=110,head=k.group(root,0,0,0),car=k.group(head,PX,PY,0),C=k.group(car,-PX,-PY,0),up=k.group(car,0,0,0),V=k.group(up,-PX,-PY,0);
 /* plan outline [x,z] with its top at y; side profile [x,y] from z0 to z1 */
 const XZ=(p,q,y0,y1,mt,b=1)=>{const f=k.face(p,'top',0,y0,0);f.add(k.plate(q.map(([x,z])=>[x,-z]),y1-y0,mt,b));return f};
 const area=q=>q.reduce((s,[x,y],i)=>{const n=q[(i+1)%q.length];return s+x*n[1]-n[0]*y},0),ccw=q=>area(q)<0?q.slice().reverse():q;
 const XY=(p,q,z0,z1,mt,b=1)=>{const o=k.plate(ccw(q),z1-z0,mt,b);o.position.z=z0;p.add(o);return o};
 const PL=(p,q,y0,y1,mt,b)=>XZ(p,area(q)>0?q.slice().reverse():q,y0,y1,mt,b);
 const mir=q=>q.map(([x,z])=>[x,-z]);
 /* ---------- mounting face: does not pan ---------- */
 {const g=k.group(root,0,0,0);g.add(lathe([[35,0],[63,0],[65,1],[65,2.4],[62.5,3.4],[62.5,6],[66,7],[71.7,7.4],[71.7,10],[35,10],[35,0]],m('#2b2f31',.5),72));
  const f=k.face(g,'bottom',0,0,0);k.put(f,k.cyl(35,1,m(R)),0,0,-9);k.put(f,k.cyl(6.4,4,m(ST,.4)),0,0,-8);k.put(f,k.cyl(3,.3,m(R),{seg:6}),0,0,-4);for(const s of [1,-1])k.put(f,k.cyl(2.6,.3,m('#000')),0,s*13.4,-8);
  const h=k.group(f,0,0,0);for(let i=0;i<4;i++){const a=PI/4+i*PI/2,p=k.group(h,Math.cos(a)*56.7,Math.sin(a)*56.7,0);p.add(k.ring(6.4,4.9,.4,m(S,.4)));p.add(k.cyl(4.9,.25,m('#050606')))}k.part('holes',h,{at:[40,40,0],zoom:9});
  for(let i=0;i<4;i++)for(const s of [1,-1]){const a=PI/4+i*PI/2+s*.24;const p=k.group(f,Math.cos(a)*56.7,Math.sin(a)*56.7,0);p.add(k.cyl(3.6,.3,m(S,.4)));k.put(p,k.cyl(1.9,.2,m(R),{seg:6}),0,0,.3)}
  k.put(f,k.box(29,10,.6,m(R)),0,50,.1);for(const x of [-7,6])k.put(f,k.cyl(1.6,.2,m(ST)),x,50,.8);
  const d=k.group(g,0,0,0);for(let i=0;i<4;i++){const a=PI/4+i*PI/2,p=k.group(d,Math.cos(a)*62.6,4.6,Math.sin(a)*62.6);p.rotation.y=PI/2-a;p.add(k.cyl(1.7,.4,m(W)))}k.part('dots',d,{n:[0,0,1],at:[44,4,44],zoom:6});k.part('base',g,{n:[0,-1,0],at:[0,0,0],zoom:12})}
 /* ---------- base: pans ---------- */
 const H=k.group(head,0,0,0),fa=arc(77,0,190,PI+Math.asin(133/190),PI-Math.asin(133/190),40);
 {const rear=arc(0,0,104,-.86,.72,20);PL(H,[...fa.map(([x,z])=>[x,z]),[60,133],[84,79],...rear.slice().reverse(),[79,-83],[41,-94],[41,-133]],9,24,m(A),1.4);
  const rim=[...fa,[-4,133],[-4,-133]];PL(H,rim,22,40,m(A),1.6);PL(H,[...arc(77,0,172,PI+.62,PI-.62,30),[-20,90],[-20,-90]],40,40.6,m(R),.1);
  for(const [r,y] of [[80,46],[62,53],[46,60]]){const c=k.face(H,'top',-14,38,0);c.add(k.cyl(r,y-38,m(r==62?B:A),{seg:60}))}
  for(const s of [1,-1])XY(H,[[-100,40],[-10,86],[-10,40]],s*92-5,s*92+5,m(A),1)}
 XY(H,[[-90,44],[-90,100],[-30,140],[0,140],[0,44]],-60,60,m(R),1);
 /* side blocks and the hood across the rear */
 const hood=[[-4,68],[21,136],[30,153],[40,163],[52,168],[62,162],[68,152],[91,113]];
 XY(H,[[-60,9],[-58,40],[-4,68],[91,113],[106,72],[88,22],[60,9]],84,133,m(A),1.6);
 XY(H,[[-60,9],[-58,40],[-4,68],[91,113],[101,74],[33,45],[31,9]],-133,-112,m(A),1.6);
 XY(H,[[-20,20],[-4,68],[91,113],[106,72],[94,36],[80,20]],-60,90,m(A),1.4);XY(H,[[-20,20],[-4,68],[91,113],[101,76],[74,62],[60,20]],-114,-58,m(A),1.4);
 XY(H,hood,-133,133,m(A),2.2);
 {/* grooves of the rear face */
  const n=new T.Vector3(39,29,0).normalize(),L=(a,b,z0,z1,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),o=k.box(l,w||1.1,z1-z0,m(R));o.position.set((a[0]+b[0])/2+.1,(a[1]+b[1])/2+.1,(z0+z1)/2);o.rotation.z=Math.atan2(dy,dx);H.add(o)};
  L([90.2,111.4],[92,114.4],-133,133,1.6);for(const z of [104,-88])L([69,151],[90.5,114.6],z-.8,z+.8,1.4)}
 for(const s of [1,-1]){const f=k.face(H,s>0?'left':'right',0,0,s*133.1),g=k.group(f,s*46,99,0);g.rotation.z=s*.441;g.add(k.put(g,k.text(big?'Vector 750':'Vector 75',{h:10}),s>0?0:-2,1,.2));if(s>0)k.part('badge',g,{zoom:9});k.put(f,k.box(104,.8,.3,m(R)),s*43,90,0).rotation.z=s*.441}
 /* tilt discs of the base, with the slot of the centre lock */
 for(const s of [1,-1]){const f=k.face(H,s>0?'left':'right',PX,PY,s*92);f.add(k.cyl(69,17,m(A),{top:68}));const q=[...arc(0,0,62,-.2,1.05,18),...arc(0,0,57,1.05,-.2,18)].map(([x,y])=>[s*x,y]);k.put(f,k.plate(ccw(q),.5,m(R),.1),0,0,17)}
 /* level bubble in its window, and the light switch */
 {const g=k.group(H,98.6,86,93);const w=k.face(g,'rear',2.6,2,0);w.rotation.order='YXZ';w.rotation.x=-.36;w.add(k.rbox(25,29,1,2,m(G,.5),.3));k.put(w,k.rbox(22,26,.4,1.4,m('#050606'),.1),0,0,.8);const f=k.face(g,'top',5,-8,0);f.add(k.cyl(10,2,m(R)));f.add(k.ring(8.6,7,2.8,m(B)));const gl=k.mat('#b9d36a',{roughness:.15,emissive:'#2f6bff',emissiveIntensity:0});k.put(f,k.cyl(7,.5,gl),0,0,2);k.put(f,k.ring(3.7,3.2,.12,m('#0c0d0e')),0,0,2.5);k.put(f,k.cyl(2.3,.14,m('#eef7f2',.1)),.5,.3,2.5);root.userData.gl=gl;k.part('bubble',g,{n:[.8,.6,0],at:[7,0,0],zoom:5});
  const s=k.face(H,'rear',98.5,48,62);s.rotation.order='YXZ';s.rotation.x=.28;s.add(k.rbox(20,9,1,4,m(R),.2));const b=k.rbox(15,5.6,2.6,2.6,m(D),1);s.add(b);root.userData.sw=b;k.part('light',s,{at:[0,0,2.6],zoom:5});if(big){const i=k.group(s,0,15,.2);i.add(k.ring(2.4,1.7,.3,m(W)));for(let j=0;j<8;j++){const a=j*PI/4,o=k.box(2,.6,.3,m(W));o.rotation.z=a;k.put(i,o,Math.cos(a)*4.2,Math.sin(a)*4.2,.1)}}}
 {const h=k.group(H,0,0,0);h.add(k.cable([[82,42,46],[112,38,49],[133,36,40],[141,35,18],[142,35,-10],[134,36,-36],[112,38,-48],[82,42,-46]],11,m('#202325',.8)));k.part('handle',h,{n:[1,0,0],at:[146,35,0],zoom:11})}
 /* brake levers, hinged at the rear on the right */
 {const lv=(z,n)=>{const g=k.group(H,88,66,z);XY(g,sm([[-6,-6],[6,-9],[20,-10],[34,-18],[45,-28],[50,-24],[44,-8],[30,4],[12,9],[-4,8]],70),-11.6,11.6,m(B),1.8);k.part(n,g,{n:[.7,.7,0],at:[34,0,0],zoom:6});return g};root.userData.tb=lv(-70,'tiltbrake');root.userData.pb=lv(-95.4,'panbrake');XY(H,[...arc(88,66,16,-1.2,1.6,16),[80,74],[80,50]],-110,-56,m(R),.6)}
 /* knobs: marks on the 75, a scale from 0 to 9 on the 750 */
 const digits=z=>{for(let i=0;i<10;i++){const a=PI/2-i*PI/5,p=k.group(z,Math.cos(a)*24.75,Math.sin(a)*24.75,4.6);p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-Math.sin(a),Math.cos(a),0),new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0)));k.put(p,k.text(String(i),{h:6}),0,0,.25)}};
 const knob=(f,drag)=>{f.add(k.cyl(26.4,3,m(A)));if(drag&&!big){f.add(k.cyl(25,11,m(A)));for(let i=0;i<14;i++){const a=PI*.75-i*.11,o=k.box(1.2+i*.42,2.2,.4,m(W)),p=k.group(f,Math.cos(a)*25.1,Math.sin(a)*25.1,7);p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(-Math.sin(a),Math.cos(a),0),new T.Vector3(Math.cos(a),Math.sin(a),0)));o.position.x=0;p.add(o)}}
  const z=k.group(f,0,0,drag&&!big?11:3),h=drag&&!big?18:26;z.add(k.cyl(24.6,h-3,m(B)));k.put(z,k.cyl(24.6,3,m(B),{top:22.4}),0,0,h-3);k.put(z,k.cyl(7.4,.7,m(D)),0,0,h);if(drag&&!big)k.put(z,k.box(2,1.4,3.4,m(W)),0,24.4,1.7);if(drag&&big){z.add(k.ring(24.8,24,9,m(R)));digits(z)}return z};
 {const f=k.face(H,'left',57,41,133);k.put(f,k.cyl(29,13,m(A),{top:27}),0,0,0);const g=k.group(f,0,0,13),z=knob(g,1);root.userData.pd=z;k.part('pandrag',g,{at:[0,0,29],zoom:8})}
 /* under the head: covers for the battery and the pan brake */
 {const u=(n,z,p)=>{const f=k.face(H,'bottom',-4,9,z);f.add(k.rbox(84,32,1.6,4,m(B),.4));for(const [x,y] of [[-36,10],[36,10],[4,-10]])k.put(f,k.cyl(2.6,.5,m(ST,.4)),x,z>0?y:-y,1.6);if(p)k.part(p,f,{at:[0,0,2],zoom:9})};u('b',112,'battery');u('p',-112,'pancover')}
 /* ---------- balance mechanism: rises when you turn the balance knob, does not tilt ---------- */
 const cap=(s)=>{const f=k.face(C,s>0?'left':'right',PX,PY,s*110);f.add(k.cyl(62,14,m(A)));k.put(f,k.cyl(62,12,m(A),{top:55}),0,0,14);
  const c=(r,y)=>[...arc(0,y,r,0,PI,24),...arc(0,0,r,PI,2*PI,24)];f.add(k.plate(c(34,66),32,m(A),1));k.put(f,k.plate(c(31.6,66),4,m(A),2.6),0,0,31.4);const o=k.plate(c(31,0).slice(24),.3,m(R),.05);return f};
 {const f=cap(1);const g=k.group(f,0,0,35),z=knob(g,1);root.userData.td=z;k.part('tiltdrag',g,{at:[0,0,29],zoom:8});}
 {const f=cap(-1);const g=k.group(f,0,0,35),z=knob(g,0);root.userData.kn=z;k.part('balance',g,{at:[0,0,29],zoom:8});
  const q=arc(0,0,29.5,PI*.62,PI*.2,16);for(let i=0;i<16;i++){const [a,b]=[q[i],q[i+1]],o=k.box(Math.hypot(b[0]-a[0],b[1]-a[1])+.2,.7,.3,m(W));o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);k.put(f,o,(a[0]+b[0])/2,(a[1]+b[1])/2,35.6)}
  k.put(f,k.ring(2,1.4,.3,m(W)),-11.6,30.4,35.5);k.put(f,k.ring(3.4,2.7,.3,m(W)),25.4,20,35.5);
  const l=k.group(f,4,54,35);l.add(k.ring(13,10.6,.8,m(R)));const b=k.group(l,0,0,0);b.add(k.cyl(10.4,3,m(D)));k.put(b,k.rbox(8,6.6,.4,1,m(W),.1),0,-2.4,3);k.put(b,k.ring(3.2,2.1,.4,m(W)),0,1.8,3);k.put(b,k.cyl(1.1,.3,m(R)),0,-2,3.4);root.userData.lk=b;k.part('lock',l,{at:[0,0,3],zoom:6})}
 {const g=k.group(C,-22,164,-118);const o=k.rbox(5,22,12,2,m(D),.8);o.rotation.z=-.42;k.put(g,o,0,0,-6);root.userData.rc=g;k.part('catch',g,{n:[.3,.2,-1],at:[0,4,-8],zoom:6})}
 /* front housing with the flap guard */
 XY(C,[[-96,112],[-101,104],[-110,75],[-113,62],[-104,54],[-70,48],[-30,60],[-14,96],[-30,140],[-70,140]],-92,92,m(A),1.6);
 for(const s of [1,-1])XY(C,[[-104,100],[-122,79],[-112,58],[-80,50],[-62,60],[-62,112]],s*106-15,s*106+15,m(A),2);
 {const g=XY(C,[[-94,113],[-99.6,105],[-109.6,75.4],[-112,75],[-114.6,77],[-104,107],[-97,115]],-82,90,m(B),.8);k.part('flap',g,{n:[-1,.3,0],at:[-108,92,86],zoom:11})}
 {const bx=k.box(84,46,150,m(R));k.put(C,bx,-56,150,0)}
 /* ---------- platform: tilts ---------- */
 const pf=k.group(V,0,0,0);
 const fr=(x0,x1,h,n=16)=>Array.from({length:n+1},(_,i)=>{const t=-1+2*i/n;return [x1-(x1-x0)*(1-t*t),h*t]});
 PL(pf,[...fr(-186,-173,98),[60,98],[60,-98]],192,207,m(A),1.4);
 for(const s of [1,-1]){const q=[[-178,76],[-173,98],[130,98],[130,76]].map(([x,z])=>[x,s*z]);PL(pf,q,200,212,m(A),1.2)}
 /* rear beam with the ears of the pan bar mounts */
 {const r=[[46,97],[52,142],[128,146],...fr(166,128,140).reverse().slice(1,-1),[128,-146],[52,-142],[46,-97]];PL(pf,r,192,206,m(A),2);PL(pf,[[52,122],[60,128],[120,128],...fr(154,120,120).reverse().slice(1,-1),[120,-128],[60,-128],[52,-122]],184,194,m(A),2);
  for(const s of [1,-1]){k.put(V,k.cyl(30,26,m(A)),98,177,s>0?122:-148);XY(V,[[68,177],[62,196],[48,200],[50,206],[128,206],[128,177]],s>0?122:-148,s>0?148:-122,m(A),1.4)}}
 k.part('platform',pf,{n:[0,1,0],at:[90,206,112],zoom:12});
 /* discs that hang from the platform */
 for(const s of [1,-1]){const f=k.face(V,s>0?'left':'right',PX,137,s*92);f.add(k.cyl(69.5,14,m(A),{top:68.5}));for(const a of [.62,1.28]){const p=k.group(f,s*Math.cos(a)*60,Math.sin(a)*60,14);p.add(k.cyl(4.6,.5,m(S,.4)));k.put(p,k.cyl(2.2,.2,m(R),{seg:6}),0,0,.5)}}
 /* slide plate */
 const sp=k.group(V,0,0,0);root.userData.sp=sp;
 {const g=PL(sp,[...fr(-192,-179,74.6),...fr(163,151,74.6).reverse()],207,214,m('#2a2d30'),.6);k.put(k.face(sp,'top',0,214,0),k.box(1,1,.01,m(R)),0,0,-1);const f=k.face(sp,'top',0,214,0);for(const [x,z,r] of [[137,64,3],[137,-64,3],[-169,64,3],[-169,-64,3],[110,64,2.6],[110,-64,2.6],[-143,64,2.6],[-143,-64,2.6],[111,0,5],[-146,0,5]])k.put(f,k.cyl(r,.2,m('#0a0b0c')),x,-z,0);k.part('slide',g,{at:[120,-30,8],zoom:12})}
 /* slide plate clamp on the left, and the knob that moves the plate */
 {const g=k.group(V,40,186,122);const f=k.face(g,'left',0,0,0);f.add(k.cyl(9,3,m(A)));k.put(f,k.cyl(7,1,m(D)),0,0,3);const l=k.group(V,40,190,108);const a=k.box(24,5,6,m(B));k.put(l,a,-10,6,0);const p=k.group(l,-21,10,2);XZ(p,sm([[-16,-9],[-12,8],[0,11],[12,8],[16,-9],[0,-11]],50),-3,5,m(B),2);root.userData.cl=l;k.part('clamp',l,{n:[0,.5,1],at:[-20,14,10],zoom:6});k.part('clampcap',f,{at:[0,0,4],zoom:5})}
 {const f=k.face(V,'left',-10,199,98);f.add(k.rbox(38,14,1.4,6,m(R),.3));const t=k.group(f,4,0,1);t.add(k.cyl(5.6,8,m(ST,.4)));k.put(t,k.rbox(26,8,5,3.6,m(B),1.4),-6,0,3);root.userData.tk=t;k.part('tbar',f,{at:[0,0,8],zoom:6})}
 /* pan bar mounts, bar on the left as the drawing shows it */
 {const f=k.face(V,'right',98,177,-148),ro=Q.rosette(30);f.add(ro);k.part('barmount',ro,{zoom:8})}
 {const g=k.group(V,98,177,148);const f=k.group(g,0,0,0);f.add(k.cyl(30,7,m(A)));k.put(f,k.cyl(27,14,m(A)),0,0,7);k.put(f,k.cyl(25,16,m(B)),0,0,21);const w=k.group(f,0,0,37);w.add(k.cyl(24.6,31,m(B)));k.put(w,k.cyl(24.6,3,m(B),{top:22.4}),0,0,31);k.put(w,k.cyl(7.4,.7,m(D)),0,0,34);k.part('barclamp',w,{at:[0,0,34],zoom:8});
  const b=k.group(g,0,0,14),P=[[8,-16,0],[60,-46,0],[96,-66,0],[330,-196,0]];b.add(k.cable(P.slice(0,3),15,m(B)));b.add(k.cable(P.slice(1),11.4,m('#17191a',.35)));const d=new T.Vector3(234,-130,0).normalize(),t=(a,o)=>{o.position.set(330+d.x*a,-196+d.y*a,0);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(o)};t(-60,k.cyl(14.6,40,m(B)));t(-10,k.cyl(14.6,118,m('#2d3032',.95)));k.part('bar',b,{n:[0,0,1],at:[210,-110,16],zoom:22})}
 /* ---------- wedge adaptor: narrow end to the front ---------- */
 const wa=k.group(sp,0,0,0);
 {const Y=214,ft=big?-91:-86;PL(wa,big?[...arc(-10,0,100,PI+.86,PI-.86,20),[ft,90],[78,96],[78,-96]]:[[-106,62],[-106,84],[-90,96],[78,99],[82,95],[82,-93],[70,-104],[-88,-96],[-104,-84],[-104,-62]],Y,Y+12,m(A),1.4);
  /* two blocks: undercut below, lip above */
  for(const s of [1,-1]){const o=s>0?(big?91:99):(big?100:96),lo=[[-108,36],[80,63.6],[80,o],[ft,o],[-108,big?66:88]],hi=[[-108,31.5],[80,59],[80,o],[ft,o],[-108,big?66:88]];PL(wa,lo.map(([x,z])=>[x,s*z]),Y+11,Y+22,m(A),.6);PL(wa,hi.map(([x,z])=>[x,s*z]),Y+21,Y+34,m(A),1.6);
   {const f=k.face(wa,'top',0,Y+34,0),a=k.box(170,.7,.3,m(R));k.put(f,a,-8,-s*69,0)}}
  if(big)for(const s of [1,-1]){const b=k.group(wa,-106,Y+22,s*76);b.add(k.rbox(16,22,22,2,m(A),1));const f=k.face(b,'front',-8,0,11);f.add(k.cyl(5,.4,m('#050606')))}
  const sc=k.group(wa,0,Y+34,0);for(const x of (big?[31,-67]:[41.5,-62]))for(const z of [69,-69]){const f=k.face(sc,'top',x,0,z);f.add(k.cyl(5.8,.2,m('#050606')));k.put(f,k.cyl(4.8,.3,m(ST,.4)),0,0,.1);k.put(f,k.cyl(2.3,.2,m(R),{seg:6}),0,0,.4)}k.part('screws',sc,{n:[0,1,0],at:[41,0,69],zoom:7});
  k.part('wedge',wa,{n:[0,1,0],at:[-20,Y+34,82],zoom:12});
  {const f=k.face(wa,'top',15,Y+12,-20);f.add(k.cyl(8.4,10,m(D),{top:7.6}));const h=[];for(let i=0;i<=90;i++){const a=i/90*PI*18;h.push([18+i/90*18+Math.cos(a)*1,Y+18+Math.cos(a)*4.4,-24-i/90*36+Math.sin(a)*4.4])}wa.add(k.cable(h,.9,m(ST,.35)))}
  /* operating lever, hinged at its rear end */
  const l=k.group(wa,72,Y+20,-100),L=big?[[0,-14],[0,-2],[-94,0],[-110,0],[-228,-2],[-229,-12],[-210,-19],[-150,-23],[-94,-22],[-40,-20]]:[[0,-14],[0,-2],[-94,0],[-100,4],[-216,6],[-223,2],[-223,-8],[-212,-11],[-150,-15],[-97,-15],[-30,-15]];
  PL(l,L.map(([x,z])=>[x,z]),-6,7,m(B),1.8);const f=k.face(l,'top',0,7,0);if(!big)k.put(f,k.rbox(112,7,.4,3,m(R),.1),-158,5,0);const a=k.plate(ccw([[-212,big?7:4],[-202,big?13:9],[-202,big?10:6.4],[-188,big?10:6.4],[-188,big?4:1.6],[-202,big?4:1.6],[-202,big?1:-1]]),.4,m(big?W:'#d9dcdc'),.05);k.put(f,a,0,0,.4);root.userData.wl=l;k.part('wedgelever',l,{n:[0,.8,-1],at:[-150,8,-10],zoom:11});
  /* what shows whether the lever is locked */
  const i=k.face(wa,'top',10,Y+34,big?-93:-97),ic=k.group(i,0,0,0);
  if(big){ic.add(k.rbox(44,7,.4,1,m(R),.1));const r=k.box(40,2.4,.3,m('#c9402f')),g=k.box(40,2.4,.3,m('#3f9e52'));k.put(ic,g,0,1.4,.4);k.put(ic,r,0,-1.6,.4);root.userData.red=r}
  else{ic.add(k.rbox(60,15,.6,2,m('#101213',.3),.1));const p=(x)=>{const g=k.group(ic,x,0,.6);k.put(g,k.rbox(7,5.6,.3,.8,m(W),.05),0,-2.4,0);const h=k.group(g,0,1.6,0);h.add(k.ring(2.9,1.9,.3,m(W)));return {g,h}};const c=p(-8),o=p(10);o.h.position.x=4.6;root.userData.red=o.g;root.userData.gr=c.g}
  k.part('wedgelock',ic,{zoom:6})}
 const U=root.userData;
 k.screens.push(s=>{const x=(s&&s.x)||{},rad=PI/180,a=(x.ang||0)*rad,h=x.bal||0;up.rotation.z=a;car.position.set(PX-Math.sin(a)*h,PY+Math.cos(a)*h,0);head.rotation.y=-(x.pan||0)*rad;
  U.tb.rotation.z=(x.tb??1)?.62:0;U.pb.rotation.z=(x.pb??1)?.62:0;const st=big?PI/5:PI/3;U.td.rotation.z=(big?1:-1)*(x.td||0)*st;U.pd.rotation.z=(big?1:-1)*(x.pd||0)*st;U.kn.rotation.z=-h*PI/12.5;U.cl.rotation.z=x.cl?.38:0;U.sp.position.x=(x.sl||0)*16;U.lk.position.z=x.sf?-3:0;U.rc.visible=!!x.sf;U.wl.rotation.y=x.wl?-.95:0;U.red.visible=!!x.wl;if(U.gr)U.gr.visible=!x.wl;U.sw.position.z=0;U.gl.emissiveIntensity=x.lit==1?1.5:0});k.screens.at(-1)({});
 return root;
};
