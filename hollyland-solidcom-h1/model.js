/* Solidcom H1: Geo Central Station, ANT01 antenna, BPK01 beltpack, charging base. Measured in the vector drawings of the user manual V1.0 (PDF pages 7, 8, 11, 14, 16, 20), scaled to the sizes on pages 142 to 145. Sizes in mm.
   Colours from the product photos. The logo is left out on purpose. */
function buildH1(k,id){return({geo:h1Geo,ant:h1Ant,belt:h1Belt,charger:h1Charger})[id](k)}
const H1C={body:k=>k.mat('#1a1d20',{roughness:.62}),dark:k=>k.mat('#0c0d0f',{roughness:.6}),ink:'#cfd4d7'};
function h1Knurl(k,H,r,h,n,mt,w=.8){const g=new k.T.Group;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=H.box(w,w*1.2,h,.2,mt,.1);b.position.set(H.m(r*Math.cos(a)),H.m(r*Math.sin(a)),0);b.rotation.z=a;g.add(b)}return g}
const h1Lit=(k,w,h,c)=>{const o=new k.T.Mesh(new k.T.PlaneGeometry(w,h),new k.T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;return o};
function h1Rj45(k,H,up){/* 16 x 13.5 mm jack with two lights */const g=new k.T.Group,m=H.m;g.add(k.frame(m(16.4),m(13),m(1.4),m(1),m(.4),k.mat('#b9bfc1',{metalness:.8,roughness:.35})));g.add(H.box(14.6,11.4,.3,.3,'#141618',.05));const s=up?1:-1;H.put(g,H.box(10.6,7.4,.1,.3,'#000000',.02),0,s*-.6,.3);H.put(g,H.box(5.2,2.6,.1,.3,'#000000',.02),0,s*3.6,.3);for(let i=0;i<8;i++)H.put(g,k.box(m(.45),m(2.4),m(.15),H.gold()),(i-3.5)*1.05,s*-2.8,.45);for(const x of [-5.9,5.9])H.put(g,k.box(m(2.2),m(1.6),m(.2),x<0?'#2c7a3a':'#8a7a2a'),x,s*4.4,.4);return g}
function h1Lemo(k,H,r){const h=new k.T.Group;h.add(H.ring(r,r*.7,1.8,H.steel()));h.add(H.cyl(r*.7,.2,'#0a0b0b'));H.put(h,H.ring(r*.66,r*.46,1.1,'#0d0e0f'),0,0,.2);H.put(h,H.cyl(r*.45,1,'#d8d2c2'),0,0,.2);H.put(h,k.box(H.m(r*.28),H.m(r*.13),H.m(1.2),'#0a0b0b'),0,r*.68,.8);const q=r*.45;for(let j=0;j<8;j++){const t=(j+.5)/8*Math.PI*2;H.put(h,H.cyl(q*.11,.4,H.gold(),{seg:12}),Math.cos(t)*q*.7,Math.sin(t)*q*.7,1.2)}for(const y of [.24,-.24])H.put(h,H.cyl(q*.11,.4,H.gold(),{seg:12}),0,y*q,1.2);return h}
/* ---------- central station, 482.6 x 88.1 x 385 mm ---------- */
function h1Geo(k){
 const H=HL(k,.03),G=GGP(k,H),S=.2844,FZ=176,D=352,root=H.group(null),ink=H1C.ink,body=()=>H1C.body(k),dark=()=>H1C.dark(k),X=p=>(p-1021.5)*S,Y=p=>(188-p)*S,XR=p=>(p-995)*S,YR=p=>(582-p)*S,ov=(x,y)=>H.rr(11.6,8.2,4.1,x,y);
 /* front panel with four slots, housing behind it */
 root.add((()=>{const g=H.group(null,0,0,FZ-6);g.add(H.plate(H.rr(482.6,88.1,4),6,body(),.6,[ov(X(204),Y(55)),ov(X(1838),Y(55)),ov(X(204),Y(322)),ov(X(1838),Y(322))]));return g})());
 H.put(root,H.box(440,86.6,D-10,1.5,body(),.5),0,0,-FZ+4);
 {const g=H.group(root,0,0,-FZ);g.add(H.plate(H.rr(440,87,3),4.2,dark(),.4))}
 for(const s of [-1,1])for(const z of [FZ-40,-FZ+40])H.put(root,H.face(null,'bottom',s*180,-43.3,z),s*180,-43.3,z).add(H.box(25,20,3,3,'#050607',.6));
 /* fixing screws of the rack handles, on the back of the front panel */
 for(const s of [-1,1])for(const y of [493,668]){const r=H.face(root,'right',s*XR(1812),YR(y),FZ-6);H.put(r,H.hexScrew(5),0,0,0)}
 const f=H.group(root,0,0,FZ),lab=(t,x,y,h=3.3)=>H.put(f,H.text(t,h,ink,{w:600}),X(x),Y(y),.04),P=(i,o,x,y,z=0,opt={})=>{H.put(f,o,X(x),Y(y),z);k.part(i,o,{zoom:5,n:[0,0,1],...opt});return o};
 /* rack handles */
 for(const x of [204,1838]){const c=k.mat('#b7bcbe',{metalness:.85,roughness:.28}),g=H.group(f,X(x),Y(188.5),0);g.add(H.sweep([[0,-26,-2,4.6,4.6],[0,-26,22,4.6,4.6],[0,-24.5,28.5,4.6,4.6],[0,-19,33,4.6,4.6],[0,19,33,4.6,4.6],[0,24.5,28.5,4.6,4.6],[0,26,22,4.6,4.6],[0,26,-2,4.6,4.6]],[1,0,0],c,16));for(const y of [-26,26])H.put(g,H.cyl(5.6,1.2,'#24282b'),0,y,0)}
 H.put(f,H.box(245*S,46*S,.8,3,k.mat('#050607',{roughness:.3}),.2),X(394.5),Y(71),0);
 {const g=H.xlr3f(26,32,11.4);P('mic',g,318.5,216);H.put(g,H.box(10,5.6,1.6,1.4,'#26292c',.3),0,14.6,1.2);H.put(g,H.text('PUSH',1.9,ink,{w:600}),0,14.6,2.84);lab('MIC',318,289,3.8)}
 P('lemo',h1Lemo(k,H,7.7),442,150);lab('HEADSET',442,192);
 {const g=H.usba(52*S,25*S);P('usba',g,442,221)}lab('USB-A',442,255);
 P('usbc',H.usbc(10.5,4.2),442,291);lab('UAC',442,318);
 P('wifi',H.cyl(8.6,1.2,k.mat('#0a0b0d',{roughness:.45})),534,285);
 /* display: two screens behind one window */
 {const g=H.group(f,X(1014.5),Y(153),0);g.add(H.box(853*S,162*S,.7,1.6,k.mat('#030404',{roughness:.2}),.15));const a=k.screen(H.m(115),H.m(46),1100,(c,w,h)=>H1Screen.geoL(c,w,h)),b=k.screen(H.m(115),H.m(46),1100,(c,w,h,s)=>H1Screen.geoR(c,w,h,s.geo));H.put(g,a,-59.8,0,.8);H.put(g,b,59.8,0,.8);k.part('lcd',g,{zoom:10,n:[0,0,1]})}
 /* eight call knobs with light ring and switch */
 {const kn=[],col=['#cf1111','#d2740b','#5ad11f','#e8ec00','#ffffff','#3a3f44','#7a08d6','#e6c200'];'ABCDEFGH'.split('').forEach((n,i)=>{const g=H.group(f,X([623,708,798,882,971,1057,1142,1229][i]),Y(285),0),l=H.ring(8.7,8,.35,k.mat('#0a0b0c'));g.add(l);const li=new k.T.Mesh(new k.T.RingGeometry(H.m(8.1),H.m(8.6),44),new k.T.MeshBasicMaterial({color:col[i],toneMapped:false}));H.put(g,li,0,0,.42);const b=H.group(g,0,0,.3);b.add(H.lathe([[0,11.5],[4.8,11.5],[5.4,11],[6.4,11],[6.9,10.4],[7.2,1],[7.2,0]],k.mat('#0c0d0e',{roughness:.5}),44));const r=h1Knurl(k,H,7,9,30,k.mat('#141618',{roughness:.6}),.7);r.position.z=H.m(.8);b.add(r);H.put(b,H.ring(5.3,4.7,.3,'#3b4145'),0,0,11.4);H.put(b,H.box(9.2,3.2,2.6,1.2,k.mat('#25292c',{roughness:.45}),.6),0,0,11.3);k.part('k'+n,g,{zoom:4.5,n:[0,0,1],press:.02});lab(n,[623,708,798,882,971,1057,1142,1229][i],331,3.8)})}
 {const g=H.group(f,X(1348),Y(283),0);g.add(H.ring(12.8,10,.6,'#0a0b0c'));g.add(H.lathe([[0,13],[8.4,13],[9.6,12.2],[10.4,1],[10.4,0]],k.mat('#0e0f11',{roughness:.45}),48));const o=k.mat('#c4512c',{roughness:.5});const r=h1Knurl(k,H,11.4,9.5,44,o,1);r.position.z=H.m(1);g.add(r);H.put(g,H.ring(11.4,9.9,9.5,o),0,0,1);H.put(g,H.box(2.6,2.6,.1,.3,ink,.02),0,0,13.02);k.part('menu',g,{zoom:5.5,n:[0,0,1],press:.03});lab('MENU',1348,338,3.8)}
 {const g=H.group(f,X(1495),Y(208),0),r=new k.T.Mesh(new k.T.RingGeometry(H.m(10.1),H.m(10.5),48,1,-Math.PI*.2,Math.PI*1.4),new k.T.MeshBasicMaterial({color:ink,toneMapped:false}));H.put(g,r,0,0,.05);g.add(H.lathe([[0,12],[5.6,12],[6.2,11.4],[7,1],[7,0]],k.mat('#0c0d0e',{roughness:.5}),44));const q=h1Knurl(k,H,6.8,10,26,k.mat('#16181a'),.8);q.position.z=H.m(.6);g.add(q);H.put(g,H.box(.8,3,.1,.2,ink,.02),0,3.6,12.02);k.part('vol',g,{zoom:5,n:[0,0,1]});lab('−',1459,216,3.4);lab('+',1530,190,3.4);lab('VOL',1495,257,3.8)}
 {const g=H.group(f);for(const x of [1594,1645,1696,1748])for(const y of [112,162,211,261])for(const d of [-1,0,1]){const c=H.capsule(-1.7,-1.9,1.7,1.9,1.45,.06,'#020303');const q=H.group(g,X(x)+d*4.1,Y(y)-d*1.1,.02);q.add(c)}k.part('speaker',g,{zoom:8,n:[0,0,1]})}
 /* rear */
 {const r=H.face(root,'right',0,0,-FZ),L=(t,x,y,h=2.5)=>H.put(r,H.text(t,h,ink,{w:600}),XR(x),YR(y),.05),Q=(i,o,x,y,z=0,opt={})=>{const g=o instanceof k.T.Object3D?o:(()=>{const g=new k.T.Group;o(g);return g})();H.put(r,g,XR(x),YR(y),z);if(i)k.part(i,g,{zoom:5,n:[0,0,1],...opt});return g},fl=()=>k.mat('#17191b',{roughness:.45});
  Q('earth',g=>{g.add(H.cyl(3.6,.8,H.steel()));H.put(g,G.phil(2.6,1.4,'#8d9396'),0,0,.6)},252,466);for(const [w,y] of [[6,466],[4,470],[2,474]])H.put(r,k.box(H.m(w),H.m(.5),H.m(.05),ink),XR(281),YR(y),.05);H.put(r,k.box(H.m(.5),H.m(4),H.m(.05),ink),XR(281),YR(458),.05);
  Q('sw',g=>{g.add(H.box(13.6,19.2,1.4,1,'#0b0c0d',.3));const b=H.box(9.6,14.4,3,.8,k.mat('#151719',{roughness:.35}),.5);b.rotation.x=.12;H.put(g,b,0,0,1.2)},328,483);L('ON',328,447);L('OFF',328,520);
  Q('dc',g=>{g.add(H.ring(8.2,5.8,2.4,H.steel()));g.add(H.cyl(5.8,.3,'#08090a'));for(const a of [-1.8,1.8])for(const b of [-1.8,1.8])H.put(g,H.cyl(.75,1.6,H.gold(),{seg:12}),a,b,.3)},324,563);L('DC',324,600);
  Q('ac',g=>{g.add(H.box(28.6,31,1.6,1.6,'#0b0c0d',.4));const o=H.ccw([[-11,-1.4],[11,-1.4],[11,8.4],[7.6,12.6],[-7.6,12.6],[-11,8.4]]);H.put(g,H.plate(H.inset(o,-1),.5,'#1a1c1e',.1,[o]),0,0,1.6);H.put(g,H.plate(o,.1,'#020303',.01),0,0,1.62);for(const [x,y] of [[-6.4,4],[0,8],[6.4,4]])H.put(g,H.box(1.9,5,3,.2,H.steel(),.1),x,y,1.7);H.put(g,H.box(20,6.6,.8,.6,'#1c1f21',.2),0,-7,1.6);for(const s of [-1,1])H.put(r,G.phil(2.6,1),XR(324+s*63.5),YR(661),0)},324.5,661.5);L('AC 110-240V',324,726);
  /* ventilation with the fan behind it */
  {const w=460*S,h=157*S,x=XR(606),y=YR(523.5),g=H.group(r,x,y,0);g.add(H.box(w,h,.8,3,body(),.3));for(const a of [-1,1])for(const b of [-1,1])H.put(g,G.phil(2.6,.8),a*(w/2-6),b*(h/2-6),.8);const fan=H.group(g,1.5,0,.82);fan.add(H.cyl(18.5,.05,'#08090a'));for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=H.capsule(6,0,16,4,2,.05,'#1b1e21');const q=H.group(fan,0,0,.05);q.rotation.z=a;q.add(b)}H.put(fan,H.cyl(5,.12,'#1b1e21'),0,0,0);for(const px of [413,463,511,560,606,655,701,751,801])for(const py of [477,522,568])for(const d of [-1,0,1]){const q=H.group(g,(px-606)*S+d*4,YR(py)-y-d*1.1,.9);q.add(H.capsule(-1.4,-1.6,1.4,1.6,1.3,.06,'#020303'))}k.part('vent',g,{zoom:9,n:[0,0,1]})}
  const stack=(i,x,y,o={})=>Q(i,g=>{const a=h1Rj45(k,H,0),b=h1Rj45(k,H,1);H.put(g,a,0,6.6,.4);H.put(g,b,0,-6.6,.4);g.add(H.box(17.6,27,.5,.4,H.steel(),.1))},x,y,0,o);
  stack('poe',458.5,656);L('ANT/⚡',458,716,2.7);stack('lan',560.5,656);L('LAN',560,716,2.7);
  Q('sfp',g=>{for(const y of [6.4,-6.4]){H.put(g,k.frame(H.m(15.2),H.m(11.6),H.m(2.4),H.m(.7),H.m(.3),H.steel()),0,y,0);H.put(g,H.box(14,10.4,.3,.2,'#040505',.02),0,y,0);H.put(g,H.box(11,2.2,1.2,.2,'#26292c',.1),0,y-1.6,.2)}},662.5,656);L('SFP',662,716,2.7);
  Q('wan',g=>g.add(h1Rj45(k,H,0)),764.5,677.5);L('WAN',764,716,2.7);
  Q('w4rj',g=>{const a=h1Rj45(k,H,0),b=h1Rj45(k,H,1);H.put(g,a,0,6.6,.4);H.put(g,b,0,-6.6,.4);g.add(H.box(17.6,27,.5,.4,H.steel(),.1))},887,580);L('4 WIRE',887,513,2.2);L('Channel D',887,524,2.2);L('4 WIRE',887,636,2.2);L('Channel E',887,647,2.2);
  Q('gpio',G.dsub,887,680);L('GPIO',887,716,2.7);
  const F=(i,x,y,mk,t,t2,ty)=>{const g=Q(i,g=>{mk(g);for(const [a,b] of [[-9.6,10.6],[10,-9.8]])H.put(g,G.phil(2.3,1),a,b,0)},x,y);L(t,x,ty,2.2);if(t2)L(t2,x,ty+11,2.2);return g},xf=G.xf(fl()),xm=G.xm(G.P3);
  {const g=H.group(r),h=H.group(r);['A','B','C'].forEach((n,i)=>{const x=[1013,1125,1238][i];for(const [q,mk,y,io] of [[g,xf,510,'IN'],[h,xm,657,'OUT']]){const u=H.group(q,XR(x),YR(y),0);mk(u);for(const [a,b] of [[-9.6,10.6],[10,-9.8]])H.put(u,G.phil(2.3,1),a,b,0);L('4 WIRE',x,y==510?577:711,2.2);L('Channel '+n+' '+io,x,y==510?588:722,2.2)}});k.part('w4in',g,{zoom:8,n:[0,0,1]});k.part('w4out',h,{zoom:8,n:[0,0,1]})}
  F('pgm',1353,510,xf,'PGM IN',0,583);F('saout',1355,657,xm,'SA OUT',0,716);
  {const g=H.group(r);[[1469,'A'],[1583,'B']].forEach(([x,n])=>{const u=H.group(g,XR(x),YR(657),0);xf(u);for(const [a,b] of [[-9.6,10.6],[10,-9.8]])H.put(u,G.phil(2.3,1),a,b,0);L('2 WIRE',x,711,2.2);L('Channel '+n,x,722,2.2)});k.part('w2',g,{zoom:7,n:[0,0,1]})}
  H.put(r,H.box(194*S,87*S,.4,4,k.mat('#08090a',{roughness:.5}),.1),XR(1525),YR(508.5),0);
  F('dante',1695,508,G.eth,'DANTE',0,574);
  F('walkie',1697,657,g=>{g.add(H.ring(10.95,8.4,2.2,fl()));g.add(H.cyl(8.4,.1,'#040505'));g.add(H.cyl(7.6,2.6,k.mat('#0b0c0d',{roughness:.5})));for(const [a,b] of [[-4.4,1.6],[-2.6,4.2],[2.6,4.2],[4.4,1.6],[-3,-2.6],[3,-2.6],[0,-4.6]])H.put(g,H.cyl(1,.05,'#000000'),a,b,2.62);H.put(g,H.box(9.6,5.4,1.3,2.4,fl(),.4),0,12.6,2)},'Walkie Talkie','Transceiver',711);
 }
}
/* ---------- antenna, 302 x 188.6 x 64.6 mm ---------- */
function h1Ant(k){
 const H=HL(k,.05),G=GGP(k,H),S=.5785,FZ=26.3,DP=52.6,root=H.group(null),ink=H1C.ink,body=()=>H1C.body(k),dark=()=>H1C.dark(k),X=p=>(p-645)*S,Y=p=>(892-p)*S,q=l=>H.ccw(l.map(([x,y])=>[X(x),Y(y)])),mir=l=>l.map(([x,y])=>[1290-x,y]),sil=()=>k.mat('#aeb3b5',{metalness:.8,roughness:.32});
 const O=q([[450,750],[840,750],[869,779],[869,797],[852,818],[852,966],[869,987],[869,1003],[840,1033],[450,1033],[421,1003],[421,987],[438,966],[438,818],[421,797],[421,779]]),I=H.inset(O,3.6);
 root.add(H.loft([[-FZ+4,H.inset(O,2)],[-FZ+7,O],[FZ-10,O],[FZ-4,I],[FZ-3.2,H.inset(O,4.2)]],body())[0]);
 const f=H.group(root,0,0,FZ-3.4),A=H.inset(O,9);f.add(H.plate(H.inset(O,7.6),.3,'#07080a',.05));f.add(H.plate(A,2.6,body(),.7));
 const ft=H.group(root,0,0,FZ-.75);
 /* two long raised panels */
 {const a=[[475,790],[573,790],[584,801],[713,801],[723,790],[813,790],[825,802],[825,838],[815,848],[623,848],[612,859],[478,859],[466,846],[466,800]],b=[[478,926],[612,926],[623,937],[818,937],[829,948],[829,976],[818,988],[723,988],[713,979],[588,979],[577,990],[478,990],[466,978],[466,938]];for(const p of [a,b]){const o=q(p);ft.add(H.plate(H.inset(o,-1),.12,'#06070a',.02));ft.add(H.plate(o,1.1,body(),.5));ft.add(H.plate(H.inset(o,2.6),1.35,k.mat('#1d2023',{roughness:.6}),.3))}}
 for(const [x,y] of [[461,789],[829,789],[461,994],[829,994]]){H.put(ft,H.cyl(8,.15,'#08090a'),X(x),Y(y),0);H.put(ft,H.hexScrew(5.6),X(x),Y(y),.1)}
 H.put(ft,H.box(79*S,18*S,.5,3.6,k.mat('#050607',{roughness:.3}),.1),X(562.5),Y(891),0);
 {const g=H.group(ft,X(671),Y(891.5),0);g.add(H.box(95*S,60*S,.9,5,k.mat('#0a0b0c',{roughness:.3}),.2));const d=k.screen(H.m(48),H.m(27.2),800,(c,w,h,s)=>H1Screen.ant(c,w,h,s.ant));H.put(g,d,0,0,.95);k.part('lcd',g,{zoom:6,n:[0,0,1]})}
 {const g=()=>k.mat('#54585c',{roughness:.5}),tri=(r)=>{const t=new k.T.Mesh(new k.T.CircleGeometry(H.m(1.7),3),new k.T.MeshBasicMaterial({color:'#d8dcde',toneMapped:false}));t.rotation.z=r;return t},cx=X(777.5),cy=Y(891.5),pt=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],key=[[10.4,-.5],[12.3,-7.6],[15.6,-8.6],[20.4,-2.4],[20.4,2.4],[15.6,8.6],[12.3,7.6],[10.4,.5]].map(([x,y])=>[x,y*.92]);
  for(const [n,a] of [['right',0],['up',Math.PI/2],['left',Math.PI],['down',-Math.PI/2]]){const o=H.group(ft,cx,cy,0),i=H.group(o);i.rotation.z=a;i.add(H.plate(H.ccw(key),1.5,g(),.4));H.put(i,tri(0),15.4,0,1.56);k.part(n,o,{zoom:5,n:[0,0,1],press:.03,at:[H.m(15*Math.cos(a)),H.m(15*Math.sin(a)),0]})}
  const o=H.group(ft,cx,cy,0);o.add(H.ring(8.6,7.4,.4,'#07080a'));o.add(H.cyl(7.2,1.8,g()));H.put(o,H.box(3,3,.1,.3,'#d8dcde',.02),0,0,1.82);k.part('ok',o,{zoom:5,n:[0,0,1],press:.03})}
 /* handles */
 {const g=H.group(root),z=FZ-42.5;for(const s of [-1,1]){const x0=s*(421-645)*-S*-1;g.add(H.sweep([[s*127,Y(806),z],[s*137,Y(806),z],[s*143.4,Y(810),z],[s*146,Y(820),z],[s*146,Y(966),z],[s*143.4,Y(976),z],[s*137,Y(980),z],[s*127,Y(980),z]].map(p=>[...p,4.7,4.7]),[0,0,1],sil(),18))}k.part('handle',g,{zoom:12,n:[0,0,1]})}
 /* eyes on top and N connectors */
 for(const s of [0,1]){const l=[[421,779],[428,742],[441,721],[452,721],[458,752],[450,768]],o=q(s?mir(l):l),h=H.ccw(H.circ(4.6,s?-X(441):X(441),Y(745),20).map(([x,y])=>[x,y]));H.put(root,H.plate(o,16,body(),1,[h]),0,0,-FZ+18)}
 {const g=H.group(root),r=H.group(root);for(const p of [489.5,593,697,800.5]){const u=H.face(g,'top',X(p),Y(751),-2);u.add(H.box(16,16,1.4,1.5,sil(),.3));u.add(H.lathe([[0,0],[6.4,0],[6.4,7],[7.9,7.4],[7.9,14.6],[7,15.4],[7,17],[5.6,17],[5.6,9],[0,9]],sil()));for(let i=0;i<5;i++)H.put(u,H.ring(8.15,7.6,.45,'#777d80'),0,0,8+i*1.35);H.put(u,H.cyl(1.4,6,H.gold()),0,0,9);
   const v=H.face(r,'top',X(p),Y(751),-2);v.add(H.lathe([[0,10],[9.8,10],[9.8,23],[11.6,24],[12.4,25],[12.4,37],[11.6,38],[12.2,39],[12.2,45],[10.6,46.2],[0,46.2]],sil()));v.add(H.lathe([[10.4,46],[10.4,246],[11.8,247],[11.8,264.4],[10.8,265.6],[0,265.6]],k.mat('#131517',{roughness:.6})))}
  k.part('ant',g,{zoom:12,n:[0,.5,1]});k.extra('rods',r);k.part('rods',r,{zoom:42,n:[0,0,1]})}
 /* sides */
 {const l=H.face(root,'front',X(438),Y(884.5),0),g=H.group(l,FZ-24,0,0);g.add(H.box(43*S,111*S,.6,3.4,dark(),.2));const c=H.group(g,0,0,.6);c.add(H.box(17,24,2,2.6,k.mat('#0a0b0c',{roughness:.8}),.6));for(const [i,t,y] of [['usba','USB-A',5.4],['usbc','USB-C',-4.8]]){const o=H.group(c,0,y,2);o.add(H.box(13,8,.35,1,k.mat('#111315',{roughness:.8}),.1));H.put(o,H.text(t,2.5,ink,{w:600}),0,0,.4);k.part(i,o,{zoom:5,n:[0,0,1]})}H.put(c,H.box(10,7,1.6,3,k.mat('#0a0b0c',{roughness:.8}),.5),0,14.5,0);for(let i=0;i<3;i++)H.put(c,H.box(6,.7,.3,.2,'#1d2022',.05),0,13+i*1.5,1.6)}
 {const l=H.face(root,'rear',-X(438),Y(884.5),0),g=H.group(l,-(FZ-24),0,0);g.add(H.box(43*S,111*S,.6,3.4,dark(),.2));const o=H.group(g,0,2,.6);o.add(H.ring(9.2,7.2,2.2,sil()));o.add(H.cyl(7.1,1.6,'#0c0d0f'));const L='#5fb7ff',r=new k.T.Mesh(new k.T.RingGeometry(H.m(2.5),H.m(3.3),32,1,Math.PI*.68,Math.PI*1.64),new k.T.MeshBasicMaterial({color:'#dfe4e6',toneMapped:false}));H.put(o,r,0,0,1.65);H.put(o,k.box(H.m(.8),H.m(3),H.m(.04),'#dfe4e6'),0,2,1.66);k.part('power',o,{zoom:7,n:[0,0,1],press:.02})}
 /* underside: connectors, mounting holes. In the drawing up is the front */
 {const b=H.face(root,'bottom',0,Y(1033),0),YB=p=>FZ-(p-1162)*S;for(const [a,c] of [[455,615],[676,834]])H.put(b,H.box((c-a)*S,61*S,.5,4,dark(),.1),X((a+c)/2),YB(1213),0);
  const N=(i,x,t,mk)=>{const g=mk();H.put(b,g,X(x),YB(1213.5),.5);k.part(i,g,{zoom:7,n:[0,0,1]});H.put(g,H.box(8,4.6,1.4,1,'#26292c',.3),0,14.4,1.2)};const E=()=>H.ethercon(44*S,58*S,11.4);N('poein',496,'',E);N('poeout',562,'',E);N('w4',727,'',E);N('w2',794,'',()=>H.xlr3f(44*S,58*S,11.4));
  for(const [x,t] of [[496,'POE IN/LAN'],[562,'POE OUT/LAN'],[727,'4WIRE'],[794,'2WIRE']]){const u=H.group(root,X(x),Y(1026),FZ-6.4);const s=H.text(t,3,'#8f969a',{w:600});s.rotation.x=0;H.put(root,s,X(x),Y(1021),FZ-3.5)}
  const h=H.group(b,0,YB(1196),0);h.add(H.lathe([[0,.1],[4.3,.1],[4.3,1.2],[6.6,1.2],[6.6,0]],k.mat('#b9963c',{metalness:.8,roughness:.35})));H.put(h,H.cyl(4.2,.12,'#050607'),0,0,.1);k.part('hole38',h,{zoom:7,n:[0,0,1]});
  const g=H.group(b,0,YB(1226),0);g.add(H.ring(9.6,8,1.2,sil()));g.add(H.cyl(8,.12,'#050607'));H.put(g,H.cyl(3.2,2.4,sil()),0,-3.4,0);k.part('hole58',g,{zoom:7,n:[0,0,1]})}
 /* rear: cooling fins, battery plate, clamp */
 {const r=H.face(root,'right',0,0,-FZ+4),YR=p=>(1574-p)*S,XR=p=>(p-645)*S;r.add(H.plate(H.inset(O,9).map(([x,y])=>[-x,y]).reverse(),1.2,dark(),.3));
  for(let i=0;i<20;i++){const x=492+i*16.1;H.put(r,H.box(3,(1690-1457)*S,6.4,.5,body(),.3),XR(x),YR(1573.5),0)}for(const s of [0,1])for(const x of [466,482])for(const [a,b] of [[1492,1590],[1612,1690]])H.put(r,H.box(3,(b-a)*S,6.4,.5,body(),.3),XR(s?1290-x:x),YR((a+b)/2),0);
  for(const [x,y] of [[451,1468],[838,1468],[451,1678],[838,1678],[466,1600],[825,1598]])H.put(r,H.hexScrew(4.6),XR(x),YR(y),1);for(const [x,y] of [[530,1680],[695,1680],[567,1454],[722,1454]]){H.put(r,H.cyl(6,6.6,dark()),XR(x),YR(y),0);H.put(r,H.hexScrew(4.8),XR(x),YR(y),6.6)}
  H.put(r,H.box(104*S,36*S,7,2.6,k.mat('#0a0b0c',{roughness:.5}),.3),XR(645),YR(1630),0);
  const b=H.group(r,XR(648.5),YR(1538),6.4);b.add(H.box(243*S,142*S,6,5,dark(),.6));H.put(b,H.box(231*S,130*S,2,4,body(),.4),0,0,6);const p=(x,y)=>[(x-648.5)*S,(1538-y)*S];for(const y of [1484,1592])H.put(b,H.box(180*S,1.2,.2,.3,'#07080a',.02),...p(662,y),8);H.put(b,H.box(30*S,76*S,4,1.4,dark(),.3),...p(545,1539),8);H.put(b,H.box(13*S,62*S,2,.8,'#060708',.2),...p(547,1539),12);for(let i=0;i<4;i++)H.put(b,H.box(3,2.6,1.6,.4,H.gold(),.2),p(547,1539)[0],(i-1.5)*8,13.4);
  H.put(b,H.box(60*S,70*S,1.4,1,dark(),.2),...p(663,1539),8);for(const l of [[[634,1524],[692,1508],[692,1530],[634,1534]],[[634,1552],[692,1562],[692,1574],[634,1558]]])H.put(b,H.plate(H.ccw(l.map(([x,y])=>p(x,y))),.8,body(),.2),0,0,9.3);H.put(b,H.box(24*S,52*S,.3,1.4,'#0a0b0c',.05),...p(723,1539),8);for(const [x,y] of [[624,1501],[736,1501],[624,1577],[736,1577],[640,1512],[687,1539],[640,1566]])H.put(b,H.hexScrew(2.6),...p(x,y),x==640||x==687?9.4:8);k.extra('plate',b);k.part('plate',b,{zoom:11,n:[0,0,1]});
  const c=H.group(r,0,YR(1690),0);c.add(H.cyl(18,8,dark()));H.put(c,H.ring(18.5,14,2,body()),0,0,8);H.put(c,H.cyl(7,14,sil()),0,0,8);H.put(c,H.box(73*S,8.4,8,4,body(),1.4),0,0,16);H.put(c,H.cyl(8.4,9,body()),0,0,15.6);k.part('clamp',c,{zoom:9,n:[0,0,1]})}
}
/* ---------- beltpack, 114.7 x 89.2 x 61.8 mm ---------- */
function h1Belt(k){
 const H=HL(k,.1),S=.3353,Y0=(860-857.5)*S,root=H.group(null),ink=H1C.ink,body=()=>H1C.body(k),low=()=>k.mat('#1b1a1b',{roughness:.8}),dark=()=>H1C.dark(k),sil=()=>k.mat('#a9a5a4',{metalness:.7,roughness:.38}),X=p=>(p-355)*S,Y=p=>(857.5-p)*S,Z=p=>(p-690)*S;
 /* outline seen from above: [part of half width, 0 = rear, 1 = front] */
 const N1=[[.26,1],[.42,.94],[.65,.92],[.85,.81],[.98,.6],[1,.34],[.94,.13],[.74,0]],N2=[[.36,1],[.6,1],[.8,.96],[.92,.84],[1,.6],[1,.34],[.95,.12],[.8,0]],ring=(N,w,r,f,sl=0)=>{const o=N.map(([a,b])=>[a*w*S,Z(r+(f-r)*b),-(b-0)*sl]);const h=o.map(([x,y,z])=>[x,-y,z]);return [...h,...h.slice().reverse().map(([x,y,z])=>[-x,y,z])]};
 const u=H.group(root);u.rotation.x=-Math.PI/2;
 const R=(py,N,w,r,f,sl)=>[Y(py),ring(N,w,r,f,sl)];
 u.add(H.loft([R(867,N2,107,650,715),R(853,N2,108,648,720),R(845,N1,109,646,733),R(822,N1,110,642,748),R(760,N1,112,632,760),R(722,N1,114.5,626,763,3.6),R(705,N1,115,621,764,5),R(700.5,N1,112.5,623,761.5,5)],body())[0]);
 u.add(H.loft([R(1030,N2,79,652,707),R(1026,N2,82,650,709),R(1006,N2,103.5,648,711),R(870,N2,108.8,647,716.6),R(866,N2,108.4,648,716)],low())[0]);
  /* raised panel on the front */
 {const o=H.ccw([[312,820],[398,820],[414,832],[432,870],[437,884],[430,985],[418,996],[373,996],[370,989],[340,989],[337,996],[292,996],[280,985],[273,884],[278,870],[296,832]].map(([x,y])=>[X(x),Y(y)])),g=H.group(root,0,0,Z(713.6));g.rotation.x=-.012;const hi=o;g.add(H.plate(o,2.2,body(),.8));g.add(H.plate(H.inset(o,2),2.7,k.mat('#1d2022',{roughness:.85}),.4));H.put(root,H.plate(H.ccw([[318,820],[392,820],[414,850],[296,850]].map(([x,y])=>[X(x),Y(y)])),8,body(),2),0,0,Z(712))}
 /* slanted top with display, four buttons and Reply */
 {const sl=Math.atan(5/((764-621)*S)),t=H.group(root,0,Y(700.5)-2.5+.15,Z(692));t.rotation.x=-Math.PI/2+sl;const T=(px,py)=>[(px-355)*S,(494-py)*S];
  t.add(H.plate(H.ccw(ring(N1,108,623,761).map(([x,y])=>[x,y+Z(692)])),1,dark(),.3));
  const g=H.group(t,...T(355,488),.8);g.add(H.box(142*S,111*S,1,7.6,k.mat('#040505',{roughness:.2}),.25));const d=k.screen(H.m(43.5),H.m(36.1),900,(c,w,h,s)=>H1Screen.belt(c,w,h,s.belt));H.put(g,d,0,0,1.06);{const cn=H.plate(H.rr(46.4,36.9,.4),.05,'#040505',.01,[H.rr(43.6,34.6,8.6)]);H.put(g,cn,0,0,1.08)}k.part('disp',g,{zoom:5.5,n:[0,0,1]});
  const bt=(i,l,dots)=>{const o=l.map(([x,y])=>T(x,y)),g=H.group(t,0,0,.8);g.add(H.plate(H.inset(H.ccw(o),-.7),.4,'#050607',.05));g.add(H.plate(H.ccw(o),2.6,k.mat('#26292c',{roughness:.55}),.6));for(const [x,y] of dots)H.put(g,H.cyl(.75,.35,'#cfd4d7',{seg:14}),...T(x,y),2.6);k.part(i,g,{zoom:4.5,n:[0,0,1],press:.02,at:[H.m(T(l[0][0],0)[0]),H.m(T(0,l[0][1])[1]),0]})},m=l=>l.map(([x,y])=>[710-x,y]),up=[[255,473],[255,456],[262,447],[272,443],[280,443],[280,473]],dn=[[255,493],[280,493],[280,532],[275,533],[255,510]];
  bt('b3',up,[[262,468],[274,468],[268,456],[275,452]]);bt('b1',m(up),[[448,468],[436,468],[442,454]]);bt('b4',dn,[[262,506],[273,506]]);bt('b2',m(dn),[[442,506]]);
  const r=H.group(t,...T(355,554.5),.4);r.add(H.box(62*S,18*S,1,3,'#050607',.2));r.add(H.box(57*S,13.5*S,3,2.2,k.mat('#c9cdcf',{roughness:.5}),.6));k.part('reply',r,{zoom:4.5,n:[0,.3,1],press:.02});
  /* metal eyes */
  const e=H.group(root);for(const s of [-1,1]){const p=[[272,694],[272,706],[262,716],[250,716],[250,745],[238,745],[223,730],[223,705],[238,690],[262,690]].map(([x,y])=>[s*-X(x)*1,Y(y)]);H.put(e,H.plate(H.ccw(p),3.4,sil(),.4,[H.rr(3.4,8,1.7,s*-X(234.5),Y(719))]),0,0,Z(668)-1.7)}k.part('eye',e,{zoom:12,n:[0,.4,1]})}
 /* menu button and the two wheels */
 {const g=H.group(root,0,Y(771),Z(757));g.add(H.box(13.4,13.4,2.4,3,'#060708',.4));g.add(H.box(11.6,11.6,3.8,2.6,k.mat('#17191b',{roughness:.6}),.7));H.put(g,H.text('MENU',2.5,'#e6eaec',{w:700}),0,0,3.85);k.part('menu',g,{zoom:5,n:[0,0,1],press:.03})}
 for(const s of [-1,1]){const g=H.group(root,s*(74*S),Y(771),Z(714));const b=H.group(g);b.rotation.x=-Math.PI/2;H.put(b,H.cyl(11.2,10.4,k.mat('#0b0c0d',{roughness:.7})),0,0,-5.2);const n=h1Knurl(k,H,11.4,9.8,30,k.mat('#17191b',{roughness:.7}),1.4);n.position.z=H.m(-4.9);b.add(n);k.part(s<0?'wheell':'wheelr',g,{zoom:6,az:s*.6,n:[0,0,1]});}
 /* power switch on the left side seen from the front */
 {const f=H.face(root,'front',X(249),Y(935),Z(675)),g=H.group(f,0,0,-.6);g.add(H.box(26*S,33*S,1,2,'#060708',.3));const b=H.box(6.4,8.4,2.4,1.4,k.mat('#1c1f21',{roughness:.5}),.6);g.add(b);const r=new k.T.Mesh(new k.T.RingGeometry(H.m(1.5),H.m(1.95),28,1,Math.PI*.68,Math.PI*1.64),new k.T.MeshBasicMaterial({color:ink,toneMapped:false}));H.put(g,r,0,0,2.45);H.put(g,k.box(H.m(.45),H.m(1.7),H.m(.03),ink),0,1.2,2.45);k.part('power',g,{zoom:5,n:[0,0,1]})}
 /* rear: battery, contacts, release, clip. Rear drawing: middle at 939.5 */
 {const f=H.face(root,'right',0,Y(860),Z(632)),XR=p=>(p-939.5)*S,tl=.075,b=H.group(f,0,0,-1.2);b.rotation.x=tl;const YB=p=>(858-p)*S,o=H.ccw([[866,737],[1014,737],[1026,742],[1033,757],[1026,985],[1015,995],[976,995],[966,985],[962,963],[917,963],[913,985],[903,995],[864,995],[853,985],[846,757],[853,742]].map(([x,y])=>[XR(x),YB(y)]));
  const p=H.group(b);p.add(H.plate(H.inset(o,-2.6),5.6,body(),1.2));p.add(H.plate(o,7,dark(),.6));for(let i=-20;i<24;i++){const c=[];for(const e of [0]){const x0=i*4.2,pt=(x,y)=>[x,y];const ln=[];for(let y=36;y>-44;y-=1.5){const x=x0+(y)*.62;if(Math.abs(x)<27.6&&y<39)ln.push([x,y])}if(ln.length>1){const a=ln[0],z=ln[ln.length-1];if(z[1]<-32&&Math.abs(z[0])<11)continue;H.put(p,H.group(null),0,0,0);const q=H.group(p,0,0,7);q.add(H.capsule(a[0],a[1],z[0],z[1],.45,.35,'#1a1d1f'))}}}
  k.part('batt',p,{zoom:9,n:[0,0,1]});
  const c=H.group(b,0,YB(932),7);c.add(H.box(76*S,31*S,.9,1.6,'#050607',.2));for(let i=0;i<6;i++)H.put(c,H.box(2.5,7.6,.7,.4,H.gold(),.2),(i-2.5)*3.9,0,.7);k.part('contacts',c,{zoom:6,n:[0,0,1]});
  const e=H.group(b,0,YB(980.5),2);e.add(H.box(54*S,26*S,1,4,'#050607',.2));e.add(H.box(49*S,20*S,4.4,3,k.mat('#24272a',{roughness:.6}),.8));H.put(e,H.text('PUSH',2.8,ink,{w:700}),0,0,4.45);k.part('eject',e,{zoom:5,n:[0,0,1],press:.03});
  const g=H.group(b),w=147*S;const prof=[[8,-36.4],[8,-30.4],[12.4,-37.4]];
  /* bent steel strip: [depth, height] */
  const bend=[[4.6,29],[4.6,46],[7.2,51],[10.4,52.6],[13.4,51],[14.6,47],[13.2,25.6],[8.6,1.5],[7.4,-4.6],[8.8,-14]],Wd=y=>y>26?w:w*.8;
  for(let i=0;i<bend.length-1;i++){const [z0,y0]=bend[i],[z1,y1]=bend[i+1],a=Wd(y0>y1&&i>5?y0-.1:y0)/2,c2=Wd(i==5?30:y1)/2,t=1.1,dz=z1-z0,dy=y1-y0,l=Math.hypot(dz,dy),nz=-dy/l*t/2*-1,ny=dz/l*t/2*-1;const V=(x,z,y,s)=>[x,y+s*ny,z+s*nz];const q=[V(-a,z0,y0,1),V(a,z0,y0,1),V(c2,z1,y1,1),V(-c2,z1,y1,1)],r=[V(-a,z0,y0,-1),V(a,z0,y0,-1),V(c2,z1,y1,-1),V(-c2,z1,y1,-1)],v=[],qd=(A,B,C,D)=>v.push(...A,...B,...C,...A,...C,...D);qd(...q);qd(r[1],r[0],r[3],r[2]);qd(q[1],r[1],r[2],q[2]);qd(r[0],q[0],q[3],r[3]);qd(r[0],r[1],q[1],q[0]);qd(q[3],q[2],r[2],r[3]);g.add(H.tris(v,sil()))}
  for(const x of [909,968]){H.put(g,H.box(6.6,13,.1,3.3,'#0a0b0c',.02),XR(x),YB(745),14.9);H.put(g,H.hexScrew(3.4),XR(x),YB(748),14.4)}k.part('clip',g,{zoom:11,n:[0,0,1]})}
 /* underside */
 {const f=H.face(root,'bottom',0,Y(1030),0),YB=p=>Z(763-(p-1070)*1.02);H.put(f,H.box(163*S,45*S,.5,1.4,'#08090a',.1),X(357.5),YB(1143),-.2);
  const j=H.group(f,X(309.5),YB(1143.5),.3);j.add(H.box(57*S,35*S,1.2,1.6,k.mat('#101214',{roughness:.85}),.4));H.put(j,H.text('3.5mm',2.1,ink,{w:600}),0,1.6,1.22);H.put(j,H.text('LINE IN/🎧',2.4,ink,{w:600}),0,-1.7,1.22);k.part('jack',j,{zoom:5,n:[0,0,1]});
  const u=H.usbc(9,3.2);H.put(f,u,X(362),YB(1137),.3);k.part('usbc',u,{zoom:4.5,n:[0,0,1]});H.put(f,H.text('USB',2.1,ink,{w:600}),X(362),YB(1126),.35);H.put(f,H.text('HEADSET',2,ink,{w:600}),X(362),YB(1156),.35);
  const l=h1Lemo(k,H,7.3);H.put(f,l,X(409),YB(1141.5),.3);k.part('lemo',l,{zoom:5,n:[0,0,1]})}
}
/* ---------- charging base, 377.8 x 193.6 x 65.6 mm. USB end = front ---------- */
function h1Charger(k){
 const H=HL(k,.04),S=.4312,T2=32.8,root=H.group(null),ink=H1C.ink,body=()=>H1C.body(k),dark=()=>H1C.dark(k),X=p=>(648.5-p)*S,Z=p=>(1015-p)*S;
 const u=H.group(root);u.rotation.x=-Math.PI/2;const rg=(w,l,r)=>H.rr(w,l,r,0,0,8);
 /* pockets for ten beltpacks: opening with a step for the contacts at the rear side */
 const P=[];for(let i=0;i<5;i++)for(const c of [0,1])P.push([c?756.5:540.5,697+i*153.7,(c?0:5)+(5-i)]);
 const op=(x,y)=>H.ccw([[-84,-30],[-78,-41],[-66,-45],[66,-45],[78,-41],[84,-30],[86,26],[82,38],[72,43],[46,43],[46,54],[-46,54],[-46,43],[-72,43],[-82,38],[-86,26]].map(([a,b])=>[X(x+a),-Z(y+b)]));
 const holes=P.map(([x,y])=>op(x,y)),CT=[],top=rg(180,364,26);
 u.add(H.loft([[-T2+2,rg(190,373,24)],[-T2+4,rg(193.6,376.8,26)],[-T2+17,rg(192.4,375.6,26)],[T2-9,rg(186.5,370,26)]],body(),{front:false})[0]);
 {const g=H.group(u,0,0,T2-9.2);g.add(H.plate(rg(186.4,369.8,26),9.2,body(),2.4,holes))}
 {const w=[],R=rg(183,366,25);/* thin line around the top plate */const g=H.group(u,0,0,T2-.1);g.add(H.plate(top,.25,k.mat('#1e2124',{roughness:.6}),.08,holes))}
 P.forEach(([x,y,n],i)=>{const o=op(x,y),g=H.group(u);for(let j=0;j<o.length;j++){const a=o[j],b=o[(j+1)%o.length];g.add(H.tris([a[0],a[1],T2-2,b[0],b[1],T2-2,b[0],b[1],-15.2,a[0],a[1],T2-2,b[0],b[1],-15.2,a[0],a[1],-15.2],k.mat('#08090a',{roughness:.8})))}H.put(g,H.plate(o,.3,'#060708',.02),0,0,-15.4);
  const c=H.group(u,X(x),-Z(y+49),0);for(let j=0;j<6;j++)H.put(c,H.box(2.8,2.2,17,.4,H.gold(),.2),(j-2.5)*3.9,.6,T2-24);CT.push(c)});
 {const g=H.group(root);for(const c of CT){const w=c.position.clone();u.remove(c);const h=H.group(g);h.rotation.x=-Math.PI/2;h.add(c);c.position.copy(w)}k.part('contacts',g,{zoom:16,n:[0,1,.4]})}
 {const f=H.face(root,'top',0,T2+.15,0),g=H.group(f),lt=H.group(f);P.forEach(([x,y,n],i)=>{const lx=x<648?636:660.5,l=H.group(lt,X(lx),-Z(y-2),0);l.add(H.box(7,5,.3,2,'#060708',.05));const c=h1Lit(k,H.m(3.4),H.m(2),i%3?'#ff9a2a':'#37d15a');H.put(l,c,0,0,.36);H.put(f,H.text(String(n),4.4,'#b9bfc2',{w:600}),X(648.5+(x<648?-34:34)),-Z(y-64),.12)});k.part('status',lt,{zoom:14,n:[0,1,0]});
  H.put(f,H.plate(H.ccw([[526,1383],[772,1383],[787,1416],[510,1416]].map(([x,y])=>[X(x),-Z(y)])),.3,k.mat('#0d0e10',{roughness:.45}),.1),0,0,0)}
 /* ventilated long sides */
 for(const s of [-1,1]){const f=H.face(root,s<0?'front':'rear',s*95.6,-3,0);f.rotation.x+=0;const g=H.group(f,0,0,-1.6);g.add(H.plate(H.ccw([[-140,14],[140,14],[128,-12],[-128,-12]]),1.2,dark(),.3));for(let i=0;i<62;i++){const x=-122+i*4;H.put(g,H.box(1.7,24,2.4,.5,body(),.3),x,1,0)}for(const q of [-1,1]){const e=H.group(g,0,0,.6);e.add(H.capsule(q*146,-14,q*160,8,3,1.4,body()));}}
 /* feet */
 for(const a of [-1,1])for(const b of [-1,1]){const f=H.face(root,'bottom',a*70,-T2+2,b*160);f.add(H.cyl(8,1.9,'#050607'))}
 {const f=H.face(root,'bottom',0,-T2+2,0),g=H.group(f);for(const [a,b] of [[-60,-130],[60,-130],[-60,130],[60,130]]){const q=H.group(g,a,b,0);q.add(H.ring(4,2.5,.6,H.steel()));q.add(H.cyl(2.5,.1,'#000000'))}k.part('m5',g,{zoom:16,n:[0,0,1]})}
 /* ends: raised middle part with the angled outline of the drawing */
 const end=(f,pts)=>{const g=H.group(f);g.add(H.plate(H.ccw(pts),2,body(),.6));return g},EP=[[-64,-28],[64,-28],[48,-9],[40,12],[34,20],[-34,20],[-40,12],[-48,-9]];
 {const f=H.face(root,'left',0,0,188.4-2);end(f,EP);H.put(f,H.box(100*S,18*S,.6,2,k.mat('#050607',{roughness:.3}),.1),0,-10.6,2);const u2=H.group(f,0,4.6,2);u2.add(H.box(22,15,1.4,3,'#07080a',.4));u2.add(H.box(17.4,10.6,2,2.4,k.mat('#131517',{roughness:.85}),.5));H.put(u2,k.box(H.m(9),H.m(.6),H.m(.05),ink),0,0,2.02);H.put(u2,H.cyl(1,.05,ink),-4.6,0,2);H.put(u2,k.box(H.m(1.6),H.m(1.6),H.m(.05),ink),1.6,2,2.02);H.put(u2,k.box(H.m(.5),H.m(2),H.m(.05),ink),.4,1,2.02);k.part('usb',u2,{zoom:6,n:[0,0,1]});
  const l=H.group(f,0,17.6,2);l.add(H.box(11.4,3,.4,1.4,'#060708',.05));const c=h1Lit(k,H.m(9),H.m(1.4),'#2f8bff');H.put(l,c,0,0,.46);k.part('pled',l,{zoom:5,n:[0,0,1]})}
 {const f=H.face(root,'right',0,0,-188.4+2),XL=p=>(p-648.5)*S,YL=p=>(1636.5-p)*S;end(f,EP);H.put(f,H.box(132*S,99*S,.8,2.6,dark(),.2),XL(649),YL(1631.5),1.6);H.put(f,H.text('LAN',3.4,ink,{w:700}),XL(610),YL(1576),3.75);
  H.put(f,H.text('POWER',3.4,ink,{w:700}),XL(672),YL(1576),3.75);
  const g=H.group(f,XL(611),YL(1640),2.4);g.add(H.box(18,27,.5,.4,H.steel(),.1));H.put(g,h1Rj45(k,H,0),0,6.6,.4);H.put(g,h1Rj45(k,H,1),0,-6.6,.4);k.part('lan',g,{zoom:6,n:[0,0,1]});
  const x=H.group(f,XL(677),YL(1634),2.4);x.add(H.box(72*S,80*S,1.4,2.4,'#101214',.3));x.add(H.ring(9.8,7.9,3,'#1d2022'));H.put(x,H.cyl(7.9,.1,'#050607'),0,0,1.4);for(const [a,b] of [[-3.8,1.6],[-1.9,-3.4],[1.9,-3.4],[3.8,1.6]])H.put(x,H.lathe([[0,5],[.8,4.7],[1,4],[1,0]],H.gold(),14),a,b,1.5);for(const [a,b] of [[-9.4,11.4],[9.4,11.4],[9.4,-11.4]])H.put(x,H.hexScrew(2),a,b,1.3);k.part('dcin',x,{zoom:6,n:[0,0,1]})}
}
