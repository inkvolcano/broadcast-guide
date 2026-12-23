/* Housing of the Ikegami HDL-4500 and HDL-45E, one shape. In mm, from the drawings in both manuals: HDL-4500 PDF pages 16, 17 and 63, HDL-45E PDF pages 17 and 77 (that one also draws the far side).
   x 0 = front plate, 180 = rear plate; y 0 = underside, 103 = top; z + = operator side; lens axis y 39.9, z 0. 1 unit = 20 mm.
   Colours and the pins of COMM and MON follow the photos on the maker's product pages. */
window.HDL_BODY=(k,name)=>{
 const q=1/20,ox=88,oy=50,{T,add,ex,slab,L,R,F,Rr,Tp,at,poly,tx,cy,bx,rb,ring,screw,hex,mp,bayonet,kn,S}=BodyKit(k,q,ox,oy,k.scene);
 const C=k.mat('#45484b',{metalness:.3,roughness:.6}),C1=k.mat('#3a3d40',{metalness:.3,roughness:.65}),RP=k.mat('#7c7e7a',{metalness:.2,roughness:.65}),SV='#9a9d9c',B=k.mat('#0a0b0c',{roughness:.6}),DK=k.mat('#14171a',{metalness:.35,roughness:.5}),K=k.mat('#050607',{roughness:.8}),PL=k.mat('#a3a5a1',{metalness:.45,roughness:.45}),INK='#e8ebea';
 const pt=(id,o,x)=>k.part(id,o,x);
 /* a piece with this outline seen from behind, as [-z, y], between two x */
 const pr=(pts,x0,x1,m,r,b)=>{const o=ex(pts,x1-x0,m,r,b);o.rotation.y=Math.PI/2;return k.put(k.scene,o,(x0-ox)*q,-oy*q,0)};
 const under=k.face(k.scene,'top',0,-oy*q,0);under.rotation.x=Math.PI/2;/* seen from below: x to the right, +z up */
 const u=(o,x,z,h=0)=>k.put(under,o,(x-ox)*q,z*q,h*q);
 // ---- housing
 {const arc=[];for(let i=0;i<=14;i++){const a=(-90-i*180/14)*Math.PI/180;arc.push([44.8+Math.cos(a)*9.7,15.4+Math.sin(a)*9.7,0])}
  pr([[-45,0,2.5],[45,0,1],[45,5.7,0],...arc,[45,103,2.5],[-45,103,2.5]],-1.9,3.5,C,0,.5);
  pr([[-45,4,0],[33.5,4,0],[33.5,27,0],[45,27,0],[45,103,2.5],[-45,103,2.5]],3.5,32,C,0,0);
  pr([[-45,4,0],[45,4,0],[45,103,2.5],[-45,103,2.5]],32,174.9,C,0,0);
  pr([[-45,0,2.5],[45,0,2.5],[45,103,2.5],[-45,103,2.5]],174.9,180,RP,2.5,.9);
  pr([[-44.6,0,1.5],[33.5,0,0],[33.5,4,0],[-44.6,4,0]],3.5,32,C1,0,0);pr([[-44.6,0,1.5],[44.6,0,1.5],[44.6,4,0],[-44.6,4,0]],32,174.9,C1,0,0);
  pr([[33.4,.6,0],[44.6,.6,0],[44.6,4,0],[36,4,0],[36,6,0],[33.4,6,0]],3.4,32,C1,0,0);
  for(const x of [7.6,171.1])for(const z of [-31,31])at(Tp(103),screw(2.1,SV),[x,z],0);
  for(const x of [7.4,171])at(L(45),screw(2.1,SV),[x,14.5],0);at(R(45),screw(2.1,SV),[7.6,39.3]);at(R(45),screw(2.1,SV),[171,14.5])}
 // ---- operator side
 {const f=L(45),h=(n,x,y)=>{for(let i=0;i<n;i++)at(f,cy(1.5,.12,K),[x+6*i,y])};h(8,25.4,13.9);h(8,22.4,10.9);h(8,19.4,7.9);
  tx(f,name,[54.3,27.6],8.6,.1);at(f,k.frame(17*q,13.6*q,.3*q,1.2*q,.12*q,INK),[18.1,90.8]);tx(f,'ND FILTER',[18.1,95.9],2.2,.1);['1.  100%','2.   25%','3.  6.2%','4.  1.6%'].forEach((s,i)=>tx(f,s,[18.1,92.8-i*2.45],2,.1))}
 // ---- far side: rounded housing of the LENS connector
 {const r=R(45);tx(r,name,[48.6,34],7.6,.1);poly(r,[[32,27],[52,27,9],[61,27,9],[61,15,9],[61,4,2],[32,4]],.35,C1,0,.1);
  const g=add(new T.Group),X=(o,x)=>{o.rotation.y=Math.PI/2;return k.put(g,o,(x-ox)*q,(15.5-oy)*q,-44.6*q)};
  X(cy(10,15.9,C),32);{const s=k.mesh(new T.SphereGeometry(10*q,32,20),C);k.put(g,s,(47.8-ox)*q,(15.5-oy)*q,-44.6*q)}
  at(R(54.3),rb(17.6,4,.5,1.6,C1),[41,15.5],-.25);tx(R(54.3),'LENS',[40,15.5],2.3,.35);
  const f=F(32),c=mp(5.9,[...Array(9)].map((_,i)=>[Math.cos((70-i*40)*Math.PI/180)*.6,Math.sin((70-i*40)*Math.PI/180)*.6]).concat([[0,.05],[.14,-.23],[-.14,-.23]]),.075,6.2),o=new T.Group;o.add(cy(7,.7,S));at(o,c,[0,0],.4);pt('lensconn',at(f,o,[-44.6,15.5]),{zoom:5,az:-1.05,el:.12})}
 // ---- front
 {const f=F(-1.9);for(let i=0;i<11;i++){const z=-14.5+i*2.9,y=39.9+Math.sqrt(38.2**2-z*z);at(f,bx(1.3,103-y,.25,K),[z,(103+y)/2]);at(f,bx(1.3,1.6,.25,K),[z,.9])}
  const m=new T.Group,l=new T.Group;m.add(l);
   /* mount as drawn: round plate with four lugs, knurled ring, bayonet face with six pockets */
   {l.add(cy(37.7,1.9,DK));at(l,cy(35.2,.8,DK),[0,0],1.8);for(const x of [-27,27])for(const y of [-27,27]){at(l,cy(4.6,2.4,DK),[x,y]);at(l,rb(9.2,9.2,1.9,2.4,DK),[x*.94,y*.94]);at(l,hex(2.4),[x,y],2.4)}
    at(l,bayonet(DK),[0,0],2.6)}pt('mount',at(F(-1.7),m,[0,39.9]),{zoom:8});
  const g=new T.Group;at(g,cy(1.9,8,S),[0,0]);const h=new T.Group;h.add(cy(3.4,10.4,DK));for(let i=0;i<18;i++){const a=i/9*Math.PI;at(h,bx(.5,.5,10,DK),[Math.cos(a)*3.4,Math.sin(a)*3.4],5.2)}at(g,h,[0,0],5);g.rotation.set(0,Math.PI/2,0);const w=new T.Group;w.rotation.z=.523;w.add(g);pt('lenslock',at(F(-12.4),w,[Math.cos(.523)*31,39.9+Math.sin(.523)*31]),{zoom:5});
  const n=new T.Group;n.add(cy(8.4,1,DK));at(n,cy(7.2,3.8,DK),[0,0],.8);{const b=k.mesh(new T.CylinderGeometry(6.2*q,7.4*q,10.4*q,36),DK);b.rotation.x=Math.PI/2;at(n,b,[0,0],9.8);for(let i=0;i<20;i++){const a=i/10*Math.PI,e=bx(1,.7,10,DK);const w=new T.Group;w.rotation.z=a;e.rotation.y=-.115;at(w,e,[7,0],9.8);n.add(w)}}at(n,cy(5.2,.3,B),[0,0],15);
   /* numbers around the wheel: 1 towards the operator */
   for(let i=0;i<4;i++){const w=new T.Group;w.rotation.z=i*Math.PI/2;const s=k.text(String(i+1),{h:3*q});s.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ');at(w,s,[7.25,0],2.7);n.add(w)}
   pt('filter',at(f,n,[32,89.8]),{turn:1,zoom:5})}
 // ---- rear: picture coordinates of HDL-4500 PDF page 17
 {const r=Rr(180),P=(px,py)=>[(631-px)/9.3333,(1095-py)/9.3333],A=(o,px,py,z=.5)=>at(r,o,P(px,py),z),t=(s,px,py,h=2.1,z=.55,o)=>tx(r,s,P(px,py),h,z,o),pan=l=>poly(r,l.map(([x,y])=>P(x,y)),.5,B,1.4,.15),line=(x0,y,x1)=>A(bx(Math.abs(x1-x0)/9.33,.25,.06,INK),(x0+x1)/2,y,.55);
  pan([[683,165],[1021,165],[1021,743],[795,743],[795,576],[683,576]]);pan([[234,593],[777,593],[777,1023],[234,1023]]);pan([[799,760],[1023,760],[1023,1019],[799,1019]]);
  // fan behind expanded metal
  {const g=new T.Group;g.add(cy(18,.1,K));at(g,ring(14,8.4,.1,'#1b1d1f'),[0,0],.1);at(g,cy(8.2,.2,'#4d504f'),[0,0],.1);
   for(const s of [-1,1])for(let i=-4;i<=4;i++){const d=i*4.12,l=Math.sqrt(17.9**2-d*d)*2,w=new T.Group;w.rotation.z=s*.4636;at(w,bx(l,.95,.35,PL),[0,d],.45);g.add(w)}
   at(g,ring(18.4,17.9,.5,RP),[0,0]);pt('fan',A(g,488,387,.06),{zoom:7});for(const [x,y] of [[338,238],[637,238],[338,536],[637,536]])A(screw(2.7,'#24272a'),x,y,0)}
  const bnc=()=>{const o=k.bnc();o.scale.setScalar(q*24);return o};
  {const g=new T.Group;g.add(k.put(g,bnc(),(762-850)/9.3333*q,0,0));g.add(k.put(g,bnc(),(939-850)/9.3333*q,0,0));pt('sdi',A(g,850,293),{zoom:6})}t('SDI OUT',850,184,2.4);line(763,184,797);line(904,184,939);t('1',760,210);t('2',938,210);
  {const w=k.mat('#e9ebe8',{roughness:.6}),o=new T.Group;o.add(ring(8,6.2,9.4,S));o.add(cy(6.2,6.6,w));for(let i=0;i<8;i++){const a=(90+i*360/7)*Math.PI/180;at(o,cy(.55,.2,'#2a2620'),i==7?[0,0]:[-Math.cos(a)*3.9,-Math.sin(a)*3.9],6.6)}at(o,bx(1.4,1,.8,'#d9b45a'),[0,5.9],6.4);pt('comm',A(o,762,478),{zoom:5})}t('COMM',764,394);
  {const o=new T.Group;o.add(ring(7,5.2,8.6,S));o.add(cy(5.2,5.6,'#15181a'));for(const [x,y] of [[-1.2,3.1],[1.2,3.1],[-3.2,1.1],[3.2,1.1],[-1.3,.1],[1.3,.1],[-3.2,-1.1],[3.2,-1.1],[-1.2,-3],[1.2,-3]])at(o,cy(.5,.3,'#d9b45a'),[x,y],5.6);pt('mon',A(o,939,480),{zoom:5})}t('MON',938,394);
  pt('sync',A(bnc(),939,666),{zoom:5});t('EXT SYNC',941,582);
  const led=(c,r1=1.35)=>{const o=new T.Group;o.add(ring(1.7,1.3,.5,'#3a3e40'));const s=k.mesh(new T.SphereGeometry(r1*q,20,12,0,Math.PI*2,0,Math.PI/2),k.mat(c,{roughness:.25}));s.rotation.x=Math.PI/2;at(o,s,[0,0],.2);return o};
  pt('gl',A(led('#2f9b52'),836,666),{zoom:4});t('G.L',836,632);line(855,664,879);
  pt('warn',A(led('#b52a32'),351,666),{zoom:4});t('WARNING',354,635,1.9);pt('bal',A(led('#8a7a70'),733,693),{zoom:4});line(700,693,715);
  const tog=(id,px,at0)=>{const o=new T.Group;o.add(rb(3.9,7.9,.2,1.9,'#1d2022'));at(o,cy(1.1,.6,'#26292b'),[0,0],.1);const n=new T.Group,s=k.mesh(new T.CylinderGeometry(1.25*q,.7*q,4.6*q,18),S);s.rotation.x=Math.PI/2;s.position.z=2.6*q;n.add(s);n.rotation.x=-at0*.5;at(o,n,[0,0],.2);pt(id,A(o,px,693),{zoom:4})};
  tog('cam',468,-1);tog('gain',573,-1);tog('awb',679,0);t('CAM',469,635);t('BAR',470,751);t('GAIN',569,635);t('AWB',679,635);t('ABB',680,751);for(const [s,y] of [['H',663],['M',691],['L',721]]){t(s,619,y,1.9);A(cy(.25,.06,INK),601,y,.55)}
  {const o=new T.Group;o.add(kn(6.6,8.8,{n:12,mark:0,m:DK}));at(o,cy(4.8,.4,'#4a4e50'),[0,0],8.7);pt('menu',A(o,573,843),{turn:1,press:1,zoom:5})}t('MENU',576,945);
  pt('pled',A(rb(5.4,2.3,.5,.3,'#1d6b3c'),351,843),{zoom:4});t('POWER',354,804);
  {const o=new T.Group;for(const s of [-1,1])at(o,rb(2.5,12.9,7.6,1.2,DK),[s*8.75,0]);at(o,rb(17,10.4,1.6,.4,DK),[0,0]);o.add(ring(1.9,1.4,1.9,S));at(o,rb(3.1,6,.3,1.5,'#1d2022'),[0,0],1.5);const n=new T.Group,s=k.mesh(new T.CylinderGeometry(1.35*q,.8*q,5*q,18),S);s.rotation.x=Math.PI/2;s.position.z=2.6*q;n.add(s);n.rotation.x=-.5;at(o,n,[0,0],1.6);pt('power',A(o,351,921),{zoom:5})}
  {const o=new T.Group;o.add(rb(23,23.9,1.8,1.2,PL));at(o,k.xlr(4,{r:8.9*q,male:1,a:.15,m:PL}),[0,0],1.6);for(const s of [-1,1])at(o,screw(2.2,'#8c9294'),[s*7.95,s*9],1.7);pt('dcin',A(o,911,880),{zoom:6})}t('DC IN',909,1006,1.9)}
 // ---- underside, from HDL-4500 PDF page 16
 {const px=(x,y)=>[(236+x/7-237.7)/1.3174,(360.7-300-y/7)/1.3174],hl=[],row=(y,l)=>l.forEach(x=>hl.push(px(x,y)));
  for(let i=0;i<17;i++)row(203+27.6*i,i%2?[145,200,256,311,366]:[173,228,283,338]);
  row(52,[145,311,366,440,495,551]);row(80,[173,283,338,468,523]);row(107,[145,311,366,440,495,551]);row(135,[173,283,338,468,523]);row(162,[440,495,551]);
  row(236,[440,495,551]);row(264,[468,523]);row(291,[440,495,551]);row(319,[468,523]);row(535,[445,528,583,638]);row(562,[472,555,611]);row(590,[445,528,583,638]);row(719,[366]);row(773,[366]);
  {const g=[[117,18],[577,18],[577,196],[411,196],[411,159],[117,159]].map(([x,y])=>px(x,y)).map(([x,z])=>[x-ox,z]).reverse();k.put(under,ex(g,.35,C1,1,.1),0,0,0)}
  const G=new T.CircleGeometry(1.5*q,20),I=new T.InstancedMesh(G,k.mat('#050607'),hl.length),M=new T.Matrix4();hl.forEach(([x,z],i)=>I.setMatrixAt(i,M.makeTranslation((x-ox)*q,z*q,.42*q)));under.add(I);
  const hole=(R0,r)=>{const o=new T.Group;o.add(ring(R0,r,.5,S));o.add(cy(r,.1,K));return o};
  u(pt('t38',hole(4.8,3.8),{zoom:6}),...px(518,424),.05);u(pt('t14',hole(3.1,2.4),{zoom:6}),...px(647,424),.05);
  const g=new T.Group,rx=x=>(x/3.5+30-237.7)/1.3174,ry=y=>(360.7-60-y/3.5)/1.3174;for(const [x,z] of [px(70,217),px(70,632),[rx(1517),ry(891)],[rx(1517),ry(1213)]])k.put(g,hole(1.6,1),(x-ox)*q,z*q,0);pt('t3',k.put(under,g,0,0,.05*q),{zoom:14});
  for(const [x,z] of [px(71,153),px(71,696),[rx(1510),ry(935)],[rx(1510),ry(1169)]])u(screw(2.7,SV),x,z);
  for(const [x,y] of [[232,101],[584,203],[636,153],[687,512],[636,696],[495,631],[238,691]])u(hole(1.15,.75),...px(x,y),.05);
  const mid=[rx(1399),ry(1052)],e=k.frame(8*q,40.6*q,.25*q,1.4*q,.1*q,'#d3d6d5');u(e,...mid,0);const s=k.text('M3 max 4mm',{h:3.2*q});s.rotation.z=Math.PI/2;u(s,mid[0],mid[1]+5,.1);
  u(k.frame(14*q,40.6*q,.25*q,1.2*q,.1*q,'#3d4042'),rx(1501),ry(1052),0)}
};
