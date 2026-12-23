/* Insta360 Flow 2 Pro, 3D model. Scale: 0.04 unit per mm.
   Official sizes: folded 97.9 x 178.4 x 36.7 mm, unfolded 121.1 x 282.1 x 54 mm, selfie stick 210 mm, tripod 94 mm long and 204 mm wide when open.
   Outlines are measured from the front, side and back drawings in the manual (pages 3 and 4 of the PDF), the folded pose from pages 4 and 5.
   Handle: mm, y = 0 at the joint with the pan motor, y down the handle is negative, +z the side with the buttons, x to the right seen from the front.
   Gimbal: the same, but its axis leans 9.4 degrees to the front, as in the side drawing. */
const F2={door:{open:'Fold the gimbal',close:'Unfold the gimbal',set(){}}};
F2.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,D=PI/180,root=k.group(null,0,0,0);root.scale.setScalar(.04);const movers=[];
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:0,side:T.DoubleSide,shadowSide:T.FrontSide,envMapIntensity:.45,...o});m.color.convertSRGBToLinear();return m};
 const W=mk('#cbccce'),W2=mk('#c0c1c4',{roughness:.8}),GREY=mk('#a9acaf',{roughness:.5}),SEAM='#8b8e91',SILVER=mk('#b9bcbf',{metalness:.75,roughness:.32,envMapIntensity:.8}),STEEL=mk('#a4a7aa',{metalness:.6,roughness:.45,envMapIntensity:.7}),BLACK=mk('#0d0e0f',{roughness:.3,envMapIntensity:.3}),GLASS=mk('#111214',{roughness:.22,envMapIntensity:.3}),DISH=mk('#1b1c1e',{roughness:.45}),HOLE='#060607',RED='#e8402c',INK='#d3d6d8',RM=mk('#c81e12',{roughness:.5}),GREEN=mk('#118a2b',{emissive:new T.Color('#0f8f2a').convertSRGBToLinear(),emissiveIntensity:.55}),LIT=k.mat('#f4f7fa',{emissive:'#dfe9f5',emissiveIntensity:.8});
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

 /* ---------- handle ---------- y: front, back, half width, roundness */
 const HD=[[0,17.6,18.3,18.3,2],[-6,17.7,20.9,18.35,2.1],[-12,17.8,22.6,18.4,2.2],[-20,17.8,23.7,18.4,2.2],[-27,17.8,24.4,18.4,2.2],[-34,17.8,25.5,18.35,2.2],[-37,17.8,25.9,18.3,2.2],[-39,17.8,25.4,18.3,2.2],[-40.6,17.8,23.6,18.3,2.2],[-42.4,17.8,20.8,18.25,2.25],[-45,17.8,18.5,18.2,2.3],[-49,17.8,17.3,18.2,2.3],[-60,17.8,17,18.1,2.3],[-88,18,17.6,17.9,2.3],[-118,18.1,17,17.75,2.3],[-129.5,18.1,16.7,17.7,2.3],[-133,18,16.6,17.6,2.3],[-136,17.4,16.1,17.1,2.3],[-138.2,16.4,15.2,16.2,2.25],[-139.4,14.8,13.8,14.8,2.2]];
 const ring=(y,o=0,n=96)=>{const [f,b,w,e]=table(HD,y);return Array.from({length:n},(_,i)=>{const a=i/n*2*PI,c=pw(Math.cos(a),e);return [pw(Math.sin(a),e)*(w+o),y,c>0?c*(f+o):c*(b+o)]})};
 const at=(y,z,s,o=0)=>{const [f,b,w,e]=table(HD,y),Z=z>0?f+o:b+o;return [s*(w+o)*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(z)/Z),e)),1/e),y,z]};
 const H=G(root);
 {const R=[];for(let y=0;y>-139.4;y-=y<-34&&y>-50||y<-130?.6:2)R.push(ring(y));R.push(ring(-139.4));H.add(skin(R,W));
  /* rim at the top, seen when the stick is out */
  H.add(lathe([[18.3,0],[17.9,.4],[17.2,.4],[16.9,0],[16.9,-1.4],[0,-1.4]],W2));put(H,lathe([[13,0],[12.6,.05],[0,.05]],HOLE),0,-1.38,0);
  for(const s of [1,-1])H.add(line([[-.3,0],[-12,-.4],[-19,-2.4],[-24,-3.4],[-30,-2.6],[-38,-1.1],[-49,.2],[-70,.5],[-100,.8],[-129.4,1]].map(([y,z])=>at(y,z,s,.02)),.14));
  H.add(line(ring(-129.5,.03,64),.14,SEAM,1));
  /* soft panel in the hollow at the back */
  {const E=[[-38.6,-24.5],[-39,-19],[-40,-13],[-42.4,-8],[-46,-4.8],[-51,-3.4],[-58,-3.1],[-90,-2.9],[-112,-2.8],[-118,-3.4],[-122.5,-5.6],[-125.6,-9.4],[-127,-13],[-127.4,-16.6]],zt=y=>table(E,y)[0],o=.22,g=new T.Group;
   for(const s of [1,-1]){const v=[],ix=[],n=20,ys=[];for(let y=-41;y>-127.2;y-=y>-52||y<-116?.8:4)ys.push(y);ys.push(-127.3);ys.forEach(y=>{const [f,b,w,e]=table(HD,y),a0=Math.asin(Math.min(1,Math.pow(Math.min(1,-zt(y)/(b+o)),e/2)));for(let i=0;i<=n;i++){const a=lerp(a0,PI/2,i/n);v.push(s*pw(Math.cos(a),e)*(w+o),y,-pw(Math.sin(a),e)*(b+o))}});
    for(let r=0;r<ys.length-1;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Array(v.length/3*2).fill(0),2));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,W2));
    g.add(line(E.map(([y,z])=>at(y,z,s,.12)),.26,'#9b9ea1'))}H.add(g)}
  /* slot at the back that takes the hook of the folded arm */
  {const g=G(H,0,-8.6,-21.6);g.rotation.y=PI;g.rotation.x=0;g.add(ext(stad(8.4,2.6),1.2,mk('#bfc1c3'),.3));g.children[0].rotation.z=PI/2;put(g,ext(stad(4.2,1.5),.2,'#6f7275',0),0,1.4,1.2).rotation.z=PI/2}
  /* trigger */
  {const g=G(H,0,-21.5,-23.1);g.rotation.y=PI;const f=new T.Group;const s=stad(21,10.6),q=ext(s,1.2,mk('#b3b5b8'),.2);q.rotation.z=PI/2;f.add(q);const c=new T.Group,n=ext(stad(18.6,8.8),2.6,W,1);n.rotation.z=PI/2;c.add(n);for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<11)put(c,k.box(.62,.62,.35,'#c3c5c7'),x*.98,-4.4+y*.98,2.5);c.rotation.x=-.12;f.add(c);f.rotation.x=.045;g.add(f);k.part('trigger',g,{zoom:7,press:1,n:[-.25,.1,-1],at:[0,-22,-26]})}
  /* IN port on the right side */
  {const p=at(-24.1,10.4,1,.05),g=G(H,19.05,-24.1,9.6);g.rotation.y=PI/2-.12;const u=usb();u.rotation.z=PI/2;g.add(u);put(g,k.text('IN',{h:1.9,color:'#96999c'}),-4.4,0,.25);k.part('power-in',g,{zoom:6,n:[1,.1,.35]})}
 }
 /* housing below the wheel, zoom wheel and panel */
 const F=G(H,0,-24.1,0);
 {const h=lathe([[19.05,2],[19.05,8],[18.9,13],[18.5,16.5],[17.7,18.6],[16.6,19.2]],W,96);h.rotation.x=PI/2;F.add(h);
  const w=G(F,0,0,19.2);{const r=lathe([[16.6,0],[17.6,.1],[17.75,.5],[17.6,4.1],[17.35,4.6],[17,4.75],[16.4,4.75]],W,96);r.rotation.x=PI/2;w.add(r);for(let i=0;i<84;i++){const a=i/84*2*PI,b=k.box(.62,.75,3.2,W);b.position.set(Math.cos(a)*17.8,Math.sin(a)*17.8,.7);b.rotation.z=a+PI/2;w.add(b)}k.part('zoom-wheel',w,{zoom:7,n:[0,-.3,1],at:[13,-13,4]})}
  /* power sign at the bottom of the housing */
  {const g=G(F,0,-19.1,13.5);g.rotation.x=PI/2;const c=[];for(let i=0;i<=20;i++){const a=(-60+i*15)*D+0;c.push([Math.cos(a+PI*0)*1.1,Math.sin(a)*1.1,.02])}g.add(line(Array.from({length:19},(_,i)=>{const a=(125+i*16)*D;return [Math.cos(a)*1.15,Math.sin(a)*1.15,.03]}),.1,'#85888b'));put(g,k.box(.2,1.1,.12,'#85888b'),0,.85,0)}
  const P=G(F,0,0,23.4),disc=(r,z,m)=>put(P,k.cyl(r,.3,m,{seg:96}),0,0,z);
  {const g=new T.Group;put(P,g);const l=lathe([[16.5,.2],[16.4,.62],[16,.75],[10.9,.75],[10.4,.6],[7.4,.05],[7,-.4],[0,-.4]],GLASS,96);l.rotation.x=PI/2;g.add(l);k.part('touch-panel',g,{zoom:7,n:[0,0,1],at:[9.4,9.4,1]})}
  const arc=(a,m)=>{const g=new T.Group,L=24;put(g,k.mesh(new T.RingGeometry(10.35,10.85,L,1,(a-30)*D,60*D),m),0,0,.82);return g};
  {const g=G(P);for(const [t,x,y,a] of [['AUTO',0,8.75,90],['F',8.9,0,0],['PF',0,-8.75,-90],['FPV',-8.5,0,180]]){g.add(arc(a,t=='AUTO'?LIT:mk('#3a3d40')));put(g,k.text(t,{h:1.25,color:t=='AUTO'?'#c4c8cb':'#85898c'}),x,y,.42)}k.part('mode-lights',g,{zoom:6,n:[0,0,1],at:[0,10.6,1]})}
  const pad=(id,x,y,o)=>{const g=G(P,x,y,.76);g.add(k.cyl(2.45,.03,GLASS));g.add(o);o.position.z=.05;k.part(id,g,{zoom:5,press:1,n:[0,0,1]})};
  pad('c-button',0,13.5,k.text('C',{h:2.6,color:INK}));pad('power',0,-13.5,k.text('M',{h:2.6,color:INK}));pad('shutter',-13.5,0,k.cyl(1.05,.08,RM));
  {const g=new T.Group;for(const s of [0,PI]){const q=G(g);q.rotation.z=s;q.add(line(Array.from({length:9},(_,i)=>{const a=(28+i*14)*D;return [Math.cos(a)*1.35,Math.sin(a)*1.35,0]}),.13,INK));q.add(line([[1.95,.95,0],[1.19,.63,0],[.95,1.45,0]],.13,INK))}pad('switch',13.5,0,g)}
  {const g=G(P,0,0,-.4);const l=lathe([[6.3,0],[6.3,.5],[5.9,1.4],[5.5,2.4],[5.6,2.9],[5.4,3.25],[0,3.25]],DISH,64);l.rotation.x=PI/2;g.add(l);const n=canvas(256,256,(c,w)=>{c.fillStyle='#2a2b2d';c.fillRect(0,0,w,w);c.fillStyle='#5a5d60';for(let i=0;i<14;i++)for(let j=0;j<14;j++)c.fillRect(14+i*17,14+j*17,8,8)});put(g,k.mesh(new T.CircleGeometry(4.6,48),mk('#ffffff',{map:n,roughness:.7})),0,0,3.3);k.part('joystick',g,{zoom:6,press:1,n:[0,0,1]})}
 }
 /* ---------- bottom: thread, closed tripod, open tripod ---------- */
 {const g=G(H,0,-139.4,0);g.rotation.x=PI/2;g.add(k.ring(4.6,3.1,.45,W2));g.add(k.ring(3.15,2.55,.5,SILVER));put(g,k.cyl(2.55,.1,HOLE),0,0,.02);k.part('mount',g,{zoom:7,n:[0,-1,.55]});
  /* a point on the handle, x mm beside the direction a */
  const spot=(a,x,y,o)=>{const R=ring(y,o,720),s=Math.sin(a*D),c=Math.cos(a*D);let b=null,m=9;for(const p of R){const t=p[0]*c-p[2]*s,d=p[0]*s+p[2]*c,e=Math.abs(t-x);if(d>0&&e<m){m=e;b=p}}return b};
  const patch=(a,y0,y1,o,m,n=14,h=10)=>{const v=[],ix=[];for(let j=0;j<=h;j++)for(let i=0;i<=n;i++)v.push(...spot(a,lerp(-5.5,5.5,i/n),lerp(y0,y1,j/h),o));for(let j=0;j<h;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i;ix.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(v.length/3*2).fill(0),2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
  const shut=G(H),open=G(H),FOOT=mk('#bcbec1');
  for(const a of [0,120,-120]){shut.add(patch(a,-134,-139.3,.22,FOOT));shut.add(patch(a,-132.8,-134,.12,'#8f9295',14,2));
   shut.add(line([[-5.5,-139.3],[-5.5,-136],[-5.5,-133.4],[-4.9,-132.8],[0,-132.8],[4.9,-132.8],[5.5,-133.4],[5.5,-136],[5.5,-139.3]].map(([x,y])=>spot(a,x,y,.2)),.13));
   open.add(patch(a,-132.8,-139.3,.15,HOLE));const g=G(open,0,-137.2,0);g.rotation.y=a*D;const L=G(g,0,0,12);L.rotation.x=6*D;put(L,k.rbox(10.4,4,88,.7,STEEL,.2),0,0,0);for(const x of [-3.2,3.2])put(L,k.rbox(1.2,.4,86,.1,'#6f7275',0),x,2,1);put(L,k.rbox(2.6,.6,86,.2,SILVER,0),0,2,1);put(L,k.rbox(11,5.2,5,1.4,GREY,.5),0,-.2,85.4)}
  k.part('tripod',shut,{zoom:9,n:[0,-.4,1],at:[0,-136,17]});k.part('tripod',open,{zoom:14,n:[0,.6,1],at:[0,-144,60]});k.extra('tripod',shut,true);k.extra('tripod',open)}

 /* ---------- selfie stick ---------- */
 const stick=G(H);
 {const w=[20.7,18.7,17,15.3,13.5],L=38,sq=(w,y,o=0)=>Array.from({length:56},(_,i)=>{const a=i/56*2*PI,r=w/2+o;return [pw(Math.sin(a),2.35)*r,y,pw(Math.cos(a),2.35)*r]});
  w.forEach((v,i)=>{const y=i*L-1,h=L+1;stick.add(skin([sq(v,y),sq(v,y+h-2.2),sq(v,y+h-2.1,.3),sq(v,y+h-.3,.3),sq(v,y+h,-.2)],STEEL));if(i<4)for(const s of [1,-1]){const b=G(stick,s*(v/2-.05),y+h-10,0);b.rotation.y=s*PI/2;b.add(k.cyl(1.5,.25,SILVER));put(b,k.box(2.4,.28,.06,'#5c5f62'),0,0,.24).rotation.z=.5}
   for(const x of [-2.4,2.4])stick.add(line([[x,y+1,-v/2-.02],[x,y+h-2.4,-v/2-.02]],.12,'#7a7d80'))});
  for(const y of [178,184])put(stick,k.cyl(.7,.1,'#5c5f62'),0,y,-6.8).rotation.y=PI;
  stick.add(lathe([[0,189],[7.6,189],[7.7,189.3],[7.7,192.4],[7.4,192.8],[0,192.8]],W2));stick.add(lathe([[0,192.8],[6.6,192.8],[6.6,195],[0,195]],STEEL));
  for(const s of [1,-1]){put(stick,k.rbox(3.9,14.2,15,1.2,STEEL,.4),s*6.7,202,-7.5);const b=G(stick,s*8.65,202,1);b.rotation.y=s*PI/2;b.add(k.cyl(3.6,.4,SILVER));put(b,k.cyl(1.7,.06,HOLE,{seg:6}),0,0,.38)}put(stick,k.rbox(9,13,12,1.5,mk('#85888b',{metalness:.5}),.4),0,202.4,-6);
  k.part('stick',stick,{zoom:14,n:[-1,.1,.4],at:[-9,95,0]});k.extra('stick',stick)}

 /* ---------- gimbal ---------- drawn in the unfolded pose, then moved by its joints */
 const A=[69,21.3],B=[73.8,26.5],C=[71.9,64.3],AN=145.1*D;
 const gimbal=home=>{const P=G(home);P.rotation.x=9.4*D;const N=G(P);
  /* pan motor */
  {const g=G(N);g.add(lathe([[0,-.4],[16.4,-.4],[16.6,.1],[18.2,.5],[18.35,1],[18.35,16.6],[18.1,18],[17.3,19],[16.4,19.3],[0,19.3]],W,96));g.add(line(Array.from({length:60},(_,i)=>[15.7*Math.cos(i*6*D),19.32,15.7*Math.sin(i*6*D)]),.11,SEAM,1));put(g,lathe([[17.4,0],[17.4,.35]],HOLE),0,.05,0);k.part('pan-motor',g,{zoom:9,n:[-.4,.2,1],at:[-8,8,17]});
   const l=k.mesh(new T.CylinderGeometry(18.45,18.45,1.5,90,1,true,(90+46)*D,268*D),GREEN);const q=G(N,0,16.1,0);q.add(l);k.part('tracking-light',q,{zoom:8,n:[0,.3,1],at:[0,16.1,18.5]});
   const t=k.face(N,'top',0,19.36,0),nf=k.text('NFC',{h:3.2,color:'#a2a5a8'});put(t,nf,-2,0,0);const d=new T.Group;d.add(k.cyl(.55,.12,LIT));put(t,d,12.6,0,0);k.part('nfc-led',d,{zoom:6,n:[0,-1,.8]});k.part('nfc-led',nf,{zoom:6,n:[0,-1,.8]})}
  /* lower arm */
  const a=14.8*D,sec=(s,hy,hz,e,c=[13,10.6])=>Array.from({length:48},(_,i)=>{const u=i/48*2*PI,y=pw(Math.sin(u),e)*hy,z=pw(Math.cos(u),e)*hz;return [c[0]+s*Math.cos(a)-y*Math.sin(a),c[1]-1.6+s*Math.sin(a)+y*Math.cos(a),z]});
  {const g=G(N);g.add(skin([sec(-6,6.3,10.5,4),sec(4,6.3,10.3,4),sec(8,6.3,9.8,4),sec(47.5,6.2,9.5,4),sec(50,5.6,9.3,4)],W));k.part('hinge',g,{zoom:11,n:[0,.3,1],at:[42,18,10]})}
  /* hinge block with two pivots */
  const M=G(N,A[0],A[1],0),mid=G(M,2.4,2.6,0);mid.rotation.z=47*D;
  {const g=G(mid);put(g,ext(stad(17,10.4),20.6,SILVER,.5),0,0,-10.3);for(const s of [1,-1]){const c=G(g,0,0,s*10.5);if(s<0)c.rotation.y=PI;c.add(ext(stad(18.6,11.6),3.8,BLACK,.7));c.add(line(stadPts(15.4,8.4,3.82),.2,'#c9ccce',1));const m=s>0?-1:1;put(c,k.cyl(1.35,.12,RM),m*4.1,0,3.8);put(c,k.rbox(2.6,.8,.1,.35,INK,0),-m*3.6,0,3.8)}k.part('hinge',g,{zoom:7,n:[0,0,1],at:[0,0,15]})}
  const U=G(M,B[0]-A[0],B[1]-A[1],0),V=G(U,-B[0],-B[1],0);
  /* upper arm and fixed half of the tilt motor */
  {const g=G(V),n1=[Math.cos(AN),Math.sin(AN)],X=v=>(v/3-182)*.275,Y=v=>(541-v/3)*.275;
   const rg=(c,dir,r,rz=r,e=2)=>Array.from({length:60},(_,i)=>{const u=i/60*2*PI,p=pw(Math.sin(u),e)*r,z=pw(Math.cos(u),e)*rz;return [c[0]+dir[0]*p,c[1]+dir[1]*p,z]});
   const f1=[-Math.sin(AN),Math.cos(AN)],W0=[X(1500),Y(948)],f2=[Math.sin(-11*D)*-1,Math.cos(11*D)].map((v,i)=>i?-v:-v),cup=[];for(let i=0;i<=10;i++){const t=i/10,q=t*t*.35+t*.65,c=[lerp(C[0]-n1[0]*.3,W0[0],t),lerp(C[1]-n1[1]*.3,W0[1],t)],d=[lerp(f1[0],f2[0],t),lerp(f1[1],f2[1],t)],l=Math.hypot(...d);cup.push(rg(c,d.map(v=>v/l),lerp(17,14.4,q*q),lerp(17,14.4,q*q)))}
   g.add(skin(cup,W));{const q=[-.6,-1.2].map(o=>rg([C[0]+n1[0]*(o+1.4),C[1]+n1[1]*(o+1.4)],f1,16.2));g.add(skin(q,'#6f7275'))}
   const nk=[[1310,1335,8,7,9.4],[1318,1290,9,8,9.6],[1334,1210,15,8,9.6],[1356,1130,17,8.4,10],[1371,1060,20,8.5,11],[1390,990,24,9,12.6],[1398,930,30,8,13],[1398,880,34,6,11]].map(([x,y,an,hw,hz])=>rg([X(x),Y(y)],[Math.cos(-an*D),Math.sin(-an*D)],hw,hz,3.4));g.add(skin(nk,W));
   /* clear cover at the end of the motor */
   const w=G(g,W0[0],W0[1],0);w.rotation.z=-11*D;const y=G(w);y.rotation.y=PI/2;y.add(k.ring(12.9,11.9,.55,BLACK));const tx=canvas(256,256,(c,s)=>{c.fillStyle='#0b0c0d';c.fillRect(0,0,s,s);c.translate(s/2,s/2);c.strokeStyle='#34383b';c.lineWidth=10;for(let i=0;i<9;i++){c.rotate(2*PI/9);c.beginPath();c.moveTo(0,46);c.lineTo(0,104);c.stroke()}c.strokeStyle='#26292b';c.lineWidth=6;c.beginPath();c.arc(0,0,42,0,7);c.stroke();c.beginPath();c.arc(0,0,112,0,7);c.stroke()});y.add(put(y,k.mesh(new T.CircleGeometry(12,64),mk('#ffffff',{map:tx,roughness:.2,envMapIntensity:.4})),0,0,.42));
   k.part('tilt-motor',g,{zoom:10,n:[.8,.2,1],at:[C[0]+3,C[1]-3,16.4]});
   /* label with name and serial number */
   const l=G(V,X(1354),Y(1180),10.1);l.rotation.z=-16*D;l.rotation.x=-.06;l.add(k.rbox(11,8.4,.12,.5,'#eeeff0',0));put(l,k.box(3.4,3.4,.05,'#5b5e61'),3.2,.4,.1);for(let i=0;i<3;i++)put(l,k.box(5,.5,.05,'#8b8e91'),-2.6,1.6-i*1.3,.1);k.part('serial',l,{zoom:6,n:[0,0,1]})}
  /* turning half of the tilt motor with the long arm */
  const Q=G(V,C[0],C[1],0);Q.rotation.z=AN;const S=G(Q);
  {const g=G(S),L=[[.7,16.7,16.7,2,2],[1.1,17,17,2,2],[13.8,17,17,2,2],[15.4,16.5,16.4,2,2],[17,15.4,15,2.05,2],[18.6,14.1,13.2,2.1,2],[20.5,12.6,11,2.2,2],[22.5,11.2,8.9,2.4,2],[24.5,10.5,7.4,2.7,2],[27,10.2,6.4,3.2,2],[31,10.15,6,3.6,2],[84,10.15,6,3.6,2],[89,10.7,6,3.4,2],[93,12.4,6,3,2],[96,14.4,6,2.8,2],[99,15.5,5.8,2.5,2]],R=[];
   for(let s=.7;s<99;s+=s>13&&s<30||s<1.2?.5:3){const [hy,hz,e]=table(L,s);R.push(Array.from({length:72},(_,i)=>{const u=i/72*2*PI;return [s,pw(Math.sin(u),e)*hy,pw(Math.cos(u),e)*hz]}))}g.add(skin(R,W));
   g.add(line(Array.from({length:25},(_,i)=>{const t=-1+i/12;const q=27.2+Math.pow(Math.abs(t),2.6)*5.6,y=t*9.9,[hy,hz,e]=table(L,q);return [q,y,hz*Math.pow(1-Math.pow(Math.abs(y)/hy,e),1/e)+.03]}),.2,'#9b9ea1'));
   {const p=[];for(let i=0;i<=16;i++){const u=PI/2+i*PI/16;p.push([37+Math.cos(u)*5.6,Math.sin(u)*5.6,6.03])}for(let s=40;s<=86;s+=6)p.push([s,-5.6,6.03]);p.push([88,-4.6,6.03],[88,4.6,6.03]);for(let s=86;s>=40;s-=6)p.push([s,5.6,6.03]);g.add(line(p,.12,'#b4b6b9',1))}
   /* hook that drops into the handle */
   put(g,k.rbox(7.5,3.2,3,1,W,.4),7,0,-19.4);
   /* clear strip on the back with the light line */
   const b=G(g,0,0,-6);b.rotation.x=PI;{const s=new T.Shape;s.moveTo(91,-7);s.lineTo(34,-7);s.absarc(34,0,7,-PI/2,-PI*1.5,true);s.lineTo(91,7);b.add(ext(s,.75,BLACK,.25));const o=k.mesh(new T.PlaneGeometry(52,11),mk('#ffffff',{map:canvas(1040,220,(c,w,h)=>{c.fillStyle='#0c0d0e';c.fillRect(0,0,w,h);c.fillStyle='#17191b';c.fillRect(60,24,300,60);c.fillRect(420,130,260,64);c.fillRect(740,20,230,180);c.fillStyle='#23272a';for(let i=0;i<9;i++)c.fillRect(760+i*22,40,10,140);c.fillStyle='#1d2023';for(let i=0;i<5;i++)c.fillRect(90+i*50,120,26,46);c.fillStyle='#a5522b';for(let i=0;i<4;i++)c.fillRect(640,34+i*16,34,6);c.fillStyle='#d02020';c.beginPath();c.arc(66,112,7,0,7);c.fill()}),roughness:.25,envMapIntensity:.35}));put(b,o,60,0,.78)}
   k.part('tilt-motor',g,{zoom:12,n:[0,0,1],at:[40,0,6]});
   const li=new T.Group;li.add(k.rbox(17,1.3,.12,.6,LIT,0));put(b,li,49,0,.8);k.part('tilt-light',li,{zoom:7,n:[0,0,1]})}
  /* roll motor */
  const O=G(S,106.2,0,0),cyl=(p,m)=>{const l=lathe(p,m,96);l.rotation.x=PI/2;return l};
  {const g=G(O);g.add(cyl([[16.6,-7.4],[17.2,-6.6],[17.3,-6],[17.3,5.6],[17,6]],W));g.add(cyl([[17,6],[16.2,6.2],[16.2,6.6],[17,6.7]],'#77797c'));g.add(cyl([[16.7,-7.3],[16.2,-8.2],[14.2,-8.6],[13.8,-8.4]],BLACK));k.part('roll-motor',g,{zoom:9,n:[-.6,.3,1],at:[0,-17,0]});
   const m=G(O);m.add(cyl([[13.8,-8.4],[13.6,-8.75],[11,-9.15],[7,-9.5],[0,-9.7]],mk('#b9bfc3',{metalness:1,roughness:.1,envMapIntensity:1})));k.part('mirror',m,{zoom:8,n:[0,0,-1],at:[0,0,-10]})}
  const E=G(O);E.rotation.z=-AN;
  {const g=G(E);g.add(cyl([[17,6.7],[17.3,7],[17.3,16.8],[17.1,17.6],[16.6,18],[14.9,18]],W));g.add(cyl([[16.9,17.9],[16.4,18.4],[15.4,18.4]],SILVER));put(g,k.cyl(15.6,.2,W2),0,0,17.9);
   const s=new T.Shape,p=[];for(let i=0;i<144;i++){const u=i*2.5*D,d=Math.min(...[45,135,225,315].map(q=>Math.abs(Math.atan2(Math.sin(u-q*D),Math.cos(u-q*D)))));const r=12.9+2.7*Math.max(0,1-Math.pow(d/(9*D),4));p.push([Math.cos(u)*r,Math.sin(u)*r])}p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));put(g,ext(s,1.3,STEEL,.25),0,0,17.7);k.part('roll-motor',g,{zoom:9,n:[-.4,0,1],at:[-6,-6,19]});
   const b=G(E);{const q=new T.Shape,r1=17.1,r0=13.4,h=28*D;q.absarc(0,0,r1,PI/2-h,PI/2+h,false);q.absarc(0,0,r0,PI/2+h,PI/2-h,true);put(b,ext(q,2.6,W2,.5),0,0,17.6);for(const s of [1,-1])for(const v of [9,14,19]){const a=PI/2+s*v*D;b.add(line([[Math.cos(a)*13.8,Math.sin(a)*13.8,20.2],[Math.cos(a)*16.8,Math.sin(a)*16.8,20.2]],.1))}put(b,k.rbox(3.4,3.2,.5,.6,W,.15),0,15.3,20);put(b,k.cyl(.8,.12,RM),0,15.3,20.5)}k.part('align',b,{zoom:6,n:[0,.3,1]});
   const u=G(E,-17.35,0,11.8);u.rotation.y=-PI/2;const c=usb();c.rotation.z=PI/2;u.add(c);k.part('power-out',u,{zoom:6,n:[-1,.1,.4]})}
  /* phone clamp, sizes as in the manual's drawing */
  {const g=G(E,0,0,19.6),pl=k.mat('#c4c6c8',{metalness:.35,roughness:.45});
   put(g,ext(stad(43.7,33.2),6,GREY,.9),0,0,0);put(g,ext(stad(40.6,30.4),.6,mk('#8f9295',{roughness:.9}),.2),0,0,5.8);
   for(const s of [1,-1]){const a=G(g);a.scale.x=s;put(a,k.rbox(18,14.8,1.6,.4,pl,.2),27.4,0,2);put(a,k.box(.3,14.8,.1,SEAM),33.6,0,3.6);for(const [y,l] of [[6,5.4],[-6,5.4],[s>0?-3.2:3.2,3.6]])put(a,ext(stad(l,1.5),.12,HOLE,0),22+l/2,y,3.62);put(a,ext(stad(4.4,1.7),.12,HOLE,0),38.5,0,3.62).rotation.z=PI/2;
    put(a,k.rbox(1.4,14.8,12.6,.4,pl,.2),36,0,2);const e=G(a,39.1,0,0);put(e,k.rbox(7.4,32.3,4.4,2.8,pl,.5),0,0,12.6);put(e,k.rbox(1.4,30,3.6,.4,mk('#8f9295',{roughness:.9}),.15),-4.1,0,13);put(e,k.rbox(1.8,14.8,13.4,.5,pl,.2),4,0,2.4)}
   k.part('clamp',g,{zoom:13,n:[0,.2,1],at:[0,0,8]});k.extra('clamp',g)}
  const st=t=>t*t*(3-2*t),cl=(t,a,b)=>st(Math.max(0,Math.min(1,(t-a)/(b-a))));
  movers.push(t=>{const p=cl(t,0,.6),h=cl(t,.25,1);N.rotation.y=PI/2*p;M.rotation.z=U.rotation.z=-122.25*D*h;S.rotation.x=-PI/2*p;E.rotation.z=-AN-124.9*D*p})};
 const low=G(H);gimbal(low);k.extra('stick',low,true);const high=G(H,0,210,0);gimbal(high);k.extra('stick',high);
 F2.door.set=t=>movers.forEach(f=>f(t));F2.door.set(0)};
