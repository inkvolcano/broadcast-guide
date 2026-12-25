/* Building blocks for Panasonic's 2U camera control units (AK-HCU250, AK-UCU600, AK-UCU700/710). Millimetres.
   x right as seen from the front, y up from the bottom edge of the front (0) to the lid (88.5), z = 0 at the front edge, -400 at the back plate.
   Shapes are measured in the maker's 1:1 drawings, colours come from its product photos.
   CCU_TOOLS(k) returns finishes, parts, and chassis(): the group everything hangs in, with case, bezel, feet and rack brackets. */
window.CCU_TOOLS=k=>{const t=ROP_TOOLS(k),{T,mt,DEEP,GOLD,rc,plate,rb,rect,holed,G,screw,lz,tube,dull}=t,PI=Math.PI,put=t.put;
 const CASE=mt('#6f777d',{metalness:.5,roughness:.5,envMapIntensity:.6}),FR=t.rough('#1b1c21','ccufront',{roughness:.62,metalness:.15,envMapIntensity:.45}),PNL=t.rough('#17181b','ccupanel',{roughness:.7,metalness:.1,envMapIntensity:.4}),IO=dull('#08080a',{roughness:.5}),BLK=dull('#0b0b0d',{roughness:.45,envMapIntensity:.4}),NI=mt('#b9b5a9',{metalness:.8,roughness:.3}),CH=mt('#c2c6c8',{metalness:.9,roughness:.25}),STRIP=mt('#c9cdd0',{metalness:.5,roughness:.4}),WHT=dull('#d3d7d8',{roughness:.6}),MILK=dull('#c9d0d4',{roughness:.35,envMapIntensity:.4}),HOLE=mt('#020203',{roughness:1}),INS=dull('#101113');
 FR.bumpScale=PNL.bumpScale=.0025;
 const tx=(s,h=2.5,o={})=>t.tx(s,h,o),dk=(s,h=2.5,o={})=>t.tx(s,h,{color:'#16181a',...o});
 const line=(g,x0,y0,x1,y1,z=.02,w=.28)=>put(g,rect(Math.max(w,Math.abs(x1-x0)),Math.max(w,Math.abs(y1-y0)),.08,WHT),(x0+x1)/2,(y0+y1)/2,z);
 const scr=(r=2.6,h=1.3)=>screw(r,CH,h);
 /* white name plate with dark print. x0,x1 left and right edge, y middle */
 const name=(g,s,x0,x1,y,h=3.8,o={})=>{put(g,rect(x1-x0,h,.12,WHT),(x0+x1)/2,y,.01);if(s)put(g,dk(s,o.h||2.4,o),o.at??(x0+x1)/2,y,.16)};
 const inst=(geo,m,l)=>{const I=new T.InstancedMesh(geo,m,l.length),M=new T.Matrix4;l.forEach(([x,y,z],i)=>{M.makeTranslation(x,y,z||0);I.setMatrixAt(i,M)});I.castShadow=false;I.receiveShadow=true;return I};

 /* ---- front parts, z = 0 on the panel ---- */
 const tog=(up=0)=>{const g=G([k.cyl(2.75,1.1,mt('#5d5f60',{metalness:.8,roughness:.4}))],[k.cyl(2,2,NI),0,0,1]),a=G([k.cyl(.75,6,CH,{top:1.15})],[k.ball?k.ball(1.15,CH):k.cyl(1.1,.4,CH,{top:.6}),0,0,6]);a.rotation.x=-up*.36;put(g,a,0,0,2);return g};
 const guard=(h=12)=>{const s=k.shape(rc([[-h/2,0],[-h/2,7,2.4],[h/2,7,2.4],[h/2,0]],5)),o=k.ext(s,2.3,BLK,.3);const g=new T.Group;o.rotation.set(0,PI/2,PI/2,'YXZ');o.rotation.set(PI/2,0,0);const q=new T.Group;q.add(o);o.position.set(0,1.15,0);q.rotation.z=PI/2;g.add(q);return g};
 const sqb=(m=MILK)=>G([k.ext(t.sq(11.2,11.2,1.2),2.6,BLK,.5)],[k.ext(t.sq(8.3,8.3,.5),3.4,m,.4)]);
 const level=(len=10.5)=>{const g=G([k.cyl(4.15,len-1,BLK,{top:3.4})],[lz([[3.4,len-1],[2.9,len],[.01,len]],BLK,.8)],[rect(.5,2.4,.12,WHT),0,1.7,len]);return g};
 const select=(len=9.5)=>t.dial(6.05,5.7,len,{n:44});
 const lamp=(w=3,h=2.5,m=MILK)=>k.ext(t.sq(w,h,.35),.35,m,.06);
 const xlrF=(pins,w=28.2,h=33.2)=>{const g=G([k.ext(t.sq(w,h,1.2),1.6,BLK,.3),0,0,0],[rb(24.6,29.8,3,.8,NI,.4),0,0,0],[k.ring(9.8,8,3.4,NI),-.1,.5,1.2],[k.cyl(8.1,.3,INS),-.1,.5,3],[k.ring(8,7.3,1.2,HOLE),-.1,.5,3],[k.cyl(6.9,1.1,INS),-.1,.5,3.1],[rb(4.8,6,3.6,.6,NI,.3),-.1,11.6,1],[rb(9.6,5.6,5.6,1.1,NI,.6),-.1,15.4,1],[scr(2.3,.9),-9.1,12.2,3],[scr(2.3,.9),8.9,-10.9,3]);
  for(const [x,y] of pins)put(g,k.cyl(1.05,.06,HOLE),-.1+x,.5+y,4.22);return g};
 const PIN5=[[-4.7,.9],[-3.2,-3.35],[0,-4.6],[3.2,-3.35],[4.7,.6]];
 /* rocker power switch between two ribs */
 const power=()=>{const g=G([rb(23.1,31,1.2,.8,BLK,.3)],[rb(15.6,30,3.4,.4,INS,.2)],[rect(11,22,.05,HOLE),0,0,3.42]);for(const s of [-1,1]){const r=k.ext(k.shape(rc([[-15.2,0],[-13.8,8.6,1.6],[13.8,8.6,1.6],[15.2,0]],5)),2.6,BLK,.3);const q=new T.Group;q.add(r);r.rotation.x=PI/2;r.position.y=1.3;q.rotation.z=PI/2;put(g,q,s*9.9,0,.6)}
  const w=k.ext(k.shape([[-10.5,0],[10.5,0],[10.5,2.6],[7.3,3.6],[-10.5,1.1]]),10,mt('#17181a',{roughness:.4}),.2),q=new T.Group;q.add(w);w.rotation.x=PI/2;w.position.y=5;q.rotation.z=PI/2;put(g,q,0,0,3.4);return g};
 /* card slot with access lamp */
 const slot=()=>{const g=G([k.frame(41.1,9.2,2.4,1.1,1.2,BLK)],[k.ext(t.sq(39.4,7.4,.8),.7,INS,.1)],[k.frame(29.4,6.8,1.6,.7,.3,BLK),5,.1,.5],[rect(25.4,3.4,.1,HOLE),4.9,.1,.82],[k.ext(k.shape(rc([[-4.2,-2.9,.4],[4.2,-2.9,.4],[4.2,2.9,.4],[-2,2.9],[-4.2,1.1]])),.5,BLK,.1),-14.7,.1,.6],[k.cyl(1.5,.3,MILK),-14.6,-.5,1.1]);return g};
 const card=(g,x,y)=>{put(g,k.ext(Object.assign(k.shape([[-1.2,-1.6],[1.2,-1.6],[1.2,.9],[.5,1.6],[-1.2,1.6]]),{holes:[k.shape([[-.95,-1.35],[-.95,1.35],[.4,1.35],[.95,.8],[.95,-1.35]])]}),.05,WHT,0),x,y,.02);put(g,k.ext(k.shape([[-.8,-1],[.8,-1],[0,1]]),.05,WHT,0),x+2.8,y,.02);put(g,tx('SDXC',2.2),x+9,y,.03)};

 /* ---- rear parts, z = 0 on the back plate ---- */
 const sdi=(dark,h=13.6)=>{const g=G([(()=>{const o=k.cyl(6,2.6,NI,{seg:6}),q=new T.Group;q.add(o);q.rotation.z=PI/6;return q})()],[k.cyl(5,3.4,NI),0,0,1],[k.ring(4.8,3.95,h-4,NI),0,0,4],[k.cyl(4,.3,HOLE),0,0,5],[k.cyl(3.3,h-6.6,dark?INS:dull('#8d8468')),0,0,5],[k.cyl(.75,.1,HOLE),0,0,h-1.6],[k.ring(1.1,.7,.12,GOLD),0,0,h-1.6]);for(const s of [-1,1]){const c=k.cyl(1,1.1,NI,{seg:16});c.rotation.y=s*PI/2;put(g,c,s*4.5,0,h-4)}return g};
 const iso=()=>{const g=G([k.cyl(6.9,1.2,NI)],[k.cyl(5.6,1.6,INS)],[k.ring(4.8,3.95,10.9,NI),0,0,1],[k.cyl(4,.3,HOLE),0,0,2],[k.ring(3.1,2.4,8,NI),0,0,2],[k.cyl(2.4,7,dull('#a39b84')),0,0,2],[k.cyl(.75,.1,HOLE),0,0,9]);for(const s of [-1,1]){const c=k.cyl(1,1.1,NI,{seg:16});c.rotation.y=s*PI/2;put(g,c,s*4.5,0,7.9)}return g};
 const lan=()=>{const m=mt('#a9adaf',{metalness:.8,roughness:.35}),g=G([k.frame(17.2,14.4,1.6,.8,.3,m)],[rect(15.6,12.8,.3,HOLE)],[rect(12.4,8.4,.2,INS),0,-1.6,.25],[rect(5.4,2,.2,INS),0,4.4,.25]);for(let i=0;i<8;i++)put(g,rect(.5,4.2,.5,GOLD),(i-3.5)*1.1,-2.8,.4);for(const [x,c] of [[-4.9,'#b9a43c'],[4.9,'#4ea35c']])put(g,rect(4.2,2,1,dull(c)),x,4.7,.3);return g};
 const xlrM=pins=>{const g=G([k.ext(t.sq(7.4,5,1.2),1.1,NI,.3),0,10.4,0],[k.cyl(11.3,1.2,NI)],[k.ring(10.6,9.1,2.2,NI),0,0,1],[k.cyl(9.2,.1,HOLE),0,0,1.25],[k.cyl(8,.25,INS),0,0,1.25],[rb(5.6,3,2.4,.7,NI,.3),0,11,.2]);
  for(const [x,y] of [[-7.8,10.9],[7.8,-10.8]]){put(g,k.cyl(3,1.1,NI),x,y,0);put(g,scr(2.1,.7),x,y,1.1)}for(const [x,y] of pins)put(g,lz([[1.15,0],[1.15,1.6],[.7,2.2],[.01,2.3]],GOLD),x,y,1.3);return g};
 const PIN3=[[-4.05,0],[4.05,0],[0,-4]];
 /* eight straight spokes that miss the middle by 7.6 mm */
 const fan=()=>{const R=30.5,hs=[],n=8;for(const [a,b] of [[17.4,20.3],[22.2,25.2],[26.6,29.6]])for(let i=0;i<n;i++){const A=[],B=[],at=(r,u)=>{const p=i*PI/4-Math.asin(6.7/r),q=(i+1)*PI/4-Math.asin(8.5/r);return p+(q-p)*u};for(let j=0;j<=10;j++){const u=j/10;A.push([Math.cos(at(b,u))*b,Math.sin(at(b,u))*b]);B.unshift([Math.cos(at(a,u))*a,Math.sin(at(a,u))*a])}hs.push([...A,...B])}
  const o=Array.from({length:64},(_,i)=>{const a=i/64*2*PI,c=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));return [Math.cos(a)*Math.min(R*1.03,R/c),Math.sin(a)*Math.min(R*1.03,R/c)]});
  const s=k.shape(o);for(const h of hs)s.holes.push(new T.Path(h.map(p=>new T.Vector2(...p))));const g=G([k.mesh(new T.ExtrudeGeometry(s,{depth:.6,bevelEnabled:false}),CASE),0,0,.05],[k.cyl(R*.99,.04,HOLE)]);
  for(const [x,y] of [[25,25],[-25,-25]]){put(g,k.cyl(4.9,.6,CASE),x,y,.05);put(g,scr(3.9,1.6),x,y,.6)}return g};
 /* mains socket with its wire clip (clip lies to the right) */
 const mains=(u=0)=>{const s=t.sq(24.6,32.4,4),g=G([k.ext(s,2.4,BLK,.6)],[k.ext(k.shape(rc([[-8,-7.4,1.4],[-3.8,-12,1.4],[8,-12,1.6],[8,12,1.6],[-3.8,12,1.4],[-8,7.4,1.4]],4)),.2,HOLE,0),0,0,3.5]);
  for(const [x,y] of [[2,7],[-2,0],[2,-7]])put(g,rect(4,2,1.2,CH),x,y,3.5);
  for(const s of [-1,1]){put(g,plate([[-3.4,-3,.8],[3.4,-3,.8],[3.4,3,3],[-3.4,3,3]],1,CH),0,s*19,0);put(g,scr(2.5,1.4),0,s*20.1,1);put(g,rect(9.6,1,5.8,CH),0,s*16.6,0)}
  g.add(tube([[-1,15.2,4],[1.6,15.2,4.1],[12,15.4,8.4],[23.4,15.5,13.4],[25.8,13.8,13.8],[25.8,8.6,12],[27.6,5.4,8],[29,0,5.6],[27.6,-5.4,8],[25.8,-8.6,12],[25.8,-13.8,13.8],[23.4,-15.5,13.4],[12,-15.4,8.4],[1.6,-15.2,4.1],[-1,-15.2,4]].map(([x,y,z])=>[x,Math.abs(y)>12?y-Math.sign(y)*u:y,z]),1.15,CH,.12,160));return g};
 const dsub=n=>{const a=n==25?21.2:n==15?14.4:11,q=(w,h,r)=>k.shape(rc([[-w+1.4,-h,r],[w-1.4,-h,r],[w,h,r],[-w,h,r]],5)),g=G([k.ext(q(a,6.6,3),1,CH,.2)],[k.ext(q(a-2.4,4.5,2),6,CH,.3)],[k.ext(q(a-3,3.8,1.6),.2,INS,0),0,0,6.3]),p=2.76,up=Math.ceil(n/2);const l=[];for(let i=0;i<n;i++)l.push(i<up?[(i-(up-1)/2)*p,1.4,6.52]:[(i-up-(n-up-1)/2)*p,-1.4,6.52]);g.add(inst(new T.CircleGeometry(.72,14),mt('#a88a4a',{metalness:.6}),l));g.add(inst(new T.CircleGeometry(.45,12),HOLE,l.map(([x,y,z])=>[x,y,z+.02])));
  for(const s of [-1,1]){put(g,k.cyl(4,1,CH),s*(a+(n==9?1.5:2.4)),0,0);put(g,k.cyl(3,5.4,CH,{seg:6}),s*(a+(n==9?1.5:2.4)),0,0);put(g,k.cyl(1.3,.05,HOLE),s*(a+(n==9?1.5:2.4)),0,5.42)}return g};
 const rop=()=>G([k.cyl(7.5,1.4,CH)],[t.ccu(),0,0,1]);
 /* camera cable connectors */
 const base=()=>{const g=G([k.cyl(20.7,2.1,CH)]);for(const s of [-1,1]){for(const y of [-1,1]){put(g,k.cyl(3.4,2.1,CH),s*14,y*19,0);put(g,scr(2.9,1.7),s*14,y*19,2.1)}const l=k.cyl(1.5,1,CH);put(g,l,s*20,11.4,0)}return g};
 const taj=()=>{const g=G([base()],[k.cyl(11.5,8,NI),0,0,1],[k.cyl(13,5.5,NI),0,0,8],[k.cyl(18.1,3,NI),0,0,13.5],[k.ring(12,8.3,3,NI),0,0,16.5],[k.cyl(8.4,.4,HOLE),0,0,16.4],[k.ring(8.2,7.5,2.6,NI),0,0,16.5],[k.cyl(7.4,2,INS),0,0,16.6],[rect(2,1.4,.1,HOLE),0,11.3,19.5]);for(const x of [-1,1])for(const y of [-1,1]){put(g,k.cyl(3,2.4,CH),x*11.6,y*11.6,2);put(g,k.cyl(2,.3,dull('#c9bfa6')),x*3.5,y*2.5,18.5);put(g,k.cyl(1,.1,HOLE),x*3.5,y*2.5,18.8)}
  for(const y of [-1,1])put(g,k.cyl(1,1,GOLD),0,y*5,18.4);put(g,k.cyl(1.8,.5,CH),0,0,18.5);const c=k.cyl(1,.6,HOLE);put(g,c,-11.6,11.6,16.4);put(g,scr(2.9,1),-11.6,11.6,16.5);return g};
 const lemo=()=>{const m=mt('#b4b8ba',{metalness:.85,roughness:.32}),g=G([base()],[lz([[19,4.3],[19,6.7],[9.2,8.7]],m,.8)],[k.cyl(18.9,.1,m),0,0,4.3],[k.ring(9,7.1,20.2,m),0,0,8.6],[k.cyl(7.2,.3,HOLE),0,0,20],[k.ring(6.9,6.2,6,GOLD),0,0,20.2],[k.cyl(6.1,4,dull('#a89f86')),0,0,20.2],[rect(1.3,3,.3,dull('#c81f24')),0,14.4,7.6]);for(const x of [-1,1])for(const y of [-1,1]){put(g,k.cyl(2.6,2.6,CH),x*10.3,y*10.3,2);put(g,scr(2.9,1.3),x*10.3,y*10.3,7.7)}
  for(const [x,y,r,m2] of [[0,3.2,1.5,WHT],[0,-3.2,1.5,WHT],[-3.2,0,1.5,HOLE],[3.2,0,1.5,HOLE],[-2.7,3,.8,GOLD],[2.7,3,.8,GOLD]]){put(g,k.cyl(r,.3,m2),x,y,24.2);if(m2==WHT)put(g,k.cyl(.7,.1,HOLE),x,y,24.5)}return g};

 /* ---- the case. o.vents(side): [[z,y]…] middles of the slots on each side (-1 left, 1 right); o.square: square air holes instead */
 const chassis=o=>{const M=new T.Group,V={};M.scale.setScalar(1/36);k.scene.add(M);const S=new T.Group;S.position.set(0,-44,200);M.add(S);
  const body=G([rb(423.4,86,379,.8,CASE,.3),0,45,-400]);S.add(body);
  /* seam of the lid, all round */
  for(const s of [-1,1])put(S,k.box(.1,.5,379,HOLE),s*211.75,84.2,-210);put(S,k.box(423,.5,.1,HOLE),0,84.2,-400.25);
  const top=(x,z)=>{const g=G([k.ring(7,6.1,.12,dull('#8b9398'))],[scr(4,1)]);g.rotation.x=-PI/2;put(S,g,x,87.5,z)};for(const x of [-149.8,0,149.8])for(const z of [-388,-31.7])top(x,z);for(const x of [-200,200])for(const z of [-269.8,-129.5])top(x,z);top(-17.8,-200);
  for(const s of [-1,1]){const g=new T.Group;put(S,g,s*211.7,0,0);g.rotation.y=s*PI/2;/* local x = -s*z */
   if(o.square){const l=o.square(s);if(l.length)g.add(V[s]=inst(rect(3,3,.1,HOLE).geometry,HOLE,l.map(([z,y])=>[-s*z,y,.08])))}
   else for(const [z,y] of o.vents(s)){const v=G([k.ext(k.shape(rc([[-10,2.4,.3],[10,2.4,.3],[8.6,-2.4,3],[-8.6,-2.4,3]].reverse(),5)),.08,HOLE,0)],[k.ext(k.shape(rc([[-9.2,1.2,.2],[9.2,1.2,.2],[8.2,-2.2,2.8],[-8.2,-2.2,2.8]].reverse(),5)),.05,dull('#6d7479'),0),0,0,.06]);put(g,v,-s*z,y,0)}
   for(const [z,y] of [[-247.5,12.3],[-292.5,12.3],[-247.5,31.3]]){put(g,k.ring(2.6,1.9,.15,CASE),-s*z,y,0);put(g,k.cyl(1.9,.08,HOLE),-s*z,y,0)}
   /* bracket screws stay in the case when the brackets are off */
   for(const [z,y] of [[-27,74],[-42,52],[-27,14]])put(g,scr(4,1.6),-s*z,y,0);put(g,k.cyl(2,.08,HOLE),42.3*s,35.7,0)}
  /* front bezel: a frame 20 mm deep around a sunken panel */
  const f=holed([[-211,.5,2],[211,.5,2],[211,88.5,2],[-211,88.5,2]],[[[-209.6,9.7,1.2],[209.6,9.7,1.2],[209.6,70.9,1.2],[-209.6,70.9,1.2]]],20,FR);put(S,f,0,0,-20);
  put(S,rect(419.6,4,.12,STRIP),0,o.strip??4.1,.02);
  const P=new T.Group;put(S,P,0,0,-10);P.add(k.put(new T.Group,k.box(419.6,61.6,2,PNL),0,40.3,-1));
  /* feet, in the maker's places */
  const F=new T.Group;S.add(F);for(const x of [-160,160])for(const z of [-40,-372]){const g=G([lz([[10.4,0],[9.7,12],[8.8,12.7]],BLK,.8)],[k.cyl(8.6,.4,BLK),0,0,12.6],[k.cyl(8,14.5,BLK)]);g.rotation.x=PI/2;put(F,g,x,2,z)}
  for(const x of [-95,95])for(const z of [-53.2,-353.2]){const g=k.cyl(6.6,2.5,CASE,{top:4.6});g.rotation.x=PI/2;put(S,g,x,2,z)}
  /* rack brackets */
  const E=new T.Group;S.add(E);for(const s of [-1,1]){const g=new T.Group;put(E,g,0,0,0);
    const slotH=(x,y,h)=>[[x-5.15,y-h/2,h/2-.01],[x+5.15,y-h/2,h/2-.01],[x+5.15,y+h/2,h/2-.01],[x-5.15,y+h/2,h/2-.01]],X=s*232.4,q=[[s*212.2,0],[s*241,0,2],[s*241,88,2],[s*212.2,88]];
    g.add(put(new T.Group,holed(s>0?q:q.reverse(),[slotH(X,5.9,7.2),slotH(X,82.1,7.2),slotH(X,19,6),slotH(X,69,6)],3.2,BLK),0,0,-3.2));
    const w=k.ext(k.shape(rc([[-53.2,3.5,2],[-24,3.5,2],[-20,.5,1],[0,.5],[0,87.8],[-20,87.8,1],[-24,85,2],[-53.2,85,2]],4)),3,BLK,.1);w.rotation.y=-PI/2;put(g,w,s>0?215.4:-212.3,0,0);
    g.add(tube([[s*221.4,14,-1],[s*221.4,14,8],[s*221.4,14.6,14],[s*221.4,18.4,17.6],[s*221.4,24,18],[s*221.4,64,18],[s*221.4,69.6,17.6],[s*221.4,73.4,14],[s*221.4,74,8],[s*221.4,74,-1]],4,BLK,.3,90))}
  /* back plate group: x runs to the right as seen from behind */
  const R=new T.Group;R.rotation.y=PI;put(S,R,0,0,-400.2);
  return {M,S,P,R,F,E,V}};
 /* sockets with holes: round 10-pin (HR10) and D-sub. a = half width of the shell, rows = holes per row, d = half distance of the nuts */
 const hr10=()=>{const g=G([k.ring(7,5.6,4.2,CH)],[k.cyl(5.7,.2,INS),0,0,.4],[k.ring(5.5,4.9,3.4,CH),0,0,.4],[k.cyl(4.6,2.6,INS),0,0,.4]),l=[[-1.5,2.8],[0,2.8],[1.5,2.8],[-2.7,0],[-.9,0],[.9,0],[2.7,0],[-1.5,-2.8],[0,-2.8],[1.5,-2.8]].map(([x,y])=>[x,y,3.03]);g.add(inst(new T.CircleGeometry(.55,14),mt('#8d7440',{metalness:.6}),l),inst(new T.CircleGeometry(.36,12),HOLE,l.map(([x,y,z])=>[x,y,z+.02])));return g};
 const dsf=(a,rows,d,cw,m=CH)=>{const q=(w,h,e)=>[[-w+1.3,-h,e],[w-1.3,-h,e],[w,h,e],[-w,h,e]],g=G([plate(q(a,4.4,2),5,CH,.3)],[plate(q(a-.9,3.6,1.6),5.1,INS,.05)]),l=[];if(cw)g.add(rb(cw,12.2,.8,5.8,m,.2));rows.forEach((n,j)=>{for(let i=0;i<n;i++)l.push([(i-(n-1)/2)*(a*2-5)/(rows[0]-1),j?-1.35:1.35,5.2])});g.add(inst(new T.CircleGeometry(.72,14),mt('#8d7440',{metalness:.6}),l),inst(new T.CircleGeometry(.46,12),HOLE,l.map(([x,y,z])=>[x,y,z+.02])));for(const s of [-1,1])put(g,G([k.cyl(2.9,4.6,CH,{seg:6})],[k.cyl(1.3,.05,HOLE),0,0,4.62]),s*d,0,0);return g};
 return {...t,hr10,dsf,CASE,FR,PNL,IO,BLK,NI,CH,STRIP,WHT,MILK,HOLE,INS,tx,dk,line,scr,name,inst,tog,guard,sqb,level,select,lamp,xlrF,PIN5,power,slot,card,sdi,iso,lan,xlrM,PIN3,fan,mains,dsub,rop,taj,lemo,chassis}};
