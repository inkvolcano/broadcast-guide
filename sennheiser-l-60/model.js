/* L 60. Outside size 80 x 87 x 62 mm (W x D x H) from the specifications, screw holes 34 x 36 mm from the manual (PDF page 48).
   There is no size drawing: everything else is measured in the pictures of the manual and the photo of Sennheiser. x right, y up, z to the front. */
function buildL60(k){
 const U=.085,N=SN(k,U),T=k.T,g=k.group(null,0,-30*U,0);g.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.72,metalness:.03,envMapIntensity:.35,...o}),body=M('#96938c',{side:2}),bl=M('#121314'),dk=M('#050606',{envMapIntensity:.15}),foot=M('#5c5f60'),gold=k.mat('#d0ae58',{metalness:.7,roughness:.35}),steel=N.met('#7d8081',.6,.4);
 const P=[[-43.5,60.5],[-39,62],[-12,62],[-4,60.6],[2,57],[15,42],[20,38.4],[25,36.6],[37,33],[41,31],[43.2,28]],Y0=14.5,SX=[[-25,-11],[11,25]],SZ=[-37,25],FL=22,RC=6;
 const pr=z=>{for(let i=1;i<P.length;i++)if(z<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(z-a[0])/(b[0]-a[0])}return P.at(-1)[1]},ps=z=>{let s=0;for(let i=-3;i<=3;i++)s+=pr(Math.max(-43.5,Math.min(43.2,z+i*.7)));return s/7};
 const W=z=>{const d=Math.min(43.2-z,z+43.5);return 38.8-(d<RC?RC-Math.sqrt(Math.max(0,RC*RC-(RC-d)**2)):0)},rn=d=>d<3?3-Math.sqrt(Math.max(0,9-(3-d)**2)):0,h=(x,z)=>ps(z)-rn(W(z)-Math.abs(x))*.9;
 const xs=[];for(let i=0;i<=10;i++)xs.push(-1+.1*(1-Math.cos(i/10*Math.PI/2)));for(let i=1;i<=9;i++)xs.push(-.9+.2*i);for(let i=1;i<=10;i++)xs.push(1-.1*(1-Math.sin(i/10*Math.PI/2)));
 const zs=[];for(let i=0;i<=60;i++)zs.push(-43.5+86.7*(i<12?(i/12)**2*.08:i>48?1-((60-i)/12)**2*.08:.08+(i-12)/36*.84));
 /* own mesh: cells outside the slots follow the profile, each slot has walls and a floor */
 const v=[],nr=[],ix=[],q=(p,n)=>{const b=v.length/3;p.forEach((a,i)=>{v.push(...a);nr.push(...(n[i]||n[0]))});ix.push(b,b+1,b+2,b,b+2,b+3)};
 const nn=(x,z)=>{const e=.25,l=W(z)-.05,c=Math.max(-l,Math.min(l,x)),a=(h(Math.min(l,c+e),z)-h(Math.max(-l,c-e),z))/(2*e),b=(ps(z+e)-ps(z-e))/(2*e),m=Math.hypot(a,1,b);return [-a/m,1/m,-b/m]};
 const X=xs.map(a=>a*38.8).concat(SX.flat()).sort((a,b)=>a-b).filter((a,i,L)=>!i||a-L[i-1]>.02),Z=zs.concat(SZ).sort((a,b)=>a-b).filter((a,i,L)=>!i||a-L[i-1]>.02),mx=(x,z)=>Math.abs(x)>30?Math.sign(x)*(30+(Math.abs(x)-30)*(W(z)-30)/8.8):x;
 const inS=(x,z)=>z>SZ[0]&&z<SZ[1]&&SX.some(s=>x>s[0]&&x<s[1]);
 for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){if(inS((X[i]+X[i+1])/2,(Z[j]+Z[j+1])/2))continue;const c=[[X[i],Z[j]],[X[i],Z[j+1]],[X[i+1],Z[j+1]],[X[i+1],Z[j]]].map(([x,z])=>[mx(x,z),z]);q(c.map(([x,z])=>[x,h(x,z),z]),c.map(([x,z])=>nn(x,z)))}
 for(const [a,b] of SX){const J=Z.filter(z=>z>=SZ[0]-.01&&z<=SZ[1]+.01);for(let j=0;j<J.length-1;j++)for(const [x,s] of [[a,1],[b,-1]])q([[x,FL,J[j]],[x,FL,J[j+1]],[x,ps(J[j+1]),J[j+1]],[x,ps(J[j]),J[j]]],[[s,0,0]]);for(const [z,s] of SZ.map((z,i)=>[z,i?-1:1]))q([[a,FL,z],[b,FL,z],[b,ps(z),z],[a,ps(z),z]],[[0,0,s]]);q([[a,FL,SZ[0]],[a,FL,SZ[1]],[b,FL,SZ[1]],[b,FL,SZ[0]]],[[0,1,0]])}
 /* outside wall, leaning a little; the lower edge at the front dips into the black base */
 {const ring=[];const add=(x,z)=>ring.push([x,z]);for(const z of Z)add(W(z),z);for(let i=X.length-1;i>=0;i--)add(mx(X[i],43.2),43.2);for(const z of [...Z].reverse())add(-W(z),z);for(const x of X)add(mx(x,-43.5),-43.5);ring.push(ring[0]);
  const low=(x,z)=>z>42?Y0-3.6*Math.min(1,Math.max(0,(33-Math.abs(x))/6)):Y0;for(let i=0;i<ring.length-1;i++){const [a,b]=[ring[i],ring[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.001)continue;const no=(p,o)=>{const z=p[1],x=p[0];const ex=Math.max(0,Math.abs(x)-(38.8-RC)),ez=z>0?Math.max(0,z-(43.2-RC)):Math.max(0,-z-(43.5-RC));const m=Math.hypot(ex,ez)||1;return [Math.sign(x)*ex/m,.03,Math.sign(z)*ez/m]},O=p=>[p[0]*1.03,p[1]*1.004];q([[...O(a)],[...O(b)]].map(p=>[p[0],low(p[0],p[1]),p[1]]).concat([[b[0],h(...b),b[1]],[a[0],h(...a),a[1]]]),[no(a),no(b),no(b),no(a)])}}
 {const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setAttribute('normal',new T.Float32BufferAttribute(nr,3));G.setIndex(ix);const m=k.mesh(G,body);m.material.shadowSide=2;g.add(m)}
 /* black base and feet */
 const flat=(s,y,hh,m,b)=>{const e=k.ext(s,hh,m,b);e.rotation.x=-Math.PI/2;e.position.y=y;g.add(e);return e},rr=(w,d,r)=>{const s=new T.Shape;s.moveTo(-w+r,-d);s.lineTo(w-r,-d);s.absarc(w-r,-d+r,r,-Math.PI/2,0);s.lineTo(w,d-r);s.absarc(w-r,d-r,r,0,Math.PI/2);s.lineTo(-w+r,d);s.absarc(-w+r,d-r,r,Math.PI/2,Math.PI);s.lineTo(-w,-d+r);s.absarc(-w+r,-d+r,r,Math.PI,Math.PI*1.5);return s};
 flat(rr(39.4,43,6),2.6,12.6,bl,.6);for(const x of [-33,33])for(const z of [-36.5,36.5]){const f=k.cyl(4.2,2.7,foot);f.rotation.x=-Math.PI/2;f.position.set(x,0,z);g.add(f)}
 /* underside */
 {const u=new T.Group;u.rotation.x=Math.PI/2;u.position.y=2.55;g.add(u);k.put(u,k.frame(38,36,.6,.5,.6,dk),0,0,0);const sc=new T.Group;for(const x of [-17,17])for(const z of [-18,18]){k.put(sc,k.ring(2.4,1.7,.8,bl),x,z,0);k.put(sc,k.cyl(1.7,.1,'#000'),x,z,.05)}u.add(sc);k.part('holes',sc,{zoom:9,n:[0,0,1]});for(const e of [1,-1])for(let i=0;i<4;i++)k.put(u,k.box(1.1,60,.7,dk),e*(27.6+i*2.1),0,.1);
  const s2=new T.Group;for(const x of [-26,26])for(const z of [-36.5,36.5]){k.put(s2,k.cyl(3.2,.4,dk),x,z,0);k.put(s2,N.screw(2.5,'#8b8e90'),x,z,.4)}u.add(s2);k.part('rscrew',s2,{zoom:9,n:[0,0,1]})}
 /* sides: rail openings with their two screws, DC socket on the left */
 const side=(e)=>{const s=k.group(g,e*39.5,8.6,0);s.rotation.y=e*Math.PI/2;return s},rails=new T.Group;g.add(rails);
 for(const e of [1,-1]){const s=side(e);rails.add(s);for(const z of [-26,26]){k.put(s,k.rbox(17,9.6,.5,.8,bl,.15),z,0,0);k.put(s,k.box(8.6,3.8,.3,'#000'),z,-1,.45);k.put(s,k.frame(8.6,3.8,.5,.3,.3,bl),z,-1,.5);if(e>0){k.put(s,k.box(7.4,1,.5,steel),z,-.2,.5);k.put(s,k.box(7.4,1,.5,steel),z,-2,.5)}for(const f of [1,-1])k.put(s,k.cyl(1.35,1.1,bl),z+f*6.4,f*e>0?2.4:.4,.4)}}
 k.part('rails',rails,{zoom:8,n:[1,.15,.2]});
 {const s=side(-1),d=new T.Group;d.add(k.rbox(9,8.6,.6,.7,dk,.1));k.put(d,k.ring(3.1,2.4,.7,bl),0,0,.4);k.put(d,k.cyl(2.4,.1,'#000'),0,0,.6);k.put(d,k.cyl(.75,1,steel),0,0,.6);k.put(s,d,0,0,.1);k.part('dc',d,{zoom:5,n:[0,0,1]})}
 {const o=new T.Group;g.add(o);for(const z of [-26,26])for(const y of [8.4,6.6]){const b=k.box(24,1.1,7.4,steel);b.position.set(51,y,z);o.add(b)}k.extra('rail',o)}
 /* ventilation */
 {const o=new T.Group;for(let i=0;i<5;i++){const m=k.rbox(1.6,10.5,.3,.8,dk);m.rotation.x=-Math.PI/2;m.position.set(-7+i*3.5,61.85,-23);m.rotation.z=-.25;o.add(m)}for(let i=0;i<13;i++){const m=k.rbox(1.4,5,.35,.7,dk);m.rotation.x=-Math.PI/2+-.33;m.position.set(-27+i*4.5,61.25,-41.2);o.add(m)}for(let i=0;i<17;i++){const m=k.rbox(1.5,21,.3,.7,dk);m.rotation.y=Math.PI;m.position.set(-28.8+i*3.6,30,-43.5);o.add(m)}g.add(o);k.part('vent',o,{zoom:9,n:[0,.8,-.6]})}
 /* compartments */
 SX.forEach(([a,b],i)=>{const c=(a+b)/2,s=k.group(g,c,FL,0);{const m=k.box(13.6,.5,61.6,M('#86837c'));m.position.y=.1;s.add(m)}
  /* arch at the front that guides the BA 60 */
  const w=new T.Shape;w.moveTo(-6.6,0);w.lineTo(-6.6,18);w.quadraticCurveTo(-5.6,24,0,24);w.quadraticCurveTo(5.6,24,6.6,18);w.lineTo(6.6,0);w.lineTo(3.8,0);w.lineTo(3.8,14);w.quadraticCurveTo(3.2,18,0,18);w.quadraticCurveTo(-3.2,18,-3.8,14);w.lineTo(-3.8,0);w.closePath();const A=k.ext(w,2.2,body,.3);A.rotation.x=-.28;k.put(s,A,0,0,13,-.28);
  for(const e of [1,-1]){const m=k.box(.8,22,3,body);m.position.set(e*6.7,11,-14);s.add(m)}
  for(let j=0;j<4;j++){const m=k.box(1.1,1,4,gold);m.position.set(-3.6+j*2.4,.6,-30);s.add(m)}
  k.part('slot'+(i+1),s,{zoom:8,n:[0,.8,.7]})});
 /* lights and the printed key between them */
 const sl=Math.atan2(36.6-33,12),dk2=(x,z,o,up=.05)=>{const q=k.group(g,x,ps(z)+up,z);q.rotation.x=-Math.PI/2+sl;q.add(o);return q},L=new T.Group;g.add(L);
 [-31,21.5].forEach((x,i)=>{const o=new T.Group;o.add(k.box(3.6,2,.3,dk));const m=k.box(3,1.4,.3,'#fff');m.material=new T.MeshBasicMaterial({color:'#444'});k.put(o,m,0,0,.12);const q=dk2(x,31,o,.1);L.add(q);k.screens.push(s=>m.material.color.set({red:'#ff3528',orange:'#ff8a1a',green:'#1fe03a'}[(s.slot??'green').replace('!','')]||'#4a5550').convertSRGBToLinear())});k.part('leds',L,{zoom:7,n:[0,.8,.6]});
 [['err','red'],['0%','red'],['70%','orange'],['100%','green']].forEach(([a,b],i)=>{const o=new T.Group,x=-21.6+i*11.5;if(i)for(const e of [1,-1]){k.put(o,k.box(9.2,.35,.06,'#3a3b3c'),0,e*2.8,.03);k.put(o,k.box(.35,5.6,.06,'#3a3b3c'),e*4.45,0,.03)}else for(const e of [1,-1]){for(let j=0;j<5;j++)k.put(o,k.box(1.1,.35,.06,'#3a3b3c'),-3.6+j*1.8,e*2.65,.03);for(let j=0;j<3;j++)k.put(o,k.box(.35,1.1,.06,'#3a3b3c'),e*4.4,-1.8+j*1.8,.03)}k.put(o,k.text(a,{h:1.75,w:600,color:'#2b2c2d'}),0,1.05,.08);k.put(o,k.text(b,{h:1.75,w:600,color:'#2b2c2d'}),0,-1.15,.08);dk2(x,31,o,.2)});
 /* batteries */
 {const o=new T.Group;for(const c of [-18,18]){const m=k.rbox(60,42,9.6,3,bl,1);m.rotation.y=Math.PI/2;m.position.set(c-4.8,FL+22,-6);o.add(m);const n=k.rbox(38,24,.2,.6,M('#26282a'));n.rotation.y=Math.PI/2;n.position.set(c+4.75,FL+25,-6);o.add(n);const t=k.text('BA 61',{h:3,w:600,color:'#c9cccd'});t.rotation.y=Math.PI/2;t.position.set(c+5.05,FL+31,-6);o.add(t)}g.add(o);k.extra('b61',o)}
 {const o=new T.Group;for(const c of [-18,18]){const m=k.rbox(12,134,16,2,M('#34373a'),.8);k.put(o,m,c,FL+67,-12);const s=k.ext(k.shape([[-6.3,0],[6.3,0],[6.3,36],[4.5,53],[-4.5,53],[-6.3,36]]),17,bl,1);k.put(o,s,c,FL+134,-12.5);for(let i=0;i<3;i++)k.put(o,k.rbox(4.6,9,.4,.6,dk),c,FL+30+i*40,4)}g.add(o);k.extra('b60',o)}
 return g}
