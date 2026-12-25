/* L 70 USB. Outside size 100 x 35 x 70 mm from the specifications. There is no size drawing: the shape of the side is measured in the side picture of the manual (page 485),
   the slots in the photo (page 62) and the front picture (page 486). x to the right, y up from the table, z to the front. */
function buildL70(k){
 const U=.075,N=SN(k,U),T=k.T,g=k.group(null,0,-17*U,0);g.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.75,metalness:.05,envMapIntensity:.32,...o}),body=M('#17191a'),dk=M('#060707',{envMapIntensity:.15}),gold=k.mat('#d0ae58',{metalness:.7,roughness:.35}),steel=N.met('#6d7071',.6,.45),rub=M('#040404');
 const X=[[-36.4,-6.4],[4.3,34.3]].map((_,i)=>i?[4.4,36.4]:[-36.4,-4.4]),ZR=-25,R=12;
 /* extrude upwards, then lean the outside in towards the top */
 const up=(s,y0,h,m,bev,lean=1)=>{const e=k.ext(s,h,m,bev);e.geometry=e.geometry.clone();const p=e.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=-p.getY(i),y=p.getZ(i)+y0,t=lean?Math.max(0,(y-11.7)/23.3):0;const o=Math.abs(x)>37;p.setXYZ(i,o?x*(1-2.8/50*t):x,y,o||z>30||z<-26?z*(1-2.9/35*t):z)}p.needsUpdate=true;e.geometry.computeVertexNormals();return e};
 const rr=(s,w,d,q,o=0)=>{s.moveTo(-w+q,d);s.lineTo(w-q,d);s.absarc(w-q,d-q,q,Math.PI/2,0,true);s.lineTo(w,-d+q);s.absarc(w-q,-d+q,q,0,-Math.PI/2,true);s.lineTo(-w+q,-d);s.absarc(-w+q,-d+q,q,-Math.PI/2,-Math.PI,true);s.lineTo(-w,d-q);s.absarc(-w+q,d-q,q,Math.PI,Math.PI/2,true);return s};
 /* comb shape around the two slots; shape y = -z */
 {const s=new T.Shape;s.moveTo(-50+R,35);s.lineTo(50-R,35);s.absarc(50-R,35-R,R,Math.PI/2,0,true);s.lineTo(50,-35+R);s.absarc(50-R,-35+R,R,0,-Math.PI/2,true);for(const [a,b] of [X[1],X[0]]){s.lineTo(b,-35);s.lineTo(b,-ZR);s.lineTo(a,-ZR);s.lineTo(a,-35)}s.lineTo(-50+R,-35);s.absarc(-50+R,-35+R,R,-Math.PI/2,-Math.PI,true);s.lineTo(-50,35-R);s.absarc(-50+R,35-R,R,Math.PI,Math.PI/2,true);g.add(up(s,12,21.3,body,.3));
  /* raised rim around the back and the sides */
  const q=new T.Shape,i=3.2,Q=R-i;q.moveTo(X[1][1],-35);q.lineTo(50-R,-35);q.absarc(50-R,-35+R,R,-Math.PI/2,0,false);q.lineTo(50,35-R);q.absarc(50-R,35-R,R,0,Math.PI/2,false);q.lineTo(-50+R,35);q.absarc(-50+R,35-R,R,Math.PI/2,Math.PI,false);q.lineTo(-50,-35+R);q.absarc(-50+R,-35+R,R,Math.PI,Math.PI*1.5,false);q.lineTo(X[0][0],-35);q.lineTo(X[0][0],-35+i);q.lineTo(-50+R,-35+i);q.absarc(-50+R,-35+R,Q,Math.PI*1.5,Math.PI,true);q.lineTo(-50+i,35-R);q.absarc(-50+R,35-R,Q,Math.PI,Math.PI/2,true);q.lineTo(50-R,35-i);q.absarc(50-R,35-R,Q,Math.PI/2,0,true);q.lineTo(50-i,-35+R);q.absarc(50-R,-35+R,Q,0,-Math.PI/2,true);q.lineTo(X[1][1],-35+i);q.closePath();g.add(up(q,33,2,body,.4));
  k.put(g,k.box(8.2,1.4,3,body),0,33.9,30.4)}
 /* lower tray, foot plate and feet */
 {const lay=[[50,35,12,12],[49.4,34.4,12,9.4],[47.3,32,11.5,6.2],[44,28.2,10,3.7]];for(let i=0;i<3;i++){const [w,d,r,y]=lay[i],[w2,d2,r2,y2]=lay[i+1],v=[],ix=[],n=48,P=(w,d,r,y)=>{const s=rr(new T.Shape,w,d,r).getPoints(11);s.pop();s.forEach(p=>v.push(p.x,y,-p.y));return s.length},m=P(w,d,r,y);P(w2,d2,r2,y2);for(let j=0;j<m;j++){const a=j,b=(j+1)%m;ix.push(a,a+m,b,b,a+m,b+m)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,M('#121415',{side:2})))}
  g.add(up(rr(new T.Shape,44,28.2,10),2.2,1.6,body,.2,0));g.add(up(rr(new T.Shape,49.5,34.5,12),11.4,.7,dk,0,0));for(const x of [-37,37])for(const z of [-20,20]){const f=k.cyl(4.6,2.6,rub);f.rotation.x=-Math.PI/2;f.position.set(x,0,z);g.add(f)}}
 /* slots */
 X.forEach(([a,b],i)=>{const c=(a+b)/2,w=b-a,q=k.group(g,c,0,0);k.put(q,k.box(w,2.6,59.5,body),0,13.3,4.9);
  for(const e of [1,-1])for(const y of [18.5,22.8,27])k.put(q,k.box(.5,1.5,47,dk),e*(w/2-.12),y,3);
  const r=k.group(q,0,0,ZR);k.put(r,k.box(w-1,17,.5,M('#1c1f20')),0,23.5,.2);for(const e of [1,-1]){k.put(r,k.box(5.2,11.5,.4,dk),e*9.2,21.5,.45);const s=k.cyl(2,5,steel);s.rotation.y=Math.PI/2;k.put(r,s,e*9.2-1.2,24,1.2,0,Math.PI/2,0)}N.t(r,'–',-13.6,27.5,.5,3.2,{color:'#8b9093'});N.t(r,'+',13.6,27.5,.5,3.2,{color:'#8b9093'});
  k.put(r,k.box(11,.12,5,dk),0,14.66,4.2);for(let j=0;j<4;j++)k.put(r,k.box(1.1,.7,3.6,gold),-3.6+j*2.4,14.9,4.4);
  k.part('slot'+(i+1),q,{zoom:7,n:[0,.8,.7]});
  const t=new T.Group;t.add(k.ext((()=>{const s=new T.Shape;s.moveTo(-7,0);s.lineTo(7,0);s.lineTo(7,3);s.quadraticCurveTo(6.6,5.4,4.6,5.4);s.lineTo(-4.6,5.4);s.quadraticCurveTo(-6.6,5.4,-7,3);s.closePath();return s})(),2.7,body,.35));t.rotation.x=Math.PI/2;const L=k.group(g,c,14.6,34.2);L.add(t);for(let j=0;j<6;j++)k.put(L,k.box(12-j*.25,.25,.35,dk),0,.32,1+j*.75);k.put(L,k.box(w-3,2.1,2.2,dk),0,.9,-3);k.part('latch'+(i+1),L,{zoom:5,n:[0,.6,1]})});
 /* lights */
 const F=k.group(g,0,0,0),lp=new T.Group;for(const e of [-1,1]){const m=k.cyl(1.1,.3,'#fff');m.material=new T.MeshBasicMaterial({color:'#fff'});const q=k.group(lp,e*43.4,16,33.15);q.rotation.y=e*.47;q.add(k.cyl(1.4,.35,'#050505'));k.put(q,m,0,0,.25);k.screens.push(s=>m.material.color.set({red:'#ff3528',yellow:'#ffe01a',green:'#1fe03a',purple:'#a34bff'}[(s.slot||'green!').replace('!','')]).convertSRGBToLinear())}F.add(lp);k.part('leds',lp,{zoom:9,n:[0,.3,1]});
 /* USB-C on the right side */
 {const u=new T.Group;u.add(k.rbox(9.6,3.6,.25,1.6,dk,.05));k.put(u,k.frame(9,3.2,.5,.35,1.5,steel),0,0,.1);k.put(u,k.box(6,.7,.4,'#1c1d1e'),0,0,.15);const uq=k.group(g,49.85,14,-1.5);uq.rotation.y=Math.PI/2;uq.add(u);k.part('usb',u,{zoom:4,n:[0,0,1]})}
 return g}
