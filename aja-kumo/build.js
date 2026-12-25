// AJA KUMO, 3D models. 441.96 mm wide, 482.6 mm with the rack ears; height and depth per model from the manual (p. 77 to 90).
// Positions are measured in AJA's product photos (0.3375 mm per photo pixel). s = scene units per millimetre.
const KU_BUILD=id=>k=>{
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,M0=KU_MODELS[id],W=441.96,H=M0.ru*44.45-.6,D=M0.d,INK='#f2f4f6';
 const M=(c,r)=>k.mat(c,{roughness:r,metalness:.1,envMapIntensity:.5}),grey=M('#1f232c',.72),top=P.paint('#232730',.8),root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4.4,...q});
 root.add(k.put(new T.Group,new T.Group));
 // the same printed text is drawn once and reused
 const made={},TX=(t,h,q={})=>{const key=t+h+JSON.stringify(q);if(!made[key])made[key]=P.text(t,h,{color:INK,...q});return made[key].clone()};
 // many copies of one object, merged into one mesh per material
 const many=(o,pts)=>{const g=new T.Group;o.updateMatrixWorld(true);const list=[];o.traverse(m=>m.isMesh&&list.push(m));for(const m of list){const e=m.geometry.clone().applyMatrix4(m.matrixWorld),n=e.index?e.toNonIndexed():e,p=n.attributes.position.array,r=n.attributes.normal.array,L=p.length,A=new Float32Array(L*pts.length),B=new Float32Array(L*pts.length);pts.forEach((q,i)=>{const x=u(q[0]),y=u(q[1]);for(let j=0;j<L;j+=3){A[i*L+j]=p[j]+x;A[i*L+j+1]=p[j+1]+y;A[i*L+j+2]=p[j+2]}B.set(r,i*L)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(A,3));G.setAttribute('normal',new T.BufferAttribute(B,3));const c=new T.Mesh(G,m.material);c.castShadow=m.castShadow;c.receiveShadow=m.receiveShadow;c.userData={...m.userData};g.add(c)}return g};
 // ---- case: tray with a lid, flat ears level with the main side
 put(root,rb(W,H-.8,D-1.6,.7,top,.3),0,0,-D/2);put(root,rb(W-.4,H-.4,1.4,.7,grey,.3),0,0,D/2-1.6);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2));put(R,rb(W-.4,H-1,.9,.6,grey,.2),0,0,-.86);
 const f={'cp2':[-1,378],'cp':[-1.1,214],'1616-12g':[-1.45,218,1],'1616':[-1.45,218,1],'1604':[-1.45,218,1],'3232':[-1.25,375],'3232-12g':[-1.25,375],'6464':[-1.85,991],'6464-12g':[-1.65,996]}[id],q=f[2]?.12751:.1298;
 // photo positions to millimetres: a = left half of the photo, b = right half, y = height
 const a=X=>-245.4-f[0]+X*q,b=X=>-2.36-f[0]+X*q,y=Y=>(f[1]-Y)*q,at=(X,Y)=>[X<0?b(-X):a(X),y(Y)];
 const holes=M0.ru==1?[15.6,-15.9]:M0.ru==2?[37.8,-37.9]:[82,38,-37.5,-81.8];
 for(const e of [-1,1]){const w=241.3-W/2,g=P.holed(P.rr(w+3,H,id=='cp'?.4:3),holes.map(v=>P.rr(10,6.6,3.2,(e<0?-1:1)*(232.7-(241.3+W/2)/2)+e*1.5,v)),2.4,grey,.3),h=k.group(root,0,0,u(D/2-3.2));put(h,g,e*((241.3+W/2)/2-1.5),0,0);part('ears',h,{zoom:6,at:[u(e*(241.3-w/2)),0,u(D/2)]})}
 const lab=(t,x,Y,h=2,o={})=>put(F,TX(t,h,o),x,y(Y),.12),scr=(L,face=F,xy=at)=>{const g=many(P.screw(2.1,1,'#c3ccd6'),L.map(p=>xy(...p)));face.add(g)};
 // name of the unit: bold KUMO, line, thin model name. x0..x1 = the whole width in mm
 const name=(face,x0,x1,Y,h)=>{const t=M0.t.slice(5),A=TX('KUMO',h,{w:700}),B=TX(t,h,{w:400}),box=o=>{const v=new T.Box3().setFromObject(o);return (v.max.x-v.min.x)/s},wa=box(A),wb=box(B),gap=h*.45,tot=wa+wb+gap*2,sc=(x1-x0)/tot;A.scale.x*=sc;B.scale.x*=sc;put(face,A,x0+wa*sc/2,Y,.12);put(face,P.flat(bx(.35,h*1.65,.05,P.ink(INK))),x0+(wa+gap)*sc,Y,.1);put(face,B,x1-wb*sc/2,Y,.12)};
 // 4-pin power socket. d = side of the latch: -1 left, 1 right, 0 top
 const molex=d=>{const g=new T.Group,B=P.dk('#0c0d0f',.5),E=P.dk('#1c1f25',.45),c=new T.Group;c.add(P.holed(P.rr(9.4,10.6,.5),[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>P.rr(3.1,3.3,.35,i*2.05,j*2.1)),4.5,E,.2));c.add(bx(9,10.2,.4,HOLE));for(const i of [-1,1])for(const j of [-1,1])put(c,bx(.9,.9,3.6,NI2),i*2.05,j*2.1,.3);for(const j of [-1,1])for(const i of [-1,1])put(c,bx(1.6,.8,3.8,E),i*2.6,j*5.6,0);g.add(bx(11.2,12.4,.15,B));put(c,bx(3.2,5,4.2,B),6,0,0);put(c,bx(1.1,3.4,4.6,E),6.6,0,0);c.rotation.z=d<0?Math.PI:0;if(d===0){c.rotation.z=Math.PI/2;g.children[0].rotation.z=Math.PI/2}g.add(c);return g};
 // network socket with its long metal body. The socket sits at the top of the body; rot turns the whole
 const lan=(rot,flip)=>{const g=new T.Group,c=new T.Group;put(c,rb(17.6,10.8,1.7,.4,NI,.15),0,-6.8,0);const j=P.rj45(17.6,13.6,'#a8a01e','#1f7a4c');put(c,j,0,5.5,.1);for(let i=0;i<3;i++)put(c,P.flat(bx(9-i*2,.5,.02,P.ink('#9b9fa3'))),0,-4.6-i*2.2,1.72);c.rotation.z=rot;if(flip)c.scale.x=-1;g.add(c);return g};
 // mini USB, upright
 const usb=r=>{const g=new T.Group,c=new T.Group,o=[[-3.4,1.5],[-3.4,-.3],[-2.4,-1.6],[2.4,-1.6],[3.4,-.3],[3.4,1.5]],i=o.map(p=>[p[0]*.84,p[1]*.78]);c.add(P.holed(o,[i],1.2,k.mat('#a08a72',{metalness:.8,roughness:.4}),.1));c.add(pl(i,.1,HOLE));put(c,bx(4.2,.8,.9,P.dk('#1a1a1c',.5)),0,.3,.1);for(let n=0;n<5;n++)put(c,bx(.3,.2,.95,P.GOLD),-1.6+n*.8,-.15,.1);c.rotation.z=r;g.add(c);return g};
 // light: clear dome that is dark until it is on
 const led=(key,col,on)=>{const g=new T.Group;g.add(rg(2.7,2.2,.4,P.dk('#15171b',.5)));const m=k.mat('#5a606b',{roughness:.12,metalness:0}).clone(),d=k.mesh(new T.SphereGeometry(u(2.2),24,12,0,Math.PI*2,0,Math.PI/2),m);d.rotation.x=Math.PI/2;d.scale.y=.5;put(g,d,0,0,.3);const fl=P.flat(cy(1.5,.1,P.ink(col)));fl.material.transparent=true;fl.material.opacity=.9;put(g,fl,0,0,1.35);P.lit.push(L=>{const v=key?!!L[key]:on;d.material.color.set(v?col:'#5a606b').convertSRGBToLinear();fl.visible=v});return g};
 const add=(i,g,X,Y,z,o)=>part(i,put(F,g,...at(X,Y),z||0),o);
 const LEDC='#8fd6ff';
 // ================= routers
 if(M0.n){
  const bnc=P.bnc(14.5);bnc.scale.set(.85,.85,1);const BN=(i,L,z)=>{const g=many(bnc,L.map(p=>at(...p)));F.add(g);part(i,g,z)};
  if(id!='6464-12g'){
   const S=M0.ru==1,G=id=='1616'?[2,0]:[0,0],V={16:{ps:[[287,173],[287,276]],pl:[371,176,277],rs:[496,224],nl:[495,95],lan:[659,201,663,339],usb:[803,197,803,260],id:[881,221],pin:[881,283],nm:[id=='1616'?766:762,id=='1616'?1116:id=='1604'?1122:1129,122],ref:[[1222,126],[1222,328]],rl:[1226,225]},
     32:{ps:[[297,184],[297,316]],pl:[381,184,317],rs:[499,233],nl:[500,90],lan:[663,208,670,339],usb:[804,197,804,260],id:[891,229],pin:[890,290],nm:[341,id=='3232'?891:1081,618],ref:[[1205,129],[1205,299]],rl:[1211,215]},
     64:{ps:[[322,450],[322,583]],pl:[402,450,584],rs:[522,500],nl:[518,358],lan:[684,477,685,609],usb:[816,464,816,528],id:[905,499],pin:[905,561],nm:[360,1043,1508],ref:[[1212,392],[1212,578]],rl:[1221,487]}}[M0.n];
   V.ps.forEach(p=>add('ps',molex(-1),...p));lab('P/S 1',a(V.pl[0]),V.pl[1],3.1);lab('P/S 2',a(V.pl[0]),V.pl[2],3.1);
   {const g=P.dsub(9,18.2,12.6,0,1);g.rotation.z=Math.PI/2;add('rs422',g,...V.rs);lab('RS-422',a(V.nl[0]),V.nl[1],2.4)}
   add('lan',lan(0),V.lan[0],V.lan[1]);lab('10/100/1000 LAN',a(V.lan[2]),V.lan[3],2.5);
   add('usb',usb(Math.PI/2),V.usb[0],V.usb[1],0,{zoom:3});lab('USB',a(V.usb[2]),V.usb[3],2.4);
   add('ident',led('ident',LEDC),...V.id,0,{zoom:3});put(F,TX('IDENTIFY',2.5,{align:'left'}),a(V.id[0]+27),y(V.id[1]),.12);
   add('reset',cy(.95,.12,HOLE),...V.pin,0,{zoom:3});
   name(F,a(V.nm[0]),a(V.nm[1]),y(V.nm[2]),S?(M0.g12?4.6:6):M0.n==32?9.2:11.6);
   BN('ref',V.ref,{zoom:3.6});{const [p,r]=V.ref,m=a(V.rl[0]);for(const Y of [(p[1]+48+V.rl[1]-18)/2,(r[1]-48+V.rl[1]+18)/2])put(F,P.flat(bx(.5,Math.abs(V.rl[1]-p[1])*q*.33,.05,P.ink(INK))),m,y(Y),.08);lab('REF',m,V.rl[1],2.7)}
   const cols=M0.n==16?[1424,1557,1691,1823,-53,-186,-319,-452,-760,-894,-1024,-1157,-1290,-1423,-1556,-1688]:M0.n==32?[1399,1527,1655,1782,-37,-167,-294,-421,-716,-845,-974,-1104,-1236,-1365,-1497,-1629]:[1404,1535,1662,1789,-47,-167,-303,-428,-720,-850,-981,-1111,-1241,-1371,-1494,-1623];
   const rows=M0.n==16?[126,328]:M0.n==32?[129,299,472,644]:[402,577,746,911,1080,1257,1425,1599],half=rows.length/2,mid=M0.n==16?600:M0.n==32?570:580;
   BN('in',rows.slice(0,half).flatMap(Y=>cols.map(X=>[X,Y])),{zoom:M0.n>16?7:6});BN('out',rows.slice(half).flatMap(Y=>(M0.no?cols.slice(6,10):cols).map(X=>[X,Y])),{zoom:M0.n>16?7:6});
   rows.forEach((Y,r)=>{lab(r<half?'INPUTS':'OUTPUTS',b(mid),Y,M0.n==16?3.6:3.4);if(M0.n>16)cols.forEach((X,c)=>{const n=(r%half)*16+c+1,p=at(X,Y);put(F,TX(String(n),2.5),p[0]-(n<10?5:5.4),p[1]+(M0.n==32?6.5:6.6),.12)})});
   if(S)cols.forEach((X,c)=>put(F,TX(String(c+1),4),at(X,0)[0],y(223),.12));
   // S: the holes for the sockets run into the edges of the case
   if(S)for(const X of [...cols,1222])for(const v of [1,-1])if(v>0||!M0.no||X==1222||cols.indexOf(X)>5&&cols.indexOf(X)<10)put(F,bx(2.6,3.6,.12,HOLE),at(X,0)[0],v*(H/2-2.2),.02);
   scr(S?[230,1301,1891,-382,-821,-1216,-1612].flatMap(X=>[[X,99],[X,350]]):M0.n==32?[[238,102],[238,390],[238,677],[1285,97],[1285,383],[1285,671],[1845,97],[1847,383],[1847,672],...[-355,-777,-1165,-1557].flatMap(X=>[[X,96],[X,382],[X,674]])]:[...[376,823,1162,1497].flatMap(Y=>[[267,Y],[1303,Y]]),...[483,823,1162,1497].flatMap(Y=>[[1857,Y],[-572,Y],[-1160,Y],[-1537,Y]])]);
   // 1604: numbers beside the outputs, and the other side, both from AJA's photos
   if(id=='1604'){[[1,-244],[2,-386],[3,-827],[4,-954]].forEach(([n,X])=>put(F,TX(String(n),4),at(X,0)[0],y(276),.12));
    const x=X=>(X-748)/2.963,v=Y=>(86-Y)/2.963,BL={color:'#63bdff'},W2=(t,h,w,x0,x1,Y)=>{const o=TX(t,h,{w,...BL}),q=new T.Box3().setFromObject(o);o.scale.x*=(x1-x0)*s/(q.max.x-q.min.x);put(R,o,(x0+x1)/2,Y,.12)};W2('KUMO',6.2,800,x(1307),x(1384),v(52));W2('1604',4.2,800,x(1348),x(1384),v(73));
    [['p1','Power 1',52],['p2','Power 2',74],['ident','Identify',97],['alarm','Alarm',119]].forEach(([l,t,Y])=>{part('flight',put(R,led(l,l=='alarm'?'#ff5a4a':'#4fb4ff'),x(1237),v(Y),0),{zoom:3.6});put(R,TX(t,2.2,{align:'left'}),x(1248),v(Y),.12)})}
   if(id=='1616'){// the other side: blue band, name and four lights (manual p. 16 and 22)
    const x=X=>(X-591.5)*.435,v=Y=>(1118.5-Y)*.435;put(R,P.flat(pl([[x(607),v(1151)],[x(663),v(1098)],[x(91),v(1098)],[x(91),v(1151)]].reverse(),.06,P.ink('#6b9fdd'))),0,0,.03);
    name(R,x(142),x(343),v(1124),12);[['p1','Power 1'],['p2','Power 2'],['ident','Identify'],['alarm','Alarm']].forEach(([l,t],i)=>{const Y=1093+i*17;part('flight',put(R,led(l,l=='alarm'?'#ff5a4a':'#4fb4ff'),x(970.5),v(Y),0),{zoom:3.6});put(R,TX(t,2.4,{align:'left'}),x(980),v(Y),.12)})}
  }else{
   add('ps',molex(0),405,545);add('ps',molex(0),538,545);lab('P/S 2',a(414),466,3.4);lab('P/S 1',a(540),466,3.4);
   add('rs422',P.dsub(9,18.2,12.6,0,1),488,748);lab('RS-422',a(494),687,2.4);
   add('lan',lan(-Math.PI/2),515,914);lab('10/100/1000 LAN',a(518),825,2.5);add('usb',usb(0),514,1054,0,{zoom:3});lab('USB',a(518),1010,2.4);
   add('ident',led('ident',LEDC),515,1139,0,{zoom:3});put(F,TX('IDENTIFY',2.5,{align:'right'}),a(484),y(1139),.12);add('reset',cy(.95,.12,HOLE),541,1191,0,{zoom:3});
   name(F,a(214),a(783),y(1572),7.2);
   BN('ref',[[740,412],[740,584]],{zoom:3.6});for(const Y of [477,529])put(F,P.flat(bx(.5,2.6,.05,P.ink(INK))),a(738),y(Y),.08);lab('REF',a(738),503,2.7);
   const cols=[928,1059,1186,1314,1443,1564,1699,1824,-667,-798,-929,-1059,-1190,-1318,-1440,-1571],IN=[[412,1],[586,17],[1421,33],[1587,49]],OU=[[753,1],[919,17],[1083,33],[1249,49]];
   BN('in',IN.flatMap(r=>cols.map(X=>[X,r[0]])),{zoom:7});BN('out',OU.flatMap(r=>cols.map(X=>[X,r[0]])),{zoom:7});
   for(const [Y,n] of [...IN,...OU])cols.forEach((X,c)=>{const p=at(X,Y);put(F,TX(String(n+c),2.4),p[0]-(n+c<10?4.6:3.9),p[1]+(Y==412||Y==1249?6.4:7.8),.12)});
   for(const [t,Y0,Y1] of [['in',350,661],['out',681,1322],['in',1339,1650]])put(F,P.outline(b(1653)-a(832),(Y1-Y0)*q,2.2,(b(1653)+a(832))/2,y((Y0+Y1)/2),.35),0,0,.08);
   for(const [t,Y] of [['INPUTS',448],['1 - 32',546],['OUTPUTS',955],['1 - 64',1052],['INPUTS',1458],['33 - 64',1555]])lab(t,b(304),Y,5.6);
   scr([[258,493],[258,829],[258,1168],[258,1503],[993,542],[1493,542],[985,873],[1495,873],[989,1129],[1493,1129],[990,1462],[1495,1462],[-297,499],[-297,1509],[-26,727],[-577,727],[-26,1274],[-577,1274],[-985,542],[-1485,542],[-985,875],[-1483,875],[-982,1127],[-1481,1127],[-984,1462],[-1484,1462]]);
  }
 }else{
 // ================= control panels
  const C={idle:'#cdd5dd',hi:'#ffffff',red:'#ff3530',pink:'#ff9fc6',off:'#6f6c64'},rim=k.mat('#4a525d',{roughness:.15,metalness:.1}),capM=k.mat('#e8ecef',{roughness:.4,metalness:0});
  const key=(i,sim,t,x,yy)=>{const g=new T.Group;g.add(rb(13.4,13.4,.2,1.4,HOLE));g.add(rb(12.7,12.7,2.6,1.3,rim,.5));const cap=rb(10,10,3.6,.9,capM.clone(),.4),fa=P.flat(rb(9.4,9.4,3.64,.8,P.ink('#fff'))),halo=P.flat(rb(12.5,12.5,2.66,1.2,P.ink('#fff')));g.add(cap);g.add(fa);g.add(halo);halo.visible=false;
   t.forEach((w,n)=>put(g,TX(w,w.length>4&&M0.panel==32?1.75:1.85,{color:'#15181c',w:600}),0,((t.length-1)/2-n)*2.75,3.74));
   P.lit.push(L=>{const v=L.k?.[sim]||'idle';fa.material.color.set(C[v]).convertSRGBToLinear();cap.material.color.set(v=='off'?'#77746c':v=='idle'?'#e8ecef':C[v]).convertSRGBToLinear();halo.visible=v=='hi'||v=='red'||v=='pink';halo.material.color.set(v=='hi'?'#d8f3ff':C[v]).convertSRGBToLinear()});
   part(i,put(F,g,x,yy,0),{press:1,zoom:i=='src'||i=='dest'?6:4})};
  const two=M0.panel==32;
  // function keys
  const X4=two?[411,554,703,848]:[415,562,709,856],Xs=two?1023:1034,Y1=two?159:143,Y2=two?304:290;
  key('plock','PL',['PANEL','LOCK'],a(X4[2]),y(Y1));key('dlock','DL',['DEST','LOCK'],a(X4[3]),y(Y1));key('shsrc','SS',['SHIFT','SRC'],a(Xs),y(Y1));key('shdest','SD',['SHIFT','DEST'],a(Xs),y(two?450:290));
  X4.forEach((X,i)=>key('rtr','R'+(i+1),['RTR',''+(i+1)],a(X),y(Y2)));
  if(two){for(let i=0;i<8;i++)key('salvo','V'+(i+1),['SALVO',''+(i+1)],a(X4[i%4]),y(i<4?450:595));put(F,P.outline(a(917)-a(346),(662-385)*q,1.6,(a(917)+a(346))/2,y(523.5),.32),0,0,.08)}
  // source and destination keys
  const xs=two?[1198,1346,1492,1640,1784]:[1210,1357,1505,1652,1799],xr=two?[57,204,350,498,643,790,932,1079,1225,1373,1515]:[75,222,368,515,661,807,953,1101,1246,1391,1534],x16=[...xs.map(a),...xr.map(b)];
  for(let r=0;r<(two?2:1);r++)x16.forEach((x,i)=>{const n=r*16+i+1;key('src','S'+n,two?[''+n,'SRC',''+(n+32)]:['SRC',''+n],x,y(two?[159,304][r]:143));key('dest','D'+n,two?[''+n,'DEST',''+(n+32)]:['DEST',''+n],x,y(two?[450,595][r]:290))});
  const bx0=a(two?1134:1142),bx1=b(two?1585:1603);for(const [p,r] of two?[[93,372],[385,663]]:[[74,208],[218,352]])put(F,P.outline(bx1-bx0,(r-p)*q,1.6,(bx0+bx1)/2,y((p+r)/2),.32),0,0,.08);
  const dots=(two?[1710,-420,-1006]:[1725,-438,-1025]).flatMap(X=>(two?[232,524]:[143,292]).map(Y=>at(X,Y)));F.add(many(P.flat(cy(1.45,.1,P.ink('#fbfcfd'))),dots));
  part('power',put(F,led(null,'#6cc8ff',true),a(two?290:295),y(two?342:221),0),{zoom:3});lab('Power',a(two?286:290),two?377:257,2.3);
  name(F,a(two?327:338),a(two?586:574),y(two?193:182),two?4.7:4.7);
  // ---- back
  if(two){const x=X=>(X-965.5)*.2656,v=Y=>(494-Y)*.2656,rp=(i,g,X,Y,o)=>part(i,put(R,g,x(X),v(Y),0),o);put(R,rb(x(1510)-x(133),H-3,1.4,.4,grey,.2),(x(1510)+x(133))/2,0,0);const rl=(t,X,Y,h=2.4,z=.12)=>put(R,TX(t,h),x(X),v(Y),z);
   {const S=[[153,390],[455,355],[749,355],[1436,353],[153,609],[457,638],[752,638],[1046,638],[1437,638]],g=many(P.screw(2.3,1.1,'#c3ccd6'),S.map(p=>[x(p[0]),v(p[1])]));put(R,g,0,0,1.4);R.add(many(P.screw(2.3,1.1,'#c3ccd6'),[[1699,351],[1640,638]].map(p=>[x(p[0]),v(p[1])])))}
   part('ident',put(R,led('ident',LEDC),x(1222),v(430),1.4),{zoom:3});rl('IDENTIFY',1270,430,2.7,1.55);{const g=new T.Group;name(g,x(210),x(473),v(605),8.4);put(R,g,0,0,1.45)}
   rp('lan',lan(-Math.PI/2),1634,379);rl('10/100/1000 LAN',1630,423,2.4);rp('ps',molex(1),1747,386);rp('ps',molex(1),1747,441);rl('P/S 1',1744,350,2.9);rl('P/S 2',1746,476,2.9)
  }else{const e=W/2,x=d=>e-d,rp=(i,g,d,Y,o)=>part(i,put(R,g,x(d),Y,0),o),rl=(t,d,Y,h=2.4,z=.12)=>put(R,TX(t,h),x(d),Y,z);put(R,rb(W-75,H-3,1.4,.4,grey,.2),-37.5,0,0);
   R.add(many(P.screw(2.4,1.1,'#c3ccd6'),[[x(27),14],[x(27.9),-14.2]]));put(R,many(P.screw(2.4,1.1,'#c3ccd6'),[[x(87),16.5],[x(87),-14.5]]),0,0,1.4);
   rp('lan',lan(-Math.PI/2),44,9.1);rl('10/100/1000 LAN',44,-2.6);rp('usb',usb(Math.PI/2),24.7,3.3,{zoom:3});rl('USB',24.7,-4.2);rp('ps',molex(1),14.6,6.9);rp('ps',molex(1),14.6,-7.2);rl('P/S 1',14.6,16);rl('P/S 2',14.6,-16);
   part('ident',put(R,led('ident',LEDC),x(162),-2,1.4),{zoom:3});rl('IDENTIFY',148.5,-2,2.7,1.55)}
 }
 // the lights follow the working copy: this tiny picture inside the case is redrawn with every change
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>P.setLights(st.L||{p1:1})));
 P.backlight(root)};
