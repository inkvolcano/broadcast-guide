/* Panasonic AW-UE150 in 3D. Built in millimetres from the maker's CAD drawing (AW-UE150_cad.pdf): 213 x 267 x 219 mm.
   Scale: 25 mm = 1 unit. X is to the right when you face the lens, Y is height above the base plate, Z points out of the front.
   Drawing pixels (660 dpi render) / 4.826 = mm. */
function UE150Model(k,model){
 const T=k.T,S=1/25,P=HDParts(k,S),{u,put,rb,cy,bx,rg,pl}=P,Y0=133,A=Math.PI,black=model=='k';
 const SH=k.mat(black?'#1b1d20':'#e2e5e5',{roughness:black?.5:.42,metalness:.04}),SH2=k.mat(black?'#17191b':'#d6dada',{roughness:.5,metalness:.04}),DK=k.mat('#0b0c0d',{roughness:.75,metalness:0}),SEAM=k.mat(black?'#050506':'#8d9394',{roughness:.8,metalness:0}),
  GLOSS=k.mat('#060708',{roughness:.12,metalness:.3}),PAN=k.mat('#121314',{roughness:.62,metalness:.05}),MET=k.mat('#c5c9ca',{metalness:.8,roughness:.35}),INKC=black?'#d9dddd':'#26292b';
 const root=k.group(null,0,-Y0*S,0),pan=k.group(root,0,0,0),tilt=k.group(pan,0,210.7*S,0);
 const lin=(x,t)=>{if(x<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(x<=t[i][0]){const[a,b]=t[i-1],[c,d]=t[i];return b+(d-b)*(x-a)/(c-a)}return t.at(-1)[1]};
 /* Surface through rings of [x,y,z] in mm. Edges sharper than about 28 degrees stay sharp. */
 const skin=(R,m,o={})=>{const f=[],n=R[0].length,last=o.open?n-1:n;for(let r=0;r<R.length-1;r++)for(let i=0;i<last;i++){const j=(i+1)%n;f.push([R[r][i],R[r][j],R[r+1][i]],[R[r][j],R[r+1][j],R[r+1][i]])}
  const cap=(r,s)=>{const c=[0,1,2].map(q=>r.reduce((a,p)=>a+p[q],0)/n);for(let i=0;i<n;i++)f.push(s?[c,r[(i+1)%n],r[i]]:[c,r[i],r[(i+1)%n]])};if(o.a)cap(R[0],1);if(o.b)cap(R.at(-1),0);
  const V=p=>new T.Vector3(...p),fs=f.map(t=>{const[a,b,c]=t.map(V),nn=b.clone().sub(a).cross(c.clone().sub(a)),l=nn.length();return{t,l,w:nn,n:l>1e-6?nn.clone().divideScalar(l):null}}).filter(q=>q.n),h={},key=p=>p.map(v=>Math.round(v*50)).join();
  for(const q of fs)for(const p of q.t)(h[key(p)]??=[]).push(q);const pos=[],nor=[],lim=Math.cos((o.c||28)*A/180);
  for(const q of fs)for(const p of q.t){const s=new T.Vector3;for(const w of h[key(p)])if(w.n.dot(q.n)>lim)s.add(w.w);s.normalize();pos.push(...p.map(u));nor.push(s.x,s.y,s.z)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const x=k.mesh(g,m);x.material=x.material.clone();x.material.side=T.DoubleSide;x.material.shadowSide=T.DoubleSide;return x};
 const circ=(r,y,n=96)=>Array.from({length:n},(_,i)=>{const a=i/n*2*A;return[r*Math.cos(a),y,r*Math.sin(a)]});
 const line=(pts,r=.3,m=SEAM)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p.map(u))),false,'centripetal'),40,u(r),6),m);
 const face=(p,s,x=0,y=0,z=0)=>k.face(p,s,u(x),u(y),u(z));
 const grp=(...o)=>{const g=new T.Group;o.forEach(x=>g.add(x));return g};

 /* ---------- pedestal ---------- */
 const R=y=>y<2?90+y/2:91-(y-2)/69.9*2.5,zr=y=>-(111.9+y/60.5*3.3),N=60;
 const wall=(y,yt)=>{const o=[],r=R(y),yb=yt??y;for(let i=0;i<=8;i++)o.push([r,yt?57.2:y,zr(y)*(1-i/8)]);for(let i=0;i<=N;i++){const a=i/N*A;o.push([r*Math.cos(a),yb,r*Math.sin(a)])}for(let i=0;i<=8;i++)o.push([-r,yt?57.2:y,zr(y)*i/8]);return o};
 const ped=new T.Group;ped.add(skin([wall(0),wall(2),wall(20),wall(40),wall(57.2,71.9).map((p,i)=>p)],SH,{open:1}));
 {/* sloped deck behind the turning part, with the lip over the connectors */
  const a=[],b=[],q=[];for(let i=0;i<=14;i++){const t=i/14,z=-115*t;a.push([R(57.2),57.2,Math.max(z,zr(57.2))]);b.push([88.9-12.4*t**1.6,58.8+1.9*t,z])}
  for(let i=1;i<40;i++){const x=76.5*(1-i/20),e=1-(x/76.5)**2,p=[x,60.7+6*e,-(115.5+10.5*e)];a.push(p);b.push(p);q.push(p)}
  for(let i=14;i>=0;i--){a.push([-a[i][0],a[i][1],a[i][2]]);b.push([-b[i][0],b[i][1],b[i][2]])}
  const c=b.map(p=>{const w=Math.atan2(p[2],p[0]);return[88.3*Math.cos(w),71.9,88.3*Math.sin(w)]}),d=c.map((p,i)=>[p[0]+(b[i][0]-p[0])*.28,71.9-(71.9-b[i][1])*.66,p[2]+(b[i][2]-p[2])*.28]);
  ped.add(skin([a,b,d,c],SH,{open:1,c:24}));
  ped.add(skin([q,q.map(([x,y,z])=>[x,58.6+3.2*(1-(x/76.5)**2),-114.6])],SH2,{open:1}))}
 root.add(ped);root.add(skin([circ(88.3,71.9),circ(83,71.8)],SH2));
 put(root,(()=>{const c=cy(84.4,6,DK,{seg:80});c.rotation.x=-A/2;return c})(),0,69,0);
 /* rear frame and connector panel, seen from behind: x runs to the right, tilted 3 degrees */
 const rear=face(root,'right',0,0,-111.9);rear.rotation.order='YXZ';rear.rotation.x=.0545;
 const top=(w,y,h,n=24)=>Array.from({length:n+1},(_,i)=>{const x=w-2*w*i/n;return[x,y+h*(1-(x/w)**2)]});
 {const out=[[-90,.2],[90,.2],[91,2],[88.9,57.2],...top(77,60.6,2.6),[-88.9,57.2],[-91,2]],hole=[[-88,1.4],[88,1.4],[86.6,20],[81.6,52],[80,56.4],...top(76,58.6,2.6),[-80,56.4],[-81.6,52],[-86.6,20]];
  put(rear,P.holed(P.shape(out),[hole.slice().reverse()],3,SH,.4),0,0,-1.6);put(rear,pl(hole,1,PAN),0,0,-1.2)}
 const rx=p=>(p-518)/4.826,ry=p=>(1402-p)/4.826,at=(o,x,y,z=-.2)=>put(rear,o,rx(x),ry(y),z),lab=(t,x,y,h=2.1,o={})=>at(P.text(t,h,{color:'#eef1f1',...o}),x,y,-.12);
 const part=(id,o,q)=>k.part(id,o,q);
 const phil=(r=2.8)=>{const g=new T.Group;g.add(cy(r,.8,MET,{top:r*.8}));for(const w of[0,A/2]){const b=bx(r*1.1,r*.28,.12,DK);b.rotation.z=w+.4;put(g,b,0,0,.78)}return g};
 for(const[x,y]of[[264,1124],[791,1124],[363,1263],[624,1263],[129,1372],[634,1372],[907,1372],[658,1163]])at(phil(3.1),x,y);
 for(const[x,y]of[[789,1180],[866,1180],[702,1294],[782,1303]])at(phil(2.5),x,y);
 {const g=P.rj45(true);for(const l of[-1,1])put(g,rb(4.6,2.6,.5,.3,k.mat(l<0?'#d9a21c':'#25a045',{roughness:.35})),l*5.6,4.6,1);part('lan',at(g,204,1192));lab('LAN',204,1134);lab('LINK',180,1147);lab('ACT',230,1147)}
 part('rs422',at(P.rj45(true),320,1196));lab('RS-422',320,1147);
 {const g=new T.Group;g.add(rb(11.2,5.6,.6,1,DK));g.add(P.fr(11.4,5.8,.9,.5,1.1,k.mat('#d9dcdc')));for(let i=0;i<4;i++){put(g,rb(1.7,3.8,.8,.2,k.mat('#e9ecec')),-3.9+i*2.6,0,.2);put(g,bx(1.1,1.2,.5,DK),-3.9+i*2.6,-.9,.75)}part('service',at(g,590,1121));lab('SERVICE',531,1121)}
 part('hdmi',at(P.hdmi(),658,1206));lab('HDMI',658,1134,2.5,{w:700});
 const B=(id,t,x,y,ty,tx=x)=>{part(id,at(P.bnc(8.6),x,y));lab(t,tx,ty)};
 B('sdi3','3G SDI OUT',755,1200,1157);B('gl','G/L IN',832,1200,1157);B('moni','MONI OUT',668,1313,1270,680);B('sdi12','12G SDI OUT',755,1335,1270,760);
 {const g=new T.Group;g.add(rb(16.6,11,.8,.6,MET));put(g,rb(14.4,9.2,.3,.4,DK),0,0,.7);for(const x of[-3.6,3.6])put(g,rb(5.6,2.6,.5,.3,k.mat('#25282a')),x,2.9,.9);put(g,rb(11,4.6,.3,.3,k.mat('#1d1f21',{roughness:.4})),0,-1.6,.9);part('optical',at(g,841,1313));lab('OPTICAL',841,1270)}
 {const g=new T.Group;g.add(rb(23.2,24.4,.9,1.2,MET,.2));const x=P.xlr('m4');x.children.splice(3,2);x.scale.set(.88,.88,.88);put(g,x,0,-.1,.7);put(g,phil(2.4),8,8.6,.8);put(g,phil(2.4),-8.2,-9.2,.8);part('dcin',at(g,204,1313));lab('12 V ⎓ IN',204,1245)}
 {const g=new T.Group;g.add(rb(5.9,5,.7,.3,k.mat('#dfe2e2')));for(const x of[-1.4,1.4]){put(g,bx(1.7,3.8,.2,DK),x,0,.7);put(g,bx(1.3,1.4,.6,k.mat('#f4f5f5')),x,-.9,.7)}part('irid',at(g,286,1317));lab('IR  ID',286,1296)}
 part('audio',at((()=>{const g=grp(rg(3,1.8,1.2,k.mat('#2a2c2e',{roughness:.4})),cy(1.8,.15,P.HOLE));put(g,rg(2.1,1.8,1.25,P.GOLD));return g})(),344,1325));lab('AUDIO IN',344,1302);
 {/* fan behind a spoked grille */
  const g=new T.Group,FAN=k.mat('#d7dbdb',{metalness:.35,roughness:.4});g.add(cy(19.2,.2,P.HOLE,{seg:64}));const bl=new T.Group;for(let i=0;i<7;i++){const b=bx(12,6,.3,k.mat('#26292b'));b.position.set(u(10.5)*Math.cos(i/7*2*A),u(10.5)*Math.sin(i/7*2*A),u(.4));b.rotation.set(.35,0,i/7*2*A);bl.add(b)}g.add(bl);
  put(g,rg(19.6,17.6,1,FAN),0,0,.4);put(g,rg(11.4,9.8,.9,FAN),0,0,.7);put(g,cy(7.9,.9,FAN),0,0,.7);
  for(let i=0;i<8;i++){const a=i/8*2*A+.12,b=bx(10.6,1.7,.9,FAN);b.position.set(u(13)*Math.cos(a),u(13)*Math.sin(a),u(1.15));b.rotation.z=a;g.add(b)}for(let i=0;i<4;i++){const a=i/4*2*A+.5,b=bx(3.2,1.7,.9,FAN);b.position.set(u(8.9)*Math.cos(a),u(8.9)*Math.sin(a),u(1.15));b.rotation.z=a;g.add(b)}
  part('vent',at(g,494,1264))}
 {const g=new T.Group;put(g,pl([[-13.4,-7],[14.2,-7],[14.2,2.6],[13,3.6],[4.6,3.6],[3.4,4.6],[-3.4,4.6],[-4.6,3.6],[-13.4,3]],.8,MET,.1));put(g,cy(4.4,1.2,MET),0,0,.7);put(g,phil(3.6),0,0,1.8);part('gnd',at(g,315,1367));lab('SIGNAL GND',424,1381,2.1,{align:'left'});
  const q=new T.Group;put(q,bx(4.8,.35,.1,k.mat('#eef1f1')));for(const x of[-2,0,2]){const b=bx(.35,2.4,.1,k.mat('#eef1f1'));b.rotation.z=-.4;put(q,b,x-.5,-1.2)}put(q,bx(.35,2.6,.1,k.mat('#eef1f1')),0,1.3);at(q,404,1378,-.15)}
 /* rear remote control sensor on the deck */
 {const g=face(root,'top',0,69.2,-93.5);g.rotation.x=-A/2+.02;part('irrear',P.put(g,rb(19.6,6.8,.7,3,k.mat('#33383a',{roughness:.2,metalness:.2}),.2)),{el:.2})}

 /* front window with the two front sensors and the status lamp */
 {const arc=(y0,y1,a0,a1,o,m,n=48)=>skin([y0,y1].map(y=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[(R(y)+o)*Math.cos(a),y,(R(y)+o)*Math.sin(a)]})),m,{open:1});
  const e=19.7*A/180;root.add(arc(32,44.2,e-.012,A-e+.012,.08,SEAM));root.add(arc(32.5,43.7,e+.35,A-e-.35,.25,GLOSS));
  part('irfront',grp(arc(32.5,43.7,e,e+.35,.25,GLOSS,16),arc(32.5,43.7,A-e-.35,A-e,.25,GLOSS,16)),{n:[0,0,1],at:[u(72),u(38),u(55)]});root.children.includes(k.parts.irfront[0].obj)||root.add(k.parts.irfront[0].obj);
  const f=face(root,'left',0,0,90.1);put(f,P.text('POWER',2.5),-8.2,39.8,.1);put(f,P.text('STANDBY',2.5),10,39.8,.1);const l=rb(10,1.6,.5,.8,k.mat('#1fae4b',{roughness:.3}));part('status',put(f,l,0,36,-.1))}
 /* underside, x and z as in the bottom drawing */
 const bot=face(root,'bottom',0,0,0),bz=px=>(611-px)/4.826,bxx=py=>-(py-585)/4.826,bt=(o,px,py,z=0)=>put(bot,o,bxx(py),bz(px),z);
 {const o=[];for(let i=0;i<=48;i++){const a=i/48*A;o.push([89*Math.cos(a),89*Math.sin(a)])}o.push([-89,-109],[89,-109]);put(bot,pl(o,1,SH2),0,0,-.9);
  part('feet',grp(...[[345,348],[345,822],[1045,271],[1045,898]].map(p=>{const f=cy(6.3,2,k.mat('#2b2e30',{roughness:.9,metalness:0}),{top:5.8});f.position.set(u(bxx(p[1])),u(bz(p[0])),0);return f})));bot.add(k.parts.feet[0].obj);
  for(const p of[[345,348],[345,822],[1045,271],[1045,898]])bt(rg(7.8,6.6,.2,SEAM),...p,.1);
  part('tripod',grp(...[[488,585],[734,585]].map(p=>{const g=grp(rg(4.4,3.1,.5,MET),cy(3.1,.12,P.HOLE));for(let i=0;i<2;i++)g.add(k.put(new T.Group,rg(3.1,2.8,.12,MET),0,0,u(.14+.16*i)));g.position.set(u(bxx(p[1])),u(bz(p[0])),u(.1));return g})));bot.add(k.parts.tripod[0].obj);
  for(const p of[[473,505],[724,472],[652,739]]){bt(rg(7.6,6.9,.3,SEAM),...p,.1);bt(phil(4.2),...p,.1)}for(const p of[[379,266],[929,189],[379,904],[929,981]]){bt(rg(8,7.4,.3,SEAM),...p,.1);bt(phil(3),...p,.1)}
  /* three curved slots that take the hooks of the bracket */
  const sl=(a0,a1,r0,r1)=>{const s=new T.Shape;s.absarc(0,0,u(r1),a0,a1);s.absarc(0,0,u(r0),a1,a0,true);return k.ext(s,u(.2),P.HOLE,0)},sg=grp(sl(-.2,.32,34.6,41.8),sl(2.19,2.68,34.6,41.8),sl(-2.12,-1.57,34.6,41.8));
  part('slots',put(bot,sg,0,0,.1));
  const lc=grp(rb(24,34,.3,12,SEAM,0),k.put(new T.Group,rb(15.4,24,.2,7.6,P.HOLE,0),0,0,u(.25)));for(const q of[[0,8],[-4,0],[4,0]])put(lc,phil(1.9),q[0],q[1],.4);bt(lc,847,777,0);
  /* tab with the hole that secures the pedestal */
  const tab=P.holed(P.shape([[-8.2,17],[8.2,17],[4.6,2.6],[4.2,0],[2.9,-3],[0,-4.3],[-2.9,-3],[-4.2,0],[-4.6,2.6]]),[P.rr(3.6,3.6,1.8).reverse()],1.2,MET,.1);part('tab',put(bot,tab,55.5,-123.8,-.6))}

 /* ---------- turning part: ring, cone and arm ---------- */
 const ring=skin([circ(84,73.9),circ(88.5,74),circ(87.9,92),circ(76.9,109),circ(60,109.05)],SH,{b:1});pan.add(ring);
 const xi=y=>y>=139.2?-59:y<=109?-28.8:-28.8-Math.sqrt(Math.max(0,30.2**2-(139.2-y)**2)),xe=y=>y>=140?-87.4:-35-52.4*Math.sqrt(1-((140-y)/48.2)**2),
  XM=y=>lin(y,[[92,-72],[114,-81.8],[128,-93],[141,-103.4],[155,-110],[169,-113],[250,-113],[262.4,-87.6]]),XO=y=>y>217&&y<250?-113-9*Math.sqrt(1-((y-217)/33)**2):y>=250?XM(y)-.02:lin(y,[[92,-88],[141,-116],[152,-119.6],[169,-122],[217,-122]]),
  dI=y=>lin(y,[[92,72],[109,72],[115,67.5],[120,65.6],[129,62.8],[138.6,61],[154,59.3],[262.4,52]]),dE=y=>lin(y,[[92,60],[109,63.5],[120,62.5],[138,60.6],[154,59],[262.4,51]]),dM=y=>lin(y,[[92,48],[114,50],[141,48.5],[169,46],[250,39.6],[262.4,50.9]]);
 const sec=y=>{const h=[[xi(y),dI(y)],[xe(y),dE(y)],[XM(y),dM(y)]];for(const s of[.8,.6,.4,.2])h.push([XO(y)-(XO(y)-XM(y))*s*s,dM(y)*s]);const o=[...h,[XO(y),0],...h.slice().reverse().map(([x,z])=>[x,-z])];return o.map(([x,z])=>[x,y,z])};
 pan.add(part('tilthead',skin([92,96,100,104,108,109,111,114,118,122,127,132,136,139.2,142,148,155,162,169,193,217,226,234,241,246,249.9,250.1,256,262.4].map(sec),SH,{b:1,c:30}),{n:[-1,0,0],zoom:16}));
 for(const s of[1,-1]){const e=[];for(let i=0;i<=14;i++){const y=149-i*2.95+(i>9?(i-9)*.2:0),yy=Math.max(107.4,y);e.push([xi(Math.min(149,yy+2.4))-2.6,yy,s*(dI(yy)+.05)])}pan.add(line(e,.28))}
 pan.add(line([[-59.02,141,-60.4],[-59.02,141,60.4]],.25));
 for(const z of[-48.5,48.5]){const f=face(pan,'rear',-59,139.4,z);put(f,rg(5.3,4.8,.25,SEAM),0,0,0);put(f,cy(4.8,.5,SH2))}
 pan.add(line([[-27.4,92,83.7],[-27.4,83,84],[-27.4,74.2,84.2]],.25));

 /* ---------- camera head, turns about the tilt axis ---------- */
 const O=(r,d,z)=>{const o=[];for(let i=0;i<=40;i++){const a=i/40*A;o.push([r*Math.cos(a),r*Math.sin(a),z])}for(let i=0;i<=40;i++){const a=A+i/40*A;o.push([r*Math.cos(a),r*Math.sin(a)-d,z])}return o};
 const head=new T.Group;head.add(skin([O(50,0,75.2),O(52.4,0,75.2),O(52.5,0,68),O(52.5,3.8,58),O(52.5,7.6,48.3),O(52.5,7.6,0),O(52.5,7.6,-77),O(52,7.6,-78),O(40.5,7.6,-85.4),O(30,5.6,-87.9),O(15,2.8,-89.6),O(.5,.1,-90)],SH,{b:1,c:22}));
 {const c=cy(52.5,48,SH,{seg:96});c.rotation.y=-A/2;put(head,c,-9.6,0,0);const h=cy(24,3,DK);h.rotation.y=-A/2;put(head,h,-56.6,0,0);head.add(line([[52.55,-7.6,48],[52.55,-7.6,0],[52.55,-7.6,-77]],.15))}
 tilt.add(part('head',head,{n:[1,0,0],zoom:14}));
 const lathe=(pts,m,n=96)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(u(r),u(z))),n);g.rotateX(A/2);const nn=skin(pts.map(([r,z])=>Array.from({length:n},(_,i)=>{const a=i/n*2*A;return[r*Math.cos(a),r*Math.sin(a),z]})),m,{c:20});g.dispose();return nn};
 tilt.add(lathe([[49,74.6],[49.6,76]],DK));tilt.add(lathe([[49.6,75.9],[51.2,76.2],[51.2,86],[49.6,87]],SH));
 {const BK=k.mat('#0e0f10',{roughness:.45,metalness:.1}),g=new T.Group;g.add(lathe([[49.7,86.6],[49.3,86.9],[42.7,86.9],[42.2,86.2],[42.2,83.6],[39,83.6],[39,79.5],[33,78.6],[33,73],[27.2,69.5],[27.2,63],[24,62],[24,59],[21.4,58.2],[21.4,54]],BK));
  for(let i=0;i<5;i++){const a=A/2+i/5*2*A,s=new T.Shape;s.absarc(0,0,u(39.1),a-1.02,a-.12);s.absarc(0,0,u(36.4),a-.12,a-1.02,true);put(g,k.ext(s,u(1.6),BK,.004),0,0,81.6)}
  for(const x of[-30.5,30.5])put(g,cy(1.4,.4,k.mat('#5a6064')),x,-.8,78);put(g,rg(2,1.4,.25,k.mat('#6a7073')),0,-46,86.9);
  const gl=new T.Mesh(new T.SphereGeometry(u(38),48,24,0,2*A,0,.6),new T.MeshPhysicalMaterial({color:'#123126',roughness:.04,metalness:.55,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}));gl.rotation.x=A/2;put(g,gl,0,0,25);const g2=new T.Mesh(new T.SphereGeometry(u(18),40,20,0,2*A,0,.62),new T.MeshPhysicalMaterial({color:'#8a6a14',roughness:.05,metalness:.7,transparent:true,opacity:.5}));g2.rotation.x=A/2;put(g,g2,-1.5,1,45.4);
  const arcT=(t,r,mid,h)=>{const c=document.createElement('canvas').getContext('2d');c.font='600 44px Arial';const w=[...t].map(q=>c.measureText(q).width/44*h*1.12+h*.08),sum=w.reduce((a,b)=>a+b);let q=mid+sum/r/2;[...t].forEach((ch,i)=>{q-=w[i]/r/2;if(ch!=' '){const m=P.text(ch,h,{color:'#e8ebeb'});m.rotation.z=q-A/2;put(g,m,r*Math.cos(q),r*Math.sin(q),87)}q-=w[i]/r/2})};
  arcT('UHD/FHD',45.6,A/2,2.7);arcT('20× OPTICAL ZOOM',45.6,-.46,2.7);arcT('f=8.8-176mm 1:2.8-4.5',45.6,A+.5,2.7);
  tilt.add(part('lens',g,{zoom:9}))}
 {const g=skin([[[-8,50.6,75.6],[8,50.6,75.6],[8,50.6,87.1],[-8,50.6,87.1]],[[-8,52.6,75.6],[8,52.6,75.6],[8,52.6,87.1],[-8,52.6,87.1]],[[-7,54,77],[7,54,77],[7,54,85.4],[-7,54,85.4]]],k.mat('#eef2f5',{roughness:.25}),{b:1});tilt.add(part('tally',g,{n:[0,.5,.86],zoom:8}))}

 /* ---------- supplied mount bracket and wire ---------- */
 {const g=k.group(root,0,0,0),f=k.face(g,'bottom',0,0,0),m=k.mat('#b9bfc1',{metalness:.75,roughness:.4}),b=(x,y)=>[(x-514)/4.826,(505-y)/4.826],o=[];for(let i=0;i<=40;i++){const a=i/40*(A+.32);o.push([88*Math.cos(a),88*Math.sin(a)])}
  o.push(b(247,1012),b(268,1025),b(450,1025),b(468,1040),b(468,1100),b(483,1118),b(490,1145),b(514,1157),b(540,1145),b(560,1120),b(560,1040),b(578,1025),b(745,1025),b(757,1040),b(757,1100),b(782,1125),b(806,1100),b(806,1040),b(818,1025),b(915,1025),b(939,1000));
  const holes=[[403,303],[625,303],[403,706],[625,706]].map(p=>{const c=b(...p);return P.rr(4.5,4.5,2.25,...c).reverse()});holes.push(P.rr(3.6,3.6,1.8,...b(782,1101)).reverse());
  const pc=P.holed(P.shape(o),holes,1.4,m,.2);const w=new T.Group;put(f,w,0,0,3.1);w.add(pc);
  /* raised centre, ribs, three pockets and the plate with two clips, traced from the drawing (px x 1.5 of the preview). Whether the centre is raised or sunk, and how far, is not on the drawing. */
  const c=(x,y)=>b(x*1.5,y*1.5),arc=(x0,y0,x1,y1,sag,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,h=4*sag*t*(1-t),dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy);return c(x0+dx*t+dy/l*h,y0+dy*t-dx/l*h)}),
   out=[...arc(202,212,285,248,0,1),...arc(290,247,396,247,-40).map(q=>q),...arc(400,248,484,212,0,1),...arc(484,212,530,328,18),...arc(468,352,398,428,-20),...arc(396,430,396,515,0,1),...arc(396,515,290,515,-18).reverse().reverse(),...arc(290,515,288,430,0,1),...arc(286,428,216,360,-20),...arc(155,328,202,212,18)];
  put(w,pl(out.reverse(),1.2,m,.3),0,0,1.2);
  const rib=(...q)=>w.add(line(q.map(([x,y])=>[...c(x,y),2.6]),1.1,m));rib([202,212],[245,231],[285,248]);rib([396,248],[440,231],[484,212]);rib([155,328],[190,345],[216,360]);rib([530,328],[495,345],[468,360]);rib([290,428],[290,470],[290,515]);rib([396,428],[396,470],[396,515]);
  for(const[x,y,W,H,r]of[[219,289,11.5,21,-.4],[463,284,11.5,21,.4],[343,468,14.5,10.5,0]]){const h=rb(W,H,.3,1,DK,0);h.rotation.z=r;put(w,h,...c(x,y),2.35)}
  put(w,rb(20.2,24,1.2,1.4,m,.2),...c(343,336),2.2);for(const[x,y]of[[323,310],[361,310],[323,362],[361,362]])put(w,cy(1.9,.5,MET),...c(x,y),3.4);
  put(w,rb(9,16,.9,2.4,m,.2),...c(295,345),2.2);put(w,rb(9,16,.9,2.4,m,.2),...c(392,328),2.2);
  k.extra('bracket',g);part('bracket',w,{at:[0,u(-60),0]});
  const wr=grp(line([[10,-1,-100],[14,-5.2,-122],[24,-6.5,-132],[30,-5.6,-128],[20,-4.6,-126],[4,-4,-131],[0,-3.4,-129.5]],.7,MET));g.add(part('wire',wr,{n:[0,0,-1],at:[u(18),u(-4),u(-129)]}));for(const p of[[24,-6.5,-132],[10,-4.4,-128.5]]){const c=cy(1.4,5,MET);c.rotation.y=A/2;put(wr,c,...p)}}

 /* ---------- optional wireless remote AW-RM50G: remote.js ---------- */
 UE150Remote(k,root,S,[u(176),u(98.6),u(30)],false);

 /* The simulator moves the head and lights the lamps. */
 const lampM=k.parts.status[0].obj.material,tal=k.parts.tally[0].obj.material,col=(m,c)=>m.color.set(c).convertSRGBToLinear();
 k.screens.push(s=>{if(s.pan!=null){pan.rotation.y=-s.pan*A/180;tilt.rotation.x=-s.tilt*A/180}col(lampM,s.lamp?{orange:'#ff8a1c',green:'#23d45c',off:'#20262a'}[s.lamp]:'#23d45c');col(tal,{red:'#ff2222',green:'#22dd55',yellow:'#ffd21c',amber:'#ff9a1c'}[s.tally]||'#eef2f5')});
}
