/* CellCom transceiver/antenna CEL-TA (38 x 125 x 153 mm, manual page 193) and splitter PD2203. 1 unit = 20 mm.
   Antenna: front measured on page 135 (5.24 dots per mm), bottom panel on page 136. Splitter: front and rear on pages 140 and 141, set to size with the 33.3 mm between the screws of a 15-pin connector; its depth is not documented. */
function buildCTA(k,id){
 const S=.05,L=TL(k,S),{T,m,mat,steel,blk,flat,at,turn,rr,shp,circ,cs,txt}=L,HP=Math.PI/2,W='#c3c6ca',YE='#ffc21a',GN='#22c948',YO='#8c7a34',GO='#22504a';
 const cas=()=>mat('#39434f',{roughness:.75}),pan=()=>mat('#2b323b',{roughness:.75});
 const lab=(g,t,x,y,h=2.7,z=.1)=>txt(g,t,x,y,h,{color:W,w:700,z});
 const lamp=(g,x,y,c,o,f)=>{const q=turn([[2.35,0],[2.35,.5],[1.9,1.2],[1,1.6],[0,1.7]],mat(o,{roughness:.35}),26);at(g,q,x,y,0);k.screens.push(s=>L.glow(q.material,f(s)?c:null,o))};
 /* network socket: metal shield, latch opening at the bottom */
 const rj=(g,x,y)=>{const q=new T.Group;q.add(k.frame(m(14.5),m(12.8),m(.5),m(1),m(.2),steel('#c9c4b6')));at(q,k.box(m(12.8),m(11),m(.1),flat('#050606')),0,0,.05);at(q,k.box(m(12.5),m(1.5),m(.2),steel('#c9c4b6')),0,5,.2);for(const s of [-1,1])at(q,k.box(m(3.4),m(1.7),m(.2),steel('#c9c4b6')),s*4.8,-4.9,.2);for(let i=0;i<8;i++)at(q,k.box(m(.4),m(2.2),m(.1),steel('#b99a4a')),(i-3.5)*1.02,2.6,.1);return at(g,q,x,y,.05)};
 const jack=(g,x,y)=>{const q=turn([[3.1,0],[3.1,1.2],[2.7,1.6],[1.9,1.6],[1.8,.9]],steel('#c9c4b6'),36);at(g,q,x,y,0);at(g,k.cyl(m(1.8),m(.1),flat('#000')),x,y,.9)};
 /* power input: round 4-pin DIN socket with a key at the top */
 const din=(g,x,y)=>{const q=new T.Group;q.add(turn([[9.2,0],[9.2,2.4],[8.6,3.2],[7.3,3.2],[6.9,2.2],[6.8,-3]],steel('#d0cabb'),60));at(q,k.cyl(m(6.8),m(1.4),mat('#15171a')),0,0,-1);at(q,k.box(m(2.6),m(1.5),m(.15),flat('#000')),0,4.7,.42);for(const [a,b] of [[-3.3,1.6],[3.3,1.6],[-2.1,-2.5],[2.1,-2.5]])at(q,k.cyl(m(.95),m(.1),flat('#000')),a,b,.42);return at(g,q,x,y,0)};
 const part=(i,g,n,z=6)=>k.part(i,g,{n,zoom:z});
 if(id=='ta'){
  const Wd=125,H=153,D=38,r=k.group(null,0,-1.9,0);
  /* cover: front plate folded over the top and the two sides */
  const sh=k.rbox(m(Wd),m(H),m(D-1.2),m(1),cas(),m(.8));at(r,sh,0,0,-D/2+1.2);
  at(r,k.box(m(Wd-3),m(H-1.5),m(1.2),pan()),0,0,-D/2+.6);
  /* flanges on the rear */
  const fl=k.group(r,0,0,0);for(const s of [-1,1]){const p=[[0,10.6],[4.6,10.6]];for(let i=1;i<16;i++){const a=HP-i/16*Math.PI;p.push([4.6+10.6*Math.cos(a),10.6*Math.sin(a)])}p.push([4.6,-10.6],[0,-10.6]);const o=k.ext(shp(p.map(([x,y])=>[s*(x+Wd/2-1),y]),[circ(s*(Wd/2+4.4),0,2.5)]),m(1.5),pan(),m(.2));at(fl,o,0,6.6,-D/2-.1)}part('flange',fl,[0,0,1],9);
  /* badge, without the maker's mark */
  {const g=k.group(r,m(1),m(-H/2+12.6),m(D/2)),e=(p,mt)=>{const o=turn(p,mt,60);o.scale.y=.36;g.add(o)};e([[22,0],[22,.6],[21,1.1],[20.4,.9]],steel('#cfd2d6'));e([[20.6,.8],[17,1.5],[0,1.9]],mat('#c7ccd3',{roughness:.3}));}
  /* antennas */
  const an=k.group(r,0,0,0);for(const x of [-47.2,46]){const q=k.group(an,m(x),m(H/2),0);q.rotation.x=-HP;q.add(turn([[5.6,0],[5.6,1],[4.7,1.2]],mat('#0c0d0e',{roughness:.5}),36));q.add(turn([[4.75,1],[4.75,13.6],[4.5,14],[4.4,14.2],[4.55,14.6],[3.1,73],[2.6,75.2],[1.3,76.2],[0,76.4]],mat('#0c0d0e',{roughness:.5}),40));for(let i=0;i<20;i++){const a=i/20*6.2832;at(q,k.box(m(.35),m(.35),m(11.6),mat('#17191b')),4.8*Math.cos(a),4.8*Math.sin(a),7.4)}}part('ant',an,[0,0,1],13);
  /* bottom panel, seen from below with the front up */
  const b=k.group(r,0,m(-H/2),0);b.rotation.x=HP;const P=(x,y)=>[(x-464)*.1356,(733-y)*.128],lip=pan();at(b,k.box(m(Wd-3),m(D-3),m(.3),lip),0,-.3,.05);
  for(const s of [-1,1])at(b,k.box(m(1.3),m(D),m(1),cas()),s*(Wd/2-.65),0,.5);at(b,k.box(m(Wd),m(1.3),m(1),cas()),0,D/2-.65,.5);
  const at1=(i,f,z)=>{const g=k.group(b,0,0,m(.2));f(g);return part(i,g,[0,-1,0],z)};
  at1('serial',g=>{jack(g,...P(169,767));lab(g,'SERIAL',...P(179,812))});at1('data',g=>lamp(g,...P(331,769),YE,YO,s=>s.ta?.data),5);at1('matrix',g=>{rj(g,...P(433,744));lab(g,'MATRIX',...P(435,814))});at1('pwr',g=>lamp(g,...P(614,767),GN,GO,s=>s.ta?.pwr),5);at1('dc',g=>{din(g,...P(725,717));lab(g,'DC IN',...P(723,803))});
  return}
 /* ---- splitter ---- */
 const Wd=175,H=38,D=125,r=k.group(null,0,0,0);
 at(r,k.box(m(Wd-2.4),m(H-1.4),m(D-6),pan()),0,-.7,0);
 at(r,k.box(m(Wd),m(1.2),m(D),mat('#13181e',{roughness:.8})),0,H/2-.6,0);for(const s of [-1,1])at(r,k.box(m(1.2),m(H),m(D),cas()),s*(Wd/2-.6),0,0);
 at(r,k.box(m(Wd-2),m(H-1),m(1.2),cas()),0,-.5,D/2-.6);
 const F=k.group(r,0,0,m(D/2)),f=(x,y)=>[(x-609)*.154,(161-y)*.149],grp=(R,i,fn,z)=>{const g=k.group(R,0,0,m(.02));fn(g);return part(i,g,[0,0,1],z)};
 grp(F,'base',g=>{rj(g,...f(221,168));lab(g,'MATRIX',...f(222,108),2.4)});
 grp(F,'basel',g=>lamp(g,...f(143,189),YE,'#847c5c',s=>s.sp?.base),5);
 grp(F,'ports',g=>[403,562,722,881,1041].forEach((x,i)=>{rj(g,...f(x,168));lab(g,String(i+1),...f(x,106),2.6)}),9);
 grp(F,'portl',g=>[323,482,641,801,960].forEach((x,i)=>lamp(g,...f(x,189),YE,'#847c5c',s=>s.sp?.a?.[i])),9);
 for(const x of [161,1050])cs(F,...f(x,253),0,2.5,steel('#8e9299'));
 const B=k.group(r,0,0,-m(D/2-.6));B.rotation.y=Math.PI;const q=(x,y)=>[(x-531)*.166,(126-y)*.158];
 at(B,k.box(m(Wd-3),m(H-2.4),m(.3),pan()),0,-.5,-.1);
 grp(B,'serial',g=>{jack(g,...q(115,148));lab(g,'SERIAL',...q(120,105),2.6)});grp(B,'pwr',g=>lamp(g,...q(228,150),GN,GO,s=>s.sp?.pwr),5);grp(B,'dc',g=>{din(g,...q(318,108));lab(g,'DC IN',...q(278,187),2.6)});
 /* 15-pin connectors: plate, shell, pins or holes, hexagon posts next to the plate */
 const ds=(g,x,y,male)=>{const o=new T.Group,tr=(w,h,s)=>shp([[-w/2,h/2],[w/2,h/2],[w/2-s,-h/2],[-w/2+s,-h/2]]);o.add(k.ext(shp(rr(0,0,28,11,.4)),m(.6),steel('#b9b6ae'),m(.08)));at(o,k.ext(tr(24.7,8.4,1.6),m(4.6),steel('#cfccc2'),m(.6)),0,0,.4);at(o,k.ext(tr(22.9,6.8,1.3),m(.15),flat(male?'#101214':'#0a0b0c'),0),0,0,5.2);for(let i=0;i<15;i++){const u=i<8;at(o,k.cyl(m(male?.5:.75),m(.1),male?steel('#d9c48e'):flat('#34383b'),{seg:12}),(u?i-3.5:i-11)*2.77,u?1.42:-1.42,5.4)}for(const s of [-1,1]){const e=k.group(o,m(s*16.7),0,0);e.add(turn([[2.9,0],[2.9,.4],[2.3,.5]],steel('#b9b6ae'),24));e.add(L.hex(2.4,4.6,.4));at(e,k.cyl(m(1.2),m(.05),flat('#111')),0,0,5.02)}return at(g,o,x,y,0)};
 grp(B,'expin',g=>{ds(g,...q(541,127),1);lab(g,'EXP IN',...q(545,71),2.6)},7);grp(B,'expout',g=>{ds(g,...q(793,128),0);lab(g,'EXP OUT',...q(795,75),2.6)},7);
}
