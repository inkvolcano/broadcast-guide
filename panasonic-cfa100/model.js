/* 3D model of the Panasonic AK-CFA100PS/ES. Millimetres, 1 unit = 24 mm.
   Shapes and places are measured in the maker's drawing AK-CFA100_lemo_cad.pdf (front, rear, top, side and bottom view); colours come from the product photos.
   x is right as seen from the front, y up from the table, z = 0 is the front, -375 the rear. Shared parts come from ccu-model.js. */
window.CFA_BUILD=k=>{const c=CCU_TOOLS(k),{T,G,put,rect,rb,tx,dk,scr,PI,HOLE,BLK,WHT,CH,INS,inst,mt,sq,tube,screw,dull,lz}={...ROP_TOOLS(k),...CCU_TOOLS(k)};
 const M=new T.Group;M.scale.setScalar(1/24);k.scene.add(M);const S=new T.Group;S.position.set(0,-44,187.5);M.add(S);
 const CASE=ROP_TOOLS(k).rough('#151519','cfacase',{roughness:.92,metalness:0,envMapIntensity:.25}),REAR=mt('#999b9b',{metalness:.35,roughness:.5,envMapIntensity:.7}),STEEL=mt('#d0d2d2',{metalness:.85,roughness:.28}),SCB=mt('#3a3a3e',{metalness:.7,roughness:.4}),PAD=mt('#1b1c1f',{roughness:.4}),GREY=dull('#35373a',{roughness:.4}),TEAL=dull('#1d8ea0',{roughness:.45}),VENT=new T.MeshBasicMaterial({color:'#050506'}),ON=mt('#2f9a00',{emissive:'#3fc800',emissiveIntensity:.45});CASE.bumpScale=.002;
 const part=(id,o,p={})=>k.part(id,o,{zoom:5,n:[0,0,1],...p}),flat=(o,x,y,z)=>{o.rotation.x=-PI/2;return put(S,o,x,y,z)},bs=(r=3.8)=>screw(r,SCB,1.3);
 /* case: a box with a sunken field for the handle in the top */
 const D=13,top=88,z0=-.6,z1=-374.6;put(S,k.box(209.6,top-D-2.1,374,CASE),0,(top-D+2.1)/2,(z0+z1)/2);
 const rr=(w,h,r,n=12)=>{const p=[];for(const [sx,sy,a] of [[1,-1,-PI/2],[1,1,0],[-1,1,PI/2],[-1,-1,PI]])for(let i=0;i<=n;i++){const t=a+i/n*PI/2;p.push([sx*(w/2-r)+Math.cos(t)*r,sy*(h/2-r)+Math.sin(t)*r])}return p};
 const HZ=195.9,O=rr(95,238,25),I=rr(63.3,204.6,9);
 {const s=k.shape([[-104.8,.6],[104.8,.6],[104.8,374.6],[-104.8,374.6]]);s.holes.push(new T.Path(O.map(([x,y])=>new T.Vector2(x,y+HZ))));flat(k.mesh(new T.ExtrudeGeometry(s,{depth:D,bevelEnabled:false}),CASE),0,top-D,0);
  const v=[],n=O.length;for(let i=0;i<n;i++){const j=(i+1)%n,a=O[i],b=O[j],d=I[i],e=I[j],q=([x,y],h)=>[x,h,-y-HZ];v.push(...q(a,top),...q(b,top),...q(e,top-D-.4),...q(a,top),...q(e,top-D-.4),...q(d,top-D-.4))}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(v.filter((_,i)=>i%3!=1).map(x=>x/100),2));g.computeVertexNormals();const w=CASE.clone();w.side=T.DoubleSide;put(S,k.mesh(g,w),0,0,0)}
 /* seam between the front cover and the case, rounded front edge */
 for(const s of [-1,1])put(S,k.box(.1,85,.35,HOLE),s*104.82,45,-12.9);put(S,k.box(209,.1,.35,HOLE),0,88.02,-12.9);
 put(S,rb(210,85.9,1.4,1.2,CASE,.7),0,45.05,-1.4);
 {const g=new T.Group,H=screw(4.1,SCB,1.2);
  const tilt=o=>{o.rotation.x=-PI/2;return o};for(const s of [-1,1]){put(g,tilt(k.ext(k.shape([[-11.8,-13],[11.8,-13],[11.2,13],[-11.2,13]]),9.5,BLK,1)),0,top-D+.2,-HZ-s*85);put(g,tilt(screw(4.1,SCB,1)),0,top-D+10.7,-HZ-s*80);for(const x of [-1,1])put(g,tilt(screw(3,SCB,1)),x*21,top-D+.2,-HZ-s*85)}
  const gr=k.shape([[-11,-71.5],[11,-71.5],[12.2,-35],[12.5,0],[12.2,35],[11,71.5],[-11,71.5],[-12.2,35],[-12.5,0],[-12.2,-35]]);put(g,tilt(k.ext(gr,5.4,dull('#121315',{roughness:.75}),1.2)),0,top-D+6.2,-HZ);S.add(g);part('handle',g,{zoom:9,n:[0,1,0],at:[0,85,-HZ]})}
 /* ================= front ================= */
 const fx=x=>(x-732.5)/6.7,fy=y=>(635-y)/6.7,f=(o,x,y,z=0)=>put(S,o,fx(x),fy(y),z),w=(s,x,y,h=3.3,o)=>f(tx(s,h,o),x,y,.05),ln=(a,b,y)=>f(rect((b-a)/6.7,.3,.04,WHT),(a+b)/2,y,.03);
 for(const x of [78,1385])for(const y of [96,572])f(bs(),x,y);
 part('power',f(G([k.frame(26,41.2,2,1.6,3.6,BLK)],[rect(20,35,.2,INS),0,0,.1],[k.frame(18.8,33.9,1.4,.8,1.7,BLK),0,0,.1],[rb(14.6,29,1.2,.6,INS,.2),0,0,.2],(()=>{const o=k.ext(k.shape([[-10.6,0],[10.6,0],[10.6,1.4],[7.8,2.2],[-10.6,4.6]]),10,PAD,.3),q=new T.Group,h=new T.Group;q.add(o);o.rotation.x=PI/2;o.position.y=5;q.rotation.z=PI/2;h.add(q);return [h,0,-.2,1.3]})()),196,377));
 f(rect(.5,3.6,.05,WHT),78,322,.03);f(k.ring(1.8,1.35,.05,WHT),78,430,.02);w('POWER',196,214);ln(242,305,214);
 const lamp=(x,y,m=GREY)=>f(G([k.ext(sq(4.3,4.3,.5),.12,INS,0)],[k.ext(sq(3.7,3.7,.4),.35,m,.08)]),x,y,.02);
 part('plamp',lamp(330,214,ON),{zoom:4});
 w('STATUS',460,167);ln(376,413,167);ln(507,544,167);w('CABLE',460,391);ln(376,419,391);ln(501,544,391);
 for(const [id,s,x,y,m] of [['cam','CAM POWER',480,214,ON],['fanl','FAN',436,281],['alarm','ALARM',454,341],['open','OPEN',443,438],['short','SHORT',450,498]]){w(s,x,y);part(id,lamp(390,y,m),{zoom:4})}
 {const l=[];for(let i=0;i<20;i++)for(let j=0;j<9;j++)l.push([fx(624.5+i*36.87),fy(166.5+j*41.9),.03]);const g=G([inst(rect(3.1,3.1,.04,HOLE).geometry,VENT,l)]);S.add(g);
  for(const s of [-1,1]){const q=[];for(let i=0;i<9;i++)for(let j=0;j<4;j++)q.push([s*(53.9+j*5.47),70-i*6.25,.03]);const v=G([inst(rect(3,3,.04,HOLE).geometry,VENT,q)]);v.rotation.y=s*PI/2;put(g,v,s*104.85,0,0)}part('air',g,{zoom:5,at:[fx(975),fy(334),0]})}
 w('CAMERA FIBER ADAPTOR',1054,572);w('AK-CFA100',1276,572);
 /* sides: screws in their notches; two blank labels on the left */
 for(const s of [-1,1])for(const z of [-334,-194,-54]){const g=G([k.ext(k.shape([[-6.7,-5.4],[6.7,-5.4],[6.7,0],[5.8,3.4],[3.4,5.8],[0,6.7],[-3.4,5.8],[-5.8,3.4],[-6.7,0]]),.1,INS,0)],[scr(3.1,.6),0,0,.1]);g.rotation.y=s*PI/2;put(S,g,s*104.8,7.5,z)}
 for(const [a,b,y0,y1] of [[-366,-301,22,43],[-366,-301,50,75],[-294,-230,38,75]]){const o=rect(b-a,y1-y0,.3,BLK);o.rotation.y=-PI/2;put(S,o,-105,(y0+y1)/2,(a+b)/2)}
 {const g=new T.Group;for(const x of [-80,80])for(const z of [-27.5,-347.5]){const q=k.cyl(6.3,2.1,dull('#0c0c0d',{roughness:.9}));q.rotation.x=PI/2;put(g,q,x,2.1,z)}S.add(g);part('feet',g,{zoom:8,n:[0,-1,0],at:[80,0,-27.5]});
  const h=(x,z,r)=>{const o=k.cyl(r,.06,HOLE);o.rotation.x=PI/2;put(S,o,x,2.12,z)};for(const [x,z] of [[-80,-362.5],[80,-362.5],[-64,-27.5],[64,-27.5]])h(x,z,1.3);for(const [X,Y,r] of [[1384,207,3.4],[1247,271,3.4],[1821,315,3.4],[1813,497,2],[1925,615,3.4],[1590,1309,1]])h((1590-X)/3.714,-(1509-Y)/3.714,r)}
 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;put(S,R,0,0,z1);const rx=x=>(x-758)/6.7,ry=y=>(1275-y)/6.7,r=(o,x,y,z=0)=>put(R,o,rx(x),ry(y),z),rp=(id,o,x,y,z=.35,p={})=>part(id,r(o,x,y,z),{zoom:5,...p});
 put(R,rect(208,84.6,.3,REAR),0,44.6,0);
 {const e=(p)=>put(R,k.ext(k.shape(p),.9,CASE,.1),0,0,0),X=x=>rx(x),Y=y=>ry(y);e([[X(66),Y(724)],[X(1450),Y(724)],[X(1462),Y(686)],[X(54),Y(686)]]);e([[X(54),Y(1252)],[X(84),Y(1252)],[X(93),Y(1240)],[X(93),Y(724)],[X(54),Y(686)]]);e([[X(1462),Y(686)],[X(1422),Y(724)],[X(1422),Y(1240)],[X(1432),Y(1252)],[X(1462),Y(1252)]]);for(const x of [355,1159]){r(k.cyl(4.1,.9,CASE),x,732);r(bs(3.1),x,732,.9)}}
 const LB=dull('#4b4d50'),lab=(a,b,c,d)=>r(k.ext(sq((b-a)/6.7,(d-c)/6.7,.8),.12,dull('#e6e7e6'),0),(a+b)/2,(c+d)/2,.3),bar=(s,a,b,c,d)=>{r(rect((b-a)/6.7,(d-c)/6.7,.05,LB),(a+b)/2,(c+d)/2,.44);r(tx(s,3.1),(a+b)/2,(c+d)/2,.5)};
 lab(101,734,767,826);bar('CAMERA',107,415,773,798);bar('OPT',419,728,773,798);r(dk('OUT',3),534,812,.45);r(dk('IN',3),599,812,.45);lab(1208,1386,731,781);bar('AC IN  ~',1215,1380,738,763);
 rp('camera',c.lemo(),261,987,.3);
 {const g=G([k.cyl(20,.4,REAR,{seg:72})],[k.ring(20.2,19.95,.05,INS,{seg:96}),0,0,.38],[rb(9.1,3.7,1,.8,BLK,.2),0,17.7,.4],[k.ext(sq(22,9.7,.8),1,TEAL,.15),0,0,.4],[rb(12.8,9.6,13.4,.4,TEAL,.2),0,0,.6]);
  for(const s of [-1,1]){put(g,screw(2,STEEL,.9),s*9,0,1.4);put(g,rect(5.4,6.6,.12,HOLE),s*3.15,-.7,14);put(g,rect(2.2,1.6,.12,HOLE),s*3.15,3.2,14);put(g,k.ring(1.5,.8,.2,WHT),s*3.15,-1.2,14.05);put(g,k.cyl(1.3,.05,HOLE),s*20,11.5,0);for(const y of [-19,19])put(g,scr(2.9,1.7),s*14,y,0)}
  rp('opt',g,573,987,.3)}
 {const g=new T.Group,o=[[-20,-30],[20,-30],[30,-20],[30,20],[20,30],[-20,30],[-30,20],[-30,-20]];put(g,k.ext(k.shape(o),.3,BLK,0),0,0,0);put(g,k.cyl(28.6,.1,HOLE,{seg:64}),0,0,.3);
  for(let i=0;i<9;i++){const a=i/9*2*PI,b=k.ext(k.shape([[8,-2.6],[27,-7],[27.6,3],[8,2.6]]),.12,dull('#17181a',{roughness:.5}),0),q=new T.Group;b.rotation.x=.12;q.add(b);q.rotation.z=a;put(g,q,0,0,.5)}
  put(g,k.cyl(11.4,.7,INS),0,0,.4);put(g,k.cyl(9.6,.1,mt('#b9bdbf',{metalness:.5,roughness:.4})),0,0,1.1);
  for(const a of [28,21.6,16,10])put(g,(()=>{const m=k.mesh(new T.TorusGeometry(a,.62,10,72),STEEL);return m})(),0,0,2);
  for(let i=0;i<4;i++){const q=new T.Group;for(const s of [-1,1])q.add(tube([[4.5,s*1.8,2.6],[18,s*1.8,2.6],[33.5,s*2.6,1.7]],.6,STEEL,.1,20));put(q,screw(4.1,STEEL,1.6),35.4,0,1);q.rotation.z=PI/4+i*PI/2;g.add(q)}
  rp('fan',g,951,974,.3)}
 rp('ac',c.mains(),1297,941,.3);r(scr(2.8,1.3),1297,1176,.3);r(scr(2.9,1.5),261,1165,.3);for(const x of [389,1126])r(G([k.ring(2,1.6,.1,REAR)],[k.cyl(1.7,.12,HOLE)]),x,1222,.3)};
window.CFA_VIEWS={hero:{n:'Overview',az:-28,el:20,d:27,t:[0,-.1,0]},front:{n:'Front',az:0,el:2,d:16,t:[0,0,7.8]},ctl:{n:'Switch and lamps',az:0,el:3,d:7.6,t:[-2.6,.1,7.8]},rear:{n:'Rear',az:180,el:3,d:16,t:[0,0,-7.8]},conn:{n:'Connectors',az:180,el:5,d:8.4,t:[2.4,-.1,-7.8]},top:{n:'Top',az:0,el:78,d:27,t:[0,0,0]}};
