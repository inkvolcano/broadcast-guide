/* HelixNet HMS-4X main station, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 44 x 330 mm (user guide, page 257).
   Placement is measured from the vector drawings on page 5 of the datasheet (600 dpi: X, Y front; rx, ry rear), shapes and colours from the photos
   on pages 19, 24 and 27 of the user guide. The rear drawing is narrower than the front one, so its width is brought to that of the front plate. */
function buildHMS(k){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),Q=.16533,X=a=>(a-1595.5)*Q,Y=a=>(280-a)*Q,rx=a=>(a-1600)*.1733,ry=a=>(825-a)*.1654;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.3,roughness:.6,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#c9c8c2')=>mat(c,{metalness:.85,roughness:.32}),NV='#1c274d',blk=()=>mat('#07080a'),ink='#eef1f4',dk='#23272b',HB=43;
 const F=k.group(null,0,0,m(165)),B=k.group(null,0,0,-m(165));B.rotation.y=Math.PI;
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(p,mt,n=40)=>k.mesh(b.lathe(p,n),mt),txt=(g,t,x,y,h,o={})=>at(g,k.text(t,{h:m(h),color:ink,w:600,...o}),x,y,o.z??.12);
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,sm=p=>ccw(p).map(q=>q.map(m));
 const poly=(p,d,mt,bv=0)=>k.plate(sm(p),m(d),mt,m(bv)),lit=(o,f)=>{const ms=[];o.traverse(q=>{if(q.isMesh&&!q.userData.ink)ms.push(q)});k.screens.push(s=>{const c=f(s);for(const q of ms){const u=q.userData;u.c0??=q.material.color.clone();q.material.color.copy(c?lin(c).multiplyScalar(.6):u.c0);q.material.emissive.copy(lin(c||'#000000'));q.material.emissiveIntensity=c?.3:0}})};
 /* rounded box with its own radius on the left (l) and right (r) */
 const rr=(w,h,l,r)=>{const o=[],q=(cx,cy,R,a)=>{for(let i=0;i<=9;i++){const t=a+i/9*Math.PI/2;o.push([cx+R*Math.cos(t),cy+R*Math.sin(t)])}};q(w/2-r,h/2-r,r,0);q(-w/2+l,h/2-l,l,Math.PI/2);q(-w/2+l,-h/2+l,l,Math.PI);q(w/2-r,-h/2+r,r,Math.PI*1.5);return o};
 const hole=(p)=>{const h=new T.Path;ccw(p).slice().reverse().forEach((q,i)=>i?h.lineTo(m(q[0]),m(q[1])):h.moveTo(m(q[0]),m(q[1])));h.closePath();return h},shp=(p,hs=[])=>{const s=k.shape(sm(p));hs.forEach(h=>s.holes.push(hole(h)));return s},mv=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),circ=(r,n=40)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*6.28318),r*Math.sin(i/n*6.28318)]);

 /* ---- case: plain steel, vent slots over the module side ---- */
 const L=X(268),R=X(2923),W=R-L,cx=(L+R)/2;
 {at(k.scene,k.box(m(W-1),m(42.6),m(318),steel('#a9a8a2')),cx,0,-5.5);const v=[];for(let i=0;i<9;i++)v.push([b.bx(1.8,.12,62),m(0),0,0]);
  for(let i=0;i<9;i++){const q=k.rbox(m(58),m(1.9),m(.12),m(.95),mat('#55585a'),0);q.rotation.x=-Math.PI/2;q.position.set(-m(150),m(21.42),-m(95+i*5.2));k.scene.add(q)}
  at(B,k.rbox(m(W-1),m(42.8),m(.8),m(.4),steel('#a5a5a0'),0),-cx,0,-.6)}
 /* ---- front plate, ears ---- */
 const xh=[X(389),Y(302)],gt=[X(563),Y(230.5)];
 {const s=shp(mv(rr(W,HB,1.4,1.4),cx,0),[mv(circ(10.4,56),...xh),mv(circ(8.4,48),...gt)]);at(F,k.ext(s,m(8),mat(NV),m(.7)),0,0,-8);at(F,k.box(m(W-3),m(40),m(1),mat('#111a36')),cx,0,-9);at(F,k.box(m(28),m(26),m(16),blk()),xh[0],xh[1]+2,-19);at(F,k.box(m(22),m(22),m(16),blk()),gt[0],gt[1],-19);
  for(const e of [-1,1]){const g=k.group(F,m(e<0?X(201.5):X(2989)),0,0),w=21.4,sl=[[0,Y(190)],[0,Y(368)]].map(p=>mv(rr(11.4,7.6,3.4,3.4),e<0?p[0]:0,p[1]));g.add(k.put(g,k.ext(shp(rr(w,HB,1.8,1.8),sl),m(4),mat(NV),m(.5)),0,0,-m(8)));
   /* raised part: along the plate and across the middle, cut back round the two slots */
   const o=[[w/2-.4,21],[6.9,21],[6.9,12],[5.4,9.2],[2.4,8],[-w/2+1.2,8],[-w/2+.3,7],[-w/2+.3,-7],[-w/2+1.2,-8],[2.4,-8],[5.4,-9.2],[6.9,-12],[6.9,-21],[w/2-.4,-21]].map(([x,y])=>[-e*x,y]);k.put(g,poly(o,3.6,mat(NV),.7),0,0,-m(4));k.part('ear',g,{zoom:9})}}
 txt(F,'HelixNet',X(321),Y(393),2.7,{w:700});txt(F,'HMS-4X',X(410),Y(393),2.1,{w:500});
 /* ---- headset, gooseneck, USB ---- */
 {const g=k.group(F,m(xh[0]),m(xh[1]),0);g.add(turn([[10.3,-14],[10.3,.5],[10.7,1.2],[12.1,.9],[12.2,0]],mat(NV),64));g.add(turn([[7.4,-14],[7.4,1],[7.8,1.5],[9.8,1.5],[10.2,1],[10.2,0]],steel(),64));const f=k.cyl(m(7.4),m(.4),mat('#2f8a6b'));f.position.z=-m(9);g.add(f);
  for(const [x,y] of [[0,4.5],[3.3,1.6],[3.3,-1.4],[0,-4.4]]){const q=turn([[.9,0],[.9,6],[.55,6.9],[0,7]],steel('#e2e2dc'),18);q.position.set(m(x),m(y),-m(8.8));g.add(q)}
  const t=poly([[-7.2,3],[-3.6,3],[-3.6,3.3],[-2.9,3.3],[-2.9,-3.3],[-3.6,-3.3],[-3.6,-3],[-7.2,-3]],7.6,blk());t.position.z=-m(8.8);g.add(t);k.part('headset',g,{zoom:7})}
 {const g=k.group(F,m(gt[0]),m(gt[1]),0);g.add(turn([[8.2,-12],[8.2,.4],[8.4,1.6],[8.9,2.2],[9.9,2.2],[10.4,1.6],[10.5,0]],steel('#e4e3de'),64));g.add(turn([[8.2,-1],[6.4,-1],[6.4,-9]],blk(),56));const f=k.cyl(m(6.4),m(.4),mat('#14171a'));f.position.z=-m(4);g.add(f);
  for(const [x,y] of [[-3.4,-.3],[3.3,-.3],[0,-3.5]]){const h=k.cyl(m(.95),m(.1),mat('#000000'));h.position.set(m(x),m(y),-m(3.55));g.add(h);const r=k.ring(m(1.25),m(.95),m(.12),mat('#4c5257'));r.position.set(m(x),m(y),-m(3.55));g.add(r)}
  const t=k.box(m(3.1),m(2.4),m(3),mat('#1d2125'));t.position.set(0,m(5.1),-m(2.4));g.add(t);k.part('gooseneck',g,{zoom:7})}
 at(F,k.rbox(m(17.8),m(16.1),m(.15),m(.4),mat('#10131a'),0),X(565),Y(357.6),.02);
 {const g=k.group(F,m(X(565.5)),m(Y(336)),0);g.add(k.frame(m(15),m(6.6),m(1),m(.6),m(.5),steel('#e0dfda')));const h=k.box(m(13.9),m(5.6),m(.2),blk());h.position.z=m(.15);g.add(h);const t=k.box(m(11.4),m(2),m(.5),mat('#f0f0ec'));t.position.set(0,m(.7),m(.35));g.add(t);k.part('usba',g,{zoom:6})}
 {const g=k.group(F,m(X(564.5)),m(Y(388.6)),0),o=[[-4.2,1.6],[4.2,1.6],[4.2,-.4],[3.2,-1.6],[-3.2,-1.6],[-4.2,-.4]];g.add(poly(o,.7,steel()));const h=poly(o.map(([x,y])=>[x*.88,y*.74]),.1,blk());h.position.z=m(.72);g.add(h);const t=k.box(m(4.6),m(.6),m(.15),mat('#3c4146'));t.position.set(0,m(.25),m(.85));g.add(t);k.part('usbm',g,{zoom:5})}
 /* ---- lit keys: rubber caps with a lamp behind them; dim = not active, bright = active ---- */
 const cap=(id,p,x,y,label,h,dim,hi,on,tx=0,ty=0)=>{const g=k.group(F,m(x),m(y),0);const u=poly(p.map(q=>[q[0]*1.05,q[1]*1.08]),.2,mat('#0c1020'));g.add(u);u.traverse(o=>o.userData.ink=1);const c=poly(p,1.9,mat(dim,{roughness:.45}),.5);g.add(c);const t=k.text(label,{h:m(h),color:'#1b0d0b',w:700});t.position.set(m(tx),m(ty),m(2));t.traverse(o=>o.userData.ink=1);g.add(t);lit(c,s=>on(s)?hi:null);k.part(id,g,{press:1,zoom:7})};
 const KL=rr(11.2,7.9,3.5,1.7),KR=rr(11.2,7.9,1.7,3.5),RD='#c23a37',RH='#ff5148';
 cap('micon',KL,X(682),Y(209),'Mic\nOn',2.2,RD,RH,s=>s.mic);cap('hset',KL,X(682),Y(285),'HSet',2.3,RD,RH,s=>s.hs);cap('menu',KL,X(682),Y(361),'Menu',2.3,RD,RH,s=>s.menu);
 cap('sa',KR,X(2346),Y(211),'SA',2.4,RD,RH,s=>s.sa);cap('alltalk',KR,X(2346),Y(286.5),'All\nTalk',2.2,RD,RH,s=>s.all);cap('rmk',KR,X(2346),Y(361.5),'RMK',2.3,RD,RH,s=>s.rmk);
 /* curved steps in the plate next to the key columns */
 for(const [x,e] of [[742,-1],[2286,1]]){const o=[];for(let i=0;i<=20;i++){const t=i/20*2-1;o.push([X(x)+e*3.3*(1-t*t),t*20.6])}at(F,poly(o,.5,mat('#26335f'),.15),0,0,0)}
 /* ---- three-lobed knobs, smoky and see-through ---- */
 const lobe=(R)=>{const o=[];for(let i=0;i<96;i++){const t=i/96*Math.PI*2;let d=((t-Math.PI/2)%(Math.PI*2/3)+Math.PI*2)%(Math.PI*2/3);if(d>Math.PI/3)d-=Math.PI*2/3;const q=Math.max(0,1-(d/.62)**2);o.push([(R-1.75*q)*Math.cos(t),(R-1.75*q)*Math.sin(t)])}return o};
 const knob=(id,x,y)=>{const g=k.group(F,m(x),m(y),0);g.add(k.cyl(m(6.8),m(.3),mat('#1a2340')));const q=new T.Group;g.add(q);const sk=mat('#39435c',{roughness:.2,envMapIntensity:.5});const c=k.ext(k.shape(sm(lobe(6))),m(10.6),sk,m(.9));c.position.z=m(.4);q.add(c);const f=k.cyl(m(3.4),m(.15),mat('#28314a',{roughness:.3}));f.position.z=m(11.9);q.add(f);k.part(id,g,{turn:1,press:1,zoom:7})};
 /* ---- four keysets, 392.5 drawing points apart ---- */
 const TK=(()=>{const o=[[-8.8,-4.2]],c=(x,y,R,a,z,n=14)=>{for(let i=0;i<=n;i++){const t=(a+(z-a)*i/n)*Math.PI/180;o.push([x+R*Math.cos(t),y+R*Math.sin(t)])}};o.length=0;c(-7.4,-2.8,1.5,180,270);c(-1.2,1.8,6.1,-90,-62);c(5.55,2.75,3.1,-62,125);c(-.32,11.13,7.13,-55,-90);c(-7.4,2.5,1.5,90,180);return o})();
 for(let i=0;i<4;i++){const n=i+1,D=392.5*i;
  {const g=k.group(F,m(X(879.3+D)),m(Y(253)),0);g.add(k.rbox(m(42),m(28),m(1.1),m(2),mat('#0a0d16',{roughness:.25}),m(.4)));const s=k.screen(m(37.2),m(18.6),768,(c,w,h,s)=>hmsScreen(c,w,h,s,i));s.position.set(-m(.8),m(2.3),m(1.16));g.add(s);k.part('disp'+n,g,{zoom:8})}
  knob('knob'+n,X(1060+D),Y(214.5));
  cap('call'+n,rr(13.4,8.4,3.6,1.8),X(791+D),Y(376.3),'Call',3.1,'#c98a1f','#ffc63a',s=>s.call?.[i],.2);cap('talk'+n,TK,X(1019+D),Y(369),'Talk',3.1,'#cf4a42','#ff6a5c',s=>s.talk?.[i],-3.2,-.9)}
 /* ---- right: lights, loudspeaker, volume knobs ---- */
 txt(F,'Line',X(2453),Y(191.6),2.6);txt(F,'1',X(2432),Y(213.4),2.6);txt(F,'2',X(2432),Y(253),2.6);txt(F,'Main',X(2502),Y(319),2.6);txt(F,'PGM',X(2756),Y(319),2.6);
 const led=(g,x,y,f)=>{const q=k.group(g,m(x),m(y),0);q.add(k.ring(m(1.75),m(1.3),m(.25),mat('#121a33')));const c=turn([[1.3,0],[1.3,.4],[.9,.8],[0,.95]],mat('#6f7f33'),20);q.add(c);lit(c,f)};
 {const g=k.group(F,m(X(2453)),m(Y(233)),0);led(g,0,Y(213.4)-Y(233),()=>'#4fd62a');led(g,0,Y(253)-Y(233),()=>'#4fd62a');k.part('line',g,{zoom:6})}
 {const g=k.group(F,0,0,0);led(g,X(2453),Y(292),()=>null);k.part('led3',g,{zoom:6})}{const g=k.group(F,0,0,0);led(g,X(2813),Y(292),()=>null);k.part('led4',g,{zoom:6})}
 {const u=.0948,g=k.group(F,m(X(2632.6)),m(Y(262.7)),0),ps=[],A=Math.acos,N=Math.asin,add=(ro,ri,lo,hi,sx,sy,dx)=>{const o=[],P=(r,a)=>o.push([sx*(r*Math.cos(a)+dx)*u,sy*r*Math.sin(a)*u]),n=16;const a0=lo(ro),a1=hi(ro),b0=lo(ri),b1=hi(ri);for(let i=0;i<=n;i++)P(ro,a0+(a1-a0)*i/n);for(let i=n;i>=0;i--)P(ri,b0+(b1-b0)*i/n);ps.push(o)};
  /* ring sectors with the straight cuts of the drawing: gaps of 30 points, top edge at 129, lower edge at 71 for the two outer rings */
  const lo=r=>N(16/r),vert=r=>A(Math.min(1,4/r)),top=r=>Math.min(vert(r),N(Math.min(1,129/r))),low=r=>N(Math.min(1,71/r));
  for(const R of [255,212,171,129,87])for(const sx of [-1,1]){add(R,R-17,lo,top,sx,1,12);add(R,R-17,lo,R>200?low:vert,sx,-1,12)}
  add(44,27,lo,r=>Math.PI-lo(r),1,1,0);add(44,27,lo,r=>Math.PI-lo(r),1,-1,0);
  for(const sx of [-1,1])add(212,195,r=>A(100/r),vert,sx,-1,12);
  for(const p of ps)g.add(poly(p,.12,mat('#05070d')));const hit=k.box(m(52),m(34),m(.05),mat(NV));hit.position.set(0,-m(2),-m(.04));g.add(hit);k.part('speaker',g,{zoom:9})}
 knob('main',X(2456.6),Y(361));knob('pgm',X(2813),Y(361));
 for(const [id,x] of [['main',2519.6],['pgm',2741.5]]){const g=k.group(F,m(X(x)),m(Y(372.8)),0),e=k.cyl(m(1),m(.4),mat('#1d5a2a'));e.scale.set(1.5,4.8,1);g.add(e);const u=k.cyl(m(1),m(.1),mat('#121a33'));u.scale.set(1.9,5.3,1);g.add(u);lit(e,s=>['#2fc23a','#8fbf22','#e89a10','#e85a14','#e02a20'][s[id]??0]);k.part(id,g)}

 /* ==== rear ==== */
 const Z=.25,tR=(t,x,y,h=2.5,o={})=>txt(B,t,x,y,h,{color:'#33373a',z:Z+.05,...o}),add=(id,o,x,y,zm=6)=>{const g=k.group(B,m(x),m(y),m(Z));g.add(o);k.part(id,g,{n:[0,0,1],zoom:zm});return g};
 const scr=(g,x,y,c='#e3e4e2',r=2)=>{const q=k.group(g,m(x),m(y),0);q.add(turn([[r,0],[r,.5],[r*.72,1.1],[0,1.3]],steel(c),24));for(const a of [.5,.5+Math.PI/2]){const z=k.box(m(r*.85),m(.4),m(.1),mat('#2b3033'));z.rotation.z=a;z.position.z=m(1.3);q.add(z)}};
 const hex=(g,x,y,r,h,c)=>{const q=k.cyl(m(r),m(h),steel(c),{seg:6});q.position.set(m(x),m(y),0);g.add(q)};
 tR('100-240V 50-60Hz\n250 Watts\nT 3.15A H 250V',rx(690),ry(742),2.4,{align:'left'});
 {const g=new T.Group,o=[[-20,0],[-11.5,17.5],[11.5,17.5],[20,0],[11.5,-17.5],[-11.5,-17.5]];/* six-sided flange with rounded sides */const p=[];for(let i=0;i<6;i++){const a=o[(i+5)%6],c=o[i],d=o[(i+1)%6],r=(i%3)?.12:.2;for(let j=0;j<=8;j++){const t=j/8,s=[c[0]+(a[0]-c[0])*r,c[1]+(a[1]-c[1])*r],e=[c[0]+(d[0]-c[0])*r,c[1]+(d[1]-c[1])*r];p.push([(1-t)**2*s[0]+2*t*(1-t)*c[0]+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*c[1]+t*t*e[1]])}}
  const u=poly(p.map(q=>[q[0]*1.13,q[1]]),2.4,mat('#17191b'),.5);g.add(u);
  const c=[[-12.6,15],[-8.6,15.6],[8.6,15.6],[12.6,12],[12.6,-1.6],[-12.6,-1.6],[-12.6,12]],w=k.ext(shp([[-13.4,16.4],[13.4,16.4],[13.4,-16.2],[-13.4,-16.2]],[[[-11.4,9.8],[-7.4,14],[7.4,14],[11.4,9.8],[11.4,-1.4],[-11.4,-1.4]]]),m(3.4),mat('#121416'),m(.4));w.position.z=m(2);g.add(w);const f=k.box(m(24),m(17),m(.3),blk());f.position.set(0,m(6),m(2.6));g.add(f);
  for(const [x,y] of [[-6.6,3.6],[0,8.2],[6.6,3.6]]){const q=k.box(m(1.9),m(4),m(2.6),steel());q.position.set(m(x),m(y),m(4));g.add(q)}const h=k.rbox(m(24),m(9.2),m(1),m(.4),mat('#1d2023'),m(.2));h.position.set(0,-m(9.6),m(5.3));g.add(h);
  for(const x of [-18.2,18.2])hex(g,x,0,3.6,4.4);add('power',g,rx(472),ry(820),6)}
 /* wire clip that holds the mains cable */
 {const g=k.group(B,m(rx(472)),m(ry(820)),m(Z)),pt=[[-18.2,-.5,4.2],[-18.2,3,6.2],[-18.6,19,14],[-18.4,27,17],[-16.4,29.6,18],[-10.8,29.8,18],[-9,28.6,18],[-7.6,26.2,18.2],[-5.8,25.4,18.2],[5.8,25.4,18.2],[7.6,26.2,18.2],[9,28.6,18],[10.8,29.8,18],[16.4,29.6,18],[18.4,27,17],[18.6,19,14],[18.2,3,6.2],[18.2,-.5,4.2]].map(p=>new T.Vector3(...p.map(m)));const cv=new T.CatmullRomCurve3(pt,false,'catmullrom',.25);g.add(k.mesh(new T.TubeGeometry(cv,160,m(1.05),12,false),steel('#dcdcd8')));k.extra('clip',g);k.part('clip',g,{n:[0,.3,1],zoom:7})}
 {const g=new T.Group,sh=(w,h,c)=>[[-w/2,h/2],[w/2,h/2],[w/2-c,-h/2],[-w/2+c,-h/2]];g.add(k.rbox(m(53),m(12.5),m(.8),m(1),steel('#d8d6cd'),m(.2)));const u=k.ext(shp(sh(41.2,10.8,1.9),[sh(39.2,9,1.7)]),m(5),steel('#e2e2de'),m(.3));u.position.z=m(.6);g.add(u);const f=poly(sh(39.2,9,1.7),4.6,mat('#101214'));f.position.z=m(.6);g.add(f);
  const pins=[];for(let i=0;i<25;i++)pins.push([b.bx(1.15,1.15,.1),m(i<13?(i-6)*2.77:(i-13-5.5)*2.77),m(i<13?1.42:-1.42),m(5.27)]);g.add(b.merge(pins,mat('#000000')));for(const x of [-23.5,23.5]){hex(g,x,0,2.7,4.6,'#cdbb8a');const h=k.cyl(m(1.2),m(.1),blk());h.position.set(m(x),0,m(4.6));g.add(h)}add('gpio',g,rx(755),ry(865),7);tR('Control I/O',rx(755),ry(920))}
 {const g=new T.Group;g.add(turn([[8.4,0],[8.4,1.2],[7.9,1.6],[7,1.6]],mat('#141618'),48));const h=k.cyl(m(7.6),m(4.2),mat('#1a1d1f'),{seg:6});g.add(h);g.add(turn([[5.4,4],[5.4,7.4],[4.8,8],[3.4,8]],mat('#0f1113'),40));g.add(turn([[3.4,8],[3.25,7.4],[3.25,4.3]],steel('#b9bab6'),32));const q=k.cyl(m(3.25),m(.2),mat('#000000'));q.position.z=m(4.25);g.add(q);add('hotmic',g,rx(962),ry(866));tR('Hot Mic Out',rx(962),ry(806))}
 const latch=g=>{const t=k.rbox(m(8.6),m(5),m(1.8),m(2.3),steel('#dededa'),m(.4));t.position.set(0,m(13.1),m(.8));g.add(t);const w=k.text('PUSH',{h:m(1.9),color:'#4a5054'});w.position.set(0,m(13),m(2.75));g.add(w);const n=k.box(m(4.4),m(1.4),m(1.6),steel());n.position.set(0,m(10.6),m(.9));g.add(n)};
 const fem=(c)=>{const g=new T.Group;g.add(turn([[10.7,0],[10.7,1.5],[10,2.1],[9.2,2.1],[9,1.2]],steel(),56));g.add(turn([[9,.8],[8.2,1.7],[0,1.7]],mat('#1c2023'),44));for(const [x,y] of [[-3.9,.5],[3.9,.5],[0,-3.6]]){const h=k.cyl(m(1.3),m(.08),mat('#000000'));h.position.set(m(x),m(y),m(1.7));g.add(h)}latch(g);scr(g,-9.8,10,c);scr(g,9.8,-9.8,c);return g};
 const mal=()=>{const g=new T.Group;g.add(turn([[8.7,-7],[8.7,1.6],[9.2,2.1],[10.2,2.1],[10.7,1.5],[10.7,0]],mat('#1a1c1e',{roughness:.4}),56));const f=k.cyl(m(8.7),m(.3),mat('#0d0f11'));f.position.z=m(.1);g.add(f);for(const [x,y] of [[-3.9,.9],[3.9,.9],[0,-3.1]]){const q=turn([[1.15,0],[1.15,1.2],[.7,1.9],[0,2]],mat('#e8c266',{metalness:.8,roughness:.3}),18);q.position.set(m(x),m(y),m(.4));g.add(q)}scr(g,-9.8,10);scr(g,9.8,-9.8);return g};
 add('saout',mal(),rx(1090),ry(836));tR('SA Out',rx(1090),ry(920));add('progin',fem(),rx(1225),ry(836));tR('Program In',rx(1225),ry(920));
 const bar=(x,y,w,h)=>at(B,k.box(m(w),m(h),m(.05),mat('#33373a')),x,y,Z+.03);
 [[1355,1488,'line1','Line 1'],[1618,1750,'line2','Line 2']].forEach(([a,c,id,t])=>{add(id,mal(),rx(a),ry(836));add(id,fem(),rx(c),ry(836));tR(t,rx((a+c)/2),ry(921));for(const s of [-1,1]){bar(rx((a+c)/2)+s*13,ry(927),3.6,.35);bar(rx((a+c)/2)+s*14.7,ry(923),.35,1.6)}});
 tR('Digital Intercom 59V',rx(1552),ry(730),2.4);{const a=rx(1330),c=rx(1808),y=ry(730),l=rx(1552)-15.5,r=rx(1552)+15.5;bar((a+l)/2,y,l-a,.35);bar((r+c)/2,y,c-r,.35);bar(a,y-1.2,.35,2.4);bar(c,y-1.2,.35,2.4)}
 /* ---- three module slots. Extra 'mods': the 4-wire and 2-wire modules of the photo; without it all three have a blank plate ---- */
 const P=[2028.5,2363.5,2700],plate=()=>{const g=new T.Group;g.add(k.rbox(m(56.4),m(40.4),m(1.4),m(.8),steel('#8f8d86'),m(.2)));return g},big=(g,y)=>{const q=k.group(g,0,m(y),m(1.4));q.add(turn([[3.2,0],[3.2,1.4],[2.6,2],[0,2]],steel('#dcdcd6'),32));for(const a of [0,Math.PI/2]){const z=k.box(m(3.4),m(.7),m(.1),mat('#3a3d3f'));z.rotation.z=a;z.position.z=m(2.02);q.add(z)}};
 const blank=(i,ex)=>{const g=plate();big(g,16);if(i==2)for(const x of [-13,13])for(const y of [2.4,-8]){const r=k.ring(m(3),m(2.7),m(.1),steel('#a5a39b'));r.position.set(m(x),m(y),m(1.4));g.add(r)}const q=add('slot'+(i+1),g,rx(P[i]),0,8);if(ex)k.extra(ex,q,1)};
 const ether=()=>{const g=new T.Group;g.add(turn([[10.7,0],[10.7,1.5],[10,2.1],[9.2,2.1],[9,.8]],steel(),56));const f=k.cyl(m(9.1),m(.3),mat('#0c0e10'));f.position.z=m(.5);g.add(f);for(const s of [-1,1]){const q=k.box(m(1.5),m(5),m(.5),steel('#d8d8d4'));q.position.set(m(s*6.9),m(.4),m(.9));g.add(q)}
  g.add(poly([[-6,3.4],[6,3.4],[6,-2],[4,-2],[4,-3.6],[2.2,-3.6],[2.2,-4.8],[-2.2,-4.8],[-2.2,-3.6],[-4,-3.6],[-4,-2],[-6,-2]],.95,mat('#000000')));g.add(b.merge([...Array(8)].map((_,i)=>[b.bx(.45,2,.25),m((i-3.5)*1.05),m(2),m(1)]),mat('#c9a955',{metalness:.8,roughness:.3})));latch(g);scr(g,-9.8,10,'#2c3033');scr(g,9.8,-9.8,'#2c3033');return g};
 const mod=(i,id,fill)=>{const g=plate();big(g,16);for(const x of [-21.5,21.5]){const h=k.cyl(m(3.1),m(2.6),steel('#d5d5d0'),{seg:6});h.position.set(m(x),m(16.6),m(1.4));g.add(h)}fill((o,x,y)=>{o.position.set(m(x),m(y),m(1.4));g.add(o)},(t,x,y,h)=>{const q=k.text(t,{h:m(h),color:'#26292b',w:600});q.position.set(m(x),m(y),m(1.46));g.add(q)});const q=add(id,g,rx(P[i]),0,8);k.extra('mods',q)};
 mod(0,'m4w',(p,t)=>{p(ether(),-11.5,-1.6);p(ether(),11.7,-1.6);t('4-Wire',-11.4,16.4,2);t('HLI-4W2',13,18,2.2);t('A',-11.5,-15.6,2.4);t('B',11.7,-15.6,2.4)});
 mod(1,'m2w',(p,t)=>{p(fem(),-11.5,-1.6);p(fem(),11.7,-1.6);t('2-Wire',-13.4,16.4,2);t('HLI-2W2',12.4,18,2.2);t('A',-4.8,11.6,2.2);t('B',18.2,11.6,2.2);for(const x of [-12.4,11]){for(const d of [0,4,8]){const h=k.cyl(m(.95),m(.1),blk());h.position.set(m(x+d-1),m(0),0);p(h,x+d-.4,-14.6)}t('RTS - 2 - 3  CC',x+1.4,-18.3,2)}});
 blank(0,'mods');blank(1,'mods');blank(2)
}
