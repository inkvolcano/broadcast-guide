/* Headset of the Solidcom C1 and C1 Pro, 1 unit = 14 mm. Shape measured from the six views in Hollyland's Solidcom C1 quick guide V1.0.1 p. 8 (0.1466 mm per pixel there);
   size 186.9 x 75.6 x 188.6 mm from the C1 Pro Hub8S manual p. 8. Key layout of the C1 Pro: photos and the drawing on page 3 of the headset manual V2.0.0.
   HLHeadset(k,{type:'single'|'double'|'wired', pro:true}) */
window.HLHeadset=function(k,o={}){
 const H=HL(k,1/14),T=k.T,V=T.Vector3,m=H.m,S=.1466,W=.1613,root=H.group(null),X=x=>(x-660)*S,Y=y=>(796-y)*S,type=o.type||'single',pro=o.pro!==false,dbl=type=='double',wired=type=='wired';
 const body=()=>k.mat('#111716',{roughness:.5}),gloss=()=>k.mat('#0d1312',{roughness:.32}),blk='#0a0b0b',foam=()=>k.mat('#0b0c0c',{roughness:1}),ink='#8d9493',steel=()=>k.mat('#c5cacb',{metalness:.9,roughness:.22});
 /* tube with an oval section along points [x,y,z, half width across, half width in the plane, ] ; `bi` = direction across */
 const sweep=(P,bi,mt,seg=20,cap=true)=>{const v=[],R=[],B=new V(...bi).normalize();P.forEach((p,i)=>{const a=new V(...P[Math.max(0,i-1)].slice(0,3)),b=new V(...P[Math.min(P.length-1,i+1)].slice(0,3)),t=b.sub(a).normalize(),n=t.clone().cross(B).normalize(),r=[];for(let j=0;j<seg;j++){const w=j/seg*Math.PI*2;r.push([0,1,2].map(q=>p[q]+B.getComponent(q)*p[3]*Math.cos(w)+n.getComponent(q)*p[4]*Math.sin(w)))}R.push(r)});
  for(let i=0;i<R.length-1;i++)for(let j=0;j<seg;j++){const a=R[i][j],b=R[i][(j+1)%seg],c=R[i+1][j],d=R[i+1][(j+1)%seg];v.push(...a,...b,...d,...a,...d,...c)}
  if(cap)for(const [q,i] of [[R[0],0],[R[R.length-1],1]]){const c=P[i?P.length-1:0].slice(0,3);for(let j=0;j<seg;j++)v.push(...c,...(i?[...q[j],...q[(j+1)%seg]]:[...q[(j+1)%seg],...q[j]]))}return H.tris(v,mt)};
 const curve=(P,n)=>new T.CatmullRomCurve3(P.map(p=>new V(...p)),false,'centripetal').getPoints(n).map(p=>[p.x,p.y,p.z]);
 const tube=(P,r,mt,n=60,bi=[0,0,1])=>sweep(curve(P,n).map(p=>[...p,r,r]),bi,mt,14);
 const slab=(pts,d,mt,b=1,x=0)=>{const g=H.plate(pts.map(([a,c])=>[X(a),Y(c)]),d,mt,b);g.position.z=m(-d/2+x);return g};/* outline in the side view, thickness across */
 /* headband: padding outside, leather inside */
 const cx=788,ell=(rx,ry,a0,a1,n=48)=>{const l=[];for(let i=0;i<=n;i++){const t=(a0+(a1-a0)*i/n)*Math.PI/180;l.push([cx+rx*Math.cos(t),612-ry*Math.sin(t)])}return l};
 const band=(r1,r2,w,mt)=>{const g=slab([...ell(...r1,181,5),...ell(...r2,181,5).reverse()],w,mt,.5);root.add(g);return g};
 const bandG=H.group(root);for(const g of [band([475,452],[443,434],dbl?31:19.5,k.mat('#17191a',{roughness:.8})),band([477,464],[460,445],6.6,k.mat('#17191a',{roughness:.8})),band([443,434],[428,416],dbl?30:18.6,k.mat(pro?'#5a2f1c':'#131415',{roughness:.7}))]){/* the two-ear band gets narrower towards the ends */if(dbl)g.traverse(o=>{if(!o.isMesh)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++){const u=Math.max(0,Math.min(1,(q.getY(i)-m(Y(610)))/m(52))),f=.62+.38*Math.sin(u*Math.PI/2),z0=-g.position.z;q.setZ(i,z0+(q.getZ(i)-z0)*f)}q.needsUpdate=true});bandG.add(g)}k.part('band',bandG,{zoom:14,n:[0,1,0]});
 /* steel wire loops for the size */
 const wires=H.group(root),loop=P=>{const a=P.map(([x,y])=>[X(x),Y(y),-4.6]),b=P.map(([x,y])=>[X(x),Y(y),4.6]).reverse(),e=P[P.length-1],top=[X(e[0]),Y(e[1])+4,0];wires.add(tube([...a,[top[0],top[1]-1.2,-3.2],top,[top[0],top[1]-1.2,3.2],...b],1.05,steel(),90,[1,0,0]))};
 loop([[330,745],[318,680],[304,610],[295,520],[293,430],[305,352]]);loop([[1262,690],[1268,620],[1270,560],[1262,460],[1245,360],[1230,300]]);
 /* sliders and holders */
 const sl=H.group(root);const sb=(l,d)=>{const g=slab(l,d,gloss(),1.6);sl.add(g);return g};sb([[290,624],[380,606],[401,702],[316,732]],24.2);sb([[1198,562],[1295,566],[1290,677],[1196,658]],24.2);k.part('slider',wires,{zoom:12,n:[-1,.2,.4]});k.part('slider',sl,{zoom:12,n:[-1,.2,.4]});
 for(const z of [-7.5,7.5])for(const [x,y,s] of [[1196,610,-1],[392,655,1]]){const c=H.cyl(1.7,.5,k.mat('#b9bebf',{metalness:.8,roughness:.35}));c.rotation.y=s*Math.PI/2;H.put(root,c,X(x)+s*.1,Y(y),z);const d=H.cyl(.8,.1,blk,{seg:6});d.rotation.y=s*Math.PI/2;H.put(root,d,X(x)+s*.6,Y(y),z)}
 /* coiled leads */
 const coil=(P,r,n,w=.7)=>{const c=new T.CatmullRomCurve3(P.map(([x,y])=>new V(X(x),Y(y),0))),q=[];for(let i=0;i<=n*14;i++){const u=i/(n*14),p=c.getPoint(u),t=c.getTangent(u),s=new V(-t.y,t.x,0),a=u*n*Math.PI*2,e=Math.min(1,u*6,(1-u)*6)*r;q.push([p.x+s.x*Math.cos(a)*e,p.y+s.y*Math.cos(a)*e,Math.sin(a)*e])}root.add(sweep(q.map(p=>[...p,w,w]),[0,0,1],k.mat('#0c0d0d',{roughness:.6}),8))};
 coil([[385,700],[425,765],[465,850],[500,890],[478,965]],3.2,6);
 /* ---- ear cup with the keys. Local: z = outwards, y = up along the cup, x = towards the B key */
 const cup=(mir)=>{const g=new T.Group;root.add(g);const n=[-.883,-.469],u=[-.469,.883],O=[601,mir?1076:1131];g.position.set(m(mir?-(X(O[0]))+2*X(cx):X(O[0])),m(Y(O[1])),0);const M=new T.Matrix4;
  if(!mir)M.makeBasis(new V(0,0,1),new V(u[0],u[1],0),new V(n[0],n[1],0));else M.makeBasis(new V(0,0,-1),new V(-u[0],u[1],0),new V(-n[0],n[1],0));g.quaternion.setFromRotationMatrix(M);return g};
 const y3=(y,b)=>(1281-(y+b)/.803)*S,x3=x=>(x-277)*W,z=s=>s*S,sym=l=>H.ccw([...l,...l.slice().reverse().filter(([x])=>x!=277).map(([x,y])=>[554-x,y])]);
 const cupBody=(g,mir)=>{const Q=(l,b)=>sym(l).map(([x,y])=>[x3(x),y3(y,b)]);
  const O=Q([[277,820],[372,815],[405,838],[446,880],[463,935],[463,1065],[446,1092],[402,1128],[366,1147],[338,1147]],37),I=H.inset(O,1.6),Bk=H.inset(O,4.5);
  g.add(H.loft([[z(2),Bk],[z(20),H.inset(O,.6)],[z(60),O],[z(88),O],[z(103),I]],gloss())[0]);
  const P=Q([[277,866],[330,866],[420,932],[420,1062],[350,1134]],22),P2=H.inset(P,1.4),P3=H.inset(P,2.6);
  g.add(H.loft([[z(98),P],[z(128),P],[z(134),P2],[z(134),P3],[z(130),P3]],body(),{front:false})[0]);H.put(g,H.plate(P3,.6,k.mat('#141817',{roughness:.75}),.1),0,0,z(131));
  /* round cap above the panel */
  const c=H.group(g,0,(1281-1077)*S,z(96));c.add(H.cyl(7.9,z(26),gloss()));H.put(c,H.ring(7.7,6.2,.7,gloss()),0,0,z(26));H.put(c,H.cyl(6.2,.3,'#1b1f1e'),0,0,z(26));
  /* cushion */
  const pd=H.group(g),R=dbl?43:31,t=dbl?25:17;pd.add(H.lathe([[0,-t+3.2],[R*.42,-t+2],[R*.62,-t+.4],[R*.78,-t],[R*.92,-t+2],[R,-t*.62],[R,-t*.3],[R*.95,-2.2],[R*.86,-.6],[0,-.6]].map(([r,a])=>[r,a]).reverse(),dbl?k.mat('#0f1011',{roughness:.45}):foam(),56));k.part('speaker',pd,{zoom:12,n:[0,0,-1]});
  /* fork */
  const L=[[277,770],[277,700],[350,695],[354,712],[376,730],[410,782],[468,835],[509,886],[482,1002],[462,1000],[474,970],[486,893],[440,853],[400,815],[345,775]],F=sym(L.slice(1)),pts=[];
  {const r=L.slice(1),l=r.slice().reverse().map(([x,y])=>[554-x,y]).filter(([x])=>x!=277),all=[...r,[277,770],...l];for(const [x,y] of all)pts.push([x3(x),y3(y,46),(y+46)/.803])}
  const w=pts.reduce((s,a,i)=>{const b=pts[(i+1)%pts.length];return s+a[0]*b[1]-b[0]*a[1]},0)<0?pts.slice().reverse():pts,lp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,(t-936)/380));
  g.add(H.loft([[0,w.map(([x,y,t])=>[x,y,z(lp(17,35,t))])],[0,w.map(([x,y,t])=>[x,y,z(lp(122,70,t))])]],gloss())[0]);
  for(const s of [-1,1]){const c=H.cyl(2.6,3,'#1b1f1e');c.rotation.y=s*Math.PI/2;H.put(g,c,s*29.2,y3(990,46),z(52))}
  /* foot of the shell that carries the boom */
  const ft=H.rr(22.6,17,8,0,(1281-1512)*S);g.add(H.loft([[z(5),H.inset(ft,1.2)],[z(12),ft],[z(82),ft],[z(90),H.inset(ft,1)]],gloss())[0]);
  return {P3}};
 const A=cup(0);cupBody(A,0);
 {const h=slab([[312,745],[380,726],[418,822],[322,876],[305,822],[318,790]],24,gloss(),1.6);root.add(h)}
 const pz=z(131)+.6,panel=H.group(A,0,2.9,pz);
 const key=(id,x,y,mk,p={})=>{const g=H.group(panel,x,y,0);mk(g);k.part(id,g,{press:.03,zoom:4.6,n:[0,0,1],...p});return g};
 const rub=()=>k.mat('#1d2221',{roughness:.85});
 if(pro&&!wired){key('hvolup',0,10.5,g=>{g.add(H.cyl(3.1,1,rub()));H.put(g,k.box(m(2.6),m(.55),m(.05),ink),0,0,1.02);H.put(g,k.box(m(.55),m(2.6),m(.05),ink),0,0,1.02)});
  key('hvoldn',0,-10.5,g=>{g.add(H.cyl(3.1,1,rub()));H.put(g,k.box(m(2.6),m(.55),m(.05),ink),0,0,1.02)});
  for(const [id,x,l] of [['ha',-12,'A'],['hb',12,'B']])key(id,x,0,g=>{g.add(H.plate(H.rr(6.4,5.8,1.9),1,rub(),.25));const t=k.screen(m(4.4),m(4.4),96,(c,w,h,s)=>{const on=((s.head||{}).grp||'').includes(l);c.fillStyle='#2a302f';c.fillRect(0,0,w,h);c.fillStyle=on?'#ff9a2e':'#5d6463';c.font='600 '+h*.9+'px Barlow,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l,w/2,h*.54)});H.put(g,t,0,0,1.03)})}
 /* plain C1: volume and A/B only, from the product photo of the front (0.1225 mm per pixel) */
 if(!pro&&!wired){for(const [id,y,r] of [['hvolup',8.2,5],['hvoldn',-8,3.1]])key(id,0,y,g=>{g.add(H.ring(r+.35,r,.12,'#050606'));g.add(H.cyl(r,.7,rub()));H.put(g,k.box(m(r*1.05),m(.6),m(.05),ink),0,0,.72);if(id=='hvolup')H.put(g,k.box(m(.6),m(r*1.05),m(.05),ink),0,0,.72)});
  for(const [id,x,l] of [['ha',-11.6,'A'],['hb',11.6,'B']])key(id,x,-2.2,g=>{g.add(H.plate(H.rr(6.6,6.4,1.6),1.2,rub(),.25));const t=k.screen(m(4.2),m(4.2),96,(c,w,h)=>{c.fillStyle='#2a302f';c.fillRect(0,0,w,h);c.fillStyle='#d5dad8';c.font='700 '+h*.9+'px Barlow,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l,w/2,h*.54)});H.put(g,t,0,0,1.23)})}
 if(pro){key('htalk',0,0,g=>{g.add(H.ring(5.4,4.9,.5,'#0b0d0d'));g.add(H.cyl(4.8,1.1,k.mat('#2b2f2e',{roughness:.6})));H.put(g,H.capsule(0,-.2,0,1.6,.85,.06,ink),0,0,1.1);H.put(g,H.ring(1.7,1.35,.05,ink),0,.2,1.1);H.put(g,k.box(m(3.6),m(1.7),m(.06),'#2b2f2e'),0,1.35,1.09);H.put(g,H.capsule(0,.2,0,1.6,.85,.06,ink),0,0,1.12);H.put(g,k.box(m(.4),m(1.4),m(.05),ink),0,-2,1.1);const s=H.capsule(-2.4,2.3,2.2,-2.2,.22,.05,ink);H.put(g,s,s.position.x/m(1),s.position.y/m(1),1.2)});
  key('hencmic',wired?-9.5:-12,wired?10.5:-11.5,g=>{g.add(H.cyl(1.5,.3,k.mat('#8b9190',{metalness:.7,roughness:.4})));for(const [x,y] of [[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]])H.put(g,H.cyl(.18,.05,'#000000',{seg:8}),x,y,.3)},{press:0})}
 key('hplate',0,-18,g=>{g.add(H.plate(H.rr(19.6,4.8,.8),.35,k.mat(o.plate||'#8f1f1a',{roughness:.5}),.1));H.put(g,H.text(pro?'Solidcom C1 Pro':'Solidcom C1',1.7,'#e9d9d6'),0,0,.38)},{press:0});
 /* sides of the cup: USB-C towards the front, power on the other side */
 {const mk=(s,id)=>{const f=new T.Group;f.position.set(m(s*23.9),m(-21.7),m(z(48)));f.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new V(0,0,-s),new V(s*.73,.68,0).normalize(),new V(s*.68,-.73,0).normalize()));A.add(f);const g=H.group(f);H.put(g,H.box(12,9.4,1.2,1.6,'#151a19',.3),0,0,-.6);
   if(id=='husb'){const u=H.usbc(8.6,3);u.rotation.z=0;H.put(g,u,0,0,.65)}else{H.put(g,H.box(7.4,3.4,.15,1.4,'#050606',.03),0,0,.6);H.put(g,H.box(3.2,2.8,1.5,.6,'#2a302f',.3),-1.4,0,.6);for(let i=-1;i<2;i++)H.put(g,k.box(m(.25),m(2.2),m(.15),blk),-1.4+i*.8,0,2.1)}k.part(id,g,{zoom:6,n:[0,0,1]})};if(!wired){mk(1,'husb');mk(-1,'hpower')}}
 /* ---- microphone boom, drawn pointing up along the cup; the pivot is at the foot */
 const boom=()=>{const g=new T.Group,q=([s,t])=>[0,(1281-t)*S,z(s)],P=[[[94,1532],6.9,6.1],[[118,1532],7,6.6],[[142,1524],7,7.2],[[160,1506],7,7],[[172,1480],7,5.6],[[176,1440],6.9,4.4],[[178,1380],6.4,3.7],[[180,1300],5.9,3.2],[[183,1200],5.2,3],[[186,1100],4.7,2.8],[[188,1010],4.5,2.75],[[189,968],4.5,2.7]].map(([a,b,c])=>[...q(a),b,c]);
  g.add(sweep(P,[1,0,0],gloss(),24));for(const s of [-1,1])g.add((()=>{const c=H.capsule(0,(1281-1390)*S,0,(1281-1030)*S,1.25,.35,'#090c0c');c.rotation.set(0,s*Math.PI/2,Math.PI/2,'YXZ');c.position.set(m(s*5),m((1281-1210)*S),m(z(182)));return c})());
  /* gooseneck: from v1 pixels to local */
  const L=(x,y)=>{const dx=x-601,dy=y-1131;return [0,-(dx*.469+dy*.883)*S,(dx*-.883+dy*.469)*S]};const c=curve([[285,945],[240,865],[190,775],[160,690],[140,610],[130,545]].map(p=>L(...p)),70);g.add(sweep(c.map(p=>[...p,1.75,1.75]),[1,0,0],k.mat('#1a1c1c',{metalness:.5,roughness:.5}),12));
  for(let i=1;i<c.length-1;i++){const r=new T.Mesh(new T.TorusGeometry(m(1.8),m(.28),6,14),k.mat('#2b2e2e',{metalness:.6,roughness:.45}));r.position.set(...c[i].map(m));r.quaternion.setFromUnitVectors(new V(0,0,1),new V(c[i+1][0]-c[i-1][0],c[i+1][1]-c[i-1][1],c[i+1][2]-c[i-1][2]).normalize());g.add(r)}
  const a=new V(...L(130,548)),b=new V(...L(114,455)),d=b.clone().sub(a).normalize(),f=new T.Group;f.position.set(...a.toArray().map(m));f.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new V(1,0,0),d,new V(1,0,0).cross(d)));g.add(f);/* f: y = along to the tip, z = outwards */
  {const pl=H.loft([[-1.5,H.rr(8.6,6.4,1.8)],[0,H.rr(9.6,7.4,2)],[11,H.rr(14.6,11,2.6)],[13.6,H.rr(14.4,10.8,2.6)]],gloss())[0];pl.rotation.x=-Math.PI/2;f.add(pl)}
  if(pro){const e=H.group(f,0,6.6,4.6);e.rotation.x=-.16;e.add(H.box(6.2,9.6,.9,1.6,'#0b0d0d',.3));const w=k.screen(m(4),m(1.7),64,(c,W,h,s)=>{c.fillStyle=(s.head||{}).enc===0?'#050505':'#ffd21a';c.fillRect(0,0,W,h)});H.put(e,w,0,2.3,.93);const n=H.box(4,2.6,1.3,.9,'#2a302f',.3);H.put(e,n,0,-.4,.8);for(const y of [-.6,0,.6])H.put(e,k.box(m(2.6),m(.2),m(.1),blk),0,-.4+y,2.1);H.put(e,H.text('ENC',1.5,'#9aa19f'),0,-3.2,.93);k.part('henc',e,{zoom:4.4,n:[0,0,1]})}
  if(pro||!wired){const e=H.group(f,0,6,-4.5);e.rotation.set(Math.PI+.16,0,Math.PI,'XYZ');e.add(H.box(3.4,4.6,.5,1,'#0b0d0d',.1));const w=k.screen(m(1.9),m(2.9),48,(c,W,h,s)=>{const v=(s.head||{}).led||'green';c.fillStyle={green:'#35c759',blue:'#3aa0ff',red:'#ff3b30',off:'#2a2f2f'}[v];c.fillRect(0,0,W,h)});H.put(e,w,0,0,.53);k.part('hled',e,{zoom:4.4,n:[0,0,1]})}
  {const p=H.group(f,0,12.6,0),r=dbl?13.5:9.4,l=dbl?[[r*.55,-.4],[r*.72,1],[r*.86,6],[r*.98,14],[r,20],[r*.93,26],[r*.7,31.5],[r*.4,34],[0,34.8]]:[[7,-.3],[8,.8],[9,7],[9.4,14],[9.2,20],[8.5,25],[7.6,27.2],[5.6,28.4],[0,28.8]],n=H.lathe([[0,-.3],...l],foam(),36);n.rotation.x=0;const w=new T.Group;w.add(n);n.rotation.set(-Math.PI/2,0,0);p.add(w);k.part('hmic',p,{zoom:10,n:[0,0,1]})}
  k.part('hboom',g,{zoom:16,n:[0,0,1]});return g};
 {const py=(1281-1532)*S,mk=a=>{const p=H.group(A,0,py,0);p.rotation.z=a;const b=boom();b.position.y=m(-py);p.add(b);return p};const dn=mk(-97*Math.PI/180);k.extra('boomup',dn,true);k.extra('boomup',mk(0))}
 /* ---- the other side */
 if(!dbl){const g=new T.Group,n=[.974,-.228],u=[.228,.974];g.position.set(m(X(1185)),m(Y(905)),0);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new V(0,0,-1),new V(u[0],u[1],0),new V(n[0],n[1],0)));root.add(g);const s0=1185*.974+905*.228,Z=s=>(s-s0)*S,h=19.3;
  root.add(slab([[1229,680],[1297,698],[1299,792],[1270,830],[1196,800],[1200,772],[1216,750]],25,gloss(),1.4));
  const oct=(w,hh,c)=>H.ccw([[-w+c,hh],[w-c,hh],[w,hh-c],[w,-hh+c],[w-c,-hh],[-w+c,-hh],[-w,-hh+c],[-w,hh-c]]),dy=-.4;
  const bx=H.group(g,0,dy,0);const O=oct(30.9,h,7),F=oct(25.6,h-1,4.5);bx.add(H.loft([[Z(1345),H.inset(O,1)],[Z(1352),O],[Z(1392),O],[Z(1440),F],[Z(1451),H.inset(F,1.4)]],gloss())[0]);H.put(bx,H.plate(oct(18,h-2.4,1),.2,k.mat('#151a19',{roughness:.7}),.05),0,0,Z(1451)-.05);
  if(!wired){const l=H.group(bx,-31.2,1,Z(1392));l.add(H.box(4,11,5.6,1,'#1d2322',.4));for(let i=0;i<5;i++)H.put(l,k.box(m(3),m(.35),m(.2),blk),0,2.6-i*1.1,5.6);H.put(bx,k.box(m(.3),m(2*h-6),m(4),blk),-19,0,Z(1449));k.part('hbatt',bx,{zoom:12,n:[0,0,1]})}else k.part('hrest',bx,{zoom:12,n:[0,0,1]});
  const p=H.group(g,0,dy+.4,0),a=H.rr(59.6,38.6,11);p.add(H.loft([[Z(1261),H.inset(a,8)],[Z(1263),H.inset(a,5)],[Z(1272),H.inset(a,1.8)],[Z(1288),a],[Z(1330),a],[Z(1346),H.inset(a,2)]].map(([q,l])=>[q,l]),k.mat('#101111',{roughness:.6}))[0]);k.part('hrest',p,{zoom:12,n:[0,0,-1]});coil([[1209,664],[1190,700],[1180,730],[1212,750]],3,3)}
 else{const B=cup(1);cupBody(B,1);const h=slab([[312,745],[380,726],[418,822],[322,876],[305,822],[318,790]].map(([x,y])=>[2*cx-x,y-55]),24,gloss(),1.6);root.add(h);const b=H.group(B,0,(1281-1470)*S,z(60));b.add(H.box(32,13,z(50),2,'#141918',.5));for(let i=0;i<5;i++)H.put(b,k.box(m(9),m(.35),m(.2),blk),0,1.6-i*1.1,z(50));k.part('hbatt',b,{zoom:9,n:[0,0,1]})}
 /* cable of the wired headset, shortened */
 if(wired){const g=H.group(root),a=[X(690),Y(1405),0];g.add(tube([a,[a[0]+7,a[1]-12,0]],3.2,'#0b0c0c',12));const c=H.group(g);const P=[[a[0]+7,a[1]-12,0],[a[0]+12,a[1]-30,1],[a[0]-8,a[1]-62,3],[a[0]-45,a[1]-66,4],[a[0]-66,a[1]-42,3],[a[0]-48,a[1]-18,1],[a[0]-14,a[1]-24,-2],[a[0]+6,a[1]-52,-5],[a[0]+36,a[1]-68,-4],[a[0]+68,a[1]-62,0]];c.add(tube(P,1.6,k.mat('#0b0c0c',{roughness:.5}),140));
  const p=new T.Group;p.position.set(m(a[0]+68),m(a[1]-62),0);p.quaternion.setFromUnitVectors(new V(0,0,1),new V(.97,.24,0).normalize());g.add(p);p.add(H.lathe([[0,-1],[2,-1],[3.6,3],[4.4,8],[4.4,18],[0,18]],'#0d0e0e'));for(let i=0;i<4;i++)H.put(p,H.ring(4.6,3.8,.8,'#0a0a0a'),0,0,5+i*3);const cr=steel();if(!pro){/* C1: 3.5 mm plug, 4 poles, with a lock nut */p.add(H.lathe([[0,18],[3.6,18],[3.6,20],[0,20]],cr));p.add(H.lathe([[0,20],[4.6,20],[4.8,20.6],[4.8,27],[4.4,27.6],[0,27.6]],steel()));for(let j=0;j<16;j++){const t=j/16*Math.PI*2,b=k.box(m(.4),m(.5),m(6),steel());b.position.set(m(4.8*Math.cos(t)),m(4.8*Math.sin(t)),m(24));b.rotation.z=t;p.add(b)}p.add(H.lathe([[0,27],[1.75,27],[1.75,38.4],[1.5,38.8],[1.75,40],[1.2,42],[0,42.4]],cr));for(const q of [30.6,33.4,36.2])H.put(p,H.cyl(1.79,.5,'#0a0a0a'),0,0,q)}else{p.add(H.lathe([[0,18],[5,18],[5.2,19],[5.2,31],[4.6,32],[3.5,32],[3.5,42],[3.1,42],[3.1,33],[0,33]],cr));for(let i=0;i<5;i++)H.put(p,H.ring(5.5,5,.9,steel()),0,0,20+i*2.2);for(let j=0;j<8;j++){const t=j/8*Math.PI*2;H.put(p,H.cyl(.3,5,H.gold(),{seg:8}),2*Math.cos(t),2*Math.sin(t),33)}for(const y of [-.6,.6])H.put(p,H.cyl(.3,5,H.gold(),{seg:8}),0,y,33);}k.part('hplug',p,{zoom:7,n:[0,0,1]})}
 return {A,root}};
