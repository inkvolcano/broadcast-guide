/* 3D model of the Panasonic AK-SHB800, the version PS with two round optical connectors. Built in millimetres, 1 unit = 30 mm.
   Positions and sizes are measured in the maker's dimensioned drawing (operating instructions DVQX1907YA, page 14), the fan cover follows the figure on page 17 of the operating guide,
   the colours the photo in the maker's 8K ROI brochure. x runs from the front (0) to the rear (177), y = 0 is the middle of the lens, +z is the side with the power and optical connectors. */
window.SHB_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,DEEP,SIL,NI,STEEL,GOLD,rb,rect,G,screw,lz,holed,plate,tube,tx,WH}=t,PI=Math.PI,S=4.656;
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-88.5/30,-21/30,0);k.scene.add(M);
 const put=(g,o,x,y,z=0)=>k.put(g,o,x,y,z),BODY=rough('#151618','body',{roughness:.6,metalness:.15}),SCR=mt('#1b1c1f',{metalness:.5,roughness:.4}),MILK=mt('#e9eded',{roughness:.3});
 const inst=(geo,m,l)=>{const I=new T.InstancedMesh(geo,m,l.length),X=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler;l.forEach(([x,y,z,rx=0,ry=0],i)=>{E.set(rx,ry,0,'YXZ');Q.setFromEuler(E);X.compose(new T.Vector3(x,y,z),Q,new T.Vector3(1,1,1));I.setMatrixAt(i,X)});I.receiveShadow=true;return I};
 const psc=(r=4)=>G([k.ring(r,r-.7,.7,SCR)],[k.cyl(r-.7,.4,SCR)],[screw(r*.72,SCR,.1),0,0,.4]);
 /* outline seen from behind: x = -z */
 const side=[[77.9,115.6,7],[77.9,89.8,3],[89.8,64.4,3],[89.8,-20.2,3],[77.9,-46.6,3],[77.9,-73.6,7]],mir=l=>l.map(([x,y,r])=>[-x,y,r]).reverse();
 const oct=[...side,...mir(side)],low=[[77.9,115.6,7],[77.9,89.8,3],[89.8,64.4,3],[89.8,-20.2,3],[77.9,-46.6,3],[77.9,-73.6,7],[-77.9,-73.6,7],[-77.9,-13.7,2],[-55.8,-2.6,2],[-55.8,74.7,2],[-77.9,86.2,2],[-77.9,115.6,7]];
 const X=k.face(M,'rear',0,0,0),slab=(p,a,b,m=BODY,e=.4)=>put(X,plate(p.map(q=>[...q]).reverse(),b-a,m,e),0,0,a);
 slab(oct,0,3);slab(low.map(([x,y,r])=>[x*.997,y>100?y-.4:y<-60?y+.4:y,r]),3.3,174);slab([[-50,88,0],[-50,-45,0],[-77.6,-46.6,3],[-89.5,-20.2,3],[-89.5,64.4,3],[-77.6,89.8,3]].reverse(),3.3,104);slab(low,174.3,177);
 slab(oct.map(([x,y,r])=>[x*.985,y*.985,r]),2,4,DEEP,0);slab(low.map(([x,y,r])=>[x<0&&x>-60?x-(-.8):x*.985,y*.985,r]),173,175,DEEP,0);

 /* ---- sides ---- */
 const zo=y=>{const a=Math.abs;return y>89.8?[77.9,0]:y>64.4?[77.9+(89.8-y)*.4685,-.438]:y>-20.2?[89.8,0]:y>-46.6?[89.8-(-20.2-y)*.4508,.424]:[77.9,0]};
 for(const s of [1,-1]){const l=[],rim=[];for(let j=0;j<25;j++)for(let i=0;i<7;i++){if(s>0&&(j==12||j==13)&&(i==2||i==3))continue;const y=81.2-j*5.01,x=14.9+i*5.01,[z,r]=zo(y);l.push([x,y,s*(z+.06),r,s>0?0:PI])}
  const g=G([inst(new T.CircleGeometry(1.35,18),DEEP,l)]);M.add(g);k.part('vents',g,{zoom:6,n:[0,0,s]});
  const f=k.face(M,s>0?'left':'right',0,0,s*77.9),q=(o,x,y,z=0)=>put(f,o,s*x,y,z);
  /* handle */
  const h=G([tube([[57.7+4,97.6,-1],[61.7,97.6,8],[63,97.6,13.5],[67,97.6,16.6],[73,97.6,16.4],[104,97.6,16.4],[110,97.6,16.6],[114,97.6,13.5],[115.3,97.6,8],[115.3,97.6,-1]].map(([x,y,z])=>[s*x,y,z]),4,BLK,.3,100)]);for(const x of [61.7,115.3])put(h,k.ring(4.8,3.9,.6,BLK),s*x,97.6,0);f.add(h);k.part('handle',h,{zoom:5});
  k.part('plane',q(G([k.ring(1.9,1.45,.05,WH)],[rect(.4,6,.05,WH)]),22.9,99.4,.04),{zoom:4});
  for(const x of [12.9,164])for(const y of [110.6,-68.6]){q(rb(8,9.6,.1,2.4,DEEP,0),x,y+(y>0?.6:-.6),.02);q(psc(3.6),x,y,.1)}
  if(s>0)for(const x of [30.2,147.4])q(rb(10,11,.12,1.6,'#0c0d0e',0),x,-68.4,.02)}

 /* ---- top and underside ---- */
 for(const [sd,y] of [['top',115.7],['bottom',-73.7]]){const top=sd=='top',f=k.face(M,sd,0,y,0),q=(o,x,z,h=0)=>put(f,o,x,top?-z:z,h);
  q(rb(163.7,136,.5,.6,BODY,.1),88.65,0,0);const big=new T.Group,wire=new T.Group,hole=(r,m='#2a2c2f')=>G([k.ring(r,r*.86,.1,m)],[k.cyl(r*.86,.05,DEEP)]);
  for(const x of [31,81.8,132.6])for(const z of [-35,0,35])put(big,hole(4.9,STEEL),x,z,.62);f.add(big);k.part(top?'holest':'holesb',big,{zoom:8});
  for(const x of [18.1,63.1])for(const z of [-35,35])put(wire,hole(1.9,STEEL),x,z,.62);f.add(wire);k.part('wire',wire,{zoom:6});
  for(const z of [-35,0,35])q(hole(2.7),41.5,z,.62);for(const z of [-48,48]){for(const x of [18.1,88.5,159.2])q(hole(1.5),x,z,.62);q(psc(3.2),25.1,z,.5)}for(const z of [-23.5,23.5])for(const x of [122,159.2])q(hole(2),x,z,.62);for(const z of [-26,26])q(psc(3.2),41.5,z,.5);
  if(!top){const g=new T.Group;for(const x of [18.6,157.7])for(const z of [-58,58])put(g,rb(17.2,7.2,1.6,3.5,BLK,.4),x,z,.5);f.add(g);k.part('feet',g,{zoom:9})}}

 /* ---- front ---- */
 const F=k.face(M,'front',0,0,0),fp=(o,x,y,z=0)=>put(F,o,(x-489)/S,(633-y)/S,z);
 fp(plate([[-38,-16.6,4.5],[38,-16.6,4.5],[38,16.4,.5],[-38,16.4,.5]],.8,BODY,.2),489,175.3,0);
 const lamp=()=>G([rb(40.4,12.5,3.6,1,BLK,.3)],[rb(38.4,10.6,3.9,.7,MILK,.3)]);
 k.part('ftally',fp(lamp(),489,177.5,.8),{zoom:6});
 {const g=G([k.ext((()=>{const s=new T.Shape;s.moveTo(48.6,13);s.lineTo(-7,13);s.absarc(-7,0,13,PI/2,PI*1.5,false);s.lineTo(48.6-13.6,-13);s.lineTo(35,13);return s})(),1,BODY,.2)]),q=G([rb(26.2,25.8,.8,.8,BODY,.2),-1,0,0],[k.cyl(12.9,.8,BODY),-12.4,0,0],[rb(14,25.8,3.2,.8,BODY,.3),7.8,0,0],[rb(8,25.4,1.6,.8,BODY,.2),19.7,0,0],[psc(3.4),19.7,8.4,1.5],[psc(3.4),19.7,-8.6,1.5]);k.part('axis',fp(q,740,347,0),{zoom:6})}
 for(const [a,b] of [[218,118],[758,118],[218,951],[758,951],[865,547],[111,663]])fp(psc(),a,b,0);
 const coin=()=>G([k.ring(5.1,4.6,3,SCR)],[k.cyl(4.6,2.4,SCR)],[rect(9.2,1,.1,DEEP),0,0,2.42]);fp(rb(4.6,17,.06,2.2,DEEP,0),826.5,907,.02);fp(coin(),810,947,0);
 {/* EF mount with its locking ring */const m=new T.Group,ang=(r,a)=>[Math.cos(a*PI/180)*r,Math.sin(a*PI/180)*r];
  m.add(lz([[59.5,0],[59.5,1.1],[59,1.6],[43,1.6],[43,9.4],[42.4,10],[35.7,10],[35.7,17.5]],BODY,.85));
  for(const a of [30,90,150,210,270,330]){const h=G([k.ring(4,2.9,.8,SCR)],[k.cyl(2.9,.5,SCR)],[k.cyl(1.4,.1,DEEP,{seg:6}),0,0,.5]);put(m,h,...ang(50,a),1.5)}
  /* ring: eight smooth lands and four ribbed grips */
  const ring=lz([[35.8,17],[40.6,17],[41.4,17.6],[41.4,28],[40.4,29.8],[38.6,30.2],[34.6,30.2],[34.6,22]],BLK,.85),L=new T.Group;L.add(ring);
  for(const c of [0,60,120,180,240,300])for(let i=-3;i<4;i++){const a=(c+i*3.4)*PI/180,b=k.box(1,1.4,9.6,'#1d1f21');b.position.set(Math.cos(a)*41.4,Math.sin(a)*41.4,23.4);b.rotation.z=a;L.add(b)}
  m.add(lz([[34.6,22],[32.6,22],[32.6,25.6],[24.6,25.6],[24.6,16],[20.8,16]],mt('#b9bdbf',{metalness:.85,roughness:.3}),.85));
  for(const a of [45,135,225,315])put(L,screw(1.8,SCR,.4),...ang(36.4,a),30.1);
  put(m,k.cyl(1.2,1.2,SIL),...ang(29.7,0),25.6);put(m,k.cyl(1.1,.06,DEEP),(631-489)/S,(633-550)/S,25.63);
  /* tabs of the bayonet */
  for(const [a,b] of [[56,100],[172,218],[296,342]]){const q=[];for(let i=0;i<=14;i++)q.push(ang(27.2,a+(b-a)*i/14));for(let i=14;i>=0;i--)q.push(ang(24.2,a+(b-a)*i/14));put(m,k.ext(k.shape(q),1.2,mt('#a9adaf',{metalness:.85,roughness:.35}),0),0,0,24.6)}
  /* black mask with the window of the sensor, contacts */
  const C=(r,n=72)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*2*PI)*r,Math.sin(i/n*2*PI)*r]);
  put(m,holed(C(24.6),[C(20.4).map(([x,y])=>[x,Math.max(-13.7,Math.min(14.4,y))])],1.4,DEEP),0,0,15.4);put(m,rect(41,29,.2,mt('#20303c',{metalness:.6,roughness:.1})),0,.3,14.6);
  {const q=[];for(let i=0;i<=16;i++)q.push(ang(26.4,236+68*i/16));for(let i=16;i>=0;i--)q.push(ang(21,236+68*i/16));put(m,k.ext(k.shape(q),1.6,BLK,.1),0,0,23.6);for(const [a,b] of [[450,730],[460,735],[471,737],[486,738],[497,737],[507,736],[518,733],[529,730]])put(m,k.cyl(.65,.5,GOLD),(a-489)/S,(633-b)/S,25.3)}
  /* print on the ring */
  put(L,(()=>{const o=tx('LOCK',2.6);o.rotation.z=-.62;return o})(),(604-489)/S,(633-478)/S,30.4);put(L,(()=>{const o=k.ext(k.shape([[3.6,-.4],[-3.4,-.4],[-.6,.9],[-.6,.1],[3.6,.1]]),.05,WH,0);o.rotation.z=-.3;return o})(),(566-489)/S,(633-460)/S,30.3);
  m.add(L);k.part('ring',L,{zoom:9,turn:1});k.part('mount',put(F,m,0,0,0),{zoom:10});}

 /* ---- rear ---- */
 const R=k.face(M,'rear',177,0,0),rp=(o,x,y,z=0)=>put(R,o,(x-1483)/S,(633-y)/S,z);
 for(const [a,b] of [[1213,118],[1753,118],[1209,231],[1209,698],[1213,951],[1753,951],[1860,547]])rp(psc(),a,b,0);for(const y of [207,747])rp(psc(3.1),1778,y,0);
 k.part('btally',rp(lamp(),1483,177.5,0),{zoom:6});
 k.part('opt',rp(k.cyl(1.3,.5,'#dfe5e2'),1275,401),{zoom:4});k.part('dcl',rp(k.cyl(1.3,.5,'#dfe5e2'),1275,573),{zoom:4});
 rp(rb(55.8,35.8,.12,1.4,'#2a2d30',.02),1292,840,.02);rp(rb(4.6,17,.06,2.2,DEEP,0),1145,907,.02);rp(coin(),1161,947,0);
 {const l=[];for(const x of [1457.5,1495,1541,1578.5,1625,1662])for(let j=0;j<10;j++)l.push([(x-1483)/S,(633-796-j*13.95)/S,.05]);const g=G([inst(rb(6,1.2,.1,.55,DEEP,0).geometry,DEEP,l)]);R.add(g);k.part('slots',g,{zoom:6})}
 /* fan with filter and cover */
 {const g=new T.Group,W=85.6,sq=(w,r)=>[[-w,-w,r],[w,-w,r],[w,w,r],[-w,w,r]];
  put(g,rb(88.9,102,3,1.6,BODY,.4),0,-.2,0);for(const x of [1349,1667])for(const y of [290,730])put(g,psc(3.1),(x-1508.5)/S,(509.5-y)/S,3);
  /* cover: frame, ring, eight spokes, hub */
  const oc=[[-24,-39],[24,-39],[39,-24],[39,24],[24,39],[-24,39],[-39,24],[-39,-24]];put(g,holed(sq(42.7,1.6),[oc],9,BLK),0,0,3);put(g,rb(80,80,2,1,mt('#3d4144',{roughness:1}),0),0,0,6);
  const cov=G([k.ring(27,25.4,2,BLK),0,0,9.8],[k.cyl(12.4,2,BLK),0,0,9.8]);for(let i=0;i<8;i++){const a=i*PI/4,L=i%2?44:39.5,b=k.box(L-11,1.7,2,BLK);b.position.set(Math.cos(a)*(11+(L-11)/2),Math.sin(a)*(11+(L-11)/2),10.8);b.rotation.z=a;cov.add(b)}g.add(cov);
  for(const x of [-35.7,35.7])for(const y of [-35.7,35.7])put(g,G([k.ring(3.6,2.9,.6,BLK)],[psc(2.9)]),x,y,11.6);for(const s of [-1,1])put(g,rb(20,3,3,.6,BLK,.3),0,s*40.5,9.6);
  k.part('fan',rp(g,1508.5,509.5,0),{zoom:8})}
 k.part('prompt',rp(G([k.cyl(7,.6,SCR)],[t.bnc(false,12)]),1771,340),{zoom:5});rp(psc(2.3),1789.5,372.5,0);
 {const o=q=>[[-4.6*q,-8.4*q,1.6],[4.6*q,-9.8*q,1.6],[4.6*q,9.8*q,1.6],[-4.6*q,8.4*q,1.6]],g=G([plate(o(1.2),1,NI,.2)],[plate(o(1),5.6,NI,.3)],[plate(o(.84),5.7,BLK,.05)]);
  for(const [x,n,d] of [[2.1,5,0],[0,5,1.25],[-2.1,5,0]])for(let i=0;i<n;i++)put(g,G([k.ring(.7,.42,.08,GOLD)],[k.cyl(.42,.05,DEEP)]),x,(2-i)*2.5-d+.6,5.75);
  for(const y of [426,542])put(g,G([k.cyl(3,4.6,NI,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,4.6]),0,(483.5-y)/S,0);k.part('trunk',rp(g,1778,483.5),{zoom:5})}
 /* connectors behind the step, 104 mm from the front */
 const C2=k.face(M,'rear',104.4,0,0),cp=(o,x,y,z=0)=>put(C2,o,(x-1483)/S,(633-y)/S,z);
 for(const [i,y] of [['optin',377],['optout',448]])k.part(i,cp(G([rb(24.7,10.8,1.6,.8,SIL,.2)],[screw(1.8,SIL,.5),-10.2,0,1.6],[screw(1.8,SIL,.5),9.6,0,1.6],[k.cyl(4.8,2,NI),0,0,1.6],[k.ring(4.4,3.5,7,NI),0,0,3],[k.cyl(3.5,.1,DEEP),0,0,3.6],[k.cyl(1.25,6,WH),0,0,3]),1131,y),{zoom:4});
 {const g=G([rb(23.8,22,1.4,1,BLK,.3)],[k.ring(8.4,7.4,5,BLK),0,.1,1],[k.cyl(7.5,.2,DEEP),0,.1,1.3],[psc(2.4),(1103-1144.5)/S,(572.5-535)/S,1.3],[psc(2.4),(1186-1144.5)/S,(572.5-610)/S,1.3]);
  for(const [x,y] of [[1136,554],[1154,563],[1163,582],[1145,591]])put(g,k.cyl(.9,3,GOLD),(x-1145)/S,(572-y)/S,1.4);k.part('dcin',cp(g,1144.5,572.5),{zoom:4,n:[0,0,1]})}
};
