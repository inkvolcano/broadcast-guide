/* Canon CR-X300: 3D model. All sizes are in mm, measured from the dimension drawings in the user manual (p. 114-115) and the picture of the receptacle unit (p. 14).
   Scale: 1 unit = 33 mm (S = 0.03 units per mm). y = 0 is the bottom of the base, shown 150 mm below the origin. Front is +z, rear is -z, up is +y, the arm is at +x. */
window.CRX300_BUILD=k=>{
const T=k.T,S=.03,PI=Math.PI,sc=k.scene;
const wht=k.mat('#e3e5e5',{roughness:.5,metalness:.03}),blk=k.mat('#1a1b1d',{roughness:.6}),dk=k.mat('#0c0d0e',{roughness:.75}),pan=k.mat('#d4d7d7',{roughness:.55}),shade=k.mat('#b9bdbd',{roughness:.6}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#2b2e30',groove='#8d9293';
/* ---- helpers in mm ---- */
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>k.text(s,{h:h*S,color:ink,...o});
const line=(p,pts,w,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32,open}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>open&&open(a)&&open(b)&&open(c)||v.push(a,b,c);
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
const rrs=(w,h,r)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=8;i++){const t=(q+i/8)*PI/2;p.push([a*(w/2-r)+r*Math.cos(t),b*(h/2-r)+r*Math.sin(t)])}});return p};
const cam=G(sc,0,-150,0),rr=(w,h,r,n=8)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t)])}});return p};
const tube=(p,pts,r,m,closed)=>{const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),!!closed,'catmullrom',.1),pts.length*2,r*S,6,!!closed),m);o.castShadow=false;p.add(o);return o};
/* round-headed screw with a cross (or hexagon) */
const scr=(p,x,y,z,r,o={})=>{const g=G(p,x,y,z);if(o.cup){g.add(ring(o.cup,r*1.02,.35,shade))}g.add(cyl(r,o.h||.8,o.m||nik,{top:r*.86}));if(o.hex)put(g,(()=>{const c=k.cyl(r*.5*S,.12*S,k.mat('#0c0d0e'),{seg:6});return c})(),0,0,o.h||.8);else for(const a of [0,PI/2]){const c=box(r*1.05,r*.3,.1,'#1a1c1d');c.rotation.z=a;put(g,c,0,0,(o.h||.8)+.02)}return g};

/* ================= base (does not turn) ================= */
const base=G(cam),Rb=y=>108.6-.031*y,XW=75;
{const sec=y=>{const R=Rb(y),zo=65.3-(y>29?8*(1-Math.sqrt(Math.max(0,1-((y-29)/8)**2))):0),a0=Math.asin(zo/R),p=[];for(let i=0;i<=60;i++){const a=a0+(PI-2*a0)*i/60;p.push([R*Math.cos(a),y,R*Math.sin(a)])}
 const xp=Math.sqrt(R*R-zo*zo),xq=Math.sqrt(R*R-69.2**2);p.push([-XW,y,zo],[-XW,y,-zo],[-xp,y,-zo],[-xq,y,-69.2],[xq,y,-69.2],[xp,y,-zo],[XW,y,-zo],[XW,y,zo]);return p};
 const lo=loft([0,10,20,29,31,33,35,36.2,37.2].map(sec),wht,{crease:28});base.add(lo);k.part('base',lo,{zoom:11,at:[60*S,20*S,90*S],n:[.5,0,1]});
 /* upper ring: at the rear it hangs over the receptacle unit */
 const zb=[[37,69.2],[46,69.2],[48,69.6],[50,70.6],[52,72.4],[54,75.4],[55.2,78.6],[55.7,82],[55.75,120],[70,120]],up=y=>{const R=Rb(y),b=at(zb,y),p=[];for(let i=0;i<120;i++){const a=2*PI*i/120;const x=R*Math.cos(a);p.push([x,y,Math.max(R*Math.sin(a),-(Math.abs(x)<72&&y<55.72?69.2:b))])}return p};
 const u=loft([37,46,48,50,52,54,55.2,55.7,55.76,60.4].map(up),wht,{crease:26});base.add(u);k.part('base',u,{zoom:11,at:[60*S,20*S,90*S],n:[.5,0,1]});
 for(const s of [1,-1]){const f=k.face(base,s>0?'front':'rear',0,0,0);put(base,(()=>{const c=cyl(.9,.2,dk);c.rotation.y=s*PI/2;return c})(),s*(Math.sqrt(Rb(51.6)**2-51**2)+.05),51.6,-51)}
 /* foot plate that sticks out at the rear, and the hollow edge above it */
 const ft=plate([[-86.4,64],[-86.6,66],[-68,83],[-65,84],[65,84],[68,83],[86.6,66],[86.4,64]],3.2,wht,.3);ft.rotation.x=-PI/2;put(base,ft,0,0,0);k.part('base',ft,{zoom:11,at:[60*S,20*S,90*S]});
 for(const s of [1,-1])base.add(loft([71.6,78].map(x=>[[-68,3],[-78,3],[-76,3.6],[-73,4.8],[-70.6,7.2],[-69.3,10.5],[-68,10.5]].map(([z,y])=>[s*x,y,z])),wht,{crease:40}));
 const c=cyl(104,1.4,dk);c.rotation.x=-PI/2;put(base,c,0,60,0)}
/* logo plate, follows the round front */
const patch=(y0,y1,hw,off,m,rows=4,cols=36)=>{const v=[],id=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const y=y0+(y1-y0)*j/rows,x=(i/cols*2-1)*hw(y),R=Rb(y)+off;v.push(x*S,y*S,Math.sqrt(R*R-x*x)*S)}for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+cols+1;id.push(a,a+1,b+1,a,b+1,b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();return k.mesh(g,m)};
{const rd=y=>28.9-(y<8.9||y>52.8?1-Math.sqrt(Math.max(0,1-Math.min(1,Math.max(8.9-y,y-52.8))**2)):0);base.add(patch(7.4,54.3,()=>29.4,.12,k.mat('#8d9293'),6));const lp=patch(7.9,53.8,rd,.5,k.mat('#dfe1e1',{roughness:.45}),40);base.add(lp);k.part('logo',lp,{zoom:8,el:.05});
 const g=G(base,0,19,Rb(19)+.55);g.rotation.x=-.03;put(g,frame(13,8,.12,.4,1.5,shade),0,0,0);put(g,txt('4K',4.4,{color:'#9a9fa0'}),0,0,.13)}

/* ================= underside ================= */
{const bf=k.face(base,'bottom',0,0,0),q=[];const a0=Math.acos(74.2/106);for(let i=0;i<=40;i++){const a=a0+(PI-2*a0)*i/40;q.push([106*Math.cos(a),106*Math.sin(a)])}q.push([-74.2,-57.2],[-73.2,-58.2],[73.2,-58.2],[74.2,-57.2]);const pl=plate(q,.5,k.mat('#cfd2d2',{roughness:.6}),.1);bf.add(pl);k.part('base',pl,{zoom:11,at:[60*S,20*S,90*S]});
 /* the face looks down: its x is mirrored for a viewer standing in front, so x stays +x here */
 const m6=new T.Group;for(const x of [-68,68])for(const z of [45,-45]){const g=G(m6,x,z,.5);g.add(ring(3.6,3,.5,nik));g.add(cyl(3,.1,'#000000'))}bf.add(m6);k.part('m6',m6,{zoom:10,n:[0,0,1],at:[68*S,45*S,.5*S]});
 for(const x of [-69.4,69.4])for(const z of [58.6,-32])scr(bf,x,z,.5,2.6,{hex:1,h:.4});for(const x of [-15,0,15])put(bf,cyl(1,.1,'#1a1c1d'),x,99.8,.5);
 {const g=G(bf,0,0,.5);g.add(ring(3.5,2.7,.4,nik));g.add(cyl(2.7,.1,'#000000'));k.part('tripod',g,{zoom:7});put(bf,cyl(2.5,.12,'#1a1c1d'),0,14,.5)}
 put(bf,rb(96,36,.15,1,k.mat('#c5c8c8'),0),16,-30,.5);
 /* tab with two holes for the safety wire */
 const sh=k.shape([[-85,31],[-82.5,33.4],[-73,33.4],[-73,-21],[-82.5,-21],[-85,-18.6]].map(p=>p.map(v=>v*S)));for(const z of [17.8,-5.3]){const h=new T.Path;rr(3,7.5,2.9,6).reverse().forEach(([a,b],i)=>i?h.lineTo((a-77.6)*S,(b+z)*S):h.moveTo((a-77.6)*S,(b+z)*S));h.closePath();sh.holes.push(h)}
 const g=new T.Group;g.add(put(g,k.ext(sh,2*S,met,.2*S),0,0,-1.6));bf.add(g);k.part('wirehole',g,{zoom:7,at:[-78*S,6*S,0]});const v=box(1.6,14,54,met);put(base,v,-75.9,8.5,6.2);k.part('wirehole',v,{zoom:7})}

/* ================= receptacle unit, from the picture on p. 14: 7.97 px per mm ================= */
const rf=k.face(base,'right',0,0,-69.2*S);rf.rotation.set(0,PI,0);
const X=p=>(p-925)/7.97,Y=p=>6.7+(580-p)/7.97,R=(o,x,y,z=.3)=>put(rf,o,X(x),Y(y),z),L=(s,x,y,h=3.2)=>R(txt(s,h),x,y,1);
{for(const s of [-1,1]){const w=rb(13.6,54.6,1,5.5,wht,.2);put(rf,w,s*76.4,30,0);k.part('panel',w,{zoom:9});put(rf,rb(12,12.8,1.4,4,wht,.2),s*75.6,Y(393),0);for(const [p,r] of [[243,1.9],[393,2.6],[543,1.9]]){put(rf,ring(r+.6,r-.1,.3,nik),s*74.8,Y(p),p==393?1.4:1);put(rf,cyl(r,.2,'#0c0d0e'),s*74.8,Y(p),p==393?1.4:1)}}
 const f=frame(141.6,52.7,2.4,3.6,2,wht);put(rf,f,0,30,0);k.part('panel',f,{zoom:9});const p=rb(134.4,47.4,.4,1.5,pan,0);put(rf,p,0,30.1,0);k.part('panel',p,{zoom:9});
 const q=rb((1427-423)/7.97,(573-387)/7.97,.45,2,pan,.1);R(q,925,480,.4);k.part('panel',q,{zoom:9})}
const S1=(x,y,r=2)=>{R(ring(r*1.4,r,.3,nik),x,y,.85);return scr(rf,X(x),Y(y),.85,r,{h:.5})};
for(const [x,y] of [[455,361],[1394,361],[480,500],[968,540],[1370,500]])S1(x,y,1.9);S1(1300,476,2.5);S1(573,511,1.5);S1(726,511,1.5);for(const x of [430,1418]){R(ring(1.7,1.1,.2,nik),x,320,.4);R(cyl(1.1,.1,'#0c0d0e'),x,320,.4)}
{const g=new T.Group;g.add(ring(2.1,1.6,.25,shade));g.add(cyl(1.6,.12,'#000000'));R(g,536,297,.4);k.part('reset',g,{zoom:5});L('RESET',536,258,2.6)}
{const g=new T.Group;g.add(rb(7.3,7,1,.5,blk,.1));for(const [x,n] of [[-1.6,'2'],[1.2,'1']]){put(g,box(1.8,3,.1,'#33373a'),x,-.8,1);put(g,box(1.5,1.3,.5,k.mat('#eceeed')),x,-1.5,1);put(g,txt(n,1.6,{color:'#e9eceb'}),x,2,1.05)}R(g,678,308,.4);k.part('dip',g,{zoom:5});L('DIP SW',674,237,2.5);L('2 1',678,262,2.5);L('ON',622,297,2.4);const a=q=>line(rf,q.map(([x,y])=>[X(x),Y(y)]),.3,1);a([[624,328],[624,309]]);a([[617,316],[624,309],[631,316]])}
{const g=new T.Group;g.add(rb(18.4,16.3,6,4,blk,.4));const o=k.mat('#26282b');put(g,rb(11.6,11.3,.4,3,o,0),0,0,6);put(g,cyl(3.4,.15,'#000000'),0,0,6.4);put(g,ring(3.4,3,.5,nik),0,0,6.4);put(g,cyl(1,1.4,gold),0,0,6.4);for(const [x,y] of [[8.4,3.6],[-8.6,-3.6]])put(g,cyl(2.6,2,blk),x,y,0);R(g,852,317,.4);k.part('dcin',g,{zoom:6});L('DC IN 12V',812,232,2.5);const a=q=>line(rf,q.map(([x,y])=>[X(x),Y(y)]),.3,1),c=(x,r)=>R(ring(r,r-.3,.05,ink),x,232,1);c(885,1.2);a([[880,232],[890,232]]);a([[895,232],[907,232]]);c(918,1.4);R(cyl(.55,.06,ink),918,232,1);a([[918,232],[938,232]]);c(950,1.2);a([[945,232],[955,232]]);a([[950,227],[950,237]])}
{const m=new T.MeshBasicMaterial({color:'#35d25a',toneMapped:false}),g=new T.Group,q=cyl(1.5,.4,dk);q.material=m;q.castShadow=false;q.userData.ink=1;g.add(ring(2,1.5,.3,shade));g.add(q);R(g,949,317,.4);k.part('power',g,{zoom:5});k.screens.push(s=>m.color.set(s.on===false?'#ff8a1e':'#35d25a'))}
const rj=(w,h,leds)=>{const g=new T.Group;g.add(frame(w,h,1.4,1.5,.8,met));g.add(put(g,box(w-3,h-3,.2,'#050505'),0,0,.15));const q=[[-6,-4.6],[6,-4.6],[6,1.4],[3.2,1.4],[3.2,3.4],[1.9,3.4],[1.9,4.9],[-1.9,4.9],[-1.9,3.4],[-3.2,3.4],[-3.2,1.4],[-6,1.4]];const f=k.shape([[-w/2+1.4,-h/2+1.4],[w/2-1.4,-h/2+1.4],[w/2-1.4,h/2-1.4],[-w/2+1.4,h/2-1.4]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.3);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);if(leds)for(const s of [-1,1])put(g,box(2.6,1.5,.3,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.4,h/2-2.7,1);return g};
{const g=rj(17.6,14.3);R(g,1095,321,.4);k.part('rs422',g,{zoom:6});L('RS-422',1062,238,2.8)}
{const g=new T.Group;g.add(rb(18.9,8.7,4,.6,k.mat('#23262a'),.2));for(let i=0;i<6;i++){const x=(i-2.5)*2.5;put(g,box(2,1.7,.9,k.mat('#3c4246')),x,1.9,4);put(g,box(1.3,3,.1,'#000000'),x,-1.1,4)}R(g,1282,304,.4);k.part('aux',g,{zoom:6});L('AUX',1390,284,2.6);L('6 5 4 3 2 1',1278,356,2.9)}
{const g=new T.Group;put(g,box(18.3,6,9.5,blk),0,0,0);put(g,box(2.4,4.8,.3,dk),-7,0,9.5);for(let i=0;i<4;i++)put(g,box(.25,4.8,.3,nik),-8+i*.7,0,9.6);put(g,box(13.4,.4,8.6,k.mat('#26282b')),1.6,3,.4);R(g,542,363,.4);k.part('clamp',g,{zoom:6,n:[0,0,1]})}
const bnc=(id,x,s)=>{const g=new T.Group;g.add(cyl(5.6,.8,met,{seg:8}));g.add(k.tube(4.7*S,4.7*S,3.5*S,12*S,met));put(g,cyl(3.5,.2,'#0a0a0a'),0,0,2);put(g,k.tube(2*S,2*S,1*S,8.500*S,k.mat('#f0f1ef')),0,0,2);put(g,cyl(.65,9,gold),0,0,2);for(const e of [-1,1]){const p=cyl(1.05,1.3,met);p.rotation.y=e*PI/2;put(g,p,e*4.5,0,8.8)}R(g,x,478,.85);k.part(id,g,{zoom:6});L(s,x,413)};
bnc('sync',628,'SYNC');bnc('sdi',782,'6G-SDI');
{const hd=(w,h,e)=>[[-w/2,h/2-e],[-w/2+e*.7,h/2-e*.75],[-w/2+e*1.3,h/2],[w/2-e*1.3,h/2],[w/2-e*.7,h/2-e*.75],[w/2,h/2-e],[w/2,-h/2],[-w/2,-h/2]].reverse(),g=new T.Group;g.add(plate(hd(16,6.4,2),1.2,met));put(g,plate(hd(14.2,4.7,1.6),.1,'#000000',0),0,0,1.2);put(g,box(10.6,1,.6,k.mat('#2b2d2f')),0,-.1,1.2);R(g,969,467,.85);k.part('hdmi',g,{zoom:6});L('HDMI OUT',892,511);const a=q=>line(rf,q.map(([x,y])=>[X(x),Y(y)]),.25,1);a([[960,511],[969,499],[978,511],[960,511]])}
{const g=rj(18,14.3,1);g.rotation.z=0;R(g,1159,495,.85);k.part('lan',g,{zoom:6});L('LAN',1122,419);const s=q=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),.25,1);for(const [a,b] of [[1192,400],[1178,427],[1206,427]])s([[a-9,b-6],[a+9,b-6],[a+9,b+6],[a-9,b+6],[a-9,b-6]]);s([[1192,406],[1192,414]]);s([[1168,414],[1216,414]]);for(const a of [1178,1206])s([[a,414],[a,421]])}
/* connector cover (supplied), from the drawing on p. 115 */
{const c=G(base),rg=(z,w,y0,y1,r)=>rr(w,(y1-y0)/2,Math.min(r,w,(y1-y0)/2)).map(([x,y])=>[x,y+(y0+y1)/2,z]);const b=loft([rg(-72,70.6,3.4,55,3),rg(-82,71,3.4,55,3),rg(-86,69.5,3.4,55,5),rg(-102,59,3.2,55,8),rg(-118,48.5,3,55.5,14),rg(-130,41,2.8,57,20),rg(-140,35.5,2.6,61,26),rg(-148,32,2.6,64.5,30),rg(-168,30.6,3.4,64.6,30.6)],wht,{crease:30});c.add(b);
 const col=k.tube(32*S,32*S,25*S,42*S,wht);col.rotation.y=PI;put(c,col,0,34,-168);const bore=cyl(25,.4,'#0c0d0e');bore.rotation.y=PI;put(c,bore,0,34,-180);for(const s of [-1,1]){const q=rb(22,30,1,1,shade,.2);q.rotation.set(0,s*PI/2,PI/2);put(c,q,s*31.3,34,-189);const e=rb(12.5,51.5,2,4,wht,.3);e.rotation.y=PI;put(c,e,s*76,29.5,-70.6);for(const y of [49,11.3]){const g=G(c,s*74.8,y,-72.6);g.rotation.y=PI;scr(g,0,0,0,3.4,{hex:1,h:3})}}
 k.part('cover',c,{n:[0,0,-1],zoom:12});k.extra('cover',c)}

/* ================= pan-tilt head (turns) ================= */
const turn=G(cam);
{const HZ=[[68.4,900],[68.6,112],[68.9,105.5],[69.6,101],[71.6,97.4],[76,94.9],[80,92.4],[85,89.3],[90,85.9],[95,81.8],[100,77.4],[103,74.6],[106.5,70.9]],top=x=>x<30?110+(x+105.5)*.0354:114.8,h=(x,z)=>Math.min(at(HZ,Math.abs(z)),top(x)),Zs=new Set;
 for(let i=0;i<=40;i++)Zs.add(+(106.4*Math.sin(i/40*PI/2)).toFixed(2));for(const z of [68.4,68.6,68.9,69.6,71.6])Zs.add(z);const zs=[...Zs].sort((a,b)=>a-b),all=[...zs.slice(1).reverse().map(z=>-z),...zs];
 const rs=all.map(z=>{const xc=Math.max(.6,Math.sqrt(Math.max(0,106.5**2-z*z))),p=[[-xc,61,z],[-xc,h(-xc,z)-1,z]];for(let i=0;i<=40;i++){const x=(xc-.8)*(i/20-1);p.push([x,h(x,z),z])}p.push([xc,h(xc,z)-1,z],[xc,61,z]);return p.reverse()});
 const o=loft(rs,wht,{crease:24});turn.add(o);k.part('panhead',o,{zoom:12,at:[-60*S,100*S,40*S],n:[-.4,.6,.8]})}
/* arm */
const wA=y=>68.8-(y-105.5)*.032,RA=y=>105.5-(y-104.6)*.0246,cut=y=>y<234.6?999:y<249.6?102.3-(y-234.6)*1.087:86;
{const sec=y=>{const w=wA(y),r=RA(y),p=[[36,-w],[36,w]].map(q=>q),xo=z=>Math.min(Math.sqrt(r*r-z*z),cut(y)),o=[];const xf=xo(w);o.push([36,y,w-1],[37,y,w],[xf-2.4,y,w],[xf-.7,y,w-.7]);for(let i=0;i<=44;i++){const z=(w-1.8)*(1-i/22);o.push([xo(z),y,z])}o.push([xf-.7,y,-w+.7],[xf-2.4,y,-w],[37,y,-w],[36,y,-w+1]);return o};
 const a=loft([98,130,160,200,234.6,238,244,249.6,252,266].map(sec),wht,{crease:26});turn.add(a);k.part('panhead',a,{zoom:13,at:[-60*S,100*S,40*S]});
 /* curve from the sloping top into the arm */
 turn.add(loft([-67.6,67.6].map(z=>[[26,112],[26,114.65],[30,114.9],[32.500,115.6],[34.6,117.1],[35.6,119],[36.3,122],[40,122],[40,112]].map(([x,y])=>[x,y,z]).reverse()),wht,{crease:40}));
 /* seams of the outer cover */
 for(const s of [1,-1])tube(turn,[[55,300.6,s*(wA(300)-1)],[55,297,s*wA(297)],[55,200,s*wA(200)],[55,108.6,s*wA(108.6)],[56,106.6,s*wA(106.6)],[58,106.2,s*wA(106.2)],[80,105.6,s*wA(105.6)]],.32,k.mat(groove));
 {const p=[];for(let i=0;i<=30;i++){const z=68*(1-i/15);p.push([Math.sqrt(105.5**2-z*z)+.02,104.9,z])}tube(turn,p,.35,k.mat(groove))}
 /* posts beside the opening under the carrying handle, thin wall towards the camera housing */
 for(const s of [1,-1]){const q=loft([[266,0],[289,0],[293,0],[297,.6],[299.4,3],[300.6,6.5],[301,10]].map(([y,d])=>{const w=wA(y)-d,xi=y<289?36:36+(y-289)*1.62,z1=50-(y>300?3:0),xo=z=>Math.min(Math.sqrt(RA(y)**2-z*z),86);return [[xi,z1],[xi,w-1],[xi+1,w],[xo(w)-2,w],[xo(w)-.4,w-1],[xo((w+z1)/2),(w+z1)/2],[xo(z1)-1.5,z1+.6],[xo(z1)-3,z1]].map(([x,z])=>[x,y,s*z])}),wht,{crease:30});turn.add(q);k.part('panhead',q,{zoom:13,at:[-60*S,100*S,40*S]})}
 put(turn,box(4,23,100.4,wht),38,277.5,0);put(turn,box(.3,23,100,shade),40.2,277.5,0);{const f=box(46,.4,100,shade);put(turn,f,63,266.1,0)}for(const z of [21,-21])put(turn,box(3,3.4,36,shade),41,290.5,z);
 const hs=[];for(let i=0;i<=28;i++){const z=60*(i/14-1),u=Math.min(1,Math.abs(z)/60),xi=85.2-9.9*(z/43.4)**2,xo=100.7-14.3*(z/55)**2,yt=311-7.4*(z/50)**2,yb=298.5-6*(z/46)**2;hs.push([[xi,yb+1],[xi+1,yb],[xo-1.5,yb+.8],[xo,yb+2.4],[xo,yt-5.6],[xo-1.3,yt-3.8],[xi+1.8,yt+.2],[xi,yt-.8]].map(([x,y])=>[x,y,z]))}
 const hd=loft(hs,wht,{crease:34});turn.add(hd);k.part('handle',hd,{n:[.3,1,0],zoom:9,at:[92*S,308*S,0]});
 const f=k.face(turn,'front',86*S,257*S,0);f.rotation.set(0,PI/2,0);for(const z of [-40,39.7])scr(f,z,0,0,3.2,{hex:1,cup:6,h:.7});
 const n=k.face(turn,'rear',36*S,0,0);n.rotation.set(0,-PI/2,0);for(const z of [-52,52]){const g=scr(n,z,133,0,3,{hex:1,cup:5.4,h:.7})}
 const d=cyl(65,3.4,shade);d.rotation.y=-PI/2;put(turn,d,36.4,222,0)}

/* recessed grips at both sides, with the rating labels on the inner wall */
for(const s of [1,-1]){const g=k.face(base,s>0?'front':'rear',s*XW*S,0,0);g.rotation.set(0,s*PI/2,0);const w=box(127,34,.3,shade);put(g,w,0,17.5,0);k.part('handle',w,{n:[0,0,1],zoom:10,az:s*.4});const l=rb(119,29,.25,.8,k.mat('#c9cccb'),0);put(g,l,s*-2,18.3,.3);k.part('rating',l,{n:[0,0,1],zoom:9});
 const u=k.face(base,'bottom',0,37*S,0),e=plate([[s*76,64],[s*85,64],[s*92,54],[s*100,38],[s*105,14],[s*105,-14],[s*100,-38],[s*92,-54],[s*85,-64],[s*76,-64]].map(q=>[q[0],q[1]]),.4,shade,0);if(s<0)e.material.side=T.DoubleSide;u.add(e);k.part('handle',e,{n:[0,0,1],zoom:10});for(const z of [21.7,-22])put(u,cyl(3,.3,nik),s*98.8,z,.4);for(const [z,h] of [[37.7,14],[-38,14]])put(u,rb(10.4,h,.2,1,k.mat('#9ea3a4'),0),s*84.6,z,.4)}
/* ================= camera housing (tilts) ================= */
const head=G(turn,0,222,0),curve=(q,n)=>new T.CatmullRomCurve3(q.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal').getPoints(n).map(p=>[p.x,p.y]);
/* side outline, [z, y] from the tilt axis */
const outl=[...curve([[-88.4,56],[-75,68],[-62,76.500],[-35,85.7],[0,89.2],[35,85.7],[60,77.5],[87.5,63]],36),...[[87,57.5],[85.9,45],[84.7,29.6],[83.6,15],[82.4,0],[81.2,-15],[80,-30.4],[78.8,-45],[76.7,-71]],...curve([[75.5,-73.5],[60,-77.8],[35,-83],[0,-86],[-35,-83],[-51,-79],[-77,-70]],30),...curve([[-79,-67],[-90,-26],[-92.7,15],[-88.8,53]],16)];
{const LX=[[-46.5,9,5],[-46.2,20,2.6],[-45.5,33,1],[-44.4,45,.3],[-42.8,57,0],[-41,67.500,0],[-39.4,75.500,0],[-38,80,0],[-36,83.5,0],[-33,86,0],[-29.6,87,0],[-28,87.3,0],[-16,88.7,0],[-4,89.3,0],[10,88.9,0],[20,87.9,0],[25,86,0],[28,83.5,0],[30.8,78,0],[31.6,74,0],[33,58,0],[34,40,.5],[34.6,22,1.8],[34.9,9,4]],bow=x=>1.6*Math.max(0,((x+4)/42)**2);
 const o=loft(LX.map(([x,Y,d])=>outl.map(([z,y])=>{const v=Math.max(-Y*.97,Math.min(Y,y));z=Math.min(z,82.5+v*.08);return [x,v,z>0?z-d-(z>70?bow(x):0):z+d+(z<-70?bow(x):0)]})),wht,{crease:24,open:([x,y,z])=>z>70&&x>-29.7&&x<30.9&&Math.abs(y+.4)<30.1});head.add(o);k.part('head',o,{zoom:10,at:[-30*S,60*S,30*S],n:[-.5,.6,.6]});
 {const lo=outl.findIndex(([z,y])=>z>79&&y<-30),hi=outl.findIndex(([z,y])=>z>84&&y<30);tube(head,[...outl.slice(lo),...outl.slice(0,hi+1)].map(([z,y])=>[-4.1,y,z]),.35,k.mat('#7b8081'))}
 /* raised ribs near the front edge, top and bottom */
 for(const s of [1,-1]){const y0=s>0?82.6:-80.8;head.add(loft([[-39,4,1.6],[-34.5,4,1.6],[-34,2.6,1.4],[-20,1.4,1],[-4.5,.3,.4]].map(([x,w,h])=>{const z=45,sl=s>0?-.33:.19;return [[z-w,y0-s*2-(-w)*0+sl*(-w)],[z+w,y0-s*2+sl*w],[z+w,y0+s*h+sl*w],[z-w,y0+s*h+sl*(-w)]].map(([a,b])=>[x,b+(x<-37?-s*3:0),a])}),wht,{crease:40}))}
 for(const y of [74,-73])for(const x of [-39.500])put(head,box(4,5,5,wht),x,y,y>0?66:62)}
/* front: black plate, glass and lens. The plate leans 4.6° forward, as drawn. */
const fr=G(head,0,0,82.4);fr.rotation.x=.0803;
{const q=curve([[-41.8,47],[-40.5,53],[-37.5,57],[-32,59.4],[-4,61.6],[23,59.6],[28.5,57.4],[31,53.5],[31.9,47]],30).concat(curve([[32.6,0],[33,-40],[32.2,-53],[29,-61],[22,-65],[-4,-68],[-31,-64.8],[-37,-61.5],[-40,-56],[-41.500,-48],[-43.2,0]],40)).reverse();
 const s=k.shape(q.map(p=>p.map(v=>v*S))),w=new T.Path;[[-29.2,-29.6],[-29.2,28.8],[30.4,28.8],[30.4,-29.6]].forEach(([x,y],i)=>i?w.lineTo(x*S,y*S):w.moveTo(x*S,y*S));w.closePath();s.holes.push(w);const p=k.ext(s,2.2*S,blk,.25*S);put(fr,p,0,0,-1.2);k.part('head',p,{zoom:10});
 for(const y of [28.8,-29.6])put(fr,box(74,.5,.2,dk),-5.3,y,1);put(fr,box(.4,58,.2,dk),-29.2,0,1);
 const wall=k.mat('#121315',{roughness:.7});put(fr,box(62,61,.6,wall),.6,-.4,-26);for(const [x,y,a,b] of [[-29.6,-.4,.8,58.6],[30.8,-.4,.8,58.6],[.6,29.2,60,.8],[.6,-30,60,.8]])put(fr,box(a,b,26,wall),x,y,-13);
 put(fr,frame(56,53,1.4,3,1,k.mat('#1d1f21')),.6,-.4,-5);put(fr,frame(49,46,1.4,3,1,k.mat('#17191b')),.6,-.4,-8);put(fr,frame(43,39,1.4,3,1,k.mat('#1d1f21')),.6,-.6,-11);
 for(const [x,y] of [[-32.8,54],[22.6,54],[-37.2,40.2],[27.2,40.2],[-32.8,-62],[22.6,-62]])scr(fr,x,y,1,2.1,{hex:1,m:k.mat('#2a2c2f',{roughness:.4}),h:.25});scr(fr,8,-54.7,1,3,{m:k.mat('#2a2c2f',{roughness:.4}),h:.8});
 put(fr,rb(14,6.2,4,1.2,k.mat('#202225'),.4),-16.500,-56,.8);
 const gl=box(59.4,58.2,.8,k.mat('#20282b',{transparent:true,opacity:.24,roughness:.05,metalness:.1}));gl.castShadow=false;put(fr,gl,.6,-.4,.1);k.part('protector',gl,{zoom:7,at:[18*S,18*S,S],n:[.2,0,1]});
 /* lens, on the optical axis 5 mm above the tilt axis. How deep it sits is judged by eye from the maker's photo. */
 const g=G(head,0,5,66);put(g,k.tube(19.4*S,19.4*S,17.4*S,16*S,k.mat('#141517',{roughness:.4})),0,0,-8);for(const [r,z] of [[17.4,4],[14,0]])put(g,k.tube(r*S,r*S,(r-3.4)*S,3*S,k.mat('#0a0b0c',{roughness:.3})),0,0,z);put(g,cyl(17.4,.3,'#020304'),0,0,-4);
 const cap=(r,c,h,o)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,...o}));m.castShadow=false;return m};
 put(g,cap(8,'#7a4a86',2.4,{opacity:.6}),0,0,1);put(g,cap(12.500,'#2a7b6d',3.4,{opacity:.5}),0,0,3);put(g,cap(17.2,'#3b4f7c',5,{opacity:.42}),0,0,4.500);k.part('lens',g,{zoom:7,n:[0,0,1]});
 /* tally lamp and microphone, below the wiper */
 const m=new T.MeshBasicMaterial({color:'#2a2c2f',toneMapped:false}),t=new T.Group,c=cyl(1.4,.35,dk);c.material=m;c.userData.ink=1;c.castShadow=false;t.add(ring(1.9,1.4,.3,dk));t.add(c);put(fr,t,-3.9,-62,1);k.part('tally',t,{zoom:4.5});k.screens.push(s=>m.color.set(s.tally=='live'?'#ff2020':'#2a2c2f'));
 const mi=new T.Group;mi.add(cyl(5.4,1.4,k.mat('#232528')));for(const x of [-2.4,0,2.4])put(mi,rb(1.2,6,.15,.6,'#000000',0),x,0,1.4);put(fr,mi,25.6,-50.6,.8);k.part('micin',mi,{zoom:4.5})}
/* wiper: white guard of bent sheet, black slide with the blade */
{const pth=[],P=(x,z,lo,hi)=>pth.push([x,z,lo,hi]),lo=-52.6;P(-75.5,-20.5,-43,3);P(-75.5,-19.500,-47.5,8);P(-75.5,-17,-50.5,10.8);P(-75.5,-12,lo,12.3);P(-75.5,16,lo,12.3);for(let i=1;i<=6;i++){const a=i/6*PI/2;P(-75.5+8*(1-Math.cos(a)),16+8*Math.sin(a),lo,12.3)}
 P(-55,24,lo,12.3);P(-52,24,lo,11.6);P(-50.6,24,lo,10);P(-50,24,lo,8);P(-49.9,24,lo,-23);P(-49.2,24,lo,-27);P(-47.5,24,lo,-30);P(-45,24,lo,-32);P(-41,24,lo,-32.7);for(let i=0;i<=6;i++){const a=i/6*PI/2;P(6+8*Math.sin(a),16+8*Math.cos(a),lo,-32.7)}P(14,4.4,lo,-32.7);P(14.1,4.2,-47.3,-31.6);P(15.2,2.8,-47.3,-31.6);P(27.5,2.8,-47.3,-31.6);P(29.500,2.8,-46.6,-32.4);P(30.7,2.8,-44.6,-34.4);
 const rs=pth.map(([x,z,l,h],i)=>{const a=pth[Math.max(0,i-1)],b=pth[Math.min(pth.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)||1,t=1.6,nx=dz/n*t,nz=-dx/n*t;return [[x,h,z],[x,l,z],[x+nx,l,z+nz],[x+nx,h,z+nz]]}),g=G(fr),w=loft(rs,wht,{crease:35});w.material.side=T.DoubleSide;g.add(w);
 scr(g,21.7,-39.8,2.8,3.4,{cup:3.8,h:1.2});for(const [y,z] of [[-3,-10.7],[-32.7,-10.4]]){const e=G(g,-75.5,y,z);e.rotation.y=-PI/2;scr(e,0,0,0,3.4,{h:2.6})}
 const u=G(g);put(u,box(25,1.6,17,blk),-61,4.6,-14);put(u,box(25,1.6,17,blk),-61,-34.8,-14);put(u,box(1.6,40,17,blk),-49.3,-15,-14);
 k.part('wiper',g,{zoom:8,az:-.4,at:[-60*S,-42*S,24*S],n:[-.3,0,1]});
 const sl=G(fr),v=new T.Group;sl.add(v);put(v,box(18,44,3,k.mat('#17181a')),-53,-9.5,16.5);put(v,box(12,38,8,dk),-55,-9.5,8);for(const y of [6,-24])put(v,box(26,6,4,k.mat('#202225')),-48,y,12.5);for(const y of [7,-3,-19,-28])scr(v,-56,y,19.4,2.1,{h:1.2});
 put(v,frame(10.4,46.4,9,1.9,.8,k.mat('#191b1d')),-38.300,-9.6,4);put(v,box(6.4,41,4,dk),-38.3,-9.6,5);put(v,box(1.2,45,3.4,k.mat('#050505')),-38.300,-9.6,1);for(const z of [6,8.2,10.4])put(v,frame(11,47,.7,.8,.8,k.mat('#33363a')),-38.3,-9.6,z);
 k.part('wiper',v,{zoom:8});
 /* one wipe, to and fro. The travel was judged from the maker's photo of the moving wiper. */
 k.screens.push(s=>{v.position.x=65*S*(s.wipe||0)})}
/* the practice page moves the camera */
k.screens.push(s=>{turn.rotation.y=(s.pan||0)*PI/180;head.rotation.x=-(s.tilt||0)*PI/180});
};
