/* Helpers for bodies built in millimetres from maker drawings (UHK-430, VFL201D and later cameras).
   BodyKit(k, q, ox, oy, scene): q units per mm. A point (x, y, z) in mm lands at ((x-ox)*q, (y-oy)*q, z*q) in the group `scene`.
   x runs from the front (-) to the rear (+), y up, z towards the operator. Faces take [x, y] in the same millimetres:
   L(z) operator side, R(z) far side, F(x) front (across is z), Rr(x) rear (across is z), Tp(y) top (x, z). */
window.BodyKit=(k,q,ox,oy,scene)=>{
 const T=k.T,add=o=>{scene.add(o);return o},v3=(x,y,z)=>new T.Vector3((x-ox)*q,(y-oy)*q,z*q);
 const sh=(pts,r=0,C=T.Shape)=>{const s=new C,n=pts.length;pts.forEach((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],R=p[2]??r,la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),ra=Math.min(R,la*.48)/la,rb=Math.min(R,lb*.48)/lb,s0=[p[0]+(a[0]-p[0])*ra,p[1]+(a[1]-p[1])*ra],s1=[p[0]+(b[0]-p[0])*rb,p[1]+(b[1]-p[1])*rb];
  i?s.lineTo(s0[0]*q,s0[1]*q):s.moveTo(s0[0]*q,s0[1]*q);if(R)s.quadraticCurveTo(p[0]*q,p[1]*q,s1[0]*q,s1[1]*q)});s.closePath();return s};
 const hole=(s,pts,r=0)=>{s.holes.push(sh(pts,r,T.Path));return s};
 const ex=(pts,d,m,r=2,b=1.2)=>{b=Math.min(b,d/2.5);const s=pts.getPoints?pts:sh(pts,r),g=new T.ExtrudeGeometry(s,{depth:(d-2*b)*q,bevelEnabled:b>0,bevelSize:b*q,bevelThickness:b*q,bevelOffset:-b*q,bevelSegments:3,curveSegments:7});g.translate(0,0,b*q);return k.mesh(g,m)};
 const slab=(pts,z0,z1,m,r=2,b=1.2,p=scene)=>k.put(p,ex(pts,z1-z0,m,r,b),-ox*q,-oy*q,z0*q);
 const rod=(a,b,r,m,r2=r,seg=36)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r2*q,r*q,d.length(),seg),o=k.mesh(g,m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o};
 const pipe=(pts,r,m,seg=40)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>v3(...p)),false,'catmullrom',.25),seg,r*q,12),m);
 const lathe=(prof,m)=>{const g=new T.LatheGeometry(prof.map(([x,r])=>new T.Vector2(r*q,(x-ox)*q)),56);g.rotateZ(-Math.PI/2);const o=k.mesh(g,m);o.material=m.clone();o.material.side=T.DoubleSide;return o};
 const inst=(geo,m,list)=>{const o=new T.InstancedMesh(geo,m,list.length),e=new T.Object3D;list.forEach((l,i)=>{e.position.set(...l.p);e.rotation.set(...(l.r||[0,0,0]));e.updateMatrix();o.setMatrixAt(i,e.matrix)});o.castShadow=o.receiveShadow=true;return o};
 const fc=(n,x,y,z,mp)=>{const f=k.face(scene,n,x,y,z);f.userData.mp=mp;return f};
 const L=z=>fc('left',0,0,z*q,p=>[p[0]-ox,p[1]-oy]),R=z=>fc('right',0,0,-z*q,p=>[ox-p[0],p[1]-oy]),F=x=>fc('front',(x-ox)*q,0,0,p=>[p[0],p[1]-oy]),Rr=x=>fc('rear',(x-ox)*q,0,0,p=>[-p[0],p[1]-oy]),Tp=y=>fc('top',0,(y-oy)*q,0,p=>[p[0]-ox,-p[1]]);
 /* leaning rear panel: across is z, up is millimetres along the panel from its centre at (x, y) */
 const lean=(x,y,a)=>{const f=k.face(scene,'rear',(x-ox)*q,(y-oy)*q,0),i=k.group(f,0,0,0);i.rotation.x=a;i.userData.mp=p=>[-p[0],p[1]];return i};
 const at=(f,o,p,z=0)=>{const m=f.userData.mp?f.userData.mp(p):p;return k.put(f,o,m[0]*q,m[1]*q,z*q)};
 const poly=(f,pts,d,m,r,b,z=0)=>{const l=pts.map(p=>[...f.userData.mp(p),p[2]??r]);let s=0;l.forEach((p,i)=>{const n=l[(i+1)%l.length];s+=p[0]*n[1]-n[0]*p[1]});return k.put(f,ex(s<0?l.reverse():l,d,m,r,b),0,0,z*q)};
 const tx=(f,s,p,h=2.4,z=.2,o={})=>at(f,k.text(s,{h:h*q,...o}),p,z);
 const cy=(r,h,m,o)=>k.cyl(r*q,h*q,m,o),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m)=>k.rbox(w*q,h*q,d*q,r*q,m,.02),ring=(ro,ri,h,m)=>k.ring(ro*q,ri*q,h*q,m);
 const S=k.mat('#8c9294',{metalness:.85,roughness:.35}),INK0='#08090a';
 const screw=(r=3,m='#2b2f31',rim=1)=>{const g=new T.Group;if(rim)g.add(ring(r*1.4,r*1.05,.7,INK0));g.add(cy(r,1.4,m));const a=bx(r*1.2,r*.3,.4,INK0),b=bx(r*.3,r*1.2,.4,INK0);a.rotation.z=b.rotation.z=.25;at(g,a,[0,0],1.3);at(g,b,[0,0],1.3);return g};
 const hex=(r=3.2,m='#2b2f31')=>{const g=new T.Group;g.add(ring(r*1.45,r*1.05,.8,INK0));g.add(cy(r,2,m));at(g,cy(r*.5,.2,INK0,{seg:6}),[0,0],2);return g};
 /* round multi-pin socket: contacts as [x, y] from the centre in parts of the radius, as in the manual's pin drawings */
 const mp=(r,pins,p=.075,h=3.6)=>{const g=new T.Group;g.add(ring(r,r*.82,h,S));g.add(cy(r*.82,1.2,'#0c0d0e'));for(const [x,y] of pins)at(g,cy(r*p,.4,'#d9b45a'),[x*r,y*r],1.2);return g};
 const push=(r,m='#25282a')=>{const g=new T.Group;g.add(ring(r*1.22,r,1.2,INK0));g.add(cy(r*.96,2.2,m));return g};
 const kn=(r,h,o={})=>k.knob(r*q,h*q,o),sl=(w,h,o)=>k.slide(w*q,h*q,o);
 /* 2/3 inch lens mount as drawn on the UHK-430 and UHL-43: centre at 0,0, the plate behind it is 3 mm thick */
 const lensMount=(DK,R=0)=>{const m=new T.Group,pl=[];/* R: outer radius of a ring without the plate, for bodies that draw their own plate */for(let i=0;i<4;i++){const a=Math.PI/2*i;for(const [r,d] of [[37,-.22],[37,.22],[36,.5],[43,Math.PI/4-.14],[43,Math.PI/4+.14],[36,Math.PI/2-.5]])pl.push([Math.cos(a+d)*r,Math.sin(a+d)*r,r>40?7:5])}
  const O=R||33.6;if(!R)m.add(ex(pl,3,DK,3,.7));else m.add(cy(R-1,2.4,'#0c0e0f'));at(m,ring(O,27.5,9,'#15181a'),[0,0],2);const n=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2;n.push({p:[Math.cos(a)*O*q,Math.sin(a)*O*q,6.6*q],r:[0,0,a]})}m.add(inst(new T.BoxGeometry(.6*q,1.4*q,7*q),k.mat('#15181a'),n));
  at(m,ring(28,20.6,7,S),[0,0],3);for(const a of [Math.PI/2,Math.PI*7/6,Math.PI*11/6]){const s=new T.Shape,w=.5;s.absarc(0,0,29.4*q,a-w,a+w);s.absarc(0,0,24.4*q,a+w,a-w,true);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:2*q,bevelEnabled:false}),S);at(m,o,[0,0],10)}
  at(m,rb(11,6,1.6,.6,S),[0,24],10);for(const x of [-3.5,3.5])at(m,screw(1.6,'#8c9294',0),[x,25],11.6);at(m,cy(21,.5,'#050606'),[0,0],2);{const g=k.mat('#20343d',{metalness:.7,roughness:.1});at(m,R?ex([...Array(48)].map((_,i)=>{const t=i/48*Math.PI*2;return [Math.cos(t)*14.5,Math.max(-12.5,Math.min(12.5,Math.sin(t)*14.5))]}),.6,g,0,0):cy(14.4,.6,g),[0,0],2.4)}
  for(const [x,y] of [[-15.5,9],[15.5,9],[0,-18]])at(m,screw(1.5,'#8c9294',0),[x,y],2.6);at(m,screw(1.7,'#8c9294',0),[0,-29.2],10);if(!R)for(const x of [-27,27])for(const y of [-27,27])at(m,hex(2.9),[x,y],2.6);return m};
 /* lens lock ring of radius R and bayonet face as drawn on the HDL-4500 and HDL-F3000, 11 mm deep: six pockets, plate with two screws, window */
 const bayonet=(DK,R=32.3)=>{const g=new T.Group;const arc=(a,b,r1,r2,d,mt,z)=>{const h=new T.Shape,u0=a*Math.PI/180,u1=b*Math.PI/180;h.absarc(0,0,r2*q,u0,u1);h.absarc(0,0,r1*q,u1,u0,true);at(g,k.mesh(new T.ExtrudeGeometry(h,{depth:d*q,bevelEnabled:false,curveSegments:30}),mt),[0,0],z)};
    at(g,ring(R,27.9,11,DK),[0,0],0);const n=[];for(let i=0;i<90;i++){const a=i/45*Math.PI;n.push({p:[Math.cos(a)*R*q,Math.sin(a)*R*q,5.5*q],r:[0,0,a]})}g.add(inst(new T.BoxGeometry(.7*q,1.1*q,10*q),DK,n));
    at(g,ring(27.9,20.8,9.4,S),[0,0],0);for(const [a,b] of [[114,155],[160,200],[221,249],[25,66],[-20,20],[-69,-41]])arc(a,b,23.6,27.2,.12,k.mat('#3d4346'),9.4);
    at(g,rb(10.6,7,1.2,.6,S),[0,24.2],9.4);for(const x of [-3.5,3.5])at(g,screw(1.5,'#8c9294',0),[x,25.2],10.6);at(g,rb(2.6,4,.2,1.2,'#050607'),[0,22.6],10.6);
    at(g,cy(20.8,.5,'#050606'),[0,0],0);at(g,ex([...Array(48)].map((_,i)=>{const a=i/24*Math.PI;return [Math.cos(a)*14.5,Math.max(-12.5,Math.min(12.5,Math.sin(a)*14.5))]}),.8,k.mat('#20343d',{metalness:.7,roughness:.1}),0,0),[0,0],.4);for(const [x,y] of [[-15.5,9],[15.5,9],[0,-18]])at(g,screw(1.5,'#8c9294',0),[x,y],.5);return g};
 const lensLever=()=>{const l=new T.Group;at(l,ex([[-3,-5],[19,-5,5],[19,5,5],[-3,5]],3,'#5a6063',0,.5),[0,0]);for(const y of [2.4,-2.4])at(l,screw(1.7,'#8c9294',0),[0,y],3);return l};
 return {T,q,lensMount,bayonet,lensLever,add,v3,sh,hole,ex,slab,rod,pipe,lathe,inst,L,R,F,Rr,Tp,lean,at,poly,tx,cy,bx,rb,ring,screw,hex,mp,push,kn,sl,S};
};
