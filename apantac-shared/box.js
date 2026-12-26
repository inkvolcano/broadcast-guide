/* Hardware of the Apantac boxes that cobalt-shared/parts.js lacks. P = AJAParts(k,s), sizes in mm. */
function ApantacParts(k,P){
 const T=k.T,{u,put,rb,cy,bx,rg,NI,NI2,HOLE,GOLD}=P,G=()=>new T.Group,A={G};
 const CR=k.mat('#85888b',{metalness:.95,roughness:.24});A.CR=CR;
 const wire=(pts,r,m=CR,closed=false)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p.map(u))),closed,'centripetal'),closed?72:36,u(r),10,closed),m);A.wire=wire;
 const loop=(R,r)=>k.mesh(new T.TorusGeometry(u(R),u(r),10,64),CR);
 A.cross=(r=3,h=1.4)=>{const g=G(),m=k.mat('#b7aea6',{metalness:.85,roughness:.35});g.add(cy(r,h,m,{top:r*.8}));for(const a of[0,Math.PI/2]){const b=bx(r*1.05,r*.3,.1,HOLE);b.rotation.z=a+.25;put(g,b,0,0,h)}return g};
 /* round fan opening, flat at the sides: cut = half height, cutx = half width. Wire guard: two rings and two bent wires */
 A.fan=(R,o={})=>{const g=G(),c=o.cut||R,cx=o.cutx||R,pts=[];for(let i=0;i<72;i++){const a=i/36*Math.PI;pts.push([Math.max(-cx,Math.min(cx,R*Math.cos(a))),Math.max(-c,Math.min(c,R*Math.sin(a)))])}
  put(g,P.pl(pts,.15,P.paint('#0a0a0b',.85)),0,0,0);const hub=cy(R*.36,.4,P.paint('#141516',.7));put(g,hub,0,0,.12);
  for(let i=0;i<7;i++){const b=P.pl([[R*.34,-R*.07],[R*.86,-R*.3],[R*.9,R*.12],[R*.36,R*.13]],.2,P.paint('#1b1c1e',.75));b.rotation.z=i*2*Math.PI/7;put(g,b,0,0,.14)}
  const r=R*.022+.25,z=o.z||2.2;put(g,loop(R*.76,r),0,0,z);put(g,loop(R*.41,r),0,0,z);const e=R*.7,m=R*.17;for(const q of[1,-1])g.add(wire([[-e,q*e*1.02,z-1.2],[-e*.82,q*e*.83,z+r],[-e*.36,q*(m+R*.16),z+r*1.6],[0,q*m,z+r*1.6],[e*.36,q*(m+R*.16),z+r*1.6],[e*.82,q*e*.83,z+r],[e,q*e*1.02,z-1.2]],r));return g};
 /* DVI-I socket, 37 mm wide with its two posts: 24 contacts and the cross at the right */
 A.dvi=()=>{const g=G(),W='#e9e4d6',sh=[[-12.4,4.3],[-12.4,-2.2],[-10.4,-4.3],[10.4,-4.3],[12.4,-2.2],[12.4,4.3]];g.add(rb(39,9.6,.7,1.6,NI2,.1));g.add(P.holed(sh.map(p=>[p[0]*1.03,p[1]*1.06]),[sh.map(p=>[p[0]*.955,p[1]*.88])],4.6,NI,.15));g.add(P.pl(sh.map(p=>[p[0]*.955,p[1]*.88]),4,k.mat(W,{roughness:.6,metalness:0})));
  const pin=new T.InstancedMesh(new T.PlaneGeometry(u(1.05),u(1.05)),P.ink('#17140f'),28),q=new T.Matrix4;let n=0;const pt=(x,y)=>{q.makeTranslation(u(x),u(y),u(4.05));pin.setMatrixAt(n++,q)};for(let r=0;r<3;r++)for(let c=0;c<8;c++)pt(-10.3+c*1.93,(1-r)*2.05);for(const x of[6.3,9.3])for(const y of[1.6,-1.2])pt(x,y);pin.castShadow=false;pin.userData.ink=1;g.add(pin);put(g,bx(4.9,.45,.06,P.ink('#17140f')),7.8,.2,4.02);put(g,bx(.45,5.4,.06,P.ink('#17140f')),7.8,.2,4.02);
  for(const x of[-16.6,16.6]){put(g,cy(2.7,3.6,NI,{seg:6}),x,0,.6);put(g,rg(2,1.2,.8,NI),x,0,4.2);put(g,cy(1.2,.1,HOLE),x,0,4.2)}return g};
 /* mains inlet with a wire clip on two round posts. d = distance of the posts from the middle, up = height of the wire */
 A.iec=(w=31,h=24,o={})=>{const g=G(),B=P.dk('#0d0e0f',.55),c=(a,b,t)=>[[-a,b],[-a,-b],[a,-b],[a,b-t*0],[a-t,b],[-a+t,b]],out=q=>[[-q[0],-q[1]],[q[0],-q[1]],[q[0],q[1]-5],[q[0]-5,q[1]],[-q[0]+5,q[1]],[-q[0],q[1]-5]];
  g.add(P.holed(P.rr(w,h,3.2),[out([w/2-3.4,h/2-3.4])],3.2,B,.35));put(g,P.pl(out([w/2-3.4,h/2-3.4]),.15,HOLE),0,0,.05);for(const[a,b]of[[-6.4,-2.4],[6.4,-2.4],[0,2.6]])put(g,bx(1.9,4.4,2.4,NI2),a,b,1.3);
  if(o.d){for(const q of[-1,1]){put(g,cy(o.r||3.6,7,NI,{seg:40}),q*o.d,-1.5,0);g.add(wire([[q*o.d,-1.5,3.5],[q*(o.d-3),-1.5,5],[q*(o.d-4.6),0,6],[q*(o.d-4.8),4,6],[q*(o.d-4.8),o.up,6]],.85))}const e=o.d-4.8;g.add(wire([[-e,o.up,6],[-e+1,o.up+1.5,6],[-e+4,o.up+1.9,6],[e-4,o.up+1.9,6],[e-1,o.up+1.5,6],[e,o.up,6]],.85))}return g};
 /* bent metal handle standing on z=0, l = length along y */
 A.handle=(l,h=17,r=2.6)=>{const g=G(),a=l/2;g.add(wire([[0,-a,0],[0,-a,h*.55],[0,-a+h*.22,h*.86],[0,-a+h*.55,h],[0,0,h],[0,a-h*.55,h],[0,a-h*.22,h*.86],[0,a,h*.55],[0,a,0]],r));return g};
 /* round light behind a ribbed lens */
 A.lens=(r,c='#54705c')=>{const g=G();g.add(cy(r,1,P.ink(c),{seg:32,top:r*.9}));for(const q of[.72,.44,.18])put(g,P.flat(rg(r*q+.12,r*q-.05,.04,P.ink('#9fb4a4'))),0,0,1);put(g,rg(r+.4,r,.35,P.PLB),0,0,0);return g};
 A.dc=(r=4)=>{const g=G();g.add(cy(r*1.3,1.2,NI,{seg:6}));put(g,rg(r,r*.62,3.4,NI),0,0,1.2);put(g,cy(r*.62,.1,HOLE),0,0,1.25);put(g,cy(r*.2,3,NI,{seg:16}),0,0,1.2);return g};
 return A}
