/* Insta360 Nano S and Nano, 3D model. Published size 110 x 33 x 21 mm.
   Measured in Insta360's own drawings of the parts (product pages, Specs): Nano S 7.03 pixels per mm, Nano 4.94 pixels per mm.
   Both drawings give the same body. Rounding, seams and the screw: Insta360's product photos of the Nano S.
   All numbers are millimetres. 0,0,0 is the middle. y is up, +z is the side with the button, -z the side where the iPhone goes. */
const NA={};
NA.build=(k,V)=>{
 const T=k.T,put=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p&&p.add(o);return o},PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.05);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const S=V.s,BODY=S?mk('#18191b',{roughness:.6}):mk('#a4a7ab',{roughness:.5}),STRIP=S?mk('#222325',{roughness:.4,metalness:.25}):mk('#999ca0',{roughness:.4}),PANEL=S?mk('#232528',{roughness:.22,metalness:.2}):mk('#adb0b4',{roughness:.25}),SEAM=S?mk('#040405',{roughness:.9}):mk('#5e6165',{roughness:.8}),RING=mk('#17181a',{roughness:.38,metalness:.4}),GLOSS=mk('#08080a',{roughness:.12,metalness:.3}),PIT=mk('#020203',{roughness:1}),STEEL=mk('#a9acb0',{metalness:.8,roughness:.3}),WHITE=mk('#a3a6a9',{roughness:.45}),GOLD=mk('#a8740b',{metalness:.7,roughness:.3}),LED=mk(S?'#7d8186':'#1b1c1d',{roughness:.3}),DOME=mk('#20304a',{transparent:true,opacity:.32,roughness:.03,metalness:.35,depthWrite:false}),tc=S?'#5a5e63':'#73767a';
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setIndex(idx);g.computeVertexNormals();
  const n=g.attributes.normal,c=[0,1,2].map(i=>pos.reduce((a,p)=>a+p[i],0)/pos.length);let d=0;pos.forEach((p,i)=>d+=(p[0]-c[0])*n.getX(i)+(p[1]-c[1])*n.getY(i)+(p[2]-c[2])*n.getZ(i));if(d<0){for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];g.setIndex(idx);g.computeVertexNormals()}return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}const o=surf(rows.flat(),idx,m),v=o.geometry.attributes.normal;
  /* closed loops: same normal at the first and last point, so no line shows where they meet */
  rows.forEach((r,j)=>{const p=j*n,q=p+n-1;if(Math.hypot(...r[0].map((x,i)=>x-r[n-1][i]))<1e-6){const u=new T.Vector3(v.getX(p)+v.getX(q),v.getY(p)+v.getY(q),v.getZ(p)+v.getZ(q)).normalize();v.setXYZ(p,u.x,u.y,u.z);v.setXYZ(q,u.x,u.y,u.z)}});return o};
 const line=(p,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),true,'catmullrom',.02),p.length*2,r,5,true),m);
 /* rounded rectangle, e = 2 is a round corner, a little more is squarer */
 const rr=(w,h,r,e=2,n=14)=>{const o=[],P=(c)=>Math.sign(c)*Math.pow(Math.abs(c),2/e);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([a*(w/2-r)+r*P(Math.cos(t)),b*(h/2-r)+r*P(Math.sin(t))])}return o};
 const circ=(r,n=72)=>[...Array(n)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ShapeGeometry(s,24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,z);g.computeVertexNormals();return k.mesh(g,m)};
 const lathe=(p,m,n=72)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 /* polygon with rounded corners: [x, y, radius] */
 const poly=(p,n=6)=>{const o=[];p.forEach(([x,y,r=0],i)=>{if(!r)return o.push([x,y]);const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],u=[a[0]-x,a[1]-y],v=[b[0]-x,b[1]-y],lu=Math.hypot(...u),lv=Math.hypot(...v),an=Math.acos((u[0]*v[0]+u[1]*v[1])/lu/lv),d=Math.min(r/Math.tan(an/2),lu*.48,lv*.48),A=[x+u[0]/lu*d,y+u[1]/lu*d],B=[x+v[0]/lv*d,y+v[1]/lv*d];for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*A[0]+2*s*t*x+t*t*B[0],s*s*A[1]+2*s*t*y+t*t*B[1]])}});return o};
 /* plate from an outline, from z0 to z1 with a soft edge b */
 const plate=(p,z0,z1,m,b=.2,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ExtrudeGeometry(s,{depth:Math.max(.01,z1-z0-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:1});g.translate(0,0,z0+b);return k.mesh(g,m)};
 const at=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),loop=(w,h,r,e)=>(i,z)=>{const p=rr(w-2*i,h-2*i,Math.max(r-i,.6),e);return [...p,p[0]].map(q=>[...q,z])};
 const turn=(p,rx=0,ry=0,rz=0)=>{const g=new T.Group;g.rotation.set(rx,ry,rz);p.add(g);return g};
 const X=16.5,TP=55,BT=-55,D=10.6,ell=(u)=>1-Math.sqrt(Math.max(0,1-u*u)),is=z=>Math.abs(z)>4.2?6.4*ell((Math.abs(z)-4.2)/6.4):0,it=z=>12*ell(z/D),ib=z=>z>2.5?7.5*ell((z-2.5)/8.1):0;
 const rg=(z,o={})=>{const i=is(z)+(o.i||0),p=poly([[-X+i,(o.b??BT+ib(z))+(o.i||0),o.rb||4.6],[X-i,(o.b??BT+ib(z))+(o.i||0),o.rb||4.6],[X-i,TP-it(z)-(o.i||0),4.6],[-X+i,TP-it(z)-(o.i||0),4.6]],9).map(q=>[...q,z]);return [...p,p[0]]};
 const lid=r=>flat(r.slice(0,-1).map(q=>[q[0],q[1]]),BODY,r[0][2]);
 /* shell on the button side, the strip around the edge */
 {const Z=[...Array(23)].map((_,i)=>1.8+(D-1.8)*Math.sin(i/22*PI/2));root.add(grid([...Z.map(z=>rg(z)),rg(D,{i:.4})],BODY),lid(rg(D,{i:.4})));
  root.add(grid([rg(1.9),rg(1.88,{i:.16}),rg(1.72,{i:.16}),rg(1.7)],SEAM),grid([rg(1.7),rg(-.35)],STRIP));
  root.add(flat(rg(-.35).slice(0,-1).map(q=>[q[0],Math.min(q[1],22)]),STRIP,-.35))}
 /* head: arch underneath, where the iPhone goes */
 {const A=[[620,270],[623,263],[628,256],[634,251],[641,248],[650,247],[658,249],[665,253],[671,260],[675,266],[677.5,270],[678,270]].map(([x,y])=>[D-(x-543)/7.03,TP-(y-5)/7.03]);
  A.pop();for(let i=0;i<=18;i++){const z=-8.55-2.05*Math.sin(i/18*PI/2);A.push([z,17.3+7.1*ell((-z-8.55)/2.05)])}
  const R=A.map(([z,b])=>rg(Math.max(z,-D),{b,rb:4}));R.push(rg(-D,{b:24.4,rb:4,i:.4}));root.add(grid(R,BODY),lid(R[R.length-1]));
  root.add(grid([rg(-.95,{b:18.2,rb:4}),rg(-.97,{b:18.2,i:-.02,rb:4}),rg(-1.12,{b:18.2,i:-.02,rb:4}),rg(-1.14,{b:18.2,rb:4})],SEAM))}
 /* screws in the strip */
 for(const s of [-1,1]){const g=put(root,new T.Group,s*X,49.02,.45);g.rotation.y=s*PI/2;g.add(flat(circ(1.15,30),SEAM,.03),flat(circ(1,30),STEEL,.05),flat([...Array(12)].map((_,i)=>{const r=i%2?.55:.32,a=i*PI/6;return [r*Math.cos(a),r*Math.sin(a)]}),SEAM,.07))}
 /* front with its texts */
 const F=put(root,new T.Group,0,0,D),B=put(root,new T.Group,0,0,-.35);B.rotation.y=PI;const Hd=put(root,new T.Group,0,0,-D);Hd.rotation.y=PI;
 const tx=(p,t,h,x,y,z,r=0)=>{const g=turn(p,0,0,r);g.position.set(x,y,z);g.add(k.text(t,{h,color:p==B&&S?'#8a8e93':tc}));return g};
 if(S){['210°','20.0 MP','FISHEYE HD'].forEach((t,i)=>{const x=11.3-i*1.75,u=Math.max(0,x-10.1),g=put(root,new T.Group,x,37.2,4.25+Math.sqrt(6.4**2-u*u));g.rotation.y=Math.asin(u/6.4);const q=turn(g,0,0,-PI/2);q.add(k.text(t,{h:1.05,color:tc}))});
  F.add(grid([[1.95,.03],[1.8,.03]].map(([r,z])=>[...circ(r),[r,0]].map(q=>[q[0]-.3,q[1]-41,z])),mk(tc)));tx(F,'S',1.9,-.3,-41,.04);tx(root,'Designed by Insta360',1,-.3,-44.75,D+.02);tx(root,'Made in China',1,-.3,-46.7,D+.02);tx(F,'Insta360',2.3,0,-.4,.04,-PI/2)}
 /* panel for the back of the iPhone */
 {const pn=poly([[-15.35,20],[15.35,20],[15.35,-53.4,3.8],[-15.35,-53.4,3.8]],9),in2=poly([[-15,20],[15,20],[15,-53.05,3.5],[-15,-53.05,3.5]],9);B.add(flat(pn,SEAM,.03),flat(in2,PANEL,.06));
  tx(B,S?'Insta360 Nano S':'Insta360 Nano',S?2:1.9,0,-21.3,.1);if(S){tx(B,'Shenzhen Arashi Vision Co., Ltd.',.95,0,-24.8,.1);tx(B,'www.insta360.com',.95,0,-26.9,.1)}else{tx(B,'www.insta360.com',.95,0,-24.6,.1);tx(B,'Shenzhen Arashi Vision Co., Ltd.',.95,0,-26.6,.1)}
  const c=put(B,new T.Group,0,-49.4,.1);c.add(flat(circ(1.55),mk(tc),0),flat(poly([[-.65,-.85,.15],[.65,-.85,.15],[.65,.45,.1],[.25,.85,.1],[-.65,.85,.15]]),PANEL,.03))}
 /* lenses: both sit left of the middle when you look at them */
 for(const [id,p] of [['lens-1',F],['lens-2',Hd]]){const g=put(p,new T.Group,-4.7,37.55,0),r=S?8.7:8.35;g.add(lathe([[r,-.6],[r,.75],[r-.12,.9],[r-.9,1.2],[7.1,1.62],[6.9,1.6]],RING,96),lathe([[6.9,1.6],[6.75,.9],[6.1,.6],[5.9,.75],[5.7,.75],[5.5,.3],[4.4,-.1]],GLOSS,96),lathe([[4.4,-.1],[4.1,.12],[3.9,.12],[3.6,-.4],[2.4,-.7]],mk('#232933',{metalness:.5,roughness:.25}),96),lathe([[2.4,-.7],[1.7,-.3],[.9,-.05],[0,0]],mk('#24153a',{roughness:.08,metalness:.4}),64));
  const q=[];for(let i=0;i<=16;i++){const a=6.9*(1-i/16);q.push([a,1.55+Math.sqrt(14.8**2-a*a)-Math.sqrt(14.8**2-6.9**2)])}g.add(lathe(q,DOME,96));k.part(id,g,{n:[.25,.1,1],at:[0,-5,3],zoom:4.5})}
 /* power and shutter button */
 {const g=put(F,new T.Group,0,11.6,0);g.add(flat(circ(3.72),SEAM,.03),plate(circ(3.55),-.3,.32,STRIP,.12));k.part('power-button',g,{press:1,n:[.15,.1,1],at:[0,0,.4],zoom:3.4})}
 {const g=put(Hd,new T.Group,9.7,S?25.6:26.8,0);g.add(flat(circ(.5),LED,.05));k.part('led-indicator',g,{n:[.15,-.1,1],at:[0,0,.1],zoom:2.6});const on=put(Hd,flat(circ(.5),new T.MeshBasicMaterial({color:'#26d94a'}),.08),9.7,S?25.6:26.8,0);k.extra('standby',on)}
 /* Lightning connector */
 {const g=put(root,new T.Group,0,0,-4.05),o=rr(6.65,1.5,.72);g.add((()=>{const w=turn(g,PI/2);w.add(plate(rr(6.65,1.5,.72),-21.5,-12.4,WHITE,.22));return w})());for(const s of [1,-1]){const c=put(g,new T.Group,0,14.1,s*.75);if(s<0)c.rotation.y=PI;c.add(flat(rr(5.5,2.5,.3),mk('#8f9296'),.02));for(let i=0;i<8;i++)c.add(put(null,flat(rr(.42,2.2,.12),GOLD,.04),-2.31+i*.66,0))}k.part('lightning-connector',g,{n:[.2,-.15,-1],at:[0,14.3,-.8],zoom:3.6})}
 /* openings in the curved bottom: laid on the curve */
 const low=(x,z,w,h,r,m,l)=>{const R=[];for(let j=0;j<=14;j++){const t=-h/2+h*j/14,e=Math.max(0,Math.abs(t)-(h/2-r)),a=Math.max(.02,w/2-r+Math.sqrt(Math.max(0,r*r-e*e))),zz=z+t;R.push([...Array(9)].map((_,i)=>[x-a+2*a*i/8,BT+ib(zz)-l,zz]))}return grid(R,m)};
 const sit=(id,x,z,o,...m)=>{const y=BT+ib(z),g=put(root,new T.Group,x,y,z);for(const q of m){q.position.set(-x,-y,-z);g.add(q)}k.part(id,g,{n:[.2,-1,.75],at:[0,-.08,0],...o})};
 sit('sd-slot',0,3.75,{zoom:4},low(0,3.75,12.3,2,.95,SEAM,.03),low(0,3.75,11.7,1.45,.7,PIT,.06));
 {const d=low(0,7.1,7.9,3.2,.9,STEEL,.03),e=low(0,7.1,7.3,2.6,.75,PIT,.06),f=low(0,7.1,5.2,.7,.1,GLOSS,.09);sit('usb-port',0,7.1,{zoom:3.4},d,e,f)}
 sit('reset-pinhole',8.2,7,{zoom:2.8},low(8.2,7,1.15,1.15,.57,SEAM,.03),low(8.2,7,.85,.85,.42,PIT,.06));root.add(low(-7.8,7,1.15,1.15,.57,SEAM,.03),low(-7.8,7,.85,.85,.42,PIT,.06));
 {const g=put(root,new T.Group,0,TP,.4),w=turn(g,-PI/2);w.add(flat(rr(2,.95,.47),SEAM,.04),flat(rr(1.7,.65,.32),PIT,.07));k.part('microphone',g,{n:[.15,1,.35],at:[0,.1,0],zoom:2.8})}
 /* iPhone X on the connector, screen on the side of the light */
 if(S){const g=put(root,new T.Group,0,19.9-71.8,-4.05),o=rr(70.9,143.6,11,2.3);g.add(plate(o,-3.85,3.85,mk('#0c0c0d',{roughness:.25,metalness:.4}),1.5));const f=turn(g,0,PI,0);f.add(flat(rr(68,140.6,9.6,2.3),GLOSS,3.88));const d=k.screen(63.4,137.2,900,(c,w,h)=>NSS.draw(c,w,h));{const q=rr(65.4,138,8.4,2.3),e=new T.ShapeGeometry(new T.Shape(q.map(v=>new T.Vector2(...v)))),a=e.attributes.position,u=[];for(let i=0;i<a.count;i++)u.push(a.getX(i)/65.4+.5,a.getY(i)/138+.5);e.setAttribute('uv',new T.Float32BufferAttribute(u,2));d.geometry=e}put(f,d,0,0,3.93);f.add(put(null,flat(poly([[-17.5,-70],[17.5,-70],[17.5,-63.8,3],[-17.5,-63.8,3]]),GLOSS,0),0,0,3.96));
  k.part('iphone',g,{n:[.2,.1,-1],at:[0,-20,-3.9],zoom:22});k.extra('phone',g)}
 return root};
