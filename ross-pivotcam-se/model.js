/* Ross PIVOTCam-SE: 3D model. Sizes in mm. The shapes are measured from the rear view and the bottom view in the user manual (page 12), scaled to the width of 220 mm (page 42).
   Places on the rear panel come from the photo in Ross's PIVOTCam SE brochure, the remote from the picture on page 19.
   Scale: 1 unit = 25 mm. Origin: tilt axis on the pan axis, 137.6 mm above the table. Front is +z, rear is -z, up is +y. */
window.PIVOTSE_BUILD=k=>{
const T=k.T,S=.04,PI=Math.PI,H0=137.6,FT=3,sc=k.scene;
const shell=k.mat('#0f1011',{roughness:.7,metalness:0}),arm=k.mat('#0d0e0f',{roughness:.7,metalness:0}),blk=k.mat('#090a0b',{roughness:.65,metalness:0}),dk=k.mat('#050606',{roughness:.75,metalness:0}),gls=k.mat('#121417',{roughness:.2,metalness:.2}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),rub=k.mat('#121314',{roughness:.95}),hole=k.mat('#000000',{roughness:1}),ink='#dfe3e2';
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
const turnz=(pr,m,seg=72)=>{const g=new T.Group;for(let i=1;i<pr.length;i++){const l=new T.LatheGeometry([pr[i-1],pr[i]].map(([z,r])=>new T.Vector2(r*S,z*S)),seg);l.rotateX(PI/2);const o=k.mesh(l,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;g.add(o)}return g};   /* every step of the profile keeps its own edge */
const cam=G(sc,0,-H0+FT,0);   /* y=0 is the bottom of the base, the feet go 3 mm lower */

/* ================= base: an oval, with a flat wall at the rear under an overhanging rim ================= */
const base=G(cam),A=110,B=87.7,ZW=-61.2,N=120,ang=Array.from({length:N},(_,i)=>-i/N*2*PI+PI/2);
const rimY=a=>{const x=A*Math.cos(a),z=B*Math.sin(a);return 21.1+(z<0?12.3*(1-(x/A)**2):0)};
{const low=[[0,.871],[.12,.9],[.3,.936],[.5,.965],[.72,.986],[.93,1]],R=[];
 for(const [t,f] of low)R.push(ang.map(a=>[A*f*Math.cos(a),t*rimY(a),Math.max(ZW,B*f*Math.sin(a))]));
 R.push(ang.map(a=>[A*Math.cos(a),.94*rimY(a),B*Math.sin(a)]));            /* underside of the rim */
 for(const q of [0,.04,.15,.3,.5,.7,.87,1]){R.push(ang.map(a=>{const x=(A+(68.3-A)*q)*Math.cos(a),z=(B+(68.3-B)*q)*Math.sin(a),y0=rimY(a);return [x,y0+(43-y0)*(q+.27*q*(1-q)),z]}))}
 const b=loft(R,shell,{crease:24});base.add(b);k.part('base',b,{zoom:9,at:[-92*S,26*S,30*S]})}
/* a place on the upper slope of the base: x sideways, q from the rim (0) to the top (1), side 1 = front */
const slope=(x,q,side)=>{const a0=A+(68.3-A)*q,b0=B+(68.3-B)*q,z=side*b0*Math.sqrt(1-(x/a0)**2),y0=21.1+(side<0?12.3*(1-(x/A)**2):0),y=y0+(43-y0)*(q+.27*q*(1-q)),d=.02,q2=q+d,b2=B+(68.3-B)*q2,a2=A+(68.3-A)*q2,z2=side*b2*Math.sqrt(1-(x/a2)**2),y2=y0+(43-y0)*(q2+.27*q2*(1-q2)),g=G(base,x,y,z);
 g.rotation.order='YXZ';const nx=x/(a0*a0),nz=z/(b0*b0);g.rotation.y=Math.atan2(nx,nz);g.rotation.x=-Math.atan2(Math.hypot(z-z2)||.01,y2-y);return g};
/* tally light, bar on the front slope */
{const m=new T.MeshBasicMaterial({color:'#b9c3c8',toneMapped:false}),g=slope(0,.86,1),b=rb(17,1.7,.8,.8,shell,.1);b.material=m;b.castShadow=false;put(g,b,0,0,.1);b.userData.ink=1;const h=G(g);put(h,ring(.1,.05,.01,blk));k.part('tally',g,{zoom:6,at:[0,0,.05]});const C={red:'#ff2a1f',green:'#28d84f',blue:'#2f8dff'};k.screens.push(s=>m.color.set(C[s.tally]||'#6d7478'))}
/* name on the slope, plain letters */
for(const side of [1,-1]){for(const [i,c] of [...'PIVOTCam HD'].entries()){if(c==' ')continue;const x=side*(i-5)*4.2,g=slope(x,side>0?.55:.6,side);put(g,txt(c,3.6),0,0,.45)}for(const u of [-1,1])for(let i=0;i<5;i++){const g=slope(u*(31+i*3.4),side>0?.55:.6,side),l=new T.Mesh(new T.PlaneGeometry(3.6*S,.35*S),new T.MeshBasicMaterial({color:ink,toneMapped:false}));l.userData.ink=1;put(g,l,0,0,.3)}}
/* window on the front of the base */
{const W=44,v=[],id=[],n=40,m=8,pt=(x,t)=>{const L=[[0,.871],[.12,.9],[.3,.936],[.5,.965],[.72,.986],[.93,1]],f=at(L,t)+.004;return [x,t*21.1,B*f*Math.sqrt(1-(x/(A*f))**2)]};
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,w=j/m*2-1,e=Math.abs(w)>.6?1-.07*((Math.abs(w)-.6)/.4)**2:1,q=pt(u*W*e,.5+w*.34);v.push(q[0]*S,q[1]*S,q[2]*S)}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;id.push(a,a+1,b+1,a,b+1,b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();const o=k.mesh(g,gls);o.castShadow=false;base.add(o);k.part('window',o,{zoom:8,at:[-30*S,10*S,86*S]})}

/* ================= rear wall. X, Y: places on the brochure photo of the rear ================= */
const rf=k.face(base,'right',0,0,ZW*S);rf.rotation.set(0,PI,0);
const X=p=>(p-1189)*.1276,Y=p=>(1250-p)*.1276,R=(o,x,y,z=0)=>put(rf,o,X(x),Y(y),z),L=(s,x,h=2.3)=>R(txt(s,h),x,1188,1.12);
{const p=plate([[706,1160],[752,1207],[1645,1207],[1688,1155],[1676,1062],[1520,1046],[1350,1036],[1180,1032],[1010,1036],[850,1046],[718,1062]].reverse().map(([x,y])=>[X(x),Y(y)]),1,blk,.1);const g=p.geometry;g.computeVertexNormals();rf.add(p);k.part('panel',p,{zoom:8,at:[-45*S,24*S,.02]})}
const Z=1.02,scr=(x,y,r=1.7,z=Z)=>{const g=new T.Group;g.add(cyl(r,.5,nik));for(const a of [0,PI/2]){const c=box(r*1.2,r*.3,.1,'#1a1c1d');c.rotation.z=a;put(g,c,0,0,.5)}R(g,x,y,z);k.part('panel',g,{zoom:8})};
scr(671,1117,1.8,.02);scr(1708,1119,1.8,.02);scr(1174,1068);scr(1174,1147);
/* RS232 IN and OUT: 8-pin mini DIN, pins as on page 43 */
for(const [id,x] of [['rsin',770],['rsout',912]]){const g=new T.Group;g.add(rb(15,13.4,1.6,.4,blk,.2));put(g,ring(5,4.4,.5,dk),0,0,1.6);put(g,cyl(4.4,.3,k.mat('#222426')),0,0,1.4);for(const [u,v] of [[-1.5,2],[0,2],[1.5,2],[-2.3,0],[.4,0],[2.2,0],[-.9,-1.9],[.9,-1.9]])put(g,cyl(.42,.08,hole),u,v,1.7);put(g,box(1.2,.8,.09,hole),0,3.7,1.7);for(const u of [-1,1])put(g,box(1.3,.9,.09,hole),u*2.7,-2.6,1.7);R(g,x,1114,Z);k.part(id,g,{zoom:4})}
L('IN---RS232---OUT',841);
/* HD-SDI and GENLOCK: BNC */
for(const [id,x,l] of [['sdi',1063,'3G-SDI'],['gl',1281,'GENLOCK']]){const g=new T.Group;put(g,cyl(7,1.4,dk,{seg:6}),0,0,0);put(g,cyl(5.8,1.4,nik),0,0,1.4);put(g,k.tube(4.85*S,4.85*S,3.7*S,14*S,met),0,0,1);put(g,cyl(3.7,.2,nik),0,0,3);put(g,k.tube(2.3*S,2.3*S,1*S,10*S,k.mat('#d5d8d7')),0,0,3);put(g,cyl(.6,11,gold),0,0,3);for(const s of [-1,1]){const p=cyl(1,1.4,met);p.rotation.x=-s*PI/2;put(g,p,0,s*4.6,11.5)}R(g,x,1108,Z);k.part(id,g,{zoom:4.4});L(l,x+(id=='sdi'?2:-3))}
/* LAN */
{const g=new T.Group;g.add(frame(16.4,13.2,1.6,1,.4,met));put(g,box(14.4,11.4,.2,'#050505'),0,0,.1);const q=[[-5.9,-4.2],[5.9,-4.2],[5.9,1.8],[3.2,1.8],[3.2,3],[1.9,3],[1.9,4.3],[-1.9,4.3],[-1.9,3],[-3.2,3],[-3.2,1.8],[-5.9,1.8]],f=k.shape([[-7.2,-5.7],[7.2,-5.7],[7.2,5.7],[-7.2,5.7]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.9*S,met,0),0,0,.4);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-2.8,.3);R(g,1438,1114,Z);k.part('lan',g,{zoom:4});L('LAN',1441)}
/* DC12V, with its yellow ring, and the small round part next to it */
{const y=k.mat('#e8c81a',{roughness:.45}),g=new T.Group;g.add(ring(4,2.75,1.6,y));g.add(cyl(2.75,.2,hole));put(g,ring(1.7,1.3,1,y),0,0,.2);g.add(cyl(.9,1.5,nik));R(g,1570,1117,Z);k.part('dcin',g,{zoom:4});L('DC12V',1577);const q=G(rf,X(1567),Y(1071),1.1);line(q,[[-4.6,0],[-1.6,0]],.25);line(q,[[.2,0],[4,0]],.25);const c=new T.Mesh(new T.RingGeometry(1.15*S,1.4*S,20,1,-PI/2,PI),new T.MeshBasicMaterial({color:ink,toneMapped:false}));c.userData.ink=1;put(q,c,-.9,0,.06);
 const h=new T.Group;h.add(ring(1.5,.9,.5,dk));h.add(cyl(.9,.1,hole));R(h,1640,1128,Z);k.part('dot',h,{zoom:4})}

/* ================= underside. U, V: places on the bottom view, page 12, with the rear at the top ================= */
const bf=k.face(base,'bottom',0,0,0),b2=G(bf);b2.rotation.z=PI;const M=.18456,P=(o,x,y,z=0)=>put(b2,o,(x-775)*M,(543-y)*M,z);
{const col=[336,435,534,633,732,831,930,1029,1128],has=(c,r)=>c<3||c>5||r>10||(c==3||c==4)&&r<4;const g=G(b2);for(let c=0;c<9;c++)for(let r=0;r<14;r++)if(has(c,r))put(g,rb(85*M,12*M,.08,6*M,hole,0),(col[c]+42.5-775)*M,(543-395.5-r*22.8)*M,.05);k.part('vents',g,{zoom:9,at:[-55*S,0,.05]});
 const p=rb(214*M,145*M,1.2,.4,k.mat('#3a3d40',{metalness:.5,roughness:.45}),.1);P(p,773,555.5);k.part('tripod',p,{zoom:6});
 for(const [x,y] of [[699,519],[850,519],[774,594]]){const h=cyl(17*M,.08,hole);P(h,x,y,1.2);k.part('tripod',h,{zoom:6})}
 {const h=new T.Group;h.add(ring(25*M,18*M,.4,nik));h.add(cyl(18*M,.1,hole));P(h,774,519,1.2);k.part('tripod',h,{zoom:6})}
 /* six DIP switches: 1 to 5 on, 6 off, as on page 16 */
 {const g=new T.Group;g.add(frame(74*M,50*M,.5,1.4,1.6,blk));g.add(rb(70*M,46*M,.12,1.4,hole,0));put(g,box(10.4,5.6,.4,k.mat('#4d5154')),0,0,.1);for(let i=0;i<6;i++){const x=(i-2.5)*1.62;put(g,box(.95,2.9,.06,hole),x,-.1,.5);const n=box(.85,1,.35,'#f0f2f1');put(g,n,x,i<5?.75:-.95,.5);put(g,txt(String(i+1),.75),x,-2.25,.55)}put(g,txt('ON',.75),-4.05,2.2,.55);P(g,863,436,.05);k.part('dip',g,{zoom:2.6})}
 for(const [x,y] of [[411,331],[1137,331],[411,756],[1137,756]]){const f=new T.Group;f.add(cyl(56*M,1,blk));put(f,cyl(48*M,2,rub),0,0,1);P(f,x,y);k.part('feet',f,{zoom:7})}}

/* ================= turning part: round plate with two arms ================= */
{const n=cyl(61.3,2.4,dk);n.rotation.x=-PI/2;put(cam,n,0,42.8,0)}
const turn=G(cam),circ=(y,r,n=96)=>Array.from({length:n},(_,i)=>{const a=-i/n*2*PI+PI/2;return [r*Math.cos(a),y,r*Math.sin(a)]});
{const d=loft([circ(44.9,64),circ(45.6,64.7),circ(51.2,64.7),circ(51.7,64.4),circ(56.6,55.6),circ(61.3,46.6),circ(62.1,44.6)],shell,{crease:20});turn.add(d);k.part('yoke',d,{zoom:9,at:[0,48*S,64*S]});
 for(const s of [1,-1])for(const q of [1,-1]){const c=[[42.4,45],[42.4,51.6]],z=r=>q*Math.sqrt(r*r-42.4*42.4);const pts=[[45.6,64.85],[51.3,64.85],[56.6,55.8],[61.3,46.8]].map(([y,r])=>new T.Vector3(s*42.4*S,y*S,z(r)*S));for(let i=1;i<pts.length;i++){const l=new T.LineCurve3(pts[i-1],pts[i]);const m=k.mesh(new T.TubeGeometry(l,1,.16*S,6),dk);m.castShadow=false;turn.add(m)}}}
/* arms: flat plates 17.3 mm thick with a round top */
for(const s of [1,-1]){const W=22.5,cy=161-W,pr=[[-W-1.5,53],[W+1.5,53],[W,75],...Array.from({length:25},(_,i)=>[W*Math.cos(i/24*PI),cy+W*Math.sin(i/24*PI)]),[-W,75]];
 const rg=(x,o)=>pr.map(([z,y])=>[x,y>cy?cy+(y-cy)*(W-o)/W:y,z*(W-o)/W]),X0=42.2,X1=59.5,RR=[rg(X0,0),rg(57,0),rg(58.3,.5),rg(59.1,1.4),rg(X1,2.8)].map(r=>r.map(([x,y,z])=>[s*x,y,z]));
 const a=loft(RR,arm,{crease:30});turn.add(a);k.part('yoke',a,{zoom:9,at:[s*59*S,105*S,8*S]});
 const g=loft([[61.5,6.4,6],[70,3.6,4],[77.8,.2,1]].map(([y,w,d])=>[[42.3,y,d],[42.3-w,y,d*.5],[42.3-w,y,-d*.5],[42.3,y,-d]].map(([x,q,z])=>[s*x,q,z])),arm,{crease:20});turn.add(g);k.part('yoke',g,{zoom:9});
 const h=cyl(11.5,5,dk);h.rotation.y=s*PI/2;put(turn,h,s*37.8,H0-FT,0)}

/* ================= camera head ================= */
const head=G(turn,0,H0-FT,0),HL=window.PIV_HL||[-52,56];
{const [a,c]=HL,b=turnz([[a,0],[a,21.1],[a+.35,21.2],[a+.35,21.6],[a,21.7],[a,28.8],[a+5.6,35.2],[a+6.4,35.4],[a+6.8,35.1],[a+7.2,35.4],[c-5,35.4],[c-4.6,34.9],[c-4.2,35.4],[c-1,35.4],[c,34.6]],shell,96);head.add(b);k.part('head',b,{zoom:8,at:[0,35*S,0]});
 const hub=cyl(18,76.2,shell);hub.rotation.y=PI/2;put(head,hub,-38.1,0,0);k.part('head',hub,{zoom:8});
 const f=G(head,0,0,c);f.add(put(f,ring(34.6,27.6,.8,shell),0,0,-.8));const g=G(f);g.add(ring(27.6,26.6,.3,blk));put(g,k.tube(26.7*S,27.5*S,26.4*S,9*S,dk),0,0,-9);put(g,cyl(26.6,.2,'#020304'),0,0,-9);
 const dome=(r,H,m)=>{const e=new T.SphereGeometry((r*r+H*H)/2/H*S,48,20,0,2*PI,0,Math.asin(r/((r*r+H*H)/2/H)));e.rotateX(PI/2);const o=k.mesh(e,m);o.castShadow=false;return [o,-((r*r+H*H)/2/H)+H]};
 const [d1,z1]=dome(17,5,k.mat('#131a2b',{metalness:.35,roughness:.05}));put(g,d1,0,0,z1-9);put(g,ring(19.5,17,3,blk),0,0,-8.8);const [d2,z2]=dome(26.4,5,k.mat('#5a7a86',{metalness:.1,roughness:.06,transparent:true,opacity:.22}));put(g,d2,0,0,z2-6);k.part('lens',g,{zoom:6,az:-.1,el:.05})}
/* the practice pages move the head */
k.screens.push(s=>{turn.rotation.y=-(s.pan||0)*PI/180;head.rotation.x=-(s.tilt||0)*PI/180});

/* ================= infrared remote. E, F: places on the picture of page 19. Its real size is not published. ================= */
{const root=G(sc,178,-H0+96,10);root.rotation.set(1.25,0,0);const f=k.face(root,'top',0,0,0),q=7.2,E=x=>(x-202.5)/q,F=y=>(796-y)/q,W='#f2f4f3';
 const cor=(cx,cy,r,a0)=>Array.from({length:9},(_,i)=>{const a=a0-i/8*PI/2;return [E(cx+r*Math.cos(a)),F(cy-r*Math.sin(a))]}),o=[...cor(53,50,12,PI),...cor(353,50,12,PI/2),...cor(315,1504,49,0),...cor(90,1504,49,-PI/2)].reverse();
 const b=plate(o,16,k.mat('#040404',{roughness:.95,metalness:0}),1.4);f.add(b);k.part('remote',b,{zoom:9});
 const p=G(f,0,0,16),gray=k.mat('#141415',{roughness:.95,metalness:0}),edge=k.mat('#38383a',{roughness:.95,metalness:0}),red=k.mat('#8a0f12',{roughness:.95,metalness:0}),cy=k.mat('#045c86',{roughness:.95,metalness:0}),grn=k.mat('#045a24',{roughness:.95,metalness:0}),yel=k.mat('#a39200',{roughness:.95,metalness:0}),lt=k.mat('#7d7f80',{roughness:.95,metalness:0});
 const btn=(id,x,y,m,o={})=>{const g=G(p,E(x),F(y)),w=o.w,r=o.r;if(r){g.add(cyl((r+3)/q,1.1,edge));put(g,cyl(r/q,1.5,m))}else{g.add(rb((w+5)/q,(o.h+5)/q,1.1,5/q,edge,.1));put(g,rb(w/q,o.h/q,1.5,3/q,m,.1))}if(o.t)put(g,txt(o.t,(o.s||22)/q,{color:o.c||W}),0,0,1.54);k.part(id,g,{press:1,zoom:o.z||5});return g};
 const lab=(t,x,y,s=17)=>put(p,txt(t,s/q),E(x),F(y),.1);
 lab('POWER',106,87);lab('FREEZE',202,87);lab('IRT',300,87);
 {const g=btn('rpower',106,132,red,{r:29}),a=new T.Mesh(new T.RingGeometry(12*1/q*S,16/q*S,28,1,PI/2+.5,2*PI-1),new T.MeshBasicMaterial({color:W,toneMapped:false})),i=new T.Mesh(new T.PlaneGeometry(3.6/q*S,18/q*S),a.material);for(const [m,y] of [[a,0],[i,1.4]]){m.userData.ink=1;m.userData.part='rpower';put(g,m,0,y,1.55)}
  const h=btn('rfreeze',202,132,cy,{r:29,t:'!',s:19}),c=new T.Mesh(new T.RingGeometry(12/q*S,18/q*S,28),new T.MeshBasicMaterial({color:W,toneMapped:false}));c.userData.ink=1;c.userData.part='rfreeze';put(h,c,0,0,1.55);
  const j=btn('rirt',300,132,grn,{r:29}),d=new T.Mesh(new T.RingGeometry(12/q*S,15/q*S,28),new T.MeshBasicMaterial({color:W,toneMapped:false})),e=new T.Mesh(new T.CircleGeometry(3.6/q*S,16),d.material);for(const m of [d,e]){m.userData.ink=1;m.userData.part='rirt';put(j,m,0,0,1.55)}}
 const C4=[97.5,167.5,237.5,307.5],box4=(id,y,m,T4,o={})=>T4.forEach((t,i)=>btn(Array.isArray(id)?id[i]:id,C4[i],y,m,{w:53,h:o.h||31,t,s:o.s||14,c:o.c}));
 box4('rset',205,gray,['SET1','SET2','SET3','SET4']);box4('rcam',266,lt,['CAM1','CAM2','CAM3','CAM4'],{c:'#0b0c0d',s:15});
 const ln=(pts,w=.45)=>line(p,pts.map(([x,y])=>[E(x),F(y)]),w,.05,W);ln([[141,237],[60,237],[60,291],[345,291],[345,237],[264,237]]);lab('CAMERA SELECT',202,238,10);
 [['1',106,340],['2',202,340],['3',300,340],['4',106,419],['5',202,419],['6',300,419],['7',106,498],['8',202,498],['9',300,498],['0',202,577]].forEach(([t,x,y])=>btn('rnum',x,y,gray,{r:29,t,s:26}));btn('rlearn',106,577,gray,{r:29,t:'LEARN',s:13});btn('rclr',300,577,gray,{r:29,t:'CLR PRE',s:12});
 ln([[66,716],[66,628],[78,615],[328,615],[340,628],[340,716]]);ln([[66,804],[66,906],[78,919],[328,919],[340,906],[340,804]]);lab('F\nO\nC\nU\nS',66,760,12);lab('Z\nO\nO\nM',340,760,12);
 for(const [id,x] of [['rfocus',103],['rzoom',303]])for(const [t,y] of [['+',652],['−',886]])btn(id,x,y,gray,{r:26,t,s:34});
 {put(p,ring(108/q,101/q,.5,k.mat('#f0f1f1')),E(202.5),F(769));const g=G(p,E(202.5),F(769));g.add(cyl(101/q,1.5,gray));for(const [a,x,y] of [['▲',0,67],['▼',0,-67],['◀',-67,0],['▶',67,0]])put(g,txt(a,24/q),x/q,y/q,1.54);k.part('rnav',g,{press:1,zoom:5,at:[0,65/q*S,1.6*S]});btn('rok',202.5,769,gray,{r:38,t:'OK',s:27}).position.z+=.6*S}
 [['raf','AF'],['rmf','MF'],['rreset','RESET'],['rmenu','MENU']].forEach(([id,t],i)=>btn(id,[96,166,237,307][i],958,gray,{r:25,t,s:t.length>2?14:21}));
 [['F1',red],['F2',grn],['F3',yel],['F4',cy]].forEach(([t,m],i)=>btn('rf',[96,166,237,307][i],1027,m,{r:23,t,s:20}));
 box4(['rliml','rlimr','rlmtclr','rscan'],1088,gray,['LIMIT L','LIMIT R','LMT CLR','SCAN'],{s:12});box4(['rblc','rblc','rbright','rbright'],1144,gray,['BLC OFF','BLC ON','BRIGHT-','BRIGHT+'],{s:12});
 for(const y of [1191,1299])put(p,frame(268/q,38/q,.3,2.4/q,3/q,edge),E(202.5),F(y));box4('rfmt',1245,cy,['1080@60','1080@50','1080@30','1080@25'],{h:51,s:12});box4('rfmt',1353,cy,['720@60','720@50','720@30','720@25'],{h:51,s:12});
 k.extra('remote',root)}
};
