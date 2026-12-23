/* Arcadia Central Station, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 43.2 x 353.1 mm (datasheet).
   Placement measured from Clear-Com's front, rear and side pictures and line drawing on the product page.
   lx/ly, qx/qy: left and right part of the front picture. ax, bx, cx + y: three parts of the rear picture (enlarged copies). */
function buildArcadia(k){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),K=.06927;
 const lx=p=>-241.3+p*K,ly=p=>(333-p)*K,qx=p=>241.3-(1900-p)*K,qy=p=>(998-p)*K,R=.07989,Y=.0811;
 const ax=p=>-220+p*R,ay=p=>(278-p)*Y,bx=p=>-77.1+p*R,by=p=>(853-p)*Y,cx=p=>68.2+p*R,cy=p=>(1427-p)*Y;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.36),envMapIntensity:o.metalness>.5?.8:.14,roughness:.8,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#c9c5ba')=>mat(c,{metalness:.85,roughness:.3}),BL='#4b5a72',CS='#43566c',DK=()=>mat('#0f1113',{roughness:1,envMapIntensity:.03}),blk=()=>mat('#040505',{roughness:1,envMapIntensity:.03}),ink='#e9edf0';
 /* front face of the panel at z = 0 of F; tabs stand 10 mm forward; rear panel at 343.1 mm behind it */
 const F=k.group(null,0,0,m(166.5)),B=k.group(null,0,0,m(166.5-343.1));B.rotation.y=Math.PI;
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(pts,mt,n=40)=>k.mesh(b.lathe(pts,n),mt),txt=(g,t,x,y,h,o={})=>{const q=k.text(t,{h:m(h),color:ink,w:700,...o});if(o.r)q.rotation.z=o.r;return at(g,q,x,y,o.z??.12)};
 const pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const soft=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=(u,v)=>{const l=Math.min(r,d(u,v)*.45)/d(u,v);return [u[0]+(v[0]-u[0])*l,u[1]+(v[1]-u[1])*l]},A=f(p,q),C=f(p,e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(...p,...C)});s.closePath();return s};
 const hole=(s,x,y,r)=>{const c=new T.Path;c.absarc(m(x),m(y),m(r),0,Math.PI*2);s.holes.push(c)};
 const flat=(shapes,mt)=>k.mesh(new T.ShapeGeometry(shapes),mt);
 const lit=(o,f)=>{const ms=[];o.traverse(q=>q.isMesh&&ms.push(q));k.screens.push(s=>{const c=f(s);ms.forEach(q=>{const u=q.userData;u.c0??=q.material.color.clone();q.material.color.copy(c?lin(c):u.c0);q.material.emissive.copy(lin(c||'#000000'));q.material.emissiveIntensity=c?.55:0})})};

 /* ---- case ---- */
 {const c=k.box(m(439),m(43.2),m(319),mat(CS));at(k.scene,c,0,0,166.5-16-159.5);
  const e=k.frame(m(440),m(43.2),m(6),m(1.3),m(.8),mat(CS));at(B,e,0,0,-6);at(B,k.box(m(437.4),m(40.6),m(.8),DK()),0,0,-2.6)}
 /* top cover screws near the front and rear edge */
 for(const x of [-205,-103,0,103,205])for(const z of [-9,-334]){const q=k.cyl(m(2),m(.35),mat('#2a3440'));q.rotation.x=-Math.PI/2;at(F,q,x,21.6,z)}

 /* ---- front: three plates with a V-shaped groove between them ---- */
 const HX=lx(563),HY=ly(330);
 {const c=k.shape([[-219.3,-21.6],[219.3,-21.6],[219.3,21.6],[-219.3,21.6]].map(p=>p.map(m)));hole(c,HX,HY,11.8);hole(c,lx(945),ly(195),7.7);at(F,k.ext(c,m(14.6),mat('#34425a'),m(.1)),0,0,-16.1)}
 {const L=soft([[lx(322),21.4],[lx(1478),21.4],[lx(1386),ly(333)],[lx(1478),-21.4],[lx(322),-21.4]],1.6);hole(L,HX,HY,11.8);hole(L,lx(945),ly(195),7.7);at(F,k.ext(L,m(1.7),mat(BL),m(.5)),0,0,-1.7);
  const M=soft([[lx(1512),21.4],[lx(1410),ly(333)],[lx(1512),-21.4],[qx(376),-21.4],[qx(484),qy(996)],[qx(376),21.4]],1.6);at(F,k.ext(M,m(1.7),mat(BL),m(.5)),0,0,-1.7);
  const Q=soft([[qx(408),21.4],[qx(1576),21.4],[qx(1576),-21.4],[qx(408),-21.4],[qx(502),qy(996)]],1.6);at(F,k.ext(Q,m(1.7),mat(BL),m(.5)),0,0,-1.7)}
 /* ---- rack ears: slots, notches, the bent grip and the side plate with three screws ---- */
 for(const s of [-1,1]){const X=p=>s*(241.3-p*K),o=[[322,20],[70,12],[34,28],[19,62],[19,160],[38,192],[38,450],[19,482],[19,580],[34,618],[70,634],[322,634]].map(([x,y])=>[X(x),ly(y)]),sh=soft(o,2);
  for(const y of [95,549]){const c=new T.Path,x0=m(X(140)),y0=m(ly(y)),w=m(1.8),r=m(3.65);c.moveTo(x0-w,y0-r);c.lineTo(x0+w,y0-r);c.absarc(x0+w,y0,r,-Math.PI/2,Math.PI/2);c.lineTo(x0-w,y0+r);c.absarc(x0-w,y0,r,Math.PI/2,Math.PI*1.5);sh.holes.push(c)}
  at(F,k.ext(sh,m(3.2),mat('#445268'),m(.4)),0,0,-3.4);
  /* half-round dish that bends forward into the grip */
  const h=8.9,n=18,rings=[];for(let i=0;i<=8;i++){const t=i/8,a=t*Math.PI/2,dx=8.4*(1-Math.sin(a)),z=10*(1-Math.cos(a)),y=h*Math.sqrt(Math.max(0,1-Math.pow(dx/8.4,2)));rings.push([dx,z,y])}
  const v=[],id=[];rings.forEach(([dx,z,y])=>{for(let j=0;j<=n;j++)v.push(m(s*(241.3-dx)),m(-.4+y*(1-2*j/n)),m(z+.05))});for(let i=0;i<8;i++)for(let j=0;j<n;j++){const p=i*(n+1)+j,q=p+n+1;id.push(p,p+1,q,q,p+1,q+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();at(F,k.mesh(g,mat('#445268')),0,0,0);
  at(F,k.box(m(1.8),m(17.8),m(12),mat('#445268')),s*240.4,-.4,4);
  /* side plate */
  const E=k.group(k.scene,m(s*219.5),0,m(166.5));E.rotation.y=s*Math.PI/2;const p=soft([[0,21.3],[47,21.3],[47,-21.3],[0,-21.3]],3),pl=k.ext(p,m(1.7),mat(CS),m(.3));if(s<0)pl.rotation.y=Math.PI,pl.position.z=m(1.7);E.add(pl);
  for(const [x,y,r] of [[38.3,14.3,4],[38.3,-14.7,4],[24,0,4]]){const q=k.group(E,m(s*x),m(y),m(1.7));q.add(turn([[r,0],[r,.4],[2.2,.7],[1.5,.2],[0,.2]],mat('#23272c',{roughness:.4}),28))}
  /* threaded holes for a rear support */
  for(const y of [10.7,-10.9]){const q=k.group(E,m(s>0?334.6:-334.6),m(y),m(.05));q.add(k.ring(m(2.1),m(1.4),m(.2),steel()));q.add(k.cyl(m(1.4),m(.1),blk()))}
  /* air holes: 43 columns of hexagons on the left, four fan openings on the right */
  const hx=(x,y)=>k.shape([...Array(6)].map((_,i)=>[m(x+2.78*Math.cos(i*Math.PI/3)),m(y+2.78*Math.sin(i*Math.PI/3))])),A=[],PY=5.75;
  if(s<0){for(let i=0;i<43;i++){const x=-273.4+i*5.21,e=i%2;for(let j=0;j<(e?4:3);j++)A.push(hx(x,3.25+(e?1.5-j:1-j)*PY))}const f=flat(A,blk());f.position.z=m(.12);E.add(f);
   for(const [x,y] of [[-314.2,-15.1],[-175.4,-14.9]]){const q=k.group(E,m(x),m(y),m(.02));q.add(turn([[2.9,0],[2.9,.5],[2.2,1.1],[1.2,1.2],[1,.6],[0,.6]],mat('#22272c',{roughness:.4}),24))}}
  else{const pn=k.rbox(m(229),m(43),m(.5),m(.8),mat(CS),m(.1));pn.position.set(m((1038.5-60)*.1867),0,m(.2));E.add(pn);
   for(const c of [597,825,1250,1478]){const x0=(c-60)*.1867;const fan=k.cyl(m(12),m(.05),mat('#3a4046'));[3,4,5,6,5,4,3].forEach((n,i)=>{for(let j=0;j<n;j++)A.push(hx(x0+(i-3)*5.23,((n-1)/2-j)*PY))})}
   const f=flat(A,blk());f.position.z=m(.76);E.add(f);
   const D=[];for(const c of [597,825,1250,1478]){const x0=(c-60)*.1867;[2,3,4,3,2].forEach((n,i)=>{for(let j=0;j<n;j++)D.push(hx(x0+(i-2)*5.23,((n-1)/2-j)*PY))})}const d=flat(D,mat('#2d3237'));d.position.z=m(.8);E.add(d);
   for(const [px,py] of [[453,288],[1037,292],[1623,294],[453,466],[1037,466],[1618,467],[1745,458]]){const q=k.group(E,m((px-60)*.1867),m((380-py)*.1838),m(px>1700?.02:.7));q.add(turn([[2.6,0],[2.6,.5],[2,1.1],[1.2,1.2],[1,.6],[0,.6]],mat('#22272c',{roughness:.4}),24))}}}

 /* ---- front, left plate ---- */
 txt(F,'Arcadia',lx(490),ly(90),3.6,{w:600});
 {const g=k.group(F,m(HX),m(HY),0);g.add(turn([[8.3,-13],[8.3,.6],[8.8,1.3],[10,1.6],[11,1.5],[11.5,1],[11.6,0]],steel('#c9c6bd'),64));const f=k.cyl(m(8.2),m(.4),blk());f.position.z=-m(10);g.add(f);
  for(const [x,y] of [[-3.5,-.1],[3.7,-.1],[-2.5,-4.2],[2.7,-4.2]]){const q=turn([[1.05,0],[1.05,6.5],[.7,7.4],[0,7.6]],steel(),18);q.position.set(m(x),m(y),-m(9.6));g.add(q)}const tab=k.box(m(8.4),m(2.4),m(8),blk());tab.position.set(m(.2),m(6.9),-m(5.5));g.add(tab);const kw=turn([[1.5,-10],[1.5,.4],[0,.4]],blk(),18);kw.position.set(m(6),m(6.4),m(.4));g.add(kw);k.part('headset',g,{zoom:7});txt(F,'HEADSET',HX-.2,ly(546),2.9)}
 {const g=k.group(F,m(lx(945)),m(ly(195)),0);g.add(turn([[5.8,-9],[5.8,.2],[7.6,.2],[7.7,0]],blk(),48));g.add(turn([[4.3,-8],[4.5,.4],[4.9,.9],[5.5,.9],[5.8,.3],[5.8,0]],steel('#d9d9d6'),48));for(const z of [-2,-3.6,-5.2]){const q=k.ring(m(4.5),m(4.1),m(.5),steel('#8a8d8f'));q.position.z=m(z);g.add(q)}const f=k.cyl(m(5.7),m(.3),blk());f.position.z=-m(9);g.add(f);k.part('gmic',g,{zoom:7});txt(F,'MIC',lx(944),ly(357),2.9)}
 {const g=k.group(F,m(lx(945)),m(ly(481)),0);g.add(k.rbox(m(13.4),m(6.2),m(.12),m(.5),mat('#33415a'),0));const f=k.box(m(12.4),m(5.2),m(.2),blk());f.position.z=m(.12);g.add(f);const t=k.box(m(10.6),m(1.9),m(.4),mat('#2e3338'));t.position.set(0,m(.5),m(.3));g.add(t);k.part('usb',g,{zoom:7});txt(F,'USB',lx(942),ly(567),2.9)}
 const led=(p,x,y,f,c='#4a4a44')=>{const g=k.group(p,m(x),m(y),0);g.add(k.ring(m(1.8),m(1.55),m(.15),blk()));const l=turn([[1.55,0],[1.5,.5],[.9,.9],[0,1.05]],mat(c),20);g.add(l);if(f)lit(l,f);return g};
 {const g=k.group(F,m(lx(1100)),m(ly(425)),0);led(g,0,ly(388)-ly(425));led(g,0,ly(462)-ly(425));k.part('psuled',g,{zoom:7});txt(F,'1',lx(1146),ly(388),2.9);txt(F,'2',lx(1146),ly(461),2.9);txt(F,'PSU',lx(1115),ly(516),2.9)}
 const key=(id,a,label)=>{const P=a.map(([x,y])=>[lx(x),ly(y)]),c0=P.reduce((q,p)=>q+p[0],0)/4,c1=P.reduce((q,p)=>q+p[1],0)/4,q=P.map(([x,y])=>[x-c0,y-c1]);at(F,k.ext(soft(q.map(([x,y])=>[x*1.05,y*1.09]),1.7),m(.12),mat('#27303c'),0),c0,c1,.02);
  const g=k.group(F,m(c0),m(c1),0);g.add(k.ext(soft(q,1.6),m(1.7),mat('#ccd8de',{roughness:.5}),m(.4)));const t=k.text(label,{h:m(2.9),color:'#2a3038',w:700});t.position.z=m(1.8);g.add(t);k.part(id,g,{press:1,zoom:7})};
 key('mic',[[1255,72],[1452,72],[1424,183],[1227,183]],'MIC');key('hdst',[[1210,210],[1398,210],[1369,319],[1181,319]],'HDST');key('menu',[[1181,346],[1369,346],[1398,456],[1210,456]],'MENU');key('fn',[[1228,487],[1422,487],[1450,597],[1254,597]],'Fn');

 /* ---- knobs: round foot and a cap with three scoops ---- */
 const knob=(id,x,y,r=6.1)=>{const g=k.group(F,m(x),m(y),0),q=new T.Group;g.add(q);q.add(turn([[r,.2],[r,2.6],[r-.4,3.2],[0,3.2]],mat('#56667e'),48));const s=new T.Shape,n=90,R0=r-.35,D=r*1.3,rs=r*.72;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;let d=R0;for(let j=0;j<3;j++){const t=a-(-Math.PI/2+j*Math.PI*2/3),c=D*Math.cos(t),e=rs*rs-D*D*Math.sin(t)**2;if(c>0&&e>0)d=Math.min(d,c-Math.sqrt(e))}s[i?'lineTo':'moveTo'](m(d*Math.cos(a)),m(d*Math.sin(a)))}
  const cp=k.ext(s,m(6.6),mat('#5d6e87'),m(.9));cp.position.z=m(3);q.add(cp);k.part(id,g,{turn:1,press:1,zoom:7})};
 [-131.3,-10.8,12.1,132.6].forEach((x,i)=>knob('knob'+(i+1),x,-4.8));knob('main',201.2,-4.5,6.7);
 /* ---- touchscreens ---- */
 [[-70.5,'disp1'],[72,'disp2']].forEach(([x,id],i)=>{const g=k.group(F,m(x),0,0);g.add(k.rbox(m(104.6),m(36.6),m(.35),m(.5),mat('#040506',{roughness:.18}),m(.1)));const sc=k.screen(m(94),m(24.6),1152,(c,w,h,s)=>arcScreen(c,w,h,{mode:'key',v:[.19,.33,.67,.92],...s},i));sc.position.set(m(.2),m(3.2),m(.4));g.add(sc);k.part(id,g,{zoom:8})});
 {const g=k.group(F,m(.4),m(-7.9),m(.02));g.add(k.cyl(m(.75),m(.06),blk()));k.part('pin',g,{zoom:4})}
 /* ---- right plate: speaker slots, volume lights ---- */
 {const X=p=>p*.06091+129.61-.6,Yg=p=>23.28-(p-613)*.06091+.4,s=[],P=a=>s.push(k.shape(pts(a.map(([x,y])=>[X(x),Yg(y)])))),W=36;
  for(let i=-1;i<=11;i++){const x0=295+58*i,f=y=>x0+.39*(Math.min(y,1000)-787)-.42*Math.max(0,y-1000),slab=(a,z)=>P([[f(a),a],[f(a)+W,a],[f(z)+W,z],[f(z),z]]),chev=()=>P([[f(955),955],[f(955)+W,955],[f(1000)+W,1000],[f(1083)+W,1083],[f(1083),1083],[f(1000),1000]]);
   if(i==-1){P([[253,830],[281,800],[323,933],[293,933]]);chev()}else if(i==11){P([[933,787],[978,818],[1019,933],[990,933]]);chev()}else if(i%2){slab(787,933);chev()}else{slab(787,873);slab(898,985);slab(1010,1083)}}
  const g=k.group(F,0,0,m(.06));g.add(flat(s,blk()));k.part('speaker',g,{zoom:8})}
 {const g=k.group(F,m(qx(1453)),m(qy(1052)),0);for(const y of [978,1052,1125])led(g,0,qy(y)-qy(1052));k.part('level',g,{zoom:7})}
 {const g=led(F,qx(1160),qy(1127),s=>s.spk===0?null:'#7dff5a','#3d4a33');k.part('spkled',g,{zoom:6});txt(F,'SPEAKER',qx(1165),qy(1189),2.9)}

 /* ==== rear ==== */
 const Z=-1.75,tR=(t,x,y,h=2.9,o)=>txt(B,t,x,y,h,{z:-1.7,...o}),add=(id,o,x,y,zm=6)=>{const g=k.group(B,m(x),m(y),m(Z));g.add(o);k.part(id,g,{n:[0,0,1],zoom:zm});return g},bar=(x,y,w,h)=>at(B,k.box(m(w),m(h),m(.05),mat(ink)),x,y,-1.7);
 tR('100-240V 160W 50-60Hz',ax(140),ay(276),2.4,{r:Math.PI/2});tR('PSU 1',ax(327),ay(486));tR('PSU 2',ax(681),ay(461));tR('12V      12A',ax(562),ay(332),2.6,{r:Math.PI/2});bar(ax(556),ay(330),.35,3.6);for(const d of [-1.3,0,1.3])bar(ax(569),ay(330)+d,.35,.9);
 {const g=new T.Group;g.add(k.rbox(m(23.6),m(30),m(1),m(1.6),mat('#1b1e22'),m(.3)));const O=[[-9,8],[-5,12.8],[8.6,12.8],[8.6,-12.8],[-5,-12.8],[-9,-8]],w=soft(O.map(([x,y])=>[x*1.13,y*1.08]),1.4),h=new T.Path;pts(O).forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));h.closePath();w.holes.push(h);const c=k.ext(w,m(1.4),mat('#20242a'),m(.3));c.position.z=m(1);g.add(c);const f=flat([k.shape(pts(O))],blk());f.position.z=m(1.05);g.add(f);
  for(const [x,y] of [[-.6,0],[4,7.3],[4,-7]]){const q=k.box(m(5),m(1.9),m(1),steel());q.position.set(m(x),m(y),m(1.6));g.add(q)}add('ac',g,ax(328),ay(280))}
 {const g=new T.Group;g.add(turn([[3.3,0],[3.3,1.2],[2.7,1.9],[0,2.1]],steel(),32));for(const r of [0,Math.PI/2]){const q=k.box(m(2.8),m(.6),m(.15),mat('#3b4042'));q.rotation.z=r;q.position.z=m(2.1);g.add(q)}add('ground',g,ax(675),ay(128));bar(ax(588),ay(123),.6,4.4);for(const [y,w] of [[155,7],[170,4.6],[185,2.4]])bar(ax(588),ay(y),w,.55)}
 {const g=new T.Group;g.add(k.cyl(m(6.8),m(.6),blk()));g.add(turn([[6.1,.4],[6.1,2],[5.5,2],[5.4,.6]],steel(),44));const c=k.cyl(m(5.3),m(.5),mat('#15181b'));c.position.z=m(.5);g.add(c);for(const [x,y] of [[-2,1.4],[1.6,1.4],[-2,-1.6],[1.6,-1.6]]){const q=k.cyl(m(.95),m(.1),blk());q.position.set(m(x),m(y),m(1));g.add(q);const r=k.ring(m(1.25),m(.95),m(.14),steel('#8a8d8f'));r.position.set(m(x),m(y),m(1));g.add(r)}for(const x of [0]){const n=k.box(m(2.2),m(1.3),m(.9),mat('#15181b'));n.position.set(m(x),m(4.9),m(1.4));g.add(n)}add('dc',g,ax(683),ay(333));for(const s of [-1,1]){bar(ax(680)+s*5.8,ay(248),2.8,.7);bar(ax(680)+s*6.9,ay(261),.7,2.6)}}
 [147,345].forEach((y,i)=>{const g=new T.Group,sh=(w,h,c)=>soft([[-w/2,h/2],[w/2,h/2],[w/2-c,-h/2],[-w/2+c,-h/2]],1.8);g.add(k.ext(sh(20.8,11.4,1.4),m(1),steel(),m(.25)));const u=k.ext(sh(17.4,8.6,1.4),m(5),steel('#d6d6d2'),m(.3));u.position.z=m(1);g.add(u);const f=flat([sh(15.4,7,1.3)],mat('#1d1f21'));f.position.z=m(6.06);g.add(f);
  g.add(b.merge([...Array(9)].map((_,i)=>[b.bx(1,1,.12),m(i<5?(i-2)*2.77:(i-5-1.5)*2.77),m(i<5?1.42:-1.42),m(6.1)]),mat('#000000')));for(const x of [-12.5,12.5]){const n=k.cyl(m(2.7),m(4.4),steel(),{seg:6});n.position.x=m(x);g.add(n);const h=k.cyl(m(1.4),m(.1),blk());h.position.set(m(x),0,m(4.4));g.add(h)}add('gpio',g,ax(1012),ay(y),7);tR('GPIO '+(i+1),ax(1017),ay(i?459:245),3)});
 const scr=(g,x,y)=>{const q=k.group(g,m(x),m(y),0);q.add(turn([[1.9,0],[1.9,.4],[1.4,1],[0,1.1]],mat('#5b6064',{metalness:.6,roughness:.4}),24));for(const r of [.4,.4+Math.PI/2]){const z=k.box(m(1.6),m(.4),m(.1),blk());z.rotation.z=r;z.position.z=m(1.1);q.add(z)}};
 const fem=()=>{const g=new T.Group;g.add(turn([[10.9,0],[10.9,1.6],[10.2,2.2],[9.6,2.2],[9.4,1]],steel(),56));g.add(turn([[9.4,.5],[7.6,.5],[7.5,1.7],[0,1.7]],mat('#2a2d31'),44));for(const [x,y] of [[-4.1,0],[4.1,0],[0,-4.1]]){const h=k.cyl(m(1.35),m(.08),mat('#000000'));h.position.set(m(x),m(y),m(1.7));g.add(h)}
  const t=k.ext(soft([[-5,3.2],[5,3.2],[3.9,-3],[-3.9,-3]],2.6),m(1.6),steel('#d6d6d2'),m(.4));t.position.set(0,m(14.4),m(1));g.add(t);const w=k.text('PUSH',{h:m(2.3),color:'#4a5054'});w.position.set(0,m(13.4),m(2.7));g.add(w);scr(g,-10,10.3);scr(g,10.2,-9.9);return g};
 [['A',ax(1380),0],['B',ax(1697),0],['C',bx(228),0],['D',bx(540),0]].forEach(([n,x])=>{add('twowire',fem(),x,.7,9);tR(n,x+9,ay(127),3);const g=new T.Group;g.add(k.ring(m(1.8),m(1.45),m(.1),mat('#30363b')));g.add(k.cyl(m(1.45),m(.06),blk()));add('twled',g,x-3.6,ay(465),5)});tR('2-WIRE',bx(66),by(1030),3);
 const cage=(w,h)=>{const g=new T.Group;g.add(k.rbox(m(w),m(h),m(1.4),m(.4),steel('#c4c1b6'),m(.15)));return g};
 /* leds: [left, right] colours in the corners next to the latch notch */
 const jack=(flip,leds)=>{const g=new T.Group,sh=[[-5.9,-3.6],[5.9,-3.6],[5.9,2],[3.8,2],[3.8,3.4],[2.2,3.4],[2.2,4.6],[-2.2,4.6],[-2.2,3.4],[-3.8,3.4],[-3.8,2],[-5.9,2]].map(([x,y])=>[x,flip?-y:y]);const f=flat([k.shape(pts(sh))],blk());f.position.z=m(.06);g.add(f);
  g.add(b.merge([...Array(8)].map((_,i)=>[b.bx(.4,2,.2),m((i-3.5)*1.02),m(flip?2.4:-2.4),m(.14)]),mat('#8a7440',{metalness:.7,roughness:.4})));if(leds)leds.forEach((c,i)=>{const l=k.box(m(2.9),m(1.5),m(.3),mat(c));l.position.set(m(i?5:-5),m(flip?-4.6:4.6),m(.16));g.add(l)});return g};
 const pair=(w,leds)=>{const g=cage(w,25.4);for(const s of [1,-1]){const j=jack(s<0,leds);j.position.set(0,m(s*7.3),m(1.4));g.add(j)}return g};
 const sfp=()=>{const g=cage(15.2,25.6);for(const s of [1,-1]){const h=k.box(m(14),m(8.8),m(.1),blk());h.position.set(0,m(s*7.9),m(1.42));g.add(h);const c=k.box(m(5),m(2.4),m(.1),mat('#23282b'));c.position.set(-m(3.6),m(s*7.9-s*.6),m(1.5));g.add(c);const l=k.box(m(5),m(.7),m(.6),steel());l.position.set(0,m(s*2.9),m(1.7));g.add(l)}
  for(const [x,d] of [[-4.6,-1],[4.6,1]]){const t=flat([k.shape(pts([[x-.9,-d*1.2],[x+.9,-d*1.2],[x,d*1.2]]))],mat('#33383c'));t.position.z=m(1.46);g.add(t)}return g};
 for(const [x,a] of [[928,[1,2,3,4]],[1375,[5,6,7,8]]]){const g=cage(31.8,25.8);for(const [i,q] of [[-1,0],[1,2]])for(const s of [1,-1]){const j=jack(s<0);j.position.set(m(i*6.95),m(s*7.4),m(1.4));if(a[0]==5&&i==1&&s<0){const e=k.group(B,m(bx(x)),m(by(838)),m(Z));e.add(j);k.part('port8',e,{n:[0,0,1],zoom:6})}else g.add(j);tR(String(a[q+(s<0?1:0)]),bx(x)+i*6.95,s>0?by(650):by(1031),3.2)}add('fourwire',g,bx(x),by(838),7)}tR('4-WIRE',bx(1146),by(1031),3);
 tR('Arcadia',68.6,by(853),3.4,{w:600});tR('Central Station',68.6,by(916),3.2,{w:600});at(B,k.rbox(m(33.2),m(6.9),m(.15),m(.8),mat('#e3ecef'),0),68.8,by(1023),Z);
 add('sync',pair(17.8),cx(353),cy(1413),7);tR('SYNC OUT',cx(353),cy(1224),3);tR('SYNC IN',cx(350),cy(1606),3);tR('E1 DECT',cx(348),cy(1641),2);
 add('tcvr',pair(16.8,['#a88a18','#1f8a45']),cx(620),cy(1410),7);add('tcvrsfp',sfp(),cx(874),cy(1411),7);tR('SPL / TCVR 1',cx(738),cy(1224),3);tR('SPL / TCVR 2',cx(735),cy(1606),3);
 add('lan',pair(17.6,['#5f6468','#5f6468']),cx(1310),cy(1409),7);add('lansfp',sfp(),cx(1558),cy(1410),7);tR('LAN 1',cx(1310),cy(1225),3);tR('LAN 2',cx(1305),cy(1607),3);tR('LAN 3',cx(1558),cy(1225),3);tR('LAN 4',cx(1552),cy(1607),3);
}
