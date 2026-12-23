/* 3D body of the URSA Cine cameras: 12K LF, 12K LF 100G and 17K 65.
   Scale: 1 unit = 27 mm. Measured from the maker's square-on line drawings of all six sides and the published size
   (body with EF mount 9.87 x 6 x 6 inch). X runs from lens to battery, Y is up, Z points to the operator. */
{
const BODY='#1a1c1e',PAN='#121315',DK='#08090a',KEY='#202326',MET='#8f9698',WH='#e9eceb',OR='#e58a2a';
/* drawing pixels to units. S operator side, H inside (screen open), R assist side (face x), F front (face x), Q rear (face x), U top, V underside */
const S=(x,y)=>[(x-677)/104.5,(474-y)/104.5],H=(x,y)=>S(x,y-970),R=(x,y)=>[(x-650.7)*.009692,(795-y)/103.5],F=(x,y)=>[(x-665)/106.8,(168.5-y)/104],Q=(x,y)=>[(x-635)/106.8,(1152.5-y)/104],U=(x,y)=>[(x-677)/104.5,(537-y)/104.5],V=(x,y)=>[(x-677)/104.5,(1308-y)/104.5];
const rearX=y=>3.885+(2.62-y)*.142,rad=d=>d*Math.PI/180,pol=(r,d)=>[Math.cos(rad(d))*r,Math.sin(rad(d))*r];

window.CINE={
/* Front of the URSA Cine Immersive, from the maker's side, front and rear drawings of that camera.
   Side drawing: x=(px-833)/95.9, y=(478.4-px)/95.9. Front drawing: 103 px per unit, lens centres at y -.1. */
nose(k,{sec,full,tail,rough,pan,torx}){
 const T=k.T,sc=k.scene,s2=(q,x)=>({x,pts:[...q,...[...q].reverse().map(([y,z])=>[y,-z])]});
 const A=[[2.46,1.6],[2.4,2.17],[1.97,2.6],[1.6,2.64],[0,2.64],[-1.9,2.62],[-2.2,2.55],[-2.55,2.25],[-2.82,1.53]];
 sc.add(k.loft([
  s2([[1.53,1.6],[1.5,2.14],[1.3,2.6],[1.0,2.96],[0,3.0],[-1.0,3.0],[-1.3,2.75],[-1.6,2.3],[-1.74,1.6]],-7.3),
  s2([[1.97,1.75],[1.9,2.2],[1.6,2.7],[1.15,3.05],[0,3.08],[-1.25,3.05],[-1.6,2.75],[-1.95,2.3],[-2.15,1.6]],-6.95),
  s2([[2.44,1.7],[2.38,2.17],[1.97,2.66],[1.6,2.8],[0,2.9],[-1.9,2.7],[-2.2,2.55],[-2.55,2.2],[-2.82,1.53]],-6.25),
  s2(A,-5.42),s2(A,-4.36),sec(full,-4.28),sec(full,-3.05),sec(full,2.9),tail],rough,true));
 /* seams between the front, the middle and the body */
 for(const x of [-5.42,-3.05])sc.add(k.loft([x-.012,x+.012].map(q=>s2((x<-4?A:full).map(([y,z])=>[y*1.003,z*1.003]),q)),k.mat('#050607'),true));
 /* the wide shell round each side */
 const W=[[2.0,2.4],[1.96,2.68],[1.2,4.05],[.54,4.19],[-.77,4.19],[-1.28,4.08],[-2.17,2.72],[-2.21,2.4]],m=(a,f)=>a.map((q,i)=>f(q,i));
 for(const v of [1,-1]){const R=[
   [-6.65,[[1.2,2.4],[1.18,2.8],[.95,3.4],[.5,3.5],[-.7,3.5],[-1.0,3.42],[-1.24,2.8],[-1.27,2.4]]],
   [-6.18,[[1.74,2.4],[1.7,2.72],[1.1,3.85],[.52,4.0],[-.75,4.0],[-1.18,3.88],[-1.86,2.72],[-1.9,2.4]]],
   [-5.87,W],[-5.42,W],[-5.0,m(W,([y,z],i)=>[y*.99,z>3?z-.12:z])],
   [-4.64,[[1.95,2.4],[1.9,2.62],[1.0,3.45],[.6,3.57],[-.84,3.57],[-1.1,3.45],[-2.1,2.62],[-2.14,2.4]]],
   [-4.36,[[1.62,2.3],[1.58,2.5],[1.35,2.66],[1.2,2.68],[-1.35,2.68],[-1.5,2.66],[-1.78,2.5],[-1.82,2.3]]]].map(([x,q])=>({x,pts:v>0?q.map(([y,z])=>[y,z]):[...q].reverse().map(([y,z])=>[y,-z])}));
  sc.add(k.loft(R,rough));
  /* grille block beside the lenses, with its fins */
  const g=k.face(null,v>0?'left':'right',0,0,v*3.0),X=x=>v*x,pl=(P,h,mt,z)=>{const p=P.map(([x,y])=>[X(x),y]);k.put(g,k.plate(v>0?p:p.reverse(),h,mt,.02),0,0,z)};
  pl([[-7.27,-.98],[-6.5,-1.02],[-6.38,-.95],[-6.38,.85],[-6.5,.98],[-7.27,.98]],.14,rough,0);
  pl([[-6.95,-.55],[-6.7,-.98],[-6.36,-.98],[-6.36,.78],[-6.7,.78],[-6.95,.35]],.4,rough,.0);
  pl([[-6.72,-.86],[-6.3,-.86],[-6.3,.68],[-6.72,.68]],.03,'#050606',.4);
  for(let i=0;i<9;i++)k.put(g,k.rbox(.36,.055,.12,.01,rough),X(-6.51),-.8+i*.178,.38)}
 /* front plate */
 const F=k.face(null,'front',-7.3,0,0),sy=P=>[...P,...[...P].reverse().map(([x,y])=>[-x,y])],put=(P,h,mt,z,b=.02)=>{const p=sy(P),a=p.reduce((s,[x,y],i)=>{const [u,w]=p[(i+1)%p.length];return s+x*w-u*y},0);return k.put(F,k.plate(a<0?p.reverse():p,h,mt,b),0,0,z)};
 put([[2.14,1.53],[2.88,1.1],[3.0,.78],[3.0,-.95],[2.88,-1.22],[2.14,-1.74]],.14,rough,-.04,.04);
 put([[.68,1.31],[2.28,1.31],[2.55,1.02],[2.57,-1.06],[2.24,-1.52],[.66,-1.52],[.36,-1.06],[0,-1.06]].slice(0,7),.1,pan,.08,.03);
 for(const [y,q] of [[1.12,1],[-1.32,-1]])k.put(F,k.plate(q>0?[[-.24,-.17],[.24,-.17],[.42,.06],[.38,.16],[-.38,.16],[-.42,.06]]:[[-.42,-.16],[.42,-.16],[.42,-.06],[.24,.17],[-.24,.17],[-.42,-.06]],.06,rough,.02),0,y,.17);
 for(const v of [1,-1])for(const y of [.95,-1.06])k.put(F,torx(.055),v*2.37,y,.18);
 /* two fixed fisheye lenses, 64 mm between their centres */
 const L=new T.Group,blk=k.mat('#0a0b0c',{roughness:.5}),gl=new T.MeshPhysicalMaterial({color:'#1a0f2c',roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.42,envMapIntensity:.7});
 for(const v of [1,-1]){const g=k.put(L,new T.Group,v*1.185,-.1,.1);g.add(k.tube(1.18,1.18,1.06,.5,blk));
  for(const [r,z,c] of [[1.06,.2,'#0c0d0f'],[.94,.24,'#07080a'],[.8,.27,'#100c1a'],[.62,.3,'#07060d'],[.4,.33,'#140c22'],[.2,.36,'#020204']])k.put(g,k.cyl(r,.05,k.mat(c,{roughness:.6,metalness:0})),0,0,z);
  
  const R=(1.06**2+.4**2)/(2*.4),d=new T.Mesh(new T.SphereGeometry(R,64,24,0,Math.PI*2,0,Math.asin(1.06/R)),gl);d.rotation.x=Math.PI/2;d.position.z=.46-(R-.4);g.add(d);k.put(g,k.ring(1.12,1.06,.03,'#1c1f22'),0,0,.48)}
 k.part('lenses',k.put(F,L,0,0,0),{zoom:13,az:.35});
 /* microphones in the slope above the lenses */
 {const mg=k.group(null,-6.6,2.24,0);mg.rotation.set(-Math.PI/2+.6,-Math.PI/2,0,'YXZ');mg.add(k.put(mg,k.plate([[-1.86,-.36],[1.86,-.36],[1.86,.32],[-1.86,.32]],.08,pan,.02),0,0,-.04));const mic=new T.Group;mic.add(k.plate([[-1.72,-.24],[1.72,-.24],[1.74,.22],[-1.74,.22]],.04,'#08090a',.01));const n=[];for(let y=-.19;y<.2;y+=.05)for(let x=-1.65;x<=1.65;x+=.05)n.push([x+(Math.round(y/.05)%2?.025:0),y]);const im=new T.InstancedMesh(new T.CircleGeometry(.016,6),k.mat('#50565a'),n.length),mt=new T.Matrix4;n.forEach(([x,y],i)=>im.setMatrixAt(i,mt.makeTranslation(x,y,.045)));mic.add(im);k.part('mic',k.put(mg,mic,0,0,.06),{zoom:9,az:.1,el:.3})}
 /* plate on top, behind the microphones */
 {const t=k.face(null,'top',-5.35,2.46,0);k.put(t,k.plate([[-.7,-1.5],[1.0,-1.5],[1.0,1.5],[-.7,1.5]],.05,rough,.02),0,0,0);for(const v of [1,-1])k.put(t,torx(.07),.1,v*1.25,.05)}
},
body(k,o){
 const T=k.T,M=o.model,imm=M.startsWith('imm'),g100=M=='lf100'||M=='imm100',k17=M=='17k',sc=k.scene,out={};
 const rough=k.mat(BODY,{roughness:.72}),pan=k.mat(PAN,{roughness:.78}),steel=k.mat('#b9bdbd',{metalness:.85,roughness:.32}),grey=k.mat('#8d9294',{metalness:.7,roughness:.42}),brass=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const torx=(r=.09)=>{const g=new T.Group;g.add(k.ring(r*1.35,r,.03,DK));g.add(k.cyl(r,.05,'#1b1d1f'));k.put(g,k.ring(r*.62,r*.34,.012,'#4a4f52'),0,0,.05);return g};
 const hole=r=>{const g=new T.Group;g.add(k.ring(r*1.3,r,.04,'#3b3f42'));g.add(k.ring(r,r*.86,.03,MET));g.add(k.cyl(r*.86,.012,'#000000'));return g};
 /* the lit white frame round the buttons */
 const btn=(w,h,t,q={})=>{const g=k.btn(w,h,t,{m:KEY,h:q.h||.07,r:.045,d:.09});g.add(k.put(g,k.frame(w*.98,h*.98,.012,.018,.045,q.c||'#cfd4d5'),0,0,.085));return g};
 const poly=(f,P,h,m,z=0,b=.02,map=S)=>{const p=P.map(a=>map(...a)),A=p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0);return k.put(f,k.plate(A<0?p.reverse():p,h,m,b),0,0,z)};

 /* ---------- body: nose, shoulder and barrel ---------- */
 const sec=(q,x)=>({x,pts:[...q.map(([y,z])=>[y,Math.min(z,y<1.75&&y>-1.875?2.18:9)]),...[...q].reverse().map(([y,z])=>[y,-z])]});
 const front=[[1.98,.9],[1.9,1.25],[1.25,1.9],[.9,1.98],[-.9,1.98],[-.92,1.98],[-1.3,1.88],[-1.95,1.25],[-2.02,.9]],
  mid=[[2.5,1.5],[2.42,1.85],[1.75,2.2],[1.4,2.25],[-1.5,2.18],[-1.55,2.18],[-1.8,2.2],[-2.55,1.75],[-2.81,1.4]],
  full=[[2.52,1.5],[2.5,1.92],[1.76,2.38],[1.73,2.42],[-1.87,2.18],[-1.88,2.42],[-1.9,2.38],[-2.62,1.95],[-2.81,1.5]];
 const tail=sec(full,0);tail.pts=tail.pts.map(([y,z])=>[y,z,rearX(y)-.17]);
 if(imm)CINE.nose(k,{sec,full,tail,rough,pan,torx});else sc.add(k.loft([sec(front,-4.3),sec(mid,-3.6),sec(full,-2.92),sec(full,2.9),tail],rough,true));

 /* ---------- front ---------- */
 if(!imm){
 const fr=k.face(null,'front',-4.3,0,0),ly=-.05;
 {const p=[[-.9,1.98],[-1.25,1.9],[-1.9,1.25],[-1.98,.9],[-1.98,-.9],[-1.88,-1.3],[-1.25,-1.95],[-.9,-2.02],[.9,-2.02],[1.25,-1.95],[1.88,-1.3],[1.98,-.9],[1.98,.9],[1.9,1.25],[1.25,1.9],[.9,1.98]],s=k.shape(p),h=new T.Path;h.absarc(0,ly,1.04,0,Math.PI*2);s.holes.push(h);k.put(fr,k.ext(s,.09,rough,.02),0,0,-.06);
  /* raised rim round the mount plate */
  const s2=k.shape(p.map(([x,y])=>[x*1.02,y*1.02])),i=new T.Path(p.map(([x,y])=>new T.Vector2(x*.945,y*.945)));s2.holes.push(i);k.put(fr,k.ext(s2,.13,pan,.03),0,0,-.05)}
 {/* sensor behind the mount */
  const g=k.group(fr,0,ly,0),z=-.95;g.add(k.put(g,k.ring(1.08,1.02,1.0,'#070808'),0,0,z));k.put(g,k.cyl(1.02,.02,'#0b0c0d'),0,0,z);const w=k17?1.88:1.32,h=.864;k.put(g,k.rbox(Math.min(1.98,w+.3),1.2,.03,.08,'#050606'),0,0,z+.02);
  const c=k.screen(w,h,256,(q,a,b)=>{const G=q.createLinearGradient(0,b,a,0);[['0','#0e2f22'],['.3','#1d3f63'],['.55','#4a2a57'],['.8','#5b2a2c'],['1','#3a2320']].forEach(([p,x])=>G.addColorStop(+p,x));q.fillStyle=G;q.fillRect(0,0,a,b)});k.put(g,c,0,0,z+.06);k.put(g,k.frame(w+.06,h+.06,.03,.03,.02,'#050606'),0,0,z+.05)}
 for(const m of o.mounts){const g=k.put(fr,new T.Group,0,ly,.03);CINE.mount(k,g,m,{torx,steel,grey,brass,rough,pan});k.part('mount',g,{zoom:13,az:.35});k.extra('m_'+m,g)}
 /* microphones under a mesh on the slope above the lens */
 {const mg=k.group(null,-3.93,2.27,0);mg.rotation.set(-Math.PI/2+.62,-Math.PI/2,0,'YXZ');const mo=[[-1.72,.22],[-1.6,-.24],[1.6,-.24],[1.72,.22]];mg.add(k.put(mg,k.plate([[-1.82,.3],[-1.68,-.3],[1.68,-.3],[1.82,.3]],.06,pan,.02),0,0,-.03));
  const mic=new T.Group;mic.add(k.plate(mo,.04,DK,.01));const n=[];for(let y=-.19;y<.2;y+=.05)for(let x=-1.6;x<=1.6;x+=.05)n.push([x+(Math.round(y/.05)%2?.025:0),y]);const im=new T.InstancedMesh(new T.CircleGeometry(.016,6),k.mat('#50565a'),n.length),m=new T.Matrix4;n.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x,y,.045)));mic.add(im);k.part('mic',k.put(mg,mic,0,0,.035),{zoom:9,az:.1,el:.3})}
 }
 const lemo=(r,n,col)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.14,grey));g.add(k.ring(r*.8,r*.66,.09,'#26292b'));k.put(g,k.cyl(r*.66,.05,col));k.put(g,k.box(.03,.09,.09,'#26292b'),0,r*.66,.05);const ps=n==7?[[0,0],...[0,1,2,3,4,5].map(i=>pol(r*.38,i*60))]:[90,210,330].map(a=>pol(r*.32,a));for(const [x,y] of ps)k.put(g,k.cyl(r*.085,.03,'#1a1206',{seg:10}),x,y,.04);k.put(g,k.cyl(.02,.01,'#c4121c'),0,r*.9,.14);return g};
 /* side column with the viewfinder port, EXT and RS */
 if(!imm){const c=k.group(null,-3.72,-.1,-2.5);c.rotation.y=-2.2;const p=[[-.5,1.42],[.46,1.48],[.38,.8],[.36,-.9],[.46,-1.42],[-.3,-1.42],[-.42,-1.05],[-.58,-.85],[-.58,.95]].reverse();k.put(c,k.plate(p,.62,rough,.04),0,0,-.55);
  const z=.07,P=(q,x,y,d=0)=>k.put(c,q,x,y,z+d);k.plate;P(k.rbox(.66,.62,.02,.06,DK),-.05,.86,-.01);P(k.text('VIEWFINDER',{h:.075}),-.06,1.28,.01);
  const v=new T.Group,u=k.usbc();u.rotation.z=Math.PI/2;v.add(k.put(v,u,.14,0,0));const sc1=hole(.05);sc1.children[1].material=brass;k.put(v,sc1,-.14,0,0);k.part('vf',P(v,-.03,.86,.012),{zoom:7,az:0});

  k.part('ext',P(lemo(.27,7,brass),-.13,.02),{zoom:7,az:0});P(k.text('EXT',{h:.075}),-.13,.42,.01);k.part('rs',P(lemo(.25,3,'#a9925a'),-.05,-.92),{zoom:7,az:0});P(k.text('RS',{h:.075}),-.05,-.52,.01)}

 /* ---------- slanted shoulders: screws, ND keys, power ---------- */
 const l0=k.face(null,'left',0,0,0),r0=k.face(null,'right',0,0,0),TI=-.556;
 const slant=(f,x)=>{const g=k.group(f,x,2.13,2.15);g.rotation.x=TI;return g};
 const trap=(f,x,y,up)=>{const g=k.group(f,x,y,up?2.27:2.19),t=up?1:-1;g.rotation.x=up?TI:.53;const a=up?[[-.27,-.17],[.27,-.17],[.17,.19],[-.17,.19]]:[[-.17,-.19],[.17,-.19],[.27,.17],[-.27,.17]];k.put(g,k.plate(a,.035,pan,.012),0,0,-.005);k.put(g,torx(.085),0,0,.02);return g};
 for(const x of [406,715,1012])trap(l0,S(x,0)[0],1.97,1);for(const x of [406,731,1054])trap(l0,S(x,0)[0],-2.2,0);
 for(const x of [491,704,917])trap(r0,R(x,0)[0],1.97,1);for(const x of g100?[454,713,927]:[480,708,930])trap(r0,R(x,0)[0],-2.2,0);
 {const g=slant(l0,S(565,0)[0]),X=x=>S(x,0)[0]-S(565,0)[0],P=(q,x,y=0,z=0)=>k.put(g,q,X(x),y-.2,z);
  k.put(g,k.plate([[X(442),-.43],[X(676),-.43],[X(684),-.1],[X(670),.13],[X(455),.13]],.05,pan,.015),0,0,-.02);P(k.rbox(1.02,.31,.02,.07,DK),513.5,0,.025);
  k.part('nd',(()=>{const q=new T.Group;k.put(q,btn(.3,.23,'−',{h:.13}),-.272,0,0);k.put(q,btn(.3,.23,'+',{h:.13}),.272,0,0);return P(q,513.5,0,.035)})(),{press:1,zoom:7});P(k.box(.05,.25,.06,'#1f2224'),513.5,0,.035);
  P(k.rbox(.5,.32,.02,.06,DK),621,0,.025);const n=new T.Group;n.add(k.rbox(.38,.2,.03,.04,'#0c0d0e'));k.put(n,k.rbox(.15,.2,.12,.03,KEY),.07,0,.01);k.part('power',P(n,621,0,.04),{zoom:7});P(k.text('OFF  ⏻  ON',{h:.055}),621,.245,.035);
  k.part('led',P(k.rbox(.12,.03,.02,.01,k.mat('#e0101c',{emissive:'#b0000c'})),667,.13,.03),{zoom:6})}

 /* ---------- operator side: forward control panel ---------- */
 const f=k.face(null,'left',0,0,2.18);
 poly(f,[[252,352],[306,300],[452,297],[452,674],[345,674],[252,611]],.4,rough,0,.04);
 poly(f,[[260,362],[318,316],[444,316],[444,534],[260,534]],.03,pan,.39,.008);poly(f,[[260,556],[444,556],[444,664],[354,664],[260,603]],.03,pan,.39,.008);
 const Fz=k.group(f,0,0,.42),at=(q,p,z=0)=>k.put(Fz,q,p[0],p[1],z),tx=(s,p,q)=>at(k.text(s,{h:.066,...q}),p,.008);
 tx('H PHONE\nMONITOR\nIRIS',S(345,364),{h:.062,align:'right'});at(k.rbox(.27,.42,.02,.07,DK),S(362,363));
 k.part('wheelsel',at(k.slide(.22,.34,{at:1,c:OR,m:KEY}),S(362,363),.01),{});
 at(k.rbox(.32,.62,.02,.05,DK),S(407,363));k.part('wheel',at(k.wheel(.31,.21,{m:'#17191a'}),S(406,363),-.12),{});
 {const mw=k.knob(.33,.2,{mark:0,n:40,m:'#17191a'});k.put(mw,k.ring(.25,.23,.012,'#3a3e41'),0,0,.2);k.part('menuwheel',at(mw,S(307,413)),{turn:1})}tx('MENU',S(307,455));
 k.part('back',at(btn(.27,.21,''),S(362,432)),{press:1});tx('BACK',S(362,455));
 k.part('fwdlock',at(k.slide(.23,.28,{m:KEY}),S(407,432)),{});tx('LOCK ▼',S(411,455));
 poly(Fz,[[260,478],[438,478],[438,529],[386,529],[378,497],[322,497],[314,529],[260,529]],.05,rough,0,.015);poly(Fz,[[262,466],[438,466],[438,492],[262,492]],.02,DK,0,.005);
 [['iso','ISO / GAIN',290,516],['shutter','SHUTTER',348,512],['wbsw','WHITE BAL',407,516]].forEach(([i,t,x,y])=>{k.part(i,at(k.lever(),S(x,y),.045),{});tx(t,S(x-1,543),{h:.064});at(k.text('▲\n▼',{h:.05}),S(x-17,y),.06)});
 at(k.rbox(1.34,.37,.02,.08,DK),S(348.5,576),-.0);[['f1','F1',300],['f2','F2',349],['hfr','HFR',397]].forEach(([i,t,x])=>k.part(i,at(btn(.32,.25,t,{c:i=='f1'?'#22c55e':0}),S(x,576),.015),{press:1}));for(const x of [324.5,373])at(k.box(.06,.33,.07,'#1f2224'),S(x,576),.05);
 tx('MENU',S(301,618));k.part('fwdmenu',at(btn(.29,.21,''),S(334,630)),{press:1});
 {const b=new T.Group;b.add(k.plate([[-.2,.14],[-.2,-.05],[-.11,-.15],[.11,-.15],[.2,-.05],[.2,.14]].reverse(),.1,k.mat('#d01019',{emissive:'#5a0006'}),.02));k.put(b,k.text('REC',{h:.07}),0,0,.104);poly(Fz,[[381,613],[432,613],[432,634],[420,650],[393,650],[381,634]],.02,DK,0,.005);k.part('recfwd',at(b,S(406,631),.02),{press:1})}

 /* ---------- hinge column and rear grip of the screen ---------- */
 poly(f,[[457,299],[525,302],[525,672],[457,672]],.24,rough,0,.03);
 poly(f,[[1057,296],[1086,296],[1104,402],[1128,570],[1143,668],[1057,674]],.24,rough,0,.03);poly(f,[[1057,404],[1100,406],[1126,566],[1057,578]],.36,rough,0,.04);
 /* ---------- behind the screen ---------- */
 const sm=k.group(f,0,0,0),pl=(P,h,m,z,b)=>poly(sm,P,h,m,z,b,H);
 pl([[530,1270],[1050,1270],[1050,1640],[530,1640]],.02,'#0c0d0e',0,.005);pl([[540,1272],[762,1272],[762,1638],[540,1638]],.05,rough,.01,.015);pl([[543,1306],[758,1306],[758,1600],[543,1600]],.02,pan,.055,.006);
 const N=k.group(sm,0,0,.07),I=(q,p,z=0)=>k.put(N,q,p[0],p[1],z),nt=(s,p,q)=>I(k.text(s,{h:.066,...q}),p,.008);
 nt('MIC\nLINE\nAES',H(650,1347),{h:.068});nt('OFF\n48V',H(650,1412),{h:.068});nt('XLR1',H(578,1380));nt('XLR2',H(722,1380));
 for(const [n,x] of [[1,604],[2,696]]){I(k.rbox(.3,.44,.015,.08,DK),H(x,1345));I(k.rbox(.3,.36,.015,.08,DK),H(x,1409));k.part('xlr'+n,I(k.slide(.24,.36,{m:KEY,at:1}),H(x,1345)),{az:.35});k.part('ph'+n,I(k.slide(.24,.28,{m:KEY,at:1,c:OR}),H(x,1409)),{az:.35});const d=n==1?24:676;for(const y of [1336,1346,1356,1405,1415])I(k.cyl(.02,.006,WH,{seg:10}),H(n==1?624:676,y),.004);const s=n==1?-1:1,bx=H(x+s*24,0)[0];I(k.box(.01,.24,.004,WH),[bx,H(0,1359)[1]],.004);I(k.box(.01,.16,.004,WH),[bx,H(0,1401)[1]],.004)}
 for(const y of [1475,1520])I(k.rbox(1.83,.36,.015,.08,DK),H(649.5,y));
 [['infocus','FOCUS',577],['peak','PEAK',625],['instill','STILL',673],['menubtn','MENU',722]].forEach(([i,t,x])=>k.part(i,I(btn(.33,.24,t,{h:.062}),H(x,1475),.01),{press:1,az:.35}));
 [['inrec','REC',577],['inprev','|◀',625],['inplay','▶',673],['innext','▶|',722]].forEach(([i,t,x])=>k.part(i,I(btn(.33,.24,t,{h:.07}),H(x,1520),.01),{press:1,az:.35}));for(const x of [601,649,697.5])for(const y of [1475,1520])I(k.box(.05,.3,.05,'#1f2224'),H(x,y),.02);
 nt('POWER',H(650,1550),{h:.066});for(const s of [-1,1]){I(k.box(.5,.01,.004,WH),[H(650,0)[0]+s*.44,H(0,1550)[1]],.004);I(k.box(.01,.06,.004,WH),[H(650,0)[0]+s*.69,H(0,1547)[1]],.004)}
 /* media module in its bay */
 pl([[768,1272],[940,1272],[985,1300],[985,1400],[1008,1420],[1008,1490],[985,1515],[985,1590],[940,1636],[768,1636]],.02,'#050606',.012,.005);
 {const g=new T.Group,p=(P,h,m,z,b)=>poly(g,P,h,m,z,b,H);p([[777,1300],[925,1300],[951,1326],[951,1590],[925,1616],[777,1616]],.1,k.mat('#24272a',{roughness:.6}),0,.02);p([[806,1306],[940,1306],[940,1606],[806,1606]],.03,PAN,.09,.01);
  for(const [a,b] of [[1335,1412],[1500,1577]])p([[833,a],[908,a],[908,b],[833,b]],.012,'#1d2022',.118,.004);for(let i=0;i<9;i++)for(const y of [1316,1596])k.put(g,k.box(.05,.17,.03,'#0b0c0d'),...H(822+i*12.5,y),.115);
  p([[821,1436],[920,1436],[920,1475],[821,1475]],.02,'#1d2022',.118,.006);for(const y of [1373,1538]){k.put(g,k.rbox(.44,.3,.006,.03,WH),...H(870,y-8),.13);k.put(g,k.text('M.2',{h:.17,color:'#111'}),...H(870,y-8),.14);k.put(g,k.text('PCIe SSD',{h:.055}),...H(870,y+15),.14)}
  k.part('module',k.put(sm,g,0,0,.04),{zoom:10});
  const l=new T.Group;l.add(k.plate([[-.09,-.33],[.1,-.27],[.1,.27],[-.09,.33]],.16,KEY,.02));k.put(l,k.text('▶',{h:.09}),0,0,.165);k.part('modlatch',k.put(sm,l,...H(993,1455),.03),{zoom:7})}

 /* ---------- fold-out screen ---------- */
 const hx=S(530,0)[0],hinge=k.group(null,hx,0,2.44);out.hinge=hinge;{const c=k.cyl(.09,1.55,'#1b1d1f');c.rotation.x=Math.PI/2;k.put(sc,c,hx-.02,.78,2.43)}
 poly(f,[[460,402],[527,402],[527,571],[460,571]],.4,rough,0,.04);
 const od=k.group(hinge,-hx,0,-.19);poly(od,[[532,310],[540,301],[1049,301],[1049,393],[1016,397],[1005,412],[1005,560],[1017,577],[1049,580],[1049,670],[540,670],[532,660]],.4,rough,0,.05);poly(od,[[1003,400],[1049,395],[1049,579],[1003,574]],.16,pan,0,.02);
 const d=k.group(od,0,0,.4),O=(q,p,z=0)=>k.put(d,q,p[0],p[1],z),ot=(s,p,q)=>O(k.text(s,{h:.066,...q}),p,.008);for(const y of [348,622])O(k.box(4.95,.008,.004,'#0a0b0c'),S(790,y));
 O(k.rbox(1.06,.34,.02,.08,DK),S(702,366),-.008);{const s=new T.Group;s.add(k.rbox(.34,.24,.015,.02,'#1b1d1f'));for(let i=0;i<9;i++)for(let j=0;j<6;j++)k.put(s,k.cyl(.012,.006,'#000000',{seg:6}),-.14+i*.035,-.09+j*.036,.013);k.part('speaker',O(s,S(670,366),.012),{})}
 ot('CH1/2\nCH3/4',S(717,367),{h:.062});k.part('chsel',O(k.slide(.24,.28,{m:KEY,at:1,c:OR}),S(743,366),.01),{});
 ot('LOCK ▼',S(882,367));O(k.rbox(.3,.34,.02,.07,DK),S(918,366),-.005);k.part('ergolock',O((()=>{const g=k.slide(.24,.3,{m:KEY,at:-1});k.put(g,k.box(.17,.11,.012,'#e0101c'),0,.08,.03);return g})(),S(918,366),.01),{});
 poly(d,[[640,394],[942,394],[953,412],[953,548],[940,576],[640,576],[627,560],[627,412]],.015,pan,-.005,.004);O(k.rbox(2.66,1.12,.02,.03,'#030404'),S(789.5,463),.005);
 k.part('status',O(k.screen(2.52,.98,1000,o.status),S(789.5,463),.03),{zoom:9});
 O(k.rbox(1.84,.36,.015,.08,DK),S(740.5,552),.005);O(k.rbox(.42,.36,.015,.08,DK),S(910,552),.005);O(k.rbox(2.76,.36,.015,.08,DK),S(789.5,600),0);
 [['reset','RESET',668,552],['hold','HOLD',716,552],['tc','TC',765,552],['brgt','BRGT',813.5,552],['still','STILL',910,552],['iris','IRIS',668,600],['focus','FOCUS',716,600],['pgm','PGM',765,600],['prevb','|◀',813.5,600],['play','▶',862,600],['nextb','▶|',910,600]].forEach(([i,t,x,y])=>k.part(i,O(btn(.33,.24,t,{h:.062}),S(x,y),.012),{press:1}));
 for(const x of [692,740.5,789])O(k.box(.05,.3,.05,'#1f2224'),S(x,552),.015);for(const x of [692,740.5,789,838,886])O(k.box(.05,.3,.05,'#1f2224'),S(x,600),.015);
 {const s=k.group(od,S(790,0)[0],S(0,486)[1],0);s.rotation.y=Math.PI;s.add(k.put(s,k.rbox(4.8,3.42,.03,.1,DK),0,0,-.02));for(const x of [-2.28,2.28])for(const y of [-1.58,1.58])k.put(s,torx(.05),x,y,.0);k.put(s,k.frame(4.34,2.5,.012,.05,.05,'#26292b'),0,0,.008);
  k.part('lcd',k.put(s,k.screen(4.1,2.31,960,o.lcd),0,0,.016),{zoom:12,az:-.05,el:.05})}

 /* ---------- assist side ---------- */
 const a=k.face(null,'right',0,0,-2.4),rp=(P,h,m,z,b)=>poly(a,P,h,m,z,b,R),A=k.group(a,0,0,.38),B=(q,p,z=0)=>k.put(A,q,p[0],p[1],z),bt=(s,p,q)=>B(k.text(s,{h:.064,...q}),p,.008);
 /* Immersive: the front end of this side has a notch, with the RS connector in front of it */
 const IE=[[990,618],[1031,649],[1031,691],[984,695],[984,916],[1031,916],[1031,954],[990,994]];
 if(imm){poly(a,[[984,700],[1088,712],[1088,890],[984,900]],.2,rough,0,.03,R);poly(a,[[985,705],[1000,705],[1000,896],[985,896]],.03,PAN,.2,.005,R);const p=R(1056.5,856);k.part('rs',k.put(a,lemo(.27,3,'#a9925a'),p[0]-.02,p[1],.2),{zoom:7,az:.2});k.put(a,k.text('RS',{h:.075}),p[0]-.02,p[1]+.42,.21)}
 if(g100)rp([[467,628],...(imm?IE:[[1058,618],[1070,648],[1070,944],[1022,988]]),[930,1004],[545,1004],[540,962],[467,955]],.38,rough,0,.05);
 else rp([[405,630],[446,618],...(imm?IE:[[1050,618],[1070,650],[1070,944],[1022,986]]),[935,992],[360,988],[353,978]],.38,rough,0,.05);
 if(!g100)rp([[527,957],[930,957],[930,992],[905,1014],[550,1014],[527,990]],.41,pan,0,.02);
 {const t=k.group(A,...R(932,641),0);t.add(k.ring(.14,.11,.02,'#6d7376'));const h=new T.Group;h.add(k.cyl(.09,.05,'#1b1d1f'));k.put(h,k.cyl(.045,.2,'#1b1d1f'),0,0,.04);k.put(h,k.cyl(.09,.05,'#1b1d1f'),0,0,.22);k.put(h,k.box(.012,.15,.004,WH),0,0,.272);k.part('hook',t.add(h)&&h,{zoom:7,az:-.6})}
 /* touchscreen */
 poly(A,[[500,664],[956,664],[970,680],[970,936],[956,950],[500,950],[485,936],[485,680]],.05,DK,-.02,.015,R);poly(A,[[509,681],[947,681],[947,931],[509,931]],.02,'#030404',.02,.004,R);
 k.part('assist',B(k.screen(4.14,2.33,960,o.assist),R(728,806),.045),{zoom:12,az:-.1,el:.08});
 const small=(i,t,x,y,q={})=>k.part(i,B(btn(.29,.22,t,{h:.06,...q}),R(x,y),.045),{press:1,zoom:8}),REC=x=>{const b=btn(.34,.24,'REC',{h:.066});for(const v of [1,-1])k.put(b,k.rbox(.15,.024,.01,.01,k.mat('#e0101c',{emissive:'#700008'})),0,v*.08,.09);return b};
 if(g100){B(k.rbox(2.5,.34,.02,.08,DK),R(721,990),.0);[['disp','DISP',625.7],['lens','LENS',674.4],['slate','SLATE',721.7],['aud','AUD',769],['strm','STRM',816.3]].forEach(([i,t,x])=>small(i,t,x,990));for(const x of [650,698,745,793])B(k.box(.05,.28,.05,'#1f2224'),R(x,990),.02);B(k.rbox(.42,.34,.02,.08,DK),R(884,990));k.part('arec',B(REC(),R(884,990),.045),{press:1,zoom:8});
  B(k.rbox(.27,.31,.02,.06,DK),R(576,990));k.part('alock',B(k.slide(.22,.25,{m:KEY,at:1}),R(576,990),.01),{zoom:7});bt('LOCK\n▼',R(546,991),{h:.062});
  /* audio panel low on the rear corner */
  rp([[258,955],[430,955],[440,970],[440,1046],[424,1060],[246,1060]],.3,pan,0,.03);const E=k.group(a,0,0,.3),e=(q,p,z=0)=>k.put(E,q,p[0],p[1],z);for(const [i,t,x] of [['ch13','CH1/3',290.6],['ch24','CH2/4',355.4]]){e(k.cyl(.3,.02,DK),R(x,1005));const n=k.knob(.27,.14,{n:26,m:'#1b1d1f',mark:0});k.put(n,k.cyl(.17,.02,'#2b2e31'),0,0,.14);k.put(n,k.box(.02,.09,.012,WH),0,.2,.14);k.part(i,e(n,R(x,1005)),{turn:1,zoom:8});e(k.text(t,{h:.062}),R(x,1046),.008)}
  e(k.plate([[-.07,-.03],[.07,-.03],[.07,.03]],.005,WH,0),R(323,1035),.004);for(const [i,t,y] of [['ch12','CH\n1/2',991],['ch34','CH\n3/4',1029]])k.part(i,e(btn(.26,.24,t,{h:.052,c:i=='ch12'?'#22c55e':0}),R(413.5,y),.01),{press:1,zoom:8})}
 else{[['disp','DISP',575],['lens','LENS',623],['slate','SLATE',670],['aud','AUD',718],['strm','STRM',766],['dots','•••',814]].forEach(([i,t,x])=>small(i,t,x,986));for(const x of [599,647,694,742,790])B(k.box(.05,.28,.05,'#1f2224'),R(x,986),.03);B(k.box(.06,.4,.05,'#1f2224'),R(847,985),.03);k.part('arec',B(REC(),R(883,986),.045),{press:1,zoom:8});
  B(k.rbox(.27,.33,.02,.06,DK),R(434,693));k.part('alock',B(k.slide(.22,.27,{m:KEY,at:1}),R(434,693),.01),{zoom:7});bt('▼ LOCK',R(467,694));
  {const s=new T.Shape;B(k.rbox(.52,.62,.02,.2,DK),R(434,766));B(k.rbox(.52,.62,.02,.2,DK),R(434,847));B(k.rbox(.44,.5,.02,.08,DK),R(434,806))}
  for(const [i,y,g] of [['ch13',764,.55],['ch24',849,2.4]]){const n=k.knob(.27,.14,{n:26,m:'#1b1d1f',mark:0});k.put(n,k.cyl(.17,.02,'#2b2e31'),0,0,.14);const m=k.box(.02,.09,.012,WH);k.put(n,m,...pol(.21,g*57.3+58),.14);m.rotation.z=g+1.01-Math.PI/2;k.part(i,B(n,R(434,y),.01),{turn:1,zoom:8})}
  bt('CH1/3',R(432,798),{h:.055});bt('CH2/4',R(432,815),{h:.055});B(k.plate([[-.08,-.02],[.08,-.02],[.08,.03]],.005,WH,0),R(468,805),.004);
  B(k.rbox(.78,.34,.02,.08,DK),R(434,916));bt('CH1/2',R(412,893),{h:.058});bt('CH3/4',R(455,893),{h:.058});k.part('ch12',B(btn(.3,.22,'',{c:'#22c55e'}),R(413,916),.012),{press:1,zoom:8});k.part('ch34',B(btn(.3,.22,''),R(455,916),.012),{press:1,zoom:8});B(k.box(.05,.28,.05,'#1f2224'),R(434,916),.02)}
 /* the two USB ports on the upper edge, drawn with their covers folded away */
 for(const [i,x] of [['usbtop1',568],['usbtop2',842]]){const g=slant(r0,R(x,0)[0]);k.put(g,k.plate([[-.4,.42],[-.4,-.02],[-.28,-.3],[.28,-.3],[.4,-.02],[.4,.42]],.06,rough,.02),0,0,0);k.put(g,k.rbox(.5,.4,.02,.07,DK),0,.02,.055);k.part(i,k.put(g,k.usbc(),0,.02,.065),{zoom:7,el:.4})}

 /* ---------- rear corner: shield with labels and the connector strip ---------- */
 const bott=g100?912:838;rp([[262,618],[342,618],[356,642],[330,bott],[228,bott-4]],.52,rough,0,.05);const sh=k.group(a,0,0,.52),st=(s,x,y)=>k.put(sh,k.text(s,{h:.066}),...R(x,y),.008);st('12G SDI OUT  A',298,674);st('12G SDI OUT  B',287,738);st('REF IN / TC IN',274,805);
 if(g100)st('100G',256,870);k.put(r0,k.text('USB',{h:.066}),...R(305,593),2.3).rotation.x=TI;
 rp([[252,g100?925:850],[g100?455:352,g100?945:850],[g100?455:350,1052],[212,1052]],.1,rough,0,.03);if(!g100){const q=k.group(a,0,0,.1);k.put(q,k.text('10G',{h:.066}),...R(272,874),.008);k.put(q,k.text('⊙ 12V/24V',{h:.066}),...R(276,943),.008)}
 const rg=k.group(null,rearX(0)-.17,0,0);rg.rotation.y=Math.PI/2;const rt=k.group(rg,0,0,0);rt.rotation.x=-.141;
 {/* connector strip, turned towards the assist side */
  const c=k.group(rt,Q(866,0)[0],0,.15);c.rotation.y=.36;const X=x=>(x-866)/106.8,Y=y=>Q(0,y)[1],P=(q,x,y,z=0)=>k.put(c,q,X(x)*1.03,Y(y),z);
  k.put(c,k.plate([[-.6,Y(1424)],[.0,Y(1424)],[.36,Y(1385)],[.62,Y(1190)],[.62,Y(985)],[.36,Y(915)],[-.6,Y(912)]],.6,rough,.03),0,0,-.6);k.put(c,k.plate([[-.5,Y(1412)],[-.04,Y(1412)],[.28,Y(1375)],[.5,Y(1190)],[.5,Y(990)],[.3,Y(925)],[-.5,Y(922)]],.02,PAN,.006),0,0,-.005);
  P(k.rbox(.72,.52,.03,.12,DK),848,951,.01);k.part('usbrear',P((()=>{const g=new T.Group;g.add(k.usbc());k.put(g,hole(.045),.27,0,0);return g})(),845,951,.04),{zoom:7});
  for(const [i,y] of [['sdia',1018],['sdib',1083],['refin',1148]])k.part(i,P(k.bnc(),855,y,.02),{});
  if(g100){const q=new T.Group;q.add(k.frame(.44,.78,.1,.04,.04,steel));q.add(k.box(.36,.7,.02,'#050606'));for(let n=0;n<14;n++)k.put(q,k.box(.12,.02,.03,brass),-.06,-.28+n*.043,.01);k.part('eth',P(q,855,1230,.0),{});for(let i=0;i<9;i++){const s=k.box(.3,.045,.02,'#000000');s.rotation.z=.6;P(s,912,1015+i*16,.0)}k.put(c,k.text('⊙ 24V',{h:.06}),.42,Y(1290),.02)}
  else k.part('eth',P((()=>{const g=k.rj45();g.rotation.z=Math.PI/2;return g})(),854,1228,.0),{});
  {const g=new T.Group;g.add(k.ring(.31,.25,.12,'#33373a'));g.add(k.ring(.25,.2,.16,grey));g.add(k.cyl(.2,.04,'#0c0d0e'));for(let i=0;i<8;i++){const [x,y]=pol(i<7?.13:0,i*51.4+90);k.put(g,k.cyl(.022,.1,brass,{seg:10}),x,y,.03)}k.put(g,k.cyl(.025,.01,'#c4121c'),0,.225,.16);k.part('pwrin',P(g,866,1315,.0),{})}
  k.part('phones',P(k.jack(.12),850,1384,.01),{zoom:7});P(k.text('∩',{h:.13}),878,1384,.02)}
 /* battery plate mounting face */
 k.put(rt,k.plate([[-1.56,-2.74],[1.56,-2.74],[1.56,2.62],[-1.56,2.66]],.17,rough,.03),0,0,0);
 const bf=k.group(rt,0,0,.17),W=(q,x,y,z=0)=>k.put(bf,q,...Q(x,y),z);for(const [x,y] of [[502,914],[767,914],[501,1403],[768,1403]])W(torx(.13),x,y);for(const [x,y] of [[564,914],[706,914],[509,1028],[760,1028],[509,1236],[760,1236],[538,1403],[732,1403]])W(torx(.055),x,y);for(const [x,y] of [[550,961],[719,961],[510,1054],[760,1054],[550,1211],[720,1211],[509,1274],[531,1362],[761,1362]])W(hole(.06),x,y);
 {const c=new T.Group;c.add(k.frame(2.68,1.12,.02,.03,.08,'#26292b'));c.add(k.rbox(2.5,.94,.012,.05,'#050606'));k.put(c,k.rbox(.62,.4,.05,.03,'#1f7a4a'),.3,0,.01);k.put(c,k.rbox(.5,.28,.12,.02,WH),.3,0,.02);for(let i=0;i<5;i++)for(const y of [-.06,.06])k.put(c,k.box(.05,.05,.01,'#1a1a1a'),.1+i*.1,y,.14);k.part('molex',W(c,635,1132,.0),{zoom:11})}
 {const b=CINE.battery(k,{torx,rough,pan,brass,hole});k.put(bf,b,0,-.05,0);k.part('batt',b.userData.main,{zoom:13});k.extra('batt',b)}

 /* ---------- top ---------- */
 const t=k.face(null,'top',0,2.5,0),up=(P,h,m,z,b)=>poly(t,P,h,m,z,b,U),T0=(q,x,y,z=0)=>k.put(t,q,...U(x,y),z);
 up([[318,342],[862,342],[890,366],[890,706],[862,731],[318,731],[290,690],[290,386]],.07,rough,-.03,.02);
 {const vents=[[[458,463],[474,377],[528,377],[545,463]],[[546,377],[615,377],[602,437],[560,437]],[[614,463],[632,377],[685,377],[702,463]],[[702,377],[773,377],[758,437],[717,437]],[[775,463],[803,377],[846,377],[862,438],[862,636],[846,696],[803,696],[775,612],[812,600],[812,475]],[[458,612],[545,612],[528,696],[474,696]],[[560,634],[602,634],[615,696],[546,696]],[[614,612],[702,612],[685,696],[632,696]],[[717,634],[758,634],[773,696],[702,696]]];
  const g=new T.Group,seen=[];for(const v of vents){poly(g,v,.02,'#030404',0,.004,U);const p=v.map(a=>U(...a));const ins=(x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};for(let j=0,y=-1.6;y<1.6;y+=.121,j++)for(let x=-2.3+(j%2)*.07;x<1.85;x+=.14)if(ins(x-.05,y)&&ins(x+.05,y)&&ins(x,y+.05)&&ins(x,y-.05))seen.push([x,y])}
  const im=new T.InstancedMesh(new T.RingGeometry(.058,.074,6,1,Math.PI/6),k.mat('#3a3f43'),seen.length),m=new T.Matrix4;seen.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x,y,.03)));g.add(im);k.put(t,g,0,0,.035)}
 up([[372,466],[404,466],[410,474],[552,474],[560,466],[600,466],[608,474],[730,474],[738,466],[800,466],[812,480],[812,594],[800,606],[738,606],[730,598],[608,598],[600,606],[560,606],[552,598],[410,598],[404,606],[372,606]],.1,rough,.02,.025);up([[390,485],[770,485],[770,588],[390,588]],.13,pan,.02,.02);
 for(const x of [432.5,530.5,628,726])k.part('topmount',T0(hole(.15),x,537,.15),{zoom:11,el:-.2});for(const x of [482,580,678])k.part('topmount',T0(hole(.095),x,537,.15),{zoom:11,el:-.2});for(const [x,y] of [[408,503],[751,503],[408,570],[751,570],[580,503],[580,570]])T0(torx(.07),x,y,.13);for(const x of [422,737])for(const y of [457,616])T0(torx(.07),x,y,.03);
 if(!imm){T0(k.rbox(.4,.76,.02,.04,PAN),335,537,.03);const s=k.text(k17?'17K':'12K',{h:.3});s.rotation.z=-Math.PI/2;T0(s,335,537,.06)}
 /* rear hump with the two XLR inputs facing forward, and the antenna sockets */
 {const p=[[1.75,0],[2.25,.33],[3.0,.36],[3.85,.14],[3.85,-.25],[1.75,-.25]],s=k.shape(p),m=k.ext(s,3.1,rough,.03);m.position.set(0,2.5,-1.55);sc.add(m);
  const lid=k.group(t,U(1000,0)[0],0,.345);k.put(lid,k.rbox(1.0,1.75,.03,.12,pan),-.05,0,0);for(const v of [1,-1]){const l=k.text('AUDIO IN\n'+(v>0?'①':'②'),{h:.075});l.rotation.z=Math.PI/2;k.put(lid,l,-.38,-v*.5,.035)}
  for(const v of [1,-1]){const g=k.group(null,1.94,2.66,v*.78);g.rotation.order='YXZ';g.rotation.set(-.59,-Math.PI/2,0);const x=new T.Group;x.add(k.rbox(.84,.56,.04,.1,DK));k.put(x,k.xlr(3,{r:.27,m:'#232628'}),0,0,.04);k.part('xlrin',g.add(x)&&x,{az:0,el:-.1,zoom:9})}
  for(const [v,y] of [[-1,365],[1,708]]){const g=T0(new T.Group,976,y,0);g.add(k.plate([[-.62,-.26],[.62,-.26],[.62,.12],[.28,.3],[-.28,.3],[-.62,.12]].map(([x,q])=>[x,q*-v]).sort(()=>0),.24,rough,.03));const n=new T.Group;n.add(k.cyl(.22,.1,'#1b1d1f'));k.put(n,k.cyl(.12,.14,brass),0,0,.0);const cp=k.knob(.2,.17,{n:22,m:'#17191a',mark:0});k.put(n,cp,0,0,.06);k.extra('ant',cp,1);k.part('wifi',k.put(g,n,0,v*-.02,.22),{zoom:9});
   const an=new T.Group;an.add(k.cyl(.17,.55,'#141617',{top:.14}));k.put(an,k.cyl(.14,.35,'#17191a',{top:.12}),0,0,.55);k.put(an,k.cyl(.12,2.6,'#141617',{top:.09}),0,0,.9);k.put(an,k.cyl(.09,.06,'#141617',{top:.05}),0,0,3.5);k.put(g,an,0,v*-.02,.3);k.part('ant',an,{zoom:14});k.extra('ant',an)}}

 /* ---------- underside ---------- */
 const u=k.face(null,'bottom',0,-2.81,0),dn=(P,h,m,z,b)=>poly(u,P,h,m,z,b,V),B0=(q,x,y,z=0)=>k.put(u,q,...V(x,y),z);
 for(const P of [[[303,1160],[318,1146],[426,1146],[440,1175],[440,1440],[426,1470],[318,1470],[303,1455]],[[888,1210],[905,1146],[1095,1146],[1108,1160],[1108,1455],[1095,1470],[905,1470],[888,1405]]])dn(P,.05,rough,-.01,.02);
 {const g=new T.Group,seen=[],rows=[[1145,1231,1],[1385,1471,-1]];for(const [a,b,w] of rows)for(const [x0,x1,n0,n1] of [[463,540,485,515],[532,614,558,602],[620,698,640,680],[692,775,718,752],[778,857,810,857]]){const P=w>0?[[x0,a],[x1,a],[n1,b],[n0,b]]:[[n0,a],[n1,a],[x1,b],[x0,b]];poly(g,P,.02,'#030404',0,.004,V);const p=P.map(q=>V(...q)),ins=(x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};for(let j=0,y=-1.6;y<1.6;y+=.121,j++)for(let x=-2.3+(j%2)*.07;x<1.85;x+=.14)if(ins(x-.04,y)&&ins(x+.04,y)&&ins(x,y+.04)&&ins(x,y-.04))seen.push([x,y])}
  const im=new T.InstancedMesh(new T.RingGeometry(.058,.074,6,1,Math.PI/6),k.mat('#3a3f43'),seen.length),m=new T.Matrix4;seen.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x,y,.03)));g.add(im);k.put(u,g,0,0,-.01)}
 dn([[357,1248],[368,1244],[962,1244],[971,1255],[971,1360],[962,1371],[368,1371],[357,1360]],.05,rough,0,.015);dn([[372,1260],[956,1260],[956,1355],[372,1355]],.07,pan,0,.015);
 for(const x of [469,565.5,662,759.5,856])k.part('undermount',B0(hole(.15),x,1308,.06),{zoom:11});for(const x of [517.5,614,711.5,808])k.part('undermount',B0(hole(.095),x,1308,.06),{zoom:11});for(const [x,y] of [[401,1279],[401,1337],[595,1279],[595,1337],[788,1279],[788,1337],[928,1279],[928,1337]])B0(torx(.07),x,y,.05);for(const x of [374,1034])for(const y of [1171,1445]){B0(k.rbox(.66,.38,.02,.05,PAN),x,y,.035);B0(hole(.1),x,y,.05)}dn([[981,1220],[993,1210],[1090,1210],[1101,1220],[1101,1397],[1090,1407],[993,1407],[981,1397]],.03,pan,.035,.01);
 out.parts={torx,rough,pan,steel,grey,brass,hole,btn,poly};return out}};
}
