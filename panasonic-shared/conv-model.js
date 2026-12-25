/* 3D model of the Panasonic convertible cameras AW-HE870, AW-E750, AW-E655, AW-E650 and AW-E350. Scale: 1 unit = 30 mm, built in millimetres.
   All positions are measured from the size drawings in the manuals (HE870 pages 14 and 97 of the PDF; E family pages 13 and 74 to 77).
   x runs from the front (0) to the rear (L), y is up with the lens centre at 0, +z is the side with the print. */
window.CONV_BUILD=(k,id)=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,rb,rect,G,tx,screw,skin,fan,bnc,lz,rc,holed,plate}=t;
 const HE=id=='he870',C={he870:{L:171,B:-34,T:43,hump:1,m:'23'},e750:{L:170,B:-34,T:43,hump:1,m:'23'},e655:{L:160,B:-34,T:62,hump:1,m:'12'},e650:{L:155,B:-34,T:43,m:'12'},e350:{L:145,B:-38.5,T:38.5,m:'c'}}[id],{L,B,T:TP}=C,PI=Math.PI;
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-L/60,0,0);k.scene.add(M);
 /* HE870 is charcoal; the E family is beige with a dark front plate, and the E350 is beige all over (colours from the maker's brochures) */
 const BODY=HE?rough('#25272d','body',{roughness:.5,metalness:.3}):rough('#7f7869','bodyb',{roughness:.5,metalness:.15}),PL=HE?rough('#1f2126','plate',{roughness:.55,metalness:.2}):rough('#7d7668','plateb',{roughness:.6,metalness:.05}),FP=HE||id=='e350'?PL:rough('#26282c','platef',{roughness:.6,metalness:.15}),SCR=HE?BLK:mt('#7d7a72',{metalness:.6,roughness:.4}),GLS=HE?'#17393a':'#123f5c',INK=HE?'#e8eaea':'#3b3a37',MET=mt(HE?'#96948b':'#7c8388',{metalness:.45,roughness:.5});
 const lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
 /* cross-section, half of it from top to bottom */
 const arc=(cx,cy,r,a0,a1,n=8)=>lin(a0,a1,n).map(a=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r]);
 const mid=(a,b,h,n=10)=>lin(0,1,n).map(s=>[a[0]+(b[0]-a[0])*s-h*4*s*(1-s),a[1]+(b[1]-a[1])*s]);
 const d=B+34,half=id=='e655'?[...arc(30.6,58.2,3.8,PI/2,.15),[35.2,57.6],...mid([35.4,56.6],[41.8,21.6],-1.1),[40.7,21],...mid([40.6,20.4],[40.6,-12],2.1),[41.8,-12.8],[39.4,-29],[38.6,-29.8],...arc(34.9,-30.2,3.8,-.1,-PI/2)]
  :[...arc(34.9,39.2+d,3.8,PI/2,.1),[39.4,38.1+d],...mid([39.6,37.4+d],[41.7,21.8+d],-.5),[40.7,21+d],...mid([40.6,20.4+d],[40.6,-11.9+d],2.2),[41.7,-12.8+d],...mid([41.6,-13.4+d],[39.6,-28.6+d],-.5),[38.6,-29.6+d],...arc(34.9,-30.2+d,3.8,-.1,-PI/2)];
 const prof=(s=0)=>{const c=(B+TP)/2,f=(x,y)=>[x-s*Math.sign(x)*Math.min(1,Math.abs(x)/20),y-s*Math.sign(y-c)];return [...half.map(p=>f(...p)),...[...half].reverse().map(([x,y])=>f(-x,y))]};
 /* tube of the body between the front and rear plates */
 const slab=(x0,x1,m,b=.7,open=0)=>{const rows=[[x0,b+.001],[x0+b*.3,b*.3],[x0+b,0],[x1-b,0],[x1-b*.3,b*.3],[x1,b+.001]].map(([x,s])=>prof(s).map(([z,y])=>[x,y,z])),g=new T.Group;g.add(skin(rows,m,{ring:true,lim:.86}));for(const[x,r]of[[x0,rows[0]],[x1,rows[5]]])if(x!=x0||!open)g.add(fan([...r,r[0]],[x,(B+TP)/2,0],m,x==x1));return g};
 /* the lens opening goes through the front plate */const bore={'23':19.5,'c':13}[C.m]||0;M.add(slab(0,5.8,FP,.7,bore));M.add(slab(5.9,L-3.1,BODY,.35));M.add(slab(L-3,L,PL,.5));
 const F=k.face(M,'front',0,0,0),R=k.face(M,'rear',L,0,0),S=k.face(M,'left',L/2,0,41),U=k.face(M,'top',L/2,TP,0),D=k.face(M,'bottom',L/2,B,0),at=(f,o,x,y,z=0)=>k.put(f,o,x,y,z),lab=(f,s,x,y,h=2.4,z=.06,o={})=>at(f,tx(s,h,{color:INK,weight:500,...o}),x,y,z);
 /* these faces have x to the right as you look; on the top and underside the front of the camera is on the left */
 const cs=(id=='e655'?[[31.6,58.6],[35.2,-30.4]]:[[34.9,39.2+d],[34.9,-30.4+d]]);for(const f of[F,R])for(const[x,y]of cs)for(const s of[-1,1])at(f,G([k.ring(2.8,2.55,.12,'#0b0c0d')],[screw(2.5,SCR,.7)]),s*x,y,.05);

 /* ---- lens side ---- */
 const circle=(r,n=64)=>lin(0,2*PI,n).slice(1).map(a=>[Math.cos(a)*r,Math.sin(a)*r]);
 if(bore)at(F,holed(prof(.7),[circle(bore)],.3,FP),0,0,-.3);
 if(C.m!='c'){
  const lm=new T.Group;at(F,lm,0,0,0);lm.add(lz([[30.4,0],[30.4,1.6],[29.4,1.6],[29.4,2]],FP));
  /* black locking ring; its inner edge has the openings for the three lugs of the lens */
  const big=C.m=='23',ed=[];const seg=(a0,a1,r,n)=>lin(a0*PI/180,a1*PI/180,n).forEach(a=>ed.push([Math.cos(a)*r,Math.sin(a)*r]));
  if(big){const fl=HE?1:-1,r=[[59,121,25.8],[124,178,27.9],[182,236,26],[239,301,27.9],[304,358,26],[362,416,27.9]];for(const[a,b,q]of(HE?r:[[62,118,27.9],[121,182,26],[186,242,27.9],[245,295,26],[298,354,27.9],[358,419,26]]))seg(a,b,q,14)}
  else for(const[a,b,q]of[[60,120,27.4],[123,178,26],[181,262,27.9],[265,275,26],[278,359,27.9],[362,417,26]])seg(a,b,q,14);
  const o=circle(32.4,96),s=k.shape(o);s.holes.push(new T.Path(ed.map(p=>new T.Vector2(...p))));lm.add(k.put(new T.Group,k.ext(s,9,mt('#131416',{roughness:.32,metalness:.35}),.45),0,0,2.6));
  /* silver bayonet plate */
  const sr=big?21.6:20.1,BP=mt('#d3d5d3',{metalness:.75,roughness:.28});const sp=k.shape(circle(28.6,72));sp.holes.push(new T.Path(circle(sr,64).map(p=>new T.Vector2(...p))));lm.add(k.put(new T.Group,k.ext(sp,.8,BP,.1),0,0,big?6.6:7.4));
  const pin=rb(2.9,4.6,.5,1.4,DEEP,0);k.put(lm,pin,0,big?23.2:23.4,big?7.45:8.2);
  if(big){for(const a of[0,45,135,180,225,315]){const q=a*PI/180;k.put(lm,G([k.ring(3,2.6,.2,'#1a1b1d')],[screw(2.5,mt('#4a4d50',{metalness:.7,roughness:.35}),1)]),Math.cos(q)*24.6,Math.sin(q)*24.6,7.4)}
   lm.add(lz([[21.6,7.4],[21.2,8.6],[20.4,8.8],[19.9,8.2],[19.6,3],[18.2,2.6],[18,-4],[14.8,-5]],mt('#0b0c0e',{roughness:.45})));for(const z of[0,-1.5,-3])k.put(lm,k.ring(18,17.6,.25,'#1b1d20'),0,0,z);
   /* the prism window */
   const w=HE?circle(14.6):(()=>{const h=10.5;return circle(14.6,72).map(([x,y])=>[x,Math.max(-h,Math.min(h,y))])})();lm.add(k.put(new T.Group,k.ext(k.shape(w),.5,mt(GLS,{roughness:.04,metalness:.75}),0),0,0,-5.4))}
  else{lm.add(k.put(new T.Group,(()=>{const q=k.shape(circle(20.1,64));q.holes.push(new T.Path(circle(12.8,48).map(p=>new T.Vector2(...p))));return k.ext(q,.6,mt('#1a1b1e',{roughness:.5}),.1)})(),0,0,4.6));lm.add(lz([[20.1,8.2],[20.1,5]],BP));
   if(id=='e650')for(const[x,y]of[[-15.8,5.3],[15.9,5.3],[.3,-17.2]])k.put(lm,G([k.ring(2.3,1.3,.4,'#2b2d30')],[k.cyl(1.3,.2,DEEP)]),x,y,5.2);else k.put(lm,screw(1.4,SIL,.5),7.9*1.4,-7.4*1,5.3);
   for(const a of[45,135,225,315])for(const j of[-7,0,7]){const q=(a+j)*PI/180,b=k.box(1.2,2.2,.9,'#2a2c2f');b.rotation.z=q;k.put(lm,b,Math.cos(q)*13.6,Math.sin(q)*13.6,5.6)}
   lm.add(k.put(new T.Group,k.ring(12.8,11.9,4,'#0e0f11'),0,0,1));lm.add(k.put(new T.Group,k.cyl(12,.3,mt(GLS,{roughness:.04,metalness:.75})),0,0,.8))}
  if(HE)k.put(lm,screw(1.8,BLK,.4),-25.4*1.13,-14.5*1.13,11.7);else if(!big)k.put(lm,screw(1.6,BLK,.4),.4,-29.6,11.7);
  k.part('mount',lm,{at:[0,0,12],zoom:6});
  /* knob of the locking ring */
  const kn=new T.Group,a=(HE?-30:30)*PI/180;kn.position.set(Math.cos(a)*31.6,Math.sin(a)*31.6,7);kn.rotation.z=a-PI/2;const v=(o,y)=>{o.rotation.x=-PI/2;k.put(kn,o,0,y,0)};v(k.cyl(2.1,5.4,STEEL),0);v(k.cyl(3.6,10.4,STEEL,{top:3.5}),5);
  const kc=mt('#c9cccc',{metalness:.8,roughness:.3});for(let i=0;i<22;i++)for(const s of[-1,1]){const b=k.box(.5,10.6,.5,kc);const q=i/22*2*PI,g=new T.Group;g.rotation.y=q;b.rotation.z=s*.5;k.put(g,b,0,10,3.4);kn.add(g);b.scale.y=.92}
  lm.parent.add(kn);k.part('knob',kn,{at:[0,10,3],zoom:4.6,n:[.3,.35,1]})}
 else{/* AW-E350: threaded opening for a C mount lens, and a plain plate next to it */
  const lm=G([k.ring(16,14.7,1,NI)],[k.ring(14.7,12.6,.6,STEEL)],[k.cyl(12.6,.1,mt('#101113',{roughness:.6})),0,0,-5.8],[lz([[12.6,.6],[12.6,-5.4],[6,-5.6]],mt('#101113',{roughness:.5}))],[rect(11.5,6.8,.3,mt(GLS,{roughness:.05,metalness:.75})),0,0,-5.4]);for(let i=0;i<4;i++)k.put(lm,k.ring(12.75,12.2,.35,'#55595c'),0,0,-i*1.1);at(F,lm,0,0,.05);k.part('mount',lm,{at:[0,0,1],zoom:5.5});at(F,rb(18.4,36,.35,2,mt('#b9b9b4',{roughness:.35}),.1),26.5,.4,0);
  const fs=G([rb(18,7.4,.6,3.7,BODY,.1)],[rb(8,5.4,1.8,2.7,mt('#8b8475',{roughness:.45}),.4),-4,0,.4]);at(S,fs,-L/2+13.5,0,-1.9);k.part('focus',fs,{zoom:5});lab(S,'FOCUS',-L/2+29,6,2,-1.6);lab(S,'LOCK',-L/2+28,-6,2,-1.6);at(S,k.box(5,.25,.05,INK),-L/2+22,6,-1.6);at(S,k.box(5,.25,.05,INK),-L/2+22,-6,-1.6)}
 if(id=='e655'){const g=G([k.ring(4.1,1.9,1,mt('#3c3e41',{metalness:.5,roughness:.4}))],[k.cyl(1.9,.1,DEEP)]);at(F,g,-25.3,48.5);k.part('mic',g,{zoom:4.6});at(F,tx('MIC',2.6,{color:'#d8dada',weight:500}),-25.3,41.4,.06)}

 /* ---- print on the side ---- */
 const deg=f=>{f.rotation.x=0;return f};
 {const nm={he870:'AW-HE870',e750:'E750',e655:'E655',e650:'E650',e350:'E350'}[id];
  /* the upper and lower bands of the side lean in a little */
  const top=id=='e655'?[40,38.6]:[29+d,40.4],low=[-23+d,40.5],band=(x,[y,z],a)=>{const g=new T.Group;g.position.set(x,y,z+.12);g.rotation.x=a;M.add(g);return g};
  if(HE){band(70,[26.8,41.1],-.12).add(tx(nm,2.7,{color:INK,weight:500}));band(134,[-23.3,40.5],.13).add(tx('HD Convertible Camera',2.7,{color:INK,weight:500}))}
  else{if(id=='e650'||id=='e655')for(const[y,h]of[[-9.2,1.2],[-11,.5]])k.put(M,k.box(L-9.2,h,.12,'#2d2c2b'),L/2+1.4,y,40.62);band(L-32,[-24+d,40.6],.1).add(tx('Convertible Camera  AW-'+nm,2.6,{color:INK,weight:500}))}}

 /* ---- top ---- */
 const rl=(x0,x1,h,r,r2=r,n=6)=>[...arc(x1-r2,h-r2,r2,PI/2,0,n),...arc(x1-r2,-h+r2,r2,0,-PI/2,n),...arc(x0+r,-h+r,r,-PI/2,-PI,n),...arc(x0+r,h-r,r,PI,PI/2,n)];
 const loft=(ls,m,flat=1)=>{const g=new T.Group,rows=ls.map(([p,y])=>p.map(([x,z])=>[x,y,z]));g.add(skin(rows,m,{ring:true,lim:.85}));if(flat){const e=rows.at(-1),c=e.reduce((a,p)=>[a[0]+p[0]/e.length,p[1],a[2]+p[2]/e.length],[0,0,0]);g.add(fan([...e,e[0]],c,m))}return g};
 const hole=(r,rim=1)=>G([k.ring(r+rim*.6,r,.16,STEEL)],[k.ring(r,r-.4,.1,'#54585b')],[k.cyl(r-.4,.05,DEEP)]),flush=(r,o,m=SCR)=>G([k.ring(o,r+.4,.1,'#0c0d0e')],[k.cyl(r+.4,.05,DEEP)],[screw(r,m,.3)]);
 const X=x=>x-L/2;/* place on the top and underside faces */
 if(C.hump){const h=new T.Group;M.add(h);
  h.add(loft([[rl(10.6,110.4,24.6,1.2,3.4),TP-.3],[rl(10.6,110.4,24.6,1.2,3.4),TP+2],[rl(13,108.6,22.6,1.2,2.6),TP+12.4],[rl(13.3,108.3,22.3,1.2,2.4),TP+12.8]],BODY));
  h.add(loft([[rl(13.1,41,22.5,1.1),TP+12.5],[rl(14.1,39.5,21.6,1),TP+17.2],[rl(14.5,39.1,21.2,1),TP+17.5]],BODY));
  const H1=k.face(h,'top',L/2,TP+17.55,0),H2=k.face(h,'top',L/2,TP+12.85,0),th=G();
  /* slot for the anti-turn pin */
  k.put(h,rb(6.3,6,.3,.6,DEEP,0),0,0,0);h.children.at(-1).rotation.y=-PI/2;h.children.at(-1).position.set(13.45,TP+14.4,0);h.children.at(-1).rotation.order='YXZ';at(H1,rb(7.4,6.3,.08,2.9,DEEP,0),X(17.8),0);
  for(const z of[-10,0,10])k.put(th,hole(3.1),X(32),z,0);H1.add(th);k.part('topholes',th,{at:[X(32),0,1],zoom:5.5,n:[-.25,-.35,1]});for(const z of[-14.1,14.1])at(H1,flush(2.7,5.2),X(21.2),z);
  const fn=G([rect(40,40,.05,mt('#000',{transparent:true,opacity:0,depthWrite:false})),X(61),0]);for(const[r,A]of[[18.2,[[72,166],[194,288],[-46,46]]],[14.1,[[75,165],[195,285],[-45,45]]]])for(const[a,b]of A){const p=lin(a*PI/180,b*PI/180,18),w=1.3,sh=k.shape([...p.map(q=>[Math.cos(q)*(r+w),Math.sin(q)*(r+w)]),...arc(Math.cos(b*PI/180)*r,Math.sin(b*PI/180)*r,w,b*PI/180,b*PI/180+PI),...[...p].reverse().map(q=>[Math.cos(q)*(r-w),Math.sin(q)*(r-w)]),...arc(Math.cos(a*PI/180)*r,Math.sin(a*PI/180)*r,w,a*PI/180+PI,a*PI/180+2*PI)]);k.put(fn,k.ext(sh,.08,DEEP,0),X(60.8),0,0)}
  H2.add(fn);k.part('fan',fn,{at:[X(61),0,1],zoom:5.5,n:[0,-.3,1]});at(H2,flush(2.3,3.7),X(102.3),0)}
 else{const w=G();for(const[x,z]of(id=='e650'?[[45.5,9.6],[20,-9.6]]:[[46.5,9.6],[21,-9.6]]))k.put(w,G([k.ring(2.8,2.2,.1,'#3a3d40')],[k.ring(2.2,1.6,.12,STEEL)],[k.cyl(1.6,.05,DEEP)]),X(x),z,.02);U.add(w);k.part('wire',w,{at:[X(33),0,1],zoom:6,n:[-.2,-.35,1]})}
 at(U,flush(2,2.6),X(L-13),0);if(!HE)at(U,flush(1.5,2),X(HE?0:id=='e650'?64.5:id=='e350'?56:81),29);

 /* ---- underside: adapter, screw holes, air holes ---- */
 {const cz=HE?-3.8:0,hw=HE?19.5:20.9,ad=new T.Group;M.add(ad);const e=(x0,x1,xc,h)=>[...lin(-1,1,18).map(s=>[xc+(x1-xc)*(1-s*s),cz-s*h]),...arc(x0+1,cz-h+1,1,-PI/2,-PI,4),...arc(x0+1,cz+h-1,1,PI,PI/2,4)];
  ad.add(loft([[e(10.6,62.8,54.6,hw),B+.2],[e(10.6,62.8,54.6,hw),B-1],[e(HE?14:15,60.4,51.6,HE?18.6:17.2),B-9.6],[e(HE?14.4:15.4,60,51.2,HE?18.2:16.8),B-10]],BODY));
  const A=k.face(ad,'bottom',L/2,B-10.05,0),h=G();for(const[x,z]of[[32.3,10],[32.3,0],[32.3,-10],[50.4,0]])k.put(h,hole(3.1),X(x),z,0);A.add(h);k.part('holes',h,{at:[X(37),0,1],zoom:5.5,n:[-.2,.35,1]});
  for(const[x,z]of HE?[[43.4,8.5],[19.8,-16.6]]:[[46.4,12.4],[21,-12.4]])at(A,G([k.ring(5.4,4.9,.1,'#3c3f42')],[k.ring(4.4,3.9,.1,'#3c3f42')],[k.cyl(3.4,.05,DEEP)],[screw(2.7,HE?BLK:STEEL,.3)]),X(x),z);
  at(A,rb(7.4,6.3,.08,2.9,DEEP,0),X(18),0);const s2=rb(6.3,6,.3,.6,DEEP,0);s2.rotation.y=-PI/2;k.put(ad,s2,12.6,B-6.4,0);
  if(!HE)k.extra('adapter',ad);k.part('adapter',ad,{at:[36,B-10,0],zoom:7,n:[-.35,-1,.35]})}
 {const g=G(),put=(x,z)=>k.put(g,G([k.ring(1.45,1.2,.05,'#33363a')],[k.cyl(1.2,.04,DEEP,{seg:16})]),X(x),z,.01);
  if(HE){for(const z of[28,24,20])for(let i=0;i<16;i++)put(16.8+i*4,z);for(const z of[-25,-29])for(let i=0;i<16;i++)put(16.8+i*4,z);for(const x of[68.8,72.8,76.8])for(let i=0;i<8;i++)put(x,10-i*4);for(const z of[10,6,2,-2,-6,-14,-18])put(8.7,z);for(const x of[140,144,148]){for(const z of[10,6,2])put(x,z);for(const z of[-17,-21])put(x,z)}k.part('vents',(D.add(g),g),{at:[X(73),4,1],zoom:7,n:[-.1,.3,1]})}
  else if(C.hump){const x0=L-37;for(const x of[x0,x0+4,x0+8]){for(const z of[-3.4,-7.4,-11.4])put(x,z);for(const z of[-19,-23])put(x,z)}k.part('vents',(D.add(g),g),{at:[X(x0+4),12,1],zoom:6,n:[-.1,.3,1]})}
  at(D,flush(2,2.6),X(L-13),0);if(!HE)for(const[x,z]of[[29.5,25],[id=='e350'?101:110,25],[id=='e350'?61:id=='e650'?70:72,-20.5]])at(D,flush(1.2,1.7),X(x),z)}

 /* ---- rear ---- */
 const NK=mt('#a3a49e',{metalness:.6,roughness:.35});
 const con12=()=>{const g=G([k.ring(7.9,5.1,1.4,NK)],[k.ring(7.2,5.6,2.4,NK)],[k.ring(5.6,5.1,1.8,'#c9c6bd')],[k.cyl(5.1,1.2,'#17181a')]);const P=[];for(const[y,n]of[[2.9,3],[1,4],[-.9,3],[-2.8,2]])for(let i=0;i<n;i++)P.push([(i-(n-1)/2)*2.1,y]);for(const[x,y]of P)k.put(g,G([k.ring(.62,.4,.06,'#6d7174')],[k.cyl(.4,.05,DEEP)]),x,y,1.2);k.put(g,k.box(1.4,.8,1.6,NI),0,4.9,1);return g};
 const cn=G([rb(13.6,53.8,.5,1.4,MET,.1)]);{const mir=HE?1:-1;for(const s of[-1,1]){k.put(cn,G([k.cyl(2.7,2.4,SIL,{seg:6})],[k.ring(2,1.1,3,SIL)],[k.cyl(1.1,2.42,DEEP)]),0,s*23.2,.5);k.put(cn,G([k.box(7.6,2,2.4,SIL)],[k.box(3.6,1.2,3,'#8b8f90')]),0,s*20.2,1.5)}
  k.put(cn,k.frame(8.2,37.6,3,1.2,.8,SIL),0,0,.4);const sh=o=>[[-3.2+o,-15.5,2],[-3.2+o,15,2],[-1.2,17.2-o,1.5],[1.6,17.2-o,1.5],[3.2-o,16,1.5],[3.2-o,-16,1.5],[1.6,-17.2+o,1.5],[-1.2,-17.2+o,1.5]].map(([x,y,r])=>[x*mir,y,r]);const pts=mir<0?[sh(0).reverse(),sh(.7).reverse()]:[sh(0),sh(.7)];k.put(cn,holed(pts[0],[pts[1]],1.6,mt('#e6e0cc',{roughness:.5})),0,0,3);k.put(cn,k.ext(k.shape(rc(pts[1])),.2,DEEP,0),0,0,3);k.put(cn,k.box(2.8,31.6,3.4,'#ddd6c0'),0,0,3);for(const s of[-1,1])for(let i=0;i<25;i++)k.put(cn,k.box(.25,.7,3.5,GOLD),s*1.4,-15+i*1.25,3)}
 const btn=(m)=>G([k.ring(2.8,2.2,.7,BLK)],[k.cyl(2.1,2.3,m||mt('#26282b',{roughness:.5}),{top:1.8})]);
 const led=c=>G([k.ring(2.9,2.1,.3,BLK)],[k.mesh(new T.SphereGeometry(2,24,12,0,PI*2,0,PI/2).rotateX(PI/2),mt(c,{roughness:.25,emissive:c=='#2f9a48'?'#0e3a18':'#3a0c0c'}))]);
 const dc=G([k.frame(11.1,11.7,1.2,.6,1,BLK)],[rect(9.4,10,.2,DEEP)],[k.ring(3.1,2.7,.5,'#2a2c2e'),0,0,.1],[k.cyl(1.2,1,SIL),0,0,.1],[k.cyl(.6,.05,DEEP),0,0,1.1]);
 const clamp=G([k.frame(22,14.2,.7,1.2,.6,PL)],[rect(20.6,12.8,.1,HE?mt('#141518'):PL)],[rb(13.6,5,1,.4,BLK,.2),0,-3.4],[k.box(13.6,1.2,5.4,BLK),0,-.6,2.8],[(()=>{const c=k.mesh(new T.CylinderGeometry(3.3,3.3,13.6,32,1,true,0,PI*1.35),mt('#141518',{roughness:.4}));c.material=c.material.clone();c.material.side=T.DoubleSide;c.rotation.z=PI/2;c.rotation.x=.4;return c})(),0,2.6,5],[screw(2.3,mt('#4b4c4e',{metalness:.6,roughness:.4}),.8),0,-3.6,1]);
 const card=G([rb(20.6,53.2,.7,1.4,HE?MET:mt('#4a5054',{metalness:.5,roughness:.45}),.12)],[screw(2.2,STEEL,.7),6.8,23.4,.7]),pol=(a,b)=>{const g=G([k.ring(1.4,1.15,.05,INK),-3.7,0],[k.box(1.4,.25,.06,INK),-3.7,0],[k.ring(1.4,1.15,.05,INK),3.7,0],[k.box(1.4,.25,.06,INK),3.7,0],[k.cyl(.6,.05,INK)],[k.box(1.6,.22,.05,INK),1.6,0],[k.box(1,.22,.05,INK),-1.9,0]);{const r=k.mesh(new T.TorusGeometry(1.25,.13,6,24,PI*1.4),mt(INK));r.rotation.z=PI*.3;g.add(r)}k.put(g,k.box(.25,1.4,.06,INK),b*3.7,0);return g};
 const put=(i,o,x,y,o2={})=>{at(R,o,x,y+d,.05);k.part(i,o,{zoom:4.6,...o2})},L2=(s,x,y,h=2.5)=>lab(R,s,x,y+d,h);
 if(HE){put('remote',cn,-26.6,3.5,{zoom:5.5});L2('I/F REMOTE',-26.6,32.4);put('card',card,-7.4,10,{zoom:5.5});L2('OPTION CARD',-7.4,38.8);put('clamp',clamp,-7.4,-25.2,{n:[.3,.5,1]});
  put('video',bnc(0,9.2),13.4,29.4);put('gl',bnc(0,9.2),13.4,12.5);put('iris',con12(),13.4,-4.5);L2('VIDEO OUT',24.4,37.9);L2('G/L IN',20.6,20.9,2.2);L2('IRIS',18.9,4,2.3);
  put('menu',btn(mt('#c8402f',{roughness:.45})),27.4,25.4);put('enter',btn(),27.4,15.5);put('up',btn(),27.4,5.5);put('down',btn(),27.4,-4.5);L2('MENU',28.4,30.1,2.4);L2('ENTER/AWB',31.6,20.2,2.05);L2('UP/ABB',29.2,10.2,2.2);L2('DOWN/BAR',31.2,.3,2.2);
  put('led',led('#2f9a48'),27.6,-13.8);put('dc',dc,15.6,-21.4);L2('12V        IN',27.6,-21.4);at(R,G([k.box(3,.35,.05,INK),0,.55],[k.box(.8,.3,.05,INK),-1.1,-.45],[k.box(.8,.3,.05,INK),0,-.45],[k.box(.8,.3,.05,INK),1.1,-.45]),28.2,-21.4+d,.05);at(R,pol(0,1),15.5,-30,.05)}
 else{const e5=id=='e655';put('remote',cn,26.8,3.6,{zoom:5.5});L2('I/F  REMOTE',26.6,32.3,2.3);put('card',card,-12.3,9.8,{zoom:5.5});L2('OPTION  CARD',-13,38.8,2.3);put('clamp',clamp,-12,-25.2,{n:[.3,.5,1]});
  put('video',bnc(0,10),7,29.5);put('gl',bnc(0,10),7,12.6);put('iris',con12(),7,-4.6);L2('VIDEO  OUT',17.6,37.9,2.3);L2('G/LIN',14.2,20.9,2.3);L2('IRIS',12.5,3.9,2.3);
  put('menu',btn(mt('#c8402f',{roughness:.45})),-27.4,25.4);put('item',btn(),-27.4,15.3);put('yes',btn(),-27.4,5.3);put('no',btn(),-27.4,-4.7);L2('MENU',-27.4,29.8,2.2);L2('ITEM / AWC',-31,20,2);L2('YES / ABC',-30,10,2);L2('NO / BAR',-29,-.2,2);
  for(const[y,u]of[[25.4,1],[15.3,-1]])at(R,G([k.ext(k.shape([[-1.2,0],[1.2,0],[0,2.1*u]].slice()[u>0?'slice':'reverse']()),.05,INK,0)],[k.box(1,2.2,.05,INK),0,-1*u]),-32,y+d,.05);L2('+',-32,5.3,3.6);L2('–',-32,-4.7,3.4);
  put('led',led('#a02020'),2.8,-14);put('dc',dc,10,-22.6);L2('DC12V  IN',12.7,-14.4,2.3);at(R,pol(1,-1),10,-31.2+d,.05);
  if(e5){put('zoom',con12(),6.7,49.2);L2('ZOOM / FOCUS',6.7,59,2.1)}}
};
