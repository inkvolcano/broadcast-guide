/* Ikegami UHL-F4000 in mm, from the drawings on printed pages 2, 50 and 51 of its manual. 1 unit = 20 mm.
   Camera head: x 0 = front plate, 89 = rear; y 0 = underside, 128 = top; lens axis y 55, z 0. The fiber box is on the far side (z -).
   Control unit: x 0 = front, 173 = rear panel; y 0 = underside, 145 = top. It is turned so that its rear panel faces the viewer. */
window.F4_BODY=k=>{
 const q=1/20,T=k.T,HG=new T.Group,CG=new T.Group;HG.position.x=-5;CG.position.set(4.6,0,-9);CG.rotation.y=-Math.PI/2;k.scene.add(HG);k.scene.add(CG);
 const B=k.mat('#0d0f10',{roughness:.88}),B1=k.mat('#0a0c0d',{roughness:.85}),B2=k.mat('#040505',{roughness:.8}),DK=k.mat('#1c2022',{metalness:.4,roughness:.5}),RB=k.mat('#121517',{roughness:.95}),INK='#dfe3e2',G0='#d9b45a',OFF='#4a5150',SC='#33383a';
 /* pan-head cross screw */
 const ph=(K,r=3.1,h=1.7)=>{const g=new T.Group;g.add(k.cyl(r*q,h*q,k.mat(SC,{metalness:.6,roughness:.4}),{top:r*.88*q}));for(const a of [0,1]){const b=K.bx(r*1.1,r*.32,.12,B2);b.rotation.z=a*Math.PI/2+.0;K.at(g,b,[0,0],h)}return g};
 const holes=(K,f,pts,r,z=.02)=>{const g=new T.CylinderGeometry(r*q,r*q,.1*q,18);g.rotateX(Math.PI/2);f.add(K.inst(g,new T.MeshBasicMaterial({color:'#000000',toneMapped:false}),pts.map(p=>{const m=f.userData.mp(p);return {p:[m[0]*q,m[1]*q,z*q]}})))};
 /* round multi-pin sockets: contacts as [x, y] from the centre in parts of the radius, read from the pin drawings on pages 2 to 5 */
 const PIN12=[[.18,.38],[.42,.13],[.42,-.1],[.27,-.34],[0,-.45],[-.25,-.35],[-.4,-.1],[-.39,.13],[-.16,.38],[.01,.15],[.14,-.09],[-.12,-.09]],PIN10=[[.14,.36],[.37,.15],[.37,-.17],[.14,-.34],[-.14,-.34],[-.37,-.17],[-.37,.15],[-.12,.36],[.13,.01],[-.13,.01]],PIN6=[0,1,2,3,4,5].map(i=>[Math.sin((i+.5)*Math.PI/3)*.38,Math.cos((i+.5)*Math.PI/3)*.38]),PIN8=[[.29,.5],[.53,.14],[.41,-.35],[0,-.62],[-.44,-.33],[-.55,.13],[-.27,.5],[0,0]];
 const rj=K=>{const g=new T.Group;g.add(k.frame(16.7*q,14.1*q,.9*q,.9*q,.3*q,K.S));g.add(K.bx(15,12.4,.3,'#020303'));for(let i=0;i<8;i++)K.at(g,K.bx(.5,3.3,.3,G0),[-3.6+i*1.03,1.7],.3);K.at(g,K.bx(6.2,3.8,.3,'#0b0d0e'),[0,-3.1],.3);for(const s of [-1,1])K.at(g,K.bx(2.7,1.6,.3,'#26302b'),[s*4.8,-4.7],.4);return g};
 const bnc=(K,f,p)=>{const g=new T.Group;g.add(K.cy(6.5,1,k.mat('#8d9394',{metalness:.7,roughness:.35})));const c=k.bnc();c.scale.set(q*23.5,q*23.5,q*28);c.traverse(m=>{if(m.isMesh&&m.material.color.r>.4&&m.material.color.b>.4)m.material=k.mat('#7f8587',{metalness:.7,roughness:.38})});g.add(c);return K.at(f,g,p)};

 // ==================== camera head ====================
 {const K=BodyKit(k,q,45,64,HG),{add,v3,sh,hole,ex,slab,inst,L,R,F,Rr,Tp,at,poly,tx,cy,bx,rb,ring,mp,S,lensMount,lensLever}=K,pt=(id,o,x)=>k.part(id,o,x),scr=(f,p,z=0,r)=>at(f,ph(K,r),p,z);
  const OUT=[[-50,0,1.2],[50,0,1.2],[50,118,.8],[40,128,.8],[-40,128,.8],[-50,118,.8]],inn=OUT.map(([a,b,r])=>[a*.98,b==0?1:b==128?127:b==118?117.6:b,r]);
  const ac=(p,x0,x1,m,b=.4)=>{const f=F(x1);const s=p.getPoints?p:sh(p);return k.put(f,ex(s,x1-x0,m,0,b),0,-64*q,0)};
  // cover, one millimetre thick, with the rear plate just inside it
  {const s=sh(OUT);hole(s,inn);const f=F(89);k.put(f,ex(s,86.6,B,0,.3),0,-64*q,0)}ac(inn,2.4,88.7,B,.2);
  {const u=[[-50,52],[-36,52,1.2],[-34,50,1.5],[-34,30.6,10],[-34,20.7,10],[34,20.7,10],[34,30.6,1],[34,50,1.5],[36,52,1.2],[50,52]];
   // front plate, open where the thinner vent sheet lies one millimetre deeper
   const p=[[-50,118,.8],[-40,128,.8],[40,128,.8],[50,118,.8],[50,52],[36,52,1.6],[34,50,1.6],[34,20.7,10.5],[-34,20.7,10.5],[-34,50,1.6],[-36,52,1.6],[-50,52]].reverse();ac(p,0,2.4,B,.25);
   ac([[-50,0,1.2],[50,0,1.2],[50,12.2,0],[42,12.2,4.6],[37,8,3],[35.6,5,1.4],[-35.6,5,1.4],[-37,8,3],[-42,12.2,4.6],[-50,12.2]],0,2.4,B,.25);ac([[-49.9,5],[49.9,5],[49.9,51.9],[-49.9,51.9]],1,2.4,B,.1)}
  const f=F(0),f1=F(1);
  {const m=new T.Group;for(const z of [-42,42])for(const y of [116,7]){const h=ring(5,1.7,1.5,k.mat('#2a2f31',{metalness:.5,roughness:.45}));at(h,cy(1.7,.1,'#010101'),[0,0],.05);const w=f.userData.mp([z,y]);k.put(m,h,w[0]*q,w[1]*q,0)}pt('mhole',(f.add(m),m),{at:[42*q,52*q,1.5*q],zoom:9})}
  for(const s of [-1,1]){at(f,k.frame(17*q,17*q,.5*q,.35*q,1*q,DK),[s*25.7,116.5]);at(f,rb(16.2,16.2,.4,.6,RB),[s*25.7,116.5])}
  at(f,k.frame(24.4*q,7*q,.8*q,.5*q,.4*q,DK),[0,123]);at(f,rb(23.4,6,.4,.2,B2),[0,123]);
  // vent sheet
  {const p=[];for(const s of [-1,1]){for(let i=0;i<7;i++){p.push([s*45,44.8-3.5*i],[s*38.9,44.8-3.5*i],[s*42,43-3.5*i]);p.push([s*(8.8+3.5*i),15.5],[s*(7+3.5*i),12.4],[s*(8.8+3.5*i),9.4])}}holes(K,f1,p,1.25,.06)}
  for(const [z,y] of [[-44,49],[44,49],[-42,15],[42,15],[0,16.5]])scr(f1,[z,y],0,2.1);
  // lens plate, ring and lever
  at(f,rb(68,68,1.2,9.5,B),[0,55]);for(const z of [-27,27])for(const y of [28,82])scr(f,[z,y],1.1);
  pt('mount',at(F(-1),lensMount(DK,32.5),[0,55]),{zoom:7});{const l=lensLever();l.rotation.z=.53;pt('lever',at(F(-10.2),l,[25,69.6]),{zoom:5})}
  // sides
  for(const y of [102,19])scr(L(50),[8,y]);{const r=R(50);for(const [x,y] of [[8,102],[8,19.4],[8,29.4],[83,102],[83,19.4]])scr(r,[x,y]);
   const ln=(a,b)=>{const w=Math.abs(b[0]-a[0])||.3,h=Math.abs(b[1]-a[1])||.3;at(r,bx(w,h,.06,B2),[(a[0]+b[0])/2,(a[1]+b[1])/2],.01)};ln([2.4,106],[89,106]);ln([2.4,23],[14.7,23]);ln([14.7,23],[14.7,13.3]);ln([14.7,13.3],[89,13.3])}
  // fiber box: a tray with a lid; the socket sits in the opening at the top
  slab([[32,1],[79.4,1],[79.4,72.8],[32,72.8]],-69.8,-50.2,B,0,1);
  {const t=Tp(74.2),pl=[[32,-50.2],[32,-70,1],[79.4,-70,1],[79.4,-50.2],[69.2,-50.2],[69.2,-65.8],[47,-65.8],[47,-50.2]];poly(t,pl,1.5,B,0,.2,-1.5);poly(Tp(73),[[47.4,-50.3],[47.4,-65.4],[68.8,-65.4],[68.8,-50.3]],.2,B2,0,0);
   const c=new T.Group;c.add(k.frame(20*q,10.6*q,3.6*q,.7*q,.4*q,S));c.add(bx(18.6,9.2,.4,'#020303'));at(c,rb(17,1.8,2.4,.8,k.mat('#15181a')),[0,.2],.4);for(let i=0;i<19;i++)at(c,bx(.35,1.2,.3,G0),[-7.2+i*.8,-1.4],.5);at(c,bx(4,2,2.6,S),[0,3.8],.3);for(let i=0;i<10;i++)for(const s of [-1,1])at(c,bx(1.2,.5,3,k.mat('#a3a9aa',{metalness:.8,roughness:.3})),[-9+i*2,s*5.4],.3);
   c.rotation.z=0;pt('hopt',at(t,c,[58,-59.2],-.4),{zoom:5});const w=(s,x,z)=>{const e=k.text(s,{h:2.1*q});e.rotation.z=Math.PI;at(t,e,[x,z],.12)};w('OPT',74.8,-55.4);w('1',72,-59.7);w('2',44.9,-59.7);
   const r=R(69.8),p=[];for(let i=0;i<10;i++){p.push([40.4+i*3.47,14.4],[40.4+i*3.47,8.2]);p.push([38.8+i*3.47,11.3])}holes(K,r,p,1.22,.06);const ff=F(32),rr=Rr(79.4);for(const y of [61.3,14.8])scr(ff,[-60.5,y]);scr(rr,[-60.5,38])}
  // rear: fan behind a mesh, connector box
  {const r=Rr(88.7),zf=3,yf=89.5;for(const z of [35,-35])for(const y of [115,11])scr(r,[z,y]);
   const fg=new T.Group;fg.add(cy(19.2,.15,'#030404'));for(let i=0;i<5;i++){const b=rb(12,6,.2,2.4,'#15191a');b.rotation.z=i*1.257+.3;at(fg,b,[Math.cos(i*1.257)*12,Math.sin(i*1.257)*12],.15)}at(fg,cy(8.4,.3,'#1b2021'),[0,0],.15);fg.add(ring(19.6,19.2,.25,B1));
   const wr=[];for(let i=-14;i<=14;i++){const d=i*1.28,l=2*Math.sqrt(19.2*19.2-d*d);wr.push([d,l])}const wm=k.mat('#6b7173',{metalness:.7,roughness:.4});for(const [d,l] of wr){at(fg,bx(.28,l,.12,wm),[d,0],.5);at(fg,bx(l,.28,.12,wm),[0,d],.62)}pt('hfan',at(r,fg,[zf,yf]),{zoom:7});
   poly(r,[[32.6,16,.4],[27.6,11,.4],[-27.6,11,.4],[-32.6,16,.4],[-32.6,63.3,.4],[-31.6,64.3,.4],[31.6,64.3,.4],[32.6,63.3,.4]],1.2,B,.4,.2);for(const [z,y] of [[27.5,60.4],[-27.5,60.4],[25,15],[-25,15]])scr(r,[z,y],1.1);
   slab([[89.6,19.2],[112,19.2,1.2],[112,56.2,1],[89.6,56.2]],-32.5,32.5,B,0,.7);const b=Rr(112);at(b,rb(61.8,4,.08,.3,B2),[0,54.1]);for(const [s,z] of [['ETHER TRUNK',14.5],['DC IN 12V',-3],['LENS',-18.5]])tx(b,s,[z,54.1],2.1,.16);
   const t=Tp(56.2),X=d=>89+d,con=(id,rad,fl,pins,x,z)=>{const g=new T.Group;g.add(cy(fl,.5,k.mat('#8d9394',{metalness:.7,roughness:.35})));at(g,mp(rad,pins,.085,5.4),[0,0],.5);g.rotation.z=Math.PI/2;pt(id,at(t,g,[x,z]),{zoom:5})};
   con('hlens',5.95,7,PIN12,X(11),-18.6);con('hdc',4.4,5.4,PIN6,X(13),-3);{const g=rj(K);g.rotation.z=Math.PI/2;pt('hether',at(t,g,[X(10),14.4]),{zoom:5})}
   for(const [d,z] of [[15.9,-28.5],[15.9,28],[5.3,2.2],[5.3,26]])scr(t,[X(d),z],0,2.1)}
  // top: type plate; underside: tripod hole
  {const t=Tp(128);at(t,rb(30.6,54,.25,1,B1),[18.6,0]);for(const [s,x,h,z] of [['UHL-F4000',6.2,2.6,16],['CAMERA',9.8,2.6,17.6]]){const e=k.text(s,{h:h*q,color:'#b9c0c1'});e.rotation.z=-Math.PI/2;at(t,e,[x,z],.35)}for(const z of [-36,36])scr(t,[8,z],-.4,2.1);
   const u=k.face(HG,'bottom',0,-64*q,0),g=new T.Group;at(HG,bx(9.6,.3,14.6,DK),[0,0]).position.set((7.2-45)*q,(-64-.05)*q,0);g.add(ring(3.9,3.2,.5,S));g.add(cy(3.2,.1,'#010101'));const o=k.put(u,g,(6-45)*q,0,.2*q);pt('tripod',o,{zoom:7})}}

 // ==================== control unit ====================
 {const K=BodyKit(k,q,86.5,64,CG),{sh,hole,ex,slab,L,R,F,Rr,Tp,at,poly,tx,cy,bx,rb,ring,mp,S}=K,pt=(id,o,x)=>k.part(id,o,x),scr=(f,p,z=0,r)=>at(f,ph(K,r),p,z);
  // cover: top and both sides, 1.5 mm; body inside it
  {const s=sh([[-72.5,.4],[-71,.4],[-71,143.4],[71,143.4],[71,.4],[72.5,.4],[72.5,145,1.4],[-72.5,145,1.4]].map(([a,b,r])=>[a,b,r||0]));k.put(F(172.5),ex(s,172.2,B,0,.25),0,-64*q,0)}
  k.put(F(172),ex(sh([[-70.8,2,.3],[70.8,2,.3],[70.8,143.3,.3],[-70.8,143.3,.3]]),171,B,0,.3),0,-64*q,0);slab([[.6,0],[172.4,0],[172.4,1.8],[.6,1.8]],-70.8,70.8,B,0,.2);
  for(const x of [10,162])for(const z of [-60,60])scr(Tp(145),[x,z]);for(const f of [L(72.5),R(72.5)])for(const [x,y] of [[8,72],[164.5,72],[34,7.8],[138.5,7.8]])scr(f,[x,y]);
  {const f=F(1),p=[];for(let i=0;i<11;i++){const y=124.6-i*10.04;for(let j=0;j<4;j++){p.push([-61+j*6.45,y],[42+j*6.45,y]);if(j<3)p.push([-57.7+j*6.45,y-5.02],[45.3+j*6.45,y-5.02])}}
   const v=new T.Group;v.userData.mp=f.userData.mp;f.add(v);holes(K,v,p,1.75,.05);at(f,k.frame(24*q,6*q,.5*q,.4*q,.3*q,DK),[-53.5,134]);at(f,rb(23.2,5.2,.3,.2,B2),[-53.5,134])}
  {const u=k.face(CG,'bottom',0,-64*q,0),U=(o,x,z,h=0)=>k.put(u,o,(x-86.5)*q,z*q,h*q);for(const [x,z] of [[10,61],[10,-58.5],[162,61],[162,-58.5],[39,45.5],[108.5,45.5],[39,-14.5],[108.5,-14.5],[49,-47.5],[79,-47.5],[137.5,-56],[152.5,-56]])U(ph(K),x,z,-1.2);
   const g=new T.Group;for(const x of [20,150])for(const z of [-47.5,47.5]){const h=ring(2.3,1.7,.4,S);h.add(cy(1.7,.1,'#010101'));k.put(g,h,(x-86.5)*q,z*q,0)}u.add(g);pt('chole',g,{at:[(20-86.5)*q,47.5*q,0],zoom:12})}
  // rear panel; a(x,y): x as seen from the rear
  const r=Rr(172),a=(x,y)=>[-x,y],P=(id,o,x,y,z,e)=>pt(id,at(r,o,a(x,y),z||0),{zoom:5,...e}),t=(s,x,y,h=2.2,o)=>tx(r,s,a(x,y),h,.12,o),sm=(x,y,rr=2.1,z)=>at(r,ph(K,rr,1.2),a(x,y),z||0),rec=(m='#020303')=>cy(1.65,.7,m);
  P('ether',rj(K),-50.5,127);t('ETHER TRUNK',-50.7,137);P('lan',rj(K),-4.6,127);t('LAN',-4.7,137);for(const x of [-62.7,-38.7,-16.8,7.2])sm(x,131.7);
  {const g=new T.Group;g.add(cy(7,1,DK));at(g,mp(5.9,PIN10,.085,5.4),[0,0],1);P('io',g,-27.8,127);t('I/O',-27.8,137)}
  {const g=new T.Group;g.add(cy(8,1.6,k.mat('#8d9394',{metalness:.7,roughness:.35})));at(g,mp(7,PIN8.map(p=>p.map(v=>v*.62)),.085,5.4),[0,0],1.6);P('comm',g,18.2,127);t('COMM',18.2,137)}
  // fiber socket with its cap hanging on a strap
  {const g=new T.Group;g.add(ex(sh([[-14,12],[-12,14],[12,14],[14,12],[14,-12],[12,-14],[-12,-14],[-14,-12]].reverse()),1.6,DK,0,.3));at(g,ring(12.3,9.8,8,B1),[0,0],1.6);at(g,cy(9.8,.4,'#030404'),[0,0],1.6);at(g,rb(12.9,9.4,3,.5,'#262b2d'),[0,.1],1.8);for(const x of [-3.1,3.2]){at(g,rb(4.6,8,.6,.3,'#0a0c0d'),[x,0],4.7);at(g,bx(3,1.4,.7,'#262b2d'),[x,3.4],4.9);at(g,ring(1.5,.8,.8,k.mat('#d5dadb')),[x,-1.4],5.2)}for(const [x,y] of [[-10.9,11],[11,11],[-10.9,-11]])at(g,ph(K,2.7,1.4),[x,y],1.6);P('opt',g,49.2,122,0,{zoom:6});t('OPT',49.2,140);t('1',45.8,137.5);t('2',52.6,137.5);
   const c=new T.Group,cp=k.group(r,-0,0,0);const s=[[56.6,111],[63.4,110],[68.6,95],[64.6,90]];const st=ex(sh([[59.4,107.6],[63.6,109.6],[68.4,95],[63.8,94]].map(([x,y])=>[x-60.2,y-111]).reverse()),1.4,RB,.6,.3);at(c,st,[0,0],3);at(c,ring(3.5,2,1.4,RB),[0,0],3);at(c,ph(K,2.7,1.6),[0,0],3);at(c,cy(10,8.4,RB),[9.2,-25.5],3);at(c,ring(9.4,8,.5,DK),[9.2,-25.5],11.2);const e=ex(sh([[-1.8,-4],[1.8,-4],[2.2,4],[-2.2,4]],1.6),2,RB,1.6,.4);e.rotation.z=.32;at(c,e,[13.4,-37.2],5);P('cap',c,60.2,111,0,{at:[9.2*q,-25.5*q,12*q],zoom:6})}
  {const g=new T.Group;g.add(k.frame(13.5*q,6.2*q,.8*q,.6*q,.4*q,S));g.add(bx(12.3,5,.3,'#020303'));at(g,bx(10.6,1.8,1,'#c9cfd0'),[0,-.9],.3);for(let i=0;i<4;i++)at(g,bx(1,.2,.9,G0),[-3.6+i*2.4,.15],.4);P('usb',g,-37.8,105);for(const x of [-47.8,-27.8])sm(x,105.5);t('USB',-37.8,111)}
  for(const [id,x,y,s] of [['g121',34,91,'12G OUT 1'],['g122',56,91,'12G OUT 2'],['g31',34,71,'3G OUT 1'],['g32',56,71,'3G OUT 2'],['mon',34,51,'MON'],['gl',56,51,'GL IN / SYNC OUT']]){pt(id,bnc(K,r,a(x,y)),{zoom:5});t(s,x,y+9,s.length>12?1.9:2.1)}
  // fan with wire guard
  {const g=new T.Group,w=k.mat('#aab0b1',{metalness:.85,roughness:.28});g.add(cy(28.9,.15,'#030404'));g.add(ring(29.2,28.6,.4,DK));for(let i=0;i<7;i++){const b=rb(17,10,.3,3.4,'#15191a');b.rotation.z=i*.8976+.35;at(g,b,[Math.cos(i*.8976)*19.6,Math.sin(i*.8976)*19.6],.15)}at(g,cy(14.6,.5,'#1b2021'),[0,0],.15);
   for(const R of [27.4,21.4,15.4,9.6]){const m=k.mesh(new T.TorusGeometry(R*q,.8*q,10,72),w);at(g,m,[0,0],2.4)}
   for(let i=0;i<4;i++){const e=new T.Group;e.rotation.z=Math.PI/4+i*Math.PI/2;for(const s of [-1,1])at(e,rb(32.5,1.5,1.5,.7,w),[(s>0?17.6:21),s*2.9],3.2);const c=new T.Group;c.add(ring(4,2,3,w));at(c,ph(K,4,2.2),[0,0],2.6);at(e,c,[35.36,0],0);c.rotation.z=-e.rotation.z;g.add(e)}P('fan',g,-14,66.5,0,{zoom:9})}
  // power, switches, lights, knob
  P('pled',rec(OFF),-54.7,28.5);t('POWER',-54.7,32.5);
  const tog=(up)=>{const g=new T.Group,b=k.cyl(1.25*q,6*q,S,{top:1.6*q});b.rotation.x=-up*.38;g.add(b);return g};
  {const g=new T.Group;for(const s of [-1,1])at(g,rb(2.5,13,8.5,1,B1),[s*8.75,0]);at(g,bx(15,13,.4,B1),[0,0]);at(g,ring(2.4,1.7,1.2,S),[0,-.2],.4);const l=tog(1);l.scale.z=1.15;at(g,l,[0,-.2],.6);P('power',g,-54.7,18,0,{zoom:4})}
  const slot=()=>{const g=new T.Group;g.add(rb(4.1,8,.3,2,'#020303'));return g};
  {const g=slot();at(g,tog(1),[0,.4],.2);P('cam',g,-36.8,18);t('CAM',-36.8,24);t('BAR',-36.8,12)}{const g=slot();at(g,tog(0),[0,0],.2);P('awb',g,-24.8,18);t('AWB',-24.8,24);t('ABB',-24.8,12);at(r,bx(3.9,.35,.08,INK),a(-20.8,18),.05);P('aled',rec(OFF),-17.3,18)}
  P('wled',rec(OFF),-7.3,18);t('WARNING',-7.3,24);{const g=k.knob(6.5*q,11*q,{n:12,mark:0,m:'#24282a'});pt('menu',at(r,g,a(6.2,18)),{turn:1,press:1,zoom:5});t('MENU',6.2,27)}
  {const g=new T.Group;g.add(rb(26.1,26.1,1.6,1.6,DK));at(g,ring(9.5,7.6,10.4,k.mat('#23282a',{metalness:.5,roughness:.45})),[0,0],1.4);at(g,cy(7.6,1,'#0b0d0e'),[0,0],1.6);for(const [x,y] of [[-3.3,1.9],[3.2,1.9],[0,-3.7]])at(g,cy(.9,6,k.mat(G0,{metalness:.8,roughness:.3})),[x,y],2.4);for(const x of [-10.3,10.2])for(const y of [-10.3,10.3])at(g,ph(K,2.7,1.4),[x,y],1.6);P('dc',g,37,20,0,{zoom:5});t('DC IN 28V',37,35)}
  {const g=new T.Group;g.add(ring(2.8,2,.9,S));g.add(cy(1.95,.5,'#111415'));P('brk',g,58.2,22);t('BREAKER',58.2,27)}}
};
