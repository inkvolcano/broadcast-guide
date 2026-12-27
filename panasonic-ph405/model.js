/* 3D model of the Panasonic AW-PH405 pan-tilt head. Millimetres, 1 unit = 24 mm.
   Shapes and places are measured in the figures of the operating instructions (pages 8, 10, 11, 12 and 32); colours come from a product photo.
   x points to the rotary arm, y is up from the mounting surface, +z is the side with the connector panels; the pan axis is x = z = 0. */
window.PH405_BUILD=k=>{const t=PAN_TOOLS(k,true),{T,mt,rough,DEEP,GOLD,skin,fan,rc,plate,rb,rect,holed,tube,G,rj,lz}=t,PI=Math.PI,SIL=mt('#94989a',{metalness:.85,roughness:.34}),NI=mt('#a39f92',{metalness:.8,roughness:.34}),STEEL=mt('#84898b',{metalness:.85,roughness:.36}),bnc=(d,h)=>{const g=t.bnc(d,h);g.traverse(o=>{if(o.material===t.NI)o.material=NI});return g};
 const M=new T.Group;M.scale.setScalar(1/24);k.scene.add(M);const S=new T.Group;S.position.set(-30,-208,0);M.add(S);
 const IV=rough('#a5a193','phivory',{roughness:.55,metalness:.05,envMapIntensity:.55}),PAN=mt('#a19d8f',{roughness:.5,metalness:.05,envMapIntensity:.5}),LINE=mt('#77756c',{roughness:.8}),HOLE=mt('#0b0b0c',{roughness:1}),BLK=mt('#141517',{roughness:.55}),RED=mt('#b81408',{roughness:.22,emissive:'#5a0400',emissiveIntensity:.35}),WHT=mt('#e9e8e2',{roughness:.35});
 IV.bumpScale=.0015;
 const put=k.put,part=(id,o,p={})=>k.part(id,o,{zoom:5,n:[0,0,1],...p}),tx=(s,h=2.1,o={})=>k.text(s,{h,color:'#26282a',...o});
 const scr=(r=2.4,h=1)=>{const g=G([k.cyl(r,h,STEEL,{top:r*.8})]);for(const a of [0,1]){const b=k.box(r*1.05,r*.26,.1,HOLE);b.rotation.z=a*PI/2;put(g,b,0,0,h)}return g};
 const allen=(r=4.25,h=5)=>G([k.cyl(6,1,STEEL)],[k.cyl(5.2,.9,SIL),0,0,1],[k.cyl(r,h-1.9,SIL,{top:r*.94}),0,0,1.9],[k.cyl(2.3,.08,HOLE,{seg:6}),0,0,h]);
 const wire=(p,r=.22)=>{const g=new T.Group;for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],o=k.box(Math.hypot(c-a,d-b)+r,r*2,r,LINE);o.rotation.z=Math.atan2(d-b,c-a);put(g,o,(a+c)/2,(b+d)/2,0)}return g};
 const up=o=>{const g=new T.Group;o.rotation.x=-PI/2;g.add(o);return g};
 const side=(rot)=>{const g=new T.Group;g.rotation.y=rot;S.add(g);return g},N=side(PI),X=side(PI/2);

 /* ================= pedestal ================= */
 const circ=(r,f,y,cut=1e3,n=144)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI,x=Math.sin(a)*r,z=Math.cos(a)*r;return [Math.max(-f,Math.min(f,x)),y,Math.max(-f,Math.min(f,cut,z))]});
 {const rows=[circ(79.4,99,0),circ(80,99,.7),circ(80,99,5),circ(80,99,5,75),circ(80,99,42.5,75),circ(80,99,42.5),circ(80,99,45),circ(79.4,99,46.5),circ(78.5,99,47),circ(78.5,67.5,47),circ(79,66.2,48.6),circ(79,66,52),circ(79,66,171)];
  for(let i=1;i<=8;i++){const a=i/8*PI/2;rows.push(circ(79-Math.sin(a)*6-(1-Math.cos(a))*6,66-(1-Math.cos(a))*6,171+Math.sin(a)*5.6))}
  for(let i=1;i<=10;i++){const s=i/10*PI/2;rows.push(circ(67-(1-Math.cos(PI/2-s))*0-17*Math.sin(s),60-10.5*Math.sin(s),176.6+13*(1-Math.cos(s))))}
  rows.push(circ(49.5,60,206),circ(47,60,206),circ(47,60,209));
  const g=G([skin(rows,IV,{ring:true,flip:true,lim:.8})],[fan([...rows[0],rows[0][0]],[0,0,0],IV)]);
  for(const s of [0,1]){const q=rect(15.2,5.6,.25,PAN),h=new T.Group;h.rotation.y=s*PI;put(h,q,0,174,65.4);g.add(h)}
  S.add(g);part('pedestal',g,{zoom:12,at:[0,110,66],n:[1,0,1]})}
 /* neck joint */
 put(S,up(k.cyl(50.5,2.2,IV,{seg:96})),0,206.3,0);
 /* the four mounting holes, 146 mm circle */
 {const g=new T.Group;for(const [x,z] of [[73,0],[-73,0],[0,-73]]){put(g,up(G([k.ring(4,3.35,.12,LINE)],[k.cyl(3.35,.1,HOLE)])),x,47,z)}
  for(const [x,z] of [[73,0],[-73,0],[0,-73],[0,73]]){const o=G([k.cyl(3.35,.1,HOLE)]);o.rotation.x=PI/2;put(g,o,x,-.05,z)}
  S.add(g);part('holes',g,{zoom:9,n:[.4,.9,-.5],at:[0,47,-73]})}
 /* plate under the pedestal, with its ear */
 {const P=circ(74.5,68,0).map(p=>[p[0],-p[2]]),sh=k.shape(P),ear=holed([[50,-68],[93,-68,8],[93,-51.6,8],[50,-51.6]],[Array.from({length:24},(_,i)=>[85+Math.cos(i/24*2*PI)*4.25,-59.8+Math.sin(i/24*2*PI)*4.25])],2,STEEL),g=G([up(k.ext(sh,1.9,STEEL,0)),0,-.6,0],[up(ear),0,0,0]);
  const pt=[[0,63.8],[-28.5,49.5],[28.5,49.5],[-64,30],[64,30],[-38,20.4],[38,20.4],[-64,-30.2],[64,-30.2],[-47,-51.5],[47,-51.5],[-38,-52.5],[38,-52.5],[0,-63.8]];for(const [x,z] of pt){const s=scr(2.6,.7);s.rotation.x=PI/2;put(g,s,x,-.6,z)}
  S.add(g);part('support',g,{zoom:9,n:[.7,.6,.6],at:[85,2,59.8]})}

 /* pedestal connector panel (+z) and blank panel (-z) */
 const px=x=>(x-512)/4.61,py=y=>57.8+(585-y)/4.61,p=(o,x,y,z=67)=>put(S,o,px(x),py(y),z),pp=(id,o,x,y,q={})=>part(id,p(o,x,y),{zoom:4.5,...q}),pt=(s,x,y,h)=>p(tx(s,h),x,y,67.05);
 put(S,k.ext(k.shape(rc([[-41.7,57.8,1.5],[41.7,57.8,1.5],[41.7,162.3,1.5],[-41.7,162.3,1.5]])),1,PAN,.15),0,0,65.95);
 for(const [x,y] of [[331,115],[693,115],[331,574],[693,574],[358,288],[604,297],[433,424],[516,424],[600,424]])p(scr(2.3,.9),x,y);
 p(k.ext(k.shape(rc([[-15.1,-6.4],[15.1,-6.4],[15.1,6.4],[-15.1,6.4]])),1.2,SIL,.1),454.5,293.5);
 for(const [id,x] of [['rp',424],['com',484]])pp(id,G([rj(13.2,11.4),0,0,1.1]),x,293.5);
 pt('RP',423,256);pt('COM',484,256);pt('AUX',567,245);pt('SDI',640,245);pt('VIDEO',475,344);pt('G/L IN',558,344);pt('PROMPTER IN',641,344,1.9);pt('Y',475,507);pt('Pr/C',558,507);pt('Pb',641,507);
 for(const [id,x,y] of [['aux',568,278],['sdi',641,278]])pp(id,G([bnc(false,13)]),x,y);
 for(const [id,x,y] of [['video',475,385],['gl',558,385],['prin',641,385],['y',475,464],['prc',558,464],['pb',641,464]])pp(id,G([k.ring(6.8,5.6,.8,BLK)],[bnc(false,11.5)]),x,y);
 pp('comp',G([k.frame(8.2,7,1.3,.8,.5,BLK)],[rect(5.6,4.6,.1,HOLE),0,0,.05],[rb(2.6,4.2,2.6,.3,BLK,.2),-1.4,0,.1]),389,461);p(tx('CABLE',1.9),389,425,67.05);p(tx('COMP',1.9),389,435,67.05);p(tx('OFF',1.9),354,461,67.05);p(tx('ON',1.9),421,461,67.05);
 {const g=G([k.ext(k.shape(rc([[-41.5,87.5,1.5],[41.5,87.5,1.5],[41.5,162.3,1.5],[-41.5,162.3,1.5]])),1.2,PAN,.15)]);for(const x of [-39.4,39.4])for(const y of [90,159.8])put(g,scr(2.3,.9),x,y,1.2);put(N,g,0,0,65.95);part('blank',g,{zoom:7,at:[0,125,1]})}
 /* mains socket and power switch in the hollow of the foot */
 {const o=rc([[-12.2,-8.2,1.5],[12.2,-8.2,1.5],[12.2,2.8,1],[7,8.2,1],[-7,8.2,1],[-12.2,2.8,1]]),q=[[-16,-11.8,1.2],[16,-11.8,1.2],[16,11.8,1.2],[-16,11.8,1.2]],g=G([holed(q,[o],3,BLK)],[k.ext(k.shape(o),.1,HOLE,0)]);
  for(const [x,y] of [[0,2.4],[-7,-2],[7,-2]])put(g,rect(2,4.2,2.6,NI),x,y,.1);put(S,g,-9.4,25.5,75);part('ac',g,{zoom:5});
  const b=G([k.ring(6.2,5,1,BLK)],[k.cyl(4.8,2.6,BLK,{top:4.5}),0,0,0]);put(S,b,17,30.6,75);part('power',b,{zoom:5})}

 /* ================= rotary head ================= */
 const Z0=-61.6,Z1=89.8,prof=(a,b)=>{/* a: inset at top and back, b: at front and bottom */const xt=65-b,yt=364.6-a,yb=208+b,xr=-85+a,L=y=>-85+(y-273.7)*.363+a*1.02;return rc([[xt,yb,3],[xt,yt,4],[L(yt),yt,24],[xr,273.7-a*.35,8],[xr,yb,19]],10)};
 {const rows=[],n=10,R=19,Q=3;const ring=(d,z)=>rows.push(prof(R-Math.sqrt(R*R-(R-d)**2),d<Q?Q-Math.sqrt(Q*Q-(Q-d)**2):0).map(([x,y])=>[x,y,z]));
  const ds=[0,.15,.5,1,1.8,3,4.5,6.5,9,12,15.5,19];for(const d of ds)ring(d,Z0+d);for(const d of ds.slice().reverse())ring(d,Z1-d);
  const c=[-5,290],g=G([skin(rows,IV,{ring:true,flip:true,lim:.86})]);for(const [i,f] of [[0,false],[rows.length-1,true]])g.add(fan([...rows[i],rows[i][0]],[c[0],c[1],rows[i][0][2]],IV,f));
  /* hump that carries the lamp */
  const hi=[[70,0]].slice(1),A=(x,y)=>[(x-435)/2.353,(1002-y)/2.353],top=[A(445,144),A(407,122),A(309,122),A(270,232),A(270,266),A(300,280),A(440,280)],low=[A(436,147),A(407,144),A(318,144),A(288,236),A(284,262),A(300,280),A(436,280)],zc=14.5;
  const hr=[[low,-32.5],[top,-24.5],[top,24.5],[low,32.5]].map(([q,z])=>q.map(([x,y])=>[x,y,z+zc]));g.add(skin(hr,IV,{ring:true,flip:true,lim:.95}));for(const [i,f] of [[0,false],[3,true]])g.add(fan([...hr[i],hr[i][0]],[-25,340,hr[i][0][2]],IV,f));
  for(const x of [46.8,-25.8])for(const z of [53,-23])put(g,up(scr(2.3,.8)),x,364.5,z);
  /* bar on the back */
  {const q=new T.Group;q.rotation.y=-PI/2;q.add(rb(44,7.6,2,2.5,IV,.4));put(g,q,-85,255,15)}
  S.add(g);part('head',g,{zoom:12,n:[-.5,.4,-1],at:[10,300,-61.6]})}
 /* seam of the housing case on both sides, its screws */
 {const g=new T.Group,H=rc([[57.4,352],[57.4,322.6,3],[-31.5,322.6,8],[-64,236,8],[-64,214]]);for(const [o,z,s] of [[S,Z1,1],[N,-Z0,-1]]){const q=wire(H.map(([x,y])=>[x*s,y]));put(o,q,0,0,z+.02);for(const [x,y] of [[40,327.5],[-60.4,264.5]]){const w=G([k.cyl(3.4,.3,IV)],[scr(2.3,.9),0,0,.3]);put(o,w,x*s,y,z);w.name='case'}}
  const m=G([k.cyl(3.6,.3,IV)],[scr(2.4,1),0,0,.3]);put(N,m,-40,327.5,-Z0+.02);part('case',m,{zoom:9})}
 /* tally lamp */
 {const g=G([up(k.ext(k.shape(rc([[-11.5,-21.5,4],[11.5,-21.5,4],[11.5,21.5,4],[-11.5,21.5,4]])),1,IV,.2)),0,0,0]),d=[[8.7,22]];for(let i=0;i<=14;i++){const a=i/14*PI/2;d.push([8.7*Math.cos(a)+.001,33+8.7*Math.sin(a)])}
  put(g,up(lz([[8.6,.8],[8.6,22]],WHT)),0,0,0);put(g,up(lz(d,RED)),0,0,0);put(g,up(k.ring(8.75,8.4,.4,LINE)),0,21.8,0);for(const s of [-16,16])put(g,up(scr(2.4,1)),0,1.1,s);put(S,g,-38.7,374,14.5);part('tally',g,{zoom:6,n:[-.6,.5,1],at:[0,30,0]})}
 /* head connector panel */
 const hx=x=>23-(971-x)/6.1,hy=y=>240.1+(488-y)/6.1,HZ=91.8,h=(o,x,y,z=HZ)=>put(S,o,hx(x),hy(y),z),hp=(id,o,x,y,q={})=>part(id,h(o,x,y),{zoom:4.2,...q}),ht=(s,x,y,a=1.75)=>h(tx(s,a),x,y,HZ+.05);
 S.add(put(new T.Group,k.ext(k.shape(rc([[hx(473),hy(488),2.4],[hx(971),hy(488),2.4],[hx(971),hy(43),2.4],[hx(630),hy(43),2.4]])),2,PAN,.15),0,0,HZ-2.05));
 for(const [x,y] of [[640,61],[953,61],[490,471],[953,471]])h(scr(2.1,.9),x,y);for(const [x,y] of [[604,279],[604,453],[695,224],[695,453],[757,418],[930,418]])h(scr(2.7,1.2),x,y,(x==695)?HZ+.6:HZ);
 const pins=(pts,rot=0)=>{const g=G([lz([[6.9,0],[6.9,3.2],[6.4,3.6],[5.5,3.6],[5.5,.4]],SIL)],[k.cyl(5.5,1.6,mt('#1b1c1e',{roughness:.7}))]);for(const [r,n,a0] of pts)for(let i=0;i<n;i++){const a=a0+i/n*2*PI;put(g,k.cyl(.45,.5,GOLD,{seg:12}),Math.sin(a)*r,Math.cos(a)*r,1.6)}put(g,rect(1.2,.7,1.9,SIL),0,5.2,1.6);return g};
 hp('ndext',pins([[3.3,8,0],[1.05,2,PI/2]]),681,135);hp('lens1',pins([[3.6,9,PI/9],[1.4,3,0]]),805,107);
 ht('ND/EXT',681,82);ht('LENS I/F',756,58);ht('(1)',759,69);ht('CAMERA',903,58);ht('I/F',888,69);ht('SDI',728,178);ht('IN',735,189);ht('LENS I/F',635,220);ht('(2)',651,231);ht('ON',574,318);ht('LENS',560,361);ht('P/S',564,373);ht('OFF',571,417);ht('AUX',884,355);ht('IN',879,367);ht('OFF',788,440);ht('ON',896,440);ht('TALLY',843,451);
 for(const [id,x,y] of [['sdiin',805,210],['auxin',805,325]]){const g=G([k.ext(k.shape(rc([[-8.7,-8.7],[8.7,-8.7],[8.7,8.7],[-8.7,8.7]])),1.2,SIL,.1)],[bnc(false,14),0,0,1.2]);for(const a of [-6.3,6.3])for(const b of [-6.3,6.3])put(g,scr(2.7,1.3),a,b,1.2);hp(id,g,x,y)}
 {const g=G([rb(7.8,33.8,.5,.4,SIL,.1)],[rb(6,25.2,4.6,2,SIL,.25),0,0,.5],[rect(4.4,23,.1,mt('#0d0e0f')),0,0,5.1],[rect(1.7,21,.7,BLK),0,0,5.1]);for(let i=0;i<18;i++)for(const s of [-1,1])put(g,rect(.35,.6,.75,GOLD),s*.95,(i-8.5)*1.12,5.1);for(const s of [-1,1])put(g,G([rect(6.6,1.6,3.2,SIL)],[rect(3.6,2.2,2.2,SIL),0,-s*1.2]),0,s*15.2,.5);hp('lens2',g,695,340)}
 {const sh=s=>rc([[-3.7*s,-11*s-.7,1.2],[3.7*s,-10*s-.7,1.2],[3.7*s,10*s+.7,1.2],[-3.7*s,11*s+.7,1.2]]),g=G([rb(12.4,38.8,.7,1.5,SIL,.1)],[holed(sh(1),[sh(.9)],5.4,SIL),0,0,.6],[k.ext(k.shape(sh(.89)),4.6,BLK,0),0,0,.6]);for(const [c,n] of [[-1.95,9],[0,9],[1.95,8]])for(let i=0;i<n;i++)put(g,k.cyl(.42,.06,GOLD,{seg:12}),c,(i-(n-1)/2)*2.1+(c?0:.5),5.2);for(const s of [-1,1])put(g,G([k.cyl(2.8,4.6,SIL,{seg:6})],[k.cyl(1.3,.05,HOLE),0,0,4.62]),0,s*16.7,.6);hp('camif',g,915,203.5)}
 const rock=on=>{const g=G([k.frame(6.2,13,1.4,.5,.4,BLK)]),a=rb(5,5.6,2.4,.3,BLK,.2),b=rb(5,5.6,1.1,.3,BLK,.2);put(g,a,0,on?3:-3,.1);put(g,b,0,on?-3:3,.1);return g};
 hp('lensps',rock(false),604.5,365.5);{const g=rock(false),q=new T.Group;g.rotation.z=-PI/2;q.add(g);hp('tsw',q,844,417.5)}
 /* prompter connector, on the other side */
 {const hw=11.6,q=s=>[[-hw*s+1.1,-4],[hw*s-1.1,-4],[hw*s,4],[-hw*s,4]].map(a=>[...a,1.8]),g=G([k.ext(k.shape(rc([[-26.6,-12,2.5],[26.6,-12,2.5],[26.6,12,2.5],[-26.6,12,2.5]])),1,PAN,.15)],[rb(39,12,.8,1,SIL,.1),0,0,1],[holed(q(1),[q(.95).map(([a,b,r])=>[a,b*.86,r])],5,SIL),0,0,1.7],[k.ext(k.shape(rc(q(.94).map(([a,b,r])=>[a,b*.84,r]))),4.4,BLK,0),0,0,1.7]);
  for(let i=0;i<15;i++){const u=i<8;put(g,G([k.cyl(.75,.05,GOLD)],[k.cyl(.5,.06,HOLE)]),(u?3.5-i:i-11)*(u?1:-1)*2.76*(u?1:1),u?1.42:-1.42,6.12)}
  for(const s of [-1,1])put(g,G([k.cyl(2.8,4.4,SIL,{seg:6})],[k.cyl(1.3,.05,HOLE),0,0,4.42]),s*16.6,0,1.6);put(g,scr(2.3,.9),-23.2,8.6,1);put(g,scr(2.3,.9),23.2,-8.8,1);put(N,g,24.8,233.6,-Z0);part('prompter',g,{zoom:5})}

 /* ================= tilt drum, arm and camera base (seen along -x: local x = -z) ================= */
 {const E=rc([[-84.5,214,4],[-84.5,352,14],[52,352,14],[52,214,4]]),fp=k.ext(k.shape(E),.5,IV,.1);put(X,fp,0,0,64.9);for(const [a,b] of [[-68.4,348],[-29,348],[-68.4,303.5]])put(X,G([k.ring(4.4,3.6,.15,LINE)],[k.cyl(2.6,.3,STEEL)],[k.cyl(1.3,.05,HOLE,{seg:6}),0,0,.3]),a,b,65.5);
  put(X,k.cyl(55,1.2,IV,{seg:96}),0,298,65.2);for(const a of [-60,0,60]){const q=a*PI/180;put(X,G([k.ring(4,3.3,.15,LINE)],[k.cyl(2.7,1,STEEL)],[k.cyl(1.3,.05,HOLE,{seg:6}),0,0,1]),Math.cos(q)*50,298+Math.sin(q)*50,66.4)}
  const D=G([lz([[47.4,0],[46,17.4],[44.6,17.4],[44.6,18.2],[44.6,18.2],[45,18.2],[45,27.6],[0,27.6]],IV,.95)],[k.ring(46.1,45.6,.3,LINE),0,0,17.3]);put(X,D,0,298,66)}
 {const a=[];for(let i=0;i<=40;i++){const q=PI-i/40*PI*(1+ (70/180));a.push([Math.cos(q)*46.9,298+Math.sin(q)*46.9])}
  const e=a[a.length-1],o=[[-105.4,188],[-105.4,238.4],[-76.5,238.4]];for(let i=1;i<=10;i++){const q=i/10*PI/2;o.push([-76.5+29.7*Math.sin(q),267.6-29.2*Math.cos(q)])}o.push(...a.slice(1));const c0=e,c2=[0,229];for(let i=1;i<=8;i++){const s=i/8,c=[0,e[1]-3.5];o.push([0,1].map(j=>(1-s)*(1-s)*c0[j]+2*s*(1-s)*c[j]+s*s*c2[j]))}o.push([0,188]);
  const hs=[];for(const x of [98,83,68.5,53.5,38,23])for(const y of [228.2,198.6])hs.push(Array.from({length:20},(_,i)=>[-x+Math.cos(i/20*2*PI)*2.75,y+Math.sin(i/20*2*PI)*2.75]));
  const g=G([holed(o,hs,12.2,IV)],[k.cyl(1.6,.05,HOLE),36.8,298,12.21]);put(X,g,0,0,93.6);part('arm',g,{zoom:9,at:[-20,260,12]});
  const w=new T.Group;for(const x of [-11.3,11.3])for(const y of [287,309.2])put(w,allen(4.25,6),x,y,0);put(X,w,0,0,105.8);part('armscr',w,{zoom:5,at:[0,298,5]});
  const v=new T.Group;for(const z of [98,60.6,23.2]){const b=allen(4.25,6),q=new T.Group;b.rotation.y=PI;q.add(b);put(v,q,-z,213.4,0)}put(X,v,0,0,93.6);part('basescr',v,{zoom:6,n:[-.5,.1,-1],at:[-98,213,-4]})}
 {/* base: profile in (x,y), 94 mm wide; the top is a plate with the slots and holes of the figure */
  const g=new T.Group,W=93.9,zm=60.55,q=k.ext(k.shape(rc([[105.9,218.2],[230.9,218.2],[230.9,212.6,1.5],[140,203.2,6],[105.9,203.2]])),W,IV,.3);put(g,q,0,0,zm-W/2);
  const U=x=>(679-x)/1.475,V=y=>-(287-y)/1.475,cir=(x,y,r)=>Array.from({length:20},(_,i)=>[U(x)+Math.cos(i/20*2*PI)*r,V(y)+Math.sin(i/20*2*PI)*r]),slot=(a,b,y,r)=>{const o=[];for(let i=0;i<=10;i++){const s=PI/2+i/10*PI;o.push([a+r+Math.cos(s)*r,V(y)+Math.sin(s)*r])}for(let i=0;i<=10;i++){const s=-PI/2+i/10*PI;o.push([b-r+Math.cos(s)*r,V(y)+Math.sin(s)*r])}return o},H=[];
  for(const y of [145,175,204,234])H.push(slot(U(456),U(402),y,3.4));for(const y of [153,197,241])H.push(slot(U(507),U(485),y,3.5));for(const y of [155,166,184,195,213,224])for(const x of y==184||y==195?[421,436,451]:[421,436,451])H.push(cir(x,y,1.6));for(const x of [406,421,451])H.push(cir(x,254,1.6));H.push(cir(406.5,190,2.6));for(const y of [175,219])H.push(cir(476,y,2.6));
  put(g,up(holed([[105.9,-107.5],[231,-107.5,2],[231,-13.6,2],[105.9,-13.6]],H,4.8,IV)),0,218.2,0);{const f=up(rect(118,88,.05,HOLE));put(g,f,168.5,218.15,zm)}
  for(const [a,b] of [[118,146],[191,226]]){const o=wire([...rc([[a,-103,3],[b,-103,3],[b,-18,3],[a,-18,3]]),[a,-100]]);o.rotation.x=-PI/2;const r=new T.Group;r.add(o);put(r,o,-a,0,0);r.rotation.z=a>150?.103:0;put(g,r,a,a>150?208.35:203.1,0)}
  S.add(g);part('base',g,{zoom:9,n:[.5,.9,.4],at:[170,223,60]});
  const c=new T.Group;for(const x of [155,175]){put(c,up(G([k.cyl(3.1,17,STEEL)],[k.cyl(2.9,1.4,STEEL,{top:2.3}),0,0,17])),x,210.6,36);const b=G([k.cyl(6.3,5,STEEL,{top:5.9})],[k.box(11,1.6,.2,HOLE),0,0,5]);b.rotation.x=PI/2;put(c,b,x,206.6,36)}S.add(c);part('camscr',c,{zoom:5,n:[.3,.6,1],at:[165,226,36]});
  const n=up(G([k.cyl(2.2,16,STEEL)],[k.cyl(2.2,1.2,STEEL,{top:1.5}),0,0,16]));put(S,n,U(436),212,22.4);part('pin',n,{zoom:4.5,n:[.3,.6,1],at:[0,16,0]})}
};
window.PH405_VIEWS={hero:{n:'Overview',az:30,el:16,d:34,t:[0,0,0]},conn:{n:'Head connectors',az:0,el:4,d:12,t:[-1.8,2.85,3.7]},ped:{n:'Pedestal connectors',az:0,el:2,d:13.5,t:[-1.25,-4.6,3]},arm:{n:'Rotary arm',az:78,el:6,d:30,t:[3,1,1]},back:{n:'Other side',az:205,el:12,d:34,t:[0,0,0]},base:{n:'Camera base',az:35,el:48,d:19,t:[5.7,.6,2.4]},under:{n:'Underneath',az:20,el:-60,d:36,t:[0,-3,0]}};
