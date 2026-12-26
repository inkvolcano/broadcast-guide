/* CHG 2W-II. Millimetres, from the dimension drawing in Sennheiser's product specification v1.0, p. 2 (278.1 x 190.1 mm); px() takes positions read from that drawing.
   y = 0 at the top face, front to +z. */
function buildCHG2(k){const U=.05,N=SN(k,U),T=k.T,r=k.group(null,0,0,0);r.scale.setScalar(U);const V=(...a)=>new T.Vector3(...a),W=278.1,D=190.1,m=(c,o={})=>k.mat(c,{roughness:.75,metalness:.03,envMapIntensity:.3,...o});
 const face=n=>{const g=k.group(r,0,0,0),z=V(0,n,0),y=V(0,0,-1),x=V().crossVectors(y,z);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));return g};
 const rr=(w,h,q,c=null)=>{const s=c||new T.Shape,a=w/2,b=h/2;s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.absarc(a-q,-b+q,q,-Math.PI/2,0);s.lineTo(a,b-q);s.absarc(a-q,b-q,q,0,Math.PI/2);s.lineTo(-a+q,b);s.absarc(-a+q,b-q,q,Math.PI/2,Math.PI);s.lineTo(-a,-b+q);s.absarc(-a+q,-b+q,q,Math.PI,1.5*Math.PI);return s};
 const base=new T.Group,wh=m('#c4c4bf',{roughness:.5}),un=m('#1c1d1e'),bk=m('#070808',{roughness:1,metalness:0,envMapIntensity:.06});r.add(base);
 /* shell: straight edge, then curved in to the flat underside */
 const loft=(P,mat)=>{const v=[],ix=[];let L;for(const [y,i] of P){const p=rr(W-2*i,D-2*i,Math.max(8-i*.1,5)).getPoints(10);L=p.length;for(const q of p)v.push(q.x,y,-q.y)}for(let j=0;j<P.length-1;j++)for(let i=0;i<L-1;i++){const p=j*L+i;ix.push(p,p+1,p+L,p+1,p+L+1,p+L)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const q=mat.clone();q.side=2;return k.mesh(g,q)};
 base.add(loft([[-.35,1.1],[-.5,.4],[-1,.05],[-2,0],[-3.2,.35],[-4.2,1.2]],wh),loft([[-4.2,1.2],[-5.4,2.9],[-6.8,6],[-8,10.2],[-8.8,14.4],[-9.2,18.3]],un));
 const top=face(1);k.put(top,k.ext(rr(W-2.2,D-2.2,7),.5,bk,.12),0,0,-.5);
 const bot=face(-1),X=p=>(p-469)/1.906,Y=p=>(1444.5-p)/1.906,Z=9.2;
 {const s=rr(W-36.6,D-36.6,5),h=rr(28,38,6,new T.Path);h.curves.forEach(c=>{for(const q of ['v1','v2'])if(c[q]){c[q].x+=X(507);c[q].y+=Y(1462)}if('aX' in c){c.aX+=X(507);c.aY+=Y(1462)}});h.currentPoint&&0;s.holes=[h];const g=new T.ShapeGeometry(s,12);k.put(base,(()=>{const q=k.group(null,0,0,0);q.quaternion.copy(bot.quaternion);const M=un.clone();M.side=2;k.put(q,k.mesh(g,M),0,0,Z);return q})())}
 k.part('case',base,{zoom:9,n:[0,.6,.8]});
 /* charging areas: two sunk lines each */
 const TX=p=>(p-469)/1.906,TY=p=>(809-p)/1.906;
 const O=[[290,654],[340,653],[390,654],[398,659],[401,672],[408,742],[414,751],[438,752],[445,760],[442,830],[434,892],[425,942],[416,955],[340,960],[264,955],[255,942],[246,892],[238,830],[233,760],[241,752],[266,751],[272,742],[279,672],[282,659]],I=[[284,716],[340,711],[395,716],[399,722],[403,776],[415,787],[412,808],[403,857],[390,912],[383,921],[297,921],[290,912],[277,857],[268,808],[264,787],[277,776],[281,722]];
 const BL=new T.MeshBasicMaterial({color:'#000'}),soft=P=>{for(let n=0;n<2;n++)P=P.flatMap((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.min(.25,3/l);return [[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],[b[0]-(b[0]-a[0])*t,b[1]-(b[1]-a[1])*t]]});return P},line=(P,q)=>{const g=new T.Group,Q=soft(P);g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Q.map(p=>V(TX(p[0]),TY(p[1]),0)),true),420,q,5,true),BL));g.scale.z=.12;return g};
 for(const [id,dx] of [['bay1',0],['bay2',259]]){const g=new T.Group,sh=P=>k.shape(soft(P).map(p=>[TX(p[0]),TY(p[1])]));k.put(g,k.mesh(new T.ShapeGeometry(sh(O)),m('#090a0a',{roughness:1,metalness:0,envMapIntensity:.06})),0,0,.13);k.put(g,line(O,.5),0,0,.16);k.put(g,line(I,.5),0,0,.16);k.put(top,g,dx/1.906,0,0);k.part(id,g,{zoom:7.5,n:[0,-.6,.8]})}
 /* status lights in the front edge */
 for(const [id,x] of [['led1',-68],['led2',68]]){const g=new T.Group,b=k.rbox(8,4.6,.6,.5,'#2f7bff',.15);b.material=new T.MeshBasicMaterial({color:new T.Color('#1a63ff').convertSRGBToLinear()});g.add(b);k.put(r,g,x,-3.6,D/2-.55);k.part(id,g,{zoom:4,n:[0,.35,.94]})}
 /* underside */
 const pt=P=>P.map(p=>[X(p[0]),Y(p[1]),0]),chan=P=>{const g=k.cable(pt(P),1.7,m('#070808'));const h=new T.Group;h.add(g);h.scale.z=.1;return h};
 {const g=new T.Group;k.put(g,chan([[507,1428],[507,1352],[511,1340],[523,1336],[533,1344],[539,1360],[549,1367],[559,1360],[560,1347]]));k.put(g,chan([[560,1347],[552,1334],[542,1321],[541,1308],[549,1297],[559,1289]]));k.put(g,chan([[560,1347],[568,1336],[580,1336],[591,1345],[606,1349],[697,1349]]));k.put(bot,g,0,0,Z+.06);k.part('guide',g,{zoom:6,n:[0,.6,.8]})}
 {const g=new T.Group,d=new T.Group;const tub=k.rbox(27.8,37.8,.3,6,'#0b0c0c',.05);k.put(g,tub,0,0,-6.3);for(const [w,h,x,y] of [[28,1,0,19],[28,1,0,-19],[1,38,14,0],[1,38,-14,0]])k.put(g,k.box(w,h,6.2,m('#050505',{roughness:1,envMapIntensity:.05})),x,y,-3.1);k.put(g,k.frame(33,43,.35,2.4,8,un),0,0,-.1);
  const j=k.group(d,0,-16.4,-3.6);j.rotation.x=-Math.PI/2;j.add(k.rbox(7,5,1.6,.8,'#1a1b1c',.1));k.put(j,k.ring(1.75,1.35,1,N.met('#c2c6c8')),0,0,1.6);k.put(j,k.cyl(.45,1,N.met('#d9b45a')),0,0,1.6);g.add(d);k.put(bot,g,X(507),Y(1462),Z);k.part('dc',g,{zoom:4.6,n:[0,.55,.83]})}
 const rub=m('#0a0b0b',{roughness:.95}),foot=P=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],x0=X(a[0]),y0=Y(a[1]),x1=X(b[0]),y1=Y(b[1]),e=k.box(Math.hypot(x1-x0,y1-y0)+2,3.6,1,rub);k.put(bot,e,(x0+x1)/2,(y0+y1)/2,Z+.45);e.rotation.z=Math.atan2(y1-y0,x1-x0)}},mir=P=>P.map(p=>[938-p[0],p[1]]),mv=P=>P.map(p=>[p[0]+247,p[1]]);
 const c1=[[240,1320],[242,1304],[256,1292],[272,1292]],c2=[[238,1565],[240,1585],[254,1597],[272,1597]],b1=[[323,1370],[333,1360],[356,1360],[366,1370]],b2=[[323,1514],[333,1526],[356,1526],[366,1514]];
 for(const P of [c1,mir(c1),c2,mir(c2),b1,mv(b1),b2,mv(b2),[[448,1302],[458,1292],[480,1292],[490,1302]],[[448,1582],[458,1594],[480,1594],[490,1582]]])foot(P);
 for(const [x,y] of [[261,1316],[469,1326],[677,1316],[245,1444],[469,1444],[691,1444],[263,1573],[469,1562],[675,1573]]){k.put(bot,k.ring(6,5.6,.12,'#090a0a'),X(x),Y(y),Z);const s=N.screw(3,'#3a3c3d');s.scale.z=.35;k.put(bot,s,X(x),Y(y),Z)}
 for(const x of [303,375,562,634])k.put(bot,k.rbox(7.4,4.8,.1,.6,'#0b0c0c',.02),X(x),Y(1378),Z);for(const x of [318,369,577,628])k.put(bot,k.rbox(7.4,3.7,.1,.6,'#0b0c0c',.02),X(x),Y(1565),Z);
 k.put(bot,k.ext(k.shape([[379,1397],[430,1397],[437,1404],[437,1492],[379,1492]].map(p=>[X(p[0]),Y(p[1])])),.12,m('#2a2c2d'),.02),0,0,Z);
 return r}
