/* Insta360 Flow Pro, 3D model. Scale: 0.04 unit per mm.
   Official sizes: folded 79.6 x 162.1 x 36 mm, unfolded 73.6 x 269.4 x 69.9 mm, selfie stick 215 mm, tripod legs 80 mm, 187.6 mm wide when open.
   Outlines are measured from the front and side drawings on page 3 of the PDF, the folded pose from pages 5 and 7, the cold shoe from the support pages.
   mm; y = 0 at the joint between handle and pan motor, +z the side with the buttons, x to the right seen from the front.
   The arm stands 43 degrees to the back right. In the arm's own frame +x points away from the handle and y is up. */
const FP={door:{open:'Fold the gimbal',close:'Unfold the gimbal',set(){}}};
FP.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,D=PI/180,root=k.group(null,0,0,0);root.scale.setScalar(.04);const movers=[];
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:0,side:T.DoubleSide,shadowSide:T.FrontSide,envMapIntensity:.45,...o});m.color.convertSRGBToLinear();return m};
 const W=mk('#77787a'),W2=mk('#6d6e71',{roughness:.8}),GREY=mk('#66686b',{roughness:.55}),SEAM='#4a4c4f',SILVER=mk('#a9acb0',{metalness:.7,roughness:.35,envMapIntensity:.8}),STEEL=mk('#8f9296',{metalness:.55,roughness:.45,envMapIntensity:.7}),BLACK=mk('#0d0e0f',{roughness:.3,envMapIntensity:.3}),GLASS=mk('#111214',{roughness:.22,envMapIntensity:.3}),DISH=mk('#1b1c1e',{roughness:.45}),SHELL=mk('#141517',{roughness:.16,envMapIntensity:.55}),HOLE='#060607',INK='#d3d6d8',RM=mk('#c81e12',{roughness:.5}),GREEN=mk('#118a2b',{emissive:new T.Color('#0f8f2a').convertSRGBToLinear(),emissiveIntensity:.55}),LIT=k.mat('#f4f7fa',{emissive:'#dfe9f5',emissiveIntensity:.8});
 const lerp=(a,b,t)=>a+(b-a)*t,G=(p,x=0,y=0,z=0)=>k.group(p,x,y,z);
 const table=(L,y)=>{const s=L[0][0]<L[L.length-1][0]?1:-1;if((y-L[0][0])*s<=0)return L[0].slice(1);for(let i=1;i<L.length;i++)if((y-L[i][0])*s<=0)return L[i].slice(1).map((v,j)=>lerp(L[i-1][j+1],v,(y-L[i-1][0])/(L[i][0]-L[i-1][0])));return L[L.length-1].slice(1)};
 const pw=(c,n)=>Math.sign(c)*Math.pow(Math.abs(c),2/n);
 /* a skin over rings of points; caps close the ends */
 const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}
  if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((q,j)=>c[j]+=q/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)r?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(v.length/3*2).fill(0),2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
 const lathe=(p,m,n=72)=>k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n),m);              /* around y */
 const line=(pts,r=.13,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.3),Math.max(24,pts.length*3),r,6,!!closed),m);
 const ext=(sh,d,m,b=.4)=>k.mesh(new T.ExtrudeGeometry(sh,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:24}).translate(0,0,b),m);
 const stad=(l,w,o=0)=>{const s=new T.Shape,r=w/2-o,h=(l-w)/2;s.moveTo(-h,-r);s.lineTo(h,-r);s.absarc(h,0,r,-PI/2,PI/2,false);s.lineTo(-h,r);s.absarc(-h,0,r,PI/2,PI*1.5,false);return s};
 const stadPts=(l,w,z)=>stad(l,w).getSpacedPoints(48).slice(0,-1).map(p=>[p.x,p.y,z]);
 const usb=(n,ink)=>{const g=new T.Group;g.add(k.ring(0,0,0,HOLE));g.clear();const o=stad(9.6,3.8),i=new T.Path(stad(8.6,2.9).getPoints(20));o.holes.push(i);g.add(ext(o,.7,STEEL,.1));put(g,ext(stad(8.6,2.9),.2,HOLE,0),0,0,.05);put(g,k.box(6.2,.8,.25,'#4d5154'),0,0,.2);if(ink){const t=k.text(ink,{h:2.1,color:'#9a9da0'});put(g,t,0,4.6,.12)}return g};

 const plane=(w,h,f,s=12,o)=>k.mesh(new T.PlaneGeometry(w,h),mk('#ffffff',{map:canvas(Math.round(w*s),Math.round(h*s),f),roughness:.35,envMapIntensity:.35,...o}));
 const HR=[[1.2,18],[-86,18],[-93.6,17.5],[-96.6,16.4],[-98.8,14.4],[-99.6,12]],hr=y=>table(HR,y)[0];
 const H=G(root);
 /* ---------- handle ---------- */
 {H.add(lathe([[0,0],[16.6,0],[16.6,1.2],[17.7,1.2],[18,.8],[18,-86],[17.85,-90],[17.5,-93.6],[17.05,-95.4],[16.4,-96.9],[15.2,-98.3],[13.6,-99.2],[11.6,-99.6],[0,-99.6]],W,96));
  put(H,k.mesh(new T.CircleGeometry(15.8,48).rotateX(-PI/2),mk(HOLE)),0,.06,0);
  H.add(line(Array.from({length:60},(_,i)=>[17.52*Math.cos(i*6*D),-93.6,17.52*Math.sin(i*6*D)]),.13,SEAM,1));
  /* slots and seams of the closed tripod */
  const shut=G(H),open=G(H);
  for(const a of [0,120,240]){shut.add(line([-93.8,-95.4,-96.9,-98.3,-99.2].map(y=>{const r=hr(y)+.05;return [r*Math.sin(a*D),y,r*Math.cos(a*D)]}).concat([[8*Math.sin(a*D),-99.65,8*Math.cos(a*D)]]),.13));
   const g=G(shut);g.rotation.y=(a+60)*D;const s=ext(stad(7,2.3),.5,HOLE,.1);const q=G(g,0,-95.7,16.9);q.rotation.x=.42;q.add(s);
   shut.add(k.mesh(new T.CylinderGeometry(17.6,16.55,3.2,20,1,true,(a+8)*D,104*D).translate(0,-95.2,0),W2))}
  k.part('tripod',shut,{zoom:9,n:[0,-.4,1],at:[0,-97,16.6]});
  /* open legs */
  const FOOT=mk('#808285');open.add(lathe([[0,-99.4],[11.5,-99.4],[11.5,-103],[9.6,-105.2],[0,-105.2]],W2));
  for(const a of [0,120,240]){const g=G(open,0,-102.2,0);g.rotation.y=(a+60)*D;const L=G(g,0,0,9);L.rotation.x=16.5*D;
   put(L,k.rbox(5,3.6,8,.8,STEEL,.2),0,-.4,0);put(L,k.rbox(14.6,7.2,38,2.4,W,.7),0,.4,5);put(L,k.rbox(10.6,.5,31,.2,FOOT,.1),0,4,8);for(let i=0;i<15;i++)put(L,k.box(.35,.12,29,'#97999c'),-4.9+i*.7,4.28,23.5);
   put(L,k.rbox(9,1.4,30,.4,mk('#5d5f62'),.2),0,-3.5,8);
   for(const x of [-3.4,3.4])put(L,k.rbox(1.7,2.6,36,.5,STEEL,.2),x,-.6,42);put(L,k.rbox(4,1,34,.3,mk('#5f6164'),.1),0,-.9,42);
   {const f=G(L,0,-1.2,76);const s=new T.Shape;s.moveTo(-9,-5.4);s.lineTo(-5.6,-7.2);s.lineTo(5.6,-7.2);s.lineTo(9,-5.4);s.lineTo(9,1);s.quadraticCurveTo(8,7,0,7.4);s.quadraticCurveTo(-8,7,-9,1);s.closePath();f.add(ext(s,11,W,1.2));const h=ext(stad(8,2.4),.3,HOLE,0);put(f,h,0,3.4,11);put(f,k.rbox(12,2,8,.6,mk('#5d5f62'),.2),0,-7.4,1.4)}}
  k.part('tripod',open,{zoom:15,n:[0,.6,1],at:[0,-108,30]});k.extra('tripod',shut,true);k.extra('tripod',open);
  /* screw thread */
  {const m=o=>{const g=new T.Group;g.rotation.x=PI/2;g.add(k.ring(6.2,3.4,.4,W2));g.add(k.ring(3.5,2.7,.6,SILVER));put(g,k.cyl(2.7,.12,HOLE),0,0,.02);put(H,g,0,o,0);k.part('mount',g,{zoom:7,n:[0,-1,.5]});return g};k.extra('tripod',m(-99.6),true);k.extra('tripod',m(-105.2))}
  /* trigger on the back */
  {const g=G(H,0,-22.8,0),v=[],ix=[],U=36,V=22,o=(u,w)=>{const x=u*8.4,y=w*9.2,q=Math.pow(Math.abs(u),3.4)+Math.pow(Math.abs(w),3.4),e=Math.pow(Math.max(0,1-q),.33),b=lerp(.5,6.9,Math.pow(Math.max(0,Math.min(1,(1.02-w)/1.45)),1.7))*(w<-.5?1-Math.pow((-.5-w)/.62,2)*.45:1);return [x,y,-Math.sqrt(324-x*x)-.05-e*b]};
   for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){const a=i/U*2*PI,r=j/V;let c=Math.cos(a),s=Math.sin(a);const m=1/Math.pow(Math.pow(Math.abs(c),3.4)+Math.pow(Math.abs(s),3.4),1/3.4);v.push(...o(c*m*r,s*m*r))}
   for(let j=0;j<V;j++)for(let i=0;i<U;i++){const q=j*(U+1)+i;ix.push(q,q+1,q+U+1,q+1,q+U+2,q+U+1)}
   const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Array(v.length/3*2).fill(0),2));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,W));
   const R=[];for(let i=0;i<72;i++){const a=i/72*2*PI,c=Math.cos(a),s=Math.sin(a),m=1/Math.pow(Math.pow(Math.abs(c),3.4)+Math.pow(Math.abs(s),3.4),1/3.4),x=c*m*8.9;R.push([x,s*m*9.7,-Math.sqrt(324-x*x)-.05])}g.add(line(R,.32,'#2a2b2d',1));
   k.part('trigger',g,{zoom:7,press:1,n:[-.25,.1,-1],at:[0,-2,-24]})}
 }
 /* ---------- SmartWheel ---------- */
 const F=G(H,0,-22.3,0);
 {const h=lathe([[18.3,1],[18.1,2.5],[17.4,8],[16.9,14],[16.7,18.6],[15.4,19.4],[0,19.4]],W,96);h.rotation.x=PI/2;F.add(h);
  /* IN port */
  {const g=G(F,17.35,0,10.7);g.rotation.y=PI/2-.11;const u=usb();u.rotation.z=PI/2;g.add(u);put(g,k.text('IN',{h:1.9,color:'#6c6f72'}),-4.6,0,.12);k.part('power-in',g,{zoom:6,n:[1,.1,.35]})}
  /* knurled wheel */
  const w=G(F,0,0,19.4);{const r=lathe([[15.2,0],[16.2,.1],[16.35,.4],[16.35,3.9],[16.5,4.1],[16.5,4.6],[16.2,4.9],[15.6,4.95]],W,96);r.rotation.x=PI/2;w.add(r);for(let i=0;i<92;i++){const a=i/92*2*PI,b=k.box(.55,.7,3.2,W);b.position.set(Math.cos(a)*16.4,Math.sin(a)*16.4,.55+1.6);b.rotation.z=a+PI/2;w.add(b)}k.part('zoom-wheel',w,{zoom:7,n:[0,-.3,1],at:[12,-12,4]})}
  const P=G(F,0,0,24.1);
  {const g=G(P),l=lathe([[15.6,.05],[15.4,.3],[6.2,.3],[5.7,0],[5.4,-1],[0,-1]],GLASS,96);l.rotation.x=PI/2;g.add(l);k.part('touch-panel',g,{zoom:7,n:[0,0,1],at:[9,-9,.5]})}
  {const g=G(P);[['AUTO',-4.65],['F',-1.55],['PF',1.55],['FPV',4.65]].forEach(([t,x],i)=>{put(g,k.cyl(.5,.06,i?mk('#4a4d50'):LIT),x,8.3,.3);put(g,k.text(t,{h:1.05,color:'#c4c8cb'}),x,6.55,.33)});k.part('mode-lights',g,{zoom:5,n:[0,0,1],at:[0,8.3,.4]})}
  const pad=(id,x,y,o)=>{const g=G(P,x,y,.31);g.add(k.cyl(2.3,.02,GLASS));put(g,o,0,0,.04);k.part(id,g,{zoom:5,press:1,n:[0,0,1]})};
  {const g=new T.Group;g.add(line(Array.from({length:19},(_,i)=>{const a=(125+i*16)*D;return [Math.cos(a)*1.15,Math.sin(a)*1.15,0]}),.13,INK));put(g,k.box(.25,1.2,.12,INK),0,.85,0);pad('power',0,-10.4,g)}
  pad('shutter',-10.4,0,k.cyl(1.05,.08,RM));
  {const g=new T.Group;for(const s of [0,PI]){const q=G(g);q.rotation.z=s;q.add(line(Array.from({length:9},(_,i)=>{const a=(28+i*14)*D;return [Math.cos(a)*1.25,Math.sin(a)*1.25,0]}),.12,INK));q.add(line([[1.82,.9,0],[1.1,.6,0],[.88,1.36,0]],.12,INK))}pad('switch',10.4,0,g)}
  {const g=G(P,0,0,-1);const l=lathe([[4.9,0],[4.6,.7],[3.9,1.4],[3.9,2.2],[4.75,2.7],[4.95,3.2],[4.95,4.2],[4.6,4.75],[4,4.7],[3.6,4.45],[0,4.4]],DISH,64);l.rotation.x=PI/2;g.add(l);k.part('joystick',g,{zoom:6,press:1,n:[0,0,1]})}
 }
 /* ---------- selfie stick ---------- */
 const stick=G(H);
 {const w=[19.2,16.9,14.9,13.2,11.8],L=40;
  w.forEach((v,i)=>{const y=i*L-1,h=L+1,r=v/2;stick.add(lathe([[r,y],[r,y+h-3.4],[r+.35,y+h-3.3],[r+.35,y+h-.4],[r,y+h],[r-1.2,y+h]],STEEL,64));if(i<4)for(const s of [1,-1]){const b=G(stick,0,y+h-11,s*(r-.1));if(s<0)b.rotation.y=PI;b.add(k.cyl(1.5,.3,SILVER));put(b,k.cyl(1.1,.05,HOLE),0,0,.28)}});
  /* bending joint at the top */
  const g=G(stick,0,200,0);for(const s of [1,-1]){put(g,k.rbox(3.4,15.2,13.4,1.1,STEEL,.4),s*6.05,7.4,-6.7);const b=G(g,s*7.75,6.4,0);b.rotation.y=s*PI/2;b.add(k.cyl(3,.35,SILVER));put(b,k.cyl(1.5,.06,HOLE,{seg:6}),0,0,.33)}
  put(g,k.rbox(8.6,13.4,11,1.2,mk('#77797d',{metalness:.5}),.4),0,7,-5.5);for(const x of [-2,2])put(g,k.box(.5,9,.2,'#3f4144'),x,8,5.6);
  k.part('stick',stick,{zoom:14,n:[-1,.1,.4],at:[-8,95,0]});k.extra('stick',stick)}

 /* ---------- gimbal ---------- */
 const PH=43*D,JY=13.5,TY=147.7;
 const gimbal=home=>{const N=G(home);
  /* pan motor */
  {const g=G(N);g.add(lathe([[0,0],[14.6,0],[17,2.4],[17.6,2.5],[18,2.9],[18,18.2],[17.7,18.7],[17.5,18.75],[17.5,19.1],[17.7,19.15],[17.5,19.9],[16.7,20.5],[15.6,20.6],[0,20.6]],W,96));
   /* neck and round block to the arm */
   const sec=(x,hw,y0,y1,e)=>Array.from({length:56},(_,i)=>{const u=i/56*2*PI;return [x,(y0+y1)/2+pw(Math.sin(u),e)*(y1-y0)/2,pw(Math.cos(u),e)*hw]});
   g.add(skin([sec(4,16,2.6,20.2,6),sec(10,15,2.7,20.9,5.4),sec(13,13.6,2.8,21.8,4.6),sec(16,11.8,2.9,23,3.6),sec(19,10.8,3,23.9,2.7),sec(22,10.5,3,24,2.1),sec(29,10.5,3,24,2)],W));
   k.part('pan-motor',g,{zoom:9,n:[-.2,.3,1],at:[0,9,17]});
   const l=G(N,0,18.95,0);l.add(k.mesh(new T.CylinderGeometry(18.02,18.02,1.1,90,1,true,135*D,270*D),GREEN));k.part('tracking-light',l,{zoom:8,n:[-.5,.4,1],at:[-6,0,17]});
   const top=G(N,0,20.62,0);top.rotation.x=-PI/2;const nf=new T.Group;put(top,nf,-1,0,0);nf.rotation.z=-PI/2;nf.add(k.text('NFC',{h:3,color:'#7b7e81'}));k.part('nfc-led',nf,{zoom:7,n:[0,1,.6]});
   const d=G(N,20.5,24.02,0);d.rotation.x=-PI/2;const p=ext(stad(2.9,1.1),.1,LIT,0);p.rotation.z=PI/2;d.add(p);k.part('nfc-led',d,{zoom:6,n:[-.4,1,.6]})}
  /* arm: turns on the round block when you fold it */
  const J=G(N,0,JY,0),V=G(J,0,-JY,0);
  const armShape=(o=0,y0=3.7,yt)=>{const s=new T.Shape,w=12.7-o,r=9-o,R=16.2-o,b=y0+o;s.moveTo(-w+r,b);s.lineTo(w-r,b);s.absarc(w-r,b+r,r,-PI/2,0,false);
   if(yt){s.lineTo(w,yt+6);s.quadraticCurveTo(w-1.4,yt,0,yt);s.quadraticCurveTo(-w+1.4,yt,-w,yt+6);s.lineTo(-w,b+r)}
   else{s.lineTo(w,TY-25);s.bezierCurveTo(w,TY-19,w-.1,TY-15,R*Math.cos(-38*D),TY+R*Math.sin(-38*D));s.absarc(0,TY,R,-38*D,218*D,false);s.bezierCurveTo(-w+.1,TY-15,-w,TY-19,-w,TY-25);s.lineTo(-w,b+r)}
   s.absarc(-w+r,b+r,r,PI,PI*1.5,false);return s};
  const slab=(s,x0,x1,m,b)=>{const g=new T.Group;g.rotation.y=PI/2;const e=ext(s,x1-x0,m,b);e.position.z=x0;g.add(e);return g};
  {const g=G(V);g.add(slab(armShape(),35,41.4,W,1));
   const ring=lathe([[10.5,0],[10.5,6.4],[9,6.6]],W,64);ring.rotation.z=-PI/2;put(g,ring,29.4,JY,0);const sm=lathe([[10.52,0],[10.52,.4]],SEAM,64);sm.rotation.z=-PI/2;put(g,sm,29,JY,0);
   for(const s of [1,-1]){put(g,k.rbox(8,1.9,2.2,.7,W,.3),29.5,JY+2.2*s,s>0?9.2:-11.2);}
   /* groove on the side of the handle */
   {const q=G(g,34.98,0,0);q.rotation.y=-PI/2;const s=new T.Shape;s.moveTo(-7,27);s.lineTo(7,27);s.lineTo(7,98);s.absarc(0,98,7,0,PI,false);s.lineTo(-7,27);q.add(k.mesh(new T.ShapeGeometry(s,24),W2));const L=[[-7,27.5]];for(let y=36;y<98;y+=8)L.push([-7,y]);for(let i=0;i<=12;i++){const a=PI-i*PI/12;L.push([7*Math.cos(a),98+7*Math.sin(a)])}for(let y=92;y>27;y-=8)L.push([7,y]);L.push([7,27.5]);q.add(line(L.map(([x,y])=>[x,y,.04]),.22,'#85888b'));
    const n=G(q,0,112,.05);n.add(k.rbox(11,8.6,.12,.5,'#a9abad',0));k.part('serial',n,{zoom:6,n:[-.4,.1,1]})}
   k.part('hinge',g,{zoom:12,n:[-.2,.1,1],at:[34,60,6]})}
  /* clear shell with the battery behind it */
  {const g=G(V);const tall=slab(armShape(.3,3.7,107),41.4,49.6,SHELL,1.6);g.add(tall);g.add(slab(armShape(.5,96),41.3,46.2,SHELL,.8));
   const face=G(g,49.64,0,0);face.rotation.y=PI/2;
   put(face,plane(20.4,75,(c,w,h)=>{c.fillStyle='#141517';c.fillRect(0,0,w,h);const q=c.createLinearGradient(0,0,w,0);q.addColorStop(0,'#1a1b1d');q.addColorStop(.3,'#2b2d2f');q.addColorStop(.75,'#222426');q.addColorStop(1,'#151618');c.fillStyle=q;c.fillRect(8,6,w-16,h-12);const s=w/20.4,X=x=>(x+10.2)*s,Y=y=>(106-y)*s;c.fillStyle='#4a4d50';const r=(x,y,a,b,e)=>{c.beginPath();c.moveTo(x+e,y);c.arcTo(x+a,y,x+a,y+b,e);c.arcTo(x+a,y+b,x,y+b,e);c.arcTo(x,y+b,x,y,e);c.arcTo(x,y,x+a,y,e);c.fill()};r(X(-6.6),Y(94.4),13.2*s,13.2*s,3.4*s);c.fillStyle='#1b1c1e';c.beginPath();c.arc(X(0),Y(87.8),5.4*s,0,7);c.fill();c.fillStyle='#c9ccce';c.beginPath();[[1,91.4],[-2.6,87.2],[-.3,87.2],[-1,84.2],[2.7,88.5],[.3,88.5]].forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](X(x),Y(y)));c.fill();c.save();c.translate(X(4),Y(35.6));c.rotate(-PI/2);c.fillStyle='#a9acaf';c.font=`600 ${3.7*s}px "Barlow Semi Condensed",Arial,sans-serif`;c.textBaseline='middle';c.fillText('Insta360 Flow Pro',0,0,33*s);c.restore()},14),0,68.5,0);
   /* window with electronics: only an impression */
   const e=G(g,46.24,0,0);e.rotation.y=PI/2;put(e,plane(15.6,17,(c,w,h)=>{c.fillStyle='#141517';c.fillRect(0,0,w,h);c.fillStyle='#232527';c.fillRect(w*.3,h*.42,w*.38,w*.38);c.fillStyle='#8a7a55';for(let i=0;i<7;i++)c.fillRect(w*.1,h*(.3+i*.09),w*.035,h*.04);c.fillStyle='#9a9c9e';for(let i=0;i<4;i++)c.fillRect(w*(.35+i*.09),h*.9,w*.06,h*.05);c.fillRect(w*.82,h*.5,w*.1,h*.12);c.strokeStyle='#4c4f52';c.lineWidth=3;c.strokeRect(w*.2,h*.08,w*.6,h*.2)},14),0,120.5,0);
   /* dome */
   const dm=lathe([[16,0],[15.9,2],[15.2,3.9],[13.6,5.2],[11,6],[7,6.4],[0,6.5]],SHELL,72);dm.rotation.z=-PI/2;put(g,dm,45,TY,0);const o=G(g,51.54,TY,0);o.rotation.y=PI/2;put(o,k.mesh(new T.RingGeometry(3.1,4.4,48),mk('#5d1214')),0,0,0);put(o,k.mesh(new T.CircleGeometry(3.1,40),mk('#08090a')),0,0,0);for(let i=0;i<9;i++){const a=(i*40+20)*D;put(o,k.box(.35,2.6,.04,'#34373a'),Math.cos(a)*6.2,Math.sin(a)*6.2,-.1).rotation.z=a+PI/2}
   k.part('battery',g,{zoom:12,n:[1,.1,-.2],at:[50,70,0]});
   /* cold shoe */
   const c=G(V,49.7,0,0);c.rotation.y=PI/2;const doorS=(o=0)=>{const s=new T.Shape,w=10.9-o,b=4.9+o,t=29.4-o,r=6.6-o;s.moveTo(-w+r,b);s.lineTo(w-r,b);s.absarc(w-r,b+r,r,-PI/2,0,false);s.lineTo(w,t-1.4);s.quadraticCurveTo(w,t,w-1.4,t);s.lineTo(-w+1.4,t);s.quadraticCurveTo(-w,t,-w,t-1.4);s.lineTo(-w,b+r);s.absarc(-w+r,b+r,r,PI,PI*1.5,false);return s};
   const lid=mk('#1d1f21',{roughness:.12,envMapIntensity:.7}),out=doorS().getSpacedPoints(60).map(p=>[p.x,p.y,.42]);
   {const d=G(c);d.add(ext(doorS(),.4,lid,.12));d.add(line(out,.16,'#515457',1));k.part('cold-shoe',d,{zoom:7,n:[0,.1,1],at:[0,17,.5]});k.extra('shoe',d,true)}
   {const d=G(c);d.add(k.mesh(new T.ShapeGeometry(doorS(),16).translate(0,0,.05),mk('#050506')));d.add(line(out.map(([x,y])=>[x,y,.1]),.2,'#5a5d60',1));
    /* rails of the shoe */
    put(d,k.rbox(17.8,20,.3,.5,mk('#2b2d2f'),0),0,17.4,.06);put(d,k.box(17.6,1.2,.7,STEEL),0,28,.5);put(d,k.box(8,1.6,.7,STEEL),0,26.8,.5);put(d,k.rbox(15.4,5,.7,.5,STEEL,.1),0,8.8,.1);put(d,k.box(8.4,1.4,.7,STEEL),0,11.9,.5);put(d,k.box(6,.8,.5,SILVER),0,6.8,.9);
    /* open door, hinged on its long side */
    const h=G(d,11.4,0,.4);for(const y of [9.6,25.4])put(h,k.rbox(3,1.6,1,.4,STEEL,.1),0,y,0);const q=G(h,1.2,0,.4);q.rotation.y=-20*D;const l=ext(doorS(),.9,lid,.2);l.position.x=10.9;q.add(l);k.part('cold-shoe',d,{zoom:8,n:[0,.1,1],at:[0,17,1]});k.extra('shoe',d)}}
  /* turning half: tilt motor, roll motor */
  const S=G(V,0,TY,0);
  {const g=G(S),A=[34.6,0,0],C=[-4.6,8.3,-13.1],q=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),wx=[Math.cos(PH),0,Math.sin(PH)],wz=[-Math.sin(PH),0,Math.cos(PH)],R=[];
   const rg=(c,v,hh,hd,e)=>Array.from({length:64},(_,i)=>{const u=i/64*2*PI,a=pw(Math.sin(u),e)*hh,b=pw(Math.cos(u),e)*hd;return [c[0]+v[0]*b,c[1]+v[1]*b+a,c[2]+v[2]*b]});
   const sm=t=>t*t*(3-2*t);R.push(rg(A,[0,0,1],14.6,14.6,2));for(let i=0;i<=16;i++){const t=.02+i/16*.98,e=sm(t),v=[wz[0]*e,0,lerp(1,wz[2],e)],l=Math.hypot(...v),c=q(A,C,t);R.push(rg(c,v.map(n=>n/l),lerp(15.8,15.6,t),lerp(15.8,7.2,Math.pow(e,.8)),lerp(2,2.6,e)))}
   for(let i=1;i<=12;i++){const s=i/12*.985,h=Math.sqrt(1-s*s);R.push(rg(C.map((v,j)=>v-wx[j]*s*15.4),wz,15.6*h,7.2*Math.pow(h,.45),2.6-.2*s))}g.add(skin(R,W));
   const sm1=lathe([[15.86,0],[15.86,.45]],SEAM,72);sm1.rotation.z=-PI/2;put(g,sm1,33.4,0,0);
   const st=lathe([[15.9,0],[15.9,1.6],[14,1.7]],W,72);st.rotation.z=-PI/2;put(g,st,33.8,0,0);
   k.part('tilt-motor',g,{zoom:10,n:[.4,.2,1],at:[20,5,14]});
   /* E: parallel to the phone */
   const E=G(S,...C);E.rotation.y=-PH;const cyl=(p,m)=>{const l=lathe(p,m,96);l.rotation.x=PI/2;return l};
   {const b=G(E);b.add(cyl([[0,-6.6],[12,-6.6],[14.6,-5.6],[15.8,-3],[15.8,8]],W));
    /* panel on the back */
    {const s=new T.Shape;s.absellipse(0,0,10.4,13.6,0,2*PI);const p=G(b,-1.5,0,-7.1);p.rotation.y=PI;p.add(ext(s,.5,W,.2));p.add(line(s.getSpacedPoints(60).slice(0,-1).map(v=>[v.x,v.y,.36]),.13,SEAM,1));put(p,k.rbox(1.7,6.4,.9,.7,W,.2),7.6,-.5,.5)}
    k.part('tilt-motor',b,{zoom:10,n:[-.4,.1,-1],at:[0,0,-8]});
    /* OUT port under the motor */
    const u=G(S,...q(A,C,.52));u.rotation.y=-PH*.62;const w=G(u,0,-15.4,2.4);w.rotation.x=PI/2-.38;const o=usb('OUT');o.rotation.z=.1;w.add(o);k.part('power-out',w,{zoom:6,n:[0,-.8,.7]})}
   const O=G(E);
   {const b=G(O);b.add(cyl([[15.7,8.1],[15.4,8.2],[15.4,8.6],[15.7,8.7]],'#6b6d70'));b.add(cyl([[15.6,8.7],[15.9,8.9],[15.9,11.4],[15.6,11.9],[14.8,12.1]],W));b.add(cyl([[14.8,12.1],[14.6,12.4],[13.8,12.4],[13.6,12.2],[0,12.2]],STEEL));k.part('roll-motor',b,{zoom:9,n:[-.4,0,1],at:[-9,-9,12]});
    const n=G(O),s=new T.Shape,r1=16.6,r0=13.4,h=20*D;s.absarc(0,0,r1,PI/2-h,PI/2+h,false);s.absarc(0,0,r0,PI/2+h,PI/2-h,true);put(n,ext(s,2.2,W2,.4),0,0,11.7);k.part('align',n,{zoom:6,n:[0,.3,1],at:[0,15,14]})}
   /* phone clamp */
   {const c=G(O,0,0,13.9),pl=k.mat('#b4b7ba',{metalness:.45,roughness:.4});const ov=(a,b)=>{const s=new T.Shape,r=a;s.moveTo(-a,-(b-r));s.absarc(0,-(b-r),r,PI,2*PI,false);s.absarc(0,b-r,r,0,PI,false);s.closePath();return s};
    put(c,ext(ov(16.4,19.4),3.4,GREY,.8),0,0,0);put(c,ext(ov(14.2,17),.6,mk('#85888b',{roughness:.9}),.2),0,0,3.2);
    for(const s of [1,-1]){const a=G(c);a.rotation.z=s>0?0:PI;put(a,k.rbox(15,20,1.4,.3,pl,.15),0,23,1);for(const x of [-6,6])put(a,k.box(.3,18,.08,'#85888b'),x,24,2.42);for(const [x,l] of [[-3.6,3],[3.6,3]])put(a,ext(stad(l,1.4),.12,HOLE,0),x,25.4,2.4).rotation.z=PI/2;put(a,ext(stad(4,1.5),.12,HOLE,0),0,29.4,2.4);
     put(a,k.rbox(15,1.4,9.4,.3,pl,.15),0,32.9,1);const e=G(a,0,35.2,0);{const w=new T.Shape,X=16.6;w.moveTo(-X,8.6);w.quadraticCurveTo(-X,3.6,-11,3);w.lineTo(11,3);w.quadraticCurveTo(X,3.6,X,8.6);w.lineTo(X,10.6);w.lineTo(-X,10.6);w.closePath();const m=ext(w,3,pl,.5);m.rotation.x=PI/2;m.position.y=.4;e.add(m)}put(e,k.rbox(32.4,1.6,2.6,.5,pl,.2),0,-2.9,9);put(e,k.rbox(28,.8,2,.3,mk('#85888b',{roughness:.9}),.1),0,-3.9,9.2)}
    k.part('clamp',c,{zoom:13,n:[0,.2,1],at:[0,0,5]});k.extra('clamp',c)}}
  const cl=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
  movers.push(t=>{N.rotation.y=PH-133*D*cl(t,0,.45);J.rotation.x=PI*cl(t,.3,.95);S.rotation.x=-PI/2*cl(t,.35,1)})};
 const low=G(H);gimbal(low);k.extra('stick',low,true);const high=G(H,0,215,0);gimbal(high);k.extra('stick',high);
 FP.door.set=t=>movers.forEach(f=>f(t));FP.door.set(0)};
