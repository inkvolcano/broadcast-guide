/* XSW-D plug-on devices. All sizes in mm from Sennheiser's size drawings (86.44 x 23.76 x 27.6 mm without the connector). */
function buildXSWD(k,id){id=id||'t-xlr';
 const U=.06,N=SN(k,U),T=k.T,r=N.root(),L=86.44,blk=k.mat('#17191a',{roughness:.7,metalness:.1,envMapIntensity:.35}),blk2=k.mat('#1c1e1f',{roughness:.8,metalness:.05,envMapIntensity:.3}),dk=k.mat('#060707',{roughness:.8,envMapIntensity:.15});
 r.position.y=0;const g0=new T.Group;g0.position.set(-L/2,13.8,0);r.add(g0);const kind=id.slice(2);
 const R=14.35,arc=x=>-(R-Math.sqrt(R*R-x*x)),W=11.88;
 /* the rear end leans forward and is rounded at the bottom and at the sides */
 const end=(x,y)=>{let e=y>-20.8?L+y*.257:L-5.35-(1-Math.sqrt(Math.max(0,1-Math.pow((-20.8-y)/6.7,2))))*9.6;const q=Math.abs(x)-8.9;if(q>0)e-=3-Math.sqrt(Math.max(0,9-q*q));return e};
 const loft=(sec,m,a=0,cut=0)=>{const g=new T.Group,n=sec.length,st=[a,...[.25,.5,.75].map(t=>t)],v=[],I=[],rows=[0,.5,1];
  rows.forEach(t=>sec.forEach(([x,y])=>{const e=end(x,y)-cut;v.push(a+(e-a)*t,y,x)}));for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const p=j*n+i,q=j*n+(i+1)%n;I.push(p,p+n,q,q,p+n,q+n)}
  const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(I);const f=e.toNonIndexed();f.computeVertexNormals();const mt=m.clone();mt.side=T.DoubleSide;const me=new T.Mesh(f,mt);me.castShadow=me.receiveShadow=true;g.add(me);
  for(const t of [0,1]){const s=new T.ShapeGeometry(k.shape(sec)),P=s.attributes.position,c=[];for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i);c.push(t?end(x,y)-cut:a,y,x)}const w=new T.BufferGeometry;w.setAttribute('position',new T.Float32BufferAttribute(c,3));w.setIndex(s.index);const h=w.toNonIndexed();h.computeVertexNormals();const q=new T.Mesh(h,mt);q.receiveShadow=true;g.add(q)}return g};
 const xs=[];for(let i=0;i<=24;i++)xs.push(-W+2*W*i/24);
 const cover=[...xs.map(x=>[x,arc(x)]),...[...xs].reverse().map(x=>[x,arc(x)-1.25])];
 const side=s=>{const a=[];for(let i=0;i<=14;i++){const y=-7.9-i*1.3,t=(-y-7.9)/19.5;a.push([s*(W-.05-3.1*t),y])}for(let i=0;i<=4;i++){const u=i/4*Math.PI/2;a.push([s*(8.9-1.8*(1-Math.cos(u))),-25.8-1.75*Math.sin(u)])}return a};
 const body=[...xs.map(x=>[x*.996,arc(x)-1.85]),...side(1),...side(-1).reverse()];
 const core=[...xs.map(x=>[x*.965,arc(x*.965)-.6]),...[...xs].reverse().map(x=>[x*.965,arc(x*.965)-3])];
 const b=loft(body,blk2,0),c=loft(cover,blk,0);g0.add(b,c,loft(core,dk,.3,.35));k.part('case',c,{zoom:9,n:[-.2,.8,1]});b.traverse(m=>m.userData.part='case');
 /* button and light on top */
 const P=(o,x)=>{const h=new T.Group;h.rotation.x=-Math.PI/2;h.position.set(x,0,0);h.add(o);g0.add(h);return o};
 {const g=new T.Group;g.add(k.cyl(3.1,.18,dk));k.put(g,k.cyl(2.6,.12,blk),0,0,.12);k.put(g,k.ring(2.15,1.55,.1,'#d5d9d9'),0,0,.22);P(g,19.6);k.part('button',g,{zoom:4.4,n:[0,-.45,.9],press:.12})}
 {const g=new T.Group,m=k.cyl(.95,.16,'#22d23c'),f=()=>{};m.material=new T.MeshBasicMaterial({color:'#22d23c'});g.add(k.cyl(1.2,.1,dk));k.put(g,m,0,0,.05);k.screens.push(s=>{const q=g.children[1];q.material.color.set(s.led?XC[(s.led.st||'').replace('!','')]||'#33383a':'#22d23c').convertSRGBToLinear()});P(g,11);k.part('led',g,{zoom:4,n:[0,-.45,.9]})}
 /* rear: USB-C and the notch for the clips */
 {const g=new T.Group;g.rotation.order='YXZ';g.rotation.y=Math.PI/2;g.rotation.x=.25;g.position.set(end(0,-9.5)+.05,-9.5,0);g0.add(g);g.add(k.rbox(13.4,5.4,.25,1,dk,.05));k.put(g,k.frame(9.2,3.4,.5,.4,1.6,N.met('#b6babc',.8,.3)),0,0,.2);k.put(g,k.rbox(8.4,2.6,.1,1.2,'#020202',.01),0,0,.2);k.put(g,k.box(6.6,.7,.35,'#5b5f61'),0,0,.35);k.part('usb',g,{zoom:5,n:[1,.2,.3]})}
 {const g=new T.Group;g.rotation.order='YXZ';g.rotation.y=Math.PI/2;g.rotation.x=.75;g.position.set(end(0,-23.6)-.25,-23.6,0);g0.add(g);g.add(k.rbox(8,5,.4,.6,dk,.05));k.put(g0,k.box(12,.35,9.8,dk),L-19,-27.55,0)}
 /* connector, pointing to the left */
 const C=new T.Group;C.rotation.y=-Math.PI/2;g0.add(C);const mk=N.met('#b9bdbf',.8,.3),bm=k.mat('#1b1c1d',{roughness:.5,metalness:.5,envMapIntensity:.5});
 if(kind=='xlr'&&id[0]=='t'){C.position.set(0,-14.5,0);C.add(k.cyl(9.6,1.6,bm));k.put(C,k.cyl(9,1.6,bm),0,0,1.4);k.put(C,k.ring(8,7.4,12.4,bm),0,0,2.9);k.put(C,k.cyl(7.5,11.6,'#141516'),0,0,2.9);for(const [x,y] of [[-3.6,2],[3.6,2],[0,-3.6]])k.put(C,k.cyl(1.35,.1,'#000'),x,y,14.55);k.put(C,k.box(2.2,1.6,11,'#050505'),0,-7.2,9);k.put(C,k.rbox(4,2,3.4,.4,bm,.2),0,-8.2,3.4)}
 else if(kind=='xlr'){C.position.set(0,-14.5,0);C.add(k.cyl(9.9,.8,bm));k.put(C,k.ring(9.5,8.6,21.9,bm),0,0,.5);k.put(C,k.cyl(8.7,6,'#0c0d0d'),0,0,.5);for(const [x,y] of [[-3.6,2],[3.6,2],[0,-3.6]])k.put(C,k.cyl(1.15,13,N.met('#cfd3d4',.85,.25)),x,y,6.5);k.put(C,k.box(2.2,1.6,12,'#1d1e1f'),0,-7.8,12)}
 else if(kind=='35'){C.position.set(0,-16,0);C.add(k.cyl(4,.4,dk));k.put(C,k.ring(3,1.8,2.4,mk),0,0,0);for(let i=0;i<4;i++)k.put(C,k.ring(3.12,1.8,.22,mk),0,0,.6+i*.48);k.put(C,k.cyl(1.8,.1,'#000'),0,0,1.8)}
 else{C.position.set(0,-20.8,0);k.put(C,k.cyl(4.8,3.3,bm),0,0,0);k.put(C,k.cyl(3.17,20.4,mk),0,0,3.3);k.put(C,k.cyl(3.2,.9,'#0a0a0a'),0,0,23.7);k.put(C,k.cyl(3.17,1.6,mk),0,0,24.6);k.put(C,k.cyl(3.17,2.6,mk,{top:2}),0,0,26.2);k.put(C,k.cyl(2,2,mk,{top:2.9}),0,0,28.8);k.put(C,k.cyl(2.9,4.7,mk,{top:.6}),0,0,30.8)}
 k.part('con',C,{zoom:6,n:[-.35,.15,1]});
 return r}
