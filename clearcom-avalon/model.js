/* Clear-Com Avalon IP Station, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 43.2 x 353.1 mm.
   Case, rack ears, sides and power inlets are the same as on the Arcadia Central Station and FreeSpeak Edge base (compared picture by picture), so this model starts from that one.
   Front and network side of the rear are measured from Clear-Com's front, angled and rear photos of the Avalon. x from the centre, y from half height. */
function buildAvalon(k){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),K=.06927;
 const lx=p=>-241.3+p*K,ly=p=>(333-p)*K,qx=p=>241.3-(1900-p)*K,qy=p=>(998-p)*K,R=.07989,Y=.0811;
 const ax=p=>-220+p*R,ay=p=>(278-p)*Y,bx=p=>-77.1+p*R,by=p=>(853-p)*Y,cx=p=>68.2+p*R,cy=p=>(1427-p)*Y;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.36),envMapIntensity:o.metalness>.5?.8:.06,roughness:.95,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#c9c5ba')=>mat(c,{metalness:.85,roughness:.3}),BL='#35465f',CS='#2c394b',DK=()=>mat('#0f1113',{roughness:1,envMapIntensity:.03}),blk=()=>mat('#040505',{roughness:1,envMapIntensity:.03}),ink='#e9edf0';
 /* front face of the panel at z = 0 of F; tabs stand 10 mm forward; rear panel at 343.1 mm behind it */
 const F=k.group(null,0,0,m(166.5)),B=k.group(null,0,0,m(166.5-343.1));B.rotation.y=Math.PI;
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(pts,mt,n=40)=>k.mesh(b.lathe(pts,n),mt),txt=(g,t,x,y,h,o={})=>{const q=k.text(t,{h:m(h),color:ink,w:700,...o});if(o.r)q.rotation.z=o.r;return at(g,q,x,y,o.z??.12)};
 const pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const soft=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=(u,v)=>{const l=Math.min(r,d(u,v)*.45)/d(u,v);return [u[0]+(v[0]-u[0])*l,u[1]+(v[1]-u[1])*l]},A=f(p,q),C=f(p,e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(...p,...C)});s.closePath();return s};
 const hole=(s,x,y,r)=>{const c=new T.Path;c.absarc(m(x),m(y),m(r),0,Math.PI*2);s.holes.push(c)};
 const flat=(shapes,mt)=>k.mesh(new T.ShapeGeometry(shapes),mt);
 const lit=(o,f)=>{const ms=[];o.traverse(q=>q.isMesh&&ms.push(q));k.screens.push(s=>{const c=f(s);ms.forEach(q=>{const u=q.userData;u.c0??=q.material.color.clone();q.material.color.copy(c?lin(c).multiplyScalar(.25):u.c0);q.material.emissive.copy(lin(c||'#000000'));q.material.emissiveIntensity=c?.75:0})})};

 /* ---- case ---- */
 {const c=k.box(m(439),m(43.2),m(319),mat(CS));at(k.scene,c,0,0,166.5-16-159.5);const t=k.box(m(438.6),m(.3),m(334),mat('#161a20',{roughness:1,envMapIntensity:.02}));at(k.scene,t,0,21.6,166.5-2.5-167);
  const e=k.frame(m(440),m(43.2),m(6),m(1.3),m(.8),mat(CS));at(B,e,0,0,-6);at(B,k.box(m(437.4),m(40.6),m(.8),DK()),0,0,-2.6)}
 /* top cover screws near the front and rear edge */
 for(const x of [-205,-103,0,103,205])for(const z of [-9,-334]){const q=k.cyl(m(2),m(.35),mat('#2a3440'));q.rotation.x=-Math.PI/2;at(F,q,x,21.6,z)}

 /* ---- front: four plates with V-shaped grooves between them ---- */
 {const c=k.shape([[-219.3,-21.6],[219.3,-21.6],[219.3,21.6],[-219.3,21.6]].map(p=>p.map(m)));at(F,k.ext(c,m(14.6),mat('#2c384c'),m(.1)),0,0,-16.1)}
 {const V=[[[lx(322),21.4],[lx(1478),21.4],[lx(1386),ly(333)],[lx(1478),-21.4],[lx(322),-21.4]],[[lx(1512),21.4],[lx(1410),ly(333)],[lx(1512),-21.4],[5.3,-21.4],[12.1,ly(333)],[5.3,21.4]],[[7,21.4],[qx(376),21.4],[qx(484),qy(996)],[qx(376),-21.4],[7,-21.4],[13.5,ly(333)]],[[qx(408),21.4],[qx(1576),21.4],[qx(1576),-21.4],[qx(408),-21.4],[qx(502),qy(996)]]];
  for(const p of V)at(F,k.ext(soft(p,1.6),m(1.7),mat(BL),m(.5)),0,0,-1.7)}
 /* ---- rack ears: slots, notches, the bent grip and the side plate with three screws ---- */
 for(const s of [-1,1]){const X=p=>s*(241.3-p*K),o=[[322,20],[70,12],[34,28],[19,62],[19,160],[38,192],[38,450],[19,482],[19,580],[34,618],[70,634],[322,634]].map(([x,y])=>[X(x),ly(y)]),sh=soft(o,2);
  for(const y of [95,549]){const c=new T.Path,x0=m(X(140)),y0=m(ly(y)),w=m(1.8),r=m(3.65);c.moveTo(x0-w,y0-r);c.lineTo(x0+w,y0-r);c.absarc(x0+w,y0,r,-Math.PI/2,Math.PI/2);c.lineTo(x0-w,y0+r);c.absarc(x0-w,y0,r,Math.PI/2,Math.PI*1.5);sh.holes.push(c)}
  at(F,k.ext(sh,m(3.2),mat('#2f3d52'),m(.4)),0,0,-3.4);
  /* half-round dish that bends forward into the grip */
  const h=8.9,n=18,rings=[];for(let i=0;i<=8;i++){const t=i/8,a=t*Math.PI/2,dx=8.4*(1-Math.sin(a)),z=10*(1-Math.cos(a)),y=h*Math.sqrt(Math.max(0,1-Math.pow(dx/8.4,2)));rings.push([dx,z,y])}
  const v=[],id=[];rings.forEach(([dx,z,y])=>{for(let j=0;j<=n;j++)v.push(m(s*(241.3-dx)),m(-.4+y*(1-2*j/n)),m(z+.05))});for(let i=0;i<8;i++)for(let j=0;j<n;j++){const p=i*(n+1)+j,q=p+n+1;id.push(p,p+1,q,q,p+1,q+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();at(F,k.mesh(g,mat('#2f3d52')),0,0,0);
  at(F,k.box(m(1.8),m(17.8),m(12),mat('#2f3d52')),s*240.4,-.4,4);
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
 txt(F,'Avalon',-215.7,17,3.6,{w:600,align:'left'});
 {const g=k.group(F,-m(175),-m(11.2),0);g.add(k.rbox(m(13.4),m(6.2),m(.12),m(.5),mat('#33415a'),0));const f=k.box(m(12.4),m(5.2),m(.2),blk());f.position.z=m(.12);g.add(f);const t=k.box(m(10.6),m(1.9),m(.4),mat('#2e3338'));t.position.set(0,m(.5),m(.3));g.add(t);k.part('usb',g,{zoom:7});txt(F,'USB',-175,-17,2.9)}
 const led=(p,x,y,f,c='#4a4a44')=>{const g=k.group(p,m(x),m(y),0);g.add(k.ring(m(1.8),m(1.55),m(.15),blk()));const l=turn([[1.55,0],[1.5,.5],[.9,.9],[0,1.05]],mat(c),20);g.add(l);if(f)lit(l,f);return g};
 {const g=k.group(F,-m(164.3),-m(6.8),0);led(g,0,2.6,s=>s.stat=='off'?null:'#8be01a');led(g,0,-2.5);k.part('psuled',g,{zoom:7});txt(F,'1',-161.3,-4.2,2.7);txt(F,'2',-161.3,-9.4,2.7);txt(F,'PSU',-163.4,-13.8,2.9)}
 /* ---- knob: round foot and a cap with three scoops ---- */
 const knob=(id,x,y,r=6.1)=>{const g=k.group(F,m(x),m(y),0),q=new T.Group;g.add(q);q.add(turn([[r,.2],[r,2.6],[r-.4,3.2],[0,3.2]],mat('#3f4e66'),48));const s=new T.Shape,n=90,R0=r-.35,D=r*1.3,rs=r*.72;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;let d=R0;for(let j=0;j<3;j++){const t=a-(-Math.PI/2+j*Math.PI*2/3),c=D*Math.cos(t),e=rs*rs-D*D*Math.sin(t)**2;if(c>0&&e>0)d=Math.min(d,c-Math.sqrt(e))}s[i?'lineTo':'moveTo'](m(d*Math.cos(a)),m(d*Math.sin(a)))}
  const cp=k.ext(s,m(6.6),mat('#46566f'),m(.9));cp.position.z=m(3);q.add(cp);k.part(id,g,{turn:1,press:1,zoom:7})};
 knob('knob',-11.3,-4.8);
 /* ---- display ---- */
 {const g=k.group(F,m(-71.3),m(-.2),0);g.add(k.rbox(m(105.6),m(38.8),m(.35),m(.5),mat('#040506',{roughness:.18}),m(.1)));const sc=k.screen(m(94),m(25.1),1152,(c,w,h,s)=>avScreen(c,w,h,s));sc.position.set(m(.5),m(3.4),m(.4));g.add(sc);k.part('disp',g,{zoom:8})}
 {const g=k.group(F,m(.3),m(-7.9),m(.02));g.add(k.cyl(m(.75),m(.06),blk()));k.part('pin',g,{zoom:4})}
 /* ---- right plate: status light ---- */
 {const g=led(F,189.9,-9.5,s=>s.stat=='off'?null:s.stat=='boot'?'#2f6a24':s.stat=='slow'&&s.dark||s.stat=='fast'&&s.dark?null:'#46e01e','#3d4a33');k.part('status',g,{zoom:6});txt(F,'STATUS',189.9,-14.3,2.9)}

 /* ==== rear ==== */
 const Z=-1.75,tR=(t,x,y,h=2.9,o)=>txt(B,t,x,y,h,{z:-1.7,...o}),add=(id,o,x,y,zm=6)=>{const g=k.group(B,m(x),m(y),m(Z));g.add(o);k.part(id,g,{n:[0,0,1],zoom:zm});return g},bar=(x,y,w,h)=>at(B,k.box(m(w),m(h),m(.05),mat(ink)),x,y,-1.7);
 tR('100-240V 160W 50-60Hz',ax(140),ay(276),2.4,{r:Math.PI/2});tR('PSU 1',ax(327),ay(486));tR('PSU 2',ax(681),ay(461));tR('12V      12A',ax(562),ay(332),2.6,{r:Math.PI/2});bar(ax(556),ay(330),.35,3.6);for(const d of [-1.3,0,1.3])bar(ax(569),ay(330)+d,.35,.9);
 {const g=new T.Group;g.add(k.rbox(m(23.6),m(30),m(1),m(1.6),mat('#1b1e22'),m(.3)));const O=[[-9,8],[-5,12.8],[8.6,12.8],[8.6,-12.8],[-5,-12.8],[-9,-8]],w=soft(O.map(([x,y])=>[x*1.13,y*1.08]),1.4),h=new T.Path;pts(O).forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));h.closePath();w.holes.push(h);const c=k.ext(w,m(1.4),mat('#20242a'),m(.3));c.position.z=m(1);g.add(c);const f=flat([k.shape(pts(O))],blk());f.position.z=m(1.05);g.add(f);
  for(const [x,y] of [[-.6,0],[4,7.3],[4,-7]]){const q=k.box(m(5),m(1.9),m(1),steel());q.position.set(m(x),m(y),m(1.6));g.add(q)}add('ac',g,ax(328),ay(280))}
 {const g=new T.Group;g.add(turn([[3.3,0],[3.3,1.2],[2.7,1.9],[0,2.1]],steel(),32));for(const r of [0,Math.PI/2]){const q=k.box(m(2.8),m(.6),m(.15),mat('#3b4042'));q.rotation.z=r;q.position.z=m(2.1);g.add(q)}add('ground',g,ax(675),ay(128));bar(ax(588),ay(123),.6,4.4);for(const [y,w] of [[155,7],[170,4.6],[185,2.4]])bar(ax(588),ay(y),w,.55)}
 {const g=new T.Group;g.add(k.cyl(m(6.8),m(.6),blk()));g.add(turn([[6.1,.4],[6.1,2],[5.5,2],[5.4,.6]],steel(),44));const c=k.cyl(m(5.3),m(.5),mat('#15181b'));c.position.z=m(.5);g.add(c);for(const [x,y] of [[-2,1.4],[1.6,1.4],[-2,-1.6],[1.6,-1.6]]){const q=k.cyl(m(.95),m(.1),blk());q.position.set(m(x),m(y),m(1));g.add(q);const r=k.ring(m(1.25),m(.95),m(.14),steel('#8a8d8f'));r.position.set(m(x),m(y),m(1));g.add(r)}for(const x of [0]){const n=k.box(m(2.2),m(1.3),m(.9),mat('#15181b'));n.position.set(m(x),m(4.9),m(1.4));g.add(n)}add('dc',g,ax(683),ay(333));for(const s of [-1,1]){bar(ax(680)+s*5.8,ay(248),2.8,.7);bar(ax(680)+s*6.9,ay(261),.7,2.6)}}
 const cage=(w,h)=>{const g=new T.Group;g.add(k.rbox(m(w),m(h),m(1.4),m(.4),steel('#c4c1b6'),m(.15)));return g};
 /* leds: [left, right] colours in the corners next to the latch notch */
 const jack=(flip,leds)=>{const g=new T.Group,sh=[[-5.9,-3.6],[5.9,-3.6],[5.9,2],[3.8,2],[3.8,3.4],[2.2,3.4],[2.2,4.6],[-2.2,4.6],[-2.2,3.4],[-3.8,3.4],[-3.8,2],[-5.9,2]].map(([x,y])=>[x,flip?-y:y]);const f=flat([k.shape(pts(sh))],blk());f.position.z=m(.06);g.add(f);
  g.add(b.merge([...Array(8)].map((_,i)=>[b.bx(.4,2,.2),m((i-3.5)*1.02),m(flip?2.4:-2.4),m(.14)]),mat('#8a7440',{metalness:.7,roughness:.4})));if(leds)leds.forEach((c,i)=>{const l=k.box(m(2.9),m(1.5),m(.3),mat(c));l.position.set(m(i?5:-5),m(flip?-4.6:4.6),m(.16));g.add(l)});return g};
 const pair=(w,leds)=>{const g=cage(w,25.4);for(const s of [1,-1]){const j=jack(s<0,leds);j.position.set(0,m(s*7.3),m(1.4));g.add(j)}return g};
 const sfp=()=>{const g=cage(15.2,25.6);for(const s of [1,-1]){const h=k.box(m(14),m(8.8),m(.1),blk());h.position.set(0,m(s*7.9),m(1.42));g.add(h);const c=k.box(m(5),m(2.4),m(.1),mat('#23282b'));c.position.set(-m(3.6),m(s*7.9-s*.6),m(1.5));g.add(c);const l=k.box(m(5),m(.7),m(.6),steel());l.position.set(0,m(s*2.9),m(1.7));g.add(l)}
  for(const [x,d] of [[-4.6,-1],[4.6,1]]){const t=flat([k.shape(pts([[x-.9,-d*1.2],[x+.9,-d*1.2],[x,d*1.2]]))],mat('#33383c'));t.position.z=m(1.46);g.add(t)}return g};
 /* right side of the rear: name, serial label (left blank), two RJ45 and two module ports */
 tR('Avalon',137.5,.5,3.6,{w:600});at(B,k.rbox(m(31.6),m(7),m(.15),m(.8),mat('#e3ecef'),0),137,-12.6,Z);
 add('lan',pair(17.8,['#1f8a45','#b39a1c']),174.8,.9,7);add('lansfp',sfp(),194.5,1.4,7);
 tR('LAN 1',174.8,16.1,3);tR('LAN 3',194.4,16.1,3);tR('LAN 2',174.4,-14.8,3);tR('LAN 4',194,-14.8,3);
}