/* Insta360 X3, 3D model. Scale: 0.1 unit per mm. Body 46 x 114 mm, 33.1 mm deep with lenses (maker's figures).
   All numbers are millimetres, measured from the five square-on drawings on the manual page "Product Introduction" and Insta360's photo of the back.
   +z is the touchscreen side, +x the side with the power and quick buttons. */
const X3={door:{open:'Take the battery out, open the USB cover',close:'Put the battery back, close the USB cover',set(){}}};
X3.build=k=>{
 const T=k.T,put=k.put,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 /* ---- finishes ---- */
 const weave=canvas(32,32,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(const [x,y] of [[8,8],[24,24]]){const q=g.createRadialGradient(x,y,1,x,y,9);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y);g.lineTo(x,y+8);g.lineTo(x-8,y);g.fill()}});
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:.12,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const GRIP=mk('#26282b',{bumpMap:weave,bumpScale:.012}),FRAME=mk('#212326',{roughness:.55}),FACE=mk('#1d1f22',{roughness:.52,metalness:.25}),FACET=mk('#26282c',{roughness:.42,metalness:.3,flatShading:true}),PLAIN='#1c1e20',HOLE='#050506',PIT=k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0}),MATT={roughness:1,metalness:0,envMapIntensity:.1},KEY='#25272a',ORANGE=k.mat('#d8640c',{emissive:'#d8640c',emissiveIntensity:.1}),LIGHT=k.mat('#0a7fa6',{emissive:'#0a9ed0',emissiveIntensity:.45});
 const TOP=57,BOT=-57,ZF=10.5,ZK=9.4;

 /* ---- body skin. s runs round the body from the middle of the top, over the +x side, to the bottom and back.
    Two outlines are blended: A, the widest line in the middle of the side, and B, the edge of the front and back plate. ---- */
 const AR=10.2*Math.PI/2,BR=9*Math.PI/2,SD=94.8,P=2*(12.8+AR+SD+BR+14),HP=P/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),PI=Math.PI;
 const half=s=>{                                                   /* s in 0..HP -> [ax,ay,nx,ny,bx,by] */
  if(s<12.8)return [s,TOP,0,1,s*12.4/12.8,53.6];s-=12.8;
  if(s<AR){const a=s/10.2,S=Math.sin(a),C=Math.cos(a);return [12.8+10.2*S,46.8+10.2*C,S,C,12.4+7.5*S,46.1+7.5*C]}s-=AR;
  if(s<SD)return [23,46.8-s,1,0,19.9,46.1-s*93.3/SD];s-=SD;
  if(s<BR){const a=s/9,S=Math.sin(a),C=Math.cos(a);return [14+9*C,-48-9*S,C,-S,12.4+7.5*C,-47.2-7.5*S]}s-=BR;
  return [14-s,BOT,0,-1,12.4*(1-s/14),-54.7]};
 const at=s=>{s=(s%P+P)%P;if(s<=HP)return half(s);const p=half(P-s);return [-p[0],p[1],-p[2],p[3],-p[4],p[5]]};
 /* cross-section: textured band to 8 mm from the middle, then the smooth edge up to the plate */
 const wS=z=>{const e=z>0?ZF:ZK;z=Math.abs(z);return z<=8?.47*(z/8)**2:.47+.3*Math.min(1,(z-8)/(e-8))**1.35};
 const pt=(s,z,off=0)=>{const p=at(s),w=wS(z);return [p[0]+(p[4]-p[0])*w+p[2]*off,p[1]+(p[5]-p[1])*w+p[3]*off,z]};
 const sR=y=>12.8+AR+46.8-y,sL=y=>P-sR(y);     /* s of a height on the right and left side */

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
 const R=(s,z,h,w)=>[s-h/2,s+h/2,z-w/2,z+w/2],BY=-20.95,BH=56.5,UY=19.75,UH=19.9;
 const holes=[R(sR(41.9),0,1.5,4.7),R(sL(41.9),0,1.5,4.7),R(sR(18.6),0,8.3,1.05),R(sR(9.35),0,.95,4),R(sR(-9.3),0,27.8,12.6),R(sL(UY),0,UH,13.1),R(sL(BY),0,BH,13.7),R(sL(-50.5),0,2.7,9),R(HP,0,31,11.9)];
 const hs=holes.flatMap(h=>[h[0],h[1]]),hz=holes.flatMap(h=>[h[2],h[3]]),SS=cuts(0,P,.8,hs),ZZ=cuts(-8,8,1.3,hz);
 root.add(wall(SS,ZZ,GRIP,{holes}));
 const S2=cuts(0,P,.8);for(const q of [1,-1]){const e=q>0?ZF:ZK,Z=[0,.12,.25,.4,.55,.7,.85,.95,1].map(t=>q*(8+(e-8)*t));root.add(wall(S2,Z,FRAME));root.add(line(cuts(0,P-.6,1).map(s=>pt(s,8*q,.01)),.08,'#0c0d0f',1));
  const mix=t=>S2.map(s=>{const a=pt(s,e*q),p=at(s);return [a[0]+(p[4]-a[0])*t,a[1]+(p[5]-a[1])*t,e*q-(q<0&&t>.3?-.5:0)]});root.add(grid([mix(0),mix(.3)],FRAME),grid([mix(.31),mix(1)],mk(q>0?'#17191b':'#0a0b0c')))}
 /* outlines of the pads: microphone pads on both sides, speaker pad */
 for(const [q,h,w] of [[sR(41.9),14,13.7],[sL(41.9),14,13.7],[sR(18.15),18.6,11.9]])root.add(loop(q,0,h,w,1.95,.06));

 /* ---- front and back plate. The front one stands 0.8 mm higher round the lens and is flat from the screen down; the back one is rounded all the way ---- */
 const LY=36.35,ez=t=>{t=cl(t,0,1);return 1-(1-t)**2.4},bump=(q,y,e)=>q>0?(y>17.9?.05+.75*ez(e/6):.05*cl(e*4,0,1)):.45*cl(e/.5,0,1)+1.45*ez(e/8);
 const cap=(q,m)=>{const S=cuts(0,P,1.1),L=60,Z0=q>0?ZF:ZK,row=(f)=>S.map(s=>{const p=at(s),[x,y,e]=f(p);return [x,y,q*(Z0+bump(q,y,e))]});
  const rows=[];for(let j=0;j<=L;j++){const u=1-j/L;rows.push(row(p=>{const x=p[4]*u,y=p[5]*u;const e=Math.min(19.9-Math.abs(x),53.6-y,y+54.7),c=y>46.1&&Math.abs(x)>12.4?7.5-Math.hypot(Math.abs(x)-12.4,y-46.1):y<-47.2&&Math.abs(x)>12.4?7.5-Math.hypot(Math.abs(x)-12.4,y+47.2):e;return [x,y,Math.min(e,c)]}))}return grid(rows,m)};
 root.add(cap(-1,FACE));
 /* front: the part round the lens and the flat part are separate, with a straight step at the top of the screen */
 {const xe=y=>y>46.1?12.4+Math.sqrt(Math.max(0,56.25-(y-46.1)**2)):y<-47.2?12.4+Math.sqrt(Math.max(0,56.25-(y+47.2)**2)):19.9,ds=(x,y)=>{const a=Math.abs(x);return a>12.4&&y>46.1?7.5-Math.hypot(a-12.4,y-46.1):Math.min(19.9-a,53.6-y)};
  const part=(Y,h)=>grid(Y.map(y=>{const X=xe(y);return cuts(-1,1,.03).map(t=>{const x=X*Math.sin(t*PI/2);return [x,y,ZF+h(x,y)]})}),FACE);
  const yy=[];for(let i=0;i<=60;i++)yy.push(17.9+(53.6-17.9)*Math.sin(i/60*PI/2));root.add(part(yy.reverse(),(x,y)=>.05+.75*ez(ds(x,y)/6)));
  const yb=[];for(let i=0;i<=40;i++)yb.push(-54.7+(17.9+54.7)*(1-Math.cos(i/40*PI/2)));root.add(part(yb.reverse(),()=>.05));
  root.add(grid([[1,.8],[1,.05]].map(([,h])=>cuts(-19.9,19.9,.5).map(x=>[x,17.9,ZF+(h>.1?.05+.75*ez(ds(x,18)/6):.05)])),FACE))}
 const F=k.face(root,'left',0,0,ZF),B=k.face(root,'right',0,0,-ZK),RR=k.face(root,'rear',23,0,0),LL=k.face(root,'front',-23,0,0),BO=k.face(root,'bottom',0,BOT,0),rb=(w,h,d,r,m,b=.12)=>k.rbox(w,h,d,r,m,b);

 /* ---- lens: raised ring with a small notch at the bottom, black lens barrel, glass ---- */
 const lens=(f,id,rid,z0,RR0)=>{const g=k.group(f,0,LY,z0);
  const base=new T.Group,o=new T.Group;g.add(base);g.add(o);const bk=k.mat('#08090b',{roughness:.3,metalness:.2}),sh=k.mat('#15181b',{roughness:.25,metalness:.5});
  const prof=(pts,m,to=o)=>{const e=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),96);e.rotateX(PI/2);const w=k.mesh(e,m);w.material=w.material.clone();w.material.side=T.DoubleSide;w.castShadow=false;to.add(w);return w};
  {const sp=new T.Shape,a=.055;sp.absarc(0,0,RR0-.15,-PI/2+a,-PI/2-a+2*PI,false);sp.absarc(0,-RR0+.15,.72,PI,0,true);const h=new T.Path;h.absarc(0,0,12.25,0,2*PI,true);sp.holes.push(h);base.add(k.mesh(new T.ExtrudeGeometry(sp,{depth:1.25,bevelEnabled:true,bevelThickness:.12,bevelSize:.15,bevelSegments:3,curveSegments:96}).translate(0,0,-.3),k.mat('#33363a',{roughness:.35,metalness:.6})))}
  prof([[12.3,.6],[12.3,1.5],[12.22,1.8],[11.9,2.02],[11.2,2.12],[9.95,2.2]],bk);
  /* front element as you see it from outside: coated outer part, light ring, inner lens with fine rings */
  const eye=canvas(512,512,(q,w)=>{const c=w/2,G=(r,st)=>{const e=q.createRadialGradient(c,c,0,c,c,r*c);st.forEach(([o,v])=>e.addColorStop(o,v));q.fillStyle=e;q.beginPath();q.arc(c,c,r*c,0,7);q.fill()};G(1.42,[[0,'#050607'],[.45,'#07100f'],[.55,'#10231c'],[.62,'#1d2f28'],[.69,'#33272f'],[1,'#0a0a10']]);G(.6,[[0,'#0a0d08'],[.45,'#181c10'],[.8,'#1b2a18'],[1,'#0a1510']]);q.lineWidth=2;for(const [r,v,l] of [[.625,'#a9b6b4',7],[.5,'#3d5a48',2],[.44,'#2f4a3a',1.5],[.37,'#2a4034',1.5]]){q.strokeStyle=v;q.lineWidth=l;q.beginPath();q.arc(c,c,r*c,0,7);q.stroke()}G(.26,[[0,'#020303'],[.55,'#171210'],[.85,'#4a3a33'],[1,'#22292c']])});
  const dome=(r,h,z,m)=>{const Q=(r*r+h*h)/(2*h),p=[];for(let i=0;i<=24;i++){const a=Math.asin(r/Q)*(1-i/24);p.push([Math.sin(a)*Q,z+h-Q+Math.cos(a)*Q])}const e=prof(p,m),V=e.geometry.attributes.uv,W=e.geometry.attributes.position;for(let i=0;i<W.count;i++)V.setXY(i,.5+W.getX(i)/r/2,.5+W.getY(i)/r/2);return e};
  const em=mk('#ffffff',{map:eye,roughness:.16,metalness:.15,envMapIntensity:.35});eye.encoding=T.sRGBEncoding;dome(9.9,2.1,2.15,em);
  put(o,k.ring(2.7,2.2,.2,sh),0,0,4.02);dome(2.2,.4,4.02,k.mat('#040506',{roughness:.05,metalness:.6,envMapIntensity:.6}));
  const gl=dome(9.95,3.2,2.2,k.mat('#3f5a56',{roughness:.02,metalness:.1,transparent:true,opacity:.16,envMapIntensity:.55}));gl.renderOrder=3;gl.material.depthWrite=false;gl.receiveShadow=false;
  k.part(id,g,{zoom:7,az:-.35})};
 lens(F,'lens-front','lens-ring',.8,13.4);lens(B,'lens-rear','lens-ring',1.9,13.75);

 /* ---- touchscreen side ---- */
 const mf=new T.Group;mf.add(k.ring(.85,.62,.05,'#17181b'));mf.add(k.cyl(.62,.05,PIT));put(F,mf,-.05,-46.65,.06);k.part('mic-front',mf,{zoom:5});
 const scr=new T.Group;put(F,scr,0,-10.05,.02);put(scr,k.box(39.7,55.8,.12,'#0b0c0d'),0,0,.06);put(scr,k.box(39.4,55.5,.16,k.mat('#07080a',{roughness:.22,metalness:0,envMapIntensity:.35})),0,0,.08);
 const disp=k.screen(34.16,47.27,880,X3S.draw);put(scr,disp,0,0,.18);k.part('touchscreen',scr,{zoom:12,az:-.12,el:.05});
 const tap=(id,x,draw)=>{const g=new T.Group,pad=k.mesh(new T.PlaneGeometry(9,7),new T.MeshStandardMaterial({color:'#8a8d92',transparent:true,opacity:0,depthWrite:false}));pad.castShadow=pad.receiveShadow=false;put(g,pad,0,0,.03);draw(g);put(F,g,x,-45.6,.07);k.part(id,g,{zoom:6,az:-.12})},WH=k.mat('#c9cdd2',{roughness:.5});
 tap('shutter-button',-10.85,g=>g.add(k.ring(1.6,1.32,.04,WH)));
 tap('lens-button',8.6,g=>{const fr=(w,h,r,t)=>{const s=new T.Shape,p=(q,w,h,r)=>{const x=w/2,y=h/2;q.moveTo(-x+r,-y);q.lineTo(x-r,-y);q.absarc(x-r,-y+r,r,-PI/2,0);q.lineTo(x,y-r);q.absarc(x-r,y-r,r,0,PI/2);q.lineTo(-x+r,y);q.absarc(-x+r,y-r,r,PI/2,PI);q.lineTo(-x,-y+r);q.absarc(-x+r,-y+r,r,PI,PI*1.5)};p(s,w,h,r);const i=new T.Path;p(i,w-2*t,h-2*t,Math.max(.05,r-t));s.holes.push(i);return k.ext(s,.04,WH,0)};
  put(g,fr(2.6,2,.55,.27),-.45,-.35,0);const L=[[-.75,.75],[-.45,1.15],[1.25,1.15],[1.62,.75],[1.62,-.55],[1.3,-.85]];for(let i=0;i<5;i++){const [a,b]=[L[i],L[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=k.box(d+.2,.27,.04,WH);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,.02)}});
 const lf=k.plate([[-3.9,-.75],[3.9,-.75],[2.75,.75],[-2.75,.75]],.14,LIGHT,.04);put(F,k.plate([[-4.5,-1],[4.5,-1],[3.05,1.05],[-3.05,1.05]],.1,'#0c0d0e',.02),0,-53.7,.02);put(F,lf,0,-53.85,.05);k.part('indicator-light',lf,{zoom:6});

 /* ---- on the back plate: microphone hole, label, light and vent hole ---- */
 const dot=(id,y,rr)=>{const g=new T.Group;g.add(k.ring(rr+.2,rr,.05,'#17181b'));g.add(k.cyl(rr,.05,PIT));put(B,g,0,y,1.92);k.part(id,g,{zoom:5})};dot('mic-rear',17.7,.62);dot('rear-hole',-47.55,.55);
 const nb=k.text('Insta360 X3',{h:2.8,color:'#b9bdc2'});nb.rotation.z=-PI/2;put(B,nb,-.2,-3.65,1.92);
 const lr=new T.Group;lr.add(rb(6.75,1.75,.08,.87,'#101113',.02));lr.add(rb(6.3,1.35,.16,.67,LIGHT,.04));put(B,lr,0,-38.65,1.9);k.part('indicator-light',lr,{zoom:6});

 /* ---- sides: microphones and speaker slot ---- */
 const mic=(id,s,d)=>{const g=new T.Group;slot(g,s,0,1.5,4.7,.74,1.2,{floor:HOLE});root.add(g);const p=at(s);k.part(id,g,{zoom:5,n:[d,0,0],at:[p[0],p[1],0]})};
 mic('mic-right',sR(41.9),1);mic('mic-left',sL(41.9),-1);
 {const g=new T.Group;slot(g,sR(18.6),0,8.3,1.05,.52,1.6,{floor:HOLE});slot(g,sR(9.35),0,.95,4,.46,.9,{floor:'#101113'});root.add(g);k.part('speaker',g,{zoom:6,n:[1,0,0],at:[23,18.6,0]})}

 /* ---- power and quick button on one island ---- */
 const ink=(w,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:canvas(192,192,g=>{g.clearRect(0,0,192,192);g.strokeStyle='#0c0d0e';g.lineWidth=13;g.lineCap='round';f(g)}),transparent:true,depthWrite:false}));m.userData.ink=1;return m};
 slot(root,sR(-9.3),0,27.8,12.6,2.6,.95,{floor:'#121315'});plate(root,sR(-9.3),0,27.1,11.9,2.3,-.25,.6,mk('#1b1d20'));
 const but=(id,y,f)=>{const g=new T.Group;plate(g,sR(y),0,10.3,10.25,1.95,.3,.7,mk(KEY),onR(y),.35);put(g,ink(3.5,f),0,0,.34);put(RR,g,0,y,0);k.part(id,g,{press:1,zoom:6})};
 but('power-button',-1.7,g=>{g.beginPath();g.arc(96,102,58,-PI/2+.55,PI*1.5-.55);g.stroke();g.beginPath();g.moveTo(96,20);g.lineTo(96,84);g.stroke()});
 but('quick-button',-16.8,g=>{g.beginPath();g.ellipse(96,90,48,56,0,0,7);g.stroke();g.beginPath();g.moveTo(98,146);g.lineTo(144,154);g.stroke()});

 /* ---- battery: the cover is the outside of the battery itself ---- */
 const cav=(x0,x1,ya,yb,za,zb,m)=>{const o=k.mesh(new T.BoxGeometry(x1-x0,ya-yb,zb-za),mk(m,{side:T.BackSide,shadowSide:null,...MATT}));return put(root,o,(x0+x1)/2,(ya+yb)/2,(za+zb)/2)};
 slot(root,sL(BY),0,BH,13.7,1.95,3,{floor:null});cav(-21,13,7.2,-49.1,-6.8,6.8,'#0e0f10');slot(root,sL(-50.5),0,2.7,9,.7,1,{floor:'#17181a'});
 const bt=new T.Group;root.add(bt);{const g=bt,s=sL(BY),h=BH-.3,w=13.4,lh=[[sL(-5.85),1],[sL(-36.25),-1]],HH=lh.map(([q])=>R(q,0,6.4,6.4)),S=cuts(s-h/2+1.95,s+h/2-1.95,1.6,HH.flatMap(q=>[q[0],q[1]])),Z=cuts(-w/2,w/2,1.2,HH.flatMap(q=>[q[2],q[3]]));
  g.add(wall(S,Z,GRIP,{off:.02,holes:HH}));for(const d of [1,-1]){const e=d>0?s+h/2-1.95:s-h/2+1.95,rows=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-1.95+1.95*Math.cos(a);rows.push(Z.map(z=>pt(e+d*1.95*Math.sin(a),z/(w/2)*wz,.02)))}if(d>0)rows.reverse();g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))))}
  const rim=rr(s,0,h,w,1.95);g.add(grid([.02,-1.8].map(o=>rim.map(p=>pt(...p,o))),mk('#2a2c2f')));g.add(fill(s,0,h,w,1.95,-1.8,mk('#17181a'),I));g.add(line(rr(s,0,h-1.6,w-1.6,1.4).slice(0,-1).map(p=>pt(...p,-2.3)),.5,'#0c0d0e',1));
  for(const [q,d] of lh){slot(g,q,0,6.4,6.4,1.1,1.2,{floor:'#1a1b1e'});plate(g,q-d*.75,0,4.5,5.7,.6,-.35,.8,mk('#2b2d31'),I,.2);plate(g,q+d*.45,0,2.15,5.7,.45,.4,.9,mk('#393c40'),I,.25)}
  put(g,k.box(33,53,11.4,k.mat('#141517',MATT)),-3.3,BY,0);put(g,k.box(20,40,11.5,'#1f2124'),-4,BY,0)}
 k.part('battery',bt,{zoom:12,n:[-1,0,0],at:[-23,BY,0]});

 /* ---- USB port and its cover, hinged at the top; the top 2 mm of the opening stay visible above the cover ---- */
 slot(root,sL(UY),0,UH,13.1,1.4,4.6,{floor:'#101113'});
 {const g=k.group(root,-22,27.3,0),f=p=>[p[0]+22,p[1]-27.3,p[2]],y0=17.7,s=sL(y0),h=15.6,w=12.8,q=1.9,LS=sL(14.65),lh=R(LS,0,6.35,6.4),S=cuts(s-h/2+q,s+h/2,1.2,[lh[0],lh[1]]),Z=cuts(-w/2,w/2,1.2,[lh[2],lh[3]]);
  g.add(wall(S,Z,GRIP,{off:-.03,f,holes:[lh]}));{const e=s-h/2+q,rows=[];for(let i=0;i<=8;i++){const a=i/8*PI/2,wz=w/2-q+q*Math.cos(a);rows.push(Z.map(z=>f(pt(e-q*Math.sin(a),z/(w/2)*wz,-.03))))}g.add(grid(rows,GRIP,rows.map(r=>r.map(p=>[p[1]/.85,p[2]/.85]))))}
  const rows=[[h/2,-.03],[h/2+1.9,-.95]].map(([d,o])=>Z.map(z=>f(pt(s+d,z,o)))).reverse();g.add(grid(rows,mk('#1d1f22')));
  const rim=rr(s,0,h,w,q);g.add(grid([-.03,-1.4].map(o=>rim.map(p=>f(pt(...p,o)))),mk('#2a2c2f')));g.add(fill(s,0,h,w,q,-1.4,mk('#17181a'),f));g.add(line(rr(s-.2,0,h-3,w-2.6,1.6).slice(0,-1).map(p=>f(pt(...p,-1.9))),.5,'#0c0d0e',1));
  slot(g,LS,0,6.35,6.4,1.1,1.1,{floor:'#1a1b1e',f,off:-.03});plate(g,sL(15.3),0,4.5,5.7,.6,-.35,.7,mk('#2b2d31'),f,.2);plate(g,sL(14.2),0,2.15,5.7,.45,.4,.9,mk('#393c40'),f,.25);
  X3.usb=g;k.part('usb-cover',g,{zoom:8,at:[-1,-9.6,0],n:[-1,0,0]})}
 {const f=k.face(root,'front',-18.6,19,0),g=new T.Group;g.add(rb(11.6,14.6,.6,1.4,'#1b1c1f',.1));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=8;put(g,u,0,.8,.6);f.add(g);k.part('usb-port',g,{zoom:8,az:.5})}

 /* ---- underside: smooth pad with the tripod thread ---- */
 {slot(root,HP,0,31,11.9,5.9,.3,{floor:null});const S=cuts(HP-15.5,HP+15.5,1,[HP-4.35,HP+4.35]),Z=cuts(-5.95,5.95,1,[-4.35,4.35]),base=new T.Group,O=p=>[p[0],p[2],-(p[1]-BOT)],th0=R(HP,0,8.7,8.7);
  base.add(wall(S,Z,FRAME,{off:-.12,holes:[th0],f:I}));slot(base,HP,0,8.7,8.7,4.34,.7,{m:FRAME,off:-.12,floor:null});root.add(base);root.add(loop(HP,0,31,11.9,5.9,-.02));k.part('tripod-mount',base,{zoom:7,n:[0,-1,0],at:[9,BOT,0]});
  const th=new T.Group;put(th,k.tube(4.34,4.34,3.15,.3,'#4a4d52'),0,0,-.1);const tu=k.mesh(new T.CylinderGeometry(3.2,3.2,6,40,1,true),mk('#2c2e31',{metalness:.7,roughness:.4}));tu.rotation.x=PI/2;put(th,tu,0,0,-3);for(let i=0;i<5;i++)put(th,k.mesh(new T.TorusGeometry(3.1,.16,6,40),k.mat('#54575c',{metalness:.7,roughness:.35})),0,0,-.8-i*1.1);put(th,k.cyl(3.2,.1,HOLE),0,0,-6);put(BO,th,0,0,-.7);k.part('tripod-mount',th,{zoom:6})}
 X3.door.set=v=>{bt.position.x=-42*v;X3.usb.rotation.z=-1.5*v};X3.door.set(0)};
