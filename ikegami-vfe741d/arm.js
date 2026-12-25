/* Studio bracket XVF741D-021 of the VFE741D in millimetres, from the exterior drawing on PDF page 53 (printed E-47) and the open view on page 12 (E-6).
   Same axes as vf7-body.js: X depth from the tip of the knobs to the rear, Y height, u across. */
window.VF7_ARM=(k,H)=>{
 const {T}=k,{q,OX,OY,add,v3,rod,L,R,Rr,Tp,at,cy,bx,rb,ring,screw,S,put,P,box,pl,flute,RB,poly}=H,A=k.mat('#131516',{roughness:.6,metalness:.25}),A2=k.mat('#1b1e20',{roughness:.5,metalness:.3}),HL='#0a0b0c';
 // outline [x,u,radius] seen from above, from y0 to y1; slope = rise per mm of depth from x0
 const plan=(pts,y0,y1,m,r=0,slope=0,x0=0)=>{let p=pts.map(([x,u,c])=>[(x-OX)*q,-u*q,(c??r)*q]);if(p.reduce((a,b,i)=>{const n=p[(i+1)%p.length];return a+b[0]*n[1]-n[0]*b[1]},0)<0)p=p.reverse();
  const s=new T.Shape,n=p.length;p.forEach((b,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),d=Math.min(b[2],la*.48,lc*.48),i0=[b[0]+(a[0]-b[0])/la*d,b[1]+(a[1]-b[1])/la*d],i1=[b[0]+(c[0]-b[0])/lc*d,b[1]+(c[1]-b[1])/lc*d];i?s.lineTo(...i0):s.moveTo(...i0);if(d>1e-4)s.quadraticCurveTo(b[0],b[1],...i1)});s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:(y1-y0)*q-.02,bevelEnabled:true,bevelThickness:.01,bevelSize:.01,bevelOffset:-.01,bevelSegments:1,curveSegments:8});g.translate(0,0,.01);g.rotateX(-Math.PI/2);g.translate(0,(y0-OY)*q,0);
  if(slope){const a=g.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)+(a.getX(i)-(x0-OX)*q)*slope);g.computeVertexNormals()}return add(k.mesh(g,m))};
 const group=f=>{const n=k.scene.children.length;f();const g=new T.Group;k.scene.children.slice(n).forEach(o=>g.add(o));add(g);return g},arc=(x,y,r,a,b,n=14)=>[...Array(n+1)].map((_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+Math.cos(t)*r,y+Math.sin(t)*r,0]});
 const side=s=>({f:(u)=>s>0?L(u):R(u),X:(x,y,a,b,r,m,r2)=>add(rod(v3(x,y,s*a),v3(x,y,s*b),r,m,r2,48)),pl:(p,a,b,m,r=0,e=.4)=>s>0?pl(p,a,b,m,r,e):pl(p,-b,-a,m,r,e),pn:(p,a,b,m,r,sl,x0)=>plan(p.map(([x,u,c])=>[x,s*u,c]),a,b,m,r,sl,x0)});
 // brake knob: black knurled rim, flat face with a dome edge, round cover with a key
 const knob=(a)=>{const g=new T.Group;g.add(flute(25.4,9.4,'#101213',72));at(g,cy(25,2,A2,{top:24.4*q}),[0,0],9.2);at(g,cy(24.4,3.4,A2,{top:21*q}),[0,0],11.2);at(g,ring(11.6,10.9,.25,'#3a3f42'),[0,0],14.5);const n=bx(6.4,3,.3,'#3a3f42');n.rotation.z=a;k.put(g,n,-Math.sin(a)*12.4*q,Math.cos(a)*12.4*q,14.5*q);return g};

 // ---- handles and the plates on both sides of the viewfinder
 P('handle',group(()=>{for(const s of [-1,1]){const M=side(s);
  const st=[[-41.3,141.3],[-46.8,139],[-49.1,133.5],[-46.8,128],[-41.3,125.7],[-20,120.6],[5,118.9],[47,118.9],[53,118.9],[53,123.4],[12,123.4],[-3,125],[-20,131],[-36,139.4]];
  M.pn(st,127,139.6,A,2);M.pn(st,5.6,18.2,A,2);add(rod(v3(-40.3,18.2,s*133.5),v3(-40.3,127,s*133.5),5.7,A2));
  for(const [y,f] of [[139.6,'top'],[5.6,'bottom']]){const g=k.face(k.scene,f,(-41.3-OX)*q,(y-OY)*q,s*133.5*q);g.add(ring(4,2.2,.3,A2));g.add(cy(2.3,.2,S))}}}),{zoom:14,at:[(-41-OX)*q,(75-OY)*q,133.5*q]});
 P('arm',group(()=>{for(const s of [-1,1]){const M=side(s);
  // side plate: diagonal struts above and below, round lobe around the pivot
  M.pl([[42,139.6,3],[45,139.6,3],[64,116.4,4],...arc(73.5,97,13.4,140,40,8),[88,88,6],[95,82,4],[95,72,4],[88,64,6],...arc(73.5,60,13.6,-30,-140,8),[62.9,21.3,4],[49.6,5.6,3],[42,5.6,3],[42,17,2],[50.4,24,3],[50.4,120,3],[42,127.6,2]],113,119.4,A,0,.5);
  for(const [x,y] of [[65.8,104.2],[65.8,40.4]])M.X(x,y,106.4,113,4.4,A2);
  for(const y of [111,33]){at(M.f(119.4),rb(10,20,.6,2,A2),[54.6,y],0);for(const d of [-4.8,4.8]){at(M.f(120),ring(3.2,2,.7,A2),[54.6,y+d],0);at(M.f(120),cy(2,.4,S),[54.6,y+d],0)}}
  for(const y of [104.2,40.4]){const g=new T.Group;g.add(ring(4,2.4,1.4,A2));g.add(cy(2.5,1,S));P('setscr2',at(M.f(119.4),g,[65.8,y],0),{zoom:6})}
  M.X(72.3,78,118.8,136.4,22,A);M.X(72.3,78,136.4,140,11.8,A2);M.X(72.3,78,140,144,10,RB);
  // two bars with ribs between them; they bend inwards on the way to the rear
  const o=[[60,131],[104,131,4],[109,134.7,4],[138.5,134.7,8],[168,107.3,8]],i=[[164,98.3,8],[135,124.3,8],[60,124.3]],bar=(y0,y1,d,x1,m)=>M.pn([...o.map(p=>[p[0],p[1]-d,p[2]]),[x1,107.3-d],[x1,98.3+d],...i.map(p=>[p[0],p[1]+d,p[2]])],y0,y1,m,0,-.04,87);
  bar(92.5,101.3,0,203,A2);bar(52.6,61.8,0,203,A2);bar(61,93,3.4,190,A);bar(68,83.6,1.6,190,A2);
  for(const x of [106.8,112.3,133.9,145,167.4,174.8]){const u=x<136?124.3+5.2:x<166?129.5-(x-136)*.92:102.8,y=77-(x-87)*.04;put(bx(1.8,30,x<136||x>166?8.4:11,A2),x,y,s*u)}
  M.X(203,92,95,107.4,9.8,A2);{const g=new T.Group;g.add(cy(7,1.2,S));at(g,bx(1.6,12.6,.2,'#2a2e30'),[0,0],1.15).rotation.z=-.2;at(M.f(107.4),g,[203,92],0)}
  M.X(203,52,95,111.4,14.6,A);M.X(203,52,111.4,120.6,22.2,A2);M.X(203,52,120.6,122.8,16,RB);
 }}),{zoom:14,at:[(130-OX)*q,(76-OY)*q,134.7*q]});
 for(const s of [-1,1])for(const [x,y,u,a] of [[72.3,78,143.8,0],[203,52,122.6,-1.45]])P('brake2',at((s>0?L:R)(u),knob(a*s),[x,y],0),{turn:1,zoom:9});

 // ---- pan-tilt main unit
 const body=group(()=>{plan([[230.6,-94.4,4],[230.6,94.4,4],[180.8,94.4,5],[157.8,41,3],[157.8,-42,3],[180.8,-94.4,5]],33,69.2,A);
  for(const s of [-1,1]){const top=[[181,69.2],[186,82],[192.6,97.6],...arc(203,92.2,12.2,152,28,8).map(p=>p.slice(0,2)),[218,88],[226,69.2]],n=top.length,a=top.map(p=>[p[0],p[1],94.2]),b=top.map(p=>[p[0],p[1],80.4]),c=top.map((p,i)=>[182+44*i/(n-1),69,52.5]),g=new T.BufferGeometry,v=[],pt=p=>v.push((p[0]-OX)*q,(p[1]-OY)*q,s*p[2]*q);
   for(const [e,f] of [[a,b],[b,c]])for(let i=0;i<n-1;i++){[e[i],f[i],f[i+1],e[i],f[i+1],e[i+1]].forEach(pt)}for(let i=1;i<n-1;i++)[a[0],a[i],a[i+1]].forEach(pt);
   g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=add(k.mesh(g,A));o.material=A.clone();o.material.side=T.DoubleSide}
  const f=Rr(230.6);poly(f,[[-88,34.4],[-88,51.4],[88,51.4],[88,34.4]],.5,A2,2,.2);for(const u of [-70,-25.3,25.3,70])at(f,screw(2.4,'#3a3f42'),[u,42.5],.5);
  const t=Tp(69.2);for(const [x,u] of [[220,-16.3],[220,14.6],[167,-16.3],[167,14.6]]){at(t,ring(5.4,4.4,.3,A2),[x,u],0);at(t,cy(4.4,.12,HL),[x,u],0)}
  // arrows beside the knobs
  for(const [x,u,w,h,r] of [[220,32,14.6,9.2,0],[173,-44,9.2,14.6,1]]){at(t,rb(h,w,.3,.5,'#9ba1a2'),[x,u],0);at(t,bx(r?1:5,r?5:1,.1,'#16181a'),[x,u],.3)}
  // label below
  const d=k.face(k.scene,'bottom',0,(33-OY)*q,0),b=(o,x,u,z=0)=>k.put(d,o,(x-OX)*q,u*q,z*q);b(rb(39,13,.2,.4,'#9ba1a2'),203,-75.4);for(const [x,u] of [[183,-88],[222,-88],[222,88.3]])b(screw(2.8,'#5a6063'),x,u)});
 P('pantilt',body,{zoom:14,n:[.3,.9,.3],at:[(200-OX)*q,(69.2-OY)*q,-32*q]});
 // ---- turntable and the shoe that goes on the camera
 P('shoe',group(()=>{const cyl=(y0,y1,r,m,r2)=>add(rod(v3(181.6,y0,0),v3(181.6,y1,0),r,m,r2,72));cyl(26.8,31.4,51.8,A2);cyl(11.1,26.8,51.4,A);cyl(31.4,35,44,A);
  const pt=[[149,-59,4],[149,98.8,12],[205,98.8,2],[216.5,90,3],[216.5,-59,6]];plan(pt,11.5,27,A2);plan([[149,-59,4],[149,-38,.3],[216.5,-38,.3],[216.5,-59,6]],0,11.6,A2);plan([[149,38,.3],[149,98.8,12],[205,98.8,2],[216.5,90,3],[216.5,38,.3]],0,11.6,A2);
  const d=(y)=>k.face(k.scene,'bottom',0,(y-OY)*q,0),b=(f,o,x,u,z=0)=>k.put(f,o,(x-OX)*q,u*q,z*q),d0=d(0),d1=d(11.1);
  for(const [x,u] of [[157,-52.4],[208,-52.4],[157,53],[157,73.3],[208,53],[210.4,89]])b(d0,screw(3.4,'#3a3f42'),x,u);
  b(d1,ring(4.4,3.6,.3,S),182.5,0);b(d1,cy(3.6,.2,HL),182.5,0);for(const x of [158.2,206.8])for(const u of [-24.3,24.3]){b(d1,ring(3.2,2,.3,A2),x,u);b(d1,cy(2,.2,S),x,u)}for(const x of [146,158.2,206.8,218.4])b(d1,cy(1.5,.2,HL),x,0);
  for(const x of [157.7,207.6])for(const s of [-1,1])box(x-6,x+6,3.4,9.6,s*36.6-1.4,s*36.6+1.4,A2);
  add(rod(v3(182.5,18,98.6),v3(182.5,18,104),1.6,S));box(178.4,186.6,15.4,20.6,101.6,106.4,RB,1)}),{zoom:12,n:[.2,-.9,.3],at:[(182-OX)*q,(-OY)*q,64*q]});
 // ---- the two knobs on top: round foot and a flat grip
 const grip=()=>{const g=new T.Group;g.add(cy(9.8,2.4,RB));at(g,rb(31,10.6,13.4,3.4,A2),[0,0],2.2);at(g,rb(27,6.6,.3,2.4,RB),[0,0],15.6);return g},t=Tp(69.2);
 P('slidelock',at(t,grip(),[182.2,-.7],0),{turn:1,zoom:8});
 {const g=grip();g.rotation.z=Math.PI/2;const o=new T.Group;o.add(g);P('balance',at(t,o,[180.3,50],0),{turn:1,zoom:8})}
};
