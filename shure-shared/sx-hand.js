// 3D model of the SLXD2 and SLXD2+ handheld transmitters with an SM58 head, millimetres. Size: guide. Shape: Shure's front photo. Under the battery cover: the drawing on p. 9 (SLX-D+) and 20 (SLX-D) of the guides. Head: the same as in tx-hand.js.
const build=k=>{
 const s=.045,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,rr=P.rr,INK='#e6e9ea',G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q}),A=TM!='ADX2',U=TM=='ULXD2',f=A?.1355:.127,L=A?945:1000,Y=x=>(L-x)*f;
 const blk=P.paint('#1b1c1e',.5),mid=P.paint('#232527',.5),deep=P.dk('#0b0c0d',.6),K=P.dk('#141517',.5),alu=k.mat('#8b8c8d',{metalness:.9,roughness:.35}),wire=k.mat('#85888a',{metalness:.95,roughness:.3}),root=k.group(null,0,0,0);
 // round body: [photo x, radius in mm] from top to bottom
 const lathe=(p,m,seg=96)=>k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(u(q[1]),u(Y(q[0])))).reverse(),seg),m),ring=(x,r)=>lathe([[x-2.2,r-.6],[x-1.6,r+.03],[x+1.6,r+.03],[x+2.2,r-.6]],HOLE);
 // patch that follows the round body: w x h mm on radius r, middle at photo x
 const bend=(m,w,h,r)=>{const g=new T.PlaneGeometry(u(w),u(h),28,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const t=a.getX(i)/u(r);a.setX(i,Math.sin(t)*u(r));a.setZ(i,Math.cos(t)*u(r))}g.computeVertexNormals();m.geometry=g;return m},patch=(w,h,r,mt)=>bend(k.mesh(new T.PlaneGeometry(1,1),mt),w,h,r),F=k.face(root,'left',0,0,0),glass=c=>{const w=new T.MeshPhysicalMaterial({color:c,roughness:.18,metalness:0,envMapIntensity:.7});w.color.convertSRGBToLinear();return w};
 // head: steel mesh ball over dark foam, silver band and collar
 const cart=G();root.add(cart);const c0=A?[178,3,345,185,325]:[195,3,372,200,345],R=25.4,rad=y=>{const d=Math.abs(y);return y>=0?Math.sqrt(Math.max(0,1-(d/(R-1.2))**2))*R:Math.sqrt(Math.max(0,1-(d/31)**2))*R},yb=Y(c0[0]),y1=Y(c0[4])-yb,y2=R-1.25;
 {const pts=[];for(let i=0;i<=30;i++){const y=y2-(y2-y1)*i/30;pts.push([L-(yb+y)/f,Math.max(.01,rad(y)-.9)])}cart.add(lathe(pts,P.dk('#0c0d0e',.95),64));const N=46,twist=1.15;for(const d of [-1,1])for(let i=0;i<N;i++){const v=[];for(let j=0;j<=26;j++){const t=j/26,y=y1+(y2-y1)*Math.sin(t*Math.PI/2),a=i/N*6.2832+d*twist*t;const r=Math.max(.2,rad(y));v.push(new T.Vector3(Math.cos(a)*u(r),u(yb+y),Math.sin(a)*u(r)))}cart.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(v),44,u(.27),4),wire))}
  cart.add(lathe([[c0[3]-23,R-.4],[c0[3]-21,R+.25],[c0[3]+21,R+.25],[c0[3]+23,R-.4]],alu));cart.add(lathe([[c0[4]-6,17],[c0[4]-5,18.4],[c0[4]+8,17.8],[c0[4]+20,16],[c0[4]+32,16.6]],alu))}
 const cx=A?[352,385,562,18.5]:[375,400,600,18.4];cart.add(lathe([[cx[0],15],[cx[0]+3,16.8],[cx[1],cx[3]],[cx[2]-2,cx[3]],[cx[2],cx[3]-.5],[cx[2],10]],blk));
 {const m=x=>{const t=P.text('SM58',{h:2.6,color:INK,w:400});return put(cart,t,0,Y(x),cx[3]+.25)};m(A?407:434);const hv=[];for(let i=0;i<=40;i++){const t=i/40*6.2832,r=.95*(1+.8*Math.cos(t));hv.push([r*Math.sin(t),r*Math.cos(t)-.3])}const hs_=k.shape(hv.map(p=>p.map(u))),hi=new T.Path(hv.map(p=>new T.Vector2(u(p[0]*.76),u(p[1]*.78-.0))));hs_.holes=[hi];const h=P.flat(k.mesh(new T.ShapeGeometry(hs_),P.ink(INK)));const e=G();e.add(h);e.rotation.y=.5;const w=G();w.add((()=>{const q=G();q.position.z=u(cx[3]+.1);q.add(h);return q})());w.rotation.y=.52;put(cart,w,0,Y(A?407:434),0);const sh=P.text('SHURE',{h:3.4,color:INK,w:700}),v=G();{const q=G();q.position.z=u(cx[3]+.1);q.add(sh);v.add(q)}v.rotation.y=Math.PI;put(cart,v,0,Y(A?407:434),0)}
 part('cart',cart,{zoom:8});
 // body: from the head to the battery cover
 root.add(ring(cx[2],cx[3]-.1));root.add(lathe([[562,10],[562,18],[566,18.4],[640,18.1],[720,17.5],[800,17.4],[900,17.6],[1004,17.8],[1009,17.2],[1009,12]],blk));
 const rp=17.62;{const w=25.6,h=42;put(F,patch(w+.7,h+.7,rp+.14,HOLE),0,Y(866),0);put(F,patch(w,h,rp+.24,mid),0,Y(866),0);
  put(F,P.text(TM,{h:2.4,color:INK,w:500}),0,Y(733),rp+.42);
  const g=G();g.add(patch(15.8,11.7,rp+.32,P.dk('#050607',.25)));const S0=new TxSim,d=bend(k.screen(u(13.6),u(10.2),800,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;Object.assign(S0,r)}S0.draw(c,CW,CH);P.setLights(S0.lights())}),13.6,10.2,rp+.4);g.add(d);part('lcd',put(F,g,0,Y(786),0),{zoom:3.4});
  const y=Y(883);const at=(o,x,z)=>{const c=G(),e=G();e.position.z=u(z);e.add(o);c.add(e);c.rotation.y=x/rp;return c},rc=P.dk('#0c0d0e',.35);put(F,patch(14.6,6.8,rp+.3,rc),0,y,0);for(const x of [-7,7])put(F,at(cy(3.4,.1,rc,{seg:40}),x,rp+.2),0,y,0);{const m=new T.MeshPhysicalMaterial({color:'#120204',roughness:.2,metalness:0,envMapIntensity:.6});m.color.convertSRGBToLinear();part('irp',put(F,patch(8,5.2,rp+.36,m),0,y,0),{zoom:3})}
  for(const [id,x] of [['menu',-6.9],['enter',6.9]]){const b=G();b.add(cy(2.45,1.3,P.dk('#2b2d2f',.45),{seg:36,top:2.3}));part(id,put(F,at(b,x,rp+.25),0,y,0),{press:.012,zoom:3});const t=P.text(id,{h:1.9,color:INK,w:400}),c=G(),e=G();e.position.z=u(rp+.36);e.add(t);c.add(e);c.rotation.y=x/18;put(F,c,0,Y(917),0)}
  {const l=G(),b=P.lamp(1,q=>q.led?.p||'','#253a28');b.scale.set(1.35,.55,1);put(l,rb(3.4,1.7,.04,.8,HOLE),0,0,0);put(l,b,0,0,.06);part('led',put(F,l,0,Y(926),rp+.3),{zoom:3})}
  const g2=G(),n=G();g2.add(rb(15.6,8.2,.2,4,HOLE));put(g2,P.holed(rr(16,8.6,4.2),[rr(14,6.6,3.2)],.5,K,.2),0,0,.05);n.add(rb(8.4,5.8,.5,2.6,P.dk('#1b1c1e',.45),.2));put(n,cy(2.4,2.1,P.dk('#33363a',.4),{seg:36,top:2.2}),0,0,.3);put(g2,n,0,0,.15);P.lit.push(q=>n.position.x=u(q.sw?1.6:-1.6));part('sw',put(F,g2,0,Y(971),rp-.35),{press:.01,zoom:3});
  const side=(o,x)=>{const c=G(),e=G();e.position.z=u(rp+.36);e.add(o);c.add(e);c.rotation.y=x/18;put(F,c,0,Y(969),0)};side(P.flat(k.mesh(new T.RingGeometry(u(.85),u(1.2),30),P.ink(INK))),-9.8);side(P.flat(bx(2.4,.42,.03,P.ink(INK))),9.8);
  }
 // battery cover: on the body, or beside it
 const cover=()=>{const g=G();g.add(lathe([[1010,15.8],[1010,17.3],[1014,17.7],[1250,17.3],[1450,16.7],[1540,16.3],[1560,15.6],[1578,13.4],[1583,12.4]],blk));const i=lathe([[1010,15.8],[1560,14.4]],deep);i.material=i.material.clone();i.material.side=T.DoubleSide;g.add(i);return g};
 {const a=part('handle',cover(),{zoom:8});root.add(a);k.extra('grip',a)}
 const IN=G();root.add(IN);k.extra('grip',IN,true);put(IN,part('handle',cover(),{zoom:8}),56,-14,0);
 // under the cover: the battery space opens to the back
 IN.add(lathe([[1009,12],[1009,15.7],[1040,15.7],[1044,15],[1044,.01]],K));
 {const y0=1044,y1=1428,q=(y1-y0)*f,yc=Y((y0+y1)/2);for(const [r,m] of [[14.8,K],[13.6,deep]]){const t=k.mesh(new T.CylinderGeometry(u(r),u(r),u(q),64,1,true,-Math.PI/2,Math.PI),m);t.material=t.material.clone();t.material.side=T.DoubleSide;put(IN,t,0,yc,0)}for(const x of [-1,1])put(IN,bx(1.3,q,2.6,K),x*14.2,yc,.4);
  const B=k.face(IN,'right',0,0,0),g=G();for(const d of [-1,1]){const c=G(),S=[[cy(7,36,P.dk('#2b2d30',.4),{seg:40}),-24.5],[cy(7.02,12.5,k.mat('#a98a4d',{metalness:.7,roughness:.4}),{seg:40}),11.5],[cy(2.6,1.1,NI,{seg:24}),24.2]];for(const [o,z] of S){o.rotation.x=-Math.PI/2;const w=G();w.add(o);put(c,w,0,z,0)}const t=P.text('AA  1.5 V',{h:2.7,color:'#d8dbdc',w:600});t.rotation.z=-Math.PI/2;put(c,t,0,-6,7.05);if(d>0)c.rotation.z=Math.PI;put(g,c,d*7.1,0,0)}part('batt',put(B,g,0,yc,5),{zoom:6});
  // door, lifted at the top
  const t=G(),C=P.dk('#1a1b1d',.55);put(t,pl(rr(27,52,3,0,-27),2,C,.4),0,0,0);for(const x of [-1,1])put(t,rb(2,50,5,.8,C,.4),x*12.6,-27,-4.6);put(t,rb(20,12,2.4,1,P.dk('#26282a',.5),.3),0,-24,-2.4);const h=G();t.rotation.x=-2.1;h.add(t);part('door',put(B,h,0,Y(1046),13.4),{zoom:7});put(B,cy(2.4,.6,HOLE),-8,Y(1027),13.2);
  // lower end with contacts
  IN.add(lathe([[1428,.01],[1428,14.8],[1476,14.8],[1480,13.9],[1500,13.9],[1504,14.8],[1576,14.4],[1583,12.4]],K));put(B,rb(9,6.4,1.2,.8,P.dk('#26282a',.5),.3),0,Y(1455),14);for(const x of [-1,1])put(B,rb(3,7,3.4,.6,NI2,.3),x*8.6,Y(1424),9)}
 // lower end: antenna inside, charging contacts on the front
 root.add(lathe([[1570,8],[1570,12.2],[1578,12],[1760,11.8],[1782,11],[1794,9],[1796,7.4],[1796,.01]],K));
 {const g=G();g.add(rb(14,4.8,.5,.8,HOLE));for(let i=0;i<5;i++)put(g,bx(1.9,3.3,.4,GOLD),-5.2+i*2.6,0,.5);part('chg',put(F,g,0,Y(1611),11.45),{zoom:3.2})}
 P.backlight(root);P.setLights(new TxSim().lights())};
const TX_VIEWS=()=>({dist:20,center:[0,.6,0],floor:-5.6,extras:[{id:'grip',n:'Battery cover on',on:true}],
 views:{front:{n:'Front',az:-24,el:8,d:15.4,t:[0,.6,0]},disp:{n:'Display and buttons',az:0,el:3,d:6,t:[0,.7,.8]},head:{n:'Microphone',az:-20,el:10,d:7,t:[0,3.9,0]},batt:{n:'Battery space',az:166,el:5,d:11,t:[-.4,-1.6,0]},tail:{n:'Bottom',az:0,el:2,d:6,t:[0,-3.6,.5]},back:{n:'Back',az:160,el:6,d:15.4,t:[0,.6,0]}},
 groups:[{id:'main',n:'Front'},{id:'btn',n:'Buttons'},{id:'bat',n:'Battery cover and battery'},{id:'bot',n:'Bottom'}],
 unsure:['The space under the battery cover follows the drawings in the guide. No photo shows it. The drawing shows no display on that side, so it is on the back here.','The back of the body is not visible in the photos.']});
