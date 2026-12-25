/* CHG 70N-C. Outside size 200 x 104 x 116 mm from the specifications. There is no size drawing: everything else is measured in the front photo (page 63) and the pictures on pages 488 to 495 of the EW-D manual.
   x to the right, y up from the table, z to the front. */
function buildCHG70(k){
 const U=.045,N=SN(k,U),T=k.T,g=k.group(null,0,-52*U,3*U);g.scale.setScalar(U);
 const M=(c,o={})=>k.mat(c,{roughness:.72,metalness:.05,envMapIntensity:.34,...o}),body=M('#131415',{side:2}),top=M('#151718'),dk=M('#060707',{envMapIntensity:.15,side:2}),gold=k.mat('#d0ae58',{metalness:.7,roughness:.35}),steel=N.met('#85898a',.6,.4),Y0=5,Y1=103.2;
 const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 /* the curved field in the front and the flap at the back: 1 inside */
 const field=(x,y)=>{const ax=Math.abs(x),w=71-4*(y-Y0)/68,h=73,r=11,dx=ax-(w-r),dy=y-(h-r),d=dx>0&&dy>0?Math.hypot(dx,dy)-r:Math.max(ax-w,y-h);return 1-ss(-.7,.7,d)};
 {const lv=[];for(const [y,i] of [[5,11],[5.3,8],[6.4,5.6],[8.4,3.4],[11,1.6],[14,.5],[17.4,0],[17.7,.5],[18.1,.5],[18.4,0]])lv.push([y,i]);for(let y=20;y<62;y+=3)lv.push([y,0]);for(let y=62;y<74.5;y+=.6)lv.push([y,0]);for(let y=76;y<=102;y+=4)lv.push([y,0]);lv.push([102.6,.3],[Y1+.5,.8],[104,1.6]);
  const R=19,xs=[];for(let i=0;i<=20;i++)xs.push(-79+i*.9);const seg=[];{const s=[];for(let x=-79;x<=-60;x+=.7)s.push(x);for(let x=-58;x<=58;x+=4)s.push(x);for(let x=60;x<=79;x+=.7)s.push(x);seg.push(...s)}
  const v=[],ix=[];let m=0;for(const [y,i] of lv){const t=Math.max(0,(y-18)/86),w=100-1.8*t-i,d=53-1.6*t-i,r=R-i*.6,L=[];
   for(const x of seg)L.push([x*(w-r)/79,d]);for(let j=1;j<14;j++){const a=Math.PI/2*(1-j/14);L.push([w-r+r*Math.cos(a),d-r+r*Math.sin(a)])}L.push([w,d-r],[w,0],[w,-d+r]);for(let j=1;j<14;j++){const a=-Math.PI/2*j/14;L.push([w-r+r*Math.cos(a),-d+r+r*Math.sin(a)])}
   for(const x of [...seg].reverse())L.push([x*(w-r)/79,-d]);for(let j=1;j<14;j++){const a=-Math.PI/2*(1+j/14);L.push([-w+r+r*Math.cos(a),-d+r+r*Math.sin(a)])}L.push([-w,-d+r],[-w,0],[-w,d-r]);for(let j=1;j<14;j++){const a=Math.PI-Math.PI/2*j/14;L.push([-w+r+r*Math.cos(a),d-r+r*Math.sin(a)])}
   m=L.length;const q=Math.max(0,Math.min(1,(73-y)/68)),D=Math.pow(q,.75);for(let [x,z] of L){if(Math.abs(z)>d-.01&&Math.abs(x)<w-r+.1){const f=field(x,y);z=z>0?z+f*(53-1.6*t-9*D-z):z+f*(-(53-1.6*t)-10*D-z)}v.push(x,y,z)}}
  for(let i=0;i<lv.length-1;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m;ix.push(a,b,b+m,a,b+m,a+m)}
  const c=v.length/3;for(let j=0;j<m;j++)v.push(v[j*3],v[j*3+1],v[j*3+2]);v.push(0,Y0,0);for(let j=0;j<m;j++)ix.push(c+m,c+(j+1)%m,c+j);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,body))}
 /* top with the two slots, 1.5 mm below the rim. Shape y = -z */
 const rr=(s,w,d,q)=>{s.moveTo(-w+q,d);s.lineTo(w-q,d);s.absarc(w-q,d-q,q,Math.PI/2,0,true);s.lineTo(w,-d+q);s.absarc(w-q,-d+q,q,0,-Math.PI/2,true);s.lineTo(-w+q,-d);s.absarc(-w+q,-d+q,q,-Math.PI/2,-Math.PI,true);s.lineTo(-w,d-q);s.absarc(-w+q,d-q,q,Math.PI,Math.PI/2,true);return s};
 const hole=(p,c)=>{const z=[[-32.5,8.5],[-32.5,-8.5],[-16.8,-8.5],[-16.8,-16],[16.8,-16],[16.8,-8.5],[32.5,-8.5],[32.5,8.5],[17.5,8.5]];z.forEach(([x,y],i)=>i?p.lineTo(c+x,y-1):p.moveTo(c+x,y-1));p.quadraticCurveTo(c+15,19,c,19);p.quadraticCurveTo(c-15,19,c-17.5,7.5);p.closePath();return p};
 const flat=(s,h,m,y,b)=>{const e=k.ext(s,h,m,b);const q=k.group(g,0,y,0);e.rotation.x=-Math.PI/2;q.add(e);return e};
 {const s=rr(new T.Shape,94.6,47.8,15);for(const c of [-40.5,40.5])s.holes.push(hole(new T.Path,c));flat(s,2,top,100.6,.15);
  const q=rr(new T.Shape,97.4,50.6,18);q.holes.push(rr(new T.Path,94.4,47.6,15));flat(q,4,body,100,.3)}
 [-40.5,40.5].forEach((c,i)=>{const q=k.group(g,c,0,0),w=rr(new T.Shape,34.5,23.5,2);w.holes.push(hole(new T.Path,0));const e=k.ext(w,40,k.mat('#1b1d1e',{roughness:.8,envMapIntensity:.25,side:2}),0);e.rotation.x=-Math.PI/2;k.put(q,e,0,60.6,0);k.put(q,k.box(68,1,46,dk),0,60.5,0);
  const l=k.frame(71,64,.05,.45,5,'#050606');l.rotation.x=-Math.PI/2;k.put(q,l,0,102.6,2);
  /* contacts on the front wall of the slot */
  const r=k.group(q,0,0,16.8);r.rotation.y=Math.PI;for(const e of [1,-1]){k.put(r,k.box(5,12,.4,dk),e*9.2,88,.1);const s=k.cyl(1.9,3.4,steel);s.rotation.y=Math.PI/2;k.put(r,s,e*9.2-1.7,89,1)}k.put(r,k.box(11,6,3,dk),0,80,1.6);for(let j=0;j<3;j++)k.put(r,k.box(1.3,6.4,.8,gold),-3+j*3,80.6,3.2);
  k.part('slot'+(i+1),q,{zoom:8,n:[0,1,.45],y:98})});
 {const L=new T.Group;for(const c of [-63,18]){const q=k.group(L,c,102.65,28.5),m=k.cyl(1.35,.12,'#fff');q.rotation.x=-Math.PI/2;m.material=new T.MeshBasicMaterial({color:'#fff'});q.add(k.cyl(1.7,.06,'#050505'));q.add(m);k.screens.push(s=>m.material.color.set({red:'#ff3528',yellow:'#ffe01a',green:'#1fe03a',purple:'#a34bff'}[(s.slot||'green!').replace('!','')]).convertSRGBToLinear())}g.add(L);k.part('leds',L,{zoom:11,n:[0,1,.6]})}
 /* feet */
 for(const x of [-62,62])for(const z of [-36,36]){const f=k.cyl(6,3,'#0b0c0c');f.rotation.x=-Math.PI/2;k.put(g,f,x,2.2,z);const c=k.cyl(4.6,2.4,k.mat('#26282a'),{top:4.6});c.rotation.x=-Math.PI/2;k.put(g,c,x,0,z)}
 /* back: x to the right as seen from behind */
 {const zb=y=>53+10*Math.pow(Math.max(0,(73-y)/68),.75),r=k.group(g,0,0,0);r.rotation.y=Math.PI;const at=(id,o,x,y,q={})=>{const G=k.group(r,x,y,zb(y)+.05);G.rotation.x=-.14;G.add(o);return k.part(id,o,{zoom:5,n:[0,.2,1],...q})};
  {const G=new T.Group;G.add(k.ring(1.7,1.1,.12,'#2a2d2f'));G.add(k.cyl(1.1,.1,'#000'));at('reset',G,-36,18.6)}
  {const G=new T.Group;G.add(k.ring(4.9,4.1,.25,'#26292b'));G.add(k.cyl(4.2,.12,'#020202'));k.put(G,k.cyl(1.1,1.4,steel),0,0,0);at('dc',G,31.5,19)}
  {const G=new T.Group;G.add(k.box(17,14.4,.4,'#0a0b0b'));k.put(G,N.rj45(13.6,11.4),0,0,.15);k.put(G,k.box(3,1.6,.3,'#d9c21c'),-4.7,-5.2,1.3);k.put(G,k.box(3,1.6,.3,'#2f9b45'),4.7,-5.2,1.3);at('eth',G,51,18.8)}
  {const G=new T.Group;for(const x of [-11,9]){k.put(G,k.box(3.2,5,5,'#020202'),x,7.2,zb(7)-2.3)}r.add(G);k.part('relief',G,{zoom:7,n:[0,.2,1]})}}
 return g}
