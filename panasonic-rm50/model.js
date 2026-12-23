/* Panasonic AW-RM50AG, 3D model.
   Scale: 1 unit = 20 mm. Built in millimetres inside one group that is scaled by 1/20.
   Measured on the maker's own dimension drawing (AW-RM50AG_cad.pdf). X,Y below turn drawing pixels into millimetres
   (17.91 px per mm; x from the centre line, y down from the top end). Depths come from the side view.
   Colours come from the maker's product photos. x to the right, y up, z towards you when you look at the buttons. */
window.RM50_BUILD=k=>{
 const t=PAN_TOOLS(k,true),{T,mt,DEEP,SIL,skin,rc,plate,rb,rect,G,tx,mix,lerp,screw}=t,PI=Math.PI;
 const BODY=mt('#c9cccd',{roughness:.6,metalness:0,envMapIntensity:.55}),KEY=mt('#d6d8d9',{roughness:.55,metalness:0,envMapIntensity:.55}),GAP=mt('#26282a',{roughness:.9,metalness:0,envMapIntensity:.3}),ZONE=mt('#83868a',{roughness:.9,metalness:0,envMapIntensity:.4}),RED=mt('#a3152f',{roughness:.5,metalness:0,envMapIntensity:.35}),LINE=mt('#7d8184',{roughness:.8,envMapIntensity:.4}),PRINT=mt('#1c1e20',{roughness:.9,envMapIntensity:.3}),WELL=mt('#8d9193',{roughness:.8,envMapIntensity:.4}),INK='#1c1e20';
 const M=new T.Group;M.scale.setScalar(1/20);M.position.set(0,0,.6);k.scene.add(M);
 const X=u=>(u-499.5)/17.91,Y=v=>(v-41)/17.91;
 /* front face: z = 0 is the flat surface that carries the printing */
 const on=(o,u,v,z=0)=>k.put(M,o,X(u),100-Y(v),z);

 /* ================= case ================= */
 const W=26.5,RT=6.4,RB=9.6,L=200,st=x=>1.06*(x/21.2)**2,sb=x=>2*(x/18.7)**2;
 const top=(x,w=W,e=0)=>{x=Math.min(Math.abs(x),w);const r=RT-e*.4,c=w-r;return x<c?e+st(x):e+st(c)+r-Math.sqrt(Math.max(0,r*r-(x-c)**2))};
 const bot=(x,w=W,e=0)=>{x=Math.min(Math.abs(x),w);const r=RB-e*.4,c=w-r;return x<c?L-e-sb(x):L-e-sb(c)-r+Math.sqrt(Math.max(0,r*r-(x-c)**2))};
 const ring=(e,n=14)=>{const w=W-e,o=[],a=w-RT+e*.4,b=w-RB+e*.4;
  const xt=[];for(let i=-10;i<=10;i++)xt.push(a*i/10);const ct=[];for(let i=1;i<=n;i++)ct.push(a+(w-a)*Math.sin(i/n*PI/2));
  const xb=[];for(let i=-10;i<=10;i++)xb.push(b*i/10);const cb=[];for(let i=1;i<=n;i++)cb.push(b+(w-b)*Math.sin(i/n*PI/2));
  for(const x of xt)o.push([x,top(x,w,e)]);for(const x of ct)o.push([x,top(x,w,e)]);for(let i=1;i<20;i++)o.push([w,mix(top(w,w,e),bot(w,w,e),i/20)]);
  for(const x of [...cb].reverse())o.push([x,bot(x,w,e)]);for(const x of [...xb].reverse())o.push([x,bot(x,w,e)]);for(const x of cb)o.push([-x,bot(x,w,e)]);
  for(let i=1;i<20;i++)o.push([-w,mix(bot(w,w,e),top(w,w,e),i/20)]);for(const x of [...ct].reverse())o.push([-x,top(x,w,e)]);return o};
 const row=(e,d)=>ring(e).map(([x,y])=>[x,100-y,-d]);
 M.add(skin([[1.9,0],[1.25,.12],[.65,.5],[.32,1.15],[.2,2],[.02,5.85],[.3,5.9],[.3,6.1],[0,6.15],[.3,10.9],[.95,13.7]].map(a=>row(...a)),BODY,{ring:true,lim:.86,flip:true}));
 {const s=k.shape(ring(1.9).map(([x,y])=>[x,100-y])),m=k.mesh(new T.ShapeGeometry(s),BODY);k.put(M,m,0,0,0)}
 /* thin moulded line around the printed area */
 {const q=e=>{const a=23-e,ti=3.5+e,bi=196.4-e,r=2.6,R=6,o=[];const s1=x=>1.06*(x/20)**2,s2=x=>2*(x/18)**2;for(let i=-12;i<=12;i++)o.push([(a-r)*i/12,ti+s1((a-r)*i/12)]);for(let i=1;i<=8;i++){const g=i/8*PI/2;o.push([a-r+r*Math.sin(g),ti+s1(a-r)+r-r*Math.cos(g)])}for(let i=0;i<=8;i++){const g=i/8*PI/2;o.push([a-R+R*Math.cos(g),bi-s2(a-R)-R+R*Math.sin(g)])}for(let i=12;i>=-12;i--)o.push([(a-R)*i/12,bi-s2((a-R)*i/12)]);for(let i=1;i<=8;i++){const g=i/8*PI/2;o.push([-(a-R)-R*Math.sin(g),bi-s2(a-R)-R+R*Math.cos(g)])}for(let i=0;i<=8;i++){const g=i/8*PI/2;o.push([-(a-r)-r*Math.cos(g),ti+s1(a-r)+r-r*Math.sin(g)])}return o.map(([x,y])=>[x,100-y])};
  const s=k.shape(q(0));s.holes.push(new T.Path(q(.2).map(p=>new T.Vector2(...p))));k.put(M,k.mesh(new T.ShapeGeometry(s),LINE),0,0,.02)}

 /* the back is one surface: depth for every x (from the centre) and y (from the top end) */
 const P=y=>lerp(y,[[14,22.6],[40,20.2],[77,16.8],[115,15.4],[200,15]]),EW=W-.95;
 const hump=x=>lerp(x,[[0,24.9],[7.5,24.9],[11,24.5],[14,23.6],[17,22.1],[19.4,19.8],[20.7,17.6],[21.2,15],[21.6,9]]);
 const field=(x,y,cut=true)=>{x=Math.abs(x);const a=y-top(x,EW,.95),b=bot(x,EW,.95)-y,p=P(y);
  const s=lerp(x,[[p-2.2,24.9],[p-1.2,24.7],[p,23.5],[EW,13.7]]),e=lerp(a,[[0,13.7],[8.9,23.9],[9.8,24.6],[11.4,24.9]]),f=lerp(b,[[0,13.7],[7.3,23.9],[8.2,24.6],[9.4,24.9]]);let z=Math.min(s,e,f);
  if(y>77&&y<191.6)z=Math.max(z,Math.min(hump(x),lerp(y,[[77,24.9],[185.5,24.9],[188,23.6],[190.4,20.6],[191.6,14]])));
  if(y>97&&y<117&&cut){const h=lerp(y,[[97,12],[103,13.2],[110,11.6],[117,8]]);if(x<h)z-=.75*Math.min(1,(h-x)/2.2)*Math.min(1,(y-96.9)/1.2)}
  if(cut){if(x<17.15&&y>116.95&&y<182.15)z=19.2;if(x<7.2&&y>182&&y<190.7)z=Math.min(z,17)}
  return Math.max(13.7,z)};
 {const xs=[0,2,4,6,7.19,7.21,9,10.5,12,13,14,15,15.59,15.61,16.4,17.14,17.16,17.8,18.5,19.2,19.8,20.4,20.8,21.1,21.4,21.7,22.2,22.8,23.4,24,24.5,24.9,25.2,25.4,EW-.03,EW],cx=[...xs.slice(1).reverse().map(x=>-x),...xs];
  const ys=[...Array.from({length:32},(_,i)=>i*.5),16,17,18,21,25,30,36,44,52,60,68,74,76.9,77.1,80,85,90,95,96.9,98.2,100,103,106,109,112,115,116.9,117,118.5,120.95,121.05,130,140,150,160,170,178.95,179.05,180.5,182.1,182.2,184,185.5,186.1,186.7,187.3,188,188.6,189.2,189.8,190.4,190.69,190.71,...Array.from({length:22},(_,i)=>191.1+i*.38)];
  const v=(x,y)=>{const q=Math.max(top(x,EW,.95),Math.min(bot(x,EW,.95),y));const z=Math.abs(x)<15.6&&q>121&&q<179?9:field(x,q);return [x,100-q,-z]};
  /* above the battery hump the columns follow the narrowing ridge, so its edges stay straight */
  const J=xs.indexOf(15),ed=[24.5,24.9,25.2,25.4,EW-.03,EW],n=xs.length-1-ed.length,fit=(x,y)=>{if(y>77)return x;const p=P(y),i=xs.indexOf(Math.abs(x)),c=[p-1.7,p-1.2,p-.5,p];return Math.sign(x)*(i<=J?xs[i]*(p-2.2)/15:i<=J+4?c[i-J-1]:i<=n?mix(p,24.5,(i-J-4)/(n-J-3)):ed[i-n-1])};
  M.add(skin(ys.map(y=>cx.map(x=>v(fit(x,y),y))),BODY,{lim:.9}))}
 /* put something on the back, square to the surface. x as seen from the front */
 const back=(o,x,y,z=0,flat)=>{const e=.4,f=(a,b)=>field(a,b,false),n=flat?new T.Vector3(0,0,-1):new T.Vector3(-(f(x+e,y)-f(x-e,y))/(2*e),(f(x,y+e)-f(x,y-e))/(2*e),-1).normalize();
  const h=new T.Group;h.position.set(x+n.x*z,100-y+n.y*z,-f(x,y)+n.z*z);const up=new T.Vector3(0,1,0),r=new T.Vector3().crossVectors(up,n).normalize(),u=new T.Vector3().crossVectors(n,r);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r,u,n));h.add(o);M.add(h);return h};
 for(const [x,y] of [[-18.4,6.5],[18.4,6.5],[-20.1,106.8],[20.1,106.8],[0,195]])back(G([k.ring(2.85,2.3,.35,BODY)],[k.cyl(2.35,.12,WELL)],[screw(1.75,SIL,.35),0,0,.08]),x,y,-.12);
 for(const [x,y,r] of [[-18.4,15.7,1.2],[18.4,15.7,1.2],[-12,185.2,1.8],[12,185.2,1.8]])back(G([k.cyl(r,.55,BODY,{top:r*.8})],[k.cyl(r*.5,.57,WELL)]),x,y,-.1,1);
 back(G([rb(28.4,46,.06,1,LINE,0)],[rb(28,45.6,.09,1,mt('#b4b8ba',{roughness:.6,envMapIntensity:.5}),0)]),0,41.2,-.01,1);

 /* battery cover, with its latch at the lower end */
 {const c=new T.Group,xs=[-16.85,-15.4,-14,-12.5,-11,-9.2,-7.5,0,7.5,9.2,11,12.5,14,15.4,16.85],r=2.2,ys=[117.35,117.6,118.2,119,119.6,150,179.7,180.3,181,181.6,181.85],lim=y=>{const e=Math.min(y-117.35,181.85-y);return 16.85-(e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0)};
  const pt=(x,y,z)=>{const w=lim(y),q=Math.max(-w,Math.min(w,x));return [q,100-y,-(hump(Math.abs(q))-(z||0))]};
  c.add(skin(ys.map(y=>xs.map(x=>pt(x,y,-.02))),BODY,{lim:.93}));
  const edge=[...ys.map(y=>[lim(y),y]),...[...ys].reverse().map(y=>[-lim(y),y])],all=[...xs.slice().filter(x=>Math.abs(x)<lim(117.35)).map(x=>[x,117.35]),...ys.map(y=>[lim(y),y]),...xs.slice().reverse().filter(x=>Math.abs(x)<lim(181.85)).map(x=>[x,181.85]),...[...ys].reverse().map(y=>[-lim(y),y])];
  const e=d=>all.map(([x,y])=>[x,100-y,-(d||hump(Math.abs(x)))]);c.add(skin([e(0),e(19.4)],BODY,{ring:true,lim:.8}));
  const lt=G([rb(13.2,6.6,4.6,.7,BODY,.25),0,0,0],[rb(8.4,1.6,1,.4,BODY,.2),0,-.6,4.6],[rb(9.6,.35,.2,.1,GAP,0),0,.75,4.75]);lt.rotation.y=PI;k.put(c,lt,0,100-186.1,-18.3);
  M.add(c);k.part('cover',c,{az:180});k.extra('open',c,true)}
 /* batteries: seen from the front, the right one has its minus end down */
 {const b=new T.Group,CELL=mt('#7f878c',{roughness:.45,metalness:.3}),CAPM=mt('#c9cdcf',{roughness:.3,metalness:.8});
  for(const s of [-1,1]){const g=G([k.cyl(7.1,49.3,CELL)],[k.cyl(6.9,.25,CAPM),0,0,49.3],[k.cyl(2.7,1.2,CAPM),0,0,49.4],[k.cyl(6.9,.2,CAPM),0,0,-.2]);
   const sp=new T.CatmullRomCurve3(Array.from({length:60},(_,i)=>{const a=i/59*PI*2*4,r=mix(4.6,2.4,i/59);return new T.Vector3(r*Math.cos(a),r*Math.sin(a),-i/59*3.6)}));
   const spring=k.mesh(new T.TubeGeometry(sp,120,.35,8),SIL);spring.rotation.x=PI;k.put(g,spring,0,0,-3.8);
   const h=new T.Group;h.add(g);g.rotation.x=s>0?-PI/2:PI/2;k.put(b,h,s*7.55,s>0?100-175.2:100-124.8,-16.3);
   for(const [y,c] of [[s>0?166:134,'−'],[s>0?134:166,'+']]){const l=tx(c,6,{color:'#ffffff'});l.rotation.y=PI;k.put(b,l,s*7.55,100-y,-23.46)}}
  M.add(b);k.part('batt',b,{az:180});k.extra('open',b)}
 /* signal window in the top end, a little left of the middle */
 {const ovl=(w,h,d,m)=>rb(w,h,d,h/2-.01,m,.1),g=G([ovl(10,7.2,.06,WELL)],[k.cyl(2.75,.08,GAP)],[k.cyl(2.5,.2,mt('#1d1518',{roughness:.12}),{top:2.3})]);g.rotation.x=-PI/2;k.put(M,g,-9.4,99.8,-6);k.part('tx',g,{el:70})}

 /* ================= printing ================= */
 const zone=(pts)=>k.put(M,k.mesh(new T.ShapeGeometry(k.shape(rc(pts.map(([u,v,r])=>[X(u),100-Y(v),(r||0)/17.91])))),ZONE),0,0,.03);
 const F=1675.5;
 zone([[125,573,18],[125,428,18],[340,428,30],[382,360,22],[618,360,22],[660,428,30],[873,428,18],[873,573,18]].reverse());
 zone([[125,1620,18],[125,941,18],[873,941,18],[873,1620,18]].reverse());
 {/* the PRESET / LIMIT field is cut away around the arrow pad */
  const cx=499.5,cy=276+F,r=262,o=[[378,1631,18]];const a0=Math.acos((378-cx)/r),y1=178+F,a1=PI-Math.asin((cy-y1)/r)*1;const s=k.shape([[125,1631],[378,1631],...Array.from({length:17},(_,i)=>{const a=mix(a0,a1,i/16);return [cx+r*Math.cos(a),cy-r*Math.sin(a)]}),[125,y1]].map(([u,v])=>[X(u),100-Y(v)]).reverse());k.put(M,k.mesh(new T.ShapeGeometry(s),ZONE),0,0,.03)}
 zone([[143,1412+F,18],[143,1012+F,18],[369,1012+F,18],[369,1412+F,18]].reverse());zone([[387,1412+F,18],[387,1012+F,18],[856,1012+F,18],[856,1412+F,18]].reverse());
 const lab=(s,u,v,h=2.7,z=.05,o)=>on(tx(s,h,{color:INK,...o}),u,v,z);
 const line=(u0,v0,u1,v1,m=PRINT)=>on(rect(Math.abs(u1-u0)/17.91+.28,Math.abs(v1-v0)/17.91+.28,.02,m),(u0+u1)/2,(v0+v1)/2,.03);
 line(161,896,161,914);line(161,914,424,914);line(576,914,838,914);line(838,914,838,896);
 line(622,1118+F,655,1118+F);line(622,1118+F,622,1280+F);line(588,1280+F,655,1280+F);
 {/* power sign */const c=k.mesh(new T.RingGeometry(1.12,1.4,40,1,PI/2+.6,2*PI-1.2),PRINT);on(c,191,216,.05);on(rect(.28,1.55,.02,PRINT),191,201,.05);const s=rect(.28,3,.02,PRINT);s.rotation.z=-.3;on(s,233,213,.05);on(rect(.3,3,.02,PRINT),263,213,.05)}
 lab('MENU',779,241);lab('CAMERA',499.5,392);[219.5,406,592.5,778.5].forEach((u,i)=>lab(i+1,u,450));
 lab('SET',220,610);lab('MODE',406,610);lab('ON−OPT−OFF',685,610);lab('OFF',220,771);lab('LOW',406,771);lab('HI',592,771);lab('AUTO',779,771);lab('GAIN',499.5,914);
 lab('PRESET MEMORY',502,1281);lab('PRESET',222,1658);lab('LIMIT',201,151+F);lab('HOME',780,1658);
 lab('FOCUS',256,594+F);lab('ZOOM',742,594+F);lab('FAST',499.5,644+F);lab('SLOW',499.5,831+F);
 lab('AUTO',256,1048+F);lab('MANU',256,1209+F);lab('FOCUS',256,1374+F);lab('AUTO',499.5,1048+F);lab('MANU',499.5,1209+F);lab('+',743,1048+F,3.4);lab('−',743,1209+F,3.4);lab('IRIS',627,1374+F);

 /* ================= buttons ================= */
 const cap=(w,h,r,z=1,m=KEY)=>k.ext(k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]])),z,m,.32);
 const hole=(w,h,r,u,v)=>on(rb(w,h,.05,r,GAP,0),u,v,.02);
 const key=(id,u,v,w,h,r,s,sh=4)=>{hole(w+.62,h+.62,r+.3,u,v);const g=G([cap(w-.35,h-.35,r)]);if(s)k.put(g,tx(s,sh,{color:INK}),0,0,1.68);on(g,u,v,.02);k.part(id,g,{press:.6});return g};
 const round=(id,u,v,r,m=KEY,ringR)=>{if(ringR){on(k.cyl(ringR,.12,LINE),u,v,0);on(k.cyl(ringR-.35,.16,WELL),u,v,0)}on(k.cyl(r+.3,.05,GAP),u,v,ringR?.14:.02);const g=G([k.cyl(r,1.1,m)],[k.cyl(r,.3,m,{top:r-.4}),0,0,1.1]);on(g,u,v,.02);k.part(id,g,{press:.6});return g};
 round('power',219.5,333,3.2,RED,4.45);round('menu',778.5,333,3.2);
 const C=[219.5,406,592.5,778.5],N=[256,499.5,743];
 C.forEach(u=>key('cam',u,520,6.4,4,.85));[['set',681],['mode',681],['opt',681],['opt',681]].forEach(([id,v],i)=>key(id,C[i],v,6.4,4,.85));C.forEach(u=>key('gain',u,842,6.4,4,.85));
 [1013,1192,1371,1550].forEach((v,j)=>N.forEach((u,i)=>{const g=key('pmem',u,v,9.9,5.9,.95,j*3+i+1);if(j==1&&i==1)k.put(g,k.cyl(.32,.35,KEY),3.5,0,1.6)}));
 round('preset',219.5,1742,2.72);round('home',778.5,1742,2.72);
 key('fast',499.5,715+F,9.4,3.9,.9);key('slow',499.5,902+F,9.4,3.9,.9);
 key('af',256,1118+F,9.4,3.95,.9);key('mf',256,1280+F,9.4,3.95,.9);key('irisa',499.5,1118+F,9.4,3.95,.9);key('irism',499.5,1280+F,9.4,3.95,.9);key('iriso',743,1118+F,9.4,3.95,.9);key('irisc',743,1280+F,9.4,3.95,.9);
 /* rockers: highest at the outer ends, sloping down to the bridge in the middle */
 for(const [id,u,a,b] of [['focus',256,'F','N'],['zoom',743,'T','W']]){on(plate([[-5.05,-8.9,1.2],[0,-9.75,6],[5.05,-8.9,1.2],[5.05,8.9,1.2],[0,9.75,6],[-5.05,8.9,1.2]],.05,GAP,0),u,799.5+F,.02);on(rb(9.1,2.5,.35,.5,KEY,.1),u,799.5+F,.02);
  for(const [s,v,l] of [[1,706,a],[-1,894,b]]){const w=4.6,rows=[];for(let i=0;i<=10;i++){const q=i/10,e=q*7.4;/* e: from the inner end outwards */const h=mix(1.05,1.75,q)-(q>.9?.18:0);rows.push([-w,-w+.35,-1.6,0,1.6,w-.35,w].map((x,j)=>[x,s*(e-3.7+(q>.5?-.42*(Math.abs(x)/w)**2*(q-.5)*2:0)),j==0||j==6?h-.28:h]))}
   const g=new T.Group;g.add(skin(rows,KEY,{lim:.9,flip:s<0}));const rim=[...rows[0].map(p=>p),...rows.slice(1).map(r=>r[6]),...rows[10].slice(0,6).reverse(),...rows.slice(1,10).reverse().map(r=>r[0])];g.add(skin([rim,rim.map(([x,y])=>[x,y,0])],KEY,{ring:true,lim:.8}));
   const tl=tx(l,4.7,{color:INK});tl.rotation.x=s*Math.atan(.7/7.4);k.put(g,tl,0,s*.1,1.5);on(g,u,v+(s>0?0:0)+F,.03);k.part(id,g,{press:.6})}}
 /* arrow pad */
 {const u=499.5,v=276+F,R=13.85,r0=7.95;on(k.cyl(14.25,.08,GAP),u,v,.02);on(k.cyl(13.95,.75,mt('#a9acae',{roughness:.7,metalness:0,envMapIntensity:.45})),u,v,.03);on(k.ring(5.85,5.3,.03,LINE),u,v,.8);on(k.ring(7.75,7.6,.03,LINE),u,v,.8);
  const hw=1.75,arc=[];const g0=(r)=>Math.PI/4-Math.asin(hw/r);const A=g0(R),B=g0(r0);
  for(let q=0;q<4;q++){const p=[];for(let i=0;i<=24;i++){const a=-A+2*A*i/24;p.push([R*Math.sin(a),R*Math.cos(a)])}for(let i=0;i<=14;i++){const a=B-2*B*i/14;p.push([r0*Math.sin(a),r0*Math.cos(a)])}p.reverse();
   const g=new T.Group;g.add(k.ext(k.shape(p),.85,KEY,.28));const e=k.mesh(new T.ShapeGeometry(k.shape([[-1,-.95],[1,-.95],[0,1.2]])),PRINT);k.put(g,e,0,10.5,1.43);g.rotation.z=-q*PI/2;on(g,u,v,.72);k.part('pad',g,{press:.5})}
  const c=G([k.cyl(5.2,1.05,KEY)],[k.cyl(5.2,.3,KEY,{top:4.8}),0,0,1.05]);on(c,u,v,.72);k.part('pad',c,{press:.5})}
 return M};
