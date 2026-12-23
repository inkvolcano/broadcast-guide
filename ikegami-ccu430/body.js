/* CCU-430 in millimetres from the dimension drawings (manual pages 219 to 222). Scale: 1 unit = 36 mm.
   Front: x from the left ear, y from the top. Rear: the same, seen from the rear. Depth: 0 is the back of the rack ears, + is forwards. */
window.CCU_BODY=k=>{
 const T=k.T,q=1/36,W=482.6,H=131,Z0=223,RP=RackParts(k,q),{G,NI,GOLD,IV,at:put,bx,rb,cy,ring,tx,screw,bnc,rj,ds,din}=RP,add=o=>{k.scene.add(o);return o};
 const CASE=k.mat('#43484a',{roughness:.55,metalness:.5}),LID=k.mat('#4b5052',{roughness:.52,metalness:.5}),PAN=k.mat('#0e1012',{roughness:.62}),BAR=k.mat('#414346',{roughness:.42,metalness:.55}),BLK=k.mat('#07080a',{roughness:.7}),PLT=k.mat('#565c5e',{roughness:.5,metalness:.5}),GR='#1b2023',DK='#15181a';
 const F=k.face(null,'left',-W/2*q,H/2*q,Z0*q),R=k.face(null,'right',W/2*q,H/2*q,(Z0-448.5)*q),TOP=k.face(null,'top',-W/2*q,H/2*q,Z0*q);
 const at=(f,o,x,y,z=0)=>put(f,o,x,-y,z),rect=(f,x0,x1,y0,y1,d,m,z=0,r=0)=>at(f,r?rb(x1-x0,y1-y0,d,r,m,.004):bx(x1-x0,y1-y0,d,m),(x0+x1)/2,(y0+y1)/2,r?z:z+0),rc=(p,x0,y0,x1,y1)=>{p.moveTo(x0*q,-y0*q);p.lineTo(x1*q,-y0*q);p.lineTo(x1*q,-y1*q);p.lineTo(x0*q,-y1*q);p.closePath()},hole=(s,x0,y0,x1,y1)=>{const p=new T.Path;rc(p,x0,y0,x1,y1);s.holes.push(p)};
 const world=(w,h,d,m,x,y,z)=>add(k.put(k.scene,k.box(w*q,h*q,d*q,m),(x-W/2)*q,(H/2-y)*q,(Z0+z)*q));
 const lab=(f,s,x,y,h=2,z=.15,o)=>at(f,tx(s,h,o),x,y,z),rule=(f,s,x0,x1,y,h,z)=>{const m=(x0+x1)/2,w=s.length*h*.31+.6;lab(f,s,m,y,h,z);for(const [a,b] of [[x0,m-w],[m+w,x1]])if(b-a>.6)at(f,bx(b-a,.35,.06,IV),(a+b)/2,y,z)};
 const DIM='#dfe6e4'; // all lights are drawn off
 // ---- case ----
 world(436,1.4,448,CASE,W/2,129.6,-224);for(const x of [24.7,457.9])world(1.4,128.5,453,CASE,x,65.6,-222);
 {const p=(a,b)=>{const o=bx(434,b-a,1.6,LID);put(TOP,o,W/2,(a+b)/2,-1.8)};p(5.5,42.5);p(46,406);p(409,446);put(TOP,bx(430,441,.8,DK),W/2,226,-2.6);
  const s=(x,y)=>put(TOP,screw(3.2,'#7f8587',1.4),x,y,-1);for(const x of [30.7,449.8])for(const y of [13.6,35.6,74,174,274.2,374.2,416.2,438.4])s(x,y);s(253.5,120.5);s(297.7,355.2);put(TOP,rb(86,47,.3,2.5,'#8b9092',.002),398,372,-.95)}
 world(436,1.4,11,CASE,W/2,1.3,0);world(436,1.4,11,CASE,W/2,129.6,0);
 // side plates, sliding rack brackets
 for(const m of [0,1]){const X=x=>m?W-x:x;world(2,119,447,CASE,X(16),68.5,-224);world(18,119,1.4,CASE,X(24),68.5,-447);world(8,119,44,CASE,X(20.5),68.5,-23);
  const s=new T.Shape;s.moveTo(0,0);s.lineTo(236*q,0);s.lineTo(241*q,-5*q);s.lineTo(241*q,-63*q);s.lineTo(236*q,-68*q);s.lineTo(0,-68*q);s.closePath();for(const y of [-12,-55.5])for(const [a,b] of [[34,95],[101,164],[170,232]]){const p=new T.Path,r=2.4;p.absarc((a+r)*q,y*q,r*q,Math.PI/2,Math.PI*1.5);p.absarc((b-r)*q,y*q,r*q,-Math.PI/2,Math.PI/2);p.closePath();s.holes.push(p)}
  const f=k.face(null,m?'rear':'front',(X(15.2)-W/2)*q,(H/2-37.5)*q,(Z0-480.5)*q);const o=k.ext(s,1.6*q,PLT,.006);if(m){o.scale.x=-1;o.material=o.material.clone();o.material.side=T.DoubleSide}f.add(o);o.position.z=(m?-1.6:0)*q;
  {const n=[[-.8,-37.5],[15.6,-37.5],[15.6,-105.5],[-.8,-105.5],[-.8,-98.4],[9,-98.4],[11.5,-96.9],[11.5,-92.8],[9,-91.4],[-.8,-91.4],[-.8,-53.4],[9,-53.4],[11.5,-52],[11.5,-47.8],[9,-46.4],[-.8,-46.4]].map(([a,b])=>[X(a),b]);at(F,RP.pl(m?n.reverse():n,1.6,PLT),0,0,-481.3)}
  for(const z of [-437,-379,-320])for(const y of [35.5,107.5])world(4,3,19,PLT,X(14),y,z);for(const y of [49.5,93]){const c=cy(4.2,2.6,NI);const g=k.face(null,m?'rear':'front',(X(13.6)-W/2)*q,(H/2-y)*q,(Z0-436)*q);g.add(c)}world(1.2,68,7,PLT,X(13.4),71.5,-436)}
 k.part('rails',world(.1,.1,.1,PLT,12,71,-360),{n:[-1,0,0],zoom:14});
 // ---- rack ears with their screws ----
 {const e=G();for(const m of [0,1]){const X=x=>m?W-x:x,s=new T.Shape,p=(x,y)=>[X(x)*q,-y*q];s.moveTo(...p(0,4.4));s.lineTo(...p(4.4,.4));s.lineTo(...p(18.6,.4));s.lineTo(...p(18.6,130.6));s.lineTo(...p(4.4,130.6));s.lineTo(...p(0,126.6));s.closePath();
   for(const y of [36.9,94.1]){const h=new T.Path;h.absarc((X(8.5)-1.6)*q,-y*q,3.5*q,Math.PI/2,Math.PI*1.5);h.absarc((X(8.5)+1.6)*q,-y*q,3.5*q,-Math.PI/2,Math.PI/2);h.closePath();s.holes.push(h)}for(const [y,r] of [[49.7,3.4],[81.4,2.6]]){const h=new T.Path;h.absarc(X(8.5)*q,-y*q,r*q,0,Math.PI*2);s.holes.push(h)}
   at(e,k.ext(s,5*q,PAN,.012),0,0);at(e,rb(18,24.2,7.5,1.6,'#6f7576',.02),X(9.5),65.7,5);at(e,cy(3.9,13,NI),X(8.5),65.7,12);const kn=k.knob(7.9*q,7.8*q,{n:44,m:'#6f7576',mark:0});at(e,kn,X(8.5),65.7,23.6);at(e,bx(13.6,1.7,.3,'#33383a'),X(8.5),65.7,31.5);for(const y of [52,79])at(e,cy(2.4,10,NI),X(8.5),y,-10)}
  F.add(e);k.part('ears',e,{at:[8.5*q,-65.7*q,24*q],zoom:9})}
 // ---- front: metal bars top and bottom with the long sloping scoop; the ends are rounded ----
 {const R0=17,fz=x=>{const d=Math.max(0,34.3-x,x-(W-34.3));return 33-21*(1-Math.sqrt(Math.max(0,1-(d/R0)**2)))},cut=x=>{const d=Math.min(x,W-x);return d<39?0:d<46.5?.62*(d-39)/7.5:d<54.4?.62+.38*Math.sin((d-46.5)/7.9*Math.PI/2):1};
  const L=[17.4,17.8,18.6,20,22,24.5,27.5,31,34.3,39,41.5,44,46.5,49,52,54.4];const xs=[...L,...L.map(x=>W-x).reverse()];
  const bar=t=>{const Y=u=>t?-u:-(H-u);add(k.loft(xs.map(x=>{const z=fz(x),c=cut(x);return {x:(x-W/2)*q,pts:[[8,5.2],[.3,5.2],[.3,z-12.5*c],[.3+4.3*c,z],[8,z]].map(([a,b])=>[(Y(a)+H/2)*q,(Z0+b)*q])}}),BAR))};bar(1);bar(0);
  const side=(x0,x1)=>{const n=[],N=10;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N;n.push(x)}return n};
  // black ends of the front, following the same curve
  const end=(a,b,par,off)=>{const xs=[];for(let i=0;i<=14;i++)xs.push(a+(b-a)*i/14);const r=xs.map(x=>({x:x*q,pts:[[-8,3],[-8,fz(x)-1.5],[-123,fz(x)-1.5],[-123,3]].map(([y,z])=>[y*q,z*q])}));return k.loft(r,PAN)};
  const ER=end(431.2,464.2);F.add(ER);
  // ---- front cover (left part, comes off) ----
  const D=G();F.add(D);const C=G();D.add(C);C.add(end(18.6,40));const s=new T.Shape;rc(s,39.8,8,275,123);for(let j=0;j<13;j++)for(let i=0;i<15;i++){if(j<2&&i<3)continue;const x=47.4+14.5*i,y=15.7+8.02*j;hole(s,x,y,x+10.4,y+4)}
  C.add(at(C,k.ext(s,2*q,PAN,.006),0,0,29.5));at(C,bx(228,112,.3,'#15181a'),157,66,24);lab(C,'CCU-430',57.5,120,3.6,31.6,{color:'#9aa2a4'});k.part('cover',C,{at:[160*q,-66*q,31.5*q],zoom:17});CCU_BODY.cover=D}
 // ---- boards behind the cover (front view on manual page 31) ----
 {const cage=k.mat('#3f4547',{roughness:.5,metalness:.5}),pcb='#2f3a35',PU=k.mat('#83898a',{roughness:.5});
  at(F,bx(256,113,1,BLK),146,66,-190);at(F,bx(1.4,113,190,cage),19.5,66,-90);at(F,bx(1.4,113,190,cage),274,66,-90);at(F,bx(166,5.1,3,cage),174,13,8);at(F,bx(210,4.4,3,cage),152.5,116.8,8);at(F,bx(4.9,84,3,cage),45,73.6,8);
  const mod=(id,y,t,usb,fib)=>{const g=G();at(g,bx(218,1.6,170,pcb),146,0,-90);for(const x of [60.4,234.8])at(g,rb(44.5,7.3,5,.6,PU,.01),x,0,-3);for(const [a,b] of [[91,130],[166,211]])for(let x=a;x<b-2;x+=5)at(g,bx(2.6,8.4,26,cage),x+1.5,-6.6,-24);
   if(usb){at(g,k.frame(14*q,6.4*q,10*q,.7*q,.6*q,NI),190,-4.6,-7);at(g,bx(9,1.4,.5,NI),190,-4.6,.5)}if(fib)for(const x of [65,73.2]){at(g,rb(6.4,6.6,8,.5,NI),x,-8,-9);at(g,cy(2.2,.4,'#0a0b0c'),x,-8,-1);at(g,rb(3.2,7,5,.4,NI),x,-13.5,-9)}
   at(g,bx(20.2,7.3,3,PU),147.7,.4,1);at(g,tx(t,3,{color:'#14181a'}),147.7,.4,4.2);at(F,g,0,y,-6);k.part(id,g,{at:[147.7*q,0,6*q],zoom:16,el:.12})};
  mod('mhd',27.4,'HD_VP',1);mod('mtrx',50.4,'TRX_VP',1,1);mod('mret',72.8,'RET_PRC');mod('mpls',105,'PLS/AUX');
  const h=G();for(const x of [134,161.2])at(h,bx(7,99,3,cage),x,65.2,0);at(h,bx(34,4,3,cage),147.6,17.6,0);at(h,bx(20.2,6,3,cage),147.6,112.5,0);at(F,h,0,0,9);k.part('holder',h,{at:[134*q,-60*q,4*q],zoom:14})}
 /* ---- control panel, right half of the front. The side drawing shows no knob or switch in front of the bars, so the panel must lie behind the opening; RC is how far, estimated from the parts on it ---- */
 const RC=12.5;
 {const P=G();at(F,P,0,0,31.5-RC);{const s=new T.Shape;rc(s,275.2,8,431.2,123);hole(s,275.8,13,430.6,118.6);at(F,k.ext(s,2*q,PAN,.004),0,0,29.5);for(const [x,y,w,h] of [[275.4,65.8,.8,107],[431,65.8,.8,107],[353.2,12.7,156,.8],[353.2,119,156,.8]])at(F,bx(w,h,RC,BLK),x,y,30.5-RC/2)}const s=new T.Shape;rc(s,275.2,8,431.2,123);for(let j=0;j<2;j++)for(let i=0;i<10;i++){const x=290.2+13.52*i,y=101.7+9.5*j;hole(s,x,y,x+9,y+4.4)}at(P,k.ext(s,2*q,PAN,.004),0,0,-2);at(P,bx(148,16,.4,BLK),353,108.8,-2.4);{const e=new T.Shape;rc(e,275.4,12.6,431,118.9);hole(e,275.9,13.1,430.5,118.4);at(P,k.ext(e,.1*q,'#15191b',0),0,0)}
  const z=.18,box=(x0,x1,y0,y1,cut)=>{rect(P,x0,x1,y0,y1,.1,GR,.05,.3);if(cut)rect(P,x0+.5,x1-.5,cut,y1-.5,.1,'#0c0e10',.12,.2)};
  // ID
  box(278,296.4,26.8,45.8);{const g=G();at(g,rb(15.2,12.2,.3,.2,'#1a2436',.002),0,0);const sc=k.screen(14.6*q,11.6*q,256,(c,w,h)=>{c.fillStyle='#131b2a';c.fillRect(0,0,w,h);const seg=[[0,0,1,0],[1,0,1,1],[1,1,1,2],[0,2,1,2],[0,1,0,2],[0,0,0,1],[0,1,1,1]];for(const n of [0,1]){const X=w*(.16+n*.4),Y=h*.18,A=w*.26,B=h*.32;for(const [a,b,e,f] of seg){c.strokeStyle='#26324a';c.lineWidth=h*.07;c.lineCap='round';c.beginPath();const dx=(e-a)*.12,dy=(f-b)*.12;c.moveTo(X+(a+dx)*A,Y+(b+dy)*B);c.lineTo(X+(e-dx)*A,Y+(f-dy)*B);c.stroke()}}});at(g,sc,0,0,.36);at(P,g,287.2,38,z);lab(P,'ID',287,29.2,2.4,z+.1);k.part('id',g,{zoom:6})}
  box(300.6,312.8,26.8,45.8);lab(P,'TALLY',305.4,28.6,1.8,z+.1);{const g=G();[31.8,36.9,42.1].forEach(y=>at(g,rb(5,2.6,.4,.1,DIM,.002),306.5,y));at(P,g,0,0,z);k.part('tally',g,{at:[306.5*q,-36.9*q,0],zoom:6})}
  const led=(id,x,y,t,ty,o={})=>{const g=G();g.add(cy(1.35,.35,DIM));at(P,g,x,y,z);lab(P,t,x-.6,ty,1.6,z+.1);k.part(id,g,{zoom:5,...o})};
  for(const [x0,x1] of [[314,325.4],[326.2,337.4],[338,349.3],[352,363.4],[364.2,375.4],[376.2,387.4]])box(x0,x1,26.8,32.8);for(const [x0,x1] of [[352,363.4],[364.2,375.4],[376.2,387.4]])box(x0,x1,37.4,43.8);
  led('normal',319.7,30.7,'NORMAL',28);led('open',331.7,30.7,'OPEN',28);led('short',343.8,30.7,'SHORT',28);led('comm',357.7,30.7,'COMM',28);led('temp',369.7,30.7,'TEMP',28);led('fanl',381.8,30.7,'FAN',28);led('genlock',357.7,41.7,'GENLOCK',38.9);led('apc',369.7,41.7,'APC',38.9);led('sdil',381.8,41.7,'SDI',38.9);
  rule(P,'CABLE STATUS',315,348.8,24.3,2.2,z);rule(P,'OPT RX LEVEL',315,348.8,35.3,2.2,z);rule(P,'ALARM',353,386.7,24.2,2.2,z);rule(P,'CCU STATUS',353,386.7,35.3,2.2,z);
  {const g=G();for(const [y,t] of [[38.2,'CAM'],[43.2,'CCU']]){at(g,tx(t,1.8),318.8,y,.05);[325.6,331.7,337.7,343.8].forEach(x=>at(g,cy(1.35,.35,DIM),x,y))}at(P,g,0,0,z);k.part('opt',g,{at:[334.7*q,-40.7*q,0],zoom:6})}
  {const g=G();g.add(cy(11,1.8,'#101214',{top:10}));at(g,cy(7.2,2.6,'#191c1e',{top:6.6}),0,0,1.4);at(g,bx(8.2,2,.3,'#030303'),0,0,3.9);at(P,g,404.7,38.1,z);lab(P,'CAM:400V T5A',402.8,24.3,2.2,z);k.part('fcam',g,{zoom:7})}
  // headset connector as in the drawing: 4 pins
  {const g=G();at(g,rb(26.6,31.6,2,4,k.mat('#181b1d',{roughness:.45,metalness:.3})),0,0);at(g,k.tube(12*q,11.6*q,9.7*q,3*q,'#22262a'),0,0,1.8);at(g,cy(9.7,.4,'#07080a'),0,0,2);for(const [x,y] of [[-5.5,0],[-3,5],[2.6,4],[5,-1.5]])at(g,cy(1.1,3.2,NI),x,y,2);at(g,screw(3,'#50575a'),-9.5,-12,2);at(g,screw(3,'#50575a'),9.4,12,2);at(P,g,291,69.4,z);k.part('head',g,{zoom:7})}
  // intercom
  box(313.5,354.2,55.3,75.4,59.3);lab(P,'INTERCOM',334,57.4,2.5,z+.1);lab(P,'PHONE',322.5,60.6,1.7,z+.1);{const g=G();g.add(k.knob(4.6*q,8*q,{n:18,m:'#1b1d1f'}));at(P,g,323.7,67.2,z);k.part('phone',g,{turn:1,zoom:5});for(let i=0;i<11;i++){const a=(-60+i*30)*Math.PI/180;at(P,cy(.45,.06,IV),323.7+Math.cos(a)*5.6,67.2-Math.sin(a)*5.6,z+.08)}}
  const tog=(id,x,up)=>{const g=G();at(g,rb(4.2,8.2,.6,2,BLK),0,0);const l=cy(1.1,6,k.mat('#c9cfd0',{metalness:.6,roughness:.35}),{top:1.5});l.rotation.x=-.3*up;at(g,l,0,-up*.8,.3);at(P,g,x,67.2,z);k.part(id,g,{press:1,zoom:5})};
  tog('mic',338.7,0);tog('prv',348.7,1);lab(P,'MIC',338.1,62,1.7,z+.1);['ON','OFF','PTT'].forEach((t,i)=>lab(P,t,333.4,64.7+2.5*i,1.7,z+.1));lab(P,'PRV',348,62,1.7,z+.1);lab(P,'COM',348.3,72.5,1.7,z+.1);
  // menu
  box(355.7,383.7,55.3,75.4,59.3);lab(P,'MENU',367.4,57.4,2.7,z+.1);{const g=G();g.add(cy(7.6,1,BLK));at(g,k.knob(5.7*q,11*q,{n:32,m:'#1b1d1f',mark:0}),0,0,.6);at(P,g,363.8,67.2,z);k.part('menu',g,{turn:1,zoom:5})}tog('lock',378.7,1);lab(P,'OPE',378.1,62,1.7,z+.1);lab(P,'OFF',378.1,72.5,1.7,z+.1);
  // power
  rule(P,'POWER',388.6,420.8,53.8,2.4,z);box(388.5,399,55.4,64.6,58.8);box(411,421.4,55.4,64.6,58.8);lab(P,'CAM',393,57.5,1.8,z+.1);lab(P,'CCU',415.4,57.5,1.8,z+.1);{const g=G();for(const x of [393.7,416.2])at(g,cy(1.75,.45,DIM),x,61.7);at(P,g,0,0,z);k.part('pwrl',g,{at:[405*q,-61.7*q,0],zoom:7})}
  const guard=(w,h,r,t)=>{const g=G();at(g,k.frame(w*q,h*q,6*q,t*q,r*q,k.mat('#15181a',{roughness:.5})),0,0);at(g,rb(w-2*t+.4,h-2*t+.4,1,2,BLK),0,0);for(const s of [-1,1])at(g,cy(1.2,.5,'#8d9496'),0,s*(h/2-1.7),6);return g};
  {const g=guard(17.4,26,4,3.2);at(g,cy(3.2,3,NI),0,0,1);const l=cy(1.5,9,k.mat('#c9cfd0',{metalness:.7,roughness:.3}),{top:2});l.rotation.x=.25;at(g,l,0,.4,3);at(P,g,393.7,81,z);k.part('pcam',g,{press:1,zoom:6})}
  {const g=guard(27,31,5,5);at(g,rb(16.4,21,3,.8,'#0e1011'),0,0,.6);const a=bx(10.6,7.6,3,'#1a1d1f');a.rotation.x=.16;at(g,a,0,-3.8,3.4);const b=bx(10.6,7.6,3,'#1a1d1f');b.rotation.x=-.16;at(g,b,0,3.8,4.2);at(P,g,416.2,81.6,z);k.part('main',g,{press:1,zoom:7})}
  // buttons and USB
  const btn=(id,x0,x1,t,cx)=>{box(x0,x1,80.4,93.3);const g=G();at(g,rb(8,7.8,.5,.3,BLK),0,0);at(g,rb(6.2,6,2.2,.5,k.mat('#dfe6ee',{roughness:.35}),.02),0,0,.2);at(P,g,(x0+x1)/2,88.2,z+.05);lab(P,t,cx,82.5,1.8,z+.1);k.part(id,g,{press:1,zoom:5})};btn('init',318.6,329.2,'INIT/PM',322.6);btn('call',334.6,345.2,'CALL',338.4);
  {const g=G();at(g,k.frame(13.6*q,6.3*q,.9*q,.7*q,.4*q,NI),0,0);at(g,bx(12.2,5,.2,'#050506'),0,0,.05);at(g,bx(10.6,1.8,.7,'#e9ecec'),0,-.6,.1);for(let i=0;i<4;i++)at(g,bx(1,.2,.72,GOLD),-3.6+i*2.4,.45,.1);at(P,g,366.8,88.2,z);box(361.5,371.8,78,82.4);lab(P,'USB',365.4,80.2,2.4,z+.1);k.part('usb',g,{zoom:5})}
 }
 // ---- rear ----
 {const s=new T.Shape;rc(s,24,2,460.6,130);hole(s,177,25,224,90.5);hole(s,79,21,167,111);at(R,k.ext(s,1.4*q,PLT,.004),0,0,-1.4);}
 at(R,rb(30.4,8,.3,.4,'#c9cdcd'),53,26.2,0);at(R,tx('CCU-430',2.4,{color:'#202426'}),53,26.2,.4);
 // mains inlet with switch and fuses
 {const g=G();at(g,rb(29.6,47.4,2,1.4,DK),0,0);for(const y of [-28.2,28.2])at(g,screw(4.2,NI),0,y);at(g,k.frame(26.6*q,23*q,1.6*q,1.6*q,1.6*q,k.mat('#8f2a22',{roughness:.5})),0,-9.6,2);at(R,g,53,66.3,0);
  const sw=G();at(sw,rb(19,15.2,3,.5,'#0c0d0e'),0,0);const a=bx(17.6,7.4,1.4,'#17191b');a.rotation.x=.12;at(sw,a,0,-3.6,2.8);const b=bx(17.6,7.4,1.4,'#17191b');b.rotation.x=-.12;at(sw,b,0,3.6,3.2);at(sw,bx(.6,4,.1,IV),-5.4,-3.6,4.4);at(sw,ring(2.3,1.8,.1,IV),-5.4,3.8,4.9);at(R,sw,53,57.4,2);k.part('mainr',sw,{press:1,zoom:7});
  const ac=G(),pp=[[-11.5,-7.6],[11.5,-7.6],[11.5,3.6],[6.6,8.4],[-6.6,8.4],[-11.5,3.6]].map(([x,y])=>[x,-y]);at(ac,RP.pl(pp,.3,'#020303'),0,0,2.05);for(const [x,y] of [[-7,-2.2],[7,-2.2],[0,2]])at(ac,bx(2,5,3,NI),x,y,2.1);at(R,ac,53,79,0);k.part('ac',ac,{zoom:7});
  const e=G();at(e,cy(5.2,1,NI,{seg:12}),0,0);at(e,cy(3.6,4,NI,{seg:6}),0,0,1);at(e,cy(2.4,14,NI),0,0);at(R,e,53,105.5,0);k.part('gnd',e,{zoom:6});for(const [y,w] of [[106.2,4.6],[107.3,3],[108.4,1.4]])at(R,bx(w,.4,.1,'#15181a'),41,y,0);at(R,bx(.4,3,.1,'#15181a'),41,104.6,0)}
 // fan box
 {const g=G();for(const [x,y,w,h] of [[0,-47.8,97,1.4],[0,47.8,97,1.4],[-47.8,0,1.4,97],[47.8,0,1.4,97]])at(g,bx(w,h,26,PLT),x,y,13);const s=new T.Shape;s.moveTo(-48.5*q,48.5*q);s.lineTo(48.5*q,48.5*q);s.lineTo(48.5*q,-48.5*q);s.lineTo(-48.5*q,-48.5*q);s.closePath();const h=new T.Path;h.absarc(0,0,45*q,0,Math.PI*2);s.holes.push(h);at(g,k.ext(s,1.6*q,k.mat('#15181a',{roughness:.6}),.004),0,0,24.4);at(g,bx(94,94,1,BLK),0,0,-4);
  at(g,cy(20.6,18,'#14171a'),0,0,3);at(g,cy(15,.2,'#8d9293'),0,0,21);for(let i=0;i<7;i++){const w=rb(24,15,.8,5,'#1b1f22'),a=i/7*Math.PI*2;w.rotation.set(.5,0,a);w.position.set(Math.cos(a)*32*q,Math.sin(a)*32*q,10*q);g.add(w)}
  for(const r of [44.2,38.8,33,27.2,21.2]){const t=k.mesh(new T.TorusGeometry(r*q,.85*q,10,72),NI);at(g,t,0,0,29)}for(let i=0;i<4;i++){const a=(i*2+1)*Math.PI/4;for(const d of [-2.3,2.3]){const w=k.cyl(.8*q,36*q,NI,{seg:12});const o=G();w.rotation.set(0,Math.PI/2,0);o.add(w);o.rotation.z=a;o.position.set((Math.cos(a)*21-Math.sin(a)*d)*q,(Math.sin(a)*21+Math.cos(a)*d)*q,30.2*q);g.add(o)}at(g,screw(3.2,NI,2),Math.cos(a)*58.8,Math.sin(a)*58.8,29)}
  at(R,g,123,66,0);k.part('fan',g,{zoom:11,at:[0,0,24*q]});for(const x of [82.2,163.4])at(R,screw(3.1,NI),x,13.4,0);at(R,bx(94,10,1,PLT),123,13.2,-.4)}
 // camera connector: tilted down in a recess
 {const g=G(),t=G(),th=23*Math.PI/180;at(R,g,200.4,25,0);for(const s of [-1,1])at(g,bx(1,66,21,PLT),s*23.6,32.8,-10.5);t.position.set(0,-24.6*q,-13.5*q);t.rotation.x=th;t.add(put(t,rb(46,51,1.6,1,PLT),0,0,-1.6));g.add(t);const fl=bx(47,27,1.2,PLT);fl.rotation.x=-Math.atan(20/19);at(g,fl,0,56,-10);
  for(const x of [-15,15])for(const y of [-19.6,20])put(t,screw(3.1,NI),x,y,0);put(t,cy(19.2,2.6,k.mat('#b4b9b8',{metalness:.6,roughness:.4})),0,-1,0);put(t,cy(18.4,2.4,k.mat('#a6acab',{metalness:.6,roughness:.4})),0,-1,2.6);for(const x of [-10.3,10.3])for(const y of [-11,9])put(t,screw(3,NI),x,y,5);
  const b=RP.cam(9,27);put(t,b,0,-1,5);const q0=ring(9.3,8.9,1.6,'#a3332b');put(t,q0,0,-1,8);k.part('cam',g,{at:[0,-30*q,18*q],zoom:10});
  for(const [x,y] of [[180,17.6],[190.2,21.4],[210.2,21.4],[180,98],[190.2,93.6],[210.2,93.6],[274,15.6],[274,98]])at(R,screw(3.1,NI),x,y,.6)}
 const fr=(x0,x1,y0,y1,z)=>{for(const [a,b,c,d] of [[x0,x1,y0,y0+.4],[x0,x1,y1-.4,y1],[x0,x0+.4,y0,y1],[x1-.4,x1,y0,y1]])rect(R,a,b,c,d,.1,'#3b4144',z)},tag=(s,x,y,w=0,h=2)=>{const z=1.3;at(R,rb(w||s.length*1.25+2.4,h+1,.12,.4,DK,.001),x,y,z);at(R,tx(s,h),x,y,z+.14)},lines=(s,x0,x1,y,w)=>{tag(s,(x0+x1)/2,y,w);for(const [a,b] of [[x0,(x0+x1-w)/2],[(x0+x1+w)/2,x1]])at(R,bx(b-a,.6,.1,DK),(a+b)/2,y,1.35)};
 at(R,rb(111,92,.6,1.6,PLT,.004),228.4,57.4,0).visible=false;fr(172.6,283.6,11.5,103.6,.02);tag('CAMERA',200.4,21.4,15);
 // option area and audio outputs
 {const p=[[225.2,12.2],[269.2,12.2],[269.2,19.6],[281.4,19.6],[281.4,53.4],[267.4,53.4],[267.4,59.4],[238.2,59.4],[238.2,53.4],[225.2,53.4]].map(([x,y])=>[x,-y]),g=G();at(g,RP.pl(p,1.2,k.mat('#7a8081',{metalness:.35,roughness:.55})),0,0);for(const [x,y] of [[231.6,16],[263.6,16],[242.6,55.4],[262.8,55.4]])at(g,screw(3.1,NI),x,y,1.2);at(R,g,0,0,0);k.part('optarea',g,{at:[253*q,-34*q,0],zoom:9})}
 {const p=[[225.2,54.4],[236.6,54.4],[236.6,60.4],[268.2,60.4],[268.2,54.4],[281.4,54.4],[281.4,94],[268.4,94],[268.4,101.8],[225.2,101.8]].map(([x,y])=>[x,-y]),g=G();at(g,RP.pl(p,1.2,PLT),0,0);for(const [x,y] of [[231.6,58.4],[274,58.4],[231.6,97.8],[251.8,97.8]])at(g,screw(3.1,NI),x,y,1.2);
  for(const [x,n] of [[239.2,1],[266.3,2]]){at(g,rb(25.2,30.2,2,.8,k.mat('#aeb3b3',{metalness:.5,roughness:.4})),x,78.2,1.2);at(g,RP.xlr3m(9.3),x,78.2,3.2);at(g,screw(2.2,NI,.8),x-9,66.6,3.2);at(g,screw(2.2,NI,.8),x+9,89.8,3.2)}at(R,g,0,0,0);k.part('aud',g,{at:[253*q,-78*q,0],zoom:9});
  for(const [s,x] of [['AUDIO\nOUT-1',240.2],['AUDIO\nOUT-2',262.2]]){at(R,rb(10,6,.12,.4,DK,.001),x,97,1.3);at(R,tx(s,1.9),x,97,1.45)}}
 // slot panels
 const X=i=>297.5+16.13*i,slot=(x0,y0,y1,sy,name,ny,nw)=>{at(R,rb(451-x0,y1-y0,1.2,1.6,k.mat('#5b6163',{metalness:.45,roughness:.5}),.006),(x0+451)/2,(y0+y1)/2,0);for(const x of [287.5,443.2])at(R,screw(3.1,NI),x,x<300&&x0<200?109.2:sy,1.2);tag(name,443.6-(nw-12)/2,ny,nw)},row=(id,y,ix,xs)=>{const g=G(),L=xs||ix.map(X);L.forEach(x=>at(g,bnc(),x,y));at(R,g,0,0,1.2);k.part(id,g,{at:[L.reduce((a,b)=>a+b,0)/L.length*q,-y*q,10*q],zoom:4+L.length})},num=(l,y)=>l.forEach((s,i)=>s&&tag(s,X(i)+6.4,y,2.8)),ss=(l,y)=>l.forEach(i=>at(R,screw(2.6,NI,.9),X(i)+8.1,y,1.2));
 slot(283.6,12.2,33,21.1,'VP_OUT',30.4,12);slot(283.6,34.7,57,44.2,'VP_OUT',54.6,12);slot(283.6,58.7,78.8,67.4,'RET_MON',76,15);slot(283.6,80.2,103.4,90.6,'MPU',100.9,15);slot(176.2,104.9,125,113.9,'SYS_IF',122.6,15);at(R,screw(3.1,NI),180,113.6,1.2);
 row('sdi34',22.8,[0,1,2,3,4,5,6,7]);lines('SDI-OUTPUT-3',292,351.4,14.4,22.6);lines('SDI-OUTPUT-4',357,416,14.4,22.6);num(['1','2','3','4','1','2','3','4'],28);ss([0,1,3,4,6],18.6);
 row('sdi12',45.7,[0,1,2,3,4,5,6,7]);lines('SDI-OUTPUT-1',292,351.4,37.2,22.6);lines('SDI-OUTPUT-2',357,416,37.2,22.6);num(['1','2','3','4','1','2','3','4'],51);ss([0,1,3,4,6],41.6);{const g=rj(17.4,14.2);at(R,g,429,43.6,1.2);k.part('gbe',g,{zoom:6});tag('GbE TRK',429.3,53.2,12.6)}
 row('ret',68.8,[0,1,2,3]);row('qtv',68.8,[4,5]);row('hdtrk',68.8,[6]);row('mon',68.8,[7,8]);lines('HD RETURN IN',292,351.4,61.2,22.6);lines('HD QTV IN',355.6,384.8,61.2,20);tag('HD TRK OUT',394.4,61.2,16.4);lines('MON OUTPUT',404,433,61.2,20);num(['1','2','3','4','1','2','','1','2'],74.1);ss([0,1,3,4,6,7],64.8);
 row('ref',92,[0,1]);at(R,bx(5,.6,.1,DK),X(0)+8.1,92,1.3);lines('REFERENCE',291.4,319,83.4,17.6);ss([0],87.9);{const g=rj(17.4,14.4);at(R,g,378.9,89.6,1.2);k.part('lan',g,{zoom:6});tag('LAN',365.3,83.4,7.6);for(const [x,y] of [[365,88.9],[363.4,91.9],[366.9,91.9]])at(R,k.frame(2.3*q,1.6*q,.1*q,.3*q,.1*q,DK),x,y,1.25);at(R,bx(5.6,.3,.1,DK),365.1,90.4,1.25)}
 for(const [id,x,t] of [['ocp',402.5,'OCP'],['csu',427.6,'CSU']]){const g=din(7.5,RP.PIN8,{h:4.6,p:.75});at(R,g,x,92,1.2);k.part(id,g,{zoom:5});tag(t,x-8.8,83.4,7.6);at(R,screw(2.1,NI,.8),x+6.9,85.1,1.2);at(R,screw(2.1,NI,.8),x-6.9,98.8,1.2)}
 row('aes',115,0,[197]);row('sync',115,0,[213.2]);tag('AES OUT',197.2,122.7,13.6);tag('SYNC OUT',213.4,122.7,13.6);at(R,screw(2.6,NI,.9),205.1,111.2,1.2);
 for(const [id,n,x,w,j,t,tw,lx] of [['trk',9,242,18.4,12.6,'DATA TRK-1',17.6,241.5],['com',25,318.4,42,23.5,'COMMUNICATION',22.6,318.2],['if',15,371.3,27.6,16.8,'I/F',10,371.5],['rem',15,417.3,27.6,16.8,'REMOTE',12.6,417]]){const g=ds(w,11.3,n,j);at(R,g,x,113.5,1.2);k.part(id,g,{zoom:n==25?8:6});tag(t,lx,122.7,tw)}
 {const g=G();at(g,rb(16,16,1.4,1.4,NI),0,0);at(g,din(5.8,RP.PIN5,{p:.7}),0,0,1.4);for(const x of [-5.8,5.8])for(const y of [-5.8,5.8])at(g,screw(2.1,NI,.8),x,y,1.4);at(R,g,269.5,115,1.2);k.part('tout',g,{zoom:5});tag('TALLY OUT',286.5,122.7,15.4)}
 // no drawing or photo shows the underside
 for(const [t,z] of [['UNDERSIDE',12],['NOT DOCUMENTED',-12]]){const o=tx(t,14);o.rotation.x=Math.PI/2;add(k.put(k.scene,o,0,-(H/2+.4)*q,z*q))}
 return t=>{const D=CCU_BODY.cover;D.position.set(0,-t*150*q,t*95*q);D.rotation.x=-t*.9}
};
