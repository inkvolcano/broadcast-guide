/* RED KOMODO-X: 3D model. Sizes in mm from the mechanical drawings in the operation guide 955-0218 (PDF p. 251-256). Colours and labels follow the photos on p. 12-22.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front of the body.
   Front is +z, the side with the power switch is at -x. */
window.KX_BUILD=k=>{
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
const FR=F(cam,0,0,0,[1,0,0],[0,1,0]),R=F(cam,-47.63,0,0,[0,0,1],[0,1,0]),L=F(cam,47.63,0,0,[0,0,-1],[0,1,0]),U=F(cam,0,47.63,0,[-1,0,0],[0,0,1]),B=F(cam,0,-47.63,0,[0,0,-1],[1,0,0]),E=F(cam,0,0,-115,[-1,0,0],[0,1,0]);
/* local axes: R x = -u; L x = u; U x = -X, y = -u (so that the words read from behind the camera); B x = u, y = X; E x = -X */
const pt=(id,o,x)=>k.part(id,o,x);
/* threaded hole and socket screw, flush with the face */
const hole=(p,x,y,r=3.2,c=nik)=>{const g=G(p,x,y,0);g.add(ring(r+1,r,.35,c));put(g,cyl(r,.12,dk),0,0,0);for(const q of [r*.9,r*.8])put(g,ring(q,q-.12,.16,'#3b3e40'),0,0,.05);return g},scr=(p,x,y,z=0,r=2.4)=>{const g=G(p,x,y,z);g.add(ring(r+.7,r,.12,bd));g.add(cyl(r,.3,steel));put(g,cyl(r*.5,.08,dk,{seg:6}),0,0,.28);return g};

/* ================= body ================= */
/* the front 13 mm have a round opening for the lens */
{const q=rr(-47.6,47.6,-47.63,47.63,5.5,0),s=k.shape(q.map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27.2*S,0,PI*2,true);s.holes.push(c);put(cam,k.mesh(new T.ExtrudeGeometry(s,{depth:13*S,bevelEnabled:false,curveSegments:40}),blk),0,0,-22)}
cam.add(solid([rr(-47.6,47.6,-47.63,47.63,5.5,22),rr(-47.6,47.6,-47.63,47.63,5.5,111),rr(-46.6,46.6,-46.9,46.9,5.5,114),rr(-45.4,45.4,-46,46,5,115)],blk));
/* wedge-shaped bars across the top and the bottom of the front */
for(const s of [1,-1]){const lip=(x,y0,top,u)=>{const r=5,o=[[-x,y0*s,-u]];for(let i=0;i<=6;i++){const a=PI-i/6*PI/2;o.push([-x+r+r*Math.cos(a),s*(top-r+r*Math.sin(a)),-u])}for(let i=0;i<=6;i++){const a=PI/2-i/6*PI/2;o.push([x-r+r*Math.cos(a),s*(top-r+r*Math.sin(a)),-u])}o.push([x,y0*s,-u]);return o};
 cam.add(solid([lip(46.6,41.4,46.8,0),lip(47.6,41,47.63,1),lip(47.6,35,47.63,9),lip(47.6,35,47.63,12)],blk,.93));
 for(const x of [-25,-15,-5.2,5.2,15,25]){const g=F(cam,x,s*38.6,-4.6,[1,0,0],[0,s*.66,.75]);put(g,rb(7.4,5.2,.5,1,bd,.2),0,0,-.28)}}
/* thin rims at both sides of the front */
for(const s of [-1,1])cam.add(solid([rr(s>0?44.6:-46.4,s>0?46.4:-44.6,-36.5,36.5,.8,7.6),rr(s>0?44.2:-47.4,s>0?47.4:-44.2,-37,37,.8,9.6)],blk));
/* name, front */
{const w=(s,mm,y,h)=>{const t=txt(s,h,{w:900});t.scale.x*=mm/(t.geometry.parameters.width*t.scale.x/S);put(FR,t,0,y,.12)};w('RED DIGITAL CINEMA',72,44.6,4.2);w('KOMODO-X',21,-44.7,3.6)}

/* ================= front ================= */
{const Q=G(FR,0,0,-8.6),h=2.6;
 {const w=43.4,sh=k.shape([[-w,-31],[-w+4,-35],[w-4,-35],[w,-31],[w,31],[w-4,35],[-w+4,35],[-w,31]].map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27*S,0,PI*2,true);sh.holes.push(c);Q.add(k.ext(sh,h*S,blk,.3*S))}
 for(const q of [[[-41.2,32.8],[-38.2,32.8],[-29.6,25.7],[-29.6,22.7],[-35.4,11.5],[-37.4,1.4],[-41.2,1.4]],[[-35.9,34.2],[-18.7,34.2],[-19.4,32.8],[-28.2,26.9],[-29.3,26.9]],[[35.9,34.2],[18.7,34.2],[19.4,32.8],[28.2,26.9],[29.3,26.9]],[[41,32.8],[38.2,32.8],[29.7,25.7],[29.7,22.4],[35.6,13],[39,9],[41,9]],[[41,-9],[38,-10],[35.6,-12.5],[30,-23.2],[38.7,-32.3],[41,-32.9]],[[-41.2,-4.5],[-37.5,-4.8],[-36.8,-11],[-41.2,-15]]])put(Q,plate(q,.25,bd,.05),0,0,h);
 const Z=G(Q,0,0,h);
 {const g=G(Z,-32.9,-32,0);g.add(ring(7,5.4,1,blk));g.add(cyl(5.4,.3,dk));pt('frec',put(g,cyl(4.7,2.6,red,{top:4.3}),0,0,.2),{press:.04})}
 for(const [s,id] of [[-1,'micl'],[1,'micr']]){const g=G(Z,s*24.1,-32,0);g.add(ring(1.5,.7,.25,bd));g.add(cyl(.7,.12,'#000000'));pt(id,g,{zoom:4})}
 k.led={tally:pt('tally',put(Z,cyl(1.8,.5,'#3a0605'),31.7,-32,.05))};put(Z,ring(2.3,1.8,.3,bd),31.7,-32,0);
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
 /* locking ring with its lever */
 {const g=G(M);put(Z,ring(36.7,34.3,2.6,blk),0,0,0);put(g,ring(34.2,33.1,2.6,nik),0,0,-3.4);const l=G(g,0,0,-5.1);l.rotation.z=(207-270)*PI/180;l.add(plate([[-9,-34],[-7,-38.4],[-6.4,-45.6],[6.4,-46.6],[7,-38.4],[9,-34]],2.4,key,.4));for(let i=-5;i<=5;i++)put(l,box(.5,3.6,.4,steel),i*1.1,-44.6,2.4);pt('lock',g,{at:[-41*S,-20*S,.2]});
  /* words along the ring */
  const arc=(s,a,r,hh)=>[...s].forEach((c,i)=>{const t=txt(c,hh,{w:600}),q=a-(i-(s.length-1)/2)*.052;put(Z,rot(t,q-PI/2),Math.cos(q)*r,Math.sin(q)*r,2.72)});arc('LOCK',PI*.867,35.5,1.8);arc('UNLOCK',PI*1.045,35.5,1.8);const st=[];for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.7:1.8;st.push([Math.cos(a)*r*S*.65,Math.sin(a)*r*S*.65])}put(Z,ink(new T.ShapeGeometry(k.shape(st))),-31.6,-16.2,2.72)}
 /* body cap */
 {const g=G(M,0,0,.05);g.add(cyl(32.6,8.2,bd));for(let i=0;i<30;i++){const a=i/30*PI*2;put(g,cyl(2,8,bd,{seg:12}),Math.cos(a)*31.9,Math.sin(a)*31.9,0)}put(g,ring(25.6,24.6,.5,key),0,0,8);put(g,outline('RED',44,12,9),0,0,8.35);put(g,cyl(.9,.2,red),25.6,14.8,8.1);pt('cap',g);k.extra('cap',g)}}

/* ================= grille: a plate with upright slots, a fan behind it ================= */
const grille=(p,slots,u0,u1,y0,y1,z,sg,fans)=>{const g=G(p);const s=k.shape([[u0,y0],[u1,y0],[u1,y1],[u0,y1]].map(([x,y])=>[x*S,y*S]));for(const [x,y,h] of slots){const q=new T.Path,w=1.35*S,X=x*S,Y=y*S,H=(h/2-1.35)*S;q.moveTo(X-w,Y-H);q.lineTo(X-w,Y+H);q.absarc(X,Y+H,w,PI,0,true);q.lineTo(X+w,Y-H);q.absarc(X,Y-H,w,0,-PI,true);s.holes.push(q)}
 put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:1.1*S,bevelEnabled:false,curveSegments:5}),blk),0,0,z);put(g,box(u1-u0,y1-y0,.1,blkf),(u0+u1)/2,(y0+y1)/2,z+.01);
 for(const [x,y,r] of fans){const f=G(g,x,y,z+.1);f.add(ring(r,r-1,.3,'#1d2021'));f.add(cyl(r*.36,.3,'#1d2021'));for(let i=0;i<7;i++){const a=i*PI*2/7,o=box(r*.62,.8,.25,'#1d2021');o.rotation.z=a+.35;put(f,o,Math.cos(a)*r*.66,Math.sin(a)*r*.66,.05)}}return g};
const slotGrid=(u0,du,n,y0,y1,sg)=>{const o=[];for(let i=0;i<n;i++){const off=i%2?3.6:0;for(let y=y1-3.2-off;y>y0+2;y-=7.2)o.push([sg*(u0+i*du),y,5.9]);if(off)o.push([sg*(u0+i*du),y1-1.55,3])}return o};
const triS=(p,x,y,r,a,z)=>{const o=ink(new T.RingGeometry(r*.68*S,r*S,3,1));o.rotation.z=a;put(p,o,x,y,z);dot(p,x,y,r*.18,z)};
const focal=(p,x)=>{const g=G(p);put(g,ink(new T.RingGeometry(1.25*S,1.6*S,24)),x,0,.08);line(g,[[x,3.2],[x,-3.2]],.32);line(g,[[x-1.4,0],[x+1.4,0]],.3);put(g,box(5,8,.02,bd),x,0,-.03);pt('focal',g,{at:[x*S,0,0]})};

/* ================= right side: power, REC and exhaust ================= */
{const X=u=>-u,pz=2.6;for(const y of [40,-40]){pt('sholes',hole(R,X(7.5),y,2),{n:[0,0,1]});put(R,txt('M4',1.7,{w:700}),X(9),y>0?35.4:-35.4,.1)}
 for(const [u,y] of [[89.2,31.7],[14.8,38],[89.2,-38],[14.8,-38]])scr(R,X(u),y,u>50?pz:.02,1.9);line(R,[[X(11),41.4],[X(94.6),41.4],[X(94.6),-41.4],[X(11),-41.4],[X(11),41.4]],.25,.04,'#2e3234');focal(R,X(20.9));
 R.add(plate([[X(27.5),-37],[X(29),-38.4],[X(93),-40],[X(94),-39],[X(94),39],[X(93),40],[X(29),38.4],[X(27.5),37]],pz,blk,.9));
 const P=G(R,0,0,pz);
 {const g=grille(P,slotGrid(34,4.07,8,-34.2,34.4,-1),X(65),X(31.7),-34.4,34.6,0,-1,[[X(48.5),17.5,15.5],[X(48.5),-17.5,15.5]]);pt('exhaust',g,{at:[X(48)*S,0,.2]})}
 {const g=G(R,X(24.2),0,.1);g.add(rot(txt('EXHAUST: DO NOT OBSTRUCT!',2.7,{w:600}),-PI/2));const t=g.children[0];t.scale.x*=58/(t.geometry.parameters.width*t.scale.x/S);line(g,[[-1.3,31.5],[.6,31.5],[.6,30]],.35);line(g,[[-1.3,-31.5],[.6,-31.5],[.6,-30]],.35)}
 /* power switch */
 {const g=G(P,X(74.4),24.6,0);g.add(rb(11.4,16.2,.7,4,bd,.3));put(g,rb(7,12,.2,3.4,dk,.05),0,0,.6);const n=G(g,0,1.8,.7);n.add(cyl(3.2,2.2,key,{top:2.9}));put(n,ink(new T.RingGeometry(1.1*S,1.45*S,20,1,PI*.62,PI*1.76)),0,0,2.26);line(n,[[0,.4],[0,1.7]],.35,2.26);pt('power',g);put(P,txt('ON',1.9,{w:700}),X(82.7),26.6,.1);put(P,txt('OFF',1.9,{w:700}),X(82.9),17.4,.1);line(P,[[X(82.7),24.6],[X(82.7),19.4]],.3);tri(P,X(82.7),24.6,.75,PI/2);tri(P,X(82.7),19.4,.75,-PI/2);k.led.power=pt('pled',put(P,cyl(1.5,.35,'#0b5a18'),X(82.7),30.1,.02));put(P,ring(2,1.5,.2,bd),X(82.7),30.1,0);glow(k.led.power)}
 /* loudspeaker */
 {const g=G(P,X(80.1),.4,0);g.add(rb(12.4,17.6,.7,1.6,bd,.3));for(let i=-2;i<=2;i++)put(g,rb(1,13.2,.12,.45,dk,.02),i*1.9,0,.66);pt('speaker',g);const s=G(P,X(70.6),.6,.1);line(s,[[-2.4,8.4],[.6,8.4],[.6,3.4]],.35,0);line(s,[[-2.4,-8.4],[.6,-8.4],[.6,-3.4]],.35,0);put(s,ink(new T.ShapeGeometry(k.shape([[-1.4,.7],[-.5,.7],[.7,1.9],[.7,-1.9],[-.5,-.7],[-1.4,-.7]].map(([x,y])=>[x*S,y*S])))),-.4,0,.02);for(const r of [1.5,2.3,3.1])put(s,ink(new T.RingGeometry(r*S,(r+.32)*S,12,1,-.75,1.5)),-.1,0,.02)}
 /* REC */
 {k.led.rec=pt('recled',put(P,cyl(1.5,.35,'#2a2c2e'),X(80.3),-14.6,.02));put(P,ring(2,1.5,.2,bd),X(80.3),-14.6,0);put(P,txt('REC',3.7,{w:600}),X(73),-14.6,.1);const g=G(P,X(80.3),-25.4,0);g.add(ring(8.4,5.6,.7,bd));g.add(cyl(5.6,.3,dk));pt('rec',put(g,cyl(5,2.6,red,{top:4.7}),0,0,.2),{press:.05})}}

/* ================= left side: card, intake and battery release ================= */
{const pz=2.6;for(const y of [40,-40]){pt('sholes',hole(L,7.5,y,2),{n:[0,0,1]});put(L,txt('M4',1.7,{w:700}),9,y>0?35.4:-35.4,.1)}
 for(const [u,y] of [[14.3,37.7],[14.3,-37.7]])scr(L,u,y,.02,1.9);focal(L,21);line(L,[[19,41.4],[94.8,41.4],[94.8,-41.4],[19,-41.4],[19,41.4]],.25,.04,'#2e3234');
 L.add(plate([[25.6,-37],[27,-38.4],[96,-39.6],[97.4,-38],[97.4,38],[96,39.4],[27,39.4],[25.6,38]],pz,blk,.9));const P=G(L,0,0,pz);for(const [u,y] of [[89.5,36.6],[89.5,-36.6]])scr(P,u,y,.02,1.9);
 {const sl=slotGrid(33.8,4.07,6,-36,36,1);for(const [i,u] of [58.2,62.3].entries())for(const y of i?[33.5,28.8,-30,-34.5]:[34.4,29.4,-27.2,-33.6])sl.push([u,y,i?4:4.6]);const g=grille(P,sl,31.6,64.8,-36.2,36.2,0,1,[[47,17.5,14.4],[47,-17.5,14.4]]);pt('intake',g,{at:[44*S,0,.2]})}
 {const g=G(P,29.4,0,.1),t=rot(txt('INTAKE: DO NOT OBSTRUCT!',2,{w:600}),PI/2);t.scale.x*=36/(t.geometry.parameters.width*t.scale.x/S);g.add(t);line(g,[[1.4,34],[1.4,-34]].map(([x,y])=>[x+.5,y]),.3)}
 /* latch */
 {const g=G(P,78.2,30.6,0);g.add(rb(11.4,14,.35,1.4,bd,.1));put(g,txt('MEDIA',2,{w:700}),0,-4.8,.4);const b=G(g,0,2.2,.3);b.add(rb(9.6,5.6,1.3,.8,red,.3));for(const x of [-3,0,3])tri(b,x,-1.7,1,-PI/2,1.42,'#1a0504');pt('latch',b,{press:.03})}
 k.led.cf=pt('cfled',put(P,cyl(1.3,.35,'#0b5a18'),83.7,20.2,.02));put(P,ring(1.8,1.3,.2,bd),83.7,20.2,0);
 /* door */
 {const w=23,h=48.4,g=G(P,70.1,-1,.9);put(g,frame(w,h,.4,1,2,bd),0,0,0);const d=G(g);d.add(rb(w-2,h-2,1.1,1.8,blk,.35));for(const s of [1,-1])put(d,rb(5,4.4,.6,.7,bd,.2),-7.4,s*20,1);line(d,[[-8.6,16],[-7,17.4],[9,17.4]].map(([x,y])=>[x,y+3.4]),.25,1.15,'#4a4f51');put(d,rot(txt('WARNING',3.8,{w:900}),PI/2),2.3,0,1.16);for(const s of [1,-1])triS(d,2.3,s*17.6,1.9,PI/2+PI/2,1.16);{const t=rot(txt('UNMOUNT MEDIA BEFORE REMOVAL',1.7,{w:600}),PI/2);t.scale.x*=38/(t.geometry.parameters.width*t.scale.x/S);put(d,t,6.3,0,1.16)}pt('door',d);k.extra('open',d,true);
  const o=G(g);o.add(rb(w-2,h-2,.2,1.8,dk,.05));put(o,rb(6,33,.5,1,bd,.15),0,0,.15);put(o,rb(4.2,30.4,.2,.5,'#000000',.02),0,0,.6);pt('slot',o,{zoom:6});k.extra('open',o);pt('card',put(o,rb(3.8,29.6,1.4,.4,'#d9dcdc',.15),0,0,.1),{zoom:6})}
 /* EJECT for the battery */
 {const g=G(L,105.2,33,0);g.add(rb(16.6,21,1.6,2.4,bd,.5));const b=G(g,0,0,1);b.add(rb(12.4,18.6,2.4,1.8,red,.6));for(let i=-6;i<=6;i++)for(const a of [.72,-.72]){const o=box(.16,11,.1,'#5a0402');o.rotation.z=a;const y=i*1.35;if(Math.abs(y)<5.4)put(b,o,-1.2,y,2.4)}put(b,rot(txt('EJECT',2.6,{w:700}),PI/2),4.6,0,2.52);pt('eject',b,{press:.05})}}

/* ================= rear ================= */
{const V=G(E,-12,0,0);
 /* battery plate */
 {const g=G(V);g.add(plate([[-22,46.4],[22,46.4],[22,8],[18.4,4.2],[-18.4,4.2],[-22,8]],4.4,bd,.7));
  for(const s of [-1,1])put(g,plate([[s*19,45.4],[s*11.4,45.4],[s*4.4,16],[s*4.4,6.4],[s*17.4,6.4],[s*19,8.4]],1.2,blk,.4),0,0,4.2);put(g,rb(7.6,10,.3,.5,dk,.05),0,11.4,4.3);const b=plate([[2,37],[6.6,38],[5,29],[1,29.6]],2.6,red,.3);put(g,b,0,0,4.6);pt('vlock',g)}
 {const g=G(V);g.add(plate([[-24.6,-46],[-25.6,-43],[-25.4,-37],[-22,-35.4],[-21.4,-28],[-20,-22.6],[-17.6,-21.4],[-15,-22.4],[-13.4,-26.6],[13.4,-26.6],[15,-22.4],[17.6,-21.4],[20,-22.6],[21.4,-28],[22,-35.4],[25.4,-37],[25.6,-43],[24.6,-46]],1.6,bd,.4));put(g,rb(42.6,16.4,8.6,.8,blk,.5),0,-37.4,1);put(g,box(37.4,6,.1,dk),0,-33.2,9.62);for(const [x,s] of [[-16.6,'+'],[16.6,'−']]){const q=G(g,x,-33.2,9.7);put(q,txt(s,3,{w:600}),0,0,.02);rect(q,0,0,3.2,3.2,.02,INK,.25)}for(let i=-2;i<=2;i++)put(g,box(1,4.6,.12,gold),i*4.4,-33.2,9.64);for(const s of [-1,1]){scr(g,s*17.4,-25.4,1.6,1.9);scr(g,s*22.6,-38.8,1.6,1.9)}pt('bcont',g)}
 {const t=txt('RED',10.6,{w:900});t.scale.x*=42/(t.geometry.parameters.width*t.scale.x/S);put(V,t,0,-6.2,.12)}
 const ar=(p,x,y,a,q=1)=>{const o=ink(new T.ShapeGeometry(k.shape([[-3.4*q,2.4*q],[0,.9*q],[3.4*q,2.4*q],[0,-3.4*q]].map(([a,b])=>[a*S,b*S]))));put(p,rot(o,a),x,y,.12)};for(const s of [-1,1])ar(V,s*17.4,-16.4,0);for(const y of [38.4,33.6,28.8])ar(E,-43.4,y,-PI/2+PI,.55);
 /* connector housing */
 cam.add(solid([rr(-47.6,-27.4,-44,45.4,4,101),rr(-50.6,-26.8,-45.4,46.2,5,106),rr(-50.6,-26.8,-45.4,46.2,5,117),rr(-49.6,-27.6,-44.6,45.4,5,118.6)],blk));
 for(const [s,y,w] of [['USB',39,0],['SDI',19.6,8.4],['AUDIO',-7,6.4],['DC-IN',-29.2,0]]){const g=F(cam,-50.6,y,-110.6,[0,0,1],[0,1,0]);if(w)put(g,cyl(w,.8,blk,{top:w-.8}),-1,0,-.2);put(g,txt(s,s=='SDI'?3:2.2,{w:600}),0,0,w?.72:.12)}
 const C=G(E,0,0,3.6);
 const lab=(s,x,y,w,ht,hs)=>{const g=G(C,x,y,.04);rect(g,0,0,w,ht,.03,INK,.25);const t=txt(s,1.8,{w:700});if(s.length>5)t.scale.x*=.9;put(g,t,0,hs<0?-ht/2+1.5:ht/2-1.5,.04);for(let i=-1;i<4;i++){const lo=hs<0?-ht/2+2.9:-ht/2+.3,hi=hs<0?ht/2-.3:ht/2-2.9,a=hi-lo;let x0=-w/2+i*2.3+.3,y0=lo,x1=x0+a,y1=hi;if(x0<-w/2+.3){y0+=-w/2+.3-x0;x0=-w/2+.3}if(x1>w/2-.3){y1-=x1-w/2+.3;x1=w/2-.3}if(x1>x0+.4)line(g,[[x0,y0],[x1,y1]],.6,.04)}};
 lab('SDI',31.6,20.4,9.4,17,1);lab('AUDIO',32,-9,10,7.6,-1);lab('EXT',31.4,-18.8,9.2,11,1);lab('11-17V',31.4,-32.6,9.2,9.6,1);
 /* antenna */
 {const g=G(C,32.05,35.63);g.add(ring(5.6,4.6,.8,bd));g.add(cyl(4.6,.4,dk));put(g,cyl(3.1,3,gold),0,0,.2);pt('antport',g);const a=G(C,32.05,35.63);put(a,cyl(3.7,2.2,gold,{seg:6}),0,0,.6);put(a,cyl(5.3,8,bd,{top:5.1}),0,0,2.8);put(a,cyl(5.1,17.1,bd,{top:3.6}),0,0,10.8);pt('antenna',a);k.extra('ant',a);const w=G(C,36.6,42.6,.06);for(const r of [1,1.9,2.8])put(w,ink(new T.RingGeometry(r*S,(r+.4)*S,16,1,PI/4,PI/2)),0,-1.6,0);dot(w,0,-1.4,.4,0)}
 {const g=G(C,41.28,36.91);g.add(rb(4.4,10.6,.4,2,key,.1));const u=G(g,0,0,.3);u.add(k.usbc());u.rotation.z=PI/2;u.scale.setScalar(8.9*S/.36);pt('usbc',g);put(C,ring(1.1,.7,.3,steel),48,36.9,0);put(C,cyl(.7,.1,dk),48,36.9,0)}
 {const g=G(C,37.55,19);g.add(ring(8.6,5.6,.9,bd));g.add(cyl(5.8,1.2,nik));put(g,ring(4.85,3.6,10.6,nik),0,0,0);put(g,cyl(3.6,7.4,'#d8d2c0'),0,0,0);put(g,ring(2.2,1.7,2.4,nik),0,0,7.4);put(g,cyl(.6,2.8,gold),0,0,7.4);for(const s of [-1,1]){const l=cyl(1,1.6,nik);l.rotation.x=s*-PI/2;put(g,l,0,s*4.6,8)}put(g,ring(5.4,4.8,1.2,nik),0,0,3.4);pt('sdi',g)}
 const odu=(id,a,y,r,n,o=1.6)=>{const g=G(C,a,y);g.add(ring(r+1.4,r,.5,bd));g.add(ring(r,r*.72,o,nik));g.add(cyl(r*.72,.3,dk));put(g,cyl(r*.5,o*.7,'#6a5a33'),0,0,0);for(let i=0;i<n;i++){const c=n>6&&i==n-1,q=i/(c?1:n>6?n-1:n)*PI*2+.4;put(g,cyl(r*.07,.4,gold,{seg:10}),c?0:Math.cos(q)*r*.33,c?0:Math.sin(q)*r*.33,o*.7)}put(g,box(r*.14,r*.2,o,nik),0,r*.66,0);pt(id,g)};
 odu('audio',43.55,-7,4.6,5);odu('ext',38.15,-21,5.6,9);odu('dcin',37.15,-37.5,6.9,6,2);
 {const g=G(C,32.73,1.33);g.add(cyl(3.4,.6,key));put(g,cyl(1.75,.1,dk),0,0,.58);pt('phones',g);const w=G(C,37.6,5.6,.06);put(w,ink(new T.RingGeometry(1.4*S,1.8*S,16,1,0,PI)),0,0,0);for(const s of [-1,1])put(w,ink(new T.PlaneGeometry(.8*S,1.7*S)),s*1.6,-.7,0);line(w,[[-1.8,-1.4],[-2.6,-1.9],[-3.6,-1]],.3,0)}
 k.led.ph=pt('phled',put(C,cyl(1.3,.5,'#223'),33.2,-6.8,.1));k.led.dc=pt('dcled',put(C,cyl(1.3,.5,'#0b5a18'),45,-28.7,.1));glow(k.led.dc)}

/* ================= top ================= */
{/* x = -X, y = -u: as you see it from behind the camera */
 const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*18.6/82);const g=c.getContext('2d'),p=1024/82,W=c.width,H=c.height;const rrp=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};rrp(0,0,W,H,16);g.save();g.clip();g.fillStyle='#0c0d0e';g.fillRect(0,0,W,H);g.strokeStyle='#e4e6e6';g.lineWidth=1.5*p;for(let x=-H;x<W+H;x+=3.3*p){g.beginPath();g.moveTo(x,H);g.lineTo(x+H,0);g.stroke()}g.fillStyle='#0c0d0e';g.fillRect(W/2-16.5*p,0,33*p,8*p);g.restore();g.lineWidth=2;g.strokeStyle='#e4e6e6';g.lineWidth=3;g.font=`900 ${6*p}px "Arial Black",Arial`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const m=g.measureText('RED').width;g.save();g.translate(W/2,4.1*p);g.scale(24*p/m,1);g.strokeText('RED',0,0);g.restore();
 for(const s of [-1,1]){g.fillStyle='#0c0d0e';g.fillRect(W/2+s*34.6*p-4.2*p,11.2*p,8.4*p,3.6*p);g.fillStyle='#e4e6e6';g.font=`700 ${2.4*p}px Arial`;g.fillText('1/4-20',W/2+s*34.6*p,13.1*p,7.6*p);g.fillStyle='#0c0d0e';for(const [x,u] of [[25,13],[35,7.5]]){g.beginPath();g.arc(W/2+s*x*p,(u-1)*p,4.9*p,0,7);g.fill()}}
 const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;const o=new T.Mesh(new T.PlaneGeometry(82*S,18.6*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;put(U,o,0,-10.3,.05);
 for(const s of [-1,1]){pt('tholes',hole(U,s*25,-13,3.2,brass),{n:[0,0,1]});pt('tholes',hole(U,s*35,-7.5,3.2,brass),{n:[0,0,1]});put(U,cyl(1.3,.15,dk),s*15.9,-13,.05)}
 {const g=G(U,0,-13,0);g.add(plate([[-12,0],[-9,-3.9],[9,-3.9],[12,0],[9,3.9],[-9,3.9]],.5,brass,.1));g.add(plate([[-11.3,0],[-8.7,-3.4],[8.7,-3.4],[11.3,0],[8.7,3.4],[-8.7,3.4]],.6,dk,.05));for(let i=0;i<14;i++)for(const y of [-2.4,0,2.4])put(g,cyl(.42,.2,gold,{seg:10}),-8.45+i*1.3,y,.58);pt('topport',g)}
 /* raised cover */
 U.add(plate([[-43,-20.2],[43,-20.2],[43,-93],[37,-99],[-37,-99],[-43,-93]],.5,tp,.2));const P=G(U,0,0,.5);for(const [u,x] of [[23.6,39.8],[23.6,-39.8],[97.7-3,25],[97.7-3,-25]])scr(P,x,-u,.02,1.8);
 /* touchscreen */
 {const g=G(P,-4.4,-57.2,0);g.add(rb(60,66.8,.7,1.4,blkf,.15));const s=k.screen(52*S,52*S,960,(c,w,h,st)=>{if(!k.lcdL){k.lcdL=RedTouch(KX);k.lcd0=k.lcdL.start()}let q=k.lcd0;if(st&&st.lcd)try{q=JSON.parse(st.lcd)}catch(e){}k.lcdL.draw(c,w,h,q);const f=(p,m,c1)=>{if(p)p.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.material.color){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive&&o.material.emissive.set(m=='#000'?c1:m).convertSRGBToLinear()}})};const D=k.led,z=st||{};f(D.tally,z.rec&&z.tally!=0?'#e01b10':'#000','#2a0605');f(D.rec,z.rec?'#e01b10':z.med===0?'#000':'#17a02c','#2a2c2e');f(D.cf,z.med===0?'#000':z.rec?'#e01b10':'#17a02c','#2a2c2e');f(D.ph,z.ph?'#2f62e8':'#000','#223')});put(g,s,0,3,.74);pt('lcd',g,{zoom:6})}
 const kb=(id,u,a,b)=>{const g=G(P,34.4,-u,0);g.add(rb(10,9.4,.25,1.2,tp,.08));const n=G(g,0,0,.15);n.add(rb(8.6,8,.6,1,tp,.2));if(b)[a,b].forEach((s,i)=>put(n,txt(s,2,{w:600}),0,i?-1.9:1.9,.66));else{const q=a=='p'?[[-1.4,1.6],[2,0],[-1.4,-1.6]]:[[-1.9,-1.5],[0,1.9],[1.9,-1.5],[0,-.5]].map(([x,y])=>[x,y*(a=='u'?1:-1)]);put(n,ink(new T.ShapeGeometry(k.shape(q.map(([x,y])=>[x*S,y*S])))),0,0,.66)}pt(id,n,{press:.04,zoom:5})};
 kb('kmenu',33.8,'MENU','BACK');kb('kup',45.2,'u');kb('kdown',57.4,'d');kb('ksel',69.3,'SEL','FN');kb('kplay',80.4,'p');
 line(P,[[31.6,-51.3],[28.2,-51.3],[28.2,-39.4],[40.6,-39.4],[40.6,-51.3],[37.2,-51.3]],.35,.1);line(P,[[28.2,-51.3],[28.2,-63.2],[40.6,-63.2],[40.6,-51.3]],.35,.1);pt('klock',put(P,txt('LOCK',1.7,{w:600}),34.4,-51.3,.12),{zoom:4});
 for(const x of [20,0,-20])pt('tm4',hole(U,x,-108.5,2),{n:[0,0,1]});put(U,txt('M4',2.6,{w:600}),-10,-108.5,.1);line(U,[[-15,-108.5],[-13,-108.5]],.35);line(U,[[-7,-108.5],[-4.4,-108.5]],.35);line(U,[[0,-104.6],[0,-102.6],[20,-102.6],[20,-104.6]],.35)}

/* ================= bottom ================= */
{const P=B;for(const [u,x] of [[23.7,40],[90,40],[23.7,-40]])scr(P,u,x,.02,1.9);line(P,[[19.6,46],[19.6,-46]],.25,.04,'#2e3234');line(P,[[97,46],[97,-46]],.25,.04,'#2e3234');
 const c=document.createElement('canvas');c.width=768;const x0=26,x1=71,hh=22,p=768/(x1-x0);c.height=Math.round(hh*p);const g=c.getContext('2d'),cy=c.height/2,X=u=>(u-x0)*p;g.beginPath();g.arc(X(35),cy,8*p,PI*.5,PI*1.5);g.lineTo(X(52),cy-8*p);g.arc(X(60),cy,10*p,-PI*.7,PI*.7);g.lineTo(X(35),cy+8*p);g.closePath();g.save();g.clip();g.fillStyle='#0c0d0e';g.fillRect(0,0,768,c.height);g.strokeStyle='#e4e6e6';g.lineWidth=1.5*p;for(let x=-c.height;x<768+c.height;x+=3.2*p){g.beginPath();g.moveTo(x,c.height);g.lineTo(x+c.height,0);g.stroke()}g.fillStyle='#0c0d0e';g.beginPath();g.arc(X(35),cy,5*p,0,7);g.arc(X(60),cy,6.6*p,0,7);g.fill();g.restore();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const o=new T.Mesh(new T.PlaneGeometry((x1-x0)*S,hh*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;put(P,o,(x0+x1)/2,0,.05);
 pt('b14',hole(P,35,0),{n:[0,0,1]});pt('b38',hole(P,60,0,4.6),{n:[0,0,1]});put(P,rot(txt('1/4-20',2.4,{w:600}),PI/2),23.4,0,.1);line(P,[[27,8.4],[23.4,8.4],[23.4,5.6]],.3);line(P,[[27,-8.4],[23.4,-8.4],[23.4,-5.6]],.3);put(P,txt('3/8-16',2.4,{w:600}),60,15.4,.1);line(P,[[53.4,11],[53.4,15.4],[54.6,15.4]],.3);line(P,[[66.6,11],[66.6,15.4],[65.4,15.4]],.3);put(P,txt('25MM',2.2,{w:600}),47.5,-16,.1);line(P,[[35,-10.4],[35,-16],[43,-16]],.3);line(P,[[60,-11.6],[60,-16],[52,-16]],.3);
 for(const s of [-1,1]){const g=G(P,30.8,s*31,0);const q=[];for(let i=0;i<10;i++){const a=i*PI/5,r=i%2?1.7:4.2;q.push([Math.cos(a)*r,Math.sin(a)*r])}g.add(plate(q,.12,dk,.02));line(g,[...q,q[0]],.4,.16);put(g,box(10,10,.02,bd),0,0,-.01);pt('reg',g,{n:[0,0,1]})}
 {const g=G(P);g.add(rb(21,40,.12,1,'#050606',.02));g.position.set(82.3*S,16*S,.001)}
 {const g=G(P),q=[[93,-6],[93,-39],[91,-41],[64,-41],[62,-39],[62,-35],[70.6,-22],[70.6,-8],[72.6,-5.6],[91,-5.6]];g.add(plate(q,.35,blk,.1));line(g,[...q,q[0]],.25,.4,'#3a3f41');for(const [u,x] of [[90,-8.6],[90,-25],[65,-38]])scr(g,u,x,.35,1.6);pt('service',g,{at:[82*S,-24*S,0]})}}
};
