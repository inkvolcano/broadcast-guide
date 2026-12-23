/* BSX-100 in millimetres from the dimension drawings (4K manual pages 46 and 47): 216 wide, 123.6 high with feet, 407.2 deep. Scale: 1 unit = 26 mm.
   Front positions: x from the left edge, y from the bottom of the feet. Rear positions: the same, seen from the rear. */
window.BSX_BODY=(k,v)=>{
 const T=k.T,q=1/26,K=v=='4k',Z=203.6,add=o=>{k.scene.add(o);return o};
 const CASE=k.mat('#1b1c1e',{roughness:.72,metalness:.15}),PAN=k.mat('#0e1012',{roughness:.6}),BAR=k.mat('#5a5957',{roughness:.42,metalness:.55}),BLK=k.mat('#07080a',{roughness:.7}),MET=k.mat('#747b7f',{roughness:.45,metalness:.6}),GR='#30383d',NI=k.mat('#9a9e9c',{metalness:.75,roughness:.34}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),IV='#e8ecec';
 const F=k.face(null,'left',-108*q,-61.8*q,Z*q),R=k.face(null,'right',108*q,-61.8*q,-Z*q),TOP=k.face(null,'top',-108*q,61.8*q,Z*q);
 const at=(f,o,x,y,z=0)=>k.put(f,o,x*q,y*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.012)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m),tx=(f,s,x,y,h=2,z=.15,o={})=>at(f,k.text(s,{h:h*q,...o}),x,y,z);
 const pl=(pts,d,m,b=.012)=>k.plate(pts.map(p=>[p[0]*q,p[1]*q]),d*q,m,b),G=()=>new T.Group;
 const screw=(r=3,m='#3a3e41',h=1.4)=>{const g=G();g.add(cy(r,h,m,{top:r*.86}));const a=bx(r*1.15,r*.3,.25,'#050607'),b=bx(r*.3,r*1.15,.25,'#050607');at(g,a,0,0,h);at(g,b,0,0,h);return g};
 const rule=(f,s,x0,x1,y,h=1.9,z=.15)=>{const m=(x0+x1)/2,w=s.length*h*.335+1;tx(f,s,m,y,h,z);for(const [a,b] of [[x0,m-w],[m+w,x1]])if(b-a>.6)at(f,bx(b-a,.35,.06,IV),(a+b)/2,y,z)};
 /* lights are all drawn off, pale white as in Ikegami's photo of the panel: which ones are lit depends on the set-up */
 const lit=()=>'#dfe6e4';
 // case: cover with a sunken handle, base plate, inner sides
 {const s=new T.Shape,rc=(p,x0,y0,x1,y1)=>{p.moveTo(x0*q,y0*q);p.lineTo(x1*q,y0*q);p.lineTo(x1*q,y1*q);p.lineTo(x0*q,y1*q);p.closePath()};rc(s,0,25,216,407.2);const h=new T.Path;rc(h,59,85.2,157,285.2);s.holes.push(h);
  const top=k.ext(s,1.5*q,CASE,.01);at(TOP,top,0,0,-1.5);
  for(const x of [.75,215.25])add(k.put(k.scene,k.box(1.5*q,118*q,382*q,CASE),(x-108)*q,1.2*q,-12.6*q));
  add(k.put(k.scene,k.box(213*q,1.5*q,382*q,CASE),0,-57*q,-12.6*q));
  // handle recess: floor and sloping walls
  const y0=85.2,y1=285.2,fl=-26;at(TOP,bx(81,200,1,BLK),108,185.2,fl);for(const s2 of [-1,1]){const w=bx(27.5,200,1,CASE);w.rotation.y=-s2*1.255;at(TOP,w,108+s2*44.8,185.2,fl/2-.5);const e=bx(98,1,26,CASE);at(TOP,e,108,s2<0?y0-.5:y1+.5,fl/2-.8)}
  // handle
  const hm=k.mat('#16181a',{roughness:.6});for(const y of [101,269]){at(TOP,rb(23,28,9,2.5,hm,.03),108,y,-9.5);at(TOP,screw(3.4),108,y+(y<200?5:-5),-.5)}at(TOP,rb(21,142,7,6,hm,.06),108,185.2,-7.5);
  at(TOP,ring(6,4.4,.4,BLK),108,36.2,0);at(TOP,screw(4),108,36.2,.05);
  for(const s2 of [-1,1]){const f=k.face(null,s2<0?'front':'rear',s2*108*q,-61.8*q,0);for(const z of [-Z+34,-Z+339]){const x=s2<0?z:-z;at(f,ring(6,4.6,.5,BLK),x,15.2);at(f,screw(4.2),x,15.2,.05)}}
  // feet
  for(const x of [32,184])for(const z of [55,314]){const f=k.loft([{x:-12*q,pts:[[3.8,-12],[3.8,12],[0,10.5],[0,-10.5]].map(p=>p.map(a=>a*q))},{x:12*q,pts:[[3.8,-12],[3.8,12],[0,10.5],[0,-10.5]].map(p=>p.map(a=>a*q))}],'#0b0c0d');add(k.put(k.scene,f,(108-x)*q,-61.8*q,(z-Z)*q))}
 }
 // no drawing or photo shows the underside: say so on the model
 for(const [t,z] of [['UNDERSIDE',8],['NOT DOCUMENTED',-8]]){const o=k.text(t,{h:10*q});o.rotation.x=Math.PI/2;add(k.put(k.scene,o,0,-58*q,z*q))}
 // front bezel: two metal bars with a long sloping scoop, and the side cheeks
 {const bar=s=>{const Y=u=>s>0?u:127.2-u,ring=(x,cut)=>({x:x*q,pts:[[115.8,-25],[123.4,-25],[123.4,-1-11.5*cut],[123.2-4.3*cut,0],[115.8,0]].map(([a,b])=>[(Y(a)-61.8)*q,(Z+b)*q])}),L=[0,.4,21.5,29,32,34.5,37.3,178.7,181.5,184,187,194.5,215.6,216],u=[0,0,0,.72,.88,.97,1,1,.97,.88,.72,0,0,0];
   const r=L.map((x,i)=>ring(x-108,u[i]));add(k.loft(r,BAR))};bar(1);bar(-1);
  for(const x of [.75,215.25])add(k.put(k.scene,k.box(1.5*q,104.5*q,23.5*q,CASE),(x-108)*q,1.8*q,(Z-13.2)*q));
  // frame behind the cover, and the right-hand control panel
  at(F,bx(58,104.5,2,PAN),185.5,63.6,-4);at(F,bx(3,104.5,2,PAN),2.6,63.6,-3.8);at(F,rb(50,98,.5,.4,BLK,.004),182.7,63.6,-3)}
 // front cover: everything on it swings with it
 const DV=G();k.put(F,DV,3.5*q,0,-3*q);const D=G();k.put(DV,D,-3.5*q,0,0);
 {const cv=G();const s=new T.Shape,rc=(p,x0,y0,x1,y1)=>{p.moveTo(x0*q,y0*q);p.lineTo(x1*q,y0*q);p.lineTo(x1*q,y1*q);p.lineTo(x0*q,y1*q);p.closePath()};rc(s,3.6,11.5,157,115.6);const hh=new T.Path;rc(hh,17,22,140,63);s.holes.push(hh);cv.add(k.ext(s,2.5*q,PAN,.01));cv.position.z=-2.5*q;
  for(const [x,y] of [[8.8,110.6],[149,110.6],[8.8,16.6],[149,16.6]])at(cv,screw(3.1,'#15171a'),x,y,2.5);D.add(cv);k.part('cover',cv,{at:[8.8*q,63*q,0],zoom:15});
  // status panel and vent cover share one rounded outline
  const up=[[13.6,64.8],[143.6,64.8],[143.6,107],[142.7,109],[140.7,109.8],[16.5,109.8],[14.5,109],[13.6,107]];at(D,pl(up,.7,'#101418'),0,0);
  const vs=new T.Shape;rc(vs,13.6,22.5,143.6,64.4);vs.lineTo(13.6*q,64.4*q);const V=G(),shp=k.shape([[13.6,23],[14.5,21],[16.6,20.1],[140.6,20.1],[142.7,21],[143.6,23],[143.6,63],[142.2,64.4],[15,64.4],[13.6,63]].map(p=>[p[0]*q,p[1]*q]));
  for(let j=0;j<5;j++)for(let i=0;i<10;i++){let x0=20+12*i,x1=x0+9;if(j==2&&i==0)x0=25;if(j==2&&i==9)x1=132;const y=56.8-8*j,p=new T.Path;rc(p,x0,y,x1,y+4.4);shp.holes.push(p)}
  V.add(k.ext(shp,1.6*q,k.mat('#14171a',{roughness:.65}),.01));for(const x of [21,136])at(V,screw(3.1,'#2a2e31'),x,41.9,1.6);
  at(V,bx(121,40,.4,k.mat('#23272a',{roughness:.95})),78.6,42.4,-3);D.add(V);k.part('vent',V,{zoom:11,at:[78*q,42*q,0]});
  const z=.72;tx(D,'BSX-100',72.6,104.6,3.6,z);
  // ID display
  {const g=G();at(g,rb(40.4,19,.3,.3,GR,.002),40.7,89.4);at(g,k.text('ID',{h:2.4*q}),40.7,96.6,.4);at(g,rb(38.4,13,.3,.3,'#1a2436',.002),40.7,88,.32);const sc=k.screen(37.6*q,12.4*q,512,(c,w,h)=>{c.fillStyle='#131b2a';c.fillRect(0,0,w,h);const seg=[[0,0,1,0],[1,0,1,1],[1,1,1,2],[0,2,1,2],[0,1,0,2],[0,0,0,1],[0,1,1,1]];['','','',''].forEach((ch,n)=>{const X=w*(.1+n*.225),Y=h*.16,W=w*.115,H=h*.34;seg.forEach(([a,b,e,f],i)=>{const p=(x,y)=>[X+x*W+(2-y)*w*.012,Y+y*H];c.strokeStyle='#26324a';c.lineWidth=h*.085;c.lineCap='round';c.beginPath();const A=p(a,b),B=p(e,f);const dx=(B[0]-A[0])*.12,dy=(B[1]-A[1])*.12;c.moveTo(A[0]+dx,A[1]+dy);c.lineTo(B[0]-dx,B[1]-dy);c.stroke()})})});at(g,sc,40.7,88,.68);at(D,g,0,0,z);k.part('id',g,{at:[40.7*q,89*q,0],zoom:6})}
  // lights with their grey boxes
  const box=(x0,x1,y0,y1)=>at(D,rb(x1-x0,y1-y0,.12,.2,GR,.001),(x0+x1)/2,(y0+y1)/2,z),led=(id,x,y,t,o={})=>{const g=G();g.add(cy(1.28,.35,lit()));at(g,k.text(t,{h:1.55*q}),0,2.7,.05);at(D,g,x,y,z+.13);k.part(id,g,{zoom:5,...o})};
  box(63.2,74.2,90.9,97.4);box(75.2,86.2,90.9,97.4);box(87.2,98.2,90.9,97.4);box(99.2,116.2,90.9,97.4);led('genlock',68.7,93.5,'GENLOCK');led('apc',80.7,93.5,'APC');led('sdil',92.6,93.5,'SDI');
  {const g=G();for(const [x,t] of [[-3,'4K'],[3,'HD']]){at(g,cy(1.28,.35,lit()),x,0);at(g,k.text(t,{h:1.55*q}),x,2.7,.05)}at(D,g,107.6,93.5,z+.13);k.part(K?'mode':'modehd',g,{zoom:5})}
  box(63.2,74.2,80,86.4);box(75.2,86.2,80,86.4);box(87.2,98.2,80,86.4);box(102.2,113.2,80,86.4);box(114.2,125.2,80,86.4);box(126.2,137.2,80,86.4);
  led('normal',68.7,82.4,'NORMAL');led('open',80.7,82.4,'OPEN');led('short',92.6,82.4,'SHORT');led('comm',107.7,82.4,'COMM');led('temp',119.7,82.4,'TEMP');led('fanl',131.7,82.4,'FAN');
  rule(D,'BS STATUS',64.2,115.2,99.4,2.1,z+.05);rule(D,'CABLE STATUS',64.2,97.2,88.4,2.1,z+.05);rule(D,'ALARM',103.2,136.2,88.4,2.1,z+.05);rule(D,'OPT RX LEVEL',27.5,85.5,77,2.1,z+.05);rule(D,'TALLY',105.2,134.2,77,2.1,z+.05);
  {const g=G();for(const [y,t] of [[73,'CAM'],[69,'BS']]){at(g,k.text(t,{h:1.6*q,align:'left'}),20.5,y,.1);for(let i=0;i<10;i++)at(g,rb(4.6,2,.4,.1,lit('#35d15a'),.002),29.5+6*i,y)}at(D,g,0,0,z);k.part('opt',g,{at:[52*q,71*q,0],zoom:7})}
  {const g=G();[107.7,119.7,131.7].forEach(x=>at(g,rb(7,3,.4,.1,lit(),.002),x,73));at(D,g,0,0,z);k.part('tally',g,{at:[119.7*q,73*q,0],zoom:6})}
  {const g=G();at(g,ring(.01,0,.01,BLK),0,0);at(g,k.frame(13.4*q,5.8*q,.9*q,.6*q,.4*q,NI),0,0);at(g,bx(12.2,4.6,.2,'#050506'),0,0,.05);at(g,bx(10.6,1.7,.7,'#e9ecec'),0,.6,.1);for(let i=0;i<4;i++)at(g,bx(1,.2,.72,GOLD),-3.6+i*2.4,-.35,.1);at(D,g,128.6,102,z);tx(D,'USB',128.7,107,2.1,z+.05);k.part('usb',g,{zoom:5})}}
 // boards behind the cover
 {const cage=k.mat('#6c7377',{roughness:.5,metalness:.5}),pcb='#34393c';
  at(F,bx(1.2,102,150,cage),11,63.6,-82);at(F,bx(1.2,102,150,cage),150.6,63.6,-82);at(F,bx(139,1.2,70,cage),81,107.5,-43);at(F,bx(139,102,1,BLK),81,63.6,-158);
  const mod=(id,y,t,empty)=>{const g=G();if(!empty){at(g,bx(136,1.6,138,pcb),81,0,-73);if(/PROC/.test(t))at(g,bx(136,4.4,1.4,cage),81,5.4,-6);for(const [x,d] of [[34.2,1],[125.6,-1]]){at(g,rb(45,7.3,4,.6,k.mat('#b4b9b9',{roughness:.5}),.01),x,0,-4.5);at(g,bx(.4,7.3,.3,'#7b8285'),x+d*10.4,0,-.4)}at(g,k.text(t,{h:3.2*q,align:'left',color:'#16191b'}),16.5,.3,-.35)}else{for(const x of [14,148])at(g,bx(4,3,120,'#2c3134'),x,0,-68)}
   if(/PROC/.test(t)&&!empty){at(g,bx(14.6,12.5,34,NI),116,9.8,-20);at(g,bx(10,5,.4,'#050506'),116,9,-2.9)}at(F,g,0,y,-14);k.part(id,g,{at:[81*q,0,0],zoom:14,el:.12})};
  K?mod('m4k',82.1,'4K PROC'):mod('slot',82.1,'',1);mod(K?'mhd':'mhd2',63.4,'HD PROC');mod('mpu',45.9,'MPU');mod('pls',26.9,'PLS AUX');
  for(const x of [29.5,125.5])at(F,rb(35,8,3,.5,cage),x,18.5,-13);for(const [x,y] of [[8.8,110.6],[149,110.6],[8.8,16.6],[149,16.6]])at(F,cy(3,8,NI,{seg:6}),x,y,-14)}
 // front controls
 {const P=G();at(F,P,0,0,-2.45);const box=(x0,x1,y0,y1,cut)=>{const g=G();at(g,rb(x1-x0,y1-y0,.12,.3,GR,.001),(x0+x1)/2,(y0+y1)/2);if(cut)at(g,rb(x1-x0-1,cut-y0-.5,.1,.2,'#0c0e10',.001),(x0+x1)/2,(cut+y0)/2+.25,.1);P.add(g)};
  const z=.25,btn=(id,x,t)=>{const g=G();at(g,rb(7.1,7.1,.5,.3,BLK),0,0);at(g,rb(6,6,2.2,.5,k.mat('#dfe6ee',{roughness:.35,emissive:'#7f8ea0',emissiveIntensity:.35}),.02),0,0,.2);at(P,g,x,103.5,z);tx(P,t,x,109.1,2.4,z);k.part(id,g,{press:1,zoom:5})};
  box(157.9,168.8,99.1,111.1);box(170.8,181.8,99.1,111.1);btn('call',163.2,'CALL');btn('init',176.2,'INIT/PM');
  box(183.2,206.2,83.6,111.1,107);tx(P,'INCOM',190.8,109.1,2.4,z);
  {const g=G();at(g,k.knob(4.4*q,9*q,{n:18,m:'#1b1d1f'}),0,0);at(P,g,190.2,99.6,z);k.part('phone',g,{turn:1,zoom:5});for(let i=0;i<11;i++){const a=(-60+i*30)*Math.PI/180;at(P,cy(.42,.06,IV),190.2+Math.cos(a)*5.6,99.6+Math.sin(a)*5.6,z)}}
  for(const [id,y,a,b] of [['prv',103.7,'PRV','COM'],['mic',89.6,'MIC','']]){const g=G();at(g,rb(4,8,.6,2,BLK),0,0);const n=G();n.add(cy(1.35,3.4,k.mat('#c9cfd0',{metalness:.6,roughness:.35}),{top:1.1}));at(g,n,0,id=='prv'?.9:.6,.3);at(P,g,201.2,y,z);tx(P,a,201.2,y+5.2,1.7,z);if(b)tx(P,b,201.2,y-5.3,1.7,z);k.part(id,g,{press:1,zoom:5})}
  {const g=G();g.add(cy(1.8,.6,'#e9eeee'));at(P,g,192.2,89.6,z);tx(P,'ON/OFF',194.4,92.6,1.7,z);at(P,bx(.45,2.6,.05,IV),196.7,89.4,z);at(P,cy(.6,.06,IV),196.7,87.7,z);k.part('micl',g,{zoom:5})}
  box(162.2,179.2,70.2,97.6,94.4);tx(P,'MENU',170.7,96,2.3,z);{const g=G();at(g,cy(7.4,1,BLK),0,0);at(g,k.knob(5.9*q,11*q,{n:32,m:'#1b1d1f',mark:0}),0,0,.6);at(P,g,170.7,86.6,z);k.part('menu',g,{turn:1,zoom:5})}
  tx(P,'OPE',167,77.2,1.8,z);tx(P,'LOCK',174.5,77.2,1.8,z);{const g=G();at(g,rb(8,4,.6,2,BLK),0,0);at(g,cy(1.35,3.4,k.mat('#c9cfd0',{metalness:.6,roughness:.35}),{top:1.1}),-.9,0,.3);at(P,g,170.7,73.6,z);k.part('lock',g,{press:1,zoom:5})}
  box(162.2,179.2,58.6,69.1,65.9);tx(P,'POWER',170.7,67.5,2.1,z);{const g=G();for(const [x,t] of [[165.7,'CAM'],[175.7,'BS']]){at(g,cy(1.75,.5,lit('#35d15a')),x,61.7);at(g,k.text(t,{h:1.7*q}),x,64.8,.05)}at(P,g,0,0,z);k.part('pwrl',g,{at:[170.7*q,62*q,0],zoom:5})}
  for(const [id,y] of [['fcam',48.7],['fbs',24.2]]){const g=G();g.add(cy(8.5,1.6,'#101214',{top:7.6}));at(g,cy(5.5,2.6,'#191c1e',{top:5}),0,0,1.2);at(g,bx(6,1.8,.3,'#030303'),0,0,3.7);at(P,g,168.7,y,z);k.part(id,g,{zoom:6})}
  tx(P,'CAM   AC400V T5A',167.4,38.8,1.55,z);at(P,bx(20,.4,.05,IV),168.4,37.2,z);tx(P,'BS   AC250V T10A',168.2,35.3,1.55,z);
  {const g=G();at(g,rb(26.5,31.4,2,3.6,k.mat('#181b1d',{roughness:.45,metalness:.3})),0,0);const c=xlr(5);at(g,c,0,0,1.8);at(g,screw(3),-9.5,12,2);at(g,screw(3),9.5,-12,2);at(P,g,193.2,64.7,z);k.part('head',g,{zoom:7})}
  {const g=G();at(g,k.frame(27*q,31*q,5*q,3.2*q,4*q,k.mat('#15181a',{roughness:.5})),0,0);at(g,rb(20.6,24.6,1,1,BLK),0,0);at(g,rb(15.2,21,3.2,.8,'#0e1011'),0,.1,.8);const rk=G();const a=bx(10.2,8,3,'#1a1d1f');a.rotation.x=.16;at(rk,a,0,4,.8);const b=bx(10.2,8,3,'#1a1d1f');b.rotation.x=-.16;at(rk,b,0,-4,1.6);at(rk,bx(.7,3,.1,IV),0,4.4,2.9);const o=ring(1.6,1.05,.1,IV);o.rotation.x=-.16;at(rk,o,0,-4.4,3.25);at(g,rk,0,.1,3.6);at(P,g,193.2,31.7,z);k.part('main',g,{press:1,zoom:7})}
 }
 /* female XLR: n holes, key at the top, latch */
 function xlr(n,r=11.6,m=k.mat('#22262a',{metalness:.5,roughness:.4})){const g=G();g.add(ring(r,r*.8,2.6,m));g.add(cy(r*.82,.5,'#0a0b0c'));at(g,cy(r*.66,2,k.mat('#5c6164',{roughness:.6})),0,0,.2);for(let i=0;i<n;i++){const a=n==3?[Math.PI*.17,Math.PI*.83,-Math.PI/2][i]:(-Math.PI/2+(i-(n-1)/2)*(n==5?.98:1.1));at(g,cy(r*.105,.06,'#020202'),Math.cos(a)*r*.4,Math.sin(a)*r*.4,2.2)}at(g,rb(5,3.4,1.2,.6,NI),0,r*.9,2.2);return g}
 // ---- rear ----
 at(R,bx(213,117,1.2,MET),108,62.6,-.6);
 {const cap=rb(9,12,1.6,.5,BLK);at(R,cap,50.7,117.5,.4);at(R,screw(3.1,'#4a4f52'),50.7,114.7,2);at(R,rb(11,12,1.6,.5,BLK),208.4,117.5,.4);at(R,screw(3.1,'#4a4f52'),207.1,114.7,2)}
 // power supply box with fan and inlet
 {at(R,bx(52,69,11,MET),27.8,39.2,5.8);const P=11.4;
  const fan=G();at(fan,pl([[-18,8],[-8,18],[8,18],[18,8],[18,-8],[8,-18],[-8,-18],[-18,-8]],.4,'#0a0b0c'),0,0);at(fan,cy(9,1.6,'#d5d9d8'),0,0,.3);const bl=G();for(let i=0;i<7;i++){const w=rb(8,4.6,.6,1.6,'#191c1e');w.rotation.set(.35,0,i/7*Math.PI*2);w.position.set(Math.cos(i/7*Math.PI*2)*12.4*q,Math.sin(i/7*Math.PI*2)*12.4*q,.5*q);bl.add(w)}fan.add(bl);
  for(const r of [16.3,12.8,9.2]){const t=k.mesh(new T.TorusGeometry(r*q,.75*q,10,56),NI);at(fan,t,0,0,3.6)}for(let i=0;i<4;i++){const a=(i*2+1)*Math.PI/4;for(const d of [-1.9,1.9]){const w=k.cyl(.7*q,18*q,NI,{seg:12});w.rotation.y=0;const h=G();w.rotation.set(0,Math.PI/2,0);h.add(w);h.rotation.z=a;h.position.set((Math.cos(a)*4.6-Math.sin(a)*d)*q,(Math.sin(a)*4.6+Math.cos(a)*d)*q,4.4*q);fan.add(h)}at(fan,screw(3.1,NI),Math.cos(a)*22.6,Math.sin(a)*22.6,3)}
  at(R,fan,28.8,52.7,P);k.part('fan',fan,{zoom:8,n:[0,0,1]});
  const ac=G();at(ac,pl([[-25,0],[-23,-4],[-14,-11.8],[14,-11.8],[23,-4],[25,0],[23,4],[14,11.8],[-14,11.8],[-23,4]],2.4,'#15181a',.03),0,0);at(ac,k.frame(29.4*q,23.7*q,5.5*q,2.2*q,4*q,'#15181a'),0,0);
  at(ac,pl([[-12,-8.4],[12,-8.4],[12,4.4],[7.6,8.6],[-7.6,8.6],[-12,4.4]],.3,'#020303'),0,0,2.4);for(const [x,y] of [[0,2.4],[-7.2,-1.8],[7.2,-1.8]])at(ac,bx(1.9,4,3,NI),x,y,2.4);for(const x of [-20,20])at(ac,cy(3.3,4,NI,{seg:6}),x,0,2.2);at(R,ac,27.8,19.2,P);k.part('ac',ac,{zoom:7})}
 // camera connector on its sloping housing, turned 20 degrees down
 {const g=G(),w=21.5,pr=[[0,74.2],[12.6,74.2],[26,111.5],[7,118.2],[0,118.2]],rg=x=>({x:x*q,pts:pr.map(([z,y])=>[y*q,z*q])});at(g,k.loft([rg(-w),rg(w)],MET),24.4,0);
  const t=G();t.position.set(24.4*q,90.8*q,19.9*q);t.rotation.x=19.8*Math.PI/180;at(t,rb(41,39,1.6,2,MET),0,2.4,-.8);for(const x of [-17,17])for(const y of [-14.3,17.6])at(t,screw(3.1,NI),x,y,.8);
  at(t,cy(17.6,3.6,k.mat('#5d6366',{metalness:.5,roughness:.45})),0,1.2,.8);at(t,cy(19,2.6,k.mat('#666c6f',{metalness:.55,roughness:.4})),0,1.2,4.2);for(const [x,y] of [[-10.3,-8.6],[10.3,-8.6],[-10.3,11],[10.3,11]])at(t,screw(3.1,NI),x,y,6.7);at(t,bx(1,4,.2,'#15181a'),0,15,6.8);
  const b=G();const m=k.mat('#8b9091',{metalness:.7,roughness:.3});at(b,cy(9,7.4,m),0,0);at(b,cy(9,2,m,{top:8.3}),0,0,7.4);at(b,cy(8.3,2,m,{top:9}),0,0,9.4);at(b,k.tube(9*q,9*q,8*q,7.4*q,m),0,0,11.4);at(b,cy(8.1,.4,'#0b0c0d'),0,0,11.4);at(b,cy(5.7,3.4,'#1a1d1f'),0,0,11.4);
  /* contacts as numbered in the manual's drawing of the 3K series connector */for(const [x,y] of [[0,27],[0,-26],[21,24],[-21,24],[-20,1],[21,1]]){at(b,cy(.62,1,GOLD),x/39*5.7,y/39*5.7,14.5);at(b,ring(.85,.62,.5,'#050506'),x/39*5.7,y/39*5.7,14.6)}at(b,bx(1.4,.8,.3,'#d9dddc'),0,8.5,18.7);at(t,b,0,.8,6.6);g.add(t);R.add(g);k.part('cam',g,{at:[24.4*q,92*q,25*q],zoom:9})}
 // slot panels
 const slot=(y0,y1,sy,lab,big,ly,lh)=>{const x0=55.6,x1=176.3,n=3.3,p=[[x0,y0]];const cut=(s,x)=>{for(const y of s)p.push(...(x==x1?[[x,y-n],[x-7,y-n],[x-7,y+n],[x,y+n]]:[[x,y+n],[x+7,y+n],[x+7,y-n],[x,y-n]]))};p.push([x1,y0]);cut([...sy].reverse().sort((a,b)=>a-b),x1);p.push([x1,y1],[x0,y1]);cut([...sy].sort((a,b)=>b-a),x0);at(R,pl(p,1.2,PAN,.008),0,0,.2);
  for(const y of sy)for(const x of [59.5,172.3])at(R,screw(3.1,'#3f4447'),x,y,.6);for(const y of [y0-1.3,y1+1.3])at(R,bx(105,1.4,1,MET),116,y,.4);
  if(lab){const g=G();at(g,rb(3.6,9,.1,.4,IV,.001),0,0);big.forEach(([y,b])=>{at(g,cy(b?1.15:.75,.06,'#0b0c0d'),0,y,.1);if(b)at(g,cy(.8,.05,IV),0,y,.17)});at(R,g,166.4,ly,1.42);k.part('leds',g,{zoom:6});at(R,rb(9,6,.1,.5,IV,.001),169.2,lh,1.42);at(R,k.text(lab,{h:2*q,color:'#101214'}),169.2,lh,1.6)}};
 const marks=n=>[0,1,2,3].map(i=>[3.1-i*2.07,i==n]);
 slot(94,115.6,[106],K&&'12G\nOUT',marks(0),108,98);slot(54.2,91,[83.4,66],'3G\nOUT',marks(1),81,58.1);slot(32.4,51,[44.7],'RET\nIN',marks(2),44.9,36.5);slot(10,29.6,[22.2],'SYS\nIF',marks(3),23.1,14);
 const O=1.4,bnc=(big)=>{const g=G();if(big){g.add(cy(6.7,1,NI));at(g,cy(5.2,2.5,NI),0,0,1)}else g.add(pl([[-5.6,0],[-4.6,-3.4],[-3.2,-4.8],[3.2,-4.8],[4.6,-3.4],[5.6,0],[4.6,3.4],[3.2,4.8],[-3.2,4.8],[-4.6,3.4]],3,NI,.01));at(g,k.tube(4.8*q,4.8*q,3.55*q,9*q,NI),0,0,2.6);at(g,cy(3.55,.4,'#e6e2d6'),0,0,3);at(g,cy(1.1,6.5,GOLD),0,0,3);at(g,cy(.5,.1,'#0b0c0d'),0,0,9.5);for(const s of [-1,1])at(g,cy(.95,1.3,NI),0,0).rotation.set(0,s*Math.PI/2,0),g.children.at(-1).position.set(s*4.6*q,0,9.2*q);return g};
 const X=i=>71+16*i,row=(id,y,ix,big)=>{const g=G();for(const i of ix)at(g,bnc(big),X(i),y);at(R,g,0,0,O);k.part(id,g,{at:[ix.reduce((a,b)=>a+X(b),0)/ix.length*q,y*q,0],zoom:5+ix.length})},num=(l,y,dx=5.6)=>l.forEach((s,i)=>s&&tx(R,s,X(i)+dx,y,1.9,O+.05)),ss=(xs,y)=>xs.forEach(x=>at(R,screw(2.6,'#a9afb1',.9),x,y,O));
 if(K){row('g12',102.3,[0,1,2,3]);num(['1','2','3','4'],96);rule(R,'12G/3G/HD-SDI Quad OUTPUT',66,124,110.3,2,O+.05);ss([78.3,94.3,109.8,125.8],106.4)
  const g=rj(20.5,14.6);at(R,g,147.6,104.2,O);tx(R,'GbE TRK',147.2,113,2,O+.05);k.part('gbe',g,{zoom:6});for(const y of [111.5,104.5])at(R,screw(2,'#a9afb1',.8),162.4,y,O)}
 else{const g=G();at(g,rb(104,17,.2,.5,'#121518',.002),0,0);at(R,g,116,104.6,O);k.part('optslot',g,{zoom:10})}
 row('out14',80.4,[0,1,2,3],1);row('ref',80.4,[4,5],1);at(R,bx(3,.4,.06,IV),143,80.4,O);num(['1','2','3','4'],73.2);rule(R,'3G/HD-SDI Quad OUTPUT',66,124,88.8,2,O+.05);rule(R,'REFERENCE',130,156,88.8,2,O+.05);
 row('out57',62.4,[0,1,2]);row('mon',62.4,[3]);row('aes',62.4,[4]);num(['5','6','7','8/MON'],56);rule(R,'3G/HD-SDI OUTPUT',66,124,70.3,2,O+.05);tx(R,'AES/SYNC\nOUT',134.9,70.6,1.9,O+.05);ss([78.3,94.3,110.8,126.9],66.4);
 {const g=rj(17.4,14.2);at(R,g,154.7,64.4,O);tx(R,'LAN',159.6,73.8,2,O+.05);k.part('lan',g,{zoom:6})}
 row('ret',40.8,[0,1,2,3]);row('qtv',40.8,[4,5]);num(['1','2','3','4','1','2'],34.7,6.6);rule(R,'3G/HD-SDI RETURN INPUT',66,124,48.8,2,O+.05);rule(R,'HD QTV IN',130,156,48.8,2,O+.05);ss([78.9,94.9,126.9,142.9],44.8);
 function rj(w,h){const g=G();at(g,k.frame(w*q,h*q,4*q,1.4*q,.5*q,NI),0,0);at(g,bx(w-2.6,h-2.6,.4,'#050506'),0,0,.1);const u=Math.min(w,16);for(let i=0;i<8;i++)at(g,bx(.55,3,.5,GOLD),-3.6+i*1.03,h*.18,.4);at(g,bx(u*.42,h*.3,.5,'#171a1c'),0,-h*.24,.4);for(const x of [-1,1])at(g,bx(3.2,2,3.4,x<0?'#3bbf57':'#d79a2c'),x*(u*.35),-h*.32,.3);return g}
 function ds(w,h,n){const g=G(),s=h/11.3,o=(a,b,r)=>{const c=[[-w/2+a*.6,b],[w/2-a*.6,b],[w/2-a*.6-2.2,-b],[-w/2+a*.6+2.2,-b]];return c};const rr=(p,r)=>{const sh=new T.Shape,N=p.length;p.forEach((c,i)=>{const a=p[(i+N-1)%N],b=p[(i+1)%N],L=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]),m=(u,t)=>[c[0]+(u[0]-c[0])*t,c[1]+(u[1]-c[1])*t],s0=m(a,r/L(a,c)),s1=m(b,r/L(b,c));i?sh.lineTo(s0[0]*q,s0[1]*q):sh.moveTo(s0[0]*q,s0[1]*q);sh.quadraticCurveTo(c[0]*q,c[1]*q,s1[0]*q,s1[1]*q)});sh.closePath();return sh};
  g.add(k.ext(rr([[-w/2,h/2],[w/2,h/2],[w/2-2.6,-h/2],[-w/2+2.6,-h/2]],2.8),1.2*q,NI,.01));const p2=[[-w/2+1.5,h/2-1.5],[w/2-1.5,h/2-1.5],[w/2-3.7,-h/2+1.8],[-w/2+3.7,-h/2+1.8]];at(g,k.ext(rr(p2,2),5*q,NI,.02),0,0);at(g,k.ext(rr(p2.map(([x,y])=>[x*.96,y*.88]),1.6),.3*q,'#0b0c0d',.002),0,0,5);
  const a=Math.ceil(n/2);for(let i=0;i<n;i++){const t=i<a,j=t?i:i-a,x=(j-((t?a:n-a)-1)/2)*2.75;at(g,cy(.78,.12,GOLD),x,t?1.35:-1.45,5.25);at(g,cy(.45,.05,'#050506'),x,t?1.35:-1.45,5.38)}for(const x of [-1,1]){at(g,cy(2.7,5,NI,{seg:6}),x*(w/2+2.9),0);at(g,cy(1.5,.1,'#0b0c0d'),x*(w/2+2.9),0,5)}return g}
 {let g=ds(27.4,11.3,15);at(R,g,85.5,20.3,O);k.part('rem',g,{zoom:7});tx(R,'REMOTE',85.4,27.2,2,O+.05);g=ds(41,11.3,25);at(R,g,138.4,20.3,O);k.part('com',g,{zoom:8});tx(R,'COMMUNICATION',138.3,27.2,2,O+.05)}
 // control and audio panel
 at(R,pl([[177.3,9.8],[212.4,9.8],[212.4,110.4],[203,110.4],[203,120],[177.3,120]],1.2,PAN),0,0,.2);
 const din=(r,pins,o={})=>{const g=G();g.add(cy(r,1.6,NI,{top:r*.94}));at(g,k.tube(r*.84*q,r*.84*q,r*.66*q,(o.h||4)*q,NI),0,0,1.4);at(g,cy(r*.67,.6,'#101214'),0,0,1.4);at(g,bx(r*.16,r*.16,2.6,NI),0,r*.6,1.6);for(const [x,y] of pins)at(g,cy(o.p||.62,1.2,GOLD),x*r*.62,y*r*.62,1.6);return g};
 {let g=din(7.5,[[0.266,0.732],[0.666,0.399],[0.815,-0.150],[0.466,-0.549],[0.000,-0.815],[-0.483,-0.549],[-0.815,-0.150],[-0.682,0.399],[-0.266,0.732],[0.017,0.250],[0.333,-0.150],[-0.266,-0.150]],{h:7,p:.5});at(R,g,186.1,108.7,O);k.part('if',g,{zoom:5});tx(R,'I / F',186.5,118.1,2,O+.05);for(const [x,y] of [[192.2,116.6],[180.1,100.6]])at(R,screw(2.1,'#a9afb1',.8),x,y,O);
  g=din(6.2,[[-0.454,0.532],[-0.730,-0.197],[0.000,-0.710],[0.730,-0.197],[0.454,0.532]],{p:.7});at(R,g,204.1,98.7,O);k.part('tout',g,{zoom:5});tx(R,'TALLY OUT',203.9,108.2,2,O+.05);for(const [x,y] of [[209.9,104.4],[198.4,92.9]])at(R,screw(2.1,'#a9afb1',.8),x,y,O);
  g=din(7.7,[[-0.259,0.604],[-0.777,0.000],[-0.403,-0.374],[0.000,-0.720],[0.432,-0.374],[0.806,0.000],[0.288,0.604],[0.000,0.000]],{p:.75});at(R,g,186.1,88.7,O);k.part('ocp',g,{zoom:5});tx(R,'OCP',185.9,98.1,2,O+.05);for(const [x,y] of [[192.8,95.4],[179.4,81.9]])at(R,screw(2.1,'#a9afb1',.8),x,y,O);
  g=ds(20,11.3,9);at(R,g,195.2,70.6,O);k.part('trk',g,{zoom:6});tx(R,'DATA TRK-1',194.8,78.6,2,O+.05);tx(R,'AUDIO OUT',196.4,61.6,2,O+.05);
  const a=G();for(const [n,y] of [['1',46.7],['2',19.7]]){at(a,rb(30.1,25,1.6,1.2,k.mat('#96948d',{metalness:.35,roughness:.5})),196.5,y-.2);at(a,xlr3(),196.5,y,1.4);at(a,rb(5.8,10,3,1,k.mat('#a5a39c',{metalness:.35,roughness:.5})),180,y,.4);at(a,bx(4,4.6,1.4,NI),184.6,y,1.4);at(a,screw(2.3,NI,.8),207.9,y+9,1.6);at(a,screw(2.3,NI,.8),185,y-9.1,1.6);at(a,k.text(n,{h:2*q}),178.8,y+9,.1)}at(R,a,0,0,O);k.part('aud',a,{at:[196.5*q,33*q,0],zoom:9})}
 function xlr3(){const g=G();g.add(k.ring(9.9*q,7.7*q,1.2*q,NI));at(g,k.ring(7.7*q,6.7*q,3*q,'#1b1e20'),0,0);g.add(cy(6.8,1.6,'#24282b'));at(g,cy(5.4,1,'#6d7274'),0,0,1.2);for(const [x,y] of [[-2.7,1.9],[2.7,1.9],[0,-3]])at(g,cy(1.05,.06,'#020202'),x,y,2.2);return g}
 // name plate, kept blank except for the model
 at(R,rb(35,5,.3,.3,'#c9cdcd'),24.6,115.7,8.6);at(R,k.text('MODEL  BSX-100',{h:1.6*q,color:'#202426'}),21,116.6,9);
 return t=>{DV.rotation.y=-t*1.9;DV.position.z=(-3+t*2)*q}
};
