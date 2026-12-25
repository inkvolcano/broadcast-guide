/* 3D model of the Panasonic AW-360C10. Scale: 1 unit = 30 mm, built in millimetres, y up from the base.
   Sizes from the drawing on page E-16 of the manual (diameter 96, height 180, lens centre at 157, FUNC at 119.6, power at 69.7 and so on). Shapes between them are measured from that drawing and from the maker's photos.
   +z is the side with the FUNC button, x to the right as you look at that side. CAM1 front left, CAM4 front right, CAM3 rear right, CAM2 rear left. */
window.C10_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,NI,STEEL,rb,rect,G,tx,screw,skin,rc}=t;
 const PI=Math.PI,M=new T.Group;M.scale.setScalar(1/30);M.position.y=-3;k.scene.add(M);
 const BODY=rough('#1c1d20','body',{roughness:.55,metalness:.15}),GRIP=rough('#202225','grip',{roughness:.6,metalness:.1}),RED=rough('#c4202a','red',{roughness:.55,metalness:.05}),INK='#e6e8e8';
 const lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),P=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];
 const turn=(p,m,a0=0,a1=PI*2,n=96,lim=.92)=>skin(p.map(([r,y])=>lin(a0,a1,n).map(a=>P(a,r,y))),m,{lim});
 /* a frame on the side of the body: x along the surface, y up, z outwards; tilt follows the taper */
 const TL=Math.atan(4.2/84),side=(a,r,y,tilt=0,p=M)=>{const g=new T.Group,q=new T.Group;g.rotation.y=a;q.position.set(0,y,r);q.rotation.x=tilt;g.add(q);p.add(g);return q};
 const Rl=y=>43.7+(y-55)*.05,Rg=y=>Rl(y)-3.7;/* radius of the raised panels, and of the grips between them */

 /* ================= camera ring ================= */
 {const top=G();M.add(top);
  top.add(turn([[0,180],[26.5,180],[26.6,179.7],[26.9,179.7],[27,180],[30.8,180],[32,178.6]],BODY));
  top.add(turn([[32,178.6],[32,172.6],[39.3,172.6],[40.5,171.9],[43.25,157.4]],BODY));top.add(turn([[43.25,157.4],[42.8,157.2],[42.8,156.8],[43.35,156.6]],DEEP));top.add(turn([[43.35,156.6],[42.5,145],[41.6,143.2],[40,142.6],[34,142.6]],BODY));
  top.add(turn([[38.2,142.7],[38.2,139]],DEEP));for(let i=0;i<32;i++){const o=k.box(1,3.4,1.6,BODY),q=side(i/32*PI*2,38.6,141);q.add(o)}
  /* four raised wedges on the shoulder, 36 degrees wide, above the lenses */
  for(let q=0;q<4;q++){const c=PI/4+q*PI/2,h=.315,rows=[-1,-.95,-.9,-.86,...lin(-.7,.7,14),.86,.9,.95,1].map(u=>{const a=c+u*h,s=Math.min(1,(1-Math.abs(u))/.14);return [[31.9,172.5],[31.9,172.6+s*5.9],[33,172.6+s*5.4],[39.4,172.6+s*.35],[39.6,172.5]].map(([r,y])=>P(a,r,y))});top.add(skin(rows,BODY,{lim:.9,flip:true}))}
  /* lamps in the notches between them */
  const lp=G();for(let q=0;q<4;q++){const s=side(q*PI/2,32.05,174.9,0,lp);s.add(rb(11,4,.5,.5,mt('#eef2f2',{roughness:.3,emissive:'#3c4244'}),.1))}top.add(lp);k.part('exlamp',lp,{at:[0,175,32],zoom:8,n:[.1,.7,1]});
  for(let q=0;q<4;q++)for(const e of[-.36,.36]){const s=side(q*PI/2+e,37,172.75,-PI/2,top);s.add(screw(1.5,BLK,.4))}
  /* microphone slits, numbered */
  for(let q=0;q<4;q++){const a=[0,-PI/2,PI,PI/2][q],g=G();const s=rb(1.3,5,.12,.65,mt('#000000',{roughness:1,metalness:0}),0);s.rotation.x=-PI/2;s.rotation.z=a;k.put(g,s,Math.sin(a)*11.6,180.06,Math.cos(a)*11.6);k.part('mc'+(q+1),(top.add(g),g),{at:[Math.sin(a)*11.6,180,Math.cos(a)*11.6],zoom:6,n:[0,1,.35]});const n=tx(String(q+1),2.4,{color:'#9aa0a3',weight:500});n.rotation.x=-PI/2;n.rotation.z=a;k.put(top,n,Math.sin(a)*21.5,180.06,Math.cos(a)*21.5)}
  /* lenses */
  for(const[n,a]of[[1,-PI/4],[4,PI/4],[3,PI*.75],[2,-PI*.75]]){const s=side(a,0,157,0,top),L=G();s.add(L);
   L.add(t.lz([[12.3,38],[12.3,42.6],[11.9,44],[11.2,44.8],[10.6,44.8]],BODY));L.add(t.lz([[10.6,44.8],[10.4,45.1],[9.9,45.1],[9.6,44.5],[9.1,44.3]],GLOSS));
   L.add(t.lz([[9.1,44.3],[7.6,44.1],[6.6,43.8],[5.4,43.6],[.2,43.5]],mt('#0d0e10',{roughness:.35})));
   for(const r of[8.2,6.3])L.add(k.put(new T.Group,k.ring(r+.09,r-.09,.05,'#33373a'),0,0,r>7?44.22:43.8));
   const cap=(r,ang,z,m)=>{const o=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,ang),m);o.geometry.rotateX(PI/2);o.position.z=z;L.add(o)};
   cap(12.6,.83,35.4,mt('#121a1e',{roughness:.02,metalness:.3,transparent:true,opacity:.2}));cap(5.6,1,40.6,mt('#27361f',{roughness:.08,metalness:.75,emissive:'#0a1006'}));cap(2.9,1,43.6,mt('#6a4a18',{roughness:.08,metalness:.7,emissive:'#140c03'}));
   k.part('lens'+n,L,{at:[0,0,46],zoom:7})}}

 /* ================= grip section ================= */
 {const core=turn([[36,141],[Rg(139)-1.6,140.6],[Rg(139),139]],GRIP);M.add(core);const pk=.47;M.add(turn([[Rg(139),139],[Rg(80),80]],GRIP));M.add(turn([[Rg(80),80],[Rg(54.5),54.5]],GRIP,pk-PI,PI-pk));M.add(turn([[Rg(54.5),54.5],[Rg(54)-.6,53],[36,52.4]],GRIP,pk-PI,PI-pk));
  /* pocket at the rear under the panel, for the round socket */
  {const w=Math.sin(pk)*Rg(67),z=-Math.cos(pk)*Rg(67);k.put(M,k.box(w*2,28,.6,BODY),0,67,-26.8);for(const e of[-1,1])k.put(M,k.box(.6,28,-z-26.4,BODY),e*w,67,(z-26.8)/2);for(const[y,R]of[[80.2,Rg(80)],[53.7,Rg(54)-.5]]){const o=k.ext(k.shape([...lin(-pk,pk,14).map(a=>[Math.sin(a)*R,Math.cos(a)*R]),[Math.sin(pk)*R,26.6],[-Math.sin(pk)*R,26.6]]),.6,BODY,0),q=new T.Group;q.rotation.x=-PI/2;q.position.y=y-.6;q.add(o);M.add(q)}}
  /* raised panels at the front, both sides and the rear; the rear one ends above the cable socket */
  const lobe=(a,y0,y1)=>{const sec=(y,d)=>{const R=Rl(y)-d,w=13.4-d*.6,e=17.6-d*.3,g=Rg(y)-.4,arc=lin(-w,w,12).map(x=>[x,Math.sqrt(R*R-x*x)]);return [[-e,Math.sqrt(g*g-e*e)],[-w-.8,Math.sqrt(R*R-w*w)-1.1],...arc,[w+.8,Math.sqrt(R*R-w*w)-1.1],[e,Math.sqrt(g*g-e*e)]].map(([x,z])=>[x,y,z])};
    const ys=[[y0,5],[y0+.3,1.6],[y0+1.6,.2],[y0+2.4,0],...lin(y0+4,y1-4,4).map(y=>[y,0]),[y1-2.4,0],[y1-1.2,.4],[y1-.2,1.8],[y1,5]],g=new T.Group;g.rotation.y=a;const o=skin(ys.map(([y,d])=>sec(y,d)),BODY,{lim:.9});g.add(o);
    /* red strips on the slanted edges */
    for(const s of[-1,1]){const q=(y,u)=>{const R=Rl(y),g2=Rg(y)-.4,A=[14.2,Math.sqrt(R*R-13.4**2)-1.1],B=[17.6,Math.sqrt(g2*g2-17.6**2)],n=[A[1]-B[1],B[0]-A[0]],l=Math.hypot(...n);return [s*(A[0]+(B[0]-A[0])*u+n[0]/l*.22),y,A[1]+(B[1]-A[1])*u+n[1]/l*.22]};const rows=lin(y0+2.6,y1-2.2,6).map(y=>[q(y,.1),q(y,.94)]);g.add(skin(rows,RED,{lim:.9,flip:s<0}))}
    M.add(g);return g};
  lobe(0,53.6,140.4);lobe(PI/2,53.6,140.4);lobe(-PI/2,53.6,140.4);lobe(PI,79.6,140.4);
  /* ribs on the four grips; at the rear they are short, above a smooth plate */
  const rib=(a,y0,y1)=>{const ym=(y0+y1)/2,s=side(a,Rg(ym)+.1,ym,TL);s.add(k.put(new T.Group,rb(1.25,y1-y0,1.1,.5,GRIP,.3),0,0,-.4))};
  for(const s of[-1,1]){for(let i=0;i<9;i++)rib(s*(.47+i*.079),57,136.5);for(let i=0;i<9;i++)rib(PI-s*(.47+i*.079),127.5,136.5);
   const rows=lin(56.5,125.5,4).map(y=>lin(.45,1.12,14).map(a=>P(PI-s*a,Rg(y)+.75,y)));M.add(skin(rows,BODY,{lim:.9,flip:s>0}));
   for(const y of[56.5,125.5])M.add(skin([Rg(y)-.3,Rg(y)+.75].map(r=>lin(.45,1.12,14).map(a=>P(PI-s*a,r,y))),BODY))}
  /* covers of the card slots beside FUNC, with a finger grip */
  for(const s of[-1,1]){const g=G(),A=lin(.43,.86,12),Y=lin(90.5,133.5,4),e=1.55;M.add(g);const pt=(a,y,d)=>P(s*a,Rg(y)+d,y);
   g.add(skin(Y.map(y=>A.map(a=>pt(a,y,e))),BODY,{lim:.9,flip:s<0}));for(const y of[90.5,133.5])g.add(skin([-.2,e].map(d=>A.map(a=>pt(a,y,d))),BODY));for(const a of[.43,.86])g.add(skin([-.2,e].map(d=>Y.map(y=>pt(a,y,d))),BODY));
   for(const[a,y0,y1]of[[.52,123,132],[.52,92,103],...[.6,.68,.76,.83].map(a=>[a,92,132])]){const ym=(y0+y1)/2,q=side(s*a,Rg(ym)+e,ym,TL,g);q.add(k.put(new T.Group,rb(1.1,y1-y0,.8,.45,BODY,.25),0,0,-.25))}
   {const q=side(s*.51,Rg(113)+e,113,TL,g);q.add(rb(4.6,16,2.4,1.6,BODY,.7));k.put(q,rb(1.2,5.4,.4,.4,DEEP,.05),-s*2.2,0,1.9)}
   k.part(s<0?'card12':'card34',g,{at:pt(.64,112,2),zoom:7,n:P(s*.6,1,.1)})}
  /* front panel: buttons and print */
  const F=(y,p)=>side(0,Rl(y)+.03,y,TL,p||M);
  {const g=G([k.ring(9,7.6,.5,GLOSS),0,0,-.2],[k.ring(7.6,6,1.4,mt('#cfd9dc',{roughness:.3,emissive:'#30373a'})),0,0,-.2],[k.cyl(6,1.5,mt('#22252a',{roughness:.45}),{top:5.7})],[tx('FUNC',2.1,{color:'#a9b1b6',weight:500}),0,0,1.56]);F(119.6).add(g);k.part('func',g,{zoom:6})}
  {const g=G([k.ring(6.5,5.5,.5,GLOSS),0,0,-.2],[k.ring(5.5,4.2,1.2,mt('#cfd9dc',{roughness:.3,emissive:'#30373a'})),0,0,-.2],[k.cyl(4.2,1.3,mt('#22252a',{roughness:.45}),{top:4})],[k.ring(1.3,1,.06,'#a9b1b6'),0,-.2,1.3],[k.box(.8,1,.1,'#22252a'),0,1,1.34],[k.box(.3,1.4,.12,'#a9b1b6'),0,.9,1.36]);F(69.7).add(g);k.part('power',g,{zoom:6})}
  F(134).add(G([k.ring(2.4,1.7,.3,BLK)],[k.cyl(1.7,.1,DEEP)]));
  for(const[x,y,s]of[[-10,127.6,'-2'],[10,127.6,'3-'],[-10,102.6,'-1'],[10,102.6,'4-']]){const q=F(y);k.put(q,tx(s,2.6,{color:INK,weight:500}),x,0,-1.05+.03);q.children.at(-1).rotation.y=Math.asin(x/46)}
  F(102.6).add(tx('microSD',2.3,{color:INK,weight:600}));
  /* rear panel: air slots */
  {const g=G();for(let i=0;i<5;i++){const y=126-i*5.75,q=side(PI,Rl(y)+.05,y,TL,g);q.add(k.box(18,4,.5,DEEP));k.put(q,k.frame(19,4.9,.5,.5,.3,BODY),0,0,-.1)}M.add(g);k.part('inlet',g,{at:[0,114.5,-47],zoom:7,n:[-.1,.1,-1]})}
  /* pocket with the round socket under the rear panel */
  {const g=new T.Group;g.position.set(0,79.6,-34.7);g.rotation.x=PI/2;M.add(g);const c=G([k.cyl(6.6,1,NI)],[k.ring(6.1,4.9,5,NI)],[k.cyl(4.9,2.2,'#17181a')]);for(let i=0;i<6;i++)k.put(c,k.ring(6.35,5.9,.28,NI),0,0,1.4+i*.6);for(const[r,n]of[[0,1],[1.7,7],[3.4,12]])for(let i=0;i<n;i++)k.put(c,k.cyl(.36,.12,'#c9b98a',{seg:10}),Math.cos(i/n*2*PI)*r,Math.sin(i/n*2*PI)*r,2.2);g.add(c);k.part('head',c,{at:[0,0,4],zoom:6.5,n:[.25,-1,.45]})}
 }

 /* ================= lower section ================= */
 const Rb=y=>34.3+(y/54)*2.8,C=.66;/* C: half angle of a cable cover */
 {for(const c of[0,PI]){const y=[0,.7,...lin(3,46,6),51,54];M.add(turn([[33.2,0],[34.1,.8],[Rb(3),3],[Rb(46),46],[Rb(54),54]],BODY,c-(PI/2-C),c+(PI/2-C),48));
   /* side walls of the openings */
   for(const s of[-1,1]){const a=c+s*(PI/2-C);const w=skin([6,54].map(q=>[P(a,Rb(q),q),[Math.sign(P(a,1,0)[0])*21,q,P(a,Rb(q),q)[2]*.93]]),BODY);M.add(w)}}
  for(const s of[-1,1]){/* flat wall behind the cover, with two ledges and the thread of the cover screw */
   const q=new T.Group;q.position.set(s*21,0,0);q.rotation.y=s*PI/2;M.add(q);k.put(q,k.box(40,49,.6,BODY),0,30,0);for(const y of[39,17])for(const e of[-1,1])k.put(q,rb(15,1.2,1.2,.4,BODY,.3),e*11.5,y,.2);k.put(q,G([k.ring(3.6,1.9,2.4,BODY)],[k.cyl(1.9,.1,DEEP)]),0,28,.3);
   /* ceiling with the two Type D sockets */
   const ce=k.shape([...lin(-C,C,16).map(a=>[Math.sin(a)*37,Math.cos(a)*37-21]),[20.5,0],[-20.5,0]]),cg=new T.Group;cg.rotation.x=PI/2;cg.position.set(0,53.2,0);k.put(cg,k.ext(ce,1,BODY,0),0,0,-1);q.add(cg);
   const nn=s<0?[2,1]:[4,3];/* left socket as seen from that side */
   nn.forEach((n,i)=>{const u=G([k.frame(7.2,3.4,.9,.4,.8,NI)],[rb(6.4,2.6,.2,.5,DEEP,0)],[k.box(4.4,.7,.7,'#2c2f31'),0,0,.35]);const h=new T.Group;h.rotation.x=PI/2;h.position.set(i?7:-7,53.1,8);h.add(u);q.add(h);k.part('out'+n,u,{at:[0,0,1],zoom:7,n:[0,1,.42]})});
   /* base rim with the cable notches */
   const cu=[[-C,-.38],[-.17,.17],[.38,C]],a0=s*PI/2;for(const[u,v]of cu){M.add(turn([[33.2,0],[34.1,.8],[Rb(6),6],[24,6]],BODY,a0+u,a0+v,10));for(const e of[u,v])M.add(skin([[P(a0+e,24,0),P(a0+e,33.2,0),P(a0+e,34.1,.8)],[P(a0+e,24,6),P(a0+e,33.2,6),P(a0+e,34.5,6)]],BODY))}
   /* the cover: follows the body, with a hollow for the knob */
   const cv=G(),N=64,Q=44,rows=lin(6.2,53,Q).map(y=>lin(-C+.008,C-.008,N).map(a=>{const r=Rb(y)+.05,z=Math.sin(a)*r,dx=Math.max(0,Math.abs(z)-13),dy=Math.max(0,Math.abs(y-19.8)-6.2),d=Math.hypot(dx,dy)-4.3,u=Math.max(0,Math.min(1,-d/3.4)),e=7*u*u*(3-2*u);return P(a0+a,r-e,y)}));cv.add(skin(rows,BODY,{lim:.6}));
   const inn=[6.2,53].map(y=>lin(-C+.008,C-.008,20).map(a=>P(a0+a,Rb(y)-2,y)));cv.add(skin(inn,BODY,{lim:.9,flip:true}));for(const y of[6.2,53])cv.add(skin([Rb(y)-2,Rb(y)+.05].map(r=>lin(-C+.008,C-.008,20).map(a=>P(a0+a,r,y))),BODY));
   const kn=side(a0,27.6,19.8,0,cv);kn.add(k.cyl(5.5,7,BLK,{top:5.3}));for(let i=0;i<40;i++){const a=i/40*2*PI,o=k.box(.45,.35,6,BLK);o.rotation.z=a;k.put(kn,o,-Math.sin(a)*5.5,Math.cos(a)*5.5,3.2)}
   M.add(cv);k.extra('covers',cv);k.part(s<0?'cov12':'cov34',cv,{at:P(a0,37,28),zoom:8,n:P(a0,1,.05)});
   for(const[n,e]of s<0?[[1,1],[2,-1]]:[[4,1],[3,-1]]){const a=e>0?s*(PI/2-C-.13):s*(PI/2+C+.13),l=side(a,Rb(46)+.12,46,.05);l.add(tx(`CAM ${n}\nOUT`,2.1,{color:INK,weight:500}))}}
  /* front and rear of the lower section */
  const q=side(0,Rb(27)+.1,27,.05);q.add(tx('AW-360C10',2.6,{color:INK,weight:500}));side(0,Rb(47)+.05,47,.05).add(G([k.ring(2,1.4,.3,BLK)],[screw(1.4,BLK,.2)]));side(0,Rb(3)+.05,3,0).add(rb(6,6,.3,.6,DEEP,0));
  {const g=G();for(let i=0;i<7;i++){const y=52.4-i*5.4,w=19.4-i*.35,b=side(PI,Rb(y)+.05,y-.4,.05,g);b.add(k.box(w,4,.5,DEEP));k.put(b,k.frame(w+1,4.8,.5,.5,.3,BODY),0,0,-.1)}M.add(g);k.part('outlet',g,{at:[0,34,-36],zoom:7,n:[.1,.05,-1]})}
  /* underside: +y on this face is towards the front */
  const B=new T.Group;B.rotation.x=PI/2;M.add(B);k.put(B,k.ext(k.shape(lin(0,2*PI,72).slice(1).map(a=>{const c=Math.abs(Math.cos(a));return [Math.max(-24,Math.min(24,Math.cos(a)*33.2)),-Math.sin(a)*33.2]})),1,BODY,0),0,0,-1);
  const pl=rb(13,44,.5,5,mt('#2b2d30',{roughness:.4,metalness:.5}),.1);k.put(B,pl,0,0,0);const hole=(r,y,ring=1)=>k.put(new T.Group,G([k.ring(r+ring,r,.35,STEEL)],[k.ring(r,r-.35,.2,'#5a5e61')],[k.cyl(r-.35,.1,DEEP)]),0,y,.5);
  const h1=hole(3.2,14),h2=hole(4.8,-14),h3=hole(2.5,0,.6);
  B.add(h1,h2,h3);k.part('t14',h1,{at:[0,0,1],zoom:5.5,n:[0,-.2,1]});k.part('t38',h2,{at:[0,0,1],zoom:5.5,n:[0,-.2,1]});
  const w=k.put(new T.Group,G([rb(8,9.5,.5,2.5,DEEP,0),0,-1.2],[k.ring(3,2,.5,STEEL),0,0,.2],[k.cyl(1.8,.2,DEEP),0,0,.3]),0,26.5,0);B.add(w);k.part('wire',w,{at:[0,0,1],zoom:5.5,n:[0,-.2,1]})}
};
