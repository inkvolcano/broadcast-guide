/* MRMC AFC 100S (s), AFC 100 (n) and AFC 180S (e) pan and tilt heads. Sizes in mm, scaled by 1/17. y 0 = underside of the mounting disc, x and z 0 = pan axis.
   Front (lens direction) is -x, so the connector panel is at the rear (+x) and the camera platform on the right-hand side (-z).
   Sizes from the manual, PDF p. 44 and 45: 310 wide, 157 deep, 262 high (236 without slip rings), underslung 350, platform 140 x 100 with slots at 25, 55 and 85 mm, disc 105 and 74.
   The rest was measured in the photos on p. 1, 9, 28, 32, 34, 44 and 45. Connector places: the three panel photos, scaled on the 26 mm wide connector plates. */
window.AFC_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,slip=id!='n',mt=(c,r=.6,x)=>k.mat(c,{roughness:r,metalness:.18,...x}),A=mt('#1b1d1f'),B=mt('#25282a',.55),R=mt('#0a0b0c',.7),S=mt('#8f9597',.4),SI=mt('#c3c9cb',.3),G=mt('#b98f45',.35,{metalness:.5});
 const all=k.group(null,0,-7.7,0),flip=k.group(all,0,0,0),root=k.group(flip,0,0,0);root.scale.setScalar(1/17);const U=all.userData;
 const area=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y))),ccw=q=>area(q)>0?q:q.slice().reverse();
 const shape=(q,hs=[])=>{const s=new T.Shape(ccw(q).map(([x,y])=>new T.Vector2(x,y)));for(const h of hs)s.holes.push(new T.Path(ccw(h).slice().reverse().map(([x,y])=>new T.Vector2(x,y))));return s};
 const XY=(p,q,z,d,m,b=1,hs)=>{const o=k.ext(shape(q,hs),d,m,b);p.add(o);o.position.z=z;return o};
 const ZY=(p,q,x,d,m,b=1,hs)=>{const g=k.group(p,x,0,0);g.rotation.y=-PI/2;g.add(k.ext(shape(q,hs),d,m,b));return g};
 const bx=(p,x0,x1,y0,y1,z0,z1,m)=>{const o=k.box(x1-x0,y1-y0,z1-z0,m);p.add(o);o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return o};
 const cr=(x,y,r,a0,a1,n=9)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*i/(n-1);return [x+Math.cos(a)*r,y+Math.sin(a)*r]});
 const circ=(x,y,r,n=32)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*PI*2)*r,y+Math.sin(i/n*PI*2)*r]);
 const bolt=(f,x,y,r=2.6,m=S)=>{k.put(f,k.cyl(r,1.2,m),x,y,0);k.put(f,k.cyl(r*.5,.3,R,{seg:6}),x,y,1.2)};
 const lift=slip?0:-26,AX=233+lift;
 /* ---------- mounting disc and base: stay still ---------- */
 {const g=k.group(root,0,0,0),t=k.face(g,'top',0,0,0);const n=slip?7:8,hs=[];for(let i=0;i<n;i++){const a=i/n*PI*2+.3;hs.push(circ(Math.cos(a)*47,Math.sin(a)*47,2.4,12))}const d=k.ext(shape(circ(0,0,52.5,64),hs),6,A,.8);t.add(d);k.put(t,k.cyl(37,slip?1:16,B),0,0,6);
  const f=k.face(g,'bottom',0,0,0);k.put(f,k.ring(37.2,36,.6,R),0,0,0);k.put(f,k.ring(6.4,4.7,1,SI),0,0,0);k.put(f,k.cyl(4.7,.4,R),0,0,0);for(let i=0;i<5;i++)bolt(f,Math.cos(i*PI*.4+PI/2)*20,Math.sin(i*PI*.4+PI/2)*20,4,SI);k.part('disc',g,{n:[-1,.5,0],at:[-50,6,0],zoom:9});
  const w=k.face(g,'top',0,slip?46:20,0);w.add(k.cyl(34,8,SI))}
 const D=(f,x,y,t,o={})=>{const g=k.group(f,x,y,0);if(o.r)g.rotation.z=o.r;g.add(k.rbox(26,31,1.6,1.6,R,.4));for(const s of [1,-1])k.put(g,k.cyl(2,.6,o.sc||B),s*9.4,s*12.4*(o.fl?-1:1),1.6);const c=k.group(g,0,o.dy??-1,1.6);if(t=='bnc'){k.put(g,k.cyl(11,1,B),0,-1,1.6);c.scale.setScalar(19);c.add(k.bnc())}else if(t=='rj'){k.put(g,k.cyl(11,1.4,B),0,o.dy??-1,1.6);k.put(g,k.cyl(9.6,.3,R),0,o.dy??-1,3);c.scale.setScalar(19);k.put(c,k.rj45(),0,0,.1);if(o.dn!==undefined)k.put(g,k.rbox(9,5,2.4,2,SI,.4),0,o.dn?-14:12.6,1.6)}else{c.scale.setScalar(23);c.add(k.xlr(+t.slice(1),{male:t[0]=='m',m:'#23272a'}));if(t[0]=='f')k.put(g,k.rbox(9,5,2.4,2,SI,.4),0,13,1.6)}return g};
 if(slip){const g=k.group(root,0,0,0),q=[...cr(0,0,43,-PI/2,PI/2,25)].map(([a,b])=>[-a,b]);const t=k.face(g,'top',0,6,0);
  /* round towards the front, square at the rear, where its connectors are */
  const p=[...Array.from({length:25},(_,i)=>{const a=PI/2+i/24*PI;return [Math.cos(a)*50,Math.sin(a)*50]}),[14,-55],[62,-55],[62,55],[14,55]];t.add(k.ext(shape(p),40,A,1.4));
  const f=k.face(g,'rear',62.2,26,0);f.add(k.rbox(108,38,2,1.4,B,.5));for(const a of [1,-1])for(const b of [1,-1])bolt(f,a*51.4,b*16.4,2);
  const h=k.group(f,0,-1.6,2),X=[-38.5,-12.8,12.8,38.5];for(const [i,x,ty,l] of [['bpow',X[0],'m3',id=='e'?'POWER 48V':'POWER 24V'],['bvid',X[1],'bnc','VIDEO'],['bnet',X[2],'rj','NETWORK'],['bsync',X[3],'bnc','SYNC']]){const c=D(h,x,0,ty,{sc:SI,fl:1,dn:ty=='rj'?0:undefined});c.scale.set(.96,.96,1);k.part(i,c,{at:[0,0,5],zoom:5});k.put(h,k.text(l,{h:2.7}),x,16.6,.5)}
  k.part('slip',g,{n:[0,0,1],at:[10,26,55],zoom:9})}
 else{const t=k.face(root,'top',0,6,0);k.put(t,k.cyl(50,14,A),0,0,0)}
 /* ---------- turning body ---------- */
 const pan=k.group(root,0,lift,0);U.pan=pan;
 {const g=k.group(pan,0,0,0);
  const prof=[[-59,54],[84,54],[84,70],[87,76],...cr(87-36,257-36,36,0,PI/2,14),[-52,257],...cr(-52,250,7,PI/2,PI,5)];ZY(g,prof,66,132,A,2);ZY(g,[[-61,52],[84,52],[84,60],[-61,60]],68,136,B,1);
  /* front: raised half with the cover plate */
  const f=k.face(g,'front',-66,0,0);const fz=(z)=>z;const c=k.group(f,47,153,1);c.add(k.rbox(80,152,9,5,B,1));k.put(c,k.rbox(75,147,.6,4,A,.2),0,0,9);for(const [x,y] of [[-36,72],[36,72],[-36,0],[36,0],[-36,-72],[36,-72],[24,34],[-24,-20]])bolt(c,x,y,1.8,S);k.part('cover',c,{at:[0,0,9],zoom:11});
  for(const x of [-34,0,34]){const t=k.face(g,'top',x,257,0);for(const z of [40,-45])bolt(t,0,z,2.2,S)}
  k.part('body',g,{n:[0,0,1],at:[0,140,87],zoom:13});
  /* bearing between the body and the platform */
  const d=k.face(g,'right',0,233,-59);d.add(k.cyl(33,9,SI));k.put(d,k.cyl(29,16,B),0,0,0);for(const [a,b] of [[33.4,8]])k.put(d,k.ring(a,a-1,.8,B),0,0,b-4);bx(g,-15,15,184,206,-71,-59,B);
  /* name labels on the side under the platform */
  const l=k.face(g,'right',0,72,-59.4);k.put(l,k.rbox(26,8,.4,1,mt('#cfd3d2'),.1),2,6,0);k.put(l,k.rbox(38,6,.4,1,mt('#cfd3d2'),.1),2,-4,0);
  /* ---- connector panel ---- */
  const r=k.face(g,'rear',66,0,0),P=k.group(r,-3,132.5,0);P.add(k.rbox(118,141,9,2,B,.8));const F=k.group(P,-59,70.5,9);
  const wh=id=='e'?SI:R;for(const [x,y] of [[5,4],[58,4],[113,4],[5,70],[113,70],[5,137],[58,137],[113,137]])bolt(F,x,-y,2.4,wh);
  const tx=(x,y,t,h=2.7)=>k.put(F,k.text(t,{h}),x,-y,.4);
  const led=(i,x,y,t)=>{const m=k.mat('#16323a',{emissive:'#2f7bff',emissiveIntensity:0,roughness:.3}),a=k.group(F,x,-y,0);a.add(k.cyl(5,3,R,{seg:6}));k.put(a,k.cyl(2.7,3.8,m),0,0,0);U[i]=m;k.part(i,a,{at:[0,0,4],zoom:5});tx(x-1.6,y+7.4,t,2.5)};led('lpow',13.2,11,'POWER');led('ldat',13.2,25.8,'DATA');
  const jk=(i,x,y,t)=>{const a=k.group(F,x,-y,0);a.add(k.cyl(4.9,1.6,SI,{seg:6}));k.put(a,k.ring(4.2,2.9,3.4,SI),0,0,1.6);k.put(a,k.cyl(2.9,1.8,R),0,0,1.6);k.put(a,k.cyl(.8,4,SI),0,0,1.6);k.part(i,a,{at:[0,0,5],zoom:5});tx(x,y+(t.includes('\n')?8.6:7.4),t,2.4)};jk('j12',28.4,11,'12V OUT');jk('j12r',28.4,25.8,'12V OUT\nRESETABLE');
  const rd=(i,x,y,n,t,ro,lx=0,ly=0)=>{const a=k.group(F,x,-y,0);a.add(k.cyl(ro,1.6,SI));k.put(a,k.ring(ro*.86,ro*.66,3,SI),0,0,1.6);const c=k.group(a,0,0,1.6);c.scale.setScalar(ro*.7/.42);c.add(k.round(.42,n));k.part(i,a,{at:[0,0,4],zoom:5});if(t)tx(x+lx,y+ly,t)};
  for(const [i,y,t] of [['focus',12.4,'FOCUS'],['zoom',31.6,'ZOOM'],['iris',50.6,'IRIS']])rd(i,48.2,y,7,t,7.2,12,6.6);
  const ly=id=='n'?-2.4:0;rd('lens',20.6,85.6+ly,10,'LENS',6.8,0,10);rd('svc',20.6,105+ly*1.2,10,'SERVICE',6.8,0,10);rd('trig',20.6,124.6+ly*1.4,4,'TRIGGER',4.8,0,7.6);
  const dp=(i,x,y,t,l,la,o)=>{const a=D(F,x,-y,t,o);k.part(i,a,{at:[0,0,5],zoom:5});tx(x,y+la,l)};
  if(id=='n'){dp('x12',20.6,51,'f4','12V OUT',18);dp('net',48.6,80.6,'rj','NETWORK',-17.4,{dn:1});dp('p24',49,113,'m3','24V IN',18);dp('net2',77,113,'rj','NETWORK',18,{dn:1})}
  else{dp('vid',20.6,52.4,'bnc','VIDEO',18,{sc:wh});dp('sync',48,82.6,'bnc','SYNC',-17.6,{sc:wh});if(id=='s'){dp('x12',48.2,115,'f4','12V OUT',18);dp('net',76.6,115,'rj','NETWORK',18,{dn:1})}else{dp('net',48.6,114.6,'rj','NETWORK',18,{dn:1});dp('net2',77.2,114.6,'rj','NETWORK',18,{dn:1});const a=k.group(F,102,-111,0);a.add(k.cyl(5.4,2,R,{top:4.6}));tx(102,121,'ANALOGUE\nLENS',2.5);for(const [x,y] of [[82,15.6],[100,15.6],[82,70],[54,64]])bolt(F,x,-y,2.2,SI)}}
  if(id!='e')rd('step',76.4,id=='n'?80.6:83.4,6,'STEPPER AXIS',8.2,0,id=='n'?12:13.6)}
 /* ---------- tilting platform ---------- */
 const tl=k.group(pan,0,233,0);U.tilt=tl;
 {const g=k.group(tl,0,0,0),up=[[50,-117],[50,-50],[46,-20],[44,4],[37,20],[37,27],...cr(33,25,4,0,PI/2,5),[-26,22],[-29,19],[-47,-14],[-50,-24],[-50,-117]];XY(g,up,-83,9,A,1,[circ(0,0,14.6,40)]);const f=k.face(g,'right',0,0,-83.1);k.put(f,k.ring(17.6,14.6,1.4,G),0,0,0);for(let i=0;i<8;i++){const a=i/8*PI*2;bolt(f,Math.cos(a)*23,Math.sin(a)*23,1.8,R)}for(const [x,y] of [[26,-32],[-28,-28]])bolt(f,x,y,1.8,R);k.part('arm',g,{n:[0,0,-1],at:[10,-60,-83],zoom:11});
  const p=k.group(tl,0,0,0),h=k.group(p,0,-108,0);h.rotation.x=PI/2;const sl=[];for(const d of [25,55,85]){const z=-223+d,e=[];sl.push([...cr(27,z,3,-PI/2,PI/2,7),...cr(-27,z,3,PI/2,PI*1.5,7)]);}
  h.add(k.ext(shape([[-50,-223],[50,-223],[50,-76],[-50,-76]],sl),9,A,.8));for(const d of [25,55,85]){const t=k.face(p,'top',29,-108,-223+d+(d==55?8:8));k.put(t,k.cyl(3.4,.3,R),0,0,0)}
  for(const s of [1,-1]){const e=k.face(p,s>0?'rear':'front',s*50.1,-112.5,0);for(const z of [-205,-190,-172,-160,-143,-128,-108])k.put(e,k.cyl(2,.2,R),-s*z,0,0)}k.part('plate',p,{n:[0,1,0],at:[-10,-107.6,-186],zoom:10});
  /* bracket for the matte bars, under the front edge */
  const m=k.group(p,0,0,0);bx(m,-56,-50,-134,-117,-216,-160,B);bx(m,-50,-40,-121,-117,-216,-160,B);{const e=k.face(m,'front',-56.1,-126,0);for(const z of [-206,-170]){k.put(e,k.ring(3.6,2.6,.6,S),z,0,0);k.put(e,k.cyl(2.6,.3,R),z,0,0)}}k.part('matte',m,{n:[-1,0,0],at:[-56,-126,-188],zoom:8});
  const b=k.face(p,'bottom',0,-117,-168);k.put(b,k.cyl(6,5,SI,{seg:24}),0,0,0);k.part('bolt',b,{at:[0,0,5],zoom:8})}
 k.screens.push(s=>{const x=(s&&s.x)||{},d=PI/180;pan.rotation.y=(x.pan||0)*d;const u=!!x.un;flip.rotation.x=u?PI:0;flip.position.y=u?(slip?350:324)/17-2.2:0;tl.rotation.z=(-(x.tilt||0)+(u?180:0))*d;U.lpow.emissiveIntensity=x.pw?1.8:0;U.ldat.emissiveIntensity=x.net?1.8:0});k.screens.at(-1)({});
};
