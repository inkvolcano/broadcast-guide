/* EVS LSM-VIA remote (EVS hardware name RCU-VIA). All sizes in mm come from EVS's hardware manual TR-RCU-VIA (2024-08-21):
   the dimension table on page 7 (213 wide, 291 deep, 240 high when open) and the drawings on pages 5, 7 and 8, measured to scale.
   Look of keys, displays and jog dial: EVS's product photos. d = distance from the back edge, h = height above the base, x = from the middle. */
window.LSMmodel=k=>{
 const T=k.T,u=.0314,A=.1941,FL=-2.2,W=205;
 const root=k.group(null,0,FL,0),tex=k.mat('#0b0c0d',{roughness:.7,metalness:.1,envMapIntensity:.15}),side=k.mat('#070809',{roughness:.6,metalness:.1,envMapIntensity:.2}),hin=k.mat('#0b0c0d',{roughness:.6,metalness:.1,envMapIntensity:.25}),glass=k.mat('#020303',{roughness:.12,metalness:.2,envMapIntensity:.4});
 const usba=()=>{const g=new T.Group;g.add(k.frame(13.1*u,5.8*u,.02,.01,.05,k.mat('#a4abad',{metalness:.8,roughness:.3})));g.add(k.rbox(12.2*u,4.9*u,.01,.01,'#000000',0));k.put(g,k.box(10.5*u,1.6*u,.03,'#e4e6e6'),0,1*u,.012);return g};
 /* rounded block without double corner points, which the bevel of small keys cannot take */
 const rb=(w,h,d,r,m,b)=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=6;i++){const t=(a+i*15)*Math.PI/180;p.push([x*(w/2-r)+Math.cos(t)*r,y*(h/2-r)+Math.sin(t)*r])}});return k.plate(p,d,m,b)};
 const Z=d=>(d-145.5)*u;
 /* deck: x sideways, y up the slope, z out of the panel; origin at the back edge */
 const deck=k.group(root,0,89.27*u,Z(0));deck.rotation.x=-Math.PI/2+A;
 const at=(o,x,d,z=0)=>k.put(deck,o,x*u,-d/Math.cos(A)*u,z);
 const top=[[3.4,86.7],[8.5,87.6],[251.7,39.8],[262.3,36],[272.8,27.9],[288.9,11.4],[291,6.3],[288.9,1.7],[284.7,0]];
 const back=[[26.6,0],[12.7,15.7],[4.2,36.8],[.8,62],[0,81.2]];
 const slab=(w,m,x,pts,dy=0)=>{const o=k.plate(pts.map(([d,h])=>[-Z(d),(h+(h>3?dy:0))*u]),w*u,m,.012);o.rotation.y=Math.PI/2;return k.put(root,o,x*u,0,0)};
 /* the connector panel sits 26.6 mm in from the back, under an overhang */
 slab(W-16,tex,-(W-16)/2,[[.8,62],[0,81.2],...top,[26.6,0],[26.6,41.5],[3.6,41.5]]);
 for(const s of [-1,1])slab(8,tex,s<0?-W/2:W/2-8,[...back,...top]);
 k.part('body',slab(4,side,-W/2-4,[...back,...top],1.2));slab(4,side,W/2,[...back,...top],1.2);
 for(const x of [-88.5,88.5])for(const d of [40.6,250]){const f=k.cyl(10.8*u,5.5*u,'#1b1c1d',{seg:32});f.rotation.x=Math.PI/2;k.put(root,f,x*u,0,Z(d))}
 /* charging socket in the left side */
 {const F=k.face(root,'front',-(W/2+4.1)*u,56*u,Z(40)),g=new T.Group;g.add(k.frame(20*u,27*u,.05,.03,.02,side));g.add(k.rbox(17*u,24*u,.012,.02,'#000000',0));const p=usba();p.rotation.z=Math.PI/2;k.put(g,p,0,0,.01);k.part('usbside',k.put(F,g,0,0,0),{zoom:8})}

 /* rear panel: x is mirrored when you look at the back */
 {const R=k.face(root,'right',0,0,Z(26.6)-.004),q=(id,o,x,h,z)=>k.part(id,k.put(R,o,-x*u,h*u,0),{zoom:z||8});
  const mt=k.mat('#9fa5a7',{metalness:.8,roughness:.3});
  {const g=new T.Group;g.add(k.plate([[-22,0],[-13.5,16.5],[13.5,16.5],[22,0],[13.5,-16.5],[-13.5,-16.5]].map(p=>p.map(v=>v*u)),.05,'#101112',.01));for(const s of [-1,1])k.put(g,k.cyl(2.3*u,.02,mt),s*18*u,0,.05);k.put(R,g,-71.5*u,23.7*u,0)}
  {const g=new T.Group;g.add(k.rbox(27*u,12.6*u,.03,.02,'#050505',.005));const r=k.rbox(23*u,9.5*u,.07,.03,'#17181a',.01);r.rotation.y=.12;k.put(g,r,0,0,.03);k.put(g,k.text('I',{h:.1,color:'#e9ebeb'}),-6*u,0,.125);k.put(g,k.text('O',{h:.1,color:'#e9ebeb'}),6*u,0,.115);const o=g;o.position.z=0;q('power',o,70.8,33.3)}
  {const g=new T.Group;g.add(k.plate([[-12.5,8.5],[12.5,8.5],[12.5,-3.5],[7.5,-8.5],[-7.5,-8.5],[-12.5,-3.5]].map(p=>p.map(v=>v*u)),.02,'#000000',.004));for(const [x,y] of [[-6.6,3],[6.6,3],[0,-1.2]])k.put(g,k.box(2.6*u,7*u,.14,k.mat('#c9c2a6',{metalness:.8,roughness:.3})),x*u,y*u,.08);k.part('iec',k.put(R,g,-71.2*u,17*u,.055),{zoom:8})}
  {const g=new T.Group;g.add(k.cyl(4.6*u,.09,mt,{seg:32}));k.put(g,k.cyl(2*u,.012,'#0c0d0e',{seg:6}),0,0,.09);q('ground',g,38,34.8,7)}
  for(const x of [34.6,17]){const g=new T.Group;g.add(k.frame(14.5*u,17*u,.03,.02,.06,mt));for(const s of [-1,1])k.put(g,usba(),0,s*4.1*u,.0);q('usb',g,x,17.9)}
  {const g=new T.Group;g.add(k.ring(10.8*u,8*u,.09,mt));g.add(k.cyl(8*u,.02,'#050505'));k.put(g,k.box(11.6*u,8.5*u,.012,'#000000'),0,-1*u,.02);for(let i=0;i<8;i++)k.put(g,k.box(.4*u,3*u,.01,k.mat('#d9b45a',{metalness:.8,roughness:.3})),(i-3.5)*1.1*u,1.4*u,.03);k.put(g,k.rbox(10*u,5*u,.08,.06,'#33373a',.01),0,14*u,0);for(const [x,y] of [[9.6,10.2],[-10.3,-10]])k.put(g,k.cyl(2.6*u,.03,mt),x*u,y*u,0);q('lan',g,-7.3,22.6)}
  {const g=new T.Group;g.add(k.frame(16*u,7*u,.03,.03,.03,mt));g.add(k.rbox(14.6*u,5.6*u,.012,.02,'#000000',0));k.put(g,k.box(11*u,1.3*u,.03,'#26292b'),0,0,.01);q('hdmi',g,-54.5,13.1,7)}
  {const g=new T.Group;g.add(k.ring(3.8*u,2*u,.06,mt));g.add(k.cyl(2*u,.012,'#000000'));q('phones',g,-72.3,13.5,7)}
  {const g=new T.Group;g.add(k.ring(2.1*u,1.4*u,.02,mt));g.add(k.cyl(1.4*u,.012,'#0b0b0b'));q('reset',g,-84.7,14.2,7)}}
 /* underside */
 {const B=k.face(root,'bottom',0,0,Z(107.5)),g=new T.Group;g.add(k.ring(3.4*u,1.7*u,.012,'#6b7072'));g.add(k.cyl(1.7*u,.01,'#000000'));k.part('factory',k.put(B,g,-36.9*u,0,.004),{zoom:8});
  ['RECOVERY','RESET'].forEach((t,i)=>{const o=k.text(t,{h:.1,color:'#c9cccd'});o.rotation.z=Math.PI;k.put(B,o,-55*u,(i?.06:-.06),.006)})}

 /* keys: clear cap over a white body */
 const LIT={r:'#a80010',g:'#008a2c',b:'#0a4fc0'};
 const key=(w,h,o={})=>{const g=new T.Group,c=o.lit?LIT[o.lit]:'#a9adad';w*=u;h*=u;const cap=k.mat(c,{roughness:.35,metalness:0,envMapIntensity:o.lit?.05:.25,...(o.lit?{emissive:c,emissiveIntensity:.3}:{})});
  g.add(rb(w,h,.08,.05,k.mat('#5d6162',{roughness:.35}),.015));k.put(g,rb(w*.95,h*.95,.12,.08,cap,.035),0,0,.075);k.put(g,rb(w*.76,h*.76,.012,.07,k.mat(o.lit?c:'#c6c9c8',{roughness:.5,metalness:0,envMapIntensity:o.lit?.05:.3}),.004),0,0,.196);
  if(o.dot)k.put(g,k.cyl(.02,.012,'#6a6e70'),0,0,.205);if(o.t)k.put(g,k.text(o.t,{h:o.th||.12,color:'#1b1d1f'}),o.tx||0,o.ty||0,.216);return g};
 /* keys whose light follows the mode: red when you control that output (manual pages 22 to 25) */
 const lights=[],duo=(w,h,o)=>{const g=new T.Group,a=key(w,h,{...o,lit:'r'}),b=key(w,h,{...o,lit:o.dual=='clip'?'g':''});g.add(a);g.add(b);lights.push([o.dual,a,b]);return g};
 const add=(id,x,d,w,h,o={})=>k.part(id,at(o.dual?duo(w,h,o):key(w,h,o),x,d),{press:1,az:0,n:[0,-.35,.94]}),prt=(t,x,d)=>at(k.text(t,{h:.1,color:'#eef0f0'}),x,d,.004);
 const SX=[-88.7,-69.7,-50.8,-31.8,-12.8,12.7,31.8,50.8,69.7,88.5];
 [['menu',0,'MENU'],['shift',1,'SHIFT'],['clear',8,'CLEAR'],['enter',9,'ENTER']].forEach(([id,i,t])=>{add(id,SX[i],26.8,13.8,13.8,{dot:1});prt(t,SX[i],37.4)});
 for(let i=0;i<6;i++)add('shortcut',-42+i*16.7,26.8,16.2,16.2,{});
 SX.forEach((x,i)=>add('fkeys',x,57.4,13.8,13.8,{t:'F'+(i+1),...(i?{}:{dual:'clip'}),lit:i==1?'g':''}));
 for(let i=0;i<5;i++)add(['pgmspeed','varmax','meta','aux','searchtc'][i],-84.4+i*16.75,79.8,16.2,16.2,{dot:i==2});
 for(let i=0;i<5;i++)add(['cama','camb','camc','camd','came'][i],-84.4+i*16.75,127.8,16.2,16.2,{dot:i==2,t:'ABCDE'[i],th:.09,tx:.12,ty:-.1,dual:i<3?'PGM'+(i+1):''});
 ['play','shotbox','gototc','mark'].forEach((id,i)=>add(id,17.3+i*22.25,107.8,16.2,16.2));
 ['ee','pgm','prv'].forEach((id,i)=>add(id,28.4+i*22.2,127.8,16.2,16.2,{dot:!i,...(i?{dual:['','PGM','PRV'][i]}:{lit:'r'})}));
 ['plst','insert','in','out','take'].forEach((id,i)=>add(id,-13.6,164.2+i*16.45,16.2,16.2,{dot:i==2}));

 /* label displays: the text comes from the simulator state */
 const lab=(g,x,y,w,h,t,on)=>{g.strokeStyle='#e8c21c';g.lineWidth=2;if(on){g.fillStyle='#ffd21f';g.fillRect(x,y,w,h)}g.strokeRect(x,y,w,h);if(t){g.fillStyle=on?'#111':'#ffd21f';g.font=`600 ${h*.74}px Barlow,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+w/2,y+h/2+1,w-6)}};
 const oled=(id,x,d,w,h,px,draw)=>{const g=new T.Group;g.add(k.rbox(w*u,h*u,.02,.03,k.mat('#1a1c1e',{roughness:.4}),.006));k.put(g,k.screen((w-2)*u,(h-2)*u,px,(c,W,H,st)=>{c.fillStyle='#050505';c.fillRect(0,0,W,H);draw(c,W,H,LSM.lab(st.lsm||LSM.init()))}),0,0,.023);return k.part(id,at(g,x,d,0),{zoom:7,az:0,n:[0,-.35,.94]})};
 oled('oledl',-50.8,101.4,79.2,21.2,1000,(c,W,H,L)=>{lights.forEach(([n,a,b])=>{a.visible=n=='clip'?L.clip:L.on.includes(n);b.visible=!a.visible});const cw=W/5;for(let i=0;i<5;i++){const x=i*cw+8,w=cw-16,h=H*.21;[.03,.24,.53,.74].forEach((y,r)=>lab(c,x,H*y,w,h,L.l[r][i],r==3&&L.on.includes(L.l[3][i])))}});
 oled('oledr',50.6,85.9,79.2,21.2,1000,(c,W,H,L)=>{const w=W*.19,h=H*.21;for(let i=0;i<4;i++){const x=W*(.01+i*.263);lab(c,x,H*.03,w,h,L.r[0][i]);lab(c,x,H*.24,w,h,L.r[1][i])}for(let i=0;i<3;i++){const x=W*(.142+i*.263);lab(c,x,H*.53,w,h,L.r[2][i]);lab(c,x,H*.74,w,h,L.r[3][i],L.on.includes(L.r[3][i]))}});
 oled('oledv',-38.8,196.7,21.3,79,300,(c,W,H,L)=>{for(let i=0;i<5;i++){const h=H*.05,y=H*(.035+i*.2085);lab(c,W*.12,y,W*.8,h,L.v[0][i]);lab(c,W*.12,y+h,W*.8,h,L.v[1][i],L.on.includes(L.v[1][i]))}});

 /* lever: arm from the slot to a round metal grip, at the front end of its travel as in the drawings */
 {at(k.rbox(6.4*u,74.5*u,.012,.02,k.mat('#000000',{roughness:1,metalness:0,envMapIntensity:0}),0),-61.8,200.5,.002);
  const g=new T.Group,al=k.mat('#b9bdbf',{metalness:.95,roughness:.2}),d0=214,L=Math.hypot(258.9-d0,68-42),q=Math.atan2(68-42,258.9-d0);
  const arm=k.plate([[0,-6],[L,-4.5],[L,4.5],[0,6]].map(p=>p.map(v=>v*u)),4*u,k.mat('#0b0c0d',{roughness:.45}),.01);
  const tilt=new T.Group;arm.rotation.y=-Math.PI/2;arm.position.x=2*u;tilt.add(arm);
  for(const s of [-1,1]){const c=k.cyl(8*u,21.3*u,al,{seg:48});c.rotation.y=Math.PI/2;c.position.set((s<0?-23.9:2.6)*u,0,L*u);tilt.add(c)}const m=k.cyl(7*u,5.2*u,'#08090a',{seg:40});m.rotation.y=Math.PI/2;m.position.set(-2.6*u,0,L*u);tilt.add(m);tilt.rotation.x=-q;g.add(tilt);
  k.part('lever',k.put(root,g,-61.8*u,42*u,Z(d0)),{zoom:9,az:0,n:[0,.85,.53]})}
 /* jog: flange, knurled rim, soft top with a finger dimple */
 {const g=new T.Group,f=k.cyl(33.4*u,2.6*u,k.mat('#101112',{roughness:.7,envMapIntensity:.3}),{seg:72});at(f,50.6,191.5,0);const rim=k.mat('#2b2f30',{roughness:.5,envMapIntensity:.3,metalness:.3});g.add(k.cyl(30*u,14*u,rim,{seg:72}));const ge=new T.BoxGeometry(.03,.03,10*u),im=new T.InstancedMesh(ge,rim,120),o=new T.Object3D;for(let i=0;i<120;i++){const a=i/120*Math.PI*2;o.position.set(Math.cos(a)*30*u,Math.sin(a)*30*u,7*u);o.rotation.set(0,0,a+.78);o.updateMatrix();im.setMatrixAt(i,o.matrix)}g.add(im);
  k.put(g,k.ring(29.7*u,27*u,.025,k.mat('#3b4041',{roughness:.45,envMapIntensity:.3})),0,0,14*u);k.put(g,k.cyl(27*u,.018,k.mat('#151617',{roughness:.9,envMapIntensity:.3}),{seg:64}),0,0,14*u);
  const dm=k.cyl(7*u,.006,k.mat('#000000',{roughness:1,metalness:0,envMapIntensity:0}),{seg:40});k.put(g,dm,11.5*u,-12*u,14*u+.018);k.put(g,k.ring(7.8*u,7*u,.01,'#2a2d2e'),11.5*u,-12*u,14*u+.018);
  k.part('jog',at(g,50.6,191.5,2.6*u),{turn:1,zoom:9,az:0,n:[0,-.35,.94]})}
 /* name strip on the nose */
 {const g=k.group(root,-76*u,20.5*u,Z(280.6));g.rotation.x=-.79;g.add(k.rbox(48*u,11.5*u,.012,.01,k.mat('#b00808',{roughness:.8,metalness:0,envMapIntensity:.05}),.002));k.put(g,k.text('LSM-VIA',{h:.17,color:'#ffffff'}),-6*u,0,.018)}

 /* hinge and touchscreen, 14 degrees back as in EVS's drawing of the open remote */
 for(const s of [-1,1]){k.put(root,k.rbox(66.9*u,15.5*u,12.7*u,.04,hin,.02),s*50.6*u,75.4*u,Z(-12.7));k.put(root,k.cyl(4*u,.04,'#6b7072',{seg:24}),s*48*u,72*u,Z(-12.7)-.04);const c=k.cyl(6.4*u,66*u,hin,{seg:32});c.rotation.y=Math.PI/2;k.put(root,c,(s*50.6-33)*u,88.4*u,Z(-7.6))}
 const lid=k.group(root,0,88.4*u,Z(-7.6));lid.rotation.x=-.2445;const LW=213,LH=150,mid=(7+LH/2)*u;
 for(const [x,w] of [[-95.5,22],[0,33.5],[95.5,22]]){const c=k.cyl(7*u,w*u,tex,{seg:32});c.rotation.y=Math.PI/2;k.put(lid,c,(x-w/2)*u,0,0);k.put(lid,k.box(w*u,12*u,8*u,tex),x*u,5*u,-3*u)}
 k.put(lid,k.rbox(LW*u,LH*u,24.4*u,.1,tex,.05),0,mid,-24*u);k.put(lid,k.frame(LW*u,LH*u,4*u,.1,4*u,tex),0,mid,0);
 k.put(lid,k.plate([[-60,0],[60,0],[56,2.5],[-56,2.5]].map(p=>p.map(v=>v*u)),3*u,tex,.01),0,mid+(LH/2-1)*u,1.5*u);
 for(const s of [-1,1])k.put(lid,k.rbox(2.6*u,8*u,.03,.04,'#1c1e20',.01),s*(LW/2-3.2)*u,mid+(LH/2-7)*u,4.3*u);
 const cy=mid+(LH/2-72)*u;k.put(lid,k.rbox(190*u,119*u,.03,.14,glass,.01),0,cy,.02);
 const sg=new T.Group;sg.add(k.rbox(154.4*u,93*u,.012,.02,'#000000',0));k.put(sg,k.screen(153.2*u,92*u,1472,(c,W,H,st)=>{c.save();c.scale(W/LSM.W,H/LSM.H);LSM.draw(c,st.lsm||LSM.init());c.restore()}),0,0,.016);k.part('touch',k.put(lid,sg,0,cy+3*u,.052),{zoom:12});
};
