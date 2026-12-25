/* Panasonic AK-UC4000, AK-UC3000 and AK-HC5000, 3D model: three cameras in one housing. v 'taj' has the Tajimi camera cable connector, 'lemo' the LEMO one.
   The housing is that of the AK-UC3300, so this file starts from that model. The filter dials, FILTER table, USB cover, cable connector and underside
   follow the maker's drawing of the AK-UC4000 (1:1, six views). For the other two cameras the maker has no drawing; their manual figures show the same body.
   Scale: 1 unit = 30 mm. Overall 371.5 x 267 x 151 mm.
   Coordinates are pixels measured on square-on drawings, turned into units here:
     L  left side (110.3 px per unit)      F  front (184.5)      R1/R2  right side, rear and front half (132.3)      B  rear (132.3)      P  top (132.3)
     on the AK-UC4000 drawing:  E  left side and front edge (206.2)      S  right side (137.4)      N  front (171.8)      U  underside (137.4) */
window.UC_BUILD=(k,ver)=>{
 const T=k.T,X0=-6.23,Y0=-4.45;
 const LX=x=>(x-20)/110.3+X0,LY=y=>(1037-y)/110.3+Y0,L=(x,y)=>[LX(x),LY(y)];
 const F=(x,y)=>[(x-610)/184.5,(1728-y)/184.5+Y0],B=(x,y)=>[(x-327)/132.3,(1200-y)/132.3+Y0];
 const R1=(x,y)=>[(x-1671)/132.3-X0,(1205-y)/132.3+Y0],R2=(x,y)=>[(x-846)/132.3-X0,(1207-y)/132.3+Y0];
 const PX=x=>(x-22)/132.7+X0,PZ=y=>(y-414)/132.3;
 const E=(x,y)=>[(x-94)/206.2-5.91,(1353-y)/206.2+Y0],S=(x,y)=>[(x-1475.2)/137.44+5.91,(1252.8-y)/137.44+Y0],N=(x,y)=>[(x-481)/171.8,(1126-y)/171.8+Y0],U=(x,y)=>[(x-78.4)/137.44-5.91,(302.4-y)/137.44];
 const map=(f,pts,u)=>pts.map(([x,y,r])=>[...f(x,y),(r||0)/u]);

 /* ---- finishes ---- */
 const grain=(()=>{const c=document.createElement('canvas'),n=c.width=c.height=256,g=c.getContext('2d');let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;g.fillStyle='#808080';g.fillRect(0,0,n,n);
  for(let i=0;i<5200;i++){const v=90+rnd()*110|0,x=rnd()*n,y=rnd()*n,r=.7+rnd()*1.7;g.fillStyle=`rgb(${v},${v},${v})`;for(const a of [-n,0,n])for(const b of [-n,0,n]){if(x+a<-3||x+a>n+3||y+b<-3||y+b>n+3)continue;g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.5,1.5);t.anisotropy=8;return t})();
 const mt=(c,o)=>k.mat(c,o),rough=(c,{bump,...o}={})=>{const m=mt(c,{roughness:.72,metalness:.08,name:'grain'+c,...o});m.bumpMap=grain;m.bumpScale=bump||.007;return m};
 const BODY=rough('#161719'),BLK=mt('#0f1011',{roughness:.5}),DEEP='#050506',PANEL=mt('#191b1d',{roughness:.62}),COVER=rough('#22242b',{roughness:.5,metalness:.3,bump:.002}),RUB=rough('#0e0f10',{roughness:.9}),
  NI=mt('#a9a499',{metalness:.85,roughness:.28}),CH=mt('#c3c5c7',{metalness:.95,roughness:.14}),SIL=mt('#6f7276',{metalness:.75,roughness:.4}),GOLD=mt('#d9b45a',{metalness:.85,roughness:.3}),OR=mt('#dd5f08',{roughness:.5}),WH=mt('#eef0ef',{roughness:.5}),LAMP=mt('#dfe5e4',{roughness:.35}),ON=mt('#59d07a',{roughness:.35});

 /* ---- shape tools ---- */
 /* round the corners; every corner gives the same number of points, so two outlines can be joined */
 const rc=(pts,n=7)=>pts.flatMap((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],r=p[2]||0,to=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),d=Math.min(r,l*.49)/l;return [p[0]+(q[0]-p[0])*d,p[1]+(q[1]-p[1])*d]},u=to(a),v=to(b);
  return Array.from({length:n+1},(_,j)=>{const t=j/n,w=1-t;return [0,1].map(c=>w*w*u[c]+2*w*t*p[c]+t*t*v[c])})});
 const clean=p=>p.filter((a,i)=>{const b=p[(i+p.length-1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>1e-4});
 /* lay the surface grain flat on every side */
 const lay=g=>{const {position:p,normal:n,uv}=g.attributes;for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),c=Math.abs(n.getY(i)),e=Math.abs(n.getZ(i));uv.setXY(i,a>c&&a>e?p.getZ(i):p.getX(i),c>=a&&c>e?p.getZ(i):p.getY(i))}};
 const plate=(pts,d,m,b=.03)=>{const o=k.ext(k.shape(clean(rc(pts))),d,m,b);if(o.material.bumpMap)lay(o.geometry);return o};
 const slab=(pts,z0,z1,m,b)=>k.put(k.scene,plate(map(L,pts,110.3),z1-z0,m,b),0,0,z0);
 /* raised cover: outer outline at height a, flat top with the inner outline at height c */
 const cover=(g,outer,inner,a,c,m)=>{let o=rc(outer,9),n=rc(inner,9);if(T.ShapeUtils.area(clean(n).map(p=>new T.Vector2(...p)))<0){o.reverse();n.reverse()}
  const v=[],N=o.length,cap=clean(n).map(p=>new T.Vector2(...p));for(let i=0;i<N;i++){const j=(i+1)%N;v.push(...o[i],a,...o[j],a,...n[j],c,...o[i],a,...n[j],c,...n[i],c)}
  for(const t of T.ShapeUtils.triangulateShape(cap,[]))for(const i of t)v.push(cap[i].x,cap[i].y,c);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('uv',new T.Float32BufferAttribute(v.filter((_,i)=>i%3<2),2));q.computeVertexNormals();
  /* soften the rounded corners, keep the hard folds */
  const pa=q.attributes.position,na=q.attributes.normal,h={};for(let i=0;i<pa.count;i++)(h[[pa.getX(i),pa.getY(i),pa.getZ(i)].map(x=>x.toFixed(3))]??=[]).push(i);
  const src=na.array.slice(),at=i=>new T.Vector3(src[3*i],src[3*i+1],src[3*i+2]);for(const l of Object.values(h))for(const i of l){const me=at(i),s=new T.Vector3;for(const j of l){const e=at(j);if(e.dot(me)>.975)s.add(e)}s.normalize();na.setXYZ(i,s.x,s.y,s.z)}
  lay(q);const w=k.mesh(q,m);g.add(w);return w};
 const bend=(o,f)=>{const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...f(p.getX(i),p.getY(i),p.getZ(i)));o.geometry.computeVertexNormals();return o};
 const tube=(pts,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',.12),60,r,12),m);
 const G=(...o)=>{const g=new T.Group;for(const [x,a=0,b=0,c=0] of o)k.put(g,x,a,b,c);return g};
 /* height of the surface under a point of a side, so parts sit on the slopes */
 let tilt=null;const ray=new T.Raycaster,down=(g,x,y)=>{k.scene.updateMatrixWorld(true);const a=g.localToWorld(new T.Vector3(x,y,9)),n=g.localToWorld(new T.Vector3(x,y,0)).sub(a).normalize();ray.set(a,n);const h=ray.intersectObjects(k.scene.children,true)[0];tilt=h?h.face.normal.clone().transformDirection(h.object.matrixWorld).transformDirection(g.matrixWorld.clone().invert()):null;return h?9-h.distance:0};
 const on=(g,o,[x,y],lift=0)=>k.put(g,o,x,y,down(g,x,y)+lift);
 const bolt=(g,p)=>{const o=on(g,screw(.115),p);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),tilt);return o};
 const tx=(s,h=.065,o={})=>k.text(s,{h,...o});

 /* ---- small parts ---- */
 const screw=(r=.1,m=BLK)=>{const g=G([k.cyl(r*1.25,.012,DEEP)],[k.cyl(r,.035,m,{top:r*.86})]),c=m==BLK?'#4a4d50':'#5b5650';for(const a of [0,1]){const b=k.box(r*1.05,r*.2,.006,c);b.rotation.z=a*Math.PI/2+.4;k.put(g,b,0,0,.036)}return g};
 const pan=()=>G([k.cyl(.2,.03,BLK)],[k.cyl(.15,.09,BLK,{top:.12}),0,0,.03],[k.box(.17,.035,.008,'#3d4043'),0,0,.12],[k.box(.035,.17,.008,'#3d4043'),0,0,.12]);
 const btn=(r,o=r*1.36)=>{const c=k.cyl(r*.94,.1,RUB,{top:r*.88});return G([k.ring(o,r,.035,'#101112')],[k.cyl(o,.006,DEEP)],[c],[k.ring(r*.5,r*.42,.012,'#33363a'),0,0,.1],[k.ring(r*.2,r*.13,.02,'#33363a'),0,0,.1])};
 const led=(r=.05,m=LAMP)=>G([k.cyl(r*1.25,.008,DEEP)],[k.cyl(r,.03,m,{top:r*.8})]);
 /* toggle in a long slot. at: 1 up, 0 centre, -1 down */
 const tog=(w=.17,h=.33,at=1,o={})=>{const g=G([k.rbox(w,h,.03,w/2,o.m||'#101112',.01)],[k.rbox(w*.62,h*.74,.034,w*.31,DEEP,0)]),l=o.l||.09,s=new T.Group,c=k.cyl(w*.2,l,o.c||BLK,{top:w*.26});s.add(c);const b=k.mesh(new T.SphereGeometry(w*.27,18,12),o.c||BLK);k.put(s,b,0,0,l);s.rotation.x=-at*.6;k.put(g,s,0,at*h*.05,.02);g.userData.lever=s;return g};
 const bat=()=>{const s=G([k.cyl(.035,.2,CH,{top:.05})]);k.put(s,k.mesh(new T.SphereGeometry(.052,16,12),CH),0,0,.2);s.rotation.x=.25;const g=G([k.cyl(.085,.03,NI,{seg:6})],[k.cyl(.06,.06,NI)],[s,0,0,.03]);g.userData.lever=s;return g};
 const pot=(r=.17,h=.34)=>{const g=G([k.cyl(r*1.2,.03,DEEP)],[k.cyl(r*1.08,.1,BLK,{top:r}),0,0,.02],[k.cyl(r*.97,h,BLK,{top:r*.86}),0,0,.05]);for(let i=0;i<32;i++){const a=i/32*Math.PI*2,q=k.box(.014,.03,h*.85,BLK);k.put(g,q,Math.cos(a)*r*.93,Math.sin(a)*r*.93,h*.5+.05);q.rotation.z=a+Math.PI/2}k.put(g,k.cyl(.022,.012,WH),0,r*.6,h+.05);return g};
 const pointer=(r,a)=>{const g=G([k.cyl(r*1.12,.03,DEEP)],[k.cyl(r,.12,BLK)]),b=G([k.rbox(r*.5,r*1.84,.2,r*.18,BLK),0,0,.1],[k.box(.03,r*.8,.008,WH),0,r*.44,.301]);b.rotation.z=a;g.add(b);return g};
 const pinset={4:[[-1,1],[1,1],[-1,-1],[1,-1]].map(p=>p.map(v=>v*.3)),6:[...Array(5)].map((_,i)=>{const a=(i/5+.05)*Math.PI*2;return [Math.cos(a)*.52,Math.sin(a)*.52]}).concat([[0,0]])};
 const rows=(...n)=>n.flatMap((c,j)=>[...Array(c)].map((_,i)=>[(i-(c-1)/2)*1.24/Math.max(...n),((n.length-1)/2-j)*1.1/Math.max(3,n.length)]));pinset[10]=rows(3,4,3);pinset[12]=rows(4,4,4);pinset[20]=rows(4,6,6,4);
 /* round push-pull connector, socket side */
 const round=(r,n)=>{const i=r*.66,g=G([k.cyl(r,.05,NI,{top:r*.96})],[k.ring(r*.95,i,.1,NI),0,0,.05],[k.ring(r*.8,i,.05,NI),0,0,.15],[k.cyl(i,.06,'#1c1e20')]);for(let a=0;a<4;a++){const q=k.box(r*.14,r*.2,.02,'#4d4a45');q.position.set(Math.cos(a*Math.PI/2+.6)*i*1.06,Math.sin(a*Math.PI/2+.6)*i*1.06,.195);q.rotation.z=a*Math.PI/2+.6;g.add(q)}
  for(const [x,y] of pinset[n])k.put(g,k.cyl(Math.min(.026,i*.085),.05,GOLD,{seg:10}),x*i,y*i,.05);return g};
 const bnc=()=>{const s=.225,g=G([k.cyl(.27,.03,NI,{seg:6})],[k.cyl(s,.1,NI,{top:s*.95}),0,0,.02],[k.ring(s*.84,s*.68,.32,CH),0,0,.1],[k.cyl(s*.68,.3,WH),0,0,.04],[k.ring(s*.36,s*.2,.04,'#d8d4c8'),0,0,.34],[k.cyl(.022,.05,GOLD),0,0,.34]);for(const a of [-1,1]){const q=k.cyl(.035,.09,CH,{seg:14});q.rotation.y=a*Math.PI/2;k.put(g,q,a*s*.8,0,.3)}return g};
 const ang=(n,a0,a1)=>[...Array(n)].map((_,i)=>(a0+(a1-a0)*i/(n-1))*Math.PI/180);
 /* XLR sockets and plug; holes and pins at the true angles seen from outside */
 const xlrF=(r,as,o={})=>{const g=G([k.ring(r,r*.86,.1,CH)],[k.ring(r*.88,r*.76,.16,NI)],[k.cyl(r*.78,.02,DEEP)],[k.cyl(r*.66,.12,'#26292b')]);for(const a of as)k.put(g,k.cyl(r*(o.h||.13),.006,'#000000'),Math.cos(a)*r*.36,Math.sin(a)*r*.36,.12);if(as.length==5)k.put(g,k.box(r*.2,r*.12,.01,'#000000'),0,r*.52,.12);return g};
 const cable=(id,g,o,p,q)=>k.part(id,k.put(g,o,...p),q);

 /* ================= body ================= */
 const arch=[[930,1028,18],[858,908,40],[800,855,40],[740,828,60],[690,819,40],[470,819,60],[385,850,60],[330,905,60],[280,998,8]];
 slab([[155,386],[850,337],[1024,333],[1024,409],[1284,409],[1328,590,6],[1322,634,4],[1216,694,10],[1182,716,8],[1182,1028],...arch,[155,1000]],-1.55,1.5,BODY,.03);
 for(const s of [-1,1]){slab([[1020,334],[1262,332],[1272,350,10],[1286,414],[1020,414]],s>0?.82:-1.55,s>0?1.5:-.82,BODY,.05);
  k.put(k.scene,k.box(1.0,.05,.1,BLK),4.2,1.98,s*.88)}
 /* side frames: the lip that stands proud of the rear panels */
 const rear=[[1290,330,32],[1320,352,30],[1378,592,28],[1368,625,16],[1226,706,12],[1217,726,8],[1217,1030,4]];
 slab([[70,392,38],[850,335],...rear,...arch,[72,1000,8]],1.48,1.66,BODY,.035);
 slab([[70,392,38],[850,335],...rear,...arch,[168,1000,8],[168,805],[119,750],[66,748]],-1.66,-1.48,BODY,.035);
 /* nose with the notch for the lens connector and the front microphone */
 const ft=k.face(null,'front',LX(66),0,0);
 k.put(ft,plate(map(F,[[332,642,6],[888,642,6],[888,1668,4],[405,1668],[420,1500],[505,1410],[332,1252]],184.5),.86,PANEL,.03),0,0,-.86);
 k.put(ft,bend(plate(map(F,[[505,1410,12],[362,1262,4],[885,1262,10],[885,1660,8],[408,1660,8],[422,1500,14]],184.5),.3,PANEL,.03),(x,y,z)=>{const t=Math.max(0,Math.min(1,(F(0,1262)[1]-y)/1.2));return [x,y,z>.1?z-.27+t*.2:z]}),0,0,0);
 const nose=(x,y)=>{const t=Math.max(0,Math.min(1,(F(0,1262)[1]-F(0,y)[1])/1.2));return y<1262?0:.03+t*.2};
 /* front foot, rear foot */
 slab([[75,996],[250,996],[250,1018],[236,1030,4],[82,1030,8]],-1.08,1.08,BLK,.04);
 slab([[855,890],[868,890],[930,1000],[930,1014],[858,1014,6]],-1.36,1.36,BLK,.03);slab([[912,1000],[979,1012],[979,1030,6],[915,1030,4]],-.7,.7,BLK,.03);
 slab([[1124,1020],[1261,1020],[1257,1030,5],[1126,1030,4]],-1.07,1.07,BLK,.02);

 /* ---- left cover ---- */
 const gl=k.face(null,'left'),cl=map(L,[[76,404,40],[888,352,45],[1076,664,50],[640,764,90],[430,812,120],[318,888,90],[248,992,14],[78,992,10]],110.3);
 cover(gl,cl,map(L,[[92,462,30],[812,406,45],[922,622,38],[610,672,90],[420,738,120],[312,820,90],[240,984,8],[92,984,6]],110.3),1.66,2.03,COVER);
 {const o=cl.map(([x,y,r])=>[x,y,r]);gl.add(k.put(gl,plate(o,.02,DEEP,0),0,0,1.655))}
 /* lower left housing */
 cover(gl,map(L,[[786,768,45],[1000,728,90],[1218,711],[1218,1030],[950,1030,24],[800,848,45]],110.3),map(L,[[884,802,24],[1010,777,90],[1218,757],[1218,1012],[996,1012,24],[890,846,26]],110.3),1.655,1.95,BODY);
 /* USER 4 plate */
 on(gl,plate(map(L,[[1030,411,9],[1249,411,9],[1291,580,12],[1165,655,10]],110.3),.035,PANEL,.01),[0,0]).position.z=1.655;
 for(const [x,y] of [[1038,420],[1239,421],[1280,577],[1166,644]])on(gl,k.cyl(.05,.012,'#3a3d40',{top:.04}),L(x,y));
 for(const [x,y] of [[199,419],[704,386],[387,803],[106,884],[843,831],[1143,998],[1232,360],[1298,607]])bolt(gl,L(x,y));
 /* ---- right cover ---- */
 const gr=k.face(null,'right'),co=[...map(R2,[[727,452,45]],132.3),...map(R1,[[505,384,45],[322,765,42]],132.3),...map(R2,[[150,888,90],[430,968,70],[552,1150,20],[667,1152,6],[668,925,6],[727,860,8]],132.3)],
  ci=[...map(R2,[[690,525,34]],132.3),...map(R1,[[672,458,45],[543,696,42]],132.3),...map(R2,[[200,792,90],[468,868,70],[590,1112,24],[660,1130,8],[661,918,8],[686,868,10]],132.3)];
 cover(gr,co,ci,1.66,2.5,COVER);
 /* lower right housing with the network door, and the plate the video connectors sit in */
 cover(gr,map(R1,[[275,800],[330,790,20],[700,878,50],[745,930,42],[560,1180,60],[275,1194]],132.3),map(R1,[[275,885],[330,885,20],[588,930,36],[626,988,36],[520,1132,50],[275,1150]],132.3),1.655,2.86,BODY);
 /* louvred air outlet on the slope of the right cover */
 {const a=new T.Vector3(co[1][0],co[1][1],1.66),b=new T.Vector3(co[2][0],co[2][1],1.66),c=new T.Vector3(ci[1][0],ci[1][1],2.5),q=G();gr.add(q);const u=b.clone().sub(a).normalize(),n=u.clone().cross(c.clone().sub(a)).normalize();if(n.z<0)n.negate();const v=n.clone().cross(u);q.matrixAutoUpdate=false;q.matrix.makeBasis(u,v,n).setPosition(a);
  const loc=(x,y)=>{const p=R1(x,y),z=a.z-(n.x*(p[0]-a.x)+n.y*(p[1]-a.y))/n.z,d=new T.Vector3(p[0],p[1],z).sub(a);return [d.dot(u),d.dot(v)]};
  const out=[[500,430,26],[632,487,14],[545,664,14],[360,721,18]],inn=[[506,442,12],[617,492,10],[532,654,10],[376,705,12]],s=k.shape(clean(rc(out.map(([x,y,r])=>[...loc(x,y),r/132.3]))));s.holes.push(k.shape(clean(rc(inn.map(([x,y,r])=>[...loc(x,y),r/132.3])))));
  q.add(k.ext(s,.07,BLK,.02));k.put(q,k.plate(inn.map(p=>loc(...p)),.02,DEEP,0),0,0,.004);
  for(let y=462;y<700;y+=17){const e=(p,r)=>p[0]+(r-p[1])*0,xl=y<705?506-(y-442)*.494:376,xr=y<492?506+(y-442)*2.2:y<654?617-(y-492)*.525:532-(y-654)*3.05,xa=loc(xl+3,y),xb=loc(xr-3,y),w=Math.hypot(xb[0]-xa[0],xb[1]-xa[1]);if(xr-xl<12)continue;const o=k.box(w,.075,.03,BLK);o.position.set((xa[0]+xb[0])/2,(xa[1]+xb[1])/2,.045);o.rotation.z=Math.atan2(xb[1]-xa[1],xb[0]-xa[0]);o.rotateX(-.55);q.add(o)}}
 for(const [f,x,y] of [[R2,29,423],[R2,749,471],[R2,478,959],[R1,219,392],[R1,686,958],[R1,325,1160]])bolt(gr,f(x,y));

 /* ================= left controls ================= */
 const lt=(s,x,y,h,o,lift=.012)=>on(gl,tx(s,h,o),L(x,y),lift),lp=(id,o,x,y,q)=>k.part(id,on(gl,o,L(x,y)),q);
 /* printed table with the meaning of the dial positions */
 {const [x0,y0]=E(221,341),[x1,y1]=E(469,506),w=x1-x0,hh=y0-y1,q=G([k.rbox(w,hh,.014,.03,'#101112',0)],[k.frame(w,hh,.008,.016,.04,WH),0,0,.012]),at=(x,y)=>[E(x,y)[0]-(x0+x1)/2,E(x,y)[1]-(y0+y1)/2],put=(s,x,y,h,o)=>k.put(q,tx(s,h,o),...at(x,y),.016);
  put('ND',244,365,.075);put('CC',443,365,.075);k.put(q,k.frame(.49,.13,.004,.012,0,WH),...at(343,365),.014);put('FILTER',343,365,.092);
  [['1','CAP','3200K','A'],['2','CLEAR','4300K','B'],['3','1/4ND','6300K','C'],['4','1/16ND','CROSS','D'],['5','1/64ND','DF0','E']].forEach(([a,b,c,d],i)=>{const y=390+24*i;for(const [t,x] of [[a,243],[d,445]]){k.put(q,k.frame(.096,.1,.004,.01,.015,WH),...at(x,y),.014);put(t,x,y,.066)}put(b,260,y,.072,{align:'left'});put(c,428,y,.072,{align:'right'})});
  k.part('ftable',k.put(gl,q,(x0+x1)/2,(y0+y1)/2,down(gl,(x0+x1)/2,(y0+y1)/2)))}
 on(gl,k.rbox(.16,.045,.008,.022,WH,0),E(172,342),.0);
 k.part('focal',on(gl,G([k.ring(.066,.046,.006,WH)],[k.box(.018,.27,.007,WH)]),E(424,623)));
 /* silver switch strip that runs out into the bright line */
 {const Z=2.03,o=k.put(gl,plate(map(L,[[101,769,3],[355,705],[500,672,40],[884,595,2],[888,607,2],[500,690,60],[420,722,50],[344,766,40],[310,775,20],[104,826,3]],110.3),.15,SIL,.03),0,0,Z-.05);bend(o,(x,y,z)=>{const t=Math.max(0,Math.min(1,(x-LX(355))/(LX(520)-LX(355))));return [x,y,z>.08?z*(1-t*.5):z]});
  const a=.242,s=k.group(gl,...L(227,767),Z+.1);s.rotation.z=a;const D=(x,y)=>{const p=L(90+x/4,690+y/4),dx=p[0]-LX(227),dy=p[1]-LY(767);return [dx*Math.cos(a)+dy*Math.sin(a),-dx*Math.sin(a)+dy*Math.cos(a)]};
  k.put(s,k.rbox(2.18,.5,.012,.04,'#7b7e82',0),...D(610,268),0);
  for(const [x,y] of [[108,378],[1062,125]])k.put(s,k.rbox(.09,.4,.05,.04,SIL),...D(x,y),0);
  for(const [id,x,y,at,l,tx1,ty,ti,wx,wy] of [['dispchk',235,347,0,'OFF\nON\nCHK',300,308,'DISP/\nMODE CHK',95,225],['gain',478,290,-1,'L\nM\nH',540,268,'GAIN',440,173],['output',662,245,-1,'CAM\nBARS\nTEST',725,205,'OUTPUT',632,128],['whitebal',880,190,-1,'B\nA\nPRST',945,158,'WHITE BAL',858,75]]){
   const q=G([k.rbox(.23,.42,.03,.08,SIL)]);const g=tog(.15,.32,at,{l:.01});k.put(q,g,0,0,.008);q.userData.lever=g.userData.lever;k.part(id,k.put(s,q,...D(x,y),.0));
   k.put(s,tx(l,.05,{color:'#17191b',align:'left'}),...D(tx1,ty+6),.02);const w=D(wx,wy),n=k.group(gl,LX(227)+w[0]*Math.cos(a)-w[1]*Math.sin(a),LY(767)+w[0]*Math.sin(a)+w[1]*Math.cos(a),Z+.012);n.rotation.z=a;n.add(tx(ti,.062,ti.includes('\n')?{align:'left'}:{}))}}
 lp('menu',btn(.165,.225),163,865,{press:1});lt('MENU',163,832,.07);lp('user2',btn(.165,.235),231,849,{press:1});lt('USER 2',231,810,.07);
 /* card door: opens when the slot or its lamp is selected */
 {const z=down(gl,...L(166,940));k.put(gl,k.rbox(1.31,.62,.014,.05,DEEP,0),...L(166,938),z);
  const slot=G([k.frame(.86,.15,.03,.02,.03,'#4a4d50')],[k.box(.8,.09,.01,'#000000')],[k.box(.7,.03,.02,'#2a5fa8')]);k.part('sd',k.put(gl,slot,...L(176,944),z+.014),{zoom:6});k.part('busy',k.put(gl,led(.035,mt('#e58a2a',{roughness:.4})),...L(114,944),z+.014),{zoom:6});
  const h=k.group(gl,LX(166),LY(910),z+.02),d=G([k.rbox(1.26,.56,.05,.04,BLK),0,-.29,0]);for(const x of [-.3,.32])k.put(d,k.box(.14,.09,.02,'#0f1011'),x,-.055,.045);k.put(d,plate([[-.24,.08,.02],[.24,.08,.02],[.18,-.08,.05],[-.18,-.08,.05]],.04,'#3c3f42',.01),0,-.535,.03);k.put(d,tx('SD card',.075,{color:'#7d8285'}),0,-.25,.052);k.part('sd',k.put(h,d,0,0,0));
  k.scene.onBeforeRender=()=>{const o=/^#(sd|busy)$/.test(location.hash),r=o?-1.95:0;if(h.rotation.x!=r){h.rotation.x=r;h.updateMatrixWorld(true)}}}
 const stud=(r=1)=>G([k.cyl(.27,.05,BLK)],[k.cyl(.2,.1,CH,{top:.16}),0,0,.03],[k.cyl(.1,.24,CH),0,0,.1],[k.cyl(.17,.09,CH,{top:.15}),0,0,.33],[k.cyl(.06,.012,'#5d6064',{seg:6}),0,0,.415]);
 lp('strapl',stud(),1175,370);lp('user4',btn(.165,.2),1175,463,{press:1});lt('USER 4',1175,427,.068);
 k.part('dc25',on(gl,G([plate([[-.76,.33,.05],[.56,.33,.08],[.69,-.31,.05],[-.42,-.31,.08]],.03,'#0e0f10',.01)],[plate([[-.69,.28,.05],[.53,.28,.06],[.64,-.27,.04],[-.39,-.27,.06]],.075,RUB,.03),0,0,.01]),L(1175,529)));
 lt('–      +',1176,574,.06);lt('DC OUT 12V 2.5A',1180,586,.066);
 {const z=down(gl,...L(1014,920)),q=k.group(gl,...L(1014,920),z);k.put(q,k.frame(.66,.52,.03,.02,.04,BLK));k.put(q,k.rbox(.62,.48,.012,.03,DEEP,0));k.part('pwrlamp',k.put(q,led(.035,ON),.0,.13,.012),{zoom:6});
  const s=tog(.15,.32,0);s.rotation.z=Math.PI/2;k.part('power',k.put(q,s,0,-.08,.01),{zoom:6});k.put(q,k.rbox(.055,.46,.07,.02,BLK),-.28,0,.01);
  const c=k.mesh(new T.PlaneGeometry(.56,.46),mt('#9fb0b8',{transparent:true,opacity:.14,roughness:.1,name:'flip'}));c.castShadow=false;c.raycast=()=>{};k.put(q,c,.03,0,.24);
  lt('POWER',1014,884,.068);lt('CCU',988,957,.066);lt('EXT',1041,957,.066)}

 /* ================= right controls ================= */
 const rp=(id,o,p,q)=>k.part(id,on(gr,o,p),q);
 {rp('number',G([k.rbox(1.02,1.02,.03,.03,DEEP,.01)],[tx('1',.62),0,0,.035]),R2(575,701))}
 rp('user3',btn(.16,.225),R2(573,950),{press:1});on(gr,tx('USER 3',.082),S(1231,949),.012);on(gr,tx('MIC',.078),S(1303,1106),.012);
 /* network door with its three hinges */
 {const q=G([plate([[297,907,4],[500,935,16],[513,952,12],[513,1108,12],[297,1108,4]].map(([x,y,r])=>[...R1(x,y),r/132.3]),.045,RUB,.015)]);const z=2.82;k.put(q,tx('LAN',.1,{color:'#b4b8ba'}),...S(179,1054),.047);
  k.part('lan',k.put(gr,q,0,0,z),{zoom:9});for(const y of [930,1013,1098]){const c=k.cyl(.05,.3,BLK);c.rotation.x=Math.PI/2;k.put(gr,c,R1(290,0)[0],R1(0,y)[1]+.15,z)}}
 /* camera cable connector on its turning block: a dome that slopes away at the top */
 {const b=k.group(gr,...R1(291,505),1.66),f=G([k.cyl(.77,.1,BLK)],[k.cyl(.64,.14,BLK),0,0,.02]),a=G(),t=-.434;a.rotation.z=t;f.add(a);
  const arc=Array.from({length:25},(_,i)=>{const w=i/24*Math.PI;return [Math.cos(w)*.57,Math.sin(w)*.57]});
  k.put(a,k.ext(k.shape([[.57,-.09],[.535,-1.13],[-.535,-1.13],[-.57,-.09]]),1.16,BODY,.02),0,0,.04);
  {const o=k.ext(k.shape([[-.57,-.09],[.57,-.09],...arc]),1.16,BODY,0);k.put(a,bend(o,(x,y,z)=>[x,y,z>.5?z-Math.max(0,y+.09)*.72:z]),0,0,.04)}
  k.put(a,tx('OPT FIBER',.085),0,-.93,1.245);
  const e=k.group(a,0,-1.13,.62);e.rotation.x=Math.PI/2;const add=(o,x,y,z)=>k.put(e,o,x,y,z);
  if(ver!='lemo'){add(k.rbox(1.02,1.1,.06,.05,NI),0,0,0);for(const x of [-1,1])for(const y of [-1,1])add(screw(.075,CH),x*.4,y*.44,.06);
   add(k.cyl(.4,.08,NI),0,0,.05);add(k.ring(.36,.27,.5,NI),0,0,.1);add(k.ring(.385,.3,.08,NI),0,0,.42);add(k.cyl(.27,.38,'#2a2622'),0,0,.1);add(k.ring(.275,.25,.03,mt('#b5542a')),0,0,.56);
   for(const [x,y,m,r] of [[0,.12,WH,.05],[0,-.12,WH,.05],[-.13,0,GOLD,.042],[.13,0,GOLD,.042],[-.12,.12,GOLD,.026],[.12,.12,GOLD,.026]])add(k.cyl(r,.05,m),x,y,.47)}
  else{add(k.rbox(1.0,1.0,.12,.04,BLK),0,0,0);for(const x of [-1,1])for(const y of [-1,1])add(k.cyl(.09,.08,CH,{top:.07}),x*.4,y*.38,.12);
   add(k.cyl(.385,.62,NI),0,0,.1);add(k.cyl(.03,.02,DEEP),0,0,.72);
   add(k.cyl(.4,.17,BLK),0,0,.56);add(k.cyl(.37,.06,BLK),0,0,.73);add(k.cyl(.41,.04,BLK),0,0,.78);add(k.cyl(.38,.05,BLK),0,0,.82);add(k.cyl(.4,.18,BLK,{top:.36}),0,0,.86);add(k.cyl(.36,.1,BLK,{top:.19}),0,0,1.04);
   add(k.cyl(.09,.1,BLK),0,0,1.13);add(k.cyl(.16,.05,BLK),0,0,1.22);
   e.add(tube([[.44,0,.1],[.75,.0,.16],[1.02,0,.42],[1.12,0,.8],[.98,0,1.1],[.7,0,1.16],[.4,0,.98]],.028,BLK))}
  k.part('fiber',k.put(b,f,0,0,0),{zoom:11,az:.55})}
 /* printed names of the video connectors, on the rear edge of this side */
 for(const [n,x,y,ly,e] of [['HD\nSDI 1',61,1004,967,987],['HD\nSDI 2',61,1091,1054,1076],['AUX',61,1188,1140,1180]]){on(gr,tx(n,.082),S(x,y),.014);const [a,b]=S(56,ly),[c]=S(86,ly),[,d]=S(56,e);on(gr,k.box(c-a,.016,.004,WH),[(a+c)/2,b],.006);on(gr,k.box(.016,b-d,.004,WH),[a,(b+d)/2],.006)}
 /* lens connector on the slanted wall of the front notch */
 {const n=new T.Vector3(0,.687,-.727),v=new T.Vector3(0,.727,.687),u=v.clone().cross(n),o=G();k.scene.add(o);o.matrixAutoUpdate=false;o.matrix.makeBasis(u,v,n).setPosition(LX(66)+.36,F(0,1455)[1],F(462,0)[0]);
  o.add(k.rbox(.8,.62,.02,.04,PANEL,.005));for(const [x,y] of [[.27,.21],[-.24,-.22]])k.put(o,screw(.05),x,y,.02);
  k.part('lens',k.put(o,round(.2,12),0,0,.02),{zoom:8,az:.5,el:.1})}
 /* front microphone, set back beside the right cover */
 {const q=k.face(null,'front',LX(155)-.02,0,0),z=(x,y)=>F(x,y);k.put(q,plate(map(F,[[250,1440,6],[330,1412,4],[415,1412],[415,1655],[270,1655,20],[250,1600,10]],184.5),.6,BODY,.03),0,0,-.6);
  const m=xlrF(.36,[60,0,-60].map(a=>a*Math.PI/180));k.put(m,k.ring(.4,.35,.05,CH),0,0,0);k.put(m,k.rbox(.22,.34,.07,.04,NI),-.46,0,.02);const t=tx('PUSH',.07,{color:'#26292b'});t.rotation.z=Math.PI/2;k.put(m,t,-.46,0,.094);
  k.part('micf',k.put(q,m,...z(348,1530),.0),{zoom:7,az:-.45});for(const [x,y] of [[413,1484],[281,1579]])k.put(q,screw(.055),...z(x,y),0)}
 /* ================= front ================= */
 {const g=ft,p=(id,o,x,y,q,z=nose(x,y))=>k.part(id,k.put(g,o,...F(x,y),z),q),t=(s,x,y,h=.068,o)=>k.put(g,tx(s,h,o),...F(x,y),nose(x,y)+.03);
  /* mount: lobed base, toothed ring, bayonet flange, filter port and glass */
  const m=G();{const s=[];for(let i=0;i<180;i++){const a=i/90*Math.PI,c=Math.cos(a),q=Math.sin(a);let r=1.24;for(const [x,y] of [[.905,.9],[-.905,.9],[.905,-.9],[-.905,-.9]]){const d=c*x+q*y,e=Math.abs(-q*x+c*y);if(d>0&&e<.2)r=Math.max(r,d+Math.sqrt(.04-e*e))}s.push([c*r,q*r])}m.add(k.plate(s,.08,BLK,.02))}
  for(const x of [-1,1])for(const y of [-1,1])k.put(m,screw(.085),x*.905,y*.9,.08);
  k.put(m,k.ring(1.03,.9,.4,BLK),0,0,.02);for(let i=0;i<96;i++){const a=i/96*Math.PI*2,q=k.box(.035,.034,.36,BLK);q.position.set(Math.cos(a)*1.04,Math.sin(a)*1.04,.22);q.rotation.z=a;m.add(q)}
  k.put(m,k.ring(.9,.72,.3,SIL),0,0,.05);for(const [a,b] of [[22,68],[112,158],[-68,-22],[-158,-112]]){const s=new T.Shape,c=Math.PI/180;s.absarc(0,0,.87,a*c,b*c);s.absarc(0,0,.76,b*c,a*c,true);k.put(m,k.ext(s,.012,'#33363a',0),0,0,.348)}
  for(const x of [-.135,.135])k.put(m,k.cyl(.045,.02,DEEP),x,.8,.345);k.put(m,k.cyl(.05,.05,CH),-.84,-.49,.34);
  k.put(m,k.cyl(.73,.1,DEEP),0,0,0);k.put(m,k.ring(.7,.5,.03,'#1d1f21'),0,0,.1);for(const a of [30,150,270])k.put(m,screw(.045),Math.cos(a*Math.PI/180)*.61,Math.sin(a*Math.PI/180)*.61,.13);
  {const s=[];for(let i=0;i<64;i++){const a=i/32*Math.PI;s.push([Math.cos(a)*.49,Math.max(-.415,Math.min(.415,Math.sin(a)*.49))])}k.put(m,k.plate(s,.02,mt('#1c3442',{metalness:.7,roughness:.08}),0),0,0,.105)}
  p('mount',m,610,1085,{zoom:10},0);
  p('lever',plate([[195,-40,8],[272,-118,16],[262,-168,14],[215,-160,14],[132,-148,8],[165,-110,8]].map(([x,y,r])=>[x/184.5,y/184.5,r/184.5]),.3,BLK,.04),610,1085,{},.08);
  p('clamp',G([k.rbox(.44,.44,.08,.03,BLK)],[k.box(.12,.44,.3,BLK),-.14,0,0],[k.box(.12,.44,.3,BLK),.14,0,0],[k.box(.44,.44,.05,BLK),0,0,.26],[screw(.06),0,0,.31]),364,748,{},0);
  k.put(g,G([k.ring(.33,.25,.04,BLK)],[k.ring(.25,.18,.02,'#101112')],[k.cyl(.18,.05,RUB)]),...F(806,778),0);k.put(g,k.box(3.0,.015,.006,DEEP),...F(610,707),0);
  /* plate that closes the handle post */
  {const q=k.group(g,0,0,-.26);k.put(q,plate(map(F,[[380,655,4],[424,572,12],[796,572,12],[840,655,4]],184.5),.14,BODY,.03),0,0,-.08);for(const x of [463,755])k.put(q,screw(.115),...F(x,621),.06)}
  /* the two filter dials on one axis: CC behind, ND in front, in a round recess */
  {const q=k.group(g,...N(751,284),-(E(104,0)[0]-LX(66))),dial=(r,d,n,w,ls)=>{const o=G([k.cyl(r*.985,d,BLK)]);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=k.box(r*.05,2*Math.PI*r/n*w,d*.96,BLK);c.position.set(Math.cos(a)*r,Math.sin(a)*r,d/2);c.rotation.z=a;o.add(c)}
    ls.forEach((s,i)=>{const a=i/5*Math.PI*2,h=G([k.cyl(.062,.01,'#17191b')],[tx(s,.085),0,0,.012]);h.position.set(Math.cos(a)*r*1.02,Math.sin(a)*r*1.02,d/2);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(-Math.sin(a),Math.cos(a),0),new T.Vector3(Math.cos(a),Math.sin(a),0)));o.add(h)});return o};
   k.put(q,k.ring(.44,.36,.05,BLK),0,0,-.07);
   const cc=dial(.39,.21,72,.5,['A','B','C','D','E']),nd=dial(.272,.22,56,.5,['1','2','3','4','5']);k.put(nd,k.cyl(.262,.02,BLK),0,0,.215);k.put(nd,k.ring(.262,.25,.006,'#33363a'),0,0,.232);
   k.part('cc',k.put(q,cc,0,0,-.18),{turn:1,az:.45});k.part('nd',k.put(q,nd,0,0,.05),{turn:1,az:.45})}
  const sh=G([k.frame(.52,.88,.05,.05,.06,BLK)],[k.rbox(.44,.8,.01,.04,DEEP,0)]),rk=G([k.rbox(.4,.6,.13,.03,'#1f2123'),0,.06,0],[k.box(.34,.02,.01,'#4a4d50'),0,-.18,.13]);rk.rotation.x=.12;sh.add(rk);sh.userData.lever=rk;
  p('shutter',sh,610,1464);t('SHUTTER',610,1372);t('OFF',673,1459,.064,{align:'left'});t('ON',673,1482,.064,{align:'left'});t('SEL',673,1503,.064,{align:'left'});
  p('user1',btn(.2,.255),503,1554,{press:1});t('USER 1',503,1487);
  {const w=G([k.cyl(.23,.1,BLK)]);for(let i=0;i<40;i++){const a=i/40*Math.PI*2,q=k.box(.02,.02,.1,'#3a3d40');k.put(w,q,Math.cos(a)*.23,Math.sin(a)*.23,.05)}k.put(w,k.box(.02,.1,.01,WH),0,-.15,.1);p('incomf',w,691,1588,{turn:1});k.put(g,k.rbox(.66,.37,.14,.03,PANEL,.02),...F(690,1562),nose(690,1578));k.put(g,tx('INCOM LEVEL',.066),...F(687,1578),nose(687,1578)+.145);t('0',691,1642,.05)}
  p('wbbal',(()=>{const q=G([k.rbox(.6,.68,.03,.22,BLK)],[k.rbox(.46,.54,.034,.17,DEEP,0)]),l=tog(.17,.32,0);k.put(q,l,0,0,.02);q.userData.lever=l.userData.lever;return q})(),812,1414);
  t('AUTO\nW/B BAL',812,1330,.064);t('AWB ↑',726,1393,.06);t('ABB ↓',728,1436,.06);
  {const q=G([k.cyl(.31,.03,DEEP)],[k.cyl(.24,.24,BLK)],[k.cyl(.17,.012,RUB),0,0,.24]);for(let i=0;i<30;i++){const a=i/30*Math.PI*2,b=k.box(.05,.028,.22,BLK);b.rotation.z=a;k.put(q,b,Math.cos(a)*.25,Math.sin(a)*.25,.12)}p('select',q,812,1554,{turn:1},nose(812,1554)-.16);k.put(g,k.ring(.33,.29,.02,BLK),...F(812,1554),nose(812,1554)+.02)}t('SELECT',812,1487);
  for(const x of [555,770])k.put(g,screw(.1),...F(x,1634),nose(x,1634)+.02);
  }
 /* ================= underside ================= */
 {const f=y=>k.face(null,'bottom',0,y,0),pl=(a,d,m,b)=>plate(a.map(([x,y,r])=>[...U(x,y),(r||0)/137.4]),d,m,b),sc=(g,l,r=.1,m=BLK)=>{for(const [x,y] of l)k.put(g,screw(r,m),...U(x,y),0)};
  /* tripod shoe: two rails, the wedge plate and its screws */
  const a=f(LY(1030)),t=G([pl([[103,153,4],[327,153,4],[327,185,4],[103,185,4]],.07,BLK,.02)],[pl([[103,421,4],[327,421,4],[327,450,4],[103,450,4]],.07,BLK,.02)],[pl([[107,187],[323,187],[323,419],[107,419]],.012,'#1b1d1f',0)],[pl([[112,268,6],[306,215,6],[306,388,6],[250,366],[242,300,22],[206,276,24],[183,356,4],[112,335,6]],.04,NI,.01)]);
  sc(t,[[132,240],[132,363],[257,198],[257,404]],.11,NI);for(const [x,y] of [[149,301],[286,249],[286,354]])k.put(t,screw(.135,NI),...U(x,y),.045);k.put(t,G([k.ring(.17,.14,.03,NI)],[k.cyl(.135,.015,CH)],[k.box(.27,.035,.02,DEEP)]),...U(274,301),.03);k.part('tripod',k.put(a,t,0,0,-.02),{el:0});
  /* build-up terminal: slot with the 20-contact connector between two small covers */
  const b=f(LY(1014)),[x0,z0]=U(1088,197),[x1,z1]=U(1114,410),q=G([k.frame(x1-x0+.06,z0-z1+.06,.03,.035,.02,BLK)],[k.rbox(x1-x0,z0-z1,.012,.01,DEEP,0)],[k.rbox(.13,1.3,.05,.02,'#24272a',0)]);for(let i=0;i<20;i++)k.put(q,k.box(.03,.055,.012,GOLD),(i<10?-.032:.032),.54-(i%10)*.12,.05);
  k.part('buildup',k.put(b,q,(x0+x1)/2,(z0+z1)/2,0),{zoom:8});for(const s of [[125,190,[134,180]],[414,479,[423,469]]]){k.put(b,pl([[1088,s[0],3],[1138,s[0],3],[1138,s[1],3],[1088,s[1],3]],.03,'#24272a',.01),0,0,0);for(const y of s[2])k.put(b,screw(.045),...U(1108,y),.03)}
  sc(f(LY(1030)),[[1172,233],[1172,371]],.1,NI);
  /* rear foot with its ribs */
  const r=f(LY(1030));k.put(r,pl([[1410,152,6],[1500,152,8],[1580,186,14],[1580,416,14],[1500,450,8],[1410,450,6]],.03,BLK,.01),0,0,0);
  const cell=(x,y,w,h)=>k.put(r,k.rbox(w/137.4,h/137.4,.008,.02,DEEP,0),...U(x+w/2,y+h/2),.03);for(let i=0;i<8;i++){const y=162+i*36.2,e=i==0||i==7,c=(i==0||i==7)?16:0;cell(1424,y,e?36:66,26);cell(1500+(e?6:0),y+(i==0?4:0),74-c,26-(e?6:0))}sc(k.put(r,G(),0,0,.03),[[1484,187],[1484,416]],.12);}

 /* ================= handle and viewfinder slide ================= */
 slab([[93,84,3],[186,83],[190,87],[482,61],[484,56],[568,56],[625,66,20],[664,84,15],[690,96,8],[740,200],[788,300,12],[812,318,8],[832,340,3],[662,346,2],[664,330,8],[703,316,12],[706,296,15],[628,222,25],[640,180,30],[628,145,30],[596,138,15],[345,157],[322,167,8],[296,156,10],[270,133,20],[243,128,20],[214,150,30],[213,185,20],[272,283,6],[200,300],[149,300],[149,150],[140,122,20],[93,112,8]],-.5,.5,BLK,.1);
 for(const s of [-1,1])slab([[345,141],[590,126],[590,131],[345,146]],s>0?.49:-.51,s>0?.51:-.49,DEEP,0);
 bend(slab([[125,390],[125,312,4],[149,284,8],[292,283,8],[312,312,6],[340,352,6],[372,366,4]],-1.24,1.24,BODY,.05),(x,y,z)=>{const t=(y-LY(390))/(LY(283)-LY(390));return [x,y,z*(1-t*.17)]});
 {const r=k.group(null,PX(900),2.0,0);r.rotation.z=.07;const f=k.face(r,'top');k.put(f,k.rbox(1.48,1.9,.12,.12,BLK),0,0,-.05);for(const y of [-.7,.7])k.put(f,pan(),0,y,.06)}
 {const f=k.face(null,'left',0,0,0),z=down(f,...L(214,319));k.part('filterlocal',k.put(f,btn(.155,.21),...L(214,319),z),{press:1});k.part('local',k.put(f,k.rbox(.15,.055,.02,.027,ON,.005),...L(213,291),z-.0));k.put(f,tx('FILTER\nLOCAL',.066,{align:'right'}),...L(188,322),z+.085)}
 k.part('strapr',on(gr,stud(),R2(666,112)));
 {const p=R2(619,352);k.part('vf',on(gr,(()=>{const g=round(.3,20);k.put(g,k.ring(.36,.3,.06,BLK),0,0,0);return g})(),p));}
 on(gr,G([k.cyl(.17,.04,BLK)],[k.box(.03,.26,.008,DEEP),0,0,.04]),R2(57,206));
 {const a=S(1090,402),b=S(1168,350),c=k.group(null,-(a[0]+b[0])/2,(a[1]+b[1])/2,0),f=k.face(c,'rear');f.rotation.order='YXZ';const len=Math.hypot(b[0]-a[0],b[1]-a[1]);f.rotation.x=-(Math.PI/2-Math.atan2(b[1]-a[1],b[0]-a[0]));
  k.part('usb',k.put(f,G([k.rbox(1.16,len+.1,.07,.05,RUB,.02),0,0,0],[k.rbox(.98,len-.12,.02,.04,'#141516',.01),0,0,.065],[k.rbox(.5,.09,.05,.03,RUB,.015),0,-len/2+.06,.06]),0,0,.0),{az:-.62,el:-.34,zoom:9})}
 on(gr,tx('VF',.12),S(1211,372),.012);
 /* rods, clamps, knurled ring and dovetail */
 {const cy=LY(243),f=k.face(null,'front',LX(100),cy,0),kn=G([k.cyl(.58,.5,BLK)]);for(let i=0;i<36;i++){const a=i/36*Math.PI*2,q=k.box(.045,.062,.46,BLK);q.rotation.z=a;k.put(kn,q,Math.cos(a)*.6,Math.sin(a)*.6,.25)}
  k.put(kn,k.cyl(.55,.08,BLK),0,0,.5);k.part('vflr',k.put(f,kn,0,0,0),{turn:1});
  const dv=k.group(f,0,LY(245)-cy,.56);k.put(dv,k.box(.98,.72,.08,BLK),0,0,.04);for(const s of [-1,1])k.put(dv,k.box(.98,.1,.17,BLK),0,s*.41,.085);for(const [x,y,r] of [[0,.17,.13],[0,-.16,.13],[-.3,0,.06],[.3,0,.06]])k.put(dv,G([k.ring(r,r*.8,.01,'#3a3d40')],[k.cyl(r*.8,.006,DEEP)]),x,y,.08);
  /* cross arm */
  k.put(f,plate([[-1.27,.31,.3],[1.27,.31,.3],[1.27,-.3,.3],[-1.27,-.3,.3]],.42,BLK,.05),0,.0,-.55);k.put(f,k.cyl(.5,.35,BLK),0,0,-.32);
  for(const s of [-1,1]){slab([[140,205,6],[203,205,6],[203,286,6],[140,286,10]],s*1.0-.26,s*1.0+.26,BLK,.05);const r=k.cyl(.155,1.1,BLK);r.rotation.y=Math.PI/2;k.put(k.scene,r,LX(200),LY(254),s*1.0);const c=k.cyl(.19,.05,BLK);c.rotation.y=Math.PI/2;k.put(k.scene,c,LX(314),LY(254),s*1.0);k.put(f,screw(.14),s*1.0,-.12,-.12);
   const h=k.face(null,'top',PX(211),LY(205),s*1.0),lv=G([k.cyl(.2,.1,BLK)],[plate([[-.62,-.05,.05],[-.62,.1,.05],[0,.16,.08],[.16,0,.1],[0,-.16,.08]],.12,BLK,.03),0,0,.06],[k.cyl(.07,.02,DEEP),0,0,.18]);k.part('vffb',k.put(h,lv,0,0,0),{turn:1})}}
 /* top of the handle follows its slope */
 {const r=k.group(null,...L(190,87),0);r.rotation.z=.0877;const f=k.face(r,'top'),q=(x,y)=>[(PX(x)-LX(190))/Math.cos(.0877),-PZ(y)],p=(id,o,x,y,e)=>k.part(id,k.put(f,o,...q(x,y),0),e);
  p('ptt',btn(.17,.225),276,414,{press:1});p('ret',btn(.17,.225),365,414,{press:1});for(const [s,x] of [['PTT',322],['RET',410]]){const t=tx(s,.075);t.rotation.z=Math.PI/2;k.put(f,t,...q(x,414),.012)}
  k.put(f,screw(.07),...q(510,414),0);{const u=k.face(null,'top',LX(591),LY(60),0);k.put(u,screw(.07),0,0,-.02)}for(const y of [370,458])k.put(f,screw(.07),...q(237,y),0);
  const a=k.face(null,'top',PX(631),LY(56),0);k.part('acc',k.put(a,G([plate([[-.3,.27,.1],[.3,.27,.1],[.39,0,.05],[.3,-.27,.1],[-.3,-.27,.1],[-.39,0,.05]],.02,'#303336',.005)],[k.ring(.13,.085,.03,NI)],[k.cyl(.085,.022,'#000000')]),0,0,-.03));
  const s=k.face(null,'top',PX(168),LY(83),0),h=G([k.rbox(.8,.78,.02,.04,BLK,.005)],[k.ring(.12,.08,.035,NI)],[k.cyl(.08,.025,'#000000')]);for(const y of [-1,1])k.put(h,k.box(.66,.06,.05,BLK),-.06,y*.32,.0);for(const x of [-.26,.25])for(const y of [-.12,.12])k.put(h,k.cyl(.035,.026,DEEP),x,y,0);k.part('shoe',k.put(s,h,0,0,0))}
 /* back of the handle: tally window above a recessed switch */
 {const r=k.group(null,LX(700),LY(118),0);const f=k.face(r,'rear');f.rotation.order='YXZ';f.rotation.x=-.434;k.put(f,k.rbox(.72,1.32,.03,.06,BLK),0,-.33,-.005);
  k.part('tally',k.put(f,G([k.rbox(.5,.24,.02,.03,DEEP,0)],[k.rbox(.46,.2,.05,.03,LAMP)]),0,.02,.025),{el:.1});
  k.put(f,k.rbox(.66,.5,.012,.05,'#101112',0),0,-.44,.026);for(const [y,h] of [[-.21,.1],[-.8,.16]])k.put(f,k.rbox(.66,h,.12,.05,'#303235',.03),0,y,.02);
  const s=tog(.17,.3,0,{c:CH});s.rotation.z=Math.PI/2;k.part('tallysw',k.put(f,s,0,-.5,.036),{el:.1});k.put(f,tx('OFF    ON',.07),0,-.33,.042)}

 /* ================= shoulder pad, body top ================= */
 {const o=[[305,990,8],[372,852,20],[440,834,40],[560,830,40],[700,834,40],[782,852,30],[840,958,16],[828,978,8],[796,978,8],[742,970,20],[690,938,40],[625,918,50],[560,913,40],[500,920,50],[440,945,40],[385,984,30],[355,996,8]];k.part('pad',k.put(k.scene,plate(map(L,o,110.3),3.32,RUB,.12),0,0,-1.66),{n:[0,0,-1]});slab([[430,820],[715,820],[770,850],[410,852]],-1.1,1.15,BLK,.02);
 /* slots in the shoulder pad */
 {const f=y=>k.face(null,'bottom',0,y,0);for(const [x,y,w,h,l] of [[723,162,46,70,[[723,174]]],[678,368,46,70,[[678,379]]],[768,368,46,70,[[768,379]]],[619,301,158,46,[[564,301],[618,301]]],[829,301,160,46,[[829,301],[883,301]]]]){const g=f(0),p=U(x,y),W=w/137.4,H=h/137.4,m=Math.min(W,H),z=down(g,...p);const o=G([k.rbox(W,H,.02,m/2,'#26282a',0)],[k.rbox(W-.11,H-.11,.024,(m-.11)/2,DEEP,0)]);k.put(g,o,...p,z);for(const c of l){const v=U(...c);k.put(o,screw(.075,NI),v[0]-p[0],v[1]-p[1],.02)}}}
  k.part('slide',k.put(gr,G([k.rbox(.46,.4,.16,.05,BLK)],[k.rbox(.34,.16,.14,.05,NI),0,-.07,.1],[k.cyl(.06,.1,NI),0,.1,.12]),...R2(188,992),1.32),{press:1})}
 {const r=k.group(null,LX(155),LY(386),0);r.rotation.z=.0704;const f=k.face(r,'top'),q=(x,y)=>[(PX(x)-LX(155))/Math.cos(.0704),-PZ(y)];
  k.put(f,k.rbox(1.49,.74,.03,.05,BLK),...q(604,281),-.005);k.put(f,k.rbox(1.49,1.8,.02,.03,BLK),...q(604,454),-.008);const m=G();for(const x of [541,666])k.put(m,pan(),...q(x,303),0);k.part('michole',k.put(f,m,0,0,.02),{n:[0,0,1]});for(const [x,y] of [[847,241],[541,587],[847,587]])k.put(f,screw(.07),...q(x,y),-.0);
  const t=k.face(null,'top',0,LY(332),0),u=(x,y)=>[PX(x),-PZ(y)];for(const x of [1233,1491])for(const y of [241,587])k.put(t,pan(),...u(x,y),-.01);
  /* rear viewfinder seat: V shaped channel between two rails, with its release catch */
  const v=k.face(null,'top',0,LY(409),0),pl=(a,d,m,b)=>plate(a.map(([x,y,r])=>[...u(x,y),(r||0)/132.3]),d,m,b);
  k.part('vgroove',k.put(v,G([pl([[1236,318,6],[1374,318,6],[1374,508,6],[1236,508,6]],.1,BLK,.02)],[pl([[1236,320,4],[1374,320,4],[1374,360],[1236,398]],.42,BLK,.03)],[pl([[1236,430],[1374,466],[1374,508,4],[1236,508,4]],.42,BLK,.03)],[pl([[1378,319,6],[1424,319,6],[1424,510,6],[1378,510,6]],.36,BLK,.03)]),0,0,-.02),{n:[0,0,1]});
  for(const y of [337,492])k.put(v,screw(.09),...u(1254,y),.4);
  k.part('vrel',k.put(v,G([pl([[1262,535,3],[1350,535,3],[1350,612,3],[1262,612,3]],.62,BLK,.03)],[pl([[1268,592,8],[1342,592,8],[1342,614,8],[1268,614,8]],.04,'#3a3d40',.01),0,0,.62],[pl([[1305,597],[1311,608],[1299,608]],.006,WH,0),0,0,.665]),0,0,-.02),{press:1})}

 /* ================= rear ================= */
 const gb=k.face(null,'rear',0,0,0);
 /* socket for the rear viewfinder, in the recess above the panel */
 {const g=k.group(gb,...B(327,410),PX(1440));k.put(g,k.rbox(1.42,.6,.1,.03,BLK),0,0,-.06);
  const D=(w,h,t)=>[[-w,h,.07],[w,h,.07],[w-t,-h,.07],[-w+t,-h,.07]],q=G([k.rbox(1.26,.3,.03,.07,NI)],[plate(D(.54,.17,.06),.12,NI,.02)],[plate(D(.49,.13,.05),.125,'#0f1011',0)]);[9,8,9].forEach((n,r)=>{for(let i=0;i<n;i++)k.put(q,k.cyl(.02,.006,'#000000',{seg:12}),(i-(n-1)/2)*.098,.075-r*.075,.125);for(let i=0;i<n;i++)k.put(q,k.ring(.026,.02,.006,'#5d6064'),(i-(n-1)/2)*.098,.075-r*.075,.124)});for(const x of [-.58,.58])k.put(q,screw(.07),x,0,.03);k.part('vfrear',k.put(g,q,0,0,.04),{zoom:7})}
 /* upper panel, tilted with the side frames */
 {const A=.2385,yT=409,g=k.group(gb,0,LY(yT),LX(1284));g.rotation.x=-A;const by=y=>(B(0,y)[1]-LY(yT))/Math.cos(A),bx=x=>B(x,0)[0],D=(x,y)=>[bx(204+(x-145)*.7987),by(474+(y-77)*.79)],p=(id,o,x,y,q)=>k.part(id,k.put(g,o,...D(x,y),.045),q),t=(s,x,y,h=.062,o)=>k.put(g,tx(s,h,o),...D(x,y),.05);
  k.put(g,k.rbox(2.86,by(452)-by(703),.05,.03,PANEL,.01),0,(by(452)+by(703))/2,-.005);
  for(const x of [149,505])for(const y of [467,691])k.put(g,screw(.055),bx(x),by(y),.045);
  /* printed outlines round the two intercom groups */
  for(const [a,b] of [[97,293],[305,503]]){const [x0,y0]=D(a,173),[x1,y1]=D(b,360);k.put(g,k.frame(x1-x0,y0-y1,.004,.013,.05,WH),(x0+x1)/2,(y0+y1)/2,.044)}
  for(const [x,y,w,h] of [[146,176,.31,.07],[245,176,.31,.07],[354,176,.31,.07],[454,176,.31,.07],[299,256,.28,.16]])k.put(g,k.rbox(w,h,.004,.01,PANEL,0),...D(x,y),.046);
  const up=.051,tt=(s,x,y,h,o)=>k.put(g,tx(s,h,o),...D(x,y),up+.004);
  p('opt',led(.04),145,77);t('OPT',158,77,.064,{align:'left'});p('light',tog(.15,.28,-1),145,121);t('-ON',164,113,.058,{align:'left'});t('-OFF',164,128,.058,{align:'left'});t('LIGHT',145,161);
  for(const [id,x,a] of [['reta',245,.98],['retb',354,.98]]){p(id,pointer(.185,a),x,121,{turn:1});[[-41,-21],[-16,-41],[15,-41],[39,-23]].forEach(([u,v],i)=>{t(i+1,x+u,121+v,.058);const q=k.box(.045,.012,.004,WH);q.rotation.z=Math.atan2(-v,u);k.put(g,q,...D(x+u*.76,121+v*.76),.046)})}
  t('RET A',245,161);t('RET B',354,161);p('call',btn(.17,.2),454,121,{press:1});p('calllamp',led(.045),454,77);t('CALL',454,161);
  for(const [id,x,n] of [['i1pgm1',147,'PGM 1'],['i1pgm2',246,'PGM 2'],['i2pgm1',354,'PGM 1'],['i2pgm2',453,'PGM 2']]){p(id,pot(.15,.3),x,218,{turn:1});tt(n,x,177,.058)}
  {const s=tog(.17,.33,1);s.rotation.z=Math.PI/2;p('incsel',s,299,281)}tt('REAR',299,254,.06);t('INC1\nFRONT',269,279,.054,{align:'right'});t('INC2\nFRONT',330,279,.054,{align:'left'});
  p('i1lamp',led(.042),163,287);p('i2lamp',led(.042),436,287);t('TALK –',149,287,.058,{align:'right'});t('– TALK',449,287,.058,{align:'left'});
  p('i1talk',bat(),120,328);p('i2talk',bat(),480,328);t('-ON\n OFF\n PTT ↓',134,328,.052,{align:'left'});t('ON-\nOFF \n↓ PTT ',466,328,.052,{align:'right'});
  p('i1level',pot(.16,.3),207,325,{turn:1});p('i2level',pot(.16,.3),392,325,{turn:1});t('LEVEL',205,287,.058);t('LEVEL',393,287,.058);
  p('i1dest',tog(.15,.29,0),264,328);p('i2dest',tog(.15,.29,0),335,328);k.put(g,k.rbox(.22,.34,.004,.01,PANEL,0),...D(299,327),.046);tt('PROD\nBOTH\nENG',299,327,.054);}
 /* headset sockets on the slope below, behind their guard bar */
 {const a=Math.atan2(1362-1216,694-610),g=k.group(gb,0,LY(655),LX(1286));g.rotation.x=a;
  for(const [id,x,s] of [['i1',233,-1],['i2',421,1]]){const q=G([k.rbox(1.0,1.0,.05,.04,NI)],[xlrF(.38,ang(5,-215,35)),0,.02,.05],[k.rbox(.14,.34,.12,.03,NI),s*.56,.05,.02]);for(const [u,v] of [[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])k.put(q,screw(.05,CH),u,v,.05);k.part(id,k.put(g,q,B(x,0)[0],-.22,.0),{zoom:8,el:-.3})}
  for(const [s,x,y] of [['INTERCOM 1',230,.5],['EARPHONE',327,.44],['INTERCOM 2',424,.5]])k.put(g,tx(s,.075),B(x,0)[0],y,.014);k.put(g,k.rbox(2.8,1.42,.01,.02,PANEL,0),0,.0,0)
  k.part('ear',k.put(g,G([k.cyl(.15,.04,NI,{seg:6})],[k.ring(.11,.06,.1,NI)],[k.cyl(.06,.05,'#000000')]),0,.08,0),{zoom:7,el:-.3});
  const z=B(187,0)[0],y=LY(672),x=LX(1386);k.put(gb,tube([[z,LY(632),LX(1352)],[z,LY(655),LX(1356)],[z,y,LX(1372)],[z,y,x],[z*.85,y,x+.03],[0,y,x+.03],[-z*.85,y,x+.03],[-z,y,x],[-z,y,LX(1372)],[-z,LY(655),LX(1356)],[-z,LY(632),LX(1352)]],.055,BLK));
  for(const s of [-1,1]){const c=k.cyl(.1,.12,BLK);c.rotation.x=Math.PI/2;k.put(gb,c,s*z,LY(634),LX(1352))}}
 /* lower connector panel */
 {const g=k.group(gb,0,0,LX(1217)),D=(x,y)=>B(170+(x-149)*.8005,888+(y-162)*.7955),c=(id,o,x,y,q)=>k.part(id,k.put(g,o,...D(x,y),.05),q),t=(s,x,y,h=.062,o)=>k.put(g,tx(s,h,o),...D(x,y),.056);
  k.put(g,plate(map(B,[[163,806],[495,806],[552,925,10],[552,1150,12],[545,1172,6],[110,1172,6],[95,1150,12],[95,925,10]],132.3),.01,PANEL,0),0,0,-.02);
  {const h=k.shape(clean(rc(map(B,[[163,806],[495,806],[552,925,10],[552,1150,12],[545,1172,6],[110,1172,6],[95,1150,12],[95,925,10]],132.3)))),c=new T.Path;c.absarc(...D(540,426),.285,0,Math.PI*2);h.holes.push(c);g.children[0].position.z=-.3;k.put(g,k.ext(h,.35,PANEL,.012),0,0,-.3)}
  for(const [x,y] of [[233,127],[455,127]])k.put(g,G([k.cyl(.17,.03,DEEP)],[screw(.12),0,0,.02]),...D(x,y),.05);
  for(const [x,y] of [[181,79],[508,79],[399,127],[178,216],[510,268],[76,268],[599,268],[343,309],[235,346],[367,346],[321,466],[453,466],[584,381],[495,469],[79,481],[598,481],[375,500]])k.put(g,screw(.055),...D(x,y),.05);for(const x of [156,532])k.put(g,k.cyl(.03,.012,SIL),...D(x,75),.05);
  c('dc1',round(.205,4),149,162);t('DC OUT\n12V 1A',148,111,.066);c('retctrl',round(.19,6),149,266);t('RET CTRL',125,224,.066);
  c('extio',round(.33,20),343,181);t('EXT I/O',343,115,.066);
  /* orange selector slides and the printed lines that lead to the sockets */
  const sl=at=>{const n=G([k.rbox(.14,.11,.07,.015,DEEP)],[k.rbox(.1,.04,.012,.01,WH,0),0,0,.07]),q=G([k.rbox(.18,.31,.03,.012,OR,.005)],[k.rbox(.15,.19,.034,.01,DEEP,0)]);k.put(q,n,0,at*.06,.02);q.userData.nub=n;q.userData.h=.06;return q},hs=()=>{const s=sl(0);s.rotation.z=Math.PI/2;return s};
  c('mic1fr',sl(-1),219,267);t('FRONT',219,238,.058);t('REAR',219,297,.058);
  for(const [id,x] of [['mic1sel',301],['mic2sel',432]]){c(id,hs(),x,267);t('MIC',x,235,.056);t('LINE',x-15,245,.054,{align:'right'});t('+48V',x+15,245,.054,{align:'left'});for(const u of [-10,0,10])k.put(g,k.box(.02,.03,.004,WH),...D(x+u,247),.051)}
  const ln=(x0,y0,x1,y1)=>{const a=D(x0,y0),b=D(x1,y1);k.put(g,k.box(Math.max(.012,Math.abs(a[0]-b[0])),Math.max(.012,Math.abs(a[1]-b[1])),.003,WH),(a[0]+b[0])/2,(a[1]+b[1])/2,.051)};
  for(const l of [[301,287,301,298],[262,298,301,298],[238,267,262,267],[262,267,262,298],[279,298,279,310],[432,287,432,298],[410,298,432,298],[410,298,410,310]])ln(...l);
  {const q=G([k.rbox(.75,.8,.05,.02,NI,.01)],[k.ring(.36,.32,.02,NI),0,0,.05],[k.cyl(.33,.052,DEEP)]);for(const [x,y] of [[-.47,.02],[.49,.27],[.22,-.22],[-.22,-.45]])k.put(q,k.cyl(.034,.14,CH),x*.33,y*.33,.05);k.put(q,k.box(.13,.03,.012,'#6d6a64'),0,.24,.05);for(const [x,y] of [[.27,.3],[-.27,-.3]])k.put(q,screw(.06,CH),x,y,.05);c('dcin',q,148,405);t('DC IN',148,327,.066)}
  k.put(g,k.box(2.02,.9,.01,DEEP),...D(337,410),.045);
  for(const [id,x] of [['mic1',279],['mic2',410]]){const q=xlrF(.355,[155,25,270].map(a=>a*Math.PI/180),{h:.17});k.put(q,k.rbox(.32,.23,.08,.04,NI),0,.46,.03);const s=tx('PUSH',.05,{color:'#6a665e'});k.put(q,s,0,.47,.113);c(id,q,x,407)}t('MIC 1',279,485,.066);t('MIC 2',410,485,.066);
  c('remote',round(.25,10),541,216);t('REMOTE',541,160,.066);c('trunk',round(.25,12),541,320);t('TRUNK',554,268,.066);
  {const q=G([bnc()],[k.ring(.32,.275,.03,BLK),0,0,.27]);k.part('genlock',k.put(g,q,...D(540,426),-.23));t('G/L IN\nPROMPTER OUT',546,496,.058)}
  /* three video connectors, sunk into the side housing */
  const s=k.shape(clean(rc(map(B,[[548,806],[590,812],[705,882,8],[705,1165,8],[590,1194,6],[548,1194]],132.3))));for(const y of [926,1010,1095]){const h=new T.Path;h.absarc(...B(608,y),.28,0,Math.PI*2);s.holes.push(h)}
  const X=R1(275,0)[0],w=k.group(gb,0,0,-X);k.put(w,k.ext(s,.28,BODY,.02),0,0,0);
  ['sdi1','sdi2','aux'].forEach((id,i)=>{const y=[926,1010,1095][i];k.put(w,k.cyl(.28,.01,DEEP),...B(608,y),.0);k.part(id,k.put(w,bnc(),...B(608,y),.012));k.put(w,k.rbox(.14,.17,.12,.03,BLK),...B(662,y),.27)});
  k.put(w,k.rbox(.24,1.5,.03,.05,BLK),...B(686,1010),.27)}
};
