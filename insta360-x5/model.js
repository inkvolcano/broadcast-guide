/* Insta360 X5, 3D model. Scale: 0.1 unit per mm. Body 46 x 124.5 x 26.2 mm, 38.2 mm deep with lenses (maker's figures).
   All numbers are millimetres, measured from the five square-on drawings on page 4 of the manual.
   +z is the touchscreen side, +x the side with the power and quick buttons. */
const X5={door:{open:'Take the battery out, open the USB cover',close:'Put the battery back, close the USB cover',set(){}}};
X5.build=k=>{
 const T=k.T,put=k.put,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 /* ---- finishes ---- */
 const weave=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y);g.lineTo(x,y+8);g.lineTo(x-8,y);g.fill()}});
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const GRIP=mk('#1b1d1f',{bumpMap:weave,bumpScale:.012}),FRAME=mk('#1e2022',{roughness:.55}),FACE=mk('#24262a',{roughness:.5,metalness:.25}),FACET=mk('#26282c',{roughness:.42,metalness:.3,flatShading:true}),PLAIN='#1c1e20',HOLE='#050506',KEY='#25272a',ORANGE=k.mat('#d8640c',{emissive:'#d8640c',emissiveIntensity:.1}),LIGHT=k.mat('#0a7fa6',{emissive:'#0a9ed0',emissiveIntensity:.45});
 const TOP=62.25,BOT=-62.25,ZB=11.75;

 /* ---- body skin. s runs round the body from the middle of the top, over the +x side, to the bottom and back.
    Two outlines are blended: A, the widest line in the middle of the side, and B, the edge of the front and back plate. ---- */
 const TH=Math.acos(10/16),seg=[12,11*Math.PI/2,101,16*TH,34,16*TH,101,11*Math.PI/2,12],P=seg.reduce((a,b)=>a+b),HP=P/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),PI=Math.PI;
 const half=s=>{                                                   /* s in 0..HP -> [ax,ay,nx,ny,bx,by,isBottom] */
  if(s<12)return [s,TOP,0,1,s/12*11.7,59.25,0];s-=12;
  if(s<seg[1]){const a=s/11,S=Math.sin(a),C=Math.cos(a);return [12+11*S,51.25+11*C,S,C,11.7+8*S,51.25+8*C,0]}s-=seg[1];
  if(s<101)return [23,51.25-s,1,0,19.7,51.25-s,0];s-=101;
  if(s<seg[3]){const a=s/16,t=s/seg[3]*(2.25+7.5*PI/2),b=Math.max(0,t-2.25)/7.5;return [7+16*Math.cos(a),-49.75-16*Math.sin(a),Math.cos(a),-Math.sin(a),12.2+7.5*Math.cos(b),-49.75-Math.min(t,2.25)-7.5*Math.sin(b),(s/seg[3])**2]}s-=seg[3];
  return [17-s,BOT,0,-1,12.2*(1-s/17),-59.5,1]};
 const at=s=>{s=(s%P+P)%P;if(s<=HP)return half(s);const p=half(P-s);return [-p[0],p[1],-p[2],p[3],-p[4],p[5],p[6]]};
 const wS=z=>{z=Math.abs(z);if(z<=9.4)return .5*(z/9.4)**2;const t=Math.min(1,(z-9.4)/(ZB-9.4));return .5+.5*(1-Math.sqrt(1-t*t))},wB=z=>{z=Math.abs(z);return z<=7.8?0:z<=9.4?.4*(z-7.8)/1.6:.4+.6*(1-Math.sqrt(Math.max(0,1-((z-9.4)/(ZB-9.4))**2)))};
 const pt=(s,z,off=0)=>{const p=at(s),w=wS(z)*(1-p[6])+wB(z)*p[6];return [p[0]+(p[4]-p[0])*w+p[2]*off,p[1]+(p[5]-p[1])*w+p[3]*off,z]};
 const sR=y=>12+seg[1]+51.25-y,sL=y=>P-sR(y),cR=x=>12+seg[1]+101+16*Math.acos((x-7)/16);     /* s of a height on the right and left side; s where the bottom corner reaches x */

 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 /* grid of rows; each row a list of points */
 const grid=(rows,m,uvs,skip)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){if(skip?.(j,i))continue;const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const cuts=(a,b,step,more=[])=>{const v=[a,b,...more.filter(q=>q>a&&q<b)],n=Math.ceil((b-a)/step);for(let i=1;i<n;i++)v.push(a+(b-a)*i/n);return [...new Set(v.map(q=>+q.toFixed(4)))].sort((p,q)=>p-q)};
 /* where a part sits: root, or the face of one side (so a button can move straight in) */
 const I=p=>p,onR=(y,z=0)=>p=>[-(p[2]-z),p[1]-y,p[0]-23],onL=(y,z=0)=>p=>[p[2]-z,p[1]-y,-p[0]-23];
 const wall=(S,Z,m,{holes=[],off=0,f=I}={})=>grid(Z.map(z=>S.map(s=>f(pt(s,z,off)))),m,Z.map(z=>S.map(s=>[s/.85,z/.85])),(j,i)=>{const s=(S[i]+S[i+1])/2,z=(Z[j]+Z[j+1])/2;return holes.some(h=>s>h[0]&&s<h[1]&&z>h[2]&&z<h[3])});
 /* rounded rectangle as points [s,z] round a middle, and the plain rectangle around it with matching points */
 const rr=(s,z,h,w,r,sq)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=8;i++){const t=(q+i/8)*PI/2,C=Math.cos(t),S=Math.sin(t),e=sq?1/Math.max(Math.abs(C),Math.abs(S)):1;o.push([s+a*(h/2-r)+r*C*e,z+b*(w/2-r)+r*S*e])}o.push(o[0]);return o};
 const mixr=(a,b,n)=>[...Array(n+1)].map((_,j)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*j/n,p[1]+(b[i][1]-p[1])*j/n]));
 /* the flat of a rounded rectangle, in rows across the body so it follows the curve of the side */
 const fill=(s,z,h,w,r,off,m,f)=>{const rows=[],uv=[],C=[];for(let i=0;i<=6;i++)C.push([-h/2+r-r*Math.cos(i/6*PI/2),r-r*Math.sin(i/6*PI/2)]);const M=cuts(-h/2+r,h/2-r+1e-3,1.5).slice(1,-1).map(q=>[q,0]),L=[...C,...M,...C.map(([a,b])=>[-a,b]).reverse()].reverse();
  for(const [ds,i] of L){const a=[],b=[];for(let c=0;c<=10;c++){const q=z+(w/2-i)*(c/5-1);a.push(f(pt(s+ds,q,off)));b.push([(s+ds)/.85,q/.85])}rows.push(a);uv.push(b)}return grid(rows,m,uv)};
 /* a hole with rounded corners: corner filler, inner wall and floor */
 const slot=(g,s,z,h,w,r,d,{m=GRIP,f=I,floor='#0c0d0e',off=0,wallM='#1b1c1f',lip=0}={})=>{const a=rr(s,z,h,w,r),b=rr(s,z,h,w,r,1);g.add(grid(mixr(b,a,2).map(q=>q.map(p=>f(pt(...p,off)))),m,mixr(b,a,2).map(q=>q.map(p=>[p[0]/.85,p[1]/.85]))));
  g.add(grid([off,off-d].map(o=>a.map(p=>f(pt(...p,o)))),mk(wallM)));if(floor)g.add(fill(s,z,h,w,r,off-d,mk(floor),f));return a};
 /* a raised plate that follows the body, with a softened edge */
 const plate=(g,s,z,h,w,r,off,dep,m,f=I,e=.25)=>{const R=(i,o)=>rr(s,z,h-2*i,w-2*i,Math.max(.05,r-i)).map(p=>f(pt(...p,o)));g.add(grid([R(0,off-dep),R(0,off-e),R(e*.3,off-e*.3),R(e,off)],m));g.add(fill(s,z,h-2*e,w-2*e,Math.max(.05,r-e),off,m,f));return g};
 const line=(pts,r=.1,m='#0c0d0f',closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(40,pts.length*2),r,5,!!closed),m);
 const loop=(s,z,h,w,r,off=.02,f=I)=>line(rr(s,z,h,w,r).slice(0,-1).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.01).map(p=>f(pt(...p,off))),.1,'#0c0d0f',1);

 /* ---- openings in the side, [s0,s1,z0,z1] ---- */
 const R=(s,z,h,w)=>[s-h/2,s+h/2,z-w/2,z+w/2],BY=-12.95,BH=64.1,ucS=sR(-34),ucE=cR(18),uM=(ucS+ucE)/2,uH=ucE-ucS;
 const holes=[R(sR(46.95),0,3.9,3.9),R(sR(33.45),0,20.1,3.9),R(sL(46.9),0,3.9,3.9),R(sL(38.7),0,9.6,3.9),R(sL(BY),0,BH,15.4),R(uM,0,uH,15.2),[HP-16.3,HP+16.3,-6.7,6.7]];
 const hs=holes.flatMap(h=>[h[0],h[1]]),hz=holes.flatMap(h=>[h[2],h[3]]),isl=[sR(17),sR(-26)],SS=cuts(0,P,.8,[...hs,...isl]),ZZ=cuts(-7.8,7.8,1.3,hz);
 root.add(wall(SS,ZZ,GRIP,{holes:[...holes,[...isl,-9,9],[HP-17,HP+17,-9,9]]}));
 root.add(wall(SS.filter(s=>s>=isl[0]-.01&&s<=isl[1]+.01),ZZ,FRAME));
 root.add(wall(SS.filter(s=>s>=HP-17.2&&s<=HP+17.2),ZZ,FRAME,{holes}));
 const S2=cuts(0,P,.8);for(const q of [1,-1]){const Z=[7.8,8.3,8.8,9.4,9.9,10.4,10.8,11.15,11.4,11.6,11.7,ZB].map(z=>z*q);root.add(wall(S2,Z,FRAME));for(const z of [7.8,9.4])root.add(line(cuts(0,P-.6,1).map(s=>pt(s,z*q,.01)),z==7.8?.07:.09,'#0c0d0f',1));root.add(line(cuts(0,P-.6,1).map(s=>{const p=at(s);return [p[4]-p[2]*.1,p[5]-p[3]*.1,ZB*q]}),.1,'#0c0d0f',1))}
 /* rounded ends of the textured pads next to the buttons */
 for(const [a,b] of [[21,11.2],[-19.9,-30]])plate(root,sR((a+b)/2),0,a-b,15.5,3.5,.07,.3,GRIP,I,.05);
 for(const y of [22.35,-47.9])root.add(line(cuts(-7.7,7.7,1).map(z=>pt(sL(y),z,.02))));

 /* ---- front and back plate; both rise 1.35 mm around the lens ---- */
 const LY=41.2,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},bump=(x,y,e)=>1.35*sm((22-Math.hypot(x,y-LY))/5.7)*sm(e/2.2);
 const cap=(q,m)=>{const S=cuts(0,P,1.1),L=34,rows=[];for(let j=0;j<=L;j++)rows.push(S.map(s=>{const p=at(s),u=1-j/L,x=p[4]*u,y=p[5]*u,edge=Math.min(19.7-Math.abs(x),59.25-y);return [x,y,q*(ZB+bump(x,y,Math.min(edge,j*.9)))]}));return grid(rows,m)};
 root.add(cap(1,FACE),cap(-1,FACE));
 const F=k.face(root,'left',0,0,ZB),B=k.face(root,'right',0,0,-ZB),RR=k.face(root,'rear',23,0,0),LL=k.face(root,'front',-23,0,0),BO=k.face(root,'bottom',0,BOT,0),rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);

 /* ---- lens, same on both sides ---- */
 const lens=(f,id,rid)=>{const g=k.group(f,0,LY,1.33);g.add(k.ring(16.3,15.9,.05,'#0b0c0d'));g.scale.setScalar(1);const q=new T.Group;q.scale.setScalar(.88);g.add(q);
  const base=new T.Group,A=a=>a*PI/180;q.add(base);base.add(k.ring(16.7,12.4,.75,PLAIN));
  const arcs=(r1,r0,a,b,d,m,z)=>{const s=new T.Shape;s.absarc(0,0,r1,A(a),A(b),false);s.absarc(0,0,r0,A(b),A(a),true);return put(base,k.ext(s,d,m,.1),0,0,z)};
  for(const [a,b] of [[-4,65],[115,184],[235,305]])arcs(16.7,14.6,a,b,.8,PLAIN,.7);for(const [a,b] of [[67,113],[186,233],[307,354]])arcs(16,14.6,a,b,.25,'#0b0c0d',.7);
  const rt=new T.Group;put(q,rt,0,0,.75);const sc=new T.Shape,N=24;for(let i=0;i<=N*12;i++){const t=i/(N*12)*PI*2,c=Math.cos(t*N),r=14.35-(c>.45?(c-.45)*.85:0);i?sc.lineTo(Math.cos(t)*r,Math.sin(t)*r):sc.moveTo(Math.cos(t)*r,Math.sin(t)*r)}const hp=new T.Path;hp.absarc(0,0,12.7,0,PI*2);sc.holes.push(hp);
  const kn=k.ext(sc,2.1,'#1e2022',.22);kn.geometry.computeVertexNormals();rt.add(kn);put(rt,k.tube(13.6,12.95,12.6,.55,k.mat('#27292c',{roughness:.4})),0,0,2.1);
  const o=new T.Group;q.add(o);const bk=k.mat('#08090b',{roughness:.35}),sh=k.mat('#15181b',{roughness:.25,metalness:.5});
  const prof=(pts,m)=>{const e=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),72);e.rotateX(PI/2);const w=k.mesh(e,m);w.material=w.material.clone();w.material.side=T.DoubleSide;w.castShadow=false;o.add(w);return w};
  /* front element as you see it from outside: coated outer part, light ring, inner lens with fine rings */
  const eye=canvas(512,512,(q,w)=>{const c=w/2,G=(r,st)=>{const e=q.createRadialGradient(c,c,0,c,c,r*c);st.forEach(([o,v])=>e.addColorStop(o,v));q.fillStyle=e;q.beginPath();q.arc(c,c,r*c,0,7);q.fill()};G(1.42,[[0,'#050607'],[.45,'#07100f'],[.6,'#0d1a18'],[.68,'#1f1a26'],[1,'#0a0a10']]);G(.6,[[0,'#04100a'],[.5,'#0c2212'],[.85,'#122f1a'],[1,'#081510']]);q.lineWidth=2;for(const [r,v,l] of [[.625,'#a9b6b4',7],[.5,'#3d5a48',2],[.44,'#2f4a3a',1.5],[.37,'#2a4034',1.5]]){q.strokeStyle=v;q.lineWidth=l;q.beginPath();q.arc(c,c,r*c,0,7);q.stroke()}G(.26,[[0,'#020303'],[.55,'#171210'],[.85,'#4a3a33'],[1,'#22292c']])});
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const a=Math.asin(r/Q)*(1-i/24);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}const e=prof(p,m),V=e.geometry.attributes.uv,W=e.geometry.attributes.position;for(let i=0;i<W.count;i++)V.setXY(i,.5+W.getX(i)/r/2,.5+W.getY(i)/r/2);return e};
  prof([[12.75,2.6],[12.55,3.3],[12.2,3.45]],bk);const em=mk('#ffffff',{map:eye,roughness:.16,metalness:.15,envMapIntensity:.35});eye.encoding=T.sRGBEncoding;dome(12.45,2.35,3.05,em);
  put(o,k.ring(3.7,3.1,.25,sh),0,0,5.2);dome(3.1,.55,5.2,k.mat('#040506',{roughness:.05,metalness:.6,envMapIntensity:.6}));put(o,k.cyl(.5,.03,k.mat('#1f6a75',{roughness:.1,metalness:.6})),0,0,5.74);
  const gl=dome(12.7,3.45,3.35,k.mat('#3f5a56',{roughness:.02,metalness:.1,transparent:true,opacity:.16,envMapIntensity:.55}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;
  k.part(rid,base,{zoom:7,az:-.5});k.part(rid,rt,{zoom:7,az:-.5});k.part(id,o,{zoom:7,az:-.35})};
 lens(F,'lens-front','lens-ring');lens(B,'lens-rear','lens-ring');

 /* ---- touchscreen side ---- */
 const mf=new T.Group;mf.add(k.ring(1.15,.95,.05,'#17181b'));mf.add(k.cyl(.96,.03,HOLE));put(F,mf,0,23.05,.03);k.part('mic-front',mf,{zoom:5});
 const scr=new T.Group;put(F,scr,0,-12.05,-.1);put(scr,k.box(39.2,62.3,.06,'#0b0c0d'),0,0,.1);put(scr,k.box(38.9,61.9,.3,k.mat('#07080a',{roughness:.22,metalness:0,envMapIntensity:.35})),0,0,.13);
 const disp=k.screen(33.9,53.7,880,X5S.draw);put(scr,disp,0,.8,.33);const nm=k.text('Insta360',{h:1.9,color:'#9a9ea4'});put(scr,nm,0,-29.1,.34);k.part('touchscreen',scr,{zoom:12,az:-.12,el:.05});
 const tap=(id,x,draw)=>{const g=new T.Group,pad=k.mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({color:'#8a8d92',transparent:true,opacity:0,depthWrite:false}));pad.castShadow=pad.receiveShadow=false;put(g,pad,0,0,.03);draw(g);put(F,g,x,-51,.02);k.part(id,g,{zoom:6,az:-.12})},WH=k.mat('#c9cdd2',{roughness:.5});
 tap('shutter-button',-9.9,g=>g.add(k.ring(1.6,1.32,.04,WH)));
 tap('menu-button',9.7,g=>{const fr=(w,h,r,t)=>{const s=new T.Shape,p=(q,w,h,r)=>{const x=w/2,y=h/2;q.moveTo(-x+r,-y);q.lineTo(x-r,-y);q.absarc(x-r,-y+r,r,-PI/2,0);q.lineTo(x,y-r);q.absarc(x-r,y-r,r,0,PI/2);q.lineTo(-x+r,y);q.absarc(-x+r,y-r,r,PI/2,PI);q.lineTo(-x,-y+r);q.absarc(-x+r,-y+r,r,PI,PI*1.5)};p(s,w,h,r);const i=new T.Path;p(i,w-2*t,h-2*t,Math.max(.05,r-t));s.holes.push(i);return k.ext(s,.04,WH,0)};
  put(g,fr(2.6,2,.55,.27),-.45,-.35,0);const L=[[-.75,.75],[-.45,1.15],[1.25,1.15],[1.62,.75],[1.62,-.55],[1.3,-.85]];for(let i=0;i<5;i++){const [a,b]=[L[i],L[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=k.box(d+.2,.27,.04,WH);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,.02)}});
 const lf=k.plate([[-3.3,-.68],[3.3,-.68],[2.55,.62],[-2.55,.62]],.14,LIGHT,.04);put(F,lf,0,-58.7,-.02);k.part('indicator-light',lf,{zoom:6});

 /* ---- back plate with its facets. Corner points from the drawing; the height of the relief is not published ---- */
 {const V={a:[14.2,32.9,0],l:[0,24.9,0],b:[19.7,26.2,0],c:[9.3,15.9,.55],i:[4.5,22.3,.5],j:[4.2,9.5,.6],n:[0,9.5,.6],f:[3.7,6,.65],o:[0,6,.75],d:[19.7,15.4,0],e:[13.4,2.7,.95],g:[19.7,-19.8,0],G:[19.7,-52,0],p:[0,-18.8,1.05],L:[3.5,-47,.75],K:[0,-47,.85],h:[13.9,-42.1,.75],q:[16.9,-57.8,0],m:[0,-59.4,0]},pos=[],idx=[];
  for(const sx of [1,-1])for(const t of 'abc aci ail bdc dec cef cfj icj ilj ljn njf nfo feL dge egL ghL gGh Gqh hqL Lqm KLm fLp pLK ofp'.split(' ')){for(const c of sx>0?t:[...t].reverse()){const [x,y,z]=V[c];pos.push([x*sx,y,z+.03])}const n=pos.length;idx.push(n-3,n-1,n-2)}
  B.add(surf(pos,idx,FACET))}
 const soft=(p,r,d,m)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*r/l,q[1]+(w[1]-q[1])*r/l]},e=u(b,a),f=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],f[0],f[1])}s.closePath();return k.ext(s,d,m,.03)};
 const hex=q=>[[-4.9,6.4],[4.9,6.4],[9.9,0],[4.6,-6.4],[-4.6,-6.4],[-9.9,0]].map(p=>p.map(v=>v*q)),mb=new T.Group;mb.add(soft(hex(1.015),1,.5,'#141517'));mb.add(soft(hex(1),1,.62,'#2a2d31'));
 {const D=[];for(let r=0;r<12;r++)for(let i=0;i<19;i++){const x=(i-9)*.98+(r%2?.49:0),y=5.1-r*.93;if(Math.abs(x)<8.1-Math.abs(y)*.78)D.push([x,y])}const im=new T.InstancedMesh(new T.CircleGeometry(.24,10),k.mat('#0a0b0c').clone(),D.length),M=new T.Matrix4;D.forEach((d,i)=>{M.setPosition(d[0],d[1],.635);im.setMatrixAt(i,M)});mb.add(im)}
 put(B,mb,0,15.9,.12);k.part('mic-rear',mb,{zoom:6});
 const pl=new T.Group;pl.add(rb(7.5,27.1,.5,2,'#1d1f22',.15));put(pl,rb(6.9,26.5,.1,1.8,'#2d3034',.04),0,0,.48);put(pl,rb(5.9,25.4,.12,1.4,'#0f1012',.04),0,0,.54);put(pl,rb(5.6,25.1,.13,1.3,'#2a2d31',.04),0,0,.56);const nb=k.text('Insta360  X5',{h:3.1,color:'#8f949b'});nb.rotation.z=-PI/2;put(pl,nb,0,0,.71);put(B,pl,0,-5.25,.55);
 const lr=new T.Group;lr.add(rb(7.2,1.75,.1,.87,'#101113',.02));lr.add(rb(6.7,1.3,.18,.65,LIGHT,.04));put(B,lr,0,-47.65,.72);k.part('indicator-light',lr,{zoom:6});

 /* ---- sides: microphones, slots, speaker ---- */
 const mic=(id,s,right)=>{const g=new T.Group;slot(g,s,0,3.9,3.9,1.94,.5,{floor:'#202225'});const h=k.ring(1.05,.8,.1,'#131416'),c=k.cyl(.82,.05,HOLE),p=at(s),q=k.group(g,p[0]-p[2]*.45,p[1]-p[3]*.45,0);q.rotation.y=right?PI/2:-PI/2;q.add(h,c);root.add(g);k.part(id,g,{zoom:5,n:[right?1:-1,0,0],at:[p[0],p[1],0]})};
 mic('mic-right',sR(46.95),1);mic('mic-left',sL(46.9),0);
 {const g=new T.Group;slot(g,sR(33.45),0,20.1,3.9,1.94,1.4,{floor:'#0f1012'});root.add(g);const bar=new T.Group;for(const y of [33.2,33.6])bar.add(line([-1.9,-1,0,1,1.9].map(z=>pt(sR(y+(y>33.4?1:-1)*(.4*Math.abs(z)**2/3.6)),z,-.12)),.1,'#2a2c2f'));plate(bar,sR(33.4),0,1,3.8,.3,-.2,1.2,mk('#1c1e20'));root.add(bar);
  const sp=new T.Group;plate(sp,sR(28.15),0,8.9,3.3,1.6,-.55,.6,mk('#17191b'));for(let i=0;i<6;i++){const y=31-i*1.15;plate(sp,sR(y),0,.55,2.2,.27,-.5,.1,mk(HOLE),I,.03)}root.add(sp);k.part('speaker',sp,{zoom:6,n:[1,0,0],at:[23,28.15,0]});plate(root,sR(38.7),0,8.9,3.3,1.6,-.55,.6,mk('#17191b'))}
 slot(root,sL(38.7),0,9.6,3.9,1.94,1.2,{floor:'#111214'});

 /* ---- power and quick button on one island ---- */
 plate(root,sR(-4.35),0,32.7,14,3.5,.35,.6,FRAME);root.add(loop(sR(-4.35),0,32.8,14.1,3.5,.12));
 const ink=(w,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:canvas(192,192,g=>{g.clearRect(0,0,192,192);g.strokeStyle='#0c0d0e';g.lineWidth=13;g.lineCap='round';f(g)}),transparent:true,depthWrite:false}));m.userData.ink=1;return m};
 const pw=new T.Group;plate(pw,sR(4.8),0,11.4,11.6,1.8,.85,.9,mk(KEY),onR(4.8));put(pw,ink(4.6,g=>{g.beginPath();g.arc(96,102,58,-PI/2+.55,PI*1.5-.55);g.stroke();g.beginPath();g.moveTo(96,30);g.lineTo(96,88);g.stroke()}),0,0,.88);put(RR,pw,0,4.8,0);k.part('power-button',pw,{press:1,zoom:6});
 const qb=new T.Group;plate(qb,sR(-15.5),0,8.4,11.2,2.6,.7,.8,mk(KEY),onR(-15.5),.35);put(qb,ink(4,g=>{g.beginPath();g.ellipse(96,90,40,50,0,0,7);g.stroke();g.beginPath();g.moveTo(104,146);g.lineTo(148,146);g.moveTo(104,146);g.lineTo(96,120);g.stroke()}),0,.9,.73);put(RR,qb,0,-15.5,0);k.part('quick-button',qb,{press:1,zoom:6});

 /* ---- battery: the cover is the outside of the battery itself ---- */
 const cav=(x0,x1,ya,yb,za,zb,m)=>{const o=k.mesh(new T.BoxGeometry(x1-x0,ya-yb,zb-za),mk(m,{side:T.BackSide,shadowSide:null}));return put(root,o,(x0+x1)/2,(ya+yb)/2,(za+zb)/2)};
 slot(root,sL(BY),0,BH,15.4,3.5,3,{floor:null,m:FRAME});cav(-21.7,13,19.1,-45,-7.7,7.7,'#0e0f10');
 const bt=new T.Group;root.add(bt);{const g=bt,s=sL(BY),h=BH-.3,w=15.1,lh=[[sL(3.55),1],[sL(-29.5),-1]],HH=lh.map(([q])=>R(q,0,6.5,8.2)),S=cuts(s-h/2+3.5,s+h/2-3.5,1.6,HH.flatMap(q=>[q[0],q[1]])),Z=cuts(-w/2,w/2,1.2,HH.flatMap(q=>[q[2],q[3]]));
  g.add(wall(S,Z,GRIP,{off:.02,holes:HH}));for(const d of [1,-1]){const e=d>0?s+h/2-3.5:s-h/2+3.5,rows=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-3.5+3.5*Math.cos(a);rows.push(Z.map(z=>pt(e+d*3.5*Math.sin(a),z/(w/2)*wz,.02)))}if(d>0)rows.reverse();g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))))}
  const rim=rr(s,0,h,w,3.5);g.add(grid([.02,-1.8].map(o=>rim.map(p=>pt(...p,o))),mk('#2a2c2f')));g.add(fill(s,0,h,w,3.5,-1.8,mk('#17181a'),I));g.add(line(rr(s,0,h-1.6,w-1.6,2.8).slice(0,-1).map(p=>pt(...p,-2.3)),.5,'#0c0d0e',1));
  for(const [q,d] of lh){slot(g,q,0,6.5,8.2,1.4,1.3,{floor:'#1a1b1e'});const c=q-d*1.9;plate(g,c,0,2.6,7.8,1.2,.55,1.7,mk('#37393d'),I,.4);plate(g,q+d*1.2,0,2.6,7.4,.5,-.75,.6,mk('#26282b'),I,.2);plate(g,s-d*(h/2+.2),0,1.6,6,.4,-1,.7,mk('#2a2c2f'),I,.15)}
  const b1=k.box(33,47.6,12.6,'#141517'),b2=k.box(23,12,12.6,'#141517');put(g,b1,-19.8+16.5,-6.1,0);put(g,b2,-19.8+11.5,-35.9,0);put(g,k.box(23,.1,8,'#1d1f22'),-8.3,-41.95,0);put(g,k.box(20,34,12.7,'#1f2124'),-4,-6,0)}
 k.part('battery',bt,{zoom:12,n:[-1,0,0],at:[-23,BY,0]});
 const sd=new T.Group;{put(sd,k.box(1.2,11,2.6,'#3a3d41'),.6,0,0);put(sd,k.box(.1,9.4,1.2,HOLE),-.02,0,0)}put(root,sd,-17,-38.6,1.5);k.part('microsd-slot',sd,{zoom:9,n:[-1,0,0],az:.8,el:.1});
 for(const y of [17.6,-43.5])put(root,k.box(1.2,.8,5,ORANGE),-21,y,0);

 /* ---- USB port and its cover, hinged at the top ---- */
 slot(root,uM,0,uH,15.2,2.6,4.6,{floor:'#101113',m:FRAME});
 {const g=k.group(root,22,-34.2,0),f=p=>[p[0]-22,p[1]+34.2,p[2]],h=uH-.3,w=14.9,lh=R(sR(-48.6),0,4.8,9.2),S=cuts(uM-h/2,uM+h/2-2.6,1.2,[lh[0],lh[1]]),Z=cuts(-w/2,w/2,1.2,[lh[2],lh[3]]);
  g.add(wall(S,Z,GRIP,{off:.02,f,holes:[lh]}));{const e=uM+h/2-2.6,rows=[],uv=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-2.6+2.6*Math.cos(a);rows.push(Z.map(z=>f(pt(e+2.6*Math.sin(a),z/(w/2)*wz,.02))));uv.push(Z.map(z=>[(e+2.6*Math.sin(a))/.85,z/.85]))}rows.reverse();uv.reverse();g.add(grid(rows,GRIP,uv))}
  const rim=rr(uM,0,h,w,2.6).map(p=>[Math.max(p[0],uM-h/2),p[1]]);g.add(grid([.02,-1.4].map(o=>rim.map(p=>f(pt(...p,o)))),mk('#2a2c2f')));g.add(fill(uM,0,h,w,2.6,-1.4,mk('#17181a'),f));g.add(line(rr(uM+.6,0,h-5,w-3,2).slice(0,-1).map(p=>f(pt(...p,-1.9))),.5,'#0c0d0e',1));
  slot(g,sR(-48.6),0,4.8,9.2,1.3,1.1,{floor:'#1a1b1e',f,off:.02});plate(g,sR(-49.7),0,2.2,8.8,1,.5,1.4,mk('#37393d'),f,.4);const tr=k.plate([[-.9,.5],[.9,.5],[0,-.6]],.03,'#8f949b',.005);const tf=k.group(g,.05,-13,0);tf.rotation.y=PI/2;tf.add(tr);
  X5.usb=g;k.part('usb-cover',g,{zoom:8,at:[1,-13,0],n:[1,0,0]})}
 for(const z of [-5.4,5.4])put(root,k.box(1.2,.8,1.6,ORANGE),20.6,-35.3,z);
 {const f=k.face(root,'rear',18.1,-46.5,0),g=new T.Group;g.add(rb(12.5,9,.6,3,'#1b1c1f',.1));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=8;put(g,u,0,0,.6);f.add(g);k.part('usb-port',g,{zoom:8,el:-.3,az:-.5})}

 /* ---- underside ---- */
 {const shp=(w,h,r)=>{const s=new T.Shape,x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5);return s},hole=(s,w,h,r,x,y)=>s.holes.push(new T.Path(shp(w,h,r).getPoints(8).map(p=>new T.Vector2(p.x+x,p.y+y))));
  const fr=shp(32.8,13.6,.1);hole(fr,32.4,13.2,4.2,0,0);put(BO,k.ext(fr,1.6,FRAME,.05),0,0,-1.6);
  const fl=shp(32.4,13.2,4.2),X=11.65,Q=[-X,X];for(const x of Q){for(const y of [-4.2,4.2])hole(fl,5.4,4.2,.9,x,y);hole(fl,4.8,2.1,1.05,x,0)}hole(fl,8.4,8.4,4.19,0,0);const base=new T.Group;base.add(k.ext(fl,1,'#303237',.05));const cp=shp(14.6,9.2,2.6);hole(cp,8.4,8.4,4.19,0,0);put(base,k.ext(cp,.35,'#36393e',.1),0,0,.95);for(const x of [-9,9])put(base,k.box(.12,12.6,.04,'#141517'),x,0,1.01);put(BO,base,0,0,-1.75);
  const pk=new T.Group;for(const x of Q){for(const y of [-4.2,4.2]){const b=k.mesh(new T.BoxGeometry(5.5,4.3,3),mk('#1d1f22',{side:T.BackSide,shadowSide:null}));put(pk,b,x,y,-1.6);put(pk,rb(3.7,3.5,.6,.5,'#3e4045',.1),x+(x>0?-.65:.65),y,-1.9)}put(pk,rb(4.8,2.1,.1,1,HOLE,.02),x,0,-1.2)}put(BO,pk,0,0,-.75);k.part('quick-release-mount',base,{zoom:7,el:0,az:0});k.part('quick-release-mount',pk,{zoom:7});
  const th=new T.Group;put(th,k.tube(4.2,4,3.15,.3,'#4a4d52'),0,0,-.1);const tu=k.mesh(new T.CylinderGeometry(3.2,3.2,6,40,1,true),mk('#2c2e31',{metalness:.7,roughness:.4}));tu.rotation.x=PI/2;put(th,tu,0,0,-3);for(let i=0;i<5;i++)put(th,k.mesh(new T.TorusGeometry(3.1,.16,6,40),k.mat('#54575c',{metalness:.7,roughness:.35})),0,0,-.8-i*1.1);put(th,k.cyl(3.2,.1,HOLE),0,0,-6);put(BO,th,0,0,-.42);k.part('tripod-mount',th,{zoom:6})}
 X5.door.set=v=>{bt.position.x=-42*v;X5.usb.rotation.z=1.5*v};X5.door.set(0)};
