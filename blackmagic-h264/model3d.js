/* H.264 Pro Recorder. Size 123.18 (with the BNC connectors) x 107.8 x 23.1 mm from Blackmagic's specification sheet. Positions from the drawing on p. 5 of the manual (107.8 mm = 907 px), heights from the photo on the sheet. */
const H264_BUILD=k=>{
 const T=THREE,M=.075,u=2.7434,s=M/u,b=BM(k,s),io=b.io(u),W=101.6,D=107.8,H=23.1,f=.11885,root=k.group(null,0,0,0),mt=(c,o={})=>k.mat(c,{roughness:.8,metalness:0,envMapIntensity:.35,...o}),C=mt('#1f2123'),bk=mt('#050606',{envMapIntensity:.08}),steel=k.mat('#a4a7a7',{metalness:.75,roughness:.3,envMapIntensity:.7});
 const bx=(w,h,d,c)=>k.box(w*M,h*M,d*M,c),put=(g,o,x,y,z=0)=>{k.put(g,o,x*M,y*M,z*M);return o},flat=c=>new T.MeshBasicMaterial({color:c}),wt='#eef1f1',sh=p=>k.shape(p.map(q=>q.map(v=>v*M)));
 const A=k.group(root,0,0,0);put(A,bx(W-1.4,H-1,D-1.8,C),0,-.2,0);put(A,bx(W,.9,D,C),0,H/2-.45,0);for(const z of [-1,1])put(A,bx(W,H-.3,.9,C),0,.15,z*(D/2-.45));put(A,bx(W-1.5,.5,D-2.2,bk),0,-H/2+.25,0);
 k.part('case',A,{zoom:10});
 const R=k.group(k.face(root,'rear',0,0,0),0,0,(W/2-.68)*M),L=k.group(k.face(root,'front',0,0,0),0,0,(W/2-.68)*M),at=(g,o,x,y,i,z=0,p={})=>{put(g,o,x,H/2-y,z);k.part(i,o,{zoom:3.6,...p});return o};
 const bnc=()=>{const g=new T.Group;put(g,bx(13.4,14.2,.3,bk),0,.4,.1);put(g,b.bncs([[0,0]],.95),0,0,.2);return g};
 /* digital side */
 at(R,io.hdmi(),41.5,10,'hdmi');
 {const g=new T.Group;put(g,bx(32,12.8,.3,bk),0,.6,.1);const d=b.db9(18.4*u);put(g,d,0,0,.3);for(const x of [-13.5,13.5]){const c=k.mesh(new T.CylinderGeometry(2.5*M,2.5*M,4*M,6),steel);c.rotation.x=Math.PI/2;put(g,c,x,0,2);put(g,k.mesh(new T.CircleGeometry(1.3*M,20),bk),x,0,4.05)}at(R,g,12.5,7.2,'rem')}
 at(R,bnc(),-14.9,7.3,'sdi');at(R,io.usbm(),-28.7,12,'usb');
 {const g=new T.Group;g.add(k.mesh(new T.CircleGeometry(.8*M,20),bk));at(R,g,-36.4,13.3,'hole',.05,{zoom:2.6})}
 {const g=new T.Group;g.add(k.mesh(b.lathe([[4.5*u,0],[4.5*u,.25*u],[4*u,.25*u],[3.1*u,-.1*u]],36),mt('#17191a')));put(g,k.mesh(new T.CircleGeometry(4*M,30),flat('#050606')),0,0,.12);const c=k.mesh(new T.CylinderGeometry(1*M,1*M,1.200*M,18),steel);c.rotation.x=Math.PI/2;put(g,c,0,0,.5);put(g,bx(.9,1.6,.5,steel),-2.3,0,.3);at(R,g,-43.8,9.4,'dc')}
 {const g=new T.Group;put(g,bx(3.4,2.2,.3,bk),0,0,.1);put(R,g,-43.8,H/2-1.900,0)}
 /* analog side */
 [[218,'y'],[346,'by'],[474,'ry']].forEach(([y,i])=>at(L,bnc(),(y-499.5)*f,7.3,i));
 [[618.5,'al'],[760,'ar']].forEach(([y,i])=>{const g=new T.Group,r=4.2;g.add(k.mesh(b.lathe([[r*u,0],[r*u,1.6*u],[3.3*u,1.6*u],[3.2*u,-.1*u]],36),mt('#17191a')));put(g,k.mesh(new T.CircleGeometry(3.3*M,30),flat('#050606')),0,0,.1);at(L,g,(y-499.5)*f,10,i)});
 /* two screws in each plain side */
 for(const z of ['left','right']){const g=k.face(root,z,0,0,(z=='left'?1:-1)*(D/2+.02)*M);for(const x of [-24.5,24.5]){put(g,k.mesh(new T.CircleGeometry(2.6*M,26),mt('#1b1d1e')),x,1,.03);const c=k.group(g,x*M,1*M,.06*M);for(const a of [.785,-.785]){const q=bx(3,.6,.05,bk);q.rotation.z=a;c.add(q)}}}
 /* print on the cover, in pixels of the drawing */
 const t=k.group(k.face(root,'top',0,0,0),0,0,(H/2+.2)*M),q=(o,x,y)=>put(t,o,(x-435.5)*f,(499.5-y)*f,.05),tx=(s,h,o={})=>k.text(s,{h:h*M,w:o.w||600,color:o.c||wt,align:o.a});
 for(const [s,y] of [['Y or NTSC/PAL',218],['B-Y or S-VIDEO Y',347],['R-Y or S-VIDEO C',473],['L - ANALOG',620],['R - ANALOG',761]])q(tx(s,2.2,{a:'left'}),27,y);
 for(const [s,y,x] of [['HDMI',151,845],['REMOTE',399,845],['SDI/HD-SDI',624,845],['USB',742,845],['POWER',857,794],['+12V',879,794]])q(tx(s,2.2,{a:'right'}),x,y);
 {const g=new T.Group,o=tx('H.264',12.6,{c:'#ffa000',w:600}),bb=new T.Box3().setFromObject(o).getSize(new T.Vector3);o.scale.x*=44*M/bb.x;g.add(o);q(g,453,444);
  const w=44,h=8.4,p=[[-w/2,h/2],[w/2,h/2]];for(let i=0;i<=6;i++){const a=-i*15*Math.PI/180;p.push([w/2-3+Math.cos(a)*3,-h/2+3+Math.sin(a)*3])}p.push([-w/2,-h/2]);const r=k.mesh(new T.ShapeGeometry(sh(p)),flat('#46525a'));q(r,453,555);put(r,bx(.4,h,.03,mt('#2a2b2c')),-8.6,0,.03);const d='#121415';put(r,tx('PRO',4.1,{c:d,w:700}),-15.3,0,.06);put(r,tx('RECORDER',4.1,{c:d,w:400}),6.7,0,.06);q(tx('Realtime H.264 Encoder',2.7,{w:500}),452,620);k.part('name',g,{zoom:9})}
 {const g=new T.Group,p=[];for(let i=0;i<=24;i++){const a=i*15*Math.PI/180,v=i>=0&&(a<Math.PI?1.2:-1.2);p.push([Math.cos(a)*1.35,Math.sin(a)*1.35+v])}g.add(k.mesh(new T.ShapeGeometry(sh(p)),flat('#050606')));q(g,823,868);k.part('tie',g,{zoom:3})}
};
