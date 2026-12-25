/* RED KOMODO: 3D model. Sizes in mm from the mechanical drawings in the operation guide 955-0190 (PDF p. 243-246). Colours and labels follow the photos on p. 12-22.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front of the body.
   Front is +z, the side with the power switch is at -x. */
window.KO_BUILD=k=>{
const T=k.T,S=.07,PI=Math.PI;
const blk=k.mat('#121314',{roughness:.62,metalness:.15}),bd=k.mat('#0d0e0f',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#17191a',{roughness:.55}),nik=k.mat('#7d8385',{metalness:.85,roughness:.3}),gold=k.mat('#9c7628',{metalness:.85,roughness:.3}),steel=k.mat('#2a2c2e',{metalness:.7,roughness:.4}),red=k.mat('#8c0704',{roughness:.45}),tp=k.mat('#0a0b0b',{roughness:.95,metalness:0}),blkf=new T.MeshBasicMaterial({color:'#020202',toneMapped:false}),brass=k.mat('#8b6f35',{metalness:.6,roughness:.4}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.15*S,color:INK,...o});t.scale.x*=o.sx||.86;return t},flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide});
const ink=(g,c=INK)=>{const o=new T.Mesh(g,flat(c));o.userData.ink=1;return o},line=(p,pts,w=.35,z=.08,c=INK)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=ink(new T.PlaneGeometry(l*S,w*S),c);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}},dot=(p,x,y,r=.3,z=.08,c=INK)=>put(p,ink(new T.CircleGeometry(r*S,14),c),x,y,z),rect=(p,x,y,w,h,z=.08,c=INK,lw=.35)=>line(p,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],lw,z,c),tri=(p,x,y,r,a,z=.08,c=INK)=>{const o=ink(new T.CircleGeometry(r*S,3),c);o.rotation.z=a;return put(p,o,x,y,z)};
/* letters drawn as an outline, for the engraved name */
const outline=(s,w,h,lw=5)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d');g.font=`900 ${c.height*1.02}px "Arial Black","Barlow Semi Condensed",Arial,sans-serif`;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#b9bdbd';const m=g.measureText(s).width;g.setTransform((c.width-20)/m,0,0,1,10,0);g.strokeText(s,0,c.height*.54);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
const glow=d=>d.traverse(o=>{if(o.isMesh){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive.set('#17a02c').convertSRGBToLinear()}});
const rot=(o,a)=>{o.rotation.z=a;return o};
/* solid through rings of points [x,y,z] */
const solid=(rs,m,crease=.86)=>{const v=[],n=rs[0].length,t=(a,b,c)=>v.push(a,b,c);for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;t(rs[r][i],rs[r][j],rs[r+1][j]);t(rs[r][i],rs[r+1][j],rs[r+1][i])}
 for(const [q,f] of [[rs[0],1],[rs.at(-1),0]])for(const [a,b,c] of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[0],p[1])),[]))f?t(q[a],q[c],q[b]):t(q[a],q[b],q[c]);
 let V=0;const P=v.map(p=>new T.Vector3(...p).multiplyScalar(S));for(let i=0;i<P.length;i+=3)V+=P[i].dot(P[i+1].clone().cross(P[i+2]));if(V<0)for(let i=0;i<P.length;i+=3)[P[i+1],P[i+2]]=[P[i+2],P[i+1]];
 const N=[],M=new Map,K=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();for(let i=0;i<P.length;i+=3){const f=P[i+1].clone().sub(P[i]).cross(P[i+2].clone().sub(P[i]));N.push(f);for(let j=0;j<3;j++){const q=K(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const a=[],b=[];P.forEach((p,i)=>{const u=N[i/3|0].clone().normalize(),s=new T.Vector3;for(const q of M.get(K(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>crease)s.add(q);s.normalize();a.push(p.x,p.y,p.z);b.push(s.x,s.y,s.z)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(b,3));return k.mesh(g,m)};
/* rounded outline from x0 to x1 and y0 to y1 */
const rr=(x0,x1,y0,y1,r,u,n=6)=>{const o=[];[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].forEach(([x,y,q])=>{for(let i=0;i<=n;i++){const a=(q+i/n)*PI/2;o.push([x+r*Math.cos(a),y+r*Math.sin(a),-u])}});return o};
const cam=G(k.scene,0,0,60);
const FR=F(cam,0,0,0,[1,0,0],[0,1,0]),R=F(cam,-47.63,0,0,[0,0,1],[0,1,0]),L=F(cam,47.63,0,0,[0,0,-1],[0,1,0]),U=F(cam,0,47.63,0,[-1,0,0],[0,0,1]),B=F(cam,0,-47.63,0,[0,0,-1],[1,0,0]),E=F(cam,0,0,-97,[-1,0,0],[0,1,0]);
/* local axes: R x = -u; L x = u; U x = -X, y = -u (so that the words read from behind the camera); B x = u, y = X; E x = -X */
const pt=(id,o,x)=>k.part(id,o,x);
/* threaded hole and socket screw, flush with the face */
const hole=(p,x,y,r=3.2,c=nik)=>{const g=G(p,x,y,0);g.add(ring(r+1,r,.35,c));put(g,cyl(r,.12,dk),0,0,0);for(const q of [r*.9,r*.8])put(g,ring(q,q-.12,.16,'#3b3e40'),0,0,.05);return g},scr=(p,x,y,z=0,r=2.4)=>{const g=G(p,x,y,z);g.add(ring(r+.7,r,.12,bd));g.add(cyl(r,.3,steel));put(g,cyl(r*.5,.08,dk,{seg:6}),0,0,.28);return g};

/* ================= body ================= */
/* the front 13 mm have a round opening for the lens */
{const q=rr(-47.6,47.6,-47.63,47.63,5.5,0),s=k.shape(q.map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27.2*S,0,PI*2,true);s.holes.push(c);put(cam,k.mesh(new T.ExtrudeGeometry(s,{depth:13*S,bevelEnabled:false,curveSegments:40}),blk),0,0,-22)}
cam.add(solid([rr(-47.6,47.6,-47.63,47.63,5.5,22),rr(-47.6,47.6,-47.63,47.63,5.5,93.6)],blk));
/* wedge-shaped bars across the top and the bottom of the front */
for(const s of [1,-1]){const lip=(x,y0,top,u)=>{const r=5,o=[[-x,y0*s,-u]];for(let i=0;i<=6;i++){const a=PI-i/6*PI/2;o.push([-x+r+r*Math.cos(a),s*(top-r+r*Math.sin(a)),-u])}for(let i=0;i<=6;i++){const a=PI/2-i/6*PI/2;o.push([x-r+r*Math.cos(a),s*(top-r+r*Math.sin(a)),-u])}o.push([x,y0*s,-u]);return o};
 cam.add(solid([lip(46.6,41.4,46.8,0),lip(47.6,41,47.63,1),lip(47.6,35,47.63,9),lip(47.6,35,47.63,12)],blk,.93));
 for(const x of [-25,-15,-5.2,5.2,15,25]){const g=F(cam,x,s*38.6,-4.6,[1,0,0],[0,s*.66,.75]);put(g,rb(7.4,5.2,.5,1,bd,.2),0,0,-.28)}}
/* thin rims at both sides of the front */
for(const s of [-1,1])cam.add(solid([rr(s>0?44.6:-46.4,s>0?46.4:-44.6,-36.5,36.5,.8,7.6),rr(s>0?44.2:-47.4,s>0?47.4:-44.2,-37,37,.8,9.6)],blk));
/* name, front */
{const w=(s,mm,y,h)=>{const t=txt(s,h,{w:900});t.scale.x*=mm/(t.geometry.parameters.width*t.scale.x/S);put(FR,t,0,y,.12)};w('RED DIGITAL CINEMA',72,44.6,4.2);w('KOMODO 6K',23,-44.7,3.4)}

/* ================= front ================= */
{const Q=G(FR,0,0,-8.6),h=2.6;
 {const w=43.4,sh=k.shape([[-w,-31],[-w+4,-35],[w-4,-35],[w,-31],[w,31],[w-4,35],[-w+4,35],[-w,31]].map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27*S,0,PI*2,true);sh.holes.push(c);Q.add(k.ext(sh,h*S,blk,.3*S))}
 for(const q of [[[-41.2,32.8],[-38.2,32.8],[-29.6,25.7],[-29.6,22.7],[-35.4,11.5],[-37.4,1.4],[-41.2,1.4]],[[-35.9,34.2],[-18.7,34.2],[-19.4,32.8],[-28.2,26.9],[-29.3,26.9]],[[35.9,34.2],[18.7,34.2],[19.4,32.8],[28.2,26.9],[29.3,26.9]],[[41,32.8],[38.2,32.8],[29.7,25.7],[29.7,22.4],[35.6,13],[39,9],[41,9]],[[41,-9],[38,-10],[35.6,-12.5],[30,-23.2],[38.7,-32.3],[41,-32.9]],[[-41.2,-4.5],[-37.5,-4.8],[-36.8,-11],[-41.2,-15]]])put(Q,plate(q,.25,bd,.05),0,0,h);
 const Z=G(Q,0,0,h);
 for(const [q,id] of [[-1,'micl'],[1,'micr']]){const g=G(Z,q*26,-32,0);g.add(ring(1.4,.7,.2,bd));g.add(cyl(.7,.12,'#000000'));pt(id,g,{zoom:4})}
 k.led={tally:pt('tally',put(Z,cyl(1.7,.4,'#3a0605'),-31.7,-32,.05))};put(Z,ring(2.2,1.7,.25,bd),-31.7,-32,0);
 /* lens release */
 {const g=G(Z,38.4,0,0);const c=new T.Shape;c.absarc(0,0,7.4*S,-PI*.62,PI*.62);const o=k.mesh(new T.ExtrudeGeometry(c,{depth:1.3*S,bevelEnabled:false,curveSegments:24}),blk);g.add(o);const b=G(g,-.4,0,1.1);b.add(plate([[-2.4,-5.6],[.6,-5.8],[3,-4.6],[4.4,-2.4],[4.8,0],[4.4,2.4],[3,4.6],[.6,5.8],[-2.4,5.6]],1.6,key,.3));for(let i=-4;i<=4;i++)for(const a of [.7,-.7]){const l=box(5,.22,.12,'#2c2f31');l.rotation.z=a;put(b,l,.9,i*1.05,1.62)}pt('release',b,{press:.05})}
 /* ---- lens mount, front at u = 0.9: the sensor plane is 20 mm behind it ---- */
 const M=G(FR,0,0,-.9),ri=27,mount=G(M);
 put(mount,ring(33,ri,3.4,nik),0,0,-3.4);put(mount,ring(ri,ri-1.4,9,steel),0,0,-11.5);put(mount,cyl(ri,.1,dk),0,0,-20.6);put(mount,ring(ri+.2,ri-.4,17,bd),0,0,-20.6);
 for(const [x,y] of [[-20.6,21.5],[20.6,21.5],[-25.2,-16],[25.2,-16],[0,-30]]){const g=G(mount,x,y,-.05);g.add(cyl(1.7,.25,steel));put(g,cyl(.8,.1,dk,{seg:6}),0,0,.24)}
 for(let i=0;i<3;i++){const s=new T.Shape,a0=.35+i*PI*2/3;s.absarc(0,0,ri*S,a0,a0+.95);s.absarc(0,0,(ri-2.4)*S,a0+.95,a0,true);put(mount,k.mesh(new T.ExtrudeGeometry(s,{depth:1.1*S,bevelEnabled:false,curveSegments:16}),nik),0,0,-1.6)}
 pt('mount',mount,{at:[0,30*S,0]});put(M,cyl(.9,.3,red),0,35.2,.2);
 {const g=G(M),a0=-PI/2,w=.62,s=new T.Shape;s.absarc(0,0,24.6*S,a0-w,a0+w);s.absarc(0,0,20.6*S,a0+w,a0-w,true);put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:2.4*S,bevelEnabled:false,curveSegments:20}),dk),0,0,-6.2);for(let i=0;i<12;i++){const a=a0+(i-5.5)*.1;put(g,cyl(.55,.5,gold,{seg:12}),Math.cos(a)*22.5,Math.sin(a)*22.5,-3.8)}pt('contacts',g)}
 {const s=G(M,0,0,-20.4);s.add(box(34,21,.3,'#0b0c0d'));put(s,box(27.03,14.26,.12,k.mat('#1b1730',{metalness:.5,roughness:.22})),0,0,.2);pt('sensor',s)}
 put(Z,ring(36.7,34.3,2.6,blk),0,0,0);put(M,ring(34.2,33.1,2.6,nik),0,0,-3.4);
 /* body cap */
 {const g=G(M,0,0,.05);g.add(cyl(32.6,8.2,bd));for(let i=0;i<30;i++){const a=i/30*PI*2;put(g,cyl(2,8,bd,{seg:12}),Math.cos(a)*31.9,Math.sin(a)*31.9,0)}put(g,ring(25.6,24.6,.5,key),0,0,8);{const t=txt('RED',12,{w:900,color:'#8d9294'});t.scale.x*=42.6/(t.geometry.parameters.width*t.scale.x/S);put(g,t,0,0,8.3)};put(g,cyl(.9,.2,red),25.6,14.8,8.1);pt('cap',g);k.extra('cap',g)}}

/* ================= grille: a plate with upright slots, a fan behind it ================= */
const grille=(p,slots,u0,u1,y0,y1,z,sg,fans)=>{const g=G(p);const s=k.shape([[u0,y0],[u1,y0],[u1,y1],[u0,y1]].map(([x,y])=>[x*S,y*S]));for(const [x,y,h] of slots){const q=new T.Path,w=1.2*S,X=x*S,Y=y*S,H=(h/2-1.2)*S;q.moveTo(X-w,Y-H);q.lineTo(X-w,Y+H);q.absarc(X,Y+H,w,PI,0,true);q.lineTo(X+w,Y-H);q.absarc(X,Y-H,w,0,-PI,true);s.holes.push(q)}
 put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:1.1*S,bevelEnabled:false,curveSegments:5}),blk),0,0,z);put(g,box(u1-u0,y1-y0,.1,blkf),(u0+u1)/2,(y0+y1)/2,z+.01);
 for(const [x,y,r] of fans){const f=G(g,x,y,z+.1);f.add(ring(r,r-1,.3,'#1d2021'));f.add(cyl(r*.36,.3,'#1d2021'));for(let i=0;i<7;i++){const a=i*PI*2/7,o=box(r*.62,.8,.25,'#1d2021');o.rotation.z=a+.35;put(f,o,Math.cos(a)*r*.66,Math.sin(a)*r*.66,.05)}}return g};
const slotGrid=(u0,du,n,y0,y1,sg)=>{const o=[];for(let i=0;i<n;i++){const off=i%2?3.6:0;for(let y=y1-3.2-off;y>y0+2;y-=7.2)o.push([sg*(u0+i*du),y,5.9]);if(off)o.push([sg*(u0+i*du),y1-1.55,3])}return o};
const focal=(p,x)=>{const g=G(p);put(g,ink(new T.RingGeometry(1.25*S,1.6*S,24)),x,0,.08);line(g,[[x,3.2],[x,-3.2]],.32);line(g,[[x-1.4,0],[x+1.4,0]],.3);put(g,box(5,8,.02,bd),x,0,-.03);pt('focal',g,{at:[x*S,0,0]})};


/* white line of a rounded rectangle; canvas with slanted stripes inside a polygon (mm) */
const rlin=(p,x,y,w,h,r,lw=.4,z=.1,c=INK)=>{const mk=(P,w,h,r)=>{const a=x-w/2,b=x+w/2,d=y-h/2,e=y+h/2,q=S;P.moveTo((a+r)*q,d*q);P.lineTo((b-r)*q,d*q);P.absarc((b-r)*q,(d+r)*q,r*q,-PI/2,0);P.lineTo(b*q,(e-r)*q);P.absarc((b-r)*q,(e-r)*q,r*q,0,PI/2);P.lineTo((a+r)*q,e*q);P.absarc((a+r)*q,(e-r)*q,r*q,PI/2,PI);P.lineTo(a*q,(d+r)*q);P.absarc((a+r)*q,(d+r)*q,r*q,PI,PI*1.5);return P};const s=mk(new T.Shape,w,h,r);s.holes.push(mk(new T.Path,w-2*lw,h-2*lw,Math.max(.1,r-lw)));return put(p,ink(new T.ShapeGeometry(s,8),c),0,0,z)};
const hatch=(p,pts,o={})=>{const X=pts.map(q=>q[0]),Y=pts.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),q=Math.min(24,1400/(x1-x0)),c=document.createElement('canvas');c.width=Math.ceil((x1-x0)*q);c.height=Math.ceil((y1-y0)*q);const g=c.getContext('2d'),A=x=>(x-x0)*q,B=y=>(y1-y)*q,H=c.height;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(A(x),B(y)):g.moveTo(A(x),B(y)));g.closePath();g.save();g.clip();g.fillStyle='#0c0d0e';g.fillRect(0,0,c.width,H);g.strokeStyle='#e4e6e6';g.lineWidth=(o.w||1.6)*q;const d=(o.d||3.5)*q,sg=o.back?-1:1;for(let x=-H;x<c.width+H;x+=d){g.beginPath();g.moveTo(sg>0?x:x+H,H);g.lineTo(sg>0?x+H:x,0);g.stroke()}g.fillStyle='#0c0d0e';o.cut&&o.cut(g,A,B,q);g.restore();if(o.edge){g.strokeStyle='#e4e6e6';g.lineWidth=o.edge*q*2;g.lineJoin='round';g.save();g.clip();g.stroke();g.restore()}o.over&&o.over(g,A,B,q);const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.PlaneGeometry((x1-x0)*S,(y1-y0)*S),new T.MeshBasicMaterial({map:t,alphaTest:.5,toneMapped:false}));m.userData.ink=1;return put(p,m,(x0+x1)/2,(y0+y1)/2,o.z||.06)};
const word=(p,s,h,w,x,y,z=.1,a=0,o={})=>{const t=txt(s,h,{w:600,...o});t.scale.x*=w/(t.geometry.parameters.width*t.scale.x/S);return put(p,rot(t,a),x,y,z)};
const axY=o=>{o.rotation.x=-PI/2;return o};
const ribs=(p,x,w,y1,n,d=3.75)=>{for(let i=0;i<n;i++)put(p,rb(w,2.1,.3,1,key,.12),x,y1-i*d,0)};
const pz=3;
/* ================= right side: power, antenna, REC and air intake ================= */
{const X=u=>-u;for(const y of [40,-40]){pt('sholes',hole(R,X(7.5),y,2),{n:[0,0,1]});put(R,txt('M4',1.7,{w:700}),X(9.4),y>0?35.2:-35.2,.1)}
 R.add(plate([[X(11.6),-40],[X(13),-41.4],[X(93.6),-41.4],[X(93.6),41.4],[X(13),41.4],[X(11.6),40]],pz,blk,.8));const P=G(R,0,0,pz);
 for(const u of [14.7,89.6])for(const y of [38.2,-38.2])scr(P,X(u),y,.02,1.9);focal(P,X(22.4));for(const o of P.children)if(o===P.children.at(-1))o.position.y=37*S;
 ribs(P,X(18.9),11.4,32,17);put(P,rb(9.4,2.1,.3,1,key,.12),X(24.8),-36,0);
 {const g=grille(P,slotGrid(33.9,2.98,9,-28.6,28.6,-1),X(60),X(31.7),-29.4,29.4,.1,-1,[[X(46),14,13],[X(46),-14,13]]);pt('intake',g,{at:[X(46)*S,0,.2]})}
 /* power */
 {k.led.power=pt('pled',put(P,cyl(1.4,.35,'#0b5a18'),X(88.6),32,.02));put(P,ring(1.9,1.4,.2,bd),X(88.6),32,0);glow(k.led.power);put(P,txt('ON',1.9,{w:700}),X(84.6),32,.1);
  const g=G(P,X(86.8),22.6,0);g.add(rb(9.6,15,.5,1.6,bd,.2));put(g,rb(6,11.4,.2,2.8,dk,.05),0,0,.45);const n=G(g,0,-.6,.5);n.add(rb(4.8,7.6,1.5,2.3,key,.4));put(n,ink(new T.RingGeometry(1.05*S,1.35*S,20,1,PI*.62,PI*1.76)),0,-1,1.56);line(n,[[0,-.7],[0,.6]],.3,1.56);line(n,[[-1.1,1.6],[0,2.9],[1.1,1.6],[-1.1,1.6]],.22,1.56);pt('power',g);put(P,txt('OFF',1.9,{w:700}),X(84.6),12.2,.1)}
 word(P,'KOMODO 6K',3.5,25,X(88.2),-7.4,.1,-PI/2);
 for(let i=0;i<9;i++)put(P,rb(i<2?15:11.6,2.1,.3,1,key,.12),X(i<2?74:73),36.4-i*3.75,0);for(const [u,y,w] of [[81.5,-31.4,8],[82,-36,11.6]])put(P,rb(w,2.1,.3,1,key,.12),X(u),y,0);
 /* antenna: axis 54.5 mm beside the lens axis, 72.5 mm behind the front */
 {const g=G(R,X(72.5),0,0),sh=(w,yt,ym,yb,z)=>{const o=[[-w,yt,z],[w,yt,z]];for(let i=0;i<=16;i++){const a=-i/16*PI;o.push([w*Math.cos(a),ym+(ym-yb)*Math.sin(a),z])}return o};
  g.add(solid([sh(12,.8,-16,-30.4,pz-.1),sh(12,.8,-16,-30.4,pz+1),sh(10.4,.8,-15,-28.6,pz+2.2),sh(7.4,.8,-13,-24.6,8),sh(5.6,.8,-12,-20,11.6),sh(3.2,.6,-11,-16.4,13.1)],blk,.55));
  put(g,axY(cyl(6.25,3.4,blk)),0,.8,6.87);put(g,box(12.5,3.4,5,blk),0,2.5,4.4);put(g,axY(cyl(3.2,3,gold)),0,4,6.87);pt('antport',put(g,axY(ring(4.4,3.2,.5,gold)),0,4.2,6.87));
  {const w=G(g,0,-7.4,13.2);for(const r of [1,1.9,2.8])put(w,ink(new T.RingGeometry(r*S,(r+.4)*S,16,1,PI/4,PI/2)),0,-1.2,0);dot(w,0,-1,.4,0)}
  const a=G(R,X(72.5),0,6.87);put(a,axY(cyl(3.1,9,gold)),0,4.6,0);put(a,axY(cyl(4.4,6.2,gold,{seg:6})),0,6.2,0);put(a,axY(cyl(3.7,18.2,bd,{top:3.5})),0,13.4,0);for(const y of [22.6,24.6])put(a,axY(ring(3.75,3.4,.35,dk)),0,y,0);pt('antenna',a);k.extra('ant',a)}
 /* REC */
 {const g=G(P,X(65.4),-33.6,0);g.add(ring(7.6,5.4,.7,bd));g.add(cyl(5.4,.3,dk));pt('rec',put(g,cyl(4.7,2.4,red,{top:4.4}),0,0,.2),{press:.05});put(P,cyl(2.2,2,bd),X(65.4),-26.4,0);k.led.rec=pt('recled',put(P,cyl(1.5,2.3,'#2a2c2e'),X(65.4),-26.4,.05));put(P,txt('REC',3.4,{w:600}),X(53.7),-36.8,.1)}}

/* ================= left side: jacks, card and air exhaust ================= */
{for(const y of [40,-40]){pt('sholes',hole(L,7.5,y,2),{n:[0,0,1]});put(L,txt('M4',1.7,{w:700}),9.4,y>0?35.2:-35.2,.1)}
 L.add(plate([[11.6,-40],[13,-41.4],[93.6,-41.4],[93.6,41.4],[13,41.4],[11.6,40]],pz,blk,.8));const P=G(L,0,0,pz);for(const u of [14.6,89.4])for(const y of [38.2,-38.2])scr(P,u,y,.02,1.9);focal(P,22.3);P.children.at(-1).position.y=37*S;
 ribs(P,19.5,10.8,32.2,16);
 {const g=G(P,21.3,-30.6,0);g.add(cyl(5,.25,bd));for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)+Math.abs(j)<4)put(g,cyl(.62,.08,'#000000',{seg:12}),i*1.7,j*1.7,.24);pt('speaker',g)}
 put(P,outline('RED',26,7,14),44.2,30.4,.12);
 {const g=grille(P,slotGrid(33.1,3.18,8,-25.2,25,1),31.4,57,-25.7,25.4,.1,1,[[44.2,12.4,12],[44.2,-12.6,12]]);pt('exhaust',g,{at:[44*S,0,.2]});rlin(P,44.2,-.15,26.2,51.6,1.8,.45,1.28)}
 word(P,'EXHAUST: DO NOT OBSTRUCT',1.7,33,29.4,-1.4,.1,PI/2);
 /* door of the card slot */
 {const g=G(P,75,4.1,.05);put(g,frame(28.4,60.4,.3,.9,1,bd),0,0,0);const d=G(g);d.add(rb(26.8,59,1.1,1,blk,.3));for(let i=0;i<16;i++)if(i<6||i>8)put(d,rb(21.6,2.1,.3,1,key,.12),-2,27.8-i*3.75,1);put(d,box(.35,58,.1,bd),10.4,0,1.06);line(d,[[2,2.4],[6,.2],[2,-2],[3,.2],[2,2.4]],.22,1.14,'#33383a');
  const l=G(d,-5.2,.2,1);l.add(rb(6.4,12.2,.4,1.1,bd,.15));line(l,[[-.6,4.4],[1.5,4.4],[1.5,2.6],[.9,1.8],[.9,-1.8],[1.5,-2.6],[1.5,-4.4],[-.6,-4.4]],.42,.5,'#4c5254');pt('latch',l,{press:.03});pt('door',d);k.extra('open',d,true);
  const o=G(g);o.add(rb(26.8,59,.2,1,dk,.05));put(o,rb(6,46,.5,1,bd,.15),-3,0,.15);put(o,rb(4.2,43.6,.2,.5,'#000000',.02),-3,0,.6);pt('slot',o,{zoom:6});k.extra('open',o);pt('card',put(o,rb(3.6,42.8,1.4,.4,'#25282a',.15),-3,0,.1),{zoom:6});put(o,rb(2.6,5,.9,.5,key,.2),3.4,18,.15)}
 /* jacks */
 for(const [u,id] of [[36.8,'micin'],[48.9,'phones']]){const g=G(P,u,-35.6,0);g.add(ring(4.4,3.4,.3,bd));g.add(ring(3.4,1.9,1,nik));put(g,cyl(1.9,.15,dk),0,0,.05);put(g,ring(1.95,1.75,.4,gold),0,0,.05);pt(id,g);const s=id=='micin'?-1:1;rlin(P,u+s*2.1,-35.6,9.6,7.6,1.2,.28,.05)}
 {const m=G(P,31.6,-35,.1);put(m,box(3,4.6,.02,flat('#101112')),0,0,-.02);rlin(m,0,.6,1.5,2.7,.75,.75,.02);line(m,[[-1.3,.3],[-1.1,-.9],[0,-1.4],[1.1,-.9],[1.3,.3]],.25,.02);line(m,[[0,-1.4],[0,-2.2]],.25,.02);const h=G(P,54.2,-35.4,.1);put(h,box(3.6,4.4,.02,flat('#101112')),0,0,-.02);put(h,ink(new T.RingGeometry(1.35*S,1.65*S,18,1,0,PI)),0,0,.02);for(const s of [-1,1])put(h,ink(new T.PlaneGeometry(.8*S,1.7*S)),s*1.45,-.7,.02)}
 k.led.cf=pt('cfled',put(P,cyl(1.5,.4,'#0b5a18'),66.2,-36,.02));put(P,ring(2,1.5,.25,bd),66.2,-36,0);put(P,txt('CFast',1.7,{w:700}),71.4,-36,.1)}

/* ================= rear ================= */
{const o0=[[-42,47.6],[42,47.6],[47.6,42],[47.6,39],[50.6,35.6],[50.6,-31],[47.6,-34.6],[47.6,-43],[43.4,-47.6],[-43.4,-47.6],[-47.6,-43],[-47.6,-34.6],[-50.6,-31],[-50.6,35.6],[-47.6,39],[-47.6,42]],ro=(f,u)=>o0.map(([x,y])=>[x-Math.sign(x)*f,y,-u]);cam.add(solid([ro(0,93.6),ro(0,95.1),ro(3,97)],blk));
 /* raised rim around the two battery bays; u 97 to 100.25 */
 const h=3.25,W=(q,d=h,m=blk,b=.5)=>plate(q,d,m,b);
 for(const s of [-1,1]){const g=F(E,0,42.4,0,[1,0,0],[0,0,1]);g.add(plate([[s*41,-.2],[s*41,h],[s*42.3,h],[s*47.6,-.02],[s*47.6,-.2]],85.6,blk,.2));E.add(W([[s*39.4,47],[s*42,47],[s*42.6,46.4],[s*42.6,-46.6],[s*42,-47],[s*39.4,-47]]))}
 E.add(W([[-41.6,-24.6],[41.6,-24.6],[41.6,-47],[-41.6,-47]]));
 for(const s of [-1,1]){const g=G(E);g.add(plate([[s*4.4,47.2],[s*38.6,47.2],[s*38.6,-24.6],[s*4.4,-24.6]],.5,bd,.1));g.add(plate([[s*(s<0?35.4:34.6),46.8],[s*7.4,46.8],[s*7.4,-10.8],[s*35.4,-10.8]],.7,tp,.1));
  put(g,rb(5.8,40,1.7,.5,steel,.4),s*21.5,18.4,.4);put(g,ring(1,.7,.2,steel),s*21.5,41.4,.7);
  for(const y of [37.3,15.3,-6.7])for(const x of [12.9,30.2]){put(g,ink(new T.ShapeGeometry(k.shape([[-2.9,2.6],[0,.9],[2.9,2.6],[0,-3.2]].map(([a,b])=>[a*S,b*S])))),s*x,y,.78);const t=ink(new T.ShapeGeometry(k.shape([[-1,.8],[0,.2],[1,.8],[0,-1.3]].map(([a,b])=>[a*S,b*S]))),'#0c0d0e');put(g,t,s*x,y,.8)}pt('battery',g,{at:[s*21.5*S,20*S,.1]});
  for(const [y,q] of [[34.6,9.6],[8.4,20]])for(const x of [39.8,5])put(E,rb(3,q,2.6,.6,blk,.3),s*x,y,0);
  const c=G(E,s*21.5,-17,0);c.add(rb(34.6,9.8,1.6,1,'#101213',.3));for(const [x,y] of [[-16,2],[-16,-.7],[-10.9,-2.9],[-6.1,-2.9],[9.4,-2.9],[16.3,2],[16.3,-.7]]){put(c,cyl(.75,.15,dk),x,y,1.55);put(c,cyl(.5,.5,gold),x,y,1.55)}pt('bcont',c)}
 E.add(W([[-2.4,47],[2.4,47],[2.4,-25],[-2.4,-25]],h,blk,.5));
 /* battery release, both sides */
 for(const s of [-1,1]){const g=F(E,s*46.2,.2,.86,[.853,0,-s*.522],[0,1,0]);hatch(g,[[s*4.9,20.8],[s*.9,20.8],[-s*4.7,11.6],[-s*4.7,-11.6],[s*.9,-20.8],[s*4.9,-20.8]],{d:3.4,w:1.6,back:s>0,edge:.35,z:.1});
  const b=G(g,0,0,-1);b.add(rb(8,20.6,4.2,1,red,.6));put(b,rot(txt('EJECT',2.8,{w:700,color:'#4a0504'}),s*PI/2),0,0,4.24);for(const y of [-7.8,7.8])tri(b,0,y,1.2,y>0?PI/2:-PI/2,4.24,'#4a0504');put(E,rb(2.6,5,1.6,.4,red,.2),s*39.9,.6,1.8);pt('eject',b,{press:.04})}
 /* connectors */
 const C=G(E,0,0,h);hatch(C,[[-41,-26.3],[41,-26.3],[41,-39.6],[-41,-39.6]],{d:4,w:2,cut:(g,A,B,q)=>{for(const [x,r] of [[-29.3,7.2],[-8,8.6],[32,7.2]]){g.beginPath();g.arc(A(x),B(-36),r*q,0,7);g.fill()}for(const [x,y,w,t] of [[-29.3,-27.9,7,3.2],[4,-36,6.8,4],[32,-27.9,9.4,3.2],[39.5,-30.4,3.6,3.6]])g.fillRect(A(x-w/2),B(y+t/2),w*q,t*q)}});
 for(const [s,x,y,w,t,hh] of [['EXT',-29.3,-27.9,6.4,2.8,1.8],['SDI',4,-36,6.2,3.6,2.4],['DC-IN',32,-27.9,8.8,2.8,1.8]]){rlin(C,x,y,w,t,.6,.22,.1);word(C,s,hh,w-1.6,x,y,.1)}
 {const g=G(C,-8,-36);g.add(ring(8.2,5.6,.6,bd));g.add(cyl(5.8,.6,bd));put(g,ring(4.85,3.6,4.98,nik),0,0,0);put(g,cyl(3.6,3,'#d8d2c0'),0,0,0);put(g,ring(2.2,1.7,1.4,nik),0,0,3);put(g,cyl(.6,1.8,gold),0,0,3);for(const s of [-1,1]){const l=cyl(1,1.4,nik);l.rotation.x=s*-PI/2;put(g,l,0,s*4.6,3.4)}pt('sdi',g)}
 const odu=(id,a,y,r,n)=>{const g=G(C,a,y);g.add(ring(r+1.8,r,.5,bd));g.add(ring(r,r*.74,1.5,nik));g.add(cyl(r*.74,.3,dk));put(g,cyl(r*.52,1,'#6a5a33'),0,0,0);for(let i=0;i<n;i++){const c=n>6&&i==n-1,q=n==2?i*PI:i/8*PI*2+.4;put(g,cyl(r*(n==2?.09:.07),.4,gold,{seg:10}),c?0:Math.cos(q)*r*(n==2?.2:.34),c?0:Math.sin(q)*r*(n==2?.2:.34),1)}for(const q of [0,1.4,-1.4])put(g,box(r*.16,r*.2,1.4,nik),Math.sin(q)*r*.66,Math.cos(q)*r*.66,0);pt(id,g)};odu('ext',-29.3,-36,5.2,9);odu('dcin',32,-36,5.2,2);
 k.led.dc=pt('dcled',put(C,cyl(1.4,.45,'#0b5a18'),39.5,-30.4,.05));put(C,ring(1.9,1.4,.3,bd),39.5,-30.4,0);glow(k.led.dc)}

/* ================= top ================= */
{/* x = -X, y = -u: as you see it from behind the camera */
 hatch(U,[[-41,-1.4],[41,-1.4],[41,-18.8],[-41,-18.8]],{d:4,w:2,cut:(g,A,B,q)=>{g.fillRect(A(-16.6),B(0),33.2*q,8*q);for(const s of [-1,1]){g.fillRect(A(s*34.4-4.2),B(-13.4),8.4*q,3.4*q);for(const [x,u] of [[25,13],[35,7.5]]){g.beginPath();g.arc(A(s*x),B(-u),4.7*q,0,7);g.fill()}g.beginPath();g.arc(A(s*15.9),B(-13),2.2*q,0,7);g.fill()}},over:(g,A,B,q)=>{g.lineJoin='round';g.strokeStyle='#e4e6e6';g.lineWidth=.35*q;g.font=`900 ${6.6*q}px "Arial Black",Arial`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText('RED').width;g.save();g.translate(A(0),B(-4.9));g.scale(25*q/m,1);g.strokeText('RED',0,0);g.restore();g.fillStyle='#e4e6e6';g.font=`700 ${2.4*q}px Arial`;for(const s of [-1,1])g.fillText('1/4-20',A(s*34.4),B(-15),7.6*q)}});
 for(const s of [-1,1]){pt('tholes',hole(U,s*25,-13,3.2,brass),{n:[0,0,1]});pt('tholes',hole(U,s*35,-7.5,3.2,brass),{n:[0,0,1]});put(U,cyl(1.3,.15,dk),s*15.9,-13,.05)}
 {const g=G(U,0,-13,0);g.add(plate([[-12,0],[-9.6,-4.2],[9.6,-4.2],[12,0],[9.6,4.2],[-9.6,4.2]],.4,steel,.1));g.add(plate([[-11.4,0],[-9.2,-3.7],[9.2,-3.7],[11.4,0],[9.2,3.7],[-9.2,3.7]],.5,dk,.05));for(let i=0;i<14;i++)for(const y of [-2.6,0,2.6])if(y||i%13)put(g,cyl(.42,.2,gold,{seg:10}),-8.45+i*1.3,y,.48);for(const s of [-1,1])put(g,cyl(.8,.25,gold),s*9.8,0,.48);pt('topport',g)}
 line(U,[[-47,-19.6],[47,-19.6]],.3,.03,'#000');line(U,[[-47,-93],[47,-93]],.3,.03,'#000');const P=G(U,0,0,.1);put(U,box(83,73,.1,tp),0,-56.3,0);for(const x of [39.4,-39.4])for(const u of [23.9,89.5])scr(P,x,-u,.02,1.9);
 {const g=G(P,-4.9,-56.2,0);g.add(rb(60.2,66.8,.5,1.4,blkf,.15));const s=k.screen(52*S,52*S,960,(c,w,h,st)=>{if(!k.lcdL){k.lcdL=RedTouch(KO);k.lcd0=k.lcdL.start()}let q=k.lcd0;if(st&&st.lcd)try{q=JSON.parse(st.lcd)}catch(e){}k.lcdL.draw(c,w,h,q);const f=(p,m,c1)=>{if(p)p.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.material.color){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive&&o.material.emissive.set(m=='#000'?c1:m).convertSRGBToLinear()}})};const D=k.led,z=st||{};f(D.tally,z.rec&&z.tally!=0?'#e01b10':'#000','#2a0605');f(D.rec,z.rec?'#e01b10':z.med===0?'#000':'#17a02c','#2a2c2e');f(D.cf,z.med===0?'#000':z.rec?'#e01b10':'#17a02c','#2a2c2e')});put(g,s,0,1.6,.54);pt('lcd',g,{zoom:6})}
 const kb=(id,u,a,b)=>{const g=G(P,33.7,-u,0);g.add(rb(12.6,9.4,.15,1.2,bd,.05));const n=G(g,0,0,.1);n.add(rb(8.6,5.8,.7,1,key,.25));if(a.length>1)word(n,a,2.2,a=='MENU'?6.8:5,0,0,.76,0,{w:700});else{const q=a=='p'?[[-1.4,1.6],[2,0],[-1.4,-1.6]]:[[-2,-1.6],[0,2],[2,-1.6],[0,-.5]].map(([x,y])=>[x,y*(a=='u'?1:-1)]);put(n,ink(new T.ShapeGeometry(k.shape(q.map(([x,y])=>[x*S,y*S])))),0,0,.76)}if(b)put(g,txt(b,1.8,{w:600}),0,-4.4,.2);pt(id,n,{press:.04,zoom:5})};
 kb('kmenu',32.2,'MENU','BACK');kb('kup',44.2,'u');kb('kdown',57,'d');kb('ksel',68.6,'SEL','FN');kb('kplay',80.7,'p');
 rlin(P,33.7,-50.6,14.6,24.2,1.4,.3,.2);for(const s of [-1,1])line(P,[[33.7+s*7,-50.6],[33.7+s*4,-50.6]],.3,.2);pt('klock',put(P,txt('LOCK',1.8,{w:600}),33.7,-50.6,.2),{zoom:4})}

/* ================= bottom: B x = u, y = X ================= */
{const P=B;for(const u of [23.5,89.2])for(const x of [39.2,-39.2])scr(P,u,x,.02,1.9);line(P,[[19.6,47],[19.6,-47]],.3,.03,'#000');line(P,[[93,47],[93,-47]],.3,.03,'#000');
 {const q=[];for(let i=0;i<=20;i++){const a=PI*.62+i/20*PI*.76;q.push([35+8*Math.cos(a),8*Math.sin(a)])}for(let i=0;i<=20;i++){const a=-PI*.64+i/20*PI*1.28;q.push([47.5+9.4*Math.cos(a),9.4*Math.sin(a)])}hatch(P,q,{d:4,w:2,edge:.3,cut:(g,A,B,s)=>{for(const [u,r] of [[35,4.8],[47.5,6.2]]){g.beginPath();g.arc(A(u),B(0),r*s,0,7);g.fill()}}})}
 pt('b14',hole(P,35,0),{n:[0,0,1]});pt('b38',hole(P,47.5,0,4.6),{n:[0,0,1]});put(P,rot(txt('1/4-20',2.2,{w:600}),PI/2),23.4,0,.1);for(const s of [-1,1]){line(P,[[27.4,s*8],[25,s*8],[23.4,s*8],[23.4,s*5]],.3);line(P,[[54.4,s*8],[56.4,s*9.4],[60.4,s*9.4],[60.4,s*5]],.3)}put(P,rot(txt('3/8-16',2.2,{w:600}),PI/2),60.4,0,.1);put(P,txt('12.5MM',1.9,{w:600}),41.2,16.4,.1);line(P,[[35,9.6],[35,16.4],[36.6,16.4]],.3);line(P,[[47.5,11],[47.5,16.4],[45.8,16.4]],.3);
 for(const s of [-1,1]){const g=G(P,30.7,s*30.8,0);const q=[];for(let i=0;i<10;i++){const a=i*PI/5+PI,r=i%2?1.7:4.2;q.push([Math.cos(a)*r,Math.sin(a)*r])}put(g,rb(10,10,.06,1,bd,.02),0,0,-.02);g.add(plate(q,.12,dk,.02));line(g,[...q,q[0]],.4,.16);pt('reg',g,{n:[0,0,1]})}
 {const g=G(P,78.4,15,0);g.add(rb(17.4,39.6,.1,1,'#050606',.02));put(g,rot(txt('KOMODO™ 6K',3,{w:900}),PI/2),-5.6,0,.14)}
 {const g=G(P),q=[[47.4,-36.6],[48.4,-34.6],[51.6,-31.8],[51.6,-13],[52.6,-12],[63.4,-12],[66,-8.4],[68.4,-7.4],[70.6,-8.4],[71.2,-10.6],[70,-12.6],[67.2,-14.8],[67.2,-38.4],[66,-39.6],[49.4,-39.6],[47.6,-38.4]];g.add(plate(q,.3,blk,.1));line(g,[...q,q[0]],.25,.34,'#3a3f41');scr(g,49.8,-36.9,.3,1.5);scr(g,68.6,-10,.3,1.5);pt('service',g,{at:[59*S,-25*S,0]})}}
};
