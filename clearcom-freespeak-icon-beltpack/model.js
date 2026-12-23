/* FreeSpeak Icon beltpack FSIC-BP19, 3D model. Sizes in mm, 1 unit = 12 mm. 134.87 wide, 108.46 high, 48.77 deep with clip (datasheet).
   Shapes are measured from Clear-Com's line drawings and square-on product pictures. x right, y up from the feet, z towards you (the side with the keys 1 to 4). */
function buildIcon(k){
 const T=k.T,U=1/12,m=v=>v*U,Y0=53,V=(x,y,z)=>new T.Vector3(x*U,(y-Y0)*U,z*U);
 const C={rub:'#26292b',blue:'#364960',lo:'#27374b',navy:'#091b48',key:'#7d8385',ink:'#eef2f4',lbl:'#3d434b'};
 const lin=c=>new T.Color(c).convertSRGBToLinear(),cen=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing','dot(normalize(vNormal),normalize(vViewPosition))>-.05'))},/* no stray pixels along very thin triangles */
  mat=(c,o={})=>Object.assign(new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.5),envMapIntensity:o.metalness>.5?.9:.55,roughness:.6,metalness:.05,side:T.DoubleSide,...o}),{onBeforeCompile:cen});
 const rub=()=>mat(C.rub,{roughness:.74}),blue=()=>mat(C.blue),grey=()=>mat(C.key,{roughness:.55}),steel=()=>mat('#989a98',{metalness:.85,roughness:.38}),nick=()=>mat('#d2cdbf',{metalness:.85,roughness:.28}),ink=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
 const lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)},tab=(q,v)=>{if(v<=q[0][0])return q[0][1];for(let i=1;i<q.length;i++)if(v<=q[i][0])return lerp(q[i-1][1],q[i][1],(v-q[i-1][0])/(q[i][0]-q[i-1][0]));return q[q.length-1][1]};


 /* ---- the curved body: front and back faces ---- */
 const tilt=y=>4.6*(1-ss(-34,80,y))*1.12+ss(14,0,y)*1.2,ZF=(x,y)=>21-6.2*(x/67)**2-tilt(y),ZB=(x,y=60)=>-20.9-4.6*(x/59)**2+1.8*(1-Math.min(1,y/95));
 const top=z=>104.6-.155*z,drop=x=>{const q=Math.max(0,Math.min(1,(Math.abs(x)-50)/17.6));return 15*(1-Math.sqrt(1-q*q))},low=z=>91.1-.15*z;
 /* solid: an outline (mm) given depth, cut into small triangles, then bent by map(a,b,t) -> [x,y,z] in mm */
 const solid=(shape,d,map,mt,b=0,max=5)=>{if(Array.isArray(shape))shape=k.shape(shape);b=Math.min(b,d/2.2);const g=new T.ExtrudeGeometry(shape,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:3,curveSegments:14});g.translate(0,0,b);
  const P=g.attributes.position.array,out=[];const NA=g.attributes.normal.array;let sn;const nl=[];const tri=(a,b,c,n)=>{const l=[[a,b],[b,c],[c,a]].map(([p,q])=>(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2),i=l.indexOf(Math.max(...l));if(n>26||l[i]<max*max){out.push(a,b,c);nl.push(sn,sn,sn);return}
   const [p,q,r]=i==0?[a,b,c]:i==1?[b,c,a]:[c,a,b],h=[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2];tri(p,h,r,n+1);tri(h,q,r,n+1)};
  for(let i=0;i<P.length;i+=9){sn=new T.Vector3(NA[i],NA[i+1],NA[i+2]);if(Math.abs(P[i+2]-P[i+5])<1e-6&&Math.abs(P[i+2]-P[i+8])<1e-6)sn.set(0,0,P[i+2]<d/2?-1:1);tri([P[i],P[i+1],P[i+2]],[P[i+3],P[i+4],P[i+5]],[P[i+6],P[i+7],P[i+8]],0)}
  const pos=[],W=out.map(p=>map(...p));for(const w of W)pos.push(w[0]*U,(w[1]-Y0)*U,w[2]*U);
  /* smooth normals, but keep edges sharper than about 40 degrees */
  const H=new Map,N=[],A=new T.Vector3,B=new T.Vector3,D=new T.Vector3,e=.05;W.forEach((w,i)=>{const n=nl[i],p=out[i];A.set(Math.abs(n.z)<.7?0:1,0,Math.abs(n.z)<.7?1:0);A.addScaledVector(n,-A.dot(n)).normalize();B.crossVectors(n,A);
   const df=v=>{const a=map(p[0]+v.x*e,p[1]+v.y*e,p[2]+v.z*e),b=map(p[0]-v.x*e,p[1]-v.y*e,p[2]-v.z*e);return new T.Vector3(a[0]-b[0],a[1]-b[1],a[2]-b[2])};const q=df(A).cross(df(B)).normalize(),key=w.map(v=>Math.round(v*50)).join();(H.get(key)||H.set(key,[]).get(key)).push(q);N.push([key,q])});
  const nn=[];for(const [key,n] of N){const s=new T.Vector3;for(const q of H.get(key))if(q.dot(n)>.77)s.add(q);if(!s.lengthSq())s.copy(n);s.normalize();nn.push(s.x,s.y,s.z)}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setAttribute('normal',new T.Float32BufferAttribute(nn,3));return k.mesh(q,mt)};
 const add=o=>{k.scene.add(o);return o},rr=(x,y,w,h,r,s=new T.Shape)=>{r=Math.min(r,w/2,h/2);const a=x-w/2,b=y-h/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.absarc(a+w-r,b+r,r,-Math.PI/2,0);s.lineTo(a+w,b+h-r);s.absarc(a+w-r,b+h-r,r,0,Math.PI/2);s.lineTo(a+r,b+h);s.absarc(a+r,b+h-r,r,Math.PI/2,Math.PI);s.lineTo(a,b+r);s.absarc(a+r,b+r,r,Math.PI,Math.PI*1.5);return s};
/* picture coordinates to mm */
 const fx=p=>(p-1000)*.0741,fy=p=>(1512-p)*.0754,FP=l=>l.map(([x,y])=>[fx(x),fy(y)]),mir=l=>l.map(([x,y])=>[2000-x,y]).reverse();
 const onF=off=>(a,b,t)=>[a,b,ZF(a,b)+off+t],front=(sh,off,d,mt,b,max)=>solid(sh,d,onF(off),mt,b,max);
 const bx=p=>(p-1000)*.0738,byy=p=>(1530-p)*.0749,BP=l=>l.map(([x,y])=>[bx(x),byy(y)]),back=(sh,off,d,mt,b,max)=>solid(sh,d,(a,q,t)=>[-a,q,ZB(-a,q)-off-t],mt,b,max);
 /* a flat label that follows the front */
 const onFront=(o,x,y,off,rot=0)=>{const g=o.geometry,{width:w,height:h}=g.parameters,q=new T.PlaneGeometry(w,h,24,4);if(rot)q.rotateZ(rot);const p=q.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/U+x,b=p.getY(i)/U+y;p.setXYZ(i,a*U,(b-Y0)*U,(ZF(a,b)+off)*U)}o.geometry=q;return o};


 /* ---- core: dark inside, only seen through gaps ---- */
 const plan=(hw,f,b)=>{const p=[];for(let i=-10;i<=10;i++)p.push([hw*i/10,-(21-6.2*(hw*i/10/67)**2-f)]);for(let i=10;i>=-10;i--)p.push([hw*i/10,-(-20.9-4.6*(hw*i/10/59)**2+b)]);return k.shape(p)};
 const up=(y0,y1)=>(a,b,t)=>{const y=y0+t*(y1-y0)/10,z=-b;return [a,y,z-tilt(y)*ss(-6,14,z)+(ZB(a,y)-ZB(a,95))*ss(6,-12,z)]};
 const HX=-37.2,HZ=-3.4,cs=plan(55.8,2.9,1.4);{const h=new T.Path;h.absarc(HX,-HZ,8.7,0,Math.PI*2);cs.holes.push(h)}
 add(solid(cs,10,up(4.4,63.4),blue(),0,6));add(solid(plan(37,2.9,1.4),10,up(63.3,76.6),mat('#14171b'),0,8));
 add(solid(plan(55.8,2.9,1.4),10,(a,b,t)=>{const z=-b;return [a,lerp(76.5,top(z)-7,t/10),z-tilt(80)*ss(-6,14,z)]},blue(),0,8));

 /* ---- rubber ring around the top: higher at the front and back than at the sides ---- */
 {const o=[],n=[];for(let i=-20;i<=20;i++){const x=65*i/20;o.push([x,-(21-6.2*(x/67)**2)])}o.push([66.8,-13.6],[67.3,-11],[67.4,7.4],[66.9,8.9],[60.2,24.2],[59,25.4]);for(let i=20;i>=-20;i--){const x=58*i/20;o.push([x,20.9+4.6*(x/59)**2])}o.push([-59,25.4],[-60.2,24.2],[-66.9,8.9],[-67.4,7.4],[-67.3,-11],[-66.8,-13.6]);
  for(let i=-20;i<=20;i++){const x=61.5*i/20;n.push([x,-(16.5-6.2*(x/67)**2)])}n.push([63.2,-10.2],[63.6,-8.4],[63.6,7],[57.6,20],[56,20.9]);for(let i=20;i>=-20;i--){const x=55*i/20;n.push([x,16.6+4.6*(x/59)**2])}n.push([-56,20.9],[-57.6,20],[-63.6,7],[-63.6,-8.4],[-63.2,-10.2]);
  const s=k.shape(o);s.holes.push(new T.Path(n.map(([x,y])=>new T.Vector2(x,y))));
  add(solid(s,10,(a,b,t)=>{const z=-b,y1=top(z)-drop(a),y0=Math.min(low(z),y1-.6),q=t<.9?t/.9*.09:.09+(t-.9)/9.1*.91,y=lerp(y0,y1,q);return [a,y,z]},rub(),.9,3))}

 /* ---- side panels: seen from the side, u = z and v = y ---- */
 const slant=z=>67-.47*.8*Math.log(1+Math.exp((-7.4-z)/.8)),sm=(a,c)=>Math.min(a,c)-.6*Math.log(1+Math.exp(-Math.abs(a-c)/.6));/* rounded minimum: no hard crease */
 const wy=(y,z)=>{const q=(top(z)-y)/15;return q>=1?67.6:50+17.6*Math.sqrt(1-(1-q)**2)};
 const su=p=>(p-982)*.0754-7.4,sv=p=>p<1330?(1502-p)*.0754:Math.max(.5,12.97-(p-1330)*.0622),SP2=l=>l.map(([x,y])=>[su(x),sv(y)]);
 const side=(l,sd,mt,b=.4,d=11.2,off=0,holes=[])=>{const f=l=>l.map(([z,y])=>[sd>0?-z:z,y]),s=k.shape(f(l));for(const h of holes)s.holes.push(new T.Path(f(h).map(([x,y])=>new T.Vector2(x,y))));return solid(s,d,(a,q,t)=>{const z=sd>0?-a:a;return [sd*(sm(slant(z),wy(q,z)+.1)-d+t+off),q,z]},mt,b,2.4)};
 const arc=(x,y,r,a,b,n=6)=>{const o=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;o.push([x+r*Math.cos(t),y+r*Math.sin(t)])}return o};
 const Lo=SP2([[1192,690],[1146,1332],[1130,1385],[1085,1440],[1040,1470],[990,1484]]),Lb=SP2([[990,1484],[940,1470],[880,1430],[850,1395],[812,1370],[800,1200],[795,690]]);
 for(const sd of [1,-1]){
  add(side([...Lo,[su(990),sv(690)]],sd,blue(),0,11.2,-.5));add(side([[su(990),sv(690)],...Lb],sd,blue(),0,11.2,-.5));
  add(side(SP2([[1195,470],[1195,322],[1180,308],[985,272],[985,470]]),sd,blue(),0,11.2,-.5));add(side(SP2([[985,470],[985,272],[810,246],[793,258],[790,470]]),sd,blue(),0,11.2,-.5));
  /* raised edges */
  add(side(SP2([[1196,470],[1196,322],[1181,306],[810,245],[792,257],[789,470],[803,470],[806,268],[815,262],[1170,322],[1182,334],[1182,470]]),sd,blue(),.3,1.2,0));
  add(side(SP2([[1193,690],[1144,1336],[1134,1336],[1174,690]]),sd,blue(),.3,1.2,0));
  /* frame around the wheel */
  const O=[...arc(su(838),sv(498),3.2,90,180),...arc(su(838),sv(652),3.2,180,270),[su(1192),sv(700)],[su(1192),sv(458)]],I=[...arc(su(842),sv(507),1.4,180,90),...arc(su(1148),sv(507),1.2,90,0),...arc(su(1148),sv(637),1.2,0,-90),...arc(su(842),sv(637),1.4,-90,-180)];
  add(side(O,sd,blue(),.7,8,.5,[I]));
  /* seam between the front and back halves */
  for(const [a,b] of [[700,1484],[330,452]])add(side(SP2([[980,a],[984,a],[984,b],[980,b]]),sd,mat('#0d1014'),0,.3,-.4));for(const l of [[[960,318],[985,330],[985,336],[958,323]],[[790,286],[960,318],[960,323],[790,291]]])add(side(SP2(l),sd,mat('#0d1014'),0,.3,-.4));
  /* rubber band that runs under the side, and the foot */
  add(solid([...Lb.slice().reverse().slice(2),...Lo.slice().reverse().slice(0,5),...SP2([[1196,1340],[1190,1390],[1165,1440],[1120,1485],[1060,1515],[990,1526],[920,1516],[868,1490],[826,1450],[803,1400],[798,1345]])].map(([z,y])=>[sd>0?-z:z,y]),8,(a,b,t)=>{const z=sd>0?-a:a;return [sd*(slant(z)+.2-8+t),b,z]},rub(),.5,3));
  for(const [z0,z1,mt] of [[-18.2,-16,rub()],[-16,6,blue()],[6,10.2,rub()]]){const o=k.rbox(m(7.6),m(7),m(z1-z0),m(.8),mt,m(.2));o.position.copy(V(sd*59,3.5,z0));add(o)}
 }
 /* charging contacts on the right side, a finger groove on the left side. On the right the picture runs the other way */
 const ru=p=>(1012-p)*.0754-7.4;
 {const c=new T.Group;add(c);c.add(side([[842,1217],[985,1222],[996,1235],[992,1468],[960,1455],[900,1420],[862,1370],[850,1300]].map(([x,y])=>[ru(x),sv(y)]).reverse(),1,mat('#1d2a3c'),.1,.4,-.2));c.add(side([[916,1309],[930,1309],[930,1369],[916,1369]].map(([x,y])=>[ru(x),sv(y)]).reverse(),1,mat('#12357a'),0,.3,0));for(const [a,b] of [[877,916],[930,976]])c.add(side([[a,1309],[b,1309],[b,1369],[a,1369]].map(([x,y])=>[ru(x),sv(y)]).reverse(),1,mat('#e0a640',{metalness:.7,roughness:.35}),.1,.4,.1));k.part('contacts',c,{n:[1,0,0],zoom:8})}
 add(side([...SP2([[1142,1340],[985,1346]]),...arc(su(990),sv(1375),2.2,90,250),...SP2([[1125,1403]])],-1,mat(C.lo),0,.3,-.42));

 /* ---- rubber: front frame with the key tray, back strips ---- */
 {const o=[];for(let i=0;i<=14;i++){const x=-(50+17.2*Math.sin(i/14*Math.PI/2));o.push([x,Math.min(97,top(ZF(x,95))-drop(x))])}
  const l=[...o,...FP([[92,425],[118,455],[136,490],[136,590],[120,615],[95,650],[97,900],[103,1200],[110,1290],[120,1360],[135,1400],[152,1418]])],i=FP([[272,1418],[265,1250],[255,1205],[213,1150],[203,1100],[195,700],[193,350],[200,312],[230,291],[280,288],[390,289],[488,445],[505,475],[535,496]]),mm=l=>l.map(([x,y])=>[-x,y]).reverse();
  add(front([...l,...i,...mm(i),...mm(l)],-6.45,6.4,rub(),1.2,4));add(front(FP([[196,284],[1804,284],[1804,288],[196,288]]),-.03,.06,mat('#0d0f11'),0))}
 {const l=[[205,280],[172,280],[166,600],[180,1000],[193,1400],[205,1470]],i=[[262,1470],[255,1345],[300,1310],[318,1250],[345,1195],[330,1120],[327,280]],L2=[...l,...i];for(const q of [L2,mir(L2)])add(back(k.shape(BP(q)),-6,6,rub(),1,4))}
 for(const p of [270,1732]){const x=-bx(p),y=byy(1278),c=k.cyl(m(3.7),m(.2),mat('#050607'));c.rotation.y=Math.PI;c.position.copy(V(x,y,ZB(x,y)-.15));add(c)}

 /* ---- front plates with real grooves ---- */
 const stad=(px,y0,y1,w=43)=>rr(fx(px),fy((y0+y1)/2),w*.0741,(y1-y0)*.0754,9,new T.Path),plate=(l,holes,off,d)=>{const s=k.shape(FP(l));s.holes.push(...holes);return add(front(s,off,d,blue(),.18,4))};
 const sl=[];for(let i=0;i<11;i++)sl.push([725,1015+i*27.2,i%2?64:74]);
 const SP=sl.map(([x,y,w])=>rr(fx(x),fy(y),w*.0741,20*.0754,9,new T.Path)),MC=[1237,1263,1288].map((y,i)=>rr(fx(1609),fy(y),(i==1?70:62)*.0741,17*.0754,9,new T.Path));
 plate([[188,284],[488,284],[488,1452],[188,1452]],[stad(258,968,1165),...[326,393,458].map(q=>stad(q,970,1322))],-3,.9);
 plate([[1510,284],[1812,284],[1812,1452],[1510,1452]],[stad(1745,968,1165),stad(1675,970,1322),stad(1610,970,1213),stad(1540,970,1326),...MC],-3,.9);
 const CB=[];for(let i=0;i<=16;i++){const x=1507-i*(1507-491)/16;CB.push([x,1453+7*(1-((x-1000)/508)**2)])}
 plate([[491,284],[1507,284],...CB],[...[523,589,655,795,1203,1270,1339,1407,1474].map(p=>stad(p,970,1328)),...[860,1136].flatMap(p=>[stad(p,970,1035),stad(p,1275,1332)]),...SP],-3,1.4);
 add(front(FP([[196,676],[1806,676],[1806,680],[196,680]]),-1.68,.12,mat('#0f141b'),0,5));
 {const s=new T.Group;for(const [x,y,w] of sl)s.add(front(rr(fx(x),fy(y),w*.0741,1.45,9),-2.95,.3,mat('#050607'),0));add(s);k.part('speaker',s,{n:[0,0,1],zoom:9});const c=new T.Group;for(const y of [1237,1263,1288])c.add(front(rr(fx(1609),fy(y),5,1.3,9),-2.98,.3,mat('#050607'),0));add(c);k.part('mic',c,{n:[0,0,1],zoom:8})}
 /* round badge: the maker's emblem is left out on purpose */
 {const g=k.group(null,m(fx(1001)),m(fy(1134)-Y0),m(ZF(0,fy(1134))-1.7));g.rotation.x=.09;const q=[[12.2,0],[12,.6],[10,1.35],[6,1.9],[0,2.1]],h=new T.LatheGeometry(q.map(([r,z])=>new T.Vector2(m(r),m(z))),56);h.rotateX(Math.PI/2);g.add(k.mesh(h,mat('#2a3da0',{roughness:.16})))}
 {add(onFront(k.text('FreeSpeak ICON™',{h:m(4.5),color:C.ink}),fx(1003),fy(833),-1.5));const q=onFront(k.text('MENU',{h:m(1.9),color:C.ink}),fx(1766),fy(478),-2,-Math.PI/2);add(q);for(const s of [0,1])add(front(FP([[1752,403],[1766,403],[1766,406],[1755,406],[1755,428],[1752,428]].map(([x,y])=>[x,s?951-y:y])),-2.08,.08,ink(C.ink),0))}

 /* ---- keys on the front ---- */
 const key=(id,l,z0,d,extra,o={})=>{const b=new T.Group;b.add(front(FP(l),z0,d,grey(),.35,4));if(extra)extra(b);add(b);k.part(id,b,{press:1,n:[0,0,1],zoom:7,...o});return b};
 const dots=(xs,y,z,r=1)=>b=>{for(const x of xs){const c=front(rr(fx(x),fy(y),2*r,2*r,r),z,.45,grey(),.2);b.add(c)}},hole=(l,z=-.25)=>add(front(FP(l),z,.3,mat('#0a0b0d'),0));
 hole([[470,370],[704,370],[704,466],[520,466]]);for(const [a,b] of [[739,979],[1012,1256]])hole([[a,370],[b,370],[b,466],[a,466]]);hole([[1289,369],[1524,369],[1472,464],[1289,464]]);
 key('k4',[[478,375],[698,377],[698,460],[532,460],[512,448]],0,1.3,dots([518,570,621,672],420,1.2));key('k3',[[745,377],[973,377],[973,461],[745,461]],0,1.3,dots([800,859,917],422,1.2));
 key('k2',[[1018,377],[1250,377],[1250,460],[1018,460]],0,1.3,dots([1083,1186],420,1.2));key('k1',[[1295,375],[1516,375],[1480,445],[1460,458],[1295,458]],0,1.3,dots([1408],418,1.2));
 /* + and - keys: volume D on the left, volume C on the right */
 const sign=(x,y,plus)=>b=>{for(const [w,h] of plus?[[54,8],[8,54]]:[[54,8]])b.add(front(rr(fx(x),fy(y),w*.0741,h*.0754,.3),-.1,.35,grey(),.1))};
 for(const [id,q] of [['volD',x=>x],['volC',x=>2000-x]]){const f=l=>id=='volD'?l.map(([x,y])=>[q(x),y]):l.map(([x,y])=>[q(x),y]).reverse(),s=new T.Group;add(s);
  s.add(front(FP(f([[242,369],[381,369],[445,466],[445,512],[388,622],[243,622]])),-2.2,.25,mat('#0a0b0d'),0));s.add(front(FP(f([[250,470],[436,470],[436,520],[250,520]])),-2.1,1,grey(),.2));k.part(id,s,{n:[0,0,1],zoom:7});
  key(id,f([[248,375],[378,375],[436,466],[437,470],[249,470]]),-1.9,1.9,sign(q(322),424,1));key(id,f([[250,520],[435,520],[384,615],[251,615]]),-1.9,1.9,sign(q(325),567,0))}
 /* reply key with raised letters */
 {hole([[869,524],[1124,524],[1124,629],[869,629]],-1.75);const b=new T.Group;add(b);b.add(front(rr(fx(997),fy(576),241*.0741,92*.0754,1),-1.6,1.9,grey(),.45,4));const t=onFront(k.text('REPLY',{h:m(3.4),color:'#d3d7d8'}),fx(997),fy(576),.36);b.add(t);k.part('reply',b,{press:1,n:[0,0,1],zoom:7})}

 /* ---- top: blue panel, display, keys A to D. Local x points to the wearer's right, local y to the front ---- */
 const tg=k.group(null,0,m(top(0)-6.2-Y0),0),n0=new T.Vector3(0,1,.155).normalize(),r0=new T.Vector3(-1,0,0);tg.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r0,new T.Vector3().crossVectors(n0,r0),n0));
 const tx=p=>(p-1000)*.0737,ty=p=>21-(p-480)*.0737,TP=l=>l.map(([x,y])=>[m(tx(x)),m(ty(y))]),TN=[0,.93,.36],tp=(l,d,mt,b=.3)=>k.ext(k.shape(TP(l)),m(d),mt,m(b));
 {const p=[];for(let i=0;i<=20;i++){const x=145+i*85.5,q=(x-1000)/855;p.push([x,530+70*q*q])}p.push([1875,865],[1785,1052]);for(let i=1;i<20;i++){const x=1785-i*78.5,q=(x-1000)/785;p.push([x,996+57*q*q])}p.push([215,1052],[125,865]);k.put(tg,tp(p,1.4,mat(C.navy,{roughness:.16}),0),0,0,m(-1.4))}
 {const g=new T.Group,W=66.2,H=18;k.put(g,k.rbox(m(W),m(H),m(.05),m(.2),mat('#07090d',{roughness:.2}),0),0,0,0);k.put(g,k.screen(m(64),m(16),1024,iconLcd),0,0,m(.08));k.put(tg,g,m(tx(994)),m(ty(790)),m(.04));k.part('lcd',g,{n:TN,zoom:7});k.put(tg,k.text('FreeSpeak ICON™',{h:m(2.3),color:C.ink}),m(tx(1008)),m(ty(613)),m(.08))}
 const tkey=(id,l,x,y,h,rot)=>{const g=new T.Group;g.add(tp(l,3.7,grey(),.6));const t=k.text(id.toUpperCase(),{h:m(h),color:'#ffffff'});t.material.color.set(C.lbl);t.rotation.z=rot;k.put(g,t,m(tx(x)),m(ty(y)),m(3.74));tg.add(g);k.part(id,g,{press:1,n:TN,zoom:7});k.screens.push(s=>t.material.color.set(s.on===false?C.lbl:'#2fc45c'))};
 tkey('a',[[203,688],[448,640],[460,650],[458,828],[446,836],[198,800]],327,735,6,0);tkey('b',[[1596,647],[1785,682],[1796,698],[1795,795],[1604,834],[1592,825]],1692,735,5.2,0);tkey('c',[[222,839],[362,860],[380,874],[421,962],[412,976],[285,976],[262,962],[212,850]],313,912,4.3,.25);tkey('d',[[1642,862],[1772,843],[1780,852],[1722,966],[1702,982],[1588,982],[1581,970],[1624,876]],1677,916,4.3,-.5);

 /* ---- volume wheels in the sides ---- */
 const wheel=(id,sd,n)=>{const pr=[[0,0],[12.4,0],[13.4,.5],[13.8,1.6],[14,3],[14,9.4],[13.8,10.4],[13.2,11.3],[12.2,11.7],[0,11.7]],nu=n*12,v=[],ix=[];pr.forEach(([r,z],j)=>{for(let i=0;i<=nu;i++){const f=(i%12)/12,w=.2,d=j>1&&j<8?1.1*(1-ss(0,w,Math.abs(f-.5))):0,a=i/nu*Math.PI*2;v.push(Math.cos(a)*(r-d)*U,Math.sin(a)*(r-d)*U,z*U)}});
  for(let j=0;j<pr.length-1;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
  const p=k.group(null,m(sd*50.8),m(64-Y0),m(-6.6)),o=new T.Group;p.rotation.x=-Math.PI/2;o.add(k.mesh(g,mat('#1d2022',{roughness:.5})));p.add(o);k.part(id,o,{turn:1,n:[sd,0,.1],zoom:9})};
 wheel('wheelB',-1,18);wheel('wheelA',1,18);

 /* ---- back: panels, battery door, strap bar, rings, clip ---- */
 const bp=(l,off=-1.2,d=1.1,mt=blue(),b=.25)=>back(BP(l),off,d,mt,b,5);
 const sideP=[[322,245],[322,1195],[300,1250],[258,1330],[258,1455],[275,1480],[467,1480],[467,245]];add(bp(sideP));add(bp(mir(sideP.map(([x,y])=>[x==467?737:x,y]))));
 add(bp([[322,264],[1678,264],[1678,276],[322,276]],-1.3,1.25,mat('#0d1014'),0));
 const door=new T.Group;add(door);door.add(bp([[472,280],[472,1476],[1259,1476],[1259,280]]));for(const y of [802,840,878,916,954])door.add(bp([[558,y-9],[558,y+9],[754,y+9],[754,y-9]],-.1,.4,blue(),.15));door.add(bp([[566,992],[655,1022],[748,992]],-.1,.4,blue(),.15));door.add(bp([[615,1197],[615,1355],[1120,1355],[1120,1197]],-.12,.1,mat(C.lo),0));
 {const o=solid([[-19.3,-3.2],[38.3,-3.2],[38.3,-18.6],[20,-17.9],[0,-17.7],[-19.3,-18]],.7,(a,b,t)=>[a,4.45-t,b],blue(),.15);door.add(o)}
 k.part('battery',door,{n:[0,0,-1],zoom:12});
 {const g=new T.Group;add(g);g.add(back(rr(bx(1001),byy(403),1068*.0738,15.2,1.8),.1,.8,steel(),.15));
  for(const sd of [-1,1]){const cx=bx(sd<0?345:1655),z=x=>ZB(x)-1.5,pts=[[6.2,-6.9],[3,-6.9],[0,-6.9],[-2.8,-6.5],[-5.4,-5],[-7.3,-2.8],[-8,0],[-7.3,2.8],[-5.4,5],[-2.8,6.5],[0,6.9],[3,6.9],[6.2,6.9]].map(([a,b])=>{const X=-(cx+(sd<0?a:-a));return V(X,byy(405)+b,z(X))});const cv=new T.CatmullRomCurve3(pts,true,'catmullrom',.3);g.add(k.mesh(new T.TubeGeometry(cv,90,m(.95),10,true),nick()));
   g.add(back(rr(bx(sd<0?430:1572),byy(408),5.2,9.8,.5),.6,1.9,steel(),.4));const p=[[395,345],[285,345],[258,380],[258,438],[285,470],[395,470]];add(back(BP(sd<0?p:mir(p)),-1,1.6,blue(),.4))}
  k.part('strap',g,{n:[0,0,-1],zoom:10})}
 {const zc=y=>23.6+(y<48?3*((48-y)/9.5)**2:0)+2.2*ss(60,98,y),s=k.shape(BP([[760,190],[1245,190],[1245,280],[1240,450],[1222,700],[1206,870],[1201,910],[1190,945],[1172,975],[1148,998],[1120,1010],[1085,1013],[915,1013],[880,1010],[852,998],[828,975],[810,945],[799,910],[793,850],[780,700],[768,450],[760,280]]));
  for(const [x,y,t] of [[1000,345,228],[855,452,340],[1155,452,340]]){const h=new T.Path,X=bx(x),Y=byy(y),R=4.05,r=2.1,q=Math.acos(r/R),yt=byy(t)-r;h.moveTo(X+r,yt);h.absarc(X,yt,r,0,Math.PI,false);h.lineTo(X-r,Y+Math.sin(q)*R);h.absarc(X,Y,R,Math.PI-q,Math.PI*2+q,false);h.closePath();s.holes.push(h)}
  const c=new T.Group;add(c);c.add(solid(s,1,(a,b,t)=>[-a,b,-(zc(b)-1+t)],steel(),.15,3));const Yt=99.6,f=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI;f.push([-24.1-2.5*Math.cos(a),Yt+2.1*Math.sin(a)])}for(let i=12;i>=0;i--){const a=i/12*Math.PI;f.push([-24.1-1.5*Math.cos(a),Yt+1.1*Math.sin(a)])}
  c.add(solid(f.map(([z,y])=>[-z,y]),35.8,(a,b,t)=>[t-18,b,-a],steel(),.1,4));c.add(solid([[-17.2,83],[17.2,83],[17.2,99.7],[-17.2,99.7]],.6,(a,b,t)=>[-a,b,-(21.5+t)],mat('#8b8f8e',{metalness:.8,roughness:.45}),0,6));k.part('clip',c,{n:[0,0,-1],zoom:13});
  const w=k.group(null,0,m(byy(340)-Y0),m(-22));w.rotation.y=Math.PI;w.add(k.cyl(m(2.6),m(1.3),mat('#17191b')));k.put(w,k.cyl(m(1.2),m(.05),'#4c5254',{seg:6}),0,0,m(1.3))}

 /* ---- bottom: seen from below, x right, z up ---- */
 const bt=k.group(null,0,m(4.4-Y0),0);bt.rotation.x=Math.PI/2;const qx=p=>(p-1000)*.0737,qz=p=>21.5-(p-505)*.0737,BN=[0,-.93,.36],q=(l,d,mt,b=.3)=>k.ext(k.shape(l.map(([x,y])=>[m(qx(x)),m(qz(y))])),m(d),mt,m(b)),lathe=(pts,mt,seg=48)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 {const d=k.group(bt,m(HX),m(HZ),0);d.add(lathe([[8.2,-13],[8.2,-1.2]],mat('#3a3a38',{roughness:.6})));d.add(lathe([[8.2,-1.3],[8.6,-.6],[9.2,.3],[10.4,.7],[11.1,.6],[11.4,-.1],[11.4,-.6]],nick()));const fl=k.cyl(m(8.2),m(.4),mat('#0c0d0f'));k.put(d,fl,0,0,m(-12));for(const [x,y] of [[498,783],[448,813],[460,868],[512,895]]){const p=lathe([[1.1,0],[1.1,7.4],[.7,8.2],[0,8.4]],nick(),20);k.put(d,p,m(qx(x)-HX+.3),m(qz(y)-HZ-.2),m(-11.6))}
  k.put(d,k.box(m(2.6),m(1.7),m(7),mat('#c7a34a',{metalness:.7,roughness:.35})),m(6.7),m(.2),m(-8));k.part('headset',d,{n:BN,zoom:7})}
 {const g=new T.Group;bt.add(g);g.add(k.ext(rr(m(qx(765)),m(qz(734)),m(11.8),m(8.3),m(4)),m(2),grey(),m(.4)));k.put(g,k.rbox(m(6.6),m(10.5),m(1.5),m(.8),grey(),m(.3)),m(qx(885)),m(qz(727)),0);const h=k.cyl(m(1.7),m(8.4),grey());h.rotation.x=Math.PI/2;h.position.set(m(qx(941)),m(qz(738)+4.2),m(1));g.add(h);k.part('usb',g,{n:BN,zoom:6})}
 {const g=new T.Group;bt.add(g);k.put(g,k.rbox(m(7.4),m(2.6),m(.2),m(.2),mat('#060708'),0),m(qx(1096)),m(qz(700)),m(.05));g.add(q([[1005,730],[1020,718],[1172,718],[1187,730],[1187,825],[1172,840],[1020,840],[1005,825]],2.1,mat(C.lo),.5));const t=q([[1062,826],[1130,826],[1096,783]],.25,mat('#24344a'),.05);t.position.z=m(2.05);g.add(t);k.part('latch',g,{press:1,n:BN,zoom:6})}
 {bt.add(q([[1228,705],[1545,705],[1545,780],[1228,780]],.15,mat('#1d2a3c'),0));for(const [a,b] of [[1238,1350],[1418,1533]]){const g=new T.Group;bt.add(g);g.add(q([[a,712],[b,712],[b,768],[a,768]],2,grey(),.4));k.part('master',g,{press:1,n:BN,zoom:6})}bt.add(q([[1350,716],[1418,716],[1418,764],[1350,764]],1.2,grey(),.2))}
 {const g=k.group(bt,m(qx(1595)),m(qz(785)),0);g.add(lathe([[3.5,0],[3.5,.7],[2.9,.7],[2.8,.1]],mat(C.lo)));const b=new T.Group;g.add(b);b.add(lathe([[2.65,0],[2.65,1.1],[2.3,1.4],[0,1.45]],grey()));const s=new T.Mesh(new T.RingGeometry(m(1.35),m(2),40,1,Math.PI/2+.42,Math.PI*2-.84),ink('#eef1f2'));s.userData.ink=1;k.put(b,s,0,0,m(1.5));const l=new T.Mesh(new T.PlaneGeometry(m(.6),m(1)),ink('#eef1f2'));l.userData.ink=1;k.put(b,l,0,m(1.75),m(1.5));k.part('power',b,{press:1,n:BN,zoom:6})}
 {const g=k.group(bt,m(qx(1688)),m(qz(820)),0);g.add(lathe([[3.6,0],[3.6,.8],[2.9,.8],[2.7,.1]],mat(C.lo)));const d=new T.Group;g.add(d);d.add(lathe([[2.6,0],[2.6,.7],[2.2,1],[1.5,.7],[1.3,.2]],nick()));const l=new T.Mesh(new T.SphereGeometry(m(1.4),20,12),ink('#b9c0bf'));l.userData.ink=1;l.scale.z=.5;k.put(d,l,0,0,m(.35));k.part('light',d,{n:BN,zoom:6});k.screens.push(s=>l.material.color.set(s.torch?'#ffffff':'#8d9896'))}
 k.put(bt,k.text('FSIC-BP19',{h:m(1.8),color:C.ink}),m(qx(1627)),m(qz(970)),m(.12));
 for(const l of [[[665,1000],[668,1000],[703,830],[727,801],[1000,798],[1000,795],[725,798],[700,828]],[[1190,795],[1190,798],[1533,798],[1548,828],[1578,884],[1600,892],[1755,892],[1755,889],[1601,889],[1581,882],[1551,827],[1535,795]]])bt.add(q(l,.06,mat('#0c1219'),0));
}
