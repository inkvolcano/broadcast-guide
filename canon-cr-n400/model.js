/* Canon CR-N400 and CR-N350: 3D model. All sizes below are in mm, measured from the dimension drawing in the user manual (page 23) and the drawing of the rear panels (page 10).
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). Origin: pan axis, 110 mm above the bottom plate. Front is +z, rear is -z, up is +y. */
window.CRN400_BUILD=(k,model)=>{
const T=k.T,S=.04,PI=Math.PI,H0=110,sc=k.scene;
const blk=k.mat('#151618',{roughness:.66,metalness:.06}),dk=k.mat('#0c0d0e',{roughness:.75}),gls=k.mat('#08090a',{roughness:.12,metalness:.2}),pan=k.mat('#18191b',{roughness:.8}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#dfe3e2';
/* ---- helpers in mm ---- */
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>k.text(s,{h:h*S,color:ink,...o});
const line=(p,pts,w,z=.06)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),new T.MeshBasicMaterial({color:ink,toneMapped:false}));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>v.push(a,b,c);
 for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rs[r][i],b=rs[r][j],c=rs[r+1][i],d=rs[r+1][j];tri(a,b,d);tri(a,d,c)}
 const cap=(q,f)=>{const g=T.ShapeUtils.triangulateShape,flat=q.map(p=>p),ax=Math.max(...q.map(p=>p[1]))-Math.min(...q.map(p=>p[1]))<1e-3?[0,2]:[0,1],s=q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));for(const t of g(s,[]))f?tri(flat[t[0]],flat[t[1]],flat[t[2]]):tri(flat[t[2]],flat[t[1]],flat[t[0]])};
 if(c0)cap(rs[0],0);if(c1)cap(rs.at(-1),1);
 /* orient: all faces outward */
 {let q=0;for(let i=0;i<v.length;i+=3){const [a,b,c]=[v[i],v[i+1],v[i+2]];q+=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}if(q<0)for(let i=0;i<v.length;i+=3)[v[i+1],v[i+2]]=[v[i+2],v[i+1]]}
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
/* profile lookup: list of [height, value] */
const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
const N4=model!='n350';
const cone=y=>88-3.6*y/76;                    /* base radius at height y */
const cam=G(sc,0,-H0,0);

/* ================= base: a cone in front, a box behind that rises around the rotating part ================= */
const base=G(cam);
const Wp=[[0,86],[60,83.2],[66,82.9],[70,82.4],[74,81.2],[77,79.4],[79.5,77],[81.5,74],[83.5,69.5],[85.5,64],[87.5,56],[89.2,48.5],[90.6,40],[91.4,31],[91.8,20],[92,8]];
const wing=(y,z,o=0)=>at(Wp,y)-o-3.4*Math.max(0,Math.min(1,(-33.5-z)/72)),rz=y=>105.9-2*y/82,PR=84.9;
const lip=(x,y)=>y>88?Math.min(1,(y-88)/1.4)*2.4*(1-Math.min(1,(x/72)**2)):0;
const sec=(y,o=0)=>{const R=cone(y)-o,a0=Math.asin(27/R),p=[];for(let i=0;i<=60;i++){const a=-a0+(PI+2*a0)*i/60;p.push([R*Math.cos(a),y,R*Math.sin(a)])}
 const Z=-rz(y)+2.4+o,s=[[-wing(y,-33.5,o),y,-33.5],[-wing(y,-60,o),y,-60],[-wing(y,-104,o),y,Z+1.6],[-wing(y,-104,o)+1.6,y,Z]];p.push(...s,...s.slice().reverse().map(([x,q,z])=>[-x,q,z]));return p};
{const b=loft([0,.6,15,30,45,60,66,70,74,75.4].map((y,i)=>sec(y,i?0:.6)).concat([sec(76,.6)]),blk,{crease:28});base.add(b);k.part('base',b,{zoom:12,at:[-76*S,38*S,40*S]});const g=G(base,0,76,0);g.rotation.x=-PI/2;g.add(ring(83.9,60,.15,k.mat('#060607',{roughness:1,metalness:0})));g.add(cyl(82.6,2.4,k.mat('#060607',{roughness:1,metalness:0})))}
/* the raised part, cut out around the rotating part */
{const N=40,ys=[75.8,77,78.2,79.5,80.5,81.5,82.5,83.5,84.5,85.5,86.5,87.5,88.4,89.2,90,90.6,91,91.4,91.7,91.9,92];
 const cr=y=>{const w=wing(y,-33.5),q=[];for(let i=0;i<=N;i++){const x=w*(1-2*i/N);q.push([x,y,-Math.sqrt(Math.max(1,PR*PR-x*x))])}const z1=-Math.sqrt(Math.max(1,PR*PR-w*w)),e=-rz(y)+2.4;
  for(let i=0;i<=N;i++){const u=-1+2*i/N,z=e-lip(u*w,y),k1=wing(y,z)/w;q.push([u*w*k1,y,Math.min(z,z1-.6)])}return q};
 const h=loft(ys.map(cr),blk,{crease:26});base.add(h);k.part('base',h,{zoom:12,at:[-60*S,86*S,-80*S]});
 /* four small marks on the top edge */
 for(const s of [1,-1])for(const [x,z,a] of [[36.5,-85.5,.4],[53.5,-73.5,.72]]){const m=box(.35,.12,5,dk);m.rotation.y=-s*a;put(base,m,s*x*1.012,at(Wp.map(q=>[-q[1],q[0]]),-Math.abs(x)*1.02)+.1,z*1.012)}}
/* shell rim around the rear panel */
const RT=Math.atan2(2,82);
{const pr=o=>{const p=Wp.map(([y,w])=>[-(w-3.4-o),y>=77?y-o*.9:y]).filter(q=>q[1]>=0);p.push([0,92-o*.9]);return [...p,...p.slice(0,-1).reverse().map(([x,y])=>[-x,y])]};
 const sh=k.shape(pr(0).map(p=>[p[0]*S,p[1]*S])),h=new T.Path,q=pr(2.6);q.forEach(([x,y],i)=>{const Y=Math.max(y,.6);i?h.lineTo(x*S,Y*S):h.moveTo(x*S,Y*S)});h.closePath();sh.holes.push(h);
 const f=k.face(base,'right',0,0,-rz(0)*S);f.rotation.set(0,PI,0);f.rotateX(-RT);const r=k.ext(sh,3.2*S,blk,.01);r.position.z=-2.6*S;f.add(r)}
/* parts that follow the cone at the front */
const patch=(y0,y1,hw,off,m,rows=6,cols=40)=>{const v=[],id=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const y=y0+(y1-y0)*j/rows,x=(i/cols*2-1)*hw(y),R=cone(y)+off;v.push(x*S,y*S,Math.sqrt(R*R-x*x)*S)}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+cols+1;id.push(a,a+1,b+1,a,b+1,b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();return k.mesh(g,m)};
const onCone=(x,y,off=.3)=>{const R=cone(y)+off,g=G(base,x,y,Math.sqrt(R*R-x*x));g.rotation.order='YXZ';g.rotation.y=Math.asin(x/R);g.rotation.x=-Math.atan2(3.6,76);return g};
{const hw=y=>y>66?55.4+(58-55.4)*(y-66)/10:55.4-(5-Math.sqrt(Math.max(0,25-(66-y)**2)));base.add(patch(60.4,76.1,y=>hw(Math.max(61.05,y))+.6,.12,dk,14));
 const s=patch(61.1,76.1,hw,.4,gls,14);base.add(s);k.part('irfront',s,{zoom:8,el:.1,az:-.35});
 base.add(patch(13.3,61.1,()=>28.5,.12,dk));const lp=patch(13.9,60.6,()=>27.9,.5,blk,8);base.add(lp);k.part('logo',lp,{zoom:8,el:.05});
 const g=onCone(0,22,.7);put(g,frame(12,7,.12,.5,1.6,nik),0,0,-.05);put(g,txt('4K',4.2),0,0,.12)}
/* POWER and STATUS lamps. They follow the practice settings page. */
const lampAt=(id,x,n,col)=>{const g=onCone(x,68,.45),m=new T.MeshBasicMaterial({color:'#303335',toneMapped:false}),a=G(g);a.add(rb(6.4,3.8,.25,1.9,dk,0));const q=rb(5,2.5,.4,1.25,dk,0);q.material=m;q.castShadow=false;a.add(q);q.userData.ink=1;k.part(id,a,{zoom:6,el:.05,az:-.15});put(g,txt(n,2.3),0,4,.15);k.screens.push(s=>m.color.set(col(s)))};
lampAt('power',-14.2,'POWER',s=>s.lamps===false?'#303335':s.on===false?'#ff8a1e':'#35d25a');lampAt('status',14.2,'STATUS',s=>s.on===false&&s.lamps!==false?'#ff8a1e':'#303335');
/* air intake and one screw on both sides */
const side=(d,y,z)=>{const g=G(base,d*wing(y,z),y,z),n=new T.Vector3(d,.044,-.047).normalize(),x=new T.Vector3().crossVectors(new T.Vector3(0,1,0),n).normalize(),u=new T.Vector3().crossVectors(n,x);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,u,n));return g};
for(const d of [1,-1]){const g=side(d,41.9,-56);g.add(rb(59,20.8,.3,2.2,dk,0));g.add(rb(57.8,19.6,.8,1.8,blk,.25));put(g,rb(42.4,12.2,.45,1.9,dk,0),0,1.2,.6);put(g,frame(42.4,12.2,.6,.6,1.9,blk),0,1.2,.6);for(let i=0;i<11;i++)put(g,box(1.9,10.6,.9,blk),-18.9+i*3.78,1.2,.95);put(g,txt('AIR INTAKE',2.2),0,-7.3,.85);k.part('intake',g,{zoom:8});
 const s=side(d,9.6,-94);s.add(ring(3,2.1,.35,blk));s.add(cyl(2.1,.2,nik));for(const a of [0,PI/2]){const c=box(2.2,.5,.1,'#17191a');c.rotation.z=a;put(s,c,0,0,.22)}}

/* ================= rear panel, positions measured from the terminal drawing (manual page 10) ================= */
const rf=k.face(base,'right',0,0,-(rz(0)-1.6)*S);rf.rotation.set(0,PI,0);rf.rotateX(-RT);
const X=p=>(p-996)/11.21,Y=p=>(1069-p)/11.21,R=(o,x,y,z=0)=>put(rf,o,X(x),Y(y),z),L=(s,x,y,h=2.2,o)=>{const t=txt(s,h,o);t.scale.x*=.82;return R(t,x,y,.12)},ln=(q,w=.3)=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),w,.1);
const pl=(q,d,m,z=0,b=.1)=>{const p=plate(q.map(([x,y])=>[X(x),Y(y)]),d,m,b);p.position.z=z*S;rf.add(p);return p};
{const p=pl([[95,1062],[158,168],[480,163],[495,150],[497,88],[510,78],[1490,78],[1500,88],[1503,150],[1516,163],[1836,168],[1894,1062]],1.2,pan,-1.2,.2);k.part('panel',p,{zoom:12});
 pl([[1340,1062],[1345,1038],[1792,1038],[1800,1062]],.4,met,-.1);pl([[1808,1062],[1808,985],[1826,968],[1884,968],[1890,1062]],.15,nik,0,0);
 pl([[205,164],[205,235],[222,250],[260,250],[277,235],[277,164]],.15,nik,0,0);pl([[1720,164],[1720,235],[1737,250],[1775,250],[1792,235],[1792,166]],.15,nik,0,0)}
const scr=(x,y,r=1.9)=>{const g=G(rf,X(x),Y(y),.1);g.add(ring(r*1.22,r,.45,nik));g.add(cyl(r,.8,k.mat('#33363a',{metalness:.6,roughness:.4})));for(const a of [0,PI/2]){const c=box(r*1.05,r*.28,.1,'#000000');c.rotation.z=a+.3;put(g,c,0,0,.82)}};
for(const q of [[241,217],[1755,217],[1844,1002]])scr(...q,2.1);
/* the two lugs above the panel, open boxes that narrow towards the end */
for(const [a,b] of [[290,490],[1512,1712]]){const w=X(b)-X(a),q=[[-w/2,0],[w/2,0],[w/2-2.4,13.5],[w/2-4,15],[-w/2+4,15],[-w/2+2.4,13.5]].reverse(),g=G(rf,X((a+b)/2),82.4,0);const top=plate(q.map(([x,y])=>[x,-y]),1.4,blk,.2);top.rotation.x=PI/2;top.position.y=7*S;top.scale.y=-1;top.scale.y=1;g.add(top);top.rotation.x=-PI/2;top.position.y=5.4*S;
 for(const s of [1,-1]){const h=box(1.3,6,14,blk);h.rotation.y=-s*.17;put(g,h,s*(w/2-1.9),3,7)}put(g,rb(w-6.5,5.4,1.2,1,blk,.2),0,3.3,13.6);put(g,box(w-4,4.6,.3,dk),0,3,.1);k.part('lugs',g,{zoom:7,n:[0,.5,1]})}
/* cable clamp next to the LAN socket */
{const g=new T.Group;g.add(rb(5.2,16,2,.6,k.mat('#0e0f10',{roughness:.7}),.2));put(g,rb(3.4,16,7,.6,k.mat('#101112',{roughness:.7}),.3),-.7,0,1.8);put(g,rb(5.6,4.4,2.2,1,dk,.3),0,-.8,7);R(g,279,690);k.part('clamp',g,{zoom:7,az:-.5})}
/* network sockets, tab side up as in the drawing */
const rj=(w,h,leds)=>{const g=new T.Group;g.add(frame(w,h,1.4,1.5,.8,met));g.add(put(g,box(w-3,h-3,.2,'#050505'),0,0,.15));const q=[[-6,-4.6],[6,-4.6],[6,1.4],[3.2,1.4],[3.2,3.4],[1.9,3.4],[1.9,4.9],[-1.9,4.9],[-1.9,3.4],[-3.2,3.4],[-3.2,1.4],[-6,1.4]];const f=k.shape([[-w/2+1.4,-h/2+1.4],[w/2-1.4,-h/2+1.4],[w/2-1.4,h/2-1.4],[-w/2+1.4,h/2-1.4]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.3);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);if(leds)for(const s of [-1,1])put(g,box(2.6,1.5,.3,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.4,h/2-2.7,1);return g};
{const g=rj(18.9,15,1);R(g,364,879);k.part('lan',g,{zoom:7});L('LAN',364,772);const c=364;for(const [a,b] of [[c,985],[c-23,1024],[c+23,1024]])ln([[a-15,b-8],[a+15,b-8],[a+15,b+8],[a-15,b+8],[a-15,b-8]],.28);ln([[c,993],[c,1004]],.28);ln([[c-41,1004],[c+41,1004]],.28);for(const s of [-23,23])ln([[c+s,1004],[c+s,1016]],.28)}
{const g=rj(18.3,15);R(g,944,876);k.part('rs422',g,{zoom:7});L('RS-422',943,772)}
/* DC IN: round coaxial jack in a rectangular housing */
{const g=new T.Group;g.add(frame(10.9,13.3,.5,.8,1,nik));g.add(rb(9.4,11.8,1.5,.5,k.mat('#0c0d0e',{roughness:.5}),.2));put(g,ring(3.5,3.2,.15,k.mat('#3a3e40')),0,0,1.5);put(g,cyl(3.2,.12,'#000000'),0,0,1.5);put(g,cyl(.95,1,met),0,0,1.55);R(g,570,889);k.part('dcin',g,{zoom:7});L('DC IN 12V',570,791,2.3);
 for(const x of [523,616]){R(ring(1.15,.92,.05,k.mat(ink)),x,988,.08);ln([[x-7,988],[x+7,988]],.22)}ln([[616,981],[616,995]],.22);ln([[537,988],[554,988]],.22);ln([[572,988],[602,988]],.22);R(cyl(.45,.06,k.mat(ink)),570,988,.08);line(rf,[...Array(9)].map((_,i)=>{const a=PI*.25+PI*1.5*i/8;return [X(570)+1.3*Math.cos(a),Y(988)+1.3*Math.sin(a)]}),.22,.1)}
/* USB-C */
{const g=new T.Group;g.add(rb(12.4,5.3,.35,2.6,nik,0));put(g,rb(9.6,3.8,.9,1.85,met,.1),0,0,.2);put(g,rb(8.6,2.8,.1,1.4,'#050505',0),0,0,1.1);put(g,rb(6.6,.75,.5,.3,k.mat('#26282a'),0),0,0,1.1);R(g,724,935);k.part('usb',g,{zoom:6});L('USB',724,880)}
/* HDMI */
{const hd=(w,h,e)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2+e],[w/2-e*.7,-h/2+e*.75],[w/2-e*1.3,-h/2],[-w/2+e*1.3,-h/2],[-w/2+e*.7,-h/2+e*.75],[-w/2,-h/2+e]],g=new T.Group;g.add(plate(hd(16.4,6.9,2.2),1,met));put(g,plate(hd(14.4,4.8,1.7),.1,'#000000',0),0,0,1);put(g,box(10.4,1,.6,k.mat('#2b2d2f')),0,.1,1);for(let i=0;i<10;i++)put(g,box(.5,.2,.1,gold),-4.5+i,-.45,1.55);R(g,905,216);k.part('hdmi',g,{zoom:7});
 R(cyl(4,.3,met),906,118,.02);R(box(5,4,.3,met),906,160,.02);scr(906,118,2.3);if(N4){L('HDMI',753,119,3);L('HDMI\nOUT',1003,130,2.5)}else{L('HDMI',683,217,3);L('HDMI\nOUT',1080,216,2.5)}}
/* receiver window, service switches, reset */
{const w=rb(10.3,13.2,.4,.9,gls,.05);R(w,1265,176,.02);k.part('irrear',w,{zoom:7})}
{const g=new T.Group;g.add(rb(16.2,6.8,.4,1.1,nik,0));put(g,rb(15,5.4,.1,.6,'#060606',0),0,0,.4);for(let i=0;i<6;i++){put(g,box(1.05,2.3,.2,k.mat('#33373a')),-6.35+i*2.54,.6,.45);put(g,box(.95,1.1,.5,k.mat('#eceeed')),-6.35+i*2.54,1.15,.5)}R(g,1482,216);k.part('service',g,{zoom:6});L('SERVICE',N4?1425:1428,155)}
{const g=new T.Group;g.add(ring(2,1.45,.4,nik));g.add(cyl(1.5,.12,'#000000'));R(g,1625,210,.05);k.part('reset',g,{zoom:6});N4?L('RE-\nSET',1682,208,2.3):L('RESET',1643,262,2.2)}
/* BNC sockets: about 14 mm out of the panel, as in the side drawing */
for(const [id,x,n] of N4?[['sdi12',973,'12G-SDI OUT'],['timecode',1187,'TIME CODE'],['sdi',1399,'3G-SDI OUT'],['genlock',1612,'GEN-LOCK/SYNC']]:[['sdi',1399,'3G-SDI OUT']]){const g=new T.Group;g.add(cyl(6.2,1.2,met));for(const s of [-1,1])put(g,cyl(2.6,1,met),s*6.3,4.5);
 g.add(k.tube(4.9*S,4.9*S,3.7*S,14*S,met));put(g,cyl(3.7,.2,'#0a0a0a'),0,0,1);put(g,k.tube(2*S,2*S,1*S,10.5*S,k.mat('#f0f1ef')),0,0,1);put(g,cyl(.7,11,gold),0,0,1);for(const s of [-1,1]){const p=cyl(1.05,1.4,met);p.rotation.x=-s*PI/2;put(g,p,0,s*4.7,10.5)}
 R(g,x,380);k.part(id,g,{zoom:7});for(const s of [-71,71])scr(x+s,330,1.45);N4?L(n,id=='genlock'?1646:x,280,2.3):L(n,1597,381,2.5)}
/* SD card: slot behind a cover, access lamp */
if(N4){{const g=new T.Group;g.add(rb(30.3,28.3,1.2,3.4,k.mat('#0d0e0f',{roughness:.6}),.3));put(g,rb(28.6,26.6,1.3,3,k.mat('#17181a',{roughness:.7}),.5),0,0,1);put(g,rb(9,1.1,.25,.5,'#070808',0),0,10.6,2.3);R(g,535,424);k.part('sd',g,{zoom:7})}
 {const g=new T.Group;g.add(ring(1.75,1.35,.3,nik));const m=new T.MeshBasicMaterial({color:'#5c4244',toneMapped:false}),c=cyl(1.35,.35,dk);c.material=m;c.userData.ink=1;g.add(c);k.screens.push(s=>m.color.set(s.card?'#ff2d2d':'#5c4244'));R(g,290,486,.05);k.part('sdled',g,{zoom:6});L('SD\nCARD',290,424,2.2);ln([[267,530],[297,530],[307,541],[307,582],[267,582],[267,530]]);ln([[318,582],[318,532],[329,557],[318,557]],.35)}}
/* ground */
{const tab=pl([[95,1062],[122,830],[208,833],[222,850],[222,1062]],.15,nik,0,0);const g=new T.Group;g.add(cyl(3.1,.5,met));put(g,cyl(2.9,1.6,k.mat('#d8dcdc',{metalness:.7,roughness:.35}),{top:2.4}),0,0,.4);for(const a of [0,PI/2]){const c=box(2.6,.6,.3,'#33383a');c.rotation.z=a+.2;put(g,c,0,0,1.9)}R(g,168,888,.15);k.part('gnd',g,{zoom:7});L('GND',168,806,2.2);scr(148,1002,1.8);
 ln([[168,724],[168,757]],.3);ln([[141,757],[195,757]],.3);ln([[151,766],[185,766]],.3);ln([[160,775],[176,775]],.3);const p=[];for(let i=0;i<=14;i++){const a=PI*i/14;p.push([168+36*Math.cos(a),774-36*Math.sin(a)])}ln(p,.3)}
/* exhaust: strip with ten slots */
{const g=new T.Group;g.add(rb(57.1,8.2,.5,1,nik,.1));for(let i=0;i<10;i++)put(g,rb(3.1,7.2,.3,.8,'#000000',0),-26.7+i*5.92,0,.45);R(g,860,706,.05);k.part('exhaust',g,{zoom:8});L('EXHAUST VENT',858,636)}
/* sticker: no network cable with power in RS-422. The arrow points at that socket */
{const g=new T.Group,wh=k.mat('#d9dcdb',{roughness:.7}),bk='#151719',W=N4?36:32.6;g.add(rb(W,7.4,.12,1,wh,0));const b=(w,h,x,y,r=0)=>{const o=box(w,h,.05,bk);o.rotation.z=r;put(g,o,x,y,.13)},plug=(x,s)=>{b(5,2.6,x,-.2,s*.2);b(5,.6,x+s*4.6,-.5,-s*.2);b(4,.5,x+s*3.8,1.2,s*.35)};
 if(N4){put(g,txt('PoE',2.4,{color:bk}),-14.6,1.6,.16);plug(-7,-1);b(3,.5,-2.4,0);put(g,ring(3,2.5,.05,bk),2.3,0,.13);b(5.4,.5,2.3,0,-PI/4);b(3,.5,7,0);b(.5,1.6,8.6,.6);put(g,plate([[6.9,1.3],[10.3,1.3],[8.6,3]],.05,k.mat(bk),0),0,0,.13);R(g,845,1012,.03)}
 else{put(g,plate([[-14.8,0],[-12.2,1.7],[-12.2,-1.7]],.05,k.mat(bk),0),0,0,.13);b(3.2,.5,-10.8,0);put(g,ring(3,2.5,.05,bk),-6.3,0,.13);b(5.4,.5,-6.3,0,-PI/4);b(2.4,.5,-1.9,0);plug(2.6,1);put(g,txt('PoE',2.4,{color:bk}),13.4,1.5,.16);R(g,1240,836,.03)}k.part('nopoe',g,{zoom:7})}
{const g=new T.Group;g.add(ring(3.1,2.15,1.6,k.mat('#0e0f10',{roughness:.45})));g.add(cyl(2.15,.2,'#000000'));g.add(ring(2.15,1.75,.8,k.mat('#3a3e40',{metalness:.5})));R(g,1145,930);k.part('mic',g,{zoom:6});N4?L('MIC',1145,869):L('MIC',1221,932)}
/* phantom power lamps with the printed lines to the inputs */
if(N4){const ph=new T.MeshBasicMaterial({color:'#4b555c',toneMapped:false});k.screens.push(s=>ph.color.set(s.phantom?'#3f8cff':'#4b555c'));
 for(const x of [1286,1555]){const g=new T.Group;g.add(ring(2.6,2,.3,k.mat('#dfe3e2')));g.add(cyl(2,.3,dk));const q=cyl(1.35,.6,dk);q.material=ph;q.userData.ink=1;g.add(q);R(g,x,966);k.part('phled',g,{zoom:7})}
 ln([[1256,966],[1218,966],[1205,952],[1205,608],[1218,595],[1306,595]],.55);ln([[1585,970],[1792,970],[1805,957],[1805,608],[1792,595],[1708,595]],.55);
 [1371,1642].forEach((x,n)=>{const g=new T.Group;g.add(ring(11.1,9.6,1.6,k.mat('#101112',{roughness:.45})));g.add(cyl(9.7,.4,'#050505'));g.add(cyl(8.2,1.3,k.mat('#17181a')));for(const [a,b] of [[-4,.2],[4,.2],[0,-3.8]])put(g,cyl(1.3,.15,'#000000'),a,b,1.3),put(g,ring(1.25,.9,.2,gold),a,b,1.25);
  for(const [a,b] of [[-10,10],[9.8,-9.7]])put(g,cyl(3.2,.9,k.mat('#141517')),a,b);put(g,rb(3,3.4,.6,.5,nik),0,8.4,1.5);put(g,rb(10.3,5.6,1.6,2.4,nik,.4),0,14.1,.2);put(g,txt('PUSH',1.9,{color:'#17181a'}),0,14.1,1.85);['2','1','3'].forEach((t,i)=>put(g,txt(t,1.1,{color:'#9aa0a2'}),[-3.4,4,.1][i],[-2.8,-2.8,-.7][i],1.42));
  R(g,x,815);k.part('input',g,{zoom:8});L('INPUT '+(n+1),x+2,596,2.4);scr(x-112,702,1.8);scr(x+110,925,1.8)})}
/* lug for the ceiling plate screw, on the bottom plate */
{const B=(x,y)=>[(x-697)/2.523,(770-y)/2.523],q=[[522,1012],[530,1048],[545,1065],[590,1067],[606,1052],[632,1018]].map(q=>B(...q)),sh=k.shape(q.map(p=>[p[0]*S,p[1]*S]));{const h=new T.Path,[cx,cz]=B(583,1046),a=22.7*PI/180,u=[Math.cos(a),-Math.sin(a)],n=[-u[1],u[0]];for(let i=0;i<=20;i++){const t=i/20*2*PI,c=Math.cos(t)*1.75+Math.sign(Math.round(Math.cos(t)*1e6))*1.75,s=Math.sin(t)*1.75,x=(cx+u[0]*c+n[0]*s)*S,y=(cz+u[1]*c+n[1]*s)*S;i?h.lineTo(x,y):h.moveTo(x,y)}h.closePath();sh.holes.push(h)}
 const g=G(base),f=G(g);f.rotation.x=PI/2;const p=k.ext(sh,1*S,nik,.05*S);p.position.z=-1.4*S;f.add(p);k.part('lug',g,{n:[0,.5,-1],zoom:8,at:[-52*S,1*S,-112*S]})}

/* ================= underside, positions from the dimension drawing (manual page 23) ================= */
const bf=k.face(base,'bottom',0,0,0);
{const mU=k.mat('#232527',{roughness:.7}),p=k.ext(k.shape(sec(0,1.4).map(q=>[q[0]*S,q[2]*S])),.5*S,mU,0),sunk=k.mat('#111213',{roughness:.8}),D=PI/180,B=(x,y)=>[(x-697)/2.523,(770-y)/2.523],hole=(x,y,r=1.5)=>{const [a,b]=B(x,y);put(bf,ring(r,r*.55,.2,nik),a,b,.45);put(bf,cyl(r*.55,.1,dk),a,b,.5)},pad=(x,y,w,h,r,a=0,m=sunk)=>{const [i,j]=B(x,y),o=rb(w,h,.2,r,m,0);o.rotation.z=a;put(bf,o,i,j,.45)};bf.add(p);
 const band=(r0,r1,a,b,cx=0,cz=0)=>{const q=new T.Shape;q.absarc(0,0,r1*S,a*D,b*D,false);q.absarc(0,0,r0*S,b*D,a*D,true);q.closePath();put(bf,k.ext(q,.2*S,sunk,0),cx,cz,.45)};
 band(20,40,50,142);                                               /* large curved recess */
 band(34,46,34,58,-10,-2);band(34,42,166,196);                       /* the two slots for the hooks of the ceiling plate */
 pad(826,641,11,13,4,.5);pad(826,899,11,13,4,.4);pad(514,770,9.5,12.6,4);pad(805,775,21,3.2,1);pad(805,796,21,4,1);pad(805,764,10,6,3);
 for(const [x,y,w,h,a,b,c,d] of [[552,664,13.5,7,544,664,560,664],[504,722,7,13.500,504,715,504,729],[890,722,7,13.5,890,715,890,729],[890,813,7,13.5,890,805,890,821]]){pad(x,y,w,h,2,0,k.mat('#34373a',{roughness:.6}));hole(a,b,1.2);hole(c,d,1.2)}
 for(const q of [[627,619,1.7],[768,619,1.7],[572,642],[768,656],[788,687],[594,706],[806,704,1.7],[806,733],[576,748,1.2],[576,768,1.6],[626,573,1.2],[768,573,1.2],[796,748,.9],[814,748,.9]])hole(...q);
 const g=G(bf);for(const y of [624,770]){const [a,b]=B(697,y);put(g,cyl(10.6,.5,nik),a,b,.4);put(g,cyl(3.18,.2,'#000000'),a,b,.85);put(g,ring(4.4,3.2,.3,met),a,b,.85);for(const t of [90,210,330])put(g,cyl(1.3,.25,dk),a+7*Math.cos(t*D),b+7*Math.sin(t*D),.85)}k.part('tripod',g,{zoom:10,el:-.15,at:[0,29*S,S]});
 const lm=k.mat('#c9cccb'),lq=[[525,864],[804,864],[804,1000],[561,1000],[561,938],[525,938]].map(q=>B(...q)).reverse();const lb=plate(lq,.2,k.mat('#3a3d40',{roughness:.6}),0);put(bf,lb,0,0,.45);for(const q of [[573,877],[599,877,1],[755,877],[781,877],[793,952],[584,978]]){hole(...q)}k.part('rating',lb,{zoom:9,el:-.15});
 const mk=(a)=>line(bf,a.map(q=>B(...q)),.25,.7);mk([[652,858],[652,840]]);mk([[652,826],[652,816],[664,804],[676,804]]);mk([[743,858],[743,840]]);mk([[743,826],[743,816],[731,804],[719,804]])}
const feet=G(base);for(const [x,y] of [[541,698],[855,698],[533,975],[862,975]]){const g=G(feet,(x-697)/2.523,0,(770-y)/2.523);g.rotation.x=PI/2;g.add(cyl(5,2,k.mat('#0b0c0d',{roughness:.95}),{top:4.7}));put(g,ring(3.9,3.5,.1,'#000000'),0,0,1.95);k.part('feet',g,{zoom:9,el:.1})}
k.extra('plate',feet,true);
/* ceiling plate (supplied), from the dimension drawing on manual page 23 */
{const pg=G(base),A=p=>(p-665)/6.885,Bz=p=>(663-p)/6.885,q=[],mt=k.mat('#7f8587',{metalness:.7,roughness:.45});for(let i=0;i<=70;i++){const a=(-18+216*i/70)*PI/180;q.push([88*Math.cos(a),88*Math.sin(a)])}
 q.push(...[[88,850],[66,892],[92,1350],[105,1372],[125,1380],[165,1380],[182,1370],[188,1345],[197,1352],[205,1410],[222,1450],[250,1473],[440,1473],[475,1452],[492,1415],[494,1352],[506,1350],[512,1372],[530,1379],[1205,1379],[1228,1365],[1238,1340],[1263,892],[1243,850]].map(([x,y])=>[A(x),Bz(y)]));
 const sh=k.shape(q.map(p=>[p[0]*S,p[1]*S])),hole=r=>{const h=new T.Path;r.forEach((p,i)=>i?h.lineTo(p[0]*S,p[1]*S):h.moveTo(p[0]*S,p[1]*S));h.closePath();sh.holes.push(h)},oval=(x,y,w,h)=>{const r=Math.min(w,h)/2,dx=w/2-r,dy=h/2-r,p=[];for(let i=0;i<24;i++){const a=i/24*2*PI;p.push([x+Math.sign(Math.round(Math.cos(a)*1e6))*dx+r*Math.cos(a),y+Math.sign(Math.round(Math.sin(a)*1e6))*dy+r*Math.sin(a)])}hole(p)};
 for(const [x,y] of [[-23,41.75],[23,41.75],[-23,-41.75]])oval(x,y,4.5,8.5);oval(23,-41.75,8.5,4.5);oval(-32.9,-110.4,5,5);oval(A(251),Bz(870),16.6,8.5);oval(A(1078),Bz(870),8.6,8.6);hole([[168,430],[212,425],[192,467]].map(([x,y])=>[A(x),Bz(y)]));
 hole([[566,418],[566,500],[585,528],[730,528],[749,505],[749,425]].map(([x,y])=>[A(x),Bz(y)]));hole([[353,530],[478,558],[472,588],[440,585],[428,640],[455,655],[332,630]].map(([x,y])=>[A(x),Bz(y)]));hole([[858,582],[982,548],[1004,645],[872,676],[875,648],[900,640],[888,588]].map(([x,y])=>[A(x),Bz(y)]));
 const f=G(pg,0,-1.4,0);f.rotation.x=PI/2;const p=k.ext(sh,1.4*S,k.mat('#8d9395',{metalness:.7,roughness:.45}),0);p.position.z=-1.4*S;f.add(p);
 /* cable tie loops, sprung tongue and raised window */
 for(const [x,y,a] of [[166,662,0],[1018,310,-PI/4],[1018,1017,PI/4]]){const g=G(f,A(x),Bz(y));g.rotation.z=a;put(g,rb(9.6,16.6,.8,1.6,mt,.1),0,0,0);put(g,rb(7.4,10,1.6,2,mt,.2),0,0,.4);for(let i=0;i<5;i++)put(g,box(7,.25,.05,dk),0,-3.4+i*1.7,2)}
 {const g=G(f);put(g,frame(34.5,26.500,1,3,1.4,mt),0,Bz(488));put(g,rb(17,8.4,.9,3,nik,.2),A(695),Bz(464),.6);put(g,cyl(1.8,1,nik),A(597),Bz(463),0)}put(f,cyl(2.6,.3,nik),0,0);put(f,cyl(1,.1,dk),0,0,.3);put(f,ring(2.1,1.2,.3,nik),A(351),Bz(1413));put(f,cyl(1.2,.1,dk),A(351),Bz(1413));
 k.part('ceil',pg,{n:[0,-1,0],zoom:15});k.extra('plate',pg)}

/* ================= rotating part (pan) ================= */
const turn=G(cam);
const Ro=[[78,84.2],[179,78.7],[186,77.4],[192,75.4],[197,72.6],[201,69.9],[206,66.2],[211,62.3],[215,58.8],[217.5,53],[219,45]],
 Zf=[[78,83.9],[83.4,83.5],[84.6,82.8],[111,61.4]],Zr=[[78,83.9],[99,83.3],[101,82],[125.4,62.5]];
const Af=[[84,46],[111,45.4],[120,43.7],[179,38],[205,35.4],[209,34.6],[213,32.4],[216.5,28.6],[218.3,24.5],[219,21.5]],Ar=[[84,50],[122,49],[127,48],[132,46.6],[179,39.7],[205,36.8],[209,35.8],[213,34],[216.5,31],[218.3,28],[219,25]];
/* section below the opening between the arms: round body, cut by the sloping collar and the flat faces of the arms, with rounded joins */
const smax=(a,b,q)=>Math.max(a,b)+Math.max(q-Math.abs(a-b),0)**2/(4*q),smin=(a,b,q)=>-smax(-a,-b,q);
const rad=(y,a)=>{const R=at(Ro,y),c=Math.cos(a),f=c>=0,Z=at(f?Zf:Zr,y),F=at(f?Af:Ar,y)/Math.max(.05,Math.abs(c));return y<83?Math.min(R,Z):smin(R,smax(Math.min(Z,R),Math.min(F,R+20),14),5)};
const disc=(y,o=0)=>{const p=[];for(let i=0;i<180;i++){const a=i/180*2*PI,r=rad(y,a)-o;p.push([r*Math.sin(a),y,r*Math.cos(a)])}return p};
{const l=loft([disc(77.2,3),disc(77.9,.5),...[78.6,83.4,84.6,90,96,99,101,105,111].map(y=>disc(y))],blk,{crease:27});turn.add(l);k.part('yoke',l,{zoom:14,at:[0,96*S,74*S]});
 /* the higher rear half, with a ramp up from the front floor */
 const rear=y=>{const zs=-8-(y-111)/14.4*16,a0=Math.asin(-zs/at(Ro,y)),p=[];for(let i=0;i<=130;i++){const a=PI/2+a0+(PI-2*a0)*i/130,r=rad(y,a);p.push([r*Math.sin(a),y,r*Math.cos(a)])}const w=p[0][0];for(let i=1;i<8;i++)p.push([-w+2*w*i/8,y,zs]);return p};
 const b=loft([110.8,113,115,117.5,120,122,123.5,125,125.4].map(rear),blk,{crease:27});turn.add(b);k.part('yoke',b,{zoom:14,n:[0,.4,-1],at:[0,112*S,-74*S]})}
/* two arms: the outside follows the round body, front and rear follow the side profile */
for(const s of [1,-1]){const sect=y=>{const low=y<125.4,F=at(Af,y),B=at(Ar,y)-(low?9:0),R0=84.2-.0545*(y-78),d=R0-at(Ro,y),xi=y<120?35.5+(120-y)*.08:35.5+(y-120)/97*1.8+(y>215?(y-215)*1.1:0),c=1.8,p=[],N=110,
   a0=Math.atan((xi+c+d)/F),a1=PI-Math.atan((xi+1.4+d)/B);
  for(let i=N;i>=0;i--){const t=a0+(a1-a0)*i/N,k1=Math.cos(t),r=smin(R0,Math.min((k1>0?F:B)/Math.max(.05,Math.abs(k1)),R0+20),5);p.push([Math.max(xi+c*.8,r*Math.sin(t)-d-(low&&k1<-.1?.5:0)),r*k1])}
  p.push([xi+.4,F-c],[xi,F-c-1.2],[xi,-B+2],[xi+.6,-B+.5]);return p.map(([x,z])=>[s*x,y,z])};
 const a=loft([110.98,114,117,120,123,125.3,125.45,127,132,140,150,160,170,179,183,186,189,192,194.5,197,199,201,203.5,206,208,210,212,214,215,216.5,217.5,218.3,219].map(sect),blk,{crease:38});turn.add(a);k.part('yoke',a,{zoom:14});
 const f=k.face(turn,s>0?'front':'rear',s*37.4*S,179*S,0);f.add(cyl(28,1.4,dk));f.position.x=s*37.6*S;
 {const g=G(turn,s*34.8,125.4,-45.6);g.rotation.x=-PI/2;g.add(ring(2.3,1.7,.3,blk));g.add(cyl(1.7,.4,nik));const c=box(1.8,.4,.1,'#17191a');put(g,c,0,0,.42);const d=box(.4,1.8,.1,'#17191a');put(g,d,0,0,.42)}}

/* ================= camera head (tilt) ================= */
const head=G(turn,0,179,0),rr=(w,h,r,z,n=8,yc=0)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),yc+b*(h-r)+r*Math.sin(t),0])}});return p.map(q=>[q[0],q[1],typeof z=='function'?z(q[0],q[1]):z])};
{const bd=loft([rr(26,29.5,8,-48.3),rr(28,31.5,9,-47.6),rr(30,33.4,10,-46),rr(35.6,38.6,13,-39.5),rr(36.6,39.7,13.5,-37),rr(36.8,39.9,13.5,-34),rr(36.8,39.9,13.5,20),rr(35.7,39.9,13.5,49.6)],blk,{crease:18});head.add(bd);k.part('head',bd,{zoom:12,at:[0,40*S,0]});
 for(const s of [1,-1]){put(head,box(.2,.5,84,dk),s*36.8,0,5);const f=k.face(head,s>0?'rear':'front',s*36.5*S,0,0);f.add(rb(54,54,1.1,12,dk,.4))}put(head,box(52,.45,.2,dk),0,0,-48.3);
 const bl=loft([rr(23.7,3.4,3,-30,6,-42.2),rr(23.7,3.4,3,30,6,-42.2)],blk,{crease:30});head.add(bl);k.part('head',bl,{zoom:12});
 put(head,rb(72.4,80.4,1.1,13.5,dk,0),0,0,49)}
/* front frame with raised lips at top and bottom */
{const zf=(x,y)=>{const u=Math.max(0,Math.min(1,(Math.abs(y)-24)/11)),m=u*u*(3-2*u);return 66+4.2*m-5.4*(x/35.6)**2},side=(z,w0=34.6)=>{const p=rr(w0,39.9,13,z);return p.map(([x,y,q])=>[x*(1+.029*(1-(y/40)**2)),y,q])};
 const hm=k.mat('#1a1b1d',{roughness:.5}),out=loft([side(50),side(55),side((x,y)=>zf(x,y)-1.2),rr(33.6,38.6,12,zf),rr(30.4,31.4,7.4,(x,y)=>zf(x,y)-1.4),rr(29.2,30,6.2,(x,y)=>zf(x,y)-3),rr(28.8,29.6,6,55)],hm,{c0:0,c1:0,crease:30});head.add(out);k.part('hood',out,{zoom:8});
 put(head,rb(59,61,1,7,dk,0),0,0,54);for(let r=29.4;r<39.5;r+=1.2)for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const a=Math.acos(Math.min(1,28.5/r)),b=Math.asin(Math.min(1,29.2/r));if(b-a<.04)continue;const pts=[...Array(9)].map((_,i)=>{const t=a+(b-a)*i/8;return new T.Vector3(sx*r*Math.cos(t)*S,sy*r*Math.sin(t)*S,0)});put(head,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),10,.4*S,5),k.mat('#25272a',{roughness:.55})),0,0,55.1)}}
/* lens */
{const g=G(head,0,0,55.5);g.add(ring(28.6,24.6,3.6,k.mat('#141517',{roughness:.45})));put(g,k.tube(24.6*S,24.6*S,19.8*S,2.5*S,k.mat('#0f1011',{roughness:.4})));put(g,k.tube(20.2*S,20.2*S,18.9*S,4*S,k.mat('#1b1d1f',{roughness:.35})));
 for(const [r,z] of [[18.9,-1],[15.7,-4.5],[12,-8]])put(g,k.tube(r*S,r*S,(r-3.4)*S,2.6*S,k.mat('#0a0b0c',{roughness:.3})),0,0,z);put(g,cyl(19,.3,'#020304'),0,0,-10);
 const cap=(r,c,h,o)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,...o}));m.castShadow=false;return m};
 put(g,cap(9,'#7a4a86',2.4,{opacity:.55}),0,0,-5);put(g,cap(13.2,'#2a6b77',3.2,{opacity:.45}),0,0,-2.6);put(g,cap(18.8,'#1a5560',5,{opacity:.42}),0,0,-1.2);
 const pt=plate([[-5.3,-3.2],[5.3,-3.2],[5.3,2.2],[4.2,3.3],[-4.2,3.3],[-5.3,2.2]],.3,k.mat('#101112',{roughness:.5}),0);put(g,pt,0,-24,2.5);
 const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#c9cecd';x.font='600 42px "Barlow Semi Condensed",Barlow,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';const arc=(s,mid,rad,dir)=>{const ws=[...s].map(q=>x.measureText(q).width+6),tot=ws.reduce((a,b)=>a+b)/rad;let a=mid-dir*tot/2;[...s].forEach((q,i)=>{a+=dir*ws[i]/2/rad;x.save();x.translate(512+Math.cos(a)*rad,512+Math.sin(a)*rad);x.rotate(a+(dir>0?PI/2:-PI/2));x.fillText(q,0,0);x.restore();a+=dir*ws[i]/2/rad})};
 arc('CANON 4K VIDEO LENS',-PI/2,462,1);arc('20x OPTICAL ZOOM',PI*.8,462,-1);arc('3.67-73.4mm 1:1.8-2.8',PI*.2,462,-1);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(49.5*S,49.5*S),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;put(g,m,0,0,2.65);k.part('lens',g,{zoom:7,el:.05,az:-.1})}
/* tally lamps: the front one wraps over the top edge of the head, the rear one sits on the slope of the rotating part */
const tls=[],tal=new T.MeshStandardMaterial({side:T.DoubleSide,color:'#e8ebea',roughness:.35});k.screens.push(s=>{const c=s.tally=='live'?'#ff1f1f':s.tally=='ready'?'#22d04a':null;for(const m of tls){m.material.color.set(c||'#e8ebea');m.material.toneMapped=!c}});
{const g=G(head);const bk=loft([[-1,50],[0,71]].map(([,z])=>[[8.2,40.5,z],[-8.2,40.5,z],[-8,35.6,z],[-5.4,33.1,z],[5.4,33.1,z],[8,35.6,z]]),gls,{crease:15});g.add(bk);
 const f=loft([[7.2,50.2],[7.4,71.8]].map(([w,z])=>[[w,40.9,z],[-w,40.9,z],[-w,36.2,z],[-w+1.7,34.2,z],[w-1.7,34.2,z],[w,36.2,z]]),tal,{crease:15});f.material=tal.clone();g.add(f);tls.push(f);k.part('tally',g,{zoom:8,el:.45,az:-.4,at:[0,39*S,70*S]});
 const r=G(turn),q=(z)=>at([[62.5,125.4],[82,101]],z),t=loft([0,.8].map(h=>[[3,63.6],[-3,63.6],[-3.9,72.4],[3.9,72.4]].map(([x,z])=>[x,q(z)+h*.62,-z-h*.78])),tal,{crease:15});t.material=tal.clone();r.add(t);tls.push(t);const e=loft([0,.45].map(h=>[[3.7,62.9],[-3.7,62.9],[-4.7,73.1],[4.7,73.1]].map(([x,z])=>[x,q(z)+h*.62,-z-h*.78])),dk,{crease:15});r.add(e);k.part('tally',r,{zoom:8,n:[0,.6,-1],at:[0,118*S,-69*S]})}
for(const m of tls)m.userData.lampOnly=1;
/* the practice page moves the head */
k.screens.push(s=>{turn.rotation.y=(s.pan||0)*PI/180;head.rotation.x=-(s.tilt||0)*PI/180});

/* ================= infrared remote, 46.5 x 25 x 159 mm, the same remote as in the CR-N700 guide; button places compared with manual page 139 ================= */
{const root=G(sc,185,-H0-2+84,30);root.rotation.set(1.3,0,0);const f=k.face(root,'top',0,0,0),U=p=>(p-333)/12.2,V=p=>(990-p)/12.2;
 const q=[[110,72],[210,42],[333,30],[456,42],[556,72],[566,95],[597,300],[614,480],[617,600],[610,800],[590,1200],[566,1600],[549,1855],[535,1880],[470,1925],[400,1946],[333,1952],[266,1946],[196,1925],[131,1880],[117,1855],[100,1600],[76,1200],[56,800],[49,600],[52,480],[69,300],[100,95]].reverse().map(([x,y])=>[U(x),V(y)]);
 const bdy=k.ext((()=>{const s=new T.Shape,c=new T.CatmullRomCurve3(q.map(p=>new T.Vector3(p[0]*S,p[1]*S,0)),true,'catmullrom',.25).getPoints(110);c.forEach((p,i)=>i?s.lineTo(p.x,p.y):s.moveTo(p.x,p.y));return s})(),22*S,k.mat('#26282b',{roughness:.6}),3*S);f.add(bdy);k.part('remote',bdy,{zoom:11});
 const p=G(f,0,0,22),I='#e9eceb',bm=k.mat('#3a3e42',{roughness:.5}),wm=k.mat('#d6d9d8',{roughness:.5});
 const t=(s,x,y,h=1.9,o)=>put(p,txt(s,h,o),U(x),V(y),.3),ell=(rx,ry,d,m)=>{const s=new T.Shape;s.absellipse(0,0,rx*S,ry*S,0,2*PI);return k.ext(s,d*S,m,.3*S)};
 const B=(id,o,x,y,l,h=2.1,c=I,o2={})=>{const g=G(p,U(x),V(y),0);g.add(o);if(l)put(g,txt(l,h,{color:c}),0,0,(o2.d||1.6)+.05);k.part(id,g,{press:1,zoom:8,...o2});return g};
 /* power, option */
 put(p,ring(5.3,4.9,.2,nik),U(198),V(158));put(p,rb(8,3.2,.2,1.6,nik,0),U(300),V(158));{const g=B('rpower',cyl(4,1.6,k.mat('#a01f24',{roughness:.5})),198,158);const r=new T.Mesh(new T.RingGeometry(1.5*S,1.9*S,32,1,PI/2+.5,2*PI-1),new T.MeshBasicMaterial({color:I,toneMapped:false}));r.userData.ink=1;put(g,r,0,0,1.66);const b=new T.Mesh(new T.PlaneGeometry(.45*S,2*S),r.material);b.userData.ink=1;put(g,b,0,1.5,1.67);for(const m of [r,b])m.userData.part='rpower'}
 t('ON/\nSTANDBY',306,104,1.6);t('OPTION',469,102,1.7);B('roption',cyl(3.4,1.6,bm),469,158);
 /* presets */
 const cx=[[190,276],[333,252],[476,276]],row=[0,103,203,304],lab=['1','2','3','4','5','6','7','8','9','','10','SET'];
 const side=s=>{const a=[[-4.4,-1.6],[-3.6,.9],[-1,2.4],[3,3],[4.4,2],[4.2,-1],[2.6,-2.7],[-2.6,-3]].map(([x,y])=>new T.Vector3(s*x*S,y*S,0)),c=new T.CatmullRomCurve3(s>0?a.reverse():a,true).getPoints(40),h=new T.Shape;c.forEach((q,i)=>i?h.lineTo(q.x,q.y):h.moveTo(q.x,q.y));return k.ext(h,1.6*S,bm,.3*S)},mid=()=>{const a=[[-4.6,2],[-2.4,2.9],[2.4,2.9],[4.6,2],[4,-.8],[1.9,-2.8],[-1.9,-2.8],[-4,-.8]].map(([x,y])=>new T.Vector3(x*S,y*S,0)).reverse(),c=new T.CatmullRomCurve3(a,true).getPoints(40),h=new T.Shape;c.forEach((q,i)=>i?h.lineTo(q.x,q.y):h.moveTo(q.x,q.y));return k.ext(h,1.6*S,bm,.3*S)};
 lab.forEach((l,i)=>{const r=i/3|0,c=i%3,dx=c==1?0:(c?1:-1)*r*7.3;B(i==9?'rinit':i==11?'rset':'rpreset',c==1?mid():side(c?-1:1),cx[c][0]+dx,cx[c][1]+row[r],l,l=='SET'?1.6:2.3)});
 t('P/T INIT.',157,640,1.8);t('PRESET',505,640,1.8);
 /* pan and tilt ring */
 for(const r of [16.8,16.1])put(p,ring(r,r-.18,.1,nik),0,V(831),.02);const seg=a=>{const s=new T.Shape,w=.62;s.absarc(0,0,13.6*S,a-w,a+w,false);s.absarc(0,0,9.3*S,a+w*.86,a-w*.86,true);s.closePath();return k.ext(s,1.6*S,bm,.3*S)};
 for(const [id,a,l] of [['rup',PI/2,'▲'],['rleft',PI,'◀'],['rdown',-PI/2,'▼'],['rright',0,'▶']]){const g=G(p,0,V(831),0);g.add(seg(a));put(g,txt(l,1.7),Math.cos(a)*11.4,Math.sin(a)*11.4,1.66);k.part(id,g,{press:1,zoom:8,at:[Math.cos(a)*11.4*S,Math.sin(a)*11.4*S,2*S]})}
 put(p,cyl(9,.8,k.mat('#2e3134')),0,V(831));B('rhome',cyl(5,1.8,wm),333,831,'HOME',1.9,'#17191b',{d:1.8});
 /* camera select */
 [[170,1056],[273,1104],[392,1104],[495,1056]].forEach(([x,y],i)=>B('rselect',cyl(3.2,1.6,wm),x,y,String(i+1),2.4,'#17191b'));t('CAMERA SELECT',333,1050,1.55);
 /* lower block */
 line(p,[[131,1600],[131,1200],[145,1184],[333,1166],[521,1184],[535,1200],[535,1600],[500,1640],[420,1680],[333,1694],[246,1680],[166,1640],[131,1600]].map(([a,b])=>[U(a),V(b)]),.2);
 for(const [y,h] of [[1291,192],[1498,192]])put(p,rb(9.8,h/12.2,.2,1,k.mat('#6a6f72'),0),0,V(y));for(const x of [202,464])line(p,[[U(x-60),V(1395)],[U(x+60),V(1395)]],.5);
 for(const [id,x,y,l] of [['rzoom',199,1240,'T'],['rzoom',199,1342,'W'],['rfocus',333,1240,'F'],['rfocus',333,1342,'N'],['rptspeed',466,1240,'FAST'],['rptspeed',466,1342,'SLOW'],['rzspeed',199,1445,'FAST'],['rzspeed',199,1547,'SLOW'],['rmfaf',333,1445,'MF'],['rmfaf',333,1547,'AF'],['rpandir',466,1445,'STD'],['rpandir',466,1547,'REV.']])B(id,ell(3.8,2.5,1.6,bm),x,y,l,l.length>2?1.6:2.2);
 for(const [s,x,y] of [['ZOOM',199,1291],['FOCUS',333,1291],['P/T SPEED',466,1291],['ZOOMSPEED',199,1496],['MF/AF',333,1496],['PAN DIRECT.',466,1496]])t(s,x,y,1.55,x==333?{color:'#17191b'}:{});
 k.extra('remote',root)}
};
