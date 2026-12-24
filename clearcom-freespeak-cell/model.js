/* FreeSpeak Cell beltpack FSC-BP-C, 3D model. Sizes in mm, 1 unit = 12 mm. 134.87 wide, 108.46 high, 48.77 deep with clip (datasheet).
   The case below the top is the same as that of the FreeSpeak Edge beltpack: laid over each other, Clear-Com's front photos of the two match. The top cap, top panel, reply key, battery bay and SIM cover
   are measured from the photos of the FreeSpeak Cell on its product page. x right, y up from the feet, z towards you (the side with the keys 1 to 4). */
function buildCell(k){
 const T=k.T,U=1/12,m=v=>v*U,Y0=51,V=(x,y,z)=>new T.Vector3(x*U,(y-Y0)*U,z*U);
 const C={rub:'#26292b',blue:'#42546c',lo:'#34445a',key:'#7d8486',ink:'#e8edf0',lbl:'#3d444e'};
 const lin=c=>new T.Color(c).convertSRGBToLinear(),cen=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing','dot(normalize(vNormal),normalize(vViewPosition))>-.05'))},/* no stray pixels along very thin triangles */
  mat=(c,o={})=>Object.assign(new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.5),envMapIntensity:o.metalness>.5?.9:.55,roughness:.6,metalness:.05,side:T.DoubleSide,...o}),{onBeforeCompile:cen});
 const rub=()=>mat(C.rub,{roughness:.74}),blue=()=>mat(C.blue),grey=()=>mat(C.key,{roughness:.55}),steel=()=>mat('#989a98',{metalness:.85,roughness:.38}),nick=()=>mat('#d2cdbf',{metalness:.85,roughness:.28}),ink=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
 const lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)},tab=(q,v)=>{if(v<=q[0][0])return q[0][1];for(let i=1;i<q.length;i++)if(v<=q[i][0])return lerp(q[i-1][1],q[i][1],(v-q[i-1][0])/(q[i][0]-q[i-1][0]));return q[q.length-1][1]};

 /* ---- the curved body: front and back faces ---- */
 const tilt=y=>tab([[0,5],[8,3.6],[15,2.5],[24,1.5],[45,.4],[78,0]],y),ZF=(x,y)=>21-5.3*(x/67)**2-tilt(y)-ss(52,62,Math.abs(x))*2*ss(16,2,y),ZB=(x,y=50)=>-17-4.3*(x/61)**2+ss(48,58,Math.abs(x))*6*(1-ss(3,17,y));
 const top=z=>101.4-.16*z,rim=z=>105.2-.16*z,/* side edge of the rubber cap */capLow=z=>rim(z)-10.6;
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
 const fx=p=>(p-1000)*.0773,fy=p=>(1445-p)*.0793,FP=l=>l.map(([x,y])=>[fx(x),fy(y)]),mir=l=>l.map(([x,y])=>[2000-x,y]).reverse();
 const onF=off=>(a,b,t)=>[a,b,ZF(a,b)+off+t],front=(sh,off,d,mt,b,max)=>solid(sh,d,onF(off),mt,b,max);
 const bx=p=>(p-1005)*.0757,byy=p=>(1490-p)*.076,BP=l=>l.map(([x,y])=>[bx(x),byy(y)]),back=(sh,off,d,mt,b,max)=>solid(sh,d,(a,q,t)=>[-a,q,ZB(-a,q)-off-t],mt,b,max);
 /* a flat label that follows the front */
 const onFront=(o,x,y,off,rot=0)=>{const g=o.geometry,{width:w,height:h}=g.parameters,q=new T.PlaneGeometry(w,h,24,4);if(rot)q.rotateZ(rot);const p=q.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/U+x,b=p.getY(i)/U+y;p.setXYZ(i,a*U,(b-Y0)*U,(ZF(a,b)+off)*U)}o.geometry=q;return o};

 /* ---- core: dark inside, only seen through gaps ---- */
 const plan=(hw,f,b,hole,bay)=>{const p=[];for(let i=-10;i<=10;i++)p.push([hw*i/10,-(21-5.3*(hw*i/10/67)**2-f)]);const bk=x=>-(-17-4.3*(x/61)**2+b);for(let i=10;i>=-10;i--){const x=hw*i/10;if(bay&&x>-20.4&&x<38.9)continue;if(bay&&x<=-20.4&&hw*(i+1)/10>-20.4)p.push([38.9,bk(38.9)],[38.9,-.9],[-20.4,-.9],[-20.4,bk(-20.4)]);p.push([x,bk(x)])}const s=k.shape(p);if(hole){const h=new T.Path;h.absarc(hole[0],-hole[1],hole[2],0,Math.PI*2);s.holes.push(h)}return s};
 const up=(y0,y1)=>(a,b,t)=>{const y=y0+t*(y1-y0)/10,z=-b;return [a,y,z-tilt(y)*ss(-6,14,z)+(ZB(a,y)-ZB(a))*ss(6,-12,z)]};
 const HX=-36,HZ=-2,bayMid=()=>{const p=[];for(let i=-10;i<=10;i++)p.push([3.7*i,-(21-5.3*(3.7*i/67)**2-2.9)]);p.push([37,-.9],[-20.4,-.9]);for(let i=0;i<=3;i++){const x=-20.4-16.6*i/3;p.push([x,-(-17-4.3*(x/61)**2+1.2)])}return k.shape(p)};
 add(solid(plan(55.5,2.9,1.2,[HX,HZ,6.9],1),10,up(4.6,70.4),blue(),0,6));add(solid(bayMid(),10,up(70.3,83.3),mat('#14171b'),0,8));
 add(solid(plan(55,2.9,1.2),10,(a,b,t)=>{const z=-b;return [a,lerp(83.2,top(z)-1.4,t/10),z]},blue(),0,8));

 /* ---- side panels: seen from the side, u = z and v = y ---- */
 const slant=z=>66.5-.407*.8*Math.log(1+Math.exp((-3-z)/.8)),wy=y=>67;
 const sm=(a,c)=>Math.min(a,c)-.6*Math.log(1+Math.exp(-Math.abs(a-c)/.6));/* rounded minimum: no hard crease */
 const sideS=sd=>(a,b,t)=>{const z=sd>0?-a:a;return [sd*(sm(slant(z),wy(b))-11.2+t),b,z]},side=(l,sd,mt,b=.4,d=11.2,off=0)=>solid(l.map(([z,y])=>[sd>0?-z:z,y]),d,(a,q,t)=>{const r=sideS(sd)(a,q,t+11.2-d+off);return r},mt,b,2.4);
 const Ub=[[-14.5,14],[-11.3,9],[-6.4,5.8],[-3,5.4],[0,5.1],[5.6,6.5],[9.2,10.4],[11,14.6]];
 for(const sd of [1,-1]){
  add(side([[-17.6,70.4],[-17.6,20],...Ub.slice(0,4),[-3,70.4]],sd,blue(),0));add(side([[-3,70.4],...Ub.slice(3),[12.4,24],[13,40],[13,70.4]],sd,blue(),0));add(side([[13,83.2],[13,capLow(13)+.8],[-3,capLow(-3)+.8],[-3,83.2]],sd,blue(),0));add(side([[-3,83.2],[-3,capLow(-3)+.8],[-17.6,capLow(-17.6)+.8],[-17.6,83.2]],sd,blue(),0));
  /* seam between the front and back halves */
  for(const [a,b] of [[5.4,70.2],[83.4,capLow(-1)]])add(side([[-1.6,a],[-1.3,a],[-1.3,b],[-1.6,b]],sd,mat('#0d1014'),0,.3,.06));
  /* raised panels above the wheel */
  add(side([[10.6,85.4],[10.6,capLow(10.6)-1.9],[-.5,capLow(-.5)-1.9],[-.5,85.4]],sd,blue(),.3,.8,.3));add(side([[-2.4,85.4],[-2.4,capLow(-2.4)-1.9],[-13.2,capLow(-13.2)-1.9],[-13.2,85.4]],sd,blue(),.3,.8,.3));
  /* rubber band that runs under the side, and the foot */
  add(solid([...Ub,[12,14.4],[11.6,10],[10.6,6.5],[8.6,4.2],[5,2.5],[0,1.6],[-3,1.7],[-5.6,2.1],[-11.3,4.2],[-15,7.8],[-16,12]].map(([z,y])=>[sd>0?-z:z,y]),8,(a,b,t)=>{const z=sd>0?-a:a;return [sd*(Math.min(66.7,slant(z)+.5)-8+t),b,z]},rub(),.5,3));
  for(const [z0,z1,mt] of [[-12.6,-9.6,rub()],[-9.6,10.6,blue()],[10.6,13.8,rub()]]){const o=k.rbox(m(8.6),m(7),m(z1-z0),m(.8),mt,m(.2));o.position.copy(V(sd*59.6,3.5,z0));add(o)}
 }
 /* charging contacts on the right side, a finger groove on the left side */
 {const c=new T.Group;c.add(side([[12.5,24.3],[-.9,24.3],[-.9,7],[3.5,7],[8.5,10],[11.8,15]],1,mat('#2b3850'),.2,.4,.3));for(const z of [6.2,1.6])c.add(side([[z+1.5,16.9],[z-1.5,16.9],[z-1.5,12],[z+1.5,12]],1,mat('#e0a640',{metalness:.7,roughness:.35}),.1,.4,.6));add(c);k.part('contacts',c,{n:[1,0,0],zoom:8})}
 {const s=[];for(let i=0;i<=12;i++){const a=Math.PI/2+i/12*Math.PI;s.push([-.8+2*Math.cos(a),14+2.4*Math.sin(a)])}add(side([[12,16.4],...s,[12,11.6]],-1,mat(C.lo),0,.3,.08))}

 /* ---- rubber: front frame with the key tray, back frame ---- */
 const L=[[330,193],[290,198],[240,215],[195,243],[160,280],[138,318],[128,350],[128,382],[168,420],[168,558],[130,598],[130,900],[133,1200],[138,1290],[145,1340],[158,1378],[172,1400]],I=[[290,1400],[290,1195],[238,1110],[229,640],[229,350],[240,322],[268,306],[436,306],[470,380],[498,428],[520,455],[545,470]];
 add(front(FP([...L,...I,...mir(I),...mir(L)]),-6.2,6.2,rub(),1.3,5));
 const bL=[[370,130],[320,145],[270,175],[232,218],[205,275],[190,340],[187,420],[187,1150],[195,1300],[205,1400],[220,1440]],bI=[[272,1440],[272,1290],[335,1180],[352,1140],[352,262]],mb=l=>l.map(([x,y])=>[2010-x,y]).reverse(),bh=k.shape(BP([...bL,...bI,...mb(bI),...mb(bL)]));
 add(back(bh,-6,6,rub(),1.2,5));for(const p of [283,1732]){const c=k.cyl(m(3.6),m(.2),mat('#050607'));c.rotation.y=Math.PI;c.position.copy(V(-bx(p),byy(1233),ZB(-bx(p),byy(1233))-.12));add(c)}

 /* ---- rubber cap: goes all the way round the top panel ---- */
 let GL;{const raw=[];for(let i=-20;i<=20;i++){const x=67*i/20;raw.push([x,21-5.3*(x/67)**2])}raw.push([67,-2.5],[61.2,-17-4.3]);for(let i=19;i>=-19;i--){const x=61.2*i/20;raw.push([x,-17-4.3*(x/61)**2])}raw.push([-61.2,-21.3],[-67,-2.5]);
  const n=360,q=raw.map((p,i)=>{const a=raw[(i+1)%raw.length];return Math.hypot(a[0]-p[0],a[1]-p[1])}),L=q.reduce((a,b)=>a+b),P=[];let i=0,s=0;for(let j=0;j<n;j++){const d=j*L/n;while(s+q[i]<d){s+=q[i];i++}const a=raw[i],b=raw[(i+1)%raw.length],t=(d-s)/q[i];P.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])}
  /* round the corners */const sm1=(P,w)=>P.map((_,i)=>{let x=0,z=0;for(let j=-w;j<=w;j++){const p=P[(i+j+n)%n];x+=p[0];z+=p[1]}return [x/(2*w+1),z/(2*w+1)]});const O=sm1(sm1(P,3),3),N=O.map((_,i)=>{const a=O[(i+n-1)%n],b=O[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]}),sg=Math.sign(N[0][0]*O[0][0]+N[0][1]*O[0][1])||1;
  const ins=(d,i)=>[O[i][0]-sg*N[i][0]*d,O[i][1]-sg*N[i][1]*d],sh=x=>{const u=Math.max(0,Math.abs(x)-55.3)/12;return 9.5*(1-Math.sqrt(Math.max(0,1-u*u)))},hh=(p)=>rim(p[1])-sh(p[0]),pn=z=>102.8-.16*z;
  const side1=i=>ss(.45,.85,Math.abs(N[i][0])),rows=[];const ring=f=>rows.push(O.map((_,i)=>f(i)));
  const edge=i=>{const p=O[i];return hh(p)},yb=i=>lerp(92,capLow(O[i][1]),side1(i));
  ring(i=>{const p=ins(1.2,i);return [p[0],yb(i)+.1,p[1]]});ring(i=>[O[i][0],yb(i),O[i][1]]);ring(i=>[O[i][0],lerp(yb(i),edge(i)-2.2,.5),O[i][1]]);ring(i=>[O[i][0],edge(i)-lerp(2.2,.2,side1(i)),O[i][1]]);
  for(const [d,u] of [[.2,1.3],[.7,.55],[1.5,.12],[2.3,0],[3.4,0]])ring(i=>{const p=ins(d,i),q=side1(i);return [p[0],hh(p)-u*(1-q),p[1]]});ring(i=>{const p=ins(4.1,i);return [p[0],Math.max(pn(p[1])+.1,hh(p)-.5),p[1]]});ring(i=>{const p=ins(4.7,i);return [p[0],pn(p[1])-1.6,p[1]]});
  const v=[],ix=[];for(const R of rows)for(const p of R)v.push(p[0]*U,(p[1]-Y0)*U,p[2]*U);for(let a=0;a<rows.length-1;a++)for(let i=0;i<n;i++){const j=(i+1)%n,A=a*n+i,B=a*n+j;sg>0?ix.push(A,A+n,B,B,A+n,B+n):ix.push(A,B,A+n,B,B+n,A+n)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();add(k.mesh(g,rub()));GL=O.map((_,i)=>ins(4.75,i))}

 /* ---- front plates with real grooves ---- */
 const stad=(px,y0,y1,w=38)=>rr(fx(px),fy((y0+y1)/2),w*.0773,(y1-y0)*.0793,9,new T.Path),plate=(l,holes,off,d)=>{const s=k.shape(FP(l));s.holes.push(...holes);return add(front(s,off,d,blue(),.18,5))};
 const G=[413,347].map(p=>[p,905,1250]),sl=[];for(let i=0;i<11;i++)sl.push([742,945+i*27,i%2?66:74]);
 const SP=sl.map(([x,y,w])=>rr(fx(x),fy(y),w*.0773,19*.0793,9,new T.Path)),MC=[1167,1190,1214].map((y,i)=>rr(fx(1593),fy(y),(i==1?70:62)*.0773,17*.0793,9,new T.Path));
 plate([[222,300],[512,300],[512,1390],[222,1390]],[stad(282,905,1095),...G.concat([[478,905,1250]]).map(q=>stad(...q))],-3,.9);
 plate([[1488,300],[1778,300],[1778,1390],[1488,1390]],[stad(1720,905,1095),stad(1657,905,1250),stad(1595,905,1140),stad(1531,905,1250),...MC],-3,.9);
 const CB=[];for(let i=0;i<=16;i++){const x=1486-i*(1486-514)/16;CB.push([x,1390+4*(1-((x-1000)/486)**2)])}
 plate([[514,300],[1486,300],...CB],[...[543,612,677,807,1206,1272,1337,1402,1467].map(p=>stad(p,905,1250)),...[875,1140].flatMap(p=>[stad(p,905,960),stad(p,1202,1255)]),...SP],-3,1.8);
 add(front(FP([[228,624],[1775,624],[1775,627.5],[228,627.5]]),-1.28,.12,mat('#12161c'),0,5));
 /* speaker and microphone: dark openings */
 {const s=new T.Group;for(const [x,y,w] of sl)s.add(front(rr(fx(x),fy(y),w*.0773,1.45,9),-1.85,.3,mat('#050607'),0));add(s);k.part('speaker',s,{n:[0,0,1],zoom:9});const c=new T.Group;for(const y of [1167,1190,1214])c.add(front(rr(fx(1593),fy(y),5.2,1.3,9),-2.55,.2,mat('#050607'),0));add(c);k.part('mic',c,{n:[0,0,1],zoom:8})}
 /* round badge: the maker's emblem is left out on purpose */
 {const g=k.group(null,m(fx(1007)),m(fy(1080)-Y0),m(ZF(0,fy(1080))-1.2));g.rotation.x=.12;const q=[[12.4,0],[12.2,.6],[10,1.35],[6,1.9],[0,2.1]],h=new T.LatheGeometry(q.map(([r,z])=>new T.Vector2(m(r),m(z))),56);h.rotateX(Math.PI/2);g.add(k.mesh(h,mat('#2a3da0',{roughness:.16})))}
 {const t=onFront(k.text('FreeSpeak Cell',{h:m(4.6),color:C.ink}),fx(1010),fy(799),-1.05);add(t);const q=onFront(k.text('MENU',{h:m(1.7),color:C.ink}),fx(1741),fy(470),-1.95,-Math.PI/2);add(q);for(const s of [0,1])for(const l of [[[1731,402],[1743,402],[1743,405],[1734,405],[1734,424],[1731,424]]])add(front(FP(l.map(([x,y])=>[x,s?945-y:y])),-2.05,.08,ink(C.ink),0))}

 /* ---- keys on the front ---- */
 const key=(id,l,z0,d,extra,o={})=>{const b=new T.Group;b.add(front(FP(l),z0,d,grey(),.35,4));if(extra)extra(b);add(b);k.part(id,b,{press:1,n:[0,0,1],zoom:7,...o});return b};
 const dots=(xs,y,z,r=1)=>b=>{for(const x of xs){const c=front(rr(fx(x),fy(y),2*r,2*r,r),z,.45,grey(),.2);b.add(c)}};
 const hole=l=>add(front(FP(l),-.25,.3,mat('#0e1012'),0));
 hole([[486,341],[727,341],[727,438],[528,438]]);for(const [a,b] of [[758,997],[1023,1257]])hole([[a,341],[b,341],[b,438],[a,438]]);hole([[1287,341],[1525,341],[1475,438],[1287,438]]);
 key('k4',[[497,350],[718,350],[718,430],[538,430]],0,1.1,dots([543,594,644,694],386,1));key('k3',[[766,349],[990,349],[990,430],[766,430]],0,1.1,dots([817,874,932],386,1));
 key('k2',[[1031,349],[1250,349],[1250,431],[1031,431]],0,1.1,dots([1092,1190],386,1));key('k1',[[1295,349],[1514,349],[1492,398],[1466,432],[1295,432]],0,1.1,dots([1401],389,1));
 /* + and - keys: volume D on the left, volume C on the right */
 const sign=(x,y,plus)=>b=>{for(const [w,h] of plus?[[52,7],[8,52]]:[[52,7]])b.add(front(rr(fx(x),fy(y),w*.0773,h*.0793,.3),-.1,.3,grey(),.1))};
 for(const [id,q] of [['volD',x=>x],['volC',x=>2004-x]]){const f=l=>id=='volD'?l.map(([x,y])=>[q(x),y]):l.map(([x,y])=>[q(x),y]).reverse(),s=new T.Group;add(s);
  s.add(front(FP(f([[272,344],[402,344],[454,440],[454,490],[402,588],[272,588]])),-2.2,.25,mat('#12161c'),0));s.add(front(FP(f([[280,441],[448,441],[448,488],[280,488]])),-2.1,1,grey(),.2));k.part(id,s,{n:[0,0,1],zoom:7});
  key(id,f([[278,350],[399,350],[447,441],[278,441]]),-1.9,1.7,sign(q(350),397,1));key(id,f([[278,488],[452,488],[401,581],[278,581]]),-1.9,1.7,sign(q(350),533,0))}
 /* reply key: a real key with raised letters */
 {add(front(rr(0,70.6,18.7,7.8,1.3),-1.3,.25,mat('#0e1012'),0));const g=new T.Group;add(g);g.add(front(rr(0,70.6,17.6,6.8,1),-1.1,2,grey(),.4));const t=onFront(k.text('REPLY',{h:m(4),w:700,color:'#dde2e1'}),0,70.5,.95);g.add(t);k.part('reply',g,{press:1,n:[0,0,1],zoom:7})}

 /* ---- top: glass panel, display, keys A to D. Local x points to the wearer's right, local y to the front ---- */
 const tg=k.group(null,0,m(102.8-Y0),0),n0=new T.Vector3(0,1,.16).normalize(),r0=new T.Vector3(-1,0,0);tg.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r0,new T.Vector3().crossVectors(n0,r0),n0));
 const tx=p=>(p-1000)*.0735,ty=p=>(p<820?18.8:20.7)-(p-487)*.066,TP=l=>l.map(([x,y])=>[m(tx(x)),m(ty(y))]),TN=[0,.93,.36],tp=(l,d,mt,b=.3)=>k.ext(k.shape(TP(l)),m(d),mt,m(b));
 /* printed panel: dark blue at the front edge, light blue at the back edge */
 {const s=k.shape(GL.map(([x,z])=>[m(-x),m(z*1.0127)])),c=document.createElement('canvas');c.width=8;c.height=256;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,256);for(const [t,h] of [[0,'#10264f'],[.22,'#173a72'],[.45,'#2159a6'],[.7,'#3a7fce'],[1,'#62a6ea']])q.addColorStop(t,h);g.fillStyle=q;g.fillRect(0,0,8,256);const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;
  const a=17,b=-17.5;tx.repeat.set(1,1/m(a-b));tx.offset.set(0,-m(b)/m(a-b));tx.wrapS=T.RepeatWrapping;const o=k.mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({map:tx,roughness:.85,metalness:0,envMapIntensity:.12,color:new T.Color('#8c8c8c')}));o.receiveShadow=true;k.put(tg,o,0,0,0);
  const w=k.group(tg,0,m(12.3),m(.06)),A=k.text('FreeSpeak',{h:m(2.7),w:700,color:'#eef3f6'}),B=k.text('Cell',{h:m(2.7),w:400,color:'#eef3f6'}),wd=o=>o.geometry.parameters.width;B.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));const W=wd(A)+wd(B)+m(.5);k.put(w,A,-W/2+wd(A)/2,0,0);k.put(w,B,W/2-wd(B)/2,0,0)}
 {const g=new T.Group,W=65.4,H=17.1;k.put(g,k.rbox(m(W+.5),m(H+.5),m(.04),m(.2),mat('#0a0c12',{roughness:.2}),0),0,0,0);k.put(g,k.screen(m(W),m(H),1040,cellLcd),0,0,m(.06));k.put(tg,g,0,m(.9),m(.02));k.part('lcd',g,{n:TN,zoom:7})}
 const tkey=(id,l,x,y,h,rot)=>{const g=new T.Group,mx=l.reduce((a,p)=>a+p[0],0)/4,my=l.reduce((a,p)=>a+p[1],0)/4;tg.add(tp(l.map(([a,b])=>[mx+(a-mx)*1.05,my+(b-my)*1.07]),.12,mat('#1d2c45',{roughness:.4}),0));g.add(tp(l,1.9,grey(),.45));const t=k.text(id.toUpperCase(),{h:m(h),color:'#ffffff'});t.material.color.set(C.lbl);t.rotation.z=rot;k.put(g,t,m(tx(x)),m(ty(y)),m(1.94));tg.add(g);k.part(id,g,{press:1,n:TN,zoom:7});k.screens.push(s=>t.material.color.set(s.on===false?C.lbl:id=='a'?'#f59a1c':'#22c55b'))};
 tkey('a',[[222,642],[465,608],[463,808],[222,752]],350,702,6.4,0);tkey('b',[[1592,632],[1778,660],[1776,770],[1592,812]],1683,718,5.6,0);tkey('c',[[260,815],[422,838],[480,965],[345,965]],376,900,4.2,.45);tkey('d',[[1732,833],[1618,862],[1556,980],[1640,985]],1632,916,4.2,-.55);

 /* ---- volume wheels in the sides: B has 20 ridges, A has 10 ---- */
 const wheel=(id,sd,n)=>{const pr=[[0,0],[12.4,0],[13.4,.5],[13.8,1.6],[14,3],[14,9.4],[13.8,10.4],[13.2,11.3],[12.2,11.7],[0,11.7]],nu=n*12,v=[],ix=[];pr.forEach(([r,z],j)=>{for(let i=0;i<=nu;i++){const f=(i%12)/12,w=n>12?.3:.16,d=j>1&&j<8?1.25*(1-ss(0,w,Math.abs(f-.5))):0,a=i/nu*Math.PI*2;v.push(Math.cos(a)*(r-d)*U,Math.sin(a)*(r-d)*U,z*U)}});
  for(let j=0;j<pr.length-1;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
  const p=k.group(null,m(sd*52.1),m(71-Y0),m(-1.6)),o=new T.Group;p.rotation.x=-Math.PI/2;o.add(k.mesh(g,mat('#1d2022',{roughness:.5})));p.add(o);k.part(id,o,{turn:1,n:[sd,0,.1],zoom:9})};
 wheel('wheelB',-1,20);wheel('wheelA',1,10);

 /* ---- back: panels, battery door, strap bar, rings, clip ---- */
 const bp=(l,off=-1.3,d=1.2,mt=blue(),b=.25)=>back(BP(l),off,d,mt,b,5),low=[[1734,1300],[1662,1190],[1650,1150],[1650,262]];
 add(bp([[352,262],[352,1150],[338,1190],[276,1300],[276,1395],[300,1424],[491,1424],[491,262]]));add(bp([[1274,262],[1274,1424],[1710,1424],[1734,1395],...low]));
 add(bp([[496,262],[496,383],[1269,383],[1269,262]]));const door=new T.Group;add(door);/* the battery itself */door.add(solid([[-19.9,5],[38.4,5],[38.4,82.6],[-19.9,82.6]].map(([a,b])=>[-a,b]),16.6,(a,b,t)=>[-a,b,Math.max(.4-t,ZB(-a)+1.35)],mat('#33404f'),0,9));door.add(bp([[496,386],[496,1424],[1269,1424],[1269,386]]));for(const y of [765,801,838,877,915])door.add(bp([[575,y-9],[575,y+9],[768,y+9],[768,y-9]],-.1,.4,blue(),.15));door.add(bp([[580,944],[675,975],[765,944]],-.1,.4,blue(),.15));door.add(bp([[630,1152],[630,1312],[1133,1312],[1133,1152]],-.12,.1,mat(C.lo),0));
 {const l=[[620,-2.6],[1512,-2.6]],o=solid([[-19.4,-1.8],[38.6,-1.8],[38.6,-16.6],[20,-15.9],[0,-15.7],[-19.4,-16]].map(([x,z])=>[x,z]),.7,(a,b,t)=>[a,4.65-t,b],blue(),.15);door.add(o)}
 k.part('battery',door,{n:[0,0,-1],zoom:12});k.extra('nobat',door,1);
 /* battery bay: SIM cover, labels, contacts, latch opening. Seen from the back, u = to the right, measured in the photo with the battery out */
 {const g=k.group(null,m(9.25),m(-Y0),m(-.35));g.rotation.y=Math.PI;const bay=(o,u,y,z=0)=>k.put(g,o,m(u+9.25),m(y),m(z)),lbl=()=>mat('#e4e7e6',{roughness:.5}),fl=(w,h,u,y,mt,d=.15,q=.3)=>bay(k.rbox(m(w),m(h),m(d),m(q),mt,0),u,y);
  const pl=k.box(m(59),m(79),m(.2),mat(C.lo));bay(pl,-9.25,44,-.05);
  fl(35.5,29,-17.2,54.5,lbl());fl(22.5,5.4,-24.4,37.2,lbl());fl(5,16.4,-34,23.6,lbl());const T1=(t,u,y,h)=>bay(k.text(t,{h:m(h),color:'#22272b'}),u,y,.2);T1('FSC-BP-C-X4',-19,61,2.4);
  const c=k.cyl(m(2),m(.1),dk());bay(c,-28.3,18,.1);function dk(){return mat('#07090b')}
  /* SIM card slot under its rubber cover */
  const s=new T.Group,sh=k.shape([[-20.4,19],[-20.4,29.6],[-19,31],[-5,31],[-3.4,29.6],[7,29.6],[9.6,27.4],[9.6,21],[7,18.8],[-3.4,18.8],[-5,17.6],[-19,17.6]].map(([a,b])=>[m(a),m(b)])),cv=k.ext(sh,m(1.4),mat('#7f8d9b',{roughness:.7}),m(.35));s.add(cv);k.put(s,k.text('SIM',{h:m(5.4),color:'#5e6c7a'}),m(-10.6),m(24.3),m(1.46));bay(s,0,0,.1);k.part('sim',s,{n:[0,0,1],zoom:7});
  fl(13.4,4.6,-7,13.2,mat('#2a3850'),.8,.6);
  /* battery contacts */
  const b=new T.Group;bay(b,-14,78.4,.1);b.add(k.box(m(15),m(6.4),m(.5),dk()));for(let i=0;i<4;i++){const p=k.box(m(1.7),m(5),m(1),mat('#d9a63e',{metalness:.7,roughness:.35}));p.position.set(m((i-1.5)*3.2),0,m(.3));b.add(p)}k.part('batcon',b,{n:[0,0,1],zoom:8});k.extra('nobat',g)}
 {const g=new T.Group;add(g);const s=BP([[490,262],[490,458],[1527,458],[1527,262]]);g.add(back(rr(0,byy(360),(1527-490)*.0757,14.9,1.6),.1,.8,steel(),.15));
  for(const sd of [-1,1]){const cx=bx(sd<0?410:1600),z=x=>ZB(x)-1.6,pts=[[3,-7],[-5,-7],[-10.4,-3.6],[-12,0],[-10.4,3.6],[-5,7],[3,7]].map(([a,b])=>{const X=-(cx+sd*-1*a);return V(X,byy(360)+b,z(X))});const cv=new T.CatmullRomCurve3(pts,true,'catmullrom',.25);g.add(k.mesh(new T.TubeGeometry(cv,90,m(1),10,true),nick()));
   g.add(back(rr(bx(sd<0?455:1562),byy(360),6,10.6,.5),1.6,1,steel(),.3));add(back(rr(bx(sd<0?355:1655),byy(360),9,9,3.4),-.4,1,blue(),.3))}
  k.part('strap',g,{n:[0,0,-1],zoom:10})}
 {const zc=y=>21.5+(y<49?5*((49-y)/11.5)**2:0)+1.7*ss(62,102,y),s=k.shape(BP([[775,150],[1248,150],[1246,330],[1242,450],[1225,650],[1205,890],[1190,940],[1165,970],[1130,988],[890,988],[860,970],[838,940],[822,890],[800,650],[784,450],[780,330]]));
  for(const [x,y,t] of [[1013,283,172],[865,390,282],[1158,390,282]]){const h=new T.Path,X=bx(x),Y=byy(y),R=4,r=2.1,q=Math.acos(r/R),yt=byy(t)-r;h.moveTo(X+r,yt);h.absarc(X,yt,r,0,Math.PI,false);h.lineTo(X-r,Y+Math.sin(q)*R);h.absarc(X,Y,R,Math.PI-q,Math.PI*2+q,false);h.closePath();s.holes.push(h)}
  const c=new T.Group;add(c);c.add(solid(s,1,(a,b,t)=>[-a,b,-(zc(b)-1+t)],steel(),.15,4));const f=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI;f.push([-20.7-2.5*Math.cos(a),101.2+2.1*Math.sin(a)])}for(let i=12;i>=0;i--){const a=i/12*Math.PI;f.push([-20.7-1.5*Math.cos(a),101.2+1.1*Math.sin(a)])}
  c.add(solid(f.map(([z,y])=>[-z,y]),35.8,(a,b,t)=>[t-17.4-.6,b,-a],steel(),.1,4));c.add(solid([[-17.6,72],[17.6,72],[17.6,101.3],[-17.6,101.3]],.9,(a,b,t)=>[-a,b,-(18.2+t)],mat('#8b8f8e',{metalness:.8,roughness:.45}),0,6));k.part('clip',c,{n:[0,0,-1],zoom:13});
  const w=k.group(null,m(-bx(1013)),m(byy(290)-Y0),m(-19.2));w.rotation.y=Math.PI;w.add(k.cyl(m(2.6),m(1.4),mat('#17191b')));k.put(w,k.cyl(m(1.2),m(.05),'#4c5254',{seg:6}),0,0,m(1.4))}

 /* ---- bottom: seen from below, x right, z up ---- */
 const bt=k.group(null,0,m(4.6-Y0),0);bt.rotation.x=Math.PI/2;const qx=p=>(p-1000)*.0725,qz=p=>16-(p-530)*.0696,BN=[0,-.93,.36],q=(l,d,mt,b=.3)=>k.ext(k.shape(l.map(([x,y])=>[m(qx(x)),m(qz(y))])),m(d),mt,m(b)),lathe=(pts,mt,seg=48)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 {const d=k.group(bt,m(HX),m(HZ),0);d.add(lathe([[8.2,-13],[8.2,-1.2]],mat('#3a3a38',{roughness:.6})));d.add(lathe([[8.2,-1.3],[8.6,-.6],[9.2,.3],[10.4,.7],[11.1,.6],[11.4,-.1],[11.4,-.6]],nick()));const fl=k.cyl(m(8.2),m(.4),mat('#0c0d0f'));k.put(d,fl,0,0,m(-12));for(const [x,y] of [[510,740],[457,768],[468,823],[518,850]]){const p=lathe([[1.1,0],[1.1,7.4],[.7,8.2],[0,8.4]],nick(),20);k.put(d,p,m(qx(x)-HX+.1),m(qz(y)-HZ-.1),m(-11.6))}
  k.put(d,k.box(m(2.6),m(1.7),m(7),mat('#c7a34a',{metalness:.7,roughness:.35})),m(6.7),m(.2),m(-8));k.part('headset',d,{n:BN,zoom:7})}
 {const g=new T.Group;bt.add(g);const u=k.rbox(m(11.6),m(9.2),m(1.3),m(.8),grey(),m(.3));k.put(g,u,m(qx(853)),m(qz(675)),0);const l=k.ext(rr(m(qx(738)),m(qz(686)),m(6.2),m(7.6),m(3)),m(2),grey(),m(.4));g.add(l);const h=k.cyl(m(1.7),m(8.1),grey());h.rotation.x=Math.PI/2;h.position.set(m(qx(941)),m(qz(681)+4),m(1));g.add(h);k.part('usb',g,{n:BN,zoom:6})}
 {const g=new T.Group;bt.add(g);k.put(g,k.rbox(m(7.4),m(2.2),m(.2),m(.2),mat('#060708'),0),m(qx(1096)),m(qz(653)),m(.05));g.add(q([[1012,668],[1040,660],[1150,660],[1182,668],[1187,690],[1187,770],[1172,785],[1022,785],[1007,770],[1007,690]],2.1,mat(C.lo),.5));const t=q([[1063,768],[1132,768],[1098,722]],.25,mat('#2c384a'),.05);t.position.z=m(2.05);g.add(t);k.part('latch',g,{press:1,n:BN,zoom:6})}
 {bt.add(q([[1225,635],[1545,628],[1545,712],[1225,712]],.15,mat('#2f3b4d'),0));for(const [a,b,s] of [[1238,1350,'-'],[1418,1531,'+']]){const g=new T.Group;bt.add(g);g.add(q([[a,642],[b,642],[b,699],[a,699]],2,grey(),.4));for(const [w,h] of s=='+'?[[2.6,.35],[.35,2.6]]:[[2.6,.35]])k.put(g,k.rbox(m(w),m(h),m(.12),m(.1),mat('#878d90'),0),m(qx((a+b)/2)),m(qz(670)),m(1.95));k.part('master',g,{press:1,n:BN,zoom:6})}bt.add(q([[1350,646],[1418,646],[1418,696],[1350,696]],1.2,grey(),.2))}
 {const g=k.group(bt,m(qx(1588)),m(qz(742)),0);g.add(lathe([[3.5,0],[3.5,.7],[2.9,.7],[2.8,.1]],mat(C.lo)));const b=new T.Group;g.add(b);b.add(lathe([[2.65,0],[2.65,1.1],[2.3,1.4],[0,1.45]],grey()));const s=new T.Mesh(new T.RingGeometry(m(1.35),m(2),40,1,Math.PI/2+.42,Math.PI*2-.84),ink('#eef1f2'));s.userData.ink=1;k.put(b,s,0,0,m(1.5));const l=new T.Mesh(new T.PlaneGeometry(m(.6),m(1)),ink('#eef1f2'));l.userData.ink=1;k.put(b,l,0,m(1.75),m(1.5));k.part('power',b,{press:1,n:BN,zoom:6})}
 {const g=k.group(bt,m(qx(1683)),m(qz(773)),0);g.add(lathe([[3.6,0],[3.6,.8],[2.9,.8],[2.7,.1]],mat(C.lo)));const d=new T.Group;g.add(d);d.add(lathe([[2.6,0],[2.6,.7],[2.2,1],[1.5,.7],[1.3,.2]],nick()));const l=new T.Mesh(new T.SphereGeometry(m(1.4),20,12),ink('#b9c0bf'));l.userData.ink=1;l.scale.z=.5;k.put(d,l,0,0,m(.35));k.part('light',d,{n:BN,zoom:6});k.screens.push(s=>l.material.color.set(s.torch?'#ffffff':'#8d9896'))}
 for(const l of [[[668,948],[671,948],[709,765],[728,746],[1000,744],[1000,741],[727,743],[706,763]],[[1190,741],[1190,744],[1535,744],[1553,757],[1590,832],[1600,836],[1720,836],[1720,833],[1602,833],[1592,829],[1556,755],[1536,741]]])bt.add(q(l,.06,mat('#10141a'),0));
}
