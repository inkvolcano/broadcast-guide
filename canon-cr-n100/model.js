/* Canon CR-N100: 3D model. All sizes below are in mm, measured from the dimension drawing in the installation guide (PDF page 4).
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). Origin: pan axis, 137.25 mm above the table surface of the base. Front is +z, rear is -z, up is +y. */
window.CRN100_BUILD=k=>{
const T=k.T,S=.04,PI=Math.PI,H0=137.25,sc=k.scene;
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
const rrs=(w,h,r)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=8;i++){const t=(q+i/8)*PI/2;p.push([a*(w/2-r)+r*Math.cos(t),b*(h/2-r)+r*Math.sin(t)])}});return p};
const cone=y=>77-.041*y,wR=y=>74.5-.04*y,cam=G(sc,0,-H0,0);                    /* base radius and rear half width at height y */

/* ================= base ================= */
const base=G(cam),ZP=-81.9;
const sec=(y,o=0)=>{const R=cone(y)-o,xn=Math.sqrt(R*R-28.4*28.4),a0=Math.atan2(28.4,xn),p=[];for(let i=0;i<=64;i++){const a=-a0+(PI+2*a0)*i/64;p.push([R*Math.cos(a),y,R*Math.sin(a)])}
 const w=wR(y)-o;p.push([-w-1.7,y,-37.2],[-w,y,-80.6+o],[w,y,-80.6+o],[w+1.7,y,-37.2]);return p};
const body=loft([sec(0,.9),...[.9,10,20,30,38,43].map(y=>sec(y)),sec(43.7,.5)],blk,{crease:28});base.add(body);k.part('base',body,{zoom:10,at:[-70*S,20*S,25*S]});
base.add(put(base,(()=>{const c=cyl(71.5,1.8,dk);c.rotation.x=-PI/2;return c})(),0,43.7,0));
/* raised rear edge: it climbs from 44 mm beside the rotating part to 50 mm above the rear panel */
const Tp=x=>{const a=Math.abs(x);return a<32?50:a<45.5?50-(a-32)/13.5:a<61?49-3*(a-45.5)/15.5:Math.max(43.7,46-(a-61)*.19)},zr=x=>-87.4+5.7*(x/72)**2;
{const rs=[];for(let i=0;i<=60;i++){const x=-73+146*i/60,zi=Math.abs(x)<75.6?-Math.sqrt(75.6**2-x*x):0,z0=Math.min(zi,-26),t=Tp(x),h=z=>43.6+(t-43.6)*Math.max(0,Math.min(1,(-z-38)/34)),q=[[z0,40],[z0,h(z0)]];for(let j=1;j<=5;j++){const z=z0+(zr(x)+1.2-z0)*j/5;q.push([z,h(z)])}q.push([zr(x)+.3,t-.4],[zr(x),t-1.2],[zr(x)+.2,t-2.6],[-81.6,t-3.6],[-79,40]);rs.push(q.map(([z,y])=>[x,y,z]))}
 const v=loft(rs,blk,{c0:0,c1:0,crease:30});base.add(v);k.part('base',v,{zoom:10,at:[-70*S,20*S,25*S]})}
/* side edges of the rear panel */
for(const s of [1,-1])base.add(loft([0,10,20,30,40,44.2].map(y=>{const w=wR(y);return [[w,y,-79],[w,y,-82.6],[w-.8,y,-83.3],[w-2.6,y,-83.2],[w-3.1,y,-82.2],[w-3.1,y,-79]].map(([a,b,c])=>[s*a,b,c])}),blk,{crease:35}));
/* curved parts on the front: hw(y) = half width at height y */
const patch=(y0,y1,hw,off,m,rows=6,cols=40)=>{const v=[],id=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const y=y0+(y1-y0)*j/rows,x=(i/cols*2-1)*hw(y),R=cone(y)+off;v.push(x*S,y*S,Math.sqrt(R*R-x*x)*S)}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+cols+1;id.push(a,a+1,b+1,a,b+1,b)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();return k.mesh(g,m)};
const onCone=(x,y,off=.3)=>{const R=cone(y)+off,g=G(base,x,y,Math.sqrt(R*R-x*x));g.rotation.order='YXZ';g.rotation.y=Math.asin(x/R);g.rotation.x=-Math.atan2(1.8,43.75);return g};
{const hw=y=>y>35?48.6+(y-35)*.3:48.6-(5-Math.sqrt(Math.max(0,25-(35-y)**2)));base.add(patch(29.4,43.6,y=>hw(Math.max(30,y))+.6,.12,dk,14));
 const s=patch(30,43.5,hw,.3,gls,14);base.add(s);k.part('irfront',s,{zoom:8,el:.1,az:-.35});
 base.add(patch(3.2,30,()=>28.5,.13,dk));const lp=patch(3.75,29.5,()=>27.9,.45,k.mat('#1a1b1d',{roughness:.55}),8);base.add(lp);k.part('logo',lp,{zoom:7,el:.05});
 const g=onCone(0,9,.6);put(g,frame(10,6,.1,.35,1.2,nik),0,0,-.03);put(g,txt('4K',3.6),0,0,.1)}
/* POWER and STATUS lamps. They follow the practice settings page. */
const lampAt=(id,x,n,col)=>{const g=onCone(x,36,.35),m=new T.MeshBasicMaterial({color:'#303335',toneMapped:false}),a=G(g);a.add(rb(6.2,3.1,.25,1.5,k.mat('#3a3d40'),0));const q=rb(5.2,2.1,.4,1,dk,0);q.material=m;q.castShadow=false;a.add(q);q.userData.ink=1;k.part(id,a,{zoom:5,el:.05,az:-.15});put(g,txt(n,2.5),0,4,.15);k.screens.push(s=>m.color.set(col(s)))};
lampAt('power',-14,'POWER',s=>s.lamps===false?'#303335':s.on===false?'#ff8a1e':'#35d25a');lampAt('status',14,'STATUS',s=>s.on===false&&s.lamps!==false?'#ff8a1e':'#303335');

/* ================= rear panel, positions measured from the terminal drawing (installation guide page 2) ================= */
const rf=k.face(base,'right',0,0,ZP*S);rf.rotation.set(0,PI,0);
const X=p=>(p-977)/12.26,Y=p=>(860-p)/12.26,R=(o,x,y,z=0)=>put(rf,o,X(x),Y(y),z),L=(s,x,y,h=2.5,o)=>R(txt(s,h,o),x,y,.12);
{const q=[[105,852],[112,640],[126,450],[140,370],[180,335],[300,312],[440,297],[560,292],[1400,292],[1540,298],[1650,312],[1780,337],[1822,372],[1835,450],[1845,640],[1850,852]].map(([x,y])=>[X(x),Y(y)]);const p=plate(q,1.2,pan,.2);p.position.z=-1.2*S;rf.add(p);k.part('panel',p,{zoom:10})}
const scr=(x,y,r=2.2,tab)=>{const g=G(rf,X(x),Y(y),.05);if(tab)g.add(rb(r*3.1,r*3.1,.25,1.2,nik,0));g.add(ring(r*1.25,r,.3,nik));g.add(cyl(r,.6,k.mat('#4a4d50',{metalness:.6,roughness:.4})));for(const a of [0,PI/2]){const c=box(r*1.05,r*.3,.1,'#000000');c.rotation.z=a;put(g,c,0,0,.62)}return g};
/* the two rounded plates at the sides, with a hole and a screw */
for(const x of [186,1767]){R(ring(1,.7,.1,blk),x,710,.3);const o=rb(5.4,12.6,.25,2.6,blk,.05);R(o,x,728);R(cyl(1,.12,'#000000'),x,710,.25);scr(x,771,1.6).position.z=.25*S}
R(cyl(1.5,.1,dk),167,483);
/* bracket that stands out at the top */
{const g=new T.Group;g.add(plate([[-8.6,3.4],[-8.6,-3],[8.6,-3],[8.6,-1.2],[-4,3.4]],.5,dk,0));put(g,box(15,1.2,11,blk),.2,-2.4,0);put(g,box(1.2,5.5,11,blk),7.8,.3,0);R(g,1682,337);k.part('panel',g,{zoom:10})}
/* network sockets, tab side up as in the drawing */
const rj=(w,h,leds)=>{const g=new T.Group;g.add(frame(w,h,1.4,1.5,.8,met));g.add(put(g,box(w-3,h-3,.2,'#050505'),0,0,.15));const q=[[-6,-4.6],[6,-4.6],[6,1.4],[3.2,1.4],[3.2,3.4],[1.9,3.4],[1.9,4.9],[-1.9,4.9],[-1.9,3.4],[-3.2,3.4],[-3.2,1.4],[-6,1.4]];const f=k.shape([[-w/2+1.4,-h/2+1.4],[w/2-1.4,-h/2+1.4],[w/2-1.4,h/2-1.4],[-w/2+1.4,h/2-1.4]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.3);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);if(leds)for(const s of [-1,1])put(g,box(2.6,1.5,.3,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.4,h/2-2.7,1);return g};
{const g=rj(19.7,15.9,1);R(g,391,458);k.part('lan',g,{});L('LAN',459,332);const c=212,s=q=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),.35,.1);for(const [a,b] of [[c,395],[c-26,441],[c+26,441]])s([[a-16,b-10],[a+16,b-10],[a+16,b+10],[a-16,b+10],[a-16,b-10]]);s([[c,405],[c,418]]);s([[c-46,418],[c+46,418]]);for(const o of [-26,26])s([[c+o,418],[c+o,431]])}
{const g=rj(17.9,16.2);R(g,512,697);k.part('rs422',g,{});L('RS-422',516,823,2.1)}
/* USB-C, HDMI */
{const g=new T.Group;g.add(rb(10.4,4.4,.3,2.1,nik,0));put(g,k.ext((()=>{const a=k.shape(rrs(8.8,3,1.45).map(p=>p.map(v=>v*S))),h=new T.Path;rrs(7.8,2,.95).reverse().forEach(([x,y],i)=>i?h.lineTo(x*S,y*S):h.moveTo(x*S,y*S));h.closePath();a.holes.push(h);return a})(),.8*S,met,0),0,0,.2);put(g,rb(7.8,2,.12,.9,'#000000',0),0,0,.3);put(g,rb(6.4,.8,.5,.3,k.mat('#25272a'),0),0,0,.35);R(g,602,523);k.part('usbc',g,{zoom:6});L('USB',605,459)}
{const hd=(w,h,e)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2+e],[w/2-e*.7,-h/2+e*.75],[w/2-e*1.3,-h/2],[-w/2+e*1.3,-h/2],[-w/2+e*.7,-h/2+e*.75],[-w/2,-h/2+e]],g=new T.Group;g.add(plate(hd(17,7.6,2.2),1,met));put(g,plate(hd(15,5.6,1.8),.1,'#000000',0),0,0,1);put(g,box(10.8,1.1,.6,k.mat('#2b2d2f')),0,.1,1);for(let i=0;i<10;i++)put(g,box(.5,.2,.1,gold),-4.5+i,-.45,1.55);R(g,1449,501);k.part('hdmi',g,{});L('HDMI',1370,322);L('OUT',1359,362);scr(1449,390,3)}
/* seams between the plates, and the printed warning not to plug a PoE cable into RS-422 */
{const D=(dx,dy)=>[X(dx*1.05-43),Y(dy*1.05-11)],sm=(q)=>{for(let i=1;i<q.length;i++){const a=D(...q[i-1]),b=D(...q[i]),l=Math.hypot(b[0]-a[0],b[1]-a[1])+.3,o=new T.Mesh(new T.PlaneGeometry(l*S,.4*S),new T.MeshBasicMaterial({color:'#050505'}));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(rf,o,(a[0]+b[0])/2,(a[1]+b[1])/2,.05)}},w=(q,t=.35)=>line(rf,q.map(p=>D(...p)),t,.1);
 sm([[1533,300],[1534,365],[1546,378],[1768,378],[1780,540],[1720,546],[1692,558],[1674,585],[1670,795],[1384,795],[1367,803],[1366,820],[285,820],[275,808],[273,672],[262,642],[235,630],[163,630]]);
 w([[650,554],[920,554],[930,564],[930,647],[920,657],[650,657],[640,647],[640,564],[650,554]]);w([[649,605],[694,588],[694,600],[703,600],[703,611],[694,611],[694,623],[649,605]]);
 const c=[];for(let i=0;i<=24;i++)c.push([745+40*Math.cos(i*PI/12),605+40*Math.sin(i*PI/12)]);w(c,.5);w([[717,577],[773,633]],.5);w([[717,600],[736,600],[736,611],[717,611],[717,600]]);w([[752,600],[775,600],[775,611],[752,611],[752,600]]);w([[791,600],[802,600],[802,611],[791,611],[791,600]]);
 w([[801,622],[838,612],[850,628],[850,650],[806,640],[801,622]]);w([[838,612],[862,624],[884,625],[926,628]]);w([[850,648],[884,640],[926,642]]);const e=[];for(let i=0;i<=16;i++)e.push([850+24*Math.cos(i*PI/8),604+13*Math.sin(i*PI/8)]);w(e);
 const t=D(889,576);put(rf,txt('PoE',2.4),t[0],t[1],.12)}
/* reset, service switches, receiver window */
{const g=new T.Group;g.add(ring(2.2,1.6,.4,nik));g.add(cyl(1.6,.12,'#000000'));R(g,851,730,.05);k.part('reset',g,{});L('RESET',869,786)}
{const g=new T.Group;g.add(rb(12,7.3,.4,1.4,nik,0));put(g,rb(10.6,5.9,.1,1,'#060606',0),0,0,.4);[676,707,739,770].forEach(x=>{const u=(x-723)/12.26;put(g,box(1.1,2.6,.2,k.mat('#33373a')),u,.3,.45);put(g,box(1,1.2,.5,k.mat('#eceeed')),u,1,.5)});R(g,723,735);k.part('service',g,{zoom:6});L('SERVICE',723,809)}
{const w=rb(11.5,11.6,.3,1,gls,.05);R(w,1436,714,.02);k.part('irrear',w,{})}
/* cable clamp, ground, DC */
{const g=new T.Group;put(g,cyl(3,.4,nik),-.3,.05,0);put(g,box(3.4,3,2.4,blk),-.6,0,0);const c=(w,h,x,y)=>put(g,box(w,h,9,blk),x,y,2.2);c(15.9,1,0,2.15);c(15.9,1,0,-2.15);c(1,5.3,7.45,0);c(1,5.3,-7.45,0);put(g,box(15.9,5.3,1,blk),0,0,10.3);put(g,box(1.2,2,1.6,dk),8.2,0,9.4);R(g,222,592);k.part('clamp',g,{})}
{const g=new T.Group;g.add(cyl(2.9,1.1,met));for(const a of [0,PI/2]){const c=box(2.9,.8,.3,'#33383a');c.rotation.z=a;put(g,c,0,0,1)}R(g,1767,612);k.part('gnd',g,{});L('GND',1766,532);const s=q=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),.35,.1);s([[1692,508],[1692,536]]);const a=[];for(let i=0;i<=10;i++){const t=PI+PI*i/10;a.push([1692+30*Math.cos(t),549+26*Math.sin(t)])}s(a.filter((_,i)=>i<5));s(a.filter((_,i)=>i>5));s([[1676,536],[1708,536]]);s([[1682,543],[1702,543]]);s([[1688,550],[1696,550]])}
{const g=new T.Group;g.add(ring(5,3.7,.9,nik));g.add(cyl(3.7,.15,'#000000'));g.add(ring(3.4,3,.4,dk));g.add(cyl(1.1,1,gold));R(g,315,700,.05);k.part('dcin',g,{});L('DC IN 24V',326,823,2.1);const c=322,y=787,s=q=>line(rf,q.map(([a,b])=>[X(a),Y(b)]),.35,.1);for(const x of [271,372]){R(ring(1.15,.85,.05,ink),x,y,.08);s([[x-6,y],[x+6,y]])}s([[372,y-6],[372,y+6]]);s([[292,y],[307,y]]);s([[c,y],[352,y]]);R(ring(1.25,.85,.05,ink),c,y,.08);R(cyl(.5,.06,ink),c,y,.08)}
/* exhaust: round grille with six rows of slots */
{const g=new T.Group,Ro=14.8,Ri=7.2,ys=[[396,440],[463,500],[524,562],[585,622],[647,684],[707,752]];for(const [a,b] of ys)for(const s of [1,-1]){const y0=(573-b)/12.26,y1=(573-a)/12.26,o=[],n=[];for(let i=0;i<=8;i++){const y=y0+(y1-y0)*i/8;o.push([s*Math.sqrt(Math.max(1,Ro*Ro-y*y)),y]);n.push([s*Math.max(1,Math.sqrt(Math.max(0,Ri*Ri-y*y))),y])}const q=[...o,...n.reverse()].map(p=>p.map(v=>v*S));if(s<0)q.reverse();const h=k.ext(k.shape(q),.08*S,k.mat('#000000',{roughness:1}),0);g.add(h)}
 g.add(put(g,cyl(6.4,.05,pan),0,0,0));R(g,1130,573,.05);k.part('exhaust',g,{zoom:7});L('EXHAUST VENT',1130,332);for(const x of [983,1277])for(const y of [427,721])scr(x,y,2.5)}
{const g=new T.Group;g.add(cyl(4.9,.8,met));g.add(ring(4.2,1.8,3,met));for(let i=0;i<24;i++){const a=i/24*2*PI,b=box(.4,.7,2.8,nik);b.rotation.z=a;put(g,b,Math.cos(a)*4.2,Math.sin(a)*4.2,1.5)}g.add(put(g,cyl(1.8,.2,'#000000'),0,0,1));R(g,1632,742);k.part('mic',g,{});L('MIC',1633,656)}
/* lug for the ceiling plate screw */
{const q=[[-71.5,-80],[-66,-92.6],[-62.5,-94.6],[-46,-94.6],[-41.5,-92.6],[-37.5,-80]],p=plate(q.map(([x,z])=>[x,-z]),1.2,nik,.15);p.rotation.x=-PI/2;const g=G(base);put(g,p,0,.1,0);const h=rb(6.6,3.6,.1,1.8,'#000000',0);h.rotation.set(-PI/2,0,.45);put(g,h,-45.5,1.35,-89.3);k.part('lug',g,{n:[0,.5,-1],zoom:7})}

/* ================= underside ================= */
const bf=k.face(base,'bottom',0,0,0);
/* places worked out from the angled drawings of step 7 and the parts page of the installation guide, with the four feet as fixed points */
{const p=k.ext(k.shape(sec(0,2).map(q=>[q[0]*S,q[2]*S])),.4*S,k.mat('#232527',{roughness:.7}),0),sunk=k.mat('#17191a',{roughness:.8});bf.add(p);
 const pl=(q,h,m,z=.4)=>put(bf,plate(q,h,m,0),0,0,z),smooth=q=>new T.CatmullRomCurve3(q.map(p=>new T.Vector3(p[0],p[1],0)),true,'catmullrom',.3).getPoints(90).map(p=>[p.x,p.y]),hole=(x,z,r,m=dk,h=.8)=>put(bf,cyl(r,.2,m),x,z,h);
 pl(smooth([[34.9,34.2],[53.5,9.3],[48.6,-15.9],[38.5,-21.5],[18.7,-12.6],[13.2,8.3],[-3.8,16],[-18.1,14],[-25.4,6.6],[-18.3,-15.3],[-35.1,-21.1],[-49.1,-14.2],[-51.1,3.8],[-47.3,54.6],[-31,68.9],[.8,68.5],[12.4,61.1],[19.4,45.6]]),.2,sunk);
 pl(smooth([[43.6,-25.8],[41.1,-37.1],[19.7,-49.8],[-12.6,-52.5],[-31.6,-45.8],[-34.3,-37.7],[-28,-36.9],[-4.3,-42],[17.8,-32.9],[30,-20]]),.2,sunk);
 pl([[6.2,56.8],[-1.3,35.1],[-33,31.6],[-41.5,47.2],[-19.3,58.5]],.15,k.mat('#0e0f10'),.62);
 pl([[22.1,12.6],[16.2,5.8],[9.6,20.3],[17,26]],.15,dk,.62);pl([[-31.6,9.6],[-29.1,-8.7],[-36.4,-10.2],[-38.4,2.3]],.15,dk,.62);pl([[37.2,.3],[38.4,-7.3],[22,-4]],.15,dk,.62);
 for(const [x,z] of [[1.8,49.5],[1.1,64.6],[-41.7,53],[-41.8,28.5]])hole(x,z,1.3,nik,.62);
 for(const [x,z] of [[39.1,48.5],[-60,.7]]){hole(x,z,6.4,sunk,.4)}
 for(const [x,z,a] of [[61.7,-24.7,0],[50.2,39,.9],[-55.3,37.4,-.9],[-66.9,-25.1,0],[-67.1,-68.1,.3],[62.1,-69.7,-.3]]){const o=rb(8.5,5,.12,2.4,sunk,0);o.rotation.z=a;put(bf,o,x,z,.4);hole(x-1.6*Math.cos(a),z-1.6*Math.sin(a),1.4,nik,.5);hole(x+2*Math.cos(a),z+2*Math.sin(a),.8,dk,.5)}
 const g=G(bf,-4,-2,0);g.add(put(g,cyl(12,.7,blk),0,0,.4));put(g,cyl(4.6,.4,nik),0,0,1);put(g,cyl(3.18,.1,'#000000'),0,0,1.4);for(const a of [.5,2.4,4.6])put(g,cyl(1.2,.15,nik),Math.cos(a)*8.6,Math.sin(a)*8.6,1.05);k.part('tripod',g,{zoom:8,el:-.15,at:[0,0,S]});
 const lm=k.mat('#c9cccb');for(const q of [[[-17.8,-15],[19.8,-17.5],[18.3,-30.4],[-21,-32]],[[-58.7,-52],[-58.7,-65],[14.2,-74.5],[17.1,-63.6],[-20,-60],[-44.4,-48]]])k.part('rating',pl(q,.12,lm,.62),{zoom:8,el:-.15})}
const feet=G(base);for(const [x,z] of [[57.3,24.5],[-57.3,24.5],[65.3,-55.7],[-65.3,-55.7]]){const g=G(feet,x,0,z);g.rotation.x=PI/2;g.add(cyl(4,1.2,k.mat('#0f1011',{roughness:.95})));k.part('feet',g,{zoom:8,el:.1})}
k.extra('plate',feet,true);
/* ceiling plate (accessory), from the dimension drawing. PX, PY: millimetres from the centre. */
{const pl=G(base),q=[],PX=p=>(p-774)/6.588,PY=p=>(830-p)/6.588;for(let i=0;i<=60;i++){const a=-.379+(PI+.758)*i/60;q.push([76.5*Math.cos(a),76.5*Math.sin(a)])}
 for(const [x,y] of [[276,1068],[287,1370],[291,1374],[308,1374],[312,1370],[312,1348],[325,1348],[326,1386],[342,1425],[358,1443],[383,1451],[557,1451],[582,1443],[598,1423],[609,1395],[609,1348],[622,1348],[622,1370],[627,1374],[1258,1374],[1262,1370],[1272,1068]])q.push([PX(x),PY(y)]);
 const p=plate(q,1.2,k.mat('#8d9395',{metalness:.7,roughness:.45}),.15);p.rotation.x=PI/2;pl.add(p);const f=G(pl,0,-1.2,0),bl='#141516',mt=k.mat('#7f8587',{metalness:.7,roughness:.45});f.rotation.x=PI/2;const at2=(o,x,y,z=0,a=0)=>{o.rotation.z=a;return put(f,o,PX(x),PY(y),z)};
 for(const [x,y,a] of [[622,555,0],[926,555,0],[622,1106,0],[926,1106,PI/2]])at2(rb(4.5,8.5,.12,2.2,'#000000',0),x,y,0,a);at2(cyl(2.5,.13,'#000000'),774,830);at2(cyl(2.5,.13,'#000000'),557,1405);for(const [x,y] of [[788,484],[474,1417]]){at2(ring(2,1.5,.2,mt),x,y);at2(cyl(1.5,.13,'#000000'),x,y)}
 at2(rb(28,33.6,.1,1,mt,0),760,551);at2(rb(20.5,26.5,.12,4,bl,0),779,542);at2(rb(8,19,.9,1.5,mt,.1),789,575);at2(rb(17.3,2.5,1.1,.6,mt,.1),799,591);
 for(const [x,y,s] of [[574,774,1],[980,793,-1]]){at2(rb(18.5,15,.1,1,mt,0),x,y,0,-.23*s);at2(rb(5,10,.13,.6,bl,0),x+14*s,y+4,0,-.23*s);at2(rb(1.8,9,.8,.4,mt,.1),x+34*s,y+10,0,-.23*s)}
 for(const [x,y,a] of [[391,784,0],[1044,513,.785],[972,1208,-1.13]]){const g=G(f,PX(x),PY(y),0);g.rotation.z=a;g.add(rb(8,16,.08,.4,mt,0));for(const s of [-1,1])put(g,rb(1.9,16.8,.12,.9,'#000000',0),s*4.05,0,0);for(let i=-3;i<=3;i++)put(g,box(6,.25,.1,bl),0,i*2.1,.05)}
 f.add(plate([[365,636],[408,634],[389,674]].map(([x,y])=>[PX(x),PY(y)]).reverse(),.13,k.mat(bl),0));{const s=rb(5.5,2.2,.13,1,'#000000',0);at2(s,331,622,0,-.4)}
 k.part('ceil',pl,{n:[0,-1,0],zoom:14});k.extra('plate',pl)}

/* ================= rotating part (pan) ================= */
const turn=G(cam),Zf=[[45.5,74.75],[54,74.25],[69.25,62.5]],Zb=[[45.5,74.75],[50,74.4],[77,70],[78,64.5],[83,62]],Ro=[[45.5,74.75],[140,70],[148,68.5],[155.5,64.75],[166.75,54.75],[176.5,44.75],[177.4,42.5]];
/* round section at height y, flattened towards front and rear */
const disc=(y,o=0,back)=>{const R=at(Ro,y)-o,F=Math.min(at(Zf,y)-o,R),B=Math.min(at(Zb,y)-o,R),am=56*PI/180,w=9*PI/180,p=[],n=88;for(let i=0;i<n;i++){const a=2*PI*i/n,f=Math.cos(a)>0,d=Math.min(a,2*PI-a),e=f?d:PI-d,t=Math.max(0,Math.min(1,(e-am+w)/(2*w))),Z=f?F:B,r=Z+(R-Z)*t*t*(3-2*t);p.push([r*Math.sin(a),y,r*Math.cos(a)])}return p};
{const l=loft([disc(45.5,.5),...[46,50,54,57,60,63,66,68.6].map(y=>disc(y)),disc(69.25,.7)],blk,{crease:27});turn.add(l);k.part('yoke',l,{zoom:11,at:[0,60*S,68*S]});
 /* higher step behind the head */
 const st=(y,z0,o=0)=>{const R=Math.min(at(Ro,y)-o),B=at(Zb,y)-o,p=[],x1=Math.sqrt(Math.max(1,R*R-z0*z0));for(let i=0;i<=24;i++){const x=x1*(1-2*i/24);p.push([x,y,-Math.min(B,Math.sqrt(R*R-x*x))])}p.push([-x1,y,-z0],[x1,y,-z0]);return p.reverse()};
 const t=loft([st(69,38),st(76.8,38),st(77.2,38),st(78.6,38)],blk,{crease:24}),u=loft([st(78,43),st(82.5,43.6),st(83,44.2,.5)],blk,{crease:24});turn.add(t);turn.add(u);k.part('yoke',t,{zoom:11,at:[0,60*S,68*S]});k.part('yoke',u,{zoom:11,at:[0,60*S,68*S]});
 for(const x of [-34.8,34.8]){const g=G(turn,x,82.9,-46.6);g.rotation.x=-PI/2;g.add(ring(2.3,1.6,.35,nik));g.add(cyl(1.6,.3,k.mat('#4a4d50')));for(const a of [0,PI/2]){const c=box(1.7,.5,.1,'#000000');c.rotation.z=a;put(g,c,0,0,.3)}}}
/* floor between the arms */
{const p=rb(69,86,.5,6,k.mat('#131416',{roughness:.9,metalness:0}),.1);p.rotation.x=-PI/2;put(turn,p,0,69.1,7)}
/* two arms: the outside follows the round body, front and rear are cut to the side profile */
const Af=[[68.5,56],[69.6,51],[71,47.5],[74,45],[79,43.2],[97.75,41.7],[137.75,38],[166,35.3],[169,35],[172,33],[174.5,29.5],[176.3,25],[177.4,20]],Ab=[[68.5,60],[82.6,58],[83.2,50.7],[84.5,47],[87,44],[91.5,42],[137.75,38],[166,35.5],[169,35.2],[172,33],[174.5,29.5],[176.3,25],[177.4,20]];
for(const s of [1,-1]){const sect=y=>{const r=at(Ro,y),xi=35.1+(y-69)*.0245+Math.max(0,y-176.4)*1.2,mx=Math.sqrt(Math.max(1,r*r-(xi+2.2)**2)),F=Math.min(at(Af,y),mx),B=Math.min(at(Ab,y),mx),p=[],N=26,rd=1.4;
  for(let i=0;i<=N;i++){const z=-B+rd+(F+B-2*rd)*i/N;p.push([Math.sqrt(r*r-z*z),z])}p.push([Math.sqrt(r*r-F*F)-.9,F],[xi+1,F],[xi,F-1],[xi,-B+1],[xi+1,-B],[Math.sqrt(r*r-B*B)-.9,-B]);return p.map(([x,z])=>[s*x,y,z])};
 const a=loft([68.5,69.6,71,74,79,82.6,83.2,84.5,87,91.5,97.75,110,123,137.75,148,155.5,161,166,169,172,174.5,176.3,177.4].map(sect),blk,{crease:26});turn.add(a);k.part('yoke',a,{zoom:11});
 const f=k.face(turn,s>0?'front':'rear',s*37.2*S,H0*S,0);f.add(cyl(24,1,dk))}

/* ================= camera head (tilt) ================= */
const head=G(turn,0,H0,0),rr=(w,h,r,z,n=8)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t),0])}});return p.map(q=>[q[0],q[1],typeof z=='function'?z(q[0],q[1]):z])};
{const bd=loft([rr(27,31.4,6,x=>-48.6+1.9*(x/28)**2),rr(28.4,32.6,7,x=>-48+1.9*(x/28)**2),rr(35,39.2,11.4,-38.8),rr(35.6,40,12,-37),rr(35.6,40,12,49.4)],blk,{crease:18});head.add(bd);k.part('head',bd,{zoom:9,at:[0,40*S,0]});
 for(const s of [1,-1]){put(head,box(.2,.4,86,dk),s*35.6,0,6);const f=k.face(head,s>0?'rear':'front',s*35.5*S,0,0);f.add(rb(50,50,1.4,12,dk,.4))}put(head,box(54,.4,.2,dk),0,0,-48.4);put(head,rb(70,79,.8,12,dk,0),0,0,49)}
/* front frame with raised lips at top and bottom */
{const zf=(x,y)=>{const l=Math.max(0,Math.min(1,(Math.abs(y)-25)/9)),m=66.25-1.2*(x/35)**2,c=70.4-5*(x/34)**2;return m+Math.max(0,c-m)*l*l*(3-2*l)};
 const out=loft([rr(35.6,40.1,12,x=>50.1-.6*(x/35)**2),rr(35.7,40.2,12,54),rr(35.4,40,12,(x,y)=>zf(x,y)-1.3),rr(34.3,38.9,11,zf),rr(30,31.4,7,(x,y)=>zf(x,y)-1.4),rr(29,30,6,(x,y)=>zf(x,y)-3),rr(28.7,29.8,5.6,57)],k.mat('#1a1b1d',{roughness:.5}),{c0:0,c1:0,crease:30});head.add(out);k.part('hood',out,{zoom:7});
 put(head,rb(58,60,1,5.6,dk,0),0,0,56);for(let r=29.4;r<40;r+=1.15)for(let q=0;q<4;q++){const a=Math.acos(Math.min(1,28.4/r)),b=Math.asin(Math.min(1,29.4/r));if(b-a<.04)continue;const pts=[],sx=q&1?-1:1,sy=q&2?-1:1;for(let i=0;i<=8;i++){const t=a+(b-a)*i/8;pts.push(new T.Vector3(sx*r*Math.cos(t)*S,sy*r*Math.sin(t)*S,0))}if(pts[0].distanceTo(pts[8])<.02)continue;put(head,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),10,.36*S,5),k.mat('#25272a',{roughness:.55})),0,0,57.1)}}
/* lens. The drawing gives the rings; how deep they sit is judged by eye from the maker's photo. */
{const g=G(head,0,0,57);g.add(ring(28.7,27.3,3,k.mat('#141517',{roughness:.45})));put(g,k.tube(27.3*S,27.3*S,19.2*S,2.2*S,k.mat('#0f1011',{roughness:.4})));put(g,k.tube(19.2*S,19.2*S,18.4*S,3*S,k.mat('#1b1d1f',{roughness:.35})));
 for(const [r,z] of [[18.4,-1],[15,-4.5],[11.5,-8]])put(g,k.tube(r*S,r*S,(r-3.4)*S,3*S,k.mat('#0a0b0c',{roughness:.3})),0,0,z);put(g,cyl(18.4,.3,'#020304'),0,0,-10);
 const cap=(r,c,h,o)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,...o}));m.castShadow=false;return m};
 put(g,cap(8.5,'#7a4a86',2.5,{opacity:.55}),0,0,-5);put(g,cap(13,'#2a6b77',3.4,{opacity:.45}),0,0,-3);put(g,cap(18.3,'#1a5560',5,{opacity:.42}),0,0,-1.6);
 put(g,rb(10.2,5.7,.35,.7,k.mat('#26292b',{roughness:.2}),0),0,-24.4,2.1);for(const x of [.9,3])put(g,cyl(.6,.1,'#5b6265'),x,-24.4,2.45);
 const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#c9cecd';x.font='600 46px "Barlow Semi Condensed",Barlow,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';const arc=(s,mid,rad,dir)=>{const ws=[...s].map(q=>x.measureText(q).width+5),tot=ws.reduce((a,b)=>a+b)/rad;let a=mid-dir*tot/2;[...s].forEach((q,i)=>{a+=dir*ws[i]/2/rad;x.save();x.translate(512+Math.cos(a)*rad,512+Math.sin(a)*rad);x.rotate(a+(dir>0?PI/2:-PI/2));x.fillText(q,0,0);x.restore();a+=dir*ws[i]/2/rad})};
 arc('CANON 4K VIDEO LENS',-PI/2,440,1);arc('20x OPTICAL ZOOM',PI*.8,440,-1);arc('3.67-73.4mm 1:1.8-2.8',PI*.2,440,-1);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(54*S,54*S),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;put(g,m,0,0,2.3);k.part('lens',g,{zoom:6,el:.05,az:-.1})}
/* one tally lamp in the top edge of the front frame */
{const tal=new T.MeshStandardMaterial({color:'#e8ebea',roughness:.35}),g=G(head);k.screens.push(s=>{const c=s.tally=='live'?'#ff1f1f':s.tally=='ready'?'#22d04a':null;tal.color.set(c||'#e8ebea');tal.toneMapped=!c});
 g.add(loft([rr(8.7,1.6,.6,48.4),rr(8.7,1.6,.6,70.2)].map(r=>r.map(p=>[p[0],p[1]+38.9,p[2]])),dk));
 const f=loft([[7.2,48.8],[7.4,62],[6.6,69.6],[6.3,70.7]].map(([w,z])=>[[w,40.8,z],[-w,40.8,z],[-w,38,z],[w,38,z]]),tal,{crease:20}),e=loft([[69.4],[71]].map(([z])=>[[7,40.8,z],[-7,40.8,z],[-5.4,34.6,z],[5.4,34.6,z]]),tal,{crease:20});for(const m of [f,e]){m.material=tal;tal.side=T.DoubleSide;g.add(m);m.userData.lampOnly=1}k.part('tally',g,{zoom:6,el:.45,az:-.4,at:[0,38*S,69*S]})}
/* the practice page moves the head */
k.screens.push(s=>{turn.rotation.y=(s.pan||0)*PI/180;head.rotation.x=-(s.tilt||0)*PI/180});

/* ================= infrared remote, 46.5 x 25 x 159 mm, drawn from the figure on installation guide page 1 ================= */
{const root=G(sc,170,-H0-5+84,30);root.rotation.set(1.3,0,0);const f=k.face(root,'top',0,0,0),U=p=>(p-333)/12.2,V=p=>(990-p)/12.2;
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
