/* Canon portable 4K lenses with IASE T drive unit: 3D model of eight lenses. All sizes are in mm. The turned profile, rings, scales, ribs and hood of each lens and the outline of the drive unit
   are measured in that lens's own size drawing (manual BT1-D045-C, p. 33-40). Finish, teeth and print follow the maker's photos.
   Scale: 1 unit = 16.7 mm (S = 0.06 units per mm). s = distance in front of the lens mount face (z), y = height above the lens axis, u = distance from the axis towards the drive unit (x = -u). */
window.CJ4K_BUILD=(k,model='cj27')=>{
const T=k.T,S=.06,PI=Math.PI;
const M={
cj15:{n:'CJ15ex4.3B',x:'15×',f:'4.3',xs:1,L:249.6,h:[158.6,145.5],h0:242.5,hn:230,hr:50,he:278.7,wave:1,kn:236,kr:71.6,fr:47.5,gl:42,line:'CJ15ex4.3B  4.3-65mm  1:1.8',ts:203.6,gr:[193,195.3,43.1],pad:[138.8,190,24],
 P:[[126,34.3],[132,35.4],[137.5,36.8],[140.4,38.2],[143,40.3],[145.8,42.6],[149,43.6],[158,44],[185,44.1],[190.4,43.4],[193,43],[195.6,42.8],[196.4,41.2],[198.4,39.9],[208,39.6],[208.1,38.9],[209.1,38.9],[209.2,39.6],[212.8,40.2],[218,40.6],[219.6,43.6],[221.3,47.4],[228.4,47.9],[230.8,48.1],[231.2,47.5],[232.8,47.5],[232.9,46.8],[233.8,46.8],[233.9,47.5],[242,47.5]],
 F:{ft:'1@108 1.5@253 2.5@470 5@594 10@708 30@752 ft@818',m:'.4@177 .5@277 .7@453 1.3@565 2.5@687 5@730 ∞@770 m@817',z:'4.3@182 8@389 15@526 30@652 65@770',i:'C@305 16@402 11@458 8@533 5.6@590 4@658 2.8@704 1.8@773'}},
cj20:{n:'CJ20ex5B',x:'20×',f:'5',xs:1,L:251.7,h:[158.6,145.5],h0:244.6,hn:232,hr:50,he:280.8,wave:1,kn:238,kr:71.6,fr:47.5,gl:43,line:'CJ20ex5B  5-100mm  1:1.8',ts:222.5,gr:[215.4,217.6,51.4],pad:[139,192.7,24],
 P:[[126,35.4],[134,35.8],[137.4,37],[140.4,38.9],[142.6,41.2],[145.1,43.9],[147.8,45.8],[151,46.6],[153,47],[195.3,47],[200,45.9],[201,45.1],[201.1,43.6],[205.2,43.6],[205.3,43.1],[206.2,43.1],[206.3,43.6],[210.3,43.6],[212.1,46.2],[214,48.7],[215.3,50.9],[217.7,51.2],[228,51.4],[231.2,50.4],[231.6,47.5],[234.8,47.5],[234.9,46.9],[235.8,46.9],[235.9,47.5],[244,47.5]],
 F:{ft:'1.4@116 2@252 3@416 4.5@539 6@600 8@646 15@703 50@749 ft@815',m:'.5@170 .7@310 1@445 1.5@565 2.5@649 5@711 ∞@768 m@814',z:'5@178 12@395 25@560 50@675 100@763',i:'C@302 16@400 11@456 8@530 5.6@587 4@655 2.8@701 1.8@770'}},
cj25:{n:'CJ25ex7.6B',x:'25×',f:'7.6',xs:1,L:223.6,h:[142.6,124.1],h0:223.3,hn:207,hr:53,he:261.4,kn:213,kr:66,fr:49,gl:42,line:'CJ25ex7.6B  7.6-190mm  1:1.8',ts:196,gr:[183.1,185.2,53.6],pad:[137.4,165.6,26],rib2:[168.4,180.8,78],
 P:[[126.2,35],[135.4,35.8],[138,37],[141,39.3],[144,42.8],[147,45.8],[150.3,48.2],[154,50.2],[158,51.3],[162,52],[182,52],[183.1,53.2],[185.2,53.6],[185.4,52.8],[186.2,52.8],[186.4,54.3],[205.9,54.5],[206.1,53.2],[207,52.8],[207.1,50.7],[211,51],[211.1,49],[213.9,49],[214,48.6],[215,48.6],[215.1,49],[223.6,49]],
 F:{ft:'2.8@90 3.5@215 4.5@331 6@448 12@561 20@650 50@749 ft@817',m:'1@175 1.3@309 1.7@421 2.5@500 4@574 7@646 ∞@768 m@815',z:'7.6@180 20@461 40@588 80@681 190@768',i:'C@303 16@400 11@456 8@530 5.6@587 4@655 2.8@701 1.8@770'}},
cj27:{n:'CJ27ex7.3B',x:'27×',f:'7.3',xs:1,L:229,h:[142.6,124.1],h0:228.6,hn:213,hr:53,he:267.3,kn:219.4,kr:66,fr:49,gl:41.5,line:'CJ27ex7.3B  7.3-197mm  1:1.8',ts:201.5,gr:[189.6,191.8,54.8],pad:[137.4,184,26],
 P:[[126.5,35.2],[136,35.6],[138.5,36.8],[141,38.7],[143.9,42],[147,45.8],[150.3,49.5],[153.4,51.8],[157,53],[160,53.8],[186.4,54],[188.7,53.8],[188.8,53],[189.6,53],[189.7,54.6],[212,54.9],[212.1,53.3],[212.8,53.3],[212.9,50.7],[217,51],[217.1,49],[219.6,49],[219.7,48.6],[220.7,48.6],[220.8,49],[229,49]],
 F:{ft:'2.8@30 3.5@112 4.5@215 6@345 12@569 20@657 50@727 ft@814',m:'.8@20 1@93 1.3@193 1.7@319 2.5@465 4@590 7@672 ∞@768 m@814',z:'7.3@178 20@413 40@564 80@668 197@767',i:'C@302 16@400 11@456 8@530 5.6@587 4@655 2.8@701 1.8@770'}},
cj14:{n:'CJ14ex4.3B',x:'14×',f:'4.3',xs:0,o:2.3,L:247.8,h:[158.6,145.5],h0:241.5,hn:229,hr:50,he:277,wave:1,kn:234.6,kr:71.6,fr:47.5,gl:42,line:'CJ14ex4.3B  4.3-60mm  1:1.8',ts:196.5,gr:[191,193.3,42.1],pad:[138.8,190.6,27],
 P:[[127.2,34.4],[132,35.2],[138,36.3],[141,38.2],[143.7,40.3],[145.5,41.7],[148,42.2],[152,42.6],[186.6,42.6],[190.5,42.1],[193.4,41.7],[201,41.2],[204.4,41.3],[208.8,40.5],[211.2,39.9],[222.6,39.9],[225,42.4],[227.1,44.5],[227.3,47.2],[228.9,48.3],[231,47.8],[231.4,47.5],[233.4,47.5],[233.5,46.9],[234.4,46.9],[234.5,47.5],[241,47.5]],
 F:{ft:'1@145 1.5@284 2.5@480 5@600 10@720 30@773 ft@838',m:'.3@125 .4@211 .5@316 .7@453 1.3@570 2.5@689 5@743 ∞@793 m@839',z:'4.3@172 8@326 15@481 30@620 60@768',i:'C@285 16@383 11@439 8@513 5.6@570 4@638 2.8@684 1.8@753'}},
cj18:{n:'CJ18ex7.6B',x:'18×',f:'7.6',xs:0,L:206.2,h:[131.9,103.3],h0:205,hn:195,hr:45.6,he:241.5,kn:200,kr:58.5,fr:42.5,gl:38,line:'CJ18ex7.6B  7.6-137mm  1:1.8',ts:190.2,gr:[184.1,186,43.9],pad:[137.4,178.8,28],
 P:[[126,35.1],[130.4,36.2],[134.8,37.4],[138.3,39.1],[141,41],[143.9,42.9],[147,44.1],[150.9,45.1],[160,45.4],[177.9,45.3],[180.8,44.2],[183.1,43.6],[186,43.8],[186.2,42.8],[187.5,42.8],[187.7,43.3],[194.3,43.3],[194.4,42.5],[197.3,42.5],[197.4,42.1],[198.3,42.1],[198.4,42.5],[206.2,42.5]],
 F:{ft:'2@89 2.5@176 3.5@335 5@473 10@635 50@742 ft@812',m:'.7@138 1@305 1.3@419 2@553 3@632 5@690 ∞@766 m@812',z:'7.6@176 15@330 30@483 60@623 137@765',i:'C@282 16@380 11@436 8@510 5.6@567 4@635 2.8@681 1.8@750'}},
cj1828:{n:'CJ18ex28B',x:'18×',f:'28',xs:0,o:15.9,big:1,L:268.3,h:[160,150],h0:268,hn:255,hr:64,he:309,kn:260,kr:76,fr:60.5,gl:49,line:'CJ18ex28B  28-500mm  1:2.8',ts:249.6,gr:[245.6,247.4,61.1],pad:[169.7,217.5,38],blade:[218.8,229.8,38],knz:[144.8,163,48],
 P:[[142.7,34.4],[144.1,36.3],[148,37.3],[153,38.2],[158.5,39.2],[164,40.1],[167,41.2],[169.5,42.2],[173,45],[177,47.7],[181.5,50.9],[185,52.7],[189,54.1],[194,54.6],[206,55.5],[218.5,56.3],[222,57.4],[229,58.9],[233.4,60.1],[245.7,60.8],[253.9,61.1],[254,60.5],[260.2,60.5],[260.3,60],[261.6,60],[261.7,60.5],[268.3,60.5]],
 F:{ft:'10@253 12@329 16@430 20@493 30@575 50@655 ft@771',m:'3@170 3.5@308 4@360 5@441 7@542 10@597 20@666 ∞@733 m@772',z:'28@235 60@398 125@551 250@683 500@735',i:'C@348 16@431 11@479 8@542 5.6@609 4@668 2.8@735'}},
cj24:{n:'CJ24ex7.5B',x:'24×',f:'7.5',xs:0,L:221.4,h:[136.1,124.1],h0:221,hn:209,hr:51.5,he:259.2,kn:211,kr:64,fr:49,gl:38.5,line:'CJ24ex7.5B  7.5-180mm  1:1.8',ts:199.4,gr:[188.9,190.9,46.3],pad:[137.4,187.3,30],
 P:[[125.4,35],[128.5,35.8],[135.6,36.2],[140,37.1],[143.1,38.9],[145.3,40.9],[147.2,43.1],[149.7,45.1],[152,46.2],[154.7,46.9],[186.6,47],[188.8,46.5],[190.8,46.2],[191.8,45.8],[191.9,46.2],[194.7,46.1],[195,44.6],[197,45.4],[201.3,45.5],[202.8,48.2],[203.8,49.5],[205.3,50.2],[205.4,49],[208,49],[208.1,48.6],[209,48.6],[209.1,49],[221.4,49]],
 F:{ft:'2.8@97 3.5@223 4.5@340 6@456 12@568 20@656 50@756 ft@822',m:'1@183 1.3@317 1.7@430 2.5@508 4@583 7@655 ∞@776 m@822',z:'7.5@187 20@467 40@594 80@688 180@775',i:'C@293 16@391 11@447 8@521 5.6@578 4@646 2.8@691 1.8@761'}}
}[model]||{};
const o=M.o||0,big=M.big;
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
const fig=(p,key,s,h,col)=>{const R=rsc[key],A={};for(const q of M.F[key].split(' ')){const [t,x]=q.split('@'),a=Math.asin(Math.max(-1,Math.min(1,(x-480)/kx/R)))/deg;A[t]=a;const c=C(p,s,a,R);put(c,txt(t.replace(/^\./,'0.'),h,{color:col||ink}),0,0,.12)}if(key=='m'&&A['.8']!=null&&model=='cj27'){}return A};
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
{const f=q.filter(e=>e[0]>end+.2);turn(bar,[[end,at(q,end)-1.5],[end+.1,at(q,end)-.6],...f],blk,144);const g=M.gr;turn(bar,[[g[0],g[2]-1],[g[0]+.15,g[2]+.05],[g[1]-.15,g[2]+.05],[g[1],g[2]-1]],grn,144)}
/* print round the front barrel, one letter at a time */
const arc=(p,s,a,r,t,h,col)=>{const c=document.createElement('canvas').getContext('2d');c.font='600 100px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const W=c.measureText(t).width;let x=-W/2;for(const ch of t){const w=c.measureText(ch).width;if(ch!=' '){const q=C(p,s,a+(x+w/2)/100*h*1.62*.8/r/deg,r);put(q,txt(ch,h,{color:col||ink}),0,0,.12)}x+=w}};
{const s=M.ts,r=at(q,s);arc(bar,s,139,r+.02,M.line,big?2.6:2.5);arc(bar,s,45,r+.02,'BCTV ZOOM LENS',big?2.6:2.5);arc(bar,s,-105,r+.02,'MADE IN JAPAN',big?2.6:2.5)}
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
 const b=face(big?-17.7:-14.7);{const w=4.6,h=2.5,r=.7;line(b,[[-w+r,h],[w-r,h],[w,h-r],[w,-h+r],[w-r,-h],[-w+r,-h],[-w,-h+r],[-w,h-r],[-w+r,h]],.35,.05,gold);put(b,txt('4K',3.2,{color:gold}),0,0,.08)}
 const n=face(big?-29:-25.6);put(n,txt(M.x,big||M.x.length>3?4.6:4.6),-4.6,.4,.08);put(n,txt(M.f,3.4),5.6,0,.08);for(const y of [8.2,-31.8]){const q=face(y);scr(q,0,0,0,1)}}
/* lever at the rear of the housing */
{const g=F(bar,28,-4.8,e0-.2,[-1,0,0],[0,1,0]);g.add(cyl(5,2.6,blk2));const a=G(g,0,0,2.2);const l=rb(5,15,2.4,1.6,blk2,.5);l.rotation.z=21*deg;put(a,l,-2.8,6.6,0);const kb=loft([[0,.8],[.8,0],[11,0],[12,1]].map(([z,e])=>[[-10.8+e,20.4],[-9.6+e,21.4-e],[-4,21.2-e],[-.9-e,18.6],[-1.4-e,12],[-3,9+e],[-7,8.8+e],[-9.6+e,12]].map(([x,y])=>[x,y,z-6])),blk2);a.add(kb);
 pt('extlever',a,{zoom:4,n:[-.55,.35,1],at:[-.36,.9,0]})}
pt('exthouse',ext,{zoom:5.5,n:[1,.05,0],at:[2.3,-1,c0()]});function c0(){return (e0+e1)/2*S}
/* ================= hood ================= */
const hood=G(bar);{const [W,H]=M.h,r0=M.h0-2,r1=M.he,N=288,rc=17,hr=M.hr,rb0=Math.min(W,H)/2-3.2;
 const bx=(t,d=0)=>{const w=W/2-d,h=H/2-d,r=rc-d*.6,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t));let R=Math.min(w/Math.max(c,1e-6),h/Math.max(s,1e-6));const x=R*c,y=R*s;if(x>w-r&&y>h-r){const a=w-r,b=h-r,m=a*c+b*s;R=m+Math.sqrt(m*m-(a*a+b*b-r*r))}return R};
 const cone=s=>rb0+1.24*(s-r0),dent=(s,t)=>{if(!/cj2[57]$/.test(model))return 0;const y=Math.sin(t)*70,a=1-((s-r0-9.5)/8)**2-(y/12.5)**2;return Math.cos(t)<0&&a>0?3.6*Math.sqrt(a)*Math.min(1,a*3):0};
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
/* ================= drive unit: a body lofted through cross-sections, measured in the top, side and rear drawing ================= */
const drv=G(bar,0,0,o),dz=k.mat('#111214',{roughness:.7});
const Tdr=[[155,0],[161,-2],[165,-9],[169,-22],[175,-32],[182,-36]],Tu0=[[45.6,24.5],[93,24.5],[99,25],[104,28],[112,33],[120,35],[126,42],[128,48],[143,59],[155,63.5],[182,66]],Tuo=[[45.6,80],[70,84],[111,87],[141,86],[153,82],[161,76],[170,73],[182,71]],
 Tus=[[62,76],[70,66.4],[84,58],[143,61]],Trise=[[112,2.5],[128,0]],Tch=[[128,10],[143,7],[155,5],[170,2]],Tud=[[45.6,115],[61.7,115],[66,113.6],[72,110],[77,104],[82.8,97],[90,93.5],[96,92.6],[111,92.5],[141,89.7],[153,87.5],[166,84],[175,80],[182,74]],
 Tyu=[[61.7,-4.6],[72,-3],[82,2],[90,3],[111,1],[141,-6],[155,-15],[166,-27],[175,-37],[182,-42]],Tyl=[[61.7,-17.7],[90,-20],[141,-24],[155,-32],[166,-39],[182,-46.6]],TLu=[[66,103],[82,91],[96,87],[141,82],[155,79],[170,74.5],[182,72]],TLy=[[66,-35],[96,-36],[141,-38],[155,-41.5],[170,-47],[182,-49]],
 TIu=[[118,22],[128,36],[141,47],[147.4,56],[148.6,65.5],[169.4,65.5],[170.6,56],[182,57]],TIy=[[118,-27],[128,-30],[141,-39],[147.4,-41],[170,-43],[182,-44]],TBu=[[141,36],[147.4,46],[148.6,66.5],[169.4,66.5],[170.6,57],[182,58]],TBy=[[147.4,-52.2],[149,-51],[170,-50.5],[182,-50]],TR=[[118,34.8],[126,40],[143,57.5],[155,62.5],[182,64.5]];
const top=(s,u)=>26.5-.237*(s-75)-.22*(u-78)+at(Tdr,s),topR=(s,u)=>top(s,u)+(u<at(Tus,s)?at(Trise,s):0);
const crv=q=>{const c=(a,b,d,e,t)=>.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t),o=[];for(let i=0;i<q.length-1;i++)for(let j=0;j<4;j++){const A=q[Math.max(0,i-1)],D=q[Math.min(q.length-1,i+2)];o.push([0,1].map(a=>c(A[a],q[i][a],q[i+1][a],D[a],j/4)))}o.push(q.at(-1));return o};
const sec=(s,d=0)=>{const T=(t)=>at(t,s),u0=T(Tu0),ch=T(Tch),ri=T(Trise),us=Math.max(T(Tus),u0+ch+.6),uo=Math.max(T(Tuo),us+2),um=Math.min(T(Tud),93),L=[T(TIu),T(TIy)],yt=u=>top(s,u);
 const c=[u0,yt(u0+ch)+ri-ch],a0=Math.atan2(L[1],L[0]),a1=Math.atan2(c[1],c[0]),r0=Math.hypot(...L),r1=Math.hypot(...c),R=T(TR),p=[L];
 for(const f of [.25,.5,.75]){const a=a0+(a1-a0)*f,m=Math.min(1,f*4,(1-f)*4);p.push([R*Math.cos(a),R*Math.sin(a)])}
 p.push(c,[u0+ch,yt(u0+ch)+ri],[us,yt(us)+ri],[us+.7,yt(us)],[uo-2.2,yt(uo-2.2)],[uo-.6,yt(uo)-.9]);
 const g=[uo,yt(uo)-2.6],yu=T(Tyu),yl=T(Tyl);
 p.push(...crv([g,[uo+.52*(um-uo),g[1]+(yu+5-g[1])*.52],[um-2,yu+(g[1]-yu)*.24]]).slice(0,-1),[um-1.6,yu+(g[1]-yu)*.22]);
 p.push([T(Tud)-.4,yu+.2],[T(Tud),yu-1.2],[T(Tud),yl+1.2]);
 const lo=[T(TLu),T(TLy)],bu=Math.max(T(TBu)+3,Math.min(60,T(TBu)+14)),by=T(TBy);p.push(...crv([[T(Tud)-.6,yl],lo,[lo[0]+(bu-lo[0])*.48,lo[1]+(by-lo[1])*.76],[bu,by]]),[T(TBu)+1,by],[T(TBu),by+1]);
 if(s<62)for(const q of p)if(q[0]>33&&q[1]>20)q[1]=Math.min(q[1],37.5-(q[0]-40)*.1432);
 if(d){const m=[60,-8];return p.map(([u,y])=>{const l=Math.hypot(u-m[0],y-m[1]);return [-(u-(u-m[0])/l*d),y-(y-m[1])/l*d,s]})}return p.map(([u,y])=>[-u,y,s])};
{const ss=[45.6,45.9,46.8,50,54,58,61.7,64,66,69,72,75,77,80,82.8,86,90,93,96,99,101.5,104,108,112,116,118,120,123,126,128,131,134,137,141,143,146,147.4,148.6,151,153,155,158,161,163,165,167,169.4,170.6,172.5,175,178,181,182];
 const b=loft(ss.map((s,i)=>i==0||i==ss.length-1?sec(s,1.2):i==1?sec(s,.35):sec(s)),dru,{crease:36});drv.add(b);pt('drive',b,{zoom:8,n:[-1,.35,-.1],at:[-90*S,-8*S,(110)*S]})}
/* frames on the top face: x reads away from the lens, y to the front */
const TF=(s,u,y)=>F(drv,-u,y??topR(s,u),s,[-1,-.22,0],[0,-.237-(at(Tdr,s-1)-at(Tdr,s+1))/2,1]);
/* a domed button in a ring-shaped seat */
const dome=(p,r,m,h=1.5)=>{const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push(new T.Vector2(Math.max(.0001,r*Math.sin(t))*S,(h*Math.cos(t)+.7)*S))}q.push(new T.Vector2(r*S,0));const g=new T.LatheGeometry(q,48);g.rotateX(PI/2);const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;p.add(ob);return ob};
const seat=(p,r)=>{put(p,cyl(r+.9,.3,dz),0,0,-.1);p.add(ring(r+1.5,r+.8,.35,dr2))};
const knob=(id,s,u,r,m,h)=>{const g=TF(s,u);seat(g,r);const b=G(g);dome(b,r,m||btn,h);pt(id,b,{zoom:3.4});return g};
const up=(p,s,h,x,y,c)=>{const t=txt(s,h,{color:c||ink});put(p,t,x,y,.1);return t};
{const a=knob('aux',71.1,53.3,5.7);up(a,'AUX',2.7,-3.6,-8.3);const m=knob('memo',92.8,51,5.7,blu,1);m.add(ring(4.6,4.2,1.65,k.mat('#8496c4',{roughness:.6})));put(m,cyl(1.5,1.9,k.mat('#8c9dc9',{roughness:.6})),0,0,0);up(m,'MEMO',2.7,-.2,-8.2);
 const r=knob('ret',76.2,78,5.7);up(r,'RET',2.7,-8.6,1.6);r.children.at(-1).position.set(-9.4*S,-1*S,.5*S);}
/* fixing screws and the oval recess */
for(const [s,u,r] of [[128.3,54.4,2.9],[101.7,53.4,2.1],[66.2,60.4,2.1],[81.3,38.8,2.8]]){const g=TF(s,u);put(g,cyl(r+.5,.12,dz),0,0,0);scr(g,0,0,.05,r)}
{const g=TF(99.1,36.4);const e=plate(rr(6.2,3.7,3.6,10),.14,dz,.02);put(g,e,0,0,.02);const f=k.mesh(new T.TorusGeometry(1*S,.12*S,8,40),dr2);f.scale.set(6.2,3.7,1);put(g,f,0,0,.1)}
/* zoom rocker */
{const g=TF(108.6,76,top(108.6,76)),R=G(g);const pf=[[-23.4,.2],[-23.4,10.6],[-22.6,12.6],[-20.4,13.2],[-16,12],[-10,9.7],[-3,8.2],[3,8],[10,9.4],[16,11.8],[20.4,13.4],[22.6,12.8],[23.4,10.8],[23.4,.2]];
 const sh=(w,d,e)=>pf.map(([y,z])=>[w,y*(1-d/40),Math.max(.2,z-(z>1?e:0))]);R.add(loft([sh(-9.5,1.6,2.2),sh(-9.2,.7,1.2),sh(-8.2,.2,.4),sh(-6.6,0,0),sh(6.6,0,0),sh(8.2,.2,.4),sh(9.2,.7,1.2),sh(9.5,1.6,2.2)],rb2,{crease:40}));
 put(g,plate(rr(10.6,24.6,4),.2,dz,.05),0,0,.05);
 const tf=(y,z,t,n)=>{const f=F(R,0,y,z,[1,0,0],[0,1,t]);put(f,txt(n,6,{color:'#f4f6f6'}),0,0,.12)};tf(11.8,10.2,.41,'T');tf(-16.4,12.2,-.36,'W');
 const s1=F(R,9.55,-.4,4.6,[0,1,0],[0,0,1]);scr(s1,0,0,0,1.9);pt('rocker',R,{zoom:4.4,n:[-.25,-.25,1],at:[0,0,.6]})}
/* A/M switch with its scale to the IRIS button */
let amK;{const g=TF(139.4,73.6);put(g,plate(rr(11.6,5.6,1.4),.25,dz,.05),0,0,0);g.add(frame(24.6,12.6,.5,1,2,dr2));put(g,plate(rr(8,5.4,1),.1,rb2,.02),3,0,.2);scr(g,9,0,.2,1.5);
 amK=G(g,-3.6,0,.2);amK.add(loft([[-6.4,.4],[-6,2.6],[-2,2.2],[.6,2.6],[1.6,4.6],[4.4,4.6],[5.4,3],[6.4,.4]].map(([x,z])=>[[x,-4.9,0],[x,4.9,0],[x,4.9,z-.5],[x,4.5,z],[x,-4.5,z],[x,-4.9,z-.5]]),rb2,{crease:25}));for(const x of [-1.6,-.6])put(amK,box(.35,8,.3,dk),x,0,2.3);line(amK,[[-6,0],[-6,3.6]],.45,3);amK.children.at(-1).rotation.y=0;
 pt('am',amK,{zoom:3.6});
 up(g,'A',2.4,-10.6,9.4);up(g,'M',2.4,-7.5,9.4);dot(g,-9.6,7.2,.5,.1);dot(g,-6.4,7.2,.5,.1);line(g,[[-6.4,7.2],[0,7.2]],.3,.1)}
{const g=knob('irisb',152.2,72.8,5.2);up(g,'IRIS',2.7,10.6,.6)}
/* name plate on the slope towards the lens */
{const s0=65,u=29.2,y=top(s0,34.5)+2.5-5.3,g=F(drv,-u,y,s0,[0,.237,-1],[-.72,.7,.1]);put(g,plate(rr(24.4,3,1.2),.35,dr2,.1),0,0,.05);put(g,txt(M.n+' IASE T',2.05),-7.2,0,.46);const t=txt(M.xs?'UHD':'UHD',2.9);put(g,t,14,0,.46);put(g,txt(M.xs?'XS':'GC',2.1),20.1,-.3,.46);pt('model',g,{zoom:5})}
/* ---- display housing ---- */
{const cs=(d,s)=>[[38.3+d,13.5],[38.3+d,37.2-d],[40+d,38.7-d],[77-d,33.4-d],[78.9-d,31.8-d],[80-d,16.5+d],[78.2-d,12.2+d],[41+d,11.7+d]].map(([u,y])=>[-u,y,s]);
 const b=loft([cs(1.4,28.6),cs(.4,29),cs(0,30),cs(0,60),cs(0,62.5)],dru,{crease:40});drv.add(b);
 const yT=u=>38.7-(u-40)*.1432,DF=(s,u)=>F(drv,-u,yT(u)+.05,s,[0,0,1],[1,.1432,0]);
 const P=DF(46.8,59.05);put(P,plate(rr(14.6,18.2,2.2),.35,glo,.08),0,0,0);
 const V=DF(47.8,54.1),L=LensLCD(M.n,{xs:M.xs,f:M.f}),sc=k.screen(23.8*S,12.2*S,512,(c,w,h,s)=>{if(s.on===false&&!s.f){c.fillStyle='#0b0c0c';c.fillRect(0,0,w,h);return}LensLCD.draw(c,w,h,s.f||L.frame())});put(V,sc,0,0,.5);pt('lcd',V,{zoom:4});
 const J=DF(54.9,70.6);J.add(ring(5.1,3.2,.5,dz));const jk=G(J,0,0,.4);jk.add(cyl(2.9,.8,btn));put(jk,cyl(1.7,1.5,btn),0,0,.7);put(jk,cyl(.6,.1,dk),0,0,2.2);for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.ShapeGeometry(k.shape([[0,1],[.8,-.4],[-.8,-.4]].map(([x,y])=>[x*S,y*S]))),flat(ink));t.userData.ink=1;t.rotation.z=a-PI/2;put(J,t,4.4*Math.cos(a),4.4*Math.sin(a),.58)}pt('key',jk,{zoom:3.4});
 const D=DF(38.8,70.6);D.add(ring(4.2,3.4,.4,dz));const db=G(D);dome(db,3.2,btn,.8);pt('disp',db,{zoom:3.4});put(D,txt('DISPLAY',2),-.2,5.4,.4);D.children.at(-1).position.y=-5.2*S;}
/* USB cover on the outer rear corner */
const SF=(s,y,x,nx=.42)=>F(drv,-x,y,s,[0,0,1],[nx,1,0]);
{const cx=s=>86.3,g=F(drv,-86.3,17.4,58,[-.08,0,1],[.24,1,0]);
 const cv=G(g);put(cv,rb(24,13.6,2.2,1.6,dru,.4),0,0,-.9);put(cv,rb(12,2,1.6,.8,dr2,.3),0,7.2,-.2);put(cv,txt('USB',2.9,{color:'#0c0d0e'}),0,-.6,1.36);k.extra('usb',cv,true);
 const op=G(g);put(op,plate(rr(11.4,6.4,1.4),.4,dz,.05),0,0,.4);const u=G(op,0,-1.6,.5);u.add(frame(11.4,5.8,.7,.6,2.7,dr2));u.add(frame(9.4,3.6,.9,.45,1.7,sil));put(u,rb(6.6,.8,.7,.3,k.mat('#1a1c1e'),.05),0,0,0);put(op,ring(2.2,1.2,.5,dr2),-.4,4.2,.5);put(op,cyl(1.2,.1,dk),-.4,4.2,.5);put(op,ring(1.5,1.3,.15,dr2),-8,2.6,.5);put(op,rb(23,13,1.6,1.6,dru,.3),0,16.4,2.4);k.extra('usb',op);
 pt('usb',cv,{zoom:4.6});pt('usb',u,{zoom:4.6})}
/* ---- rear face ---- */
const RF=(u,y,d=0)=>F(drv,-u,y,45.55-d,[-1,0,0],[0,1,0]);
{const g=RF(40.4,2);const kn=G(g);put(kn,cyl(6.1,2.4,rb2),0,0,-.4);for(let i=0;i<36;i++){const a=i/36*2*PI,b=box(1.1,.5,2.6,rb2);b.rotation.z=a;put(kn,b,6*Math.cos(a),6*Math.sin(a),.8)}put(kn,cyl(3.9,.3,btn),0,0,2);put(kn,txt('Z.S.',2.2),0,-1.4,2.4);{const q=[];for(let i=0;i<=8;i++){const a=(150-i*9)*deg;q.push([2.6*Math.cos(a),2.6*Math.sin(a)+.6])}line(kn,q,.3,2.36)}pt('speed',kn,{zoom:3.4})
 const cb=G(drv),h=F(cb,-39.8,-17.7,45.55,[-1,0,0],[0,1,0]);h.add(rb(9.6,9.6,1.2,1,dr2));put(h,cyl(3.4,6,rb2,{top:2.9}),0,0,1);
 const pth=[[-39.8,-17.7,40],[-39.8,-17.7,22],[-40.5,-18,4],[-42,-22,-14],[-44,-32,-30],[-45,-46,-42]];tube(cb,pth,2.7,rub);
 {const a=pth.at(-2),b=pth.at(-1),d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),n=d.map(v=>v/l),pl=F(cb,b[0],b[1],b[2],[1,0,0],[0,-n[2],n[1]]);put(pl,cyl(4.2,10,rb2,{top:3.4}),0,0,-1);put(pl,cyl(7,14,blk2),0,0,8);put(pl,cyl(7.6,8,blk2),0,0,12);for(let i=0;i<24;i++){const t=i/24*2*PI,q=box(.5,1.2,7,blk2);q.rotation.z=t;put(pl,q,7.7*Math.cos(t),7.7*Math.sin(t),16)}put(pl,ring(6.2,5.6,5,sil),0,0,20);put(pl,cyl(5.6,.5,dz),0,0,20.4)}pt('cable',cb,{zoom:10,n:[-.35,.2,-1],at:[-41*S,-26*S,-14*S]});
 /* recording button in its recess */
 const v=RF(64.2,-9.2);line(v,[[-2,10.4],[4,10.4],[19.6,7.4],[21.4,5.6],[20,-7],[18,-8.8],[4,-9.6],[-1,-10.2]],.35,.05,'#0a0b0c');{const q=[];for(let i=0;i<=24;i++){const a=(80+i*8.2)*deg;q.push([10.3*Math.cos(a),10.3*Math.sin(a)])}line(v,q,.35,.05,'#0a0b0c')}put(v,plate(rr(5.6,7.4,2),.2,dr2,.05),14.8,-1,.02);seat(v,7);const vb=G(v);dome(vb,7,btn,1.4);pt('vtr',vb,{zoom:3.6});put(v,txt('VTR',2.8),0,13.4,.08);
 scr(RF(50.7,7.5),0,0,0,3);
 const slot=(u,y,l,r)=>{const f=RF(u,y);f.rotation.z=(f.rotation.z||0);const q=G(f);q.rotation.z=r;put(q,plate(rr(l/2,1.7,1.6),.16,dr2,.04),0,0,0);put(q,plate(rr(l/2-1,.8,.75),.2,dz,.02),0,0,.05)};slot(80.5,.7,13,-10*deg);slot(90,-9.6,18,82*deg);slot(95.8,-10.4,15.6,82*deg);slot(101,-11.4,13.4,82*deg);
 /* outline of the raised hand area */
 line(RF(0,0),[[50.4,-50],[49.4,-30],[47.8,-9],[50.4,2],[55,6],[62,7.8],[70,7.9],[82,5.6],[92,1],[102,-3.6],[107,-7],[109.4,-11.5]],.35,.06,'#17181a')}
/* ---- slope towards the lens: change-over knobs and their print ---- */
const FF=(s,y)=>{const L=[at(TIu,s),at(TIy,s)],B=[at(TBu,s),at(TBy,s)+1],f=(y-L[1])/(B[1]-L[1]),u=L[0]+(B[0]-L[0])*f,l=Math.hypot(B[0]-L[0],B[1]-L[1]),t=[(B[0]-L[0])/l,(B[1]-L[1])/l];return F(drv,-u,y,s,[0,0,-1],[t[0],-t[1],0])};
const co={};for(const [id,s,n,ns,ms,ss] of [['focusk',109.6,'FOCUS',95.2,114.2,102.1],['zoomk',70.5,'ZOOM',57.2,78.9,64.5]]){const g=FF(s,-33.6);g.add(cyl(8.6,.4,dz));const kb=G(g,0,0,.2);
 if(id=='focusk'){const q=[];for(let i=0;i<=44;i++){const a=.62+i/44*(2*PI-1.24),e=i%2?7.5:8.05;q.push([e*Math.cos(a),e*Math.sin(a)])}q.push([10,0]);kb.add(plate(q,6.2,rb2,.3));put(kb,cyl(5.6,.9,rb2,{top:5.2}),-.6,0,6.1);line(kb,[[6.4,0],[8.4,0]],1,6.3,'#8f9698')}
 else{kb.add(cyl(7.7,5.6,rb2,{top:7.3}));kb.add(loft([[0,.7],[.5,0],[7.4,0],[8,.8]].map(([z,e])=>[[-1+e,1.2],[2,2.9-e],[8.4,2.8-e],[10.8-e,2.2-e],[10.8-e,-2.2+e],[8.4,-2.8+e],[2,-2.9+e],[-1+e,-1.2]].map(([x,y])=>[x,y,z])),rb2,{crease:40}));line(kb,[[7.4,0],[9.8,0]],1,8.1,'#8f9698')}
 kb.rotation.z=-.6;
 co[id]=kb;pt(id,kb,{zoom:4});
 const w=n.length*1.9+1.4,l=FF(ns,-38.2);put(l,plate(rr(w/2,1.75,.5),.1,k.mat('#c9ced0',{roughness:.6}),.01),0,0,.02);put(l,txt(n,2.5,{color:'#1c1e20'}),0,0,.2);put(FF(ms,-42),txt('MANU.',2.1),0,0,.1);put(FF(ss,-42),txt('SERVO',2.1),0,0,.1)}
put(FF(130.7,-46.4),txt('REMOTE1',1.9),0,0,.12);put(FF(113.6,-45.8),txt('REMOTE2/',1.9),0,0,.12);put(FF(114.8,-48.4),txt('VIRTUAL',1.9),0,0,.12);put(FF(98.4,-46),txt('REMOTE3',1.9),0,0,.12);
line(FF(129.5,-49.6),[[0,1],[0,-1]],.3,.12);line(FF(119.4,-49.6),[[.6,2],[0,2],[0,-.6]],.3,.12);line(FF(97.6,-49.4),[[0,1],[-1.4,-1.2]],.3,.12);
/* two fixing feet under the barrel */
for(const s of [60,99.3]){const g=F(drv,-20,-29.6,s,[0,0,-1],[-.86,.5,0]);put(g,rb(8,11,5,3,dru,.5),0,1.6,-4.6);scr(g,0,2.6,.4,2.9)}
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
jack('rem1',138.8,49,-52.3,0,'REMOTE1');jack('rem2',118.3,48.4,-52.3,0,'REMOTE2');jack('rem3',95,47.6,-52.6,.16,'REMOTE3',1);
for(const [s,u] of [[144.4,58],[62,48]])scr(F(drv,-u,at(TBy,s)-.02,s,[0,0,-1],[1,0,0]),0,0,0,2.6);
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
{const span=(A,b)=>{const v=Object.values(A),a=A[b]??Math.max(...v);return (a-Math.min(...v))*deg},zmax=Math.max(...Object.values(zA)),zmin=Math.min(...Object.values(zA)),fmax=mA['∞'],fmin=Math.min(...Object.values(mA)),io=iA[big?'2.8':'1.8'],ic=iA.C;
 const B={up:'key',down:'key',left:'key',right:'key',set:'key',disp:'disp'},z0={};for(const id of ['key','disp'])z0[id]=k.parts[id][0].obj.position.z;
 const sp=k.parts.speed[0].obj;
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=(x.zoom||0)*(zmax-zmin)*deg;fr.rotation.z=(x.foc||0)*(fmax-fmin)*deg;irr.rotation.z=(x.iris||0)*(io-ic)*deg;mr.rotation.z=(x.mac||0)*30*deg;
  amK.position.x=(x.am=='M'?5:-3.6)*S;co.focusk.rotation.z=x.fk=='M'?-(PI-.6):-.6;co.zoomk.rotation.z=x.zk=='M'?-(PI-.6):-.6;k.parts.extlever[0].obj.rotation.z=x.ext==2?66*deg:0;sp.rotation.z=((x.vol??.5)-.5)*-4.4;
  const on=B[x.press];for(const id in z0)k.parts[id][0].obj.position.z=z0[id]-(on==id?.5*S:0);const j=k.parts.key[0].obj;j.rotation.y=x.press=='right'?.22:x.press=='left'?-.22:0;j.rotation.x=x.press=='up'?-.22:x.press=='down'?.22:0});k.screens.at(-1)({})}
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={am:[.5,.82,-.35],irisb:[.4,.85,-.35],speed:[-.9,.05,-.8],zoomk:[.5,-.75,-.75],focusk:[.6,-.72,.35]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
