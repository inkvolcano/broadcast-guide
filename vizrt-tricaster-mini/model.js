/* TriCaster Mini 3D models. All sizes in mm inside a group that is scaled: 1 mm = .036 units (computers), .06 units (Spark Plus I/O).
   Case: 107.4 x 231 x 201 mm (User Guide, page 222). Spark Plus I/O 4K: 120 x 90 x 22 mm (page 223).
   Positions: measured in the square-on pictures of the User Guide, pages 227, 230, 231, 234 and 241.
   Go and X share one set of picture points (gx), the 4K has its own (k4). */
const TM_S=.036,TM_K=.06,
 gx=(x,y)=>[(x-266)/852*107.4-53.7,115.5-((y+12)/2-5)*.2738],
 k4=(x,y)=>[(x-312)/710*107.4-53.7,115.5-(y-8)*.1498];
/* the stage lights are strong: a colour from a picture is darkened so that it looks right on the model */
const tmD=(h,f=3.6)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16)/255,l=(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)/f;return Math.round(255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055)).toString(16).padStart(2,'0')}).join('');
/* many equal air holes in one mesh */
const tmHex=(k,pos,r,m='#08090a',z=.35)=>{const T=k.T,g=new T.CylinderGeometry(r,r,.3,6);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);const q=new T.InstancedMesh(g,k.mat(m),pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],z)));return q};
const tmRun=(x,y,n,s)=>[...Array(n)].map((_,i)=>[x,y+i*s]);
function tmBits(k){
 const T=k.T,MET=k.mat('#a9aeb1',{metalness:.75,roughness:.35}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),B='#08090a',o=()=>new T.Group;
 return {MET,GOLD,B,
 /* USB type A, upright: shell, dark opening, tongue */
 usbA(c,w=6.4,h=13.2){const g=o();g.add(k.frame(w,h,1.2,.55,.5,MET));g.add(k.box(w-1,h-1,.4,B));k.put(g,k.box(1.9,h-2.2,.9,tmD(c,2.6)),.9,0,.4);return g},
 usbC(up=1){const g=o(),w=3.4,h=9;g.add(k.frame(w,h,1,.45,1.6,MET));g.add(k.rbox(w-.8,h-.8,.4,1.2,B,0));k.put(g,k.box(.8,h-3,.8,'#3b4043'),0,0,.3);if(!up)g.rotation.z=Math.PI/2;return g},
 /* HDMI and DisplayPort, upright: the slanted corners are on the left, as in the pictures */
 hdmi(){const g=o(),p=[[3,-7.4],[3,7.4],[-1,7.4],[-3,5.2],[-3,-5.2],[-1,-7.4]];g.add(k.plate(p.map(([x,y])=>[x*1.15,y*1.07]),1.1,MET,.15));k.put(g,k.plate(p.map(([x,y])=>[x*.86,y*.93]),.3,B,.05),0,0,1);k.put(g,k.box(1.1,10.6,.5,'#5b6165'),.2,0,1.2);return g},
 dp(){const g=o(),p=[[-3.2,-8],[3.2,-8],[3.2,8],[-.9,8],[-3.2,5.8]];g.add(k.plate(p.map(([x,y])=>[x*1.1,y*1.05]),1.1,MET,.15));k.put(g,k.plate(p.map(([x,y])=>[x*.84,y*.92]),.3,B,.05),0,0,1);k.put(g,k.box(1,11.5,.5,'#5b6165'),.5,0,1.2);return g},
 mdp(){const g=o();g.add(k.frame(6,8.2,1.1,.6,1,MET));g.add(k.rbox(5,7.2,.4,.6,B,0));k.put(g,k.box(1.8,5.6,.9,'#8d8472'),.3,0,.3);return g},
 rj(w=14.5,h=16){const g=o();g.add(k.frame(w,h,1.2,.8,.6,MET));g.add(k.box(w-1.4,h-1.4,.4,'#3f4447'));k.put(g,k.box(w-6,h-3.4,.3,B),-2,0,.3);k.put(g,k.box(3.2,6.4,.3,B),w/2-3.4,0,.3);for(let i=0;i<8;i++)k.put(g,k.box(3,.45,.25,GOLD),-w/2+3,-3.6+i*1.03,.6);for(const y of [-1,1])k.put(g,k.box(2,2.4,.4,y>0?'#a8a23a':'#4d6b3b'),w/2-2,y*(h/2-2.2),.35);return g},
 mini(c){const g=o();g.add(k.ring(4,1.9,1.6,tmD(c,3)));g.add(k.cyl(1.9,.3,B));return g},
 sma(){const g=o();g.add(k.cyl(4.2,2,GOLD,{seg:6}));g.add(k.cyl(3.1,9.5,GOLD));for(let i=0;i<5;i++)k.put(g,k.ring(3.25,2.7,.5,GOLD),0,0,3+i*1.2);k.put(g,k.cyl(2.3,.2,'#e9e4d4'),0,0,9.45);k.put(g,k.cyl(.6,.5,GOLD),0,0,9.5);return g},
 screw(r=3.1){const g=o();g.add(k.cyl(r,.9,'#4a4d50',{top:r*.8}));k.put(g,k.cyl(r*.42,.2,'#0b0c0d',{seg:6}),0,0,.85);return g},
 dc(){const g=o();g.add(k.cyl(5,1.6,MET,{seg:6}));g.add(k.ring(4.3,2.9,3,MET));k.put(g,k.cyl(2.9,.2,B),0,0,1.7);k.put(g,k.cyl(.9,2.2,GOLD),0,0,1.6);return g}}}

function tmCase(k,id){
 const T=k.T,b=tmBits(k),{MET,B}=b,R=new T.Group,G4=id=='k4',GO=id=='go';R.scale.setScalar(TM_S);k.scene.add(R);
 const col=G4?'#2b2a2d':GO?'#5f544e':'#8a8e98',shell=k.mat(tmD(col,G4?2.6:3.6),{metalness:.12,roughness:.6}),back=k.mat(tmD(G4?'#8a8373':'#959aa3'),{metalness:.4,roughness:.5});
 /* one bent sheet goes round front, top and bottom; the back plate is a separate colour in the pictures */
 {const g=new T.Group,s=k.rbox(201,231,107.4,7,shell,.4);s.rotation.y=Math.PI/2;s.position.x=-53.7;g.add(s);
  const q=k.box(107.4,217,.5,back);k.put(g,q,0,0,-100.5);
  R.add(g);k.part('case',g,{at:[0,108,100.6],n:[0,0,1],zoom:15})}
 {const g=new T.Group,m=k.mat(G4?tmD('#cfc8b2'):'#0c0d0e',{metalness:.3,roughness:.5});for(const s of [-1,1])k.put(g,k.box(4,213.5,190,m),s*55.7,.3,0);R.add(g);k.part('sides',g,{at:[57.8,10,30],n:[1,0,.2],az:.9,zoom:14})}
 /* ---- front ---- */
 const F=k.face(R,'left',0,0,100.5),fx=GO?(x,y)=>[(x-436)/468*107.4,115.5-(y-12)*231/1008]:(x,y)=>[(x-204.5)/409*107.4,115.5-y*231/887],pf=(i,q,xy,o={})=>k.part(i,k.put(F,q,xy[0],xy[1],o.z||.2),{zoom:5,az:-.15,el:.1,press:o.press,...o}),W=GO?'#d9d4cd':G4?'#f0f0ee':'#26282b';
 {const g=new T.Group,r=GO?7.2:5.6;g.add(k.ring(r,r*.8,1.3,GO||G4?'#0a0b0c':'#5b5e63'));const c=new T.Group;c.add(k.cyl(r*.8,1.2,GO||G4?'#0d0e10':'#c9cacc'));if(GO||G4){const l=k.mat(GO?'#0a2a80':'#8898b0',{emissive:GO?'#1f5cff':'#8fa8d8',emissiveIntensity:.75});k.put(c,k.ring(r*.72,r*.62,.3,l),0,0,1.15)}g.add(c);pf('power',g,GO?fx(436,160):fx(205,128),{press:.6,zoom:4})}
 {const t=k.text('vizrt',{h:GO?9.5:9,color:'#f08a35'});k.put(F,t,...(GO?fx(436,383):fx(204,302)),.5)}
 const line=(w,h,x,y)=>k.put(F,k.box(w,h,.15,W),x,y,.12);
 if(GO){const [x0,y0]=fx(369,662),[x1,y1]=fx(502,940);k.put(F,k.frame(x1-x0,y0-y1,.15,.35,1.2,W),(x0+x1)/2,(y0+y1)/2,.1);k.put(F,k.box(11,1.2,.2,shell),0,y0-.2,.13);
  /* USB sign */
  {const u=new T.Group;u.add(k.box(8,.4,.15,W));k.put(u,k.cyl(.8,.15,W),-3.8,0,0);const a=k.put(u,k.box(2.6,.35,.15,W),-1,.75,0);a.rotation.z=.75;const c=k.put(u,k.box(2.6,.35,.15,W),.4,-.75,0);c.rotation.z=-.75;k.put(u,k.cyl(.6,.15,W),.2,1.6,0);k.put(u,k.box(1.1,1.1,.15,W),1.6,-1.6,0);k.put(F,u,0,y0-.2,.25)}
  const c=b.usbC(0);pf('f-usbc',c,fx(436,703));k.put(F,k.text('TYPE C',{h:2,color:W}),...fx(436,722),.3);
  for(const x of [415,455])pf('f-usb3',b.usbA('#2a3fd0',5.6,12.6),fx(x,784));for(const x of [415,456])pf('f-usb2',b.usbA('#26282a',5.6,12.6),fx(x,880))
 }else{const y0=fx(0,564)[1],y1=fx(0,817)[1],xa=fx(98,0)[0],xm=fx(206,0)[0],xb=fx(316,0)[0];
  line(.35,y0-y1,xa,(y0+y1)/2);line(.35,y0-y1,xm,(y0+y1)/2);line(.35,y0-y1,xb,(y0+y1)/2);line(xb-xa,.35,(xa+xb)/2,y1);
  for(const [a,c,s] of [[xa,xm,'AUDIO IN'],[xm,xb,'AUDIO OUT']]){const w=(c-a-15)/2;line(w,.35,a+w/2,y0);line(w,.35,c-w/2,y0);k.put(F,k.text(s,{h:2.9,color:W}),(a+c)/2,y0,.3)}
  const jk=()=>{const g=new T.Group;g.add(k.ring(4.7,3.2,1.6,'#121314'));g.add(k.cyl(3.2,.3,'#000000'));k.put(g,k.ring(3.5,3.2,.3,MET),0,0,1.5);return g};
  [['mic','head',623],['lin','lout',694],['lin','lout',765]].forEach(([a,c,y],i)=>{pf(a,jk(),fx(166,y));pf(c,jk(),fx(248,y));if(i){const s=i==1?'L':'R';for(const x of [120,290])k.put(F,k.text(s,{h:4.4,color:W}),...fx(x,y+3),.3)}});
  /* microphone and headphones signs */
  {const u=new T.Group;const h=k.put(u,k.rbox(1.7,3,.15,.8,W),.4,1.4,0);h.rotation.z=-.35;const s=k.put(u,k.box(.8,3,.15,W),-.4,-1.2,0);s.rotation.z=-.35;k.put(F,u,...fx(121,623),.3)}
  {const u=new T.Group,g=new T.TorusGeometry(2.3,.28,6,24,Math.PI);u.add(k.mesh(g,W));for(const s of [-1,1])k.put(u,k.rbox(1.1,2.2,.2,.4,W),s*2.2,-.9,0);k.put(F,u,...fx(291,623),.3)}}
 /* ---- back ---- */
 const N=k.face(R,'right',0,0,-100.75),P=G4?k4:gx,pr=(i,q,x,y,o={})=>{const c=P(x,y);return k.part(i,k.put(N,q,c[0],c[1],o.z??.3),{zoom:4.5,az:-.15,el:.08,...o})},
  tx=(s,x,y,h,o={})=>{const t=k.text(s,{h,color:o.c||'#e8e8e4'});if(o.r)t.rotation.z=-Math.PI/2;return k.put(N,t,...P(x,y),o.z??.9)},
  rect=(x0,y0,x1,y1)=>{const a=P(x0,y0),c=P(x1,y1);return [c[0]-a[0],a[1]-c[1],(a[0]+c[0])/2,(a[1]+c[1])/2]},
  plate=(q,m,z=.3)=>{k.put(N,k.box(q[0],q[1],.5,m),q[2],q[3],z);k.put(N,k.frame(q[0]+1.2,q[1]+1.2,.9,.6,.3,'#2a2b2d'),q[2],q[3],0)};
 {const g=new T.Group,l=G4?[[462,90],[873,90],[462,162],[873,162],[875,607],[462,1393],[875,1393],[462,1467],[875,1467]]:[[440,88],[935,88],[440,168],[935,168],[937,655],[447,1510],[941,1510],[448,1592],[944,1590]];for(const p of l)k.put(g,b.screw(),...P(...p),.2);N.add(g)}
 {const q=rect(...(G4?[637,1382,697,1404]:[669,1500,721,1520]));const g=new T.Group;k.put(g,k.rbox(q[0],q[1],.3,1,B,.05),0,0,0);k.put(N,g,q[2],q[3],.15);k.part('lock',g,{zoom:3.2})}
 /* air holes in the back plate */
 {const l=[];if(G4){const c=[[403,180,3],[437,235,1],[469,217,2],[501,235,1],[532,180,3],[565,161,3],[597,180,3],[629,161,3],[661,180,3],[693,161,3],[725,180,12],[758,161,12],[790,180,12],[822,161,12]];c.forEach(([x,y,n])=>l.push(...tmRun(x,y,n,37.1)))}
  else{const c=[[183,3],[245,1],[224,2],[245,1],[183,3],[163,3],[183,3],[163,3],[183,3],[163,3],[183,12],[163,12],[183,12],[163,12]];c.forEach(([y,n],i)=>l.push(...tmRun(370+38.9*i,y,n,40.8)))}
  const g=tmHex(k,l.map(p=>P(...p)),G4?2.45:2.45);N.add(g);k.part('vents',g,{at:[...P(G4?693:680,G4?198:204),.6],zoom:7})}
 if(!G4){
  /* motherboard panel */
  const sh=k.mat(tmD('#8f7468'),{metalness:.7,roughness:.4});plate(rect(345,312,707,1470),sh);
  {const l=[];for(let i=0;i<11;i++)l.push(...tmRun(412+25.8*i,i%2?360:346,i>=7?(i%2?19:20):10,27.3));N.add(tmHex(k,l.map(p=>P(...p)),1.35,B,.6))}
  pr('hdmi-mb',b.hdmi(),419,697,{z:.6});pr('dp-mb',b.dp(),512,697,{z:.6});tx('HDMI',467,697,2.4,{r:1});tx('DISPLAY PORT',557,697,2.6,{r:1});tx('USB',541,838,2.2,{r:1});
  for(const [x,y] of [[425,838],[493,838],[425,975],[493,1122]])pr('r-usb3',b.usbA('#1f62b8'),x,y,{z:.6});pr('r-usb2',b.usbA('#26282a'),493,975,{z:.6});pr('r-usbc',b.usbC(),418,1125,{z:.6});
  for(const y of [970,1122])pr('net',b.rj(),585,y,{z:.6});
  for(const [x,y,c] of [[447,1267,'#d8566a'],[532,1267,'#8fbf5a'],[620,1262,'#5b8fd0']])pr('mbaudio',b.mini(c),x,y,{z:.6});for(const x of [497,623])pr('ant',b.sma(),x,1365,{z:.6});
  /* power */
  {const g=new T.Group;g.add(k.ring(4.3,3.2,.8,MET));g.add(k.cyl(3.2,.3,B));k.put(g,k.cyl(.8,1,MET),0,0,.2);pr('dc',g,982,495)}
  /* card */
  plate(rect(740,708,1073,1452),back);const l=[];if(GO)for(const x of [790,838,887])l.push(...tmRun(x,748,17,40.6));else l.push(...tmRun(890,748,17,40.6));
  if(GO)l.push(...tmRun(928,768,5,40.6));else l.push(...tmRun(928,768,5,40.6));l.push(...tmRun(964,748,6,40.6),...tmRun(1003,768,7,40.6),...tmRun(1042,748,7,40.6));N.add(tmHex(k,l.map(p=>P(...p)),2.4,B,.6));
  if(!GO)[848,996,1150,1304].forEach(y=>pr('hdmi-in',b.hdmi(),802,y,{z:.6}));
  for(const y of [1068,1160,1252,1344]){pr('mdp',b.mdp(),988,y,{z:.6});k.put(N,k.box(1.9,5,.2,B),...P(1031,y),.6)}
 }else{
  plate(rect(380,297,675,1353),k.mat(tmD('#99917f'),{metalness:.45,roughness:.45}));
  const L=(x,y)=>[300+x/1.8,380+y/1.8],Q=(x,y)=>[660+(x-756)/1.8,600+y/1.8],l=[];
  for(const [x,y,n] of [[607,155,13],[550,190,12],[492,484,5],[434,451,5],[377,484,4]])for(let i=0;i<n;i++)l.push(L(x,y+i*65.6));
  {const g=new T.Group;g.add(k.ring(5.3,4.3,2,MET));g.add(k.cyl(4.3,.5,'#6a63b0'));k.put(g,k.box(8,3.2,.2,'#2fa87c'),0,-2.2,.45);k.put(g,k.box(1.6,3.4,.3,B),1.4,0,.5);for(const a of [.5,1.2,2,2.7,4,5.4])k.put(g,k.cyl(.55,.3,B),Math.cos(a)*2.8,Math.sin(a)*2.8,.5);pr('ps2',g,455,395,{z:.6})}
  for(const x of [527,583])pr('r-usb2',b.usbA('#26282a'),x,397,{z:.6});tx('USB1',625,397,2,{r:1});
  for(const [x,y,h] of [[430,545,17],[512,547,18.4],[430,713,15.5]]){const g=new T.Group;g.add(k.rbox(6.9,h,2.2,.8,'#141516',.3));k.put(g,k.box(2.4,h-6,.5,'#26282a'),0,0,2.1);pr('caps',g,x,y,{z:.5})}
  tx('DISPLAY PORT',567,547,2.6,{r:1});
  pr('r-usbc',b.usbC(),430,858,{z:.6});pr('r-usb3',b.usbA('#58b4dc',8.4,13.4),480,857,{z:.6});for(const x of [432,488])for(const y of [997,1125])pr('r-usb3',b.usbA('#1f62b8'),x,y,{z:.6});
  for(const y of [993,1125])pr('net',b.rj(),565,y,{z:.6});for(const x of [519,593])pr('ant',b.sma(),x,1230,{z:.6});
  for(const [x,c] of [[449,'#e08a80'],[521,'#8fc05a'],[596,'#5b8fd0']])pr('mbaudio',b.mini(c),x,1312,{z:.6});
  plate(rect(708,655,988,1350),back);
  for(const [x,y,n] of [[1183,168,6],[1240,202,7],[1298,168,7],[1123,200,1],[1066,236,1],[1295,778,1],[1295,932,1],[1295,1085,1]])for(let i=0;i<n;i++)l.push(Q(x,y+i*67.2));
  N.add(tmHex(k,l.map(p=>P(...p)),2.3,B,.6));
  {const g=new T.Group;g.add(k.box(11.5,4.6,.4,B));for(let i=0;i<4;i++)k.put(g,k.box(1,2.6,.4,k.mat('#22c04e',{emissive:'#17a03c',emissiveIntensity:.6})),-4+i*2.7,0,.2);pr('poeled',g,772,687,{z:.6})}
  [[823,4],[948,3],[1075,2],[1203,1]].forEach(([y,n])=>{pr('ndi',b.rj(13.3,17.2),780,y,{z:.6});tx('NDI '+n,845,y,3.2,{r:1})});tx('PoE',775,1295,3.2,{r:1});
  [[992,4],[1078,3],[1162,2],[1245,1]].forEach(([y,n])=>{pr('mdp',b.mdp(),912,y,{z:.6});k.put(N,k.box(1.8,5,.2,B),...P(948,y),.6);tx(n+'',970,y,2.2,{r:1})});
  pr('dc',b.dc(),908,460);tx('DC IN',908,533,2.3,{z:.5})}
}

function tmSpark(k){
 const T=k.T,b=tmBits(k),{MET,B}=b,R=new T.Group;R.scale.setScalar(TM_K);k.scene.add(R);const alu=k.mat(tmD('#a9c0c4'),{metalness:.5,roughness:.45}),dk=k.mat(tmD('#4a4e52'),{metalness:.1,roughness:.6});
 /* case: ends in light metal, ribs on top with a flat band in the middle */
 {const g=new T.Group;g.add(k.put(new T.Group,k.rbox(117,19.4,86,3,dk,.3),0,0,-43));for(const z of [-45,43])k.put(g,k.rbox(120,22,2,3.4,alu,.3),0,0,z);
  for(let i=0;i<13;i++)for(const s of [-1,1])k.put(g,k.box(1.9,1.6,85,dk),s*(17+i*3.2),9.9,0);k.put(g,k.box(29,.8,85,dk),0,9.9,0);
  for(const s of [-1,1])for(let i=0;i<4;i++)k.put(g,k.box(1.4,2.4,85,dk),s*58.8,-6+i*4,0);R.add(g);k.part('s-case',g,{at:[-38,11,10],n:[0,1,.4],el:.6,zoom:9})}
 const F=k.face(R,'left',0,0,45.1),f=(x,y)=>[(x-285)*.2166,(146-y)*.19];
 k.put(F,k.rbox(115,17.6,.4,2.6,'#1b1c1e',.1),0,0,0);const tf=(s,x,y,h,c='#eef0f0')=>k.put(F,k.text(s,{h,color:c}),...f(x,y),.55);
 tf('I/O',44,104,2.4,'#b4babc');tf('Spark',246,152,5.6,'#3fa9d8');tf('Plus',330,152,5.6);tf('NDI',471,132,4);tf('4K UHD',470,155,2.3);
 {const g=new T.Group;g.add(k.frame(9.6,3.1,.5,.4,.5,MET));g.add(k.box(8.8,2.3,.2,B));k.put(g,k.box(7,.8,.3,'#3a3e41'),0,.4,.1);{const u=k.put(g,new T.Group,0,-4.4,0),W='#e4e8e8';u.add(k.box(6,.3,.1,W));k.put(u,k.cyl(.6,.1,W),-3,0,0);k.put(u,k.box(2,.28,.1,W),-.6,.6,0).rotation.z=.75;k.put(u,k.box(2,.28,.1,W),.6,-.6,0).rotation.z=-.75;k.put(u,k.cyl(.45,.1,W),.3,1.25,0);k.put(u,k.box(.8,.8,.1,W),1.5,-1.25,0)}k.put(F,g,...f(90,130),.4);k.part('s-usb',g,{zoom:3})}
 {const g=new T.Group;g.add(k.rbox(29,4.6,.5,2.2,k.mat('#07700a',{emissive:'#0fae14',emissiveIntensity:.5}),.1));k.put(F,g,...f(283,119),.3);k.part('s-tally',g,{zoom:4})}
 {const g=new T.Group;for(const x of [443,471,498])k.put(g,k.rbox(3.4,.8,.3,.3,'#f3f5f5',.05),...f(x,112),0);k.put(F,g,0,0,.4);k.part('s-leds',g,{at:[...f(471,112),.4],zoom:3})}
 const N=k.face(R,'right',0,0,-45.1),r=(x,y)=>[(x-473.5)*120/947,(88.5-y)*120/947*.98],tr=(s,x,y,h=1.7)=>k.put(N,k.text(s,{h,color:'#ffffff'}),...r(x,y),.45),pr=(i,q,x,y,o={})=>k.part(i,k.put(N,q,...r(x,y),.2),{zoom:3,az:-.12,el:.1,...o});
 k.put(N,k.rbox(118,20.4,.3,3,tmD('#b0b2b6'),.05),0,0,0);
 for(const x of [33,914])for(const y of [33,143])k.put(N,b.screw(1.9),...r(x,y),.2);
 {const g=new T.Group;g.add(k.cyl(.8,.25,B));pr('s-reset',g,106,82,{zoom:2.4})}tr('RESET',106,136);
 {const g=new T.Group;g.add(k.frame(16.8,10.6,.8,.7,.3,'#e8eaea'));g.add(k.box(15.6,9.4,.3,'#d5d8d9'));k.put(g,k.box(12.4,5.6,.2,B),0,.8,.25);k.put(g,k.box(6,1.8,.2,B),0,-2.6,.25);for(let i=0;i<8;i++)k.put(g,k.box(.35,2.4,.2,'#d9b45a'),-3.1+i*.89,2.2,.4);for(const s of [-1,1])k.put(g,k.box(3,.9,.3,s<0?'#9fd6b8':'#efe9c4'),s*5.7,-3.6,.3);pr('s-net',g,228,65)}tr('NDI | ETHERNET',234,136,1.7);
 for(const [i,x,s] of [['s-in',398,'IN'],['s-loop',570,'LOOP']]){const p=[[-7.6,2.6],[7.6,2.6],[7.6,-.6],[5.6,-2.7],[-5.6,-2.7],[-7.6,-.6]],g=new T.Group;g.add(k.plate(p,.6,MET,.1));k.put(g,k.plate(p.map(([a,c])=>[a*.92,c*.84]),.2,B,.03),0,0,.55);k.put(g,k.box(10.6,.6,.3,'#b9a565'),0,.3,.65);pr(i,g,x,82);tr(s,x,136)}
 {const g=new T.Group;g.add(k.ring(2.5,1.75,.7,'#33363a'));g.add(k.cyl(1.75,.25,B));pr('s-aud',g,723,72)}tr('AUDIO',723,136);
 {const g=new T.Group;g.add(k.frame(9,3.2,.7,.4,1.5,'#55595c'));g.add(k.rbox(8.2,2.4,.25,1.1,B,0));k.put(g,k.box(5.4,.6,.4,'#8a8f92'),0,0,.2);pr('s-pow',g,827,66)}tr('5V/2A\nPOWER',827,127,1.9);
}
function tmBuild(k,id){id=='spark'?tmSpark(k):tmCase(k,id)}
