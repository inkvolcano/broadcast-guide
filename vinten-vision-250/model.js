/* Vinten Vision 250 pan and tilt head (3525-3F flat base, 3525-3S ball base). Sizes in mm, scaled by 1/16. x = rear, y = up, z = left-hand side; y 0 = mounting face, x and z 0 = pan axis.
   Places solved from the two drawings on PDF p. 5 and 6 as parallel projections, scaled to the height of 184 mm (p. 3). Check: the ball rings come out at 100 and 150 mm, the camera screws at 3/8 in.
   Hidden sides and the pan bar follow the exploded drawings in the maintenance manual (3525-9), PDF p. 42 to 56. */
window.V250_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,Q=window.SUP(k),{m,lathe,star,sm,arc}=Q,{A,B,R,G,W,S}=Q,ball=id=='s',ST='#a4abad';
 const root=k.group(null,0,8.6,0);root.scale.setScalar(1/16);const U=root.userData;
 const AY=-68,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0);
 const XZ=(p,q,y,d,mt,b=1)=>{const f=k.face(p,'top',0,y,0);f.add(k.plate(q.map(([x,z])=>[x,-z]).reverse(),d,mt,b));return f};
 /* profile in x and y, from z0 to z1 */
 const XY=(p,q,z0,z1,mt,b=1)=>{const o=k.plate(q,z1-z0,mt,b);o.position.z=z0;p.add(o);return o};
 const ZY=(p,q,x0,x1,mt,b=.8)=>{const f=k.face(p,'rear',x0,0,0);f.add(k.plate(q.map(([z,y])=>[-z,y]).reverse(),x1-x0,mt,b));return f}; /* points [z,y] */
 /* ---------- platform ---------- */
 const pf=k.group(V,0,0,0);
 /* cross-section with the dovetail track, front to rear */
 ZY(pf,[[-76,-17],[-76,-8],[-72,-6],[-29,-1.6],[-24.5,-1.6],[-29,-8.6],[29,-8.6],[24.5,-1.6],[29,-1.6],[57,-13],[57,-22],[40,-30],[-52,-30]],-70,66,m(A),1.1);
 for(const [x,z,y] of [[-36,45,-8],[32,45,-8],[-36,-52,-4],[32,-52,-4]]){const f=k.face(pf,'top',x,y,z);f.rotation.order='YXZ';f.rotation.x+=z>0?.38:-.1;f.add(k.ring(3.9,2.6,.9,m(G)));f.add(k.cyl(2.6,.5,m(R),{seg:6}))}
 /* front lip with its pockets */
 ZY(pf,[[-60,-26],[48,-26],[40,-44],[-46,-44]],-62,-54,m(A),1);{const f=k.face(pf,'front',-62.2,-35,0);for(const [z,w] of [[-34,17],[-9,18],[16,18]])k.put(f,k.rbox(w,9,.5,3,m(R),.1),z,0,0);k.put(f,k.cyl(2.2,.5,m(R)),-21.5,0,0)}
 k.part('platform',pf,{n:[0,1,0],at:[-30,-10,46],zoom:11});
 /* sides that hold the platform: left-hand one with the ledge at the rear */
 XY(V,[...arc(0,AY,37,PI*1.02,PI*1.98,24),[40,-50],[50,-40],[66,-14],[12,-14],[6,-26],[-34,-26],[-42,-46]],52,66,m(A),1.6);
 {const q=[[11,-11.7],[66,-14.5],...arc(66,-33,19.6,PI*.42,-PI*.62,20),[44,-46],[30,-40],[14,-36]];XY(V,q.reverse(),56,84,m(A),2.2);k.put(V,k.cyl(18.6,14,m(A)),66,-33,82)}
 XY(V,[...arc(0,AY,40,PI*1.0,PI*2.0,26),[43,-52],[52,-41],[60,-24],[70,-12],[-66,-12],[-64,-24],[-52,-36],[-43,-52]],-68,-52,m(A),1.8);
 k.put(V,k.cyl(19.4,13,m(A)),66,-33,-78);
 /* ---------- slide plate with the camera screws ---------- */
 const sp=k.group(V,0,0,0);U.sp=sp;
 ZY(sp,[[-26.5,-8],[26.5,-8],[21.5,0],[-21.5,0]],-68,66,m('#2a2d30'),.5);{const f=k.face(sp,'top',0,0,0);for(const s of [1,-1])k.put(f,k.rbox(126,2.2,.7,1,m(R),.1),-1,s*18.4,0);k.put(f,k.cyl(6.6,.35,m(R)),-56,0,0);for(const [x,w] of [[4,46],[48,30]])k.put(f,k.rbox(w,9,.35,4.5,m(R),.05),x,0,0);k.part('plate',f,{n:[0,0,1],at:[-30,-12,0],zoom:9});
  const sc=k.group(f,0,0,0);for(const x of [-40,14]){const g=k.group(sc,x,0,0);g.add(k.cyl(4.76,9,m(ST,.35)));for(let i=0;i<5;i++)k.put(g,k.ring(4.95,4.4,.7,m('#6f7678',.4)),0,0,1.2+i*1.5)}k.part('screws',sc,{n:[0,0,1],at:[-40,0,9],zoom:6})}
 /* ---------- slide lock release, plate clamp, mounts for the pan bar ---------- */
 {const f=k.face(V,'left',29,-22,84);f.rotation.z=-.5;f.add(k.rbox(22,12,.8,6,m(R),.2));const b=k.rbox(18.5,8.8,5,4.4,m(B),1.4);f.add(b);k.part('release',f,{at:[0,0,5],zoom:6})}
 {const g=k.group(V,36,-15,-68);g.rotation.y=PI;g.add(k.cyl(8.4,4,m(A)));const i=k.group(g,0,0,4);i.add(k.cyl(7.6,8,m(B),{top:6.8}));k.put(i,k.plate(sm([[-6.4,2],[0,7],[6.4,2],[4.4,-10],[3,-17],[0,-18.5],[-3,-17],[-4.4,-10]],48),7,m(B),1.8),0,0,3);k.put(i,k.cyl(3,.5,m(S,.4)),0,0,10);for(const a of [0,1]){const o=k.box(a?3.6:.8,a?.8:3.6,.3,m(R));k.put(i,o,0,0,10.6)}U.cl=i;k.part('clamp',g,{at:[0,0,12],zoom:6});const p=k.group(V,20,-13,-68);p.rotation.y=PI;p.add(k.cyl(3.4,5,m(S,.4)))}
 const xr=66,yr=-33;
 {const f=k.group(V,xr,yr,96),ro=Q.rosette(19.2);f.add(ro);k.part('barmount',ro,{zoom:6,az:.35})}
 {const g=k.group(V,xr,yr,-78),w=Q.vintenBar(g,19.2);k.part('barclamp',w,{zoom:7});
  const b=k.group(g,0,0,0),P=[[24,7,-17],[70,7,-17],[96,10,-17],[118,18,-17],[142,28,-17],[168,34,-17],[330,48,-17]];b.add(k.cable(P,10.4,m('#17191a',.35)));
  /* second tube of the telescopic bar, with its clamp and the grip */
  const d=new T.Vector3(162,14,0).normalize(),t=(a,o)=>{o.position.set(330+d.x*a,48+d.y*a,-17);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);b.add(o)};t(-34,k.cyl(13.6,46,m(B)));t(8,k.cyl(12.6,170,m('#202325',.4)));t(100,k.cyl(14.6,108,m('#2d3032',.95)));
  const c=k.group(b,330-12*d.x,48-12*d.y,-17);c.rotation.z=Math.atan2(d.y,d.x);const u=k.group(c,0,0,0);k.put(u,k.cyl(7,12,m(B)),0,0,8);k.put(u,k.plate(sm([[-7,4],[0,8],[7,4],[5.6,-14],[4,-25],[0,-28],[-4,-25],[-5.6,-14]],48),8,m(B),2),0,0,19);
  k.part('bar',b,{n:[0,0,-1],at:[210,38,-28],zoom:18})}
 /* ---------- mechanism housing: does not tilt ---------- */
 const H=k.group(head,0,0,0);
 {const q=[[52,-40],[52,-103],...arc(0,AY,55,-PI*.32,-PI*1.02,30),...arc(0,AY,55,PI*.98,PI*.3,20)];XY(H,q.reverse(),-50,41,m(A),2.4)}
 {const f=k.face(H,'rear',52,-66.5,-.6);f.add(k.rbox(48,62,1,2.5,m(G,.5),.2));k.put(f,k.rbox(46.4,60.4,.4,2,m(R,.5),.1),0,0,1);[...'Perfect Balance'].forEach((c,i,a)=>{if(c==' ')return;const t=(52-i*104/(a.length-1))*PI/180+PI/2,o=k.text(c,{h:4});o.rotation.z=t-PI/2;k.put(f,o,Math.cos(t)*22.4,4.5+Math.sin(t)*22.4,1.6)});
  const kn=k.group(f,0,4.5,1.4);kn.add(k.cyl(19,2.4,m(R)));kn.add(k.cyl(16.5,13,m(B),{top:13.6}));k.put(kn,k.cyl(9,.8,m('#33383b')),0,0,13);for(const s of [0,PI]){const w=k.plate(sm([[-10,8],[-9,18],[-4.4,28],[0,30],[4.4,28],[9,18],[10,8],[0,3]],50),10,m(B),2.6);w.rotation.z=s+PI/2;kn.add(w)}U.kn=kn;k.part('balance',kn,{at:[0,0,14],zoom:7})}
 /* left-hand outrigger with the tilt drag, tilt brake */
 {const o=k.group(H,0,AY,0);o.add(k.put(o,k.cyl(54,16,m(A)),0,0,40));o.add(k.put(o,k.cyl(52.5,14,m(B)),0,0,56));k.put(o,k.cyl(58.5,24,m(A)),0,0,69.6);k.put(o,k.cyl(58.5,4,m(A),{top:55}),0,0,93.6);k.put(o,k.plate(sm([[-52,-4],[-44,8],[-20,4],[2,2],[14,-10],[4,-30],[-30,-26],[-50,-16]],60),2,m(B),.8),0,0,97)}
 {const g=k.group(H,0,-84,97);g.add(k.cyl(21.4,3,m(A)));const z=k.group(g,0,0,3);z.add(k.cyl(19,17,m(B),{top:17.4}));z.add(k.put(z,k.ring(19.3,18.4,8,m(R)),0,0,0));k.put(z,k.cyl(17.4,3,m(B),{top:15}),0,0,17);k.put(z,k.cyl(8,.7,m('#33383b')),0,0,20);for(let i=0;i<10;i++){const a=PI/2-i*PI/5,h=k.group(z,Math.cos(a)*19.2,Math.sin(a)*19.2,4.4);h.up.set(0,0,1);h.lookAt;const t=k.text(String(i),{h:5.4}),p=k.group(h,0,0,0);p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-Math.sin(a),Math.cos(a),0),new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0)));k.put(p,t,0,0,.25)}k.put(g,k.plate([[-1.8,19.4],[1.8,19.4],[0,22.6]],4,m(W),.1),0,0,1.4);U.td=z;k.part('tiltdrag',z,{at:[0,0,20],zoom:7})}
 const knob=()=>{const g=new T.Group,i=new T.Group;g.add(k.cyl(13.4,3,m(A)));i.add(k.put(i,k.cyl(11.6,11,m(B),{top:11}),0,0,3));k.put(i,k.plate(sm([[-8,-8],[0,-10.6],[8,-8],[8.6,6],[6.6,16],[0,19],[-6.6,16],[-8.6,6]],50),13,m(B),3.2),0,0,11);g.add(i);g.userData.i=i;return g};
 const tb=knob();k.put(H,tb,-45,-78,97);k.part('tiltbrake',tb,{at:[0,0,24],zoom:6});
 /* right-hand cover with the badge, and the pan drag */
 k.put(H,k.cyl(47,10,m(A)),0,AY,-60);{const f=k.face(H,'right',0,AY,-60);f.add(k.cyl(36.5,14,m(A)));k.put(f,k.cyl(36.5,2.4,m(A),{top:34}),0,0,14);const b=k.group(f,0,3,16.4);k.put(b,k.text('Vision',{h:6}),0,9,.2);k.put(b,k.text('250',{h:15}),0,-3,.2);k.part('badge',b,{zoom:8})}
 {const f=k.face(H,'right',0,-118,-40);f.add(k.cyl(24,24,m(A),{top:21}));k.put(f,k.cyl(21,12,m(A)),0,0,24);const z=k.group(f,0,0,37);z.add(k.cyl(19,17,m(B),{top:17.4}));z.add(k.ring(19.3,18.4,8,m(R)));k.put(z,k.cyl(17.4,3,m(B),{top:15}),0,0,17);k.put(z,k.cyl(8,.7,m('#33383b')),0,0,20);for(let i=0;i<10;i++){const a=PI/2-i*PI/5,p=k.group(z,Math.cos(a)*19.2,Math.sin(a)*19.2,4.4);p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-Math.sin(a),Math.cos(a),0),new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0)));k.put(p,k.text(String(i),{h:5.4}),0,0,.25)}U.pd=z;k.part('pandrag',z,{at:[0,0,20],zoom:7})}
 /* ---------- lower housing, turns on the base ---------- */
 const pr=[[44,-98],[54,-99],[62,-115],[62,-149],[-62,-149],[-62,-134],[-47,-112],[-40,-98]];
 XY(H,pr.slice().reverse(),-48,88,m(A),2);XY(H,[[-40,-104],[40,-104],[52,-122],[56,-149],[-56,-149],[-52,-122]].reverse(),-58,-46,m(A),2);
 {/* sloping rear face: display, sensor, bubble, centre lock */
  const sl=Math.atan2(8,16),pl=(z,y)=>{const f=k.face(H,'rear',54+(-99-y)*.5+.2,y,z);f.rotation.order='YXZ';f.rotation.x=-sl;return f};
  const d=pl(54,-109.5);d.add(k.rbox(25,13,.7,2,m('#101213',.3),.1));const lc=k.mat('#7d8a84',{roughness:.3,emissive:'#c8e6c0',emissiveIntensity:0});k.put(d,k.rbox(21,10.4,.3,1.4,lc,.05),0,0,.7);U.lc=lc;
  /* two seven-segment digits */
  U.sg=[-1,1].map(s=>{const g=k.group(d,s*4.2,0,1.05),M=()=>k.mat('#0b0d0c',{roughness:.6}),o={};const b=(n,w,h,x,y)=>{o[n]=k.box(w,h,.12,M());k.put(g,o[n],x,y,0)};b('a',3.2,.9,0,3.6);b('g',3.2,.9,0,0);b('d',3.2,.9,0,-3.6);b('f',.9,2.8,-2,1.8);b('b',.9,2.8,2,1.8);b('e',.9,2.8,-2,-1.8);b('c',.9,2.8,2,-1.8);return o});
  k.part('display',d,{at:[0,0,1],zoom:5});
  const se=pl(38.5,-107);se.add(k.cyl(1.7,.6,m('#0a0b0c',.2)));se.add(k.ring(2.3,1.7,.5,m(G)));k.part('sensor',se,{zoom:4});
  const g=k.group(H,60,-108,25);g.add(k.put(g,k.cyl(9.4,4,m(R)),0,0,0));g.children[0].rotation.x=-PI/2;g.children[0].position.y=-3.4;const f=k.face(g,'top',0,.8,0);f.add(k.ring(9.4,7,.9,m(B)));const gl=k.mat('#b9d36a',{roughness:.15,emissive:'#7fae2a',emissiveIntensity:.1});f.add(k.cyl(7,.5,gl));k.put(f,k.ring(3.7,3.2,.1,m('#0c0d0e')),0,0,.5);k.put(f,k.cyl(2.4,.12,m('#eef7d2',.1)),.6,.2,.5);U.gl=gl;const cup=k.cyl(9,12,m(A),{top:9.4});cup.rotation.x=-PI/2;k.put(g,cup,-1,-15,0);k.part('bubble',g,{n:[0,1,0],at:[0,2,0],zoom:5});
  const l=pl(-14,-106);l.add(k.rbox(22,11,.7,3,m(R),.2));const n=k.group(l,0,0,.7);n.add(k.rbox(11,8.6,4,2,m(B),1.4));for(const s of [1,-1])k.put(n,k.plate([[s*1.2,-2],[s*4,0],[s*1.2,2]],.3,m(W),.02),0,0,4);U.lk=n;k.part('lock',l,{at:[0,0,5],zoom:5})}
 {const f=k.face(H,'left',49,-118,86);f.add(k.cyl(11.4,9,m(A),{top:10.4}));const b=k.group(f,0,0,9);b.add(k.ring(5.4,4,.8,m(G)));b.add(k.cyl(4,3.4,m(S,.45)));k.part('light',b,{at:[0,0,3.4],zoom:5});U.sw=b}
 const pb=knob();k.put(H,pb,-46,-139,88);k.part('panbrake',pb,{at:[0,0,24],zoom:6});
 {const f=k.face(H,'bottom',-16,-149.2,78);f.add(k.rbox(58,18,1.6,2,m(B),.6));k.put(f,k.rbox(12,4,.6,1.6,m(R),.1),-20,7,1.6);k.part('battery',f,{at:[0,0,2],zoom:8})}
 /* ---------- base ---------- */
 if(ball){const q=[];for(let i=0;i<=12;i++){const y=-150-29*i/12;q.push([Math.sqrt(75**2-(y+146)**2),y])}const g=k.group(root,0,0,0);g.add(lathe([[0,-149],[74.6,-149],...q,[60,-179],[60,-172],[50,-172],[0,-172]],m(A),72));
  const s=[];for(let i=0;i<=14;i++){const y=-172-26*i/14;s.push([Math.sqrt(50**2-(y+162)**2),y])}g.add(lathe([...s,[0,-198]],m(A),72));{const f=k.face(g,'bottom',0,-173.5,0);for(let i=0;i<12;i++){const a=i*PI/6;const o=k.rbox(6,20,1.2,1.6,m(R),.2);o.rotation.z=a;k.put(f,o,Math.cos(a)*56,Math.sin(a)*56,0)}for(let i=0;i<4;i++){const a=PI/4+i*PI/2,h=k.group(f,Math.cos(a)*35*1.42,Math.sin(a)*35*1.42,1);h.add(k.cyl(5,3,m(S,.4)));k.put(h,k.cyl(2.3,.3,m(R),{seg:6}),0,0,3)}}
  k.part('ball',g,{n:[0,0,1],at:[0,-160,72],zoom:11});const c=Q.bowlClamp(-198);root.add(c);k.part('bowl',c,{at:[0,-200,14],zoom:11})}
 else{const g=k.group(root,0,0,0);g.add(lathe([[0,-149],[63.6,-149],[64.6,-151],[64.6,-155],[62.6,-156],[62.6,-159],[64.6,-160],[64.6,-164],[62.6,-165],[62.6,-168],[64.8,-169],[65.6,-177],[65.6,-182],[63.6,-184],[0,-184]],m(A),72));const f=k.face(g,'bottom',0,-184,0);f.add(k.ring(20,14,.3,m(G)));for(let i=0;i<4;i++){const a=PI/4+i*PI/2;k.put(f,k.cyl(4.8,.3,m(R)),Math.cos(a)*46,Math.sin(a)*46,0);k.put(f,k.ring(6.6,4.8,.4,m(S,.4)),Math.cos(a)*46,Math.sin(a)*46,0)}k.part('flat',g,{n:[0,0,1],at:[0,-172,65],zoom:11})}
 const SG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',H:'fgbec',I:'bc',L:'fed',O:'abcdef',C:'afed',A:'efabcg',E:'afged',r:'eg'};
 k.screens.push(s=>{const x=(s&&s.x)||{},rad=PI/180;up.rotation.z=(x.ang||0)*rad;head.rotation.y=-(x.pan||0)*rad;tb.userData.i.rotation.z=.5-(x.tb??1)*1.2;pb.userData.i.rotation.z=.5-(x.pb??1)*1.2;U.td.rotation.z=(x.td||0)*PI/5;U.pd.rotation.z=(x.pd||0)*PI/5;U.kn.rotation.z=-(x.bal||0)*PI/25;U.cl.rotation.z=1.15-(x.cl||0)*1.5;U.sp.position.x=(x.sl||0)*14;U.lk.position.x=x.sf?-4:4;U.sw.position.z=x.press?7.4:9;
  const d=x.disp||'';U.sg.forEach((o,i)=>{const c=SG[d[i]]||'';for(const n in o)o[n].visible=c.includes(n)});U.lc.emissiveIntensity=d?(x.dim?.25:.7):0;U.gl.emissiveIntensity=x.lit==1?1.6:.1});k.screens.at(-1)({});
 return root;
};
