/* Hollyland Wireless Tally: tally box (232.8 x 142.5 x 50.1 mm, 1 unit = 20 mm) and tally light (77.8 x 50.5 x 37.4 mm, 1 unit = 8 mm). Sizes from manual p. 18; positions measured from the drawings on p. 4 (0.3543 mm per pixel) and p. 13 (0.341); shape of the top, colors and dial from product photos. */
const tallyFlat=(k,c)=>new k.T.MeshBasicMaterial({color:new k.T.Color(c).convertSRGBToLinear(),toneMapped:false});
const tallyLam=(k,c)=>new k.T.MeshLambertMaterial({color:new k.T.Color(c).convertSRGBToLinear()});
function buildTallyBox(k){const H=HL(k,1/20),P=GGP(k,H),T=k.T,m=H.m,root=H.group(null),S=.3543,X=x=>(x-499.5)*S,Y=y=>(364-y)*S,D=66,C=(c,r=.6)=>k.mat(c,{roughness:r}),bd=()=>C('#131416'),dk=()=>C('#0a0b0c');
 const arch=(w,yb,yt,r)=>{const o=[[-w,yb],[w,yb]];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;o.push([w-r+r*Math.cos(a),yt-r+r*Math.sin(a)])}for(let i=0;i<=8;i++){const a=Math.PI/2+i/8*Math.PI/2;o.push([-w+r+r*Math.cos(a),yt-r+r*Math.sin(a)])}return o};
 {const g=H.group(root),A=arch(116.4,-21.5,24.8,8);g.add(H.loft([[-D,H.inset(A,1)],[-D+1,A],[D-1,A],[D,H.inset(A,1)]],tallyLam(k,'#2c2e31'))[0]);
  const t=H.face(g,'top',0,24.8,0);for(const s of [-1,1]){H.put(t,H.plate(H.ccw([[-34,s*(D+.2)],[34,s*(D+.2)],[29,s*(D-4)],[-29,s*(D-4)]]),.5,tallyLam(k,'#26282b'),.2),0,0,0);const a=[[-104,54],[-79,54],[-104,29]].map(([x,y])=>[s*x,s*y]);H.put(t,H.plate(H.ccw(a),.35,tallyLam(k,'#232528'),.15),0,0,0)}
  k.part('case',g,{zoom:26,n:[0,.8,.6],at:[0,m(24.8),0]})}
 root.add(H.loft([[-D+.5,arch(114.6,-24.4,20,5)],[D-.5,arch(114.6,-24.4,20,5)]],dk())[0]);
 for(const x of [-97.5,97.5])for(const z of [-48,48])H.put(H.face(root,'bottom',x,-24.4,z),H.box(20.7,14,1.2,1.5,C('#1d1f21',.9),.2),0,0,0);
 for(const s of [-1,1]){const f=H.face(root,s<0?'front':'rear',s*116.4,0,0);for(const z of [-54,54])for(const y of [-14,12])H.put(f,P.phil(2.2,.8),z,y,0)}
 /* front */
 const f=H.face(root,'left',0,0,D);H.put(f,H.plate(arch(112.8,-23.4,21.4,5),1,bd(),.3),0,0,0);const F=H.group(f,0,0,1);
 const lab=(t,x,y,h=2.6)=>H.put(F,H.text(t,h,'#c6cbce',{w:600}),x,y,.3);
 {const g=H.group(F,X(237),Y(363));const u=H.usba(14.4,6.6);u.rotation.z=Math.PI/2;g.add(u);k.part('usb',g,{zoom:6,n:[0,0,1]});lab('USB',X(237),Y(400))}
 {const w=[[-29.2,9.2],[-24.8,14.6],[-24.8,-14.6],[-29.2,-9.2]];for(const s of [-1,1])H.put(F,H.plate(H.ccw(w.map(([x,y])=>[s*x,y])),.25,dk(),.1),X(494.5),Y(364.5),0);const g=H.group(F,X(494.5),Y(364.5));g.add(H.box(49.8,37.2,.8,2,'#050607',.2));H.put(g,k.screen(m(46.6),m(35.2),672,(c,W,h,s)=>TallyScreen.draw(c,W,h,s?.box||TallyScreen.s0())),0,0,.9);k.part('lcd',g,{zoom:8,n:[0,0,1]})}
 {const ar=[['up',643,334,0],['left',614,363,1],['down',643,391,2],['right',673,363,3]];for(const [id,x,y,r] of ar){const g=H.group(F,X(x),Y(y)),q=H.group(g);q.rotation.z=r*Math.PI/2;q.add(H.plate(H.ccw([[-5.9,.8],[-1,5],[1,5],[5.9,.8],[2.8,-2.8],[-2.8,-2.8]]),1.3,C('#1d1f22'),.4));for(const s of [-1,1]){const b=H.box(3.1,.75,.12,.3,tallyFlat(k,'#d4d8da'),.02);b.rotation.z=-s*.72;H.put(q,b,s*1.05,.7,1.42)}k.part(id,g,{zoom:5,n:[0,0,1],press:1})}
  const g=H.group(F,X(643.5),Y(363));g.add(H.lathe([[0,1.5],[4,1.45],[4.6,1],[4.6,0]],C('#1d1f22')));g.add(H.ring(5.1,4.8,.15,C('#3b3e41')));k.part('menu',g,{zoom:5,n:[0,0,1],press:1})}
 {const g=H.group(F,X(745),Y(363));g.add(H.ring(9.2,8,1.6,H.steel()));g.add(H.ring(7.9,7.1,2.2,tallyFlat(k,'#2fc04a')));g.add(H.cyl(7.1,3,C('#c9cdcf',.35)));g.add(H.put(g,H.ring(3,2.4,.12,C('#4a4f52')),0,0,3));H.put(g,H.box(1.6,2.2,.16,.1,C('#c9cdcf',.35),.02),0,2.7,3);H.put(g,H.box(.6,3,.2,.2,C('#4a4f52'),.02),0,2.2,3.02);k.part('power',g,{zoom:6,n:[0,0,1],press:1});lab('ON/OFF',X(745),Y(400))}
 /* back */
 const b=H.group(H.face(root,'right',0,0,-D)),yb=y=>(635-y)*S;H.put(b,H.plate(arch(112.8,-23.4,21.4,5),1,C('#1b1d1f'),.3),0,0,0);const B=H.group(b,0,0,1);
 for(const x of [197,802])H.put(B,H.box(4.3,40.4,6.6,1,C('#0f1011',.85),.6),X(x),0,0);
 for(const x of [254,745]){const g=H.group(B,X(x),yb(633));g.add(H.box(19.8,19.8,1.2,2.4,C('#0f1011'),.4));const p=[[3.4,0],[3.4,1.2],[5.2,1.2],[5.2,3.2]];for(let z=3.2;z<8.6;z+=.9)p.push([5.6,z+.3],[5.2,z+.8]);p.push([5,9.2],[4.1,9.2],[4.1,2]);H.put(g,H.lathe(p,k.mat('#4a4e51',{metalness:.7,roughness:.35})),0,0,1);H.put(g,H.cyl(4.1,.1,'#0a0b0c'),0,0,2.4);H.put(g,H.lathe([[0,5],[1,4.6],[1,0]],H.gold()),0,0,2.4);k.part('tnc',g,{zoom:7,n:[0,0,1]})}
 {const g=H.group(B,X(320),yb(634));g.add(H.cyl(7.6,1.2,H.steel(),{seg:6}));g.add(H.lathe([[3.4,.6],[3.4,5.5],[5,5.5],[5.2,5],[5.2,1]],H.steel()));H.put(g,H.cyl(3.4,.1,'#0b0c0d'),0,0,1.3);H.put(g,H.cyl(1,3.4,H.steel()),0,0,1.3);k.part('dc',g,{zoom:6,n:[0,0,1]})}
 for(const [id,x] of [['rjin',381],['rjloop',452]]){const g=H.group(B,X(x),yb(634));g.add(k.frame(m(17.6),m(14),m(1),m(1.2),m(.5),H.steel()));g.add(H.box(15.6,12,.2,.3,C('#8e9395'),.03));H.put(g,H.plate(H.ccw([[-5.8,-4.8],[5.8,-4.8],[5.8,2.4],[3.2,2.4],[3.2,4.2],[1.9,4.2],[1.9,5.2],[-1.9,5.2],[-1.9,4.2],[-3.2,4.2],[-3.2,2.4],[-5.8,2.4]]),.15,'#07080a',.02),0,0,.15);for(let i=0;i<8;i++)H.put(g,k.box(m(.45),m(2.2),m(.12),H.gold()),(i-3.5)*1.05,-3.4,.36);k.part(id,g,{zoom:6,n:[0,0,1]})}
 {const g=H.group(B,X(573),yb(634)),o=(w,h,s)=>H.ccw([[-w/2,h/2],[w/2,h/2],[w/2-s,-h/2],[-w/2+s,-h/2]]);g.add(H.box(54.5,13.4,1,1,H.steel(),.2));H.put(g,H.plate(o(39.4,9.2,1.7),5,H.steel(),.2),0,0,1);H.put(g,H.plate(o(37.6,7.6,1.5),.3,C('#e4e6e7'),.03),0,0,6);for(let i=0;i<13;i++)H.put(g,H.cyl(.62,.06,'#0a0b0c'),(6-i)*2.74,1.4,6.32);for(let i=0;i<12;i++)H.put(g,H.cyl(.62,.06,'#0a0b0c'),(5.5-i)*2.74,-1.4,6.32);for(const s of [-1,1]){const c=H.group(g,s*23.5,0,1);c.add(H.cyl(2.7,4.6,H.steel(),{seg:6}));H.put(c,H.cyl(1.4,.06,'#0a0b0c'),0,0,4.6)}k.part('db25',g,{zoom:8,n:[0,0,1]})}
 {const g=H.group(B,X(683),yb(635));g.add(H.usbc(10,4));k.part('usbc',g,{zoom:5,n:[0,0,1]})}
 /* antennas on the TNC connectors, standing up */
 {const g=H.group(root);for(const x of [254,745]){const q=H.group(g,-X(x),yb(633),-D-10);const n=H.lathe([[0,0],[7,0],[7,9],[5,10],[0,10]],dk());n.rotation.y=Math.PI;q.add(n);const e=H.group(q,0,0,-15);const v=H.lathe([[0,-7],[5.6,-6],[6.2,0],[6.2,14],[5.2,17],[5.2,176],[5.8,177],[5.8,196],[5,198],[0,198]],dk());v.rotation.x=-Math.PI/2;e.add(v);const j=H.cyl(4.6,8,dk());j.position.z=m(-2);e.add(j)}k.part('ant',g,{zoom:40,n:[0,.2,1],at:[m(-X(745)),m(90),m(-D-24)]});k.extra('ant',g)}
 return root}
function buildTallyLight(k){const H=HL(k,1/8),T=k.T,m=H.m,root=H.group(null),S=.341,C=(c,r=.55)=>k.mat(c,{roughness:r}),blk=()=>C('#141517'),dk=()=>C('#08090a');
 const R=H.frame(root,[0,0,0],[0,0,1],[0,1,0]); /* local z = to the dial end (-x), local x = +z */
 const out=(w,yb,yt,r,r2)=>{const o=[],n=8,c=(cx,cy,r,a0)=>{for(let i=0;i<=n;i++){const a=(a0+90*i/n)*Math.PI/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};c(w-r2,yb+r2,r2,270);c(w-r,yt-r,r,0);c(-w+r,yt-r,r,90);c(-w+r2,yb+r2,r2,180);return o};
 const O=out(24.2,-11,17.9,7,2.6);
 R.add(H.loft([[-36,H.inset(O,3.2)],[-35.3,H.inset(O,1.6)],[-34,H.inset(O,.5)],[-32.5,O],[32.5,O],[34,H.inset(O,.5)],[35.3,H.inset(O,1.6)],[36,H.inset(O,3.2)]],blk())[0]);
 /* light: white cover over the top and both sides */
 {const g=H.group(root),mk=(mt,e)=>{const q=H.group(g),r=H.frame(q,[0,0,0],[0,0,1],[0,1,0]),o=out(25.25+e,-3.4,18.7+e,7.6,.3);r.add(H.loft([[-26.5-e,H.inset(o,.5)],[-26-e,o],[26+e,o],[26.5+e,H.inset(o,.5)]],mt())[0]);for(const s of [-1,1]){const f=H.face(q,s>0?'left':'right',0,0,s*24.1);H.put(f,H.plate(H.ccw([[-26.5-e,-3.2],[26.5+e,-3.2],[26.5+e,-5.6],[23.6+e,-8.4],[-23.6-e,-8.4],[-26.5-e,-5.6]]),1.15+e,mt(),.3),0,0,0)}return q};
  mk(()=>C('#c9cbcb',.7),0);[['red','#ee2a2e',.05],['green','#22b83c',.09],['yellow','#f6cf1c',.13]].forEach(([id,c,e])=>k.extra(id,mk(()=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear().multiplyScalar(.28),emissive:new T.Color(c).convertSRGBToLinear(),emissiveIntensity:.55}),e)));k.part('light',g,{zoom:11,n:[0,.7,.7],at:[0,m(10),m(12)]})}
 /* end with the dial: measured from the drawing, x 1180-1328, y 299-413 */
 const X=x=>(x-1254)*S,Y=y=>18.7-(y-299)*S,a=H.face(root,'front',-36,0,0);
 {const g=H.group(a);for(const x of [1206.5,1217,1228,1238.5]){H.put(g,H.cyl(1.15,.1,tallyFlat(k,'#f1f3f3')),X(x),Y(334),0)}k.part('leds',g,{zoom:4,n:[0,0,1]})}
 {const g=H.group(a,X(1223),Y(357));g.add(H.usbc(9.4,3.6));k.part('usbc',g,{zoom:4,n:[0,0,1]})}
 {const g=H.group(a,X(1277),Y(355));g.add(H.ring(9.6,8.6,1.1,blk()));const d=H.group(g);d.add(H.lathe([[0,4.7],[4.6,4.7],[4.9,5.1],[6.8,5.1],[7.4,4.6],[7.4,0]],C('#17191b')));for(let i=0;i<20;i++){const t=i/20*2*Math.PI,b=H.box(.8,1.1,4,.2,C('#17191b'),.1);b.rotation.z=t;H.put(d,b,7.6*Math.cos(t),7.6*Math.sin(t),.5)}d.add(H.put(d,H.ring(4.4,4,.12,C('#4b4f52')),0,0,4.72));k.part('dial',g,{zoom:4.5,n:[0,0,1]})}
 /* other end */
 {const g=H.group(H.face(root,'rear',36,0,0),0,Y(349));g.add(H.box(14.8,8.3,.12,4,dk(),.02));g.add(H.box(14,7.5,1.6,3.7,C('#1f2124'),.5));k.part('power',g,{zoom:4.5,n:[0,0,1],press:1})}
 /* underneath: battery door, switch and clip; drawing x 1622-1836, y 282-432 */
 const u=H.face(root,'bottom',0,-11,0),x=v=>(v-1729)*S,y=v=>(357-v)*S;
 {const g=H.group(u);g.add(H.box(65,36.6,3,1.6,blk(),.4));k.part('door',g,{zoom:10,n:[0,0,1],at:[m(-20),m(-11.6),m(12)]});H.put(g,H.box(7.6,30,3.4,1,dk(),.3),31.6,0,0);
  const w=H.group(u,x(1656),y(356),3);w.add(H.box(10.6,13.6,.12,1,dk(),.02));H.put(w,H.box(5,13,1,.6,C('#26282b'),.2),-2.4,0,0);for(let i=0;i<9;i++){const l=H.box(.35,12.4,.25,.1,C('#3d4144'),.03);H.put(w,l,-4.4+i*.5,0,1)}H.put(w,H.box(3.6,9,.7,.6,C('#1b1d1f'),.2),2.8,0,0);k.part('lock',w,{zoom:4.5,n:[0,0,1]});
  const c=H.group(u,x(1729),0,3);for(const s of [-1,1])H.put(c,H.box(4.4,8.2,3,.6,blk(),.3),s*12,y(332),0);H.put(c,H.box(18,8,2.4,1,blk(),.3),0,y(332),0);const p=H.group(c,0,y(356),3.1);p.rotation.x=.07;p.add(H.box(18.4,36.5,1.4,1.6,C('#1a1c1e'),.4));for(const v of [309,320])H.put(p,H.box(13.4,1,.1,.4,dk(),.02),0,y(v)-y(356),1.42);k.part('clip',c,{zoom:8,n:[0,0,1]})}
 return root}
