/* Canon remote control lenses ITS-ME and ITS-RE: 3D model of six lenses in two types each. All sizes are in mm. The turned profile, rings, scales, ribs and hood are measured in the size drawings
   (manual B-IM-20195J, PDF p. 97-108, and for the shared barrels manual BT1-B037-A). The drive unit and the IE servo unit are measured in the drawings of the HJ22ex7.6B (PDF p. 100 and 106), with the distance to the mount of each lens.
   Scale: 1 unit = 16.7 mm (S = 0.06). s = distance in front of the lens mount face (z), y = height above the lens axis, u = distance from the axis towards the drive unit (x = -u). */
window.ITS_BUILD=(k,model0='hj22me')=>{const RE=/re$/.test(model0),model=model0.slice(0,-2);
const T=k.T,S=.06,PI=Math.PI;
const M={
hj14:{n:'HJ14ex4.3B',x:'14×',f:'4.3',xs:0,o:2.3,L:247.8,h:[158.6,145.7],h0:241.5,hn:229,hr:50,he:278.8,wave:1,kn:234.6,kr:71.6,fr:47.5,gl:42,line:'HJ14ex4.3B  4.3-60mm  1:1.8',ts:0,gr:[191,193.3,42.1],pad:[138.8,190.6,27],
 P:[[127.2,34.4],[132,35.2],[138,36.3],[141,38.2],[143.7,40.3],[145.5,41.7],[148,42.2],[152,42.6],[186.6,42.6],[190.5,42.1],[193.4,41.7],[201,41.2],[204.4,41.3],[208.8,40.5],[211.2,39.9],[222.6,39.9],[225,42.4],[227.1,44.5],[227.3,47.2],[228.9,48.3],[231,47.8],[231.4,47.5],[233.4,47.5],[233.5,46.9],[234.4,46.9],[234.5,47.5],[241,47.5]],b:'HDXS',nf:1,uo:0,
 F:{ft:'1@145 1.5@284 2.5@480 5@600 10@720 30@773 ft@838',m:'.3@125 .4@211 .5@316 .7@453 1.3@570 2.5@689 5@743 ∞@793 m@839',z:'4.3@172 8@326 15@481 30@620 60@768',i:'C@285 16@383 11@439 8@513 5.6@570 4@638 2.8@684 1.8@753'}},
hj17:{n:'HJ17ex7.6B',x:'17×',f:'7.6',b:'HDXS',nl:1,rf:31.2,L:206.4,h:[132,102],h0:204.5,hn:194.4,hr:47,he:246.6,kn:200.5,kr:60,fr:42.6,gl:37,ts:182.5,line:'',lt:'CANON HDTV ZOOM LENS',gr:[177.4,178,42.9],gc:1,pad:[149.1,168.2,32],knz:[129.3,142.7,60],
 P:[[128.4,34.3],[130.4,35.3],[133.6,36.1],[137.2,37],[139.6,37.9],[141.6,38.8],[142.8,39.8],[145.6,41.3],[147.2,42.2],[149.2,43.2],[152.4,44.1],[160,44.3],[169,43.6],[171.4,43],[177.6,42.8],[178,43.3],[179.2,43.5],[179.6,43.2],[180.4,43.6],[187,43.9],[194.4,43.4],[194.6,42.6],[206.4,42.6]],
 F:{m:'.7@143 1@317 1.3@426 2@600 3@661 5@704 ∞@754 m@810',ft:'2.5@186 3.5@333 5@466 10@656 50@731 ft@790',z:'7.6@173 15@349 30@512 60@645 130@767',i:'C@586 16@692 11@754 8@794 5.6@837'}},
hj22:{n:'HJ22ex7.6B',x:'22×',f:'7.6',b:'HDXS',nl:1,rf:32.6,L:220.9,h:[154,128],h0:221.8,hn:206.3,hr:52,he:266.2,kn:210.9,kr:64.5,fr:49,gl:43,ts:0,gr:[196,196.5,49],gc:1,pad:[149.3,180.9,32],knz:[129.3,142.4,60],
 P:[[128.4,34.3],[129.6,35.1],[131.6,36],[137.2,36.9],[140.4,37.8],[142.8,38.6],[144,39.2],[145.2,40.3],[148,41.1],[149.6,42],[151.2,43],[152.8,44.1],[154.4,45.1],[156.4,46],[158.8,46.9],[162,47.7],[172,48.2],[181,48],[186.3,46.9],[193.8,49],[194.2,49.2],[195.7,49.4],[196.4,49.1],[196.8,49.7],[204.6,49.7],[204.8,49],[220.9,49]],
 F:{m:'1@91 1.3@194 1.7@316 2.5@468 4@579 7@656 ∞@739 m@807',ft:'4.5@211 6@345 12@559 20@635 50@702 ft@782',z:'7.6@178 20@426 40@563 80@668 168@766',i:'C@586 16@691 11@745 8@795 5.6@836'}},
hj1828:{n:'HJ18ex28B',x:'18×',f:'28',xs:0,o:15.9,big:1,L:268.3,h:[160,150],h0:268,hn:255,hr:64,he:309,kn:260,kr:76,fr:60.5,gl:49,line:'HJ18ex28B  28-500mm  1:2.8',ts:0,gr:[245.6,247.4,61.1],pad:[169.7,217.5,38],blade:[218.8,229.8,38],knz:[144.8,163,48],
 P:[[142.7,34.4],[144.1,36.3],[148,37.3],[153,38.2],[158.5,39.2],[164,40.1],[167,41.2],[169.5,42.2],[173,45],[177,47.7],[181.5,50.9],[185,52.7],[189,54.1],[194,54.6],[206,55.5],[218.5,56.3],[222,57.4],[229,58.9],[233.4,60.1],[245.7,60.8],[253.9,61.1],[254,60.5],[260.2,60.5],[260.3,60],[261.6,60],[261.7,60.5],[268.3,60.5]],b:'HDXS',uo:13.5,
 F:{ft:'10@253 12@329 16@430 20@493 30@575 50@655 ft@771',m:'3@170 3.5@308 4@360 5@441 7@542 10@597 20@666 ∞@733 m@772',z:'28@235 60@398 125@551 250@683 500@735',i:'C@348 16@431 11@479 8@542 5.6@609 4@668 2.8@735'}},
kj17:{n:'KJ17ex7.7B',x:'17×',f:'7.7',b:'HDGC',L:197.6,h:[132,103.3],h0:197,hn:187,hr:46.5,he:232.5,kn:191.5,kr:57.5,fr:42.3,gl:37,ts:0,gr:[174.6,175.4,42.2],gc:1,pad:[137.5,165,22],knz:[125.2,136,54],
 P:[[125.2,35.2],[130.4,36.1],[135.6,37.9],[138.8,39.6],[141.2,41.6],[144,43.6],[155,44.2],[165,44],[171.6,43],[172,42.5],[174.4,42.5],[175.2,42.2],[176,42.6],[177.2,43.3],[185.4,43.6],[185.6,42.3],[197.6,42.3]],
 F:{ft:'2@103 2.5@185 3@273 4.5@445 6@532 12@653 50@731 ft@796',m:'.6@100 .7@148 .8@208 1.0@316 1.3@427 1.7@514 2.5@598 4@662 7@705 ∞@753 m@797',z:'7.7@178 15@350 30@513 60@646 131@766',i:'C@286 16@382 11@447 8@507 5.6@572 4@632 2.8@689 1.8@749'}},
kj22:{n:'KJ22ex7.6B',x:'22×',f:'7.6',b:'HDGC',L:218.6,h:[152,128],h0:219.5,hn:204,hr:52,he:263.9,kn:208.6,kr:64.5,fr:49,gl:43,ts:0,gr:[194.9,195.4,48.9],gc:1,pad:[141.5,184.5,24],knz:[129,140,72],
 P:[[128,34],[129.6,34.9],[132.4,35.7],[137.2,36.6],[142,38.4],[145.6,40.1],[148.8,41.9],[152,43.9],[155.2,45.7],[160,47.6],[165.2,48.5],[178,48.6],[185.2,47.6],[186.4,47.1],[194.4,49],[195.3,48.8],[195.6,49.3],[197,49.4],[197.2,48.7],[197.6,48.7],[198,49.7],[202,49.6],[202.2,49],[218.6,49]],
 F:{ft:'4.5@217 6@341 12@558 20@636 50@701 ft@789',m:'1@90 1.3@193 1.7@315 2.5@470 4@574 7@650 ∞@739 m@789',z:'7.6@178 20@428 40@565 80@670 168@765',i:'C@580 16@685 11@737 8@789 5.6@836'}}
}[model]||{};
const o=M.o||0,big=M.big,DO=({hj14:-2.1,hj17:-.2,hj1828:17.9,kj17:-3.9,kj22:.2})[model]||0,IO=({hj14:2.2,hj17:4,hj1828:15.5,kj17:.4,kj22:4.4})[model]||0;
const blk=k.mat('#1b1d1f',{roughness:.5,metalness:.3}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),dk=k.mat('#050506',{roughness:.8}),dru=k.mat('#1b1d1e',{roughness:.96,metalness:0}),dr2=k.mat('#141617',{roughness:.94,metalness:0}),rub=k.mat('#242628',{roughness:.82,metalness:.02}),rb2=k.mat('#101113',{roughness:.75}),btn=k.mat('#1a1b1d',{roughness:.6}),glo=new T.MeshPhongMaterial({color:'#0b0c0d',shininess:50,specular:'#1c1f21'}),
 sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),nik=k.mat('#3a3d3f',{metalness:.6,roughness:.4}),blu=k.mat('#5f74a8',{roughness:.6}),grn=k.mat('#12a02a',{roughness:.4}),ora='#e8743c',ink='#e9ecec',gold='#d8c169';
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
const cam=G(k.scene,0,-4,-(M.he/2-6)),pt=(id,ob,x)=>k.part(id,ob,{...x,zoom:x.zoom<6?x.zoom*1.4:x.zoom*1.15});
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
/* ================= mount and rear barrel. z numbers without o belong to the mount, the rest moves with the lens ================= */
const bar=G(cam),rear=G(bar);
turn(rear,[[-9.9,14.6],[-9.9,17.1],[-9.5,17.5],[-3.4,17.5]],blk2);turn(rear,[[-6.5,0],[-6.5,14.2],[-9.9,14.6]],dk);
{const g=new T.SphereGeometry(30*S,40,16,0,2*PI,0,Math.asin(13.4/30));g.rotateX(-PI/2);const gl=k.mesh(g,k.mat('#1b2226',{roughness:.08,metalness:.5}));put(rear,gl,0,0,-8.2+26.9)}
turn(rear,[[-3.4,17.5],[-3.4,20.5],[-2.6,21],[-.8,21],[-.8,26.4],[-.3,26.9],[1.2,26.9],[1.6,26.5],[1.6,25.3],[5.2,25.3],[5.3,24.9],[5.9,24.9],[6,25.3],[10.9,25.3],[11,27],[20.6,27],[20.7,24.6],[52+o,24.6],[52+o,29.2],[53+o,29.8]],blk);
const flan=G(rear);for(const a of [90,210,330]){const b=turn(flan,[[-1,26],[-1,28.6],[-.6,29],[1.2,29],[1.6,28.6],[1.6,26]],blk,20,(a-26)*PI/180,(a+26)*PI/180)}
pt('mount',flan,{zoom:5,n:[.35,.1,-1],at:[1.3,1,0]});
/* eight screws, place read from the rear view */
for(const [x,y] of [[-4.9,21.2],[5,21.2],[-17.2,13.1],[17.4,13.1],[-21.4,-4.2],[21.4,-4.2],[-3.2,-21.5],[3.3,-21.5]]){const g=F(rear,-x,y,-.8,[-1,0,0],[0,1,0]);scr(g,0,0,0,1.9)}
{const p=F(rear,0,23.2,-.8,[-1,0,0],[0,1,0]);p.add(cyl(1.5,2.6,sil,{top:1.2}));pt('pin',p,{zoom:4,n:[-.1,.25,-1]})}
/* flange-back ring: the clamp on top and at the drive side; its lock screw */
const deg=PI/180,fb=G(rear),qf=[[11.4,26.9],[11.4,28.3],[11.8,28.7],[20,28.7],[20.4,28.3],[20.4,26.9]];turn(fb,qf,blk,60,92*deg,232*deg);
const cl=C(fb,15.8,153,28.6);put(cl,rb(15,8,5.4,1,blk2,.4),0,0,-.6);for(const e of [-3.8,3.8])put(cl,rb(5.6,8.6,9,.8,blk2,.4),e,0,-.4);dot(C(fb,16.2,97,28.8),0,0,.5,.06);
pt('fbring',fb,{zoom:5,n:[-.5,.8,-.6],at:[-.5,1.7,.95]});
{const ax=F(rear,-29.2,18.6,15.8,[0,0,1],[-.91,.41,0]);/* z of this frame points down along the drive unit */
 ax.add(cyl(2.6,9,nik));put(ax,cyl(1.9,16,sil),0,0,6);put(ax,cyl(3.6,3.4,blk2),0,0,8.2);const kn=G(ax,0,0,19);kn.add(cyl(4.1,14.6,sil,{seg:28}));for(let i=0;i<26;i++){const a=i/26*2*PI,b=box(.5,.6,13,sil);b.rotation.z=a;put(kn,b,4.15*Math.cos(a),4.15*Math.sin(a),7.3)}put(kn,cyl(4.3,1,sil),0,0,14.4);put(kn,cyl(2.3,.2,dk),0,0,15.4);put(ax,cyl(2,1.8,sil),0,0,-1.8);
 pt('fblock',ax,{zoom:4,n:[-1,.35,-.5],at:[0,0,1.2],press:[0,0,0]})}
/* macro ring with its unlocking button, at 45 degrees on the side of the scales */
const mr=G(rear);turn(mr,[[11.4,26.9],[11.4,28.5],[11.8,28.9],[18.6,28.9],[19,28.5],[19,26.9]],blk2,80,-128*deg,88*deg);
const mb=C(mr,14.4,45,28.4);put(mb,rb(20.5,7.4,3.4,1,blk2,.4),-4.6,0,0);scr(mb,-7.6,0,3.4,1.7);
const mbt=G(mb,2.2,0,3);mbt.add(cyl(3.1,3.2,blk));put(mbt,cyl(2.9,1.2,btn,{top:2.5}),0,0,3.2);{const t=txt('M',2.6,{color:'#f0b43a'});put(mbt,t,0,0,4.46)}
{const c=C(mr,14.8,-14,28.9);dot(c,0,0,1.7,.05,'#2a2d2f');line(c,[[-1.4,0],[1.4,0]],.35,.09,'#07080a')}
{const t=C(mr,14.8,-94,28.2);put(t,rb(15.5,6.4,2.8,1,blk2,.4),0,0,0);const e=G(t,1.2,0,2.4);e.add(plate([[-3.6,0],[3.6,0],[2,6.6],[1.2,7.6],[-1.2,7.6],[-2,6.6]],5,blk2,.4));e.rotation.x=PI/2;e.position.y=2.5*S}
pt('macrobtn',mbt,{zoom:3.6});pt('macroring',mr,{zoom:5,n:[.7,.45,-.5],at:[1.72,0,.9]});
if(big){fb.position.z=mr.position.z=2.4*S;k.parts.fblock[0].obj.position.z+=2.4*S}
/* F.B label */
{const c=C(rear,26,113,24.7);const pl=rb(10,3,.12,1.5,k.mat('#4a4d4f',{roughness:.6}),.03);c.add(pl);put(c,txt('F.B',2,{color:ink}),0,0,.16)}
/* bolts on the step behind the iris ring */
for(let i=0;i<12;i++){const a=(i*30+14)*deg;const g=F(rear,26.9*Math.cos(a),26.9*Math.sin(a),51.9+o,[-1,0,0],[0,1,0]);g.add(cyl(1.3,.3,dk))}
/* ================= rings ================= */
const Z=big?{ir:[82.4,86.8,33.9,35.6,150],ib:[66,82.4],is:81.2,ix:[87,94.6,34.4],z:[94.6,99.8,34],t1:[99.9,102.2],z2:[102.4,104.5,34],t2:[104.6,106.8],z3:[107,110.6,34],fx:[110.8,118,34.6],f:[118.2,126.4,34.1],b:[127.4,139.4,35.6],zs:98.2,ft:123.9,fm:120.7}:M.nl?{ir:[71.3,73.9,32.6,34,110],ib:[57,71.3],is:69.6,ix:[75,84.7,32.8],z:[84.9,88.3,32.4],t1:[88.4,90.7],z2:[90.8,93,32.3],t2:[93.1,95.7],z3:[95.8,99.1,M.rf],fx:[99.3,106.6,M.rf+.2],f:[106.8,114.6,M.rf],b:[114.9,128.3,34],zs:86.6,ft:112.6,fm:109}:
 {ir:[67.4+o,73.1+o,32.6,33.8,110],ib:[57+o,67.4+o],is:65.9+o,ix:[73.2+o,80.8+o,32.9],z:[80.9+o,85.3+o,32.4],t1:[85.4+o,87.4+o],z2:[87.5+o,89.6+o,32.3],t2:[89.7+o,91.9+o],z3:[92+o,95.6+o,32.6],fx:[95.7+o,102.9+o,33.1],f:[103+o,112.9+o,32.6],b:[113.3+o,125.8+o,34],zs:83.1+o,ft:108.3+o,fm:104.3+o};
const kx=big?10.58:12.43,rsc={ft:Z.f[2],m:Z.f[2],z:Z.z[2],i:big?33.9:32.45};
/* scale figures: name@pixel in the drawing, turned into an angle on the ring */
const fig=(p,key,s,h,col)=>{const R=rsc[key],A={};for(const q of M.F[key].split(' ')){const [t,x]=q.split('@'),a=Math.asin(Math.max(-1,Math.min(1,(x-480)/kx/R)))/deg;A[t]=a;if(M.nf)continue;const c=C(p,s,a,R);put(c,txt(t.replace(/^\./,'0.'),h,{color:col||ink}),0,0,.12)}if(key=='m'&&A['.8']!=null&&model=='cj27'){}return A};
/* iris */
turn(rear,big?[[53+o-16.5,0],[56,29.6],[64,30],[72,31.2],[79.6,32],[79.7,33],[81.4,33.6],[82.4,33.9]]:[[53+o,29.8],[57+o,30],...(M.nl?[[66,31],[68,32.4]]:[[62+o,30.4],[65+o,31],[67.4+o,33]])],blk);
const irr=G(bar);if(M.nl)turn(irr,[[67.4,30.9],[67.5,32],[68,32.6],[73.9,32.8]],blk);else if(!big)turn(irr,[[64.6+o,30.9],[64.7+o,31.6],[67.4+o,32.4],[67.4+o,32.7],[73.1+o,32.7]],blk);else turn(irr,[[79.8,32.4],[80,33.3],[82.4,33.9],[86.8,33.9]],blk);gear(irr,Z.ir[0],Z.ir[1],Z.ir[2],Z.ir[3],Z.ir[4],rb2);const iA=fig(irr,'i',Z.is,big?2.1:2.2);
pt('iris',irr,{zoom:5,n:[1,.4,-.1],at:[2,.3,(Z.is+3)*S]});
turn(bar,[[Z.ix[0],32],[Z.ix[0],Z.ix[2]],[Z.ix[1],Z.ix[2]],[Z.ix[1],32]],blk);{const c=C(bar,(Z.ix[0]+Z.ix[1])/2,43.5,Z.ix[2]);line(c,[[0,-3.6],[0,3.6]],.5,.08)}
/* zoom */
const zr=G(bar);turn(zr,[[Z.z[0],Z.z[2]],[Z.z[1],Z.z[2]],[Z.t1[1],32.3],[Z.z2[1],Z.z2[2]],[Z.t2[0],Z.z3[2]],[Z.z3[1],Z.z3[2]]],blk);gear(zr,Z.t1[0],Z.t1[1],32.4,big?35.6:34.1,110,rb2,.15);gear(zr,Z.t2[0],Z.t2[1],32.4,big?35.6:34.1,110,rb2,.15);
const zA=fig(zr,'z',Z.zs,big?2.7:3);
pt('zoomring',zr,{zoom:5,n:[1,.35,0],at:[2,.3,Z.zs*S]});
/* seat for the zoom lever, with a threaded hole. The drawings show no lever in it */
{const wide=Math.min(...Object.values(zA)),c=C(zr,Z.t1[0]-1.2,wide-13,32.8);put(c,rb(6.6,6.4,2.4,.8,blk2,.4),0,0,0);put(c,cyl(1.5,.1,dk),0,0,2.36);c.add(ring(2.4,2,2.5,blk));pt('zoomseat',c,{zoom:3.6})}
/* fixed band with the focus index and three threaded holes */
turn(bar,[[Z.fx[0],32],[Z.fx[0],Z.fx[2]],[Z.fx[1],Z.fx[2]],[Z.fx[1],32]],blk);{const s=(Z.fx[0]+Z.fx[1])/2;line(C(bar,s,43.5,Z.fx[2]),[[0,-3.4],[0,3.4]],.5,.08);for(const a of [20,-23.5]){const c=C(bar,s,a,Z.fx[2]);c.add(ring(2.2,1.6,.12,blk2));put(c,cyl(1.6,.04,dk),0,0,.02)}for(const a of [-52,-88,-104]){const c=C(bar,s,a,Z.fx[2]);put(c,cyl(1.7,.05,dk),0,0,.02)}}
/* focus */
const fr=G(bar);turn(fr,[[Z.f[0],Z.f[2]],[Z.f[1],Z.f[2]],[Z.b[0]-.1,Z.b[2]-1.1],[Z.b[1]+.2,Z.b[2]-1.1]],blk);const fA=fig(fr,'ft',Z.ft,big?2.7:3),mA=fig(fr,'m',Z.fm,big?2.7:3,ora);
gear(fr,Z.b[0],Z.b[1],Z.b[2]-1,Z.b[2],132,rb2,.12);
const q=M.P,L0=M.nl?128.4:big?139.5:125.9+o*.6,pd=M.pad,kz=M.knz||[124.8+o*.6,136.4+o*.4,72],end=M.gr[0]-.4;
{const [a,b,n]=pd,w=2*PI/n,trough=(s,t)=>{let x=((t-PI/2)/w)%1;if(x<0)x+=1;x=Math.min(x,1-x);/* 0 in the middle of a trough, .5 between two */
  const e=smooth(a,a+4,s)*(1-smooth(b-4,b,s)),f=1-smooth(.27,.34,x),g=smooth(a+10,a+(b-a)*.35,s)*(1-smooth(b-(b-a)*.3,b-7,s)),rd=(1-smooth(.02,.075,x))*g;return -1.5*e*f+1.05*rd*e};
 const [c,d,m2]=kz,small=(s,t)=>{let x=(t/(2*PI)*m2)%1;x=Math.min(x,1-x);return -.75*smooth(c,c+1.2,s)*(1-smooth(d-1.2,d,s))*smooth(.2,.3,x)};
 const r2=M.rib2,rb3=(s,t)=>{let x=(t/(2*PI)*r2[2])%1;x=Math.min(x,1-x);return -.8*smooth(r2[0],r2[0]+1,s)*(1-smooth(r2[1]-1,r2[1],s))*smooth(.24,.33,x)};
 const bl=M.blade,bl3=(s,t)=>{let x=((t-PI/2)/(2*PI)*bl[2]+.5)%1;if(x<0)x+=1;x=Math.min(x,1-x);return -1.2*smooth(bl[0],bl[0]+1.5,s)*(1-smooth(bl[1]-3,bl[1],s))*(1-smooth(.1,.17,x))};
 relief(fr,q,L0,a-.2,26,m2*10,small,rub);relief(fr,q,a-.2,r2?r2[0]-1.4:bl?bl[0]-.6:end,64,n*28,trough,rub);
 if(r2)relief(fr,q,r2[0]-1.4,end,24,r2[2]*10,rb3,rub);if(bl)relief(fr,q,bl[0]-.6,end,22,bl[2]*18,bl3,rub);
 turn(fr,[[L0-.1,Z.b[2]-1.1],[L0,at(q,L0)]],rub);turn(fr,[[end,at(q,end)],[end,at(q,end)-1.4]],rub)}
pt('focus',fr,{zoom:9,n:[1,.35,.1],at:[2.4,.8,(pd[0]+pd[1])/2*S]});
/* front barrel: everything in front of the rubber */
{const f=q.filter(e=>e[0]>end+.2);turn(bar,[[end,at(q,end)-1.5],[end+.1,at(q,end)-.6],...f],blk,144);const g=M.gr;turn(bar,[[g[0],g[2]-1],[g[0]+.15,g[2]+.05],[g[1]-.15,g[2]+.05],[g[1],g[2]-1]],model=='hj14'?k.mat('#2c5a40',{roughness:.5}):grn,144)}
/* print round the front barrel, one letter at a time */
const arc=(p,s,a,r,t,h,col)=>{const c=document.createElement('canvas').getContext('2d');c.font='600 100px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const W=c.measureText(t).width;let x=-W/2;for(const ch of t){const w=c.measureText(ch).width;if(ch!=' '){const q=C(p,s,a+(x+w/2)/100*h*1.62*.8/r/deg,r);put(q,txt(ch,h,{color:col||ink}),0,0,.12)}x+=w}};
{const s=M.ts,r=at(q,s);if(s){M.line&&arc(bar,s,139,r+.02,M.line,2.5);arc(bar,s,30,r+.02,M.lt||'CANON HDTV ZOOM LENS',2.5)}if(M.zl)arc(bar,76.6,20,32.95,M.zl,2.2)}
/* index mark of the hood */
{const s=M.hn-4.5,c=C(bar,s,90,at(q,s));put(c,box(1.6,big?1:1,.2,'#d2261c'),0,0,.02)}
/* ================= front glass ================= */
{const f=M.fr,g=M.gl,L=M.L,A=M.wave?14:9;const w=M.wave?t=>{let x=Math.abs(((t/(PI/2))%1+1)%1-.5)*2;return -6.6*(1-smooth(.35,.75,x))}:()=>0;
 if(M.wave){const v=[],ix=[],n=144;for(let j=0;j<=n;j++){const t=j/n*2*PI,e=L+w(t);for(const [r,s] of [[f,242-o*.5],[f,e],[f-1.6,e],[f-2.2,L-14]])v.push(r*Math.cos(t)*S,r*Math.sin(t)*S,s*S)}for(let j=0;j<n;j++)for(let i=0;i<3;i++){const a=j*4+i,b=a+4;ix.push(a,b,a+1,a+1,b,b+1)}const h=new T.BufferGeometry;h.setAttribute('position',new T.Float32BufferAttribute(v,3));h.setIndex(ix);h.computeVertexNormals();const ob=k.mesh(h,blk2);bar.add(ob)}
 const zg=L-A-(M.wave?9:0),R=g*2.3,H=R-Math.sqrt(R*R-g*g),st=[[L,f],[L,f-1.4],[L-2,f-1.8]];const n=5,r1=f-2.2;for(let i=0;i<n;i++){const r=r1+(g+.8-r1)*(i+1)/n,rp=r1+(g+.8-r1)*i/n,s=L-2-(A-2)*(i+1)/n;st.push([s,rp],[s,r])}st.push([zg-H-3,g+.7],[zg-H-3,g*.93]);turn(bar,M.wave?st.slice(2).map(([s,r])=>[s-9,r]):st,blk2,120);
 const gg=new T.SphereGeometry(R*S,64,24,0,2*PI,0,Math.asin(g/R));gg.rotateX(PI/2);const front=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#05070a',roughness:.05,metalness:.1,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.62}));put(bar,front,0,0,zg-(R-H)+ -H+.6);
 /* rings seen through the glass, then the coated inner lens */
 const inn=G(bar,0,0,0);for(let i=0;i<7;i++){const r=g*(1-.085*i);turn(inn,[[zg-H-4-i*5,r],[zg-H-9-i*5,r-.4],[zg-H-9-i*5,g*(1-.085*(i+1))-.3]],k.mat(['#0c0c0f','#08090b'][i%2],{roughness:.7}),72)}
 const g2=new T.SphereGeometry(g*1.1*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);const e2=k.mesh(g2,k.mat('#18301f',{roughness:.12,metalness:.35}));put(inn,e2,0,0,zg-H-42-g);turn(inn,[[zg-H-43,g*.42],[zg-H-43,g*.6]],dk,48);
 pt('front',front,{zoom:9,n:[.35,.12,1]})}
/* ================= 2x extender housing ================= */
const ext=G(bar),e0=big?24.3:model=='hj17'?25.5:21+o,e1=big?63.6:model=='hj22'||model=='hj17'?60.5:56.5+o;
{const out=[[27,12],[31.4,7.4],[35,2],[37,-3],[38.4,-8],[39.8,-15],[40.8,-22.5],[41.6,-32],[41.2,-37.4],[38.9,-41.8],[36.2,-45.8],[32.6,-49.5],[29.8,-51.6],[26.4,-52.9],[23.4,-53.7],[20,-53.9],[15,-53.2],[10,-51.4],[5,-49.4],[.3,-46.6],[-4.2,-43.2],[-8.4,-39.4],[-12,-35.2],[-15.2,-30.7],[-18,-26],[-20.5,-21]],inn=[];for(let a=-134;a<=24;a+=6)inn.push([23.6*Math.cos(a*deg),23.6*Math.sin(a*deg)]);
 ext.add(plate([...out,...inn],e1-e0-1.6,blk,.8));ext.children[0].position.z=(e0+.8)*S;
 /* rim line on the rear face */
 const g=F(ext,0,0,e0,[-1,0,0],[0,1,0]),rim=out.slice(2).map(([x,y])=>{const l=Math.hypot(x-9,y+20);return [-(x-(x-9)/l*2.6),y-(y+20)/l*2.6]});line(g,rim,.3,.05,'#07080a');
 /* legend 1x 2x with the lever */
 put(g,txt('1x',2.4),-27.2,-17,.08);put(g,txt('2x',2.4),-34,-29.4,.08);line(g,[[-32.6,-21.2],[-28.4,-22.6]],.8,.06);dot(g,-28.2,-22.7,1,.07);line(g,[[-31.6,-19.8],[-30.2,-17.8],[-31,-18]],.3,.06);line(g,[[-33.2,-23],[-34.2,-26.6],[-33.6,-26.2]],.3,.06);scr(g,-33.2,-16,0,1.2);
 /* cover plate with the zoom ratio and the wide end */
 const xs=y=>at(out.slice(0,9).map(([x,y])=>[-y,x]),-y),W=e1-e0-3.5,c=(e0+e1)/2+.4,ns=[9.6,4,-2,-8,-15,-22.5,-30,-33.5];
 {const a=ns.map(y=>[xs(y)+.12,y]),v=[],ix=[];a.forEach(([x,y])=>{v.push(x*S,y*S,(c+W/2)*S,x*S,y*S,(c-W/2)*S)});for(let i=0;i<a.length-1;i++){const b=i*2;ix.push(b,b+2,b+1,b+1,b+2,b+3)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();ext.add(k.mesh(q,blk2))}
 const face=y=>{const d=.6,X=[xs(y+d)-xs(y-d),2*d];return F(ext,xs(y)+.16,y,c,[0,0,-1],[X[0],X[1],0])};
 /* the raised plate that carries the maker's name on the lens is left blank here */
 {const b=face(-6);put(b,plate(rr(12.6,7.7,1.6),.5,blk2,.2),0,0,.05);put(b,plate(rr(10.6,5.6,1),.6,k.mat('#23262a',{metalness:.5,roughness:.35}),.15),0,-.6,.4)}
 if(0){const n=face(-21.6);put(n,txt(M.x,4.6),-3.6,.4,.1);put(n,txt(M.f,3.4),6.4,0,.1)}
 {const n=face(M.big2?-28.6:-16.2);put(n,plate(rr(M.big2?8.6:11.6,2.1,.8),.12,k.mat('#7d848a',{metalness:.4,roughness:.5}),.02),0,0,.02);put(n,txt(M.b,2.7,{color:'#14171a'}),0,0,.2)}
 if(M.big2)for(const y of [8.2,-31.8]){const q=face(y);scr(q,0,0,0,1)}}
/* lever at the rear of the housing, on the ITS-ME type */
if(!RE){const g=F(bar,28,-4.8,e0-.2,[-1,0,0],[0,1,0]);g.add(cyl(5,2.6,blk2));const a=G(g,0,0,2.2);const l=rb(5,15,2.4,1.6,blk2,.5);l.rotation.z=21*deg;put(a,l,-2.8,6.6,0);const kb=loft([[0,.8],[.8,0],[11,0],[12,1]].map(([z,e])=>[[-10.8+e,20.4],[-9.6+e,21.4-e],[-4,21.2-e],[-.9-e,18.6],[-1.4-e,12],[-3,9+e],[-7,8.8+e],[-9.6+e,12]].map(([x,y])=>[x,y,z-6])),blk2);a.add(kb);
 pt('extlever',a,{zoom:4,n:[-.55,.35,1],at:[-.36,.9,0]})}
pt('exthouse',ext,{zoom:5.5,n:[1,.05,0],at:[2.3,-1,c0()]});function c0(){return (e0+e1)/2*S}
/* ================= hood ================= */
const hood=G(bar);{const [W,H]=M.h,r0=M.h0-2,r1=M.he,N=288,rc=17,hr=M.hr,rb0=Math.min(W,H)/2-3.2;
 const bx=(t,d=0)=>{const w=W/2-d,h=H/2-d,r=rc-d*.6,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t));let R=Math.min(w/Math.max(c,1e-6),h/Math.max(s,1e-6));const x=R*c,y=R*s;if(x>w-r&&y>h-r){const a=w-r,b=h-r,m=a*c+b*s;R=m+Math.sqrt(m*m-(a*a+b*b-r*r))}return R};
 const cone=s=>rb0+1.24*(s-r0),dent=(s,t)=>{if(!M.dent)return 0;const y=Math.sin(t)*70,a=1-((s-r0-9.5)/8)**2-(y/12.5)**2;return Math.cos(t)<0&&a>0?3.6*Math.sqrt(a)*Math.min(1,a*3):0};
 const edge=t=>{if(!M.wave)return 0;const c=Math.abs(Math.cos(t))/(W/2),s=Math.abs(Math.sin(t))/(H/2);const x=Math.min(c,s)/Math.max(c,s);/* 0 in the middle of a side, 1 at a corner */return x<.45?6+3*smooth(0,.45,x):9*(1-smooth(.5,.95,x))};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[R,s]=f(t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);hood.add(o);return o};
 const hm=k.mat('#1d1f20',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.85});
 turn(hood,[[M.hn-2.6,hr-2],[M.hn-2.6,hr-.6],[M.hn-2,hr],[r0+.2,hr]],blk2,120);
 grid([t=>[hr-.5,r0],t=>[(hr+rb0)/2,r0],t=>[rb0,r0]],hm);
 const rows=[];for(let i=0;i<=52;i++){const f=i/52;rows.push(t=>{const e=r1-edge(t)-1.6,s=r0+(e-r0)*f;return [Math.min(bx(t),cone(s))-dent(s,t),s]})}grid(rows,hm);
 grid([t=>[bx(t),r1-edge(t)-1.6],t=>[bx(t,.5),r1-edge(t)-.4],t=>[bx(t,1.5),r1-edge(t)],t=>[bx(t,2.6),r1-edge(t)],t=>[bx(t,3),r1-edge(t)-.6]],hm);
 /* fine ribs inside */
 {const q=[],bk=M.L+ (M.wave?-6:.3),n=Math.round((r1-bk)/.85);for(let i=0;i<=n;i++)q.push(t=>{const e=r1-edge(t)-.6,s=e+(bk-e)*i/n;return [Math.max(M.fr+1,Math.min(bx(t,3),cone(s)-3))+(i%2?.55:0),s]});grid(q,hi);grid([q[n],t=>[M.fr-.6,bk]],hi)}
 for(const a of [22,-22,158,202,55,-55]){const g=G(hood,(M.fr+3)*Math.cos(a*deg),(M.fr+3)*Math.sin(a*deg),M.L+(M.wave?-6:.3)+.05);M.fr+6<H/2-6&&!M.wave&&scr(g,0,0,0,1.1)}
 /* index mark, knob, and the lug it sits on */
 put(C(hood,M.hn+3.2,90,hr),box(1,4.4,.25,'#d2261c'),0,0,0);
 const kg=C(hood,M.kn,180,hr-1),lh=Math.max(3.5,M.kr-hr-9.5);put(kg,rb(17,9.4,lh,1.4,blk2,.5),0,0,0);const kn=G(kg,0,0,lh);kn.add(cyl(2,3,blk2));put(kn,cyl(3.5,8.4,blk2),0,0,1.8);for(let i=0;i<22;i++){const a=i/22*2*PI,b=box(.55,.6,7.4,blk2);b.rotation.z=a;put(kn,b,3.65*Math.cos(a),3.65*Math.sin(a),6)}put(kn,cyl(3,.5,blk2,{top:2.6}),0,0,10.2);
 pt('hoodknob',kn,{zoom:4,n:[0,.3,1]});pt('hood',hood,{zoom:14,n:[.5,.2,1],at:[W/2*S*.8,0,(r1-14)*S]});k.extra('hood',hood,true)}
/* ================= drive unit: a box, measured in the rear, front and top view ================= */
const ep=(p,q,s0,s1,m,b=.4)=>{const o=plate(q,s1-s0-2*b,m,b);o.position.z=(s0+b)*S;p.add(o);return o},arcp=(cx,cy,r,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*deg;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
const drv=G(bar,0,0,DO),dz=k.mat('#0c0d0f',{roughness:.75}),s0=43.8,s1=155.8;
{const inner=[[23,-32.7],[21.9,-30.6],[22.4,-28.4],[25.6,-25.4],...arcp(0,0,36.4,-41,43,14).map(([x,y])=>[Math.max(x,22.4),y]),[25,26.2],[22.6,28.6],[21.8,30.8],[23,32.9],[28,39.4],[29.4,40]],
 q=[...inner,[50.2,40],[50.2,-40],[29.4,-40],[28,-39.2]],side=[[1,34.2],[1.5,20],[1.85,8],[1.95,0]];
 const cov=[[50.8,40],...arcp(63.2,34.5,5.5,90,5,8),[69.6,23],[70.2,12],[70.5,0],[70.2,-12],[69.6,-23],...arcp(63.2,-34.5,5.5,-5,-90,8),[50.8,-40]];
 const X=p=>p.map(([u,y])=>[-u,y]),b=G(drv);
 /* the part next to the lens is cut out round the barrel */
 const ro=Math.max(...M.P.filter(e=>e[0]<s1+DO).map(e=>e[1]),36.4)+1,sp=Math.min(s1,Math.max(118,(M.P.find(e=>e[1]>34.6)||[s1])[0]-DO-2)),cut=(R0)=>{const y0=Math.min(39,R0*.86);return [[23,-32.7],...arcp(0,0,R0,-Math.asin(Math.min(1,y0/R0))/deg,Math.asin(Math.min(1,y0/R0))/deg,20),[Math.max(29.4,R0*Math.cos(Math.asin(Math.min(1,y0/R0)))),40],[50.2,40],[50.2,-40],[Math.max(29.4,R0*Math.cos(Math.asin(Math.min(1,y0/R0)))),-40]].slice(1).map(([u,y])=>[Math.min(u,50.2),y])};
 ep(b,X(q),s0,sp,dru,.5);
 for(let i=0,n=5;i<n;i++){const a=sp+(s1-sp)*i/n,e=sp+(s1-sp)*(i+1)/n,r=Math.max(36.4,at(M.P,e+DO))+1.2;ep(b,X(cut(r)),a-.05,e,dru,i==n-1?.5:.02)}
 ep(b,X(cov),s0,s1,dru,.9);ep(b,X([[50,39.3],[51,39.3],[51,-39.3],[50,-39.3]]),s0+.4,s1-.4,dz,.05);
 pt('drive',b,{zoom:8,n:[-1,.35,.35],at:[-70*S,0,100*S]})}
/* rear face: screws, cable exits and their marks */
const BF=(u,y,d=0)=>F(drv,-u,y,s0-d,[-1,0,0],[0,1,0]),FR=(u,y,d=0)=>F(drv,-u,y,s1+d,[1,0,0],[0,1,0]);
scr(BF(54,34),0,0,0,2.2);scr(BF(54,-34),0,0,0,2.2);
const plug=(id,y,n,pins)=>{const cb=G(drv),h=BF(46,y),x=-46;put(h,plate(rr(4.3,4.2,4,10),.15,dz,.02),-.2,0,.02);
 const pl0=id=='ctrl'?[-37,-64,-28]:[-52,-72,-26],pth=[[x,y,46],[x,y,34],[x+(id=='ctrl'?1:-1),y-2,18],[x+(id=='ctrl'?4:-3),y-14,2],[pl0[0],pl0[1]+16,-14],pl0];tube(cb,pth,2.6,rub);
 const a=pth.at(-2),b=pth.at(-1),d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),t=d.map(v=>v/l),up1=[0,-t[2],t[1]],pg=F(cb,b[0],b[1],b[2],[1,0,0],up1);
 if(new T.Vector3(0,0,1).applyQuaternion(pg.quaternion).dot(new T.Vector3(...t))<0)pg.rotateX(PI);
 put(pg,cyl(3.4,6,rb2,{top:4}),0,0,-1);for(let i=0;i<5;i++){put(pg,cyl(5.6,1.5,rb2),0,0,5+i*2.6);put(pg,cyl(4.9,1.1,rb2),0,0,6.5+i*2.6)}put(pg,cyl(6.6,2,blk2),0,0,17.8);put(pg,cyl(7.4,8,blk2),0,0,19.6);for(let i=0;i<30;i++){const q=i/30*2*PI,o=box(.5,1.1,7.4,blk2);o.rotation.z=q;put(pg,o,7.5*Math.cos(q),7.5*Math.sin(q),23.6)}
 put(pg,ring(6.8,5.4,2.4,sil),0,0,26.4);put(pg,cyl(5.3,.6,dz),0,0,26.4);
 for(let i=0;i<12;i++){const q=i<8?[3.6*Math.cos(i*PI/4),3.6*Math.sin(i*PI/4)]:[1.5*Math.cos(i*PI/2+.6),1.5*Math.sin(i*PI/2+.6)];put(pg,cyl(.42,pins?1.6:.1,pins?k.mat('#b9a35c',{metalness:.6,roughness:.35}):k.mat('#020202')),q[0],q[1],27)}
 const g=BF(57,y);put(g,txt(n,2.2),2.6,0,.08);const m=new T.Mesh(new T.ShapeGeometry(k.shape([[0,.8],[-1.3,0],[0,-.8]].map(([x,y])=>[x*S,y*S]))),flat(ink));m.userData.ink=1;put(g,m,-3.6,0,.08);
 pt(id,cb,{zoom:7,n:[-.4,.2,-1],at:[-46*S,(y-14)*S,-6*S]})};
plug('ctrl',0,'CONT.',0);plug('cam',-15,'CAM.',1);
/* front face: three switches in a rounded window, their key above it, and the iris gain cap */
{const L=(x)=>70.5-(x-246)/15.5,Y=y=>(742-y)/15.5;
 scr(FR(L(502),Y(214)),0,0,0,2.3);scr(FR(L(502),Y(1270)),0,0,0,2.3);
 const w=FR(L(409),Y(711));put(w,plate(rr(4,16.5,3.9,10),.12,dz,.02),0,0,-.02);w.add(frame(8.4,33.4,.4,.35,4.1,dr2));
 const sw={};[['fsw','F',11],['zsw','Z',0],['isw','I',-11]].forEach(([id,n,y])=>{const g=G(w,0,y,.1);put(g,box(6.6,9,.2,rb2),0,0,.05);put(g,box(2.6,4.8,.3,dk),1.3,0,.15);const s=G(g,1.3,1.1,.2);s.add(rb(2.3,2.2,1.5,.3,k.mat('#d5d9da',{roughness:.5}),.15));sw[id]=s;pt(id,g,{zoom:3.4,at:[0,0,.05]});});
 var SW=sw;
 /* printed key */
 const g=FR(L(377),Y(315));line(g,[[-1.5,7],[1.6,7],[1.6,-7],[-1.5,-7],[-1.5,7]],.22,.05);[['F',237],['Z',315],['I',392]].forEach(([n,y])=>{const h=Y(y)-Y(315);line(g,[[-1.05,h+1.55],[1.05,h+1.55],[1.05,h-1.55],[-1.05,h-1.55],[-1.05,h+1.55]],.16,.05);dot(g,0,h+.8,.4,.05);const q=G(g,2.5,h,0);put(q,txt('M',1.05),0,1,.06);put(q,txt('A',1.05),0,-.95,.06);const e=G(g,4.2,h-.1,0);line(e,[[-.85,.9],[.85,.9],[.85,-.9],[-.85,-.9],[-.85,.9]],.14,.05);put(e,txt(n,1.15),0,0,.06)});
 put(FR(L(452),Y(1007)),txt('I.G.',2.6),0,0,.06);
 const t=FR(L(443),Y(1100)),cp=G(t);cp.add(cyl(3.6,.8,rb2,{top:3.4}));put(cp,txt('I.G.',1.8,{color:'#6d7376'}),0,0,.9);k.extra('igcap',cp,true);pt('ig',cp,{zoom:3.6});
 const op=G(t);op.add(cyl(3.6,.1,dk));put(op,ring(3.7,3.3,.3,dr2),0,0,0);put(op,cyl(1.9,.6,k.mat('#d9d6cc',{roughness:.6})),0,0,.1);line(op,[[-1.3,0],[1.3,0]],.5,.8,'#26282a');k.extra('igcap',op);pt('ig',op,{zoom:3.6})}
/* outer side: name plate, reads from the mount to the front */
{const g=F(drv,-70.45,0,(63.4+138.5)/2,[0,0,1],[0,1,0]);put(g,plate(rr(37.5,6.2,1),.35,k.mat('#0a0b0c',{roughness:.5}),.05),0,0,-.1);const e=G(g,0,0,.4);line(e,[[-37,5.7],[37,5.7],[37,-5.7],[-37,-5.7],[-37,5.7]],.18,.05,'#8d9396');put(e,txt(M.n+' ITS-'+(RE?'RE':'ME'),3.4),-9,0,.06);const r=G(e,28,0,0);line(r,[[-6.8,3.8],[6.8,3.8],[6.8,-3.8],[-6.8,-3.8],[-6.8,3.8]],.25,.05);put(r,txt(M.x,5),0,0,.06);pt('model',g,{zoom:6})}
/* slot in the side of the drive unit next to the lens, with a screw in it */
{const g=F(drv,-33,40,98,[0,0,-1],[-1,0,0]);put(g,plate(rr(2.6,5,1),.1,dz,.02),0,0,.02);scr(g,0,-2.6,.05,1.6)}
/* seat plate under the lens, with four M3 holes: 24.5 mm along the lens and 20 mm across */
{const y=-Math.max(36.8,at(M.P,98.6)*0+36.8),b=G(drv),pl=box(32.5+0,2.8,32.5,dru);put(b,pl,4.5,y-1.4,82.3);const br=box(14,7,32.5,dru);put(b,br,18,y+2,82.3);const ar=box(8,5,32.5,dru);put(b,ar,-17.5,y-.6,82.3);
 const u=F(b,-6,y-2.85,82.4,[0,0,-1],[1,0,0]);for(const x of [-12.25,12.25])for(const v of [-10,10]){put(u,cyl(1.5,.06,dk),x,v,.02);put(u,ring(1.9,1.5,.1,nik),x,v,.02)}for(const x of [-11.2,11.2]){const e=G(u,x,27.4,-3.6);put(e,cyl(3.6,3.7,blk2),0,0,0);const h=k.cyl(1.9*S,.1*S,dk,{seg:6});put(e,h,0,0,3.68)}pt('holes',b,{zoom:6,n:[.2,-1,.1],at:[0,(y-3)*S,82*S]})}
/* flat plate on the side of the extender housing, towards the drive unit */
{const a0=[[25.6,7],[25.6,-9],[21.6,-20],[18.4,-26.2],[12.4,-35.4],[5,-42]],q=[...a0.map(([u,y])=>[-u,y]),...a0.slice().reverse().map(([u,y])=>[-(u-1.6),y+1])];ep(ext,q,23.6+o,Math.min(60.7,56)+o,blk2,.15)}
/* ================= IE servo unit for the extender, on the ITS-RE type ================= */
if(RE){const ie=G(bar,0,0,IO),X=q=>q.map(([x,y])=>[x,y]),m=dru;
 const outer=[[31.4,56.5],[36.6,54.6],[39.4,51.6],[51.2,32.4],[53,26.5]];
 /* rear part, in two depths */
 ep(ie,X([[20.4,56.5],...outer,[53,-33.5],[43.4,-43],[40.3,-43],[40.3,-27],[29.2,-16],[29.2,24],[22.7,30],[20.4,30]]),9.2,46.2,m,.9);
 ep(ie,X([[-1.6,55],[0,56.5],[20.4,56.5],[20.4,30],[-1,30],[-1.6,31]]),23.4,46.2,m,.6);
 /* rear covers with their screws */
 ep(ie,X([[20.9,55],[31.4,55],[36,53.2],[38.4,50.6],[50,31.8],[51.6,26.2],[51.6,-26.2],[50.6,-27],[40.6,-27],[30,-16.4],[30,24.6],[23.4,31],[20.9,31]]),8.9,9.6,dr2,.1);
 ep(ie,X([[0,55],[19.9,55],[19.9,31],[0,31]]),23.1,23.8,dr2,.1);
 for(const [x,y,s] of [[2.4,52.5,23.1],[49,27.5,8.9],[49,-24.4,8.9]])scr(F(ie,x,y,s,[-1,0,0],[0,1,0]),0,0,0,1.6);
 /* front part: a wall beside the lens with a rounded corner */
 {const w=G(ie);w.rotation.y=PI/2;/* its x runs to the rear, its z to the outside */const pf=[[-46,-3],[-77.8,-3],...Array.from({length:9},(_,i)=>{const t=(90+i*90/8)*deg;return [-77.8+24*Math.cos(t),-27+24*Math.sin(t)]}),[-101.8,-42.6],[-46,-42.6]];const p=plate(pf.map(([z,y])=>[z,y]),53-41-1.6,m,.8);w.add(p);p.position.z=41.8*S;const sh=plate([[-101.8,-42.8],[-46,-42.8],[-46,-38],[-101.8,-38]],41-24-1,m,.3);w.add(sh);sh.position.z=24.4*S}
 put(ie,box(18,6,5,blk2),33,-38,104);
 /* motor */
 {const g=G(ie,38.6,26.9,46.2);g.add(cyl(10,1.4,blk2));put(g,cyl(8.85,33,m),0,0,1.2);put(g,cyl(8.85,1.6,m,{top:8.5}),0,0,34);put(g,cyl(8.5,10.6,m),0,0,35.6);put(g,cyl(8.2,.2,dz),0,0,46.2)}
 pt('ie',ie,{zoom:9,n:[1,.2,.2],at:[50*S,0,30*S]});
 {const g=G(ie,44.5,6.8,46.1);g.add(cyl(5.2,1,blk2));put(g,ring(4.4,3.6,6.3,sil),0,0,.8);put(g,cyl(3.7,.5,dk),0,0,1);for(let i=0;i<6;i++){const a=i<5?i*72*deg+PI/2:0,r=i<5?2.1:0;put(g,cyl(.36,.1,'#b9a35c'),r*Math.cos(a),r*Math.sin(a),1.5)}pt('extrem',g,{zoom:3.6,n:[.35,.1,1]})}
 scr(F(ie,43.6,-.8,46.4,[1,0,0],[0,1,0]),0,0,0,2)}
/* ================= movement: rings, switches and lever follow the practice page ================= */
{const span=A=>{const v=Object.values(A);return [Math.min(...v),Math.max(...v)]},[z0,z1]=span(zA),fmax=mA['∞'],fmin=Math.min(...Object.values(mA)),io=iA['1.8']??iA['2.8']??iA['5.6'],ic=iA.C;
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=(1-(x.zoom??1))*(z1-z0)*deg;fr.rotation.z=(x.foc||0)*(fmax-fmin)*deg;irr.rotation.z=(x.iris||0)*(io-ic)*deg;mr.rotation.z=(x.mac||0)*30*deg;
  for(const [id,n] of [['fsw','f'],['zsw','z'],['isw','i']])SW[id].position.y=(x[n]=='A'?-1.1:1.1)*S;if(!RE)k.parts.extlever[0].obj.rotation.z=x.ext==2?66*deg:0});k.screens.at(-1)({})}
if(RE)for(const id of ['macrobtn','macroring'])delete k.parts[id];
{k.scene.updateMatrixWorld(true);for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));p.o.n=v.applyQuaternion(pq).toArray()}}}
};
