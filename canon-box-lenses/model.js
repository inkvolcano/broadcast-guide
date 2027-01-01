/* Canon studio and field box lenses (UHD-DIGISUPER and DIGISUPER): 3D model of twelve lenses. All sizes are in mm. Every outline, panel, lamp, screw and connector is measured in the size drawings
   of the manual BT1-D004-C, p. 34-42, and for the UJ86 of BT1-D004-B, p. 37. The XJ100 and XJ76: size drawings in Canon's brochures. Colours follow Canon's product photos.
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). z = distance in front of the rear face, y = height above the lens axis, x = to the left as seen from the camera (the side with the indicator). */
window.CBOX_BUILD=(k,model='uj122')=>{
const T=k.T,S=.04,PI=Math.PI,deg=PI/180;
const M={
uj122af:{w:[225.4,123.2],h:'A',L:662,d:24.6,n:'UHD DIGISUPER 122AF',s:'UJ122×8.2B AF 8.2-1000mm 1:1.7',is:1,af:1,uhd:1,gl:110.3,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'8.2 10 15 25 45 90 200 430 800 1000'},
uj122:{w:[195.5,110.4],h:'A',L:637.4,n:'UHD DIGISUPER 122',s:'UJ122×8.2B 8.2-1000mm 1:1.7',is:1,uhd:1,gl:110.3,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'8.2 10 15 25 45 90 200 430 800 1000',nesd:1},
uj111:{w:[190,103.8],h:'A',L:637.4,n:'UHD DIGISUPER 111',s:'UJ111×8.3B 8.3-925mm 1:1.7',is:1,uhd:1,gl:110.3,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'8.3 10 15 24 42 85 180 380 725 925',nesd:1},
uj90:{w:[185.5,93.4],h:'B',L:610,n:'UHD DIGISUPER 90',s:'UJ90×9B 9-810mm 1:2.4',is:1,uhd:1,gl:106.6,iris:'- 2.4 2.8 4 5.6 8 11 16 22 C',zoom:'9 11 15 22 34 60 116 260 600 810'},
uj86:{w:[186,104.2],h:'A',L:637.4,n:'UHD DIGISUPER 86',s:'UJ86×9.3B 9.3-800mm 1:1.7',is:1,uhd:1,gl:110.3,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'9.3 12 17 27 45 90 170 350 650 800'},
uj66:{w:[184.6,92.5],h:'B',L:610,n:'UHD DIGISUPER 66',s:'UJ66×9B 9-600mm 1:1.7',is:1,uhd:1,gl:106.6,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'9 10 14 20 30 50 92 185 410 600',sq:1},
uj27:{w:[184,103],h:'C',L:550,n:'UHD DIGISUPER 27',s:'UJ27×6.5B 6.5-180mm 1:1.5',uhd:1,gl:89,iris:'1.5 2 2.8 4 5.6 8 11 16 22 C',zoom:'6.5 8 12 18 27 42 65 100 150 180',sq:1},
xj95t:{w:[203.6,135],h:'B',L:610,n:'DIGISUPER 95 TELE',s:'XJ95×12.4B 12.4-1178mm 1:2.5',is:1,gl:106.6,iris:'- 2.5 2.8 4 5.6 8 11 16 22 C',zoom:'12.4 15 20 30 48 85 167 378 880 1178',sq:1},
xj100:{w:[173.2,126.5],h:'B',L:610,n:'DIGISUPER 100',s:'XJ100×9.3B 9.3-930mm 1:1.7',is:1,gl:106.6,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'9.3 11 15 23 37 65 130 295 700 930',sq:1},
xj95:{w:[161,121.5],h:'B',L:610,n:'DIGISUPER 95',s:'XJ95×8.6B 8.6-820mm 1:1.7',is:1,gl:106.6,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'8.6 10 14 21 34 60 115 265 610 820',sq:1},
xj80:{w:[161.4,119.4],h:'B',L:610,n:'DIGISUPER 80',s:'XJ80×8.8B 8.8-710mm 1:1.7',is:1,gl:106.6,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'8.8 10 14 21 33 55 104 220 500 710',sq:1},
xj76:{w:[160.4,104.6],h:'B',L:610,n:'DIGISUPER 76',s:'XJ76×9B 9-690mm 1:1.7',one:1,gl:106.6,iris:'1.7 2 2.8 4 5.6 8 11 16 22 C',zoom:'9 11 15 21 33 55 103 215 480 690',sq:1}
}[model]||{};
const SM=model=='xj100'?4.6:0,A=M.h=='A',B=M.h=='B',C27=M.h=='C',dz=M.d||0;
const body=k.mat('#1a1c1e',{roughness:.72,metalness:.08}),hoodm=k.mat('#121416',{roughness:.7,metalness:.1}),blk=k.mat('#17191b',{roughness:.5,metalness:.3}),blk2=k.mat('#101214',{roughness:.6,metalness:.2}),dk=k.mat('#040405',{roughness:.85}),pan=k.mat('#0c0d0f',{roughness:.45,metalness:.1}),lab=k.mat('#0e1012',{roughness:.6}),
 sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),sat=k.mat('#b9bfc2',{metalness:.7,roughness:.42}),nik=k.mat('#3a3d3f',{metalness:.6,roughness:.4}),pla=k.mat('#1d2022',{roughness:.7}),btn=k.mat('#26292b',{roughness:.6}),ink='#e9ecec',gold='#d8b25a';
/* ---- helpers in mm ---- */
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.45*S,color:ink,...o});t.scale.x*=.8;return t};
const flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const line=(p,pts,w=.3,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),flat(c));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
const dot=(p,x,y,r=.45,z=.06,c=ink)=>{const o=new T.Mesh(new T.CircleGeometry(r*S,16),flat(c));o.userData.ink=1;put(p,o,x,y,z)};
/* group whose own x and y axes point along X and Y */
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32,open}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>open&&open(a)&&open(b)&&open(c)||v.push(a,b,c);
 for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rs[r][i],b=rs[r][j],c=rs[r+1][i],d=rs[r+1][j];tri(a,b,d);tri(a,d,c)}
 /* sides face outwards, whatever way round the sections were listed */
 const mid=q=>[0,1,2].map(a=>q.reduce((t,p)=>t+p[a],0)/q.length),nrm=(a,b,c)=>[1,2,0].map((u,t)=>{const w=(t+2)%3;return (b[u]-a[u])*(c[w]-a[w])-(b[w]-a[w])*(c[u]-a[u])}),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 {const c=mid(rs.flat());let V=0;for(let i=0;i<v.length;i+=3)V+=dot(nrm(v[i],v[i+1],v[i+2]),v[i].map((q,t)=>q-c[t]));if(V<0)for(let i=0;i<v.length;i+=3)[v[i+1],v[i+2]]=[v[i+2],v[i+1]]}
 const cap=(q,o)=>{const d=[0,1,2].map(a=>Math.max(...q.map(p=>p[a]))-Math.min(...q.map(p=>p[a]))),k=d.indexOf(Math.min(...d)),ax=[0,1,2].filter(a=>a!=k),a=mid(q),b=mid(o),out=a.map((t,n)=>t-b[n]);for(const t of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]])),[])){const [e,f,g]=t.map(n=>q[n]);dot(nrm(e,f,g),out)>=0?tri(e,f,g):tri(e,g,f)}};
 if(c0)cap(rs[0],rs[1]);if(c1)cap(rs.at(-1),rs.at(-2));
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
/* profile lookup: list of [height, value] */
const rr=(w,h,r,n=8)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t)])}});return p};
const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
const tube=(p,pts,r,m,closed)=>{const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),!!closed,'catmullrom',.25),pts.length*5,r*S,8,!!closed),m);o.castShadow=false;p.add(o);return o};
/* turned part: list of [distance behind the lens front, radius] */
const lathe=(p,q,m,seg=96)=>{const g=new T.LatheGeometry(q.map(([u,r])=>new T.Vector2(Math.max(.001,r)*S,-u*S)),seg);g.rotateX(PI/2);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;p.add(o);return o};
const scr=(p,x,y,z,r=1.6,m=nik)=>{const g=G(p,x,y,z);g.add(cyl(r,.35,m));for(const a of [0,PI/2]){const c=box(r*1.2,r*.34,.1,'#050506');c.rotation.z=a;put(g,c,0,0,.35)}return g};
/* extra sections between the given ones, along a smooth curve */
const fine=(rs,n)=>{const o=[],c=(a,b,d,e,t)=>.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t);for(let i=0;i<rs.length-1;i++)for(let j=0;j<n;j++){const A=rs[Math.max(0,i-1)],B0=rs[i],C=rs[i+1],D=rs[Math.min(rs.length-1,i+2)];o.push(B0.map((p,q)=>p.map((v,a)=>c(A[q][a],v,C[q][a],D[q][a],j/n))))}o.push(rs.at(-1));return o};
const cam=G(k.scene,0,8,-(M.L/2-8)),pt=(id,ob,x)=>k.part(id,ob,{...x,zoom:x.zoom*(S/.06)*1.15});
/* on the turned body: a frame at distance s, angle a (degrees, 0 = the side with the scales, 90 = top, 180 = drive unit), radius r. Its z points outwards, y to the front, x along the turn */
const C=(p,s,a,r)=>{const t=a*PI/180;return F(p,r*Math.cos(t),r*Math.sin(t),s,[-Math.sin(t),Math.cos(t),0],[0,0,1])};
/* turned part from [s, r] pairs; corners sharper than about 30 degrees stay sharp */
const turn=(p,q,m,seg=120,a0=0,a1=2*PI)=>{const v=[],n=[],ix=[],N=q.length,sg=[];for(let i=0;i<N-1;i++){const d=[q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]],l=Math.hypot(...d)||1;sg.push([-d[1]/l,d[0]/l])}
 const avg=(a,b)=>{const c=a[0]*b[0]+a[1]*b[1];if(c<.86)return null;const s=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...s);return [s[0]/l,s[1]/l]};
 for(let i=0;i<N-1;i++){const A=(i&&avg(sg[i-1],sg[i]))||sg[i],B=(i<N-2&&avg(sg[i],sg[i+1]))||sg[i],b0=v.length/3;for(let j=0;j<=seg;j++){const t=a0+(a1-a0)*j/seg,c=Math.cos(t),e=Math.sin(t);for(const [z,nn] of [[q[i],A],[q[i+1],B]]){v.push(z[1]*c*S,z[1]*e*S,z[0]*S);n.push(nn[1]*c,nn[1]*e,nn[0])}}for(let j=0;j<seg;j++){const a=b0+2*j;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);const ob=k.mesh(g,m);p.add(ob);return ob};
/* turned part with a relief: h(s, angle) in mm is added to the radius */
const relief=(p,q,s0,s1,ns,na,h,m)=>{const v=[],ix=[];for(let i=0;i<=ns;i++){const s=s0+(s1-s0)*i/ns,r=at(q,s);for(let j=0;j<=na;j++){const t=j/na*2*PI,R=r+h(s,t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}}
 for(let i=0;i<ns;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);p.add(ob);return ob};
/* ring of teeth: n teeth, radius r at the root and R at the top */
const gear=(p,s0,s1,r,R,n,m,c=.25)=>{const q=[];for(let i=0;i<n;i++)for(const [d,e] of [[.02,r],[.18,R],[.62,R],[.78,r]]){const t=(i+d)/n*2*PI;q.push([e*Math.cos(t),e*Math.sin(t)])}const g=k.ext(k.shape(q.map(([x,y])=>[x*S,y*S])),(s1-s0)*S,m,c*S);return put(p,g,0,0,s0)};
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};

/* print with the height of its capitals and its width in mm, both measured in the drawings */
const PW={'POWER LOW':22.1,IRIS:6.8,ZOOM:11.7,'EXT.':6.2,'1×':3.6,'2×':3.6,OTH:5.8,INDICATOR:20.3,VIRTUAL:11.9,'SW. BOX':11.7,'TO SERVO CONTROL':26,'AUX.':6.1,HIGH:6.9,OFF:5.2,'STD.':6,'IS H':8,'IS V':8,'MANU.':11.7,'DC12V IN':14,DISPLAY:9.6,FB:4,C:1.8};
const ft=(s,cap,W,color)=>{const o=k.text(s,{h:1,color:color||ink}),q=o.geometry.parameters,pw=q.width/q.height*50-8;W=W||PW[s]||[...s].reduce((t,c)=>t+(c=='.'?.7:c=='1'?1.35:1.66),0);o.scale.set(W*S/(pw/50*q.height),cap/.62*S/q.height,1);o.userData.W=W;return o};
/* ================= outlines of the cross-section: [height, half width] from the front and rear views ================= */
const L0=M.L,BO=[[-135.5,101],[-133.5,107],[-128,112],[-112.6,119],[-101.3,114],[-87.8,122],[-70,123.6],[-45,125],[-20,125.3],[-5,125.2],[20,124.2],[50,122.5],[80,120],[98.9,118.2],[106.5,116],[113.5,112],[118,106],[120,97.5]],BC=[[-136,90.7],[-105.5,121.2],[-87.8,122],...BO.filter(p=>p[0]>-80)];
const shr=G(cam),hood=G(shr);
/* rear edge of the hood (inner, outer line of its bevel) and the front edge, as distance from the rear face at each height */
const ZB=(A?[[-137.5,453],[-112,453],[-100,465],[-90,495],[-80,502],[-50,517],[0,535],[50,554],[94,570],[121,579.5]]:B?[[-137.5,503.5],[-101.5,503.5],[-101,514],[-94,521],[-88,524],[0,531.5],[121,542]]:[[-137.5,393],[-101,393],[-88,431],[-50,451],[0,467.5],[121,504.5]]).map(([y,z])=>[y,z+dz]),
 ZO=(A?[[-137.5,453],[-112,453],[-110,470],[-100,490],[-80,510],[-50,525],[0,543],[50,561],[121,588]]:B?ZB.map(([y,z])=>[y,z-dz+1.2]):[[-137.5,393],[-112,394],[-101,404],[-88,442],[-50,460],[0,475],[121,513]]).map(([y,z])=>[y,z+dz]),
 ZF=(A?[[-137,616.3],[-128,619.1],[-120,621.2],[-112,623.6],[-105,625.3],[-102,624.6],[-100,622.4],[-92,622.4],[-88,620.5],[-84,615.3],[-80,611.5],[-76,608.7],[-72,607.4],[-60,606.7],[-20,607.7],[0,608.2],[60,609.8],[70,610.1],[75,611.2],[80,614.3],[85,619.5],[88,625],[91,628.8],[94,630.5],[97,631.5],[100,631.9],[102,637.4]]
  :B?[[-137.2,578],[-136,581.4],[-134,584],[-132,586],[-128,588.4],[-124,589.2],[-116,590.2],[-105,590.9],[-100,589.2],[-88,588.8],[-84,587.5],[-80,584.2],[-76,580],[-72,577.3],[-68,575.5],[-60,574.9],[-40,576.2],[-20,578],[20,581.2],[40,582.8],[60,584.6],[65,585],[70,587],[75,590.4],[80,596.8],[85,601.5],[88,602.8],[94,604],[102,605.8],[104,608.6],[112,609.7],[118,610]]
  :[[-124,544.2],[-120,544.6],[-108,545.2],[-96,546.3],[-80,545.2],[-76,541.5],[-72,540.5],[-40,540.1],[0,541],[40,541.8],[60,542.9],[80,544.2],[85,545.6],[88,548.6],[91,550]]).map(([y,z])=>[y,z+dz]);
const HO=[[97.5,122],[107,120],[114,114],[118.6,104],[121.5,78],[124.5,45],[126.6,12],[127.3,-17],[126.8,-45],[125,-75],[122.6,-100],[121,-110],[119,-118],[113,-129.3],[108,-135],[101,-137.5]],
 HI=A?[[78,99.4],[92,92.8],[107.8,73.8],[112,66],[114.4,59],[116.5,30],[117.7,0],[117.7,-17],[117,-40],[114.8,-58.4],[111,-68],[105,-77.4],[101,-86],[95.7,-93],[88,-97.6],[80,-99.5]]:B?[[72,102.5],[80,100],[88,93],[98,79],[106,66],[110,58],[112,48],[111,20],[110,-20],[108,-50],[104,-65],[100,-80],[95,-90],[86,-96],[84,-100],[73,-102.5]]:[[72,84],[92,84],[98,81],[106,66],[113,48],[114,0],[113,-48],[104,-68],[98,-76],[95,-78.5],[72,-78.5]];
const C0=[0,-8],ray=(H,t)=>{const c=Math.cos(t),s=Math.sin(t),P=[...H,...H.slice().reverse().map(([x,y])=>[-x,y])];let best=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ax=a[0]-C0[0],ay=a[1]-C0[1],dx=b[0]-a[0],dy=b[1]-a[1],d=c*dy-s*dx;if(Math.abs(d)<1e-9)continue;const r=(ax*dy-ay*dx)/d,u=(ax*s-ay*c)/d;if(r>0&&u>=-1e-6&&u<=1+1e-6)best=Math.max(best,r)}return best};
const TH=(()=>{const a=[];for(let i=0;i<200;i++)a.push(i/200*2*PI);for(const [x,y] of [...HO,...HI])for(const q of [x,-x])a.push((Math.atan2(y-C0[1],q)+2*PI)%(2*PI));return a.sort((p,q)=>p-q).filter((v,i,b)=>!i||v-b[i-1]>.004)})();
const RO=TH.map(t=>ray(HO,t)),RI=TH.map(t=>ray(HI,t));
/* ring of points: f = outline radii, d = inset, zf = distance for a height */
const hr=(R,d,zf,lo)=>TH.map((t,i)=>{const x=C0[0]+Math.cos(t)*(R[i]-d);let y=C0[1]+Math.sin(t)*(R[i]-d);if(lo!=null)y=Math.max(y,lo);return [x,y,zf(y,x)]});
/* small waves on the front view's vertices are rounded by averaging neighbours */
/* ================= hood ================= */
{const zb=y=>at(ZB,y),zo=y=>at(ZO,y),zf=y=>at(ZF,y),lo=C27?[-137.5,-125]:[null,null];
 const rs=[];rs.push(TH.map((t,i)=>[C0[0]+Math.cos(t)*(RO[i]-26),C0[1]+Math.sin(t)*(RO[i]-26),zb(C0[1]+Math.sin(t)*RO[i])+1.6]),hr(RO,A?2.6:B?1.9:2.4,zb));rs.push(hr(RO,.25,y=>zo(y)-.1),hr(RO,0,y=>zo(y)+.5));
 if(C27){rs.push(hr(RO,0,y=>Math.max(zo(y)+1,447)));rs.push(hr(RO,0,y=>Math.max(zo(y)+1.5,480),-125),hr(RO,0,y=>Math.max(zo(y)+2,zf(y)-4.5),-125))}else rs.push(hr(RO,0,y=>zf(y)-4.5));
 const b=C27?-125:null;rs.push(hr(RO,.35,y=>zf(y)-2.2,b&&b+.35),hr(RO,1.4,y=>zf(y)-.6,b&&b+1.4),hr(RO,3.2,y=>zf(y),b&&b+3.2));
 const mix=TH.map((t,i)=>RO[i]*.5+RI[i]*.5);rs.push(hr(mix,0,zf));rs.push(hr(RI,-1.6,zf),hr(RI,-.4,y=>zf(y)-.5),hr(RI,0,y=>zf(y)-1.6));
 const zi=L0-(A?92:B?105:78);rs.push(hr(RI,0,()=>zi+30),hr(RI,0,()=>zi));{const q=[];for(let i=0;i<=40;i++){const a=PI/2-i/40*PI;q.push([108*Math.cos(a),108*Math.sin(a)])}const RC=TH.map((t,i)=>Math.min(RI[i],ray(q,t)));rs.push(hr(RC,0,()=>zi))}
 const h=loft(rs,hoodm,{c0:0,c1:0,crease:26});hood.add(h);
 pt('hood',hood,{zoom:24,n:[.5,.2,1],at:[118*S,30*S,(L0-60)*S]});
 /* hand holes in the upper lip */
 const y0=A?[108,116]:B?[107.5,114.6]:[100.5,115];const zl=at(ZF,112)+.03;for(const s of [1,-1]){const o=A?[[47.5,115.6],[60,108],[97,108],[100.6,111],[100.6,113.6],[98,116],[49,116]]:B?[[62,114.4],[65.5,108],[104,108],[107.4,110],[106,112.4],[98,114.4]]:[[41,113.4],[60.5,100.5],[90,100.5],[95,104.5],[95,111],[91,115],[43,115]],i=A?[[55,114.6],[63.5,109],[94,109],[96.2,111],[96.2,113.4],[94,115],[56,115]]:B?[[77,114],[81,108.6],[103,108.6],[106,110.4],[104.6,112],[97,113.8]]:[[53.6,112],[62,106.4],[89,106.4],[92,108.6],[92,110.6],[90,112.6],[54.4,112.6]];
  const q=l=>l.map(([x,y])=>[x*s,y]);const g=G(hood);put(g,plate(q(o),.12,dk,.02),0,0,zl);put(g,plate(q(i),.1,k.mat('#000'),.02),0,0,zl+.13);line(g,[...q(o),q(o)[0]],.35,zl+.14,'#2b2e31')}
 /* feet under the front */
 {const zz=A?[434,454]:B?[390-SM,414-SM]:[374,395];
  const sec=(z,f)=>[[-76.5,-136],[-72,-150],[-47,-150],[-43,-147.5],[43,-147.5],[47,-150],[72,-150],[76.5,-136]].map(([x,y])=>[x,y,z+dz-(f?(-136-y)/14*8:0)]);shr.add(loft([sec(zz[0]),sec(zz[1],1)],hoodm))}}
/* ================= shroud with the recessed handles ================= */
const HY=A?(dz?{a:()=>97.5,b:()=>86,c:73.5,d:56,e:53}:{a:z=>98.5-4.3*smooth(158,170,z),b:z=>97.6-12.3*smooth(156,184,z),c:73.3,d:55.5,e:52}):B?{a:()=>98.5,b:z=>97.4-10.4*smooth(160,179,z),c:74,d:59,e:52.5}:{a:z=>98.5-9*smooth(160,180,z),b:z=>97.8-11.3*smooth(159,181,z),c:75.5,d:53.4,e:52.5},deep=15;
const half=(kind,z,d=0)=>{const O=kind=='col'?BC:BO,X=y=>at(O,y)-d,p=[[0,121-d],[50,120.9-d],[97.5,120-d],[106-d*.6,118-d*.8],[112-d*.8,113.5-d*.5],[X(106.5),106.5]],s=kind=='slot',h=HY;
 p.push([X(h.a(z)),h.a(z)],[X(h.a(z)-.5)-(s?1.2:0),h.a(z)-.5],[X(h.b(z))-(s?2.4:0),h.b(z)],[X(h.b(z)-.3)-(s?deep:0),h.b(z)-.3],[X(h.c)-(s?deep:0),h.c],[X(h.c-.3)-(s?9:0),h.c-.3],[X(h.d)-(s?2.6:0),h.d],[X(h.e+.3)-(s?1.4:0),h.e+.3],[X(h.e),h.e]);
 for(const y of [35,20,8,-5,-20,-45,-70,-87.8,-101.3,-105.5,-112.6,-128,-133.5,-135.5+d])p.push([X(y),y]);return p};
const ringB=(kind,z,d)=>{const f=typeof z=='function'?z:()=>z,h=y=>half(kind,f(y),d),q=half(kind,typeof z=='function'?400:z,d);return [...q.map(([x,y])=>[x,y,f(y)]),...q.slice(1).reverse().map(([x,y])=>[-x,y,f(y)])]};
const zs=B?390-SM:null,zend=y=>at(ZB,y)+3,SL=[];
{const r=[['plain',74.4,.5],['plain',74.9,0],['plain',100,0]];const sl=[100.02,130,152,156,160,164,168,172,176,180,184,200,300,390-SM].map(z=>['slot',z,0]);
 if(B)r.push(...sl,['plain',390.02-SM,0],['plain',413.5-SM,0],['plain',413.6-SM,.7],['plain',414.4-SM,.7],['plain',414.5-SM,0],['plain',zend,0]);else r.push(...sl,['slot',y=>Math.min(zend(y),453+dz),0],['slot',zend,0]);
 const rs=r.map(([a,z,d])=>ringB(a,z,d));
 const IN=p=>p[2]>=100.01&&p[2]<=(B?390.01-SM:1e4)&&p[1]<=HY.a(p[2])+.02&&p[1]>=HY.e-.02&&Math.abs(p[0])>90;
 shr.add(loft(rs,body,{c0:0,c1:0,crease:26,open:IN}));
 /* the handle channel on both sides, in black */
 const n0=6,n1=15;for(const s of [1,-1]){const v=r.filter(q=>q[0]=='slot').map(([a,z,d])=>{const f=typeof z=='function'?z:()=>z;return half('slot',typeof z=='function'?400:z,d).slice(n0,n1).map(([x,y])=>[s*x,y,f(y)])});
  const e=v[0],m=e.length,g=[];const last=p=>Math.abs(p[1]-HY.a(p[2]))<.02||Math.abs(p[1]-HY.e)<.02;const o=loft(v,blk2,{c0:0,c1:0,crease:26,open:last});shr.add(o);
  /* the ends of the channel */
  for(const zz of B?[100.03,389.98-SM]:[100.03]){const q=half('slot',zz,0).slice(n0,n1).map(([x,y])=>[s*x*S,y*S]),w=k.mesh(new T.ShapeGeometry(k.shape(q)),blk2);w.material=w.material.clone();w.material.side=T.DoubleSide;put(shr,w,0,0,zz)}
  if(s>0)pt('handle',o,{zoom:16,n:[1,.12,-.1],at:[116*S,78*S,250*S]});else pt('handle',o,{zoom:16,n:[-1,.12,-.1],at:[-116*S,78*S,250*S]})}
 if(B)for(const s of [1,-1])for(const y of [96.4,94,91.6,89.2])tube(shr,[[s*(at(BO,y)-1.6),y,182],[s*(at(BO,y)-1.6),y,388-SM]],.45,nik)}
/* frame on the side of the shroud: s = 1 for the indicator side; x reads to the right for someone looking at that side */
const SF=(p,s,y,z,l=.05)=>{const t=(at(BO,y+3)-at(BO,y-3))/6;return F(p,s*(at(BO,y)+l),y,z,[0,0,-s],[s*t,1,0])};
/* rear blocks of the handle strips and the fasteners */
for(const s of [1,-1]){const g=SF(shr,s,75.2,88.5,0);put(g,plate(rr(11.5,23.1,1.2),.8,blk2,.3),0,0,-.1);
 if(B){const h=SF(shr,s,75.2,401.6-SM,0);put(h,plate(rr(11.7,23.1,1.2),.8,blk2,.3),0,0,-.1)}
 if(!dz){const h=SF(shr,s,84.5,118,-1.2),b=G(h),e=s*13.4;const o=[[-17,-11],[-15.5,-12.5],[15.5,-12.5],[17,-11],[17,11],[15.5,12.5],[-15.5,12.5],[-17,11]].map(([x,y])=>[x,y]);put(b,plate(o,3.2,blk,.9),0,0,-1);put(b,box(34,25,12,blk2),0,0,-13);
  const fx=s>0?-14.8:14.8;put(b,plate(rr(2.1,6.6,2),.1,dk,.02),fx,.2,2.95);const q=txt('PUSH',3.6);q.rotation.z=-PI/2;put(b,q,fx+(s>0?5.4:-5.4),.2,2.98);
  pt('fastener',b,{zoom:6,n:[0,0,1]})}}
/* tally lights */
const tlm=()=>k.mat('#3a3436',{roughness:.35}),tly=[];
for(const s of [1,-1]){const m=tlm();let g;if(B){g=SF(shr,s,75.5,446-SM,0);const o=[[-31.8,-23],[-31.8,23],[26,23],[30.4,21.6],[32.6,17],[29.6,-17.6],[28,-21.6],[23.5,-23]].map(([x,y])=>[(s>0?-1:1)*x,y]);const e=plate(o,.9,m,.3);put(g,e,0,0,-.2);tly.push(e);pt('tally',g,{zoom:8,n:[0,0,1]})}
 else{const z=(A?531.5:458)+dz,p=F(shr,s*112.55,114.55,z,[0,0,-s],[-s*.42,.6,0]);g=p;const e=plate(rr(28.5,3.5,3.4),.5,m,.15);p.add(e);tly.push(e);pt('tally',p,{zoom:8,n:[0,0,1]})}}
/* lettering, measured on the indicator side and mirrored on the other */
for(const s of [1,-1]){const w=(t,cap,W,y)=>{const g=SF(shr,s,y,99.3,.12);put(g,ft(t,cap,W),-s*W/2,0,0);return g};
 if(M.uhd){const g=SF(shr,s,36.1,114.6,.12),f=(a,b,r)=>{const q=rr(a,b,r);line(g,[...q,q[0]],.45,.02,gold)};f(14.6,9.2,2.6);f(13.5,8.1,1.8);put(g,ft('4K',12.4,19.7,gold),0,0,.05)}else if(M.one)put(SF(shr,s,-53.4,374,.12),ft('HD',20.5,39),0,0,.02);else put(SF(shr,s,34.8,111.4,.12),ft('HD',12.5,23.6),0,0,.02);
 if(M.is)put(SF(shr,s,M.uhd?30.2:31.7,M.uhd?178.2:172.2,.12),ft('IMAGE STABILIZER',7.1,76),0,0,.02);
 if(model=='xj95t'){const g=SF(shr,s,-54.1,99.3,.12);const a=ft('DIGISUPER 95',20.5,160.8),b=ft('TELE',15,39.2);if(s>0){put(g,b,-19.6,-2.7,0);put(g,a,-42.8-80.4,0,0)}else{put(g,a,80.4,0,0);put(g,b,164.4+19.6,-2.7,0)}}else w(M.n,M.uhd?17.3:20.5,M.w[0],M.uhd?-57:-54.1);w(M.s,6.4,M.w[1],-74.6)}
pt('shroud',shr.children.find(o=>o.isMesh),{zoom:26,n:[1,.1,0],at:[124*S,-10*S,300*S]});
/* ================= the rear block: column with the two side panels ================= */
const rear=G(cam),fl=y=>at([[-95.1,117.2],[-12,119.8],[102.8,112.4]],y);
{const YT={1:100.4,'-1':102.7},side=(s,rec,d)=>{const X=y=>at(BC,y)-d,yt=YT[s],c=[[0,121-d],[50,120.9-d],[97.5,120-d],[106-d*.6,118-d*.8],[112-d*.8,113.5-d*.5],[X(106.5),106.5],[X(yt+.05),yt+.05],[rec?fl(yt):X(yt),yt]];for(const y of [80,50,20,-12,-45,-70,-95])c.push([rec?fl(y):X(y),y]);c.push([X(-95.05),-95.05],[X(-105.5),-105.5],[X(-136)+0,-136+d]);return c};
 const rg=(z,rec,d=0)=>[...side(1,rec,d).map(([x,y])=>[x,y,z]),...side(-1,rec,d).slice(1).reverse().map(([x,y])=>[-x,y,z])];
 rear.add(loft([rg(22.5,0),rg(28.2,0),rg(28.22,1),rg(70.4,1),rg(70.42,0),rg(73.4,0),rg(73.9,0,.5)],body,{crease:24}));
 /* rounded corners of the two recesses */
 for(const s of [1,-1])for(const [y,a] of [[YT[s],1],[-95,-1]])for(const [z,b] of [[70.4,1],[28.2,-1]]){const r=5,p=[[0,0]];for(let i=0;i<=8;i++){const t=PI/2*i/8;p.push([-b*r*(1-Math.cos(t)),-a*r*(1-Math.sin(t))])}
  const h=at(BC,y-a*2)-fl(y-a*2),g=F(rear,s*(at(BC,y-a*2.5)-h-1),y,z,[0,0,-s],[0,1,0]);const q=p.map(([u,v])=>[(s>0?-1:1)*u,v]);g.add(k.ext(k.shape(q.map(([u,v])=>[u*S,v*S])),(h+.9)*S,body,0))}}
/* frames on the floors of the recesses. s = side, y0..y1 = heights it spans, z = distance; l = lift */
const PF=(s,y,z,l=0,up)=>{const t=(up??(y>-12))?(112.4-119.8)/114.8:(119.8-117.2)/83.1;return F(rear,s*(fl(y)+l),y,z,[0,0,-s],[s*t,1,0])};
/* lamps: one material per lamp, lit by the practice page */
const LED={},glow=(o,c)=>{const g=new T.Mesh(o.geometry,new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()}));g.position.z=.05*S;g.scale.set(1.01,1.01,1);g.visible=false;o.add(g);return g},led=(p,id,x,y,z,c)=>{const o=plate(rr(2.5,.98,.95),.25,k.mat('#4a4340',{roughness:.4}),.05);LED[id]=glow(o,c);put(p,o,x,y,z)};
const TLY=tly.map(o=>glow(o,'#ffffff'));
/* ---------- indicator side: coordinates measured in the drawing (7.70 px per mm) ---------- */
const PX=7.7,ipl=PF(1,42.2,49.17,0,true),I=(x,y)=>[(x-239)/PX,(494-y)/PX],ind=G(ipl,0,0,.1);
{const w=318/PX/2,h=848/PX/2,o=[[-w,-h],[w,-h],...[0,1,2,3,4,5,6].map(i=>[w-6+6*Math.cos(i*PI/12),h-6+6*Math.sin(i*PI/12)]),...[0,1,2,3,4,5,6].map(i=>[-w+6-6*Math.sin(i*PI/12),h-6+6*Math.cos(i*PI/12)])];const b=plate(o,3.4,pan,.3);ind.add(b);pt('indicator',ind,{zoom:11,n:[0,.05,1],at:[0,0,.1]});
 const J=(x,y,t,hh,al=0)=>{const q=ft(t,hh),W=q.userData.W,p=I(x,y);put(ind,q,p[0]-al*W/2,p[1],3.5)};
 const L=(id,x,y,c)=>led(ind,id,...I(x,y),3.4,c);const ln=(a,b,c,d,e)=>line(ind,[I(a,b),I(c,d)],e,3.48);
 for(const [x,y] of [[107,94],[369,893]])scr(ind,...I(x,y),3.4,1.9);
 J(309,118,'POWER LOW',2.9,1);L('low',338,118,'#ff2d18');ln(95,141,381,141,.7);if(M.one){const c=I(238,691),q=rr(18.85,10,.9);line(ind,[...q,q[0]].map(([x,y])=>[x+c[0],y+c[1]]),.35,3.48)}else ln(95,600,381,600,.7);ln(238,157,238,550,.6);
 M.iris.split(' ').forEach((t,i)=>{if(t=='-')return;const y=164+38.4*i;L('i'+i,138,y,'#ff2d18');J(169,y,t,2.3,-1)});
 M.zoom.split(' ').forEach((t,i)=>{const y=164+38.4*i;L('z'+i,338,y,'#ffa51e');J(309,y,t,2.3,1)});
 J(138,543,'IRIS',2.9);J(338,543,'ZOOM',2.9);
 const e1=G(ind);J(176,690,'EXT.',2.3);L('e1',238,652,'#ffffff');L('e2',238,729,'#ffffff');ln(238,660,238,721,.5);J(268,652,'1×',2.3,-1);J(268,729,'2×',2.3,-1);J(238,839,'INDICATOR',2.9);
 const at3=(x,y)=>[I(x,y)[0]*S,I(x,y)[1]*S,3.6*S];
 for(const [id,x,y,z] of [['low',338,118,4],['irisled',138,340,7],['zoomled',338,340,7],['extled',238,690,2.8]]){const g=G(ind,...I(x,y),3.45);const q=k.mesh(new T.PlaneGeometry((id=='low'?6:id=='extled'?16:9)*S,(id=='low'?3:id=='extled'?14:52)*S),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));g.add(q);pt(id,g,{zoom:z,n:[0,0,1]})}
 if(M.nesd){/* the panel of the lenses with the Novel Look (NESD) */
  const g=G(ind,...I(238,690),3.42);g.add(plate(rr(18.8,10.4,.5),.18,pan,.02));const N=(t,y)=>{const q=ft(t,2.3);put(g,q,q.userData.W/2+3.9,y,.25)};const c=I(238,690)[1]+42.2;
  put(g,txt('EXT.',2.3),-8,0,.25);for(const [id,t,y] of [['n0','OTH',21.7],['n1','1×',16.7],['n2','2×',11.7]]){led(g,id,0,y-c,.2,'#ffffff');N(t,y-c)}line(g,[[0,20.6-c],[0,17.8-c]],.5,.22);line(g,[[0,15.6-c],[0,12.8-c]],.5,.22);pt('lookled',g,{zoom:2.8,n:[0,0,1]});k.extra('nesd',g)}}
/* ---------- F.B. unit ---------- */
const lo1=PF(1,-54,49.17,0,false),K=(x,y)=>[(x-239)/PX,(1235-y)/PX];
let fbk,fbl;{const c=K(238.5,1127);const pl=plate(rr(19.3,24,4),1.2,pan,.2);put(lo1,pl,...c,.05);const f=K(238,1103),g=G(lo1,...f,1.3);
 /* pocket for the finger below the lock lever */
 put(g,plate([[-14.6,-8],[-14.8,-11.6],[-12.8,-14.8],[-8,-18.4],[-2,-20],[4,-19.6],[9.6,-17.4],[13.6,-13.8],[14.8,-10.6],[14.4,-7.4]],.12,dk,.02),0,0,.05);
 g.add(cyl(16,1.4,sat));put(g,ring(16.05,15.1,1.8,sil));for(const a of [90,-30,-150])scr(g,12.6*Math.cos(a*deg),12.6*Math.sin(a*deg),1.4,2.2,nik);for(const [x,y] of [[281,1030],[154,1103]])put(g,cyl(1,.1,dk),(x-238)/PX,(1103-y)/PX,1.42);
 'LOCK'.split('').forEach((q,i)=>{const a=(-124+i*13)*deg,t=ft(q,2.6,1.7,'#17191b');t.rotation.z=a+PI/2;put(g,t,12.3*Math.cos(a),12.3*Math.sin(a),1.5)});
 fbl=G(g,0,0,1.4);fbl.add(ring(9.9,7.4,2.6,sil));{const l=rb(4.7,11.4,2.6,1,sil,.4),a=-59*deg;const h=G(fbl);h.rotation.z=a+PI/2;put(h,l,0,-14.2,1.4);put(h,box(.6,3,.1,'#5a5e60'),0,-15.4,2.85);line(h,[[-2.35,-19.8],[2.35,-19.8]],.6,2.8,'#1c1e1f')}
 fbk=G(g,0,0,1.4);fbk.add(cyl(7,6.4,sil));put(fbk,ring(7.4,6.6,5.4,k.mat('#23262a',{roughness:.6})),0,0,.4);put(fbk,box(.6,1.6,.1,'#17191b'),0,7.9,2.7);put(fbk,ft('FB',2.5,4,'#17191b'),0,-1.9,6.5);put(fbk,txt('−',2.6,{color:'#17191b'}),-3.6,1.5,6.5);put(fbk,txt('+',2.6,{color:'#17191b'}),3.6,1.5,6.5);
 {const p=[];for(let i=0;i<=8;i++){const a=(130-10*i)*deg;p.push([4.5*Math.cos(a),4.5*Math.sin(a)])}line(fbk,p,.4,6.5,'#17191b');line(fbk,[[p[8][0]-1.4,p[8][1]+.3],p[8],[p[8][0]-.2,p[8][1]+1.5]],.4,6.5,'#17191b');line(fbk,[[p[0][0]+1.4,p[0][1]+.3],p[0],[p[0][0]+.2,p[0][1]+1.5]],.4,6.5,'#17191b')}
 pt('fbknob',fbk,{zoom:4,n:[0,0,1]});pt('fblock',fbl,{zoom:4.4,n:[0,0,1]})}
/* ---------- round connectors ---------- */
const pill=(p,c,w,t,h=2.4)=>{put(p,plate(rr(w/2,2.45,2.4),.18,lab,.03),...c,.05);const r=rr(w/2,2.45,2.4);line(p,[...r,r[0]].map(([x,y])=>[x+c[0],y+c[1]]),.22,.27,'#4a4e50');for(const [s,x] of t)put(p,ft(s,h),x,c[1],.27)};
const rcon=(p,r,m=sil)=>{const g=G(p);g.add(ring(r,r-.9,3.4,m));g.add(cyl(r-.9,.5,k.mat('#0a0b0c',{roughness:.8})));put(g,ring(r-1.6,r-2.2,1.6,nik),0,0,.4);return g};
{const c=K(239.5,1450.5);put(lo1,plate(rr(17.7,9.9,3),1.3,pan,.2),...c,.05);for(const x of [128,348])for(const y of [1396,1504])scr(lo1,...K(x,y),1.35,2);
 pill(lo1,K(238,1354.5),34.5,[['VIRTUAL',K(181,0)[0]],['SW. BOX',K(296,0)[0]]]);
 const v=G(lo1,...K(180,1449),1.4),b=G(lo1,...K(297,1449),1.4);v.add(rcon(v,6.5));b.add(rcon(b,6.7));put(b,ring(5.4,4.6,.6,sil),0,0,2.6);pt('virtual',v,{zoom:3.6,n:[0,0,1]});pt('swbox',b,{zoom:3.6,n:[0,0,1]})}
/* ---------- the slanted plates with the servo connectors, 45 degrees down ---------- */
const DF=(s,y,z,l=0)=>{const x=121.2-(-105.5-y);return F(rear,s*(x+l*.707),y-l*.707,z,[0,0,-s],[s,1,0])};
const servo=(p,x,y,r=11.15)=>{const g=G(p,x,y,0),w=14.15,h=14.6;put(g,plate([[-w,-h+2],[-w+2,-h],[w-2,-h],[w,-h+2],[w,h-2],[w-2,h],[-w+2,h],[-w,h-2]],1.4,sat,.3),0,0,1);for(const a of [-1,1])for(const b of [-1,1])scr(g,a*11.5,b*11.6,2.4,1.9);
 g.add(cyl(r,14.6,sat));put(g,ring(r+.35,r-1.2,3.2,sil),0,0,12);put(g,cyl(r-1.2,.3,dk),0,0,14.5);put(g,ring(r-2.4,r-3.1,1.1,nik),0,0,14.4);return g};
{const g=DF(1,-121,(73.9-(242-49)/PX));put(g,plate(rr(22.6,21.7,3.6),1.1,pan,.25),0,0,-.05);const X=x=>(x-242)/PX;for(const [x,y] of [[109,1],[374,1],[109,-1],[374,-1]])scr(g,X(x)+(x<200&&y<0?0:0),y*17.6,1.05,2);
 const top=lo1;if(C27||M.one){pill(rear.add?PF(1,-99.6,49.2,.05):0,[0,0],40.1,[['TO SERVO CONTROL',0]]);const c=servo(g,0,0);pt('servol',c,{zoom:4.6,n:[0,0,1]})}
 else{const q=F(rear,at(BC,-99.8)+.02,-99.8,49.2,[0,0,-1],[.04,1,0]);pill(q,[0,0],40.1,[['TO SERVO CONTROL',(205-238)/PX],['AUX.',(346-238)/PX]]);
  const c=servo(g,X(184),0);pt('servol',c,{zoom:4.6,n:[0,0,1]});const a=G(g,X(348),2.6,1);a.add(ring(5.8,4.2,1.8,k.mat('#26292b',{roughness:.6})));a.add(cyl(4.5,6.6,sat));put(a,ring(4.6,3.6,.7,sil),0,0,6.2);put(a,cyl(3.6,.1,dk),0,0,6.75);pt('aux',a,{zoom:3.6,n:[0,0,1]})}}
/* ---------- the other side: display or cover, IS switches, extender, DC input ---------- */
const up=PF(-1,47,49.17,0,true),U=(x,y)=>[(x-790.4)/PX,(494-y)/PX],DV=(x,y)=>[(x-790.4)/PX,(1230-y)/PX],lo2=PF(-1,-48.6,49.17,0,false);let curK,dspK;
{const c=U(794.5,240);if(M.af){const g=G(up,...c,0);g.add(plate(rr(21.8,19.6,3.4),2.6,pan,.3));for(const a of [-1,1])for(const b of [-1,1])scr(g,a*18.6,b*16.4,2.6,1.7);
   put(g,plate(rr(11.8,7,1.2),.3,k.mat('#17191a',{roughness:.25}),.05),1.2,6,2.6);
   const L=LensLCD(model,{}),sc=k.screen(22*S,12.2*S,512,(c,w,h,s)=>{if(s.on===false&&!s.f){c.fillStyle='#0b0c0c';c.fillRect(0,0,w,h);return}LensLCD.draw(c,w,h,s.f||L.frame())});put(g,sc,1.2,6,2.98);pt('lcd',sc,{zoom:3.4,n:[0,0,1]});
   put(g,ft('DISPLAY',2.3),-13.6,-4.6,2.7);dspK=G(g,-13.6,-10,2.6);dspK.add(ring(3.4,2.8,.4,nik));dspK.add(cyl(2.7,1.4,btn));pt('disp',dspK,{zoom:3,n:[0,0,1]});
   curK=G(g,13.2,-10,2.6);put(curK,ring(6.2,5.2,.5,nik));put(curK,ring(5.1,2.5,1.6,btn));put(curK,cyl(2.3,1.9,btn));for(let i=0;i<4;i++){const a=i*PI/2,t=[[3.1,-.7],[4.4,0],[3.1,.7]].map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]);put(curK,plate(t,.08,flat(ink),.01),0,0,1.62)}pt('key',curK,{zoom:3,n:[0,0,1]})}
 else{const g=G(up,...c,0);g.add(plate(rr(18.1,14.5,3.6),1.6,pan,.3));scr(g,-14,0,1.6,2);scr(g,14,0,1.6,2);pt('cover',g,{zoom:4.6,n:[0,0,1]})}}
/* boundary step between the left well and the label strip */
const tg={};{const c=U(717,576),g=G(up,...c,0);g.add(plate(rr(8.6,24.5,3.6),1.4,pan,.3));scr(g,0,21.5,1.4,2);scr(g,0,-21.5,1.4,2);
 if(M.is){for(const [id,y] of [['ish',507],['isv',645]]){const t=G(g,0,(576-y)/PX,1.4),h=k.mesh(new T.CylinderGeometry(5.2*S,5.2*S,2.2*S,6),sil);h.rotation.x=PI/2;h.rotation.y=0;put(t,h,0,0,1.1);t.add(cyl(3.2,3.6,sat));put(t,cyl(1.1,.1,dk),0,-6.2,.06);
   const l=G(t,0,0,3.4),a=cyl(1.15,8.6,sil,{top:1.55});l.add(a);put(l,k.mesh(new T.SphereGeometry(1.55*S,16,10),sil),0,0,8.6);tg[id]=l;l.rotation.x=.38;pt(id,t,{zoom:3.6,n:[-.1,0,1]})}
  const q=U(875.5,600.5),p=G(up,...q,0);put(p,plate(rr(8.6,21.8,2.6),.5,lab,.1),0,0,.02);const V=(x,y)=>[(x-875.5)/PX,(600.5-y)/PX];
  for(const [a,ys] of [['IS H',[476,507,538,572]],['IS V',[615,645,677,708]]]){['HIGH','OFF','STD.'].forEach((s,i)=>{const t=ft(s,2.2);const [x,y]=V(830,ys[i]);put(p,t,x+t.userData.W/2,y,.6);dot(p,...V(822,ys[i]),.5,.58)});const r=rr(5.6,1.55,.5),o=V(876,ys[3]);line(p,[...r,r[0]].map(([x,y])=>[x+o[0],y+o[1]]),.25,.58);put(p,ft(a,2.3),...o,.6)}}
 }
let exk;{const c=DV(717.5,1195),w=155/PX/2,h=710/PX/2,g=G(lo2,...c,0);g.add(k.ext(k.shape(rr(w+1.2,h+1.2,4.6).map(([x,y])=>[x*S,y*S]),[rr(w,h,3.6).map(([x,y])=>[x*S,y*S])]),2.2*S,pan,.2*S));put(g,plate(rr(w,h,3.6),.12,dk,.02),0,0,.04);
 put(g,plate(rr(9,31,3),.1,k.mat('#0a0b0c'),.02),-.3,15,.18);
 /* thumb wheel with ridges along its axis */
 exk=G(lo2,...DV(727.5,933.5),-4.6);{const n=40,q=[];for(let i=0;i<n;i++)for(const [d,r] of [[.08,9.5],[.2,10],[.6,10],[.72,9.5]]){const t=(i+d)/n*2*PI;q.push([r*Math.cos(t)*S,r*Math.sin(t)*S])}const o=k.ext(k.shape(q),12*S,blk,.3*S);o.rotation.y=PI/2;put(exk,o,-6,0,0);const e=G(exk,3,0,0);scr(e,0,0,9.9,1.6,sil)}
 pt('extknob',exk,{zoom:4.6,n:[-.1,0,1],at:[0,0,10*S]});
 const q=DV(875.5,1142),p=G(lo2,...q,0);put(p,plate(rr(8.6,39.5,2.6),.5,lab,.1),0,0,.02);const V=(x,y)=>[(x-875.5)/PX,(1142-y)/PX];{const r=rr(4.6,1.6,.5),o=V(876,903);line(p,[...r,r[0]].map(([x,y])=>[x+o[0],y+o[1]]),.25,.58);put(p,ft('EXT.',2.3,8),...o,.6)}put(p,ft('MANU.',2.9),...V(883,933),.6);{const o=V(826,933);line(p,[[o[0]+.9,1.1],[o[0]-.9,0],[o[0]+.9,-1.1],[o[0]+.9,1.1]].map(([x,y])=>[x,y+o[1]]),.25,.58)}
 put(p,ft('DC12V IN',2.8),...V(876,1244),.6);const j=G(p,...V(887,1341),.4);j.add(ring(5.6,4,1,sil));j.add(ring(4,3.4,2.2,nik));j.add(cyl(3.4,.2,dk));put(j,cyl(1.05,1.8,sil),0,0,.1);pt('dcin',j,{zoom:3.4,n:[0,0,1]});
 {const o=V(887,1409);line(p,[[o[0]-3.2,o[1]],[o[0]-1.2,o[1]]],.25,.58);line(p,[[o[0]+1.2,o[1]],[o[0]+3.2,o[1]]],.25,.58);for(const [d,s] of [[-4.4,'+'],[4.4,'−']]){const r=[];for(let i=0;i<=16;i++)r.push([o[0]+d+1.15*Math.cos(i*PI/8),o[1]+1.15*Math.sin(i*PI/8)]);line(p,r,.22,.58);put(p,txt(s,2.2),o[0]+d,o[1],.6)}dot(p,...o,.6,.58);const r=[];for(let i=0;i<=16;i++)r.push([o[0]+1.2*Math.cos(i*PI/8),o[1]+1.2*Math.sin(i*PI/8)]);line(p,r,.22,.58)}}
{const q=F(rear,-(at(BC,-99.8)+.02),-99.8,49.2,[0,0,1],[-.04,1,0]);pill(q,[0,0],40.1,[['TO SERVO CONTROL',0]]);const g=DF(-1,-121,49.2);put(g,plate(rr(22.6,21.7,3.6),1.1,pan,.25),0,0,-.05);for(const a of [-1,1])for(const b of [-1,1])scr(g,a*17.3,b*17.6,1.05,2);const c=servo(g,0,0);pt('servor',c,{zoom:4.6,n:[0,0,1]})}
/* ================= rear plate, wedge and lens mount: measured in the rear view (5.794 px per mm) ================= */
const bk=F(cam,0,0,0,[-1,0,0],[0,1,0]),R=(x,y)=>[(x-784)/5.794,(774-y)/5.794];
{const o=[[-109.5,123.5-2.6],[-60,123.1],[0,123.5],[60,123.1],[109.5,120.9]];/* rounded, slightly arched top */
 const cr=(cx,cy,r,a,b,n=10)=>{const p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*deg;p.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return p};
 const O=d=>[...cr(98.5,100.8,20-d,90,8),[120.5-d,60],[120.5-d,0],[120.5-d,-128],...cr(113.5,-128.5,7-d,0,-90,6),[31.5,-135.5+d],[29,-137.4+d*.6],[26.5-d*.6,-146],...cr(20,-144,6-d*.6,-20,-90,5),...cr(-20,-144,6-d*.6,-90,-160,5),[-26.5+d*.6,-146],[-29,-137.4+d*.6],[-31.5,-135.5+d],...cr(-113.5,-128.5,7-d,-90,-180,6),[-120.5+d,-128],[-120.5+d,0],[-120.5+d,60],...cr(-98.5,100.8,20-d,172,90),[-60,122.7-d],[0,123.5-d],[60,122.7-d]];
 rear.add(loft([[1.6,0],[.7,.4],[0,1.4]].flatMap(([d,z])=>[O(d).map(([x,y])=>[x,y,z])]).concat([[0,21],[.7,22.1],[1.6,22.6]].map(([d,z])=>O(d).map(([x,y])=>[x,y,z]))),body,{crease:26}));
 /* the raised frame and ribs: the fields between them lie lower, drawn as darker panels with an outline */
 const fd=k.mat('#121416',{roughness:.7}),pn=(l,c=fd)=>{const q=l.map(([x,y])=>R(x,y));put(bk,plate(q,.1,c,.02),0,0,.03);line(bk,[...q,q[0]],.35,.16,'#07080a')};
 pn([[228,104],[270,85],[1340,85],[1392,96],[1428,124],[1444,162],[1447,250],[1432,290],[1395,310],[230,310],[192,294],[175,262],[178,230]]);
 const cc=(a,b)=>{const p=[];for(let i=0;i<=14;i++){const t=(a+(b-a)*i/14)*deg;p.push([784+307*Math.cos(t),774-307*Math.sin(t)])}return p};
 pn([[145,372],[160,357],[762,357],[775,368],[775,467],...cc(92,178).slice(1),[477,765],[145,765],[133,750]]);
 pn([[793,368],[806,357],[1408,357],[1423,372],[1435,750],[1420,765],[1091,765],...cc(2,88),[793,467]]);
 pn([[133,797],[148,783],[477,783],...cc(182,268),[775,1080],[775,1278],[740,1296],[708,1365],[740,1432],[775,1440],[775,1506],[240,1506],[133,1156]]);
 pn([[1091,783],[1420,783],[1435,797],[1435,1250],[1450,1275],[1450,1395],[1382,1506],[793,1506],[793,1440],[830,1430],[860,1365],[830,1296],[793,1278],[793,1080],...cc(272,358)]);
 const hx=(x,y,r=4.6,m=nik)=>{const g=G(bk,...R(x,y),.12);g.add(ring(r+.7,r,.5,blk));g.add(cyl(r-.4,.7,m));const h=k.mesh(new T.CylinderGeometry(r*.5*S,r*.5*S,.1*S,6),dk);h.rotation.x=PI/2;put(g,h,0,0,.72)};
 for(const [x,y] of [[407,426],[1189,398],[291,1179],[1230,1208]])hx(x,y);for(const [x,y] of [[1131,398],[291,1121]]){put(bk,ring(4.6,2.8,.8,dk),...R(x,y),.12);scr(bk,...R(x,y),.12,2.7)}
 for(const [x,y] of [[378,658],[436,658],[988,1324]])put(bk,cyl(1,.12,dk),...R(x,y),.12);
 const box4=(a,b,c,d,r)=>{const g=G(bk,...R((a+c)/2,(b+d)/2),.13),w=(c-a)/5.794/2,h=(d-b)/5.794/2;g.add(plate(rr(w,h,r),.08,k.mat('#08090a'),.02));return g};
 const wr=l=>{const q=l.map(([x,y])=>R(x,y));put(bk,plate(q,.08,k.mat('#0b0c0e'),.02),0,0,.13);line(bk,[...q,q[0]],.35,.24,'#2c2f32')};
 if(model!='uj90'){{box4(1056,466,1300,682,3.4);const c=G(bk,...R(1178,574),.2);c.add(plate(rr(19,16.5,.8),.12,lab,.02))}}
 wr([[588,1005],[622,1012],[766,1185],[770,1212],[722,1335],[694,1340],[552,1302],[438,1168],[434,1145]]);
 if(!M.af){
 {const p=[[1268,811],[1268,927],[1142,927]];for(let i=1;i<10;i++){const t=(270-18*i)*deg;p.push([1142+57*Math.cos(t),869-58*Math.sin(t)])}p.push([1142,811]);wr(p)}
 {const g=G(bk,...R(1334,1005),.14);g.add(ring(10.6,9.8,.7,blk));g.add(cyl(9.8,.08,k.mat('#08090a')));scr(bk,...R(1386,1060),.14,2.4)}
  if(!A||model=='uj86')for(const [x,y,r] of [[-82.5,-25.5,9.6],[-57.3,-14,8.9]]){const g=G(bk,x,y,.14);g.add(ring(r+.7,r,.6,blk));g.add(cyl(r,.08,k.mat('#08090a')))}
 }else{const g=G(bk,35.5,-63,.13);g.add(plate(rr(15.8,7.7,4),.08,k.mat('#08090a'),.02));const h=G(bk,74.6,-35,.13);h.add(plate(rr(8.6,31,3),.08,k.mat('#0b0c0e'),.02))}
 for(const l of [[[145,372],[205,362],[210,374],[210,750],[196,765],[145,765],[133,750]],[[133,912],[146,902],[198,902],[210,914],[210,1140],[202,1153],[150,1163],[133,1152]]])line(bk,[...l.map(([x,y])=>R(x,y)),R(...l[0])],.3,.2,'#07080a');}
/* V-wedge that hangs on the camera's own wedge */
{const p=[[372,98],[1195,98],[1195,191],[987,191],[982,172],[968,157],[950,152],[618,152],[600,157],[586,172],[581,191],[372,191]].map(([x,y])=>R(x,y)),g=G(bk),v=k.ext(k.shape(p.map(([x,y])=>[x*S,y*S])),7*S,sat,.6*S);put(g,v,0,0,.1);for(const x of [437,784,1131]){const q=G(g,...R(x,126),7.1);q.add(ring(4.4,3.6,.3,nik));q.add(cyl(3.6,.25,sil));const h=k.mesh(new T.CylinderGeometry(1.9*S,1.9*S,.1*S,6),dk);h.rotation.x=PI/2;put(q,h,0,0,.28)}for(const x of [540,1027])put(g,cyl(2,.1,dk),...R(x,126),7.12);pt('wedge',g,{zoom:7,n:[0,.1,1],at:[0,106*S,4*S]});
 const n=G(bk,...R(784,177),0);n.add(cyl(6,1.2,sat));n.add(cyl(3.3,8,sil,{top:2.9}));pt('locpin',n,{zoom:3.6,n:[0,-.1,1]})}
/* B4 bayonet: flange, stages and three lugs */
{const g=G(bk);g.add(ring(53,50.2,.5,body));g.add(cyl(50,1.6,k.mat('#1b1d1f',{roughness:.45,metalness:.5})));for(let i=0;i<6;i++){const a=i*60*deg;scr(g,45*Math.cos(a),45*Math.sin(a),1.6,3)}
 const z=(r0,r1,a,b,m)=>put(g,ring(r0,r1,b-a,m),0,0,a);z(32.5,20,1.5,11.5,nik);z(28.4,20,11.4,14,sil);
 const lug=[];for(let i=0;i<120;i++){const t=(i*3-90)%360,u=((t+90)%120+120)%120;/* gaps at -45.. as in the drawing */const on=(d=>d>-39&&d<39)(((t-30+540)%120)-60)||0;const r=on?27.8:25.2;lug.push([r*Math.cos(t*deg),r*Math.sin(t*deg)])}
 {const h=[];for(let i=0;i<72;i++){const a=i*5*deg;h.push([19.6*Math.cos(a)*S,19.6*Math.sin(a)*S])}const e=k.ext(k.shape(lug.map(([x,y])=>[x*S,y*S]),[h]),4*S,sil,.3*S);put(g,e,0,0,18.5);z(24.6,19.6,13.8,18.7,sil)}
 z(20.6,19.2,18,24,k.mat('#26282a',{metalness:.5,roughness:.4}));put(g,cyl(1.3,1.6,sil),0,23.1,22.3);
 const gl=k.mesh(new T.SphereGeometry(40*S,40,14,0,2*PI,0,Math.asin(19/40)),new T.MeshPhysicalMaterial({color:'#0b1216',roughness:.06,metalness:.2,clearcoat:1}));gl.rotation.x=PI/2;put(g,gl,0,0,18.5-40);put(g,cyl(19.6,.2,dk),0,0,13);pt('mount',g,{zoom:7,n:[-.25,.1,1],at:[0,0,20*S]})}
/* mounting pin */
{const g=G(bk,...R(784,1364),0);g.add(ring(13,11.6,.6,body));g.add(ring(10,8,3.4,nik));g.add(cyl(7.9,9.6,sil,{top:6.4}));for(const s of [-1,1])put(g,box(1.4,6,.3,dk),s*6.6,0,3.3);pt('mountpin',g,{zoom:4,n:[-.2,.1,1]})}
/* connector that meets the camera's own connector */
{const g=G(bk,...R(1247.5,1324),.1);put(g,plate([[1051,1324],[1088,1279],[1407,1279],[1444,1324],[1407,1369],[1088,1369]].map(([x,y])=>[(x-1247.5)/5.794,(1324-y)/5.794]),2.4,sat,.3),0,0,0);const D=d=>[[-27.4+d,6.6-d],[-24.9+d,-5-d*0],[-21.8+d*.6,-7+d],[21.8-d*.6,-7+d],[24.9-d,-5],[27.4-d,6.6-d],[24.6-d*.6,7.2-d],[-24.6+d*.6,7.2-d]];
 g.add(k.ext(k.shape(D(0).map(([x,y])=>[x*S,y*S]),[D(1).map(([x,y])=>[x*S,y*S])]),8.4*S,sil,.15*S));put(g,box(39,5,7.4,'#101214'),0,0,3.7);scr(g,-29.9,0,2.4,2.3);scr(g,29.9,0,2.4,2.3);pt('camcon',g,{zoom:5,n:[-.2,.1,1]})}
/* ================= front glass; its depth inside the hood is judged by eye from the product photos ================= */
{const g0=G(cam),gl=M.gl,zg=L0-(A?52:B?58:44),RS=gl*2.4,H=RS-Math.sqrt(RS*RS-gl*gl);
 turn(g0,[[zg-H+6,C27?116:117.5],[zg-H+5,C27?113.5:116.6],[zg-H+2,C27?113:116],[zg-H+2,C27?110:114.6],[zg-H,C27?109.6:114],[zg-H,C27?106:112.4],...(C27?[[zg-H-2,105.6],[zg-H-2,95]]:[]),[zg-H-1.4,gl+2.4],[zg-H-1.4,gl+.6],[zg-H-3,gl]],k.mat('#0c0d0f',{roughness:.5,metalness:.3}),160);
 turn(g0,[[zg-H-60,C27?116:117.5],[zg-H+6,C27?116:117.5]],hoodm,120);
 if(C27)for(let i=0;i<4;i++){const a=(i*90)*deg;scr(g0,98*Math.cos(a),98*Math.sin(a),zg-H-1.9,2.6)}
 const s=new T.SphereGeometry(RS*S,72,26,0,2*PI,0,Math.asin(gl/RS));s.rotateX(PI/2);const f=k.mesh(s,new T.MeshPhysicalMaterial({color:'#04070a',roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.6}));put(g0,f,0,0,zg-RS);
 for(let i=0;i<5;i++){const r=gl*(1-.12*i),q=gl*(1-.12*(i+1));turn(g0,[[zg-H-4-i*9,r],[zg-H-11-i*9,r-.5],[zg-H-12-i*9,q]],flat(['#06080a','#040506'][i%2]),90)}
 const s2=new T.SphereGeometry(gl*1.2*S,56,20,0,2*PI,0,.36);s2.rotateX(PI/2);const e=k.mesh(s2,k.mat('#16382c',{roughness:.12,metalness:.35}));put(g0,e,0,0,zg-H-78-gl);turn(g0,[[zg-H-76,gl*.1],[zg-H-76,gl*.44]],k.mat('#071410',{roughness:.2}),48);
 pt('front',f,{zoom:18,n:[.3,.1,1],at:[0,0,RS*S]});
 /* ================= under the shroud: follows the perspective sketches on p. 15, 16 and 18, sizes not stated ================= */
 const inn=G(cam);if(!M.af){const dm=k.mat('#2a2d30',{roughness:.6,metalness:.3}),al=k.mat('#8d9396',{roughness:.5,metalness:.6}),pcb=k.mat('#23452f',{roughness:.7});
  const zf=zg-H-6,r=C27?112:114;turn(inn,[[zf-172,72],[zf-150,r-10],[zf-148,r-6],[zf-26,r-6],[zf-25,r-2],[zf-12,r-2],[zf-11,r],[zf,r]],dm,96);turn(inn,[[60,60],[zf-160,60]],k.mat('#1a1c1e',{roughness:.6}),64);
  const z1=zf-168,zm=(74+z1)/2,ln=z1-74;/* trough and rails */
  put(inn,rb(196,4,ln,1,dm),0,-128,74);for(const s of [1,-1]){put(inn,rb(4,62,ln,1,dm),s*98,-98,74);put(inn,rb(6,5,ln,1,al),s*101,64,74)}put(inn,rb(4,118,ln,1,dm),-98,2,74);
  for(const s of [1,-1])put(inn,rb(5,34,16,2,al),s*103,50,z1-14);
  /* circuit board with the trimmer and the switches */
  const b=F(inn,100,-6,zm-10,[0,0,-1],[0,1,0]);b.add(plate(rr(Math.min(ln/2-14,118),52,2),1.6,pcb,.1));for(const x of [-1,1])for(const y of [-1,1])scr(b,x*(Math.min(ln/2-14,118)-6),y*46,1.6,2);
  const dip=(x,y,n)=>{const g=G(b,x,y,1.6);g.add(rb(22,9.6,3.6,.4,k.mat('#1e4c8c',{roughness:.5})));for(let i=0;i<8;i++){put(g,box(1.7,5,.1,'#0b1c33'),-8.4+i*2.4,0,1.82);put(g,box(1.5,2,.7,'#e8eaea'),-8.4+i*2.4,-1.4,1.95)}put(g,txt(n,3.4),0,8,.1);return g};
  const nw=model=='uj122'||model=='uj111',d1=dip(48,-30,nw?'DIP1':'SW2'),d2=dip(74,-30,nw?'DIP2':'SW1');pt('dip',nw?d2:d1,{zoom:3.4,n:[0,0,1]});
  const t=G(b,34,4,1.6);t.add(rb(9,9,4,.6,k.mat('#d9dcd9',{roughness:.6})));put(t,cyl(3,1,sat),0,0,2);put(t,box(4.4,.8,.1,'#26292b'),0,0,3.05);put(t,txt(nw?'IG':'VR2100 IG',3.4),0,-8,.1);pt('trim',t,{zoom:3,n:[0,0,1]});
  put(b,rb(26,20,8,1,k.mat('#33373a',{roughness:.6})),80,14,5);
  /* bracket with the display housing on top */
  const h=F(inn,52,66,zm+30,[0,0,-1],[-1,0,0]);const h0=G(h);h0.add(plate(rr(58,30,3),2,al,.2));const u=G(h,20,0,2);u.add(plate(rr(34,20,9),7,pan,.6));
  put(u,plate(rr(12.4,7.4,1),.2,k.mat('#17191a',{roughness:.25}),.03),3,-2,7);const L=LensLCD(model,{}),sc=k.screen(22*S,12.2*S,512,(c,w,hh,s)=>{if(s.on===false&&!s.f){c.fillStyle='#0b0c0c';c.fillRect(0,0,w,hh);return}LensLCD.draw(c,w,hh,s.f||L.frame())});put(u,sc,3,-2,7.3);pt('lcd',sc,{zoom:4,n:[0,0,1]});
  dspK=G(u,-15,11.5,7);dspK.add(plate(rr(3,1.9,1.8),1.2,btn,.2));pt('disp',dspK,{zoom:3.2,n:[0,0,1]});put(u,ft('DISPLAY',2.3),-15,6.6,7.1);curK=G(u,24,-9.5,7);curK.add(ring(5.4,4.6,.6,nik));curK.add(cyl(4.4,1.5,btn));pt('key',curK,{zoom:3.2,n:[0,0,1]});
  k.extra('shroud',shr,true);k.extra('shroud',inn);pt('inside',inn,{zoom:14,n:[.6,.7,-.3],at:[0,20*S,220*S]})}}
/* ================= lamps, switches and knobs follow the practice page ================= */
{const base={};for(const i of ['key','disp'])if(k.parts[i])base[i]=k.parts[i][0].obj.position.z;const zI=M.zoom.split(' ').length;
 const on=(o,v)=>{if(o)o.visible=!!v};
 k.screens.push(s=>{const x=(s&&s.x)||{},live=!!x.live,li=x.ind!==false;for(let i=0;i<10;i++){on(LED['i'+i],live&&li&&x.irisL===i);on(LED['z'+i],live&&li&&x.zoomL===i)}
  on(LED.low,live&&x.low);on(LED.e1,live&&li&&x.ext==1);on(LED.e2,live&&li&&x.ext==2);on(LED.n0,live&&li&&x.ext=='o');on(LED.n1,live&&li&&x.ext==1);on(LED.n2,live&&li&&x.ext==2);
  TLY.forEach(o=>on(o,live&&x.tally));
  for(const id in tg){const v=x[id]||'STD';tg[id].rotation.x=v=='HIGH'?-.38:v=='OFF'?0:.38}
  exk.rotation.x=(x.exk||0)*.9;fbk.rotation.z=-(x.fb||0)*.6;fbl.rotation.z=x.unlock?.7:0;
  const P={up:'key',down:'key',left:'key',right:'key',set:'key',disp:'disp'}[x.press];for(const i in base){const o=k.parts[i][0].obj;o.position.z=base[i]-(P==i?.5*S:0);if(i=='key'){o.rotation.y=x.press=='right'?.14:x.press=='left'?-.14:0;o.rotation.x=x.press=='up'?-.14:x.press=='down'?.14:0}}});k.screens.at(-1)({})}
/* the side each control faces, for the camera flight */
{k.scene.updateMatrixWorld(true);const Wn={wedge:[-.1,.3,-1],mount:[-.35,.15,-1],camcon:[-.2,.1,-1],mountpin:[-.2,.1,-1],locpin:[-.1,.1,-1],hood:[.55,.25,1],front:[.3,.1,1],inside:[.7,.75,-.4],shroud:[1,.15,.1]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else{const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(id=='handle')v.set(Math.sign(p.o.at[0]),.15,0);if(v.y>.9)v.set(.3,1,-.5);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
