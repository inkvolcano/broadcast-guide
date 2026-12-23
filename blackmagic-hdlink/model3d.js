/* 3D models of the three HDLinks and the DVI Extender. */
const HDL_BUILD=m=>k=>{
 const T=THREE,ext=m.id=='ext',M=ext?.075:.04,u=2.7434,s=M/u,b=BM(k,s),io=b.io(u),W=ext?72.9:228,D=ext?71.5:73.1,H=ext?21.4:20,root=k.group(null,0,0,0),mt=(c,o={})=>k.mat(c,{roughness:.72,metalness:.12,envMapIntensity:.4,...o}),C=mt('#1f2123',{roughness:.85,metalness:0,envMapIntensity:.3}),bk=mt('#0c0d0e'),steel=k.mat('#a4a7a7',{metalness:.75,roughness:.3,envMapIntensity:.7}),wh=mt('#e8e7e0');
 const bx=(w,h,d,c)=>k.box(w*M,h*M,d*M,c),sh=pts=>k.shape(pts.map(p=>p.map(v=>v*M))),pr=(pts,d,c,hole)=>{const q=sh(pts);if(hole){const h=new T.Path;hole.forEach(([x,y],i)=>i?h.lineTo(x*M,y*M):h.moveTo(x*M,y*M));h.closePath();q.holes.push(h)}return k.mesh(new T.ExtrudeGeometry(q,{depth:d*M,bevelEnabled:false}),c)},rr=(w,h,r)=>[[-1,-1,180],[1,-1,270],[1,1,0],[-1,1,90]].flatMap(([a,c,t])=>[0,30,60,90].map(e=>[a*(w/2-r)+Math.cos((t+e)*Math.PI/180)*r,c*(h/2-r)+Math.sin((t+e)*Math.PI/180)*r]));
 const put=(g,o,x,y,z=0)=>{k.put(g,o,x*M,y*M,z*M);return o};
 /* USB type B socket */
 const usbB=()=>{const g=new T.Group,o=[[-4.2,-3.9],[4.2,-3.9],[4.2,2],[2.6,3.9],[-2.6,3.9],[-4.2,2]];put(g,bx(12,10.8,.3,bk),0,0,0);g.add(pr([[-5.7,-5.1],[5.7,-5.1],[5.7,5.1],[-5.7,5.1]],.7,steel,o));put(g,bx(8.6,8,.2,mt('#8f9190')),0,0,.12);put(g,bx(5.4,3.1,.5,wh),0,-.1,.35);for(const x of [-1.2,1.2])put(g,bx(.9,.5,.9,b.gold?b.gold():k.mat('#d6a949',{metalness:.8,roughness:.35})),x,1.6,.35);return g};
 /* DVI socket with its two screw posts, dual link with the cross */
 const dvi=()=>{const g=new T.Group,P=[[-11.6,4.4],[11.6,4.4],[12.1,3.8],[11.2,-3.9],[10.6,-4.4],[-10.6,-4.4],[-11.2,-3.9],[-12.1,3.8]];g.add(pr(rr(26.5,11,1),.25,bk));g.add(pr(P,4,steel));put(g,pr(P.map(([x,y])=>[x*.955,y*.9]),.3,wh),0,0,3.9);const h=[];for(let r=0;r<3;r++)for(let i=0;i<8;i++)h.push([new T.BoxGeometry(1.1*M,1.1*M,.2*M),(-9.6+1.905*i)*M,(2-2*r)*M,4.25*M]);for(const x of [6.3,9])for(const y of [-1.5,1.5])h.push([new T.BoxGeometry(1.1*M,1.1*M,.2*M),x*M,y*M,4.25*M]);h.push([new T.BoxGeometry(4.6*M,.45*M,.2*M),7.65*M,0,4.25*M],[new T.BoxGeometry(.45*M,5*M,.2*M),7.65*M,0,4.25*M]);g.add(b.merge(h,mt('#54503f')));
  for(const x of [-16.4,16.4]){const c=k.mesh(new T.CylinderGeometry(2.7*M,2.7*M,3.900*M,6),steel);c.rotation.x=Math.PI/2;put(g,c,x,0,1.95);put(g,k.mesh(new T.CircleGeometry(1.45*M,20),bk),x,0,3.95)}return g};
 const lamp=()=>{const g=new T.Group;g.add(k.mesh(new T.CircleGeometry(.85*M,20),bk));const c=k.mesh(new T.CircleGeometry(.55*M,16),new T.MeshBasicMaterial({color:'#1d2022'}));put(g,c,0,0,.05);k.screens.push(st=>c.material.color.set(st?.lamp==2?'#ffffff':st?.lamp==1?'#7d8588':'#1d2022'));return g};
 const jack=()=>{const g=new T.Group;g.add(k.mesh(b.lathe([[3.4*u,0],[3.4*u,.7*u],[1.9*u,.7*u],[1.8*u,-.2*u]],30),mt('#1a1c1d')));put(g,k.mesh(new T.CircleGeometry(1.8*M,24),bk),0,0,.1);return g};
 const cap=(o,c='#eef1f1')=>new T.MeshBasicMaterial({color:c}),txt=(t,h,o={})=>k.text(t,{h:h*M,w:o.w||500,color:o.c||'#eef1f1',align:o.a});
 /* metal case: tray with the connector face, cover over the top and the sides */
 const A=k.group(root,0,0,0);A.add(k.rbox?bx(W-.8,H-1,D-1,C):bx(W,H,D,C));put(A,bx(W,.9,D,C),0,H/2-.45,0);for(const x of [-1,1])put(A,bx(.9,H-.4,D,C),x*(W/2-.45),.2,0);put(A,bx(W-2.2,.5,D-1.5,bk),0,-H/2+.2,0);
 const screw=(g,x,y)=>{put(g,k.mesh(new T.CircleGeometry(2.5*M,24),mt('#25272a')),x,y,.03);const c=k.group(g,x*M,y*M,.06*M);for(const r of [Math.PI/4,-Math.PI/4]){const q=bx(2.6,.55,.05,bk);q.rotation.z=r;c.add(q)}};
 if(!ext){const F=k.group(k.face(root,'left',0,0,0),0,0,D/2*M),X=x=>x-W/2,Y=y=>H/2-y,at=(o,x,y,i,z=0,p={})=>{put(F,o,X(x),Y(y),z);if(i)k.part(i,o,{zoom:3.4,...p});return o};
  put(F,bx(W-2.4,H-2.2,.25,C),0,-.2,-.1);
  [15.2,29,43,57,71,85].forEach((x,i)=>{const g=io.rca('#141617');at(g,x,8.8,'ch'+(i+1))});
  if(m.out=='dvi')at(dvi(),117.2,9.6,'mon');else at(io.dp(),117.4,9.4,'mon');
  at(lamp(),m.led,12.3,'lamp',.18);
  m.x.forEach(([x,i])=>{put(F,bx(13.2,13.4,.2,bk),X(x),H/2-.9-6.7,0);const g=new T.Group,n=b.bncs([[0,0]],.95);g.add(n);put(g,bx(11.8,11.8,1,steel),0,0,.5);at(g,x,7.3,i)});
  if(m.sfp){const g=new T.Group,al=k.mat('#b9bbb9',{metalness:.7,roughness:.35,envMapIntensity:.6});put(g,bx(14.6,10.2,.4,bk),0,0,.1);put(g,bx(13.5,8.8,5,al),0,0,2.5);for(const x of [-3.15,3.15]){put(g,bx(5.2,6.4,.4,mt('#8b8d8d')),x,.2,5);put(g,bx(4,5.2,.3,bk),x,.2,5.2);put(g,k.mesh(b.lathe([[1.25*u,0],[1.25*u,1*u],[.65*u,1*u],[.6*u,.1*u]],18),mt('#a8a49b')),x,.2,5.1)}put(g,bx(12,1,7,bk),0,4.7,4);at(g,m.sfp,8,'sfp')}
  at(usbB(),200.2,8.2,'usb');const p=new T.Group;p.add(b.dc?b.dc(9.4):jack());at(p,214.1,9.5,'dc');
  const t=k.group(k.face(root,'top',0,0,0),0,0,(H/2+.2)*M),q=(o,x,y)=>put(t,o,x-W/2,D/2-y,.05),V=v=>v*.16;/* px of the drawing, from the top left corner */
  const L=new T.Group;L.add(k.mesh(new T.PlaneGeometry(213.9*M,3.6*M),new T.MeshBasicMaterial({color:'#d06a00'})));q(L,V(712),V(378));k.part('line',L,{zoom:8});
  q(txt(m.w,10,{a:'left',w:600}),V(44),V(315));q(txt(m.line,2.5,{a:'right'}),V(1380),V(345));
  {const g=new T.Group;g.add(txt(m.tag,3.3));const e=[[14,4.1],[-12.5,4.1],[-13.6,3],[-13.6,-3],[-12.5,-4.1],[14,-4.1]];for(let i=0;i<5;i++){const [a,c]=[e[i],e[i+1]],o=k.mesh(new T.PlaneGeometry((Math.hypot(c[0]-a[0],c[1]-a[1])+.3)*M,.6*M),cap());o.rotation.z=Math.atan2(c[1]-a[1],c[0]-a[0]);put(g,o,(a[0]+c[0])/2,(a[1]+c[1])/2,0)}q(g,V(1324),V(215))}
  [87,177,266,355,444,533].forEach((x,i)=>q(txt('CH'+(i+1),2.3),V(x),V(418)));q(txt(m.out=='dvi'?'DVI-D or HDMI':'DISPLAYPORT',2.3),V(736),V(418));m.x.forEach(([x,,n])=>q(txt(n,2.3),x+(n.length>6?1:0),V(418)));if(m.sfp)q(txt('OPTICAL OUT/IN',2.3),m.sfp+1.300,V(418));q(txt('POWER 12V',2.3),V(1338),V(418));
  {const g=new T.Group,c=cap(),ln=(a,d,w=.35)=>{const o=k.mesh(new T.PlaneGeometry(Math.hypot(d[0]-a[0],d[1]-a[1])*M,w*M),c);o.rotation.z=Math.atan2(d[1]-a[1],d[0]-a[0]);put(g,o,(a[0]+d[0])/2,(a[1]+d[1])/2,0)};ln([0,-2.2],[0,2.6]);ln([0,-1],[-1.3,.2]);ln([-1.3,.2],[-1.3,1]);ln([0,-.4],[1.3,.7]);ln([1.3,.7],[1.3,1.4]);put(g,k.mesh(new T.CircleGeometry(.55*M,16),c),0,-2.3,0);put(g,k.mesh(new T.CircleGeometry(.4*M,14),c),-1.3,1.1,0);put(g,bx(.7,.7,.02,c),1.3,1.5,0);put(g,k.mesh(new T.ShapeGeometry(sh([[-.6,2.3],[.6,2.3],[0,3.3]])),c),0,0,0);q(g,V(1251),V(418))}
  for(const z of ['front','rear']){const g=k.face(root,z,(z=='rear'?1:-1)*(W/2+.02)*M,0,0),d=z=='rear'?1:-1;for(const x of [-26,26])screw(g,x*1,1)}}
 else{const F=k.group(k.face(root,'front',0,0,0),0,0,W/2*M),R=k.group(k.face(root,'rear',0,0,0),0,0,W/2*M);A.rotation.y=0;
  /* the connector face is the left side of the drawing: x runs from the far side to the near side */
  const at=(g,o,x,y,i,z=0)=>{put(g,o,x,H/2-y,z);k.part(i,o,{zoom:3});return o};
  at(F,io.usbm(),12.6-36.45,10.6,'xusb');at(F,lamp(),20-36.45,12.5,'xlamp',.04);at(F,jack(),26.3-36.45,10.6,'xaud');{const g=new T.Group,d=dvi();d.rotation.z=Math.PI;g.add(d);at(F,g,50.3-36.45,11.5,'xdvi')};{put(R,bx(13.2,16,.2,bk),0,H/2-.9-8,0);const g=b.bncs([[0,0]],.95);at(R,g,0,10,'xsdi',-1)}
  for(const z of ['left','right']){const g=k.face(root,z,0,0,(z=='left'?1:-1)*(D/2+.02)*M);for(const x of [-17,17])screw(g,x,0)}
  const t=k.group(k.face(root,'top',0,0,0),0,0,(H/2+.2)*M),V=(x,y)=>[(x-268-69.5)*.5245,(517+69.5-y)*.5245],q=(o,x,y,r)=>{const p=V(x,y);put(t,o,p[0],p[1],.05);if(r)o.rotation.z=-Math.PI/2};
  q(txt('DVI Extender',7,{w:600}),337,582);q(txt('DVI extender via 3 Gb/s SDI to HDLink',2.3,{a:'left'}),296,597);q(txt('DVI to HD-SDI for computer video out',2.3,{a:'left'}),296,603.5);const l=k.mesh(new T.PlaneGeometry(45*M,.3*M),cap());q(l,337,591);q(txt('USB POWER',2),273.500,541,1);q(txt('AUDIO IN',2),273.500,569,1);q(txt('DVI-D IN FROM PC',2),273.500,616,1);q(txt('SDI OUT',2),401.500,587,1)}
 k.part('case',A,{zoom:ext?7:9});
};
