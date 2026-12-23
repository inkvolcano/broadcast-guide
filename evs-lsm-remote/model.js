/* EVS LSM Remote. Outside sizes in mm: the drawing on page 8 of EVS's XT-VIA technical reference 21.3 (211 wide, 262 deep, 152 high).
   Side profile from that drawing. Places of keys, display, lever and jog dial: EVS's photo on page 1 of the MulticamLSM operation manual 21.3,
   measured with a camera fitted to the outside sizes (fits within 2 to 3 mm). Look: the same photo.
   x = mm from the left side, s = mm up the slope: of the key panel from its front edge, of the display panel from the bend. */
window.LSMmodel=k=>{
 const T=k.T,u=.0314,A=Math.atan(36.5/187.1),FL=-2.1,W=211,D=262;
 const root=k.group(null,0,FL,0),blue=k.mat('#2b2a2a',{roughness:.75,metalness:.05,envMapIntensity:.2}),side=k.mat('#282727',{roughness:.75,metalness:.05,envMapIntensity:.2}),black=k.mat('#050505',{roughness:1,metalness:0,envMapIntensity:0});
 const Z=d=>(D/2-d)*u,ln=(d,z=0)=>62+d*36.5/187.1-z;
 const slab=(w,m,x,pts)=>{const p=k.plate(pts.map(([d,h])=>[-Z(d),h*u]),w*u,m,.012);p.rotation.y=Math.PI/2;return k.put(root,p,(x-W/2)*u,0,0)};
 const arc=(cx,cy,r,a,b,n=6)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
 const Q=[187.1,98.5],deg=A*180/Math.PI,back=[[238.6,0],[244,12],[251,36],[255.5,58],[257,74]];
 const prof=[[2,0],...back,[257.6,149],[256,151.4],[252,151.8],[242,150],[238.7,147.5],[Q[0]+2,Q[1]+2.4],[Q[0]-3,Q[1]-.4],...arc(5,ln(5,5),5,90+deg,180),[0,2]];
 k.part('case',slab(5,side,0,prof),{zoom:16});slab(5,side,W-5,prof);
 const G=1.8;slab(W-10,blue,5,[[2.5,2],...back.map(([d,h])=>[d-2.5,h+2]),[254.5,146],[250,149.5],[241.5,148.2],[238.7,146],[Q[0]+1.3,Q[1]-1.2],[Q[0]-1,Q[1]-2.2],...arc(7,ln(7,6.6),5,90+deg,180)]);
 const screw=(p,x,y,c='#35373a')=>{const g=new T.Group;g.add(k.cyl(3.4*u,.01,k.mat('#242528',{roughness:.5}),{seg:28}));k.put(g,k.ring(3.3*u,2*u,.012,c),0,0,.002);k.put(g,k.cyl(1.4*u,.012,'#000000',{seg:6}),0,0,.006);return k.put(p,g,x,y,.004)};
 for(const s of [-1,1])for(const [d,h] of [[9,52.9],[9,6.9],[248,103.8]]){const f=k.face(root,s<0?'front':'rear',s*W/2*u,h*u,Z(d));screw(f,0,0,'#8b8c8d')}
 for(const x of [7.5,W-7.5])screw(k.face(root,'left',(x-W/2)*u,22.2*u,Z(2.5)+.008),0,0,'#4b4c4f');
 /* panel: x to the right, y up the slope, z out */
 const deck=k.group(root,-W/2*u,ln(0)*u,Z(0));deck.rotation.x=-Math.PI/2+A;
 /* the layout was taken from the LSM-GO drawing and moved to the places measured in the photo: 2 mm to the right, 9 mm down */
 const at=(m,x,s,z=0)=>k.put(deck,m,(x+2.1)*u,(s-9)*u,(z-G)*u+.012);
 const B=Math.atan(53.1/51.6),up=k.group(root,-W/2*u,Q[1]*u,Z(Q[0]));up.rotation.x=-Math.PI/2+B;const on=(m,x,s,z=0)=>k.put(up,m,x*u,s*u,(z-G)*u+.02),NU=[0,.42,.9];
 const NV=[0,-.3,.95],P={az:0,n:NV};
 const white='#eef2f6',prt=(t,x,s,h=.085)=>at(k.text(t,{h:h*1.15,color:'#ffffff'}),x,s,.6);
 /* blocks that get narrower to the top */
 const tap=(w,h,d,r,t,m)=>{const b=k.plate((()=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=5;i++){const q=(a+i*18)*Math.PI/180;p.push([x*(w/2-r)+Math.cos(q)*r,y*(h/2-r)+Math.sin(q)*r])}});return p})(),d,m,.012);b.traverse(e=>{if(!e.isMesh)return;const q=e.geometry.attributes.position;for(let i=0;i<q.count;i++){const f=1-t*Math.max(0,q.getZ(i))/d;q.setXY(i,q.getX(i)*f,q.getY(i)*f)}e.geometry.computeVertexNormals()});return b};
 const lights=[],fit=(t,h,mx,c)=>{const m=k.text(t,{h,color:c}),g=m.geometry||m.children[0].geometry;g.computeBoundingBox();const w=(g.boundingBox.max.x-g.boundingBox.min.x)*m.scale.x;if(w>mx)m.scale.x*=mx/w;return m};
 const small=(id,i,dark,t)=>{const g=new T.Group,x=10.1+i*13.52+5.65,m=k.mat(dark?'#0d0e10':'#5c6168',{roughness:.5,metalness:.05,envMapIntensity:.25});g.add(k.rbox(13*u,14*u,.012,.01,black,0));k.put(g,tap(11.2*u,10.6*u,7.6*u,.03,.14,m),0,0,.01);
  const led=k.cyl(.034,.012,k.mat('#2f3338',{roughness:.3}),{seg:20});k.put(g,led,0,0,7.6*u+.018);k.part(id,at(g,x,186.8,.05),{press:1,...P});if(t)prt(t,x,177.2,.08);return[g,x]};
 [['menu','MENU'],['shift','SHIFT']].forEach(([id,t],i)=>small(id,i,0,t));
 for(let i=0;i<10;i++){const [g,x]=small('fkeys',i+2,1);if(i==1)k.put(g,k.cyl(.036,.012,k.mat('#25d84a',{emissive:'#25d84a',emissiveIntensity:.8}),{seg:20}),0,0,7.6*u+.022)}
 [['clear','CLEAR'],['enter','ENTER']].forEach(([id,t],i)=>small(id,i+12,0,t));
 const big=(id,x,s,up,lo,lit)=>{const g=new T.Group,mk=red=>{const b=new T.Group;b.add(tap(14.3*u,17*u,3.3*u,.03,.03,k.mat(red?'#c01c3c':'#c8ced6',{roughness:.3,envMapIntensity:.3,...(red?{emissive:'#c8203f',emissiveIntensity:.35}:{})})));k.put(b,tap(14*u,16.6*u,1.5*u,.05,.12,k.mat(red?'#d83a5a':'#e3e7ec',{roughness:.2,envMapIntensity:.35,...(red?{emissive:'#d8304f',emissiveIntensity:.3}:{})})),0,0,3.3*u);k.put(b,k.rbox(11.4*u,13.4*u,.008,.03,k.mat(red?'#e0607a':'#f4f6f8',{roughness:.5,metalness:0,envMapIntensity:.2,...(red?{emissive:'#d8304f',emissiveIntensity:.25}:{})}),0),0,0,4.8*u+.012);return b};
  const a=mk(0),r=mk(1);g.add(a);g.add(r);lights.push([lit,a,r]);
  k.put(g,fit(up,.115,12*u,'#15171a'),0,3.3*u,4.8*u+.03);k.put(g,fit(lo,.115,12*u,'#15171a'),0,-3.4*u,4.8*u+.03);for(let i=0;i<9;i++)k.put(g,k.box(.8*u,.008,.004,'#15171a'),(i-4)*1.25*u,0,4.8*u+.03);
  g.children.forEach(e=>e.position.z+=.01);return k.part(id,at(g,x,s),{press:1,...P})};
 const slot=(w,h,x,s)=>at(k.rbox(w*u,h*u,.01,.01,black,0),x,s,.02);
 slot(62.5,19,44.6,164.8);for(let i=0;i<4;i++)big('soft'+'abcd'[i],22+i*15.05,164.8,'ABCD'[i]+"'",'ABCD'[i],i);
 [['play',138.5,164.8,'Network','PLAY'],['lastcue',162.3,164.8,'Goto TC','Last Cue'],['mark',185.8,164.8,'Fast Jog','Mark'],['record',150.4,140.6,'Return','RECORD','rec'],['prvctl',173.8,140.6,'Page','PRV CTL']].forEach(a=>{slot(16,19,a[1],a[2]);big(...a)});
 slot(16.4,87.5,90.4,97.8);[['plst','Loop','PLST'],['browse','Insert','Browse'],['in','Goto IN','IN'],['out','Goto OUT','OUT'],['take','Lever','TAKE']].forEach(([id,a,b],i)=>big(id,90.4,132-i*17.1,a,b));
 /* display, on its own steeper panel */
 {const g=new T.Group;g.add(k.frame(134*u,40.5*u,.012,.02,.03,k.mat('#0c0c0d',{roughness:.7})));g.add(k.rbox(132.6*u,39*u,.006,.01,k.mat('#4f9fd0',{roughness:.5,metalness:0,envMapIntensity:.15}),0));
  k.put(g,k.screen(131*u,131*u*64/240,1440,(c,w,h,st)=>{const S=st.lcd||LCD.init();lights.forEach(([n,a,r])=>{const y=n=='rec'?!['pledit','pledit2','plplay','vbase','repl','tl','tl2','tlspeed','tldel','tlext'].includes(S.scr):typeof n=='number'&&S.scr=='prv'&&!S.sec&&S.cam==n;r.visible=y;a.visible=!y});c.save();c.scale(w/240,h/64);LCD.draw(c,S,{bg:'#62b4e6',ink:'#173a86'});c.restore()}),0,0,.012);k.part('lcd',on(g,106.2,37,.2),{zoom:11,az:0,n:NU})}
 const lab=(t,x,s,h)=>on(k.text(t,{h:h*1.15,color:'#ffffff'}),x,s,.5);
 for(let i=0;i<4;i++){const x=[56.9,89,121.2,153.7][i];on(k.box(26*u,.6*u,.006,white),x,15.2,.2);lab('ABCD'[i],x,12.1,.075)}
 for(let i=0;i<10;i++)lab('F'+(i+1),44.9+i*13.3,5.3,.13);
 for(const x of [31.4,179.3]){lab('SHIFT',x,26,.085);on(k.box(9.4*u,.45*u,.006,white),x,23.4,.2)}
 for(const [x,s] of [[17.3,63.5],[17.3,10.3],[194.2,63.5],[194.2,10.3]])screw(up,x*u,s*u,'#c9cacb').position.z=(-G)*u+.024;
 {const g=new T.Group;g.add(k.plate([[-15.6,-4.9],[14.4,-4.9],[15.6,4.9],[-14.4,4.9]].map(p=>p.map(v=>v*u)),.008,k.mat('#b5230c',{roughness:.7,metalness:0,envMapIntensity:.1}),.01));k.put(g,fit('LSM',.25,24*u,'#ffffff'),0,0,.03);on(g,157.2,63,.2)}
 /* pale panel around the middle keys and the jog dial, screws, dots */
 const dk=(m,x,s,z=.2)=>k.put(deck,m,x*u,s*u,(z-G)*u+.012),pale=k.mat('#b9bebe',{roughness:.7,metalness:0,envMapIntensity:.15});
 {const c=(x,y,r,a)=>arc(x,y,r,a,a+90,6),pt=[...c(79,36.5,4,180),...c(197,36.5,4,270),...c(197,114.5,4,0),...arc(111.5,122.5,4,270,180,6),...c(103,138.5,4,0),...c(79,138.5,4,90)];dk(k.plate(pt.map(p=>p.map(v=>v*u)),.008,pale,0),0,0,.02)}
 for(const x of [7.6,W-7.6])screw(deck,x*u,130.6*u).position.z=(-G)*u+.016;
 for(let c=0;c<3;c++)for(let i=0;i<23;i++)dk(k.cyl((.75+.75*i/22)*u,.006,k.mat('#e6e9ea',{roughness:.7}),{seg:14}),58.2+c*4.3,33.4+i*3.34,.05);
 /* lever: slot, arm and round metal grip, standing at the top as in the photo */
 {dk(k.rbox(5.4*u,77*u,.01,.01,black,0),50.4,68,.05);
  const g=new T.Group,al=k.mat('#c3c7ca',{metalness:.95,roughness:.2}),L=66,q=.56,t=new T.Group;
  const arm=k.plate([[-6,0],[7,0],[5,L],[-5,L]].map(p=>p.map(v=>v*u)),3.6*u,k.mat('#1b2126',{roughness:.5}),.01),h=new T.Group;arm.position.z=-1.8*u;h.add(arm);h.rotation.set(Math.PI/2,Math.PI/2,0);t.add(h);
  const z=L*u;for(const s of [-1,1]){const c=k.cyl(10*u,20.5*u,al,{seg:48});c.rotation.y=Math.PI/2;c.position.set((s<0?-22.8:2.3)*u,0,z);t.add(c);const e=k.cyl(8.6*u,1*u,al,{seg:48});e.rotation.y=Math.PI/2;e.position.set((s<0?-23.8:22.8)*u,0,z);t.add(e)}
  const m=k.cyl(9.6*u,4.6*u,'#15181b',{seg:40});m.rotation.y=Math.PI/2;m.position.set(-2.3*u,0,z);t.add(m);t.rotation.x=-q;g.add(t);k.part('lever',dk(g,50.4,84,-29),{zoom:10,...P})}
 /* jog dial */
 {const jx=161,js=83.3;at(k.cyl(33.6*u,3*u,k.mat('#15171a',{roughness:.8,envMapIntensity:.2}),{seg:72}),jx,js,0);
  const g=new T.Group,rim=k.mat('#2b3742',{roughness:.55,envMapIntensity:.3,metalness:.15});g.add(k.cyl(29.6*u,19.4*u,rim,{seg:80}));const ge=new T.BoxGeometry(.028,.028,13*u),im=new T.InstancedMesh(ge,rim,140),b=new T.Object3D;for(let i=0;i<140;i++){const a=i/140*Math.PI*2;b.position.set(Math.cos(a)*29.7*u,Math.sin(a)*29.7*u,8.5*u);b.rotation.set(0,0,a+.78);b.updateMatrix();im.setMatrixAt(i,b.matrix)}g.add(im);
  k.put(g,k.ring(29.4*u,27*u,.02,k.mat('#364350',{roughness:.5,envMapIntensity:.3})),0,0,19.4*u);k.put(g,k.cyl(27*u,.016,k.mat('#141618',{roughness:.95,envMapIntensity:.2}),{seg:72}),0,0,19.4*u);
  const c=[15*u,11.8*u];k.put(g,k.cyl(7.3*u,.006,k.mat('#0b0c0d',{roughness:1,metalness:0,envMapIntensity:0}),{seg:40}),...c,19.4*u+.016);k.put(g,k.ring(7.7*u,7.2*u,.008,'#3a3f45'),...c,19.4*u+.016);
  k.part('jog',at(g,jx,js,1.5),{turn:1,zoom:10,...P})}
};
