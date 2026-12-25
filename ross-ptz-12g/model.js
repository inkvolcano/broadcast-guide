/* Ross PTZ-12G and PTZ-NDI: 3D model. Sizes in mm, measured from the dimension drawings (technical manual pages 13 and 14), the rear drawings (pages 10 and 71),
   the underside drawing (page 12) and the drawing of Metal Plate B (page 22). The body has the same drawings as the PTZ-12G+.
   Scale: 1 unit = 25 mm. Origin: tilt axis on the pan axis, 179.5 mm above the table. Front is +z, rear is -z, up is +y. */
window.PTZN_BUILD=k=>{
const T=k.T,S=.04,PI=Math.PI,H0=179.5,sc=k.scene;
const shell=k.mat('#4a4d51',{roughness:.42,metalness:.45}),blk=k.mat('#1d1f22',{roughness:.6}),dk=k.mat('#0d0e0f',{roughness:.75}),gls=k.mat('#0a0b0d',{roughness:.14,metalness:.2}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),rub=k.mat('#121314',{roughness:.95}),ink='#dfe3e2';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>k.text(s,{h:h*S,color:ink,...o});
const line=(p,pts,w,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>v.push(a,b,c);
 for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rs[r][i],b=rs[r][j],c=rs[r+1][i],d=rs[r+1][j];tri(a,b,d);tri(a,d,c)}
 const cap=(q,f)=>{const flat=a=>Math.max(...q.map(p=>p[a]))-Math.min(...q.map(p=>p[a])),lo=[0,1,2].sort((a,b)=>flat(a)-flat(b))[0],ax=[0,1,2].filter(a=>a!=lo),s=q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));for(const t of T.ShapeUtils.triangulateShape(s,[]))f?tri(q[t[0]],q[t[1]],q[t[2]]):tri(q[t[2]],q[t[1]],q[t[0]])};
 if(c0)cap(rs[0],0);if(c1)cap(rs.at(-1),1);
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
/* turned body round the z axis: profile [z, radius] */
const turnz=(pr,m,seg=72)=>{const g=new T.LatheGeometry(pr.map(([z,r])=>new T.Vector2(r*S,z*S)),seg);g.rotateX(PI/2);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
const cam=G(sc,0,-H0,0);

/* ================= base: round at the front, a box at the rear ================= */
const base=G(cam),Rb=[[9.4,87],[36.1,84.7],[56.2,78.6]],Wb=[[9.4,81.9],[56.2,76.8]];
const sec=(y,o=0)=>{const R=at(Rb,y)-o,w=Math.min(at(Wb,y)-o,R-.5),z0=-Math.sqrt(R*R-w*w),a0=Math.atan2(-z0,w),p=[];for(let i=0;i<=72;i++){const a=-a0+(PI+2*a0)*i/72;p.push([R*Math.cos(a),y,R*Math.sin(a)])}
 p.push([-w,y,-81.5+o],[w,y,-81.5+o]);return p};
{const b=loft([sec(9.4,.8),sec(10.2),sec(20),sec(30),sec(36.1),sec(46),sec(55.4),sec(56.2,.8)],shell,{crease:12});base.add(b);k.part('base',b,{zoom:10,at:[-72*S,45*S,28*S]})}
/* dark window strip round the front, and the short one on each side */
const strip=(a0,a1,m,off=.35)=>{const v=[],id=[],n=Math.max(4,Math.round((a1-a0)*24)),L=[19.7,24,28,32,34.4];L.forEach(y=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,R=at(Rb,y)+off;v.push(R*Math.sin(a)*S,y*S,R*Math.cos(a)*S)}});for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;id.push(a,a+1,b+1,a,b+1,b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();const o=k.mesh(g,m);o.castShadow=false;return o};
{const aF=Math.acos(28.9/85.3),s=strip(-aF,aF,gls);base.add(s);k.part('window',s,{zoom:9,at:[-45*S,27*S,73*S]});
 for(const q of [1,-1]){const a=Math.acos(-1.4/85.3),b=Math.acos(-28.3/85.3),w=strip(q>0?a:-b,q>0?b:-a,gls);base.add(w);k.part('window',w,{zoom:9})}}
/* a place on the front of the base */
const onB=(x,y,off=.5)=>{const R=at(Rb,y)+off,g=G(base,x,y,Math.sqrt(R*R-x*x));g.rotation.order='YXZ';g.rotation.y=Math.asin(x/R);g.rotation.x=-Math.atan2(2.3,26.7);return g};
for(const [id,x,n,on] of [['power',-16,'POWER',s=>s.on===false?null:'#35e05c'],['standby',16,'STANDBY',s=>s.on===false?'#ff9a1e':null]]){const g=onB(x,23.4),m=new T.MeshBasicMaterial({color:'#2b2e30',toneMapped:false}),a=G(g);a.add(ring(1.9,1.35,.25,nik));const q=cyl(1.35,.3,dk);q.material=m;q.castShadow=false;a.add(q);q.userData.ink=1;k.part(id,a,{zoom:5,el:.05});put(onB(x,28.8),txt(n,2.3),0,0,.1);k.screens.push(s=>m.color.set(on(s)||'#2b2e30'))}

/* ================= rear panel. X, Y: places on the rear drawing, page 71, cut 170 px from the top ================= */
const rf=k.face(base,'right',0,0,-81.5*S);rf.rotation.set(0,PI,0);
const X=p=>(p-759)/8.34,Y=p=>9.4+(368-p)/8.34,R=(o,x,y,z=0)=>put(rf,o,X(x),Y(y),z),L=(s,x,y,h=1.75,o)=>R(txt(s,h,o),x,y,1.12);
{const q=[[76,360],[108,-24],[1412,-24],[1443,360]].map(([x,y])=>[X(x),Y(y)]);const p=plate(q,1,blk,.1);rf.add(p);k.part('panel',p,{zoom:9})}
const Z=1.02,hole=k.mat('#000000',{roughness:1});
{const A=[33,60,88],B=[141,168],c=[[157,[190,217,242,268]],[316,[190,217,242,268]],[560,[...A,...B]],[748,[...A,...B]],[1273,[...A,...B]],[1321,[...A,...B]]];for(const x of [797,845,893,940,987,1034,1081,1128,1177,1225])c.push([x,B]);
 for(const [x,ys] of c)for(const y of ys){const h=rb(5.2,2.1,.06,1.05,hole,0);R(h,x,y,Z);k.part('panel',h,{zoom:9})}}
/* screw above HDMI */
{const g=new T.Group;g.add(cyl(2.3,1,nik));for(const a of [0,PI/2]){const c=box(2.6,.7,.1,'#1a1c1d');c.rotation.z=a;put(g,c,0,0,1)}R(g,1157,2,Z)}
/* lock slot with the padlock sign */
{const g=new T.Group;g.add(frame(7.7,3.3,.3,.45,.7,nik));g.add(rb(6.9,2.6,.08,.5,hole,0));R(g,227,27,Z);k.part('lock',g,{zoom:4});const p=G(rf,X(229),Y(67),1.06);put(p,rb(2.7,2.4,.05,.3,ink,0),0,-.5);put(p,txt('K',1.9,{color:'#1d1f22'}),0,-.5,.08);const h=ring(1,.65,.05,ink);put(p,h,0,.9)}
/* IR SELECT: three positions, knob on 1 as drawn */
{const g=new T.Group;g.add(frame(7.4,3.7,.4,.4,.3,nik));g.add(rb(6.8,3.1,.08,.2,hole,0));const n=box(2.1,2.7,1.1,k.mat('#e6e8e7'));put(g,n,-2.1,0,.05);for(const d of [-.5,0,.5])put(g,box(.15,2.5,.1,'#55595b'),-2.1+d,0,1.15);R(g,324,95,Z);k.part('irsel',g,{zoom:3.6});L('IR\nSELECT',324,56,1.6);L('1   2   3',324,121,1.6)}
/* Ethernet */
{const g=new T.Group;g.add(frame(17.3,14,1.6,1,.4,met));put(g,box(15,11.8,.2,'#050505'),0,0,.1);const q=[[-6,-4.6],[6,-4.6],[6,1.6],[3.2,1.6],[3.2,3.2],[1.9,3.2],[1.9,4.6],[-1.9,4.6],[-1.9,3.2],[-3.2,3.2],[-3.2,1.6],[-6,1.6]],f=k.shape([[-7.6,-6],[7.6,-6],[7.6,6],[-7.6,6]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.9*S,dk,0),0,0,.4);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);R(g,455,228,Z);k.part('lan',g,{zoom:4});L('ETHERNET',462,316,2.2)}
/* USB 3.0 type B */
{const g=new T.Group;g.add(frame(12.4,12.8,1.4,1,.5,met));put(g,box(10.6,11,.2,'#050505'),0,0,.1);const u=(w,h,y,c)=>{const e=Math.min(w,h)*.22;put(g,plate([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-e],[w/2-e,h/2],[-w/2+e,h/2],[-w/2,h/2-e]],1,c,0),0,y,.2)};u(8.4,6.6,-1.6,nik);put(g,box(6.8,5,.1,'#050505'),0,-1.6,1.2);put(g,box(4.4,2.4,1,k.mat('#2b6cb3')),0,-1.6,.4);u(7,2.6,3.4,nik);put(g,box(5.4,1.2,.1,'#050505'),0,3.4,1.2);R(g,472,54,Z);k.part('usb',g,{zoom:4});{const y=134,s=(q,w=.3)=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),w,1.1);L('SS',453,y,2.1);s([[467,y],[505,y]]);s([[476,y],[482,y-6],[491,y-6]]);s([[482,y],[488,y+7],[496,y+7]]);R(cyl(.55,.06,ink),469,y,Z+.02);R(cyl(.4,.06,ink),492,y-6,Z+.02);R(box(.75,.75,.06,ink),497,y+7,Z+.03);rf.add((()=>{const t=plate([[X(503),Y(y)-.55],[X(510),Y(y)],[X(503),Y(y)+.55]],.05,ink,0);t.position.z=1.05*S;return t})())}}
/* HDMI */
{const hd=(w,h,e)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2+e],[w/2-e*1.1,-h/2],[-w/2+e*1.1,-h/2],[-w/2,-h/2+e]],g=new T.Group;g.add(plate(hd(15.4,6.6,2.1),1.2,met,.1));put(g,plate(hd(13.6,4.8,1.6),.1,'#000000',0),0,0,1.2);put(g,box(10,1,.6,k.mat('#2b2d2f')),0,.2,1.2);R(g,1157,89,Z);k.part('hdmi',g,{zoom:4});L('HDMI 2.0 OUT',1163,44,1.9)}
/* 12G-SDI */
const bnc=()=>{const g=new T.Group;g.add(cyl(8,1.6,met,{seg:6}));put(g,cyl(6.6,1.4,nik),0,0,1.6);put(g,k.tube(4.85*S,4.85*S,3.6*S,17*S,met),0,0,1);put(g,cyl(3.6,.2,'#0a0a0a'),0,0,3);put(g,k.tube(2*S,2*S,1*S,13*S,k.mat('#f0f1ef')),0,0,3);put(g,cyl(.65,14,gold),0,0,3);for(const s of [-1,1]){const p=cyl(1.05,1.4,met);p.rotation.y=s*PI/2;put(g,p,s*4.6,0,13)}return g};
{const g=bnc();R(g,653,65,Z);k.part('sdi12',g,{zoom:4.4});L('12G-SDI',653,153,2)}
/* DC in */
{const g=new T.Group;g.add(ring(5.1,3.7,1.2,nik));g.add(ring(3.7,2.7,2.4,dk));g.add(cyl(2.7,.15,hole));g.add(cyl(.95,2,gold));R(g,236,230,Z);k.part('dcin',g,{zoom:4});L('DC IN\n12V ⎓',236,160,1.7);const s=q=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),.22,1.1),dia=x=>s([[x-8,290],[x,282],[x+8,290],[x,298],[x-8,290]]);dia(214);dia(261);s([[210,290],[218,290]]);s([[214,286],[214,294]]);s([[257,290],[265,290]]);R(ring(1,.72,.05,ink),238,290,Z+.02);R(cyl(.45,.06,ink),238,290,Z+.02);s([[222,290],[230,290]]);s([[246,290],[253,290]])}
/* mini DIN, 8 pins, seen as drawn: 3, 3 and 2 holes */
const din=()=>{const g=new T.Group;g.add(ring(5.7,4.7,1.4,met));g.add(cyl(4.7,.5,k.mat('#17181a')));for(const [x,y] of [[-2.4,1.9],[0,1.9],[2.4,1.9],[-3,-.1],[.7,-.1],[3,-.1],[-1.2,-2.2],[1.2,-2.2]])put(g,cyl(.55,.1,hole),x,y,.5);put(g,box(2.2,1,.1,hole),0,3.9,.5);return g};
{const a=din();R(a,830,62,Z);k.part('rsout',a,{zoom:4});L('RS-232 OUT',838,2,1.35);const b=din();R(b,981,62,Z);k.part('rsin',b,{zoom:4});L('RS-232 IN',981,2,1.35)}
{const g=new T.Group;g.add(ring(4.2,3.1,1,nik));g.add(ring(3.1,1.8,1.6,dk));g.add(cyl(1.8,.1,hole));R(g,645,226,Z);k.part('audio',g,{zoom:4});L('AUDIO IN',651,283,1.9)}
/* OUTPUT SWITCH: arrow at 0, the factory position */
{const g=new T.Group;g.add(rb(10.6,10.6,1.2,.4,k.mat('#0f1012')));put(g,cyl(4.9,.2,k.mat('#d9dcdb')),0,0,1.2);[...'0123456789ABCDEF'].forEach((c,i)=>{const a=-PI/2-i/16*2*PI,t=txt(c,1.35,{color:'#17191b'});t.rotation.z=a+PI/2;put(g,t,Math.cos(a)*4.05,Math.sin(a)*4.05,1.43)});const r=G(g,0,0,1.4);r.add(cyl(3.1,.5,k.mat('#f1f3f2')));put(r,box(.8,4,.1,'#17191b'),0,0,.5);put(r,plate([[-1,-1.2],[0,-2.6],[1,-1.2]],.1,'#17191b',0),0,0,.5);g.scale.set(1.09,1.09,1);R(g,950,240,Z);k.part('outsw',g,{zoom:3.4});L('OUTPUT\nSWITCH',954,320,1.9)}
/* RS-422, 9 pins */
{const g=new T.Group;g.add(rb(35.4,8.4,3.2,.5,k.mat('#17181a')));for(let i=0;i<9;i++){const x=(i-4)*3.62;put(g,box(3.1,5.4,.1,hole),x,-.3,3.2);put(g,box(.9,.9,1.2,gold),x,-.4,3.2);put(g,box(2.2,.9,.5,k.mat('#2b2d2f')),x,3.6,3);put(rf,txt(String(i+1),1.9),X(1185)+x,Y(306),1.12)}R(g,1185,252,Z);k.part('rs422',g,{zoom:4});L('RS-422',1191,202,1.9)}

/* ================= underside. U, V: places on the underside drawing, page 12 ================= */
const bf=k.face(base,'bottom',0,9.4*S,0),U=p=>(p-437)/3.44,V=p=>(p-389)/3.44;
{const p=k.ext(k.shape(sec(9.4,1.6).map(q=>[q[0]*S,q[2]*S])),.4*S,k.mat('#26282b',{roughness:.7}),0);bf.add(p);k.part('under',p,{zoom:12})}
{const b2=G(bf);const P=(o,x,y,z=0)=>put(b2,o,U(x),-V(y),z);
 for(let i=0;i<14;i++)P(cyl(1.6,.08,hole),291+i*22.9,639,.41);for(let i=0;i<13;i++)P(cyl(1.6,.08,hole),303+i*22.9,657,.41);
 /* fan with its bracket */
 const f=new T.Group,br=k.mat('#7e8487',{metalness:.7,roughness:.42});f.add(rb(43,66,.8,2.5,br,.1));put(f,rb(43.6,43.4,5.1,.8,br,.2),0,0,0);
 put(f,cyl(18.8,.06,k.mat('#0a0b0c')),0,0,5.1);for(const r of [18.6,13.4,8])put(f,ring(r+.9,r-.9,.7,br),0,0,5.1);put(f,cyl(7.2,.5,br),0,0,5.1);for(let i=0;i<4;i++){const c=box(3.4,38,.7,br);c.rotation.z=i*PI/4+PI/8;put(f,c,0,0,5.45)}for(const [x,y] of [[-16,16],[16,16],[-16,-16],[16,-16]])put(f,cyl(1.7,.5,nik),x,y,5.1);for(const y of [27.3,-27.3])put(f,cyl(2.2,.9,nik),0,y,.8);P(f,520,280,.4);k.part('fan',f,{zoom:8,el:-.15});
 const th=(x,y,id)=>{const g=new T.Group;g.add(ring(3.9,3.1,.5,nik));g.add(cyl(3.15,.1,hole));P(g,x,y,.41);k.part(id,g,{zoom:6,el:-.15})};th(436,457,'tripod');th(436,507,'under');
 const foot=(x,y,h,id)=>{const g=new T.Group;g.add(cyl(7,h,rub,{top:6.2}));put(g,cyl(4,.12,k.mat('#202224')),0,0,h);put(g,cyl(1.9,.16,nik),0,0,h);P(g,x,y,.3);k.part(id,g,{zoom:8,el:.12})};
 for(const [x,y] of [[243,254],[629,254],[243,650],[629,650]])foot(x,y,9.1,'feet');{const g=new T.Group;g.add(cyl(6,1,nik));put(g,cyl(3.6,.4,blk),0,0,1);put(g,cyl(1.6,.5,nik),0,0,1);P(g,454,545,.4);k.part('under',g,{zoom:12})}
 for(const [x,y] of [[204,258],[183,662],[688,662]])P(cyl(1.4,.1,hole),x,y,.41);{const g=new T.Group;g.add(cyl(2.8,.5,nik));for(const a of [0,PI/2]){const c=box(3.4,.6,.1,'#1a1c1d');c.rotation.z=a;put(g,c,0,0,.5)}P(g,668,258,.41)}}

/* ================= rotating part: disc with two arms ================= */
{const n=cyl(64,1.4,dk);n.rotation.x=-PI/2;put(cam,n,0,56.1,0)}
const turn=G(cam),circ=(y,r,n=96)=>Array.from({length:n},(_,i)=>{const a=-i/n*2*PI;return [r*Math.sin(a),y,r*Math.cos(a)]}).reverse();
{const d=loft([circ(57.6,75.6),circ(58.1,76.3),circ(61.6,76.3),circ(62,75.6),circ(62.4,75.6),circ(64.6,75.8),circ(82,68.9),circ(83.4,67.4),circ(85.3,60)],blk,{crease:25});turn.add(d);k.part('yoke',d,{zoom:11,at:[0,74*S,72*S]})}
/* arms: dark inside, lighter rounded shell outside */
const Xi=h=>h>163?55.6:h>141?49.1+(h-141)/22*6.5:h>105?49.1:49.1-(20-Math.sqrt(Math.max(0,400-(105-Math.max(h,85.3))**2))),
 Xe=[[63,65.2],[69,65.2],[75,77],[80.8,81.4],[90,82],[105,81.9],[127.7,79],[179.9,73],[210.7,68],[214,63],[216.5,58.6],[217.8,56.2]],
 Xo=[[63,76.3],[67.4,82.6],[76.4,90.2],[87.5,93.8],[127.7,93.6],[141.1,92],[161.2,87.5],[183.5,81.3],[196.9,76.8],[208,71.2],[210.7,69]],
 Wa=h=>h<84?40+(h-63)*.33:h>179.5?Math.sqrt(Math.max(0,38.4**2-(h-179.5)**2)):h<100?38.4+14*(1-Math.sqrt(Math.max(0,1-((100-Math.max(82.6,h))/17.4)**2))):38.4;
for(const s of [1,-1]){const hs=[63,64.5,69,72,75,78,81,84,85.3,87,90,95,100,105,115,128,141,152,163,179.5,190,198,204,208,210.7,214,216.4,217.7];
 const a=loft(hs.map(h=>{const w=Math.max(4,Wa(h)),i=Xi(h),e=Math.max(i+.5,at(Xe,h));return [[i+1.5,h,w],[e,h,w],[e,h,-w],[i+1.5,h,-w],[i,h,-w+1.5],[i,h,w-1.5]].map(p=>[s*p[0],p[1],p[2]])}),blk,{crease:30});turn.add(a);k.part('yoke',a,{zoom:11,at:[s*60*S,120*S,38*S]});
 const hh=[63,65,67.4,72,76.4,81,87.5,97,110,127.7,141,152,161.2,172,183.5,190,196.9,203,208,210.4],v=loft(hh.map(h=>{const e=at(Xe,h)-.4,o=at(Xo,h),w=(h>179.5?Math.sqrt(38.4**2-(h-179.5)**2):h<74?36.5+(h-63)*.17:38.4)+.35,q=[];for(let i=0;i<=20;i++){const t=PI*(i/20-.5),c=Math.pow(Math.max(0,Math.cos(t)),.55),z=Math.sign(Math.sin(t))*Math.pow(Math.abs(Math.sin(t)),.72);q.push([s*(e+(o-e)*c),h,z*w])}q.push([s*(e-1),h,w-.4],[s*(e-1),h,-w+.4]);return q}),shell,{crease:24});turn.add(v);k.part('shell',v,{zoom:11,at:[s*92*S,130*S,0]})}

/* the two screws at the back, page 10 */
for(const q of [1,-1]){const g=G(turn,q*66,85.8,-46.6);g.rotation.y=PI;g.rotation.x=0;put(g,cyl(4,3.4,k.mat('#4d5154',{metalness:.6,roughness:.45})),0,0,-3);put(g,cyl(2.6,.7,nik),0,0,.5);put(g,cyl(1.1,.1,hole),0,0,1.2);k.part('yoke',g,{zoom:11})}

/* ================= camera head ================= */
const head=G(turn,0,H0,0);
{const b=turnz([[-83.3,0],[-83,12],[-81.6,26],[-79.6,36],[-77,43.6],[-76,45],[-69.4,46.6],[-69.2,46.2],[-68.8,46.7],[-40,48.6],[0,50],[60,51.6],[71.6,52.3]],blk,96);head.add(b);k.part('head',b,{zoom:9,at:[0,50*S,-10*S]});
 const r=turnz([[71.6,51.6],[72,52.9],[75.6,53.1],[77.6,52.2],[78.4,50.6],[78,50],[76.5,49.8]],shell,96);head.add(r);k.part('head',r,{zoom:9,at:[-46*S,-25*S,78*S]});
 /* hub on the tilt axis: blunt towards the front, pointed towards the rear */
 const prof=[[49,0],[48.3,9],[46,16],[42.5,22],[39,23.5],[0,23.5],[-34,17.5],[-48,13],[-59,8],[-66,3.4],[-68.6,0],[-66,-3.4],[-59,-8],[-48,-13],[-34,-17.5],[0,-23.5],[39,-23.5],[42.5,-22],[46,-16],[48.3,-9]];
 const hub=loft([[-55.4,.93],[-53.6,1],[53.6,1],[55.4,.93]].map(([x,f])=>prof.map(([z,y])=>[x,y*f,z*f])),blk,{crease:28});head.add(hub);k.part('head',hub,{zoom:9});
 /* cooling slots near the rear, above and below */
 for(const [z,a] of [[-46,.5],[-53.5,.62],[-61,.68]])for(const up of [1,-1]){const c=new T.Mesh(new T.TorusGeometry(48.1*S,1.5*S,8,40,2*a),hole);c.rotation.z=up>0?PI/2-a:-PI/2-a;put(head,c,0,0,z);k.part('vents',c,{zoom:8,at:[0,48*S,0],n:[0,.6,-1]})}}
/* front ring, lens and tally lamp */
{const f=G(head,0,0,71);put(f,ring(50,39.2,5.6,blk));const g=G(f);
 for(let r=39.2;r>33.2;r-=1)put(g,ring(r,r-.55,4.8-(39.2-r)*.55,dk));put(g,cyl(33,.2,'#020304'),0,0,-14);put(g,k.tube(33*S,33*S,32.6*S,14*S,dk),0,0,-14);
 const dome=(w,h,H,m)=>{const n=22,v=[],id=[],q=w*w+h*h;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=(i/n*2-1)*w,y=(j/n*2-1)*h;v.push(x*S,y*S,H*(1-(x*x+y*y)/q)*S)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;id.push(a,a+1,b+1,a,b+1,b)}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(id);e.computeVertexNormals();const o=k.mesh(e,m);o.castShadow=false;return o};
 /* mask with a wide window, as in the front drawing */
 const m=new T.Shape;m.absarc(0,0,33*S,0,2*PI);const w=new T.Path;[[-27.3,-15.4],[-27.3,14.9],[-10,14],[10,14],[27.3,14.9],[27.3,-15.4],[10,-14.3],[-10,-14.3]].forEach(([x,y],i)=>i?w.lineTo(x*S,y*S):w.moveTo(x*S,y*S));w.closePath();m.holes.push(w);put(g,k.ext(m,1.2*S,k.mat('#222528',{roughness:.3}),0),0,0,-2.2);for(const [a,b] of [[.6,PI-.6],[PI+.6,2*PI-.6]]){const s=new T.Shape;s.absarc(0,0,28.4*S,a,b,false);s.absarc(0,0,27.8*S,b,a,true);put(g,k.ext(s,.2*S,dk,0),0,0,-1)}
 put(g,dome(28,16,3,k.mat('#1c1230',{metalness:.35,roughness:.05})),0,0,-11);put(g,dome(28,16,6,k.mat('#2f6a35',{metalness:.1,roughness:.08,transparent:true,opacity:.3})),0,0,-8);
 put(g,txt('4K',6.2),0,20.4,-.8);
 const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#d5dad9';x.font='500 42px Barlow,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';const s='30X Super Fine Zoom Lens   F1.55-4.3',rad=450,ws=[...s].map(q=>x.measureText(q).width+4),tot=ws.reduce((a,b)=>a+b)/rad;let a=PI/2+tot/2;[...s].forEach((q,i)=>{a-=ws[i]/2/rad;x.save();x.translate(512+Math.cos(a)*rad,512+Math.sin(a)*rad);x.rotate(a-PI/2);x.fillText(q,0,0);x.restore();a-=ws[i]/2/rad});
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(101*S,101*S),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));q.userData.ink=1;put(f,q,0,0,5.7);k.part('lens',g,{zoom:6,el:.05,az:-.1});
 const tm=new T.MeshStandardMaterial({color:new T.Color('#4a1414').convertSRGBToLinear(),roughness:.5}),C={red:'#ff2a1f',green:'#28d84f',orange:'#ff9a1e'};k.screens.push(s=>{const c=C[s.tally];tm.color.set(c||'#4a1414').convertSRGBToLinear();tm.toneMapped=!c;tm.emissive.set(c||'#000000');tm.emissiveIntensity=c?.6:0});
 const sh=(w,h)=>{const p=[];for(let i=0;i<=10;i++){const a=PI/2+(.5-i/10)*2*Math.asin(w/2/53);p.push([Math.cos(a)*53.3,Math.sin(a)*53.3])}p.push([w/2-.4,53-h+1.4],[w/2-1.8,53-h],[-w/2+1.8,53-h],[-w/2+.4,53-h+1.4]);return p.reverse()};const L1=plate(sh(18.8,7.6),4.2,tm,.3);L1.material=tm;put(f,L1,0,0,3.9);L1.userData.lampOnly=1;k.part('tally',L1,{zoom:6,el:.3,at:[0,51*S,8*S]})}
/* the practice pages move the head */
k.screens.push(s=>{turn.rotation.y=-(s.pan||0)*PI/180;head.rotation.x=-(s.tilt||0)*PI/180});

/* ================= infrared remote. A, B2: places on the picture of page 27. Its real size is not published. ================= */
{const root=G(sc,165,-H0+89,20);root.rotation.set(1.25,0,0);const f=k.face(root,'top',0,0,0),q=9.6,A=x=>(x-247)/q,E=y=>(900-y)/q;
 const o=[[36,52],[60,38],[140,28],[247,24],[354,28],[434,38],[458,52],[462,300],[462,1500],[458,1700],[440,1745],[340,1764],[247,1768],[154,1764],[54,1745],[36,1700],[32,1500],[32,300]].reverse().map(([x,y])=>[A(x),E(y)]);
 const b=plate(o,18,k.mat('#0d0a08',{roughness:.95,metalness:0}),1.6);f.add(b);k.part('remote',b,{zoom:9});
 const p=G(f,0,0,18),W='#f2f4f3',tx=(s,x,y,h=1.7,c=W)=>put(p,txt(s,h,{color:c}),A(x),E(y),.12),
 btn=(id,m,x,y,l,h=2.3,c=W)=>{const g=G(p,A(x),E(y),0);g.add(m);if(l)put(g,txt(l,h,{color:c}),0,0,1.75);k.part(id,g,{press:1,zoom:6});return g},key=k.mat('#050403',{roughness:.95,metalness:0}),yel=k.mat('#8a7d00',{roughness:.95,metalness:0}),blu=k.mat('#084a7a',{roughness:.95,metalness:0}),org=k.mat('#8a4606',{roughness:.95,metalness:0}),grn=k.mat('#3f680c',{roughness:.95,metalness:0}),whi=k.mat('#e9ebea',{roughness:.5});
 const el=(w,h,m)=>rb(w,h,1.7,h/2,m,.3),boxl=(x0,y0,x1,y1)=>line(p,[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]].map(([a,b])=>[A(a),E(b)]),.25,.05,'#9a9490');
 tx('Power',113,95);{const g=btn('rpower',cyl(2.9,1.7,k.mat('#86110d',{roughness:.95,metalness:0})),113,141),r=new T.Mesh(new T.RingGeometry(1.15*S,1.5*S,28,1,PI/2+.5,2*PI-1),new T.MeshBasicMaterial({color:W,toneMapped:false}));r.userData.ink=1;put(g,r,0,0,1.75);const i=new T.Mesh(new T.PlaneGeometry(.35*S,1.5*S),r.material);i.userData.ink=1;put(g,i,0,1.1,1.76);for(const m of [r,i])m.userData.part='rpower'}
 boxl(166,94,416,256);tx('Camera select',291,112);for(const [i,x] of [202,291,380].entries()){put(p,cyl(.6,.1,'#d9dbda'),A(x),E(152));btn('rselect',el(5.6,3.8,yel),x,230,String(i+1),1.7,'#17191b')}
 {const w=rb(37.8,38.4,.12,1.2,whi,0);put(p,w,0,E(450),0)}
 [['1',127,307],['2',247,307],['3',367,307],['4',127,403],['5',247,403],['6',367,403],['7',127,499],['8',247,499],['9',367,499],['0',247,595]].forEach(([l,x,y])=>btn('rnum',rb(9.8,5.6,1.7,.5,key),x,y,l));
 tx('Preset',127,551,1.5,'#17191b');tx('Reset',367,551,1.5,'#17191b');{const g=btn('rpreset',rb(9.8,5.6,1.7,.5,grn),127,595);put(g,rb(4,2.3,.1,.3,whi,0),0,0,1.7)}btn('rreset',rb(9.8,5.6,1.7,.5,key),367,595,'↩',3);
 tx('Menu',109,665);{const g=btn('rmenu',cyl(2.7,1.7,blu),109,707);put(g,rb(3,2.2,.1,.2,k.mat('#cfe9fb'),0),0,0,1.7);for(const y of [.4,-.3])put(g,box(2,.25,.05,blu),0,y,1.8)}tx('Back Light',387,661,1.5);btn('rback',cyl(2.6,1.7,key),387,706,'☼',3.4);
 put(p,cyl(10.6,.35,k.mat('#1f5c8c',{roughness:.95,metalness:0})),0,E(832));
 for(const [id,x,y,w,h,l] of [['rtilt',247,708,7.3,10.4,'▲\nTilt'],['rtilt',247,956,7.3,10.4,'Tilt\n▼'],['rpan',132,832,9.6,7.8,'◀Pan'],['rpan',362,832,9.6,7.8,'Pan▶']])btn(id,rb(w,h,1.7,.7,key),x,y,l,1.7);btn('rhome',cyl(4.4,1.7,key),247,832,'↵',3.6);
 tx('Pan / Tilt\nReset',387,907,1.5);line(p,[[325,905],[368,945]].map(([a,b])=>[A(a),E(b)]),.25,.06,'#62b4ee');btn('rptreset',cyl(2.6,1.7,blu),387,958,'↩',2.6);
 put(p,rb(20,19.8,.12,.4,k.mat('#50722c',{roughness:.95,metalness:0}),0),0,E(1115));tx('Zoom',247,1035,1.7,'#17191b');for(const [id,x,l,a,c] of [['rslow',196,'Slow','⌃','⌄'],['rfast',298,'Fast','+','−']]){const g=btn(id,rb(6.2,14.4,1.7,.7,key),x,1124,l,1.7);put(g,txt(a,2.4,{color:'#a9a49f'}),0,4.2,1.75);put(g,txt(c,2.4,{color:'#a9a49f'}),0,-4.2,1.75)}
 boxl(65,1249,429,1362);{const w=box(6.4,2,.1,k.mat('#231c17'));put(p,w,0,E(1249),.01);tx('Focus',247,1249,1.7)}line(p,[[204,1290],[204,1276],[380,1276]].map(([a,b])=>[A(a),E(b)]),.2);line(p,[[291,1276],[291,1290]].map(([a,b])=>[A(a),E(b)]),.2);
 for(const [id,n,x,l,m] of [['raf','Auto',114,'AF',grn],['rfn','Far',202,'−',org],['rfn','Near',291,'+',org],['rmf','Manual',380,'MF',org]]){tx(n,x,1303,1.5);btn(id,el(5.4,3.8,m),x,1337,l,1.8)}
 for(const [id,n,x,l] of [['rpic','Picture',114,'◐'],['rfreeze','Freeze',202,'✱'],['rmirror','Mirror',291,'◫'],['rinfo','Info',380,'INFO']]){tx(n,x,1381,1.5);btn(id,el(5.4,3.8,whi),x,1415,l,l.length>1?1.2:2.4,'#17191b')}
 tx('L/R\nDirection Set',114,1528,1.5);btn('rlr',rb(5.4,3.8,1.2,1.7,key),114,1572);
 k.extra('remote',root)}

/* ================= Metal Plate B for the ceiling. U2, V2: places on the drawing of page 22 ================= */
{const root=G(sc,-190,-H0+1,0),f=k.face(root,'top',0,0,0),q=7.857,A=x=>(x-669)/q,E=y=>(692-y)/q,zn=k.mat('#7f8587',{metalness:.7,roughness:.42}),dkz=k.mat('#5d6265',{metalness:.7,roughness:.45}),t=1.2,at2=(o,x,y,z=0)=>put(f,o,A(x),E(y),z);
 const out=[[70,1305],[70,1314],[1270,1314],[1270,1305],[1278,1305],[1278,390],[1267,390],[1267,360]];for(let a=1;a<=8;a++){const u=a/9;out.push([1267-302*(u*.55+u*u*.45),360-290*(u*1.35-u*u*.35)])}out.push([965,69],[813,69],[528,69],[375,69]);for(let a=8;a>=1;a--){const u=a/9;out.push([73+302*(u*.55+u*u*.45),360-290*(u*1.35-u*u*.35)])}out.push([73,360],[73,390],[61,390],[61,1305]);
 const sh=new T.Shape;out.map(([x,y])=>[A(x)*S,E(y)*S]).reverse().forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();
 const hl=(pts)=>{const p=new T.Path;pts.forEach(([x,y],i)=>i?p.lineTo(A(x)*S,E(y)*S):p.moveTo(A(x)*S,E(y)*S));p.closePath();sh.holes.push(p)};
 for(const [x,y] of [[339,492],[999,492],[339,854],[999,854]]){const p=new T.Path;p.absarc(A(x)*S,E(y)*S,2.25*S,0,2*PI);sh.holes.push(p)}
 hl([[842,238],[1036,238],[1036,312],[1008,339],[870,339],[842,312]]);hl([[115,806],[277,806],[277,876],[250,900],[142,900],[115,876]]);hl([[573,1120],[767,1120],[767,1196],[740,1223],[600,1223],[573,1196]]);hl([[669,319],[784,319],[784,476],[669,476],[669,460],[695,460],[695,334],[669,334]]);
 const pl=k.ext(sh,t*S,zn,0);f.add(pl);k.part('plate',pl,{zoom:11});
 const add=(o,x,y,z,id='plate')=>{at2(o,x,y,z);k.part(id,o,{zoom:11});return o};
 /* turned-up edges and tabs. How high they stand is not given. */
 for(const x of [55,1283])add(box(1.2,116.5,6,zn),x,848,0).position.z+=0;
 for(const [x,y,w] of [[938,229,26],[195,799,22],[669,1112,26.5]]){add(box(w,1.6,5,zn),x,y,t);add(box(w*.78,8.4,1,zn),x,y+44,t+2)}
 /* long pressed ribs */
 for(const x of [156,1183]){const y0=x<600?230:230;add(rb(12.2,(640-y0)/q,1.1,6,dkz,.3),x,(y0+640)/2,t);add(rb(7,(622-y0)/q,1.3,3.4,zn,.3),x,(y0+622)/2,t)}
 for(const x of [329,1010]){add(rb(58.4,12.2,1.1,6,dkz,.3),x,1028,t);add(rb(53.8,7,1.3,3.4,zn,.3),x,1026,t)}
 /* spring clip in the middle */
 add(rb(18.2,43,1,1,dkz,.2),669,800,t);for(const y of [662,937]){add(cyl(1.8,.6,nik),669,y,t+1);add(cyl(1,.1,hole),669,y,t+1.6)}for(const y of [738,787,811,828,886])add(box(18.2,.4,.3,zn),669,y,t+1);for(const y of [724,874])add(rb(6,8,.8,1,zn,.2),669,y,t+1);
 /* front lip, and the two ears at the back */
 add(box(36.3,7,t,zn),670,42,0);add(box(16,7.4,1,zn),670,43,t+3);add(box(16,1,4,zn),670,72,t);add(cyl(1.7,.2,hole),669,42,t+4);for(const x of [116,1222]){add(rb(12,11.8,1.2,1,zn,.1),x,1365,0);add(ring(1.9,1.2,.3,dkz),x,1376,1.2);add(cyl(1.2,.1,hole),x,1376,1.25)}
 for(const [x,y] of [[339,492],[999,492],[339,854],[999,854]])add(ring(2.6,2.25,.2,dkz),x,y,t,'pholes').userData.part='pholes';
 const pt=(id,g)=>k.part(id,g,{zoom:7});for(const [x,y] of [[339,492],[999,492],[339,854],[999,854]])pt('pholes',at2(cyl(2.25,.3,hole),x,y,.05)||f.children.at(-1));
 k.extra('plate',root)}
};
