/* V-Series IrisX expansion panels, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 43.6 mm. Depth without bracket: 108.0 (rotary), 105.4 (pushbutton), 109.8 (lever), from the user guide, page 218.
   Front measured in the square-on photos, rear in the line drawings on Clear-Com's product pages. The side photo gives the thickness of the end caps and the black plate;
   how far knobs, levers and front blocks stand out is worked out from the photos at an angle and fits the depths in the guide.
   z = 0 is the front of the black plate. d = distance from the nearest end of the panel. */
function buildIrisXE(k,model){
 const T=k.T,U=.05,m=v=>v*U,TY={r:'R',p:'P',l:'L'}[(model||'').slice(-1)]||'R',W=482.6,H=43.6,ZR=-95.2,ZK=.5,ZC=10.2,E=W/2;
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
 const surf=(nu,nv,f,mt,rev)=>{const v=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)v.push(...f(i/nu,j/nv).map(m));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;rev?ix.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2):ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
 const st=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},mixl=(a,p)=>{for(let i=1;i<a.length;i++)if(p<=a[i][0]){const [u,x]=a[i-1],[v,y]=a[i];return x+(y-x)*(p-u)/(v-u||1)}return a[a.length-1][1]};
 const bar=(w,p,mt,x)=>{/* outline p = [z, y], drawn out over a width w to the left of x */const g=k.ext(poly(p),m(w),mt,m(.12));g.rotation.y=-Math.PI/2;return at(F,g,x,0,0)};
 const phil=(G,x,yy,z,r=2.6)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(lathe([[r,0],[r*.92,.7],[r*.58,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(r*.96),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}return g};

 /* ---- case, lid folded over the rear, tabs and screws along the front edge ---- */
 {const L=-ZR-2.7,w=436;box(k.scene,w-2,H-3,L-3,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,0,ZR+L/2+1);box(k.scene,w,1,L,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,-20.6,ZR+L/2);for(const e of [-1,1]){box(k.scene,1,41,L,mat(CASE,{roughness:.9,envMapIntensity:.1}),e*(w/2-.5),.2,ZR+L/2);for(const [z,yy] of [[-11.8,13.4],[-11.8,-15.5],[-55.3,-15.9]]){const G=k.group(k.scene,m(e*w/2),m(yy),m(z));G.rotation.y=e*Math.PI/2;phil(G,0,0,0)}}
  box(k.scene,w+1.4,1,L+1,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,20.9,ZR+L/2-.5);box(R,w+1.4,6.4,1,mat(CASE,{roughness:.9,envMapIntensity:.1}),0,18.2,.7);for(const x of [-130,105.2]){const q=at(R,k.ext(rnd([[-8.7,4],[8.7,4],[8.7,-4],[-8.7,-4]],1),m(1),mat(CASE,{roughness:.9,envMapIntensity:.1}),0),x,15,.2);q.position.z=m(.2);phil(R,x,14.4,1.2)}
  const n=TY=='L'?8:6;for(let c=0;c<n;c++){const x=TY=='L'?-143+c*41.35:-126.2+c*47.3;box(k.scene,10,.2,3.4,dark(),x,21.33,-3.6);box(k.scene,8,.3,3.2,mat('#a4adb2',{metalness:.3,roughness:.5,envMapIntensity:.3}),x,21.4,-3)}
  for(const x of TY=='L'?[-148.5,-47.5,55,157]:[-114.6,-31.2,26.8,109.2]){const g=phil(k.scene,x,21.3,TY=='L'?-12:-14,2.3);g.rotation.x=-Math.PI/2;g.scale.z=.35}
  /* silver rear plate */
  const s=poly([[-w/2+1,-20.4],[w/2-1,-20.4],[w/2-1,15.6],[-w/2+1,15.6]]);hole(s,15.2,-7.2,6.3);R.add(k.ext(s,m(.4),mat('#b4b9bc',{metalness:.4,roughness:.62,envMapIntensity:.36}),0))}
 /* black front plate and the metal ears behind it, both with slots */
 {const slot=(h,e)=>{for(const yy of [16,-16]){const c=new T.Path,X=m(e*232.4),Y=m(yy),r=m(3.4),l=m(1.9);c.absarc(X+l,Y,r,-Math.PI/2,Math.PI/2);c.absarc(X-l,Y,r,Math.PI/2,Math.PI*1.5);c.closePath();h.holes.push(c)}};
  const s=poly([[-E,-H/2],[E,-H/2],[E,H/2],[-E,H/2]]);slot(s,-1);slot(s,1);const o=k.ext(s,m(2.7),mat('#0c0d0f',{roughness:.7}),0);o.position.z=-m(2.7);F.add(o);
  for(const e of [-1,1]){const h=poly([[e*217.5,-H/2+.3],[e*(E-.6),-H/2+.3],[e*(E-.6),H/2-.3],[e*217.5,H/2-.3]]);slot(h,e);const q=k.ext(h,m(2.6),mat(CASE,{roughness:.9,envMapIntensity:.1}),m(.3));q.position.z=-m(5.6);F.add(q)}}

 /* ---- front blocks and end caps ---- */
 const DL=TY=='L'?75.4:80.8,DR=TY=='L'?75.4:110.5,X0=DL-E-2,X1=E-DR+2,PL=()=>mat(BLUE,{roughness:.62,envMapIntensity:.2});
 F.add(k.ext(poly([[X0,-H/2+.4],[X1,-H/2+.4],[X1,H/2-.4],[X0,H/2-.4]]),m(ZK),mat('#0b0c0f',{roughness:.3,envMapIntensity:.24}),0));
 for(const e of [-1,1]){const D=e<0?DL:DR,sx=d=>e*(E-d);
  if(TY!='L'){
   /* block: high next to the end cap, then down to a low flat part */
   const h=d=>mixl([[19.3,8.8],[21,9.2]],d)-6.2*st(28,42,d)-2.4*st(D-3.4,D,d),t=d=>d<D-4.8?21.6:21.6-(d-D+4.8)*1.14,c=[[0,0,1],[.06,0,.25],[.1,.35,.07],[.15,1.2,0]];
   F.add(surf(90,20,(u,v)=>{const d=u<.5?19.3+u*2*24:43.3+(u-.5)*2*(D-43.3),q=t(d),z=h(d),s=v<.5?1:-1,w=v<.5?v:1-v;const i=c.findIndex(a=>w<=a[0]+1e-6),a=i<0?null:c[i];let a1,b1;if(a){a1=a[1];b1=a[2]}else{a1=1.2+(q-1.2)*(w-.15)/.35;b1=0}return [sx(d),s*(q-a1),z*(1-b1*(b1==1?1:.35))]},PL(),e<0));
   F.add(surf(12,1,(u,v)=>[sx(D),t(D)*(1-2*u),v*h(D)*.98],PL(),e<0));F.add(surf(12,1,(u,v)=>[sx(19.3),21.6*(1-2*u),v*8.4],PL(),e<0));
   /* end cap: two smooth ends and a ribbed middle that reaches into the block */
   for(const s of [1,-1]){const a=s>0?11.9:-12.6;bar(18.5,[[5.3,a],[9.7,a],[7.4,s*20.7],[6.6,s*21.6],[5.3,s*21.6]],PL(),e<0?sx(19):sx(.5))}
   const tg=(g)=>[[sx(.5),11.9+g],[sx(19),11.9+g],[sx(28.4+g),8.3+g],[sx(28.4+g),-9.7-g],[sx(19),-12.6-g],[sx(.5),-12.6-g]];
   const b=k.ext(rnd(tg(0),.5),m(4.05),PL(),0);b.position.z=m(5.3);F.add(b);const q=k.ext(rnd([[sx(18.9),12.3],[sx(19.2),12.3],[sx(28.9),8.7],[sx(28.9),-10.1],[sx(19.2),-13],[sx(18.9),-13]],.5),m(.4),dark(),0);q.position.z=m(8.86);F.add(q);
   for(let i=0;i<10;i++){const yy=9.8-i*2.25,dd=yy>8.3?19+(11.9-yy)/3.6*9.4:yy<-9.7?19+(yy+12.6)/2.9*9.4:28.1,z=ZC-.4*(yy/11)**2,L=dd-.7;bar(L,[[9,yy-.72],[z-.4,yy-.66],[z,yy-.3],[z,yy+.3],[z-.4,yy+.66],[9,yy+.72]],PL(),e<0?sx(dd-.1):sx(.5))}
   box(F,16.8,19.9,5.3,PL(),sx(10.6),-.35,2.65)}
  else{
   const B=y=>(y/21.8)**2,di=y=>18.3+2.2*B(y),hh=y=>y>10.3?6.2-.8*(y-10.3)/11.5:y<-13.5?6.2-.8*(-13.5-y)/8.3:6.2;
   const Yv=v=>{const c=[[0,21.6,1],[.05,21.6,.22],[.09,21.2,.06],[.14,20.4,0]],w=v<.5?v:1-v,s=v<.5?1:-1;for(const a of c)if(w<=a[0]+1e-6)return [s*a[1],a[2]];return [s*20.4*(1-(w-.14)/.36),0]};
   F.add(surf(44,60,(u,v)=>{const [y,q]=Yv(v),a=di(y)+.3,b=73+2.4*B(y),d=a+(b-a)*u,z=hh(y)-4*st(b-2.6,b,d);return [sx(d),y,z*(1-q)]},PL(),e<0));F.add(surf(20,1,(u,v)=>{const y=21.6*(1-2*u);return [sx(73+2.4*B(y)),y,v*2.2]},PL(),e<0));
   for(const y of [10.3,-13.5])box(F,53.5,.28,.06,mat('#1c2630'),sx(46.6),y,6.21);
   /* cap: flat outside, sloping inside with a bowed edge */
   F.add(surf(30,8,(u,v)=>{const y=21.6*(1-2*u),e2=st(20.2,21.6,Math.abs(y))*.5;return [sx(13.4+(di(y)-13.4)*Math.min(1,v/.8)),y,v<=.8?ZC-e2-3.4*v/.8:6.8-e2-(v-.8)/.2*3]},PL(),e<0));
   for(const s of [1,-1])bar(12.8,s>0?[[5.3,11.7],[ZC,11.7],[ZC,20.8],[ZC-.8,21.6],[5.3,21.6]]:[[5.3,-10.7],[ZC,-10.7],[ZC,-20.8],[ZC-.8,-21.6],[5.3,-21.6]],PL(),e<0?sx(13.4):sx(.6));
   box(F,12.8,22.6,3.9,PL(),sx(7),.5,7.25);for(let i=0;i<12;i++){const y=10.75-i*1.86;bar(12.4,[[9,y-.58],[9.8,y-.52],[ZC,y-.25],[ZC,y+.25],[9.8,y+.52],[9,y+.58]],PL(),e<0?sx(12.9):sx(.5))}
   surfEnd(e);function surfEnd(e){for(const s of [1,-1])F.add(flatTop(e,s))}function flatTop(e,s){return surf(1,1,(u,v)=>[sx(13.4+(di(21.6)-13.4)*u),s*21.6,5.3+v*(u?1:4.4)],PL(),e<0)}
   box(F,16,19.9,5.3,PL(),sx(10.6),-.35,2.65)}}
 /* plain oval badge: the logo is left out */
 if(TY!='L'){const g=k.group(F,m(E-70.6),m(-.35),m(3)),oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))]));g.add(k.ext(oval(13.6,5.8),m(.7),mat('#2b3743'),m(.25)));const b=k.ext(oval(12.6,4.95),m(.6),mat('#dfe5ee',{roughness:.35}),m(.3));b.position.z=m(.45);g.add(b)}

 /* ---- keysets ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#9da1a3')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'},CO=TY=='L'?8:6;
 /* tapered knob with five hollows; the end stands 12.8 mm in front of the black plate */
 const knob=(c,o)=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[6.05,0],[5.95,1],[5.6,3.4],[5,6.4],[4.35,9.2],[3.95,11.2],[3.6,12.05],[2.9,12.3]],am=[0,0,.35,.8,1,.95,.8,.5],J=pr.length;pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=Math.max(0,1-(f/.36)**2)*am[j]*.95;v.push(Math.cos(a)*m(r-d),Math.sin(a)*m(r-d),m(z))}});for(let j=0;j<J-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(12.3));for(let i=0;i<n;i++)ix.push((J-1)*(n+1)+i,(J-1)*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 for(let i=0;i<CO*2;i++){const c=i%CO,lo=i>=CO,x=TY=='L'?-162.8+c*41.35:-154.7+c*47.55,t=TY=='L'?(lo?-1.2:18.3):lo?-1.1:18.7,on=s=>s.keys?.[i],reg=(id,o,z,e={})=>P(id,o,z,i==0?e:{});
  const ln=(a,b,c,d)=>{const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  if(TY=='L'){ln(.6,0,35.6,0);ln(0,-.5,0,-6);ln(36.1,-.5,36.1,-14.9);ln(.3,-12.2,.3,-16.4);ln(.9,-17,4,-17)}
  else{ln(.6,0,43.8,0);ln(0,-.5,0,-1.5);ln(44.3,-.5,44.3,TY=='R'?-15.4:-14.8);if(TY=='R'){ln(31.4,-16,43.8,-16);const q=box(F,2.2,.62,.05,GR(),x+12.5,t-15.4,ZK+.04);q.rotation.z=-.6;q.castShadow=false}else{ln(11.9,-15.9,25.6,-15.9);ln(33.6,-15.9,37.2,-15.9)}}
  /* window: name, and below it the latch arrows, level, type (drawing on page 58, colours from the photos) */
  {const c=document.createElement('canvas');c.width=338;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const L=TY=='L',d=k.mesh(new T.PlaneGeometry(m(L?28.4:28.2),m(L?8:8.33)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+(L?21.4:29.6)),m(t-(L?5:5.1)),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||{},sig=JSON.stringify([q.n,q.c,q.v,q.ty,q.lt,q.ll]);if(sig==was)return;was=sig;g.fillStyle='#040507';g.fillRect(0,0,338,100);if(q.n){g.fillStyle=q.c;g.font='46px "DejaVu Sans Mono",Menlo,Consolas,monospace';g.textBaseline='alphabetic';g.textAlign='left';const w=g.measureText(q.n).width;g.save();g.translate(28,46);if(w>296)g.scale(296/w,1);g.fillText(q.n,0,0);g.restore();
     for(let j=0;j<20;j++){g.fillStyle=j<8?(j<q.v?'#23a868':'#0c2c1c'):j<14?(j<q.v?'#e8e33a':'#34330f'):j<q.v?'#c32a26':'#3a100f';g.fillRect(30+j*9.6,62,7,17)}g.fillStyle='#eef2f2';g.font='700 19px Arial,sans-serif';g.fillText(q.ty||'',240,78);if(q.ll){g.beginPath();g.moveTo(8,69);g.lineTo(24,69);g.lineTo(16,59);g.fill()}if(q.lt){g.beginPath();g.moveTo(8,73);g.lineTo(24,73);g.lineTo(16,83);g.fill()}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(lathe([[6.7,0],[6.6,.25],[6,.25]],blk(),40));w.add(g);g.add(knob('#454e66',{roughness:.32,envMapIntensity:.24}));const l=lathe([[2,12.2],[2,12.4],[1.4,12.65],[0,12.75]],mat('#2a2d33',{roughness:.4}),24);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#2a2d33');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2.3),m(2.28),mat('#b9bec4',{roughness:.35,envMapIntensity:.3}),m(.6));b.add(q);const z=k.rbox(m(7),m(3.4),m(.2),m(1.6),mat('#b9bec4',{roughness:.35}),m(.05));k.put(b,z,m(4.4),0,m(2.25));glow(z,s=>{const q=on(s);return q&&(COL[q.tc]||null)},'#b9bec4');reg('talk',b,4,{press:1})}
  if(TY=='P'){const g=k.group(F,m(x+5),m(t-9.2),m(ZK));g.add(k.rbox(m(13.4),m(14.4),m(.5),m(1.6),blk(),m(.1)));const b=new T.Group;g.add(b);const c=k.rbox(m(12),m(13),m(4.6),m(1.8),mat('#3a3d41',{roughness:.3,envMapIntensity:.35}),m(.9));b.add(c);const d=k.cyl(m(1.3),m(.25),mat('#6d7276',{roughness:.3}));d.position.set(m(3.6),-m(4.2),m(4.55));b.add(d);glow(c,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#3a3d41');glow(d,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#6d7276');reg('push',b,4,{press:1});
   for(const [dx,a] of [[29.4,-1],[41.2,1]]){const u=k.group(F,m(x+dx),m(t-15.7),m(ZK));u.add(k.ext(poly([[-3,-a*1.35],[3,-a*1.35],[0,a*1.35]]),m(1.1),mat('#5a78d6',{roughness:.45}),m(.3)));reg('updn',u,3.4,{press:1})}}
  if(TY=='L'){const g=k.group(F,m(x-.5),m(t-8.4),m(ZK)),a=new T.Group;g.add(a);box(g,8.8,7,.12,blk(),0,0,.05);const mt=mat('#1c1e21',{roughness:.8,envMapIntensity:.08});
    /* paddle on a narrow stem: thick near the panel, thin at the end, 14.6 mm in front of the black plate */
    box(a,4.2,2.8,4,mt.clone(),0,0,2);const e=k.ext(poly([[2.6,1.5],[4,2.5],[6,2.25],[8.5,1.65],[11,1.4],[14,1.35],[14.1,1.1],[14.1,-1],[13.9,-1.25],[9,-1.6],[4,-2.5],[2.6,-1.5]]),m(7.2),mt,m(.2));e.rotation.y=-Math.PI/2;e.position.x=m(3.6);a.add(e);k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const by=-17.55,l=k.group(F,m(x),m(t+by),m(ZK)),b=k.ext(poly([[5.5,0],[18.5,0],[15.1,3],[9,3]]),m(.7),mat('#a5aaae',{roughness:.4}),m(.12));l.add(glow(b,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#a5aaae'));reg('status',l,3.4);
    const q=k.ext(poly([[22.3,0],[27,0],[30.5,2.8],[26,2.8]]),m(.12),mat('#a3a29c',{roughness:.5}),0);at(F,q,x,t+by,ZK);
    for(const [c,d] of [[21,-1],[32.8,1]]){const u=k.group(F,m(x+c),m(t+by+1.45),m(ZK));u.add(k.ext(poly([[-3,-d*1.4],[3,-d*1.4],[0,d*1.4]]),m(1.5),mat('#4363c4',{roughness:.45}),m(.3)));reg('updn',u,3.4,{press:1})}}}

 /* ---- rear: power, two expansion ports, labels ---- */
 const IK='#23272b',rt=(s,x,yy,h=1.8,o={})=>txt(R,s,x,yy,h,.46,{color:IK,w:500,...o}),rl=(x,yy,w,h)=>{box(R,w,h,.03,new T.MeshBasicMaterial({color:lin(IK)}),x,yy,.44).castShadow=false};
 rt('V-Series Expansion Panel',-197.9,-16);rt('12V',6.3,-17.9);rt('5.0A MAX',21.1,-17.9);rl(11.3,-17.5,3.6,.3);for(let i=0;i<3;i++)rl(10-.1+i*1.35,-18.4,.9,.3);rt('Expansion In',37.9,-17.9);rt('Expansion Out',194.3,-17.9);
 for(const e of [-1,1]){rl(15.2+e*6.3,.4,2.8,.35);rl(15.2+e*7.6,-.9,.35,2.6)}
 {const g=k.group(R,m(15.2),m(-7.2),m(.4));g.add(lathe([[7.4,0],[7.4,.6],[6.9,1],[6.4,1],[6.2,-7]],blk({roughness:.4}),40));const r=lathe([[6.3,.2],[6.2,.9],[5.8,.9],[5.6,-5]],nick(),40);g.add(r);const c=k.cyl(m(6.2),m(.4),blk());c.position.z=-m(5);g.add(c);const kw=k.box(m(2),m(1.4),m(4.4),nick());kw.position.set(0,-m(5.2),-m(2.6));g.add(kw);const i=k.cyl(m(4.3),m(3.4),blk());i.position.z=-m(4.6);g.add(i);for(const [a,b] of [[-1.7,1.6],[1.7,1.6],[-1.7,-1.6],[1.7,-1.6]]){const q=k.cyl(m(.95),m(.05),dark());q.position.set(m(a),m(b),-m(1.18));g.add(q);const o=k.ring(m(1.15),m(.95),m(.05),mat('#34383c'));o.position.set(m(a),m(b),-m(1.19));g.add(o)}P('dc',g,4)}
 const rj=(id,a,b,w,h,led)=>{const g=k.group(R,m(a),m(b),m(.4));g.add(k.frame(m(w),m(h),m(1.4),m(1.2),m(.3),nick()));g.add(k.box(m(w-2),m(h-2),m(.3),dark()));g.add(k.frame(m(w-2.2),m(h-2.2),m(1.1),m(.5),m(.2),blk()));
  if(led)for(const e of [-1,1]){const n=k.box(m(3),m(1.8),m(1.3),mat(e<0?'#c9a02a':'#2c9a4c',{roughness:.35}));n.position.set(m(e*(w/2-3.4)),m(h/2-2.4),m(.45));g.add(n)}else for(const e of [-1,1]){const n=k.box(m(3),m(2.2),m(1.1),blk());n.position.set(m(e*(w/2-2.8)),-m(h/2-2.4),m(.45));g.add(n)}
  const u=led?-1:1;for(let i=0;i<8;i++){const q=k.box(m(.45),m(3),m(.5),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),m(u*(h/2-3.4)),m(.35));g.add(q)}P(id,g,4)};
 rj('expin',38.2,-7.1,16.7,14.3,1);rj('expout',194.4,-7.8,16.2,12.4,0);
 {const g=k.group(R,m(154),m(5.7),m(.42));g.add(k.rbox(m(32),m(6.4),m(.06),m(1),mat(IK),0));g.add(k.put(g,k.rbox(m(31.4),m(5.8),m(.09),m(.8),mat('#c9cdd0'),0),0,0,0));k.put(g,k.text('SERIAL NUMBER',{h:m(2),w:500,color:IK}),0,0,m(.13));P('serial',g,4);
  /* sticker with a bar code, as in the photo; number left out */
  const b=k.group(R,m(11.2),m(7.7),m(.42));b.add(k.rbox(m(31.7),m(6.6),m(.08),m(1),mat('#e9ebec'),0));for(let i=0;i<44;i++){const q=k.box(m([.18,.36,.18,.5,.24][i*7%5]),m(3),m(.02),new T.MeshBasicMaterial({color:lin(IK)}));q.position.set(m(-12.3+i*.57),m(.9),m(.1));q.castShadow=false;b.add(q)}P('serial',b,4)}
 /* bracket for the power supply: comes off, adds 57.4 mm */
 {const D=56.5,g=k.group(R,m(-100),0,m(.4));g.add(k.ext(rnd([[-54.4,-20.4],[-54.4,19.4],[-36.9,19.4],[-36.9,10.8],[21.7,10.8],[21.7,19.4],[54.4,19.4],[54.4,-20.4],[21.7,-20.4],[21.7,-17.4],[-21.7,-17.4],[-21.7,-20.4]],.4),m(1.2),mat(CASE,{roughness:.9,envMapIntensity:.1}),m(.05)));
  const tongue=(a,b,yy,s)=>{const w=b-a,x=(a+b)/2;box(g,w,1.2,D-9,mat(CASE,{roughness:.9,envMapIntensity:.1}),x,yy,(D-9)/2);g.add(surf(6,8,(u,v)=>[a+w*u,yy+s*(s>0?1.6*st(.2,1,v):v<.45?-1.8*st(0,.45,v):-1.8+3*st(.45,1,v))+.6,D-9+v*9],mat(CASE,{roughness:.9,envMapIntensity:.1})));g.add(surf(6,8,(u,v)=>[a+w*u,yy+s*(s>0?1.6*st(.2,1,v):v<.45?-1.8*st(0,.45,v):-1.8+3*st(.45,1,v))-.6,D-9+v*9],mat(CASE,{roughness:.9,envMapIntensity:.1})));box(g,w,1.2,.05,mat(CASE,{roughness:.9,envMapIntensity:.1}),x,yy+s*(s>0?1.6:1.2),D)};
  tongue(-54.4,-36.9,19.7,1);tongue(21.7,54.4,19.7,1);tongue(-54.4,-21.7,-20.7,-1);tongue(21.7,54.4,-20.7,-1);for(const s of [-1,1])box(g,1.3,15.2,D-10,mat(CASE,{roughness:.9,envMapIntensity:.1}),s*58,-13.7,(D-10)/2),box(g,4.4,1.2,D-10,mat(CASE,{roughness:.9,envMapIntensity:.1}),s*56.4,-20.7,(D-10)/2);
  for(const x of [-35.1,35.1])phil(g,x,-4.5,1.3,2.9);P('bracket',g,9);k.extra('bracket',g)}
}
