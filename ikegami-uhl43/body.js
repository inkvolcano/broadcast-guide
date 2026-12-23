/* Ikegami UHL-43 in mm, from the drawings on printed pages 2, 3, 5, 6 and 47 of its manual. The far side, which the manual does not draw, follows the photo on the product page.
   x 0 = front plate, 169 = rear; y 0 = underside, 155 = top; z + = operator side; lens axis y 44.5, z 0. 1 unit = 20 mm. */
window.UHL_BODY=k=>{
 const q=1/20,{T,add,v3,sh,hole,ex,slab,rod,pipe,inst,L,R,F,Rr,Tp,at,poly,tx,cy,bx,rb,ring,screw,hex,mp,push,kn,sl,S,lensMount,lensLever}=BodyKit(k,q,80,90,k.scene);
 const N=k.mat('#171c27',{roughness:.78,metalness:.1}),N1=k.mat('#0b1119',{roughness:.85}),B=k.mat('#0c0e0f',{roughness:.9}),B1=k.mat('#0a0c0d',{roughness:.85}),B2=k.mat('#050607',{roughness:.8}),DK=k.mat('#1c2022',{metalness:.4,roughness:.5}),RB=k.mat('#070808',{roughness:.92}),W=k.mat('#c9cfd0',{roughness:.5}),INK='#dfe3e2',G0='#d9b45a';
 const pt=(id,o,x)=>k.part(id,o,x),grp=()=>add(new T.Group);
 /* side shells: rings of [y, z] along x. y0,y1 = bottom and top, z0 = seam, zt = z at the top edge, zm = widest, yt = where the top slope starts, yb = where the bottom slope ends */
 const shell=(m,sg,list)=>add(k.loft(list.map(([x,y0,y1,z0,zb,zt,zm,yb,yt])=>({x:(x-80)*q,pts:[[y0,z0],[y0,zb-3],[y0+1,zb],[yb,zm-.6],[yb+2.5,zm],[yt-2.5,zm],[yt,zm-.6],[y1-1.5,zt],[y1,zt-3],[y1,z0]].map(([y,z])=>[(y-90)*q,sg*z*q])})),m));
 // core: metal frame with the thicker front casting
 slab([[0,5,3],[0,151,6],[9,155,3],[165,155,4],[169,151,4],[169,4,3],[166,0,3],[90,0],[90,1.4],[33,1.4],[33,0],[11.6,0,2],[11.6,4.6],[4,4.6,2]],-45,45,B,1,1.2);
 // ---- operator side
 shell(N,1,[[7.4,9,148,44,46.5,46.5,50,14,142],[9,6,151.5,44,49,49,52,16,137],[17.5,4.5,153.2,44,54.6,53.8,62.9,20,131],[161,4.5,153.2,44,54.6,53.8,63,20,131],[165,6.5,151,44,51,51,58,18,135],[167,10,147.5,44,46,46,50,15,140]]);
 {const f=L(63);
  // sunken field with UP and DOWN on the sloping top edge
  const g=new T.Group;g.rotation.x=-.39;at(L(58.2),g,[49.3,137.4]);const p=(o,x,y,z=0)=>k.put(g,o,(x-49.3)*q,y*q,z*q);
  p(rb(26.6,11.8,1.4,5.8,B1),49.3,0,-.2);for(const [id,x,s] of [['up',42.2,'UP'],['down',56.3,'DOWN']]){const o=new T.Group;o.add(ring(4.9,3.6,1.4,DK));o.add(cy(3.6,3,'#25282a'));at(o,cy(1.4,.5,'#191c1d'),[0,0],3);pt(id,p(o,x,-.2,1),{press:1,zoom:5});p(rb(s.length>2?12.6:7.6,4.8,.5,1,N1),x,9.4,0);p(k.text(s,{h:2.6*q}),x,9.4,.6)}
  // cooling slots across the front corner
  poly(f,[[26.7,124,2],[17,124,2],[17,22.6,2],[26.7,22.6,2]],.5,N1,2,.2,-.2);const e=new T.Group;e.rotation.y=-.92;at(L(56.6),e,[12.5,73.3]);k.put(e,rb(15,101,.5,2,N1),0,0,-.1*q);
  for(let i=0;i<11;i++){const y=118.4-i*9.03;at(f,rb(7.6,5.4,.5,.9,'#020303'),[21.2,y],.15);k.put(e,ex([[-3.6,2.7],[8,2.7],[8,-2.7],[1,-2.7],[-3.6,-.6]],.5,k.mat('#020303'),.6,.1),0,(y-73.3)*q,.2*q)}
  // filter table, focus mark
  at(f,rb(23.2,15.2,.4,1,'#090d13'),[42.9,113.8],-.1);at(f,bx(.25,14.6,.1,INK),[42.4,113.8],.3);tx(f,'ND',[36.6,119.6],1.8,.35);tx(f,'CC',[47.4,119.6],1.8,.35);
  ['1 CLEAR','2 1/4','3 1/8','4 1/16','5 1/64'].forEach((s,i)=>tx(f,s,[32.8,117.1-i*2.05],1.5,.35,{align:'left'}));['A 3200K','B 4300K','C 6300K','D CROSS','E 3200K'].forEach((s,i)=>tx(f,s,[43.2,117.1-i*2.05],1.5,.35,{align:'left'}));
  at(f,rb(8.4,8.2,.4,1,N1),[42.4,98.7],-.1);at(f,ring(2,1.5,.15,INK),[42.4,98.7],.3);at(f,bx(.5,6.6,.15,INK),[42.4,98.7],.3);
  // control panel on its raised foot
  slab([[26.7,21],[60,21],[59.5,10.5,2],[27.3,10.5,2]],50,63.2,N,1,1.6);poly(f,[[27.5,91.5,2.4],[55.2,91.5,2.4],[55.2,15,2],[31.5,15,2],[31.5,61,1.5],[30,63.4,1],[27.5,63.4,2]],.9,B1,2,.3,-.1);
  at(f,cy(8.6,.5,B2),[44.3,77.6],.8);pt('menu',at(f,kn(7.9,6,{n:18,mark:0}),[44.3,77.6],.9),{turn:1,zoom:5});tx(f,'MENU',[49.2,88.6],2.3,.9);
  for(const [id,y,s] of [['f1',60.7,'F1'],['f2',47.7,'F2'],['char',34.6,'CHAR']]){const o=push(4.2);at(o,k.text(s,{h:(id=='char'?1.9:2.4)*q}),[0,0],2.35);if(id!='char')for(const x of id=='f1'?[0]:[-1.1,1.1])at(o,ring(.6,.3,.2,INK),[x,2.6],2.2);pt(id,at(f,o,[44.3,y],.8),{press:1,zoom:5})}
  at(f,k.frame(22*q,11.8*q,.5*q,.5*q,1*q,'#22282b'),[43.4,21.4],.8);{const o=new T.Group;for(const [y,c] of [[24.5,'#15181a'],[21.6,'#123c22'],[18.6,'#3a0c0e']])at(o,cy(1.05,.5,c),[0,y-21.6]);pt('status',at(f,o,[39.3,21.6],.8),{zoom:4})}tx(f,'POWER ON',[46.6,21.6],1.7,.9);tx(f,'ALARM',[44.4,18.6],1.7,.9);
  for(const x of [19.5,158.9]){at(L(59.6),screw(3),[x,12.5],-1.2);at(L(58.6),screw(3),[x,142.9],-1.6)}}
 // ---- far side: flat front part, raised middle part, low strip at the rear for the connectors
 /* a block with this outline from above (x, distance from the centre), between two heights */
 const plan=(pts,y0,y1,m,r=2,b=1.6)=>{const o=ex(pts,y1-y0,m,r,b);o.rotation.x=-Math.PI/2;return k.put(k.scene,o,-80*q,(y0-90)*q,0)};
 slab([[7.4,8.5,4],[7.4,149,4],[11,153,4],[70,153],[70,4.6],[11,4.6,3]],-56,-44,N,1.5,2);
 plan([[9.5,44],[9.5,57,3],[19,68.6,5],[27,70,5],[102,70],[102,44]],4.6,127,N,1,2.6);
 plan([[101,44],[101,70],[109.5,79.4,3],[143.5,81.7,1.6],[145.7,48],[145.7,44]],4.5,153,N,.5,1.8);
 plan([[68.6,44],[68.6,74,2.2],[108,74],[108,44]],127.4,153,N,.5,1.6);
 slab([[140,4.5],[140,153],[163,153,4],[167,149,4],[167,8.5,4],[163,4.5,4]],-50,-44,N,1,1.4);
 {const r=R(70);for(let i=0;i<10;i++){const y=118-i*9;at(r,ex([[-6.4,2.7],[6.4,2.7],[6.4,-1.2],[-2,-2.7],[-6.4,-2.7]],.5,k.mat('#020303'),.5,.1),[21.4,y],-.2);const e=new T.Group;e.rotation.y=.66;at(R(63.2),e,[17.4,y]);k.put(e,rb(9,5,.5,.5,'#020303'),0,0,0)}
  for(const [x,y,z] of [[21.4,144.4,57],[21.4,11.2,69],[160.8,144.4,50],[160.8,11.2,50]])at(R(z),cy(3.7,.3,B2),[x,y],-.1),at(R(z),screw(2.8),[x,y],-.8);
  const o=mp(7.4,[...Array(9)].map((_,i)=>[Math.cos((70-i*40)*Math.PI/180)*.6,Math.sin((70-i*40)*Math.PI/180)*.6]).concat([[0,.05],[.14,-.23],[-.14,-.23]]),.075,7);pt('lensconn',at(F(68.8),o,[-63.5,137.8]),{zoom:5});tx(R(74),'LENS ►',[78,138],2.2,.1)}
 // ---- front
 {const ff=k.face(k.scene,'front',(-2.9-80)*q,-7*q,0),f=k.group(ff,0,0,0);f.rotation.x=-.04;f.userData.mp=p=>[p[0],p[1]-83];poly(f,[[-45.5,154,3],[45.5,154,3],[45.5,115,4],[49.3,102,4],[49.3,82.6,2],[30.8,82,3],[20,90,14],[0,94,26],[-20,90,14],[-30.8,82,3],[-49.3,82.6,2],[-49.3,102,4],[-45.5,115,4]],7,B,3,1.2,-7);slab([[0,5],[0,95],[10,120],[10,5]],-49.3,49.3,B,2,2);poly(F(0),[[-49,82],[49,82],[49,38,5],[45,24,5],[45,5,2],[-45,5,2],[-45,24,5],[-49,38,5]],1.4,B,2,.5,-.6);
  for(const z of [-38.1,38])for(const y of [148.5,11])at(y>99?f:F(-.8),hex(3),[z,y]);
  {const o=new T.Group;o.add(cy(4.1,1.6,B1));at(o,cy(1.2,.2,DK),[0,0],1.6);at(f,o,[-25.7,144.9])}
  at(f,k.frame(8.4*q,4.8*q,.3*q,.4*q,.6*q,'#22282b'),[-37.6,140.6]);tx(f,'MIC',[-37.6,140.6],2.8,.1);
  {const o=k.xlr(3,{r:10.4*q});for(const [a,b] of [[10.6,7.9],[-11.1,-7.9]])at(o,screw(2.6),[a,b]);at(o,rb(5.4,9.6,2.4,1.6,DK),[-14.6,0]);pt('mic',at(f,o,[-25.4,129.9]),{zoom:5})}
  // number display with a white tally lamp on each side, under one cover
  {at(f,k.frame(43.6*q,33*q,1*q,1.4*q,4.4*q,B1),[12,132.2]);const lp=new T.Group;for(const s of [-1,1])at(lp,rb(7.2,28,3.4,2.4,W),[s*16.6,0]);pt('ftally',at(f,lp,[12,132.2]),{zoom:5});
   const d=new T.Group;d.add(rb(25,29,3.6,1.6,'#0b0405'));const seg=(x)=>{const g=new T.Group,c=k.mat('#5c1115',{roughness:.4}),w=5.6,h=6;for(const [a,b,r] of [[0,h,0],[0,0,0],[0,-h,0],[w/2+.5,h/2,1],[w/2+.5,-h/2,1],[-w/2-.5,h/2,1],[-w/2-.5,-h/2,1]])at(g,r?bx(1.2,4.8,.2,c):bx(4.8,1.2,.2,c),[a,b]);at(d,g,[x,0],3.5)};seg(-4.8);seg(4.8);pt('num',at(f,d,[12,132.2]),{zoom:5})}
  const st=(z,a,b)=>at(f,rb(2.1,a-b,.4,1,'#020303'),[z,(a+b)/2]);for(const z of [36.6,39.5])st(z,141.6,114);
  for(const s of [-1,1]){for(const z of [37.5,40.6,43.6])st(s*z,100,86.4);for(const z of [31.5,34.5])st(s*z,96.4,86.4);st(s*28.6,96.4,87.9);poly(f,[[s*14.6,96.4],[s*26.6,96.2],[s*26.6,89.7]],.4,k.mat('#020303'),.6,.1);
   const o=new T.Group;o.add(rb(18.6,15.6,1.6,4.6,RB));at(o,rb(6,8.4,.9,1.6,RB),[s*11.8,0]);pt('efilt',at(f,o,[s*25.8,105.7]),{zoom:6})}
  at(f,k.frame(29*q,9.6*q,.4*q,.5*q,1*q,'#22282b'),[0,105.8]);tx(f,'UHL-43',[0,105.8],3.6,.1);
  pt('mount',at(F(1.6),lensMount(DK),[0,44.5]),{zoom:8});{const l=lensLever();l.rotation.z=.53;pt('lenslock',at(F(-10.4),l,[25,59.1]),{zoom:5})}
  {const g=new T.Group;g.add(rb(10,14.6,2.4,.8,B1));for(const x of [-3.2,-1.6,1.4,3])at(g,bx(.6,14.6,.6,B2),[x,0],2.4);at(g,rb(3.2,3.8,.8,.5,DK),[1.4,0],2.4);at(g,screw(1.2,'#8c9294',0),[1.4,0],3);pt('fclamp',at(F(-1),g,[-45.6,54.8]),{zoom:5})}}
 // ---- rear
 {const r=Rr(169),t=(s,z,y,h=2,o)=>tx(r,s,[z,y],h,1.1,o);
  poly(r,[[40,142.5,2.4],[-40.6,142.5,2.4],[-40.6,115.8,2.4],[40,115.8,2.4]],1,B1,2.4,.3,-.05);for(const z of [36.7,-37.4])for(const y of [139.3,119.2])at(r,screw(1.7),[z,y],.9);
  {const g=grp();for(const z of [31.4,-8.8]){at(r,cy(3.4,.8,DK),[z,139],.9)}g.add(pipe([[169.5,139,29.4],[186,139,29.4],[189.6,139,27.6],[190.4,139,24],[190.4,139,-2],[189.6,139,-5.6],[186,139,-7.4],[169.5,139,-7.4]],2,S,60))}
  pt('io',at(r,mp(7,[[-.21,.55],[-.55,.21],[-.52,-.2],[-.21,-.55],[.21,-.55],[.52,-.2],[.55,.21],[.21,.55],[-.21,.02],[.21,.02]],.08,7),[24.6,126.8],.9),{zoom:4});t('I/O',24.6,135.4,2.4);
  {const c=k.bnc();c.scale.setScalar(.95*q*30/1.5*.86);c.scale.set(q*21,q*21,q*21);pt('gl',at(r,c,[4.8,126.8],.9),{zoom:4});t('GL IN / SYNC OUT',4.8,135.2,1.6)}
  {const g=new T.Group;g.add(k.frame(14*q,6.4*q,.8*q,.7*q,.6*q,S));g.add(bx(12.6,5,.3,'#020303'));at(g,bx(10.6,1.8,1,W),[0,.9],.3);for(let i=0;i<4;i++)at(g,bx(1,.2,.9,G0),[-3.6+i*2.4,-.2],.4);pt('usb',at(r,g,[-20.4,129.5],.9),{zoom:4});for(const z of [-10.3,-30.4])at(r,screw(1.6),[z,129.7],.9);
   const u=new T.Group;at(u,bx(6,.35,.1,INK),[0,0]);at(u,cy(.7,.12,INK),[-3.2,0]);for(const s of [-1,1]){const l=bx(1.9,.3,.1,INK);l.rotation.z=s*.75;at(u,l,[s*.4,s*.6]);at(u,bx(1.4,.3,.1,INK),[s*.4+1.3,s*1.2])}at(u,rb(.9,.9,.12,.1,INK),[2.2,-1.2]);at(r,u,[-20.4,136.4],1.05)}
  for(const [z,y] of [[14.7,120.6],[-5.3,120.6],[-17.6,120.6]])at(r,cy(1.2,.3,DK),[z,y],.9);
  // fan outlet: hood that is deeper at the top
  poly(r,[[43.5,114.3,3],[-39,114.3,3],[-39,31.5,3],[43.5,31.5,3]],1.4,B1,3,.4);poly(r,[[41.6,112.4,2],[-37.2,112.4,2],[-37.2,33.4,2],[41.6,33.4,2]],3.6,B,2,.8);for(const z of [38,-33])for(const y of [108.4,37.2])at(r,screw(2.6),[z,y],3.4);
  {const g=grp(),X=y=>173+(y-38.6)*(194-184)/(107.5-38.6)+11,prof=(y0,y1,z0,z1,m)=>{const s=[[172,y0],[X(y0),y0,1],[X(y1),y1,1],[172,y1]];slab(s,z0,z1,m,0,.4,g)};
   prof(38.6,107.5,-31.9,-28,B);prof(38.6,107.5,32.9,36.7,B);prof(101.4,107.5,-28.4,33.3,B);prof(38.6,43.4,-28.4,33.3,B);for(let i=0;i<9;i++){const y=98.6-i*6.04;prof(y-1.35,y+1.35,-28.4,33.3,B)}
   at(r,bx(62,60,1,'#020303'),[2.4,73],3.2);for(const a of [0,1,2,3,4,5,6]){const b=rb(22,9,.6,3,'#101314');b.rotation.z=a*.8976;at(r,b,[2.4+Math.cos(a*.8976)*14*-1,73+Math.sin(a*.8976)*14],4.2)}at(r,cy(9,1.4,'#15191a'),[2.4,73],4.2);for(const z of [11.6,-6.6])slab([[172,31.5],[175,33],[176,39],[172,39]],z-1,z+1,B,.4,.3,g);pt('fan',g,{zoom:7})}
  // lower cover, or the quad link panel in its place
  const lower=b=>{const g=new T.Group;g.add(ex([[-40.3,-10.4,2.4],[40.3,-10.4,2.4],[40.3,10.4,2.4],[-40.3,10.4,2.4]],1,B1,2.4,.3));for(const x of [-37,37.1])at(g,screw(b?1.9:1.7),[x,b?.2:0],.9);return at(r,g,[-.3,20.9],-.05)};
  k.extra('quad',lower(0),true);{const g=k.extra('quad',lower(1)),c4=new T.Group;[-25.6,-8.6,8.5,25.4].forEach((x,i)=>{const c=k.bnc();c.scale.setScalar(q*21);at(c4,c,[x,-.9]);at(g,k.frame(3*q,3*q,.2*q,.3*q,.5*q,INK),[x+7,-7.3],.9);at(g,k.text(String(i+1),{h:1.9*q}),[x+7,-7.3],1)});pt('quad',at(g,c4,[0,0],.9),{zoom:6});at(g,k.text('SDI-OUTPUT',{h:2.2*q}),[0,7.6],1);for(const s of [-1,1])at(g,bx(18.6,.9,.1,INK),[s*20.4,7.5],.95)}
  for(const z of [36.7,-37.4]){at(r,rb(8.4,8.4,4.4,1.6,B),[z,5.5],0);at(r,screw(2.8),[z,5.5],4.2)}slab([[169,1.6],[173.6,1.6],[180,2.6],[182.6,4.6,1],[182.6,6,1],[174,9.6,1],[169,9.6]],-29,26.5,B,.4,.6);
  // tally lamp let into the rear top edge
  pt('rtally',slab([[158,152],[158,155.3],[166,155.3,3],[169.4,151.6,3],[169.4,149],[166,149]],-27,26,W,.4,.4),{n:[1,.7,0],zoom:6})}
 // ---- connector panel on the far shell, turned 4 degrees outward
 {const f=k.face(k.scene,'rear',(144.6-80)*q,0,-65.5*q),i=k.group(f,0,0,0);i.rotation.y=.07;i.userData.mp=p=>[-(p[0]+65.5),p[1]-90];const pn=(id,o,y,x)=>pt(id,at(i,o,[-65.6,y],1),{zoom:4,...x}),t=(s,z,y,h=2)=>tx(i,s,[z,y],h,1.1);
  poly(i,[[-51.2,146.6,2.6],[-79.7,146.6,2.6],[-79.7,11,2.6],[-51.2,11,2.6]],1,B1,2.6,.3,-.1);
  const o1=(b)=>{const g=new T.Group;if(b){g.add(ex([[-13,-16,2],[13,-16,2],[13,16,2],[-13,16,2]],1,DK,2,.3));at(g,ring(12.2,9.4,3.4,B1),[-.9,.6],1);at(g,cy(9.4,.4,'#030404'),[-.9,.6],1);at(g,ex([[-5.7,-3],[-5.7,2.6],[-4.5,6.6],[-2,6.6],[-2,4.6],[2,4.6],[2,6.6],[4.5,6.6],[5.7,2.6],[5.7,-3],[1.2,-3],[1.2,1],[-1.2,1],[-1.2,-3]],1.6,k.mat('#15181a'),.2,.2),[-.9,.6],1.2);for(const x of [-3.4,-1.1,1.3,3.6])at(g,cy(1,.6,G0),[x-.9,x>-2&&x<2?-6.8:-6.1],1.3);for(const [x,y] of [[-9.8,12.6],[9.4,-12]])at(g,screw(2.4),[x,y],1);at(g,k.text('12G-OPT',{h:2.2*q}),[0,18.4],.2)}
   else{g.add(ex([[-13,-15.6,2],[13,-15.6,2],[13,15.6,2],[-13,15.6,2]],1,B1,2,.3));for(const [x,y] of [[-9.6,12],[9.4,-12]])at(g,screw(2.6),[x,y],.9)}return at(i,g,[-65.6,b?122:124.9],.9)};
  k.extra('opt',o1(0),true);pt('opt',k.extra('opt',o1(1)),{zoom:5});
  {const g=new T.Group,j=new T.Group;j.add(k.frame(16*q,14.4*q,1.4*q,.9*q,3*q,S));j.add(bx(13.4,11.8,.4,'#020303'));for(let n=0;n<8;n++)at(j,bx(.5,3.6,.4,G0),[-3.6+n*1.03,2.8],.5);for(const s of [-1,1])at(j,bx(2.4,1.6,.4,s<0?'#1b3d22':'#3d3314'),[s*5.2,-4.6],.6);at(g,j,[0,0]);pt('lan',j,{zoom:4});at(g,k.text('LAN',{h:2.2*q}),[0,-10.2],.15);at(g,screw(1.8),[-9,-10],0);at(i,g,[-65.6,93],1);k.extra('rem',g,true);
   const m=new T.Group;m.add(ex([[-12.3,-13.9,2],[12.3,-13.9,2],[12.3,13.9,2],[-12.3,13.9,2]],1,B1,2,.3));pt('remote',at(m,mp(8.2,[[-.25,.5],[.28,.5],[-.55,.15],[.55,.15],[-.43,-.32],[.4,-.32],[0,-.6],[0,0]],.09,7),[0,0],1),{zoom:4});at(m,k.text('REMOTE',{h:2.4*q}),[-1,10.9],1.1);for(const [x,y] of [[9.4,10.8],[-9,-10.8]])at(m,screw(2.3),[x,y],.9);k.extra('rem',at(i,m,[-65.6,93],.9))}
  for(const [z,y] of [[-59.6,103.9],[-69.6,103.9],[-74.6,103.9],[-74.6,62.6],[-74.6,44.6]])at(i,cy(1.1,.3,DK),[z,y],1);
  for(const [id,y,s] of [['sdi',68.5,'SDI'],['mon',50.5,'MONITOR']]){const c=k.bnc();c.scale.setScalar(q*21);pn(id,c,y);t(s,-65.6,y+8.6,2.1)}
  {const g=new T.Group;g.add(rb(22.4,24,1.4,1,'#b8bdbe'));at(g,k.xlr(4,{r:9*q,male:1}),[0,-.3],1.4);for(const [x,y] of [[8.4,9.4],[-8.4,-9.2]])at(g,screw(2.2),[x,y],1.4);pn('dcin',g,26.1);t('DC IN',-61.4,40,2.2);t('11~17V',-70.6,40,1.6)}}
 // ---- underside
 {const u=k.face(k.scene,'bottom',0,-90*q,0),U=(o,x,z,h=0)=>k.put(u,o,(x-80)*q,z*q,h*q),fl=(x0,x1,z0,z1)=>[x0,x1,z0,z1],pk=(x0,x1,z0,z1)=>{U(rb(x1-x0,z1-z0,.35,2,B2),(x0+x1)/2,(z0+z1)/2,-.2);U(k.frame((x1-x0+1)*q,(z1-z0+1)*q,.7*q,.45*q,2.4*q,B),(x0+x1)/2,(z0+z1)/2,0)};
  for(const s of [-1,1]){pk(132.4,165,s>0?6.4:-34.5,s>0?34.5:-6.4);pk(92.4,130.4,s>0?6.4:-34.5,s>0?34.5:-6.4);pk(14.6,30.4,s>0?6.4:-28.4,s>0?28.4:-6.4);
   U(rb(55.4,25.2,1.2,1.4,DK),61.2,s*20.3,-1.6);const h=[];for(let r=0;r<7;r++)for(let c=0;c<13-(r%2?0:1);c++){const x=85.6-c*4-(r%2?-2:0)-1.2,y=s*20.3+9-r*3;if(c==0&&r<2||c>10&&r>4)continue;h.push({p:[(x-80)*q,y*q,-.25*q],r:[Math.PI/2,0,0]})}u.add(inst(new T.CylinderGeometry(1.2*q,1.2*q,.3*q,12),k.mat('#020303'),h));U(screw(2.6),85.4,s*20.3+9.2,-.5);U(screw(2.6),37.6,s*20.3-8.8,-.5);
   for(const x of [154.4,134.4,114.4,94.4,28.5])U(cy(1.7,.2,'#020303'),x,s*39,.02);for(const x of [127.4,22.3]){U(ring(1.9,1.5,.3,S),x,s*32.4);U(cy(1.5,.15,'#020303'),x,s*32.4)}}
  for(const [id,xs,r] of [['t38',[111.4,71.4,31.4],4.5],['t14',[131.4,91.4,51.4],3]])for(const x of xs){const g=new T.Group;g.add(ring(r+.9,r,.5,S));g.add(cy(r,.2,'#020303'));pt(id,U(g,x,0,x>33&&x<90?-1.2:0),{zoom:6,el:.1})}}
 // ---- top: accessory plate and screws
 {const t=Tp(155);at(t,k.frame(40*q,66*q,.3*q,.3*q,1.4*q,'#020303'),[39,-2]);for(const x of [25,39])for(const z of [-32.6,17.5])at(t,screw(2.4),[x,z],-.2);for(const z of [-20.8,21.6])at(t,screw(1.8),[156,z],-.2);}
 // ---- optional handle, placed with the drawing on page 2
 {const G=new T.Group,H=k.extra('handle',add(G)),sb=(p,a,b,m,r,v)=>slab(p,a,b,m,r,v,G),A=o=>{G.add(o);return o};
  sb([[.6,224,2],[41.3,224,6],[58,218.9,8],[139,218,3],[147,214,5],[168.5,185,4],[170.7,179,5],[164,170,5],[133,160,2],[133,155.4,1],[109.3,155.4,1],[109.3,161,2],[121,165,3],[147,174.5,6],[153,182,5],[150,190,6],[137,196,5],[47,196,5],[38,191,6],[37,182,6],[46,172,6],[56,163,4],[60,155.4,1],[17,155.4,1],[17,188,6],[10.8,196,4],[.6,196,2]],-15.5,15.5,B,2,2.6);
  sb([[47.4,212.8,1],[136.6,212.8,1],[136.6,194.8,1.5],[47.4,194.8,1.5]],-16.6,16.6,RB,1.5,3);for(const z of [-16.7,16.7])sb([[50,200,1],[134,200,1],[134,196.6,1],[50,196.6,1]],z-.3,z+.3,B2,1,.1);
  sb([[17.3,155.2,1],[48,155.2,1],[48,172,3],[44,173.6,3],[21,173.6,3],[17.3,170,3]],-20,20,B,1,1);{const f=L(20),o=new T.Group;o.add(rb(17,11.4,1.2,2,B2));at(o,rb(14,7.6,.9,1.2,B1),[0,0],1);for(const x of [-4,4])at(o,cy(1.7,.3,'#020303'),[x,0],1.9);pt('dtap',at((G.add(f),f),o,[34.4,161.6]),{zoom:5});tx(f,'12V 1.5A',[34.4,169.6],2.2,.1);for(const [x,y] of [[22.8,157.8],[43.6,168.6]])at(f,screw(1.4),[x,y]);tx(f,'−',[24.8,162.2],3,.1);tx(f,'+',[43.8,162.2],3,.1)}
  sb([[50,155.2],[66,155.2,1],[66,170,1],[50,170,1]],-14.4,14.4,B1,.8,.8);{const f=Rr(66);G.add(f);const o=new T.Group;o.add(k.frame(27*q,9*q,.8*q,1.4*q,2.2*q,S));o.add(bx(23,5.6,.4,'#020303'));pt('vfconn',at(f,o,[0,163]),{zoom:5});const l=L(14.4);G.add(l);tx(l,'VF',[60,165.2],3,.1)}
  {const w=new T.Group;w.add(rod(v3(.6,207.2,0),v3(-11.7,207.2,0),14.6,B1));for(let i=0;i<8;i++){const v=k.mesh(new T.BoxGeometry(11*q,4*q,9*q),DK),a=(i+.5)/8*Math.PI*2;v.position.copy(v3(-5.5,207.2+Math.cos(a)*15,Math.sin(a)*15));v.rotation.x=a;w.add(v)}pt('vfring',A(w),{n:[-.4,.5,1],zoom:6})}
  A(rod(v3(-11.7,207.2,0),v3(-16,207.2,0),8,DK));{const g=new T.Group;for(const [y,s] of [[219.6,1],[194.8,-1]])slab([[-15.6,y-1.6*s-1.6],[-18.4,y-1.6*s-1.6],[-18.4,y+1.6]  ,[-15.6,y+1.6]],-14,14,B1,.4,.3,g);slab([[-15.6,194],[-17.4,194],[-17.4,220.4],[-15.6,220.4]],-14,14,B1,.4,.3,g);pt('vfmount',A(g),{n:[-1,.3,.3],zoom:6})}
  const f=L(15.6);G.add(f);{const o=new T.Group;o.add(cy(4.2,4.4,DK));at(o,bx(1.2,8,.6,B2),[0,0],4.4);const l=ex([[-1.5,-3],[13,-1.6,1.4],[13,1.6,1.4],[-1.5,3]],2.4,DK,1,.4);l.rotation.z=-.05;at(o,l,[0,0],1.4);pt('vffb',at(f,o,[15.4,207.2]),{zoom:5})}{const o=new T.Group;o.add(cy(4,2.4,DK));at(o,bx(1.2,7.4,.5,B2),[0,0],2.3);at(f,o,[35.8,207.2])}
  const t=Tp(224);G.add(t);at(t,rb(30.6,15,.7,2.4,B2),[24.3,0],-.3);for(const [id,x,s] of [['f4',19.7,'F4'],['f3',33.8,'F3']]){pt(id,at(t,push(3.7),[x,0],.3),{press:1,zoom:5});const a=k.text(s,{h:2*q});a.rotation.z=Math.PI/2;at(t,a,[x-5.6,0],.55)}for(const z of [-12,12])at(t,screw(1.9),[7.6,z],-.8);
  for(const z of [-22,22]){sb([[110,155.2],[132,155.2],[132,160,1],[110,160,1]],z>0?14:-26,z>0?26:-14,B,1,1);const p=Tp(160);G.add(p);at(p,hex(3.4,'#3a3f41'),[116,z>0?20:-20])}
  pt('hand',G.children[0],{zoom:10})}
};
