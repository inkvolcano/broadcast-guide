/* GoPro Fusion in millimeters: 74 wide, 74 high. Front view measured from a straight product photo, depth and side view from the straight
   side drawing on printed page 59, the back and the doors from the drawings on printed pages 6 to 11, 64 and 65.
   X to the right seen from the front (status screen side), Z to the front. */
const MAN='https://gopro.com/content/dam/help/fusion/manuals/Fusion_UM_ENG_REVC.pdf',PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
const FUSION=(k,door)=>{const S=.13,g=GP(k,S),{T,put,rb,grp,shell,slab,arc,band,strip,led,ringPts,SIL}=g,
 UP='#141618',LO='#2b2e30',DK=k.mat(UP,{roughness:.62,envMapIntensity:.5}),GR=k.mat(LO,{roughness:.62,envMapIntensity:.5}),BLK=k.mat('#050607',{roughness:.8,envMapIntensity:.2}),IN=k.mat('#0e0f10',{roughness:.85,envMapIntensity:.3}),STEEL=k.mat('#b9bcbe',{metalness:.95,roughness:.28,envMapIntensity:.75}),SEAL=k.mat('#3a3d40',{roughness:.9}),
 cam=grp(null,0,2,0),H=37,R1=10.5,R2=11.5,ZS=8.85,SR=12.7,SL=10.6,FL=-33.6;
 /* half the depth at height y, from the side drawing */
 const half=y=>13.5+y*(0.052826+y*(-0.0012094+y*-0.000020207)),slope=y=>0.052826+y*(-0.0024189+y*-0.000060621);
 /* two colors with the seam between them, drawn on both faces. a, b: height of the seam at the viewer's left and right */
 const skinTex=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=1480;const q=c.getContext('2d'),X=x=>(x+H)*20,Y=y=>(H-y)*20;q.fillStyle=LO;q.fillRect(0,0,1480,1480);
  const P=()=>{q.beginPath();q.moveTo(X(-40),Y(a));q.lineTo(X(-13.2),Y(a));q.bezierCurveTo(X(-11),Y(a),X(-10),Y(a-1.2),X(-9.2),Y(a-3.2));q.lineTo(X(-7.4),Y(2.6));q.bezierCurveTo(X(-6.8),Y(1),X(-5.6),Y(0),X(-3.4),Y(0));q.lineTo(X(19.6),Y(0));q.bezierCurveTo(X(21.6),Y(0),X(22.7),Y(.9),X(23.3),Y(2.6));q.lineTo(X(26),Y(b-3.4));q.bezierCurveTo(X(26.8),Y(b-1.1),X(28),Y(b),X(30),Y(b));q.lineTo(X(40),Y(b))};
  P();q.lineTo(X(40),Y(40));q.lineTo(X(-40),Y(40));q.closePath();q.fillStyle=UP;q.fill();P();q.strokeStyle='#040505';q.lineWidth=8;q.stroke();const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t};
 const faceHalf=(s,tex)=>{const ins=[],D=5,n=8;for(let i=0;i<=n;i++){const t=i/n*Math.PI/2;ins.push([D*(1-Math.cos(t)),Math.sin(t)])}for(let i=1;i<=14;i++)ins.push([D+(H-D-.2)*i/14,1]);
  const P=[],U=[],I=[],N=68;for(const [i,f] of ins){const w=74-2*i,r=[Math.max(.08,R1-i),Math.max(.08,R2-i)];for(const [x,y] of ringPts(w,w,r)){P.push(x*S,y*S,s*(ZS+(half(y)-ZS)*f)*S);U.push((s*x+H)/74,(y+H)/74)}}
  const m=P.length/3/ins.length;for(let j=0;j<ins.length-1;j++)for(let i=0;i<m;i++){const a=j*m+i,b=j*m+(i+1)%m,c=a+m,d=b+m;s>0?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}
  const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);G.computeVertexNormals();{const N=G.attributes.normal;for(let v=m*n;v<P.length/3;v++){const d=slope(P[v*3+1]/S),q=Math.hypot(1,d);N.setXYZ(v,0,-d/q,s/q)}}cam.add(k.mesh(G,new T.MeshStandardMaterial({map:tex,roughness:.62,metalness:.05,envMapIntensity:.5,side:T.DoubleSide,shadowSide:T.BackSide})))};
 faceHalf(1,skinTex(SL,SR));faceHalf(-1,skinTex(SR,SL));
 /* the flat band around the camera, in pieces. e(side, from, to): the outline from an angle or height at the top to one at the bottom */
 const line=(s,a,b,i=0)=>{const q=[];if(a.t!=null)q.push(...arc(H-R1,H-R1,R1-i,a.t,0,14));else q.push([H-i,a.y]);if(b.t!=null)q.push(...arc(H-R2,-(H-R2),R2-i,0,b.t,14));else q.push([H-i,b.y]);return q.map(([x,y])=>[s*x,y])};
 const part=(s,a,b,i=2.2)=>band(line(s,a,b),line(s,a,b,i)),ANG=Math.asin((33.6-25.5)/11.5)*180/Math.PI;
 const st=(sh,m,z=ZS)=>{const o=strip(sh,-z,z,m,.015);cam.add(o);return o};
 st(k.shape([[-26.5,37],[26.5,37],[26.5,34.8],[-26.5,34.8]].map(p=>[p[0]*S,p[1]*S])),DK);
 st(part(1,{t:90},{y:SR+.1}),DK);
 st(band(arc(-26.5,26.5,10.5,90,139),arc(-26.5,26.5,8.3,90,139)),DK);
 st(part(-1,{y:SL-.1},{t:-ANG}),GR);
 st(k.shape([[31,FL],[31,-37],[25.5,-37],...arc(25.5,-25.5,11.5,-90,-56),...arc(25.5,-25.5,9,-56,-70)].map(p=>[p[0]*S,p[1]*S])),GR);
 /* inside: a dark core with the battery bay (right) and the USB bay (left) */
 const core=[[-35,-33.4],[31.2,-33.4],[34.6,-31],[34.6,-30.6],[33,-30.4],[-17.5,-30.4],[-17.5,10.8],[33,10.8],[34.9,11.4],[34.9,26],...arc(26.4,26.4,8.5,0,90),...arc(-26.4,26.4,8.5,90,130),[-32.4,33],[-32.4,15.8],[-34.9,15.8],[-34.9,12]];
 {const s=k.shape(core.map(p=>[p[0]*S,p[1]*S]));const o=k.mesh(new T.ExtrudeGeometry(s,{depth:2*(ZS-.05)*S,bevelEnabled:false}),IN);o.position.z=-(ZS-.05)*S;cam.add(o);for(const z of [-1,1])put(cam,k.box(68*S,42*S,.8*S,IN),0,-10,z*(ZS-.45))}
 /* lens: raised ring, rim and dome, the same at the front and at the back. LX is to the right for the person looking at that face */
 const LX=8.3,LY=18.6;for(const s of [1,-1]){const f=k.face(cam,s>0?'left':'right',0,0,0),l=grp(f,LX,LY),D=k.mat('#0c0d0e',{roughness:.5,envMapIntensity:.5}),c=(z,r)=>[z,2*r,2*r,r];
  l.add(shell([c(13,16.4),c(13.75,15.7),c(14.1,14.9),c(14.6,13.9),c(15.05,13),c(15.4,12.4)],DK));l.add(shell([c(15.4,12.4),c(15.45,12.2),c(16.5,11.9),c(16.95,11.5),c(17.05,11.1),c(16.9,10.6),c(16.2,9.9)],D));put(l,k.ring(11.25*S,11*S,.05*S,k.mat('#8d9294',{metalness:.8,roughness:.3})),0,0,17.02);
  put(l,k.cyl(10.4*S,.2*S,BLK,{seg:64}),0,0,15.8);const e=k.mesh(new T.SphereGeometry(10*S,56,28,0,Math.PI*2,0,Math.PI/2),k.mat('#160710',{roughness:.05,metalness:.55,envMapIntensity:.9}));e.rotation.x=Math.PI/2;e.scale.set(1,.35,1);put(l,e,0,0,16.1);
  k.part(s>0?'lensf':'lensb',l,{at:[0,0,18*S],az:s*.2})}
 const F=k.face(cam,'left',0,0,0),B=k.face(cam,'right',0,0,0);
 {const a=grp(F,-19.95,21.25,13.7);a.rotation.x=0;a.add(rb(17.9,17.9,.25,.9,k.mat('#0a0b0c',{roughness:.4})));const s=k.screen(17*S,17*S,460,(c,w,h,s)=>SCR.lcd(c,w,h,s));put(a,s,0,0,.32);k.part('lcd',a,{})}
 {const a=grp(F,-22.6,-23.3,half(-23.3));a.rotation.x=Math.atan(slope(-23.3));a.add(rb(12.3,12.4,.1,2.9,BLK));const b=new T.Group;b.add(rb(11.4,11.5,.55,2.5,GR,.12));put(b,k.ring(4.1*S,3.65*S,.03*S,k.mat('#7e1512',{roughness:.5})),0,0,.55);a.add(b);k.part('shutter',a,{press:1})}
 for(const [f,id] of [[F,'ledf'],[B,'ledb']]){const a=grp(f,20,3.6,half(3.6)-.15);a.add(k.cyl(1.15*S,.25*S,BLK,{seg:30}));put(a,k.cyl(.95*S,.2*S,k.mat('#3a0f0c',{roughness:.35}),{seg:30}),0,0,.12);led(a,id,{})}
 {const a=grp(B,-20,20,13.85);a.rotation.x=0;for(let i=0;i<10;i++)for(let j=0;j<5;j++)put(a,k.cyl(.3*S,.03,BLK,{seg:10}),(i-4.5)*1.27,(j-2)*1.22,0);k.part('speaker',a,{n:[0,0,1],at:[0,0,.1]})}
 /* microphones: three slits on top */
 {const u=k.face(cam,'top',0,H*S,0),m=grp(u);for(const [x,y] of [[-4.3,4.6],[4.3,4.6],[0,-4.6]])put(m,rb(2.6,.7,.02,.3,BLK),x,y,.01);k.part('mic',m,{n:[0,0,1],el:.2})}
 /* Mode button side: x on this face runs to the front */
 const D=k.face(cam,'front',-H*S,0,0);
 {const a=grp(D,0,2.9);a.add(rb(12.9,8.5,.02,1.9,BLK));put(a,rb(12.2,7.8,.02,1.6,GR),0,0,.03);put(a,rb(11.2,6.9,.02,1.4,BLK),0,0,.05);const b=new T.Group;b.add(rb(10.8,6.6,.75,1.2,GR,.12));g.power(b,-3,-.1,.77,.62);put(b,k.text('mode',{h:1.9*S,color:'#050505',w:600}),1.7,-.1,.82);put(a,b,0,0,.05);k.part('mode',a,{press:1})}
 /* USB bay */
 {const w=k.face(cam,'front',-32.4*S,0,0),fr=[ringPts(16.6,17.4,[3.4,3.4],0,24.6)],hi=ringPts(14.6,15.4,[2.6,2.6],0,24.6);slab(w,fr[0],0,.9,SEAL,[hi]);
  const u=grp(w,.6,24.6,0);u.add(k.frame(3.8*S,9.2*S,1.7*S,.45*S,1.85*S,SIL));u.add(k.rbox(3*S,8.4*S,.02,1.45*S,'#000000',0));put(u,k.box(.7*S,6*S,1*S,'#4b4f52'),0,0,.05);k.part('usb',u,{az:-.2});
  put(w,rb(3,12,.8,1,k.mat('#17191b',{roughness:.7})),-4.8,24.6,0);const c=k.cyl(.9*S,14*S,STEEL,{seg:20});c.rotation.y=Math.PI/2;put(w,c,-7,13.9,2.2);put(w,rb(15.6,3,.4,.6,BLK),0,13.9,1.2)}
 /* a door that follows the outline: outer skin, inner plug, latch button. Turns around (hx,hy) */
 const doorAt=(id,s,sh,m,hx,hy,ly,plug,x)=>{const h=grp(cam,hx,hy,0),d=grp(h,-hx,-hy,0);d.add(strip(sh,-ZS+.08,ZS-.08,m,.02));const f=k.face(d,s>0?'rear':'front',s*H*S,0,0);
  {const [w,q,y,dep]=plug,c=k.face(d,s>0?'front':'rear',s*(H-2.1)*S,0,0);put(c,rb(w,q,dep,2.6,SEAL,.2),0,y,0);put(c,rb(w-2.4,q-2.4,.5,1.8,k.mat('#202325',{roughness:.7}),.1),0,y,dep)}
  const a=grp(f,0,ly);a.add(rb(8,8.5,.02,1.3,BLK));put(a,rb(7.4,7.9,.35,1.1,m,.1),0,0,.02);k.part(id,d,{at:[s*(H+.2)*S,(ly+(s>0?12:-6.5))*S,0]});k.part('latch',a,{});return h};
 const sdOuter=[[-37,SL+.15],...arc(-26.5,26.5,10.5,180,139.5)],sdIn=[[-34.9,SL+.15],...arc(-26.5,26.5,8.4,180,139.5)];
 const sd=doorAt('sdoor',-1,band(sdOuter,sdIn),DK,-35.2,13.9,21,[13.8,14.6,24.6,1.9]);k.extra('sdoor',sd);
 const bd=doorAt('bdoor',1,part(1,{y:SR-.15},{t:-55},2.1),GR,36,SR-.4,-12,[13.4,38,-10,1.6]);
 /* battery bay */
 {const w=k.face(cam,'rear',33*S,0,0),o=ringPts(17.4,42.6,[2.6,2.6],0,-10.2),i=ringPts(15,40.2,[1.2,1.2],0,-10.2);slab(w,o,0,1.6,SEAL,[i]);
  const cel=grp(w,0,-10.4,-49.6);cel.add(rb(10.6,39,50,1,k.mat('#17191b',{roughness:.55}),.3));put(cel,rb(5.4,9,.25,.8,k.mat('#5b6064',{roughness:.7})),0,8.5,50);k.part('battery',cel,{at:[0,-8*S,50.3*S]});
  for(const s of [-1,1]){const a=grp(w,s*6.55,2.6,-1.4);a.add(rb(1.5,14,.6,.3,k.mat('#8d9294',{metalness:.6,roughness:.4})));put(a,k.box(.7*S,11.6*S,.02,'#000000'),0,0,.62);k.part(s<0?'sd1':'sd2',a,{az:s*.1})}}
 door.set=v=>{sd.rotation.z=v*Math.PI*.55;bd.rotation.z=v*Math.PI*.56};
 /* mounting fingers: slide into the channel at the bottom, two tabs hold them */
 {const u=k.face(cam,'bottom',0,FL*S,0);for(const x of [-12.5,12.5])put(u,rb(4,5.4,.02,1,BLK),x,0,.02);const f=grp(cam),M=k.mat('#1a1c1e',{roughness:.65,envMapIntensity:.5}),q=grp(u);
  put(q,rb(17,13.6,3,.6,M,.15),-.75,0,.1);for(const s of [-1,1]){put(q,rb(15.6,13,2.4,.7,M,.2),-.75+s*16.4,0,.15);put(q,rb(4.6,6.4,2.2,1.6,M,.4),-.75+s*12.8,0,1.9)}f.attach(q);
  for(const x of [-5.2,1]){const s=new T.Shape,c=-44.6,r=7.6;s.moveTo(-7*S,-34*S);s.lineTo(-7.4*S,-39*S);s.absarc(0,c*S,r*S,Math.PI*.97,Math.PI*2.03,false);s.lineTo(7*S,-34*S);const h=new T.Path;h.absarc(0,c*S,2.7*S,0,Math.PI*2,true);s.holes.push(h);const e=k.mesh(new T.ExtrudeGeometry(s,{depth:2.7*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:28}),M);e.rotation.y=Math.PI/2;put(f,e,x,0,0)}
  k.part('mount',f,{n:[0,-.2,1],at:[0,-44*S,6*S]});k.extra('mount',f)}
};
