/* EVS Beplay remote for the Xeebra. Size: Xeebra user manual 3.5, page 5 (252 x 183.6 x 88.42 mm at the highest point).
   Places of all keys: the layout drawing on page 242, measured. The manual shows no side view. All numbers in mm. */
window.BEPLAY=k=>{
 const T=k.T,u=.05,W=183.6,L=252,root=k.group(null,0,0,0),A=Math.asin(38/L);
 const M=(c,r,m,e)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:e});
 const shell=M('#1d1f21',.85,0,.06),top=M('#26282a',.9,0,.05),black=M('#050506',.85,0,.05),sock=M('#060708',.95,0,.03),white=M('#e9ebea',.5,.02,.3),grey=M('#aeb2b4',.5,.03,.28),dial=M('#0b0c0d',.8,0,.08),steel=M('#a9adb0',.3,.75,.7),rub=M('#101112',.95,0,.03);
 const put=(f,q,x,y,z=0)=>k.put(f,q,x*u,y*u,z*u),rb=(w,h,d,r,m)=>k.rbox(w*u,h*u,d*u,r*u,m);
 const lathe=(p,m)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*u,z*u)),72);g.rotateX(Math.PI/2);return k.mesh(g,m)};
 /* side profile: x = depth (front negative), y = height; the plate leans to the front */
 const cd=L/2*Math.cos(A),hF=42.4,hB=hF+38,q=(hF+hB)/2;
 {const P=[[-cd,3],[-cd,hF-2],[cd,hB-2],[cd,3]],g=new T.Group,s=k.ext(k.shape(P.map(([a,b])=>[a*u,b*u])),W*u,shell,.03);s.rotation.y=Math.PI/2;s.position.set(-W/2*u,0,0);g.add(s);root.add(g);k.part('body',g,{press:0,zoom:17});
  for(const x of [-1,1])for(const z of [-1,1]){const f=k.cyl(7*u,3*u,rub);f.rotation.x=-Math.PI/2;f.position.set(x*76*u,1.5*u,z*106*u);root.add(f)}}
 /* everything on the plate: x to the right, y to the back */
 const t=k.group(root,0,q*u,0);t.rotation.x=-Math.PI/2+A;const F=k.group(t,0,0,0);
 F.add(rb(W-1,L-1,2,2.5,top));k.part('body',F.children[0],{press:0,zoom:17});
 const X=a=>(a-526.5)*.2123,Y=b=>(692-b)*.2059,tx=(s,x,y,h,o={})=>put(F,k.text(s,{h:h*u,...o}),x,y,2.06);
 tx('BEPLAY',X(812),Y(138),7);
 /* a key: sloping cap on a dark socket. lamp = a small window for the light */
 const cap=(id,a,b,s,m,hh,o={})=>{const g=new T.Group;g.add(rb(s+1.6,s+1.6,.5,.6,sock));const w=s/2,v=[],Q=(p,q,r,n)=>v.push(...p,...q,...r,...p,...r,...n),P=(x,y,z)=>[x*u,y*u,z*u],i=w*.86;
  Q(P(-i,-i,hh),P(i,-i,hh),P(i,i,hh),P(-i,i,hh));Q(P(-w,-w,.4),P(w,-w,.4),P(i,-i,hh),P(-i,-i,hh));Q(P(w,-w,.4),P(w,w,.4),P(i,i,hh),P(i,-i,hh));Q(P(w,w,.4),P(-w,w,.4),P(-i,i,hh),P(i,i,hh));Q(P(-w,w,.4),P(-w,-w,.4),P(-i,-i,hh),P(-i,i,hh));
  const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();g.add(k.mesh(G,m));
  if(o.txt)o.txt.forEach((q,n)=>k.put(g,k.text(q,{h:2.35*u,color:'#17191b'}),0,((o.txt.length-1)/2-n)*3.7*u,(hh+.06)*u));
  if(o.play){k.put(g,k.plate([[-6,-2.6],[-6,2.6],[-1.2,0]].map(([a,b])=>[a*u,b*u]),.1*u,black,0),0,0,hh*u);for(const e of [2,5])k.put(g,k.box(1.4*u,5.2*u,.12*u,black),e*u,0,(hh+.05)*u)}
  if(o.lamp)k.put(g,k.cyl(.8*u,.14*u,M('#3b4044',.3,.1,.4)),0,0,(hh+.05)*u);
  return k.part(id,put(F,g,X(a),Y(b),2),{zoom:7,n:[0,0,1]})};
 cap('back',162,282,9.8,grey,4.5,{lamp:1});cap('shift',243,282,9.8,grey,4.5,{lamp:1});tx('BACK',X(162),Y(329),2.7);tx('SHIFT',X(243),Y(329),2.7);
 [324,406,488,570,651,733].forEach((x,i)=>{cap('fk',x,310,9.8,black,4.5,{lamp:1});tx('F'+(i+1),X(x),Y(252),4)});[815,896].forEach((x,i)=>{cap('fk',x,282,9.8,black,4.5,{lamp:1});tx('F'+(i+7),X(x),Y(224),4)});
 [['mark',339,['Mark']],['del',434,['Delete','Event']],['in',529,['IN']],['out',623,['OUT']],['save',718,['Save']]].forEach(([i,x,t])=>cap(i,x,415,16.2,white,5.5,{txt:t}));
 cap('play',339,539,16.2,white,5.5,{play:1});[['last',434,519,['Last','Event']],['prev',529,513,['Prev','Cam']],['next',623,519,['Next','Cam']],['live',718,539,['Live']]].forEach(([i,x,y,t])=>cap(i,x,y,16.2,white,5.5,{txt:t}));
 [['ev',467,'EVENTS'],['slo',547,'SLOMO'],['jog',626,'JOG']].forEach(([i,y,s])=>{cap(i,858,y,9.4,black,4.5,{lamp:1});tx(s,X(858),Y(y-37),2.7)});
 [['home',684,['Home']],['npm',783,['Next','Preset','Main']],['np2',882,['Next','Preset','2nd']],['take',981,['Take']]].forEach(([i,y,t])=>cap(i,200,y,16.2,white,5.5,{txt:t}));
 {const g=new T.Group;g.add(lathe([[33.4,0],[33.4,.8],[32.2,1.2],[31.6,1.2],[31.6,0]],steel));g.add(lathe([[0,0],[31.4,0],[31.4,9.5],[30.2,11],[0,11]],dial));
  /* finger dimple */k.put(g,lathe([[6.7,0],[6.4,.6],[5.9,.6],[5.2,.12],[0,.12]],M('#000',.95,0,.02)),5.7*u,20.4*u,11*u);
  k.part('dial',put(F,g,X(530),Y(803),2),{zoom:9,n:[0,0,1]})}
 return{root}};
