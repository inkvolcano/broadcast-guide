/* 3D model of the LDK 4426 3G triax to 3G fiber converter. 1 unit = 30 mm.
   Sizes: outlines on page 26 (480 x 250 x 194 mm over the frame), 0.848 pixel per mm. Connector side: page 17, 2.31 pixels per mm. Lamps: page 19. Cable hinge: page 16.
   Heights are mm from the floor. The connector side faces +z. */
function LDK4426Model(k){
const T=k.T,S=k.scene,put=k.put,B='#4a5054',B2='#34393c',D='#151719',BK='#090a0b',G='#8d9496',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),h=m=>(m-97)/30;
/* body: rounded plan outline at each height: [height, half length, half width, corner] */
{const st=[[30.7,163,118,4],[122.6,164,120,4],[122.6,161,118,4],[125,161,118,4],[125,164,120,4],[156.8,170.5,123,5],[156.8,168.5,121,5],[158.5,168.5,121,5],[158.5,170.5,123,5],[166,170.5,121,6],[173,170.5,115,7],[179,169.5,106,8],[182.8,166,95,8]],N=8,P=[],ix=[];
 for(const [y,l,w,r] of st)for(const [sx,sz,a0] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<N;i++){const a=(a0+i/(N-1))*Math.PI/2;P.push((sx*(w-r)+Math.cos(a)*r)/30,h(y),(sz*(l-r)+Math.sin(a)*r)/30)}
 const M=N*4;for(let j=0;j<st.length-1;j++)for(let i=0;i<M;i++){const a=j*M+i,b=j*M+(i+1)%M;ix.push(a,a+M,b,b,a+M,b+M)}
 for(let i=1;i<M-1;i++){const o=(st.length-1)*M;ix.push(o,o+i+1,o+i,0,i,i+1)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();const m=k.mesh(g,k.mat(B,{roughness:.6}));m.material.side=T.DoubleSide;S.add(m)}
/* two rails on the lid */
for(const s of [-1,1]){put(S,k.box(30/30,.32,300/30,B2),s*72/30,h(187.5),0);for(const q of [-1,1])put(k.face(null,'top',s*72/30,h(192.8),q*130/30),k.screw(.16),0,0,0)}
/* feet and the two cross bars under them */
for(const q of [-1,1]){for(const s of [-1,1])put(S,k.cyl(.52,.5,BK),s*60/30,h(12),q*104/30).rotation.x=-Math.PI/2;put(S,k.box(222/30,.18,40/30,B2),0,h(10),q*104/30)}
/* tube frame: a hoop at each end, joined by two tubes along the floor */
{const pt=[],q=(x,y,z)=>pt.push(new T.Vector3(x/30,h(y),z/30));
 const end=s=>[[115,10,s*146],[115,17,s*172],[115,44,s*196],[115,100,s*211],[115,140,s*220],[111,162,s*225],[98,178,s*229],[72,184,s*230],[0,184,s*231],[-72,184,s*230],[-98,178,s*229],[-111,162,s*225],[-115,140,s*220],[-115,100,s*211],[-115,44,s*196],[-115,17,s*172],[-115,10,s*146]];
 for(const p of end(1))q(...p);q(-115,10,70);q(-115,10,-70);for(const p of end(-1).reverse())q(...p);q(115,10,-70);q(115,10,70);
 S.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt,true,'centripetal'),400,10/30,18,true),k.mat('#6d7477',{metalness:.5,roughness:.4})))}
/* hinge on the frame that holds the mains cable (page 16) */
{const g=new T.Group,t=new T.Mesh(new T.TorusGeometry(.34,.06,10,30),CH);t.scale.set(.7,1.35,1);put(g,t,0,-.3,.12);const r=new T.Mesh(new T.TorusGeometry(.42,.07,10,30),CH);r.rotation.x=Math.PI/2-.2;g.add(r);k.part('c-hinge',put(S,g,-115/30,h(118),216/30),{zoom:7,n:[-.4,.1,1]})}
/* ===== connector side ===== */
{const F=k.face(null,'left',0,h(30.7),163.6/30),x=p=>(p-475)/2.31/30,y=p=>(472-p)/2.31/30,P=(o,a,b,z=0)=>put(F,o,x(a),y(b),z),pl=(a,b,c,d,z,t,m,r)=>P(k.rbox((b-a)/2.31/30,(d-c)/2.31/30,t,r,m),(a+b)/2,(c+d)/2,z);
 for(const [a,b] of [[300,280],[390,280],[300,419],[390,419],[406,266],[648,266],[406,434],[648,434]])P(k.screw(.075),a,b,.02);
 pl(311,378,302,403,0,.04,'#d9dddd',.08);pl(414,642,271,429,0,.06,B2,.08);
 /* lamps: page 19, panel 446..701 x 1196..1543 */
 const X=p=>311+(p-446)*67/255,Y=p=>302+(p-1196)*101/347,led=(p,q,c)=>P(k.cyl(.038,.03,c),X(p),Y(q),.04),t=(s,p,q,z=.05)=>P(k.text(s,{h:z,color:'#15181a'}),X(p),Y(q),.046),grp=(id,l,o)=>{const g=new T.Group;F.add(g);for(const m of l)g.add(m);k.part(id,g,{zoom:8,...o})};
 const R=[1234,1277,1319,1362,1404,1447],GR='#35c24f';grp('l-tq',R.map(q=>led(485,q,GR)));grp('l-fq',R.map(q=>led(579,q,GR)));k.part('l-ts',led(485,1489,GR),{zoom:8});k.part('l-fs',led(579,1489,GR),{zoom:8});
 k.part('l-loc',led(675,1231,GR),{zoom:8});k.part('l-tst',led(675,1277,'#e8b52c'),{zoom:8});k.part('l-con',led(675,1323,GR),{zoom:8});k.part('l-bs',led(675,1489,GR),{zoom:8});
 t('LOC\nPWR',630,1231,.036);t('CAM\nTST',630,1277,.036);t('CAM\nCON',630,1323,.036);t('BS\nPWR',630,1489,.036);t('STATUS',532,1489,.034);t('+',532,1231,.07);t('-',532,1450,.07);
 P(k.box(.008,(1430-1255)*101/347/2.31/30,.004,'#15181a'),X(532),Y(1342),.043);for(const s of [-1,1]){const a=new T.Shape;a.moveTo(-.02,0);a.lineTo(.02,0);a.lineTo(0,.045*s);a.closePath();P(k.ext(a,.004,'#15181a',0),X(532),Y(s>0?1257:1428),.043)}
 /* triax connector */
 {const g=new T.Group;g.add(k.cyl(.78,.12,D));for(const [a,b] of [[-28,42],[49,-1],[-26,-41]])put(g,k.screw(.09),a/69.3,b/69.3,.12);put(g,k.ring(.6,.5,.75,CH),0,0,.12);put(g,k.cyl(.5,.35,BK),0,0,.12);put(g,k.ring(.42,.36,.55,'#1b1d1f'),0,0,.12);put(g,k.ring(.26,.2,.65,CH),0,0,.12);put(g,k.cyl(.045,.7,k.mat('#d9b45a',{metalness:.8}),{seg:14}),0,0,.12);k.part('c-trx',P(g,472,331,.06),{zoom:7})}
 /* two fiber connectors, set as diamonds */
 [['A',577],['B',614]].forEach(([n,a])=>{const g=new T.Group,o=k.rbox(.33,.33,.16,.02,'#2a63a8');o.rotation.z=Math.PI/4;g.add(o);put(g,k.ring(.09,.05,.12,CH),0,0,.16);put(g,k.cyl(.05,.06,'#f3f4f2'),0,0,.16);k.part('c-fib',P(g,a,306,.06),{zoom:7})});
 /* mains connector with two fuses */
 {const g=new T.Group;g.add(k.rbox(67/69.3,76/69.3,.08,.08,BK));for(const s of [-1,1]){put(g,k.cyl(.145,.07,D),s*13.5/69.3,20/69.3,.08);const l=k.box(.18,.035,.02,G);put(g,l,s*13.5/69.3,20/69.3,.16);l.rotation.z=s<0?.8:-.8}
  put(g,k.rbox(55/69.3,39/69.3,.05,.07,D),0,-14.5/69.3,.08);for(const [a,b] of [[-15.5,-9],[15.5,-9],[0,-18]])put(g,k.box(.05,.19,.2,CH),a/69.3,b/69.3,.16);k.part('c-ac',P(g,584.5,386,.06),{zoom:7})}
 {const g=new T.Group;g.add(k.cyl(.12,.09,CH,{seg:6}));put(g,k.cyl(.075,.3,CH),0,0,0);k.part('c-earth',P(g,438,410,.06),{zoom:8})}}
put(k.face(null,'right',0,0,-164/30),k.text('Not confirmed: the guide has\nno drawing of this side',{h:.26,color:'#a8b0b2'}),0,-.4,.03);
}
