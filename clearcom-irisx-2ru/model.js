/* V-Series IrisX 2RU panels, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 88.1 mm, 117.3 mm deep (24R) or 115.3 mm (32L), from the user guide and datasheet. The depth runs from the volume knobs to the rear plate; plugs and connectors stick out further.
   Front: X, Y = mm from the left and top edge, measured in the square-on photos: user guide page 18 (24R), and the product page of the VI-PNLB-32L.
   The side photo gives the thickness of the end caps and the black plate; how far knobs, levers and front blocks stand out is worked out from the photos at an angle on the product pages.
   z = 0 is the front of the black plate, ZF the flat part of the front blocks. d = distance from the nearest end of the panel.
   Rear: line drawing in the datasheet, page 5. The lower half is the same as on the 1RU panels. */
function buildIrisX2(k,model){
 const T=k.T,U=.05,m=v=>v*U,TY=model=='vi32l'?'L':'R',COLS=TY=='L'?8:6,REP=TY=='L'?24:18,H=88.1,LO=-22.25,ZF=TY=='L'?6.2:3,ZK=.5,ZR=-95.2,ZC=10.2,E=241.3;
 const X=p=>p-241.3,Y=p=>H/2-p,qx=p=>(p-788)/3.234,qy=p=>(169-p)/3.234;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.7,metalness:.05,side:T.DoubleSide,...o});
 const nick=()=>mat('#cfccc4',{metalness:.85,roughness:.3}),blk=(o={})=>mat('#0f1113',{roughness:.6,envMapIntensity:.07,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),BLUE='#364252',CASE='#33404b',INK='#eef2f4';
 const F=k.group(null,0,0,0),R=k.group(null,0,m(LO),m(ZR));R.rotation.y=Math.PI;
 const at=(g,o,x,yy,z=0)=>k.put(g,o,m(x),m(yy),m(z)),pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const poly=a=>k.shape(pts(a)),rnd=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=v=>{const l=Math.min(r,d(p,v)*.45)/d(p,v);return [p[0]+(v[0]-p[0])*l,p[1]+(v[1]-p[1])*l]},A=f(q),B=f(e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],...B)});s.closePath();return s};
 const hole=(s,x,yy,r)=>{const c=new T.Path;c.absarc(m(x),m(yy),m(r),0,Math.PI*2);s.holes.push(c)},rect=(s,x,yy,w,h)=>{const c=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](m(x+a),m(yy+b)));c.closePath();s.holes.push(c)};
 const lathe=(p,mt,seg=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const txt=(g,t,x,yy,h,z,o={})=>at(g,k.text(t,{h:m(h),w:700,color:INK,...o}),x,yy,z);
 const box=(g,w,h,d,mt,x,yy,z)=>at(g,k.box(m(w),m(h),m(d),mt),x,yy,z);
 const flat=(sh,mt)=>{const o=k.mesh(new T.ShapeGeometry(sh,20),mt);o.castShadow=false;return o};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* a light that follows the working copy */
 const glow=(o,f,base)=>{k.screens.push(s=>{const q=o.material,c=f(s),dm=/^#(7a201c|1f6e30|7d5418)$/.test(c); /* dim: ready, not in use */ q.color.copy(lin(c||base)).multiplyScalar(c?(dm?.5:.8):.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?(dm?.1:.85):0});return o};

 /* curved surface from a grid of points */
 const surf=(nu,nv,f,mt,rev,skip)=>{const v=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)v.push(...f(i/nu,j/nv).map(m));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;if(skip&&skip((i+.5)/nu,(j+.5)/nv))continue;rev?ix.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2):ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
 const st=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},mixl=(a,p)=>{for(let i=1;i<a.length;i++)if(p<=a[i][0]){const [u,x]=a[i-1],[v,y]=a[i];return x+(y-x)*(p-u)/(v-u||1)}return a[a.length-1][1]};
 const bar=(w,p,mt,x)=>{/* outline p = [z, y], drawn out over a width w to the left of x */const g=k.ext(poly(p),m(w),mt,m(.12));g.rotation.y=-Math.PI/2;return at(F,g,x,0,0)};
 const phil=(G,x,yy,z,r=2.6)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(lathe([[r,0],[r*.92,.7],[r*.58,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(r*.96),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}return g};
 const PL=()=>mat(BLUE,{roughness:.62,envMapIntensity:.2});

 /* ---- case: the lid covers the top and the upper part of the rear ---- */
 {const L=-ZR-2.7,w=436,LE=Y(51.3),cs=()=>mat(CASE,{roughness:.9,envMapIntensity:.1});box(k.scene,w-2,H-3,L-3,cs(),0,0,ZR+L/2+1);box(k.scene,w,1,L,cs(),0,-H/2+1,ZR+L/2);box(k.scene,w+1.4,1,L+1,cs(),0,H/2-1,ZR+L/2-.5);
  for(const e of [-1,1]){box(k.scene,1,H-2.4,L,cs(),e*(w/2-.5),0,ZR+L/2);for(const [z,yy] of [[-12,-9.5],[-12,-37.8],[-55.6,-37.8]]){const q=k.group(k.scene,m(e*w/2),m(yy),m(z));q.rotation.y=e*Math.PI/2;phil(q,0,0,0)}}
  /* tabs and screws along the front edge */
  for(let c=0;c<COLS;c++){const x=TY=='L'?-143+c*41.35:-126.2+c*47.3;box(k.scene,10,.2,3.4,dark(),x,H/2-.47,-3.6);box(k.scene,8,.3,3.2,mat('#a4adb2',{metalness:.3,roughness:.5,envMapIntensity:.3}),x,H/2-.4,-3)}
  for(const x of TY=='L'?[-148.5,-47.5,55,157]:[-114.6,-31.2,26.8,109.2]){const q=phil(k.scene,x,H/2-.5,TY=='L'?-12:-14,2.3);q.rotation.x=-Math.PI/2;q.scale.z=.35}
  const G=k.group(null,0,0,m(ZR));G.rotation.y=Math.PI;const lid=poly([[-w/2-.7,LE],[w/2+.7,LE],[w/2+.7,H/2-.5],[-w/2-.7,H/2-.5]]);
  /* hexagonal vents, 12 columns of 4 */
  for(let c=0;c<12;c++)for(let r=0;r<4;r++){const x=(113+c*14.36-553)/2.118,yy=Y(12.3+(c%2)*3.75+r*7.55),h=new T.Path;for(let i=0;i<6;i++)h[i?'lineTo':'moveTo'](m(x+3.5*Math.cos(i*Math.PI/3)),m(yy+3.5*Math.sin(i*Math.PI/3)));h.closePath();lid.holes.push(h)}
  const q=k.ext(lid,m(1),cs(),0);q.position.z=m(.2);G.add(q);at(G,k.box(m(90),m(38),m(.2),dark()),(192-553)/2.118,Y(25.5),.1);
  for(const p of [368,1127]){const x=qx(p),t=k.ext(rnd([[-8,2],[8,2],[8,-3],[7,-4.4],[-7,-4.4],[-8,-3]],1),m(1),cs(),0);at(G,t,x,LE,.2);const g=k.group(G,m(x),m(LE-.4),m(1.2));g.add(lathe([[2.6,0],[2.4,.7],[1.5,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.5),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}}
  const s=poly([[-w/2+1,-21.8+1.2],[w/2-1,-21.8+1.2],[w/2-1,16.8],[-w/2+1,16.8]]);hole(s,qx(837),qy(190),6.3);rect(s,qx(982),qy(201),12.6,5.4);R.add(k.ext(s,m(.4),mat('#b4b9bc',{metalness:.4,roughness:.62,envMapIntensity:.36}),0));}
 /* black front plate and the metal ears behind it, both with slots */
 {const slot=(h,e)=>{for(const yy of [38.1,-38.1]){const c=new T.Path,Q=m(e*232.4),V=m(yy),q=m(3.4),l=m(1.9);c.absarc(Q+l,V,q,-Math.PI/2,Math.PI/2);c.absarc(Q-l,V,q,Math.PI/2,Math.PI*1.5);c.closePath();h.holes.push(c)}},b=H/2;
  const s=poly([[-E,-b],[E,-b],[E,b],[-E,b]]);slot(s,-1);slot(s,1);const o=k.ext(s,m(2.7),mat('#0c0d0f',{roughness:.7}),0);o.position.z=-m(2.7);F.add(o);
  for(const e of [-1,1]){const h=poly([[e*217.5,-b+.3],[e*(E-.6),-b+.3],[e*(E-.6),b-.3],[e*217.5,b-.3]]);slot(h,e);const q=k.ext(h,m(2.6),mat(CASE,{roughness:.9,envMapIntensity:.1}),m(.3));q.position.z=-m(5.6);F.add(q)}}

 /* ---- front: black key field, with the bar between the two halves ---- */
 const X0=X(TY=='L'?70:76),X1=X(TY=='L'?412:380),KX=c=>X(TY=='L'?78.5+c*41.35:86.6+c*47.55),KT=[3,23,47.3,67.5].map((v,i)=>Y(TY=='L'?[3.4,23.3,47,66.9][i]:v));
 {const s=poly([[X0,-H/2+.3],[X1,-H/2+.3],[X1,H/2-.3],[X0,H/2-.3]]);F.add(k.ext(s,m(ZK),mat('#0b0c0f',{roughness:.3,envMapIntensity:.24}),0));const b=TY=='L'?[41.8,45.6]:[41.6,46.2];box(F,X1-X0,b[1]-b[0],.4,mat('#1d2024',{roughness:.6}),(X0+X1)/2,Y((b[0]+b[1])/2),ZK)}
 /* ---- end caps with ribs ---- */
 const HB=H/2-.4,hr=yy=>ZC-(TY=='L'?2:.4)*(yy/(TY=='L'?HB:26))**2,B=yy=>(yy/HB)**2,di=yy=>18.6+1.4*B(yy);
 for(const e of [-1,1]){const bx=d=>e*(E-d),in0=e<0?0:1;
  box(F,16.8,50,5.3,PL(),bx(10.6),0,2.65);
  if(TY=='R'){const T1=25.9,T2=-26.2;
   for(const s of [1,-1]){const a=s>0?T1:T2;bar(18.5,[[5.3,a],[9.7,a],[9,s*35],[7.6,s*(HB-.9)],[6.8,s*HB],[5.3,s*HB]],PL(),e<0?bx(19):bx(.5))}
   const tg=[[.5,T1],[19,T1],[26.6,23],[26.6,-23.5],[19,T2],[.5,T2]].map(([d,yy])=>[bx(d),yy]),b=k.ext(rnd(tg,.5),m(4.05),PL(),0);b.position.z=m(5.3);F.add(b);
   const q=k.ext(rnd([[18.9,T1+.4],[19.2,T1+.4],[27.1,23.4],[27.1,-23.9],[19.2,T2-.4],[18.9,T2-.4]].map(([d,yy])=>[bx(d),yy]),.5),m(.4),dark(),0);q.position.z=m(8.86);F.add(q);
   for(let i=0;i<28;i++){const yy=Y(19.1+i*1.86),dd=yy>23?19+(T1-yy)/2.9*7.6:yy<-23.5?19+(yy-T2)/2.7*7.6:26.3,z=hr(yy),L=dd-.7;bar(L,[[9,yy-.62],[z-.4,yy-.57],[z,yy-.25],[z,yy+.25],[z-.4,yy+.57],[9,yy+.62]],PL(),e<0?bx(dd-.1):bx(.5))}}
  else{
   /* flat outside, sloping inside with a bowed edge */
   F.add(surf(60,8,(u,v)=>{const yy=HB*(1-2*u),e2=st(HB-1.4,HB,Math.abs(yy))*.5,z=hr(yy)-e2;return [bx(13.4+(di(yy)-13.4)*Math.min(1,v/.8)),yy,v<=.8?z-(z-6.9)*v/.8:6.9-(v-.8)/.2*3]},PL(),e<0));
   for(const s of [1,-1]){const a=s*25.4,p=[[5.3,a]];for(let i=0;i<=8;i++){const yy=a+(s*(HB-.8)-a)*i/8;p.push([hr(yy),yy])}p.push([hr(HB)-.8,s*HB],[5.3,s*HB]);bar(12.8,p,PL(),e<0?bx(13.4):bx(.6));F.add(surf(1,1,(u,v)=>[bx(13.4+(di(HB)-13.4)*u),s*HB,5.3+v*(u?1.4:hr(HB)-5.8)],PL(),(e<0)==(s>0)))}
   box(F,12.8,51,3.5,PL(),bx(7),0,7.05);for(let i=0;i<26;i++){const yy=Y(18.7+i*2.03),z=hr(yy);bar(12.4,[[8,yy-.62],[z-.4,yy-.56],[z,yy-.27],[z,yy+.27],[z-.4,yy+.56],[8,yy+.62]],PL(),e<0?bx(12.9):bx(.5))}
   /* edge of the block toward the keys */
   F.add(surf(10,40,(u,v)=>{const yy=HB*(1-2*v);return [bx(71+.9*B(yy)+u*2.8),yy,ZF-4*st(0,1,u)]},PL(),e<0));F.add(surf(20,1,(u,v)=>{const yy=HB*(1-2*u);return [bx(73.8+.9*B(yy)),yy,v*2.2]},PL(),e<0))}}

 /* outline of a 32L front block */
 const bk=e=>{const p=[];for(let i=0;i<=12;i++){const yy=HB*(1-i/6);p.push([e*(E-di(yy)-.25),yy])}for(let i=12;i>=0;i--){const yy=HB*(1-i/6);p.push([e*(E-71-.9*B(yy)),yy])}return poly(p)};
 /* ---- left module ---- */
 let LM,MIC,AUX=[X(442.4),Y(79.1)],HS,USB,RST,BT;
 if(TY=='R'){MIC=[X(41.6),Y(11.3)];HS=[X(40.5),Y(32.3)];USB=[X(66.2),Y(35.2)];RST=[X(67.2),Y(26.7)];
  BT=[['micon',60.7,11.7,55.7,5.8,'MIC ON',62,5.6],['shiftkey',73.4,11.7,68.4,5.8,'SHIFT',74.4,5.6],['hsel',60.7,24.3,55.7,18.5,'H/S',60.4,18],['menukey',73.4,24.3,68.4,18.5,'MENU',74.4,18]]}
 else{LM=bk(-1);MIC=[X(34.5),Y(11.5)];HS=[X(34),Y(35)];USB=[X(56.8),Y(41.6)];RST=[X(60),Y(21.4)];
  BT=[['micon',55,12.4,55.2,5.5,'MIC ON',54.7,17.8],['shiftkey',65,12.4,65.3,5.5,'SHIFT',64.9,17.8],['hsel',55,28.6,55.1,21.5,'H/S',54.6,34],['menukey',65,28.6,65.2,21.5,'MENU',64.7,34]];}
 if(TY=='L'){hole(LM,...MIC,8.8);hole(LM,...HS,8.4);rect(LM,...USB,13.4,6.2);F.add(k.ext(LM,m(ZF),PL(),m(.15)))}
 /* 24R blocks: high next to the end cap, then down to a low flat part; rounded toward the keys, with a notch between the two halves */
 else for(const e of [-1,1]){const bx=d=>e*(E-d),hf=(d,yy,D)=>{let z=mixl([[19.3,8.8],[21,9.2]],d)-6.2*(e<0?st(28,38,d):st(26,36.4,d));/* room for the microphone socket and the AUX knob */const [a,b,q]=e<0?[E+MIC[0],MIC[1],9.9]:[E-AUX[0],AUX[1],8.3],s=st(q,q+1.9,Math.hypot(d-a,yy-b));if(z>3)z=3+(z-3)*s;if(e<0){z-=2.4*st(D-3.4,D,d);/* crease under the headset connector */if(yy<.6&&yy>-6)z-=.8*st(36,42,d)*(yy>.1?(.6-yy)/.5:1-st(.1,6,-yy+.1))}return z};
  const DD=yy=>{const p=H/2-yy;return e>0?36.6:mixl([[0,77.2],[5,80.9],[38.6,80.9],[43,78],[45.6,78],[50.4,80.9],[83.8,80.9],[87.9,77.6],[90,77.6]],p)},nv=196,tp=43.75;
  const row=v=>{const w=v<.5?v:1-v,i=Math.round(w*nv),s=v<.5?1:-1;return i<4?[s*(tp-[0,0,.35,1.2][i]),[1,.25,.07,0][i]]:[s*(tp-1.7)*(1-(w-4/nv)/(.5-4/nv)),0]};
  const pt=(u,v)=>{const [yy,q]=row(v),D=DD(yy),d=19.3+u*(D-19.3);return [d,yy,hf(d,yy,D)*(1-q*(q==1?1:.35))]};
  const off=(x,yy)=>e<0&&(Math.hypot(x-MIC[0],yy-MIC[1])<9||Math.hypot(x-HS[0],yy-HS[1])<9.8||Math.abs(x-USB[0])<6.7&&Math.abs(yy-USB[1])<3.1);
  F.add(surf(e<0?124:40,nv,(u,v)=>{const [d,yy,z]=pt(u,v);return [bx(d),yy,z]},PL(),e<0,(u,v)=>{const [d,yy]=pt(u,v);return off(bx(d),yy)}));
  if(e<0)F.add(surf(80,1,(u,v)=>{const yy=tp*(1-2*u);return [bx(DD(yy)),yy,v*.62]},PL(),true));F.add(surf(12,1,(u,v)=>[bx(19.3),tp*(1-2*u),v*8.4],PL(),e<0))}
 {const g=k.group(F,m(MIC[0]),m(MIC[1]),m(ZF));if(TY=='R')g.rotation.z=Math.PI;else g.scale.set(.925,.925,1);g.add(TY=='R'?lathe([[9.9,-.1],[9.9,.5],[9.3,1],[8.1,1],[7.1,.1],[6.8,-2.9]],nick(),56):lathe([[9.6,.1],[9.4,.8],[9,1.5],[8,1.5],[7,.2],[6.7,-6]],nick(),56));const c=k.cyl(m(6.8),m(TY=='R'?.9:3.8),blk());c.position.z=-m(TY=='R'?2.9:5.8);g.add(c);for(const [a,b] of [[0,4.1],[-4.1,0],[4.1,0]]){const h=k.cyl(m(.85),m(.05),dark());h.position.set(m(a),m(b),-m(1.97));g.add(h);const r=k.ring(m(1.15),m(.85),m(.08),mat('#2c2f33'));r.position.set(m(a),m(b),-m(2));g.add(r)}const q=k.box(m(2.6),m(1.9),m(.06),dark());q.position.set(0,-m(4.7),-m(1.96));g.add(q);P('panelmic',g)}
 /* headset: 4-pin male, key on the left (pin drawing on page 48). The lever panel has a wide metal ring around it */
 if(TY=='R'){const g=k.group(F,m(HS[0]),m(HS[1]),0);F.add(k.put(new T.Group,lathe([[11.5,2.5],[11,3.3],[10.7,5],[10.6,8.4],[10.2,9.1],[9.4,9.1]],PL(),64),m(HS[0]),m(HS[1]),0));g.add(lathe([[9.5,8.8],[9.5,9.3],[9.1,9.5],[8.5,9.5],[8.3,8.8],[8.2,.4]],mat('#a9b3b0',{metalness:.7,roughness:.38}),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=m(.3);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,.6],[1.1,6.6],[.6,7.5],[0,7.6]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(7.4),blk());kw.position.set(-m(6.6),0,m(4.3));g.add(kw);P('headset',g)}
 else{const g=k.group(F,m(HS[0]),m(HS[1]),m(ZF));g.add(lathe([[9.4,-6],[9.4,.8],[9.2,1.6],[8.5,1.6],[8.3,.6],[8.2,-6]],nick(),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=-m(6);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,-5.7],[1.1,-2.4],[.6,-1.4],[0,-1.3]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(5),blk());kw.position.set(-m(6.6),0,-m(3.3));g.add(kw);{g.scale.set(.89,.89,1);const f=lathe([[8.6,.2],[8.8,1.5],[9.4,2],[12.2,2],[12.8,1.5],[12.8,0]],nick(),64);g.add(f)}P('headset',g)}
 /* four blue buttons, each with a light */
 const LB=TY=='R'?1:.89,LF={micon:s=>s.mic&&'#ff2b20',shiftkey:s=>s.shift&&'#ff2b20',hsel:s=>s.hs&&'#ff2b20',menukey:s=>s.menu&&'#3f8dff'},
  lamp=(id,a,b,f,r)=>{const l=k.group(F,m(X(a)),m(Y(b)),m(ZF));l.scale.set(r,r,1);l.add(lathe([[2.05,0],[1.95,.25],[1.6,.25]],mat('#2b3644'),24));l.add(glow(lathe([[1.6,0],[1.5,.5],[.9,.85],[0,.95]],mat('#7f8b95',{roughness:.35}),24),f,'#a7b2ba'));P(id,l,4.5)};
 for(const [id,bx,by,lx,ly,t,tx,ty] of BT){const g=k.group(F,m(X(bx)),m(Y(by)),m(ZF));g.scale.set(LB,LB,1);g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#2b3644'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));P(id,g,4.5,{press:1});lamp(id,lx,ly,LF[id],TY=='R'?1:.86);txt(F,t,X(tx),Y(ty),TY=='R'?1.75:1.85,ZF+.06)}
 {const g=k.group(F,m(RST[0]),m(RST[1]),m(ZF));g.add(k.ring(m(1.1),m(.75),m(.06),mat('#2b3644')));const h=k.cyl(m(.75),m(.05),dark());h.position.z=m(.02);g.add(h);P('reset',g,3)}
 const usb=(id,G,x,yy,z)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(k.frame(m(13.2),m(5.9),m(1.2),m(.55),m(.4),nick()));const i=k.box(m(11.4),m(2),m(1),mat('#e4e6e4'));i.position.set(0,m(1),0);if(id=='usbf')i.material=blk();g.add(i);const b=k.box(m(12.1),m(4.8),m(.2),dark());b.position.z=-m(.6);g.add(b);for(let j=0;j<4;j++){const c=k.box(m(1.1),m(.35),m(.9),mat('#cda54c',{metalness:.8,roughness:.3}));c.position.set(m((j-1.5)*2.2),-m(.25),0);g.add(c)}P(id,g,4)};
 usb('usbf',F,...USB,ZF-.5);
 /* dial pad */
 const PAD=TY=='R'?['123#','4560','789*']:['1231','4562','7893','*0#4'];
 PAD.forEach((r,j)=>[...r].forEach((c,i)=>{const L=TY=='L',fn=L&&i==3,g=k.group(F,m(X(L?[26,37.3,48.7,59.9][i]:[42.5,52.5,62.4,72.4][i])),m(Y(L?53.5+j*9.23:57+j*10.15)),m(ZF));g.scale.set(L?1.25:1,L?.94:1,1);
  g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#1b232c'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],L&&!fn?mat('#1c1d20',{roughness:.5}):mat('#4a6cbd',{roughness:.45}),36));const o=new T.Group;o.scale.set(L?.8:1,L?1.064:1,1);o.position.z=m(2.45);g.add(o);if(c=='*')for(const a of [0,1,2]){const q=k.box(m(.6),m(2.6),m(.08),new T.MeshBasicMaterial({color:lin(INK)}));q.rotation.z=a*Math.PI/3;o.add(q)}else o.add(k.text((fn?'F':'')+c,{h:m(3.1),w:700,color:INK}));P(fn?'fkeys':'dialpad',g,6,{press:1});
  if(fn)lamp('fkeys',67.9,53.5+j*9.23,s=>s.f?.[j]&&'#ff2b20',.86)}));

 /* ---- right module: loudspeaker openings follow the photo ---- */
 let RM;const cone=(x,y,r)=>{const g=k.group(F,m(X(x)),m(Y(y)),m(ZF));g.add(lathe(TY=='R'?[[r,-2.4],[0,-2.4]]:[[r,-3.4],[r*.5,-5.4],[0,-5.6]],new T.MeshBasicMaterial({color:lin('#15181b'),side:T.DoubleSide}),56));return g};
 if(TY=='R'){RM=rnd([[X(446),Y(.35)],[X(377.4),Y(.35)],[X(373.8),Y(4.8)],[X(373.8),Y(39)],[X(376.7),Y(43.6)],[X(373.8),Y(48.8)],[X(373.8),Y(84)],[X(377),Y(87.8)],[X(446),Y(87.8)]],.9);
  const CX=X(412.1),CY=Y(40.3),D=Math.PI/180,arc=(a,b,t0,t1,th)=>{const n=26,p=new T.Path,o=[],i=[],e=th/2;for(let j=0;j<=n;j++){const t=t0+(t1-t0)*j/n,c=Math.cos(t),s=Math.sin(t);o.push([CX+(a+e)*c,CY+(b+e)*s]);i.push([CX+(a-e)*c,CY+(b-e)*s])}
    const cap=(u,v)=>{const q=[],mx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,r=Math.hypot(u[0]-v[0],u[1]-v[1])/2,A=Math.atan2(u[1]-my,u[0]-mx);for(let j=1;j<6;j++)q.push([mx+r*.6*Math.cos(A+j*Math.PI/6)*(j>1&&j<5?1:1.35),my+r*.6*Math.sin(A+j*Math.PI/6)*(j>1&&j<5?1:1.35)]);return q};
    const L=[...o,...cap(o[n],i[n]),...i.slice().reverse(),...cap(i[0],o[0])];L.forEach(([x,yy],j)=>p[j?'lineTo':'moveTo'](m(x),m(yy)));p.closePath();RM.holes.push(p)},both=(a,b,t0,t1,th=2.3)=>{arc(a,b,t0,t1,th);arc(a,b,Math.PI-t1,Math.PI-t0,th)};
  [[15,7.3],[19.6,11.2],[23.3,15.3],[26.8,19.6],[30.8,24],[34.6,27.9],[38.7,32.1],[42.2,36.1]].forEach(([a,b],i)=>{const gv=Math.asin(1.9/a),td=Math.atan(.637*a/b),g=1.75/Math.hypot(a*Math.sin(td),b*Math.cos(td)),up=[0,0,0,0,0,10.6,20,26.8][i];
   if(i<5)both(a,b,-(td-g),Math.PI/2-gv);else both(a,b,Math.asin(up/b),Math.PI/2-gv);if(i==5)both(a,b,-(td-g),-Math.asin(11/b));
   both(a,b,-Math.PI/2+gv,i==7?-70.5*D:i==6?-40*D:-(td+g))});
  for(const p of [393.1,431]){const c=new T.Path;c.absellipse(m(X(p)),m(Y(81.6)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
  F.add(k.ext(RM,m(ZF),PL(),m(.15)));at(F,k.box(m(64),m(H-3),m(.4),dark()),X(411),0,.3);
  const g=cone(412.1,40.3,33);for(const e of [-1,1]){const a=[e*8,4.8],b=[e*29,16.9],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=k.box(m(l),m(1),m(1.6),mat('#33414f'));q.position.set(m((a[0]+b[0])/2),m((a[1]+b[1])/2),-m(1.4));q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(q)}
  /* plain oval badge: the logo is left out */
  const oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))])),z=new T.Group;z.position.set(m(.4),-m(.2),0);g.add(z);z.add(k.ext(oval(13.3,5.9),m(.9),mat('#2f3b48'),m(.2)));const b=k.ext(oval(12.6,5.2),m(.5),mat('#dfe5ee',{roughness:.35}),m(.2));b.position.z=m(.75);z.add(b);P('speaker',g,9)}
 else{RM=bk(1);
  /* rows of slots: [top left, top right, bottom left, bottom right]; the lower six mirror the upper six */
  const S=[[[424.4,445,423.1,446.1]],[[420.9,448.6,419.9,449.4]],[[418.9,423.7,418,422.8],[425.3,444,424.7,444.7],[445.6,450.9,446.4,451.3]],[[416.9,424.9,416,424],[426.6,442.7,425.9,443.4],[444.4,452.6,445.2,453.3]],[[415.4,426.2,414.8,425.3],[428.1,441.5,427.3,442.1],[443.1,454.2,443.9,454.7]],[[414.9,427.6,414.2,426.6],[429.3,440.2,428.6,440.9],[441.8,454.7,442.7,455.3]]];
  for(let r=0;r<12;r++)for(const [a,b,c,d] of S[r<6?r:11-r]){const y=10.9+r*4.79,f=r<6?1.55:-1.55;const sh=rnd([[X(a),Y(y-f)],[X(b),Y(y-f)],[X(d),Y(y+f)],[X(c),Y(y+f)]],.5),h=new T.Path(sh.getPoints(4));RM.holes.push(h)}
  for(const p of [430,439.3]){const c=new T.Path;c.absellipse(m(X(p)),m(Y(80)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
  F.add(k.ext(RM,m(ZF),PL(),m(.15)));at(F,k.box(m(50),m(H-3),m(.4),dark()),X(437),0,.3);
  const g=cone(434.7,37.2,24);const d=lathe([[7,-5.6],[5,-4.6],[0,-4]],mat('#1b1d20',{roughness:.3}),36);g.add(d);
  /* the click area is the grille itself */
  const f=flat(k.shape([[-20,6],[-12,28],[12,28],[20,6],[20,-6],[12,-28],[-12,-28],[-20,-6]].map(p=>p.map(m))),new T.MeshBasicMaterial({color:lin('#0c0e10')}));f.position.z=-m(5.7);g.add(f);P('speaker',g,9)}
 /* tapered knob with five hollows; the volume knobs are the same shape, but longer */
 const knob=(c,o,sr=1,sz=1)=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[6.05,0],[5.95,1],[5.6,3.4],[5,6.4],[4.35,9.2],[3.95,11.2],[3.6,12.05],[2.9,12.3]].map(([a,b])=>[a*sr,b*sz]),am=[0,0,.35,.8,1,.95,.8,.5],J=pr.length;pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=Math.max(0,1-(f/.36)**2)*am[j]*.95;v.push(Math.cos(a)*m(r-d),Math.sin(a)*m(r-d),m(z))}});for(let j=0;j<J-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(12.3*sz));for(let i=0;i<n;i++)ix.push((J-1)*(n+1)+i,(J-1)*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 const KN=TY=='R'?[['mainvol',382.2,78.9,393.1,81.6,s=>s.ml],['auxvol',442.4,79.1,431,81.6,s=>s.al]]:[['mainvol',420,79,430,80,s=>s.ml],['auxvol',449.6,79,439.3,80,s=>s.al]];
 for(const [id,p,py,q,ly,f] of KN){const w=k.group(F,m(X(p)),m(Y(py)),m(ZF));w.add(lathe(TY=='R'?[[8.1,-.2],[7.9,.9],[7.4,1.3],[7,1.3]]:[[6.8,0],[6.7,.4],[6,.4]],PL(),48));const g=new T.Group;w.add(g);g.add(TY=='R'?knob('#33404c',{roughness:.5,envMapIntensity:.14},1.14,18.5/12.3):knob('#2c343d',{roughness:.5,envMapIntensity:.14},1,13.3/12.3));if(TY=='L')g.add(lathe([[2.1,13.2],[1.9,13.7],[0,13.9]],mat('#46525f',{roughness:.45}),28));P(id,g,5,{turn:1,press:1});
  const l=k.group(F,m(X(q)),m(Y(ly)),m(ZF-1.3)),e=k.shape([...Array(48)].map((_,i)=>[m(1.8*Math.cos(i*Math.PI/24)),m(4.7*Math.sin(i*Math.PI/24))]));l.add(glow(k.ext(e,m(1.6),mat('#4a5058',{roughness:.35}),m(.5)),f,'#4a5058'));P(id+'led',l,4)}
 if(TY=='R'){for(const [id,x,f,t] of [['lscut',382.1,s=>s.cut&&'#ff2b20','LS CUT'],['info',442.2,()=>0,'INFO']]){const g=k.group(F,m(X(x)),m(Y(67.4)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(glow(lathe(id=='info'?[[1.6,0],[1.5,.6],[0,.75]]:[[1.6,0],[1.4,.4],[0,.6]],mat('#39434d'),24),f,'#39434d'));P(id,g,4,id=='info'?{press:1}:{});txt(F,t,X(x+.2),Y(70.7),1.6,ZF+.06)}}
 for(const [t,x,y,wx,wy] of TY=='R'?[['MAIN',399.8,84.6,400.1,82.7],['AUX',424.5,84.6,424.5,82.7]]:[['MAIN',419.9,71,420.2,69],['AUX',449.7,71,449.8,69]]){txt(F,t,X(x),Y(y),1.75,ZF+.06);at(F,flat(poly([[-2.8,-.65],[2.8,-.65],[2.8,.65]]),new T.MeshBasicMaterial({color:lin(INK)})),X(wx),Y(wy),ZF+.04)}

 /* ---- keysets, four rows ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#8d9092')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'};
 for(let i=0;i<COLS*4;i++){const x=KX(i%COLS),t=KT[i/COLS|0],first=i==REP?'reply':null,p1=i==0,on=s=>s.keys?.[i],reg=(id,o,z,e={})=>P(first||id,o,z,p1||first?e:{});
  const ln=(a,b,c,d)=>{const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  if(TY=='R'){ln(.6,0,43.8,0);ln(0,-.5,0,-1.5);ln(44.3,-.5,44.3,-15.4);ln(31.4,-16,43.8,-16);const q=box(F,2.2,.62,.05,GR(),x+12.5,t-15.4,ZK+.04);q.rotation.z=-.6;q.castShadow=false}
  else{ln(.6,0,35.6,0);ln(0,-.5,0,-6);ln(36.1,-.5,36.1,-15.2);ln(.3,-12.2,.3,-16.7);ln(.9,-17.2,4,-17.2)}
  {const c=document.createElement('canvas');c.width=338;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const d=k.mesh(new T.PlaneGeometry(m(TY=='R'?26:27.4),m(TY=='R'?8.33:7.9)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+(TY=='R'?30.2:20.9)),m(t-(TY=='R'?5.1:4.8)),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||{},sig=JSON.stringify([q.n,q.c,q.v,q.ty,q.lt,q.ll,q.inv,q.two,q.ul]);if(sig==was)return;was=sig;g.fillStyle=q.inv?'#e8ecee':'#040507';g.fillRect(0,0,338,100);const FT='46px "DejaVu Sans Mono",Menlo,Consolas,monospace';if(q.two){g.fillStyle='#f4f6f6';g.font=FT;g.textAlign='center';q.two.forEach((t,j)=>g.fillText(t,95+j*150,46))}else if(q.n){g.fillStyle=q.inv?'#0a0c0e':q.c||'#f4f6f6';g.font='46px "DejaVu Sans Mono",Menlo,Consolas,monospace';g.textBaseline='alphabetic';g.textAlign='left';const w=g.measureText(q.n).width;g.save();g.translate(q.v!=null?28:12,46);if(w>296)g.scale(296/w,1);g.fillText(q.n,0,0);if(q.ul)g.fillRect(0,8,w,4);g.restore();
     if(q.v!=null)for(let j=0;j<20;j++){g.fillStyle=j<8?(j<q.v?'#23a868':'#0c2c1c'):j<14?(j<q.v?'#e8e33a':'#34330f'):j<q.v?'#c32a26':'#3a100f';g.fillRect(30+j*9.6,62,7,17)}g.fillStyle='#eef2f2';g.font='700 19px Arial,sans-serif';g.fillText(q.ty||'',240,78);if(q.ll){g.beginPath();g.moveTo(8,69);g.lineTo(24,69);g.lineTo(16,59);g.fill()}if(q.lt){g.beginPath();g.moveTo(8,73);g.lineTo(24,73);g.lineTo(16,83);g.fill()}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(lathe([[6.7,0],[6.6,.25],[6,.25]],blk(),40));w.add(g);g.add(knob('#454e66',{roughness:.32,envMapIntensity:.24}));const l=lathe([[2,12.2],[2,12.4],[1.4,12.65],[0,12.75]],mat('#2a2d33',{roughness:.4}),24);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#2a2d33');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2.3),m(2.28),mat('#b9bec4',{roughness:.35,envMapIntensity:.3}),m(.6));b.add(q);const z=k.rbox(m(7),m(3.4),m(.2),m(1.6),mat('#b9bec4',{roughness:.35}),m(.05));k.put(b,z,m(4.4),0,m(2.25));glow(z,s=>{const q=on(s);return q&&(COL[q.tc]||null)},'#b9bec4');reg('talk',b,4,{press:1})}
  if(TY=='L'){const g=k.group(F,m(x-.5),m(t-8.4),m(ZK)),a=new T.Group;g.add(a);box(g,8.8,7,.12,blk(),0,0,.05);const mt=mat('#1c1e21',{roughness:.8,envMapIntensity:.08});
    /* paddle on a narrow stem: thick near the panel, thin at the end, 14.6 mm in front of the black plate */
    box(a,4.2,2.8,4,mt.clone(),0,0,2);const e=k.ext(poly([[2.6,1.5],[4,2.5],[6,2.25],[8.5,1.65],[11,1.4],[14,1.35],[14.1,1.1],[14.1,-1],[13.9,-1.25],[9,-1.6],[4,-2.5],[2.6,-1.5]]),m(7.2),mt,m(.2));e.rotation.y=-Math.PI/2;e.position.x=m(3.6);a.add(e);k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const by=-17.75,l=k.group(F,m(x),m(t+by),m(ZK)),b=k.ext(poly([[5.5,0],[18.5,0],[15.1,3],[9,3]]),m(.7),mat('#a5aaae',{roughness:.4}),m(.12));l.add(glow(b,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#a5aaae'));reg('status',l,3.4);
    const q=k.ext(poly([[22.3,0],[27,0],[30.5,2.8],[26,2.8]]),m(.12),mat('#a3a29c',{roughness:.5}),0);at(F,q,x,t+by,ZK);
    for(const [c,d] of [[21,-1],[32.8,1]]){const u=k.group(F,m(x+c),m(t+by+1.45),m(ZK));u.add(k.ext(poly([[-3,-d*1.4],[3,-d*1.4],[0,d*1.4]]),m(1.5),mat('#4363c4',{roughness:.45}),m(.3)));reg('updn',u,3.4,{press:1})}}}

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
 {const D=56,g=k.group(R,m(-100),-m(1.6),m(.4));g.add(k.ext(rnd([[-54.4,-20.4],[-54.4,19.4],[-36.9,19.4],[-36.9,10.8],[21.7,10.8],[21.7,19.4],[54.4,19.4],[54.4,-20.4],[21.7,-20.4],[21.7,-17.4],[-21.7,-17.4],[-21.7,-20.4]],.4),m(1.2),mat(CASE,{roughness:.9,envMapIntensity:.1}),m(.05)));
  const tongue=(a,b,yy,s)=>{const w=b-a,x=(a+b)/2;box(g,w,1.2,D-9,mat(CASE,{roughness:.9,envMapIntensity:.1}),x,yy,(D-9)/2);g.add(surf(6,8,(u,v)=>[a+w*u,yy+s*(s>0?1.6*st(.2,1,v):v<.45?-1.8*st(0,.45,v):-1.8+3*st(.45,1,v))+.6,D-9+v*9],mat(CASE,{roughness:.9,envMapIntensity:.1})));g.add(surf(6,8,(u,v)=>[a+w*u,yy+s*(s>0?1.6*st(.2,1,v):v<.45?-1.8*st(0,.45,v):-1.8+3*st(.45,1,v))-.6,D-9+v*9],mat(CASE,{roughness:.9,envMapIntensity:.1})));box(g,w,1.2,.05,mat(CASE,{roughness:.9,envMapIntensity:.1}),x,yy+s*(s>0?1.6:1.2),D)};
  tongue(-54.4,-36.9,19.7,1);tongue(21.7,54.4,19.7,1);tongue(-54.4,-21.7,-20.7,-1);tongue(21.7,54.4,-20.7,-1);for(const s of [-1,1])box(g,1.3,15.2,D-10,mat(CASE,{roughness:.9,envMapIntensity:.1}),s*58,-13.7,(D-10)/2),box(g,4.4,1.2,D-10,mat(CASE,{roughness:.9,envMapIntensity:.1}),s*56.4,-20.7,(D-10)/2);
  for(const x of [-35.1,35.1])phil(g,x,-4.5,1.3,2.9);P('bracket',g,9);k.extra('bracket',g)}
}
