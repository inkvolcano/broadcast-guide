/* Bodypack case of the ew G4 series (SK 100/300/500, EK 100/500). Sizes in mm, measured on the dimension drawings in Sennheiser's product specifications.
   Main group: x to the right, y up from the underside, z from the back of the case (0) to the front. o: {s:1|3|5, ek, iem (in-ear receiver: volume knob and PHONES on top)} */
const PKS=.04;
function buildPack(k,o){
 const N=SN(k,PKS),T=k.T,old=o.s==1,r=k.group(null,0,-100*PKS,-12*PKS);r.scale.setScalar(PKS);
 const metal=k.mat(o.k2?'#1d1e20':old?'#22303a':'#19191a',{roughness:.7,metalness:.1,envMapIntensity:.3,side:2}),pl=k.mat(old?'#131314':'#171718',{roughness:.75,metalness:0,envMapIntensity:.28,side:2}),dk=k.mat('#0e0f10',{roughness:.85,metalness:0,envMapIntensity:.2,side:2}),gloss=k.mat('#050606',{roughness:.18,metalness:0,envMapIntensity:.6,side:2}),steel=k.mat('#8d9090',{roughness:.42,metalness:.55,envMapIntensity:.6});
 const itp=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [a,b]=[P[i-1],P[i]],p0=P[i-2]||a,p3=P[i+1]||b,t=(x-a[0])/(b[0]-a[0]),h=b[0]-a[0],m0=(b[1]-p0[1])/(b[0]-p0[0])*h,m1=(p3[1]-a[1])/(p3[0]-a[0])*h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[1]+(t3-t2)*m1}return P.at(-1)[1]};
 const HW=y=>itp([[0,28.2],[1.5,29.8],[4,30.5],[20,31.3],[36,31.8],[50,31.3],[65,30.6],[79,29.6],[81,28.8],[82,27]],y),ZF=y=>itp([[0,4.3],[2,10.6],[4,15],[7,18.6],[11,20.8],[20,22],[30,22.6],[45,23],[60,23],[76,22.6],[80,22],[82,20]],y),ZB=y=>itp([[0,3.4],[1,1.4],[3,.4],[6,0],[80,0],[82,1]],y);
 const LIP=[[-31.5,49.8],[-30.7,49.8],[-25,49.2],[-16.5,46.2],[-5.2,40],[-.4,37.8],[5.5,36.7],[11.4,37.8],[16.7,41.4],[20.1,44.9],[25.3,48.5],[30.6,49.8],[31.5,49.8]],lip=x=>itp(LIP,x);
 const sag=(x,w)=>1.9*(x/w)**2;
 /* half ring of the front: from the left side at z0, over the front, to the right side at z0 */
 const half=(y,z0,ins=0)=>{const w=HW(y)-ins,zf=ZF(y)-ins,R=Math.min(2.6,Math.max(.2,zf-z0-.2)),p=[];const e=zf-sag(w,w);for(let i=0;i<=3;i++)p.push([-w-.0,z0+(Math.max(z0,e-R)-z0)*i/3]);for(let i=1;i<=5;i++){const a=i/5*Math.PI/2;p.push([-w+R-R*Math.cos(a),Math.max(z0,e-R)+R*Math.sin(a)*(1)])}
  for(let i=1;i<40;i++){const x=-w+R+(2*(w-R))*i/40;p.push([x,zf-sag(x,w)*1])}for(let i=5;i>=0;i--){const a=i/5*Math.PI/2;p.push([w-R+R*Math.cos(a),Math.max(z0,e-R)+R*Math.sin(a)])}for(let i=2;i>=0;i--)p.push([w,z0+(Math.max(z0,e-R)-z0)*i/3]);return p};
 const grid=(rows,mat)=>{const v=[],ix=[],n=rows[0].length;rows.forEach(q=>q.forEach(p=>v.push(...p)));for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j;ix.push(a,a+1,a+n+1,a,a+n+1,a+n)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mat)};
 /* front surface between two heights that may depend on x */
 const skin=(y0,y1,z0,ins,mat,n=36)=>{const m=half(40,5).length,rows=[];for(let i=0;i<=n;i++){const q=[];for(let j=0;j<m;j++){let x=half(40,5)[j][0],y=0;for(let it=0;it<3;it++){const a=typeof y0=='function'?y0(x):y0,b=typeof y1=='function'?y1(x):y1;y=a+(b-a)*i/n;x=half(y,Math.min(z0,ZF(y)-ins-.3),ins)[j][0]}const p=half(y,Math.min(z0,ZF(y)-ins-.3),ins)[j];q.push([p[0],y,p[1]])}rows.push(q)}return grid(rows,mat)};
 const surf=(x,y)=>ZF(y)-sag(x,HW(y));
 /* back shell */
 const back=(y0,y1,z1,mat)=>{const rows=[];for(let i=0;i<=30;i++){const y=y0+(y1-y0)*i/30,w=HW(y),b=ZB(y),q=[],z=Math.min(z1,ZF(y)-.3);q.push([-w,y,z],[-w,y,b+1.6]);for(let j=1;j<4;j++){const a=j/3*Math.PI/2;q.push([-w+1.6*(1-Math.cos(a)),y,b+1.6-1.6*Math.sin(a)])}for(let j=1;j<12;j++)q.push([(-w+1.6)+(2*w-3.2)*j/12,y,b]);for(let j=3;j>0;j--){const a=j/3*Math.PI/2;q.push([w-1.6*(1-Math.cos(a)),y,b+1.6-1.6*Math.sin(a)])}q.push([w,y,b+1.6],[w,y,z]);rows.push(q)}return grid(rows,mat)};
 r.add(back(0,82,11.4,metal));const groove=new T.Group;for(const z of [7.9,11.4]){for(const s of [1,-1]){const c=k.cable(Array.from({length:12},(_,i)=>{const y=5+i*6.8;return [s*(HW(y)+.02),y,z]}),.18,dk);groove.add(c)}}r.add(groove);
 /* top of the case */
 {const s=k.shape(half(82,1).map(([a,b])=>[a,-b]).concat([]));const m=k.mesh(new T.ShapeGeometry(s),metal);m.rotation.x=-Math.PI/2;m.position.y=82;r.add(m)}
 /* front: glass or plastic above the lid */
 r.add(skin(lip,82,11.4,0,old?metal:metal));
 const area=(xl,xr,y0,y1,dz,mat,nx=96,ny=24)=>{const rows=[];for(let i=0;i<=ny;i++){const q=[];for(let j=0;j<=nx;j++){const t=i/ny;let x=0,y=0;const u=j/nx;y=50;for(let it=0;it<3;it++){x=xl(y)+(xr(y)-xl(y))*u;const a=y0(x),b=y1(x,u);y=a+(b-a)*t}q.push([x,y,surf(x,y)+dz])}rows.push(q)}return grid(rows,mat)};
 const line=(pts,rr,mat,dz=.02)=>k.cable(pts.map(([x,y])=>[x,y,surf(x,y)+dz]),rr,mat);
 if(old){const arc=x=>78.1-6.3*(x/30)**2;r.add(area(y=>-HW(y)+2.7,y=>HW(y)-2.7,lip,arc,.1,pl));r.add(line(Array.from({length:30},(_,i)=>{const x=-28.4+56.8*i/29;return [x,arc(x)]}),.55,dk));
  {const rows=[];for(let i=0;i<=8;i++){const q=[];for(let j=0;j<=48;j++){const a=j/48*2*Math.PI,x=19.7*i/8*Math.cos(a),y=61.8+10.2*i/8*Math.sin(a);q.push([x,y,surf(x,y)+.16])}rows.push(q)}r.add(grid(rows,k.mat('#141516',{roughness:.3,envMapIntensity:.45,side:2})))}
  {const g=k.rbox(2,3.2,.2,1,dk);k.put(r,g,-21.6,62.8,surf(-21.6,62.8)+.02)}
  const leaf=[[2.2,38.9],[8,39.2],[14,42],[18,45.6],[18.3,48],[16.4,49.2],[10,47.6],[3,44.4],[.2,42],[.6,39.6],[2.2,38.9]];r.add(line(leaf,.3,dk,.2))}
 else{const ed=(y)=>21.9+3.2*(74.5-y)/25,top=(x,u)=>{const t=74.6+.9*(1-(x/22)**2),e=Math.min(u,1-u)*44;return t-(e<2.2?2.2-Math.sqrt(2.2**2-(2.2-e)**2):0)};r.add(area(y=>-ed(y),ed,lip,top,.12,gloss));
  const b=[];for(let i=0;i<=20;i++){const y=lip(-25)+(74.5-2-lip(-25))*i/20;b.push([-ed(y),y])}for(let i=0;i<=30;i++){const u=i/30,x=-21.9+43.8*u;b.push([x,top(x,u)])}for(let i=20;i>=0;i--){const y=lip(25)+(72.5-lip(25))*i/20;b.push([ed(y),y])}r.add(line(b,.22,dk))}
 r.add(line(Array.from({length:60},(_,i)=>{const x=-28.6+57.2*i/59;return [x,lip(x)+.12]}),.3,dk));
 /* display and lights */
 const at=(id,ob,x,y,dz=.15,q={})=>{k.put(r,ob,x,y,surf(x,y)+dz);return k.part(id,ob,{zoom:6,n:[0,0,1],...q})};
 {const g=new T.Group;g.add(k.rbox(28.2,13.2,.2,.7,'#0a0b0b',.02));k.put(g,k.screen(27.2,12.3,1100,(c,w,h,s)=>(o.lcd||g4Lcd)(c,w/GW,s.v?s:PK0,h/GH)),0,0,.24);at('display',g,0,62.2,.05)}
 const lamp=(id,x,y,on,off)=>{const m=k.cyl(1.05,.35,off);m.material=new T.MeshBasicMaterial({color:off});k.screens.push(s=>{m.material.color.set((s.led?on(s.led):on(PK0.led))||off).convertSRGBToLinear()});const g=new T.Group;g.add(k.ring(1.5,1.05,.2,'#161718'));g.add(m);at(id,g,x,y,.1,{zoom:7})};
 lamp('led',18.6,65,l=>l.on&&'#ff3b1c','#3a3d3e');lamp(o.ek?'rfled':'peak',18.6,59,l=>o.ek&&l.rf&&'#22d653','#3a3d3e');
 const tx=(s,x,y,h=1.45,q={})=>{const t=k.text(s,{h,w:700,color:'#e8eaea',...q});t.rotation.y=2*1.9*x/HW(y)**2;k.put(r,t,x,y,surf(x,y)+.24);return t};
 if(old){tx('LOW BATT',22.1,68.3,1.25);tx('ON',22.9,65,1.25);tx(o.ek?'RF':'AF PEAK',o.ek?22.9:25.1,58.9,1.25)}else{tx('LOW',18.6,69.7);tx('BATT',18.6,67.9);tx('ON',18.6,62,1.3);if(o.ek)tx('RF',18.6,56.1);else{tx('AF',18.6,56.3);tx('PEAK',18.6,54.5)}}
 for(const [id,x,y,s] of [['up',15.6,46.6,'u'],['down',2.9,42,'d']]){const g=new T.Group;g.add(k.ring(2.95,2.65,.25,dk));g.add(k.cyl(2.65,.5,old?'#1a1b1c':'#111213'));k.put(g,txIcon4(k,s,2.7,'#3d4143'),0,0,.55);at(id,g,x,y,.1,{press:.3})}
 /* top: sockets and mute switch */
 {const g=k.rbox(41,19.4,1.5,2.6,pl,.35);g.rotation.x=-Math.PI/2;k.put(r,g,-3.8,81.7,10.8);const U=k.face(null,'top',0,83.2,0);r.add(U);const Y=z=>-z,tt=(s,x,z)=>{const t=k.text(s,{h:1.75,w:600,color:'#e8eaea'});t.rotation.z=Math.PI;k.put(U,t,x,Y(z),.06)};
  const jack=(id,x,z)=>{const g=new T.Group;g.add(k.cyl(5.2,.12,'#141516'));g.add(k.cyl(3.6,.5,steel));k.put(g,k.ring(3.1,1.8,2.2,steel),0,0,.3);for(let i=0;i<4;i++)k.put(g,k.ring(3.3,1.8,.22,steel),0,0,.6+i*.45);k.put(g,k.cyl(1.8,.1,'#040404'),0,0,.35);if(o.k2&&id=='mic')for(const a of [90,210,330])k.put(g,k.cyl(.36,.7,'#c9a95a'),.95*Math.cos(a*Math.PI/180),.95*Math.sin(a*Math.PI/180),.4);k.put(U,g,x,Y(z),0);k.part(id,g,{zoom:4.5,n:[0,0,1]})};
  if(o.iem){jack('phones',9.2,6.6);tt('PHONES',9.4,13.6);
   /* volume knob with its printed scale; measured on the outline drawing, seen from above: x to the right, z to the front */
   const kx=-13.4,kz=8.4,sc=new T.Group,ln=k.mat('#dfe2e2',{roughness:.6}),pt=(a,r)=>[r*Math.cos(a),r*Math.sin(a)],D=Math.PI/180;
   const arc=(a0,a1,f,w=.09)=>sc.add(k.cable(Array.from({length:25},(_,i)=>{const a=(a0+(a1-a0)*i/24)*D,[x,y]=pt(a,f(i/24));return [x,y,.1]}),w,ln));
   arc(18,-180,()=>7.35);arc(18,-150,t=>7.65+t*.75);sc.add(k.cable([[...pt(-150*D,8.4),.1],[-8.4,-1.4,.1],[-8.1,3,.1],[-6.9,2.6,.1]],.09,ln));{const q=[pt(33*D,7.4),pt(33*D,8.4),pt(18*D,8.4),pt(18*D,7.4)];sc.add(k.cable([...q,q[0]].map(([x,y])=>[x,y,.1]),.09,ln))}
   for(const a of [-2,-47,-93,-138]){const [x,y]=pt(a*D,8),e=[];for(let i=0;i<=14;i++){const t=i/14*2*Math.PI,u=.85*Math.cos(t),v=.36*Math.sin(t);e.push([x+u*Math.cos(a*D)-v*Math.sin(a*D),y+u*Math.sin(a*D)+v*Math.cos(a*D),.1])}sc.add(k.cable(e,.09,ln))}
   for(const [t,x,z] of [['OFF',10.6,-3.8],['2',8.5,3.9],['4',3.4,8.5],['6',-4.5,8.4],['10',-7.3,-4.2]]){const m=k.text(t,{h:1.75,w:500,color:'#e8eaea'});m.rotation.z=Math.PI;k.put(sc,m,x,-z,.08)}
   k.put(U,sc,kx,Y(kz),0);
   const kn=new T.Group,prof=[[0,13.9],[3.2,13.8],[4.7,13.3],[5.5,12.2],[5.75,11],[6.9,0]].reverse().map(([x,y])=>new T.Vector2(x,y)),km=k.mat('#191a1b',{roughness:.62,envMapIntensity:.4,side:2});kn.add(k.mesh(new T.LatheGeometry(prof,56),km));
   {const a=[],g=k.mat('#050606',{roughness:.9});for(const [r,y] of [[2.6,13.9],[4.6,13.4],[5.45,12.4],[5.78,11],[6.2,7],[6.5,4]])a.push([r-.32,y,0]);const m=k.cable(a,.62,g);kn.add(m)}
   k.put(r,kn,kx,83.1,kz);k.part('volume',kn,{zoom:5,n:[0,0,1],y:6});
   /* the groove points at the scale: OFF at 26 degrees, then clockwise to 10 at -208 degrees */
   k.screens.push(s=>{const v=s.v||PK0.v||{},n=s.on===false?0:v.vol??5;kn.rotation.y=(n?-2-(n-1)*22.4:26)*D})}
  else if(o.ek){if(!old||o.k2){jack('phones',-16.5,6.7);tt('PHONES',-14.4,14.6)}jack('afout',10.6,6.7);tt('AF OUT',10.6,14.6)}
  else{jack('mic',-16.9,6.6);tt('MIC/LINE',-15.8,14.8);const g=new T.Group;g.add(k.rbox(11.6,6.4,.15,3.2,'#070808',.02));const n=new T.Group;n.add(k.rbox(5,3.7,1.1,.5,'#202224',.2));for(let i=-2;i<3;i++)k.put(n,k.box(.35,3.4,.3,'#3b3f42'),i*.8,0,1.2);k.put(g,n,1.4,0,.05);k.screens.push(s=>{n.position.x=s.mute?-1.4:1.4});k.put(U,g,-3.7,Y(12.4),0);k.part('mute',g,{zoom:4.5,n:[0,0,1]});tt('MUTE',o.s==3?-2.6:7,o.s==3?6.6:12.4);
   if(o.s==3){const g=new T.Group;g.add(k.ring(5.2,4.7,.12,'#0a0b0b'));g.add(k.cyl(4.8,.06,'#17181a'));g.add(k.ring(2.3,1.4,.3,steel));g.add(k.cyl(1.35,.12,'#030303'));k.put(U,g,10.4,Y(10.9),0);k.part('rms',g,{zoom:4.5,n:[0,0,1]})}}}
 /* antenna */
 {const g=new T.Group,q=k.mat('#121314',{roughness:.75,envMapIntensity:.3});const cy=(r0,r1,h,y)=>{const m=k.mesh(new T.CylinderGeometry(r1,r0,h,28),q);m.position.y=y+h/2;g.add(m)};cy(4.5,4.3,1.6,0);cy(2,1.6,14,1.4);for(let i=0;i<7;i++){const a=3.5-i*.2;cy(a,a-.12,1.15,1.9+i*1.85)}cy(1.15,1.15,56,15);{const t=k.mesh(new T.SphereGeometry(1.75,20,10,0,7,0,Math.PI/2),q);cy(1.75,1.75,8.7,69.6);t.position.y=78.3;g.add(t)}k.put(r,g,23,81.8,9.6);k.part('ant',g,{zoom:12,n:[0,0,1],y:30})}
 /* side catches */
 for(const s of [1,-1]){const g=new T.Group;g.add(k.rbox(8.6,5.6,1.2,.7,pl,.25));k.put(r,g,s*31.5,43.6,17.4);g.rotation.y=s*Math.PI/2;g.children[0].rotation.z=Math.PI/2;if(s>0)k.part('catch',g,{zoom:7,n:[0,0,1]})}
 if(o.k2&&!o.iem)for(const z of [8.6,13.2])k.put(r,k.box(.4,6.4,2,steel),31.6,44.6,z);
 /* back: label field, clip */
 {const B=k.face(null,'right',0,0,-.02);r.add(B);k.put(B,k.rbox(36.7,51.6,.12,1,k.mat(old&&!o.k2?'#26333b':'#1c1d1e',{roughness:.5,envMapIntensity:.35}),.02),0,42.3,0);
  const g=new T.Group,p=s=>[[22.4*s,43,.9],[23.8*s,50,.9],[23.2*s,74.5,.9],[22*s,77.6,1.1],[20.4*s,78,3],[19.4*s,77.4,5],[19*s,74,5.6],[19*s,40,1.8],[19*s,32.6,1],[18.8*s,29,2.8],[17*s,27.2,3.7]];g.add(k.cable([...p(1),...p(-1).reverse()],.95,steel));for(const s of [1,-1]){k.put(g,k.rbox(4,11.8,2.2,2,pl,.4),22.4*s,43,0);k.put(B,N.screw(2.5,'#2b2d2e'),17.6*s,76.6,0);k.put(B,N.screw(2.5,'#2b2d2e'),26.8*s,37.3,0)}k.put(B,g,0,0,.1);k.part('clip',g,{zoom:9,n:[0,0,1],y:0})
  /* hinge pins */ for(const s of [1,-1]){const c=k.cyl(1.4,.3,steel);c.rotation.y=s*Math.PI/2;k.put(r,c,s*30.1,3,3.6)}}
 /* inside: strip with the hidden keys, battery compartment */
 const ins=new T.Group;r.add(ins);{const q=skin(34.6,x=>lip(x)-.1,11,1.3,k.mat(old?'#202122':'#2a2b2c',{roughness:.75,envMapIntensity:.3,side:2}),16);ins.add(q);k.put(ins,k.box(61.4,.4,15,dk),0,34.6,13.6);k.put(ins,k.box(61,33,.4,'#1b1c1d'),0,18.4,6);
  for(const s of [1,-1])k.put(ins,k.box(1.4,29,11,k.mat('#2a2b2c')),s*29.6,19.6,11.6);k.put(ins,k.box(60,1,9,'#252627'),0,4.6,10);k.put(ins,k.box(57,1,3.4,'#2b2c2d'),0,19.4,7.8);
  const bat=new T.Group;for(const y of [27,12]){const n=6,P=[];for(let i=0;i<=n*14;i++){const a=i/14*2*Math.PI,t=i/(n*14),R=4.6-t*1.4;P.push([-28+t*7,y+R*Math.cos(a),13.6+R*Math.sin(a)])}bat.add(k.cable(P,.32,steel));k.put(bat,k.box(.4,9,8,steel),28.6,y,13.4)}ins.add(bat);k.part('batt',bat,{zoom:9,n:[0,0,1]});
  const key=(id,x)=>{const g=new T.Group;g.add(k.ring(3.1,2.6,.3,dk));g.add(k.cyl(2.6,1.2,k.mat('#5d6264',{roughness:.7,envMapIntensity:.25})));k.put(ins,g,x,40.7,surf(x,40.7)-1.3);k.part(id,g,{zoom:7,n:[0,0,1],press:.5})};key(o.iem?'esc':'power',-25.4);key('set',21.4);
  const w=new T.Group;w.add(k.rbox(5.4,2.8,.2,.6,'#160d12',.02));k.put(ins,w,-17,41,surf(-17,41)-1.25);k.part('ir',w,{zoom:7,n:[0,0,1]})}
 k.extra('open',ins);
 /* lid */
 const lid=()=>{const g=new T.Group;g.add(skin(1.6,lip,11.5,.0,pl));g.add(skin(1.8,x=>lip(x)-.02,11.5,1.1,k.mat('#2c2d2f',{roughness:.8,envMapIntensity:.25,side:2})));{/* rim between the outer and inner skin */const a=[],b=[],H=half(40,11.5),I=half(40,11.5,1.1);H.forEach(([x],j)=>{const y=lip(x),p=half(y,11.5)[j],q=half(y,11.5,1.1)[j];a.push([p[0],y,p[1]]);b.push([q[0],y-.02,q[1]])});g.add(grid([a,b],pl))}return g};
 const l0=lid();{const t=k.text(o.tag??'ew G4',{h:2.1,w:500,color:'#d7dadb'});k.put(l0,t,.8,18.9,surf(0,18.9)+.08)}r.add(l0);k.extra('open',l0,true);
 const l1=lid();for(const [x,y] of [[-4,12],[4,24]])k.put(l1,k.box(14,2.4,3,'#3a3c3e'),x,y,surf(x,y)-2.4);const h=new T.Group;h.position.set(0,3,3.6);l1.position.set(0,-3,-3.6);h.add(l1);h.rotation.x=1.95;r.add(h);k.extra('open',h);k.part('lid',h,{zoom:12,n:[0,0,1]});
 return r}
function txIcon4(k,s,r,c){const T=k.T,q=r*.5;return k.mesh(new T.ShapeGeometry(k.shape(s=='u'?[[-q,-q*.7],[q,-q*.7],[0,q]]:[[-q,q*.7],[q,q*.7],[0,-q]])),new T.MeshBasicMaterial({color:c,side:2}))}
let PK0={led:{on:'red'}};
