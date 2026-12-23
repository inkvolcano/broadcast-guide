/* FreeSpeak II Base II, 3D model. Sizes in mm, 1 unit = 20 mm. Body 442 x 44 x 250 mm (user guide, page 134), 19 inch ears.
   Front placement is measured from the square-on picture on page 14 of the user guide, the rear from the one on page 19.
   fx, fy / gx, gy: left and right half of the front picture. rx, ry / qx, qy: left and right half of the rear picture (enlarged copies). */
function buildBase2(k){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),io=b.io(1),W=482.6;
 const fx=a=>(a/3-8.3)*.4142-W/2,fy=a=>(192-a)*.1385,gx=a=>(a/3.1+573.7)*.4142-W/2,gy=a=>(589-a)*.1345;
 const rx=a=>(a/3-20.7)*.3797-221,ry=a=>(1040-a)*.1257,qx=a=>(a/3.1+587.3)*.3797-221,qy=a=>(1524-a)*.1229;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.4),envMapIntensity:o.metalness>.5?.85:.25,roughness:.72,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#c9c5ba')=>mat(c,{metalness:.85,roughness:.3}),BL='#46586b',DK='#0a0b0d',blk=()=>mat('#07080a'),ink='#e9edf0';
 const F=k.group(null,0,0,m(125)),B=k.group(null,0,0,-m(125));B.rotation.y=Math.PI;
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(pts,mt,n=40)=>k.mesh(b.lathe(pts,n),mt),txt=(g,t,x,y,h,o={})=>at(g,k.text(t,{h:m(h),color:ink,w:700,...o}),x,y,o.z??.12);
 const poly=(pts,d,mt,bv=.25)=>k.plate(pts.map(p=>p.map(m)),m(d),mt,m(bv)),lit=(o,f)=>{let ms=[];o.traverse(q=>{if(q.isMesh&&!q.userData.ink)ms.push(q)});k.screens.push(s=>{const c=f(s);ms.forEach(q=>{const u=q.userData;u.c0??=q.material.color.clone();q.material.color.copy(c?lin(c):u.c0);if(q.material.emissive){q.material.emissive.copy(lin(c||'#000000'));q.material.emissiveIntensity=c?.55:0}})})};

 /* ---- chassis ---- */
 {const box=k.box(m(442),m(44),m(230),mat('#33414f'));at(k.scene,box,0,0,-7);at(F,k.frame(m(442),m(42.8),m(12.5),m(1),m(.5),mat(BL)),0,0,-17);
  /* rear edge: the case stands out round the recessed panel */
  const fr=k.frame(m(442),m(44),m(4),m(2.2),m(1),mat(BL));at(B,fr,0,0,-3);const pn=k.rbox(m(437),m(39),m(.6),m(.4),mat(DK),0);at(B,pn,0,0,-2.9)}
 /* ---- front plate and ears ---- */
 {const L=fx(190),R=gx(1665),H=42.8;const cx=(L+R)/2,sh0=k.shape([[L,-H/2],[R,-H/2],[R,H/2],[L,H/2]].map(p=>p.map(m))),hc=new T.Path;hc.absarc(m(fx(541)),m(fy(191)),m(9.6),0,Math.PI*2);sh0.holes.push(hc);at(F,k.ext(sh0,m(5),mat(BL),m(.7)),0,0,-5);
  const ear=(s)=>{const X=x=>s<0?fx(x):-fx(x),Y=fy,o=[[190,38],[72,38],[45,48],[32,75],[28,118],[36,130],[50,135],[50,250],[36,256],[32,268],[34,312],[48,338],[72,346],[190,346]].map(([x,y])=>[m(X(x)),m(Y(y))]),sh=k.shape(s<0?o.slice().reverse():o);
   for(const y of [77,305]){const c=new T.Path,cx=m(X(95)),cy=m(Y(y)),w=m(1.9),r=m(3.6);c.moveTo(cx-w,cy-r);c.lineTo(cx+w,cy-r);c.absarc(cx+w,cy,r,-Math.PI/2,Math.PI/2);c.lineTo(cx-w,cy+r);c.absarc(cx-w,cy,r,Math.PI/2,Math.PI*1.5);sh.holes.push(c)}
   at(F,k.ext(sh,m(4),mat('#3b4b5c'),m(.4)),0,0,-6);
   /* rounded finger grip in the middle of the ear, standing forward */
   const g=k.shape([[190,140],[78,136],[40,128],[24,130],[22,150],[22,235],[28,256],[42,258],[78,244],[190,240]].map(([x,y])=>[m(X(x)),m(Y(y))]));const q=k.ext(g,m(7),mat('#34424f'),m(1.6));at(F,q,0,0,-6)};ear(-1);ear(1);
  /* fine vertical steps between the keysets */
  for(const x of [fx(1262),fx(1715),gx(430)])at(F,k.box(m(.35),m(41),m(.12),mat('#37475a')),x,0,.05)}
 /* ---- left: USB, headset, three keys ---- */
 txt(F,'FreeSpeak II',fx(332),fy(99),3.6);
 {const g=k.group(F,m(fx(307)),m(fy(253)),0);g.add(k.frame(m(14.8),m(6.8),m(.9),m(.7),m(1),steel()));const h=k.box(m(13.2),m(5.2),m(.2),blk());h.position.z=m(.1);g.add(h);const t=k.box(m(11),m(2),m(.5),mat('#e8eae8'));t.position.set(0,-m(.8),m(.35));g.add(t);k.part('usb',g,{zoom:7})}
 {const g=k.group(F,m(fx(541)),m(fy(191)),0);g.add(turn([[8.3,-14],[8.3,.4],[8.8,1.2],[9.8,1.8],[11.2,1.8],[11.9,1.2],[12,0]],steel('#cfc8ba'),64));const fl=k.cyl(m(8.3),m(.4),blk());fl.position.z=-m(10);g.add(fl);
  for(const [x,y] of [[515,186],[580,186],[530,214],[566,214]]){const q=turn([[1.05,0],[1.05,6.5],[.7,7.4],[0,7.6]],steel(),18);q.position.set(m((x-545)*.138),m((196-y)*.138),-m(9.6));g.add(q)}
  const tab=k.box(m(2.6),m(2.6),m(9),blk());tab.position.set(m(2.4),m(6.4),-m(5));g.add(tab);k.part('headset',g,{zoom:7});txt(F,'HEADSET',fx(538),fy(305),3)}
 const key=(id,pts,label,c,h,on)=>{const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length,cy=pts.reduce((a,p)=>a+p[1],0)/pts.length,g=k.group(F,m(cx),m(cy),0),q=pts.map(([x,y])=>[x-cx,y-cy]),big=q.map(([x,y])=>[x*1.05,y*1.09]);
  k.put(F,k.plate(big.map(p=>p.map(m)).reverse(),m(.15),blk(),0),m(cx),m(cy),m(.02));const cap=poly(q.slice().reverse(),1.9,mat(c),.45);g.add(cap);const t=k.text(label,{h:m(h),color:'#1d242b'});t.position.z=m(2);g.add(t);t.traverse(o=>o.userData.ink=1);if(on)lit(cap,on);k.part(id,g,{press:1,zoom:7})};
 const KC='#a9b8c6';
 key('hdst',[[687,79],[792,79],[770,131],[664,131]].map(([x,y])=>[fx(x),fy(y)]),'HDST',KC,2.7);
 key('mode',[[651,170],[755,167],[755,222],[651,222]].map(([x,y])=>[fx(x),fy(y)]),'MODE',KC,2.7);
 key('menu',[[669,257],[770,257],[792,311],[690,311]].map(([x,y])=>[fx(x),fy(y)]),'MENU',KC,2.7);
 /* ---- four keysets ---- */
 const KS=[[975,1176,894,1063,fx,fy,1],[1428,1636,1345,1515,fx,fy,1],[132,356,50,225,gx,gy,2],[604,830,515,690,gx,gy,2]];
 KS.forEach(([cx,kx,ca,ta,X,Y,half],i)=>{const n=i+1,y=half==1?{s:150,k:130,b:305}:{s:546,k:527,b:706};
  const d=k.group(F,m(X(cx)),m(Y(y.s)),0);d.add(k.rbox(m(41.4),m(28),m(.5),m(1.6),mat('#050608',{roughness:.2}),m(.15)));const sc=k.screen(m(37.6),m(18.8*1.28),768,(g,w,h,s)=>b2Screen(g,w,h,s,i));sc.position.z=m(.56);d.add(sc);k.part('disp'+n,d,{zoom:8});
  const kn=k.group(F,m(X(kx)),m(Y(y.k)),0);kn.add(k.cyl(m(6.2),m(.3),blk()));const kb=new T.Group;kn.add(kb);
  /* cap with flats, as in the picture, and a lamp in the end */
  kb.add(turn([[5.6,.3],[5.5,9],[5,10.6],[3.9,11.2],[2.3,11.2]],mat('#2a3138',{roughness:.45,envMapIntensity:.4}),12));const lp=k.cyl(m(2.3),m(.3),mat('#59636c'));lp.position.z=m(10.95);kb.add(lp);lit(lp,s=>s.listen?.[i]?'#8dffb5':null);k.part('knob'+n,kn,{turn:1,press:1,zoom:7});
  const bt=(id,x,on)=>{const g=k.group(F,m(X(x)),m(Y(y.b)),0),o=[[-9.2,3.2],[9.2,3.2],[9.2,-1.2],[7.6,-3.2],[-7.6,-3.2],[-9.2,-1.2]];k.put(F,k.plate(o.map(p=>[m(p[0]*1.05),m(p[1]*1.12)]).reverse(),m(.15),blk(),0),m(X(x)),m(Y(y.b)),m(.02));const cap=poly(o.slice().reverse(),1.9,mat(KC),.45);g.add(cap);const mk=poly([[-3.2,1],[3.2,1],[3.2,-1],[-2.2,-1]].reverse(),.1,mat('#15191d'),0);mk.position.z=m(1.92);g.add(mk);lit(cap,on);k.part(id,g,{press:1,zoom:7})};
  bt('call'+n,ca,s=>s.call?.[i]?'#f2dc5a':null);bt('talk'+n,ta,s=>s.talk?.[i]?'#ff5a5e':null)});
 /* ---- right side ---- */
 key('sa',[[881,472],[987,470],[1009,529],[904,529]].map(([x,y])=>[gx(x),gy(y)]),'SA',KC,2.7,s=>s.sa?'#ff5a5e':null);
 key('alltalk',[[915,565],[1026,562],[1027,620],[920,622]].map(([x,y])=>[gx(x),gy(y)]),'ALL\nTALK',KC,2.4,s=>s.all?'#ff5a5e':null);
 key('rmk',[[903,657],[1006,656],[984,712],[880,713]].map(([x,y])=>[gx(x),gy(y)]),'RMK',KC,2.7);
 {const g=k.group(F,m(gx(1205)),m(gy(663)),0);for(const y of [637,687]){const q=k.group(g,0,m(gy(y)-gy(663)),0);q.add(k.ring(m(1.6),m(1.2),m(.3),blk()));const l=k.cyl(m(1.2),m(.5),mat('#33414f'));q.add(l);lit(l,()=>'#9dffc0')}k.part('status',g,{zoom:7});txt(F,'STATUS',gx(1208),gy(590),2.8);txt(F,'1',gx(1180),gy(639),2.8);txt(F,'2',gx(1180),gy(687),2.8)}
 for(const [id,x,t] of [['main',1345,'MAIN'],['prog',1523,'PROG']]){const g=k.group(F,m(gx(x)),m(gy(663)),0);g.add(k.cyl(m(6.2),m(.3),blk()));const q=new T.Group;g.add(q);q.add(turn([[5.6,.3],[5.5,9],[5,10.6],[3.9,11.2],[2.3,11.2]],mat('#2a3138',{roughness:.45,envMapIntensity:.4}),12));const l=k.cyl(m(2.3),m(.3),mat('#59636c'));l.position.z=m(10.95);q.add(l);k.part(id,g,{turn:1,press:1,zoom:7});
  const li=k.group(F,m(gx(x+(id=='main'?66:70))),m(gy(664)),0),e=k.cyl(m(1),m(.35),mat('#5b6a78'));e.scale.set(1.35,4.4,1);li.add(e);lit(e,s=>s[id]?'#ffe23a':null);k.part(id,li);txt(F,t,gx(x-12),gy(590),2.8)}

 /* ==== rear ==== */
 const tR=(t,x,y,h=2.9,o)=>txt(B,t,x,y,h,{z:-2,...o}),Z=-2.3,add=(id,o,x,y,z=0,zm=6)=>{const g=k.group(B,m(x),m(y),m(Z+z));g.add(o);k.part(id,g,{n:[0,0,1],zoom:zm});return g};
 tR('FreeSpeak II',rx(207),ry(916),3.2);tR('100-240V 80W 50-60HZ',rx(339),ry(1154));tR('12V 60W',rx(648),ry(1154));
 at(B,k.rbox(m(31.5),m(5.6),m(.2),m(.7),mat('#dfe4e6'),0),rx(437),ry(921),Z);
 {const g=new T.Group;g.add(k.rbox(m(28.5),m(20.5),m(.8),m(1.4),mat('#0e1012'),m(.2)));const o=[[-11.8,8.6],[-9,8.6],[11.8,8.6],[11.8,-8.6],[-9,-8.6],[-11.8,-5.6],[-11.8,5.6]];const w=k.shape(o.map(p=>p.map(m)).reverse()),h=new T.Path;[[-10.4,5],[-8.4,7.2],[10.4,7.2],[10.4,-7.2],[-8.4,-7.2],[-10.4,-5]].forEach(([x,y],i)=>i?h.lineTo(m(x),m(y)):h.moveTo(m(x),m(y)));h.closePath();w.holes.push(h);const c=k.ext(w,m(2.4),mat('#15181b'),m(.3));c.position.z=m(.5);g.add(c);const f=k.box(m(20.6),m(14.2),m(.3),blk());f.position.z=m(.95);g.add(f);
  for(const [x,y] of [[-4.6,-1.5],[1.8,2.6],[8.2,-1.5]]){const q=k.box(m(2),m(4),m(2.4),steel());q.position.set(m(x),m(y),m(2));g.add(q)}add('ac',g,rx(345),ry(1044))}
 {const g=new T.Group;g.add(k.cyl(m(6.9),m(.5),blk()));g.add(turn([[6.2,.4],[6.2,1.8],[5,1.8],[5,.6]],steel(),44));const c=k.cyl(m(5),m(.4),mat('#0d0f11'));c.position.z=m(.5);g.add(c);for(const [x,y] of [[-1.8,1],[1.8,1],[-1.6,-1.6],[1.6,-1.6]]){const q=k.cyl(m(.95),m(.1),mat('#000000'));q.position.set(m(x),m(y),m(.95));g.add(q);const r=k.ring(m(1.2),m(.95),m(.1),mat('#30363b'));r.position.set(m(x),m(y),m(.95));g.add(r)}const n=k.box(m(1.8),m(1),m(.6),mat('#0d0f11'));n.position.set(0,m(4.7),m(1.5));g.add(n);add('dc',g,rx(650),ry(1072));
  for(const s of [-1,1]){at(B,k.box(m(2.8),m(.5),m(.05),mat(ink)),rx(648)+s*5.6,ry(1023),-2.15);at(B,k.box(m(.5),m(2.4),m(.05),mat(ink)),rx(648)+s*6.8,ry(1031),-2.15)}}
 {const g=new T.Group;g.add(turn([[3.3,0],[3.3,1.2],[2.7,1.9],[0,2.1]],steel(),32));for(const r of [0,Math.PI/2]){const q=k.box(m(2.6),m(.55),m(.15),mat('#3b4042'));q.rotation.z=r;q.position.z=m(2.1);g.add(q)}add('ground',g,rx(650),ry(945));for(const [y,w] of [[962,6.8],[971,4.6],[980,2.6]])at(B,k.box(m(w),m(.45),m(.05),mat(ink)),rx(591),ry(y),-2.15);at(B,k.box(m(.45),m(4),m(.05),mat(ink)),rx(591),ry(946),-2.15)}
 const bracket=(x1,x2,y,up)=>{for(const [x,s] of [[x1,1],[x2,-1]]){at(B,k.box(m(4.4),m(.5),m(.05),mat(ink)),x+s*2.2,y,-2.15);at(B,k.box(m(.5),m(2.2),m(.05),mat(ink)),x,y+(up?1.1:-1.1),-2.15)}};
 tR('ANT 1',rx(914),ry(914));tR('ANT 2',rx(914),ry(1154));bracket(rx(836),rx(1000),ry(906),0);bracket(rx(836),rx(1000),ry(1162),1);
 const jack=(flip,led)=>{const g=new T.Group,q=o=>o.map(([x,y])=>[m(x),m(flip?-y:y)]),sh=[[-5.9,-3.6],[5.9,-3.6],[5.9,2],[3.8,2],[3.8,3.4],[2.2,3.4],[2.2,4.4],[-2.2,4.4],[-2.2,3.4],[-3.8,3.4],[-3.8,2],[-5.9,2]];const o=q(sh);g.add(k.plate(flip?o:o.slice().reverse(),m(.25),blk(),0));
  g.add(b.merge([...Array(8)].map((_,i)=>[b.bx(.45,2.6,.3),m((i-3.5)*1.05),m(flip?2.2:-2.2),m(.28)]),mat('#d9b45a',{metalness:.8,roughness:.3})));
  if(led)for(const [x,c] of [[-4.7,'#8a7a1c'],[4.7,'#1f7a3a']]){const l=k.box(m(2.6),m(1.3),m(.5),mat(c));l.position.set(m(x),m(flip?-4.4:4.4),m(.3));g.add(l)}return g};
 const cage=(w,h)=>{const g=new T.Group;g.add(k.rbox(m(w),m(h),m(1.6),m(.4),steel('#c4c1b6'),m(.15)));return g};
 /* fibre cages: two on top of each other */
 {const g=cage(14.8,24.8);for(const s of [1,-1]){const y=s*7;const h=k.box(m(13.4),m(9.6),m(.2),blk());h.position.set(0,m(y),m(1.62));g.add(h);const c=k.box(m(9.6),m(3),m(.5),mat('#23282b'));c.position.set(0,m(y+1.2),m(1.9));g.add(c);g.add(b.merge([...Array(10)].map((_,i)=>[b.bx(.5,1,.2),m((i-4.5)*.9),m(y+.2),m(2.15)]),mat('#d9b45a',{metalness:.8,roughness:.3})));const l=k.box(m(4.6),m(1.2),m(.6),steel());l.position.set(0,m(y-s*4.6),m(1.9));g.add(l)}const md=k.box(m(13.4),m(3.2),m(.2),mat('#2b2f31'));md.position.z=m(1.65);g.add(md);add('fiber',g,rx(840),ry(1030),0,7)}
 {const g=cage(16.6,24.8);for(const s of [1,-1]){const j=jack(s<0,1);j.position.set(0,m(s*6.4),m(1.6));g.add(j)}add('ant',g,rx(1003),ry(1031),0,7)}
 {const g=cage(18,24.8);for(const s of [1,-1]){const j=jack(s<0,0);j.position.set(0,m(s*6.4),m(1.6));g.add(j)}add('sync',g,rx(1172),ry(1031),0,7);tR('SYNC OUT',rx(1168),ry(914));tR('SYNC IN',rx(1170),ry(1154))}
 /* XLR sockets */
 const scr=(g,x,y,c='#d3d6d6')=>{const q=k.group(g,m(x),m(y),0);q.add(turn([[2.3,0],[2.3,.5],[1.7,1.1],[0,1.3]],steel(c),24));for(const r of [.5,.5+Math.PI/2]){const z=k.box(m(1.9),m(.45),m(.1),mat('#2b3033'));z.rotation.z=r;z.position.z=m(1.3);q.add(z)}};
 const latch=g=>{const t=k.rbox(m(10.4),m(6),m(1.6),m(2.6),steel('#d6d6d2'),m(.4));t.position.set(0,m(14),m(1));g.add(t);const w=k.text('PUSH',{h:m(2.2),color:'#4a5054'});w.position.set(0,m(13.6),m(2.7));g.add(w)};
 const fem=()=>{const g=new T.Group;g.add(turn([[10.9,0],[10.9,1.6],[10.2,2.2],[9.5,2.2],[9.3,1.2]],steel(),56));g.add(turn([[9.3,.8],[8.4,1.6],[0,1.6]],mat('#1c2023'),44));for(const [x,y] of [[-4.1,-.3],[4.1,-.3],[0,-4.4]]){const h=k.cyl(m(1.35),m(.08),mat('#000000'));h.position.set(m(x),m(y),m(1.6));g.add(h)}latch(g);scr(g,-10,9.9);scr(g,9.8,-9.8);return g};
 [['A',1365],['B',1565],['C',1764]].forEach(([n,x])=>{add('twowire',fem(),rx(x),ry(1036),0,9);tR(n,rx(x)+8.7,ry(945),3);at(B,k.cyl(m(1.2),m(.2),blk()),rx(x)-3.6,ry(1151),Z)});add('twowire',fem(),qx(143),qy(1524),0,9);tR('D',qx(217),qy(1430),3);at(B,k.cyl(m(1.2),m(.2),blk()),qx(113),qy(1642),Z);tR('2-WIRE',rx(1632),ry(1154));
 {const g=cage(31,25);for(const x of [-6.9,6.9])for(const s of [1,-1]){const j=jack(s<0,0);j.position.set(m(x),m(s*7.1),m(1.6));g.add(j)}add('fourwire',g,qx(395),qy(1518),0,7);tR('1',qx(311),qy(1399),3);tR('2',qx(474),qy(1399),3);tR('3',qx(310),qy(1645),3);tR('4',qx(473),qy(1645),3);tR('4-WIRE',qx(391),qy(1645))}
 add('progin',fem(),qx(645),qy(1524));tR('PROGRAM IN',qx(643),qy(1645));
 {const g=new T.Group;g.add(turn([[8.6,-7],[8.6,1.6],[9.2,2.2],[10.4,2.2],[10.9,1.6],[10.9,0]],steel('#d6d0c2'),56));const f=k.cyl(m(8.6),m(.3),mat('#0d0f11'));f.position.z=m(.1);g.add(f);for(const [x,y] of [[-4,.6],[4,.6],[0,-3.4]]){const q=turn([[1.2,0],[1.2,1.6],[.7,2.4],[0,2.5]],mat('#e3b34a',{metalness:.8,roughness:.3}),18);q.position.set(m(x),m(y),m(.4));g.add(q)}scr(g,-9.8,10);scr(g,9.8,-9.6);add('saout',g,qx(852),qy(1521));tR('SA OUT',qx(847),qy(1645))}
 for(const [x,t] of [[1074,'LAN 2'],[1280,'LAN 1']]){const g=new T.Group;g.add(turn([[10.7,0],[10.7,1.6],[10,2.2],[9.3,2.2],[9.1,1]],steel(),56));const f=k.cyl(m(9.2),m(.3),mat('#101214'));f.position.z=m(.7);g.add(f);const s=k.box(m(13.6),m(5.4),m(.2),steel('#aeb0ad'));s.position.z=m(1.05);g.add(s);const j=jack(1,0);j.scale.set(.95,.95,1);j.position.z=m(1.2);g.add(j);latch(g);scr(g,-9.9,9.8,'#33383b');scr(g,9.6,-9.6,'#33383b');add('lan',g,qx(x),qy(1520),0,7);tR(t,qx(x-6),qy(1645))}
 {const g=new T.Group,sh=(w,h,c)=>[[-w/2,h/2],[w/2,h/2],[w/2-c,-h/2],[-w/2+c,-h/2]].map(p=>p.map(m)).reverse();g.add(k.plate(sh(27,11.4,1.8),m(1),steel(),m(.2)));const u=k.plate(sh(25,9.4,1.6),m(5),steel('#d6d6d2'),m(.3));u.position.z=m(1);g.add(u);const f=k.plate(sh(23,7.6,1.4),m(.2),blk(),0);f.position.z=m(6);g.add(f);
  g.add(b.merge([...Array(15)].map((_,i)=>[b.bx(.9,.9,.12),m(i<8?(i-3.5)*2.77:(i-8-3)*2.77),m(i<8?1.42:-1.42),m(6.2)]),mat('#8a7a4a',{metalness:.6,roughness:.4})));for(const x of [-16.6,16.6]){const n=k.cyl(m(2.6),m(4.6),steel(),{seg:6});n.position.x=m(x);g.add(n);const h=k.cyl(m(1.1),m(.1),blk());h.position.set(m(x),0,m(4.6));g.add(h)}add('gpio',g,qx(1572),qy(1520),0,7);tR('GPIO',qx(1566),qy(1594));tR('www.clearcom.com',qx(1566),qy(1645))}
}
