/* Insta360 Link 2 Pro, 3D model. Scale: 0.1 unit per mm.
   Official size: 71.3 x 58.9 x 38 mm (W x H x D). Outlines measured from the maker's drawings in the manual (page 4) and
   online manual; the hinge and thickness of the mount come from its side drawings (DeskView page), finish from its product photos.
   Inside: x to the right seen from the front, y = height in mm above the mount, z towards the viewer; z=0 is the front of the mount. */
const LK={pro:true,door:{open:'Take it off the mount',close:'Put it on the mount',set(){}}};
LK.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,Q=PI/2,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const all=k.group(root,3.15,-22,19.4);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}return surf(rows.flat(),idx,m)};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.2,side:T.DoubleSide,shadowSide:T.BackSide,envMapIntensity:.6,...o});m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear();return m};
 const SHELL=mk('#34353a'),EDGE=mk('#2c2d31'),MOUNT=mk('#313237',{roughness:.5,metalness:.3}),RUB=mk('#1d1e20',{roughness:.85,metalness:0}),DARK=mk('#17181a'),HOLE='#050506',LINE='#17181a',GOLD=mk('#c9a56a',{metalness:.7,roughness:.3}),GREEN=mk('#2fe08a',{emissive:'#2fe08a',emissiveIntensity:.75}),PIN=mk('#d9b45a',{metalness:.8,roughness:.3}),GLASS=k.mat('#070a10',{roughness:.08,metalness:.2,envMapIntensity:.9});
 const arc=(cx,cy,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 /* rounded rectangle, e = how far inside the outline */
 const rr=(a,b,r,e=0)=>{r=Math.max(.6,r-e);a-=e;b-=e;return [...arc(a-r,b-r,r,0,Q),...arc(r-a,b-r,r,Q,PI),...arc(r-a,r-b,r,PI,PI+Q),...arc(a-r,r-b,r,PI+Q,2*PI)]};
 const lathe=(p,m,n=64)=>{const g=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);g.rotateX(Q);const o=k.mesh(g,m);return o};
 /* camera body: flat front at z=0 with two round openings, rounded edges, slightly domed panel on the back */
 const shell=(a,b,r,d,xs,R)=>{const g=new T.Group,ring=(e,z)=>{const p=rr(a,b,r,e).map(([x,y])=>[x,y,z]);return [...p,p[0]]},rows=[];
  for(let i=0;i<=6;i++){const t=i/6*Q;rows.push(ring(.9*(1-Math.sin(t)),-.9*(1-Math.cos(t))))}
  for(let i=0;i<=6;i++){const t=i/6*Q;rows.push(ring(.9*(1-Math.cos(t)),-(d-1.9)-.9*Math.sin(t)))}rows.push(ring(1.4,-(d-1)));g.add(grid(rows,SHELL));
  const dome=[];for(let i=0;i<=10;i++){const t=i/10;dome.push(ring(1.5+t*(b-2.4),-(d-1)-Math.sqrt(1-(1-t)**2)))}g.add(grid(dome,SHELL));const back=k.mesh(new T.ShapeGeometry(k.shape(rr(a,b,r,b-.9))),SHELL);back.position.z=-d;g.add(back);
  const q=ring(1.45,-(d-1)-.02).map(p=>new T.Vector3(...p));g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q.slice(0,-1),true,'catmullrom',.05),160,.09,5,true),LINE));
  const s=k.shape(rr(a,b,r,.9));for(const x of xs){const h=new T.Path;h.absarc(x,0,R,0,PI*2,true);s.holes.push(h)}const f=k.mesh(new T.ShapeGeometry(s,40),SHELL);g.add(f);return g};
 const lens=R=>{const g=new T.Group;put(g,k.ring(R,R-.42,.35,GOLD),0,0,-.15);
  const tx=canvas(512,512,(c,w)=>{c.fillStyle='#08090a';c.fillRect(0,0,w,w);c.fillStyle='#cfcfcf';c.font='600 25px "Barlow Semi Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';const s='4K AI F/1.9 1/1.3"';for(let i=0;i<s.length;i++){const a=(i-(s.length-1)/2)*.077;c.save();c.translate(256+Math.sin(a)*231,256+Math.cos(a)*231);c.rotate(-a);c.fillText(s[i],0,0);c.restore()}});
  const r0=R-.42,r1=R*.81,s=new T.Shape;s.absarc(0,0,r0,0,PI*2);const h=new T.Path;h.absarc(0,0,r1,0,PI*2,true);s.holes.push(h);const rg=new T.ShapeGeometry(s,48),p=rg.attributes.position,uv=rg.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/r0/2+.5,p.getY(i)/r0/2+.5);
  const tm=new T.MeshStandardMaterial({map:tx,roughness:.3,metalness:.1});tx.encoding=T.sRGBEncoding;g.add(k.mesh(rg,tm));
  /* grooved inner ring and the lens itself */
  const pr=[],N=22,r2=R*.42;for(let i=0;i<=N;i++){const t=i/N,r=r1+(r2-r1)*t,z=-.25-t*1.5;pr.push([r,z]);if(i<N)pr.push([r+(r2-r1)/N*.5,z-.14])}g.add(lathe([[r1,0],...pr],mk('#4c4d51',{roughness:.6,metalness:.3})));
  g.add(lathe([[r2,-1.75],[r2,-1.2],[r2*.88,-1.1],[r2*.84,-2.4],[r2*.62,-2.8],[r2*.6,-3.4]],mk('#1c1d20',{metalness:.4,roughness:.35})));
  g.add(lathe(Array.from({length:13},(_,i)=>{const t=i/12;return [r2*.6*(1-t)+.001,-3.4+.9*Math.sin(t*Q)]}),GLASS));return g};
 const crisp=(p,m)=>{const g=new T.Group;for(let i=0;i<p.length-1;i++)g.add(lathe([p[i],p[i+1]],m));return g};
 const dish=(R,m)=>lathe(Array.from({length:17},(_,i)=>{const t=1-i/16;return [Math.max(.001,R*t),-1.5*(1-t*t)]}),m);
 const mesh=canvas(64,64,(g,w)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,w);g.fillStyle='#101113';for(const [x,y] of [[16,16],[48,48]]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}});mesh.encoding=T.sRGBEncoding;
 const grille=(p,y,z)=>{const f=k.face(p,'top',0,y,z),m=new T.MeshStandardMaterial({map:mesh,roughness:.7}),s=k.shape(rr(18,8,1.2)),g=new T.ShapeGeometry(s),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,a.getX(i)/1.6,a.getY(i)/1.6);const G=new T.Group;put(G,k.mesh(g,m),0,0,.05);const e=rr(18,8,1.2).map(([x,y])=>new T.Vector3(x,y,.03));G.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(e,true,'catmullrom',.05),120,.1,5,true),LINE));f.add(G);return G};
 const usb=(p,x,y,z)=>{const f=k.face(p,'right',x,y,z),g=new T.Group;f.add(g);g.add(k.rbox(9.4,3.6,.25,1.8,DARK,.1));put(g,k.frame(9,3.2,.45,.35,1.6,mk('#9a9da1',{metalness:.8,roughness:.3})),0,0,.05);put(g,k.rbox(8.3,2.5,.1,1.2,HOLE,0),0,0,.22);put(g,k.box(6.6,.7,.25,'#3a3c3f'),0,0,.25);return g};

 /* ================= magnetic mount ================= */
 const M=k.group(all,0,0,0),H=18.5,N=11.9;
 {const side=(pts,x0,w,m,b=.06)=>{const s=k.shape(pts),o=k.ext(s,w,m,b),g=new T.Group;g.add(o);o.rotation.y=-Q;o.position.x=x0+w;return g};
  /* arms with the lip in front, the part behind them, the lip under the opening */
  const L=[[-39,-1],[-39,-4.6],[-38,-5.6],[-1.75,-5.6],[-1.75,-12],[-.2,-12.2],[0,-11.8],[0,-2.5],...arc(-2.5,-2.5,2.5,.2,Q,6),[-38,0]].reverse();
  const G=new T.Group;for(const s of [-1,1])G.add(side(L,s<0?-H:N,H-N,MOUNT));
  G.add(side([[-39,-1],[-39,-4.6],[-38,-5.6],[-22.7,-5.6],[-22.7,0],[-38,0]].reverse(),-N-.3,2*N+.6,MOUNT,.02));
  const lip=k.rbox(2*N+1,5.4,1.6,.1,MOUNT,.1);put(G,lip,0,-9.45,-1.7);
  for(const s of [-1,1]){const f=[[0,0],...arc(-5,-5,5,0,Q,8).map(([a,b])=>[a,b])].map(([a,b])=>[s*(N+.1+a),b]);if(s<0)f.reverse();const o=k.plate(f,5.5,MOUNT,0);const u=k.face(G,'top',0,-5.55,-22.8);o.rotation.z=0;u.add(o)}
  /* knuckle between the ears of the leg */
  const kn=k.cyl(2.9,2*N-.8,MOUNT);kn.rotation.y=Q;put(G,kn,-N+.4,-8.9,-35.9);put(G,k.box(2*N-.8,3.4,5.4,MOUNT),0,-7.2,-36.1);
  M.add(G);for(const s of [-1,1]){const d=k.face(G,s>0?'rear':'front',s*(H+.01),-2.8,-3.2);d.add(k.cyl(2.1,.08,RUB))}
  k.part('magnetic-mount',G,{zoom:11,n:[.3,.3,1],at:[13,-6,-.2]});
  /* magnetic plate with its roller; it can tilt forward on the manual's drawings */
  const P=k.group(M,0,0,0),t=new T.Group,u=k.face(t,'top',0,-5.4,0),w=N-.25;u.add(k.plate([[-w,3],[w,3],...arc(w-4.8,17.4,4.8,0,Q),...arc(4.8-w,17.4,4.8,Q,PI)],5.35,MOUNT,.15));
  const ro=k.cyl(2.78,2*w,MOUNT);ro.rotation.y=Q;put(t,ro,-w,-2.82,-3);const pad=k.face(t,'top',0,0,-12.65);pad.add(k.rbox(20.7,17.2,.03,3.4,LINE,0));put(pad,k.rbox(20.1,16.6,.12,3,RUB,.04),0,0,0);P.add(t);k.part('magnetic-surface',t,{zoom:9,n:[0,1,.35],at:[0,.2,-12.6]});
  /* leg */
  const leg=k.group(M,0,-8.9,-35.9);leg.rotation.x=.64;const g=new T.Group;leg.add(g);
  for(const s of [-1,1])g.add(side([...arc(0,0,2.65,Q,PI+Q,8),[3.5,-2.65],[3.5,2.65]],s<0?-H:N,H-N,MOUNT));
  g.add(side([[3.4,-2.65],[31,-2.65],[32.4,-1.6],[32.7,0],[32.4,1.6],[31,2.65],[3.4,2.65]],-H,2*H,MOUNT));
  for(const s of [-1,1]){const d=k.face(g,s>0?'rear':'front',s*(H+.01),0,0);d.add(k.cyl(2.1,.08,RUB))}
  const top=k.face(g,'top',0,2.6,23.4);top.add(k.rbox(34.4,16.6,.16,1.6,RUB,.05));
  k.part('magnetic-mount',g);
  const bt=k.face(g,'bottom',0,-2.6,17.6),b2=new T.Group;bt.add(b2);b2.add(k.rbox(34.4,29.6,.16,1.6,RUB,.05));const hs=put(b2,new T.Group,0,-.6,.14);hs.add(k.ring(4,3.2,.2,mk('#8f9296',{metalness:.7,roughness:.35})));hs.add(k.cyl(3.2,.03,mk('#060607',{roughness:1,metalness:0,envMapIntensity:.1})));for(let i=0;i<3;i++)put(hs,k.ring(3.2,2.95,.03,'#5d6165'),0,0,.03+i*.05);
  k.part('screw-hole',hs,{zoom:8,n:[0,-1,.1],at:[0,0,0]});}

 /* ================= camera on its gimbal ================= */
 const cam=k.group(all,0,0,-19.4),RB=18.8,AY=43.2;
 const YEL=mk('#ffd23c',{emissive:'#ffd23c',emissiveIntensity:.7}),head=lit=>{const h=new T.Group,g=put(h,new T.Group,-8.66,.7,11.85);g.add(shell(30.15,14.95,9,23.7,[-15.6,15.6],11.8));
  const l=lens(11.8);put(g,l,-15.6,0,0);k.part('lens',l,{zoom:8,n:[0,0,1],at:[0,0,0]});
  const d=new T.Group;put(g,d,15.6,0,0);d.add(dish(11.1,SHELL));d.add(k.ring(11.8,11.1,.06,lit));k.part('indicator-light',d,{zoom:8,n:[0,0,1],at:[0,0,0]});
  put(g,k.cyl(.6,.05,HOLE),0,0,.01);
  const mg=grille(g,14.95,-11.4);k.part('microphone',mg,{zoom:9,n:[0,1,.2],at:[0,0,0]});
  const m=k.cyl(11.2,5.4,SHELL,{top:12.1});m.rotation.y=Q;put(h,m,18.7,0,0);const j=k.cyl(10.5,1,DARK);j.rotation.y=Q;put(h,j,24,0,0);return h};
 {const up=head(GREEN);put(cam,up,0,AY,0);k.extra('privacy',up,true);const dn=head(YEL);dn.rotation.x=Q;put(cam,dn,0,AY,0);k.extra('privacy',dn)}
 /* arm: round motor, slanting bar, down to the turning part of the base */
 {const a=new T.Group;for(const [r,h,x,t] of [[12.2,5.9,24.9,12.2],[12.2,1.7,30.8,10.5]]){const c=k.cyl(r,h,SHELL,{top:t});c.rotation.y=Q;put(a,c,x,AY,0)}
  const X=p=>(p-529.5)*.1714,Y=p=>(416-p)*.1743,P=[[675,168],[675,238],[640,291],[634,299],[625,304.6],[596,308],[596,346],[637,346],[719,226],[719,168]].map(([x,y])=>[X(x),Y(y)]);const b=k.plate(P,13.3,SHELL,.5);put(a,b,0,0,-6.65);
  {const c=crisp([[.001,12.2],[18.7,12.2],[18.7,15.9],[15.2,19.5],[.001,19.5]],SHELL);c.rotation.x=-Q;a.add(c)};cam.add(a);k.part('gimbal',a,{zoom:12,n:[.5,.1,1],at:[27,34,7]})}
 /* fixed part of the base */
 const bs=new T.Group;cam.add(bs);{const c=crisp([[.001,.05],[18.5,.05],[RB,.35],[RB,11],[18.5,11.3],[17.9,11.3],[17.9,12.2]],SHELL);c.rotation.x=-Q;bs.add(c)};put(bs,lathe([[17.95,11.35],[17.95,12.15]],LINE).rotateX(-Q),0,0,0);
 {const cy=(r0,r1,e,m)=>{const R=[r0,r1].map(r=>Array.from({length:49},(_,i)=>{const t=i/48*2*PI,x=r*Math.cos(t);return [x,5.6+r*Math.sin(t),Math.sqrt((RB+e)**2-x*x)]}));return grid(R[0][0][0]>R[1][0][0]?R:R.reverse(),m)};const g=new T.Group;g.add(cy(.01,3.3,.03,EDGE));g.add(cy(2.95,3.3,.06,mk('#8a8c90')));g.add(cy(2,2.35,.06,mk('#8a8c90')));cam.add(g);k.part('touch-key',g,{zoom:7,n:[0,0,1],at:[0,5.6,RB]})}
 k.part('usb-c',usb(cam,0,4,-RB+.5),{zoom:7,n:[0,0,-1],at:[0,0,.3]});
 {const f=k.face(cam,'bottom',0,0,0),g=new T.Group;f.add(g);g.add(k.cyl(17.4,.06,EDGE));for(const s of [-1,1])put(g,k.rbox(4.1,6.1,.12,1.9,RUB,.05),s*11.6,0,.06);put(g,k.rbox(16.6,2.9,.06,.9,DARK,0),0,-7.4,.06);for(let i=0;i<7;i++)put(g,k.cyl(.68,.1,PIN),(i-3)*2.35,-7.4,.1);k.part('magnetic-base',g,{zoom:9,n:[0,-1,.1],at:[0,0,0]})}

 LK.door.set=v=>{cam.position.y=26*v}};
