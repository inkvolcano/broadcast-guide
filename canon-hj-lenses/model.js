/* Canon portable HD lenses (HDxs and HDgc) with IASE S drive unit: 3D model of nine lenses. All sizes are in mm. The turned profile, rings, scales, ribs and hood of each lens and the outline of the drive unit
   are measured in that lens's own size drawing (manual BT1-B037-A, PDF p. 99-107). Finish, teeth and print follow the maker's photos of the HJ14ex4.3B, HJ24ex7.5B and of the same drive unit on the CJ20ex5B.
   Scale: 1 unit = 16.7 mm (S = 0.06 units per mm). s = distance in front of the lens mount face (z), y = height above the lens axis, u = distance from the axis towards the drive unit (x = -u). */
window.HJ_BUILD=(k,model='hj14')=>{
const T=k.T,S=.06,PI=Math.PI;
const M={
hj14:{n:'HJ14ex4.3B',x:'14×',f:'4.3',xs:0,o:2.3,L:247.8,h:[158.6,145.7],h0:241.5,hn:229,hr:50,he:278.8,wave:1,kn:234.6,kr:71.6,fr:47.5,gl:42,line:'HJ14ex4.3B  4.3-60mm  1:1.8',ts:0,gr:[191,193.3,42.1],pad:[138.8,190.6,27],
 P:[[127.2,34.4],[132,35.2],[138,36.3],[141,38.2],[143.7,40.3],[145.5,41.7],[148,42.2],[152,42.6],[186.6,42.6],[190.5,42.1],[193.4,41.7],[201,41.2],[204.4,41.3],[208.8,40.5],[211.2,39.9],[222.6,39.9],[225,42.4],[227.1,44.5],[227.3,47.2],[228.9,48.3],[231,47.8],[231.4,47.5],[233.4,47.5],[233.5,46.9],[234.4,46.9],[234.5,47.5],[241,47.5]],b:'HDXS',nf:1,uo:0,
 F:{ft:'1@145 1.5@284 2.5@480 5@600 10@720 30@773 ft@838',m:'.3@125 .4@211 .5@316 .7@453 1.3@570 2.5@689 5@743 ∞@793 m@839',z:'4.3@172 8@326 15@481 30@620 60@768',i:'C@285 16@383 11@439 8@513 5.6@570 4@638 2.8@684 1.8@753'}},
cj12:{n:'CJ12ex4.3B',x:'12×',f:'4.3',xs:0,o:2.3,L:247.8,h:[158.6,145.7],h0:241.5,hn:229,hr:50,he:274,wave:1,kn:234.6,kr:71.6,fr:47.5,gl:42,line:'CJ12ex4.3B  4.3-52mm  1:1.8',lt:'CANON BCTV ZOOM LENS',ts:196.5,gr:[191,193.3,42.1],pad:[138.8,190.6,27],
 P:[[127.2,34.4],[132,35.2],[138,36.3],[141,38.2],[143.7,40.3],[145.5,41.7],[148,42.2],[152,42.6],[186.6,42.6],[190.5,42.1],[193.4,41.7],[201,41.2],[204.4,41.3],[208.8,40.5],[211.2,39.9],[222.6,39.9],[225,42.4],[227.1,44.5],[227.3,47.2],[228.9,48.3],[231,47.8],[231.4,47.5],[233.4,47.5],[233.5,46.9],[234.4,46.9],[234.5,47.5],[241,47.5]],u4:1,uo:0,
 F:{ft:'1@145 1.5@284 2.5@480 5@600 10@720 30@773 ft@838',m:'.3@125 .4@211 .5@316 .7@453 1.3@570 2.5@689 5@743 ∞@793 m@839',z:'4.3@172 30@679 52@768',i:'C@285 16@383 11@439 8@513 5.6@570 4@638 2.8@684 1.8@753'}},
hj17:{n:'HJ17ex6.2B',x:'17×',f:'6.2',b:'HDXS',L:240.5,h:[138,126.4],h0:240.2,hn:227,hr:55,he:278.2,kn:229.7,kr:65.5,fr:49.25,gl:44,ts:0,gr:[208.6,209.7,47.9],gc:1,pad:[139,205.5,24],knz:[128,138.4,72],
 P:[[126,33.9],[128.4,34.6],[131.2,35.5],[134.8,36.4],[138.4,37.2],[141.2,38.1],[143.2,39],[145.2,40],[148,42],[151.2,44.1],[154.8,46.1],[159.6,47.9],[163.2,48.7],[175,49.2],[195,49.2],[208.2,48],[209.8,48],[212.4,48],[212.8,47],[213.6,47],[214,47.6],[218.8,48.5],[222.5,49.8],[223.5,49.9],[228,49.9],[228.2,49.3],[240.5,49.3]],
 F:{ft:'1.4@142 2@277 3@392 4.5@458 6@527 8@575 15@682 50@752 ft@814',m:'.4@113 .5@191 .7@315 1@401 1.5@477 2.5@574 5@682 ∞@765 m@814',z:'6.2@178 12@418 25@540 50@659 106@767',i:'C@581 16@685 11@739 8@791 5.6@838'}},
hj18:{n:'HJ18ex7.6B',x:'18×',f:'7.6',xs:0,L:206.2,h:[131.9,103.3],h0:205,hn:195,hr:45.6,he:241.4,kn:200,kr:58.5,fr:42.5,gl:38,line:'HJ18ex7.6B  7.6-137mm  1:1.8',ts:190.2,gr:[184.1,186,43.9],pad:[137.4,178.8,28],
 P:[[126,35.1],[130.4,36.2],[134.8,37.4],[138.3,39.1],[141,41],[143.9,42.9],[147,44.1],[150.9,45.1],[160,45.4],[177.9,45.3],[180.8,44.2],[183.1,43.6],[186,43.8],[186.2,42.8],[187.5,42.8],[187.7,43.3],[194.3,43.3],[194.4,42.5],[197.3,42.5],[197.4,42.1],[198.3,42.1],[198.4,42.5],[206.2,42.5]],b:'HDXS',big2:1,
 F:{ft:'2@89 2.5@176 3.5@335 5@473 10@635 50@742 ft@812',m:'.7@138 1@305 1.3@419 2@553 3@632 5@690 ∞@766 m@812',z:'7.6@176 15@330 30@483 60@623 137@765',i:'C@282 16@380 11@436 8@510 5.6@567 4@635 2.8@681 1.8@750'}},
hj1828:{n:'HJ18ex28B',x:'18×',f:'28',xs:0,o:15.9,big:1,L:268.3,h:[160,150],h0:268,hn:255,hr:64,he:309,kn:260,kr:76,fr:60.5,gl:49,line:'HJ18ex28B  28-500mm  1:2.8',ts:0,gr:[245.6,247.4,61.1],pad:[169.7,217.5,38],blade:[218.8,229.8,38],knz:[144.8,163,48],
 P:[[142.7,34.4],[144.1,36.3],[148,37.3],[153,38.2],[158.5,39.2],[164,40.1],[167,41.2],[169.5,42.2],[173,45],[177,47.7],[181.5,50.9],[185,52.7],[189,54.1],[194,54.6],[206,55.5],[218.5,56.3],[222,57.4],[229,58.9],[233.4,60.1],[245.7,60.8],[253.9,61.1],[254,60.5],[260.2,60.5],[260.3,60],[261.6,60],[261.7,60.5],[268.3,60.5]],b:'HDXS',uo:13.5,
 F:{ft:'10@253 12@329 16@430 20@493 30@575 50@655 ft@771',m:'3@170 3.5@308 4@360 5@441 7@542 10@597 20@666 ∞@733 m@772',z:'28@235 60@398 125@551 250@683 500@735',i:'C@348 16@431 11@479 8@542 5.6@609 4@668 2.8@735'}},
hj21:{n:'HJ21ex7.5B',x:'21×',f:'7.5',b:'HDXS',L:260.1,h:[187,145.6],h0:260,hn:247,hr:64,he:299.6,kn:251.7,kr:73,fr:58.5,gl:52,ts:227,line:'',lt:'CANON HDTV ZOOM LENS',gr:[230.5,231.3,54.2],gc:1,pad:[169.5,221.5,30],knz:[136,152,40],
 P:[[126,33.5],[129.6,33.1],[130.4,34.7],[131.6,35.6],[136,36],[139.6,36.5],[144.4,38.3],[148.8,41],[153.6,44],[158,46.7],[161.2,49.5],[164.4,52.8],[168,54.9],[171.2,55.7],[222.8,55.2],[223,54.8],[224.4,54.8],[224.6,55.3],[230.2,55.2],[230.4,53.8],[231.3,53.8],[231.6,55.8],[235.6,59.7],[246,59.9],[246.2,58.5],[260.1,58.5]],
 F:{ft:'4.5@210 6@341 12@558 20@637 50@701 ft@789',m:'1@168 1.3@191 1.7@314 2.5@468 4@572 7@652 ∞@740 m@789',z:'7.5@178 20@428 40@565 80@670 158@766',i:'C@581 16@684 11@740 8@789 5.6@838'}},
hj24:{n:'HJ24ex7.5B',x:'24×',f:'7.5',xs:0,L:221.4,h:[136.1,124.1],h0:221,hn:209,hr:51.5,he:259.2,kn:211,kr:64,fr:49,gl:38.5,line:'HJ24ex7.5B  7.5-180mm  1:1.8',ts:199.4,gr:[188.9,190.9,46.3],pad:[137.4,187.3,30],
 P:[[125.4,35],[128.5,35.8],[135.6,36.2],[140,37.1],[143.1,38.9],[145.3,40.9],[147.2,43.1],[149.7,45.1],[152,46.2],[154.7,46.9],[186.6,47],[188.8,46.5],[190.8,46.2],[191.8,45.8],[191.9,46.2],[194.7,46.1],[195,44.6],[197,45.4],[201.3,45.5],[202.8,48.2],[203.8,49.5],[205.3,50.2],[205.4,49],[208,49],[208.1,48.6],[209,48.6],[209.1,49],[221.4,49]],b:'HDXS',big2:1,dent:1,
 F:{ft:'2.8@97 3.5@223 4.5@340 6@456 12@568 20@656 50@756 ft@822',m:'1@183 1.3@317 1.7@430 2.5@508 4@583 7@655 ∞@776 m@822',z:'7.5@187 20@467 40@594 80@688 180@775',i:'C@293 16@391 11@447 8@521 5.6@578 4@646 2.8@691 1.8@761'}},
kj10:{n:'KJ10ex4.5B',x:'10×',f:'4.5',b:'HDGC',L:237.6,h:[186,145],h0:233.5,hn:221.5,hr:52.5,he:268.6,wave:1,kn:224,kr:68,fr:47.5,gl:42,ts:185.3,line:'',lt:'CANON BCTV ZOOM LENS',zl:'4.5-45mm 1:1.8 CANON MADE IN JAPAN',gr:[181.9,183,40.2],gc:1,pad:[142,180,22],knz:[125.8,135.6,60],
 P:[[125.2,34],[126.4,35],[129.2,35.9],[134,37.7],[136.4,39.2],[138.8,40.3],[141.6,41.1],[151.6,42],[170,41.8],[178.8,41.1],[181.6,40.5],[183.2,40.5],[187.6,40.4],[188,39.7],[198,38.7],[211.2,39.7],[214.4,41.9],[216.8,44.4],[217.2,47.6],[218.5,48.5],[221,48],[221.4,47.5],[230,47.5]],
 F:{ft:'1@108 1.5@239 2.5@432 5@600 10@680 30@730 ft@796',m:'.3@104 .4@187 .5@275 .7@402 1.3@571 2.5@663 5@710 ∞@753 m@797',z:'4.5@178 8@343 15@513 30@663 45@765',i:'C@580 16@685 11@739 8@789 5.6@836'}},
kj17:{n:'KJ17ex7.7B',x:'17×',f:'7.7',b:'HDGC',L:197.6,h:[132,103.3],h0:197,hn:187,hr:46.5,he:232.5,kn:191.5,kr:57.5,fr:42.3,gl:37,ts:0,gr:[174.6,175.4,42.2],gc:1,pad:[137.5,165,22],knz:[125.2,136,54],
 P:[[125.2,35.2],[130.4,36.1],[135.6,37.9],[138.8,39.6],[141.2,41.6],[144,43.6],[155,44.2],[165,44],[171.6,43],[172,42.5],[174.4,42.5],[175.2,42.2],[176,42.6],[177.2,43.3],[185.4,43.6],[185.6,42.3],[197.6,42.3]],
 F:{ft:'2@103 2.5@185 3@273 4.5@445 6@532 12@653 50@731 ft@796',m:'.6@100 .7@148 .8@208 1.0@316 1.3@427 1.7@514 2.5@598 4@662 7@705 ∞@753 m@797',z:'7.7@178 15@350 30@513 60@646 131@766',i:'C@286 16@382 11@447 8@507 5.6@572 4@632 2.8@689 1.8@749'}},
kj22:{n:'KJ22ex7.6B',x:'22×',f:'7.6',b:'HDGC',L:218.6,h:[152,128],h0:219.5,hn:204,hr:52,he:263.9,kn:208.6,kr:64.5,fr:49,gl:43,ts:0,gr:[194.9,195.4,48.9],gc:1,pad:[141.5,184.5,24],knz:[129,140,72],
 P:[[128,34],[129.6,34.9],[132.4,35.7],[137.2,36.6],[142,38.4],[145.6,40.1],[148.8,41.9],[152,43.9],[155.2,45.7],[160,47.6],[165.2,48.5],[178,48.6],[185.2,47.6],[186.4,47.1],[194.4,49],[195.3,48.8],[195.6,49.3],[197,49.4],[197.2,48.7],[197.6,48.7],[198,49.7],[202,49.6],[202.2,49],[218.6,49]],
 F:{ft:'4.5@217 6@341 12@558 20@636 50@701 ft@789',m:'1@90 1.3@193 1.7@315 2.5@470 4@574 7@650 ∞@739 m@789',z:'7.6@178 20@428 40@565 80@670 168@765',i:'C@580 16@685 11@737 8@789 5.6@836'}}
}[model]||{};
const o=M.o||0,big=M.big,DO=({hj17:2.3,hj18:-1.8,hj1828:13.5,hj21:2.3,hj24:-1.8,kj10:-1.8,kj17:-1.7,kj22:2.3})[model]||0;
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
const Z=big?{ir:[82.4,86.8,33.9,35.6,150],ib:[66,82.4],is:81.2,ix:[87,94.6,34.4],z:[94.6,99.8,34],t1:[99.9,102.2],z2:[102.4,104.5,34],t2:[104.6,106.8],z3:[107,110.6,34],fx:[110.8,118,34.6],f:[118.2,126.4,34.1],b:[127.4,139.4,35.6],zs:98.2,ft:123.9,fm:120.7}:
 {ir:[67.4+o,73.1+o,32.6,33.8,110],ib:[57+o,67.4+o],is:65.9+o,ix:[73.2+o,80.8+o,32.9],z:[80.9+o,85.3+o,32.4],t1:[85.4+o,87.4+o],z2:[87.5+o,89.6+o,32.3],t2:[89.7+o,91.9+o],z3:[92+o,95.6+o,32.6],fx:[95.7+o,102.9+o,33.1],f:[103+o,112.9+o,32.6],b:[113.3+o,125.8+o,34],zs:83.1+o,ft:108.3+o,fm:104.3+o};
const kx=big?10.58:12.43,rsc={ft:Z.f[2],m:Z.f[2],z:Z.z[2],i:big?33.9:32.45};
/* scale figures: name@pixel in the drawing, turned into an angle on the ring */
const fig=(p,key,s,h,col)=>{const R=rsc[key],A={};for(const q of M.F[key].split(' ')){const [t,x]=q.split('@'),a=Math.asin(Math.max(-1,Math.min(1,(x-480)/kx/R)))/deg;A[t]=a;if(M.nf)continue;const c=C(p,s,a,R);put(c,txt(t.replace(/^\./,'0.'),h,{color:col||ink}),0,0,.12)}if(key=='m'&&A['.8']!=null&&model=='cj27'){}return A};
/* iris */
turn(rear,big?[[53+o-16.5,0],[56,29.6],[64,30],[72,31.2],[79.6,32],[79.7,33],[81.4,33.6],[82.4,33.9]]:[[53+o,29.8],[57+o,30],[62+o,30.4],[65+o,31],[67.4+o,33]],blk);
const irr=G(bar);if(!big)turn(irr,[[64.6+o,30.9],[64.7+o,31.6],[67.4+o,32.4],[67.4+o,32.7],[73.1+o,32.7]],blk);else turn(irr,[[79.8,32.4],[80,33.3],[82.4,33.9],[86.8,33.9]],blk);gear(irr,Z.ir[0],Z.ir[1],Z.ir[2],Z.ir[3],Z.ir[4],rb2);const iA=fig(irr,'i',Z.is,big?2.1:2.2);
pt('iris',irr,{zoom:5,n:[1,.4,-.1],at:[2,.3,(Z.is+3)*S]});
turn(bar,[[Z.ix[0],32],[Z.ix[0],Z.ix[2]],[Z.ix[1],Z.ix[2]],[Z.ix[1],32]],blk);{const c=C(bar,(Z.ix[0]+Z.ix[1])/2,43.5,Z.ix[2]);line(c,[[0,-3.6],[0,3.6]],.5,.08)}
/* zoom */
const zr=G(bar);turn(zr,[[Z.z[0],Z.z[2]],[Z.z[1],Z.z[2]],[Z.t1[1],32.3],[Z.z2[1],Z.z2[2]],[Z.t2[0],Z.z3[2]],[Z.z3[1],Z.z3[2]]],blk);gear(zr,Z.t1[0],Z.t1[1],32.4,big?35.6:34.1,110,rb2,.15);gear(zr,Z.t2[0],Z.t2[1],32.4,big?35.6:34.1,110,rb2,.15);
const zA=fig(zr,'z',Z.zs,big?2.7:3);
pt('zoomring',zr,{zoom:5,n:[1,.35,0],at:[2,.3,Z.zs*S]});
/* lever: 21 degrees below the wide end of the scale, on the front toothed ring */
{const wide=Math.min(...Object.values(zA)),c=C(zr,Z.t1[0]+1.6,wide-26,33.4),v=G(c);v.add(cyl(3.1,3,blk2));put(v,cyl(2.7,9,btn,{top:2}),0,0,2.6);put(v,cyl(2.2,5,btn,{top:3.6}),0,0,10.8);const b=k.mesh(new T.SphereGeometry(4.3*S,24,16),btn);put(v,b,0,0,17.6);for(const h of [15.6,17,18.4]){const t=k.mesh(new T.TorusGeometry((h==17?4.32:h>17?4.25:3.8)*S,.18*S,8,32),dk);put(v,t,0,0,h)}
 pt('zoomlever',v,{zoom:4,n:[.75,0,.1],at:[0,0,.9]})}
/* fixed band with the focus index and three threaded holes */
turn(bar,[[Z.fx[0],32],[Z.fx[0],Z.fx[2]],[Z.fx[1],Z.fx[2]],[Z.fx[1],32]],blk);{const s=(Z.fx[0]+Z.fx[1])/2;line(C(bar,s,43.5,Z.fx[2]),[[0,-3.4],[0,3.4]],.5,.08);for(const a of [20,-23.5]){const c=C(bar,s,a,Z.fx[2]);c.add(ring(2.2,1.6,.12,blk2));put(c,cyl(1.6,.04,dk),0,0,.02)}for(const a of [-52,-88,-104]){const c=C(bar,s,a,Z.fx[2]);put(c,cyl(1.7,.05,dk),0,0,.02)}}
/* focus */
const fr=G(bar);turn(fr,[[Z.f[0],Z.f[2]],[Z.f[1],Z.f[2]],[Z.b[0]-.1,Z.b[2]-1.1],[Z.b[1]+.2,Z.b[2]-1.1]],blk);const fA=fig(fr,'ft',Z.ft,big?2.7:3),mA=fig(fr,'m',Z.fm,big?2.7:3,ora);
gear(fr,Z.b[0],Z.b[1],Z.b[2]-1,Z.b[2],132,rb2,.12);
const q=M.P,L0=big?139.5:125.9+o*.6,pd=M.pad,kz=M.knz||[124.8+o*.6,136.4+o*.4,72],end=M.gr[0]-.4;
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
const ext=G(bar),e0=big?24.3:21+o,e1=big?63.6:56.5+o;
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
 if(M.big2){const n=face(-21.6);put(n,txt(M.x,4.6),-3.6,.4,.1);put(n,txt(M.f,3.4),6.4,0,.1)}
 if(M.u4){const n=face(-16);put(n,k.frame(7.4*S,4.6*S,.2*S,.35*S,.9*S,k.mat('#d8c169',{metalness:.4,roughness:.5})),0,0,.2);put(n,txt('4K',3,{color:gold}),0,0,.3);const q=face(-25);put(q,txt(M.x,4.2),-3.8,.2,.1);put(q,txt(M.f,3),5.6,0,.1);for(const y of [8.2,-31.8])scr(face(y),0,0,0,1)}else {const n=face(M.big2?-28.6:-16.2);put(n,plate(rr(M.big2?8.6:11.6,2.1,.8),.12,k.mat('#7d848a',{metalness:.4,roughness:.5}),.02),0,0,.02);put(n,txt(M.b,2.7,{color:'#14171a'}),0,0,.2)}
 if(M.big2)for(const y of [8.2,-31.8]){const q=face(y);scr(q,0,0,0,1)}}
/* lever at the rear of the housing */
{const g=F(bar,28,-4.8,e0-.2,[-1,0,0],[0,1,0]);g.add(cyl(5,2.6,blk2));const a=G(g,0,0,2.2);const l=rb(5,15,2.4,1.6,blk2,.5);l.rotation.z=21*deg;put(a,l,-2.8,6.6,0);const kb=loft([[0,.8],[.8,0],[11,0],[12,1]].map(([z,e])=>[[-10.8+e,20.4],[-9.6+e,21.4-e],[-4,21.2-e],[-.9-e,18.6],[-1.4-e,12],[-3,9+e],[-7,8.8+e],[-9.6+e,12]].map(([x,y])=>[x,y,z-6])),blk2);a.add(kb);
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
/* ================= drive unit IASE S: a body lofted through cross-sections, measured in the top, side, front and rear view ================= */
const drv=G(bar,0,0,DO),dz=k.mat('#0f1012',{roughness:.7});
const Tdr=[[160,0],[164,-3],[170.5,-14],[176,-24],[181,-33],[183.7,-38]];
const TIu=[[46,20],[115,22],[118,24],[124,32.6],[131,38],[141,40.4],[153,43],[165,52],[170.6,59],[175.5,53.6],[180,54.2],[183.7,60]],TIy=[[46,-27],[115,-27],[124,-30],[131,-34],[153,-41],[170,-44],[183.7,-45]],
 TBu=[[46,39],[118,40],[131,45],[153,50],[165,57],[170.6,62.6],[175.5,57],[183.7,63]],TBy=[[46,-54.6],[150,-55],[156,-53],[171,-48.5],[178,-50],[183.7,-47]],TBo=[[46,60],[150,61],[170,68],[183.7,69]],
 TR=[[46,34.9],[118,34.9],[126,40],[140,48],[155,56],[170,62],[183.7,64]],
 TE=[[46,37],[58,40],[64,35],[82,35],[95,27.5],[105,26.5],[112,33],[122,42.5],[129,50],[141,56.5],[155,65],[165,68],[175,68],[183.7,67]],TC=[[46,49.6],[119,49.8],[125,51.8],[155,66.8],[165,69.4],[183.7,68.5]],
 Tdu=[[46,8.5],[82,8.5],[95,2],[183.7,1.6]],Tdy=[[46,8.5],[82,8.5],[95,7],[118,9],[150,10],[165,6],[183.7,4]],
 Tuo=[[46,84.4],[60,86],[80,88],[100,88.6],[130,88],[150,85.6],[160,83],[168,80],[176,77],[183.7,75]],
 Tud=[[46,115],[61,114.9],[66,113.8],[70.7,112.3],[74.6,109.6],[80,99.4],[86,94.6],[93,91.9],[111,91.8],[141,88.9],[155,86.7],[165,84.2],[173,82],[179,79.8],[183.7,77]],
 Tyu=[[46,-2.8],[72,-2.8],[80,3],[90,4],[111,2],[141,-6],[155,-13],[165,-19],[175,-31],[183.7,-39.5]],Tyl=[[46,-17.2],[72,-18],[80,-19.5],[141,-24],[155,-30],[166,-36],[183.7,-43]],
 /* lower outside, three points between the outer edge and the bottom */
 Tau=[[46,104],[72,103],[78,95.5],[86,91.6],[100,90.6],[141,87.6],[155,85],[170,81.6],[183.7,76.6]],Tay=[[46,-35.5],[72,-35.5],[86,-32],[141,-33],[155,-37],[170,-42.5],[183.7,-45]],
 Tbu=[[46,84.4],[150,83.4],[170,79],[183.7,74.6]],Tby=[[46,-36.6],[72,-36.8],[86,-43],[141,-44],[155,-46],[183.7,-46.6]],Tcu=[[46,73.6],[150,73.6],[170,74],[183.7,72]],Tcy=[[46,-49.8],[150,-51],[170,-48.8],[183.7,-47]];
const top=(s,u)=>25.3-.237*(s-75)-.22*(u-78)+at(Tdr,s),topR=(s,u)=>{const c=at(TC,s);return u<c?top(s,c)-.075*(c-u):top(s,u)};
/* the rear face leans forward above the middle: there the display sits */
const rearZ=y=>48.6+Math.max(0,y-3)*.33;
const sec=(s,d=0)=>{const t=q=>at(q,s),R=t(TR)+.3,E=t(TE),C0=t(TC),uo=t(Tuo),ud=t(Tud),I=[t(TIu),t(TIy)],e=[E,topR(s,E)],l=[E-t(Tdu),e[1]-t(Tdy)],a0=Math.atan2(I[1],I[0]);let a1=Math.atan2(l[1],l[0]);if(Math.hypot(...l)<R){l[0]=R*Math.cos(a1);l[1]=R*Math.sin(a1)}
 const p=[I],r0=Math.max(R,Math.hypot(...I)),r1=Math.hypot(...l);for(const f of [.2,.45,.7,.88]){const a=a0+(a1-a0)*f,r=f<.45?r0+(R-r0)*f/.45:f>.7?R+(r1-R)*(f-.7)/.3:R;p.push([r*Math.cos(a),r*Math.sin(a)])}
 const yo=top(s,uo),yu=t(Tyu),yl=t(Tyl);
 p.push(l,[e[0]-.9,e[1]-1.1],[e[0]+.8,topR(s,e[0]+.8)],[Math.max(C0,e[0]+1.4),topR(s,Math.max(C0,e[0]+1.4))],[(C0+uo)/2+1,top(s,(C0+uo)/2+1)],[uo-1.6,top(s,uo-1.6)],[uo+.2,yo-.9],[uo+Math.min(2.6,(ud-uo)*.5),yo-(yo-yu)*.24]);
 const g=p.at(-1);p.push([g[0]+(ud-g[0])*.5,g[1]+(yu-g[1])*.5+(ud>100?.0:1.6)],[ud-.8,yu+.8],[ud,yu-.8],[ud,yl],[t(Tau),t(Tay)],[t(Tbu),t(Tby)],[t(Tcu),t(Tcy)],[t(TBo),t(TBy)],[t(TBu)+1,t(TBy)],[t(TBu),t(TBy)+1]);
 const m=[60,-8];return p.map(([u,y])=>{if(d){const h=Math.hypot(u-m[0],y-m[1])||1;u-=(u-m[0])/h*d;y-=(y-m[1])/h*d}let z=s;if(s<62.5){const q=rearZ(y);z=q+(s-46)*(62.5-q)/16.5}return [-u,y,z]})};
{const ss=[46,46.3,47.2,50,54,58,61,64,66,68.5,70.7,72.6,74.6,77,80,83,86,90,93,96,100,105,108,112,115,118,121,124,127.5,131,135,141,146,150,153,156,160,163,165,168,170.6,173,175.5,178,180,182,183.2,183.7];
 const b=loft(ss.map((s,i)=>i==0||i==ss.length-1?sec(s,1.3):i==1||i==ss.length-2?sec(s,.4):sec(s)),dru,{crease:34,c0:0});drv.add(b);
 /* rear face in two flat pieces: upright below, leaning above */
 {const q=sec(46,1.3).map(([x,y])=>[x,y]);for(const up of [0,1]){const o=[],in_=v=>up?v[1]>=3:v[1]<=3;q.forEach((a,i)=>{const b=q[(i+1)%q.length];if(in_(a))o.push(a);if(in_(a)!=in_(b)){const f=(3-a[1])/(b[1]-a[1]);o.push([a[0]+f*(b[0]-a[0]),3])}});const tr=T.ShapeUtils.triangulateShape(o.map(v=>new T.Vector2(v[0],v[1])),[]),gm=new T.BufferGeometry;gm.setAttribute('position',new T.Float32BufferAttribute(o.flatMap(v=>[v[0]*S,v[1]*S,rearZ(v[1])*S]),3));gm.setIndex(tr.flat());gm.computeVertexNormals();const ob=k.mesh(gm,dru);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;const nz=gm.attributes.normal;if(nz.getZ(0)>0){gm.setIndex(tr.flatMap(([a,b,c])=>[a,c,b]));gm.computeVertexNormals()}b.add(ob)}}
 pt('drive',b,{zoom:8,n:[-1,.35,-.1],at:[-90*S,-8*S,110*S]})}
/* frames on the top face: x reads away from the lens, y to the front */
const TF=(s,u,y)=>F(drv,-u,y??topR(s,u),s,[-1,u<at(TC,s)?.075:-.22,0],[0,-.237-(at(Tdr,s-1)-at(Tdr,s+1))/2,1]);
/* a domed button in a ring-shaped seat */
const dome=(p,r,m,h=1.5)=>{const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push(new T.Vector2(Math.max(.0001,r*Math.sin(t))*S,(h*Math.cos(t)+.7)*S))}q.push(new T.Vector2(r*S,0));const g=new T.LatheGeometry(q,48);g.rotateX(PI/2);const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;p.add(ob);return ob};
const seat=(p,r)=>{put(p,cyl(r+.9,.3,dz),0,0,-.1);p.add(ring(r+1.5,r+.8,.35,dr2))};
const knob=(id,s,u,r,m,h)=>{const g=TF(s,u);seat(g,r);const b=G(g);dome(b,r,m||btn,h);pt(id,b,{zoom:3.4});return g};
const up=(p,s,h,x,y,c)=>{const t=txt(s,h,{color:c||ink});put(p,t,x,y,.1);return t};
{const a=knob('aux',69.1,43,4.8,k.mat('#5c6165',{roughness:.6}),1);up(a,'AUX',2.7,0,8);const m=knob('memo',92.3,42,4.8,blu,1);m.add(ring(3.8,3.4,1.65,k.mat('#8496c4',{roughness:.6})));put(m,cyl(1.5,1.9,k.mat('#8c9dc9',{roughness:.6})),0,0,0);up(m,'MEMO',2.7,0,13.4);line(m,[[0,6.8],[0,11]],.35,.1);
 const r=knob('ret',78.2,77.6,4.6);up(r,'RET',2.7,0,-11.8);r.children.at(-1).position.z=.25*S}
/* fixing screw and the oval recess */
{const g=TF(125.7,55);put(g,cyl(3.3,.12,dz),0,0,0);scr(g,0,0,.05,2.8)}
{const g=TF(100.9,33.2);put(g,plate(rr(4.3,2.8,2.7,10),.14,dz,.02),0,0,.02)}
/* name strip: it reads from the front to the rear */
{const g=TF(91.4,57.9),t=G(g);put(g,plate(rr(3.25,27.7,.7),.16,k.mat('#0c0d0f',{roughness:.85}),.03),0,0,0);if(!M.u4)line(g,[[-3.1,-18],[3.1,-18]],.2,.2);t.rotation.z=-PI/2;/* x now runs to the rear */const a=txt(M.n+' IASE S',2.2),b=txt(M.x,3);if(M.u4){put(t,a,8.9,0,.22);put(t,txt('UHD',2.9),-20.4,0,.22);put(t,txt('XS',2),-14,-.3,.22);line(t,[[-9.6,-2.9],[-9.6,2.9]],.2,.2)}else{put(t,a,-4,0,.22);put(t,b,22.6,0,.22);}pt('model',g,{zoom:5})}
/* zoom rocker */
{const g=TF(108.6,76,top(108.6,76)),R=G(g);const pf=[[-23.4,.2],[-23.4,10.6],[-22.6,12.6],[-20.4,13.2],[-16,12],[-10,9.7],[-3,8.2],[3,8],[10,9.4],[16,11.8],[20.4,13.4],[22.6,12.8],[23.4,10.8],[23.4,.2]];
 const sh=(w,d,e)=>pf.map(([y,z])=>[w,y*(1-d/40),Math.max(.2,z-(z>1?e:0))]);R.add(loft([sh(-9.5,1.6,2.2),sh(-9.2,.7,1.2),sh(-8.2,.2,.4),sh(-6.6,0,0),sh(6.6,0,0),sh(8.2,.2,.4),sh(9.2,.7,1.2),sh(9.5,1.6,2.2)],rb2,{crease:40}));
 put(g,plate(rr(10.6,24.6,4),.2,dz,.05),0,0,.05);
 const tf=(y,z,t,n)=>{const f=F(R,0,y,z,[1,0,0],[0,1,t]);put(f,txt(n,6,{color:'#f4f6f6'}),0,0,.12)};tf(10.2,9.75,.27,'T');tf(-13.2,10.95,-.33,'W');
 const s1=F(R,9.55,-.4,4.6,[0,1,0],[0,0,1]);scr(s1,0,0,0,1.9);pt('rocker',R,{zoom:4.4,n:[-.25,-.25,1],at:[0,0,.6]})}
/* A/M switch with its scale to the IRIS button */
let amK;{const g=TF(139.4,73.6);put(g,plate(rr(11.6,5.6,1.4),.25,dz,.05),0,0,0);g.add(frame(24.6,12.6,.5,1,2,dr2));put(g,plate(rr(8,5.4,1),.1,rb2,.02),3,0,.2);scr(g,9,0,.2,1.5);
 amK=G(g,-3.6,0,.2);amK.add(loft([[-6.4,.4],[-6,2.6],[-2,2.2],[.6,2.6],[1.6,4.6],[4.4,4.6],[5.4,3],[6.4,.4]].map(([x,z])=>[[x,-4.9,0],[x,4.9,0],[x,4.9,z-.5],[x,4.5,z],[x,-4.5,z],[x,-4.9,z-.5]]),rb2,{crease:25}));for(const x of [-1.6,-.6])put(amK,box(.35,8,.3,dk),x,0,2.3);line(amK,[[-6,0],[-6,3.6]],.45,3);amK.children.at(-1).rotation.y=0;
 pt('am',amK,{zoom:3.6});
 up(g,'A',2.4,-10.6,8.9);up(g,'M',2.4,-7.1,8.9);dot(g,-9.6,7.2,.5,.1);dot(g,-6.4,7.2,.5,.1);line(g,[[-6.4,7.2],[0,7.2]],.3,.1)}
{const g=knob('irisb',154,72.5,4.7);const t=up(g,'IRIS',2.3,7.6,3);t.rotation.z=0}
/* rubber cap over the iris gain trimmer, on the nose */
{const g=TF(170.6,75.2);put(g,plate([[-4.6,-4.9],[4.2,-4.9],[4.2,3.4],[2.8,4.9],[-3.2,4.9],[-4.6,3.4]],.5,dz,.05),0,0,-.1);const c=G(g);c.add(plate([[-4.2,-4.5],[3.8,-4.5],[3.8,3.2],[2.6,4.5],[-3,4.5],[-4.2,3.2]],1.1,rb2,.35));k.extra('igcap',c,true);pt('ig',c,{zoom:4});
 const h=G(g);h.add(cyl(3,.3,dk));put(h,cyl(2.1,.6,k.mat('#d9d6cc',{roughness:.6})),0,0,.2);line(h,[[-1.4,0],[1.4,0]],.6,.9,'#26282a');const f=G(g,0,-4.9,.6);f.rotation.x=1.9;f.add(plate([[-4,-9],[4,-9],[4,0],[-4,0]],1,rb2,.3));h.add(f);f.position.set(0,-4.9*S,.4*S);k.extra('igcap',h);pt('ig',h,{zoom:4})}
/* ---- display panel on the leaning part of the rear face ---- */
const PF=(u,y,d=0)=>F(drv,-u,y,rearZ(y)-d-.02,[-1,0,0],[0,1,.33]),PC=PF(74,18);
{const q=[[51.4,31.2],[53.4,32.6],[57,33.1],[63,32.2],[72.5,30],[81,27.4],[83.8,26],[85.2,23.8],[85.8,20.8],[88,18],[97.4,10.6],[98,9.2],[95.8,4.4],[93.6,2.6],[91.6,2.4],[80,4.4],[69,5.9],[55,6.6],[52.6,7.8],[51.4,10]].map(([u,y])=>[u-74,(y-18)*1.053]);
 put(PC,plate(q,.35,glo,.08),0,0,-.1);const O2=(u,y)=>[u-74,(y-18)*1.053];
 const [vx,vy]=O2(69,15.9),L=LongLCD(model),sc=k.screen(25*S,13*S,512,(c,w,h,s)=>{if(!s.f&&s.on===undefined)s={on:true,f:L.frame()};if(s.on===false){c.fillStyle='#0b0c0c';c.fillRect(0,0,w,h);return}LongLCD.draw(c,w,h,s.f||L.frame())});L.act('disp');put(PC,sc,vx,vy,.42);pt('lcd',PC,{zoom:4.4,at:[(vx)*S,vy*S,.3*S]});
 const [dx,dy]=O2(57.1,29.3),D=G(PC,dx,dy,.3);D.add(plate(rr(3.6,2.7,2.6,10),.3,dz,.05));const db=G(D);db.add(plate(rr(2.1,1.5,1.3,8),1.6,btn,.4));pt('disp',db,{zoom:3.4});put(D,txt('DISPLAY',1.65),.4,-4,.1);
 const [jx,jy]=O2(90.2,10.1),J=G(PC,jx,jy,.3);J.add(ring(5.6,3.7,.35,dz));const jk=G(J,0,0,.1);jk.add(cyl(3.5,2.2,btn,{top:3.1}));for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.ShapeGeometry(k.shape([[0,.7],[.65,-.35],[-.65,-.35]].map(([x,y])=>[x*S,y*S]))),flat(ink));t.userData.ink=1;t.rotation.z=a-PI/2;put(jk,t,1.9*Math.cos(a),1.9*Math.sin(a),2.28)}dot(jk,0,0,.5,2.28);pt('key',jk,{zoom:3.4})}
/* ---- rear face ---- */
const RF=(u,y,d=0)=>F(drv,-u,y,rearZ(y)-d,[-1,0,0],[0,1,0]);
{const g=RF(40.2,4.4);const kn=G(g);put(kn,cyl(5.6,2.6,rb2),0,0,-.6);for(let i=0;i<36;i++){const a=i/36*2*PI,b=box(1.1,.45,2.4,rb2);b.rotation.z=a;put(kn,b,5.6*Math.cos(a),5.6*Math.sin(a),.8)}put(kn,cyl(4,.3,btn),0,0,2);dot(kn,0,3.6,.35,2.34);put(kn,txt('Z.S.',2),0,-.4,2.4);pt('speed',kn,{zoom:3.4})}
{const cb=G(drv),h=F(cb,-38.4,-17.5,48.6,[-1,0,0],[0,1,0]);h.add(rb(9,9.4,1.4,1.2,dr2));put(h,cyl(3.4,3.2,rb2,{top:2.9}),0,0,.8);
 const pth=[[-38.4,-17.5,45],[-38.4,-17.5,26],[-39,-18,8],[-41,-22,-10],[-43,-32,-26],[-44,-46,-38]];tube(cb,pth,2.5,rub);
 {const a=pth.at(-2),b=pth.at(-1),d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),n=d.map(v=>v/l),pl=F(cb,b[0],b[1],b[2],[1,0,0],[0,-n[2],n[1]]);put(pl,cyl(4.2,10,rb2,{top:3.4}),0,0,-1);put(pl,cyl(7,14,blk2),0,0,8);put(pl,cyl(7.6,8,blk2),0,0,12);for(let i=0;i<24;i++){const t=i/24*2*PI,q=box(.5,1.2,7,blk2);q.rotation.z=t;put(pl,q,7.7*Math.cos(t),7.7*Math.sin(t),16)}put(pl,ring(6.2,5.6,5,sil),0,0,20);put(pl,cyl(5.6,.5,dz),0,0,20.4)}pt('cable',cb,{zoom:10,n:[-.35,.2,-1],at:[-40*S,-26*S,-10*S]})}
put(RF(38.4,-25.2),txt('DC10-17V',2),0,0,.06);scr(RF(38.4,-7.5),0,0,0,2.9);
{const v=RF(63.9,-9);put(v,plate(rr(5.8,7.4,2),.2,dr2,.05),15.6,-1.1,.02);seat(v,6.8);const vb=G(v);dome(vb,6.6,btn,1.4);pt('vtr',vb,{zoom:3.6});put(v,txt('VTR',2.8),-8,-11,.08);
 const f=RF(105,-21.2),q=G(f);q.rotation.z=-31*deg;put(q,plate(rr(2.1,9.4,2),.16,dr2,.04),0,0,0);put(q,plate(rr(1.4,8.6,1.3),.2,dz,.02),0,0,.05);
 line(RF(0,0),[[37,-46],[44.6,-40],[48.6,-33],[47.6,-24],[43.6,-14],[43,-4],[47,1.6],[53,4.4],[60,5.2],[66,4.8],[84,1],[104,-3],[108.6,-5],[110.6,-9],[110,-13]],.35,.06,'#17181a')}
/* ---- slope towards the lens: change-over knobs and their print ---- */
const FF=(s,y)=>{const L=[at(TIu,s),at(TIy,s)],B=[at(TBu,s),at(TBy,s)+1],f=(y-L[1])/(B[1]-L[1]),u=L[0]+(B[0]-L[0])*f,l=Math.hypot(B[0]-L[0],B[1]-L[1]),t=[(B[0]-L[0])/l,(B[1]-L[1])/l];return F(drv,-u,y,s,[0,0,-1],[t[0],-t[1],0])};
const co={};for(const [id,s,n,ns,ms,ss] of [['focusk',115.7,'FOCUS',105,121.8,109.4],['zoomk',77.5,'ZOOM',64.8,85.2,70.6]]){const g=FF(s,-33.6);g.add(cyl(8.6,.4,dz));const kb=G(g,0,0,.2);
 if(id=='focusk'){const q=[];for(let i=0;i<=44;i++){const a=.62+i/44*(2*PI-1.24),e=i%2?7.5:8.05;q.push([e*Math.cos(a),e*Math.sin(a)])}q.push([10,0]);kb.add(plate(q,6.2,rb2,.3));put(kb,cyl(5.6,.9,rb2,{top:5.2}),-.6,0,6.1);line(kb,[[6.4,0],[8.4,0]],1,6.3,'#8f9698')}
 else{kb.add(cyl(7.7,5.6,rb2,{top:7.3}));kb.add(loft([[0,.7],[.5,0],[7.4,0],[8,.8]].map(([z,e])=>[[-1+e,1.2],[2,2.9-e],[8.4,2.8-e],[10.8-e,2.2-e],[10.8-e,-2.2+e],[8.4,-2.8+e],[2,-2.9+e],[-1+e,-1.2]].map(([x,y])=>[x,y,z])),rb2,{crease:40}));line(kb,[[7.4,0],[9.8,0]],1,8.1,'#8f9698')}
 kb.rotation.z=-.6;
 co[id]=kb;pt(id,kb,{zoom:4});
 const w=n.length*1.9+1.4,l=FF(ns,-35.2);put(l,plate(rr(w/2,1.75,.5),.1,k.mat('#c9ced0',{roughness:.6}),.01),0,0,.02);put(l,txt(n,2.5,{color:'#1c1e20'}),0,0,.2);put(FF(ms,-42),txt('MANU.',2.1),0,0,.1);put(FF(ss,-42),txt('SERVO',2.1),0,0,.1)}
put(FF(125.5,-46.4),txt('REMOTE1',1.9),0,0,.12);put(FF(112.5,-45.8),txt('REMOTE2/',1.9),0,0,.12);put(FF(113.7,-48.4),txt('VIRTUAL',1.9),0,0,.12);put(FF(97.6,-46),txt('REMOTE3',1.9),0,0,.12);
line(FF(130.6,-49.6),[[0,1],[0,-1]],.3,.12);line(FF(117.4,-49.6),[[.6,2],[0,2],[0,-.6]],.3,.12);line(FF(97,-49.4),[[0,1],[-1.4,-1.2]],.3,.12);
/* two fixing feet under the barrel */
for(const s of [60,99.3]){const g=F(drv,-20,-29.6,s,[0,0,-1],[-.86,.5,0]);put(g,rb(8,11,5,3,dru,.5),0,1.6,-4.6);scr(g,0,2.6,.4,2.9)}
/* arm that holds the unit on the barrel, on top */
{const g=F(drv,-20.6,25.6,46,[0,0,-1],[-.75,.66,0]);put(g,rb(23,10,6,1.4,dru,.6),0,1.4,-3)}
/* ---- 20-pin connectors on the underside ---- */
const jack=(id,s,u,y,tx,n,big3)=>{const h=F(drv,-u,y,s,[0,0,-1],[1,0,0]);if(tx)h.rotateY(tx);
 if(big3){put(h,rb(19.6,19.4,4.4,2,dru,.5),0,0,-3.2)}else put(h,plate(rr(8.8,8.8,2),.3,dr2,.1),0,0,-.1);const zz=big3?1.2:.2,j=G(h,0,0,zz);j.add(ring(6.7,5.9,2.6,sil));j.add(ring(5.9,5.2,2.2,blk2));put(j,cyl(5.3,.6,dk),0,0,0);put(j,cyl(4.1,1.6,k.mat('#191b1d',{roughness:.7})),0,0,0);for(const a of [90,210,330])put(j,box(1.3,1.3,1.8,dk),5.2*Math.cos(a*deg),5.2*Math.sin(a*deg),.4);for(const [q,m] of [[3,4],[1.5,5],[0,4],[-1.5,5],[-3,2]])for(let i=0;i<m;i++)put(j,cyl(.28,.7,'#b9a35c'),(i-(m-1)/2)*1.45,q*.92,1.6);
 for(const [x,yy] of big3?[[7.4,-7],[-7.4,-7],[7.4,7]]:[[7.4*(id=='rem1'?1:-1),-7.6],[7.6,7.6]])scr(h,x,yy,zz-(big3?0:0),1.2);
 k.extra('caps',j);
 /* rubber caps: a drop with its point towards the lens and the rear */
 const tip=.62,c=G(h,0,0,zz),drop=(r,l,w)=>{const q=[];for(let a=tip+w;a<tip+2*PI-w+.01;a+=(2*PI-2*w)/36)q.push([r*Math.cos(a),r*Math.sin(a)]);q.push([l*Math.cos(tip),l*Math.sin(tip)]);return q};
 if(!big3){c.add(plate(drop(8.8,14.4,.86),3.4,rb2,.6));put(c,cyl(6.6,1.5,rb2,{top:5.6}),0,0,3.3);put(c,txt('20',2,{color:'#050607'}),0,0,4.95)}
 else{c.add(plate(rr(9.4,9.6,3,8),2.6,rb2,.4));c.add(loft([[2.4,1],[6,.97],[7.6,.86],[8.2,.68]].map(([z,e])=>drop(9.2,13.2,.7).map(([a,b])=>[a*e,b*e,z])),rb2,{crease:36}));put(c,cyl(6,.6,rb2,{top:5.4}),-.6,-.4,8.1)}
 k.extra('caps',c,true);pt(id,j,{zoom:4.4});pt(id,c,{zoom:4.4});
 /* an open cap hangs on its strap, on the side of the lens */
 const w=G(h,2,big3?18:16.6,2.4);w.rotation.x=-.45;const f=G(w);f.rotation.z=tip+PI-.35;f.add(plate(big3?drop(9.2,13.2,.7):drop(8.2,13.8,.86),big3?4.6:3,rb2,.6));put(f,cyl(6.4,1.2,rb2,{top:5.6}),0,0,big3?4.6:3);k.extra('caps',w)};
jack('rem1',139.4,48,-55,0,'REMOTE1');jack('rem2',121,48,-55,0,'REMOTE2');jack('rem3',102.6,48,-55,0,'REMOTE3');
for(const s of [82])scr(F(drv,-50,at(TBy,s)-.02,s,[0,0,-1],[1,0,0]),0,0,0,2.6);
/* ================= hand strap ================= */
const strap=G(drv);{const web=k.mat('#141516',{roughness:.95}),wv=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,64,64);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#d8d8d8':'#1c1c1c';g.beginPath();g.ellipse(i*8+4,j*8+4,3.7,2.7,0,0,7);g.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();web.bumpMap=wv;web.bumpScale=.03;web.side=T.DoubleSide;web.shadowSide=T.BackSide;
 const lea=k.mat('#1b1c1e',{roughness:.7});lea.side=T.DoubleSide;lea.shadowSide=T.BackSide;
 /* a band along points [s, u, y], w wide in height */
 const band=(q,w,th,m,uk=4)=>{const P=new T.CatmullRomCurve3(q.map(([s,u,y])=>new T.Vector3(-u*S,y*S,s*S)),false,'catmullrom',.4).getPoints(q.length*8),v=[],uv=[],ix=[];let L=0;P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=b.clone().sub(a).normalize(),n=new T.Vector3(0,1,0).cross(t).normalize().multiplyScalar(th*S/2),h=new T.Vector3().crossVectors(t,n).normalize().multiplyScalar(w*S/2);if(h.y<0)h.negate();if(i)L+=p.distanceTo(P[i-1]);
   [[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].forEach(([c,d],j)=>{const r=p.clone().addScaledVector(n,d*(n.x>0?-1:1)*1).addScaledVector(h,c);v.push(r.x,r.y,r.z);uv.push(L/S/uk,j*w/uk/1)});if(i){const o=(i-1)*5;for(let j=0;j<4;j++)ix.push(o+j,o+j+5,o+j+1,o+j+1,o+j+5,o+j+6)}});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);strap.add(ob);return ob};
 const Up=[[52,-42],[53.8,-37],[56.5,-25],[60.3,-13.5],[64,-10.6],[71,-9.5],[108,-10.2],[140,-16],[168,-26],[171.8,-28.8],[173.4,-34]],Lo=[[52,-43],[60,-48],[68.2,-52.7],[102.7,-71.4],[108,-73.2],[114.2,-73.8],[140,-70],[167.5,-60.6],[172,-55],[173.4,-50]],Us=[[50,114.5],[60,115],[80,113],[100,110],[117,106],[140,98.5],[165,88],[174,82.5]];
 const uP=(s,y)=>at(Us,s)-(y<-34?.016*(y+34)**2:0)-(y>-20?.01*(y+20)**2:0);
 const n=64,mm=22,v=[],ix=[];for(const d of [0,4.2])for(let i=0;i<=n;i++){const s=52+(173.4-52)*i/n,a=at(Lo,s),b=at(Up,s);for(let j=0;j<=mm;j++){const y=a+(b-a)*j/mm,e=Math.min(1,Math.min(j,mm-j)/2,Math.min(i,n-i)/1.5);v.push(-(uP(s,y)-2.1+(d-2.1)*(.35+.65*Math.sqrt(e)))*S,y*S,s*S)}}
 const w=mm+1,N0=(n+1)*w;for(let f=0;f<2;f++)for(let i=0;i<n;i++)for(let j=0;j<mm;j++){const a=f*N0+i*w+j,b=a+w;f?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,b,a+1,b+1)}const rim=[];for(let i=0;i<=n;i++)rim.push(i*w);for(let j=1;j<=mm;j++)rim.push(n*w+j);for(let i=n-1;i>=0;i--)rim.push(i*w+mm);for(let j=mm-1;j>0;j--)rim.push(j);rim.forEach((a,i)=>{const b=rim[(i+1)%rim.length];ix.push(a,b,a+N0,a+N0,b,b+N0)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const pad=k.mesh(g,lea);strap.add(pad);
 /* seam near the edge */
 {const q=[];for(let i=4;i<=n-3;i+=2){const s=52+(173.4-52)*i/n;q.push([s,at(Up,s)-2.6])}for(let i=n-3;i>=4;i-=2){const s=52+(173.4-52)*i/n;q.push([s,at(Lo,s)+2.8])}tube(strap,q.map(([s,y])=>[-(uP(s,y)+.05),y,s]),.28,k.mat('#050506'),true)}
 band([[49,103,-22],[45,105,-22],[43.4,109,-23],[43.6,115,-24.4],[46.5,118,-25.4],[52,117.6,-26],[60,115.6,-26.4],[66,114.6,-26.8]],21,1.4,web);
 band([[118,107,-38],[126,105.2,-38.4],[136,102.6,-39],[150,97,-39.8],[165,90,-40.8],[176,84.6,-41.2],[184,80,-41.6],[188.6,73,-41.8],[188.6,66,-42.4],[186,62,-43.4],[182.4,62,-45]],20,1.4,web);
 const Bk=F(strap,-106.6,-38,136.2,[.36,0,1],[0,1,.08]);/* buckle: its z points away from the lens */
 {const B=G(Bk,0,0,-1);const bk=k.mat('#1c1d1f',{roughness:.6});const f=frame(37,28,4.6,4.4,4,bk);B.add(f);put(B,box(3.6,21,3.6,bk),-1,0,2);for(const x of [-7,6.4]){const l=k.cyl(4.6*S,20*S,web);l.rotation.x=-PI/2;l.scale.z=1;const h=G(B,x,-10,1.6);h.add(l);h.scale.z=.62}const c=cyl(6,2,bk,{top:5.2});c.scale.y=1.2;put(B,c,18.4,-1,2.6)
  if(new T.Vector3(0,0,1).applyQuaternion(Bk.getWorldQuaternion(new T.Quaternion())).x>0)Bk.rotateY(PI)}
 pt('strap',strap,{zoom:8,n:[-1,.1,.1],at:[-108.5*S,-40*S,108*S]});k.extra('strap',strap,true)}
/* ================= movement: the rings, levers and buttons follow the practice page ================= */
{const span=(A,b)=>{const v=Object.values(A),a=A[b]??Math.max(...v);return (a-Math.min(...v))*deg},zmax=Math.max(...Object.values(zA)),zmin=Math.min(...Object.values(zA)),fmax=mA['∞'],fmin=Math.min(...Object.values(mA)),io=iA['1.8']??iA['2.8']??iA['5.6'],ic=iA.C;
 const B={up:'key',down:'key',left:'key',right:'key',set:'key',disp:'disp'},z0={};for(const id of ['key','disp'])z0[id]=k.parts[id][0].obj.position.z;
 const sp=k.parts.speed[0].obj;
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=(1-(x.zoom??1))*(zmax-zmin)*deg;fr.rotation.z=(x.foc||0)*(fmax-fmin)*deg;irr.rotation.z=(x.iris||0)*(io-ic)*deg;mr.rotation.z=(x.mac||0)*30*deg;
  amK.position.x=(x.am=='M'?5:-3.6)*S;co.focusk.rotation.z=x.fk=='M'?-(PI-.6):-.6;co.zoomk.rotation.z=x.zk=='M'?-(PI-.6):-.6;k.parts.extlever[0].obj.rotation.z=x.ext==2?66*deg:0;sp.rotation.z=((x.vol??.5)-.5)*-4.4;
  const on=B[x.press];for(const id in z0)k.parts[id][0].obj.position.z=z0[id]-(on==id?.5*S:0);const j=k.parts.key[0].obj;j.rotation.y=x.press=='right'?.22:x.press=='left'?-.22:0;j.rotation.x=x.press=='up'?-.22:x.press=='down'?.22:0});k.screens.at(-1)({})}
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={am:[.5,.82,-.35],irisb:[.4,.85,-.35],speed:[-.9,.05,-.8],zoomk:[.5,-.75,-.75],focusk:[.6,-.72,.35]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
