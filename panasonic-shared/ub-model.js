/* 3D model of the Panasonic AW-UB10 and AW-UB50. Sizes in millimetres, measured on the maker's drawings AW-UB10_cad.pdf and AW-UB50_cad.pdf; 1 unit = 30 mm.
   x = right seen from the front, y = up from the bottom, z = forward from the image plane. */
window.UB_BUILD=m=>k=>{
 const {T,rough,mt,BLK,GLOSS,DEEP,STEEL,SIL,NI,GOLD,WH,INK,skin,rc,rb,holed,tube,G,tx,bnc,lz,solid}=PAN_TOOLS(k),big=m==50;
 const BODY=rough('#131416','body',{roughness:.82,metalness:.04}),CAP=mt('#1b1c1f',{roughness:.7}),PIT=mt('#0b0c0d',{roughness:.85}),RED=mt('#b81414',{roughness:.35}),LAMP=mt('#c9cfd2',{roughness:.3}),SEAM='#050506';
 const R=new T.Group,A=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z),part=(id,o,x)=>k.part(id,o,x);
 /* a flat working plane: origin, right, up */
 const fr=(o,u,v)=>{const g=new T.Group,U=new T.Vector3(...u).normalize(),V=new T.Vector3(...v).normalize();g.applyMatrix4(new T.Matrix4().makeBasis(U,V,U.clone().cross(V)));g.position.set(...o);R.add(g);return g};
 const q=Math.SQRT1_2,TOP=fr([0,93,0],[-1,0,0],[0,0,1]),RT=fr([46.5,0,0],[0,0,-1],[0,1,0]),LT=fr([-46.5,0,0],[0,0,1],[0,1,0]),BACK=fr([0,0,-58.9],[-1,0,0],[0,1,0]),BOT=fr([0,0,0],[1,0,0],[0,0,1]),CR=fr([41.4,88.1,0],[-q,q,0],[0,0,1]),CL=fr([-41.4,88.1,0],[-q,-q,0],[0,0,1]);
 /* ---- body: ring of points [outer x,y | front face x,y | where the front slope starts | where the rear slope starts], first quarter from the top middle to the right middle ---- */
 const Q=[[0,46.5,0,42.8,11.9],[10.7,46.5,10.7,42.8,11.9],[21.2,46.5,21.2,42.8,11.9],[27,46.5,26,42.8,11.9],[31,46.5,28,42.3,10.6],[35.2,46.5,29.7,41.2,7.6],[36.4,46.300,31.400,39.800,7],[37.400,45.500,32.800,38.500,6.8],[39.300,43.700,34.300,37,6.8],[41.500,41.500,35.800,35.400,6.8],[43.700,39.300,37.200,33.800,6.8],[45.500,37.400,38.700,32,6.8],[46.300,36.400,40,30.400,7],[46.500,35.200,41.200,28.800,7.6],[46.500,31,42.400,27.200,10.6],[46.500,27,42.800,25.500,11.9],[46.500,11.600,42.800,11.600,11.9],[46.500,0,42.800,0,11.9]];
 const P=[...Q,...Q.slice(0,-1).reverse().map(p=>[p[0],-p[1],p[2],-p[3],p[4]])],ring=[...P,...P.slice(1,-1).reverse().map(p=>[-p[0],p[1],-p[2],p[3],p[4]])].map(p=>({o:[p[0],p[1]+46.5],i:[p[2],p[3]+46.5],f:p[4],r:-43.300-p[4]})),N=ring.length;
 const seg=(a,b)=>Array.from({length:b-a+1},(_,i)=>ring[(a+i+N)%N]),qn=Q.length-1;
 const wall=(a,b,f=p=>p.f,r=p=>p.r)=>A(R,skin([seg(a,b).map(p=>[...p.o,r(p)]),seg(a,b).map(p=>[...p.o,f(p)])],BODY,{lim:.8,flip:true}));
 /* front slope all the way round, rear slope with openings for the shoe (top) and the battery lip (bottom) */
 A(R,skin([ring.map(p=>[...p.o,p.f]),ring.map(p=>[...p.i,15.6])],BODY,{ring:true,lim:.8,flip:true}));
 const top0=1,bot=2*qn;
 const slope=(a,b)=>skin([seg(a,b).map(p=>[...p.i,-58.9]),seg(a,b).map(p=>[...p.o,p.r])],BODY,{lim:.8,flip:true}),J=qn+1,K=N-qn-1,K1=N-qn-1;
 A(R,slope(1,2));A(R,slope(N-2,N-1));A(R,slope(J,bot-2));
 /* behind the covers the corners end in a rim round a lower floor */
 const nar=(p,f)=>[p.o[0]*f,46.5+(p.o[1]-46.5)*f],rim=(a,b,fl)=>{const L=seg(a,b);A(R,skin([L.map(p=>[...nar(p,.968),fl]),L.map(p=>[...nar(p,.968),-55]),L.map(p=>[...p.o,-55]),L.map(p=>[...p.o,p.r])],BODY,{lim:.7,flip:true}));const pts=L.map(p=>nar(p,.97)).map(([x,y])=>[-x,y]),sg=Math.sign(pts[Math.floor(pts.length/2)][0]);return pts.filter(p=>Math.abs(p[0])>21.4)};
 /* the cut ends of the rear slope beside the two covers */
 for(const s of [-1,1])A(R,solid([s*21.2,93,-55.2,s*21.2,89.3,-58.9,s*21.2,86,-58.9,s*21.2,93,-55.2,s*21.2,86,-58.9,s*21.2,86,-52],BODY));
 /* sides: everything except the flat top, and the notch of the dial in the corner */
 wall(8,bot+qn*2-5);wall(5,8,p=>p.f,()=>-9.5);wall(5,8,()=>-39.5,p=>p.r);
 const topEdge=[...seg(N-5,N+5)];
 {const D=[];for(let i=0;i<=20;i++){const a=Math.PI/2+Math.PI*i/20;D.push([-(26.8+Math.cos(a)*14.9),-24.4+Math.sin(a)*14.9])}
  const u=p=>-p.o[0],rear=topEdge.slice().reverse(),pts=[...topEdge.map(p=>[u(p),p.f]),[-35.2,-9.5],...D,[-35.2,-39.5],...rear.filter(p=>p.o[0]>11).map(p=>[u(p),p.r]),[-10.7,-55.200],[-10.7,-28.300],[10.7,-28.300],[10.7,-55.200],...rear.filter(p=>p.o[0]<-11).map(p=>[u(p),p.r])];
  const s=k.shape(pts);A(TOP,k.mesh(new T.ShapeGeometry(s),BODY));
  /* dish of the dial */
  const dish=t=>[...[39.3,37.4,35.2].map(x=>[x,-39.500+t*2.6]),...D.map(([x,z])=>[-x,z]).reverse().map(([x,z])=>[26.8+(x-26.8)*(1-t*.175),-24.4+(z+24.4)*(1-t*.175)]),...[35.2,37.4,39.3].map(x=>[x,-9.500-t*2.6])];
  A(R,skin([dish(0).map(([x,z],i,a)=>[x,[90.2,92,93][Math.min(i,a.length-1-i,2)],z]),dish(.4).map(([x,z])=>[x,91,z]),dish(1).map(([x,z])=>[x,90.2,z])],BODY,{lim:.6}));
  A(R,solid(T.ShapeUtils.triangulateShape(dish(1).map(p=>new T.Vector2(...p)),[]).flatMap(t=>t.flatMap(i=>{const [x,z]=dish(1)[i];return [x,90.2,z]})),BODY))}
 /* the edges of the side panels: a fine groove 3.1 mm behind the front slope and before the rear slope */
 const groove=(a,b,f)=>A(R,tube(seg(a,b).map(p=>[(p.o[0])*1.0006,46.5+(p.o[1]-46.5)*1.0006,f(p)]),.09,SEAM,.1,260));
 groove(2,bot-1,p=>p.f-3.3);groove(bot+1,N-2,p=>p.f-3.3);groove(N-4,N+4,p=>p.f-3.3);groove(8,bot-4,p=>p.r+3.5);groove(bot+4,N-6,p=>p.r+3.5);
 /* ---- front ---- */
 const W=big?{r0:41,r1:32.4,z1:19,out:31,hole:25.6,z:20}:{r0:39.2,r1:28.6,z1:18.6,out:26.4,hole:20.8,z:19.2},F=k.group(R,0,46.5,0);
 A(R,G([holed(ring.filter((_,i)=>i%2==0||1).map(p=>p.i),[Array.from({length:60},(_,i)=>[Math.cos(-i*Math.PI/30)*W.hole,46.5+Math.sin(-i*Math.PI/30)*W.hole])],.1,BODY)]),0,0,15.5);
 A(F,lz([[W.r0,15.6],[W.r0-.3,16.4],[W.r1,W.z1],[W.r1-.5,W.z1],[W.r1-.8,W.z1-.4],[W.out,W.z1-.4]],BODY,.95));
 const arc=(r0,r1,a0,a1,h,mm)=>{const s=[],n=24,D=Math.PI/180;for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*D;s.push([Math.cos(a)*r1,Math.sin(a)*r1])}for(let i=n;i>=0;i--){const a=(a0+(a1-a0)*i/n)*D;s.push([Math.cos(a)*r0,Math.sin(a)*r0])}return k.ext(k.shape(s),h,mm,.05)};
 const phil=(r,mm=NI)=>{const g=G([k.cyl(r,.3,mm,{top:r*.9})]);for(const a of [0,1]){const b=k.box(r*1.15,r*.3,.1,'#17181a');b.rotation.z=a*Math.PI/2;A(g,b,0,0,.3)}return g};
 /* small case screw in its hole */
 const cs=()=>G([k.ring(1.8,1.5,.08,SEAM)],[phil(1.45,mt('#2a2c2f',{metalness:.4,roughness:.5}))]);
 {const g=new T.Group,D=Math.PI/180;A(g,lz([[W.out,W.z1-.5],[W.out,W.z-.15],[W.out-.15,W.z],[W.hole+.1,W.z],[W.hole,W.z-.1],[W.hole,W.z-1.7]],STEEL,.95));
  for(const [a,b] of big?[[47,108],[145,188],[-42,9],[-134,-81]]:[[65,117],[171,237],[-45,18]])A(g,arc(W.hole-1.2,W.hole+.1,a,b,1.2,STEEL),0,0,W.z-1.6);
  for(const [x,y] of big?[[9.4,72.9],[-21.1,65.3],[27.5,51.3],[-27.8,41.5],[15.9,23.4],[-14.2,22]]:[[-11,67.8],[10.7,67.8],[23.2,51.9],[-24,46.5],[-15.5,28.2],[15.2,28.2]])A(g,G([k.ring(1.85,1.55,.05,'#55595b')],[phil(1.5)]),x,y-46.5,W.z);
  A(F,part('mount',g,{turn:.05,zoom:big?7.5:6.5}));
  if(!big)A(F,part('mark',G([k.cyl(1.2,.25,RED)]),{zoom:4.5}),big?-21.3:-23,(big?28.7:54.9)-46.5,W.z);
  A(F,part('pin',G([k.ring(1.3,1.05,.15,'#444')],[k.cyl(1,1.4,STEEL,{top:.85})]),{press:1.1,zoom:4.5}),big?-21.4:23.6,(big?28.7:46.5)-46.5,W.z);if(big)A(F,part('hole',G([k.ring(1.05,.8,.06,'#55595b')],[k.cyl(.8,.04,DEEP)]),{zoom:4.5}),25.8,-10.5,W.z);
  /* inside */A(F,k.cyl(24,.1,DEEP),0,0,-.6);A(F,k.ring(big?25.5:21,big?23.700:13,.3,PIT),0,0,big?8.8:5.8);A(F,lz(big?[[23.8,9],[23.8,-.5]]:[[13.1,6],[13.1,-.5]],PIT));
  A(F,lz(big?[[25.6,18.2],[25,15],[24.4,12],[23.8,9]]:[[20.7,17.5],[19.6,15.5],[18,15],[17.6,11],[14.4,10.5],[13.1,6]],PIT,.8));
  const sw=big?42.4:20.9,sh=big?30.2:18.6,sx=0,sy=big?46.6-46.5:46.6-46.5;
  const S=G([rb(sw+4,sh+4,.6,1,PIT,0)],[k.ext(k.shape([[-sw/2,-sh/2],[sw/2,-sh/2],[sw/2,sh/2],[-sw/2,sh/2]]),.3,mt(big?'#2a1a22':'#0e5265',{roughness:.12,metalness:.35}),.05),0,0,.6],...(big?[[k.rbox(35.6,23.8,.05,.2,mt('#8d3654',{roughness:.1,metalness:.35}),0),0,0,.95]]:[]));A(F,part('sensor',S,{zoom:6}),sx,sy,.1);
  const C=new T.Group,pins=big?[[-10.3,18.8],[-8.1,19.8],[-5.9,20.5],[-3.7,21],[-1.300,21.300],[1,21.300],[3.400,21],[5.700,20.500],[7.900,19.700],[10,18.800]]:[[-11.5,-10.6],[-9.6,-12.4],[-7.5,-13.8],[-5.1,-14.8],[-2.6,-15.4],[0,-15.6],[2.5,-15.4],[4.9,-14.8],[7.3,-13.8],[9.5,-12.4],[11.4,-10.6]];
  A(C,big?arc(19.900,22.700,59,121,1.4,mt('#1c1d1f',{roughness:.4})):arc(14.3,17,220,320,1.4,mt('#1c1d1f',{roughness:.4})),0,0,0);for(const [x,y] of pins)A(C,k.cyl(.42,.5,GOLD),x,y,1.4);A(F,part('contacts',C,{zoom:5}),0,0,big?9.6:13.6)}
 /* front buttons in their round wells */
 const well=(r,ro,h=1.1)=>G([k.ring(ro,r+.35,h,BODY)],[k.cyl(r+.35,.2,PIT)]),btn=(r,h,mm=CAP)=>k.cyl(r,h,mm,{top:r-.25}),fb=(id,x,y,r,ro,txt)=>{const z=15.6;A(R,well(r,ro),x,y,z);const b=G([btn(r,1.7)]);if(txt)A(b,txt,0,0,1.75);A(R,part(id,b,{press:.7,zoom:5}),x,y,z)};
 {const c='#9aa0a3',pw=G([k.ring(3.3,3.15,.04,c)],[tube(Array.from({length:17},(_,i)=>{const a=(130+280*i/16)*Math.PI/180;return [Math.cos(a)*.95-1.35,Math.sin(a)*.95,.05]}),.11,c)],[k.box(.22,1.2,.06,c),-1.35,.6,.04],[tx('/ I',1.9,{color:c}),1.1,0,.05]);fb('power',-30.05,76.55,4.45,5.8,pw)}
 if(big){fb('fn2',21.45,81.6,3.25,5.2);fb('fn3',35.1,67.95,3.25,5.2);fb('fn4',35.1,25.05,3.25,5.2);fb('fn5',21.45,11.4,3.25,5.2);fb('release',-34.9,24.05,4.5,6.1);
  for(const y of [67.95,25.05])A(R,k.rbox(2.6,1.2,.5,.6,PIT,.1),42,y,15.2)}
 else{fb('fn2',30.05,76.55,3.25,4.6);fb('fn3',30.05,16.45,3.25,4.6);fb('fn4',-30.05,16.45,3.25,4.6);
  const d=(x0,x1,y0,y1,e)=>k.shape(rc([[x0,y0,1],[x1-e,y0,2],[x1,(y0*2+y1)/3,3],[x1,(y0+2*y1)/3,3],[x1-e,y1,2],[x0,y1,1]]));A(R,k.ext(d(30.8,42.1,37.6,55.5,3.5),2.1,BODY,.3),0,0,15.6);A(R,part('release',G([k.ext(d(33.7,40.1,39.7,53.3,3),1.6,CAP,.3)]),{press:1,zoom:5}),0,0,17.7)}
 A(R,part('status',G([k.cyl(.9,.25,mt('#7de08a',{emissive:'#1c5a26',roughness:.3}))]),{zoom:4.5}),big?-22.8:-21.5,big?85:83.15,15.6);
 {const g=fr([big?38.05:37.900,84.4,big?11.200:11.200],[q,-q,0],[-.7*q,-.7*q,.714]);A(g,part('tallyF',G([k.rbox(8.6,3.5,.3,1.7,PIT,.05)],[k.rbox(7.95,2.9,.5,1.4,LAMP,.15),0,0,.2]),{zoom:5}),0,0,-.05)}
 if(big){const g=fr([42.2,46.75,13.9],[.8,0,-.6],[0,1,0]);A(g,k.rbox(7.4,11.6,.4,1,PIT,.1));const s=G([k.rbox(5.4,8.6,1.4,.6,CAP,.2)]);for(let i=-3;i<=3;i++)A(s,k.box(5.2,.35,.5,PIT),0,i*1.05,1.45);A(s,k.box(5.6,1.3,1.1,CAP),0,-.9,1.7);A(g,part('lock',s,{press:.3,zoom:5}),0,0,.4);
  const pad=(open)=>{const c='#cfd4d6',a=Array.from({length:9},(_,i)=>{const t=Math.PI*i/8;return [Math.cos(t)*.45+(open?.75:0),.6+Math.sin(t)*.55,.05]});return G([k.rbox(1.4,1.3,.05,.1,c,0)],[tube([...(open?[]:[[.45,.4,.05]]),...a],.09,c)])};for(const [y,o] of [[55.4,0],[38,1]])A(fr([44.8,y,13.75],[.71,0,-.71],[0,1,0]),pad(o))}
 /* ---- top ---- */
 const boss=(r=4.35)=>{const g=G([lz([[r,0],[r,.12],[3.6,.12],[3.3,-.1]],SIL,.9)],[k.cyl(3.3,.02,DEEP)]);for(let i=0;i<4;i++)A(g,k.ring(3.3-i*.12,2.9-i*.12,.02,i%2?'#3b3e40':'#8b9092'),0,0,.02);return g};
 const socks=(id,F,pts,x)=>{const g=new T.Group;for(const [u,v] of pts)A(g,boss(),u,v);A(F,part(id,g,{zoom:8,...x}))};
 socks('tripodT',TOP,[[-22,0],[0,0],[22,0]],{n:[0,-.48,.877]});for(const [u,v] of [[30,2.7],[-30,2.7]])A(TOP,cs(),u,v);
 const ink=(F,s,h,u,v,o)=>A(F,tx(s,h,{color:'#c9cecf',...o}),u,v,.04);
 {const D=new T.Group,d=k.group(D,0,0,0);A(d,lz([[10.8,0],[10.8,2],[10.2,2.8],[7.2,2.8],[6.8,2.3],[3.4,2.2]],CAP,.85));for(let i=0;i<28;i++){const a=i*Math.PI/14,b=k.box(2.7,.75,.5,PIT);b.rotation.z=a;A(d,b,Math.cos(a)*9,Math.sin(a)*9,2.72)}
  A(TOP,part('dial',D,{n:[0,-.48,.877],turn:.6,zoom:6}),-26.8,-24.4,-2.8);
  const cur=G([k.ring(6.7,3.5,.35,mt('#17181a',{roughness:.6}))]);for(let i=0;i<4;i++){const a=i*Math.PI/2,s=k.ext(k.shape([[-.75,0],[.75,0],[0,1.2]]),.03,'#8d9396',0);s.rotation.z=a;A(cur,s,-Math.sin(a)*4.4,Math.cos(a)*4.4,.36)}A(TOP,part('cursor',cur,{n:[0,-.48,.877],press:.25,zoom:5}),-26.8,-24.4,-.55);
  A(TOP,part('menu',G([btn(3.25,.9,mt('#232528',{roughness:.5}))],[tx('MENU',1.35,{color:'#e9eceb'}),0,.75,.93],[tx('/SET',1.35,{color:'#e9eceb'}),0,-.85,.93]),{n:[0,-.48,.877],press:.4,zoom:4.5}),-26.8,-24.4,-.5)}
 A(TOP,part('mic',G([k.rbox(3.5,1.5,.12,.7,DEEP,0),-7.5,0],[k.rbox(3.5,1.5,.12,.7,DEEP,0),7.5,0]),{n:[0,-.48,.877],zoom:5}),0,-20.3);
 A(TOP,part('net',G([k.ring(1,.75,.06,'#3a3d40')],[k.cyl(.75,.12,mt('#6fa8e8',{emissive:'#12305c'}))]),{n:[0,-.48,.877],zoom:4.5}),-16,-48.2);ink(TOP,'NETWORK',1.7,-22.8,-48.2);ink(TOP,'AW-UB'+m,1.7,22.4,-48.2);ink(TOP,'Q.MENU',1.8,30.6,-27);ink(TOP,'Fn1',1.8,33.2,-12.7);
 {const c='#c9cecf',t=G([k.frame(3,2.2,.04,.2,.3,c)],[k.ext(k.shape([[-.5,-.6],[.7,0],[-.5,.6]]),.04,c,0)]);A(TOP,t,33.5,-41,.03);const b=G([k.frame(1.5,1.7,.04,.18,.15,c),0,-.1],[k.box(2,.2,.05,c),0,.95],[tx('/',1.8,{color:c}),2,0,.03],[tube([[3.2,.5,.05],[4.7,.5,.05],[5.2,0,.05],[4.700,-.6,.05],[3.6,-.6,.05]],.12,c)],[k.ext(k.shape([[3.4,0],[3.4,1],[2.700,.5]]),.05,c,0)]);A(TOP,b,-34,-41.700,.03)}
 {/* accessory shoe: channel open to the rear */const g=new T.Group;A(g,k.box(21.4,30.6,.2,PIT),0,-43.6,-4.5);for(const s of [-1,1]){{const w=k.ext(k.shape([[28.3,-4.5],[28.3,0],[55.2,0],[58.9,-3.7],[58.9,-4.5]]),.2,BODY,0);w.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,-1,0),new T.Vector3(0,0,1),new T.Vector3(-1,0,0)));w.position.x+=s*10.7+.1;A(g,w,w.position.x,w.position.y,w.position.z)}A(g,k.box(4.6,18.4,.8,mt('#3a3d40',{metalness:.6,roughness:.4})),s*8.300,-38.200,-.5)}A(g,k.box(21.4,.2,4.4,BODY),0,-28.3,-2.2);A(g,k.box(11.400,17,.2,mt('#2a2c2f',{metalness:.4})),0,-38.5,-4.3);
  A(g,k.cyl(1.7,.15,STEEL),0,-36.9,-4.15);for(const [u,v,c] of [[2,-40.500,GOLD],[-2,-40.500,STEEL],[2,-44,STEEL],[-2,-44,STEEL]])A(g,k.cyl(.8,.15,c),u,v,-4.15);A(TOP,part('shoe',g,{n:[0,-.48,.877],zoom:6}));A(TOP,cs(),0,-51.8,-4.35)}
 /* buttons on the slanted edges */
 const eb=(F,id,v,r,mm,h)=>{A(F,k.ring(r+.75,r+.1,.25,PIT),0,v);A(F,part(id,G([btn(r,h,mm)]),{press:.5,zoom:4.6,n:[0,-.4,.917]}),0,v)};
 eb(CL,'fn1',-12.8,3.3,CAP,.9);eb(CL,'qmenu',-26.9,3.3,CAP,.9);eb(CL,'play',-41,3.3,CAP,.9);eb(CR,'cancel',-41,3.3,CAP,.9);A(CR,k.rbox(4.6,13.8,.3,2,PIT,.05),0,-5,.02);eb(CR,'rec',-5,4,RED,1.5);
 A(CL,part('mark0',G([k.ring(1.05,.85,.05,'#c9cecf')],[k.box(3.2,.2,.05,'#c9cecf')]),{zoom:4.5}),0,0,.05);
 /* ---- right hand side seen from the front: cards, exhaust, REMOTE, DC IN ---- */
 const Lr=x=>x;
 socks('tripodR',RT,[[0,24.5],[0,46.5],[0,68.5]].map(p=>[p[0],p[1]]));for(const [u,v] of [[-1.7,79.1],[40.8,79.1],[48.8,67.8],[-1.7,57.8],[-1.7,35.8],[48.8,26.7],[3.9,12.7],[36.5,12.7]])A(RT,cs(),u,v);
 const vent=(id,F,u,v,w,h,n)=>{const g=G([k.rbox(w,h,.05,.8,DEEP,0)]);for(let i=0;i<n;i++)A(g,k.box(w,1,.35,BODY),0,-h/2+(i+.5)*h/n+ .2,.05);A(F,part(id,g,{zoom:8}),u,v,.02)};
 A(RT,k.frame(23.2,60,.12,.35,1.2,PIT),21.1,40.2);vent('exhaust',RT,13.4,40.2,6.2,57.2,19);
 {const d=G([k.rbox(15.4,58.4,.4,.6,BODY,.1)]);for(const y of [42,40,38])A(d,k.cyl(.35,.05,'#4a4e50'),30.3-24.7,y-40.2,.42);A(d,tx('SD XC II',1.7,{color:'#8d9396'}),0,0,.44);A(RT,part('door',d,{zoom:8}),24.7,40.2)}
 {const g=G([k.rbox(7.8,12.7,.1,.8,PIT,0)],[k.rbox(6.8,9.8,.6,.6,CAP,.15),0,1.100,.1],[k.ext(k.shape([[-1.5,1],[1.500,1],[0,-1.2]]),.05,'#9aa0a3',0),0,-1.6,.72]);A(RT,part('doorRel',g,{zoom:5}),41.1,43.9)}
 {const j=(w,h)=>G([k.rbox(w,h,.08,1,PIT,0)],[k.frame(w,h,.2,.4,1,CAP)]);const g=j(25.7,10.6);A(g,tx('REMOTE',1.9,{color:'#8d9396'}),-5.500,0,.12);A(g,G([k.ring(2.5,1.25,.5,mt('#2c2f31',{metalness:.3}))],[k.cyl(1.25,.1,DEEP)]),2.7,-.2,.1);A(RT,part('remote',g,{zoom:6}),22.1,76);
  const d=G([k.ext(k.shape(rc([[-6.800,-4.300,.5],[7.600,-4.300,.5],[8.800,-1.5,.5],[8.800,6.4,1],[-6.8,6.4,1]])),.06,PIT,0)],[k.ring(4.300,3.6,.5,CAP)],[k.ring(3.6,2.7,.4,mt('#3a3d40',{metalness:.5}))],[k.cyl(2.7,.1,DEEP)],[k.cyl(.55,.7,GOLD)]);A(RT,part('dc',d,{zoom:6}),46.2,15.100,.02)}
 /* ---- left hand side seen from the front: air inlet ---- */
 socks('tripodL',LT,[[0,24.5],[0,46.5],[0,68.5]]);for(const [u,v] of [[-40.2,79],[-5.3,79],[-46.9,39.4],[-4,13.200]])A(LT,cs(),u,v);
 A(LT,k.frame(9.6,62.4,.15,.5,1.8,PIT),-13.7,41.300);vent('inlet',LT,-13.5,41.300,6.4,60.1,20);
 A(LT,tube([[-55,34.9,.02],[-39.500,34.9,.02],[-38.2,33.600,.02],[-38.2,11,.02]],.1,SEAM,.02));A(RT,tube([[55,34.900,.02],[52,34.900,.02]],.1,SEAM));
 /* ---- rear ---- */
 {const inn=ring.map(p=>[-p.i[0],p.i[1]]),low=inn.filter((_,i)=>i>=J&&i<=bot-2),FL=-53.500,face=(pts,z,mm=BODY)=>A(BACK,k.mesh(new T.ShapeGeometry(k.shape(pts),16),mm),0,0,z);
  /* fixed parts of the rear face: above the bay, and the lower left block with the security slot */
  face([[-21.2,78.3],[21.2,78.3],[21.2,89.3],[10.7,89.3],[10.7,88.5],[-10.7,88.5],[-10.7,89.3],[-21.2,89.3]],0);
  {const q=k.shape([...low,[-21.2,3.7],[-21.2,34.9]]);q.holes.push(new T.Path([[-32.900,21.55],[-32.900,28.9],[-29.400,28.9],[-29.4,21.55]].map(p=>new T.Vector2(...p))));A(BACK,k.mesh(new T.ShapeGeometry(q),BODY))}
  A(BACK,k.box(3.6,7.500,.1,DEEP),-31.1,25.2,-8.5);for(const x of [-32.9,-29.4])A(BACK,k.box(.1,7.4,8.6,DEEP),x,25.2,-4.300);for(const y of [21.55,28.9])A(BACK,k.box(3.6,.1,8.6,DEEP),-31.1,y,-4.3);
  /* floors behind the covers */
  const f1=rim(2,J,FL),f2=rim(bot+2,N-2,FL);
  face([[-21.2,91.4],...f1,[-21.2,34.9]],-58.9-FL,CAP);face([[21.2,1.5],...f2,[21.2,91.4]],-58.9-FL,CAP);
  for(const s of [-1,1])A(BACK,k.box(.4,53.500,6.9,BODY),s*21.2,61.7,-3.45);A(BACK,k.box(.4,35,6.9,BODY),21.2,17.5,-3.450);A(BACK,k.box(21.2,.4,6.9,BODY),-31.8,34.9,-3.450);
  A(BACK,k.box(22.300,1,2.400,BODY),32.350,36.4,-FL-58.9+1.2);A(BACK,k.box(23.400,1,2.400,BODY),-32.900,57,-FL-58.9+1.2);
  A(BACK,k.ext(k.shape(rc([[-39.200,58.8,5],[-28.8,58.8,5],[-28.8,82.500,5],[-39.200,82.500,5]])),.8,BODY,.2),0,0,-FL-58.9);
  /* battery bay */
  const B=new T.Group,D=6.9,M=mt('#101113',{roughness:.8});A(B,k.box(42,69.1,.1,M),0,43.75,-D);for(const s of [-1,1]){A(B,k.box(.1,69.1,D,M),s*21,43.75,-D/2);A(B,k.box(2.3,60,D,M),s*19.900,39.2,-D/2);for(const y of [56.700,41.600,26.500])A(B,k.rbox(2.6,7.400,1.6,.3,CAP,.1),s*17.3,y,-2.2)}
  A(B,k.box(42,.1,D,M),0,78.3,-D/2);A(B,k.frame(24,39,.06,.2,1,'#2b2e30'),0,41.2,-D+.05);const t=G([k.box(18,3.8,3,CAP)]);for(const x of [-3.7,-1.3,1.2,3.7])A(t,k.box(.5,2.6,.3,GOLD),x,.2,1.6);A(B,t,0,11.1,-D+1.6);A(B,k.rbox(4.6,9.2,1.2,.6,CAP,.2),12.1,72.7,-D);
  A(BACK,part('batt',B,{zoom:9}));A(BACK,k.box(41.8,9.2,3.6,BODY),0,4.6+.05,-1.8);A(BACK,k.box(41.8,.2,D,BODY),0,.1,-D/2);
  for(const s of [-1,1])A(BACK,tube([[s*21,.1,.03],[s*21,92.6,.03]],.1,SEAM));A(BACK,tube([[-21,78.6,.03],[21,78.6,.03]],.1,SEAM));
  A(BACK,part('battRel',G([k.rbox(6.4,4.2,.1,.8,PIT,0)],[k.rbox(5.8,3.6,3.2,.7,CAP,.3)]),{press:1.2,zoom:5}),12.05,82);ink(BACK,'PUSH',2.1,4.5,82);A(BACK,part('tallyR',G([k.ring(1.25,1,.06,'#3a3d40')],[k.cyl(1,.15,LAMP)]),{zoom:4.5}),-16,84);
  /* connectors */
  const jk=c=>G([k.ring(2.9,1.9,1.5,mt('#1a1b1d',{roughness:.5}))],[k.ring(1.9,1.75,1.6,GOLD)],[k.cyl(1.75,.1,DEEP)]);
  A(BACK,part('micIn',jk(),{zoom:4.6}),-34,77,-4.7);A(BACK,part('phones',jk(),{zoom:4.6}),-34,63.5,-4.7);A(BACK,tx('MIC',2.1,{color:'#c9cecf'}),-25.600,77,-5.3);A(BACK,G([tube(Array.from({length:13},(_,i)=>{const a=Math.PI*i/12;return [Math.cos(a)*1.5,Math.sin(a)*1.8,.04]}),.12,'#c9cecf')],[k.box(.7,1.4,.05,'#c9cecf'),-1.4,-.8,.03],[k.box(.7,1.4,.05,'#c9cecf'),1.4,-.8,.03]),-25.6,63.500,-5.3);
  {const g=G([k.box(16.900,16.600,.4,SIL)],[k.ext(k.shape([[-5.5,-6.2],[5.2,-6.2],[5.2,6.2],[-2,6.2],[-2,3.600],[-4,3.600],[-4,1.900],[-8,1.900],[-8,-1.900],[-4,-1.900],[-4,-3.600],[-2,-3.600],[-2,-6.2]].slice(1)),.1,DEEP,0),0,0,.22]);for(let i=0;i<8;i++)A(g,k.box(3.6,.45,.2,GOLD),3,(i-3.5)*1.02,.4);A(BACK,part('lan',g,{zoom:5}),-31.6,46.1,-5.2)}{const t=tx('LAN',1.8,{color:'#c9cecf'});t.rotation.z=-Math.PI/2;A(BACK,t,-42.300,46.1,-5.300)};
  const nk=mt('#85898b',{metalness:.45,roughness:.42}),wh=mt('#b9bab5'),sd=(id,y,s)=>{const b=bnc(id!='sdi',9.4);b.traverse(o=>{if(o.isMesh){if(o.material==NI)o.material=nk;else if(o.material==WH)o.material=wh}});A(BACK,part(id,b,{zoom:5}),33.3,y,-5.4)};sd('sdi',80.8);sd('tc',64.8);sd('gen',47.8);for(const [s,y] of [['SDI OUT',79.7],['TC IN/OUT',64.6],['GENLOCK IN',47.9]]){const t=tx(s,1.55,{color:'#c9cecf'});t.rotation.z=Math.PI/2;A(BACK,t,24.4,y,-5.300)}
  {const u=G([k.frame(9,3.2,1.6,.35,1.6,STEEL)],[k.rbox(8.3,2.5,.1,1.2,DEEP,0)],[k.box(6.6,.6,1,'#26282a'),0,0,.5]);A(BACK,part('usb',u,{zoom:4.6}),35.4,31,-5.4);const h=G([PAN_TOOLS(k).hdmi(15,5.6)]);h.rotation.z=Math.PI/2;A(BACK,part('hdmi',G([h]),{zoom:5}),35.4,15.3,-5.4);const t=tx('HDMI',2,{color:'#c9cecf'});t.rotation.z=Math.PI/2;A(BACK,t,30.300,15.3,-5.3);
   const c='#c9cecf';A(BACK,G([k.cyl(.45,.05,c),-2.2],[k.box(4.2,.18,.05,c)],[k.ext(k.shape([[1.8,-.45],[2.700,0],[1.8,.45]]),.05,c,0)],[tube([[-.900,0,.03],[-.1,.8,.03],[.7,.8,.03]],.08,c)],[k.cyl(.3,.05,c),.9,.8],[tube([[-.2,0,.03],[.4,-.7,.03],[.9,-.7,.03]],.08,c)],[k.box(.55,.55,.05,c),1.200,-.7]),35.4,26.8,-5.3)}
  A(BACK,part('security',G([k.frame(3.700,7.6,.12,.3,.7,CAP)]),{zoom:4.6}),-31.1,25.2,.02);A(BACK,part('cableLock',G([k.rbox(8,6,.15,.8,CAP,.05)],[k.ring(1.5,.8,.3,STEEL),.8,0],[k.cyl(.8,.1,DEEP),.8,0,.05]),{zoom:5}),-32.1,6.4,.02);
  for(const [u,v] of [[-25,86],[24.700,6.200],[24.7,34],[24.9,85.9],[40.400,74.900],[24.900,40.500],[42.200,13.200]])A(BACK,cs(),u,v,-5.35);for(const [u,v] of [[26,72.8],[26,55.9]])A(BACK,G([k.ring(2.4,2,.1,SEAM)],[phil(1.95,STEEL)]),u,v,-5.4)}
 /* ---- bottom ---- */
 {const g=new T.Group;for(const v of [0,-28])A(g,boss(),0,v);A(BOT,part('tripodB',g,{zoom:8}));A(BOT,part('pinhole',G([k.ring(3.2,2.7,.05,'#2a2c2f')],[k.ring(2.7,2.5,.06,'#5a5e60')],[k.cyl(2.5,.03,DEEP)]),{zoom:5}),0,-14);
  const f=new T.Group;for(const [u,v] of [[-33,.2],[33,.2],[-33,-33.8],[33,-44.8]])A(f,k.cyl(1.5,.3,mt('#2b2d30',{roughness:.95})),u,v);A(BOT,part('feet',f,{zoom:9}));for(const [u,v] of [[-8.6,2.4],[8.4,2.4],[-32,-7.7],[31.700,-7.7],[0,-20.5],[0,-35.4],[-16.5,-45.7],[25.7,-45.7]])A(BOT,cs(),u,v)}
 k.rootGroup=R;R.scale.setScalar(1/30);R.position.set(0,-46.5/30,20/30);k.scene.add(R);
 /* ---- extras ---- */
 const X=(id,f)=>{const g=new T.Group;f((F,o,u,v,w=0)=>{const h=new T.Group;h.applyMatrix4(F.matrix.clone());h.position.copy(F.position);h.quaternion.copy(F.quaternion);h.scale.setScalar(1);A(h,o,u,v,w);g.add(h)});g.scale.copy(R.scale);g.position.copy(R.position);k.scene.add(g);k.extra(id,g)};
 X('covers',(P,c='#8d9396')=>{
  const wrap=(a,b,own,id,t)=>{const g=new T.Group,w=slope(a,b);w.rotation.y=Math.PI;w.position.z=-58.9;const h=new T.Group;h.add(w);g.add(h);g.add(k.mesh(new T.ShapeGeometry(k.shape([...seg(a,b).map(p=>[-p.i[0],p.i[1]]),...own])),BODY));for(const [x,u,v,z=2.2] of t)A(g,tx(x,z,{color:c}),u,v,.05);return id?part(id,g,{zoom:7}):g};
  P(BACK,wrap(2,J,[[-21.2,34.9]],'cAudio',[['MIC',-31.7,74.300],['LAN',-31.7,50]]),0,0);{const g=G([tube(Array.from({length:13},(_,i)=>{const a=Math.PI*i/12;return [Math.cos(a)*1.5,Math.sin(a)*1.8,.04]}),.12,c)],[k.box(.7,1.4,.05,c),-1.4,-.8,.03],[k.box(.7,1.4,.05,c),1.4,-.8,.03]);P(BACK,g,-31.7,63,.05)}
  P(BACK,wrap(N-qn-1,N-2,[[21.2,34.9]].slice(0,1),null,[]),0,0);
  const pill=(e,h)=>k.ext(k.shape(rc([[24.7+e,39.3+e,8.4-e],[42-e,39.3+e,8.4-e],[42-e,90-e,8.4-e],[24.7+e,90-e,8.4-e]],12)),h,BODY,.5),b=G([pill(0,4.4)]);for(const [s,v] of [['SDI',76.900],['OUT',74],['TC',65.7],['IN/OUT',62.8],['GENLOCK',53],['IN',50.1]])A(b,tx(s,1.9,{color:c}),33.300,v,4.95);P(BACK,part('cBnc',b,{zoom:7}),0,0);
  P(BACK,wrap(bot+2,N-qn-1,[[21.2,34.9]],'cHdmi',[['USB',33.300,28.300],['HDMI',33.300,19]]),0,0);
  P(RT,G([k.rbox(25,10,.4,.8,BODY,.12)],[tx('REMOTE',2.2,{color:c}),0,0,.47]),22.1,76,.75);
  P(RT,part('cDc',G([k.ext(k.shape(rc([[-7,-4.500,.5],[7.800,-4.5,.5],[9,-1.5,.5],[9,6.6,1],[-7,6.6,1]])),.7,BODY,.1)],[tx('DC IN',2.2,{color:c}),-1,1.500,.9]),{zoom:6}),46.2,15.1,.6);
  P(TOP,part('cShoe',G([k.box(20.6,17.6,.9,CAP),0,-38,.0],[k.rbox(11.8,17.4,1,.8,CAP,.2),0,-37.8,.4],[k.frame(7.6,5.4,.2,.35,.8,PIT),0,-40.8,1.45]),{zoom:6}),0,0)});
 X('open',P=>{const g=G([k.rbox(15.6,58.6,.12,.6,PIT,0)]);for(const [id,y,n] of [['slot1',55.1,'1'],['slot2',25.2,'2']]){const s=G([k.box(2.4,25.3,.2,DEEP)],[k.frame(3.4,26.2,.35,.45,.4,CAP)]);A(g,part(id,s,{zoom:6}),25.6-24.7,y-40.2,.15);const t=G([k.rbox(2,2.200,.05,.3,'#d5dadb',0)],[tx(n,1.6,{color:'#111314'}),0,0,.07]);A(g,t,4.300,(n=='1'?46.5:18)-40.2,.15);A(g,part('acc'+n,G([k.cyl(.45,.12,mt('#d58a2a',{roughness:.3}))]),{zoom:4.5}),4.300,(n=='1'?43.700:14.500)-40.2,.15)}P(RT,g,24.7,40.2,.42);
  const d=G([k.rbox(13.2,58.4,1.2,.6,BODY,.2)]);d.rotation.y=-110*Math.PI/180;const h=new T.Group;d.position.set(-2.300,0,6.400);h.add(d);P(RT,h,19.05,40.2,.3)});
};
