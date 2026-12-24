/* V-Series IrisX 1RU panels, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 43.6 x 117.3 mm (user guide and datasheet). The depth runs from the volume knobs to the rear plate; plugs and connectors stick out further.
   Front measured from Clear-Com's square-on photos, rear from the line drawing on page 21 and in the datasheet. The side photo gives the thickness of the end caps and the black plate;
   how far knobs, levers and front blocks stand out is worked out from the photos at an angle on the product pages.
   z = 0 is the front of the black plate, ZF the low part of the front blocks. d = distance from the nearest end of the panel.
   lx, y, sx, sy, qx, qy: pixels in the front photos and the rear drawing to mm. */
function buildIrisX(k,model){
 const T=k.T,U=.05,m=v=>v*U,TY={vi12r:'R',vi12l:'L',vi12p:'P'}[model]||'R',W=482.6,H=43.6,ZR=-95.2,ZK=.5,ZC=10.2,E=W/2,ZF=3,lx=p=>(p-3043)/12.51,mx=p=>(p-2063)/12.51,y=p=>(289-p)/12.51,sx=p=>(818.5+p/2.885)/6.255,sy=p=>(129.5-p/2.885)/6.255,qx=p=>(p-788)/3.234,qy=p=>(169-p)/3.234;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.7,metalness:.05,side:T.DoubleSide,...o});
 const nick=()=>mat('#cfccc4',{metalness:.85,roughness:.3}),blk=(o={})=>mat('#0f1113',{roughness:.6,envMapIntensity:.07,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),BLUE='#364252',CASE='#33404b',INK='#eef2f4';
 const at=(g,o,x,yy,z=0)=>k.put(g,o,m(x),m(yy),m(z)),pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const poly=a=>k.shape(pts(a)),rnd=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=v=>{const l=Math.min(r,d(p,v)*.45)/d(p,v);return [p[0]+(v[0]-p[0])*l,p[1]+(v[1]-p[1])*l]},A=f(q),B=f(e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],...B)});s.closePath();return s};
 const hole=(s,x,yy,r)=>{const c=new T.Path;c.absarc(m(x),m(yy),m(r),0,Math.PI*2);s.holes.push(c)},rect=(s,x,yy,w,h)=>{const c=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](m(x+a),m(yy+b)));c.closePath();s.holes.push(c)};
 const lathe=(p,mt,seg=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const txt=(g,t,x,yy,h,z,o={})=>at(g,k.text(t,{h:m(h),w:700,color:INK,...o}),x,yy,z);
 const box=(g,w,h,d,mt,x,yy,z)=>at(g,k.box(m(w),m(h),m(d),mt),x,yy,z);
 const flat=(sh,mt)=>{const o=k.mesh(new T.ShapeGeometry(sh,20),mt);o.castShadow=false;return o};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 const glow=(o,f,base)=>{k.screens.push(s=>{const q=o.material,c=f(s),dm=/^#(7a201c|1f6e30|7d5418)$/.test(c); /* dim: ready, not in use */ q.color.copy(lin(c||base)).multiplyScalar(c?(dm?.5:.8):.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?(dm?.1:.85):0});return o};
 const F=k.group(null,0,0,0),R=k.group(null,0,0,m(ZR));R.rotation.y=Math.PI;
 /* curved surface from a grid of points */
 const surf=(nu,nv,f,mt,rev,skip)=>{const v=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)v.push(...f(i/nu,j/nv).map(m));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;if(skip&&skip((i+.5)/nu,(j+.5)/nv))continue;rev?ix.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2):ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
 const st=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},mixl=(a,p)=>{for(let i=1;i<a.length;i++)if(p<=a[i][0]){const [u,x]=a[i-1],[v,y]=a[i];return x+(y-x)*(p-u)/(v-u||1)}return a[a.length-1][1]};
 const bar=(w,p,mt,x)=>{/* outline p = [z, y], drawn out over a width w to the left of x */const g=k.ext(poly(p),m(w),mt,m(.12));g.rotation.y=-Math.PI/2;return at(F,g,x,0,0)};
 const phil=(G,x,yy,z,r=2.6)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(lathe([[r,0],[r*.92,.7],[r*.58,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(r*.96),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}return g};

 /* ---- case, lid folded over the rear, tabs and screws along the front edge ---- */
 {const L=-ZR-2.7,w=436;box(k.scene,w-2,H-3,L-3,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,0,ZR+L/2+1);box(k.scene,w,1,L,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,-20.6,ZR+L/2);for(const e of [-1,1]){box(k.scene,1,41,L,mat(CASE,{roughness:.9,envMapIntensity:.1}),e*(w/2-.5),.2,ZR+L/2);for(const [z,yy] of [[-11.8,13.4],[-11.8,-15.5],[-55.3,-15.9]]){const G=k.group(k.scene,m(e*w/2),m(yy),m(z));G.rotation.y=e*Math.PI/2;phil(G,0,0,0)}}
  box(k.scene,w+1.4,1,L+1,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,20.9,ZR+L/2-.5);box(R,w+1.4,6.4,1,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,18.2,.7);for(const x of [-130,105.2]){const q=at(R,k.ext(rnd([[-8.7,4],[8.7,4],[8.7,-4],[-8.7,-4]],1),m(1),mat(CASE,{roughness:.9,envMapIntensity:.1}),0),x,15,.2);q.position.z=m(.2);phil(R,x,14.4,1.2)}
  for(let c=0;c<6;c++){const x=-126.2+c*47.3;box(k.scene,10,.2,3.4,dark(),x,21.33,-3.6);box(k.scene,8,.3,3.2,mat('#a4adb2',{metalness:.3,roughness:.5,envMapIntensity:.3}),x,21.4,-3)}
  for(const x of [-114.6,-31.2,26.8,109.2]){const g=phil(k.scene,x,21.3,-14,2.3);g.rotation.x=-Math.PI/2;g.scale.z=.35}
  /* silver rear plate */
  const s=poly([[-w/2+1,-20.4],[w/2-1,-20.4],[w/2-1,15.6],[-w/2+1,15.6]]);hole(s,qx(837),qy(190),6.3);rect(s,qx(982),qy(201),12.6,5.4);R.add(k.ext(s,m(.4),mat('#b4b9bc',{metalness:.4,roughness:.62,envMapIntensity:.36}),0))}
 /* black front plate and the metal ears behind it, both with slots */
 {const slot=(h,e)=>{for(const yy of [16,-16]){const c=new T.Path,X=m(e*232.4),Y=m(yy),r=m(3.4),l=m(1.9);c.absarc(X+l,Y,r,-Math.PI/2,Math.PI/2);c.absarc(X-l,Y,r,Math.PI/2,Math.PI*1.5);c.closePath();h.holes.push(c)}};
  const s=poly([[-E,-H/2],[E,-H/2],[E,H/2],[-E,H/2]]);slot(s,-1);slot(s,1);const o=k.ext(s,m(2.7),mat('#0c0d0f',{roughness:.7}),0);o.position.z=-m(2.7);F.add(o);
  for(const e of [-1,1]){const h=poly([[e*217.5,-H/2+.3],[e*(E-.6),-H/2+.3],[e*(E-.6),H/2-.3],[e*217.5,H/2-.3]]);slot(h,e);const q=k.ext(h,m(2.6),mat(CASE,{roughness:.9,envMapIntensity:.1}),m(.3));q.position.z=-m(5.6);F.add(q)}}

 /* ---- front blocks and end caps ---- */
 const DL=80.8,DR=110.5,X0=DL-E-2,X1=E-DR+2,PL=()=>mat(BLUE,{roughness:.62,envMapIntensity:.2});
 F.add(k.ext(poly([[X0,-H/2+.4],[X1,-H/2+.4],[X1,H/2-.4],[X0,H/2-.4]]),m(ZK),mat('#0b0c0f',{roughness:.3,envMapIntensity:.24}),0));
 const MIC=[lx(545),y(162)],HS=[lx(530),y(418)],USB=[lx(850),y(450)],AUX=[sx(1275),sy(590)];
 for(const e of [-1,1]){const D=e<0?DL:DR,bx=d=>e*(E-d);
  {
   /* block: high next to the end cap, then down to a low flat part */
   const h=d=>mixl([[19.3,8.8],[21,9.2]],d)-6.2*st(28,38,d)-2.4*st(D-3.4,D,d),t=d=>d<D-4.8?21.6:21.6-(d-D+4.8)*1.14,c=[[0,0,1],[.06,0,.25],[.1,.35,.07],[.15,1.2,0]];
   const hf=(d,yy)=>{let z=h(d);/* the ramp makes room for the microphone socket and the AUX knob */const [a,b,q]=e<0?[E+MIC[0],MIC[1],9.9]:[E-AUX[0],AUX[1],8.3],s=st(q,q+1.9,Math.hypot(d-a,yy-b));return z>3?3+(z-3)*s:z};
   /* rows: rounded edge at the top and bottom, even steps between */
   const D1=e<0?D:37.9,nv=92,row=v=>{const w=v<.5?v:1-v,i=Math.round(w*nv),s=v<.5?1:-1;return i<4?[s,[0,0,.35,1.2][i],[1,.25,.07,0][i]]:[s,0,0,(w-4/nv)/(.5-4/nv)]};
   const pt=(u,v)=>{const d=19.3+u*(D1-19.3),q=t(d),w=row(v),yy=w.length>3?w[0]*(q-1.7)*(1-w[3]):w[0]*(q-w[1]);return [d,yy,hf(d,yy)*(1-w[2]*(w[2]==1?1:.35))]};
   const off=(x,yy)=>e<0&&(Math.hypot(x-MIC[0],yy-MIC[1])<9||Math.hypot(x-HS[0],yy-HS[1])<9.8||Math.abs(x-USB[0])<6.7&&Math.abs(yy-USB[1])<3.1);
   F.add(surf(Math.round((D1-19.3)*2),nv,(u,v)=>{const [d,yy,z]=pt(u,v);return [bx(d),yy,z]},PL(),e<0,(u,v)=>{const [d,yy]=pt(u,v);return off(bx(d),yy)}));
   if(e<0)F.add(surf(12,1,(u,v)=>[bx(D),t(D)*(1-2*u),v*h(D)*.98],PL(),e<0));F.add(surf(12,1,(u,v)=>[bx(19.3),21.6*(1-2*u),v*8.4],PL(),e<0));
   /* end cap: two smooth ends and a ribbed middle that reaches into the block */
   for(const s of [1,-1]){const a=s>0?11.9:-12.6;bar(18.5,[[5.3,a],[9.7,a],[7.4,s*20.7],[6.6,s*21.6],[5.3,s*21.6]],PL(),e<0?bx(19):bx(.5))}
   const tg=(g)=>[[bx(.5),11.9+g],[bx(19),11.9+g],[bx(28.4+g),8.3+g],[bx(28.4+g),-9.7-g],[bx(19),-12.6-g],[bx(.5),-12.6-g]];
   const b=k.ext(rnd(tg(0),.5),m(4.05),PL(),0);b.position.z=m(5.3);F.add(b);const q=k.ext(rnd([[bx(18.9),12.3],[bx(19.2),12.3],[bx(28.9),8.7],[bx(28.9),-10.1],[bx(19.2),-13],[bx(18.9),-13]],.5),m(.4),dark(),0);q.position.z=m(8.86);F.add(q);
   for(let i=0;i<10;i++){const yy=9.8-i*2.25,dd=yy>8.3?19+(11.9-yy)/3.6*9.4:yy<-9.7?19+(yy+12.6)/2.9*9.4:28.1,z=ZC-.4*(yy/11)**2,L=dd-.7;bar(L,[[9,yy-.72],[z-.4,yy-.66],[z,yy-.3],[z,yy+.3],[z-.4,yy+.66],[9,yy+.72]],PL(),e<0?bx(dd-.1):bx(.5))}
   box(F,16.8,19.9,5.3,PL(),bx(10.6),-.35,2.65)}
 }
 /* microphone socket: metal ring, black insert with three contacts and a key slot */
 {const g=k.group(F,m(MIC[0]),m(MIC[1]),m(ZF));g.add(lathe([[9.9,-.1],[9.9,.5],[9.3,1],[8.1,1],[7.1,.1],[6.8,-2.9]],nick(),56));const c=k.cyl(m(6.8),m(4.4),blk());c.position.z=-m(6.4);g.add(c);for(const [a,b] of [[0,4.1],[-4.1,0],[4.1,0]]){const h=k.cyl(m(.85),m(.05),dark());h.position.set(m(a),m(b),-m(1.97));g.add(h);const r=k.ring(m(1.15),m(.85),m(.08),mat('#2c2f33'));r.position.set(m(a),m(b),-m(2));g.add(r)}const q=k.box(m(2.6),m(1.9),m(.06),dark());q.position.set(0,-m(4.7),-m(1.96));g.add(q);P('panelmic',g)}
 /* headset: 4-pin male, key on the left (pin drawing on page 48), in a round collar that stands up from the block */
 {const g=k.group(F,m(HS[0]),m(HS[1]),0);F.add(k.put(new T.Group,lathe([[11.5,2.5],[11,3.3],[10.7,5],[10.6,8.4],[10.2,9.1],[9.4,9.1]],PL(),64),m(HS[0]),m(HS[1]),0));g.add(lathe([[9.5,8.8],[9.5,9.3],[9.1,9.5],[8.5,9.5],[8.3,8.8],[8.2,.4]],mat('#a9b3b0',{metalness:.7,roughness:.38}),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=m(.3);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,.6],[1.1,6.6],[.6,7.5],[0,7.6]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(7.4),blk());kw.position.set(-m(6.6),0,m(4.3));g.add(kw);P('headset',g)}
 /* four blue buttons, each with a light */
 for(const [id,bx,by,LX,ly,t,tx,ty,f] of [['micon',778,165,715,93,'MIC ON',790,90,s=>s.mic&&'#ff2b20'],['shiftkey',933,165,870,93,'SHIFT',940,89,s=>s.shift&&'#ff2b20'],['hsel',778,320,713,248,'H/S',771,242,s=>s.hs&&'#ff2b20'],['menukey',933,320,870,248,'MENU',944,242,s=>s.menu&&'#3f8dff']]){
  const g=k.group(F,m(lx(bx)),m(y(by)),m(ZF));g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#2b3644'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));P(id,g,4.5,{press:1});
  const l=k.group(F,m(lx(LX)),m(y(ly)),m(ZF));l.add(lathe([[2.05,0],[1.95,.25],[1.6,.25]],mat('#2b3644'),24));l.add(glow(lathe([[1.6,0],[1.5,.5],[.9,.85],[0,.95]],mat('#7f8b95',{roughness:.35}),24),f,'#a7b2ba'));P(id,l,4.5);txt(F,t,lx(tx),y(ty),1.75,ZF+.06)}
 {const g=k.group(F,m(lx(857)),m(y(349)),m(ZF));const r=k.ring(m(1.1),m(.75),m(.06),mat('#2b3644'));g.add(r);const h=k.cyl(m(.75),m(.05),dark());h.position.z=m(.02);g.add(h);P('reset',g,3)}
 const usb=(id,G,x,yy,z)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(k.frame(m(13.2),m(5.9),m(1.2),m(.55),m(.4),nick()));const i=k.box(m(11.4),m(2),m(1),mat('#e4e6e4'));i.position.set(0,m(1),0);if(id=='usbf')i.material=blk();g.add(i);const b=k.box(m(12.1),m(4.8),m(.2),dark());b.position.z=-m(.6);g.add(b);for(let j=0;j<4;j++){const c=k.box(m(1.1),m(.35),m(.9),mat('#cda54c',{metalness:.8,roughness:.3}));c.position.set(m((j-1.5)*2.2),-m(.25),0);g.add(c)}P(id,g,4)};
 usb('usbf',F,...USB,ZF-.5);

 /* ---- right block: loudspeaker openings follow the photo ---- */
 const RM=rnd([[E-37.7,21.6],[E-105.7,21.6],[E-110.5,16.1],[E-110.5,-16.1],[E-105.7,-21.6],[E-37.7,-21.6]],.9);
 const CX=713,CY=380,arc=(a,b,t0,t1,th)=>{const n=26,p=new T.Path,o=[],i=[],e=th/2;for(let j=0;j<=n;j++){const t=t0+(t1-t0)*j/n,c=Math.cos(t),s=Math.sin(t);o.push([CX+(a+e)*c,CY-(b+e)*s]);i.push([CX+(a-e)*c,CY-(b-e)*s])}
   /* round ends */
   const cap=(u,v,sg)=>{const q=[],mxx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,r=Math.hypot(u[0]-v[0],u[1]-v[1])/2,A=Math.atan2(u[1]-my,u[0]-mxx);for(let j=1;j<6;j++)q.push([mxx+r*Math.cos(A+sg*j*Math.PI/6),my+r*Math.sin(A+sg*j*Math.PI/6)]);return q};
   const L=[...o,...cap(o[n],i[n],-1),...i.reverse(),...cap(i[n],o[0],-1)];L.forEach(([x,yy],j)=>p[j?'lineTo':'moveTo'](m(sx(x)),m(sy(yy))));p.closePath();RM.holes.push(p)};
 const D=Math.PI/180;[[273,130,40],[323,183,37],[375,235,35],[426,290,25.5],[481,342,10]].forEach(([a,b,l])=>{const g=Math.asin(Math.min(.3,26/a));arc(a,b,Math.PI/2+g,Math.PI+l*D,33);arc(a,b,-l*D,Math.PI/2-g,33)});
 arc(530,395,Math.PI-50.5*D,Math.PI-11*D,31);arc(530,395,11*D,50.5*D,31);arc(590,445,Math.PI-36.5*D,Math.PI-9.7*D,31);arc(590,445,9.7*D,36.5*D,31);
 [[273,107,172],[323,155,232],[375,205,290],[426,262,280],[481,325,172]].forEach(([a,b,w])=>{const t=Math.acos(w/a);arc(a,b,-Math.PI+t,-t,29)});
 for(const p of [362,1055]){const c=new T.Path;c.absellipse(m(sx(p)),m(sy(638)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
 F.add(k.ext(RM,m(ZF),PL(),m(.15)));
 {const g=k.group(F,m(sx(CX)),m(sy(CY)),m(ZF));
  for(const [x0,y0,x1,y1] of [[150,-88,420,-262],[-150,-88,-420,-262],[0,95,0,340]]){const a=x0/18.05,b=-y0/18.05,c=x1/18.05,d=-y1/18.05,l=Math.hypot(c-a,d-b),q=k.box(m(l),m(1),m(1.6),mat('#33414f'));q.position.set(m((a+c)/2),m((b+d)/2),-m(1.4));q.rotation.z=Math.atan2(d-b,c-a);g.add(q)}
  /* plain oval badge: the logo is left out */
  const oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))]));g.add(k.ext(oval(13.6,5.8),m(.9),mat('#2f3b48'),m(.2)));const b=k.ext(oval(12.8,5.05),m(.5),mat('#dfe5ee',{roughness:.35}),m(.2));b.position.z=m(.75);g.add(b);P('speaker',g,8)}
 /* tapered knob with five hollows; the volume knobs are the same shape, but longer */
 const knob=(c,o,sr=1,sz=1)=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[6.05,0],[5.95,1],[5.6,3.4],[5,6.4],[4.35,9.2],[3.95,11.2],[3.6,12.05],[2.9,12.3]].map(([a,b])=>[a*sr,b*sz]),am=[0,0,.35,.8,1,.95,.8,.5],J=pr.length;pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=Math.max(0,1-(f/.36)**2)*am[j]*.95;v.push(Math.cos(a)*m(r-d),Math.sin(a)*m(r-d),m(z))}});for(let j=0;j<J-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(12.3*sz));for(let i=0;i<n;i++)ix.push((J-1)*(n+1)+i,(J-1)*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 for(const [id,p,q,f] of [['mainvol',170,362,s=>s.ml],['auxvol',1275,1055,s=>s.al]]){const w=k.group(F,m(sx(p)),m(sy(590)),m(ZF));w.add(lathe([[8.1,-.2],[7.9,.9],[7.4,1.3],[7,1.3]],PL(),48));const g=new T.Group;w.add(g);g.add(knob('#33404c',{roughness:.5,envMapIntensity:.14},1.14,18.5/12.3));P(id,g,5,{turn:1,press:1});
  const l=k.group(F,m(sx(q)),m(sy(638)),m(ZF-1.3)),e=k.shape([...Array(48)].map((_,i)=>[m(1.8*Math.cos(i*Math.PI/24)),m(4.7*Math.sin(i*Math.PI/24))]));l.add(glow(k.ext(e,m(1.6),mat('#4a5058',{roughness:.35}),m(.5)),f,'#4a5058'));P(id+'led',l,4)}
 {const g=k.group(F,m(sx(160)),m(sy(388)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(glow(lathe([[1.6,0],[1.4,.4],[0,.6]],mat('#39434d'),24),s=>s.cut&&'#ff2b20','#39434d'));P('lscut',g,4)}
 {const g=k.group(F,m(sx(1260)),m(sy(383)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(lathe([[1.6,0],[1.5,.6],[0,.75]],mat('#39434d'),24));P('info',g,4,{press:1})}
 txt(F,'LS CUT',sx(125),sy(335),1.7,ZF+.06);txt(F,'INFO',sx(1262),sy(330),1.7,ZF+.06);txt(F,'MAIN',sx(457),sy(725),1.75,ZF+.06);txt(F,'AUX',sx(963),sy(725),1.75,ZF+.06);
 for(const p of [460,958])at(F,flat(poly([[-2.8,-.65],[2.8,-.65],[2.8,.65]]),new T.MeshBasicMaterial({color:lin(INK)})),sx(p),sy(690),ZF+.04);

 /* ---- keysets ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#9da1a3')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'},CO=6;
 for(let i=0;i<CO*2;i++){const c=i%CO,lo=i>=CO,x=mx(128)+c*47.55,t=lo?-1.1:18.7,first=i==6?'reply':null,p1=i==0,on=s=>s.keys?.[i],reg=(id,o,z,e={})=>P(first||id,o,z,p1||first?e:{});
  const ln=(a,b,c,d)=>{const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  ln(.6,0,43.8,0);ln(0,-.5,0,-1.5);ln(44.3,-.5,44.3,TY=='R'?-15.4:-14.8);
  if(TY=='R'){ln(31.4,-16,43.8,-16);const q=box(F,2.2,.62,.05,GR(),x+12.5,t-15.4,ZK+.04);q.rotation.z=-.6;q.castShadow=false}else{if(TY=='P')ln(11.9,-15.9,25.6,-15.9);ln(33.6,-15.9,37.2,-15.9)}
  /* window: name, and below it the latch arrows, level, type (drawing on page 58, colours from the photos) */
  {const c=document.createElement('canvas');c.width=338;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const L=0,d=k.mesh(new T.PlaneGeometry(m(L?28.4:28.2),m(L?8:8.33)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+(L?21.4:29.6)),m(t-(L?5:5.1)),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||{},sig=JSON.stringify([q.n,q.c,q.v,q.ty,q.lt,q.ll,q.inv,q.two,q.ul]);if(sig==was)return;was=sig;g.fillStyle=q.inv?'#e8ecee':'#040507';g.fillRect(0,0,338,100);const FT='46px "DejaVu Sans Mono",Menlo,Consolas,monospace';if(q.two){g.fillStyle='#f4f6f6';g.font=FT;g.textAlign='center';q.two.forEach((t,j)=>g.fillText(t,95+j*150,46))}else if(q.n){g.fillStyle=q.inv?'#0a0c0e':q.c||'#f4f6f6';g.font='46px "DejaVu Sans Mono",Menlo,Consolas,monospace';g.textBaseline='alphabetic';g.textAlign='left';const w=g.measureText(q.n).width;g.save();g.translate(28,46);if(w>296)g.scale(296/w,1);g.fillText(q.n,0,0);if(q.ul)g.fillRect(0,8,w,4);g.restore();
     if(q.v!=null)for(let j=0;j<20;j++){g.fillStyle=j<8?(j<q.v?'#23a868':'#0c2c1c'):j<14?(j<q.v?'#e8e33a':'#34330f'):j<q.v?'#c32a26':'#3a100f';g.fillRect(30+j*9.6,62,7,17)}g.fillStyle='#eef2f2';g.font='700 19px Arial,sans-serif';g.fillText(q.ty||'',240,78);if(q.ll){g.beginPath();g.moveTo(8,69);g.lineTo(24,69);g.lineTo(16,59);g.fill()}if(q.lt){g.beginPath();g.moveTo(8,73);g.lineTo(24,73);g.lineTo(16,83);g.fill()}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(lathe([[6.7,0],[6.6,.25],[6,.25]],blk(),40));w.add(g);g.add(knob('#454e66',{roughness:.32,envMapIntensity:.24}));const l=lathe([[2,12.2],[2,12.4],[1.4,12.65],[0,12.75]],mat('#2a2d33',{roughness:.4}),24);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#2a2d33');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2.3),m(2.28),mat('#b9bec4',{roughness:.35,envMapIntensity:.3}),m(.6));b.add(q);const z=k.rbox(m(7),m(3.4),m(.2),m(1.6),mat('#b9bec4',{roughness:.35}),m(.05));k.put(b,z,m(4.4),0,m(2.25));glow(z,s=>{const q=on(s);return q&&(COL[q.tc]||null)},'#b9bec4');reg('talk',b,4,{press:1})}
  if(TY=='P'){const g=k.group(F,m(x+5),m(t-9.2),m(ZK));g.add(k.rbox(m(13.4),m(14.4),m(.5),m(1.6),blk(),m(.1)));const b=new T.Group;g.add(b);const c=k.rbox(m(12),m(13),m(4.6),m(1.8),mat('#3a3d41',{roughness:.3,envMapIntensity:.35}),m(.9));b.add(c);const d=k.cyl(m(1.3),m(.25),mat('#6d7276',{roughness:.3}));d.position.set(m(3.6),-m(4.2),m(4.55));b.add(d);glow(c,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#3a3d41');glow(d,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#6d7276');reg('push',b,4,{press:1});
   for(const [dx,a] of [[29.4,-1],[41.2,1]]){const u=k.group(F,m(x+dx),m(t-15.7),m(ZK));u.add(k.ext(poly([[-3,-a*1.35],[3,-a*1.35],[0,a*1.35]]),m(1.1),mat('#5a78d6',{roughness:.45}),m(.3)));reg('updn',u,3.4,{press:1})}}
  if(TY=='L'){const g=k.group(F,m(x+5),m(t-8.9),m(ZK)),a=new T.Group;g.add(k.rbox(m(13.9),m(11.4),m(.08),m(.8),new T.MeshBasicMaterial({color:lin('#020203')}),0));for(const [w,h,u,v] of [[13.9,.35,0,5.7],[13.9,.35,0,-5.7],[.35,11.4,6.95,0],[.35,11.4,-6.95,0]])box(g,w,h,.3,mat('#202327',{roughness:.4}),u,v,.1);g.add(a);
    /* round rocker with a flat paddle across it */
    const mt=mat('#1d1f22',{roughness:.7,envMapIntensity:.1}),b=k.ext(poly([...Array(17)].map((_,j)=>{const q=j*Math.PI/16;return [2.6*Math.sin(q),5.1*Math.cos(q)]})),m(12.4),mt,m(.15));b.rotation.y=-Math.PI/2;b.position.x=m(6.2);a.add(b);const p=k.ext(poly([[1.5,1.3],[8.9,1.2],[9.1,1],[9.1,-1],[8.9,-1.2],[1.5,-1.6]]),m(12.8),mt.clone(),m(.15));p.rotation.y=-Math.PI/2;p.position.x=m(6.4);p.position.y=-m(.3);a.add(p);k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const l=k.group(F,m(x),m(t),m(ZK));for(const q of [[[12.8,-13.3],[15.8,-13.3],[12.9,-16.1]],[[16.5,-13.9],[22.8,-13.9],[26.4,-17.2],[13.8,-17.2],[13.3,-16.8]]])l.add(glow(k.ext(poly(q),m(.6),mat('#a5aaae',{roughness:.4}),m(.1)),s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#a5aaae'));reg('status',l,3.4);
    for(const [dx,a] of [[29.1,-1],[40.8,1]]){const u=k.group(F,m(x+dx),m(t-15.7),m(ZK));u.add(k.ext(poly([[-3,-a*1.35],[3,-a*1.35],[0,a*1.35]]),m(1.1),mat('#5a78d6',{roughness:.45}),m(.3)));reg('updn',u,3.4,{press:1})}}}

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
 /* bracket for the power supply: comes off, adds 56.4 mm */
 {const D=56,g=k.group(R,m(-100),0,m(.4));g.add(k.ext(rnd([[-54.4,-20.4],[-54.4,19.4],[-36.9,19.4],[-36.9,10.8],[21.7,10.8],[21.7,19.4],[54.4,19.4],[54.4,-20.4],[21.7,-20.4],[21.7,-17.4],[-21.7,-17.4],[-21.7,-20.4]],.4),m(1.2),mat(CASE,{roughness:.9,envMapIntensity:.1}),m(.05)));
  const tongue=(a,b,yy,s)=>{const w=b-a,x=(a+b)/2;box(g,w,1.2,D-9,mat(CASE,{roughness:.9,envMapIntensity:.1}),x,yy,(D-9)/2);g.add(surf(6,8,(u,v)=>[a+w*u,yy+s*(s>0?1.6*st(.2,1,v):v<.45?-1.8*st(0,.45,v):-1.8+3*st(.45,1,v))+.6,D-9+v*9],mat(CASE,{roughness:.9,envMapIntensity:.1})));g.add(surf(6,8,(u,v)=>[a+w*u,yy+s*(s>0?1.6*st(.2,1,v):v<.45?-1.8*st(0,.45,v):-1.8+3*st(.45,1,v))-.6,D-9+v*9],mat(CASE,{roughness:.9,envMapIntensity:.1})));box(g,w,1.2,.05,mat(CASE,{roughness:.9,envMapIntensity:.1}),x,yy+s*(s>0?1.6:1.2),D)};
  tongue(-54.4,-36.9,19.7,1);tongue(21.7,54.4,19.7,1);tongue(-54.4,-21.7,-20.7,-1);tongue(21.7,54.4,-20.7,-1);for(const s of [-1,1])box(g,1.3,15.2,D-10,mat(CASE,{roughness:.9,envMapIntensity:.1}),s*58,-13.7,(D-10)/2),box(g,4.4,1.2,D-10,mat(CASE,{roughness:.9,envMapIntensity:.1}),s*56.4,-20.7,(D-10)/2);
  for(const x of [-35.1,35.1])phil(g,x,-4.5,1.3,2.9);P('bracket',g,9);k.extra('bracket',g)}
}
