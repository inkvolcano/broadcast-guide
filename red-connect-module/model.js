/* RED Connect Module: 3D model.
   Positions are read from the six drawings in the operation guide 955-0216 (PDF p. 16-19) and the connector drawings on p. 20 and 21; each view has its own function that turns a pixel of the drawing into mm.
   Colours follow RED's product photos on www.reddigitalcinema.com/red-connect-module-pack . Size: 98.50 x 98.25 x 66.00 mm (p. 18, 19 and 22).
   Axes in mm: x to the right as seen from the camera side, y up, u = depth, 0 at the camera side and 66 at the side with the RED logo. */
window.RCM_BUILD=k=>{
const T=k.T,PI=Math.PI,S=.075;
const blk=k.mat('#17181a',{roughness:.62,metalness:.15}),bd=k.mat('#0e0f10',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#1b1d1f',{roughness:.5}),nik=k.mat('#a9adad',{metalness:.85,roughness:.3}),pl=k.mat('#a2a5a3',{metalness:.7,roughness:.42}),gold=k.mat('#b58a35',{metalness:.85,roughness:.3}),steel=k.mat('#3a3d40',{metalness:.7,roughness:.4}),ins=k.mat('#a8a598',{roughness:.6}),lamp=k.mat('#c9cccb',{roughness:.35}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,Math.min(r,w/2-.01,h/2-.01)*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide}),ink=(g,c=INK)=>{const o=new T.Mesh(g,flat(c));o.userData.ink=1;return o},rot=(o,a)=>{o.rotation.z=a;return o};
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.45*S,color:o.c||INK,w:o.w||600,align:o.align});if(o.W)t.scale.x*=o.W/(t.geometry.parameters.width*t.scale.x/S);else t.scale.x*=o.sx||.95;return t};
const line=(p,pts,w=.3,z=.08,c=INK)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=ink(new T.PlaneGeometry(l*S,w*S),c);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}},dots=(p,a,b,n,r=.22,z=.08)=>{for(let i=0;i<=n;i++)put(p,ink(new T.CircleGeometry(r*S,8)),a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,z)},rect=(p,x,y,w,h,lw=.35,z=.08)=>line(p,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],lw,z);
const RED=[[[[842,1055],[928,1055],[944,1070],[944,1087],[922,1095],[944,1104],[944,1134],[912,1134],[912,1105],[888,1105],[888,1134],[842,1134]],[[885,1070],[905,1070],[905,1089],[885,1089]]],[[[959,1055],[1038,1055],[1038,1070],[1000,1070],[1000,1086],[1031,1086],[1031,1103],[1000,1103],[1000,1117],[1038,1117],[1038,1134],[959,1134]]],[[[1055,1055],[1128,1055],[1157,1070],[1157,1120],[1128,1134],[1055,1134]],[[1097,1070],[1115,1070],[1115,1118],[1097,1118]]]];
const redLogo=(W,o={})=>{const g=new T.Group,q=W/316*S,f=p=>p.map(([x,y])=>[(x-1000)*q,(1094.5-y)*q]);for(const [a,b] of RED){if(o.line){for(const r of [a,b])if(r){const c=f(r).map(p=>p.map(v=>v/S));line(g,[...c,c[0]],o.line,0,o.c)}}else{const s=k.shape(f(a));if(b)s.holes.push(new T.Path(f(b).reverse().map(p=>new T.Vector2(...p))));g.add(ink(new T.ShapeGeometry(s),o.c))}}return g};
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
const pt=(id,o,x)=>k.part(id,o,x);
const scr=(p,x,y,z=0,r=1.7,m=steel)=>{const g=G(p,x,y,z);g.add(cyl(r,.35,m));for(const a of [0,PI/2]){const o=box(r*1.2,r*.24,.06,dk);o.rotation.z=a+.3;put(g,o,0,0,.36)}return g};
const cam=G(k.scene,0,0,12),wire=k.mat('#17135e',{roughness:.45}),wht=k.mat('#e4e5e1',{roughness:.5}),pcb=k.mat('#8d1f1a',{roughness:.55}),lab=k.mat('#b9b5a4',{metalness:.35,roughness:.5});
const f=(a,b)=>[(a-501)/10.05,(493.5-b)/10.05],e=(a,b)=>[(a-571)/10.27,(1494.5-b)/10.27],r=(a,b)=>[(a-672)/10.17,(499.5-b)/10.17],l=(a,b)=>[(a-859)/10.17,(1499.5-b)/10.17],t=(a,b)=>[(876-a)/11.8,(b-997)/11.8],bt=(a,b)=>[(a-737)/13.3,(878-b)/13.3];
const FR=(u=0)=>F(cam,0,0,-u,[1,0,0],[0,1,0]),E=u=>F(cam,0,0,-u,[-1,0,0],[0,1,0]),R=x=>F(cam,x,0,0,[0,0,1],[0,1,0]),L=x=>F(cam,x,0,0,[0,0,-1],[0,1,0]),UND=y=>F(cam,0,y,0,[-1,0,0],[0,0,-1]);
/* solid from two outlines with the same number of points: a at one end, b at the other, points [x,y,u] */
const loft=(a,b,m)=>{const v=[],P=p=>[p[0]*S,p[1]*S,-p[2]*S],tri=(...q)=>q.forEach(p=>v.push(...P(p))),n=a.length;for(let i=0;i<n;i++){const j=(i+1)%n;tri(a[i],a[j],b[j]);tri(a[i],b[j],b[i])}for(let i=1;i<n-1;i++){tri(a[0],a[i+1],a[i]);tri(b[0],b[i],b[i+1])}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();
 /* turn it right side out when the outlines run the other way */
 let s=0;for(let i=0;i<v.length;i+=9){const [A,B,C]=[0,3,6].map(o=>new T.Vector3(v[i+o],v[i+o+1],v[i+o+2]));s+=A.dot(B.cross(C))}if(s<0){for(let i=0;i<v.length;i+=9)for(let c=0;c<3;c++){const w=v[i+3+c];v[i+3+c]=v[i+6+c];v[i+6+c]=w}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()}
 const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;cam.add(o);return o};
/* outline in the front plane from u0 to u1; lim(u) = the slanted wall on the side of the DC-IN */
const lim=u=>-48.2+Math.max(0,u-8)*.287,wall=(q,u0,u1,m=blk)=>loft(q.map(([x,y])=>[Math.max(x,lim(u0)),y,u0]),q.map(([x,y])=>[Math.max(x,lim(u1)),y,u1]),m);
/* raised diamonds of the grip fields: pitch 4.25 mm, rows shifted by half */
const grip=(p,x0,y0,x1,y1,ok)=>{const c=[];for(let j=0,y=y0;y<=y1;j++,y+=2.125)for(let x=x0+(j%2)*2.125;x<=x1;x+=4.25)if(!ok||ok(x,y))c.push([x,y]);const g=new T.CylinderGeometry(.9*S,1.95*S,.62*S,4);g.rotateX(PI/2);const o=new T.InstancedMesh(g,bd,c.length),M=new T.Matrix4;c.forEach(([x,y],i)=>o.setMatrixAt(i,M.makeTranslation(x*S,y*S,.3*S)));o.receiveShadow=true;p.add(o);return o};
const hull=(pts,hs,d,m,b=.3)=>{const s=k.shape(pts.map(q=>q.map(v=>v*S)));for(const h of hs)s.holes.push(new T.Path(h.map(q=>new T.Vector2(q[0]*S,q[1]*S))));return k.ext(s,d*S,m,b*S)};
const rr=(x0,y0,x1,y1,c)=>[[x0+c,y0],[x1-c,y0],[x1-c*.3,y0+c*.3],[x1,y0+c],[x1,y1-c],[x1-c*.3,y1-c*.3],[x1-c,y1],[x0+c,y1],[x0+c*.3,y1-c*.3],[x0,y1-c],[x0,y0+c],[x0+c*.3,y0+c*.3]].map(q=>f(...q));
const torx=(p,x,y,z,ro=3.2,ri=1.45)=>{const g=G(p,x,y,z);g.add(cyl(ro,1.3,steel,{top:ro*.8}));const q=[];for(let i=0;i<12;i++){const a=i*PI/6,d=i%2?ri*.62:ri;q.push([Math.cos(a)*d,Math.sin(a)*d])}put(g,plate(q,.08,dk,0),0,0,1.3);return g};

/* solid between two outlines in the xy plane at z0 and z1 */
const loftZ=(a,b,z0,z1,m)=>{const g=new T.Group,o=loft(a.map(p=>[p[0],p[1],-z0]),b.map(p=>[p[0],p[1],-z1]),m);o.removeFromParent&&o.removeFromParent();g.add(o);return g};

/* ---------- plate to the camera, 5 mm thick, with its hollows ---------- */
{const recess=[[184,40],[591,40],[591,268],[609,285],[609,782],[167,782],[167,285],[184,268]].map(q=>f(...q)),slot=rr(730,391,813,937,28),cover=[[885,540],[912,545],[966,600],[966,760],[912,817],[885,823],[860,817],[818,760],[818,600],[860,545]].map(q=>f(...q));
 const l1=[[90,2],[738,2],[755,17],[895,17],[884,60],[888,97],[905,113],[930,119],[990,112],[992,248],[957,310],[955,570],[981,620],[981,905],[940,905],[917,925],[910,985],[632,985],[617,855],[160,855],[145,985],[97,985],[97,940],[80,910],[32,905],[32,405],[15,380],[15,80],[60,77],[85,60]].map(q=>f(...q)),l2=[[10,2],[738,2],[755,17],[895,17],[990,112],[992,248],[957,310],[955,570],[981,620],[981,985],[632,985],[617,855],[160,855],[145,985],[10,985]].map(q=>f(...q));
 const g=FR(2.9);g.add(hull(l1,[recess,slot,cover],2.9,blk,.35));put(g,hull(l2,[recess,slot],2.6,blk,.15),0,0,-2.6);
 for(const [x,y] of [[46,37],[924,77],[61,946],[951,946]])torx(g,...f(x,y),0);
 const fl=FR(5.6);
 /* V-lock: wedge in the hollow, three screws, notch for the lock */
 const V=G(fl);const mid=[];for(let i=0;i<=10;i++){const a=PI/2-i*PI/10;mid.push([358+36*Math.cos(a),231+36*Math.sin(a)])}
 put(V,plate([[227,47],[266,195],[358,195],...mid.reverse(),[338,267],[289,280],[320,398],[456,398],[549,47]].map(q=>f(...q)),4.6,steel,.35),0,0,0);for(const x of [358,418])put(V,box(.25,34,.08,dk),(x-501)/10.05,(493.5-222)/10.05,4.62);for(const q of [[322,111],[453,111],[388,317]])torx(V,...f(...q),4.55,3.1,1.45);pt('vlock',V,{at:[-11*S,28*S,5*S]});
 put(fl,plate(rr(185,437,590,648,14),1.4,blk,.3),0,0,0);put(fl,loft([[...f(184,686),0],[...f(591,686),0],[...f(609,782),0],[...f(167,782),0]].map(([x,y])=>[x,y,5.6]),[[...f(184,686)],[...f(591,686)],[...f(609,782)],[...f(167,782)]].map(([x,y],i)=>[x,y,i<2?5.5:.4]),blk));
 fl.children[fl.children.length-1].position.set(0,0,5.6*S);
 /* contact block in the notch at the bottom */
 const C=G(FR());const [x0,y0]=f(202,855),[x1,y1]=f(574,921);put(C,box(x1-x0,y0-y1,10.4,bd),(x0+x1)/2,(y0+y1)/2,-5.3);for(const [a,b] of [[146,202],[574,631]]){const p=f(a,855),q=f(b,985);put(C,box(q[0]-p[0],p[1]-q[1],10.4,blk),(p[0]+q[0])/2,(p[1]+q[1])/2,-5.4)}
 for(const [x,m] of [[226,0],[549,1]]){const g=G(C,...f(x,895),.02);put(g,ink(new T.RingGeometry(1.25*S,1.5*S,24),'#7f8486'),0,0,0);line(g,[[-.9,0],[.9,0]],.35,.01,'#7f8486');m&&line(g,[[0,-.9],[0,.9]],.35,.01,'#7f8486')}
 const c=F(C,0,y1,0,[-1,0,0],[0,0,-1]);for(const x of [667,786,880,972,1092]){const g=G(c,...bt(x,838),0);g.add(ring(1.85,1.35,.5,nik));put(g,cyl(1.3,.12,gold),0,0,.05)}
 pt('contacts',C,{at:[-11*S,-42*S,0]});
 /* cover plate from which the cable comes */
 const K=G(g);put(K,plate([[885,546],[910,550],[961,603],[961,758],[910,812],[885,818],[862,812],[823,758],[823,603],[862,550]].map(q=>f(...q)),2.6,blk,.3),0,0,.05);for(const y of [573,788])torx(K,...f(885,y),2.4,2.1,1.1);put(K,rb(4.8,6.8,.1,.8,dk,.02),...f(940,681),2.72);pt('ccover',K);
 /* cable and plug */
 const W=G(cam);for(let i=0;i<7;i++)for(let j=0;j<2;j++){const d=(3-i)*.92,w=(j-.5)*.95,p=[[43.7+w,-18.6+d,-3],[45.2+w,-18.9+d,.5],[49+w,-20.4+d,5],[51.6+w,-22+d,10.5],[51.6+w,-22.7+d,20],[51.6+w,-26+d*.95,38],[51.6+w,-29.8+d*.9,54],[51.6+w,-31.4+d*.85,70]].map(q=>q.map(v=>v*S));W.add(k.cable(p,.44*S,wire))}
 const Q=F(W,51.8,-31.4,69.3,[0,1,0],[1,0,0]);Q.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(-1,0,0),new T.Vector3(0,0,1)));Q.add(loftZ([[-3.4,-1.6],[3.4,-1.6],[3.4,1.6],[-3.4,1.6]],[[-5.3,-2.5],[5.3,-2.5],[5.3,2.5],[-5.3,2.5]],0,2.4,wht));put(Q,rb(10.7,5,9.4,.4,wht,.15),0,0,2.4);for(const s of [-1,1])put(Q,box(.8,3.4,3.4,wht),s*4.9,0,11.6+1.7);put(Q,box(8.6,2.2,3,k.mat('#b7b9b5')),0,0,13);for(let i=0;i<15;i++)put(Q,box(.22,2.4,2.9,gold),(i-7)*.55,0,13.1);put(Q,rb(8.4,.5,6,.2,wht,.1),0,2.9,5);for(let i=0;i<3;i++)put(Q,rb(.7,.3,4,.12,steel,.05),(i-1)*2,3.2,5);
 pt('cable',W,{at:[51.6*S,-26*S,40*S]});
 /* CFexpress adapter at the plug: from the product photo and p. 11 and 12 */
 const A=G(W);A.position.set(51.8*S,-31.4*S,84.5*S);A.rotation.y=PI/2;const D=G(A);/* x = away from the camera plug, y up, z = out of the camera */
 put(D,rb(12.5,30.5,1.4,.8,pcb,.1),-6.4,0,-1.2);put(D,rb(9.8,27,3,1,bd,.2),-6.6,0,.2);put(D,rb(3.6,15.5,.1,1.7,wht,.02),-6,1,3.22);for(const y of [-9.6,11.6])put(D,ring(1.2,.8,.12,steel),-6,y,3.22);
 put(D,rb(38.5,29.6,3.8,1,bd,.25),-32,0,-1.9);put(D,rb(31,26,.12,.8,lab,.03),-31.2,.2,1.92);{const q=redLogo(18.5,{line:.28,c:'#4b4a44'});put(D,q,-32.5,7.4,2.08);const tx=(s,h,x,y)=>{const o=txt(s,h,{c:'#3d3c37',align:'left',w:600});put(D,o,x,y,2.08)};tx('MODEL: 790-0739',1.25,-41.8,3);tx('MADE IN USA',1.25,-41.8,.8)}
 put(D,ink(new T.ShapeGeometry(k.shape([[-1.3*S,0],[1*S,1.6*S],[1*S,-1.6*S]])),'#8b8d8b'),-49.2,9.5,1.95);
 k.extra('adapter',A);pt('adapter',A)}
/* ---------- body ---------- */
/* the part that is as deep as the wall behind the fiber port: 47.3 mm */
wall([[10,2],[738,2],[755,17],[895,17],[990,112],[992,248],[957,310],[955,570],[981,620],[981,875],[10,875]].map(q=>f(...q)),5.4,47.3);
/* lower part: 10.6 deep notch for the contacts, slope below */
{const sd=(q,x0,x1)=>loft(q.map(([u,y])=>[Math.max(x0,lim(u)),y,u]),q.map(([u,y])=>[x1,y,u]),blk);sd([[10.6,-49],[17.2,-49],[23.5,-42.8],[42.6,-42.6],[45.8,-41],[47.3,-37.8],[10.6,-37.8]],-60,47.8);sd([[5.4,-49],[10.7,-49],[10.7,-37.8],[5.4,-37.8]],-60,-35);sd([[5.4,-49],[10.7,-49],[10.7,-37.8],[5.4,-37.8]],12.6,47.8)}
/* side wall: grip fields below and above the narrow part */
/* shoulder next to the logo */
loft([[35,47.6,47],[41.6,47.6,47],[49.2,41,47],[49.2,25,47],[46,19.3,47],[46,-20,47],[35,-20,47]],[[35,47.6,51],[41.6,47.6,51],[49.2,41,54],[49.2,25,54],[46,19.3,53.6],[46,-16,53.6],[35,-20,53.6]],blk);
loft([[35,47.6,51],[41.6,47.6,51],[49.2,41,54],[49.2,25,54],[46,19.3,53.6],[46,-16,53.6],[35,-20,53.6]],[[35,41,60.2],[41,41,60.2],[44,38,59.6],[44,26,59.6],[42.6,19,60],[42.6,-14,60],[35,-17,60]],blk);
/* swelling under the logo block, left of the port */
loft([[36,1,47],[7,1,47],[7,-17,47],[10,-24,47],[36,-24,47]],[[34.6,1,62],[10,1,62],[10,-15.5,62],[12.5,-18.5,60.5],[34.6,-18.5,60.5]],blk);
/* logo block with the sloping top */
loft([[-23.6,49.1,5.4],[24.7,49.1,5.4],[35.6,40.3,5.4],[-33.8,40.3,5.4]],[[-23.6,49.1,48.7],[24.7,49.1,48.7],[33.4,40.3,63.8],[-33,40.3,63.8]],blk);
{const bl=(q)=>{loft(q.map(p=>[...p,40]),q.map(p=>[...p,64.2]),blk);const cx=q.reduce((a,p)=>a+p[0],0)/q.length;loft(q.map(p=>[...p,64.2]),q.map(([x,y])=>[x>30?x-1.6:x<-30?x+1.6:x,y>35?38.4:y<1.3?2.7:y,66]),blk)};
 bl([[-20.4,40.3],[35.6,40.3],[35.6,1.2],[-20.4,1.2]]);bl([[-33.8,40.3],[-20.4,40.3],[-20.4,18],[-33.8,18]])}
/* housing of the DC-IN, seen from its side (p. 17) */
{const q=[[560,12],[185,12],[110,45],[45,120],[17,205],[8,318],[33,322],[205,450],[317,487],[400,300],[470,272],[530,215],[561,140]].map(a=>r(...a)),mid=q.reduce((a,p)=>[a[0]+p[0]/q.length,a[1]+p[1]/q.length],[0,0]),sh=(x,s)=>q.map(([z,y])=>[x,mid[1]+(y-mid[1])*s,-(mid[0]+(z-mid[0])*s)]);loft(sh(-21,1),sh(-44.6,1),blk);loft(sh(-44.6,1),sh(-47.6,.93),blk);loft(sh(-47.6,.93),sh(-49.3,.8),blk);
 const g=R(-49.36),o=G(g,...r(196,272),0);o.rotation.z=60*PI/180;put(o,txt('DC-IN',4.1,{W:13.6}),1.2,0,.05);const a=G(g,...r(149,356),.05);a.rotation.z=60*PI/180;a.add(ink(new T.ShapeGeometry(k.shape([[-2.4,0],[1.2,2.1],[.3,0],[1.2,-2.1]].map(p=>p.map(v=>v*S))))))}
/* ---------- DC-IN: 6-pin 1B, looks down and to the rear ---------- */
{const g=F(cam,-36.6,8.7,-54.2,[-1,0,0],[0,.49,-.872]),h=(a,b)=>[(a-1235)/13.3,(157-b)/13.3/.872];
 const Hq=[[1062,58],[1100,20],[1172,14],[1230,38],[1320,95],[1360,165],[1350,220],[1300,280],[1262,312]].map(p=>h(...p));put(g,plate([...Hq,h(1200,300),h(1100,200)],.5,blk,.1),0,0,-.45);line(g,Hq,.3,.1);
 for(const [a,b] of [[[1078,62],[1108,26]],[[1095,78],[1142,24]],[[1118,84],[1172,30]],[[1145,84],[1200,38]],[[1282,86],[1300,62]],[[1303,110],[1330,92]],[[1318,140],[1352,130]],[[1320,170],[1356,176]],[[1312,200],[1344,222]],[[1296,228],[1322,258]],[[1272,250],[1290,290]],[[1252,262],[1262,306]]])line(g,[h(...a),h(...b)],.8,.1);
 const D=G(g,0,0,.1),n=[];for(let i=0;i<48;i++){const a=i*PI/24;let x=Math.cos(a)*8.3,y=Math.sin(a)*8.3;const c=x*Math.cos(PI/3)+y*Math.sin(PI/3),w=7.1;if(Math.abs(c)>w){const d=(Math.abs(c)-w)*Math.sign(c);x-=d*Math.cos(PI/3);y-=d*Math.sin(PI/3)}n.push([x,y])}
 D.add(plate(n,1.6,nik,.2));put(D,ring(6.9,5.65,4.4,nik),0,0,1.4);put(D,cyl(5.7,.2,dk),0,0,1.6);const C=(a,b)=>[(a-313)/45,(1150-b)/45];
 for(const [x,y,big] of [[231,1103,1],[360,1067,1],[427,1123,0],[393,1199,1],[267,1232,1],[201,1185,0]])put(D,cyl(big?.62:.4,2.6,gold,{seg:14}),...C(x,y),1.7);
 for(const a of [-.12,-.95]){const o=box(1.1,.5,2.4,dk);o.position.set(Math.cos(a)*5.5*S,Math.sin(a)*5.5*S,3.6*S);o.rotation.z=a+PI/2;D.add(o)}{const o=put(D,cyl(1,.1,'#d8271c'),-6.6,3.8,1.75);o.scale.set(1,1,1)}pt('dcin',D,{zoom:5})}

/* ---------- side with the logo ---------- */
{const s=F(cam,0,44.68,-56.27,[-1,0,0],[0,.4995,.8663]);put(s,txt('RED CONNECT',2.1,{W:34.4,w:600}),(565-571)/10.27,0,.12);
 const g=E(66.03);put(g,redLogo(58.5,{line:.32}),...e(570,1216),.05);
 const o=G(g,0,0,.05),z=.04;line(o,[[525,1482],[525,1345],[540,1330],[746,1330],[761,1345],[761,1482]].map(q=>e(...q)),.35,z);line(o,[[529,1482],[529,1400],[545,1386],[742,1386],[757,1400],[757,1482]].map(q=>e(...q)),.3,z);
 for(let i=0;i<7;i++){const q=[[532+i*34,1382],[549+i*34,1382],[580+i*34,1335],[563+i*34,1335]].map(p=>e(Math.min(757,p[0]),p[1]).map(v=>v*S));put(o,ink(new T.ShapeGeometry(k.shape(q))),0,0,z)}
 put(o,txt('OPTICAL',2.9,{W:15.6}),...e(643,1413),z);for(const [x,q] of [[600,'TX'],[685,'RX']]){line(o,[[x-27,1482],[x-27,1447],[x-20,1440],[x+20,1440],[x+27,1447],[x+27,1482]].map(p=>e(...p)),.3,z);put(o,txt(q,2.6),...e(x,1463),z)}
 /* fiber port: duplex LC, opens downwards (p. 21) */
 const P=F(cam,0,1.2,0,[-1,0,0],[0,0,-1]),X=G(P,...bt(814.5,167.5),0);X.add(rb(13.9,11.7,2.1,.3,k.mat('#2b2e31',{roughness:.5}),.1));const c=(a,b)=>[(a-313)/44.4,(1733-b)/44.4];
 for(const x of [170,448]){put(X,plate([[x-63,1566],[x+63,1566],[x+63,1605],[x+79,1605],[x+79,1692],[x+104,1692],[x+104,1890],[x-104,1890],[x-104,1692],[x-79,1692],[x-79,1605],[x-63,1605]].map(q=>c(...q)),.1,dk,0),0,0,2.13);put(X,ring(1.68,1.1,.5,steel),...c(x,1786),2.2);put(X,cyl(1.1,.4,wht),...c(x,1786),2.2)}
 put(X,rb(7.9,.6,.3,.2,steel,.05),0,5.5,2.1);pt('fiber',X,{at:[0,0,2*S]});
 /* dust cap with its strap */
 const cp=G(X,0,0,2.3),rub=k.mat('#161718',{roughness:.9});put(cp,loftZ([[-7.6,-6.2],[7.6,-6.2],[7.6,6.2],[-7.6,6.2]],[[-8.4,-6.8],[8.4,-6.8],[8.4,6.8],[-8.4,6.8]],0,7,rub),0,0,0);put(cp,rb(27.8,4,1,.4,rub,.1),-.6,0,6);
 {const p=[[-14,0,6.5],[-15.4,0,8],[-15.6,0,12],[-17,0,13.6],[-18.4,0,12],[-18.6,0,4],[-18.2,0,.4],[-14,0,0]].map(q=>q.map(v=>v*S));for(let i=-2;i<3;i++)put(cp,k.cable(p,.45*S,rub),0,i*.8,0)}k.extra('cap',cp);pt('cap',cp);
 /* marks behind the port */
 const w=E(47.35);const box2=[[576,1580],[576,1618],[588,1630],[699,1630],[711,1618],[711,1580]].map(q=>e(...q));line(w,box2,.25);for(const y of [1540,1645]){const q=[[597,y+80],[643,y],[690,y+80],[643,y+48],[597,y+80]].map(p=>e(...p));line(w,q,.35)}
 for(const x of [571,715])for(const y of [1540,1550,1560,1570,1581,1592,1602,1612,1623,1634,1654,1675,1695,1716,1747])put(w,ink(new T.CircleGeometry(.28*S,12)),...e(x,y),.08);
 put(w,cyl(1.85,.1,dk),...e(832,1687),0);put(w,ring(2,1.7,.15,steel),...e(832,1687),0);
 /* cable clamp */
 const K=G(cam),B=F(K,0,-26.1,0,[-1,0,0],[0,0,-1]);const sm=(a,b)=>{const o=[];for(let i=0;i<=8;i++){const q=i/8,s=q*q*(3-2*q);o.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*s])}return o};
 B.add(plate([[464,158],...sm([592,158],[715,60]),...sm([912,60],[1035,158]),[1163,158],[1163,220],...sm([1035,220],[905,87]),...sm([722,87],[592,220]),[464,220]].map(q=>bt(...q)),9.9,blk,.25));
 const T1=E(61.6);const LB=G(T1);LB.position.copy(new T.Vector3(0,0,0));const kk=F(K,0,0,-61.75,[-1,0,0],[0,1,0]);put(kk,txt('CABLE',2,{W:8}),...e(631,1799),.05);put(kk,txt('CLAMP',2,{W:8.6}),...e(630,1828),.05);
 pt('clamp',K,{at:[-6*S,-31*S,-61*S]});
 for(const x of [411,849]){const [a,b]=e(x,1814),q=F(cam,-a,b,-47.3,[-1,0,0],[0,1,0]);q.add(cyl(7.6,.5,blk));q.add(cyl(3.4,2.4,blk));const h=G(q,0,0,6.8);h.add(cyl(4.7,5,bd));for(let i=0;i<34;i++)for(const s of [-1,1]){const m=box(.45,.45,5.4,bd),an=i/34*2*PI;m.position.set(Math.cos(an)*4.72*S,Math.sin(an)*4.72*S,2.5*S);m.rotation.z=an;m.rotateX(s*.6);h.add(m)}put(h,cyl(4.7,.3,bd,{top:4.4}),0,0,5);const st=[];for(let i=0;i<=10;i++){const an=PI/2+i*PI/5,d=i%2?1.45:3.6;st.push([Math.cos(an)*d,Math.sin(an)*d])}line(h,st,.35,5.36);pt('thumb',h,{press:.02})}}

/* ---------- grip fields ---------- */
{const g=L(49.05);grip(g,8.5,-46.5,45,-14.6,(x,y)=>y>-38?true:x<46-(-38-y)*1.7&&(y>-42||x<22));
 const h=L(49.35);grip(h,8.5,25.8,53,39.2);
 const u=F(cam,0,49.15,0,[1,0,0],[0,0,-1]);grip(u,-20.8,8,23.6,47.4);grip(u,-43,8,-24.6,13.5)}
};
