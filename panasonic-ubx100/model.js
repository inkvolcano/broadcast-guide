/* Panasonic AK-UBX100, 3D model.
   Built in millimetres inside one group that is scaled by 1/22. Measured on the six straight views in the operating instructions (p. 15-20), scaled to 118 x 140 mm; colours and small print from the maker's product photos.
   x to the right as you look at the front, y up from the underside, z towards the lens; z 0 is the face around the lens mount and the rear is at -165.3. */
window.UBX_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,GOLD,WH,solid,skin,rc,rb,rect,holed,G,screw,bnc,lz}=t,PI=Math.PI;
 const M=new T.Group;M.scale.setScalar(1/22);M.position.set(0,-70/22,78/22);k.scene.add(M);
 const dull=(c,o)=>mt(c,{roughness:.62,metalness:.05,envMapIntensity:.3,...o}),grain=(c,n,o)=>{const m=rough(c,n,{roughness:.6,metalness:.05,envMapIntensity:.35,...o});m.bumpScale=.0012;return m};
 const BEZ=grain('#1b1c1e','bezel'),SHELL=grain('#2c292f','shell',{metalness:0,roughness:1,envMapIntensity:.2}),DARK=dull('#0a0b0c'),BLK=dull('#121315',{roughness:.85}),RIM=dull('#26282b'),STEEL=mt('#8d9092',{metalness:.55,roughness:.42,envMapIntensity:.6}),BAY=mt('#5d6164',{metalness:.5,roughness:.42,envMapIntensity:.6}),SLAT=dull('#1d1c1f',{roughness:1,envMapIntensity:.1}),GREY=dull('#c3c6c8',{roughness:.45}),LENSW=dull('#dfe2e3',{roughness:.35}),SENS=mt('#17101f',{roughness:.12,metalness:.2,envMapIntensity:.5}),SCR=dull('#202225',{roughness:.5});
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z),face=(x,y,z,ry,rx=0)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.order='YXZ';g.rotation.set(rx,ry,0);M.add(g);return g};
 const F=face(0,0,0,0),B=face(0,0,-165.3,PI),RS=face(-59,0,0,-PI/2),LS=face(59,0,0,PI/2),TOP=face(0,140,0,0,-PI/2),BOT=face(0,0,0,0,PI/2);
 const part=(id,o,q={})=>k.part(id,o,{n:[0,0,1],...q}),tx=(s,h,o)=>t.tx(s,h/.74,{color:'#e4e6e7',...o});
 const cap=(r,R,cross=true)=>{const g=G([k.ring(R,r+.25,.25,RIM)],[k.cyl(r+.3,.06,DEEP)],[k.cyl(r,.5,SCR,{top:r*.86}),0,0,.05]);if(cross)for(const a of [0,PI/2]){const b=k.box(r*.9,r*.24,.05,DEEP);b.rotation.z=a;add(g,b,0,0,.56)}else add(g,k.cyl(r*.42,.05,DEEP,{seg:6}),0,0,.54);return g};

 /* ---- outline: eight sides with rounded corners; i = how far it is drawn in ---- */
 const oct=rc([[-44.4,140,7],[44.4,140,7],[59,118.8,5],[59,22,5],[44.3,0,8],[-44.3,0,8],[-59,22,5],[-59,118.8,5]],8),ins=(i,q=oct)=>q.map(([x,y])=>[x*(59-i)/59,70+(y-70)*(70-i)/70]);
 const slab=(rows,m)=>M.add(skin(rows.map(([z,i,q])=>ins(i,q).map(([x,y])=>[x,y,z])),m,{ring:true,lim:.86}));
 /* shell: a core that leaves room behind the side vents, and the two flat sides as plates with a real opening */
 {const core=rc([[-44.4,140,7],[44.4,140,7],[58.8,119.1],[52,118.8],[52,22],[58.8,21.7],[44.3,0,8],[-44.3,0,8],[-58.8,21.7],[-52,22],[-52,118.8],[-58.8,119.1]],8);const c=k.ext(k.shape(core),148.3,SHELL,0);add(M,c,0,0,-157);
  for(const [S,s] of [[RS,1],[LS,-1]]){const a=s>0?[-157,-8.7]:[8.7,157],v=s>0?[-46.2,-16.1]:[16.1,46.2];
   add(S,holed([[a[0],21.4],[a[1],21.4],[a[1],119.4],[a[0],119.4]],[[[v[0],28.7,2.5],[v[1],28.7,2.5],[v[1],110.3,2.5],[v[0],110.3,2.5]]],7,SHELL),0,0,-7);
   const g=G([rect(31,83,.2,DEEP),0,0,-7]);for(let i=0;i<13;i++)add(g,k.mesh(new T.ExtrudeGeometry(k.shape([[-15.1,-6],[15.1,-6],[15.1,-.4],[12.4,1.1],[-12.4,1.1],[-15.1,-.4]]),{depth:2.2,bevelEnabled:false}).rotateX(PI/2),SLAT),0,37.4-i*6);
   part('vent',add(S,g,(v[0]+v[1])/2,69.5),{zoom:7,az:.4})}}
 /* seams, front frame and rear frame */
 slab([[-8.7,.35],[-8.5,0],[-3,.35],[-1.3,1],[-.5,2.6]],BEZ);
 slab([[-157,.35],[-157.2,0],[-162.6,.35],[-164.6,1.1],[-165.3,3]],BEZ);
 add(M,k.ext(k.shape(ins(2.6)),.02,BEZ,0),0,0,-.52);
 {const s=k.shape(ins(3));s.holes.push(new T.Path(rc([[-29.4,54.2,2.3],[29.2,54.2,2.3],[29.2,112.1,2.3],[-29.4,112.1,2.3]]).map(p=>new T.Vector2(...p))));add(M,k.mesh(new T.ExtrudeGeometry(s,{depth:7,bevelEnabled:false}),BEZ),0,0,-165.32)}
 /* upper front: stands 7 mm forward, runs back in a curve and makes room for the round plate */
 {const cy=55.3,R=54.2,up=oct.filter(p=>p[1]>104.4),L=[[-58.4,104.4],...up.filter(p=>p[0]<0).sort((a,b)=>a[1]-b[1]),...up.filter(p=>p[0]>=0).sort((a,b)=>b[1]-a[1]),[58.4,104.4]];
  const q=i=>L.map(([x,y])=>[x*(59-i)/59,y<104.5?y:70+(y-70)*(70-i)/70]),row=(z,i)=>q(i).map(([x,y])=>[x,y,z]);
  M.add(skin([row(-1.3,1),row(4.6,1.3),row(6.2,1.9),row(6.7,3)],BEZ,{lim:.86}));
  const circ=x=>Math.abs(x)<R?cy+Math.sqrt(R*R-x*x):0,pr=[[92.5,-.5],[95,.4],[97.5,1.4],[100,2.8],[102.3,4.6],[104.3,6.7]],f=y=>t.lerp(y,pr);
  const a=q(3).slice(1,-1),n=16,arc=Array.from({length:n*2+1},(_,i)=>{const x=21-21*i/n;return [x,Math.max(circ(x),104.4)]});
  add(M,k.ext(k.shape([[-56,104.4],...a,[56,104.4],...arc]),.02,BEZ,0),0,0,6.68);
  const xs=[-56,-48,...Array.from({length:43},(_,i)=>-42+i*2),48,56],rows=xs.map(x=>{const c=circ(x),s=Math.max(c,92.5),e=Math.max(104.4,c);return [[x,s,-.5],...Array.from({length:9},(_,i)=>{const y=s+(e-s)*i/8;return [x,y,f(y)]})]});
  M.add(skin(rows,BEZ,{lim:.8}));
  for(const s of [-1,1])M.add(solid(pr.slice(1).flatMap(([y,z],i)=>{const [y0,z0]=pr[i],X=57.4*s,x=56*s;return [X,y0,-.5,X,y,z*.9,X,y,-.5, X,y0,-.5,X,y0,z0*.9,X,y,z*.9, x,y0,z0,x,y,z,X,y,z*.9, x,y0,z0,X,y,z*.9,X,y0,z0*.9]}),BEZ,.8))}

 /* ---- front ---- */
 const C=[-.3,55.4];
 add(F,k.ring(49.7,48.5,.5,BEZ),C[0],C[1],-.45);add(F,k.cyl(48.4,.55,BEZ,{seg:120}),C[0],C[1],-.5);
 for(const [x,y,z] of [[-34.3,133.4,6.7],[33.5,133.4,6.7],[-34.3,8.7,-.5],[33.5,8.7,-.5]])add(F,cap(2.9,3.9),x,y,z);
 for(const [x,y] of [[-27.3,82.4],[26.6,82.4],[-27.3,28.4],[26.6,28.4]])add(F,cap(2.9,3.9,false),x,y,.05);
 part('tally',add(F,G([rb(26.8,26.3,9.2,1,GREY,.4),-.4,126.9],[k.ring(1,.9,.1,GREY),0,130,8.6],[rb(21,20.5,.2,.6,LENSW,0),-.4,126.85,9.2],[k.frame(22.2,21.7,.25,.6,.7,dull('#9a9da0')),-.4,126.85,9.2])),{at:[-.4,127,9]});
 const hirose=(R,r,n,pins)=>{const g=G([k.cyl(R,.9,STEEL,{top:R-.35})],[k.ring(r,r-1.1,n,STEEL),0,0,.8],[k.cyl(r-1.1,.5,DARK),0,0,.8],[k.cyl(r-2,n-2.2,BLK),0,0,.9]);for(const a of [90,40,0,-140,-100,-35]){const b=rect(1.3,.7,n-1.4,STEEL);b.rotation.z=(a-90)*PI/180;add(g,b,Math.cos(a*PI/180)*(r-1.3),Math.sin(a*PI/180)*(r-1.3),.9)}for(const [x,y] of pins)add(g,k.cyl(.42,.7,GOLD,{seg:14}),x,y,n-1.5);return g};
 const circle=(n,r,a0=0)=>Array.from({length:n},(_,i)=>[Math.cos(a0+i*2*PI/n)*r,Math.sin(a0+i*2*PI/n)*r]);
 part('lens',add(F,hirose(7,5.8,4.2,[...circle(9,2.9,PI/2),...circle(3,1.1,PI/2)]),-32.9,118.5,6.7));add(F,tx('LENS',2),-45.3,118.6,6.75);
 for(const [x,y] of [[-25.8,126.6],[-39.8,110.5]])add(F,G([k.cyl(2.3,1.6,SCR,{top:1.9})],[k.box(1.9,.5,.05,DEEP),0,0,1.62],[k.box(.5,1.9,.05,DEEP),0,0,1.62]),x,y,6.7);
 {const g=G([rb(13.4,12.9,1.8,.6,BLK,.2)]);for(const s of [-1,1])add(g,rb(5.7,12.9,7.9,.6,BLK,.3),s*3.85,0,1.6);add(g,rect(2,12.9,4.6,DARK),0,0,1.6);add(g,k.cyl(2.7,7,SCR,{top:2.5}),0,0,1.7);add(g,k.cyl(1.7,.05,DEEP),0,0,8.72);for(let i=0;i<4;i++)for(const s of [-1,1])add(g,k.box(.35,12.6,.06,RIM),s*(2.4+i*1.15),0,9.52);part('clamp',add(F,g,-50.7,83.6,-.4),{az:-.35})}
 /* lens mount: the turning ring with its lever, the bayonet with slots, and the plate with the sensor window */
 {const teeth=[];for(let i=0;i<16;i++){const m=PI/2+i*PI/8;for(const [d,r] of [[-.105,31.1],[-.085,32.3],[-.055,31.85],[-.028,32.3],[0,31.85],[.028,32.3],[.055,31.85],[.085,32.3],[.105,31.1]])teeth.push([m+d,r])}
  const outer=[];teeth.forEach(([a,r],i)=>{outer.push([Math.cos(a)*r,Math.sin(a)*r]);const b=(i+1<teeth.length?teeth[i+1][0]:teeth[0][0]+2*PI);if(b-a>.1)for(let j=1;j<5;j++){const c=a+(b-a)*j/5;outer.push([Math.cos(c)*31.1,Math.sin(c)*31.1])}});
  const s=k.shape(outer);s.holes.push(new T.Path().absarc(0,0,27.4,0,PI*2));const ring=G([k.mesh(new T.ExtrudeGeometry(s,{depth:12,bevelEnabled:false,curveSegments:80}),BLK),0,0,.2],[k.ring(31,27.4,.3,RIM),0,0,12.1],[k.ring(33.4,32.5,.15,DEEP),0,0,.05],[k.ring(2.3,1,.2,RIM),-25.1,-14.2,12.3],[k.cyl(1,.1,STEEL),-25.1,-14.2,12.3]);
  /* lever: scalloped on both long sides */
  const A=[31.9,-6],N=[44.4,-22],Q=[39.4,-28.1],D=[22.8,-23.4],sc=(p,q,b,n)=>Array.from({length:n*4+1},(_,i)=>{const u=i/(n*4),dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),h=b*Math.sin(PI*u)+.28*Math.cos(u*n*2*PI);return [p[0]+dx*u-dy/l*h,p[1]+dy*u+dx/l*h]});
  const lev=[...sc(A,[41.6,-17.8],-2,8),[43.6,-19.4],N,[43.3,-25.2],[41.6,-27.6],Q,[37.3,-26.6],...sc([36.4,-24.8],D,-1.6,8),[26,-14]];
  const lv=G([k.ext(k.shape(lev),8.6,BLK,.3),0,0,2.8],[k.ext(k.shape(lev.map(([x,y])=>[34+(x-34)*.8,-18+(y+18)*.8])),.1,RIM,0),0,0,11.75]);
  part('lever',add(F,G([ring],[lv]),C[0],C[1]),{at:[38,-20,11],zoom:6});
  const b=G([k.ring(27.3,20.4,1,BAY),0,0,9.4],[k.ring(27.3,26.4,9.5,BLK)],[k.ring(20.9,20.3,1.1,STEEL),0,0,9.4]);
  const slot=(a0,a1,r0=22.6,r1=26.2)=>{const p=[];for(let i=0;i<=14;i++){const a=(a0+(a1-a0)*i/14)*PI/180;p.push([Math.cos(a)*r1,Math.sin(a)*r1])}for(let i=14;i>=0;i--){const a=(a0+(a1-a0)*i/14)*PI/180;p.push([Math.cos(a)*r0,Math.sin(a)*r0])}add(b,k.ext(k.shape(p),.12,DEEP,0),0,0,10.32)};
  for(const [a,c] of [[6,44],[52,67],[-43,-4],[-86,-53]]){slot(a,c);slot(180-c,180-a)}
  add(b,rb(13.2,6.2,2,.4,BLK,.2),0,22.3,8.9);for(const x of [-3.8,3.8])add(b,G([k.ring(1.6,1.3,.12,RIM)],[k.cyl(1.3,.06,DEEP)]),x,23.3,10.95);add(b,rb(2.6,4,.2,1.1,DEEP,0),0,22.4,10.9);add(b,k.cyl(.9,.2,DEEP),0,19.6,10.9);
  part('mount',add(F,b,C[0],C[1]),{zoom:5.4});
  const w=G([k.cyl(20.4,4,BLK)]);for(const [x,y] of [[-15.1,8.7],[15.1,8.7],[0,-17.5]])add(w,cap(1.5,1.9),x,y,4);
  const e=[];for(let i=0;i<=20;i++){const a=(-60.5+121*i/20)*PI/180;e.push([Math.cos(a)*13.8,Math.sin(a)*13.8])}const full=[...e,...e.map(([x,y])=>[-x,-y])].map(([x,y])=>[x,Math.max(-12,Math.min(12,y))]);
  add(w,k.ext(k.shape(full),.12,SENS,0),0,0,4);add(F,w,C[0],C[1]);}

 /* ---- rear ---- */
 for(const [x,y] of [[-33.9,132.6],[34,132.6],[-33.9,7.8],[34,7.8]])add(B,cap(2.9,3.9),x,y,.02);
 part('btally',add(B,G([rb(5.8,11,.5,1.2,RIM,.1)],[rb(4.7,9.9,.5,.8,LENSW,.15),0,0,.35]),-44.5,116.5));
 {const g=G([k.cyl(6.4,.06,DARK)],[k.ring(6.5,5.9,.3,RIM)],[lz([[5.9,.25],[4.3,.08]],BLK)],[k.cyl(4.1,.5,DARK)],[k.cyl(2.9,1.9,SCR,{top:2.7})],[k.ring(1.7,1.3,.15,RIM),0,0,1.9],[k.cyl(1,.3,DARK),0,0,1.75]);part('menu',add(B,g,-44.5,97.9),{press:.6})}
 add(B,tx('MENU',2),-44.5,106.4,.05);add(B,rect(2,6.2,.08,DARK),-44.5,89);
 {const g=G([rb(13,11.3,.08,1.2,DARK,0)],[k.frame(13,11.3,.3,.4,1.2,RIM)]),w=new T.Group,c=k.cyl(4.7,5,BLK,{seg:48});c.rotation.y=PI/2;add(w,c,-2.5);for(let i=0;i<30;i++){const a=i*PI/15,b=k.box(5,.42,.35,SCR);b.rotation.x=-a;add(w,b,0,Math.sin(a)*4.72,Math.cos(a)*4.72)}add(g,w,-.4,.1,-1.9);part('jog',add(B,g,-44.5,79.85),{zoom:3.6})}
 {const g=G([k.frame(13.7,16.3,1.1,.75,.5,STEEL)],[rect(12.4,15,.15,DEEP)],[rect(1.9,4.3,.4,DEEP),-4.4,0]);add(g,rect(7,12.4,.2,DARK),1.1,0,.1);for(let i=0;i<8;i++)add(g,rect(3.9,.5,.8,GOLD),2.4,4-i*1.14,.2);add(g,rect(2.5,3.8,1,mt('#c9a51c',{roughness:.4})),-4.5,5.6);add(g,rect(2.5,3.8,1,mt('#7fae7b',{roughness:.4})),-4.5,-5.7);part('lan',add(B,g,-47.35,54.1))}
 add(B,tx('LAN',2),-36.6,53.6,.05);
 /* fan and its grille */
 {const g=new T.Group;const o=rc([[-30.4,43.9,3.3],[31.4,43.9,3.3],[31.4,125.3,3.3],[-30.4,125.3,3.3]]),i=rc([[-30.05,44.25,3],[31.05,44.25,3],[31.05,124.95,3],[-30.05,124.95,3]]);
  add(g,holed(o,[i],.12,RIM));for(let j=0;j<9;j++)add(g,rb(58.6,2.1,2.6,.3,RIM,.3),0,107.35-j*6.03,-2.5);add(g,rect(2,57.9,2,BLK),0,83.15,-3.4);
  for(const [x,y] of [[-26,120.9],[26.2,120.9],[-26,48.8],[26.2,48.8]])add(g,cap(1.9,2.4),x,y,.02);
  for(let x=-28;x<=28;x+=2)add(g,rect(.45,57.8,.3,BLK),x,83.15,-4.6);for(let y=55;y<112;y+=2)add(g,rect(58.4,.45,.3,BLK),0,y,-4.6);
  const f=G([k.cyl(9,.6,BLK)]);for(let j=0;j<7;j++){const a=j*2*PI/7,b=k.ext(k.shape([[8,-3],[24,-8],[26,2],[8,4]]),.4,DARK,0);b.rotation.z=a;add(f,b,0,0,-.2)}add(g,f,0,83,-6.2);add(g,rect(58.6,57.9,.1,DEEP),0,83.15,-6.9);part('fan',add(B,g),{at:[0,83,0],zoom:6.6})}
 /* SFP slots */
 add(B,k.frame(11.8,33.9,.3,.35,1,RIM),45.5,104.85);add(B,rb(11.4,33.5,.08,.9,DARK,0),45.5,104.85);
 for(const [id,y] of [['sfp1',113.6],['sfp2',96.15]]){const g=G([k.frame(10.1,14.9,1.5,.5,.5,STEEL)],[rect(9.4,14.2,.3,STEEL)],[rect(4.7,11.6,.2,DEEP),-1.95,0,.3],[rect(1.3,9.2,.7,BLK),-1.1,0,.3],[rect(1,7,.7,STEEL),-3.6,0,.3]);for(let i=0;i<10;i++)add(g,rect(.7,.3,.06,GOLD),-1.1,3.8-i*.84,1);for(const v of [3.7,-3.7])add(g,rect(1.9,4.4,.15,DEEP),2.4,v,.3);part(id,add(B,g,45.35,y),{zoom:3.4})}
 /* BNC column in its shaped surround */
 {
  const L=[[38.1,25.7],[38.1,33.8],[40.3,36.2],[40.3,40],[38.1,42.3],[38.1,49.6],[40.3,52.2],[40.3,56],[38.1,58.4],[38.1,65.8],[40.3,68.2],[40.3,72],[38.1,74.5],[38.1,81.8],[41,85],[45.2,86],[49.4,85],[52.2,81.8],[52.2,26.3],[49.4,23.2],[45.2,22.1],[41,23.2]];
  add(B,holed(L,[L.map(([x,y])=>[45.2+(x-45.2)*.955,54.05+(y-54.05)*.99])],.15,RIM));
  for(const [id,y,n] of [['sdi1',78.2,1],['sdi2',62.2,1],['hdsdi',46],['genlock',30]]){const g=G([k.ext(k.shape(rc([[-4.95,-3],[-4.95,3],[-2.5,5.5,2],[2.5,5.5,2],[4.95,3],[4.95,-3],[2.5,-5.5,2],[-2.5,-5.5,2]])),1,STEEL,.1)]);const c=bnc(true,11.5);c.rotation.z=PI/2;c.traverse(o=>{if(o.isMesh&&o.material==NI)o.material=STEEL});add(g,c);if(n){add(g,rect(1.7,1.4,.4,GOLD),0,-.2,9.8);add(g,rect(3.2,.6,.3,GOLD),0,0,9.8)}part(id,add(B,g,45.2,y),{zoom:3.4,az:-.35})}
  for(const y of [71.2,55.1,38.3])add(B,G([k.cyl(2.2,.8,SCR,{top:1.8})],[k.box(1.6,.4,.05,DEEP),0,0,.82],[k.box(.4,1.6,.05,DEEP),0,0,.82]),49.1,y)}
 for(const [s,x,y] of [['1',36.6,113.5],['SFP',35.5,104.6],['2',36.6,96],['1',36.6,77.7],['12G SDI',35.9,69.9],['OUT',34.6,67],['2',36.6,61.7],['HD SDI',35.7,53.7],['OUT',34.8,51],['(PM)',34.9,48.1],['G/L',35.3,30.7],['IN',36,28.1],['DC IN',-17.3,38.1],['TALLY OUT',5,38.1],['REMOTE',22.6,38.1]]){const o=tx(s,1.68);if(/SDI/.test(s))o.scale.x*=.86;add(B,o,x,y,.05)};
 part('dclamp',add(B,G([k.ring(1.5,1.2,.15,RIM)],[k.cyl(1.2,.35,dull('#5b615c'))]),-40.1,27),{zoom:3});add(B,rect(8.6,.35,.05,GREY),-33.5,27);
 {const X=-16.9,Y=23.5,g=G([rb(23.2,25.1,1,1.8,STEEL,.2)],[k.ring(9.1,8.2,.5,STEEL),0,0,1],[k.cyl(8.2,.1,DARK),0,0,1.05]);for(const [x,y] of [[-21,23.4],[-18.9,19.8],[-14.7,20.6],[-12.8,24.4]])add(g,k.cyl(.85,.9,STEEL,{top:.5}),x-X,y-Y,1);const n=rect(1.8,1.8,.5,STEEL);n.rotation.z=.75;add(g,n,5.5,6.2,1);for(const [x,y] of [[-8.7,32.5],[-25.2,14.7]])add(g,screw(2,SIL,.6),x-X,y-Y,1);part('dcin',add(B,g,X,Y),{zoom:4.4})}
 part('tallyout',add(B,hirose(6.2,4.4,5.8,[[-1,1],[1,1],[-1,-1],[1,-1]]),5,28.5),{zoom:3.4});
 part('remote',add(B,hirose(7.5,5.9,5.8,[...circle(8,2.9,PI/8),[-.9,0],[.9,0]]),22.4,28.5),{zoom:3.4});

 /* ---- corner screws and the sensor marks on the slanted edges ---- */
 const NV=[.823,.567],at=(o,x,y,z,s,u)=>{const h=new T.Group;h.position.set(x,y,z);const N=new T.Vector3(s*NV[0],u*NV[1],0),X=new T.Vector3(0,0,-s),U=new T.Vector3().crossVectors(N,X);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));h.add(o);M.add(h);return o};
 for(const s of [-1,1])for(const z of [-16.3,-150]){at(cap(2.9,3.9),s*49.6,132.5,z,s,1);at(cap(2.9,3.9),s*49.7,8,z,s,-1)}
 for(const s of [-1,1]){const g=G([k.ring(2,1.65,.05,WH)],[rect(.42,5.4,.05,WH)]);g.children[0].scale.y=.8;part('focal',at(g,s*52.02,129,-44.4,s,1),{zoom:4})}

 /* ---- top and underside: sunk plate, ribbed pad and threaded holes ---- */
 for(const [S,s] of [[TOP,1],[BOT,-1]]){const y=u=>s*(64.4+u),g=new T.Group;const R=(u0,u1,x0,x1,r=.5,h=.18,m=SHELL)=>add(g,rb(Math.abs(x1-x0),u1-u0,h,Math.min(r,Math.abs(x1-x0)/2.1),m,.06),(x0+x1)/2,(y(u0)+y(u1))/2);
  add(g,k.frame(82.6,147.9,.06,.35,1,DARK),0,y(18.55));add(g,k.frame(54.2,111.5,.16,.35,.8,DARK),0,y(7.05));
  for(const a of [-1,1]){for(const x of [24.2,20.2,16.2,12.2])R(-46.7,18.1,a*(x-.9),a*(x+.9));R(-37.5,.2,a*7.3,a*9.1);R(10,18.1,a*7.3,a*9.1);R(11.5,18.1,a*3.2,a*5);R(-36.1,-34.2,a*1.1,a*2.9);R(-24.2,-20.4,a*1.1,a*2.9);R(-10.4,-1.9,a*1.1,a*2.9);R(13,18.1,a*-.8+a*1.9,a*2.9)}
  const hole=(u,x,r,q,d=DEEP)=>G([k.ring(q,r,.3,RIM)],[k.cyl(r,.24,d)],[k.ring(r*.93,r*.84,.27,RIM)]).translateX(x).translateY(y(u));
  const h=G([k.box(.01,.01,.01,DEEP)]);for(const [u,r,q] of [[-43.3,4.9,6],[-15.4,3.3,4.4],[5.5,4.9,6]])h.add(hole(u,0,r,q));for(const u of [-43.3,18.5,80.4])for(const x of [-32.5,32.5])h.add(hole(u,x,1.3,u>80?1.9:1.7));
  g.add(hole(-29.4,0,2.5,3.4));for(const x of [-15.5,15.5]){const c=cap(2.2,3.3);add(g,c,x,y(67.8))}
  S.add(g);const id=s>0?'':'b';part('holes'+id,add(S,h),{at:[0,y(-15),0],zoom:8});part('wire'+id,add(S,s>0?G([k.ring(2.1,1.7,.3,RIM)],[k.cyl(1.9,.5,SCR)],[k.cyl(.9,.05,DEEP,{seg:6}),0,0,.5]):G([k.ring(2.1,1.6,.3,RIM)],[k.cyl(1.6,.2,DEEP)]),0,y(80.4)),{zoom:4})}

};
