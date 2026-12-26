/* Hollyland Solidcom M1. Outlines measured from the line drawings on pages 9 and 10 of the user manual (vector drawings, read at 1000 dpi).
   Base station: 255.5 x 180.4 x 48.5 mm (manual p. 33), 1 unit = 20 mm. Drawing scale 0.21476 mm per pixel; height includes the antenna sockets.
   Beltpack: 105 x 65 mm (manual p. 33), 1 unit = 10 mm. Drawing scale 0.096 mm per pixel; the drawing is about 26 mm deep, see `unsure` in device.js.
   Colours and printed words: product photos at Markertek. */
/* pro: the Solidcom M1 Pro has the same housings with another front on the base station, a 10-pin headset connector and other names */
function buildM1(k,id,pro){return id=='beltpack'?beltM1(k,pro):baseM1(k,pro)}
function baseM1(k,pro){
 const H=HL(k,.05),S=.21476,Y0=127.5,X=p=>(p-437.5)*S,Y=p=>(1246-p)*S-Y0,q=l=>l.map(([x,y])=>[X(x),Y(y)]),root=H.group(null);
 const body=()=>k.mat('#15181a',{roughness:.62}),dark='#0f1113',black='#08090a',ink='#dfe4e6',F=24.1,D=d=>F-d*S;
 const half=(l,r)=>[...l,...l.slice(1,r?undefined:-1).reverse().map(([x,y])=>[875-x,y])];
 const O=[[437,163],[303,163],[275,158],[250,147],[215,143],[77,143],[41,214],[41,402],[48,430],[60,455],[73,485],[83,515],[87,547],[87,840],[82,870],[70,905],[48,935],[30,960],[20,985],[18,995],[18,1173],[52,1245],[200,1245],[240,1243],[262,1236],[293,1227],[437,1227]];
 const I=[[437,197],[303,197],[275,190],[250,180],[225,176],[95,176],[74,221],[74,405],[82,435],[95,465],[107,497],[116,525],[120,549],[120,840],[113,880],[98,915],[78,945],[62,970],[53,990],[50,995],[50,1165],[72,1213],[200,1213],[240,1210],[262,1203],[293,1194],[437,1194]];
 const o=q(half(O)),i=q(half(I)),os=H.inset(o,.35);
 const nt=o.map(([x,y])=>[x,Math.max(y,Y(1227))]);/* the underside is hollow between a front and a rear lip */
 root.add(H.loft([[-F,i],[-F+3.6,o],[D(200),o],[D(200),nt],[D(33.5),nt],[D(33.5),o],[F-6.65,o],[F-6.45,os],[F-6.25,o],[F-2.6,o],[F,i]],body())[0]);
 /* handle and side lugs: pairs of thin plates */
 const hd=q(half([[437,119],[317,119],[300,114],[280,100],[263,100],[218,143],[232,170],[437,170]])),hs=[[330,152],[437,152],[544,152]].map(([x,y])=>H.rr(71*S,20*S,10*S,X(x),Y(y)));
 const lugU=[[90,402],[41,402],[41,632],[68,659],[90,659]],lugL=[[90,852],[66,852],[41,879],[41,955],[90,955]],mir=l=>l.map(([x,y])=>[875-x,y]);
 for(const z of [D(73),D(184)]){H.put(root,H.plate(hd,4,body(),.4,hs),0,0,z);
  for(const f of [l=>l,mir]){const s=f==mir?875:0,mx=x=>f==mir?875-x:x;H.put(root,H.plate(q(f(lugU)),4,body(),.4,[H.rr(24*S,75*S,12*S,X(mx(68)),Y(573))]),0,0,z);H.put(root,H.plate(q(f(lugL)),4,body(),.4,[H.circ(12*S,X(mx(65)),Y(887))]),0,0,z)}}
 for(const s of [-1,1]){const x0=X(87);for(const [a,b] of [[427,658],[856,955]]){const h=(b-a)*S,y=Y((a+b)/2),g=H.box(7,h,15,1,dark,.6);H.put(root,g,s*(-x0+1.5),y,D(154+0)-7.5+4.3-4.3);H.put(root,H.box(1.6,h-3,4.7,.4,'#0c0d0e',.2),s*(-x0+4.6),y,D(119)-2.35)}}
 H.put(root,H.box(57,4,13,1,dark,.6),0,Y(158),D(118)-6.5);
 /* front panel: two steps with a groove */
 const fr=H.group(root,0,0,F),A=q([[120,212],[207,212],[230,225],[260,232],[305,235],[570,235],[610,232],[640,222],[668,212],[757,212],[763,235],[763,405],[755,430],[738,465],[725,500],[718,545],[718,775],[690,806],[607,806],[545,875],[545,1060],[516,1094],[88,1094],[88,1000],[95,975],[110,955],[135,930],[150,900],[160,860],[161,840],[161,545],[157,510],[145,480],[125,440],[111,405],[111,235]]),
 B=q([[130,231],[203,231],[225,243],[260,250],[305,253],[570,253],[615,250],[645,240],[672,231],[746,231],[746,405],[735,435],[718,470],[706,505],[700,545],[700,768],[682,790],[601,790],[528,868],[528,1055],[510,1077],[105,1077],[105,1005],[112,985],[128,965],[150,942],[165,910],[174,860],[175,840],[175,545],[170,505],[158,470],[140,440],[128,405]]);
 if(!pro){ fr.add(H.plate(A,.35,dark,.05));fr.add(H.plate(A,1.1,body(),.2,[H.inset(A,1.7)]));fr.add(H.plate(B,1.1,k.mat('#121517',{roughness:.7}),.25));
 for(const [x,y] of [[162,265],[712,265],[668,757],[138,1043]])H.put(fr,H.hexScrew(6),X(x),Y(y),.9);
 for(const [a,b,c,d] of [[480,291,613,413],[481,317,587,415],[475,338,566,422],[477,364,539,423],[262,528,395,650],[288,525,395,624],[309,519,399,602],[336,518,399,576]]){const g=H.group(fr,0,0,1.05);g.add(H.capsule(X(a),Y(b),X(c),Y(d),1.5,.3,'#33383b'));const n=H.capsule(X(a),Y(b),X(c),Y(d),.9,.05,'#191c1e');n.position.z=H.m(.3);g.add(n)}
 {const t=H.text('SOLIDCOM',4.6,ink);t.rotation.z=-Math.PI/2;H.put(fr,t,X(690),Y(620),1.2)}}else{/* front of the M1 Pro, from the drawing on PDF p. 4 of its quick guide */
  const u=l=>l.map(([x,y])=>[X(x*.6192-6.77),Y(y*.6192+37.5)]),fl=l=>l.map(([x,y])=>[1433-x,y]),L=[[385,1665],[352,1715],[225,1715],[190,1665],[190,1270],[230,1215],[365,1215],[365,745],[268,500],[268,192],[390,192],[440,205],[500,222]],O2=H.ccw(u([...L,...fl(L).reverse()])),ch=[],br=[];
  const W2=13.5;for(let i=0;i<4;i++){const a=336+i*75,b=a+70,t=[208,222,236,236][i],c=[[a-W2,t],[a+W2,t],[a+W2,548],[b+W2,735],[b+W2,1235],[b-W2,1235],[b-W2,735],[a-W2,548]],m1=[[a-W2-1,412],[a+W2+1,412],[a+W2+1,548],[a+W2+11,575],[a-W2+9,575],[a-W2-1,548]],m2=[[b-W2-1,822],[b+W2+1,822],[b+W2+1,975],[b-W2-1,975]];for(const f of [l=>l,fl]){ch.push(H.ccw(u(f(c))));br.push(H.ccw(u(f(m1))),H.ccw(u(f(m2))))}}
  fr.add(H.plate(H.inset(O2,-.9),.25,dark,.05));for(const h of ch)H.put(fr,H.plate(h,.1,'#050607',.02),0,0,.26);fr.add(H.plate(O2,1.1,k.mat('#17191c',{roughness:.6}),.3,ch));for(const h of br)fr.add(H.plate(h,.75,k.mat('#101214',{roughness:.7}),.1));
  const t=H.text('M1 Pro',4,ink);t.rotation.z=-Math.PI/2;H.put(fr,t,X(1125*.6192-6.77),Y(1060*.6192+37.5),.06)}
 {const l=[['POWER',113],['4 WIRE',250],['USB',360],['3/8"',457],['2 WIRE',640],['POE/LAN',775]],w={POWER:44,'4 WIRE':42,USB:28,'3/8"':28,'2 WIRE':42,'POE/LAN':52};for(const [t,x] of l)H.put(fr,H.text(t,3.1,ink),X(x),Y(1160),.05);for(let j=0;j<5;j++){const a=l[j][1]+w[l[j][0]]+8,b=l[j+1][1]-w[l[j+1][0]]-8;if(b-a>6)H.put(fr,k.box(H.m((b-a)*S),H.m(.35),H.m(.03),ink),X((a+b)/2),Y(1160),.03)}}
 /* display */
 {const g=H.group(fr,X(350),Y(928.5),1.1);g.add(H.plate(H.rr(336*S,229*S,5),.9,'#0e1011',.2,[H.rr(316*S,211*S,2.4)]));const p=H.box(317*S,212*S,.3,2.4,'#050607',.05);g.add(p);const d=k.screen(H.m(52),H.m(39),640,(c,w,h,s)=>pro?M1ProHome(c,w,h):M1Screen.base(c,w,h,s.base));H.put(g,d,0,0,.36);k.part('lcd',g,{zoom:7,n:[0,0,1]})}
 /* five hexagonal keys */
 const hex=(w,h,up)=>{const a=w/2*S,b=h/2*S,c=.36;return (up?[[a,0],[a*(1-c),b],[-a*(1-c),b],[-a,0],[-a*(1-c),-b],[a*(1-c),-b]]:[[a,b*(1-c)],[0,b],[-a,b*(1-c)],[-a,-b*(1-c)],[0,-b],[a,-b*(1-c)]])};
 const tri=(r,s=3)=>{const g=new k.T.Mesh(new k.T.CircleGeometry(H.m(1.7),s),new k.T.MeshBasicMaterial({color:'#c4cacc',toneMapped:false}));g.userData.ink=1;g.rotation.z=r;return g};
 for(const [n,x,y,a,ns] of [['up',650,864,Math.PI/2,3],['left',585,929,Math.PI,3],['ok',650,928,Math.PI/4,4],['right',716,929,0,3],['down',650,996,-Math.PI/2,3]]){const g=H.group(fr,X(x),Y(y),0);g.add(H.plate(n=='ok'?hex(56,52,1):n=='up'||n=='down'?hex(46,50,1):hex(50,46,0),1.8,black,.45));H.put(g,tri(a,ns),0,0,1.83);k.part(n,g,{press:.04,zoom:6,n:[0,0,1]})}
 /* antenna sockets */
 {const g=H.group(root);for(const x of [-63.4,63.4]){const f=H.face(g,'top',x,Y(143),F-26.3);f.add(H.box(25.8,25.8,.8,3,dark));for(const a of [-9.5,9.5])for(const b of [-9.5,9.5])H.put(f,H.hexScrew(1.9),a,b,.6);
   H.put(f,H.lathe([[0,0],[6.9,0],[6.9,10.4],[8.1,10.9],[8.1,15.4],[7,16],[7,17.4],[6.2,17.8],[4.4,17.8],[4.4,8],[0,8]],k.mat('#16181a',{metalness:.35,roughness:.45})),0,0,.2);H.put(f,H.cyl(1.1,7,H.gold()),0,0,8.2);for(let j=0;j<24;j++){const t=j/24*Math.PI*2,b=k.box(H.m(.5),H.m(.9),H.m(4),'#0f1112');b.position.set(H.m(8.1*Math.cos(t)),H.m(8.1*Math.sin(t)),H.m(13.3));b.rotation.z=t;f.add(b)}}
  k.part('ant',g,{zoom:12,az:0,n:[0,1,0]})}
 {const g=H.group(root);for(const x of [-63.4,63.4]){const f=H.face(g,'top',x,Y(143)+17.5,F-26.3);f.add(H.lathe([[0,0],[8.6,0],[8.6,9],[7.4,11],[7.4,14],[9.4,15],[9.4,26],[7.6,28],[7.6,372],[8.8,373],[8.8,388],[7.6,390],[0,390]],k.mat('#4a5054',{roughness:.6})))}k.extra('rods',g);k.part('rods',g,{zoom:40,n:[0,0,1]})}
 /* right side: power button */
 {const f=H.face(root,'rear',-X(87),Y(765),D(118)),g=H.group(f);g.add(H.ring(9.4,6.2,2.2,k.mat('#2c3134',{metalness:.5,roughness:.4})));g.add(H.cyl(6.2,.2,'#0a0b0c'));const b=H.group(g);b.add(H.cyl(6,1.7,'#1a1d1f'));const L='#d7dcde';{const r=new k.T.Mesh(new k.T.RingGeometry(H.m(2),H.m(2.7),32,1,Math.PI*.68,Math.PI*1.64),new k.T.MeshBasicMaterial({color:L,toneMapped:false}));r.userData.ink=1;H.put(b,r,0,0,1.74);H.put(b,k.box(H.m(.7),H.m(2.6),H.m(.03),L),0,1.7,1.72)}k.part('power',g,{zoom:8,n:[0,0,1]})}
 /* rear */
 {const f=H.face(root,'right',0,0,-F),XR=p=>(p-444)*S;for(const [x,y] of [[94,222],[304,208],[583,208],[793,222],[129,503],[759,503],[751,772],[137,847],[68,1076],[819,1076],[369,1184]])H.put(f,H.hexScrew(4.4),XR(x),Y(y),-.1);
  const g=H.group(f);for(const y of [466,567]){H.put(g,H.lathe([[0,.1],[4.1,.1],[4.1,1],[8.1,1],[8.1,0]],k.mat('#b9963c',{metalness:.8,roughness:.35})),0,Y(y),0);for(const r of [4.4,5])H.put(g,H.ring(4.3,4.05,.25,'#6d5719'),0,Y(y),.3);H.put(g,H.cyl(4,.12,'#090a0a'),0,Y(y),.05)}k.part('screwback',g,{zoom:8,n:[0,0,1]});
  const b=H.group(f);for(const [x0,x1] of [[256,437],[451,632]]){const w=(x1-x0)*S,cx=XR((x0+x1)/2),h=(1050-666)*S,cy=Y((666+1050)/2);H.put(b,H.box(w,h,.8,1.4,'#1c1f21',.2),cx,cy,0);for(let j=0;j<9;j++)H.put(b,k.box(H.m(.9),H.m((990-672)*S),H.m(.6),'#2b2f32'),cx+(j-4)*3.7,Y(831),1);for(const y of [806,942])for(const s of [-1,1])H.put(b,H.hexScrew(1.7),cx+s*12.9,Y(y),.9);for(const s of [-1,1])H.put(b,H.box(1.2,4.4,2.6,.4,H.gold(),.2),cx+s*16.5,Y(1036),.6)}
  H.put(b,H.box(399*S,67*S,2.9,1.6,'#1b1e20',.5),XR(443.5),Y(1083.5),0);for(const x of [230,657])H.put(b,H.box(42*S,52*S,2.7,1.4,'#15181a',.5),XR(x),Y(875),0);k.part('battery',b,{zoom:10,n:[0,0,1]})}
 /* bottom: connectors. In the drawing up is the front */
 {const f=H.face(root,'bottom',0,Y(1227),0),XB=p=>(p-457.5)*S,YB=p=>(172.5-p)*S;H.put(f,H.box(790*S,166*S,.5,1,'#15181a',.1),0,YB(178),-.1);
  const E=(id,x)=>{const g=H.ethercon(132*S,162*S,57*S);H.put(f,g,XB(x),YB(176),.3);k.part(id,g,{zoom:7,n:[0,0,1]})};E('pwr',136);E('w4',270);E('poe',777);
  const x=H.xlr3f(132*S,162*S,57*S);H.put(f,x,XB(643),YB(176),.3);k.part('w2',x,{zoom:7,n:[0,0,1]});
  const u=H.usba(55*S,88*S);H.put(f,u,XB(379.5),YB(184),.3);k.part('usb',u,{zoom:6,n:[0,0,1]});H.put(f,H.cyl(1.1,.1,'#050607'),XB(379),YB(112),.4);
  const s=H.group(f,XB(457),YB(172),.3);s.add(H.lathe([[0,.1],[4,.1],[4,2],[7,2],[7,0]],k.mat('#b9963c',{metalness:.8,roughness:.35})));H.put(s,H.cyl(3.9,.12,'#090a0a'),0,0,.2);k.part('screwbottom',s,{zoom:7,n:[0,0,1]})}
}
function beltM1(k,pro){
 const H=HL(k,.1),S=.096,Y0=53.3,X=p=>(p-374)*S,Y=p=>(1197-p)*S-Y0,Ys=p=>Y(p-391),root=H.group(null),ZR=-13,ZF=13.1;
 const teal=()=>k.mat('#101b1f',{roughness:.6}),blk=()=>k.mat('#0c0e0f',{roughness:.7}),dk='#0c0d0e',ink='#d3d9db';
 /* outline columns, clockwise from the top left: [outer, narrower ring (3 mm behind the front), front ring [x,y,dz], rear ring] */
 const cl=x=>Math.max(87,Math.min(663,x)),C=[
  [[93,87],[93,87],[214,187]],[[237,87],[237,87],[240,162]],[[267,110],[267,110],[275,162]],[[478,110],[478,110],[470,162]],[[506,88],[506,88],[506,162]],[[652,87],[652,87],[530,186]],[[663,95],[663,95],[540,196]],[[712,165],[663,165],[555,211]],[[712,272],[663,272],[555,329]],[[690,310],[663,330],[594,374,-1.06]],[[690,328],[663,370],[594,460,-1.06]],
  [[690,930],[663,900],[594,843,-1.06]],[[712,965],[663,965],[555,870]],[[712,1155],[663,1155],[555,1150]],[[700,1180],[663,1185],[553,1158]],[[680,1197],[660,1197],[545,1161]],[[72,1197],[90,1197],[200,1161]],[[50,1180],[87,1185],[194,1158]],[[35,1152],[87,1155],[192,1150]],[[35,968],[87,965],[192,870]],[[55,938],[87,900],[155,843,-1.06]],[[57,328],[87,370],[155,465,-1.06]],[[57,308],[87,330],[155,374,-1.06]],[[35,272],[87,272],[188,329]],[[35,162],[87,165],[188,213]],[[90,95],[90,95],[205,196]]].reverse();
 const P=(i,f)=>C.map(c=>{const p=c[i];return f?f(p):[X(p[0]),Y(p[1]),p[2]||0]}),rear=P(0,([x,y])=>[X(cl(x)),Y(Math.max(161,Math.min(1151,y)))]),n=C.length;
 const top=i=>{const a=C[i][0][1],b=C[(i+1)%n][0][1];return Math.max(a,b)<=328};
 const [b1,b2]=H.loft([[ZR,rear],[ZR+4.1,P(0)],[ZF-7.3,P(0)],[ZF-3,P(1)],[ZF,P(2)]],blk(),{front:false,col:top,mat2:teal()});root.add(b1,b2);
 /* the front: flat top, sunk middle with display and keys, flat bottom */
 const poly=(l,mt)=>{const v=[],q=l.map(([x,y,d])=>[X(x),Y(y),ZF+(d||0)]);for(let i=1;i<q.length-1;i++)v.push(...q[0],...q[i+1],...q[i]);root.add(H.tris(v,mt))};
 poly([[240,162],[506,162],[530,186],[555,211],[555,329],[188,329],[188,213],[214,187]],teal());poly([[188,329],[555,329],[594,374,-1.06],[155,374,-1.06]],teal());poly([[155,374,-1.06],[594,374,-1.06],[594,843,-1.06],[155,843,-1.06]],teal());poly([[155,843,-1.06],[594,843,-1.06],[555,870],[192,870]],teal());poly([[192,870],[555,870],[555,1161],[192,1161]],blk());
 const fr=H.group(root,0,0,ZF),lo=H.group(root,0,0,ZF-1.06);
 fr.add(H.plate([[193,870],[553,870],[594,848],[594,930],[523,996],[225,996],[153,938],[153,848]].map(([x,y])=>[X(x),Y(y)]).slice(0,2).concat([[555,968],[523,996],[225,996],[192,969]].map(([x,y])=>[X(x),Y(y)])),.35,teal(),.1));
 {const g=H.box(224*S,68*S,.5,1.2,'#10191c',.15);H.put(fr,g,X(371.5),Y(938),.3);H.put(fr,H.text(pro?'M1 Pro':'SOLIDCOM',2.7,ink),X(371.5),Y(938),.83)}
 {const g=H.group(lo,X(371),Y(506),0);g.add(H.box(339*S,186*S,.4,2.3,'#050607',.1));const d=k.screen(H.m(29),H.m(14.5),512,(c,w,h,s)=>M1Screen.belt(c,w,h,s.belt));H.put(g,d,0,0,.43);k.part('disp',g,{zoom:5.5,n:[0,0,1]})}
 const lamps={};for(const [id,l,x,s] of [['a','A',246.5,1],['b','B',372,0],['c','C',497.5,1]]){const g=H.group(lo,X(x),Y(722),0);H.put(g,s?H.box(90*S,92*S,1,2.4,'#0f1112',.3):H.cyl(44.5*S,1,'#0f1112'),0,0,0);
  const t=k.screen(H.m(5.4),H.m(5.4),96,(c,w,h,st)=>{const v=((st.belt||{}).lamp||{})[id]||'white';c.fillStyle='#0f1112';c.fillRect(0,0,w,h);c.fillStyle={off:'#4a5053',white:'#f2f5f5',orange:'#ff9a2e'}[v];c.font='600 '+h*.92+'px Barlow,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l,w/2,h*.54)});H.put(g,t,0,0,1.03);k.part(id,g,{press:.05,zoom:5,n:[0,0,1]})}
 for(const [x,a,nn] of [[246.5,Math.PI,3],[372,Math.PI/4,4],[497.5,0,3]]){const t=new k.T.Mesh(new k.T.CircleGeometry(H.m(1.05),nn),new k.T.MeshBasicMaterial({color:ink,toneMapped:false}));t.userData.ink=1;t.rotation.z=a;H.put(lo,t,X(x),Y(803),.04)}
 /* top: antennas, TALK key, four lights */
 {const g=H.group(root);for(const x of [167,574]){const f=H.face(g,'top',X(x),Y(87),0);f.add(H.cyl(6,.9,'#0e0f10'));H.put(f,H.cyl(5.2,7.6,'#111314'),0,0,.8);f.add(H.lathe([[5.2,8.4],[4.7,8.6],[4.3,11],[3.6,14],[2.4,17.6],[1.8,19.6],[1.65,22],[0,22]],'#111314'));H.put(f,H.cyl(.95,7.2,'#1b1d1e'),0,0,21.8);for(let j=0;j<8;j++)H.put(f,H.ring(1.15,.8,.35,'#0c0d0e'),0,0,22.4+j*.8);f.add(H.lathe([[0,29],[1.2,29],[1.75,29.6],[1.75,40.4],[1.2,41],[0,41]],'#111314'))}k.part('bpant',g,{zoom:12,n:[0,0,1]})}
 {const f=H.face(root,'top',0,Y(110),0),YT=p=>(243-p)*S,g=H.group(f,X(374.5),YT(230),0);g.add(H.plate(H.rr(164*S,153*S,2.6),4.1,teal(),.4,[H.rr(142*S,132*S,1.9)]));const b=H.group(g);b.add(H.box(139*S,129*S,7.6,2,'#121415',.5));H.put(b,H.text('TALK',3.6,ink),0,0,7.63);k.part('talk',b,{press:.08,zoom:6,n:[0,0,1]});const L=H.group(f);for(const x of [304,351,398,445])H.put(L,H.cyl(.85,.12,k.mat('#f4f7f7',{emissive:'#8d9696'})),X(x),YT(329),0);k.part('leds',L,{zoom:6,n:[0,0,1]});H.put(f,H.box(103*S,.9,.1,.2,dk,.03),X(376),YT(124),0)}
 /* left side: battery door and USB-C */
 const side=(s,x,y)=>H.face(root,s,x,y,0);
 {const f=side('front',X(57),0),Z=p=>(p-247)*S;H.put(f,H.plate([[139,714],[328,714],[328,1318],[139,1318]].map(([x,y])=>[Z(x),Ys(y)]),.5,blk(),.2),0,0,0);const g=H.group(f,0,0,.5);g.add(H.box(136*S,547*S,.5,1,'#17191a',.15));g.position.x=H.m(Z(223));g.position.y=H.m(Ys(1018.5));for(const x of [162,284.5])H.put(g,H.box(13*S,48*S,.7,.2,'#1f2223',.1),(x-223)*S,(1018.5-801)*S,0);H.put(g,k.box(H.m(110*S),H.m(.25),H.m(.1),dk),0,(1018.5-790)*S,.5);
  const l=H.group(g,0,(1018.5-1169)*S,.5);l.add(H.box(37*S,108*S,.12,1.7,dk,.03));const n=H.box(35*S,82*S,.8,1.6,'#24282a',.2);H.put(l,n,0,1.3,.1);for(let j=0;j<6;j++)H.put(l,k.box(H.m(2.8),H.m(.22),H.m(.15),dk),0,2.6-j*.75,.92);k.part('latch',g,{zoom:9,n:[0,0,1],at:[0,H.m(-14),0]});
  const u=side('front',X(35),0),c=H.usbc(95*S,37*S);c.rotation.z=Math.PI/2;H.put(u,c,Z(227),Ys(1411),0);k.part('usbc',c,{zoom:6,n:[0,0,1]});H.put(u,H.text('USB',2.6,ink),Z(227),Ys(1495),.04)}
 /* right side: volume keys and power switch */
 {const f=side('rear',X(690),0),Z=p=>(p-650)*S;H.put(f,H.plate([[568,714],[758,714],[758,1318],[568,1318]].map(([x,y])=>[Z(x),Ys(y)]),.5,blk(),.2),0,0,0);const g=H.group(f,Z(671),0,.5);H.put(g,H.box(128*S,257*S,.25,3,'#0d0e0f',.05),0,Ys(871.5),0);for(const [id,t,y] of [['volup','+',805],['voldn','−',937.5]]){const b=H.group(g,0,Ys(y),.2);b.add(H.box(86*S,84*S,1,2.3,'#191c1d',.3));H.put(b,H.text(t,6,ink),0,0,1.03);k.part(id,b,{press:.05,zoom:6,n:[0,0,1]})}
  const u=side('rear',X(712),0),w=H.group(u,Z(660),Ys(1413),0);w.add(H.box(82*S,112*S,.4,1.8,'#0b0c0d',.1));const n=H.box(57*S,64*S,1.1,.8,'#222628',.2);H.put(w,n,0,0,.3);for(let j=-1;j<2;j++)H.put(w,k.box(H.m(4.6),H.m(.3),H.m(.2),'#0b0c0d'),0,j*.9,1.38);k.part('bpower',w,{zoom:6,n:[0,0,1]});H.put(u,H.text('POWER',2.6,ink),Z(660),Ys(1495),.04)}
 /* clip */
 {const g=H.group(root),pt=[[170,102],[115,102],[97,94],[85,82],[83,68],[88,54],[98,43],[115,37],[290,37],[340,43],[555,77],[580,78],[605,74],[653,62]],c=new k.T.CatmullRomCurve3(pt.map(([x,y])=>new k.T.Vector3((x-374)*S,(108-y)*S,0)),false,'centripetal').getPoints(60).map(p=>[p.x,p.y]),L=[],R=[];c.forEach((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/d*.45,ny=(b[0]-a[0])/d*.45;L.push([p[0]+nx,p[1]+ny]);R.push([p[0]-nx,p[1]-ny])});
  const b=H.plate([...L,...R.reverse()],36.3,H.steel(),.1);b.rotation.x=-Math.PI/2;b.position.set(0,H.m(Ys(1231)),H.m(ZR));g.add(b);const pl=H.box(422*S,39.5,1.1,1,'#1a1d1e',.4);pl.rotation.y=Math.PI;pl.position.set(H.m(X(376)),H.m(Ys(1042)),H.m(ZR+.1));g.add(pl);k.part('clip',g,{zoom:12,n:[0,0,-1]})}
 /* bottom. In the drawing up is the front */
 {const f=H.face(root,'bottom',0,Y(1197),0),YB=p=>(188-p)*S,c=H.group(f,X(184),YB(196),0);c.add(H.box(160*S,122*S,.3,.6,'#0c0d0e',.1));for(const x of [156.5,211])H.put(c,H.box(47*S,55*S,.4,.4,H.gold(),.1),(x-184)*S,.1,.2);k.part('contacts',c,{zoom:6,n:[0,0,1]});
  const h=H.group(f,X(375),YB(200),0);h.add(H.ring(76*S,52*S,1.6,H.steel()));h.add(H.cyl(52*S,.2,'#0a0b0b'));H.put(h,H.ring(50*S,34*S,.9,'#0d0e0f'),0,0,.2);H.put(h,H.cyl(33*S,.8,'#d8d2c2'),0,0,.2);H.put(h,k.box(H.m(22*S),H.m(10*S),H.m(1),'#0a0b0b'),0,50*S,.7);if(pro){for(let j=0;j<8;j++){const t=(j+.5)/8*Math.PI*2;H.put(h,H.cyl(.4,.5,H.gold(),{seg:12}),Math.cos(t)*2.25,Math.sin(t)*2.25,1)}for(const y of [.8,-.8])H.put(h,H.cyl(.4,.5,H.gold(),{seg:12}),0,y,1)}else{H.put(h,H.cyl(.5,.5,H.gold(),{seg:12}),0,0,1);for(let j=0;j<7;j++){const t=Math.PI/2+j/7*Math.PI*2;H.put(h,H.cyl(.5,.5,H.gold(),{seg:12}),Math.cos(t)*2.05,Math.sin(t)*2.05,1)}}k.part(pro?'b10':'b8',h,{zoom:6,n:[0,0,1]});
  const j=H.group(f,X(545),YB(190),0);j.add(H.plate(H.rr(66*S,56*S,1.6),.5,'#0c0d0e',.1,[H.circ(1.9)]));j.add(H.ring(2.2,1.75,.7,H.steel()));j.add(H.cyl(1.8,.05,'#000000'));k.part('jack',j,{zoom:6,n:[0,0,1]});
  H.put(f,H.text('HEADSET',2.3,ink),X(545),YB(245),.04)}
}
