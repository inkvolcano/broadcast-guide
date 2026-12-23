/* Insta360 Mic Air, 3D model of the transmitter, the receiver and the charging base. Scale: 0.1 unit per mm.
   Sizes as published: transmitter 26.91 mm across and 11.61 mm thick, receiver 40.19 x 25.56 x 9.3 mm with its plug.
   Positions are measured in the drawings on the manual pages "Button Instructions", "Indicator Instructions", "Wearing Methods" and "Charging",
   the backs in the photos on "How to Find Serial Number". All numbers are millimetres. +z is the side with the name. */
const MA={};
MA.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.15,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const noise=canvas(256,256,(g,w,h)=>{const d=g.createImageData(w,h);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=110+s%70;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});
 const BODY=mk('#1a1c1f',{roughness:.62,metalness:.05}),FACE=mk('#141518',{roughness:.35,metalness:.1}),INNER=mk('#0b0c0d',{roughness:.85}),RUB=mk('#121315',{roughness:.8,metalness:0}),SEAM='#050506',PIN=k.mat('#c9b27a',{metalness:.9,roughness:.3}),STEEL=mk('#8f9296',{metalness:.85,roughness:.35}),INK='#6d7075';
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(24,pts.length*2,Math.min(700,Math.round(pts.reduce((s,p,i)=>i?s+Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1],p[2]-pts[i-1][2]):0,0)/.5))),r,5,!!closed),m);
 const rr=(w,h,r,x=0,y=0,n=10)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const shape=(p,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));return s};
 /* solid between z=z1 (front) and z=z0 (back) with a small rounded edge */
 const ext=(p,z0,z1,b,m,holes,seg=3)=>{const g=new T.ExtrudeGeometry(shape(p,holes),{depth:z1-z0-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:24});g.translate(0,0,z0+b);return k.mesh(g,m)};
 const flat=(p,m,z=0,holes)=>{const g=k.mesh(new T.ShapeGeometry(shape(p,holes),24),m);g.position.z=z;return g};
 const side=(g,rx,ry,x,y,z)=>{const f=new T.Group;f.position.set(x,y,z);f.rotation.set(rx,ry,0);g.add(f);return f};
 const lathe=(p,m,n=96)=>{const e=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);e.rotateX(PI/2);return k.mesh(e,m)};
 const ring=(p,z,m,r=.09)=>line(p.filter((q,i,a)=>!i||Math.hypot(q[0]-a[i-1][0],q[1]-a[i-1][1])>.02).map(q=>[q[0],q[1],z]),r,m,1);

 const lamp=(r,c)=>k.mesh(new T.CylinderGeometry(r,r,.16,20).rotateX(PI/2),mk(c,{emissive:new T.Color(c).convertSRGBToLinear(),emissiveIntensity:.35,roughness:.8,envMapIntensity:.2}));
 const micIcon=(s,cross)=>{const g=new T.Group,h=s/2;g.add(line(rr(.36*s,.6*s,.18*s,0,.14*s,5).map(p=>[...p,0]),.045*s,INK,1),line([...Array(13)].map((_,i)=>{const a=PI+i*PI/12;return [.32*s*Math.cos(a),.02*s+.32*s*Math.sin(a),0]}),.045*s,INK),line([[0,-.3*s,0],[0,-h,0]],.045*s,INK),line([[-.17*s,-h,0],[.17*s,-h,0]],.045*s,INK));if(cross)g.add(line([[-.42*s,.42*s,.05],[.42*s,-.42*s,.05]],.05*s,INK));return g};

 /* ---------------- transmitter. Middle at 0 ---------------- */
 const tx=new T.Group;put(root,tx,-33,13.46,0);const RM=13.45,rAt=z=>RM-.75*((z-.3)/4.6)**2;
 {const Z=[...Array(17)].map((_,i)=>-4.15+9.05*i/16);
  /* barrel with an opening for the microphone */
  const NA=480,NZ=64,pos=[],idx=[],zz=i=>-4.15+9.05*i/NZ;for(let i=0;i<=NZ;i++)for(let j=0;j<=NA;j++){const a=j*2*PI/NA,q=rAt(zz(i));pos.push([q*Math.cos(a),q*Math.sin(a),zz(i)])}
  const inside=(a,z)=>{if(Math.abs(a-PI/2)>1)return 0;const x=Math.abs(rAt(z)*Math.cos(a)),y=Math.abs(z-.2),w=8.2,h=3.6,q=3.1;return x<w&&y<h&&(x<w-q||y<h-q||Math.hypot(x-w+q,y-h+q)<q)};
  for(let i=0;i<NZ;i++)for(let j=0;j<NA;j++)if(!inside((j+.5)*2*PI/NA,(zz(i)+zz(i+1))/2)){const a=i*(NA+1)+j;idx.push(a,a+1,a+NA+1,a+1,a+NA+2,a+NA+1)}
  tx.add(surf(pos,idx,BODY),lathe([[12.05,-4.15],[rAt(-4.15),-4.15]],BODY,128),lathe([[12.7,4.9],[12.55,5.1],[12.3,5.14],[11.9,5.14]],BODY,128));
  tx.add(lathe([[11.95,5.14],[11.7,5.22],[9,5.52],[6,5.71],[3,5.8],[0,5.82]],FACE,128),k.ring(12,11.86,.02,SEAM).translateZ(5.15));
  tx.add(lathe([[7.35,-5.79],[11.3,-5.79],[11.8,-5.6],[12,-5.2],[12.05,-4.15]],BODY,128));
  const nm=k.text('Insta360',{h:3.3,color:'#b9bbc0'});put(tx,nm,0,0,5.86);
  const l=new T.Group;put(l,lamp(.42,'#0aa7bd'),0,6.4,5.72);tx.add(l);k.part('tx-light',l,{zoom:4,at:[0,6.4,5.8],n:[0,.1,1]})}
 const on=(g,a,r)=>{const f=new T.Group;f.position.set(r*Math.cos(a),r*Math.sin(a),0);const n=new T.Vector3(Math.cos(a),Math.sin(a),0),zz=new T.Vector3(0,0,1),t=new T.Vector3().crossVectors(new T.Vector3(0,1,0),n);const m=new T.Matrix4;if(Math.abs(n.y)>.9)m.makeBasis(t.set(1,0,0),new T.Vector3(0,0,-n.y),n);else m.makeBasis(t,new T.Vector3(0,1,0),n);f.quaternion.setFromRotationMatrix(m);g.add(f);return f};
 /* microphone on top: a slightly sunk grille, 15 x 6.2 mm */
 {const tex=canvas(512,212,(g,w,h)=>{g.fillStyle='#3a3d41';g.fillRect(0,0,w,h);g.fillStyle='#020203';for(let r=0;r<8;r++)for(let c=0;c<20;c++){g.beginPath();g.arc(14+c*25.5,14+r*26.3,7.2,0,7);g.fill()}});
  const f=on(tx,PI/2,12.2),o=new T.Group,wrap=(p,off)=>p.map(([x,y])=>[x,y,Math.sqrt(Math.max(1,(rAt(-y)+off)**2-x*x))-12.2]);
  const N=72,W=t=>rr(16.6*t,7.4*t,3.2*t,0,-.2,17),rim=[wrap(W(1.04),.0),wrap(W(1.01),.12),wrap(W(.975),.1),wrap(W(.93),-.3)].map(r=>[...r,r[0]]);
  o.add(grid(rim,BODY));const RW=[],UV=[];for(let i=0;i<=24;i++){const y=-3.45+6.9*i/24,e=Math.max(0,Math.abs(y)-.45),x0=4.75+Math.sqrt(Math.max(0,9-e*e)),r=[],u=[];for(let j=0;j<=40;j++){const x=(j/20-1)*x0;r.push([x,...wrap([[x,y-.2]],-.27)[0].slice(1)]);u.push([x/16+.5,y/7+.5])}RW.push(r);UV.push(u)}
  o.add(grid(RW.map(r=>r.slice().reverse()),mk('#45474b',{map:tex,roughness:.7}),UV.map(r=>r.slice().reverse())));f.add(o);k.part('microphone',o,{zoom:4.5,n:[0,.25,1],at:[0,0,1]})}
 /* the button, on the left seen from the front */
 {const f=on(tx,PI,13.2),o=new T.Group;o.add(lathe([[4.45,-.75],[4.1,-.1],[3.6,.32],[3.1,.42],[3.08,.1]],BODY,72));f.add(o);const b=new T.Group;b.add(lathe([[3.02,.05],[3.02,.62],[2.75,.82],[2.55,.84],[2.4,.76],[0,.72]],RUB,72));
  const ic=new T.Group;ic.add(line([...Array(29)].map((_,i)=>{const a=PI/2+.62+i*(2*PI-1.24)/28;return [1.15*Math.cos(a),1.15*Math.sin(a),0]}),.13,INK),line([[0,.25,0],[0,1.45,0]],.13,INK));put(b,ic,0,0,.78);o.add(b);k.part('tx-button',o,{zoom:4,press:1,n:[0,0,1],at:[0,0,.8]});
  const s=new T.Group,z=y=>Math.sqrt(rAt(0)**2-y*y)-13.2+.03;[[7.5,.55],[6.95,1.1],[6.4,1.55],[5.85,1.1],[5.3,.55]].forEach(([y,w])=>s.add(line([[-w,y,z(y)],[w,y,z(y)]],.11,INK)));const m=micIcon(3.2,1);m.rotation.x=.5;put(s,m,0,-6.35,z(6.35)+.14);f.add(s)}
 /* back */
 const bk=side(tx,0,PI,0,0,-5.79);
 {bk.add(flat([...Array(72)].map((_,i)=>[7.4*Math.cos(i*PI/36),7.4*Math.sin(i*PI/36)]),mk('#25272b',{roughness:.5}),-.15),lathe([[7.4,-.15],[7.4,0]],BODY));
  const mg=new T.Group;mg.add(k.ring(7.5,7.32,.04,SEAM));bk.add(mg);const area=k.mesh(new T.CircleGeometry(7.3,64),mk('#25272b',{roughness:.5}));area.position.z=-.1;mg.add(area);k.part('magnet-area',mg,{zoom:4.5});
  const arc=(r0,r1,a0,a1,n=24)=>{const o=[],rm=(r0+r1)/2,q=(r1-r0)/2;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=1;i<9;i++){const b=i*PI/9;o.push([(rm+q*Math.cos(b))*Math.cos(a1)-q*Math.sin(b)*Math.sin(a1),(rm+q*Math.cos(b))*Math.sin(a1)+q*Math.sin(b)*Math.cos(a1)])}for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n;o.push([r0*Math.cos(a),r0*Math.sin(a)])}for(let i=1;i<9;i++){const b=i*PI/9;o.push([(rm-q*Math.cos(b))*Math.cos(a0)+q*Math.sin(b)*Math.sin(a0),(rm-q*Math.cos(b))*Math.sin(a0)-q*Math.sin(b)*Math.cos(a0)])}return o};
  const sl=new T.Group;sl.add(flat(arc(8.5,10.1,PI/2-.42,PI/2+.42),k.mat('#030304',{roughness:1}),.05),ring(arc(8.5,10.1,PI/2-.42,PI/2+.42),.06,mk('#2b2d31'),.09));bk.add(sl);k.part('back-slot',sl,{zoom:4});
  const co=new T.Group,A=arc(8.7,11.3,-PI/2-.38,-PI/2+.38);co.add(flat(A,INNER,.05),ring(A,.06,mk('#2b2d31'),.09));for(const i of [-1,0,1]){const a=-PI/2+i*.325;put(co,k.ring(.98,.82,.06,SEAM),10*Math.cos(a),10*Math.sin(a),.08);put(co,k.cyl(.8,.12,PIN),10*Math.cos(a),10*Math.sin(a),.12)}bk.add(co);k.part('tx-contacts',co,{zoom:4});
  const sn=new T.Group;for(let i=0;i<9;i++){const a=.95-i*.11,b=k.box(.55,.9,.02,'#3b3e43');b.rotation.z=a-PI/2;put(sn,b,9.3*Math.cos(a),9.3*Math.sin(a),.03)}bk.add(sn);k.part('tx-serial',sn,{zoom:4})}
 /* accessories on the back */
 const back=(id,g)=>{put(tx,g,0,0,-5.85);g.rotation.y=PI;k.part(id,g,{zoom:7,az:3.63,el:.28,at:[0,0,2]});k.extra(id,g)};
 {const m=new T.Group;m.add(lathe([[0,.02],[11.2,.02],[11.45,.3],[11.45,1.5],[11.1,1.95],[8.45,2],[8.4,1.9],[0,1.9]],RUB));back('button-magnet',m);
  const c=new T.Group;c.add(ext(rr(19.5,28.6,6.5),0,2,.5,RUB));const p=new T.Group;p.add(ext(rr(19.5,28.6,6.5),0,2.2,.6,mk('#191a1d')),k.ring(7.9,7.7,.05,SEAM).translateZ(2.22));p.rotation.x=.12;put(c,p,0,0,4.3);for(const q of [-1,1])put(c,k.box(1.2,4.4,3.6,'#101113'),q*5.2,8.2,3.4);const hg=k.cyl(.7,13,STEEL);hg.rotation.y=PI/2;put(c,hg,-6.5,8.2,3.9);back('clip-magnet',c);
  const d=new T.Group,o=[];for(let i=0;i<=40;i++){const a=PI-.45+i*(PI+.9)/40;o.push([11.4*Math.cos(a),11.4*Math.sin(a)])}for(let i=0;i<=12;i++){const a=.45+i*(PI-.9)/12;o.push([2.9*Math.cos(a),15.2+2.9*Math.sin(a)])}const h=[...Array(24)].map((_,i)=>[1.35*Math.cos(i*PI/12),14.2+2.3*Math.sin(i*PI/12)]).reverse();d.add(ext(o,0,2,.45,RUB,[h]),k.ring(8.3,8.1,.05,SEAM).translateZ(2.02));for(const q of [-1,1])d.add(line([[0,15.8,2.3],[q*2.5,19.5,2.2],[q*13,37,1]],.38,mk('#0f1011')));back('magnet-pendant',d)}
 /* windshield: a ring around the transmitter with two openings and fur on top */
 {const w=new T.Group,N=120,rows=[[13.65,-4.4],[14.1,-4.4],[14.45,-3],[14.55,.2],[14.45,3.4],[14.1,4.9],[13.65,4.9]].map(([r,z])=>[...Array(N+1)].map((_,j)=>[r*Math.cos(j*2*PI/N),r*Math.sin(j*2*PI/N),z]));
  const hole=(a,z)=>{const d=Math.min(Math.abs(a-PI),Math.abs(a),Math.abs(a-2*PI));return Math.hypot(d*14.3,z-.1)<3.9};const Z=[...Array(41)].map((_,i)=>-4.4+9.3*i/40),r=z=>14.55-.45*(Math.abs(z-.2)/4.7)**3,pos=[],idx=[],C=360;Z.forEach(z=>{for(let j=0;j<=C;j++){const a=j*2*PI/C;pos.push([r(z)*Math.cos(a),r(z)*Math.sin(a),z])}});for(let i=0;i<40;i++)for(let j=0;j<C;j++)if(!hole((j+.5)*2*PI/C,(Z[i]+Z[i+1])/2)){const a=i*(C+1)+j;idx.push(a,a+1,a+C+1,a+1,a+C+2,a+C+1)}
  w.add(surf(pos,idx,RUB),grid(rows.slice(0,2),RUB),grid(rows.slice(5),RUB));for(const q of [0,PI]){const e=on(w,q,14.35);e.add(lathe([[4.4,-.75],[4.35,.25],[4,.35],[3.7,.2],[3.7,-.8]],RUB,60))}
  let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647,P=[],I=[];for(let i=0;i<4600;i++){const a=PI/2+(rnd()-.5)*1.25,z=-4+8.4*rnd(),d=new T.Vector3(Math.cos(a)*.95+(rnd()-.5)*.35,Math.sin(a)+(rnd()-.3)*.3,(z-.2)*.16+(rnd()-.5)*.4).normalize(),l=6.5+4.5*rnd(),n=P.length,t=.11;P.push([14.4*Math.cos(a)-t,14.4*Math.sin(a),z],[14.4*Math.cos(a)+t,14.4*Math.sin(a),z+.08],[14.4*Math.cos(a)+d.x*l,14.4*Math.sin(a)+d.y*l,z+d.z*l]);I.push(n,n+1,n+2)}
  w.add(surf(P,I,mk('#2a2b2e',{roughness:1,metalness:0})));tx.add(w);k.part('windshield',w,{zoom:7,n:[0,.3,1],at:[0,20,0]});k.extra('windshield',w)}

 /* ---------------- receiver. Middle of the body at 0, plug upwards ---------------- */
 const rx=new T.Group;put(root,rx,10,8.1,0);const n9=9;
 {const L=[[-4.65,36.9,13.7,3.1],[-4.55,37.9,14.6,3.5],[-4.2,38.8,15.3,4],[-3.5,39.5,15.9,4.4],[-2.2,39.9,16.2,4.7],[0,40,16.2,4.8],[2.2,39.9,16.2,4.7],[3.5,39.5,15.9,4.4],[4.1,38.7,15.2,4]],pt=(z,w,h,r)=>{const o=rr(w,h,r,0,0,14);o.push(o[0]);return o.map(p=>[...p,z])};
  rx.add(grid(L.map(q=>pt(...q)).map(r=>r.slice().reverse()),BODY),flat(rr(36.9,13.7,3.1,0,0,14),BODY,-4.65),flat(rr(38.7,15.2,4,0,0,14),INNER,4.08),ext(rr(38.2,14.7,3.8,0,0,14),3.6,4.45,.3,BODY),ext(rr(36.9,13.7,3.1,0,0,14),4,4.65,.18,FACE));
  put(rx,k.text('Insta360',{h:2.6,color:'#b9bbc0'}),0,0,4.68);
  for(const [id,x] of [['rx-light-left',-9],['rx-light-right',9]]){const o=new T.Group;o.add(lamp(.42,'#0aa7bd'));if(x>0)o.children[0].material=mk('#4b4e53');put(rx,o,x,0,4.64);k.part(id,o,{zoom:4})}
  const v=new T.Group;for(const x of [-4,0,4])put(v,k.mesh(new T.CylinderGeometry(.42,.42,.16,20).rotateX(PI/2),mk('#4b4e53')),x,-5.1,4.64);rx.add(v);k.part('volume-lights',v,{zoom:4,at:[0,-5.1,4.7]});
  /* plug */
  const base=(w0,d0,w1,d1,y0,y1)=>{const a=rr(w0,d0,Math.min(w0,d0)/2-.05,0,0,10),b=rr(w1,d1,Math.min(w1,d1)/2-.05,0,0,10);a.push(a[0]);b.push(b[0]);return grid([a.map(p=>[p[0],y0,p[1]]),b.map(p=>[p[0],y1,p[1]])],BODY)};
  const u=new T.Group;u.add(base(13.8,6.6,11.4,5.6,7.85,8.7),base(10.7,5,10.7,4.9,8.6,9.95));const top=flat(rr(10.7,4.9,2.4),BODY,0);top.rotation.x=-PI/2;put(u,top,0,9.95,0);
  const sh=rr(8.25,2.4,1.18,0,0,10),ih=rr(7.65,1.8,.88,0,0,10);const sx=ext(sh,0,7.45,.12,STEEL,[ih.slice().reverse()]);sx.rotation.x=-PI/2;put(u,sx,0,9.95,0);const pit=flat(ih,k.mat('#050506',{roughness:1}),0);pit.rotation.x=-PI/2;put(u,pit,0,10.3,0);put(u,k.box(6.6,5.4,.66,'#0b0b0c'),0,13.2,0);for(const q of [-1,1])for(let i=0;i<12;i++)put(u,k.box(.24,3.6,.04,PIN),(i-5.5)*.5,13.8,q*.35);
  rx.add(u);k.part('rx-plug',u,{zoom:5,n:[.2,.35,1],at:[0,13,0]});
  /* button on the end */
  const f=on(rx,PI,20),b=new T.Group;b.add(ext(rr(4.9,10.2,2.4),-.4,.08,.08,BODY),ring(rr(4.9,10.2,2.4),.05,SEAM,.07),ring(rr(3.6,9,1.75),.1,SEAM,.07),ext(rr(3,8.3,1.45),-.2,.34,.14,RUB));put(b,micIcon(2.2),0,1.9,.38);for(const [x,y] of [[.22,-1.55],[-.22,-2.75]]){b.add(line(rr(.85,1.7,.42,x,y,6).map(p=>[...p,.38]),.1,INK,1))}f.add(b);k.part('rx-button',b,{zoom:5,az:-.84,el:.24,press:1});
  /* back: rows of printed text, drawn as plain bars */
  const bb=side(rx,0,PI,0,0,-4.66),sn=new T.Group;for(let i=0;i<9;i++)put(sn,k.box(.62,.75,.02,'#3b3e43'),-7+i*.95,5.6,.02);bb.add(sn);k.part('rx-serial',sn,{zoom:4.5})}

 /* ---------------- charging base, lying on the table ---------------- */
 const bs=new T.Group;put(root,bs,49,0,0);
 {const o=new T.Group,lp=(p,m)=>{const e=k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),128),m);return e};o.add(lp([[0,.05],[12.4,.05],[13,.5],[13.1,1.2],[13.1,8.5],[12.95,8.9],[12.5,9],[12.3,8.8],[12.3,3.2],[0,3.2]],RUB));bs.add(o);k.part('charging-base',o,{zoom:7,n:[0,1,.8],at:[0,6,0]});
  const p=new T.Group;for(const i of [-1,0,1]){const a=-PI/2+i*.325;put(p,k.mesh(new T.CylinderGeometry(.95,.95,.5,20),RUB),10*Math.cos(a),3.4,10*Math.sin(a));put(p,k.mesh(new T.CylinderGeometry(.55,.55,2,20),PIN),10*Math.cos(a),4.4,10*Math.sin(a))}bs.add(p);k.part('base-pins',p,{zoom:4.5,n:[0,1,.7],at:[0,4,-10]});
  const t=new T.Group;for(let i=-6;i<=6;i++){const a=PI/2+i*.06,b=k.box(.7,1.9,1.3,mk('#1d1f22'));b.rotation.y=-a+PI/2;put(t,b,9.3*Math.cos(a),4.1,9.3*Math.sin(a))}bs.add(t);
  const c=new T.Group,A=PI/2+.75,dx=Math.cos(A),dz=Math.sin(A);const sl=k.mesh(new T.CylinderGeometry(2.1,2.3,7.5,32),RUB);sl.rotation.set(PI/2,0,0);const q=new T.Group;q.add(sl);q.rotation.y=PI/2-A;put(c,q,dx*16.2,4,dz*16.2);const V=(d,y,s=0)=>new T.Vector3(dx*d+s,y,dz*d);c.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(18,4),V(22,3.8),V(27,2,-1),V(33,1.4,-3),V(40,1.4,-3)]),60,1.3,14),RUB));put(c,k.mesh(new T.CircleGeometry(1.3,24),RUB),...V(40.02,1.4,-3).toArray()).rotation.y=PI/2-A;bs.add(c);k.part('base-cable',c,{zoom:6,at:[dx*16.2,4,dz*16.2],n:[-.4,.6,1]})}
};
