/* Canon RC-IP100: 3D model. All sizes are in mm, measured from the dimension drawing in the user manual (page 19) and the rear and underside drawings (page 5); labels from the maker's photos.
   Scale: 1 unit = 25 mm. Front is +z, up is +y, d = distance from the rear face. */
window.RCIP100_BUILD=k=>{
const T=k.T,ZM=d=>d-88.85,S=.04,PI=Math.PI,sc=k.group(k.scene,0,-1.2,0);
const blk=k.mat('#060607',{roughness:.8}),dk=k.mat('#050506',{roughness:.9}),pnl=k.mat('#040405',{roughness:.75}),gls=k.mat('#07080a',{roughness:.14,metalness:.2}),kn=k.mat('#08090a',{roughness:.7}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#dfe3e2';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>{const t=k.text(s,{h:h*S,color:ink,...o});t.scale.x*=.84;return t};
const flat=(c)=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const line=(p,pts,w,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),flat(c));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>v.push(a,b,c);
 for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rs[r][i],b=rs[r][j],c=rs[r+1][i],d=rs[r+1][j];tri(a,b,d);tri(a,d,c)}
 const cap=(q,f)=>{const g=T.ShapeUtils.triangulateShape,flat=q.map(p=>p),rg=[0,1,2].map(i=>Math.max(...q.map(p=>p[i]))-Math.min(...q.map(p=>p[i]))),ax=[0,1,2].filter(i=>i!=rg.indexOf(Math.min(...rg))),s=q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));for(const t of g(s,[]))f?tri(flat[t[0]],flat[t[1]],flat[t[2]]):tri(flat[t[2]],flat[t[1]],flat[t[0]])};
 if(c0)cap(rs[0],0);if(c1)cap(rs.at(-1),1);
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
/* ---- side view: 7.456 px per mm, x 1396 = rear face, y 1134 = table. Returns [d, h]: mm from the rear, mm above the table ---- */
const SP=([x,y])=>[(1396-x)/7.456,(1134-y)/7.456],ac=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
const TOPL=[...ac(1321,757,75,0,-81,9),[1310,683],[270,849],[246,854],[222,862],[200,871],[180,881],[160,893],[140,907],[122,921],[105,937],[93,949],[83,961],[76,973],[71,988],[71,1018],[73,1029],[80,1036],[90,1038]];
const CHEEK=[...TOPL,[1335,1038],...ac(1336,978,60,90,0,6).slice(1)].map(SP);
const prism=(q,xs,m,o)=>loft(xs.map(([x,s])=>{const cx=q.reduce((a,p)=>a+p[0],0)/q.length,cy=q.reduce((a,p)=>a+p[1],0)/q.length;return q.map(([d,h])=>[x,h+(s?-Math.sign(h-cy)*Math.min(s,Math.abs(h-cy)):0),ZM(d+(s?-Math.sign(d-cx)*Math.min(s,Math.abs(d-cx)):0))])}),m,o);
for(const s of [-1,1]){const o=prism(CHEEK,[[s*168,0],[s*174.2,0],[s*174.8,.25],[s*175,.7]],blk,{crease:26});sc.add(o);k.part('body',o,{zoom:18})}
/* ---- working surface: g lies in the sloped panel ---- */
const AN=Math.atan(166/1040),HP=d=>37.6+(151-d)*Math.tan(AN),g=G(sc,0,HP(89),ZM(89));g.rotation.x=-(PI/2-AN);
const X=p=>(p-996)/5.303,D=y=>(y-326)/5.303,Yd=d=>(89-d)/Math.cos(AN),P=(x,y)=>[X(x),Yd(D(y))],on=(o,x,y,z=0)=>put(g,o,...P(x,y),z);
const F=(x,y)=>[(x-1085)/1.4686,Yd((y-1186)/1.478)],L=(s,x,y,h=2.7,o)=>put(g,txt(s,h,o),...F(x,y),.12);
/* middle part: same outline, 0.6 mm lower; the working surface is a 3 mm plate with real openings */
const DP=3,down=d=>[d,HP(d)-DP/Math.cos(AN)];
{const q=TOPL.map(SP).map(([d,h])=>[d,h-.6]),a=q.findIndex(p=>Math.abs(p[0]-SP([270,849])[0])<.01);q.splice(a,0,[30,HP(30)],down(30),down(150),[150,HP(150)]);
 const o=prism([...q,[SP([90,0])[0],13],[.6,13],[0,13]],[[-168,0],[168,0]],blk,{crease:26});sc.add(o);k.part('body',o,{zoom:18});
 const bx=prism([[95,1037],[240,1119],[250,1121],[1385,1121],[1393,1117],[1396,1106],[1396,1037]].map(SP),[[-171.2,0],[171.2,0]],k.mat('#070708',{roughness:.85}),{crease:26});sc.add(bx);k.part('body',bx,{zoom:18})}
const rrp=(x0,y0,x1,y1,r)=>{const o=[];for(const [cx,cy,a] of [[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]])for(let i=0;i<=8;i++){const t=(a+i*11.25)*PI/180;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o};
const circ=(cx,cy,r,n=48)=>Array.from({length:n},(_,i)=>[cx+r*Math.cos(i/n*2*PI),cy+r*Math.sin(i/n*2*PI)]);
const BZ=[503,566,1339,1108],GL=[523,602,1319,1073];
{const sh=new T.Shape,f=(s,q)=>{q.forEach(([x,y],i)=>i?s.lineTo(x*S,y*S):s.moveTo(x*S,y*S));s.closePath()};f(sh,[[-168,Yd(150)],[168,Yd(150)],[168,Yd(30)],[-168,Yd(30)]]);
 for(const q of [rrp(...BZ,40),rrp(320,588,435,703,16),rrp(320,746,435,861,16),circ(218,646,38),circ(218,804,38),circ(1520,1030,43)]){const h=new T.Path;f(h,q.map(p=>P(...p)));sh.holes.push(h)}
 const o=k.mesh(new T.ExtrudeGeometry(sh,{depth:DP*S,bevelEnabled:false}),blk);o.position.z=-DP*S;g.add(o);k.part('body',o,{zoom:18});
 const rim=loft([rrp(...BZ,40).map(p=>[...P(...p),0]),rrp(...GL,14).map(p=>[...P(...p),-1.9])],k.mat('#0b0b0d',{roughness:.7}),{c0:0,c1:0,crease:20});g.add(rim);k.part('lcd',rim,{zoom:14});
 const gl=plate(rrp(...GL,14).map(p=>P(...p)),.3,gls,0);gl.position.z=-2.3*S;g.add(gl);k.part('lcd',gl,{zoom:14});
 const m=k.screen(148*S,86.8*S,1280,(c,w,h,s)=>{c.fillStyle='#050608';c.fillRect(0,0,w,h);if(!s?.lcd)return;const q=w/800,v=h/480;c.textBaseline='middle';c.textAlign='left';for(const [x,y,a,b,bg,bd,t,f,co] of s.lcd){if(bg){c.fillStyle=bg;c.fillRect(x*q,y*v,a*q,b*v)}if(bd){c.strokeStyle=bd;c.lineWidth=q;c.strokeRect((x+.5)*q,(y+.5)*v,(a-1)*q,(b-1)*v)}if(t){c.fillStyle=co;c.font=`500 ${f*q}px "Segoe UI","Open Sans",Arial,sans-serif`;c.fillText(t,x*q,(y+b/2)*v,(a+2)*q)}}});on(m,921,837.5,-1.9);k.part('lcd',m,{zoom:14,n:[0,-.5,1]})}
/* glossy band with the lamps */
{const q=[[-167.6,Yd(28.7)],[167.6,Yd(28.7)],[167.6,Yd(16)],[-167.6,Yd(16)]],o=plate(q,.12,k.mat('#020203',{roughness:.95}),0);g.add(o);k.part('body',o,{zoom:18})}
const lamp=(id,x,y,w,h,col)=>{const G1=new T.Group,m=flat('#8a8f91'),q=rb(w,h,.12,.35,dk,0);q.material=m;q.userData.ink=1;G1.add(rb(w+.7,h+.7,.08,.5,dk,0));G1.add(put(G1,q,0,0,.03));k.screens.push(s=>m.color.set(s.lit?.[id]?col:'#a9adae'));on(G1,x,y,.12);k.part(id,G1,{zoom:7,n:[0,-.5,1]})};
lamp('alarm',662,459,6.2,2.2,'#ff3a30');lamp('power',1235.5,456,4.1,2.7,'#5fe04a');
const L2=(s,x,y,h)=>put(g,txt(s,h),F(x,0)[0],Yd(y),.2);L2('ALARM',993,19.6,2.6);L2('POWER',1152,19.6,2.6);L2('REMOTE CAMERA CONTROLLER  RC-IP100',1262,21.6,2.6);
for(const [t,x,y] of [['F1',870,1254],['USER1',914,1253],['F2',870,1298],['USER2',914,1297],['F4',1231,1358],['F3',1307,1330],['PAN / TILT',1262,1233]])L(t,x,y);
{const t=txt('ZOOM',2.7);t.rotation.z=-9*PI/180;put(g,t,...F(897,1366.5),.12)}
/* arrow of the F3 dial, round the lever */
{const c=P(1633,698),R0=38.6,a0=-54,a1=-17,q=[];for(let i=0;i<=16;i++){const a=(a0+(a1-a0)*i/16)*PI/180;q.push([c[0]+R0*Math.cos(a),c[1]+R0*Math.sin(a)])}line(g,q,.35,.1);for(const [a,s] of [[a0,-1],[a1,1]]){const t=a*PI/180,p=[c[0]+R0*Math.cos(t),c[1]+R0*Math.sin(t)],u=[-Math.sin(t)*s,Math.cos(t)*s],n=[Math.cos(t),Math.sin(t)],o=plate([[p[0]+u[0]*2.2,p[1]+u[1]*2.2],[p[0]+n[0]*.9,p[1]+n[1]*.9],[p[0]-n[0]*.9,p[1]-n[1]*.9]].sort(()=>s),.02,k.mat(ink,{roughness:.8}),0);o.material.side=T.DoubleSide;o.position.z=.1*S;g.add(o)}}
/* ribbed ring: r0..r1 outer radius from z0 to z1 */
const rib=(r0,r1,z0,z1,n,dep,m=kn)=>{const R=(r,z)=>Array.from({length:n*4},(_,i)=>{const q=i%4,rr=q<2?r:r-dep,a=(Math.floor(i/4)+[.05,.5,.62,.93][q])/n*2*PI;return[rr*Math.cos(a),rr*Math.sin(a),z]});return loft([R(r0,z0),R(r1,z1)],m,{crease:20})};
const lat=(q,m)=>{const o=new T.Mesh(new T.LatheGeometry(q.map(([r,h])=>new T.Vector2(r*S,h*S)),72),m);o.rotation.x=PI/2;o.castShadow=true;return o};
/* dials F1, F2 and F4 */
const dial=(id,x,y,rc,r0,r1,h,dome)=>{const c=new T.Group,t=new T.Group;c.add(put(c,cyl(rc-.8,.3,dk),0,0,-DP));put(c,ring(rc,rc-.75,.3,kn),0,0,0);put(t,cyl(r0*.62,DP,dk),0,0,-DP+.2);if(dome){t.add(rib(r0,r0-.5,-1.2,h*.72,30,.3));t.add(lat([[r0-.55,h*.7],[r1,h*.8],[r1*.8,h*.93],[r1*.4,h*.99],[0,h]],kn))}else{t.add(rib(r0,r1,-1.2,h-.5,18,.4));t.add(lat([[r1-.35,h-.5],[r1-.6,h],[0,h]],kn))}put(t,box(.7,r1*.8,.25,k.mat('#151517',{roughness:.6})),0,r1*.45,h*(dome?.9:1));c.add(t);on(c,x,y,.02);k.part(id,c,{turn:t,zoom:8,n:[0,-.5,1]})};
dial('f1',218,646,7.9,4.6,4.1,9.1);dial('f2',218,804,7.9,4.6,4.1,9.1);dial('f4',1520,1030,8.9,6.9,6.1,11.8,1);
/* USER buttons */
for(const [id,y] of [['user1',645.5],['user2',803.5]]){const c=new T.Group,cap=new T.Group;put(c,frame(21.6,21.6,.35,1.1,3,kn),0,0,0);put(cap,rb(17.6,17.6,4.6,2,kn,.5),0,0,-2.6);put(cap,rb(13.6,13.6,.12,.4,k.mat('#0d0d0f',{roughness:.8}),0),0,0,2);c.add(cap);on(c,378,y,.02);k.part(id,c,{press:1,zoom:8,n:[0,-.5,1]})}
/* zoom rocker: 9 degrees, W left and T right, ends higher than the middle */
{const o=new T.Group,c=new T.Group;c.add(rb(53.2,14.6,1.1,2.6,dk,.3));const n=28,rs=[],H=u=>5+4.6*Math.abs(u)**2-(Math.abs(u)>.94?(Math.abs(u)-.94)*22:0);for(let i=0;i<=n;i++){const u=i/n*2-1,x=u*26,h=H(u),w=6.6-(Math.abs(u)>.94?(Math.abs(u)-.94)*18:0);rs.push([[x,-w,.9],[x,-w,h-1.2],[x,-w+.5,h-.4],[x,-w+1.4,h],[x,w-1.4,h],[x,w-.5,h-.4],[x,w,h-1.2],[x,w,.9]])}c.add(loft(rs,kn,{crease:30}));
 for(const s of [-1,1])for(let i=0;i<5;i++){const u=.68+i*.045,b=box(.4,10.4,.5,kn);b.rotation.y=-Math.atan(9.2*u/26)*s;put(c,b,s*u*26,0,H(u)-.05)}
 for(const [t,s] of [['W',-1],['T',1]]){const q=new T.Group;q.rotation.y=-Math.atan(9.2*.36/26)*s;q.add(txt(t,4.6,{color:'#8f9496'}));put(c,q,s*9.6,0,H(.37)+.12)}
 c.rotation.z=-9.2*PI/180;o.add(c);on(o,304,1031,.02);k.part('zoom',o,{zoom:9,n:[0,-.5,1]})}
/* pan and tilt lever, square to the panel; the grip on it is the F3 dial */
{const c=new T.Group;c.add(lat([[34.9,0],[34.7,.5],[29,3],[19.8,3],[19.6,2.6],[19.6,-.6],[18.8,-.6],[18.8,.5],[17.2,1.1],[16.4,-.2],[15.6,-.2],[15.4,1.3],[13.8,1.9],[13,.5],[12.2,.5],[12,2],[10.4,2.6],[9.6,1.2],[8.8,1.2],[8.6,2.6],[7,3.2],[6.2,1.9],[5.4,1.9],[5,3.6],[3,4.2],[0,4.2]],k.mat('#08080a',{roughness:.6})));
 c.add(lat([[29,3.02],[19.9,3.02]],kn));for(const x of [-1,1])for(const y of [-1,1]){put(c,cyl(1.7,.12,dk),x*16.4,y*16.3,3);put(c,cyl(1.35,.3,nik),x*16.4,y*16.3,3);for(const r of [0,PI/2]){const b=box(1.5,.35,.05,'#101214');b.rotation.z=r;put(c,b,x*16.4,y*16.3,3.31)}}
 put(c,cyl(2.4,22,nik),0,0,3);on(c,1633,698,.02);k.part('lever',c,{zoom:12,n:[0,-.5,1]});
 const f=new T.Group,z=22.5;f.add(lat([[0,z-8.6],[6,z-8.6],[6.3,z-8.2],[7.4,z+.2],[0,z+.2]],kn));f.add(lat([[0,z],[15.4,z],[15.8,z+.6],[17.1,z+9.6],[17.2,z+9.7]],kn));f.add(rib(17.25,17.95,z+9.6,z+16.6,72,.45));f.add(lat([[17.3,z+16.4],[18.1,z+16.9],[18.1,z+18],[17.3,z+18.5]],kn));f.add(rib(17.95,17.2,z+18.3,z+25.4,72,.45));f.add(lat([[17.1,z+25.3],[15.9,z+34.2],[15.4,z+34.7],[0,z+34.7]],kn));
 for(const s of [-1,1]){put(f,cyl(1.65,.1,dk),0,s*13,z+34.68);put(f,cyl(1,.12,k.mat('#26282a')),0,s*13,z+34.7)}
 const w=new T.Group;w.add(f);on(w,1633,698,.02);k.part('f3',w,{turn:f,zoom:11,n:[0,-.5,1]})}
/* ================= rear: x in mm as seen from the front ================= */
const rf=G(sc,0,0,ZM(0));rf.rotation.y=PI;const R=(o,x,h,z=.3)=>put(rf,o,-x,h,z),RP=(o,x,y,z)=>R(o,-(x-923)/5.057,(572-y)/5.057,z),PH=(x,y)=>[-(x-512.5)/2.203,1.2+(268-y)/2.203],RL=(s,x,y,h=2.7)=>R(txt(s,h),...PH(x,y),.42),rln=(q,w=.3)=>line(rf,q.map(p=>{const [a,h]=PH(...p);return[-a,h]}),w,.4);
{const p=plate([[-167.6,1.9],[167.6,1.9],[167.6,49.2],[-167.6,49.2]],.3,k.mat('#08090a',{roughness:.7}),.05);rf.add(p);k.part('panel',p,{zoom:18,at:[0,25*S,ZM(0)*S],n:[0,0,-1]})}
const scr=(x,y,r,m=k.mat('#1b1c1e',{metalness:.5,roughness:.45}))=>{const c=new T.Group;c.add(cyl(r,.9,m));for(const a of [0,PI/2]){const b=box(r*1.2,r*.32,.1,'#000000');b.rotation.z=a;put(c,b,0,0,.92)}RP(c,x,y);return c};
for(const [x,y] of [[720,347],[1201,347],[142,536],[911,536],[1708,536],[1657,470]])k.part('panel',scr(x,y,2.4),{zoom:18});k.part('panel',scr(1678,419,3.9,nik),{zoom:18});
{const c=new T.Group,t=new T.Group;c.add(rb(19.8,25.9,1.6,1.8,kn,.4));put(c,frame(14.6,21,1.2,1,.8,kn),0,0,1.5);const a=box(10.4,8,3.2,k.mat('#101113',{roughness:.5})),b=box(10.4,8,3.2,k.mat('#101113',{roughness:.5}));a.rotation.x=.24;b.rotation.x=.24;put(t,a,0,3.8,.7);put(t,b,0,-3.8,2.6);put(t,cyl(.6,.1,ink),0,5.4,2.35);c.add(t);RP(c,252,431);k.part('psw',c,{zoom:9});RL('POWER',218,176);rln([[184,197],[184,206]],.45);const q=[];for(let i=0;i<=20;i++)q.push([184+4.6*Math.cos(i*PI/10),225+4.6*Math.sin(i*PI/10)]);rln(q,.4)}
{/* clamp for the cable of the AC adapter */const c=new T.Group,q=[[-4.75,-19],[4.75,-19],[4.75,0]];for(let i=1;i<12;i++)q.push([4.75*Math.cos(i*PI/12),4.75*Math.sin(i*PI/12)]);q.push([-4.75,0]);c.add(plate(q,1.4,kn,.3));const lp=[],w=1.3;for(const [r,s] of [[4.4,1],[3.1,-1]]){const a=[];for(let i=0;i<=14;i++){const t=(-90+i*180/14)*PI/180;a.push([4.4+r*Math.cos(t),-12.9+r*1.35*Math.sin(t)])}s>0?lp.push(...a):lp.push(...a.reverse())}const e=loft([-4.75,4.75].map(x=>lp.map(([z,y])=>[x,y,z])),kn,{c0:0,c1:0,crease:40});c.add(e);put(c,cyl(2.6,1.1,nik),0,0,1.4);for(const a of [0,PI/2]){const b=box(2.8,.6,.1,'#101214');b.rotation.z=a;put(c,b,0,0,2.52)}RP(c,354,460);k.part('clamp',c,{zoom:8})}
{const c=new T.Group;c.add(rb(9.9,11.6,1,.5,kn,.2));put(c,ring(3.6,2.8,.5,kn),0,.6,1);put(c,cyl(2.8,.1,'#000000'),0,.6,1);put(c,cyl(1,.7,nik),0,.6,1);RP(c,582,464);k.part('dcin',c,{zoom:7});RL('DC 12V',362,189);const y=201;for(const [x,s] of [[350.5,1],[362,2],[373.5,3]]){const q=[];for(let i=0;i<=14;i++)q.push([x+3.4*Math.cos(i*PI/7),y+3.4*Math.sin(i*PI/7)]);rln(q,.26);if(s!=2)rln([[x-2,y],[x+2,y]],.26);if(s==3)rln([[x,y-2],[x,y+2]],.26)}rln([[354,y],[362,y]],.26);rln([[366,y],[370,y]],.26);R(cyl(.8,.05,ink),...PH(362,y),.4)}
const rj=(w,h,leds)=>{const g=new T.Group;g.add(frame(w,h,1.4,1.5,.8,met));g.add(put(g,box(w-3,h-3,.2,'#050505'),0,0,.15));const q=[[-6,-4.6],[6,-4.6],[6,1.4],[3.2,1.4],[3.2,3.4],[1.9,3.4],[1.9,4.9],[-1.9,4.9],[-1.9,3.4],[-3.2,3.4],[-3.2,1.4],[-6,1.4]];const f=k.shape([[-w/2+1.4,-h/2+1.4],[w/2-1.4,-h/2+1.4],[w/2-1.4,h/2-1.4],[-w/2+1.4,h/2-1.4]].map(p=>p.map(v=>v*S))),o=new T.Path;q.forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.3);for(let i=0;i<8;i++)put(g,box(.45,2.6,.3,gold),-3.6+i*1.03,-3,.3);if(leds)for(const s of [-1,1])put(g,box(2.6,1.5,.3,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.4,h/2-2.7,1);return g};
{const c=rj(17,14.2);put(c,rb(7,1.6,1.2,.4,kn,.1),0,-7.9);RP(c,673,462);k.part('lan',c,{zoom:7});RL('LAN',401,200)}
{const c=rj(17,14.2);put(c,rb(7,1.6,1.2,.4,kn,.1),0,-7.9);RP(c,1465,462);k.part('serial',c,{zoom:7});RL('SERIAL',749,199)}
{const c=new T.Group;c.add(frame(13.6,6.7,1.1,.8,.6,met));c.add(rb(12.4,5.4,.2,.3,k.mat('#050505'),0));put(c,box(10.2,1.9,.7,k.mat('#17181a')),0,1,.2);put(c,cyl(2.4,1,nik),0,6.3);for(const a of [0,PI/2]){const b=box(2.6,.6,.1,'#101214');b.rotation.z=a;put(c,b,0,6.3,1.02)}RP(c,782,474);k.part('service',c,{zoom:7});RL('SERVICE',449,200)}
{const c=new T.Group,d=(w,h,e)=>[[w/2-e,-h/2],[w/2,h/2],[-w/2,h/2],[-w/2+e,-h/2]];c.add(rb(30.4,6,.7,2.6,met,.2));c.add(rb(20.4,11.8,.7,2,met,.2));put(c,plate(d(18.6,10.2,1.8),1.8,met,.4),0,0,.5);put(c,plate(d(16.2,7.8,1.5),.2,k.mat('#17181a'),0),0,0,2.3);for(let i=0;i<5;i++)put(c,cyl(.65,.12,gold),(i-2)*2.76,1.4,2.5);for(let i=0;i<4;i++)put(c,cyl(.65,.12,gold),(i-1.5)*2.76,-1.4,2.5);for(const s of [-1,1]){put(c,cyl(2.6,1.8,nik,{seg:6}),s*12.5,0,.7);put(c,cyl(1.3,.1,'#0a0a0a'),s*12.5,0,2.5)}RP(c,1001,460);k.part('tally',c,{zoom:8});RL('TALLY',545,200)}
{const c=new T.Group;c.add(rb(23.3,7.7,1.2,.4,kn,.15));for(let i=0;i<8;i++){const x=(i-3.5)*2.54;put(c,box(1.5,3.6,.06,'#000000'),x,0,1.2);const s=box(1.3,1.6,.7,k.mat('#c9cdcd',{roughness:.6}));put(c,s,x,.95,1.2);k.screens.push(q=>s.position.y=(q.dip?.[i]?-.95:.95)*S)}RP(c,1170,463);k.part('setting',c,{zoom:7});RL('SETTING',618,199);for(let i=0;i<8;i++)RL(String(i+1),618+(i-3.5)*5.75,211,2.3);RL('ON',661,227);rln([[651,220],[651,231]],.3);rln([[649,228],[651,231],[653,228]],.3);rln([[597,199],[594,199],[594,206]],.25);rln([[639,199],[642,199],[642,206]],.25)}
/* ================= sides and underside ================= */
for(const s of [-1,1])for(const x of [312,1227]){const c=new T.Group;c.add(cyl(4,.4,kn));put(c,cyl(3.1,.6,k.mat('#2a2c2e',{metalness:.5,roughness:.45})),0,0,.1);for(const a of [0,PI/2]){const b=box(3.4,.9,.1,'#000000');b.rotation.z=a;put(c,b,0,0,.72)}const [d,h]=SP([x,1069]);c.rotation.y=s*PI/2;put(sc,c,s*171.2,h,ZM(d));k.part('body',c,{zoom:18})}
const UX=x=>-(x-886.5)/1.609,UD=y=>(y-838)/1.61,uf=(o,x,y,h=1.7)=>{const c=G(sc,UX(x),h,ZM(UD(y)));c.rotation.x=PI/2;c.add(o);return o};
for(const x of [665,1092])for(const y of [887,1060])k.part('feet',uf(cyl(12.4,1.7,k.mat('#1c1c1e',{roughness:.95})),x,y),{zoom:9,n:[0,-1,0]});
for(const [x,y] of [[750,881],[1003,900],[750,1048],[1003,1047]]){const c=new T.Group;c.add(ring(8.6,6.4,.2,kn));c.add(cyl(4.4,.4,k.mat('#2a2c2e',{metalness:.5,roughness:.45})));for(const a of [0,PI/2]){const b=box(4,.9,.1,'#000000');b.rotation.z=a;put(c,b,0,0,.45)}k.part('under',uf(c,x,y),{zoom:18,n:[0,-1,0]})}
k.part('rating',uf(rb(152/1.609,82/1.61,.12,.8,k.mat('#2b2d2e',{roughness:.7}),0),902,1049),{zoom:9,n:[0,-1,0]});k.part('macl',uf(rb(90/1.609,24/1.61,.12,.8,k.mat('#2b2d2e',{roughness:.7}),0),1023,1078),{zoom:9,n:[0,-1,0]});
};
