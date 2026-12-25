/* 3D models of the EW-D and EW-DX transmitters. Sizes in mm, measured on the dimension drawings in Sennheiser's product specifications. */
const TXS=.04;
function txScreen(k,w,h){return k.screen(w,h,1000,(c,cw,ch,s)=>txLcd(c,cw/TXW,{...s,k:s.k,model:1}))}
function txIcon(k,s,r,c='#f1f2f2'){const T=k.T,m=p=>k.mesh(new T.ShapeGeometry(p),new T.MeshBasicMaterial({color:c,side:2})),q=r*.55;if(s=='o'){const p=new T.Shape;p.absarc(0,0,q*.75,0,7);return m(p)}return m(k.shape(s=='u'?[[-q,-q*.7],[q,-q*.7],[0,q]]:[[-q,q*.7],[q,q*.7],[0,-q]]))}
/* round body, y up; clamps cut a flat face: s=1 front, -1 back, z(y) from the axis */
function txTurn(k,P,mat,cl=[]){const T=k.T,ys=[];for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]],n=Math.max(1,Math.ceil(Math.abs(b[0]-a[0])/2));for(let j=0;j<n;j++){const t=j/n;ys.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}ys.push(P.at(-1));
 const rad=y=>{for(let i=0;i<P.length-1;i++)if(y>=P[i][0]&&y<=P[i+1][0]&&P[i+1][0]>P[i][0])return P[i][1]+(P[i+1][1]-P[i][1])*(y-P[i][0])/(P[i+1][0]-P[i][0])};
 for(const c of cl)for(const y of [c.y0-.01,c.y0,c.y1,c.y1+.01])ys.push([y,rad(y)]);if(cl.length)ys.sort((a,b)=>a[0]-b[0]);
 const N=120,v=[],ix=[];for(const [y,r] of ys)for(let a=0;a<=N;a++){const t=a/N*2*Math.PI;let x=Math.sin(t)*r,z=Math.cos(t)*r;for(const c of cl)if(y>=c.y0&&y<=c.y1&&Math.abs(x)<=c.hw&&z*c.s>c.z(y))z=c.s*c.z(y);v.push(x,y,z)}
 for(let i=0;i<ys.length-1;i++)for(let a=0;a<N;a++){const p=i*(N+1)+a;ix.push(p,p+1,p+N+1,p+1,p+N+2,p+N+1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();/* no visible line where the turned surface closes */const q=g.attributes.normal;for(let i=0;i<ys.length;i++){const a=i*(N+1),b=a+N,n=new T.Vector3(q.getX(a)+q.getX(b),q.getY(a)+q.getY(b),q.getZ(a)+q.getZ(b)).normalize();q.setXYZ(a,n.x,n.y,n.z);q.setXYZ(b,n.x,n.y,n.z)}return k.mesh(g,mat)}
function buildSKM(k,o){
 const N=SN(k,TXS),T=k.T,H=o.H||0,r=k.group(null,0,-134.2*TXS,0);r.scale.setScalar(TXS);const Y=p=>(1826-p)/4.8156,h=p=>p/4.8156;
 const body=k.mat('#1d1e1f',{roughness:.75,metalness:0,envMapIntensity:.3}),dark=k.mat('#101112',{roughness:.7,metalness:.1,envMapIntensity:.4});
 /* microphone module MMD 835 */
 const mic=new T.Group,grille=k.mat('#1a1b1c',{roughness:.9,metalness:.25,flatShading:false});
 mic.add(txTurn(k,[[Y(758),h(117)],[Y(710),h(116)],[Y(650),h(111)],[Y(605),h(101)],[Y(557),h(90)],[Y(546),h(84)],[Y(540),h(72)],[Y(535),h(40)],[Y(533),0]],grille));
 mic.add(txTurn(k,[[Y(757),h(116)],[Y(752),h(120.5)],[Y(747),h(121.5)],[Y(721),h(121.5)],[Y(716),h(120)],[Y(709),h(115)]],k.mat('#4c4e50',{roughness:.35,metalness:.7})));
 mic.add(txTurn(k,[[Y(851),h(101)],[Y(842),h(103)],[Y(770),h(115)],[Y(757),h(117)]],grille));for(const p of [764,768])mic.add(txTurn(k,[[Y(p+1.4),h(115)],[Y(p),h(117.4)],[Y(p-1.4),h(115.5)]],dark));
 {/* mesh pattern of the basket */const n=26;for(let i=0;i<n;i++){const y=Y(704-i*5.6),p=704-i*5.6,R=p>650?116-(710-p)*5/60:p>605?111-(650-p)*10/45:101-(605-p)*11/48,t=new T.Mesh(new T.TorusGeometry(h(R)+.02,.16,5,90),k.mat('#2b2c2d',{roughness:.8,metalness:.3}));t.rotation.x=Math.PI/2;t.position.y=y;mic.add(t)}
  const f=N_face(k,Math.PI);k.put(f,k.text('MMD835',{h:3.4,w:700,color:'#d9dbdc'}),0,Y(734),h(121.5)+.1);f.rotation.y=Math.PI/2;mic.add(f)}
 k.put(r,mic);k.part('mic',mic,{zoom:4.2,n:[0,.1,1],y:0});
 r.add(txTurn(k,[[Y(1608),0],[Y(1608),h(72)],[Y(1100),h(74)],[Y(875),h(74)],[Y(852),h(92)],[Y(851),0]],dark));
 r.add(txTurn(k,[[Y(860),h(97)],[Y(859),h(101)],[Y(852),h(101)],[Y(850),h(98)]],dark));
 /* upper body with the flat for the display and the recess of the switch */
 const zf=y=>h(79+(y-Y(1055))/(Y(913)-Y(1055))*5),cl=[];if(o.dx)cl.push({s:1,y0:Y(1056),y1:Y(912),hw:h(39.5),z:zf});if(o.mute)cl.push({s:-1,y0:Y(1001),y1:Y(921),hw:h(30),z:()=>h(88)});
 const prof=[[Y(1114),h(73)],[Y(1114),h(85.5)],[Y(1055),h(87.5)],[Y(985),h(90.8)],[Y(913),h(94)],[Y(861),h(97)],[Y(861),h(80)]];
 r.add(txTurn(k,prof,body,cl));
 const F=N_face(k,0),B=N_face(k,Math.PI);r.add(F,B);
 if(o.dx){const g=new T.Group;g.add(k.frame(h(78),h(143),.7,1.1,2,'#0b0b0c'));g.add(k.rbox(h(76),h(141),.35,1.8,'#0a0a0b',.05));const s=txScreen(k,27.4,12.2);s.rotation.z=-Math.PI/2;k.put(g,s,0,0,.4);k.put(F,g,0,Y(984),zf(Y(984))-.05);g.rotation.x=.035;k.part('display',g,{zoom:5,n:[0,0,1]})}
 if(o.mute){const g=new T.Group,ov=(w,hh,d,m)=>k.rbox(w,hh,d,w/2,m,.1);const q=k.frame(h(62),h(81),1.1,h(9),h(31),body);g.add(q);g.add(ov(h(60),h(79),.25,'#0d0e0f'));const n=new T.Group;n.add(k.cyl(h(19.5),1.9,'#1b1c1d',{top:h(18.5)}));k.put(n,k.box(h(37),1,.7,'#2d2f30'),0,0,2);k.put(g,n,0,-h(10),.2);k.put(B,g,0,Y(961),h(88)-.1);k.screens.push(s=>{n.position.y=h(s.mu?10:-10)});k.part('mute',g,{zoom:4.5,n:[0,0,1]})}
 /* chassis under the sleeve, seen when the sleeve is pulled down */
 const sl=new T.Group,open=o.open;r.add(sl);
 const inner=new T.Group;r.add(inner);inner.add(txTurn(k,[[Y(1320),0],[Y(1320),h(76)],[Y(1114),h(77)]],k.mat('#3b3d3f',{roughness:.7})));
 if(o.dx){const cy=Y(1114)-5.2,R=16.6,strip=(a0,a1,hh,rr,m)=>{const s=new T.CylinderGeometry(rr,rr,hh,24,1,true,a0,a1-a0);const q=k.mesh(s,m);q.material=q.material.clone();q.material.side=2;q.position.y=cy;return q};inner.add(strip(-.74,.74,8.4,R-.2,'#6d7072'));
  for(const [id,a,s] of [['esc',-.58,0],['down',-.193,'d'],['up',.193,'u'],['set',.58,'o']]){const g=new T.Group,q=k.put(g,k.cyl(2.75,.9,'#2a2c2e'),0,0,0);if(s)k.put(g,txIcon(k,s,2.75),0,0,1);else k.put(g,k.text('ESC',{h:1.7,w:700}),0,0,1);if(s=='d'||s=='u'||!s)g.children[1].rotation.z=-Math.PI/2;const w=new T.Group;w.rotation.y=a;k.put(w,g,0,cy,R-.1);inner.add(w);k.part(id,g,{zoom:6,n:[0,0,1],press:.6})}}
 {const d=new T.Group;d.add(k.rbox(22,30,1,1.5,'#33353a',.2));for(let i=0;i<4;i++)k.put(d,k.box(12,.7,.5,'#1e1f22'),0,-9+i*1.8,1);k.put(F,d,0,Y(1114)-28,15.4);d.parent.remove(d);inner.add(d);d.position.set(0,Y(1114)-28,15.3);k.part('batt',d,{zoom:5,n:[0,0,1]})}
 const sleeve=()=>{const g=new T.Group;g.add(txTurn(k,[[Y(1612),h(63)],[Y(1611),h(66)],[Y(1604),h(76)],[Y(1598),h(81)],[Y(1590),h(82)],[Y(1118),h(85.5)],[Y(1116),h(84.8)],[Y(1116),h(73)]],body));
  const U=k.face(null,'bottom',0,0,0);U.position.y=Y(1612);g.add(U);U.add(k.cyl(h(72),.4,dark));/* in this face: x to the right, y towards the front (+z) */
  const Z=z=>z,pw=new T.Group;pw.add(k.cyl(2.25,1.2,'#222325',{top:2.1}));N.power(pw,0,0,1.25,1.25);k.put(U,pw,-4.5,Z(8),.4);const sy=new T.Group;sy.add(k.cyl(2.25,1.2,'#222325',{top:2.1}));k.put(sy,k.ring(1.8,1.45,.08,'#f2f3f3'),0,0,1.2);k.put(U,sy,4.5,Z(8),.4);
  const da=N.led(.55,s=>s.led?.data),li=N.led(.55,s=>s.led?s.led.link:'green');k.put(U,da,0,Z(9.7),.4);k.put(U,li,0,Z(6.3),.4);
  const an=new T.Group,sh=(w,z0,z1,q)=>{const p=[],m=6;for(let i=0;i<=m;i++){const t=Math.PI/2*(1-i/m);p.push([w-q+q*Math.cos(t),z0-q+q*Math.sin(t)])}for(let i=1;i<=12;i++){const t=i/13*Math.PI;p.push([w*Math.cos(t)*1,z1+3.4-3.4*Math.sin(t)])}for(let i=0;i<=m;i++){const t=Math.PI/2+Math.PI/2*(1-i/m);p.push([-w+q+q*Math.cos(t),z0-q+q*Math.sin(t)])}return p};
  const ring=(y,w,z0,z1)=>({x:y,pts:sh(w,z0,z1,2.4).map(([a,b])=>[a,b])}),L=k.loft([ring(0,h(48.5),4.6,-14.4),ring(12,h(47),3.7,-14.1),ring(33,h(44),2.1,-13.6),ring(37,h(43),-1.6,-13.5),ring(42.5,h(42),-7.2,-13.2),ring(44.2,h(37),-8.8,-12.6)],k.mat('#161718',{roughness:.65,metalness:.1,envMapIntensity:.35}));
  /* loft runs along x with pts [y,z]: turn x to -y, y to x */
  L.applyMatrix4(new T.Matrix4().set(0,1,0,0,-1,0,0,0,0,0,1,0,0,0,0,1));k.put(an,L);const aa=k.put(g,an,0,Y(1612),0);
  k.part('power',pw,{zoom:4.2,n:[0,0,1],press:.6});k.part('sync',sy,{zoom:4.2,n:[0,0,1],press:.6});k.part('data',da,{zoom:6,n:[0,0,1]});k.part('link',li,{zoom:6,n:[0,0,1]});k.part('ant',an,{zoom:4.4,n:[0,0,1]});return g};
 sl.add(sleeve());k.extra('open',sl,true);const s2=new T.Group;s2.add(sleeve());s2.position.y=-40;r.add(s2);k.extra('open',s2);k.extra('open',inner);return r}
function N_face(k,a){const g=new k.T.Group;g.rotation.y=a;return g}
function buildSK(k,o){
 const N=SN(k,TXS),T=k.T,H=o.dx?85:80,J=o.dx?37.6:36.6,L=146.8,r=k.group(null,0,-(H+L)/2*TXS,0);r.scale.setScalar(TXS);
 const c=o.dx?'#2c2d2e':'#141516',body=k.mat(c,{roughness:.6,metalness:.25,envMapIntensity:.5}),dark=k.mat('#121314',{roughness:.7}),jy=H-J;
 const slab=(w,d,q,hh,m,y,z=0)=>{const g=k.rbox(w,d,hh,q,m,.35);g.rotation.x=-Math.PI/2;return k.put(r,g,0,y,z)};
 slab(62,20,5,J-.25,body,jy+.25);slab(60,18,4,1.2,dark,jy-.5);slab(60.6,18.4,4.4,.5,dark,H-.3);
 const F=new T.Group,U=k.face(null,'top',0,H+.2,0);r.add(F,U);const V=z=>-z;
 if(o.dx){const g=new T.Group;g.add(k.rbox(35.6,22.5,.5,3,'#0a0a0b',.1));k.put(g,txScreen(k,25.6,11.4),0,-2,.55);k.put(F,g,0,H-22.5,9.75);k.part('display',g,{zoom:5,n:[0,0,1]})}
 /* top: jack, mute, sync, antenna. Front of the case is +z, so -y in this face */
 {const g=new T.Group,m=N.met('#b9bdbf',.8,.3);if(o.pin3){g.add(k.cyl(4.4,1,m,{seg:20}));k.put(g,k.ring(4,2.7,4.4,m),0,0,.8);for(let i=0;i<4;i++)k.put(g,k.ring(4.15,2.7,.25,m),0,0,1.6+i*.9);k.put(g,k.cyl(2.7,3.4,'#141516'),0,0,.6);for(let i=0;i<3;i++){const a=i/3*2*Math.PI+Math.PI/2;k.put(g,k.cyl(.45,.6,N.met('#d9c68a',.8,.3)),Math.cos(a)*1.4,Math.sin(a)*1.4,4)}}
  else{g.add(k.cyl(4.1,.7,m,{seg:24}));k.put(g,k.ring(3.2,1.75,1.7,m),0,0,.5);for(let i=0;i<3;i++)k.put(g,k.ring(3.35,1.75,.2,m),0,0,.8+i*.5);k.put(g,k.cyl(1.75,.1,'#050506'),0,0,.5)}k.put(U,g,-17.6,V(1.75),0);k.part('input',g,{zoom:4.2,n:[0,0,1]})}
 {const g=new T.Group;g.add(k.rbox(8.7,7,.2,3.5,'#050506',.02));const n=new T.Group;n.add(k.cyl(3.4,.8,'#202224'));k.put(n,k.box(1.1,6.2,1,'#36393b'),0,0,.9);k.put(g,n,-.8,0,.1);k.screens.push(s=>{n.position.x=s.mu?.8:-.8});k.put(U,g,-3.65,V(-1),0);k.part('mute',g,{zoom:4.2,n:[0,0,1]});const t=k.text('MUTE',{h:1.7,w:600});t.rotation.z=Math.PI;k.put(U,t,-3.65,V(-6.5),.1)}
 {const g=new T.Group;g.add(k.cyl(3.6,.3,'#08090a'));k.put(g,k.cyl(2.7,1,'#17191a'));k.put(g,k.ring(2.9,2.4,.1,'#f2f3f3'),0,0,1);k.put(U,g,7.9,V(-1),0);k.part('sync',g,{zoom:4.2,n:[0,0,1],press:.4});const t=k.text('SYNC',{h:1.7,w:600});t.rotation.z=Math.PI;k.put(U,t,7.9,V(-6.5),.1)}
 for(const [id,x] of [['link',-3.65],['data',7.9]]){const l=N.led(.6,s=>s.led?s.led[id]:id=='link'?'green':'');k.put(U,l,x,V(4.35),0);k.part(id,l,{zoom:6,n:[0,0,1]})}
 {const g=new T.Group,m=k.mat('#1a1b1c',{roughness:.75});g.add(txTurn(k,[[0,5.5],[16.1,5.3],[19.3,4.5],[24,2.9],[29.8,1.85],[30,1]],m));g.add(k.put(g,txTurn(k,[[29,1],[L-12,1]],m)));g.add(txTurn(k,[[L-12.2,1],[L-11.6,1.75],[L-1.6,1.75],[L-.4,1.2],[L,0]],m));k.put(r,g,18.9,H,-1);k.part('ant',g,{zoom:7,n:[0,0,1]})}
 /* belt clip: one bent wire */
 {const g=new T.Group,m=N.met('#8d9194',.85,.3);for(const s of [-1,1])g.add(k.cable([[s*29.4,H-57,-9.8],[s*29.6,H-35,-10.6],[s*29.8,H-14.5,-11.8],[s*27,H-12.8,-12.8],[s*20,H-13.4,-14.4],[s*19,H-17,-15],[s*18.6,H-45,-13],[s*18.2,H-58.5,-11.4],[s*17.6,H-65.4,-15]],.62,m));k.put(g,k.box(35.4,1.25,1.25,m),0,H-65.4,-15);r.add(g);k.part('clip',g,{zoom:7,n:[0,0,-1]})}
 /* catches at the sides */
 for(const s of [-1,1]){const g=k.box(1.6,9.8,9,k.mat(o.dx?'#55585a':'#2a2b2d',{roughness:.5}));k.put(r,g,s*31,jy-5.6,3.6);k.part('catch',g,{zoom:5,n:[s,0,.4]})}
 /* lower half, closed */
 const lid=()=>{const g=new T.Group,q=k.rbox(62,20,jy-.2,5,body,.35);q.rotation.x=-Math.PI/2;g.add(q);return g},cl=lid();r.add(cl);k.part('cover',cl,{zoom:6,n:[0,0,1]});k.extra('open',cl,true);
 /* open */
 const op=new T.Group;r.add(op);k.extra('open',op);const inC=k.mat('#2c2e30',{roughness:.8});
 k.put(op,k.box(61.4,jy,8,inC),0,jy/2,-5.9);for(const s of [-1,1])k.put(op,k.box(2,jy-1,10,inC),s*29.6,jy/2,2);k.put(op,k.box(58,10,9,inC),0,jy-5,2);k.put(op,k.box(58,1.6,9,inC),0,.9,1.5);k.put(op,k.box(56,1,3.5,inC),0,(jy-10)/2+.6,-.6);
 {const g=new T.Group;for(const [y,s] of [[jy-13,1],[4.6,-1]]){k.put(g,N.t(new T.Group,'LR6',-11,y,.1,2.4)).position.set(0,0,0);k.put(g,k.text('LR6',{h:2.4,w:700}),-11,y,.1);k.put(g,k.text('AA',{h:2.4,w:700}),5,y,.1);k.put(g,k.text(s>0?'+':'–',{h:3.4,w:500,color:'#777b7e'}),-22,y,.1);k.put(g,k.text(s>0?'–':'+',{h:3.4,w:500,color:'#777b7e'}),20,y,.1)}k.put(g,k.rbox(3.4,1.9,.2,.9,'#f4e400',.02),-3,jy-13,.05);for(const s of [-1,1])k.put(g,k.frame(11,4.4,.1,.35,.5,'#e9ecec'),s*7-1,(jy-10)/2+3.4,.4),k.put(g,k.text('BA 70',{h:1.8,w:700}),s*7-1,(jy-10)/2+3.4,.6);
  for(const [x,y] of [[-28,jy-17],[-28,8],[28,jy-17],[28,8]])k.put(g,k.box(.7,7,5,N.met('#c3c7c9',.8,.3)),x,y,2.4);k.put(op,g,0,0,-1.8);k.part('batt',g,{zoom:6,n:[0,0,1]})}
 if(o.dx){const g=new T.Group;g.add(k.rbox(24,7.6,.5,3.7,'#7d8183',.1));k.put(op,g,0,jy-5,6.4);[['power',0],['down','d'],['up','u'],['set','o']].forEach(([id,s],i)=>{const b=new T.Group;b.add(k.cyl(2,.9,'#54585a',{top:1.85}));if(s)k.put(b,txIcon(k,s,2),0,0,.95);else N.power(b,0,0,.95,1.1);k.put(op,b,-8+i*5.33,jy-5,6.8);k.part(id,b,{zoom:6,n:[0,0,1],press:.4})})}
 else{const b=new T.Group;b.add(k.cyl(2.9,.9,'#141516',{top:2.7}));N.power(b,0,0,.95,1.3);k.put(op,b,0,jy-5,6.5);k.part('power',b,{zoom:6,n:[0,0,1],press:.4})}
 {const w=new T.Group,q=new T.Group;q.add(k.put(q,k.rbox(61.6,jy-1,3,3,body,.4),0,(jy-1)/2,0));for(const s of [-1,1])k.put(q,k.box(2.4,jy-6,5,body),s*29.4,jy/2-1,-2);k.put(w,q,0,0,0);w.position.set(0,.6,7.4);w.rotation.x=1.05;op.add(w)}
 return r}
