/* Shared 3D helpers for the Hollyland guides. HL(k,U): sizes in mm, U = units per mm. */
window.HL=function(k,U){
 const T=k.T,m=v=>v*U,H={m,T};
 const MT=(c,o)=>typeof c=='string'?k.mat(c,o):c;
 /* smooth normals, but edges sharper than `deg` stay sharp */
 H.crease=(g,deg=24)=>{const p=g.attributes.position,n=p.count,F=[],M=new Map,a=new T.Vector3,b=new T.Vector3,c=new T.Vector3,L=Math.cos(deg*Math.PI/180);
  for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);const q=b.clone().sub(a).cross(c.clone().sub(a)),ar=q.length();q.normalize();F.push([q,ar]);for(let j=0;j<3;j++){const K=[p.getX(i+j),p.getY(i+j),p.getZ(i+j)].map(v=>Math.round(v*2e3)).join();(M.get(K)||M.set(K,[]).get(K)).push(F.length-1)}}
  const N=[];for(let i=0;i<n;i++){const K=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e3)).join(),f=F[Math.floor(i/3)][0],s=new T.Vector3;for(const j of M.get(K))if(F[j][0].dot(f)>L)s.addScaledVector(F[j][0],F[j][1]);if(!s.lengthSq())s.copy(f);s.normalize();N.push(s.x,s.y,s.z)}
  g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g};
 H.tris=(v,mt)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(m),3));const o=k.mesh(H.crease(g),mt);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0);
 H.ccw=p=>area(p)<0?p.slice().reverse():p;
 /* Rings along z, back to front: [[z,[[x,y,dz?],...]],...] in mm, all with the same number of points, counter-clockwise from the front.
    o.back / o.front: false = no cap. o.col(i): true puts the strip after point i in the second mesh. Returns [mesh, second mesh] */
 H.loft=(rings,mt,o={})=>{const A=[],B=[],n=rings[0][1].length,P=(r,i)=>{const q=rings[r][1][i%n];return [q[0],q[1],rings[r][0]+(q[2]||0)]};
  for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=P(r,i),b=P(r,i+1),c=P(r+1,i),d=P(r+1,i+1);(o.col&&o.col(i,r)?B:A).push(...a,...b,...d,...a,...d,...c)}
  const cap=(r,f)=>{const q=rings[r][1].map((_,i)=>P(r,i)),t=T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[0],p[1])),[]);for(const [a,b,c] of t){const w=(q[b][0]-q[a][0])*(q[c][1]-q[a][1])-(q[c][0]-q[a][0])*(q[b][1]-q[a][1])>0;A.push(...q[a],...(w==f?[...q[b],...q[c]]:[...q[c],...q[b]]))}};
  if(o.back!==false)cap(0,false);if(o.front!==false)cap(rings.length-1,true);
  return [H.tris(A,MT(mt)),B.length?H.tris(B,MT(o.mat2)):null]};
 /* move every point of an outline inwards by d */
 H.inset=(p,d)=>{const s=area(p)>0?1:-1,n=p.length;return p.map((b,i)=>{let a=p[(i+n-1)%n],c=p[(i+1)%n];const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1,n1=[-u[1]/lu,u[0]/lu],n2=[-v[1]/lv,v[0]/lv],q=1+n1[0]*n2[0]+n1[1]*n2[1],f=d*s/Math.max(.35,q);return [b[0]+(n1[0]+n2[0])*f,b[1]+(n1[1]+n2[1])*f]})};
 /* a plate in mm, optional holes */
 H.plate=(pts,d,mt,b=.15,holes=[])=>{const s=k.shape(pts.map(([x,y])=>[m(x),m(y)]));for(const h of holes)s.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(m(x),m(y)))));return k.ext(s,m(d),MT(mt),m(b))};
 H.rr=(w,h,r,cx=0,cy=0,n=6)=>{const o=[];r=Math.min(r,w/2,h/2);for(const [sx,sy,a] of [[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(let i=0;i<=n;i++){const t=(a+90*i/n)*Math.PI/180;o.push([cx+sx*(w/2-r)+r*Math.cos(t),cy+sy*(h/2-r)+r*Math.sin(t)])}return o};
 H.circ=(r,cx=0,cy=0,n=32)=>{const o=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o};
 H.box=(w,h,d,r,mt,b=.2)=>k.rbox(m(w),m(h),m(d),m(r),MT(mt),m(b));
 H.cyl=(r,h,mt,o={})=>k.cyl(m(r),m(h),MT(mt),{...o,top:o.top!=null?m(o.top):undefined});
 H.ring=(ro,ri,h,mt)=>k.ring(m(ro),m(ri),m(h),MT(mt));
 H.lathe=(pts,mt,seg=40)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);const o=k.mesh(g,MT(mt));o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 H.put=(p,o,x,y,z)=>k.put(p,o,m(x),m(y),m(z));
 H.group=(p,x=0,y=0,z=0)=>k.group(p,m(x),m(y),m(z));
 H.face=(p,s,x,y,z)=>k.face(p,s,m(x),m(y),m(z));
 H.text=(s,h,c='#c9cfd1',o={})=>k.text(s,{h:m(h),color:c,...o});
 H.capsule=(x0,y0,x1,y1,r,d,mt)=>{const L=Math.hypot(x1-x0,y1-y0),g=H.box(L+2*r,2*r,d,r,mt,.05);g.rotation.z=Math.atan2(y1-y0,x1-x0);g.position.set(m((x0+x1)/2),m((y0+y1)/2),0);return g};
 H.hexScrew=(r,mt='#3a3e41')=>{const g=new T.Group;g.add(H.ring(r,r*.72,.7,mt));g.add(H.cyl(r*.74,.2,'#17191b'));const c=H.cyl(r*.55,.6,k.mat('#4b4f52',{metalness:.7,roughness:.4}));g.add(c);H.put(g,H.cyl(r*.3,.05,'#050607',{seg:6}),0,0,.6);return g};
 const gold=()=>k.mat('#d9b45a',{metalness:.8,roughness:.3}),steel=()=>k.mat('#b9bfc1',{metalness:.85,roughness:.3});H.gold=gold;H.steel=steel;
 /* RJ45 in a round, screwed-in housing (D size) */
 H.ethercon=(w,h,r)=>{const g=new T.Group,bl='#141618';g.add(H.box(w,h,1.2,2.4,bl,.3));const f=H.ring(r,r*.8,2.4,'#1d2022');g.add(f);H.put(g,H.cyl(r*.8,.1,'#08090a'),0,0,1.2);for(const [x,y] of [[-.36,.36],[.33,-.35]])H.put(g,H.hexScrew(2.1),w*x,h*y,1);
  H.put(g,H.box(r*.98,r*.8,.4,.3,'#000000',.05),0,0,1.25);H.put(g,H.box(r*.5,r*.2,.4,.2,'#000000',.05),0,-r*.45,1.25);for(let i=0;i<8;i++)H.put(g,k.box(m(r*.05),m(r*.24),m(.2),gold()),(i-3.5)*r*.1,r*.26,1.7);return g};
 /* XLR-3 socket (female) with a latch */
 H.xlr3f=(w,h,r)=>{const g=new T.Group;g.add(H.box(w,h,1.2,2.4,'#141618',.3));g.add(H.ring(r,r*.82,2.4,'#1d2022'));H.put(g,H.cyl(r*.82,.1,'#08090a'),0,0,1.2);H.put(g,H.cyl(r*.7,1,'#2a2d30'),0,0,1.2);for(const [x,y] of [[-.36,.36],[.36,-.33]])H.put(g,H.hexScrew(2.1),w*x,h*y,1);
  for(const [x,y] of [[-.33,0],[.33,0],[0,-.33]])H.put(g,H.cyl(r*.1,.08,'#000000'),x*r,y*r,2.2);H.put(g,H.box(r*.42,r*.22,1.4,.6,'#26292b'),0,r*.92,1.2);return g};
 H.usba=(w,h)=>{const g=new T.Group;g.add(k.frame(m(w),m(h),m(1.2),m(1.2),m(2),k.mat('#1d2022')));H.put(g,k.frame(m(w-2.4),m(h-2.4),m(1),m(.5),m(.4),steel()),0,0,.2);g.add(H.box(w-3,h-3,.3,.3,'#050607',.05));H.put(g,k.box(m((w-3)*.32),m(h-4.5),m(.8),'#e9eceb'),-(w-3)*.16,0,.5);return g};
 H.usbc=(w=9,h=3.2)=>{const g=new T.Group;g.add(k.frame(m(w),m(h),m(.5),m(.45),m(h/2),steel()));g.add(H.box(w-.8,h-.8,.15,(h-.8)/2,'#050607',.03));H.put(g,k.box(m(w*.62),m(h*.2),m(.3),'#3d4245'),0,0,.15);return g};
 /* oval tube along points [x,y,z, half width across `bi`, half width the other way] */
 H.sweep=(P,bi,mt,seg=20)=>{const V=T.Vector3,v=[],R=[],B=new V(...bi).normalize();P.forEach((p,i)=>{const a=new V(...P[Math.max(0,i-1)].slice(0,3)),t=new V(...P[Math.min(P.length-1,i+1)].slice(0,3)).sub(a).normalize(),n=t.clone().cross(B).normalize(),r=[];for(let j=0;j<seg;j++){const w=j/seg*Math.PI*2;r.push([0,1,2].map(q=>p[q]+B.getComponent(q)*p[3]*Math.cos(w)+n.getComponent(q)*p[4]*Math.sin(w)))}R.push(r)});
  for(let i=0;i<R.length-1;i++)for(let j=0;j<seg;j++){const a=R[i][j],b=R[i][(j+1)%seg],c=R[i+1][j],d=R[i+1][(j+1)%seg];v.push(...a,...b,...d,...a,...d,...c)}
  for(const [q,i] of [[R[0],0],[R[R.length-1],1]]){const c=P[i?P.length-1:0].slice(0,3);for(let j=0;j<seg;j++)v.push(...c,...(i?[...q[j],...q[(j+1)%seg]]:[...q[(j+1)%seg],...q[j]]))}return H.tris(v,mt)};
 H.curve=(P,n)=>new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p)),false,'centripetal').getPoints(n).map(p=>[p.x,p.y,p.z]);
 /* flexible arm: a tube with rings */
 H.goose=(P,r,mt,mt2,n=60)=>{const g=new T.Group,c=H.curve(P,n);g.add(H.sweep(c.map(p=>[...p,r*.94,r*.94]),[1,0,0],mt,12));for(let i=1;i<c.length-1;i++){const o=k.mesh(new T.TorusGeometry(m(r*.96),m(r*.16),6,14),mt2);o.position.set(...c[i].map(m));o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...[0,1,2].map(q=>c[i+1][q]-c[i-1][q])).normalize());g.add(o)}return g};
 /* group with its own axes: x and y as given (world), z = x cross y */
 H.frame=(p,o,x,y)=>{const V=T.Vector3,g=new T.Group,a=new V(...x).normalize(),b=new V(...y).normalize();g.position.set(...o.map(m));g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,b,a.clone().cross(b)));p&&p.add(g);return g};
 /* HDMI type A socket, standing (wide side down when turned): w 15, h 5.5 */
 H.hdmi=(w=15,h=5.6)=>{const g=new T.Group,o=(d)=>H.ccw([[-w/2+d,h/2-d],[w/2-d,h/2-d],[w/2-d,-h*.12+d*.3],[w/2-w*.12-d*.5,-h/2+d],[-w/2+w*.12+d*.5,-h/2+d],[-w/2+d,-h*.12+d*.3]]);g.add(H.plate(o(0),.5,k.mat('#aeb4b6',{metalness:.8,roughness:.3}),.1,[o(.55)]));g.add(H.plate(o(.5),.1,'#050607',.02));H.put(g,H.box(w*.72,h*.22,.3,.1,'#1c1f20',.03),0,h*.08,.1);return g};
 /* threaded antenna socket */
 H.sma=(r=3.1,L=5)=>{const g=new T.Group,gd=H.gold();g.add(H.cyl(r*1.25,1,gd,{seg:6}));const p=[[r*.62,0],[r*.62,L]];for(let z=L;z>1;z-=.7){p.push([r,z-.1],[r*.9,z-.4])}p.push([r,0]);g.add(H.lathe(p,gd,28));g.add(H.cyl(r*.62,L*.5,'#e9e6dc'));H.put(g,H.cyl(r*.16,L*.35,gd),0,0,L*.5);return g};
 /* BNC socket, brass look, L long */
 H.bncG=(r=4.8,L=10,mt)=>{const g=new T.Group,gd=mt||k.mat('#c79a3c',{metalness:.85,roughness:.28});g.add(H.lathe([[0,0],[r*1.35,0],[r*1.35,1.6],[r*1.02,1.8],[r*1.02,L],[r*.84,L],[r*.84,1.8]],gd));g.add(H.cyl(r*.84,1.9,'#e9e4d6'));H.put(g,H.cyl(r*.42,L-3.4,'#efeadc'),0,0,1.9);H.put(g,H.cyl(r*.12,.1,'#141414'),0,0,L-1.5);for(const s of [-1,1]){const b=H.cyl(r*.2,r*.28,gd,{seg:14});b.rotation.set(-s*Math.PI/2,0,0);H.put(g,b,0,s*r*1,L*.62)}return g};
 /* locking DC socket, 2 mm pin */
 H.dcl=(r=4,L=3)=>{const g=new T.Group,st=k.mat('#8d9295',{metalness:.85,roughness:.35});g.add(H.cyl(r*1.18,1,st,{seg:6}));g.add(H.lathe([[r*.66,0],[r*.66,L],[r,L],[r,0]],st));g.add(H.cyl(r*.66,1.06,'#0a0b0c'));H.put(g,H.cyl(1,L-1.3,st),0,0,1.06);return g};
 /* flat easy-install antenna, standing on y = 0: h high, w wide */
 H.blade=(h,w,d1,d2)=>{const g=new T.Group,o=H.ccw([[-w*.36,0],[w*.36,0],[w*.38,h*.14],[w/2,h*.31],[w/2,h*.95],[w*.36,h],[-w*.36,h],[-w/2,h*.95],[-w/2,h*.31],[-w*.38,h*.14]]);H.put(g,H.plate(o,7.4,d1,.9),0,0,-3.7);for(const s of [0,1]){const f=H.group(g);f.rotation.y=s*Math.PI;H.put(f,H.box(w*.72,h*.6,.35,1,d2,.15),0,h*.63,3.6)}return g};
 /* 1/4 inch thread seen from the front */
 H.thread=(r=3.15)=>{const g=new T.Group;g.add(H.ring(r+2,r,.5,H.gold()));g.add(H.cyl(r,.05,'#000000'));for(let i=0;i<3;i++)H.put(g,H.ring(r+.05,r-.35,.06,'#8d763a'),0,0,.05+i*.12);return g};
 return H};
