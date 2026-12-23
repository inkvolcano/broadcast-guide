/* FreeSpeak II splitter FSII-SPL, 223.5 x 43.2 x 195.6 mm. 1 unit = 20 mm. Front and rear follow Clear-Com's line drawing (6.085 px per mm); the depth of the side channels and the top label is measured from its photos. */
function buildSpl(k){
 const T=k.T,U=.05,m=v=>v*U,lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.6),envMapIntensity:o.metalness>.5?.9:.3,roughness:.6,metalness:.05,side:T.DoubleSide,...o});
 const body=mat('#1a1c23',{roughness:.62,envMapIntensity:.32}),PLATE=()=>mat('#2b3d4e'),steel=()=>mat('#dcd8cd',{metalness:.85,roughness:.28}),brass=()=>mat('#d0a14a',{metalness:.85,roughness:.35}),rub=()=>mat('#33363a',{roughness:.9,envMapIntensity:.12}),blk=()=>mat('#0f1113',{roughness:.7,envMapIntensity:.1}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),W='#eef2f4';
 const H=43.2,D=195.6,BZ=7.9,A=k.group(null,0,-m(H/2),m(D/2));
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),txt=(g,s,x,y,h,c,z,o={})=>at(g,k.text(s,{h:m(h),w:600,color:c,...o}),x,y,z),mm=P=>P.map(p=>p.map(m));
 const lathe=(p,mt,seg=40)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)},geo=(v,ix)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g};
 const part=(id,o,n=[0,0,1],z=5,x={})=>k.part(id,o,{n,zoom:z,az:0,...x});

 /* ---- outline seen from the front: [x, y, normal x, normal y] ---- */
 const arch=(w0,y0,w1,y1,rx,top,step=1.1)=>{const q=[],ln=(a,b)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let i=0;i<n;i++)q.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])};ln([w0,y0],[w1,y1]);const ry=top-y1;for(let i=0;i<14;i++){const a=i/14*Math.PI/2;q.push([w1-rx+rx*Math.cos(a),y1+ry*Math.sin(a)])}ln([w1-rx,top],[0,top]);return [...q.map(p=>[-p[0],p[1]]),[0,top],...q.reverse()]};
 const P=arch(111.7,3.4,110.4,31.1,12,H),N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return [-y/l,x/l]});
 const R=5,ins=(i,e)=>[P[i][0]-N[i][0]*e,Math.max(3.4,P[i][1]-N[i][1]*e)],ZC=[51.5,129],RN=15,FL=6;
 /* side channels with a rounded edge: the furthest x that is still body at depth z */
 const lim=z=>{let l=999;for(const c of ZC){const d=Math.abs(z-c);if(d<RN+3){let r=d<RN?111.5-Math.sqrt(RN*RN-d*d):111.5;if(d>RN-3){const t=(RN+3-d)/6;r=Math.max(r,111.8-2.6*t*t)}l=Math.min(l,r)}}return l};
 {const zs=[];for(let i=0;i<=7;i++)zs.push(R-R*Math.cos(i/7*Math.PI/2)); /* rounding of the front edge */
  for(let z=8;z<D-BZ;z+=(ZC.some(c=>Math.abs(z-c)<19)?.75:4))zs.push(z);zs.push(D-BZ);
  const v=[],ix=[],n=P.length;zs.forEach((z,j)=>{const e=z<R?R-Math.sqrt(Math.max(0,R*R-(R-z)**2)):0,l=lim(z);for(let i=0;i<n;i++){let [x,y]=ins(i,e);if(y>FL&&Math.abs(x)>l)x=Math.sign(x)*l;v.push(m(x),m(y),-m(z));if(j&&i){const a=(j-1)*n+i;ix.push(a-1,a,a+n-1,a,a+n,a+n-1)}}});
  A.add(k.mesh(geo(v,ix),body));
  const f=k.shape(mm(P.map((p,i)=>ins(i,R))));A.add(k.mesh(new T.ShapeGeometry(f),body))}
 /* rear frame, 8 mm deep, with the connector panel at its bottom */
 const IN=arch(109.6,5.2,108.1,30.7,11.8,41.3),OUT=arch(111.75,0,110.4,31.1,12,H);
 {const s=k.shape(mm([...OUT,[110.2,0],[109.6,5.2],...IN.slice().reverse(),[-109.6,5.2],[-110.2,0]])),f=k.ext(s,m(BZ-.35),body,m(.35));f.position.z=-m(D);A.add(f)}
 /* base plate */
 {const r=6,w=111.7,p=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([w-r+r*Math.cos(a),-r+r*Math.sin(a)])}for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;p.push([-w+r-r*Math.cos(a),-r+r*Math.sin(a)])}p.push([-w,-D+BZ],[-109.4,-D+BZ],[-109.4,-D+1],[109.4,-D+1],[109.4,-D+BZ],[w,-D+BZ]);const g=new T.Group;A.add(g);const o=k.plate(mm(p),m(3.2),PLATE(),m(.4));o.rotation.x=Math.PI/2;o.position.y=m(3.25);g.add(o);part('base',g,[0,-1,0],15)}
 {const b=k.box(m(219),m(2),m(BZ-1),PLATE());at(A,b,0,4.2,-D+BZ/2+.4)}
 /* screw holes at the bottom of the channels */
 for(const s of [-1,1])for(const c of ZC){const g=k.group(A,m(s*104.6),m(FL+.05),-m(c));const q=k.cyl(m(2.6),m(.08),dark());q.rotation.x=-Math.PI/2;g.add(q);const r=k.ring(m(4.2),m(2.6),m(.5),body);r.rotation.x=-Math.PI/2;g.add(r);part('holes',g,[s*.8,1,0],9,{az:s*60})}

 /* ---- front ---- */
 const X=x=>(x-750)/6.085,Y=y=>(538.5-y)/6.085,px=L=>L.map(([x,y])=>[m(X(x)),m(Y(y))]),F=k.group(A,0,0,0),film=mat('#273750',{roughness:.5,envMapIntensity:.3});
 const cv=(a,b,c,d,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])}),arc=(x,y,r,a,b)=>Array.from({length:8},(_,i)=>{const t=(a+(b-a)*i/7)*Math.PI/180;return [x+r*Math.cos(t),y+r*Math.sin(t)]});
 const GR=[...arc(140,342,26,184,270),...arc(1223,322,6,-90,90),...cv([1212,329],[1150,340],[1080,400],[985,440]),...cv([985,440],[940,456],[910,461],[875,461],6),...arc(136,435,26,90,177)],BL=[...arc(147,348,23,184,270),...arc(1076,344,18,-90,0),...cv([1094,365],[1090,378],[1040,398],[975,432]),...cv([975,432],[940,448],[915,450],[885,450],6),...arc(142,429,22,90,177)];
 const g0=k.ext(k.shape(px(GR)),m(.16),mat('#15161c',{roughness:.6,envMapIntensity:.15}),0);F.add(g0);const b0=k.ext(k.shape(px(BL)),m(.12),film,0);b0.position.z=m(.16);F.add(b0);
 const edge=L=>{const c=new T.CatmullRomCurve3(px(L).map(([x,y])=>new T.Vector3(x,y,m(.16))),true,'catmullrom',.1);F.add(k.mesh(new T.TubeGeometry(c,260,m(.22),6,true),mat('#3a3c47',{roughness:.5})))};edge(GR);
 const off='#6d7479',glow=(q,c,o)=>{q.color.copy(lin(c||o)).multiplyScalar(c?.45:.6);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.8:0},YE='#ffc21a',GN='#22c948';
 const lamp=x=>{const g=new T.Group;at(F,g,X(x),Y(347.5),.28);g.add(k.ring(m(2.45),m(2.05),m(.12),'#111318'));const q=k.cyl(m(2.1),m(.14),mat(off,{roughness:.4}));g.add(q);return [g,q]};
 const an=new T.Group,bs=new T.Group,pw=new T.Group;[an,bs,pw].forEach(g=>F.add(g));
 const LA=[205,253.5,301.5,349.5,397.5].map(x=>lamp(x)),LB=[493.5,589.5].map(x=>lamp(x)),LP=lamp(733.5);LA.forEach(l=>an.attach(l[0]));LB.forEach(l=>bs.attach(l[0]));pw.attach(LP[0]);
 [205,253.5,301.5,349.5,397.5].forEach((x,i)=>txt(an,String(i+1),X(x),Y(380),3.1,W,.34,{w:700}));txt(an,'Antenna Connection',X(309),Y(418),3.1,W,.34,{w:700});txt(bs,'Copper',X(493.5),Y(380),3.1,W,.34,{w:700});txt(bs,'Fiber',X(589.5),Y(380),3.1,W,.34,{w:700});txt(bs,'Base Connection',X(545),Y(418),3.1,W,.34,{w:700});txt(pw,'Power',X(733.5),Y(380),3.1,W,.34,{w:700});
 const pf=(id,g,x)=>{g.children.forEach(c=>{c.position.x-=m(x);c.position.y-=m(27)});g.position.set(m(x),m(27),0);part(id,g,[0,0,1],5)};pf('antl',an,X(301.5));pf('basel',bs,X(541));pf('pwrl',pw,X(733.5));
 txt(F,'FreeSpeak II®',X(309),Y(487),5,W,.05,{w:700});
 {const g=new T.Group;at(F,g,X(1222),Y(430),0);g.add(lathe([[11.9,0],[11.6,.5],[10.9,.5]],body,56));g.add(lathe([[10.9,.2],[10.7,.8],[8,1.25],[0,1.5]],mat('#2b3f8e',{roughness:.25,envMapIntensity:.35}),56))}

 /* ---- top, to be read from the rear ---- */
 {const G=k.group(A,0,m(H),0);G.rotation.set(-Math.PI/2,0,Math.PI);const p=k.rbox(m(76.5),m(15),m(.14),m(1.8),mat('#30323a',{roughness:.55}),0);at(G,p,0,-162,-.02);const e=k.frame(m(76.9),m(15.4),m(.2),m(.35),m(2),mat('#0c0d10'));at(G,e,0,-162,-.02);txt(G,'FreeSpeak II®',0,-162,7,'#e3e8ec',.16);txt(G,'Clear-Com',0,-107,13,W,.06,{w:700})}

 /* ---- rear panel ---- */
 const B=k.group(A,0,0,-m(D-BZ));B.rotation.y=Math.PI;const RY=y=>(937.5-y)/6.085,EY=RY(790.5),AX=[702,847,989,1131,1274].map(X),BX=X(524.5),RE=10.75;
 {const s=k.shape(mm([...IN]));for(const [x,y,r] of [...AX,BX].map(x=>[x,EY,RE-.4]).concat([[X(204.5),RY(777),8.4]])){const h=new T.Path;h.absarc(m(x),m(y),m(r),0,Math.PI*2);s.holes.push(h)}B.add(k.mesh(new T.ShapeGeometry(s,24),mat('#282a34',{roughness:.55,envMapIntensity:.35})))}
 const caps=new T.Group;B.add(caps);const pos=(x,y)=>{const g=new T.Group;at(B,g,x,y,0);return g};
 /* etherCON socket: latch side up */
 const ether=(id,x)=>{const g=pos(x,EY),r=RE;g.add(lathe([[r,0],[r,1.6],[r-.5,2.1],[r-1.1,1.8],[r-1.3,.6]],steel(),56));g.add(lathe([[r-1.2,1],[r-2.3,-1.5],[r-2.4,-7]],blk(),48));const b=k.cyl(m(r-2.3),m(.3),blk());b.position.z=-m(7);g.add(b);
  const s=k.shape(mm([[-5.8,-5],[5.8,-5],[5.8,1.6],[3.2,1.6],[3.2,3.4],[1.9,3.4],[1.9,4.7],[-1.9,4.7],[-1.9,3.4],[-3.2,3.4],[-3.2,1.6],[-5.8,1.6]])),o=new T.Shape;o.absarc(0,0,m(r-2.35),0,Math.PI*2);o.holes.push(new T.Path(s.getPoints()));const f=k.ext(o,m(1),mat('#25282d'),0);f.position.z=-m(2.6);g.add(f);
  for(let i=0;i<8;i++)at(g,k.box(m(.45),m(2.6),m(.2),brass()),(i-3.5)*1.02,-3.5,-6);for(const e of [-1,1])for(const u of [1,-1])at(g,k.rbox(m(1.5),m(1.5),m(1.2),m(.4),steel(),m(.2)),e*6.5,-.5+u*1.1,-1.8);
  at(g,k.box(m(4.6),m(2.6),m(.7),steel()),0,-r-.6,1);at(g,k.rbox(m(10),m(5.7),m(1.3),m(2.2),steel(),m(.3)),0,RY(880.5)-EY,1.3);const p=k.text('PUSH',{h:m(1.9),color:'#5b5e60',w:600});p.rotation.z=Math.PI;at(g,p,0,RY(880.5)-EY,2.66);
  const c=k.plate(mm(Array.from({length:40},(_,i)=>{const a=i/40*Math.PI*2,q=11.6+.7*Math.pow(Math.abs(Math.sin(2*a)),3);return [q*Math.cos(a),q*Math.sin(a)]})),m(3.6),rub(),m(.8));at(caps,c,x,EY,.6);at(caps,k.cyl(m(2.3),m(2.6),rub()),x+9.3,EY+9.3,.8);const l=k.plate(mm([[-8.3,-4.2],[-5.8,-7],[-10,-10.5],[-10,-15.4],[-14.2,-15.4],[-14.2,-9.4]]),m(2.2),rub(),m(.4));at(caps,l,x,EY,.3);part(id,g);return g};
 {const q=(()=>{const a=12.8,b=12.75,r=4.4,p=[];for(const [cx,cy,t] of [[a-r,b-r,0],[-a+r,b-r,90],[-a+r,-b+r,180],[a-r,-b+r,270]])for(let i=0;i<=6;i++){const e=(t+i*15)*Math.PI/180;p.push([cx+r*Math.cos(e),cy+r*Math.sin(e)])}return p})(),S=k.shape(mm(q)),h=new T.Path;h.absarc(0,0,m(RE-.4),0,Math.PI*2);S.holes.push(h);at(B,k.ext(S,m(.25),mat('#dfe8e8',{roughness:.6}),0),BX,EY,.02)}
 ether('base1',BX);AX.forEach(x=>ether('ant',x));
 /* power input: four contacts and a key at the bottom */
 {const x=X(204.5),y=RY(777),g=pos(x,y);g.add(lathe([[8.8,0],[8.8,1.6],[8.2,2.3],[7.1,2],[6.9,-6]],steel(),56));const f=k.cyl(m(6.9),m(4),mat('#25282d'));f.position.z=-m(5);g.add(f);for(const [a,b] of [[193,762],[215.5,762],[185,782],[224,782]]){const h=at(g,k.cyl(m(1.05),m(.1),dark()),X(a)-x,RY(b)-y,-.98);at(g,k.cyl(m(.5),m(.3),steel()),X(a)-x,RY(b)-y,-.95)}at(g,k.box(m(2.2),m(1.6),m(.3),dark()),0,-6,-.95);part('dc',g);
  at(caps,k.cyl(m(9.4),m(3.6),rub()),x,y,.6);at(caps,k.cyl(m(2.2),m(2.6),rub()),x+6.6,y+8,.8);at(caps,k.rbox(m(5.8),m(5.6),m(2.4),m(.8),rub(),m(.3)),x,y-10.6,.4);for(let i=0;i<4;i++)at(caps,k.box(m(5),m(.4),m(.5),blk()),x,y-12.6+i*1.2,2.7)}
 /* fiber slot, drawn after the manual's rear picture */
 {const x=X(366),y=RY(756.5),g=pos(x,y);g.add(k.frame(m(16),m(11),m(1.6),m(.7),m(.8),steel()));g.add(k.rbox(m(14.8),m(9.8),m(.2),m(.4),dark(),0));at(g,k.box(m(9.4),m(.9),m(.7),mat('#4b5054')),0,2.9,.2);for(let i=0;i<10;i++)at(g,k.box(m(.45),m(1.8),m(.5),brass()),(i-4.5)*.92,1.7,.2);for(const e of [-1,1])at(g,k.box(m(4.6),m(3.2),m(.8),mat(e<0?'#3f4549':'#8f9698',{metalness:.5})),e*4.7,-3.1,.2);part('sfp',g);
  at(caps,k.rbox(m(19),m(13.9),m(3.4),m(.9),rub(),m(.4)),x,y,.3);at(caps,k.rbox(m(6),m(6.6),m(2.6),m(1),rub(),m(.4)),X(367.5),RY(810),.3)}
 k.extra('caps',caps);
 /* names and lights. The photo shows no dark lamps, so an unlit lamp has the colour of the panel */
 txt(B,'DC In',X(193),RY(704),3,'#b9c1c9',.08);txt(B,'FreeSpeak II®',X(196),RY(886),4,'#dfe5e9',.08);txt(B,'Base',X(447.5),RY(704),2.5,'#b9c1c9',.08);for(const [a,b] of [[381,424],[472,515]])at(B,k.box(m((b-a)/6.085),m(.3),m(.05),'#b9c1c9'),X((a+b)/2),RY(706),.05);AX.forEach((x,i)=>txt(B,String(i+1),x-5.4,RY(704),3,'#b9c1c9',.08));
 const rl=[...AX,X(366)-.8,BX].map((x,i)=>{const g=pos(x,38.6),q=k.cyl(m(1.15),m(.12),mat('#282a34',{roughness:.55}));q.position.z=m(.02);g.add(q);part('rled',g,[0,0,1],4);return q});
 k.screens.push(s=>{const a=s.a||[];LA.forEach((l,i)=>glow(l[1].material,a[i]&&YE,off));glow(LB[0][1].material,s.c&&YE,off);glow(LB[1][1].material,s.f&&YE,off);glow(LP[1].material,s.p&&GN,off);rl.forEach((q,i)=>glow(q.material,(i<5?a[i]:i==5?s.f:s.c)&&YE,'#282a34'))});
}
