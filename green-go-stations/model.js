/* Green-GO stations MCX (rack), MCXD (desk), their extensions and the wall panel WPX. Shape and places: Green-GO's technical drawings PRO-GGO-MCX, -MCXD, -MCXEXT, -MCXDEXT, -WPX (read from the lines in the PDF, in mm).
   Inside of the WPX: drawing "exploded view" and the picture Internal connectors in the manual. Colours and printing: photos and pictures in the online manual. */
function buildST(k,id){
 const wall=id=='wpx',rack=/^mcx(ext)?$/.test(id),ext=/ext$/.test(id),U=wall?1/9:rack?1/20:1/12,H=HL(k,U),T=k.T,m=H.m,root=H.group(null),Pi=Math.PI;
 const bd=()=>k.mat('#020203',{roughness:.88}),dk=()=>k.mat('#060708',{roughness:.5}),blk='#040505',grn='#04662a',ink=c=>k.mat(c,{roughness:1,metalness:0}),steel=()=>k.mat('#b9bfc1',{metalness:.85,roughness:.3});
 const phil=(r=2.8,h=1.3,mt='#24282a')=>{const g=new T.Group;g.add(H.lathe([[0,0],[r,0],[r,h*.6],[r*.8,h*.92],[0,h]],k.mat(mt,{metalness:.5,roughness:.4}),24));for(const a of [0,1])H.put(g,H.box(a?r*.3:r*1.1,a?r*1.1:r*.3,.06,.05,blk,.01),0,0,h);return g};
 const flush=(f,x,y,r=1.5)=>H.put(f,H.cyl(r,.06,ink('#050607')),x,y,0);
 /* round connectors, 21.9 mm */
 const D=(f,x,y,part,mk,sc=[[-10,10],[10,-10]],zoom=5)=>{const g=H.group(f,x,y,0);mk(g);for(const [a,b] of sc)H.put(g,phil(2.8,1.2),a,b,0);k.part(part,g,{zoom,n:[0,0,1]});return g};
 const xm=pins=>g=>{g.add(H.ring(10.95,8.3,2.2,k.mat('#141718',{roughness:.4})));g.add(H.cyl(8.3,.1,blk));for(const [a,b] of pins)H.put(g,H.lathe([[0,6],[.8,5.7],[1.1,5],[1.1,0]],H.gold(),16),a,b,.1)},P3=[[-4.1,0],[4.1,0],[0,-4.1]],P4=[[-5.2,-.5],[-2.6,-4.2],[2.6,-4.2],[5.2,-.5]];
 const xf=(lx=k.mat('#24282a'))=>g=>{g.add(H.ring(10.95,8.4,2.2,k.mat('#141718',{roughness:.4})));g.add(H.cyl(8.4,.1,blk));g.add(H.cyl(7.6,2.6,k.mat('#0b0c0d',{roughness:.5})));for(const [a,b] of P3)H.put(g,H.cyl(1.35,.05,'#000000'),a,b,2.62);H.put(g,H.box(3,2,.3,.4,'#000',.02),0,6.4,2.55);H.put(g,H.box(9.6,5.4,1.3,2.4,lx,.4),0,12.6,2);H.put(g,H.box(6,2.6,2.3,.8,lx,.3),0,9.8,0)};
 const eth=g=>{g.add(H.ring(11,9.7,2.2,k.mat('#141718',{roughness:.4})));g.add(H.cyl(9.7,.1,blk));g.add(H.ring(8.2,7.6,1.4,dk()));g.add(H.box(12,8,.5,.4,'#000000',.05));H.put(g,H.box(5.6,2.6,.5,.3,'#000000',.05),0,-4.8,0);for(let i=0;i<8;i++)H.put(g,k.box(m(.4),m(2),m(.2),H.gold()),(i-3.5)*1.02,2.8,.62);H.put(g,H.box(9.8,3.6,1.5,1.6,k.mat('#23282a'),.3),0,13.4,0)};
 const dsub=g=>{const o=(w,h,s)=>H.ccw([[-w/2,h/2],[w/2,h/2],[w/2-s,-h/2],[-w/2+s,-h/2]]);g.add(H.plate(o(17.6,9.9,1.8),.8,steel(),.1));g.add(H.plate(o(16,8.4,1.6),5.4,steel(),.1,[o(14.8,7.2,1.5)]));H.put(g,H.plate(o(14.7,7.1,1.5),.2,k.mat('#101213'),.02),0,0,.85);for(let i=0;i<5;i++)H.put(g,H.cyl(.5,3.4,H.gold()),(i-2)*2.5,1.3,.9);for(let i=0;i<4;i++)H.put(g,H.cyl(.5,3.4,H.gold()),(i-1.5)*2.5,-1.4,.9);for(const s of [-1,1]){const c=H.group(g,s*12.5,0,0);c.add(H.cyl(2.75,5,steel(),{seg:6}));H.put(c,H.cyl(1.4,.05,'#0a0b0c'),0,0,5)}};
 const dc=g=>{g.add(H.cyl(5.9,1.6,k.mat('#17191a',{roughness:.4}),{seg:6}));g.add(H.ring(4.1,3.1,5.4,k.mat('#17191a',{roughness:.4})));g.add(H.cyl(3.1,1.7,blk));H.put(g,H.cyl(1.05,3,steel()),0,0,1.7)};
 const lab=(f,t,x,y,c='#c9cfd1',h=2.2)=>H.put(f,H.text(t,h,c,{w:500}),x,y,.03);
 /* a light-up button */
 const glow=(f,x,y,i)=>{const g=H.group(f,x,y,0);g.add(H.box(12,8,2.1,1.9,k.mat('#6d8196',{roughness:.5}),.35));H.put(g,k.screen(m(10.9),m(6.9),48,(c,W,HH,st)=>{const S=st&&st[id]||ST0(id),col=i<0?'#366bb4':STLED(S,i),q=c.createRadialGradient(W/2,HH/2,2,W/2,HH/2,W*.62);q.addColorStop(0,'#cfe6ff');q.addColorStop(.28,i<0||col=='#366bb4'?'#79b8ff':col);q.addColorStop(1,i<0||col=='#366bb4'?'#4b95ea':col);if(col!='#366bb4'&&i>=0){c.fillStyle=col}else c.fillStyle=q;c.fillRect(0,0,W,HH)}),0,0,2.14);return g};
 const scr=(f,x,y,n)=>{const g=H.group(f,x,y,0);g.add(H.box(44,33,.35,2,k.mat('#020303',{roughness:.12}),.1));H.put(g,k.screen(m(42.6),m(31.6),ext?320:512,(c,W,HH,st)=>ext?stExt(c,W,HH,n):stScreen(c,W,HH,st&&st[id]||ST0(id),n)),0,0,.4);return g};
 const cols=(f,x0,x1,ys,n,part)=>{const g=H.group(f);[x0,x1].forEach((x,a)=>x!=null&&ys.forEach((y,r)=>g.add((()=>{const o=glow(g,x,y,ext?-1:n*6+a*3+r);return o})())));k.part(part,g,{zoom:wall?7:rack?7:8,n:[0,0,1],at:[m(x0),m(ys[1]),m(2)]})};
 const knob=(f,x,y)=>{const g=H.group(f,x,y,0),r=k.mat('#0f1112',{roughness:.55});g.add(H.ring(8.6,8.1,.05,ink('#0c0d0e')));g.add(H.lathe([[0,12.3],[5.6,12.25],[6.1,11.8],[7,1.4],[7,.6],[0,.6]],r,44));for(let i=0;i<28;i++){const a=i/28*2*Pi,b=H.box(.7,.9,8.6,.2,r,.1);b.position.set(m(6.55*Math.cos(a)),m(6.55*Math.sin(a)),m(2));b.rotation.z=a;g.add(b)}k.part('enc',g,{zoom:4.5,n:[0,0,1]})};
 const arrow=(f,s,x,y,z=.02)=>H.put(f,H.plate(H.ccw([[-8.2*s,2.4*s],[8.4*s,4.9*s],[-3.8*s,-6*s],[-4.7*s,-.7*s]]),.05,ink('#02491c'),.01),x,y,z);
 const icons=(f,x,y)=>{const g=H.group(f,x,y,0);g.add(H.box(7.4,1,.05,.5,ink('#02491c'),.01));H.put(g,H.plate((()=>{const o=[];for(let i=0;i<=18;i++){const a=(35+290*i/18)*Pi/180;o.push([2.3*Math.cos(a),2.3*Math.sin(a)])}o.push([.2,-.8],[.2,.8]);return H.ccw(o)})(),.05,ink('#02491c'),.01),4.4,0,0);H.put(g,H.plate(H.ccw([[-4,-.6],[0,1.8],[4,-.6],[2.4,-.6],[2.4,-2],[-2.4,-2],[-2.4,-.6]]),.05,ink('#02491c'),.01),0,-7.3,0)};
 const spk=(f,x,y)=>{const g=H.group(f,x,y,0);for(let i=0;i<8;i++)for(let j=0;j<12;j++){const a=(i-3.5)*3,b=(5.5-j)*3,e=(i==0||i==7)&&(j==0||j==11);H.put(g,H.box(2.2,j==0||j==11?1.2:2.2,.05,e?.6:.15,ink('#000000'),.01),a,b*(j==0||j==11?.97:1),0)}arrow(g,1,0,0,.05);k.part('spk',g,{zoom:6,n:[0,0,1]})};
 const setup=(f,x,y)=>{for(const [i,d] of [['setup',11],['shift',-11]]){const g=glow(f,x,y+d,-1);k.part(i,g,{press:.03,zoom:4.5,n:[0,0,1]})}icons(f,x,y+3.6)};
 const logo=(f,x,y,s=1)=>H.put(f,H.text('Green-GO',4*s,grn,{w:600}),x,y,.03);
 const R3=[11,0,-11];
 if(rack){const z0=55,f=H.group(root,0,0,z0);
  /* body, front plate and brackets with ears */
  H.put(root,H.box(436.5,43,96,.6,bd(),.3),0,0,-43.5);H.put(root,H.box(436.9,44,2,.8,bd(),.3),0,0,53);
  const br=H.group(root);for(const s of [-1,1]){const slot=(y)=>{const o=[];for(let i=0;i<=20;i++){const a=i/20*2*Pi;o.push([s*233.5+(Math.cos(a)>0?1:-1)*1.75+3.25*Math.cos(a),y+3.25*Math.sin(a)])}return o};H.put(br,H.plate(H.rr(22.4,44,2,s*230.3,0),2,bd(),.2,[slot(16),slot(-16)]),0,0,53);H.put(br,H.box(2,44,108,.6,bd(),.3),s*219.8,0,-55);const sf=H.face(br,s<0?'front':'rear',s*220.8,0,0);for(const z of [33,-37])for(const y of [16,-16])H.put(sf,phil(),s<0?z:-z,y,0)}k.part('ears',br,{zoom:10,n:[0,0,1],at:[m(-233),0,m(55)]});
  const C=ext?[-193,-121,-99,-27,-5,67,89,161]:[-192,-120,-98,-26,-4,68],S=ext?[-157,-63,31,125]:[-155.9,-62,32];
  S.forEach((x,n)=>{const g=scr(f,x,0,n);k.part('s'+'abcd'[n],g,{zoom:6,n:[0,0,1]});cols(f,C[n*2],C[n*2+1],R3,n,'b'+'abcd'[n])});
  for(const x of ext?[-203,-110,-16,78,172]:[-203,-109,-15,79,114])for(const y of [12,-12])flush(f,x,y);
  const B=H.face(root,'right',0,0,-43.5);for(const x of [-203,0,203])H.put(B,phil(2.8,1.3),x,16,0);
  D(B,-49,0,'lan2',eth);D(B,-24,0,'lan1',eth);lab(B,'LAN 2',-49,-13.6);lab(B,'LAN 1',-24,-13.6);
  {const g=H.group(B,-192.5,0,0);dc(g);k.part('dc',g,{zoom:4,n:[0,0,1]});lab(B,'12 VDC',-192.5,9)}
  if(ext){const l=H.group(f,193,0,0);arrow(l,1,0,4.6);logo(l,0,-8.4,1.05)}
  else{setup(f,90,0);knob(f,106,0);spk(f,138.6,0);D(f,171,0,'mic',xf(steel()),[[-10,10],[10,-10]]);D(f,197,0,'headset',xm(P4));logo(f,195,16.6);lab(f,'MIC',171,-14.6,grn,2.4);lab(f,'HEADSET',197,-14.6,grn,2.4);
   {const g=H.group(B,-161,-6.1,0);dsub(g);k.part('gpio',g,{zoom:4.5,n:[0,0,1]});lab(B,'GPIO',-161,-14)}D(B,-132,0,'lout',xm(P3));D(B,-107,-.4,'lin',xf());lab(B,'LINE OUT',-132,-13.6);lab(B,'LINE IN',-107,-13.6)}}
 else if(!wall){const hy=-22,Z=y=>y-77.5,A=Math.atan(18.45/107);
  /* nose of the front cover: round, from the side view in the drawing */
  const arc=(r)=>{const cx=143.7,cy=14.6,o=[];for(let i=0;i<=14;i++){const a=(80-185*i/14)*Pi/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)*1.02])}return o};
  const O=[[0,44.3],[38.6,44.3],...arc(11.2)],I=[...arc(10)].reverse().concat([[38.5,43.1],[0,43.1]]);
  const side=(pts,x,w,mt)=>{const g=H.frame(root,[x,hy,-77.5],[0,0,1],[0,1,0]);g.add(H.plate(H.ccw(pts),w,mt,.15));return g};
  side([...O,...I],110,220,bd());
  side([[5.2,.5],[142.5,.5],[142.5,4],...arc(9.8).slice(0,-3).reverse(),[38.5,42.9],[5.2,42.9]],106.6,213.2,k.mat('#030304',{roughness:.88}));
  for(const s of [-1,1]){const sf=H.face(root,s<0?'front':'rear',s*106.6,hy,0);for(const [y,h] of [[57.9,33],[127,21]])H.put(sf,phil(),s<0?Z(y):-Z(y),h,0)}
  const f=H.frame(root,[0,44.52+hy,Z(38.6)],[1,0,0],[0,Math.sin(A),-Math.cos(A)]),q=y=>-(y-38.6)/Math.cos(A),rows=ext?[[57.9,68.7,79.6],[109.1,120,130.7]]:[[58.7,69.6,80.4],[109.9,120.8,131.6]],X=ext?[-83,-11,11,83]:[-83,-11,11,83],r0=rows[0].map(q),r1=rows[1].map(q);
  const one=(n,L,x,ys)=>{const g=scr(f,x,ys[1],n);k.part('s'+L,g,{zoom:7,n:[0,0,1]});cols(f,x-36,x+36,ys,n,'b'+L)};
  one(0,'a',-47,r1);one(1,'b',47,r1);one(2,'c',-47,r0);if(ext)one(3,'d',47,r0);
  for(const [x,y] of [[-94,57.6],[0,57.6],[94,57.6],[-94,81.2],[0,81.2],[94,81.2],[-94,108.8],[0,108.8],[94,108.8],[-94,132.5],[0,132.5],[94,132.5]])if(ext||x<90||y>100)flush(f,x,q(y));
  for(const x of [-103.4,103.4])for(const y of [60.6,129.5])H.put(f,H.box(3,8,.05,.2,ink('#030303'),.01),x,q(y),0);
  if(!ext){setup(f,11,r0[1]);knob(f,27,r0[1]);spk(f,57.6,r0[1]);D(f,85,r0[1],'mic',xf(steel()));lab(f,'MIC',85,r0[1]-14.6,grn,2.4);logo(f,84,r0[1]-23.5,1.3)}else{const l=H.group(f,86,q(97),0);arrow(l,.62,-15,.4);logo(l,3,0,1.25)}
  const B=H.face(root,'right',0,hy+21.7,Z(5.2));for(const x of [-95,95])H.put(B,phil(2.8,1.3),x,15.5,0);
  D(B,56,0,'lan2',eth);D(B,81,0,'lan1',eth);lab(B,'LAN 2',56,-13.4);lab(B,'LAN 1',81,-13.4);if(!ext)lab(B,'PoE IN',81,-16.6,'#c9cfd1',1.8);
  {const g=H.group(B,-92,-6.4,0);dc(g);k.part('dc',g,{zoom:4.5,n:[0,0,1]});lab(B,'12 VDC',-92,2.2)}
  if(!ext){const g=H.group(B,-55.9,-5.6,0);dsub(g);k.part('gpio',g,{zoom:5,n:[0,0,1]});lab(B,'GPIO',-55.9,-13.4);D(B,-27,.7,'lout',xm(P3));D(B,-2,.7,'lin',xf());D(B,23,.7,'headset',xm(P4));lab(B,'LINE OUT',-27,-13.4);lab(B,'LINE IN',-2,-13.4);lab(B,'HEADSET',23,-13.4)}
  {const b=H.face(root,'bottom',0,hy+.5,0);for(const x of [-80,80]){H.put(b,H.ring(3.7,1.9,.6,steel()),x,Z(64.5),0);H.put(b,H.cyl(1.9,.05,blk),x,Z(64.5),0)}}}
 else{const z=15,f=H.group(null);
  /* tray: back plate with two sides, then the cover */
  const hole=[H.circ(10,0,.2),H.rr(4,22,2,-40.2,0),H.rr(24,4,2,40,0),H.ccw([[-74.8,-26.5],[-57.5,-26.5],[-57.5,-30],[-43,-30],[-42.5,-29.5],[-42.5,-17.1],[-43,-16.6],[-57.5,-16.6],[-57.5,-21.5],[-74.8,-21.5]]),...[[-65,31],[65,31],[-65,-31],[65,-31]].map(([x,y])=>H.circ(2.25,x,y,20))];
  H.put(root,H.plate(H.rr(150,77.4,.5),1.2,bd(),.1,hole),0,0,-15);
  const prof=(d)=>{const o=[[-15,-40+d]],r=6-d;for(let i=0;i<=8;i++){const a=(-90+90*i/8)*Pi/180;o.push([15-d-r+r*Math.cos(a),-40+d+r+r*Math.sin(a)])}for(let i=0;i<=8;i++){const a=90*i/8*Pi/180;o.push([15-d-r+r*Math.cos(a),40-d-r+r*Math.sin(a)])}o.push([-15,40-d]);return o};
  for(const s of [-1,1]){const g=H.frame(root,[s<0?-73.8:75,0,0],[0,0,1],[0,1,0]);g.add(H.plate(H.ccw(prof(1.3)),1.2,bd(),.1));const sf=H.face(root,s<0?'front':'rear',s*75,0,0);if(s<0)for(const y of [20,-20])H.put(sf,phil(),8,y,0);else{H.put(sf,phil(),-8,10,0);D(sf,-.5,-19,'headset',xm(P4),[[-10,10],[10,-10]])}}
  /* inside */
  const pcb=H.group(root,0,0,-5);H.put(pcb,H.box(143,70,1.6,.5,k.mat('#0b3d1c',{roughness:.5}),.1),0,2,0);H.put(pcb,H.box(28,44,12,1.5,dk(),.4),-54,10,1.6);
  {const g=H.group(pcb,-37,-10.8,1.6);g.add(H.box(15,9,9,.4,k.mat('#0c7a36',{roughness:.5}),.2));for(const s of [-3.7,3.7]){const c=H.group(g,s,.8,9);c.add(H.cyl(2.6,.1,'#0a0b0c'));H.put(c,H.cyl(2.1,.3,steel()),0,0,0);const b=H.box(3.8,.5,.06,.05,'#15181a',.01);b.rotation.z=.9;H.put(c,b,0,0,.3)}k.part('term',g,{zoom:5,n:[0,0,1]})}
  {const g=H.group(pcb,-24.8,-29.6,1.6);g.add(H.box(15.6,16,13,.5,steel(),.2));H.put(g,H.box(12,.4,8,.3,'#050606',.02),0,-8,2.4);k.part('rj',g,{zoom:5,n:[0,-.35,1]})}
  for(const [x,y] of [[8,-20],[15,-26],[24,-19]]){const c=H.group(pcb,x,y,1.6);c.add(H.cyl(3.4,8.5,'#11164a'));H.put(c,H.cyl(3,.05,'#8d9498'),0,0,8.5)}
  H.put(root,H.box(12,34,12.6,1,k.mat('#c9cdcd',{roughness:.6}),.3),-22,10,.2);H.put(root,H.box(50,36,3.6,1,dk(),.3),14,10,10);
  /* cover */
  const cv=H.group(null);const g=H.frame(cv,[73.7,0,0],[0,0,1],[0,1,0]);
  {const sh=H.circ,ho=[H.rr(12.6,8.6,2.2,-22,21),H.rr(12.6,8.6,2.2,-22,10),H.rr(12.6,8.6,2.2,-22,-1),H.rr(44.4,33.4,2.2,14,10),H.circ(7.4,56,10)];const hs=[];for(let c=0;c<5;c++)for(let r=0;r<9;r++){if((r==0||r==8)&&(c==0||c==4))continue;hs.push([-62+c*4,26-r*4])}
   for(const [x,y] of hs)ho.push(H.circ(1.5,x,y,14));H.put(cv,H.plate(H.rr(147.4,69,.1),1.2,bd(),.05,ho),0,0,13.75);
   const L=(s)=>{const o=[],i=[];for(let a=0;a<=8;a++){const t=90*a/8*Pi/180;o.push([9+6*Math.cos(t),s*(34+6*Math.sin(t))]);i.push([9+4.8*Math.cos(t),s*(34+4.8*Math.sin(t))])}o.push([-13.6,s*40]);i.push([-13.6,s*38.8]);return H.ccw([...o,...i.reverse()])};for(const s of [-1,1])g.add(H.plate(L(s),147.4,bd(),.05));
   const c2=H.group(cv,0,0,15);for(const [x,y] of [[-65.2,27.1],[-42.7,27.1],[-65.2,-7],[-42.7,-7]])flush(c2,x,y,1.25);for(const [x,y] of [[-34,22],[64,22],[-34,-2],[64,-2]])flush(c2,x,y);for(const [x,y] of [[-70.5,20],[70.5,10],[-70.5,-20]])H.put(c2,H.box(3,8,.05,.2,ink('#030303'),.01),x,y,0);
   const sp=H.group(c2,-54,10,0);sp.add(H.ring(16,15.8,.02,bd()));k.part('spk',sp,{zoom:7,n:[0,0,1]})}
  H.put(root,cv,0,0,0);k.extra('cover',cv);
  const c=H.group(root,0,0,15);const g1=scr(c,14,10,0);k.part('sa',g1,{zoom:7,n:[0,0,1]});cols(c,-22,null,[21,10,-1],0,'ba');knob(c,56,10)}
 return root}
