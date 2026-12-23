/* Ikegami UHK-430 in mm, built from the dimension drawings on printed pages 215 to 218 of its manual and the part views on pages 13 to 22.
   x 0 = front face of the camera, 340 = rear; y 0 = underside; z + = operator side. 1 unit = 30 mm. */
window.UHK_BODY=k=>{
 const q=1/30,{T,add,v3,sh,hole,ex,slab,rod,pipe,inst,L,R,F,Rr,Tp,lean,at,poly,tx,cy,bx,rb,ring,screw,hex,mp,push,kn,sl,S,lensMount,lensLever}=BodyKit(k,q,170,90,k.scene);
 const N=k.mat('#101826',{roughness:.5,metalness:.25}),N1=k.mat('#0c131e',{roughness:.55,metalness:.2}),B=k.mat('#0d0f10',{roughness:.55,metalness:.2}),B1=k.mat('#0a0c0d',{roughness:.65}),B2=k.mat('#060708',{roughness:.75}),DK=k.mat('#1c2022',{metalness:.4,roughness:.5}),RB=k.mat('#060707',{roughness:.92,metalness:0}),INK='#dfe3e2',G0='#d9b45a';
 const pt=(id,o,x)=>k.part(id,o,x),grp=()=>add(new T.Group);
 /* ---- body: cross-sections from front to rear on the operator side */
 {const ring1=(x,top,bot,zm,ct,cb,i=0)=>({x:(x-170)*q,pts:[[bot+i,-40],[bot+i,48-i],[bot+cb*.35+i,zm-6-i],[bot+cb+i,zm-i],[(top+bot)/2,zm+.6-i],[top-ct-i,zm-i],[top-ct*.35-i,zm-7-i],[top-i,46-i],[top-i,-40]].map(([y,z])=>[(y-90)*q,z*q])});
  add(k.loft([ring1(5,170,46,64,20,16,3),ring1(8.5,170,46,66,20,17),ring1(129.7,170,46,66.5,20,14)],N));
  add(k.loft([ring1(129.8,169.5,46.4,66,20,14),ring1(130.4,169.5,46.4,66,20,14)],B2));
  add(k.loft([ring1(130.5,170,46,66.5,20,14),ring1(150,177,46,66,20,10),ring1(178,188,46,65,18,8),ring1(186,190,46,64.4,16,8),ring1(212,194,2.5,63,14,8),ring1(275,195,1,63,14,8),ring1(281,195,1,63,14,8),ring1(302,195,97,63,14,8),ring1(337,195,115.4,63,14,8),ring1(340,193,117,61,13,8)],N))}
 // raised panels on the operator side: lower rear corner, upper edge strip
 slab([[190,52],[243,99.5,4],[298,99.5,3],[278,8,4],[212,8,5]],58,67.6,N,3,2.4);
 slab([[12,41],[185,41],[185,46],[12,46]],-44,50,B1,.5,.4);
 // ---- far side: outer shell with the long recess, and the wall behind it
 slab([[6,169],[135,169,6],[176,181,14],[205,190,8],[255,190,7],[264,184,4],[299,99,3],[280,3,4],[212,3,5],[187,46,3],[6,46]],-62.6,-38,N,2,2);
 slab([[67,169],[135,169,6],[176,181,14],[205,190,8],[255,190,7],[264,184,4],[299,99,3],[280,5,4],[212,5,5],[187,46,3],[6,46],[6,71],[180,69.5,6],[186,73,3],[208,113,4],[199,127,5],[130,123.5],[6,118.5],[6,139.5],[67,139.5]],-72.6,-58,N,1.5,6);
 slab([[6,139.5],[70,139.5],[70,169],[6,169]],-54,-38,N,1.5,1);
 {const s=R(62.7);poly(s,[[133,117],[188,118.5,5],[192,111,2],[173,77,4],[133,77]],.5,B1,1.5,.2);tx(s,'3',[160,91],18,.7);at(R(72.7),bx(.6,48,.3,B2),[130,92],-9.9);
  // slanted air slots, low rear
  poly(R(71),[[244,99,3],[290,99,3],[276,11,3],[214,11,3],[192,54,3]],2.6,N1,3,1.2);const f=R(73.4);
  for(const [x0,y0,x1,y1] of [[256,91,200.5,54],[271,91,205,46],[285.5,90,209.5,38],[282.5,78,214.5,30.5],[279,65,224.5,27.5],[275.5,52,240.5,27.5],[272,39,256.5,27.5]]){const l=Math.hypot(x1-x0,y1-y0),o=rb(l,4.4,.6,2.1,'#020303');o.rotation.z=-Math.atan2(y1-y0,x1-x0);at(f,o,[(x0+x1)/2,(y0+y1)/2],0)}
  at(f,rb(39,8,.6,1.4,B2),[236.5,15.8]);
  // long slots along the top edge and beside the connector bay
  const t=R(72.6);for(const [x,y,w,a] of [[231,182.2,16,.015],[204,181.5,38,.03],[173,173.8,25,-.33]]){const o=rb(w,2.6,.5,1.2,'#020303');o.rotation.z=x<190?-.33:-a;at(t,o,[x,y],-.1)}
  {const g=grp();for(let i=0;i<11;i++){const y=161-i*5,x=269.5+i*2.42,o=bx(3.6,4,1,'#020303');at(R(62.6),o,[x+3,y],0);o.rotation.z=.45}}
  for(const [x,y,z] of [[18,161.5,-54.2],[121,161.5,-72],[139,162.4,-72],[18,53.7,-72],[121,53.7,-72],[139,53.7,-72],[259,167.8,-72],[261,13.2,-73]])at(R(-z),screw(3),[x,y],-.4)}
 // RET buttons low on the far side
 {const s=R(72.4);at(s,rb(35,14,.9,2.5,B2),[42.8,56]);pt('ret1',at(s,push(4),[50,56.6],.9),{press:1,zoom:6});pt('ret2',at(s,push(4),[35.7,57.2],.9),{press:1,zoom:6});tx(s,'RET-1',[44.2,52],1.4,1);tx(s,'RET-2\n/MIC',[30.2,52],1.4,1)}
 // ---- front casting
 {const f=F(5);poly(f,[[-44,173,4],[44,173,4],[49,148],[49,60],[44,48],[44,40],[40,33],[-40,33],[-44,40],[-44,48],[-49,60],[-49,148]],14,B,3,1.4,-9);const f0=F(0);
  poly(f0,[[-42,170,2],[42,170,2],[47,149],[47,136,4],[41,131,4],[30,131,4],[20,139,14],[0,142.5,18],[-20,139,14],[-30,131,4],[-41,131,4],[-47,136,4],[-47,149]],3.6,B,3,1,-.5);
  // cooling slots
  const sl1=(z,a,b)=>at(f0,rb(1.7,a-b,.5,.8,'#020303'),[z,(a+b)/2],3.1);
  for(let i=-6;i<=6;i++)if(Math.abs(i)<6)sl1(i*3,159,144.6-Math.abs(i)*.22);for(const s of [-1,1]){sl1(s*18,149,141.6);[[33,148,133],[36,159,133],[39,159,133],[42,156,133],[45,149,133]].forEach(([z,a,b])=>sl1(s*z,a,b))}
  for(const z of [-26,26]){at(f0,rb(7.4,13,1.4,1.4,B1),[z,147],3);const g=new T.Group;g.add(cy(7,1.8,DK));at(g,cy(6.4,.4,B1),[0,0],1.8);at(f0,g,[z,152.6],3)}
  for(const z of [-38,38])at(f0,hex(3),[z,167.3],3.2);
  // side plates and lower frame
  poly(f0,[[-50,128],[-37.5,128],[-37.5,60.5],[-50,60.5]],3.6,B1,4,.8,-1);poly(f0,[[37.5,128],[50,128],[50,60.5],[37.5,60.5]],3.6,B1,4,.8,-1);
  for(const z of [-43.5,43.5])for(const y of [65,123])at(f0,hex(2.6),[z,y],2.6);for(const y of [89,94,99])at(f0,cy(y==94?.6:1,.3,'#020303'),[43.4,y],2.7);
  poly(f0,[[-42,38,3],[42,38,3],[43,55,5],[34,59,5],[20,49,10],[0,45.5,16],[-20,49,10],[-34,59,5],[-43,55,5]],3.4,B,3,1,-.4);
  for(let i=-2;i<=2;i++)at(f0,rb(7.4,5.2,.5,1.8,'#020303'),[i*8,41.5],3);for(const z of [-37.5,37.5])at(f0,screw(3.4),[z,42.2],3);for(const z of [-28,28])at(f0,hex(2.8),[z,44.7],3);
  for(const [z,y] of [[-22,136],[22,51.5]]){at(f0,cy(5.4,4,B1),[z,y],1);at(f0,cy(1.8,.3,DK),[z,y],5)}
  for(const s of [-1,1]){const a=new T.Group;at(a,bx(1.4,2.6,.2,INK),[0,.8]);const c=k.mesh(new T.ShapeGeometry(sh([[-2,0],[2,0],[0,-2.6]])),new T.MeshBasicMaterial({color:INK}));at(a,c,[0,-.3],.12);a.rotation.z=s*.3;at(f0,a,[s*39.5,51],3.1)}
  // vertical row of air slots beside the front plate, far side
  {const r=F(6);at(r,rb(9.4,68,1,1,B1),[-56.4,100],.2);for(let i=0;i<19;i++)at(r,rb(8.6,1.7,.5,.4,'#020303'),[-56.4,132-i*3.55],1.1)}
  // lens mount
  const m=lensMount(DK);
  pt('mount',at(F(-1),m,[0,94]),{zoom:10});
  {const l=lensLever();l.rotation.z=.53;pt('lenslock',at(F(-13),l,[25,108.6]),{zoom:6})}
  // clamp for the lens cable
  {const g=new T.Group;g.add(rb(13,14,3,1,B1));for(const x of [-4.6,-3.2,3.6,5])at(g,bx(.6,14,.6,B2),[x,0],3);at(g,bx(2.6,14,1.4,DK),[0,0],3);at(g,cy(1.7,1,S),[0,0],4.4);pt('fclamp',at(F(-2.4),g,[-43.4,94]),{zoom:6})}
  // foot with the sunken plate
  poly(F(2),[[-40.5,33.5],[40.5,33.5],[36,.5],[-36,.5]],2.2,B,2,.6,-1);poly(F(20),[[-40.5,34],[40.5,34],[36,.5],[-36,.5]],19,B1,2,.8);
  {const p=F(1);for(const s of [-1,1])at(p,rb(11.6,22,.3,2,'#020303'),[s*32,17.4],.2);at(p,k.frame(47*q,24*q,1.6*q,3*q,1.2*q,B),[0,17.3],0);poly(p,[[-18,14.5],[-10,14.5],[-10,26.5],[10,26.5],[10,14.5],[18,14.5],[18,8.4],[-18,8.4]],1,B1,2.4,.3,.2);for(const z of [-15,15]){at(p,cy(2.7,.6,DK),[z,19.7],.2);at(p,bx(.6,5,.2,'#020303'),[z,19.7],.8)}}}
 // wedges for the tripod plate, front and rear
 {const g=grp();slab([[6,0],[20,0],[20,-7],[6,-7],[6,-4.5]],-25,25,DK,.6,.6,g);slab([[4.5,-7],[20,-7],[20,-4],[7,-4]],-28,28,DK,.5,.5,g);for(const s of [-1,1])slab([[235,4],[265,4],[261,-1],[263,-6,2],[241,-6.5,2],[237.5,-1]],s*43-2,s*43+2,DK,1,.5,g);pt('wedge',g,{n:[0,-1,0],el:-.3,zoom:14})}
 // shoulder pad
 pt('pad',slab([[23,1,3],[23,10,4],[29,29,10],[45,38.4,8],[143,38.4,10],[156,28,5],[169,9,4],[169,1,4],[154,1,2],[147,9,8],[130,25,14],[108,33,16],[86,26,14],[70,12,8],[60,1,2]],-51,51,RB,3,5),{el:-.1,zoom:12});
 // ---- operator side: soft pad, control panel, air slots
 {const l=L(66);poly(l,[[57,141.2,3],[130,144.8,1],[168,157.8,8],[181,160.6,5],[203,160.6,10],[214.2,150,10],[214.2,104,10],[207,92.5,6],[186,75.5,10],[173,70.4,10],[57,70.4,3]],6,RB,3,2.2,-.6);at(l,bx(.8,75,.3,B2),[130,107.5],5.3);
  const c=L(66.6),ST=[[28.4,57.8,9.6,8.4],[41,57.3,9.6,8],[52.4,57,10.4,7.6],[64.4,56.6,10.4,7],[76.4,56.2,9.8,6],[88.6,55.6,9.4,4.8]];poly(c,[[25,60.5,1],[110,54.5,1],[110,48.4,1],[25,46.9,1]],1,B1,1,.3,-3);for(const [x,y,w,h] of ST)poly(c,[[x-.4,y+1.6],[x+w-.4,y+.9],[x+w-.4,y+1.6-h],[x-.4,y+1.6-h]],.6,'#020303',.8,.15,-2);
  for(const [x,y,z] of [[18,161.3,-5],[121,161.3,-5],[139,162.4,-5],[18,53.7,-4],[121,53.7,-3],[139,53.7,-3],[289,181.3,-8.8],[261,13.4,.6]])at(c,screw(3.1),[x,y],z);
  // control panel
  const p=L(66.4);poly(p,[[12,139.5,2],[55.5,141.8,2],[55.5,70,2],[34,70,2],[27,76,2],[12,84,2]],1.6,B1,2,.4);const D=1.7;
  for(const y of [124,106]){const w=cy(10.6,.5,B2);at(p,w,[23.5,y],D-.2)}at(p,cy(10.8,.5,B2),[23.5,80],D-.2);
  pt('icphone',at(p,kn(6.9,4,{n:22,mark:0}),[23.5,124],D+.2),{turn:1,zoom:6});pt('icpgm',at(p,kn(6.9,4,{n:22,mark:0}),[23.5,106],D+.2),{turn:1,zoom:6});pt('menu',at(p,kn(7.8,4,{n:24,mark:0}),[23.5,80],D+.2),{turn:1,zoom:6});for(const y of [124,106,80])at(p,cy(4.3,.5,DK),[23.5,y],D+4.2);
  for(const [id,y,s] of [['filt',131.5,''],['f1',118.7,'F1'],['f2',105.8,'F2'],['vfchar',92.7,'VF\nCHAR'],['icmic',79.8,'MIC']]){let g;if(id=='vfchar'){g=new T.Group;g.add(rb(12,8,1,3.9,'#08090a'));at(g,rb(9.8,5.9,2,2.8,'#25282a'),[0,0],.4);at(g,k.text(s,{h:1.6*q}),[0,0],2.5)}else{g=push(4.3);if(s)at(g,k.text(s,{h:1.7*q}),[0,0],2.4);if(id[0]=='f'&&id!='filt')for(const x of id=='f1'?[0]:[-1.1,1.1])at(g,ring(.7,.3,.3,INK),[x,2.5],2.2)}pt(id,at(p,g,[45.5,y],D),{press:1,zoom:6})}
  tx(p,'INCOM/ND',[18.6,136.6],1.8,D);tx(p,'FILTER\nHEAD',[36.7,135.6],1.8,D);tx(p,'PGM/CC',[17.8,94.4],1.8,D);tx(p,'MENU',[35.7,73.6],1.8,D);
  {const o=new T.Group;o.add(ring(1.4,1,.2,INK));at(o,bx(.4,5.4,.2,INK),[0,0]);at(L(66.8),o,[57.7,64.8])}
  // power switch and light
  {const f=L(67.6),o=rb(30,20,1,3.4,B2);at(f,o,[228.5,31.6],0);at(f,rb(10.6,15.4,1.3,1.6,B1),[221,31.6],.5);const g=new T.Group;g.add(bx(3.4,3.4,.5,'#14201a'));pt('powerled',at(f,g,[221,31.8],1.8),{zoom:6});const w=new T.Group;w.add(rb(12.6,15.6,1.2,2,B1));at(w,sl(5,8.6,{at:0}),[0,0],1.2);pt('power',at(f,w,[234.6,31.6],.8),{zoom:6});['CCU','OFF','EXT'].forEach((s,i)=>{at(f,cy(.55,.2,INK),[245.4,36.2-i*4.5]);tx(f,s,[246.6,36.2-i*4.5],2.1,.2,{align:'left'})});tx(f,'POWER',[226.6,19.8],2.1)}
  // belt hook at the rear
  {const g=new T.Group;const S=k.mat('#3b4043',{metalness:.7,roughness:.4});g.add(cy(5.8,5,S));at(g,cy(3.6,4.6,S),[0,0],5);at(g,cy(5.8,2.4,S),[0,0],9.6);at(g,cy(1.9,.2,'#08090a',{seg:6}),[0,0],12);pt('hook',at(L(63),g,[330,171.3],0),{zoom:7})}}
 // ---- top
 slab([[6,169],[133,169],[133,175.5,2],[12,175.5,4]],-42,42,B,1,1.4);
 slab([[176,186],[205,199,8],[215,201,3],[317,201,5],[337,195],[337,190],[200,190]],-31.5,31.5,B,2,2);
 {const t=Tp(201);for(let i=0;i<14;i++)at(t,rb(2,44,.4,.9,'#020303'),[222+i*6.4,0],0);for(const [x,z] of [[222,-37],[222,37],[325,-37],[325,37]])at(Tp(195),screw(2.4),[x,z],0);for(const z of [-34,34])slab([[214,194],[331,194],[329,196],[216,196]],z-1,z+1,B1,.4,.3)}
 // ---- handle
 {const g=grp(),s=hole(sh([[-4,243,2],[28,243,10],[52,239,12],[68,237,8],[133,237,3],[142,232.5,4],[163,204,3],[165,197,4],[159,189,4],[141,183,4],[133,177.5,2],[104,177.5,2],[104,184,2],[64,184],[64,177],[12,177],[12,200,8],[12,212,6],[-4,214,2]],2),[[42,216,2],[130,216,8],[141,213,4],[151,204,3],[151,199,3],[145,195,4],[115,185,3],[64,185.4,3],[46,186.5,8],[35,194,6],[32,205,6],[36,213,3]],2);
  k.put(g,ex(s,31,B,2,3),-170*q,-90*q,-15.5*q);slab([[43,231.5,1],[132,231.5,1],[132,214,2],[43,214,2]],-16.4,16.4,RB,1.5,3.6,g);pt('hand',g,{zoom:14});
  slab([[12,175],[62,175],[62,183],[50,189,3],[12,189]],-19,19,B,1.5,1.2);slab([[100,175],[143,175],[143,181,3],[100,184,3]],-24,24,B,2,1.6);
  for(const z of [-24,24])for(const x of [111,137])at(Tp(177),hex(3.4,'#3a3f41'),[x,z],1.4);
  // foremost part: lock ring, lock mount with the rail clamp, front-back lever
  const w=new T.Group;add(w);w.add(rod(v3(-4,226.5,0),v3(-15,226.5,0),14.2,B1));for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,o=rb(9,8,3.4,1,DK);const h=new T.Group;h.add(o);o.rotation.y=Math.PI/2;o.rotation.order='YXZ';h.position.copy(v3(-9.6,226.5+Math.cos(a)*13.6,Math.sin(a)*13.6));o.rotation.set(0,0,0);const v=k.mesh(new T.BoxGeometry(10*q,3.6*q,8.4*q),DK);v.rotation.x=a;h.remove(o);h.add(v);w.add(h)}pt('vfknob',w,{zoom:8,n:[-.4,.5,1]});
  add(rod(v3(-15,226.5,0),v3(-24,226.5,0),7,DK));const lk=grp();slab([[-24,243],[-36,243],[-36,240.5],[-28,240.3],[-28,210.5],[-33,209.4],[-33,206],[-24,206]],-19,19,B1,1,.8,lk);pt('vfmount',lk,{zoom:9,n:[-.2,1,1]});
  {const l=L(15.4),o=new T.Group;o.add(cy(4.6,4,DK));at(o,rb(6,23,3.6,2.6,DK),[0,4.5],3.4);pt('vffb',at(l,o,[12,225]),{zoom:7})}
  // belt hook on the far side
  {const o=new T.Group;o.add(cy(6.6,5.4,B1));const S=k.mat('#3b4043',{metalness:.7,roughness:.4});at(o,cy(3,2.4,S),[0,0],5.4);at(o,cy(5.4,2.6,S),[0,0],7.8);at(o,cy(1.8,.2,'#08090a',{seg:6}),[0,0],10.4);pt('hook',at(R(15.4),o,[23,217]),{zoom:7})}
  // return buttons on top
  const t=Tp(243);at(t,rb(31,16,.8,2.6,B2),[20.5,0],-.4);pt('ret2',at(t,push(3.9),[16,0],.3),{press:1,zoom:6});pt('ret1',at(t,push(3.9),[30.6,0],.3),{press:1,zoom:6});for(const [x,o] of [[8.6,'RET-2\n/MIC'],[25,'RET-1']]){const a=k.text(o,{h:1.5*q});a.rotation.z=Math.PI/2;at(t,a,[x,0],.6)}for(const z of [-12.6,12.6])at(t,screw(1.9),[3.5,z],-1);
  // SDI OUT on the far side of the handle foot, 12 V outlet on the operator side
  slab([[12,176],[34,176],[34,193,3],[30,198,3],[12,198]],-26,-15,B,1.5,1);{const r=R(26);const c=k.bnc();c.scale.setScalar(.8);pt('sdih',at(r,c,[23.6,188.5]),{zoom:6});for(const [x,y] of [[31,183],[16.8,194]])at(r,screw(1.6),[x,y]);at(R(19),screw(3),[38.6,186],1)}
  slab([[12,176],[40,176],[40,193,3],[36,198,3],[12,198]],15,24,B,1.5,1);{const l=L(24),o=new T.Group;o.add(rb(17,11.5,1.4,2.4,B2));at(o,rb(13.6,7.6,1,1.2,B1),[0,.6],1.2);for(const x of [-4,4])at(o,cy(1.7,.4,'#020303'),[x,.8],2.2);pt('dtap',at(l,o,[26,186]),{zoom:6});tx(l,'12V 1.5A',[26,194.4],2.2);for(const [x,y] of [[15,186],[37,186],[37.4,194],[15.6,180]])at(l,screw(1.2),[x,y])}
  // viewfinder socket, facing the rear, with the viewfinder's plug in it
  {const o=grp();slab([[50,176],[62,176],[62,189],[50,189]],-15,15,B1,.8,.6,o);const r=Rr(62);at(r,k.frame(27*q,9*q,.8*q,1.4*q,2.2*q,S),[0,183]);at(r,bx(23,5.6,.5,'#020303'),[0,183],.3);pt('vfconn',o,{zoom:7,n:[1,.5,0]});
   const g=grp();slab([[62.5,178.4],[74,178.4],[74,187.4],[62.5,187.4]],-14,14,B2,1.4,1,g);slab([[74,178],[85,178],[88,180],[88,186],[85,188],[74,188]],-12,12,B1,1,1,g);for(const z of [-14.6,14.6])g.add(k.put(g,rb(9,5,1.6,.8,DK),(70-170)*q,(183-90)*q,(z>0?13.6:-15.2)*q));g.add(rod(v3(88,183,0),v3(98,183,0),4,RB));pt('vfplug',g,{zoom:7,n:[.4,1,0]})}
  // cable clamps on the edge of the top, far side
  for(const [id,x] of [['vfclamp',41],['micclamp',111]]){const o=grp();slab([[x-7,168],[x+7,168],[x+7,177],[x-7,177]],-52,-41,B1,.8,.8,o);slab([[x-4,177],[x+4,177],[x+4,183],[x-4,183]],-49,-43,DK,1,.6,o);pt(id,o,{zoom:7,n:[0,.6,-1]})}}
 // ---- lens connector block, far side at the front
 {slab([[67,170],[101,170],[99,163,2],[86,155,3],[86,145,4],[80,139.3,4],[67,139.3]],-75,-50,N,2,3);const P=[...Array(9)].map((_,i)=>[Math.cos((70-i*40)*Math.PI/180)*.6,Math.sin((70-i*40)*Math.PI/180)*.6]).concat([[0,.05],[.14,-.23],[-.14,-.23]]),g=mp(7.4,P,.075,6);pt('lensconn',at(F(67),g,[-62.5,154]),{zoom:5});tx(F(67),'LENS ▼',[-67.6,163.2],2)}
 // ---- camera connector bay, far side at the rear
 slab([[262,193],[339,193,2],[339,117],[302,98],[298,102]],-44,-30,B,1.5,1);
 {const g=grp(),A0=.33,c=(d,s=0,z=-63)=>v3(304+Math.sin(A0)*d+Math.cos(A0)*s,165-Math.cos(A0)*d+Math.sin(A0)*s,z);
  const r=R(44);at(r,cy(24,4,DK),[304,165]);for(const a of [73,197,-41]){const w=a*Math.PI/180;at(r,screw(2.6),[304+Math.cos(w)*20.4,165+Math.sin(w)*20.4],4)}
  g.add(rod(v3(304,165,-47),v3(304,165,-61),16,B1));{const s=k.mesh(new T.SphereGeometry(14.6*q,32,20),B1);s.position.copy(v3(304,165,-61));g.add(s);g.add(rod(v3(304,165,-61),v3(304,165,-75),13.4,B1))}
  g.add(rod(c(0),c(40),13.6,B1,13));g.add(rod(c(40),c(47),13.8,DK));g.add(rod(c(47),c(60),12.4,S));g.add(rod(c(60),c(71),10.4,S));g.add(rod(c(71),c(71.4),8.6,'#050606'));
  for(const s of [-3.4,3.4])g.add(rod(c(71.4,s),c(72.2,s),1.9,k.mat('#d6dadb')));for(const s of [-2,2])for(const z of [-4.4,4.4])g.add(rod(c(71.4,s,-63+z),c(72,s,-63+z),1,k.mat(G0)));
  pt('camconn',g,{n:[0,0,-1],zoom:10});
  // clamp for the camera cable, carried by the elbow
  const h=new T.Group,w=grp();h.rotation.z=.36;const lob=(w,d,r,t,m,y,z)=>{const o=ex([[-w/2,0,r],[w/2,0,r],[w/2,d,r],[-w/2,d,r]],t,m,1,r);o.rotation.x=-Math.PI/2;h.add(k.put(h,o,0,(y-t/2)*q,z*q))};for(let i=0;i<4;i++)lob(36,34,8,2.6,B1,9-i*6,0);lob(33,31,7,20,B,0,-1.5);h.add(k.put(h,k.mesh(new T.CylinderGeometry(3.4*q,3.4*q,17*q,20),DK),13*q,-.5*q,-32*q));h.position.copy(v3(331,141,-48));w.add(h);pt('camclamp',w,{n:[.6,0,-1],zoom:9});
  for(const [x,y] of [[272,178],[304.5,111]]){const o=new T.Group;o.add(rb(6,15.5,6,1.4,DK));at(o,bx(1,14,.8,B2),[1.6,0],6);at(o,screw(1.6,'#8c9294',0),[0,0],6);o.rotation.z=.42;pt('micclamp',at(r,o,[x,y]),{zoom:7})}}
 // ---- rear, upper panel
 {const U=Rr(340),D=1.3,u=(id,o,z,y,x)=>pt(id,at(U,o,[z,y],D),{zoom:5,...x}),t=(s,z,y,h=1.9,o)=>tx(U,s,[z,y],h*.86,D+.1,o),ln=(z,y,z2,y2)=>at(U,bx(Math.abs(z-z2)+.3,Math.abs(y-y2)+.3,.12,INK),[(z+z2)/2,(y+y2)/2],D);
  poly(U,[[60.5,181,3],[45,189,3],[-42,189,3],[-42,126.5,3],[60.5,126.5,3]],D,B1,3,.4);for(const [z,y] of [[57.5,178.6],[-39,186.2],[57.5,129.6],[-39,129.6]])at(U,screw(2.1),[z,y],D);
  for(const [id,z] of [['gtally',53],['rtally',-34.6]]){const g=new T.Group,c=id[0]=='g'?'#12301d':'#35090c';g.add(k.put(g,ex([[0,0,2],[0,44,2],[9.6,44,3],[9.6,0,3]],4.6,k.mat(c,{roughness:.35}),2,1),0,0,-2.3*q));g.rotation.y=-Math.PI/2;const h=new T.Group;h.add(rb(7.6,44,1.2,1.4,DK));g.position.y=-22*q;h.add(g);u(id,h,z,154,{zoom:6})}
  t('LIGHT',40,182.2,2.3);u('light',sl(3.2,6,{at:0}),39,175.8);t('ON\nOFF\nDIM',47.6,176,1.7,{align:'left'});t('TALLY',-11.6,182.2,2.3);u('tallysw',sl(3.2,6,{at:0}),-12.8,175.8);t('ON\nOFF\nDIM',-17.8,176,1.7,{align:'left'});
  for(const [id,z,s] of [['ret1s',18.2,'RET 1'],['ret2s',.2,'RET 2']]){const g=new T.Group;g.add(kn(4.6,4,{n:20,mark:0}));at(g,rb(8.4,2.6,2,.8,DK),[0,0],3.6);at(g,bx(4,.4,.1,INK),[-2.4,0],5.6);u(id,g,z,172.3,{turn:1});t(s,z+.6,182.2,2.3);[['1',7.4,0],['2',6.6,3.8],['3',3.9,6.6],['4',.1,7.6]].forEach(([c,a,b])=>t(c,z+a,172.3+b,1.6))}
  u('call',push(2.4),-25.7,175.8,{press:1});t('CALL',-25,182.3,1.8);
  t('INCOM SEL\nREAR',10.8,164,1.7);t('INCOM 1\nFRONT',23.4,160,1.7);t('INCOM 2\nFRONT',-3,160,1.7);{const g=new T.Group,s=sl(3.2,6,{at:0});s.rotation.z=-Math.PI/2;g.add(s);u('fvr',g,9.6,156.8)}
  for(const [id,a] of [['ic1',39],['ic2',-20.9]]){u(id+'vol',kn(4.2,6,{n:18,mark:0}),a,164,{turn:1});t('INCOM',a+1,157.2,1.7)}
  for(const [id,z,s] of [['ic1p1',39,'PGM 1'],['ic1p2',22.1,'PGM 2'],['ic2p1',-3.9,'PGM 1'],['ic2p2',-20.9,'PGM 2']]){u(id,kn(4.2,6,{n:18,mark:0}),z,149.8,{turn:1});t(s,z+.8,143,1.7)}
  for(const [n,a,b] of [['ic1',39,22.1],['ic2',-3.9,-20.9]]){u(n+'mic',sl(3.1,6,{at:0}),a,136.7);t('ON\nOFF\nPTT',a+8.6,137,1.7,{align:'left'});u(n+'talk',sl(3.1,6,{at:0}),b,136.7);t('PROD\nBOTH\nENG',b+9.6,137,1.7,{align:'left'})}
  t('INTERCOM 1',30.5,130,2.1);t('INTERCOM 2',-8.8,130,2.1);
  for(const [a,b,c,d] of [[48.2,168,48.2,130],[48.2,130,38,130],[48.2,170,29.2,170],[29.2,170,29.2,157],[29.2,157,12.6,157],[6.6,157,-11.2,157],[-11.2,157,-11.2,170],[-11.2,170,-30.2,170],[-30.2,170,-30.2,130],[-30.2,130,-20,130],[19,130,-1.2,130],[9.2,154.4,9.2,130]])ln(a,b,c,d);ln(48.2,170,48.2,168)}
 // middle: name strip on the rear face, sockets on the face that slants down
 {const U=Rr(340);poly(U,[[60.5,124.6,2.5],[-42,124.6,2.5],[-42,115],[60.5,115]],1.2,B1,.5,.3);for(const z of [57.5,-39])at(U,screw(2),[z,121.4],1.2);const g=new T.Group,h=new T.Shape;h.absarc(0,0,2.1*q,0,Math.PI);h.absarc(0,0,1.6*q,Math.PI,0,true);g.add(k.mesh(new T.ShapeGeometry(h),new T.MeshBasicMaterial({color:INK})));for(const x of [-1.8,1.8])at(g,bx(1,2,.1,INK),[x,-.8]);at(U,g,[49.2,120.6],1.4);tx(U,'GL IN/SYNC OUT',[-21.6,120.8],1.6,1.3);for(const [a,b,c,d] of [[29.2,124,29.2,117.4],[-10.2,124,-10.2,120.6],[-10.2,120.6,2,120.6],[2,120.6,2,117.4]])at(U,bx(Math.abs(a-c)+.3,Math.abs(b-d)+.3,.12,INK),[(a+c)/2,(b+d)/2],1.25);
  const A=1.086,I=lean(321,107,A),Y=y=>(y-107)/Math.cos(A);poly(I,[[60.5,20],[-42,20],[-42,-20.5,2],[60.5,-20.5,2]],1.3,B1,1,.3,-.4);const D=1;
  {const j=k.jack(2.6*q);j.add(ring(5,2.7,1.4,DK));pt('ear',at(I,j,[49.2,3.5],D),{zoom:6,el:.2})}
  {const o=mp(4.5,[[-.33,.36],[.33,.36],[-.33,-.36],[.33,-.36]].map(([x,y])=>[x,y]),.13,10);o.add(ring(5.5,4.5,1.2,DK));pt('dcout',at(I,o,[49.2,-13],D),{zoom:6,el:.2})}
  for(const [id,z] of [['ic1',29.2],['ic2',2.2]]){const o=k.xlr(5,{r:11*q});pt(id,at(I,o,[z,-6.4],D),{zoom:7,el:.2});for(const [a,b] of [[9.5,12],[-9.5,-12]])at(I,screw(2),[z+a,-6.4+b*.95],D)}
  {const c=k.bnc();c.scale.set(.84,.84,.6);c.add(k.ring(.32,.24,.06,DK));pt('gl',at(I,c,[-24.8,-6.8],D),{zoom:6,el:.2})}
  // rounded lip between the sockets and the lower panel
  const Q=lean(291.5,48.5,.2132),C=Math.cos(.2132),P=(z,y)=>[z,(y-48.5)/C],d=(id,o,z,y,x)=>pt(id,at(Q,o,P(z,y),D),{zoom:6,...x}),t=(s,z,y,h=1.9,o)=>tx(Q,s,P(z,y),h*.86,D+.1,o);
  poly(Q,[[...P(60.5,88),3],[...P(-49,88),3],[...P(-60,81.4),2],[...P(-60,17.6),3],[...P(-42.4,14.6),2],[...P(-40.8,5.6),3],[...P(41,5.6),3],[...P(42.4,14.6),2],[...P(60.5,17.6),3]],1.4,B1,2,.4,-.4);
  for(const [z,y] of [[57.4,85.4],[-57,81.2],[38,8.6],[-37.7,8.6]])at(Q,screw(2),P(z,y),D);
  for(const [id,z,s] of [['sdi1',42.2,'SDI OUT 1'],['sdi2',15.2,'SDI OUT 2'],['sdi3',-11.8,'SDI OUT 3'],['sdi4',-38.8,'SDI I/O 4']]){const c=k.bnc();c.scale.setScalar(.84);c.add(k.ring(.32,.24,.06,DK));d(id,c,z,76.4);t(s,z+2.2,85.2,2.2)}
  for(const [n,z] of [[1,44.2],[2,19.2]]){const g=new T.Group,s=sl(4,7.6,{at:0});s.rotation.z=Math.PI/2;g.add(s);d('mic'+n+'p',g,z,61.8);t('OFF',z+.6,65.8,2);t('+12V',z+9.9,61.8,1.9);t('+48V',z-7.2,61.8,1.9);const o=k.xlr(3,{r:10*q});for(const [a,b] of [[7.8,9.6],[-7.8,-10.6]])at(o,screw(2),[-a,b]);o.add(k.put(o,rb(9.4,5.4,2,1.2,DK),0,12.6*q,0));d('mic'+n,o,z,42.4);t('MIC '+n,z+.6,28.4,2.1)}
  {const P20=[];[[4,.36,.55],[6,.18,0],[6,-.18,0],[4,-.55,0]].forEach(([n,y],r)=>{const yy=[.52,.2,-.18,-.5][r];for(let i=0;i<n;i++)P20.push([(i-(n-1)/2)*.26,yy])});const o=mp(8.6,P20,.075,5);for(const [a,b] of [[-7.8,8.6],[7.8,-8.2]])at(o,screw(1.6),[a,b]);d('tracker',o,-4.8,41.6);t('TRACKER',-3.4,52.6,2.1)}
  {const g=new T.Group;g.add(k.frame(5.4*q,12.8*q,.8*q,.6*q,2.4*q,S));g.add(bx(4,11.4,.4,'#020303'));at(g,bx(1.8,9.4,2,'#d8dcdc'),[-.6,0],.3);d('usb',g,-27.8,59.4);at(Q,screw(2.5),P(-22.4,59.4),D);t('USB',-19.4,64.8,2.1)}
  {const g=new T.Group;g.add(k.frame(14.6*q,16*q,1.2*q,.8*q,2.6*q,S));g.add(bx(12,13.6,.4,'#020303'));for(let i=0;i<8;i++)at(g,bx(4,.5,.3,G0),[-2.6,-3.6+i*1.05],.4);at(g,bx(3,5,.3,'#0c0e0f'),[4.4,0],.4);d('gbe',g,-24.9,42);t('GbE TRK',-23.3,31.4,2.1)}
  {const o=mp(7.9,[[-.34,.5],[.34,.5],[-.6,0],[.6,0],[-.34,-.5],[.34,-.5],[0,.12],[0,-.3]],.09,6);d('remote',o,-42.8,55.6);t('REMOTE',-41.4,65.2,2.2)}
  {const g=new T.Group;g.add(rb(22,23.6,1.4,1.2,DK));const o=k.xlr(4,{r:9*q,male:1});at(g,o,[0,-.6],1.4);for(const [a,b] of [[7.8,8.6],[-7.8,-9]])at(g,screw(1.9),[a,b],1.4);d('dcin',g,-45.8,28.8);t('DC-IN',-40.1,43,2.1);t('11~17V',-48.5,42.7,1.6)}
  // recess at the bottom with the system extension connector
  {const g=new T.Group;g.add(rb(61,21,.5,1.6,B2));at(g,k.frame(61.5*q,21.5*q,1*q,1.6*q,1.4*q,B1),[0,0]);at(g,rb(41,10.4,3,1.4,'#111415'),[0,1],.4);const pn=[];for(const y of [1,-1])for(let i=0;i<10;i++)pn.push({p:[(-11.7+i*2.6)*q,(1+y*2.6)*q,3.6*q]});g.add(inst(new T.BoxGeometry(1.5*q,1.7*q,.4*q),k.mat(G0),pn));for(const x of [-17,17])for(const y of [3.4,-1.6])at(g,bx(1.8,2,.4,G0),[x,y],3.4);pt('se',at(Q,g,P(0,15.4),D-.6),{zoom:8})}}
 // ---- plate with the type name, viewfinder
 {const f=F(5.6);poly(F(12),[[-41,184],[34,184,12],[42,173],[-41,173]],8,B,2,1);const p=F(4);at(p,rb(31,8.6,.8,1,B2),[.4,179.6],-.4);tx(p,'UHK-430',[.4,179.6],3.4,.5)}
 {const g=k.group(k.scene,(-73-170)*q,(205.5-90)*q,0);VFL201D(k,q,g);g.traverse(o=>{if(['eyering','guard'].includes(o.userData.part))delete o.userData.part});delete k.parts.eyering;delete k.parts.guard;k.part('vfb',g,{zoom:16,n:[-1,0,.5]})}
 {const w=k.group(k.scene,-60*q,-90.6*q,0);w.rotation.y=Math.PI/2;for(const [s,z] of [['UNDERSIDE',-6],['NOT DOCUMENTED',6]]){const o=k.text(s,{h:6*q});o.rotation.x=Math.PI/2;w.add(k.put(w,o,0,0,-z*q))}}
};
