/* Insta360 Ace Pro 3, 3D model. Scale: 0.1 unit per mm.
   Official size: 72.6 x 47.2 x 34.6 mm, 42.1 mm deep with the Wide-Angle Lens, 87.73 mm high with the screen up.
   Front measured from the maker's straight-on photo (specifications page), sides from the straight-on drawings on the page External Devices,
   back and bottom from the angled drawings on the pages Introduction and Insert the Battery and Charge.
   Inside: x to the right seen from the front, y = height in mm from the bottom, z = depth in mm from the back of the screen. +z is the lens side. */
const A3={door:{open:'Open the covers',close:'Close the covers',set(){}}};
A3.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-23.6,-17.3);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const noise=canvas(64,64,(g,w)=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#777';g.fillRect(0,0,w,w);for(let i=0;i<700;i++){g.fillStyle=r()>.5?'#999':'#555';g.fillRect(r()*w,r()*w,1.6,1.6)}});
 const knurl=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(x-8,y-8,16,16)}});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=LINE,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const ext=(s,d,m,b)=>{const P=s.getPoints(40).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>1e-3);if(P[0].distanceTo(P[P.length-1])<1e-3)P.pop();const n=P.length,off=(e,z)=>P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],x=c.x-a.x,y=c.y-a.y,l=Math.hypot(x,y)||1;return [p.x-y/l*e,p.y+x/l*e,z]});const g=new T.Group,close=r=>[...r,r[0]];const R=[];for(let i=0;i<=6;i++){const t=i/6*PI/2;R.push(close(off(b*(1-Math.cos(t)),d-b+b*Math.sin(t))))}g.add(grid([close(off(0,0)),...R].reverse(),m));const c=k.mesh(new T.ShapeGeometry(new T.Shape(off(b,0).map(p=>new T.Vector2(p[0],p[1])))),m);c.position.z=d;g.add(c);return g};
 const rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);
 const soft=(p,r,d,m,b=.03,holes=[])=>{const f=(p,r)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],R=Array.isArray(r)?r[i]:r,u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*R/l,q[1]+(w[1]-q[1])*R/l]},e=u(b,a),g=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],g[0],g[1])}s.closePath();return s};const s=f(p,r);for(const h of holes)s.holes.push(new T.Path(f(h,r).getPoints(8)));return k.ext(s,d,m,b)};
 noise.repeat.set(.2,.2);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.66,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.55,...o});m.color.convertSRGBToLinear();return m};
 const SHELL=mk('#303133',{bumpMap:noise,bumpScale:.035}),SMOOTH=mk('#2b2c2e'),SLAB=mk('#36373a',{roughness:.5,metalness:.25}),DARK=mk('#17181a'),STRIP=mk('#3b3d40',{roughness:.45,metalness:.3}),KNURL=mk('#232426',{bumpMap:knurl,bumpScale:.05}),HOLE='#050506',LINE='#121314',RED=k.mat('#b3161b',{roughness:.5,emissive:'#b3161b',emissiveIntensity:.05}),GLASS=k.mat('#070809',{roughness:.12,metalness:.1,envMapIntensity:.5});
 const W=36.3,H=47.2,R=9.2,arc=(cx,cy,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 const poly=(p,r,n=8)=>{const o=[],m=p.length;for(let i=0;i<m;i++){const a=p[(i+m-1)%m],b=p[i],c=p[(i+1)%m],q=Array.isArray(r)?r[i]:r,u=w=>{const l=Math.hypot(w[0]-b[0],w[1]-b[1]);return [b[0]+(w[0]-b[0])*q/l,b[1]+(w[1]-b[1])*q/l]},e=u(a),f=u(c);for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*e[0]+2*s*t*b[0]+t*t*f[0],s*s*e[1]+2*s*t*b[1]+t*t*f[1]])}}return o};
 const word=(s,w,h,c)=>{const t=k.text(s,{h,color:c});t.geometry.computeBoundingBox();const b=t.geometry.boundingBox;t.scale.x=w/(b.max.x-b.min.x);return t};
 const Q=PI/2,body=[...arc(W-R,R,R,-Q,0),...arc(W-R,H-R,R,0,Q),...arc(R-W,H-R,R,Q,PI),...arc(R-W,R,R,PI,PI+Q)],shape=p=>k.shape(p);
 const Z0=8.2,Z1=27.2,UT=20,XB=28.5,TH=5.1,F=31.9,clear=()=>k.mat('#000000',{transparent:true,opacity:0,depthWrite:false});

 /* ================= body ================= */
 const aB=Math.acos((XB-W+R)/R),yB=R-R*Math.sin(aB);
 {put(all,k.plate(body,Z0-5.5,SHELL,0),0,0,5.5);put(all,ext(shape(body),F-Z1,SHELL,3.9),0,0,Z1);
  const mid=[[XB,yB],[XB,1.6],[32.4,3.2],[33.6,4.8],[33.6,UT],[W,UT],...arc(W-R,H-R,R,0,Q),...arc(R-W,H-R,R,Q,PI-aB),[-XB,H-1.6],[-32.2,H-3],[-33.2,43.4],[8,43.4],[8,3.8],[-33.2,3.8],[-32.2,3],[-XB,1.6],[-XB,yB]];
  put(all,k.plate(mid,Z1-Z0,SHELL,0),0,0,Z0);
  all.add(line([...body,body[0]].map(([x,y])=>[x*1.0005,H/2+(y-H/2)*1.0005,5.9]),.13,LINE));
  /* corners at the back, above the screen */
  const s=6.5,yb=41.3;for(const q of [1,-1]){const p=[[18.9,yb],...arc(W-s,yb-s,s,Q,0,10),...arc(W-R,H-R,R,0,Q),[18.9,H]].map(([x,y])=>[x*q,y]);if(q<0)p.reverse();put(all,k.plate(p,5.4,SHELL,.5),0,0,.2)}}
 /* covers that follow the side: the USB cover goes round the lower corner, the battery cover round both corners */
 const cover=(s,top,id,deg,deco)=>{const out=[...(top>H-R?arc(W-R,H-R,R,aB,0,16):[[W,top]]),...arc(W-R,R,R,0,-aB,16)].map(([x,y])=>[x+.03,y]),inn=out.map(([x,y])=>{const cy=Math.min(H-R,Math.max(R,y)),dx=x-(W-R),dy=y-cy,l=y>=R&&y<=H-R?0:Math.hypot(dx,dy);return l?[x-dx/l*1.15,y-dy/l*1.15]:[x-1.15,y]}).reverse();
  let p=[...out,...inn].map(([x,y])=>[s*x,y]);if(s>0)p=p.reverse();const px=s>0?W:-XB,py=s>0?top:.9,piv=k.group(all,px,py,0),g=new T.Group;put(piv,g,-px,-py,0);put(g,k.plate(p,Z1-Z0-.3,SHELL,.05),0,0,Z0+.15);deco(g);k.part(id,g,{zoom:9,n:[s,0,0],at:[s*W,s>0?11:30,17.7]});
  for(const z of [Z0,Z1])all.add(line(out.map(([x,y])=>[s*(x+.02),y,z]),.1,LINE));for(const e of [out[0],out[out.length-1]])all.add(line([[s*(e[0]+.02),e[1],Z0],[s*(e[0]+.02),e[1],Z1]],.1,LINE));
  return v=>piv.rotation.z=v*deg*PI/180};
 const tri=(w,m)=>k.plate([[-w/2,w*.32],[0,-w*.36],[w/2,w*.32]],.06,m,0);
 const latch=(f,h,w,kh,ky,ty,up)=>{put(f,rb(w,h,.5,3,LINE,.05),0,0,-.42);put(f,rb(w-.3,h-.3,.5,2.9,SMOOTH,.05),0,0,-.37);const n=new T.Group;n.add(rb(w-2.7,kh,1.2,1.5,SMOOTH,.4));put(n,rb(w-5.8,1.3,.12,.4,DARK,.03),0,0,1.16);put(f,n,0,ky,0);const t=tri(3.3,'#17181a');if(up)t.rotation.z=PI;put(f,t,0,ty,.14)};
 const openUsb=cover(1,UT,'usb-cover',84,g=>latch(k.face(g,'rear',W+.03,11.8,17.75),11,13,5.2,-1.3,3.7));
 const openBat=cover(-1,H,'battery-cover',88,g=>latch(k.face(g,'front',-W-.03,30.4,17.75),12.7,13,6.8,1.5,-4.2,1));
 /* USB-C port behind the right cover, with the red marks that show when the cover is not closed */
 {const f=k.face(all,'rear',33.6,0,0);for(const z of [10.2,25.2])put(f,rb(1.3,2.4,.1,.3,RED,.02),-z,18.4,0);
  const u=new T.Group;u.add(rb(13,4.7,.1,1.5,'#3a3c3f',.02));const q=k.usbc();q.scale.set(8.94/.36,3.26/.15,10);put(u,q,0,0,.06);put(f,u,-17.7,10,.02);k.part('usb-port',u,{zoom:6,el:-.32,az:-.2})}
 /* battery compartment: red mark at the bottom edge, card slot on the lens side, battery */
 {const f=k.face(all,'front',-33.2,0,0);put(f,rb(14.8,1,.12,.45,RED,.03),17.7,3.1,.02);
  const c=new T.Group;c.add(rb(2.4,13.2,.35,.4,'#4a4d51',.05));put(c,rb(1,11.6,.06,.15,HOLE,.01),0,0,.34);put(f,c,25.6,16.5,0);k.part('microsd-slot',c,{zoom:6,az:.25})}
 const bat=k.group(all,0,0,0);{const m=mk('#1d1e20',{roughness:.55});put(bat,k.plate([[6.4,4.6],[6.4,42.6],[-32.4,42.6],[-32.4,4.6]],14.6,m,.5),0,0,9);put(bat,k.plate([[-32.4,28.6],[-34.6,28],[-34.7,19],[-34,17.8],[-32.4,17.8]],6.4,'#3a3c3f',.05),0,0,13.1);k.part('battery',bat,{zoom:10,n:[-1,0,.2],at:[-33.5,23.5,17]})}

 /* ================= buttons ================= */
 const btn=(x,id,deco)=>{const f=k.face(all,'top',x,H,17.7),g=new T.Group;f.add(k.mesh((()=>{const l=new T.LatheGeometry([[8.1,-.4],[8,.15],[7,.5],[6.7,.5],[6.6,.1]].map(p=>new T.Vector2(...p)),64);l.rotateX(PI/2);return l})(),SHELL));g.add(k.mesh((()=>{const l=new T.LatheGeometry([[6.5,-.3],[6.4,.8],[5.9,1.2],[4.9,1.25],[4.7,1.1],[0,1.05]].map(p=>new T.Vector2(...p)),64);l.rotateX(PI/2);return l})(),SMOOTH));deco(g);f.add(g);k.part(id,g,{press:1,zoom:7,n:[0,.9,id[0]=='s'?.4:-.45]})};
 btn(-18.1,'shutter-button',g=>put(g,k.ring(4.45,4.05,.06,RED),0,0,1.1));
 btn(18.1,'custom-button',g=>{const w='#a9acb0';put(g,k.ring(1.75,1.15,.06,w),0,0,1.08);const t=k.box(1.9,.55,.06,w);t.rotation.z=-.75;put(g,t,1.15,-1.15,1.11)});
 /* power button */
 {const f=k.face(all,'rear',W,33.4,17.75),g=new T.Group;put(f,rb(14.5,15,.1,4,LINE,.03),0,0,-.02);put(f,rb(14.1,14.6,.14,3.8,SHELL,.05),0,0,0);g.add(rb(11,11.6,1.1,2.8,SMOOTH,.35));const c=k.mesh(new T.TorusGeometry(2.3,.3,8,40,PI*1.62),k.mat('#7d8084'));c.rotation.z=Q+PI*.19;put(g,c,0,-.3,1.06);put(g,rb(.7,2.9,.12,.3,'#7d8084',.03),0,1.4,1.06);f.add(g);k.part('power-button',g,{press:1,zoom:7})}

 /* ================= front ================= */
 const cut=(x0,y0,x1,y1,c)=>[[x0+c,y0],[x1-c,y0],[x1,y0+c],[x1,y1-c],[x1-c,y1],[x0+c,y1],[x0,y1-c],[x0,y0+c]];
 /* round holes in a grid, only inside the outline and outside an optional inner box */
 const holes=(g,p,z,r,st,sk)=>{const In=(x,y)=>{let c=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[u,v]=p[j];if((b>y)!=(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c},xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),D=[];let j=0;for(let y=Math.min(...ys)+.35;y<Math.max(...ys)-.2;y+=st*.87,j++)for(let x=Math.min(...xs)+.3+(j%2?st/2:0);x<Math.max(...xs);x+=st)if([[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>In(x+a*2,y+b*2))&&!sk?.(x,y))D.push([x,y]);
  const im=new T.InstancedMesh(new T.CircleGeometry(r,8),k.mat('#050506'),D.length),o=new T.Object3D;D.forEach(([x,y],i)=>{o.position.set(x,y,z);o.updateMatrix();im.setMatrixAt(i,o.matrix)});g.add(im)};
 {const g=k.group(all,0,0,F),p=cut(-33.2,7.2,-.05,44.1,4.6);const big=p.map(([x,y])=>[-16.6+(x+16.6)*1.012,25.65+(y-25.65)*1.012]);g.add(soft(big,2.6,.2,LINE,.03));const t=new T.Group;t.add(soft(p,2.5,.75,GLASS,.2));put(t,k.screen(26.3,26.3,480,A3S.front),-16.6,26.5,.78);put(t,word('Insta360',10.5,1.9,'#8d9094'),-16.6,10.3,.78);g.add(t);k.part('front-screen',t,{zoom:8,at:[-16.6,26,.8]});
  /* microphone under the screen */
  const m=new T.Group,mp=[[-22.5,4.4],[-10.6,4.4],[-7.4,7.6],[-25.7,7.6]];m.add(soft(mp,.8,.3,STRIP,.06));holes(m,mp.map(([x,y])=>[x,y>5?7.2:y+.1]),.32,.2,.62);g.add(m);k.part('microphones',m,{zoom:7,at:[-16.6,5.7,.3]});
  put(g,k.cyl(.35,.05,RED),.45,31,.02)}
 /* raised field with the microphone holes and the name */
 {const g=k.group(all,0,0,F-.4),p=cut(4.4,1.7,34.7,12.9,3.4);const e=soft(p.map(([x,y])=>[19.55+(x-19.55)*1.012,7.3+(y-7.3)*1.03]),3.2,.5,LINE,.03);g.add(e);const m=new T.Group;m.add(soft(p,3.2,2.3,STRIP,1.1));holes(m,poly(cut(5.4,2.7,33.7,11.9,2.8),2.4,6),2.33,.22,.8,(x,y)=>x>6.3&&x<32.9&&y>3.9&&y<11);put(m,rb(25.6,6.2,.3,2,DARK,.08),19.6,7.45,2.24);put(m,rb(25.2,5.8,.32,1.8,'#26272a',.05),19.6,7.45,2.26);g.add(m);k.part('microphones',m,{zoom:8,at:[19.5,7.3,2.4]});
  const n=k.group(g,0,7.35,2.6);put(n,rb(3.4,3.3,.1,.7,'#2c2e31',.03),9.5,.1,0);put(n,rb(8,3.1,.06,.5,RED,.01),17,0,0);put(n,word('Ace',5.9,2.1,'#f2f2f4'),17,0,.08);put(n,word('Pro',4.6,2.1,'#d8dadd'),24.1,0,.02);put(n,word('3',2,2.8,'#d8dadd'),29.6,0,.02)}
 /* main lens: eight-sided bezel, red line, bayonet ring */
 const C=[20.5,31],oct=(h,c=.586)=>cut(-h,-h,h,h,h*c),lathe=(p,m)=>k.mesh((()=>{const l=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),72);l.rotateX(PI/2);return l})(),m);
 const words=(sz,L)=>{const tx=canvas(1024,1024,(c,w)=>{c.clearRect(0,0,w,w);c.fillStyle='#a3a6aa';c.textAlign='center';c.textBaseline='middle';for(const [s,r,a0,st,px,up] of L){c.font='500 '+px+'px Barlow,Arial,sans-serif';[...s].forEach((h,i)=>{const a=a0+st*(i-(s.length-1)/2);c.save();c.translate(w/2+r*Math.sin(a),w/2-r*Math.cos(a));c.rotate(up?a:a+PI);c.fillText(h,0,0);c.restore()})}});tx.encoding=T.sRGBEncoding;const p=k.mesh(new T.PlaneGeometry(sz,sz),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false,depthWrite:false}));p.castShadow=false;return p};
 const eye=canvas(256,256,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()};a(1.45,[[0,'#04080a'],[.45,'#0c1816'],[.7,'#152220'],[1,'#07090a']]);a(.43,[[0,'#020303'],[.7,'#0d1815'],[1,'#22352f']]);a(.2,[[0,'#000'],[1,'#0a100e']])});eye.encoding=T.sRGBEncoding;
 const dome=(rl,q)=>{const d=new T.SphereGeometry(rl*1.5,48,24,0,PI*2,0,Math.asin(1/1.5));d.rotateX(PI/2);d.translate(0,0,-rl*1.5*Math.sqrt(1-1/2.25));const P=d.attributes.position,V=d.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,.5+P.getX(i)/rl/2,.5+P.getY(i)/rl/2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.07,metalness:.2,envMapIntensity:.8}));m.castShadow=false;m.scale.z=q;return m};
 {const g=k.group(all,C[0],C[1],F),rim=mk('#2a2b2d',{roughness:.5,metalness:.3});g.add(soft(oct(16.9),4,2.7,rim,.5,[oct(14.6).slice().reverse()]));put(g,soft(oct(15.7),3.8,.12,RED,.02,[oct(15.3).slice().reverse()]),0,0,2.66);
  g.add(lathe([[16,.3],[14.6,.35],[14.4,2.3],[13.9,2.3],[13.8,.9],[12.6,.7]].reverse(),DARK));g.add(soft(oct(15.4),4,.3,DARK,.02));
  for(let i=0;i<4;i++){const a=PI/4+i*Q-.3,p=[...arc(0,0,14.7,a,a+.6,8),...arc(0,0,13.1,a+.6,a,8)];put(g,k.plate(p,.5,'#3a3c3f',.05),0,0,1.75)}
  put(g,words(27,[['LEICA',455,0,.075,46,1],['SUPER-SUMMICRON-A 1:1.77-4/22 ASPH.',455,PI,-.052,34,0]]),0,0,.95);put(g,k.ring(12.7,9.6,.6,DARK),0,0,.3);put(g,k.ring(9.6,8.6,1.1,'#232528'),0,0,.3);put(g,dome(8.6,.5),0,0,.5);k.part('camera-lens',g,{zoom:9,at:[0,0,2.6],az:-.25})}
 /* wide-angle lens in front of it */
 {const g=k.group(all,C[0],C[1],F),rim=mk('#232426',{roughness:.5,metalness:.3}),ring=(h,z)=>{const p=poly(oct(h),4*h/19.6,6).map(q=>[...q,z]);return [...p,p[0]]};
  g.add(grid([ring(16.4,2.6),ring(16.5,3.2),ring(19.1,5),ring(19.6,5.4)].reverse(),rim));put(g,soft(oct(19.6),4.6,4.9,rim,.9,[oct(17.4).slice().reverse()]),0,0,5.3);
  put(g,soft(oct(17.95),4.3,.3,RED,.05,[oct(17.35).slice().reverse()]),0,0,9.93);put(g,soft(oct(17.4),4.2,.3,LINE,.03,[oct(16.1).slice().reverse()]),0,0,9.8);
  const face=new T.Shape(poly(oct(16.3),4,6).map(p=>new T.Vector2(...p)));face.holes.push(new T.Path(arc(0,0,11,0,-2*PI,48).map(p=>new T.Vector2(...p))));put(g,k.mesh(new T.ShapeGeometry(face),mk('#18191b',{roughness:.6})),0,0,9.7);
  put(g,words(32,[['LEICA',420,0,.082,58,1],['SUPER-ELPRO-A 14 ASPH.',425,PI,-.076,42,0]]),0,0,9.76);
  const m=mk('#0a0c0d',{roughness:.2,metalness:.2});g.add(lathe([[11.05,9.72],[10.6,9.5],[8,8.1],[5.2,7.2],[4.9,7.2]].reverse(),m));put(g,k.ring(4.95,4.4,.35,'#2a2d2f'),0,0,7.05);put(g,k.ring(4.4,2.6,.2,'#101213'),0,0,7.05);put(g,k.ring(2.7,2.4,.5,'#33373a'),0,0,7);put(g,dome(2.45,.8),0,0,7.1);
  const gl=k.mesh(new T.CircleGeometry(11,48),k.mat('#0c1614',{transparent:true,opacity:.22,roughness:.05,metalness:.1,envMapIntensity:.9}));gl.castShadow=false;put(g,gl,0,0,9.74);
  k.part('wide-lens',g,{zoom:10,at:[0,0,10],az:-.25});k.extra('wide',g)}
 /* lens release at the upper right of the lens */
 {const g=k.group(all,33.6,44.1,28.6);g.rotation.z=-Q/2;const b=new T.Group;b.add(rb(8.4,4.8,6,1.2,SMOOTH,.5));const t=tri(2.6,'#7d8084');t.rotation.z=-Q;put(b,t,0,.2,6.02);const f=k.face(b,'top',0,2.4,3);f.add(rb(4.2,.9,.12,.3,DARK,.03));g.add(b);k.part('lens-release',b,{zoom:6,n:[.5,.5,.7]})}

 /* ================= flip screen ================= */
 const AX=[43.9,3.4],slab=up=>{const piv=k.group(all,0,AX[0],AX[1]),g=k.group(piv,0,-AX[0],-AX[1]);
  put(g,k.mesh(new T.CylinderGeometry(3.2,3.2,37.3,40,1,false,0,PI*2).rotateZ(Q),SMOOTH),0,AX[0],AX[1]);put(g,k.box(37.3,5,4.6,SMOOTH),0,41.6,2.7);
  const s=k.group(g,0,0,TH);s.rotation.y=PI;s.add(soft([[-W,.2],[W,.2],[W,41],[-W,41]],[9,9,6.4,6.4],TH,SLAB,2.2));
  const gl=[[-33.5,2],[33.5,2],[33.5,39],[-33.5,39]],t=new T.Group;put(t,soft(gl.map(([x,y])=>[x*1.008,20.5+(y-20.5)*1.012]),5.6,.1,LINE,.02),0,0,TH-.05);put(t,soft(gl,5.5,.16,GLASS,.04),0,0,TH-.05);
  const c=k.screen(55.3,31.07,1424,A3S.draw);if(up)c.rotation.z=PI;put(t,c,1.2,20.3,TH+.13);s.add(t);k.part('touchscreen',t,{zoom:9,at:[1.2,20.3,TH+.2],az:.1});
  const n=word('Insta360',10.6,2.1,'#a5a8ac');n.rotation.z=Q;put(s,n,-30,10.3,TH+.14);
  const l=rb(1.5,4.4,.1,.7,k.mat('#6fd8e0',{emissive:'#4fd0da',emissiveIntensity:.25}),.03);put(s,l,-30.2,33.4,TH+.07);k.part('indicator-light',l,{zoom:6,az:.2});
  for(const q of [1,-1]){const f=k.face(s,q>0?'rear':'front',q*(W-.05),11.6,2.55),b=new T.Group;b.add(rb(2.9,8.9,1.5,1.35,KNURL,.35));f.add(b);k.part('release-switch',b,{zoom:7})}
  piv.rotation.x=up?-PI:0;return piv};
 k.extra('flip',slab(false),true);k.extra('flip',slab(true));

 /* ================= bottom ================= */
 {const B=k.face(all,'bottom',0,0,0),ZC=17.7;
  const L=new T.Group;for(const x of [-11.3,11.3]){const g=new T.Group;g.add(rb(7.4,14.8,.1,1.1,LINE,.02));put(g,rb(7,14.4,.14,1,SMOOTH,.03),0,0,0);for(const y of [-3.9,3.9]){put(g,rb(5.6,5.1,.05,.4,HOLE,.01),0,y,.11);put(g,rb(5.1,4.6,.08,.3,'#4a4d51',.02),0,y,.11)}put(g,rb(4.6,1.4,.06,.65,'#0b0c0d',.01),0,0,.12);put(L,g,x,0,0)}put(B,L,0,ZC,0);k.part('magnetic-mount',L,{zoom:10,n:[0,0,1],at:[0,0,.2]});
  const d=new T.Group;d.add(rb(10.6,14.8,.06,1.1,LINE,.01));put(d,rb(10.2,14.4,.1,1,SMOOTH,.02),0,0,0);put(d,rb(4.2,11.4,.06,.9,HOLE,.01),1.9,0,.07);put(d,rb(2.6,10.6,.08,.7,'#4a4d51',.02),1.3,-.2,.07);put(B,d,21.8,ZC,0);k.part('drain-hole',d,{zoom:8});
  for(const x of [-22.6,-20.6])for(let i=0;i<4;i++)put(B,k.cyl(.55,.05,HOLE),x,ZC+2-i*1.85,.02);put(B,rb(2.7,.9,.05,.4,HOLE,.01),-21.6,ZC-5.3,.02)}

 A3.door.set=v=>{openUsb(Math.min(1,v*1.4));openBat(Math.min(1,v*1.6));bat.position.x=-26*Math.max(0,v-.45)/.55};A3.door.set(0)};
