/* 3D models of the Intinor Direkt link backpacks. All sizes in mm; y is up, +z points away from the wearer's back.
   Compact backpack: Intinor publishes no size. Scale from the 187 mm unit that is visible inside the open bag, positions from straight photos.
   Mobile backpack: scale from the 189 mm antenna in the antenna maker's drawing, positions from Intinor's straight photos of the vest and of the back. */
{
const T=THREE,CO={};
/* helpers in mm for a scale of mm units */
const kitOf=(k,mm)=>{
 const b=BM(k,mm/2.743),h={b,mm};
 /* cloth: lit normally, a bit lighter than the printed colour so the folds stay readable */
 h.fab=(c,o={})=>k.mat('#'+new T.Color(c).offsetHSL(0,0,.012).getHexString(),{roughness:.92,metalness:0,envMapIntensity:.34,...o});
 h.put=(f,o,x,y,z=0)=>k.put(f,o,x*mm,y*mm,z*mm);h.box=(w,H,d,m)=>k.box(w*mm,H*mm,d*mm,m);h.rb=(w,H,d,r,m,v=.4)=>k.rbox(w*mm,H*mm,d*mm,r*mm,m,v*mm);h.cyl=(r,H,m,o={})=>k.cyl(r*mm,H*mm,m,o);
 h.lathe=(p,m,n=32)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*mm,z*mm)),n);g.rotateX(Math.PI/2);m=m.clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 h.v=p=>new T.Vector3(p[0]*mm,p[1]*mm,p[2]*mm);
 h.curve=(P,closed)=>new T.CatmullRomCurve3(P.map(h.v),!!closed,'centripetal');
 h.tube=(P,r,m,n=72,closed)=>k.mesh(new T.TubeGeometry(h.curve(P,closed),n,r*mm,10,!!closed),m);
 h.txt=(t,H,c='#eef1f1',o={})=>k.text(t,{h:H*mm,color:c,w:600,...o});
 /* surface from a grid of points, with both sides visible */
 h.grid=(R,m)=>{const pos=[],idx=[],uv=[],n=R[0].length;R.forEach((r,j)=>r.forEach((p,i)=>{pos.push(p[0]*mm,p[1]*mm,p[2]*mm);uv.push(i/(n-1),j/(R.length-1))}));for(let j=0;j<R.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();m=m.clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 /* band swept along a path. w = width, t = thickness, o.side(u) = width direction, o.flat = lies in the x-y plane */
 h.band=(P,w,t,m,o={})=>{const c=h.curve(P),n=o.n||60,L=[],up=new T.Vector3;for(let i=0;i<=n;i++){const u=i/n,p=c.getPointAt(u),d=c.getTangentAt(u),s=o.flat?new T.Vector3(-d.y,d.x,0):new T.Vector3(...(o.side?o.side(u):[1,0,0]));s.addScaledVector(d,-s.dot(d)).normalize();up.crossVectors(d,s).normalize();if(o.flip)up.negate();const W=(typeof w=='function'?w(u):w)/2*mm,e=t/2*mm,r=Math.min(e,W)*.55,q=(a,b)=>p.clone().addScaledVector(s,a).addScaledVector(up,b+(o.lift||0)*mm).divideScalar(mm).toArray();L.push([[-W,-e+r],[-W+r,-e],[W-r,-e],[W,-e+r],[W,e-r],[W-r,e],[-W+r,e],[-W,e-r],[-W,-e+r]].map(a=>q(...a)))}
  const g=new T.Group;g.add(h.grid(L,m));for(const r of [L[0],L[n]]){const M=r.reduce((a,p)=>a.map((v,i)=>v+p[i]/r.length),[0,0,0]);g.add(h.grid([r,r.map(()=>M)],m))}return g};
 /* woven band: the ribs run across the width */
 h.web=(P,w,t,o={})=>{const g=new T.Group,c=o.c||'#1d1c1b';g.add(h.band(P,w,t,h.fab(c),o));const cv=h.curve(P),len=cv.getLength()/mm,n=Math.round(len/(o.rib||3.2)),l=[],d=new T.Vector3,s=new T.Vector3,up=new T.Vector3,M=new T.Matrix4;for(let i=1;i<n;i++){const u=i/n,p=cv.getPointAt(u);cv.getTangentAt(u,d);o.flat?s.set(-d.y,d.x,0):s.set(...(o.side?o.side(u):[1,0,0]));s.addScaledVector(d,-s.dot(d)).normalize();up.crossVectors(d,s).normalize();if(o.flip)up.negate();for(const e of [-1,1]){const q=new T.BoxGeometry((w-1.5)*mm,1.1*mm,.5*mm);M.makeBasis(s,d,s.clone().cross(d));q.applyMatrix4(M);const z=p.clone().addScaledVector(up,(e*(t/2)+(o.lift||0))*mm);l.push([q,z.x,z.y,z.z])}}
  g.add(b.merge(l,h.fab(o.rc||'#33312f')));return g};
 /* plastic slide buckle, side release buckle */
 h.adj=(w,H,m)=>{const g=new T.Group;g.add(k.frame(w*mm,H*mm,4*mm,3.6*mm,3*mm,m));h.put(g,h.box(4,H-3,4.6,m),0,0,2.4);return g};
 h.buckle=(w,H,m,d=9)=>{const g=new T.Group,s=[];for(const e of [1,-1]){const q=new T.Group;q.add(h.rb(w*.46,H,d,2.4,m,1.2));h.put(q,h.rb(w*.2,H*.72,d+1.6,2,m,.8),-w*.1,0,0);h.put(g,q,e*-w*.12,0,0);h.put(g,k.frame(w*.24*mm,H*mm,d*.8*mm,3.4*mm,2.6*mm,m),e*w*.39,0,0)}for(const e of [1,-1])h.put(g,h.rb(w*.2,H*.16,d*.8,2,b.body('#050606'),.4),0,e*H*.34,d*.45);return g};
 h.star=(r,m)=>{const g=new T.Group,s=new T.Shape;for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,R=r*(.8+.2*Math.cos(4*a+Math.PI))*mm;i?s.lineTo(Math.cos(a)*R,Math.sin(a)*R):s.moveTo(Math.cos(a)*R,Math.sin(a)*R)}g.add(h.lathe([[r*.5,0],[r*.5,5]],m));h.put(g,k.ext(s,13*mm,m,3*mm),0,0,5);h.put(g,h.lathe([[r*.36,0],[r*.34,.8],[0,1.2]],b.body('#1d1f21',{roughness:.6}),28),0,0,18);return g};
 h.sma=(m)=>h.lathe([[3.1,0],[3.1,8],[2.3,8.2],[2.3,5],[0,5]],m,24);
 h.gold=k.mat('#dcae45',{metalness:.85,roughness:.27,envMapIntensity:.9});h.chrome=k.mat('#a8abaa',{metalness:1,roughness:.24,envMapIntensity:.62});h.plas=b.body('#141516',{roughness:.5});h.dark=b.black();h.rub=b.body('#101112',{roughness:.62});h.cab=b.body('#0c0d0e',{roughness:.55});
 h.flag=(w,H)=>{const g=new T.Group,Y=new T.MeshBasicMaterial({color:new T.Color('#e8c52a').convertSRGBToLinear()}),B=new T.MeshBasicMaterial({color:new T.Color('#1650a4').convertSRGBToLinear()});g.add(h.box(w,H,.8,B));h.put(g,h.box(w*.16,H,.8,Y),-w*.14,0,.12);h.put(g,h.box(w,H*.2,.8,Y),0,0,.12);return g};
 return h};
/* Another guide's unit as one piece. keep = its part ids that get their own explanation here; drop = ids and texts to leave out. */
const unit=(k,build,keep,drop=[])=>{const g=new T.Group,out=[],k2={...k,scene:new T.Group,group:(p,x,y,z)=>k.group(p||g,x,y,z),text:(s,o)=>drop.includes(s)?new T.Group:k.text(s,o),part:(id,o,q)=>{if(drop.includes(id))out.push(o);else if(keep[id])k.part(keep[id],o,{zoom:4,...(id=='sim'?{}:q&&q.el?{el:q.el}:{})});else o.traverse(m=>m.userData.part??='unit');return o}};build(k2);out.forEach(o=>o.parent.remove(o));g.traverse(m=>m.userData.part??='unit');return g};
/* the kit reads the part from the mesh itself, so tag a group as one part after its special parts */
const rest=(k,id,g,o)=>{const tag=[];g.traverse(m=>{if(m.userData.part&&m.userData.part!=id&&m.userData.part!='unit')tag.push([m,m.userData.part])});k.part(id,g,o);tag.forEach(([m,i])=>m.userData.part=i)};

/* ================= compact backpack ================= */
window.IB_DOOR=t=>{if(!CO.flap)return;const e=t*t*(3-2*t);CO.flap.rotation.x=-e*2.86;CO.front.rotation.x=e*1.72;CO.z1.forEach(o=>o.visible=t<.05);CO.z2.forEach(o=>o.visible=t>=.05)};
window.IB_COMPACT=k=>{
 const mm=.022,h=kitOf(k,mm),{b,fab,put,box,rb,cyl,lathe,tube,band,web,grid,txt}=h,root=k.group(null,0,0,0);
 const cloth=fab('#17181a'),cloth2=fab('#1b1c1e'),lin=fab('#0e0e10'),felt=fab('#111112'),bind=fab('#292a2b'),mesh=fab('#101111'),zip=b.body('#1a1b1c',{roughness:.45});
 /* outline of the bag, half widths against height, from the straight photo of the bag without its flap */
 const hw=y=>{const P=[[-225,161],[-150,163],[0,156],[100,144],[170,133],[225,126]];for(let i=1;i<P.length;i++)if(y<=P[i][0]){const [a,A]=P[i-1],[c,C]=P[i],t=(y-a)/(c-a);return A+(C-A)*t}return 126};
 const outline=(e=0)=>{const p=[],R=34-e*.6,r2=40-e*.6,H=225-e,x=y=>hw(y)-e;for(let i=0;i<=10;i++){const a=-Math.PI/2+i/10*Math.PI/2;p.push([x(-H+r2)-r2+Math.cos(a)*r2,-H+r2+Math.sin(a)*r2])}for(let i=1;i<14;i++){const y=-H+r2+(2*H-r2-R)*i/14;p.push([x(y),y])}for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;p.push([x(H-R)-R+Math.cos(a)*R,H-R+Math.sin(a)*R])}return[...p,...p.slice().reverse().map(([X,Y])=>[-X,Y])]};
 const S=l=>k.shape(l.map(p=>p.map(v=>v*mm))),zB=-66,zF=52;
 const bag=new T.Group;root.add(bag);
 put(bag,k.ext(S(outline()),10*mm,cloth,3*mm),0,0,zB);
 {const s=S(outline());s.holes.push(new T.Path(S(outline(7)).getPoints()));put(bag,k.ext(s,(zF-zB-4)*mm,cloth,1.4*mm),0,0,zB+4);put(bag,k.ext(S(outline(6.5)),1*mm,lin,0),0,0,zB+10.2);
  const li=S(outline(6.8));li.holes.push(new T.Path(S(outline(8)).getPoints()));put(bag,k.ext(li,(zF-zB-14)*mm,lin,0),0,0,zB+11)}
 /* zip around the opening: tape and teeth */
 const teeth=(z,e)=>{const o=outline(e),c=new T.CatmullRomCurve3(o.map(p=>new T.Vector3(p[0]*mm,p[1]*mm,0)),true),n=520,l=[];for(let i=0;i<n;i++){const p=c.getPointAt(i/n),t=c.getTangentAt(i/n);if(p.y<-205*mm)continue;const q=b.bx(1,1,1);q.scale(1.5*2.743,3.6*2.743,2.2*2.743);q.rotateZ(Math.atan2(t.y,t.x));l.push([q,p.x,p.y,0])}const m=b.merge(l,zip);m.position.z=z*mm;return m};
 bag.add(teeth(zF,3.2));k.part('bag',bag,{zoom:13});
 put(root,h.flag(13,17),hw(-150)+4,-150,zF-6);
 /* ---------- front panel, hinged along the bottom ---------- */
 const FP=k.group(root,0,-222*mm,(zF+1)*mm);CO.front=FP;CO.z1=[];CO.z2=[];const fp=new T.Group;put(FP,fp,0,222,0);
 {const o=S(outline(2));put(fp,k.ext(o,20*mm,cloth2,7*mm),0,0,1);put(fp,k.ext(S(outline(8)),1*mm,felt,0),0,0,.2);
  const seam=outline(15).map(([x,y])=>[x,y,20.6]);fp.add(tube(seam,.7,bind,160,true))}
 rest(k,'front',FP,{zoom:12});
 /* vent with four screws outside, small fan inside */
 {const g=new T.Group;g.add(rb(63,63,2.4,4,fab('#2c2d2e'),.6));const l=[];for(let i=0;i<21;i++)for(let j=0;j<21;j++)l.push([b.bx(1.6*2.743,1.6*2.743,.4*2.743),(i-10)*2.6*mm,(j-10)*2.6*mm,0]);const m=b.merge(l,fab('#454647'));put(g,m,0,0,2.3);for(const x of [-1,1])for(const y of [-1,1])put(g,lathe([[3.6,0],[3.4,1.6],[1.4,2],[1.4,1],[0,1]],h.plas,20),x*28,y*28,2.4);put(fp,g,2,131,21);const vent=g;
  const be=k.mat('#b59c7c',{roughness:.7,envMapIntensity:.15}),br=k.mat('#5b2a1e',{roughness:.7,envMapIntensity:.15}),f=new T.Group;const s=S([[-30,-30],[30,-30],[30,30],[-30,30]]),c=new T.Path;c.absarc(0,0,27*mm,0,Math.PI*2);s.holes.push(c);f.add(k.ext(s,25*mm,be,.8*mm));put(f,cyl(11,20,br),0,0,3);for(let i=0;i<7;i++){const w=box(17,1.4,13,br);w.position.set(Math.cos(i/7*6.283)*18*mm,Math.sin(i/7*6.283)*18*mm,12*mm);w.rotation.set(.6,0,i/7*6.283,'ZXY');f.add(w)}for(const x of [-1,1])for(const y of [-1,1])put(f,lathe([[3.8,0],[4.4,2],[2.4,5],[2,8],[0,8]],br,16),x*25,y*25,25);const fh=new T.Group;fh.rotation.y=Math.PI;put(fp,fh,2,131,-.4);fh.add(f);k.part('fan',f,{zoom:6,el:-.3});k.part('front',vent,{zoom:5})}
 {const g=new T.Group;g.add(lathe([[26,0],[26,1.6],[24.5,2.6],[13,3.2],[12.4,6.4],[8.6,6.8],[8,3],[0,3]],h.rub,56));put(g,cyl(2.2,1,h.chrome),0,0,3);put(fp,g,0,-41,21);k.part('knob',g,{zoom:5.5})}
 for(const e of [-1,1]){const g=new T.Group;put(g,rb(8,11,5,3,h.chrome,.8),0,0,0);const p=band([[0,-2,5],[e*7,-26,9],[e*12,-60,4]],16,3,cloth2);g.add(p);put(root,g,e*11,217,zF+1);CO.z1.push(g);const o=new T.Group;put(o,rb(8,11,5,3,h.chrome,.8),0,0,0);o.add(band([[0,-2,5],[e*8,-14,14],[e*10,-34,18]],16,3,cloth2));put(root,o,e*150,-196,zF+1);k.part('zip',o,{zoom:5});CO.z2.push(o);k.part('zip',g,{zoom:5})}
 /* ---------- flap, hinged at the top of the back ---------- */
 const FL=k.group(root,0,226*mm,(zB+4)*mm);CO.flap=FL;
 {const zf=80-zB-4,len0=zf-14,arc=22,tot=len0+arc+365,prof=s=>{if(s<len0)return[2+4*Math.sin(s/len0*1.57),s,1,0];if(s<len0+arc){const a=(s-len0)/arc*Math.PI/2;return[6-14+14*Math.cos(a),len0+14*Math.sin(a),Math.cos(a),Math.sin(a)]}const d=s-len0-arc;return[-8-d,len0+14+2*Math.sin(d/365*3.1),0,1]};
  const lin2=(P,s)=>{for(let i=1;i<P.length;i++)if(s<=P[i][0])return P[i-1][1]+(P[i][1]-P[i-1][1])*(s-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[P.length-1][1]};
  const a0=len0+arc,half=s=>{const x=lin2([[0,140],[a0,158],[a0+38,166],[a0+70,162],[tot,84]],s),r=46,d=tot-s;return d<r?x-r+Math.sqrt(Math.max(0,r*r-(r-d)*(r-d))):x},mid=s=>Math.min(half(s),lin2([[0,113],[a0,113],[tot,80]],s));
  const pt=(s,x,off)=>{const [y,z,ny,nz]=prof(s),A=Math.abs(x),e=Math.max(0,A-mid(s)),q=.62*e+.004*e*e;let Y=y+ny*(off-q*.8),Z=z+nz*(off-q);
   /* stay outside the bag */
   if(nz>.5){const o=A-(hw(Math.max(-225,Math.min(225,Y+226)))-5);Z=Math.max(Z,136+off-(o>0?o*1.5:0))}else{const o=A-112;Y=Math.max(Y,1+off-(o>0?o*.9:0))}return[x,Y,Z]};
  const rows=[...Array(78)].map((_,j)=>{const t=j/77;return t<.8?t/.8*(tot-46):tot-46*(1-((t-.8)/.2))}),U=[...Array(41)].map((_,i)=>i/20-1),mk=off=>rows.map(s=>U.map(u=>pt(s,u*half(s),off)));
  FL.add(grid(mk(4),cloth2));FL.add(grid(mk(0),fab('#141418',{roughness:.7})));
  const ed=[...rows.map(s=>pt(s,half(s),2)),...U.slice().reverse().slice(1,-1).map(u=>pt(tot,u*half(tot),2)),...rows.slice().reverse().map(s=>pt(s,-half(s),2))];FL.add(tube(ed,4,bind,300));
  for(const e of [-1,1])FL.add(tube(rows.filter(s=>s>a0-20&&s<tot-22).map(s=>pt(s,e*mid(s),4.4)),.8,bind,90));
  rest(k,'flap',FL,{zoom:12});
  const at=(y,x,o,off)=>{const d=-8-(y-226),p=pt(a0+d,x,off);return put(FL,o,...p)};
  at(-128,0,txt('MADE IN SWEDEN',12),4.8);
  const K=new T.Group,s=new T.Shape;for(let i=0;i<=96;i++){const a=i/96*6.2832,R=(23+1.7*Math.cos(6*a+3.14))*mm;i?s.lineTo(Math.cos(a)*R,Math.sin(a)*R):s.moveTo(Math.cos(a)*R,Math.sin(a)*R)}K.add(k.ext(s,15*mm,h.rub,3.4*mm));put(K,lathe([[18.5,0],[17.5,.8],[17.2,-1.2],[0,-1.2]],h.plas,56),0,0,15.4);at(-56,-1,K,4);k.part('knob',K,{zoom:5.5,at:[-1*mm,-282*mm,(80-zB+12)*mm]});
  const K2=new T.Group;K2.add(lathe([[26,0],[26,1.6],[24.5,2.6],[13,3.2],[12.4,5],[0,5]],h.rub,56));K2.rotation.y=Math.PI;at(-56,-1,K2,0);k.part('knob',K2,{zoom:5.5})}
 /* ---------- inside: carrier plate, unit, battery shelf, modems ---------- */
 const zP=-52;
 {const g=new T.Group,pl=b.body('#2a2b2c',{roughness:.6}),P=[[-61,186],[82,186],[93,176],[93,8],[88,2],[67,2],[62,-4],[62,-180],[123,-216],[-127,-216],[-61,-176]];g.add(k.ext(S(P),3*mm,pl,.4*mm));const l=[];let q=7;const rnd=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<2600;i++){const x=-60+rnd()*152,y=-205+rnd()*388;if(y<4&&x>60)continue;l.push([b.bx(1.4*2.743,1.1*2.743,.25*2.743),x*mm,y*mm,0])}put(g,b.merge(l,fab('#3a3b3c')),0,0,2.9);for(const [x,y] of [[-55,-54],[57,-57],[-56,-120],[55,-124]])put(g,cyl(2.2,.3,h.dark),x,y,3.05);put(root,g,0,0,zP);k.part('plate',g,{zoom:9})}
 {const g=new T.Group;put(g,box(250,4,86,fab('#17181a')),0,-215,zP+46);const pm=fab('#101112'),pm2=fab('#1c1d1f'),w=new T.Group;put(w,rb(150,13,70,3,pm,1),7,-206,0);put(w,rb(74,5,58,2,pm2,.8),2,-198,4);put(w,rb(12,6,40,2,pm2,.8),-24,-196,8);put(w,rb(12,6,40,2,pm2,.8),0,-196,8);put(w,rb(18,11,54,2,pm2,.8),72,-199,6);put(g,w,0,0,zP+12);
  put(root,g,0,0,0);k.part('battery',g,{zoom:6,at:[0,-206*mm,(zP+84)*mm]});
  const bl=k.mat('#0c3f86',{roughness:.45,envMapIntensity:.3}),c=new T.Group;put(c,rb(32,12,9,5,bl,2),0,0,0);const l=[];for(let i=-3;i<4;i++)l.push([b.bx(1.2*2.743,8*2.743,.6*2.743),i*3.6*mm,0,0]);put(c,b.merge(l,k.mat('#0a3474',{roughness:.5,envMapIntensity:.2})),0,0,8.9);put(root,c,-10,-206,zP+80);k.part('batlatch',c,{zoom:4.5});
  const d=new T.Group;d.add(rb(20,11,3,2,h.dark,.3));for(const x of [-4.2,4.2])put(d,cyl(2,1,h.gold),x,0,2.7);put(root,d,43,-205,zP+81);k.part('dtap',d,{zoom:4})}
 /* the Direkt link compact: long side upright, fins outwards, sockets to the right */
 const U=unit(k,IC_BUILD,{sdi:'sdi',ant:'ant',wifi:'wifi',power:'power',battery:'supply',cap:'cap'},['usbc','ifb','USB-C','IFB']);
 {const q=new T.Matrix4().makeBasis(new T.Vector3(0,-1,0),new T.Vector3(0,0,1),new T.Vector3(-1,0,0));U.quaternion.setFromRotationMatrix(q);U.scale.setScalar(mm/.04);put(root,U,-14,98.5,zP+39);rest(k,'unit',U,{zoom:8})}
 /* cables on the unit */
 {const uz=zP+44,bot=98.5-93.5;for(const x of [-60,-33]){const g=new T.Group;put(g,rb(19,30,12,3,b.body('#1a1b1c',{roughness:.6}),1.2),0,-15,-6);const s=lathe([[2.6,0],[2.6,24],[0,24]],h.chrome,20);s.rotation.x=Math.PI/2;put(g,s,13,-14,0);const kn=[];for(let i=0;i<14;i++)kn.push([b.bx(.6*2.743,20*2.743,.6*2.743),Math.cos(i/14*6.283)*2.6*mm,-26*mm,Math.sin(i/14*6.283)*2.6*mm]);put(g,b.merge(kn,h.chrome),13,0,0);const n=lathe([[4.8,0],[4.4,14],[0,14]],h.cab,18);n.rotation.x=Math.PI/2;put(g,n,1,-29,0);g.add(tube([[1,-40,0],[-2,-80,-4],[-14,-130,-10],[-8,-165,-22],[14,-190,-36]].map(p=>[p[0]+(x<-50?-4:-2),p[1],p[2]]),3,h.cab));put(root,g,x,bot,uz-2);k.part('plugs',g,{zoom:5.5})}
  const g=new T.Group,n=lathe([[9.5,0],[9.5,11],[8.4,12],[10.5,16],[10.5,40],[8,44],[6,58],[4.2,58]],h.plas,32);n.rotation.x=Math.PI/2;g.add(n);g.add(tube([[0,-52,0],[-6,-72,-2],[-26,-110,-8],[-42,-150,-20],[-46,-185,-34]],4,h.cab));put(root,g,-14+0,bot-9,zP+37);k.part('supply',g,{zoom:5});
  const cx=[];for(const X of [1115,1213,1310,1409]){const y=98.5+((X-160)/9.25-93.5),g=new T.Group,s=lathe([[3.6,0],[4.4,1],[4.4,11],[3.4,12],[3.4,16],[2.2,17],[2.2,27],[0,27]],h.chrome,22);s.rotation.y=Math.PI/2;g.add(s);g.add(tube([[24,0,0],[44,-1,-3],[66,-3,-12],[80,-4,-36]],1.5,h.cab,30));put(root,g,59,y,zP+41);k.part('ant',g,{zoom:4.5})}}
 /* felt pockets with the external modems */
 for(const e of [-1,1]){const g=new T.Group,y0=e<0?-54:-78,M=new T.Group,bk=b.body('#151617',{roughness:.7});
  M.add(rb(36,118,20,3,bk,1));put(M,rb(20,28,1.2,3,bk,.4),0,44,20);{const t=txt('3G/4G\nSIM',4.6);t.rotation.z=-Math.PI/2;put(M,t,1,46,21.4)}put(M,lathe([[2.2,0],[2.2,.6],[0,.5]],h.plas,14),0,33,21);[['#1f9d57',-44],['#48b9e6',-22],['#d0245c',24-40]].forEach(([c,y])=>0);
  for(const s of [-1,1]){const a=h.sma(h.gold);a.rotation.x=-s*Math.PI/2;put(M,a,0,s*59,10);const c=new T.Group;c.add(tube([[0,s*66,10],[0,s*78,12],[-e*-8,s*92,4],[e*18,s*(s>0?86:112),-14],[e*24,s*(s>0?60:140),-30]],1.5,h.cab,40));M.add(c)}
  M.rotation.y=-e*.38;put(g,M,e*7,0,0);k.part('modems',M,{zoom:5});
  const fl=band([[e*14,0,-12],[e*-10,0,-14],[e*-22,0,-4],[e*-25,0,16],[e*-19,0,34],[e*-8,0,36]],128,6,felt,{side:()=>[0,1,0],n:30});g.add(fl);put(root,g,e*118,y0,zP+34);k.part('pockets',fl,{zoom:6});
  const v=new T.Group;v.add(rb(3,240,48,1,fab('#1a1a1b'),.3));v.rotation.z=e*.075;put(root,v,e*(hw(-20)-12),-20,zP+18);k.part('pockets',v,{zoom:6})}
 /* ---------- side towards the wearer: seen from behind, so x is mirrored ---------- */
 const B=k.face(root,'right',0,0,zB*mm),bx=X=>(X-430)/2.42,by=Y=>(680-Y)/2.42;
 {const g=new T.Group;for(const e of [-1,1]){const P=[[-160,190],[-60,195],[-45,260],[-20,480],[-15,640],[-35,860],[-70,990],[-160,1010]].map(([x,y])=>[e<0?x:-x,by(y)]);const s=S(P);const m=k.ext(s,12*mm,mesh,5*mm);put(g,m,0,0,-1);const l=[];for(let y=-130;y<196;y+=5)for(let i=0;i<22;i++){const x=(48+i*4.6+((y/5)&1)*2.3),Y=y,bd=[[-136,68],[-74,33],[20,16],[86,20],[175,47],[200,60]];let L=60;for(let j=1;j<bd.length;j++)if(Y<=bd[j][0]){const [a,A]=bd[j-1],[c,C]=bd[j];L=A+(C-A)*(Y-a)/(c-a);break}const xx=L+4+i*4.6+((y/5)&1)*2.3;if(xx<150)l.push([new T.CircleGeometry(1.1*mm,6),e*xx*mm,Y*mm,0])}const d=b.merge(l,h.dark);d.castShadow=false;put(g,d,0,0,11.2)}B.add(g);k.part('pad',g,{zoom:11})}
 {const g=new T.Group;for(const e of [-1,1])g.add(web([[e*26,214,-4],[e*30,232,2],[e*45,256,4],[e*48,272,2]],32,3,{flat:1}));const ar=[[-48,266,2],[-38,281,3],[-18,288,3],[0,290,3],[18,288,3],[38,281,3],[48,266,2]];g.add(band(ar,22,6,h.rub,{side:()=>[0,.25,1]}));B.add(g);k.part('handle',g,{zoom:6})}
 {const g=new T.Group,ch=new T.Group,we=new T.Group;for(const e of [-1,1]){
   const P=[[e*96,212,6],[e*104,205,30],[e*108,170,52],[e*108,80,74],[e*104,0,80],[e*102,-60,70],[e*112,-120,46],[e*128,-165,16]];
   g.add(band(P,u=>76-12*u,13,mesh));for(const s of [-1,1]){const c=h.curve(P),q=[];for(let i=0;i<=40;i++){const p=c.getPointAt(i/40).divideScalar(mm);q.push([p.x+s*(38-6*i/40),p.y,p.z])}g.add(tube(q,3.4,bind,80))}
   g.add(web(P.map((p,i)=>[p[0],p[1],p[2]+8]),43,2.6));
   const cv=h.curve(P);for(const u of [.2,.35,.5,.62]){const p=cv.getPointAt(u).divideScalar(mm);put(g,box(44,2,2,h.dark),p.x,p.y,p.z+9.6)}
   const a=h.adj(40,34,h.plas);put(ch,a,e*106,-98,70);ch.add(web([[e*128,-92,58],[e*106,-98,73],[e*70,-108,70],[e*42,-136,58],[e*28,-150,56]],22,2.4,{flat:1}));
   const ad=h.adj(52,34,h.plas);ad.rotation.z=e*.35;put(we,ad,e*150,-178,14);we.add(web([[e*134,-158,18],[e*146,-182,22],[e*136,-206,22],[e*104,-214,23],[e*68,-211,25],[e*34,-204,27]],38,2.6,{flat:1}))}
  B.add(g);k.part('straps',g,{zoom:10});
  const c=h.buckle(66,26,h.plas);put(ch,c,-15*0,-154,52);B.add(ch);k.part('chest',ch,{zoom:6,at:[0,-154*mm,60*mm]});
  const w=h.buckle(80,44,h.plas);put(we,w,6,-204,24);B.add(we);k.part('waist',we,{zoom:7,at:[6*mm,-204*mm,34*mm]})}
 IB_DOOR(0);
};

/* ================= mobile backpack ================= */
window.IB_MOBILE=k=>{
 const mm=.0145,h=kitOf(k,mm),{b,fab,put,box,rb,cyl,lathe,tube,band,web,grid,txt}=h,root=k.group(null,0,-1.1,0);
 const mesh=fab('#0f1010'),bind=fab('#2c2d2f'),blk=b.body('#151617',{roughness:.6}),dk=b.body('#0e0f10',{roughness:.45}),pole=k.mat('#1a1b1c',{metalness:.5,roughness:.5,envMapIntensity:.3});
 /* ---------- vest: back part measured in the straight photo ---------- */
 const X=x=>(x-388)/1.5,Y=y=>(735-y)/1.5,bend=x=>-Math.pow(Math.max(0,Math.abs(x)-55),2)*.0052;
 const Lf=[[468,385],[474,320],[490,262],[515,232],[540,170],[555,147],[600,153],[640,168],[720,180],[820,205],[930,226],[975,226],[1000,215],[1030,180],[1060,157],[1100,146],[1150,139],[1195,137],[1235,165],[1285,250],[1300,310],[1307,380]],Rt=[[468,386],[474,460],[490,515],[515,556],[540,610],[555,638],[600,628],[640,620],[720,608],[820,588],[930,558],[975,558],[1000,570],[1030,625],[1060,655],[1100,664],[1150,670],[1195,672],[1235,640],[1285,545],[1300,470],[1307,390]];
 const at=(P,y)=>{for(let i=1;i<P.length;i++)if(y<=P[i][0]){const t=(y-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1]+(P[i][1]-P[i-1][1])*t}return P[P.length-1][1]};
 const vest=new T.Group;root.add(vest);
 {const n=96,m=48,mk=s=>[...Array(n+1)].map((_,j)=>{const t=j/n,y=468+839*(.5-.5*Math.cos(Math.PI*t)),l=X(at(Lf,y)),r=X(at(Rt,y)),ed=Math.pow(Math.min(1,4*Math.min((y-468),(1307-y))/90),.5);return[...Array(m+1)].map((_,i)=>{const u=-Math.cos(Math.PI*i/m),x=(l+r)/2+(r-l)/2*u;return[x,Y(y),bend(x)+s*15*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u),5)))*ed]})});
  vest.add(grid(mk(1),mesh));vest.add(grid(mk(-1),mesh));
  /* open weave of the outer cloth */
  const l=[],hx=new T.CircleGeometry(1.15*mm,6);for(let y=486,j=0;y<1296;y+=6,j++){const L0=X(at(Lf,y))+7,R0=X(at(Rt,y))-7;for(let x=L0+(j&1)*2.4;x<R0;x+=4.8){const u=(x-(L0+R0)/2)/((R0-L0)/2+7),q=hx.clone();q.rotateY(-Math.atan((bend(x+1)-bend(x-1))/2));l.push([q,x*mm,Y(y)*mm,(bend(x)+15*Math.sqrt(1-Math.pow(Math.abs(u),5))*Math.pow(Math.min(1,4*Math.min(y-468,1307-y)/90),.5)+.5)*mm])}}const w=b.merge(l,h.dark);w.castShadow=false;vest.add(w);
  /* upper pad edge seen in the photo */
  vest.add(tube([[-147,X(0)*0+75,-30],[-120,118,-4],[-60,140,13],[0,143,16],[60,140,13],[120,118,-4],[147,75,-30]],2.4,bind))}
 k.part('vest',vest,{zoom:14,at:[90*mm,-20*mm,14*mm]});
 /* ---------- shoulder parts, over the shoulders and down the chest ---------- */
 const ST=new T.Group;root.add(ST);
 for(const e of [-1,1]){const P=[[e*96,118,-2],[e*106,160,-24],[e*112,184,-66],[e*114,188,-112],[e*117,170,-166],[e*121,128,-206],[e*125,60,-228],[e*128,-20,-232],[e*132,-90,-222],[e*140,-150,-196],[e*150,-196,-160]];
  ST.add(band(P,u=>86-26*Math.max(0,u-.55)/.45,18,mesh,{n:80}));const c=h.curve(P);for(const s of [-1,1]){const q=[];for(let i=0;i<=50;i++){const u=i/50,p=c.getPointAt(u).divideScalar(mm);q.push([p.x+s*(43-13*Math.max(0,u-.55)/.45),p.y,p.z])}ST.add(tube(q,3.4,bind,100))}
  const W=[];for(let i=2;i<=40;i++){const u=i/40*.97,p=c.getPointAt(u),d=c.getTangentAt(u),n=new T.Vector3(1,0,0).cross(d).normalize().multiplyScalar(-1);if(i<4&&n.y<0)n.negate();const o=p.clone().addScaledVector(n,-0*mm).divideScalar(mm);const out=u<.4?new T.Vector3(0,d.z<0?-d.z:0,0):new T.Vector3(0,0,-1);out.addScaledVector(d,-out.dot(d)).normalize();W.push([o.x+out.x*11,o.y+out.y*11,o.z+out.z*11])}ST.add(web(W,42,2.6));
  /* webbing from the shoulder to the upper hoop */
  ST.add(web([[e*98,150,-6],[e*92,122,8],[e*74,82,19],[e*58,46,22]],38,2.6,{side:()=>[.9,e*.42,0]}))}
 k.part('straps',ST,{zoom:12,at:[100*mm,100*mm,-4*mm],el:.4});
 const ch=new T.Group;root.add(ch);for(const e of [-1,1]){const a=h.adj(44,34,h.plas);a.rotation.y=Math.PI;put(ch,a,e*126,-26,-246);ch.add(web([[e*146,-24,-240],[e*126,-26,-251],[e*70,-29,-254],[e*28,-30,-254]],26,2.4,{side:()=>[0,1,0]}));ch.add(web([[e*36,-34,-258],[e*56,-50,-264],[e*60,-80,-262],[e*66,-106,-260]],20,2,{side:()=>[.9,.35,0]}))}
 {const c=h.buckle(66,32,h.chrome);c.rotation.y=Math.PI;put(ch,c,0,-30,-250)}k.part('chest',ch,{zoom:7,at:[0,-30*mm,-258*mm]});
 /* ---------- waist belt ---------- */
 const WB=new T.Group;root.add(WB);
 {const y=-267,sd=()=>[0,1,0];for(const e of [-1,1]){const bk=[[e*62,-262,18],[e*110,-264,8],[e*150,-268,-24],[e*182,-272,-72],[e*188,-272,-130],[e*168,-268,-196],[e*120,-264,-238],[e*46,-262,-252]];WB.add(web(bk,54,3.4,{side:sd,n:70}));
   /* padded wing of the vest under the belt */
   WB.add(band([[e*150,-285,-30],[e*176,-288,-80],[e*176,-288,-140],[e*152,-288,-196],[e*112,-290,-222]],u=>90-10*u,20,mesh,{side:sd,n:40}));
   WB.add(web([[e*176,-300,-110],[e*172,-245,-150],[e*156,-205,-172]],38,3,{side:()=>[0,.3,1]}));
   WB.add(web([[e*184,-312,-60],[e*196,-318,-84],[e*188,-312,-112]],30,2.6,{side:sd}))}
  WB.add(web([[-64,-262,19],[0,-262,22],[64,-262,19]],54,3.4,{side:sd}));
  const c=h.buckle(100,58,h.plas,11);c.rotation.y=Math.PI;put(WB,c,0,-262,-248);const s=h.buckle(50,56,h.plas,11);s.rotation.y=-.35;put(WB,s,-134,-266,-8)}
 k.part('waist',WB,{zoom:10,at:[120*mm,-266*mm,6*mm]});
 {const g=new T.Group;g.add(rb(50,33,1.4,1,fab('#0e0e0f'),.3));put(g,h.flag(16,11),-13,0,1.5);put(g,txt('Made in\nSweden',8,'#e39a2d',{align:'left'}),9,0,1.8);g.rotation.set(0,.62,.12);put(root,g,143,-307,6);k.part('vest',g,{zoom:8})}
 /* rods from the upper back to the hips */
 {const g=new T.Group;for(const e of [-1,1]){g.add(tube([[e*140,28,-26],[e*150,-90,-66],[e*160,-196,-104]],3.6,dk,24));g.add(tube([[e*157,-160,-91],[e*163,-226,-114]],6.2,dk,12));put(g,cyl(6,8,dk),e*163,-228,-118)}root.add(g);k.part('rods',g,{zoom:9})}
 /* ---------- pole ---------- */
 const PO=new T.Group;root.add(PO);
 const bar=(w,d,y0,y1)=>{const g=new T.Group,H=y1-y0;const s=k.rbox(w*mm,d*mm,H*mm,9*mm,pole,.6*mm);s.rotation.x=-Math.PI/2;g.add(s);const l=[];for(let i=-2;i<3;i++)l.push([b.bx(1.2*2.743,(H-2)*2.743,.5*2.743),i*w*.068*mm,H/2*mm,d/2*mm]);g.add(b.merge(l,h.dark));return g};
 put(PO,bar(35,27,162,358),0,162,32);put(PO,bar(49,38,-380,166),0,-380,32);
 {const g=new T.Group;put(g,rb(53,14,42,7,dk,1.4),0,0,-21);put(PO,g,0,166,32);const lv=new T.Group;put(lv,rb(20,12,8,3,dk,1),0,0,0);put(lv,rb(8,46,3,1.4,k.mat('#5a5c5d',{metalness:.8,roughness:.4}),.6),0,24,5);put(PO,lv,0,168,51);k.part('polelock',lv,{zoom:5})}
 for(const [y,z] of [[-20,51.1],[256,45.7]])put(PO,lathe([[3.4,0],[3.4,.4],[2.2,.4],[2.2,-1]],h.dark,18),0,y,z);
 k.part('pole',PO,{zoom:12,at:[0,120*mm,50*mm]});
 /* two hoops with star knobs */
 {const g=new T.Group;for(const y of [40,-287]){put(g,rb(158,43,5,19,blk,1),0,y,15);put(g,rb(57,42,46,8,blk,1.4),0,y,8);for(const e of [-1,1])put(g,h.star(22,h.rub),e*57,y,19)}root.add(g);k.part('hoops',g,{zoom:7,at:[57*mm,40*mm,36*mm]})}
 /* unit mount */
 {const g=new T.Group;for(const y of [-67,-213]){put(g,rb(157,41,6,20,blk,1),0,y,50);put(g,rb(97,48,3,4,dk,.6),0,y+4,56);for(const e of [-1,1]){put(g,lathe([[6,0],[6,2],[3,2.6],[3,1],[0,1]],dk,20),e*62,y,56);put(g,lathe([[6,0],[6,2],[3,2.6],[3,1],[0,1]],dk,20),e*37,y,59);put(g,cyl(5,12,dk),e*62,y,56)}}put(g,rb(30,120,3,2,dk,.6),0,-138,56);root.add(g);k.part('mount',g,{zoom:8});
  const r=rb(17,44,7,3,k.mat('#8e0d22',{roughness:.5,envMapIntensity:.25}),1);put(root,r,40,-163,49);k.part('red',r,{zoom:5})}
 /* ---------- antennas: size and shape from the drawing of the antenna maker ---------- */
 const AN=new T.Group;root.add(AN);
 {const sm=(P,n=72)=>{const c=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(p[0],p[1],0)),true,'centripetal');return [...Array(n)].map((_,i)=>{const p=c.getPoint(i/n);return[p.x,p.y]})},S=(x,y)=>[(x-472)/4.232,(460-y)/4.232];
  const O=[[72,460],[88,320],[150,215],[240,143],[340,113],[490,93],[640,75],[720,86],[785,130],[840,230],[866,350],[872,460]].map(p=>S(...p)),I=[[174,460],[184,365],[225,290],[290,238],[368,219],[505,203],[640,187],[690,195],[725,230],[750,320],[759,390],[760,460]].map(p=>S(...p)),J=[[200,460],[205,390],[240,325],[295,285],[360,267],[500,250],[640,233],[668,242],[690,300],[702,380],[704,460]].map(p=>S(...p)),
   full=P=>sm([...P,...P.slice(1,-1).reverse().map(([x,y])=>[x,-y])]),o=full(O),i=full(I),j=full(J),mix=(a,c,t)=>a.map((p,q)=>[p[0]+(c[q][0]-p[0])*t,p[1]+(c[q][1]-p[1])*t]),sc=(a,f)=>a.map(p=>p.map(v=>v*f)),
   /* height of the shoulder line and of the top against x, from the side view */
   ln=(P,x)=>{const X=x*4.232+472;for(let q=1;q<P.length;q++)if(X<=P[q][0])return P[q-1][1]+(P[q][1]-P[q-1][1])*(X-P[q-1][0])/(P[q][0]-P[q-1][0]);return P[P.length-1][1]},H=y=>(1309-y)/4.232,sh=x=>H(ln([[174,1077],[250,1057],[375,1037],[480,1022],[715,1012],[760,1000]],x)),tp=x=>H(ln([[200,1040],[250,1012],[320,988],[400,970],[500,958],[600,953],[704,951]],x));
  const ab=b.body('#1b1d1f',{roughness:.42,envMapIntensity:.4}),dome=()=>{const lay=[[o,()=>0],[sc(o,.985),()=>3],[sc(o,.975),()=>8.5],[sc(o,.95),()=>8.6],[sc(o,.945),()=>17],[mix(sc(o,.94),i,.12),()=>22],[mix(sc(o,.94),i,.38),()=>28],[mix(sc(o,.94),i,.66),x=>28+(sh(x)-28)*.3],[mix(sc(o,.94),i,.88),x=>28+(sh(x)-28)*.68],[i,sh],[mix(i,j,.35),x=>sh(x)+(tp(x)-sh(x))*.62],[mix(i,j,.7),x=>sh(x)+(tp(x)-sh(x))*.9],[j,tp],[sc(j,.8),x=>tp(x*1.0)+.4],[sc(j,.5),x=>tp(x)+.6],[sc(j,.01),x=>tp(x)+.6]].map(([l,f])=>[...l,l[0]].map(([x,y])=>[x,f(x),-y])),g=new T.Group;g.add(grid(lay,ab));const bs=k.mesh(new T.ShapeGeometry(k.shape(sc(o,.98).map(p=>p.map(v=>v*mm)))),k.mat('#b9bbba',{roughness:.6,envMapIntensity:.3}));bs.material.side=T.DoubleSide;bs.rotation.x=-Math.PI/2;g.add(bs);for(let q=0;q<8;q++){const p=sc(o,.9)[q*9+3],s=cyl(3,.8,dk);s.rotation.x=Math.PI/2;put(g,s,p[0],0,-p[1])}const nut=lathe([[21,0],[21,3],[24,3],[24,16],[13.5,16],[13.5,22]],k.mat('#3a3c3d',{metalness:.8,roughness:.4}),6);nut.rotation.x=Math.PI/2;g.add(nut);return g};
  for(const e of [-1,1]){const d=dome();if(e>0)d.rotation.y=Math.PI;put(AN,d,e*160,402,32)}
  const bm=new T.Group;put(bm,rb(457,46,3.4,2,blk,.6),0,0,0);bm.rotation.x=-Math.PI/2;put(AN,bm,0,397,32);put(AN,rb(457,15,3,1,blk,.6),0,392,52);put(AN,rb(457,15,3,1,blk,.6),0,392,9)}
 k.part('antennas',AN,{zoom:10,at:[160*mm,440*mm,60*mm]});
 {const g=new T.Group,s=k.shape([[-22,-19],[22,-19],[22,19],[-22,19]].map(p=>p.map(v=>v*mm)));for(const [x,y] of [[-10,9],[10,9],[-10,-9],[10,-9]]){const c=new T.Path;c.absarc(x*mm,y*mm,5.4*mm,0,6.283);s.holes.push(c)}put(g,k.ext(s,5*mm,blk,.6*mm),0,371,49);put(g,rb(43,38,28,3,dk,1),0,371,19);for(const [x,y] of [[10,9],[-10,-9]])put(g,cyl(3.6,1.4,h.chrome),x,371+y,51);put(g,rb(12,34,34,2,blk,.8),29,371,18);
  const p=k.shape([[-13,-16],[13,-16],[13,16],[-13,16]].map(q=>q.map(v=>v*mm))),c=new T.Path;c.absarc(0,4*mm,9.6*mm,0,6.283);p.holes.push(c);put(g,k.ext(p,5*mm,k.mat('#4a4c4d',{metalness:.6,roughness:.45}),.6*mm),-34,371,49);put(g,h.star(24,h.rub),-66,360,36);const r=cyl(4,40,dk);r.rotation.y=Math.PI/2;put(g,r,-66,360,46);root.add(g);k.part('head',g,{zoom:6,at:[-20*mm,371*mm,56*mm]})}
 /* antenna cables: braided sleeve down the pole, loop below, up into the cover */
 {const g=new T.Group,sl=k.mat('#2a2421',{roughness:.6,metalness:.2,envMapIntensity:.3}),br=(P,r,n)=>{const c=h.curve(P),l=[],N=n||260;g.add(tube(P,r,sl,160));for(const s of [-1,1])for(let w=0;w<3;w++){const q=[];for(let i=0;i<=N;i++){const u=i/N,p=c.getPointAt(u),d=c.getTangentAt(u),a=new T.Vector3(0,0,1).addScaledVector(d,-d.z).normalize(),e=new T.Vector3().crossVectors(d,a),t=s*u*N*.32+w*2.094;q.push(p.clone().addScaledVector(a,Math.cos(t)*r*1.02*mm).addScaledVector(e,Math.sin(t)*r*1.02*mm))}g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),N,.6*mm,4),k.mat('#6b5a50',{metalness:.4,roughness:.5,envMapIntensity:.4})))}};
  br([[-160,384,34],[-140,372,52],[-100,378,58],[-66,376,72],[-34,358,68],[-20,326,58],[-22,300,56]],5,120);br([[160,384,34],[145,364,46],[105,356,54],[50,360,60],[6,350,62],[-16,324,58],[-22,300,56]],5,120);
  g.add(tube([[-21,322,58],[-26,290,56],[-30,262,54]],7.6,h.cab,30));
  br([[-30,268,54],[-32,200,58],[-34,100,60],[-34,30,62],[-31,-60,64],[-29,-200,63],[-28,-262,62],[-30,-318,62],[-46,-384,68],[-78,-408,82],[-104,-402,94],[-116,-372,100],[-122,-330,102]],7,420);g.add(tube([[-121,-338,102],[-120,-300,102],[-112,-262,102],[-108,-244,102]],6.4,h.cab,30));root.add(g);k.part('cables',g,{zoom:11,at:[-34*mm,60*mm,68*mm]});
  const lb=k.mat('#6d9fc6',{roughness:.8,envMapIntensity:.12});for(const [y,w,d] of [[219,50,34],[100,66,45]]){const t=new T.Group;const f=k.frame(w*mm,d*mm,15*mm,1.6*mm,8*mm,lb);f.rotation.x=-Math.PI/2;put(t,f,0,0,0);put(root,t,-7,y-7,33);k.part('ties',t,{zoom:6})}}
 /* ---------- the Direkt link mobile: battery plate up, fins outwards, sockets to the left ---------- */
 const cy=-145,zU=70;
 {const U=unit(k,IL_BUILD,{sdi:'sdi',hdmiin:'hdmiin',hdmiout:'hdmiout',ant:'ant',sim:'sim',ip1:'ip1',ip2:'ip2',usb:'usb',power:'power',dc:'dc',tally:'tally',ifb:'ifb',battery:'battery'}),q=new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0));U.quaternion.setFromRotationMatrix(q);U.scale.setScalar(mm/.033);put(root,U,-7,cy+11,zU+45);rest(k,'unit',U,{zoom:9})}
 /* cover over the socket side */
 {const g=new T.Group,s=k.shape([[-122,0],[-122,72],[-120,79],[-115,83],[-108,85],[-80,85],[-80,82.4],[-108,82.4],[-113.5,81],[-117.6,77.5],[-119.4,72],[-119.4,0]].map(p=>p.map(v=>v*mm)));const m=k.ext(s,224*mm,b.body('#17181a',{roughness:.55}),.4*mm);m.rotation.x=Math.PI/2;m.position.y=112*mm;g.add(m);
  const cap=k.shape([[-121,1],[-121,72],[-115,82],[-108,84],[-81,84],[-81,1]].map(p=>p.map(v=>v*mm)));const t=k.ext(cap,2*mm,b.body('#17181a',{roughness:.55}),.4*mm);t.rotation.x=Math.PI/2;put(g,t,0,112,0);
  put(root,g,-7,cy,zU+0);k.part('cover',g,{zoom:9});k.extra('cover',g)}
};
}
