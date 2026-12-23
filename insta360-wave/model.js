/* Insta360 Wave, 3D model. Sizes as published: 64.3 mm across, 248 mm high when raised, 198 mm when lowered.
   Places are measured in the drawings on pages 4, 19, 21 and 24 of the user manual; colors and the light from Insta360's product photos.
   All numbers are millimetres. y is up, +z is the front with the light. The side drawing in the manual looks at the device from behind, 38 degrees to one side. */
const WV={door:{open:'Raise it (power on)',close:'Lower it (power off)',set(){}}};
WV.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.05);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.15,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m},paint=(m,c)=>m.color.set(c).convertSRGBToLinear();
 const BODY=mk('#1b1d20',{name:'BODY',roughness:.5,metalness:.35}),RIM=mk('#26282c',{name:'RIM',roughness:.35,metalness:.5}),LID=mk('#141517',{name:'LID',roughness:.65}),STEM=mk('#2a2c30',{name:'STEM',roughness:.35,metalness:.6}),PANEL=mk('#17191b',{name:'PANEL',roughness:.6,metalness:.25}),SEAM=mk('#060607'),PIT=mk('#030303',{roughness:1}),FOOT=mk('#0b0c0d',{roughness:.7}),PLATE=mk('#101113',{roughness:.7}),PIN=mk('#c9b27a',{metalness:.9,roughness:.3});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs,skip)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){if(skip&&skip(j,i))continue;const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(p,r=.1,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),!!closed),Math.max(32,p.length*2),r,5,!!closed),m);
 const TILT=.159,R=26.35,TOP=246.8,rad=d=>d*PI/180;
 /* rounded rectangle outline, points against the clock */
 const rr=(w,h,r,x=0,y=0,n=12)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const circ=(r,n=96)=>[...Array(n)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n)]);
 const shape=(p,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));return s};
 /* flat shape lying down: shape x = x, shape y = towards the back. tilt follows the sloping top of the base */
 const lay=(p,m,Y,tilt=0,holes)=>{const g=new T.ShapeGeometry(shape(p,holes),24),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);a.setXYZ(i,x,Y+tilt*y,-y)}g.computeVertexNormals();return k.mesh(g,m)};
 const wall=(p,y0,y1,m,tilt=0)=>{const q=[...p,p[0]];return grid([y1,y0].map(y=>q.map(c=>[c[0],y+tilt*c[1],-c[1]])),m)};
 /* patch on the round body. az: 0 = front, 90 = right side seen from the front */
 const patch=(az,Y,w,h,r,off,m,uv)=>{const rows=[],U=[],N=Math.max(8,Math.min(60,Math.round(w))),M=25;for(let j=0;j<=M;j++){const y=j<=12?h/2-r+r*Math.cos(PI/2*j/12):-(h/2-r)-r*Math.sin(PI/2*(j-13)/12),ins=Math.max(0,Math.abs(y)-(h/2-r)),x0=w/2-r+Math.sqrt(Math.max(0,r*r-ins*ins)),row=[],u=[];for(let i=0;i<=N;i++){const x=(2*i/N-1)*x0,a=rad(az)+x/R;row.push([(R+off)*Math.sin(a),Y+y,(R+off)*Math.cos(a)]);u.push([x/w+.5,y/h+.5])}rows.push(row);U.push(u)}return grid(rows,m,uv?U:null)};
 const v=az=>[Math.sin(rad(az)),0,Math.cos(rad(az))],at=(az,Y,r=R)=>[r*v(az)[0],Y,r*v(az)[2]];

 /* ---------------- body: moves up and down ---------------- */
 const body=new T.Group;root.add(body);
 const ang=[...Array(121)].map((_,i)=>i*PI/60),low=a=>75.5-TILT*R*Math.cos(a);
 {const pt=(a,r,y)=>[r*Math.sin(a),y,r*Math.cos(a)];
  body.add(grid([a=>pt(a,R-.25,TOP),a=>pt(a,R,TOP-.4),...[...Array(9)].map((_,i)=>a=>pt(a,R,TOP-.4+(low(a)+1.2-TOP+.4)*(i+1)/9)),a=>pt(a,R-.35,low(a)+.35),a=>pt(a,R-1.2,low(a))].map(f=>ang.map(f)),BODY));
  /* underside, cut at the same angle as the base */
  body.add(lay(circ(R-1.2),PLATE,75.52,TILT));
  /* rim with four of the microphones */
  body.add(grid([[R-.25,TOP],[22.9,247.75],[22.5,247.8],[22.3,247.5],[22.3,241]].map(([r,y])=>ang.map(a=>pt(a,r,y))),RIM))}
 {const o=new T.Group;for(const a of [38.5,141.5,218.5,321.5]){const c=k.cyl(.95,.12,PIT),n=new T.Vector3(.28*v(a)[0],.96,.28*v(a)[2]).normalize();c.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);const p=at(a,247.35,23.95);put(o,c,...p)}
  for(const a of [45,135,225,315])o.add(patch(a,170,2.3,2.3,1.14,.05,PIT));body.add(o);k.part('microphones',o,{n:[.35,.62,1],at:[0,215,10],zoom:13})}
 /* light on the front */
 {const o=new T.Group;o.add(patch(0,169.5,4.1,124,2.04,.05,mk('#050606',{roughness:.2})));const g=patch(0,180.5,.9,81.7,.44,.12,mk('#2fd64a',{emissive:'#2fd64a',emissiveIntensity:.7}));o.add(g);body.add(o);k.part('indicator-light',o,{n:[.12,.1,1],at:[0,169,R],zoom:12});
  const t=k.text('Insta360',{h:4.6,color:'#7b7f84'}),q=t.geometry.parameters;body.add(patch(0,89,q.width,q.height,.01,.08,t.material,1))}
 /* groove at the back, near the top */
 {const o=patch(180,235,39.5,2.4,1.18,.04,PIT);body.add(o);k.part('rear-groove',o,{n:[-.3,.25,-1],at:[0,235,-R],zoom:9})}
 /* openings of the speaker on both sides */
 {const o=new T.Group;for(const a of [90,270])o.add(patch(a,113.2,8.5,22.8,4.2,.03,SEAM),patch(a,113.2,7.9,22.2,3.9,.07,PANEL));body.add(o);k.part('speaker',o,{n:[-1,.1,.35],at:[-R,113,0],zoom:9})}
 /* place for the Link 2 camera, under the top cover */
 {const o=new T.Group,Y=241;o.add(lay(circ(22.35),PLATE,Y),line(circ(19.4).map(p=>[p[0],Y+.05,p[1]]),.13,SEAM,1));
  const G=mk('#6e7276');for(let q=0;q<4;q++){const c=PI/2*q;o.add(line([...Array(9)].map((_,i)=>{const a=c+(i/4-1)*(q%2?.4:.21);return [17.6*Math.sin(a),Y+.06,17.6*Math.cos(a)]}),.16,G))}
  o.add(lay([[-1,10.9],[1,10.9],[0,12.3]],G,Y+.06));const s=k.text('SN: XXXXXXXXXXXXX',{h:1.25,color:'#8b8f94'});s.rotation.x=-PI/2;put(o,s,0,Y+.08,-8.6);
  o.add(lay(rr(14.9,3.1,.9,0,5.4),mk('#2a2c2f'),Y+.06));for(let i=-3;i<4;i++){const c=k.cyl(.62,.5,PIN);c.rotation.x=-PI/2;put(o,c,i*2,Y+.2,-5.4);const d=k.cyl(.26,.1,PIT);d.rotation.x=-PI/2;put(o,d,i*2,Y+.46,-5.4)}
  for(const x of [-11.1,11.1])o.add(lay(rr(1.6,3.5,.3,x,-.8),PIT,Y+.06));body.add(o);k.part('contact-pins',o,{n:[0,1,.35],at:[0,Y,0],zoom:9});k.extra('cover',o,true)}
 /* top cover with the dongle in its slot */
 {const c=new T.Group,H=rr(13.9,34.4,6.9),o=new T.Group;o.add(lay(circ(22.15),LID,248,0,[H.slice().reverse()]),wall(circ(22.15),245.5,248,LID),wall(H,243.6,248,PLATE),lay(H,PLATE,243.6),line(circ(20.3).map(p=>[p[0],248.02,p[1]]),.09,SEAM,1),line(H.map(p=>[p[0],248,-p[1]]),.1,SEAM,1));
  c.add(o);k.part('top-cover',o,{n:[.15,1,.55],at:[0,248,0],zoom:9});
  const d=new T.Group,P=[[6,11.2],[5.7,11.5],[-5.7,11.5],[-6,11.2],...[...Array(17)].map((_,i)=>{const a=PI+i*PI/16;return [Math.abs(Math.cos(a))<1e-6?0:6*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.8),-10.6+4.9*Math.sin(a)]})],D=mk('#0a0b0c',{roughness:.2,metalness:.3});
  d.add(lay(P,D,247.3),wall(P,243.7,247.3,mk('#2b2d30',{roughness:.4,metalness:.4})),line(P.map(p=>[p[0]*.93,247.33,-(p[1]+2)*.95+2]),.09,mk('#34373b'),1));
  const t=k.text('Insta360 Wave Dongle',{h:1.45,color:'#777b80'}),f=new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0));t.quaternion.setFromRotationMatrix(f);put(d,t,0,247.38,1.6);c.add(d);k.part('dongle',d,{n:[.15,1,.5],at:[0,247,2],zoom:7});body.add(c);k.extra('cover',c)}

 /* ---------------- base ---------------- */
 const base=new T.Group;root.add(base);const Y0=26.1,HALF=rad(13),LOWER=mk('#0d0e10',{roughness:.6,metalness:.2});
 const cols=[...new Set([...[...Array(101)].map((_,i)=>HALF+(2*PI-2*HALF)*i/100),...[...Array(9)].map((_,i)=>2*PI-HALF+2*HALF*i/8)])].map(a=>a+PI),cut=i=>i>=100;
 const ring=(r,y)=>cols.map(a=>[r*Math.sin(a),typeof y=='function'?y(a,r):y,r*Math.cos(a)]),edge=(a,r)=>Y0-TILT*r*Math.cos(a);
 base.add(grid([ring(25.3,(a,r)=>edge(a,r)+.02),ring(25.8,(a,r)=>edge(a,r)-.35),ring(31.6,14.2),ring(32.03,13.1),ring(32.15,12.2)],BODY),grid([ring(32.15,12.2),ring(32,11.4),ring(31.6,10.9)],BODY,null,(j,i)=>cut(i)),grid([ring(31.6,10.9),ring(31.2,10.6),ring(26.8,4.3)],LOWER,null,(j,i)=>cut(i)));
 {const f=new T.Group;f.add(grid([ring(26.8,4.3),ring(24.9,4),ring(24.7,.6),ring(24.3,0)],FOOT),lay(circ(24.3),FOOT,.02));base.add(f);k.part('suction-cup',f,{n:[.3,.12,1],at:[0,3,24],zoom:9})}
 base.add(lay(circ(25.35),RIM,Y0-.05,TILT,[circ(23.2).reverse()]));
 {const s=new T.Group;s.add(lay(circ(23.25),mk('#030303',{roughness:.15}),Y0-.06,TILT));const d=k.screen(46.2,46.2,1000,WVS.draw);d.traverse(o=>{if(o.geometry?.type==='PlaneGeometry'){const g=new T.CircleGeometry(23.1,96),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);u.setXY(i,x/46.2+.5,y/46.2+.5);p.setXYZ(i,x,Y0+TILT*y+.08,-y)}g.computeVertexNormals();o.geometry=g}});s.add(d);base.add(s);k.part('touchscreen',s,{n:[0,.62,1],at:[0,Y0,2],zoom:9})}
 /* column with its foot at the back of the screen */
 {const o=new T.Group,F=rr(20.4,9.6,4.75,0,19.6),S=rr(11,5,2.48,0,19.6);o.add(lay(F,PLATE,Y0+.75,TILT),wall(F,Y0-.05,Y0+.75,PLATE,TILT),wall(S,Y0+.7,128,STEM));base.add(o);k.part('column',o,{n:[-.5,.12,-1],at:[0,52,-19.6],zoom:9})}
 /* power button on the slope at the back */
 {const cone=(x,s,off)=>{const a=PI+x/30,t=[25.8,edge(a,25.8)-.35],b=[31.6,14.2],L=Math.hypot(b[0]-t[0],b[1]-t[1]),r=t[0]+(b[0]-t[0])*s/L+off*(t[1]-b[1])/L,y=t[1]+(b[1]-t[1])*s/L+off*(b[0]-t[0])/L;return [r*Math.sin(a),y,r*Math.cos(a)]};
  const cp=(w,h,r,off,m)=>grid([...Array(21)].map((_,j)=>{const y=h/2*Math.cos(PI*j/20),ins=Math.max(0,Math.abs(y)-(h/2-r)),x0=w/2-r+Math.sqrt(Math.max(0,r*r-ins*ins));return [...Array(13)].map((_,i)=>cone((i/6-1)*x0,10.9-y,off))}),m);
  const o=new T.Group;o.add(cp(5.3,10.6,2.62,.05,PIT),cp(4.5,9.8,2.22,.3,RIM),cp(1.3,6.2,.62,.36,SEAM));base.add(o);k.part('power-button',o,{press:1,n:[-.35,.45,-1],at:[0,19,-30],zoom:6})}
 /* recess with the USB-C port */
 {const o=new T.Group,z0=-25.4,x=32.1*Math.sin(HALF);const pr=[[32.15,12.2],[32,11.4],[31.6,10.9],[31.2,10.6],[26.8,4.3]];o.add(lay(rr(2*x,9.4,.05,0,7.35+0),PIT,0));o.clear();
  o.add(grid([12.3,4.2].map(y=>[-x,x].map(q=>[q,y,z0])),PLATE));o.add(grid([z0,-32].map(z=>[-x,x].map(q=>[q,12.25,Math.max(z,-Math.sqrt(32.1**2-q*q))])),PLATE));for(const q of [-1,1])o.add(grid(pr.map(([r,y])=>[[q*r*Math.sin(HALF),y,-r*Math.cos(HALF)],[q*r*Math.sin(HALF),y,z0]]),PLATE));o.add(grid([z0,-26.8].map(z=>[-6,6].map(q=>[q,4.35,z])),PLATE));
  const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=3;u.rotation.y=PI;put(o,u,0,7.6,z0-.05);base.add(o);k.part('usb-c-port',o,{n:[-.3,.12,-1],at:[0,8,-28],zoom:6})}
 /* second color */
 {const sw=new T.Object3D;root.add(sw);k.extra('white',sw);const C={BODY:['#1b1d20','#c9cbcd'],RIM:['#26282c','#bfc2c5'],LID:['#141517','#c4c6c8'],STEM:['#2a2c30','#b8bbbe'],PANEL:['#17191b','#b4b7ba']},set=i=>root.traverse(o=>{const c=C[o.material?.name];if(c)paint(o.material,c[i])});sw.addEventListener('added',()=>set(1));sw.addEventListener('removed',()=>set(0))}
 WV.door.set=q=>{body.position.y=-50*(1-q)};WV.door.set(1);
};
