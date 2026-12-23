/* EVS LSM-GO remote. Outside sizes in mm: the drawing on page 6 of EVS's XT-GO technical reference 21.3 (206.85 wide, 279.1 deep, 61.6 high in front, 113.6 at the back).
   The places of keys, display, slot and jog dial were measured from that same drawing. Look: the photo on the cover of the LSM-GO operation manual 21.3.
   x = mm from the left side, s = mm up the slope from the front edge. The XSense guide uses this file too: EVS gives both remotes the same sizes. */
window.GOmodel=(k,o={})=>{
 const T=k.T,u=.0314,A=Math.atan(52/279.1),FL=-2.1,W=206.85,D=279.1,xs=!!o.xsense;
 const root=k.group(null,0,FL,0),blue=k.mat(xs?'#10213a':'#34496e',{roughness:.6,metalness:.1,envMapIntensity:.25}),side=k.mat(xs?'#1f2937':'#121314',{roughness:.65,metalness:.1,envMapIntensity:.2}),black=k.mat('#050505',{roughness:1,metalness:0,envMapIntensity:0});
 const Z=d=>(D/2-d)*u,ln=(d,z=0)=>61.6+d*52/D-z;
 const slab=(w,m,x,pts)=>{const p=k.plate(pts.map(([d,h])=>[-Z(d),h*u]),w*u,m,.012);p.rotation.y=Math.PI/2;return k.put(root,p,(x-W/2)*u,0,0)};
 const arc=(cx,cy,r,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
 const deg=A*180/Math.PI;
 const prof=[[2,0],[262,0],[265.5,1.5],[268,5.5],[272.5,18],[275.6,30],[277.8,42],[D,55],...arc(D-7,ln(D-7,7.2),7,0,90+deg),...arc(7,ln(7,7.2),7,90+deg,180),[0,2]];
 k.part('case',slab(6,side,0,prof),{zoom:16});slab(6,side,W-6,prof);
 const G=3.4;slab(W-12,blue,6,[[3,3],[258,3],[262,6],[266,18],[270,32],[274,50],[275.5,60],...arc(D-9,ln(D-9,G+5.2),5,0,90+deg),...arc(9,ln(9,G+6.2),6,90+deg,180)]);
 /* five screws in each side, as drawn */
 for(const s of [-1,1])for(const [d,h] of [[85,66.3],[62.5,9],[173.7,9],[208,89.4],[250,41]]){const f=k.face(root,s<0?'front':'rear',s*W/2*u,h*u,Z(d)),g=new T.Group;g.add(k.cyl(3.6*u,.012,k.mat('#0b0c0d',{roughness:.5}),{seg:28}));k.put(g,k.ring(3.6*u,3.1*u,.014,'#3a3e42'),0,0,.002);k.put(g,k.cyl(1.4*u,.012,'#000000',{seg:6}),0,0,.006);k.put(f,g,0,0,.006)}
 /* panel: x to the right, y up the slope, z out */
 const deck=k.group(root,-W/2*u,ln(0)*u,Z(0));deck.rotation.x=-Math.PI/2+A;
 const at=(m,x,s,z=0)=>k.put(deck,m,x*u,s*u,(z-G)*u+.012);
 const NV=[0,-.3,.95],P={az:0,n:NV};
 const white='#eef2f6',prt=(t,x,s,h=.085)=>at(k.text(t,{h:h*1.15,color:'#ffffff'}),x,s,.6);
 /* blocks that get narrower to the top */
 const tap=(w,h,d,r,t,m)=>{const b=k.plate((()=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=5;i++){const q=(a+i*18)*Math.PI/180;p.push([x*(w/2-r)+Math.cos(q)*r,y*(h/2-r)+Math.sin(q)*r])}});return p})(),d,m,.012);b.traverse(e=>{if(!e.isMesh)return;const q=e.geometry.attributes.position;for(let i=0;i<q.count;i++){const f=1-t*Math.max(0,q.getZ(i))/d;q.setXY(i,q.getX(i)*f,q.getY(i)*f)}e.geometry.computeVertexNormals()});return b};
 const lights=[],fit=(t,h,mx,c)=>{const m=k.text(t,{h,color:c}),g=m.geometry||m.children[0].geometry;g.computeBoundingBox();const w=(g.boundingBox.max.x-g.boundingBox.min.x)*m.scale.x;if(w>mx)m.scale.x*=mx/w;return m};
 const small=(id,i,dark,t)=>{const g=new T.Group,x=10.1+i*13.52+5.65,m=k.mat(dark?'#0d0e10':'#5c6168',{roughness:.5,metalness:.05,envMapIntensity:.25});g.add(k.rbox(13*u,14*u,.012,.01,black,0));k.put(g,tap(11.2*u,10.6*u,7.6*u,.03,.14,m),0,0,.01);
  const led=k.cyl(.034,.012,k.mat('#2f3338',{roughness:.3}),{seg:20});k.put(g,led,0,0,7.6*u+.018);k.part(id,at(g,x,186.8,.05),{press:1,...P});if(t)prt(t,x,177.2,.08);return[g,x]};
 [['menu','MENU'],['shift','SHIFT']].forEach(([id,t],i)=>small(id,i,0,t));
 for(let i=0;i<10;i++){const [g,x]=small('fkeys',i+2,1);prt('F'+(i+1),x,199,.12);if(i==1)k.put(g,k.cyl(.036,.012,k.mat('#25d84a',{emissive:'#25d84a',emissiveIntensity:.8}),{seg:20}),0,0,7.6*u+.022)}
 [['clear','CLEAR'],['enter','ENTER']].forEach(([id,t],i)=>small(id,i+12,0,t));
 const big=(id,x,s,up,lo,lit)=>{const g=new T.Group,mk=red=>{const b=new T.Group;b.add(tap(14.3*u,17*u,3.3*u,.03,.03,k.mat(red?'#c01c3c':'#c8ced6',{roughness:.3,envMapIntensity:.3,...(red?{emissive:'#c8203f',emissiveIntensity:.35}:{})})));k.put(b,tap(14*u,16.6*u,1.5*u,.05,.12,k.mat(red?'#d83a5a':'#e3e7ec',{roughness:.2,envMapIntensity:.35,...(red?{emissive:'#d8304f',emissiveIntensity:.3}:{})})),0,0,3.3*u);k.put(b,k.rbox(11.4*u,13.4*u,.008,.03,k.mat(red?'#e0607a':'#f4f6f8',{roughness:.5,metalness:0,envMapIntensity:.2,...(red?{emissive:'#d8304f',emissiveIntensity:.25}:{})}),0),0,0,4.8*u+.012);return b};
  const a=mk(0),r=mk(1);g.add(a);g.add(r);lights.push([lit,a,r]);
  k.put(g,fit(up,.115,12*u,'#15171a'),0,3.3*u,4.8*u+.03);k.put(g,fit(lo,.115,12*u,'#15171a'),0,-3.4*u,4.8*u+.03);for(let i=0;i<9;i++)k.put(g,k.box(.8*u,.008,.004,'#15171a'),(i-4)*1.25*u,0,4.8*u+.03);
  g.children.forEach(e=>e.position.z+=.01);return k.part(id,at(g,x,s),{press:1,...P})};
 const slot=(w,h,x,s)=>at(k.rbox(w*u,h*u,.01,.01,black,0),x,s,.02);
 slot(62.5,19,44.6,164.8);for(let i=0;i<4;i++)big('soft'+'abcd'[i],22+i*15.05,164.8,'ABCD'[i]+"'",'ABCD'[i],i);
 [['play',138.5,164.8,'Network','PLAY'],['lastcue',162.3,164.8,'Goto TC','Last Cue'],['mark',185.8,164.8,'Fast Jog','Mark'],['record',150.4,140.6,'Return','RECORD','rec'],['prvctl',173.8,140.6,'Page','PRV CTL']].forEach(a=>{slot(16,19,a[1],a[2]);big(...a)});
 slot(16.4,87.5,90.4,97.8);[['plst','Loop','PLST'],['browse','Insert','Browse'],['in','Goto IN','IN'],['out','Goto OUT','OUT'],['take','Lever','TAKE']].forEach(([id,a,b],i)=>big(id,90.4,132-i*17.1,a,b));
 /* display */
 {const g=new T.Group;g.add(k.frame(136.4*u,40.8*u,.012,.02,.03,k.mat('#3f5068',{roughness:.5})));g.add(k.rbox(135.2*u,39.6*u,.006,.01,k.mat('#8d979d',{roughness:.5,metalness:0,envMapIntensity:.15}),0));
  k.put(g,k.screen(130*u,130*u*64/240,1440,(c,w,h,st)=>{const S=st.lcd||LCD.init();lights.forEach(([n,a,r])=>{const y=n=='rec'?!['pledit','pledit2','plplay','vbase','repl'].includes(S.scr):typeof n=='number'&&S.scr=='prv'&&!S.sec&&S.cam==n;r.visible=y;a.visible=!y});c.save();c.scale(w/240,h/64);LCD.draw(c,S,{bg:'#a9b3b8',ink:'#2b3190'});c.restore()}),0,0,.012);k.part('lcd',at(g,103.4,234.8,.1),{zoom:11,...P})}
 for(let i=0;i<4;i++){const x=35.8+[4.1,37.4,70.8,104.2][i]+13.2;at(k.box(26.4*u,.6*u,.006,white),x,212.3,.2);prt('ABCD'[i],x,207.6,.09)}
 for(const x of [27.5,178.6]){prt('SHIFT',x,223.6,.085);at(k.box(9*u,.35*u,.006,white),x,221,.2)}
 /* name */
 if(xs){at(k.rbox(29*u,7.6*u,.008,.05,k.mat('#a3140c',{roughness:.8,metalness:0,envMapIntensity:.1}),0),154,265,.2);at(fit('XSense',.19,24*u,'#ffffff'),154,265,.7)}
 else{at(k.box(41*u,9*u,.006,'#e9edf1'),27.5,262.5,.2);at(k.text('LSM-GO',{h:.21,color:'#5273a5'}),26,262.5,.4);for(let i=0;i<4;i++)at(k.plate([[-1.6,-4.5],[-.2,-4.5],[1.6,4.5],[.2,4.5]].map(p=>p.map(v=>v*u)),.006,'#e9edf1',0),50.4+i*3.1,262.5,.2)}
 /* lever: slot, arm and round metal grip */
 if(!xs){at(k.rbox(6*u,77*u,.01,.01,black,0),47.8,76.8,.05);
  const g=new T.Group,al=k.mat('#c3c7ca',{metalness:.95,roughness:.2}),s0=66,s1=27,h1=22,L=Math.hypot(s0-s1,h1+4),q=Math.atan2(h1+4,s0-s1);
  const arm=k.plate([[0,-7],[L,-4],[L,4],[0,9]].map(p=>p.map(v=>v*u)),3.6*u,k.mat('#0c0d0e',{roughness:.5}),.01),t=new T.Group;arm.rotation.set(Math.PI/2,0,0);const h=new T.Group;h.add(arm);arm.position.y=1.8*u;h.rotation.z=-Math.PI/2;t.add(h);
  for(const s of [-1,1]){const c=k.cyl(8*u,20*u,al,{seg:48});c.rotation.y=Math.PI/2;c.position.set((s<0?-22.5:2.5)*u,-L*u,0);t.add(c);const e=k.cyl(7*u,.6*u,al,{seg:48});e.rotation.y=Math.PI/2;e.position.set((s<0?-23:22.4)*u,-L*u,0);t.add(e)}
  const m=k.cyl(7.6*u,5*u,'#08090a',{seg:40});m.rotation.y=Math.PI/2;m.position.set(-2.5*u,-L*u,0);t.add(m);t.rotation.x=-q;g.add(t);k.part('lever',at(g,47.8,s0,-4),{zoom:10,...P})}
 /* jog dial */
 {const jx=161,js=83.3;at(k.cyl(33.6*u,3*u,k.mat('#15171a',{roughness:.8,envMapIntensity:.2}),{seg:72}),jx,js,0);
  const g=new T.Group,rim=k.mat('#2b3742',{roughness:.55,envMapIntensity:.3,metalness:.15});g.add(k.cyl(29.6*u,19.4*u,rim,{seg:80}));const ge=new T.BoxGeometry(.028,.028,13*u),im=new T.InstancedMesh(ge,rim,140),b=new T.Object3D;for(let i=0;i<140;i++){const a=i/140*Math.PI*2;b.position.set(Math.cos(a)*29.7*u,Math.sin(a)*29.7*u,8.5*u);b.rotation.set(0,0,a+.78);b.updateMatrix();im.setMatrixAt(i,b.matrix)}g.add(im);
  k.put(g,k.ring(29.4*u,27*u,.02,k.mat('#364350',{roughness:.5,envMapIntensity:.3})),0,0,19.4*u);k.put(g,k.cyl(27*u,.016,k.mat('#141618',{roughness:.95,envMapIntensity:.2}),{seg:72}),0,0,19.4*u);
  const c=[15*u,11.8*u];k.put(g,k.cyl(7.3*u,.006,k.mat('#0b0c0d',{roughness:1,metalness:0,envMapIntensity:0}),{seg:40}),...c,19.4*u+.016);k.put(g,k.ring(7.7*u,7.2*u,.008,'#3a3f45'),...c,19.4*u+.016);
  k.part('jog',at(g,jx,js,1.5),{turn:1,zoom:10,...P})}
};
