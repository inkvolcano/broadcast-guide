/* V-Series IrisX 1RU panels, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 43.6 x 117.3 mm (user guide and datasheet).
   Front measured from the square-on photos in the user guide (pages 15 to 18), rear from the line drawing on page 21 and in the datasheet.
   lx, rx, mx + y: left end, right end and keys of the rotary photo (enlarged copies). sx, sy: speaker part. qx, qy: rear drawing. */
function buildIrisX(k,model){
 const T=k.T,U=.05,m=v=>v*U,TY={vi12r:'R',vi12l:'L',vi12p:'P'}[model]||'R',ZF=12,ZK=8.6,ZR=ZF-117.3,W=482.6,H=43.6;
 const lx=p=>(p-3043)/12.51,rx=p=>(p+1517)/12.51,mx=p=>(p-2063)/12.51,y=p=>(289-p)/12.51,sx=p=>(818.5+p/2.885)/6.255,sy=p=>(129.5-p/2.885)/6.255,qx=p=>(p-788)/3.234,qy=p=>(169-p)/3.234;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.7,metalness:.05,side:T.DoubleSide,...o});
 const nick=()=>mat('#cfccc4',{metalness:.85,roughness:.3}),blk=(o={})=>mat('#0f1113',{roughness:.6,envMapIntensity:.07,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),BLUE='#364252',CASE='#2c343d',INK='#eef2f4';
 const F=k.group(null,0,0,0),R=k.group(null,0,0,m(ZR));R.rotation.y=Math.PI;
 const at=(g,o,x,yy,z=0)=>k.put(g,o,m(x),m(yy),m(z)),pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const poly=a=>k.shape(pts(a)),rnd=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=v=>{const l=Math.min(r,d(p,v)*.45)/d(p,v);return [p[0]+(v[0]-p[0])*l,p[1]+(v[1]-p[1])*l]},A=f(q),B=f(e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],...B)});s.closePath();return s};
 const hole=(s,x,yy,r)=>{const c=new T.Path;c.absarc(m(x),m(yy),m(r),0,Math.PI*2);s.holes.push(c)},rect=(s,x,yy,w,h)=>{const c=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](m(x+a),m(yy+b)));c.closePath();s.holes.push(c)};
 const lathe=(p,mt,seg=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const txt=(g,t,x,yy,h,z,o={})=>at(g,k.text(t,{h:m(h),w:700,color:INK,...o}),x,yy,z);
 const box=(g,w,h,d,mt,x,yy,z)=>at(g,k.box(m(w),m(h),m(d),mt),x,yy,z);
 const flat=(sh,mt)=>{const o=k.mesh(new T.ShapeGeometry(sh,20),mt);o.castShadow=false;return o};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* a light that follows the working copy */
 const glow=(o,f,base)=>{const q=o.material;k.screens.push(s=>{const c=f(s);q.color.copy(lin(c||base)).multiplyScalar(c?.8:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.85:0});return o};

 /* ---- case: the body behind the front, with the lid folded over the rear ---- */
 {const L=ZF-ZR-13,w=436;box(k.scene,w,H-1.4,L-9,mat(CASE),0,0,ZR+L/2+4.9);box(k.scene,w,1,L,mat(CASE),0,-H/2+1.2,ZR+L/2+.4);for(const e of [-1,1])box(k.scene,1,H-1.4,L,mat(CASE),e*(w/2-.5),0,ZR+L/2+.4);
  box(k.scene,w+1.4,1,L+2.6,mat(CASE),0,H/2-.5,ZR+L/2);box(R,w+1.4,6.6,1,mat(CASE),0,H/2-3.6,.7);for(const p of [368,1127]){const q=at(R,k.ext(rnd([[-8,4],[8,4],[6.6,-3.4],[-6.6,-3.4]],1),m(1),mat(CASE),0),qx(p),qy(121),.2);q.position.z=m(.2);const g=k.group(R,m(qx(p)),m(qy(121)),m(1.2));g.add(lathe([[2.6,0],[2.4,.7],[1.5,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.5),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}}
  /* silver rear plate */
  const s=poly([[-w/2+1,-H/2+1.2],[w/2-1,-H/2+1.2],[w/2-1,H/2-5],[-w/2+1,H/2-5]]);hole(s,qx(837),qy(190),6.3);rect(s,qx(982),qy(201),12.6,5.4);const o=k.ext(s,m(.4),mat('#a4a9ac',{metalness:.55,roughness:.6,envMapIntensity:.42}),0);R.add(o);
  /* rack ears with slots and a screw, behind the end caps */
  for(const e of [-1,1]){const h=poly([[e*217,-H/2+.4],[e*241,-H/2+.4],[e*241,H/2-.4],[e*217,H/2-.4]]);for(const yy of [16,-16]){const c=new T.Path,X=m(e*232.4),Y=m(yy),r=m(3.7),l=m(2.6);c.absarc(X+l,Y,r,-Math.PI/2,Math.PI/2);c.absarc(X-l,Y,r,Math.PI/2,Math.PI*1.5);c.closePath();h.holes.push(c)}const q=k.ext(h,m(2.4),mat(CASE),0);q.position.z=-m(2.4);F.add(q);
   const n=k.group(F,m(e*225),0,-m(2.4));n.rotation.y=Math.PI;n.add(lathe([[2.4,0],[2.2,.6],[0,.9]],nick(),20))}}

 /* ---- front: black key field ---- */
 const X0=lx(965),X1=rx(188);
 {const s=poly([[X0,-H/2],[X1,-H/2],[X1,H/2],[X0,H/2]]);if(TY=='L')for(let i=0;i<12;i++)rect(s,mx(128)+(i%6)*47.55+5.5,18.7-9.3-(i>5?19.8:0),13.2,13.4);const o=k.ext(s,m(ZK),mat('#0b0c0f',{roughness:.35,envMapIntensity:.22}),m(.4));F.add(o);
  if(TY=='L')box(F,X1-X0-2,H-2,.5,dark(),(X0+X1)/2,0,.6)}
 /* ---- end caps with ribs ---- */
 for(const e of [-1,1]){const X=p=>e*-lx(p),s=rnd([[X(22),H/2-.6],[X(262),H/2-.6],[X(262),y(140)],[X(360),y(185)],[X(360),y(410)],[X(262),y(447)],[X(262),-H/2+.6],[X(22),-H/2+.6]],.9);F.add(k.ext(s,m(10.6),mat(BLUE),m(.7)));
  for(let i=0;i<10;i++){const yy=y(166+i*28.2),a=X(24),b=X(i<1||i>8?325:348);const q=k.cyl(m(.62),m(Math.abs(a-b)),mat(BLUE),{seg:10});q.rotation.y=Math.PI/2;q.position.set(m(Math.min(a,b)),m(yy),m(10.7));F.add(q)}
  for(const yy of [H/2-9.6,-H/2+9.6]){const q=k.box(m(Math.abs(X(22)-X(350))),m(.5),m(.12),dark());at(F,q,(X(22)+X(350))/2,yy-.4*Math.sign(yy),10.62)}}

 /* ---- left module ---- */
 const LM=rnd([[lx(272),H/2-.2],[lx(975),H/2-.2],[lx(1035),y(88)],[lx(1035),y(488)],[lx(975),-H/2+.2],[lx(272),-H/2+.2],[lx(272),y(450)],[lx(370),y(414)],[lx(370),y(181)],[lx(272),y(136)]],1.2);
 const MIC=[lx(545),y(162)],HS=[lx(530),y(418)],USB=[lx(850),y(450)];hole(LM,...MIC,9.4);hole(LM,...HS,9.4);rect(LM,...USB,13.4,6.2);hole(LM,lx(857),y(349),.75);
 F.add(k.ext(LM,m(ZF),mat(BLUE),m(.9)));at(F,k.box(m(60),m(H-3),m(.4),dark()),lx(660),0,.4);
 /* microphone socket: metal ring, black insert with three contacts and a key slot */
 {const g=k.group(F,m(MIC[0]),m(MIC[1]),m(ZF));g.add(lathe([[9.4,-10],[9.4,.8],[9,1.5],[8,1.5],[7,.2],[6.7,-8]],nick(),56));const c=k.cyl(m(6.8),m(4.4),blk());c.position.z=-m(6.4);g.add(c);for(const [a,b] of [[0,4.1],[-4.1,0],[4.1,0]]){const h=k.cyl(m(.85),m(.05),dark());h.position.set(m(a),m(b),-m(1.97));g.add(h);const r=k.ring(m(1.15),m(.85),m(.08),mat('#2c2f33'));r.position.set(m(a),m(b),-m(2));g.add(r)}const q=k.box(m(2.6),m(1.9),m(.06),dark());q.position.set(0,-m(4.7),-m(1.96));g.add(q);P('panelmic',g)}
 /* headset: 4-pin male, key on the left (pin drawing on page 48) */
 {const g=k.group(F,m(HS[0]),m(HS[1]),m(ZF));g.add(lathe([[9.4,-10],[9.4,.8],[9.2,1.6],[8.5,1.6],[8.3,.6],[8.2,-10]],nick(),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=-m(10);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,-9.7],[1.1,-2.4],[.6,-1.4],[0,-1.3]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(8.6),blk());kw.position.set(-m(6.6),0,-m(5.4));g.add(kw);P('headset',g)}
 /* four blue buttons, each with a light */
 for(const [id,bx,by,LX,ly,t,tx,ty,f] of [['micon',778,165,715,93,'MIC ON',790,90,s=>s.mic&&'#ff2b20'],['shiftkey',933,165,870,93,'SHIFT',940,89,s=>s.shift&&'#ff2b20'],['hsel',778,320,713,248,'H/S',771,242,s=>s.hs&&'#ff2b20'],['menukey',933,320,870,248,'MENU',944,242,s=>s.menu&&'#3f8dff']]){
  const g=k.group(F,m(lx(bx)),m(y(by)),m(ZF));g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#2b3644'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));P(id,g,4.5,{press:1});
  const l=k.group(F,m(lx(LX)),m(y(ly)),m(ZF));l.add(lathe([[2.05,0],[1.95,.25],[1.6,.25]],mat('#2b3644'),24));l.add(glow(lathe([[1.6,0],[1.5,.5],[.9,.85],[0,.95]],mat('#7f8b95',{roughness:.35}),24),f,'#a7b2ba'));P(id,l,4.5);txt(F,t,lx(tx),y(ty),1.75,ZF+.06)}
 {const g=k.group(F,m(lx(857)),m(y(349)),m(ZF));const r=k.ring(m(1.1),m(.75),m(.06),mat('#2b3644'));g.add(r);const h=k.cyl(m(.75),m(.05),dark());h.position.z=-m(2);g.add(h);P('reset',g,3)}
 const usb=(id,G,x,yy,z)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(k.frame(m(13.2),m(5.9),m(1.2),m(.55),m(.4),nick()));const i=k.box(m(11.4),m(2),m(1),mat('#e4e6e4'));i.position.set(0,m(1),0);if(id=='usbf')i.material=blk();g.add(i);const b=k.box(m(12.1),m(4.8),m(.2),dark());b.position.z=-m(.6);g.add(b);for(let j=0;j<4;j++){const c=k.box(m(1.1),m(.35),m(.9),mat('#cda54c',{metalness:.8,roughness:.3}));c.position.set(m((j-1.5)*2.2),-m(.25),0);g.add(c)}P(id,g,4)};
 usb('usbf',F,...USB,ZF-.8);

 /* ---- right module: loudspeaker openings follow the photo ---- */
 const RM=rnd([[rx(1250),H/2-.2],[rx(178),H/2-.2],[rx(119),y(88)],[rx(119),y(488)],[rx(178),-H/2+.2],[rx(1250),-H/2+.2],[rx(1250),y(445)],[rx(1148),y(412)],[rx(1148),y(172)],[rx(1250),y(140)]],1.2);
 const CX=713,CY=380,arc=(a,b,t0,t1,th)=>{const n=26,p=new T.Path,o=[],i=[],e=th/2;for(let j=0;j<=n;j++){const t=t0+(t1-t0)*j/n,c=Math.cos(t),s=Math.sin(t);o.push([CX+(a+e)*c,CY-(b+e)*s]);i.push([CX+(a-e)*c,CY-(b-e)*s])}
   /* round ends */
   const cap=(u,v,sg)=>{const q=[],mxx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,r=Math.hypot(u[0]-v[0],u[1]-v[1])/2,A=Math.atan2(u[1]-my,u[0]-mxx);for(let j=1;j<6;j++)q.push([mxx+r*Math.cos(A+sg*j*Math.PI/6),my+r*Math.sin(A+sg*j*Math.PI/6)]);return q};
   const L=[...o,...cap(o[n],i[n],-1),...i.reverse(),...cap(i[n],o[0],-1)];L.forEach(([x,yy],j)=>p[j?'lineTo':'moveTo'](m(sx(x)),m(sy(yy))));p.closePath();RM.holes.push(p)};
 const D=Math.PI/180;[[273,130,40],[323,183,37],[375,235,35],[426,290,25.5],[481,342,10]].forEach(([a,b,l])=>{const g=Math.asin(Math.min(.3,26/a));arc(a,b,Math.PI/2+g,Math.PI+l*D,33);arc(a,b,-l*D,Math.PI/2-g,33)});
 arc(530,395,Math.PI-50.5*D,Math.PI-11*D,31);arc(530,395,11*D,50.5*D,31);arc(590,445,Math.PI-36.5*D,Math.PI-9.7*D,31);arc(590,445,9.7*D,36.5*D,31);
 [[273,107,172],[323,155,232],[375,205,290],[426,262,280],[481,325,172]].forEach(([a,b,w])=>{const t=Math.acos(w/a);arc(a,b,-Math.PI+t,-t,29)});
 for(const p of [362,1055]){const c=new T.Path;c.absellipse(m(sx(p)),m(sy(638)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
 F.add(k.ext(RM,m(ZF),mat(BLUE),m(.3)));at(F,k.box(m(80),m(H-3),m(.4),dark()),rx(620),0,.4);
 {const g=k.group(F,m(sx(CX)),m(sy(CY)),m(ZF));const cone=lathe([[17,-7],[8,-9.4],[0,-9.6]],new T.MeshBasicMaterial({color:lin('#15181b'),side:T.DoubleSide}),48);g.add(cone);
  for(const [x0,y0,x1,y1] of [[150,-88,420,-262],[-150,-88,-420,-262],[0,95,0,340]]){const a=x0/18.05,b=-y0/18.05,c=x1/18.05,d=-y1/18.05,l=Math.hypot(c-a,d-b),q=k.box(m(l),m(1),m(1.6),mat('#33414f'));q.position.set(m((a+c)/2),m((b+d)/2),-m(3));q.rotation.z=Math.atan2(d-b,c-a);g.add(q)}
  /* plain oval badge: the logo is left out */
  const oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))])),e=oval(13.6,5.8);g.add(k.ext(e,m(.9),mat('#2f3b48'),m(.2)));const f=oval(12.8,5.05);const b=k.ext(f,m(.5),mat('#dfe5ee',{roughness:.35}),m(.2));b.position.z=m(.75);g.add(b);P('speaker',g,8)}
 /* translucent knobs with five finger hollows */
 const knob=(R0,h,c,o={})=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[1,0],[1,h*.35],[.99,h*.62],[.9,h*.9],[.8,h]];pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=j>1?Math.max(0,1-(f/.34)**2)*[0,0,.1,.26,.3][j]:0;v.push(Math.cos(a)*m(R0*(r-d)),Math.sin(a)*m(R0*(r-d)),m(z))}});for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(h));for(let i=0;i<n;i++)ix.push(4*(n+1)+i,4*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 for(const [id,p,q,f] of [['mainvol',170,362,s=>s.ml],['auxvol',1275,1055,s=>s.al]]){const w=k.group(F,m(sx(p)),m(sy(590)),m(ZF));w.add(lathe([[7.3,.05],[7,.5],[6.7,.1]],mat('#3a4a5b'),40));const g=new T.Group;w.add(g);g.add(knob(6.5,8,'#4a555f',{roughness:.32,envMapIntensity:.22}));P(id,g,5,{turn:1,press:1});
  const l=k.group(F,m(sx(q)),m(sy(638)),m(ZF-1.2)),e=k.shape([...Array(48)].map((_,i)=>[m(1.8*Math.cos(i*Math.PI/24)),m(4.7*Math.sin(i*Math.PI/24))]));l.add(glow(k.ext(e,m(1.6),mat('#4a5058',{roughness:.35}),m(.5)),f,'#4a5058'));P(id+'led',l,4)}
 {const g=k.group(F,m(sx(160)),m(sy(388)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(glow(lathe([[1.6,0],[1.4,.4],[0,.6]],mat('#39434d'),24),s=>s.cut&&'#ff2b20','#39434d'));P('lscut',g,4)}
 {const g=k.group(F,m(sx(1260)),m(sy(383)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(lathe([[1.6,0],[1.5,.6],[0,.75]],mat('#39434d'),24));P('info',g,4,{press:1})}
 txt(F,'LS CUT',sx(125),sy(335),1.7,ZF+.06);txt(F,'INFO',sx(1275),sy(330),1.7,ZF+.06);txt(F,'MAIN',sx(457),sy(725),1.75,ZF+.06);txt(F,'AUX',sx(963),sy(725),1.75,ZF+.06);
 for(const p of [460,958])at(F,flat(poly([[-2.8,-.65],[2.8,-.65],[2.8,.65]]),new T.MeshBasicMaterial({color:lin(INK)})),sx(p),sy(690),ZF+.04);

 /* ---- twelve keysets ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#8d9092')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'};
 for(let i=0;i<12;i++){const x=mx(128)+(i%6)*47.55,t=18.7-(i>5?19.8:0),first=i==6?'reply':null,p1=i==0,on=s=>s.keys?.[i],reg=(id,o,z,e={})=>P(first||id,o,z,p1||first?e:{});
  /* printed frame line */
  const ln=(a,b,c,d)=>{const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  ln(.6,0,43.8,0);ln(0,-.5,0,-1.5);ln(44.3,-.5,44.3,TY=='R'?-15.4:-14.8);
  if(TY=='R'){ln(31.4,-16,43.8,-16);const q=box(F,2.2,.62,.05,GR(),x+12.5,t-15.4,ZK+.04);q.rotation.z=-.6;q.castShadow=false}else{ln(11.9,-15.9,25.6,-15.9);ln(33.6,-15.9,37.2,-15.9)}
  /* display */
  {const c=document.createElement('canvas');c.width=312;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const d=k.mesh(new T.PlaneGeometry(m(26),m(8.33)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+30.2),m(t-5.1),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||{},sig=JSON.stringify([q.n,q.c,q.v,q.ty,q.lt,q.ll,q.inv,q.two]);if(sig==was)return;was=sig;const bg=q.inv?'#e8ecee':'#040507',fg=q.inv?'#0a0c0e':q.c||'#f4f6f6';g.fillStyle=bg;g.fillRect(0,0,312,100);g.fillStyle=fg;g.font='500 38px Arial,sans-serif';g.textBaseline='alphabetic';
     if(q.two){g.textAlign='center';g.fillText(q.two[0],80,42);g.fillText(q.two[1],230,42)}else{g.textAlign='left';const w=g.measureText(q.n||'').width;g.save();if(w>290)g.scale(290/w,1);g.fillText(q.n||'',q.v!=null?14:8,42);g.restore()}
     if(q.v!=null){g.fillRect(4,10,6,58);for(let j=0;j<20;j++){g.fillStyle=j<q.v?(j<11?'#57d64a':j<15?'#e3c52f':'#d1342b'):'#2c1512';g.fillRect(14+j*7,56,5,8)}g.fillStyle=fg;g.font='600 17px Arial,sans-serif';g.fillText(q.ty||'',162,67);if(q.lt||q.ll){g.fillText((q.ll?'▲':'')+(q.lt?'▼':''),14,92)}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(g);g.add(knob(5.85,9.5,'#2a3350',{roughness:.3,envMapIntensity:.25}));const l=k.cyl(m(1.75),m(.35),mat('#22262d',{roughness:.4}));l.position.z=m(9.4);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#22262d');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2),m(2.28),mat('#9ba1a8',{roughness:.35,envMapIntensity:.3}),m(.6));b.add(q);const z=k.rbox(m(4.6),m(3.2),m(.2),m(1.55),mat('#9ba1a8',{roughness:.35}),m(.05));k.put(b,z,m(5.6),0,m(1.95));glow(z,s=>{const q=on(s);return q&&(COL[q.tc]||null)},'#9ba1a8');reg('talk',b,4,{press:1})}
  if(TY=='L'){const g=k.group(F,m(x+5.5),m(t-9.3),m(ZK-1.6)),a=new T.Group;g.add(a);const s1=poly([[-5.2,5.4],[5.2,5.4],[5.2,-6.2],[-5.2,-6.2]]);
    /* rocker with a ridge across the middle */
    const pr=new T.Shape;[[6.2,-3],[6.2,.6],[4.2,2.2],[1.9,3],[1.6,4.3],[1.2,8.4],[.4,9],[-.9,8.6],[-1.5,3.6],[-3.8,2.2],[-6.2,-.4],[-6.2,-3]].forEach(([u,v],j)=>pr[j?'lineTo':'moveTo'](m(v),m(u)));pr.closePath();const e=new T.ExtrudeGeometry(pr,{depth:m(11.6),bevelEnabled:true,bevelSize:m(.2),bevelThickness:m(.2),bevelSegments:2});e.rotateY(-Math.PI/2);e.translate(m(5.8),0,0);a.add(k.mesh(e,mat('#15171a',{roughness:.8,envMapIntensity:.08})));
    k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const l=k.group(F,m(x+18.4),m(t-14.8),m(ZK));const b=k.ext(rnd([[-6.6,1],[4.2,1],[6.9,-1.4],[-6,-1.4]],.4),m(.5),mat('#4c5054',{roughness:.4}),m(.12));l.add(glow(b,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#4c5054'));reg('status',l,3.4)}
  if(TY=='P'){const g=k.group(F,m(x+5),m(t-9.2),m(ZK));g.add(k.rbox(m(13.4),m(14.4),m(.5),m(1.6),blk(),m(.1)));const b=new T.Group;g.add(b);const c=k.rbox(m(12),m(13),m(4.6),m(1.8),mat('#3a3d41',{roughness:.3,envMapIntensity:.35}),m(.9));b.add(c);const d=k.cyl(m(1.15),m(.25),mat('#6d7276',{roughness:.3}));d.position.set(m(3.6),-m(4.2),m(4.5));b.add(d);glow(c,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#3a3d41');glow(d,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#6d7276');reg('push',b,4,{press:1})}
  if(TY!='R')for(const [d,a] of [['dn',-1],['up',1]]){const g=k.group(F,m(x+(a<0?29.4:41.2)),m(t-15.7),m(ZK));g.add(k.ext(poly([[-3,-a*-1.35*-1],[3,-a*-1.35*-1],[0,a*1.35]]),m(1.1),mat('#5a78d6',{roughness:.45}),m(.3)));reg('updn',g,3.4,{press:1})}}

 /* ---- rear: connectors ---- */
 const IK='#23272b',rt=(s,a,b,h=1.7,o={})=>txt(R,s,qx(a),qy(b),h,.46,{color:IK,...o}),rl=(a,b,c,d)=>{const q=box(R,Math.abs(qx(c)-qx(a))+.3,Math.abs(qy(d)-qy(b))+.3,.03,new T.MeshBasicMaterial({color:lin(IK)}),(qx(a)+qx(c))/2,(qy(b)+qy(d))/2,.44);q.castShadow=false};
 rt('V-Series Panel',126,220);rt('12V 5.0A MAX',837,226,1.6);rt('LAN',910,226,1.6);rt('USB 2.0',982,226,1.6);rt('GPIO',1102,226,1.6);rt('Aux. Audio',1287,226,1.6);rt('Expansion',1416,226,1.6);rt('Matrix (Analog)',1412,124,1.5);rt('1',949,150,1.6);rt('2',949,196,1.6);
 rl(951,160,951,184);rl(951,204,951,226);rl(926,226,951,226);rl(812,168,812,174);rl(812,168,820,168);rl(861,168,861,174);rl(853,168,861,168);
 {const g=k.group(R,m(qx(837)),m(qy(190)),m(.4));g.add(lathe([[7.4,0],[7.4,.6],[6.9,1],[6.4,1],[6.2,-7]],nick(),40));const c=k.cyl(m(6.2),m(.4),blk());c.position.z=-m(5);g.add(c);for(const [a,b] of [[-2,2],[2,2],[-2,-2],[2,-2]]){const q=lathe([[.6,-4.7],[.6,-1],[0,-.7]],nick(),14);q.position.x=m(a);q.position.y=m(b);g.add(q)}P('dc',g,4)}
 const rj=(id,a,b)=>{const g=k.group(R,m(qx(a)),m(qy(b)),m(.4));g.add(k.frame(m(15.6),m(13),m(1.4),m(1.3),m(.4),nick()));const c=k.box(m(13.2),m(10.8),m(.3),dark());g.add(c);const s=new T.Shape;pts([[-6.6,5],[6.6,5],[6.6,-2.6],[3.4,-2.6],[3.4,-5],[-3.4,-5],[-3.4,-2.6],[-6.6,-2.6]].map(([u,v])=>[u,-v])).forEach(([u,v],i)=>s[i?'lineTo':'moveTo'](u,v));const ri=k.frame(m(13.4),m(11),m(1.2),m(.5),m(.2),blk());g.add(ri);for(const e of [-1,1]){const n=k.box(m(3),m(2.6),m(1.1),blk());n.position.set(m(e*5),m(4),m(.5));g.add(n)}for(let i=0;i<8;i++){const q=k.box(m(.45),m(3),m(.5),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),-m(2.6),m(.35));g.add(q)}P(id,g,4)};
 rj('lan',912,151);rj('lan',912,197);rj('matrix',1416,152);rj('expansion',1416,198);
 rl(1378,124,1385,124);rl(1378,124,1378,176);rl(1440,124,1455,124);rl(1455,124,1455,176);
 usb('usbr',R,qx(982),qy(201),.4);
 for(const [a,b,c,d,t] of [[983,1070,127,170,'MAC\nADDRESSES'],[1234,1336,140,160,'SERIAL NUMBER']]){const w=(b-a)/3.234,h=(d-c)/3.234,g=k.group(R,m(qx((a+b)/2)),m(qy((c+d)/2)),m(.42));g.add(k.rbox(m(w),m(h),m(.08),m(1),mat('#c9cdd0'),0));t.split('\n').forEach((s,i,l)=>k.put(g,k.text(s,{h:m(1.9),w:700,color:IK}),0,m((l.length/2-.5-i)*2.6),m(.12)));if(a==983)P('mac',g,4)}
 for(const [id,a,fe] of [['gpio',1102,1],['auxaudio',1288,0]]){const g=k.group(R,m(qx(a)),m(qy(200)),m(.4));const w=fe?38.8:38.3,o=[[-w/2,4.4],[w/2,4.4],[w/2-1.5,-4.4],[-w/2+1.5,-4.4]];const s=rnd(o,1.6);const h=new T.Path(rnd(o.map(([u,v])=>[u*.955,v*.8]),1.3).getPoints(8));s.holes.push(h);g.add(k.ext(rnd([[-26.5,6.2],[26.5,6.2],[26.5,-6.2],[-26.5,-6.2]],1),m(.8),nick(),m(.15)));const q=k.ext(s,m(5.6),nick(),m(.2));g.add(q);const c=k.ext(rnd(o.map(([u,v])=>[u*.95,v*.79]),1.2),m(fe?5.2:1.6),blk(),0);g.add(c);
  for(let i=0;i<25;i++){const r=i<13?0:1,u=(r?i-13-5.5:i-6)*2.76,v=r?-1.42:1.42;const z=fe?k.cyl(m(.62),m(.04),dark()):lathe([[.5,1.6],[.5,4.6],[0,5]],mat('#d9b75c',{metalness:.8,roughness:.3}),12);z.position.set(m(fe?u:-u),m(v),fe?m(5.22):0);g.add(z);if(fe){const y1=k.ring(m(.85),m(.6),m(.03),mat('#cda54c',{metalness:.7}));y1.position.set(m(u),m(v),m(5.2));g.add(y1)}}
  for(const e of [-1,1]){const n=k.cyl(m(2.6),m(4.6),nick(),{seg:6});n.position.set(m(e*23.6),0,m(.6));g.add(n);const i=k.cyl(m(1.4),m(.05),dark());i.position.set(m(e*23.6),0,m(5.22));g.add(i)}P(id,g,5)}
 /* bracket for the power supply: comes off, adds 56.1 mm */
 {const g=k.group(R,m(qx(465)),m(qy(171)),m(.4)),w=(642-288)/3.234,h=41.4;box(g,w,h-2,1.2,mat(CASE),0,0,.6);const pb=(x0,x1,yy)=>box(g,(x1-x0)/3.234,1.2,56.1,mat(CASE),((x0+x1)/2-465)/3.234,yy,28);pb(288,345,h/2);pb(535,642,h/2);pb(288,395,-h/2);pb(533,642,-h/2);for(const p of [279,652])box(g,1.2,15,56.1,mat(CASE),(p-465)/3.234,-h/2+7,28);for(const p of [352,577]){const n=k.group(g,m((p-465)/3.234),m((171-182)/3.234),m(1.2));n.add(lathe([[2.6,0],[2.4,.6],[1.5,1],[0,1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.5),m(.5),m(.05),dark());c.position.z=m(1.03);c.rotation.z=a;n.add(c)}}
  P('bracket',g,9);k.extra('bracket',g)}
}
