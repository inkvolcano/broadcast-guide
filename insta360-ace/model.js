/* Insta360 Ace, 3D model. Scale: 0.1 unit per mm.
   Official size: 71.9 x 52.15 x 38.5 mm (W x H x D). Outlines measured from the maker's square-on front, back and bottom drawings
   (manual page 6 and online manual). The back and bottom are the same as on the Ace Pro. The parts on the sides come from the angled drawings on page 4.
   Colors come from Insta360's product photo.
   Inside: x to the right seen from the front, y = height in mm from the bottom, z = depth in mm from the back of the screen. +z is the lens side. */
const AC={door:{open:'Open the covers',close:'Close the covers',set(){}}};
AC.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,0,-26.1,-19.2);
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
 const SHELL=mk('#303133',{bumpMap:noise,bumpScale:.035}),SMOOTH=mk('#2b2c2e'),GREY=mk('#333437',{bumpMap:noise,bumpScale:.02}),REDM=mk('#a90a10',{roughness:.42,metalness:.05}),SLAB=mk('#36373a',{roughness:.5,metalness:.25}),DARK=mk('#17181a'),STRIP=mk('#3b3d40',{roughness:.45,metalness:.3}),KNURL=mk('#232426',{bumpMap:knurl,bumpScale:.05}),REDK=mk('#a00a0f',{bumpMap:knurl,bumpScale:.05}),HOLE='#050506',LINE='#121314',RED=k.mat('#b3161b',{roughness:.5,emissive:'#b3161b',emissiveIntensity:.05}),GLASS=k.mat('#070809',{roughness:.12,metalness:.1,envMapIntensity:.5});
 const W=35.95,H=52.15,R=9.5,arc=(cx,cy,r,a,b,n=20)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 const poly=(p,r,n=8)=>{const o=[],m=p.length;for(let i=0;i<m;i++){const a=p[(i+m-1)%m],b=p[i],c=p[(i+1)%m],q=Array.isArray(r)?r[i]:r,u=w=>{const l=Math.hypot(w[0]-b[0],w[1]-b[1]);return [b[0]+(w[0]-b[0])*q/l,b[1]+(w[1]-b[1])*q/l]},e=u(a),f=u(c);for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*e[0]+2*s*t*b[0]+t*t*f[0],s*s*e[1]+2*s*t*b[1]+t*t*f[1]])}}return o};
 const word=(s,w,h,c)=>{const t=k.text(s,{h,color:c});t.geometry.computeBoundingBox();const b=t.geometry.boundingBox;t.scale.x=w/(b.max.x-b.min.x);return t};
 const Q=PI/2,body=[...arc(W-R,R,R,-Q,0),...arc(W-R,H-R,R,0,Q),...arc(R-W,H-R,R,Q,PI),...arc(R-W,R,R,PI,PI+Q)],shape=p=>k.shape(p);
 const Z0=9.6,Z1=25.6,UT=22.7,BT=44;

 /* ================= body ================= */
 {const b=k.plate(body,Z0-6.2,SHELL,0);put(all,b,0,0,6.2);
  const TW=1536,TH=1114,px=(x,y)=>[(x+W)/W/2*TW,(H-y)/H*TH],strip=g=>{const p=(...a)=>px(...a);g.beginPath();g.moveTo(...p(-W-2,47.99));g.lineTo(...p(-34.75,47.99));g.bezierCurveTo(...p(-32,47.8),...p(-29.6,46.4),...p(-29.6,42.4));g.lineTo(...p(-29.6,12.7));g.quadraticCurveTo(...p(-29.6,8.7),...p(-25.6,8.7));g.lineTo(...p(18.2,8.7));g.bezierCurveTo(...p(25,8.7),...p(29.4,6),...p(29.3,-1));g.lineTo(...p(-W-2,-1));g.closePath()};
  const cm=canvas(TW,TH,(g,w,h)=>{g.fillStyle='#333437';g.fillRect(0,0,w,h);strip(g);g.fillStyle='#1b1c1e';g.fill();g.strokeStyle='#0d0e0f';g.lineWidth=3;g.stroke()}),bm=canvas(TW,TH,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);g.save();strip(g);g.clip();let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<26000;i++){const q=r();g.fillStyle=q>.5?'#b4b4b4':'#4c4c4c';g.beginPath();g.ellipse(r()*w,r()*h,2+r()*4.5,1.5+r()*2.5,r()*3,0,7);g.fill()}g.restore()});cm.encoding=T.sRGBEncoding;
  const FM=mk('#ffffff',{map:cm,bumpMap:bm,bumpScale:.05,roughness:.6}),f=ext(shape(body),31.3-Z1,FM,3.4);f.traverse(o=>{if(!o.geometry)return;const P=o.geometry.attributes.position,V=o.geometry.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,Math.min(.997,Math.max(.003,(P.getX(i)+W)/W/2)),Math.min(.996,Math.max(.004,P.getY(i)/H)));V.needsUpdate=true});put(all,f,0,0,Z1);
  const y0=R-Math.sqrt(R*R-(29.1-W+R)**2),a0=-Math.acos((29.1-W+R)/R),aT=Math.asin((BT-H+R)/R),xT=W-R+R*Math.cos(aT);
  const mid=[[29.1,y0],[29.1,2.2],[33.2,4],[33.9,5],[33.9,UT],[W,UT],...arc(W-R,H-R,R,0,Q),...arc(R-W,H-R,R,Q,PI-aT),[-xT+1.3,BT],[-xT+1.3,43.5],[7,43.5],[7,3],[-33,3],[-29.1,2],[-29.1,y0]];
  put(all,k.plate(mid,Z1-Z0,SHELL,0),0,0,Z0);
  /* line between the back part and the body, seen on the sides and the bottom */
  all.add(line([...body,body[0]].map(([x,y])=>[x*1.0005,H/2+(y-H/2)*1.0005,6.6]),.13,LINE));
  /* corners at the back, above the screen */
  const s=6.2,yb=46;for(const q of [1,-1]){const p=[[19.1,yb],[W-s,yb],...arc(W-s,yb-s,s,Q,.42,10),[W,yb-s+s*Math.sin(.42)],...arc(W-R,H-R,R,0,Q).filter(p=>p[1]>yb-s+3),[19.1,H]].map(([x,y])=>[x*q,y]);if(q<0)p.reverse();const e=k.plate(p,6.1,SHELL,.5);put(all,e,0,0,.3);0}}
 /* cover strips that follow the side and go round the lower corner */
 const cover=(s,top,id,deg,deco)=>{const a1=-Math.acos((29.1-W+R)/R),aT=top>H-R?Math.asin((top-H+R)/R):null,out=[...(aT?arc(W-R,H-R,R,aT,0,8):[[W,top]]),...arc(W-R,R,R,0,a1,18)].map(([x,y])=>[x+.03,y]),inn=out.map(([x,y])=>{const cy=Math.min(H-R,Math.max(R,y)),dx=x-(W-R),dy=y-cy,l=y>=R&&y<=H-R?0:Math.hypot(dx,dy);return l?[x-dx/l*1.15,y-dy/l*1.15]:[x-1.15,y]}).reverse();
  let p=[...out,...inn].map(([x,y])=>[s*x,y]);if(s>0)p=p.reverse();const piv=k.group(all,s*W,top,0),g=new T.Group;put(piv,g,-s*W,-top,0);put(g,k.plate(p,Z1-Z0-.3,SHELL,.05),0,0,Z0+.15);deco(g);k.part(id,g,{zoom:9,n:[s,0,0],at:[s*W,s>0?11:20,17]});
  for(const z of [Z0,Z1])all.add(line(out.map(([x,y])=>[s*(x+.02),y,z]),.1,LINE));all.add(line([[s*(out[0][0]+.02),top,Z0],[s*(out[0][0]+.02),top,Z1]],.1,LINE));
  return v=>piv.rotation.z=s*v*deg*PI/180};
 const tri=(w,m)=>k.plate([[-w/2,w*.35],[0,-w*.4],[w/2,w*.35]],.06,m,0);
 const openUsb=cover(1,UT,'usb-cover',86,g=>{const f=k.face(g,'rear',W+.03,12.6,17.4);f.add(rb(8.2,3,.2,1.4,LINE,.05));f.add(rb(7.8,2.7,.55,1.25,DARK,.2));for(let j=0;j<2;j++)for(let i=0;i<5;i++)put(f,k.cyl(.27,.12,'#4a4c50'),(i-2)*1.25+(j?.3:-.3),j*1.1-.55,.55);const m=k.face(g,'rear',W+.03,8.9,17.4);m.add(tri(1.7,'#4a4c50'))});
 const openBat=cover(-1,BT,'battery-cover',84,g=>{const f=k.face(g,'front',-W-.03,9.6,17.6),t=new T.Group;f.add(put(new T.Group,rb(14.6,7.4,.12,1.6,LINE,.04),0,.55,0));f.add(put(new T.Group,tri(2.2,'#6a6d72'),0,1.6,.12));put(t,rb(13.9,3.3,1.15,1.1,DARK,.3),0,-1.9,0);for(let j=0;j<2;j++)for(let i=0;i<10;i++)put(t,k.cyl(.3,.16,'#5a5d62'),(i-4.5)*1.25,-1.9+j*1.1-.55,1.15);f.add(t)});
 /* USB-C and card slot behind the right cover */
 {const f=k.face(all,'rear',33.9,0,0);put(f,rb(14.6,16.6,.12,.8,DARK,.03),-17.1,13,0);
  const c=new T.Group;c.add(rb(1.5,11.9,.1,.3,'#3a3c3f',.02));put(c,rb(.95,11.2,.1,.1,HOLE,.01),0,0,.03);put(f,c,-21.6,12,.12);k.part('microsd-slot',c,{zoom:6,el:-.42,az:-.25});
  const u=new T.Group,q=k.usbc();q.scale.set(8.94/.36,3.26/.15,10);q.rotation.z=Q;u.add(q);put(f,u,-16.6,12,.1);k.part('usb-port',u,{zoom:6,el:-.42,az:-.25})}
 /* battery */
 const bat=k.group(all,0,0,0);{const m=mk('#1d1e20',{roughness:.55}),e=k.plate([[-33.2,4.6],[2.6,4.6],[2.6,27],[6.4,27],[6.4,4.6],[6.4,4.6]].slice(0,1).concat([[6.4,4.6],[6.4,27],[2.6,27],[2.6,43.1],[-33.2,43.1]]),14.2,m,.4);put(bat,e,0,0,10);const t=k.plate([[-33.3,24],[-35,24.6],[-35.1,14],[-34.4,12.6],[-33.3,12.6]],6,'#3a3c3f',.05);put(bat,t,0,0,14.1);
  const L=k.face(bat,'left',-15,24,24.2);put(L,k.text('Insta360',{h:2.6,color:'#c9ccd0'}),-9,14,.04);k.part('battery',bat,{zoom:10,n:[-1,0,.2],at:[-34,22,17]})}

 /* ================= shutter button and microphone holes ================= */
 {const f=k.face(all,'top',-19.2,H,18.6),g=new T.Group;f.add(rb(15.8,15.8,.45,4.6,SMOOTH,.3));g.add(rb(13.2,13.2,1.45,4.2,SMOOTH,.45));const d=k.cyl(4.7,.06,DARK);put(g,d,0,0,1.44);put(g,k.ring(4.75,4.15,.07,RED),0,0,1.46);f.add(g);k.part('shutter-button',g,{press:1,zoom:7,n:[0,.9,.4]})}
 const micHole=(p)=>{const g=new T.Group;g.add(k.cyl(.95,.02,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})));g.add(k.cyl(.62,.04,HOLE));p.add(g);k.part('microphones',g,{zoom:7})};
 micHole(k.face(all,'top',11.2,H,18.6));micHole(k.face(all,'rear',W,29.4,18.4));

 /* ================= quick button ================= */
 {const f=k.face(all,'top',21,H,18.6),g=new T.Group;put(f,k.cyl(8.1,.12,SMOOTH),0,0,0);g.add(k.cyl(7.6,.62,SMOOTH));put(g,k.ring(7.62,7.45,.05,LINE),0,0,.6);put(g,k.ring(2.85,2.65,.05,LINE),0,0,.61);f.add(g);k.part('quick-button',g,{press:1,zoom:7,n:[0,.9,.4]})}

 /* ================= power button ================= */
 {const f=k.face(all,'rear',W,40,17.5),g=new T.Group;f.add(rb(11,13.4,.1,3,LINE,.03));g.add(rb(8.6,10.9,.8,2.4,SMOOTH,.3));const c=k.mesh(new T.TorusGeometry(1.9,.24,8,40,PI*1.62),k.mat('#8d9095'));c.rotation.z=Q+PI*.19;put(g,c,0,-.2,.8);put(g,rb(.5,2.2,.3,.2,'#8d9095',.05),0,1.5,.75);f.add(g);k.part('power-button',g,{press:1,zoom:7})}

 /* ================= front ================= */
 const F=31.3;
  const sq=(x0,x1,y0,y1,r)=>poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],r,14);
 {const g=k.group(all,0,0,F);put(g,rb(23.5,23.5,.15,2.6,LINE,.03),-16.41,35.2,0);put(g,rb(22.18,22.2,.42,1.95,GLASS,.12),-16.37,35.2,0);put(g,rb(22.1,.12,.03,.05,'#2c2e31',.005),-16.37,30.47,.42);
  const t=new T.Group;put(t,rb(15.5,12.27,.04,1,mk('#0b0c0d',{roughness:.2}),.01),-14.8,38.4,.41);put(t,k.screen(14.6,10.55,480,ACS.front),-14.8,38.4,.47);g.add(t);k.part('front-screen',t,{zoom:8,at:[-14.8,38.4,.5]});
  const l=rb(1.42,11.94,.12,.68,mk('#c8060e',{emissive:new T.Color('#c8060e').convertSRGBToLinear(),emissiveIntensity:.5}),.03);put(g,l,-25.25,38.55,.42);k.part('front-light',l,{zoom:6,az:.2});
  put(g,word('Insta360',12.2,2.3,'#e9ebed'),-19.7,27.25,.45);put(g,rb(5,2.7,.05,.6,mk('#a80a10'),.01),-9.77,27.2,.42);put(g,word('Ace',4.1,1.75,'#f2f2f2'),-9.77,27.2,.5)}
 /* microphone in the slot under the lens */
 {const m=k.group(all,17.6,11.4,F);m.add(rb(24.5,3.2,.05,1.55,LINE,.02));m.add(rb(24.2,2.9,.09,1.4,mk('#3a3b3e'),.02));put(m,word('F2.4 16mm equiv.',12.2,1.35,'#8a8c90'),4.6,0,.12);const h=new T.Group;for(const x of [6.9,9.1,11.35])put(h,k.cyl(.62,.05,HOLE),x-9.1,0,0);put(h,rb(6.4,2.4,.02,1,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false}),0),0,0,0);put(m,h,9.1-17.6,0,.1);k.part('microphones',h,{zoom:7})}
 /* housing round the lens */
 const C=[18.08,34.55],GP=sq(.36,35.8,17,52.15,7.6),inside=([x,y])=>{x=Math.min(x,W-.02);y=Math.min(y,H-.02);const cx=W-R,cy=H-R;if(x>cx&&y>cy){const l=Math.hypot(x-cx,y-cy);if(l>R-.03)return [cx+(x-cx)*(R-.03)/l,cy+(y-cy)*(R-.03)/l]}return [x,y]};
 const off=e=>GP.map(([x,y])=>inside([C[0]+(x-C[0])*(17.53+e)/17.53,C[1]+(y-C[1])*(17.68+e)/17.68]));
 {const up=(a,m)=>all.add(grid(a.map(([z,e])=>{const r=off(e).map(p=>[...p,z]);return [...r,r[0]]}),m));up([[26.5,2],[31.2,2],[32,1.5],[33,.6],[33.5,-.05],[35.2,-.15]],GREY);up([[35.2,-.45],[35.25,0],[35.6,.1],[37.6,.1],[38.15,-.12],[38.42,-.5],[38.5,-1]],REDM)}
 {const g=k.group(all,0,0,0),lay=(a,b,z,d,m)=>{const o=off(a),h=off(b).slice().reverse();put(g,k.ext((()=>{const s=k.shape(o);s.holes.push(new T.Path(h.map(p=>new T.Vector2(...p))));return s})(),d,m,.02),0,0,z)};
  lay(-.85,-1.35,38.2,.3,REDM);lay(-1.3,-2,38.05,.25,mk('#101113',{roughness:.5}));
  put(g,k.ext(k.shape(off(-1.9)),.3,mk('#111214',{roughness:.45}),.02),0,0,36);const gl=k.ext(k.shape(off(-1.9)),.1,k.mat('#0a0b0c',{transparent:true,opacity:.14,roughness:.05,metalness:.1,envMapIntensity:.7}),.02);gl.castShadow=false;put(g,gl,0,0,38.05);k.part('lens-guard',g,{zoom:9,at:[C[0],C[1],38.5],n:[0,0,1],az:-.25})}
 {const g=k.group(all,C[0],C[1],35.6),ring=(ro,ri,h,z,m)=>put(g,k.ring(ro,ri,h,m),0,0,z);ring(14.1,13.85,.1,.72,'#55585c');ring(13.85,10.7,.14,.7,mk('#232426',{roughness:.5}));ring(10.65,9.65,1.1,.7,'#2d2f32');ring(9.7,8.7,1,.7,'#0c0d0e');
  const eye=canvas(256,256,(c,w)=>{const a=(r,s)=>{const e=c.createRadialGradient(w/2,w/2,0,w/2,w/2,r*w/2);s.forEach(([o,v])=>e.addColorStop(o,v));c.fillStyle=e;c.beginPath();c.arc(w/2,w/2,r*w/2,0,7);c.fill()};a(1.45,[[0,'#04080a'],[.45,'#10201d'],[.7,'#1c2b29'],[1,'#07090a']]);a(.5,[[0,'#020303'],[.7,'#0d1815'],[1,'#22352f']]);a(.2,[[0,'#000'],[1,'#0a100e']])});eye.encoding=T.sRGBEncoding;const rl=8.8,d=new T.SphereGeometry(rl*1.5,48,24,0,PI*2,0,Math.asin(1/1.5));d.rotateX(PI/2);d.translate(0,0,-rl*1.5*Math.sqrt(1-1/2.25));const P=d.attributes.position,V=d.attributes.uv;for(let i=0;i<P.count;i++)V.setXY(i,.5+P.getX(i)/rl/2,.5+P.getY(i)/rl/2);const m=k.mesh(d,mk('#ffffff',{map:eye,roughness:.07,metalness:.2,envMapIntensity:.8}));m.castShadow=false;m.scale.z=.42;put(g,m,0,0,.95)}

 /* ================= flip screen ================= */
 const AX=[48.2,4.1],slab=up=>{const piv=k.group(all,0,AX[0],AX[1]),g=k.group(piv,0,-AX[0],-AX[1]);
  const bar=k.mesh(new T.CylinderGeometry(3.85,3.85,38,40,1,false,0,PI*2).rotateZ(Q),SMOOTH);put(g,bar,0,AX[0],AX[1]);put(g,k.box(38,7,1.2,SMOOTH),0,45.6,.85);{const f=k.face(g,'right',0,46.8,.25);for(const q of [1,-1])put(f,rb(.6,1.9,.12,.28,LINE,.02),q*14.9,.05,0);put(f,rb(22.8,.62,.12,.3,LINE,.02),0,0,0)}
  /* back is z = 0; the slab is drawn facing the user */
  const s=k.group(g,0,0,6);s.rotation.y=PI;const o=[[-W,0],[W,0],[W,45.1],[-W,45.1]];s.add(soft(o,[8.6,8.6,8.6,8.6],6,SLAB,1.7));
  const gl=[[-32.65,3.1],[32.65,3.1],[32.65,42.3],[-32.65,42.3]],t=new T.Group;put(t,soft(gl.map(([x,y])=>[x*1.008,23.3+(y-23.3)*1.01]),5.2,.1,LINE,.02),0,0,5.95);put(t,soft(gl,5.1,.16,GLASS,.04),0,0,5.95);
  const c=k.screen(52.8,31.8,1200,ACS.draw);if(up)c.rotation.z=PI;put(t,c,2.2,22.6,6.13);s.add(t);k.part('touchscreen',t,{zoom:9,at:[2,22.6,6.2],az:.1});
  const n=word('Insta360',11.1,2.2,'#c3c6ca');n.rotation.z=Q;put(s,n,-28.6,13.2,6.14);
  const l=rb(1.25,3,.12,.6,k.mat('#b8181c',{emissive:'#d01a1e',emissiveIntensity:.25}),.03);put(s,l,-30.75,36.5,6.12);k.part('rear-light',l,{zoom:6,az:.2});
  for(const q of [1,-1]){const f=k.face(s,q>0?'rear':'front',q*(W-.05),12.3,2.65),b=new T.Group;f.add(rb(4.2,9,.1,1.6,LINE,.02));b.add(rb(2.9,6.9,1.35,1.2,REDK,.35));f.add(b);k.part('release-switch',b,{zoom:7})}
  piv.rotation.x=up?-PI:0;return piv};
 k.extra('flip',slab(false),true);k.extra('flip',slab(true));

 /* ================= bottom ================= */
 {const B=k.face(all,'bottom',0,0,0),bx=x=>(706.5-x)/9.3,bz=y=>(y-566)/9.4;                 /* on this face: local x = x, local y = z */
  put(B,rb(39.5,14.8,.12,1.6,LINE,.03),0,17.2,0);put(B,rb(39.2,14.5,.3,1.5,SMOOTH,.08),0,17.2,0);
  const add=(o,x,y,z=.28)=>put(B,o,bx(x),bz(y),z);
  const L=new T.Group;B.add(L);for(const [x,y,q] of [[596.5,691.5,1],[596.5,764.5,1],[817.5,691.5,-1],[817.5,764.5,-1]]){const g=new T.Group;put(g,rb(5.3,4.4,.08,.4,HOLE,.01),0,0,0);put(g,rb(4,4.35,.1,.5,'#3a3c3f',.02),-q*.63,0,.06);put(L,g,bx(x),bz(y),.28)}
  for(const x of [597.5,815.5])put(L,rb(4.9,2.35,.08,1.1,HOLE,.01),bx(x),bz(728),.28);k.part('mounting-latches',L,{zoom:10,n:[0,0,1],at:[0,17,.4]});
  for(const x of [544.5,706.5,868.5])for(const y of [687.5,769]){const g=new T.Group;g.add(k.cyl(1.5,.08,'#1b1c1e'));put(g,k.cyl(.68,.03,HOLE,{seg:6}),0,0,.07);add(g,x,y)}
  const v=new T.Group;v.add(k.cyl(1.3,.02,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})));v.add(k.cyl(.7,.05,HOLE));add(v,487,730.5,.02);k.part('small-hole',v,{zoom:7});
  const sp=new T.Group;put(sp,rb(4.6,8.8,.02,1,k.mat('#000000',{transparent:true,opacity:0,depthWrite:false}),0),0,0,0);for(const x of [-1,1])for(let i=0;i<5;i++)put(sp,k.cyl(.62,.05,HOLE),x,(i-2)*1.69,0);add(sp,932.5,733,.02);k.part('speaker',sp,{zoom:7})}

 AC.door.set=v=>{openUsb(Math.min(1,v*1.4));openBat(Math.min(1,v*1.6));bat.position.x=-24*Math.max(0,v-.45)/.55};AC.door.set(0)};
