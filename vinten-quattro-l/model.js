/* Vinten Quattro-L studio pedestal (V3852-0003). Sizes in mm, scaled by 1/70. x = rear (the lobe with the crab/steer pedal), y = up from the underside of the base, z = left-hand side.
   Plan, sections and heights were read from the vector drawings in Vinten's technical data sheet, scaled to the 740 mm steering ring. Turret details and the stowage: operators guide p. 8. */
window.QTL_BUILD=k=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,star,sm,arc}=Q,{A,B,R,G,W,S}=Q,PI=Math.PI,rad=d=>d*PI/180;
 const root=k.group(null,0,-9.6,0);root.scale.setScalar(1/70);
 const base=k.group(root,0,0,0),turn=(p,a)=>{const g=k.group(p,0,0,0);g.rotation.y=rad(a);return g};
 /* ---- outline of one lobe (u along the lobe, v to the side), mirrored and repeated three times ---- */
 const P=(r,d)=>[r*Math.cos(rad(d)),r*Math.sin(rad(d))];
 const O=[[557,0],[554,55],[549,88],[543,103],[530,109],P(487,14),P(424,18),P(381,22),P(348,26),P(328,30),P(311,34),P(298,38),P(288,42),P(281,46),P(275,50),P(271,54),P(269.5,60)];
 const E=[[542,0],[540,50],[536,80],[530,93],[517,99],P(468,14),P(407,18),P(370,22),P(336,26),P(315,30),P(299,34),P(286,38),P(277,42),P(270,46),P(265,50),P(261,54),P(256,60)];
 const I=[[500,0],[499,35],[496,60],[491,70],[480,75],[440,80],[372,97],[317,116],P(294,26),P(277,30),P(263,34),P(253,38),P(245,42),P(239,46),P(234,50),P(231,54),P(229,60)];
 const N=10,dense=p=>{const o=[];for(let i=0;i<p.length-1;i++)for(let j=0;j<N;j++){const t=j/N,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)],L=i<4?0:1;o.push([0,1].map(q=>L?.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t):b[q]+(c[q]-b[q])*t))}o.push(p.at(-1));return o};
 const Od=dense(O),Ed=dense(E),Id=dense(I),lin=(u,t)=>{for(let i=1;i<t.length;i++)if(u<=t[i][0]||i==t.length-1){const [a,b]=t[i-1],[c,d]=t[i],f=Math.max(0,Math.min(1,(u-a)/(c-a)));return b+(d-b)*f}};
 const hE=u=>lin(u,[[120,243],[250,236],[356,222],[503,186],[535,177]]),hI=u=>lin(u,[[110,270],[250,264],[356,247],[500,213]]),hP=u=>lin(u,[[90,288],[195,285],[250,281],[356,266]]);
 /* full closed ring from a half-lobe function (point -> [u,v,h]) */
 const ringOf=f=>{const o=[];for(let q=0;q<3;q++)for(const s of [-1,1]){const n=Od.length;for(let i=0;i<n-1;i++){const j=s<0?n-1-i:i,[u,v,h]=f(j),a=rad(q*120),y=s*v;o.push([u*Math.cos(a)-y*Math.sin(a),h,-(u*Math.sin(a)+y*Math.cos(a))])}}return o};
 const band=(rs,mt)=>{const g=new T.BufferGeometry,v=[],ix=[],n=rs[0].length;for(const r of rs)for(const p of r)v.push(...p);for(let j=0;j<rs.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 const off=(L,d)=>i=>{const [u,v]=L[i],r=Math.hypot(u,v);return [u*(1-d/r),v*(1-d/r)]},mb=m(A,.75),mc=m(B,.75);
 const body=k.group(base,0,0,0);
 body.add(band([ringOf(i=>[...off(Od,9)(i),0]),ringOf(i=>[...off(Od,9)(i),21])],m(R)));
 body.add(band([ringOf(i=>[...off(Od,9)(i),21]),ringOf(i=>[...off(Od,2)(i),22]),ringOf(i=>[...Od[i],30]),ringOf(i=>[...Od[i],70]),ringOf(i=>[...off(Od,2)(i),78]),ringOf(i=>[...off(Od,6)(i),79.5])],m(R,.8)));
 const top=i=>hE(Ed[i][0]);
 body.add(band([ringOf(i=>[...off(Od,6)(i),79.5]),ringOf(i=>{const a=off(Od,8)(i),b=Ed[i];return [a[0]+(b[0]-a[0])*.35,a[1]+(b[1]-a[1])*.35,79.5+(top(i)-12-79.5)*.75]}),ringOf(i=>{const a=off(Od,8)(i),b=Ed[i];return [a[0]+(b[0]-a[0])*.6,a[1]+(b[1]-a[1])*.6,top(i)-10]}),ringOf(i=>[...Ed[i],top(i)])],mb));
 const C=i=>{const a=Math.atan2(Id[i][1],Id[i][0]);return [196*Math.cos(a),196*Math.sin(a)]},st=i=>Id[i][0]>358,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const cut=(i,U)=>{if(!st(i))return Id[i];const c=C(i);return mix(Id[i],c,(Id[i][0]-U)/(Id[i][0]-c[0]))};
 body.add(band([ringOf(i=>[...Ed[i],top(i)]),ringOf(i=>[...Id[i],st(i)?hI(Id[i][0]):hP(Id[i][0])-6])],mb));
 body.add(band([ringOf(i=>[...Id[i],st(i)?hI(Id[i][0])-2:hP(Id[i][0])-6]),ringOf(i=>[...cut(i,358),st(i)?247:hP(Id[i][0])-5])],mc));
 body.add(band([ringOf(i=>[...cut(i,358),st(i)?247:hP(Id[i][0])-5]),ringOf(i=>[...cut(i,355),hP(Math.min(355,Id[i][0]))])],mb));
 body.add(band([0,.3,.6,1].map(t=>ringOf(i=>{const p=mix(cut(i,355),C(i),t);return [...p,hP(p[0])]})),mb));
 /* point and direction on the side wall of lobe q, side s, at distance u and height h */
 const wall=(q,s,u,h)=>{let i=0;while(i<Od.length-2&&Od[i+1][0]>u)i++;const f=(L,d=0)=>{const a=off(L,d)(i),b=off(L,d)(i+1),t=(a[0]-u)/((a[0]-b[0])||1);return a[1]+(b[1]-a[1])*t},vo=f(Od,6),ve=f(Ed),v=h<79.5?f(Od):vo+(ve-vo)*Math.pow(Math.min(1,(h-79.5)/(hE(u)-79.5)),1.7),a=rad(q*120),y=s*v;return [u*Math.cos(a)-y*Math.sin(a),h,-(u*Math.sin(a)+y*Math.cos(a))]};
 const wpatch=(q,s,u0,u1,h0,h1,o,mt)=>{const g=new T.BufferGeometry,v=[],ix=[],X=16,Y=4,n=[];for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++)n.push(new T.Vector3(...wall(q,s,u0+(u1-u0)*i/X,h0+(h1-h0)*j/Y)));const e1=n[X].clone().sub(n[0]),e2=n[Y*(X+1)].clone().sub(n[0]),nn=e1.cross(e2).normalize();const c=n[Math.floor(n.length/2)];const ax=new T.Vector3(Math.cos(rad(q*120)),0,-Math.sin(rad(q*120)));const lat=c.clone().sub(ax.clone().multiplyScalar(c.dot(ax)));lat.y=0;if(nn.dot(lat)<0)nn.negate();for(const p of n){p.addScaledVector(nn,o);v.push(p.x,p.y,p.z)}for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const a=j*(X+1)+i;ix.push(a,a+1,a+X+1,a+1,a+X+2,a+X+1)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const w=k.mesh(g,mt);w.material=w.material.clone();w.material.side=T.DoubleSide;return {w,c,nn}};
 /* a frame that stands on the wall: +z outward, y up */
 const seat=(q,s,u,h)=>{const r=wpatch(q,s,u-6,u+6,h-6,h+6,0,m(A)),g=k.group(base,0,0,0);g.position.copy(r.c);const y=new T.Vector3(0,1,0),z=r.nn,x=y.clone().cross(z).normalize();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,z.clone().cross(x),z));return g};
 for(let q=0;q<3;q++)for(const s of [1,-1]){
  const ap=k.group(base,0,0,0);ap.add(wpatch(q,s,364,499,90,168,1,m('#2c2f31',.7)).w);ap.add(wpatch(q,s,371,492,95,162,2.2,m('#020303',.95)).w);k.part('aperture',ap,{at:wall(q,s,432,130),n:wpatch(q,s,430,434,120,130,0,m(A)).nn.toArray(),zoom:13});
  for(let i=0;i<5;i++){const u=366+i*25,ve=lin(u,[[356,137],[407,126],[454,113],[517,99]]),vi=lin(u,[[356,102],[440,80],[480,75]]),b=k.rbox(16,ve-vi-4,9,1.5,m(A,.75),.8),g=turn(base,q*120);b.rotation.set(-PI/2,0,s*.18);b.position.set(u,(hE(u)+hI(u))/2-1,-s*(ve+vi)/2);b.rotation.x+=s*-.0;g.add(b)}
  if(s>0){const g=turn(base,q*120+60),st=k.box(3,50,5,m('#5b6164'));st.position.set(269,54,0);st.rotation.y=PI/2;g.add(st);k.part('position',st,{n:[1,0,0],zoom:9})}}
 /* ---- twin wheels, 160 mm ---- */
 const wh=[];for(let q=0;q<3;q++){const g=turn(base,q*120),w=k.group(g,439,52,0);for(const s of [1,-1]){const c=k.group(w,0,0,s*36);const t=k.cyl(80,30,m('#17191a',.9));k.put(c,t,0,0,-15);for(const f of [1,-1]){const h=k.group(c,0,0,f*15.2);h.rotation.y=f>0?0:PI;h.add(k.ring(66,61,.6,m(G)));h.add(k.cyl(30,1.4,m(G)));h.add(k.cyl(12,4,m(S)))}}const ax=k.cyl(9,72,m(S));k.put(w,ax,0,0,-36);k.put(w,k.box(30,52,30,m(G)),0,14,0);wh.push(w);k.part('wheels',w,{at:[0,-40,52],n:[0,-.3,1],zoom:12})}
 /* steer / jack changeover knob */
 {const g=seat(0,-1,315,112),kn=new T.Group;g.add(k.cyl(28.5,3,m(B)));kn.add(k.cyl(25,3,m(R)));k.put(kn,k.rbox(47,12,11,3,m('#33373a',.5),1.5),0,0,2);k.put(g,kn,0,0,3);root.userData.jk=kn;k.part('jackknob',g,{zoom:9})}
 /* cable clamp */
 {const g=seat(2,-1,280,64);g.add(k.rbox(44,30,8,3,m(B)));const c=k.group(g,0,6,8);c.add(k.rbox(40,72,14,4,m(B),1.5));k.put(c,k.rbox(38,68,13,4,m(A),1.5),0,0,16);k.put(c,k.cyl(11,8,m(G)),0,14,29);k.put(c,k.box(41,40,2,m(R)),0,-6,14);k.part('cable',g,{zoom:9})}
 /* crab/steer pedal */
 {const g=k.group(base,0,0,0),p=k.group(g,0,0,0),sh=k.plate([[190,-59],[228,-57],[272,-34],[272,34],[228,57],[190,59]].map(([x,y])=>[x,y]),17,m(B),3);sh.rotation.x=-PI/2;sh.position.y=0;const t=k.group(p,190,290,0);t.rotation.z=-.16;sh.position.x=-190;t.add(sh);root.userData.pd=t;const l=k.face(g,'top',292,hP(292)+1,0);l.rotation.z=0;for(const [n,z] of [['3',-13],['1',13]]){const a=k.text(n,{h:13});a.rotation.set(-PI/2,0,PI/2);k.put(g,a,306,hP(306)+1.2,z);const f=k.plate([[-6,-5],[6,-5],[6,1],[3,1],[3,6],[-3,6],[-3,1],[-6,1]],.6,m(W),.1);f.rotation.set(-PI/2,0,PI/2);k.put(g,f,287,hP(287)+1,z)}k.part('pedal',p,{at:[232,308,0],n:[.2,1,0],zoom:10})}
 /* trim weight stowage on the two front lobes */
 for(const q of [1,2]){const g=turn(base,q*120),s=k.group(g,0,0,0);[253,277,300,325].forEach((u,i)=>{const y=hP(u),r=k.rbox(22,178,2,3,m(R),.3);r.rotation.x=-PI/2;k.put(s,r,u,y,0);if(i>1)return;const ww=k.rbox(15,170,13,3,m('#4c5154',.45),1.2);ww.rotation.x=-PI/2;k.put(s,ww,u,y,0);const l=k.box(16,14,1.4,m(R));k.put(s,l,u,y+7,0)});k.part('stowage',s,{at:[288,hP(288)+8,0],n:[0,1,0],zoom:11})}
 /* ---- turret ---- */
 base.add(lathe([[206,286],[204,294],[197,298],[195,302],[195,343],[191,349],[0,349]],m(A),96));
 const cor=[0,120,240];for(const c of cor){const g=turn(base,c),b=k.plate([[104,-82],[150,-82],[194,-47],[194,47],[150,82],[104,82]],39,m(B),3);b.rotation.x=-PI/2;b.position.y=348;g.add(b);for(const v of [0]){const f=k.face(g,'rear',194.3,369,v);f.add(k.ring(9,7,.3,m(G)));f.add(k.cyl(7,.2,m(R)))}}
 const face=d=>{const g=turn(base,d),f=k.face(g,'rear',195,322,0);return f};
 for(const z of [-172,172]){const g=k.group(base,0,387,z);g.add(lathe([[7.5,0],[7.5,6],[5,7],[5,14],[11,15],[11,19],[9,20.5],[0,20.5]],m('#b9c0c2',.3)));k.part('spigot',g,{at:[0,18,0],n:[0,1,.4*Math.sign(z)],zoom:8})}
 /* pressure gauge */
 const gau=()=>{};
 {const f=face(212);f.add(k.cyl(24,10,m(A)));k.put(f,k.ring(23,19.6,2.4,m(S,.35)),0,0,10);k.put(f,k.cyl(19.6,.6,m('#eef0ee')),0,0,10);const z=(b)=>rad(225-270*b/18);const sec=(a,b,c)=>{const p=[...arc(0,0,18,z(a),z(b),14),...arc(0,0,13.5,z(b),z(a),14)];k.put(f,k.plate(p.reverse(),.2,m(c),.02),0,0,10.7)};sec(0,3.5,'#e9c319');sec(16.3,18,'#cf2f25');for(let i=0;i<=18;i+=2){const a=z(i),t=k.box(3.4,.7,.2,m('#17191a'));t.position.set(Math.cos(a)*16,Math.sin(a)*16,11);t.rotation.z=a;f.add(t)}const n=k.group(f,0,0,11.2),nb=k.box(17,1.3,.4,m('#17191a'));nb.position.x=6;n.add(nb);n.add(k.cyl(2.2,.8,m('#17191a')));root.userData.gz=z;root.userData.gn=n;k.part('gauge',f,{n:[0,0,1],at:[0,0,12],zoom:7})}
 /* Schrader valve, drag control */
 {const f=face(152);f.add(k.cyl(22,8,m(A)));k.put(f,k.cyl(18,.6,m(R)),0,0,8);for(const a of [.6,2.5,4.7])k.put(f,k.cyl(2,.8,m(S)),Math.cos(a)*14,Math.sin(a)*14,8.6);k.put(f,k.cyl(7,8,m('#a88a45',.35),{seg:6}),0,0,8);const c=k.cyl(5.4,15,m('#a4abad',.3));k.put(f,c,0,0,16);root.userData.vc=c;k.part('valve',f,{n:[0,0,1],at:[0,0,30],zoom:7})}
 {const f=face(124);f.add(k.cyl(21,5,m(A)));k.put(f,k.ring(20,18.5,.5,m(W)),0,0,5);const kn=k.group(f,0,0,5);kn.add(k.cyl(16,4,m(R)));k.put(kn,k.rbox(8,30,8,3,m('#33373a',.5),1.2),0,0,3.5);k.put(kn,k.box(1.4,9,.4,m(W)),0,9,11.6);root.userData.dg=kn;k.part('drag',f,{n:[0,0,1],at:[0,0,12],zoom:7})}
 /* on-shot clamp in a curved recess */
 const cur=(a0,a1,h0,h1,r,mt)=>{const g=new T.BufferGeometry,v=[],ix=[],X=24;for(let j=0;j<2;j++)for(let i=0;i<=X;i++){const a=rad(a0+(a1-a0)*i/X);v.push(r*Math.cos(a),j?h1:h0,-r*Math.sin(a))}for(let i=0;i<X;i++)ix.push(i,i+1,i+X+1,i+1,i+X+2,i+X+1);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 {const g=k.group(base,0,0,0);g.add(cur(228,282,303,344,199,m(B)));g.add(cur(231,279,307,340,200.5,m(R)));const l=k.group(g,0,0,0);l.add(cur(243,270,312,335,206,m(G,.5)));const tab=turn(l,241),tb=k.rbox(24,11,14,3,m('#3f4447',.5),1.5);tb.rotation.set(0,PI/2,0);tb.rotation.z=PI/2;k.put(tab,tb,196,323.5,0);root.userData.oc=l;const t=turn(g,276),x=k.text('LOCK',{h:5.5}),f=k.face(t,'rear',201.4,323.5,0);x.rotation.z=PI/2;f.add(x);k.part('onshot',g,{at:[206*Math.cos(rad(255)),324,-206*Math.sin(rad(255))],n:[Math.cos(rad(255)),.1,-Math.sin(rad(255))],zoom:9})}
 /* ---- column: three-sided sections with flattened corners ---- */
 const sec=(d,c,h,mt)=>{const e=(c-d*.5)/.8660254,p=[];for(const a of [60,180,300]){for(const v of [-e,e]){const q=rad(a);p.push([d*Math.cos(q)-v*Math.sin(q),d*Math.sin(q)+v*Math.cos(q)])}}const o=k.plate(p,h,mt,1.5);o.rotation.x=-PI/2;return o};
 const S1=k.group(root,0,0,0),S2=k.group(root,0,0,0),S3=k.group(root,0,0,0),S4=k.group(root,0,0,0);
 const column=(g,d,c,y0,y1,holes)=>{const o=sec(d,c,y1-y0,m(A,.6));o.position.y=y0;g.add(o);for(const a of [0,120,240]){const t=turn(g,a),e=(c-d*.5)/.8660254,w=(c*.8660254-e*.5)*2;const s=k.box(1.2,y1-y0-16,Math.max(8,2*(d-c*.5)/.8660254-5),m('#5d6366',.4));k.put(t,s,c,(y0+y1)/2-6,0);const cap=k.box(5,8,Math.max(10,2*(d-c*.5)/.8660254-1),m(R));k.put(t,cap,c-1,y1-4,0)}for(const a of [60,180,300]){const t=turn(g,a),f=k.face(t,'rear',d+1.6,y1,0);for(const [x,y,r] of holes){const h=k.group(f,x,y,0);if(r>15){h.add(k.cyl(r,1,m('#26292c')));h.add(k.ring(r,r-1,1.3,m(R)));for(const b of [.5,2.6,4.7])k.put(h,k.cyl(2.2,.6,m(S)),Math.cos(b)*r*.72,Math.sin(b)*r*.72,1)}else{h.add(k.ring(r,r-1.2,.4,m(R)));h.add(k.cyl(r-1.2,.25,m('#26292c')))}}}};
 column(S1,95,158,300,642,[[-88,-30,10],[88,-30,10],[-88,-160,10],[88,-160,10]]);
 for(const a of [60,180,300]){const t=turn(S1,a),p=k.plate([[90,-45],[170,-45],[182,38],[131,95],[90,95]].map(([u,v])=>[u,-v]).reverse(),300,m(B,.7),3);p.rotation.x=-PI/2;p.position.y=302;t.add(p);const r=k.plate([[92,-42],[166,-42],[177,37],[129,91],[92,91]].map(([u,v])=>[u,-v]).reverse(),12,m(B,.7),5);r.rotation.x=-PI/2;r.position.y=601;t.add(r)}
 column(S2,74,119,560,892,[[-52,-20,9.5],[52,-20,9.5],[-52,-120,9.5],[52,-120,9.5],[20,-55,31]]);
 column(S3,54,79,810,1142,[[-22,-20,9.5],[22,-20,9.5],[-22,-120,9.5],[22,-120,9.5],[0,-70,31]]);
 {const o=sec(35,40,340,m('#8d9496',.3));o.position.y=1060;S4.add(o);for(const a of [30,90,150,210,270,330]){const t=turn(S4,a);k.put(t,k.box(1.4,330,5,m('#2b2f31')),39,1225,0)}}
 k.part('column',S2,{at:[0,800,96],n:[-.3,0,1],zoom:16});
 /* markable height scale on the second section, on two faces */
 for(const a of [60,300]){const t=turn(S2,a),f=k.face(t,'rear',76,892,-26*(a==60?1:-1)-(a==60?0:0)),g=k.group(f,0,0,.2);k.put(g,k.rbox(17,205,.7,4,m('#c9cdcd'),.1),0,-118,0);for(let i=1;i<=4;i++){const y=-30-(i-1)*50;k.put(g,k.text(String(i),{h:9,color:'#1b1d1f'}),0,y,.9);for(const x of [-7,7])k.put(g,k.box(2.6,.8,.3,m('#1b1d1f')),x,y,.8)}k.part('scale',g,{at:[0,-60,1],n:[0,0,1],zoom:9})}
 /* ---- weight tray, 1006 mm above its lowest position ---- */
 const tray=k.group(S4,0,0,0),rg=k.group(S4,0,0,0);
 tray.add(lathe([[150,1359],[222,1359],[225,1363],[225,1392],[217,1399],[216,1414],[213,1418],[208,1418],[207,1410],[0,1410]],m(A),110));
 {const sect=(a0,a1,r0,r1,h,mt,y,rr=0)=>{const p=[...arc(0,0,r1,rad(a0),rad(a1),20),...arc(0,0,r0,rad(a1),rad(a0),16)],o=k.plate(p,h,mt,1);o.rotation.x=-PI/2;o.position.y=y;return o};
  const mw=[],aw=[];
  tray.add(lathe([[139,1410],[139,1418],[143,1418],[143,1410]],m(A),90));
  tray.add(lathe([[66,1410],[66,1417.4],[64,1418.4],[0,1418.4]],m('#2f3336',.5),64));
  for(const [a0,a1] of [[31,80],[-27,27],[-80,-31],[115.5,165],[195,244.5]]){tray.add(sect(a0,a1,145,206,1,m(R),1410));const w=sect(a0+1.2,a1-1.2,148,203,6,m('#4c5154',.45),1410.5);tray.add(w);mw.push(w)}
  for(const c of [29,-29,82,114,-82,-114,167,193]){const t=turn(tray,c);k.put(t,k.box(66,8,5,m(A)),176,1414,0)}
  for(const [a0,a1] of [[5,46],[62,98],[110,152],[-46,-5],[-98,-62],[-152,-110]]){tray.add(sect(a0,a1,78,138,1,m(R),1410));const w=sect(a0+1.6,a1-1.6,80,136,5,m('#5a6063',.45),1410.5);tray.add(w);aw.push(w)}
  root.userData.mw=mw;root.userData.aw=aw;k.part('weights',mw[1],{at:[176,0,8].map((v,i)=>[176,0,7][i]),n:[0,0,1],zoom:12});k.part('aux',aw[0],{at:[98,46,6],n:[0,0,1],zoom:10});
  /* mounting plate: four holes, six screws */
  const mp=k.group(tray,0,1418.4,0);for(let i=0;i<4;i++){const h=k.cyl(5.6,.5,m('#050606'));h.rotation.x=-PI/2;k.put(mp,h,55.6*Math.cos(i*PI/2),0,55.6*Math.sin(i*PI/2))}for(const a of [0,120,240])for(const d of [-14.5,14.5]){const r=rad(180+a+d),h=k.cyl(4,.4,m(S,.35));h.rotation.x=-PI/2;k.put(mp,h,37*Math.cos(r),0,37*Math.sin(r))}k.part('mount',mp,{n:[0,1,0],at:[0,2,0],zoom:10});
  const lb=sect(170,190,147,205,7,m(B),1410.5);tray.add(lb);
  /* safety catches */
  root.userData.sc=[];for(const s of [1,-1]){const g=k.group(tray,0,0,0);g.add(sect(s>0?84:-113,s>0?113:-84,145,207,7.6,m('#33373a',.6),1410.5));const l=k.group(g,0,1418.6,0);const f=(o,x,z,r=0)=>{o.rotation.set(-PI/2,0,s>0?PI:0);k.put(l,o,x,0,z)};const zz=-s;const pad=(x,open)=>{const u=k.group(l,x,.1,zz*192);u.rotation.y=s>0?PI:0;const b=k.rbox(9,7,.4,1,m(W),.05);b.rotation.x=-PI/2;u.add(b);const r=k.ring(3.6,2.5,.4,m(W));r.rotation.x=-PI/2;k.put(u,r,open?5:0,0,-5)};pad(-20,0);pad(18,1);const ln=k.box(58,.4,1.4,m(W));k.put(l,ln,0,.2,zz*176);
   const rk=k.group(g,0,1384,zz*224);k.put(rk,k.rbox(62,20,4,3,m(R),.6),0,0,zz>0?0:-4);const ro=k.group(rk,0,0,zz*3);if(zz<0)ro.rotation.y=PI;ro.add(k.rbox(54,14,8,3,m('#8f150e',.5),2));root.userData.sc.push([ro,zz]);k.part('catch',rk,{at:[0,0,zz*10],n:[0,.25,zz],zoom:9})}}
 /* ---- steering ring: turns with the wheels ---- */
 rg.add(lathe([[218,1350],[229,1352],[230,1374],[218,1376],[218,1350]],m(R),90));
 {const t=k.mesh(new T.TorusGeometry(355.5,13.5,20,140),m(A,.45));t.rotation.x=PI/2;k.put(rg,t,0,1327,0);k.part('ring',t,{at:[0,-356,0],n:[0,-.6,-.8],zoom:16})}
 for(const a of [33,123,213,303]){const t=turn(rg,a),n=16,g=new T.BufferGeometry,v=[],ix=[];for(let i=0;i<=n;i++){const f=i/n,x=226+f*140,w=30-8*Math.pow(f,1.6),yt=1397-48*Math.pow(f,1.7),yb=lin(f,[[0,1362],[.55,1352],[.82,1340],[1,1330]]);v.push(x,yt-4,-w,x,yt,-w+4,x,yt,w-4,x,yt-4,w,x,yb,w,x,yb,-w)}for(let i=0;i<n;i++)for(let j=0;j<6;j++){const a=i*6+j,b=i*6+(j+1)%6;ix.push(a,b,a+6,b,b+6,a+6)}for(const o of [0,n*6]){ix.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4,o,o+4,o+5)}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);const h=g.toNonIndexed();h.computeVertexNormals();const o=k.mesh(h,m(B,.5));o.material=o.material.clone();o.material.side=T.DoubleSide;t.add(o);k.put(t,k.box(1.6,36,61,m(R)),258,1374,0);const nt=k.cyl(7,8,m(S,.35),{seg:6});nt.rotation.x=PI/2;k.put(t,nt,246,1352,0);if(a==33)k.part('nuts',nt,{n:[0,0,1],zoom:8})}
 for(const a of [0,180]){const t=turn(rg,a),c=k.mesh(new T.TorusGeometry(355.5,15.2,16,14,.12),m('#8f150e',.5));c.rotation.x=PI/2;c.rotation.z=-.06;k.put(t,c,0,1327,0);const p=k.plate([[-14,-10],[14,0],[-14,10]],5,m('#8f150e',.5),1.2);p.rotation.x=-PI/2;p.rotation.z=PI;k.put(t,p,352,1340,0);if(!a)k.part('indicator',t,{at:[355,1345,0],n:[.3,1,0],zoom:9})}
 /* ---- working ---- */
 const U=root.userData;k.screens.push(s=>{const x=(s&&s.x)||{},h=x.h??1,dn=(1-h)*250;[S1,S2,S3,S4].forEach((g,i)=>g.position.y=-dn*(i+1)-(i==3?dn*.024:0));
  root.position.y=-9.6+(x.gc??20)/70;wh.forEach((w,i)=>{w.position.y=80-(x.gc??20)});rg.rotation.y=-(x.st||0)*PI/180;wh.forEach((w,i)=>w.rotation.y=-((x.wh||[0,0,0])[i]+[0,120,240][i])*PI/180);
  U.pd.rotation.z=-.16-(x.pp?.05:0);U.jk.rotation.z=(x.jk?-1:0)*PI/2;U.oc.rotation.y=x.oc?0:rad(6);U.gn.rotation.z=U.gz(Math.min(18.5,x.p??3.5));U.dg.rotation.z=-(x.dr||0)*.5;U.vc.visible=!x.vo;
  U.mw.forEach((w,i)=>w.visible=i<(x.mw??5));U.aw.forEach((w,i)=>w.visible=i<(x.aw??6));U.sc.forEach(([o,z])=>o.rotation.z=(x.sc?-.09:.09))});k.screens.at(-1)({});
};
