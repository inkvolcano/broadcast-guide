/* Insta360 X4 Air, 3D model. Scale: 0.1 unit per mm. Body 46 x 113.8 x 24.6 mm, 37 mm deep with lenses (maker's figures).
   All numbers are millimetres, measured from the five square-on drawings on page 3 of the manual (sharper copies: online manual, Introduction).
   +z is the touchscreen side, +x the side with the power and quick buttons. */
const X4A={door:{open:'Take the battery out, open the USB cover',close:'Put the battery back, close the USB cover',set(){}}};
X4A.build=k=>{
 const T=k.T,put=k.put,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 /* ---- finishes ---- */
 const weave=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y);g.lineTo(x,y+8);g.lineTo(x-8,y);g.fill()}});
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const GRIP=mk('#1b1d1f',{bumpMap:weave,bumpScale:.012}),FRAME=mk('#1e2022',{roughness:.55}),FACE=mk('#24262a',{roughness:.5,metalness:.25}),FACET=mk('#26282c',{roughness:.42,metalness:.3,flatShading:true}),PLAIN='#1c1e20',HOLE='#050506',KEY='#25272a',ORANGE=k.mat('#d8640c',{emissive:'#d8640c',emissiveIntensity:.1}),LIGHT=k.mat('#0a7fa6',{emissive:'#0a9ed0',emissiveIntensity:.45});
 const TOP=56.9,BOT=-56.9,ZB=11.8;

 /* ---- body skin. s runs round the body from the middle of the top, over the +x side, to the bottom and back.
    Two outlines are blended: A, the widest line in the middle of the side, and B, the edge of the front and back plate. ---- */
 const AR=13*Math.PI/2,BR=16*Math.acos(10/16),seg=[10,AR,88.3,BR,17],P=2*seg.reduce((a,b)=>a+b),HP=P/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),PI=Math.PI;
 const half=s=>{                                                   /* s in 0..HP -> [ax,ay,nx,ny,bx,by,isBottom] */
  if(s<10)return [s,TOP,0,1,s*.987,53.6,0];s-=10;
  if(s<AR){const a=s/13,S=Math.sin(a),C=Math.cos(a);return [10+13*S,43.9+13*C,S,C,9.87+9.2*S,44.4+9.2*C,0]}s-=AR;
  if(s<88.3)return [23,43.9-s,1,0,19.07,44.4-s*88.8/88.3,0];s-=88.3;
  if(s<BR){const a=s/16,b=s/BR*Math.PI/2;return [7+16*Math.cos(a),-44.4-16*Math.sin(a),Math.cos(a),-Math.sin(a),9.87+9.2*Math.cos(b),-44.4-9.2*Math.sin(b),(s/BR)**2]}s-=BR;
  return [17-s,BOT,0,-1,9.87*(1-s/17),-53.6,1]};
 const at=s=>{s=(s%P+P)%P;if(s<=HP)return half(s);const p=half(P-s);return [-p[0],p[1],-p[2],p[3],-p[4],p[5],p[6]]};
 const wS=z=>{z=Math.abs(z);if(z<=9.4)return .5*(z/9.4)**2;const t=Math.min(1,(z-9.4)/(ZB-9.4));return .5+.5*(1-Math.sqrt(1-t*t))},wB=z=>{z=Math.abs(z);return z<=6.6?0:z<=9.4?.55*(z-6.6)/2.8:.55+.45*(1-Math.sqrt(Math.max(0,1-((z-9.4)/(ZB-9.4))**2)))};
 const pt=(s,z,off=0)=>{const p=at(s),w=wS(z)*(1-p[6])+wB(z)*p[6];return [p[0]+(p[4]-p[0])*w+p[2]*off,p[1]+(p[5]-p[1])*w+p[3]*off,z]};
 const sR=y=>10+AR+43.9-y,sL=y=>P-sR(y),cR=x=>10+AR+88.3+16*Math.acos((x-7)/16);     /* s of a height on the right and left side; s where the bottom corner reaches x */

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
 const R=(s,z,h,w)=>[s-h/2,s+h/2,z-w/2,z+w/2],BY=-12,BH=56.4,ucS=sR(-28.2),ucE=cR(18.2),uM=(ucS+ucE)/2,uH=ucE-ucS;
 const holes=[R(sR(43.2),0,3.1,3.1),R(sR(30.4),0,19.4,2.85),R(sL(43.2),0,3.1,3.1),R(sL(36.3),0,7.5,2.85),R(sL(BY),0,BH,14.8),R(uM,0,uH,14.8),[HP-16.9,HP+16.9,-6.8,6.8]];
 const hs=holes.flatMap(h=>[h[0],h[1]]),hz=holes.flatMap(h=>[h[2],h[3]]),isl=[sR(15.4),sR(-11.9)],SS=cuts(0,P,.8,[...hs,...isl]),ZZ=cuts(-7.8,7.8,1.3,hz);
 root.add(wall(SS,ZZ,GRIP,{holes:[...holes,[...isl,-9,9],[HP-17.6,HP+17.6,-9,9]]}));
 root.add(wall(SS.filter(s=>s>=isl[0]-.01&&s<=isl[1]+.01),ZZ,FRAME));
 root.add(wall(SS.filter(s=>s>=HP-17.6&&s<=HP+17.6),ZZ,FRAME,{holes}));
 const S2=cuts(0,P,.8);for(const q of [1,-1]){const Z=[7.8,8.3,8.8,9.4,9.9,10.4,10.8,11.15,11.4,11.6,11.7,ZB].map(z=>z*q);root.add(wall(S2,Z,FRAME));for(const z of [7.8,9.4])root.add(line(cuts(0,P-.6,1).map(s=>pt(s,z*q,.01)),z==7.8?.07:.09,'#0c0d0f',1));root.add(line(cuts(0,P-.6,1).map(s=>{const p=at(s);return [p[4]-p[2]*.1,p[5]-p[3]*.1,ZB*q]}),.1,'#0c0d0f',1))}
 /* seams above and below the battery and above the USB cover */
 for(const s of [sL(18.4),sL(-42.3)])root.add(line(cuts(-7.7,7.7,1).map(z=>pt(s,z,.02))));

 /* ---- front and back plate; the back one rises around the lens ---- */
 const LY=36.8,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},bump=(x,y,e)=>.8*sm((19.2-Math.hypot(x,y-LY))/3.6)*sm(e/2.2);
 const cap=(q,m)=>{const S=cuts(0,P,1.1),L=34,rows=[];for(let j=0;j<=L;j++)rows.push(S.map(s=>{const p=at(s),u=1-j/L,x=p[4]*u,y=p[5]*u,edge=Math.min(19.07-Math.abs(x),53.6-y);return [x,y,q*(ZB+(q<0?bump(x,y,Math.min(edge,j*.9)):0))]}));return grid(rows,m)};
 root.add(cap(1,FACE),cap(-1,FACE));
 const F=k.face(root,'left',0,0,ZB),B=k.face(root,'right',0,0,-ZB),RR=k.face(root,'rear',23,0,0),LL=k.face(root,'front',-23,0,0),BO=k.face(root,'bottom',0,BOT,0),rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);

 /* ---- lens, same on both sides; f is the face, z0 how far the plate stands out there ---- */
 const lens=(f,id,rid,z0)=>{const g=k.group(f,0,LY,z0);g.add(k.ring(15.35,15,.05,'#0b0c0d'));const base=new T.Group,A=a=>a*PI/180;g.add(base);base.add(k.ring(15.1,11.4,.3,PLAIN));
  const arcs=(r1,r0,a,b,d,m,z)=>{const s=new T.Shape;s.absarc(0,0,r1,A(a),A(b),false);s.absarc(0,0,r0,A(b),A(a),true);return put(base,k.ext(s,d,m,.1),0,0,z)};
  for(const [a,b] of [[-8,60],[120,188],[235,305]])arcs(13.1,10.9,a,b,1.45,PLAIN,.25);for(const [a,b] of [[60.5,119.5],[188.5,234.5],[305.5,351.5]])arcs(12,10.9,a,b,1.1,'#17181a',.25);
  const rt=new T.Group;put(g,rt,0,0,.4);const sc=new T.Shape,N=20;for(let i=0;i<=N*14;i++){const t=i/(N*14)*PI*2,c=Math.cos(t*N),r=10.45-(c>.55?(c-.55)*.75:0);i?sc.lineTo(Math.cos(t)*r,Math.sin(t)*r):sc.moveTo(Math.cos(t)*r,Math.sin(t)*r)}const hp=new T.Path;hp.absarc(0,0,8.6,0,PI*2);sc.holes.push(hp);
  const kn=k.ext(sc,2.2,'#232528',.18);kn.geometry.computeVertexNormals();rt.add(kn);put(rt,k.tube(9.4,8.4,8,.5,k.mat('#1c1e20',{roughness:.85,metalness:0,envMapIntensity:.3})),0,0,2.2);
  put(rt,k.cyl(.3,.03,k.mat('#d5d8dc')),0,-9.72,2.41);                 /* white mark; the manual says it points at the microphone */
  const o=new T.Group;g.add(o);const bk=k.mat('#08090b',{roughness:.35}),sh=k.mat('#15181b',{roughness:.25,metalness:.5});
  const prof=(pts,m)=>{const e=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),72);e.rotateX(PI/2);const w=k.mesh(e,m);w.material=w.material.clone();w.material.side=T.DoubleSide;w.castShadow=false;o.add(w);return w};
  /* front element as you see it from outside: plum coating, light ring, inner lens */
  const eye=canvas(512,512,(q,w)=>{const c=w/2,G=(r,st)=>{const e=q.createRadialGradient(c,c,0,c,c,r*c);st.forEach(([o,v])=>e.addColorStop(o,v));q.fillStyle=e;q.beginPath();q.arc(c,c,r*c,0,7);q.fill()};q.fillStyle='#0a070b';q.fillRect(0,0,w,w);const l=q.createLinearGradient(c*.3,c*.2,c*1.5,c*1.7);l.addColorStop(0,'#7a4a55');l.addColorStop(.35,'#3d1c30');l.addColorStop(.6,'#150b13');l.addColorStop(1,'#1d2a1c');q.fillStyle=l;q.beginPath();q.arc(c,c,c*.97,0,7);q.fill();G(.5,[[0,'#04100a'],[.5,'#0c2212'],[.8,'#12301c'],[1,'#0a120d']]);q.lineWidth=2;for(const [r,v,b] of [[.44,'#aab5b0',7],[.33,'#3d5a48',2],[.26,'#2f4a3a',1.5]]){q.strokeStyle=v;q.lineWidth=b;q.beginPath();q.arc(c,c,r*c,0,7);q.stroke()}G(.19,[[0,'#020303'],[.55,'#101512'],[.85,'#33443a'],[1,'#1c2622']])});
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const a=Math.asin(r/Q)*(1-i/24);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}const e=prof(p,m),V=e.geometry.attributes.uv,W=e.geometry.attributes.position;for(let i=0;i<W.count;i++)V.setXY(i,.5+W.getX(i)/r/2,.5+W.getY(i)/r/2);return e};
  prof([[8.7,2.2],[8.35,3],[8,3.2]],bk);const top=6.7-z0,em=mk('#ffffff',{map:eye,roughness:.16,metalness:.15,envMapIntensity:.35});eye.encoding=T.sRGBEncoding;dome(7.9,top-3.35,2.95,em);
  const gl=dome(8,top-2.95,2.95,k.mat('#5a3f4c',{roughness:.02,metalness:.1,transparent:true,opacity:.16,envMapIntensity:.55}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;
  k.part(rid,base,{zoom:7,az:-.5});k.part(rid,rt,{zoom:7,az:-.5});k.part(id,o,{zoom:7,az:-.35})};
 lens(F,'lens-front','lens-ring',.02);lens(B,'lens-rear','lens-ring',.82);

 /* ---- touchscreen side ---- */
 const pill=(w,h)=>{const s=new T.Shape,r=h/2,x=w/2-r;s.absarc(x,0,r,-PI/2,PI/2);s.absarc(-x,0,r,PI/2,PI*1.5);s.closePath();return s};
 const mf=new T.Group;mf.add(k.ext(pill(2.3,1.75),.04,'#15161a',.02));put(mf,k.ext(pill(1.9,1.35),.05,HOLE,0),0,0,.01);put(F,mf,0,19.25,.01);k.part('mic-front',mf,{zoom:5});
 const scr=new T.Group;put(F,scr,0,-10.35,-.1);put(scr,k.box(37.7,52.8,.06,'#0b0c0d'),0,0,.1);put(scr,k.box(37.5,52.5,.3,k.mat('#07080a',{roughness:.22,metalness:0,envMapIntensity:.35})),0,0,.13);
 const disp=k.screen(31.4,42.7,808,X4AS.draw);put(scr,disp,0,1.7,.33);const nm=k.text('Insta360',{h:2.3,color:'#a4a8ad'});put(scr,nm,0,-23.55,.34);k.part('touchscreen',scr,{zoom:11,az:-.12,el:.05});
 const st=new T.Group;st.add(k.ring(6.42,6.22,.05,'#0d0e10'));const sb=k.mesh(new T.CylinderGeometry(6.2,6.24,.3,64),k.mat('#26282b',{roughness:.62}));sb.rotation.x=PI/2;put(st,sb,0,0,.02);put(F,st,0,-44.3,.02);k.part('shutter-button',st,{press:.12,zoom:7,az:-.12});
 const lf=k.plate([[-3.7,-.75],[3.7,-.75],[3.1,.35],[2.6,.75],[-2.6,.75],[-3.1,.35]],.14,LIGHT,.04);put(F,lf,0,-52.8,-.02);k.part('indicator-light',lf,{zoom:6});

 /* ---- back plate with its facets. The edges come from the drawing; the height of the relief is read from the side drawing ---- */
 {const V={a:[0,22.8,.9],b:[9,25.3,.88],c:[14.2,33.4,.78],T:[19,32.6,0],i:[16.6,14.2,.75],m:[0,0,1],n:[0,-32,1],j:[11.2,-32,.85],k:[8.7,-53.5,.03],K:[0,-53.5,.03],O:[19,26.3,0],e:[19,-10,0],o:[12.3,-29.5,.3],u:[12.2,-32.6,.3],p:[19,-45.5,0],q:[16.3,-50.9,0],w:[9.9,-53.5,0]},pos=[],idx=[];
  for(const sx of [1,-1])for(const t of 'abm bcT bTi bim min njn mnj mji jnK jKk Tio TOo Oeo ijo jou jku kwu wqu qpu oep oup'.split(' ')){if(new Set(t).size<3)continue;let A=[...t].map(c=>V[c]);const ar=(A[1][0]-A[0][0])*(A[2][1]-A[0][1])-(A[2][0]-A[0][0])*(A[1][1]-A[0][1]);if(ar<0)A=[A[0],A[2],A[1]];if(sx<0)A=[A[0],A[2],A[1]];for(const [x,y,z] of A)pos.push([x?x*sx:-.06*sx,y,z+.03]);const n=pos.length;idx.push(n-3,n-2,n-1)}
  B.add(surf(pos,idx,FACET))}
 const soft=(p,r,d,m)=>{const s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [q[0]+(w[0]-q[0])*r/l,q[1]+(w[1]-q[1])*r/l]},e=u(b,a),f=u(b,c);i?s.lineTo(...e):s.moveTo(...e);s.quadraticCurveTo(b[0],b[1],f[0],f[1])}s.closePath();return k.ext(s,d,m,.03)};
 /* microphone behind the triangular grille */
 {const tri=q=>[[-7.9*q,4.6*q],[7.9*q,4.6*q],[7.6*q,2.2*q],[1.7*q,-4.35*q],[-1.7*q,-4.35*q],[-7.6*q,2.2*q]],mb=new T.Group;mb.add(soft(tri(1.04),1.5,.5,'#141517'));mb.add(soft(tri(1),1.4,.62,'#2a2d31'));
  const D=[];[8,9,8,7,6,5,4,3].forEach((n,r)=>{for(let i=0;i<n;i++)D.push([(i-(n-1)/2)*1.57,3.55-r*.91])});const im=new T.InstancedMesh(new T.CircleGeometry(.31,12),k.mat('#0a0b0c').clone(),D.length),M=new T.Matrix4;D.forEach((d,i)=>{M.setPosition(d[0],d[1],.665);im.setMatrixAt(i,M)});mb.add(im);put(B,mb,0,14.9,.55);k.part('mic-rear',mb,{zoom:6})}
 const nb=k.text('Insta360 X4 Air',{h:2.9,color:'#8f949b'});nb.rotation.z=-PI/2;put(B,nb,0,-7.15,1.06);
 const lr=new T.Group;lr.add(rb(6.7,1.75,.1,.87,'#101113',.02));lr.add(rb(6.2,1.3,.18,.65,LIGHT,.04));lr.rotation.x=-.045;put(B,lr,0,-41.3,.68);k.part('indicator-light',lr,{zoom:6});

 /* ---- sides: microphones, slots, speaker ---- */
 const mic=(id,s,right)=>{const g=new T.Group;slot(g,s,0,3.1,3.1,1.54,.45,{floor:'#202225'});const h=k.ring(.95,.72,.1,'#131416'),c=k.cyl(.74,.05,HOLE),p=at(s),q=k.group(g,p[0]-p[2]*.45,p[1]-p[3]*.45,0);q.rotation.y=right?PI/2:-PI/2;q.add(h,c);root.add(g)};
 /* round holes that the manual does not name */
 mic('hole-right',sR(43.2),1);mic('hole-left',sL(43.2),0);
 {const g=new T.Group;slot(g,sR(30.4),0,19.4,2.85,1.42,1.4,{floor:'#0f1012'});root.add(g);plate(root,sR(31.85),0,2,2.75,.3,-.2,1.2,mk('#1c1e20'));for(const [y,d] of [[32.6,-1],[31.1,1]])root.add(line([-1.35,-.8,0,.8,1.35].map(z=>pt(sR(y-d*.75*(z/1.35)**2),z,-.17)),.08,'#0c0d0f'));
  const sp=new T.Group;plate(sp,sR(25.9),0,9.9,2.4,1.2,-.6,.6,mk('#141618'));for(let i=0;i<6;i++)plate(sp,sR(29.1-i*1.25),0,.6,1.7,.28,-.55,.1,mk(HOLE),I,.03);root.add(sp);k.part('speaker',sp,{zoom:6,n:[1,0,0],at:[23,25.9,0]})}
 slot(root,sL(36.3),0,7.5,2.85,1.42,1.2,{floor:'#111214'});

 /* ---- power and quick button on one island ---- */
 plate(root,sR(1.75),0,26.5,11.3,2.6,.35,.6,FRAME);root.add(loop(sR(1.75),0,26.6,11.4,2.6,.12));
 const ink=(w,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:canvas(192,192,g=>{g.clearRect(0,0,192,192);g.strokeStyle='#0c0d0e';g.lineWidth=13;g.lineCap='round';f(g)}),transparent:true,depthWrite:false}));m.userData.ink=1;return m};
 const pw=new T.Group;plate(pw,sR(9.4),0,9.3,9.65,1.7,.85,.9,mk(KEY),onR(9.4));put(pw,ink(3.6,g=>{g.beginPath();g.arc(96,102,58,-PI/2+.55,PI*1.5-.55);g.stroke();g.beginPath();g.moveTo(96,30);g.lineTo(96,88);g.stroke()}),0,0,.88);put(RR,pw,0,9.4,0);k.part('power-button',pw,{press:1,zoom:6});
 const qb=new T.Group;plate(qb,sR(-4.2),0,13.6,10.6,2.3,.75,.8,mk(KEY),onR(-4.2),.35);put(qb,ink(3.9,g=>{g.beginPath();g.ellipse(94,86,48,56,0,0,7);g.stroke();g.beginPath();g.moveTo(94,142);g.lineTo(152,158);g.stroke()}),0,-1.5,.78);put(RR,qb,0,-4.2,0);k.part('quick-button',qb,{press:1,zoom:6});

 /* ---- battery: the cover is the outside of the battery itself ---- */
 const cav=(x0,x1,ya,yb,za,zb,m)=>{const o=k.mesh(new T.BoxGeometry(x1-x0,ya-yb,zb-za),mk(m,{side:T.BackSide,shadowSide:null}));return put(root,o,(x0+x1)/2,(ya+yb)/2,(za+zb)/2)};
 slot(root,sL(BY),0,BH,14.8,2.2,3,{floor:null,m:FRAME});cav(-21.7,13,16.2,-40.2,-7.4,7.4,'#0e0f10');
 const bt=new T.Group;root.add(bt);{const g=bt,s=sL(BY),h=BH-.3,w=14.5,lh=[[sL(3.1),1],[sL(-26.8),-1]],HH=lh.map(([q])=>R(q,0,6,6.45)),S=cuts(s-h/2+2.2,s+h/2-2.2,1.6,HH.flatMap(q=>[q[0],q[1]])),Z=cuts(-w/2,w/2,1.2,HH.flatMap(q=>[q[2],q[3]]));
  g.add(wall(S,Z,GRIP,{off:.02,holes:HH}));for(const d of [1,-1]){const e=d>0?s+h/2-2.2:s-h/2+2.2,rows=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-2.2+2.2*Math.cos(a);rows.push(Z.map(z=>pt(e+d*2.2*Math.sin(a),z/(w/2)*wz,.02)))}if(d>0)rows.reverse();g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))))}
  const rim=rr(s,0,h,w,2.2);g.add(grid([.02,-1.8].map(o=>rim.map(p=>pt(...p,o))),mk('#2a2c2f')));g.add(fill(s,0,h,w,2.2,-1.8,mk('#17181a'),I));g.add(line(rr(s,0,h-1.6,w-1.6,1.6).slice(0,-1).map(p=>pt(...p,-2.3)),.5,'#0c0d0e',1));
  for(const [q,d] of lh){slot(g,q,0,6,6.45,.9,1.3,{floor:'#1a1b1e'});const c=q-d*.85;plate(g,c,0,2.2,5.6,1,.5,1.7,mk('#37393d'),I,.4);plate(g,q+d*1.35,0,2.2,5.8,.4,-.75,.6,mk('#26282b'),I,.2);plate(g,s-d*(h/2+.2),0,1.4,5,.4,-1,.7,mk('#2a2c2f'),I,.15)}
  put(g,k.box(33,50.4,12.4,'#141517'),-3.3,-10.4,0);put(g,k.box(19.5,3.6,12.4,'#141517'),-10.05,-37.4,0);put(g,k.box(19,36,12.5,'#1f2124'),-3.5,-9,0)}
 k.part('battery',bt,{zoom:12,n:[-1,0,0],at:[-23,BY,0]});
 const sd=new T.Group;{put(sd,k.box(1.2,11,2.6,'#3a3d41'),.6,0,0);put(sd,k.box(.1,9.4,1.2,HOLE),-.02,0,0)}sd.scale.y=.75;put(root,sd,-17,-33.8,1.1);k.part('microsd-slot',sd,{zoom:9,n:[-1,0,0],az:.8,el:.1});
 for(const y of [15.2,-39.2])put(root,k.box(1.2,.8,4.4,ORANGE),-21,y,0);

 /* ---- USB port and its cover, hinged at the top ---- */
 slot(root,uM,0,uH,14.8,2.6,4.4,{floor:'#101113',m:FRAME});
 {const g=k.group(root,22,-28.4,0),f=p=>[p[0]-22,p[1]+28.4,p[2]],h=uH-.3,w=14.5,lh=R(sR(-43.1),0,4.3,8.6),S=cuts(uM-h/2,uM+h/2-2.6,1.2,[lh[0],lh[1]]),Z=cuts(-w/2,w/2,1.2,[lh[2],lh[3]]);
  g.add(wall(S,Z,GRIP,{off:.02,f,holes:[lh]}));{const e=uM+h/2-2.6,rows=[],uv=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-2.6+2.6*Math.cos(a);rows.push(Z.map(z=>f(pt(e+2.6*Math.sin(a),z/(w/2)*wz,.02))));uv.push(Z.map(z=>[(e+2.6*Math.sin(a))/.85,z/.85]))}rows.reverse();uv.reverse();g.add(grid(rows,GRIP,uv))}
  const rim=rr(uM,0,h,w,2.6).map(p=>[Math.max(p[0],uM-h/2),p[1]]);g.add(grid([.02,-1.4].map(o=>rim.map(p=>f(pt(...p,o)))),mk('#2a2c2f')));g.add(fill(uM,0,h,w,2.6,-1.4,mk('#17181a'),f));g.add(line(rr(uM+.6,0,h-5,w-3,2).slice(0,-1).map(p=>f(pt(...p,-1.9))),.5,'#0c0d0e',1));
  slot(g,sR(-43.1),0,4.3,8.6,.9,1.1,{floor:'#1a1b1e',f,off:.02});plate(g,sR(-44.3),0,1.9,8.4,.85,.5,1.4,mk('#37393d'),f,.4);const tr=k.plate([[-1.05,.5],[1.05,.5],[0,-.5]],.03,'#8f949b',.005);const tf=k.group(g,.05,-13.8,0);tf.rotation.y=PI/2;tf.add(tr);
  X4A.usb=g;k.part('usb-cover',g,{zoom:8,at:[1,-14.5,0],n:[1,0,0]})}
 for(const z of [-5.4,5.4])put(root,k.box(1.2,.8,1.6,ORANGE),20.6,-29.4,z);
 {const f=k.face(root,'rear',18.1,-39.5,0),g=new T.Group;g.add(rb(12.2,8.4,.6,2.8,'#1b1c1f',.1));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=8;put(g,u,0,0,.6);f.add(g);k.part('usb-port',g,{zoom:8,el:-.3,az:-.5})}

 /* ---- underside ---- */
 {const shp=(w,h,r)=>{const s=new T.Shape,x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5);return s},hole=(s,w,h,r,x,y)=>s.holes.push(new T.Path(shp(w,h,r).getPoints(8).map(p=>new T.Vector2(p.x+x,p.y+y))));
  const fr=shp(34,13.7,.1);hole(fr,33.6,13.4,3.6,0,0);put(BO,k.ext(fr,1.6,FRAME,.05),0,0,-1.6);
  const fl=shp(33.6,13.4,3.6),X=12.2,Q=[-X,X];for(const x of Q){for(const y of [-4.2,4.2])hole(fl,4.8,3.5,.5,x,y);hole(fl,4.8,2.1,1.05,x,0)}hole(fl,8.4,8.4,4.19,0,0);const base=new T.Group;base.add(k.ext(fl,1,'#303237',.05));const cp=shp(14.7,10.1,2);hole(cp,8.4,8.4,4.19,0,0);put(base,k.ext(cp,.35,'#36393e',.1),0,0,.95);for(const x of [-9,9])put(base,k.box(.12,12.6,.04,'#141517'),x,0,1.01);put(BO,base,0,0,-1.75);
  const pk=new T.Group;for(const x of Q){for(const y of [-4.2,4.2]){const b=k.mesh(new T.BoxGeometry(4.9,3.6,3),mk('#1d1f22',{side:T.BackSide,shadowSide:null}));put(pk,b,x,y,-1.6);put(pk,rb(3.4,2.9,.6,.5,'#3e4045',.1),x+(x>0?-.5:.5),y,-1.9)}put(pk,rb(4.8,2.1,.1,1,HOLE,.02),x,0,-1.2)}put(BO,pk,0,0,-.75);k.part('quick-release-mount',base,{zoom:7,el:0,az:0});k.part('quick-release-mount',pk,{zoom:7});
  const th=new T.Group;put(th,k.tube(4.2,4,3.15,.3,'#4a4d52'),0,0,-.1);const tu=k.mesh(new T.CylinderGeometry(3.2,3.2,6,40,1,true),mk('#2c2e31',{metalness:.7,roughness:.4}));tu.rotation.x=PI/2;put(th,tu,0,0,-3);for(let i=0;i<5;i++)put(th,k.mesh(new T.TorusGeometry(3.1,.16,6,40),k.mat('#54575c',{metalness:.7,roughness:.35})),0,0,-.8-i*1.1);put(th,k.cyl(3.2,.1,HOLE),0,0,-6);put(BO,th,0,0,-.42);k.part('tripod-mount',th,{zoom:6})}
 X4A.door.set=v=>{bt.position.x=-42*v;X4A.usb.rotation.z=1.5*v};X4A.door.set(0)};
