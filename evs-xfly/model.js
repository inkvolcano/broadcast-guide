/* EVS XFly, portable storage unit. Scale: u = 0.02 units per mm.
   The manual gives no sizes. Size: two units side by side fill a 3U rack (hardware manual, page 4), so one is about 132 x 215 mm; the depth was measured from the photo on that page.
   Front: photo on the cover of the hardware manual. Back: drawing on page 3. The back drawing lies on its side; it was turned so that its top is the disk side, the way the printing on the front (HDD, PWR) runs. */
window.XFLYBOX=k=>{
 const T=k.T,u=.02,W=132,H=215,D=310,ZF=D/2,HH=H/2,B=W/2,root=k.group(null,0,0,0);
 const M=(c,r,mt,e,o={})=>k.mat(c,{roughness:r,metalness:mt,envMapIntensity:e,...o});
 const body=M('#33393e',.55,.3,.35),roof=M('#23272a',.85,.05,.12),back=M('#2f3235',.6,.25,.3),steel=M('#9a9ea0',.32,.75,.7),black=M('#101214',.6,.15,.2),dark=M('#050506',.85,0,.05),tray=M('#1a1c1f',.5,.15,.3),slot=M('#050505',.95,0,0),red=M('#5d0f19',.5,.1,.25),gold=M('#c08a2c',.3,.7,.7),white=M('#e8e9e6',.5,.05,.3),strap=M('#0d0d0e',.95,0,.05);
 const box=(w,h,d,q)=>k.box(w*u,h*u,d*u,q),rbox=(w,h,d,r,q)=>k.rbox(w*u,h*u,d*u,r*u,q),put=(f,q,x,y,z=0)=>k.put(f,q,x*u,y*u,z*u),grp=(f,x,y,z=0)=>k.group(f,x*u,y*u,z*u),poly=p=>p.map(([x,y])=>[x*u,y*u]);
 const text=(f,s,x,y,z,h,o={})=>{const t=k.text(s,{h:h*u,...o});if(o.rot)t.rotation.z=o.rot;return put(f,t,x,y,z)};
 const cross=(r=2.6)=>{const g=new T.Group;g.add(k.cyl(r*1.35*u,.4*u,steel));g.add(k.cyl(r*u,1.1*u,M('#6d7376',.35,.7,.6)));for(const a of [0,Math.PI/2]){const b=box(r*1.15,.7,.25,dark);b.rotation.z=a;k.put(g,b,0,0,1.1*u)}return g};
 /* ---- housing: four sides around an open middle ---- */
 const c=(q,o)=>k.part('case',q,{zoom:15,...o});
 c(put(root,box(1.5,H,D-2,body),-B+.75,0,0));c(put(root,box(1.5,H,D-2,body),B-.75,0,0));c(put(root,box(W-3,1.5,D-2,body),0,-HH+.75,0));
 /* roof with a sunk opening for the hand */
 {const rw=74,rd=170,g=root,y=HH-.75;c(put(g,box((W-3-rw)/2,1.5,D-2,roof),-(rw+(W-3-rw)/2)/2,y,0));c(put(g,box((W-3-rw)/2,1.5,D-2,roof),(rw+(W-3-rw)/2)/2,y,0));for(const s of [-1,1])c(put(g,box(rw,1.5,(D-2-rd)/2,roof),0,y,s*(rd+(D-2-rd)/2)/2));
  const dp=26;c(put(g,box(rw,1.5,rd,black),0,HH-dp,0));for(const s of [-1,1]){c(put(g,box(1.5,dp,rd,body),s*(rw/2+.75),HH-dp/2,0));c(put(g,box(rw,dp,1.5,body),0,HH-dp/2,s*(rd/2+.75)))}
  const pts=[[-84,-20],[-80,-6],[-60,3],[0,7],[60,3],[80,-6],[84,-20]],cv=new T.CatmullRomCurve3(pts.map(([z,q])=>new T.Vector3(0,(HH+q)*u,z*u))),n=28,vv=[],w=11.5,t=1.2;
  const P=cv.getPoints(n);const quad=(a,b,c1,d)=>vv.push(...a,...b,...c1,...a,...c1,...d);
  for(let i=0;i<n;i++){const a=P[i],b=P[i+1],X=w*u,q=t*u;quad([-X,a.y+q,a.z],[-X,b.y+q,b.z],[X,b.y+q,b.z],[X,a.y+q,a.z]);quad([X,a.y-q,a.z],[X,b.y-q,b.z],[-X,b.y-q,b.z],[-X,a.y-q,a.z]);quad([X,a.y+q,a.z],[X,b.y+q,b.z],[X,b.y-q,b.z],[X,a.y-q,a.z]);quad([-X,a.y-q,a.z],[-X,b.y-q,b.z],[-X,b.y+q,b.z],[-X,a.y+q,a.z])}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(vv,3));ge.computeVertexNormals();k.part('handle',(o=>{root.add(o);return o})(k.mesh(ge,strap)),{zoom:11,n:[0,.8,.6],at:[0,(HH+8)*u,0]});
  for(const [x,z] of [[-41,88],[41,88],[-41,-88],[41,-88]]){const s=cross(2);s.rotation.x=-Math.PI/2;c(put(g,s,x,HH,z))}}
 /* ==== front: x,y in the pixels of the squared photo, 830 x 1368 ==== */
 const X=x=>(x-415)*W/830,Y=y=>(684-y)*H/1368,F=grp(root,0,0,ZF);
 {const sh=k.shape(poly([[-B,-HH],[B,-HH],[B,HH],[-B,HH]])),hole=(a,b,x,y)=>{const p=new T.Path;p.moveTo(X(a)*u,Y(b)*u);p.lineTo(X(a)*u,Y(y)*u);p.lineTo(X(x)*u,Y(y)*u);p.lineTo(X(x)*u,Y(b)*u);p.closePath();sh.holes.push(p)};hole(280,392,804,1288);hole(48,1190,226,1294);
  c(put(F,k.ext(sh,2*u,body,.01),0,0,-2))}
 /* air holes: rows of six-sided holes */
 {const v=[],r=2.75,xs=[52,93,136,180,224];for(let i=0;i<20;i++)for(let j=0;j<6;j++){const x=X(48+j*43+(i%2?-21:0)),y=Y(418+i*26);if(x<X(28)||x>X(250))continue;for(let q=0;q<6;q++){const a=(q*60+30)*Math.PI/180,b=a+Math.PI/3;v.push(x*u,y*u,0,(x+Math.cos(a)*r)*u,(y+Math.sin(a)*r)*u,0,(x+Math.cos(b)*r)*u,(y+Math.sin(b)*r)*u,0)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=new T.Mesh(g,k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));k.part('grille',put(F,o,0,0,.1),{zoom:10,n:[0,0,1]})}
 for(const [x,y] of [[275,38],[690,40],[183,141],[509,350],[52,957],[50,1140],[270,1332],[505,1328],[680,1332]])put(F,cross(2.1),X(x),Y(y),0);
 k.part('badge',put(F,rbox(19.5,19.5,2,1.8,M('#444c53',.5,.3,.35)),X(93),Y(141),0),{zoom:10});
 text(F,'XFly',X(690),Y(148),.3,9.5);
 /* disks */
 {put(F,box(X(804)-X(280),Y(392)-Y(1288),3,dark),(X(280)+X(804))/2,(Y(392)+Y(1288))/2,-5);const bx=(X(280)+X(804))/2;put(F,k.put(new T.Group,k.frame((X(804)-X(280)+2)*u,(Y(392)-Y(1288)+2)*u,3*u,1.4*u,.4*u,black)),bx,(Y(392)+Y(1288))/2,-2.4);
  for(let i=0;i<8;i++){const g=grp(F,(X(288)+X(780))/2,Y(466+i*107),0),cx=(288+780)/2,x=q=>X(q)-X(cx);
   put(g,box(70,15,140,M('#2a2c2f',.6,.3,.3)),0,0,-74);
   put(g,k.loft?rbox(X(780)-X(288),15.6,3.4,1.6,tray):0,0,0,-3);
   put(g,rbox(X(402)-X(292),14.4,2.2,2,M('#141518',.35,.1,.4)),x(347),0,.6);
   for(const a of [452,538,624])for(const b of [-1,1]){put(g,rbox(11.6,5,.5,1.6,slot),x(a),b*3.6,.5);put(g,k.frame(12.4*u,5.8*u,1*u,.5*u,1.7*u,tray),x(a),b*3.6,.35)}
   put(g,rbox(11.6,13,2.4,1,red),x(718),0,.6);put(g,rbox(6.6,4.6,.9,.6,M('#74202b',.5,.1,.25)),x(722),-1.4,3);put(g,box(1.2,13.6,.6,dark),x(676),0,.5);
   for(const b of [-3.2,3.2])put(g,box(2.4,3.6,1.4,black),x(768),b,.6);
   k.part('disk',g,{zoom:9,...(i==3?{}:{})})}}
 /* USB, lamps, switch */
 {const g=grp(F,X(57),Y(1048));const a=new T.Group;a.add(k.frame(7*u,13.8*u,2.4*u,.7*u,.4*u,steel));a.add(box(5.6,12.4,.3,dark));k.put(a,box(2.2,10.6,2,white),-.9*u,0,.3*u);put(g,box(8.6,15.8,.5,black),0,0,0);put(g,a,0,0,.3);k.part('usbf',g,{zoom:7});
  for(const [id,x,col,t] of [['hdd',133,'#c9a83a','HDD'],['pwr',220,'#2f9c8c','PWR']]){const q=new T.Group;q.add(k.ring(3.3*u,1.9*u,1.8*u,white));q.add(k.cyl(1.95*u,1.5*u,M(col,.35,.05,.5)));k.part(id,put(F,q,X(x),Y(1051),0),{zoom:7});text(F,t,X(x),Y(1114),.3,4.3,{rot:-Math.PI/2})}
  const s=grp(F,X(137),Y(1242),-1.5);put(s,rbox(30.4,19.6,2.6,.8,black),0,0,1);put(s,box(23.5,14.5,.4,dark),0,0,3.5);const r=rbox(21.5,12,2.6,.8,M('#17191b',.35,.1,.4));r.rotation.x=-.16;put(s,r,0,0,3.2);k.part('power',s,{zoom:8})}
 /* ==== back: x,y in the pixels of the drawing, 1158 x 705, drawing turned a quarter ==== */
 const R0=k.face(root,'right',0,0,-ZF*u),R=new T.Group;R.rotation.z=Math.PI/2;R0.add(R);
 const S=H/1158,x=q=>(q-1414)*S,y=q=>(359.5-q)*S,rp=(id,q,a,b,o={})=>k.part(id,put(R,q,x(a),y(b),o.z||0),{zoom:7,...o}),lab=(s,a,b,h=3)=>text(R,s,x(a),y(b),.3,h);
 c(put(R,box(H,W,1.6,back),0,0,-1.2));
 const fan=()=>{const g=new T.Group,r=26.5;g.add(k.cyl(r*u,.3*u,dark));for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=box(17,11,.5,'#1b1d20');b.position.set(Math.cos(a)*15*u,Math.sin(a)*15*u,.9*u);b.rotation.set(.3,0,a);g.add(b)}k.put(g,k.cyl(8.8*u,4.6*u,white),0,0,.6*u);k.put(g,k.ring(9.8*u,8.6*u,1.2*u,back),0,0,1.4*u);k.put(g,k.ring(19*u,16.8*u,1*u,back),0,0,1.4*u);for(let i=0;i<6;i++){const a=i*Math.PI/3,b=box(17,2.6,1,back);b.position.set(Math.cos(a)*17.8*u,Math.sin(a)*17.8*u,1.9*u);b.rotation.z=a;g.add(b)}return g};
 for(const f of [1087,1489]){rp('fans',fan(),f,230,{zoom:9});for(const a of [-1,1])for(const b of [83,377])put(R,k.cyl(3*u,1.2*u,dark),x(f+a*144),y(b),0)}
 {const e=new T.Group;e.add(rbox(6.8,19,2.4,.6,white));k.put(e,box(3.6,16.6,.4,dark),0,0,2.5*u);k.put(e,box(1,15.4,.5,white),.9*u,0,2.7*u);rp('esata',e,1288,248);for(const q of [167,330])put(R,k.cyl(1.7*u,1.4*u,steel),x(1288),y(q),0);lab('eSATA',1288,364)}
 {const e=new T.Group;e.add(rbox(25,8.8,4,1,white));k.put(e,rbox(22.6,6.8,.4,.6,dark),0,0,4*u);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(e,box(1,1,.5,gold),(-9.6+i*2)*u,(r-1)*2*u,4.3*u);k.put(e,box(3.6,.6,.5,gold),8.6*u,0,4.3*u);for(const a of [-1.4,1.4])for(const b of [-1.6,1.6])k.put(e,box(.9,.9,.5,gold),(8.6+a)*u,b*u,4.3*u);rp('dvi',e,1232,445);for(const q of [1148,1312])put(R,k.cyl(2*u,3*u,steel,{seg:6}),x(q),y(445),0);lab('DVI',1232,480)}
 const db=(fem,n=9)=>{const e=new T.Group,sh=(a,b)=>[[-a,b],[a,b],[a-1.4,-b],[-a+1.4,-b]].map(([p,q])=>[p*u,q*u]);e.add(rbox(30,11.4,.8,2.4,steel));k.put(e,k.plate(sh(9.6,5.2),5*u,white,.01),0,0,.6*u);k.put(e,k.plate(sh(8.6,4.3),.3*u,fem?black:dark,0),0,0,5.65*u);for(let i=0;i<9;i++){const t=i<5;k.put(e,k.cyl(.65*u,(fem?.2:.7)*u,fem?steel:gold),((t?i-2:i-6.5)*2.76)*u,(t?1.5:-1.5)*u,5.95*u)}for(const s of [-1,1])k.put(e,k.cyl(2.1*u,3.4*u,steel,{seg:6}),s*12.4*u,0,.7*u);return e};
 for(const [t,a,b,f] of [['COM 2',1440,444,1],['COM 1',1242,543,0],['COM 3',1440,543,0],['COM 4',1440,642,0]]){rp(t=='COM 2'?'com2':'com',db(f),a,b);lab(t,a,b+45)}
 rp('vga',db(1),1242,642);lab('VGA',1244,685);
 for(const [t,a] of [['LAN #1',1000],['LAN #2',1083]]){const e=new T.Group;e.add(rbox(11.4,10.6,2.6,.5,steel));k.put(e,k.plate(poly([[-4.6,-4.6],[-4.6,2],[-2.6,2],[-2.6,3.6],[2.6,3.6],[2.6,2],[4.6,2],[4.6,-4.6]]),.4*u,dark,0),0,-.2*u,2.6*u);for(const s of [-1,1])k.put(e,box(2,1,.5,'#c9b534'),s*4.1*u,4.3*u,2.6*u);rp('lan',e,a,532);lab(t,a,486,2.9)}
 for(const a of [1000,1083])for(const b of [590,632]){const e=new T.Group;e.add(rbox(11,5.6,2.6,.4,steel));k.put(e,box(9.4,4,.3,dark),0,0,2.6*u);k.put(e,box(8.6,1.4,.6,white),0,.9*u,2.8*u);rp('usb',e,a,b)}lab('USB',1044,671);
 for(const [t,b,col,id,l] of [['MS',538,'#4d9c5f','ms',492],['KB',618,'#6f5f9e','kb',664]]){const e=new T.Group;e.add(k.ring(5.4*u,4.4*u,3.4*u,steel));e.add(k.cyl(4.4*u,2.6*u,M(col,.5,.05,.3)));for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(e,k.cyl(.6*u,.2*u,dark),Math.sin(a)*2.6*u,-Math.cos(a)*2.6*u,2.62*u)}k.put(e,box(1.1,2.4,.3,dark),0,1.6*u,2.62*u);rp(id,e,915,b);lab(t,918,l)}
 for(const [b,col] of [[527,'#3f9fd0'],[585,'#8fb63f'],[642,'#dd8aa2']]){const e=new T.Group;e.add(k.ring(4.1*u,2.6*u,1.8*u,M(col,.5,.05,.3)));e.add(k.cyl(2.6*u,.3*u,dark));rp('audio',e,1561,b)}lab('Audio',1564,684);
 {const e=new T.Group;e.add(rbox(8.4,8.4,2.4,.5,black));k.put(e,rbox(5.8,5.8,.5,.4,M('#26282b',.5,.1,.3)),0,0,2.4*u);rp('spdif',e,1636,642);lab('SPDIF',1637,602)}
 {const e=new T.Group;e.add(rbox(21.5,29,2.6,1,black));k.put(e,k.plate(poly([[-7.6,-10.4],[-7.6,10.4],[3.6,10.4],[7.6,6.4],[7.6,-6.4],[3.6,-10.4]]),.3*u,dark,0),0,0,2.65*u);for(const [a,b] of [[-3.2,7],[-3.2,-7],[2.6,0]])k.put(e,box(4,1.6,3,steel),a*u,b*u,1.8*u);rp('mains',e,1886,522);[['VAC: 115-230V',386],['F: 47-63Hz',401],['T: 0-40°C',416]].forEach(([s,b])=>lab(s,1878,b,1.9))}
 {k.part('strip',put(R,rbox(27,9.6,1.2,.4,black),x(1749),y(259),0),{zoom:9});const g=grp(R,x(1749),y(475));put(g,box(12,70.5,.8,M('#a9abab',.5,.4,.5)),0,0,0);for(let i=0;i<20;i++)for(let j=0;j<3+(i%2);j++)put(g,k.cyl(.75*u,.1*u,dark),(j-(i%2?1.5:1))*3,(i-9.5)*3.5,.42);k.part('strip',g,{zoom:9})}
 /* rubber feet are not in the pictures, so there are none */
 return{root}};
