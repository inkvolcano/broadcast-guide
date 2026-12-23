/* Canon CR-N700: 3D model. All sizes below are in mm, measured from the dimension drawing in the installation guide (PDF page 4).
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). Origin: pan axis, 135 mm above the table surface of the base. Front is +z, rear is -z, up is +y. */
window.CRN700_BUILD=k=>{
const T=k.T,S=.04,PI=Math.PI,H0=135,sc=k.scene;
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
 /* sides face outwards, whatever way round the sections were listed */
 const mid=q=>[0,1,2].map(a=>q.reduce((t,p)=>t+p[a],0)/q.length),nrm=(a,b,c)=>[1,2,0].map((u,t)=>{const w=(t+2)%3;return (b[u]-a[u])*(c[w]-a[w])-(b[w]-a[w])*(c[u]-a[u])}),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 {const c=mid(rs.flat());let V=0;for(let i=0;i<v.length;i+=3)V+=dot(nrm(v[i],v[i+1],v[i+2]),v[i].map((q,t)=>q-c[t]));if(V<0)for(let i=0;i<v.length;i+=3)[v[i+1],v[i+2]]=[v[i+2],v[i+1]]}
 const cap=(q,o)=>{const d=[0,1,2].map(a=>Math.max(...q.map(p=>p[a]))-Math.min(...q.map(p=>p[a]))),k=d.indexOf(Math.min(...d)),ax=[0,1,2].filter(a=>a!=k),a=mid(q),b=mid(o),out=a.map((t,n)=>t-b[n]);for(const t of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]])),[])){const [e,f,g]=t.map(n=>q[n]);dot(nrm(e,f,g),out)>=0?tri(e,f,g):tri(e,g,f)}};
 if(c0)cap(rs[0],rs[1]);if(c1)cap(rs.at(-1),rs.at(-2));
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
/* profile lookup: list of [height, value] */
const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
const cone=y=>100.2+(93.4-100.2)*y/97.9;                    /* base radius at height y */
const cam=G(sc,0,-H0,0);

/* ================= base ================= */
const base=G(cam),rearZ=y=>107.5+(103.7-107.5)*y/97.9,wR=y=>{const w=cone(y);return y<85?w:w-13+Math.sqrt(Math.max(0,169-(y-85)**2))};
const sec=(y,o=0)=>{const R=cone(y)-o,a0=Math.asin(21/R),p=[];for(let i=0;i<=56;i++){const a=-a0+(PI+2*a0)*i/56;p.push([R*Math.cos(a),y,R*Math.sin(a)])}
 const w=wR(y)-o,z=rearZ(y)-2.2;p.push([-Math.min(w,cone(y)-o),y,-30],[-w,y,-60],[-w,y,-z+2],[-w+2,y,-z],[w-2,y,-z],[w,y,-z+2],[w,y,-60],[Math.min(w,cone(y)-o),y,-30]);return p};
const ys=[0,20,40,60,75,85,88,91,93.5,95.5,97,97.7];
const body=loft([...ys.map(y=>sec(y)),sec(97.9,.5)],blk,{crease:28});base.add(body);k.part('base',body,{zoom:12,at:[-88*S,40*S,40*S]});
base.add(loft([sec(97.7,8).map(p=>[p[0]*.985,97.8,Math.max(p[2],-80)]),sec(97.7,8).map(p=>[p[0]*.985,99.99,Math.max(p[2],-80)])].map(r=>r.map(p=>{const q=Math.hypot(p[0],p[2]),m=Math.min(1,88/q);return [p[0]*m,p[1],p[2]*m]})),dk));
{const g=G(base,0,97.92,0);g.rotation.x=-PI/2;g.add(ring(93.2,80,.5,k.mat('#060607',{roughness:1,metalness:0})))}
/* shell rim around the rear panel */
{const s=(t,b)=>{const p=[[-cone(0)+t,b],[-cone(85)+t,85]];for(let i=1;i<=8;i++){const a=PI-PI/2*i/8;p.push([-wR(85)+13+(13-t)*Math.cos(a),85+(12.9-t)*Math.sin(a)])}const q=p.map(([x,y])=>[-x,y]).reverse();return [...p,...q]};
 const o=s(0,0),i=s(2.4,-1),sh=k.shape(o.map(p=>[p[0]*S,p[1]*S])),h=new T.Path;i.forEach((p,n)=>n?h.lineTo(p[0]*S,Math.max(.002,p[1]*S)):h.moveTo(p[0]*S,.002));h.closePath();sh.holes.push(h);
 const f=k.face(base,'right',0,0,-rearZ(0)*S);f.rotation.set(0,PI,0);f.rotateX(-Math.atan2(3.8,97.9));const r=k.ext(sh,4.2*S,blk,.01);r.position.z=-3.4*S;f.add(r)}
/* curved parts on the front of the cone: hw(y) = half width at height y */
const patch=(y0,y1,hw,off,m,rows=6,cols=40)=>{const v=[],id=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const y=y0+(y1-y0)*j/rows,x=(i/cols*2-1)*hw(y),R=cone(y)+off;v.push(x*S,y*S,Math.sqrt(R*R-x*x)*S)}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+cols+1;id.push(a,a+1,b+1,a,b+1,b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();return k.mesh(g,m)};
const onCone=(x,y,off=.3)=>{const R=cone(y)+off,g=G(base,x,y,Math.sqrt(R*R-x*x));g.rotation.order='YXZ';g.rotation.y=Math.asin(x/R);g.rotation.x=-Math.atan2(6.8,97.9);return g};
{const hw=y=>y>84?52+(58.7-52)*(y-84)/13.9:52-(5.5-Math.sqrt(Math.max(0,30-(84-y)**2*.65)));base.add(patch(76.4,97.9,y=>hw(Math.max(77.2,y))+.7,.12,dk,14));
 const s=patch(77.2,97.8,hw,.35,gls,14);base.add(s);k.part('irfront',s,{zoom:9,el:.1,az:-.35});
 base.add(patch(15,77.2,()=>34.4,.14,dk));const lp=patch(15.7,76.5,()=>33.7,.55,k.mat('#1a1b1d',{roughness:.55}),8);base.add(lp);k.part('logo',lp,{zoom:9,el:.05});
 const g=onCone(0,25,.75);put(g,frame(17,9.5,.12,.55,2,nik),0,0,-.05);put(g,txt('4K',5.6),0,0,.12)}
/* POWER and STATUS lamps. They follow the practice settings page. */
const lampAt=(id,x,n,col)=>{const g=onCone(x,87,.4),m=new T.MeshBasicMaterial({color:'#303335',toneMapped:false}),a=G(g);a.add(rb(6.6,4,.25,2,dk,0));const q=rb(5.4,2.8,.4,1.4,dk,0);q.material=m;q.castShadow=false;a.add(q);q.userData.ink=1;k.part(id,a,{zoom:6,el:.05,az:-.15});put(g,txt(n,2.7),0,4.4,.15);k.screens.push(s=>m.color.set(col(s)))};
lampAt('power',-14,'POWER',s=>s.lamps===false?'#303335':s.on===false?'#ff8a1e':'#35d25a');lampAt('status',14,'STATUS',s=>s.on===false&&s.lamps!==false?'#ff8a1e':'#303335');
/* air intake on both sides */
for(const d of [1,-1]){const f=k.face(base,d>0?'rear':'front',d*(cone(50)+.1)*S,49.9*S,-55.3*S);f.rotation.order='ZYX';f.rotation.set(0,d*PI/2,d*Math.atan2(6.8,97.9));const g=G(f);g.add(rb(69.4,22.2,.35,3.6,dk,0));g.add(rb(67.6,20.4,1,3,blk,.3));put(g,rb(42.4,11.8,.5,1.8,dk,0),0,-.6,.75);for(let i=0;i<11;i++)put(g,box(1.7,10.4,.9,blk),-18.8+i*3.76,-.6,1.3);
 for(const y of [-3,3])put(g,box(40,.6,.6,blk),0,y-.6,1.1);for(const x of [-27,27]){put(g,cyl(2.9,.5,nik),x,-.6,.8);put(g,cyl(1.3,.2,dk,{seg:6}),x,-.6,1.25)}put(g,txt('AIR INTAKE',2.1),0,7.2,1.05);k.part('intake',g,{zoom:8})}
/* second receiver window on top of the base, behind the rotating part */
{const q=[[-72.7,-71.5],[-70.5,-71.8],[-46.8,-88.5],[-46.4,-90.4],[-55,-94.4],[-60,-94.2],[-72.5,-85.2]],r=plate(q.map(([x,z])=>[x,-z]),.7,gls,.1);r.rotation.x=-PI/2;put(base,r,0,97.75,0);k.part('irtop',r,{n:[0,0,1],zoom:9})}

/* ================= rear panel, positions measured from the terminal drawing (installation guide page 2) ================= */
const rf=k.face(base,'right',0,0,-rearZ(0)*S);rf.rotation.set(0,PI,0);rf.rotateX(-Math.atan2(3.8,97.9));
const X=p=>(p-962)/9.4,Y=p=>(1143-p)/9.4,R=(o,x,y,z=0)=>put(rf,o,X(x),Y(y),z),L=(s,x,y,h=2.7,o)=>{const t=txt(s,h,o);t.scale.x*=.78;return R(t,x,y,.12)},ln=(q,w=.35)=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),w,.1);
{const q=[[62,1113],[117,332],[127,324],[470,324],[484,314],[494,258],[506,252],[1424,252],[1436,260],[1445,312],[1457,324],[1798,324],[1812,334],[1868,1105],[1652,1105],[1636,1118],[1120,1118],[1084,1137],[815,1137],[757,1072],[612,1072],[552,1137],[185,1137],[150,1118]].map(([x,y])=>[X(x),Y(y)]);const p=plate(q,1.2,pan,.2);p.position.z=-1.2*S;rf.add(p);k.part('panel',p,{zoom:12})}
/* top shelves and the pressed metal at the bottom */
for(const x of [-66,66]){put(rf,rb(23,4.4,16,1,blk,.4),-x,90.6,-3);put(rf,box(13,1.6,.4,dk),-x,90.8,13)}
{const q=[[552,1137],[612,1072],[757,1072],[815,1137]].map(([x,y])=>[X(x),Y(y)]),m=plate(q,.6,met,.1);m.position.z=-2.6*S;rf.add(m);put(rf,box(152,1,2,nik),0,.6,-2)}
const scr=(x,y,r=2.2,tab)=>{const g=G(rf,X(x),Y(y),.05);if(tab)g.add(rb(r*3.1,r*3.1,.25,1.2,nik,0));g.add(ring(r*1.25,r,.5,nik));g.add(cyl(r,.8,k.mat('#2a2c2e',{metalness:.6,roughness:.4})));for(const a of [0,PI/2]){const c=box(r*1.05,r*.28,.1,'#000000');c.rotation.z=a+.3;put(g,c,0,0,.82)}};
for(const q of [[154,382],[1773,382],[113,984],[1815,984],[964,1066],[851,297]])scr(...q,2.3,1);
for(const x of [137,1792]){R(cyl(1.6,.2,dk),x,684,.02);R(ring(1.7,1.1,.3,blk),x,684,.05)}
/* network sockets, tab side up as in the drawing */
const rj=(w,h,leds)=>{const g=new T.Group;g.add(frame(w,h,1.4,1.5,.8,met));g.add(put(g,box(w-3,h-3,.2,'#050505'),0,0,.15));const q=[[-6,-4.6],[6,-4.6],[6,1.4],[3.2,1.4],[3.2,3.4],[1.9,3.4],[1.9,4.9],[-1.9,4.9],[-1.9,3.4],[-3.2,3.4],[-3.2,1.4],[-6,1.4]];const f=k.shape([[-w/2+1.4,-h/2+1.4],[w/2-1.4,-h/2+1.4],[w/2-1.4,h/2-1.4],[-w/2+1.4,h/2-1.4]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.3);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);if(leds)for(const s of [-1,1])put(g,box(2.6,1.5,.3,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.4,h/2-2.7,1);return g};
{const g=rj(18.7,15.2,1);R(g,353,505);k.part('lan',g,{});L('LAN',353,409);const c=353,y=618;for(const [a,b] of [[c,600],[c-19,636],[c+19,636]])ln([[a-12,b-8],[a+12,b-8],[a+12,b+8],[a-12,b+8],[a-12,b-8]],.3);ln([[c,608],[c,y]]);ln([[c-34,y],[c+34,y]]);for(const s of [-19,19])ln([[c+s,y],[c+s,628]])}
{const g=rj(18.1,15.1);R(g,740,930);k.part('rs422',g,{});L('RS-422',740,1030)}
/* SD card: slot behind a cover, access lamp */
{const g=new T.Group,q=[[-15.2,-10.4],[-13.4,-13.1],[-10.8,-14.1],[10.8,-14.1],[13.4,-13.1],[15.2,-10.4],[15.2,11],[12.6,14.1],[-12.6,14.1],[-15.2,11]];g.add(plate(q,1.1,k.mat('#0d0e0f',{roughness:.6}),.3));put(g,plate(q.map(([x,y])=>[x*.965,y*.965]),.7,blk,.25),0,0,1);put(g,rb(8.1,1,.25,.5,'#070808',0),0,-11.2,1.7);R(g,727,546);k.part('sd',g,{zoom:7})}
{const g=new T.Group;g.add(ring(1.75,1.4,.3,nik));const m=new T.MeshBasicMaterial({color:'#5c4244',toneMapped:false}),c=cyl(1.4,.35,dk);c.material=m;c.userData.ink=1;g.add(c);k.screens.push(s=>m.color.set(s.card?'#ff2d2d':'#5c4244'));R(g,522,598,.05);k.part('sdled',g,{zoom:6});L('SD\nCARD',522,549,2.5);ln([[502,638],[530,638],[539,648],[539,682],[502,682],[502,638]]);ln([[548,684],[548,636],[556,660],[548,660]],.4)}
/* HDMI */
{const hd=(w,h,e)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2+e],[w/2-e*.7,-h/2+e*.75],[w/2-e*1.3,-h/2],[-w/2+e*1.3,-h/2],[-w/2+e*.7,-h/2+e*.75],[-w/2,-h/2+e]],g=new T.Group;g.add(plate(hd(16.4,6.9,2.2),1,met));put(g,plate(hd(14.4,4.8,1.7),.1,'#000000',0),0,0,1);put(g,box(10.4,1,.6,k.mat('#2b2d2f')),0,.1,1);for(let i=0;i<10;i++)put(g,box(.5,.2,.1,gold),-4.5+i,-.45,1.55);R(g,523,962);k.part('hdmi',g,{});L('HDMI OUT',523,818);R(cyl(4.1,.3,met),522,877,.02);R(box(5.4,6,.3,met),522,908,.02);scr(522,877,2.6)}
/* reset, receiver window, service switches, small card slot */
{const g=new T.Group;g.add(ring(2,1.45,.4,nik));g.add(cyl(1.5,.12,'#000000'));R(g,749,335,.05);k.part('reset',g,{});L('RESET',748,291)}
{const w=rb(11.5,14.4,.3,1.2,gls,.05);R(w,1002,322,.02);k.part('irrear',w,{})}
{const g=new T.Group;g.add(rb(11.6,6.4,.4,1.4,nik,0));put(g,rb(10.4,5.2,.1,1,'#060606',0),0,0,.4);for(let i=0;i<4;i++){put(g,box(1.1,2.5,.2,k.mat('#33373a')),-3.75+i*2.5,.2,.45);put(g,box(1,1.2,.5,k.mat('#eceeed')),-3.75+i*2.5,.8,.5)}R(g,1175,341);k.part('service',g,{zoom:6});L('SERVICE',1175,291)}
{const g=new T.Group;g.add(rb(13.6,3.2,.3,1,nik,0));put(g,rb(12.4,1.9,.12,.6,'#000000',0),0,0,.3);R(g,1411,387,.05);k.part('msd',g,{});L('MICRO SD',1411,351);ln([[1292,298],[1326,298],[1326,316],[1335,325],[1335,360],[1292,360],[1292,298]],.45);R(txt('▲',1.9),1310,317,.12)}
/* BNC sockets: they stand about 12 mm out of the panel, as in the side drawing */
for(const [id,x,n,big] of [['sdi12',1096,'12G-SDI OUT'],['timecode',1275,'TIME CODE'],['sdi',1453,'3G-SDI OUT',1],['genlock',1632,'GEN-LOCK/\nSYNC']]){const g=new T.Group;if(big){g.add(cyl(7.3,.5,met));put(g,cyl(6.1,1.4,k.mat('#d9dddd',{metalness:.7,roughness:.35}),{seg:6}),0,0,.4)}else{g.add(cyl(6.1,1.2,met));for(const s of [-1,1])put(g,cyl(2.6,1,met),s*6.4,4.5)}
 g.add(k.tube(4.8*S,4.8*S,3.6*S,11.8*S,met));put(g,cyl(3.6,.2,'#0a0a0a'),0,0,1);put(g,k.tube(2*S,2*S,1*S,8.500*S,k.mat('#f0f1ef')),0,0,1);put(g,cyl(.7,9,gold),0,0,1);for(const s of [-1,1]){const p=cyl(1.05,1.4,met);p.rotation.x=-s*PI/2;put(g,p,0,s*4.6,9)}
 R(g,x,509);k.part(id,g,{});if(!big)for(const s of [-60,60])scr(x+s,466,1.5);L(n,id=='genlock'?1630:x,id=='genlock'?406:422,2.5)}
/* ground, DC */
{const g=new T.Group;g.add(cyl(3.1,.5,met));put(g,cyl(2.9,1.6,k.mat('#d8dcdc',{metalness:.7,roughness:.35}),{top:2.4}),0,0,.4);for(const a of [0,PI/2]){const c=box(2.6,.6,.3,'#33383a');c.rotation.z=a+.2;put(g,c,0,0,1.9)}R(g,258,1069);k.part('gnd',g,{zoom:7});L('GND',171,1066);ln([[429,1072],[429,1095]],.4);ln([[411,1096],[447,1096]],.4);ln([[417,1105],[441,1105]],.4);ln([[423,1113],[435,1113]],.4);const p=[];for(let i=0;i<=14;i++){const a=PI*i/14;p.push([429+30*Math.cos(a),1112-30*Math.sin(a)])}ln(p,.35)}
{const g=new T.Group,al=k.mat('#c9cdce',{metalness:.75,roughness:.35});g.add(rb(23,25,1.8,1.2,al,.3));for(const [x,y] of [[-6,10.1],[4.1,-10.2]])put(g,rb(8.3,1.7,.1,.2,k.mat('#aeb3b5',{metalness:.7,roughness:.4}),0),x,y,1.8);const c=G(g,0,0,1.8);c.add(ring(9.1,8,1.1,al));c.add(cyl(8,.15,'#0a0b0c'));put(c,cyl(7.4,.3,k.mat('#141517')));
 for(const [n,x,y] of [[1,248,876],[2,268,911],[3,307,903],[4,326,867]]){const px=(x-288)/9.4,py=(876-y)/9.4;put(c,cyl(.85,4,gold),px,py,.3);put(c,txt(String(n),1.2,{color:'#aeb4b6'}),px+(n==2?-1.7:0),py+(n==2?0:1.9),.35)}
 for(const [x,y] of [[8,9],[-8.1,-9.1]]){put(g,cyl(2.2,.5,nik),x,y,1.8);for(const a of [0,PI/2]){const b=box(2.1,.5,.1,'#22272a');b.rotation.z=a;put(g,b,x,y,2.31)}}R(g,287,876);k.part('dcin',g,{});L('DC IN\n12V',131,900,2.5)}
/* exhaust: strip with ten slots. Sticker next to the RS-422 socket: no PoE cable here */
{const g=new T.Group;g.add(rb(57.1,8.2,.5,1,nik,.1));for(let i=0;i<10;i++)put(g,rb(3.1,7.2,.3,.8,'#000000',0),-26.6+i*5.9,0,.45);R(g,985,793,.05);k.part('exhaust',g,{zoom:8});L('EXHAUST VENT',983,719)}
{const g=new T.Group,wh=k.mat('#d9dcdb',{roughness:.7}),bk='#151719';g.add(rb(36,7.2,.12,1,wh,0));const b=(w,h,x,y,r=0)=>{const o=box(w,h,.05,bk);o.rotation.z=r;put(g,o,x,y,.13);return o};b(3.6,.5,-10.5,0);b(2.6,.5,0,0);put(g,plate([[-17,0],[-13.1,1.7],[-13.1,-1.7]],.05,k.mat(bk),0),0,0,.13);const r=ring(3,2.5,.05,bk);put(g,r,-7.4,0,.13);b(5.4,.5,-7.4,0,-PI/4);b(5,2.6,5,-.1,.2);b(5,.7,9.3,-.6,-.25);put(g,txt('PoE',2.7,{color:bk}),14.4,0,.16);R(g,1002,876,.03);k.part('nopoe',g,{zoom:7})}
{const g=new T.Group;g.add(ring(3.2,2.2,1.6,k.mat('#0e0f10',{roughness:.45})));g.add(cyl(2.2,.2,'#000000'));g.add(ring(2.2,1.75,.8,k.mat('#3a3e40',{metalness:.5})));R(g,1060,972);k.part('mic',g,{});L('MIC',991,972)}
/* phantom power lamps with the printed lines to the inputs */
const ph=new T.MeshBasicMaterial({color:'#4b555c',toneMapped:false});k.screens.push(s=>ph.color.set(s.phantom?'#3f8cff':'#4b555c'));
for(const x of [1332,1699]){const g=new T.Group;g.add(ring(2.8,2.1,.3,k.mat('#dfe3e2')));g.add(cyl(2.1,.3,dk));const q=cyl(1.4,.6,dk);q.material=ph;q.userData.ink=1;g.add(q);R(g,x,1030);k.part('phled',g,{zoom:7})}
ln([[1306,1030],[1272,1030],[1266,1024],[1266,632],[1280,618],[1390,618],[1403,632],[1403,664]],.55);ln([[1726,1030],[1761,1030],[1767,1024],[1767,632],[1753,618],[1642,618],[1629,632],[1629,664]],.55);
[1403,1629].forEach((x,n)=>{const g=new T.Group;g.add(ring(11.1,9.6,1.6,k.mat('#101112',{roughness:.45})));g.add(cyl(9.7,.4,'#050505'));g.add(cyl(8.2,1.3,k.mat('#17181a')));for(const [a,b] of [[-4,.5],[4,.5],[0,-3.4]])put(g,cyl(1.3,.15,'#000000'),a,b,1.3),put(g,ring(1.25,.9,.2,gold),a,b,1.25);
 for(const [a,b] of [[-9.8,10.5],[9.9,-9.3]])put(g,cyl(3.2,.9,k.mat('#141517')),a,b);put(g,rb(3,3.4,.6,.5,nik),0,8.6,1.5);put(g,rb(10.3,5,1.6,1.4,nik,.4),0,14.6,.2);put(g,txt('PUSH',2.1,{color:'#17181a'}),0,14.6,1.85);['2','1','3'].forEach((t,i)=>put(g,txt(t,1.1,{color:'#9aa0a2'}),[-3.2,4,.1][i],[-2.6,-2.6,-.3][i],1.42));
 R(g,x,881);k.part('input',g,{zoom:8});L('INPUT '+(n+1),x-2,683);scr(x-92,782,1.8);scr(x+93,968,1.8)});
/* lug for the ceiling plate screw */
{const q=[[-96.6,-103],[-96.6,-114],[-93,-118],[-79,-118],[-75.5,-114],[-75,-103]],p=plate(q.map(([x,z])=>[x,-z]),1.6,nik,.2);p.rotation.x=-PI/2;put(base,p,0,2.4,0);const h=rb(8,4,.1,2,'#000000',0);h.rotation.set(-PI/2,0,.6);put(base,h,-86,4.1,-110.5);const g=G(base);g.add(p);g.add(h);k.part('lug',g,{n:[0,.5,-1],zoom:8})}

/* ================= underside ================= */
const bf=k.face(base,'bottom',0,0,0);
/* places worked out from the angled drawings on pages 3 and 4 of the installation guide, with the four feet as fixed points */
{const p=k.ext(k.shape(sec(0,3).map(q=>[q[0]*S,q[2]*S])),.6*S,k.mat('#232527',{roughness:.7}),0),sunk=k.mat('#17191a',{roughness:.8}),D=PI/180;bf.add(p);
 const band=(r0,r1,a,b,h,m)=>{const q=new T.Shape;q.absarc(0,0,r1*S,a*D,b*D,false);q.absarc(0,0,r0*S,b*D,a*D,true);q.closePath();return put(bf,k.ext(q,h*S,m,0),0,0,.5)},hole=(x,z,r,m=dk)=>put(bf,cyl(r,.3,m),x,z,.6);
 band(38,52,50,142,.2,sunk);band(40,56,212,331,.2,sunk);for(const z of [27.5,-27.5])put(bf,cyl(14,.21,sunk),0,z,.5);
 band(57,66,27,62,.2,dk);band(56,65,146,186,.2,dk);band(60,69,264,304,.2,dk);
 for(const [x,z] of [[35,2],[-32,-7]]){put(bf,rb(36,38,.22,7,sunk,0),x,z,.5);put(bf,rb(25,29,.3,4,dk,0),x-(x>0?4:0),z+(x>0?7:0),.5)}
 for(const [x,z] of [[93,-2],[-90,-2],[-.6,47.3]])hole(x,z,1.5);for(const [x,z] of [[92,-92],[-92,-92]])hole(x,z,3);
 put(bf,rb(25,20,.22,3,sunk,0),32,-83,.5);hole(28,-80,4);for(const x of [80,-79]){put(bf,rb(17,17,.22,6,sunk,0),x,40,.5);hole(x,41,4)}
 {const m=rb(82,4,.25,1.5,sunk,0);m.rotation.z=-6*D;put(bf,m,-56,-91,.5)}
 const g=G(bf);for(const y of [27.5,-27.5]){put(g,cyl(5.5,.5,nik),0,y,.7);put(g,cyl(3.18,.2,'#000000'),0,y,1.15);for(const x of [-9,9])put(g,cyl(1.3,.3,dk),x,y,.7)}k.part('tripod',g,{zoom:10,el:-.15,at:[0,-27.5*S,S]});
 const lm=k.mat('#c9cccb');k.part('rating',put(bf,plate([[-88,-36],[-69,-42],[-59,-71],[-22,-68],[-18,-55],[-43,-49],[-67,-17],[-88,-17]],.15,lm,0),0,0,.8),{zoom:9,el:-.15});k.part('rating',put(bf,plate([[88,31],[94,8],[95,-18],[95,-46],[79,-50],[78,-28],[59,-28],[60,-5],[61,20],[66,31]].reverse(),.15,lm,0),0,0,.8),{zoom:9,el:-.15});k.part('serial',put(bf,plate([[-34,64],[4,64],[6,81],[-33,79]],.15,lm,0),0,0,.8),{zoom:9,el:-.15})}
const feet=G(base);for(const [x,z] of [[57,57],[-57,57],[78,-68],[-78,-68]]){const g=G(feet,x,0,z);g.rotation.x=PI/2;g.add(cyl(9.5,5,k.mat('#0f1011',{roughness:.95}),{top:8.4}));put(g,ring(5,3.4,.2,'#000000'),0,0,4.9);k.part('feet',g,{zoom:9,el:.1})}
k.extra('plate',feet,true);
/* ceiling plate (accessory), from the dimension drawing on installation guide page 4. A, B: drawing position to mm from the centre. */
{const pl=G(base),A=p=>(p-1001)/7.02,B=p=>(747-p)/7.02,AB=q=>q.map(([x,y])=>[A(x),B(y)]),rot=(q,a)=>q.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]),mt=k.mat('#7f8587',{metalness:.7,roughness:.45}),q=[];
 for(let i=0;i<=60;i++){const a=(-13+171.5*i/60)*PI/180;q.push([94.5*Math.cos(a),94.5*Math.sin(a)])}q.push(...AB([[402,514],[412,526],[402,540],[378,533],[372,537]]));for(let i=0;i<=12;i++){const a=(161.6+31.4*i/12)*PI/180;q.push([94.5*Math.cos(a),94.5*Math.sin(a)])}
 q.push(...AB([[338,965],[338,1500],[325,1516],[297,1516],[285,1527],[285,1572],[297,1583],[423,1583],[448,1572],[457,1548],[457,1435],[463,1424],[473,1421],[484,1424],[489,1435],[489,1645],[499,1671],[523,1681],[685,1681],[710,1671],[720,1645],[720,1435],[725,1424],[734,1421],[744,1424],[749,1435],[749,1565],[759,1593],[785,1604],[825,1604],[850,1593],[861,1565],[861,1435],[875,1421],[1632,1421],[1655,1411],[1665,1385],[1665,965]]));
 const sh=k.shape(q.map(p=>[p[0]*S,p[1]*S])),hole=r=>{const h=new T.Path;r.forEach((p,i)=>i?h.lineTo(p[0]*S,p[1]*S):h.moveTo(p[0]*S,p[1]*S));h.closePath();sh.holes.push(h)},oval=(x,y,w,h)=>{const r=Math.min(w,h)/2,dx=w/2-r,dy=h/2-r,p=[];for(let i=0;i<24;i++){const a=i/24*2*PI;p.push([x+Math.sign(Math.round(Math.cos(a)*1e6))*dx+r*Math.cos(a),y+Math.sign(Math.round(Math.sin(a)*1e6))*dy+r*Math.sin(a)])}hole(p)};
 const cut=AB([[833,1185],[845,1155],[875,1142],[975,1142],[987,1152],[987,1177],[1078,1177],[1078,1152],[1089,1142],[1100,1152],[1100,1224],[1088,1253],[1060,1265],[873,1265],[845,1253],[833,1224]]);for(const a of [0,1,2])hole(rot(cut,a*2*PI/3));
 for(const [x,y] of [[-23,-41.75],[-23,41.75],[23,41.75]])oval(x,y,4.5,8.5);oval(23,-41.75,8.5,4.5);oval(-28,-114,5,5);for(const [x,y] of [[571,1108],[1281,260]])oval(A(x),B(y),6,6);hole(AB([[431,540],[475,530],[458,573]]));hole(AB([[575,1567],[675,1567],[702,1585],[702,1610],[675,1629],[575,1629]]));
 const f=G(pl,0,-1.6,0);f.rotation.x=PI/2;const p=k.ext(sh,1.6*S,k.mat('#8d9395',{metalness:.7,roughness:.45}),0);p.position.z=-1.6*S;f.add(p);
 for(const a of [0,1,2]){const g=G(f);g.rotation.z=a*2*PI/3;put(g,box(20,2.1,1.6,mt),A(917),B(1169),-.4)}
 for(const a of [0,1]){const g=G(f);g.rotation.z=a*PI;put(g,rb(17.9,7,.8,3.4,mt,.1),A(755.5),B(795.5));put(g,rb(10.1,11.4,.5,1.5,mt,.1),A(755.5),B(727));put(g,rb(6,8.4,.3,1,k.mat('#5d6466',{metalness:.6,roughness:.5}),0),A(755.5),B(724),.5);put(g,cyl(3.1,.9,nik),A(755.5),B(796),.8);put(g,cyl(1.3,.1,dk,{seg:6}),A(755.5),B(796),1.7);for(const x of [717,794])put(g,cyl(1,.1,dk),A(x),B(796),.8)}
 for(const [x,y] of [[397,1523],[538,1598]]){put(f,ring(2.7,1.5,.5,nik),A(x),B(y));put(f,cyl(1.5,.1,dk),A(x),B(y))}put(f,rb(2.9,14,1.2,1,nik,.1),A(658),B(1598),.1);for(const [x,w] of [[604.500,32.9],[805,16]])put(f,box(w,.25,.06,dk),A(x),B(1498),0);
 k.part('ceil',pl,{n:[0,-1,0],zoom:16});k.extra('plate',pl)}

/* ================= rotating part (pan) ================= */
const turn=G(cam);
const Zs=[[100,93.2],[113,92.3],[135.2,78.3],[136,77.4]],Ro=[[100,93.4],[223,84.7],[230,83.2],[236,81],[244.6,77],[251,72],[257,66.6],[263,61],[267.6,56.6],[269,54.5]];
const disc=(y,o=0)=>{const R=at(Ro,y)-o,Z=Math.min(at(Zs,y)-o,R),u=Math.max(0,Math.min(1,(y-113)/23)),am=(66-13*u)*PI/180,w=5*PI/180,A=[],p=[];for(let i=0;i<10;i++)A.push(-PI/2+(PI/2-am-w)*i/10);for(let i=0;i<8;i++)A.push(-am-w+2*w*i/8);for(let i=0;i<=20;i++)A.push((am-w)*(i/10-1));for(let i=1;i<=8;i++)A.push(am-w+2*w*i/8);for(let i=1;i<10;i++)A.push(am+w+(PI/2-am-w)*i/10);
 for(let q=0;q<2;q++)for(const a of A){const t=Math.max(0,Math.min(1,(Math.abs(a)-am+w)/(2*w))),r=Z+(R-Z)*t*t*(3-2*t);p.push([r*Math.sin(a+q*PI),y,r*Math.cos(a+q*PI)])}return p};
{const l=loft([disc(100,.6),...[100.6,106,113,117,122,127,131,135.2].map(y=>disc(y)),disc(136,.8)],blk,{crease:27});turn.add(l);k.part('yoke',l,{zoom:14,at:[0,118*S,88*S]})}
/* two arms: outside follows the round body, front and rear are cut to the side profile */
const Za=[[136,64],[137.5,60],[140,56.5],[144,53.6],[150,52],[259,35.7],[262,33.5],[265,30],[267.5,25.5],[269,20]];
for(const s of [1,-1]){const sect=y=>{const Z=at(Za,y),R=at(Ro,y),xi=y>267?45.5+(y-267)*2.5:43.6+(y-136)/131*1.9,p=[],N=22,zc=Math.min(Z,R*.99),e=Math.sqrt(R*R-zc*zc),rd=Math.min(5,(e-xi)*.4);
  for(let i=0;i<=N;i++){const t=-1+2*i/N,z=t*(Z-rd*.55),x=Math.sqrt(R*R-z*z)-(i==0||i==N?rd*.25:0);p.push([x,z])}p.push([Math.sqrt(R*R-Z*Z)-rd*.75,Z],[xi+1.2,Z],[xi,Z-1.2],[xi,-Z+1.2],[xi+1.2,-Z],[Math.sqrt(R*R-Z*Z)-rd*.75,-Z]);return p.map(([x,z])=>[s*x,y,z])};
 const a=loft([136,137.5,140,144,150,170,190,210,223,230,236,244.6,251,257,259,262,265,267.5,269].map(sect),blk,{crease:26});turn.add(a);k.part('yoke',a,{zoom:14});
 const f=k.face(turn,s>0?'front':'rear',s*44.6*S,223*S,0);f.add(cyl(30,1.2,dk));f.position.x=s*44.4*S}
/* floor between the arms */
{const p=rb(86,120,.5,8,k.mat('#131416',{roughness:.8}),.2);p.rotation.x=-PI/2;put(turn,p,0,135.6,0)}

/* ================= camera head (tilt) ================= */
const head=G(turn,0,223,0),rr=(w,h,r,z,n=8)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t),0])}});return p.map(q=>[q[0],q[1],typeof z=='function'?z(q[0],q[1]):z])};
{const bd=loft([rr(32.6,33.4,10,-83.2),rr(34.2,35.2,11,-82),rr(35.6,37.4,12,-78.5),rr(41,44.6,17,-64),rr(41.5,45,17.5,-61),rr(41.5,45,17.5,70)],blk,{crease:18});head.add(bd);k.part('head',bd,{zoom:12,at:[0,45*S,0]});
 /* seam at mid height, pivots */
 for(const s of [1,-1]){put(head,box(.2,.5,131,dk),s*41.5,0,4.5);const f=k.face(head,s>0?'rear':'front',s*41.3*S,0,0);f.add(rb(60,60,3,14,dk,.6))}put(head,box(66,.5,.2,dk),0,0,-83.2);
 put(head,rb(83.2,90.2,1.2,17.5,dk,0),0,0,69.8)}
/* front hood with its raised lips at top and bottom */
{const zf=(x,y)=>{const lip=Math.max(0,Math.min(1,(Math.abs(y)-27)/12)),c=93-7.2*(x/41.5)**2;return 87.2-1.6*(x/41.5)**2+(c-87.2)*lip*lip*(3-2*lip)*.98};
 const out=loft([rr(41.7,45.3,17.5,71),rr(41.6,45.4,17.5,76),rr(40.6,45.2,17.5,(x,y)=>zf(x,y)-1.4),rr(39.4,44,16.5,zf),rr(35,34.6,9.6,(x,y)=>zf(x,y)-1.8),rr(33.6,32.5,8.4,(x,y)=>zf(x,y)-3.6),rr(33,32,8,76)],k.mat('#1a1b1d',{roughness:.5}),{c0:0,c1:0,crease:30});head.add(out);k.part('hood',out,{zoom:8});
 put(head,rb(67,65,1,8,dk,0),0,0,75);for(let r=33.4;r<45;r+=1.25)for(let q=0;q<4;q++){const a=Math.acos(Math.min(1,32.3/r)),b=Math.asin(Math.min(1,31.3/r));if(b-a<.03)continue;const pts=[];for(let i=0;i<=8;i++){const t=a+(b-a)*i/8+q*PI/2;pts.push(q%2?new T.Vector3(r*Math.cos(t)*S,r*Math.sin(t)*S,0):new T.Vector3(r*Math.cos(t)*S,r*Math.sin(t)*S,0))}
   if(q%2){pts.length=0;for(let i=0;i<=8;i++){const t=(q==1?PI:2*PI)-(a+(b-a)*i/8);pts.push(new T.Vector3(r*Math.cos(t)*S,r*Math.sin(t)*S,0))}}put(head,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),10,.42*S,5),k.mat('#25272a',{roughness:.55})),0,0,76.1)}}
/* lens */
{const g=G(head,0,0,76);g.add(ring(32.4,28.4,4,k.mat('#141517',{roughness:.45})));put(g,k.tube(28.4*S,28.4*S,24*S,2.6*S,k.mat('#0f1011',{roughness:.4})));put(g,k.tube(24.4*S,24.4*S,22.9*S,4.4*S,k.mat('#1b1d1f',{roughness:.35})));
 for(const [r,z] of [[22.9,-1],[19,-5],[14.5,-9]])put(g,k.tube(r*S,r*S,(r-4)*S,3*S,k.mat('#0a0b0c',{roughness:.3})),0,0,z);put(g,cyl(23,.3,'#020304'),0,0,-12);
 const cap=(r,c,h,o)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,...o}));m.castShadow=false;return m};
 put(g,cap(11,'#7a4a86',3,{opacity:.55}),0,0,-6);put(g,cap(16,'#2a6b77',4,{opacity:.45}),0,0,-3);put(g,cap(22.8,'#1a5560',6,{opacity:.42}),0,0,-1.4);
 const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#c9cecd';x.font='600 42px "Barlow Semi Condensed",Barlow,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';const arc=(s,mid,rad,dir)=>{const ws=[...s].map(q=>x.measureText(q).width+5),tot=ws.reduce((a,b)=>a+b)/rad;let a=mid-dir*tot/2;[...s].forEach((q,i)=>{a+=dir*ws[i]/2/rad;x.save();x.translate(512+Math.cos(a)*rad,512+Math.sin(a)*rad);x.rotate(a+(dir>0?PI/2:-PI/2));x.fillText(q,0,0);x.restore();a+=dir*ws[i]/2/rad})};
 arc('CANON 4K VIDEO LENS',-PI/2,470,1);arc('15x OPTICAL ZOOM  8.3-124.5mm  1:2.8-4.5',PI/2,470,-1);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(57*S,57*S),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;put(g,m,0,0,2.75);k.part('lens',g,{zoom:7,el:.05,az:-.1})}
/* tally lamps: front one wraps over the top edge, rear one sits on the sloping edge */
const tal=new T.MeshStandardMaterial({color:'#e8ebea',roughness:.35,transparent:true,opacity:.96});k.screens.push(s=>{const c=s.tally=='live'?'#ff1f1f':s.tally=='ready'?'#22d04a':null;for(const m of tls){m.material.color.set(c||'#e8ebea');m.material.toneMapped=!c;m.material.emissive.set('#000000')}});const tls=[];
{const g=G(head);const bk=loft([rr(9.2,.9,.4,69),rr(9.9,.9,.4,71),rr(9.4,.9,.4,84)].map(r=>r.map(p=>[p[0],p[1]+45,p[2]])),gls);g.add(bk);
 const f=loft([[ -9.4,9.4,84],[-9.6,9.6,91.8]].map(([a,b,z])=>[[b,46,z],[a,46,z],[a+1.6,39.4,z],[b-1.6,39.4,z]]),tal,{crease:20});f.material=tal.clone();g.add(f);tls.push(f);k.part('tally',g,{zoom:8,el:.45,az:-.4,at:[0,44*S,90*S]});
 const r=G(head),t=loft([[7.7,-58.7,45],[6.6,-65,44.4],[5.7,-79.2,36.9]].map(([w,z,y])=>[[w,y+.5,z],[-w,y+.5,z],[-w,y-1.2,z],[w,y-1.2,z]]),tal,{crease:15});t.material=tal.clone();r.add(t);tls.push(t);k.part('tally',r,{zoom:8,n:[0,.6,-1]})}
for(const m of tls)m.userData.lampOnly=1;
/* the practice page moves the head */
k.screens.push(s=>{turn.rotation.y=(s.pan||0)*PI/180;head.rotation.x=-(s.tilt||0)*PI/180});

/* ================= infrared remote, 46.5 x 25 x 159 mm, drawn from the figure on installation guide page 1 ================= */
{const root=G(sc,205,-H0-5+84,30);root.rotation.set(1.3,0,0);const f=k.face(root,'top',0,0,0),U=p=>(p-333)/12.2,V=p=>(990-p)/12.2;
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
