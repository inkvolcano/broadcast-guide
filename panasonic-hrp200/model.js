/* Panasonic AK-HRP200, 3D model in millimetres at 1:32. Places are measured in the dimension drawing (<Basics>, page 9: 92 x 308 mm) and in the connector figure on page 34: x from the middle, y from the middle between the brackets up, z from the back out.
   Colours follow the maker's photo in the AK-HC3800 brochure. The lamps are off, as in that photo. */
window.RP200_BUILD=k=>{const R=ROP_TOOLS(k),{T,m,mt,put,tx,sq,btn,trap,dial,seven,line,rb,rect,plate,rc,G,screw,lz,NI,STEEL,GOLD,dull,PI,DEEP}=R,Q=53;
 const M=new T.Group;M.scale.setScalar(1/32);M.position.set(0,0,-.9);k.scene.add(M);
 const AMB='#e8a12b',GRN='#7fe0ca',INK={color:'#15171a',w:600},on=(o,x=0,y=0,z=0)=>put(M,o,x,y,z),part=(id,o,p={})=>k.part(id,o,{n:[0,0,1],...p});
 const SIL=mt('#a3a7a9',{metalness:.35,roughness:.6,envMapIntensity:.45}),PAN=dull('#1b1c1e',{roughness:.75,envMapIntensity:.25}),BRK=dull('#17181a',{roughness:.65,envMapIntensity:.3}),FIELD=dull('#26282d',{roughness:.7}),PALE=dull('#85898c',{roughness:.7}),MINT=dull('#3fae9c'),YEL=dull('#d9932a'),RED=dull('#b3202a');
 const fit=(s,h,w,o)=>{const t=tx(s,h,o),W=new T.Box3().setFromObject(t).getSize(new T.Vector3).x;if(W>w)t.scale.x*=w/W;return t};
 const lamp=(s,w,h=2.8)=>G([k.ext(sq(w,h,.6),.15,m.WHT,.03)],[fit(s,2.05,w-.9,INK),0,-.02,.17]);
 const side=(pts,w,mm)=>{const b=k.ext(k.shape(pts),w,mm,.5);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));return on(b,-w/2,0,0)};
 /* ---- case: 264 mm high; the upper 70 mm are only 20.3 mm deep ---- */
 side([[-132,0],[61.8,0],[61.8,Q-20.4],[-132,Q-20.4]],91.8,SIL);side([[-132,Q-20.8],[132,Q-20.8],[132,Q-1.5],[-132,Q-1.5]],91.8,SIL);
 on(k.ext(sq(92,264,.8),1.6,BRK,.2),0,0,Q-1.6);on(k.frame(92,264,.6,2,.5,BRK),0,0,Q);
 for(const s of [-1,1]){for(const y of [98.2,40.4,-43.2]){const g=screw(2.7,NI,1);g.rotation.y=s*PI/2;on(g,s*45.9,y,Q-8.8)}for(const y of [54.4,-57]){const g=k.cyl(1.4,.1,m.HOLE,{seg:20});g.rotation.y=s*PI/2;on(g,s*45.95,y,33)}}
 /* rack brackets */
 const brk=s=>{const g=new T.Group,c=[...Array(28)].map((_,i)=>[Math.cos(i/14*PI)*2.5,13+Math.sin(i/14*PI)*2.5]);g.add(R.holed([[-46,0],[46,0],[46,22,2],[-46,22,2]],[c],2,BRK));put(g,k.box(92,2,23,BRK),0,1,-11.5);
  const u=G([screw(2.8,NI,1),-26,0],[screw(2.8,NI,1),26,0]);u.rotation.x=-PI/2;put(g,u,0,2,-9.5);if(s<0)g.rotation.z=PI;return part('bracket',on(g,0,s*132,Q),{zoom:2})};brk(1);brk(-1);
 /* ---- printed sheet. L and P turn pixels of the measured figure (7.39 per mm) into millimetres: upper half, lower half ---- */
 const F=new T.Group;put(M,F,0,0,Q);const K=7.39,lx=X=>(X-394.5)/K,ly=Y=>154-(Y-78)/K,rx=X=>(X-1224)/K,ry=Y=>154-(Y+1122)/K;
 const L=(X,Y)=>[lx(X),ly(Y)],P=(X,Y)=>[rx(X),ry(Y)];
 const sheet=(a,b,mm,z=0,r=.01,d=.12)=>{const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1]);return put(F,k.ext(sq(x1-x0,y1-y0,r),d,mm,.01),(x0+x1)/2,(y0+y1)/2,z)};
 const frm=(a,b,w=.28,r=1)=>{const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1]);return put(F,k.frame(x1-x0,y1-y0,r,w,.05,m.WHT),(x0+x1)/2,(y0+y1)/2,.27)};
 sheet([-43.7,130.2],[43.8,-129.2],PAN,0,.4,.15);sheet(L(77,1113),P(1541,330),FIELD,.14,1);sheet(L(519,1130),P(1520,313),PALE,.2,1,.08);sheet(L(604,473),L(711,612),FIELD,.14,1);
 const Z=.31,t=(s,p,o={},h=2.5,w=99,z=Z)=>put(F,fit(s,h*.85,w,o),p[0],p[1],z),l=(a,b,w=.24,c)=>put(F,line(w,a[0],a[1],b[0],b[1]),(a[0]+b[0])/2,(a[1]+b[1])/2,.29),dot=(p,r=.42)=>put(F,k.cyl(r,.06,m.WHT,{seg:18}),p[0],p[1],.29);
 const Bo={w:6.9,h:6.9,r:1,rim:1.4,z:2.4,rz:1},So={w:6.4,h:4,r:1,rim:1.2,z:2.2,rz:1};
 const b=(id,p,o=Bo,g)=>part(id,put(F,btn('white',{...o,...(g?{guard:true}:{})}),p[0],p[1],.24),{press:1,zoom:2.2}),lp=(id,s,p,w)=>{const o=put(F,lamp(s,w),p[0],p[1],.25);return id?part(id,o,{zoom:1.8}):o};
 /* coloured frames */
 sheet(L(81,344),L(180,461),MINT,.14,.8);sheet(L(187,344),L(285,461),MINT,.14,.8);sheet(L(90,635),L(168,717),YEL,.2,.8,.07);sheet(L(608,635),L(709,717),RED,.2,.8,.07);
 sheet(P(1119,823),P(1217,926),MINT,.14,.8);sheet(P(1124,850),P(1212,921),PAN,.2,.6,.08);
 frm(L(403,346),L(712,466));put(F,rect(10,1.2,.05,PAN),...L(552,346),.33);frm(L(77,623),L(713,742));put(F,rect(26.5,1.2,.05,PAN),...L(392,623),.33);frm(P(907,339),P(1015,612));
 /* ---- row 1 and 2 ---- */
 [['head',130],['vf',236],['bars',341],['white',446],['black',552],['setup',658]].forEach(([i,X])=>b(i,L(X,421),Bo,i=='head'||i=='vf'||i=='setup'));
 t('HEAD',L(130,352),INK,2.3);t('POWER',L(130,371),INK,2.3);t('VF',L(236,352),INK,2.3);t('POWER',L(236,371),INK,2.3);t('BARS',L(341,370));t('TEST',L(341,470),{color:GRN});t('AUTO',L(552,346),{},2.5,9,.44);t('WHITE',L(446,370));t('BLACK',L(552,370));t('SET UP',L(658,370));
 [['k56',130],['matrix',236],['skin',341],['knee',446],['dtloff',552],['shon',658]].forEach(([i,X])=>b(i,L(X,553)));
 t('5600K',L(130,504));t('MATRIX',L(236,504));t('SKIN DTL',L(341,504),{},2.5,11.4);t('KNEE',L(446,486));t('OFF',L(446,504));t('DTL',L(552,486));t('OFF',L(552,504));t('SHUTTER',L(658,486),{},2.5,12.4);t('ON',L(658,504));t('STEP/SYNC',L(658,601),{color:GRN},2.4,12.4);
 /* ---- scenes ---- */
 t('SCENE/USER FILE',L(392,623),{},2.5,25,.44);b('shift',L(130,687),So);[236,341,446,552].forEach((X,i)=>{b('scene',L(X,687),So);t('SCENE '+(i+1),L(X,647),{},2.4,10.8)});b('store',L(658,687),So,1);
 t('SHIFT',L(130,647),INK,2.4);t('STORE',L(658,647),INK,2.4);[235,341,447].forEach((X,i)=>t('USER '+(i+1),L(X,726),{color:AMB},2.3));
 {const am=(a,c)=>{const q=line(.24,a[0],a[1],c[0],c[1]);q.traverse(o=>{if(o.isMesh)o.material=YEL});put(F,q,(a[0]+c[0])/2,(a[1]+c[1])/2,.29)};am(L(130,717),L(130,726));am(L(130,726),L(196,726));am(L(275,726),L(299,726));am(L(381,726),L(407,726))}
 /* ---- paint ---- */
 b('vrlock',L(182,850),Bo,1);t('VR LOCK',L(182,800));
 const pnt=(id,p,c)=>{part(id,put(F,G([k.ring(7.5,6.5,.14,dull(c,{roughness:.5}))],[dial(5.9,5.4,13.2,{n:40})],[k.cyl(.5,.06,m.WHT,{seg:16}),0,3.4,13.25]),p[0],p[1],.26),{turn:1,zoom:2.2});dot([p[0],p[1]+9.2]);dot([p[0]-4.6,p[1]-7.9]);dot([p[0]+4.6,p[1]-7.9])};
 pnt('gainr',L(394,850),'#c2272d');pnt('gainb',L(605,850),'#1d73b8');pnt('dtl',L(182,1033),'#b9bcbd');pnt('pedr',L(394,1033),'#c2272d');pnt('pedb',L(605,1033),'#1d73b8');
 t('GAIN',L(500,770));l(L(357,769),L(462,769));l(L(538,769),L(643,769));t('DTL',L(182,950));t('FLARE/PED',L(500,950));l(L(357,950),L(429,950));l(L(571,950),L(643,950));
 /* ---- displays ---- */
 const tr=(id,d,p)=>part(id,put(F,trap(d,{a:1.7,b:3.1,h:6.6,z:2.5}),p[0],p[1],.24),{press:1,zoom:2.2});tr('up',1,L(130,1194));tr('down',-1,P(960,150));t('UP',L(130,1149));t('DATA',P(960,60));t('SET',P(960,84));t('DOWN',P(960,192));
 lp('ndi','ND',L(231,1153),8.8);lp('cci','CC',L(305,1153),8.8);lp('shti','SHT',L(378,1153),8.8);lp('synci','SYNC',L(453,1153),8.8);lp('mgi','M.GAIN',L(267,1196),12.2);lp('mpi','M.PED',L(414,1196),12.2);lp('teni','10-19',L(605,1196),10);lp('irisi','IRIS',P(1171,157),12.2);t('CAMERA',L(605,1153),INK);
 {const g=dull('#1d5247'),q=put(F,G([k.ext(sq(10.4,3,.5),.08,dull('#2f8576'),.01)],[fit('SET UP',2.1,9.4,INK),0,0,.1]),...P(960,223),.2)}t('SHIFT',P(960,255),{color:GRN},2.3);t('+',P(960,277),{color:GRN},2.2);t('UP+DOWN',P(959,299),{color:GRN},2.2,11);
 const seg=dull('#0c2a2b',{envMapIntensity:.1}),sv=(...a)=>{const g=seven(...a);g.traverse(o=>{if(o.isInstancedMesh)o.material=seg});return g};
 part('valdisp',put(F,sv(40,13.6,4,{p:10,s:4.1}),...P(1171,76),.24),{zoom:2.2});part('camdisp',put(F,sv(10,13.6,1,{s:4.1}),...P(1435,76),.28),{zoom:2.2});t('No.',P(1435,143),INK);
 t('DISPLAY SELECT',P(1170,194));l(P(1036,194),P(1077,194));l(P(1264,194),P(1305,194));b('ndcc',P(1060,264),So);b('mgmp',P(1171,264),So);b('shut',P(1282,264),So);
 t('ND/CC',P(1060,224),{},2.4);t('M.GAIN/M.PED',P(1170,224),{},2.4,17);t('SHUTTER',P(1284,224),{},2.4,10.6);t('SAVE/LOAD',P(1059,297),{color:GRN},2.3,12);t('EXIT',P(1170,297),{color:GRN},2.3);t('EXECUTE',P(1281,297),{color:GRN},2.3,11.2);
 b('selcam',P(1435,262),Bo,1);t('SELECT',P(1435,214),INK);
 /* ---- menu, tally, lock ---- */
 b('chara',P(960,400));t('CHARA',P(960,352));t('MENU',P(960,447),{color:GRN});part('sel',put(F,G([k.cyl(6.3,.4,m.RIM)],[dial(5.9,5.5,12)]),...P(960,536),.24),{turn:1,zoom:2.2});t('SELECT',P(960,595));
 b('tally',P(1086,400),{w:12.4,h:12.4,r:1.3,rim:1.6,z:3.7,rz:1.2});t('TALLY/CALL',P(1086,472));b('ilock',P(1211,400),Bo,1);t('IRIS/M.PED LOCK',P(1222,352),{},2.4,19.5);
 t('IRIS',P(1354,352),{},2.4);t('M.PED',P(1434,352),{},2.4);for(const d of [1,-1]){const c=P(1352,397);l([c[0],c[1]+d*.5],[c[0],c[1]+d*3.2]);put(F,k.ext(k.shape([[-.7,0],[.7,0],[0,1.3*d]][d>0?'slice':'reverse']()),.04,m.WHT,0),c[0],c[1]+d*3,.29)}
 {const c=P(1434,384);put(F,G([k.ring(2.7,2.4,.05,m.WHT)],[k.ring(1.6,1.3,.05,m.WHT)],[k.cyl(.7,.05,m.WHT)],[rect(.3,3.6,.05,m.WHT),0,-2.2]),c[0],c[1],.29)}put(F,lamp('PUSH',8.4,2.7),...P(1434,423),.25);t('PREVIEW',P(1434,447));
 lp('alm','ALM',P(1064,531),8.2);lp('opt','OPT',P(1168,531),8.2);lp('ext','EXT',P(1064,591),8.2);lp('dext','D.EXT',P(1064,649),8.2);
 const small=(id,p)=>{part(id,put(F,G([k.ring(3.9,3.4,.3,m.RIM)],[dial(3.5,3.2,5.4,{n:32})],[rect(.6,1.9,.06,m.WHT),0,2,5.4]),p[0],p[1],.24),{turn:1,zoom:1.8});dot([p[0],p[1]+5.1]);dot([p[0]-3.3,p[1]-4]);dot([p[0]+3.3,p[1]-4])};small('sense',P(1168,620));small('coarse',P(1168,753));
 t('SENSE',P(1168,563));t('COARSE',P(1168,696));b('auto',P(1064,753),Bo,1);t('AUTO',P(1064,696));t('CLOSE',P(1128,800));t('OPEN',P(1202,800));b('close',P(1064,885),Bo,1);t('CLOSE',P(1064,836));b('full',P(1168,885),Bo,1);t('FULL',P(1168,836),INK);
 t('REMOTE OPERATION PANEL',[27,-117.6],{},2.3,31);t('AK-HRP200',[35,-122.2],{},2.5);
 /* ---- memory card ---- */
 part('cardl',put(F,rect(2.2,4.2,.1,m.WHT),...P(934,638),.25),{zoom:1.8});t('SDHC',P(990,773),{w:700},2.3);{const c=P(989,836),d=P(989,816);put(F,k.frame(2.8,2.2,.4,.3,.04,m.WHT),c[0],c[1],.29);put(F,k.ext(k.shape([[1,-.9],[1,.9],[-1,0]].reverse()),.04,m.WHT,0),d[0],d[1],.29)}
 {const [cx,cy]=P(926,824);part('slot',put(F,G([k.ext(sq(8.4,41.6,.6),.4,m.RIM,.1)],[k.ext(sq(8,41.2,.7),4.4,m.EDGE,.6)],[rb(6,2.8,.7,.8,m.KN,.2),0,19,4.2]),cx,cy,.2),{zoom:3})}
 /* ---- iris lever ---- */
 {const g=new T.Group,c=P(1402,676);put(F,g,c[0],c[1],.2);put(g,k.frame(39.4,53,1.6,2,2.2,m.KN),0,0,0);put(g,k.ext(sq(35.6,49.2,.8),.2,m.HOLE,.02),0,0,0);
  const D=dull('#202123',{roughness:.5,envMapIntensity:.3}),dr=(x0,x1,r)=>{const A=[],n=36;for(let i=0;i<=n;i++){const y=-24.3+48.6*i/n,z=Math.max(.5,Math.sqrt(28*28-y*y)-14.3-r);A.push([[x0,y,.3],[x0+.5,y,z],[x1-.5,y,z],[x1,y,.3]])}return R.skin(A,D,{lim:.8})};
  g.add(dr(-17.4,-8.2,0));g.add(dr(8.2,17.4,0));part('iris',put(g,G([dr(-7.6,7.6,.5)],[rb(12,12,11.5,1.6,D,.3),0,0,12.4]),0,0,0),{zoom:2.6,at:[0,18,8]});
  const N=G([lz([[8,21.8],[16.6,21.8],[17.3,22.4],[17.3,29.4],[16.9,29.8],[16.9,30.3],[17.2,30.8],[16.9,61],[16.3,64.6],[14.8,66.6],[12.4,67.1],[12.1,66.8],[7.3,66.8]],m.KN,.8)]);
  const I=new T.InstancedMesh(new T.BoxGeometry(.7,.75,6.6),m.KN,84),q=new T.Matrix4;for(let i=0;i<84;i++){const a=i/42*PI;q.makeRotationZ(a);q.setPosition(Math.cos(a)*17.3,Math.sin(a)*17.3,25.9);I.setMatrixAt(i,q)}N.add(I);
  put(N,k.ring(12.1,7.2,.2,R.RINGM),0,0,66.75);for(const a of [90,215,325])put(N,k.cyl(.6,.06,m.WHT,{seg:16}),Math.cos(a*PI/180)*9.2,Math.sin(a*PI/180)*9.2,66.95);put(N,rb(1.7,2.6,.1,.6,m.HOLE,.02),0,-11.8,66.95);
  const sc=k.cyl(1.7,.4,m.HOLE);sc.rotation.y=PI/2;put(N,sc,16.9,0,32.6);part('mped',put(g,N,0,0,0),{turn:1,zoom:3,at:[0,0,62]});
  part('prev',put(g,G([lz([[7.2,66.4],[7.2,67],[6.6,67.3],[5.8,67.1],[5.6,66.1],[5.3,66.1]],m.RIM,.8)],[lz([[5.3,66.1],[5.3,67.4],[4.9,67.7],[.001,67.7]],m.KN,.8)],[rect(.9,2.8,.05,m.WHT),0,2.3,67.72])),{press:1,zoom:1.8,at:[0,0,68]})}
 /* ---- connectors on the ledge behind the upper buttons, facing up. Local x = to the right for somebody who looks down on it, y = towards the front ---- */
 {const C=new T.Group;C.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));C.position.set(0,61.8,0);M.add(C);
  const N={n:[0,-.53,.85],zoom:2.4,az:0,el:.42},px=(X,Y)=>[(X-220)/4.05,(425-Y)/4.09],at=(o,X,Y,h=.3)=>{const q=px(X,Y);return put(C,o,q[0],q[1],h)},W={color:'#22262a',w:500},BL=dull('#22262a'),NK=mt('#b4b7b9',{metalness:.5,roughness:.5,envMapIntensity:.5});
  put(C,k.ext(sq(91,32,1),.3,NK,.05),0,16.2);
  const lab=(...p)=>put(C,plate(rc(p.map(([X,Y])=>px(X,Y)),1),.05,dull('#cdd1d4',{roughness:.6}),.01),0,0,.3);lab([38,322],[38,292],[352,292],[352,322],[343,341],[288,341],[288,322]);lab([243,420],[243,404],[262,392],[262,383],[288,383],[298,400],[310,410],[310,420]);
  /* 12 V: 4 pins on an arc, as in the pin figure */
  part('dc',at(G([k.ext(sq(23.6,21.8,1),1.2,m.KN,.2)],[k.ring(8.8,7.6,1.4,m.EDGE),0,.2,1.2],[k.cyl(7.6,.2,DEEP),0,.2,1.2],...[[-.8,5.2],[2.9,2.8],[3.6,-1.4],[-.2,-3.6]].map(([x,y])=>[k.cyl(.85,1.9,GOLD,{seg:16}),x,y,1.2]),[screw(2.1,NI,1),-9.2,8.6,1.2],[screw(2.1,NI,1),8.7,-7.4,1.2]),92,370),N);
  const rj=()=>{const g=G([k.ext(sq(15.6,14,.6),.5,m.EDGE,.08)],[rect(14.4,8,.3,DEEP),0,2.4,.4],[rect(9.4,3,.3,DEEP),0,-3,.4],[rect(5,2.4,.3,DEEP),0,-5.4,.4],[k.frame(15.6,14,.6,.6,.9,m.KN),0,0,0]);for(let i=0;i<8;i++)put(g,rect(.5,3.4,.5,GOLD),(i-3.5)*1.1,4.2,.5);return g};
  part('lan',at(rj(),174,357),N);part('rs422',at(rj(),252,357),N);
  const r10=R.ccu();part('ccu',at(r10,322,378),N);
  const pv=G([k.ring(5.6,4.3,2.4,NI)],[k.ring(4.3,3.7,1.8,m.KN)],[k.cyl(3.8,.6,DEEP)]);for(const [x,y] of [[-1.3,1.3],[1.3,1.3],[-1.3,-1.3],[1.3,-1.3]])put(pv,k.cyl(.5,1.4,GOLD,{seg:14}),x,y,.5);part('preview',at(pv,372,331),N);at(k.cyl(.9,.1,m.HOLE,{seg:18}),358,302);
  part('gnd',at(screw(4,NI,2),213,399),N);at(screw(2,NI,1),157,399);at(screw(2,NI,1),370,399);
  const tt=(s,X,Y,h=2.1)=>at(tx(s,h,W),X,Y,.38);tt('12V',74,310);at(G([rect(3.6,.3,.04,BL),0,.4],...[-1.3,0,1.3].map(x=>[rect(.9,.3,.04,BL),x,-.4])),97,310,.36);tt('IN',115,310);tt('LAN',176,310);tt('RS-422',252,310);tt('PREVIEW',320,310);tt('CCU',322,331);tt('SIGNAL GND',277,414,1.9);
  at(G([rect(4.4,.3,.05,BL),0,-.6],[rect(.3,2.4,.05,BL),0,.7],...[-1.8,0,1.8].map(x=>[(()=>{const q=rect(.3,1.7,.05,BL);q.rotation.z=-.5;return q})(),x-.4,-1.4])),279,395,.36)}
 /* ---- DIP switches in the lower end, places from the figure on page 34 of <Basics> ---- */
 for(const x of [-20.6,-12.4]){const g=G([rect(6.2,4.8,.12,DEEP)],[k.frame(6.6,5.2,.3,.35,.25,SIL)],...[-1.4,1.4].flatMap(i=>[[rect(1.5,3.6,.3,m.HOLE),i,0,.05],[rb(1.4,1.5,.5,.2,m.WHT,.05),i,.9,.15]]));g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0)));part('dip',on(g,x,-132.05,14),{n:[0,-1,0],az:0,el:-62,zoom:2.2})}
};
window.RP200_VIEWS={hero:{n:'Overview',az:24,el:10,d:19,t:[0,-.1,0]},front:{n:'Front',az:0,el:0,d:18,t:[0,-.1,0]},upper:{n:'Upper buttons and paint',az:0,el:5,d:8.6,t:[0,2.3,.4]},lower:{n:'Displays and iris',az:0,el:5,d:9.8,t:[0,-1.9,.4]},conn:{n:'Connections',az:180,el:70,d:5.6,t:[0,1.9,-.6]},under:{n:'Lower end',az:0,el:-68,d:7,t:[0,-3.6,-.3]},rear:{n:'Rear',az:180,el:6,d:19,t:[0,-.1,0]}};
