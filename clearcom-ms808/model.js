/* MS-808 and IS-808, 3D model. 1 unit = 25 mm. 482.6 x 88.9 x 228.6 mm (manual, specifications: 19 x 3.5 x 9 inch).
   Measured on figure 1 (whole front, flattened) and figure 12 (right half, straight on, 8.746 px/mm).
   The manual has black and white pictures only, so the model uses neutral greys. */
function buildM8(k,model){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,cs,glow}=L,A=k.scene,is=model=='is808',two=model=='ms808c';
 const W=482.6,H=88.9,D=228.6,FZ=D/2,F=k.group(null,0,0,m(FZ)),X=v=>v-W/2,Y=v=>H/2-v,fx=v=>X(253.459+v/8.746),fy=v=>Y(-1.931+v/8.746),q=v=>v/8.746;
 const G=p=>k.group(p||F,0,0,0),P=(i,o,z=4,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),Q=s=>s||{},WH='#ecece8';
 const pan=(o={})=>mat('#3c3d3f',{roughness:.75,envMapIntensity:.14,...o}),lid=()=>mat('#4a4b4d',{roughness:1,metalness:0,envMapIntensity:.03}),pale=(o={})=>mat('#c9c9c6',{roughness:.6,envMapIntensity:.2,...o});
 const tx=(p,t,x,y,h=2.2,o={})=>L.txt(p,t,x,y,h,{color:WH,w:500,...o});
 /* ---- front plate and case ---- */
 {const sl=[];for(const x of [7.95,W-7.95])for(const y of [6.35,82.55])sl.push(rr(X(x),Y(y),9.6,6.6,3.2));const p=k.ext(shp(rr(0,0,W,H,.8),sl),m(3),pan(),m(.25));p.position.z=-m(3);F.add(p);
  const g=G();for(const x of [7.95,W-7.95])for(const y of [6.35,82.55])at(g,k.frame(m(9.8),m(6.8),m(.05),m(.25),m(3.2),mat('#7d7e80')),X(x),Y(y),0);P('ear',g,9)}
 {const g=G(A);at(g,k.box(m(432),m(86),m(D-3.2),lid()),0,-.4,-1.6);k.part('cover',g,{n:[0,1,0],zoom:16})}
 const tube=(p,pts,r,mt,n=90)=>{const c=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v.map(m))));const o=k.mesh(new T.TubeGeometry(c,n,m(r),16),mt);p.add(o);return c};
 {const g=G();for(const x of [24.5,W-24.5]){const a=X(x),t=Y(18),b=Y(71),z=33,c=6,pts=[[a,t,0],[a,t,z-c-6],[a,t,z-c],[a,t-1.8,z-1.8],[a,t-c,z],[a,t-c-6,z],[a,b+c+6,z],[a,b+c,z],[a,b+1.8,z-1.8],[a,b,z-c],[a,b,z-c-6],[a,b,0]];tube(g,pts,4.3,steel('#cfcfcb'),140)}P('handle',g,11)}
 /* ---- left half: breaker, short light, power switch, names, speaker ---- */
 {const g=k.group(F,m(X(52)),m(Y(30)),0),n=new T.Group;g.add(turn([[7.5,0],[7.5,1.4],[7,2],[5,2],[4.9,1]],steel('#d2d2ce'),44));n.add(turn([[4.1,0],[4.1,3.4],[3.6,3.9],[0,3.9]],blk({roughness:.45}),32));g.add(n);const f=s=>{n.position.z=m(s.trip?3:0)};f({});k.screens.push(f);k.part('reset',g,{n:[0,0,1],zoom:2.8,press:.04});tx(F,'Push To',X(50.4),Y(12.4));tx(F,'Reset',X(50.4),Y(16.6))}
 {const g=k.group(F,m(X(69.7)),m(Y(30)),0);g.add(turn([[4.2,0],[4.2,.7],[3.7,1],[2.7,1]],blk(),32));const o=turn([[2.6,0],[2.6,1.6],[1.7,3],[0,3.4]],mat('#5a1c1c',{roughness:.3}),28);g.add(o);const f=s=>glow(o.material,s.trip&&s.pwr!==0?'#ff2a20':null,'#5a1c1c',1);f({});k.screens.push(f);P('short',g,2.4);tx(F,'Short',X(69.2),Y(22.4))}
 {const g=k.group(F,m(X(50)),m(Y(69.2)),0),n=new T.Group;g.add(k.frame(m(15),m(31.4),m(1.6),m(1.8),m(1.4),blk()));at(g,k.box(m(12),m(28),m(.2),flat('#050506')),0,0,.1);const o=k.ext(shp(rr(0,0,11,27,.6)),m(3.6),mat('#d9d9d4',{roughness:.35}),m(.5));n.add(o);g.add(n);const f=s=>{n.rotation.x=(s.pwr===0?1:-1)*.11;glow(o.material,s.pwr===0?null:'#f2f2ea','#a9a9a5',.4)};f({pwr:1});k.screens.push(f);k.part('power',g,{n:[0,0,1],zoom:3})}
 const scr=(p,x,y,r=2.9)=>cs(p,x,y,.05,r,mat('#1b1c1e',{roughness:.5}));
 for(const [x,y] of [[82.3,42.4],[82.3,50.5]])scr(F,X(x),Y(y));for(const y of [388,610])scr(F,fx(62),fy(y));
 {const nm=k.text('CLEAR-COM',{h:1,color:WH,w:700}),r=k.text('CLEAR-COM',{h:m(40)/nm.geometry.parameters.width,color:WH,w:700});at(F,r,X(171),Y(8),.1);tx(F,'DLC Series',X(171),Y(18.8),3.4);tx(F,is?'IS-808':'MS-808',X(171),Y(25.2),2.9)}
 {const x0=91.9,x1=248.9,y0=30.5,y1=83.9,cx=X((x0+x1)/2),cy=Y((y0+y1)/2),g=k.group(F,m(cx),m(cy),0),w=x1-x0,h=y1-y0,hs=[];for(let i=0;i<9;i++)hs.push(rr(X(140.5+i*7.7)-cx,Y(57.3)-cy,4.5,44.4,2.2));
  at(g,k.box(m(w+.7),m(h+.7),m(.1),flat('#08090a')),0,0,.05);const c=k.ext(new T.Shape(shp(circ(X(171.3)-cx,Y(57.3)-cy,33,48,24)).getPoints()),m(.05),flat('#0b0c0d'),0);at(g,c,0,0,.12);g.add(k.ext(shp(rr(0,0,w,h,.3),hs),m(1.2),pan(),m(.1)).translateZ(m(.15)));for(const y of [44.7,71.5])at(g,scr(new T.Group,0,0),X(97.5)-cx,Y(y)-cy,1.4);P('speaker',g,7)}
 /* ---- top row ---- */
 const lever=(p,i,x,y,pos,o={})=>{const g=k.group(p,m(x),m(y),m(o.z||0)),n=new T.Group;g.add(L.hex(4,1.5));g.add(turn([[3,1.4],[3,3.6],[2.6,4],[1.7,4],[1.6,3.2]],nk(),32));n.add(turn([[1.1,0],[1.5,7],[1.9,11],[1.5,12.2],[0,12.5]],nk(),20));n.position.z=m(2.6);g.add(n);const f=s=>{n.rotation.x=-pos(s)*.24};f({});k.screens.push(f);k.part(i,g,{n:[0,0,1],zoom:2.8})};
 const TY=fy(160);
 lever(F,'spk',fx(175),fy(147),s=>s.spk===0?-1:1);tx(F,'Speaker',fx(176),fy(42),2.6);tx(F,'On',fx(176),fy(79),2.6);tx(F,'Off',fx(176),fy(209),2.6);
 lever(F,'mic',fx(1465),fy(145),s=>s.mic?1:-1);tx(F,'Mic.',fx(1462),fy(41),2.6);tx(F,'On',fx(1462),fy(78),2.6);tx(F,'Off',fx(1462),fy(208),2.6);
 for(const [i,x,c,t] of [['call',332,'#8d8e8f','Call'],['sa',521,'#1a1b1d','S/A'],['blank',717,'#1a1b1d','']]){const g=k.group(F,m(fx(x)),m(fy(164)),0),n=new T.Group;g.add(turn([[4.9,0],[4.9,9.6],[4.5,10],[4,10],[3.9,2]],steel('#c9c9c5'),40));const o=turn([[3.8,0],[3.8,10.8],[3.3,11.4],[0,11.6]],mat(c,{roughness:.4}),36);n.add(o);g.add(n);if(i=='call'){const f=s=>glow(o.material,null,c);k.screens.push(f)}k.part(i,g,{n:[0,0,1],zoom:2.6,press:.05});if(t)tx(F,t,fx(x),fy(79),2.8)}
 ink(F,rr(fx(717.5),fy(58.5),19.5,7.2,.2),WH,.06);
 for(const [i,x,t] of [['pgm',914,'Program'],['side',1110,'Sidetone'],['vol',1311,'Intercom']]){const g=k.group(F,m(fx(x)),m(fy(157)),0),n=new T.Group;n.add(turn([[4.6,.4],[4.6,9],[4.3,9.5],[0,9.5]],pale({roughness:.45}),44));const z=at(n,k.box(m(.55),m(4.2),m(.1),flat('#0b0c0d')),0,2.2,9.56);g.add(n);const f=s=>{n.rotation.z=(150-300*(s.kn?.[i]??0.02))*Math.PI/180};f({});k.screens.push(f);k.part(i,g,{n:[0,0,1],zoom:2.6,turn:1});tx(F,t,fx(x),fy(42),2.6);tx(F,'Volume',fx(x),fy(78),2.6)}
 /* ---- brackets round the two module places ---- */
 {const l=(a,b,c,d)=>line(F,fx(a),fy(b),fx(c),fy(d),.45,WH);l(157,243,752,243);l(922,243,1483,243);l(157,243,157,258);l(1483,243,1483,258);l(157,748,752,748);l(922,748,1483,748);l(157,748,157,734);l(1483,748,1483,734);tx(F,'A  B  C  D',fx(837),fy(243),2.7);tx(F,'E  F  G  H',fx(837),fy(750),2.7)}
 /* the opening for the modules */
 ink(F,rr((fx(152)+fx(1476))/2,(fy(262)+fy(722))/2,fx(1476)-fx(152),fy(262)-fy(722),.3),'#0a0b0c',.03);
 /* ---- modules ---- */
 const face=(p,cx,cy,w,h,box)=>{at(p,k.box(m(w),m(h),m(1.6),mat('#232426',{roughness:.7})),cx,cy,.9);const n=Math.floor(h/1.52);for(let i=0;i<=n;i++){const y=cy+h/2-.6-i*1.52;let s=[[cx-w/2+.3,cx+w/2-.3]];for(const [a,b,c,d] of box)if(y<b+.3&&y>d-.3)s=s.flatMap(([u,v])=>c<=u||a>=v?[[u,v]]:[[u,a],[c,v]].filter(z=>z[1]-z[0]>.4));for(const [u,v] of s)if(y-.35>cy-h/2)ink(p,rr((u+v)/2,y,v-u,.62,.05),'#c4c4c0',1.76)}};
 const thumb=(p,x,y)=>{const g=turn([[3.1,1.7],[3.1,5.4],[2.7,6],[0,6]],blk({roughness:.5}),30);at(p,g,x,y,0);for(let i=0;i<18;i++){const a=i/18*6.283;at(p,k.box(m(.35),m(.35),m(3.4),blk()),x+3.1*Math.cos(a),y+3.1*Math.sin(a),3.7)}};
 const btn=(p,i,x,y,w,h,lit,o={})=>{const g=k.group(p,m(x),m(y),m(1.7)),n=new T.Group;at(g,k.box(m(w+1.6),m(h+1.6),m(.2),flat('#08090a')),0,0,0);n.add(k.ext(shp(rr(0,0,w,h,.7)),m(9),mat('#e9e9e4',{roughness:.4}),m(.6)));g.add(n);const c=n.children[0],f=s=>{const v=lit(s);glow(c.material,v?(v==2?'#ffffff':'#e8e6da'):null,'#dcdcd6',v==2?1.05:.3);n.position.z=m(o.lock&&o.lock(s)?-3.4:0)};f({pwr:1});k.screens.push(f);k.part(i,g,{n:[0,0,1],zoom:3,press:.05})};
 const lab=(p,a,b,y0,y1)=>at(p,k.box(m(q(b-a)),m(q(y1-y0)),m(.3),mat('#e6e6e1',{roughness:.6})),(fx(a)+fx(b))/2,(fy(y0)+fy(y1))/2,1.85);
 const ch4=(dy,ab,id)=>{const g=k.group(F,0,m(dy),0),b=(a,c,d,e)=>[fx(a),fy(c),fx(d),fy(e)],R=(a,c,d,e)=>ink(g,rr((fx(a)+fx(d))/2,(fy(c)+fy(e))/2,q(d-a),q(e-c),.1),'#17181a',1.74);
  const bx=[[185,285,303,322],[233,322,303,438],[172,446,303,490],[1340,303,1418,438]];const body=G(g);face(body,(fx(165)+fx(1465))/2,(fy(275)+fy(491))/2,q(1300),q(216),bx.map(v=>b(...v)));P(id,body,8);
  const z={z:1.8};tx(g,'Listen',fx(244),fy(303),2.4,z);tx(g,'On',fx(272),fy(341),2.4,z);tx(g,'Off',fx(270),fy(395),2.4,z);tx(g,'CH-4',fx(239),fy(469),3.2,z);
  for(const [y,h] of [[368,5],[428,13]]){ink(g,rr(fx(272),fy(y),q(48),.3,.05),WH,1.8);ink(g,rr(fx(272),fy(y)+q(h)/2,q(28),q(h),.05),WH,1.8)}
  tx(g,'Talk',fx(1381),fy(320),2.4,z);tx(g,'On',fx(1371),fy(352),2.4,z);tx(g,'Off',fx(1371),fy(387),2.4,z);tx(g,'(On)',fx(1371),fy(422),2.4,z);
  thumb(g,fx(195),fy(390));thumb(g,fx(1440),fy(390));
  [378,640,900,1168].forEach((x,i)=>{const c=ab[i];btn(g,'lis'+c,fx(x),fy(355),14.8,16,s=>s.pwr===0?0:Q(s.call)[c]?2:Q(s.lis)[c]?1:0,{lock:s=>Q(s.lis)[c]});lever(g,'talk'+c,fx([507,773,1034,1298][i]),fy(388),s=>({on:1,off:0,mom:-1})[Q(s.talk)[c]||'off'],{z:1.7})});
  for(const [a,b] of [[305,556],[568,817],[828,1077],[1090,1338]])lab(g,a,b,441,490)};
 const ifb4=()=>{const g=G(),b=(a,c,d,e)=>[fx(a),fy(c),fx(d),fy(e)];const body=G(g);face(body,(fx(165)+fx(1465))/2,(fy(503)+fy(713))/2,q(1300),q(210),[b(508,500,1132,716),b(168,672,302,716)]);P('modifb',body,8);tx(g,'IFB-4',fx(236),fy(693),3.2,{z:1.8});
  thumb(g,fx(195),fy(612));thumb(g,fx(1440),fy(608));for(const x of [268,1370])at(g,turn([[2.9,0],[2.9,.2],[2.6,.4],[1,.4],[.9,.1],[0,.1]],blk({roughness:.4}),26),fx(x),fy(610),1.7);
  [595,740,890,1040].forEach((x,i)=>btn(g,'ifb'+(i+1),fx(x),fy(578),14.8,15.4,s=>s.pwr===0?0:Q(s.ifb)[i+1]?2:1));[[518,664],[670,816],[824,966],[974,1120]].forEach(([a,b],i)=>{lab(g,a,b,665,711);tx(g,String(i+1),fx(a)+1.2,fy(680),2.1,{color:'#17181a',z:2.05})})};
 ch4(0,'ABCD','modch');if(two)ch4(fy(503)-fy(275),'EFGH','modch2');else ifb4();
 /* ---- microphone and headset ---- */
 {const g=G(),x=fx(1627),y=fy(235);at(g,turn([[10.6,0],[10.6,2.4],[9.8,3.2],[6.6,3.2],[6.2,4.4],[5.2,4.6],[5.1,2]],steel('#cfcfcb'),56),x,y);
  const pts=[[x,y,2],[x,y+.5,14],[x+4,y+7,26],[x+6,y+20,33],[x+3,y+36,30],[x-5,y+48,17],[x-20,y+55,-3],[x-45,y+58,-28],[x-78,y+56,-56],[x-104,y+53,-78]],c=tube(g,pts,3.6,steel('#c2c2be'),220);
  for(let i=2;i<112;i++){const t=i/124,p=c.getPointAt(t),r=k.mesh(new T.TorusGeometry(m(3.62),m(.35),6,20),steel('#b4b4b0'));r.position.copy(p);r.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),c.getTangentAt(t));g.add(r)}
  k.part('goose',g,{n:[.2,.5,1],zoom:11})}
 {const g=k.group(F,m(fx(1627)),m(fy(563)),0);at(g,k.ext(shp(rr(0,0,21.4,35.4,1.4),[circ(0,0,8.2)]),m(1.8),steel('#cdcdc8'),m(.4)),0,0,0);for(const s of [-1,1])cs(g,0,s*13,2,2.3,steel('#bdbdb9'));g.add(turn([[8.2,2.3],[7.7,2.5],[7.6,.3],[0,.3]],blk({roughness:.6}),44));for(const [u,v] of [[-4.4,1.4],[4.4,1.4],[-2.6,-3.6],[2.6,-3.6]])at(g,turn([[1,.3],[1,1.6],[.4,2.1],[0,2.1]],nk(),14),u,v);at(g,k.box(m(6),m(1.7),m(1.8),blk()),0,5.6,1.1);P('headset',g,4);tx(F,'Headset',fx(1627),fy(746),2.8)}
 /* the rear is plain: no picture of it was found */
}
