/* HelixNet remote station HXII-RM, 3D model. Sizes in mm, 1 unit = 20 mm. Published size 483 x 44 x 165 mm (user guide, page 265).
   Places on the front are measured from Clear-Com's line drawing (2003 px = 486.6 mm), shapes and colours from the photos of the HXII-RM, the rear from the
   photo of the HRM-4X, which Clear-Com calls the same in form and fit. Depths come from the two side photos. */
function buildRM(k){
 const {T,m,b,NV,lin,mat,steel,blk,at,turn,txt,poly,lit,rr,shp,mv,circ,RD,RH,YD,YH,cap,TK,knob,headset,gooseneck,led,bar,scr}=HX(k);
 const L=d=>d*.128-243.8,R=d=>d*.128+12.2,Y=d=>(339-d)*.128,YB=d=>(957-d)*.128,W=439.4,HB=43,D=110,F=k.group(null,0,0,m(55)),B=k.group(null,0,0,m(55-D));B.rotation.y=Math.PI;
 const cs=(e=1)=>steel('#b9b8b2');
 /* ---- case ---- */
 at(F,k.box(m(W-.6),m(HB-1.2),m(D-10.1),cs()),0,0,-9.7-(D-10.1)/2);
 {const top=k.group(F,0,m((HB-1.2)/2),0);top.rotation.x=-Math.PI/2;for(const [x,z] of [[-199,9],[-136,20],[-29,20],[69.5,20]])scr(top,x,z,'#cfcfcb',2);for(let i=0;i<4;i++){const q=k.rbox(m(11.5),m(6.5),m(.15),m(.3),mat('#2a2d30'),0);q.position.set(m(-115.5+64.9*i),m(10.4),m(.05));top.add(q)}}
 /* ---- front plate ---- */
 const xh=[L(345),Y(369)],gt=[L(570),Y(275)];
 {const us=mv(rr(14.2,6.4,.8),L(573),Y(415)),s=shp(rr(W,HB,1.2),[mv(circ(10.4,56),...xh),mv(circ(8.3,48),...gt),us,...HXG]);const pl=k.ext(s,m(9.7),mat(NV),m(.18));pl.material=[pl.material,mat('#0d141e',{envMapIntensity:.08,roughness:.9})];at(F,pl,0,0,-9.7);const bk=k.mesh(new T.ShapeGeometry(s),mat(NV));at(F,bk,0,0,-.3);at(F,k.box(m(56),m(26),m(.6),mat('#05070a')),173,2,-6.6);at(F,k.box(m(28),m(26),m(16),blk()),xh[0],xh[1]+2,-19);at(F,k.box(m(22),m(22),m(16),blk()),gt[0],gt[1],-19)}
 /* soft steps in the plate: next to the key columns and between the keysets */
 const rib=(x,e,w,t=.55)=>{const o=[],i=[];for(let n=0;n<=20;n++){const u=n/20*2-1,q=1-Math.abs(u)**5;o.push([x+e*w*q,u*20.4]);i.unshift([x+e*(w*q-t),u*20.4])}at(F,poly([...o,...i],.35,mat('#33445f'),.1),0,0,0)};
 rib(L(802),-1,3.2);rib(R(798),1,3.2);for(let i=0;i<3;i++){rib(L(1264)+64.9*i,1,2.4);rib(L(1324)+64.9*i,-1,2.4)}
 txt(F,'HelixNet',L(259),-18.9,3,{w:700});txt(F,'HXII-RM',L(385),-18.9,2.7,{w:500});
 /* ---- ears: angle brackets with two slots and a finger grip ---- */
 for(const e of [-1,1]){const g=k.group(F,m(e*230.6),0,0),sl=[14.8,-14.7].map(y=>mv(rr(11.5,7.4,3.4),e*.1,y));g.add(k.put(g,k.ext(shp(rr(21.6,HB,2.6),sl),m(3.4),mat(NV),m(.5)),0,0,-m(3.9)));
  const sd=k.plate([[-2,-21.2],[54.5,-21.2],[58.6,-17],[58.6,17],[54.5,21.2],[-2,21.2]].map(q=>q.map(m)),m(1.6),mat(NV),m(.3));sd.rotation.y=Math.PI/2;sd.position.set(m(-e*10.6+(e>0?0:-1.6)),0,-m(2));g.add(sd);
  /* the plate rows run along minus z, so the plate is turned to the rear */
  const sf=k.group(g,m(-e*10.6+e*1.7),0,0);sf.rotation.y=e*Math.PI/2;for(const z of [31,50.5])scr(sf,e*z,0,'#6b6258',3.7);
  const o=[[e*12.6,-9],[e*12.6,9]];for(let i=0;i<=16;i++){const a=Math.PI/2-i/16*Math.PI;o.push([e*(12.6-7.8*Math.cos(a)),9.1*Math.sin(a)])}g.add(poly(o,10.6,mat(NV),1));k.part('ear',g,{zoom:9,az:e*.6,n:[0,0,1]})
  const cs2=k.group(F,m(e*(W/2-.3)),0,0);cs2.rotation.y=e*Math.PI/2;scr(cs2,e*95.6,-15.6,'#d6d6d2',2.6)}
 /* ---- left ---- */
 headset(F,...xh);gooseneck(F,...gt);
 at(F,k.ext(shp(rr(18,16.2,.4),[mv(rr(14.2,6.4,.8),0,(440-415)*.128)]),m(.14),mat('#17212f'),0),L(573),Y(440),0);
 {const g=k.group(F,m(L(573)),m(Y(415)),0);const s=k.frame(m(14),m(6.2),m(1),m(.6),m(5),steel('#e0dfda'));s.position.z=-m(4.7);g.add(s);const h=k.box(m(13),m(5.4),m(.2),blk());h.position.z=-m(4.4);g.add(h);const t=k.box(m(11.2),m(1.9),m(4.2),mat('#2a2d31'));t.position.set(0,m(.8),-m(2.3));g.add(t);k.part('usba',g,{zoom:6})}
 const KL=rr(11,7.7,3.5,1.7),KR=rr(11,7.7,1.7,3.5),lh=(k0)=>s=>s[k0]?2:1;
 cap(F,'micon',KL,L(724),Y(248),'Mic\nOn',2.1,RD,RH,lh('mic'));cap(F,'hset',KL,L(724),Y(346),'HSet',2.2,RD,RH,lh('hs'));cap(F,'menu',KL,L(724),Y(443),'Menu',2.2,RD,RH,lh('menu'));
 cap(F,'sa',KR,R(875),YB(867),'SA',2.3,RD,RH,lh('sa'));cap(F,'alltalk',KR,R(875),YB(965),'All\nTalk',2.1,RD,RH,lh('all'));cap(F,'opt',KR,R(875),YB(1062),'Opt',2.3,RD,RH,s=>s.optm?(s.opt?2:1):0);
 /* ---- four keysets, 64.9 mm apart ---- */
 for(let i=0;i<4;i++){const n=i+1,d=64.9*i;
  {const g=k.group(F,m(L(980)+d),m(Y(304)),0);g.add(k.rbox(m(41.7),m(28.4),m(.7),m(2.4),mat('#2c62b8',{roughness:.3}),m(.2)));const u=k.rbox(m(40.7),m(27.4),m(.8),m(2),mat('#04060b',{roughness:.2}),m(.2));g.add(u);const s=k.screen(m(37.6),m(19.6),768,(c,w,h,s)=>hxScreen(c,w,h,s,i,1));s.position.set(0,m(2.6),m(.86));g.add(s);k.part('disp'+n,g,{zoom:8})}
  knob(F,'knob'+n,L(1212)+d,Y(255),6,3);
  cap(F,'call'+n,rr(13.3,8.5,3.6,1.8),L(866)+d,Y(464),'Call',3.2,YD,YH,s=>s.call?.[i]?2:1,.2);cap(F,'talk'+n,TK,-95.4+d,-15.4,'Talk',3.2,'#c04a46','#ff5a50',s=>s.talk?.[i]?2:1,-3.1,-.9)}
 /* ---- right: lights, loudspeaker, volume ---- */
 for(const [id,t,y] of [['line','Line',870],['lan','LAN',921],['spkr','Spkr',972]]){txt(F,t,R(971),YB(y),2.3);const g=k.group(F,0,0,0);led(g,141.9,YB(y),id=='spkr'?()=>'#b5e81a':s=>(id=='line')==(s.port!='lan')?'#8fe02a':null);k.part(id,g,{zoom:6,n:[0,0,1]})}
 {const g=k.group(F,0,0,0);led(g,201.6,YB(972),()=>'#b5e81a');k.part('led4',g,{zoom:6})}
 {const g=k.group(F,m(173),m(4),0),h=k.box(m(48),m(19),m(.05),mat('#05070a'));h.position.z=-m(5.6);g.add(h);k.part('speaker',g,{zoom:9})}
 knob(F,'main',R(1018),YB(1062),6,3);knob(F,'pgm',R(1480),YB(1062),6,3);txt(F,'Main',R(1077),-6.6,2.4);txt(F,'PGM',R(1405),-6.6,2.4);bar(F,'main',R(1099),YB(1076),4.8,'main');bar(F,'pgm',R(1386),YB(1076),4.8,'pgm');

 /* ==== rear, seen from behind ==== */
 const rl=d=>.1112*d-222.5,rx=d=>.1112*d-.1,ry=d=>(224-d)*.1112,rb=d=>(714-d)*.1112,Z=.4,pr=(t,x,y,h=2.3,o={})=>txt(B,t,x,y,h,{color:'#26292b',z:Z+.1,...o}),add=(id,o,x,y,zm=6)=>{const g=k.group(B,m(x),m(y),m(Z));g.add(o);k.part(id,g,{n:[0,0,1],zoom:zm});return g};
 at(B,k.rbox(m(W-.6),m(HB-1.2),m(.4),m(.3),cs(),0),0,0,0);
 for(const e of [-1,1])at(B,poly([[e*219.4,19],[e*212.3,14],[e*212.3,-21],[e*219.4,-21]],.25,steel('#6f7274')),0,0,Z);
 /* lip of the top cover with its two screw tabs */
 {const l=[[-212,14.2],[-172.2,14.2]],p=[[-212,14.4],[-171.5,14.4],[-170,10.8],[-159.5,10.8],[-158,14.4],[95.5,14.4],[97,10.6],[107.5,10.6],[109,14.4],[212,14.4],[218,20.8],[-218,20.8]];at(B,poly(p,.7,steel('#c6c5bf'),.15),0,0,Z);scr(B,-166.3,14.9,'#d8d8d4',2.4,Z+.7);scr(B,103.5,14.4,'#d8d8d4',2.4,Z+.7)}
 /* holder for the power supply */
 {const g=k.group(B,m(rl(980)),0,m(Z)),q=y=>ry(y),X=d=>(d-980)*.1112,M=()=>mat(NV);
  g.add(poly([[X(580),q(68)],[X(810),q(68)],[X(810),q(165)],[X(1145),q(165)],[X(1145),q(68)],[X(1380),q(68)],[X(1380),q(385)],[X(1145),q(385)],[X(1145),q(365)],[X(810),q(365)],[X(810),q(385)],[X(580),q(385)]],1.6,M(),.2));
  const arm=(x0,x1,y,up)=>{/* side profile: flat, small dip, lip turned outwards */const s=up?1:-1,p=[[0,0],[27,0],[31,-1.2],[37.4,2.6]],o=[...p.map(([z,h])=>[z,s*h]),...p.slice().reverse().map(([z,h])=>[z,s*(h+1.5)])],e=k.plate(o.map(v=>v.map(m)),m(x1-x0-1),M(),m(.35));e.rotation.y=-Math.PI/2;e.position.set(m(x1-.5),m(q(y)),0);g.add(e)};
  arm(X(520),X(760),60,1);arm(X(1115),X(1355),60,1);arm(X(523),X(765),390,0);arm(X(1117),X(1358),390,0);
  for(const [x,y0,y1] of [[X(520),58,125],[X(1390),58,125],[X(545),335,388],[X(1392),340,405]]){const t=k.rbox(m(1.5),m(Math.abs(y1-y0)*.1112),m(8.5),m(.5),M(),m(.3));t.position.set(m(x),m(q((y0+y1)/2)),m(18));g.add(t)}
  scr(g,X(690),q(213),'#8d9094',2.4,1.6);scr(g,X(1270),q(213),'#8d9094',2.4,1.6);k.part('holder',g,{n:[.3,.3,1],zoom:8})}
 pr('DC Power\n48V\n0.3A Max',rl(1900),ry(160),2.1);
 {const g=new T.Group;g.add(turn([[6.7,0],[6.7,1.2],[6.2,1.8],[5.4,1.8]],blk(),48));g.add(turn([[5.5,-4],[5.5,1.5],[5,1.9],[4.7,1.5],[4.7,-4]],steel('#dededa'),44));const f=k.cyl(m(4.8),m(.3),mat('#0c0e10'));f.position.z=m(.1);g.add(f);for(const [x,y] of [[-1.5,.8],[2.2,1.8],[1.4,-1.2]]){const h=k.cyl(m(.95),m(.1),mat('#000000'));h.position.set(m(x),m(y),m(.45));g.add(h);const r=k.ring(m(1.15),m(.9),m(.1),mat('#3b4044'));r.position.set(m(x),m(y),m(.42));g.add(r)}add('dc',g,rl(1900),ry(288))}
 const latch=g=>{const t=k.rbox(m(8.8),m(5.2),m(1.8),m(2.4),steel('#dededa'),m(.4));t.position.set(0,m(13.3),m(.9));g.add(t);const w=k.text('PUSH',{h:m(1.8),color:'#4a5054'});w.position.set(0,m(13),m(2.85));g.add(w);const n=k.box(m(4.4),m(1.6),m(1.6),steel());n.position.set(0,m(10.7),m(.9));g.add(n)};
 const fem=()=>{const g=new T.Group;g.add(turn([[10.7,0],[10.7,1.5],[10,2.1],[9.2,2.1],[9,1.2]],steel(),56));g.add(turn([[9,.8],[8.2,1.7],[0,1.7]],mat('#1c2023'),44));for(const [x,y] of [[-3.9,.3],[3.9,.3],[0,-3.7]]){const h=k.cyl(m(1.3),m(.08),mat('#000000'));h.position.set(m(x),m(y),m(1.7));g.add(h)}latch(g);scr(g,-9.7,10,'#c9d6de');scr(g,9.8,-10,'#c9d6de');return g};
 const mal=()=>{const g=new T.Group;g.add(turn([[8.4,-7],[8.4,1.6],[8.8,2.2],[10.4,2.2],[11,1.5],[11,0]],steel('#d3d0c6'),56));const f=k.cyl(m(8.4),m(.3),mat('#0d0f11'));f.position.z=m(.1);g.add(f);for(const [x,y] of [[-3.9,.2],[3.9,.2],[0,-3.8]]){const q=turn([[1.15,0],[1.15,1.2],[.7,1.9],[0,2]],mat('#e8c266',{metalness:.8,roughness:.3}),18);q.position.set(m(x),m(y),m(.4));g.add(q)}scr(g,-9.8,10.2,'#c9d6de');scr(g,9.8,-10.2,'#c9d6de');return g};
 const ether=()=>{const g=new T.Group;g.add(turn([[10.7,0],[10.7,1.5],[10,2.1],[9.2,2.1],[9,.8]],steel(),56));const f=k.cyl(m(9.1),m(.3),mat('#0c0e10'));f.position.z=m(.5);g.add(f);for(const s of [-1,1]){const q=k.box(m(1.2),m(3.6),m(.5),steel('#d8d8d4'));q.position.set(m(s*6.9),m(.2),m(.9));g.add(q)}
  g.add(poly([[-6,2.4],[6,2.4],[6,-2],[4,-2],[4,-3.6],[2.2,-3.6],[2.2,-5.6],[-2.2,-5.6],[-2.2,-3.6],[-4,-3.6],[-4,-2],[-6,-2]],.95,mat('#000000')));g.add(b.merge([...Array(8)].map((_,i)=>[b.bx(.45,1.8,.25),m((i-3.5)*1.05),m(1.3),m(1)]),mat('#8a7a4a',{metalness:.7,roughness:.4})));latch(g);scr(g,-10.4,10.1,'#23272a',2.6);scr(g,9.3,-9.9,'#23272a',2.6);return g};
 const XY=rb(727);
 {const g=k.group(B,m(27),m(XY),m(Z)),a=mal(),c=fem();a.position.x=m(rx(130)-27);c.position.x=m(rx(358)-27);g.add(a);g.add(c);k.part('line1',g,{n:[0,0,1],zoom:7})}
 add('lanport',ether(),rx(592),XY);{const g=k.group(B,m(rx(592)),m(rb(601)),m(Z));for(const x of [-7,6.3]){const c=k.cyl(m(1.35),m(.15),mat('#050607'));c.position.set(m(x),0,0);g.add(c)}k.part('ethled',g,{n:[0,0,1],zoom:6})}
 {const g=new T.Group,sh=(w,h,c)=>rr(w,h,2.2).map(([x,y])=>[x+(y<0?-Math.sign(x)*c*(-y/h*2):0),y]);const u=k.ext(shp(sh(19.6,11,1.4),[sh(17.6,9,1.2)]),m(6),steel('#e2e2de'),m(.4));g.add(u);const f=poly(sh(17.6,9,1.2),.6,mat('#0c0e10'));g.add(f);
  const pins=[];for(let i=0;i<9;i++){const a=k.cyl(m(.55),m(4.6),mat('#e8c266',{metalness:.8,roughness:.3}),{seg:14});a.position.set(m(i<5?(i-2)*2.77:(i-5-1.5)*2.77),m(i<5?1.42:-1.42),m(.4));g.add(a)}for(const x of [-12.5,12.5]){const h=k.cyl(m(2.7),m(4.4),steel('#c9d6de'),{seg:6});h.position.set(m(x),0,0);g.add(h);const o=k.cyl(m(1.3),m(.1),blk());o.position.set(m(x),0,m(4.45));g.add(o)}add('gpio',g,rx(897),rb(787),7)}
 pr('Audio\n+Control',rx(893),rb(680));add('saout',mal(),rx(1200),XY);add('progin',fem(),rx(1432),XY);
 {const g=new T.Group;const h=k.cyl(m(8.6),m(4.2),mat('#17191b'),{seg:6});h.rotation.z=.2;g.add(h);g.add(turn([[6.2,4],[6.2,7.2],[5.6,7.9],[3.6,7.9]],mat('#0f1113'),44));g.add(turn([[3.6,7.9],[3.25,7.3],[3.25,4.3]],mat('#2b2e31'),32));const q=k.cyl(m(3.3),m(.2),mat('#000000'));q.position.z=m(4.25);g.add(q);add('hotmic',g,rx(1663),rb(790))}
 pr('Hot Mic Out',rx(1660),rb(680));pr('Ethernet',rx(586),rb(856));pr('SA/4W Out',rx(1200),rb(856));pr('PGM/4W In',rx(1432),rb(856));pr('Digital Intercom',rx(244),rb(856));
 const ln=(x,y,w,h)=>at(B,k.box(m(w),m(h),m(.05),mat('#26292b')),x,y,Z+.05);for(const [a,c] of [[20,130],[358,468]])ln(rx((a+c)/2),rb(857),(c-a)*.1112,.25);ln(rx(20),rb(848),.25,2);ln(rx(468),rb(848),.25,2)
}
